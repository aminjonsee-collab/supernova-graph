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
            int a = ni(), b = ni(), w = ni(); // w = 0 yoki 1
            g.get(a).add(new int[]{b, w});
        }

        int[] dist = new int[n + 1];
        Arrays.fill(dist, Integer.MAX_VALUE);
        ArrayDeque<Integer> dq = new ArrayDeque<>();
        dist[1] = 0;
        dq.add(1);
        while (!dq.isEmpty()) {
            int v = dq.pollFirst();
            for (int[] e : g.get(v)) {
                int to = e[0], w = e[1];
                if (dist[v] + w < dist[to]) {
                    dist[to] = dist[v] + w;
                    if (w == 0) dq.addFirst(to); // 0-qirra: oldinga
                    else dq.addLast(to);         // 1-qirra: oxiriga
                }
            }
        }

        StringBuilder sb = new StringBuilder();
        for (int v = 1; v <= n; v++) {
            sb.append(dist[v] == Integer.MAX_VALUE ? -1 : dist[v]).append(' ');
        }
        System.out.println(sb.toString().trim());
    }
}
