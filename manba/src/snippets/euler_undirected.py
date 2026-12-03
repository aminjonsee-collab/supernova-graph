import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = [[] for _ in range(n + 1)]
    deg = [0] * (n + 1)
    for i in range(m):
        a = int(data[2 + 2 * i])
        b = int(data[3 + 2 * i])
        g[a].append((b, i))
        g[b].append((a, i))
        deg[a] += 1
        deg[b] += 1
    if any(d % 2 for d in deg):
        print("IMPOSSIBLE")
        return

    used = [False] * m
    ptr = [0] * (n + 1)
    stack = [1]
    path = []
    while stack:
        v = stack[-1]
        while ptr[v] < len(g[v]) and used[g[v][ptr[v]][1]]:
            ptr[v] += 1
        if ptr[v] == len(g[v]):
            path.append(v)
            stack.pop()
        else:
            to, idx = g[v][ptr[v]]
            used[idx] = True
            stack.append(to)

    if len(path) != m + 1:
        print("IMPOSSIBLE")
    else:
        print(" ".join(map(str, path)))


main()
