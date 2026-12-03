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

    par = [0] * (n + 1)
    depth = [0] * (n + 1)
    order = [1]
    for v in order:
        for to in g[v]:
            if to != par[v]:
                par[to] = v
                depth[to] = depth[v] + 1
                order.append(to)
    sub = [1] * (n + 1)
    heavy = [0] * (n + 1)
    for v in reversed(order):
        pv = par[v]
        if pv:
            sub[pv] += sub[v]
            if heavy[pv] == 0 or sub[v] > sub[heavy[pv]]:
                heavy[pv] = v

    head = [0] * (n + 1)
    pos = [0] * (n + 1)
    head[1] = 1
    cur = 0
    stack = [1]
    while stack:
        v = stack.pop()
        pos[v] = cur
        cur += 1
        for to in g[v]:
            if to != par[v] and to != heavy[v]:
                head[to] = to
                stack.append(to)
        if heavy[v]:
            head[heavy[v]] = head[v]
            stack.append(heavy[v])

    size = 1
    while size < n:
        size *= 2
    seg = [0] * (2 * size)

    def update(i, x):
        i += size
        seg[i] = x
        i //= 2
        while i:
            seg[i] = max(seg[2 * i], seg[2 * i + 1])
            i //= 2

    def query(l, r):
        res = 0
        l += size
        r += size + 1
        while l < r:
            if l & 1:
                res = max(res, seg[l])
                l += 1
            if r & 1:
                r -= 1
                res = max(res, seg[r])
            l //= 2
            r //= 2
        return res

    for v in range(1, n + 1):
        update(pos[v], val[v])
    out = []
    for _ in range(q):
        t, a, b = int(data[p]), int(data[p + 1]), int(data[p + 2])
        p += 3
        if t == 1:
            update(pos[a], b)
            continue
        res = 0
        while head[a] != head[b]:
            if depth[head[a]] < depth[head[b]]:
                a, b = b, a
            res = max(res, query(pos[head[a]], pos[a]))
            a = par[head[a]]
        if depth[a] > depth[b]:
            a, b = b, a
        res = max(res, query(pos[a], pos[b]))
        out.append(res)
    print(" ".join(map(str, out)))


main()
