/**
 * Legacy category picker overlay (funnel is the live path).
 * Host can still "Use" a card via host_pick_category. Nominate/vote
 * wire protocol is gone; remaining UI is local-only.
 */

import { loadCategories, categoryName } from './packs.js';

/**
 * @param {object} app shared app context from main.js
 */
export function initCategory(app) {
  const gridEl = document.getElementById('category-grid');
  const catHint = document.getElementById('cat-hint');
  const catStatus = document.getElementById('category-status');
  const nomCounter = document.getElementById('nom-counter');
  const btnStartVote = document.getElementById('btn-start-vote');
  const btnCloseCategory = document.getElementById('btn-close-category');

  const voteList = document.getElementById('vote-list');
  const voteCountdown = document.getElementById('vote-countdown');
  const voteStatus = document.getElementById('vote-status');

  /** @type {{id:string,name:string,questionCount:number}[]} */
  let categories = [];
  /** Vote timer interval id. */
  let voteTimer = null;

  /**
   * Load packs and paint the host category grid.
   * @returns {Promise<void>}
   */
  async function load() {
    categories = await loadCategories();
    renderGrid();
  }

  /**
   * Paint the category grid as nominate-toggle chips.
   * Selected = this player's nominations. Host also gets a "Use" action
   * to lock the category without a vote.
   */
  function renderGrid() {
    if (!gridEl) return;
    const myNoms = app.state.myNominations || [];
    gridEl.innerHTML = '';
    for (const cat of categories) {
      // Wrapper keeps the nominate card and host "Use" as siblings
      // (never nest a button inside a button).
      const wrap = document.createElement('div');
      wrap.className = 'cat-card-wrap';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-card';
      btn.dataset.categoryId = cat.id;
      const nominated = myNoms.includes(cat.id);
      if (nominated) btn.classList.add('is-nominated');

      const name = document.createElement('span');
      name.className = 'cat-name';
      name.textContent = cat.name;

      const count = document.createElement('span');
      count.className = 'cat-count';
      count.textContent = `${cat.questionCount || 40} questions`;

      btn.appendChild(name);
      btn.appendChild(count);
      btn.addEventListener('click', () => {
        toggleNominate(cat.id);
      });
      wrap.appendChild(btn);

      // Host-only "Use this category" override (skips the vote).
      if (app.isSelfHost()) {
        const use = document.createElement('button');
        use.type = 'button';
        use.className = 'cat-use';
        use.textContent = 'Use';
        use.title = 'Lock this category without a vote';
        use.addEventListener('click', () => {
          app.net.sendHostPickCategory(cat.id);
        });
        wrap.appendChild(use);
      }

      gridEl.appendChild(wrap);
    }
    refreshNomCounter();
  }

  /**
   * Toggle a nomination. Max 2; a third tap is blocked with a toast.
   * @param {string} catId
   */
  // Nominate/vote wire protocol was removed (funnel replaced it). Keep the
  // local toggle so the legacy overlay still paints; nothing is sent.
  function toggleNominate(catId) {
    const myNoms = (app.state.myNominations || []).slice();
    const idx = myNoms.indexOf(catId);
    if (idx >= 0) {
      myNoms.splice(idx, 1);
      app.state.myNominations = myNoms;
      renderGrid();
      return;
    }
    if (myNoms.length >= 2) {
      app.toast('You can nominate up to 2');
      return;
    }
    myNoms.push(catId);
    app.state.myNominations = myNoms;
    renderGrid();
  }

  /** Refresh the "n/2 nominated" counter under the picker title. */
  function refreshNomCounter() {
    if (!nomCounter) return;
    const n = (app.state.myNominations || []).length;
    nomCounter.textContent = `${n}/2 nominated`;
  }

  /**
   * @param {string[] | undefined} ids
   */
  function renderVote(ids) {
    if (!voteList) return;
    const source = (ids && ids.length ? ids : categories.map((c) => c.id)).map((id) => ({
      id,
      name: categoryName(id, categories),
    }));
    const tally = app.state.voteTally || {};

    voteList.innerHTML = '';
    const maxVotes = Math.max(1, ...Object.values(tally).map((n) => Number(n) || 0));

    for (const cat of source) {
      const votes = Number(tally[cat.id]) || 0;
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'vote-row' + (app.state.myVote === cat.id ? ' is-mine' : '');
      row.dataset.categoryId = cat.id;

      const fill = document.createElement('div');
      fill.className = 'vote-fill';
      fill.style.width = `${Math.round((votes / maxVotes) * 100)}%`;

      const label = document.createElement('div');
      label.className = 'vote-label';
      const nameSpan = document.createElement('span');
      nameSpan.textContent = cat.name;
      const countSpan = document.createElement('span');
      countSpan.textContent = String(votes);
      label.appendChild(nameSpan);
      label.appendChild(countSpan);

      row.appendChild(fill);
      row.appendChild(label);

      row.addEventListener('click', () => {
        // Vote wire protocol removed; local highlight only.
        app.state.myVote = cat.id;
        renderVote(ids);
        if (voteStatus) voteStatus.textContent = `Voted for ${cat.name}`;
      });

      voteList.appendChild(row);
    }
  }

  /**
   * Start / refresh the vote countdown UI from endsAt (epoch ms).
   * @param {number} endsAt
   * @param {string[] | undefined} categoryIds
   */
  function startVoteUi(endsAt, categoryIds) {
    app.state.voteEndsAt = endsAt;
    app.state.voteCategoryIds = categoryIds;
    app.state.voteTally = app.state.voteTally || {};
    renderVote(categoryIds);
    if (voteTimer) clearInterval(voteTimer);
    const tick = () => {
      const left = Math.max(0, (Number(endsAt) || 0) - Date.now());
      const secs = Math.ceil(left / 1000);
      if (voteCountdown) {
        voteCountdown.textContent = left <= 0 ? 'Wrapping up…' : `Time left: ${secs}s`;
      }
      if (left <= 0) {
        clearInterval(voteTimer);
        voteTimer = null;
      }
    };
    tick();
    voteTimer = setInterval(tick, 250);
  }

  function stopVoteTimer() {
    if (voteTimer) {
      clearInterval(voteTimer);
      voteTimer = null;
    }
  }

  if (btnStartVote) {
    // Hidden (legacy full-catalog vote). No server handler.
    btnStartVote.addEventListener('click', () => {
      btnStartVote.classList.add('hidden');
    });
  }

  if (btnCloseCategory) {
    btnCloseCategory.addEventListener('click', () => {
      app.showOverlay('lobby');
      app.state.phase = 'lobby';
      // Caller (main) re-renders lobby via routePhase or explicit render.
    });
  }

  /**
   * Sync host-only controls + status lines.
   */
  function refresh() {
    if (btnStartVote) {
      // Legacy full-catalog vote — de-emphasized behind the nominee flow.
      btnStartVote.classList.toggle('hidden', true);
    }
    if (catHint) {
      catHint.textContent = app.isSelfHost()
        ? 'tap to nominate (up to 2) · Use locks a category without a vote'
        : 'tap to nominate (up to 2) · only the host can lock a category without a vote';
    }
    if (catStatus) {
      catStatus.textContent = app.state.selectedCategory
        ? `Selected: ${categoryName(app.state.selectedCategory, categories)}`
        : '';
    }
    refreshNomCounter();
    renderGrid();
  }

  /**
   * Display label for a category id (packs list, else raw id).
   * @param {string} id
   */
  function displayName(id) {
    return categoryName(id, categories);
  }

  return {
    load,
    renderGrid,
    renderVote,
    startVoteUi,
    stopVoteTimer,
    refresh,
    displayName,
    get categories() {
      return categories.slice();
    },
  };
}
