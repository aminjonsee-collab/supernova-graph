---
id: scc
station: SCC
title: Kuchli bog'langan komponentlar
sub: Kosaraju va Tarjan algoritmlari, kondensatsiya grafi va unda DP, grafni kuchli bog'langan qilish.
line: conn
level: 2
time: 55
prereq: dfs, topo
algos: tarjan, kosaraju
keys: strongly connected components scc kosaraju tarjan condensation kondensatsiya
problems: cses-1682, cses-1683, cses-1686, cf-427C, cf-949C, cses-1685
---
## Ta'rif

Yo'naltirilgan grafda `u` va `v` **kuchli bog'langan**, agar `u ⇝ v` va `v ⇝ u` yo'llar bo'lsa. Bu ekvivalentlik munosabati, shuning uchun uchlar sinflarga — **kuchli bog'langan komponentlarga** (SCC) bo'linadi.

Har SCC ni bitta uchga siqsak, **kondensatsiya grafi** hosil bo'ladi. U doim **DAG**: agar ikki SCC orasida ikki tomonlama yo'l bo'lsa, ular bitta SCC bo'lardi. Bu SCC ning asosiy foydasi — har qanday yo'naltirilgan grafni DAG ga keltirib, topologik DP qilish mumkin.

## Kosaraju algoritmi

1. Grafda DFS qilib, uchlarni **chiqish tartibida** `order` ga yozamiz.
2. Barcha qirralarni teskari qilamiz: `Gᵀ`.
3. `order` ni oxiridan boshlab ko'ramiz: hali bo'yalmagan uchdan `Gᵀ` da DFS — topilgan hamma uch bitta yangi SCC.

:::isbot Nega ishlaydi
Kondensatsiyada `C₁ → C₂` qirra bo'lsa, 1-bosqichda `C₁` ning eng kech tugagan uchi `C₂` ning hamma uchlaridan kech tugaydi (DFS `C₁` dan `C₂` ga o'tadi va uni to'liq tugatib qaytadi, yoki `C₂` ni oldin to'liq tugatgan bo'ladi). Demak `order` oxiridan birinchi bo'lib **manba** komponentdagi uch olinadi. `Gᵀ` da manba komponent **oqim** (chiqish qirrasi yo'q) bo'lib qoladi — DFS undan chiqib keta olmaydi va aynan shu SCC ni bo'yaydi. Uni olib tashlasak, qolgan graf uchun ham xuddi shunday.
:::

@code scc_kosaraju CSES 1683 «Planets and Kingdoms». Kirish: `n m` va yo'naltirilgan teleportlar. Chiqish: SCC lar soni va har planetaning SCC raqami.

@viz kosaraju Birinchi bosqichda chiqish tartibi yig'iladi, keyin strelkalar teskari aylanadi va har DFS bitta komponentni bo'yaydi.

## Tarjan algoritmi

Bitta DFS. Ko'priklardagi kabi `tin` va `low`, lekin `low` faqat **hali stekda turgan** uchlar orqali yangilanadi (boshqa, tugallangan SCC larga qirralar e'tiborga olinmaydi). Uchlar ko'rilganda alohida stekka qo'yiladi. `dfs(v)` tugaganda `low[v] == tin[v]` bo'lsa — `v` SCC ning «ildizi»: stekdan `v` gacha hamma uchlarni olib, bitta komponentga yozamiz.

@code scc_tarjan Xuddi shu masala Tarjan bilan.

@viz tarjan `tin/low` yorliqlari, stek holati va har topilgan SCC ning rangi.

:::maslahat Qaysi birini tanlash
Kosaraju tushunish va iterativ yozish uchun oson, lekin teskari graf uchun ikki baravar xotira kerak. Tarjan bitta o'tishda ishlaydi va SCC larni **teskari topologik tartibda** beradi (birinchi topilgan — oqim). Kosaraju esa **topologik tartibda** beradi (birinchi — manba). 2-SAT da aynan shu tartib muhim.
:::

## Kondensatsiyada DP

Har SCC ichida hamma uchlar bir-biriga yetadi, shuning uchun «yo'lda yig'ilgan narsalar» masalalarida SCC ni bitta uch sifatida, uning yig'indisi bilan ko'rish mumkin. **Coin Collector** (CSES 1686): har SCC tangalar yig'indisi, keyin kondensatsiya DAG ida eng og'ir yo'l — topologik tartibda DP.

:::olimp Grafni kuchli bog'langan qilish
Kondensatsiyada `s` ta manba (kiruvchi qirrasi yo'q) va `t` ta oqim (chiquvchisi yo'q) bo'lsa, minimal qo'shiladigan qirralar soni `max(s, t)` (bitta SCC bo'lsa 0). Qirralarning o'zini tiklash uchun manba va oqimlarni ehtiyotkorlik bilan juftlash kerak (CSES 1685).
:::

:::misol Yetish tekshiruvi
«Har shahardan har shaharga borish mumkinmi?» (CSES 1682) — SCC ni to'liq qurish shart emas. 1 dan `G` da va `Gᵀ` da DFS. Biror uch `G` da yetilmasa: «1 dan u ga yo'l yo'q». `Gᵀ` da yetilmasa: «u dan 1 ga yo'l yo'q».
:::

```quiz
? Kondensatsiya grafi har doim qanday graf?
- Daraxt
+ DAG
- To'liq graf
- Ikki bo'lakli graf
= Ikki SCC orasida sikl bo'lsa, ular bitta SCC bo'lardi.

? Kosaraju ning ikkinchi bosqichida nega teskari graf kerak?
+ Manba komponent teskari grafda oqimga aylanadi va DFS undan tashqariga chiqmaydi
- Teskari grafda DFS tezroq
- Faqat Java da kerak
- Topologik tartibni tekshirish uchun
= Aks holda DFS manba komponentdan boshqa komponentlarga ham o'tib ketardi.

? Tarjan algoritmida low[v] qaysi uchlar orqali yangilanadi?
- Barcha ko'rilgan uchlar
+ Faqat hali stekda turgan uchlar
- Faqat daraxt bolalari
- Faqat ota
= Stekdan chiqqan uchlar boshqa, tugallangan SCC ga tegishli — ular v ning komponentiga ta'sir qilmaydi.

? Kondensatsiyada 3 ta manba va 5 ta oqim bor. Grafni kuchli bog'langan qilish uchun kamida nechta qirra?
- 3
+ 5
- 8
- 15
= max(s, t) = 5.
```
