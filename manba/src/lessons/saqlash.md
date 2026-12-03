---
id: saqlash
station: Saqlash
title: Grafni saqlash va o'qish
sub: Qo'shnilik matritsasi, qo'shnilik ro'yxati, qirralar ro'yxati va CSR. Qaysi birini qachon tanlash, kirishni tez o'qish.
line: base
level: 1
time: 35
prereq: asoslar
algos:
keys: adjacency list matrix edge list csr input qo'shnilik
problems: lc-1971, lc-547, cses-1192
---
## Uch xil ko'rinish

Misol uchun 5 ta uchli yo'naltirilmagan grafni olamiz. Qirralar: (1,2), (1,3), (2,3), (2,4), (3,5), (4,5).

**Qo'shnilik matritsasi** — `n × n` jadval. Qirra bo'lsa `A[i][j] = 1` (vaznli grafda — vazn), aks holda 0. Yo'naltirilmagan grafda matritsa simmetrik.

```text
    1 2 3 4 5
1   0 1 1 0 0
2   1 0 1 1 0
3   1 1 0 0 1
4   0 1 0 0 1
5   0 0 1 1 0
```

**Qo'shnilik ro'yxati** — har uch uchun uning qo'shnilari ro'yxati. Yo'naltirilmagan grafda har qirra ikki marta yoziladi, shuning uchun ro'yxatlar uzunligi yig'indisi `2m`.

```text
1: 2 3
2: 1 3 4
3: 1 2 5
4: 2 5
5: 3 4
```

**Qirralar ro'yxati** — shunchaki `(u, v, w)` uchliklar massivi. Qo'shnilarni tez topib bo'lmaydi, lekin hamma qirralarni saralash yoki ketma-ket ko'rib chiqish kerak bo'lsa (Kruskal, Bellman–Ford), aynan shu ko'rinish kerak.

| Amal | Matritsa | Ro'yxat | Qirralar ro'yxati |
|---|---|---|---|
| Xotira | `O(n²)` | `O(n + m)` | `O(m)` |
| `u–v` qirra bormi? | `O(1)` | `O(deg u)` | `O(m)` |
| `u` ning qo'shnilarini aylanish | `O(n)` | `O(deg u)` | `O(m)` |
| BFS yoki DFS | `O(n²)` | `O(n + m)` | — |
| Qirralarni saralash | — | — | `O(m log m)` |

:::maslahat
Qoida oddiy: deyarli har doim qo'shnilik ro'yxati. Matritsa faqat `n ≤ 2000` atrofida va graf zich bo'lsa yoki `O(1)` da «qirra bormi?» savoli juda ko'p so'ralsa (Floyd–Warshall, tranzitiv yopilma). `n = 10⁵` uchun matritsa `10¹⁰` katak — xotiraga sig'maydi.
:::

## Qo'shnilik ro'yxati: Java va Python

Quyidagi dastur grafni o'qib, har uchning darajasi va qo'shnilarini chiqaradi. Java versiyasi ikki usulni ko'rsatadi: `List<List<Integer>>` va CSR (pastda). Kiritish bo'limi yig'ilgan — kerak bo'lsa oching. Keyingi barcha darslarda shu shablon ishlatiladi.

@code graph_input Kirish: `n m`, keyin `m` qatorda `u v` (1 dan raqamlangan). Chiqish: har uch uchun darajasi va qo'shnilari kiritish tartibida.

Python da `[[] for _ in range(n + 1)]` yozing. `[[]] * (n + 1)` **xato**: u bitta ro'yxatga `n + 1` ta havola yaratadi va hamma uchning qo'shnilari bir joyga yoziladi.

## CSR: siqilgan ro'yxat

Java da `List<List<Integer>>` qulay, lekin har son `Integer` ob'ekti bo'lib saqlanadi (boxing). `n, m ≈ 10⁶` bo'lganda bu sezilarli sekinlashtiradi va ko'p xotira oladi. **CSR** (compressed sparse row) hamma qo'shnilarni bitta `int[]` massivga joylaydi:

1. Har uchning darajasini `start[v + 1]` ga sanang.
2. Prefiks yig'indi: endi `v` ning qo'shnilari `adj[start[v] .. start[v + 1] − 1]` oralig'ida yotadi.
3. Qirralarni ikkinchi marta o'tib, `pos[v]++` ko'rsatkichi bilan joylang.

