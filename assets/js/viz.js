/* Vizualizator sahifasi */
(function () {
  'use strict';
  const GA = (globalThis.GA = globalThis.GA || {});
  const { esc, store, toast, copy, icons: I } = GA.ui;

  const NODE_LEGEND = {
    cur: 'joriy uch', front: 'navbatda / stekda', done: 'yakunlangan', seen: "ko'rilgan", dim: "yetib bo'lmaydi",
    bad: 'ziddiyat yoki sikl', sideA: "ko'k tomon (S)", sideB: "to'q sariq tomon (T)", src: 'manba yoki ildiz', sink: 'oqim (t)',
    cut: 'kesuvchi uch', lca: 'LCA', g1: 'komponent / guruh',
  };
  const EDGE_LEGEND = {
    tree: 'daraxt qirrasi', active: 'tekshirilmoqda', back: 'orqaga qirra', fwd: 'oldinga qirra', cross: "ko'ndalang qirra",
    used: 'ishlatilgan', mst: 'MST ga kirdi', rej: 'rad etildi', bridge: "ko'prik", path: "yo'l", pathrev: 'teskari (qoldiq) qirra',
    cand: 'nomzod qirra', heavy: "og'ir qirra", match: 'juftlik', flow: 'oqim bor', sat: "to'yingan", bad: 'sikl yoki kesim',
  };
  const SPEEDS = [['Sekin', 1600], ["O'rta", 850], ['Tez', 420], ['Juda tez', 160]];

  const S = {
    g: null, algo: 'bfs', opt: {}, frames: [], idx: 0, timer: 0, playing: false,
    speed: store.get('viz.speed', 850), predict: false, score: [0, 0], answered: {}, awaiting: -1,
    oneIdx: store.get('viz.one', true), mode: 'move', view: null, root: null,
  };
  const L = (v) => String(v + (S.oneIdx ? 1 : 0));

  function saveGraph() { store.set('viz.graph', S.g.toJSON()); }
  function algo() { return GA.ALGOS[S.algo]; }

  function loadPreset(id) {
    const A = GA.ALGOS[id];
    S.g = A.preset();
    S.opt = Object.assign({ source: 0, target: A.needs.target === 'required' ? S.g.n - 1 : null }, A.defaults || {});
    if (A.needs.pair && S.opt.u == null) { S.opt.u = S.g.n - 1; S.opt.v = Math.max(0, S.g.n - 2); }
    saveGraph();
  }

  function html() {
    const groups = GA.ALGO_GROUPS.map(([gid, gname]) => `<optgroup label="${esc(gname)}">` +
      Object.values(GA.ALGOS).filter((a) => a.group === gid).map((a) => `<option value="${a.id}">${esc(a.name)}</option>`).join('') + '</optgroup>').join('');
    const speeds = SPEEDS.map(([n, ms]) => `<option value="${ms}">${n}</option>`).join('');
    return `
<div class="viz">
  <div class="viz-bar" role="toolbar" aria-label="Graf muharriri">
    <div class="grp">
      <div class="seg" id="modes">
        <button type="button" data-mode="move" title="Ko'chirish va surish (V)">${I.move}<span>Surish</span></button>
        <button type="button" data-mode="node" title="Bo'sh joyga bosib uch qo'shish (N)">${I.node}<span>Uch</span></button>
        <button type="button" data-mode="edge" title="Ikki uchni ketma-ket bosing yoki tortib ulang (E)">${I.edge}<span>Qirra</span></button>
        <button type="button" data-mode="delete" title="Uch yoki qirrani bosib o'chirish (D)">${I.trash}<span>O'chirish</span></button>
      </div>
    </div>
    <div class="grp">
      <label class="tgl"><input type="checkbox" id="dir"> Yo'naltirilgan</label>
      <label class="tgl"><input type="checkbox" id="wt"> Vaznli</label>
      <label class="tgl"><input type="checkbox" id="one"> 1 dan raqamlash</label>
    </div>
    <div class="grp">
      <div class="menu"><button class="btn small" type="button" id="genBtn" aria-expanded="false">${I.shuffle} Yaratish</button>
        <div class="menu-pop" id="genPop" hidden>
          <div class="row"><label for="genN">Uchlar soni</label><input id="genN" type="number" min="2" max="40" value="9"></div>
          <button type="button" data-gen="connected">Tasodifiy bog'langan <small>m ≈ 1.5n</small></button>
          <button type="button" data-gen="tree">Daraxt</button>
          <button type="button" data-gen="dag">DAG <small>yo'naltirilgan, siklsiz</small></button>
          <button type="button" data-gen="grid">Panjara</button>
          <button type="button" data-gen="bipartite">Ikki bo'lakli</button>
          <button type="button" data-gen="complete">To'liq graf</button>
          <button type="button" data-gen="cycle">Sikl</button>
          <button type="button" data-gen="functional">Funksional graf <small>outdeg = 1</small></button>
          <button type="button" data-gen="w19">Tasodifiy vaznlar <small>1–9</small></button>
          <button type="button" data-gen="w01">Tasodifiy vaznlar <small>0 yoki 1</small></button>
        </div>
      </div>
      <div class="menu"><button class="btn small" type="button" id="layBtn" aria-expanded="false">${I.layout} Joylash</button>
        <div class="menu-pop" id="layPop" hidden>
          <button type="button" data-lay="force">Kuchlar modeli</button>
          <button type="button" data-lay="circle">Aylana</button>
          <button type="button" data-lay="tree">Daraxt <small>manbadan pastga</small></button>
          <button type="button" data-lay="layered">Qatlamlar <small>DAG uchun</small></button>
          <button type="button" data-lay="bipartite">Ikki ustun</button>
        </div>
      </div>
    </div>
    <div class="grp">
      <button class="btn small" type="button" id="txtBtn">${I.text} Matn</button>
      <button class="btn small" type="button" id="shareBtn">${I.link} Havola</button>
      <button class="btn small" type="button" id="clearBtn">${I.trash} Tozalash</button>
    </div>
  </div>
  <div class="stage" id="stage">
    <div class="ask" id="ask" hidden aria-live="assertive"></div>
    <div class="hint" id="hint"></div>
    <div class="zoom">
      <button class="icon-btn" type="button" id="zIn" aria-label="Yaqinlashtirish">${I.plus}</button>
      <button class="icon-btn" type="button" id="zOut" aria-label="Uzoqlashtirish">${I.minus}</button>
      <button class="icon-btn" type="button" id="zFit" aria-label="Hammasini ko'rsatish">${I.fit}</button>
    </div>
  </div>
  <aside class="side" aria-label="Algoritm">
    <div class="side-scroll">
      <label class="field">Algoritm <select id="algoSel">${groups}</select></label>
      <h2 id="aName" style="margin-top:14px"></h2>
      <p class="algo-sub" id="aSub"></p>
      <div class="params" id="params"></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn primary" type="button" id="runBtn">${I.play} Ishga tushirish</button>
        <button class="btn" type="button" id="presetBtn">Namunaviy graf</button>
      </div>
      <div class="err" id="err" hidden></div>
      <div class="msg" id="msg" aria-live="polite"></div>
      <div class="pseudo" id="pseudo"></div>
      <div id="ds"></div>
      <div class="legend" id="legend"></div>
    </div>
  </aside>
  <div class="transport">
    <button class="tb" type="button" id="tFirst" aria-label="Boshiga">${I.first}</button>
    <button class="tb" type="button" id="tPrev" aria-label="Oldingi qadam">${I.prev}</button>
    <button class="tb play" type="button" id="tPlay" aria-label="Ijro">${I.play}</button>
    <button class="tb" type="button" id="tNext" aria-label="Keyingi qadam">${I.next}</button>
    <button class="tb" type="button" id="tLast" aria-label="Oxiriga">${I.last}</button>
    <input type="range" id="tRange" min="0" max="0" value="0" aria-label="Qadam">
    <span class="count" id="tCount">0 / 0</span>
    <label>Tezlik <select id="tSpeed">${speeds}</select></label>
    <label class="tgl" title="Har qadamda keyingi uchni o'zingiz tanlaysiz"><input type="checkbox" id="tPred"> Bashorat</label>
    <span class="score" id="tScore" hidden></span>
  </div>
</div>
<dialog id="txtDlg" aria-labelledby="txtTitle">
  <div class="dlg-h"><h2 id="txtTitle">Graf matn ko'rinishida</h2><button class="icon-btn" type="button" data-close aria-label="Yopish">✕</button></div>
  <div class="dlg-b">
    <div class="seg" id="txtTabs" style="margin-bottom:10px">
      <button type="button" data-k="edges" aria-pressed="true">Qirralar ro'yxati</button>
      <button type="button" data-k="list" aria-pressed="false">Qo'shnilik ro'yxati</button>
      <button type="button" data-k="matrix" aria-pressed="false">Matritsa</button>
    </div>
    <textarea id="txtArea" spellcheck="false" aria-label="Graf matni"></textarea>
    <p id="txtHelp" style="margin:8px 0 0;color:var(--ink-2);font-size:14.5px"></p>
    <div class="err" id="txtErr" hidden></div>
    <div class="row">
      <button class="btn primary" type="button" id="txtApply">Matndan graf yaratish</button>
      <button class="btn" type="button" id="txtCopy">Nusxalash</button>
    </div>
  </div>
</dialog>`;
  }

  /* ---------- render qismlari ---------- */
  function renderParams() {
    const A = algo(), n = S.g.n;
    const opts = (sel, allowNone) => (allowNone ? `<option value="">—</option>` : '') +
      [...Array(n).keys()].map((v) => `<option value="${v}" ${v === sel ? 'selected' : ''}>${L(v)}</option>`).join('');
    let h = '';
    if (A.needs.source) h += `<label class="field">${A.needs.source === 'root' ? 'Ildiz' : 'Manba (s)'}<select data-p="source">${opts(S.opt.source)}</select></label>`;
    if (A.needs.target) h += `<label class="field">${A.needs.target === 'required' ? 'Oqim (t)' : "Maqsad (yo'l uchun)"}<select data-p="target">${opts(S.opt.target, A.needs.target !== 'required')}</select></label>`;
    if (A.needs.pair) h += `<label class="field">u<select data-p="u">${opts(S.opt.u)}</select></label><label class="field">v<select data-p="v">${opts(S.opt.v)}</select></label>`;
    const box = S.root.querySelector('#params');
    box.innerHTML = h;
    box.hidden = !h;
    box.querySelectorAll('select').forEach((s) => s.addEventListener('change', () => {
      S.opt[s.dataset.p] = s.value === '' ? null : +s.value;
      updateMarks(); invalidate(true);
    }));
  }

  function updateMarks() {
    const A = algo(), m = {};
    if (A.needs.source && S.opt.source != null && S.opt.source < S.g.n) m[S.opt.source] = A.needs.source === 'root' ? 'ildiz' : 's';
    if (A.needs.target && S.opt.target != null && S.opt.target < S.g.n) m[S.opt.target] = 't';
    if (A.needs.pair) { if (S.opt.u != null && S.opt.u < S.g.n) m[S.opt.u] = 'u'; if (S.opt.v != null && S.opt.v < S.g.n) m[S.opt.v] = (m[S.opt.v] ? m[S.opt.v] + ',' : '') + 'v'; }
    S.view.marks = S.frames.length ? {} : m;
    S.view.render();
  }

  function renderAlgoInfo() {
    const A = algo();
    const lesson = GA.CONTENT && GA.CONTENT.lessons.find((l) => l.id === A.lesson);
    S.root.querySelector('#aName').textContent = A.name;
    S.root.querySelector('#aSub').innerHTML = `${esc(A.title)}. Murakkablik: <b>${esc(A.cx)}</b>.` + (lesson ? ` <a href="#/dars/${lesson.id}">Dars: ${esc(lesson.short || lesson.title)}</a>` : '');
    S.root.querySelector('#algoSel').value = S.algo;
    S.root.querySelector('#tPred').disabled = !A.predict;
    S.root.querySelector('#tPred').parentElement.title = A.predict ? "Har qadamda keyingi uchni o'zingiz tanlaysiz" : "Bu algoritmda bashorat rejimi yo'q";
    renderParams();
    renderPseudo(-1);
  }

  function renderPseudo(line) {
    S.root.querySelector('#pseudo').innerHTML = algo().pseudo.map((l, i) => `<div class="${i === line ? 'on' : ''}">${esc(l)}</div>`).join('');
  }

  function renderDS(panels) {
    const box = S.root.querySelector('#ds');
    box.innerHTML = (panels || []).map((p) => {
      let body = '';
      if (p.type === 'list') {
        body = `<div class="lst">${p.data.length ? p.data.map((x, i) => `<span class="${p.hl.includes(i) ? 'hl' : ''}">${esc(x)}</span>`).join('') : "<em>bo'sh</em>"}</div>`;
      } else {
        const d = p.data, hl = new Set((p.hl || []).map(([r, c]) => r + ',' + c));
        const head = p.type === 'matrix' ? '<tr><th></th>' + d.cols.map((c) => `<th>${esc(c)}</th>`).join('') + '</tr>'
          : '<tr>' + d.cols.map((c, j) => `<th class="${j === d.hlCol && j ? 'hc' : ''}">${esc(c)}</th>`).join('') + '</tr>';
        const rows = d.rows.map((r, i) => '<tr>' + r.map((c, j) => {
          const cls = j === 0 ? 'rh' : p.type === 'matrix' ? (hl.has(i + ',' + (j - 1)) ? 'hl' : '') : (j === d.hlCol ? 'hc' : '');
          return `<td class="${cls}">${esc(c)}</td>`;
        }).join('') + '</tr>').join('');
        body = `<div class="tbl"><table>${head}${rows}</table></div>`;
      }
      return `<div class="ds"><h3>${esc(p.title)}</h3>${body}</div>`;
    }).join('');
  }

  function renderLegend() {
    const ns = new Set(), es = new Set();
    for (const f of S.frames) { Object.values(f.ns).forEach((x) => ns.add(/^g\d$/.test(x) ? 'g1' : x)); Object.values(f.es).forEach((x) => es.add(x)); }
    const items = [];
    for (const k of Object.keys(NODE_LEGEND)) if (ns.has(k)) items.push(`<span><svg class="gv" width="18" height="18" viewBox="-9 -9 18 18" aria-hidden="true"><g class="node n-${k}"><circle class="body" r="6.5" style="stroke-width:2.5"/></g></svg>${NODE_LEGEND[k]}</span>`);
    for (const k of Object.keys(EDGE_LEGEND)) if (es.has(k)) items.push(`<span><svg class="gv" width="26" height="12" viewBox="0 -6 26 12" aria-hidden="true"><g class="eg e-${k}"><path class="edge" d="M2,0 L24,0" style="stroke-width:4"/></g></svg>${EDGE_LEGEND[k]}</span>`);
    S.root.querySelector('#legend').innerHTML = items.join('');
  }

  function showFrame() {
    const f = S.frames[S.idx];
    const n = S.frames.length;
    S.root.querySelector('#tRange').max = Math.max(0, n - 1);
    S.root.querySelector('#tRange').value = S.idx;
    S.root.querySelector('#tCount').textContent = n ? `${S.idx + 1} / ${n}` : '0 / 0';
    ['tFirst', 'tPrev'].forEach((id) => (S.root.querySelector('#' + id).disabled = !n || S.idx === 0));
    ['tNext', 'tLast'].forEach((id) => (S.root.querySelector('#' + id).disabled = !n || S.idx >= n - 1));
    S.root.querySelector('#tPlay').disabled = !n;
    if (!f) { S.view.setFrame(null); renderPseudo(-1); renderDS([]); return; }
    S.view.setFrame(f);
    renderPseudo(f.line);
    renderDS(f.panels);
    S.root.querySelector('#msg').textContent = f.msg;
  }

  function stop() {
    S.playing = false; clearTimeout(S.timer);
    S.root.querySelector('#tPlay').innerHTML = I.play;
    S.root.querySelector('#tPlay').setAttribute('aria-label', 'Ijro');
  }

  function tick() {
    if (!S.playing) return;
    if (S.idx >= S.frames.length - 1) { stop(); return; }
    if (!go(S.idx + 1)) return;
    S.timer = setTimeout(tick, S.speed);
  }

  /* k-qadamga o'tish. Bashorat rejimida savol bo'lsa to'xtaydi. */
  function go(k) {
    k = Math.max(0, Math.min(S.frames.length - 1, k));
    if (S.predict && k === S.idx + 1 && S.frames[k].ask != null && !S.answered[k]) {
      stop();
      S.awaiting = k;
      const ask = S.root.querySelector('#ask');
      ask.className = 'ask'; ask.hidden = false;
      ask.textContent = (algo().askText || 'Keyingi qaysi uch?') + ' Uchni bosing.';
      S.root.querySelector('#hint').textContent = "Javobni bilmasangiz, ▶ tugmasi to'g'ri javobni ko'rsatadi.";
      return false;
    }
    S.idx = k;
    showFrame();
    return true;
  }

  function answer(v) {
    const k = S.awaiting, f = S.frames[k];
    const okSet = f.askAny || [f.ask];
    const ask = S.root.querySelector('#ask');
    S.answered[k] = true; S.awaiting = -1; S.score[1]++;
    if (v != null && okSet.includes(v)) {
      S.score[0]++;
      ask.className = 'ask right'; ask.textContent = "To'g'ri!";
    } else {
      ask.className = 'ask wrong';
      ask.textContent = v == null ? `Javob: ${L(f.ask)}.` : `${L(v)} emas — ${okSet.length > 1 ? 'mumkin bo\'lganlar: ' + okSet.map(L).join(', ') : 'to\'g\'risi ' + L(f.ask)}.`;
      if (v != null) { S.view.flashNode = v; setTimeout(() => { S.view.flashNode = -1; }, 1100); }
    }
    renderScore();
    S.idx = k; showFrame();
    setTimeout(() => { if (S.awaiting === -1) ask.hidden = true; }, 1400);
    setHint();
  }

  function renderScore() {
    const el = S.root.querySelector('#tScore');
    el.hidden = !S.predict;
    el.textContent = `${S.score[0]} / ${S.score[1]}`;
    el.title = "To'g'ri bashoratlar";
  }

  function setHint() {
    const t = {
      move: "Uchni torting, bo'sh joyni torting — kanvas suriladi. G'ildirak — masshtab.",
      node: "Bo'sh joyga bosing — yangi uch.",
      edge: S.view && S.view.sel >= 0 ? `${L(S.view.sel)} tanlandi. Ikkinchi uchni bosing.` : 'Birinchi uchni, keyin ikkinchisini bosing (yoki tortib ulang).',
      delete: "Uch yoki qirrani bosing — o'chiriladi.",
    }[S.mode];
    S.root.querySelector('#hint').textContent = S.frames.length ? "Ijro rejimi: grafni o'zgartirsangiz, natija tozalanadi." : t + (S.g.weighted ? ' Vaznni bosib o\'zgartiring.' : '');
  }

  function invalidate(silent) {
    stop();
    S.frames = []; S.idx = 0; S.answered = {}; S.awaiting = -1;
    S.root.querySelector('#ask').hidden = true;
    S.view.frame = null;
    S.root.querySelector('#legend').innerHTML = '';
    S.root.querySelector('#msg').textContent = silent ? "Parametrlar o'zgardi. «Ishga tushirish» ni bosing." : "Graf tayyor. «Ishga tushirish» ni bosing.";
    showFrame(); updateMarks(); setHint(); checkErr();
  }

  function checkErr() {
    const A = algo();
    let err = A.check(S.g, S.opt);
    if (!err && A.needs.source && (S.opt.source == null || S.opt.source >= S.g.n)) err = 'Manba uchini tanlang.';
    const box = S.root.querySelector('#err');
    box.hidden = !err;
    box.innerHTML = err ? esc(err) + ' <button class="btn small" type="button" id="fixBtn" style="margin-top:8px">Namunaviy grafni yuklash</button>' : '';
    if (err) box.querySelector('#fixBtn').onclick = () => { loadPreset(S.algo); afterGraphReplaced(true); };
    S.root.querySelector('#runBtn').disabled = !!err;
    return err;
  }

  function run() {
    if (checkErr()) return;
    stop();
    try {
      S.frames = algo().run(S.g, Object.assign({}, S.opt, { label: L }));
    } catch (e) {
      S.frames = [];
      const box = S.root.querySelector('#err'); box.hidden = false; box.textContent = e.message;
      return;
    }
    S.idx = 0; S.answered = {}; S.score = [0, 0]; S.awaiting = -1;
    S.view.marks = {};
    renderLegend(); renderScore(); showFrame(); setHint();
    S.playing = true;
    S.root.querySelector('#tPlay').innerHTML = I.pause;
    S.root.querySelector('#tPlay').setAttribute('aria-label', 'Pauza');
    S.timer = setTimeout(tick, S.speed);
  }

  function afterGraphReplaced(fit) {
    const n = S.g.n;
    for (const k of ['source', 'target', 'u', 'v']) if (S.opt[k] != null && S.opt[k] >= n) S.opt[k] = n ? 0 : null;
    if (S.opt.source == null && n) S.opt.source = 0;
    syncToggles(); renderParams();
    if (fit) requestAnimationFrame(() => S.view.fit());
    invalidate();
  }

  function syncToggles() {
    S.root.querySelector('#dir').checked = S.g.directed;
    S.root.querySelector('#wt').checked = S.g.weighted;
    S.root.querySelector('#one').checked = S.oneIdx;
  }

  function setMode(m) {
    S.mode = m; S.view.mode = m; S.view.sel = -1;
    S.root.querySelectorAll('#modes button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === m)));
    S.view.render(); setHint();
  }

  /* ---------- matn dialogi ---------- */
  let txtKind = 'edges';
  function fillTxt() {
    const ta = S.root.querySelector('#txtArea');
    ta.value = GA.formatGraph(S.g, txtKind, S.oneIdx);
    ta.readOnly = txtKind !== 'edges';
    S.root.querySelector('#txtApply').hidden = txtKind !== 'edges';
    S.root.querySelector('#txtHelp').textContent = txtKind === 'edges'
      ? `Olimpiada formati: birinchi qator «n m», keyin har qatorda «u v» yoki «u v w». Raqamlash ${S.oneIdx ? '1' : '0'} dan. Yo'nalish yuqoridagi belgidan olinadi.`
      : "Bu ko'rinish faqat o'qish uchun. Grafni o'zgartirish uchun «Qirralar ro'yxati» dan foydalaning.";
    S.root.querySelectorAll('#txtTabs button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === txtKind)));
    S.root.querySelector('#txtErr').hidden = true;
  }

  /* ---------- o'rnatish ---------- */
  function mount(main, params) {
    S.root = main;
    S.g = null; S.frames = []; S.playing = false; S.awaiting = -1; S.score = [0, 0]; S.answered = {};
    main.innerHTML = html();
    const saved = store.get('viz.graph', null);
    const fromUrl = params.get('g');
    const want = params.algo && GA.ALGOS[params.algo] ? params.algo : store.get('viz.algo', 'bfs');
    S.algo = GA.ALGOS[want] ? want : 'bfs';
    if (fromUrl) {
      try { S.g = GA.decodeGraph(fromUrl); S.opt = { source: 0 }; } catch (e) { toast("Havoladagi grafni o'qib bo'lmadi"); }
    }
    if (!S.g) {
      if (params.algo || !saved) loadPreset(S.algo);
      else { S.g = GA.Graph.fromJSON(saved); S.opt = Object.assign({ source: 0, target: null }, store.get('viz.opt', {})); }
    }
    const stage = main.querySelector('#stage');
    S.view = new GA.GraphView(stage, {
      getGraph: () => S.g,
      label: L,
      editable: () => true,
      onChange: () => { saveGraph(); afterGraphReplaced(false); },
      onMove: () => saveGraph(),
      onNodeClick: (v) => {
        if (S.awaiting >= 0) { answer(v); return true; }
        if (S.mode === 'edge') setTimeout(setHint, 0);
        return false;
      },
    });
    S.root.querySelector('#tSpeed').value = String(S.speed);
    syncToggles(); renderAlgoInfo(); setMode('move');
    requestAnimationFrame(() => { S.view.fit(); });
    invalidate();
    if (params.algo) run();

    main.querySelector('#modes').addEventListener('click', (e) => { const b = e.target.closest('[data-mode]'); if (b) setMode(b.dataset.mode); });
    main.querySelector('#dir').addEventListener('change', (e) => {
      const g = new GA.Graph(e.target.checked, S.g.weighted);
      g.nodes = S.g.nodes; for (const ed of S.g.edges) g.addEdge(ed.u, ed.v, ed.w);
      S.g = g; saveGraph(); afterGraphReplaced(false);
    });
    main.querySelector('#wt').addEventListener('change', (e) => { S.g.weighted = e.target.checked; saveGraph(); afterGraphReplaced(false); });
    main.querySelector('#one').addEventListener('change', (e) => { S.oneIdx = e.target.checked; store.set('viz.one', S.oneIdx); renderParams(); if (S.frames.length) run(); else { S.view.render(); setHint(); } });
    main.querySelector('#algoSel').addEventListener('change', (e) => {
      S.algo = e.target.value; store.set('viz.algo', S.algo);
      const A = algo();
      if (A.needs.target === 'required' && (S.opt.target == null || S.opt.target === S.opt.source)) S.opt.target = S.g.n - 1;
      if (A.needs.pair && (S.opt.u == null || S.opt.v == null)) { S.opt.u = Math.max(0, S.g.n - 1); S.opt.v = Math.max(0, S.g.n - 2); }
      S.predict = A.predict && main.querySelector('#tPred').checked;
      renderAlgoInfo(); invalidate();
      history.replaceState(null, '', '#/viz/' + S.algo);
    });
    main.querySelector('#runBtn').addEventListener('click', run);
    main.querySelector('#presetBtn').addEventListener('click', () => { loadPreset(S.algo); afterGraphReplaced(true); });

    const menus = [['genBtn', 'genPop'], ['layBtn', 'layPop']];
    const closeMenus = () => menus.forEach(([b, p]) => {
      const pop = main.querySelector('#' + p), btn = main.querySelector('#' + b);
      if (pop) pop.hidden = true;
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
    menus.forEach(([b, p]) => main.querySelector('#' + b).addEventListener('click', (e) => {
      e.stopPropagation();
      const pop = main.querySelector('#' + p), open = pop.hidden;
      closeMenus(); pop.hidden = !open; main.querySelector('#' + b).setAttribute('aria-expanded', String(open));
    }));
    if (S.docClick) document.removeEventListener('click', S.docClick);
    S.docClick = (e) => { if (!e.target.closest('.menu')) closeMenus(); };
    document.addEventListener('click', S.docClick);
    main.querySelector('#genPop').addEventListener('click', (e) => {
      const b = e.target.closest('[data-gen]'); if (!b) return;
      const n = Math.max(2, Math.min(40, +main.querySelector('#genN').value || 9));
      const seed = Math.floor(Math.random() * 1e9), r = GA.rng(seed);
      const k = b.dataset.gen;
      if (k === 'w19' || k === 'w01') { GA.Gen.weights(S.g, r, k === 'w19' ? 1 : 0, k === 'w19' ? 9 : 1); }
      else if (k === 'connected') S.g = GA.Gen.connected(n, Math.round(n * 1.5), seed, S.g.directed);
      else if (k === 'tree') S.g = GA.Gen.tree(n, seed);
      else if (k === 'dag') S.g = GA.Gen.dag(n, Math.round(n * 1.6), seed);
      else if (k === 'grid') { const c = Math.ceil(Math.sqrt(n)); S.g = GA.Gen.grid(Math.ceil(n / c), c); }
      else if (k === 'bipartite') S.g = GA.Gen.bipartite(Math.ceil(n / 2), Math.floor(n / 2), Math.round(n * 1.3), seed);
      else if (k === 'complete') S.g = GA.Gen.complete(Math.min(n, 12));
      else if (k === 'cycle') S.g = GA.Gen.cycle(n);
      else if (k === 'functional') S.g = GA.Gen.functional(n, seed);
      closeMenus(); saveGraph(); afterGraphReplaced(true);
    });
    main.querySelector('#layPop').addEventListener('click', (e) => {
      const b = e.target.closest('[data-lay]'); if (!b) return;
      const k = b.dataset.lay;
      if (k === 'tree') GA.Layout.tree(S.g, S.opt.source || 0); else GA.Layout[k](S.g);
      closeMenus(); saveGraph(); S.view.render(); requestAnimationFrame(() => S.view.fit());
    });
    main.querySelector('#clearBtn').addEventListener('click', () => {
      const prev = S.g;
      S.g = new GA.Graph(prev.directed, prev.weighted); saveGraph(); setMode('node'); afterGraphReplaced(true);
      if (prev.n) GA.ui.toast("Graf tozalandi.", 'Qaytarish', () => { S.g = prev; saveGraph(); setMode('move'); afterGraphReplaced(true); });
    });
    main.querySelector('#shareBtn').addEventListener('click', () => {
      const url = location.href.split('#')[0] + '#/viz/' + S.algo + '?g=' + encodeURIComponent(GA.encodeGraph(S.g));
      copy(url);
    });
    const dlg = main.querySelector('#txtDlg');
    main.querySelector('#txtBtn').addEventListener('click', () => { txtKind = 'edges'; fillTxt(); dlg.showModal(); });
    dlg.querySelector('[data-close]').addEventListener('click', () => dlg.close());
    main.querySelector('#txtTabs').addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (b) { txtKind = b.dataset.k; fillTxt(); } });
    main.querySelector('#txtCopy').addEventListener('click', () => copy(main.querySelector('#txtArea').value));
    main.querySelector('#txtApply').addEventListener('click', () => {
      try {
        const g = GA.parseGraph(main.querySelector('#txtArea').value, { oneIndexed: S.oneIdx, directed: S.g.directed });
        S.g = g; saveGraph(); dlg.close(); afterGraphReplaced(true);
        toast(`Graf yaratildi: ${g.n} uch, ${g.m} qirra`);
      } catch (e) { const er = main.querySelector('#txtErr'); er.hidden = false; er.textContent = e.message; }
    });

    main.querySelector('#zIn').addEventListener('click', () => S.view.zoom(1 / 1.25));
    main.querySelector('#zOut').addEventListener('click', () => S.view.zoom(1.25));
    main.querySelector('#zFit').addEventListener('click', () => S.view.fit());

    main.querySelector('#tPlay').addEventListener('click', () => {
      if (S.awaiting >= 0) { answer(null); return; }
      if (S.playing) { stop(); return; }
      if (!S.frames.length) { run(); return; }
      if (S.idx >= S.frames.length - 1) S.idx = 0, showFrame();
      S.playing = true;
      main.querySelector('#tPlay').innerHTML = I.pause;
      main.querySelector('#tPlay').setAttribute('aria-label', 'Pauza');
      tick();
    });
    main.querySelector('#tNext').addEventListener('click', () => { if (S.awaiting >= 0) { answer(null); return; } stop(); go(S.idx + 1); });
    main.querySelector('#tPrev').addEventListener('click', () => { stop(); S.awaiting = -1; main.querySelector('#ask').hidden = true; S.idx = Math.max(0, S.idx - 1); showFrame(); });
    main.querySelector('#tFirst').addEventListener('click', () => { stop(); S.awaiting = -1; main.querySelector('#ask').hidden = true; S.idx = 0; showFrame(); });
    main.querySelector('#tLast').addEventListener('click', () => { stop(); S.awaiting = -1; main.querySelector('#ask').hidden = true; S.idx = S.frames.length - 1; showFrame(); });
    main.querySelector('#tRange').addEventListener('input', (e) => { stop(); S.awaiting = -1; main.querySelector('#ask').hidden = true; S.idx = +e.target.value; showFrame(); });
    main.querySelector('#tSpeed').addEventListener('change', (e) => { S.speed = +e.target.value; store.set('viz.speed', S.speed); });
    main.querySelector('#tPred').addEventListener('change', (e) => {
      S.predict = e.target.checked && !!algo().predict; S.score = [0, 0]; S.answered = {}; renderScore();
      if (S.predict) toast("Bashorat yoqildi: har qadamda keyingi uchni bosing");
    });

    const onKey = (e) => {
      if (!document.body.contains(main.querySelector('.viz'))) { document.removeEventListener('keydown', onKey); return; }
      if (e.target.closest('input, select, textarea, dialog[open]') || e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key;
      if (k === ' ') { e.preventDefault(); main.querySelector('#tPlay').click(); }
      else if (k === 'ArrowRight') { e.preventDefault(); main.querySelector('#tNext').click(); }
      else if (k === 'ArrowLeft') { e.preventDefault(); main.querySelector('#tPrev').click(); }
      else if (k === 'Home') main.querySelector('#tFirst').click();
      else if (k === 'End') main.querySelector('#tLast').click();
      else if (k === 'v' || k === 'V') setMode('move');
      else if (k === 'n' || k === 'N') setMode('node');
      else if (k === 'e' || k === 'E') setMode('edge');
      else if (k === 'd' || k === 'D') setMode('delete');
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('beforeunload', () => store.set('viz.opt', S.opt));
  }

  function unmount() {
    stop();
    if (S.docClick) { document.removeEventListener('click', S.docClick); S.docClick = null; }
    if (S.opt) store.set('viz.opt', S.opt);
  }

  GA.Viz = { mount, unmount };
})();
