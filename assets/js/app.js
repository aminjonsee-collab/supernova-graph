/* Ilova: marshrutlash, qidiruv, mavzu (yorug'/qorong'i), offlayn */
(function () {
  'use strict';
  const GA = globalThis.GA;
  const { esc, store, icons: I } = GA.ui;
  const main = document.getElementById('main');
  let current = '', currentKey = '';

  function setNav(route) {
    document.querySelectorAll('.nav a').forEach((a) => {
      const r = a.dataset.route;
      const on = r === route || (r === 'darslar' && route === 'dars');
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  function route() {
    const raw = location.hash.replace(/^#\/?/, '');
    const [pathPart, query] = raw.split('?');
    const parts = pathPart.split('/').filter(Boolean);
    const params = new URLSearchParams(query || '');
    const name = parts[0] || '';
    if (current === 'viz' && GA.Viz.unmount) GA.Viz.unmount();
    const scrollTarget = parts[0] === 'dars' ? parts[2] : null;
    const key = name + '/' + (parts[1] || '');
    const same = name === 'dars' && key === currentKey;
    current = name;
    currentKey = key;
    setNav(name || 'home');
    document.body.dataset.page = name || 'home';
    if (!same) {
      switch (name) {
        case '': GA.Pages.home(main); document.title = 'Graf Metro — graf algoritmlari'; break;
        case 'darslar': GA.Pages.lessonList(main); document.title = 'Darslar — Graf Metro'; break;
        case 'dars': {
          GA.Pages.lesson(main, parts[1]);
          const l = GA.CONTENT.lessons.find((x) => x.id === parts[1]);
          document.title = (l ? l.title : 'Dars') + ' — Graf Metro';
          break;
        }
        case 'viz': params.algo = parts[1]; GA.Viz.mount(main, params); document.title = 'Vizualizator — Graf Metro'; break;
        case 'masalalar': GA.Pages.problems(main); document.title = 'Masalalar — Graf Metro'; break;
        case 'tanlash': GA.Pages.chooser(main); document.title = 'Qaysi algoritm? — Graf Metro'; break;
        case 'shablonlar': GA.Pages.templates(main); document.title = 'Shablonlar — Graf Metro'; break;
        case 'lugat': GA.Pages.glossary(main); document.title = "Lug'at — Graf Metro"; break;
        default: GA.Pages.notFound(main);
      }
    }
    if (scrollTarget) {
      const el = document.getElementById(scrollTarget);
      if (el) setTimeout(() => el.scrollIntoView(), same ? 0 : 30);
    } else if (!same) {
      const hashTarget = name === 'darslar' && location.hash.split('#')[2];
      if (hashTarget) setTimeout(() => { const el = document.getElementById(hashTarget); if (el) el.scrollIntoView(); }, 30);
      else window.scrollTo(0, 0);
    }
    if (name !== 'viz') main.focus({ preventScroll: true });
  }

  /* ---------- qidiruv ---------- */
  let index = null;
  function buildIndex() {
    const C = GA.CONTENT, out = [];
    const color = (line) => `var(--l-${line})`;
    for (const l of C.lessons) {
      out.push({ t: l.title, s: 'Dars', href: `#/dars/${l.id}`, c: color(l.line), k: (l.title + ' ' + l.station + ' ' + l.sub + ' ' + l.keys).toLowerCase() });
      for (const h of l.toc) out.push({ t: h.text, s: l.station, href: `#/dars/${l.id}/${h.id}`, c: color(l.line), k: (h.text + ' ' + l.station).toLowerCase() });
    }
    for (const a of Object.values(GA.ALGOS)) out.push({ t: a.name + ' — vizualizator', s: a.title, href: `#/viz/${a.id}`, c: 'var(--ink)', k: (a.name + ' ' + a.title + ' vizual').toLowerCase() });
    for (const p of C.problems) out.push({ t: p.title, s: p.srcShort, href: p.url, ext: true, c: 'var(--ink-3)', k: (p.title + ' ' + p.srcShort + ' ' + p.src).toLowerCase() });
    for (const g of C.glossary) out.push({ t: g.uz + ' (' + g.en + ')', s: "Lug'at", href: '#/lugat', c: 'var(--ink-3)', k: (g.uz + ' ' + g.en).toLowerCase() });
    return out;
  }
  function openSearch() {
    index = index || buildIndex();
    const ov = document.getElementById('search');
    ov.hidden = false;
    const inp = ov.querySelector('input'), res = ov.querySelector('.search-res');
    let sel = 0, items = [];
    const draw = () => {
      const q = inp.value.trim().toLowerCase();
      const words = q.split(/\s+/).filter(Boolean);
      items = (q ? index.filter((x) => words.every((w) => x.k.includes(w))) : index.filter((x) => x.s === 'Dars')).slice(0, 40);
      sel = Math.min(sel, Math.max(0, items.length - 1));
      res.innerHTML = items.length ? items.map((x, i) => `<li><a href="${esc(x.href)}" ${x.ext ? 'target="_blank" rel="noopener"' : ''} aria-selected="${i === sel}"><span class="sw" style="background:${x.c}"></span><span>${esc(x.t)}</span><small>${esc(x.s)}</small></a></li>`).join('')
        : '<li class="empty">Hech narsa topilmadi. Boshqa so\'z bilan urinib ko\'ring.</li>';
    };
    inp.value = ''; draw(); inp.focus();
    inp.oninput = () => { sel = 0; draw(); };
    inp.onkeydown = (e) => {
      if (e.key === 'ArrowDown') { sel = Math.min(items.length - 1, sel + 1); draw(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { sel = Math.max(0, sel - 1); draw(); e.preventDefault(); }
      else if (e.key === 'Enter' && items[sel]) { const a = res.querySelectorAll('a')[sel]; close(); a.click(); }
      else if (e.key === 'Escape') close();
    };
    const close = () => { ov.hidden = true; };
    ov.onclick = (e) => { if (e.target === ov || e.target.closest('a')) close(); };
  }

  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    store.set('theme', t);
    document.getElementById('themeBtn').innerHTML = t === 'dark' ? I.sun : I.moon;
    document.getElementById('themeBtn').setAttribute('aria-label', t === 'dark' ? "Yorug' mavzu" : "Qorong'i mavzu");
    const m = document.querySelector('meta[name=theme-color]');
    if (m) m.content = t === 'dark' ? '#0d1524' : '#f2f4f1';
  }

  function init() {
    const theme = store.get('theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.getElementById('searchBtn').insertAdjacentHTML('afterbegin', I.search);
    document.getElementById('themeBtn').addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
    setTheme(theme);
    document.getElementById('searchBtn').addEventListener('click', openSearch);
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
      else if (e.key === '/' && !e.target.closest('input, textarea, select')) { e.preventDefault(); openSearch(); }
    });
    window.addEventListener('hashchange', route);
    route();
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  }
  init();
})();
