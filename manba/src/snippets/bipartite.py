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

    side = [0] * (n + 1)
    for s in range(1, n + 1):
        if side[s]:
            continue
        side[s] = 1
        q = deque([s])
        while q:
            v = q.popleft()
            for to in g[v]:
                if side[to] == 0:
                    side[to] = 3 - side[v]
                    q.append(to)
                elif side[to] == side[v]:
                    print("IMPOSSIBLE")
                    return
    print(" ".join(map(str, side[1:])))


main()
