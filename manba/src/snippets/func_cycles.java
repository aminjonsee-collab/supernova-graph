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
        int[] next = new int[n + 1];
        for (int v = 1; v <= n; v++) next[v] = ni();

        int[] ans = new int[n + 1];
        int[] state = new int[n + 1]; // 0 yangi, 1 joriy yo'lda, 2 tayyor
        int[] path = new int[n + 1], idx = new int[n + 1];
        for (int s = 1; s <= n; s++) {
            if (state[s] != 0) continue;
            int len = 0, v = s;
            while (state[v] == 0) { // sikl yoki tayyor uchga yetguncha yuramiz
                state[v] = 1;
                idx[v] = len;
                path[len++] = v;
                v = next[v];
            }
            int stop = len;
            if (state[v] == 1) { // yangi sikl topildi
                int cycLen = len - idx[v];
                for (int i = idx[v]; i < len; i++) ans[path[i]] = cycLen;
                stop = idx[v];
            }
            for (int i = stop - 1; i >= 0; i--) ans[path[i]] = ans[next[path[i]]] + 1;
            for (int i = 0; i < len; i++) state[path[i]] = 2;
        }

        StringBuilder sb = new StringBuilder();
        for (int v = 1; v <= n; v++) sb.append(ans[v]).append(' ');
        System.out.println(sb.toString().trim());
    }
}
