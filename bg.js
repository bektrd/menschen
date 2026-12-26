// diePerspektive — mavzu (kun/tun) va fasl zarrachalari (qishda qor).
// Fon tekis rang: uni style.css dagi --page / --page2 beradi. Bu yerda faqat data-theme almashadi va qor canvasi yuradi.
// TEZLIK: ~30 kadr/s, kam zarracha, sekin qurilmada o'zi kamayadi. Sinab ko'rish: ?season=spring | summer | autumn | winter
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

  const SEAS = {
    winter: { icon: '❄️', p: 'snow', dark: '226,234,246', light: '146,163,184' },
    spring: { icon: '🌸', p: 'petal', dark: '240,160,190', light: '226,120,150' },
    summer: { icon: '✨', p: 'glow', dark: '255,214,120', light: '230,170,80' },
    autumn: { icon: '🍂', p: 'leaf', dark: '214,140,80', light: '196,112,50' }
  };

  const cv = document.createElement('canvas'); cv.id = 'fxFront'; cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:25;pointer-events:none;transform:translateZ(0)';
  document.body.appendChild(cv);
  const BAR = { dark: '#18212d', light: '#ffffff' };   // brauzer va Telegram yuqori paneli rangi (nav bilan bir xil)
  function paint() {
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', BAR[theme]);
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
  let rT = null; addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(layout, 200) });
  paint(); layout(); requestAnimationFrame(tick);

  window.BG = {
    get theme() { return theme }, get fx() { return fx }, season: SEASON, icon: SEAS[SEASON].icon, bar: () => BAR[theme],
    toggleTheme() { theme = theme == 'dark' ? 'light' : 'dark'; put('mz_theme', theme); paint() },
    toggleFx() { fx = !fx; put('mz_fx', fx ? '1' : '0') }
  };
})();
