---
id: asoslar
station: Asoslar
title: Graf nima va u masalada qanday yashiringan
sub: Atamalar, graf turlari, darajalar lemmasi, daraxt xossalari va cheklovlardan murakkablikni taxmin qilish.
line: base
level: 1
time: 30
prereq:
algos:
keys: graph vertex edge degree handshake tree daraja atama
problems: lc-1791, lc-997, lc-1557
---
## Graf — munosabatlar modeli

**Graf** — bu ob'ektlar va ular orasidagi bog'lanishlar. Ob'ektlar **uchlar** (vertex, node), bog'lanishlar **qirralar** (edge) deyiladi. Odatda G = (V, E) deb yoziladi, uchlar soni `n = |V|`, qirralar soni `m = |E|`.

Olimpiada masalalarida «graf» so'zi ko'pincha umuman uchramaydi. Shaharlar va yo'llar, do'stlar va tanishlik, jadval kataklari, o'yin holatlari, vazifalar va ularning tartibi — hammasi graf. Birinchi qadam doim bir xil: **uch nima, qirra nima?** Shu savolga javob topilsa, masalaning yarmi yechilgan bo'ladi.

## Asosiy atamalar

| Atama | Ma'nosi | Misol |
|---|---|---|
| Qo'shni uchlar | Qirra bilan tutashgan ikki uch | yo'l bilan bog'langan ikki shahar |
| Daraja `deg(v)` | v ga tutashgan qirralar soni | shahardan chiqadigan yo'llar soni |
| Yo'l | ketma-ket qo'shni uchlar `v₀, v₁, …, vₖ` | marshrut |
| Oddiy yo'l | uchlari takrorlanmaydigan yo'l | — |
| Sikl | `v₀ = vₖ` bo'lgan yo'l, kamida bitta qirra | aylanma marshrut |
| Bog'langan graf | istalgan ikki uch orasida yo'l bor | — |
| Komponent | maksimal bog'langan qism | alohida orollar |
| Sirtmoq (self-loop) | uchni o'ziga ulaydigan qirra | `v — v` |
| Karrali qirralar | bir juft uch orasidagi bir nechta qirra | ikki shahar orasida ikki yo'l |

Sirtmoq va karrali qirralari yo'q graf **oddiy graf** deyiladi. Masala shartida «there are no multiple edges / self-loops» degan jumla bo'lmasa, ular bo'lishi mumkin deb hisoblang. Bu kod yozishda muhim: masalan, ko'prik izlashda ota qirrasini uch raqami bilan emas, qirra raqami bilan o'tkazib yuborish kerak.

## Graf turlari

- **Yo'naltirilmagan** graf: qirra ikki tomonlama, `u — v`. **Yo'naltirilgan** graf (digraph): qirra bir tomonlama, `u → v`. Yo'naltirilgan grafda daraja ikkiga bo'linadi: kiruvchi `in(v)` va chiquvchi `out(v)`.
- **Vaznli** graf: har qirrada son — uzunlik, narx, vaqt yoki sig'im.
- **Daraxt**: bog'langan va siklsiz graf. **O'rmon** — har komponenti daraxt.
- **DAG** (directed acyclic graph): siklsiz yo'naltirilgan graf. Vazifalar ketma-ketligi, bog'liqliklar.
- **Ikki bo'lakli** (bipartite) graf: uchlarni ikki guruhga bo'lsa bo'ladi, har qirra guruhlar orasida. Talabalar va loyihalar, ishchilar va ishlar.
- **To'liq** graf `Kₙ`: har ikki uch qo'shni, `m = n(n − 1)/2`.
- **Funksional** graf: har uchdan aynan bitta qirra chiqadi (`v → f(v)`). Permutatsiyalar va «keyingi holat» masalalari.

## Darajalar lemmasi

Har qirra ikkita uchning darajasiga bittadan qo'shiladi. Shuning uchun:

```formula
deg(v₁) + deg(v₂) + … + deg(vₙ) = 2m
```

Bundan muhim natija chiqadi: **toq darajali uchlar soni doim juft**. Yig'indi juft, juft darajalar yig'indini o'zgartirmaydi, demak toq darajalar soni juft bo'lishi kerak.

Yo'naltirilgan grafda har qirra bitta chiquvchi va bitta kiruvchi darajani beradi: `Σ out(v) = Σ in(v) = m`.

:::olimp
Darajalar lemmasi Euler yo'li masalalarida asosiy shart bo'ladi: yo'l mavjud bo'lishi uchun toq darajali uchlar 0 ta yoki 2 ta bo'lishi kerak. Konstruktiv masalalarda «bunday graf mavjudmi?» savoliga ko'pincha shu lemma bilan «yo'q» deb javob beriladi.
:::

## Daraxtning xossalari

n ta uchli graf uchun quyidagi shartlar teng kuchli — ixtiyoriy ikkitasi bajarilsa, uchinchisi ham bajariladi va graf daraxt bo'ladi:

1. Graf bog'langan.
2. Grafda sikl yo'q.
3. Qirralar soni `n − 1`.

