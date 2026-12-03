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
    order = [1]
    for v in order:
        for to in g[v]:
            if to != par[v]:
                par[to] = v
                order.append(to)

    free = [0] * (n + 1)  # v juftlanmagan
    any_ = [0] * (n + 1)  # v istalgan holatda
    for v in reversed(order):
        best_gain = 0
        for c in g[v]:
            if c == par[v]:
                continue
            free[v] += any_[c]
            best_gain = max(best_gain, free[c] + 1 - any_[c])
        any_[v] = free[v] + best_gain
    print(any_[1])


main()
