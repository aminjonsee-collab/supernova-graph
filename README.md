# Graf Metro

Olimpiadaga tayyorlanish uchun graf algoritmlari bo'yicha offlayn o'quv ilovasi.

- **26 ta dars** (6 liniya): asoslardan min-cost flow gacha. Har darsda g'oya, isbot, qo'lda bajarilgan misol, tuzoqlar, olimpiada patternlari, savollar va masalalar.
- **72 ta dastur** (36 ta Java + 36 ta Python): har biri CSES formatida to'liq yechim. Hammasi tasodifiy testlarda brute force / networkx bilan solishtirilgan (har biriga 150 test).
- **Vizualizator**: 23 ta algoritm qadamma-qadam, psevdokod, ma'lumotlar tuzilmalari paneli, bashorat rejimi, graf muharriri, generatorlar, matndan import (olimpiada formati), havola orqali ulashish.
- **178 ta masala**: CSES, Codeforces (reyting bilan), LeetCode (bepul masalalar). Nomlar va reytinglar manbadan tekshirilgan.
- «Qaysi algoritm?» yordamchisi, murakkablik jadvali, shablonlar, lug'at, qidiruv (Ctrl K), yorug'/qorong'i mavzu.
- Internet bo'lmasa ham ishlaydi (service worker), telefonga ilova sifatida o'rnatiladi.

## GitHub Pages ga joylash

1. GitHub da yangi repozitoriy oching, masalan `graf-metro`.
2. Shu papkadagi **hamma narsani** (yashirin `.nojekyll` fayli bilan birga) repozitoriy ildiziga yuklang:
   ```bash
   git init
   git add .
   git commit -m "Graf Metro"
   git branch -M main
   git remote add origin https://github.com/<login>/graf-metro.git
   git push -u origin main
   ```
3. **Settings → Pages → Build and deployment**: Source — «Deploy from a branch», Branch — `main`, papka — `/ (root)`. Saqlang.
4. Bir-ikki daqiqadan keyin sayt `https://<login>.github.io/graf-metro/` manzilida ochiladi.

Sayt hash-marshrutlash (`#/dars/bfs`) ishlatadi, shuning uchun qo'shimcha sozlash kerak emas. Tashqi CDN yo'q: shriftlar ham `assets/fonts` ichida.

## Telefonga o'rnatish va offlayn

Saytni bir marta oching — fayllar keshlanadi. Chrome da «Bosh ekranga qo'shish» / «Install app», Safari da «Share → Add to Home Screen». Shundan keyin internetsiz ishlaydi. Progress (yakunlangan bekatlar, yechilgan masalalar, savollar natijasi) brauzerning `localStorage` ida saqlanadi; bosh sahifadagi «Progressni saqlash / yuklash» tugmalari bilan boshqa qurilmaga o'tkazing.

## Tuzilma

```
index.html, manifest.webmanifest, sw.js    — sayt
assets/css, assets/js, assets/fonts         — uslub, kod, shriftlar
assets/js/content.js                        — darslar (avtomatik yig'iladi, qo'lda tahrirlamang)
manba/src/lessons/*.md                      — darslar matni (markdown)
manba/src/snippets/*.java, *.py             — darslardagi dasturlar
manba/src/data/problems.py, glossary.py     — masalalar va lug'at
manba/tools/build.py                        — content.js va sw.js ni yig'adi
manba/tests/                                — kod testlari va brauzer testlari
```

## Darsni tahrirlash

1. `manba/src/lessons/<id>.md` ni o'zgartiring. Maxsus bloklar:
   - `@code nom Izoh` — `snippets/nom.java` va `nom.py` ni tablar bilan qo'yadi;
   - `@viz algoritm Izoh` — vizualizatorga havola kartasi;
   - `:::tuzoq`, `:::maslahat`, `:::olimp`, `:::misol`, `:::isbot` … `:::` — izoh bloklari;
   - ` ```quiz ` bloki: `? savol`, `+ to'g'ri`, `- noto'g'ri`, `= izoh`.
2. Qayta yig'ing (Python 3, `pip install markdown pygments`):
   ```bash
   python3 manba/tools/build.py
   ```
3. Kodni o'zgartirgan bo'lsangiz, testlarni ishga tushiring (`pip install networkx`, Java 21):
   ```bash
   N=100 python3 manba/tests/harness.py bfs dijkstra
   ```

Mahalliy ko'rish: `python3 -m http.server` va `http://localhost:8000`.
