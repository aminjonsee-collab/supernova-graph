import sys


def main():
    data = sys.stdin.buffer.read().split()
    pos = 0

    def nxt():
        nonlocal pos
        pos += 1
        return int(data[pos - 1])

    n, m = nxt(), nxt()
    g = [[] for _ in range(n + 1)]  # g[v]: (qo'shni, vazn)
    for _ in range(m):
        a, b, w = nxt(), nxt(), nxt()
        g[a].append((b, w))
        g[b].append((a, w))  # yo'naltirilgan grafda bu qatorni o'chiring

    total = 0
    for v in range(1, n + 1):
        for to, w in g[v]:
            total += w
    out = [str(total // 2)]  # javoblarni ro'yxatga yig'ib, bir marta chiqaring
    sys.stdout.write("\n".join(out) + "\n")


main()
