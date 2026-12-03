---
id: holat
station: Holatlar grafi
title: Holatlar grafi va virtual uchlar
sub: Uchni (joy, qo'shimcha ma'lumot) juftligiga kengaytirish: kuponlar, kalitlar, qadamlar, juftlik va bitmask.
line: sp
level: 3
time: 45
prereq: dijkstra
algos: dijkstra
keys: state graph layered graph virtual node holat qatlam kupon bitmask
problems: cses-1195, lc-787, lc-1129, lc-1293, lc-815, cses-1690, cf-59E, cf-1473E
---
## Asosiy g'oya

Ko'p masalalarda «eng qisqa yo'l» oddiy grafda emas, qo'shimcha shartlar bilan so'raladi: bitta chegirma kuponi bor, ko'pi bilan `k` ta devorni buzish mumkin, kalitlar yig'iladi, ketma-ket bir xil rangli qirradan yurib bo'lmaydi. Hammasi uchun bitta usul ishlaydi:

**Uchni `(joy, holat)` juftligiga almashtiring.** Holat — kelajakdagi harakatlarga ta'sir qiladigan, lekin joyda ko'rinmaydigan ma'lumot. Har harakat — holatlar grafidagi qirra. Keyin odatiy algoritm (BFS, 0-1 BFS, Dijkstra) shu yangi grafda ishlaydi.

Holatlar grafi `n · S` ta uchga ega (`S` — holatlar soni), qirralar ham taxminan `S` marta ko'payadi. Shuning uchun `S` kichik bo'lishi kerak: 2, `k + 1`, `2^(kalitlar)`.

## Klassik misol: chegirma kuponi

Bitta parvozning narxini ikki barobar kamaytirish mumkin. Holat — kupon ishlatildimi: `used ∈ {0, 1}`. Har qirra `v → to (w)` uchun:

```formula
(v, 0) → (to, 0)   narx w        — kupon saqlanadi
(v, 0) → (to, 1)   narx ⌊w/2⌋    — kupon shu yerda ishlatiladi
(v, 1) → (to, 1)   narx w        — kupon allaqachon ishlatilgan
```

Javob — `min(dist[0][n], dist[1][n])`. Graf ikki «qavatli» bo'lib qoldi, kupon esa pastki qavatdan yuqoriga bir tomonlama zinapoya.

@code flight_discount CSES 1195 «Flight Discount». Kirish: `n m` va yo'naltirilgan parvozlar `a b c`. Chiqish: bitta kupon bilan 1 dan n gacha eng arzon narx.

:::maslahat
Holatlar grafini xotirada **qurmang**. Kodga e'tibor bering: `dist[used][v]` ikki o'lchamli massiv, qirralar esa asl grafdan har safar hisoblanadi. Bu ham tezroq, ham xotirani tejaydi.
:::

## Holatlar katalogi

| Shart | Holat | Holatlar soni |
|---|---|---|
| `k` ta chegirma | ishlatilganlar soni | `k + 1` |
| Ko'pi bilan `k` ta to'xtash (LeetCode 787) | qadamlar soni | `k + 2` |
| `k` ta devorni buzish (LeetCode 1293) | qolgan buzishlar | `k + 1` |
| Rang almashib turishi kerak (LeetCode 1129) | oxirgi qirra rangi | 2 |
| Kalitlar va eshiklar | kalitlar to'plami (bitmask) | `2^K` |
| Vaqt `mod T` ga bog'liq (svetofor) | `t mod T` | `T` |
| Taqiqlangan uchliklar (CF 59E) | oxirgi qirra `(u, v)` | `m` |
| Hamma uchlarga borish (Gamilton) | tashrif buyurilganlar maski | `2^n` |

Oxirgi qator Gamilton yo'llari: holat `(mask, v)` — `mask` dagi uchlar ko'rilgan, hozir `v` da. Bu bitmask DP, lekin uni holatlar grafida «yo'llar soni» deb ko'rish mumkin (CSES 1690, `n ≤ 20`).

:::olimp «Qatlam» uchun qaysi algoritm?
Holatlar grafida qirra narxlari qanday ekaniga qarang: hammasi 1 bo'lsa — BFS; 0 va 1 bo'lsa (masalan, devor buzish narxi 1, oddiy yurish 0) — 0-1 BFS; ixtiyoriy manfiy bo'lmagan — Dijkstra. Holatlar soni katta bo'lsa (`10⁷` atrofida), algoritmni iloji boricha soddasini tanlash yutuq beradi.
:::

## Virtual uchlar

Ba'zan uchlarni ko'paytirish o'rniga **yangi uch qo'shish** foydali:

- **Avtobus marshrutlari** (LeetCode 815): har marshrut uchun virtual uch. Bekat → marshrut (narx 1, avtobusga chiqish), marshrut → bekat (narx 0). Aks holda bir marshrutdagi `k` bekat orasida `k²` qirra kerak bo'lardi.
- **Hamma uchlarga bir xil narxli qirra**: virtual manba `0` dan har uchga `c_i` narxli qirra — «stansiya qurish» kabi variantlarni MST yoki eng qisqa yo'lga qo'shadi (CF 1245D).
- **Ko'p manba**: virtual uchdan hamma manbalarga 0 vaznli qirra.

:::tuzoq
Holatni tanlashda kelajak uchun **yetarli**, lekin **ortiqcha bo'lmagan** ma'lumotni saqlang. Masalan, «ko'pi bilan `k` ta to'xtash» shartida holatga to'liq yo'lni emas, faqat qadamlar sonini yozing. Holat ortiqcha bo'lsa, uchlar soni portlaydi; yetarli bo'lmasa, Dijkstra noto'g'ri «eng yaxshi» holatni tanlab, keyingi imkoniyatlarni yo'qotadi.
:::

:::misol CF 1473E «Minimum Path»
Yo'l narxi = qirralar yig'indisi − eng katta qirra + eng kichik qirra. Bu «bitta qirrani bepul, bitta qirrani ikki marta olish» bilan teng kuchli, chunki optimal yo'lda bepul qirra albatta eng kattasi, ikki marta olingani — eng kichigi bo'ladi. Holat: `(v, bepul olinganmi, ikki marta olinganmi)` — 4 qatlam, Dijkstra.
:::

```quiz
? Grafda 10⁵ uch, ko'pi bilan 3 ta kupon bor. Holatlar grafida nechta uch?
- 10⁵
- 3·10⁵
+ 4·10⁵
- 10⁵ · 2³
= Ishlatilgan kuponlar soni 0, 1, 2 yoki 3 — 4 holat.

? Jadvalda yurish 0 narx, devorni buzish 1 narx. Holat — (katak). Qaysi algoritm?
- Oddiy BFS
+ 0-1 BFS
- Bellman–Ford
- Floyd–Warshall
= Qirralar vaznlari faqat 0 va 1.

? 15 ta kalit va 50 × 50 labirint. Holatlar soni taxminan?
- 2500
- 37 500
+ 2500 · 32 768 ≈ 8·10⁷
- 15!
= Holat (katak, kalitlar maski): 2500 · 2¹⁵. Bu katta — bunday cheklovda BFS va ixcham massivlar kerak.

? LeetCode 815 da har marshrut uchun virtual uch qo'shishning foydasi?
+ Bir marshrutdagi k bekat orasida k² qirra o'rniga 2k qirra
- Javob aniqroq bo'ladi
- Dijkstra o'rniga DFS ishlatish mumkin
- Hech qanday foyda yo'q
= Virtual uch «avtobusga chiqish» harakatini bitta joyda modellaydi.
```