Natija ikki marta o'qish va uchta massiv. Bu usul (ba'zan «forward star» deb ataladi) oqim algoritmlarida `head/next/to` ko'rinishida ham uchraydi — u yerda qirralarni ro'yxatning boshiga qo'shish tartibi ishlatiladi.

## 0 dan yoki 1 dan raqamlash

:::tuzoq
Olimpiada kirishida uchlar deyarli doim 1 dan `n` gacha raqamlanadi. Ikki yo'l bor: massivni `n + 1` o'lchamda ochib, 0-indeksni ishlatmaslik (bu darsdagi barcha kodlar shunday), yoki o'qishda darhol `u--` qilish va chiqarishda `+ 1` qo'shish. Bitta dasturda ikkalasini aralashtirmang — eng ko'p uchraydigan xato aynan shu.
:::

## Yashirin graflar

Jadval masalalarida uchlar — kataklar. Katakni bitta son bilan belgilash qulay: `id = r · m + c`, orqaga `r = id / m`, `c = id % m`. Qo'shnilar yo'nalish massivlari bilan hisoblanadi:

```text
dr = {-1, 1, 0, 0}
dc = {0, 0, -1, 1}
for d in 0..3:
    nr = r + dr[d];  nc = c + dc[d]
    if 0 <= nr < n and 0 <= nc < m and grid[nr][nc] != '#':  ...
```

Ot yurishi uchun 8 ta juftlik, diagonal harakat uchun ham 8 ta. Holatlar grafida (keyingi «Holatlar grafi» darsi) uch — bir nechta sonlar to'plami, qirralar esa shart bo'yicha hisoblanadi.

## Kirishni tez o'qish

- **Java**: `Scanner` juda sekin — `2·10⁵` qatorda bir necha soniya ketadi. `BufferedReader` + `StringTokenizer` yetarli tez va o'qilishi oson. Chiqarish uchun `StringBuilder` yoki `PrintWriter`; oxirida `flush()`.
- **Python**: `input()` har qatorga alohida chaqiriladi va sekin. `sys.stdin.buffer.read().split()` hamma sonlarni bir marta o'qiydi, keyin ko'rsatkich bilan yuring. Chiqishni ro'yxatga yig'ib, `"\n".join(...)` bilan bir marta chiqaring.

:::maslahat
Shablonlar sahifasida ikkala tilda tayyor kirish-chiqish bloklari va grafni o'qish shabloni bor. Musobaqadan oldin ularni yod oling — yozish vaqtini tejaydi.
:::

```quiz
? n = 10⁵, m = 2·10⁵ bo'lgan grafda BFS uchun qaysi ko'rinish mos?
- Qo'shnilik matritsasi
+ Qo'shnilik ro'yxati
- Faqat qirralar ro'yxati
- Farqi yo'q
= Matritsa 10¹⁰ katak talab qiladi. Ro'yxat O(n + m) xotira va har uchning qo'shnilarini O(deg) da beradi.

? Python da `g = [[]] * (n + 1)` yozildi, keyin `g[1].append(2)`. Natija qanday?
- Faqat g[1] o'zgaradi
+ Hamma g[i] bir xil ro'yxatga ishora qiladi va hammasida 2 paydo bo'ladi
- Xato chiqadi
- g[2] ga 1 qo'shiladi
= Ko'paytirish bitta ro'yxat ob'ektiga n + 1 ta havola yaratadi. To'g'risi: [[] for _ in range(n + 1)].

? Yo'naltirilmagan grafda qo'shnilik ro'yxatlari uzunliklari yig'indisi nechaga teng?
- m
+ 2m
- n + m
- n²
= Har qirra ikkala uchning ro'yxatiga yoziladi.

? 500 × 800 jadvalda (r, c) katak uchun id = r · m + c. id = 2·800 + 17 bo'lsa, katak qaysi?
+ r = 2, c = 17
- r = 17, c = 2
- r = 2, c = 800
- r = 1, c = 17
= m = 800 — ustunlar soni. r = id / 800 = 2, c = id % 800 = 17.
```
