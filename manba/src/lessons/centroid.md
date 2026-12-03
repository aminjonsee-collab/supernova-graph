---
id: centroid
station: Centroid
title: Centroid dekompozitsiya
sub: Centroid mavjudligi va topish, log n chuqurlikdagi dekompozitsiya, uzunligi k bo'lgan yo'llarni sanash.
line: tree
level: 3
time: 55
prereq: trees
algos: centroid
keys: centroid decomposition divide and conquer on tree path counting centroid
problems: cses-2079, cses-2080, cses-2081, cf-321C, cf-342E
---
## Centroid

Daraxtning **centroidi** — olib tashlanganda har qolgan bo'lak `≤ n/2` uchli bo'ladigan uch.

**Teorema.** Har daraxtda centroid bor (bitta yoki ikkita).

:::isbot Isbot va topish usuli
Istalgan uchdan boshlaymiz. Agar biror bolasining qism daraxti `> n/2` bo'lsa, shu bolaga o'tamiz. Ota tomondagi bo'lak `n − sz[c] < n/2` bo'lgani uchun orqaga qaytmaymiz. Har qadamda yangi uchga tushamiz, shuning uchun jarayon tugaydi — og'ir bola qolmaganda, bu uch centroid: bolalari `≤ n/2`, ota tomoni `< n/2`.
:::

## Dekompozitsiya

Centroid `c` ni topamiz, uni olib tashlaymiz va har qolgan bo'lak uchun rekursiv takrorlaymiz. Har bosqichda bo'lak o'lchami kamida 2 marta kichrayadi, shuning uchun rekursiya chuqurligi **`≤ log₂ n`**. Har darajada jami ish `O(n)` — umumiy **`O(n log n)`**.

Bu «daraxtda bo'l va hukmron qil» (divide and conquer on tree). Kalit kuzatish: daraxtdagi **har bir yo'l aynan bitta centroiddan** o'tadi — yo'lning uchlari hali bitta bo'lakda bo'lgan eng chuqur bosqichdagi centroiddan. Shuning uchun yo'llarni sanash masalasini «centroiddan o'tuvchi yo'llarni sanash» ga keltiramiz.

@viz centroid Har bosqichda bo'lak o'lchamlari hisoblanadi, og'ir bolalar bo'ylab centroidga tushamiz, keyin u olib tashlanadi. `L0, L1, …` — centroid daraxtidagi daraja.

## Uzunligi k bo'lgan yo'llar

Centroid `c` uchun: har bola bo'lagidagi uchlarning `c` gacha chuqurliklarini yig'amiz. `cnt[d]` — oldingi bo'laklarda (va `c` ning o'zida, `cnt[0] = 1`) chuqurligi `d` bo'lgan uchlar soni. Joriy bo'lakdagi chuqurligi `d` bo'lgan har uch `cnt[k − d]` ta yo'l beradi. **Avval** sanab, **keyin** joriy bo'lakni `cnt` ga qo'shamiz — aks holda bitta bo'lak ichidagi (centroiddan o'tmaydigan) juftlar ham sanaladi.

@code centroid CSES 2080 «Fixed-Length Paths I». Kirish: `n k` va daraxt. Chiqish: aynan `k` qirrali yo'llar soni.

:::tuzoq
`cnt` massivini har centroiddan keyin **faqat ishlatilgan qismigacha** tozalang (`maxDep` gacha). Butun massivni `O(n)` da tozalasangiz, murakkablik `O(n²)` ga aylanadi. Chuqurlikni `k` dan oshganda kesish ham muhim — kerak bo'lmagan uchlar yig'ilmaydi.
:::

:::olimp Boshqa qo'llanishlar
- **Oraliqdagi uzunliklar** `[k₁, k₂]` (CSES 2081): `cnt` ustida prefiks yig'indilar yoki Fenwick.
- **Eng yaqin belgilangan uch** (CF 342E): har uch uchun uning `O(log n)` ta centroid-ajdodi bor. Har centroidda «eng yaqin qizil uchgacha masofa» ni saqlang; belgilash va so'rov ikkalasi `O(log n)` ajdod bo'ylab yuradi (masofalar oldindan hisoblangan).
- **Konstruktiv** (CF 321C): centroid daraxtidagi daraja to'g'ridan-to'g'ri javob — `A`, `B`, `C`, … harflar. Chuqurlik `≤ 17 < 26`.
:::

```quiz
? 100 uchli daraxtda centroid olib tashlansa, eng katta bo'lak ko'pi bilan nechta uchli?
- 99
- 51
+ 50
- 33
= Ta'rifga ko'ra har bo'lak ≤ n/2 = 50.

? Centroid dekompozitsiyaning chuqurligi?
+ O(log n)
- O(√n)
- O(n)
- O(1)
= Har bosqichda bo'lak kamida ikki marta kichrayadi.

? Yo'llarni sanashda joriy bola bo'lagini cnt ga qachon qo'shish kerak?
- Sanashdan oldin
+ Sanashdan keyin
- Farqi yo'q
- Hech qachon
= Aks holda bitta bo'lak ichidagi juftlar centroiddan o'tmasa ham sanaladi.

? Daraxtdagi har yo'l nechta centroid «hisobiga» sanaladi?
+ Aynan bittasi
- Ikkitasi
- log n tasi
- Yo'l uzunligiga bog'liq
= Yo'l uchlari birinchi marta turli bo'laklarga ajralgan centroid — yagona.
```
