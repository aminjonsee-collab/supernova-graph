import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    INF = float("inf")
    d = [[INF] * (n + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        d[i][i] = 0
    p = 3
    for _ in range(m):
        a, b, w = int(data[p]), int(data[p + 1]), int(data[p + 2])
        p += 3
        if w < d[a][b]:
            d[a][b] = w
            d[b][a] = w

    for k in range(1, n + 1):
        dk = d[k]
        for i in range(1, n + 1):
            di = d[i]
            dik = di[k]
            if dik == INF:
                continue
            for j in range(1, n + 1):
                if dik + dk[j] < di[j]:
                    di[j] = dik + dk[j]

    out = []
    for _ in range(q):
        a, b = int(data[p]), int(data[p + 1])
        p += 2
        out.append(str(d[a][b]) if d[a][b] != INF else "-1")
    print("\n".join(out))


main()
