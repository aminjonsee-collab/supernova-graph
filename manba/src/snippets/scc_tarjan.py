import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = [[] for _ in range(n + 1)]
    for i in range(m):
        g[int(data[2 + 2 * i])].append(int(data[3 + 2 * i]))

    tin = [0] * (n + 1)
    low = [0] * (n + 1)
    comp = [0] * (n + 1)
    on_stack = [False] * (n + 1)
    it = [0] * (n + 1)
    st = []
    timer = k = 0
    for s in range(1, n + 1):
        if tin[s]:
            continue
        timer += 1
        tin[s] = low[s] = timer
        st.append(s)
        on_stack[s] = True
        call = [s]  # rekursiya o'rniga chaqiruvlar steki
        while call:
            v = call[-1]
            if it[v] < len(g[v]):
                to = g[v][it[v]]
                it[v] += 1
                if not tin[to]:
                    timer += 1
                    tin[to] = low[to] = timer
                    st.append(to)
                    on_stack[to] = True
                    call.append(to)
                elif on_stack[to]:
                    low[v] = min(low[v], tin[to])
            else:
                call.pop()
                if call:
                    low[call[-1]] = min(low[call[-1]], low[v])
                if low[v] == tin[v]:
                    k += 1
                    while True:
                        w = st.pop()
                        on_stack[w] = False
                        comp[w] = k
                        if w == v:
                            break

    print(k)
    print(" ".join(map(str, comp[1:])))


main()
