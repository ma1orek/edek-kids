'use strict';
const BubblePhysics = (() => {
  const { hypot: len, sin, cos, min, max, PI } = Math,
    tau = 2 * PI;
  const clamp = (v, l = 0, h = 1) => max(l, min(h, v));
  const radius = 55,
    field = 390,
    duration = 42,
    goal = 5,
    step = 1 / 90;
  const stages = [
    {
      drag: 3.75,
      wind: 165,
      tiles: [
        [-172, -95, 88, 0.52],
        [172, 95, 88, 0.52],
      ],
      springs: [
        [0, -284],
        [0, 284],
      ],
    },
    {
      drag: 2.06,
      wind: 132,
      tiles: [[0, 0, 124, 1.98]],
      springs: [
        [-217, -181],
        [217, 181],
        [-217, 181],
        [217, -181],
      ],
    },
    {
      drag: 3.35,
      wind: 387,
      tiles: [
        [0, -180, 86, 0.48],
        [0, 180, 86, 0.48],
      ],
      springs: [
        [-272, 0],
        [272, 0],
        [0, 0],
      ],
    },
  ];
  function init(stage, count, bots = false, cup = false) {
    const ps = [];
    for (let i = 0; i < count; i++) {
      let [x, y] = [
        [-194, 26],
        [194, -26],
        [0, -163],
        [0, 163],
      ][i];
      if (stage === 2 && i < 2) y = i ? -68 : 68;
      ps.push({
        i,
        x,
        y,
        vx: 0,
        vy: 0,
        dx: x ? -Math.sign(x) : 0,
        dy: x ? 0 : -Math.sign(y),
        cd: 0,
        boost: 0,
        bump: 0,
        hit: 0,
        away: 0,
        spawn: 0,
        last: -1,
        tag: 0,
        shield: 0,
        fast: 0,
        spring: 0,
        run: 0,
        score: 20,
        kos: 0,
        hits: 0,
        perfect: 0,
        combo: 0,
        prev: -20,
        chain: 0,
        save: 0,
        ai: bots && i > 0,
      });
    }
    if (cup) {
      ps[1].skin = 1;
      ps[1].mind = 0.96;
    }
    return {
      cup: cup ? { start: stage, level: 0, lives: 3, remaining: 1, break: 0, won: false } : null,
      duration: cup ? 60 : duration,
      ps,
      stage,
      t: -2.4,
      r: field,
      wx: 0,
      wy: 0,
      loot: null,
      next: 2.45,
      items: 0,
      end: false,
      winner: -1,
      seq: 0,
      events: [],
    };
  }
  const emit = (m, k, p, t = 0, x = p.x, y = p.y) => {
    m.events.push([++m.seq, k, p.i, Math.round(x), Math.round(y), t]);
    if (m.events.length > 12) m.events.shift();
  };
  function pickItem(m) {
    const board = stages[m.stage];
    let x, y;
    for (let k = 0; k < 15; k++) {
      const a = m.items * 2.4 + 0.39 + k * 1.1,
        r = ((k % 3) * 0.12 + 0.22) * m.r;
      x = cos(a) * r;
      y = sin(a) * r;
      if (
        !board.springs.some(([u, v]) => len(x - u, y - v) < 80) &&
        !m.ps.some(p => len(x - p.x, y - p.y) < 94)
      )
        break;
    }
    m.loot = { x, y, kind: m.items++ % 2 };
    m.next = m.t + 6.6;
  }
  // Three different opponents. Winding up locks the attack direction,
  // so the player has time to dodge, counter, or use a spring.
  function rival(m, p) {
    const target = m.ps[0],
      k = m.cup.level,
      rt = m.t;
    const d = len(p.x, p.y),
      tx = target.x - p.x,
      ty = target.y - p.y,
      dist = len(tx, ty) || 1;
    const steering = (x, y, n = 1) => ({ x: (x * n) / max(8, len(x, y)), y: (y * n) / max(8, len(x, y)) });
    if (p.hit > 0) {
      p.warn = 0;
      return {};
    }
    if (p.warn > 0) {
      p.warn = max(0, p.warn - step);
      if (!p.warn) return { x: p.fx, y: p.fy, dash: true };
      return steering(-p.vx, -p.vy, 0.48);
    }
    if (d > m.r * 0.72 || len(p.x + p.vx * 0.17, p.y + p.vy * 0.17) > m.r * 0.8) {
      return { ...steering(-p.x, -p.y), dash: d > m.r * 0.91 && !p.cd && k === 2 };
    }
    if (rt < (p.mind || 0) || target.spawn || target.away) return steering(-p.x, -p.y, 0.22);
    if (k > 0 && m.loot && len(m.loot.x - p.x, m.loot.y - p.y) < dist * 0.71 && dist > 185)
      return steering(m.loot.x - p.x, m.loot.y - p.y, 0.84);
    if (!p.cd && dist < 247 && dist > 137 && rt > 1.92 && rt >= (p.ready || 0)) {
      p.warn = [0.58, 0.44, 0.32][k];
      p.ready = rt + 2.1;
      const aim = steering(tx + target.vx * 0.105 * k, ty + target.vy * 0.105 * k);
      p.fx = aim.x;
      p.fy = aim.y;
      emit(m, 'warn', p);
      return {};
    }
    const lateral =
      k === 0
        ? 0.085 * sin(4 * rt)
        : k === 1
        ? 0.71 * sin(rt * 3.86) + 0.44 * sin(rt * 1.83)
        : 0.28 * sin(rt * 2.45);
    let pull = k === 2 && dist < 164 && target.cd < 0.1 && p.cd > 0.25 ? -0.32 : 1;
    if (m.stage === 2 && len(p.x + tx * 0.52, p.y + ty * 0.52) < 95)
      return steering(tx, -ty + (p.y < 0 ? -221 : 221), 0.84);
    return steering(tx * pull - ty * lateral, ty * pull + tx * lateral, [0.62, 0.79, 0.96][k]);
  }
  function bot(m, p) {
    if (m.cup) return rival(m, p);
    const i = p.i;
    if (m.t < 0.14 * i) return {};
    if (p.think > m.t) return { x: p.ax, y: p.ay };
    p.think = m.t + 0.105 + 0.047 * i + Math.random() * 0.073;
    let d = len(p.x, p.y),
      tx = -p.x,
      ty = -p.y,
      dash = false;
    const foes = m.ps.filter(q => q !== p && !q.away && !q.spawn);
    const care = d > m.r * 0.72 || len(p.x + p.vx * 0.19, p.y + p.vy * 0.19) > m.r * 0.85;
    if (!care && foes.length) {
      const dist = q => len(p.x - q.x, p.y - q.y);
      foes.sort((a, b) => dist(a) - dist(b));
      let q = foes[0];
      if (m.loot && dist(m.loot) < dist(q) * 0.91) q = m.loot;
      const wobble = sin(m.t * 2.7 + i * 2.4) * (26 + 11 * i);
      tx = q.x - p.x + (q.vx || 0) * 0.119 + wobble;
      ty = q.y - p.y + (q.vy || 0) * 0.119 + cos(m.t * 2.8 + i) * 34;
      dash =
        q !== m.loot &&
        dist(q) < 215 &&
        dist(q) > 98 &&
        !p.cd &&
        m.t > 1.3 &&
        Math.random() < 0.3 - i * 0.036;
    } else if (care && d > m.r * 0.87 && p.vx * p.x + p.vy * p.y > 15000) dash = Math.random() < 0.34;
    const power = care ? 1 : 0.87 - i * 0.038,
      div = max(len(tx, ty), 46) / power;
    p.ax = tx / div;
    p.ay = ty / div;
    return { x: p.ax, y: p.ay, dash };
  }
  function spawn(m, p) {
    let best = 0;
    for (let j = 0; j < 20; j++) {
      let a = tau * (j * 0.05 + p.i * 0.25),
        x = m.r * 0.49 * cos(a),
        y = m.r * 0.49 * sin(a);
      let space = min(
        ...m.ps.filter(q => q !== p && !q.away).map(q => len(x - q.x, y - q.y)),
        ...stages[m.stage].springs.map(([sx, sy]) => len(x - sx, y - sy))
      );
      if (space > best) {
        best = space;
        p.x = x;
        p.y = y;
        p.dx = -cos(a);
        p.dy = -sin(a);
      }
    }
    Object.assign(p, {
      vx: 0,
      vy: 0,
      away: 0,
      bump: 0,
      hit: 0,
      cd: 0,
      boost: 0,
      last: -1,
      tag: 0,
      shield: 0,
      fast: 0,
      spawn: 0.84,
      spring: 0,
      think: 0,
      save: 0,
    });
    emit(m, 'back', p);
  }
  function move(m, p, u, h) {
    if (p.away) {
      p.away -= h;
      p.x += p.vx * h * 0.46;
      p.y += p.vy * h * 0.46;
      p.vx *= 0.98;
      p.vy *= 0.98;
      if (p.away <= 0) spawn(m, p);
      return;
    }
    const board = stages[m.stage];
    for (let k of ['cd', 'boost', 'bump', 'hit', 'tag', 'shield', 'fast', 'spawn', 'spring', 'save'])
      p[k] = max(0, p[k] - h);
    let ax = u.x || 0,
      ay = u.y || 0,
      scale = max(1, len(ax, ay));
    ax /= scale;
    ay /= scale;
    if (len(ax, ay) > 0.12) {
      let l = len(ax, ay);
      p.dx = ax / l;
      p.dy = ay / l;
    }
    // Buffer a tap just before cooldown ends. Neutral dash homes on the closest rival.
    if (u.dash) p.buffer = 0.155;
    if (p.buffer) p.buffer = max(0, p.buffer - h);
    if (p.buffer && !p.cd && p.hit < 0.135) {
      p.buffer = 0;
      if (!p.ai) {
        let closest = Infinity,
          aim = null;
        for (let q of m.ps) {
          if (p === q || q.away || q.spawn) continue;
          const vx = q.x - p.x,
            vy = q.y - p.y,
            d = len(vx, vy) || 1;
          if (d < closest && (len(ax, ay) < 0.12 || (d < 340 && vx * p.dx + vy * p.dy > d * 0.85))) {
            closest = d;
            let lead = clamp((d - 110) / 870, 0, 0.13),
              x = vx + q.vx * lead,
              y = vy + q.vy * lead;
            aim = [x / (len(x, y) || 1), y / (len(x, y) || 1)];
          }
        }
        if (aim) [p.dx, p.dy] = aim;
      }
      p.spawn = 0;
      p.boost = 0.244;
      p.cd = p.fast ? 0.77 : 1.5;
      const rush = p.ai && m.cup ? [585, 673, 747][m.cup.level] : 787;
      p.vx = p.dx * rush;
      p.vy = p.dy * rush;
      emit(m, 'dash', p);
    }
    let drag = board.drag;
    for (let [x, y, r, k] of board.tiles) if (len(p.x - x, p.y - y) < r) drag *= k;
    let steer = p.hit ? 0.14 : p.boost ? 0.14 : 1;
    // Unassisted movement uses a short stop instead of sliding through the rim.
    if (!p.ai && !p.hit && !p.boost && len(ax, ay) < 0.045) drag *= 1.56;
    if (!p.ai && !p.hit && !p.boost && !p.tag && m.cup && len(p.x, p.y) > m.r * 0.83) {
      const strength = clamp((len(p.x, p.y) / m.r - 0.83) / 0.18);
      ax -= ((strength * p.x) / m.r) * 1.24;
      ay -= ((strength * p.y) / m.r) * 1.24;
    }
    let f = Math.exp(-h * (p.hit ? 2.36 : p.boost ? 1.79 : drag));
    const a = (p.fast ? 362 : 297) * (0.45 * drag + 1.94) * steer;
    p.vx = (p.vx + h * (ax * a + m.wx)) * f;
    p.vy = (p.vy + h * (ay * a + m.wy)) * f;
    const l = len(p.vx, p.vy),
      limit = p.boost || p.hit ? 1110 : p.fast ? 470 : 382;
    let rate = l > limit ? max(limit / l, 1 - h * 5) : 1;
    p.vx *= rate;
    p.vy *= rate;
    p.run += (l * h) / 88;
    p.x += p.vx * h;
    p.y += p.vy * h;
    for (let [x, y] of board.springs) {
      if (len(x, y) >= m.r + 7) continue;
      let dx = p.x - x,
        dy = p.y - y,
        d = len(dx, dy) || 0.01;
      if (d < radius + 26) {
        dx /= d;
        dy /= d;
        p.x = x + dx * (radius + 26);
        p.y = y + dy * (radius + 26);
        if (!p.spring) {
          const dot = p.vx * dx + p.vy * dy,
            strength = clamp(465 - 0.28 * dot, 450, 690) - dot;
          p.vx += dx * strength;
          p.vy += dy * strength;
          p.spring = 0.31;
          p.boost = 0.144;
          emit(m, 'spring', p, 0, x, y);
        }
      }
    }
    if (m.loot && len(p.x - m.loot.x, p.y - m.loot.y) < radius + 20) {
      if (m.loot.kind) {
        p.fast = 5;
        p.cd = 0;
      } else p.shield = 7;
      emit(m, 'power', p, m.loot.kind);
      m.loot = null;
    }
  }
  function collide(m, p, q) {
    if (p.away || q.away || p.spawn || q.spawn) return;
    let x = q.x - p.x,
      y = q.y - p.y,
      d = len(x, y);
    if (d >= 2 * radius) return;
    if (d < 0.0001) {
      x = 1;
      y = 0;
      d = 0.0001;
    } else {
      x /= d;
      y /= d;
    }
    let overlap = radius - d * 0.5 + 0.02;
    p.x -= overlap * x;
    p.y -= overlap * y;
    q.x += overlap * x;
    q.y += overlap * y;
    let a = p.vx * x + p.vy * y,
      b = -q.vx * x - q.vy * y;
    const closing = a + b;
    if (closing <= 0) return;
    const push = clamp((a - b) * 0.00039 + (p.boost ? 0.175 : 0) - (q.boost ? 0.175 : 0), -0.35, 0.35);
    const impulse = closing * 0.93 + min(134, closing * 0.39);
    p.vx -= x * impulse * (1 - push);
    p.vy -= y * impulse * (1 - push);
    q.vx += x * impulse * (1 + push);
    q.vy += y * impulse * (1 + push);
    if (closing > 83) {
      const [strong, weak] = push >= 0 ? [p, q] : [q, p];
      const even = Math.abs(push) < 0.012;
      const perfect = strong.boost > 0.105 && !strong.spring && closing > 380 && Math.abs(push) > 0.13;
      if (!p.bump && !q.bump) {
        if (closing > 150) {
          strong.hits++;
          strong.score += 15;
          if (even) {
            weak.hits++;
            weak.score += 15;
          }
          if (perfect) {
            strong.perfect++;
            strong.score += 55;
          }
        }
        emit(m, 'hit', strong, perfect ? 2 : closing > 395 ? 1 : 0, (p.x + q.x) / 2, (p.y + q.y) / 2);
      }
      p.bump = q.bump = 0.245;
      for (let [victim, source] of [
        [p, q],
        [q, p],
      ]) {
        victim.hit = even ? 0.17 : victim === weak ? 0.235 : 0.105;
        victim.boost = 0;
        if (closing > 135) {
          victim.last = source.i;
          victim.tag = 2.25;
        }
      }
    }
  }
  const rank = m => [...m.ps].sort((a, b) => b.kos - a.kos || b.score - a.score);
  function check(m, p) {
    if (p.away || len(p.x, p.y) <= m.r) return;
    if (p.shield || p.spawn || p.save) {
      let d = len(p.x, p.y),
        dx = p.x / d,
        dy = p.y / d;
      p.x = dx * (m.r - 9);
      p.y = dy * (m.r - 9);
      p.vx = -dx * 558;
      p.vy = -dy * 558;
      p.hit = 0.126;
      p.boost = 0;
      if (p.shield && !p.spawn) {
        p.shield = 0;
        p.save = 0.42;
        p.tag = 0;
        emit(m, 'save', p);
      }
      return;
    }
    p.away = 1.38;
    p.shield = p.fast = 0;
    p.boost = 0;
    const killer = m.cup ? m.ps[1 - p.i] : p.tag ? m.ps[p.last] : null;
    if (killer) {
      killer.kos++;
      killer.score += 200;
      killer.chain = m.t - killer.prev <= 4.2 ? killer.chain + 1 : 1;
      killer.prev = m.t;
      killer.combo = max(killer.combo, killer.chain);
      if (killer.chain > 1) killer.score += 80;
    }
    emit(m, 'out', p, killer ? killer.i : -1);
  }
  function cupBreak(m, h) {
    const cup = m.cup;
    cup.break -= h;
    for (let p of m.ps) {
      if (p.away) {
        p.away = max(0.15, p.away - h);
        p.x += p.vx * h * 0.33;
        p.y += p.vy * h * 0.33;
        p.vx *= 0.976;
        p.vy *= 0.976;
      }
      p.bump = max(0, p.bump - h);
      p.hit = max(0, p.hit - h);
      p.boost = 0;
      p.warn = 0;
    }
    if (cup.break > 0) return;
    cup.break = 0;
    if (cup.lives <= 0 || (cup.remaining === 0 && cup.level === 2) || m.t >= m.duration) {
      m.end = true;
      m.winner = cup.remaining === 0 && cup.level === 2 && cup.lives > 0 ? 0 : 1;
      m.ps[m.winner].score += 300;
      if (m.winner === 0) {
        cup.bonus = cup.lives * 40 + max(0, Math.floor(m.duration - m.t)) * 3;
        m.ps[0].score += cup.bonus;
      }
      return;
    }
    if (!cup.remaining) {
      cup.level++;
      cup.remaining = cup.level === 2 ? 2 : 1;
      m.stage = (cup.start + cup.level) % 3;
      emit(m, 'level', m.ps[0], cup.level);
    }
    const next = init(m.stage, 2, true);
    for (let p of m.ps) {
      const { kos, score, hits, perfect, combo, prev, chain } = p;
      Object.assign(p, next.ps[p.i], {
        kos,
        score,
        hits,
        perfect,
        combo,
        prev,
        chain,
        warn: 0,
        buffer: 0,
        spawn: 0.43,
        ready: m.t + 1.66,
        mind: m.t + 0.82,
      });
      p.skin = p.i ? cup.level + 1 : 0;
    }
    m.loot = null;
    m.next = m.t + 2.35;
    cup.restart = m.t;
  }
  function tick(m, inputs, h = step) {
    if (m.end) return;
    m.t += h;
    if (m.t < 0) return;
    if (m.cup?.break) {
      cupBreak(m, h);
      return;
    }
    const wind = stages[m.stage].wind,
      phase = m.t % 8,
      a = Math.floor(m.t / 8) * 2.4 + m.stage * 0.94 + 0.12;
    const force = wind * max(0, sin((phase - 3.8) * 0.83)) * (phase >= 3.8 ? 1 : 0);
    m.wx = cos(a) * force;
    m.wy = sin(a) * force;
    m.r = field - clamp((m.t - m.duration + 10) / 9) * 133;
    if (m.t >= m.next) pickItem(m);
    for (let p of m.ps) move(m, p, p.ai ? bot(m, p) : inputs[p.i] || {}, h);
    for (let p of m.ps) for (let q of m.ps) if (p.i < q.i) collide(m, p, q);
    for (let p of m.ps) check(m, p);
    if (m.cup) {
      if (m.ps.some(p => p.away)) {
        if (m.ps[0].away) m.cup.lives--;
        if (m.ps[1].away) m.cup.remaining--;
        m.cup.won = !!m.ps[1].away;
        m.cup.break = 1.25;
      } else if (m.t >= m.duration) {
        m.end = true;
        m.winner = 1;
        m.ps[1].score += 300;
      }
      return;
    }
    if (m.t >= duration || m.ps.some(p => p.kos >= goal)) {
      m.end = true;
      let [a, b] = rank(m);
      if (a.kos !== b.kos || a.score !== b.score) {
        m.winner = a.i;
        a.score += 300;
      }
    }
  }
  return { init, tick, step, goal, duration, stages, radius, field, rank, clamp };
})();
if (typeof module !== 'undefined') module.exports = BubblePhysics;
