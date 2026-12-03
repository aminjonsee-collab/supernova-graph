import os, sys, random, subprocess, itertools, shutil
from concurrent.futures import ThreadPoolExecutor
from collections import deque
import networkx as nx

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SNIP = os.path.join(ROOT, 'src', 'snippets')
BUILD = os.path.join(ROOT, 'tests', 'build')
ENV = {k: v for k, v in os.environ.items() if k not in ('JAVA_TOOL_OPTIONS', '_JAVA_OPTIONS')}


def compile_java(name):
    d = os.path.join(BUILD, name)
    os.makedirs(d, exist_ok=True)
    shutil.copy(os.path.join(SNIP, name + '.java'), os.path.join(d, 'Main.java'))
    r = subprocess.run(['javac', '-nowarn', '-Xlint:none', 'Main.java'], cwd=d, capture_output=True, text=True, env=ENV)
    if r.returncode:
        print(r.stderr)
        raise SystemExit('compile failed ' + name)
    return d


def run(lang, name, inp):
    if lang == 'java':
        cmd = ['java', '-Xlog:disable', '-Xlog:all=off', '-XX:TieredStopAtLevel=1', '-Xss64m', '-cp', os.path.join(BUILD, name), 'Main']
    else:
        cmd = [sys.executable, os.path.join(SNIP, name + '.py')]
    r = subprocess.run(cmd, input=inp, capture_output=True, text=True, timeout=60, env=ENV)
    if r.returncode:
        raise AssertionError('runtime error: ' + r.stderr[-800:])
    return r.stdout


def toks(s):
    return s.split()


# ---------------- generators / checkers ----------------

def rand_edges(r, n, m, directed=False, loops=False, multi=False):
    seen, out = set(), []
    tries = 0
    while len(out) < m and tries < 1000:
        tries += 1
        a, b = r.randint(1, n), r.randint(1, n)
        if a == b and not loops:
            continue
        key = (a, b) if directed else (min(a, b), max(a, b))
        if key in seen and not multi:
            continue
        seen.add(key)
        out.append((a, b))
    return out


def fmt(head, rows):
    return ' '.join(map(str, head)) + '\n' + ''.join(' '.join(map(str, x)) + '\n' for x in rows)


def rand_tree(r, n):
    return [(r.randint(1, i - 1), i) for i in range(2, n + 1)] if r.random() < 0.5 else \
        [(i - 1 if r.random() < 0.5 else r.randint(1, i - 1), i) for i in range(2, n + 1)]


def relabel(r, n, edges):
    p = list(range(1, n + 1))
    r.shuffle(p)
    p = [0] + p
    return [(p[a], p[b]) + tuple(x[2:]) if False else tuple([p[x[0]], p[x[1]]] + list(x[2:])) for x in edges]


T = {}


def test(name):
    def deco(f):
        T[name] = f
        return f
    return deco


@test('graph_input')
def _(r):
    n = r.randint(1, 8)
    e = rand_edges(r, n, r.randint(0, 12), multi=True)
    inp = fmt((n, len(e)), e)
    g = [[] for _ in range(n + 1)]
    for a, b in e:
        g[a].append(b); g[b].append(a)
    exp = [[len(g[v])] + g[v] for v in range(1, n + 1)]

    def check(out):
        lines = [list(map(int, l.split())) for l in out.strip().split('\n')]
        assert lines == exp, (lines, exp)
    return inp, check


def path_ok_undirected(G, path):
    return all(G.has_edge(path[i], path[i + 1]) for i in range(len(path) - 1))


@test('bfs')
def _(r):
    n = r.randint(2, 9)
    e = rand_edges(r, n, r.randint(0, 14))
    inp = fmt((n, len(e)), e)
    G = nx.Graph(); G.add_nodes_from(range(1, n + 1)); G.add_edges_from(e)

    def check(out):
        t = toks(out)
        if not nx.has_path(G, 1, n):
            assert t == ['IMPOSSIBLE']; return
        k = int(t[0]); p = list(map(int, t[1:]))
        assert k == nx.shortest_path_length(G, 1, n) + 1 == len(p)
        assert p[0] == 1 and p[-1] == n and path_ok_undirected(G, p)
    return inp, check


