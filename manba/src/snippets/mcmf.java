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

    static int cnt = 0;
    static int[] head, nxt, to;
    static long[] cap, cost;

    static void addEdge(int a, int b, long c, long w) {
        to[cnt] = b; cap[cnt] = c; cost[cnt] = w; nxt[cnt] = head[a]; head[a] = cnt++;
        to[cnt] = a; cap[cnt] = 0; cost[cnt] = -w; nxt[cnt] = head[b]; head[b] = cnt++;
    }

    public static void main(String[] args) throws IOException {
        int n = ni(), m = ni();
        head = new int[n + 1];
        Arrays.fill(head, -1);
        nxt = new int[2 * m];
        to = new int[2 * m];
        cap = new long[2 * m];
        cost = new long[2 * m];
        for (int i = 0; i < m; i++) addEdge(ni(), ni(), nl(), nl());

        int s = 1, t = n;
        long flow = 0, total = 0;
        long[] dist = new long[n + 1];
        int[] prevEdge = new int[n + 1];
        boolean[] inQueue = new boolean[n + 1];
        while (true) {
            // SPFA: qoldiq tarmoqda narx bo'yicha eng qisqa yo'l
            Arrays.fill(dist, Long.MAX_VALUE);
            dist[s] = 0;
            ArrayDeque<Integer> q = new ArrayDeque<>();
            q.add(s);
            inQueue[s] = true;
            while (!q.isEmpty()) {
                int v = q.poll();
                inQueue[v] = false;
                for (int e = head[v]; e != -1; e = nxt[e]) {
                    if (cap[e] > 0 && dist[v] + cost[e] < dist[to[e]]) {
                        dist[to[e]] = dist[v] + cost[e];
                        prevEdge[to[e]] = e;
                        if (!inQueue[to[e]]) {
                            inQueue[to[e]] = true;
                            q.add(to[e]);
                        }
                    }
                }
            }
            if (dist[t] == Long.MAX_VALUE) break;

            long push = Long.MAX_VALUE;
            for (int v = t; v != s; v = to[prevEdge[v] ^ 1]) push = Math.min(push, cap[prevEdge[v]]);
            for (int v = t; v != s; v = to[prevEdge[v] ^ 1]) {
                cap[prevEdge[v]] -= push;
                cap[prevEdge[v] ^ 1] += push;
            }
            flow += push;
            total += push * dist[t];
        }
        System.out.println(flow + " " + total);
    }
}
