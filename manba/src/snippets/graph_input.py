import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = [[] for _ in range(n + 1)]
    for i in range(m):
        u = int(data[2 + 2 * i])
        v = int(data[3 + 2 * i])
        g[u].append(v)
        g[v].append(u)
    out = []
    for v in range(1, n + 1):
        out.append(" ".join(map(str, [len(g[v])] + g[v])))
    print("\n".join(out))


main()
