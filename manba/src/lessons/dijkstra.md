---
id: dijkstra
station: Dijkstra
title: Dijkstra algoritmi
sub: Manfiy bo'lmagan vaznli grafda eng qisqa yo'llar: isbot, ustuvor navbat, eskirgan yozuvlar, yo'llar sonini hisoblash.
line: sp
level: 2
time: 55
prereq: bfs
algos: dijkstra
keys: shortest path priority queue heap relaxation eng qisqa yo'l
problems: cses-1671, lc-743, lc-1631, lc-1514, cf-20C, cses-1202, lc-1976, lc-1786, cf-545E, cf-1307D, lc-2203, cses-1196, cf-786B
---
## G'oya

BFS hamma qirra bir xil uzunlikda bo'lganda ishlaydi. Vaznlar har xil bo'lsa, «navbatdan birinchi chiqqan — eng yaqin» degan xossa buziladi. **Dijkstra** buni tiklaydi: har qadamda **hali yakunlanmagan uchlar ichidan masofasi eng kichigini** oladi va uni yakunlaydi. Eng kichik qiymatni tez topish uchun **ustuvor navbat** (heap) ishlatiladi.

Asosiy amal — **relaksatsiya**: `v` dan `to` ga `w` vaznli qirra bo'lsa va `dist[v] + w < dist[to]`, demak `to` ga yaxshiroq yo'l topildi.

## Nega to'g'ri (vaznlar manfiy bo'lmasa)

