---
id: bridges
station: Ko'priklar
title: Ko'priklar va kesuvchi uchlar
sub: tin va low qiymatlari, ko'prik va artikulyatsiya shartlari, karrali qirralar, 2-qirra bog'langan komponentlar va grafni yo'naltirish.
line: conn
level: 2
time: 50
prereq: dfs
algos: bridges
keys: bridge articulation point cut vertex low link tarjan ko'prik kesuvchi uch
problems: cses-2076, cses-2077, lc-1192, cses-2177, cf-118E, cf-1000E
---
## Ta'riflar

Yo'naltirilmagan bog'langan grafda:

- **ko'prik** — olib tashlansa graf bo'linib ketadigan qirra;
- **kesuvchi uch** (artikulyatsiya nuqtasi) — olib tashlansa graf bo'linib ketadigan uch.

Sodda usul — har qirrani olib tashlab BFS qilish: `O(m · (n + m))`. Bitta DFS bilan `O(n + m)` da topish mumkin.

## low qiymati

DFS daraxtida har uch uchun `tin[v]` — kirish vaqti, va

```formula
low[v] = min( tin[v],  tin[x] — v qism daraxtidan bitta orqaga qirra bilan yetiladigan x lar )
```

Boshqacha aytganda, `low[v]` — `v` ning qism daraxtidan «daraxtdan tashqari» bitta qirra bilan chiqib, ko'tarilish mumkin bo'lgan eng yuqori nuqta. U DFS qaytishida hisoblanadi:

- orqaga qirra `v — to` (`to` allaqachon ko'rilgan, ota qirrasi emas): `low[v] = min(low[v], tin[to])`;
- daraxt qirrasi `v → to`, `dfs(to)` tugagach: `low[v] = min(low[v], low[to])`.

## Shartlar

**Ko'prik.** Daraxt qirrasi `v → to` ko'prik ⇔ `low[to] > tin[v]`. `to` qism daraxtidan `v` ga yoki undan yuqoriga hech qanday aylanma yo'l yo'q — bu qirra yagona bog'lovchi.

**Kesuvchi uch** (ildiz emas). `v` kesuvchi ⇔ biror bolasi `to` uchun `low[to] ≥ tin[v]`. `to` qism daraxti `v` dan yuqoriga chiqa olmaydi; `v` olib tashlansa, u ajralib qoladi.

**Ildiz** — alohida qoida: u kesuvchi ⇔ DFS daraxtida kamida **ikkita bolasi** bor. (Ildizdan yuqorida hech narsa yo'q, shuning uchun `low ≥ tin` sharti har doim bajariladi va noto'g'ri javob beradi.)

:::isbot Ko'prik shartining isboti
Yo'naltirilmagan grafda DFS faqat daraxt va orqaga qirralar hosil qiladi. Daraxt qirrasi `v → to` ni olib tashlasak, `to` qism daraxtini grafning qolgan qismi bilan faqat orqaga qirralar bog'lashi mumkin. Orqaga qirra qism daraxtdan uning ajdodiga boradi. Bunday qirra `v` ning qat'iy ajdodiga yoki `v` ning o'ziga (lekin bu qirra `v → to` dan boshqa) borsa, `low[to] ≤ tin[v]`. Demak `low[to] > tin[v]` ⇔ bog'lovchi qirra yo'q ⇔ ko'prik.
:::

@code bridges CSES 2076 «Necessary Roads». Kirish: `n m` va yo'llar. Chiqish: ko'priklar soni va ularning o'zi.

@code cut_vertices CSES 2077 «Necessary Cities». Chiqish: kesuvchi uchlar soni va ro'yxati.

Java kodlari rekursiv va katta stekli oqimda ishlaydi; Python kodlari iterativ — `dfs` qaytishini stekdan chiqish bilan almashtirgan.

@viz bridges Uch yorliqlari `tin/low`. Ko'priklar qalin qizil, kesuvchi uchlar qizil halqa bilan.

:::tuzoq Karrali qirralar
Ikki uch orasida ikkita qirra bo'lsa, ularning hech biri ko'prik emas. Agar «ota uchiga qaytmaslik» deb **uch** bilan tekshirsangiz, ikkinchi parallel qirra ham o'tkazib yuboriladi va qirra noto'g'ri ko'prik deb topiladi. To'g'ri usul — ota **qirrasining raqamini** saqlab, faqat aynan shu qirrani o'tkazib yuborish (ko'priklar kodi shunday).
:::

## Qo'llanishlar

- **2-qirra bog'langan komponentlar**: ko'priklarni olib tashlab, qolgan komponentlarni toping. Ularni uchga siqsak, ko'priklar **daraxt** hosil qiladi. «Ko'pi bilan nechta ko'prikdan o'tadigan yo'l» — shu daraxtning diametri (CF 1000E).
- **Grafni kuchli bog'langan qilib yo'naltirish** (CF 118E, CSES 2177): ko'prik bo'lmasa, DFS daraxti qirralarini pastga, orqaga qirralarni yuqoriga yo'naltirish yetarli. Ko'prik bo'lsa — mumkin emas.
- **Bloklar (2-uch bog'langan komponentlar)** va **blok-kesuvchi uch daraxti**: kesuvchi uchlar va bloklar orasidagi daraxt. «Shu uch olib tashlansa a va b bog'lanadimi?» kabi so'rovlar uchun.

```quiz
? Daraxt qirrasi v → to uchun low[to] = tin[v]. Bu qirra ko'prikmi?
- Ha
+ Yo'q — to qism daraxtidan v ga boshqa qirra bor
- Faqat v ildiz bo'lsa
- Aniqlab bo'lmaydi
= Ko'prik sharti qat'iy: low[to] > tin[v]. Tenglik v ga qaytadigan orqaga qirra borligini bildiradi.

? Shu holatda (low[to] = tin[v]) v kesuvchi uchmi (v ildiz emas)?
+ Ha
- Yo'q
- Faqat to barg bo'lsa
- Faqat v ning bitta bolasi bo'lsa
= Kesuvchi uch sharti low[to] ≥ tin[v] — tenglik yetadi: v olib tashlansa, to qism daraxti uziladi.

? Ildiz qachon kesuvchi uch?
- low[ildiz] = tin[ildiz] bo'lsa
+ DFS daraxtida kamida ikkita bolasi bo'lsa
- Darajasi 2 dan katta bo'lsa
- Hech qachon
= Ildizdan yuqori yo'q; ikki bola qism daraxtlari faqat ildiz orqali bog'langan bo'lsa, u kesuvchi.

? Grafda ikki uch orasida ikkita parallel qirra bor. Ulardan biri ko'prik bo'lishi mumkinmi?
- Ha, ikkalasi ham ko'prik
+ Yo'q, biri olib tashlansa ikkinchisi bog'lab turadi
- Ha, birinchisi
- Graf turiga bog'liq
= Shuning uchun ota qirrasini raqami bo'yicha o'tkazib yuboramiz.
```
