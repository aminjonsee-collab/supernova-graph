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
        for (int i = 0; i < m; i++) {
            int a = ni(), b = ni();
            g.get(a).add(b);
            g.get(b).add(a);
        }

        int[] dist = new int[n + 1], par = new int[n + 1];
        Arrays.fill(dist, -1);
        ArrayDeque<Integer> q = new ArrayDeque<>();
        dist[1] = 0;
        q.add(1);
        while (!q.isEmpty()) {
            int v = q.poll();
            for (int to : g.get(v)) {
                if (dist[to] == -1) {
                    dist[to] = dist[v] + 1;
                    par[to] = v;
                    q.add(to);
                }
            }
        }

        if (dist[n] == -1) {
            System.out.println("IMPOSSIBLE");
            return;
        }
        List<Integer> path = new ArrayList<>();
        for (int v = n; v != 1; v = par[v]) path.add(v);
        path.add(1);
        Collections.reverse(path);
        StringBuilder sb = new StringBuilder();
        sb.append(path.size()).append('\n');
        for (int v : path) sb.append(v).append(' ');
        System.out.println(sb.toString().trim());
    }
}
