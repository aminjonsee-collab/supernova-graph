// node tests/algos.test.js — algoritmlarni tasodifiy graflarda tekshirish
const path = require('path');
require(path.join(__dirname, '../../assets/js/graph.js'));
require(path.join(__dirname, '../../assets/js/algos.js'));
const GA = globalThis.GA;
const assert = require('assert');

let seed = 12345;
const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));

function randGraph(n, m, directed, wlo = 1, whi = 1) {
  const g = new GA.Graph(directed, whi !== 1 || wlo !== 1);
  for (let i = 0; i < n; i++) g.addNode(ri(0, 900), ri(0, 600));
  let guard = 0;
  while (g.m < m && guard++ < 1000) { const a = ri(0, n - 1), b = ri(0, n - 1); if (a !== b && g.findEdge(a, b) < 0) g.addEdge(a, b, ri(wlo, whi)); }
  return g;
}
function randTree(n) {
  const g = new GA.Graph(false, false);
  for (let i = 0; i < n; i++) g.addNode(0, 0);
  for (let i = 1; i < n; i++) g.addEdge(ri(0, i - 1), i);
  return g;
}
function lastFrame(id, g, opt) {
  const A = GA.ALGOS[id];
  const err = A.check(g, opt);
  if (err) return { err };
  const fr = A.run(g, Object.assign({ label: (v) => String(v + 1) }, opt));
  for (const f of fr) assert(typeof f.msg === 'string' && f.msg.length > 0, id + ' empty msg');
  return { f: fr[fr.length - 1], frames: fr };
}
function dijkstraRef(g, s) {
  const n = g.n, d = Array(n).fill(Infinity), used = Array(n).fill(false), adj = g.adj();
  d[s] = 0;
  for (let it = 0; it < n; it++) {
    let v = -1;
    for (let i = 0; i < n; i++) if (!used[i] && (v < 0 || d[i] < d[v])) v = i;
    if (d[v] === Infinity) break;
    used[v] = true;
    for (const { to, w } of adj[v]) d[to] = Math.min(d[to], d[v] + w);
  }
  return d;
}
function reach(g) {
  const n = g.n, R = [...Array(n)].map((_, i) => [...Array(n)].map((__, j) => i === j));
  for (const e of g.edges) { R[e.u][e.v] = true; if (!g.directed) R[e.v][e.u] = true; }
  for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (R[i][k] && R[k][j]) R[i][j] = true;
  return R;
}
const counts = {};
const ok = (id) => (counts[id] = (counts[id] || 0) + 1);

// presets run without errors
for (const id in GA.ALGOS) {
  const A = GA.ALGOS[id];
  const g = A.preset();
  const opt = Object.assign({ source: 0, target: g.n - 1 }, A.defaults || {});
  const r = lastFrame(id, g, opt);
  assert(!r.err, id + ' preset error: ' + r.err);
  assert(r.frames.length > 2, id + ' too few frames');
  console.log(id.padEnd(11), 'preset frames', String(r.frames.length).padStart(4), '|', r.f.msg.slice(0, 90));
}

