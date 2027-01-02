// diePerspektive — Telegram bot serveri. Supabase'da "quick-endpoint" nomi bilan joylashgan (webhook shu manzilda).
// Vazifalari:
//   • /start — salomlashuv va "Ochish" tugmasi; /start link_<kod> — sayt akkauntini shu Telegram'ga ulash;
//   • /parol — parolni tiklash: login so'raydi. Telegram shu akkauntga ulangan bo'lsa kod darhol keladi,
//     aks holda adminlarga "Tasdiqlash / Rad etish" tugmali so'rov boradi;
//   • /stop — bildirishnomalarni o'chirish, /on — yoqish, /help — yordam;
//   • /obunachilarim — faqat Bosh admin: botdagi hamma odam va kim akkauntga ulangani (subs.ts);
//   • ichki chaqiruvlar (x-notify-secret): "flush" — navbatdagi bildirishnomalarni yuborish,
//     "remind" — kunlik eslatma (20:00), "word" — kun so'zi (08:00, audio bilan), "setup" — buyruqlar ro'yxati va webhook sozlamasi,
//     "menu" — Bosh adminning buyruqlar menyusi.
// Maxfiy sozlamalar (Edge Functions → Secrets): TG_BOT_TOKEN, TG_WEBHOOK_SECRET.
// Ichki chaqiruv kaliti Vault'da (notify_secret) turadi, bot uni bazadan tekshiradi (tg_notify_ok).
// SUPABASE_URL va SUPABASE_SERVICE_ROLE_KEY ni Supabase o'zi beradi. Tokenlarni hech qachon kodga yozmang.

const TOKEN = Deno.env.get('TG_BOT_TOKEN') ?? '';
const SECRET = Deno.env.get('TG_WEBHOOK_SECRET') ?? '';
const SB_URL = Deno.env.get('SUPABASE_URL') ?? '';
const SB_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
const SITE = Deno.env.get('SITE_URL') ?? 'https://bektrd.github.io/menschen/';
const TG_API = Deno.env.get('TG_API') ?? 'https://api.telegram.org';
const REST = Deno.env.get('SB_REST') ?? `${SB_URL}/rest/v1`;

import { TX, type L } from './texts.ts';
import { subsText } from './subs.ts';
const lang = (c?: string | null): L => (c?.startsWith('ru') ? 'ru' : c?.startsWith('en') ? 'en' : 'uz');
const esc = (s: unknown) => String(s ?? '').replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]!));
const fill = (s: string, o: Record<string, unknown>) => s.replace(/\{(\w+)\}/g, (_, k) => esc(o[k]));
const go = (path: string) => `${SITE}?go=${encodeURIComponent(path)}`;   // Mini App ichida kerakli sahifani ochish

const tx = (k: string, l: L, o: Record<string, unknown> = {}) => fill(TX[k][l] ?? TX[k].uz, o);
// /start salomlashuvi va tugmasi hamma uchun ingliz tilida (Bekzodning qarori)
const txw = (k: string, o: Record<string, unknown> = {}) => fill(TX[k].en, o);

