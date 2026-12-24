// trivia-api worker (also used by trivia-api-dev via wrangler.dev.toml).
// Path prefix is read from env.PATH_PREFIX (defaults to "/trivia") so the same
// code can serve mccarrison.me/trivia (prod) and mccarrison.me/trividev (dev).

export { Room } from './room.js';

import { generateRoomCode, isValidRoomCode } from './codegen.js';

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

    // GET /api/room/{CODE} with Upgrade: websocket → DO
    const roomMatch = path.match(/^\/api\/room\/([^/]+)$/);
    if (roomMatch) {
      const code = String(roomMatch[1] || '').toUpperCase();
      if (!isValidRoomCode(code)) {
        return json({ error: 'invalid room code' }, 404);
      }
      if (request.headers.get('Upgrade') === 'websocket') {
        const id = env.ROOMS.idFromName(code);
        const stub = env.ROOMS.get(id);
        return stub.fetch(request);
      }
      return json({ error: 'websocket required' }, 426);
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
