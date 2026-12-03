import sys
from collections import deque


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    to, cap, cost = [], [], []
    g = [[] for _ in range(n + 1)]

    def add_edge(a, b, c, w):
        g[a].append(len(to))
        to.append(b)
        cap.append(c)
        cost.append(w)
        g[b].append(len(to))
        to.append(a)
        cap.append(0)
        cost.append(-w)

    p = 2
    for _ in range(m):
        add_edge(int(data[p]), int(data[p + 1]), int(data[p + 2]), int(data[p + 3]))
        p += 4

    s, t = 1, n
    INF = float("inf")
    flow = total = 0
    while True:
        dist = [INF] * (n + 1)
        prev_edge = [-1] * (n + 1)
        in_queue = [False] * (n + 1)
        dist[s] = 0
        q = deque([s])
        while q:
            v = q.popleft()
            in_queue[v] = False
            for e in g[v]:
                if cap[e] > 0 and dist[v] + cost[e] < dist[to[e]]:
                    dist[to[e]] = dist[v] + cost[e]
                    prev_edge[to[e]] = e
                    if not in_queue[to[e]]:
                        in_queue[to[e]] = True
                        q.append(to[e])
        if dist[t] == INF:
            break
        push = INF
        v = t
        while v != s:
            push = min(push, cap[prev_edge[v]])
            v = to[prev_edge[v] ^ 1]
        v = t
        while v != s:
            cap[prev_edge[v]] -= push
            cap[prev_edge[v] ^ 1] += push
            v = to[prev_edge[v] ^ 1]
        flow += push
        total += push * dist[t]
    print(flow, total)


main()
