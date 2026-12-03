---
id: floyd
station: Floyd–Warshall
title: Floyd–Warshall: barcha juftliklar orasidagi masofalar
sub: Uch qatorli DP, sikllar tartibi nega muhim, yo'lni tiklash, tranzitiv yopilma va qirralarni qo'shib/olib borish.
line: sp
level: 2
time: 40
prereq: bellman
algos: floyd
keys: floyd warshall all pairs transitive closure barcha juftliklar matritsa
problems: cses-1672, lc-1334, lc-1462, lc-399, cf-295B, cf-25C
---
## DP sifatida

`d_k[i][j]` — `i` dan `j` gacha eng qisqa yo'l uzunligi, agar oraliq uchlar faqat `{1, …, k}` dan olinsa. Bunday yo'l yo `k` dan o'tmaydi, yo `k` dan aynan bir marta o'tadi va ikki bo'lakka bo'linadi:

```formula
d_k[i][j] = min( d_{k−1}[i][j],  d_{k−1}[i][k] + d_{k−1}[k][j] )
```

`d_0` — to'g'ridan-to'g'ri qirralar matritsasi, `d_n` — javob. `k`-qatlamni hisoblashda `k`-satr va `k`-ustun o'zgarmaydi (`d[i][k] + d[k][k] = d[i][k]`, chunki `d[k][k] = 0`), shuning uchun bitta matritsa ustida «joyida» hisoblash mumkin.

```text
for k in 1..n:
    for i in 1..n:
        for j in 1..n:
            d[i][j] = min(d[i][j], d[i][k] + d[k][j])
```

Murakkablik `O(n³)`, xotira `O(n²)`. `n ≤ 500` da Java uchun bemalol.

:::tuzoq
`k` sikli **eng tashqarida** bo'lishi shart. `i, j, k` tartibida yozilsa, `d[i][j]` hisoblanayotganda `d[i][k]` va `d[k][j]` hali yakuniy emas — algoritm noto'g'ri javob beradi. Bu juda ko'p uchraydigan xato, chunki tartib «tabiiy» ko'rinmaydi.
:::

@code floyd CSES 1672 «Shortest Routes II». Kirish: `n m q`, yo'naltirilmagan qirralar va `q` ta so'rov `a b`. Chiqish: har so'rovga masofa yoki −1.

:::tuzoq
Python da `n = 500` uchun uchta ichma-ich sikl `1.25·10⁸` amal — oddiy Python da bir necha soniya. Kodda ichki siklni tezlashtiruvchi kichik usullar bor (`dk = d[k]`, `di = d[i]`, `∞` qatorlarni o'tkazib yuborish), lekin baribir PyPy kerak. Java da ~0.3 soniya.
:::

@viz floyd Matritsada qaysi katak qaysi ikki katak orqali yangilanayotganini kuzating. Joriy `k` uch sariq.

## Qo'shimcha imkoniyatlar

**Yo'lni tiklash.** `nxt[i][j]` — `i` dan `j` ga eng qisqa yo'ldagi birinchi qadam. Boshida qirra bo'lsa `nxt[i][j] = j`. Yangilanishda `nxt[i][j] = nxt[i][k]`. Yo'l: `i, nxt[i][j], nxt[nxt[i][j]][j], …`.

**Manfiy sikl.** Floyd manfiy vaznlar bilan ham ishlaydi. Algoritmdan keyin `d[i][i] < 0` bo'lsa, `i` manfiy siklda yotadi. `i → j` yo'li manfiy siklga «tegsa» (biror `t` uchun `d[i][t] < ∞`, `d[t][t] < 0`, `d[t][j] < ∞`), masofa `−∞`.

**Tranzitiv yopilma.** `reach[i][j] |= reach[i][k] & reach[k][j]` — «`i` dan `j` ga yetish mumkinmi». Bitset bilan `O(n³ / 64)` — `n = 2000` gacha ishlaydi (LeetCode 1462).

**Minimax yo'l.** `min` va `+` o'rniga `min` va `max`: yo'ldagi eng katta qirrani minimallashtirish.

:::olimp Floydning ichki tuzilishidan foydalanish
**Qirra qo'shish** (CF 25C): yangi `(a, b, c)` qirra qo'shilganda hamma juftlarni `O(n²)` da yangilash yetadi: `d[i][j] = min(d[i][j], d[i][a] + c + d[b][j], d[i][b] + c + d[a][j])`.

**Uchlarni olib tashlash** (CF 295B): uchlar birma-bir o'chirilib, har safar qolganlar orasidagi masofalar yig'indisi so'raladi. Teskari tartibda o'ylang — uchlarni `k` sifatida **qo'shib** boramiz. Floydning tashqi sikli aynan «oraliq uch sifatida ruxsat berilgan to'plamni kengaytirish».
:::

```quiz
? Floyd–Warshall sikllarini qaysi tartibda yozish kerak?
+ k tashqarida, keyin i, keyin j
- i, j, k
- i, k, j
- Tartib muhim emas
= DP qatlamlari k bo'yicha. i va j ning tartibi muhim emas, lekin k tashqarida bo'lishi shart.

? n = 400, q = 10⁵ juftlik uchun masofa so'ralgan. Eng qulay yondashuv?
+ Bir marta Floyd–Warshall, keyin har so'rov O(1)
- Har so'rovga Dijkstra
- Har so'rovga BFS
- Bellman–Ford
= 400³ = 6.4·10⁷ amal, keyin so'rovlar bepul.

? Algoritmdan keyin d[3][3] = −2. Bu nimani bildiradi?
- 3 dan 3 ga yo'l yo'q
+ 3-uch manfiy siklda
- Xato — d[i][i] doim 0
- Graf yo'naltirilmagan
= O'zidan o'ziga manfiy yo'l faqat manfiy sikl orqali mumkin.

? Floydning xotirasi qancha?
- O(n)
+ O(n²)
- O(n³)
- O(n + m)
= Bitta n × n matritsa joyida yangilanadi.
```
