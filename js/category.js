/**
 * Category picker + live vote overlays.
 * - Host can tap a category card to pick it directly.
 * - "Start vote" opens a live tally with countdown to endsAt.
 */

import { loadCategories, categoryName } from './packs.js';

/**
 * @param {object} app shared app context from main.js
 */
export function initCategory(app) {
  const gridEl = document.getElementById('category-grid');
  const catHint = document.getElementById('cat-hint');
  const catStatus = document.getElementById('category-status');
  const btnStartVote = document.getElementById('btn-start-vote');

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

  function renderGrid() {
    if (!gridEl) return;
    gridEl.innerHTML = '';
    for (const cat of categories) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-card';
      btn.dataset.categoryId = cat.id;

      const name = document.createElement('span');
      name.className = 'cat-name';
      name.textContent = cat.name;

      const count = document.createElement('span');
      count.className = 'cat-count';
      count.textContent = `${cat.questionCount || 40} questions`;

      btn.appendChild(name);
      btn.appendChild(count);

      btn.addEventListener('click', () => {
        if (!app.state.isHost) {
          app.toast('Only the host can pick');
          return;
        }
        app.net.sendHostPickCategory(cat.id);
      });

      gridEl.appendChild(btn);
    }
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
        app.net.sendCastVote(cat.id);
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
    btnStartVote.addEventListener('click', () => {
      if (!app.state.isHost) return;
      // Ask the server to open voting over the loaded pack (or server default).
      app.net.sendHostStartVote(categories.map((c) => c.id));
    });
  }

  /**
   * Sync host-only controls + status lines.
   */
  function refresh() {
    if (btnStartVote) {
      btnStartVote.classList.toggle('hidden', !app.state.isHost);
    }
    if (catHint) {
      catHint.textContent = app.state.isHost
        ? 'tap a card to pick, or start a vote'
        : 'waiting for the host…';
    }
    if (catStatus) {
      catStatus.textContent = app.state.selectedCategory
        ? `Selected: ${categoryName(app.state.selectedCategory, categories)}`
        : '';
    }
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
