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

    static List<List<Integer>> g = new ArrayList<>();
    static int[] matchGirl; // qiz -> unga juftlangan o'g'il (0 = yo'q)
    static int[] visited;
    static int stamp = 0;

    static boolean tryKuhn(int boy) {
        for (int girl : g.get(boy)) {
            if (visited[girl] == stamp) continue;
            visited[girl] = stamp;
            // qiz bo'sh, yoki uning juftiga boshqa qiz topsa bo'ladi
            if (matchGirl[girl] == 0 || tryKuhn(matchGirl[girl])) {
                matchGirl[girl] = boy;
                return true;
            }
        }
        return false;
    }

    public static void main(String[] args) throws IOException {
        int n = ni(), m = ni(), k = ni();
        for (int i = 0; i <= n; i++) g.add(new ArrayList<>());
        for (int i = 0; i < k; i++) g.get(ni()).add(ni());
        matchGirl = new int[m + 1];
        visited = new int[m + 1];

        int result = 0;
        for (int boy = 1; boy <= n; boy++) {
            stamp++; // visited ni tozalash o'rniga yangi belgi
            if (tryKuhn(boy)) result++;
        }

        StringBuilder sb = new StringBuilder();
        sb.append(result).append('\n');
        for (int girl = 1; girl <= m; girl++) {
            if (matchGirl[girl] != 0) sb.append(matchGirl[girl]).append(' ').append(girl).append('\n');
        }
        System.out.print(sb);
    }
}
