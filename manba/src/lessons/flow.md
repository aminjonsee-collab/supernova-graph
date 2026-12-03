---
id: flow
station: Maksimal oqim
title: Maksimal oqim va minimal kesim
sub: Qoldiq tarmoq, ko'paytiruvchi yo'llar, maksimal oqim = minimal kesim teoremasi, Edmonds–Karp va Dinic, modellashtirish usullari.
line: flow
level: 3
time: 65
prereq: bfs
algos: maxflow
keys: max flow min cut ford fulkerson edmonds karp dinic residual network oqim kesim
problems: cses-1694, cses-1695, cses-1711, cf-546E, cf-653D, cf-510E
---
## Masala

Yo'naltirilgan grafda har qirraning **sig'imi** `c(e) ≥ 0` bor. Manba `s` dan oqim `t` ga eng ko'p qancha «suv» oqizish mumkin? **Oqim** — har qirraga `0 ≤ f(e) ≤ c(e)` son, va `s`, `t` dan boshqa har uchda kirgan oqim chiqqaniga teng.

## Qoldiq tarmoq

Joriy oqimga yana qancha qo'shish mumkinligini **qoldiq tarmoq** ko'rsatadi. Har qirra `u → v` uchun:

- oldinga qoldiq: `c − f` (yana shuncha yuborish mumkin);
- teskari qoldiq `v → u`: `f` (shuncha oqimni «qaytarish» mumkin).

Teskari qirralar algoritmning eng muhim qismi: ular avvalgi noto'g'ri qarorni bekor qilish imkonini beradi.

**Ko'paytiruvchi yo'l** — qoldiq tarmoqda `s` dan `t` ga musbat sig'imli yo'l. Uning eng tor joyi `b` qadar oqimni oshirish mumkin: oldinga qirralarda `f += b`, teskari qirralarda `f −= b`.

**Ford–Fulkerson**: ko'paytiruvchi yo'l bor ekan — oqimni oshir.

## Maksimal oqim = minimal kesim

**Kesim** `(S, T)` — uchlarni `s ∈ S`, `t ∈ T` qilib ikkiga bo'lish. Sig'imi — `S` dan `T` ga yo'nalgan qirralar sig'imlari yig'indisi. Har qanday oqim istalgan kesimdan oshmaydi (hamma oqim kesimdan o'tishi kerak).

**Teorema.** Maksimal oqim qiymati = minimal kesim sig'imi.

:::isbot Isbot
Ford–Fulkerson tugaganda `t` ga ko'paytiruvchi yo'l yo'q. `S` — qoldiq tarmoqda `s` dan yetiladigan uchlar, `t ∉ S`. `S` dan `T` ga har asl qirra to'liq to'yingan (aks holda oldinga qoldiq bor va uning uchi `S` da bo'lardi), `T` dan `S` ga har qirrada oqim 0 (aks holda teskari qoldiq bor). Demak kesim orqali o'tgan oqim aynan kesim sig'imiga teng. Hech bir oqim kesimdan oshmagani uchun bu oqim maksimal, kesim esa minimal.
:::

Isbotning o'zi **minimal kesimni topish usuli**: maksimal oqimdan keyin qoldiq tarmoqda `s` dan BFS — yetilgan uchlar `S`, ulardan yetilmaganlarga ketgan qirralar — kesim (CSES 1695 «Police Chase»).

@viz maxflow Har qirra yorlig'i — oqim/sig'im. Ko'paytiruvchi yo'l sariq, teskari qirradan o'tish punktir. Oxirida minimal kesim qizil.

## Edmonds–Karp va Dinic

