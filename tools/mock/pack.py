#!/usr/bin/env python3
"""telc mock variantini tekshiradi, audiosini shifrlaydi va bazaga yozadigan vaqtinchalik funksiyani tayyorlaydi.
TEST MATNI REPOGA QO'YILMAYDI (repo ochiq): <papka> repodan tashqarida tursin.
Ishlatish: python3 tools/mock/pack.py <papka> <variant raqami> [audio.mp3 [necha soniyasi]]
Papkada bo'lsin: content.json, key.json (shakli — bazadagi 1-variant: select content, answers from mocks where id = 1).
key.json → script: {savol: [audiodagi boshlanishi, matn, tugashi]}; tugashi yozilmasa «Shu joyini eshitish» keyingi savolgacha (ko'pi bilan 75 soniya) chaladi.
Chiqadi: audio/m/<tasodifiy>.bin (repoga qo'yiladi), <papka>/audio.json (kalit, faqat bazaga), <papka>/seed/index.ts va seed.ts (CLAUDE.md, «telc mock», 3-qadam)."""
import json, re, os, sys, subprocess, base64
D, N = sys.argv[1], int(sys.argv[2]); ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
assert not os.path.abspath(D).startswith(os.path.abspath(ROOT) + os.sep), 'papka repo ichida: test matni ochiq bo\'lib qoladi'
c = json.load(open(f'{D}/content.json')); k = json.load(open(f'{D}/key.json')); L, H = c['lesen'], c['hoeren']; R = lambda a, b: list(range(a, b + 1))
def ok(v, m): assert v, m
ok([x[0] for x in L['t1']['texts']] == R(1, 5) and ''.join(x[0] for x in L['t1']['heads']) == 'abcdefghij', 'Lesen 1')
ok([x[0] for x in L['t2']['items']] == R(6, 10) and all(len(x[2]) == 3 for x in L['t2']['items']), 'Lesen 2')
ok([x[0] for x in L['t3']['sit']] == R(11, 20) and ''.join(x[0] for x in L['t3']['ads']) == 'abcdefghijkl', 'Lesen 3')
ok(re.findall(r'\{(\d+)\}', L['s1']['text']) == [str(i) for i in R(21, 30)] == list(L['s1']['opts']) and all(len(v) == 3 for v in L['s1']['opts'].values()), 'Sprachbausteine 1')
ok(re.findall(r'\{(\d+)\}', L['s2']['text']) == [str(i) for i in R(31, 40)] and ''.join(x[0] for x in L['s2']['bank']) == 'abcdefghijklmno', 'Sprachbausteine 2')
ok([x[0] for t in ('t1', 't2', 't3') for x in H[t]['items']] == R(41, 60) and len(H['marks']) == 3, 'Hören')
ok(list(k['lesen']) == [str(i) for i in R(1, 40)] and list(k['hoeren']) == [str(i) for i in R(41, 60)], 'kalit raqamlari')
for n, v in k['lesen'].items():
    n = int(n); ok(v in ('abcdefghij' if n <= 5 else 'abc' if n <= 10 else 'abcdefghijklx' if n <= 20 else 'abc' if n <= 30 else 'abcdefghijklmno'), f'kalit {n}: {v}')
for a, b in ((1, 5), (11, 20), (31, 40)): v = [k['lesen'][str(i)] for i in R(a, b) if k['lesen'][str(i)] != 'x']; ok(len(v) == len(set(v)), f'{a}-{b}: bir harf ikki marta')
ok(all(v in 'rf' for v in k['hoeren'].values()), 'Hören kaliti'); ok(len(c['schreiben']['points']) == 4, 'Schreiben: 4 punkt'); ok('sprechen' not in c or (len(c['sprechen']['parts']) == 3 and 'partner' in k['sprechen']), 'Sprechen')
if len(sys.argv) > 3:
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    # juda baland yozilgan audio (−14 LUFS dan yuqori) hamma variantdagi balandlikka tushiriladi: aks holda siqilganda xirillaydi
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', sys.argv[3], '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    lu = float(json.loads(r[r.rindex('{'):r.rindex('}') + 1])['input_i']); vol = ['-af', f'volume={-14.5 - lu:.1f}dB'] if lu > -14 else []; print('balandlik', lu, 'LUFS', *vol)
    cut = ['-t', sys.argv[4]] if len(sys.argv) > 4 else []; subprocess.run(['ffmpeg', '-v', 'error', '-y', *cut, '-i', sys.argv[3], *vol, '-ac', '1', '-ar', '24000', '-c:a', 'libmp3lame', '-b:a', '48k', '-map_metadata', '-1', f'{D}/h48.mp3'], check=True)
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{D}/h48.mp3'], capture_output=True, text=True).stdout)
    a = {'u': 'audio/m/' + os.urandom(9).hex() + '.bin', 'k': base64.b64encode(AESGCM.generate_key(256)).decode(), 'iv': base64.b64encode(os.urandom(12)).decode(), 'dur': int(dur)}
    os.makedirs(f'{ROOT}/audio/m', exist_ok=True); open(f'{ROOT}/{a["u"]}', 'wb').write(AESGCM(base64.b64decode(a['k'])).encrypt(base64.b64decode(a['iv']), open(f'{D}/h48.mp3', 'rb').read(), None)); json.dump(a, open(f'{D}/audio.json', 'w')); print('audio', a['u'], a['dur'], 's')
os.makedirs(f'{D}/seed', exist_ok=True); row = {'id': N, 'level': 'B1', 'active': True, 'content': c, 'answers': k, 'audio': json.load(open(f'{D}/audio.json'))}
open(f'{D}/seed/seed.ts', 'w').write('export default ' + json.dumps(row, ensure_ascii=False) + ';\n')
open(f'{D}/seed/index.ts', 'w').write('''// vaqtinchalik: mock ma'lumotini bazaga yozadi (faqat ichki maxfiy so'z bilan). Yozib bo'lgach, haqiqiy mock-ai qayta deploy qilinadi
import row from './seed.ts';
const U = Deno.env.get('SUPABASE_URL') ?? '', K = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
const H = { apikey: K, authorization: `Bearer ${K}`, 'content-type': 'application/json' };
Deno.serve(async (req) => {
  const s = req.headers.get('x-notify-secret') ?? '';
  const ok = s.length >= 32 && (await (await fetch(`${U}/rest/v1/rpc/tg_notify_ok`, { method: 'POST', headers: H, body: JSON.stringify({ p_s: s }) })).json()) === true;
  if (!ok) return new Response('{"error":"forbidden"}', { status: 403 });
  const r = await fetch(`${U}/rest/v1/mocks?on_conflict=id`, { method: 'POST', headers: { ...H, prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify([row]) });
  return new Response(JSON.stringify({ status: r.status, text: (await r.text()).slice(0, 300) }), { headers: { 'content-type': 'application/json' } });
});
''')
print(f'variant {N} tayyor:', f'{D}/seed')
