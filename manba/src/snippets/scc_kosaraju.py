import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = [[] for _ in range(n + 1)]
    rg = [[] for _ in range(n + 1)]
    for i in range(m):
        a = int(data[2 + 2 * i])
        b = int(data[3 + 2 * i])
        g[a].append(b)
        rg[b].append(a)

    seen = [False] * (n + 1)
    it = [0] * (n + 1)
    order = []
    for s in range(1, n + 1):
        if seen[s]:
            continue
        seen[s] = True
        stack = [s]
        while stack:
            v = stack[-1]
            if it[v] < len(g[v]):
                to = g[v][it[v]]
                it[v] += 1
                if not seen[to]:
                    seen[to] = True
                    stack.append(to)
            else:
                order.append(v)
                stack.pop()

    comp = [0] * (n + 1)
    k = 0
    for s in reversed(order):
        if comp[s]:
            continue
        k += 1
        comp[s] = k
        stack = [s]
        while stack:
            v = stack.pop()
            for to in rg[v]:
                if not comp[to]:
                    comp[to] = k
                    stack.append(to)

    print(k)
    print(" ".join(map(str, comp[1:])))


main()
