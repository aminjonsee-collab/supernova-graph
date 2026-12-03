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
        int clauses = ni(), vars = ni();
        int N = 2 * vars; // 2i: x_i rost, 2i+1: x_i yolg'on
        List<List<Integer>> g = new ArrayList<>(), rg = new ArrayList<>();
        for (int i = 0; i < N; i++) {
            g.add(new ArrayList<>());
            rg.add(new ArrayList<>());
        }
        for (int i = 0; i < clauses; i++) {
            String s1 = next();
            int a = ni() - 1;
            String s2 = next();
            int b = ni() - 1;
            int x = 2 * a + (s1.equals("+") ? 0 : 1);
            int y = 2 * b + (s2.equals("+") ? 0 : 1);
            // (x yoki y)  =>  (!x -> y) va (!y -> x)
            g.get(x ^ 1).add(y);
            g.get(y ^ 1).add(x);
            rg.get(y).add(x ^ 1);
            rg.get(x).add(y ^ 1);
        }

        // Kosaraju: komponentlar topologik tartibda raqamlanadi
        boolean[] seen = new boolean[N];
        int[] it = new int[N], stack = new int[N], order = new int[N];
        int cnt = 0;
        for (int s = 0; s < N; s++) {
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
        int[] comp = new int[N];
        Arrays.fill(comp, -1);
        int k = 0;
        for (int i = N - 1; i >= 0; i--) {
            int s = order[i];
            if (comp[s] != -1) continue;
            int top = 0;
            stack[top++] = s;
            comp[s] = k;
            while (top > 0) {
                int v = stack[--top];
                for (int to : rg.get(v)) {
                    if (comp[to] == -1) {
                        comp[to] = k;
                        stack[top++] = to;
                    }
                }
            }
            k++;
        }

        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < vars; i++) {
            if (comp[2 * i] == comp[2 * i + 1]) {
                System.out.println("IMPOSSIBLE");
                return;
            }
            // topologik tartibda keyinroq kelgan literalni rost qilamiz
            sb.append(comp[2 * i] > comp[2 * i + 1] ? "+ " : "- ");
        }
        System.out.println(sb.toString().trim());
    }
}
