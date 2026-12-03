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
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i <= n; i++) g.add(new ArrayList<>());
        int[] indeg = new int[n + 1];
        for (int i = 0; i < m; i++) {
            int a = ni(), b = ni();
            g.get(a).add(b);
            indeg[b]++;
        }

        ArrayDeque<Integer> q = new ArrayDeque<>();
        for (int v = 1; v <= n; v++) if (indeg[v] == 0) q.add(v);
        int[] best = new int[n + 1], par = new int[n + 1];
        Arrays.fill(best, -1); // -1: 1 dan yetib bo'lmaydi
        best[1] = 1;
        while (!q.isEmpty()) {
            int v = q.poll();
            for (int to : g.get(v)) {
                if (best[v] != -1 && best[v] + 1 > best[to]) {
                    best[to] = best[v] + 1;
                    par[to] = v;
                }
                if (--indeg[to] == 0) q.add(to);
            }
        }

        if (best[n] == -1) {
            System.out.println("IMPOSSIBLE");
            return;
        }
        int[] path = new int[best[n]];
        int cur = n;
        for (int i = best[n] - 1; i >= 0; i--) {
            path[i] = cur;
            cur = par[cur];
        }
        StringBuilder sb = new StringBuilder();
        sb.append(best[n]).append('\n');
        for (int v : path) sb.append(v).append(' ');
        System.out.println(sb.toString().trim());
    }
}
