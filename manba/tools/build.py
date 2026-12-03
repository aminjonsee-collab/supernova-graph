#!/usr/bin/env python3
"""Darslar (markdown), kod snippetlari, masalalar va lug'atdan site/assets/js/content.js ni yig'adi."""
import os, re, json, html, hashlib, urllib.parse, sys
import markdown
from pygments import highlight
from pygments.lexers import JavaLexer, PythonLexer
from pygments.formatters import HtmlFormatter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src')
# repozitoriyda manba/ papkasi sayt ildizida turadi; ish papkasida esa site/ alohida
SITE = os.path.dirname(ROOT) if os.path.basename(ROOT) == 'manba' else os.path.join(ROOT, 'site')
SKIP = ('manba/', '.git', 'README.md', '.nojekyll', 'sw.js', '404.html', 'LICENSE')
sys.path.insert(0, os.path.join(SRC, 'data'))
from problems import PROBLEMS, LINES, ORDER  # noqa: E402
from glossary import GLOSSARY  # noqa: E402

FMT = HtmlFormatter(nowrap=True)
MD_EXT = ['tables', 'fenced_code', 'sane_lists', 'attr_list']


def md(text):
    return markdown.markdown(text, extensions=MD_EXT, output_format='html5')


def md_inline(text):
    h = md(text).strip()
    if h.startswith('<p>') and h.endswith('</p>') and h.count('<p>') == 1:
        h = h[3:-4]
    return h


def slug(s):
    s = re.sub(r'<[^>]+>', '', s).lower()
    s = s.replace("'", '').replace('ʻ', '').replace('’', '')
    s = re.sub(r'[^a-z0-9]+', '-', s).strip('-')
    return s or 'bolim'


STYLED = {'k', 'kd', 'kn', 'kr', 'kc', 'kt', 'nf', 'nc', 's', 's1', 's2', 'sc', 'sa', 'mi', 'mf', 'mh', 'il', 'm', 'c', 'c1', 'cm', 'ch', 'cs', 'o', 'ow', 'nb', 'bp', 'na', 'nd'}
RAW = {}


def hl(code, lang):
    lex = JavaLexer() if lang == 'java' else PythonLexer()
    h = highlight(code, lex, FMT).rstrip('\n')
    # bezalmaydigan tokenlar uchun span larni olib tashlaymiz (fayl hajmi)
    h = re.sub(r'<span class="([\w-]+)">(.*?)</span>', lambda m: m.group(0) if m.group(1) in STYLED else m.group(2), h, flags=re.S)
    h = h.replace('<span class="s1">', '<span class="s">').replace('<span class="s2">', '<span class="s">').replace('<span class="c1">', '<span class="c">')
    return h


def code_block(name, spec_html=''):
    parts = []
    tabs = []
    for lang, ext, label in (('java', 'java', 'Java'), ('py', 'py', 'Python')):
        p = os.path.join(SRC, 'snippets', f'{name}.{ext}')
        if not os.path.exists(p):
            continue
        code = open(p, encoding='utf8').read().rstrip('\n')
        RAW[f'{name}.{lang}'] = code
        if lang == 'java' and '// #io' in code:
            a = code.index('    // #io')
            b = code.index('    // #end') + len('    // #end')
            before = code[:a].rstrip('\n')
            io = code[a:b].replace('    // #io\n', '').replace('\n    // #end', '')
            after = code[b:].lstrip('\n')
            body = (f'<pre><code>{hl(before, lang)}</code></pre>'
                    f'<details class="io"><summary>Kiritish: BufferedReader + StringTokenizer (ochish)</summary><pre><code>{hl(io, lang)}</code></pre></details>'
                    f'<pre><code>{hl(after, lang)}</code></pre>')
        else:
            body = f'<pre><code>{hl(code, lang)}</code></pre>'
        tabs.append(f'<button class="tab" type="button" data-lang="{lang}" aria-selected="false">{label}</button>')
        parts.append(f'<div class="code-body hl" data-lang="{lang}" data-key="{name}.{lang}">{body}</div>')
    if not parts:
        raise SystemExit('snippet topilmadi: ' + name)
    spec = f'<div class="code-spec">{spec_html}</div>' if spec_html else ''
    return (f'<div class="code" data-multi><div class="code-head">{"".join(tabs)}<span class="sp"></span>'
            f'<button class="act" type="button" data-copy>Nusxalash</button></div>{"".join(parts)}{spec}</div>')


