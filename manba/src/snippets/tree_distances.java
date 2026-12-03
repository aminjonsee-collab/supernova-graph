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
        int n = ni();
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i <= n; i++) g.add(new ArrayList<>());
        for (int i = 0; i < n - 1; i++) {
            int a = ni(), b = ni();
            g.get(a).add(b);
            g.get(b).add(a);
        }

        // BFS tartibi: har uch o'z otasidan keyin keladi
        int[] order = new int[n], par = new int[n + 1], depth = new int[n + 1];
        int head = 0, tail = 0;
        order[tail++] = 1;
        par[1] = 0;
        while (head < tail) {
            int v = order[head++];
            for (int to : g.get(v)) {
                if (to != par[v]) {
                    par[to] = v;
                    depth[to] = depth[v] + 1;
                    order[tail++] = to;
                }
            }
        }

        long[] sub = new long[n + 1], ans = new long[n + 1];
        for (int i = n - 1; i >= 0; i--) { // pastdan yuqoriga: qism daraxt o'lchami
            int v = order[i];
            sub[v] += 1;
            if (par[v] != 0) sub[par[v]] += sub[v];
            ans[1] += depth[v];
        }
        for (int i = 1; i < n; i++) { // rerooting: ildizni otadan bolaga ko'chiramiz
            int v = order[i];
            ans[v] = ans[par[v]] + n - 2 * sub[v];
        }

        StringBuilder sb = new StringBuilder();
        for (int v = 1; v <= n; v++) sb.append(ans[v]).append(' ');
        System.out.println(sb.toString().trim());
    }
}
