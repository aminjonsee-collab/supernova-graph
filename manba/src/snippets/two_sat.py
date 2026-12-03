import sys


def main():
    data = sys.stdin.read().split()
    clauses, nvars = int(data[0]), int(data[1])
    N = 2 * nvars  # 2i: x_i rost, 2i+1: x_i yolg'on
    g = [[] for _ in range(N)]
    rg = [[] for _ in range(N)]
    p = 2
    for _ in range(clauses):
        a = 2 * (int(data[p + 1]) - 1) + (0 if data[p] == "+" else 1)
        b = 2 * (int(data[p + 3]) - 1) + (0 if data[p + 2] == "+" else 1)
        p += 4
        g[a ^ 1].append(b)
        g[b ^ 1].append(a)
        rg[b].append(a ^ 1)
        rg[a].append(b ^ 1)

    seen = [False] * N
    it = [0] * N
    order = []
    for s in range(N):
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

    comp = [-1] * N
    k = 0
    for s in reversed(order):
        if comp[s] != -1:
            continue
        comp[s] = k
        stack = [s]
        while stack:
            v = stack.pop()
            for to in rg[v]:
                if comp[to] == -1:
                    comp[to] = k
                    stack.append(to)
        k += 1

    res = []
    for i in range(nvars):
        if comp[2 * i] == comp[2 * i + 1]:
            print("IMPOSSIBLE")
            return
        res.append("+" if comp[2 * i] > comp[2 * i + 1] else "-")
    print(" ".join(res))


main()
