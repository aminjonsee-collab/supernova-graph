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

        int[] order = new int[n], par = new int[n + 1];
        int head = 0, tail = 0;
        order[tail++] = 1;
        while (head < tail) {
            int v = order[head++];
            for (int to : g.get(v)) {
                if (to != par[v]) {
                    par[to] = v;
                    order[tail++] = to;
                }
            }
        }

        // free[v]: v juftlanmagan holda qism daraxtdagi eng ko'p juft
        // any[v]:  v istalgan holatda bo'lganda eng ko'p juft
        int[] free = new int[n + 1], any = new int[n + 1];
        for (int i = n - 1; i >= 0; i--) {
            int v = order[i];
            int bestGain = Integer.MIN_VALUE;
            for (int c : g.get(v)) {
                if (c == par[v]) continue;
                free[v] += any[c];
                bestGain = Math.max(bestGain, free[c] + 1 - any[c]); // v-c juftini olsak
            }
            any[v] = free[v] + Math.max(0, bestGain);
        }
        System.out.println(any[1]);
    }
}
