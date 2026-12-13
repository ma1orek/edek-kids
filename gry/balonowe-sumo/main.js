'use strict';
(() => {
  const P = BubblePhysics,
    A = BubbleArt,
    S = BubbleAudio,
    N = BubbleParty;
  const $ = n => document.getElementById(n),
    show = (n, on) => ($(n).hidden = !on),
    txt = (n, s) => {
      if ($(n).textContent !== s) $(n).textContent = s;
    };
  const get = k => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  };
  const save = (k, v) => {
    try {
      localStorage.setItem(k, v);
    } catch {}
  };
  const query = new URLSearchParams(location.search);
  const pick = query.get('lang');
  let lang =
    [pick, get('edek.lang')].find(x => ['pl', 'en'].includes(x)) ||
    (/^pl\b/i.test(navigator.language) ? 'pl' : 'en');
  const l = (a, b) => (lang === 'pl' ? a : b);
  const key = 'edek.balonowe-sumo.';
  let sound = get(key + 'sound') !== '0',
    music = get(key + 'music') !== '0',
    stage = P.clamp(+get(key + 'stage') | 0, 0, 2);
  let medals = (+get(key + 'medals') | 0) & 7;
  let high = Number(get(key + 'best')) || 0;
  let scene = 'home',
    kind = 'solo',
    match = null,
    index = 0,
    modal = '',
    done = false,
    paused = false,
    freeze = false,
    lastCount = -1,
    lastEvent = 0,
    acc = 0,
    last = 0,
    concept,
    arena,
    toast,
    lastMenu = false,
    gameOver = 0,
    again = false,
    oldStop = false;
  const touch = matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints > 0;
  $('bb').classList.toggle('touch', touch);
  const names = ['Edek', 'Fibi', 'Bibi', 'Kiwi'];
  const palettes = A.teams;
  const icon = k => '<svg aria-hidden="true"><use href="#' + k + '"/></svg>';
  const sdk = () => window.EdekWorld;
  const blocked = () => !!(typeof sdk()?.isOpen === 'function' ? sdk().isOpen() : sdk()?.isOpen);
  const guest = () => kind === 'party' && N.active() && !N.host();
  const unit = () => l('pkt', 'pts');
  const map = (chosen = stage) =>
    [
      [l('Zatoka Edka', 'Edek Bay'), l('Kałuże i dwie sprężyny', 'Puddles and two springs')],
      [l('Lodowa wyspa', 'Frost Island'), l('Śliski lód i cztery sprężyny', 'Slippery ice and four springs')],
      [l('Wyspa wichrów', 'Gust Island'), l('Silny wiatr i trzy sprężyny', 'Strong wind and three springs')],
    ][chosen];
  const stars = () => [1, 2, 4].filter(i => medals & i).length;
  function best() {
    txt(
      'best',
      high
        ? l('Twój rekord  ', 'Personal best  ') + high + ' ' + unit()
        : l('Wybij rywala za burtę!', 'Bump your rival overboard!')
    );
  }
  function select(i, local = true) {
    stage = (i + 3) % 3;
    if (local) save(key + 'stage', String(stage));
    txt('mapName', map()[0]);
    $('mapThumb').style.backgroundImage = 'url("assets/bay' + stage + '.webp")';
    txt('medal', medals & (1 << stage) ? '★' : '');
    txt('mapDesc', map()[1]);
    if (modal === 'lobby') {
      txt('lobbyStage', map()[0]);
      lastMenu = false;
    }
  }
  function soundIcons() {
    S.set(sound, music, lang === 'pl');
    for (let [b, x, a, o] of [
      [
        'audio',
        sound,
        l('Wycisz głos i efekty', 'Mute voice and effects'),
        l('Włącz głos i efekty', 'Enable voice and effects'),
      ],
      ['tune', music, l('Wycisz muzykę', 'Mute music'), l('Włącz muzykę', 'Enable music')],
    ]) {
      $(b).classList.toggle('off', !x);
      $(b).setAttribute('aria-pressed', String(x));
      title(b, x ? a : o);
    }
  }
  function title(id, s) {
    $(id).setAttribute('aria-label', s);
    $(id).title = s;
  }
  function language() {
    document.documentElement.lang = lang;
    document.title = l('Balonowe sumo', 'Bubble Bump') + ' | Edek World';
    const dict = {
      solo: l('Puchar Edka', 'Edek Cup'),
      cup: l('Solo  •  3 rywali  •  3 życia', 'Solo  •  3 rivals  •  3 lives'),
      brawl: l('Zadyma', 'Brawl'),
      two: l('We dwoje', 'Two players'),
      invite: l('Pokój', 'Room'),
      dash: l('Zryw', 'Dash'),
    };
    document.querySelectorAll('#bb [data-l]').forEach(x => (x.textContent = dict[x.dataset.l]));
    txt('lang', lang.toUpperCase());
    title('lang', l('Switch to English', 'Zmień na polski'));
    title('how', l('Jak grać?', 'How to play'));
    title('hold', l('Pauza', 'Pause'));
    title('left', l('Poprzednia arena', 'Previous arena'));
    title('right', l('Następna arena', 'Next arena'));
    txt('partA', l('BALONOWE', 'BUBBLE'));
    txt('partB', l('SUMO', 'BUMP'));
    txt('goal', l('DO 5 WYBIĆ', 'FIRST TO 5'));
    show('invite', N.ok());
    $('bb').classList.toggle('online', N.ok());
    select(stage, false);
    best();
    soundIcons();
    layout();
  }
  function rect(n) {
    let a = $(n).getBoundingClientRect();
    return { x: a.x, y: a.y, w: a.width, h: a.height };
  }
  function layout() {
    concept = rect('poster');
    arena = rect('field');
  }
  function message(s) {
    txt('notice', s);
    show('notice', true);
    clearTimeout(toast);
    toast = setTimeout(() => show('notice', false), 2450);
  }
  function button(parent, label, fn, style = '', symbol = '') {
    const el = document.createElement('button');
    el.className = 'big ' + style;
    if (symbol) el.innerHTML = icon(symbol);
    el.append(document.createTextNode(label));
    el.onclick = () => {
      if (!blocked()) {
        S.start();
        S.play('ui');
        fn();
      }
    };
    parent.append(el);
    return el;
  }
  const act = (...a) => button($('actions'), ...a);
  function pair() {
    const el = document.createElement('div');
    el.className = 'pair';
    $('actions').append(el);
    return el;
  }
  function dialog(id, name, content) {
    if (replay) stopReplay();
    $('card').classList.toggle('result', id === 'result');
    lastMenu = false;
    modal = id;
    show('layer', true);
    txt('heading', name);
    $('info').innerHTML = content;
    $('actions').replaceChildren();
    $('card').scrollTop = 0;
    release();
    $('top').inert = $('game').inert = $('home').inert = true;
  }
  function close() {
    modal = '';
    show('layer', false);
    $('top').inert = $('game').inert = $('home').inert = false;
    release();
  }
  function help() {
    let a = l(
      'Puchar Edka. W 60 sekund wybij Fibi, Bibi i dwa razy Kiwi. Masz 3 życia. W Zadymie grasz z trzema botami. Poza pucharem wygrywa 5 wybić lub prowadzenie po 42 s.',
      'Edek Cup. You have 60 seconds and 3 lives. Bump Fibi and Bibi overboard, then beat Kiwi twice. Brawl pits you against 3 bots. Outside the Cup, reach 5 ring-outs or lead after 42 s.'
    );
    let b = touch
      ? l(
          'Przesuwaj drążek. Naciśnij Zryw tuż przed zderzeniem. We dwoje każdy gra po swojej stronie.',
          'Drag the stick. Tap Dash just before impact. In pairs, each player uses their own side.'
        )
      : l(
          'Edek używa WASD i spacji, Fibi strzałek i Enter. Solo działają oba zestawy. P wstrzymuje grę.',
          'Edek uses WASD and Space, Fibi uses arrows and Enter. Solo accepts either set. Press P to pause.'
        );
    dialog(
      'help',
      l('Jak grać?', 'How to play'),
      '<div class="help"><p>' +
        a +
        '</p><p>' +
        b +
        '</p><p><strong>' +
        l('Zryw w punkt', 'Perfect dash') +
        '</strong> ' +
        l(
          'daje 55 pkt premii. Puść kierunek i zrób zryw, by namierzyć rywala. Znak ! ostrzega przed atakiem.',
          'earns 55 extra points. Release movement and dash to aim at your rival. A ! marks an incoming dash.'
        ) +
        '</p><p>' +
        l(
          'Tarcza ratuje przed pluskiem. Błyskawica przyspiesza zryw. Czerwone sprężyny odbijają kule. Przez ostatnie 10 s arena się kurczy.',
          'A shield saves you from a splash. Lightning speeds up dashes. Red springs bounce you away. The arena shrinks in the last 10 s.'
        ) +
        '</p></div>'
    );
    act(l('Rozumiem', 'Got it'), close, 'yellow');
  }
  // Keep only a short rolling window and a single highlight on this device.
  let impact = 0;
  let ring = [],
    clip = [],
    replay = 0,
    grade = 0,
    deadline = 0;
  function record() {
    if (match.t < 0 || (match.end && gameOver > 0.52)) return;
    let t = match.t + gameOver;
    if (ring.length && t - ring[ring.length - 1].time < 0.033) return;
    let m = match;
    ring.push({
      time: t,
      stage: m.stage,
      cup: m.cup ? { ...m.cup } : null,
      duration: m.duration,
      t: m.t,
      r: m.r,
      wx: m.wx,
      wy: m.wy,
      ps: m.ps.map(q => ({ ...q })),
      loot: m.loot,
      events: m.events.slice(),
      end: m.end,
      winner: m.winner,
    });
    while (ring.length && ring[0].time < t - 2.6) ring.shift();
    if (deadline >= t || !grade) clip = ring.slice();
  }
  let replaySeq = 0;
  function replayPlay() {
    replaySeq = clip[0].events.at(-1)?.[0] || 0;
    replay = 0.001;
    A.reset();
    release();
    show('layer', false);
    show('hold', false);
    show('return', true);
    show('playbar', false);
    $('game').inert = false;
    txt('return', l('Wróć do wyniku', 'Back to result'));
    txt('timerBig', '');
    txt('hint', l('Powtórka  ·  ½×', 'Replay  ·  ½×'));
  }
  function stopReplay() {
    replay = 0;
    show('layer', true);
    show('hold', true);
    show('return', false);
    show('playbar', true);
    $('game').inert = true;
    A.reset();
    if (match) {
      hud();
      A.stage(match, arena, kind === 'two' ? -1 : index, lang);
    }
  }
  $('return').onclick = stopReplay;
  function replayFrame(dt) {
    replay += dt * 0.5;
    let t = clip[0].time + replay,
      frame = clip.find(k => k.time >= t);
    if (!frame) return stopReplay();
    for (let e of frame.events)
      if (e[0] > replaySeq) {
        replaySeq = e[0];
        A.burst(e, frame, lang);
      }
    if (frame.cup) cupHud(frame);
    else for (let p of frame.ps) txt('p' + p.i, String(p.kos));
    txt('remain', String(Math.max(0, Math.ceil(frame.duration - frame.t))));
    A.stage(frame, arena, kind === 'two' ? -1 : index, lang);
  }
  function home() {
    close();
    N.leave();
    scene = 'home';
    match = null;
    paused = done = again = false;
    kind = 'solo';
    show('home', true);
    show('top', true);
    show('game', false);
    language();
    A.reset();
  }
  function lobby() {
    window.EdekParty?.hideResults?.();
    scene = 'home';
    kind = 'party';
    match = null;
    done = paused = again = false;
    show('home', true);
    show('top', true);
    show('game', false);
    layout();
    const players = N.list();
    dialog(
      'lobby',
      l('Prywatny pokój', 'Private room'),
      '<strong id="lobbyStage"></strong><p id="members"></p><span class="waiting" id="waiting"></span>'
    );
    txt('members', players.length + ' / 4 · ' + players.map((x, i) => names[i]).join(', '));
    txt('lobbyStage', map()[0]);
    txt(
      'waiting',
      players.length < 2
        ? l('Zaproś drugą osobę przyciskiem „Pokój”.', 'Invite a friend with the Room button.')
        : N.host()
        ? l('Możesz zacząć grę.', 'You can start the match.')
        : l('Czekamy na start u gospodarza.', 'Waiting for the host to start.')
    );
    if (N.host()) {
      act(l('Rozpocznij', 'Start match'), () => N.start(stage), 'yellow', 'play').disabled =
        players.length < 2;
      act(l('Zmień arenę', 'Change arena'), () => select(stage + 1));
    }
    const el = pair();
    button(el, l('Pokój', 'Room'), () => window.EdekParty.open(), '', 'party');
    button(el, 'Menu', home);
  }
  function controls() {
    const duo = kind === 'two';
    $('bb').classList.toggle('cup', !!match.cup);
    txt('goal', l('DO 5 WYBIĆ', 'FIRST TO 5'));
    show('callout', false);
    $('bb').classList.toggle('duet', duo);
    const html = (player, keys, dash) =>
      '<div>' + player + ' <kbd>' + keys + '</kbd><kbd>' + dash + '</kbd> ' + l('Zryw', 'Dash') + '</div>';
    $('keys').innerHTML = duo
      ? html('P1', 'WASD', l('Spacja', 'Space')) + html('P2', '←↑↓→', 'Enter')
      : html(l('Ruch', 'Move'), 'WASD / ↔↕', l('Spacja', 'Space'));
    $('leftPlayers').replaceChildren();
    $('rightPlayers').replaceChildren();
    for (let p of match.ps) {
      let el = document.createElement('div');
      el.className = 'runner' + (duo || index === p.i ? ' me' : '');
      el.style.setProperty('--color', palettes[p.i][0]);
      el.innerHTML = '<b>' + (p.i + 1) + '</b><strong id="p' + p.i + '">0</strong>';
      el.title = names[p.i];
      $(p.i < match.ps.length / 2 ? 'leftPlayers' : 'rightPlayers').append(el);
    }
  }
  function round(m, i) {
    if (kind === 'party') window.EdekParty?.hideResults?.();
    if (replay) stopReplay();
    ring = [];
    clip = [];
    grade = deadline = 0;
    S.start();
    close();
    stage = m.stage;
    scene = 'game';
    match = m;
    index = i;
    paused = done = again = false;
    lastCount = -1;
    lastEvent = acc = gameOver = impact = 0;
    A.reset();
    show('top', false);
    show('home', false);
    show('game', true);
    controls();
    layout();
    hud();
    try {
      window.EdekWorld?.start?.();
    } catch {}
  }
  function start(k) {
    kind = k;
    round(P.init(stage, k === 'brawl' ? 4 : 2, k === 'solo' || k === 'brawl', k === 'solo'), 0);
  }
  function resume() {
    paused = false;
    close();
  }
  function pause() {
    if (done || scene !== 'game' || match?.end) return;
    if (paused) return resume();
    paused = true;
    dialog(
      'pause',
      l('Pauza', 'Paused'),
      '<p>' +
        map(match.stage)[0] +
        ' · ' +
        map(match.stage)[1] +
        '</p><p>' +
        l('Zrób zryw tuż przed zderzeniem.', 'Dash just before impact.') +
        '</p>'
    );
    act(l('Wracaj do gry', 'Resume'), resume, 'yellow', 'play');
    const el = pair();
    const b = button(el, '', () => {
      toggle('audio');
      refresh();
    });
    const t = button(el, '', () => {
      toggle('tune');
      refresh();
    });
    function refresh() {
      b.textContent = l('Głos i efekty', 'Voice & FX') + (sound ? ' ✓' : ' ×');
      t.textContent = l('Muzyka', 'Music') + (music ? ' ✓' : ' ×');
    }
    refresh();
    if (kind !== 'party') act('Menu', home);
    else act(l('Pokaż pokój', 'Show room'), () => window.EdekParty.open());
  }
  function finish() {
    if (done) return;
    done = true;
    N.finished();
    const p = match.ps[index],
      won = match.winner === index,
      duo = kind === 'two';
    let heading =
      match.winner === -1
        ? l('Remis!', 'A tie!')
        : duo || !won
        ? names[match.winner] + l(' wygrywa!', ' wins!')
        : l('Wygrywasz!', 'You win!');
    if (match.cup)
      heading = won
        ? l('Puchar jest twój!', 'Cup champion!')
        : match.t >= 60
        ? l('Koniec czasu!', 'Time’s up!')
        : l('Koniec pucharu', 'Cup over');
    const detail =
      (match.cup ? l('Puchar · ', 'Cup · ') : '') +
      l('Wybicia', 'Ring-outs') +
      ' ' +
      p.kos +
      ' · ' +
      l('W punkt', 'Perfect') +
      ' ' +
      p.perfect +
      ' · ' +
      l('Seria', 'Streak') +
      ' ×' +
      p.combo;
    const newBest = p.score > high;
    if (won) {
      medals |= match.cup ? 7 : 1 << stage;
      save(key + 'medals', String(medals));
    }
    if (newBest) {
      high = p.score;
      save(key + 'best', String(high));
    }
    S.play('end', newBest);
    dialog(
      'result',
      heading,
      '<strong class="score">' +
        (newBest ? l('Rekord! ', 'Best! ') : '') +
        p.score +
        ' ' +
        unit() +
        '</strong>' +
        '<p class="stat">' +
        detail +
        '</p>' +
        (match.cup
          ? (match.cup.bonus
              ? '<p class="stat bonus">' +
                l('Życia i czas', 'Lives & time') +
                '  +' +
                match.cup.bonus +
                '</p>'
              : '') +
            '<div class="steps">' +
            [1, 2, 3]
              .map(n => {
                let goal = n === 3 ? 2 : 1,
                  score = Math.min(goal, Math.max(0, p.kos - n + 1));
                return (
                  '<div class="' +
                  (score === goal ? 'complete' : '') +
                  '"><i style="background-position:' +
                  [0, 15, 60, 35][n] +
                  '% ' +
                  (n / 3) * 100 +
                  '%"></i>' +
                  names[n] +
                  '<b>' +
                  (score === goal ? '★' : score + '/' + goal) +
                  '</b></div>'
                );
              })
              .join('') +
            '</div>'
          : P.rank(match)
              .map(
                q =>
                  '<div class="rank ' +
                  (q === p ? 'me' : '') +
                  '"><span style="background:' +
                  palettes[q.i][0] +
                  '">' +
                  (q.i + 1) +
                  '</span><b>' +
                  names[q.i] +
                  (q === p && !duo ? l(' (ty)', ' (you)') : '') +
                  '</b><em>' +
                  q.kos +
                  ' ✦</em> ' +
                  q.score +
                  ' ' +
                  unit() +
                  '</div>'
              )
              .join('')) +
        '<p class="nudge stat" id="more">' +
        (duo
          ? l('Do ligi trafia wynik Edka (P1).', 'Edek’s score (P1) counts for the league.')
          : '★ ' + stars() + '/3 · ' + l('Wygrane areny', 'Arenas won')) +
        '</p>'
    );
    const againBtn = act(
      guest() ? l('Chcę rewanżu', 'Request rematch') : l('Rewanż', 'Rematch'),
      () => {
        if (kind === 'party') {
          if (N.host()) N.start(stage);
          else {
            N.vote();
            againBtn.disabled = true;
            txt('more', l('Czekamy na gospodarza.', 'Waiting for the host.'));
          }
        } else start(kind);
      },
      'yellow',
      'play'
    );
    const a = pair();
    button(
      a,
      l('Liga', 'League'),
      () => {
        if (sdk()?.open) window.EdekWorld?.open('league');
        else message(l('Rekord na urządzeniu ', 'Best on this device ') + high + ' ' + unit());
      },
      '',
      'trophy'
    );
    button(a, l('Udostępnij', 'Share'), async () => {
      if (sdk()?.share) return window.EdekWorld?.share();
      const text = document.title + ' · ' + p.score + ' ' + unit();
      try {
        if (navigator.share) {
          await navigator.share({ text });
          return;
        }
        await navigator.clipboard.writeText(text);
        message(l('Wynik skopiowany', 'Score copied'));
      } catch (e) {
        if (e.name !== 'AbortError') message(text);
      }
    });
    const row = pair();
    if (clip.length > 2) button(row, l('Powtórka', 'Replay'), replayPlay, '', 'play');
    if (kind === 'party') button(row, l('Pokój', 'Room'), N.lobby);
    else button(row, 'Menu', home);
    try {
      window.EdekWorld?.finish?.({ score: p.score, detail });
    } catch {}
    if (kind === 'party') {
      const ids = N.list();
      if (ids.length === match.ps.length) {
        window.EdekParty?.showResults?.(
          match.ps.map(q => ({ id: ids[q.i], score: q.score })),
          { winnerId: ids[match.winner], details: true, rematch: () => N.start(stage) }
        );
      }
    }
  }

  function toggle(b) {
    if (b === 'audio') {
      sound = !sound;
      save(key + 'sound', +sound);
    } else {
      music = !music;
      save(key + 'music', +music);
    }
    soundIcons();
  }
  const keys = new Set(),
    pads = [{}, {}],
    trigger = [false, false];
  function release() {
    keys.clear();
    for (let j = 0; j < 2; j++) {
      pads[j] = {};
      trigger[j] = false;
      $('pad' + j).firstElementChild.style.transform = '';
    }
  }
  const playing = () => scene === 'game' && !done && !paused && !freeze && !blocked() && !N.stopping();
  function dash(i) {
    if (!playing() || match.t < -0.2) return;
    if (guest()) N.dash();
    else trigger[i] = true;
  }
  function drive(i) {
    let x = pads[i].x || 0,
      y = pads[i].y || 0;
    if (!i) {
      x += keys.has('KeyD') - keys.has('KeyA');
      y += keys.has('KeyS') - keys.has('KeyW');
    }
    if (i || kind !== 'two') {
      x += keys.has('ArrowRight') - keys.has('ArrowLeft');
      y += keys.has('ArrowDown') - keys.has('ArrowUp');
    }
    const f = Math.max(1, Math.hypot(x, y));
    return { x: x / f, y: y / f, dash: trigger[i] };
  }
  window.addEventListener('keydown', e => {
    if (blocked() || e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return;
    const k = e.code;
    if (replay) {
      if (k === 'Escape' || k === 'Enter' || k === 'Space') {
        e.preventDefault();
        stopReplay();
      }
      return;
    }
    if (modal && !['pause'].includes(modal)) {
      if (k === 'Escape' && modal === 'help') close();
      return;
    }
    if (scene !== 'game') return;
    if (k === 'KeyP' || k === 'Escape') {
      e.preventDefault();
      if (!e.repeat) pause();
      return;
    }
    if (
      !playing() ||
      ![
        'KeyA',
        'KeyS',
        'KeyW',
        'KeyD',
        'Enter',
        'NumpadEnter',
        'Space',
        'ArrowUp',
        'ArrowDown',
        'ArrowLeft',
        'ArrowRight',
      ].includes(k)
    )
      return;
    e.preventDefault();
    keys.add(k);
    if (!e.repeat && (k === 'Space' || k.endsWith('Enter'))) dash(k === 'Space' || kind !== 'two' ? 0 : 1);
  });
  window.addEventListener('keyup', e => keys.delete(e.code));
  window.addEventListener('blur', release);
  document.addEventListener('visibilitychange', () => {
    release();
    if (document.hidden) {
      S.update(false, true);
      if (scene === 'game' && !paused && !done && kind !== 'party' && !blocked()) pause();
    }
    last = 0;
  });
  for (let i = 0; i < 2; i++) {
    let pad = $('pad' + i);
    function move(e) {
      if (pads[i].id !== e.pointerId || !playing()) return;
      let r = rect('pad' + i),
        x = e.clientX - r.x - r.w / 2,
        y = e.clientY - r.y - r.h / 2,
        d = Math.max(0.31 * r.w, Math.hypot(x, y));
      pads[i].x = x / d;
      pads[i].y = y / d;
      pad.firstElementChild.style.transform =
        'translate(' + (x / d) * r.w * 0.29 + 'px,' + (y / d) * r.h * 0.29 + 'px)';
    }
    pad.onpointerdown = e => {
      if (!playing()) return;
      e.preventDefault();
      pad.setPointerCapture(e.pointerId);
      pads[i].id = e.pointerId;
      move(e);
    };
    pad.onpointermove = move;
    pad.onpointercancel =
      pad.onlostpointercapture =
      pad.onpointerup =
        e => {
          if (e.pointerId === pads[i].id) {
            pads[i] = {};
            pad.firstElementChild.style.transform = '';
          }
        };
    $('dash' + i).onpointerdown = e => {
      e.preventDefault();
      dash(i);
    };
  }
  $('poster').onpointerdown = () => {
    if (!blocked() && !modal) {
      A.smack();
      S.start();
      S.play('hit', 1, true);
    }
  };
  // The guest may enter a room before interacting with this WebView.
  for (let type of ['pointerdown', 'keydown'])
    window.addEventListener(
      type,
      () => {
        if (scene === 'game' && !blocked()) S.start();
      },
      { passive: true }
    );
  const handlers = {
    how: help,
    lang: () => {
      lang = l('en', 'pl');
      save('edek.lang', lang);
      language();
    },
    left: () => select(stage - 1),
    right: () => select(stage + 1),
    solo: () => start('solo'),
    brawl: () => start('brawl'),
    two: () => start('two'),
    invite: () => N.enter(),
    audio: () => toggle('audio'),
    tune: () => toggle('tune'),
    hold: pause,
  };
  for (let [id, fn] of Object.entries(handlers))
    $(id).onclick = () => {
      if (!blocked()) {
        S.start();
        fn();
        S.play('ui');
      }
    };
  function cupHud(m) {
    let cup = m.cup,
      i = cup.level + 1;
    txt('goal', l('PUCHAR ', 'CUP ') + i + '/3');
    txt('p0', '♥'.repeat(cup.lives) + '♡'.repeat(3 - cup.lives));
    txt('p1', names[i] + (i === 3 ? '  ' + cup.remaining + '/2' : ''));
    $('p1').parentElement.style.setProperty('--color', palettes[i][0]);
    $('p1').parentElement.title = names[i];
    $('p1').previousElementSibling.style.backgroundPosition = '1.178% ' + (i * 200) / 7 + '%';
  }
  function hud() {
    let t = match.t,
      remain = Math.max(0, Math.ceil(match.duration - Math.max(0, t))),
      count = Math.ceil(-t);
    if (count !== lastCount && t < 0.22) {
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
        $('timerBig').animate?.(
          [
            { opacity: 0.1, transform: 'translate(-50%,-50%) scale(1.84) rotate(-17deg)' },
            { opacity: 1, transform: 'translate(-50%,-50%) scale(1) rotate(-5deg)' },
          ],
          { duration: 280, easing: 'ease-out' }
        );
      lastCount = count;
      if (count > 0) S.play('count', count);
      else S.play('go');
    }
    txt('remain', String(remain));
    $('remain').style.color = remain <= 10 ? '#ff8a80' : '';
    if (match.cup) cupHud(match);
    else for (let p of match.ps) txt('p' + p.i, String(p.kos));
    for (let i = 0; i < (kind === 'two' ? 2 : 1); i++) {
      let p = match.ps[i || index];
      $('dash' + i).style.setProperty('--cool', Math.min(100, (p.cd * 100) / (p.fast ? 0.77 : 1.5)) + '%');
    }
    const player = match.ps[index],
      wind = Math.hypot(match.wx, match.wy) > 63;
    const dir = '→↘↓↙←↖↑↗'[(Math.round((Math.atan2(match.wy, match.wx) * 4) / Math.PI) + 8) % 8];
    txt(
      'hint',
      t < 2.1
        ? kind === 'two'
          ? l('1 Edek  •  2 Fibi', '1 Edek  •  2 Fibi')
          : l('Twoja kula', 'Your bubble') + '  ' + (index + 1) + ' · ' + names[index]
        : player.fast
        ? 'Turbo  ' + Math.ceil(player.fast) + ' s'
        : player.shield
        ? l('Tarcza  ', 'Shield  ') + Math.ceil(player.shield) + ' s'
        : remain <= 10
        ? l('Arena się kurczy!', 'Shrinking arena!')
        : wind
        ? l('Wiatr  ', 'Wind  ') + dir
        : ''
    );
    if (match.cup) {
      const cup = match.cup;
      if (match.end) txt('hint', '');
      else if (cup.break > 0) txt('hint', map(match.stage)[0]);
      else if (t < 0 || t - (cup.restart || -4) < 1.48)
        txt('hint', map(match.stage)[0] + ' · ' + names[cup.level + 1]);
      else if (match.ps[1].warn > 0) txt('hint', l('Uskocz albo zrób zryw!', 'Dodge or dash!'));
      else if (t < 3.6 && player.cd)
        txt('hint', l('Żółty łuk oznacza gotowy zryw', 'Yellow arc means dash is ready'));
      else if (t < 3.6 && !player.cd)
        txt(
          'hint',
          touch
            ? l('Podejdź i użyj zrywu tuż przed zderzeniem', 'Get close and dash just before impact')
            : l('Podejdź i naciśnij spację przed zderzeniem', 'Get close and press Space just before impact')
        );
      else if (cup.level === 2 && !player.fast && !player.shield && !wind && remain > 10)
        txt('hint', l('Finał · Pozostałe wybicia ', 'Final · Ring-outs left ') + cup.remaining);
    }
    $('timerBig').classList.toggle('go', count <= 0 && !match.end && t < 0.6);
    txt(
      'timerBig',
      match.end
        ? match.cup && match.winner === 0
          ? l('Puchar!', 'Victory!')
          : l('Koniec!', 'Finish!')
        : match.cup?.break
        ? match.cup.won
          ? l('Za burtę!', 'Overboard!')
          : l('Plusk!', 'Splash!')
        : count > 0
        ? String(count)
        : t < 0.6
        ? l('Start!', 'Go!')
        : N.stopping()
        ? l('Pauza w pokoju', 'Room paused')
        : ''
    );
  }
  function events() {
    for (let e of match.events) {
      if (e[0] <= lastEvent) continue;
      lastEvent = e[0];
      const mark =
        e[1] === 'out'
          ? e[5] === index
            ? 6
            : e[5] === -1
            ? 2
            : 4
          : e[1] === 'hit'
          ? e[5] === 2
            ? 3
            : 1
          : 0;
      if (mark && mark >= grade) {
        grade = mark;
        deadline = match.t + 0.73;
      }
      if (kind !== 'party' && e[1] === 'hit' && e[5] > 0) impact = e[5] === 2 ? 0.097 : 0.051;
      A.burst(e, match, lang);
      S.play(e[1], e[5], e[2] === index || kind === 'two');
    }
  }
  function frame(now) {
    requestAnimationFrame(frame);
    const elapsed = last ? Math.min(0.1, (now - last) / 1000) : 0;
    last = now;
    freeze = blocked() || document.hidden;
    const stop = freeze || paused;
    if (N.active()) N.pulse(stop ? {} : drive(0), stop);
    let halted = stop || N.stopping();
    if (halted && !oldStop) release();
    oldStop = halted;
    S.update(
      scene === 'game' && !done,
      halted,
      match?.stage ?? stage,
      !!match && match.duration - match.t < 10
    );
    if (freeze || paused) return;
    if (!halted) A.update(elapsed);
    if (scene === 'home') {
      if (!modal) A.poster(stage, concept);
      else if (!lastMenu) {
        A.poster(stage, concept);
        lastMenu = true;
      }
      return;
    }
    if (replay) {
      replayFrame(elapsed);
      return;
    }
    if (done) return;
    if (!halted) {
      if (guest()) N.follow(elapsed);
      else {
        const slow = Math.min(impact, elapsed);
        acc += elapsed - slow * 0.69;
        impact -= slow;
        while (acc >= P.step) {
          let commands = [drive(0)];
          if (kind === 'two') commands.push(drive(1));
          if (kind === 'party') for (let j = 1; j < match.ps.length; j++) commands.push(N.input(j));
          P.tick(match, commands);
          acc -= P.step;
          if (match.t >= 0) trigger[0] = trigger[1] = false;
        }
      }
      events();
      record();
      if (match.end) {
        gameOver += elapsed;
        if (gameOver >= (guest() ? 0.43 : 0.94)) finish();
      }
    }
    hud();
    A.stage(match, arena, kind === 'two' ? -1 : index, lang);
  }
  language();
  A.bind($('sea'));
  N.init({
    lobby,
    round,
    idle: () => scene === 'home' && !modal,
    dropped: () => {
      home();
      message(l('Rozłączono pokój', 'Room disconnected'));
    },
    stage: () => stage,
    select: i => {
      if (i !== stage) select(i, false);
    },
    again: () => {
      if (!again && modal === 'result') {
        again = true;
        txt('more', l('Ktoś chce rewanżu!', 'Rematch requested!'));
      }
    },
  });
  window.addEventListener('resize', () => {
    A.resize();
    layout();
    lastMenu = false;
    if (match && (paused || done)) A.stage(match, arena, kind === 'two' ? -1 : index, lang);
  });
  window.addEventListener('load', () => {
    show('invite', N.ok());
    $('bb').classList.toggle('online', N.ok());
    layout();
    N.refresh();
    // The Edek Kids duo link opens one local match. Preserve any active private room.
    if (query.get('gracze') === '2' && scene === 'home' && !modal && !N.active() && !blocked()) {
      start('two');
    }
  });
  document.fonts.ready.then(layout);
  requestAnimationFrame(frame);
})();
