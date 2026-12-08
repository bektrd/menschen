// diePerspektive — jonli fon: to'q ko'k / oq osmon, xira nemis shaharlari siluetlari, bayroq to'lqini,
// oldingi qatlamda fasl zarrachalari (qor) va qishda yonib-o'chadigan girlyandalar.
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
    // palitra: Navy #0F1B3D · White #FFFFFF · Hot pink #FF3D8B
    light: { top: '#e6e9f5', bot: '#f6f7fc', orb: 'rgba(255,255,255,.75)', glow: 'rgba(255,61,139,.10)', sil: ['#d9ddec', '#c6cce3'], flag: ['#2a3560', '#d0364f', '#e6b84a'], flagA: .55, stars: 0 },
    dark: { top: '#081028', bot: '#0F1B3D', orb: 'rgba(255,255,255,.05)', glow: 'rgba(255,61,139,.12)', sil: ['#142150', '#1a295e'], flag: ['#050a1c', '#b8304d', '#c99b3c'], flagA: .5, stars: 1 }
  };
  const SEAS = {
    winter: { icon: '❄️', p: 'snow', dark: { col: '235,240,255', acc: '#FF3D8B' }, light: { col: '120,136,190', acc: '#e02a78' } },
    spring: { icon: '🌸', p: 'petal', dark: { col: '255,150,196', acc: '#FF3D8B' }, light: { col: '236,110,160', acc: '#e02a78' } },
    summer: { icon: '✨', p: 'glow', dark: { col: '255,214,120', acc: '#FF3D8B' }, light: { col: '255,190,90', acc: '#e02a78' } },
    autumn: { icon: '🍂', p: 'leaf', dark: { col: '232,150,84', acc: '#FF3D8B' }, light: { col: '206,112,50', acc: '#e02a78' } }
  };
  const pal = () => Object.assign({}, BASE[theme], SEAS[SEASON][theme]);
  const hexA = (h, a) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${a})`;

  // ---------- DOM ----------
  const host = document.createElement('div'); host.id = 'bgScene'; host.setAttribute('aria-hidden', 'true');
  host.style.cssText = 'position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none;contain:strict;transform:translateZ(0)';
  const abs = 'position:absolute;';
  const starCv = document.createElement('canvas'); starCv.style.cssText = abs + 'inset:0;width:100%;height:100%';
  const orb = document.createElement('div'); orb.style.cssText = abs + 'right:-9vmin;top:-12vmin;width:48vmin;height:48vmin;border-radius:50%';
  const mkSvg = (vb, css, par = 'xMidYMax meet') => { const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', vb); s.setAttribute('preserveAspectRatio', par); s.style.cssText = abs + css; return s };
  const mid = mkSvg('0 0 1200 70', 'left:0;right:0;bottom:0;width:100%;height:9vh', 'none');
  const left = mkSvg('0 0 560 300', 'left:0;bottom:0', 'xMinYMax meet');
  const right = mkSvg('0 0 560 300', 'right:0;bottom:0', 'xMaxYMax meet');
  const flag = mkSvg('0 0 600 220', 'right:0;bottom:0;width:clamp(200px,38vw,560px);height:auto', 'xMaxYMax meet');
  // orqa fon xiralashtiriladi: kartochkalar undan aniq ajralib turadi
  [mid, left, right, flag].forEach(s => s.style.filter = 'blur(2.5px)'); orb.style.filter = 'blur(24px)'; starCv.style.filter = 'blur(.4px)';
  const veil = document.createElement('div'); veil.style.cssText = abs + 'inset:0';
  host.append(starCv, orb, mid, left, right, flag, veil); document.body.prepend(host);
  // zarrachalar (qor) — kontent ustida, lekin bosishlarga xalaqit bermaydi
  const cv = document.createElement('canvas'); cv.id = 'fxFront'; cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:25;pointer-events:none;transform:translateZ(0)';
  document.body.appendChild(cv);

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
    veil.style.background = theme == 'dark' ? 'radial-gradient(ellipse 70% 60% at 50% 35%, rgba(15,27,61,.0), rgba(8,14,36,.35))' : 'radial-gradient(ellipse 70% 60% at 50% 35%, rgba(255,255,255,.0), rgba(230,234,246,.35))';
    garlands();
    const root = document.documentElement; root.dataset.theme = theme;
    root.style.setProperty('--acc', c.acc); root.style.setProperty('--glow', hexA(c.acc, .45)); root.style.background = c.bot;
    layout();
  }

  // ---------- ekran o'lchamiga moslash ----------
  const P = [];
  function layout() {
    const W = innerWidth, H = innerHeight, d = 1;
    const sw = Math.min(Math.max(150, H * .3) * 560 / 300, W * .62), sh = sw * 300 / 560;
    [left, right].forEach(s => { s.style.width = sw.toFixed(0) + 'px'; s.style.height = sh.toFixed(0) + 'px' });
    cv.width = starCv.width = W; cv.height = starCv.height = H;
    const sc = starCv.getContext('2d'); sc.clearRect(0, 0, starCv.width, starCv.height);
    if (BASE[theme].stars) { let s = 3; const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 }; sc.fillStyle = '#e8edf7';
      for (let i = 0; i < Math.round(W * H / 9000); i++) { sc.globalAlpha = .25 + r() * .6; sc.beginPath(); sc.arc(r() * W * d, r() * H * .62 * d, (r() * .9 + .35) * d, 0, 6.28); sc.fill() } sc.globalAlpha = 1 }
    const n = Math.round(Math.min(60, Math.max(22, W * H / 26000)) * LITE); while (P.length < n) P.push(mk()); P.length = n;
  }

  // ---------- zarrachalar ----------
  const ctx = cv.getContext('2d'), kind = SEAS[SEASON].p;
  function mk() { const z = Math.random(); return { x: Math.random(), y: Math.random(), z, r: .5 + z * 2.2, s: .00025 + z * .0011, w: Math.random() * 6.28, a: Math.random() * 6.28, big: z > .78, ph: Math.random() * 6.28 } }
  function crystal(x, y, r, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); for (let k = 0; k < 6; k++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, r); ctx.moveTo(0, r * .5); ctx.lineTo(r * .28, r * .72); ctx.moveTo(0, r * .5); ctx.lineTo(-r * .28, r * .72); ctx.stroke() } ctx.restore() }
  function leaf(x, y, r, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); ctx.moveTo(0, -r); ctx.quadraticCurveTo(r * .9, 0, 0, r); ctx.quadraticCurveTo(-r * .9, 0, 0, -r); ctx.fill(); ctx.restore() }
  // ---------- yengil rejim: sekin qurilmada zarrachalar kamayadi, juda sekinida o'chadi ----------
  let LITE = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4 ? .6 : 1;
  const FR = []; let judged = false;
  function judge(ms) { if (judged) return; FR.push(ms); if (FR.length < 90) return; judged = true;
    const avg = FR.slice(10).reduce((a, b) => a + b, 0) / (FR.length - 10);
    if (avg > 70) { fx = false; put('mz_fx', '0'); document.documentElement.classList.add('nofx'); ctx.clearRect(0, 0, cv.width, cv.height) }
    else if (avg > 45) { LITE = Math.min(LITE, .5); layout() } }
  let t = 0, last = 0, drawn = 0, cleared = false;
  function tick(ts) {
    requestAnimationFrame(tick);
    if (!fx || document.hidden) { if (!cleared) { ctx.clearRect(0, 0, cv.width, cv.height); cleared = true } last = 0; return }
    if (last && ts - drawn < 31) return;   // ~30 kadr/soniya yetarli: CPU ikki barobar kam ishlaydi
    const dt = Math.min(3, last ? (ts - last) / 16.67 : 1); if (last) judge(ts - last); last = ts; drawn = ts; cleared = false;
    const W = cv.width, H = cv.height; ctx.clearRect(0, 0, W, H);
    t += .0025 * dt; const col = pal().col, d = 1, wind = Math.sin(t) * .00022, dk = theme == 'dark';
    P.forEach(f => {
      if (kind == 'glow') {
        f.w += .006 * dt; f.x += Math.sin(f.w + f.ph) * .00025 * dt; f.y -= f.s * .16 * dt; if (f.y < -.03) { f.y = 1.03; f.x = Math.random() }
        const al = dk ? .2 + .45 * Math.abs(Math.sin(t * 6 + f.ph)) : .3 + f.z * .3;
        ctx.fillStyle = `rgba(${col},${al.toFixed(2)})`; ctx.beginPath(); ctx.arc(f.x * W, f.y * H, (dk ? 1.3 + f.z * 1.3 : .9 + f.z) * d, 0, 6.28); ctx.fill(); return;
      }
      const sp = kind == 'snow' ? .55 : .45;
      f.y += f.s * sp * dt; f.w += (.006 + f.z * .006) * dt; f.a += (kind == 'snow' ? .002 + f.z * .003 : .012 + f.z * .012) * dt;
      f.x += (wind * (.4 + f.z) + Math.sin(f.w) * (kind == 'snow' ? .00022 : .0005)) * dt;
      if (f.y > 1.03) { f.y = -.04; f.x = Math.random() } if (f.x > 1.03) f.x = -.03; if (f.x < -.03) f.x = 1.03;
      const x = f.x * W, y = f.y * H, al = (dk ? .28 + f.z * .5 : .22 + f.z * .45);
      ctx.strokeStyle = ctx.fillStyle = `rgba(${col},${al.toFixed(2)})`; ctx.lineWidth = (.7 + f.z * .6) * d;
      if (kind == 'snow') { if (f.big) crystal(x, y, (3.2 + f.z * 3.6) * d, f.a); else { ctx.beginPath(); ctx.arc(x, y, f.r * d, 0, 6.28); ctx.fill() } }
      else if (kind == 'petal') { ctx.save(); ctx.translate(x, y); ctx.rotate(f.a); ctx.scale(1, .55 + .45 * Math.sin(f.a * 1.7)); ctx.beginPath(); ctx.ellipse(0, 0, (2.4 + f.z * 3) * d, (1.5 + f.z * 1.6) * d, 0, 0, 6.28); ctx.fill(); ctx.restore() }
      else leaf(x, y, (3 + f.z * 4) * d, f.a);
    });
  }

  // ---------- girlyandalar (faqat qishda, 1-dekabr – 15-yanvar; animatsiya o'chirilsa ham statik qoladi) ----------
  const GAR = SEASON == 'winter' && (mo == 12 || (mo == 1 && new Date().getDate() <= 15) || q.get('season') == 'winter');
  const BULB = ['#FF3D8B', '#ffd166', '#7ee0ff', '#ffffff', '#b28dff'];
  function garlandSvg(w, sag = 12, step = 110) {
    const n = Math.max(2, Math.round(w / step)), seg = w / n, h = sag + 22; let d = 'M0 2', bulbs = '';
    for (let i = 0; i < n; i++) { const x0 = i * seg; d += ` Q${(x0 + seg / 2).toFixed(1)} ${2 + sag * 2} ${(x0 + seg).toFixed(1)} 2`;
      for (let k = 1; k <= 3; k++) { const u = k / 4, x = x0 + seg * u, y = 2 + sag * 2 * 2 * u * (1 - u) * .98, c = BULB[(i * 3 + k) % BULB.length], dl = ((i * 3 + k) * .37 % 2.2).toFixed(2);
        bulbs += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><rect x="-2" y="0" width="4" height="4" rx="1" fill="#55607f"/><g class="gb" style="animation-delay:-${dl}s"><circle cx="0" cy="9" r="11" fill="url(#gg${(i * 3 + k) % BULB.length})"/><ellipse cx="0" cy="9" rx="4" ry="6" fill="${c}"/></g></g>` } }
    const defs = BULB.map((c, j) => `<radialGradient id="gg${j}"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('');
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><defs>${defs}</defs><path d="${d}" fill="none" stroke="${theme == 'dark' ? '#3a4675' : '#8a93b5'}" stroke-width="1.4"/>${bulbs}</svg>`;
  }
  function garlands() {
    document.querySelectorAll('.garland').forEach(g => g.remove()); document.documentElement.classList.toggle('garl', GAR); if (!GAR) return;
    document.querySelectorAll('[data-garland]').forEach(host => { const g = document.createElement('div'); g.className = 'garland'; g.setAttribute('aria-hidden', 'true');
      g.innerHTML = garlandSvg(Math.max(120, host.clientWidth), host.dataset.garland == 'nav' ? 6 : 7, host.dataset.garland == 'nav' ? 130 : 100); host.appendChild(g) });
  }
  const gst = document.createElement('style');
  gst.textContent = `.garland{position:absolute;left:0;right:0;top:100%;height:0;pointer-events:none;z-index:3;overflow:visible}.garland svg{display:block;margin-top:-3px}
  [data-garland=nav]>.garland{margin-top:-1px}[data-garland=card]{position:relative}[data-garland=card]>.garland{top:-9px;left:14px;right:14px}
  .gb{animation:gblink 2.4s steps(6,end) infinite}
  @keyframes gblink{0%,100%{opacity:1}45%{opacity:.3}60%{opacity:.9}}
  @media(prefers-reduced-motion:reduce){.gb{animation:none}}
  html.nofx .gb{animation:none}`;
  document.head.appendChild(gst);
  // sahifa almashganda yangi joylarga ham girlyanda osiladi
  let gT = null; const gObs = new MutationObserver(() => { clearTimeout(gT); gT = setTimeout(() => { if (GAR && [...document.querySelectorAll('[data-garland]')].some(h => !h.querySelector(':scope > .garland'))) garlands() }, 60) });
  gObs.observe(document.body, { childList: true, subtree: true });
  // ekran burilganda / o'lcham o'zgarganda qayta chizish
  let rT = null; addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(garlands, 150) });
  addEventListener('resize', layout);
  document.documentElement.classList.toggle('nofx', !fx); build(); requestAnimationFrame(tick);

  window.BG = {
    get theme() { return theme }, get fx() { return fx }, season: SEASON, icon: SEAS[SEASON].icon,
    toggleTheme() { theme = theme == 'dark' ? 'light' : 'dark'; put('mz_theme', theme); build() },
    toggleFx() { fx = !fx; put('mz_fx', fx ? '1' : '0'); document.documentElement.classList.toggle('nofx', !fx) }, garlands
  };
})();
