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

    static int n, k;
    static List<List<Integer>> g = new ArrayList<>();
    static boolean[] removed;
    static int[] sub, par, cnt, queue, dep;
    static long answer = 0;

    // v joylashgan komponentning BFS tartibini queue ga yozadi, uzunligini qaytaradi
    static int collect(int v) {
        int h = 0, t = 0;
        queue[t++] = v;
        par[v] = 0;
        while (h < t) {
            int x = queue[h++];
            for (int to : g.get(x)) {
                if (to != par[x] && !removed[to]) {
                    par[to] = x;
                    queue[t++] = to;
                }
            }
        }
        return t;
    }

    static int findCentroid(int v) {
        int total = collect(v);
        for (int i = total - 1; i >= 0; i--) {
            int x = queue[i];
            sub[x] = 1;
            for (int to : g.get(x)) if (to != par[x] && !removed[to]) sub[x] += sub[to];
        }
        int c = v;
        while (true) { // kattaroq bola bo'lsa, unga tushamiz
            int next = -1;
            for (int to : g.get(c)) {
                if (to != par[c] && !removed[to] && sub[to] * 2 > total) next = to;
            }
            if (next == -1) return c;
            c = next;
        }
    }

    public static void main(String[] args) throws IOException {
        n = ni();
        k = ni();
        for (int i = 0; i <= n; i++) g.add(new ArrayList<>());
        for (int i = 0; i < n - 1; i++) {
            int a = ni(), b = ni();
            g.get(a).add(b);
            g.get(b).add(a);
        }
        removed = new boolean[n + 1];
        sub = new int[n + 1];
        par = new int[n + 1];
        cnt = new int[n + 1];
        queue = new int[n + 1];
        dep = new int[n + 1];
        int[] depths = new int[n + 1];

        ArrayDeque<Integer> work = new ArrayDeque<>();
        work.push(1);
        while (!work.isEmpty()) {
            int c = findCentroid(work.pop());
            removed[c] = true;
            cnt[0] = 1;
            int maxDep = 0;
            for (int child : g.get(c)) {
                if (removed[child]) continue;
                // child qism daraxtidagi chuqurliklar (c gacha masofa)
                int m = 0, h = 0;
                queue[m++] = child;
                par[child] = c;
                dep[child] = 1;
                while (h < m) {
                    int x = queue[h++];
                    if (dep[x] >= k) continue;
                    for (int to : g.get(x)) {
                        if (to != par[x] && !removed[to]) {
                            par[to] = x;
                            dep[to] = dep[x] + 1;
                            queue[m++] = to;
                        }
                    }
                }
                for (int i = 0; i < m; i++) {
                    int d = dep[queue[i]];
                    depths[i] = d;
                    if (d <= k) answer += cnt[k - d]; // oldingi bolalar bilan juftlar
                }
                for (int i = 0; i < m; i++) {
                    if (depths[i] <= k) {
                        cnt[depths[i]]++;
                        maxDep = Math.max(maxDep, depths[i]);
                    }
                }
            }
            for (int d = 0; d <= maxDep; d++) cnt[d] = 0;
            for (int child : g.get(c)) if (!removed[child]) work.push(child);
        }
        System.out.println(answer);
    }
}
