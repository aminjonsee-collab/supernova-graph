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
        final long MOD = 1_000_000_007L;
        int n = ni(), m = ni();
        List<List<int[]>> g = new ArrayList<>();
        for (int i = 0; i <= n; i++) g.add(new ArrayList<>());
        for (int i = 0; i < m; i++) {
            int a = ni(), b = ni(), w = ni();
            g.get(a).add(new int[]{b, w});
        }

        long[] dist = new long[n + 1], cnt = new long[n + 1];
        int[] minE = new int[n + 1], maxE = new int[n + 1];
        Arrays.fill(dist, Long.MAX_VALUE);
        PriorityQueue<long[]> pq = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        dist[1] = 0;
        cnt[1] = 1;
        pq.add(new long[]{0, 1});
        while (!pq.isEmpty()) {
            long[] top = pq.poll();
            long d = top[0];
            int v = (int) top[1];
            if (d != dist[v]) continue;
            for (int[] e : g.get(v)) {
                int to = e[0];
                long nd = d + e[1];
                if (nd < dist[to]) { // yangi, qisqaroq yo'l: hammasini qayta yozamiz
                    dist[to] = nd;
                    cnt[to] = cnt[v];
                    minE[to] = minE[v] + 1;
                    maxE[to] = maxE[v] + 1;
                    pq.add(new long[]{nd, to});
                } else if (nd == dist[to]) { // yana bitta eng qisqa yo'l
                    cnt[to] = (cnt[to] + cnt[v]) % MOD;
                    minE[to] = Math.min(minE[to], minE[v] + 1);
                    maxE[to] = Math.max(maxE[to], maxE[v] + 1);
                }
            }
        }
        System.out.println(dist[n] + " " + cnt[n] + " " + minE[n] + " " + maxE[n]);
    }
}
