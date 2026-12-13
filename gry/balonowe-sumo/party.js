'use strict';
const BubbleParty = (() => {
  const P = BubblePhysics;
  const keys =
    'x y vx vy dx dy cd boost bump hit away spawn shield fast run score kos hits perfect combo chain'.split(
      ' '
    );
  const round = x => Math.round(x * 1000) / 1000;
  let state = null,
    vers = 0,
    mode = false,
    game = null,
    peers = [],
    latest = null,
    recv = 0,
    tickAt = -500,
    out = 0,
    scoredId = 0,
    paused = false,
    fromPeer = new Map(),
    cb,
    remotePaused = false,
    ask = false,
    stamp = 0,
    ended = false,
    roomKey = '',
    waiting = false;
  const service = () => window.EdekParty;
  const ok = () =>
    !!service() && typeof service().send === 'function' && typeof service().open === 'function';
  const connected = () => !!(state?.connected && state.room && state.me && state.players?.includes(state.me));
  const host = () => connected() && state.me === state.host;
  const list = () =>
    connected() ? [state.host, ...state.players.filter(x => x !== state.host)].slice(0, 4) : [];
  const me = () => peers.indexOf(state?.me);
  function enter() {
    if (!ok()) return;
    if (!connected()) {
      waiting = true;
      service().open();
      return;
    }
    mode = true;
    waiting = false;
    roomKey = state.room;
    clearGame();
    cb.lobby();
  }
  function clearGame() {
    game = latest = null;
    out = stamp = 0;
    paused = remotePaused = ask = ended = false;
    fromPeer.clear();
    peers = [];
  }
  function leave() {
    mode = waiting = false;
    clearGame();
  }
  function status(s) {
    if (!s) return;
    const before = state?.host;
    state = { ...s, players: [...(s.players || [])] };
    if (!connected()) {
      if (mode) {
        leave();
        cb.dropped();
      }
      return;
    }
    if ((!mode && (waiting || cb.idle())) || (roomKey !== state.room && mode)) {
      enter();
      return;
    }
    if (!mode) return;
    if (before !== s.host || (game && !ended && peers.some(x => !s.players.includes(x)))) {
      clearGame();
      cb.lobby();
      return;
    }
    if (!game) cb.lobby();
  }
  function start(stage) {
    if (!host() || !mode || list().length < 2) return;
    clearGame();
    peers = list();
    vers = Date.now();
    game = P.init(stage, peers.length);
    if (window.EdekParty?.justStarted) game.t = 0;
    cb.round(game, 0);
  }
  function input(i) {
    let a = fromPeer.get(peers[i]);
    if (!a || performance.now() - a.t > 420) return {};
    const k = { x: a.x, y: a.y, dash: a.pending };
    a.pending = false;
    return k;
  }
  function stopping() {
    if (!mode || !game || ended) return false;
    if (!host()) return remotePaused || performance.now() - recv > 1900;
    return [...fromPeer.values()].some(e => e.stop && performance.now() - e.t < 3000);
  }
  function pack() {
    if (!game) return { k: 'l', stage: cb.stage() };
    const m = game;
    return {
      k: 's',
      id: vers,
      players: peers,
      stage: m.stage,
      t: round(m.t),
      r: round(m.r),
      wx: round(m.wx),
      wy: round(m.wy),
      loot: m.loot,
      data: m.ps.map(p => keys.map(k => round(p[k]))),
      end: m.end,
      winner: m.winner,
      paused: !m.end && (paused || stopping()),
      events: m.events,
    };
  }
  function pulse(u, stop) {
    if (!mode || !connected()) return;
    const now = performance.now();
    if (now - tickAt < (game && !ended ? 79 : 225)) return;
    tickAt = now;
    paused = stop;
    const m = host()
      ? pack()
      : { k: 'i', id: vers, x: round(u.x || 0), y: round(u.y || 0), dash: out, stop, again: ask };
    try {
      service().send({ bb: 1, ...m });
    } catch {}
  }
  function receive(from, p) {
    if (!mode || !connected() || !p || p.bb !== 1 || !state.players.includes(from)) return;
    const now = performance.now();
    if (host()) {
      if (
        p.k !== 'i' ||
        p.id !== vers ||
        !game ||
        !peers.includes(from) ||
        !Number.isFinite(p.x) ||
        !Number.isFinite(p.y) ||
        !Number.isSafeInteger(p.dash)
      )
        return;
      const a = fromPeer.get(from);
      fromPeer.set(from, {
        x: P.clamp(p.x, -1, 1),
        y: P.clamp(p.y, -1, 1),
        t: now,
        stop: !!p.stop,
        d: p.dash,
        pending: a?.pending || p.dash > (a?.d || 0),
      });
      if (p.again && ended) cb.again();
      return;
    }
    if (from !== state.host) return;
    if (p.k === 'l') {
      if (game) {
        clearGame();
        cb.lobby();
      }
      if ([0, 1, 2].includes(p.stage)) cb.select(p.stage);
      return;
    }
    if (
      p.k !== 's' ||
      !Number.isSafeInteger(p.id) ||
      !Array.isArray(p.players) ||
      p.players.length < 2 ||
      p.players.length > 4 ||
      !p.players.includes(state.me) ||
      p.players[0] !== state.host ||
      !p.players.every(q => state.players.includes(q)) ||
      ![0, 1, 2].includes(p.stage)
    )
      return;
    if (
      !Array.isArray(p.data) ||
      p.data.length !== p.players.length ||
      !p.data.every(
        row =>
          Array.isArray(row) &&
          row.length === keys.length &&
          row.every(v => Number.isFinite(v) && Math.abs(v) < 1e6)
      )
    )
      return;
    if (
      ![p.t, p.r, p.wx, p.wy].every(Number.isFinite) ||
      !Array.isArray(p.events) ||
      p.events.length > 12 ||
      !p.events.every(
        e =>
          Array.isArray(e) &&
          e.length === 6 &&
          [e[0], ...e.slice(2)].every(Number.isFinite) &&
          p.data[e[2]] &&
          (e[1] !== 'out' || e[5] < 0 || p.data[e[5]])
      )
    )
      return;
    if (p.loot && ![p.loot.x, p.loot.y].every(Number.isFinite)) return;
    if (
      p.id <= scoredId ||
      p.t < -2.5 ||
      p.t > P.duration + 0.1 ||
      p.r < 250 ||
      p.r > P.field ||
      !Number.isInteger(p.winner) ||
      p.winner < -1 ||
      p.winner >= p.players.length
    )
      return;
    if (
      p.data.some(
        row => !Number.isSafeInteger(row[15]) || row[15] < 1 || !Number.isSafeInteger(row[16]) || row[16] < 0
      )
    )
      return;
    if (!game || vers !== p.id) {
      if (game && vers > p.id) return;
      clearGame();
      peers = p.players;
      vers = p.id;
      game = P.init(p.stage, peers.length);
      cb.round(game, me());
    } else if (p.t < stamp || p.data.length !== peers.length || ended) return;
    recv = now;
    stamp = p.t;
    remotePaused = !!p.paused;
    latest = p;
  }
  function follow(dt) {
    const p = latest,
      m = game;
    if (!p || !m || ended) return;
    const f = 1 - Math.exp(-dt * 24),
      age = P.clamp((performance.now() - recv) * 0.001, 0, 0.094);
    for (let player of m.ps) {
      let row = p.data[player.i],
        snap = p.end || !!player.away !== !!row[10] || Math.hypot(row[0] - player.x, row[1] - player.y) > 160;
      for (let j = 0; j < keys.length; j++) {
        let k = keys[j],
          v = row[j];
        if (!snap && j <= 1) v = player[k] + (v + row[j + 2] * age - player[k]) * f;
        player[k] = v;
      }
    }
    Object.assign(m, {
      t: p.t,
      r: p.r,
      wx: p.wx,
      wy: p.wy,
      loot: p.loot,
      events: p.events,
      end: p.end,
      winner: p.winner,
    });
  }
  function init(callback) {
    cb = callback;
    window.addEventListener('edek:party', ({ detail: e }) => {
      if (e?.type === 'state') status(e.state);
      if (e?.type === 'message') receive(e.from, e.payload);
    });
    if (ok()) status(service().state);
  }
  return {
    init,
    refresh: () => {
      if (ok() && !mode) status(service().state);
    },
    ok,
    enter,
    leave,
    host,
    list,
    me,
    start,
    stopping,
    input,
    pulse,
    follow,
    connected,
    room: () => state?.room || '',
    active: () => mode,
    finished: () => {
      ended = true;
      if (mode) scoredId = vers;
    },
    vote: () => {
      ask = true;
    },
    dash: () => out++,
    lobby: () => {
      clearGame();
      cb.lobby();
    },
  };
})();
