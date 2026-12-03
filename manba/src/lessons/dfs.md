---
id: dfs
station: DFS
title: DFS — chuqurlik bo'yicha qidiruv
sub: Rekursiya va stek, tin/tout vaqtlari, qirralar turlari, sikllarni topish va chuqur rekursiya muammosi.
line: trav
level: 1
time: 50
prereq: bfs
algos: dfs
keys: depth first search stack stek recursion cycle sikl tin tout edge classification
problems: cses-1669, cses-1678, lc-802
---
## G'oya: labirintda ip bilan yurish

**DFS** (depth-first search) imkon boricha chuqur boradi: har safar hali ko'rilmagan qo'shniga o'tadi. Boradigan joy qolmasa, bir qadam orqaga qaytadi va boshqa yo'lni sinaydi. Labirintda devorga qo'lni tekkizib yurish yoki ipni yoyib borish shunga o'xshaydi.

```text
dfs(v):
    visited[v] = true
    for to in adj[v]:
        if not visited[to]:
            dfs(to)
```

BFS navbat bilan qatlamma-qatlam yursa, DFS stek (rekursiya chaqiruvlar steki) bilan shoxma-shox yuradi. Murakkablik ham `O(n + m)`, lekin DFS eng qisqa yo'lni **bermaydi**. Uning kuchi boshqa joyda: grafning **tuzilishini** ochib beradi — sikllar, komponentlar, ko'priklar, topologik tartib, SCC.

## Uch rang va tin/tout

Har uchning holatini uch rang bilan belgilaymiz:

- **oq** — hali ko'rilmagan;
- **kulrang** — `dfs(v)` chaqirilgan, lekin hali tugamagan (v stekda);
- **qora** — `dfs(v)` tugagan.

Yana ikki vaqt yozamiz: `tin[v]` — kirish vaqti, `tout[v]` — chiqish vaqti (bitta umumiy hisoblagich bilan).

:::misol Qavslar xossasi
Har uchga kirishni «(» va chiqishni «)» deb yozsak, natija to'g'ri qavslar ketma-ketligi bo'ladi. Shuning uchun `u` — `v` ning ajdodi bo'lishi uchun zarur va yetarli shart: `tin[u] < tin[v]` va `tout[v] < tout[u]`. Bu shart LCA, Euler tour va «u v ning ajdodimi?» so'rovlarida `O(1)` tekshiruv beradi.
:::

## Qirralar turlari

DFS yo'naltirilgan grafdagi har qirrani `v → to` ni to'rt turga ajratadi:

| Tur | `to` ning rangi | Ma'nosi |
|---|---|---|
| Daraxt qirrasi | oq | DFS shu qirra orqali `to` ga kirdi |
| Orqaga qirra | kulrang | `to` — `v` ning ajdodi: **sikl bor** |
| Oldinga qirra | qora, `tin[v] < tin[to]` | `to` — `v` ning avlodi, boshqa yo'l bilan ko'rilgan |
| Ko'ndalang qirra | qora, `tin[v] > tin[to]` | boshqa shoxga |

Yo'naltirilmagan grafda faqat daraxt va orqaga qirralar bo'ladi.

:::isbot Isbot: yo'naltirilgan grafda sikl bor ⇔ orqaga qirra bor
Orqaga qirra `v → to` bo'lsa, `to` kulrang — u stekda, `v` dan pastda emas, ya'ni `to ⇝ v` daraxt yo'li bor. Bu yo'l va `v → to` qirrasi sikl hosil qiladi.

Teskari tomoni: sikl bor bo'lsin, uning DFS birinchi kirgan uchi `u`, siklda `u` dan oldingi uch `w` (qirra `w → u`). `u` ga kirganda siklning qolgan uchlari oq va `u` dan yetiladi, shuning uchun ular `u` tugaguncha ko'riladi — `w` ham. `w` ko'rilayotganda `u` hali kulrang, demak `w → u` — orqaga qirra.
:::

@viz dfs Namunaviy yo'naltirilgan grafda qirralar rangini kuzating: qalin — daraxt, qizil punktir — orqaga (sikl), binafsha — oldinga, kulrang — ko'ndalang. Uch yorliqlari `tin/tout`.

## Siklni topish va chiqarish

