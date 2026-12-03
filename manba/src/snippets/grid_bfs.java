import java.io.*;
import java.util.*;

public class Main {
    // #io
    static BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    static int ni() throws IOException {
        return Integer.parseInt(next());
    }

    static long nl() throws IOException {
        return Long.parseLong(next());
    }
    // #end

    public static void main(String[] args) throws IOException {
        int n = ni(), m = ni();
        char[][] g = new char[n][];
        int start = -1, end = -1;
        for (int i = 0; i < n; i++) {
            g[i] = next().toCharArray();
            for (int j = 0; j < m; j++) {
                if (g[i][j] == 'A') start = i * m + j;
                if (g[i][j] == 'B') end = i * m + j;
            }
        }

        int[] dr = {-1, 1, 0, 0}, dc = {0, 0, -1, 1};
        char[] name = {'U', 'D', 'L', 'R'};
        int[] how = new int[n * m]; // qaysi yo'nalish bilan kelganmiz
        Arrays.fill(how, -1);
        boolean[] seen = new boolean[n * m];
        ArrayDeque<Integer> q = new ArrayDeque<>();
        seen[start] = true;
        q.add(start);
        while (!q.isEmpty()) {
            int cur = q.poll();
            int r = cur / m, c = cur % m;
            for (int d = 0; d < 4; d++) {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;
                int id = nr * m + nc;
                if (g[nr][nc] == '#' || seen[id]) continue;
                seen[id] = true;
                how[id] = d;
                q.add(id);
            }
        }

        if (!seen[end]) {
            System.out.println("NO");
            return;
        }
        StringBuilder path = new StringBuilder();
        for (int cur = end; cur != start; ) {
            int d = how[cur];
            path.append(name[d]);
            cur = (cur / m - dr[d]) * m + (cur % m - dc[d]);
        }
        path.reverse();
        System.out.println("YES\n" + path.length() + "\n" + path);
    }
}
