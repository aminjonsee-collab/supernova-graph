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

        boolean[] seen = new boolean[n + 1];
        List<Integer> leaders = new ArrayList<>(); // har komponentdan bittadan uch
        ArrayDeque<Integer> stack = new ArrayDeque<>();
        for (int s = 1; s <= n; s++) {
            if (seen[s]) continue;
            leaders.add(s);
            seen[s] = true;
            stack.push(s);
            while (!stack.isEmpty()) {
                int v = stack.pop();
                for (int to : g.get(v)) {
                    if (!seen[to]) {
                        seen[to] = true;
                        stack.push(to);
                    }
                }
            }
        }

        StringBuilder sb = new StringBuilder();
        sb.append(leaders.size() - 1).append('\n');
        for (int i = 1; i < leaders.size(); i++) {
            sb.append(leaders.get(i - 1)).append(' ').append(leaders.get(i)).append('\n');
        }
        System.out.print(sb);
    }
}
