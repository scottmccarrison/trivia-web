/**
 * Question loop: prompt, 4 answer tiles (A/B/C/D), timer from endsAt,
 * locked-in state, reveal (correct/wrong + distribution). Never reads
 * `correct` / `correctIndex` except from `question_result`.
 */

import { playSelect, playCorrect, playWrong, playCountdown, playTick } from './audio.js';

const KEYS = ['A', 'B', 'C', 'D'];

/**
 * @param {object} app shared app context from main.js
 */
export function initGame(app) {
  const counterEl = document.getElementById('q-counter');
  const promptEl = document.getElementById('q-prompt');
  const tilesEl = document.getElementById('answer-tiles');
  const statusEl = document.getElementById('q-status');
  const answeredDots = document.getElementById('q-answered-dots');
  const hostTools = document.getElementById('q-host-tools');
  const btnSkip = document.getElementById('btn-skip-q');
  const btnEnd = document.getElementById('btn-end-game');

  const revealChoices = document.getElementById('reveal-choices');
  const revealDelta = document.getElementById('reveal-delta');
  const revealDist = document.getElementById('reveal-dist');

  /** Currently shown question payload (no correct answer). */
  let currentQuestion = null;
  /** Index we submitted, or null. */
  let myChoice = null;
  /** Timer interval. */
  let timerId = null;
  /** Track peer locked-in ids for the dots indicator. */
  const lockedPeers = new Set();
  /** Last tick second we played a countdown blip on. */
  let lastTickSec = -1;

  /**
   * Build one answer tile.
   * @param {string} text
   * @param {number} index
   */
  function buildTile(text, index) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'answer-tile';
    btn.dataset.index = String(index);

    const key = document.createElement('span');
    key.className = 'answer-key';
    key.textContent = KEYS[index] || String(index + 1);

    const label = document.createElement('span');
    label.className = 'answer-text';
    label.textContent = text;

    btn.appendChild(key);
    btn.appendChild(label);

    btn.addEventListener('click', () => submitChoice(index));
    return btn;
  }

  /**
   * Send submit_answer for the given choice (idempotent client-side).
   * @param {number} index
   */
  function submitChoice(index) {
    if (!currentQuestion || myChoice !== null) return;
    if (index < 0 || index > 3) return;
    myChoice = index;
    // Record self now so later answer_locked(self) is a no-op on the set.
    if (app.state.playerId != null) {
      lockedPeers.add(String(app.state.playerId));
    }
    playSelect();
    app.net.sendSubmitAnswer(currentQuestion.questionId, index);
    paintLockedState();
    if (statusEl) statusEl.textContent = 'Locked in';
  }

  /** Reflect myChoice / peer locks on the tiles + dots. */
  function paintLockedState() {
    if (!tilesEl) return;
    const tiles = tilesEl.querySelectorAll('.answer-tile');
    tiles.forEach((el, i) => {
      el.disabled = myChoice !== null;
      el.classList.toggle('is-mine', myChoice === i);
    });
    if (statusEl) {
      statusEl.textContent =
        myChoice !== null ? 'Locked in' : 'Tap an answer (or press 1–4 / A–D)';
    }
    renderAnsweredDots();
  }

  function renderAnsweredDots() {
    if (!answeredDots) return;
    answeredDots.innerHTML = '';
    // answer_locked is broadcast to the submitter too; count via the set
    // only (submitChoice records self) so we never double-count.
    const count = lockedPeers.size;
    for (let i = 0; i < Math.min(count, 12); i++) {
      const d = document.createElement('span');
      d.className = 'answered-dot';
      answeredDots.appendChild(d);
    }
    answeredDots.title = `${count} locked in`;
  }

  /**
   * Stop the countdown UI timer.
   */
  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    app.setTimerFraction(1, '');
    lastTickSec = -1;
  }

  /**
   * Drive the sticky timer bar from a server `endsAt` (epoch ms).
   * @param {number} endsAt
   * @param {number} [totalMs] fallback span when endsAt is close
   */
  function startTimer(endsAt, totalMs) {
    stopTimer();
    const end = Number(endsAt) || 0;
    const total = Math.max(1000, totalMs || Math.max(1000, end - Date.now()));
    const tick = () => {
      const left = Math.max(0, end - Date.now());
      const frac = Math.min(1, Math.max(0, left / total));
      app.setTimerFraction(frac, left <= 0 ? 'Time!' : `${Math.ceil(left / 1000)}s`);
      const sec = Math.ceil(left / 1000);
      if (sec <= 5 && sec > 0 && sec !== lastTickSec) {
        lastTickSec = sec;
        playCountdown();
      } else if (sec > 5 && sec % 5 === 0 && sec !== lastTickSec) {
        lastTickSec = sec;
        playTick();
      }
      if (left <= 0) {
        // Leave the bar empty; server will send reveal/scoreboard.
        app.setTimerFraction(0, 'Time!');
      }
    };
    tick();
    timerId = setInterval(tick, 200);
  }

  /**
   * Show a question overlay. Payload shape:
   * {questionId, n, total, q, choices: string[4], endsAt, answeredCount}
   * NOTE: never contains correctIndex — only question_result does.
   * @param {object} msg
   */
  function showQuestion(msg) {
    currentQuestion = msg;
    myChoice = null;
    lockedPeers.clear();
    if (typeof msg.answeredCount === 'number') {
      // Approximate peer locks from answeredCount if provided (includes us later).
      for (let i = 0; i < Math.max(0, msg.answeredCount); i++) lockedPeers.add(`c${i}`);
    }

    if (counterEl) counterEl.textContent = `Q ${msg.n}/${msg.total}`;
    if (promptEl) promptEl.textContent = msg.q || '…';

    if (tilesEl) {
      tilesEl.innerHTML = '';
      const choices = Array.isArray(msg.choices) ? msg.choices : [];
      for (let i = 0; i < 4; i++) {
        tilesEl.appendChild(buildTile(choices[i] ?? '', i));
      }
    }

    if (hostTools) {
      hostTools.classList.toggle('hidden', !app.state.isHost);
    }

    app.showOverlay('question');
    paintLockedState();
    startTimer(msg.endsAt);
  }

  /**
   * Reveal overlay from `question_result` only.
   * Shape: {questionId, correctIndex, distribution: number[4],
   *          pointsDelta: {playerId: n}, scoreboard: [...]}
   * @param {object} msg
   */
  function showReveal(msg) {
    // State/routePhase may hit reveal before question_result arrives.
    // Require correctIndex; distribution defaults below if omitted.
    if (!msg || msg.correctIndex == null) {
      showRevealingPlaceholder();
      return;
    }
    stopTimer();
    const correctIndex = Number(msg.correctIndex);
    const dist = Array.isArray(msg.distribution) ? msg.distribution : [0, 0, 0, 0];
    const choices = currentQuestion?.choices || ['', '', '', ''];
    const qid = currentQuestion?.questionId;

    if (revealChoices) {
      revealChoices.innerHTML = '';
      for (let i = 0; i < 4; i++) {
        const tile = buildTile(choices[i] ?? '', i);
        tile.disabled = true;
        if (i === correctIndex) tile.classList.add('is-correct');
        if (myChoice === i && i !== correctIndex) tile.classList.add('is-wrong');
        if (myChoice === i && i === correctIndex) tile.classList.add('is-mine');
        revealChoices.appendChild(tile);
      }
    }

    // Points delta + streak for me only (names come via scoreboard entries).
    const youId = app.state.playerId;
    const deltaMap = msg.pointsDelta || {};
    const myDelta = youId != null ? Number(deltaMap[youId]) || 0 : 0;
    const meEntry = (msg.scoreboard || []).find(
      (e) => String(e.playerId) === String(youId),
    );
    const streak = meEntry?.streak ?? app.state.you?.streak ?? 0;

    if (revealDelta) {
      const cls = myDelta >= 0 ? 'pos' : 'neg';
      const sign = myDelta >= 0 ? '+' : '';
      revealDelta.innerHTML =
        `<span class="${cls}">${sign}${myDelta} pts</span>` +
        (streak ? ` · streak ${streak}` : '');
    }

    if (revealDist) {
      revealDist.innerHTML = '';
      const total = Math.max(1, dist.reduce((a, b) => a + (Number(b) || 0), 0));
      for (let i = 0; i < 4; i++) {
        const n = Number(dist[i]) || 0;
        const row = document.createElement('div');
        row.className = 'dist-row';

        const key = document.createElement('span');
        key.textContent = KEYS[i];

        const track = document.createElement('div');
        track.className = 'dist-track';
        const fill = document.createElement('div');
        fill.className = 'dist-fill' + (i === correctIndex ? ' is-correct' : '');
        fill.style.width = '0%';
        track.appendChild(fill);

        const count = document.createElement('span');
        count.className = 'dist-count';
        count.textContent = String(n);

        row.appendChild(key);
        row.appendChild(track);
        row.appendChild(count);
        revealDist.appendChild(row);

        // Animate bar after paint.
        requestAnimationFrame(() => {
          fill.style.width = `${Math.round((n / total) * 100)}%`;
        });
      }
    }

    // SFX
    if (myChoice === correctIndex) playCorrect();
    else if (myChoice !== null) playWrong();
    else playWrong();

    if (qid != null) {
      // Keep currentQuestion for choice labels; do not stash correctIndex.
    }

    app.showOverlay('reveal');
    app.state.lastResult = {
      correctIndex,
      pointsDelta: msg.pointsDelta,
      scoreboard: msg.scoreboard,
    };
    app.state.you = app.state.you || {};
    // Prefer the authoritative scoreboard entry over local delta add-up.
    if (meEntry && meEntry.score != null && !Number.isNaN(Number(meEntry.score))) {
      app.state.you.score = Number(meEntry.score);
    } else if (typeof myDelta === 'number') {
      app.state.you.score = (Number(app.state.you.score) || 0) + myDelta;
    }
    if (typeof streak === 'number') app.state.you.streak = streak;
  }

  /**
   * Placeholder reveal when phase=race/reveal has no result payload yet.
   * Avoids an empty overlay box on state/resume.
   */
  function showRevealingPlaceholder() {
    stopTimer();
    if (revealChoices) revealChoices.innerHTML = '';
    if (revealDelta) {
      revealDelta.innerHTML = '<p class="status">Revealing…</p>';
    }
    if (revealDist) {
      revealDist.innerHTML = '';
    }
    app.showOverlay('reveal');
  }

  /**
   * Peer locked in (no answer content).
   * @param {{playerId: any}} msg
   */
  function onAnswerLocked(msg) {
    if (msg && msg.playerId != null) {
      lockedPeers.add(String(msg.playerId));
      renderAnsweredDots();
    }
    playTick();
  }

  // Keyboard: 1-4 / A-D
  function onKeydown(e) {
    if (app.activeOverlay() !== 'question') return;
    if (e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    const k = e.key.toLowerCase();
    let idx = -1;
    if (k >= '1' && k <= '4') idx = k.charCodeAt(0) - 49;
    else if (k >= 'a' && k <= 'd') idx = k.charCodeAt(0) - 97;
    if (idx >= 0 && idx <= 3) {
      e.preventDefault();
      submitChoice(idx);
    }
  }

  document.addEventListener('keydown', onKeydown);

  if (btnSkip) {
    btnSkip.addEventListener('click', () => app.net.sendHostSkipQuestion());
  }
  if (btnEnd) {
    btnEnd.addEventListener('click', () => app.net.sendHostEndGame());
  }

  return {
    showQuestion,
    showReveal,
    showRevealingPlaceholder,
    onAnswerLocked,
    stopTimer,
    startTimer,
    get currentQuestion() {
      return currentQuestion;
    },
  };
}
