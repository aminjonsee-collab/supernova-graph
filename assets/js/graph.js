/* Graf modeli, generatorlar, joylashtirish (layout), import/eksport */
(function () {
  'use strict';
  const GA = (globalThis.GA = globalThis.GA || {});

  const W = 1000, H = 620;
  GA.CANVAS = { W, H };

  function rng(seed) {
    let a = seed >>> 0 || 1;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  GA.rng = rng;
  const ri = (r, lo, hi) => lo + Math.floor(r() * (hi - lo + 1));

  class Graph {
    constructor(directed = false, weighted = false) {
      this.directed = directed;
      this.weighted = weighted;
      this.nodes = [];
      this.edges = [];
    }
    get n() { return this.nodes.length; }
    get m() { return this.edges.length; }

    addNode(x, y) {
      this.nodes.push({ x: x == null ? W / 2 : x, y: y == null ? H / 2 : y });
      return this.nodes.length - 1;
    }

    findEdge(u, v) {
      for (let i = 0; i < this.edges.length; i++) {
        const e = this.edges[i];
        if (e.u === u && e.v === v) return i;
        if (!this.directed && e.u === v && e.v === u) return i;
      }
      return -1;
    }

    addEdge(u, v, w = 1) {
      if (u === v || u < 0 || v < 0 || u >= this.n || v >= this.n) return -1;
      const ex = this.findEdge(u, v);
      if (ex !== -1) { this.edges[ex].w = w; return ex; }
      this.edges.push({ u, v, w });
      return this.edges.length - 1;
    }

    removeEdge(i) { this.edges.splice(i, 1); }

    removeNode(id) {
      this.nodes.splice(id, 1);
      this.edges = this.edges
        .filter((e) => e.u !== id && e.v !== id)
        .map((e) => ({ u: e.u > id ? e.u - 1 : e.u, v: e.v > id ? e.v - 1 : e.v, w: e.w }));
    }

    /* har uch uchun {to, w, e} ro'yxati; qo'shnilar raqam bo'yicha o'sish tartibida */
    adj() {
      const a = this.nodes.map(() => []);
      this.edges.forEach((e, i) => {
        a[e.u].push({ to: e.v, w: e.w, e: i });
        if (!this.directed) a[e.v].push({ to: e.u, w: e.w, e: i });
      });
      a.forEach((l) => l.sort((x, y) => x.to - y.to || x.e - y.e));
      return a;
    }

    radj() {
      const a = this.nodes.map(() => []);
      this.edges.forEach((e, i) => a[e.v].push({ to: e.u, w: e.w, e: i }));
      a.forEach((l) => l.sort((x, y) => x.to - y.to || x.e - y.e));
      return a;
    }

    degrees() {
      const indeg = new Array(this.n).fill(0), outdeg = new Array(this.n).fill(0);
      for (const e of this.edges) { outdeg[e.u]++; indeg[e.v]++; }
      return { indeg, outdeg };
    }

    clone() {
      const g = new Graph(this.directed, this.weighted);
      g.nodes = this.nodes.map((p) => ({ x: p.x, y: p.y }));
      g.edges = this.edges.map((e) => ({ u: e.u, v: e.v, w: e.w }));
      return g;
    }

    toJSON() {
      return {
        d: this.directed ? 1 : 0,
        w: this.weighted ? 1 : 0,
        n: this.nodes.map((p) => [Math.round(p.x), Math.round(p.y)]),
        e: this.edges.map((e) => [e.u, e.v, e.w]),
      };
    }

    static fromJSON(o) {
      const g = new Graph(!!o.d, !!o.w);
      g.nodes = (o.n || []).map((p) => ({ x: +p[0], y: +p[1] }));
      for (const e of o.e || []) g.edges.push({ u: e[0] | 0, v: e[1] | 0, w: e[2] == null ? 1 : +e[2] });
      return g;
    }

    isConnectedUndirected() {
      if (this.n === 0) return true;
      const a = this.nodes.map(() => []);
      for (const e of this.edges) { a[e.u].push(e.v); a[e.v].push(e.u); }
      const seen = new Array(this.n).fill(false);
      const st = [0];
      seen[0] = true;
      let cnt = 1;
      while (st.length) {
        const v = st.pop();
        for (const to of a[v]) if (!seen[to]) { seen[to] = true; cnt++; st.push(to); }
      }
      return cnt === this.n;
    }

    isTree() {
      return !this.directed && this.n > 0 && this.m === this.n - 1 && this.isConnectedUndirected();
    }

    /* ikki bo'lakli bo'lsa tomonlar (0/1), aks holda null */
    sides() {
      const a = this.nodes.map(() => []);
      for (const e of this.edges) { a[e.u].push(e.v); a[e.v].push(e.u); }
      const side = new Array(this.n).fill(-1);
      for (let s = 0; s < this.n; s++) {
        if (side[s] !== -1) continue;
        side[s] = 0;
        const q = [s];
        while (q.length) {
          const v = q.shift();
          for (const to of a[v]) {
            if (side[to] === -1) { side[to] = 1 - side[v]; q.push(to); }
            else if (side[to] === side[v]) return null;
          }
        }
      }
      return side;
    }
  }
  GA.Graph = Graph;

  /* ---------------- joylashtirish ---------------- */
  const Layout = {
    circle(g) {
      const n = g.n, cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.38;
      g.nodes.forEach((p, i) => {
        const a = -Math.PI / 2 + (2 * Math.PI * i) / Math.max(1, n);
        p.x = cx + R * Math.cos(a);
        p.y = cy + R * Math.sin(a);
      });
      return g;
    },

    force(g, seed = 7, iters = 400) {
      const n = g.n;
      if (n === 0) return g;
      const r = rng(seed);
      const P = g.nodes;
      if (P.every((p) => Math.abs(p.x - W / 2) < 1 && Math.abs(p.y - H / 2) < 1) || P.some((p) => isNaN(p.x))) {
        P.forEach((p) => { p.x = W * (0.2 + 0.6 * r()); p.y = H * (0.2 + 0.6 * r()); });
      }
      const area = W * H * 0.55, k = Math.sqrt(area / n);
      let temp = W / 8;
      for (let it = 0; it < iters; it++) {
        const dx = new Array(n).fill(0), dy = new Array(n).fill(0);
        for (let i = 0; i < n; i++)
          for (let j = i + 1; j < n; j++) {
            let ex = P[i].x - P[j].x, ey = P[i].y - P[j].y;
            let d = Math.hypot(ex, ey);
            if (d < 0.01) { ex = r() - 0.5; ey = r() - 0.5; d = 0.5; }
            const f = (k * k) / d;
            dx[i] += (ex / d) * f; dy[i] += (ey / d) * f;
            dx[j] -= (ex / d) * f; dy[j] -= (ey / d) * f;
          }
        for (const e of g.edges) {
          const ex = P[e.u].x - P[e.v].x, ey = P[e.u].y - P[e.v].y;
          const d = Math.max(0.01, Math.hypot(ex, ey));
          const f = (d * d) / k;
          dx[e.u] -= (ex / d) * f; dy[e.u] -= (ey / d) * f;
          dx[e.v] += (ex / d) * f; dy[e.v] += (ey / d) * f;
        }
        for (let i = 0; i < n; i++) {
          dx[i] += (W / 2 - P[i].x) * 0.01 * k / 10;
          dy[i] += (H / 2 - P[i].y) * 0.01 * k / 10;
          const d = Math.max(0.01, Math.hypot(dx[i], dy[i]));
          P[i].x += (dx[i] / d) * Math.min(d, temp);
          P[i].y += (dy[i] / d) * Math.min(d, temp);
        }
        temp = Math.max(1.5, temp * 0.985);
      }
      return Layout.fit(g);
    },

    fit(g, pad = 60) {
      if (!g.n) return g;
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const p of g.nodes) { x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y); }
      const sw = Math.max(1, x1 - x0), sh = Math.max(1, y1 - y0);
      const s = Math.min((W - 2 * pad) / sw, (H - 2 * pad) / sh, 2.2);
      const ox = (W - sw * s) / 2, oy = (H - sh * s) / 2;
      for (const p of g.nodes) {
        p.x = g.n === 1 ? W / 2 : ox + (p.x - x0) * s;
        p.y = g.n === 1 ? H / 2 : oy + (p.y - y0) * s;
      }
      return g;
    },

    /* daraxt: ildizdan pastga, barglar teng oraliqda */
    tree(g, root = 0) {
      const n = g.n;
      if (!n) return g;
      const a = g.nodes.map(() => []);
      for (const e of g.edges) { a[e.u].push(e.v); if (!g.directed) a[e.v].push(e.u); }
      a.forEach((l) => l.sort((x, y) => x - y));
      const par = new Array(n).fill(-2), depth = new Array(n).fill(0), kids = g.nodes.map(() => []);
      const roots = [root].concat([...Array(n).keys()].filter((v) => v !== root));
      let leafX = 0;
      const xs = new Array(n).fill(0);
      for (const r0 of roots) {
        if (par[r0] !== -2) continue;
        par[r0] = -1;
        const order = [r0];
        for (let i = 0; i < order.length; i++) {
          const v = order[i];
          for (const to of a[v]) if (par[to] === -2) { par[to] = v; depth[to] = depth[v] + 1; kids[v].push(to); order.push(to); }
        }
        const stack = [[r0, 0]];
        // iterativ post-order
        const post = [];
        while (stack.length) {
          const [v, i] = stack.pop();
          if (i < kids[v].length) { stack.push([v, i + 1]); stack.push([kids[v][i], 0]); }
          else post.push(v);
        }
        for (const v of post) {
          if (!kids[v].length) xs[v] = leafX++;
          else xs[v] = (xs[kids[v][0]] + xs[kids[v][kids[v].length - 1]]) / 2;
        }
        leafX += 0.6;
      }
      g.nodes.forEach((p, i) => { p.x = xs[i] * 90; p.y = depth[i] * 95; });
      return Layout.fit(g, 50);
    },

    /* DAG: eng uzun yo'l bo'yicha qatlamlar, chapdan o'ngga */
    layered(g) {
      const n = g.n;
      const { indeg } = g.degrees();
      const a = g.adj();
      const layer = new Array(n).fill(0);
      const q = [];
      const deg = indeg.slice();
      for (let v = 0; v < n; v++) if (!deg[v]) q.push(v);
      let seen = 0;
      while (q.length) {
        const v = q.shift();
        seen++;
        for (const { to } of a[v]) { layer[to] = Math.max(layer[to], layer[v] + 1); if (--deg[to] === 0) q.push(to); }
      }
      if (seen < n) return Layout.force(g);
      const byLayer = {};
      for (let v = 0; v < n; v++) (byLayer[layer[v]] = byLayer[layer[v]] || []).push(v);
      for (const L in byLayer) {
        const arr = byLayer[L];
        arr.forEach((v, i) => { g.nodes[v].x = +L * 160; g.nodes[v].y = (i - (arr.length - 1) / 2) * 110; });
      }
      return Layout.fit(g, 60);
    },

    bipartite(g) {
      const s = g.sides();
      if (!s) return Layout.force(g);
      const cols = [[], []];
      for (let v = 0; v < g.n; v++) cols[s[v]].push(v);
      cols.forEach((c, k) => c.forEach((v, i) => { g.nodes[v].x = k * 420; g.nodes[v].y = i * 90; }));
      return Layout.fit(g, 70);
    },
  };
  GA.Layout = Layout;

  /* ---------------- generatorlar ---------------- */
  function weights(g, r, lo, hi) {
    g.edges.forEach((e) => (e.w = ri(r, lo, hi)));
    g.weighted = true;
    return g;
  }

  const Gen = {
    tree(n, seed) {
      const r = rng(seed), g = new Graph(false, false);
      for (let i = 0; i < n; i++) g.addNode();
      for (let i = 1; i < n; i++) g.addEdge(ri(r, Math.max(0, i - 4), i - 1), i);
      return Layout.tree(g, 0);
    },
    connected(n, m, seed, directed = false) {
      const r = rng(seed), g = new Graph(directed, false);
      for (let i = 0; i < n; i++) g.addNode();
      for (let i = 1; i < n; i++) g.addEdge(ri(r, 0, i - 1), i);
      let guard = 0;
      while (g.m < m && guard++ < 5000) {
        const a = ri(r, 0, n - 1), b = ri(r, 0, n - 1);
        if (a !== b && g.findEdge(a, b) === -1 && (!directed || g.findEdge(b, a) === -1 || r() < 0.3)) g.addEdge(a, b);
      }
      return Layout.force(g, seed);
    },
    dag(n, m, seed) {
      const r = rng(seed), g = new Graph(true, false);
      for (let i = 0; i < n; i++) g.addNode();
      for (let i = 1; i < n; i++) g.addEdge(ri(r, 0, i - 1), i);
      let guard = 0;
      while (g.m < m && guard++ < 5000) {
        const a = ri(r, 0, n - 2), b = ri(r, a + 1, n - 1);
        if (g.findEdge(a, b) === -1) g.addEdge(a, b);
      }
      return Layout.layered(g);
    },
    grid(rows, cols) {
      const g = new Graph(false, false);
      for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) g.addNode(j * 120, i * 120);
      for (let i = 0; i < rows; i++)
        for (let j = 0; j < cols; j++) {
          if (j + 1 < cols) g.addEdge(i * cols + j, i * cols + j + 1);
          if (i + 1 < rows) g.addEdge(i * cols + j, (i + 1) * cols + j);
        }
      return Layout.fit(g);
    },
    bipartite(a, b, m, seed) {
      const r = rng(seed), g = new Graph(false, false);
      for (let i = 0; i < a + b; i++) g.addNode();
      let guard = 0;
      while (g.m < m && guard++ < 5000) g.addEdge(ri(r, 0, a - 1), ri(r, a, a + b - 1));
      return Layout.bipartite(g);
    },
    complete(n) {
      const g = new Graph(false, false);
      for (let i = 0; i < n; i++) g.addNode();
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) g.addEdge(i, j);
      return Layout.circle(g);
    },
    cycle(n) {
      const g = new Graph(false, false);
      for (let i = 0; i < n; i++) g.addNode();
      for (let i = 0; i < n; i++) g.addEdge(i, (i + 1) % n);
      return Layout.circle(g);
    },
    functional(n, seed) {
      const r = rng(seed), g = new Graph(true, false);
      for (let i = 0; i < n; i++) g.addNode();
      for (let i = 0; i < n; i++) {
        let t = ri(r, 0, n - 1);
        if (t === i) t = (i + 1) % n;
        g.addEdge(i, t);
      }
      return Layout.force(g, seed);
    },
    weights,
  };
  GA.Gen = Gen;

  /* ---------------- matn ko'rinishlari ---------------- */
  GA.parseGraph = function (text, opts) {
    const base = opts.oneIndexed ? 1 : 0;
    const lines = text.split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#') && !l.startsWith('//'));
    if (!lines.length) throw new Error("Matn bo'sh. Birinchi qatorga n m, keyin har qatorga u v [w] yozing.");
    const nums = lines.map((l) => l.split(/[\s,]+/).map(Number));
    for (let i = 0; i < nums.length; i++) {
      if (nums[i].some((x) => !Number.isFinite(x))) throw new Error(`${i + 1}-qatorda son bo'lmagan belgi bor: "${lines[i]}"`);
    }
    let n, edgeRows;
    const h = nums[0];
    if (h.length === 2 && nums.length - 1 === h[1]) { n = h[0]; edgeRows = nums.slice(1); }
    else if (h.length === 1) { n = h[0]; edgeRows = nums.slice(1); }
    else {
      edgeRows = nums;
      n = 0;
      for (const r of edgeRows) n = Math.max(n, r[0] - base + 1, r[1] - base + 1);
    }
    if (!Number.isInteger(n) || n < 1) throw new Error("Uchlar soni n musbat butun son bo'lishi kerak.");
    if (n > 60) throw new Error(`Vizualizator 60 tagacha uchni ko'rsatadi, matnda n = ${n}.`);
    const g = new Graph(!!opts.directed, false);
    for (let i = 0; i < n; i++) g.addNode();
    edgeRows.forEach((r, i) => {
      if (r.length < 2) throw new Error(`${i + 2}-qatorda kamida ikki son (u v) bo'lishi kerak.`);
      const u = r[0] - base, v = r[1] - base;
      if (u < 0 || v < 0 || u >= n || v >= n) throw new Error(`Qirra ${r[0]} ${r[1]}: uch raqami 1..n oralig'idan tashqarida.`);
      if (r.length >= 3) g.weighted = true;
      g.addEdge(u, v, r.length >= 3 ? r[2] : 1);
    });
    return Layout.force(g, 11);
  };

  GA.formatGraph = function (g, kind, oneIndexed) {
    const b = oneIndexed ? 1 : 0;
    if (kind === 'edges') {
      return [`${g.n} ${g.m}`].concat(g.edges.map((e) => `${e.u + b} ${e.v + b}` + (g.weighted ? ` ${e.w}` : ''))).join('\n');
    }
    if (kind === 'list') {
      const a = g.adj();
      return a.map((l, v) => `${v + b}: ` + l.map((x) => (g.weighted ? `${x.to + b}(${x.w})` : `${x.to + b}`)).join(', ')).join('\n');
    }
    const M = g.nodes.map(() => new Array(g.n).fill(0));
    for (const e of g.edges) {
      M[e.u][e.v] = g.weighted ? e.w : 1;
      if (!g.directed) M[e.v][e.u] = g.weighted ? e.w : 1;
    }
    const wdt = Math.max(2, ...M.flat().map((x) => String(x).length), String(g.n - 1 + b).length);
    const pad = (s) => String(s).padStart(wdt);
    const head = ' '.repeat(wdt) + ' ' + g.nodes.map((_, j) => pad(j + b)).join(' ');
    return [head].concat(M.map((row, i) => pad(i + b) + ' ' + row.map(pad).join(' '))).join('\n');
  };

  GA.encodeGraph = function (g) {
    const s = JSON.stringify(g.toJSON());
    return typeof btoa === 'function' ? btoa(unescape(encodeURIComponent(s))) : Buffer.from(s).toString('base64');
  };
  GA.decodeGraph = function (b64) {
    const s = typeof atob === 'function' ? decodeURIComponent(escape(atob(b64))) : Buffer.from(b64, 'base64').toString();
    return Graph.fromJSON(JSON.parse(s));
  };
})();