Ford–Fulkerson ixtiyoriy yo'l bilan sekin bo'lishi mumkin (butun sig'imlarda `O(m · F)`, `F` — javob). **Edmonds–Karp** har safar **eng qisqa** (BFS) yo'lni oladi: `O(n · m²)`, `F` ga bog'liq emas. Vizualizator shu algoritmni ko'rsatadi.

**Dinic** amalda eng ko'p ishlatiladi:

1. BFS bilan **qatlamli graf**: har uchga `level` — `s` dan qoldiq masofa.
2. Faqat `level` oshadigan qirralar bo'ylab DFS bilan **to'siq oqim** (blocking flow) yuboriladi: yo'l topilmay qolguncha.
3. Takrorlash.

Har fazada `t` gacha masofa qat'iy oshadi — fazalar ≤ `n`. Har fazada `it[v]` ko'rsatkichi «o'lik» qirralarni qayta ko'rmaslikni ta'minlaydi. Umumiy baho `O(n² · m)`, birlik sig'imli graflarda `O(m √m)`, ikki bo'lakli moslikda `O(m √n)`.

@code dinic CSES 1694 «Download Speed». Kirish: `n m` va `a b c` — sig'imli kabellar. Chiqish: 1 dan n ga maksimal tezlik.

Qirralar juft-juft saqlanadi: `e` va uning teskarisi `e ^ 1`. Bu indekslash usuli kodni ixcham qiladi.

:::tuzoq
Oqim qiymati `int` ga sig'masligi mumkin: 1000 ta qirra × `10⁹` sig'im. Java da `long`. Teskari qirrani **boshlang'ich sig'imi 0** bilan qo'shing (yo'naltirilmagan qirra bo'lsa — ikkala tomonga `c`). Va `it[v]` ni har fazada `head` ga qaytaring.
:::

## Modellashtirish

Oqimning asl kuchi — masalani to'g'ri tarmoqqa keltirish:

- **Kesishmaydigan yo'llar**: har qirra sig'imi 1 — maksimal oqim = qirra bo'yicha kesishmaydigan yo'llar soni. Yo'llarni tiklash: oqimli qirralar bo'ylab yurish (CSES 1711).
- **Uch sig'imi**: uchni ikkiga bo'ling `v_in → v_out` sig'imi `c(v)`; kiruvchi qirralar `v_in` ga, chiquvchilar `v_out` dan. Uch bo'yicha kesishmaydigan yo'llar uchun `c(v) = 1`.
- **Ko'p manba / ko'p oqim**: super-manba va super-oqim.
- **Taqsimlash** (CF 546E): «askarlar shahardan qo'shniga o'tadi» — ikki qatlamli tarmoq: `s → i` (boshlang'ich), `i → j'` (qo'shnilar va o'zi), `j' → t` (talab). Oqim talabga teng bo'lsa — javob bor.
- **Binary search + oqim** (CF 653D): «har ayiq `x` yuk ko'tarsa, `k` ta ayiq o'ta oladimi?» — sig'imlar `⌊c / x⌋`.

```quiz
? Maksimal oqimdan keyin qoldiq tarmoqda s dan yetiladigan uchlar to'plami nima beradi?
- Maksimal oqim yo'llarini
+ Minimal kesimning S tomonini
- Eng qisqa yo'lni
- Hech narsa
= Max-flow min-cut isbotining o'zi.

? Nega qoldiq tarmoqda teskari qirralar kerak?
- Graf yo'naltirilmagan bo'lgani uchun
+ Oldingi oqimni qisman qaytarib, boshqa yo'nalishga yuborish uchun
- BFS tezroq ishlashi uchun
- Faqat minimal kesim uchun
= Ularsiz ochko'z tanlov noto'g'ri bo'lib qolishi mumkin va algoritm maksimumga yetmaydi.

? Biror s–t kesimning sig'imi 10 ga teng. Maksimal oqim haqida nima deyish mumkin?
- U aynan 10
+ U 10 dan oshmaydi
- U kamida 10
- Hech narsa deyib bo'lmaydi
= Har qanday oqim istalgan kesimdan o'tadi, shuning uchun har kesim yuqori chegara. Tenglik faqat minimal kesimda.

? Uch bo'yicha kesishmaydigan yo'llarni qanday sanash mumkin?
+ Har uchni v_in → v_out (sig'im 1) ga bo'lib, maksimal oqim
- Har qirra sig'imini 2 qilib
- BFS bilan
- Floyd–Warshall bilan
= Uch sig'imi qirra sig'imiga aylanadi.
```
