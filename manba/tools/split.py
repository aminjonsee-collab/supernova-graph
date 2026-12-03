import sys, os, re
IO = '''    // #io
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
    // #end'''
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for fn in sys.argv[1:]:
    s = open(fn, encoding='utf8').read()
    parts = re.split(r'^@@@ (\S+)\n', s, flags=re.M)
    for i in range(1, len(parts), 2):
        path, body = parts[i], parts[i + 1]
        body = body.rstrip('\n') + '\n'
        body = body.replace('    //@IO', IO)
        full = os.path.join(root, path)
        os.makedirs(os.path.dirname(full), exist_ok=True)
        open(full, 'w', encoding='utf8').write(body)
        print('wrote', path)
