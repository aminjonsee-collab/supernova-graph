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
        for (int i = 0; i < m; i++) g.get(ni()).add(ni());

        // 0 = oq (ko'rilmagan), 1 = kulrang (stekda), 2 = qora (tugagan)
        int[] color = new int[n + 1], par = new int[n + 1], it = new int[n + 1];
        int[] stack = new int[n + 1];
        for (int s = 1; s <= n; s++) {
            if (color[s] != 0) continue;
            int top = 0;
            stack[top++] = s;
            color[s] = 1;
            while (top > 0) {
                int v = stack[top - 1];
                if (it[v] < g.get(v).size()) {
                    int to = g.get(v).get(it[v]++);
                    if (color[to] == 0) {
                        color[to] = 1;
                        par[to] = v;
                        stack[top++] = to;
                    } else if (color[to] == 1) { // orqaga qirra: sikl topildi
                        List<Integer> cyc = new ArrayList<>();
                        for (int cur = v; cur != to; cur = par[cur]) cyc.add(cur);
                        cyc.add(to);
                        Collections.reverse(cyc);
                        cyc.add(to);
                        StringBuilder sb = new StringBuilder();
                        sb.append(cyc.size()).append('\n');
                        for (int x : cyc) sb.append(x).append(' ');
                        System.out.println(sb.toString().trim());
                        return;
                    }
                } else {
                    color[v] = 2;
                    top--;
                }
            }
        }
        System.out.println("IMPOSSIBLE");
    }
}
