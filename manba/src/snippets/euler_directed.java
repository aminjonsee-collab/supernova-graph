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
        int[] in = new int[n + 1], out = new int[n + 1];
        for (int i = 0; i < m; i++) {
            int a = ni(), b = ni();
            g.get(a).add(b);
            out[a]++;
            in[b]++;
        }
        boolean ok = out[1] - in[1] == 1 && in[n] - out[n] == 1;
        for (int v = 2; v < n; v++) if (in[v] != out[v]) ok = false;

        List<Integer> path = new ArrayList<>();
        if (ok) {
            int[] ptr = new int[n + 1];
            ArrayDeque<Integer> stack = new ArrayDeque<>();
            stack.push(1);
            while (!stack.isEmpty()) {
                int v = stack.peek();
                if (ptr[v] == g.get(v).size()) {
                    path.add(v);
                    stack.pop();
                } else {
                    stack.push(g.get(v).get(ptr[v]++));
                }
            }
            Collections.reverse(path); // yo'naltirilgan grafda teskari tartibda yig'iladi
        }
        if (!ok || path.size() != m + 1) {
            System.out.println("IMPOSSIBLE");
            return;
        }
        StringBuilder sb = new StringBuilder();
        for (int v : path) sb.append(v).append(' ');
        System.out.println(sb.toString().trim());
    }
}
