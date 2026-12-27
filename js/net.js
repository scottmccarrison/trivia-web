/**
 * WebSocket client for the trivia room protocol.
 *
 * Connects to: GET /api/room/{CODE}?name=&resumeToken=&spectate=1 (WebSocket)
 * Room codes: 4 chars from ABCDEFGHJKLMNPQRSTUVWXYZ (no I/O).
 *
 * Session object exposes typed send helpers for every client→server
 * message and re-emits every server→client type as an event of the
 * same name. Reconnect uses a resumeToken cached by the caller.
 */

import { TIMING } from '../shared/protocol.js';
import { urlPrefix as sharedUrlPrefix, sameId } from '../shared/util.js';

/** Alphabet for room codes — no I/O. */
export const ROOM_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ';

/**
 * Generate a 4-char room code from the no-I/O alphabet.
 * @returns {string}
 */
export function generateRoomCode() {
  let out = '';
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  for (let i = 0; i < 4; i++) {
    out += ROOM_ALPHABET[bytes[i] % ROOM_ALPHABET.length];
  }
  return out;
}

/**
 * @param {object} opts
 * @param {string} opts.roomCode
 * @param {string} [opts.name]
 * @param {string} [opts.resumeToken]
 * @param {boolean} [opts.spectate] join as spectator (`?spectate=1`)
 * @param {(msg: object) => void} opts.onMessage
 * @param {() => void} [opts.onOpen]
 * @param {(ev: CloseEvent) => void} [opts.onClose]
 * @param {(err: unknown) => void} [opts.onError]
 * @param {(message: string) => void} [opts.onFatal] give-up (no more reconnect)
 */
