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

    static List<List<int[]>> g = new ArrayList<>(); // {qo'shni, qirra raqami}
    static int[] tin, low;
    static int timer = 0;
    static List<int[]> bridges = new ArrayList<>();

    static void dfs(int v, int parentEdge) {
        tin[v] = low[v] = ++timer;
        for (int[] e : g.get(v)) {
            int to = e[0], id = e[1];
            if (id == parentEdge) continue; // kelgan qirradan qaytmaymiz
            if (tin[to] != 0) {
                low[v] = Math.min(low[v], tin[to]); // orqaga qirra
            } else {
                dfs(to, id);
                low[v] = Math.min(low[v], low[to]);
                if (low[to] > tin[v]) bridges.add(new int[]{v, to});
            }
        }
    }

    static void solve() throws IOException {
        int n = ni(), m = ni();
        for (int i = 0; i <= n; i++) g.add(new ArrayList<>());
        for (int i = 0; i < m; i++) {
            int a = ni(), b = ni();
            g.get(a).add(new int[]{b, i});
            g.get(b).add(new int[]{a, i});
        }
        tin = new int[n + 1];
        low = new int[n + 1];
        for (int v = 1; v <= n; v++) if (tin[v] == 0) dfs(v, -1);

        StringBuilder sb = new StringBuilder();
        sb.append(bridges.size()).append('\n');
        for (int[] b : bridges) sb.append(b[0]).append(' ').append(b[1]).append('\n');
        System.out.print(sb);
    }

    public static void main(String[] args) throws Exception {
        // chuqur rekursiya uchun katta stek (256 MB)
        Thread t = new Thread(null, () -> {
            try { solve(); } catch (IOException e) { throw new RuntimeException(e); }
        }, "main", 1 << 28);
        t.start();
        t.join();
    }
}
