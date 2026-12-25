import { urlPrefix as sharedUrlPrefix } from '../shared/util.js';
/**
 * Between-question scoreboard + final standings / podium.
 * Animates score tick-up on the top 5 and always shows a "you" row.
 */

/**
 * @param {object} app shared app context from main.js
 */
export function initScoreboard(app) {
  const sbList = document.getElementById('sb-list');
  const finalList = document.getElementById('final-list');
  const podium = document.getElementById('podium');
  const btnPlayAgain = document.getElementById('btn-play-again');
  const btnRematch = document.getElementById('btn-rematch');
  const btnReport = document.getElementById('btn-q-report');
  const reportMenu = document.getElementById('q-report-menu');

  /**
   * Open a prefilled GitHub issue (user submits while signed in).
   * @param {'question'|'answer'} kind
   */
  function openQuestionReport(kind) {
    const last = app.state.lastResult || {};
    const lines = [
      `**Type:** ${kind === 'question' ? 'Question wording/content is wrong' : 'Correct answer is wrong'}`,
      '',
      `**Room:** ${app.state.roomCode || 'n/a'}`,
      `**Category:** ${last.categoryId || app.state.selectedCategory || 'n/a'}`,
      `**Question id:** ${last.questionId ?? 'n/a'}`,
      `**Position:** ${last.n ?? '?'}/${last.total ?? '?'}`,
      '',
      `**Question:** ${last.q || '(missing)'}`,
      '',
      '**Choices:**',
      ...(Array.isArray(last.choices) ? last.choices.map((c, i) => {
        const mark = i === last.correctIndex ? ' (marked correct)' : '';
        const mine = i === last.myChoice ? ' (your pick)' : '';
        return `${i}. ${c}${mark}${mine}`;
      }) : []),
      '',
      '**What is wrong:**',
      'Explain briefly here.',
    ];
    const title =
      kind === 'question'
        ? `Bad question: ${String(last.questionId ?? 'unknown')}`
        : `Wrong answer key: ${String(last.questionId ?? 'unknown')}`;
    const url =
      'https://github.com/scottmccarrison/trivia-web/issues/new' +
      `?labels=bug&title=${encodeURIComponent(title)}` +
      `&body=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    if (reportMenu) reportMenu.classList.add('hidden');
    if (btnReport) btnReport.setAttribute('aria-expanded', 'false');
    app.toast('Opened GitHub issue draft');
  }

  if (btnReport) {
    btnReport.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = reportMenu && reportMenu.classList.contains('hidden');
      if (reportMenu) reportMenu.classList.toggle('hidden', !open);
      btnReport.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  if (reportMenu) {
    reportMenu.addEventListener('click', (e) => {
      const t = /** @type {HTMLElement} */ (e.target);
      const btn = t.closest('.q-report-opt');
      if (!btn) return;
      const kind = btn.getAttribute('data-kind') === 'answer' ? 'answer' : 'question';
      openQuestionReport(kind);
    });
  }
  document.addEventListener('click', (e) => {
    if (!reportMenu || reportMenu.classList.contains('hidden')) return;
    const t = /** @type {HTMLElement} */ (e.target);
    if (t.closest && t.closest('.q-report-wrap')) return;
    reportMenu.classList.add('hidden');
    if (btnReport) btnReport.setAttribute('aria-expanded', 'false');
  });

  /**
   * Sort standings by rank then score desc. Spectators keep null scores
   * and sort after scored players.
   * @param {Array<{playerId:any,name:string,score:number|null,rank?:number,streak?:number,isSpectator?:boolean}>} entries
   */
  function normalize(entries) {
    const list = (entries || []).map((e) => {
      const isSpectator = !!e.isSpectator || e.score == null;
      return {
        playerId: e.playerId,
        name: e.name || 'player',
        score: isSpectator ? null : Number(e.score) || 0,
        rank: Number(e.rank) || 0,
        streak: isSpectator ? 0 : Number(e.streak) || 0,
        isSpectator,
      };
    });
    list.sort((a, b) => {
      if (a.isSpectator !== b.isSpectator) return a.isSpectator ? 1 : -1;
      return (a.rank - b.rank) || ((b.score || 0) - (a.score || 0));
    });
    return list;
  }

  /**
   * Animate a numeric element from `from` to `to`.
   * @param {HTMLElement} el
   * @param {number} from
   * @param {number} to
   * @param {number} [ms]
   */
  function animateScore(el, from, to, ms = 600) {
    const start = performance.now();
    const delta = to - from;
    if (delta === 0) {
      el.textContent = String(to);
      return;
    }
    function frame(now) {
      const t = Math.min(1, (now - start) / ms);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(from + delta * eased));
      if (t < 1) requestAnimationFrame(frame);
      else el.textContent = String(to);
    }
    requestAnimationFrame(frame);
  }

  /**
   * Render a score list. Shows top 5 plus your row when outside top 5.
   * @param {HTMLElement} container
   * @param {Array} entries
   * @param {object} [opts]
   * @param {boolean} [opts.animate]
   * @param {object} [opts.results] playerId -> {correct, points, choiceIndex}
   */
  function renderList(container, entries, opts = {}) {
    if (!container) return;
    const list = normalize(entries);
    const youId = app.state.playerId;
    const top = list.slice(0, 5);
    const me = list.find((e) => String(e.playerId) === String(youId));
    const includeMe = me && !top.some((e) => String(e.playerId) === String(youId));
    const rows = includeMe ? top.concat([me]) : top;

    container.innerHTML = '';
    const prevScores = app.state.prevScores || {};
    const results = opts.results || {};

    for (const e of rows) {
      const li = document.createElement('li');
      li.className = 'sb-row' + (String(e.playerId) === String(youId) ? ' is-you' : '');

      const rank = document.createElement('span');
      rank.className = 'sb-rank';
      rank.textContent = String(e.rank || list.indexOf(e) + 1);

      const sw = document.createElement('span');
      sw.className = 'swatch';
      const player = (app.state.roster || []).find((p) => p.id === e.playerId);
      sw.style.background = app.colorToCss(player?.color ?? e.color);

      const name = document.createElement('span');
      name.className = 'sb-name';
      name.textContent = e.name + (String(e.playerId) === String(youId) ? ' (you)' : '');
      if (e.isSpectator) {
        const spec = document.createElement('span');
        spec.className = 'badge badge-spectator';
        spec.textContent = 'Spectator';
        name.appendChild(spec);
      }

      const mark = document.createElement('span');
      mark.className = 'sb-mark';
      const r = results[String(e.playerId)] || results[e.playerId];
      if (e.isSpectator) {
        mark.hidden = true;
      } else if (r) {
        mark.textContent = r.correct ? '✓' : '✗';
        mark.classList.add(r.correct ? 'is-right' : 'is-wrong');
        mark.title = r.correct ? 'Correct' : 'Wrong or no answer';
      } else {
        mark.hidden = true;
      }

      const score = document.createElement('span');
      score.className = 'sb-score';
      if (e.isSpectator) {
        score.textContent = '—';
        score.classList.add('is-spectator');
      } else {
        const prev = Number(prevScores[e.playerId]) || 0;
        if (opts.animate) {
          score.textContent = String(prev);
          animateScore(score, prev, e.score || 0, 700);
        } else {
          score.textContent = String(e.score || 0);
        }
      }

      const delta = document.createElement('span');
      delta.className = 'sb-delta';
      const pts = r && !e.isSpectator ? Number(r.points) || 0 : 0;
      if (r && !e.isSpectator) {
        delta.textContent = pts > 0 ? `+${pts}` : '0';
        delta.classList.add(pts > 0 ? 'is-right' : 'is-wrong');
      }

      const streak = document.createElement('span');
      streak.className = 'sb-streak';
      streak.textContent = !e.isSpectator && e.streak ? `🔥${e.streak}` : '';

      li.appendChild(rank);
      li.appendChild(sw);
      li.appendChild(name);
      li.appendChild(mark);
      li.appendChild(score);
      li.appendChild(delta);
      li.appendChild(streak);
      container.appendChild(li);

      if (!e.isSpectator) prevScores[e.playerId] = e.score;
    }
    app.state.prevScores = prevScores;
  }

  /**
   * True when this client is the room host (roster wins over a stale flag).
   */
  function isSelfHost() {
    return app.isSelfHost();
  }

  /**
   * Between-question scoreboard overlay.
   * @param {{entries: Array, remaining?: number}} msg
   */
  function showScoreboard(msg) {
    const answerEl = document.getElementById('sb-answer');
    const qEl = document.getElementById('sb-question');
    const correctEl = document.getElementById('sb-correct');
    const choicesEl = document.getElementById('sb-choices');
    const last = app.state.lastResult || {};
    const qText = last.q || '';
    const correctText = last.correctText || '';
    const choices = Array.isArray(last.choices) ? last.choices : [];
    const correctIndex =
      last.correctIndex == null ? -1 : Number(last.correctIndex);
    const myChoice = last.myChoice == null ? -1 : Number(last.myChoice);
    const gotIt = myChoice >= 0 && myChoice === correctIndex;

    if (answerEl && qEl && (qText || correctText || choices.length)) {
      qEl.textContent = qText;

      if (choicesEl) {
        choicesEl.innerHTML = '';
        choices.forEach((text, i) => {
          const li = document.createElement('li');
          li.className = 'sb-choice';
          if (i === correctIndex) {
            li.classList.add('is-correct');
            if (gotIt) {
              const cheer = document.createElement('span');
              cheer.className = 'sb-cheer';
              cheer.textContent = '🎉';
              cheer.setAttribute('aria-label', 'You got it');
              li.appendChild(cheer);
            }
          }
          if (i === myChoice && i !== correctIndex) {
            li.classList.add('is-wrong');
          }
          if (i === myChoice) {
            li.classList.add('is-mine');
          }
          const label = document.createElement('span');
          label.className = 'sb-choice-label';
          label.textContent = text;
          li.appendChild(label);
          if (i === myChoice && i !== correctIndex) {
            const tag = document.createElement('span');
            tag.className = 'sb-choice-tag';
            tag.textContent = 'you';
            li.appendChild(tag);
          }
          choicesEl.appendChild(li);
        });
      }

      if (correctEl) {
        // Correct answer is already the green row — no extra "Answer:" copy.
        if (gotIt) {
          correctEl.textContent = 'You got it!';
          correctEl.hidden = false;
        } else {
          correctEl.textContent = '';
          correctEl.hidden = true;
        }
      }
      answerEl.hidden = false;
    } else if (answerEl) {
      answerEl.hidden = true;
    }
    renderList(sbList, msg.entries, { animate: true, results: msg.results || {} });

    const host = isSelfHost();
    const remainingRaw = Number(msg.remaining);
    const remaining = Number.isFinite(remainingRaw) ? remainingRaw : 1;
    const label = remaining <= 0 ? 'Final standings' : 'Next question';

    const nextBtn = document.getElementById('btn-next-question');
    const chromeNext = document.getElementById('btn-next-question-chrome');
    const waitEl = document.getElementById('sb-waiting');

    const advance = () => {
      if (app.net) app.net.sendHostSkipQuestion();
    };
    if (nextBtn) {
      nextBtn.classList.toggle('hidden', !host);
      nextBtn.textContent = label;
      nextBtn.onclick = advance;
    }
    if (chromeNext) {
      chromeNext.classList.toggle('hidden', !host);
      chromeNext.textContent = remaining <= 0 ? 'Final' : 'Next';
      chromeNext.onclick = advance;
    }
    if (waitEl) {
      waitEl.classList.toggle('hidden', host);
    }

    app.showOverlay('scoreboard');
  }

  /**
   * Fetch and render the previous finished game for this room (D1 history).
   * Best-effort: empty strip if the endpoint is missing or the table is cold.
   */
  async function loadLastGames() {
    const wrap = document.getElementById('last-games');
    const listEl = document.getElementById('last-games-list');
    if (!wrap || !listEl) return;
    const code = app.state.roomCode;
    if (!code) {
      wrap.classList.add('hidden');
      return;
    }
    const prefix = sharedUrlPrefix();
    try {
      const res = await fetch(
        `${prefix}/api/history/${encodeURIComponent(code)}?limit=1`,
        { cache: 'no-store' },
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const body = await res.json();
      const games = Array.isArray(body?.games) ? body.games : [];
      const game = games[0];
      if (!game) {
        wrap.classList.add('hidden');
        return;
      }
      listEl.innerHTML = '';
      const li = document.createElement('li');
      li.className = 'last-game';
      const title = document.createElement('div');
      title.className = 'last-game-title';
      const cat =
        (app.categoryDisplayName && app.categoryDisplayName(game.categoryId)) ||
        game.categoryId ||
        'Mixed';
      title.textContent = cat;
      const when = document.createElement('div');
      when.className = 'last-game-when';
      const t = Number(game.finishedAt);
      when.textContent = Number.isFinite(t)
        ? new Date(t).toLocaleString(undefined, {
            month: 'short',
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
          })
        : '';
      const top = document.createElement('div');
      top.className = 'last-game-top';
      const top3 = Array.isArray(game.top3) ? game.top3 : [];
      top.textContent = top3.length
        ? top3
            .map((e, i) => `${i + 1}. ${e.name} (${e.score})`)
            .join(' · ')
        : '';
      li.appendChild(title);
      li.appendChild(when);
      li.appendChild(top);
      listEl.appendChild(li);
      wrap.classList.remove('hidden');
    } catch {
      wrap.classList.add('hidden');
    }
  }

  /**
   * Final standings + podium for top 3.
   * @param {{finalStandings: Array}} msg
   */
  function showFinal(msg) {
    const standings = normalize(msg.finalStandings);
    renderList(finalList, standings, { animate: true });
    loadLastGames();

    if (podium) {
      podium.innerHTML = '';
      const top3 = standings.slice(0, 3);
      // Display 2nd, 1st, 3rd left-to-right.
      const order = [top3[1], top3[0], top3[2]];
      order.forEach((e) => {
        if (!e) {
          const spacer = document.createElement('div');
          spacer.className = 'podium-col';
          podium.appendChild(spacer);
          return;
        }
        const place = e.rank || standings.indexOf(e) + 1;
        const col = document.createElement('div');
        col.className = `podium-col place-${place}`;
        const bar = document.createElement('div');
        bar.className = 'podium-bar';
        const name = document.createElement('div');
        name.className = 'podium-name';
        name.textContent = e.name;
        const score = document.createElement('div');
        score.className = 'podium-score';
        score.textContent = `${e.score} pts`;
        col.appendChild(bar);
        col.appendChild(name);
        col.appendChild(score);
        podium.appendChild(col);
      });
    }

    if (btnPlayAgain) {
      btnPlayAgain.classList.toggle('hidden', !app.isSelfHost());
    }
    if (btnRematch) {
      // Host-only: skip lobby + funnel, same category.
      btnRematch.classList.toggle('hidden', !app.isSelfHost());
    }

    app.showOverlay('final');
  }

  if (btnPlayAgain) {
    btnPlayAgain.addEventListener('click', () => {
      app.net.sendPlayAgain();
    });
  }

  if (btnRematch) {
    btnRematch.addEventListener('click', () => {
      if (!app.net) return;
      app.net.sendHostRematch();
    });
  }

  return {
    showScoreboard,
    showFinal,
    renderList,
  };
}
