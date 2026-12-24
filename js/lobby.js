/**
 * Lobby overlay: host/join entry is in main; this module owns the lobby
 * roster, nickname edit, ready toggle, category nominations, final-vote
 * rows, and host kick/start controls.
 *
 * Nomination UX:
 *  - Categories button opens the category picker overlay.
 *  - Players nominate up to 2 categories (toggle in the picker).
 *  - Nominees list on the lobby shows counts; during final vote the same
 *    rows become single-select ballots.
 */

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
  const btnCategories = document.getElementById('btn-categories');
  const btnStartFinalVote = document.getElementById('btn-start-final-vote');
  const btnLockVote = document.getElementById('btn-lock-vote');
  const btnCopy = document.getElementById('btn-copy-link');
  const btnSaveNick = document.getElementById('btn-save-nick');
  const nomineesList = document.getElementById('nominees-list');
  const nomineesHint = document.getElementById('nominees-hint');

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
   * Render the Nominees block: category + count rows, or an empty-state
   * hint. During final vote the rows become single-select ballots.
   */
  function renderNominees() {
    if (!nomineesList) return;
    const nominations = app.state.nominations || [];
    const votable = !!app.state.voteVotable;
    const myVote = app.state.myVote || null;
    nomineesList.innerHTML = '';

    if (!nominations.length) {
      if (nomineesHint) {
        nomineesHint.hidden = false;
        nomineesHint.textContent = app.state.selectedCategory
          ? 'Category locked'
          : 'Open Categories to nominate 1–2';
      }
      return;
    }
    if (nomineesHint) {
      nomineesHint.hidden = true;
    }

    for (const nom of nominations) {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'nominee-row';
      row.dataset.categoryId = nom.categoryId;
      if (votable) row.classList.add('is-votable');
      if (myVote && myVote === nom.categoryId) row.classList.add('is-mine');
      row.disabled = !votable;

      const name = document.createElement('span');
      name.className = 'nominee-name';
      name.textContent = app.categoryDisplayName
        ? app.categoryDisplayName(nom.categoryId)
        : nom.categoryId;

      const count = document.createElement('span');
      count.className = 'nom-count';
      count.textContent = votable
        ? `${nom.count} noms`
        : `${nom.count} nom${nom.count === 1 ? '' : 's'}`;

      row.appendChild(name);
      row.appendChild(count);

      if (votable) {
        row.addEventListener('click', () => {
          if (!app.net.sendCastVote(nom.categoryId)) {
            app.toast('Not connected');
            return;
          }
          app.state.myVote = nom.categoryId;
          renderNominees();
        });
      }

      nomineesList.appendChild(row);
    }
  }

  /**
   * Refresh lobby chrome (code, host buttons, ready label).
   */
  function refreshControls() {
    if (codeEl) codeEl.textContent = app.state.roomCode || '----';
    if (nickInput && document.activeElement !== nickInput) {
      nickInput.value = app.state.you?.name || app.cachedName() || '';
    }

    const you = app.state.you || {};
    if (btnReady) {
      btnReady.textContent = you.ready ? 'Ready ✓' : 'Ready';
      btnReady.classList.toggle('btn-primary', !you.ready);
      btnReady.classList.toggle('btn-accent', !!you.ready);
    }

    const isHost = !!app.state.isHost;
    const nominations = app.state.nominations || [];
    const voteActive = !!app.state.voteVotable;

    if (btnCategories) {
      btnCategories.classList.remove('hidden');
    }
    if (btnStartFinalVote) {
      // Host only, once at least one category has been nominated.
      // Hidden while a final vote is already running (Lock in replaces it).
      const show = isHost && nominations.length > 0 && !voteActive;
      btnStartFinalVote.classList.toggle('hidden', !show);
      btnStartFinalVote.disabled = !show;
    }
    if (btnLockVote) {
      // Host can lock the final vote early.
      const showLock = isHost && voteActive;
      btnLockVote.classList.toggle('hidden', !showLock);
    }
    if (btnStart) {
      btnStart.classList.toggle('hidden', !isHost || voteActive);
      const roster = app.state.roster || [];
      const allReady =
        roster.length >= 2 && roster.every((p) => p.ready || p.connected === false);
      btnStart.disabled = !(isHost && allReady && !voteActive && !!app.state.selectedCategory);
    }
    if (btnForce) {
      btnForce.classList.toggle('hidden', !isHost || voteActive);
      btnForce.disabled = !isHost || voteActive;
    }
  }

  /** Full lobby re-render. */
  function render() {
    renderRoster();
    renderNominees();
    refreshControls();
  }

  // ---- events ----

  if (btnReady) {
    btnReady.addEventListener('click', () => {
      const next = !app.state.you?.ready;
      if (app.net.sendSetReady(next)) {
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
      if (!app.state.selectedCategory) {
        app.toast('Pick a category first');
        return;
      }
      app.net.sendHostStartGame();
    });
  }

  if (btnForce) {
    btnForce.addEventListener('click', () => {
      // Force start: host is allowed to begin without everyone ready.
      if (!app.state.selectedCategory) {
        app.toast('Pick a category first');
        return;
      }
      app.net.sendHostStartGame();
    });
  }

  if (btnCategories) {
    btnCategories.addEventListener('click', () => {
      app.showOverlay('category');
      app.onOpenCategoryPicker && app.onOpenCategoryPicker();
    });
  }

  if (btnStartFinalVote) {
    btnStartFinalVote.addEventListener('click', () => {
      if (!app.state.isHost) return;
      app.net.sendHostStartFinalVote();
    });
  }

  if (btnLockVote) {
    btnLockVote.addEventListener('click', () => {
      if (!app.state.isHost) return;
      app.net.sendHostLockVote();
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

  if (btnSaveNick) {
    btnSaveNick.addEventListener('click', () => {
      const name = (nickInput?.value || '').trim().slice(0, 16);
      if (!name) {
        app.toast('Name required');
        return;
      }
      app.net.sendSetNickname(name);
      app.cacheName(name);
      if (app.state.you) app.state.you.name = name;
      render();
    });
  }

  if (statusEl) statusEl.textContent = 'Share the code with friends.';

  return { render, renderRoster, refreshControls, renderNominees };
}
