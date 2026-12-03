---
id: dsu
station: DSU
title: DSU — kesishmaydigan to'plamlar
sub: Union-find, yo'lni qisqartirish va o'lcham bo'yicha birlashtirish, oflayn o'chirish va juftlikli DSU.
line: trav
level: 2
time: 45
prereq: components
algos: kruskal
keys: disjoint set union find union-find path compression birlashtirish to'plam
problems: cses-1676, lc-684, lc-1319, cf-1167C, cf-277A, cf-1559D1, cf-1609D, cf-371D, cf-1213G, cf-25D, cses-1677, lc-1697, lc-2092, lc-1579, lc-2421, cses-2101
---
## Masala

Uchlar asta-sekin qirralar bilan ulanib boradi va har qadamda «a va b bitta komponentdami?» deb so'raladi. Har so'rovda BFS qilish `O(n + m)` — `2·10⁵` so'rovda juda sekin. **DSU** (disjoint set union, union-find) ikki amalni deyarli `O(1)` da bajaradi:

- `find(x)` — `x` ning to'plami «vakili» (ildizi);
- `union(a, b)` — `a` va `b` to'plamlarini birlashtirish.

## Daraxtlar o'rmoni

Har to'plam — daraxt, har element otasini saqlaydi: `parent[x]`. Ildizning otasi o'zi. `find` ildizgacha ko'tariladi, `union` bir ildizni boshqasining bolasi qiladi.

Oddiy variant yomon ishlashi mumkin: `union(1,2), union(2,3), …` zanjir hosil qiladi va `find` `O(n)` bo'ladi. Ikki evristika buni tuzatadi:

1. **O'lcham bo'yicha birlashtirish**: kichik daraxtni kattasiga ulaymiz. Har element o'z daraxti o'lchami kamida 2 marta oshgandagina chuqurlashadi, shuning uchun chuqurlik `≤ log₂ n`.
2. **Yo'lni qisqartirish**: `find` paytida yo'ldagi uchlarni ildizga (yoki bobosiga) yaqinlashtiramiz. Quyidagi kod «yarimlash» varianti: `parent[x] = parent[parent[x]]` — rekursiyasiz va deyarli bir xil samarali.

Ikkalasi birga amallarni **amortizatsiyalangan `O(α(n))`** ga tushiradi, bu yerda `α` — teskari Akkerman funksiyasi; amalda `α(n) ≤ 4`.

@code dsu CSES 1676 «Road Construction». Kirish: `n m` va qurilgan yo'llar. Chiqish: har yo'ldan keyin komponentlar soni va eng katta komponent o'lchami.

:::tuzoq
`union` dan oldin **ikkala** element uchun `find` chaqiring. `parent[b] = a` ni ildizlar emas, elementlarning o'ziga yozish — DSU ni buzadigan eng ko'p uchraydigan xato. Kodda `a = find(a); b = find(b);` qatori shu sababli bor.
:::

## Qayerda ishlatiladi

- **Kruskal algoritmi** (MST): qirralar vazn bo'yicha, sikl hosil qilmaydiganlari olinadi. Vizualizatorda Kruskal DSU ning ishini ko'rsatadi: komponentlar ranglar bilan birlashadi.
- **Onlayn bog'lanish**: qirralar qo'shiladi, so'rovlar orasida.
- **Komponent ma'lumotlari**: ildizda o'lcham, qirralar soni, eng kichik element, yig'indi — `union` da qo'shiladi.

:::olimp Oflayn o'chirish: vaqtni teskari aylantiring
DSU qirrani o'chira olmaydi. Lekin barcha o'chirishlar oldindan ma'lum bo'lsa, jarayonni **oxiridan boshlab** ko'ring: oxirgi holat grafini quring, keyin o'chirishlarni teskari tartibda **qo'shish** sifatida bajaring va javoblarni teskari yozing (CSES 1677 «Network Breakdown»).
:::

:::olimp So'rovlarni saralash
«Faqat vazni `≤ L` bo'lgan qirralar orqali a dan b ga borish mumkinmi?» — so'rovlarni `L` bo'yicha, qirralarni vazn bo'yicha saralang va ikkalasini bir vaqtda yuring: so'rovga kelganda shu chegaragacha qirralar DSU da birlashtirilgan bo'ladi (LeetCode 1697, CF 1213G).
:::

## Kengaytmalar

**Juftlikli DSU.** Har element otasiga nisbatan «rang farqi»ni saqlaydi: `d[x] ∈ {0, 1}`. `find` paytida farqlar XOR bilan yig'iladi. `a` va `b` har xil rangda bo'lishi kerak degan shart kelganda, ular bitta to'plamda bo'lsa `d[a] ⊕ d[b] = 1` tekshiriladi, aks holda to'plamlar mos farq bilan birlashtiriladi. Bu onlayn ikki bo'lakli tekshiruv va «a, b bir xilmi yoki har xilmi» masalalarini yechadi.

**«Keyingi bo'sh joy» ko'rsatkichi.** `next[i]` — `i` dan boshlab birinchi hali band bo'lmagan indeks. Joy band bo'lganda `next[i] = i + 1` bilan birlashtiramiz va `find` sakrab o'tadi. Idishlarga suv quyish (CF 371D), kesmalarni bo'yash kabi masalalarda har element bir marta qayta ishlanadi.

**Rollback (orqaga qaytish).** Faqat o'lcham bo'yicha birlashtirish (yo'l qisqartirishsiz) ishlatib, har `union` ni stekka yozsak, oxirgi amallarni bekor qilish mumkin. Bu «oflayn dinamik bog'lanish» va bo'l-va-hukmron qil yondashuvlari uchun asos.

**Kruskal daraxti.** Har birlashtirishda yangi uch yaratib, ikkala ildizni unga bola qilsak, «a va b qachon birinchi marta bog'langan?» savoliga LCA orqali javob beriladi (CSES 2101).

```quiz
? Faqat yo'l qisqartirishsiz, lekin o'lcham bo'yicha birlashtiriladigan DSU da find ning eng yomon murakkabligi?
- O(1)
+ O(log n)
- O(√n)
- O(n)
= Har uch chuqurlashganda uning daraxti kamida 2 marta kattalashadi, shuning uchun chuqurlik log₂ n dan oshmaydi.

? union(a, b) ichida `parent[b] = a` yozildi, find chaqirilmagan. Nima bo'lishi mumkin?
- Hech narsa — to'g'ri ishlaydi
+ b o'z ildizidan ajralib qoladi va to'plamlar buziladi
- Faqat sekinlashadi
- Kompilyatsiya xatosi
= b ildiz bo'lmasa, uning oldingi to'plami bilan bog'lanish yo'qoladi. Avval a = find(a), b = find(b).

? 10⁵ ta qirra ketma-ket o'chiriladi va har o'chirishdan keyin komponentlar soni so'raladi. Eng qulay yondashuv?
- Har safar BFS
+ Teskari tartibda qirralarni DSU ga qo'shish
- Floyd–Warshall
- Har o'chirishda DSU ni boshidan qurish
= DSU o'chira olmaydi, lekin teskari vaqtda o'chirish qo'shishga aylanadi.

? Kruskal da qirra (u, v) olinmaydi, agar...
- u yoki v ning darajasi katta bo'lsa
+ find(u) == find(v) bo'lsa
- qirra vazni manfiy bo'lsa
- u > v bo'lsa
= Ikkala uch allaqachon bir komponentda — qirra sikl yopardi.
```
