"""Maksimal o'lchamdagi testlarda vaqt va chuqur rekursiyani tekshirish."""
import os, sys, random, subprocess, time
sys.path.insert(0, os.path.dirname(__file__))
from harness import compile_java, BUILD, SNIP, ENV

r = random.Random(1)


def chain_tree(n):
    return [(i, i + 1) for i in range(1, n)]


def rand_tree(n):
    return [(r.randint(max(1, i - 3), i - 1), i) for i in range(2, n + 1)]


def fmt(head, rows):
    return ' '.join(map(str, head)) + '\n' + '\n'.join(' '.join(map(str, x)) for x in rows) + '\n'


def gen(name):
    if name == 'bfs':
        n, m = 10**5, 2 * 10**5
        e = [(r.randint(1, n), r.randint(1, n)) for _ in range(m)]
        return fmt((n, m), e)
    if name == 'dijkstra':
        n, m = 10**5, 2 * 10**5
        e = [(i, i + 1, r.randint(1, 10**9)) for i in range(1, n)] + [(r.randint(1, n), r.randint(1, n), r.randint(1, 10**9)) for _ in range(m - n + 1)]
        return fmt((n, m), e)
    if name in ('bridges', 'cut_vertices', 'tpl_dfs'):
        n = 10**5
        e = [(i, i + 1) for i in range(1, n)] + [(r.randint(1, n), r.randint(1, n)) for _ in range(10**5)]
        e = [x for x in e if x[0] != x[1]]
        e = list({(min(a, b), max(a, b)) for a, b in e})
        return fmt((n, len(e)), e)
    if name in ('scc_tarjan', 'scc_kosaraju'):
        n = 10**5
        e = [(i, i + 1) for i in range(1, n)] + [(n, 1)] + [(r.randint(1, n), r.randint(1, n)) for _ in range(10**5)]
        return fmt((n, len(e)), e)
    if name == 'tpl_rec':
        n = 2 * 10**5
        return fmt((n,), chain_tree(n))
    if name == 'lca':
        n = q = 2 * 10**5
        return fmt((n, q), rand_tree(n) + [(r.randint(1, n), r.randint(1, n)) for _ in range(q)])
    if name == 'hld':
        n = q = 2 * 10**5
        vals = [tuple(r.randint(1, 10**9) for _ in range(n))]
        qs = [(1, r.randint(1, n), r.randint(1, 10**9)) if r.random() < 0.3 else (2, r.randint(1, n), r.randint(1, n)) for _ in range(q)]
        return fmt((n, q), vals + rand_tree(n) + qs)
    if name == 'centroid':
        n = 2 * 10**5
        e = [(r.randint(1, i - 1), i) for i in range(2, n + 1)]
        return fmt((n, 50), e)
    if name == 'dinic':
        n, m = 500, 1000
        e = [(r.randint(1, n), r.randint(1, n), r.randint(1, 10**9)) for _ in range(m)]
        return fmt((n, m), e)
    if name == 'kuhn':
        n = m = 500
        k = 1000
        return fmt((n, m, k), [(r.randint(1, n), r.randint(1, m)) for _ in range(k)])
    if name == 'floyd':
        n, m, q = 500, 1000, 10**5
        return fmt((n, m, q), [(r.randint(1, n), r.randint(1, n), r.randint(1, 10**9)) for _ in range(m)] + [(r.randint(1, n), r.randint(1, n)) for _ in range(q)])
    raise KeyError(name)


names = sys.argv[1:] or ['bfs', 'dijkstra', 'bridges', 'cut_vertices', 'scc_tarjan', 'scc_kosaraju', 'tpl_rec', 'tpl_dfs', 'lca', 'hld', 'centroid', 'dinic', 'kuhn', 'floyd']
for name in names:
    compile_java(name)
    inp = gen(name)
    row = [name]
    for lang in ('java', 'py'):
        cmd = ['java', '-Xlog:disable', '-Xlog:all=off', '-cp', os.path.join(BUILD, name), 'Main'] if lang == 'java' else [sys.executable, os.path.join(SNIP, name + '.py')]
        t = time.time()
        try:
            p = subprocess.run(cmd, input=inp, capture_output=True, text=True, timeout=120, env=ENV)
            ok = p.returncode == 0
            err = p.stderr[-200:]
        except subprocess.TimeoutExpired:
            ok, err = False, 'timeout'
        row.append(f'{lang}:{time.time() - t:6.2f}s' + ('' if ok else ' FAIL ' + err.replace(chr(10), ' ')))
    print(' | '.join(row), flush=True)
