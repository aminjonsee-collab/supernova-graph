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
        List<List<int[]>> g = new ArrayList<>();
        for (int i = 0; i <= n; i++) g.add(new ArrayList<>());
        for (int i = 0; i < m; i++) {
            int a = ni(), b = ni(), w = ni();
            g.get(a).add(new int[]{b, w});
        }

        // holat: (uch, kupon ishlatildimi). dist[used][v]
        long[][] dist = new long[2][n + 1];
        for (long[] row : dist) Arrays.fill(row, Long.MAX_VALUE);
        PriorityQueue<long[]> pq = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        dist[0][1] = 0;
        pq.add(new long[]{0, 1, 0});
        while (!pq.isEmpty()) {
            long[] top = pq.poll();
            long d = top[0];
            int v = (int) top[1], used = (int) top[2];
            if (d != dist[used][v]) continue;
            for (int[] e : g.get(v)) {
                int to = e[0], w = e[1];
                if (d + w < dist[used][to]) {
                    dist[used][to] = d + w;
                    pq.add(new long[]{d + w, to, used});
                }
                if (used == 0 && d + w / 2 < dist[1][to]) {
                    dist[1][to] = d + w / 2;
                    pq.add(new long[]{d + w / 2, to, 1});
                }
            }
        }
        System.out.println(Math.min(dist[0][n], dist[1][n]));
    }
}
