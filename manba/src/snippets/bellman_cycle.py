import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    edges = []
    p = 2
    for _ in range(m):
        edges.append((int(data[p]), int(data[p + 1]), int(data[p + 2])))
        p += 3

    dist = [0] * (n + 1)  # virtual manba: hamma uch 0 dan boshlaydi
    par = [0] * (n + 1)
    last = -1
    for _ in range(n):
        last = -1
        for a, b, w in edges:
            if dist[a] + w < dist[b]:
                dist[b] = dist[a] + w
                par[b] = a
                last = b

    if last == -1:
        print("NO")
        return
    x = last
    for _ in range(n):
        x = par[x]
    cyc = [x]
    cur = par[x]
    while cur != x:
        cyc.append(cur)
        cur = par[cur]
    cyc.append(x)
    cyc.reverse()
    print("YES")
    print(" ".join(map(str, cyc)))


main()
