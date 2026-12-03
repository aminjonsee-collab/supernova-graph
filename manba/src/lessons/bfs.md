---
id: bfs
station: BFS
title: BFS — kenglik bo'yicha qidiruv
sub: Vaznsiz grafda eng qisqa yo'llar, yo'lni tiklash, jadvalda qidiruv va ko'p manbali BFS.
line: trav
level: 1
time: 45
prereq: saqlash
algos: bfs
keys: breadth first search queue navbat shortest path grid multi-source
problems: cses-1667, cses-1193, cf-520B, lc-994, cses-1194, cses-1707, cf-1205B, cf-1037D, cf-1272E, lc-127
---
## G'oya: to'lqin

Suv tomchisi ko'lga tushganini tasavvur qiling. To'lqin avval 1 qadam uzoqlikdagi nuqtalarga, keyin 2 qadamdagilarga, keyin 3 qadamdagilarga yetadi. **BFS** (breadth-first search) grafda aynan shunday ishlaydi: manba `s` dan boshlab uchlarni **masofa tartibida** ochadi — avval masofasi 0 bo'lgan, keyin 1, keyin 2 va hokazo.

Buning uchun **navbat** (queue) ishlatiladi: birinchi qo'shilgan uch birinchi chiqadi. Har uch navbatga aynan bir marta — birinchi marta ko'rilganda — qo'shiladi.

```text
dist[*] = ∞;  dist[s] = 0;  q = [s]
while q bo'sh emas:
    v = q.pop_front()
    for to in adj[v]:
        if dist[to] == ∞:            # birinchi marta ko'rildi
            dist[to] = dist[v] + 1
            par[to] = v
            q.push_back(to)
```

## Nega bu eng qisqa yo'llarni beradi

:::isbot Isbot: navbat har doim masofa bo'yicha saralangan
Da'vo: istalgan vaqtda navbatdagi uchlar masofalari `d, d, …, d, d+1, …, d+1` ko'rinishida — avval bir nechta `d`, keyin bir nechta `d + 1`. Boshida navbatda faqat `s` (masofa 0). Navbat boshidan masofasi `d` bo'lgan `v` olinsa, uning yangi qo'shnilari `d + 1` bilan oxiriga qo'shiladi — tartib buzilmaydi.

Demak uchlar navbatdan masofa o'sish tartibida chiqadi. Faraz qilaylik, `dist[to]` noto'g'ri — haqiqiy masofa `k`, biz esa `k` dan katta yozdik. Haqiqiy eng qisqa yo'lda `to` dan oldingi uch `u` ning masofasi `k − 1`. `u` navbatdan `to` ning hozirgi «otasi»dan oldin chiqqan bo'lardi va `to` ni `k` masofa bilan birinchi bo'lib ochgan bo'lardi. Ziddiyat.
:::

