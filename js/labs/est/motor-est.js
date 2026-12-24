/* Motor común de las páginas nuevas de Estadística (diseño Aula Digital del autor).
   Las piezas genéricas se tomaron tal cual de js/labs/est/normal.js (renderizador fx, utilidades, matemática,
   gráficas SVG y tabla Z). Lo propio de cada página va en js/labs/estN-uX-tYY.js, que se carga después y usa:
     ACT / INP / RENDERS, fd, fi, math, stp, kpi, leg, CH, tickSet, niceStep, bell, Phi, Phinv, pmf, rng, gauss...
   y configura MOTOR.grupos (barra de grupos), MOTOR.manual (fichas del Manual y del Formulario) y MOTOR.clave. */
    const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
    const escH = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        /*FX*/
    /* ---- Renderizador estilo calculadora: convierte la notación de fórmulas a HTML (fracciones apiladas, √ con vinculum, exponentes elevados) ---- */
    const UNK = [];
    function fx(src) {
      const s = String(src); let i = 0, last = 'start';
      const esc = c => c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '&' ? '&amp;' : c;
      const SP = { ';': '.28em', ',': '.17em', ':': '.22em', ' ': '.3em', '!': '0', quad: '1em', qquad: '2em' };
      const SYM = { Omega: 'Ω', omega: 'ω', mu: 'μ', sigma: 'σ', lambda: 'λ', cap: '∩', cup: '∪', emptyset: '∅', setminus: '∖', in: '∈', notin: '∉', subset: '⊂', subseteq: '⊆', land: '∧', lor: '∨', lnot: '¬', triangle: '△', mid: '∣', vee: '∨', wedge: '∧', cdot: '·', times: '×', div: '÷', Rightarrow: '⇒', Leftrightarrow: '⇔', to: '→', approx: '≈', neq: '≠', pm: '±', mp: '∓', checkmark: '✓', le: '≤', ge: '≥', leq: '≤', geq: '≥', infty: '∞', bigcup: '⋃', bigcap: '⋂', varepsilon: 'ε', epsilon: 'ε', delta: 'δ', ne: '≠', iff: '⇔', rightarrow: '→',  ldots: '…', sim: '∼', Phi: 'Φ', ln: 'ln', lfloor: '⌊', rfloor: '⌋', dots: '…', cdots: '⋯', circ: '°', alpha: 'α', beta: 'β', gamma: 'γ', theta: 'θ', pi: 'π', phi: 'φ', varphi: 'φ', int: '∫', Delta: 'Δ', rho: 'ρ', Sigma: 'Σ', leftrightarrow: '↔', propto: '∝' };
      const OPS = new Set(['cap', 'cup', 'setminus', 'in', 'notin', 'subset', 'subseteq', 'land', 'lor', 'mid', 'triangle', 'cdot', 'times', 'div', 'Rightarrow', 'Leftrightarrow', 'to', 'approx', 'neq', 'ne', 'iff', 'rightarrow', 'pm', 'mp', 'le', 'ge', 'leq', 'geq', 'sim']);
      const RAD = '<svg class="rs" viewBox="0 0 10 20" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M0.6 13L2.4 11.2L4.8 19L9 0.9L10 0.9" vector-effect="non-scaling-stroke"/></svg>';
      const spc = w => `<span class="sp" style="display:inline-block;width:${w}"></span>`;
      function raw() { while (s[i] === ' ') i++; if (s[i] !== '{') return s[i++] || ''; let d = 0, st = ++i; for (; i < s.length; i++) { if (s[i] === '{') d++; else if (s[i] === '}') { if (!d) break; d--; } } const t = s.slice(st, i); i++; return t; }
      function arg() { while (s[i] === ' ') i++; if (s[i] === '{') { i++; const h = seq('}'); i++; last = 'val'; return h; } const sv = last; last = 'start'; const h = atom(); last = sv; return h; }
      function delim() { while (s[i] === ' ') i++; let d; if (s[i] === '\\') { i++; d = s[i++]; if (/[a-zA-Z]/.test(d)) while (/[a-zA-Z]/.test(s[i] || '')) d += s[i++]; } else d = s[i++]; return d === '.' ? '' : esc(d || ''); }
      function seq(stop) {
        last = 'start'; let h = '';
        while (i < s.length) { const c = s[i];
          if (stop === '}' && c === '}') break; if (stop === 'R' && s.startsWith('\\right', i)) break;
          if (stop === 'A' && (c === '&' || s.startsWith('\\\\', i) || s.startsWith('\\end', i))) break;
          h += atom(); }
        last = 'val'; return h;
      }
      function cmd() {
        i++; if (s[i] === '\\') { i++; return '<br>'; }
        if (!/[a-zA-Z]/.test(s[i] || '')) { const ch = s[i++]; if (SP[ch] !== undefined) return spc(SP[ch]); last = 'val'; return esc(ch || ''); }
        let name = ''; while (/[a-zA-Z]/.test(s[i] || '')) name += s[i++];
        switch (name) {
          case 'frac': case 'dfrac': case 'tfrac': { const a = arg(), b = arg(); last = 'val'; return `<span class="fr"><span class="nu">${a}</span><span class="de">${b}</span></span>`; }
          case 'sqrt': { let ix = ''; if (s[i] === '[') { const j = s.indexOf(']', i); ix = fx(s.slice(i + 1, j)); i = j + 1; } const x = arg(); last = 'val'; return `<span class="rd">${ix ? `<sup class="ix">${ix}</sup>` : ''}${RAD}<span class="rx">${x}</span></span>`; }
          case 'left': { const d1 = delim(), inner = seq('R'); i += 6; const d2 = delim(); last = 'val'; const tall = /class="(fr|rd|cs)"/.test(inner); return `<span class="gp${tall ? ' tall' : ''}"><span class="pg">${d1}</span><span class="gi">${inner}</span><span class="pg">${d2}</span></span>`; }
          case 'textcolor': { const col = raw(), h = arg(); last = 'val'; return `<span style="color:${col.replace(/[^#\w(),.%]/g, '')}">${h}</span>`; }
          case 'text': case 'operatorname': case 'mathrm': { const t = raw(); last = 'val'; return `<span class="tx">${[...t].map(esc).join('')}</span>`; }
          case 'bar': case 'overline': case 'hat': { const x = arg(); last = 'val'; return `<span class="ac ${name === 'hat' ? 'hat' : 'bar'}">${x}</span>`; }
          case 'sum': case 'prod': { let lo = '', hi = ''; while (s[i] === '_' || s[i] === '^') { const t = s[i++], h = arg(); if (t === '_') lo = h; else hi = h; } last = 'val'; return `<span class="sm"><span class="sh">${hi}</span><span class="sg">${name === 'sum' ? '∑' : '∏'}</span><span class="sl">${lo}</span></span>`; }
          case 'binom': { const a = arg(), b = arg(); last = 'val'; return `<span class="gp tall"><span class="pg">(</span><span class="fr bn"><span class="nu">${a}</span><span class="de">${b}</span></span><span class="pg">)</span></span>`; }
          case 'quad': case 'qquad': return spc(SP[name]);
          case 'begin': { const j = s.indexOf('}', i); i = j + 1; const rows = []; let cells = [];
            for (let g = 0; g < 200; g++) { cells.push(seq('A')); if (s[i] === '&') { i++; continue; } if (s.startsWith('\\\\', i)) { i += 2; rows.push(cells); cells = []; continue; } if (s.startsWith('\\end', i)) { i = s.indexOf('}', i) + 1; rows.push(cells); break; } if (i >= s.length) { rows.push(cells); break; } }
            last = 'val'; return `<span class="cs"><span class="cb">{</span><span class="cr">${rows.map(r => `<span class="cw">${r.map(c => `<span>${c}</span>`).join('')}</span>`).join('')}</span></span>`; }
          default: if (SYM[name]) { const op = OPS.has(name); last = op ? 'op' : 'val'; return op ? `<span class="o">${SYM[name]}</span>` : SYM[name]; } UNK.push(name); last = 'val'; return name;
        }
      }
      function atom() {
        const c = s[i];
        if (c === ' ') { i++; return ''; }
        if (c === '{') { i++; const h = seq('}'); i++; last = 'val'; return h; }
        if (c === '^') { i++; const h = arg(); last = 'val'; return `<sup>${h}</sup>`; }
        if (c === '_') { i++; const h = arg(); last = 'val'; return `<sub>${h}</sub>`; }
        if (c === '\\') return cmd();
        i++;
        if (c === '+' || c === '-') { const bin = last === 'val'; last = 'op'; return `<span class="o${bin ? '' : ' u'}">${c === '-' ? '−' : '+'}</span>`; }
        if (c === '=' || c === '<' || c === '>') { last = 'op'; return `<span class="o">${esc(c)}</span>`; }
        if (c === '(' || c === '[') { last = 'open'; return c; }
        if (c === '&') return '';
        last = 'val'; return esc(c);
      }
      return seq();
    }
    
    function math(root) {
      root = root || document.body;
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue.includes('$') && !n.parentElement.closest('.cx,script,style,textarea,input,code') ? 1 : 2 }), nodes = [];
      while (w.nextNode()) nodes.push(w.currentNode);
      nodes.forEach(n => { const t = n.nodeValue, re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g; let m, at = 0, html = '', found = false;
        while ((m = re.exec(t))) { found = true; html += escH(t.slice(at, m.index)) + (m[1] !== undefined ? `<div class="cx d">${fx(m[1])}</div>` : `<span class="cx">${fx(m[2])}</span>`); at = re.lastIndex; }
        if (!found) return; html += escH(t.slice(at)); const sp = document.createElement('span'); sp.innerHTML = html; n.replaceWith(...sp.childNodes); });
    }
    /*ENDFX*/
    /* ===================== Utilidades ===================== */
    const R = String.raw;
    const fd = t => `<div class="cx d">${fx(t)}</div>`, fi = t => `<span class="cx">${fx(t)}</span>`;
    const colF = (txt, c) => `\\textcolor{${c}}{${txt}}`;
    const store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } } };
    const ACT = {}, INP = {};
    const RENDERS = []; const renderAll = () => RENDERS.forEach(f => { try { f(); } catch (e) { console.error(e); } });
    const stp = (n, c, title, body) => `<div class="stp" style="--c:${c}"><div class="sh"><span class="sn">${n}</span>${title}</div><div>${body}</div></div>`;
    const kpi = (l, v, c, k = 0) => `<span class="kpi" style="--c:${c};--k:${k}"><span class="kl">${l}</span><span class="kv">${v}</span></span>`;
    const leg = a => `<div class="leg"><b>Donde:</b> ${a.map(x => `<span>${fi(x[0])} = ${x[1]}</span>`).join('')}</div>`;
    const f2 = v => v.toFixed(2), f4 = v => v.toFixed(4), pc = v => (v * 100).toFixed(2) + ' %';
    /* Regla 10.2: resultados a EST_DEC decimales (2 por defecto). Si saldría 0.00 → 2 cifras significativas (o notación científica si < 0.0001).
       Los valores de la Tabla Z (Φ) y el valor p conservan 4 decimales con f4. */
    const DEC = window.EST_DEC ?? 2;
    const fR = v => { if (!isFinite(v)) return '—'; const s = v.toFixed(DEC); if (+s === 0 && v !== 0) return Math.abs(v) < 1e-4 ? v.toExponential(1).replace('e', ' × 10^').replace('^-', '^−') : String(+v.toPrecision(2)); return /^-0\.?0*$/.test(s) ? s.slice(1) : s; };
    const fz = z => (Math.abs(z) < 0.005 ? 0 : z).toFixed(2).replace('-', '−');
    const sg = v => String(v).replace('-', '−');
    /* ===================== Matemática de la normal ===================== */
    const SQ2PI = Math.sqrt(2 * Math.PI);
    const phi = z => Math.exp(-z * z / 2) / SQ2PI;                 /* densidad normal estándar */
    function Phi(z) {                                              /* F(z) = P(Z ≤ z), serie de Maclaurin: exacta a ~1e-15 */
      if (z < -9) return 0; if (z > 9) return 1;
      let s = z, t = z; for (let k = 1; k < 400; k++) { t *= z * z / (2 * k + 1); s += t; if (Math.abs(t) < 1e-18) break; }
      return Math.min(1, Math.max(0, 0.5 + phi(z) * s));
    }
    function Phinv(p) { if (p <= 0) return -Infinity; if (p >= 1) return Infinity; let lo = -9, hi = 9; for (let i = 0; i < 90; i++) { const m = (lo + hi) / 2; if (Phi(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; }
    const nd = (x, m, s) => phi((x - m) / s) / s;                  /* densidad N(m, s) */
    const nc = (x, m, s) => Phi((x - m) / s);
    const r4 = v => Math.round(v * 1e4 + 1e-9) / 1e4;
    const tabV = z => { const zz = Math.round(z * 100) / 100; return r4(Phi(zz)); };   /* lo que dice la tabla (4 decimales) */
    /* Binomial exacta (para la aproximación) */
    const lnT = [0, 0]; for (let i = 2; i <= 400; i++) lnT[i] = lnT[i - 1] + Math.log(i);
    const pmf = (n, x, p) => { if (x < 0 || x > n) return 0; if (p <= 0) return x === 0 ? 1 : 0; if (p >= 1) return x === n ? 1 : 0; return Math.exp(lnT[n] - lnT[x] - lnT[n - x] + x * Math.log(p) + (n - x) * Math.log(1 - p)); };
    /* Números pseudoaleatorios reproducibles */
    function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    const gauss = rn => { let u = 0; while (u === 0) u = rn(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rn()); };
    /* ===================== Gráficas SVG ===================== */
    function CH(o) {
      const W = o.W || 640, H = o.H || 270, l = o.l === undefined ? 46 : o.l, r = o.r || 16, t = o.t || 16, b = o.b === undefined ? 36 : o.b, x0 = o.x0, x1 = o.x1, y1 = o.y1;
      const sx = x => l + (x - x0) / (x1 - x0) * (W - l - r), sy = y => H - b - y / y1 * (H - t - b);
      const pth = (f, a, c, n = 180) => { let d = ''; for (let i = 0; i <= n; i++) { const x = a + (c - a) * i / n; d += (i ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(f(x)).toFixed(1); } return d; };
      const area = (f, a, c, n = 140) => pth(f, a, c, n) + `L${sx(c).toFixed(1)} ${sy(0)}L${sx(a).toFixed(1)} ${sy(0)}Z`;
      const axis = (ticks, fmt = String, yo = 0) => `<line class="axl" x1="${sx(x0)}" x2="${sx(x1)}" y1="${sy(0) + yo}" y2="${sy(0) + yo}"/>` + ticks.map(k => `<line class="axt" x1="${sx(k)}" x2="${sx(k)}" y1="${sy(0) + yo}" y2="${sy(0) + yo + 5}"/><text class="axx" x="${sx(k)}" y="${sy(0) + yo + 18}">${fmt(k)}</text>`).join('');
      const yax = (ticks, fmt) => ticks.map(k => `<line class="grd" x1="${l}" x2="${W - r}" y1="${sy(k)}" y2="${sy(k)}"/><text class="axy" x="${l - 6}" y="${sy(k) + 4}">${fmt(k)}</text>`).join('');
      const vline = (x, cls = '', h = y1) => `<line class="${cls}" x1="${sx(x)}" x2="${sx(x)}" y1="${sy(0)}" y2="${sy(h)}"/>`;
      const txt = (x, y, s, cls = '', anc = 'middle') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anc}">${s}</text>`;
      return { W, H, l, r, t, b, x0, x1, y1, sx, sy, pth, area, axis, yax, vline, txt, svg: (inner, cls = '') => `<svg class="ch ${cls}" viewBox="0 0 ${W} ${H}" role="img">${inner}</svg>` };
    }
    const tickSet = (a, b, step) => { const o = []; for (let v = Math.ceil(a / step - 1e-9) * step; v <= b + 1e-9; v += step) o.push(+v.toFixed(6)); return o; };
    const niceStep = (span, max = 10) => { const raw = span / max, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; };
    const KEEP = {};   /* bandera «animar» por sección: las acciones de pestañas/pasos la activan; los deslizadores no */
    const play = k => KEEP[k] ? 'play' : '';
    const bell = (cls, d, c, w = 3) => `<path class="cv ${cls}" pathLength="1" d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;

    const rd = z => { const za = Math.abs(z), t = Math.round(za * 100), row = Math.floor(t / 10) / 10, col = (t % 10) / 100; return { za, row, col, v: tabV(za) }; };

    /* ===================== Modal: tabla de la normal estándar ===================== */
    const TB = { tab: 'pos', hits: [], hov: null, pick: null };
    const TBT = [['pos', 'Φ(z), z ≥ 0 (como tu PDF)', '#2f9e44'], ['neg', 'Φ(z), z ≤ 0', '#1c7ed6'], ['area', 'Área de 0 a z', '#e8590c']];
    const tbVal = (z, tab) => tab === 'area' ? r4(tabV(Math.abs(z)) - .5) : tabV(z);
    function tbMini() {
      const z = TB.hov !== null ? TB.hov : TB.hits.length ? TB.hits[TB.hits.length - 1] : null, ch = CH({ W: 260, H: 150, x0: -4, x1: 4, y1: .43, l: 8, r: 8, t: 8, b: 24 });
      let s = ch.axis([-3, -2, -1, 0, 1, 2, 3], v => sg(v));
      if (z !== null) { const A = TB.tab === 'area' ? [0, z] : [-4, z]; s += `<path d="${ch.area(phi, Math.min(A[0], A[1]), Math.max(A[0], A[1]))}" fill="#ffa94d" opacity=".8"/>`; }
      s += bell('', ch.pth(phi, -4, 4), '#e03131', 2.5); if (z !== null) s += `<line x1="${ch.sx(z)}" x2="${ch.sx(z)}" y1="${ch.sy(0)}" y2="${ch.sy(phi(z))}" stroke="#0f172a" stroke-width="2"/>` + ch.txt(ch.sx(z), ch.sy(0) - 6, 'z=' + fz(z), 'cap s capw');
      $('#tb-mini').innerHTML = ch.svg(s);
      $('#tb-read').innerHTML = z === null ? 'Pasa el cursor sobre la tabla o escribe un valor de z.' : `<b>z = ${fz(z)}</b> → ${TB.tab === 'area' ? 'Área 0→z' : 'Φ(z) = P(Z ≤ z)'} = <b>${f4(tbVal(z, TB.tab))}</b>`;
    }
    function tbR() {
      $('#tb-tabs').innerHTML = TBT.map(t => `<button style="--c:${t[2]}" class="${TB.tab === t[0] ? 'on' : ''}" data-a="tbTab" data-v="${t[0]}">${t[1]}</button>`).join('');
      const neg = TB.tab === 'neg'; let h = '<table class="tbl-z"><thead><tr><th>z</th>' + Array.from({ length: 10 }, (_, c) => `<th data-c="${c}">${neg ? '−' : ''}0.0${c}</th>`).join('') + '</tr></thead><tbody>';
      for (let r = 0; r < 40; r++) { h += `<tr data-r="${r}"><th>${neg ? '−' : ''}${(r / 10).toFixed(1)}</th>`; for (let c = 0; c < 10; c++) { const z = (neg ? -1 : 1) * (r * 10 + c) / 100, hit = TB.hits.some(q => Math.abs(q - z) < 1e-9); h += `<td data-z="${z}" data-r="${r}" data-c="${c}" class="${hit ? 'hit' : ''}">${f4(tbVal(z, TB.tab)).replace(/^0/, TB.tab === 'area' ? '0' : '0')}</td>`; } h += '</tr>'; }
      $('#tb-body').innerHTML = h + '</tbody></table>';
      $('#tb-how').innerHTML = TB.tab === 'area' ? '<b>Cómo leer:</b> la fila da el entero y la décima de z; la columna, la centésima. El valor es el área entre 0 y z. Para $P(Z\\le z)$ con $z>0$ suma 0.5.' : '<b>Cómo leer:</b> la <b>fila</b> da el entero y la décima de z (1.2); la <b>columna</b>, la centésima (0.05). Su cruce es $\\Phi(1.25)=0.8944$. Para z negativo usa $\\Phi(-z)=1-\\Phi(z)$.'; math($('#tb-how'));
      tbMini();
      const hit = $('#tb-body td.hit'); if (hit) setTimeout(() => hit.scrollIntoView({ block: 'center', inline: 'center' }), 250);
    }
    function openTable(zs) {
      zs = (zs || []).filter(z => isFinite(z)).map(z => Math.max(-3.99, Math.min(3.99, Math.round(z * 100) / 100)));
      TB.tab = 'pos'; TB.hits = zs.map(z => Math.abs(z)); TB.hov = null; tbR();
      if (zs.length) { const L = zs.map(z => { const q = rd(z); return `z = ${fz(z)} → fila ${q.row.toFixed(1)}, columna ${q.col.toFixed(2)}: ${f4(q.v)}${z < 0 ? ` → Φ(${fz(z)}) = 1 − ${f4(q.v)} = ${f4(r4(1 - q.v))}` : ''}`; }); $('#tb-read').innerHTML = L.join('<br>'); }
      bootstrap.Modal.getOrCreateInstance($('#tableModal')).show();
    }
    ACT.tabOpen = () => openTable([]);
    ACT.tbTab = el => { TB.tab = el.dataset.v; TB.hits = []; const v = parseFloat($('#tb-z').value); if (!isNaN(v)) { INP.tbZ($('#tb-z')); return; } TB.hov = null; tbR(); };
    INP.tbZ = el => { let v = parseFloat(el.value); if (isNaN(v)) { TB.hits = []; tbR(); return; } v = Math.max(-3.99, Math.min(3.99, Math.round(v * 100) / 100)); if (v < 0 && TB.tab === 'pos') TB.tab = 'neg'; else if (v >= 0 && TB.tab === 'neg') TB.tab = 'pos'; TB.hits = [TB.tab === 'neg' ? v : Math.abs(v) === v ? v : Math.abs(v)]; TB.hov = v; tbR(); TB.hov = v; tbMini(); };
    function tbEvents() { const b = $('#tb-body');
      b.addEventListener('mouseover', e => { const td = e.target.closest('td'); if (!td) return; $$('#tb-body .hr,.hc,tr.hl,th.hl').forEach(x => x.classList.remove('hr', 'hc', 'hl')); const r = td.dataset.r, c = td.dataset.c; $$(`#tb-body td[data-r="${r}"]`).forEach(x => x.classList.add('hr')); $$(`#tb-body td[data-c="${c}"]`).forEach(x => x.classList.add('hc')); const tr = td.parentElement; tr.classList.add('hl'); $(`#tb-body th[data-c="${c}"]`).classList.add('hl'); TB.hov = +td.dataset.z; tbMini(); });
      b.addEventListener('mouseleave', () => { $$('#tb-body .hr,.hc,tr.hl,th.hl').forEach(x => x.classList.remove('hr', 'hc', 'hl')); TB.hov = null; tbMini(); });
      b.addEventListener('click', e => { const td = e.target.closest('td'); if (!td) return; $$('#tb-body td.pick').forEach(x => x.classList.remove('pick')); td.classList.add('pick'); TB.hits = [+td.dataset.z]; TB.hov = null; tbMini(); }); }

    /* ===================== Configuración de la página (la escribe js/labs/estN-uX-tYY.js) ===================== */
    const MOTOR = { clave: 'est', grupos: null, manual: null, formCats: null };
    const nf = v => String(v).replace('-', '−');                       /* signo menos tipográfico */
    const pct = v => (v * 100).toFixed(2) + ' %';
    const sci = v => v === 0 ? '0' : Math.abs(v) < 1e-4 ? v.toExponential(2).replace('e', ' × 10^').replace('^-', '^−') : f4(v);
    const lnC = (n, k) => k < 0 || k > n ? -Infinity : lnT[n] - lnT[k] - lnT[n - k];
    const comb = (n, k) => Math.round(Math.exp(lnC(n, k)));
    const kHit = k => { KEEP[k] = true; };

    /* ===================== Manual y formulario (fichas: definición → teorema → fórmula → uso → ejemplo) ===================== */
    const MN = { k: '', q: '' };
    function manDefs() { return MOTOR.manual ? MOTOR.manual() : []; }
    function manR() {
      const D = manDefs(); if (!D.length || !$('#man-nav')) return; const q = MN.q.trim().toLowerCase();
      $('#man-nav').innerHTML = D.filter(c => !q || (c.t + ' ' + c.def).toLowerCase().includes(q)).map(c => `<button style="--c:${c.c}" class="${MN.k === c.k ? 'on' : ''}" data-mk="${c.k}">${c.t}</button>`).join('');
      const c = D.find(x => x.k === MN.k) || D[0]; MN.k = c.k;
      $('#man-body').innerHTML = `<div style="--c:${c.c}"><div class="man-h">${c.t}</div>
        <div class="man-sec"><div class="man-lb"><i class="bi bi-bookmark-fill me-1"></i>Definición</div>${c.def}</div>
        ${c.thm && c.thm.length ? `<div class="man-sec"><div class="man-lb"><i class="bi bi-patch-check-fill me-1"></i>Teorema / regla / propiedad</div>${c.thm.map(t => `<div class="man-thm">${t}</div>`).join('')}</div>` : ''}
        ${c.f && c.f.length ? `<div class="man-sec"><div class="man-lb"><i class="bi bi-calculator-fill me-1"></i>Fórmula</div>${c.f.map(fd).join('')}${c.dn ? leg(c.dn) : ''}</div>` : ''}
        <div class="man-sec"><div class="man-lb"><i class="bi bi-compass-fill me-1"></i>Cómo se usa</div>${c.use}</div>
        ${c.ex ? `<div class="man-sec man-ex"><div class="man-lb"><i class="bi bi-lightbulb-fill me-1"></i>Ejemplo</div>${c.ex()}</div>` : ''}</div>`;
      math($('#man-body'));
    }
    function openManual(k) { if (k) MN.k = k; manR(); const el = $('#manualModal'); if (el && window.bootstrap) bootstrap.Modal.getOrCreateInstance(el).show(); }
    const FM = { cat: 'all' };
    function fmR() {
      if (!$('#fm-grid')) return; const D = manDefs(), cats = [['all', 'Todos', '#0f172a']].concat(MOTOR.formCats || (MOTOR.grupos || []).filter(g => g[0] !== 'f' && g[0] !== 'all'));
      $('#fm-cat').innerHTML = cats.map(c => `<button class="fchip" style="--c:${c[2]};${FM.cat === c[0] ? `background:${c[2]};color:#fff` : ''}" data-a="fmc" data-v="${c[0]}">${c[1]}</button>`).join('');
      $('#fm-grid').innerHTML = D.filter(c => c.f && c.f.length && (FM.cat === 'all' || c.cat === FM.cat)).map(c => `<div class="col-md-6 col-lg-4"><div class="fm" style="--c:${c.c}"><div class="ft">${c.t}</div><div class="ff">${c.f.slice(0, 2).map(fd).join('')}</div><div class="fe">${c.use}</div>${c.ex ? `<div class="fx"><b>Ejemplo:</b> ${c.ex()}</div>` : ''}${$('#manualModal') ? `<button class="btn btn-sm btn-outline-secondary rounded-pill mt-2" data-man="${c.k}"><i class="bi bi-book-half me-1"></i>Ficha completa</button>` : ''}</div></div>`).join('');
      math($('#fm-grid'));
    }
    ACT.fmc = el => { FM.cat = el.dataset.v; fmR(); };
    RENDERS.push(fmR);

    /* ===================== Navegación por grupos, «Siguiente» y arranque ===================== */
    let curGrp = 'all';
    function setGroup(g, scroll) {
      const G = MOTOR.grupos; if (!G) return; curGrp = g; store.set(MOTOR.clave + '-grp', g);
      $$('section.sec').forEach(s => { s.hidden = !(g === 'all' || s.dataset.g === g); }); $$('#sec-nav a').forEach(a => { a.hidden = !(g === 'all' || a.dataset.g === g); });
      $$('#grp-bar button').forEach(b => b.classList.toggle('active', b.dataset.g === g)); const act = G.find(x => x[0] === g); $('#grp-bar').style.setProperty('--g', act ? act[2] : '#0f172a'); $('#grp-bar').style.setProperty('--gt', window.Util && Util.tono ? Util.tono(act ? act[2] : '#0f172a') : (act ? act[2] : '#0f172a'));
      if (scroll) window.scrollTo({ top: Math.max(0, $('#content').offsetTop - 120), behavior: 'smooth' }); spy();
    }
    function spy() { const links = $$('#sec-nav a:not([hidden])'), y = window.scrollY + 190; let k = -1; links.forEach((a, i) => { const s = $(a.getAttribute('href')); if (s && !s.hidden && s.offsetTop <= y) k = i; }); $$('#sec-nav a').forEach(a => a.classList.remove('active')); if (k >= 0) links[k].classList.add('active'); const t = $('#to-top'); if (t) t.classList.toggle('on', window.scrollY > 600); }
    function navInit() {
      const secs = $$('section.sec');
      secs.forEach((s, i) => { const n = s.querySelector('.sec-h .num'); if (n) n.textContent = i + 1; });
      /* barra de secciones construida desde las secciones (número + data-s o título) */
      const nav = $('#sec-nav'); if (nav && !nav.children.length) nav.innerHTML = secs.map((s, i) => `<a href="#${s.id}" data-g="${s.dataset.g || ''}">${i + 1} ${escH(s.dataset.s || s.querySelector('h2').textContent)}</a>`).join('');
      const G = MOTOR.grupos;
      if (G && $('#grp-bar')) {
        /* V-130: el tono AA (--gt) va desde el principio; si lo pusiera después js/views/util.js, el botón activo haría una transición de color al cargar */
        $('#grp-bar').innerHTML = G.map(g => `<button data-g="${g[0]}" style="--g:${g[2]};--gt:${window.Util && Util.tono ? Util.tono(g[2]) : g[2]}"><i class="bi ${g[3]}"></i>${g[1]}</button>`).join('');
        $('#grp-bar').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setGroup(b.dataset.g, true); });
      } else if ($('#grp-bar')) $('#grp-bar').remove();
      secs.forEach((s, i) => { const nx = secs[i + 1], title = nx ? nx.querySelector('h2').textContent : null;
        /* SITIO: ninguna sección lleva botón «Siguiente»; solo la última conserva «Volver al inicio». */
        const sinBoton = !!nx;
        const bar = document.createElement('div'); bar.className = 'nextbar'; bar.innerHTML = `<span class="small text-muted">Sección ${i + 1} de ${secs.length}</span>${sinBoton ? '' : nx ? `<button class="btn btn-dark rounded-pill px-3">Siguiente: ${escH(title)} <i class="bi bi-arrow-right ms-1"></i></button>` : '<button class="btn btn-outline-dark rounded-pill px-3"><i class="bi bi-arrow-up me-1"></i>Volver al inicio</button>'}`;
        s.appendChild(bar);
        if (!sinBoton) bar.querySelector('button').addEventListener('click', () => { if (!nx) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; } if (G && curGrp !== 'all' && nx.dataset.g !== curGrp) setGroup(nx.dataset.g, false); setTimeout(() => nx.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40); }); });
      if (G) { let g = store.get(MOTOR.clave + '-grp'); if (!G.some(x => x[0] === g)) g = G[0][0]; const h = location.hash && $(location.hash); if (h && h.matches && h.matches('section.sec')) g = h.dataset.g; setGroup(g, false); if (h && h.matches && h.matches('section.sec')) setTimeout(() => h.scrollIntoView(), 50); }
      window.addEventListener('scroll', spy, { passive: true }); spy();
      const tt = $('#to-top'); if (tt) tt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
      /* enlaces a secciones de otro grupo: se cambia de grupo antes de desplazarse */
      document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a || a.closest('#sec-nav') && !G) return; const id = a.getAttribute('href'); if (id.length < 2) return; const s = document.getElementById(id.slice(1)); if (!s || !s.matches('section.sec')) return;
        e.preventDefault(); if (G && s.hidden) setGroup(curGrp === 'all' ? 'all' : s.dataset.g, false); setTimeout(() => s.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40); });
    }
    function eventsInit() {
      document.addEventListener('click', e => {
        const m = e.target.closest('[data-man]'); if (m) { e.preventDefault(); openManual(m.dataset.man || MN.k); return; }
        const k = e.target.closest('#manualModal [data-mk]'); if (k) { MN.k = k.dataset.mk; manR(); const mb = $('#manualModal .modal-body'); if (mb) mb.scrollTo({ top: 0, behavior: 'smooth' }); return; }
        const b = e.target.closest('[data-a]'); if (b && ACT[b.dataset.a]) ACT[b.dataset.a](b, e); });
      document.addEventListener('input', e => { const t = e.target.closest('[data-in]'); if (t && INP[t.dataset.in]) INP[t.dataset.in](t); });
      document.addEventListener('keydown', e => { if (e.key === 'Enter') { const t = e.target.closest('[data-enter]'); if (t && ACT[t.dataset.enter]) ACT[t.dataset.enter](t); } });
      const q = $('#man-q'); if (q) q.addEventListener('input', e => { MN.q = e.target.value; manR(); });
      const a = $('#anim-sw'); if (a) { const applyAn = () => { document.body.classList.toggle('no-anim', !a.checked); store.set(MOTOR.clave + '-anim', a.checked ? '1' : '0'); }; a.checked = store.get(MOTOR.clave + '-anim') !== '0'; applyAn(); a.addEventListener('change', applyAn); }
    }
    document.addEventListener('DOMContentLoaded', () => {
      if ($('#tb-body')) tbEvents();
      eventsInit(); navInit(); renderAll(); math(document.body);
      $$('.rv').forEach(el => el.classList.add('in'));
    });

    /* ---- Código de color de los pasos (d datos · f fórmula · c cálculo · v comprobación · r respuesta) ---- */
    const KC = { d: '#1c7ed6', f: '#7048e8', c: '#f08c00', v: '#2f9e44', r: '#e03131' };
    const stk = (n, k, title, body) => stp(n, KC[k], title, body).replace('class="stp"', `class="stp" data-k="${k}"`);
    const ans = t => `<div class="est-ans mt-2">${t}</div>`;
    const datosIlus = '<span class="badge rounded-pill text-bg-light border fw-normal">Datos ilustrativos</span>';

    /* ---- Campana normal con regiones sombreadas: o = { mu, sd, reg:[[a,b,color]], H, et:'x̄', z:true, marcas:[[x,texto,color]] } ---- */
    function campana(o) {
      const mu = o.mu, sd = o.sd, x0 = mu - 4 * sd, x1 = mu + 4 * sd, y1 = nd(mu, mu, sd) * 1.15, c = CH({ x0, x1, y1, H: o.H || 250, b: o.z === false ? 36 : 50 });
      const f = x => nd(x, mu, sd); let s = '';
      (o.reg || []).forEach(([a, b, col]) => { const lo = Math.max(x0, a), hi = Math.min(x1, b); if (hi > lo) s += `<path d="${c.area(f, lo, hi)}" fill="${col || '#e03131'}" opacity=".5"/>`; });
      const tk = [-3, -2, -1, 0, 1, 2, 3].map(k => mu + k * sd);
      s += c.axis(tk, v => +v.toFixed(o.dec === undefined ? 2 : o.dec));
      if (o.z !== false) s += tk.map((v, k) => `<text class="axx" x="${c.sx(v)}" y="${c.sy(0) + 33}" fill="#7048e8" style="fill:#7048e8">z=${k - 3}</text>`).join('');
      s += bell(o.pl || '', c.pth(f, x0, x1), o.col || '#1c7ed6', 3);
      s += `<line x1="${c.sx(mu)}" x2="${c.sx(mu)}" y1="${c.sy(0)}" y2="${c.sy(y1 / 1.15)}" stroke="#2f9e44" stroke-width="1.6" stroke-dasharray="5 4"/>`;
      (o.marcas || []).forEach(([x, t, col, an], i) => { const xx = Math.max(x0, Math.min(x1, x)), e = an === 'end'; s += `<line x1="${c.sx(xx)}" x2="${c.sx(xx)}" y1="${c.sy(0)}" y2="${c.t + 14 + i * 14}" stroke="${col || '#0f172a'}" stroke-width="2"/><text x="${c.sx(xx) + (e ? -4 : 4)}" y="${c.t + 12 + i * 14}" text-anchor="${e ? 'end' : 'start'}" font-size="11" font-weight="800" fill="${col || '#0f172a'}">${t}</text>`; });
      if (o.et) s += c.txt(c.W - c.r, c.H - 4, o.et, 'cap s', 'end');
      return c.svg(s);
    }
    /* Φ con 4 decimales como en la tabla, y su lectura */
    const PhiT = z => tabV(Math.max(-3.99, Math.min(3.99, z)));
    const z2 = z => (Math.round(z * 100) / 100);
