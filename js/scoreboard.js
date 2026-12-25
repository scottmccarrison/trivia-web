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

  /**
   * Sort standings by rank then score desc.
   * @param {Array<{playerId:any,name:string,score:number,rank?:number,streak?:number}>} entries
   */
  function normalize(entries) {
    const list = (entries || []).map((e) => ({
      playerId: e.playerId,
      name: e.name || 'player',
      score: Number(e.score) || 0,
      rank: Number(e.rank) || 0,
      streak: Number(e.streak) || 0,
    }));
    list.sort((a, b) => (a.rank - b.rank) || (b.score - a.score));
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

      const mark = document.createElement('span');
      mark.className = 'sb-mark';
      const r = results[String(e.playerId)] || results[e.playerId];
      if (r) {
        mark.textContent = r.correct ? '✓' : '✗';
        mark.classList.add(r.correct ? 'is-right' : 'is-wrong');
        mark.title = r.correct ? 'Correct' : 'Wrong or no answer';
      } else {
        mark.hidden = true;
      }

      const score = document.createElement('span');
      score.className = 'sb-score';
      const prev = Number(prevScores[e.playerId]) || 0;
      if (opts.animate) {
        score.textContent = String(prev);
        animateScore(score, prev, e.score, 700);
      } else {
        score.textContent = String(e.score);
      }

      const delta = document.createElement('span');
      delta.className = 'sb-delta';
      const pts = r ? Number(r.points) || 0 : 0;
      if (r) {
        delta.textContent = pts > 0 ? `+${pts}` : '0';
        delta.classList.add(pts > 0 ? 'is-right' : 'is-wrong');
      }

      const streak = document.createElement('span');
      streak.className = 'sb-streak';
      streak.textContent = e.streak ? `🔥${e.streak}` : '';

      li.appendChild(rank);
      li.appendChild(sw);
      li.appendChild(name);
      li.appendChild(mark);
      li.appendChild(score);
      li.appendChild(delta);
      li.appendChild(streak);
      container.appendChild(li);

      prevScores[e.playerId] = e.score;
    }
    app.state.prevScores = prevScores;
  }

  /**
   * True when this client is the room host (roster wins over a stale flag).
   */
  function isSelfHost() {
    const id = app.state.playerId;
    const me = (app.state.roster || []).find(
      (r) => r && (r.id === id || String(r.id) === String(id)),
    );
    if (me && typeof me.isHost === 'boolean') return me.isHost;
    return !!app.state.isHost;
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
   * Final standings + podium for top 3.
   * @param {{finalStandings: Array}} msg
   */
  function showFinal(msg) {
    const standings = normalize(msg.finalStandings);
    renderList(finalList, standings, { animate: true });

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
      btnPlayAgain.classList.toggle('hidden', !app.state.isHost);
    }

    app.showOverlay('final');
  }

  if (btnPlayAgain) {
    btnPlayAgain.addEventListener('click', () => {
      app.net.sendPlayAgain();
    });
  }

  return {
    showScoreboard,
    showFinal,
    renderList,
  };
}
