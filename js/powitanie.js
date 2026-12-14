/* EDEK Kids. WebGL rig with fflate.
MIT License

Copyright (c) 2026 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.*/
// src/core.js
import * as T from "three";
var { PI, sin, cos, min, max, abs, pow, sqrt, exp, floor } = Math;
var TAU = 2 * PI;
var clamp = (n, l = 0, h = 1) => max(l, min(n, h));
var V = (...a) => new T.Vector3(...a);
var Y = V(0, 1, 0);
var Z = V(0, 0, 1);
var X = V(1, 0, 0);
var C = (h) => new T.Color().setHex(h, T.LinearSRGBColorSpace);
var unlit = (h) => new T.MeshBasicMaterial({ color: C(h), side: T.DoubleSide });
function child(parent, o = new T.Group(), x2 = 0, y = 0, z = 0) {
  parent.add(o);
  o.position.set(x2, y, z);
  return o;
}
function mesh(parent, g, m, ...p) {
  return child(parent, new T.Mesh(g, m), ...p);
}
var cube = new T.BoxGeometry();
var unit = new T.PlaneGeometry(1, 1);
var shader = (vertexShader, fragmentShader, uniforms = {}, props = {}) => new T.ShaderMaterial({ vertexShader, fragmentShader, uniforms, ...props });
var glowTex;
function halo(parent, col, size, x2 = 0, y = 0, z = 0, opacity = 0.7) {
  if (!glowTex) {
    let c = document.createElement("canvas");
    c.width = c.height = 128;
    let g = c.getContext("2d"), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    [1, 0.64, 0.27, 0.12, 0.04, 0].forEach((a, i2) => r.addColorStop(i2 / 5, "rgba(255,255,255," + a + ")"));
    g.fillStyle = r;
    g.fillRect(0, 0, 128, 128);
    glowTex = new T.CanvasTexture(c);
  }
  let o = child(parent, new T.Sprite(new T.SpriteMaterial({ map: glowTex, color: C(col), depthWrite: false, transparent: true, opacity, blending: T.AdditiveBlending })), x2, y, z);
  o.scale.set(size, size, 1);
  return o;
}

// node_modules/fflate/esm/browser.js
var u8 = Uint8Array;
var u16 = Uint16Array;
var i32 = Int32Array;
var fleb = new u8([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]);
var fdeb = new u8([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]);
var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
var freb = function(eb, start) {
  var b = new u16(31);
  for (var i2 = 0; i2 < 31; ++i2) {
    b[i2] = start += 1 << eb[i2 - 1];
  }
  var r = new i32(b[30]);
  for (var i2 = 1; i2 < 30; ++i2) {
    for (var j = b[i2]; j < b[i2 + 1]; ++j) {
      r[j] = j - b[i2] << 5 | i2;
    }
  }
  return { b, r };
};
var _a = freb(fleb, 2);
var fl = _a.b;
var revfl = _a.r;
fl[28] = 258, revfl[258] = 28;
var _b = freb(fdeb, 0);
var fd = _b.b;
var revfd = _b.r;
var rev = new u16(32768);
for (i = 0; i < 32768; ++i) {
  x = (i & 43690) >> 1 | (i & 21845) << 1;
  x = (x & 52428) >> 2 | (x & 13107) << 2;
  x = (x & 61680) >> 4 | (x & 3855) << 4;
  rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
}
var x;
var i;
var hMap = (function(cd, mb, r) {
  var s = cd.length;
  var i2 = 0;
  var l = new u16(mb);
  for (; i2 < s; ++i2) {
    if (cd[i2])
      ++l[cd[i2] - 1];
  }
  var le = new u16(mb);
  for (i2 = 1; i2 < mb; ++i2) {
    le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
  }
  var co;
  if (r) {
    co = new u16(1 << mb);
    var rvb = 15 - mb;
    for (i2 = 0; i2 < s; ++i2) {
      if (cd[i2]) {
        var sv = i2 << 4 | cd[i2];
        var r_1 = mb - cd[i2];
        var v = le[cd[i2] - 1]++ << r_1;
        for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
          co[rev[v] >> rvb] = sv;
        }
      }
    }
  } else {
    co = new u16(s);
    for (i2 = 0; i2 < s; ++i2) {
      if (cd[i2]) {
        co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2];
      }
    }
  }
  return co;
});
var flt = new u8(288);
for (i = 0; i < 144; ++i)
  flt[i] = 8;
