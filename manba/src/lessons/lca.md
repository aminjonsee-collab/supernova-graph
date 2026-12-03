---
id: lca
station: LCA
title: LCA va binary lifting
sub: Eng yaqin umumiy ajdod, k-chi ajdod, masofa so'rovlari, yo'ldagi maksimum va daraxtda farq massivi.
line: tree
level: 2
time: 55
prereq: trees
algos: lca
keys: lowest common ancestor binary lifting kth ancestor ajdod sparse table euler
problems: cses-1687, cses-1688, cses-1135, cses-1136, lc-1483, cf-191C, cf-1328E, cf-609E, lc-2846, cf-208E
---
## Masala

Ildizlangan daraxtda ikki uch `u` va `v` ning **eng yaqin umumiy ajdodi** (LCA) — ikkalasining ham ajdodi bo'lgan eng chuqur uch. LCA bilan daraxtdagi deyarli har qanday yo'l so'rovi yechiladi, chunki `u–v` yo'li aynan `u → lca → v`.

```formula
dist(u, v) = depth[u] + depth[v] − 2 · depth[lca(u, v)]
```

Sodda usul — chuqurroq uchni otasiga ko'tarib tenglashtirish, keyin ikkalasini birga ko'tarish — har so'rovga `O(n)`. Zanjirsimon daraxtda `2·10⁵` so'rov uchun `4·10¹⁰` amal.

## Binary lifting

`up[j][v]` — `v` dan `2^j` qadam yuqoridagi ajdod. Jadval rekursiv to'ldiriladi:

```formula
up[0][v] = par[v]          (ildiz uchun o'zi)
up[j][v] = up[j−1][ up[j−1][v] ]      — 2^j = 2^(j−1) + 2^(j−1)
```

Jadval `O(n log n)` vaqt va xotira oladi. **k-chi ajdod**: `k` ni ikkilik sanoqda yozamiz va har 1-bit uchun mos sakrash qilamiz — `O(log n)`.

**LCA so'rovi** ikki bosqichda:

1. Chuqurroq uchni `depth[u] − depth[v]` qadam ko'tarib, chuqurliklarni tenglashtiramiz. Agar endi `u = v` — javob tayyor.
2. `j` ni kattadan kichikka: agar `up[j][u] ≠ up[j][v]`, ikkalasini ham `2^j` qadam ko'taramiz. Oxirida `u` va `v` — LCA ning ikki xil bolasi, javob `up[0][u]`.

:::isbot Nega ikkinchi bosqich to'g'ri
Invariant: `u ≠ v` va ular bir chuqurlikda, demak LCA ikkalasidan ham qat'iy yuqorida. `up[j][u] = up[j][v]` bo'lsa, `2^j` qadamda umumiy ajdodga yetamiz — bu LCA yoki undan yuqori, shuning uchun sakramaymiz. Farq qilsa, ikkalasi hali LCA dan pastda — sakrash xavfsiz. Kattadan kichikka yurish LCA gacha bo'lgan masofani (minus bir) ikkilik sanoqda «yig'adi», chunki har darajadagi sakrash ko'pi bilan bir marta kerak bo'ladi.
:::

@code lca CSES 1135 «Distance Queries». Kirish: `n q`, daraxt qirralari va `q` ta `a b` so'rov. Chiqish: har so'rov uchun masofa.

@viz lca `up` jadvali qatorma-qator to'ladi, keyin so'rovda sakrashlar sariq yo'l bilan ko'rsatiladi. Yon paneldan `u` va `v` ni o'zgartiring.

:::tuzoq
`LOG` ni kichik olsangiz, chuqur daraxtda sakrashlar yetmaydi: `2^LOG > n` bo'lishi kerak. `n ≤ 2·10⁵` uchun `LOG = 18`. Ildizning otasi sifatida 0 emas, **ildizning o'zini** yozing — shunda «ildizdan yuqoriga sakrash» ildizda qoladi va massivdan tashqariga chiqilmaydi.
:::

## Boshqa usullar

- **Euler tour + sparse table**: DFS da har kirish va qaytishda uchni yozamiz (`2n − 1` uzunlik). `lca(u, v)` — `u` va `v` birinchi uchragan joylar orasidagi eng kichik chuqurlikli uch. Sparse table bilan `O(n log n)` tayyorlash, so'rov **`O(1)`**. So'rovlar `10⁶` dan ko'p bo'lsa foydali.
- **tin/tout bilan ajdod tekshiruvi**: `u` — `v` ning ajdodi ⇔ `tin[u] ≤ tin[v]` va `tout[v] ≤ tout[u]`. Binary lifting ning birinchi bosqichini shu tekshiruv bilan almashtirish mumkin.
- **Oflayn Tarjan** DSU bilan: barcha so'rovlar oldindan ma'lum bo'lsa, bitta DFS da `O((n + q) α(n))`.

## Yo'ldagi agregatlar

`up[j][v]` bilan birga `mx[j][v]` — shu `2^j` qadamdagi qirralar maksimumini saqlang: `mx[j][v] = max(mx[j−1][v], mx[j−1][up[j−1][v]])`. LCA so'rovidagi har sakrashda maksimum yig'iladi. Bu **«shu qirra bilan MST»** masalasining kaliti (CF 609E): MST + `w` − (MST dagi `u–v` yo'lidagi eng og'ir qirra). Xuddi shunday minimum, yig'indi, gcd.

:::olimp Daraxtda farq massivi
«Har yo'l `a–b` dagi uchlarga 1 qo'shing, oxirida har uchdagi qiymatni chiqaring» (CSES 1136). `cnt[a]++`, `cnt[b]++`, `cnt[lca]--`, `cnt[par[lca]]--`, keyin pastdan yuqoriga qism daraxt yig'indisi. Qirralar uchun (qirra pastki uchida saqlanadi): `cnt[a]++`, `cnt[b]++`, `cnt[lca] −= 2` (CF 191C). Bu daraxtdagi «oraliqqa qo'shish» ning eng arzon usuli.
:::

```quiz
? n = 10⁵ uchli daraxtda binary lifting uchun LOG kamida nechta bo'lishi kerak?
- 10
+ 17
- 100
- 10⁵
= 2¹⁷ = 131 072 > 10⁵ − 1 — eng uzun sakrash ham sig'adi.

? depth[u] = 9, depth[v] = 4. Birinchi bosqichda u ni necha qadam ko'taramiz va qaysi sakrashlar bilan?
- 5 qadam: 2⁴ + 2⁰
+ 5 qadam: 2² + 2⁰
- 4 qadam: 2²
- 9 qadam
= Farq 5 = 101₂: avval 1 qadam, keyin 4 qadam (yoki teskari tartibda).

? Ikkinchi bosqich oxirida u ≠ v. Javob qaysi?
- u
- v
+ up[0][u]
- up[LOG−1][u]
= Ikkinchi bosqich u va v ni LCA ning bevosita bolalarigacha ko'taradi.

? Har yo'l a–b ning uchlariga 1 qo'shish uchun farq massivida nima yoziladi?
+ cnt[a]++, cnt[b]++, cnt[lca]--, cnt[par[lca]]--
- cnt[a]++, cnt[b]--
- cnt[lca] += 2
- cnt[a]++, cnt[b]++, cnt[lca] −= 2
= Qism daraxt yig'indisida lca ikki marta sanaladi; bittasini lca da, ikkinchisini uning otasida olib tashlaymiz. Oxirgi variant qirralar uchun to'g'ri.
```
