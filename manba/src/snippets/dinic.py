import sys
from collections import deque


def main():
    sys.setrecursionlimit(10000)
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    to = []
    cap = []
    g = [[] for _ in range(n + 1)]  # har uch uchun qirra raqamlari

    def add_edge(a, b, c):
        g[a].append(len(to))
        to.append(b)
        cap.append(c)
        g[b].append(len(to))  # teskari qirra: e ^ 1
        to.append(a)
        cap.append(0)

    p = 2
    for _ in range(m):
        add_edge(int(data[p]), int(data[p + 1]), int(data[p + 2]))
        p += 3

    s, t = 1, n
    level = [0] * (n + 1)
    it = [0] * (n + 1)

    def bfs():
        for i in range(n + 1):
            level[i] = -1
        level[s] = 0
        q = deque([s])
        while q:
            v = q.popleft()
            for e in g[v]:
                if cap[e] > 0 and level[to[e]] == -1:
                    level[to[e]] = level[v] + 1
                    q.append(to[e])
        return level[t] != -1

    def dfs(v, f):
        if v == t:
            return f
        while it[v] < len(g[v]):
            e = g[v][it[v]]
            if cap[e] > 0 and level[to[e]] == level[v] + 1:
                pushed = dfs(to[e], min(f, cap[e]))
                if pushed > 0:
                    cap[e] -= pushed
                    cap[e ^ 1] += pushed
                    return pushed
            it[v] += 1
        return 0

    flow = 0
    while bfs():
        for i in range(n + 1):
            it[i] = 0
        f = dfs(s, float("inf"))
        while f > 0:
            flow += f
            f = dfs(s, float("inf"))
    print(flow)


main()
