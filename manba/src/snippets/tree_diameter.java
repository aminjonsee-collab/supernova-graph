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

    static int n;
    static List<List<Integer>> g = new ArrayList<>();

    static int[] bfs(int s) {
        int[] dist = new int[n + 1];
        Arrays.fill(dist, -1);
        ArrayDeque<Integer> q = new ArrayDeque<>();
        dist[s] = 0;
        q.add(s);
        while (!q.isEmpty()) {
            int v = q.poll();
            for (int to : g.get(v)) {
                if (dist[to] == -1) {
                    dist[to] = dist[v] + 1;
                    q.add(to);
                }
            }
        }
        return dist;
    }

    static int farthest(int[] dist) {
        int best = 1;
        for (int v = 1; v <= n; v++) if (dist[v] > dist[best]) best = v;
        return best;
    }

    public static void main(String[] args) throws IOException {
        n = ni();
        for (int i = 0; i <= n; i++) g.add(new ArrayList<>());
        for (int i = 0; i < n - 1; i++) {
            int a = ni(), b = ni();
            g.get(a).add(b);
            g.get(b).add(a);
        }
        int a = farthest(bfs(1));  // 1 dan eng uzoq uch: diametrning bir uchi
        int[] da = bfs(a);
        System.out.println(da[farthest(da)]);
    }
}
