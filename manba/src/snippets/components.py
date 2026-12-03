import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = [[] for _ in range(n + 1)]
    for i in range(m):
        a = int(data[2 + 2 * i])
        b = int(data[3 + 2 * i])
        g[a].append(b)
        g[b].append(a)

    seen = [False] * (n + 1)
    leaders = []
    for s in range(1, n + 1):
        if seen[s]:
            continue
        leaders.append(s)
        seen[s] = True
        stack = [s]
        while stack:
            v = stack.pop()
            for to in g[v]:
                if not seen[to]:
                    seen[to] = True
                    stack.append(to)

    out = [str(len(leaders) - 1)]
    for i in range(1, len(leaders)):
        out.append(str(leaders[i - 1]) + " " + str(leaders[i]))
    print("\n".join(out))


main()
