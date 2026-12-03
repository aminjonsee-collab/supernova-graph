## Graf o'qish shabloni

Kiritish-chiqish bloklari va vaznli yo'naltirilmagan grafni qo'shnilik ro'yxatiga o'qish. Misol tariqasida qirralar vaznlari yig'indisini chiqaradi — shu joyni o'z yechimingiz bilan almashtiring. Java da `PrintWriter` oxirida `flush()` qilinishi shart.

@code tpl_graph Kirish: `n m`, keyin `m` qatorda `u v w`.

## Rekursiyasiz DFS: kirish va chiqish nuqtalari

Har qanday DFS hisobini shu skeletga joylash mumkin: «KIRISH» joyida uch birinchi marta ochiladi, «CHIQISH» joyida uning barcha bolalari tugagan bo'ladi (qism daraxt bo'yicha hisoblar shu yerda). Chuqurlik `10⁶` bo'lsa ham stek to'lmaydi.

@code tpl_dfs Kirish: yo'naltirilmagan graf. Chiqish: har uch uchun `tin tout`.

## Rekursiv DFS uchun katta stek

Rekursiya bilan yozish qulay bo'lsa, yechimni alohida oqimda katta stek bilan ishga tushiring. Java da 256 MB, Python da 128 MB stek va oshirilgan rekursiya chegarasi. Python da baribir iterativ variant tezroq.

@code tpl_rec Kirish: daraxt (`n` va `n − 1` qirra). Chiqish: 1-ildizli daraxtda har uchning qism daraxt o'lchami.

## Jadvalda qidiruv

Yo'nalish massivlari, chegarani tekshirish va stek bilan to'ldirish (flood fill). CSES 1192 «Counting Rooms» yechimi. Diagonal yoki ot yurishi kerak bo'lsa, faqat `DR` va `DC` massivlarini o'zgartiring.

@code tpl_grid Kirish: `n m` va `n` qatorli jadval (`.` — pol, `#` — devor). Chiqish: xonalar soni.
