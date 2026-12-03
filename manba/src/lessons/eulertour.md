---
id: eulertour
station: Euler tour
title: Euler tour: daraxtni massivga tekislash
sub: tin/tout bilan qism daraxt oraliqqa aylanadi: Fenwick bilan qism daraxt so'rovlari, ildizdan yo'l yig'indilari, ajdod tekshiruvi.
line: tree
level: 2
time: 40
prereq: lca
algos: eulertour
keys: euler tour tree flattening tin tout fenwick subtree query tekislash qism daraxt
problems: cses-1137, cses-1138, cses-1139, cf-383C, cf-343D, cf-620E, cf-600E
---
## G'oya

DFS da uchlarni **kirish tartibida** massivga yozamiz: `tin[v]` — `v` ning massivdagi o'rni. DFS bir qism daraxtni to'liq tugatmasdan boshqasiga o'tmaydi, shuning uchun **`v` ning qism daraxti massivda uzluksiz oraliq** egallaydi: `[tin[v], tout[v]]`, bu yerda `tout[v]` — `v` qism daraxtidagi oxirgi uchning o'rni.

Natijada daraxt ustidagi so'rovlar massiv ustidagi oraliq so'rovlariga aylanadi — va bular uchun bizda Fenwick, segment daraxt, prefiks yig'indilar bor.

@viz eulertour Uchlar ochilish tartibida massivga tushadi; har uch tugaganda uning qism daraxti oralig'i belgilanadi.

## Qism daraxt so'rovlari

«`v` qiymatini o'zgartir» va «`v` qism daraxti yig'indisi» so'rovlari:

- qiymat `val[v]` massivning `tin[v]` katagiga yoziladi;
- o'zgartirish — Fenwick da nuqtaga qo'shish `add(tin[v], x − val[v])`;
- so'rov — oraliq yig'indisi `sum(tout[v]) − sum(tin[v] − 1)`.

Ikkalasi `O(log n)`.

@code subtree_queries CSES 1137 «Subtree Queries». Kirish: `n q`, qiymatlar, daraxt va so'rovlar (`1 s x` — o'zgartirish, `2 s` — qism daraxt yig'indisi).

:::tuzoq
Euler tour ni rekursiv DFS bilan yozsangiz, zanjirsimon daraxtda stek to'lib ketadi. Yuqoridagi kodda iterativ DFS ishlatilgan: `it[v]` — keyingi ko'riladigan qo'shni, `tout[v]` uch stekdan chiqayotganda yoziladi. `timer` kirishdagina oshadi.
:::

## Ildizdan yo'l: «teskari» so'rov

«`v` qiymatini o'zgartir» va «ildizdan `v` gacha yo'ldagi yig'indi» (CSES 1138). Bu yerda rollar almashadi: `v` ning qiymati uning **butun qism daraxtidagi** uchlar uchun yo'l yig'indisiga kiradi. Demak:

- o'zgartirish — **oraliqqa qo'shish** `[tin[v], tout[v]]` (Fenwick da farq massivi: `add(tin, x)`, `add(tout + 1, −x)`);
- so'rov — **nuqtadagi qiymat** `prefix(tin[v])`.

:::misol Qaysi biri kerak?
| So'rov | O'zgartirish | Fenwick da |
|---|---|---|
| qism daraxt yig'indisi | nuqta | nuqtaga qo'shish, oraliq yig'indisi |
| ildizdan yo'l yig'indisi | nuqta | oraliqqa qo'shish, nuqta qiymati |
| qism daraxtga qo'shish, nuqta qiymati | qism daraxt | oraliqqa qo'shish, nuqta qiymati |
| yo'l yig'indisi `u–v` | nuqta | ildizdan yo'l: `f(u) + f(v) − 2f(lca) + val[lca]` |
:::

## Ajdod tekshiruvi

Agar `tout` ni «chiqish vaqti» deb alohida hisoblagich bilan yozsak (kirish va chiqishda ham oshadigan), `u` — `v` ning ajdodi ⇔ `tin[u] ≤ tin[v] ≤ tout[v] ≤ tout[u]`. Bu `O(1)` tekshiruv CF 1328E kabi masalalarda asosiy vosita: «so'rovdagi hamma uchlar ildizdan bitta yo'lda yotadimi yoki unga qo'shnimi?».

:::olimp Kengaytmalar
- **Segment daraxt bilan**: qism daraxtni bitta rangga bo'yash, qism daraxtdagi maksimum — lenivoy (lazy) segment daraxt Euler tour ustida (CF 343D, CF 620E — ranglar 60 bitli niqobda).
- **Juft/toq chuqurlik bo'yicha ishora** (CF 383C): qiymat qo'shilganda pastga qarab ishora almashadi — chuqurlik juftligiga qarab `+x` yoki `−x` yozing.
- **Qism daraxtdagi turli ranglar** (CSES 1139, CF 600E): «kichikni kattaga qo'shish» (small to large) yoki Euler tour ustida oflayn so'rovlar.
:::

```quiz
? Euler tour dan keyin v ning qism daraxti massivning qaysi qismini egallaydi?
+ [tin[v], tout[v]] — uzluksiz oraliq
- tin[v] dan oxirigacha
- Tarqoq kataklar
- Faqat tin[v] katagi
= DFS qism daraxtni tugatmasdan undan chiqmaydi.

? «Ildizdan v gacha yo'l yig'indisi» so'rovi uchun v ning qiymati o'zgarganda nima qilinadi?
- tin[v] nuqtaga qo'shiladi
+ [tin[v], tout[v]] oraliqqa qo'shiladi
- Butun massivga qo'shiladi
- Hech narsa
= v ning qiymati qism daraxtidagi har uchning yo'l yig'indisiga kiradi.

? tin[u] = 4, tout[u] = 9, tin[v] = 10. u — v ning ajdodimi?
- Ha
+ Yo'q
- Aniqlab bo'lmaydi
- Faqat v barg bo'lsa
= 10 > 9 — v u ning oralig'idan tashqarida.

? n = 2·10⁵, q = 2·10⁵ qism daraxt so'rovlari. Har so'rovga DFS qilsa murakkablik qancha?
- O(q log n)
+ O(n · q) ≈ 4·10¹⁰
- O(n + q)
- O(n log n)
= Euler tour + Fenwick esa O((n + q) log n).
```
