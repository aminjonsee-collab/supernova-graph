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

    INF = float("inf")
    dist = [[INF] * (n + 1) for _ in range(2)]  # dist[used][v]
    dist[0][1] = 0
    pq = [(0, 1, 0)]
    while pq:
        d, v, used = heapq.heappop(pq)
        if d != dist[used][v]:
            continue
        for to, w in g[v]:
            if d + w < dist[used][to]:
                dist[used][to] = d + w
                heapq.heappush(pq, (d + w, to, used))
            if used == 0 and d + w // 2 < dist[1][to]:
                dist[1][to] = d + w // 2
                heapq.heappush(pq, (d + w // 2, to, 1))
    print(min(dist[0][n], dist[1][n]))


main()
