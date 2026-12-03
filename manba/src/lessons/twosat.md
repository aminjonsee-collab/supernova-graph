---
id: twosat
station: 2-SAT
title: 2-SAT
sub: Ikki literalli shartlar, implikatsiya grafi, SCC orqali yechim va qiymatlarni tiklash, shartlarni kodlash usullari.
line: conn
level: 3
time: 45
prereq: scc
algos: kosaraju
keys: 2-sat two sat implication graph satisfiability mantiqiy shart
problems: cses-1684, cf-228E, cf-776D
---
## Masala

`n` ta mantiqiy o'zgaruvchi `x₁, …, xₙ` va shartlar: har biri ikki literalning «yoki»si, masalan `(x₁ ∨ ¬x₃)`. Barcha shartlarni bajaruvchi qiymatlar bormi? Uch literalli variant (3-SAT) NP-to'liq, lekin **2-SAT** chiziqli vaqtda yechiladi.

## Implikatsiya grafi

`(a ∨ b)` sharti ikki implikatsiyaga teng:

```formula
¬a ⇒ b        ¬b ⇒ a
```

(Agar `a` yolg'on bo'lsa, `b` rost bo'lishi shart; va aksincha.) Har literal — uch: `x_i` va `¬x_i` uchun ikkitadan, jami `2n`. Har shart — ikki yo'naltirilgan qirra.

**Teorema.** Yechim mavjud ⇔ hech bir `i` uchun `x_i` va `¬x_i` bitta SCC da emas.

Bitta SCC da bo'lsa, `x_i ⇒ ¬x_i` va `¬x_i ⇒ x_i` — ziddiyat. Aks holda qiymatlarni tiklash mumkin:

**Tiklash.** Kondensatsiyaning topologik tartibida `x_i` ning SCC si `¬x_i` nikidan **keyin** kelsa, `x_i = rost`. (Topologik tartibda keyinroq literal «oqimga yaqinroq», uni rost qilsak, undan chiquvchi implikatsiyalar kamroq narsani majburlaydi.)

:::tuzoq
SCC raqamlarining yo'nalishiga e'tibor bering. Kosaraju komponentlarni **topologik tartibda** raqamlaydi (0 — manba): `x = rost`, agar `comp[x] > comp[¬x]`. Tarjan **teskari** tartibda raqamlaydi: u yerda shart teskari, `comp[x] < comp[¬x]`. Bu ikkisini aralashtirish — eng ko'p uchraydigan xato.
:::

@code two_sat CSES 1684 «Giant Pizza». Kirish: `n m` — `n` ta oila a'zosi, `m` ta ziravor; har a'zo ikki istak aytadi: `+ a` (a bo'lsin) yoki `- a` (a bo'lmasin), kamida bittasi bajarilishi kerak. Chiqish: har ziravor uchun `+`/`-` yoki `IMPOSSIBLE`.

Kodda `2i` — `x_i` rost, `2i + 1` — yolg'on; inkor `x ^ 1`. Bu literallarni raqamlashning eng qulay usuli.

@viz kosaraju 2-SAT ning yuragi — implikatsiya grafidagi SCC. Kosaraju vizualizatorida kichik implikatsiya grafini qo'lda chizib, x va ¬x qaysi komponentlarga tushishini tekshiring.

## Shartlarni kodlash

| Shart | Qirralar |
|---|---|
| `a ∨ b` | `¬a → b`, `¬b → a` |
| `a` rost bo'lsin | `¬a → a` (ya'ni `a ∨ a`) |
| `a ⇒ b` | `a → b`, `¬b → ¬a` |
| `a ⊕ b` (har xil) | `a ∨ b` va `¬a ∨ ¬b` |
| `a = b` (bir xil) | `a ∨ ¬b` va `¬a ∨ b` |
| ko'pi bilan bittasi rost (k ta orasida) | har juftga `¬a ∨ ¬b` — `O(k²)` yoki prefiks yordamchi o'zgaruvchilar bilan `O(k)` |

:::olimp 2-SAT ni qanday tanish mumkin
Har ob'ekt **ikki holatdan birida** (yoqilgan/o'chirilgan, chapga/o'ngga, A jamoa/B jamoa) va shartlar **juftliklar** haqida bo'lsa — 2-SAT. Masalan, CF 228E: har shahar tanlanadi yoki yo'q; har yo'l uchun «ikki uchidan aynan bittasi» yoki «ikkalasi bir xil» — `⊕` va `=` shartlari. CF 776D: har eshik ikki kalitga bog'liq — xuddi shunday. Ko'pincha 2-SAT ustidan **binary search** ham qilinadi: «javob ≥ D bo'lishi mumkinmi?» — shartlarni `D` ga qarab qurib, 2-SAT bilan tekshirish.
:::

```quiz
? (x₁ ∨ ¬x₂) sharti qaysi qirralarni beradi?
+ ¬x₁ → ¬x₂ va x₂ → x₁
- x₁ → ¬x₂ va x₂ → ¬x₁
- ¬x₁ → x₂ va ¬x₂ → x₁
- x₁ → x₂
= a = x₁, b = ¬x₂: ¬a ⇒ b ya'ni ¬x₁ ⇒ ¬x₂; ¬b ⇒ a ya'ni x₂ ⇒ x₁.

? Qachon 2-SAT yechimsiz?
- Implikatsiya grafida sikl bo'lsa
+ Biror x va ¬x bitta SCC da bo'lsa
- Shartlar soni o'zgaruvchilardan ko'p bo'lsa
- Graf bog'lanmagan bo'lsa
= Sikllar oddiy hol. Faqat x va ¬x o'zaro bir-birini majburlasa ziddiyat.

? «a rost bo'lishi shart» qanday kodlanadi?
- a → ¬a
+ ¬a → a
- a → a
- Kodlab bo'lmaydi
= (a ∨ a) shartidan ¬a ⇒ a. Shunda ¬a tanlansa, a ham rost bo'lishi kerak — ziddiyat, shuning uchun a tanlanadi.

? Kosaraju bilan comp[x] = 4, comp[¬x] = 7 (raqamlar topologik tartibda). x ning qiymati?
- rost
+ yolg'on
- istalgan
- yechim yo'q
= Topologik tartibda keyinroq kelgan literal rost bo'ladi: ¬x (7) — rost, demak x yolg'on.
```
