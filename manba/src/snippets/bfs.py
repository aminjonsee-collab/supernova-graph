import sys
from collections import deque


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = [[] for _ in range(n + 1)]
    for i in range(m):
        a = int(data[2 + 2 * i])
        b = int(data[3 + 2 * i])
        g[a].append(b)
        g[b].append(a)

    dist = [-1] * (n + 1)
    par = [0] * (n + 1)
    dist[1] = 0
    q = deque([1])
    while q:
        v = q.popleft()
        for to in g[v]:
            if dist[to] == -1:
                dist[to] = dist[v] + 1
                par[to] = v
                q.append(to)

    if dist[n] == -1:
        print("IMPOSSIBLE")
        return
    path = [n]
    while path[-1] != 1:
        path.append(par[path[-1]])
    path.reverse()
    print(len(path))
    print(" ".join(map(str, path)))


main()
