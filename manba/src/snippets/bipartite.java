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

        int[] side = new int[n + 1]; // 0 = hali bo'yalmagan, 1 yoki 2
        ArrayDeque<Integer> q = new ArrayDeque<>();
        for (int s = 1; s <= n; s++) {
            if (side[s] != 0) continue;
            side[s] = 1;
            q.add(s);
            while (!q.isEmpty()) {
                int v = q.poll();
                for (int to : g.get(v)) {
                    if (side[to] == 0) {
                        side[to] = 3 - side[v];
                        q.add(to);
                    } else if (side[to] == side[v]) {
                        System.out.println("IMPOSSIBLE");
                        return;
                    }
                }
            }
        }

        StringBuilder sb = new StringBuilder();
        for (int v = 1; v <= n; v++) sb.append(side[v]).append(' ');
        System.out.println(sb.toString().trim());
    }
}
