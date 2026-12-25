// diePerspektive — orqa fon: butun ekranni qoplaydigan, xiralashgan Alp manzarasi (tog'lar, qal'a, archa o'rmoni, ko'l),
// kechasi oy va yulduzlar, kunduzi yumshoq quyosh. Ustida fasl zarrachalari (qishda qor).
// TEZLIK: manzara bir marta SVG-rasm qilib yasaladi va fon rasmi sifatida qo'yiladi — brauzer uni qayta chizmaydi.
// Faqat qor canvasi jonli (~30 kadr/s, kam zarracha). Sinab ko'rish: ?season=spring | summer | autumn | winter
(function () {
  'use strict';
  const LS = window.localStorage, q = new URLSearchParams(location.search);
  const get = (k, d) => { try { return LS.getItem(k) ?? d } catch { return d } }, put = (k, v) => { try { LS.setItem(k, v) } catch { } };
  const mo = new Date().getMonth() + 1;
  const SEASON = ['winter', 'spring', 'summer', 'autumn'].includes(q.get('season')) ? q.get('season')
    : (mo == 12 || mo <= 2 ? 'winter' : mo <= 5 ? 'spring' : mo <= 8 ? 'summer' : 'autumn');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let theme = get('mz_theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  let fx = get('mz_fx', reduce ? '0' : '1') == '1';

  // ---------- ranglar (MIRAI uslubi: kechasi to'q ko'mir, kunduzi iliq krem, aksent — nemis qizili) ----------
  const C = {
    dark: {
      acc: '#f26b62', sky: ['#0c0d12', '#14151c', '#1d1f29'], stars: 1, moon: '#ece3cf', halo: 'rgba(236,227,207,.13)',
      far: '#24262f', farSnow: '#3a3d49', mid: '#1b1c25', midSnow: '#2e303b', hill: '#15161d', castle: '#111218', win: '#f2a54a',
      lake: ['#1a1c25', '#12131a'], fir1: '#181922', fir2: '#101117', mist: 'rgba(190,196,215,.07)', vig: 'rgba(5,5,8,.55)'
    },
    light: {
      acc: '#c0392f', sky: ['#f1ece4', '#f6f3ee', '#efe8de'], stars: 0, moon: '#f3a08b', halo: 'rgba(243,160,139,.22)',
      far: '#dfd8cc', farSnow: '#f5f2ec', mid: '#d0c8ba', midSnow: '#ebe6dc', hill: '#c6beb0', castle: '#b5ad9f', win: '#8d8577',
      lake: ['#e8e2d8', '#ddd6ca'], fir1: '#c3c2b2', fir2: '#b0ae9d', mist: 'rgba(255,255,255,.55)', vig: 'rgba(120,105,85,.10)'
    }
  };
  const SEAS = {
    winter: { icon: '❄️', p: 'snow', dark: '238,240,248', light: '150,155,170' },
    spring: { icon: '🌸', p: 'petal', dark: '240,160,190', light: '226,120,150' },
    summer: { icon: '✨', p: 'glow', dark: '255,214,120', light: '230,170,80' },
    autumn: { icon: '🍂', p: 'leaf', dark: '214,140,80', light: '196,112,50' }
  };

  // ---------- manzara (SVG matni) ----------
  function rnd(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 } }
  const f1 = n => Math.round(n * 10) / 10;
  // tog' tizmasi: tepaliklar ro'yxati -> yo'l (path) va qor qalpoqlari
  function ridge(W, base, top, step, R, jag) {
    const pts = [[-60, base - (base - top) * .3]]; let x = -60, up = true;
    while (x < W + 60) {
      const big = R() < .35;   // ba'zi cho'qqilar baland va o'tkir
      x += step * (.45 + R() * .7);
      const y = up ? top + (base - top) * (big ? R() * .18 : .2 + R() * .35) : top + (base - top) * (.5 + R() * .3);
      if (jag) { const px = pts[pts.length - 1]; for (let k = 1; k < 3; k++) { const u = k / 3; pts.push([px[0] + (x - px[0]) * u, px[1] + (y - px[1]) * u + (R() - .5) * (base - top) * .08]) } }
      pts.push([x, y]); up = !up;
    }
    pts.push([W + 60, base]);
    return pts;
  }
  const pathOf = (pts, close) => 'M' + pts.map(p => f1(p[0]) + ' ' + f1(p[1])).join(' L') + (close ? ` L${f1(pts[pts.length - 1][0])} 1000 L${f1(pts[0][0])} 1000Z` : '');
  function snowCaps(pts, depth) {
    let d = ''; for (let i = 1; i < pts.length - 1; i++) { const [x, y] = pts[i], [xl, yl] = pts[i - 1], [xr, yr] = pts[i + 1];
      if (y > yl || y > yr) continue; const h = Math.min(depth, (yl - y) * .9, (yr - y) * .9); if (h < 12) continue;
      const lx = x + (xl - x) * h / (yl - y), rx = x + (xr - x) * h / (yr - y), m1 = x + (lx - x) * .5, m2 = x + (rx - x) * .55;
      d += `M${f1(x)} ${f1(y)} L${f1(rx)} ${f1(y + h)} L${f1(m2)} ${f1(y + h * .72)} L${f1(x + (rx - x) * .2)} ${f1(y + h * .95)} L${f1(m1)} ${f1(y + h * .7)} L${f1(lx)} ${f1(y + h)}Z` }
    return d;
  }
  function firs(x0, x1, base, hMin, hMax, n, R) {
    let d = ''; for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * R(), h = hMin + (hMax - hMin) * R(), w = h * (.34 + R() * .08), b = base + R() * 22;
      for (let k = 0; k < 3; k++) { const ty = b - h + k * h * .24, by = b - h * (.52 - k * .2), ww = w * (.5 + k * .27);
        d += `M${f1(x)} ${f1(ty)} L${f1(x + ww)} ${f1(by)} L${f1(x - ww)} ${f1(by)}Z` }
      d += `M${f1(x - w * .07)} ${f1(b - h * .1)} h${f1(w * .14)} v${f1(h * .12)} h${f1(-w * .14)}Z` }
    return d;
  }
  // ertak qal'asi (asl dizayn): asosiy bino, minoralar, konus tomlar, devorlar
  function castle(cx, base, s, c) {
    const P = [], W = [];
    const tower = (x, w, h, roof) => { P.push(`M${f1(x - w / 2)} ${f1(base)} V${f1(base - h)} H${f1(x + w / 2)} V${f1(base)}Z`);
      P.push(`M${f1(x - w / 2 - w * .12)} ${f1(base - h)} L${f1(x)} ${f1(base - h - roof)} L${f1(x + w / 2 + w * .12)} ${f1(base - h)}Z`);
      P.push(`M${f1(x - .8)} ${f1(base - h - roof - 14 * s)} h1.6 v${f1(14 * s)} h-1.6Z`);
      for (let k = 1; k <= Math.floor(h / (26 * s)); k++) W.push([x, base - h + k * 24 * s - 8 * s, w * .16, 7 * s]) };
    P.push(`M${f1(cx - 120 * s)} ${f1(base)} V${f1(base - 46 * s)} ${Array.from({ length: 12 }, (_, i) => `h${f1(10 * s)} v${i % 2 ? 6 * s : -6 * s}`).join(' ')} H${f1(cx + 120 * s)} V${f1(base)}Z`);
    P.push(`M${f1(cx - 56 * s)} ${f1(base)} V${f1(base - 118 * s)} L${f1(cx - 30 * s)} ${f1(base - 150 * s)} L${f1(cx + 8 * s)} ${f1(base - 150 * s)} L${f1(cx + 40 * s)} ${f1(base - 118 * s)} V${f1(base)}Z`);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) W.push([cx - 34 * s + i * 25 * s, base - 104 * s + j * 26 * s, 6 * s, 10 * s]);
    tower(cx - 6 * s, 30 * s, 190 * s, 70 * s); tower(cx - 78 * s, 24 * s, 120 * s, 48 * s); tower(cx + 62 * s, 26 * s, 140 * s, 54 * s);
    tower(cx + 104 * s, 18 * s, 84 * s, 34 * s); tower(cx - 112 * s, 16 * s, 76 * s, 30 * s); tower(cx + 26 * s, 16 * s, 160 * s, 44 * s);
    const Rw = rnd(3), win = W.filter(() => Rw() < (theme == 'dark' ? .45 : .8)).map(([x, y, w, h]) => `<rect x="${f1(x - w * .4)}" y="${f1(y)}" width="${f1(w * .8)}" height="${f1(h * .85)}" rx="${f1(w * .4)}"/>`).join('');
    const rock = `M${f1(cx - 150 * s)} ${f1(base + 40 * s)} L${f1(cx - 128 * s)} ${f1(base)} H${f1(cx + 132 * s)} L${f1(cx + 160 * s)} ${f1(base + 46 * s)}Z`;
    return `<path d="${P.join('')}${rock}" fill="${c.castle}"/><g fill="${c.win}" fill-opacity="${theme == 'dark' ? .8 : .7}">${win}</g>`;
  }
  function scene(aspect) {
    const c = C[theme], W = Math.round(1000 * Math.min(2.2, Math.max(.45, aspect))), R = rnd(11), port = aspect < .85;
    const mx = port ? W * .9 : W * .9, my = port ? 92 : 150, cx = port ? W * .62 : W * .7, cBase = port ? 640 : 655, cs = port ? .72 : .95;
    let stars = '';
    if (c.stars) { const S = rnd(5); for (let i = 0; i < Math.round(W * .11); i++) { const x = S() * W, y = S() * 560, r = S() < .9 ? .7 + S() * .8 : 1.4 + S(); stars += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill-opacity="${f1(.25 + S() * .6)}"/>` } }
    const far = ridge(W, 620, 300, 120, R, true), mid = ridge(W, 700, 450, 150, R, true), near = ridge(W, 760, 560, 210, R, false);
    const hillL = `M-40 1000 L-40 ${f1(680)} C${f1(W * .12)} 640 ${f1(W * .3)} 700 ${f1(W * .46)} 790 C${f1(W * .5)} 812 ${f1(W * .5)} 830 ${f1(W * .46)} 1000Z`;
    const hillC = `M${f1(cx - 260 * cs)} 800 C${f1(cx - 170 * cs)} ${f1(cBase + 10)} ${f1(cx - 80 * cs)} ${f1(cBase - 6)} ${f1(cx)} ${f1(cBase - 4)} C${f1(cx + 90 * cs)} ${f1(cBase)} ${f1(cx + 190 * cs)} ${f1(cBase + 30)} ${f1(cx + 300 * cs)} 800Z`;
    const lakeY = 800;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 1000" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.sky[0]}"/><stop offset=".55" stop-color="${c.sky[1]}"/><stop offset="1" stop-color="${c.sky[2]}"/></linearGradient>
<radialGradient id="ha"><stop offset="0" stop-color="${c.halo}"/><stop offset="1" stop-color="${c.halo}" stop-opacity="0"/></radialGradient>
<linearGradient id="lk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.lake[0]}" stop-opacity="0"/><stop offset=".18" stop-color="${c.lake[0]}"/><stop offset="1" stop-color="${c.lake[1]}"/></linearGradient>
<radialGradient id="vg" cx=".5" cy=".42" r=".75"><stop offset=".55" stop-color="${c.vig}" stop-opacity="0"/><stop offset="1" stop-color="${c.vig}"/></radialGradient>
<radialGradient id="ms"><stop offset="0" stop-color="${c.mist}"/><stop offset="1" stop-color="${c.mist}" stop-opacity="0"/></radialGradient>
<filter id="b1" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="1.6"/></filter>
<filter id="b2" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="2.6"/></filter>
<filter id="b3" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="4"/></filter>
<filter id="b9" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
</defs>
<rect width="${W}" height="1000" fill="url(#sk)"/>
${stars ? `<g fill="#f2f0ea">${stars}</g>` : ''}
<circle cx="${f1(mx)}" cy="${my}" r="${port ? 160 : 260}" fill="url(#ha)"/>
<g filter="url(#b1)"><circle cx="${f1(mx)}" cy="${my}" r="${port ? 34 : 62}" fill="${c.moon}" fill-opacity="${theme == 'dark' ? (port ? .7 : .9) : (port ? .55 : .75)}"/>${theme == 'dark' ? `<circle cx="${f1(mx - (port ? 9 : 17))}" cy="${my - (port ? 6 : 12)}" r="${port ? 6 : 11}" fill="#000" fill-opacity=".05"/><circle cx="${f1(mx + (port ? 10 : 19))}" cy="${my + (port ? 8 : 15)}" r="${port ? 4 : 8}" fill="#000" fill-opacity=".05"/>` : ''}</g>
<ellipse cx="${f1(W * .28)}" cy="300" rx="${f1(W * .3)}" ry="40" fill="url(#ms)" filter="url(#b9)"/>
<g filter="url(#b3)"><path d="${pathOf(far, 1)}" fill="${c.far}"/><path d="${snowCaps(far, 110)}" fill="${c.farSnow}"/></g>
<ellipse cx="${f1(W * .55)}" cy="610" rx="${f1(W * .6)}" ry="60" fill="url(#ms)" filter="url(#b9)"/>
<g filter="url(#b2)"><path d="${pathOf(mid, 1)}" fill="${c.mid}"/><path d="${snowCaps(mid, 80)}" fill="${c.midSnow}" fill-opacity=".85"/></g>
<g filter="url(#b2)" opacity=".9"><path d="${pathOf(near, 1)}" fill="${c.hill}"/></g>
<g filter="url(#b1)"><path d="${hillC}" fill="${c.hill}"/>${castle(cx, cBase, cs, c)}</g>
${theme == 'dark' ? `<circle cx="${f1(cx)}" cy="${f1(cBase - 70 * cs)}" r="${f1(120 * cs)}" fill="${c.moon}" fill-opacity=".035" filter="url(#b9)"/>` : ''}
<rect x="0" y="${lakeY - 40}" width="${W}" height="${1000 - lakeY + 40}" fill="url(#lk)"/>
<g filter="url(#b3)" opacity=".5">${Array.from({ length: 5 }, (_, i) => `<rect x="${f1(mx - 40 + i * 6 - (i % 2) * 16)}" y="${lakeY + 14 + i * 22}" width="${f1(70 - i * 9)}" height="3" rx="1.5" fill="${c.moon}" fill-opacity="${f1((theme == 'dark' ? .35 : .4) - i * .05)}"/>`).join('')}</g>
<ellipse cx="${f1(W * .5)}" cy="${lakeY - 30}" rx="${f1(W * .7)}" ry="40" fill="url(#ms)" filter="url(#b9)"/>
<g filter="url(#b2)"><path d="${hillL}" fill="${c.fir1}"/><path d="${firs(-30, W * .36, 700, 70, 150, Math.round(W * .03), R)}" fill="${c.fir1}"/>
<path d="${firs(W * .78, W + 30, 760, 60, 130, Math.round(W * .02), R)}" fill="${c.fir1}"/></g>
<g filter="url(#b3)"><path d="M-40 1000 L-40 870 C${f1(W * .2)} 840 ${f1(W * .45)} 900 ${f1(W * .6)} 920 C${f1(W * .8)} 940 ${f1(W)} 880 ${f1(W + 40)} 870 L${f1(W + 40)} 1000Z" fill="${c.fir2}"/>
<path d="${firs(-30, W * .22, 930, 150, 260, Math.round(W * .012), R)}" fill="${c.fir2}"/><path d="${firs(W * .86, W + 30, 930, 140, 240, Math.round(W * .01), R)}" fill="${c.fir2}"/></g>
<rect width="${W}" height="1000" fill="url(#vg)"/>
</svg>`;
  }

  // ---------- DOM ----------
  const host = document.createElement('div'); host.id = 'bgScene'; host.setAttribute('aria-hidden', 'true');
  host.style.cssText = 'position:fixed;inset:0;z-index:-1;pointer-events:none;contain:strict;transform:translateZ(0);background:center/cover no-repeat';
  document.body.prepend(host);
  const cv = document.createElement('canvas'); cv.id = 'fxFront'; cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:25;pointer-events:none;transform:translateZ(0)';
  document.body.appendChild(cv);
  let lastKey = '';
  function paint(force) {
    const a = innerWidth / Math.max(1, innerHeight), bucket = a < .62 ? .5 : a < .85 ? .75 : a < 1.25 ? 1 : a < 1.7 ? 1.5 : a < 2.05 ? 1.85 : 2.2, key = theme + bucket;
    if (key == lastKey && !force) return; lastKey = key;
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.setProperty('--acc', C[theme].acc);
    document.documentElement.style.background = C[theme].sky[1];
    host.style.backgroundImage = `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(scene(bucket))}")`;
  }

  // ---------- zarrachalar (qor) ----------
  const ctx = cv.getContext('2d'), kind = SEAS[SEASON].p; let P = [];
  let LITE = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4 ? .6 : 1;
  function mk() { const z = Math.random(); return { x: Math.random(), y: Math.random(), z, r: .6 + z * 2, s: .00025 + z * .001, w: Math.random() * 6.28, a: Math.random() * 6.28, big: z > .8, ph: Math.random() * 6.28 } }
  function layout() {
    cv.width = innerWidth; cv.height = innerHeight;
    const n = Math.round(Math.min(45, Math.max(18, innerWidth * innerHeight / 32000)) * LITE); while (P.length < n) P.push(mk()); P.length = n;
  }
  function crystal(x, y, r, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); for (let k = 0; k < 6; k++) { ctx.rotate(Math.PI / 3); ctx.moveTo(0, 0); ctx.lineTo(0, r); ctx.moveTo(0, r * .5); ctx.lineTo(r * .28, r * .72); ctx.moveTo(0, r * .5); ctx.lineTo(-r * .28, r * .72) } ctx.stroke(); ctx.restore() }
  function leaf(x, y, r, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); ctx.moveTo(0, -r); ctx.quadraticCurveTo(r * .9, 0, 0, r); ctx.quadraticCurveTo(-r * .9, 0, 0, -r); ctx.fill(); ctx.restore() }
  // sekin qurilmada zarrachalar kamayadi, juda sekinida o'chadi
  const FR = []; let judged = false;
  function judge(ms) { if (judged) return; FR.push(ms); if (FR.length < 90) return; judged = true;
    const avg = FR.slice(10).reduce((a, b) => a + b, 0) / (FR.length - 10);
    if (avg > 70) { fx = false; put('mz_fx', '0'); ctx.clearRect(0, 0, cv.width, cv.height) } else if (avg > 45) { LITE = Math.min(LITE, .5); layout() } }
  let t = 0, last = 0, drawn = 0, cleared = false, scrolling = 0;
  addEventListener('scroll', () => { scrolling = performance.now() }, { passive: true });
  function tick(ts) {
    requestAnimationFrame(tick);
    if (!fx || document.hidden || document.body.classList.contains('focus')) { if (!cleared) { ctx.clearRect(0, 0, cv.width, cv.height); cleared = true } last = 0; return }
    // ~30 kadr/s; sahifa aylantirilayotganda ~20 kadr/s — scroll silliq bo'lishi uchun
    if (last && ts - drawn < (ts - scrolling < 200 ? 48 : 31)) return;
    const dt = Math.min(3, last ? (ts - last) / 16.67 : 1); if (last) judge(ts - last); last = ts; drawn = ts; cleared = false;
    const W = cv.width, H = cv.height; ctx.clearRect(0, 0, W, H);
    t += .0025 * dt; const col = SEAS[SEASON][theme], wind = Math.sin(t) * .00022, dk = theme == 'dark';
    for (const f of P) {
      if (kind == 'glow') {
        f.w += .006 * dt; f.x += Math.sin(f.w + f.ph) * .00025 * dt; f.y -= f.s * .16 * dt; if (f.y < -.03) { f.y = 1.03; f.x = Math.random() }
        ctx.fillStyle = `rgba(${col},${(dk ? .2 + .45 * Math.abs(Math.sin(t * 6 + f.ph)) : .3 + f.z * .3).toFixed(2)})`; ctx.beginPath(); ctx.arc(f.x * W, f.y * H, 1 + f.z * 1.3, 0, 6.28); ctx.fill(); continue;
      }
      f.y += f.s * (kind == 'snow' ? .55 : .45) * dt; f.w += (.006 + f.z * .006) * dt; f.a += (kind == 'snow' ? .002 + f.z * .003 : .012 + f.z * .012) * dt;
      f.x += (wind * (.4 + f.z) + Math.sin(f.w) * (kind == 'snow' ? .00022 : .0005)) * dt;
      if (f.y > 1.03) { f.y = -.04; f.x = Math.random() } if (f.x > 1.03) f.x = -.03; if (f.x < -.03) f.x = 1.03;
      const x = f.x * W, y = f.y * H; ctx.strokeStyle = ctx.fillStyle = `rgba(${col},${(dk ? .3 + f.z * .45 : .28 + f.z * .4).toFixed(2)})`; ctx.lineWidth = .7 + f.z * .6;
      if (kind == 'snow') { if (f.big) crystal(x, y, 3.2 + f.z * 3.4, f.a); else { ctx.beginPath(); ctx.arc(x, y, f.r, 0, 6.28); ctx.fill() } }
      else if (kind == 'petal') { ctx.save(); ctx.translate(x, y); ctx.rotate(f.a); ctx.scale(1, .55 + .45 * Math.sin(f.a * 1.7)); ctx.beginPath(); ctx.ellipse(0, 0, 2.4 + f.z * 3, 1.5 + f.z * 1.6, 0, 0, 6.28); ctx.fill(); ctx.restore() }
      else leaf(x, y, 3 + f.z * 4, f.a);
    }
  }
  let rT = null; addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(() => { layout(); paint() }, 200) });
  paint(true); layout(); requestAnimationFrame(tick);

  window.BG = {
    get theme() { return theme }, get fx() { return fx }, season: SEASON, icon: SEAS[SEASON].icon,
    toggleTheme() { theme = theme == 'dark' ? 'light' : 'dark'; put('mz_theme', theme); paint(true) },
    toggleFx() { fx = !fx; put('mz_fx', fx ? '1' : '0') }
  };
})();
