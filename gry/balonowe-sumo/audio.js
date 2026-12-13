'use strict';
const BubbleAudio = (() => {
  let ac,
    master,
    fx,
    tune,
    voice,
    beat = 0,
    next = 0,
    pl = true,
    effects = true,
    music = true,
    blocked = false,
    active,
    lastVoice = -4;
  const clips = {};
  const start = () => {
    try {
      if (!ac) {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        master = ac.createGain();
        master.gain.value = 0.78;
        master.connect(ac.destination);
        fx = ac.createGain();
        fx.connect(master);
        tune = ac.createGain();
        tune.connect(master);
        set(effects, music, pl);
      }
      if (ac.state === 'suspended') ac.resume().catch(() => {});
    } catch {}
  };
  function set(s, m, p) {
    effects = s;
    music = m;
    pl = p;
    if (fx) {
      fx.gain.value = s ? 1 : 0;
      tune.gain.value = m ? 1 : 0;
    }
    if (!s && voice) voice.pause();
  }
  function talk(name, force = false) {
    if (!effects || blocked || !ac || (!force && ac.currentTime - lastVoice < 2.8)) return;
    lastVoice = ac.currentTime;
    if (voice) voice.pause();
    voice = clips[name] || (clips[name] = new Audio('assets/' + name + '.mp3'));
    voice.volume = 0.69;
    voice.currentTime = 0;
    voice.play().catch(() => {});
  }
  function tone(f, l, v, d = 0, type = 'sine', end = f, out = fx) {
    if (!ac || blocked || !(out === fx ? effects : music)) return;
    const o = ac.createOscillator(),
      g = ac.createGain(),
      t = ac.currentTime + d;
    o.type = type;
    o.frequency.value = f;
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(end, t + l);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(v, t + 0.011);
    g.gain.exponentialRampToValueAtTime(0.0001, t + l);
    o.connect(g);
    g.connect(out);
    o.start(t);
    o.stop(t + l + 0.01);
  }
  function play(k, v, own) {
    if (k === 'count') tone(v ? 0.8 * 600 : 900, 0.22, 0.21);
    if (k === 'ui') tone(520, 0.15, 0.13, 0, 'sine', 920);
    if (k === 'go') {
      tone(660, 0.33, 0.15);
      talk(pl ? 'v29' : 'hop', true);
    }
    if (k === 'hit') {
      tone(133 + v * 45, 0.25, 0.25, 0, 'sine', 49);
      tone(588, 0.144, 0.11, 0.015, 'triangle', 138);
      if (v === 2) tone(810, 0.22, 0.115, 0.07, 'sine', 1620);
      if (own && v === 2) talk(pl ? 'v6' : 'ha');
    }
    if (k === 'dash') tone(152, 0.19, own ? 0.126 : 0.043, 0, 'triangle', 840);
    if (k === 'spring') {
      tone(190, 0.31, 0.16, 0.01, 'triangle', 867);
      tone(484, 0.28, 0.1, 0.13, 'sine', 218);
    }
    if (k === 'power' || k === 'save')
      [523, 659, 784, 1046].forEach((n, j) => tone(n, 0.17, 0.115, j * 0.06));
    if (k === 'out') {
      for (let j = 0; j < 7; j++) tone(230 + j * 58, 0.14, 0.1, j * 0.041, 'sine', 440 + j * 97);
      if (own) talk(pl ? 'v26' : 'whoa');
    }
    if (k === 'end') {
      [392, 494, 587, 784, 988, 1175].forEach((n, j) => tone(n, 0.48, 0.16, j * 0.084, 'triangle'));
      talk(pl && v ? 'v14' : 'haha', true);
    }
  }
  function update(running, stopped) {
    if (!ac) return;
    if (stopped !== blocked) {
      blocked = stopped;
      master.gain.value = stopped ? 0 : 0.78;
      if (stopped && voice) voice.pause();
    }
    if (stopped || !running || !music) {
      active = false;
      return;
    }
    if (!active) {
      beat = 0;
      next = ac.currentTime;
      active = true;
    }
    const notes = [
      12, 0, 16, 19, 0, 16, 14, 0, 12, 16, 0, 14, 0, 7, 9, 0, 7, 0, 12, 16, 0, 19, 21, 0, 19, 0, 16, 0, 14,
      12, 0, 0,
    ];
    while (next < ac.currentTime + 0.12) {
      let dt = Math.max(0, next - ac.currentTime);
      const m = beat % 32,
        b = [130.81, 110, 87.31, 98][m >> 3],
        n = notes[m];
      if (m % 4 === 0) tone(144, 0.19, 0.114, dt, 'sine', 43, tune);
      if (m % 4 === 2 || m % 8 === 7) tone(1270, 0.06, 0.035, dt, 'triangle', 230, tune);
      if (m % 4 === 0 || m % 8 === 3) tone(b * (m % 8 === 3 ? 1.5 : 1), 0.29, 0.087, dt, 'triangle', b, tune);
      if (n && (beat % 64 < 32 || m % 3))
        tone(261.63 * 2 ** (n / 12), 0.234, 0.045, dt, 'sine', 261.63 * 2 ** (n / 12), tune);
      next = Math.max(next + 0.131, ac.currentTime);
      beat++;
    }
  }
  return { start, set, play, update };
})();
