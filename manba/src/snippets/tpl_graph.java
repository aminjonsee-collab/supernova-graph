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

    static PrintWriter out = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));

    public static void main(String[] args) throws IOException {
        int n = ni(), m = ni();
        List<List<int[]>> g = new ArrayList<>(); // g.get(v): {qo'shni, vazn}
        for (int i = 0; i <= n; i++) g.add(new ArrayList<>());
        for (int i = 0; i < m; i++) {
            int a = ni(), b = ni(), w = ni();
            g.get(a).add(new int[]{b, w});
            g.get(b).add(new int[]{a, w}); // yo'naltirilgan grafda bu qatorni o'chiring
        }

        long total = 0;
        for (int v = 1; v <= n; v++)
            for (int[] e : g.get(v)) total += e[1];
        out.println(total / 2); // misol: barcha qirralar vaznlari yig'indisi

        out.flush(); // PrintWriter oxirida flush qilinmasa, javob chiqmaydi
    }
}
