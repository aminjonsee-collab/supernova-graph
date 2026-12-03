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
        int n = ni(), q = ni();
        final int LOG = 30; // k <= 10^9 < 2^30
        int[][] up = new int[LOG][n + 1];
        for (int v = 1; v <= n; v++) up[0][v] = ni();
        for (int j = 1; j < LOG; j++)
            for (int v = 1; v <= n; v++)
                up[j][v] = up[j - 1][up[j - 1][v]]; // 2^j = 2^(j-1) + 2^(j-1)

        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int x = ni(), k = ni();
            for (int j = 0; j < LOG; j++) {
                if ((k >> j & 1) == 1) x = up[j][x];
            }
            sb.append(x).append('\n');
        }
        System.out.print(sb);
    }
}