export function createNet(opts) {
  const listeners = Object.create(null);
  /** Max reconnect tries when we have never received `welcome` (H2). */
  const MAX_RECONNECT_NO_WELCOME = 1;
  let ws = null;
  let closedByUser = false;
  let reconnectAttempts = 0;
  let reconnectTimer = null;
  let pingTimer = null;
  let pongTimer = null;
  let roomCode = String(opts.roomCode || '').toUpperCase();
  let name = opts.name || '';
  let resumeToken = opts.resumeToken || '';
  let spectate = !!opts.spectate;
  /** True once the server has sent `welcome` (session is real). */
  let gotWelcome = false;

  function emit(event, payload) {
    const fns = listeners[event];
    if (!fns) return;
    for (const fn of fns) {
      try {
        fn(payload);
      } catch (e) {
        console.error(e);
      }
    }
  }

  function urlPrefix() {
    return sharedUrlPrefix();
  }

  function buildWsUrl(code) {
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    const params = new URLSearchParams();
    if (name) params.set('name', name);
    if (resumeToken) params.set('resumeToken', resumeToken);
    // Preferred spectator join flag on the WS upgrade URL.
    if (spectate) params.set('spectate', '1');
    const qs = params.toString();
    return `${proto}//${location.host}${urlPrefix()}/api/room/${code}${qs ? `?${qs}` : ''}`;
  }

  function sendRaw(obj) {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(obj));
      return true;
    }
    return false;
  }

  function clearTimers() {
    if (reconnectTimer) {
      clearTimeout(reconnectTimer);
      reconnectTimer = null;
    }
    if (pingTimer) {
      clearInterval(pingTimer);
      pingTimer = null;
    }
    if (pongTimer) {
      clearTimeout(pongTimer);
      pongTimer = null;
    }
  }

  /**
   * Force-drop a half-dead socket and schedule reconnect (heartbeat miss).
   */
  function recycleDeadSocket() {
    if (closedByUser) return;
    try {
      if (ws) ws.close();
    } catch {
      /* ignore */
    }
    scheduleReconnect();
  }

  function armPongTimeout() {
    if (pongTimer) clearTimeout(pongTimer);
    pongTimer = setTimeout(() => {
      pongTimer = null;
      recycleDeadSocket();
    }, TIMING.PONG_TIMEOUT_MS);
  }

  function detachSocket() {
    if (!ws) return;
    try {
      ws.close();
    } catch {
      /* ignore */
    }
    ws = null;
  }

  function attach() {
    clearTimers();
    detachSocket();
    /** @type {WebSocket} */
    let sock;
    try {
      sock = new WebSocket(buildWsUrl(roomCode));
      ws = sock;
    } catch (e) {
      opts.onError && opts.onError(e);
      scheduleReconnect();
      return;
    }

    sock.addEventListener('open', () => {
      if (sock !== ws) return;
      reconnectAttempts = 0;
      // Identify ourselves; server replies with `welcome`.
      sendRaw({
        type: 'hello',
        name: name || undefined,
        joinMode: spectate ? 'spectate' : 'play',
      });
      // Keep-alive every 15s; if pong misses once, recycle the socket.
      pingTimer = setInterval(() => {
        if (!sendRaw({ type: 'ping' })) return;
        armPongTimeout();
      }, TIMING.PING_INTERVAL_MS);
      opts.onOpen && opts.onOpen();
      emit('open', {});
    });

    sock.addEventListener('message', (e) => {
      if (sock !== ws) return;
      let data;
      try {
        data = JSON.parse(e.data);
      } catch {
        return;
      }
      if (!data || typeof data.type !== 'string') return;

      // Track identity / resumeToken from welcome.
      if (data.type === 'welcome') {
        gotWelcome = true;
        if (typeof data.resumeToken === 'string' && data.resumeToken) {
          resumeToken = data.resumeToken;
        }
      }
      if (data.type === 'pong' && pongTimer) {
        clearTimeout(pongTimer);
        pongTimer = null;
      }

      // 404-class room errors before welcome: stop, do not reconnect (H2).
      if (data.type === 'error' && !gotWelcome) {
        const code = String(data.code || '');
        const msg = String(data.message || '');
        if (/not[_ ]?found|not[_ ]?initialized|unknown|no[_ ]?room|404|room_not_found/i.test(`${code} ${msg}`)) {
          giveUp('Room not found');
          return;
        }
      }

      if (opts.onMessage) {
        try {
          opts.onMessage(data);
        } catch (err) {
          console.error(err);
        }
      }
      emit(data.type, data);
    });

    sock.addEventListener('error', (e) => {
      if (sock !== ws) return;
      opts.onError && opts.onError(e);
      emit('error', e);
    });

    sock.addEventListener('close', (e) => {
      // Detached socket: ignore (attach() replaced it).
      if (sock !== ws) return;
      clearTimers();
      if (closedByUser) {
        opts.onClose && opts.onClose(e);
        emit('close', e);
        return;
      }
      opts.onClose && opts.onClose(e);
      emit('close', e);
      // Transport drop before welcome is not proof the room is missing.
      // scheduleReconnect gives up after MAX_RECONNECT_NO_WELCOME tries.
      scheduleReconnect();
    });
  }

  /**
   * Stop all reconnect activity and notify the caller (H2).
   * @param {string} message
   */
  function giveUp(message) {
    closedByUser = true;
    clearTimers();
    // Notify before socket close so the caller can clear room state first
    // (avoids a spurious "Reconnecting…" toast from onClose).
    opts.onFatal && opts.onFatal(message);
    emit('fatal', message);
    if (ws) {
      try {
        ws.close();
      } catch {
        /* ignore */
      }
    }
  }

  function scheduleReconnect() {
    if (closedByUser || reconnectTimer) return;
    // Cap attempts when never welcomed so we cannot retry forever (H2).
    if (!gotWelcome && reconnectAttempts >= MAX_RECONNECT_NO_WELCOME) {
      giveUp('Room not found');
      return;
    }
    reconnectAttempts += 1;
    // Fast while a live session is at stake (cap 3s, not 10s).
    const delay = Math.min(TIMING.RECONNECT_MAX_DELAY_MS, 400 * Math.pow(1.5, reconnectAttempts));
    reconnectTimer = setTimeout(() => {
      reconnectTimer = null;
      attach();
    }, delay);
  }

  /**
   * Immediately reconnect when the tab becomes visible or the network
   * comes back (phone lock/unlock, Wi-Fi roam).
   */
  function onWake() {
    if (closedByUser) return;
    if (ws && ws.readyState === WebSocket.OPEN) return;
    if (ws && ws.readyState === WebSocket.CONNECTING) return;
    if (reconnectTimer) {
      clearTimeout(reconnectTimer);
      reconnectTimer = null;
    }
    // Only reset the never-welcomed cap after a real session exists.
    if (gotWelcome) reconnectAttempts = 0;
    attach();
  }

  const onVisibility = () => {
    if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
      onWake();
    }
  };
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', onVisibility);
  }
  if (typeof window !== 'undefined') {
    window.addEventListener('online', onWake);
    window.addEventListener('focus', onWake);
  }

  function removeWakeListeners() {
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', onVisibility);
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('online', onWake);
      window.removeEventListener('focus', onWake);
    }
  }

  attach();

  return {
    /**
     * Register a listener. Also supports the `onMessage` constructor hook.
     * @param {string} event
     * @param {(payload: any) => void} fn
     */
    on(event, fn) {
      (listeners[event] = listeners[event] || []).push(fn);
    },

    /** @param {string} [newName] */
    setName(newName) {
      name = (newName || '').slice(0, 16);
    },

    /** @returns {string} */
    get name() {
      return name;
    },

    get roomCode() {
      return roomCode;
    },

    get resumeToken() {
      return resumeToken;
    },

    get isOpen() {
      return !!(ws && ws.readyState === WebSocket.OPEN);
    },

    // ---- client → server helpers (exact protocol) ----

    /** {{name?}} */
    sendHello(n) {
      return sendRaw({
        type: 'hello',
        name: n || name || undefined,
        joinMode: spectate ? 'spectate' : 'play',
      });
    },

    /** {name} */
    sendSetNickname(n) {
      name = (n || '').slice(0, 16);
      return sendRaw({ type: 'set_nickname', name });
    },

    /** {ready: boolean} */
    sendSetReady(ready) {
      return sendRaw({ type: 'set_ready', ready: !!ready });
    },

    /** {categoryId} */
    sendHostPickCategory(categoryId) {
      return sendRaw({ type: 'host_pick_category', categoryId });
    },

    /** {categoryIds: string[]} replace this funnel round's picks */
    sendFunnelPick(categoryIds) {
      return sendRaw({
        type: 'funnel_pick',
        categoryIds: Array.isArray(categoryIds) ? categoryIds.slice() : [],
      });
    },

    /** {} host: force next funnel round / resolve R3 */
    sendHostFunnelContinue() {
      return sendRaw({ type: 'host_funnel_continue' });
    },

    /** {} host: abort funnel, use mixed, start game */
    sendHostSkipFunnel() {
      return sendRaw({ type: 'host_skip_funnel' });
    },

    /** {} */
    sendHostStartGame() {
      return sendRaw({ type: 'host_start_game' });
    },

    /** {questionId, choiceIndex} */
    sendSubmitAnswer(questionId, choiceIndex) {
      return sendRaw({ type: 'submit_answer', questionId, choiceIndex });
    },

    /** {} */
    sendHostSkipQuestion() {
      return sendRaw({ type: 'host_skip_question' });
    },

    /** {targetId} */
    sendHostKick(targetId) {
      return sendRaw({ type: 'host_kick', targetId });
    },

    /** {} */
    sendHostEndGame() {
      return sendRaw({ type: 'host_end_game' });
    },

    /** {} */
    sendPlayAgain() {
      return sendRaw({ type: 'play_again' });
    },

    /** {n: 5|10|15} */
    sendSetQuestionCount(n) {
      return sendRaw({ type: 'set_question_count', n: Number(n) });
    },

    /** {amount} lock final-question wager */
    sendSubmitWager(amount) {
      return sendRaw({ type: 'submit_wager', amount: Number(amount) });
    },

    /** {} host: force start of final question after wagers */
    sendHostWagerContinue() {
      return sendRaw({ type: 'host_wager_continue' });
    },

    /** {} host: new game, same category, skip lobby/funnel */
    sendHostRematch() {
      return sendRaw({ type: 'host_rematch' });
    },

    /** {emoji} */
    sendReaction(emoji) {
      return sendRaw({ type: 'reaction', emoji });
    },

    /** {} */
    sendPing() {
      return sendRaw({ type: 'ping' });
    },

    close() {
      closedByUser = true;
      clearTimers();
      removeWakeListeners();
      if (ws) {
        try {
          ws.close();
        } catch {
          /* ignore */
        }
      }
      ws = null;
    },
  };
}
