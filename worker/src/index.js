// trivia-api worker (also used by trivia-api-dev via wrangler.dev.toml).
// Path prefix is read from env.PATH_PREFIX (defaults to "/trivia") so the same
// code can serve mccarrison.me/trivia (prod) and mccarrison.me/trividev (dev).

export { Room } from './room.js';

import { generateRoomCode, isValidRoomCode } from './codegen.js';
import { log, logCaught } from '../../shared/log.js';
import { CATEGORY_IDS } from '../../shared/protocol.js';
import {
  cleanCategoryRequest,
  findExistingCategory,
  isValidCategoryRequest,
} from '../../shared/category-request.js';

const CREATE_ATTEMPTS = 8;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const prefix = env.PATH_PREFIX || '/trivia';

    // Bare prefix: /trivia → /trivia/ (keep query string).
    if (url.pathname === prefix) {
      return Response.redirect(url.origin + prefix + '/' + url.search, 301);
    }

    let path = url.pathname;
    if (path.startsWith(prefix + '/')) {
      path = path.slice(prefix.length) || '/';
    }

    // POST /api/room → create room, return {code}
    if (path === '/api/room' && request.method === 'POST') {
      return createRoom(env);
    }

    // POST /api/report-question → file a GitHub issue (in-game, no browser nav).
    if (path === '/api/report-question' && request.method === 'POST') {
      return reportQuestion(env, request);
    }

    // POST /api/request-category → file a GitHub issue for a new pack (home screen).
    if (path === '/api/request-category' && request.method === 'POST') {
      return requestCategory(env, request);
    }

    // GET /api/history/{CODE}?limit=3 → recent finished games (public, room-scoped)
    const historyMatch = path.match(/^\/api\/history\/([^/]+)$/);
    if (historyMatch && request.method === 'GET') {
      return getHistory(env, String(historyMatch[1] || '').toUpperCase(), url);
    }

    // GET /api/room/{CODE} → DO (websocket join, or JSON probe for existence).
    const roomMatch = path.match(/^\/api\/room\/([^/]+)$/);
    if (roomMatch) {
      const code = String(roomMatch[1] || '').toUpperCase();
      if (!isValidRoomCode(code)) {
        return json({ error: 'invalid room code' }, 404);
      }
      const id = env.ROOMS.idFromName(code);
      const stub = env.ROOMS.get(id);
      // Forward both WS upgrades and plain GETs so the DO can answer
      // "does this room exist?" (404) vs live (200).
      return stub.fetch(request);
    }

    // Unknown /api/* → 404 JSON (do not fall through to SPA assets).
    if (path.startsWith('/api/')) {
      return json({ error: 'not found' }, 404);
    }

    // Static assets (SPA).
    const assetUrl = new URL(request.url);
    assetUrl.pathname = path;
    return env.ASSETS.fetch(new Request(assetUrl.toString(), request));
  },
};

/**
 * Create a room with a fresh 4-letter code. Retries on DO init collision.
 * @param {any} env
 */
async function createRoom(env) {
  for (let attempt = 0; attempt < CREATE_ATTEMPTS; attempt++) {
    const code = generateRoomCode();
    const id = env.ROOMS.idFromName(code);
    const stub = env.ROOMS.get(id);
    const res = await stub.fetch('https://room/init', {
      method: 'POST',
      body: JSON.stringify({ code }),
      headers: { 'content-type': 'application/json' },
    });
    if (res.status === 409) continue; // code already live, retry
    if (!res.ok) {
      return json({ error: 'room init failed' }, 500);
    }
    return json({ code });
  }
  return json({ error: 'could not allocate room code' }, 503);
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      'content-type': 'application/json',
      'cache-control': 'no-store',
    },
  });
}

/**
 * Recent finished games for a room code (D1, public, no auth).
 * `GET /api/history/{CODE}?limit=3`
 * @param {any} env
 * @param {string} code
 * @param {URL} url
 */
async function getHistory(env, code, url) {
  if (!isValidRoomCode(code)) {
    return json({ error: 'invalid room code' }, 404);
  }
  const rawLimit = Number(url.searchParams.get('limit'));
  const limit = Number.isFinite(rawLimit) ? Math.min(20, Math.max(1, rawLimit | 0)) : 3;
  const db = env && env.DB;
  if (!db) {
    return json({ games: [] });
  }
  try {
    const { results } = await db
      .prepare(
        'SELECT id, room_code, category_id, finished_at, standings_json FROM games WHERE room_code = ? ORDER BY finished_at DESC, id DESC LIMIT ?'
      )
      .bind(code, limit)
      .all();
    const games = (results || []).map((row) => {
      let standings = [];
      try {
        standings = JSON.parse(row.standings_json || '[]');
        if (!Array.isArray(standings)) standings = [];
      } catch {
        standings = [];
      }
      const ranked = standings
        .filter((e) => e && !e.isSpectator && e.score != null)
        .slice()
        .sort((a, b) => (a.rank || 0) - (b.rank || 0) || (b.score || 0) - (a.score || 0));
      const winner = ranked[0]
        ? { name: ranked[0].name, score: ranked[0].score, playerId: ranked[0].playerId }
        : null;
      const top3 = ranked.slice(0, 3).map((e) => ({
        playerId: e.playerId,
        name: e.name,
        score: e.score,
        rank: e.rank,
      }));
      return {
        id: row.id,
        categoryId: row.category_id,
        finishedAt: row.finished_at,
        winner,
        top3,
        standings,
      };
    });
    return json({ games });
  } catch (err) {
    // Missing table / D1 down: empty history rather than a hard error.
    logCaught('history_read_fail', err, { code });
    return json({ games: [] });
  }
}

