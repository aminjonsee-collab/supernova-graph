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

    static final int LOG = 18; // 2^18 > 2*10^5
    static int[][] up;
    static int[] depth;

    static int lca(int a, int b) {
        if (depth[a] < depth[b]) { int t = a; a = b; b = t; }
        int diff = depth[a] - depth[b];
        for (int j = 0; j < LOG; j++) {
            if ((diff >> j & 1) == 1) a = up[j][a]; // a ni b bilan bir xil chuqurlikka
        }
        if (a == b) return a;
        for (int j = LOG - 1; j >= 0; j--) {
            if (up[j][a] != up[j][b]) { // ajdodlar farq qilsa, sakraymiz
                a = up[j][a];
                b = up[j][b];
            }
        }
        return up[0][a];
    }

    public static void main(String[] args) throws IOException {
        int n = ni(), q = ni();
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i <= n; i++) g.add(new ArrayList<>());
        for (int i = 0; i < n - 1; i++) {
            int a = ni(), b = ni();
            g.get(a).add(b);
            g.get(b).add(a);
        }

        up = new int[LOG][n + 1];
        depth = new int[n + 1];
        ArrayDeque<Integer> bfs = new ArrayDeque<>();
        boolean[] seen = new boolean[n + 1];
        bfs.add(1);
        seen[1] = true;
        up[0][1] = 1; // ildizning otasi o'zi
        while (!bfs.isEmpty()) {
            int v = bfs.poll();
            for (int to : g.get(v)) {
                if (!seen[to]) {
                    seen[to] = true;
                    up[0][to] = v;
                    depth[to] = depth[v] + 1;
                    bfs.add(to);
                }
            }
        }
        for (int j = 1; j < LOG; j++)
            for (int v = 1; v <= n; v++)
                up[j][v] = up[j - 1][up[j - 1][v]];

        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int a = ni(), b = ni();
            sb.append(depth[a] + depth[b] - 2 * depth[lca(a, b)]).append('\n');
        }
        System.out.print(sb);
    }
}
