#!/usr/bin/env python3
"""Bir nechta mock variantini bitta deploy bilan bazaga yozadigan vaqtinchalik funksiya (pack.py dan keyin).
Ishlatish: python3 tools/mock/seed.py <chiqish papkasi> <papka>:<raqam> [<papka>:<raqam> ...]
Deploy vositasi bir chaqiruvda 64 KB gacha, faqat ochiq matnli fayl oladi (gzip/base64 ni qabul qilmaydi): bir deployga 2 ta variant sig'adi.
Papkalar repodan tashqarida tursin. Chiqadi: index.ts va seed.ts (CLAUDE.md, «telc mock», 3-qadam)."""
import json, sys, os, hashlib
O = sys.argv[1]; ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')); rows = []
assert not os.path.abspath(O).startswith(ROOT + os.sep), 'papka repo ichida: test matni ochiq bo\'lib qoladi'
for a in sys.argv[2:]:
    D, n = a.rsplit(':', 1); J = lambda f: json.load(open(f'{D}/{f}.json')); rows.append({'id': int(n), 'level': 'B1', 'active': True, 'content': J('content'), 'answers': J('key'), 'audio': J('audio')})
os.makedirs(O, exist_ok=True); s = 'export default ' + json.dumps(rows, ensure_ascii=False, separators=(',', ':')) + ';\n'
assert len(s.encode()) < 62000, f'juda katta ({len(s.encode())}): variantlarni ikki deployga bo\'ling'
open(f'{O}/seed.ts', 'w').write(s)
open(f'{O}/index.ts', 'w').write('''// vaqtinchalik: mock variantlarini bazaga yozadi (faqat ichki maxfiy so'z bilan). Yozib bo'lgach, haqiqiy mock-ai qayta deploy qilinadi
import rows from './seed.ts';
const U = Deno.env.get('SUPABASE_URL') ?? '', K = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
const H = { apikey: K, authorization: `Bearer ${K}`, 'content-type': 'application/json' };
Deno.serve(async (req) => {
  const s = req.headers.get('x-notify-secret') ?? '';
  const ok = s.length >= 32 && (await (await fetch(`${U}/rest/v1/rpc/tg_notify_ok`, { method: 'POST', headers: H, body: JSON.stringify({ p_s: s }) })).json()) === true;
  if (!ok) return new Response('{"error":"forbidden"}', { status: 403 });
  const r = await fetch(`${U}/rest/v1/mocks?on_conflict=id`, { method: 'POST', headers: { ...H, prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(rows) });
  return new Response(JSON.stringify({ status: r.status, text: (await r.text()).slice(0, 300) }), { headers: { 'content-type': 'application/json' } });
});
''')
for f in ('index.ts', 'seed.ts'): b = open(f'{O}/{f}', 'rb').read(); print(f, len(b), hashlib.sha256(b).hexdigest())