var i;
for (i = 144; i < 256; ++i)
  flt[i] = 9;
var i;
for (i = 256; i < 280; ++i)
  flt[i] = 7;
var i;
for (i = 280; i < 288; ++i)
  flt[i] = 8;
var i;
var fdt = new u8(32);
for (i = 0; i < 32; ++i)
  fdt[i] = 5;
var i;
var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
var max2 = function(a) {
  var m = a[0];
  for (var i2 = 1; i2 < a.length; ++i2) {
    if (a[i2] > m)
      m = a[i2];
  }
  return m;
};
var bits = function(d, p, m) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
};
var bits16 = function(d, p) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
};
var shft = function(p) {
  return (p + 7) / 8 | 0;
};
var slc = function(v, s, e) {
  if (s == null || s < 0)
    s = 0;
  if (e == null || e > v.length)
    e = v.length;
  return new u8(v.subarray(s, e));
};
var ec = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  // determined by compression function
  "no callback",
  "invalid UTF-8 data",
  "invalid extra field",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data",
  // determined by unknown compression method
  "comment too long"
];
var err = function(ind, msg, nt) {
  var e = new Error(msg || ec[ind]);
  e.code = ind;
  if (Error.captureStackTrace)
    Error.captureStackTrace(e, err);
  if (!nt)
    throw e;
  return e;
};
var inflt = function(dat, st, buf, dict) {
  var sl = dat.length, dl = dict ? dict.length : 0, tbts = sl * 8;
  var noBuf = !buf, fst = st.i;
  var resize = noBuf || fst != 2;
  var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
  if (!sl || final && !lm)
    return noBuf ? new u8(0) : buf.subarray(0, st.b || 0);
  if (noBuf)
    buf = new u8(sl * 3);
  var cbuf = function(l2) {
    var bl = buf.length;
    if (l2 > bl) {
      var nbuf = new u8(Math.max(bl * 2, l2));
      nbuf.set(buf);
      buf = nbuf;
    }
  };
  do {
    if (!lm) {
      final = bits(dat, pos, 1);
      var type = bits(dat, pos + 1, 3);
      pos += 3;
      if (!type) {
        var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
        if (t > sl) {
          if (fst)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + l);
        buf.set(dat.subarray(s, Math.min(t, s + buf.length - bt)), bt);
        st.b = bt += l, st.p = pos = t * 8, st.f = final;
        continue;
      } else if (type == 1)
        lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
      else if (type == 2) {
        var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
        var tl = hLit + bits(dat, pos + 5, 31) + 1;
        pos += 14;
        var ldt = new u8(tl);
        var clt = new u8(19);
        for (var i2 = 0; i2 < hcLen; ++i2) {
          clt[clim[i2]] = bits(dat, pos + i2 * 3, 7);
        }
        pos += hcLen * 3;
        var clb = max2(clt), clbmsk = (1 << clb) - 1;
        var clm = hMap(clt, clb, 1);
        for (var i2 = 0; i2 < tl; ) {
          var r = clm[bits(dat, pos, clbmsk)];
          pos += r & 15;
          var s = r >> 4;
          if (s < 16) {
            ldt[i2++] = s;
          } else {
            var c = 0, n = 0;
            if (s == 16)
              n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i2 - 1];
            else if (s == 17)
              n = 3 + bits(dat, pos, 7), pos += 3;
            else if (s == 18)
              n = 11 + bits(dat, pos, 127), pos += 7;
            while (n--)
              ldt[i2++] = c;
          }
        }
        var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
        lbt = max2(lt);
        dbt = max2(dt);
        lm = hMap(lt, lbt, 1);
        dm = hMap(dt, dbt, 1);
      } else
        err(1);
      if (pos > tbts) {
        if (fst)
          err(0);
        break;
      }
    }
    if (resize)
      cbuf(bt + 131072);
    var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
    var lpos = pos;
    for (; ; lpos = pos) {
      var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
      pos += c & 15;
      if (pos > tbts) {
        if (fst)
          err(0);
        break;
      }
      if (!c)
        err(2);
      if (sym < 256)
        buf[bt++] = sym;
      else if (sym == 256) {
        lpos = pos, lm = null;
        break;
      } else {
        var add = sym - 254;
        if (sym > 264) {
          var i2 = sym - 257, b = fleb[i2];
          add = bits(dat, pos, (1 << b) - 1) + fl[i2];
          pos += b;
        }
        var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
        if (!d)
          err(3);
        pos += d & 15;
        var dt = fd[dsym];
        if (dsym > 3) {
          var b = fdeb[dsym];
          dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
        }
        if (pos > tbts) {
          if (fst)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + 131072);
        var end = bt + add;
        if (bt < dt) {
          var shift = dl - dt, dend = Math.min(dt, end);
          if (shift + bt < 0)
            err(3);
          for (; bt < dend; ++bt)
            buf[bt] = dict[shift + bt];
        }
        for (; bt < end; ++bt)
          buf[bt] = buf[bt - dt];
      }
    }
    st.l = lm, st.p = lpos, st.b = bt, st.f = final;
    if (lm)
      final = 1, st.m = lbt, st.d = dm, st.n = dbt;
  } while (!final && (resize || bt < buf.length));
  return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
};
var et = /* @__PURE__ */ new u8(0);
var gzs = function(d) {
  if (d[0] != 31 || d[1] != 139 || d[2] != 8)
    err(6, "invalid gzip data");
  var flg = d[3];
  var st = 10;
  if (flg & 4)
    st += (d[10] | d[11] << 8) + 2;
  for (var zs = (flg >> 3 & 1) + (flg >> 4 & 1); zs > 0; zs -= !d[st++])
    ;
  return st + (flg & 2);
};
var gzl = function(d) {
  var l = d.length;
  return (d[l - 4] | d[l - 3] << 8 | d[l - 2] << 16 | d[l - 1] << 24) >>> 0;
};
function gunzipSync(data, opts) {
  var st = gzs(data), sc = data.length - st - 8, su = gzl(data);
  if (sc < 0 || su > sc * 1032)
    err(6, "invalid gzip data");
  return inflt(data.subarray(st, -8), { i: 2 }, opts && opts.out || new u8(su), opts && opts.dictionary);
}
var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
var tds = 0;
try {
  td.decode(et, { stream: true });
  tds = 1;
} catch (e) {
}

