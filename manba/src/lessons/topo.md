---
id: topo
station: Topologik saralash
title: Topologik saralash va DAG da dinamik dasturlash
sub: Kahn algoritmi, DFS orqali tartib, leksikografik eng kichik tartib, eng uzun yo'l va yo'llar soni.
line: trav
level: 2
time: 45
prereq: dfs
algos: topo
keys: topological sort kahn dag dp longest path paths count tartib
problems: cses-1679, cses-1680, cses-1681, lc-207, lc-210, lc-2050, lc-329, cf-510C, cf-919D, cf-1385E, cses-1757, cf-825E, lc-1203
---
## Topologik tartib

Yo'naltirilgan grafda **topologik tartib** — uchlarni shunday joylashtirish, har `u → v` qirra uchun `u` `v` dan oldin kelsin. Kurslar va ularning oldingi shartlari, kompilyatsiya tartibi, ishlab chiqarish bosqichlari — hammasi shunday masala.

**Teorema.** Topologik tartib mavjud ⇔ grafda sikl yo'q (graf DAG).

:::isbot Isbot
Sikl bo'lsa, undagi har uch o'zidan oldingisidan keyin kelishi kerak — aylanib o'ziga qaytamiz, ziddiyat. Siklsiz grafda esa kiruvchi darajasi 0 bo'lgan uch albatta bor: aks holda har uchdan orqaga qirra bo'ylab cheksiz yurish mumkin bo'lardi va `n + 1` qadamda biror uch takrorlanib sikl hosil bo'lardi. Bunday uchni birinchi qo'yamiz, olib tashlaymiz — qolgan graf ham siklsiz. Takrorlab, tartibni quramiz.
:::

## Kahn algoritmi

Isbotdagi g'oya to'g'ridan-to'g'ri algoritm: kiruvchi darajasi 0 bo'lgan uchlarni navbatga qo'yamiz, olinganida uning chiquvchi qirralarini «o'chiramiz» (qo'shnilar `indeg` ini kamaytiramiz), 0 ga tushganlar navbatga qo'shiladi.

@code topo CSES 1679 «Course Schedule». Kirish: `n m` va `a b` — «a kurs b dan oldin». Chiqish: topologik tartib yoki `IMPOSSIBLE`.

Agar tartibga `n` tadan kam uch tushsa, qolganlari siklda yoki siklga bog'liq — tartib yo'q. Shu sababli Kahn bir vaqtning o'zida **sikl detektori** ham.

@viz topo Kiruvchi darajalar (`in=`) qanday kamayishini va uchlar qaysi tartibda yozilishini kuzating.

## DFS orqali tartib

DFS da uch qora bo'lganda (barcha avlodlari tugagach) uni ro'yxatga qo'shamiz. Ro'yxatni teskari aylantirsak, topologik tartib chiqadi: `u → v` qirra uchun `tout[u] > tout[v]`. Bu usul Kosaraju algoritmining birinchi bosqichida ham ishlatiladi.

## Leksikografik eng kichik tartib

Navbat o'rniga **min-heap** qo'ying: har safar `indeg = 0` uchlardan eng kichik raqamlisini oling. Murakkablik `O((n + m) log n)`.

:::tuzoq
«1-vazifani imkon qadar erta, keyin 2-ni imkon qadar erta…» degan shart leksikografik eng kichik tartib **emas**. Masalan, `3 → 1` qirra bo'lsa va 2 mustaqil bo'lsa, leksikografik javob `2 3 1`, lekin 1 ni eng erta bajarish `3 1 2` ni talab qiladi. To'g'ri yechim: **teskari grafda max-heap** bilan tartib quring va natijani teskari aylantiring (CSES 1757, CF 825E).
:::

## DAG da dinamik dasturlash

Topologik tartibda har uch o'zidan oldingilari hisoblangandan keyin keladi. Shuning uchun DAG dagi deyarli har qanday DP shu tartibda bajariladi:

```formula
eng uzun yo'l:   best[to] = max(best[to], best[v] + 1)
yo'llar soni:    ways[to] = (ways[to] + ways[v]) mod M
eng qisqa yo'l:  dist[to] = min(dist[to], dist[v] + w)   — manfiy w ham mumkin
```

@code longest_route CSES 1680 «Longest Flight Route». Kirish: DAG (`n m`). Chiqish: 1 dan n gacha eng ko'p shaharli yo'l yoki `IMPOSSIBLE`.

Kodda `best[v] = −1` — «1 dan yetib bo'lmaydi» degani. Bu muhim: 1 dan yetib bo'lmaydigan uchlardan kelgan qiymatlar hisobga olinmasligi kerak, aks holda yo'l 1 dan boshlanmay qoladi. «Game Routes» (CSES 1681) uchun xuddi shu tartibda `ways[1] = 1` va `ways[to] += ways[v]`.

:::olimp
DAG shartda ochiq aytilmaydi. «Faqat o'sish tartibida yurish mumkin» (LeetCode 329 — matritsada o'suvchi yo'l), «vaqt faqat oldinga ketadi», «indeks faqat oshadi» — bularning hammasi yashirin DAG va xotiralash bilan DFS yoki topologik DP.
:::

```quiz
? Kahn algoritmi tugaganda tartibda 7 ta uch bor, n = 10. Bu nimani bildiradi?
- Graf bog'lanmagan
+ Grafda sikl bor
- 3 ta uch izolyatsiyalangan
- Javob har doim to'g'ri, faqat qisqa
= Siklda turgan uchlarning indeg i hech qachon 0 ga tushmaydi.

? DFS bilan topologik tartib olish uchun uchlarni qaysi tartibda yozish kerak?
- tin o'sish tartibida
+ tout kamayish tartibida
- Daraja bo'yicha
- Raqam bo'yicha
= u → v qirrada v doim u dan oldin tugaydi, shuning uchun tout[u] > tout[v].

? Siklsiz grafda eng uzun yo'lni topish NP-qiyinmi?
- Ha, har doim
+ Yo'q, DAG da topologik tartibda O(n + m) DP bilan topiladi
- Faqat vaznsiz bo'lsa oson
- Faqat daraxtda oson
= Umumiy grafda eng uzun oddiy yo'l qiyin, lekin DAG da sikl yo'qligi DP ni mumkin qiladi.

? DAG da 1 dan n gacha yo'llar sonini hisoblashda ways ning boshlang'ich qiymati?
+ ways[1] = 1, qolganlari 0
- Hammasi 1
- Hammasi 0
- ways[n] = 1
= Bo'sh yo'l 1 ta usul. Qolganlari oldingilardan yig'iladi.
```
