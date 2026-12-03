---
id: euler
station: Euler yo'li
title: Euler yo'li va sikli
sub: Mavjudlik shartlari, Hierholzer algoritmi (stek bilan), yo'naltirilgan va yo'naltirilmagan graflar, De Bruijn ketma-ketligi.
line: conn
level: 2
time: 45
prereq: dfs
algos: euler
keys: euler path circuit hierholzer de bruijn eyler yo'li
problems: cses-1691, cses-1693, cses-1692, lc-332, lc-753, lc-2097, cses-2078, cf-508D, cf-1361C
---
## Ta'rif va shartlar

**Euler yo'li** — grafning har qirrasidan aynan bir marta o'tadigan yo'l. Boshlanishi va oxiri bir xil bo'lsa — **Euler sikli**. Bu Kenigsberg ko'priklari masalasidan kelib chiqqan, graf nazariyasidagi eng eski natija.

**Yo'naltirilmagan graf** (qirrasi bor uchlar bitta komponentda bo'lishi kerak):

- Euler sikli ⇔ hamma uchlarning darajasi juft;
- Euler yo'li ⇔ toq darajali uchlar 0 ta yoki aynan 2 ta (yo'l shu ikkitasi orasida).

**Yo'naltirilgan graf** (qirralar zaif bog'langan bo'lishi kerak):

- Euler sikli ⇔ har uchda `in = out`;
- Euler yo'li ⇔ yoki hammasi teng, yoki bitta uchda `out − in = 1` (boshlanish), bittasida `in − out = 1` (tugash), qolganlarda teng.

Zaruriylik oddiy: yo'l uchdan o'tganda bitta kirish va bitta chiqishni «ishlatadi», shuning uchun oraliq uchlarda daraja juft bo'lishi kerak. Yetarlilikni algoritm ko'rsatadi.

## Hierholzer algoritmi

```text
st = [start]
while st:
    v = st.top()
    if v da ishlatilmagan qirra (v, to) bor:
        qirrani belgilash;  st.push(to)
    else:
        path.append(st.pop())
path ni teskari aylantirish (yo'naltirilgan grafda shart)
```

G'oya: boshdan yurib, qirralar tugaguncha boramiz — bu albatta boshlanish nuqtasiga (sikl uchun) yoki tugash nuqtasiga (yo'l uchun) olib keladi, chunki daraja shartlari boshqa uchda «qolib ketish»ga yo'l qo'ymaydi. Ammo hamma qirralar yurilmagan bo'lishi mumkin. Shuning uchun stekdan orqaga qaytayotganda, ishlatilmagan qirrasi bor uchda yangi sikl boshlaymiz va u avtomatik ravishda javobga «qistiriladi». Uch javobga faqat undan chiquvchi qirralar tugaganda yoziladi.

Har uch uchun `ptr[v]` — keyingi tekshiriladigan qirra indeksi. Shu tufayli har qirra bir marta ko'riladi: **O(n + m)**.

@code euler_undirected CSES 1691 «Mail Delivery». Kirish: `n m` va ko'chalar. Chiqish: 1 dan boshlanib 1 da tugaydigan, har ko'chadan bir marta o'tadigan marshrut yoki `IMPOSSIBLE`.

@code euler_directed CSES 1693 «Teleporters Path». Yo'naltirilgan graf, 1 dan n gacha Euler yo'li.

@viz euler Uyni qalamni ko'tarmasdan chizish: toq darajali ikki uchdan biridan boshlanadi. Qirra yorliqlari — o'tish tartibi.

:::tuzoq Bog'lanishni tekshirishni unutmang
Daraja shartlari bajarilgan, lekin qirralar ikki alohida komponentda bo'lsa, Euler yo'li yo'q. Alohida BFS shart emas: Hierholzer tugagach, javob uzunligi `m + 1` ekanini tekshiring — qisqa bo'lsa, ba'zi qirralar yetib bo'lmas joyda qolgan. Ikkala kod ham shunday qiladi.
:::

:::tuzoq Yo'naltirilmagan qirrani ikki marta ishlatmaslik
Yo'naltirilmagan grafda qirra ikkala uchning ro'yxatida turadi. Ishlatilganini **qirra raqami** bo'yicha belgilang (`used[id]`), aks holda bir qirradan ikki tomonga o'tib ketiladi.
:::

## De Bruijn ketma-ketligi

`k` harfli alifboda har `n` uzunlikdagi satr aynan bir marta qism satr bo'lib keladigan eng qisqa ketma-ketlik. Uchlar — `n − 1` uzunlikdagi satrlar, har uchdan `k` ta qirra (bitta harf qo'shish). Har uchda `in = out = k` — Euler sikli bor. Sikl bo'ylab harflarni yozsak, `kⁿ + n − 1` uzunlikdagi javob (CSES 1692, LeetCode 753 «Cracking the Safe»).

:::olimp Satrlarni yig'ish
«Har satr oxirgi ikki harfi keyingisining birinchi ikki harfi bilan mos keladigan tartibda yozing» (CF 508D) — uchlar prefiks/suffikslar, satrlar — qirralar, javob — Euler yo'li. «Chiptalardan marshrutni tiklash» (LeetCode 332) — xuddi shu, qo'shnilarni leksikografik tartibda saralab Hierholzer.
:::

```quiz
? Yo'naltirilmagan grafda darajalar 2, 3, 4, 3, 2 (qirralar bitta komponentda). Euler yo'li bormi?
+ Ha, ikki toq darajali uch orasida
- Yo'q, toq darajali uchlar bor
- Faqat Euler sikli bor
- Aniqlab bo'lmaydi
= Toq darajali uchlar aynan 2 ta — yo'l mavjud, sikl esa yo'q.

? Yo'naltirilgan grafda (out − in) qiymatlari: +1, 0, 0, −1, +1, −1. Euler yo'li bormi?
- Ha
+ Yo'q
- Faqat sikl bor
- Faqat bog'langan bo'lsa ha
= +1 va −1 dan ikkitadan — ruxsat etilgani bittadan.

? Hierholzer tugadi, javobda m − 2 qirra bor. Bu nimani bildiradi?
- Kodda xato
+ Ba'zi qirralar boshlanish nuqtasidan yetib bo'lmaydigan komponentda
- Daraja sharti bajarilmagan
- Javob to'g'ri
= Daraja sharti tekshirilgan bo'lsa ham, qirralar bir nechta komponentda bo'lishi mumkin.

? Ikkilik alifboda (k = 2), n = 3 uchun De Bruijn ketma-ketligi uzunligi?
- 8
+ 10
- 6
- 9
= kⁿ + n − 1 = 8 + 2 = 10.
```
