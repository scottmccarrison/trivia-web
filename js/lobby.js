/**
 * Lobby overlay: host/join entry is in main; this module owns the lobby
 * roster, nickname field, ready toggle, and host start controls.
 *
 * Name is set at join and editable in the lobby (blur/Enter commits)
 * until a round starts. Play again returns here with a full reset.
 */

import { pressFeedback } from './audio.js';

/**
 * @param {object} app shared app context from main.js
 */
export function initLobby(app) {
  const rosterEl = document.getElementById('lobby-roster');
  const codeEl = document.getElementById('lobby-code');
  const nickInput = document.getElementById('lobby-nick');
  const statusEl = document.getElementById('lobby-status');
  const btnReady = document.getElementById('btn-ready');
  const btnStart = document.getElementById('btn-start-game');
  const btnForce = document.getElementById('btn-force-start');
  const btnCopy = document.getElementById('btn-copy-link');

  /** True while a pick/game is running — names lock until back in lobby. */
  function namesLocked() {
    const phase = app.state.phase || 'lobby';
    return (
      phase !== 'lobby' &&
      phase !== 'ready' &&
      phase !== 'home' &&
      phase !== 'nickname'
    );
  }

  /**
   * Commit nickname if changed and still editable.
   */
  function commitNick() {
    if (!nickInput || namesLocked()) return;
    const name = (nickInput.value || '').trim().slice(0, 16);
    if (!name) return;
    const current = app.state.you?.name || '';
    if (name === current) return;
    if (app.net && app.net.sendSetNickname(name)) {
      app.cacheName(name);
      if (app.state.you) app.state.you.name = name;
      render();
    }
  }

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

      if (p.connected === false) {
        const off = document.createElement('span');
        off.className = 'badge badge-off';
        off.textContent = 'Offline';
        row.appendChild(off);
      }

      const check = document.createElement('span');
      check.className = 'ready-check' + (p.ready ? ' is-ready' : '');
      check.textContent = p.ready ? '✓' : '·';
      check.title = p.ready ? 'Ready' : 'Not ready';
      row.appendChild(check);

      // Host can kick others (not self).
      if (app.state.isHost && p.id !== app.state.playerId) {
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
    if (nickInput) {
      if (document.activeElement !== nickInput) {
        nickInput.value = app.state.you?.name || app.cachedName() || '';
      }
      nickInput.disabled = namesLocked();
      nickInput.placeholder = namesLocked() ? 'Name locked' : 'Your name';
    }

    const you = app.state.you || {};
    if (btnReady) {
      btnReady.textContent = you.ready ? 'Ready ✓' : 'Ready';
      btnReady.classList.toggle('btn-primary', !you.ready);
      btnReady.classList.toggle('btn-accent', !!you.ready);
    }

    const isHost = !!app.state.isHost;
    const hasCategory = !!app.state.selectedCategory;

    if (btnStart) {
      btnStart.classList.toggle('hidden', !isHost);
      const roster = app.state.roster || [];
      const allReady =
        roster.length >= 2 && roster.every((p) => p.ready || p.connected === false);
      // Start enters the funnel (or starts immediately if a category is locked).
      btnStart.disabled = !(isHost && allReady);
      btnStart.textContent = hasCategory ? 'Start' : 'Start picks';
    }
    if (btnForce) {
      btnForce.classList.toggle('hidden', !isHost);
      btnForce.disabled = !isHost;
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

  // Name commits on blur / Enter — no Save button.
  if (nickInput) {
    nickInput.addEventListener('blur', commitNick);
    nickInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        commitNick();
        nickInput.blur();
      }
    });
    // Also commit just before Ready so the roster is current.
    if (btnReady) {
      btnReady.addEventListener('click', () => commitNick(), true);
    }
  }

  if (statusEl) statusEl.textContent = 'Share the code with friends.';

  return { render, renderRoster, refreshControls };
}
