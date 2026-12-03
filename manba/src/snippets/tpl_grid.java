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

    static final int[] DR = {-1, 1, 0, 0};
    static final int[] DC = {0, 0, -1, 1};

    public static void main(String[] args) throws IOException {
        int n = ni(), m = ni();
        char[][] g = new char[n][];
        for (int i = 0; i < n; i++) g[i] = next().toCharArray();

        boolean[][] seen = new boolean[n][m];
        int rooms = 0;
        ArrayDeque<int[]> st = new ArrayDeque<>();
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) {
                if (g[i][j] != '.' || seen[i][j]) continue;
                rooms++;
                seen[i][j] = true;
                st.push(new int[]{i, j});
                while (!st.isEmpty()) {
                    int[] c = st.pop();
                    for (int d = 0; d < 4; d++) {
                        int r = c[0] + DR[d], k = c[1] + DC[d];
                        if (r < 0 || r >= n || k < 0 || k >= m) continue; // chegaradan chiqmaslik
                        if (g[r][k] != '.' || seen[r][k]) continue;
                        seen[r][k] = true;
                        st.push(new int[]{r, k});
                    }
                }
            }
        System.out.println(rooms);
    }
}