Har uch bir marta navbatga kiradi, har qirra bir (yo'naltirilmagan grafda ikki) marta ko'riladi: **O(n + m)**.

## Qo'lda bajarish

Grafni olamiz: qirralar 1–2, 1–3, 2–4, 2–5, 3–5, 4–6, 5–6. Manba 1. Qo'shnilar raqam bo'yicha o'sish tartibida.

| Qadam | Olingan uch | Yangi ochilganlar (dist) | Navbat keyin |
|---|---|---|---|
| 0 | — | 1 (0) | 1 |
| 1 | 1 | 2 (1), 3 (1) | 2, 3 |
| 2 | 2 | 4 (2), 5 (2) | 3, 4, 5 |
| 3 | 3 | — (5 allaqachon bor) | 4, 5 |
| 4 | 4 | 6 (3) | 5, 6 |
| 5 | 5 | — | 6 |
| 6 | 6 | — | bo'sh |

Natija: `dist = [0, 1, 1, 2, 2, 3]`, `par[6] = 4`, `par[4] = 2`, `par[2] = 1`. Yo'l: 1 → 2 → 4 → 6.

@viz bfs Navbatning o'zgarishini, `dist` va `par` massivlarini har qadamda kuzating. «Bashorat» rejimini yoqing: keyingi qaysi uch olinishini o'zingiz tanlaysiz.

## Yo'lni tiklash

`par[to] = v` — `to` ga qaysi uchdan kelganimiz. Maqsaddan boshlab ota ko'rsatkichlari bo'yicha manbagacha yuramiz, keyin ro'yxatni teskari aylantiramiz.

@code bfs CSES 1667 «Message Route». Kirish: `n m` va `m` ta yo'naltirilmagan qirra. Chiqish: 1 dan n gacha eng qisqa yo'ldagi uchlar soni va yo'lning o'zi, yoki `IMPOSSIBLE`.

:::tuzoq
Uchni **navbatga qo'shganda** ko'rilgan deb belgilang, navbatdan olganda emas. Aks holda bitta uch navbatga ko'p marta tushadi: to'liq grafda navbat `O(n²)` ga o'sadi va vaqt ham, xotira ham oshib ketadi.
:::

:::tuzoq
Python da navbat uchun `list.pop(0)` ishlatmang — u `O(n)`. `collections.deque` va `popleft()` kerak. Java da `ArrayDeque` — `LinkedList` dan tezroq.
:::

## Jadvalda BFS

Kataklar uch, yonma-yon bo'sh kataklar qirra. Har katak uchun qaysi yo'nalish bilan kelinganini (`how`) saqlasak, yo'lni harflar ketma-ketligi sifatida tiklash oson: oxiridan boshlab `how` ning teskarisiga yuramiz.

@code grid_bfs CSES 1193 «Labyrinth». Kirish: `n m` va jadval (`A` — boshlanish, `B` — maqsad, `#` — devor). Chiqish: `YES`, uzunlik va `L/R/U/D` yo'l yoki `NO`.

## Ko'p manbali BFS

Bir nechta boshlang'ich nuqta bo'lsa (hamma yong'in o'choqlari, hamma yirtqichlar), ularning **hammasini boshida** `dist = 0` bilan navbatga qo'ying. Natija: har uchdan **eng yaqin** manbagacha masofa. Bu bitta BFS — `O(n + m)`, `k` ta alohida BFS emas.

:::olimp
«Monsters» (CSES 1194) klassik sxema: avval yirtqichlardan ko'p manbali BFS — har katakka yirtqich qachon yetishini topamiz. Keyin odamdan BFS: katakka faqat yirtqichdan **qat'iy oldin** yetib borsa bo'ladi. Ko'p masalalar shu ikki bosqichli g'oyaga keltiriladi.
:::

## Eng qisqa sikl (girth)

Har uchdan BFS qiling. BFS paytida allaqachon ko'rilgan, lekin ota bo'lmagan qo'shni `to` topilsa, `dist[v] + dist[to] + 1` uzunlikdagi sikl bor. Hamma manbalar bo'yicha minimum — eng qisqa sikl. Murakkablik `O(n · (n + m))`, `n ≤ 2500` uchun yetarli (CSES 1707).

## Holatlar ustida BFS

Uch faqat joy emas, `(joy, qo'shimcha ma'lumot)` bo'lishi mumkin: `(katak, kalitlar to'plami)`, `(son, qadamlar soni mod 3)`. Har harakat — qirra. Agar har harakat narxi bir xil bo'lsa, BFS eng kam harakatlar sonini beradi. Batafsil — «Holatlar grafi» darsida.

```quiz
? BFS da uch qachon «ko'rilgan» deb belgilanishi kerak?
+ Navbatga qo'shilganda
- Navbatdan olinganda
- Barcha qo'shnilari ko'rib chiqilgandan keyin
- Farqi yo'q
= Navbatga qo'shishda belgilansa, har uch navbatga bir marta tushadi va murakkablik O(n + m) bo'ladi.

? Vaznli grafda (vaznlar 1 dan 10 gacha) BFS eng qisqa yo'lni beradimi?
- Ha, har doim
+ Yo'q, BFS qirralar sonini minimallashtiradi, vaznlar yig'indisini emas
- Faqat graf daraxt bo'lsa
- Faqat vaznlar juft bo'lsa
= BFS «qadamlar soni» bo'yicha qidiradi. Vaznlar har xil bo'lsa Dijkstra kerak (0/1 vaznlar uchun — 0-1 BFS).

? Navbatda bir vaqtning o'zida masofalari 3, 3, 4, 4, 4 bo'lgan uchlar bor. Navbatda masofasi 5 bo'lgan uch paydo bo'lishi mumkinmi?
- Ha, darhol
+ Ha, lekin faqat barcha 3-masofali uchlar olinib bo'lgandan keyin
- Yo'q, hech qachon
- Faqat graf yo'naltirilgan bo'lsa
= Navbatda doim ko'pi bilan ikki xil qiymat: d va d + 1. 5 qo'shilishi uchun avval 4-masofali uch navbat boshiga chiqishi kerak.

? 100 ta yong'in o'chog'idan har katakkacha eng qisqa masofani topish kerak. Eng yaxshi yondashuv?
- Har o'choqdan alohida BFS, keyin minimum
+ Hamma o'choqlarni boshida navbatga qo'yib, bitta BFS
- Dijkstra
- Floyd–Warshall
= Ko'p manbali BFS O(n + m) da ishlaydi; 100 ta BFS 100 marta sekinroq.

? par massivi bo'yicha yo'l qanday tartibda tiklanadi?
- Manbadan maqsadga
+ Maqsaddan manbaga, keyin teskari aylantiriladi
- Tasodifiy
- BFS tartibida
= par[v] — v dan bitta orqaga qadam. Shuning uchun maqsaddan boshlab yuramiz.
```
