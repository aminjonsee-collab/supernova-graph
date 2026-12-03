import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    g = [[] for _ in range(n + 1)]
    p = 2
    for _ in range(n - 1):
        a, b = int(data[p]), int(data[p + 1])
        p += 2
        g[a].append(b)
        g[b].append(a)

    LOG = max(1, n.bit_length())
    depth = [0] * (n + 1)
    parent = [0] * (n + 1)
    parent[1] = 1
    seen = [False] * (n + 1)
    seen[1] = True
    order = [1]
    for v in order:
        for to in g[v]:
            if not seen[to]:
                seen[to] = True
                parent[to] = v
                depth[to] = depth[v] + 1
                order.append(to)

    up = [parent]
    for j in range(1, LOG):
        prev = up[j - 1]
        up.append([prev[prev[v]] for v in range(n + 1)])

    def lca(a, b):
        if depth[a] < depth[b]:
            a, b = b, a
        diff = depth[a] - depth[b]
        j = 0
        while diff:
            if diff & 1:
                a = up[j][a]
            diff >>= 1
            j += 1
        if a == b:
            return a
        for j in range(LOG - 1, -1, -1):
            if up[j][a] != up[j][b]:
                a = up[j][a]
                b = up[j][b]
        return up[0][a]

    out = []
    for _ in range(q):
        a, b = int(data[p]), int(data[p + 1])
        p += 2
        out.append(depth[a] + depth[b] - 2 * depth[lca(a, b)])
    print("\n".join(map(str, out)))


main()
