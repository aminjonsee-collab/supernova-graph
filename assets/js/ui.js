/* Umumiy yordamchilar: DOM, saqlash, belgilar (ikonkalar) */
(function () {
  'use strict';
  const GA = (globalThis.GA = globalThis.GA || {});

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const store = {
    get(k, d) {
      try { const v = localStorage.getItem('gm.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; }
    },
    set(k, v) { try { localStorage.setItem('gm.' + k, JSON.stringify(v)); } catch (e) { /* xotira to'la yoki yopiq */ } },
  };

  let toastTimer = 0;
  function toast(msg, actionText, action) {
    let t = document.querySelector('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.hidden = false;
    if (actionText) {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = actionText;
      b.addEventListener('click', () => { t.hidden = true; action(); });
      t.appendChild(b);
    }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (t.hidden = true), actionText ? 6000 : 2200);
  }

  async function copy(text) {
    try { await navigator.clipboard.writeText(text); toast('Nusxa olindi'); }
    catch (e) {
      const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast('Nusxa olindi'); } catch (e2) { toast("Nusxalab bo'lmadi"); }
      ta.remove();
    }
  }

  const P = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const icons = {
    play: P('<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>'),
    pause: P('<path d="M8 5v14M16 5v14" stroke-width="3"/>'),
    prev: P('<path d="M15 6l-6 6 6 6"/>'),
    next: P('<path d="M9 6l6 6-6 6"/>'),
    first: P('<path d="M17 6l-6 6 6 6M7 6v12"/>'),
    last: P('<path d="M7 6l6 6-6 6M17 6v12"/>'),
    move: P('<path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>'),
    node: P('<circle cx="12" cy="12" r="7"/><path d="M12 9v6M9 12h6"/>'),
    edge: P('<circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="6" r="2.5"/><path d="M7 16L17 8"/>'),
    trash: P('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
    fit: P('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
    plus: P('<path d="M12 5v14M5 12h14"/>'),
    minus: P('<path d="M5 12h14"/>'),
    text: P('<path d="M4 6h16M4 12h10M4 18h13"/>'),
    link: P('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
    sun: P('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    moon: P('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>'),
    search: P('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),
    graph: P('<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="8" r="2.5"/><circle cx="9" cy="18" r="2.5"/><path d="M8.3 7l7.4.6M7 8.3l1.4 7.3M16.6 10.1l-6 6"/>'),
    list: P('<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01" stroke-width="2.4"/>'),
    route: P('<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.5"/>'),
    code: P('<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>'),
    book: P('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>'),
    check: P('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    ext: P('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
    shuffle: P('<path d="M4 7h3.5c4 0 5 10 9 10H20M17 14l3 3-3 3M4 17h3.5c1.5 0 2.5-1.2 3.3-2.8M17 4l3 3-3 3M13.3 9.8C14.1 8.2 15 7 16.5 7H20"/>'),
    layout: P('<circle cx="12" cy="5" r="2.2"/><circle cx="5" cy="18" r="2.2"/><circle cx="19" cy="18" r="2.2"/><path d="M11 7l-5 9M13 7l5 9M7.5 18h9"/>'),
    download: P('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),
    upload: P('<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>'),
    eye: P('<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  };

  GA.ui = { esc, store, toast, copy, icons };

  /* progress */
  GA.progress = {
    done() { return store.get('done', {}); },
    isDone(id) { return !!store.get('done', {})[id]; },
    setDone(id, v) { const d = store.get('done', {}); if (v) d[id] = Date.now(); else delete d[id]; store.set('done', d); },
    solved() { return store.get('solved', {}); },
    setSolved(id, v) { const d = store.get('solved', {}); if (v) d[id] = 1; else delete d[id]; store.set('solved', d); },
    quiz() { return store.get('quiz', {}); },
    setQuiz(id, score, total) { const d = store.get('quiz', {}); const p = d[id]; if (!p || score > p[0]) d[id] = [score, total]; store.set('quiz', d); },
    exportAll() {
      return JSON.stringify({ app: 'graf-metro', v: 1, done: store.get('done', {}), solved: store.get('solved', {}), quiz: store.get('quiz', {}) }, null, 1);
    },
    importAll(text) {
      const o = JSON.parse(text);
      if (!o || o.app !== 'graf-metro') throw new Error("Bu fayl Graf Metro progressi emas.");
      store.set('done', Object.assign(store.get('done', {}), o.done || {}));
      store.set('solved', Object.assign(store.get('solved', {}), o.solved || {}));
      const q = store.get('quiz', {});
      for (const k in o.quiz || {}) if (!q[k] || o.quiz[k][0] > q[k][0]) q[k] = o.quiz[k];
      store.set('quiz', q);
    },
  };
})();