/**
 * File a GitHub issue for a requested category, from the trivia home screen.
 * Same contract as reportQuestion: public, no auth, needs env.GITHUB_TOKEN.
 * Expects JSON: {category: string}
 *
 * @param {any} env
 * @param {Request} request
 */
async function requestCategory(env, request) {
  const token = env.GITHUB_TOKEN;
  if (!token) {
    return json({ error: 'requests disabled' }, 503);
  }
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'bad json' }, 400);
  }
  // Trimmed, collapsed, capped, and only letters/digits, so the text can't
  // inject markdown, new issue labels, or an issue number in the title.
  const category = cleanCategoryRequest(body && body.category);
  if (!isValidCategoryRequest(category)) {
    return json({ error: 'empty category' }, 400);
  }

  // Already in the game? Tell the player instead of filing a ticket.
  const existing = findExistingCategory(category, await loadCatalog(env));
  if (existing) {
    return json({ ok: true, existing });
  }

  const title = `Category request: ${category}`;
  const issueBody = [
    `**Requested category:** ${category}`,
    '',
    '_Filed from the request button on the trivia home screen._',
  ].join('\n');

  try {
    const res = await fetch('https://api.github.com/repos/scottmccarrison/trivia-web/issues', {
      method: 'POST',
      headers: {
        accept: 'application/vnd.github+json',
        authorization: `Bearer ${token}`,
        'user-agent': 'trivia-web-request',
        'x-github-api-version': '2022-11-28',
      },
      body: JSON.stringify({
        title,
        body: issueBody,
        // Enhancement (same as other pack requests) plus its own label so
        // requests are easy to find.
        labels: ['enhancement', 'category-request'],
      }),
    });
    if (!res.ok) {
      logCaught('category_request_fail', `HTTP ${res.status}`, {});
      return json({ error: 'issue failed' }, 502);
    }
    const created = await res.json().catch(() => ({}));
    log('category_request_ok', { number: created.number ?? null });
    return json({ ok: true, number: created.number ?? null });
  } catch (err) {
    logCaught('category_request_fail', err, {});
    return json({ error: 'issue failed' }, 502);
  }
}

/**
 * Pack list ({id, name}) for the "already exists" check. Reads the same
 * catalog the game uses, falls back to the bundled ids. Never throws.
 * @param {any} env
 * @returns {Promise<Array<{id: string, name: string}>>}
 */
async function loadCatalog(env) {
  try {
    const assets = env && env.ASSETS;
    if (assets && typeof assets.fetch === 'function') {
      const res = await assets.fetch(new Request('https://assets.trivia/data/categories.json'));
      if (res.ok) {
        const body = await res.json();
        if (Array.isArray(body) && body.length) return body;
      }
    }
  } catch (err) {
    logCaught('catalog_read_fail', err, {});
  }
  return CATEGORY_IDS.map((id) => ({ id, name: id }));
}

/**
 * File a GitHub issue for a bad question without leaving the game.
 * Expects JSON: {kind:'question'|'answer', categoryId, questionId, question,
 * choices[], correctIndex, myChoice, room, n, total}
 * @param {any} env
 * @param {Request} request
 */
async function reportQuestion(env, request) {
  const token = env.GITHUB_TOKEN;
  if (!token) {
    return json({ error: 'reporting disabled' }, 503);
  }
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'bad json' }, 400);
  }
  const kind = body && body.kind === 'answer' ? 'answer' : 'question';
  const s = (v, n = 200) => String(v ?? '').slice(0, n);
  const choices = Array.isArray(body?.choices)
    ? body.choices.slice(0, 4).map((c) => s(c, 120))
    : [];
  const lines = [
    `**Type:** ${kind === 'question' ? 'Question wording/content is wrong' : 'Correct answer is wrong'}`,
    '',
    `**Room:** ${s(body?.room, 8)}`,
    `**Category:** ${s(body?.categoryId, 64)}`,
    `**Question id:** ${s(body?.questionId, 32)}`,
    `**Position:** ${s(body?.n, 4)}/${s(body?.total, 4)}`,
    '',
    `**Question:** ${s(body?.question, 500)}`,
    '',
    '**Choices:**',
    ...choices.map((c, i) => {
      const mark = i === body?.correctIndex ? ' (marked correct)' : '';
      const mine = i === body?.myChoice ? ' (player pick)' : '';
      return `${i}. ${c}${mark}${mine}`;
    }),
    '',
    `_Filed from the in-game report button._`,
  ];
  const title =
    kind === 'question'
      ? `Bad question: ${s(body?.questionId, 40)}`
      : `Wrong answer key: ${s(body?.questionId, 40)}`;

  try {
    const res = await fetch('https://api.github.com/repos/scottmccarrison/trivia-web/issues', {
      method: 'POST',
      headers: {
        accept: 'application/vnd.github+json',
        authorization: `Bearer ${token}`,
        'user-agent': 'trivia-web-report',
        'x-github-api-version': '2022-11-28',
      },
      body: JSON.stringify({
        title: title.slice(0, 100),
        body: lines.join('\n'),
        labels: ['bug'],
      }),
    });
    if (!res.ok) {
      logCaught('report_issue_fail', `HTTP ${res.status}`, { kind });
      return json({ error: 'issue failed' }, 502);
    }
    const created = await res.json().catch(() => ({}));
    return json({ ok: true, number: created.number ?? null });
  } catch (err) {
    logCaught('report_issue_fail', err, { kind });
    return json({ error: 'issue failed' }, 502);
  }
}
