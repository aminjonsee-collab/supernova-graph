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
        int[] ea = new int[m], eb = new int[m];
        long[] ew = new long[m];
        for (int i = 0; i < m; i++) {
            ea[i] = ni();
            eb[i] = ni();
            ew[i] = nl();
        }

        // hamma dist = 0: go'yo barcha uchlarga 0 vaznli qirra bor (virtual manba)
        long[] dist = new long[n + 1];
        int[] par = new int[n + 1];
        int last = -1;
        for (int round = 0; round < n; round++) {
            last = -1;
            for (int i = 0; i < m; i++) {
                if (dist[ea[i]] + ew[i] < dist[eb[i]]) {
                    dist[eb[i]] = dist[ea[i]] + ew[i];
                    par[eb[i]] = ea[i];
                    last = eb[i];
                }
            }
        }

        if (last == -1) {
            System.out.println("NO");
            return;
        }
        int x = last;
        for (int i = 0; i < n; i++) x = par[x]; // endi x aniq siklning ichida
        List<Integer> cyc = new ArrayList<>();
        int cur = x;
        do {
            cyc.add(cur);
            cur = par[cur];
        } while (cur != x);
        cyc.add(x);
        Collections.reverse(cyc);
        StringBuilder sb = new StringBuilder("YES\n");
        for (int v : cyc) sb.append(v).append(' ');
        System.out.println(sb.toString().trim());
    }
}
