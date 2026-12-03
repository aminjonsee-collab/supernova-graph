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

    static List<List<Integer>> g = new ArrayList<>();
    static int[] tin, low;
    static boolean[] cut;
    static int timer = 0;

    static void dfs(int v, int p) {
        tin[v] = low[v] = ++timer;
        int children = 0;
        for (int to : g.get(v)) {
            if (to == p) continue;
            if (tin[to] != 0) {
                low[v] = Math.min(low[v], tin[to]);
            } else {
                dfs(to, v);
                low[v] = Math.min(low[v], low[to]);
                children++;
                if (p != 0 && low[to] >= tin[v]) cut[v] = true;
            }
        }
        if (p == 0 && children > 1) cut[v] = true; // ildiz uchun alohida qoida
    }

    static void solve() throws IOException {
        int n = ni(), m = ni();
        for (int i = 0; i <= n; i++) g.add(new ArrayList<>());
        for (int i = 0; i < m; i++) {
            int a = ni(), b = ni();
            g.get(a).add(b);
            g.get(b).add(a);
        }
        tin = new int[n + 1];
        low = new int[n + 1];
        cut = new boolean[n + 1];
        for (int v = 1; v <= n; v++) if (tin[v] == 0) dfs(v, 0);

        List<Integer> res = new ArrayList<>();
        for (int v = 1; v <= n; v++) if (cut[v]) res.add(v);
        StringBuilder sb = new StringBuilder();
        sb.append(res.size()).append('\n');
        for (int v : res) sb.append(v).append(' ');
        System.out.println(sb.toString().trim());
    }

    public static void main(String[] args) throws Exception {
        Thread t = new Thread(null, () -> {
            try { solve(); } catch (IOException e) { throw new RuntimeException(e); }
        }, "main", 1 << 28);
        t.start();
        t.join();
    }
}
