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

    static long[] bit;
    static int n;

    static void add(int i, long x) {
        for (; i <= n; i += i & -i) bit[i] += x;
    }

    static long sum(int i) {
        long s = 0;
        for (; i > 0; i -= i & -i) s += bit[i];
        return s;
    }

    public static void main(String[] args) throws IOException {
        n = ni();
        int q = ni();
        long[] val = new long[n + 1];
        for (int i = 1; i <= n; i++) val[i] = nl();
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i <= n; i++) g.add(new ArrayList<>());
        for (int i = 0; i < n - 1; i++) {
            int a = ni(), b = ni();
            g.get(a).add(b);
            g.get(b).add(a);
        }

        // Euler tour: v ning qism daraxti = [tin[v], tout[v]] uzluksiz oraliq
        int[] tin = new int[n + 1], tout = new int[n + 1], par = new int[n + 1], it = new int[n + 1];
        int[] stack = new int[n + 1];
        int top = 0, timer = 0;
        stack[top++] = 1;
        tin[1] = ++timer;
        while (top > 0) {
            int v = stack[top - 1];
            if (it[v] < g.get(v).size()) {
                int to = g.get(v).get(it[v]++);
                if (to == par[v]) continue;
                par[to] = v;
                tin[to] = ++timer;
                stack[top++] = to;
            } else {
                tout[v] = timer;
                top--;
            }
        }

        bit = new long[n + 1];
        for (int v = 1; v <= n; v++) add(tin[v], val[v]);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int type = ni(), s = ni();
            if (type == 1) {
                long x = nl();
                add(tin[s], x - val[s]);
                val[s] = x;
            } else {
                sb.append(sum(tout[s]) - sum(tin[s] - 1)).append('\n');
            }
        }
        System.out.print(sb);
    }
}