@test('grid_bfs')
def _(r):
    n, m = r.randint(1, 6), r.randint(1, 6)
    if n * m < 2:
        m = 2
    g = [['#' if r.random() < 0.3 else '.' for _ in range(m)] for _ in range(n)]
    cells = [(i, j) for i in range(n) for j in range(m)]
    a, b = r.sample(cells, 2)
    g[a[0]][a[1]] = 'A'; g[b[0]][b[1]] = 'B'
    inp = f'{n} {m}\n' + '\n'.join(''.join(x) for x in g) + '\n'
    dist = {a: 0}
    q = deque([a])
    while q:
        x, y = q.popleft()
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nx_, ny = x + dx, y + dy
            if 0 <= nx_ < n and 0 <= ny < m and g[nx_][ny] != '#' and (nx_, ny) not in dist:
                dist[(nx_, ny)] = dist[(x, y)] + 1
                q.append((nx_, ny))

    def check(out):
        t = toks(out)
        if b not in dist:
            assert t == ['NO']; return
        assert t[0] == 'YES' and int(t[1]) == dist[b]
        s = t[2] if len(t) > 2 else ''
        assert len(s) == dist[b]
        x, y = a
        for c in s:
            dx, dy = {'U': (-1, 0), 'D': (1, 0), 'L': (0, -1), 'R': (0, 1)}[c]
            x, y = x + dx, y + dy
            assert 0 <= x < n and 0 <= y < m and g[x][y] != '#'
        assert (x, y) == b
    return inp, check


@test('components')
def _(r):
    n = r.randint(1, 10)
    e = rand_edges(r, n, r.randint(0, 10))
    inp = fmt((n, len(e)), e)

    def check(out):
        t = list(map(int, toks(out)))
        G = nx.Graph(); G.add_nodes_from(range(1, n + 1)); G.add_edges_from(e)
        k = t[0]
        assert k == nx.number_connected_components(G) - 1
        add = [(t[1 + 2 * i], t[2 + 2 * i]) for i in range(k)]
        G.add_edges_from(add)
        assert nx.is_connected(G)
    return inp, check


@test('cycle_directed')
def _(r):
    n = r.randint(1, 8)
    e = rand_edges(r, n, r.randint(0, 12), directed=True)
    inp = fmt((n, len(e)), e)
    G = nx.DiGraph(); G.add_nodes_from(range(1, n + 1)); G.add_edges_from(e)

    def check(out):
        t = toks(out)
        if nx.is_directed_acyclic_graph(G):
            assert t == ['IMPOSSIBLE']; return
        k = int(t[0]); c = list(map(int, t[1:]))
        assert k == len(c) >= 3 and c[0] == c[-1] and len(set(c[:-1])) == k - 1
        assert all(G.has_edge(c[i], c[i + 1]) for i in range(k - 1))
    return inp, check


@test('bipartite')
def _(r):
    n = r.randint(1, 9)
    e = rand_edges(r, n, r.randint(0, 10))
    inp = fmt((n, len(e)), e)
    G = nx.Graph(); G.add_nodes_from(range(1, n + 1)); G.add_edges_from(e)

    def check(out):
        t = toks(out)
        if not nx.is_bipartite(G):
            assert t == ['IMPOSSIBLE']; return
        s = [0] + list(map(int, t))
        assert len(s) == n + 1 and all(x in (1, 2) for x in s[1:])
        assert all(s[a] != s[b] for a, b in e)
    return inp, check


@test('dsu')
def _(r):
    n = r.randint(1, 10)
    e = rand_edges(r, n, r.randint(1, 15), multi=True)
    inp = fmt((n, len(e)), e)
    exp = []
    G = nx.Graph(); G.add_nodes_from(range(1, n + 1))
    for a, b in e:
        G.add_edge(a, b)
        cc = list(nx.connected_components(G))
        exp.append((len(cc), max(len(c) for c in cc)))

    def check(out):
        t = list(map(int, toks(out)))
        assert [(t[2 * i], t[2 * i + 1]) for i in range(len(e))] == exp
    return inp, check


