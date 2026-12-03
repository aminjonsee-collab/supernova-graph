import sys
from collections import deque


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    g = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        a = int(data[1 + 2 * i])
        b = int(data[2 + 2 * i])
        g[a].append(b)
        g[b].append(a)

    def bfs(s):
        dist = [-1] * (n + 1)
        dist[s] = 0
        q = deque([s])
        while q:
            v = q.popleft()
            for to in g[v]:
                if dist[to] == -1:
                    dist[to] = dist[v] + 1
                    q.append(to)
        return dist

    d1 = bfs(1)
    a = d1.index(max(d1))
    print(max(bfs(a)))


main()
