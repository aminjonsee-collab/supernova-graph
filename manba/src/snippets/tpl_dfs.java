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

        int[] tin = new int[n + 1], tout = new int[n + 1], par = new int[n + 1], it = new int[n + 1];
        int[] stack = new int[n + 1];
        int timer = 0;
        for (int s = 1; s <= n; s++) {
            if (tin[s] != 0) continue;
            int top = 0;
            stack[top++] = s;
            tin[s] = ++timer;            // KIRISH: s ga birinchi marta keldik
            while (top > 0) {
                int v = stack[top - 1];
                if (it[v] < g.get(v).size()) {
                    int to = g.get(v).get(it[v]++);
                    if (tin[to] == 0) {
                        par[to] = v;
                        tin[to] = ++timer;   // KIRISH: to
                        stack[top++] = to;
                    }
                } else {
                    tout[v] = ++timer;       // CHIQISH: v ning barcha bolalari tugadi
                    top--;
                }
            }
        }

        StringBuilder sb = new StringBuilder();
        for (int v = 1; v <= n; v++) sb.append(tin[v]).append(' ').append(tout[v]).append('\n');
        System.out.print(sb);
    }
}
