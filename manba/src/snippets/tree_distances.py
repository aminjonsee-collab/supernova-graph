import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    g = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        a = int(data[1 + 2 * i])
        b = int(data[2 + 2 * i])
        g[a].append(b)
        g[b].append(a)

    par = [0] * (n + 1)
    depth = [0] * (n + 1)
    order = [1]
    for v in order:  # ro'yxat o'sib boradi: bu BFS
        for to in g[v]:
            if to != par[v]:
                par[to] = v
                depth[to] = depth[v] + 1
                order.append(to)

    sub = [1] * (n + 1)
    for v in reversed(order):
        if par[v]:
            sub[par[v]] += sub[v]
    ans = [0] * (n + 1)
    ans[1] = sum(depth)
    for v in order[1:]:
        ans[v] = ans[par[v]] + n - 2 * sub[v]
    print(" ".join(map(str, ans[1:])))


main()
