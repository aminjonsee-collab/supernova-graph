import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    LOG = 30
    up = [[0] + [int(x) for x in data[2:2 + n]]]
    for j in range(1, LOG):
        prev = up[j - 1]
        up.append([prev[prev[v]] for v in range(n + 1)])

    p = 2 + n
    out = []
    for _ in range(q):
        x, k = int(data[p]), int(data[p + 1])
        p += 2
        j = 0
        while k:
            if k & 1:
                x = up[j][x]
            k >>= 1
            j += 1
        out.append(x)
    print("\n".join(map(str, out)))


main()