VIZ_ICON = ('<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 34 L24 14 L38 30" fill="none" stroke="var(--s-cur)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
            '<circle cx="10" cy="34" r="6" fill="var(--ink)"/><circle cx="24" cy="14" r="6" fill="var(--s-cur)" stroke="var(--ink)" stroke-width="2.5"/>'
            '<circle cx="38" cy="30" r="6" fill="var(--card)" stroke="var(--ink)" stroke-width="2.5"/></svg>')


def viz_card(algo, text):
    return (f'<div class="viz-card">{VIZ_ICON}<div><b>Vizualizatorda ko\'ring</b><span>{md_inline(text)}</span></div>'
            f'<a class="btn" href="#/viz/{algo}">Ochish</a></div>')


NOTE_T = {'tuzoq': 'Tuzoq', 'maslahat': 'Maslahat', 'olimp': 'Olimpiada patterni', 'misol': 'Misol', 'isbot': 'Isbot'}


def parse_quiz(block):
    qs = []
    for chunk in re.split(r'\n\s*\n', block.strip()):
        q, opts, ans, exp = None, [], -1, ''
        for line in chunk.strip().split('\n'):
            if line.startswith('? '):
                q = md_inline(line[2:])
            elif line.startswith('+ '):
                ans = len(opts); opts.append(md_inline(line[2:]))
            elif line.startswith('- '):
                opts.append(md_inline(line[2:]))
            elif line.startswith('= '):
                exp = md_inline(line[2:])
            elif line.strip():
                raise SystemExit('quiz format: ' + line)
        if q is None or ans < 0 or not exp or len(opts) < 2:
            raise SystemExit('quiz to\'liq emas: ' + chunk[:80])
        qs.append({'q': q, 'opts': opts, 'ans': ans, 'exp': exp})
    return qs


def render_body(body, ctx):
    ph = {}

    def put(h):
        k = f'PHX{len(ph)}XPH'
        ph[k] = h
        return f'\n\n{k}\n\n'

    def callout(m):
        kind, title, inner = m.group(1), (m.group(2) or '').strip(), m.group(3)
        inner_html = render_body(inner, ctx)
        t = html.escape(title) if title else NOTE_T[kind]
        if kind == 'isbot':
            return put(f'<details class="isbot"><summary>{t}</summary><div class="isbot-b">{inner_html}</div></details>')
        return put(f'<div class="note {kind}"><span class="note-t">{t}</span>{inner_html}</div>')

    body = re.sub(r'^:::(tuzoq|maslahat|olimp|misol|isbot)([^\n]*)\n(.*?)\n:::\s*$', callout, body, flags=re.S | re.M)
    body = re.sub(r'^```formula\n(.*?)\n```\s*$', lambda m: put(f'<div class="formula">{html.escape(m.group(1))}</div>'), body, flags=re.S | re.M)
    body = re.sub(r'^```text\n(.*?)\n```\s*$', lambda m: put(f'<pre class="plain">{html.escape(m.group(1))}</pre>'), body, flags=re.S | re.M)

    def code_dir(m):
        name, spec = m.group(1), (m.group(2) or '').strip()
        ctx['snippets'].add(name)
        return put(code_block(name, md_inline(spec) if spec else ''))
    body = re.sub(r'^@code (\w+)(?: +(.*))?$', code_dir, body, flags=re.M)
    body = re.sub(r'^@viz (\w+) +(.*)$', lambda m: put(viz_card(m.group(1), m.group(2))), body, flags=re.M)
    out = md(body)
    for k, v in ph.items():
        out = out.replace(f'<p>{k}</p>', v).replace(k, v)
    return out


def build_lesson(path):
    text = open(path, encoding='utf8').read()
    m = re.match(r'^---\n(.*?)\n---\n(.*)$', text, re.S)
    meta = {}
    for line in m.group(1).split('\n'):
        k, v = line.split(':', 1)
        meta[k.strip()] = v.strip()
    body = m.group(2)
    quiz = []
    qm = re.search(r'^```quiz\n(.*?)\n```\s*$', body, re.S | re.M)
    if qm:
        quiz = parse_quiz(qm.group(1))
        body = body[:qm.start()] + body[qm.end():]
    ctx = {'snippets': set()}
    h = render_body(body, ctx)
    toc = []
    used = set()

    def h2(mm):
        t = mm.group(1)
        s = slug(t)
        while s in used:
            s += '-2'
        used.add(s)
        toc.append({'id': s, 'text': re.sub(r'<[^>]+>', '', html.unescape(t))})
        return f'<h2 id="{s}">{t}</h2>'
    h = re.sub(r'<h2>(.*?)</h2>', h2, h)
    split = lambda k: [x.strip() for x in meta.get(k, '').split(',') if x.strip()]
    plain = re.sub(r'<[^>]+>', ' ', h)
    return {
        'id': meta['id'], 'station': meta['station'], 'title': meta['title'], 'short': meta.get('short', meta['station']),
        'sub': meta['sub'], 'line': meta['line'], 'level': int(meta['level']), 'time': int(meta['time']),
        'prereq': split('prereq'), 'algos': split('algos'), 'problems': split('problems'),
        'keys': meta.get('keys', ''), 'html': h, 'toc': toc, 'quiz': quiz, 'words': len(plain.split()),
        '_snips': sorted(ctx['snippets']),
    }


