// diePerspektive — saytning Telegram yordamchisi (Edge Function "tg-site"). Saytdan chaqiriladi (CORS ochiq).
//   action "link"  — Mini App ochilganda: Telegram initData imzosini bot tokeni bilan tekshiradi va
//                    kirgan foydalanuvchi akkauntini shu Telegram'ga ulaydi (Authorization: foydalanuvchi tokeni).
//   action "reset" — botdan kelgan kod bilan parolni yangilaydi (login + kod + yangi parol).
// Secrets: TG_BOT_TOKEN. SUPABASE_URL va SUPABASE_SERVICE_ROLE_KEY ni Supabase o'zi beradi.

const TOKEN = Deno.env.get('TG_BOT_TOKEN') ?? '';
const SB_URL = Deno.env.get('SUPABASE_URL') ?? '';
const SB_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
const TG_API = Deno.env.get('TG_API') ?? 'https://api.telegram.org';
const H = { apikey: SB_KEY, authorization: `Bearer ${SB_KEY}`, 'content-type': 'application/json' };
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, apikey, content-type, x-client-info', 'access-control-allow-methods': 'POST, OPTIONS' };
const out = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...CORS, 'content-type': 'application/json' } });

async function rpc(fn: string, args: Record<string, unknown>) {
  const r = await fetch(`${SB_URL}/rest/v1/rpc/${fn}`, { method: 'POST', headers: H, body: JSON.stringify(args) });
  if (!r.ok) { console.error('rpc', fn, r.status, await r.text()); return null }
  const t = await r.text(); return t ? JSON.parse(t) : null;
}
const enc = new TextEncoder();
async function hmac(key: Uint8Array | string, msg: string) {
  const k = await crypto.subtle.importKey('raw', typeof key === 'string' ? enc.encode(key) : key, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(msg)));
}
const hex = (b: Uint8Array) => [...b].map((x) => x.toString(16).padStart(2, '0')).join('');

// Telegram Mini App ma'lumotini tekshirish (https://core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app)
async function checkInitData(init: string) {
  const p = new URLSearchParams(init), hash = p.get('hash'); if (!hash) return null;
  p.delete('hash');
  const dcs = [...p.entries()].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)).map(([k, v]) => `${k}=${v}`).join('\n');
  const secret = await hmac('WebAppData', TOKEN);
  if (hex(await hmac(secret, dcs)) !== hash) return null;
  if (Date.now() / 1000 - Number(p.get('auth_date') ?? 0) > 7 * 86400) return null;
  try { return JSON.parse(p.get('user') ?? 'null') } catch { return null }
}

const DONE: Record<string, string> = {
  uz: '✅ <b>{u}</b> paroli yangilandi. Agar buni siz qilmagan bo‘lsangiz, darhol adminga yozing.',
  ru: '✅ Пароль <b>{u}</b> обновлён. Если это были не вы, сразу напишите админу.',
  en: '✅ The password for <b>{u}</b> was updated. If this wasn’t you, contact the admin right away.',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return out({ ok: false, error: 'method' }, 405);
  const b = await req.json().catch(() => ({}));
  try {
    if (b.action === 'link') {
      const tu = await checkInitData(String(b.initData ?? ''));
      if (!tu?.id) return out({ ok: false, error: 'bad_init' }, 400);
      const auth = req.headers.get('authorization') ?? '';
      const ur = await fetch(`${SB_URL}/auth/v1/user`, { headers: { apikey: SB_KEY, authorization: auth } });
      if (!ur.ok) return out({ ok: false, error: 'not_auth' }, 401);
      const user = await ur.json();
      const l = ['uz', 'ru', 'en'].includes(b.lang) ? b.lang : null;
      const name = await rpc('tg_bind', { p_tg: tu.id, p_user: user.id, p_username: tu.username ?? '', p_first: tu.first_name ?? '', p_lang: l });
      return out({ ok: !!name, username: name });
    }
    if (b.action === 'reset') {
      const login = String(b.login ?? '').trim().toLowerCase(), code = String(b.code ?? ''), pw = String(b.password ?? '');
      if (pw.length < 6 || pw.length > 72) return out({ ok: false, error: 'pw_short' });
      const c = await rpc('tg_pw_check', { p_login: login, p_code: code });
      if (!c || c.error) return out({ ok: false, error: c?.error ?? 'bad' });
      const r = await fetch(`${SB_URL}/auth/v1/admin/users/${c.user_id}`, { method: 'PUT', headers: H, body: JSON.stringify({ password: pw }) });
      if (!r.ok) { console.error('pw', r.status, await r.text()); return out({ ok: false, error: 'server' }) }
      await rpc('tg_pw_used', { p_id: c.id });
      const lr = await fetch(`${SB_URL}/rest/v1/tg_users?tg_id=eq.${c.tg_id}&select=lang`, { headers: H });
      const l = (lr.ok ? (await lr.json())[0]?.lang : null) ?? 'uz';
      await fetch(`${TG_API}/bot${TOKEN}/sendMessage`, { method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ chat_id: c.tg_id, parse_mode: 'HTML', text: (DONE[l] ?? DONE.uz).replace('{u}', c.username) }) }).catch(() => {});
      return out({ ok: true });
    }
  } catch (e) { console.error(e); return out({ ok: false, error: 'server' }, 500) }
  return out({ ok: false, error: 'action' }, 400);
});
