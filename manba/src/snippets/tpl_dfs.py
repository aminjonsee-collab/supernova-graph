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
    tout = [0] * (n + 1)
    par = [0] * (n + 1)
    it = [0] * (n + 1)
    timer = 0
    for s in range(1, n + 1):
        if tin[s]:
            continue
        timer += 1
        tin[s] = timer  # KIRISH
        stack = [s]
        while stack:
            v = stack[-1]
            if it[v] < len(g[v]):
                to = g[v][it[v]]
                it[v] += 1
                if not tin[to]:
                    par[to] = v
                    timer += 1
                    tin[to] = timer  # KIRISH
                    stack.append(to)
            else:
                timer += 1
                tout[v] = timer  # CHIQISH
                stack.pop()

    print("\n".join(str(tin[v]) + " " + str(tout[v]) for v in range(1, n + 1)))


main()
