---
id: bfs01
station: 0-1 BFS
title: 0-1 BFS
sub: Vaznlari faqat 0 yoki 1 bo'lgan grafda deque bilan chiziqli vaqtda eng qisqa yo'l.
line: sp
level: 2
time: 30
prereq: bfs, dijkstra
algos: bfs01
keys: zero one bfs deque 0-1 ikki tomonlama navbat
problems: cf-1063B, lc-1368, lc-2290
---
## Qachon kerak

Ko'p masalalarda harakatlar ikki xil: «bepul» (narx 0) va «pullik» (narx 1). Devorni buzmasdan yurish va buzib o'tish, strelka bo'yicha yurish va strelkani o'zgartirish, qirra yo'nalishi bo'yicha va teskarisiga yurish. Dijkstra bu yerda ham ishlaydi, lekin `O(m log n)`. **0-1 BFS** xuddi shu natijani `O(n + m)` da beradi va yozilishi soddaroq.

## Algoritm

Oddiy navbat o'rniga **deque** (ikki tomonlama navbat) olamiz:

- 0-vaznli qirra bo'ylab yaxshilangan uch — deque **boshiga** qo'yiladi (masofa o'zgarmadi, uni hozir qayta ishlash kerak);
- 1-vaznli qirra bo'ylab — **oxiriga** (masofa bittaga oshdi).

```text
dist[s] = 0;  dq = [s]
while dq:
    v = dq.pop_front()
    for (to, w) in adj[v]:
        if dist[v] + w < dist[to]:
            dist[to] = dist[v] + w
            if w == 0: dq.push_front(to)  else: dq.push_back(to)
```

:::isbot Nega to'g'ri
Invariant: deque dagi masofalar boshidan oxiriga kamaymaydi va ko'pi bilan ikki xil qiymat oladi — `d` va `d + 1`. Boshidan masofasi `d` bo'lgan uch olinadi; 0-qirra `d` ni boshiga qo'yadi, 1-qirra `d + 1` ni oxiriga — invariant saqlanadi. Demak uchlar deque dan masofa tartibida chiqadi — bu aynan Dijkstraning ishlash tartibi, faqat heap kerak emas. Dijkstra kabi, birinchi marta olinganda masofa yakuniy.
:::

Bitta uch deque ga bir necha marta tushishi mumkin (masofasi avval `d + 1`, keyin `d` bo'lib yaxshilansa). Eski yozuv olinganda u hech narsani yaxshilamaydi, shuning uchun natija to'g'ri. Har uch ko'pi bilan ikki marta qayta ishlanadi — murakkablik `O(n + m)`.

@code bfs01 Kirish: `n m` va yo'naltirilgan `a b w` (`w` = 0 yoki 1). Chiqish: 1 dan har uchgacha masofa, yetib bo'lmasa −1.

@viz bfs01 0-qirra bilan kelgan uch deque boshiga, 1-qirra bilan kelgani oxiriga tushishini kuzating.

## Tipik qo'llanishlar

- **Minimal qayta yo'naltirish**: yo'naltirilgan grafda qirra bo'yicha yurish 0, unga qarshi yurish 1. Javob — 1 dan n gacha yetish uchun nechta qirrani teskari qilish kerak.
- **Strelkali jadval** (LeetCode 1368): katakdagi strelka bo'yicha yurish 0, boshqa yo'nalish 1 (strelkani o'zgartirish).
- **To'siqlarni olib tashlash** (LeetCode 2290): bo'sh katakka kirish 0, to'siqqa kirish 1.
- **Chap/o'ng cheklangan labirint** (CF 1063B): yuqori va pastga yurish bepul, gorizontal harakat narxi bor.

:::maslahat Kichik butun vaznlar: Dial algoritmi
Vaznlar `0..K` oralig'ida va `K` kichik bo'lsa, `K + 1` ta «chelak» (bucket) dan iborat aylanma navbat bilan ham chiziqli vaqtga erishiladi. 0-1 BFS — `K = 1` uchun xususiy hol.
:::

:::tuzoq
Deque boshiga qo'shishni unutib, hammasini oxiriga qo'shsangiz, algoritm oddiy BFS ga aylanadi va 0-qirralarni 1 deb hisoblaydi. Yana bir xato — `dist[to]` ni tekshirmasdan har safar qo'shish: deque cheksiz o'sishi mumkin.
:::

```quiz
? 0-1 BFS da deque bir vaqtning o'zida masofalari 5, 5, 6, 6 bo'lgan uchlarni saqlayapti. 0-qirra orqali 5 dan yangi uch topildi. U qayerga qo'yiladi?
+ Boshiga, masofasi 5
- Oxiriga, masofasi 6
- O'rtaga
- Qo'yilmaydi
= 0-qirra masofani o'zgartirmaydi — uni joriy qatlam bilan birga hozir qayta ishlash kerak.

? 0-1 BFS ning murakkabligi?
+ O(n + m)
- O(m log n)
- O(n · m)
- O(n²)
= Har uch ko'pi bilan ikki marta qayta ishlanadi, heap yo'q.

? Vaznlar 0, 1 yoki 2 bo'lsa nima qilish mumkin?
- 0-1 BFS o'zgarishsiz ishlaydi
+ 2-vaznli qirrani oraliq uch bilan ikkita 1-vaznli qirraga bo'lish yoki Dial algoritmi
- Faqat Floyd–Warshall
- Hech narsa qilib bo'lmaydi
= Qirrani bo'lish uchlar sonini oshiradi, lekin chiziqli vaqt saqlanadi. Dial algoritmi K + 1 chelak bilan ishlaydi.
```
