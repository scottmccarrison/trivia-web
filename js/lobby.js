/**
 * Lobby overlay: host/join entry is in main; this module owns the lobby
 * roster, ready toggle, and host start controls.
 *
 * Display name is set at join only (roster shows "(you)"). Play again
 * returns here with a full reset.
 */

import { pressFeedback } from './audio.js';

/**
 * @param {object} app shared app context from main.js
 */
export function initLobby(app) {
  const rosterEl = document.getElementById('lobby-roster');
  const codeEl = document.getElementById('lobby-code');
  const statusEl = document.getElementById('lobby-status');
  const btnReady = document.getElementById('btn-ready');
  const btnStart = document.getElementById('btn-start-game');
  const btnForce = document.getElementById('btn-force-start');
  const btnCopy = document.getElementById('btn-copy-link');
  const qcountRow = document.getElementById('qcount-row');
  const qcountNote = document.getElementById('qcount-note');
  const qcountBtns = /** @type {NodeListOf<HTMLButtonElement>} */ (
    document.querySelectorAll('.qcount-btn')
  );

  /**
   * Render the live roster with colors, host badge, ready checks, kick.
   */
  function renderRoster() {
    if (!rosterEl) return;
    const roster = app.state.roster || [];
    rosterEl.innerHTML = '';
    for (const p of roster) {
      const row = document.createElement('div');
      row.className = 'roster-row';
      row.dataset.playerId = String(p.id);

      const sw = document.createElement('span');
      sw.className = 'swatch';
      sw.style.background = app.colorToCss(p.color);
      sw.setAttribute('aria-hidden', 'true');

      const name = document.createElement('span');
      name.className = 'roster-name';
      name.textContent = p.name + (p.id === app.state.playerId ? ' (you)' : '');

      row.appendChild(sw);
      row.appendChild(name);

      if (p.isHost) {
        const host = document.createElement('span');
        host.className = 'badge badge-host';
        host.textContent = 'Host';
        row.appendChild(host);
      }

      if (p.isSpectator) {
        const spec = document.createElement('span');
        spec.className = 'badge badge-spectator';
        spec.textContent = 'Spectator';
        row.appendChild(spec);
      }

      if (p.connected === false) {
        const off = document.createElement('span');
        off.className = 'badge badge-off';
        off.textContent = 'Offline';
        row.appendChild(off);
      }

      // Spectators never ready-up; show an em dash instead of a check.
      const check = document.createElement('span');
      if (p.isSpectator) {
        check.className = 'ready-check is-spectator';
        check.textContent = '—';
        check.title = 'Spectator';
      } else {
        check.className = 'ready-check' + (p.ready ? ' is-ready' : '');
        check.textContent = p.ready ? '✓' : '·';
        check.title = p.ready ? 'Ready' : 'Not ready';
      }
      row.appendChild(check);

      // Host can kick others (not self).
      if (app.isSelfHost() && String(p.id) !== String(app.state.playerId)) {
        const kick = document.createElement('button');
        kick.type = 'button';
        kick.className = 'kick-btn';
        kick.textContent = 'Kick';
        kick.addEventListener('click', () => {
          app.net.sendHostKick(p.id);
        });
        row.appendChild(kick);
      }

      rosterEl.appendChild(row);
    }
  }

  /**
   * Refresh lobby chrome (code, host buttons, ready label).
   */
  function refreshControls() {
    if (codeEl) codeEl.textContent = app.state.roomCode || '----';

    const you = app.state.you || {};
    const youSpectator = !!app.state.isSpectator || !!you.isSpectator;
    if (btnReady) {
      // Ready = personal toggle (blue → green). Start stays purple so the
      // host "advance" action is never the same color as "I'm ready".
      // Spectators cannot ready-up.
      btnReady.classList.toggle('hidden', youSpectator);
      btnReady.textContent = you.ready ? 'Ready ✓' : 'Ready';
      btnReady.classList.toggle('btn-primary', !you.ready);
      btnReady.classList.toggle('btn-success', !!you.ready);
      btnReady.classList.remove('btn-accent');
    }

    const isHost = app.isSelfHost();
    const hasCategory = !!app.state.selectedCategory;

    if (btnStart) {
      btnStart.classList.toggle('hidden', !isHost);
      const roster = app.state.roster || [];
      // Spectators never block ready-up / Start.
      const players = roster.filter((p) => !p.isSpectator);
      const allReady =
        players.length >= 2 &&
        players.every((p) => p.ready || p.connected === false);
      // Prefer server flag when present; local roster is the fallback.
      const canStart =
        typeof app.state.canStart === 'boolean' ? app.state.canStart : allReady;
      btnStart.disabled = !(isHost && canStart);
      btnStart.textContent = hasCategory ? 'Start' : 'Start picks';
      // Always the purple host action (never green Ready).
      btnStart.classList.add('btn-accent');
      btnStart.classList.remove('btn-primary', 'btn-success');
    }
    if (btnForce) {
      btnForce.classList.toggle('hidden', !isHost);
      btnForce.disabled = !isHost;
    }

    // Game length: host can pick 5 / 10 / 15 before Start.
    const n = Number(app.state.questionCount) || 10;
    if (qcountRow) qcountRow.classList.remove('hidden');
    if (qcountNote) {
      qcountNote.textContent = isHost ? `${n} questions` : `${n} questions`;
    }
    for (const btn of qcountBtns) {
      const val = Number(btn.dataset.n);
      btn.classList.toggle('is-on', val === n);
      btn.disabled = !isHost;
      btn.classList.toggle('hidden', !isHost);
    }
  }

  /** Full lobby re-render. */
  function render() {
    renderRoster();
    refreshControls();
  }

  // ---- events ----

  if (btnReady) {
    btnReady.addEventListener('click', () => {
      const next = !app.state.you?.ready;
      if (app.net.sendSetReady(next)) {
        pressFeedback();
        // Optimistic; server `player_updated` will confirm.
        if (app.state.you) app.state.you.ready = next;
        refreshControls();
      } else {
        app.toast('Not connected');
      }
    });
  }

  if (btnStart) {
    btnStart.addEventListener('click', () => {
      // Server enters the funnel when category is null, else starts the game.
      app.net.sendHostStartGame();
    });
  }

  if (btnForce) {
    btnForce.addEventListener('click', () => {
      // Force start: host is allowed to begin without everyone ready.
      app.net.sendHostStartGame();
    });
  }

  if (btnCopy) {
    btnCopy.addEventListener('click', async () => {
      const url = app.shareUrl();
      try {
        await navigator.clipboard.writeText(url);
        app.toast('Link copied');
      } catch {
        prompt('Copy this link:', url);
      }
    });
  }

  for (const btn of qcountBtns) {
    btn.addEventListener('click', () => {
      const n = Number(btn.dataset.n);
      if (!app.isSelfHost() || !app.net) return;
      pressFeedback();
      app.net.sendSetQuestionCount(n);
      if (app.state) app.state.questionCount = n;
      refreshControls();
    });
  }

  // Name is set at join only — no in-lobby editor.

  if (statusEl) statusEl.textContent = 'Share the code with friends.';

  return { render, renderRoster, refreshControls };
}
