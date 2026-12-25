/**
 * 3-round category funnel overlay.
 *
 * R1: all categories, up to 3 picks (toggle).
 * R2: shortlist from R1 picks, up to 2.
 * R3: top X from R2 counts, exactly 1 (radio). Winner starts the game.
 */

import { loadCategories, loadTopics, categoryName } from './packs.js';
import { TIMING } from '../shared/protocol.js';
import { pressFeedback, buzz } from './audio.js';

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

  /** @type {{id:string,name:string,questionCount:number,topic?:string}[]} */
  let categories = [];
  /** @type {{id:string,name:string,packs:string[]}[]} */
  let topics = [];
  /** Countdown interval for the round timer label. */
  let tickTimer = null;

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

    // Waiting dots: one per connected player; filled when they locked picks.
    if (progressEl) {
      progressEl.innerHTML = '';
      const roster = app.state.roster || [];
      for (const p of roster) {
        if (p.connected === false) continue;
        const dot = document.createElement('span');
        dot.className = 'funnel-dot';
        const locked = f.picks && f.picks[String(p.id)] != null;
        if (locked) dot.classList.add('is-locked');
        if (p.id === app.state.playerId) dot.classList.add('is-you');
        dot.title = `${p.name}${locked ? ' · picked' : ' · waiting'}`;
        progressEl.appendChild(dot);
      }
      const waiting = roster.filter(
        (p) => p.connected !== false && !(f.picks && f.picks[String(p.id)] != null)
      ).length;
      if (statusEl) {
        if (f.done) {
          statusEl.textContent = f.winner
            ? `Winner: ${displayName(f.winner)}`
            : 'Done';
        } else if (waiting > 0) {
          statusEl.textContent = `Waiting for others… (${waiting})`;
        } else {
          statusEl.textContent = 'Everyone picked';
        }
      }
    }

    // Category chips / radio rows.
    gridEl.innerHTML = '';
    const counts = f.counts || {};
    const isFinal = round === 3;

    /**
     * @param {string} id
     * @returns {HTMLButtonElement}
     */
    const makeCard = (id) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-card funnel-card' + (isFinal ? ' is-radio' : '');
      btn.dataset.categoryId = id;
      const selected = mine.includes(id);
      if (selected) btn.classList.add('is-nominated');

      const name = document.createElement('span');
      name.className = 'cat-name';
      name.textContent = displayName(id);

      const meta = document.createElement('span');
      meta.className = 'cat-count';
      if (isFinal) {
        const n = Number(counts[id]) || 0;
        meta.textContent = `${n} vote${n === 1 ? '' : 's'}`;
      } else {
        const cat = categories.find((c) => c.id === id);
        meta.textContent = cat ? `${cat.questionCount || 40} questions` : id;
      }

      btn.appendChild(name);
      btn.appendChild(meta);
      btn.addEventListener('click', () => togglePick(id));
      return btn;
    };

    // R3 is a short finalist list — keep it flat and easy to tap.
    if (isFinal) {
      for (const id of ids) gridEl.appendChild(makeCard(id));
    } else {
      // Group R1/R2 by topic so 80+ packs stay scannable.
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
      for (const id of ids) {
        const tid = packTopic.get(id) || 'other';
        if (!groups.has(tid)) groups.set(tid, []);
        groups.get(tid).push(id);
      }

      const orderedTopics = [
        ...topicOrder.filter((t) => groups.has(t)),
        ...[...groups.keys()].filter((t) => !topicOrder.includes(t) && t !== 'other'),
        ...(groups.has('other') ? ['other'] : []),
      ];

      for (const tid of orderedTopics) {
        const list = groups.get(tid) || [];
        if (!list.length) continue;
        const section = document.createElement('div');
        section.className = 'funnel-topic-section';
        const h = document.createElement('h3');
        h.className = 'funnel-topic';
        h.textContent = topicName.get(tid) || (tid === 'other' ? 'More' : tid);
        section.appendChild(h);
        const wrap = document.createElement('div');
        wrap.className = 'funnel-topic-grid';
        for (const id of list) wrap.appendChild(makeCard(id));
        section.appendChild(wrap);
        gridEl.appendChild(section);
      }
    }

    // Host controls: same pattern as scoreboard "Next".
    // Enabled (blue) only when every connected player has maxed this round.
    if (btnContinue) {
      const show = !!app.state.isHost && !f.done;
      btnContinue.classList.toggle('hidden', !show);
      const roster = app.state.roster || [];
      const connected = roster.filter((p) => p && p.connected !== false);
      const allMaxed =
        connected.length > 0 &&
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
        : 'Available when every player has used all their picks (or the timer ends)';
    }
    if (btnSkip) {
      btnSkip.classList.toggle('hidden', !(app.state.isHost && !f.done));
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
    const fill = document.getElementById('timer-bar-fill');
    const lab = document.getElementById('timer-label');
    const total = TIMING.FUNNEL_ROUND_MS || 45000;
    const tick = () => {
      let left = (Number(endsAt) || 0) - Date.now();
      if (left > total) left = total;
      if (left < 0) left = 0;
      const secs = Math.ceil(left / 1000);
      const frac = total > 0 ? left / total : 0;
      if (fill) {
        const pct = Math.max(0, Math.min(1, frac)) * 100;
        fill.style.width = `${pct}%`;
        fill.classList.toggle('warn', pct <= 40 && pct > 15);
        fill.classList.toggle('danger', pct <= 15);
      }
      if (lab) {
        const max = maxPicks();
        lab.textContent =
          left <= 0
            ? 'Wrapping up…'
            : `Round closes in ${secs}s — pick ${max} or wait for the timer`;
      }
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
      if (!app.state.isHost) return;
      if (!app.net.sendHostFunnelContinue()) app.toast('Not connected');
    });
  }

  if (btnSkip) {
    btnSkip.addEventListener('click', () => {
      if (!app.state.isHost) return;
      if (!app.net.sendHostSkipFunnel()) app.toast('Not connected');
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
