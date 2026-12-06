// diePerspektive — jonli fon: och havorang osmon, nemis shaharlari siluetlari, bayroq to'lqini va fasl zarrachalari.
// Sinab ko'rish uchun manzilga qo'shing: ?season=spring | summer | autumn | winter
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg', LS = window.localStorage, q = new URLSearchParams(location.search);
  const get = (k, d) => { try { return LS.getItem(k) ?? d } catch { return d } }, put = (k, v) => { try { LS.setItem(k, v) } catch { } };
  const mo = new Date().getMonth() + 1;
  const SEASON = ['winter', 'spring', 'summer', 'autumn'].includes(q.get('season')) ? q.get('season')
    : (mo == 12 || mo <= 2 ? 'winter' : mo <= 5 ? 'spring' : mo <= 8 ? 'summer' : 'autumn');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let theme = get('mz_theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  let fx = get('mz_fx', reduce ? '0' : '1') == '1';

  const BASE = {
    // palitra: #0F1F17 · #1E3A2E · #3E5A3F · #6B7F67 · #C7CBB8 · #3D4337
    light: { top: '#dde3d0', bot: '#eef0e7', orb: 'rgba(255,255,244,.6)', glow: 'rgba(214,236,120,.20)', sil: ['#d5dbc6', '#c4cbb2'], flag: ['#3D4337', '#b9473f', '#d9b04a'], flagA: .78, stars: 0 },
    dark: { top: '#0b1712', bot: '#17291f', orb: 'rgba(199,203,184,.06)', glow: 'rgba(196,230,110,.10)', sil: ['#19301f', '#203a2a'], flag: ['#0a120d', '#9c3a33', '#c49a3e'], flagA: .6, stars: 1 }
  };
  const SEAS = {
    winter: { icon: '❄️', p: 'snow', dark: { col: '232,238,222', acc: '#a9c29a' }, light: { col: '96,118,92', acc: '#3E5A3F' } },
    spring: { icon: '🌸', p: 'petal', dark: { col: '236,170,196', acc: '#a9c29a' }, light: { col: '214,120,158', acc: '#3E5A3F' } },
    summer: { icon: '✨', p: 'glow', dark: { col: '255,214,120', acc: '#a9c29a' }, light: { col: '255,255,255', acc: '#3E5A3F' } },
    autumn: { icon: '🍂', p: 'leaf', dark: { col: '222,150,84', acc: '#a9c29a' }, light: { col: '196,112,50', acc: '#3E5A3F' } }
  };
  const pal = () => Object.assign({}, BASE[theme], SEAS[SEASON][theme]);
  const hexA = (h, a) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${a})`;

  // ---------- DOM ----------
  const host = document.createElement('div'); host.id = 'bgScene'; host.setAttribute('aria-hidden', 'true');
  host.style.cssText = 'position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none';
  const abs = 'position:absolute;';
  const starCv = document.createElement('canvas'); starCv.style.cssText = abs + 'inset:0;width:100%;height:100%';
  const orb = document.createElement('div'); orb.style.cssText = abs + 'right:-9vmin;top:-12vmin;width:48vmin;height:48vmin;border-radius:50%';
  const mkSvg = (vb, css, par = 'xMidYMax meet') => { const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', vb); s.setAttribute('preserveAspectRatio', par); s.style.cssText = abs + css; return s };
  const mid = mkSvg('0 0 1200 70', 'left:0;right:0;bottom:0;width:100%;height:9vh', 'none');
  const left = mkSvg('0 0 560 300', 'left:0;bottom:0', 'xMinYMax meet');
  const right = mkSvg('0 0 560 300', 'right:0;bottom:0', 'xMaxYMax meet');
  const flag = mkSvg('0 0 600 220', 'right:0;bottom:0;width:clamp(200px,38vw,560px);height:auto', 'xMaxYMax meet');
  const cv = document.createElement('canvas'); cv.style.cssText = abs + 'inset:0;width:100%;height:100%';
  host.append(starCv, orb, mid, left, right, flag, cv); document.body.prepend(host);

  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e };
  const rects = (p, list) => list.forEach(([x, y, w, h]) => el('rect', { x, y, width: w, height: h }, p));
  const paths = (p, list) => list.forEach(d => el('path', { d }, p));

  function build() {
    const c = pal(); [mid, left, right, flag].forEach(s => s.textContent = '');
    let seed = 7; const R = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646 };
    // o'rta: past uylar qatori
    const mg = el('g', { fill: c.sil[0] }, mid); let x = 0;
    while (x < 1200) { const w = 26 + R() * 40, h = 18 + R() * 34; el('rect', { x: x.toFixed(1), y: (70 - h).toFixed(1), width: w.toFixed(1), height: h.toFixed(1) }, mg); if (R() < .5) el('path', { d: `M${x.toFixed(1)} ${70 - h} l${w / 2} -10 l${w / 2} 10Z` }, mg); x += w + 2 }
    // chap: Brandenburg darvozasi va Berlin TV minorasi
    const lb = el('g', { fill: c.sil[0] }, left), lf = el('g', { fill: c.sil[1] }, left);
    rects(lb, [[330, 236, 40, 64], [374, 214, 34, 86], [482, 222, 30, 78], [516, 244, 44, 56], [0, 250, 24, 50]]);
    paths(lb, ['M370 236 l20 -14 20 14Z', 'M512 244 l24 -16 24 16Z']);
    rects(lf, [[20, 222, 46, 78], [334, 222, 46, 78], [60, 176, 280, 22], [80, 152, 240, 24], [150, 138, 100, 14], [0, 296, 560, 4], [198, 96, 4, 30]]);
    [74, 116, 158, 228, 270, 312].forEach(x => rects(lf, [[x, 198, 14, 100], [x - 3, 198, 20, 5]]));
    paths(lf, ['M14 222 L43 208 L72 222Z', 'M328 222 L357 208 L386 222Z', 'M200 102 l-12 -9 12 4 12 -4Z',
      'M166 138 v-9 l6 -2 3 -8 h5 l2 -5 h4 v6 l7 3 h8 l4 -9 h4 v8 l7 2 h8 l2 -6 h4 v6 l5 8 h4 v8Z']);
    paths(lf, ['M444 128 L456 128 L461 300 L439 300Z']); rects(lf, [[448.5, 8, 3, 72], [446, 78, 8, 22], [436, 109, 28, 4], [428, 286, 44, 14]]);
    el('circle', { cx: 450, cy: 112, r: 17 }, lf);
    // o'ng: Berlin sobori gumbazi, uylar va Köln sobori
    const rb = el('g', { fill: c.sil[0] }, right), rf = el('g', { fill: c.sil[1] }, right);
    rects(rb, [[0, 240, 40, 60], [200, 226, 34, 74], [238, 244, 28, 56], [270, 232, 32, 68]]);
    paths(rb, ['M200 226 l17 -14 17 14Z', 'M270 232 l16 -12 16 12Z']);
    rects(rf, [[40, 210, 160, 90], [85, 176, 70, 34], [116, 112, 8, 18], [119, 88, 2, 18], [44, 190, 22, 20], [174, 190, 22, 20], [300, 200, 150, 100], [440, 100, 38, 200], [492, 100, 38, 200], [478, 150, 14, 150]]);
    paths(rf, ['M80 178 Q120 96 160 178Z', 'M44 190 Q55 172 66 190Z', 'M174 190 Q185 172 196 190Z', 'M300 200 L375 172 L450 200Z',
      'M436 102 L459 6 L482 102Z', 'M488 102 L511 6 L534 102Z', 'M300 200 l6 -14 6 14Z', 'M336 190 l6 -14 6 14Z', 'M372 186 l6 -14 6 14Z', 'M408 190 l6 -14 6 14Z']);
    el('circle', { cx: 120, cy: 110, r: 6 }, rf); rects(rf, [[0, 296, 560, 4]]);
    // bayroq to'lqini (o'ng pastki burchak)
    const fg = el('g', { fill: 'none', 'stroke-width': 31, opacity: c.flagA }, flag);
    c.flag.forEach((col, k) => el('path', { d: `M-20 ${236 + k * 30} C 230 ${232 + k * 29} 430 ${150 + k * 27} 640 ${32 + k * 31}`, stroke: col }, fg));
    // ranglar
    host.style.background = `radial-gradient(ellipse 45% 38% at 0% 42%, ${c.glow}, transparent 70%), radial-gradient(ellipse 40% 34% at 100% 68%, ${c.glow}, transparent 70%), linear-gradient(180deg, ${c.top} 0%, ${c.bot} 72%)`; orb.style.background = c.orb;
    const root = document.documentElement; root.dataset.theme = theme;
    root.style.setProperty('--acc', c.acc); root.style.setProperty('--glow', hexA(c.acc, .45)); root.style.background = c.bot;
    layout();
  }

  // ---------- ekran o'lchamiga moslash ----------
  const P = [];
  function layout() {
    const W = innerWidth, H = innerHeight, d = Math.min(devicePixelRatio || 1, 2);
    const sw = Math.min(Math.max(150, H * .3) * 560 / 300, W * .62), sh = sw * 300 / 560;
    [left, right].forEach(s => { s.style.width = sw.toFixed(0) + 'px'; s.style.height = sh.toFixed(0) + 'px' });
    cv.width = starCv.width = W * d; cv.height = starCv.height = H * d;
    const sc = starCv.getContext('2d'); sc.clearRect(0, 0, starCv.width, starCv.height);
    if (BASE[theme].stars) { let s = 3; const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 }; sc.fillStyle = '#e8edf7';
      for (let i = 0; i < Math.round(W * H / 9000); i++) { sc.globalAlpha = .25 + r() * .6; sc.beginPath(); sc.arc(r() * W * d, r() * H * .62 * d, (r() * .9 + .35) * d, 0, 6.28); sc.fill() } sc.globalAlpha = 1 }
    const n = Math.round(Math.min(120, Math.max(40, W * H / 14000))); while (P.length < n) P.push(mk()); P.length = n;
  }

  // ---------- zarrachalar ----------
  const ctx = cv.getContext('2d'), kind = SEAS[SEASON].p;
  function mk() { const z = Math.random(); return { x: Math.random(), y: Math.random(), z, r: .5 + z * 2.2, s: .00025 + z * .0011, w: Math.random() * 6.28, a: Math.random() * 6.28, big: z > .78, ph: Math.random() * 6.28 } }
  function crystal(x, y, r, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); for (let k = 0; k < 6; k++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, r); ctx.moveTo(0, r * .5); ctx.lineTo(r * .28, r * .72); ctx.moveTo(0, r * .5); ctx.lineTo(-r * .28, r * .72); ctx.stroke() } ctx.restore() }
  function leaf(x, y, r, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); ctx.moveTo(0, -r); ctx.quadraticCurveTo(r * .9, 0, 0, r); ctx.quadraticCurveTo(-r * .9, 0, 0, -r); ctx.fill(); ctx.restore() }
  let t = 0, last = 0;
  function tick(ts) {
    requestAnimationFrame(tick);
    if (ts - last < 30) return; last = ts;
    const W = cv.width, H = cv.height; ctx.clearRect(0, 0, W, H); if (!fx || document.hidden) return;
    t += .004; const col = pal().col, d = Math.min(devicePixelRatio || 1, 2), wind = Math.sin(t) * .00035;
    P.forEach(f => {
      if (kind == 'glow') {
        f.w += .01; f.x += Math.sin(f.w + f.ph) * .0004; f.y -= f.s * .25; if (f.y < -.03) { f.y = 1.03; f.x = Math.random() }
        const al = theme == 'dark' ? .25 + .55 * Math.abs(Math.sin(t * 6 + f.ph)) : .35 + f.z * .3;
        ctx.fillStyle = `rgba(${col},${al.toFixed(2)})`; ctx.beginPath(); ctx.arc(f.x * W, f.y * H, (theme == 'dark' ? 1.4 + f.z * 1.4 : .8 + f.z) * d, 0, 6.28); ctx.fill(); return;
      }
      f.y += f.s * (kind == 'snow' ? 1 : .7); f.w += .01 + f.z * .01; f.a += kind == 'snow' ? .003 + f.z * .004 : .02 + f.z * .02;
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

  window.BG = {
    get theme() { return theme }, get fx() { return fx }, season: SEASON, icon: SEAS[SEASON].icon,
    toggleTheme() { theme = theme == 'dark' ? 'light' : 'dark'; put('mz_theme', theme); build() },
    toggleFx() { fx = !fx; put('mz_fx', fx ? '1' : '0') }
  };
})();