@test('topo')
def _(r):
    n = r.randint(1, 9)
    if r.random() < 0.6:
        e = [(a, b) for a, b in rand_edges(r, n, r.randint(0, 14)) if a < b]
        e = relabel(r, n, e)
    else:
        e = rand_edges(r, n, r.randint(0, 12), directed=True)
    inp = fmt((n, len(e)), e)
    G = nx.DiGraph(); G.add_nodes_from(range(1, n + 1)); G.add_edges_from(e)

    def check(out):
        t = toks(out)
        if not nx.is_directed_acyclic_graph(G):
            assert t == ['IMPOSSIBLE']; return
        o = list(map(int, t))
        assert sorted(o) == list(range(1, n + 1))
        pos = {v: i for i, v in enumerate(o)}
        assert all(pos[a] < pos[b] for a, b in e)
    return inp, check


@test('longest_route')
def _(r):
    n = r.randint(2, 9)
    e = [(a, b) for a, b in rand_edges(r, n, r.randint(0, 16)) if a < b]
    perm = list(range(2, n))
    r.shuffle(perm)
    order = [1] + perm + [n]
    lab = {i + 1: order[i] for i in range(n)}
    e = [(lab[a], lab[b]) for a, b in e]
    if r.random() < 0.5:
        e = [x for x in e]
    inp = fmt((n, len(e)), e)
    G = nx.DiGraph(); G.add_nodes_from(range(1, n + 1)); G.add_edges_from(e)
    best = {}
    for v in nx.topological_sort(G):
        if v == 1:
            best[v] = 1
        cand = [best[u] + 1 for u in G.predecessors(v) if u in best]
        if cand and v != 1:
            best[v] = max(cand)

    def check(out):
        t = toks(out)
        if n not in best:
            assert t == ['IMPOSSIBLE']; return
        k = int(t[0]); p = list(map(int, t[1:]))
        assert k == best[n] == len(p) and p[0] == 1 and p[-1] == n
        assert all(G.has_edge(p[i], p[i + 1]) for i in range(k - 1))
    return inp, check


def reach_edges(r, n):
    return [(r.randint(1, i - 1), i) for i in range(2, n + 1)]


def weighted_digraph(r, n, extra, wlo, whi, multi=True):
    base = relabel(r, n, reach_edges(r, n))
    # 1 must stay root: relabel keeps structure but may move root; fix by mapping
    return base


@test('dijkstra')
def _(r):
    n = r.randint(1, 9)
    p = list(range(2, n + 1)); r.shuffle(p); p = [1] + p
    e = [(p[r.randint(0, i - 1)], p[i], r.randint(1, 20)) for i in range(1, n)]
    e += [(a, b, r.randint(1, 20)) for a, b in rand_edges(r, n, r.randint(0, 12), directed=True, multi=True)]
    r.shuffle(e)
    inp = fmt((n, len(e)), e)
    G = nx.MultiDiGraph(); G.add_nodes_from(range(1, n + 1))
    G.add_weighted_edges_from(e)
    d = nx.single_source_dijkstra_path_length(G, 1)

    def check(out):
        assert list(map(int, toks(out))) == [d[v] for v in range(1, n + 1)]
    return inp, check