for (let iter = 0; iter < 300; iter++) {
  const n = ri(1, 9);
  // BFS
  {
    const g = randGraph(n, ri(0, 14), rnd() < 0.5);
    const s = ri(0, n - 1);
    const { f } = lastFrame('bfs', g, { source: s });
    const d = dijkstraRef(g, s);
    for (let v = 0; v < n; v++) assert.strictEqual(d[v] === Infinity ? undefined : String(d[v]), f.nl[v], 'bfs');
    ok('bfs');
  }
  // Dijkstra / 0-1 BFS
  {
    const g = randGraph(n, ri(0, 14), rnd() < 0.5, 0, 9);
    const s = ri(0, n - 1);
    const d = dijkstraRef(g, s);
    const { f } = lastFrame('dijkstra', g, { source: s });
    for (let v = 0; v < n; v++) assert.strictEqual(d[v] === Infinity ? undefined : String(d[v]), f.nl[v], 'dijkstra');
    ok('dijkstra');
    const g2 = randGraph(n, ri(0, 14), rnd() < 0.5, 0, 1);
    const d2 = dijkstraRef(g2, s);
    const r2 = lastFrame('bfs01', g2, { source: s });
    for (let v = 0; v < n; v++) assert.strictEqual(d2[v] === Infinity ? undefined : String(d2[v]), r2.f.nl[v], 'bfs01');
    ok('bfs01');
  }
  // Bellman-Ford (directed, negatives)
  {
    const g = randGraph(n, ri(0, 12), true, -3, 9);
    const s = ri(0, n - 1);
    const { f } = lastFrame('bellman', g, { source: s });
    // reference: BF from s
    const d = Array(n).fill(Infinity); d[s] = 0;
    for (let i = 0; i < n - 1; i++) for (const e of g.edges) if (d[e.u] + e.w < d[e.v]) d[e.v] = d[e.u] + e.w;
    const neg = g.edges.some((e) => d[e.u] !== Infinity && d[e.u] + e.w < d[e.v]);
    assert.strictEqual(neg, /manfiy sikl mavjud/.test(f.msg), 'bellman neg');
    if (neg) {
      const badE = Object.keys(f.es).filter((e) => f.es[e] === 'bad').map(Number);
      assert(badE.length >= 2 && badE.reduce((s2, e) => s2 + g.edges[e].w, 0) < 0, 'bellman cycle weight');
    } else for (let v = 0; v < n; v++) assert.strictEqual(d[v] === Infinity ? undefined : String(d[v]), f.nl[v], 'bellman dist');
    ok('bellman');
  }
  // Floyd
  {
    const g = randGraph(n, ri(0, 14), true, 1, 9);
    const { f } = lastFrame('floyd', g, {});
    const M = f.panels.find((p) => p.id === 'm').data.rows;
    for (let s = 0; s < n; s++) { const d = dijkstraRef(g, s); for (let v = 0; v < n; v++) assert.strictEqual(M[s][v + 1], d[v] === Infinity ? '∞' : String(d[v]), 'floyd'); }
    ok('floyd');
  }
  // MST
  {
    const g = randGraph(n, ri(0, 14), false, 1, 20);
    const par = [...Array(n).keys()]; const find = (x) => (par[x] === x ? x : (par[x] = find(par[x])));
    let tot = 0, cnt = 0;
    [...g.edges].sort((a, b) => a.w - b.w).forEach((e) => { const a = find(e.u), b = find(e.v); if (a !== b) { par[a] = b; tot += e.w; cnt++; } });
    const k = lastFrame('kruskal', g, {}).f;
    assert(k.msg.includes(String(tot)), 'kruskal ' + k.msg + ' ' + tot);
    if (cnt === n - 1) { const p = lastFrame('prim', g, { source: ri(0, n - 1) }).f; assert(p.msg.includes('vazni ' + tot), 'prim ' + p.msg + ' ' + tot); ok('prim'); }
    ok('kruskal');
  }
  // topo, components, bipartite, dfs (cycle detection)
  {
    const g = randGraph(n, ri(0, 12), true);
    const R = reach(g);
    const cyclic = g.edges.some((e) => R[e.v][e.u]);
    const t = lastFrame('topo', g, {}).f;
    assert.strictEqual(cyclic, /mavjud emas/.test(t.msg), 'topo cyc');
    const dfs = lastFrame('dfs', g, { source: 0 }).f;
    assert.strictEqual(cyclic, /graf siklik/.test(dfs.msg), 'dfs cyc');
    ok('topo'); ok('dfs');
    const u = randGraph(n, ri(0, 10), false);
    const comps = (() => { const R2 = reach(u); const seen = new Set(); let c = 0; for (let i = 0; i < n; i++) if (!seen.has(i)) { c++; for (let j = 0; j < n; j++) if (R2[i][j]) seen.add(j); } return c; })();
    assert(lastFrame('components', u, {}).f.msg.startsWith('Komponentlar soni: ' + comps + '.'), 'components');
    const bip = !!u.sides();
    assert.strictEqual(bip, /ikki bo'lakli\./.test(lastFrame('bipartite', u, {}).f.msg), 'bipartite');
    ok('components'); ok('bipartite');
  }
  // SCC
  {
    const g = randGraph(n, ri(0, 14), true);
    const R = reach(g);
    const groups = new Set();
    for (let i = 0; i < n; i++) groups.add([...Array(n).keys()].filter((j) => R[i][j] && R[j][i]).join(','));
    for (const id of ['tarjan', 'kosaraju']) {
      const f = lastFrame(id, g, { source: ri(0, n - 1) }).f;
      assert(f.msg.includes('soni: ' + groups.size + '.'), id + ' ' + f.msg + ' ' + groups.size);
      if (groups.size <= 7) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) assert.strictEqual(f.ns[i] === f.ns[j], R[i][j] && R[j][i], id + ' partition');
      ok(id);
    }
  }
  // bridges
  {
    const g = randGraph(n, ri(0, 12), false);
    const f = lastFrame('bridges', g, { source: ri(0, n - 1) }).f;
    const base = (() => { const R = reach(g); return R; })();
    g.edges.forEach((e, i) => {
      const h = g.clone(); h.removeEdge(i);
      const isBridge = !reach(h)[e.u][e.v];
      assert.strictEqual(isBridge, f.es[i] === 'bridge', 'bridge ' + i);
    });
    for (let v = 0; v < n; v++) {
      const h = g.clone(); h.removeNode(v);
      const before = (() => { let c = 0; const seen = new Set(); for (let i = 0; i < n; i++) if (i !== v && !seen.has(i)) { c++; for (let j = 0; j < n; j++) if (base[i][j]) seen.add(j); } return c; })();
      const Rh = reach(h); let after = 0; const seen = new Set();
      for (let i = 0; i < n - 1; i++) if (!seen.has(i)) { after++; for (let j = 0; j < n - 1; j++) if (Rh[i][j]) seen.add(j); }
      // before counted components of g without v using reach in g (may overcount connectivity via v); compute properly
      const compsWithV = (() => { let c = 0; const s2 = new Set(); for (let i = 0; i < n; i++) if (!s2.has(i)) { c++; for (let j = 0; j < n; j++) if (base[i][j]) s2.add(j); } return c; })();
      const isolated = !g.edges.some((e) => e.u === v || e.v === v);
      const expectedCut = after > compsWithV - (isolated ? 1 : 0);
      void before;
      assert.strictEqual(expectedCut, f.ns[v] === 'cut', 'cut ' + v);
    }
    ok('bridges');
  }
  // max flow
  {
    const g = randGraph(Math.max(2, n), ri(1, 14), true, 1, 9);
    const s = 0, t = g.n - 1;
    const f = lastFrame('maxflow', g, { source: s, target: t }).f;
    // reference: simple augmenting DFS on capacity matrix
    const N = g.n, C = [...Array(N)].map(() => Array(N).fill(0));
    for (const e of g.edges) C[e.u][e.v] += e.w;
    let flow = 0;
    while (true) {
      const prev = Array(N).fill(-1); prev[s] = s; const q = [s];
      while (q.length) { const v = q.shift(); for (let to = 0; to < N; to++) if (prev[to] < 0 && C[v][to] > 0) { prev[to] = v; q.push(to); } }
      if (prev[t] < 0) break;
      let b = Infinity; for (let v = t; v !== s; v = prev[v]) b = Math.min(b, C[prev[v]][v]);
      for (let v = t; v !== s; v = prev[v]) { C[prev[v]][v] -= b; C[v][prev[v]] += b; }
      flow += b;
    }
    assert(f.msg.startsWith('Maksimal oqim = ' + flow + '.'), 'flow ' + f.msg + ' ' + flow);
    const m = f.msg.match(/sig'imi (\d+)/); assert.strictEqual(+m[1], flow, 'cut cap');
    ok('maxflow');
  }
  // Kuhn
  {
    const a = ri(1, 5), b = ri(1, 5);
    const g = new GA.Graph(false, false);
    for (let i = 0; i < a + b; i++) g.addNode(0, 0);
    for (let k = ri(0, 12); k > 0; k--) g.addEdge(ri(0, a - 1), ri(a, a + b - 1));
    const side = g.sides();
    const L = [...Array(a + b).keys()].filter((v) => side[v] === 0);
    // brute: max matching via bitmask DP over edges
    let best = 0;
    const E = g.edges;
    const rec = (i, used, c) => { if (i === E.length) { best = Math.max(best, c); return; } rec(i + 1, used, c); const e = E[i]; if (!(used & (1 << e.u)) && !(used & (1 << e.v))) rec(i + 1, used | (1 << e.u) | (1 << e.v), c + 1); };
    if (E.length <= 14) {
      rec(0, 0, 0);
      const f = lastFrame('kuhn', g, {}).f;
      assert(f.msg.startsWith('Maksimal moslik: ' + best + '.'), 'kuhn ' + f.msg + ' ' + best);
      assert.strictEqual(Object.values(f.es).filter((x) => x === 'match').length, best, 'kuhn edges');
      void L;
      ok('kuhn');
    }
  }
  // trees: diameter, lca, centroid, hld, eulertour
  {
    const nn = ri(1, 14);
    const g = randTree(nn);
    const R = [...Array(nn)].map((_, s) => { const d = Array(nn).fill(-1); d[s] = 0; const q = [s]; const adj = g.adj(); while (q.length) { const v = q.shift(); for (const { to } of adj[v]) if (d[to] < 0) { d[to] = d[v] + 1; q.push(to); } } return d; });
    const diam = Math.max(...R.flat());
    assert(lastFrame('diameter', g, { source: ri(0, nn - 1) }).f.msg.startsWith('Diametr = ' + diam + ':'), 'diameter');
    ok('diameter');
    const root = ri(0, nn - 1), u = ri(0, nn - 1), v = ri(0, nn - 1);
    const f = lastFrame('lca', g, { source: root, u, v }).f;
    // reference lca: node on u-v path closest to root
    let best = -1;
    for (let x = 0; x < nn; x++) if (R[u][x] + R[x][v] === R[u][v] && (best < 0 || R[root][x] < R[root][best])) best = x;
    assert(f.msg.includes(`= ${best + 1}. Masofa`) && f.msg.endsWith(`= ${R[u][v]}.`), 'lca ' + f.msg + ' exp ' + (best + 1));
    ok('lca');
    const c = lastFrame('centroid', g, {}).f;
    assert(Object.values(c.nl).filter((x) => x === 'L0').length === 1, 'centroid L0');
    const lv = c.panels[0].data.rows[0].slice(1);
    assert(lv.every((x) => x !== '-'), 'centroid all leveled');
    assert(Math.max(...lv.map(Number)) + 1 <= Math.floor(Math.log2(nn)) + 1, 'centroid depth');
    ok('centroid');
    const h = lastFrame('hld', g, { source: root }).f;
    assert(Object.values(h.nl).every((x) => /^pos=\d+$/.test(x)), 'hld pos');
    ok('hld');
    const et = lastFrame('eulertour', g, { source: root }).f;
    for (let x = 0; x < nn; x++) {
      const m = et.nl[x].match(/\[(\d+),(\d+)\]/); const sz = +m[2] - +m[1] + 1;
      const cnt = [...Array(nn).keys()].filter((y) => R[root][y] === R[root][x] + R[x][y]).length;
      assert.strictEqual(sz, cnt, 'eulertour size');
    }
    ok('eulertour');
  }
  // Euler path
  {
    const g = randGraph(ri(2, 6), ri(1, 8), rnd() < 0.5);
    const r = lastFrame('euler', g, {});
    if (r.err) continue;
    const f = r.f;
    // brute existence
    const m = g.m; const used = Array(m).fill(false);
    const go = (v, k) => { if (k === m) return true; for (let i = 0; i < m; i++) { if (used[i]) continue; const e = g.edges[i]; let to = -1; if (e.u === v) to = e.v; else if (!g.directed && e.v === v) to = e.u; if (to < 0) continue; used[i] = true; if (go(to, k + 1)) return true; used[i] = false; } return false; };
    let exists = false;
    for (let s = 0; s < g.n && !exists; s++) exists = go(s, 0);
    assert.strictEqual(exists, f.msg.startsWith("Euler yo'li:"), 'euler ' + f.msg);
    if (exists) {
      const seq = f.msg.slice(13).split('. ')[0].split(' → ').map((x) => +x - 1);
      assert.strictEqual(seq.length, m + 1);
      const rem = g.edges.map(() => true);
      for (let i = 0; i < m; i++) {
        const a = seq[i], b = seq[i + 1];
        const k = g.edges.findIndex((e, j) => rem[j] && ((e.u === a && e.v === b) || (!g.directed && e.u === b && e.v === a)));
        assert(k >= 0, 'euler step'); rem[k] = false;
      }
    }
    ok('euler');
  }
  // functional
  {
    const g = GA.Gen.functional(ri(2, 10), ri(1, 1000));
    const f = lastFrame('functional', g, {}).f;
    const nxt = []; g.edges.forEach((e) => (nxt[e.u] = e.v));
    for (let v = 0; v < g.n; v++) {
      const seen = new Set(); let x = v; while (!seen.has(x)) { seen.add(x); x = nxt[x]; }
      const lab = f.nl[v];
      const val = lab.startsWith('C') ? +lab.slice(1) : +lab;
      assert.strictEqual(val, seen.size, 'functional');
    }
    ok('functional');
  }
}
console.log('random checks:', JSON.stringify(counts));
// text parse/format roundtrip
const g = GA.parseGraph('4 3\n1 2 5\n2 3 7\n3 4 1', { oneIndexed: true, directed: false });
assert.strictEqual(GA.formatGraph(g, 'edges', true), '4 3\n1 2 5\n2 3 7\n3 4 1');
const g2 = GA.decodeGraph(GA.encodeGraph(g));
assert.strictEqual(GA.formatGraph(g2, 'edges', true), '4 3\n1 2 5\n2 3 7\n3 4 1');
console.log(GA.formatGraph(g, 'matrix', true));
console.log('ALL OK');
