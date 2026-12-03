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

        long[] dist = new long[n + 1];
        Arrays.fill(dist, Long.MAX_VALUE);
        PriorityQueue<long[]> pq = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        dist[1] = 0;
        pq.add(new long[]{0, 1});
        while (!pq.isEmpty()) {
            long[] top = pq.poll();
            long d = top[0];
            int v = (int) top[1];
            if (d != dist[v]) continue; // eskirgan yozuv
            for (int[] e : g.get(v)) {
                int to = e[0];
                long nd = d + e[1];
                if (nd < dist[to]) {
                    dist[to] = nd;
                    pq.add(new long[]{nd, to});
                }
            }
        }

        StringBuilder sb = new StringBuilder();
        for (int v = 1; v <= n; v++) sb.append(dist[v]).append(' ');
        System.out.println(sb.toString().trim());
    }
}