@test('flight_discount')
def _(r):
    n = r.randint(2, 8)
    p = list(range(2, n + 1)); r.shuffle(p); p = [1] + p
    e = [(p[r.randint(0, i - 1)], p[i], r.randint(1, 30)) for i in range(1, n)]
    e += [(a, b, r.randint(1, 30)) for a, b in rand_edges(r, n, r.randint(0, 12), directed=True, multi=True)]
    inp = fmt((n, len(e)), e)
    G = nx.MultiDiGraph()
    for a, b, w in e:
        G.add_edge((a, 0), (b, 0), weight=w)
        G.add_edge((a, 1), (b, 1), weight=w)
        G.add_edge((a, 0), (b, 1), weight=w // 2)
    d = nx.single_source_dijkstra_path_length(G, (1, 0))
    exp = min(d.get((n, 0), 10**18), d.get((n, 1), 10**18))

    def check(out):
        assert int(out) == exp
    return inp, check


@test('investigation')
def _(r):
    n = r.randint(2, 8)
    p = list(range(2, n + 1)); r.shuffle(p); p = [1] + p
    es = {}
    for i in range(1, n):
        es[(p[r.randint(0, i - 1)], p[i])] = r.randint(1, 4)
    for a, b in rand_edges(r, n, r.randint(0, 14), directed=True):
        es.setdefault((a, b), r.randint(1, 4))
    e = [(a, b, w) for (a, b), w in es.items()]
    r.shuffle(e)
    inp = fmt((n, len(e)), e)
    G = nx.DiGraph(); G.add_nodes_from(range(1, n + 1)); G.add_weighted_edges_from(e)
    paths = list(nx.all_shortest_paths(G, 1, n, weight='weight'))
    dist = nx.shortest_path_length(G, 1, n, weight='weight')
    exp = [dist, len(paths) % (10**9 + 7), min(len(x) for x in paths) - 1, max(len(x) for x in paths) - 1]

    def check(out):
        assert list(map(int, toks(out))) == exp, (toks(out), exp)
    return inp, check


@test('bfs01')
def _(r):
    n = r.randint(1, 10)
    e = [(a, b, r.randint(0, 1)) for a, b in rand_edges(r, n, r.randint(0, 20), directed=True, multi=True)]
    inp = fmt((n, len(e)), e)
    G = nx.MultiDiGraph(); G.add_nodes_from(range(1, n + 1)); G.add_weighted_edges_from(e)
    d = nx.single_source_dijkstra_path_length(G, 1)

    def check(out):
        assert list(map(int, toks(out))) == [d.get(v, -1) for v in range(1, n + 1)]
    return inp, check


@test('bellman_cycle')
def _(r):
    n = r.randint(1, 7)
    e = [(a, b, r.randint(-6, 12)) for a, b in rand_edges(r, n, r.randint(0, 12), directed=True, multi=True)]
    inp = fmt((n, len(e)), e)
    w = {}
    for a, b, c in e:
        w[(a, b)] = min(w.get((a, b), 10**9), c)
    G = nx.DiGraph(); G.add_nodes_from(range(1, n + 1))
    for (a, b), c in w.items():
        G.add_edge(a, b, weight=c)
    neg = nx.negative_edge_cycle(G)

    def check(out):
        t = toks(out)
        if not neg:
            assert t == ['NO']; return
        assert t[0] == 'YES'
        c = list(map(int, t[1:]))
        assert len(c) >= 2 and c[0] == c[-1]
        assert all((c[i], c[i + 1]) in w for i in range(len(c) - 1))
        assert sum(w[(c[i], c[i + 1])] for i in range(len(c) - 1)) < 0
    return inp, check


@test('floyd')
def _(r):
    n = r.randint(1, 8)
    e = [(a, b, r.randint(1, 20)) for a, b in rand_edges(r, n, r.randint(0, 14), multi=True)]
    qs = [(r.randint(1, n), r.randint(1, n)) for _ in range(r.randint(1, 10))]
    inp = fmt((n, len(e), len(qs)), e + qs)
    G = nx.MultiGraph(); G.add_nodes_from(range(1, n + 1)); G.add_weighted_edges_from(e)
    d = dict(nx.all_pairs_dijkstra_path_length(G))

    def check(out):
        assert list(map(int, toks(out))) == [d[a].get(b, -1) for a, b in qs]
    return inp, check


def mst_test(r):
    n = r.randint(1, 9)
    e = [(a, b, r.randint(1, 30)) for a, b in rand_edges(r, n, r.randint(0, 16), multi=True)]
    inp = fmt((n, len(e)), e)
    G = nx.MultiGraph(); G.add_nodes_from(range(1, n + 1)); G.add_weighted_edges_from(e)
    if nx.is_connected(G):
        exp = str(int(nx.minimum_spanning_tree(G).size(weight='weight')))
    else:
        exp = 'IMPOSSIBLE'

    def check(out):
        assert out.strip() == exp, (out, exp)
    return inp, check


T['kruskal'] = mst_test
T['prim'] = mst_test


def tree_graph(e, n):
    G = nx.Graph(); G.add_nodes_from(range(1, n + 1)); G.add_edges_from([x[:2] for x in e])
    return G


@test('tree_diameter')
def _(r):
    n = r.randint(1, 12)
    e = relabel(r, n, rand_tree(r, n))
    inp = fmt((n,), e)
    exp = nx.diameter(tree_graph(e, n))

    def check(out):
        assert int(out) == exp
    return inp, check


@test('tree_distances')
def _(r):
    n = r.randint(1, 12)
    e = relabel(r, n, rand_tree(r, n))
    inp = fmt((n,), e)
    d = dict(nx.all_pairs_shortest_path_length(tree_graph(e, n)))
    exp = [sum(d[v].values()) for v in range(1, n + 1)]

    def check(out):
        assert list(map(int, toks(out))) == exp
    return inp, check


@test('tree_matching')
def _(r):
    n = r.randint(1, 12)
    e = relabel(r, n, rand_tree(r, n))
    inp = fmt((n,), e)
    exp = len(nx.max_weight_matching(tree_graph(e, n), maxcardinality=True))

    def check(out):
        assert int(out) == exp
    return inp, check


@test('lca')
def _(r):
    n = r.randint(1, 14)
    e = relabel(r, n, rand_tree(r, n))
    qs = [(r.randint(1, n), r.randint(1, n)) for _ in range(r.randint(1, 10))]
    inp = fmt((n, len(qs)), e + qs)
    G = tree_graph(e, n)

    def check(out):
        assert list(map(int, toks(out))) == [nx.shortest_path_length(G, a, b) for a, b in qs]
    return inp, check


def rooted_children(G, n):
    par = {1: 0}
    order = [1]
    for v in order:
        for to in G[v]:
            if to not in par:
                par[to] = v; order.append(to)
    return par


@test('subtree_queries')
def _(r):
    n = r.randint(1, 12)
    e = relabel(r, n, rand_tree(r, n))
    val = [r.randint(1, 50) for _ in range(n)]
    qs, exp = [], []
    G = tree_graph(e, n)
    par = rooted_children(G, n)
    cur = [0] + val[:]
    for _ in range(r.randint(1, 12)):
        s = r.randint(1, n)
        if r.random() < 0.4:
            x = r.randint(1, 50); qs.append((1, s, x)); cur[s] = x
        else:
            qs.append((2, s))
            tot = 0
            for v in range(1, n + 1):
                u = v
                while u and u != s:
                    u = par[u]
                if u == s:
                    tot += cur[v]
            exp.append(tot)
    inp = fmt((n, len(qs)), [tuple(val)] + e + qs)

    def check(out):
        assert list(map(int, toks(out))) == exp
    return inp, check


@test('hld')
def _(r):
    n = r.randint(1, 14)
    e = relabel(r, n, rand_tree(r, n))
    val = [r.randint(1, 99) for _ in range(n)]
    G = tree_graph(e, n)
    cur = [0] + val[:]
    qs, exp = [], []
    for _ in range(r.randint(1, 14)):
        if r.random() < 0.35:
            s, x = r.randint(1, n), r.randint(1, 99); qs.append((1, s, x)); cur[s] = x
        else:
            a, b = r.randint(1, n), r.randint(1, n); qs.append((2, a, b))
            exp.append(max(cur[v] for v in nx.shortest_path(G, a, b)))
    inp = fmt((n, len(qs)), [tuple(val)] + e + qs)

    def check(out):
        assert list(map(int, toks(out))) == exp
    return inp, check


@test('centroid')
def _(r):
    n = r.randint(1, 16)
    k = r.randint(1, max(1, n - 1))
    e = relabel(r, n, rand_tree(r, n))
    inp = fmt((n, k), e)
    d = dict(nx.all_pairs_shortest_path_length(tree_graph(e, n)))
    exp = sum(1 for a in range(1, n + 1) for b in range(a + 1, n + 1) if d[a][b] == k)

    def check(out):
        assert int(out) == exp
    return inp, check


def connected_simple(r, n, extra):
    e = relabel(r, n, rand_tree(r, n))
    have = {(min(a, b), max(a, b)) for a, b in e}
    for a, b in rand_edges(r, n, extra):
        if (min(a, b), max(a, b)) not in have:
            have.add((min(a, b), max(a, b))); e.append((a, b))
    r.shuffle(e)
    return e


@test('bridges')
def _(r):
    n = r.randint(1, 12)
    e = connected_simple(r, n, r.randint(0, 8))
    inp = fmt((n, len(e)), e)
    G = tree_graph(e, n)
    exp = {frozenset(x) for x in nx.bridges(G)}

    def check(out):
        t = list(map(int, toks(out)))
        got = {frozenset((t[1 + 2 * i], t[2 + 2 * i])) for i in range(t[0])}
        assert t[0] == len(exp) and got == exp
    return inp, check


@test('cut_vertices')
def _(r):
    n = r.randint(1, 12)
    e = connected_simple(r, n, r.randint(0, 8))
    inp = fmt((n, len(e)), e)
    exp = sorted(nx.articulation_points(tree_graph(e, n)))

    def check(out):
        t = list(map(int, toks(out)))
        assert t[0] == len(exp) and sorted(t[1:]) == exp
    return inp, check


def scc_test(r):
    n = r.randint(1, 10)
    e = rand_edges(r, n, r.randint(0, 18), directed=True, multi=True)
    inp = fmt((n, len(e)), e)
    G = nx.DiGraph(); G.add_nodes_from(range(1, n + 1)); G.add_edges_from(e)
    exp = {frozenset(c) for c in nx.strongly_connected_components(G)}

    def check(out):
        t = list(map(int, toks(out)))
        k, lab = t[0], t[1:]
        groups = {}
        for v, c in enumerate(lab, 1):
            assert 1 <= c <= k
            groups.setdefault(c, set()).add(v)
        assert k == len(exp) and {frozenset(x) for x in groups.values()} == exp
    return inp, check


T['scc_kosaraju'] = scc_test
T['scc_tarjan'] = scc_test


@test('two_sat')
def _(r):
    nv = r.randint(1, 7)
    cl = [(r.choice('+-'), r.randint(1, nv), r.choice('+-'), r.randint(1, nv)) for _ in range(r.randint(1, 14))]
    inp = fmt((len(cl), nv), cl)

    def sat(assign):
        return all((assign[a] if s1 == '+' else not assign[a]) or (assign[b] if s2 == '+' else not assign[b])
                   for s1, a, s2, b in cl)
    ok = any(sat([None] + list(x)) for x in itertools.product([True, False], repeat=nv))

    def check(out):
        t = toks(out)
        if not ok:
            assert t == ['IMPOSSIBLE']; return
        assert len(t) == nv and sat([None] + [c == '+' for c in t])
    return inp, check


def euler_brute(n, e, directed, start, end):
    m = len(e)
    used = [False] * m

    def go(v, k):
        if k == m:
            return end is None or v == end
        for i, (a, b) in enumerate(e):
            if used[i]:
                continue
            if a == v:
                nxt = b
            elif not directed and b == v:
                nxt = a
            else:
                continue
            used[i] = True
            if go(nxt, k + 1):
                return True
            used[i] = False
        return False
    return go(start, 0)


def check_euler(t, n, e, directed, start, end):
    p = list(map(int, t))
    assert len(p) == len(e) + 1 and p[0] == start and p[-1] == end
    rem = {}
    for a, b in e:
        key = (a, b) if directed else (min(a, b), max(a, b))
        rem[key] = rem.get(key, 0) + 1
    for i in range(len(p) - 1):
        a, b = p[i], p[i + 1]
        key = (a, b) if directed else (min(a, b), max(a, b))
        assert rem.get(key, 0) > 0
        rem[key] -= 1


@test('euler_undirected')
def _(r):
    n = r.randint(2, 7)
    e = rand_edges(r, n, r.randint(0, 9))
    if r.random() < 0.5:  # chance to make degrees even
        deg = [0] * (n + 1)
        for a, b in e:
            deg[a] += 1; deg[b] += 1
        odd = [v for v in range(1, n + 1) if deg[v] % 2]
        have = {(min(a, b), max(a, b)) for a, b in e}
        while len(odd) >= 2:
            a, b = odd.pop(), odd.pop()
            if (min(a, b), max(a, b)) not in have:
                e.append((a, b)); have.add((min(a, b), max(a, b)))
    inp = fmt((n, len(e)), e)
    ok = euler_brute(n, e, False, 1, 1)

    def check(out):
        t = toks(out)
        if not ok:
            assert t == ['IMPOSSIBLE']; return
        check_euler(t, n, e, False, 1, 1)
    return inp, check


@test('euler_directed')
def _(r):
    n = r.randint(2, 6)
    if r.random() < 0.6:
        walk = [1]
        for _ in range(r.randint(1, 8)):
            walk.append(r.randint(1, n))
        walk.append(n)
        e = [(walk[i], walk[i + 1]) for i in range(len(walk) - 1)]
        r.shuffle(e)
    else:
        e = rand_edges(r, n, r.randint(1, 8), directed=True, loops=True, multi=True)
    inp = fmt((n, len(e)), e)
    ok = euler_brute(n, e, True, 1, n)

    def check(out):
        t = toks(out)
        if not ok:
            assert t == ['IMPOSSIBLE']; return
        check_euler(t, n, e, True, 1, n)
    return inp, check


@test('func_kth')
def _(r):
    n = r.randint(1, 10)
    t = [r.randint(1, n) for _ in range(n)]
    qs = [(r.randint(1, n), r.choice([r.randint(0, 40), r.randint(1, 10**9)])) for _ in range(8)]
    inp = fmt((n, len(qs)), [tuple(t)] + qs)
    exp = []
    for x, k in qs:
        seen, seq = {}, []
        v = x
        while v not in seen:
            seen[v] = len(seq); seq.append(v); v = t[v - 1]
        if k < len(seq):
            exp.append(seq[k])
        else:
            c0 = seen[v]; L = len(seq) - c0
            exp.append(seq[c0 + (k - c0) % L])

    def check(out):
        assert list(map(int, toks(out))) == exp
    return inp, check


@test('func_cycles')
def _(r):
    n = r.randint(1, 12)
    t = [r.randint(1, n) for _ in range(n)]
    inp = fmt((n,), [tuple(t)])
    exp = []
    for v in range(1, n + 1):
        seen = set()
        while v not in seen:
            seen.add(v); v = t[v - 1]
        exp.append(len(seen))

    def check(out):
        assert list(map(int, toks(out))) == exp
    return inp, check


@test('dinic')
def _(r):
    n = r.randint(2, 8)
    e = [(a, b, r.randint(1, 10)) for a, b in rand_edges(r, n, r.randint(1, 18), directed=True, multi=True)]
    inp = fmt((n, len(e)), e)
    G = nx.DiGraph(); G.add_nodes_from(range(1, n + 1))
    for a, b, c in e:
        if G.has_edge(a, b):
            G[a][b]['capacity'] += c
        else:
            G.add_edge(a, b, capacity=c)
    exp = nx.maximum_flow_value(G, 1, n)

    def check(out):
        assert int(out) == exp
    return inp, check


@test('kuhn')
def _(r):
    n, m = r.randint(1, 7), r.randint(1, 7)
    pairs = list({(r.randint(1, n), r.randint(1, m)) for _ in range(r.randint(0, 20))})
    inp = fmt((n, m, len(pairs)), pairs)
    G = nx.Graph()
    G.add_nodes_from([('b', i) for i in range(1, n + 1)]); G.add_nodes_from([('g', j) for j in range(1, m + 1)])
    G.add_edges_from([(('b', a), ('g', b)) for a, b in pairs])
    exp = len(nx.bipartite.hopcroft_karp_matching(G, top_nodes=[('b', i) for i in range(1, n + 1)])) // 2
    ps = set(pairs)

    def check(out):
        t = list(map(int, toks(out)))
        k = t[0]
        got = [(t[1 + 2 * i], t[2 + 2 * i]) for i in range(k)]
        assert k == exp and all(p in ps for p in got)
        assert len({a for a, _ in got}) == k and len({b for _, b in got}) == k
    return inp, check


@test('mcmf')
def _(r):
    n = r.randint(2, 7)
    e = [(a, b, r.randint(1, 6), r.randint(0, 9)) for a, b in rand_edges(r, n, r.randint(1, 14), directed=True)]
    inp = fmt((n, len(e)), e)
    G = nx.DiGraph(); G.add_nodes_from(range(1, n + 1))
    for a, b, c, w in e:
        G.add_edge(a, b, capacity=c, weight=w)
    fl = nx.max_flow_min_cost(G, 1, n)
    val = sum(fl[1].values()) - sum(fl[v].get(1, 0) for v in G)
    cost = nx.cost_of_flow(G, fl)

    def check(out):
        assert list(map(int, toks(out))) == [val, cost], (toks(out), val, cost)
    return inp, check


@test('tpl_graph')
def _(r):
    n = r.randint(1, 8)
    e = [(a, b, r.randint(1, 50)) for a, b in rand_edges(r, n, r.randint(0, 12), multi=True)]
    inp = fmt((n, len(e)), e)
    exp = sum(w for _, _, w in e)

    def check(out):
        assert int(out) == exp
    return inp, check


@test('tpl_dfs')
def _(r):
    n = r.randint(1, 10)
    e = rand_edges(r, n, r.randint(0, 14))
    inp = fmt((n, len(e)), e)
    g = [[] for _ in range(n + 1)]
    for a, b in e:
        g[a].append(b); g[b].append(a)
    tin, tout, t = [0] * (n + 1), [0] * (n + 1), [0]

    def dfs(v):
        t[0] += 1; tin[v] = t[0]
        for to in g[v]:
            if not tin[to]:
                dfs(to)
        t[0] += 1; tout[v] = t[0]
    for s in range(1, n + 1):
        if not tin[s]:
            dfs(s)

    def check(out):
        assert list(map(int, toks(out))) == [x for v in range(1, n + 1) for x in (tin[v], tout[v])]
    return inp, check


@test('tpl_grid')
def _(r):
    n, m = r.randint(1, 7), r.randint(1, 7)
    g = [''.join('#' if r.random() < 0.4 else '.' for _ in range(m)) for _ in range(n)]
    inp = f'{n} {m}\n' + '\n'.join(g) + '\n'
    G = nx.Graph()
    for i in range(n):
        for j in range(m):
            if g[i][j] == '.':
                G.add_node((i, j))
                if i + 1 < n and g[i + 1][j] == '.': G.add_edge((i, j), (i + 1, j))
                if j + 1 < m and g[i][j + 1] == '.': G.add_edge((i, j), (i, j + 1))
    exp = nx.number_connected_components(G) if G.number_of_nodes() else 0

    def check(out):
        assert int(out) == exp
    return inp, check


@test('tpl_rec')
def _(r):
    n = r.randint(1, 14)
    e = relabel(r, n, rand_tree(r, n))
    inp = fmt((n,), e)
    G = tree_graph(e, n)
    par = rooted_children(G, n)
    exp = []
    for v in range(1, n + 1):
        c = 0
        for u in range(1, n + 1):
            x = u
            while x and x != v:
                x = par[x]
            if x == v:
                c += 1
        exp.append(c)

    def check(out):
        assert list(map(int, toks(out))) == exp
    return inp, check


def main():
    names = sys.argv[1:] or list(T)
    count = int(os.environ.get('N', '60'))
    for name in names:
        compile_java(name)
    fails = 0

    def one(args):
        name, seed = args
        r = random.Random(seed * 1000003 + hash(name) % 1000)
        inp, check = T[name](r)
        bad = []
        for lang in ('py', 'java'):
            try:
                check(run(lang, name, inp))
            except Exception as ex:
                bad.append((lang, repr(ex)[:300]))
        return name, seed, inp, bad

    jobs = [(nm, s) for nm in names for s in range(count)]
    with ThreadPoolExecutor(4) as ex:
        res = list(ex.map(one, jobs))
    summary = {}
    for name, seed, inp, bad in res:
        summary.setdefault(name, 0)
        if bad:
            summary[name] += 1
            if summary[name] <= 2:
                print('FAIL', name, seed, bad)
                print(inp[:400])
    for name in names:
        print(f'{name:18s} {count - summary[name]}/{count} ok')
        fails += summary[name]
    print('TOTAL FAILS', fails)


if __name__ == '__main__':
    main()
