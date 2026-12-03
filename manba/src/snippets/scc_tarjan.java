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
    static int[] tin, low, comp;
    static boolean[] onStack;
    static ArrayDeque<Integer> stack = new ArrayDeque<>();
    static int timer = 0, k = 0;

    static void dfs(int v) {
        tin[v] = low[v] = ++timer;
        stack.push(v);
        onStack[v] = true;
        for (int to : g.get(v)) {
            if (tin[to] == 0) {
                dfs(to);
                low[v] = Math.min(low[v], low[to]);
            } else if (onStack[to]) {
                low[v] = Math.min(low[v], tin[to]);
            }
        }
        if (low[v] == tin[v]) { // v — komponentning "ildizi"
            k++;
            while (true) {
                int w = stack.pop();
                onStack[w] = false;
                comp[w] = k;
                if (w == v) break;
            }
        }
    }

    static void solve() throws IOException {
        int n = ni(), m = ni();
        for (int i = 0; i <= n; i++) g.add(new ArrayList<>());
        for (int i = 0; i < m; i++) g.get(ni()).add(ni());
        tin = new int[n + 1];
        low = new int[n + 1];
        comp = new int[n + 1];
        onStack = new boolean[n + 1];
        for (int v = 1; v <= n; v++) if (tin[v] == 0) dfs(v);

        StringBuilder sb = new StringBuilder();
        sb.append(k).append('\n');
        for (int v = 1; v <= n; v++) sb.append(comp[v]).append(' ');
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
