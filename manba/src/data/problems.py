# Masalalar bazasi. Har yozuv manbadan tekshirilgan (CSES ro'yxati, Codeforces API, LeetCode ma'lumotlar bazasi).
# (id, manba, kod, nom, qiyinlik, izoh)

LINES = [
    ('base', 'Asoslar', "Graf nima, uni xotirada qanday saqlash va kirishdan qanday o'qish."),
    ('trav', 'Aylanib chiqish', "BFS, DFS, komponentlar, DSU va topologik tartib — keyingi barcha mavzularning poydevori."),
    ('sp', "Eng qisqa yo'llar", "Dijkstra, holatlar grafi, 0-1 BFS, Bellman–Ford va Floyd–Warshall."),
    ('tree', 'Daraxtlar', "MST, daraxtda DP, LCA, Euler tour, HLD va centroid dekompozitsiya."),
    ('conn', "Bog'lanish", "Ko'priklar, kuchli bog'langan komponentlar, 2-SAT, Euler yo'li va funksional graflar."),
    ('flow', 'Oqim', "Maksimal oqim va minimal kesim, ikki bo'lakli moslik, eng arzon oqim."),
]

ORDER = ['asoslar', 'saqlash', 'bfs', 'dfs', 'components', 'dsu', 'topo',
         'dijkstra', 'holat', 'bfs01', 'bellman', 'floyd',
         'mst', 'trees', 'lca', 'eulertour', 'hld', 'centroid',
         'bridges', 'scc', 'twosat', 'euler', 'functional',
         'flow', 'matching', 'mincost']


def C(code, title, note=''):
    return ('cses-' + str(code), 'CSES', str(code), title, '', note)


def F(code, title, rating, note=''):
    return ('cf-' + code, 'Codeforces', code, title, rating, note)


def LC(num, title, diff, note=''):
    return ('lc-' + str(num), 'LeetCode', str(num), title, diff, note)


