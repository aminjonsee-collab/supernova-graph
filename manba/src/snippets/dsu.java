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

    static int[] parent, size;

    static int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]]; // yo'lni qisqartirish (halving)
            x = parent[x];
        }
        return x;
    }

    static boolean union(int a, int b) {
        a = find(a);
        b = find(b);
        if (a == b) return false;
        if (size[a] < size[b]) { int t = a; a = b; b = t; }
        parent[b] = a; // kichik daraxtni kattasiga ulaymiz
        size[a] += size[b];
        return true;
    }

    public static void main(String[] args) throws IOException {
        int n = ni(), m = ni();
        parent = new int[n + 1];
        size = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        int comps = n, best = 1;
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < m; i++) {
            int a = ni(), b = ni();
            if (union(a, b)) {
                comps--;
                best = Math.max(best, size[find(a)]);
            }
            sb.append(comps).append(' ').append(best).append('\n');
        }
        System.out.print(sb);
    }
}
