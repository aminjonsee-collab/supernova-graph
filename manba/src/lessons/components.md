---
id: components
station: Komponentlar
title: Komponentlar va ikki bo'lakli graflar
sub: Bog'lanish komponentlarini sanash, grafni bog'lash, ikki rangga bo'yash va toq sikl teoremasi.
line: trav
level: 1
time: 40
prereq: dfs
algos: components, bipartite
keys: connected components bipartite two coloring odd cycle komponent bo'yash
problems: cses-1666, cses-1668, lc-200, lc-785, lc-886, cf-862B, lc-2685, cf-1702E, cf-1144F, cf-1093D
---
## Bog'lanish komponentlari

Yo'naltirilmagan grafda **komponent** — bir-biriga yetadigan uchlarning maksimal to'plami. Grafni komponentlarga bo'lish uchun har bir hali ko'rilmagan uchdan yangi qidiruv (BFS yoki DFS) boshlaymiz va topilgan hamma uchlarni bitta raqam bilan bo'yaymiz.

```text
k = 0
for s in 1..n:
    if comp[s] == 0:
        k += 1
        s dan qidiruv: har topilgan uchga comp = k
```

Har uch bir marta bo'yaladi, har qirra ikki marta ko'riladi: **O(n + m)**. Natijada `k` — komponentlar soni, `comp[v]` — `v` qaysi komponentda.

:::misol Grafni bog'lash
`k` ta komponentni bitta qilish uchun kamida `k − 1` ta yangi qirra kerak: har yangi qirra komponentlar sonini ko'pi bilan bittaga kamaytiradi. Bu yetarli ham: har komponentdan bitta vakil olib, ularni zanjir qilib ulaymiz.
:::

@code components CSES 1666 «Building Roads». Kirish: `n m` va yo'llar. Chiqish: qo'shiladigan yo'llar soni `k − 1` va ularning o'zi.

@viz components Har yangi komponent o'z rangida bo'yaladi. Pastdagi jadval — `comp[v]` massivi.

## Ikki bo'lakli graf

Graf **ikki bo'lakli** (bipartite), agar uchlarini ikki guruhga ajratish mumkin bo'lsa va har qirra guruhlar orasida bo'lsa. Boshqacha aytganda, uchlarni ikki rangga shunday bo'yash mumkinki, qo'shni uchlar har xil rangda bo'lsin.

Bo'yash algoritmi BFS ning o'zi: manbaga 0-rang, uning qo'shnilariga 1, ularning qo'shnilariga 0 va hokazo. Agar biror qirraning ikkala uchi bir xil rangda chiqsa — graf ikki bo'lakli emas.

**Teorema.** Graf ikki bo'lakli ⇔ unda toq uzunlikdagi sikl yo'q.

:::isbot Isbot
(⇒) Ikki bo'lakli grafda har qirrada rang almashadi. Sikl boshlang'ich uchga qaytishi uchun ranglar juft marta almashishi kerak — sikl uzunligi juft.

(⇐) Har komponentda BFS qilamiz va uchni `dist` ning juftligiga qarab bo'yaymiz. Faraz qilaylik, `u–v` qirra bir xil rangli uchlarni tutashtiradi: `dist[u]` va `dist[v]` bir xil juftlikda. BFS daraxtida `u` va `v` dan umumiy ajdod `w` gacha yo'llar va `u–v` qirrasi sikl hosil qiladi. Uning uzunligi `(dist[u] − dist[w]) + (dist[v] − dist[w]) + 1` — juftliklari teng sonlar ayirmasi juft, plyus bir — toq. Demak toq sikl bor.
:::

@code bipartite CSES 1668 «Building Teams». Kirish: `n m` va do'stlik juftlari. Chiqish: har o'quvchi uchun jamoa raqami (1 yoki 2) yoki `IMPOSSIBLE`.

@viz bipartite Namunaviy kubda bo'yash muvaffaqiyatli. Uning ixtiyoriy ikki «qarama-qarshi bo'lmagan» uchini qo'shimcha qirra bilan ulab, qayta ishga tushiring — toq sikl sariq bilan ko'rsatiladi.

:::tuzoq
Graf bog'lanmagan bo'lishi mumkin. Bo'yashni faqat 1-uchdan boshlasangiz, boshqa komponentlar tekshirilmay qoladi. Tashqi tsikl `for s in 1..n: if side[s] == -1: ...` shart.
:::

## Sanash masalalari

- **Bo'yashlar soni.** Har bog'langan ikki bo'lakli komponentni aynan 2 usulda bo'yash mumkin (ranglarni almashtirish). `c` ta komponent bo'lsa — `2^c` usul.
- **Ikki bo'lakli qolib qo'shish mumkin bo'lgan qirralar.** Daraxt doim ikki bo'lakli. Tomonlar `A` va `B` bo'lsa, ikki bo'lakli qoladigan qirralar soni `|A| · |B|`, ulardan `n − 1` tasi allaqachon bor (CF 862B).
- **«Chiroyli» belgilashlar.** Har qirrada yig'indi toq bo'lishi kerak → juft va toq sonlar ikki rang. Har komponent uchun `2^|A| + 2^|B|` usul, hammasi ko'paytiriladi (CF 1093D).

:::olimp
Shartda «ikki guruhga bo'ling», «hech bir ikki dushman bir jamoada bo'lmasin», «har qirrada juftlik almashsin» kabi so'zlar bo'lsa — ikki bo'lakli tekshiruv. Shartlar dinamik ravishda qo'shilib borsa (onlayn), juftlik saqlaydigan DSU ishlatiladi — DSU darsiga qarang.
:::

```quiz
? 10 ta uchli, 6 ta qirrali grafda komponentlar soni kamida nechta?
- 1
- 3
+ 4
- 10
= Har qirra komponentlar sonini ko'pi bilan bittaga kamaytiradi: 10 − 6 = 4.

? Qaysi graf ikki bo'lakli EMAS?
- 6 ta uchli sikl
- Har qanday daraxt
+ 5 ta uchli sikl
- 4 × 4 jadval grafi
= 5 — toq son, toq sikl bor. Juft sikl, daraxt va jadval (shaxmat bo'yash) ikki bo'lakli.

? 3 ta komponentdan iborat ikki bo'lakli grafni ikki rangga necha usulda bo'yash mumkin?
- 2
- 6
+ 8
- 9
= Har komponent mustaqil ravishda 2 usulda: 2³ = 8.

? Bo'yash paytida u–v qirraning ikkala uchi bir xil rangda chiqdi. Toq siklni qanday topish mumkin?
+ BFS daraxtida u va v dan umumiy ajdodgacha yo'llarni qo'shib, u–v qirrasi bilan yopish
- u dan yangi BFS boshlash
- Qirrani olib tashlash
- Toq siklni topib bo'lmaydi
= Ikki yo'l va qirra birgalikda toq uzunlikdagi sikl beradi. Vizualizator shu siklni ko'rsatadi.
```
