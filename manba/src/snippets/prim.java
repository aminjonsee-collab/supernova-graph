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
            g.get(b).add(new int[]{a, w});
        }

        boolean[] inTree = new boolean[n + 1];
        PriorityQueue<int[]> pq = new PriorityQueue<>((x, y) -> Integer.compare(x[0], y[0]));
        pq.add(new int[]{0, 1}); // {qirra vazni, uch}
        long total = 0;
        int taken = 0;
        while (!pq.isEmpty()) {
            int[] top = pq.poll();
            int v = top[1];
            if (inTree[v]) continue;
            inTree[v] = true;
            total += top[0];
            taken++;
            for (int[] e : g.get(v)) {
                if (!inTree[e[0]]) pq.add(new int[]{e[1], e[0]});
            }
        }
        System.out.println(taken == n ? String.valueOf(total) : "IMPOSSIBLE");
    }
}