def problems_data():
    out = []
    for p in PROBLEMS:
        pid, src, code, title, diff, note = p
        if src == 'CSES':
            url, short = f'https://cses.fi/problemset/task/{code}', f'CSES {code}'
        elif src == 'Codeforces':
            mm = re.match(r'(\d+)([A-Z]\d?)', code)
            url, short = f'https://codeforces.com/problemset/problem/{mm.group(1)}/{mm.group(2)}', f'CF {code}'
        else:
            sl = re.sub(r'[^a-z0-9]+', '-', title.lower().replace("'", '')).strip('-')
            url, short = f'https://leetcode.com/problems/{sl}/', f'LC {code}'
        dd = {'Easy': 'Oson', 'Medium': "O'rta", 'Hard': 'Qiyin'}.get(str(diff), str(diff) if diff else '')
        out.append({'id': pid, 'src': src, 'srcShort': short, 'title': title, 'url': url, 'diff': dd, 'note': note})
    return out


def templates_html():
    with open(os.path.join(SRC, 'templates.md'), encoding='utf8') as f:
        body = f.read()
    ctx = {'snippets': set()}
    return render_body(body, ctx), ctx['snippets']


def main():
    lessons = []
    for lid in ORDER:
        p = os.path.join(SRC, 'lessons', lid + '.md')
        if not os.path.exists(p):
            print('YO\'Q:', lid)
            continue
        lessons.append(build_lesson(p))
    probs = problems_data()
    pids = {p['id'] for p in probs}
    used_snips = set()
    for l in lessons:
        for x in l['problems']:
            if x not in pids:
                raise SystemExit(f"{l['id']}: noma'lum masala {x}")
        used_snips |= set(l.pop('_snips'))
    tpl, tsn = templates_html()
    used_snips |= tsn
    all_snips = {os.path.splitext(f)[0] for f in os.listdir(os.path.join(SRC, 'snippets'))}
    unused = all_snips - used_snips
    lines = [{'id': a, 'name': b, 'desc': c} for a, b, c in LINES]
    content = {'lines': lines, 'lessons': lessons, 'problems': probs, 'glossary': [{'uz': a, 'en': b, 'def': md_inline(c)} for a, b, c in GLOSSARY], 'templates': tpl, 'raw': RAW}
    js = '/* avtomatik yig\'ilgan: tools/build.py */\nglobalThis.GA = globalThis.GA || {};\nGA.CONTENT = ' + json.dumps(content, ensure_ascii=False, separators=(',', ':')) + ';\n'
    open(os.path.join(SITE, 'assets', 'js', 'content.js'), 'w', encoding='utf8').write(js)
    # service worker: fayllar ro'yxati va versiya
    files = []
    for dp, dns, fs in os.walk(SITE):
        dns[:] = [d for d in dns if d not in ('manba', '.git') and not d.startswith('.')]
        for f in fs:
            rel = os.path.relpath(os.path.join(dp, f), SITE).replace(os.sep, '/')
            if rel.startswith(SKIP) or rel.startswith('.'):
                continue
            files.append(rel)
    files.sort()
    hsh = hashlib.sha1()
    for f in files:
        hsh.update(open(os.path.join(SITE, f), 'rb').read())
    ver = hsh.hexdigest()[:10]
    sw = open(os.path.join(ROOT, 'tools', 'sw.template.js'), encoding='utf8').read()
    sw = sw.replace('__VERSION__', ver).replace('__FILES__', json.dumps(['./'] + files, indent=2))
    open(os.path.join(SITE, 'sw.js'), 'w', encoding='utf8').write(sw)
    words = sum(l['words'] for l in lessons)
    print(f'darslar: {len(lessons)}, so\'zlar: {words}, savollar: {sum(len(l["quiz"]) for l in lessons)}, masalalar: {len(probs)}, lug\'at: {len(GLOSSARY)}, sw versiya: {ver}')
    for l in lessons:
        print(f"  {l['id']:12s} {l['words']:5d} so'z  {len(l['quiz']):2d} savol  {len(l['problems']):2d} masala  toc={len(l['toc'])}")
    if unused:
        print('ishlatilmagan snippetlar:', sorted(unused))


if __name__ == '__main__':
    main()
