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
        int n = ni(), m = ni(), q = ni();
        final long INF = Long.MAX_VALUE / 4;
        long[][] d = new long[n + 1][n + 1];
        for (int i = 1; i <= n; i++) {
            Arrays.fill(d[i], INF);
            d[i][i] = 0;
        }
        for (int i = 0; i < m; i++) {
            int a = ni(), b = ni();
            long w = nl();
            if (w < d[a][b]) { // parallel qirralardan eng arzonini olamiz
                d[a][b] = w;
                d[b][a] = w;
            }
        }

        for (int k = 1; k <= n; k++)      // k tashqarida bo'lishi shart!
            for (int i = 1; i <= n; i++)
                for (int j = 1; j <= n; j++)
                    if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];

        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int a = ni(), b = ni();
            sb.append(d[a][b] >= INF ? -1 : d[a][b]).append('\n');
        }
        System.out.print(sb);
    }
}
