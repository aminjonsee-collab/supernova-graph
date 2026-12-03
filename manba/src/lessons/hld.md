---
id: hld
station: HLD
title: HLD — og'ir-yengil dekompozitsiya
sub: Daraxtni zanjirlarga bo'lish, yo'l so'rovlarini O(log² n) da segment daraxt bilan yechish.
line: tree
level: 3
time: 55
prereq: eulertour
algos: hld
keys: heavy light decomposition path query segment tree hld zanjir
problems: cses-2134
---
## Qachon kerak

Euler tour qism daraxt so'rovlarini yechadi, lekin **yo'l** so'rovlarini — «`u–v` yo'lidagi maksimum, qiymatlar o'zgarib turadi» — yecha olmaydi: yo'l massivda uzluksiz emas. Binary lifting yo'ldagi maksimumni topadi, lekin qiymatlar o'zgarsa jadvalni qayta qurish kerak. **HLD** (heavy-light decomposition) daraxtni shunday zanjirlarga bo'ladiki, har yo'l **`O(log n)` ta zanjir bo'lagidan** iborat bo'ladi va har zanjir massivda uzluksiz.

## Og'ir va yengil qirralar

Har uchning **og'ir bolasi** — qism daraxti eng katta bo'lgan bola. Ota va og'ir bola orasidagi qirra **og'ir**, qolganlari **yengil**.

**Asosiy xossa**: yengil qirradan pastga tushganda qism daraxt o'lchami kamida **ikki marta** kamayadi. (Yengil bolaning qism daraxti `sz[c] ≤ sz[v] / 2`, aks holda u og'ir bola bo'lardi.) Shuning uchun ildizdan istalgan uchgacha yo'lda **ko'pi bilan `log₂ n` ta yengil qirra** bor.

Og'ir qirralar zanjirlarga birlashadi. Ildizdan yo'l yengil qirralarda zanjir almashtiradi, demak u `O(log n)` ta zanjirdan o'tadi. `u–v` yo'li — ikki shunday yo'lning birlashmasi.

## Qurish

1. `sz[v]` — qism daraxt o'lchami (BFS tartibi teskarisiga).
2. `heavy[v]` — eng katta `sz` li bola.
3. DFS, **og'ir bolani birinchi** ko'radigan: uchlarga `pos[v]` raqamlari beriladi. Shunda har zanjir `pos` bo'yicha uzluksiz. `head[v]` — `v` zanjirining eng yuqori uchi.
4. Segment daraxt `pos` tartibida qiymatlar ustida quriladi.

Kodda 3-qadam stek bilan: yengil bolalar oldin stekka qo'yiladi, og'ir bola oxirida — u birinchi chiqadi va otasidan keyingi `pos` ni oladi.

@viz hld Avval qism daraxt o'lchamlari, keyin og'ir qirralar (qalin), keyin zanjirlar ranglar bilan va `pos` raqamlari.

## Yo'l so'rovi

```text
res = 0
while head[a] != head[b]:
    if depth[head[a]] < depth[head[b]]:  swap(a, b)
    res = max(res, seg.query(pos[head[a]], pos[a]))      # a zanjirining bo'lagi
    a = par[head[a]]                                      # keyingi zanjirga
if depth[a] > depth[b]:  swap(a, b)
res = max(res, seg.query(pos[a], pos[b]))                 # endi bitta zanjirda
```

Har iteratsiyada boshi chuqurroq zanjirdan chiqamiz — boshqa uch tomonga hech qachon «oshib» ketmaymiz. Zanjirlar `O(log n)`, har biriga segment daraxt `O(log n)` — jami **`O(log² n)`**.

@code hld CSES 2134 «Path Queries II». Kirish: `n q`, qiymatlar, daraxt, so'rovlar: `1 s x` — `s` qiymati `x` bo'ladi, `2 a b` — `a–b` yo'lidagi maksimum.

:::tuzoq
**Qirra** qiymatlari bilan ishlaganda qiymatni qirraning **pastki** uchiga yozing. Unda so'rovning oxirgi bosqichida, `a` va `b` bitta zanjirda bo'lganda, `pos[a]` emas `pos[a] + 1` dan boshlang — LCA ning o'z qiymati (uning otasiga olib boruvchi qirra) yo'lga kirmaydi.
:::

:::maslahat
HLD da qism daraxt ham `pos` bo'yicha uzluksiz: `[pos[v], pos[v] + sz[v] − 1]`. Shuning uchun bitta segment daraxt yo'l va qism daraxt so'rovlarini birga yechadi. Python da HLD sekin — `2·10⁵` so'rovda PyPy kerak; Java da bemalol.
:::

```quiz
? Ildizdan uchgacha yo'lda yengil qirralar soni ko'pi bilan qancha?
- 1
+ log₂ n
- √n
- n − 1
= Har yengil qirrada qism daraxt kamida 2 marta kichrayadi.

? Nega og'ir bola DFS da birinchi ko'rilishi kerak?
+ Shunda har zanjirning pos lari uzluksiz bo'ladi
- Bu tezroq
- Aks holda LCA noto'g'ri
- Shart emas
= Ota va og'ir bola ketma-ket pos oladi; zanjir massivda bir oraliq bo'ladi.

? HLD da bitta yo'l so'rovining murakkabligi (segment daraxt bilan)?
- O(log n)
+ O(log² n)
- O(√n)
- O(n)
= O(log n) ta zanjir bo'lagi, har biriga O(log n) segment daraxt so'rovi.
```
