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
        int[] deg = new int[n + 1];
        for (int i = 0; i < m; i++) {
            int a = ni(), b = ni();
            g.get(a).add(new int[]{b, i});
            g.get(b).add(new int[]{a, i});
            deg[a]++;
            deg[b]++;
        }
        for (int v = 1; v <= n; v++) {
            if (deg[v] % 2 == 1) { // toq darajali uch bo'lsa, sikl yo'q
                System.out.println("IMPOSSIBLE");
                return;
            }
        }

        // Hierholzer: chiqish qirrasi qolmagan uch javobga yoziladi
        boolean[] used = new boolean[m];
        int[] ptr = new int[n + 1];
        ArrayDeque<Integer> stack = new ArrayDeque<>();
        List<Integer> path = new ArrayList<>();
        stack.push(1);
        while (!stack.isEmpty()) {
            int v = stack.peek();
            List<int[]> adj = g.get(v);
            while (ptr[v] < adj.size() && used[adj.get(ptr[v])[1]]) ptr[v]++;
            if (ptr[v] == adj.size()) {
                path.add(v);
                stack.pop();
            } else {
                int[] e = adj.get(ptr[v]);
                used[e[1]] = true;
                stack.push(e[0]);
            }
        }

        if (path.size() != m + 1) { // ba'zi qirralar 1 bilan bog'lanmagan
            System.out.println("IMPOSSIBLE");
            return;
        }
        StringBuilder sb = new StringBuilder();
        for (int v : path) sb.append(v).append(' ');
        System.out.println(sb.toString().trim());
    }
}
