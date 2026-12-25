/**
 * 3-round category funnel overlay.
 *
 * R1: all categories, up to 3 picks (toggle).
 * R2: shortlist from R1 picks, up to 2.
 * R3: top X from R2 counts, exactly 1 (radio). Winner starts the game.
 *
 * Client-only extras: favorites (pins), recents, funnel search, collapsible
 * topic sections (hide/collapse stays on this device).
 */

import { loadCategories, loadTopics, categoryName } from './packs.js';
import { TIMING } from '../shared/protocol.js';
import { pressFeedback, buzz } from './audio.js';

/** localStorage key for pinned category ids (JSON string array). */
const FAVORITES_KEY = 'trivia:favorites';
/** Collapsed topic ids (session-long hide of a section body). */
const COLLAPSED_KEY = 'trivia:collapsedTopics';
/** Fully hidden topic ids (section removed from the grid). */
const HIDDEN_KEY = 'trivia:hiddenTopics';
/** Recently picked category ids (most recent first). */
const RECENTS_KEY = 'trivia:recentCats';
/** Hard cap on pins; extras are ignored with a toast. */
const MAX_FAVORITES = 24;
const MAX_RECENTS = 8;

/**
 * @param {object} app shared app context from main.js
 */
export function initFunnel(app) {
  const titleEl = document.getElementById('funnel-title');
  const hintEl = document.getElementById('funnel-hint');
  const counterEl = document.getElementById('funnel-counter');
  const progressEl = document.getElementById('funnel-progress');
  const gridEl = document.getElementById('funnel-grid');
  const statusEl = document.getElementById('funnel-status');
  const btnContinue = document.getElementById('btn-funnel-continue');
  const btnSkip = document.getElementById('btn-funnel-skip');
  const searchEl = document.getElementById('funnel-search');
  const searchClearEl = document.getElementById('funnel-search-clear');
  const btnCollapseAll = document.getElementById('btn-funnel-collapse');
  const btnExpandAll = document.getElementById('btn-funnel-expand');
  const btnUnhide = document.getElementById('btn-funnel-unhide');

  /** @type {{id:string,name:string,questionCount:number,topic?:string}[]} */
  let categories = [];
  /** @type {{id:string,name:string,packs:string[]}[]} */
  let topics = [];
  /** Countdown interval for the round timer label. */
  let tickTimer = null;
  /** Pinned category ids (persisted in localStorage). */
  let favorites = loadFavorites();
  /** Collapsed topic ids. */
  let collapsed = loadIdSet(COLLAPSED_KEY);
  /** Hidden topic ids. */
  let hidden = loadIdSet(HIDDEN_KEY);
  /** Recently picked category ids (most recent first). */
  let recents = loadIdList(RECENTS_KEY);

  /**
   * @param {string} key
   * @returns {string[]}
   */
  function loadIdList(key) {
    try {
      const raw = localStorage.getItem(key);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list.filter((x) => typeof x === 'string') : [];
    } catch {
      return [];
    }
  }

  /**
   * @param {string} key
   * @returns {Set<string>}
   */
  function loadIdSet(key) {
    return new Set(loadIdList(key));
  }

  /**
   * @param {string} key
   * @param {string[] | Set<string>} ids
   */
  function saveIds(key, ids) {
    try {
      localStorage.setItem(key, JSON.stringify([...ids]));
    } catch {
      /* private mode */
    }
  }

  /**
   * Read pins from localStorage. Safe when storage is unavailable.
   * @returns {string[]}
   */
  function loadFavorites() {
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list.filter((x) => typeof x === 'string') : [];
    } catch {
      return [];
    }
  }

  /**
   * Persist pins. No-op when storage is unavailable.
   * @param {string[]} ids
   */
  function saveFavorites(ids) {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
    } catch {
      /* private mode / quota — pins stay in-memory for this session */
    }
  }

  /**
   * @param {string} id
   * @returns {boolean}
   */
  function isFavorite(id) {
    return favorites.includes(id);
  }

  /**
   * Toggle a pin. Over the cap, ignore the add and toast.
   * @param {string} id
   */
  function toggleFavorite(id) {
    const idx = favorites.indexOf(id);
    if (idx >= 0) {
      favorites.splice(idx, 1);
    } else {
      if (favorites.length >= MAX_FAVORITES) {
        app.toast(`Up to ${MAX_FAVORITES} favorites`);
        return;
      }
      favorites.push(id);
    }
    saveFavorites(favorites);
  }

  /** @param {string} id */
  function pushRecent(id) {
    recents = [id, ...recents.filter((x) => x !== id)].slice(0, MAX_RECENTS);
    saveIds(RECENTS_KEY, recents);
  }

  /** @param {string} tid */
  function toggleCollapsed(tid) {
    if (collapsed.has(tid)) collapsed.delete(tid);
    else collapsed.add(tid);
    saveIds(COLLAPSED_KEY, collapsed);
    render();
  }

  /** @param {string} tid */
  function hideTopic(tid) {
    hidden.add(tid);
    saveIds(HIDDEN_KEY, hidden);
    app.toast('Topic hidden (this device)');
    render();
  }

  function unhideAll() {
    if (!hidden.size) return;
    hidden = new Set();
    saveIds(HIDDEN_KEY, hidden);
    render();
  }

  function collapseAllTopics() {
    for (const t of topics) collapsed.add(t.id);
    collapsed.add('other');
    saveIds(COLLAPSED_KEY, collapsed);
    render();
  }

  function expandAllTopics() {
    collapsed = new Set();
    saveIds(COLLAPSED_KEY, collapsed);
    render();
  }

  /**
   * Current search query (trimmed, lowercased). Empty string = no filter.
   * @returns {string}
   */
  function searchQuery() {
    return searchEl ? searchEl.value.trim().toLowerCase() : '';
  }

  /**
   * Show/hide the search clear button based on input contents.
   */
  function syncSearchClear() {
    if (!searchClearEl || !searchEl) return;
    searchClearEl.classList.toggle('hidden', !searchEl.value);
  }

  /** Load category pack metadata (names/counts/topics). */
  async function load() {
    categories = await loadCategories();
    topics = await loadTopics();
  }

  /**
   * Display label for a category id.
   * @param {string} id
   */
  function displayName(id) {
    return categoryName(id, categories);
  }

  /**
   * @returns {number} 1..3
   */
  function currentRound() {
    const f = app.state.funnel;
    return f && f.round ? f.round : 1;
  }

  /**
   * @returns {number}
   */
  function maxPicks() {
    const f = app.state.funnel;
    return (f && f.maxPicks) || 3;
  }

  /**
   * This player's picks for the current round.
   * @returns {string[]}
   */
  function myPicks() {
    const f = app.state.funnel;
    if (!f || !f.picks) return [];
    const list = f.picks[String(app.state.playerId)] || f.picks[app.state.playerId] || [];
    return Array.isArray(list) ? list.slice() : [];
  }

  /**
   * Paint the funnel overlay from app.state.funnel.
   */
  function render() {
    const f = app.state.funnel;
    if (!f || !gridEl) return;
    const round = f.round || 1;
    const max = f.maxPicks || 3;
    const mine = myPicks();
    const ids = Array.isArray(f.categoryIds) ? f.categoryIds : [];

    if (titleEl) titleEl.textContent = `Category · Round ${round}/3`;
    if (hintEl) {
      if (round === 3) hintEl.textContent = 'pick exactly 1 — this is the final vote';
      else if (round === 2) hintEl.textContent = `pick up to ${max} from the shortlist`;
      else hintEl.textContent = `pick up to ${max} categories`;
    }
    if (counterEl) {
      counterEl.textContent = round === 3
        ? (mine.length ? `1/${max} selected` : `0/${max} selected`)
        : `${mine.length}/${max} selected`;
    }

    // Waiting dots: one per connected player; filled only when maxed.
    if (progressEl) {
      progressEl.innerHTML = '';
      const roster = (app.state.roster || []).filter(
        (p) => p && p.connected !== false && !p.isSpectator,
      );
      const picksFor = (id) => {
        const picks = f.picks && (f.picks[String(id)] || f.picks[id]);
        return Array.isArray(picks) ? picks : null;
      };
      const isMaxed = (id) => {
        const picks = picksFor(id);
        return !!picks && picks.length >= max;
      };
      for (const p of roster) {
        const dot = document.createElement('span');
        dot.className = 'funnel-dot';
        if (isMaxed(p.id)) dot.classList.add('is-locked');
        if (p.id === app.state.playerId) dot.classList.add('is-you');
        const n = picksFor(p.id);
        const detail = n
          ? `${n.length}/${max} picks${n.length >= max ? ' (done)' : ''}`
          : 'waiting';
        dot.title = `${p.name} · ${detail}`;
        progressEl.appendChild(dot);
      }

      // "Everyone picked" = every connected player MAXED this round (host Next).
      let maxedN = Number(f.maxedCount);
      if (!Number.isFinite(maxedN)) {
        maxedN = roster.filter((p) => isMaxed(p.id)).length;
      }
      const total = Number.isFinite(Number(f.connectedCount))
        ? Number(f.connectedCount)
        : roster.length;
      const stillPicking = Math.max(0, total - maxedN);

      if (statusEl) {
        if (f.done) {
          statusEl.textContent = f.winner
            ? `Winner: ${displayName(f.winner)}`
            : 'Done';
        } else if (total === 0) {
          statusEl.textContent = 'Waiting for players…';
        } else if (stillPicking > 0) {
          statusEl.textContent = `Waiting for ${stillPicking} to finish picks (${maxedN}/${total} maxed)`;
        } else {
          statusEl.textContent = `Everyone picked (${maxedN}/${total}) — host can Next`;
        }
      }
    }

    // Category chips / radio rows.
    gridEl.innerHTML = '';
    const counts = f.counts || {};
    const isFinal = round === 3;
    const q = searchQuery();

    /**
     * Build one pick card (wrapped with a star toggle).
     * @param {string} id
     * @returns {HTMLDivElement}
     */
    const makeCard = (id) => {
      const wrap = document.createElement('div');
      wrap.className = 'funnel-card-wrap';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-card funnel-card' + (isFinal ? ' is-radio' : '');
      btn.dataset.categoryId = id;
      const selected = mine.includes(id);
      if (selected) btn.classList.add('is-nominated');

      const name = document.createElement('span');
      name.className = 'cat-name';
      name.textContent = displayName(id);

      // R3 only: show vote counts. Pack size is noise in R1/R2.
      if (isFinal) {
        const meta = document.createElement('span');
        meta.className = 'cat-count';
        const n = Number(counts[id]) || 0;
        meta.textContent = `${n} vote${n === 1 ? '' : 's'}`;
        btn.appendChild(name);
        btn.appendChild(meta);
      } else {
        btn.appendChild(name);
      }
      btn.addEventListener('click', () => togglePick(id));

      // Star / pin toggle — sibling of the pick button so it never counts as a pick.
      const fav = isFavorite(id);
      const star = document.createElement('button');
      star.type = 'button';
      star.className = 'funnel-star' + (fav ? ' is-on' : '');
      star.dataset.categoryId = id;
      star.setAttribute('aria-pressed', fav ? 'true' : 'false');
      star.setAttribute('aria-label', fav ? `Unpin ${displayName(id)}` : `Pin ${displayName(id)}`);
      star.title = fav ? 'Unpin' : 'Pin';
      star.textContent = '★';
      star.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(id);
        render();
      });

      // Keep the search field focused while clicking cards/stars (clear-on-blur).
      // mousedown (not pointerdown) so touch scroll on the grid still works.
      const keepFocus = (e) => e.preventDefault();
      btn.addEventListener('mousedown', keepFocus);
      star.addEventListener('mousedown', keepFocus);

      wrap.appendChild(btn);
      wrap.appendChild(star);
      return wrap;
    };

    /**
     * Append a 2-col grid of cards for `list`.
     * @param {HTMLElement} parent
     * @param {string[]} list
     */
    const appendCards = (parent, list) => {
      const wrap = document.createElement('div');
      wrap.className = 'funnel-topic-grid';
      for (const id of list) wrap.appendChild(makeCard(id));
      parent.appendChild(wrap);
    };

    // Non-empty search: flat filtered list (no topic headers). Stars stay on cards.
    if (q) {
      const filtered = ids.filter((id) => {
        const name = displayName(id).toLowerCase();
        return name.includes(q) || id.toLowerCase().includes(q);
      });
      appendCards(gridEl, filtered);
    } else if (isFinal) {
      // R3 is a short finalist list — keep it flat and easy to tap.
      appendCards(gridEl, ids);
    } else {
      // Group R1/R2: ★ Favorites + recents first, then collapsible topics.
      const favSet = new Set(favorites);
      const favIds = ids.filter((id) => favSet.has(id));
      const restIds = ids.filter((id) => !favSet.has(id));

      if (favIds.length) {
        const section = document.createElement('div');
        section.className = 'funnel-topic-section funnel-favorites-section';
        const h = document.createElement('h3');
        h.className = 'funnel-topic funnel-topic-favorites';
        h.textContent = '★ Favorites';
        section.appendChild(h);
        appendCards(section, favIds);
        gridEl.appendChild(section);
      }

      const recentIds = recents.filter((id) => restIds.includes(id) || favIds.includes(id));
      if (recentIds.length) {
        const tid = 'recent';
        const isCollapsed = collapsed.has(tid);
        const section = document.createElement('div');
        section.className =
          'funnel-topic-section funnel-favorites-section' +
          (isCollapsed ? ' is-collapsed' : '');

        const head = document.createElement('div');
        head.className = 'funnel-topic-head';
        const chev = document.createElement('button');
        chev.type = 'button';
        chev.className = 'funnel-topic-chev' + (isCollapsed ? ' is-collapsed' : '');
        chev.setAttribute('aria-expanded', isCollapsed ? 'false' : 'true');
        chev.setAttribute('aria-label', isCollapsed ? 'Expand Recent' : 'Collapse Recent');
        chev.textContent = isCollapsed ? '▸' : '▾';
        chev.addEventListener('click', () => toggleCollapsed(tid));

        const h = document.createElement('h3');
        h.className = 'funnel-topic funnel-topic-favorites';
        h.textContent = 'Recent';
        h.addEventListener('click', () => toggleCollapsed(tid));

        head.appendChild(chev);
        head.appendChild(h);
        section.appendChild(head);
        if (!isCollapsed) appendCards(section, recentIds);
        gridEl.appendChild(section);
      }

      const topicName = new Map(topics.map((t) => [t.id, t.name]));
      const topicOrder = topics.map((t) => t.id);
      const packTopic = new Map();
      for (const t of topics) {
        for (const pid of t.packs) packTopic.set(pid, t.id);
      }
      for (const c of categories) {
        if (c.topic && !packTopic.has(c.id)) packTopic.set(c.id, c.topic);
      }

      /** @type {Map<string, string[]>} */
      const groups = new Map();
      for (const id of restIds) {
        const tid = packTopic.get(id) || 'other';
        if (!groups.has(tid)) groups.set(tid, []);
        groups.get(tid).push(id);
      }

      const orderedTopics = [
        ...topicOrder.filter((t) => groups.has(t)),
        ...[...groups.keys()].filter((t) => !topicOrder.includes(t) && t !== 'other'),
        ...(groups.has('other') ? ['other'] : []),
      ];

      /**
       * Collapsible topic header + body. Hidden topics are omitted entirely.
       * @param {string} tid
       * @param {string[]} list
       */
      const appendTopicSection = (tid, list) => {
        if (hidden.has(tid)) return;
        const section = document.createElement('div');
        section.className =
          'funnel-topic-section' +
          (collapsed.has(tid) ? ' is-collapsed' : '');
        section.dataset.topicId = tid;

        const head = document.createElement('div');
        head.className = 'funnel-topic-head';

        const chev = document.createElement('button');
        chev.type = 'button';
        chev.className = 'funnel-topic-chev' + (collapsed.has(tid) ? ' is-collapsed' : '');
        chev.setAttribute('aria-expanded', collapsed.has(tid) ? 'false' : 'true');
        chev.setAttribute('aria-label', collapsed.has(tid) ? `Expand ${tid}` : `Collapse ${tid}`);
        chev.textContent = collapsed.has(tid) ? '▸' : '▾';
        chev.addEventListener('click', () => toggleCollapsed(tid));

        const h = document.createElement('h3');
        h.className = 'funnel-topic';
        h.textContent = topicName.get(tid) || (tid === 'other' ? 'More' : tid);
        h.addEventListener('click', () => toggleCollapsed(tid));

        const hide = document.createElement('button');
        hide.type = 'button';
        hide.className = 'funnel-topic-hide';
        hide.title = 'Hide this topic (this device)';
        hide.setAttribute('aria-label', `Hide ${h.textContent}`);
        hide.textContent = '×';
        hide.addEventListener('click', (e) => {
          e.stopPropagation();
          hideTopic(tid);
        });

        head.appendChild(chev);
        head.appendChild(h);
        head.appendChild(hide);
        section.appendChild(head);
        if (!collapsed.has(tid)) appendCards(section, list);
        gridEl.appendChild(section);
      };

      for (const tid of orderedTopics) {
        const list = groups.get(tid) || [];
        if (!list.length) continue;
        appendTopicSection(tid, list);
      }
    }

    // Host controls: same pattern as scoreboard "Next".
    // Enabled (blue) only when every connected player has maxed this round.
    if (btnContinue) {
      const show = app.isSelfHost() && !f.done;
      btnContinue.classList.toggle('hidden', !show);
      const roster = app.state.roster || [];
      const connected = roster.filter((p) => p && p.connected !== false);
      const allMaxed =
        typeof f.canAdvance === 'boolean'
          ? f.canAdvance
          : connected.length > 0 &&
            connected.every((p) => {
              const picks = f.picks && (f.picks[String(p.id)] || f.picks[p.id]);
              return Array.isArray(picks) && picks.length >= max;
            });
      btnContinue.textContent = 'Next';
      btnContinue.disabled = !allMaxed;
      // Same box always — only color/opacity change (no size jump).
      btnContinue.classList.add('btn-primary');
      btnContinue.classList.remove('btn-ghost', 'btn-success', 'btn-accent');
      btnContinue.title = allMaxed
        ? 'Everyone has picked — go to the next round'
        : 'Available when every player has used all their picks (host can also Skip)';
    }
    if (btnSkip) {
      btnSkip.classList.toggle('hidden', !(app.isSelfHost() && !f.done));
    }
    if (btnCollapseAll) {
      btnCollapseAll.classList.toggle('hidden', !!q || isFinal);
    }
    if (btnExpandAll) {
      btnExpandAll.classList.toggle('hidden', !!q || isFinal);
    }
    if (btnUnhide) {
      btnUnhide.classList.toggle('hidden', hidden.size === 0);
      btnUnhide.textContent = hidden.size
        ? `Show ${hidden.size} hidden`
        : 'Show hidden';
    }

    startTick(f.endsAt);
  }

  /**
   * Toggle / replace this round's picks and send funnel_pick.
   * R3 is radio (exactly 1). R1/R2 toggle up to max.
   * @param {string} catId
   */
  function togglePick(catId) {
    const f = app.state.funnel;
    if (!f || f.done) return;
    pressFeedback();
    const max = f.maxPicks || 3;
    let mine = myPicks();
    const idx = mine.indexOf(catId);

    if (f.round === 3) {
      // Radio: clicking the selected row keeps it (single pick required).
      mine = [catId];
    } else if (idx >= 0) {
      mine.splice(idx, 1);
    } else if (mine.length >= max) {
      app.toast(`Up to ${max} this round`);
      return;
    } else {
      mine.push(catId);
    }

    if (!app.net.sendFunnelPick(mine)) {
      app.toast('Not connected');
      return;
    }
    // Remember last picks for the "Recent" strip (device-local).
    if (mine.length) pushRecent(mine[mine.length - 1]);
    // Optimistic; funnel_state will confirm.
    if (!app.state.funnel.picks) app.state.funnel.picks = {};
    app.state.funnel.picks[String(app.state.playerId)] = mine.slice();
    render();
  }

  /**
   * Tick the round countdown label from endsAt (epoch ms).
   * @param {number} endsAt
   */
  function startTick(endsAt) {
    if (tickTimer) clearInterval(tickTimer);
    const lab = document.getElementById('timer-label');
    const total = TIMING.FUNNEL_ROUND_MS || 45000;
    const tick = () => {
      let left = (Number(endsAt) || 0) - Date.now();
      if (left > total) left = total;
      if (left < 0) left = 0;
      const frac = total > 0 ? left / total : 0;
      app.setTimerFraction(frac);
      // Backup timer only - bar is enough, no countdown copy.
      if (lab) lab.textContent = '';
      if (left <= 0) {
        clearInterval(tickTimer);
        tickTimer = null;
      }
    };
    tick();
    tickTimer = setInterval(tick, 250);
  }

  function stopTick() {
    if (tickTimer) {
      clearInterval(tickTimer);
      tickTimer = null;
    }
  }

  if (btnContinue) {
    btnContinue.addEventListener('click', () => {
      if (!app.isSelfHost()) return;
      if (!app.net.sendHostFunnelContinue()) app.toast('Not connected');
    });
  }

  if (btnSkip) {
    btnSkip.addEventListener('click', () => {
      if (!app.isSelfHost()) return;
      if (!app.net.sendHostSkipFunnel()) app.toast('Not connected');
    });
  }

  if (btnCollapseAll) {
    btnCollapseAll.addEventListener('click', () => {
      pressFeedback();
      collapseAllTopics();
    });
  }
  if (btnExpandAll) {
    btnExpandAll.addEventListener('click', () => {
      pressFeedback();
      expandAllTopics();
    });
  }
  if (btnUnhide) {
    btnUnhide.addEventListener('click', () => {
      pressFeedback();
      unhideAll();
    });
  }

  // Funnel search: filter cards by name/id. Clear button + clear-on-blur.
  if (searchEl) {
    searchEl.addEventListener('input', () => {
      syncSearchClear();
      render();
    });
    searchEl.addEventListener('blur', (e) => {
      // Ignore blur into the funnel cards/search (mousedown keepFocus handles
      // most cases; relatedTarget covers keyboard/tab navigation).
      const t = e.relatedTarget;
      if (t && t.closest && t.closest('.funnel-card-wrap, .funnel-search')) return;
      if (searchEl.value) {
        searchEl.value = '';
        syncSearchClear();
        render();
      }
    });
  }
  if (searchClearEl && searchEl) {
    searchClearEl.addEventListener('click', () => {
      searchEl.value = '';
      syncSearchClear();
      searchEl.focus();
      render();
    });
  }

  return {
    load,
    render,
    stopTick,
    displayName,
    get categories() {
      return categories.slice();
    },
  };
}