// <stdin>

var paint = (color, polish = 0.5, shine = 1) => shader(`
 varying vec3 n,p;
 void main(){vec4 a=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;p=-a.xyz;gl_Position=projectionMatrix*a;}`, `
 varying vec3 n,p;uniform vec3 base;uniform float gloss,spec;
 float sq(float x){return x*x;}
 void main(){
 vec3 N=normalize(n),V=normalize(p);if(!gl_FrontFacing)N=-N;
 vec3 R=reflect(-V,N);
 float edge=pow(1.-abs(dot(N,V)),3.);
 float day=.51+.49*dot(N,normalize(vec3(-.44,.86,.54)));
 float key=max(0.,dot(N,normalize(vec3(.75,.35,.3))));
 vec3 lit=mix(vec3(.25,.37,.61),vec3(.97,1.,1.02),day)+vec3(.26,.17,.065)*key;
 float line1=exp(-sq((R.y-.62+.32*R.x)*mix(4.,14.,gloss)))*smoothstep(-.8,.15,R.z);
 float line2=exp(-sq((R.x+.78-.2*R.y)*mix(5.,21.,gloss)));
 float hit=pow(max(0.,dot(R,normalize(vec3(-.75,.75,.9)))),mix(14.,180.,gloss));
 vec3 refl=vec3(.45,.71,1.)*(line1*.31+.18*max(R.y,0.)+.36*line2)+vec3(1.,.94,.86)*hit*1.35;
 refl+=vec3(.99,.48,.18)*pow(max(0.,R.x-.15*R.z),12.)*.72+vec3(.015,.66,.97)*pow(max(0.,-R.y),8.)*.61;
 vec3 col=base*lit+spec*refl+mix(vec3(.11,.68,1.),vec3(1.,.64,.32),smoothstep(.0,.5,N.x))*(edge*.84+pow(max(0.,N.x),8.)*.25)*spec;
 gl_FragColor=vec4(col,1.);}`, { base: { value: C(color) }, gloss: { value: polish }, spec: { value: shine } }, { side: T.DoubleSide });
