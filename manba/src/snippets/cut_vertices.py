import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = [[] for _ in range(n + 1)]
    for i in range(m):
        a = int(data[2 + 2 * i])
        b = int(data[3 + 2 * i])
        g[a].append(b)
        g[b].append(a)

    tin = [0] * (n + 1)
    low = [0] * (n + 1)
    par = [0] * (n + 1)
    children = [0] * (n + 1)
    it = [0] * (n + 1)
    cut = [False] * (n + 1)
    timer = 0
    for s in range(1, n + 1):
        if tin[s]:
            continue
        timer += 1
        tin[s] = low[s] = timer
        stack = [s]
        while stack:
            v = stack[-1]
            if it[v] < len(g[v]):
                to = g[v][it[v]]
                it[v] += 1
                if to == par[v]:
                    continue
                if tin[to]:
                    low[v] = min(low[v], tin[to])
                else:
                    timer += 1
                    tin[to] = low[to] = timer
                    par[to] = v
                    stack.append(to)
            else:
                stack.pop()
                p = par[v]
                if p:
                    low[p] = min(low[p], low[v])
                    children[p] += 1
                    if par[p] and low[v] >= tin[p]:
                        cut[p] = True
        if children[s] > 1:
            cut[s] = True

    res = [v for v in range(1, n + 1) if cut[v]]
    print(len(res))
    print(" ".join(map(str, res)))


main()
