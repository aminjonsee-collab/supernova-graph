import sys
import heapq


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = [[] for _ in range(n + 1)]
    p = 2
    for _ in range(m):
        a, b, w = int(data[p]), int(data[p + 1]), int(data[p + 2])
        p += 3
        g[a].append((b, w))
        g[b].append((a, w))

    in_tree = [False] * (n + 1)
    pq = [(0, 1)]
    total = taken = 0
    while pq:
        w, v = heapq.heappop(pq)
        if in_tree[v]:
            continue
        in_tree[v] = True
        total += w
        taken += 1
        for to, cost in g[v]:
            if not in_tree[to]:
                heapq.heappush(pq, (cost, to))
    print(total if taken == n else "IMPOSSIBLE")


main()
