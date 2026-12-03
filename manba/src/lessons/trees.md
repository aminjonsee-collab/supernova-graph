---
id: trees
station: Daraxtlar
title: Daraxtlar: diametr, markaz va daraxtda DP
sub: Ildizlash, BFS tartibi bilan rekursiyasiz hisoblash, diametr, markaz, juftlash DP va rerooting.
line: tree
level: 2
time: 55
prereq: dfs
algos: diameter
keys: tree diameter center tree dp rerooting matching daraxt diametr markaz
problems: cses-1674, cses-1131, cses-1130, cses-1132, cses-1133, cf-580C, lc-310, lc-1443, lc-834, cf-1092F, cf-1153D, cf-1187E, lc-1617
---
## Ildizlash va BFS tartibi

Daraxtda hisoblash deyarli doim **ildizlash**dan boshlanadi: biror uchni (odatda 1) ildiz qilib, har uch uchun otasini `par[v]` va chuqurligini `depth[v]` topamiz. Shundan keyin «bolalar», «qism daraxt», «ajdod» tushunchalari paydo bo'ladi.

Rekursiyasiz qilishning qulay usuli — **BFS tartibi**: ildizdan BFS qilib, uchlarni ochilish tartibida `order` ga yozamiz. Bu tartibda har uch otasidan **keyin** keladi. Demak:

- **yuqoridan pastga** hisob (chuqurlik, ildizdan yo'l) — `order` bo'yicha oldinga;
- **pastdan yuqoriga** hisob (qism daraxt o'lchami, DP) — `order` bo'yicha orqaga.

```text
order = [1];  par[1] = 0
for v in order:                       # ro'yxat yurish davomida o'sadi
    for to in adj[v]:  if to != par[v]:  par[to] = v;  order.append(to)
for v in reversed(order):  sub[par[v]] += sub[v]      # qism daraxt o'lchami
```

Bu usul chuqurlik `2·10⁵` bo'lsa ham stekni to'ldirmaydi va keyingi barcha kodlarda ishlatiladi.

## Diametr

**Diametr** — eng uzoq ikki uch orasidagi masofa. Klassik usul — **ikki marta BFS**: istalgan `s` dan eng uzoq uch `a` ni toping, keyin `a` dan eng uzoq uch `b` ni toping. `dist(a, b)` — diametr.

:::isbot Nega a diametrning uchi
`u–v` — haqiqiy diametr, `a` — `s` dan eng uzoq uch. Agar `s` dan `a` ga yo'l `u–v` yo'liga tegsa yoki tegmasa ham, uchburchak tengsizliklari va «`a` eng uzoq» shartidan `dist(a, u)` yoki `dist(a, v)` ning biri kamida diametrga teng ekani chiqadi. Demak `a` dan boshlangan eng uzun yo'l ham diametr. Bu dalil manfiy bo'lmagan vaznli daraxtda ham ishlaydi, lekin umumiy grafda **ishlamaydi**.
:::

@code tree_diameter CSES 1131 «Tree Diameter». Kirish: `n` va `n − 1` qirra. Chiqish: diametr (qirralar soni).

@viz diameter Birinchi BFS dan eng uzoq uch, keyin ikkinchi BFS va topilgan diametr yo'li.

**Har uch uchun eng uzoq masofa** (CSES 1132): u doim diametrning ikki uchidan biriga — `max(dist(a, v), dist(b, v))`. Uchta BFS yetadi.

**Markaz** — eng uzoq masofasi eng kichik uch(lar). U diametr yo'lining o'rtasida; diametr toq bo'lsa ikkita markaz. Boshqa usul — barglarni qatlamma-qatlam olib tashlash (LeetCode 310).

## Daraxtda DP

Pastdan yuqoriga DP: har uch uchun javob bolalarining javoblaridan quriladi. Klassik misol — **maksimal juftlash** (bir uch ko'pi bilan bitta juftda):

```formula
free[v] = Σ any[c]                                   — v juftlanmagan
any[v]  = free[v] + max(0, max_c (free[c] + 1 − any[c]))   — v bir bola c bilan juft bo'lishi mumkin
```

`free[c] + 1 − any[c]` — `c` ni `v` bilan juftlash qancha foyda beradi: `c` endi o'z farzandlari bilan juft bo'la olmaydi (`free[c]`), lekin yangi juft (+1) qo'shiladi.

@code tree_matching CSES 1130 «Tree Matching». Chiqish: maksimal juftlar soni.

:::maslahat
Bu masalaning ochko'z yechimi ham bor: uchlarni pastdan yuqoriga (BFS tartibining teskarisi) ko'rib, uch va uning otasi ikkalasi bo'sh bo'lsa, juftlang. DP esa umumiy usul — og'irlikli juftlash, mustaqil to'plam, qoplash masalalariga ham moslashadi.
:::

## Rerooting: hamma ildizlar uchun

Ko'p masalalar «har uch ildiz bo'lganda javob qanday» deb so'raydi. Har uchdan qayta DP — `O(n²)`. **Rerooting** `O(n)` da: avval bitta ildiz uchun hisoblaymiz, keyin javobni otadan bolaga «ko'chiramiz».

Misol: har uchdan qolgan hammasigacha masofalar yig'indisi. `ans[1]` — chuqurliklar yig'indisi. Ildiz `v` dan bolasi `c` ga o'tganda `c` qism daraxtidagi `sub[c]` ta uch 1 ga yaqinlashadi, qolgan `n − sub[c]` tasi 1 ga uzoqlashadi:

```formula
ans[c] = ans[v] − sub[c] + (n − sub[c]) = ans[v] + n − 2·sub[c]
```

@code tree_distances CSES 1133 «Tree Distances II». Chiqish: har uch uchun barcha masofalar yig'indisi.

:::olimp
Rerooting ning ko'rinishlari: CF 1092F (vaznli yig'indi, `ans[c] = ans[v] + S − 2·S_sub[c]`), CF 1187E (qism daraxt o'lchamlari yig'indisi), LeetCode 834 (aynan Tree Distances II). Umumiy sxema: «bolaga o'tganda nima o'zgaradi?» ni bitta formula bilan yozing. Agar o'tish formulasi bolaning hissasini «olib tashlash»ni talab qilsa va bu amal teskarilanmasa (masalan, maksimum), prefiks va suffiks maksimumlari ishlatiladi.
:::

```quiz
? Ikki marta BFS usuli qaysi graflarda diametrni to'g'ri beradi?
+ Daraxtlarda (shu jumladan manfiy bo'lmagan vaznli)
- Har qanday bog'langan grafda
- Faqat to'liq graflarda
- Faqat yo'naltirilgan graflarda
= Isbot daraxtda yo'llar yagonaligiga tayanadi. Siklli grafda bu usul noto'g'ri javob berishi mumkin.

? BFS tartibi order da qism daraxt o'lchamini hisoblash uchun qaysi yo'nalishda yuriladi?
- Oldinga
+ Orqaga (barglardan ildizga)
- Tasodifiy
- Ikki marta oldinga
= Bolalarning sub qiymati otaga qo'shilishidan oldin tayyor bo'lishi kerak.

? n = 10, ildiz v uchun ans[v] = 25, bolasi c ning sub[c] = 3. ans[c] = ?
- 22
+ 29
- 25
- 31
= ans[c] = ans[v] + n − 2·sub[c] = 25 + 10 − 6 = 29.

? Diametri 7 bo'lgan daraxtning markazlari nechta?
- 1
+ 2
- 7
- Diametrga bog'liq emas
= Diametr yo'lida 8 ta uch; o'rtada ikkita uch bor.
```
