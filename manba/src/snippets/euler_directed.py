import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = [[] for _ in range(n + 1)]
    indeg = [0] * (n + 1)
    outdeg = [0] * (n + 1)
    for i in range(m):
        a = int(data[2 + 2 * i])
        b = int(data[3 + 2 * i])
        g[a].append(b)
        outdeg[a] += 1
        indeg[b] += 1
    ok = outdeg[1] - indeg[1] == 1 and indeg[n] - outdeg[n] == 1
    for v in range(2, n):
        if indeg[v] != outdeg[v]:
            ok = False

    path = []
    if ok:
        ptr = [0] * (n + 1)
        stack = [1]
        while stack:
            v = stack[-1]
            if ptr[v] == len(g[v]):
                path.append(v)
                stack.pop()
            else:
                stack.append(g[v][ptr[v]])
                ptr[v] += 1
        path.reverse()
    if not ok or len(path) != m + 1:
        print("IMPOSSIBLE")
    else:
        print(" ".join(map(str, path)))


main()
