import sys
from collections import deque


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = [[] for _ in range(n + 1)]
    p = 2
    for _ in range(m):
        a, b, w = int(data[p]), int(data[p + 1]), int(data[p + 2])
        p += 3
        g[a].append((b, w))

    INF = float("inf")
    dist = [INF] * (n + 1)
    dist[1] = 0
    dq = deque([1])
    while dq:
        v = dq.popleft()
        for to, w in g[v]:
            if dist[v] + w < dist[to]:
                dist[to] = dist[v] + w
                if w == 0:
                    dq.appendleft(to)
                else:
                    dq.append(to)
    print(" ".join(str(d) if d != INF else "-1" for d in dist[1:]))


main()
