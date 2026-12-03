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

    static int n, cnt = 0;
    static int[] head, nxt, to, level, it;
    static long[] cap;

    static void addEdge(int a, int b, long c) {
        to[cnt] = b; cap[cnt] = c; nxt[cnt] = head[a]; head[a] = cnt++;
        to[cnt] = a; cap[cnt] = 0; nxt[cnt] = head[b]; head[b] = cnt++; // teskari qirra: e ^ 1
    }

    static boolean bfs(int s, int t) {
        Arrays.fill(level, -1);
        ArrayDeque<Integer> q = new ArrayDeque<>();
        level[s] = 0;
        q.add(s);
        while (!q.isEmpty()) {
            int v = q.poll();
            for (int e = head[v]; e != -1; e = nxt[e]) {
                if (cap[e] > 0 && level[to[e]] == -1) {
                    level[to[e]] = level[v] + 1;
                    q.add(to[e]);
                }
            }
        }
        return level[t] != -1;
    }

    static long dfs(int v, int t, long f) {
        if (v == t) return f;
        for (; it[v] != -1; it[v] = nxt[it[v]]) {
            int e = it[v];
            if (cap[e] > 0 && level[to[e]] == level[v] + 1) {
                long pushed = dfs(to[e], t, Math.min(f, cap[e]));
                if (pushed > 0) {
                    cap[e] -= pushed;
                    cap[e ^ 1] += pushed;
                    return pushed;
                }
            }
        }
        return 0;
    }

    public static void main(String[] args) throws IOException {
        n = ni();
        int m = ni();
        head = new int[n + 1];
        Arrays.fill(head, -1);
        nxt = new int[2 * m];
        to = new int[2 * m];
        cap = new long[2 * m];
        level = new int[n + 1];
        it = new int[n + 1];
        for (int i = 0; i < m; i++) addEdge(ni(), ni(), nl());

        long flow = 0;
        while (bfs(1, n)) { // qatlamli graf qur
            it = head.clone();
            long f;
            while ((f = dfs(1, n, Long.MAX_VALUE)) > 0) flow += f; // to'siq oqim
        }
        System.out.println(flow);
    }
}
