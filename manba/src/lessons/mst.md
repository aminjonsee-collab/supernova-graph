---
id: mst
station: MST
title: Minimal skelet daraxt: Kruskal va Prim
sub: Kesim va sikl xossalari, ikki klassik algoritm, zich graf uchun O(n²) Prim, virtual uch va MST ga bog'liq so'rovlar.
line: tree
level: 2
time: 50
prereq: dsu
algos: kruskal, prim
keys: minimum spanning tree kruskal prim cut property mst skelet daraxt
problems: cses-1675, lc-1584, cf-1095F, cf-1245D, lc-1489, cf-1108F, cses-3407, cses-3409, cf-160D
---
## Masala

Bog'langan vaznli yo'naltirilmagan grafda barcha uchlarni bog'laydigan va qirralar vaznlari yig'indisi eng kichik bo'lgan qism grafni toping. Bunday qism graf albatta daraxt (sikl bo'lsa, undagi eng og'ir qirrani olib tashlash mumkin edi) — **minimal skelet daraxt** (MST, minimum spanning tree).

## Ikki asosiy xossa

**Kesim xossasi.** Uchlarni ixtiyoriy ikki bo'lakka `(S, V∖S)` bo'lamiz. Bo'laklar orasidagi qirralardan eng yengili biror MST ga kiradi.

**Sikl xossasi.** Ixtiyoriy siklda qat'iy eng og'ir qirra hech bir MST ga kirmaydi.

:::isbot Kesim xossasining isboti
`e` — kesimdagi eng yengil qirra, `T` — `e` ni o'z ichiga olmagan MST. `T` ga `e` ni qo'shsak, sikl hosil bo'ladi. Bu sikl kesimni kesib o'tadi va qaytadi, demak unda kesimdan o'tuvchi yana bir qirra `f` bor. `T + e − f` ham skelet daraxt va uning vazni `w(e) − w(f) ≤ 0` ga o'zgardi. Demak u ham minimal va `e` ni o'z ichiga oladi.
:::

Ikkala algoritm ham kesim xossasini turli kesimlar uchun qo'llaydi.

## Kruskal

Qirralarni vazn bo'yicha saralaymiz va ketma-ket ko'rib chiqamiz. Qirra ikki **turli** komponentni ulasa — olamiz, aks holda (sikl hosil qilardi) tashlaymiz. Komponentlarni DSU kuzatadi.

Olingan qirra — uning uchlaridan biri joylashgan komponent va qolgan graf orasidagi kesimda eng yengili (yengilroqlari allaqachon ko'rilgan va ularning hammasi komponentlar ichida). Kesim xossasi bo'yicha u MST ga kiradi.

@code kruskal CSES 1675 «Road Reparation». Kirish: `n m` va yo'llar `a b c`. Chiqish: minimal narx yoki `IMPOSSIBLE` (graf bog'lanmagan bo'lsa).

Murakkablik `O(m log m)` — saralash ustunlik qiladi.

@viz kruskal Komponentlar ranglar bilan birlashadi, rad etilgan qirralar qizil punktir. Pastda — saralangan qirralar va DSU ning `parent` massivi.

## Prim

Bitta uchdan boshlab daraxtni o'stiramiz: har qadamda daraxtdan chiquvchi eng yengil qirrani olamiz. Bu — «daraxt va qolganlar» kesimidagi eng yengil qirra. Amalga oshirish Dijkstraga juda o'xshaydi: heap da `(qirra vazni, uch)`, daraxtdagi uchlar qayta olinmaydi.

@code prim Xuddi shu masala Prim bilan.

@viz prim Punktir ko'k qirralar — navbatdagi nomzodlar, yashil — tanlanganlar.

:::maslahat Zich grafda O(n²) Prim
Nuqtalar orasidagi masofalar kabi to'liq grafda (`m = n²/2`) qirralarni saqlash va saralash qimmat. Heapsiz Prim: `minEdge[v]` massivi va har qadamda eng kichigini chiziqli qidirish. Har qadam `O(n)`, jami `O(n²)` — `n = 5000` gacha (LeetCode 1584).
:::

## MST bilan bog'liq masalalar

- **Maksimal skelet daraxt**: qirralarni kamayish tartibida saralang.
- **Virtual uch**: «har shaharda stansiya qurish `c_i` turadi yoki qo'shniga sim tortish» — 0-uchni qo'shib, `0 – i` qirraga `c_i` narx bering. Javob — kengaytirilgan grafning MST si (CF 1245D).
- **Minimal bottleneck**: «yo'ldagi eng og'ir qirrani minimallashtirish» — har ikki uch uchun javob MST dagi yo'lda.
- **Qirra biror MST ga kiradimi?** `(u, v, w)` kiradi ⇔ vazni `< w` bo'lgan qirralar orqali `u` va `v` bog'lanmagan. Bir xil vaznli qirralarni guruh qilib, guruhdan oldin DSU bilan tekshiriladi (CSES 3407, CF 160D).
- **Shu qirra bilan eng yaxshi daraxt**: MST + `w` − (MST dagi `u–v` yo'lida eng og'ir qirra). Yo'ldagi maksimum — LCA darsidagi binary lifting (CSES 3409, CF 609E).
- **MST yagonami?** Har bir MST da bir xil vazndagi qirralar soni bir xil. Bir xil vaznli guruh ichida «muqobil» qirralarni sanash — CF 1108F.

:::tuzoq
Kruskal da Java `Arrays.sort` ni `int[][]` uchun komparator bilan ishlatish yaxshi. `Integer.compare(x[2], y[2])` o'rniga `x[2] − y[2]` yozmang: vaznlar manfiy va katta bo'lsa ayirma to'lib ketadi.
:::

```quiz
? Grafdagi barcha qirralar vaznlari har xil. MST nechta?
+ Aynan bitta
- Kamida ikkita
- Qirralar soniga bog'liq
- n − 1 ta
= Vaznlar har xil bo'lsa, kesim xossasidagi «eng yengil qirra» har doim yagona — MST ham yagona.

? Siklda vaznlar 3, 7, 7, 2. Qaysi qirra hech bir MST ga kirmasligi kafolatlangan?
- 7 vaznli qirralarning ikkalasi
- 2 vaznli qirra
+ Hech qaysi — qat'iy eng og'ir qirra yo'q
- 3 vaznli qirra
= Sikl xossasi faqat qat'iy eng og'ir qirra uchun. Ikki 7 lik qirradan biri MST ga kirishi mumkin.

? Kruskalning murakkabligi nima bilan belgilanadi?
+ Qirralarni saralash: O(m log m)
- DSU: O(n²)
- BFS: O(n + m)
- O(n³)
= DSU amallari deyarli O(1), saralash ustun.

? 3000 ta nuqta, har ikkisi orasidagi masofa — qirra narxi. Qaysi variant eng mos?
- Kruskal (4.5·10⁶ qirrani saralash)
+ Heapsiz O(n²) Prim
- Floyd–Warshall
- Bellman–Ford
= To'liq grafda O(n²) Prim qirralarni saqlamaydi ham.
```
