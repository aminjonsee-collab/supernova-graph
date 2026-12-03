import sys
import heapq


def main():
    MOD = 10**9 + 7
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
    cnt = [0] * (n + 1)
    min_e = [0] * (n + 1)
    max_e = [0] * (n + 1)
    dist[1] = 0
    cnt[1] = 1
    pq = [(0, 1)]
    while pq:
        d, v = heapq.heappop(pq)
        if d != dist[v]:
            continue
        for to, w in g[v]:
            nd = d + w
            if nd < dist[to]:
                dist[to] = nd
                cnt[to] = cnt[v]
                min_e[to] = min_e[v] + 1
                max_e[to] = max_e[v] + 1
                heapq.heappush(pq, (nd, to))
            elif nd == dist[to]:
                cnt[to] = (cnt[to] + cnt[v]) % MOD
                min_e[to] = min(min_e[to], min_e[v] + 1)
                max_e[to] = max(max_e[to], max_e[v] + 1)
    print(dist[n], cnt[n], min_e[n], max_e[n])


main()
