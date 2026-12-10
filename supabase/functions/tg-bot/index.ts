// diePerspektive — Telegram bot serveri (Supabase Edge Function "tg-bot").
// Telegram har bir yangi xabarni shu manzilga yuboradi (webhook). Funksiya:
//   • /start bosgan (yoki botga yozgan) har bir odamni tg_users ro'yxatiga yozadi;
//   • /start ga salomlashuv xabari va "Ochish" tugmasini yuboradi;
//   • botni bloklagan / blokdan chiqargan odamni belgilaydi.
// Maxfiy sozlamalar (Supabase → Edge Functions → Secrets): TG_BOT_TOKEN, TG_WEBHOOK_SECRET.
// SUPABASE_URL va SUPABASE_SERVICE_ROLE_KEY ni Supabase o'zi beradi. Bot tokenni hech qachon kodga yozmang.

const TOKEN = Deno.env.get('TG_BOT_TOKEN') ?? '';
const SECRET = Deno.env.get('TG_WEBHOOK_SECRET') ?? '';
const SB_URL = Deno.env.get('SUPABASE_URL') ?? '';
const SB_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
const SITE = Deno.env.get('SITE_URL') ?? 'https://bektrd.github.io/menschen/';
const TG_API = Deno.env.get('TG_API') ?? 'https://api.telegram.org';   // sinov uchun almashtirsa bo'ladi
const REST = Deno.env.get('SB_REST') ?? `${SB_URL}/rest/v1`;

const WELCOME: Record<string, string> = {
  uz: `👋 Salom, <b>{name}</b>!\n\n<b>diePerspektive</b> — nemis tilini o'rganish uchun: lug'at, grammatika, o'qish matnlari va do'stlar bilan Arena bellashuvi.\n\nBoshlash uchun pastdagi tugmani bosing 👇`,
  ru: `👋 Привет, <b>{name}</b>!\n\n<b>diePerspektive</b> — для изучения немецкого: слова, грамматика, тексты для чтения и битвы с друзьями в Arena.\n\nНажмите кнопку ниже, чтобы начать 👇`,
  en: `👋 Hi, <b>{name}</b>!\n\n<b>diePerspektive</b> helps you learn German: vocabulary, grammar, reading texts and Arena battles with friends.\n\nTap the button below to start 👇`,
};
const BTN: Record<string, string> = { uz: '🚀 Ochish', ru: '🚀 Открыть', en: '🚀 Open' };
const lang = (c?: string) => (c?.startsWith('ru') ? 'ru' : c?.startsWith('en') ? 'en' : 'uz');
const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]!));

async function tg(method: string, body: unknown) {
  const r = await fetch(`${TG_API}/bot${TOKEN}/${method}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  if (!r.ok) console.error(method, r.status, await r.text());
}

// tg_users ga yozish (bor bo'lsa yangilash). user_id (sayt akkaunti) bu yerda o'zgarmaydi.
async function save(u: { id: number; username?: string; first_name?: string }, extra: Record<string, unknown>) {
  const r = await fetch(`${REST}/tg_users?on_conflict=tg_id`, {
    method: 'POST',
    headers: { apikey: SB_KEY, authorization: `Bearer ${SB_KEY}`, 'content-type': 'application/json', prefer: 'resolution=merge-duplicates,return=minimal' },
    body: JSON.stringify({ tg_id: u.id, username: (u.username ?? '').slice(0, 64), first_name: (u.first_name ?? '').slice(0, 64), updated_at: new Date().toISOString(), ...extra }),
  });
  if (!r.ok) console.error('save', r.status, await r.text());
}

Deno.serve(async (req) => {
  // faqat Telegram'dan (maxfiy kalit bilan) kelgan so'rovlar qabul qilinadi
  if (req.method !== 'POST' || !SECRET || req.headers.get('x-telegram-bot-api-secret-token') !== SECRET) return new Response('forbidden', { status: 403 });
  let up: any; try { up = await req.json() } catch { return new Response('ok') }
  try {
    const m = up.message, cm = up.my_chat_member;
    if (m?.chat?.type === 'private' && m.from && !m.from.is_bot) {
      await save(m.from, { allowed: true, blocked: false });
      if (/^\/start\b/.test(m.text ?? '')) {
        const l = lang(m.from.language_code);
        await tg('sendMessage', {
          chat_id: m.chat.id, parse_mode: 'HTML', text: WELCOME[l].replace('{name}', esc(m.from.first_name ?? '')),
          reply_markup: { inline_keyboard: [[{ text: BTN[l], web_app: { url: SITE } }]] },
        });
      }
    }
    if (cm?.chat?.type === 'private' && cm.from) {
      const st = cm.new_chat_member?.status;
      if (st === 'kicked') await save(cm.from, { blocked: true });
      else if (st === 'member') await save(cm.from, { blocked: false, allowed: true });
    }
  } catch (e) { console.error(e) }
  return new Response('ok');   // Telegram qayta yubormasligi uchun doim 200
});
