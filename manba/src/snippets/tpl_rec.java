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

    static List<List<Integer>> g = new ArrayList<>();
    static int[] sub;

    static void dfs(int v, int p) { // rekursiv DFS: qism daraxt o'lchami
        sub[v] = 1;
        for (int to : g.get(v)) {
            if (to == p) continue;
            dfs(to, v);
            sub[v] += sub[to];
        }
    }

    static void solve() throws IOException {
        int n = ni();
        for (int i = 0; i <= n; i++) g.add(new ArrayList<>());
        for (int i = 0; i < n - 1; i++) {
            int a = ni(), b = ni();
            g.get(a).add(b);
            g.get(b).add(a);
        }
        sub = new int[n + 1];
        dfs(1, 0);
        StringBuilder sb = new StringBuilder();
        for (int v = 1; v <= n; v++) sb.append(sub[v]).append(' ');
        System.out.println(sb.toString().trim());
    }

    public static void main(String[] args) throws Exception {
        // standart stek ~10^4 chuqurlikda tugaydi; alohida oqimga 256 MB stek beramiz
        Thread t = new Thread(null, () -> {
            try { solve(); } catch (IOException e) { throw new RuntimeException(e); }
        }, "main", 1 << 28);
        t.start();
        t.join();
    }
}
