// Menschen — jonli fon: Alp tog'lari, qal'a, archazor, Rojdestvo bozori va fasl zarrachalari.
// Sozlamalar shu yerda. Sinab ko'rish uchun manzilga qo'shing: ?season=spring | summer | autumn | winter, ?market=1 | 0
(function () {
  'use strict';
  // Rojdestvo bozori ko'rinadigan kunlar (oy, kun) — ikkala chegara ham kiradi
  const MARKET_FROM = [12, 1], MARKET_TO = [1, 1];

  const NS = 'http://www.w3.org/2000/svg', LS = window.localStorage, q = new URLSearchParams(location.search);
  const get = (k, d) => { try { return LS.getItem(k) ?? d } catch { return d } }, put = (k, v) => { try { LS.setItem(k, v) } catch { } };
  const now = new Date(), mo = now.getMonth() + 1, dy = now.getDate(), md = (m, d) => m * 100 + d;
  const SEASON = ['winter', 'spring', 'summer', 'autumn'].includes(q.get('season')) ? q.get('season')
    : (mo == 12 || mo <= 2 ? 'winter' : mo <= 5 ? 'spring' : mo <= 8 ? 'summer' : 'autumn');
  const inRange = () => { const t = md(mo, dy), a = md(...MARKET_FROM), b = md(...MARKET_TO); return a <= b ? t >= a && t <= b : t >= a || t <= b };
  const MARKET = q.has('market') ? q.get('market') != '0' : inRange();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let theme = get('mz_theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  let fx = get('mz_fx', reduce ? '0' : '1') == '1';

  const BASE = {
    dark: { sky: ['#0b1424', '#1a2944', '#3c4a6b'], orb: '#ece6d2', haloA: .07, m: ['#43517a', '#33426a', '#253256', '#1a2541'], snow: ['#a3afca', '#8796b6', '#6c7c9f', '#55648a'], rock: '#151e33', castle: '#121a2c', roofC: '#1c2740', win: '#f4c56c', pine: ['#1b2840', '#121c30'], pineSnow: '#5b6a8c', ground: '#cfd8e8', gshade: '#aab6cb', stall: '#3a2a33', stallIn: '#f4c56c', roof: '#e4eaf3', bulb: '#ffd27a', stars: 1 },
    light: { sky: ['#8fa9c6', '#c3d1e2', '#f1e6dc'], orb: '#fff6ea', haloA: .35, m: ['#c0cbda', '#a4b3c7', '#8698b2', '#677b98'], snow: ['#f6f8fb', '#f0f4f8', '#e9eff6', '#e0e8f1'], rock: '#56657e', castle: '#6e7d96', roofC: '#55647d', win: '#e9dcc1', pine: ['#4f6576', '#3b4f5f'], pineSnow: '#f1f5f9', ground: '#f8fafc', gshade: '#dbe4ef', stall: '#8a6457', stallIn: '#f3d9a6', roof: '#ffffff', bulb: '#dc9a32', stars: 0 }
  };
  // fasl bo'yicha farqlar: zarracha turi/rangi, yer, archa uchlari va urg'u (accent) rangi
  const SEAS = {
    winter: { icon: '❄️', p: 'snow', dark: { col: '226,236,250', acc: '#8fb3e0' }, light: { col: '86,124,170', acc: '#3f6593' } },
    spring: { icon: '🌸', p: 'petal', dark: { col: '236,170,196', acc: '#e8a3bd', ground: '#2c3b35', gshade: '#24312c', pineSnow: null, roof: '#4a3a44' }, light: { col: '214,120,158', acc: '#a8557a', ground: '#e3ead6', gshade: '#cddabd', pineSnow: null, roof: '#9c6f63' } },
    summer: { icon: '✨', p: 'glow', dark: { col: '255,214,120', acc: '#8fd1b6', ground: '#23332c', gshade: '#1c2a24', pineSnow: null, roof: '#4a3a44' }, light: { col: '255,255,255', acc: '#3d7c67', ground: '#dbe6cf', gshade: '#c3d4b2', pineSnow: null, roof: '#9c6f63' } },
    autumn: { icon: '🍂', p: 'leaf', dark: { col: '222,150,84', acc: '#e3a66b', ground: '#3a3328', gshade: '#2f2a21', pineSnow: null, roof: '#4a3a44' }, light: { col: '196,112,50', acc: '#a5622a', ground: '#ebe0cb', gshade: '#d9c7a6', pineSnow: null, roof: '#9c6f63' } }
  };
  const pal = () => Object.assign({}, BASE[theme], SEAS[SEASON][theme]);
  const hexA = (h, a) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${a})`;

  // ---------- DOM ----------
  const host = document.createElement('div'); host.id = 'bgScene'; host.setAttribute('aria-hidden', 'true');
  host.style.cssText = 'position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none';
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('preserveAspectRatio', 'xMidYMax slice');
  svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
  const cv = document.createElement('canvas'); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
  host.append(svg, cv); document.body.prepend(host);
  const st = document.createElement('style');
  st.textContent = '@keyframes bgtw{50%{opacity:.25}}#bgScene .tw1{animation:bgtw 3.2s ease-in-out infinite}#bgScene .tw2{animation:bgtw 4.6s ease-in-out infinite 1.3s}@media(prefers-reduced-motion:reduce){#bgScene .tw1,#bgScene .tw2{animation:none}}';
  document.head.appendChild(st);

  let orb, halo, grad;
  function build() {
    const c = pal(); svg.textContent = '';
    let seed = 11; const R = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646 };
    const el = (t, a, p = svg) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e };
    const defs = el('defs', {}); grad = el('linearGradient', { id: 'bgSky', gradientUnits: 'userSpaceOnUse', x1: 0, x2: 0, y1: 0, y2: 400 }, defs);
    c.sky.forEach((s, i) => el('stop', { offset: [0, .6, 1][i], 'stop-color': s }, grad));
    el('rect', { x: -2000, y: -5000, width: 5000, height: 5400, fill: 'url(#bgSky)' });
    const sg = el('g', {}); for (let i = 0; i < 260; i++) { const x = -340 + R() * 1360, y = -1600 + R() * 1770, r = R() * .9 + .35, o = R() * .6 + .3, k = R(); if (c.stars) el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: r.toFixed(2), fill: '#e8edf7', opacity: o.toFixed(2), class: k < .15 ? 'tw1' : k < .3 ? 'tw2' : '' }, sg) }
    halo = el('circle', { r: 80, fill: c.orb, 'fill-opacity': c.haloA }); orb = el('circle', { r: 28, fill: c.orb });
    const mid = (y0, y1, disp, depth) => { let p = [y0, y1]; for (let d = 0; d < depth; d++) { const n = []; for (let i = 0; i < p.length - 1; i++) n.push(p[i], (p[i] + p[i + 1]) / 2 + (R() - .5) * disp); n.push(p[p.length - 1]); p = n; disp *= .56 } return p };
    [[170, 190, 230, .55], [215, 205, 190, .45], [250, 255, 150, .35], [290, 285, 110, .25]].forEach(([a, b, disp, sl], li) => {
      const cen = mid(a, b, disp, 8), lef = mid(a + 20 * (R() - .3), cen[0], disp * .5, 7), rig = mid(cen[cen.length - 1], b + 20 * (R() - .3), disp * .5, 7);
      const pts = [], add = (arr, x0, x1, skip) => arr.forEach((y, i) => { if (skip && i == 0) return; pts.push([x0 + (x1 - x0) * i / (arr.length - 1), Math.max(55 + li * 25, y)]) });
      add(lef, -340, 0); add(cen, 0, 680, 1); add(rig, 680, 1020, 1);
      let d = 'M-340 400 '; pts.forEach(([x, y]) => d += `L${x.toFixed(1)} ${y.toFixed(1)} `); el('path', { d: d + 'L1020 400Z', fill: c.m[li] });
      const ys = pts.map(p => p[1]), lo = Math.min(...ys), sn = lo + (Math.max(...ys) - lo) * sl; let f = '', bk = [];
      pts.forEach(([x, y], i) => { f += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1) + ' '; bk.push([x, y + (y < sn ? (sn - y) * .75 + R() * 5 : 0)]) });
      bk.reverse().forEach(([x, y]) => f += `L${x.toFixed(1)} ${y.toFixed(1)} `); el('path', { d: f + 'Z', fill: c.snow[li] });
    });
    el('path', { d: 'M430 400 L445 300 L468 272 L480 262 L560 258 L578 270 L596 300 L612 400 Z', fill: c.rock });
    const cg = el('g', { fill: c.castle }), rg = el('g', { fill: c.roofC }), wg = el('g', { fill: c.win });
    [[478, 214, 74, 48], [462, 226, 18, 36], [552, 222, 20, 40]].forEach(([x, y, w, h]) => el('rect', { x, y, width: w, height: h }, cg));
    [[497, 150, 12, 70, 22], [516, 178, 10, 42, 16], [534, 192, 9, 30, 14], [484, 190, 9, 30, 14], [562, 200, 11, 26, 15]].forEach(([x, y, w, h, r]) => { el('rect', { x, y, width: w, height: h }, cg); el('path', { d: `M${x - 1.5} ${y} L${x + w / 2} ${y - r} L${x + w + 1.5} ${y}Z` }, rg) });
    el('path', { d: 'M476 214 L515 196 L554 214Z' }, rg); el('path', { d: 'M460 226 L471 214 L482 226Z' }, rg);
    for (let r = 0; r < 3; r++) for (let k = 0; k < 7; k++) if (R() < .72) el('rect', { x: 483 + k * 10, y: 222 + r * 12, width: 3, height: 5 }, wg);
    [[500, 160], [500, 172], [519, 186], [536, 200], [487, 198], [565, 208]].forEach(([x, y]) => el('rect', { x, y, width: 3, height: 5 }, wg));
    const pines = (base, amp, hmin, hmax, step, li) => {
      const g = el('g', { fill: c.pine[li] }), s = c.pineSnow ? el('g', { fill: c.pineSnow }) : null;
      for (let x = -350; x < 1030; x += step * (.6 + R() * .8)) {
        const h = hmin + R() * (hmax - hmin), w = h * .42, y = base + Math.sin(x / amp) * 6 + R() * 4; let d = '';
        for (let k = 0; k < 3; k++) { const ty = y - h + k * h * .28, by = y - h * .18 + k * h * .06 - (2 - k) * h * .22, ww = w * (.45 + k * .28); d += `M${x} ${ty} L${x + ww} ${by} L${x - ww} ${by}Z ` }
        el('path', { d: d + `M${x - 1} ${y - h * .15} h2 v${h * .15} h-2Z` }, g);
        if (s) el('path', { d: `M${x} ${y - h} L${x + w * .2} ${y - h + h * .2} L${x - w * .2} ${y - h + h * .2}Z` }, s);
      }
    };
    pines(318, 60, 12, 22, 9, 0);
    el('path', { d: 'M-340 334 Q-170 324 0 336 Q120 322 250 334 T520 330 T680 326 T1020 330 L1020 400 L-340 400Z', fill: c.gshade });
    el('path', { d: 'M-340 350 Q-160 342 0 352 Q160 342 330 352 T680 348 T1020 350 L1020 400 L-340 400Z', fill: c.ground });
    pines(360, 40, 24, 44, 16, 1);
    if (MARKET) {
      const mk = el('g', {}), stl = el('g', { fill: c.stall }, mk), sti = el('g', { fill: c.stallIn }, mk), stf = el('g', { fill: c.roof }, mk);
      [[30, 74, 40], [124, 64, 36], [208, 78, 42], [306, 60, 34]].forEach(([x, w, h]) => {
        const y = 392 - h; el('rect', { x, y, width: w, height: h }, stl); el('rect', { x: x + 6, y: y + 10, width: w - 12, height: h - 18, opacity: .85 }, sti);
        el('path', { d: `M${x - 8} ${y + 2} L${x + w / 2} ${y - 22} L${x + w + 8} ${y + 2} Q${x + w / 2} ${y + 7} ${x - 8} ${y + 2}Z` }, stf);
      });
      const wire = el('path', { d: 'M14 334 Q70 352 128 338 Q180 352 232 334 Q290 352 346 336 Q376 346 404 340', fill: 'none', stroke: c.roofC, 'stroke-width': .8 }, mk), bg = el('g', { fill: c.bulb }, mk);
      const L = wire.getTotalLength ? wire.getTotalLength() : 0;
      for (let i = 0; L && i <= 32; i++) { const p = wire.getPointAtLength(L * i / 32); el('circle', { cx: p.x.toFixed(1), cy: (p.y + 2.5).toFixed(1), r: 2, class: i % 3 == 0 ? 'tw1' : i % 3 == 1 ? 'tw2' : '' }, bg) }
      el('path', { d: 'M392 300 L410 336 L400 336 L418 366 L404 366 L424 394 L360 394 L380 366 L366 366 L384 336 L374 336Z', fill: c.pine[1] }, mk);
      el('path', { d: 'M392 292 l2 5 5 .3 -4 3 1.5 5 -4.5 -3 -4.5 3 1.5 -5 -4 -3 5 -.3Z', fill: c.bulb }, mk);
    }
    const root = document.documentElement;
    root.dataset.theme = theme; root.style.setProperty('--acc', c.acc); root.style.setProperty('--glow', hexA(c.acc, .45)); root.style.background = c.sky[0];
    layout();
  }

  // ---------- ekran o'lchamiga moslash (telefonda osmon tepaga cho'ziladi) ----------
  function layout() {
    const a = innerWidth / Math.max(1, innerHeight); let Wu, Hu, x0, y0, port = a < 1.05;
    if (port) { Wu = 420; Hu = Wu / a; x0 = 400 - Wu / 2; y0 = 400 - Hu }
    else { Hu = 400; Wu = 400 * a; if (Wu > 1360) { Wu = 1360; Hu = Wu / a } x0 = Math.min(Math.max(340 - Wu / 2, -340), 1020 - Wu); y0 = 400 - Hu }
    svg.setAttribute('viewBox', `${x0.toFixed(1)} ${y0.toFixed(1)} ${Wu.toFixed(1)} ${Hu.toFixed(1)}`);
    if (grad) { grad.setAttribute('y1', y0.toFixed(1)); grad.setAttribute('y2', 400) }
    const sc = innerHeight / Hu, ox = x0 + Wu * (port ? .8 : .88), oy = y0 + Hu * (port ? .12 : .15);
    [orb, halo].forEach(e => { e.setAttribute('cx', ox.toFixed(1)); e.setAttribute('cy', oy.toFixed(1)) });
    orb.setAttribute('r', (26 / sc).toFixed(1)); halo.setAttribute('r', (72 / sc).toFixed(1));
    const d = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * d; cv.height = innerHeight * d;
    const n = Math.round(Math.min(120, Math.max(40, innerWidth * innerHeight / 14000)));
    while (P.length < n) P.push(mk()); P.length = n;
  }

  // ---------- zarrachalar ----------
  const ctx = cv.getContext('2d'), P = [], kind = SEASONS_P();
  function SEASONS_P() { return SEAS[SEASON].p }
  function mk() { const z = Math.random(); return { x: Math.random(), y: Math.random(), z, r: .5 + z * 2.2, s: .00025 + z * .0011, w: Math.random() * 6.28, a: Math.random() * 6.28, big: z > .78, ph: Math.random() * 6.28 } }
  function crystal(x, y, r, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); for (let k = 0; k < 6; k++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, r); ctx.moveTo(0, r * .5); ctx.lineTo(r * .28, r * .72); ctx.moveTo(0, r * .5); ctx.lineTo(-r * .28, r * .72); ctx.stroke() } ctx.restore() }
  function leaf(x, y, r, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); ctx.moveTo(0, -r); ctx.quadraticCurveTo(r * .9, 0, 0, r); ctx.quadraticCurveTo(-r * .9, 0, 0, -r); ctx.fill(); ctx.restore() }
  let t = 0, last = 0;
  function tick(ts) {
    requestAnimationFrame(tick);
    if (ts - last < 30) return; last = ts; // ~30 fps — telefon qizib ketmasligi uchun
    const W = cv.width, H = cv.height; ctx.clearRect(0, 0, W, H); if (!fx || document.hidden) return;
    t += .004; const col = pal().col, d = Math.min(devicePixelRatio || 1, 2), wind = Math.sin(t) * .00035;
    P.forEach(f => {
      if (kind == 'glow') {
        f.w += .01; f.x += Math.sin(f.w + f.ph) * .0004; f.y -= f.s * .25; if (f.y < -.03) { f.y = 1.03; f.x = Math.random() }
        const al = theme == 'dark' ? .25 + .55 * Math.abs(Math.sin(t * 6 + f.ph)) : .35 + f.z * .3;
        ctx.fillStyle = `rgba(${col},${al.toFixed(2)})`; ctx.beginPath(); ctx.arc(f.x * W, f.y * H, (theme == 'dark' ? 1.4 + f.z * 1.4 : .8 + f.z) * d, 0, 6.28); ctx.fill(); return;
      }
      const slow = kind == 'snow' ? 1 : .7; f.y += f.s * slow; f.w += .01 + f.z * .01; f.a += kind == 'snow' ? .003 + f.z * .004 : .02 + f.z * .02;
      f.x += wind * (.4 + f.z) + Math.sin(f.w) * (kind == 'snow' ? .0003 : .0008);
      if (f.y > 1.03) { f.y = -.04; f.x = Math.random() } if (f.x > 1.03) f.x = -.03; if (f.x < -.03) f.x = 1.03;
      const x = f.x * W, y = f.y * H; ctx.strokeStyle = ctx.fillStyle = `rgba(${col},${(.35 + f.z * .6).toFixed(2)})`; ctx.lineWidth = (.8 + f.z * .6) * d;
      if (kind == 'snow') { if (f.big) crystal(x, y, (3.5 + f.z * 4) * d, f.a); else { ctx.beginPath(); ctx.arc(x, y, f.r * d, 0, 6.28); ctx.fill() } }
      else if (kind == 'petal') { ctx.save(); ctx.translate(x, y); ctx.rotate(f.a); ctx.scale(1, .55 + .45 * Math.sin(f.a * 1.7)); ctx.beginPath(); ctx.ellipse(0, 0, (2.4 + f.z * 3) * d, (1.5 + f.z * 1.6) * d, 0, 0, 6.28); ctx.fill(); ctx.restore() }
      else leaf(x, y, (3 + f.z * 4) * d, f.a);
    });
  }

  addEventListener('resize', layout);
  build(); requestAnimationFrame(tick);

  // ---------- tashqi API (nav tugmalari uchun) ----------
  window.BG = {
    get theme() { return theme }, get fx() { return fx }, season: SEASON, icon: SEAS[SEASON].icon,
    toggleTheme() { theme = theme == 'dark' ? 'light' : 'dark'; put('mz_theme', theme); build() },
    toggleFx() { fx = !fx; put('mz_fx', fx ? '1' : '0') }
  };
})();