Yo'naltirilgan grafda kulrang uchga qirra topilganda siklni tiklash oson: `v` dan ota ko'rsatkichlari bo'yicha `to` gacha qaytamiz. Quyidagi kod rekursiyasiz — stekda `(uch, keyingi qo'shni indeksi)` saqlanadi.

@code cycle_directed CSES 1678 «Round Trip II». Kirish: `n m` va yo'naltirilgan qirralar. Chiqish: sikldagi uchlar soni va sikl (birinchi uch oxirida takrorlanadi) yoki `IMPOSSIBLE`.

**Yo'naltirilmagan** grafda sikl sharti boshqacha: allaqachon ko'rilgan qo'shni `to` **ota bo'lmasa** — sikl. Ota qirrasini tekshirish shart, aks holda har qirra «sikl» deb topiladi (`v → to → v`). Karrali qirralar bo'lsa, ota **uchini** emas, ota **qirrasining raqamini** o'tkazib yuboring.

## Rekursiya chuqurligi

:::tuzoq
Rekursiv DFS zanjirsimon grafda (`1 — 2 — 3 — … — 10⁵`) `10⁵` chuqurlikka tushadi. Java ning standart steki odatda ~`10⁴` chaqiruvga yetadi — `StackOverflowError`. Python da `RecursionError`, `sys.setrecursionlimit` bilan oshirilsa ham C-stek to'lib dastur «jim» o'ladi.
:::

Ikki yechim bor:

1. **Iterativ DFS**: o'z stekingiz va har uch uchun `it[v]` — keyingi ko'riladigan qo'shni indeksi. Yuqoridagi kod shunday. Shablonlar sahifasida kirish/chiqish nuqtalari belgilangan umumiy iterativ DFS bor.
2. **Katta stekli oqim**: Java da `new Thread(null, runnable, "", 1 << 28)`, Python da `threading.stack_size(1 << 27)` + `sys.setrecursionlimit`. Kod soddaroq qoladi, lekin Python da baribir sekin.

:::maslahat
Musobaqada Python bilan yozsangiz, DFS ni deyarli har doim iterativ yozing. Java da rekursiya qulay bo'lsa, katta stekli oqim shablonini ishlating — ko'priklar va SCC darslaridagi Java kodlari shunday qilingan.
:::

## DFS bilan nimalar qilinadi

- **Komponentlar** va ikki bo'lakli tekshiruv — keyingi dars.
- **Topologik tartib**: uchlarni `tout` kamayish tartibida yozish (siklsiz grafda).
- **Daraxtda hisoblash**: qism daraxt o'lchami, chuqurlik, DP — barchasi `dfs` qaytishida.
- **Ko'priklar va kesuvchi uchlar**: `low` qiymati bilan.
- **SCC**: Tarjan va Kosaraju algoritmlari.

```quiz
? DFS paytida v → to qirrasi ko'rildi va to kulrang. Bu nimani bildiradi?
- to hali ko'rilmagan
+ Grafda sikl bor
- Bu ko'ndalang qirra
- to — v ning avlodi
= Kulrang uch stekda, ya'ni v ning ajdodi. Ajdodga qaytuvchi qirra siklni yopadi.

? tin[a] = 3, tout[a] = 12, tin[b] = 5, tout[b] = 8. a va b qanday bog'langan?
+ a — b ning ajdodi
- b — a ning ajdodi
- Ular turli shoxlarda
- Aniqlab bo'lmaydi
= [5, 8] oralig'i [3, 12] ichida — qavslar xossasiga ko'ra b a ning qism daraxtida.

? Yo'naltirilmagan grafda DFS ko'rilgan qo'shniga duch keldi. Qachon bu sikl emas?
- Hech qachon — doim sikl
+ Qo'shni — joriy uchning otasi bo'lsa (o'sha qirradan kelgan bo'lsak)
- Qo'shni qora bo'lsa
- Graf daraxt bo'lsa
= Yo'naltirilmagan qirra ikki tomonlama. v ni ochgan qirra orqali otaga qaytish sikl emas.

? Python da 2·10⁵ uchli zanjir grafda rekursiv DFS ishlatildi. Nima bo'ladi?
- Hammasi joyida
+ RecursionError yoki dastur stek to'lib to'xtaydi
- Faqat sekinlashadi
- Natija noto'g'ri, lekin xato chiqmaydi
= Standart chegara 1000. Uni oshirsa ham C-stek yetmasligi mumkin. Iterativ DFS ishlating.

? BFS va DFS ning qaysi biri vaznsiz grafda eng qisqa yo'lni kafolatlaydi?
+ Faqat BFS
- Faqat DFS
- Ikkalasi ham
- Hech biri
= DFS chuqur ketadi va maqsadga uzun yo'l bilan birinchi yetishi mumkin.
```
