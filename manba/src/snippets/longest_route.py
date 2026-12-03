import sys
from collections import deque


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = [[] for _ in range(n + 1)]
    indeg = [0] * (n + 1)
    for i in range(m):
        a = int(data[2 + 2 * i])
        b = int(data[3 + 2 * i])
        g[a].append(b)
        indeg[b] += 1

    best = [-1] * (n + 1)
    par = [0] * (n + 1)
    best[1] = 1
    q = deque(v for v in range(1, n + 1) if indeg[v] == 0)
    while q:
        v = q.popleft()
        for to in g[v]:
            if best[v] != -1 and best[v] + 1 > best[to]:
                best[to] = best[v] + 1
                par[to] = v
            indeg[to] -= 1
            if indeg[to] == 0:
                q.append(to)

    if best[n] == -1:
        print("IMPOSSIBLE")
        return
    path = [n]
    while path[-1] != 1:
        path.append(par[path[-1]])
    path.reverse()
    print(len(path))
    print(" ".join(map(str, path)))


main()
