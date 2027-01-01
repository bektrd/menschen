// /obunachilarim (faqat Bosh admin): obunachilar ro'yxatini Telegram xabarlariga bo'lib beradi. Ma'lumot bazadan: tg_subs() (tglist.sql).
type Sub = { id: number; n: string | null; tg: string | null; login: string | null; la: string | null; at: string; blk: boolean; ntf: boolean; tests: number };
export type Subs = { subs: Sub[]; off: string[] };
const esc = (s: unknown) => String(s ?? '').replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]!));
const day = (d: string | number) => Math.floor((+new Date(d) + 5 * 3600e3) / 864e5);   // Toshkent kuni
const ago = (d: string | null) => { if (!d) return ''; const n = day(Date.now()) - day(d); return n <= 0 ? 'bugun' : n === 1 ? 'kecha' : `${n} kun oldin` };
// ismi: username bo'lsa yoniga yoziladi, bo'lmasa ism bosilsa o'sha odam ochiladi
const who = (x: Sub) => {
  const n = /[\p{L}\p{N}]/u.test(x.n ?? '') ? x.n!.slice(0, 40) : '';
  return x.tg ? `${n ? esc(n) + ' · ' : ''}@${esc(x.tg)}` : `<a href="tg://user?id=${x.id}">${esc(n || 'Ismsiz')}</a>`;
};
const mark = (x: Sub) => (x.blk ? ' · 🚫 botni bloklagan' : x.ntf ? '' : " · 🔕 xabarni o'chirgan");

// Telegram bitta xabarga 4096 belgidan ortiq sig'dirmaydi: qatorlar butunligicha bo'linadi
export function subsText(d: Subs, max = 3800): string[] {
  const on = d.subs.filter((x) => x.login), no = d.subs.filter((x) => !x.login), blk = d.subs.filter((x) => x.blk).length;
  const L = [`👥 <b>Obunachilarim: ${d.subs.length}</b>`, `✅ Ulangan: <b>${on.length}</b>`, `❌ Ulanmagan: <b>${no.length}</b>`, ...(blk ? [`🚫 Botni bloklagan: <b>${blk}</b>`] : [])];
  if (on.length) L.push('', `✅ <b>Akkauntga ulangan (${on.length})</b>`, ...on.map((x, i) => `${i + 1}. ${who(x)} → <b>${esc(x.login)}</b>\n    ${x.tests} ta test · ${ago(x.la) || 'kirmagan'}${mark(x)}`));
  if (no.length) L.push('', `❌ <b>Ulanmagan (${no.length})</b>`, "<i>Botga /start bosgan, lekin akkauntiga kirmagan</i>", ...no.map((x, i) => `${i + 1}. ${who(x)}${mark(x)}`));
  if (d.off.length) L.push('', `👤 <b>Saytda akkaunti bor, Telegrami yo'q (${d.off.length})</b>`, ...d.off.map((x, i) => `${i + 1}. ${esc(x)}`));
  const out: string[] = []; let cur = '';
  for (const l of L) { if (cur && cur.length + l.length + 1 > max) { out.push(cur.trim()); cur = '' } cur += (cur ? '\n' : '') + l }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
