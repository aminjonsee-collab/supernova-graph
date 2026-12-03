import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = [[] for _ in range(n + 1)]
    for i in range(m):
        g[int(data[2 + 2 * i])].append(int(data[3 + 2 * i]))

    color = [0] * (n + 1)  # 0 oq, 1 kulrang, 2 qora
    par = [0] * (n + 1)
    it = [0] * (n + 1)
    for s in range(1, n + 1):
        if color[s]:
            continue
        stack = [s]
        color[s] = 1
        while stack:
            v = stack[-1]
            if it[v] < len(g[v]):
                to = g[v][it[v]]
                it[v] += 1
                if color[to] == 0:
                    color[to] = 1
                    par[to] = v
                    stack.append(to)
                elif color[to] == 1:
                    cyc = []
                    cur = v
                    while cur != to:
                        cyc.append(cur)
                        cur = par[cur]
                    cyc.append(to)
                    cyc.reverse()
                    cyc.append(to)
                    print(len(cyc))
                    print(" ".join(map(str, cyc)))
                    return
            else:
                color[v] = 2
                stack.pop()
    print("IMPOSSIBLE")


main()
