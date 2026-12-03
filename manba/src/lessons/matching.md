---
id: matching
station: Moslik
title: Ikki bo'lakli grafda maksimal moslik
sub: Ko'paytiruvchi yo'llar, Kuhn algoritmi, oqim orqali, König teoremasi, uch qoplami, mustaqil to'plam va DAG da yo'l qoplami.
line: flow
level: 3
time: 50
prereq: flow, components
algos: kuhn
keys: bipartite matching kuhn hopcroft karp konig vertex cover path cover moslik juftlash
problems: cses-1696, cf-498C, cf-1139E
---
## Masala

Ikki bo'lakli grafda (chap va o'ng tomon) **moslik** — umumiy uchi yo'q qirralar to'plami. Eng ko'p qirrali moslikni toping. Klassik ko'rinish: o'g'il va qiz bolalar raqsga juftlanadi, ishchilar ishlarga tayinlanadi.

## Ko'paytiruvchi yo'l

Moslikka nisbatan **almashinuvchi yo'l** — qirralari navbatma-navbat moslikda emas, moslikda, moslikda emas… bo'lgan yo'l. Agar u ikki **bo'sh** uchda boshlanib tugasa — **ko'paytiruvchi yo'l**: undagi qirralarning holatini almashtirsak, moslik 1 ga oshadi.

**Berge teoremasi.** Moslik maksimal ⇔ ko'paytiruvchi yo'l yo'q.

## Kuhn algoritmi

Har chap uch `v` uchun ko'paytiruvchi yo'lni DFS bilan qidiramiz:

```text
try(v):
    for to in adj[v]:
        if used[to]: continue
        used[to] = true
        if mt[to] == -1 or try(mt[to]):    # to bo'sh yoki uning jufti boshqa joy topadi
            mt[to] = v;  return true
    return false
```

Har chap uch uchun `used` tozalanadi. Bitta `try` — `O(n + m)`, jami **`O(n · m)`**. Amalda ancha tez, ayniqsa avval ochko'z juftlash qilinsa.

@code kuhn CSES 1696 «School Dance». Kirish: `n m k` — o'g'il bolalar, qiz bolalar va `k` ta mumkin bo'lgan juftlik. Chiqish: maksimal juftlar soni va juftlar.

:::maslahat
`used` massivini har safar tozalash o'rniga «tamg'a» ishlating: `used[to] == stamp` — Java kodida shunday. Bu `n` marta `O(n)` tozalashni tejaydi.
:::

@viz kuhn Har chap uch uchun qidiruv: band qizning jufti boshqa joy topsa, juftliklar almashadi.

## Oqim orqali

`s → chap` (sig'im 1), `chap → o'ng` (1), `o'ng → t` (1). Maksimal oqim = maksimal moslik. Dinic bu tarmoqda `O(m √n)` — Hopcroft–Karp bilan bir xil baho. `n` va `m` `10⁵` atrofida bo'lsa, Kuhn emas, Dinic yoki Hopcroft–Karp kerak.

## König teoremasi va undan kelib chiqadiganlar

**Uch qoplami** — har qirraning kamida bitta uchini o'z ichiga olgan uchlar to'plami.

**König teoremasi.** Ikki bo'lakli grafda maksimal moslik = minimal uch qoplami.

Bundan:

- **Maksimal mustaqil to'plam** (hech qaysi ikkisi qo'shni bo'lmagan uchlar) = `n − ` maksimal moslik. Chunki mustaqil to'plamning to'ldiruvchisi — uch qoplami.
- **DAG da minimal yo'l qoplami** (har uch aynan bitta yo'lda): har uchni ikkiga bo'lamiz — `v_out` chapda, `v_in` o'ngda; `u → v` qirra `u_out — v_in` ga aylanadi. Javob `n − ` moslik: har moslik qirrasi ikki yo'lni bittaga ulaydi.

:::olimp Ikki bo'lakni topish
Ko'pincha ikki bo'lak shartda yashirin. CF 498C: indekslar yig'indisi toq juftlar — juft va toq indekslar ikki tomon; har tub son uchun alohida moslik. CF 1139E: qiymatlar va klublar — teskari vaqt tartibida moslikni asta-sekin oshirib borish (Kuhn ning inkremental xossasi: moslik faqat oshadi, oldingi qidiruvlar qayta boshlanmaydi). Shaxmat taxtasidagi kataklar — oq va qora.
:::

```quiz
? Moslikka nisbatan ko'paytiruvchi yo'lda 7 ta qirra bor. Ulardan nechtasi moslikda?
- 4
+ 3
- 7
- 0
= Bo'sh uchdan boshlanib bo'sh uchda tugaydi: tashqaridagi qirralar 4 ta, moslikdagilar 3 ta. Almashtirsak, moslik 1 ga oshadi.

? Ikki bo'lakli grafda 12 ta uch va maksimal moslik 5. Maksimal mustaqil to'plam?
- 5
+ 7
- 6
- 12
= n − moslik = 12 − 5 = 7 (König).

? DAG da 10 ta uch, «out–in» ikki bo'lakli grafida maksimal moslik 6. Minimal yo'l qoplami nechta yo'l?
+ 4
- 6
- 10
- 16
= n − moslik: har moslik qirrasi ikki yo'lni birlashtiradi.

? Kuhn algoritmining murakkabligi?
- O(m log n)
+ O(n · m)
- O(n³)
- O(2ⁿ)
= Har chap uch uchun bitta DFS O(n + m).
```
