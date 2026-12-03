import sys
import threading


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    g = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        a = int(data[1 + 2 * i])
        b = int(data[2 + 2 * i])
        g[a].append(b)
        g[b].append(a)
    sub = [1] * (n + 1)

    def dfs(v, p):
        for to in g[v]:
            if to != p:
                dfs(to, v)
                sub[v] += sub[to]

    dfs(1, 0)
    print(" ".join(map(str, sub[1:])))


sys.setrecursionlimit(1 << 20)
threading.stack_size(1 << 27)  # 128 MB: chuqur rekursiya uchun
t = threading.Thread(target=main)
t.start()
t.join()
