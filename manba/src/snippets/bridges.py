import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = [[] for _ in range(n + 1)]
    for i in range(m):
        a = int(data[2 + 2 * i])
        b = int(data[3 + 2 * i])
        g[a].append((b, i))
        g[b].append((a, i))

    tin = [0] * (n + 1)
    low = [0] * (n + 1)
    par = [0] * (n + 1)
    par_edge = [-1] * (n + 1)
    it = [0] * (n + 1)
    timer = 0
    bridges = []
    for s in range(1, n + 1):
        if tin[s]:
            continue
        timer += 1
        tin[s] = low[s] = timer
        stack = [s]
        while stack:
            v = stack[-1]
            if it[v] < len(g[v]):
                to, idx = g[v][it[v]]
                it[v] += 1
                if idx == par_edge[v]:
                    continue
                if tin[to]:
                    low[v] = min(low[v], tin[to])
                else:
                    timer += 1
                    tin[to] = low[to] = timer
                    par[to] = v
                    par_edge[to] = idx
                    stack.append(to)
            else:
                stack.pop()
                if stack:  # rekursiyadan qaytish: otaning low ini yangilaymiz
                    p = par[v]
                    low[p] = min(low[p], low[v])
                    if low[v] > tin[p]:
                        bridges.append((p, v))

    out = [str(len(bridges))]
    for a, b in bridges:
        out.append(str(a) + " " + str(b))
    print("\n".join(out))


main()
