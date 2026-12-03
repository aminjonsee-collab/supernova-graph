import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    g = [[] for _ in range(n + 1)]
    p = 2
    for _ in range(n - 1):
        a, b = int(data[p]), int(data[p + 1])
        p += 2
        g[a].append(b)
        g[b].append(a)

    removed = [False] * (n + 1)
    par = [0] * (n + 1)
    sub = [0] * (n + 1)
    cnt = [0] * (n + 1)

    def find_centroid(v):
        par[v] = 0
        comp = [v]
        for x in comp:
            for to in g[x]:
                if to != par[x] and not removed[to]:
                    par[to] = x
                    comp.append(to)
        for x in reversed(comp):
            sub[x] = 1
            for to in g[x]:
                if to != par[x] and not removed[to]:
                    sub[x] += sub[to]
        total = len(comp)
        c = v
        while True:
            nxt = -1
            for to in g[c]:
                if to != par[c] and not removed[to] and sub[to] * 2 > total:
                    nxt = to
            if nxt == -1:
                return c
            c = nxt

    answer = 0
    work = [1]
    while work:
        c = find_centroid(work.pop())
        removed[c] = True
        cnt[0] = 1
        max_dep = 0
        for child in g[c]:
            if removed[child]:
                continue
            depths = []
            par[child] = c
            stack = [(child, 1)]
            while stack:
                x, d = stack.pop()
                depths.append(d)
                if d >= k:
                    continue
                for to in g[x]:
                    if to != par[x] and not removed[to]:
                        par[to] = x
                        stack.append((to, d + 1))
            for d in depths:
                if d <= k:
                    answer += cnt[k - d]
            for d in depths:
                if d <= k:
                    cnt[d] += 1
                    max_dep = max(max_dep, d)
        for d in range(max_dep + 1):
            cnt[d] = 0
        for child in g[c]:
            if not removed[child]:
                work.append(child)
    print(answer)


main()
