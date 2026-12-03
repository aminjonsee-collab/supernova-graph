import sys


def main():
    sys.setrecursionlimit(10000)
    data = sys.stdin.buffer.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    g = [[] for _ in range(n + 1)]
    for i in range(k):
        g[int(data[3 + 2 * i])].append(int(data[4 + 2 * i]))

    match_girl = [0] * (m + 1)
    visited = [0] * (m + 1)

    def try_kuhn(boy, stamp):
        for girl in g[boy]:
            if visited[girl] == stamp:
                continue
            visited[girl] = stamp
            if match_girl[girl] == 0 or try_kuhn(match_girl[girl], stamp):
                match_girl[girl] = boy
                return True
        return False

    result = 0
    for boy in range(1, n + 1):
        if try_kuhn(boy, boy):
            result += 1

    out = [str(result)]
    for girl in range(1, m + 1):
        if match_girl[girl]:
            out.append(str(match_girl[girl]) + " " + str(girl))
    print("\n".join(out))


main()
