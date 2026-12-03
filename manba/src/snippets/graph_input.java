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
        int[] eu = new int[m], ev = new int[m];
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i <= n; i++) g.add(new ArrayList<>());
        for (int i = 0; i < m; i++) {
            eu[i] = ni();
            ev[i] = ni();
            g.get(eu[i]).add(ev[i]);
            g.get(ev[i]).add(eu[i]);
        }

        // CSR: v ning qo'shnilari adj[start[v] .. start[v+1]-1] oralig'ida
        int[] start = new int[n + 2];
        for (int i = 0; i < m; i++) {
            start[eu[i] + 1]++;
            start[ev[i] + 1]++;
        }
        for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
        int[] adj = new int[2 * m];
        int[] pos = start.clone();
        for (int i = 0; i < m; i++) {
            adj[pos[eu[i]]++] = ev[i];
            adj[pos[ev[i]]++] = eu[i];
        }

        StringBuilder sb = new StringBuilder();
        for (int v = 1; v <= n; v++) {
            sb.append(start[v + 1] - start[v]);
            for (int j = start[v]; j < start[v + 1]; j++) sb.append(' ').append(adj[j]);
            sb.append('\n');
        }
        System.out.print(sb);
    }
}
