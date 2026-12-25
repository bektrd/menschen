/* diePerspektive — bo'lim rasmlari (SVG, qo'lda chizilgan).
   Har rasm 120×120. Hover bo'lganda harakatlanadigan qismlar `ax-*` klassli (CSS index.html da: "RASMLI KARTOCHKALAR").
   ax-bob — tepaga-pastga, ax-swing — tebranish (pivot: style transform-origin), ax-spin — aylanish, ax-rise — ko'tarilib yo'qolish,
   ax-shake — titrash, ax-slide — oldinga surilish, ax-pop — kattalashish, ax-tw — miltillash, ax-wave — bayroq.
   d1/d2/d3 — kechikish. Yangi rasm qo'shsangiz, id larga rasm nomini prefiks qiling (bir sahifada takrorlanmasin). */
(function () {
  const S = (body, vb = '0 0 120 120') => `<svg class="ilsv" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" focusable="false">${body}</svg>`;
  const sh = (cx = 60, rx = 40) => `<ellipse cx="${cx}" cy="110" rx="${rx}" ry="5.5" fill="#000" opacity=".22"/>`;
  const I = {};

  /* ---------- BOSH SAHIFA ---------- */
  // Wortschatz: kitoblar to'plami + ochiq kitob + uchib chiqadigan harflar
  I.vocab = S(`${sh()}
  <g><rect x="14" y="84" width="88" height="20" rx="3" fill="#2d6e8c"/><rect x="18" y="87" width="80" height="13" fill="#f4ecd8"/><rect x="18" y="91" width="80" height="1.4" fill="#d9ccb0"/><rect x="18" y="95" width="80" height="1.4" fill="#d9ccb0"/><rect x="14" y="84" width="9" height="20" rx="2" fill="#24586f"/><rect x="16" y="89" width="5" height="2" fill="#e8c35a"/><rect x="16" y="97" width="5" height="2" fill="#e8c35a"/></g>
  <g><rect x="20" y="67" width="80" height="18" rx="3" fill="#c94a3c"/><rect x="24" y="70" width="72" height="12" fill="#f7efdc"/><rect x="24" y="74" width="72" height="1.3" fill="#dccfb3"/><rect x="24" y="78" width="72" height="1.3" fill="#dccfb3"/><rect x="91" y="67" width="9" height="18" rx="2" fill="#a83b30"/><rect x="93" y="71" width="5" height="2" fill="#f2d16b"/><rect x="93" y="78" width="5" height="2" fill="#f2d16b"/></g>
  <g class="ax-bob"><path d="M60 64 C48 58 34 58 22 62 L22 44 C34 40 48 40 60 46 Z" fill="#fbf4e2"/><path d="M60 64 C72 58 86 58 98 62 L98 44 C86 40 72 40 60 46 Z" fill="#efe4c8"/>
   <path d="M60 46 L60 64" stroke="#c9b88f" stroke-width="1.5"/><path d="M28 49 C38 46 48 46 55 49 M28 54 C38 51 48 51 55 54 M65 49 C72 46 82 46 92 49 M65 54 C72 51 82 51 92 54" stroke="#b9a67c" stroke-width="1.4" fill="none" stroke-linecap="round"/>
   <path d="M76 42 L76 30 L80 34 L84 30 L84 43" fill="#d8453a"/></g>
  <g font-family="Plus Jakarta Sans,system-ui,sans-serif" font-weight="800">
   <text class="ax-rise d1" x="30" y="32" font-size="15" fill="#ffd166">A</text><text class="ax-rise d2" x="52" y="22" font-size="13" fill="#ffffff">ä</text><text class="ax-rise d3" x="92" y="26" font-size="14" fill="#8fd3ff">ß</text></g>`);

  // Grammatik: daftar + qalam, der/die/das ranglari
  I.grammar = S(`${sh()}
  <g transform="rotate(-6 60 66)"><rect x="22" y="22" width="70" height="84" rx="6" fill="#f6efe0"/><rect x="22" y="22" width="12" height="84" rx="5" fill="#e0533f"/>
   <g fill="#d6c7a6"><circle cx="28" cy="34" r="2.2"/><circle cx="28" cy="50" r="2.2"/><circle cx="28" cy="66" r="2.2"/><circle cx="28" cy="82" r="2.2"/><circle cx="28" cy="98" r="2.2"/></g>
   <g font-family="Plus Jakarta Sans,system-ui,sans-serif" font-weight="800" font-size="11"><text x="40" y="40" fill="#2f6fd6">der</text><text x="40" y="57" fill="#d4443c">die</text><text x="40" y="74" fill="#2e9b5e">das</text></g>
   <g stroke="#cdbd9a" stroke-width="2" stroke-linecap="round"><path d="M64 37 H84 M64 54 H80 M64 71 H86"/><path class="ax-draw" d="M40 88 H84" stroke="#8a7a58" stroke-dasharray="44" stroke-dashoffset="0"/></g></g>
  <g class="ax-write"><g transform="rotate(38 92 70)"><rect x="86" y="36" width="12" height="56" rx="2" fill="#f2b632"/><rect x="86" y="36" width="12" height="8" rx="2" fill="#e88aa0"/><rect x="86" y="43" width="12" height="4" fill="#bfc6cc"/><path d="M86 92 L92 106 L98 92 Z" fill="#f3d9a8"/><path d="M90 101 L92 106 L94 101 Z" fill="#333"/><rect x="91" y="47" width="2" height="45" fill="#d99a1e"/></g></g>`);

  // Lesen: ochiq kitobdan chiqib keladigan qal'a (pop-up)
  I.lesen = S(`${sh()}
  <g class="ax-pop" style="transform-origin:50% 100%"><g transform="translate(0 2)">
   <rect x="46" y="44" width="28" height="36" fill="#e9e4f2"/><rect x="34" y="54" width="14" height="26" fill="#dcd5ea"/><rect x="72" y="50" width="14" height="30" fill="#dcd5ea"/>
   <path d="M33 55 L41 36 L49 55 Z" fill="#3b5ba5"/><path d="M71 51 L79 30 L87 51 Z" fill="#3b5ba5"/><path d="M44 45 L60 26 L76 45 Z" fill="#2f4c8c"/>
   <g fill="#ffcf5a"><rect x="38" y="62" width="4" height="6" rx="2"/><rect x="76" y="58" width="4" height="6" rx="2"/><rect x="52" y="52" width="4" height="7" rx="2"/><rect x="64" y="52" width="4" height="7" rx="2"/><rect x="57" y="66" width="6" height="14" rx="3" fill="#6b4a2e"/></g>
   <g class="ax-wave" style="transform-origin:0% 50%"><path d="M79 30 L79 20 L89 23 L79 26" fill="#d8453a"/></g><path d="M79 30 V20" stroke="#555" stroke-width="1.2"/></g></g>
  <path d="M60 84 C44 76 26 76 10 82 L12 104 C28 98 44 98 60 106 Z" fill="#fbf5e6"/><path d="M60 84 C76 76 94 76 110 82 L108 104 C92 98 76 98 60 106 Z" fill="#f0e5c9"/>
  <path d="M60 84 V106" stroke="#cbb78c" stroke-width="1.6"/><path d="M18 90 C30 86 42 86 52 90 M20 96 C32 92 42 92 52 96 M68 90 C78 86 90 86 102 90 M68 96 C78 92 90 92 100 96" stroke="#c4b086" stroke-width="1.3" fill="none"/>
  <path class="ax-flip" d="M60 84 C70 74 84 72 96 76 L94 96 C82 94 70 96 60 106 Z" fill="#fffaf0" opacity="0" style="transform-origin:0% 50%"/>`);

  // Sätze: sariq Berlin tramvayi + gap pufagi
  I.saetze = S(`${sh(60, 46)}<path d="M8 104 H112" stroke="#6c6c6c" stroke-width="2.5"/><path d="M8 108 H112" stroke="#4d4d4d" stroke-width="1.5" stroke-dasharray="4 5"/>
  <g class="ax-slide"><rect x="14" y="56" width="92" height="44" rx="10" fill="#f2c230"/><rect x="14" y="84" width="92" height="7" fill="#e2a91e"/><rect x="14" y="56" width="92" height="7" rx="4" fill="#fbd75a"/>
   <g fill="#2a4363"><rect x="22" y="66" width="16" height="14" rx="3"/><rect x="42" y="66" width="16" height="14" rx="3"/><rect x="62" y="66" width="16" height="14" rx="3"/><rect x="82" y="66" width="16" height="14" rx="3"/></g>
   <g fill="#5d84b3" opacity=".7"><path d="M24 68 L30 68 L24 74 Z"/><path d="M44 68 L50 68 L44 74 Z"/><path d="M64 68 L70 68 L64 74 Z"/><path d="M84 68 L90 68 L84 74 Z"/></g>
   <rect x="58" y="47" width="4" height="10" fill="#555"/><path d="M48 47 L72 47" stroke="#555" stroke-width="2"/><circle cx="102" cy="88" r="2.5" fill="#fff6c8"/>
   <g fill="#333"><circle class="ax-spin" cx="32" cy="100" r="6"/><circle class="ax-spin" cx="88" cy="100" r="6"/></g><g fill="#9a9a9a"><circle cx="32" cy="100" r="2.2"/><circle cx="88" cy="100" r="2.2"/></g></g>
  <g class="ax-pop d1" style="transform-origin:20% 100%"><path d="M24 14 H74 a8 8 0 0 1 8 8 V34 a8 8 0 0 1 -8 8 H40 L30 50 L32 42 H24 a8 8 0 0 1 -8 -8 V22 a8 8 0 0 1 8 -8 Z" fill="#fff"/>
   <text x="49" y="33" text-anchor="middle" font-family="Plus Jakarta Sans,system-ui,sans-serif" font-weight="800" font-size="12" fill="#2f4c3a">Hallo!</text></g>`);

  // Hören: quloqchinli kuchukcha (taksa) + notalar
  I.hoeren = S(`${sh()}
  <g class="ax-nod" style="transform-origin:50% 90%">
   <path d="M38 98 C38 82 48 76 60 76 C72 76 82 82 82 98 Z" fill="#b8682e"/><path d="M50 98 C50 88 54 84 60 84 C66 84 70 88 70 98 Z" fill="#e3a868"/>
   <path d="M30 52 C22 60 20 78 28 88 C34 84 38 70 38 58 Z" fill="#7a3d18"/><path d="M90 52 C98 60 100 78 92 88 C86 84 82 70 82 58 Z" fill="#7a3d18"/>
   <ellipse cx="60" cy="56" rx="26" ry="24" fill="#c47637"/><ellipse cx="60" cy="68" rx="15" ry="11" fill="#e8b27a"/><ellipse cx="60" cy="62" rx="6" ry="4.5" fill="#2a1a12"/><path d="M60 66 V70 M54 72 Q60 76 66 72" stroke="#2a1a12" stroke-width="1.8" fill="none" stroke-linecap="round"/>
   <path d="M44 52 Q49 47 54 52 M66 52 Q71 47 76 52" stroke="#2a1a12" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="44" cy="62" r="3.5" fill="#f08f8f" opacity=".55"/><circle cx="76" cy="62" r="3.5" fill="#f08f8f" opacity=".55"/>
   <path d="M30 56 C30 22 90 22 90 56" stroke="#d8453a" stroke-width="6" fill="none" stroke-linecap="round"/>
   <rect x="22" y="48" width="14" height="22" rx="6" fill="#d8453a"/><rect x="84" y="48" width="14" height="22" rx="6" fill="#d8453a"/><rect x="25" y="51" width="5" height="16" rx="2.5" fill="#ff8a7a"/><rect x="90" y="51" width="5" height="16" rx="2.5" fill="#ff8a7a"/></g>
  <g fill="#ffffff"><g class="ax-rise d1"><path d="M100 30 V16 L110 13 V27" stroke="#fff" stroke-width="2" fill="none"/><circle cx="98" cy="30" r="3.4"/><circle cx="108" cy="27" r="3.4"/></g>
   <g class="ax-rise d3"><path d="M16 26 V14" stroke="#ffd166" stroke-width="2"/><circle cx="14" cy="26" r="3.4" fill="#ffd166"/><path d="M16 14 Q22 16 21 22" stroke="#ffd166" stroke-width="2" fill="none"/></g></g>`);

  // Der·Die·Das: nishon + o'q
  I.artikel = S(`${sh()}
  <g class="ax-shake" style="transform-origin:50% 60%"><path d="M60 98 L48 108 M60 98 L72 108" stroke="#6b4a2e" stroke-width="4" stroke-linecap="round"/>
   <circle cx="60" cy="58" r="40" fill="#f6f1e6"/><circle cx="60" cy="58" r="33" fill="#2f6fd6"/><circle cx="60" cy="58" r="24" fill="#f6f1e6"/><circle cx="60" cy="58" r="17" fill="#d4443c"/><circle cx="60" cy="58" r="10" fill="#f6f1e6"/><circle cx="60" cy="58" r="5" fill="#2e9b5e"/>
   <g font-family="Plus Jakarta Sans,system-ui,sans-serif" font-weight="800" font-size="6.5" fill="#fff" text-anchor="middle"><text x="60" y="30">der</text><text x="60" y="45.5">die</text></g></g>
  <g class="ax-dart"><g transform="rotate(-35 62 56)"><rect x="62" y="54" width="42" height="4" rx="2" fill="#4a4a4a"/><path d="M62 56 L68 52 L68 60 Z" fill="#cfd6dc"/><path d="M98 56 L110 46 L106 56 L110 66 Z" fill="#ffd166"/></g></g>`);

  // Arena: ritsar dubulg'asi + qilichlar
  I.arena = S(`${sh()}
  <g class="ax-clash1" style="transform-origin:50% 85%"><g transform="rotate(-38 60 66)"><rect x="57" y="10" width="6" height="66" rx="2" fill="#dfe6ec"/><rect x="59" y="12" width="2" height="62" fill="#aab6c0"/><rect x="46" y="74" width="28" height="5" rx="2" fill="#d9a520"/><rect x="57" y="79" width="6" height="16" rx="2" fill="#6b3a1e"/><circle cx="60" cy="98" r="4" fill="#d9a520"/></g></g>
  <g class="ax-clash2" style="transform-origin:50% 85%"><g transform="rotate(38 60 66)"><rect x="57" y="10" width="6" height="66" rx="2" fill="#dfe6ec"/><rect x="59" y="12" width="2" height="62" fill="#aab6c0"/><rect x="46" y="74" width="28" height="5" rx="2" fill="#d9a520"/><rect x="57" y="79" width="6" height="16" rx="2" fill="#6b3a1e"/><circle cx="60" cy="98" r="4" fill="#d9a520"/></g></g>
  <g class="ax-bob"><path d="M36 60 C36 38 46 30 60 30 C74 30 84 38 84 60 L84 92 C76 100 44 100 36 92 Z" fill="#9aa7b3"/><path d="M60 30 C74 30 84 38 84 60 L84 92 C80 96 70 98 60 99 Z" fill="#7d8b98"/>
   <rect x="40" y="58" width="40" height="6" rx="3" fill="#2a3440"/><g fill="#2a3440"><rect x="46" y="70" width="3" height="16" rx="1.5"/><rect x="53" y="70" width="3" height="18" rx="1.5"/><rect x="60" y="70" width="3" height="18" rx="1.5"/><rect x="67" y="70" width="3" height="18" rx="1.5"/><rect x="74" y="70" width="3" height="16" rx="1.5"/></g>
   <path d="M60 30 V98" stroke="#b9c4ce" stroke-width="2"/><circle cx="60" cy="30" r="4" fill="#d9a520"/>
   <g class="ax-swing" style="transform-origin:10% 100%"><path d="M60 28 C62 10 80 6 96 12 C86 14 78 18 74 24 C84 22 92 24 98 30 C86 28 72 30 60 32 Z" fill="#d8453a"/><path d="M64 26 C70 16 82 12 92 14" stroke="#ff8a7a" stroke-width="1.6" fill="none"/></g></g>`);

  // Xatolar: qog'oz + lupa (ichida qizil ✗)
  I.fehler = S(`${sh()}
  <g transform="rotate(5 56 62)"><rect x="20" y="18" width="66" height="86" rx="6" fill="#f8f2e4"/><g stroke="#d5c7a7" stroke-width="2.2" stroke-linecap="round"><path d="M30 34 H74 M30 46 H70 M30 58 H76 M30 70 H64 M30 82 H72 M30 94 H58"/></g>
   <path d="M66 42 L74 50 M74 42 L66 50" stroke="#d4443c" stroke-width="3" stroke-linecap="round"/><path d="M60 78 L64 82 L72 72" stroke="#2e9b5e" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g class="ax-scan"><circle cx="76" cy="58" r="20" fill="#cfe8ff" opacity=".35"/><circle cx="76" cy="58" r="20" fill="none" stroke="#3d4a57" stroke-width="6"/><circle cx="76" cy="58" r="20" fill="none" stroke="#6c7c8b" stroke-width="2"/>
   <path d="M68 50 L84 66 M84 50 L68 66" stroke="#d4443c" stroke-width="3.5" stroke-linecap="round"/><path d="M90 72 L106 90" stroke="#3d4a57" stroke-width="9" stroke-linecap="round"/><path d="M92 74 L104 88" stroke="#7a5a3a" stroke-width="6" stroke-linecap="round"/>
   <path d="M64 46 Q68 42 74 41" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".8"/></g>`);

  // Natijalar: kubok + dafna + yulduzchalar
  I.results = S(`${sh()}
  <g fill="#6fa64a"><path d="M24 96 C14 78 16 56 28 42 C24 60 28 78 38 92 Z"/><path d="M96 96 C106 78 104 56 92 42 C96 60 92 78 82 92 Z"/>
   <ellipse cx="22" cy="66" rx="4" ry="8" transform="rotate(-25 22 66)"/><ellipse cx="25" cy="52" rx="3.5" ry="7" transform="rotate(-10 25 52)"/><ellipse cx="22" cy="80" rx="4" ry="8" transform="rotate(-40 22 80)"/>
   <ellipse cx="98" cy="66" rx="4" ry="8" transform="rotate(25 98 66)"/><ellipse cx="95" cy="52" rx="3.5" ry="7" transform="rotate(10 95 52)"/><ellipse cx="98" cy="80" rx="4" ry="8" transform="rotate(40 98 80)"/></g>
  <g class="ax-bob"><path d="M42 30 C30 30 28 50 46 56" stroke="#e6a915" stroke-width="5" fill="none"/><path d="M78 30 C90 30 92 50 74 56" stroke="#e6a915" stroke-width="5" fill="none"/>
   <path d="M40 24 H80 C80 52 72 64 60 66 C48 64 40 52 40 24 Z" fill="#f5c542"/><path d="M60 24 H80 C80 52 72 64 60 66 Z" fill="#e0a91c"/><rect x="55" y="64" width="10" height="14" fill="#d99a1e"/><rect x="44" y="78" width="32" height="8" rx="2" fill="#7a4a24"/><rect x="40" y="86" width="40" height="12" rx="3" fill="#5e3818"/><rect x="50" y="89" width="20" height="5" rx="1" fill="#e6c26a"/>
   <path d="M60 32 L62.6 38 L69 38.4 L64 42.4 L65.8 48.6 L60 45 L54.2 48.6 L56 42.4 L51 38.4 L57.4 38 Z" fill="#fff6cf"/>
   <path class="ax-shine" d="M44 26 L50 26 L46 56 L43 50 Z" fill="#fff" opacity=".45"/></g>
  <g fill="#fff3b0"><path class="ax-tw d1" d="M18 22 L20 28 L26 30 L20 32 L18 38 L16 32 L10 30 L16 28 Z"/><path class="ax-tw d2" d="M100 16 L101.6 21 L106.5 22.5 L101.6 24 L100 29 L98.4 24 L93.5 22.5 L98.4 21 Z"/><path class="ax-tw d3" d="M92 40 L93 43 L96 44 L93 45 L92 48 L91 45 L88 44 L91 43 Z"/></g>`);

  // Admin: tishli g'ildiraklar + qalqon
  const gear = (cx, cy, r, n, c, cls) => { let d = ''; for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n; d += `<rect x="${(cx - r * .17).toFixed(1)}" y="${(cy - r - r * .28).toFixed(1)}" width="${(r * .34).toFixed(1)}" height="${(r * .5).toFixed(1)}" rx="1.5" transform="rotate(${(a * 180 / Math.PI).toFixed(1)} ${cx} ${cy})"/>` }
    return `<g class="${cls}" fill="${c}">${d}<circle cx="${cx}" cy="${cy}" r="${r}"/><circle cx="${cx}" cy="${cy}" r="${(r * .38).toFixed(1)}" fill="#00000033"/></g>` };
  I.admin = S(`${sh()}${gear(44, 50, 20, 9, '#c9a24a', 'ax-spin')}${gear(80, 36, 13, 7, '#9fb2c2', 'ax-spinr')}
  <g class="ax-bob"><path d="M60 52 L88 62 V80 C88 94 76 102 60 108 C44 102 32 94 32 80 V62 Z" fill="#3e8f6a"/><path d="M60 52 L88 62 V80 C88 94 76 102 60 108 Z" fill="#2f7656"/><path d="M48 80 L57 89 L74 70" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`);

  // Imtihon: bitiruv shapkasi + diplom
  I.exam = S(`${sh()}
  <g transform="rotate(-12 60 88)"><rect x="18" y="76" width="84" height="22" rx="11" fill="#f5ecd6"/><circle cx="20" cy="87" r="11" fill="#e7dbbd"/><circle cx="20" cy="87" r="5" fill="#d1c19a"/><path d="M58 76 V98 M66 76 V98" stroke="#d4443c" stroke-width="4"/><path d="M62 98 L56 110 M62 98 L68 110" stroke="#d4443c" stroke-width="4" stroke-linecap="round"/><circle cx="62" cy="96" r="5" fill="#f2c230"/></g>
  <g class="ax-toss" style="transform-origin:50% 50%"><path d="M38 44 V58 C38 64 82 64 82 58 V44 Z" fill="#26313d"/><path d="M60 22 L104 38 L60 54 L16 38 Z" fill="#33414f"/><path d="M60 22 L104 38 L60 54 Z" fill="#2a3642"/><circle cx="60" cy="38" r="3" fill="#f2c230"/>
   <g class="ax-swing" style="transform-origin:0% 0%"><path d="M60 38 L90 46 V64" stroke="#f2c230" stroke-width="2.4" fill="none"/><path d="M86 64 h8 l-2 10 h-4 Z" fill="#f2c230"/></g></g>`);

  /* ---------- BANNERLAR ---------- */
  // Brandenburg darvozasi (0 dan o'rganish banneri), 200×120
  const cols = [0, 1, 2, 3, 4, 5].map(i => `<rect x="${44 + i * 22}" y="56" width="9" height="46" fill="#ead9b2"/><rect x="${45 + i * 22}" y="56" width="2.5" height="46" fill="#fff3d6" opacity=".6"/>`).join('');
  I.gate = S(`<ellipse cx="100" cy="112" rx="80" ry="6" fill="#000" opacity=".22"/>
   <g class="ax-glow"><circle cx="100" cy="58" r="56" fill="#ffd98a" opacity=".16"/></g>
   <rect x="34" y="100" width="132" height="8" fill="#c9b48a"/><rect x="38" y="50" width="124" height="7" fill="#e3cfa2"/>${cols}
   <rect x="40" y="38" width="120" height="13" fill="#efdcb2"/><g fill="#c9b48a"><rect x="46" y="41" width="108" height="2"/><rect x="46" y="46" width="108" height="1.5"/></g><path d="M70 38 L100 26 L130 38 Z" fill="#e3cfa2"/>
   <g class="ax-bob" fill="#3f7a5c"><rect x="86" y="18" width="28" height="8" rx="2"/><path d="M88 18 C88 10 92 8 96 10 L97 18 Z M103 18 L104 10 C108 8 112 10 112 18 Z"/><circle cx="100" cy="10" r="3.2"/><path d="M100 2 V8" stroke="#3f7a5c" stroke-width="2"/><path d="M95 5 L100 8 L105 5" stroke="#3f7a5c" stroke-width="1.6" fill="none"/></g>
   <g class="ax-wave" style="transform-origin:0% 50%"><rect x="160" y="22" width="22" height="5" fill="#1d1d1d"/><rect x="160" y="27" width="22" height="5" fill="#d8453a"/><rect x="160" y="32" width="22" height="5" fill="#f2c230"/></g><path d="M160 22 V100" stroke="#6b5a40" stroke-width="2"/>
   <g fill="#fff" opacity=".85"><path class="ax-fly d1" d="M20 30 q4 -4 8 0 q4 -4 8 0" stroke="#fff" stroke-width="1.6" fill="none"/><path class="ax-fly d2" d="M8 44 q3 -3 6 0 q3 -3 6 0" stroke="#fff" stroke-width="1.4" fill="none"/></g>`, '0 0 200 120');

  // Alifbo banneri: harf kubiklari
  const blk = (x, y, c, ch, cls, r = 0) => `<g class="${cls}" style="transform-origin:50% 100%"><g transform="rotate(${r} ${x + 15} ${y + 15})"><rect x="${x}" y="${y}" width="30" height="30" rx="5" fill="${c}"/><rect x="${x + 3}" y="${y + 3}" width="24" height="24" rx="3" fill="#ffffff22"/><text x="${x + 15}" y="${y + 22}" text-anchor="middle" font-family="Plus Jakarta Sans,system-ui,sans-serif" font-weight="800" font-size="18" fill="#fff">${ch}</text></g></g>`;
  I.alpha = S(`<ellipse cx="60" cy="110" rx="46" ry="5.5" fill="#000" opacity=".22"/>${blk(14, 78, '#2f6fd6', 'A', 'ax-hop d1')}${blk(46, 78, '#d4443c', 'B', 'ax-hop d2')}${blk(78, 78, '#2e9b5e', 'C', 'ax-hop d3')}${blk(30, 47, '#e6a915', 'Ä', 'ax-hop d2', -6)}${blk(62, 47, '#7b4fd8', 'ß', 'ax-hop d3', 5)}${blk(46, 16, '#e0533f', 'Ü', 'ax-hop d1', -3)}`);

  /* ---------- 0 DAN O'RGANISH: 12 MAVZU ---------- */
  I.l1 = S(`${sh()}<g class="ax-spinslow" style="transform-origin:50% 50%"><circle cx="54" cy="64" r="34" fill="#3d8fd6"/><path d="M34 46 C42 42 46 52 40 56 C34 60 38 70 30 70 C24 62 26 52 34 46 Z M58 36 C68 34 76 40 72 48 C66 52 62 46 56 50 C52 46 52 40 58 36 Z M62 66 C70 62 80 66 80 76 C76 86 66 92 60 86 C62 80 56 72 62 66 Z" fill="#6cc070"/></g>
   <circle cx="54" cy="64" r="34" fill="none" stroke="#ffffff55" stroke-width="2"/><path d="M28 50 Q54 60 82 50 M24 70 Q54 80 86 70" stroke="#ffffff40" stroke-width="1.5" fill="none"/>
   <g class="ax-swing" style="transform-origin:50% 100%"><path d="M88 74 C84 62 84 50 88 42 C90 38 94 40 93 44 L92 54 L94 38 C95 34 100 35 99 39 L98 54 L101 36 C102 32 107 33 106 37 L104 56 L108 44 C109 40 114 42 113 46 L108 66 C106 76 98 80 88 74 Z" fill="#f4c49a"/></g>
   <g class="ax-pop d1" style="transform-origin:0% 100%"><rect x="62" y="10" width="44" height="20" rx="8" fill="#fff"/><path d="M68 30 L66 38 L76 30 Z" fill="#fff"/><text x="84" y="24" text-anchor="middle" font-family="Plus Jakarta Sans,system-ui,sans-serif" font-weight="800" font-size="11" fill="#2a4363">Hallo!</text></g>`);
  I.l2 = S(`${sh()}<g class="ax-bob"><rect x="18" y="50" width="70" height="50" rx="7" fill="#8a5a32"/><rect x="18" y="50" width="70" height="14" rx="6" fill="#a06a3c"/><path d="M42 50 V42 C42 38 44 36 48 36 H58 C62 36 64 38 64 42 V50" stroke="#5e3a1c" stroke-width="5" fill="none"/><rect x="48" y="60" width="10" height="9" rx="2" fill="#e6c26a"/><path d="M18 74 H88" stroke="#6e4524" stroke-width="2"/></g>
   <g class="ax-swing d1" style="transform-origin:50% 0%"><path d="M90 24 V40" stroke="#d4443c" stroke-width="3"/><rect x="74" y="40" width="34" height="44" rx="5" fill="#f6f1e6"/><circle cx="91" cy="54" r="7" fill="#c9a24a"/><rect x="80" y="66" width="22" height="3" rx="1.5" fill="#9aa"/><rect x="80" y="72" width="16" height="3" rx="1.5" fill="#bcc"/></g>
   <g font-family="Plus Jakarta Sans,system-ui,sans-serif" font-weight="800" fill="#ffd166"><text class="ax-rise d1" x="16" y="38" font-size="14">1</text><text class="ax-rise d2" x="30" y="24" font-size="12" fill="#fff">2</text><text class="ax-rise d3" x="50" y="20" font-size="13" fill="#8fd3ff">3</text></g>`);
  const pers = (x, s, c, h, cls) => `<g class="${cls}" style="transform-origin:50% 100%"><path d="M${x - 13 * s} 104 C${x - 13 * s} ${104 - 30 * s} ${x - 8 * s} ${104 - 36 * s} ${x} ${104 - 36 * s} C${x + 8 * s} ${104 - 36 * s} ${x + 13 * s} ${104 - 30 * s} ${x + 13 * s} 104 Z" fill="${c}"/><circle cx="${x}" cy="${104 - 46 * s}" r="${11 * s}" fill="#f2c39b"/><path d="M${x - 11 * s} ${104 - 48 * s} C${x - 10 * s} ${104 - 60 * s} ${x + 10 * s} ${104 - 60 * s} ${x + 11 * s} ${104 - 48 * s} C${x + 4 * s} ${104 - 54 * s} ${x - 4 * s} ${104 - 54 * s} ${x - 11 * s} ${104 - 48 * s} Z" fill="${h}"/></g>`;
  I.l3 = S(`${sh()}${pers(32, 1.05, '#3d6fb0', '#4a2f1d', 'ax-hop d1')}${pers(88, 1, '#c25a8a', '#7a3d18', 'ax-hop d3')}${pers(60, .72, '#e6a915', '#2a1a12', 'ax-hop d2')}
   <path class="ax-pop d2" d="M60 22 C56 16 48 18 48 24 C48 30 60 36 60 36 C60 36 72 30 72 24 C72 18 64 16 60 22 Z" fill="#ff6b6b" style="transform-origin:50% 100%"/>`);
  I.l4 = S(`${sh()}<path d="M22 96 V66 C22 58 28 54 34 54 H66 C72 54 78 58 78 66 V96" fill="#6a8f5a"/><rect x="16" y="70" width="12" height="26" rx="5" fill="#557848"/><rect x="72" y="70" width="12" height="26" rx="5" fill="#557848"/><rect x="26" y="78" width="48" height="14" rx="5" fill="#7ea56c"/><path d="M24 96 V104 M76 96 V104" stroke="#3d2a18" stroke-width="4"/>
   <path d="M98 104 V40" stroke="#555" stroke-width="3"/><ellipse cx="98" cy="104" rx="9" ry="3" fill="#444"/><path d="M86 42 L110 42 L104 26 L92 26 Z" fill="#f2c230"/><path class="ax-glow" d="M86 42 L110 42 L120 80 L76 80 Z" fill="#ffe9a0" opacity=".28"/>
   <g class="ax-swing" style="transform-origin:0% 0%"><path d="M66 54 L70 34" stroke="#9aa" stroke-width="1.4"/><path d="M58 34 L80 34 L84 42 L80 50 L58 50 Z" fill="#fff6dd"/><circle cx="62" cy="42" r="2" fill="#bbb"/><text x="72" y="46" text-anchor="middle" font-family="Plus Jakarta Sans,system-ui,sans-serif" font-weight="800" font-size="10" fill="#d4443c">€</text></g>`);
  I.l5 = S(`${sh()}<g class="ax-bob"><path d="M58 22 C30 22 14 42 16 64 C18 86 38 98 58 98 C66 98 68 92 64 86 C60 80 64 74 72 74 H84 C96 74 104 66 102 52 C98 34 80 22 58 22 Z" fill="#e8d2a6"/><circle cx="50" cy="84" r="6" fill="#d4c094"/>
   <circle class="ax-pop d1" cx="36" cy="56" r="8" fill="#d4443c"/><circle class="ax-pop d2" cx="52" cy="38" r="8" fill="#f2c230"/><circle class="ax-pop d3" cx="74" cy="38" r="8" fill="#2f6fd6"/><circle class="ax-pop d1" cx="88" cy="56" r="7" fill="#2e9b5e"/><circle class="ax-pop d2" cx="34" cy="76" r="6" fill="#7b4fd8"/></g>
   <g class="ax-paint" style="transform-origin:100% 100%"><g transform="rotate(-40 96 92)"><rect x="92" y="54" width="8" height="40" rx="3" fill="#8a5a32"/><rect x="91" y="48" width="10" height="8" fill="#c0c6cc"/><path d="M91 48 C91 38 96 34 96 30 C96 34 101 38 101 48 Z" fill="#d4443c"/></g></g>`);
  I.l6 = S(`${sh()}<rect x="22" y="30" width="72" height="50" rx="5" fill="#2b3440"/><rect x="27" y="35" width="62" height="40" rx="2" fill="#4f8fc0"/>
   <g fill="#ffffff"><rect class="ax-type d1" x="33" y="42" width="34" height="4" rx="2"/><rect class="ax-type d2" x="33" y="50" width="44" height="4" rx="2" opacity=".75"/><rect class="ax-type d3" x="33" y="58" width="26" height="4" rx="2" opacity=".6"/></g><rect class="ax-blink" x="62" y="57" width="2.5" height="7" fill="#fff"/>
   <path d="M14 80 H102 L96 90 H20 Z" fill="#9aa7b3"/><rect x="50" y="82" width="16" height="3" rx="1.5" fill="#6f7c88"/>
   <g><path d="M86 72 H104 V92 C104 98 100 100 95 100 C90 100 86 98 86 92 Z" fill="#d4443c"/><path d="M104 78 C112 78 112 90 104 90" stroke="#d4443c" stroke-width="3" fill="none"/>
    <path class="ax-rise d1" d="M91 66 C89 62 93 60 91 56" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/><path class="ax-rise d3" d="M98 66 C96 62 100 60 98 56" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/></g>`);
  I.l7 = S(`${sh()}<g class="ax-swing" style="transform-origin:30% 90%"><g transform="rotate(-25 50 70)"><rect x="47" y="10" width="8" height="52" rx="2" fill="#5e3818"/><rect x="44" y="6" width="14" height="12" rx="3" fill="#3d2410"/>
   <path d="M51 58 C36 58 32 70 38 78 C30 84 32 104 51 104 C70 104 72 84 64 78 C70 70 66 58 51 58 Z" fill="#e09a3a"/><circle cx="51" cy="80" r="6" fill="#3d2410"/><rect x="44" y="92" width="14" height="4" rx="2" fill="#3d2410"/><path d="M49 18 V92 M53 18 V92" stroke="#f3e5c0" stroke-width=".8"/></g></g>
   <g class="ax-ball"><circle cx="92" cy="88" r="16" fill="#fff"/><path d="M92 80 L99 85 L96 93 L88 93 L85 85 Z" fill="#222"/><path d="M92 80 V72 M99 85 L107 82 M96 93 L101 100 M88 93 L83 100 M85 85 L77 82" stroke="#222" stroke-width="1.6"/></g>
   <g class="ax-rise d2" fill="#ffd166"><path d="M98 40 V28 L106 26 V38" stroke="#ffd166" stroke-width="2" fill="none"/><circle cx="96" cy="40" r="3"/><circle cx="104" cy="38" r="3"/></g>`);
  I.l8 = S(`${sh()}<g class="ax-ring" style="transform-origin:50% 60%"><path d="M30 34 C24 26 28 16 38 18 Z M90 34 C96 26 92 16 82 18 Z" fill="#c9a24a"/><path d="M38 100 L32 108 M82 100 L88 108" stroke="#5e3818" stroke-width="4" stroke-linecap="round"/>
   <circle cx="60" cy="64" r="38" fill="#d4443c"/><circle cx="60" cy="64" r="31" fill="#fbf6ea"/><g fill="#5a4a3a"><circle cx="60" cy="38" r="2"/><circle cx="86" cy="64" r="2"/><circle cx="60" cy="90" r="2"/><circle cx="34" cy="64" r="2"/></g>
   <path class="ax-spin" d="M60 64 L60 42" stroke="#2a2a2a" stroke-width="3" stroke-linecap="round" style="transform-origin:50% 100%"/><path class="ax-spinslow" d="M60 64 L76 64" stroke="#2a2a2a" stroke-width="4" stroke-linecap="round" style="transform-origin:0% 50%"/><circle cx="60" cy="64" r="3.5" fill="#d4443c"/><rect x="56" y="20" width="8" height="8" rx="2" fill="#c9a24a"/></g>`);
  I.l9 = S(`${sh()}<g class="ax-bob"><path d="M46 52 C30 52 20 64 22 78 C24 92 38 98 50 92 C56 89 58 84 56 78 M46 52 C62 52 72 64 70 78 C68 92 54 98 42 92 C36 89 34 84 36 78 M30 64 C38 74 54 74 62 64" stroke="#a8622a" stroke-width="10" fill="none" stroke-linecap="round"/>
   <g fill="#fff"><circle cx="30" cy="80" r="1.6"/><circle cx="46" cy="58" r="1.6"/><circle cx="62" cy="82" r="1.6"/><circle cx="40" cy="90" r="1.6"/></g></g>
   <path d="M76 70 H106 L102 102 C102 106 98 108 94 108 H88 C84 108 80 106 80 102 Z" fill="#f6f1e6"/><path d="M106 78 C114 78 114 92 104 92" stroke="#f6f1e6" stroke-width="4" fill="none"/><ellipse cx="91" cy="71" rx="15" ry="3" fill="#6b3a1e"/>
   <path class="ax-rise d1" d="M86 62 C84 56 88 54 86 48" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".85"/><path class="ax-rise d3" d="M95 62 C93 56 97 54 95 48" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".85"/>`);
  I.l10 = S(`${sh(60, 48)}<path d="M4 106 H116" stroke="#6c6c6c" stroke-width="2.5"/>
   <g class="ax-slide"><path d="M10 100 V70 C10 62 16 58 24 58 H84 C100 58 112 72 114 90 L114 100 Z" fill="#f4f6f8"/><path d="M84 58 C100 58 112 72 114 90 H96 C92 78 88 66 84 58 Z" fill="#dfe5ea"/><path d="M10 88 H114" stroke="#d4443c" stroke-width="5"/>
    <g fill="#2a4363"><rect x="18" y="66" width="14" height="12" rx="2"/><rect x="36" y="66" width="14" height="12" rx="2"/><rect x="54" y="66" width="14" height="12" rx="2"/><path d="M88 64 C96 66 102 72 106 80 H92 Z"/></g>
    <g fill="#333"><circle class="ax-spin" cx="26" cy="102" r="5"/><circle class="ax-spin" cx="44" cy="102" r="5"/><circle class="ax-spin" cx="84" cy="102" r="5"/><circle class="ax-spin" cx="100" cy="102" r="5"/></g></g>
   <g class="ax-speed" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".7"><path d="M2 66 H-14 M4 76 H-20 M2 86 H-10"/></g>
   <g class="ax-pop d1" style="transform-origin:50% 100%"><rect x="30" y="14" width="46" height="22" rx="5" fill="#2e7d5a"/><text x="53" y="29" text-anchor="middle" font-family="Plus Jakarta Sans,system-ui,sans-serif" font-weight="800" font-size="10" fill="#fff">Berlin</text><path d="M53 36 V58" stroke="#888" stroke-width="2"/></g>`);
  I.l11 = S(`${sh()}<g class="ax-sunrise"><circle cx="86" cy="44" r="16" fill="#f7b733"/><g stroke="#f7b733" stroke-width="3" stroke-linecap="round"><path d="M86 18 V22 M86 66 V70 M60 44 H64 M108 44 H112 M68 26 L71 29 M101 59 L104 62 M104 26 L101 29 M71 59 L68 62"/></g></g>
   <rect x="16" y="30" width="58" height="76" rx="6" fill="#f8f2e4"/><rect x="34" y="24" width="22" height="10" rx="3" fill="#8a9aa8"/>
   <g stroke="#cdbd9a" stroke-width="2.4" stroke-linecap="round"><path d="M40 50 H64 M40 66 H62 M40 82 H58 M40 98 H60"/></g><g fill="none" stroke="#9aa7b3" stroke-width="2"><rect x="24" y="44" width="10" height="10" rx="2"/><rect x="24" y="60" width="10" height="10" rx="2"/><rect x="24" y="76" width="10" height="10" rx="2"/><rect x="24" y="92" width="10" height="10" rx="2"/></g>
   <g stroke="#2e9b5e" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path class="ax-check d1" d="M25 49 L29 53 L36 44" stroke-dasharray="18" stroke-dashoffset="0"/><path class="ax-check d2" d="M25 65 L29 69 L36 60" stroke-dasharray="18" stroke-dashoffset="0"/><path class="ax-check d3" d="M25 81 L29 85 L36 76" stroke-dasharray="18" stroke-dashoffset="18"/></g>`);
  I.l12 = S(`${sh()}<g class="ax-sway" style="transform-origin:50% 100%"><rect x="55" y="92" width="10" height="14" fill="#6b3a1e"/><path d="M60 22 L84 56 H72 L92 80 H74 L96 98 H24 L46 80 H28 L48 56 H36 Z" fill="#2f7a4c"/><path d="M60 22 L84 56 H72 L92 80 H74 L96 98 H60 Z" fill="#276741"/>
   <g><circle class="ax-tw d1" cx="52" cy="52" r="3" fill="#ffd166"/><circle class="ax-tw d2" cx="68" cy="64" r="3" fill="#ff6b6b"/><circle class="ax-tw d3" cx="46" cy="78" r="3" fill="#8fd3ff"/><circle class="ax-tw d1" cx="74" cy="86" r="3" fill="#ffd166"/><circle class="ax-tw d2" cx="58" cy="90" r="3" fill="#ff6b6b"/></g>
   <path class="ax-tw d2" d="M60 10 L63 18 L71 19 L65 24 L67 32 L60 28 L53 32 L55 24 L49 19 L57 18 Z" fill="#f2c230"/></g>
   <g class="ax-hop d3" style="transform-origin:50% 100%"><rect x="84" y="90" width="20" height="16" rx="2" fill="#d4443c"/><rect x="92" y="90" width="4" height="16" fill="#f2c230"/><path d="M94 90 C88 82 84 88 94 90 C104 88 100 82 94 90" stroke="#f2c230" stroke-width="2" fill="none"/></g>
   <g class="ax-hop d1" style="transform-origin:50% 100%"><rect x="14" y="94" width="18" height="12" rx="2" fill="#2f6fd6"/><rect x="21" y="94" width="4" height="12" fill="#fff"/></g>`);


  /* ---------- NATIJA va BO'LIM BANNERLARI (2-bosqich) ---------- */
  // Medal (natija 70–89%)
  I.medal = S(`${sh()}<path d="M44 14 L58 50 L48 54 L32 20 Z" fill="#2f6fd6"/><path d="M76 14 L62 50 L72 54 L88 20 Z" fill="#d4443c"/><path d="M44 14 L50 14 L62 46 L58 50 Z" fill="#5a8ee6"/>
   <g class="ax-swing" style="transform-origin:50% 0%"><circle cx="60" cy="74" r="28" fill="#e6a915"/><circle cx="60" cy="74" r="22" fill="#f5c542"/><circle cx="60" cy="74" r="22" fill="none" stroke="#d99a1e" stroke-width="2" stroke-dasharray="3 3"/>
    <path d="M60 60 L64 69 L74 70 L66.5 76.5 L69 86 L60 81 L51 86 L53.5 76.5 L46 70 L56 69 Z" fill="#fff6cf"/><path class="ax-shine" d="M44 64 L50 62 L46 88 L42 82 Z" fill="#fff" opacity=".45"/></g>
   <g fill="#fff3b0"><path class="ax-tw d1" d="M20 40 L22 46 L28 48 L22 50 L20 56 L18 50 L12 48 L18 46 Z"/><path class="ax-tw d3" d="M100 44 L101.5 48.5 L106 50 L101.5 51.5 L100 56 L98.5 51.5 L94 50 L98.5 48.5 Z"/></g>`);
  // Nihol (natija <70%): o'sish
  I.sprout = S(`${sh()}<path d="M36 82 H84 L78 106 C77 109 74 110 71 110 H49 C46 110 43 109 42 106 Z" fill="#c2643a"/><rect x="32" y="76" width="56" height="10" rx="3" fill="#d9774a"/><ellipse cx="60" cy="80" rx="24" ry="3.5" fill="#5a3a24"/>
   <g class="ax-sway" style="transform-origin:50% 100%"><path d="M60 80 C60 64 60 52 60 40" stroke="#4d9a4a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g class="ax-pop d1" style="transform-origin:100% 100%"><path d="M60 58 C48 58 38 50 36 38 C50 36 60 44 60 58 Z" fill="#6cc070"/><path d="M60 58 C52 52 46 46 40 40" stroke="#4d9a4a" stroke-width="1.5" fill="none"/></g>
    <g class="ax-pop d2" style="transform-origin:0% 100%"><path d="M60 48 C72 48 84 40 86 26 C70 24 60 34 60 48 Z" fill="#7fd37f"/><path d="M60 48 C68 42 76 34 82 28" stroke="#4d9a4a" stroke-width="1.5" fill="none"/></g></g>
   <g class="ax-rise d2"><path d="M92 62 C92 56 98 50 98 50 C98 50 104 56 104 62 C104 66 101 68 98 68 C95 68 92 66 92 62 Z" fill="#8fd3ff"/></g><g class="ax-rise d3"><path d="M18 52 C18 47 23 42 23 42 C23 42 28 47 28 52 C28 55 26 57 23 57 C20 57 18 55 18 52 Z" fill="#8fd3ff"/></g>`);
  // Takrorlash: kartochkalar + aylanma o'q
  I.review = S(`${sh()}<g class="ax-spinslow" style="transform-origin:50% 50%"><path d="M60 18 A42 42 0 0 1 100 48" stroke="#ffd166" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M104 40 L101 54 L90 46 Z" fill="#ffd166"/>
    <path d="M60 102 A42 42 0 0 1 20 72" stroke="#8fd3ff" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M16 80 L19 66 L30 74 Z" fill="#8fd3ff"/></g>
   <g transform="rotate(-10 60 62)"><rect x="34" y="38" width="44" height="54" rx="6" fill="#e9e1cf"/></g><g class="ax-bob"><g transform="rotate(6 62 60)"><rect x="40" y="34" width="44" height="54" rx="6" fill="#fbf6ea"/>
    <text x="62" y="62" text-anchor="middle" font-family="Noto Serif,Georgia,serif" font-size="13" font-weight="700" fill="#d4443c">die</text><text x="62" y="76" text-anchor="middle" font-family="Plus Jakarta Sans,system-ui,sans-serif" font-size="9" font-weight="700" fill="#555">Katze</text><text x="62" y="50" text-anchor="middle" font-size="11">🐱</text></g></g>`);

  /* ---------- HERO: tungi Alp + qal'a + ko'l, 900×260 ---------- */
  const stars = [[60, 30], [140, 60], [220, 22], [300, 48], [380, 18], [460, 40], [520, 70], [600, 26], [680, 52], [760, 20], [830, 44], [110, 96], [250, 88], [420, 80], [560, 104], [870, 90]]
    .map(([x, y], i) => `<circle class="hs-st" cx="${x}" cy="${y}" r="${i % 3 ? 1.3 : 2}" style="animation-delay:${(i * .37 % 3).toFixed(2)}s"/>`).join('');
  const castle = `<g class="hs-cs">
   <rect x="620" y="128" width="96" height="58" fill="var(--hc1)"/><rect x="600" y="140" width="24" height="46" fill="var(--hc2)"/><rect x="712" y="134" width="22" height="52" fill="var(--hc2)"/><rect x="650" y="96" width="20" height="90" fill="var(--hc1)"/><rect x="684" y="108" width="16" height="78" fill="var(--hc2)"/>
   <path d="M598 141 L612 112 L626 141 Z M710 135 L723 104 L736 135 Z M648 97 L660 60 L672 97 Z M682 109 L692 80 L702 109 Z M618 129 L668 104 L718 129 Z" fill="var(--hr)"/>
   <path d="M660 60 V48" stroke="var(--hr)" stroke-width="2"/><path class="hs-fl" d="M660 48 L672 52 L660 56 Z" fill="#d8453a"/>
   <g class="hs-win" fill="#ffcf5a"><rect x="630" y="140" width="5" height="8" rx="2.5"/><rect x="644" y="140" width="5" height="8" rx="2.5" style="animation-delay:1.3s"/><rect x="676" y="140" width="5" height="8" rx="2.5"/><rect x="690" y="140" width="5" height="8" rx="2.5" style="animation-delay:2.1s"/><rect x="657" y="112" width="5" height="9" rx="2.5" style="animation-delay:.6s"/><rect x="657" y="128" width="5" height="9" rx="2.5"/><rect x="608" y="152" width="4" height="7" rx="2"/><rect x="720" y="146" width="4" height="7" rx="2" style="animation-delay:1.8s"/><rect x="689" y="120" width="4" height="7" rx="2"/><rect x="640" y="160" width="5" height="8" rx="2.5" style="animation-delay:2.6s"/><rect x="684" y="160" width="5" height="8" rx="2.5"/></g>
   <rect x="660" y="168" width="10" height="18" rx="5" fill="#2a1f18"/></g>`;
  const trees = (y, c, n, x0, dx, s) => Array.from({ length: n }, (_, i) => { const x = x0 + i * dx + (i * 37 % 11), h = s * (1 + (i * 13 % 5) / 10); return `<path d="M${x} ${y} L${x + h * .35} ${y} L${x} ${y - h} L${x - h * .35} ${y} Z" fill="${c}"/>` }).join('');
  I.hero = S(`<defs><linearGradient id="hsSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--hs1)"/><stop offset=".6" style="stop-color:var(--hs2)"/><stop offset="1" style="stop-color:var(--hs3)"/></linearGradient>
   <linearGradient id="hsLake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--hl1)"/><stop offset="1" style="stop-color:var(--hl2)"/></linearGradient>
   <radialGradient id="hsMoon"><stop offset="0" style="stop-color:var(--hmg)" stop-opacity=".55"/><stop offset="1" style="stop-color:var(--hmg)" stop-opacity="0"/></radialGradient></defs>
   <rect x="-200" width="1300" height="260" fill="url(#hsSky)"/><g class="hs-stars" fill="#fff">${stars}</g>
   <circle class="hs-glow" cx="790" cy="62" r="70" fill="url(#hsMoon)"/><circle cx="790" cy="62" r="24" style="fill:var(--hmn)"/><g class="hs-cr" fill="#000" opacity=".08"><circle cx="782" cy="56" r="5"/><circle cx="797" cy="70" r="3.5"/><circle cx="798" cy="54" r="2.5"/></g>
   <path d="M0 170 L80 110 L140 140 L220 80 L300 135 L380 95 L470 150 L560 90 L640 120 L720 70 L800 118 L900 88 V200 H0 Z" style="fill:var(--hm1)"/>
   <path d="M220 80 L244 98 L232 96 L222 104 L212 95 L200 96 Z M380 95 L400 110 L388 108 L378 114 L370 107 Z M560 90 L582 106 L570 104 L560 110 L550 104 L540 105 Z M720 70 L746 88 L732 86 L722 94 L712 86 L700 86 Z" fill="#f4f6fb" opacity=".85"/>
   <path d="M0 196 L70 150 L150 176 L240 132 L330 170 L420 140 L520 180 L600 150 L700 176 L790 140 L900 168 V220 H0 Z" style="fill:var(--hm2)"/>
   ${castle}<path d="M560 186 C600 176 650 172 700 176 C740 178 770 184 800 192 V214 H560 Z" style="fill:var(--hm3)"/>
   <g style="fill:var(--ht)">${trees(204, 'var(--ht)', 14, 10, 40, 26)}${trees(206, 'var(--ht)', 7, 560, 50, 30)}</g>
   <g class="hs-vil"><rect x="120" y="186" width="18" height="14" style="fill:var(--hm3)"/><path d="M118 187 L129 178 L140 187 Z" style="fill:var(--hm3)"/><rect x="126" y="190" width="4" height="5" fill="#ffcf5a"/><rect x="150" y="190" width="14" height="10" style="fill:var(--hm3)"/><path d="M148 191 L157 184 L166 191 Z" style="fill:var(--hm3)"/><rect x="155" y="193" width="3" height="4" fill="#ffcf5a"/></g>
   <rect y="204" width="900" height="56" fill="url(#hsLake)"/>
   <g opacity=".22" transform="matrix(1 0 0 -1 0 412)">${castle}</g>
   <g class="hs-wv" stroke="#ffffff" stroke-linecap="round" opacity=".35"><path d="M600 222 H660 M690 230 H760 M630 240 H700 M740 216 H790" stroke-width="2"/><path d="M780 226 H800 M770 236 H810" stroke="#fff6c8" stroke-width="2.5"/><path d="M90 230 H150 M220 242 H300 M380 226 H440" stroke-width="1.6"/></g>`, '0 0 900 260').replace('<svg ', '<svg preserveAspectRatio="xMaxYMid slice" ');

  // fill="var(..)" atribut sifatida ishlamaydi — style ga o'tkazamiz
  for (const k in I) I[k] = I[k].replace(/ (fill|stroke)="(var\(--[a-z0-9]+\))"/g, ' style="$1:$2"');
  window.ILL = I;
})();
