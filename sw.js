/* diePerspektive service worker.
   • HTML (sahifa)              — avval tarmoq, internet bo'lmasa keshdagi nusxa;
   • ?v= li skriptlar, CDN (@versiya) — kesh, chunki manzil versiya bilan o'zgaradi;
   • audio/ (mp3)               — kesh (bir marta yuklanadi, keyin internetsiz ham eshitiladi);
   • assets/ph (fotosuratlar) va assets/f (shriftlar) — kesh: bir marta yuklanadi (o'zgarsa VER ni oshiring);
   • boshqa fayllar (rasmlar)   — keshdan darhol, orqada yangilanadi.
   Supabase, Telegram, tarjimon va boshqa tashqi so'rovlarga tegilmaydi. SW o'zgarsa, VER ni oshiring. */
const VER = 'mz-20270102i', CORE = 'core-' + VER, AUD = 'mz-audio', AUD_MAX = 1500;
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CORE).then(c => c.addAll(['./', 'manifest.json', 'assets/icon-192.png'])).catch(() => { }).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k != CORE && k != AUD).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
async function trim() {
  const c = await caches.open(AUD), ks = await c.keys();
  for (let i = 0; i < ks.length - AUD_MAX; i++) await c.delete(ks[i]);
}
// GitHub Pages ba'zan (yangilanish paytida) bir lahza 5xx qaytaradi: yarim soniyadan keyin yana bir marta so'raladi
async function net(req) {
  const r = await fetch(req); if (r.status < 500) return r;
  await new Promise(s => setTimeout(s, 500)); return fetch(req);
}
async function cacheFirst(req, name) {
  const c = await caches.open(name), hit = await c.match(req);
  if (hit) return hit;
  const r = await net(req);
  if (r.ok && r.status == 200) { c.put(req, r.clone()); if (name == AUD) trim() }
  return r;
}
// <audio> ko'pincha "Range: bytes=0-" bilan so'raydi: fayl to'liq keshlanadi, javob esa so'ralgan qism (206) bilan beriladi
async function audio(req, u) {
  const key = u.origin + u.pathname, c = await caches.open(AUD);
  let r = await c.match(key);
  if (!r) {
    r = await fetch(key);
    if (!r.ok || r.status != 200) return r;
    await c.put(key, r.clone()); trim();
  }
  const rg = /^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range') || '');
  if (!rg) return r;
  const buf = await r.arrayBuffer(), n = buf.byteLength, a = +rg[1], b = rg[2] ? Math.min(+rg[2], n - 1) : n - 1;
  if (a >= n) return new Response(null, { status: 416, headers: { 'content-range': `bytes */${n}` } });
  return new Response(buf.slice(a, b + 1), { status: 206, headers: { 'content-type': r.headers.get('content-type') || 'audio/mpeg', 'content-range': `bytes ${a}-${b}/${n}`, 'content-length': String(b - a + 1), 'accept-ranges': 'bytes' } });
}
async function networkFirst(req) {
  const c = await caches.open(CORE);
  try {
    const r = await net(req); if (r.status >= 500) return (await c.match('./')) || r;
    if (r.ok && /text\/html/.test(r.headers.get('content-type') || '')) c.put('./', r.clone());
    return r;
  } catch (e) { return (await c.match('./')) || Response.error() }
}
async function swr(req, ev) {
  const c = await caches.open(CORE), hit = await c.match(req);
  const net = fetch(req).then(r => { if (r.ok && r.status == 200) c.put(req, r.clone()); return r }).catch(() => hit);
  if (hit) { ev.waitUntil(net); return hit }
  return net;
}
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method != 'GET') return;
  const u = new URL(req.url);
  if (u.origin != location.origin) {
    // faqat aniq versiyali CDN fayllari (masalan supabase-js@2.x) keshlanadi
    if (/^https:\/\/(cdn\.jsdelivr\.net|unpkg\.com)\//.test(req.url) && /@\d/.test(u.pathname)) e.respondWith(cacheFirst(req, CORE));
    return;
  }
  if (/\.(apk|bin)$/.test(u.pathname)) return;   // ilova fayli va mock audiosi (mock.js o'zi yuklaydi va saqlaydi): bu yerda tegilmaydi
  if (u.pathname.includes('/audio/')) return e.respondWith(audio(req, u));
  if (req.mode == 'navigate') return e.respondWith(networkFirst(req));
  if (u.searchParams.has('v') || /\/assets\/(ph|f)\//.test(u.pathname)) return e.respondWith(cacheFirst(req, CORE));
  if (/\.(png|jpe?g|webp|svg|ico|json)$/.test(u.pathname)) return e.respondWith(swr(req, e));
});
