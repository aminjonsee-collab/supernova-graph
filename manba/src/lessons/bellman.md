---
id: bellman
station: Bellman–Ford
title: Bellman–Ford va manfiy sikllar
sub: Manfiy vaznli qirralar, n − 1 raund isboti, manfiy siklni topish va tiklash, SPFA, farq cheklovlari.
line: sp
level: 2
time: 45
prereq: dijkstra
algos: bellman
keys: bellman ford negative cycle manfiy sikl spfa difference constraints
problems: cses-1673, cses-1197
---
## Algoritm

**Bellman–Ford** barcha qirralarni ketma-ket relaksatsiya qiladi va buni `n − 1` marta takrorlaydi. Navbat ham, heap ham yo'q — faqat qirralar ro'yxati.

```text
dist[*] = ∞;  dist[s] = 0
repeat n − 1 marta:
    for (u, v, w) in edges:
        if dist[u] != ∞ and dist[u] + w < dist[v]:
            dist[v] = dist[u] + w;  par[v] = u
```

Murakkablik `O(n · m)`. Dijkstradan ancha sekin, lekin **manfiy vaznlar bilan to'g'ri ishlaydi** va manfiy siklni aniqlaydi.

:::isbot Nega n − 1 raund yetadi
Manfiy sikl bo'lmasa, eng qisqa yo'l oddiy — unda ko'pi bilan `n − 1` ta qirra bor. Induksiya: `k`-raunddan keyin, ko'pi bilan `k` ta qirrali eng qisqa yo'li bor har uch uchun `dist` to'g'ri. `k`-raundda shu yo'lning oxirgi qirrasi `(u, v)` relaksatsiya qilinadi, `dist[u]` esa `k − 1`-raunddayoq to'g'ri edi. `k = n − 1` da hamma uchlar to'g'ri.
:::

Amalda raund hech narsani o'zgartirmasa, to'xtash mumkin — keyingi raundlar ham o'zgartirmaydi.

## Manfiy sikl

Yig'indisi manfiy sikl bo'lsa, unda aylanib yo'lni istalgancha qisqartirish mumkin — eng qisqa yo'l aniqlanmagan. Belgisi: **`n`-raundda ham** biror qirra relaksatsiya qilinadi.

Siklni tiklash: `n`-raundda yaxshilangan uch `x` siklning o'zida bo'lmasligi mumkin (siklga osilgan yo'lda bo'lishi mumkin). Shuning uchun `par` bo'yicha `n` marta orqaga yuramiz — endi albatta siklning ichidamiz. Keyin `par` bo'yicha yana yurib, `x` ga qaytguncha siklni yig'amiz.

:::maslahat Butun grafda manfiy sikl
Manbadan qat'i nazar istalgan manfiy siklni topish uchun boshida **hamma** `dist = 0` qiling. Bu go'yo barcha uchlarga 0 vaznli qirra yuborgan virtual manbaga teng.
:::

@code bellman_cycle CSES 1197 «Cycle Finding». Kirish: `n m` va yo'naltirilgan `a b c` (c manfiy bo'lishi mumkin). Chiqish: `YES` va manfiy sikl, yoki `NO`.

@viz bellman Har raundda qaysi qirralar yaxshilanishini ko'ring. Namunaviy grafda istalgan qirra vaznini kichraytirib manfiy sikl hosil qiling — u qizil bilan ko'rsatiladi.

## Manfiy sikl javobga ta'sir qiladimi?

:::olimp CSES 1673 «High Score»
Maqsad — 1 dan n gacha **eng katta** ballli yo'l. Vaznlarni teskari ishorali qilib, eng qisqa yo'lga keltiramiz. Endi manfiy sikl bo'lsa ham javob har doim −1 emas: sikl **1 dan yetiladigan** va **undan n ga yetiladigan** bo'lsagina ball cheksiz bo'ladi. Shuning uchun `n`-raundda yaxshilangan uchlarni belgilab, ulardan n ga yo'l borligini (teskari grafda n dan BFS yoki to'g'ri grafda ulardan BFS) tekshirish kerak.
:::

## SPFA

**SPFA** (Shortest Path Faster Algorithm) — Bellman–Ford ning navbatli varianti: faqat `dist` i o'zgargan uchlarning qirralarini qayta ko'rish. Tasodifiy graflarda ancha tez, lekin eng yomon holatda baribir `O(n · m)` va maxsus tuzilgan testlarda sekin. Manfiy siklni aniqlash uchun har uch necha marta navbatga kirganini sanang: `n` martadan ko'p bo'lsa — sikl. Min-cost flow darsida SPFA eng arzon ko'paytiruvchi yo'lni topish uchun ishlatiladi.

## Farq cheklovlari

Tengsizliklar tizimi `x_v − x_u ≤ c` — har tengsizlik `u → v` qirra, vazni `c`. Virtual manbadan hamma uchlarga 0 vaznli qirra qo'shib, Bellman–Ford ishlatamiz:

- manfiy sikl bo'lsa — tizim yechimsiz;
- aks holda `x_v = dist[v]` — bitta yechim (hamma tengsizliklar relaksatsiya shartidan kelib chiqadi).

Bu «A ish B dan kamida 3 kun oldin, C kech bilan 5 kun ichida» kabi jadval masalalarini yechadi.

```quiz
? Manfiy sikl bo'lmasa, Bellman–Ford necha raunddan keyin aniq tugaydi?
- n
+ n − 1
- m
- log n
= Eng qisqa oddiy yo'lda ko'pi bilan n − 1 qirra bor.

? n-raundda x uchining masofasi yaxshilandi. Siklni tiklash uchun birinchi qadam?
- x ning o'zidan siklni yig'ish
+ par bo'yicha n marta orqaga yurish
- Manbadan BFS
- Yana n raund bajarish
= x siklga olib boruvchi yo'lda bo'lishi mumkin; n qadam orqaga yursak, albatta sikl ichiga tushamiz.

? Yo'naltirilmagan grafda bitta manfiy qirra bor. Manfiy sikl bormi?
+ Ha: shu qirra bo'ylab borib-qaytish manfiy sikl
- Yo'q, bitta qirra sikl emas
- Faqat graf bog'langan bo'lsa
- Faqat qirra vazni −1 dan kichik bo'lsa
= Yo'naltirilmagan qirra — ikkita qarama-qarshi yo'naltirilgan qirra. u → v → u yig'indisi 2w < 0.

? x₂ − x₁ ≤ 4, x₃ − x₂ ≤ −2, x₁ − x₃ ≤ −3. Tizim yechimga egami?
- Ha
+ Yo'q, 1 → 2 → 3 → 1 siklining yig'indisi −1 < 0
- Faqat butun sonlarda
- Aniqlab bo'lmaydi
= Uchta tengsizlikni qo'shsak 0 ≤ −1 chiqadi. Grafda bu manfiy sikl.
```
