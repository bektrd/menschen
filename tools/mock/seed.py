#!/usr/bin/env python3
"""Bir nechta mock variantini bitta deploy bilan bazaga yozadigan vaqtinchalik funksiya (pack.py dan keyin).
Ishlatish: python3 tools/mock/seed.py <chiqish papkasi> <papka>:<raqam> [<papka>:<raqam> ...]
Deploy vositasi bir chaqiruvda 64 KB gacha, faqat ochiq matnli fayl oladi (gzip/base64 ni qabul qilmaydi): bir deployga 2 ta variant sig'adi.
Faqat bir qismini yangilash (masalan, kalit so'zlar va Sprechen): birinchi argument --faqat content.sprechen,answers.sprechen,answers.kw — funksiya bazadagi qatorga shu kalitlarnigina qo'yadi, bir deployga 5 tagacha variant sig'adi.
Papkalar repodan tashqarida tursin. Chiqadi: index.ts va seed.ts (CLAUDE.md, «telc mock», 3-qadam)."""
import json, sys, os, hashlib
only = [x.split('.') for x in sys.argv.pop(1).split(',')] if sys.argv[1] == '--faqat' and sys.argv.pop(1) else None
O = sys.argv[1]; ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')); rows = []
assert not os.path.abspath(O).startswith(ROOT + os.sep), 'papka repo ichida: test matni ochiq bo\'lib qoladi'
for a in sys.argv[2:]:
    D, n = a.rsplit(':', 1); J = lambda f: json.load(open(f'{D}/{f}.json'))
    if only: src = {'content': J('content'), 'answers': J('key')}; rows.append({'id': int(n), **{t: {k: src[t][k] for u, k in only if u == t} for t in {u for u, _ in only}}}); continue
    rows.append({'id': int(n), 'level': 'B1', 'active': True, 'content': J('content'), 'answers': J('key'), 'audio': J('audio')})
os.makedirs(O, exist_ok=True); s = 'export default ' + json.dumps(rows, ensure_ascii=False, separators=(',', ':')) + ';\n'
assert len(s.encode()) < 62000, f'juda katta ({len(s.encode())}): variantlarni ikki deployga bo\'ling'
open(f'{O}/seed.ts', 'w').write(s)
HEAD = '''// vaqtinchalik: mock variantlarini bazaga yozadi (faqat ichki maxfiy so'z bilan). Yozib bo'lgach, haqiqiy mock-ai qayta deploy qilinadi
import rows from './seed.ts';
const U = Deno.env.get('SUPABASE_URL') ?? '', K = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
const H = { apikey: K, authorization: `Bearer ${K}`, 'content-type': 'application/json' };
Deno.serve(async (req) => {
  const s = req.headers.get('x-notify-secret') ?? '';
  const ok = s.length >= 32 && (await (await fetch(`${U}/rest/v1/rpc/tg_notify_ok`, { method: 'POST', headers: H, body: JSON.stringify({ p_s: s }) })).json()) === true;
  if (!ok) return new Response('{"error":"forbidden"}', { status: 403 });
'''
FULL = '''  const r = await fetch(`${U}/rest/v1/mocks?on_conflict=id`, { method: 'POST', headers: { ...H, prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(rows) });
  return new Response(JSON.stringify({ status: r.status, text: (await r.text()).slice(0, 300) }), { headers: { 'content-type': 'application/json' } });
});
'''
PART = '''  // faqat berilgan kalitlar almashadi, qolgani bazadagidek qoladi
  const out = [];
  for (const x of rows as any[]) {
    const [cur] = await (await fetch(`${U}/rest/v1/mocks?id=eq.${x.id}&select=content,answers`, { headers: H })).json(), body: any = {};
    for (const k of ['content', 'answers']) if (x[k]) body[k] = { ...cur[k], ...x[k] };
    const r = await fetch(`${U}/rest/v1/mocks?id=eq.${x.id}`, { method: 'PATCH', headers: { ...H, prefer: 'return=minimal' }, body: JSON.stringify(body) }); out.push(`${x.id}:${r.status}`);
  }
  return new Response(JSON.stringify({ status: 201, text: out.join(' ') }), { headers: { 'content-type': 'application/json' } });
});
'''
open(f'{O}/index.ts', 'w').write(HEAD + (PART if only else FULL))
for f in ('index.ts', 'seed.ts'): b = open(f'{O}/{f}', 'rb').read(); print(f, len(b), hashlib.sha256(b).hexdigest())
