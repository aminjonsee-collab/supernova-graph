---
id: functional
station: Funksional graf
title: Funksional graflar
sub: Har uchdan bitta qirra: sikl va unga osilgan daraxtlar, siklni topish, binary lifting bilan k qadam, siklgacha masofa.
line: conn
level: 2
time: 45
prereq: lca
algos: functional
keys: functional graph successor graph permutation cycle binary lifting floyd tortoise hare funksional
problems: cses-1750, cses-1751, cses-1160, cf-1020B, cf-1027D, lc-2360, lc-2127, cf-702E
---
## Tuzilishi

**Funksional graf** (successor graph) — har uchdan **aynan bitta** qirra chiqadigan yo'naltirilgan graf: `v → f(v)`. Permutatsiyalar, «keyingi holat» funksiyalari, teleportlar, «har kim bitta odamni ko'rsatadi» — hammasi shunday graf.

Har komponentning tuzilishi bir xil: **aynan bitta sikl** va unga osilgan daraxtlar (qirralar siklga qarab yo'nalgan). Istalgan uchdan yursangiz, ko'pi bilan `n` qadamda siklga tushasiz va undan chiqmaysiz.

:::isbot Nega aynan bitta sikl
Komponentda `k` uch va `k` qirra (har uchdan bittadan). Bog'langan `k` uchli grafda `k − 1` qirra daraxt beradi; bitta ortiqcha qirra aynan bitta sikl hosil qiladi (yo'nalishlarni hisobga olmasak). Har uchdan bitta qirra chiqishi bu siklning yo'naltirilgan ekanini kafolatlaydi.
:::

@viz functional Har uchdan bitta qirra: sikllar rangli, ularga osilgan uchlar yorlig'ida — takrorlanguncha ko'riladigan uchlar soni.

## Siklni topish

**Rang bilan yurish.** Har boshlanmagan uchdan yuramiz va yo'ldagi uchlarni «joriy yo'lda» (1) deb belgilaymiz. Joriy yo'ldagi uchga qaytsak — yangi sikl, uning uzunligi yo'ldagi o'rinlar farqi. Avval qayta ishlangan (2) uchga yetsak — yangi sikl yo'q, bu uchning javobidan foydalanamiz. Har uch bir marta yuriladi: `O(n)`.

@code func_cycles CSES 1751 «Planets Cycles». Kirish: `n` va `t₁ … tₙ`. Chiqish: har planetadan boshlab, takroriy planetaga yetguncha nechta teleportatsiya.

Javob — siklgacha masofa + sikl uzunligi: sikldagi uchlar uchun sikl uzunligi, qolganlari uchun `ans[v] = ans[f(v)] + 1` (siklga yaqinlaridan boshlab, yo'lning teskari tartibida).

:::maslahat Floyd «toshbaqa va quyon»
Bitta boshlanish nuqtasidan siklni `O(1)` xotira bilan topish: ikki ko'rsatkich, biri 1 qadam, ikkinchisi 2 qadam yuradi. Uchrashgandan keyin birini boshlanishga qaytarib, ikkalasini 1 qadamdan yursak, ular sikl boshida uchrashadi. Grafni xotirada saqlab bo'lmaydigan holatda (masalan, `f(x) = (x² + 1) mod p`) foydali.
:::

## k qadamdan keyin: binary lifting

«`x` dan `k` marta teleportatsiyadan keyin qayerdamiz?», `k ≤ 10⁹`, so'rovlar `2·10⁵`. LCA darsidagi jadvalning o'zi:

```formula
up[0][v] = f(v)
up[j][v] = up[j−1][ up[j−1][v] ]
```

`k` ning har 1-biti uchun mos sakrash — so'rov `O(log k)`, jadval `O(n log k)`.

@code func_kth CSES 1750 «Planets Queries I». Kirish: `n q`, `t₁ … tₙ` va so'rovlar `x k`. Chiqish: `k` qadamdan keyingi planeta.

:::tuzoq
`LOG` ni `n` bo'yicha emas, **`k`** bo'yicha tanlang: `k ≤ 10⁹` uchun 30. Python da `30 × 2·10⁵` jadval ~`6·10⁶` son — xotiraga sig'adi, lekin har qatorni ro'yxat ifodasi bilan quring, ichma-ich `for` bilan emas.
:::

## Boshqa qo'llanishlar

- **Bir uchdan boshqasiga yetish mumkinmi va necha qadamda** (CSES 1160): ikkalasi bir komponentda bo'lishi kerak. Agar `b` daraxt qismida bo'lsa, `a` `b` ning avlodi bo'lishi shart (Euler tour yoki chuqurliklar bilan). Agar `b` siklda bo'lsa — `a` dan siklga tushish masofasi + sikl bo'ylab masofa.
- **Har siklda bitta narsa tanlash** (CF 1027D): masalan, har siklning eng arzon uchi.
- **Eng uzun sikl** (LeetCode 2360) — rang bilan yurishning o'zi.
- **Yo'l bo'ylab yig'indi va minimum** (CF 702E): binary lifting jadvalida qo'shimcha massivlar.

```quiz
? Funksional grafning har komponentida nechta sikl bor?
- 0 yoki 1
+ Aynan 1
- Ko'pi bilan 2
- Uchlar soniga bog'liq
= Har uchdan bitta qirra chiqadi — cheksiz yurish albatta takrorlanadi, va komponentda bitta ortiqcha qirra bor.

? Permutatsiya grafi (f — o'rin almashtirish) qanday tuzilgan?
+ Faqat sikllardan, daraxtlar yo'q
- Bitta katta sikl
- Daraxtlar o'rmoni
- Har xil bo'lishi mumkin
= Permutatsiyada har uchga ham aynan bitta qirra kiradi — osilgan daraxtlar bo'lmaydi.

? k ≤ 10¹⁸ bo'lsa, binary lifting uchun LOG?
- 30
- 18
+ 60
- 64 dan ko'p
= 2⁶⁰ ≈ 1.15·10¹⁸ > 10¹⁸.

? Uchdan siklgacha 3 qadam, sikl uzunligi 4. Takrorlanguncha nechta har xil uch ko'riladi?
- 3
- 4
+ 7
- 12
= Siklgacha 3 ta uch va sikldagi 4 ta uch.
```
