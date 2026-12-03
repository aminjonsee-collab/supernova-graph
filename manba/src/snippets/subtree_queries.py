import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    val = [0] + [int(x) for x in data[2:2 + n]]
    p = 2 + n
    g = [[] for _ in range(n + 1)]
    for _ in range(n - 1):
        a, b = int(data[p]), int(data[p + 1])
        p += 2
        g[a].append(b)
        g[b].append(a)

    tin = [0] * (n + 1)
    tout = [0] * (n + 1)
    par = [0] * (n + 1)
    it = [0] * (n + 1)
    timer = 1
    tin[1] = 1
    stack = [1]
    while stack:
        v = stack[-1]
        if it[v] < len(g[v]):
            to = g[v][it[v]]
            it[v] += 1
            if to == par[v]:
                continue
            par[to] = v
            timer += 1
            tin[to] = timer
            stack.append(to)
        else:
            tout[v] = timer
            stack.pop()

    bit = [0] * (n + 1)

    def add(i, x):
        while i <= n:
            bit[i] += x
            i += i & -i

    def pref(i):
        s = 0
        while i > 0:
            s += bit[i]
            i -= i & -i
        return s

    for v in range(1, n + 1):
        add(tin[v], val[v])
    out = []
    for _ in range(q):
        t, s = int(data[p]), int(data[p + 1])
        p += 2
        if t == 1:
            x = int(data[p])
            p += 1
            add(tin[s], x - val[s])
            val[s] = x
        else:
            out.append(pref(tout[s]) - pref(tin[s] - 1))
    print("\n".join(map(str, out)))


main()
