/* SVG graf ko'rinishi va muharriri */
(function () {
  'use strict';
  const GA = (globalThis.GA = globalThis.GA || {});
  const R = 21;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  class GraphView {
    constructor(host, opts) {
      this.host = host;
      this.opts = opts;
      this.mode = 'move';
      this.frame = null;
      this.sel = -1;
      this.marks = {};
      this.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      this.svg.setAttribute('class', 'gv');
      this.svg.setAttribute('role', 'img');
      this.svg.setAttribute('aria-label', 'Graf');
      this.svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
      host.appendChild(this.svg);
      this.vb = { x: 0, y: 0, w: GA.CANVAS.W, h: GA.CANVAS.H };
      this.tr = false; // tor ekranda grafni 90° burib ko'rsatish (faqat ko'rinish)
      this.applyVB();
      this.bind();
      let lastPortrait = null;
      window.addEventListener('resize', () => {
        if (!document.body.contains(this.svg)) return;
        const b = this.svg.getBoundingClientRect(), pr = b.width < b.height * 0.8;
        if (pr !== lastPortrait) { lastPortrait = pr; this.fit(); }
      });
    }
    pos(p) { return this.tr ? { x: p.y, y: p.x } : p; }
    unpos(p) { return this.tr ? { x: p.y, y: p.x } : { x: p.x, y: p.y }; }
    get g() { return this.opts.getGraph(); }
    L(v) { return this.opts.label(v); }

    applyVB() { this.svg.setAttribute('viewBox', `${this.vb.x} ${this.vb.y} ${this.vb.w} ${this.vb.h}`); }

    fit() {
      const g = this.g;
      if (!g.n) { this.tr = false; this.vb = { x: 0, y: 0, w: GA.CANVAS.W, h: GA.CANVAS.H }; this.applyVB(); this.render(); return; }
      const box = this.svg.getBoundingClientRect();
      const ar = box.width && box.height ? box.width / box.height : GA.CANVAS.W / GA.CANVAS.H;
      let rx0 = Infinity, ry0 = Infinity, rx1 = -Infinity, ry1 = -Infinity;
      for (const p of g.nodes) { rx0 = Math.min(rx0, p.x); ry0 = Math.min(ry0, p.y); rx1 = Math.max(rx1, p.x); ry1 = Math.max(ry1, p.y); }
      this.tr = ar < 0.8 && rx1 - rx0 > (ry1 - ry0) * 1.2;
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const q of g.nodes) { const p = this.pos(q); x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y); }
      const pad = 70;
      let w = Math.max(x1 - x0 + 2 * pad, 320), h = Math.max(y1 - y0 + 2 * pad, 240);
      if (w / h < ar) w = h * ar; else h = w / ar;
      this.vb = { x: (x0 + x1) / 2 - w / 2, y: (y0 + y1) / 2 - h / 2, w, h };
      this.applyVB();
      this.render();
    }

    zoom(f, cx, cy) {
      const v = this.vb;
      if (cx == null) { cx = v.x + v.w / 2; cy = v.y + v.h / 2; }
      const nw = Math.min(6000, Math.max(160, v.w * f)), k = nw / v.w;
      this.vb = { x: cx - (cx - v.x) * k, y: cy - (cy - v.y) * k, w: nw, h: v.h * k };
      this.applyVB();
    }

    pt(evt) {
      const p = this.svg.createSVGPoint();
      p.x = evt.clientX; p.y = evt.clientY;
      const m = this.svg.getScreenCTM();
      return m ? p.matrixTransform(m.inverse()) : { x: 0, y: 0 };
    }

    setFrame(f) { this.frame = f; this.render(); }

    edgeGeom(e, i, g) {
      const a = this.pos(g.nodes[e.u]), b = this.pos(g.nodes[e.v]);
      let dx = b.x - a.x, dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      dx /= len; dy /= len;
      const nx = -dy, ny = dx;
      const curved = g.directed && g.edges.some((f, j) => j !== i && f.u === e.v && f.v === e.u);
      const rev = this.frame && this.frame.rev;
      if (!curved) {
        const x1 = a.x + dx * R, y1 = a.y + dy * R, x2 = b.x - dx * R, y2 = b.y - dy * R;
        return { d: `M${x1},${y1} L${x2},${y2}`, mx: (a.x + b.x) / 2 + nx * 15, my: (a.y + b.y) / 2 + ny * 15, tip: rev ? [x1, y1, -dx, -dy] : [x2, y2, dx, dy] };
      }
      const off = 34;
      const cx = (a.x + b.x) / 2 + nx * off, cy = (a.y + b.y) / 2 + ny * off;
      const da = Math.hypot(cx - a.x, cy - a.y) || 1, db = Math.hypot(b.x - cx, b.y - cy) || 1;
      const x1 = a.x + ((cx - a.x) / da) * R, y1 = a.y + ((cy - a.y) / da) * R;
      const x2 = b.x - ((b.x - cx) / db) * R, y2 = b.y - ((b.y - cy) / db) * R;
      return {
        d: `M${x1},${y1} Q${cx},${cy} ${x2},${y2}`,
        mx: (a.x + b.x) / 2 + nx * (off / 2 + 14), my: (a.y + b.y) / 2 + ny * (off / 2 + 14),
        tip: rev ? [x1, y1, -(cx - a.x) / da, -(cy - a.y) / da] : [x2, y2, (b.x - cx) / db, (b.y - cy) / db],
      };
    }

    render() {
      const g = this.g, f = this.frame || {};
      const ns = f.ns || {}, es = f.es || {}, nl = f.nl || {}, el = f.el || {};
      let out = '';
      g.edges.forEach((e, i) => {
        const G = this.edgeGeom(e, i, g);
        const st = es[i] ? ' e-' + es[i] : (this.opts.edgeClass ? this.opts.edgeClass(i) : '');
        out += `<g class="eg${st}" data-e="${i}"><path class="edge-hit" d="${G.d}"/><path class="edge" d="${G.d}"/>`;
        if (g.directed) {
          const [x, y, ux, uy] = G.tip, s = 15, w = 7.5;
          out += `<path class="ah" d="M${x},${y} L${x - ux * s + -uy * w},${y - uy * s + ux * w} L${x - ux * s - -uy * w},${y - uy * s - ux * w} Z"/>`;
        }
        out += '</g>';
      });
      g.edges.forEach((e, i) => {
        const G = this.edgeGeom(e, i, g);
        if (el[i] != null) out += `<text class="el" x="${G.mx}" y="${G.my}">${esc(el[i])}</text>`;
        else if (g.weighted) out += `<text class="ew" data-w="${i}" x="${G.mx}" y="${G.my}">${esc(e.w)}</text>`;
      });
      g.nodes.forEach((q, i) => {
        const p = this.pos(q);
        const cls = ['node'];
        if (ns[i]) cls.push('n-' + ns[i]);
        if (this.sel === i) cls.push('sel');
        if (this.flashNode === i) cls.push('flash');
        const mark = this.marks[i];
        if (mark) cls.push('picked');
        out += `<g class="${cls.join(' ')}" data-n="${i}" transform="translate(${p.x},${p.y})" tabindex="-1">`;
        if (mark) out += '<circle class="ring" r="29"/>';
        out += `<circle class="body" r="${R}"/><text class="id">${esc(this.L(i))}</text>`;
        if (mark) out += `<text class="ew" y="-38">${esc(mark)}</text>`;
        if (nl[i] != null) {
          const t = String(nl[i]), w = Math.max(24, t.length * 8 + 12);
          out += `<g class="badge" transform="translate(0,${R + 14})"><rect x="${-w / 2}" y="-11" width="${w}" height="22" rx="11"/><text>${esc(t)}</text></g>`;
        }
        out += '</g>';
      });
      this.svg.innerHTML = out;
    }

    bind() {
      const svg = this.svg;
      let drag = null;
      svg.addEventListener('pointerdown', (ev) => {
        if (ev.button > 0) return;
        const nodeEl = ev.target.closest('[data-n]');
        const wEl = ev.target.closest('[data-w]');
        const eEl = ev.target.closest('[data-e]');
        const p = this.pt(ev);
        if (nodeEl) {
          const i = +nodeEl.dataset.n;
          if (this.opts.onNodeClick && this.opts.onNodeClick(i)) return;
          if (this.mode === 'delete') { if (this.opts.editable()) { this.g.removeNode(i); this.sel = -1; this.changed(); } return; }
          if (this.mode === 'edge' && this.opts.editable()) {
            if (this.sel === -1) { this.sel = i; this.render(); drag = { edgeFrom: i, moved: false, id: ev.pointerId }; svg.setPointerCapture(ev.pointerId); return; }
            if (this.sel !== i) { this.addEdge(this.sel, i); this.sel = -1; this.changed(); return; }
            this.sel = -1; this.render(); return;
          }
          const dp = this.pos(this.g.nodes[i]);
          drag = { node: i, dx: dp.x - p.x, dy: dp.y - p.y, moved: false, id: ev.pointerId };
          svg.setPointerCapture(ev.pointerId);
          return;
        }
        if (wEl && this.mode !== 'delete' && this.opts.editable()) { this.editWeight(+wEl.dataset.w); return; }
        if (eEl && this.mode === 'delete' && this.opts.editable()) { this.g.removeEdge(+eEl.dataset.e); this.changed(); return; }
        if (this.mode === 'node' && this.opts.editable()) {
          const q = this.unpos(p);
          this.g.addNode(Math.round(q.x), Math.round(q.y)); this.changed(); return;
        }
        if (this.sel !== -1) { this.sel = -1; this.render(); }
        drag = { pan: true, sx: ev.clientX, sy: ev.clientY, vb: Object.assign({}, this.vb), id: ev.pointerId };
        svg.setPointerCapture(ev.pointerId);
      });
      svg.addEventListener('pointermove', (ev) => {
        if (!drag || drag.id !== ev.pointerId) return;
        if (drag.pan) {
          const box = svg.getBoundingClientRect();
          const k = Math.max(this.vb.w / box.width, this.vb.h / box.height);
          this.vb.x = drag.vb.x - (ev.clientX - drag.sx) * k;
          this.vb.y = drag.vb.y - (ev.clientY - drag.sy) * k;
          this.applyVB();
          return;
        }
        if (drag.node != null) {
          const p = this.pt(ev);
          const nd = this.g.nodes[drag.node];
          const q = this.unpos({ x: p.x + drag.dx, y: p.y + drag.dy });
          nd.x = Math.round(q.x); nd.y = Math.round(q.y);
          drag.moved = true;
          if (!this.raf) this.raf = requestAnimationFrame(() => { this.raf = 0; this.render(); });
        }
        if (drag.edgeFrom != null) drag.moved = true;
      });
      const end = (ev) => {
        if (!drag || drag.id !== ev.pointerId) return;
        if (drag.node != null && drag.moved) this.opts.onMove && this.opts.onMove();
        if (drag.edgeFrom != null && drag.moved) {
          const el = document.elementFromPoint(ev.clientX, ev.clientY);
          const nodeEl = el && el.closest && el.closest('[data-n]');
          if (nodeEl && +nodeEl.dataset.n !== drag.edgeFrom) { this.addEdge(drag.edgeFrom, +nodeEl.dataset.n); this.sel = -1; this.changed(); }
        }
        drag = null;
      };
      svg.addEventListener('pointerup', end);
      svg.addEventListener('pointercancel', end);
      svg.addEventListener('wheel', (ev) => {
        ev.preventDefault();
        const p = this.pt(ev);
        this.zoom(ev.deltaY > 0 ? 1.12 : 1 / 1.12, p.x, p.y);
      }, { passive: false });
      svg.addEventListener('dblclick', (ev) => {
        const eEl = ev.target.closest('[data-e]');
        if (eEl && this.g.weighted && this.opts.editable()) this.editWeight(+eEl.dataset.e);
      });
    }

    addEdge(u, v) {
      const g = this.g;
      const i = g.addEdge(u, v, 1);
      if (i >= 0 && g.weighted) setTimeout(() => this.editWeight(i), 30);
    }

    changed() { this.render(); this.opts.onChange && this.opts.onChange(); }

    editWeight(i) {
      const g = this.g, e = g.edges[i];
      if (!e) return;
      const G = this.edgeGeom(e, i, g);
      const m = this.svg.getScreenCTM();
      const hostBox = this.host.getBoundingClientRect();
      const p = this.svg.createSVGPoint(); p.x = G.mx; p.y = G.my;
      const s = m ? p.matrixTransform(m) : { x: 0, y: 0 };
      const inp = document.createElement('input');
      inp.type = 'number'; inp.value = e.w; inp.step = '1';
      inp.setAttribute('aria-label', `${this.L(e.u)}–${this.L(e.v)} qirra vazni`);
      Object.assign(inp.style, { position: 'absolute', left: s.x - hostBox.left - 36 + 'px', top: s.y - hostBox.top - 16 + 'px', width: '72px', height: '32px', zIndex: 10, font: '600 15px var(--f-mono)', textAlign: 'center', border: '2px solid var(--s-cur)', borderRadius: '6px', background: 'var(--card)', color: 'var(--ink)' });
      this.host.appendChild(inp);
      inp.focus(); inp.select();
      let done = false;
      const fin = (ok) => {
        if (done) return; done = true;
        const val = Number(inp.value);
        if (ok && Number.isFinite(val)) { e.w = Math.round(val); this.changed(); }
        inp.remove();
      };
      inp.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') fin(true); if (ev.key === 'Escape') fin(false); ev.stopPropagation(); });
      inp.addEventListener('blur', () => fin(true));
    }
  }
  GA.GraphView = GraphView;
})();