async function tg(method: string, body: unknown) {
  const r = await fetch(`${TG_API}/bot${TOKEN}/${method}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) console.error(method, r.status, JSON.stringify(j));
  return { ok: r.ok, status: r.status, j };
}
const send = (chat: number, text: string, kb?: unknown[][]) =>
  tg('sendMessage', { chat_id: chat, text, parse_mode: 'HTML', disable_web_page_preview: true, ...(kb ? { reply_markup: { inline_keyboard: kb } } : {}) });

const H = { apikey: SB_KEY, authorization: `Bearer ${SB_KEY}`, 'content-type': 'application/json' };
async function rpc(fn: string, args: Record<string, unknown> = {}) {
  const r = await fetch(`${REST}/rpc/${fn}`, { method: 'POST', headers: H, body: JSON.stringify(args) });
  if (!r.ok) { console.error('rpc', fn, r.status, await r.text()); return null }
  const txt = await r.text(); return txt ? JSON.parse(txt) : null;
}
async function save(u: { id: number; username?: string; first_name?: string; language_code?: string }, extra: Record<string, unknown>) {
  const r = await fetch(`${REST}/tg_users?on_conflict=tg_id`, {
    method: 'POST', headers: { ...H, prefer: 'resolution=merge-duplicates,return=minimal' },
    body: JSON.stringify({ tg_id: u.id, ...(u.first_name === undefined ? {} : { username: (u.username ?? '').slice(0, 64), first_name: u.first_name.slice(0, 64) }), updated_at: new Date().toISOString(), ...extra }),   // faqat id ma'lum bo'lsa (403), ism va username'ga tegilmaydi
  });
  if (!r.ok) console.error('save', r.status, await r.text());
}
async function getUser(id: number) {
  const r = await fetch(`${REST}/tg_users?tg_id=eq.${id}&select=state,lang,notify,user_id`, { headers: H });
  return r.ok ? ((await r.json())[0] ?? null) : null;
}
const openBtn = (l: L, path?: string) => [[{ text: TX.open[l], web_app: { url: path ? go(path) : SITE } }]];

async function pwStart(chat: number, l: L, id: number) { await rpc('tg_state', { p_tg: id, p_state: 'parol' }); await send(chat, tx('pwAsk', l)) }

async function pwLogin(chat: number, l: L, from: any, text: string) {
  await rpc('tg_state', { p_tg: from.id, p_state: null });
  const login = text.trim().replace(/^@/, '').toLowerCase().slice(0, 30);
  const r = await rpc('tg_pw_request', { p_tg: from.id, p_login: login });
  if (!r) return send(chat, tx('unknown', l));
  if (r.status === 'rate') return send(chat, tx('pwRate', l));
  if (r.status === 'notfound') return send(chat, tx('pwNotFound', l, { u: login }));
  if (r.status === 'auto') return sendCode(chat, l, r.username, r.code);
  // admin tasdiqlashi kerak
  const admins: number[] = (r.admins ?? []).filter((x: number) => x !== from.id);
  if (!admins.length) return send(chat, tx('pwNoAdmin', l));
  const who = `${from.username ? '@' + from.username : from.first_name ?? ''} (id ${from.id})`;
  for (const a of admins) {
    const au = await getUser(a), al = lang(au?.lang);
    const lk = r.linked ? ` (${al === 'ru' ? 'аккаунт привязан к' : al === 'en' ? 'the account is linked to' : 'akkaunt ulangan:'} @${r.linked})` : '';
    await send(a, fill(TX.aReq[al], { u: r.username, who, linked: lk }),
      [[{ text: TX.aOk[al], callback_data: `pw:ok:${r.id}` }, { text: TX.aNo[al], callback_data: `pw:no:${r.id}` }]]);
  }
  return send(chat, tx('pwSent', l));
}
async function sendCode(chat: number, l: L, u: string, code: string) {
  return send(chat, tx('pwCode', l, { u, c: code }), [[{ text: TX.pwPage[l], url: `${SITE}#/reset/${encodeURIComponent(u)}` }]]);
}

async function onCallback(q: any) {
  const m = /^pw:(ok|no):(\d+)$/.exec(q.data ?? '');
  if (!m) return tg('answerCallbackQuery', { callback_query_id: q.id });
  const r = await rpc('tg_pw_decide', { p_id: +m[2], p_admin_tg: q.from.id, p_ok: m[1] === 'ok' });
  const al = lang((await getUser(q.from.id))?.lang ?? q.from.language_code);
  if (!r || r.status === 'not_admin') return tg('answerCallbackQuery', { callback_query_id: q.id, text: '⛔', show_alert: true });
  let note = '';
  if (r.status === 'approved') {
    const ul = lang((await getUser(r.tg_id))?.lang);
    await sendCode(r.tg_id, ul, r.username, r.code); note = '✅ ' + (al === 'ru' ? 'Код отправлен' : al === 'en' ? 'Code sent' : 'Kod yuborildi');
  } else if (r.status === 'rejected') {
    const ul = lang((await getUser(r.tg_id))?.lang);
    await send(r.tg_id, tx('pwRejected', ul, { u: r.username })); note = '❌ ' + (al === 'ru' ? 'Отклонено' : al === 'en' ? 'Declined' : 'Rad etildi');
  } else note = 'ℹ️ ' + (r.was ?? 'done');
  await tg('answerCallbackQuery', { callback_query_id: q.id, text: note });
  if (q.message) await tg('editMessageReplyMarkup', { chat_id: q.message.chat.id, message_id: q.message.message_id, reply_markup: { inline_keyboard: [[{ text: note, callback_data: 'x' }]] } });
}

async function onMessage(m: any) {
  const from = m.from, chat = m.chat.id, text: string = m.text ?? '';
  const u = await getUser(from.id);
  const l = lang(u?.lang ?? from.language_code);
  await save(from, { allowed: true, blocked: false, ...(u?.lang ? {} : { lang: lang(from.language_code) }) });
  const cmd = /^\/(\w+)(?:@\w+)?(?:\s+(.+))?$/.exec(text.trim());
  if (cmd) {
    const c = cmd[1].toLowerCase(), arg = (cmd[2] ?? '').trim();
    if (c === 'start') {
      if (arg.startsWith('link_')) {
        const name = await rpc('tg_link_consume', { p_code: arg.slice(5), p_tg: from.id, p_username: from.username ?? '', p_first: from.first_name ?? '', p_lang: l });
        return name ? send(chat, tx('linked', l, { u: name }), openBtn(l)) : send(chat, tx('linkBad', l));
      }
      if (arg === 'parol') return pwStart(chat, l, from.id);
      await rpc('tg_state', { p_tg: from.id, p_state: null });
      return send(chat, txw('welcome', { name: from.first_name ?? '' }), openBtn('en'));
    }
    if (c === 'parol' || c === 'password' || c === 'pass') return pwStart(chat, l, from.id);
    if (c === 'stop') { await rpc('tg_set_notify_bot', { p_tg: from.id, p_on: false }); return send(chat, tx('stop', l)) }
    if (c === 'on') { await rpc('tg_set_notify_bot', { p_tg: from.id, p_on: true }); return send(chat, tx('on', l)) }
    if (c === 'help') return send(chat, tx('help', l), openBtn(l));
    if (c === 'obunachilarim' || c === 'obunachilar') {   // Bosh admin bo'lmasa baza null qaytaradi: begona odamga buyruq yo'qdek ko'rinadi
      const d = await rpc('tg_subs', { p_tg: from.id }); if (!d) return send(chat, tx('unknown', l), openBtn(l));
      const xs = subsText(d);
      for (let i = 0; i < xs.length; i++) await send(chat, xs[i], i === xs.length - 1 ? [[{ text: '👥 Saytda ochish', web_app: { url: go('admin/tg') } }]] : undefined);
      return;
    }
    return send(chat, tx('unknown', l));
  }
  if (u?.state === 'parol' && text.trim()) return pwLogin(chat, l, from, text);
  return send(chat, tx('unknown', l), openBtn(l));
}

// ---- ichki vazifalar ----
async function flush() {
  for (let round = 0; round < 4; round++) {
    const xs: any[] = (await rpc('tg_outbox_take', { p_max: 25 })) ?? [];
    if (!xs.length) return;
    for (const x of xs) {
      const l = lang(x.lang), d = x.data ?? {};
      let kb: unknown[][] | undefined;
      if (x.kind === 'msg') kb = [[{ text: TX.bOpenChat[l], web_app: { url: go('msg/u/' + d.from) } }]];
      else if (x.kind === 'support') kb = [[{ text: TX.bOpenChat[l], web_app: { url: go('msg/a/' + d.from) } }]];
      else if (x.kind === 'support_reply') kb = [[{ text: TX.bOpenChat[l], web_app: { url: go('msg/s') } }]];
      else if (x.kind === 'friend_req' || x.kind === 'friend_ok') kb = [[{ text: TX.bFriends[l], web_app: { url: go('friends') } }]];
      else if (x.kind === 'invite') kb = [[{ text: TX.bJoin[l], web_app: { url: go('live/' + d.code) } }]];
      else if (x.kind === 'report') { kb = [[{ text: TX.bReports[l], web_app: { url: go('admin/reports') } }]]; d.note = d.note || '—'; d.q = String(d.q ?? d.item ?? '').slice(0, 300) }
      else if (d.go) kb = [[{ text: (TX[x.kind + 'Btn'] ?? TX.open)[l], web_app: { url: go(String(d.go)) } }]];   // umumiy: data.go — ochiladigan sahifa
      if (!TX[x.kind]) continue;
      const r = await send(x.tg_id, tx(x.kind, l, d), kb);
      if (r.status === 403) await save({ id: x.tg_id }, { blocked: true });
    }
  }
}
async function remind() {
  const xs: any[] = (await rpc('tg_remind_targets')) ?? [];
  for (const x of xs) {
    const l = lang(x.lang), s = x.streak > 0 ? tx('remindStreak', l, { n: x.streak }) : '';
    const r = await send(x.tg_id, TX.remind[l].replace('{s}', s), [[{ text: TX.bPractice[l], web_app: { url: SITE } }], [{ text: TX.bWort[l], web_app: { url: go('wort') } }]]);
    if (r.status === 403) await save({ id: x.tg_id }, { blocked: true });
    await new Promise((ok) => setTimeout(ok, 40));   // Telegram cheklovi: sekundiga ~30 xabar
  }
  return xs.length;
}
// ---- haftalik hisobot (yakshanba 19:00) ----
async function weekly() {
  const xs: any[] = (await rpc('tg_weekly_targets')) ?? [];
  let sent = 0;
  for (const x of xs) {
    const l = lang(x.lang), acc = x.q ? ` · ${Math.round(100 * x.c / x.q)}%` : '';
    const diff = x.prev_pts > 0 ? (x.pts >= x.prev_pts ? (x.pts > x.prev_pts ? tx('wUp', l, { n: x.pts - x.prev_pts }) : '') : tx('wDown', l, { n: x.prev_pts })) : '';
    const tip = !x.tests ? TX.wTipZero[l] : x.days >= 4 ? TX.wTipGood[l] : TX.wTipMore[l];
    const tpl = TX.weekly[l].replace('{acc}', acc).replace('{diff}', diff)
      .replace('{time}', x.seconds >= 60 ? tx('wTime', l, { m: Math.round(x.seconds / 60) }) : '')
      .replace('{streak}', x.streak > 1 ? tx('wStreak', l, { n: x.streak }) : '')
      .replace('{rank}', x.rk ? tx('wRank', l, { r: x.rk, t: x.total }) : '')
      .replace('{tip}', tip);   // tayyor bo'laklarda {..} qolmaydi, keyin fill() faqat qolgan qiymatlarni qo'yadi
    const txt = x.tests ? fill(tpl, { u: x.username, tests: x.tests, c: x.c, q: x.q, pts: x.pts, days: x.days }) : fill(TX.weeklyZero[l], { u: x.username }) + '\n\n' + esc(tip);
    const r = await send(x.tg_id, txt, [[{ text: TX.bReview[l], web_app: { url: go('review') } }, { text: TX.bPractice[l], web_app: { url: SITE } }]]);
    if (r.status === 403) await save({ id: x.tg_id }, { blocked: true }); else if (r.ok) sent++;
    await new Promise((ok) => setTimeout(ok, 40));
  }
  return sent;
}
// ---- kun so'zi ----
// Saytdagi app.js bilan bir xil hisob (dayWord, dayHead, dayExample) — birini o'zgartirsangiz, ikkinchisini ham o'zgartiring.
type W = { id: number; u: number; de: string; uz: string; ru: string; en: string; e?: string };
type S = { u: number; de: string; uz: string; ru: string; en: string };
const tashDate = () => new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 10);
function dayWord(date: string, V: W[]) {
  const pool = V.filter((w) => w.de.length <= 32 && w.de.replace(/\(.*?\)/g, '').trim().length >= 4 && !/\.\.\.|…/.test(w.de));
  let h = 2166136261; for (const c of date) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0 }
  return pool[h % pool.length];
}
function dayHead(w: W) {
  const m = w.de.match(/^(?:der|die|das) ([A-ZÄÖÜ][\wäöüß-]*)/);
  if (m) return { re: new RegExp('(^|[^\\p{L}])' + m[1] + (m[1].length >= 4 ? '(?:e|en|n|s|er|es|ern)?' : '') + '(?![\\p{L}])', 'u') };
  const x = w.de.split(/ \/ |,/)[0].replace(/\(.*?\)/g, '').trim().split(' ').pop();
  return x && x.length > 2 ? { re: new RegExp('(^|[^\\p{L}])' + x + '(?![\\p{L}])', 'iu') } : null;
}
function dayExample(w: W, xs: S[]) {
  const h = dayHead(w); if (!h) return null;
  const f = xs.filter((s) => h.re.test(s.de)); return f.find((s) => s.u == w.u) || f[0] || null;
}
async function loadJs(file: string, name: string) {   // saytdagi vocab.js / saetze.js dan JSON qismini o'qish
  const txt = await (await fetch(SITE + file + '?t=' + Date.now())).text();
  const i = txt.indexOf(name), a = txt.indexOf(name.endsWith('VOCAB') ? '[' : '{', i), b = txt.lastIndexOf(name.endsWith('VOCAB') ? ']' : '}');
  return JSON.parse(txt.slice(a, b + 1));
}
// «Yashirin so'z» (wort.js): saytdagi wortlist.js dan bugungi raqam va kechagi javob. Hisob wort.js dagi wtNo/wtWord bilan bir xil
async function wortDay(V: W[]) {
  try {
    const txt = await (await fetch(SITE + 'wortlist.js?t=' + Date.now())).text(), i = txt.indexOf('window.WORTE'), ids: number[] = JSON.parse(txt.slice(txt.indexOf('[', i), txt.lastIndexOf(']') + 1));
    const n = Math.round((Date.parse(tashDate() + 'T00:00:00Z') - Date.parse('2027-01-02T00:00:00Z')) / 864e5); if (n < 0 || !ids.length) return null;
    return { n: n + 1, old: n ? V.find((w) => w.id === ids[(n - 1) % ids.length]) ?? null : null };
  } catch { return null }   // o'yin qismi chiqmasa ham, kun so'zi boraveradi
}
async function word() {
  const xs: any[] = (await rpc('tg_word_targets')) ?? [];
  if (!xs.length) return 0;
  const V: W[] = await loadJs('vocab.js', 'window.VOCAB');
  const src = await loadJs('saetze.js', 'window.SAETZE'), SS: S[] = [];
  for (const lv of Object.keys(src)) for (const u of Object.keys(src[lv])) for (const line of src[lv][u]) {
    const [de0, , uz, ru, en] = String(line).split('¦').map((x) => x.trim());
    SS.push({ u: +u, de: de0.replace(/\s*\{[^}]*\}/, '').replace(/\[|\]/g, ''), uz, ru, en });
  }
  const w = dayWord(tashDate(), V), ex = dayExample(w, SS), wd = await wortDay(V);
  let fileId: string | null = null, sent = 0;
  for (const x of xs) {
    const l = lang(x.lang);
    let cap = tx('word', l, { e: w.e ? w.e + ' ' : '', de: w.de, tr: w[l] || w.uz });
    if (ex) cap += tx('wordEx', l, { de: ex.de, tr: ex[l] || ex.uz });
    if (wd) cap += tx('wortNew', l, { n: wd.n }) + (wd.old ? tx('wortOld', l, { de: wd.old.de, tr: wd.old[l] || wd.old.uz }) : '');
    const kb = { inline_keyboard: [...(wd ? [[{ text: TX.bWort[l], web_app: { url: go('wort') } }]] : []), [{ text: TX.bWords[l], web_app: { url: go('words/' + ((w as any).b || 'a1.1')) } }]] };
    let r = await tg('sendAudio', { chat_id: x.tg_id, audio: fileId ?? `${SITE}audio/w/${w.id}.mp3`, title: w.de.split(/,| \/ /)[0], performer: 'diePerspektive', caption: cap, parse_mode: 'HTML', reply_markup: kb });
    if (r.ok && !fileId) fileId = r.j?.result?.audio?.file_id ?? null;
    if (!r.ok && r.status !== 403) r = await tg('sendMessage', { chat_id: x.tg_id, text: cap, parse_mode: 'HTML', reply_markup: kb });
    if (r.status === 403) await save({ id: x.tg_id }, { blocked: true });
    else if (r.ok) sent++;
    await new Promise((ok) => setTimeout(ok, 40));
  }
  return sent;
}
const CMDS: Record<L, { command: string; description: string }[]> = {
  uz: [{ command: 'start', description: 'Boshlash va saytni ochish' }, { command: 'parol', description: 'Parolni tiklash' }, { command: 'stop', description: "Bildirishnomalarni o'chirish" }, { command: 'on', description: 'Bildirishnomalarni yoqish' }, { command: 'help', description: 'Yordam' }],
  ru: [{ command: 'start', description: 'Начать и открыть сайт' }, { command: 'parol', description: 'Восстановить пароль' }, { command: 'stop', description: 'Выключить уведомления' }, { command: 'on', description: 'Включить уведомления' }, { command: 'help', description: 'Помощь' }],
  en: [{ command: 'start', description: 'Start and open the site' }, { command: 'parol', description: 'Reset password' }, { command: 'stop', description: 'Turn notifications off' }, { command: 'on', description: 'Turn notifications on' }, { command: 'help', description: 'Help' }],
};
// Bosh adminning menyusida bitta ortiqcha buyruq turadi, boshqalarga ko'rinmaydi
async function menu() {
  const ids: number[] = (await rpc('tg_owner_chats')) ?? [];
  for (const id of ids) await tg('setMyCommands', { commands: [{ command: 'obunachilarim', description: 'Obunachilar: kim ulangan, kim ulanmagan' }, ...CMDS.uz], scope: { type: 'chat', chat_id: id } });
  return { admins: ids.length };
}
async function setup() {
  await tg('setMyCommands', { commands: CMDS.uz });
  await tg('setMyCommands', { commands: CMDS.ru, language_code: 'ru' });
  await tg('setMyCommands', { commands: CMDS.en, language_code: 'en' });
  await menu();
  const info = await tg('getWebhookInfo', {});
  const url = info.j?.result?.url;
  if (url) await tg('setWebhook', { url, secret_token: SECRET, allowed_updates: ['message', 'callback_query', 'my_chat_member'] });
  return { url };
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') return new Response('forbidden', { status: 403 });
  // 1) ichki chaqiruv (baza triggeri / jadval)
  const ns = req.headers.get('x-notify-secret');
  if (ns !== null) {
    if (ns.length < 32 || (await rpc('tg_notify_ok', { p_s: ns })) !== true) return new Response('forbidden', { status: 403 });
    const b = await req.json().catch(() => ({}));
    try {
      if (b.task === 'flush') await flush();
      else if (b.task === 'remind') return Response.json({ sent: await remind() });
      else if (b.task === 'word') return Response.json({ sent: await word() });
      else if (b.task === 'weekly') return Response.json({ sent: await weekly() });
      else if (b.task === 'setup') return Response.json(await setup());
      else if (b.task === 'menu') return Response.json(await menu());
    } catch (e) { console.error(e) }
    return new Response('ok');
  }
  // 2) Telegram webhook (maxfiy kalit bilan)
  if (!SECRET || req.headers.get('x-telegram-bot-api-secret-token') !== SECRET) return new Response('forbidden', { status: 403 });
  let up: any; try { up = await req.json() } catch { return new Response('ok') }
  try {
    const m = up.message, cm = up.my_chat_member, cq = up.callback_query;
    if (m?.chat?.type === 'private' && m.from && !m.from.is_bot) await onMessage(m);
    if (cq?.from) await onCallback(cq);
    if (cm?.chat?.type === 'private' && cm.from) {
      const st = cm.new_chat_member?.status;
      if (st === 'kicked') await save(cm.from, { blocked: true });
      else if (st === 'member') await save(cm.from, { blocked: false, allowed: true });
    }
  } catch (e) { console.error(e) }
  return new Response('ok');   // Telegram qayta yubormasligi uchun doim 200
});
