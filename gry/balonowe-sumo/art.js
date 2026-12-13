'use strict';
const BasicView = (() => {
  const { PI, sin, cos, hypot, min, max, abs, floor, sqrt } = Math,
    T = 2 * PI,
    P = BubblePhysics,
    cl = P.clamp;
  const palettes = [
    [
      '#006ae2',
      '#05cfff',
      '#c8fcff',
      '#5ff8ec',
      '#00c7f7',
      '#0076dd',
      '#1ca5fa',
      '#74e9ff',
      '#e6fbff',
      '#0065eb',
      '#00dafe',
    ],
    [
      '#545be4',
      '#50ceff',
      '#faffff',
      '#94fcff',
      '#33cdea',
      '#2356d6',
      '#6483ed',
      '#c2faff',
      '#eeeaff',
      '#5250e4',
      '#4cf7fa',
    ],
    [
      '#341695',
      '#a535ed',
      '#ffbd97',
      '#ff8ec6',
      '#8444e5',
      '#241787',
      '#8849df',
      '#e88bfc',
      '#ffecff',
      '#7017ca',
      '#fe699e',
    ],
  ];
  const teams = [
    ['#058aff', '#52faff', '#003fcd'],
    ['#ff6b15', '#ffdd55', '#d62f10'],
    ['#b443ff', '#ff9cff', '#6722bd'],
    ['#11ca81', '#b7ff51', '#008779'],
  ];
  const atlas = new Image(),
    duel = new Image();
  atlas.src = 'assets/edki.webp';
  duel.src = 'assets/duel.webp';
  const scenery = new Map();
  function getScene(i, menu, tall) {
    const src = 'assets/bay' + i + (tall ? '-tall' : '') + (menu ? '' : '-play') + '.webp';
    if (!scenery.has(src)) {
      let pic = new Image();
      pic.src = src;
      scenery.set(src, pic);
    }
    return scenery.get(src);
  }
  const ready = Promise.all([atlas.decode(), duel.decode()]);
  let ctx, cv, W, H, D, bg, bgKey, plate, plateKey;
  let surge = 0,
    fx = [],
    words = [],
    shake = 0,
    stamps = {},
    time = 0,
    motion = 1;
  const uid = x => document.getElementById(x);
  function bind(el) {
    cv = el;
    ctx = cv.getContext('2d', { alpha: false });
    motion = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.2 : 1;
    resize();
  }
  function resize() {
    W = cv.clientWidth;
    H = cv.clientHeight;
    D = min(window.devicePixelRatio || 1, 2.4, sqrt(3000000 / (W * H)));
    cv.width = Math.round(W * D);
    cv.height = Math.round(H * D);
    ctx.setTransform(D, 0, 0, D, 0, 0);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    bg = null;
    plate = null;
  }
  function cache(w, h, f) {
    let old = ctx,
      c = document.createElement('canvas');
    c.width = Math.ceil(w * D);
    c.height = Math.ceil(h * D);
    ctx = c.getContext('2d');
    ctx.scale(D, D);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    f();
    ctx = old;
    return c;
  }
  const stop = (g, cols) => {
    cols.forEach((v, i) =>
      Array.isArray(v) ? g.addColorStop(...v) : g.addColorStop(i / (cols.length - 1), v)
    );
    return g;
  };
  const grad = (x, y, u, v, ...cols) => stop(ctx.createLinearGradient(x, y, u, v), cols);
  const rad = (x, y, r, ...cols) => stop(ctx.createRadialGradient(x, y, 0, x, y, r), cols);
  function fill(c) {
    ctx.fillStyle = c;
    ctx.fill();
  }
  function stroke(c, w) {
    ctx.lineWidth = w;
    ctx.strokeStyle = c;
    ctx.stroke();
  }
  function oval(x, y, r, h, c, b, w, angle = 0) {
    ctx.beginPath();
    ctx.ellipse(x, y, r, h, angle, 0, T);
    if (c) fill(c);
    if (b) stroke(b, w);
  }
  function dot(x, y, r, c, b, w) {
    oval(x, y, r, r, c, b, w);
  }
  function arc(x, y, r, a, b, c, w) {
    ctx.beginPath();
    ctx.arc(x, y, r, a, b);
    stroke(c, w);
  }
  function line(x, y, u, v, c, w) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(u, v);
    stroke(c, w);
  }
  function box(x, y, w, h, c) {
    ctx.fillStyle = c;
    ctx.fillRect(x, y, w, h);
  }
  function poly(coords, c, b, w) {
    ctx.beginPath();
    for (let i = 0; i < coords.length; i += 2) ctx.lineTo(coords[i], coords[i + 1]);
    ctx.closePath();
    if (c) fill(c);
    if (b) stroke(b, w);
  }
  function at(x, y, s = 1, t = s, a = 0) {
    ctx.save();
    ctx.translate(x, y);
    if (a) ctx.rotate(a);
    ctx.scale(s, t);
  }
  function pop() {
    ctx.restore();
  }
  function star(x, y, r, c, n = 4, ratio = 0.27, a = 0, b, w) {
    let p = [];
    for (let i = 0; i < n * 2; i++) {
      let d = i % 2 ? r * ratio : r,
        k = (PI * i) / n + a;
      p.push(x + d * sin(k), y - d * cos(k));
    }
    poly(p, c, b, w);
  }
  function loop(n, cb) {
    for (let i = 0; i < n; i++) cb(i);
  }
  const rand = j => {
    let v = sin(j * 135.133 + 289) * 9865;
    return v - floor(v);
  };
  function textLabel(s, x, y, size, c = '#fff', edge = '#102751', width = 0) {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = size + 'px Lilita, sans-serif';
    if (edge) {
      ctx.strokeStyle = edge;
      ctx.lineWidth = width || size * 0.19;
      ctx.strokeText(s, x, y + size * 0.045);
    }
    ctx.fillStyle = c;
    ctx.fillText(s, x, y);
  }
  function cloud(x, y, s, c) {
    at(x, y, s);
    oval(0, 0, 108, 13, c);
    for (let [x, y, r] of [
      [-60, -11, 29],
      [-18, -23, 48],
      [20, -13, 36],
      [58, -6, 25],
    ])
      oval(x, y, r, r * 0.75, c);
    pop();
  }
  function palm(x, y, s) {
    at(x, y, s, abs(s));
    for (let i = 0; i < 15; i++) {
      let u = i / 14,
        X = sin(u * 2.7) * 15 + u * 19,
        Y = -i * 7.5;
      oval(X, Y, 9 - u * 3, 8, grad(X - 8, Y, X + 6, Y, '#9b4c32', '#fcab49', '#cc6434'));
      oval(X, Y - 2, 9 - u * 3, 3, '#ffdb83');
    }
    at(26, -110);
    for (let i = 0; i < 7; i++) {
      let dir = i % 2 ? 1 : -1;
      at(0, 0, dir * (0.82 + 0.24 * rand(i)), 0.87, (i * 0.26 - 0.6) * dir);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(16, -45, 72, -33, 90, 20);
      ctx.quadraticCurveTo(51, -2, 0, 0);
      fill(grad(0, -25, 0, 12, i < 4 ? '#cdff48' : '#84ed2e', '#12c160', '#008480'));
      ctx.beginPath();
      ctx.moveTo(3, -1);
      ctx.quadraticCurveTo(48, -23, 84, 14);
      stroke('#00786388', 2);
      pop();
    }
    for (let j = 0; j < 3; j++)
      dot(-8 + j * 9, j === 1 ? 10 : 4, 6, rad(-9 + j * 9, 2, 12, '#ffb620', '#ad3b05'));
    pop();
    pop();
  }
  function mountain(x, y, s, i) {
    at(x, y, s);
    poly(
      [-150, 0, -53, -98, -29, -94, 8, -138, 67, -76, 95, -64, 165, 0],
      grad(0, -140, 0, 0, '#dcf7ff', '#82acff', '#706cce')
    );
    poly([8, -138, 67, -76, 95, -64, 165, 0, 57, 0, 22, -83, 9, -65], '#778aff');
    poly([-63, -52, 8, -138, 67, -76, 28, -93, 22, -78, -1, -97, -7, -81, -19, -86], '#f4fcff');
    pop();
  }
  function river(i, menu, cover) {
    let pal = palettes[i],
      Y = H * (menu ? 0.56 : 0.225),
      s = min(W / 940, H / 560);
    if (W / H < 0.85) s *= 1.32;
    let sx = W * (menu ? 0.69 : 0.5),
      sy = Y * 0.81;
    box(0, 0, W, Y + 1, grad(0, 0, 0, Y, pal[0], pal[1], pal[2]));
    for (let n = 0; n < 28; n++) {
      let a = (n * T) / 28;
      poly(
        [
          sx,
          sy,
          sx + W * 3 * cos(a),
          sy + W * 3 * sin(a),
          sx + W * 3 * cos(a + 0.1),
          sy + W * 3 * sin(a + 0.1),
        ],
        '#ffffff13'
      );
    }
    if (i === 2) {
      loop(67, n => star(rand(n) * W, rand(n + 300) * Y, rand(n * 13) * 5 + 1, '#fffc'));
      dot(W * 0.77, Y * 0.53, Y * 0.29, '#ffe8ae');
      dot(W * 0.77 + Y * 0.093, Y * 0.44, Y * 0.255, '#d260d9');
    }
    loop(11, n =>
      cloud(
        W * (n / 9 - 0.05),
        Y * (0.3 + rand(n) * 0.62),
        s * (0.45 + rand(n + 5) * 0.8),
        i === 2 ? '#ffc9ef61' : '#ffffff91'
      )
    );
    loop(13, n => cloud(W * (n / 11 - 0.05), Y - 8, s * (0.63 + rand(n + 10) * 1.5), '#ffffffc0'));
    loop(11, n =>
      mountain((W * n) / 10, Y + 5, s * (i === 1 ? 1.27 : 0.54) * (0.34 + rand(n + 4) * 1.14), i)
    );
    box(0, Y, W, H - Y, grad(0, Y, 0, H, pal[3], pal[4], pal[5]));
    box(0, Y, W, s * 3, '#fff8');
    loop(290, n => {
      let d = rand(n * 15),
        x = rand(n + 123) * W,
        y = Y + d * (H - Y);
      oval(x, y, (rand(n) * 64 + 4) * s, (d * 3 + 0.4) * s, n % 3 ? '#fbffff36' : '#083e9520');
    });
    for (let f of [-1, 1]) {
      let scale = s * (menu ? 1 : 0.64);
      at(f === 1 ? W : 0, Y + scale * 21, -f * scale, scale);
      oval(37, 13, 181, 23, '#d0fffe99');
      oval(48, 6, 158, 24, '#764831');
      oval(44, 0, 165, 24, grad(0, -26, 0, 22, '#fffad3', '#ffd366', '#f89345'));
      for (let j = 0; j < 13; j++) {
        let x = j * 14;
        dot(x, -16, 10 + rand(j) * 10, grad(x, -44, x, -7, '#c9ff4b', '#40d643', '#02906b'));
      }
      if (i !== 1) {
        palm(35, -25, 1.3);
        palm(146, -18, -0.71);
      } else {
        for (let j = 0; j < 6; j++) {
          at(35 * j, -4, 0.56 + rand(j) * 0.65);
          loop(3, n => {
            let a = n * 24;
            poly([-29, -a, 0, -a - 68, 29, -a], n === 2 ? '#538af3' : '#2ec7cd');
            poly([-20, -a - 20, 0, -a - 68, 20, -a - 20, 6, -a - 25, 0, -a - 17, -6, -a - 28], '#fff');
          });
          pop();
        }
      }
      pop();
    }
    // The ropes and pennants frame the upper corners without covering the play field.
    for (let side of [-1, 1]) {
      let z = min(W / 1230, H / 630) * (menu ? 1 : 0.67);
      at(side === 1 ? 0 : W, 0, z * side, z);
      const y = x => 55 + 70 * sin(x / 118) - x * 0.18;
      ctx.beginPath();
      for (let x = 0; x < 410; x += 5) ctx.lineTo(x, y(x));
      stroke('#12356288', 4);
      for (let n = 0; n < 9; n++) {
        let x = 22 + n * 43;
        at(x, y(x), 1, 1, Math.atan(0.59 * cos(x / 118) - 0.18));
        poly([-18, 0, 18, 0, -1, 42], ['#ff4572', '#ffde3d', '#23edd9', '#fff'][n % 4], '#fffa', 2);
        pop();
      }
      pop();
    }
    if (menu && !cover && W / H >= 1.13)
      box(0, 0, W * 0.6, H, grad(0, 0, W * 0.58, 0, '#065ac06e', '#0073cf60', '#075d9c00'));
  }
  function background(i, menu, cover = false) {
    const tall = W / H < 0.93,
      img = getScene(i, menu, tall);
    let key = [i, menu, cover, img.complete].join();
    if (!bg || key !== bgKey) {
      bgKey = key;
      bg = cache(W, H, () => {
        if (!img.naturalWidth) return river(i, menu, cover);
        let k = img.naturalWidth / img.naturalHeight,
          w = Math.max(W, Math.min(W * 1.14, k * H)),
          h = Math.max(H, Math.min(H * 1.32, W / k));
        ctx.drawImage(img, (W - w) * 0.5, (H - h) * (menu ? 0.41 : tall ? 0.27 : 0.22), w, h);
      });
    }
    ctx.drawImage(bg, 0, 0, W, H);
    let s = min(W, H) / 640;
    loop(menu ? 31 : 16, n => {
      let x = rand(n + 18) * W,
        y = H * (menu ? 0.59 : 0.31) + H * (menu ? 0.41 : 0.69) * rand(n + 39);
      star(x, y, s * (3 + 6 * rand(n + 23)) * (0.62 + sin(time * 2.3 + n * 41) * 0.38), '#fff');
    });
  }
  let lastDeck = -1,
    surface;
  function arena(i, small = false) {
    let col = palettes[i];
    dot(0, 39, 427, '#00428969');
    dot(0, 27, 426, '#063ea1');
    dot(0, 19, 425, grad(-420, 0, 420, 0, '#1036c7', col[10], col[9], col[10], col[9]));
    dot(0, 6, 425, null, '#f3ffff', 7);
    dot(0, 0, 422, grad(-330, -410, 320, 400, '#fff', col[10], '#fff', col[9], col[10]));
    dot(0, 0, 402, '#0951aa');
    for (let j = 0; j < 48; j++) {
      let a = (T * j) / 48;
      ctx.lineCap = 'butt';
      arc(0, 0, 411, a, a + T / 48 + 0.001, j % 2 ? '#ff4775' : '#fff4e0', 19);
    }
    ctx.lineCap = 'round';
    dot(0, 0, 393, grad(0, -410, 0, 399, col[6], col[7], col[6]), '#073e9d', 5);
    ctx.save();
    ctx.clip();
    if (window.EdekCourtTexture) {
      if (lastDeck !== i) {
        lastDeck = i;
        surface = window.EdekCourtTexture(i);
      }
      ctx.drawImage(surface, -394, -394, 788, 788);
    } else {
      for (let j = -11; j <= 11; j++) {
        line(j * 46, -400, j * 46, 400, '#ffffff25', 2);
        line(-400, j * 46, 400, j * 46, '#ffffff25', 2);
      }
      loop(32, k => {
        let a = (T * k) / 32;
        poly([0, 0, 400 * cos(a), 400 * sin(a), 400 * cos(a + 0.093), 400 * sin(a + 0.093)], '#ffffff09');
      });
      dot(0, 0, 381, null, col[8], 5);
      dot(0, 0, 343, null, '#ffffff69', 3);
      dot(0, 0, 130, '#ffffff16', '#ffffff66', 4);
      dot(0, 0, 119, null, '#ffffff78', 2);
    }
    if (!small) {
      if (!window.EdekCourtTexture) star(0, 0, 92, '#ffffff44', 5, 0.59, -0.2, '#ffffff88', 5);
      for (const [x, y, r, k] of P.stages[i].tiles) {
        dot(x, y, r, k < 1 ? '#cbfffe6e' : '#f8e1797a', '#fff9', 4);
        for (let j = -1; j < 2; j++) {
          const l = r * (1 - abs(j) * 0.4);
          line(
            x + j * r * 0.37 - l * 0.37,
            y + j * r * 0.37 + l * 0.37,
            x + j * r * 0.37 + l * 0.37,
            y + j * r * 0.37 - l * 0.37,
            '#ffffff62',
            6
          );
        }
      }
    }
    loop(32, j => {
      at(0, 0, 1, 1, (j * T) / 32);
      poly([-11, -370, 0, -361, 11, -370, 11, -363, 0, -354, -11, -363], '#ffffffe0');
      pop();
    });
    pop();
  }
  function spring(x, y, r, active) {
    at(x, y, r / 30, active ? r / 40 : r / 30);
    oval(0, 11, 39, 29, '#183b8170');
    oval(0, 6, 32, 28, '#75133e');
    oval(0, 1, 32, 28, '#ff477c');
    oval(0, -5, 31, 26, '#ffed82', '#fff', 3);
    oval(0, -7, 26, 22, grad(0, -28, 0, 23, '#ff8763', '#ff164f', '#be0750'));
    star(0, -8, 17, '#ffffce', 5, 0.53, 0.1);
    pop();
  }
  function item(x, y, r, k) {
    at(x, y, r);
    dot(0, 0, 1.95, rad(0, 0, 1.95, k ? '#ffdb00cc' : '#6ffaff', '#ffffff00'));
    dot(0, 0, 1, grad(0, -1, 0, 1, ...(k ? ['#ffef39', '#f66e08'] : ['#27fff4', '#0a6bea'])), '#fff', 0.105);
    if (k)
      poly([0.02, -0.72, -0.56, 0.11, -0.06, 0.1, -0.2, 0.72, 0.56, -0.11, 0.1, -0.13, 0.37, -0.72], '#fff');
    else {
      ctx.beginPath();
      ctx.moveTo(0, -0.68);
      ctx.lineTo(0.56, -0.43);
      ctx.quadraticCurveTo(0.59, 0.44, 0, 0.7);
      ctx.quadraticCurveTo(-0.59, 0.44, -0.56, -0.43);
      ctx.closePath();
      fill('#fff');
      poly([0, -0.46, 0.39, -0.29, 0.29, 0.21, 0, 0.47], '#39d8ff');
    }
    pop();
  }

  function globe(i, frame, big, flip = false, turn = 0, z = 0) {
    const [c, l, b] = teams[i];
    dot(0, 0, 1.02, b + '82', b, 0.022);
    dot(0, 0, 0.998, grad(-0.15, -1, 0.21, 1, l + 'c9', c + '30', l + '5c', b + 'd8'));
    dot(0, 0, 0.93, rad(-0.36, -0.48, 1.44, '#ffffffdd', l + '14', c + '55', l + '7a'));
    if (big) {
      at(0, 0, 1, 1, turn);
      for (let k = 0; k < 8; k++) {
        at(0, 0, 1, 1, (k * PI) / 4);
        ctx.beginPath();
        ctx.moveTo(-0.23, -0.88);
        ctx.quadraticCurveTo(0, -0.96, 0.23, -0.88);
        stroke('#ffffff5c', 0.015);
        dot(0, -0.92, 0.025, '#fff9');
        pop();
      }
      pop();
    }
    oval(0.01, 0.77, 0.45, 0.118, b + '75');
    dot(0, 0.15, 0.78, rad(0, 0.15, 0.78, '#fff9', l + '00'));
    if (flip && frame >= 3) frame += 9;
    at(0, z);
    if (big && duel.naturalWidth) ctx.drawImage(duel, 672 * i, 0, 672, 672, -1.082, -1.067, 2.164, 2.164);
    else if (atlas.naturalWidth)
      ctx.drawImage(atlas, frame * 180, i * 180, 180, 180, -0.89, -0.88, 1.78, 1.78);
    pop();
    dot(
      0,
      0,
      0.998,
      rad(
        0,
        0,
        1,
        [0, c + '00'],
        [0.6, l + '00'],
        [0.76, l + '29'],
        [0.877, c + '92'],
        [0.946, l + 'cd'],
        [1, c + '88']
      ),
      '#efffff',
      big ? 0.016 : 0.038
    );
    arc(0, 0, 0.962, 0.18, 2.71, b + '99', 0.046);
    arc(0, 0, 0.945, 0.49, 1.99, l, 0.032);
    arc(0, 0, 0.959, 3.54, 5.25, '#fffd', 0.021);
    oval(-0.52, -0.65, 0.252, 0.077, '#ffffffdc', null, 0, -0.638);
    oval(-0.752, -0.369, 0.063, 0.045, '#fffd', null, 0, -0.9);
    oval(0.737, -0.37, 0.042, 0.212, '#fff9', null, 0, -0.52);
    oval(0.52, 0.67, 0.24, 0.048, '#fff9', null, 0, -0.62);
    if (big) {
      oval(0.803, -0.082, 0.032, 0.066, '#fffa');
      star(-0.69, -0.585, 0.12, '#fff');
      star(0.71, 0.55, 0.084, '#fff');
      arc(0, 0, 0.79, 1.2, 2.56, '#ffffff61', 0.018);
      arc(0, 0, 0.82, 2.13, 2.66, l, 0.012);
      for (let a of [0.23, 2.83, 4.59]) {
        at(0, 0, 1, 1, a + turn);
        oval(0, -0.961, 0.063, 0.031, b + 'af', '#fffd', 0.008);
        oval(0, -0.967, 0.036, 0.014, l);
        pop();
      }
    }
  }
  function ball(i, x, y, r, frame, big, tilt, flip, squash = 0, z = 0) {
    at(x, y, r * (1 + squash), r * (1 - squash), tilt);
    globe(i, frame, big, flip, time * 0.68, z);
    pop();
  }
  function splash(x, y, s, dir) {
    at(x, y, s * dir, s);
    ctx.beginPath();
    ctx.moveTo(0, 8);
    ctx.bezierCurveTo(36, -76, 4, -94, 8, -119);
    ctx.bezierCurveTo(16, -155, 40, -108, 38, -62);
    ctx.bezierCurveTo(62, -83, 111, -188, 130, -171);
    ctx.bezierCurveTo(158, -148, 43, -75, 79, -62);
    ctx.bezierCurveTo(118, -52, 140, -105, 181, -88);
    ctx.bezierCurveTo(214, -63, 92, -72, 86, -26);
    ctx.bezierCurveTo(140, -30, 145, 2, 211, 0);
    ctx.quadraticCurveTo(96, 24, 0, 8);
    fill(grad(0, -160, 0, 8, '#fff', '#c8ffff', '#26c3ff'));
    stroke('#fff', 5);
    for (let j = 0; j < 12; j++) {
      let u = rand(j * 7) * 189 + 30,
        v = -rand(j + 18) * 150 - 61 - 9 * sin(time * 4 + j),
        r = 3 + rand(j + 87) * 10;
      oval(u, v, r, r * 1.35, '#9bfbff', '#fff', 3, 0.63);
    }
    pop();
  }
  function poster(i, rect, cover = false) {
    background(i, true, cover);
    let cx = rect.x + rect.w * 0.5,
      cy = rect.y + rect.h * 0.5;
    let r = min(rect.w / 4.29, rect.h / 2.63),
      t = cover ? 0.04 : time * motion;
    let a = t * 3.1 + surge * 9,
      crash = Math.pow(max(0, cos(a)), 6),
      bounce = sin(a),
      level = cy + 0.12 * r;
    if (cover) {
      r *= 1.02;
      cy += 0.01 * H;
    }
    at(cx, cy + r * 0.87, r / 179, r / 650);
    arena(i, true);
    pop();
    for (let s of [-1, 1]) {
      at(cx + s * 1.03 * r, cy + 0.84 * r, r, r);
      oval(0, 0, 0.79, 0.147, '#12357466');
      pop();
      splash(cx + s * 1.34 * r, cy + 0.92 * r, (r / 235) * (0.76 + crash * 0.18), s);
    }
    let ix = cx + 0.09 * r,
      iy = cy - 0.14 * r;
    at(ix, iy, r * (1 + 0.11 * crash));
    for (let j = 0; j < 23; j++) {
      let angle = (j * T) / 23;
      at(0, 0, 1, 1, angle);
      poly([-0.026, -0.49, 0.018, -0.43, 0.05, -(1.11 + rand(j + 16) * 0.51)], j % 3 ? '#fff9' : '#ffe62e');
      pop();
    }
    star(0, 0, 1.19, '#ff8515', 13, 0.6, 0.07, '#fff', 0.055);
    star(0, 0, 1.08, '#ffec35', 13, 0.6, 0.07);
    star(0, 0, 0.83, '#fff', 11, 0.6, 0.01);
    pop();
    let xx = cx + 0.953 * r + r * 0.064 * (1 - crash),
      yy = cy - 0.21 * r + r * 0.068 * bounce;
    ball(1, xx, yy, 0.914 * r, 0, true, 0.19 + 0.11 * sin(a - 0.31), false, -0.068 * crash, -0.02);
    ball(
      0,
      cx - 0.879 * r - r * 0.068 * (1 - crash),
      level - r * 0.052 * bounce,
      1.065 * r,
      0,
      true,
      -0.147 - 0.056 * sin(a + 0.3),
      false,
      -0.044 * crash,
      -0.02
    );
    at(ix, iy, r * (0.83 + 0.24 * crash));
    star(0, 0, 0.35, '#ff8b18', 8, 0.41, 0.22, '#fff', 0.025);
    star(0, 0, 0.307, '#ffe633', 8, 0.47, 0.21);
    star(0, 0, 0.232, '#fff', 7, 0.48, 0.21);
    pop();
    loop(29, j => {
      let side = j % 2 ? 1 : -1,
        k = (t * 0.21 + rand(j + 7)) % 1;
      let x = cx + side * (0.4 + rand(j + 19) * 1.76) * r,
        y = cy + (k * 2.88 - 1.47) * r;
      if (abs(x - cx) < 1.76 * r && abs(y - cy) < 0.86 * r) return;
      at(x, y, r / 143, r / 143, k * 13 + j);
      if (j % 5) box(-4, -9, 8, 18, ['#ff3871', '#ffef27', '#fff', '#31ffa8'][j % 4]);
      else star(0, 0, 17, '#ffdf23', 5, 0.54, 0.17, '#fff', 3);
      pop();
    });
  }
  function burst(e, m, lang) {
    const [id, k, i, x, y, v] = e;
    const say = lang === 'pl';
    let p = m.ps[i],
      c = teams[i][1],
      big = k === 'out';
    let s =
      k === 'hit' && v === 2
        ? say
          ? 'W punkt! +70'
          : 'Perfect! +70'
        : k === 'out' && v >= 0
        ? m.ps[v].chain > 1
          ? '×' + m.ps[v].chain + '  +280'
          : '+200'
        : k === 'out'
        ? say
          ? 'Plusk!'
          : 'Splash!'
        : k === 'power'
        ? v
          ? 'Turbo!'
          : say
          ? 'Tarcza!'
          : 'Shield!'
        : k === 'save'
        ? say
          ? 'Obrona!'
          : 'Saved!'
        : k === 'spring'
        ? say
          ? 'Hop!'
          : 'Boing!'
        : '';
    if ((k === 'hit' && v) || big) shake = max(shake, big ? 7 : 4);
    if (s)
      words.push({ s, x, y, life: 1.04, c: big && v >= 0 ? teams[v][1] : k === 'hit' ? '#ffeb58' : '#fff' });
    loop(big ? 30 : k === 'hit' ? 15 : 7, j => {
      let a = Math.random() * T,
        l = Math.random() * (big ? 265 : 146) + 44;
      fx.push({
        x,
        y,
        vx: l * cos(a),
        vy: l * sin(a),
        h: 35,
        vh: Math.random() * 190 + 68,
        k: big ? 1 : j % 3,
        c: j % 2 ? (big ? '#a7faff' : c) : '#fff',
        life: 0.32 + Math.random() * 0.37,
      });
    });
    if (k === 'hit' || big) fx.push({ x, y, k: 4, life: 0.27, c: big ? '#a8feff' : '#fff8b6' });
    if (k === 'spring') stamps[x + ',' + y] = time + 0.2;
  }
  function update(h) {
    surge = max(0, surge - h);
    time += h;
    shake = max(0, shake - 47 * h);
    for (let f of fx) {
      f.life -= h;
      if (f.k === 4) continue;
      f.x += f.vx * h;
      f.y += f.vy * h;
      f.h += f.vh * h;
      f.vh -= 630 * h;
    }
    for (let w of words) {
      w.y -= h * 65;
      w.life -= h;
    }
    fx = fx.filter(f => f.life > 0);
    words = words.filter(f => f.life > 0);
  }
  function reset() {
    fx = [];
    words = [];
    shake = 0;
    stamps = {};
  }
  function player(p, local, lang, r, m, focus, rectScale) {
    let [c, l, b] = teams[p.skin ?? p.i],
      sp = hypot(p.vx, p.vy),
      squash = p.bump ? (0.149 * sin(p.bump * 26) * p.bump) / 0.245 : 0;
    let gone = p.away ? cl((1.38 - p.away) / 0.69) : 0;
    if (gone >= 1) return;
    let x = p.x,
      y = p.y * r,
      h = sin(gone * PI) * 103 - gone * 60 + 38;
    let rr = 53 * (1 - gone * gone);
    let bounce = (p.bump ? sin(p.bump * 12) * 13 : 0) + abs(sin(p.run * PI)) * min(8, sp / 32);
    if (!p.away) {
      oval(x, y + 3, 54, 23, '#00298339');
      oval(x, y, 39, 13, '#07297566');
      if (p.boost || sp > 450)
        for (let k = 1; k <= 5; k++) {
          dot(x - p.vx * k * 0.022, y - p.vy * k * 0.022 * r - 32, 40 - k * 6, l + '89');
        }
      if (local && p.spawn <= 0) {
        at(x, y, 1, r, 0);
        at(0, 0, 1, 1, Math.atan2(p.dy, p.dx));
        poly([56, -14, 81, 0, 56, 14, 60, 0], p.cd ? '#86acdb' : '#fff8a0', b, 3);
        pop();
        pop();
      }
    }
    y -= h + bounce;
    if (p.shield || p.fast || p.spawn) {
      let gl = p.fast ? '#ffd900' : p.shield ? '#28fafa' : '#fff';
      dot(x, y, rr * 1.25, gl + '3a', gl, 4.5);
      for (let j = 0; j < 3; j++)
        star(
          x + rr * 1.25 * sin(time * 3 + (T * j) / 3),
          y + rr * 1.25 * cos(time * 3 + (T * j) / 3),
          10,
          '#fff'
        );
    }
    let frame =
      p.away || p.hit
        ? 1
        : m.end && m.winner === p.i
        ? 2
        : p.boost
        ? 3
        : sp > 37
        ? 4 + (floor(p.run * 4) % 8)
        : m.t < 0 && m.t < -0.9
        ? 2
        : 0;
    ball(
      p.skin ?? p.i,
      x,
      y,
      rr,
      frame,
      false,
      cl(p.vx / 1160, -0.36, 0.36) + 4.73 * gone,
      p.vx < -10,
      squash,
      0.022 * sin(time * 5 + p.i)
    );
    if (p.away) return;
    if (local) {
      arc(x, y, rr * 1.1, 0.45, PI - 0.45, '#182968', 7);
      arc(
        x,
        y,
        rr * 1.1,
        0.45,
        0.45 + (PI - 0.9) * cl(1 - p.cd / (p.fast ? 0.77 : 1.75)),
        p.cd ? '#fff' : '#ffe73b',
        5
      );
    }
    const name =
      local && focus === -1
        ? 'P' + (p.i + 1)
        : local
        ? lang === 'pl'
          ? 'TY'
          : 'YOU'
        : p.warn > 0
        ? '!'
        : String((p.skin ?? p.i) + 1);
    let fs = cl(13 / rectScale, 21, 30);
    let width = (local ? 1.48 : 0.76) * fs;
    const v = y - rr - fs * 0.95;
    ctx.beginPath();
    ctx.roundRect(x - width, v - fs * 0.65, width * 2, fs * 1.3, fs * 0.55);
    fill(local ? '#ffea43' : b);
    stroke(local ? '#12245c' : '#fff', 2.4);
    textLabel(name, x, v + 1, fs, local ? '#11265f' : '#fff', null);
    if (p.fast || p.shield) item(x + width + 9, v - 3, 13, p.fast ? 1 : 0);
  }
  function buoy(x, y, s, angle, i) {
    at(x, y + 3 * sin(time * 2.7 + i), s, s, angle + 0.048 * sin(time * 3 + i));
    oval(0, 7, 40, 22, '#00499344');
    oval(0, 6, 48 + sin(time * 2) * 4, 23, null, '#ffffff8e', 2);
    at(0, 0, 1, 0.62);
    const main = i % 2 ? '#ff8b22' : '#ff396e';
    dot(0, 4, 26, null, '#852241', 15);
    dot(0, 0, 26, null, main, 16);
    ctx.lineCap = 'butt';
    for (let j = 0; j < 4; j++) arc(0, 0, 26, PI * 0.5 * j + 0.26, PI * 0.5 * j + 0.91, '#fffada', 16);
    arc(0, 0, 30, 3.55, 5.73, '#fff9', 3);
    pop();
    pop();
  }
  function waterside(rect, scale, r) {
    const mx = rect.x + rect.w / 2,
      my = rect.y + rect.h / 2 + scale * 43;
    let margin = mx - 425 * scale;
    if (margin > 78) {
      for (let d of [-1, 1]) {
        const x = mx + d * (mx - margin * 0.46);
        buoy(x, my + d * H * 0.068, cl(margin / 185, 0.56, 1.3), d * 0.39, d === 1 ? 1 : 0);
        if (margin > 240) buoy(x + d * 48, my - d * H * 0.136, 0.72, d * 0.61, d === 1 ? 0 : 1);
      }
    } else if (W / H < 0.86 && H - my - r * 430 * scale > 176) {
      for (let d of [-1, 1])
        buoy(
          mx * (1 + d * 0.76),
          my + scale * r * 430 + min(57, H * 0.063) + d * 20,
          cl(W / 478, 0.6, 1.14),
          d * 0.36,
          d === 1 ? 1 : 0
        );
    }
  }
  function stage(m, rect, focus, lang) {
    background(m.stage, false);
    const r = cl((rect.h / rect.w) * 1.01, 0.57, 0.91);
    let scale = min(rect.w / 902, rect.h / (r * 850 + 123));
    let x = rect.x + rect.w * 0.5,
      y = rect.y + rect.h * 0.5 + scale * 43;
    waterside(rect, scale, r);
    at(x + shake * (Math.random() - 0.5) * motion, y + shake * (Math.random() - 0.5) * motion, scale);
    let z = m.r / P.field;
    for (let j = 0; j < 22; j++) {
      let t = time * 1.35 + j * 6.4,
        a = (j * T) / 22,
        f = 0.59 + 0.39 * sin(t);
      at(0, 21, 1, r);
      arc(0, 0, m.r * 1.11 + 12 * f, a, a + 0.075 + 0.042 * f, '#d9ffffba', f * 4 + 0.9);
      arc(0, 0, m.r * 1.11 + 18 * f, a + 0.06, a + 0.123, '#d9ffff77', 2.2);
      pop();
    }
    let key = m.stage + ':' + r.toFixed(2);
    if (!plate || key !== plateKey) {
      plateKey = key;
      plate = cache(890, 902, () => {
        at(445, 435);
        arena(m.stage);
        pop();
      });
    }
    at(0, 0, z, z * r);
    ctx.drawImage(plate, -445, -435, 890, 902);
    pop();
    if (m.t > m.duration - 10) {
      oval(0, 0, m.r, m.r * r, null, '#ff366e', 6 + sin(time * 8) * 3);
    }
    const wind = hypot(m.wx, m.wy);
    if (wind > 12)
      loop(16, n => {
        let a = Math.atan2(m.wy, m.wx);
        at(0, 0, 1, r);
        ctx.rotate(a);
        let v = (((time * 0.63 + rand(n)) % 1) - 0.5) * 1030,
          u = rand(47 + n) * 705 - 350;
        line(v, u, v + 72, u, '#fff9', 2 + wind / 149);
        line(v + 55, u - 6, v + 72, u, '#fff9', 3);
        line(v + 55, u + 6, v + 72, u, '#fff9', 3);
        pop();
      });
    for (let [x, y] of P.stages[m.stage].springs)
      if (hypot(x, y) < m.r + 7) spring(x, y * r, 32, stamps[x + ',' + y] > time);
    if (m.loot) {
      let { x, y, kind } = m.loot;
      oval(x, y * r + 5, 28, 11, '#194cb862');
      item(x, y * r - 17 + 6 * sin(4 * time), 30, kind);
    }
    for (let p of m.ps)
      if (p.warn > 0) {
        ctx.setLineDash([12, 11]);
        line(p.x, p.y * r, p.x + p.fx * 170, (p.y + p.fy * 170) * r, '#ff3159', 7);
        ctx.setLineDash([]);
      }
    for (let p of [...m.ps].sort((a, b) => a.y - b.y))
      player(p, focus === -1 || focus === p.i, lang, r, m, focus, scale);
    for (let f of fx) {
      ctx.globalAlpha = cl(f.life * 4.4);
      if (f.k === 4) {
        let d = (0.27 - f.life) * 293 + 24;
        oval(f.x, f.y * r - 26, d, d * 0.83, null, f.c, 6);
        star(f.x, f.y * r - 26, d * 0.75, f.c, 8, 0.42);
      } else {
        let Y = f.y * r - f.h;
        if (f.k === 0) star(f.x, Y, 11, f.c, 5, 0.53, f.life * 5);
        if (f.k === 1) dot(f.x, Y, 6, f.c);
        if (f.k === 2) {
          at(f.x, Y, 1, 1, f.life * 12);
          box(-5, -8, 10, 16, f.c);
          pop();
        }
      }
    }
    const size = cl(18 / scale, 29, 42);
    const used = m.ps.filter(p => !p.away).map(p => [p.x, p.y * r - 113, 39]);
    // Clear space above the numbered markers, even on a double bump.
    for (let w of words.slice(-5).reverse()) {
      ctx.font = size + 'px Lilita, sans-serif';
      const hw = ctx.measureText(w.s).width / 2 + 6;
      const x = cl(w.x, -430 + hw, 430 - hw);
      let y = w.y * r - 103;
      while (used.some(([u, v, h]) => abs(u - x) < h + hw && abs(v - y) < size * 1.14)) y -= size * 1.16;
      if (y < -r * 410 - 75) y = -r * 410 - 75;
      if (used.some(([u, v, h]) => abs(u - x) < h + hw && abs(v - y) < size)) continue;
      used.push([x, y, hw]);
      ctx.globalAlpha = cl(w.life * 3);
      textLabel(w.s, x, y, size, w.c);
    }
    ctx.globalAlpha = 1;
    pop();
    if (m.end && m.winner !== -1)
      loop(60, n => {
        let d = (time * 0.49 + rand(n * 3)) % 1;
        at((rand(n + 267) + 0.021 * sin(n + d * 7)) * W, H * d, min(W, H) / 470, min(W, H) / 470, d * 13 + n);
        box(-3, -6, 6, 12, ['#ffd43f', '#fff', '#31ffaf', '#ff557c'][n % 4]);
        pop();
      });
  }
  return {
    smack: () => {
      surge = 0.6;
    },
    ready,
    bind,
    resize,
    poster,
    stage,
    update,
    burst,
    reset,
    teams,
  };
})();
const BubbleArt = {
  ...BasicView,
  bind(canvas) {
    const opts = { antialias: true, alpha: true, powerPreference: 'high-performance' };
    const gl = window.EdekBubble3D && canvas.getContext('webgl2', opts);
    if (gl) {
      try {
        Object.assign(this, window.EdekBubble3D(canvas, gl));
        document.getElementById('bb').classList.add('live3d');
        return;
      } catch (e) {
        console.error(e);
        document.getElementById('sparkles')?.remove();

        const other = canvas.cloneNode();
        canvas.replaceWith(other);
        canvas = other;
      }
    }
    BasicView.bind(canvas);
  },
};
