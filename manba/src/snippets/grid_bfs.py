import sys
from collections import deque


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    g = data[2:2 + n]
    start = end = -1
    for i in range(n):
        for j in range(m):
            if g[i][j] == "A":
                start = i * m + j
            if g[i][j] == "B":
                end = i * m + j

    dr = [-1, 1, 0, 0]
    dc = [0, 0, -1, 1]
    name = "UDLR"
    how = [-1] * (n * m)
    seen = [False] * (n * m)
    seen[start] = True
    q = deque([start])
    while q:
        cur = q.popleft()
        r, c = divmod(cur, m)
        for d in range(4):
            nr, nc = r + dr[d], c + dc[d]
            if nr < 0 or nr >= n or nc < 0 or nc >= m:
                continue
            nid = nr * m + nc
            if g[nr][nc] == "#" or seen[nid]:
                continue
            seen[nid] = True
            how[nid] = d
            q.append(nid)

    if not seen[end]:
        print("NO")
        return
    path = []
    cur = end
    while cur != start:
        d = how[cur]
        path.append(name[d])
        r, c = divmod(cur, m)
        cur = (r - dr[d]) * m + (c - dc[d])
    path.reverse()
    print("YES")
    print(len(path))
    print("".join(path))


main()