PROBLEMS = [
    # asoslar / saqlash
    LC(1791, 'Find Center of Star Graph', 'Easy', "Markaz — darajasi n − 1 bo'lgan uch. Ikki qirraning o'zi yetadi."),
    LC(997, 'Find the Town Judge', 'Easy', 'Kiruvchi va chiquvchi darajalarni sanang.'),
    LC(1557, 'Minimum Number of Vertices to Reach All Nodes', 'Medium', 'Javob — kiruvchi darajasi 0 bo\'lgan uchlar.'),
    LC(1971, 'Find if Path Exists in Graph', 'Easy', "Qo'shnilik ro'yxati + BFS yoki DSU."),
    LC(547, 'Number of Provinces', 'Medium', "Kirish — qo'shnilik matritsasi. Komponentlarni sanang."),
    C(1192, 'Counting Rooms', 'Jadval — yashirin graf: katak uch, qo\'shni katak qirra.'),
    # bfs
    C(1667, 'Message Route', "BFS + par massivi bilan yo'lni tiklash."),
    C(1193, 'Labyrinth', 'Jadvalda BFS, yo\'nalish harflarini saqlang.'),
    F('520B', 'Two Buttons', '1400', 'Holatlar 1..2·10⁴ — har son uch, tugmalar qirra.'),
    LC(994, 'Rotting Oranges', 'Medium', "Ko'p manbali BFS: hamma chirigan apelsin boshida navbatda."),
    C(1194, 'Monsters', "Avval yirtqichlardan ko'p manbali BFS, keyin odamdan BFS."),
    C(1707, 'Graph Girth', 'Har uchdan BFS: eng qisqa sikl = dist[u] + dist[v] + 1.'),
    F('1205B', 'Shortest Cycle', '1900', "Bir bit 3 tadan ko'p sonda bo'lsa javob 3; aks holda n kichik."),
    F('1037D', 'Valid BFS?', '1700', "Qo'shnilarni berilgan tartibdagi o'rni bo'yicha saralab BFS qiling."),
    F('1272E', 'Nearest Opposite Parity', '1900', 'Teskari qirralar bilan ko\'p manbali BFS.'),
    LC(127, 'Word Ladder', 'Hard', "Yashirin graf: so'zlar uch, bitta harf farqi qirra."),
    # dfs
    C(1669, 'Round Trip', "Yo'naltirilmagan grafda sikl: otadan boshqa ko'rilgan qo'shni."),
    C(1678, 'Round Trip II', "Yo'naltirilgan grafda sikl: kulrang uchga qirra."),
    LC(802, 'Find Eventual Safe States', 'Medium', "Uch rang: siklga yetadigan uchlar xavfli."),
    # components
    C(1666, 'Building Roads', 'Komponentlar vakillarini zanjir qilib ulang.'),
    C(1668, 'Building Teams', 'Ikki rangga bo\'yash.'),
    LC(200, 'Number of Islands', 'Medium', 'Jadvalda komponentlar soni.'),
    LC(785, 'Is Graph Bipartite?', 'Medium', 'BFS bilan bo\'yash, grafi bog\'lanmagan bo\'lishi mumkin.'),
    LC(886, 'Possible Bipartition', 'Medium', "«Yoqtirmaydi» munosabati — qirra. Ikki bo'lakli tekshiruv."),
    F('862B', 'Mahmoud and Ehab and the bipartiteness', '1300', "Javob = |A| · |B| − (n − 1)."),
    LC(2685, 'Count the Number of Complete Components', 'Medium', "Komponentda k uch va k(k − 1)/2 qirra bo'lsa — to'liq."),
    F('1702E', 'Split Into Two Sets', '1600', "Har son ikki marta — har komponent juft uzunlikdagi sikl bo'lishi kerak."),
    F('1144F', 'Graph Without Long Directed Paths', '1700', "Ikki bo'lakli bo'lsa, hamma qirrani A dan B ga yo'naltiring."),
    F('1093D', 'Beautiful Graph', '1700', "Har komponent uchun 2^|A| + 2^|B|, natijalar ko'paytmasi."),
    # dsu
    C(1676, 'Road Construction', "DSU: komponentlar soni va eng katta o'lcham."),
    LC(684, 'Redundant Connection', 'Medium', "Birinchi bo'lib bir komponentni ulagan qirra."),
    LC(1319, 'Number of Operations to Make Network Connected', 'Medium', 'm < n − 1 bo\'lsa −1, aks holda komponentlar − 1.'),
    F('1167C', 'News Distribution', '1400', 'Har guruhni DSU da birlashtiring, javob — komponent o\'lchami.'),
    F('277A', 'Learning Languages', '1400', "Tillar orqali birlashtiring. Hech til bilmaganlar alohida hisoblanadi."),
    F('1559D1', 'Mocha and Diana (Easy Version)', '1400', 'Ikki DSU: qirra ikkalasida ham sikl hosil qilmasa, qo\'shing.'),
    F('1609D', 'Social Network', '1600', "Ortiqcha qirralar sonini sanab, eng katta komponentlarni qo'shing."),
    F('371D', 'Vessels', '1800', "DSU «keyingi to'lmagan idish» ko'rsatkichi sifatida."),
    F('1213G', 'Path Queries', '1800', "Qirralar va so'rovlar vazn bo'yicha oflayn; birlashganda a·b juft qo'shiladi."),
    F('25D', 'Roads not only in Berland', '1900', "Ortiqcha qirralarni olib, komponentlarni ulash uchun ishlating."),
    C(1677, 'Network Breakdown', "O'chirishlarni teskari tartibda qo'shish deb ko'ring."),
    LC(1697, 'Checking Existence of Edge Length Limited Paths', 'Hard', "So'rovlar va qirralarni chegara bo'yicha saralab, oflayn DSU."),
    LC(2092, 'Find All People With Secret', 'Hard', "Vaqt bo'yicha guruhlab DSU, sir bilmaganlarni qaytarib ajrating."),
    LC(1579, 'Remove Max Number of Edges to Keep Graph Fully Traversable', 'Hard', 'Avval umumiy qirralar, keyin ikki alohida DSU.'),
    LC(2421, 'Number of Good Paths', 'Hard', "Uchlarni qiymat bo'yicha qo'shib, DSU da maksimum qiymat sonini saqlang."),
    C(2101, 'New Roads Queries', "Qachon bog'landi? DSU daraxtida (Kruskal daraxti) LCA yoki parallel binary search."),
    # topo
    C(1679, 'Course Schedule', 'Kahn algoritmi.'),
    C(1680, 'Longest Flight Route', 'Topologik tartibda eng uzun yo\'l va tiklash.'),
    C(1681, 'Game Routes', "Yo'llar soni: dp[to] += dp[v] modul bo'yicha."),
    LC(207, 'Course Schedule', 'Medium', 'Sikl bormi — Kahn bilan.'),
    LC(210, 'Course Schedule II', 'Medium', 'Tartibni chiqaring.'),
    LC(2050, 'Parallel Courses III', 'Hard', "Tugash vaqti = o'z vaqti + oldingi kurslar maksimumi."),
    LC(329, 'Longest Increasing Path in a Matrix', 'Hard', "Kichikdan kattaga qirra — yashirin DAG, memo bilan DFS."),
    F('510C', 'Fox And Names', '1600', "Qo'shni so'zlardan harflar orasidagi qirra, keyin topologik tartib."),
    F('919D', 'Substring', '1700', 'Har harf uchun DAG DP; sikl bo\'lsa −1.'),
    F('1385E', 'Directing Edges', '2000', "Yo'naltirilganlar bo'yicha topologik tartib, qolganlarni shu tartibda yo'naltiring."),
    C(1757, 'Course Schedule II', "Teskari graf va max-heap: leksikografik shart bilan topologik tartib."),
    F('825E', 'Minimal Labels', '2300', "Teskari graf, eng katta raqamdan boshlab yorliq berish."),
    LC(1203, 'Sort Items by Groups Respecting Dependencies', 'Hard', 'Ikki darajali topologik saralash: guruhlar va guruh ichida.'),
    # dijkstra
    C(1671, 'Shortest Routes I', 'Standart Dijkstra, long ishlating.'),
    LC(743, 'Network Delay Time', 'Medium', 'Dijkstra, javob — eng katta masofa.'),
    LC(1631, 'Path With Minimum Effort', 'Medium', "Yo'l narxi = maksimal qadam. Dijkstra max bilan ham ishlaydi."),
    LC(1514, 'Path with Maximum Probability', 'Medium', "Ko'paytmani maksimallashtirish: max-heap bilan Dijkstra."),
    F('20C', 'Dijkstra?', '1900', "Yo'lni tiklash, javob bo'lmasa −1."),
    C(1202, 'Investigation', "Masofa bilan birga yo'llar soni, eng kam va eng ko'p qirra."),
    LC(1976, 'Number of Ways to Arrive at Destination', 'Medium', "Eng qisqa yo'llar soni modul bo'yicha."),
    LC(1786, 'Number of Restricted Paths From First to Last Node', 'Medium', "n dan Dijkstra, keyin masofa kamayish tartibida DP."),
    F('545E', 'Paths and Trees', '2000', "Har uch uchun eng qisqa yo'ldagi eng arzon oxirgi qirra."),
    F('1307D', 'Cow and Fields', '1900', "1 dan va n dan BFS, juftlarni saralab tanlash."),
    LC(2203, 'Minimum Weighted Subgraph With the Required Paths', 'Hard', 'Uchta Dijkstra: src1, src2 va teskari grafda dest dan.'),
    C(1196, 'Flight Routes', "k ta eng qisqa yo'l: har uch k martagacha navbatdan chiqishi mumkin."),
    F('786B', 'Legacy', '2300', "Segment daraxt ustida qurilgan graf + Dijkstra."),
    # holat
    C(1195, 'Flight Discount', 'Holat (uch, kupon ishlatildimi).'),
    LC(787, 'Cheapest Flights Within K Stops', 'Medium', "Holat (uch, qadamlar soni) yoki k + 1 raund Bellman–Ford."),
    LC(1129, 'Shortest Path with Alternating Colors', 'Medium', 'Holat (uch, oxirgi qirra rangi) bo\'yicha BFS.'),
    LC(1293, 'Shortest Path in a Grid with Obstacles Elimination', 'Hard', "Holat (katak, qolgan buzishlar) bo'yicha BFS."),
    LC(815, 'Bus Routes', 'Hard', "Virtual uchlar: har marshrut alohida uch."),
    C(1690, 'Hamiltonian Flights', 'Holat (to\'plam maski, oxirgi uch): bitmask DP.'),
    F('59E', 'Shortest Path', '2000', "Holat — oxirgi qirra (u, v); taqiqlangan uchliklar."),
    F('1473E', 'Minimum Path', '2400', "Holat (uch, max olinganmi, min ikki marta olinganmi) — 4 qatlam."),
    # 0-1 bfs
    F('1063B', 'Labyrinth', '1800', "Chap/o'ng harakat narx, yuqori/past bepul — 0-1 BFS."),
    LC(1368, 'Minimum Cost to Make at Least One Valid Path in a Grid', 'Hard', "Strelka bo'yicha 0, boshqa yo'nalish 1."),
    LC(2290, 'Minimum Obstacle Removal to Reach Corner', 'Hard', "To'siqqa kirish 1, bo'sh katak 0."),
    # bellman
    C(1673, 'High Score', "Vaznlarni teskari qiling; n ga yetadigan manfiy sikl bo'lsa −1."),
    C(1197, 'Cycle Finding', "Virtual manba (hamma dist = 0) va siklni tiklash."),
    # floyd
    C(1672, 'Shortest Routes II', "Floyd–Warshall, parallel qirralardan eng arzoni."),
    LC(1334, 'Find the City With the Smallest Number of Neighbors at a Threshold Distance', 'Medium', 'Floyd, keyin sanash.'),
    LC(1462, 'Course Schedule IV', 'Medium', "Tranzitiv yopilma: reach[i][j] |= reach[i][k] & reach[k][j]."),
    LC(399, 'Evaluate Division', 'Medium', "a/b = w — vaznli qirra, ko'paytma bo'yicha Floyd."),
    F('295B', 'Greg and Graph', '1700', "Uchlarni teskari tartibda k sifatida qo'shib boring."),
    F('25C', 'Roads in Berland', '1900', "Yangi qirra (a, b, c): d[i][j] = min(d[i][a] + c + d[b][j], ...) — O(n²)."),
    # mst
    C(1675, 'Road Reparation', 'Kruskal yoki Prim; bog\'lanmagan bo\'lsa IMPOSSIBLE.'),
    LC(1584, 'Min Cost to Connect All Points', 'Medium', "Zich graf: O(n²) Prim."),
    F('1095F', 'Make It Connected', '1900', "Eng arzon uch bilan hammani ulash qirralari + maxsus takliflar."),
    F('1245D', 'Shichikuji and Power Grid', '1900', 'Virtual uch: elektr stansiya qurish = 0-uchga qirra.'),
    LC(1489, 'Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree', 'Hard', 'Har qirrani majburiy yoki taqiqlangan qilib Kruskal.'),
    F('1108F', 'MST Unification', '2100', 'Bir xil vaznli guruhlar ichida «muqobil» qirralarni sanang.'),
    C(3407, 'MST Edge Check', "Qirra biror MST ga kiradimi: o'zidan arzon qirralar uni ulay olmasligi kerak."),
    C(3409, 'MST Edge Cost', "Shu qirra bilan MST narxi: MST + yo'ldagi maksimum."),
    F('160D', 'Edges in MST', '2300', "Bir xil vaznlar guruhida ko'priklarni toping."),
    # trees
    C(1674, 'Subordinates', "Qism daraxt o'lchami − 1."),
    C(1131, 'Tree Diameter', 'Ikki marta BFS.'),
    C(1130, 'Tree Matching', 'Daraxtda DP yoki barglardan ochko\'z juftlash.'),
    C(1132, 'Tree Distances I', 'Diametr uchlaridan masofalar maksimumi.'),
    C(1133, 'Tree Distances II', 'Rerooting.'),
    F('580C', 'Kefa and Park', '1500', 'DFS da ketma-ket mushuklar sonini uzating.'),
    LC(310, 'Minimum Height Trees', 'Medium', 'Markaz: barglarni qatlamma-qatlam olib tashlang.'),
    LC(1443, 'Minimum Time to Collect All Apples in a Tree', 'Medium', "Olma bor qism daraxtga olib boruvchi qirra 2 marta yuriladi."),
    LC(834, 'Sum of Distances in Tree', 'Hard', 'Tree Distances II ning o\'zi.'),
    F('1092F', 'Tree with Maximum Cost', '1900', 'Rerooting: ildiz bolaga o\'tganda o\'zgarish = S − 2·sub.'),
    F('1153D', 'Serval and Rooted Tree', '1900', "dp[v] — v dagi qiymat nechanchi kattalikdagi barg."),
    F('1187E', 'Tree Painting', '2100', "Javob = qism daraxt o'lchamlari yig'indisi, rerooting bilan maksimum."),
    LC(1617, 'Count Subtrees With Max Distance Between Cities', 'Hard', 'n ≤ 15: barcha to\'plamlar, har birida diametr.'),
    # lca
    C(1687, 'Company Queries I', "k-chi ajdod — binary lifting."),
    C(1688, 'Company Queries II', 'LCA.'),
    C(1135, 'Distance Queries', 'depth[a] + depth[b] − 2·depth[lca].'),
    C(1136, 'Counting Paths', "Daraxtda farq massivi: +1 a va b ga, −1 lca va par[lca] ga."),
    LC(1483, 'Kth Ancestor of a Tree Node', 'Hard', 'Binary lifting jadvali.'),
    F('191C', 'Fools and Roads', '1900', "Counting Paths ning qirralar uchun varianti."),
    F('1328E', 'Tree Queries', '1900', "Har uchni otasi bilan almashtirib, tin/tout bilan bitta yo'lda ekanini tekshiring."),
    F('609E', 'Minimum spanning tree for each edge', '2100', "MST + yo'ldagi eng og'ir qirra (binary lifting)."),
    LC(2846, 'Minimum Edge Weight Equilibrium Queries in a Tree', 'Hard', "Har vazn uchun ildizdan prefiks sonlar + LCA."),
    F('208E', 'Blood Cousins', '2100', "k-chi ajdod, keyin chuqurlik bo'yicha tin ro'yxatida binary search."),
    # euler tour
    C(1137, 'Subtree Queries', 'Euler tour + Fenwick.'),
    C(1138, 'Path Queries', "Ildizdan yo'l yig'indisi: qism daraxtga oraliq qo'shish."),
    C(1139, 'Distinct Colors', "Kichikni kattaga qo'shish (small to large) yoki oflayn."),
    F('383C', 'Propagating tree', '2000', "Chuqurlik juft/toqligiga qarab ishora; Euler tour + BIT."),
    F('343D', 'Water Tree', '2100', "Euler tour + segment daraxt (to'ldirish va bo'shatish vaqtlari)."),
    F('620E', 'New Year Tree', '2100', 'Euler tour + segment daraxt, ranglar 60 bitli maskada.'),
    F('600E', 'Lomsat gelral', '2300', "Small to large yoki DSU on tree."),
    # hld
    C(2134, 'Path Queries II', 'HLD + maksimum segment daraxti.'),
    # centroid
    C(2079, 'Finding a Centroid', "Og'ir bolaga tushib boring."),
    C(2080, 'Fixed-Length Paths I', 'Centroid dekompozitsiya + chuqurliklar massivi.'),
    C(2081, 'Fixed-Length Paths II', "Uzunligi [k1, k2] oralig'ida — prefiks yig'indilar bilan."),
    F('321C', 'Ciel the Commander', '2100', "Centroid daraxtidagi daraja = harf."),
    F('342E', 'Xenia and Tree', '2400', "Har centroid uchun eng yaqin qizil uchgacha masofa."),
    # bridges
    C(2076, 'Necessary Roads', "Ko'priklar."),
    C(2077, 'Necessary Cities', 'Kesuvchi uchlar.'),
    LC(1192, 'Critical Connections in a Network', 'Hard', "Ko'priklar."),
    C(2177, 'Strongly Connected Edges', "Ko'prik bo'lmasa — DFS daraxti yo'nalishi javob beradi."),
    F('118E', 'Bertown roads', '2000', "Ko'prik yo'q bo'lsa, DFS daraxti pastga, orqaga qirralar yuqoriga."),
    F('1000E', 'We Need More Bosses', '2100', "2-qirra bog'langan komponentlarni siqib, daraxt diametri."),
    # scc
    C(1682, 'Flight Routes Check', "1 dan G va Gᵀ da DFS; yetilmagan uchni chiqaring."),
    C(1683, 'Planets and Kingdoms', 'SCC raqamlari.'),
    C(1686, 'Coin Collector', 'Kondensatsiya DAG ida eng og\'ir yo\'l.'),
    F('427C', 'Checkposts', '1700', "Har SCC da eng arzon narx va uning soni."),
    F('949C', 'Data Center Maintenance', '1900', "Chiqish qirrasi yo'q eng kichik SCC."),
    C(1685, 'New Flight Routes', "Manba va oqim SCC larni juftlab ulash: max(manbalar, oqimlar) qirra."),
    # 2-sat
    C(1684, 'Giant Pizza', 'Klassik 2-SAT.'),
    F('228E', 'The Road to Berland is Paved With Good Intentions', '1900', "x_a xor x_b = (1 − c) shartlari."),
    F('776D', 'The Door Problem', '2000', "Har eshik ikki kalitga bog'liq: tenglik/tengsizlik shartlari."),
    # euler
    C(1691, 'Mail Delivery', "Euler sikli 1 dan."),
    C(1693, 'Teleporters Path', "Yo'naltirilgan Euler yo'li 1 dan n gacha."),
    C(1692, 'De Bruijn Sequence', "Uchlar — (n − 1) uzunlikdagi satrlar, qirralar — n uzunlikdagi."),
    LC(332, 'Reconstruct Itinerary', 'Hard', "Hierholzer, qo'shnilar leksikografik tartibda."),
    LC(753, 'Cracking the Safe', 'Hard', 'De Bruijn ketma-ketligi.'),
    LC(2097, 'Valid Arrangement of Pairs', 'Hard', "Yo'naltirilgan Euler yo'li."),
    C(2078, 'Eulerian Subgraphs', "Javob 2^(m − n + c): mustaqil sikllar soni."),
    F('508D', 'Tanya and Password', '2500', "Uchlar — ikki harfli satrlar, qirralar — uch harflilar."),
    F('1361C', "Johnny and Megan's Necklace", '2500', "Kuchni binary search qilib, Euler siklini tekshiring."),
    # functional
    C(1750, 'Planets Queries I', 'Binary lifting.'),
    C(1751, 'Planets Cycles', 'Siklgacha masofa + sikl uzunligi.'),
    C(1160, 'Planets Queries II', "Ikkalasi bir siklga osilganmi, masofa siklda yoki daraxtda."),
    F('1020B', 'Badge', '1000', 'Har boshlanish uchun ikki marta ko\'rilgan birinchi uch.'),
    F('1027D', 'Mouse Hunt', '1700', "Har siklda eng arzon xona."),
    LC(2360, 'Longest Cycle in a Graph', 'Hard', "Joriy yo'lda takrorlangan uch — sikl."),
    LC(2127, 'Maximum Employees to Be Invited to a Meeting', 'Hard', "Uzun sikl yoki 2-sikllarga osilgan eng uzun zanjirlar yig'indisi."),
    F('702E', 'Analysis of Pathes in Functional Graph', '2100', "Binary lifting: yig'indi va minimum ham saqlanadi."),
    # flow
    C(1694, 'Download Speed', 'Maksimal oqim.'),
    C(1695, 'Police Chase', "Minimal kesim: qoldiq tarmoqda 1 dan yetiladiganlar to'plami."),
    C(1711, 'Distinct Routes', "Sig'imi 1 bo'lgan oqim, keyin yo'llarni tiklash."),
    F('546E', 'Soldier and Traveling', '2100', "Ikki qatlamli tarmoq: i → i' va qo'shnilar orqali."),
    F('653D', 'Delivery Bears', '2200', "Har ayiq yukini binary search qilib, sig'im c / x."),
    F('510E', 'Fox And Dinner', '2300', "Juft-toq ikki bo'lak, har uchga 2 sig'im, keyin sikllarni tiklash."),
    # matching
    C(1696, 'School Dance', 'Kuhn yoki oqim.'),
    F('498C', 'Array and Operations', '2100', "Har tub son uchun juft/toq indekslar orasida moslik."),
    F('1139E', 'Maximize Mex', '2400', "Teskari tartibda: qiymatlar va klublar orasida moslikni oshirib boring."),
    # mincost
    F('863F', 'Almost Permutation', '2200', "Har qiymat uchun 1, 3, 5, ... narxli qirralar."),
    F('277E', 'Binary Tree on Plane', '2400', 'Har uch ikki bolagacha: tayinlash masalasi, MCMF.'),
]