:::isbot Isbot: olingan uchning masofasi endi o'zgarmaydi
Faraz qilaylik, navbatdan `v` olindi (`dist[v] = d` — yakunlanmaganlar orasida eng kichigi), lekin haqiqiy eng qisqa yo'l undan qisqaroq. Shu yo'lni manbadan boshlab kuzatamiz: u yakunlangan uchlardan boshlanadi va qaysidir joyda birinchi marta yakunlanmagan uch `x` ga chiqadi. `x` ning oldingi uchi yakunlangan va uning qirralari relaksatsiya qilingan, demak `dist[x] ≤` (yo'lning `x` gacha qismi). Vaznlar manfiy bo'lmagani uchun yo'lning qolgan qismi uzunlikni kamaytirmaydi: `dist[x] ≤ yo'l uzunligi < d`. Lekin `v` — eng kichik `dist` li yakunlanmagan uch edi, ya'ni `d ≤ dist[x]`. Ziddiyat.
:::

Isbotning kalit qismi — «yo'lning qolgan qismi uzunlikni kamaytirmaydi». Manfiy qirra bo'lsa aynan shu buziladi.

:::misol Manfiy qirra Dijkstrani buzadi
Qirralar: `1 → 2 (2)`, `1 → 3 (3)`, `3 → 2 (−2)`. Dijkstra 1 dan boshlab avval 2 ni (`dist = 2`) yakunlaydi. Keyin 3 dan `3 + (−2) = 1 < 2` topiladi, lekin 2 allaqachon «yakunlangan». Haqiqiy javob 1, Dijkstra 2 ni ko'rsatishi mumkin. Manfiy vaznlar uchun Bellman–Ford kerak.
:::

## Eskirgan yozuvlar bilan amalga oshirish

Java `PriorityQueue` va Python `heapq` da elementning kalitini kamaytirish amali yo'q. Shuning uchun masofa yaxshilanganda **yangi juftlik** `(dist, v)` qo'shamiz, eskisi navbatda qoladi. Navbatdan olinganda `d != dist[v]` bo'lsa — bu eskirgan yozuv, uni tashlab ketamiz. Navbatda jami `O(m)` yozuv bo'ladi, murakkablik **O((n + m) log m)**.

@code dijkstra CSES 1671 «Shortest Routes I». Kirish: `n m` va yo'naltirilgan `a b c`. Chiqish: 1 dan har shahargacha eng qisqa masofa.

:::tuzoq
Masofalar `int` ga sig'maydi: `n = 10⁵` uchli yo'lda har qirra `10⁹` bo'lsa, yig'indi `10¹⁴`. Java da `long` ishlating va `Integer.MAX_VALUE` ga `w` qo'shib to'lib ketishga yo'l qo'ymang. «Cheksizlik» sifatida `Long.MAX_VALUE` ga hech narsa qo'shilmaydi — kodda masofa faqat navbatdan olingan, chekli `d` ga qo'shiladi.
:::

:::tuzoq
Eskirgan yozuv tekshiruvi (`if d != dist[v]: continue`) yozilmasa, javob baribir to'g'ri chiqadi, lekin har uch ko'p marta qayta ishlanadi va eng yomon holatda murakkablik `O(n · m)` ga yetadi. Bu TLE ning keng tarqalgan sababi.
:::

@viz dijkstra Ustuvor navbat tarkibini kuzating: `✗` belgili yozuvlar eskirgan. «Bashorat» rejimida navbatdagi eng kichik masofali uchni o'zingiz toping.

## Yo'lni tiklash va yo'llar soni

`par[to] = v` relaksatsiya paytida yoziladi — BFS dagidek tiklanadi. Ko'p masalalar masofadan tashqari qo'shimcha ma'lumot so'raydi: eng qisqa yo'llar soni, ular ichida eng kam yoki eng ko'p qirralisi. Qoida:

- `nd < dist[to]` — yangi, qisqaroq yo'l: hammasini `v` dan **qayta yozamiz**;
- `nd == dist[to]` — yana bitta eng qisqa yo'l: soni **qo'shiladi**, min/max yangilanadi.

Bu to'g'ri ishlaydi, chunki `v` navbatdan olinganda uning hamma eng qisqa yo'llari allaqachon hisoblangan (vaznlar musbat bo'lsa).

@code investigation CSES 1202 «Investigation». Chiqish: eng arzon narx, shunday yo'llar soni (mod 10⁹+7), ular ichida eng kam va eng ko'p parvozlar soni.

## Variantlar

- **Ko'p manbali**: hamma manbalarni `dist = 0` bilan navbatga qo'ying.
- **Hammadan bitta maqsadgacha**: teskari grafda maqsaddan Dijkstra.
- **Zich graf** (`m ≈ n²`): heapsiz `O(n²)` variant — har qadamda eng kichik `dist` ni oddiy sikl bilan qidiring. `n ≤ 5000` da heapli variantdan tezroq.
- **Bottleneck yo'l**: yo'l narxi — maksimal qirra (LeetCode 1631). Dijkstra `max` bilan ham to'g'ri, chunki u ham monoton.
- **Ehtimollik ko'paytmasi** (LeetCode 1514): ko'paytirish `[0, 1]` dagi sonlarga — qiymat kamaymaydi, max-heap bilan ishlaydi.
- **k-chi eng qisqa yo'l**: har uch navbatdan `k` martagacha chiqishiga ruxsat bering; maqsad `k`-marta chiqqanda javob tayyor (CSES 1196).

:::olimp
Graf juda katta, lekin tuzilishi maxsus bo'lsa (masalan, «`[l, r]` oralig'idagi hamma uchlarga qirra»), qirralarni segment daraxt uchlariga yo'naltirib, `O((n + q) log n)` qirrali yordamchi graf quriladi va Dijkstra shu grafda ishlaydi (CF 786B «Legacy»).
:::

```quiz
? Dijkstra navbatdan uchni olgandan keyin uning masofasi o'zgarishi mumkinmi (vaznlar ≥ 0)?
- Ha, keyingi relaksatsiyalarda
+ Yo'q, u yakuniy
- Faqat yo'naltirilmagan grafda
- Faqat bir xil vaznlar bo'lsa
= Bu algoritmning asosiy invarianti, isboti yuqorida.

? Lazy (eskirgan yozuvli) Dijkstra da navbatda eng ko'p nechta element bo'lishi mumkin?
- n
+ O(m)
- O(n²)
- O(log n)
= Har muvaffaqiyatli relaksatsiya bitta yozuv qo'shadi, relaksatsiyalar soni ≤ m.

? Qaysi holatda Dijkstra noto'g'ri javob berishi mumkin?
- Graf yo'naltirilgan bo'lsa
- Vaznlar 0 ga teng bo'lsa
+ Manfiy vaznli qirra bo'lsa
- Graf bog'lanmagan bo'lsa
= Nol vaznlar muammo emas. Manfiy qirra «yakunlangan» uchni yaxshilashi mumkin.

? Eng qisqa yo'llar sonini hisoblashda nd == dist[to] bo'lsa nima qilinadi?
- cnt[to] = cnt[v]
+ cnt[to] += cnt[v]
- cnt[to] = 1
- Hech narsa
= Teng uzunlikdagi yangi yo'llar oilasi qo'shiladi.

? Hamma uchlardan bitta n uchgacha masofalar kerak (yo'naltirilgan graf). Eng yaxshi usul?
- n marta Dijkstra
+ Teskari grafda n dan bitta Dijkstra
- Floyd–Warshall
- BFS
= Qirralarni teskari qilsak, «v dan n gacha» «n dan v gacha» ga aylanadi.
```
