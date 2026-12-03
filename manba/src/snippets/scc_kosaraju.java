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
        List<List<Integer>> g = new ArrayList<>(), rg = new ArrayList<>();
        for (int i = 0; i <= n; i++) {
            g.add(new ArrayList<>());
            rg.add(new ArrayList<>());
        }
        for (int i = 0; i < m; i++) {
            int a = ni(), b = ni();
            g.get(a).add(b);
            rg.get(b).add(a); // teskari graf
        }

        // 1-bosqich: chiqish vaqti bo'yicha tartib (iterativ DFS)
        boolean[] seen = new boolean[n + 1];
        int[] it = new int[n + 1], stack = new int[n + 1], order = new int[n];
        int cnt = 0;
        for (int s = 1; s <= n; s++) {
            if (seen[s]) continue;
            int top = 0;
            stack[top++] = s;
            seen[s] = true;
            while (top > 0) {
                int v = stack[top - 1];
                if (it[v] < g.get(v).size()) {
                    int to = g.get(v).get(it[v]++);
                    if (!seen[to]) {
                        seen[to] = true;
                        stack[top++] = to;
                    }
                } else {
                    order[cnt++] = v;
                    top--;
                }
            }
        }

        // 2-bosqich: teskari grafda, eng kech chiqqan uchdan boshlab
        int[] comp = new int[n + 1];
        int k = 0;
        for (int i = n - 1; i >= 0; i--) {
            int s = order[i];
            if (comp[s] != 0) continue;
            k++;
            int top = 0;
            stack[top++] = s;
            comp[s] = k;
            while (top > 0) {
                int v = stack[--top];
                for (int to : rg.get(v)) {
                    if (comp[to] == 0) {
                        comp[to] = k;
                        stack[top++] = to;
                    }
                }
            }
        }

        StringBuilder sb = new StringBuilder();
        sb.append(k).append('\n');
        for (int v = 1; v <= n; v++) sb.append(comp[v]).append(' ');
        System.out.println(sb.toString().trim());
    }
}
