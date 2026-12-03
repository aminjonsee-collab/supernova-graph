/* Algoritmlar: har biri kadrlar (frame) ketma-ketligini qaytaradi */
(function () {
  'use strict';
  const GA = (globalThis.GA = globalThis.GA || {});
  const INF = Infinity;
  const fd = (d) => (d === INF ? '∞' : String(d));
  const clone = (o) => JSON.parse(JSON.stringify(o));

  class Tracer {
    constructor(g, opt) {
      this.g = g;
      this.L = opt.label || ((v) => String(v + 1));
      this.frames = [];
      this.ns = {}; this.es = {}; this.nl = {}; this.el = {};
      this.pn = {}; this.order = [];
      this.extra = {};
    }
    node(v, s) { if (s == null) delete this.ns[v]; else this.ns[v] = s; }
    edge(e, s) { if (s == null) delete this.es[e]; else this.es[e] = s; }
    nlabel(v, t) { if (t == null || t === '') delete this.nl[v]; else this.nl[v] = String(t); }
    elabel(e, t) { if (t == null || t === '') delete this.el[e]; else this.el[e] = String(t); }
    panel(id, title, type, data, hl) {
      if (!(id in this.pn)) this.order.push(id);
      this.pn[id] = { id, title, type, data, hl: hl || [] };
    }
    snap(line, msg, extra) {
      const f = {
        ns: Object.assign({}, this.ns), es: Object.assign({}, this.es),
        nl: Object.assign({}, this.nl), el: Object.assign({}, this.el),
        panels: this.order.map((id) => clone(this.pn[id])),
        line, msg,
      };
      Object.assign(f, this.extra, extra || {});
      this.frames.push(f);
      if (this.frames.length > 6000) throw new Error('Juda ko\'p qadam: grafni kichikroq qiling.');
    }
  }
  GA.Tracer = Tracer;

  const vtable = (t, n, rows, hlCol) => ({
    cols: [''].concat([...Array(n).keys()].map(t.L)),
    rows: rows.map(([name, arr]) => [name].concat(arr.map((x) => (typeof x === 'number' ? fd(x) : x)))),
    hlCol: hlCol == null ? -1 : hlCol + 1,
  });

  /* manbadan target gacha yo'lni par-qirralar orqali belgilash */
  function markPath(t, parE, g, target, cls) {
    let v = target, guard = 0;
    while (parE[v] !== -1 && parE[v] != null && guard++ < 1000) {
      const e = g.edges[parE[v]];
      t.edge(parE[v], cls || 'path');
      v = e.u === v ? e.v : e.u;
      if (g.directed) v = e.u;
    }
  }

  /* ------------------------- namunaviy graflar ------------------------- */
  function mk(directed, weighted, pts, edges) {
    const g = new GA.Graph(directed, weighted);
    pts.trim().split(/\s+/).forEach((p) => { const [x, y] = p.split(',').map(Number); g.addNode(x, y); });
    edges.trim().split(/\s+/).forEach((s) => {
      const m = s.match(/^(\d+)([->]+)(\d+)(?::(-?\d+))?$/);
      g.addEdge(+m[1], +m[3], m[4] == null ? 1 : +m[4]);
    });
    return g;
  }
  const P = {
    base: () => mk(false, false,
      '110,310 280,150 280,470 460,80 460,310 640,170 640,460 820,300 920,520',
      '0-1 0-2 1-3 1-4 2-4 2-6 3-5 4-5 4-6 5-7 6-7 7-8'),
    baseDirected: () => mk(true, false,
      '110,310 280,150 280,470 460,80 460,310 640,170 640,460 820,300 920,520',
      '0>1 0>2 1>3 1>4 4>2 2>6 3>5 5>4 4>6 5>7 7>6 7>8 6>2'),
    comps: () => mk(false, false,
      '100,160 250,90 250,250 110,330 480,140 620,90 640,250 500,300 820,420 900,280 760,560 380,520',
      '0-1 1-2 0-2 2-3 4-5 5-6 6-7 4-7 8-9 8-10 3-11'),
    cube: () => mk(false, false,
      '200,140 520,140 520,460 200,460 360,250 760,250 760,560 360,560',
      '0-1 1-2 2-3 3-0 4-5 5-6 6-7 7-4 0-4 1-5 2-6 3-7'),
    dag: () => GA.Layout.layered(mk(true, false,
      '0,0 0,0 0,0 0,0 0,0 0,0 0,0 0,0',
      '0>2 0>3 1>3 1>4 2>5 3>5 3>6 4>6 5>7 6>7')),
    dijkstra: () => mk(false, true,
      '90,310 300,130 300,490 530,130 530,490 750,310 920,310',
      '0-1:4 0-2:2 2-1:1 1-3:5 2-4:8 3-4:2 3-5:6 4-5:2 5-6:1 2-3:10'),
    zeroOne: () => mk(true, true,
      '90,310 280,140 280,480 480,140 480,480 680,140 680,480 890,310',
      '0>1:1 0>2:0 2>1:0 1>3:1 2>4:1 4>3:0 3>5:1 4>6:1 6>5:0 5>7:0 6>7:1 3>4:1'),
    bellman: () => mk(true, true,
      '100,310 330,140 330,480 590,140 590,480 860,310',
      '0>1:6 0>2:7 1>3:5 1>4:-4 1>2:8 2>3:-3 2>4:9 3>1:-2 4>5:7 3>5:2'),
    floyd: () => mk(true, true,
      '130,300 380,110 380,500 700,500 700,110',
      '0>1:3 0>2:8 0>4:-4 1>3:1 1>4:7 2>1:4 3>0:2 3>2:-5 4>3:6'),
    mst: () => mk(false, true,
      '90,310 250,130 500,130 750,130 910,310 750,490 500,490 250,490 380,310',
      '0-1:4 0-7:8 1-2:8 1-7:11 2-8:2 2-5:4 2-3:7 3-4:9 3-5:14 4-5:10 5-6:2 6-7:1 6-8:6 7-8:7'),
    bridges: () => mk(false, false,
      '110,170 290,100 260,300 450,300 620,300 780,160 910,300 780,450 450,500 270,520',
      '0-1 1-2 2-0 2-3 3-4 4-5 5-6 6-7 7-4 5-7 3-8 8-9'),
    scc: () => mk(true, false,
      '120,160 340,160 560,160 780,160 120,460 340,460 560,460 780,460',
      '0>1 1>2 1>4 1>5 2>3 2>6 3>2 3>7 4>0 4>5 5>6 6>5 6>7'),
    euler: () => mk(false, false,
      '300,530 700,530 700,260 300,260 500,80',
      '0-1 1-2 2-3 3-0 0-2 1-3 2-4 3-4'),
    flow: () => mk(true, true,
      '90,310 330,130 330,490 650,130 650,490 900,310',
      '0>1:16 0>2:13 2>1:4 1>3:12 3>2:9 2>4:14 4>3:7 3>5:20 4>5:4'),
    matching: () => mk(false, false,
      '260,100 260,240 260,380 260,520 740,100 740,240 740,380 740,520',
      '0-4 1-4 1-5 2-5 2-6 3-6 3-7 0-6'),
    tree: () => GA.Layout.tree(mk(false, false,
      '0,0 0,0 0,0 0,0 0,0 0,0 0,0 0,0 0,0 0,0 0,0 0,0 0,0',
      '0-1 0-2 0-3 1-4 1-5 2-6 3-7 3-8 4-9 4-10 7-11 11-12'), 0),
    functional: () => mk(true, false,
      '420,120 600,210 560,400 380,330 240,180 100,120 760,460 900,330 900,560 640,580',
      '0>1 1>2 2>3 3>1 4>0 5>4 6>7 7>8 8>6 9>6'),
  };
  GA.PRESETS = P;

  /* ------------------------- algoritmlar ------------------------- */
  const A = {};
  GA.ALGOS = A;
  function def(id, spec) { spec.id = id; A[id] = spec; }

  const needUndirected = (g) => (g.directed ? "Bu algoritm yo'naltirilmagan graf uchun. Yuqoridagi «Yo'naltirilgan» belgisini o'chiring yoki namunani yuklang." : null);
  const needDirected = (g) => (!g.directed ? "Bu algoritm yo'naltirilgan graf uchun. «Yo'naltirilgan» belgisini yoqing yoki namunani yuklang." : null);
  const needTree = (g) => (!g.isTree() ? "Graf daraxt bo'lishi kerak: yo'naltirilmagan, bog'langan va m = n − 1. Namunaviy daraxtni yuklang." : null);
  const needNodes = (g) => (g.n === 0 ? "Graf bo'sh. Kanvasga bosib uch qo'shing yoki namunani yuklang." : null);
  const first = (...xs) => xs.find((x) => x) || null;

  /* ===== BFS ===== */
  def('bfs', {
    name: 'BFS', title: "Kenglik bo'yicha qidiruv", lesson: 'bfs', group: 'trav', cx: 'O(n + m)',
    needs: { source: true, target: 'optional' }, predict: true, preset: P.base,
    askText: 'Keyingi qadamda qaysi uch navbatdan olinadi?',
    pseudo: [
      'dist[*] = ∞;  dist[s] = 0;  q.push(s)',
      "while q bo'sh emas:",
      '    v = q.pop_front()',
      '    for to in adj[v]:',
      '        if dist[to] == ∞:',
      '            dist[to] = dist[v] + 1;  par[to] = v',
      '            q.push_back(to)',
    ],
    check: (g) => needNodes(g),
    run(g, opt) {
      const t = new Tracer(g, opt), L = t.L, adj = g.adj(), n = g.n, s = opt.source;
      const dist = Array(n).fill(INF), par = Array(n).fill('-'), parE = Array(n).fill(-1);
      const q = [];
      const qp = () => t.panel('q', 'Navbat (queue)', 'list', q.map(L));
      const dp = (c) => t.panel('d', 'Massivlar', 'table', vtable(t, n, [['dist', dist], ['par', par]], c));
      dist[s] = 0; q.push(s); t.node(s, 'front'); t.nlabel(s, 0); qp(); dp(s);
      t.snap(0, `Manba ${L(s)}: dist = 0, navbatga qo'shildi.`);
      while (q.length) {
        const v = q.shift(); qp(); dp(v);
        t.node(v, 'cur');
        t.snap(2, `${L(v)} navbat boshidan olindi (dist = ${dist[v]}). Uning qo'shnilarini ko'ramiz.`, { ask: v });
        for (const { to, e } of adj[v]) {
          if (dist[to] === INF) {
            dist[to] = dist[v] + 1; par[to] = L(v); parE[to] = e;
            q.push(to); t.edge(e, 'tree'); t.node(to, 'front'); t.nlabel(to, dist[to]); qp(); dp(to);
            t.snap(5, `${L(to)} birinchi marta ko'rildi: dist = ${dist[v]} + 1 = ${dist[to]}, par = ${L(v)}. Navbat oxiriga qo'shildi.`);
          } else {
            const prev = t.es[e];
            t.edge(e, 'active');
            t.snap(4, `${L(to)} allaqachon ko'rilgan (dist = ${dist[to]}). Hech narsa o'zgarmaydi.`);
            t.edge(e, prev);
          }
        }
        t.node(v, 'done');
      }
      const reached = dist.filter((d) => d !== INF).length;
      let msg = `BFS tugadi: ${reached} ta uchga yetildi. Qalin qirralar eng qisqa yo'llar daraxtini hosil qiladi.`;
      if (opt.target != null && opt.target !== s) {
        if (dist[opt.target] === INF) msg += ` ${L(opt.target)} ga yo'l yo'q.`;
        else { markPath(t, parE, g, opt.target); msg += ` ${L(s)} → ${L(opt.target)} eng qisqa yo'l uzunligi ${dist[opt.target]}.`; }
      }
      for (let v = 0; v < n; v++) if (dist[v] === INF) t.node(v, 'dim');
      t.snap(-1, msg);
      return t.frames;
    },
  });

  /* ===== DFS ===== */
  def('dfs', {
    name: 'DFS', title: "Chuqurlik bo'yicha qidiruv", lesson: 'dfs', group: 'trav', cx: 'O(n + m)',
    needs: { source: true }, predict: true, preset: P.baseDirected,
    askText: "Keyin qaysi uchga kiramiz (dfs chaqiriladi)?",
    pseudo: [
      'dfs(v):',
      '    color[v] = KULRANG;  tin[v] = ++timer',
      '    for to in adj[v]:',
      '        if color[to] == OQ:  par[to] = v;  dfs(to)    # daraxt qirrasi',
      '        elif color[to] == KULRANG:  sikl!             # orqaga qirra',
      "        else:  oldinga / ko'ndalang qirra",
      '    color[v] = QORA;  tout[v] = ++timer',
    ],
    check: (g) => needNodes(g),
    run(g, opt) {
      const t = new Tracer(g, opt), L = t.L, adj = g.adj(), n = g.n, s = opt.source;
      const color = Array(n).fill(0), tin = Array(n).fill(0), tout = Array(n).fill(0), parE = Array(n).fill(-1);
      let timer = 0, cycles = 0;
      const stack = [];
      const sp = () => t.panel('st', 'Chaqiruvlar steki (tepasi pastda)', 'list', stack.map((f) => `dfs(${L(f.v)})`));
      const enter = (v) => {
        if (stack.length) t.node(stack[stack.length - 1].v, 'front');
        color[v] = 1; tin[v] = ++timer; t.node(v, 'cur'); t.nlabel(v, `${tin[v]}/`);
        stack.push({ v, i: 0 }); sp();
        t.snap(1, `dfs(${L(v)}) chaqirildi: tin = ${tin[v]}. Uch kulrang — stekda.`, { ask: v });
      };
      const roots = [s].concat([...Array(n).keys()].filter((v) => v !== s));
      for (const r of roots) {
        if (color[r]) continue;
        enter(r);
        while (stack.length) {
          const f = stack[stack.length - 1], v = f.v;
          if (f.i < adj[v].length) {
            const { to, e } = adj[v][f.i++];
            if (!g.directed && (e === parE[v] || color[to] === 2)) continue;
            if (color[to] === 0) {
              t.edge(e, 'tree'); parE[to] = e;
              enter(to);
            } else if (color[to] === 1) {
              t.edge(e, 'back'); cycles++;
              t.snap(4, `${L(v)} → ${L(to)}: ${L(to)} hali kulrang (stekda). Bu orqaga qirra — graf siklga ega!`);
            } else {
              const fwd = tin[v] < tin[to];
              t.edge(e, fwd ? 'fwd' : 'cross');
              t.snap(5, fwd
                ? `${L(v)} → ${L(to)}: ${L(to)} qora va ${L(v)} ning avlodi — oldinga qirra.`
                : `${L(v)} → ${L(to)}: ${L(to)} qora va boshqa shoxda — ko'ndalang qirra.`);
            }
          } else {
            color[v] = 2; tout[v] = ++timer; t.node(v, 'done'); t.nlabel(v, `${tin[v]}/${tout[v]}`);
            stack.pop(); sp();
            if (stack.length) t.node(stack[stack.length - 1].v, 'cur');
            t.snap(6, `dfs(${L(v)}) tugadi: tout = ${tout[v]}. Uch qora.`);
          }
        }
      }
      t.snap(-1, `DFS tugadi. Belgilar: tin/tout. ${cycles ? `Orqaga qirralar soni: ${cycles} — graf siklik.` : "Orqaga qirra yo'q — graf asiklik" + (g.directed ? ' (DAG).' : ' (o\'rmon).')}`);
      return t.frames;
    },
  });

  /* ===== Komponentlar ===== */
  def('components', {
    name: 'Komponentlar', title: "Bog'lanish komponentlari", lesson: 'components', group: 'trav', cx: 'O(n + m)',
    needs: {}, preset: P.comps,
    pseudo: [
      'k = 0',
      'for s in 0..n-1:',
      '    if comp[s] == -1:',
      '        k += 1;  comp[s] = k;  stack = [s]',
      '        while stack:',
      '            v = stack.pop()',
      '            for to in adj[v]:  if comp[to] == -1:  comp[to] = k;  stack.push(to)',
    ],
    check: (g) => first(needNodes(g), needUndirected(g)),
    run(g, opt) {
      const t = new Tracer(g, opt), L = t.L, adj = g.adj(), n = g.n;
      const comp = Array(n).fill('-');
      let k = 0;
      const cp = (c) => t.panel('c', 'comp[v]', 'table', vtable(t, n, [['comp', comp]], c));
      cp();
      t.snap(0, "Har bir hali bo'yalmagan uchdan yangi komponentni bo'yashni boshlaymiz.");
      for (let s = 0; s < n; s++) {
        if (comp[s] !== '-') continue;
        k++; comp[s] = k; t.node(s, 'g' + (k % 8)); cp(s);
        t.snap(3, `${L(s)} bo'yalmagan: ${k}-komponent boshlanadi.`);
        const st = [s];
        while (st.length) {
          const v = st.pop();
          for (const { to, e } of adj[v]) {
            if (comp[to] === '-') {
              comp[to] = k; st.push(to); t.node(to, 'g' + (k % 8)); t.edge(e, 'tree'); cp(to);
              t.snap(6, `${L(v)} → ${L(to)}: ${L(to)} ham ${k}-komponentga tushdi.`);
            }
          }
        }
      }
      t.snap(-1, `Komponentlar soni: ${k}. Bitta bog'langan graf qilish uchun kamida ${k - 1} ta qirra qo'shish kerak.`);
      return t.frames;
    },
  });

  /* ===== Ikki bo'lakli ===== */
  def('bipartite', {
    name: "Ikki bo'lakli", title: "Ikki rangga bo'yash (bipartite)", lesson: 'components', group: 'trav', cx: 'O(n + m)',
    needs: {}, preset: P.cube,
    pseudo: [
      'for s in 0..n-1:  if side[s] == -1:',
      '    side[s] = 0;  q = [s]',
      '    while q:',
      '        v = q.pop_front()',
      '        for to in adj[v]:',
      '            if side[to] == -1:  side[to] = 1 - side[v];  q.push(to)',
      '            elif side[to] == side[v]:  return "ikki bo\'lakli emas"',
    ],
    check: (g) => first(needNodes(g), needUndirected(g)),
    run(g, opt) {
      const t = new Tracer(g, opt), L = t.L, adj = g.adj(), n = g.n;
      const side = Array(n).fill(-1), parE = Array(n).fill(-1), depth = Array(n).fill(0);
      const sp = () => t.panel('s', 'side[v]', 'table', vtable(t, n, [['side', side.map((x) => (x < 0 ? '-' : x))]]));
      sp();
      for (let s = 0; s < n; s++) {
        if (side[s] !== -1) continue;
        side[s] = 0; t.node(s, 'sideA'); sp();
        t.snap(1, `${L(s)} ni 0-tomonga (ko'k) qo'yamiz.`);
        const q = [s];
        while (q.length) {
          const v = q.shift();
          for (const { to, e } of adj[v]) {
            if (side[to] === -1) {
              side[to] = 1 - side[v]; parE[to] = e; depth[to] = depth[v] + 1; q.push(to);
              t.node(to, side[to] ? 'sideB' : 'sideA'); t.edge(e, 'tree'); sp();
              t.snap(5, `${L(to)} ni ${L(v)} ga qarama-qarshi tomonga qo'yamiz: side = ${side[to]}.`);
            } else if (side[to] === side[v]) {
              t.edge(e, 'bad'); t.node(v, 'bad'); t.node(to, 'bad');
              // toq siklni ko'rsatish: ikkala uchdan umumiy ajdodgacha
              let a = v, b = to;
              const other = (x) => { const ed = g.edges[parE[x]]; return ed.u === x ? ed.v : ed.u; };
              while (a !== b) {
                if (depth[a] >= depth[b]) { t.edge(parE[a], 'path'); a = other(a); }
                else { t.edge(parE[b], 'path'); b = other(b); }
              }
              t.snap(6, `${L(v)} va ${L(to)} qo'shni, lekin bir tomonda! Belgilangan qirralar toq uzunlikdagi siklni hosil qiladi — graf ikki bo'lakli EMAS.`);
              return t.frames;
            }
          }
        }
      }
      t.snap(-1, "Ziddiyat chiqmadi: graf ikki bo'lakli. Har qirra ko'k va to'q sariq uchlarni tutashtiradi.");
      return t.frames;
    },
  });

  /* ===== Topologik saralash (Kahn) ===== */
  def('topo', {
    name: 'Topologik saralash', title: 'Kahn algoritmi', lesson: 'topo', group: 'trav', cx: 'O(n + m)',
    needs: {}, predict: true, preset: P.dag,
    askText: 'Navbatdan keyingi qaysi uch olinadi?',
    pseudo: [
      'indeg[v] = v ga kiruvchi qirralar soni',
      'q = indeg == 0 bo\'lgan barcha uchlar',
      'while q:',
      '    v = q.pop_front();  order.append(v)',
      '    for to in adj[v]:',
      '        indeg[to] -= 1',
      '        if indeg[to] == 0:  q.push(to)',
      'if len(order) < n:  sikl bor',
    ],
    check: (g) => first(needNodes(g), needDirected(g)),
    run(g, opt) {
      const t = new Tracer(g, opt), L = t.L, adj = g.adj(), n = g.n;
      const indeg = g.degrees().indeg.slice();
      const q = [], order = [];
      const pp = () => { t.panel('q', 'Navbat', 'list', q.map(L)); t.panel('o', 'Topologik tartib', 'list', order.map(L)); };
      for (let v = 0; v < n; v++) t.nlabel(v, 'in=' + indeg[v]);
      pp();
      t.snap(0, "Har uchning kiruvchi darajasini (indeg) hisobladik.");
      for (let v = 0; v < n; v++) if (!indeg[v]) { q.push(v); t.node(v, 'front'); }
      pp();
      t.snap(1, `indeg = 0 bo'lgan uchlar navbatga: ${q.map(L).join(', ') || 'yo\'q'}. Ular hech kimga bog'liq emas.`);
      while (q.length) {
        const v = q.shift(); order.push(v); t.node(v, 'cur'); t.nlabel(v, '#' + order.length); pp();
        t.snap(3, `${L(v)} olindi va tartibga ${order.length}-bo'lib yozildi.`, { ask: v });
        for (const { to, e } of adj[v]) {
          indeg[to]--; t.edge(e, 'used'); t.nlabel(to, 'in=' + indeg[to]);
          if (!indeg[to]) { q.push(to); t.node(to, 'front'); pp(); t.snap(6, `${L(v)} → ${L(to)} qirrasi olib tashlandi: indeg[${L(to)}] = 0, navbatga.`); }
          else t.snap(5, `${L(v)} → ${L(to)} qirrasi olib tashlandi: indeg[${L(to)}] = ${indeg[to]}.`);
        }
        t.node(v, 'done');
      }
      if (order.length < n) {
        for (let v = 0; v < n; v++) if (indeg[v] > 0) t.node(v, 'bad');
        t.snap(7, `Faqat ${order.length} ta uch tartiblandi. Qizil uchlar siklda yoki sikldan keyin keladi — topologik tartib mavjud emas.`);
      } else t.snap(-1, `Topologik tartib: ${order.map(L).join(' → ')}. Har qirra chapdan o'ngga yo'naladi.`);
      return t.frames;
    },
  });

  /* ===== Dijkstra ===== */
  def('dijkstra', {
    name: 'Dijkstra', title: "Manfiy bo'lmagan vaznlar uchun eng qisqa yo'llar", lesson: 'dijkstra', group: 'sp', cx: 'O((n + m) log n)',
    needs: { source: true, target: 'optional' }, predict: true, preset: P.dijkstra,
    askText: "Navbatdagi qaysi uch yakunlanadi (eng kichik dist)?",
    pseudo: [
      'dist[*] = ∞;  dist[s] = 0;  pq.push((0, s))',
      "while pq bo'sh emas:",
      '    (d, v) = pq.pop_min()',
      '    if d != dist[v]:  continue          # eskirgan yozuv',
      '    for (to, w) in adj[v]:',
      '        if d + w < dist[to]:',
      '            dist[to] = d + w;  par[to] = v',
      '            pq.push((dist[to], to))',
    ],
    check: (g) => first(needNodes(g), g.edges.some((e) => e.w < 0) ? "Dijkstra manfiy vaznli qirralar bilan noto'g'ri ishlaydi. Bellman–Ford ni tanlang yoki vaznlarni o'zgartiring." : null),
    run(g, opt) {
      const t = new Tracer(g, opt), L = t.L, adj = g.adj(), n = g.n, s = opt.source;
      const dist = Array(n).fill(INF), par = Array(n).fill('-'), parE = Array(n).fill(-1), done = Array(n).fill(false);
      let pq = [];
      const pp = () => {
        pq.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
        t.panel('pq', 'Ustuvor navbat (d, v)', 'list', pq.map(([d, v]) => `${d}:${L(v)}` + (d !== dist[v] ? ' ✗' : '')));
      };
      const dp = (c) => t.panel('d', 'Massivlar', 'table', vtable(t, n, [['dist', dist], ['par', par]], c));
      dist[s] = 0; pq.push([0, s]); t.node(s, 'front'); t.nlabel(s, 0); pp(); dp(s);
      t.snap(0, `Manba ${L(s)}: dist = 0.`);
      while (pq.length) {
        pq.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
        const [d, v] = pq.shift(); pp();
        if (d !== dist[v]) { t.snap(3, `(${d}, ${L(v)}) eskirgan: dist[${L(v)}] allaqachon ${dist[v]}. Tashlab ketamiz.`); continue; }
        const ties = pq.filter(([dd, u]) => dd === d && dd === dist[u] && !done[u]).map(([, u]) => u);
        done[v] = true; t.node(v, 'cur'); dp(v);
        t.snap(2, `${L(v)} eng kichik masofali (${d}). Endi u yakuniy — undan qisqaroq yo'l bo'lishi mumkin emas.`, { ask: v, askAny: [v].concat(ties) });
        for (const { to, w, e } of adj[v]) {
          if (done[to]) continue;
          if (d + w < dist[to]) {
            const old = dist[to];
            if (parE[to] !== -1) t.edge(parE[to], null);
            dist[to] = d + w; par[to] = L(v); parE[to] = e; pq.push([dist[to], to]);
            t.edge(e, 'tree'); t.node(to, 'front'); t.nlabel(to, dist[to]); pp(); dp(to);
            t.snap(6, `Relaksatsiya: ${d} + ${w} = ${dist[to]} < ${fd(old)}. dist[${L(to)}] yangilandi.`);
          } else {
            const prev = t.es[e];
            t.edge(e, 'active');
            t.snap(5, `${L(v)} → ${L(to)}: ${d} + ${w} = ${d + w} ≥ ${fd(dist[to])}. Yaxshilanmaydi.`);
            t.edge(e, prev);
          }
        }
        t.node(v, 'done');
      }
      for (let v = 0; v < n; v++) if (dist[v] === INF) t.node(v, 'dim');
      let msg = "Dijkstra tugadi. Qalin qirralar eng qisqa yo'llar daraxti; yorliqlar — yakuniy masofalar.";
      if (opt.target != null && opt.target !== s && dist[opt.target] !== INF) { markPath(t, parE, g, opt.target); msg += ` ${L(s)} → ${L(opt.target)}: ${dist[opt.target]}.`; }
      t.snap(-1, msg);
      return t.frames;
    },
  });

  /* ===== 0-1 BFS ===== */
  def('bfs01', {
    name: '0-1 BFS', title: 'Deque bilan eng qisqa yo\'l', lesson: 'bfs01', group: 'sp', cx: 'O(n + m)',
    needs: { source: true, target: 'optional' }, predict: true, preset: P.zeroOne,
    askText: "Deque boshidan qaysi uch olinadi?",
    pseudo: [
      'dist[*] = ∞;  dist[s] = 0;  dq = [s]',
      'while dq:',
      '    v = dq.pop_front()',
      '    for (to, w) in adj[v]:          # w = 0 yoki 1',
      '        if dist[v] + w < dist[to]:',
      '            dist[to] = dist[v] + w',
      '            if w == 0: dq.push_front(to)  else: dq.push_back(to)',
    ],
    check: (g) => first(needNodes(g), g.edges.some((e) => e.w !== 0 && e.w !== 1) ? "0-1 BFS uchun har qirra vazni 0 yoki 1 bo'lishi kerak. Namunani yuklang yoki vaznlarni o'zgartiring." : null),
    run(g, opt) {
      const t = new Tracer(g, opt), L = t.L, adj = g.adj(), n = g.n, s = opt.source;
      const dist = Array(n).fill(INF), parE = Array(n).fill(-1);
      const dq = [];
      const pp = () => t.panel('dq', 'Deque (chapda — boshi)', 'list', dq.map(([v, d]) => `${L(v)}(${d})` + (d !== dist[v] ? ' ✗' : '')));
      const dp = (c) => t.panel('d', 'dist', 'table', vtable(t, n, [['dist', dist]], c));
      dist[s] = 0; dq.push([s, 0]); t.node(s, 'front'); t.nlabel(s, 0); pp(); dp(s);
      t.snap(0, `Manba ${L(s)}: dist = 0.`);
      while (dq.length) {
        const [v, d] = dq.shift(); pp();
        if (d !== dist[v]) { t.snap(2, `${L(v)}(${d}) eskirgan yozuv — o'tkazib yuboramiz.`); continue; }
        t.node(v, 'cur'); dp(v);
        t.snap(2, `${L(v)} deque boshidan olindi (dist = ${d}).`, { ask: v, askAny: [v].concat(dq.filter(([u, dd]) => dd === d && dist[u] === d).map(([u]) => u)) });
        for (const { to, w, e } of adj[v]) {
          if (dist[v] + w < dist[to]) {
            if (parE[to] !== -1) t.edge(parE[to], null);
            dist[to] = dist[v] + w; parE[to] = e;
            if (w === 0) dq.unshift([to, dist[to]]); else dq.push([to, dist[to]]);
            t.edge(e, 'tree'); t.node(to, 'front'); t.nlabel(to, dist[to]); pp(); dp(to);
            t.snap(6, w === 0 ? `0-qirra: ${L(to)} deque BOSHIGA qo'yildi (dist = ${dist[to]}).` : `1-qirra: ${L(to)} deque OXIRIGA qo'yildi (dist = ${dist[to]}).`);
          }
        }
        t.node(v, 'done');
      }
      for (let v = 0; v < n; v++) if (dist[v] === INF) t.node(v, 'dim');
      if (opt.target != null && dist[opt.target] !== INF && opt.target !== s) markPath(t, parE, g, opt.target);
      t.snap(-1, "Tugadi. Deque doim masofa bo'yicha saralangan edi (eng ko'pi bilan ikki xil qiymat: d va d+1).");
      return t.frames;
    },
  });

  /* ===== Bellman-Ford ===== */
  def('bellman', {
    name: 'Bellman–Ford', title: 'Manfiy vaznlar va manfiy sikl', lesson: 'bellman', group: 'sp', cx: 'O(n · m)',
    needs: { source: true }, preset: P.bellman,
    pseudo: [
      'dist[*] = ∞;  dist[s] = 0',
      'repeat n - 1 marta:',
      '    for (u, v, w) in edges:',
      '        if dist[u] + w < dist[v]:',
      '            dist[v] = dist[u] + w;  par[v] = u',
      '    if hech narsa o\'zgarmadi:  break',
      'for (u, v, w) in edges:  if dist[u] + w < dist[v]:  manfiy sikl!',
    ],
    check: (g) => first(needNodes(g), !g.directed && g.edges.some((e) => e.w < 0) ? "Yo'naltirilmagan grafdagi manfiy qirraning o'zi manfiy sikl (u→v→u). Grafni yo'naltirilgan qiling." : null),
    run(g, opt) {
      const t = new Tracer(g, opt), L = t.L, n = g.n, s = opt.source;
      const E = [];
      g.edges.forEach((e, i) => { E.push([e.u, e.v, e.w, i]); if (!g.directed) E.push([e.v, e.u, e.w, i]); });
      const dist = Array(n).fill(INF), par = Array(n).fill(-1), parE = Array(n).fill(-1);
      const ep = (hl) => t.panel('e', 'Qirralar ro\'yxati', 'list', E.map(([u, v, w]) => `${L(u)}→${L(v)} (${w})`), hl == null ? [] : [hl]);
      const dp = (c) => t.panel('d', 'dist', 'table', vtable(t, n, [['dist', dist], ['par', par.map((p) => (p < 0 ? '-' : L(p)))]], c));
      dist[s] = 0; t.node(s, 'front'); t.nlabel(s, 0); ep(); dp(s);
      t.snap(0, `Manba ${L(s)}: dist = 0, qolganlari ∞.`);
      for (let round = 1; round < n; round++) {
        let changed = false;
        t.snap(1, `${round}-raund: barcha qirralarni ketma-ket tekshiramiz.`);
        E.forEach(([u, v, w, ei], k) => {
          if (dist[u] !== INF && dist[u] + w < dist[v]) {
            if (parE[v] !== -1) t.edge(parE[v], null);
            dist[v] = dist[u] + w; par[v] = u; parE[v] = ei; changed = true;
            t.edge(ei, 'tree'); t.node(v, 'front'); t.nlabel(v, dist[v]); ep(k); dp(v);
            t.snap(4, `${L(u)}→${L(v)}: ${dist[u]} + (${w}) = ${dist[v]}. Yangilandi.`);
          }
        });
        if (!changed) { ep(); t.snap(5, `${round}-raundda hech narsa o'zgarmadi — keyingi raundlar ham o'zgartirmaydi. To'xtaymiz.`); break; }
      }
      let bad = -1, badE = -1;
      E.forEach(([u, v, w, ei], k) => { if (bad < 0 && dist[u] !== INF && dist[u] + w < dist[v]) { bad = v; badE = k; par[v] = u; parE[v] = ei; } });
      if (bad >= 0) {
        let x = bad;
        for (let i = 0; i < n; i++) x = par[x];
        let c = x, guard = 0, sum = 0;
        do { t.node(c, 'bad'); t.edge(parE[c], 'bad'); sum += g.edges[parE[c]].w; c = par[c]; } while (c !== x && guard++ < n);
        ep(badE);
        t.snap(6, `n-raundda ham yaxshilanish bor — manba ${L(s)} dan yetiladigan manfiy sikl mavjud (qizil, yig'indisi ${sum}). Masofalar aniqlanmagan.`);
      } else {
        for (let v = 0; v < n; v++) if (dist[v] === INF) t.node(v, 'dim'); else t.node(v, 'done');
        t.snap(-1, 'Tekshiruv raundida o\'zgarish yo\'q: manfiy sikl yo\'q, masofalar yakuniy.');
      }
      return t.frames;
    },
  });

  /* ===== Floyd–Warshall ===== */
  def('floyd', {
    name: 'Floyd–Warshall', title: "Barcha juftliklar uchun eng qisqa yo'llar", lesson: 'floyd', group: 'sp', cx: 'O(n³)',
    needs: {}, preset: P.floyd,
    pseudo: [
      'd[i][j] = w(i, j),  d[i][i] = 0,  aks holda ∞',
      'for k in 0..n-1:                     # oraliq uch',
      '    for i in 0..n-1:',
      '        for j in 0..n-1:',
      '            if d[i][k] + d[k][j] < d[i][j]:',
      '                d[i][j] = d[i][k] + d[k][j]',
    ],
    check: (g) => first(needNodes(g), g.n > 12 ? "Matritsani ko'rsatish uchun 12 tadan ko'p bo'lmagan uch kerak." : null,
      !g.directed && g.edges.some((e) => e.w < 0) ? "Yo'naltirilmagan grafda manfiy qirra = manfiy sikl. Grafni yo'naltirilgan qiling." : null),
    run(g, opt) {
      const t = new Tracer(g, opt), L = t.L, n = g.n;
      const d = [...Array(n)].map((_, i) => [...Array(n)].map((__, j) => (i === j ? 0 : INF)));
      for (const e of g.edges) { d[e.u][e.v] = Math.min(d[e.u][e.v], e.w); if (!g.directed) d[e.v][e.u] = Math.min(d[e.v][e.u], e.w); }
      const mp = (hl) => t.panel('m', 'd[i][j]', 'matrix', { cols: [...Array(n).keys()].map(L), rows: d.map((r, i) => [L(i)].concat(r.map(fd))) }, hl);
      mp();
      t.snap(0, "Boshlang'ich matritsa: to'g'ridan-to'g'ri qirralar.");
      for (let k = 0; k < n; k++) {
        t.node(k, 'cur'); mp();
        t.snap(1, `k = ${L(k)}: endi yo'llar ichida ${L(k)} ham oraliq uch bo'la oladi.`);
        for (let i = 0; i < n; i++)
          for (let j = 0; j < n; j++) {
            if (d[i][k] !== INF && d[k][j] !== INF && d[i][k] + d[k][j] < d[i][j]) {
              const old = d[i][j];
              d[i][j] = d[i][k] + d[k][j];
              t.node(i, i === k ? 'cur' : 'front'); t.node(j, j === k ? 'cur' : 'front');
              mp([[i, j], [i, k], [k, j]]);
              t.snap(5, `d[${L(i)}][${L(j)}] = d[${L(i)}][${L(k)}] + d[${L(k)}][${L(j)}] = ${d[i][k]} + ${d[k][j]} = ${d[i][j]} (oldin ${fd(old)}).`);
              if (i !== k) t.node(i, null); if (j !== k) t.node(j, null);
            }
          }
        t.node(k, 'done');
      }
      mp();
      const neg = d.some((r, i) => r[i] < 0);
      t.snap(-1, neg ? 'Diagonalda manfiy son bor: graf manfiy siklga ega.' : 'Tayyor: d[i][j] — i dan j gacha eng qisqa masofa.');
      return t.frames;
    },
  });

  /* ===== Kruskal ===== */
  def('kruskal', {
    name: 'Kruskal', title: 'Minimal skelet daraxt (DSU bilan)', lesson: 'mst', group: 'tree', cx: 'O(m log m)',
    needs: {}, preset: P.mst,
    pseudo: [
      'edges ni vazn bo\'yicha saralash',
      'for (w, u, v) in edges:',
      '    if find(u) != find(v):        # turli komponentlarda',
      '        union(u, v);  mst.add((u, v))',
      '    else:  o\'tkazib yuborish      # sikl hosil bo\'lardi',
    ],
    check: (g) => first(needNodes(g), needUndirected(g)),
    run(g, opt) {
      const t = new Tracer(g, opt), L = t.L, n = g.n;
      const order = g.edges.map((e, i) => i).sort((a, b) => g.edges[a].w - g.edges[b].w || a - b);
      const mark = order.map(() => '·');
      const par = [...Array(n).keys()], sz = Array(n).fill(1);
      const find = (x) => { while (par[x] !== x) x = par[x]; return x; };
      const colorOf = {}; let nextColor = 1;
      const recolor = () => {
        for (let v = 0; v < n; v++) {
          const r = find(v);
          if (sz[r] > 1) { if (!(r in colorOf)) colorOf[r] = nextColor++; t.node(v, 'g' + (colorOf[r] % 8)); }
        }
      };
      const ep = (hl) => t.panel('e', 'Saralangan qirralar', 'list', order.map((ei, k) => { const e = g.edges[ei]; return `${mark[k]} ${L(e.u)}–${L(e.v)} (${e.w})`; }), hl == null ? [] : [hl]);
      const dp = () => t.panel('p', 'DSU: parent', 'table', vtable(t, n, [['parent', par.map(L)]]));
      ep(); dp();
      t.snap(0, "Qirralarni vazn bo'yicha saraladik. Boshida har uch alohida komponent.");
      let total = 0, cnt = 0;
      order.forEach((ei, k) => {
        const e = g.edges[ei];
        let a = find(e.u), b = find(e.v);
        if (a !== b) {
          if (sz[a] < sz[b]) [a, b] = [b, a];
          par[b] = a; sz[a] += sz[b]; if (colorOf[b] != null && colorOf[a] == null) colorOf[a] = colorOf[b];
          total += e.w; cnt++; mark[k] = '✓';
          t.edge(ei, 'mst'); recolor(); ep(k); dp();
          t.snap(3, `${L(e.u)}–${L(e.v)} (${e.w}): uchlar turli komponentda — daraxtga qo'shamiz. Jami: ${total}.`);
        } else {
          mark[k] = '✗'; t.edge(ei, 'rej'); ep(k);
          t.snap(4, `${L(e.u)}–${L(e.v)} (${e.w}): ikkalasi bitta komponentda — sikl hosil bo'lardi, tashlaymiz.`);
        }
      });
      t.snap(-1, cnt === n - 1 ? `Minimal skelet daraxt vazni: ${total} (${cnt} ta qirra).` : `Graf bog'lanmagan: ${cnt} ta qirra tanlandi, bu minimal skelet o'rmon. Vazni ${total}.`);
      return t.frames;
    },
  });

  /* ===== Prim ===== */
  def('prim', {
    name: 'Prim', title: 'Minimal skelet daraxt (ustuvor navbat bilan)', lesson: 'mst', group: 'tree', cx: 'O(m log n)',
    needs: { source: true }, predict: true, preset: P.mst,
    askText: 'Daraxtga keyingi qaysi uch qo\'shiladi?',
    pseudo: [
      'pq = [(0, s)]',
      'while pq:',
      '    (w, v) = pq.pop_min()',
      '    if inTree[v]:  continue',
      '    inTree[v] = true;  total += w',
      '    for (to, c) in adj[v]:',
      '        if not inTree[to]:  pq.push((c, to))',
    ],
    check: (g) => first(needNodes(g), needUndirected(g)),
    run(g, opt) {
      const t = new Tracer(g, opt), L = t.L, adj = g.adj(), n = g.n, s = opt.source;
      const inTree = Array(n).fill(false);
      let pq = [[0, s, -1]], total = 0;
      const pp = () => { pq.sort((a, b) => a[0] - b[0] || a[1] - b[1]); t.panel('pq', 'Ustuvor navbat (w, v)', 'list', pq.map(([w, v]) => `${w}:${L(v)}` + (inTree[v] ? ' ✗' : ''))); };
      pp(); t.node(s, 'front');
      t.snap(0, `${L(s)} dan boshlaymiz.`);
      while (pq.length) {
        pq.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
        const [w, v, e] = pq.shift();
        if (inTree[v]) { if (e >= 0 && t.es[e] === 'cand') t.edge(e, null); pp(); t.snap(3, `${L(v)} allaqachon daraxtda — eskirgan yozuv.`); continue; }
        const ties = pq.filter(([ww, u]) => ww === w && !inTree[u]).map(([, u]) => u);
        inTree[v] = true; total += w; t.node(v, 'done'); if (e >= 0) t.edge(e, 'mst'); pp();
        t.snap(4, e >= 0 ? `Eng arzon chiquvchi qirra (${w}) orqali ${L(v)} daraxtga qo'shildi. Jami: ${total}.` : `${L(v)} daraxtga qo'shildi.`, { ask: v, askAny: [v].concat(ties) });
        for (const { to, w: c, e: ei } of adj[v]) if (!inTree[to]) { pq.push([c, to, ei]); if (t.es[ei] !== 'mst') t.edge(ei, 'cand'); t.node(to, 'front'); }
        pp();
        t.snap(6, `${L(v)} dan chiquvchi qirralar navbatga qo'shildi (punktir).`);
      }
      for (let i = 0; i < g.m; i++) if (t.es[i] === 'cand') t.edge(i, null);
      t.snap(-1, `Prim tugadi: daraxt vazni ${total}. ${inTree.every(Boolean) ? '' : "Graf bog'lanmagan — faqat bitta komponent qamrab olindi."}`);
      return t.frames;
    },
  });

  /* ===== Ko'priklar va artikulyatsiya nuqtalari ===== */
  def('bridges', {
    name: "Ko'priklar", title: "Ko'priklar va kesuvchi uchlar (low-link)", lesson: 'bridges', group: 'conn', cx: 'O(n + m)',
    needs: { source: true }, preset: P.bridges,
    pseudo: [
      'dfs(v, pe):',
      '    tin[v] = low[v] = ++timer',
      '    for (to, id) in adj[v]:  if id == pe: continue',
      '        if tin[to]:  low[v] = min(low[v], tin[to])     # orqaga qirra',
      '        else:',
      '            dfs(to, id);  low[v] = min(low[v], low[to])',
      '            if low[to] > tin[v]:  (v, to) — ko\'prik',
      '            if low[to] >= tin[v] va v ildiz emas:  v — kesuvchi',
    ],
    check: (g) => first(needNodes(g), needUndirected(g)),
    run(g, opt) {
      const t = new Tracer(g, opt), L = t.L, adj = g.adj(), n = g.n;
      const tin = Array(n).fill(0), low = Array(n).fill(0), parE = Array(n).fill(-1), par = Array(n).fill(-1), kids = Array(n).fill(0);
      const cut = Array(n).fill(false);
      let timer = 0; const br = [];
      const lab = (v) => t.nlabel(v, `${tin[v]}/${low[v]}`);
      const tp = (c) => t.panel('t', 'tin / low', 'table', vtable(t, n, [['tin', tin.map((x) => x || '-')], ['low', low.map((x) => x || '-')]], c));
      const roots = [opt.source].concat([...Array(n).keys()].filter((v) => v !== opt.source));
      for (const r of roots) {
        if (tin[r]) continue;
        const st = [[r, 0]];
        tin[r] = low[r] = ++timer; t.node(r, 'cur'); lab(r); tp(r);
        t.snap(1, `dfs(${L(r)}) — ildiz: tin = low = ${tin[r]}.`);
        while (st.length) {
          const f = st[st.length - 1], v = f[0];
          if (f[1] < adj[v].length) {
            const { to, e } = adj[v][f[1]++];
            if (e === parE[v]) continue;
            if (tin[to]) {
              if (tin[to] < tin[v]) {
                const old = low[v];
                low[v] = Math.min(low[v], tin[to]); lab(v); t.edge(e, 'back'); tp(v);
                t.snap(3, `${L(v)} — ${L(to)} orqaga qirra: low[${L(v)}] = min(${old}, ${tin[to]}) = ${low[v]}.`);
              }
            } else {
              par[to] = v; parE[to] = e; kids[v]++;
              tin[to] = low[to] = ++timer; t.edge(e, 'tree'); t.node(v, 'front'); t.node(to, 'cur'); lab(to); tp(to);
              st.push([to, 0]);
              t.snap(5, `dfs(${L(to)}): tin = low = ${tin[to]}.`);
            }
          } else {
            st.pop(); t.node(v, cut[v] ? 'cut' : 'done');
            const p = par[v];
            if (p >= 0) {
              low[p] = Math.min(low[p], low[v]); lab(p); t.node(p, 'cur'); tp(p);
              let msg = `${L(v)} tugadi, ${L(p)} ga qaytdik: low[${L(p)}] = ${low[p]}.`;
              if (low[v] > tin[p]) { br.push(parE[v]); t.edge(parE[v], 'bridge'); msg += ` low[${L(v)}] = ${low[v]} > tin[${L(p)}] = ${tin[p]} — ${L(p)}–${L(v)} KO'PRIK.`; }
              if (par[p] >= 0 && low[v] >= tin[p] && !cut[p]) { cut[p] = true; msg += ` low[${L(v)}] ≥ tin[${L(p)}] — ${L(p)} kesuvchi uch.`; }
              t.snap(low[v] > tin[p] ? 6 : 5, msg);
            }
          }
        }
        if (kids[r] > 1) { cut[r] = true; t.node(r, 'cut'); t.snap(7, `Ildiz ${L(r)} ning ${kids[r]} ta bolasi bor — u kesuvchi uch.`); }
        else t.node(r, 'done');
      }
      for (let v = 0; v < n; v++) t.node(v, cut[v] ? 'cut' : 'done');
      const cuts = [...Array(n).keys()].filter((v) => cut[v]).map(L);
      t.snap(-1, `Ko'priklar: ${br.length ? br.map((e) => `${L(g.edges[e].u)}–${L(g.edges[e].v)}`).join(', ') : "yo'q"}. Kesuvchi uchlar: ${cuts.join(', ') || "yo'q"}.`);
      return t.frames;
    },
  });

  /* ===== Tarjan SCC ===== */
  def('tarjan', {
    name: 'Tarjan (SCC)', title: "Kuchli bog'langan komponentlar", lesson: 'scc', group: 'conn', cx: 'O(n + m)',
    needs: { source: true }, preset: P.scc,
    pseudo: [
      'dfs(v):',
      '    tin[v] = low[v] = ++timer;  st.push(v);  onStack[v] = true',
      '    for to in adj[v]:',
      '        if not tin[to]:  dfs(to);  low[v] = min(low[v], low[to])',
      '        elif onStack[to]:  low[v] = min(low[v], tin[to])',
      '    if low[v] == tin[v]:            # v — komponent ildizi',
      '        v gacha stekdan olib, bitta komponentga yozamiz',
    ],
    check: (g) => first(needNodes(g), needDirected(g)),
    run(g, opt) {
      const t = new Tracer(g, opt), L = t.L, adj = g.adj(), n = g.n;
      const tin = Array(n).fill(0), low = Array(n).fill(0), on = Array(n).fill(false), comp = Array(n).fill('-');
      const st = []; let timer = 0, k = 0;
      const lab = (v) => t.nlabel(v, `${tin[v]}/${low[v]}`);
      const sp = () => t.panel('s', 'Stek', 'list', st.map(L));
      const roots = [opt.source].concat([...Array(n).keys()].filter((v) => v !== opt.source));
      const call = [];
      const enter = (v) => { tin[v] = low[v] = ++timer; st.push(v); on[v] = true; t.node(v, 'cur'); lab(v); call.push([v, 0]); sp(); t.snap(1, `dfs(${L(v)}): tin = low = ${tin[v]}, stekka qo'shildi.`); };
      for (const r of roots) {
        if (tin[r]) continue;
        enter(r);
        while (call.length) {
          const f = call[call.length - 1], v = f[0];
          if (f[1] < adj[v].length) {
            const { to, e } = adj[v][f[1]++];
            if (!tin[to]) { t.edge(e, 'tree'); t.node(v, 'front'); enter(to); }
            else if (on[to]) {
              low[v] = Math.min(low[v], tin[to]); lab(v); t.edge(e, 'back');
              t.snap(4, `${L(v)} → ${L(to)}: ${L(to)} stekda. low[${L(v)}] = ${low[v]}.`);
            } else { t.edge(e, 'cross'); t.snap(4, `${L(v)} → ${L(to)}: ${L(to)} allaqachon boshqa komponentda — e'tiborsiz.`); }
          } else {
            call.pop();
            if (low[v] === tin[v]) {
              k++; const members = [];
              while (true) { const w = st.pop(); on[w] = false; comp[w] = k; members.push(L(w)); t.node(w, 'g' + (k % 8)); if (w === v) break; }
              sp();
              t.snap(6, `low[${L(v)}] = tin[${L(v)}] = ${tin[v]}: ${L(v)} — ildiz. Komponent #${k}: {${members.join(', ')}}.`);
            }
            if (call.length) {
              const p = call[call.length - 1][0];
              low[p] = Math.min(low[p], low[v]); lab(p); t.node(p, 'cur');
              t.snap(3, `${L(p)} ga qaytdik: low[${L(p)}] = ${low[p]}.`);
            }
          }
        }
      }
      t.snap(-1, `Kuchli bog'langan komponentlar soni: ${k}. Bir rangdagi uchlar bir-biriga ikki tomonlama yetadi.`);
      return t.frames;
    },
  });

  /* ===== Kosaraju ===== */
  def('kosaraju', {
    name: 'Kosaraju (SCC)', title: 'Ikki marta DFS', lesson: 'scc', group: 'conn', cx: 'O(n + m)',
    needs: {}, preset: P.scc,
    pseudo: [
      '1) G da DFS: uchlarni chiqish tartibida order ga yozamiz',
      '2) barcha qirralarni teskari qilamiz (Gᵀ)',
      '3) for v in reversed(order):',
      '       if comp[v] yo\'q:  Gᵀ da v dan DFS — yangi komponent',
    ],
    check: (g) => first(needNodes(g), needDirected(g)),
    run(g, opt) {
      const t = new Tracer(g, opt), L = t.L, adj = g.adj(), radj = g.radj(), n = g.n;
      const seen = Array(n).fill(false), order = [], comp = Array(n).fill(0);
      const op = (hl) => t.panel('o', 'Chiqish tartibi (order)', 'list', order.map(L), hl);
      op();
      for (let s = 0; s < n; s++) {
        if (seen[s]) continue;
        const st = [[s, 0]]; seen[s] = true; t.node(s, 'cur');
        t.snap(0, `1-bosqich: ${L(s)} dan DFS.`);
        while (st.length) {
          const f = st[st.length - 1], v = f[0];
          if (f[1] < adj[v].length) {
            const { to, e } = adj[v][f[1]++];
            if (!seen[to]) { seen[to] = true; t.edge(e, 'tree'); t.node(v, 'front'); t.node(to, 'cur'); st.push([to, 0]); t.snap(0, `${L(v)} → ${L(to)}`); }
          } else {
            st.pop(); order.push(v); t.node(v, 'done'); t.nlabel(v, '#' + order.length); op([order.length - 1]);
            if (st.length) t.node(st[st.length - 1][0], 'cur');
            t.snap(0, `${L(v)} tugadi — order ga ${order.length}-bo'lib yozildi.`);
          }
        }
      }
      for (let v = 0; v < n; v++) { t.node(v, null); t.nlabel(v, null); }
      for (let e = 0; e < g.m; e++) t.edge(e, null);
      t.extra.rev = true;
      t.snap(1, '2-bosqich: barcha qirralar teskari aylantirildi (Gᵀ). SCC lar o\'zgarmaydi, lekin endi ular orasidagi o\'tishlar yopiq.');
      let k = 0;
      for (let i = n - 1; i >= 0; i--) {
        const s = order[i];
        if (comp[s]) continue;
        k++; comp[s] = k; t.node(s, 'g' + (k % 8)); op([i]);
        t.snap(3, `${L(s)} (order da eng kech tugagan bo'yalmagan uch) — yangi komponent #${k}.`);
        const st = [s];
        while (st.length) {
          const v = st.pop();
          for (const { to, e } of radj[v]) if (!comp[to]) { comp[to] = k; st.push(to); t.node(to, 'g' + (k % 8)); t.edge(e, 'tree'); t.snap(3, `Gᵀ da ${L(v)} → ${L(to)}: ${L(to)} ham #${k} ga.`); }
        }
      }
      t.snap(-1, `Komponentlar soni: ${k}. Teskari grafda bir komponentdan chiqib ketish mumkin emas edi — shuning uchun DFS aynan bitta SCC ni bo'yaydi.`);
      return t.frames;
    },
  });

  /* ===== Euler yo'li (Hierholzer) ===== */
  def('euler', {
    name: "Euler yo'li", title: 'Hierholzer algoritmi', lesson: 'euler', group: 'conn', cx: 'O(n + m)',
    needs: {}, preset: P.euler,
    pseudo: [
      'start = toq darajali uch (yoki out − in = 1), aks holda istalgan',
      'st = [start]',
      'while st:',
      '    v = st.top()',
      '    if v da ishlatilmagan qirra (v, to) bor:',
      '        qirrani ishlatilgan deb belgilash;  st.push(to)',
      '    else:  path.append(st.pop())',
      'path ni teskari aylantirish',
    ],
    check: (g) => first(needNodes(g), g.m === 0 ? "Qirralar yo'q." : null),
    run(g, opt) {
      const t = new Tracer(g, opt), L = t.L, adj = g.adj(), n = g.n;
      const { indeg, outdeg } = g.degrees();
      let start = -1, bad = 0;
      if (g.directed) {
        let plus = 0, minus = 0;
        for (let v = 0; v < n; v++) {
          const d = outdeg[v] - indeg[v];
          if (d === 1) { plus++; start = v; } else if (d === -1) minus++; else if (d !== 0) bad++;
          t.nlabel(v, `${outdeg[v]}−${indeg[v]}`);
        }
        if (bad || plus > 1 || minus > 1 || plus !== minus) {
          t.snap(0, "Har uchda out − in = 0 bo'lishi kerak (yoki bittasida +1, bittasida −1). Bu shart bajarilmadi — Euler yo'li yo'q.");
          return t.frames;
        }
      } else {
        const deg = Array(n).fill(0);
        for (const e of g.edges) { deg[e.u]++; deg[e.v]++; }
        const odd = deg.map((d, v) => (d % 2 ? v : -1)).filter((v) => v >= 0);
        for (let v = 0; v < n; v++) { t.nlabel(v, 'deg=' + deg[v]); if (deg[v] % 2) t.node(v, 'front'); }
        if (odd.length !== 0 && odd.length !== 2) { t.snap(0, `Toq darajali uchlar soni ${odd.length}. Euler yo'li uchun 0 yoki 2 bo'lishi kerak.`); return t.frames; }
        start = odd.length ? odd[0] : -1;
      }
      if (start < 0) start = g.edges[0].u;
      t.snap(0, `Daraja sharti bajarildi. Boshlanish: ${L(start)}.`);
      for (let v = 0; v < n; v++) { t.nlabel(v, null); t.node(v, null); }
      const used = Array(g.m).fill(false), ptr = Array(n).fill(0);
      const st = [start], est = [-1], path = [], epath = [];
      const pp = () => { t.panel('st', 'Stek', 'list', st.map(L)); t.panel('p', 'Javob (teskari tartibda)', 'list', path.map(L)); };
      t.node(start, 'cur'); pp();
      t.snap(1, `Stekka ${L(start)} qo'yildi.`);
      while (st.length) {
        const v = st[st.length - 1];
        while (ptr[v] < adj[v].length && used[adj[v][ptr[v]].e]) ptr[v]++;
        if (ptr[v] < adj[v].length) {
          const { to, e } = adj[v][ptr[v]++];
          used[e] = true; st.push(to); est.push(e);
          t.edge(e, 'used'); t.node(v, 'front'); t.node(to, 'cur'); pp();
          t.snap(5, `${L(v)} → ${L(to)} qirrasidan yurdik (endi ishlatilgan). Stekka ${L(to)}.`);
        } else {
          st.pop(); const e = est.pop(); path.push(v); if (e >= 0) epath.push(e);
          t.node(v, 'done'); if (st.length) t.node(st[st.length - 1], 'cur'); pp();
          t.snap(6, `${L(v)} da ishlatilmagan qirra qolmadi — javobga yozildi.`);
        }
      }
      if (epath.length !== g.m) { t.snap(-1, `Faqat ${epath.length} ta qirra yurildi, jami ${g.m}. Qirralar bitta komponentda emas — Euler yo'li yo'q.`); return t.frames; }
      path.reverse(); epath.reverse();
      epath.forEach((e, i) => { t.edge(e, 'path'); t.elabel(e, '#' + (i + 1)); });
      t.panel('p', "Euler yo'li", 'list', path.map(L));
      t.panel('st', 'Stek', 'list', []);
      t.snap(7, `Euler yo'li: ${path.map(L).join(' → ')}. Qirra yorliqlari — o'tish tartibi.`);
      return t.frames;
    },
  });

  /* ===== Maksimal oqim (Edmonds–Karp) ===== */
  def('maxflow', {
    name: 'Maksimal oqim', title: 'Edmonds–Karp (BFS bilan Ford–Fulkerson)', lesson: 'flow', group: 'flow', cx: 'O(n · m²)',
    needs: { source: true, target: 'required' }, preset: P.flow, defaults: { target: 5 },
    pseudo: [
      'f[e] = 0 barcha qirralar uchun',
      'while qoldiq tarmoqda s → t yo\'l bor (BFS):',
      '    b = yo\'ldagi eng kichik qoldiq sig\'im',
      '    yo\'l bo\'ylab:  oldinga qirrada f += b,  teskarisida f −= b',
      '    flow += b',
      'S = s dan qoldiqda yetiladigan uchlar  →  (S, T) — minimal kesim',
    ],
    check: (g, opt) => first(needNodes(g), needDirected(g), g.edges.some((e) => e.w < 0) ? "Sig'imlar (vaznlar) manfiy bo'lmasligi kerak." : null,
      opt.target == null || opt.target === opt.source ? "Manba (s) va oqim (t) turli uch bo'lishi kerak." : null),
    run(g, opt) {
      const t = new Tracer(g, opt), L = t.L, n = g.n, s = opt.source, tt = opt.target;
      const f = Array(g.m).fill(0);
      const R = g.nodes.map(() => []);
      g.edges.forEach((e, i) => { R[e.u].push({ to: e.v, e: i, dir: 1 }); R[e.v].push({ to: e.u, e: i, dir: -1 }); });
      const rc = (x) => (x.dir === 1 ? g.edges[x.e].w - f[x.e] : f[x.e]);
      const lab = () => g.edges.forEach((e, i) => t.elabel(i, `${f[i]}/${e.w}`));
      let flow = 0, it = 0;
      lab(); t.node(s, 'src'); t.node(tt, 'sink');
      t.snap(0, `Boshida oqim 0. Yorliq: oqim/sig'im. Manba ${L(s)}, oqim ${L(tt)}.`);
      while (it++ < 200) {
        const prev = Array(n).fill(null), seen = Array(n).fill(false);
        seen[s] = true; const q = [s];
        while (q.length) { const v = q.shift(); for (const x of R[v]) if (!seen[x.to] && rc(x) > 0) { seen[x.to] = true; prev[x.to] = x; q.push(x.to); } }
        for (let v = 0; v < n; v++) if (v !== s && v !== tt) t.node(v, seen[v] ? 'seen' : null);
        if (!seen[tt]) { t.snap(1, `BFS: qoldiq tarmoqda ${L(tt)} ga yo'l topilmadi. Algoritm tugadi.`); break; }
        const path = []; let v = tt, b = INF;
        while (v !== s) { const x = prev[v]; path.push(x); b = Math.min(b, rc(x)); v = x.dir === 1 ? g.edges[x.e].u : g.edges[x.e].v; }
        path.reverse();
        for (const x of path) t.edge(x.e, x.dir === 1 ? 'path' : 'pathrev');
        const desc = [s].concat(path.map((x) => x.to)).map(L).join(' → ');
        t.snap(2, `Ko'paytiruvchi yo'l: ${desc}. Eng tor joy b = ${b}.` + (path.some((x) => x.dir < 0) ? ' Punktir — teskari qirra: oldingi oqimni qisman qaytaramiz.' : ''));
        for (const x of path) f[x.e] += x.dir * b;
        flow += b; lab();
        t.snap(3, `Yo'l bo'ylab ${b} birlik yuborildi. Jami oqim: ${flow}.`);
        for (const x of path) t.edge(x.e, f[x.e] === g.edges[x.e].w ? 'sat' : f[x.e] > 0 ? 'flow' : null);
      }
      const S = Array(n).fill(false); S[s] = true; const q = [s];
      while (q.length) { const v = q.shift(); for (const x of R[v]) if (!S[x.to] && rc(x) > 0) { S[x.to] = true; q.push(x.to); } }
      let cutCap = 0;
      for (let v = 0; v < n; v++) t.node(v, S[v] ? 'sideA' : 'sideB');
      g.edges.forEach((e, i) => { if (S[e.u] && !S[e.v]) { t.edge(i, 'bad'); cutCap += e.w; } });
      t.snap(5, `Maksimal oqim = ${flow}. Ko'k uchlar — S (manbadan qoldiqda yetiladigan), qizil qirralar — minimal kesim, sig'imi ${cutCap} = oqim.`);
      return t.frames;
    },
  });

  /* ===== Kuhn ===== */
  def('kuhn', {
    name: 'Kuhn (moslik)', title: "Ikki bo'lakli grafda maksimal moslik", lesson: 'matching', group: 'flow', cx: 'O(n · m)',
    needs: {}, preset: P.matching,
    pseudo: [
      'try(v):                             # v — chap tomondagi uch',
      '    for to in adj[v]:',
      '        if used[to]: continue;  used[to] = true',
      '        if mt[to] == -1 or try(mt[to]):',
      '            mt[to] = v;  return true',
      '    return false',
      'for v in chap:  used = {};  if try(v): ans += 1',
    ],
    check: (g) => first(needNodes(g), needUndirected(g), g.sides() ? null : "Graf ikki bo'lakli emas (toq sikl bor). Kuhn faqat ikki bo'lakli grafda ishlaydi."),
    run(g, opt) {
      const t = new Tracer(g, opt), L = t.L, adj = g.adj(), n = g.n;
      const side = g.sides();
      const left = [...Array(n).keys()].filter((v) => side[v] === 0);
      const mt = Array(n).fill(-1), mtE = Array(n).fill(-1);
      for (let v = 0; v < n; v++) t.node(v, side[v] ? 'sideB' : 'sideA');
      const mp = () => t.panel('m', 'Juftliklar', 'list', [...Array(n).keys()].filter((v) => side[v] === 1 && mt[v] >= 0).map((v) => `${L(mt[v])} – ${L(v)}`));
      mp();
      t.snap(6, `Chap tomon (ko'k): ${left.map(L).join(', ')}. Har biri uchun ko'paytiruvchi yo'l qidiramiz.`);
      let ans = 0;
      const repaint = () => { for (let e = 0; e < g.m; e++) t.edge(e, null); for (let v = 0; v < n; v++) if (mt[v] >= 0) t.edge(mtE[v], 'match'); };
      for (const v of left) {
        const used = Array(n).fill(false);
        t.node(v, 'cur');
        t.snap(6, `${L(v)} uchun juft qidiramiz.`);
        const tryK = (x, depth) => {
          for (const { to, e } of adj[x]) {
            if (used[to]) continue;
            used[to] = true;
            t.edge(e, 'active'); t.node(to, 'front');
            if (mt[to] === -1) { t.snap(3, `${L(to)} bo'sh — ${L(x)} bilan juftlash mumkin.`); mt[to] = x; mtE[to] = e; return true; }
            t.snap(3, `${L(to)} band (${L(mt[to])} bilan). ${L(mt[to])} uchun boshqa juft qidiramiz.`);
            t.node(mt[to], 'cur');
            if (depth < 50 && tryK(mt[to], depth + 1)) { mt[to] = x; mtE[to] = e; return true; }
            t.edge(e, mtE[to] === e ? 'match' : 'rej');
          }
          return false;
        };
        if (tryK(v, 0)) { ans++; repaint(); mp(); t.snap(4, `Ko'paytiruvchi yo'l topildi: juftliklar almashdi, moslik = ${ans}.`); }
        else { repaint(); t.snap(5, `${L(v)} uchun ko'paytiruvchi yo'l yo'q.`); }
        for (let u = 0; u < n; u++) t.node(u, side[u] ? 'sideB' : 'sideA');
      }
      t.snap(-1, `Maksimal moslik: ${ans}. König teoremasi: minimal uch qoplami ham ${ans} ga teng.`);
      return t.frames;
    },
  });

  /* ===== Daraxt diametri ===== */
  def('diameter', {
    name: 'Daraxt diametri', title: 'Ikki marta BFS', lesson: 'trees', group: 'tree', cx: 'O(n)',
    needs: { source: true }, preset: P.tree,
    pseudo: [
      'a = bfs(s) dan eng uzoq uch',
      'b = bfs(a) dan eng uzoq uch',
      'diametr = dist(a, b)',
    ],
    check: (g) => first(needNodes(g), needTree(g)),
    run(g, opt) {
      const t = new Tracer(g, opt), L = t.L, adj = g.adj(), n = g.n;
      const bfs = (s) => {
        const d = Array(n).fill(-1), pe = Array(n).fill(-1); d[s] = 0; const q = [s];
        while (q.length) { const v = q.shift(); for (const { to, e } of adj[v]) if (d[to] < 0) { d[to] = d[v] + 1; pe[to] = e; q.push(to); } }
        return [d, pe];
      };
      const s = opt.source;
      const [d1] = bfs(s);
      d1.forEach((x, v) => t.nlabel(v, x)); t.node(s, 'src');
      const a = d1.indexOf(Math.max(...d1));
      t.node(a, 'cur');
      t.snap(0, `${L(s)} dan BFS. Eng uzoq uch: ${L(a)} (masofa ${d1[a]}). Teorema: u albatta diametrning bir uchi.`);
      const [d2, pe2] = bfs(a);
      for (let v = 0; v < n; v++) { t.node(v, null); t.nlabel(v, d2[v]); }
      const b = d2.indexOf(Math.max(...d2));
      t.node(a, 'src'); t.node(b, 'cur');
      t.snap(1, `${L(a)} dan ikkinchi BFS. Eng uzoq uch: ${L(b)}.`);
      markPath(t, pe2, g, b);
      t.snap(2, `Diametr = ${d2[b]}: ${L(a)} va ${L(b)} orasidagi yo'l.`);
      return t.frames;
    },
  });

  /* ===== LCA (binary lifting) ===== */
  def('lca', {
    name: 'LCA', title: 'Binary lifting bilan eng yaqin umumiy ajdod', lesson: 'lca', group: 'tree', cx: 'O(n log n) + O(log n)',
    needs: { source: 'root', pair: true }, preset: P.tree, defaults: { u: 12, v: 8 },
    pseudo: [
      'up[0][v] = par[v];  up[j][v] = up[j-1][ up[j-1][v] ]',
      'lca(a, b):  if depth[a] < depth[b]: swap',
      '    a ni depth[a] − depth[b] qadam yuqoriga (bitlar bo\'yicha)',
      '    if a == b: return a',
      '    for j = LOG-1 .. 0:',
      '        if up[j][a] != up[j][b]:  a = up[j][a];  b = up[j][b]',
      '    return up[0][a]',
    ],
    check: (g, opt) => first(needNodes(g), needTree(g), opt.u == null || opt.v == null ? "So'rov uchun ikki uchni (u va v) tanlang." : null),
    run(g, opt) {
      const t = new Tracer(g, opt), L = t.L, adj = g.adj(), n = g.n, root = opt.source;
      const LOG = Math.max(1, Math.ceil(Math.log2(Math.max(2, n))));
      const depth = Array(n).fill(0), pe = Array(n).fill(-1), up = [Array(n).fill(root)];
      const seen = Array(n).fill(false); seen[root] = true; const q = [root];
      while (q.length) { const v = q.shift(); for (const { to, e } of adj[v]) if (!seen[to]) { seen[to] = true; up[0][to] = v; depth[to] = depth[v] + 1; pe[to] = e; q.push(to); } }
      for (let v = 0; v < n; v++) t.nlabel(v, 'd=' + depth[v]);
      const upPanel = (hl) => t.panel('up', 'up[j][v]', 'matrix', { cols: [...Array(n).keys()].map(L), rows: up.map((r, j) => [`2^${j}`].concat(r.map(L))) }, hl);
      upPanel(); t.node(root, 'src');
      t.snap(0, `Ildiz ${L(root)}. up[0] — otalar (ildizning otasi o'zi). Yorliqlar — chuqurlik.`);
      for (let j = 1; j < LOG; j++) { up.push(up[j - 1].map((p) => up[j - 1][p])); upPanel(); t.snap(0, `up[${j}][v] = up[${j - 1}][up[${j - 1}][v]] — 2^${j} = ${1 << j} qadam yuqoridagi ajdod.`); }
      let a = opt.u, b = opt.v;
      const climb = (x, steps) => { for (let i = 0; i < steps; i++) { if (pe[x] >= 0) t.edge(pe[x], 'path'); x = up[0][x]; } return x; };
      t.node(a, 'cur'); t.node(b, 'cur');
      t.snap(1, `So'rov: lca(${L(a)}, ${L(b)}).`);
      if (depth[a] < depth[b]) [a, b] = [b, a];
      const diff = depth[a] - depth[b];
      for (let j = 0; j < LOG; j++) if ((diff >> j) & 1) {
        const na = climb(a, 1 << j);
        t.node(a, 'seen'); a = na; t.node(a, 'cur'); upPanel([[j, a]]);
        t.snap(2, `Farq ${diff} ning ${j}-biti 1: a ni 2^${j} = ${1 << j} qadam yuqoriga, a = ${L(a)}.`);
      }
      if (a === b) { t.node(a, 'lca'); t.snap(3, `a = b = ${L(a)}: bu LCA.`); }
      else {
        for (let j = LOG - 1; j >= 0; j--) {
          if (up[j][a] !== up[j][b]) {
            const na = climb(a, 1 << j), nb = climb(b, 1 << j);
            t.node(a, 'seen'); t.node(b, 'seen'); a = na; b = nb; t.node(a, 'cur'); t.node(b, 'cur');
            t.snap(5, `up[${j}] lar farq qiladi: ikkalasi 2^${j} qadam sakraydi → ${L(a)}, ${L(b)}.`);
          } else t.snap(4, `up[${j}][${L(a)}] = up[${j}][${L(b)}] = ${L(up[j][a])} — bu umumiy ajdod, lekin eng pasti bo'lmasligi mumkin. Sakramaymiz.`);
        }
        climb(a, 1); climb(b, 1);
        a = up[0][a]; t.node(a, 'lca');
        t.snap(6, `LCA = up[0][...] = ${L(a)}.`);
      }
      t.snap(-1, `lca(${L(opt.u)}, ${L(opt.v)}) = ${L(a)}. Masofa = depth[u] + depth[v] − 2·depth[lca] = ${depth[opt.u] + depth[opt.v] - 2 * depth[a]}.`);
      return t.frames;
    },
  });

  /* ===== Euler tour (tekislash) ===== */
  def('eulertour', {
    name: 'Euler tour', title: 'Daraxtni massivga tekislash (tin/tout)', lesson: 'eulertour', group: 'tree', cx: 'O(n)',
    needs: { source: 'root' }, preset: P.tree,
    pseudo: [
      'dfs(v):',
      '    tin[v] = timer;  arr[timer] = v;  timer += 1',
      '    for to in children(v):  dfs(to)',
      '    tout[v] = timer − 1',
      'subtree(v) = arr[tin[v] .. tout[v]]  — uzluksiz oraliq',
    ],
    check: (g) => first(needNodes(g), needTree(g)),
    run(g, opt) {
      const t = new Tracer(g, opt), L = t.L, adj = g.adj(), n = g.n, root = opt.source;
      const tin = Array(n).fill(-1), tout = Array(n).fill(-1), arr = [];
      const ap = (hl) => t.panel('a', 'Tekislangan massiv arr[0..n-1]', 'list', arr.map((v, i) => `${i}:${L(v)}`), hl);
      const st = [[root, -1, 0]];
      tin[root] = 0; arr.push(root); t.node(root, 'cur'); t.nlabel(root, '[0,'); ap([0]);
      t.snap(1, `dfs(${L(root)}): tin = 0.`);
      while (st.length) {
        const f = st[st.length - 1], v = f[0];
        if (f[2] < adj[v].length) {
          const { to, e } = adj[v][f[2]++];
          if (to === f[1]) continue;
          tin[to] = arr.length; arr.push(to); t.edge(e, 'tree'); t.node(v, 'front'); t.node(to, 'cur'); t.nlabel(to, `[${tin[to]},`); ap([tin[to]]);
          st.push([to, v, 0]);
          t.snap(1, `dfs(${L(to)}): tin = ${tin[to]}, massivning ${tin[to]}-katagiga yozildi.`);
        } else {
          st.pop(); tout[v] = arr.length - 1; t.node(v, 'done'); t.nlabel(v, `[${tin[v]},${tout[v]}]`);
          if (st.length) t.node(st[st.length - 1][0], 'cur');
          const hl = []; for (let i = tin[v]; i <= tout[v]; i++) hl.push(i);
          ap(hl);
          t.snap(3, `${L(v)} tugadi: tout = ${tout[v]}. Uning qism daraxti = arr[${tin[v]}..${tout[v]}] (${tout[v] - tin[v] + 1} ta uch).`);
        }
      }
      ap();
      t.snap(-1, "Endi qism daraxt so'rovlari massivdagi oraliq so'rovlariga aylandi: Fenwick yoki segment daraxt bilan O(log n).");
      return t.frames;
    },
  });

  /* ===== HLD ===== */
  def('hld', {
    name: 'HLD', title: "Og'ir-yengil dekompozitsiya", lesson: 'hld', group: 'tree', cx: 'O(n) + O(log² n) so\'rov',
    needs: { source: 'root' }, preset: P.tree,
    pseudo: [
      'sz[v] = qism daraxt o\'lchami (pastdan yuqoriga)',
      "heavy[v] = eng katta sz li bola",
      'zanjirlar: og\'ir bola otasining zanjirini davom ettiradi',
      'pos[v]: og\'ir bolani birinchi ko\'radigan DFS tartibi',
      "u–v yo'li ≤ O(log n) ta zanjir bo'lagi",
    ],
    check: (g) => first(needNodes(g), needTree(g)),
    run(g, opt) {
      const t = new Tracer(g, opt), L = t.L, adj = g.adj(), n = g.n, root = opt.source;
      const par = Array(n).fill(-1), pe = Array(n).fill(-1), order = [root], sz = Array(n).fill(1), heavy = Array(n).fill(-1);
      const seen = Array(n).fill(false); seen[root] = true;
      for (let i = 0; i < order.length; i++) { const v = order[i]; for (const { to, e } of adj[v]) if (!seen[to]) { seen[to] = true; par[to] = v; pe[to] = e; order.push(to); } }
      for (let i = n - 1; i > 0; i--) { const v = order[i]; sz[par[v]] += sz[v]; }
      for (let v = 0; v < n; v++) t.nlabel(v, 'sz=' + sz[v]);
      t.node(root, 'src');
      t.snap(0, "Har uch qism daraxtining o'lchami (sz) hisoblandi.");
      for (let i = 1; i < n; i++) { const v = order[i], p = par[v]; if (heavy[p] < 0 || sz[v] > sz[heavy[p]]) heavy[p] = v; }
      for (let v = 0; v < n; v++) if (heavy[v] >= 0) t.edge(pe[heavy[v]], 'heavy');
      t.snap(1, "Qalin qirralar — og'ir: otadan eng katta qism daraxtli bolaga. Yengil qirradan o'tganda qism daraxt kamida 2 marta kichrayadi.");
      const head = Array(n).fill(-1), pos = Array(n).fill(-1);
      let cur = 0, chain = 0;
      const chains = [];
      const st = [root]; head[root] = root;
      while (st.length) {
        const v = st.pop();
        pos[v] = cur++;
        if (head[v] === v) { chain++; chains.push([]); }
        chains[chains.length - 1].push(v);
        t.node(v, 'g' + (chain % 8)); t.nlabel(v, 'pos=' + pos[v]);
        for (const { to } of adj[v]) if (to !== par[v] && to !== heavy[v]) { head[to] = to; st.push(to); }
        if (heavy[v] >= 0) { head[heavy[v]] = head[v]; st.push(heavy[v]); }
        t.panel('c', 'Zanjirlar (pos tartibida)', 'list', chains.map((c) => c.map(L).join(' – ')));
        t.snap(3, head[v] === v ? `${L(v)} yangi zanjir boshlaydi (head = ${L(v)}), pos = ${pos[v]}.` : `${L(v)} otasining zanjirini davom ettiradi, pos = ${pos[v]}.`);
      }
      t.snap(-1, `${chains.length} ta zanjir. Har zanjir pos bo'yicha uzluksiz oraliq — segment daraxt shu tartibda quriladi.`);
      return t.frames;
    },
  });

  /* ===== Centroid dekompozitsiya ===== */
  def('centroid', {
    name: 'Centroid', title: 'Centroid dekompozitsiya', lesson: 'centroid', group: 'tree', cx: 'O(n log n)',
    needs: {}, preset: P.tree,
    pseudo: [
      'decompose(komponent, daraja):',
      '    sz ni hisoblash',
      '    c = barcha bolalari ≤ size/2 bo\'lgan uch (centroid)',
      '    c ni olib tashlash;  level[c] = daraja',
      '    har qolgan bo\'lak uchun decompose(bo\'lak, daraja + 1)',
    ],
    check: (g) => first(needNodes(g), needTree(g)),
    run(g, opt) {
      const t = new Tracer(g, opt), L = t.L, adj = g.adj(), n = g.n;
      const removed = Array(n).fill(false), level = Array(n).fill(-1);
      const work = [[0, 0]];
      const lp = () => t.panel('l', 'Centroid daraxti darajalari', 'table', vtable(t, n, [['level', level.map((x) => (x < 0 ? '-' : x))]]));
      lp();
      while (work.length) {
        const [s, lv] = work.shift();
        const comp = [s], par = { [s]: -1 };
        for (let i = 0; i < comp.length; i++) { const v = comp[i]; for (const { to } of adj[v]) if (!removed[to] && !(to in par)) { par[to] = v; comp.push(to); } }
        const sz = {};
        for (let i = comp.length - 1; i >= 0; i--) { const v = comp[i]; sz[v] = 1; for (const { to } of adj[v]) if (!removed[to] && par[to] === v) sz[v] += sz[to]; }
        comp.forEach((v) => { t.nlabel(v, 'sz=' + sz[v]); t.node(v, 'seen'); });
        let c = s;
        t.node(c, 'cur');
        t.snap(1, `${comp.length} ta uchli bo'lak (daraja ${lv}). ${L(s)} dan boshlab sz larni hisobladik.`);
        while (true) {
          let nx = -1;
          for (const { to } of adj[c]) if (!removed[to] && par[to] === c && sz[to] * 2 > comp.length) nx = to;
          if (nx < 0) break;
          t.node(c, 'seen'); c = nx; t.node(c, 'cur');
          t.snap(2, `sz[${L(c)}] = ${sz[c]} > ${comp.length}/2 — shu bolaga tushamiz.`);
        }
        removed[c] = true; level[c] = lv; lp();
        comp.forEach((v) => { t.nlabel(v, level[v] >= 0 ? 'L' + level[v] : null); if (!removed[v]) t.node(v, null); });
        t.node(c, 'g' + ((lv + 1) % 8));
        for (const { e } of adj[c]) t.edge(e, 'used');
        t.snap(3, `${L(c)} — centroid (daraja ${lv}). Uni olib tashlasak, har bo'lak ≤ ${Math.floor(comp.length / 2)} ta uch.`);
        for (const { to } of adj[c]) if (!removed[to]) work.push([to, lv + 1]);
      }
      t.snap(-1, `Centroid daraxtining chuqurligi ${Math.max(...level) + 1} ≤ log₂n + 1. Har uch O(log n) ta centroid bo'lakida qatnashadi.`);
      return t.frames;
    },
  });

  /* ===== Funksional graf ===== */
  def('functional', {
    name: 'Funksional graf', title: 'Sikllar va ularga osilgan daraxtlar', lesson: 'functional', group: 'conn', cx: 'O(n)',
    needs: {}, preset: P.functional,
    pseudo: [
      'for s: if state[s] == 0:',
      '    v = s;  path = []',
      '    while state[v] == 0:  state[v] = 1;  path.append(v);  v = next[v]',
      '    if state[v] == 1:  path ichidagi v dan keyingi qism — yangi sikl',
      '    qolgan uchlar: ans[u] = ans[next[u]] + 1  (teskari tartibda)',
      '    path dagi hamma: state = 2',
    ],
    check: (g) => first(needNodes(g), needDirected(g), g.degrees().outdeg.some((d) => d !== 1) ? "Funksional grafda har uchdan aynan bitta qirra chiqadi. Namunani yuklang." : null),
    run(g, opt) {
      const t = new Tracer(g, opt), L = t.L, n = g.n;
      const nxt = Array(n), ne = Array(n);
      g.edges.forEach((e, i) => { nxt[e.u] = e.v; ne[e.u] = i; });
      const state = Array(n).fill(0), ans = Array(n).fill(0);
      let k = 0;
      for (let s = 0; s < n; s++) {
        if (state[s]) continue;
        const path = []; let v = s;
        while (state[v] === 0) { state[v] = 1; path.push(v); t.node(v, 'front'); t.edge(ne[v], 'active'); v = nxt[v]; }
        t.panel('p', "Joriy yo'l", 'list', path.map(L));
        t.snap(2, `${L(s)} dan yurdik: ${path.map(L).join(' → ')} → ${L(v)}.`);
        let stop = path.length;
        if (state[v] === 1) {
          k++; const i0 = path.indexOf(v), len = path.length - i0;
          for (let i = i0; i < path.length; i++) { ans[path[i]] = len; t.node(path[i], 'g' + (k % 8)); t.edge(ne[path[i]], 'path'); t.nlabel(path[i], 'C' + len); }
          stop = i0;
          t.snap(3, `${L(v)} joriy yo'lda — yangi sikl topildi, uzunligi ${len}.`);
        } else t.snap(3, `${L(v)} avval qayta ishlangan — yangi sikl yo'q.`);
        for (let i = stop - 1; i >= 0; i--) { const u = path[i]; ans[u] = ans[nxt[u]] + 1; t.node(u, 'done'); t.edge(ne[u], 'tree'); t.nlabel(u, ans[u]); }
        if (stop) t.snap(4, `Siklga osilgan uchlar: ans[u] = ans[next[u]] + 1 (siklgacha qadam + sikl uzunligi).`);
        path.forEach((u) => (state[u] = 2));
      }
      t.snap(-1, `Sikllar soni: ${k}. Har komponentda aynan bitta sikl bor. Yorliq — u dan boshlab takrorlanguncha ko'riladigan uchlar soni.`);
      return t.frames;
    },
  });

  GA.ALGO_GROUPS = [
    ['trav', 'Aylanib chiqish'],
    ['sp', "Eng qisqa yo'llar"],
    ['tree', 'Daraxtlar va MST'],
    ['conn', "Bog'lanish"],
    ['flow', 'Oqim va moslik'],
  ];
})();
