import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    g = data[2:2 + n]
    DR = (-1, 1, 0, 0)
    DC = (0, 0, -1, 1)

    seen = [[False] * m for _ in range(n)]
    rooms = 0
    for i in range(n):
        for j in range(m):
            if g[i][j] != "." or seen[i][j]:
                continue
            rooms += 1
            seen[i][j] = True
            st = [(i, j)]
            while st:
                r, c = st.pop()
                for d in range(4):
                    nr, nc = r + DR[d], c + DC[d]
                    if 0 <= nr < n and 0 <= nc < m and g[nr][nc] == "." and not seen[nr][nc]:
                        seen[nr][nc] = True
                        st.append((nr, nc))
    print(rooms)


main()