function createHero(packed) {
  const raw = gunzipSync(packed), d = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
  let a = 4 + d.getUint32(0, true);
  const [skeleton, parts] = JSON.parse(new TextDecoder().decode(raw.subarray(4, a)));
  const root = new T.Group(), tilt = child(root), deck = child(tilt), rider = child(tilt), space = child(rider), bones = {};
  space.rotation.x = -PI / 2;
  const white = paint(11452114, 0.69, 0.66), dark = paint(1186089, 0.83, 0.86), black = paint(462105, 0.68, 0.39), rubber = paint(1450295, 0.26, 0.23), glass = paint(206141, 0.92, 1.24), chrome = paint(7438747, 0.55, 0.95), aqua = unlit(5831423), whiteLED = unlit(12976127), orange = paint(16738834, 0.47, 0.74), gold = paint(16757258, 0.39, 0.61), cobalt = paint(1265370, 0.72, 0.69);
  function mat(k) {
    if (k === "edek_srebrny") return white;
    if (k === "edek_bialy") return unlit(16777215);
    if (k === "edek_led" || k === "edek_belka" || k.includes("wska\u017Anik")) return whiteLED;
    if (k.includes("soczewka") || k.includes("kopu\u0142ka")) return glass;
    if (k.includes("tytan")) return chrome;
    if (k.includes("nieaktywny")) return unlit(4351356);
    if (k === "edek_helm" || k === "edek_czarny") return dark;
    if (k.includes("grafit") || k.includes("guma") || k.includes("ta\u015Bma")) return rubber;
    return black;
  }
  for (const [name, [par, x2, y, z, w, qx, qy, qz]] of Object.entries(skeleton)) {
    const b = bones[name] = child(par ? bones[par] : space, void 0, x2, y, z);
    b.name = name;
    if (name !== "Edek") b.quaternion.set(qx, qy, qz, w).normalize();
  }
  for (let [name, k, n, m] of parts) {
    let pos = new Float32Array(3 * n), nor = new Int8Array(3 * n), ind = new Uint16Array(m);
    for (let i2 = 0; i2 < 3 * n; i2 += 3) {
      for (let j = 0; j < 3; j++, a += 2) pos[i2 + j] = d.getInt16(a, true) / 6e4;
      for (let j = 0; j < 3; j++) nor[i2 + j] = d.getInt8(a++);
    }
    for (let j = 0; j < m; j++, a += 2) ind[j] = d.getUint16(a, true);
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.BufferAttribute(pos, 3));
    g.setAttribute("normal", new T.BufferAttribute(nor, 3, true));
    g.setIndex(new T.BufferAttribute(ind, 1));
    mesh(bones[name], g, mat(k));
  }
  let head = bones.e_glowa_srodek;
  for (const x2 of [-0.051, 0, 0.051]) halo(head, 312831, 0.118, x2, -0.116, 3e-3, 0.42);
  halo(head, 51967, 0.16, 0, -0.123, 3e-3, 0.16);
  return { root, b: bones };
}
var panel = document.getElementById("edek3d");
var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
async function welcome() {
  const res = await fetch("/3d/edek-kids.bin");
  if (!res.ok) return;
  const { root, b } = createHero(new Uint8Array(await res.arrayBuffer()));
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(29, 1, 0.05, 12);
  const r = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  r.outputColorSpace = T.LinearSRGBColorSpace;
  panel.appendChild(r.domElement);
  scene.add(root);
  camera.position.set(0, 0.745, 1.235);
  camera.lookAt(0, 0.728, 0);
  b.e_biodra.position.set(0, 0, 0.427);
  root.rotation.y = -0.085;
  const hand = b.e_nadg_L;
  for (let [finger, spread] of [["wsk", 0.26], ["sr", 0.02], ["maly", -0.27]]) {
    b["e_" + finger + "1_L"].rotation.set(-spread, 0, 0);
    b["e_" + finger + "0_L"].rotation.set(0, 0, 0);
    b["e_" + finger + "2_L"].rotation.set(0, 0.06, 0);
  }
  b.e_kciuk1_L.rotation.set(-0.96, 0.14, 0);
  b.e_kciuk2_L.rotation.set(0, 0.1, 0);
  let visible = true, tx = 0, ty = 0, mx = 0, my = 0, started = performance.now() / 1e3, instant = true;
  const size = () => {
    const w = panel.clientWidth, h = panel.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    const factor = Math.max(1, 1.35 / camera.aspect);
    camera.position.set(0.079, 0.744 - 0.255 * (factor - 1), 1.22 * factor);
    camera.lookAt(0.079, 0.724 - 0.255 * (factor - 1), 0);
    camera.updateProjectionMatrix();
    r.setPixelRatio(Math.min(2, devicePixelRatio));
    r.setSize(w, h, false);
    instant = true;
  };
  size();
  new ResizeObserver(size).observe(panel);
  new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(panel);
  if (!reduced) {
    addEventListener("pointermove", (e) => {
      const rect = panel.getBoundingClientRect();
      tx = clamp((e.clientX - rect.x - rect.width * 0.5) / innerWidth, -0.55, 0.55);
      ty = clamp((e.clientY - rect.y - rect.height * 0.3) / innerHeight, -0.4, 0.4);
    }, { passive: true });
  }
  const hello = new Audio();
  hello.preload = "none";
  const helloClip = () => document.documentElement.lang === "en" ? "/gry/ogrodek-edka/voice/en-hello.mp3" : "/3d/czesc.mp3";
  hello.src = helloClip();
  panel.onclick = () => {
    started = performance.now() / 1e3;
    instant = true;
    let muted = false;
    try {
      muted = localStorage.getItem("edek.turbodeska.sound") === "0";
    } catch {
    }
    if (hello.getAttribute("src") !== helloClip()) hello.src = helloClip();
    if (!muted && hello.paused) hello.play().catch(() => {
    });
  };
  panel.addEventListener("click",()=>{
    if (document.body.classList.contains("still-page")) return;
    panel.parentNode.querySelector(".flash").animate([{transform:"rotate(0) scale(1)"},{transform:"rotate(-14deg) scale(1.48)"},{transform:"rotate(0) scale(1)"}],{duration:540});
  });
  let last = 0;
  function frame(ms) {
    requestAnimationFrame(frame);
    if (!instant && (document.body.classList.contains("still-page") || document.querySelector("dialog[open]"))) return;
    if (!visible || document.hidden || !instant && ms - last < 32) return;
    const t = ms * 1e-3, u = t - started;
    if (reduced && !instant && u > 1.3) return;
    last = ms;
    instant = false;
    const breath = reduced ? 0 : sin(t * 2.35);
    const wave = u < 2.1 ? sin(PI * clamp(u / 2.1)) ** 0.45 : 0;
    mx += 0.085 * (tx - mx);
    my += 0.085 * (ty - my);
    const lean = reduced ? 0 : Math.pow(Math.sin(Math.PI * Math.min(1, u / 2.15)),2);
    root.position.y = 6e-3 * breath - .022 * lean;
    root.position.z = .085 * lean;
    root.rotation.z = .048 * lean;

    b.e_tulow.rotation.set(0.013, -0.092 + 0.015 * breath, -0.035, "ZXY");
    b.e_glowa.rotation.set(0.032 + my * 0.22 + 0.017 * breath, 5e-3 - 0.072 * wave + 0.024 * breath, 0.055 + mx * 0.57, "ZXY");
    b.e_ramie_P.rotation.set(-0.19, 0.67 + 0.04 * breath, 0);
    b.e_lokiec_P.rotation.set(-0.7, -1.26, 0.11);
    b.e_nadg_P.rotation.set(0.16, 0.27, 0.15);
    const swing = wave * sin(u * 11);
    b.e_ramie_L.rotation.set(-0.28, -1.63 - 0.1 * wave + 0.043 * breath, 0, "YXZ");
    b.e_lokiec_L.rotation.set(0.14, -1.36 + 0.19 * swing - 0.06 * wave, 0.034, "YXZ");
    hand.rotation.set(-0.06, -0.06 + 0.42 * swing, -1.43, "YZX");
    r.render(scene, camera);
    if (!panel.classList.contains("gotowy")) {
      panel.classList.add("gotowy");
      document.getElementById("edek-zapas").classList.add("ukryj");
    }
  }
  requestAnimationFrame(frame);
}
welcome().catch(() => {
  panel.hidden = true;
});
export {
  createHero
};