Yana ikki foydali xossa: daraxtda istalgan ikki uch orasida **yagona oddiy yo'l** bor, va daraxtga istalgan yangi qirra qo'shilsa, **aynan bitta** sikl hosil bo'ladi.

:::isbot Isbot g'oyasi: nega bog'langan siklsiz grafda n − 1 qirra bor
Siklsiz bog'langan grafda kamida ikkita barg (darajasi 1 uch) bor: eng uzun oddiy yo'lning ikki uchini oling — ularning boshqa qo'shnisi yo'q, aks holda yo'l uzayardi yoki sikl hosil bo'lardi. Bargni va uning qirrasini olib tashlasak, graf bog'langan va siklsiz qoladi, uchlar ham, qirralar ham bittaga kamayadi. Bitta uch qolguncha takrorlaymiz: unda 0 qirra bor. Demak boshida qirralar soni uchlar sonidan aynan bittaga kam edi.
:::

## Masalada grafni ko'rish

| Shartdagi belgi | Uchlar | Qirralar |
|---|---|---|
| «shaharlar va yo'llar» | shaharlar | yo'llar |
| `n × m` jadval, `#` va `.` | kataklar | yonma-yon bo'sh kataklar |
| «bir harakatda» holatdan holatga | holatlar | harakatlar |
| «x vazifa y dan oldin bajarilishi kerak» | vazifalar | `x → y` |
| «a va b birga bo'lmasligi kerak» | odamlar | ziddiyat qirrasi |
| «har element p[i] ga o'tadi» | indekslar | `i → p[i]` (funksional graf) |
| «a yoki b rost bo'lishi kerak» | literallar | implikatsiyalar (2-SAT) |

Graf hamma vaqt xotirada saqlanishi shart emas. Jadvalda qo'shnilarni `(r ± 1, c)` va `(r, c ± 1)` formulasi bilan hisoblash mumkin. Bunday graf **yashirin** (implicit) deyiladi.

## Cheklovlardan murakkablikka

Masala sharti qaysi algoritm kutilayotganini ko'pincha cheklovlar orqali aytadi. Taxminiy qoida: 1 soniyada Java `10⁸`–`5·10⁸` oddiy amal, Python `10⁷` atrofida (PyPy 5–10 marta tezroq).

| Cheklov | Mos murakkablik | Odatiy algoritmlar |
|---|---|---|
| `n ≤ 20` | `O(2ⁿ · n²)` | bitmask DP (Gamilton yo'li) |
| `n ≤ 500` | `O(n³)` | Floyd–Warshall, Kuhn zich grafda |
| `n ≤ 5000` | `O(n²)` | har uchdan BFS, matritsali Prim |
| `n, m ≤ 2·10⁵` | `O((n + m) log n)` | Dijkstra, Kruskal, LCA, HLD |
| `n, m ≤ 10⁶` | `O(n + m)` | BFS, DFS, DSU, SCC |

:::maslahat
Cheklovlar ichida `m` ni alohida o'qing. `n ≤ 10⁵`, lekin `m ≤ 10⁵` bo'lsa, graf siyrak — qo'shnilik ro'yxati kerak. `n ≤ 1000` va «har juft orasida masofa berilgan» bo'lsa, graf zich — matritsa qulayroq.
:::

```quiz
? 7 ta uchli grafda uchlarning darajalari 3, 3, 2, 2, 2, 1, 1. Qirralar soni nechta?
- 14
+ 7
- 6
- Bunday graf mavjud emas
= Darajalar yig'indisi 14 = 2m, demak m = 7. Toq darajalar soni 4 ta — juft, ziddiyat yo'q.

? Darajalari 3, 3, 3, 2, 2 bo'lgan graf mavjudmi?
- Ha, masalan to'rtburchak va diagonal
+ Yo'q, chunki toq darajali uchlar soni toq
- Ha, faqat yo'naltirilgan bo'lsa
= Yig'indi 13 — toq, lekin u 2m ga teng bo'lishi kerak. Toq darajali uchlar soni (3 ta) toq — bu darajalar lemmasiga zid.

? 10 ta uchli bog'langan grafda 9 ta qirra bor. Bu graf haqida nima deyish mumkin?
+ Bu daraxt: siklsiz va har ikki uch orasida yagona yo'l bor
- Unda aynan bitta sikl bor
- Unda kamida ikkita komponent bor
- Hech narsa deb bo'lmaydi
= Bog'langan va qirralar n − 1 ta — bu ikki shart daraxtni aniqlaydi.

? n ≤ 2·10⁵, m ≤ 2·10⁵, vaznli graf, bitta manbadan masofalar so'ralgan. Qaysi murakkablik kutiladi?
- O(n³)
- O(n²)
+ O((n + m) log n)
- O(2ⁿ)
= Bu Dijkstra uchun odatiy cheklov. O(n²) ham 4·10¹⁰ amal — juda sekin.

? Jadvalda 1000 × 1000 katak. Yashirin graf uchun nechta uch bo'ladi?
- 1000
- 2000
+ 10⁶
- 4·10⁶
= Har katak — uch. Qirralar har katakdan ko'pi bilan 4 ta, ya'ni taxminan 2·10⁶.
```
