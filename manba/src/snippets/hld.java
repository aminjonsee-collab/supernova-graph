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

    static int n, size;
    static int[] seg;

    static void update(int i, int x) {
        i += size;
        seg[i] = x;
        for (i >>= 1; i > 0; i >>= 1) seg[i] = Math.max(seg[2 * i], seg[2 * i + 1]);
    }

    static int query(int l, int r) { // [l, r] oraliqda maksimum
        int res = 0;
        for (l += size, r += size + 1; l < r; l >>= 1, r >>= 1) {
            if ((l & 1) == 1) res = Math.max(res, seg[l++]);
            if ((r & 1) == 1) res = Math.max(res, seg[--r]);
        }
        return res;
    }

    public static void main(String[] args) throws IOException {
        n = ni();
        int q = ni();
        int[] val = new int[n + 1];
        for (int i = 1; i <= n; i++) val[i] = ni();
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i <= n; i++) g.add(new ArrayList<>());
        for (int i = 0; i < n - 1; i++) {
            int a = ni(), b = ni();
            g.get(a).add(b);
            g.get(b).add(a);
        }

        int[] par = new int[n + 1], depth = new int[n + 1], sub = new int[n + 1];
        int[] heavy = new int[n + 1], order = new int[n];
        int h = 0, t = 0;
        order[t++] = 1;
        while (h < t) {
            int v = order[h++];
            for (int to : g.get(v)) {
                if (to != par[v]) {
                    par[to] = v;
                    depth[to] = depth[v] + 1;
                    order[t++] = to;
                }
            }
        }
        for (int i = n - 1; i >= 0; i--) {
            int v = order[i];
            sub[v]++;
            if (par[v] != 0) {
                sub[par[v]] += sub[v];
                if (heavy[par[v]] == 0 || sub[v] > sub[heavy[par[v]]]) heavy[par[v]] = v;
            }
        }

        // og'ir bola darhol otadan keyin keladi: har zanjir uzluksiz oraliq
        int[] headOf = new int[n + 1], pos = new int[n + 1];
        int[] stack = new int[n];
        int top = 0, cur = 0;
        stack[top++] = 1;
        headOf[1] = 1;
        while (top > 0) {
            int v = stack[--top];
            pos[v] = cur++;
            for (int to : g.get(v)) {
                if (to != par[v] && to != heavy[v]) {
                    headOf[to] = to; // yengil bola yangi zanjir boshlaydi
                    stack[top++] = to;
                }
            }
            if (heavy[v] != 0) {
                headOf[heavy[v]] = headOf[v];
                stack[top++] = heavy[v]; // oxirgi qo'shildi: birinchi chiqadi
            }
        }

        size = 1;
        while (size < n) size <<= 1;
        seg = new int[2 * size];
        for (int v = 1; v <= n; v++) update(pos[v], val[v]);

        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int type = ni(), a = ni(), b = ni();
            if (type == 1) {
                update(pos[a], b);
                continue;
            }
            int res = 0;
            while (headOf[a] != headOf[b]) {
                if (depth[headOf[a]] < depth[headOf[b]]) { int x = a; a = b; b = x; }
                res = Math.max(res, query(pos[headOf[a]], pos[a]));
                a = par[headOf[a]];
            }
            if (depth[a] > depth[b]) { int x = a; a = b; b = x; }
            res = Math.max(res, query(pos[a], pos[b]));
            sb.append(res).append(' ');
        }
        System.out.println(sb.toString().trim());
    }
}
