/* Sahifalar: bosh sahifa (metro xaritasi), darslar, masalalar, tanlash, shablonlar, lug'at */
(function () {
  'use strict';
  const GA = (globalThis.GA = globalThis.GA || {});
  const { esc, store, toast, copy, icons: I } = GA.ui;
  const C = () => GA.CONTENT;
  const lineOf = (id) => C().lines.find((l) => l.id === id);
  const lessonOf = (id) => C().lessons.find((l) => l.id === id);
  const LEVELS = ['', "Boshlang'ich", "O'rta", 'Olimpiada'];
  const levelHtml = (lv) => `<span class="level" title="Daraja: ${LEVELS[lv]}">${[1, 2, 3].map((i) => `<i class="${i <= lv ? 'on' : ''}"></i>`).join('')}</span> ${LEVELS[lv]}`;

  /* ---------------- metro xaritasi ---------------- */
  const ST = {
    asoslar: [90, 110, 'r'], saqlash: [90, 240, 'r'],
    bfs: [300, 360, 't'], dfs: [480, 360, 'b'], components: [660, 360, 'b'], dsu: [840, 360, 't'], topo: [1020, 360, 'b'],
    dijkstra: [300, 470, 'l'], holat: [430, 620, 'b'], bfs01: [545, 620, 'b'], bellman: [655, 620, 'b'], floyd: [765, 620, 'b'],
    mst: [840, 450, 'l'], trees: [960, 580, 't'], lca: [1080, 580, 't'], eulertour: [1110, 700, 'b'], hld: [990, 700, 'b'], centroid: [870, 700, 'b'],
    bridges: [480, 260, 'l'], scc: [640, 170, 't'], twosat: [780, 170, 't'], euler: [920, 170, 't'], functional: [1060, 170, 't'],
    flow: [800, 280, 't'], matching: [940, 280, 't'], mincost: [1080, 280, 't'],
  };
  const PATHS = {
    base: [[90, 110], [90, 300], [150, 360], [300, 360]],
    trav: [[300, 360], [1020, 360]],
    sp: [[300, 360], [300, 560], [360, 620], [765, 620]],
    tree: [[840, 360], [840, 520], [900, 580], [1130, 580], [1170, 620], [1170, 660], [1130, 700], [870, 700]],
    conn: [[480, 360], [480, 250], [560, 170], [1060, 170]],
    flow: [[660, 360], [740, 280], [1080, 280]],
  };

  function nextLesson() {
    const done = GA.progress.done();
    return C().lessons.find((l) => !done[l.id]) || null;
  }

  function metroSvg() {
    const done = GA.progress.done();
    const nx = nextLesson();
    const used = {};
    C().lessons.forEach((l) => (used[l.id] = (used[l.id] || 0)));
    const lines = Object.entries(PATHS).map(([id, pts]) => {
      const d = 'M' + pts.map((p) => p.join(',')).join(' L');
      return `<path class="line" d="${d}" stroke="var(--l-${id})"/>`;
    }).join('');
    const xchg = new Set(['bfs', 'dfs', 'components', 'dsu']);
    const stations = C().lessons.map((l) => {
      const p = ST[l.id];
      if (!p) return '';
      const [x, y, side] = p;
      const big = xchg.has(l.id), r = big ? 14 : 10;
      let tx = x, ty = y, anchor = 'middle';
      if (side === 'r') { tx = x + r + 10; ty = y + 5; anchor = 'start'; }
      if (side === 'l') { tx = x - r - 10; ty = y + 5; anchor = 'end'; }
      if (side === 't') { ty = y - r - 12; }
      if (side === 'b') { ty = y + r + 24; }
      const cls = ['st'];
      if (done[l.id]) cls.push('done');
      if (nx && nx.id === l.id) cls.push('next');
      return `<a class="${cls.join(' ')}" href="#/dars/${l.id}" aria-label="${esc(l.title)}${done[l.id] ? ', yakunlangan' : ''}">` +
        (nx && nx.id === l.id ? `<circle class="ring" cx="${x}" cy="${y}" r="${r + 7}"/>` : '') +
        `<circle class="dot" cx="${x}" cy="${y}" r="${r}"/><text x="${tx}" y="${ty}" text-anchor="${anchor}">${esc(l.station)}</text></a>`;
    }).join('');
    return `<svg class="metro" viewBox="40 60 1170 700" role="group" aria-label="O'quv dasturi xaritasi">${lines}${stations}</svg>`;
  }

  function home(main) {
    const done = GA.progress.done();
    const total = C().lessons.length, cnt = C().lessons.filter((l) => done[l.id]).length;
    const nx = nextLesson();
    const legend = C().lines.map((ln) => {
      const ls = C().lessons.filter((l) => l.line === ln.id);
      const d = ls.filter((l) => done[l.id]).length;
      return `<li><span class="sw" style="background:var(--l-${ln.id})"></span><a href="#/darslar#${ln.id}">${esc(ln.name)}</a><span class="cnt">${d}/${ls.length}</span></li>`;
    }).join('');
    const solved = Object.keys(GA.progress.solved()).length;
    main.innerHTML = `
<section class="wrap home-hero">
  <h1>Graf Metro</h1>
  <p class="lede">Graf algoritmlarini bekatma-bekat o'rganing. Har bekatda g'oya va isbot, Java hamda Python kodi, qadamma-qadam vizualizator, savollar va CSES, Codeforces, LeetCode masalalari bor.</p>
</section>
<div class="wrap">
  <div class="map-frame"><div class="map-scroll">${metroSvg()}</div></div>
  <p class="map-hint">Xarita ekrandan keng — uni yon tomonga suring.</p>
  <ul class="map-legend" aria-label="Liniyalar">${legend}</ul>
</div>
<div class="wrap home-grid">
  <section class="panel-box" aria-labelledby="nxH">
    <h2 id="nxH">${nx ? 'Keyingi bekat' : 'Hamma bekatlar yakunlandi'}</h2>
    ${nx ? `<div class="next-card"><span class="bar" style="background:var(--l-${nx.line})"></span><div>
      <h3>${esc(nx.title)}</h3><p class="meta">${esc(lineOf(nx.line).name)} liniyasi. ${levelHtml(nx.level)}. Taxminan ${nx.time} daqiqa.</p>
      <p>${esc(nx.sub)}</p>
      <a class="btn primary" href="#/dars/${nx.id}">Darsni ochish</a></div></div>`
      : '<p>Endi masalalar bankidagi yechilmagan masalalarga o\'ting yoki vizualizatorda o\'z graflaringizni sinang.</p><a class="btn primary" href="#/masalalar">Masalalar</a>'}
    <div class="progress-line"><span>${cnt} / ${total} bekat</span><span class="track"><span class="fill" style="width:${(100 * cnt) / total}%"></span></span><span>${solved} masala</span></div>
    <div class="data-actions">
      <button class="btn small" type="button" id="expBtn">${I.download} Progressni saqlash</button>
      <label class="btn small" style="cursor:pointer">${I.upload} Progressni yuklash<input type="file" accept="application/json,.json" id="impFile" class="sr"></label>
    </div>
    <p style="margin:10px 0 0;font-size:14px">Progress shu brauzerda saqlanadi. Boshqa qurilmaga o'tkazish uchun faylga saqlab, u yerda yuklang.</p>
  </section>
  <section class="panel-box" aria-labelledby="toolsH">
    <h2 id="toolsH">Asboblar</h2>
    <ul class="tools-list">
      <li><a href="#/viz">${I.graph}<div><b>Vizualizator</b><span>Graf chizing yoki matndan yuklang, 23 ta algoritmni qadamma-qadam kuzating, bashorat rejimida o'zingizni sinang.</span></div></a></li>
      <li><a href="#/masalalar">${I.list}<div><b>Masalalar banki</b><span>${C().problems.length} ta tekshirilgan masala, mavzu va manba bo'yicha saralangan.</span></div></a></li>
      <li><a href="#/tanlash">${I.route}<div><b>Qaysi algoritm?</b><span>Masala shartlarini belgilang — mos algoritm va murakkablik jadvali.</span></div></a></li>
      <li><a href="#/shablonlar">${I.code}<div><b>Shablonlar</b><span>Tez o'qish, graf qurish, rekursiyasiz DFS va jadvalda qidiruv — Java va Python.</span></div></a></li>
      <li><a href="#/lugat">${I.book}<div><b>Lug'at</b><span>O'zbekcha va inglizcha atamalar, qisqa ta'riflar bilan.</span></div></a></li>
    </ul>
  </section>
</div>`;
    main.querySelector('#expBtn').addEventListener('click', () => {
      const blob = new Blob([GA.progress.exportAll()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'graf-metro-progress.json'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    main.querySelector('#impFile').addEventListener('change', (e) => {
      const f = e.target.files[0]; if (!f) return;
      f.text().then((t) => { GA.progress.importAll(t); toast('Progress yuklandi'); home(main); }).catch((err) => toast(err.message || "Faylni o'qib bo'lmadi"));
    });
  }

  /* ---------------- darslar ro'yxati ---------------- */
  function lessonList(main) {
    const done = GA.progress.done();
    main.innerHTML = `<div class="wrap"><header class="page-head"><h1>Darslar</h1><p>${C().lessons.length} ta bekat, 6 ta liniya. Tartib — tavsiya etilgan o'rganish yo'li: har bekat oldingilariga tayanadi.</p></header>` +
      C().lines.map((ln) => `<section class="line-block" id="${ln.id}" style="--lc:var(--l-${ln.id})"><h2><span class="sw" style="background:var(--l-${ln.id})"></span>${esc(ln.name)}</h2><p>${esc(ln.desc)}</p><ol class="stations">` +
        C().lessons.filter((l) => l.line === ln.id).map((l) => `<li class="${done[l.id] ? 'done' : ''}"><a href="#/dars/${l.id}"><span class="t">${esc(l.title)}</span><span class="d">${esc(l.sub)}</span><span class="lv">${levelHtml(l.level)}</span></a></li>`).join('') +
        '</ol></section>').join('') + '</div>';
  }

  /* ---------------- dars sahifasi ---------------- */
  function codeTabsBind(root) {
    const lang = store.get('lang', 'java');
    const apply = (lg) => {
      root.querySelectorAll('.code[data-multi]').forEach((c) => {
        c.querySelectorAll('.tab').forEach((t) => t.setAttribute('aria-selected', String(t.dataset.lang === lg)));
        c.querySelectorAll('.code-body').forEach((b) => (b.hidden = b.dataset.lang !== lg));
      });
    };
    apply(lang);
    root.addEventListener('click', (e) => {
      const t = e.target.closest('.code .tab');
      if (t) { store.set('lang', t.dataset.lang); apply(t.dataset.lang); return; }
      const cp = e.target.closest('.code .act[data-copy]');
      if (cp) {
        const body = [...cp.closest('.code').querySelectorAll('.code-body')].find((b) => !b.hidden);
        copy((body.dataset.key && C().raw[body.dataset.key]) || body.innerText);
      }
    });
  }

  function quizHtml(l) {
    if (!l.quiz.length) return '';
    const best = GA.progress.quiz()[l.id];
    return `<h2 id="savollar">O'zingizni tekshiring</h2>
<p>Javobni tanlang — izoh darhol chiqadi.${best ? ` Oldingi eng yaxshi natija: ${best[0]} / ${best[1]}.` : ''}</p>
<div class="quiz">` + l.quiz.map((q, i) => {
      const order = q.opts.map((_, j) => j);
      for (let k = order.length - 1; k > 0; k--) { const r = Math.floor(Math.random() * (k + 1)); [order[k], order[r]] = [order[r], order[k]]; }
      return `<div class="q" data-q="${i}"><p class="q-t"><span class="n">${i + 1}</span>${q.q}</p><div class="q-opts">` +
        order.map((j) => `<button type="button" class="q-opt" data-o="${j}">${q.opts[j]}</button>`).join('') + `</div><div class="q-exp" hidden></div></div>`;
    }).join('') +
      `<p class="quiz-score" id="qScore" aria-live="polite"></p></div>`;
  }

  function probsHtml(ids, withHead) {
    const solved = GA.progress.solved();
    const P = ids.map((id) => C().problems.find((p) => p.id === id)).filter(Boolean);
    if (!P.length) return '';
    return (withHead ? `<h2 id="masalalar">Masalalar</h2><p>Belgilash yechilgan masalalarni saqlaydi. Tartib — taxminan osondan qiyinga.</p>` : '') +
      '<ul class="prob-list">' + P.map((p) => `<li class="prob ${solved[p.id] ? 'solved' : ''}"><input type="checkbox" data-pid="${p.id}" ${solved[p.id] ? 'checked' : ''} aria-label="${esc(p.title)} yechildi">` +
        `<span class="src">${esc(p.srcShort)}</span><span class="name"><a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.title)}</a>${p.note ? `<span class="note2">${esc(p.note)}</span>` : ''}</span><span class="diff">${esc(p.diff)}</span></li>`).join('') + '</ul>';
  }

  function bindProbs(root) {
    root.addEventListener('change', (e) => {
      const c = e.target.closest('[data-pid]');
      if (!c) return;
      GA.progress.setSolved(c.dataset.pid, c.checked);
      c.closest('.prob').classList.toggle('solved', c.checked);
    });
  }

  function lesson(main, id) {
    const l = lessonOf(id);
    if (!l) { notFound(main); return; }
    store.set('last', id);
    const ln = lineOf(l.line);
    const done = GA.progress.done();
    const inLine = C().lessons.filter((x) => x.line === l.line);
    const all = C().lessons, k = all.indexOf(l), prev = all[k - 1], next = all[k + 1];
    const algos = l.algos.map((a) => GA.ALGOS[a]).filter(Boolean);
    const toc = l.toc.concat(l.quiz.length ? [{ id: 'savollar', text: 'Savollar' }] : []).concat(l.problems.length ? [{ id: 'masalalar', text: 'Masalalar' }] : []);
    main.innerHTML = `
<div class="wrap lesson" style="--lc:var(--l-${l.line})">
  <aside class="lesson-side" aria-label="Navigatsiya">
    <p class="side-h">${esc(ln.name)} liniyasi</p>
    <ol class="side-line">${inLine.map((x) => `<li class="${x.id === id ? 'here' : ''} ${done[x.id] ? 'done' : ''}"><a href="#/dars/${x.id}" ${x.id === id ? 'aria-current="page"' : ''}>${esc(x.station)}</a></li>`).join('')}</ol>
    <p class="side-h">Shu darsda</p>
    <ul class="toc">${toc.map((t) => `<li><a href="#/dars/${id}/${t.id}" data-to="${t.id}">${esc(t.text)}</a></li>`).join('')}</ul>
  </aside>
  <article class="lesson-main">
    <header class="lesson-head">
      <a class="line-tag" href="#/darslar#${l.line}"><span class="sw" style="background:var(--l-${l.line})"></span>${esc(ln.name)}</a>
      <h1>${esc(l.title)}</h1>
      <p class="sub">${esc(l.sub)}</p>
      <div class="lesson-meta">
        <span>${levelHtml(l.level)}</span><span>Taxminan ${l.time} daqiqa</span>
        ${l.prereq.length ? `<span>Avval: ${l.prereq.map((p) => { const x = lessonOf(p); return x ? `<a href="#/dars/${p}">${esc(x.station)}</a>` : ''; }).join(', ')}</span>` : ''}
      </div>
      <div class="lesson-actions">
        ${algos.map((a) => `<a class="btn" href="#/viz/${a.id}">${I.graph} Vizualizator: ${esc(a.name)}</a>`).join('')}
        <button class="btn ${done[id] ? 'primary' : ''}" type="button" id="doneBtn" aria-pressed="${!!done[id]}">${I.check} ${done[id] ? 'Bekat yakunlangan' : 'Bekatni yakunlash'}</button>
      </div>
    </header>
    <div class="prose" id="prose">${l.html}${quizHtml(l)}${probsHtml(l.problems, true)}</div>
    <nav class="lesson-foot" aria-label="Bekatlar">
      <div class="prev">${prev ? `<a href="#/dars/${prev.id}"><small>Oldingi bekat</small><b>${esc(prev.station)}</b></a>` : ''}</div>
      <div class="mid"><a class="btn" href="#/darslar">Barcha darslar</a></div>
      <div class="next">${next ? `<a href="#/dars/${next.id}"><small>Keyingi bekat</small><b>${esc(next.station)}</b></a>` : ''}</div>
    </nav>
  </article>
</div>`;
    const prose = main.querySelector('#prose');
    codeTabsBind(prose);
    bindProbs(prose);
    main.querySelector('#doneBtn').addEventListener('click', (e) => {
      const v = !GA.progress.isDone(id);
      GA.progress.setDone(id, v);
      e.currentTarget.classList.toggle('primary', v);
      e.currentTarget.setAttribute('aria-pressed', String(v));
      e.currentTarget.innerHTML = `${I.check} ${v ? 'Bekat yakunlangan' : 'Bekatni yakunlash'}`;
      main.querySelectorAll('.side-line li')[inLine.indexOf(l)].classList.toggle('done', v);
      if (v) toast(next ? `Keyingi bekat: ${next.station}` : 'Barcha bekatlar yakunlandi!');
    });
    // savollar
    let right = 0, answered = 0;
    prose.querySelectorAll('.q').forEach((qEl) => {
      const q = l.quiz[+qEl.dataset.q];
      qEl.querySelectorAll('.q-opt').forEach((b) => b.addEventListener('click', () => {
        const j = +b.dataset.o;
        qEl.querySelectorAll('.q-opt').forEach((x) => { x.disabled = true; if (+x.dataset.o === q.ans) x.classList.add('right'); });
        if (j !== q.ans) b.classList.add('wrong'); else right++;
        answered++;
        const ex = qEl.querySelector('.q-exp'); ex.hidden = false;
        ex.innerHTML = `<b>${j === q.ans ? "To'g'ri." : "Noto'g'ri."}</b> ${q.exp}`;
        const sc = prose.querySelector('#qScore');
        sc.textContent = `Natija: ${right} / ${answered}` + (answered === l.quiz.length ? (right === answered ? ' — a\'lo!' : '') : ` (yana ${l.quiz.length - answered} ta savol)`);
        if (answered === l.quiz.length) GA.progress.setQuiz(id, right, answered);
      }));
    });
    // mundarija: faol bo'limni belgilash
    const links = [...main.querySelectorAll('.toc a')];
    main.querySelector('.toc').addEventListener('click', (e) => {
      const a = e.target.closest('[data-to]'); if (!a) return;
      e.preventDefault();
      const t = document.getElementById(a.dataset.to);
      if (t) { t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); history.replaceState(null, '', `#/dars/${id}/${a.dataset.to}`); }
    });
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((ents) => {
        ents.forEach((en) => { if (en.isIntersecting) links.forEach((a) => a.classList.toggle('on', a.dataset.to === en.target.id)); });
      }, { rootMargin: '-80px 0px -70% 0px' });
      toc.forEach((t) => { const el = document.getElementById(t.id); if (el) io.observe(el); });
    }
  }

  /* ---------------- masalalar banki ---------------- */
  function problems(main) {
    const st = { line: 'all', src: 'all', open: false };
    main.innerHTML = `<div class="wrap"><header class="page-head"><h1>Masalalar banki</h1>
<p>Har masala nomi, havolasi va qiyinligi manbaning o'zidan tekshirilgan. Codeforces uchun reyting, LeetCode uchun daraja ko'rsatilgan. Yechilganini belgilang — progress saqlanadi.</p></header>
<div class="filters" id="fLine" aria-label="Liniya"><button class="chip" data-v="all" aria-pressed="true">Barchasi</button>${C().lines.map((l) => `<button class="chip" data-v="${l.id}" aria-pressed="false"><span class="sw" style="background:var(--l-${l.id})"></span>${esc(l.name)}</button>`).join('')}</div>
<div class="filters" id="fSrc" aria-label="Manba"><button class="chip" data-v="all" aria-pressed="true">Har qanday manba</button><button class="chip" data-v="CSES" aria-pressed="false">CSES</button><button class="chip" data-v="Codeforces" aria-pressed="false">Codeforces</button><button class="chip" data-v="LeetCode" aria-pressed="false">LeetCode</button>
<label class="tgl" style="margin-left:8px"><input type="checkbox" id="fOpen"> Faqat yechilmaganlar</label></div>
<p id="pCount" style="color:var(--ink-2);margin:6px 0 0"></p>
<div id="pList" style="padding-bottom:60px"></div></div>`;
    const draw = () => {
      const solved = GA.progress.solved();
      let total = 0, sol = 0;
      const html = C().lessons.filter((l) => st.line === 'all' || l.line === st.line).map((l) => {
        const ids = l.problems.filter((pid) => {
          const p = C().problems.find((x) => x.id === pid);
          return p && (st.src === 'all' || p.src === st.src) && (!st.open || !solved[pid]);
        });
        if (!ids.length) return '';
        total += ids.length; sol += ids.filter((x) => solved[x]).length;
        return `<h2 style="display:flex;align-items:center;gap:10px;margin:30px 0 4px;font-size:21px;font-weight:800"><span class="sw" style="width:12px;height:12px;border-radius:50%;background:var(--l-${l.line})"></span><a href="#/dars/${l.id}" style="text-decoration:none">${esc(l.title)}</a></h2>` + probsHtml(ids, false);
      }).join('');
      main.querySelector('#pList').innerHTML = html || '<p style="margin-top:20px">Bu filtrlar bo\'yicha masala qolmadi. Filtrlarni o\'zgartiring.</p>';
      main.querySelector('#pCount').textContent = `${total} ta masala, shundan ${sol} tasi yechilgan.`;
    };
    const chips = (boxId, key) => main.querySelector(boxId).addEventListener('click', (e) => {
      const b = e.target.closest('.chip'); if (!b) return;
      st[key] = b.dataset.v;
      main.querySelectorAll(boxId + ' .chip').forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
      draw();
    });
    chips('#fLine', 'line'); chips('#fSrc', 'src');
    main.querySelector('#fOpen').addEventListener('change', (e) => { st.open = e.target.checked; draw(); });
    bindProbs(main.querySelector('#pList'));
    main.querySelector('#pList').addEventListener('change', () => { if (st.open) setTimeout(draw, 300); });
    draw();
  }

  /* ---------------- qaysi algoritm ---------------- */
  const GOALS = [
    ['sp', "Bitta manbadan eng qisqa yo'l"], ['apsp', 'Barcha juftliklar orasidagi masofa'], ['mst', 'Minimal skelet daraxt'],
    ['conn', "Bog'lanish: komponentlar, ko'priklar, SCC"], ['order', 'Tartib va DAG'], ['treeq', "Daraxtda so'rovlar"],
    ['flow', 'Oqim va moslik'], ['cycle', "Sikllar va Euler yo'li"],
  ];
  const QUESTIONS = {
    sp: [['w', 'Qirra vaznlari qanday?', [['one', 'Hammasi bir xil'], ['01', '0 yoki 1'], ['pos', "Manfiy emas"], ['neg', 'Manfiy ham bor']]],
      ['shape', 'Graf qanday?', [['gen', 'Umumiy'], ['dag', 'DAG (siklsiz, yo\'naltirilgan)'], ['tree', 'Daraxt']]],
      ['state', "Qo'shimcha holat bormi (kupon, kalit, qadamlar soni, vaqt)?", [['no', "Yo'q"], ['yes', 'Bor']]]],
    apsp: [['n', 'Uchlar soni n?', [['small', 'n ≤ 500'], ['big', 'n katta, m siyrak']]], ['w', 'Vaznlar?', [['one', 'Vaznsiz'], ['pos', "Manfiy emas"], ['neg', 'Manfiy ham bor']]], ['shape', 'Graf qanday?', [['gen', 'Umumiy'], ['tree', 'Daraxt']]]],
    mst: [['dense', 'Graf zichligi?', [['sparse', 'Siyrak (m ≈ n)'], ['dense', 'Zich (m ≈ n²), masalan nuqtalar orasidagi masofa']]], ['extra', "Qo'shimcha savol bormi?", [['no', "Yo'q, faqat MST"], ['each', 'Har qirra uchun: «shu qirra bilan eng yaxshi daraxt»'], ['online', 'Qirralar asta-sekin qo\'shiladi']]]],
    conn: [['kind', "Nima kerak?", [['comp', "Komponentlar (yo'naltirilmagan)"], ['online', "Qirra qo'shilib boradi, «bog'langanmi?» so'rovlari"], ['delete', "Qirralar o'chiriladi"], ['bridge', "Ko'priklar yoki kesuvchi uchlar"], ['scc', "Yo'naltirilgan: o'zaro yetish"], ['bool', 'Mantiqiy shartlar (a yoki b)']]]],
    order: [['kind', 'Nima kerak?', [['any', 'Istalgan topologik tartib'], ['lex', "Leksikografik eng kichik tartib"], ['dp', "DAG da eng uzun yo'l yoki yo'llar soni"], ['cyc', 'Sikl bormi — aniqlash']]]],
    treeq: [['kind', "So'rov turi?", [['lca', "LCA, masofa, k-chi ajdod"], ['sub', "Qism daraxt yig'indisi + o'zgartirish"], ['path', "Yo'ldagi maksimum yoki yig'indi + o'zgartirish"], ['cnt', "Uzunligi k bo'lgan yo'llar soni"], ['all', 'Har uch uchun barcha masofalar yig\'indisi']]]],
    flow: [['kind', 'Masala?', [['max', 'Maksimal oqim yoki minimal kesim'], ['bip', "Ikki bo'lakli moslik"], ['cost', 'Eng arzon oqim (tayinlash)'], ['paths', "Kesishmaydigan yo'llar soni"]]]],
    cycle: [['kind', 'Nima kerak?', [['euler', "Har qirradan bir marta o'tish"], ['func', 'Har uchdan bitta qirra chiqadi (funksional)'], ['neg', 'Manfiy sikl'], ['dir', "Yo'naltirilgan grafda istalgan sikl"], ['und', "Yo'naltirilmagan grafda sikl"]]]],
  };
  function recommend(goal, a) {
    const R = [];
    const rec = (title, cx, why, lesson, line) => R.push({ title, cx, why, lesson, line });
    if (goal === 'sp') {
      if (a.shape === 'tree') rec('BFS / DFS daraxtda', 'O(n)', "Daraxtda ikki uch orasida yo'l yagona — u eng qisqasi. Ko'p so'rov bo'lsa, LCA formulasi bilan har so'rov O(log n).", 'lca', 'tree');
      else if (a.shape === 'dag') rec('Topologik tartibda DP', 'O(n + m)', "Uchlarni topologik tartibda qayta ishlab, dist[to] = min(dist[v] + w) ni hisoblang. Manfiy vaznlar ham muammo emas.", 'topo', 'trav');
      else if (a.w === 'one') rec('BFS', 'O(n + m)', "Vaznsiz grafda BFS uchlarni masofa tartibida ochadi.", 'bfs', 'trav');
      else if (a.w === '01') rec('0-1 BFS', 'O(n + m)', "Deque: 0-qirra oldinga, 1-qirra oxiriga. Dijkstradan tezroq va soddaroq.", 'bfs01', 'sp');
      else if (a.w === 'neg') rec('Bellman–Ford (yoki SPFA)', 'O(n · m)', "Manfiy qirralar bilan ishlaydi va manfiy siklni aniqlaydi. n · m ≈ 10⁸ gacha mos.", 'bellman', 'sp');
      else rec('Dijkstra', 'O((n + m) log n)', "Ustuvor navbat bilan. n, m ≤ 2·10⁵ uchun standart tanlov.", 'dijkstra', 'sp');
      if (a.state === 'yes') rec('Holatlar grafi', '(uchlar × holatlar)', "Uchni (v, holat) juftligi bilan almashtiring va o'sha algoritmni yangi grafda ishlating.", 'holat', 'sp');
    }
    if (goal === 'apsp') {
      if (a.shape === 'tree') rec('LCA bilan masofa', 'O(n log n) + O(log n)', "dist(u, v) = depth[u] + depth[v] − 2·depth[lca].", 'lca', 'tree');
      else if (a.n === 'small') rec('Floyd–Warshall', 'O(n³)', "Uch qator kod. n ≤ 500 da tez; manfiy vaznlar bilan ham ishlaydi.", 'floyd', 'sp');
      else if (a.w === 'one') rec('Har uchdan BFS', 'O(n · (n + m))', "n ta BFS. n ≈ 5000, m ≈ n gacha mos.", 'bfs', 'trav');
      else rec('Har uchdan Dijkstra', 'O(n · m log n)', "Siyrak katta graflarda Floyddan tezroq. Manfiy vaznlarda avval Johnson potensiallari kerak.", 'dijkstra', 'sp');
    }
    if (goal === 'mst') {
      rec(a.dense === 'dense' ? "Prim (massiv bilan, O(n²))" : 'Kruskal + DSU', a.dense === 'dense' ? 'O(n²)' : 'O(m log m)', a.dense === 'dense' ? "Zich grafda qirralarni saralamasdan, har qadamda eng yaqin uchni chiziqli qidiring." : "Qirralarni saralab, DSU bilan sikl tekshiring.", 'mst', 'tree');
      if (a.extra === 'each') rec('MST + LCA (yo\'ldagi maksimum)', 'O(m log n)', "u–v qirrasini qo'shib, daraxtdagi u–v yo'lidagi eng og'ir qirrani olib tashlang. Maksimumni binary lifting beradi.", 'lca', 'tree');
      if (a.extra === 'online') rec('DSU', 'deyarli O(1)', "Kruskal tartibida qirra kelsa, DSU yetarli.", 'dsu', 'trav');
    }
    if (goal === 'conn') {
      const k = a.kind;
      if (k === 'comp') rec('DFS / BFS yoki DSU', 'O(n + m)', "Har bo'yalmagan uchdan yangi komponent.", 'components', 'trav');
      if (k === 'online') rec('DSU', 'O(α(n))', "Yo'lni qisqartirish + o'lcham bo'yicha birlashtirish.", 'dsu', 'trav');
      if (k === 'delete') rec('Teskari tartibda DSU (oflayn)', 'O((n + q) α(n))', "O'chirishlarni oxiridan boshlab qo'shish deb o'ylang.", 'dsu', 'trav');
      if (k === 'bridge') rec("Low-link (Tarjan)", 'O(n + m)', "Bitta DFS: low[to] > tin[v] — ko'prik, low[to] ≥ tin[v] — kesuvchi uch.", 'bridges', 'conn');
      if (k === 'scc') rec('Kosaraju yoki Tarjan', 'O(n + m)', "Kondensatsiya grafi DAG bo'ladi — undan keyin DP qiling.", 'scc', 'conn');
      if (k === 'bool') rec('2-SAT', 'O(n + m)', "Har shartni ikki implikatsiyaga aylantirib, SCC toping.", 'twosat', 'conn');
    }
    if (goal === 'order') {
      const k = a.kind;
      if (k === 'any' || k === 'cyc') rec('Kahn algoritmi', 'O(n + m)', "indeg = 0 bo'lganlarni navbatga. Tartibga n tadan kam uch tushsa — sikl bor.", 'topo', 'trav');
      if (k === 'lex') rec("Kahn + min-heap", 'O((n + m) log n)', "Navbat o'rniga ustuvor navbat: har safar eng kichik raqamli uch.", 'topo', 'trav');
      if (k === 'dp') rec('Topologik tartibda DP', 'O(n + m)', "Har uch uchun javob uning oldingilaridan hisoblanadi.", 'topo', 'trav');
      if (k === 'cyc') rec('DFS uch rang bilan', 'O(n + m)', "Kulrang uchga qirra — sikl. Siklni ota ko'rsatkichlari bilan tiklang.", 'dfs', 'trav');
    }
    if (goal === 'treeq') {
      const k = a.kind;
      if (k === 'lca') rec('Binary lifting', 'O(n log n) + O(log n)', "up[j][v] jadvali: 2^j qadam yuqoridagi ajdod.", 'lca', 'tree');
      if (k === 'sub') rec('Euler tour + Fenwick', 'O(log n)', "Qism daraxt = [tin, tout] oralig'i.", 'eulertour', 'tree');
      if (k === 'path') rec('HLD + segment daraxt', 'O(log² n)', "Yo'l O(log n) ta zanjir bo'lagiga bo'linadi.", 'hld', 'tree');
      if (k === 'cnt') rec('Centroid dekompozitsiya', 'O(n log n)', "Har yo'l aynan bitta centroid orqali hisoblanadi.", 'centroid', 'tree');
      if (k === 'all') rec('Rerooting', 'O(n)', "Javobni ildizdan bolaga o'tkazish: ans[c] = ans[v] + n − 2·sz[c].", 'trees', 'tree');
    }
    if (goal === 'flow') {
      const k = a.kind;
      if (k === 'max' || k === 'paths') rec('Dinic', 'O(n² m), amalda tez', k === 'paths' ? "Har qirra sig'imi 1 — maksimal oqim = kesishmaydigan yo'llar soni." : "Minimal kesim: oxirgi BFS da yetiladigan uchlar to'plami.", 'flow', 'flow');
      if (k === 'bip') rec('Kuhn (yoki Hopcroft–Karp)', 'O(n · m)', "Har chap uch uchun ko'paytiruvchi yo'l. Katta grafda Dinic/Hopcroft–Karp.", 'matching', 'flow');
      if (k === 'cost') rec('Min-cost max-flow', 'O(F · n · m)', "Har safar narx bo'yicha eng qisqa ko'paytiruvchi yo'l.", 'mincost', 'flow');
    }
    if (goal === 'cycle') {
      const k = a.kind;
      if (k === 'euler') rec('Hierholzer', 'O(n + m)', "Avval daraja shartini tekshiring, keyin stek bilan yo'lni yig'ing.", 'euler', 'conn');
      if (k === 'func') rec('Funksional graf: rang bilan yurish', 'O(n)', "Har komponentda bitta sikl. k-qadam so'rovlari — binary lifting.", 'functional', 'conn');
      if (k === 'neg') rec('Bellman–Ford', 'O(n · m)', "n-raundda yaxshilanish bo'lsa — manfiy sikl.", 'bellman', 'sp');
      if (k === 'dir') rec('DFS uch rang bilan', 'O(n + m)', "Kulrang uchga kelgan qirra — sikl.", 'dfs', 'trav');
      if (k === 'und') rec('DFS (ota qirrasidan tashqari) yoki DSU', 'O(n + m)', "Allaqachon ko'rilgan, otadan boshqa qo'shni — sikl.", 'dfs', 'trav');
    }
    return R;
  }

  const CHEAT = [
    ['BFS', 'O(n + m)', "Vaznsiz eng qisqa yo'l, qatlamlar", '10⁶', 'bfs'],
    ['DFS', 'O(n + m)', 'Komponentlar, sikl, tin/tout', '10⁶', 'dfs'],
    ['DSU', 'O(α(n)) amal', "Onlayn bog'lanish, Kruskal", '10⁶', 'dsu'],
    ['Kahn', 'O(n + m)', 'Topologik tartib, DAG da DP', '10⁶', 'topo'],
    ['Dijkstra', 'O((n + m) log n)', "Manfiy bo'lmagan vaznlar", '2·10⁵ … 10⁶', 'dijkstra'],
    ['0-1 BFS', 'O(n + m)', 'Vaznlar 0 yoki 1', '10⁶', 'bfs01'],
    ['Bellman–Ford', 'O(n · m)', 'Manfiy vaznlar, manfiy sikl', 'n · m ≤ 10⁸', 'bellman'],
    ['Floyd–Warshall', 'O(n³)', 'Barcha juftliklar', 'n ≤ 500', 'floyd'],
    ['Kruskal / Prim', 'O(m log m)', 'Minimal skelet daraxt', '2·10⁵', 'mst'],
    ['Binary lifting', 'O(n log n) + O(log n)', 'LCA, k-chi ajdod', '2·10⁵', 'lca'],
    ['Euler tour + BIT', 'O(log n) so\'rov', "Qism daraxt so'rovlari", '2·10⁵', 'eulertour'],
    ['HLD', 'O(log² n) so\'rov', "Yo'l so'rovlari o'zgarish bilan", '2·10⁵', 'hld'],
    ['Centroid', 'O(n log n)', "Yo'llarni sanash", '2·10⁵', 'centroid'],
    ['Low-link', 'O(n + m)', "Ko'priklar, kesuvchi uchlar", '10⁶', 'bridges'],
    ['Kosaraju / Tarjan', 'O(n + m)', 'SCC, kondensatsiya', '10⁶', 'scc'],
    ['2-SAT', 'O(n + m)', 'Ikki literalli shartlar', '10⁶', 'twosat'],
    ['Hierholzer', 'O(n + m)', "Euler yo'li/sikli", '10⁶', 'euler'],
    ['Dinic', 'O(n² m)', 'Maksimal oqim, minimal kesim', 'n ≤ 5000', 'flow'],
    ['Kuhn', 'O(n · m)', "Ikki bo'lakli moslik", 'n ≤ 1000…5000', 'matching'],
    ['MCMF (SPFA)', 'O(F · n · m)', 'Eng arzon oqim', 'n ≤ 500', 'mincost'],
  ];

  function chooser(main) {
    const st = store.get('choose', { goal: 'sp', a: {} });
    main.innerHTML = `<div class="wrap"><header class="page-head"><h1>Qaysi algoritm?</h1><p>Masala shartidan bir nechta belgini tanlang — mos algoritm, murakkablik va dars havolasi chiqadi. Pastda barcha algoritmlarning qisqa jadvali bor.</p></header>
<div class="chooser"><div id="qs"></div><div id="recs" aria-live="polite"></div></div>
<h2 style="font-size:26px;font-weight:800;margin:10px 0 0">Murakkablik jadvali</h2>
<p style="color:var(--ink-2);max-width:70ch">Chegaralar taxminiy: 1 soniyada Java ~10⁸–10⁹, Python ~10⁷ oddiy amal bajaradi. Python uchun PyPy dan foydalaning.</p>
<div class="cheat-wrap"><table class="cheat"><thead><tr><th>Algoritm</th><th>Murakkablik</th><th>Qachon</th><th>n chegarasi</th></tr></thead><tbody>
${CHEAT.map(([n, cx, w, lim, l]) => `<tr><td><a href="#/dars/${l}">${n}</a></td><td class="cx">${cx}</td><td>${w}</td><td class="cx">${lim}</td></tr>`).join('')}
</tbody></table></div></div>`;
    const draw = () => {
      store.set('choose', st);
      const qs = QUESTIONS[st.goal];
      qs.forEach(([k, , opts]) => { if (!opts.some(([v]) => v === st.a[k])) st.a[k] = opts[0][0]; });
      main.querySelector('#qs').innerHTML = `<fieldset><legend>Nimani topish kerak?</legend><div class="opts" data-k="goal">${GOALS.map(([v, t]) => `<button type="button" class="chip" data-v="${v}" aria-pressed="${st.goal === v}">${t}</button>`).join('')}</div></fieldset>` +
        qs.map(([k, t, opts]) => `<fieldset><legend>${t}</legend><div class="opts" data-k="${k}">${opts.map(([v, tt]) => `<button type="button" class="chip" data-v="${v}" aria-pressed="${st.a[k] === v}">${tt}</button>`).join('')}</div></fieldset>`).join('');
      const R = recommend(st.goal, st.a);
      main.querySelector('#recs').innerHTML = R.map((r) => `<div class="rec" style="--lc:var(--l-${r.line})"><h3>${esc(r.title)}</h3><div class="cx">${esc(r.cx)}</div><p>${esc(r.why)}</p><a class="btn small" href="#/dars/${r.lesson}">Darsga o'tish</a> ${Object.values(GA.ALGOS).some((x) => x.lesson === r.lesson) ? `<a class="btn small" href="#/viz/${Object.values(GA.ALGOS).find((x) => x.lesson === r.lesson).id}">Vizualizator</a>` : ''}</div>`).join('');
    };
    main.querySelector('#qs').addEventListener('click', (e) => {
      const b = e.target.closest('.chip'); if (!b) return;
      const k = b.parentElement.dataset.k;
      if (k === 'goal') { st.goal = b.dataset.v; st.a = {}; } else st.a[k] = b.dataset.v;
      draw();
    });
    draw();
  }

  /* ---------------- shablonlar ---------------- */
  function templates(main) {
    main.innerHTML = `<div class="wrap"><header class="page-head"><h1>Shablonlar</h1><p>Musobaqada tez yozish uchun tayyor bloklar. Hammasi tekshirilgan: Java 21 va Python 3 da ishga tushirildi.</p></header><div class="tpl-grid prose" id="tpl" style="max-width:none">${C().templates}</div></div>`;
    codeTabsBind(main.querySelector('#tpl'));
  }

  /* ---------------- lug'at ---------------- */
  function glossary(main) {
    main.innerHTML = `<div class="wrap"><header class="page-head"><h1>Lug'at</h1><p>Darslarda ishlatiladigan atamalar: o'zbekcha nomi, inglizcha nomi (masala shartlarida shunday uchraydi) va qisqa ta'rif.</p></header>
<input class="gloss-search" type="search" id="gq" placeholder="Atamani qidiring" aria-label="Atamani qidiring">
<div class="gloss" id="gl"></div></div>`;
    const draw = (q) => {
      q = (q || '').toLowerCase();
      main.querySelector('#gl').innerHTML = C().glossary.filter((g) => !q || (g.uz + ' ' + g.en + ' ' + g.def).toLowerCase().includes(q))
        .map((g) => `<div class="uz">${esc(g.uz)}</div><div class="en">${esc(g.en)}</div><div class="df">${g.def}</div>`).join('') || '<div>Topilmadi.</div>';
    };
    main.querySelector('#gq').addEventListener('input', (e) => draw(e.target.value));
    draw('');
  }

  function notFound(main) {
    main.innerHTML = `<div class="wrap"><header class="page-head"><h1>Bunday bekat yo'q</h1><p>Havola eskirgan bo'lishi mumkin. Xaritadan kerakli mavzuni tanlang.</p></header><p><a class="btn primary" href="#/">Xaritaga qaytish</a></p></div>`;
  }

  GA.Pages = { home, lessonList, lesson, problems, chooser, templates, glossary, notFound };
})();
