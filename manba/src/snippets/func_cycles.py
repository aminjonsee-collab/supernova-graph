import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    nxt = [0] + [int(x) for x in data[1:1 + n]]

    ans = [0] * (n + 1)
    state = [0] * (n + 1)  # 0 yangi, 1 joriy yo'lda, 2 tayyor
    pos = [0] * (n + 1)
    for s in range(1, n + 1):
        if state[s]:
            continue
        path = []
        v = s
        while state[v] == 0:
            state[v] = 1
            pos[v] = len(path)
            path.append(v)
            v = nxt[v]
        stop = len(path)
        if state[v] == 1:
            cyc_len = len(path) - pos[v]
            for u in path[pos[v]:]:
                ans[u] = cyc_len
            stop = pos[v]
        for i in range(stop - 1, -1, -1):
            ans[path[i]] = ans[nxt[path[i]]] + 1
        for u in path:
            state[u] = 2
    print(" ".join(map(str, ans[1:])))


main()
