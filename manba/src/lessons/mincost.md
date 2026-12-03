---
id: mincost
station: Min-cost flow
title: Eng arzon maksimal oqim
sub: Qirralarda narx, ketma-ket eng qisqa ko'paytiruvchi yo'llar, SPFA va potensiallar, tayinlash masalasi.
line: flow
level: 3
time: 50
prereq: flow, bellman
algos: maxflow
keys: min cost max flow mcmf spfa potentials assignment problem eng arzon oqim
problems: cf-863F, cf-277E
---
## Masala

Har qirrada sig'im `c(e)` va birlik oqim **narxi** `w(e)` bor. Maksimal oqimlar ichidan umumiy narxi `Σ f(e) · w(e)` eng kichigini toping. (Yoki aniq `F` birlik oqimni eng arzon yuborish.) Bu **min-cost max-flow** (MCMF) — tayinlash, transport va «resurslarni taqsimlash» masalalarining umumiy modeli.

## Ketma-ket eng qisqa yo'llar

Algoritm Ford–Fulkerson ga o'xshaydi, faqat ko'paytiruvchi yo'l sifatida **narx bo'yicha eng qisqasi** olinadi:

```text
while qoldiq tarmoqda s → t yo'l bor:
    p = narx bo'yicha eng qisqa ko'paytiruvchi yo'l
    b = p dagi eng kichik qoldiq sig'im
    p bo'ylab b birlik yuborish;  narx += b · cost(p)
```

Qoldiq tarmoqda teskari qirraning narxi **manfiy**: `−w(e)` — oqimni qaytarsak, to'langan narx qaytadi. Shuning uchun eng qisqa yo'lni topishda **manfiy qirralar** bor — oddiy Dijkstra ishlamaydi. Boshlang'ich narxlar manfiy bo'lmasa, qoldiq tarmoqda manfiy **sikl** paydo bo'lmaydi (har qadamda oqim optimal saqlanadi), shuning uchun Bellman–Ford yoki uning navbatli varianti **SPFA** ishlatiladi.

:::isbot Nega javob optimal (g'oya)
Oqim `F` birlik qiymati uchun eng arzon ⇔ qoldiq tarmoqda manfiy sikl yo'q (manfiy sikl bo'lsa, u bo'ylab oqimni aylantirib narxni kamaytirish mumkin edi). Boshida oqim 0 — sikl yo'q. Eng qisqa yo'l bo'ylab ko'paytirish bu xossani saqlaydi: yangi teskari qirralar eng qisqa yo'llar daraxtida yotadi va ular bilan hosil bo'lgan sikllar manfiy bo'lmaydi.
:::

Murakkablik `O(F · n · m)` (SPFA ning eng yomon bahosi bilan). Olimpiada masalalarida `n` bir necha yuz va `F` kichik bo'ladi — bemalol yetadi.

@code mcmf Kirish: `n m` va `a b c w` — sig'im `c`, birlik narx `w`. Manba 1, oqim n. Chiqish: maksimal oqim va uning minimal narxi.

:::maslahat Potensiallar (Johnson)
Har uchga potensial `φ(v)` (oldingi qadamdagi masofa) berib, qirra narxini `w'(u, v) = w(u, v) + φ(u) − φ(v)` ga almashtirsak, qoldiq tarmoqdagi hamma narxlar manfiy bo'lmay qoladi va Dijkstra ishlatsa bo'ladi — `O(F · m log n)`. Katta `F` yoki katta graflarda shu variant kerak.
:::

## Tayinlash masalasi

`n` ishchi va `n` ish, `cost[i][j]` — `i` ishchi `j` ishni bajarish narxi. Har ishchiga bitta ish, umumiy narx minimal. Tarmoq: `s → ishchi` (1, 0), `ishchi → ish` (1, `cost`), `ish → t` (1, 0). MCMF javobi — minimal narx. `n ≤ 500` uchun Vengriya algoritmi `O(n³)` tezroq, lekin MCMF umumiyroq: cheklangan sig'imlar, «ko'pi bilan `k` ta ish» kabi shartlar oson qo'shiladi.

:::olimp Narx funksiyasi qavariq bo'lsa
«Qiymat `x` ning `k` marta ishlatilishi `k²` turadi» (CF 863F «Almost Permutation»). Qavariq narxni oddiy qirralarga bo'ling: `k`-chi ishlatish narxi `k² − (k − 1)² = 2k − 1`, ya'ni sig'imi 1 va narxlari `1, 3, 5, …` bo'lgan parallel qirralar. Narxlar o'suvchi bo'lgani uchun MCMF ularni to'g'ri tartibda ishlatadi.
:::

```quiz
? Qoldiq tarmoqda teskari qirraning narxi qanday?
- 0
- w(e)
+ −w(e)
- ∞
= Oqimni qaytarish to'langan narxni qaytaradi.

? Nega MCMF da oddiy Dijkstra (potensiallarsiz) ishlatib bo'lmaydi?
+ Qoldiq tarmoqda manfiy narxli teskari qirralar bor
- Graf yo'naltirilgan bo'lgani uchun
- Sig'imlar butun emas
- Dijkstra oqimni topmaydi
= Manfiy qirralar Dijkstraning invariantini buzadi. Potensiallar bilan narxlar manfiy bo'lmay qoladi.

? Oqim optimal (eng arzon) ekanining zarur va yetarli sharti?
- Qoldiq tarmoqda s → t yo'l yo'q
+ Qoldiq tarmoqda manfiy narxli sikl yo'q
- Hamma qirralar to'yingan
- Narxlar musbat
= Manfiy sikl bo'ylab oqimni aylantirib narxni kamaytirish mumkin bo'lardi.

? k-chi ishlatish k² turadigan qavariq narxni qanday modellash mumkin?
- Bitta qirra, narxi k²
+ Sig'imi 1, narxlari 1, 3, 5, … bo'lgan parallel qirralar
- Narxlari 1, 4, 9, … bo'lgan qirralar
- Bunday narxni modellab bo'lmaydi
= Farqlar 2k − 1: yig'indisi aynan k². Narxlar o'sgani uchun arzonroqlari oldin ishlatiladi.
```
