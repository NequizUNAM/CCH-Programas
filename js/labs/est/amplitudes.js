/* Código de la página Aula «amplitudes» del autor (separado por tools/separar_aula_est.py).
   Ajustes para el sitio marcados con «SITIO». */
window.AulaDatos||(window.AulaDatos={link(){},controls(){},dirty(){}});

/*FX*/
    /* ---- Renderizador estilo calculadora: convierte la notación de fórmulas a HTML (fracciones apiladas, √ con vinculum, exponentes elevados) ---- */
    const UNK = [];
    function fx(src) {
      const s = String(src); let i = 0, last = 'start';
      const esc = c => c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '&' ? '&amp;' : c;
      const SP = { ';': '.28em', ',': '.17em', ':': '.22em', ' ': '.3em', '!': '0', quad: '1em', qquad: '2em' };
      const SYM = { lceil: '⌈', rceil: '⌉', Delta: 'Δ', ne: '≠', rightarrow: '→', cdot: '·', times: '×', div: '÷', Rightarrow: '⇒', Leftrightarrow: '⇔', to: '→', approx: '≈', neq: '≠', pm: '±', mp: '∓', checkmark: '✓', le: '≤', ge: '≥', leq: '≤', geq: '≥', infty: '∞', ldots: '…', cdots: '⋯', circ: '°', alpha: 'α', beta: 'β', gamma: 'γ', theta: 'θ', pi: 'π' };
      const OPS = new Set(['ne', 'rightarrow', 'cdot', 'times', 'div', 'Rightarrow', 'Leftrightarrow', 'to', 'approx', 'neq', 'pm', 'mp', 'le', 'ge', 'leq', 'geq']);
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
          case 'frac': case 'dfrac': { const a = arg(), b = arg(); last = 'val'; return `<span class="fr"><span class="nu">${a}</span><span class="de">${b}</span></span>`; }
          case 'sqrt': { let ix = ''; if (s[i] === '[') { const j = s.indexOf(']', i); ix = fx(s.slice(i + 1, j)); i = j + 1; } const x = arg(); last = 'val'; return `<span class="rd">${ix ? `<sup class="ix">${ix}</sup>` : ''}${RAD}<span class="rx">${x}</span></span>`; }
          case 'left': { const d1 = delim(), inner = seq('R'); i += 6; const d2 = delim(); last = 'val'; const tall = /class="(fr|rd|cs)"/.test(inner); return `<span class="gp${tall ? ' tall' : ''}"><span class="pg">${d1}</span><span class="gi">${inner}</span><span class="pg">${d2}</span></span>`; }
          case 'textcolor': { const col = raw(), h = arg(); last = 'val'; return `<span style="color:${col.replace(/[^#\w(),.%]/g, '')}">${h}</span>`; }
          case 'text': case 'operatorname': case 'mathrm': { const t = raw(); last = 'val'; return `<span class="tx">${[...t].map(esc).join('')}</span>`; }
          case 'bar': case 'tilde': case 'hat': { const x = arg(); last = 'val'; return `<span class="ac ${name}">${x}</span>`; }
          case 'mathbf': { const h = arg(); last = 'val'; return `<b>${h}</b>`; }
          case 'log': last = 'val'; return '<span class="tx">log</span>';
          case 'sum': { let lo = '', hi = ''; while (s[i] === '_' || s[i] === '^') { const t = s[i++], h = arg(); if (t === '_') lo = h; else hi = h; } last = 'val'; return `<span class="sm"><span class="sh">${hi}</span><span class="sg">∑</span><span class="sl">${lo}</span></span>`; }
          case 'pop': { const id = raw().replace(/[^\w-]/g, ''), h = arg(); last = 'val'; return `<span class="pp" data-pop="${id}" tabindex="0" role="button">${h}</span>`; }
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
    /*ENDFX*/
    const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
    const T = String.raw;
    const fmt = (x, d = 4) => isFinite(x) ? String(+x.toFixed(d)) : '—';
    const r10 = x => Math.round(x * 1e10) / 1e10;
    const f2 = x => { if (!isFinite(x)) return '—'; const v = x.toFixed(2); return v === '-0.00' ? '0.00' : v; };
    const DEC = window.EST_DEC ?? 2;   /* Regla 10.2: resultados a 2 decimales; fmt sin decimales conserva la precisión de los datos */
    const sturgesK = n => 1 + 3.322 * Math.log10(n);
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

    /* ---------- Colores y fórmulas ---------- */
    const CL = { n: '#343a40', xi: '#2f9e44', fi: '#d6336c', A: '#0ca678', Li: '#1c7ed6', Ls: '#e03131', fa: '#e03131', fmed: '#f08c00', d1: '#7048e8', d2: '#0c8599', sup: '#e03131', inf: '#1c7ed6', R: '#495057', mean: '#1864ab', median: '#e8590c', mode: '#7048e8' };
    const MC = { mean: CL.mean, median: CL.median, mode: CL.mode };
    const MS = [{ k: 'mean', name: 'Media', ic: 'bi-graph-up' }, { k: 'median', name: 'Mediana', ic: 'bi-distribute-vertical' }, { k: 'mode', name: 'Moda', ic: 'bi-bar-chart-fill' }];
    const K = (c, s) => T`\textcolor{${c}}{${s}}`;
    const fd = t => `<div class="cx d">${fx(t)}</div>`, fi = t => `<span class="cx">${fx(t)}</span>`;
    const F = {
      amp: T`${K(CL.A, 'A')} \;=\; ${K(CL.Ls, 'L_s')} - ${K(CL.Li, 'L_i')} + u`,
      ampR: T`${K(CL.A, 'A')} \;=\; \frac{R}{k} \;=\; \frac{${K(CL.sup, 'X_{sup}')} - ${K(CL.inf, 'X_{inf}')}}{k}`,
      ampReal: T`${K(CL.A, 'A_{real}')} \;=\; F_{sup} - F_{inf} = A \qquad (\text{si } A \cdot k = R\text{: la última mide } A + u)`,
      range: T`R \;=\; ${K(CL.sup, 'X_{sup}')} \;-\; ${K(CL.inf, 'X_{inf}')}`,
      check: T`A \cdot k = R \;\Rightarrow\; \text{pura} \qquad A \cdot k \neq R \;\Rightarrow\; \text{impura (se redondea)}`,
      sturges: T`${K('#0c8599', 'k')} \;=\; 1 + 3.322 \, \log_{10}(${K(CL.n, 'n')})`,
      xi: T`${K(CL.xi, 'x_i')} \;=\; \frac{L_i + L_s}{2}`,
      front: T`F_{inf} = L_i - \frac{u}{2} \qquad F_{sup} = L_s + \frac{u}{2} \qquad u = 10^{-d}`,
      fr: T`f_r = \frac{${K(CL.fi, 'f_i')}}{${K(CL.n, 'n')}}`,
      fa: T`Fa_j = Fa_{j-1} + ${K(CL.fi, 'f_j')}`,
      mean: T`${K(CL.mean, '\\bar{x}')} \;=\; \frac{\sum_{i=1}^{k} ${K(CL.fi, 'f_i')} \cdot ${K(CL.xi, 'x_i')}}{${K(CL.n, 'n')}}`,
      median: T`${K(CL.median, '\\tilde{x}')} \;=\; ${K(CL.Li, 'L_i')} + \left( \frac{\frac{${K(CL.n, 'n')}}{2} - ${K(CL.fa, '\\sum fa')}}{${K(CL.fmed, 'f_{med}')}} \right) ${K(CL.A, 'A')}`,
      mode: T`${K(CL.mode, '\\hat{x}')} \;=\; ${K(CL.Li, 'L_i')} + \left( \frac{${K(CL.d1, '\\Delta_1')}}{${K(CL.d1, '\\Delta_1')} + ${K(CL.d2, '\\Delta_2')}} \right) ${K(CL.A, 'A')}`
    };
    const LEG = {
      amp: [['A', 'Amplitud (o tamaño) de la clase: distancia de su L_i al L_i de la siguiente', CL.A], ['L_s', 'Límite superior de la clase (sí pertenece)', CL.Ls], ['L_i', 'Límite inferior de la clase (sí pertenece)', CL.Li], ['u', 'Unidad de medida (1 con enteros): se suma porque la clase es cerrada e incluye ambos límites', CL.R]],
      ampR: [['A', 'Amplitud que se usará en todas las clases', CL.A], ['R', 'Rango o recorrido de los datos', CL.R], ['k', 'Número de clases deseadas', CL.R], ['X_{sup}', 'Dato mayor (límite superior de los datos)', CL.sup], ['X_{inf}', 'Dato menor (límite inferior de los datos)', CL.inf]],
      ampReal: [['A_{real}', 'Amplitud medida entre las fronteras reales', CL.A], ['F_{sup}', 'Frontera real superior', CL.Ls], ['F_{inf}', 'Frontera real inferior', CL.Li], ['u', 'Unidad de medida de los datos (1 si son enteros)', CL.R]],
      xi: [['x_i', 'Marca de clase (punto medio del intervalo)', CL.xi], ['L_i', 'Límite inferior', CL.Li], ['L_s', 'Límite superior', CL.Ls]],
      front: [['F_{inf}', 'Frontera real inferior de la clase', CL.Li], ['F_{sup}', 'Frontera real superior de la clase', CL.Ls], ['u', 'Unidad de medida de los datos (1 para enteros, 0.1 con un decimal…)', CL.R], ['d', 'Decimales con los que se miden los datos', CL.R]],
      mean: [['\\bar{x}', 'Media aritmética de la muestra', CL.mean], ['\\sum', 'Suma de todas las clases', CL.R], ['f_i', 'Frecuencia de la clase', CL.fi], ['x_i', 'Marca de clase', CL.xi], ['n', 'Tamaño de la muestra', CL.n]],
      median: [['\\tilde{x}', 'Mediana de la muestra', CL.median], ['L_i', 'Límite inferior de la clase donde está la mediana (primera con Fa ≥ n/2)', CL.Li], ['n', 'Tamaño de la muestra', CL.n], ['\\sum fa', 'Suma de las frecuencias anteriores a la clase mediana', CL.fa], ['f_{med}', 'Frecuencia de la clase mediana', CL.fmed], ['A', 'Amplitud de la clase mediana', CL.A]],
      mode: [['\\hat{x}', 'Moda de la muestra', CL.mode], ['L_i', 'Límite inferior de la clase modal (la de mayor frecuencia)', CL.Li], ['\\Delta_1', 'Frecuencia modal menos la de la clase anterior', CL.d1], ['\\Delta_2', 'Frecuencia modal menos la de la clase siguiente', CL.d2], ['A', 'Amplitud de la clase modal', CL.A]]
    };
    Object.assign(F, {
      interval: T`${K(CL.Li, 'L_i')} \;\le\; x \;\le\; ${K(CL.Ls, 'L_s')}`,
      varSum: T`\sum_{j=1}^{k} ${K(CL.A, 'A_j')} \;=\; ${K(CL.R, 'R')} \;=\; ${K(CL.sup, 'X_{sup}')} - ${K(CL.inf, 'X_{inf}')}`,
      varLim: T`L_{i,1} = X_{inf} \qquad L_{s,j} = L_{i,j} + ${K(CL.A, 'A_j')} - u \qquad L_{i,j+1} = L_{s,j} + u`,
      varLast: T`${K(CL.A, 'A_k')} \;=\; R - (A_1 + A_2 + \cdots + A_{k-1})`,
      dens: T`${K(CL.d1, 'h_j')} \;=\; \frac{${K(CL.fi, 'f_j')}}{${K(CL.A, 'A_j')}}`,
      modeVar: T`${K(CL.mode, '\\hat{x}')} \;=\; ${K(CL.Li, 'L_i')} + \left( \frac{${K(CL.d1, 'h_i - h_{i-1}')}}{${K(CL.d1, 'h_i - h_{i-1}')} + ${K(CL.d2, 'h_i - h_{i+1}')}} \right) ${K(CL.A, 'A_i')}`
    });
    Object.assign(LEG, {
      interval: [['L_i', 'Límite inferior del intervalo (sí pertenece)', CL.Li], ['L_s', 'Límite superior (también pertenece: la clase es cerrada)', CL.Ls], ['x', 'Cualquier valor que cae en la clase', CL.xi]],
      varSum: [['A_j', 'Amplitud de la clase j (cada clase puede medir distinto)', CL.A], ['k', 'Número de clases', CL.R], ['R', 'Rango de los datos', CL.R], ['X_{sup}', 'Dato mayor', CL.sup], ['X_{inf}', 'Dato menor', CL.inf]],
      varLim: [['L_{i,j}', 'Límite inferior de la clase j', CL.Li], ['L_{s,j}', 'Límite superior de la clase j', CL.Ls], ['A_j', 'Amplitud de la clase j', CL.A]],
      varLast: [['A_k', 'Amplitud de la última clase: lo que falta para llegar al rango', CL.A], ['R', 'Rango', CL.R]],
      dens: [['h_j', 'Densidad de frecuencia: datos por cada unidad de amplitud', CL.d1], ['f_j', 'Frecuencia de la clase j', CL.fi], ['A_j', 'Amplitud de la clase j', CL.A]],
      modeVar: [['\\hat{x}', 'Moda de la muestra', CL.mode], ['L_i', 'Límite inferior de la clase modal (la de mayor densidad)', CL.Li], ['h_i', 'Densidad de la clase modal', CL.d1], ['h_{i-1}', 'Densidad de la clase anterior (0 si no hay)', CL.d1], ['h_{i+1}', 'Densidad de la clase siguiente (0 si no hay)', CL.d2], ['A_i', 'Amplitud de la clase modal', CL.A]],
      fr: [['f_r', 'Frecuencia relativa de la clase (proporción de datos)', CL.fi], ['f_i', 'Frecuencia de la clase', CL.fi], ['n', 'Tamaño de la muestra', CL.n]],
      fa: [['Fa_j', 'Frecuencia acumulada hasta la clase j', CL.fa], ['f_j', 'Frecuencia de la clase j', CL.fi]]
    });
    const legRows = arr => arr.map(([s, t, c]) => `<div class="legend-row"><span class="vchip" style="--c:${c}">${fi(s)}</span><span>${t}</span></div>`).join('');

    const escH = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    function math(root) {
      root = root || document.body;
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue.includes('$') && !n.parentElement.closest('.cx,script,style,textarea,input,code') ? 1 : 2 }), nodes = [];
      while (w.nextNode()) nodes.push(w.currentNode);
      nodes.forEach(n => { const t = n.nodeValue, re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g; let m, at = 0, html = '', found = false;
        while ((m = re.exec(t))) { found = true; html += escH(t.slice(at, m.index)) + (m[1] !== undefined ? fd(m[1]) : fi(m[2])); at = re.lastIndex; }
        if (!found) return; html += escH(t.slice(at)); const sp = document.createElement('span'); sp.innerHTML = html; n.replaceWith(...sp.childNodes); });
    }

    /* ---------- Popovers con el paso a paso de cada operación ---------- */
    let POPS = {}, PID = 0;
    // lines: [caption, tex, 'res'?] | [caption, html, 'html'] | 'texto'
    function reg(title, lines, color) {
      const id = 'p' + (++PID);
      POPS[id] = { t: `<i class="bi bi-calculator-fill me-1" style="color:${color || '#7dd3fc'}"></i>${title}`, h: lines.map(l => typeof l === 'string' ? `<div class="pn">${l}</div>`
        : l[2] === 'html' ? `<div class="pcap">${l[0]}</div><div class="pm">${l[1]}</div>` : `<div class="pcap">${l[0]}</div><div class="pf${l[2] === 'res' ? ' res' : ''}">${fi(l[1])}</div>`).join('') };
      return id;
    }
    const pp = (id, tex) => T`\pop{${id}}{${tex}}`;
    function initPops(root) {
      (root || document).querySelectorAll('[data-pop]').forEach(el => {
        const d = POPS[el.dataset.pop]; if (!d || bootstrap.Popover.getInstance(el)) return;
        new bootstrap.Popover(el, { trigger: 'click', html: true, sanitize: false, placement: 'auto', container: 'body', customClass: 'calc-pop', title: d.t, content: d.h, fallbackPlacements: ['top', 'bottom', 'right', 'left'] });
      });
    }
    const hideAllPops = () => $$('[data-pop]').forEach(el => { const p = bootstrap.Popover.getInstance(el); if (p) p.hide(); });
    document.addEventListener('show.bs.popover', e => $$('[data-pop]').forEach(el => { if (el !== e.target) { const p = bootstrap.Popover.getInstance(el); if (p) p.hide(); } }));
    document.addEventListener('click', e => { if (!e.target.closest('[data-pop],.popover')) hideAllPops(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') hideAllPops(); if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-pop]')) { e.preventDefault(); e.target.click(); } });

    /* ---------- Intervalos: tipos y pertenencia ---------- */
    const TYPES = {
      cc: { l: '[', r: ']', lc: true, rc: true, name: 'Cerrado', sub: 'incluye ambos' },
      ca: { l: '[', r: ')', lc: true, rc: false, name: 'Semiabierto der.', sub: 'incluye el inferior' },
      ac: { l: '(', r: ']', lc: false, rc: true, name: 'Semiabierto izq.', sub: 'incluye el superior' },
      aa: { l: '(', r: ')', lc: false, rc: false, name: 'Abierto', sub: 'no incluye ninguno' }
    };
    const notation = (a, b, t) => `${t.l}${fmt(a)}, ${fmt(b)}${t.r}`;
    const inside = (v, a, b, t) => { const ea = Math.abs(v - a) < 1e-9, eb = Math.abs(v - b) < 1e-9; if (ea) return t.lc; if (eb) return t.rc; return v > a && v < b; };
    function gridVals(a, b, u) { const out = []; for (let i = Math.round(a / u); i <= Math.round(b / u); i++) out.push(r10(i * u)); return out; }

    /* ---------- Estado ---------- */
    const S = { lo: 55, hi: 100, d: 2, n: 60, k: 9, fi: [], dist: 'bell', real: false, m: 'mean', sel: 2, vt: 'auto', var: false, ws: [], wKey: '', wVer: 0 };
    let SOURCE_VALUES = null;
    let ST = null, RP = [], HP = {}, TOT = {}, ANIM = false, VKEY = '', SELPOP = null;
    const lab = r => `[${fmt(r.Li)}, ${fmt(r.Ls)}${r.closed ? ']' : ')'}`, labF = r => `[${fmt(r.lb)}, ${fmt(r.ub)}${r.closed ? ']' : ')'}`;
    const sumList = (a, f = x => x) => a.length > 6 ? [...a.slice(0, 3).map(f), '\\cdots', f(a[a.length - 1])].join(' + ') : a.map(f).join(' + ');

    function alloc(w, n) {
      const t = w.reduce((a, b) => a + b, 0), q = w.map(x => x / t * n), fl = q.map(Math.floor);
      let rest = n - fl.reduce((a, b) => a + b, 0);
      q.map((v, i) => [v - Math.floor(v), i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (rest > 0) { fl[i]++; rest--; } });
      return fl;
    }
    function genW(k, kind) {
      if (kind === 'flat') return Array(k).fill(1);
      if (kind === 'rand') { const ctr = (.2 + Math.random() * .6) * (k - 1), sg = Math.max(.9, k * (.12 + Math.random() * .2)); return Array.from({ length: k }, (_, j) => Math.exp(-.5 * ((j - ctr) / sg) ** 2) * (.55 + Math.random() * .9) + .02); }
      const ctr = (k - 1) / 2, sg = Math.max(.9, k / 4.2); return Array.from({ length: k }, (_, j) => Math.exp(-.5 * ((j - ctr) / sg) ** 2) + .01);
    }
    const genFi = kind => alloc(genW(S.k, kind).map((w, j) => kind !== 'flat' && S.var ? w * (S.ws[j] > 0 ? S.ws[j] : 1) : w), S.n);
    // Amplitudes aleatorias que suman exactamente el rango (en unidades de medida u)
    function genWs() {
      const lo = parseFloat($('#lo').value), hi = parseFloat($('#hi').value), d = +$('#dec').value, u = 1 / Math.pow(10, d), k = S.k, Rn = Math.round((hi - lo) / u);
      if (!isFinite(Rn) || Rn < 1) return Array(k).fill(1);
      if (Rn <= k) return Array(k).fill(u);
      let un = Array(k).fill(1);
      for (let t = 0; t < 15; t++) { const w = Array.from({ length: k }, () => .3 + Math.random() * 1.7); un = alloc(w, Rn - k).map(v => v + 1); if (new Set(un).size > 1) break; }
      return un.map(v => r10(v * u));
    }
    function syncW(force) {
      if (!S.var) return;
      const key = [$('#lo').value, $('#hi').value, $('#dec').value, S.k].join('|');
      if (force || key !== S.wKey || S.ws.length !== S.k) { S.ws = genWs(); S.wKey = key; S.wVer++; }
    }

    /* ---------- Núcleo de cálculo (sin DOM) ---------- */
    function build(o) {
      const { lo, c, k, d, fi: fr0, real, closedEnd, vary } = o, u = 1 / Math.pow(10, d), ws = o.ws || Array(k).fill(c);
      let acc = lo;
      /* SITIO: clases CERRADAS [Li, Ls] (se incluyen ambos límites). La siguiente empieza una unidad después:
         Ls = Li(siguiente) − u. Amplitud A = Ls − Li + u = Fsup − Finf. Si A·k = R (pura), la última clase
         se extiende hasta X_sup (ext: A + u) para no dejar fuera el dato mayor. Las frecuencias no cambian. */
      const rows = Array.from({ length: k }, (_, j) => {
        /* README Regla 10.3: todas cerradas [Li, Ls]; la última, cerrada a abierta [Li, Ls).
           top = mayor valor que cabe en la clase (Ls si es cerrada; Ls − u si es abierta). */
        const Li = r10(acc), nx = r10(acc + ws[j]), last = j === k - 1, ext = last && closedEnd, closed = !last;
        const Ls = last ? (ext ? r10(nx + u) : nx) : r10(nx - u), top = closed ? Ls : r10(Ls - u), xi = r10((Li + top) / 2); acc = nx;
        const A = r10(top - Li + u);
        let L = Li, w = A, x = xi, lb = null, ub = null;
        if (real) { lb = r10(Li - u / 2); ub = r10(top + u / 2); L = lb; w = r10(ub - lb); x = r10((lb + ub) / 2); }
        return { j, Li, Ls, top, A, xi, lb, ub, L, w, x, fi: fr0[j] | 0, closed, ext };
      });
      const n = rows.reduce((a, r) => a + r.fi, 0); let Fa = 0, sfx = 0;
      rows.forEach(r => { r.fx = r.x * r.fi; sfx += r.fx; r.fr = n ? r.fi / n : 0; r.faPrev = Fa; Fa += r.fi; r.Fa = Fa; });
      const mean = n ? sfx / n : NaN, half = n / 2, mi = Math.max(0, rows.findIndex(r => r.Fa >= half)), mr = rows[mi];
      const median = n ? mr.L + ((half - mr.faPrev) / mr.fi) * mr.w : NaN;
      rows.forEach(r => { r.h = r.fi / r.w; });
      let modals, oi, hprev = 0, hnext = 0;
      if (vary) { const hm = Math.max(...rows.map(r => r.h)); modals = rows.filter(r => Math.abs(r.h - hm) < 1e-9).map(r => r.j); }
      else { const maxF = Math.max(...rows.map(r => r.fi)); modals = rows.filter(r => r.fi === maxF).map(r => r.j); }
      oi = modals[0]; const or = rows[oi];
      const fprev = oi > 0 ? rows[oi - 1].fi : 0, fnext = oi < k - 1 ? rows[oi + 1].fi : 0;
      hprev = oi > 0 ? rows[oi - 1].h : 0; hnext = oi < k - 1 ? rows[oi + 1].h : 0;
      const d1 = vary ? or.h - hprev : or.fi - fprev, d2 = vary ? or.h - hnext : or.fi - fnext;
      const mode = n && d1 + d2 > 1e-12 ? or.L + (d1 / (d1 + d2)) * or.w : NaN;
      return { lo, c, k, d, u, rows, ws, var: !!vary, n, sfx, mean, half, mi, median, modals, oi, fprev, fnext, hprev, hnext, d1, d2, mode, real, closedEnd, val: { mean, median, mode } };
    }
    function binObservations(values, lo, widths) {
      const counts = Array(widths.length).fill(0);
      values.forEach(value => {
        let edge = lo, j = 0;
        while (j < widths.length - 1 && value >= r10(edge + widths[j]) - 1e-9) { edge = r10(edge + widths[j]); j++; }
        counts[j]++;
      });
      return counts;
    }
    function calc() {
      const lo = S.lo, hi = S.hi, k = S.k, d = S.d;
      if (!isFinite(lo) || !isFinite(hi)) return { err: 'Escribe el límite inferior y el límite superior (números).' };
      if (hi <= lo) return { err: 'El límite superior debe ser mayor que el límite inferior.' };
      if (SOURCE_VALUES) {
        const mn = Math.min(...SOURCE_VALUES), mx = Math.max(...SOURCE_VALUES);
        const fuera = SOURCE_VALUES.filter(v => v < lo - 1e-9 || v > hi + 1e-9).length;
        if (lo > mn + 1e-9) return { err: `Con los datos de la hoja, el límite inferior debe ser menor o igual que el dato menor (${fmt(mn)}): con ${fmt(lo)} quedan ${fuera} dato(s) fuera de las clases.` };
        if (hi < mx - 1e-9) return { err: `Con los datos de la hoja, el límite superior debe ser mayor o igual que el dato mayor (${fmt(mx)}): con ${fmt(hi)} quedan ${fuera} dato(s) fuera de las clases.` };
      }
      const R = r10(hi - lo), p = Math.pow(10, d);
      const raw = R / k, trunc = Math.floor(raw * p + 1e-9) / p, prod = r10(trunc * k), pure = Math.abs(prod - R) < 1e-9;
      let c = pure ? trunc : Math.ceil(raw * p - 1e-9) / p, ws;
      if (S.var) {
        ws = Array.from({ length: k }, (_, j) => { const v = S.ws[j]; return isFinite(v) && v > 0 ? Math.max(1 / p, Math.round(v * p) / p) : 1 / p; });
        c = r10(ws.reduce((a, b) => a + b, 0) / k);
      } else {
        if (!(c > 0)) return { err: 'La amplitud resulta 0: aumenta los decimales o amplía el rango.' };
        ws = Array(k).fill(c);
      }
      const sumW = r10(ws.reduce((a, b) => a + b, 0)), closedEnd = Math.abs(hi - r10(lo + sumW)) < 1e-9;
      const fi = SOURCE_VALUES ? binObservations(SOURCE_VALUES, lo, ws) : S.fi;
      if (SOURCE_VALUES) S.fi = fi;
      const s = build({ lo, c, k, d, fi, real: S.real, closedEnd, ws, vary: S.var });
      return Object.assign(s, { hi, R, sumW, step: { raw, trunc, prod, pure }, fine: [lo, hi].some(v => Math.abs(v * p - Math.round(v * p)) > 1e-7) });
    }

    /* ---------- Instructivo de la amplitud ---------- */
    function renderVarSteps(s) {
      const f = fmt, st = [];
      const diff = r10(s.sumW - s.R), v = Math.abs(diff) < 1e-9 ? `<span class="verdict pure">suma exacta: cubre el rango</span>` : diff < 0 ? `<span class="verdict impure">faltan ${f(-diff)}: no llega al dato mayor</span>` : `<span class="verdict impure">sobran ${f(diff)}: se pasa del dato mayor</span>`;
      const chips = s.rows.length > 6 ? [...s.rows.slice(0, 3), null, s.rows[s.k - 1]] : s.rows, md = s.rows[s.oi];
      $('#steps').innerHTML = [
        ['#e03131', 'Hallar el rango', `$R = X_{sup} - X_{inf} = ${f(s.hi)} - ${f(s.lo)} = ${f(s.R)}$`],
        ['#0ca678', 'Repartir el rango en $k$ amplitudes', `$A_1 + \\cdots + A_k = ${sumList(s.ws, f)} = ${f(s.sumW)}$<div class="mt-1">${v}</div>`],
        ['#1c7ed6', 'Encadenar los límites', `Cada clase empieza donde termina la anterior:<div class="d-flex flex-wrap gap-1 mt-1">${chips.map(r => r ? `<span class="cmp-chip">${lab(r)}</span>` : '<span class="cmp-chip">…</span>').join('')}</div>`],
        ['#d6336c', 'Densidad para comparar', `$h_j = f_j / A_j$. La más alta está en la clase ${md.j + 1}: $h = ${md.fi} / ${f(md.w)} = ${f(md.h, DEC)}$`]
      ].map(([c, t, body], i) => `<div class="col-md-6 col-xl-3"><div class="istep" style="--c:${c};animation-delay:${i * 90}ms"><h6><span class="badge-n">${i + 1}</span>${t}</h6><div class="small">${body}</div></div></div>`).join('');
    }
    function renderVarLive(s) {
      const box = $('#var-live');
      if (!S.var) { box.innerHTML = `<div class="col-12"><div class="small text-muted"><i class="bi bi-info-circle me-1"></i>Activa «Diferentes amplitudes» (arriba, en «Datos y tabla de frecuencias», o aquí) para ver el procedimiento con tus datos: las amplitudes, los límites encadenados y las densidades.</div></div>`; return; }
      /* SITIO: una sola tabla. Frecuencia, densidad y comparación se agregan como columnas a «Amplitud de cada clase» (#amp-tbl). */
      box.innerHTML = `<div class="col-12"><div class="small text-muted"><i class="bi bi-table me-1"></i>Tus clases con amplitudes diferentes están en la tabla <a href="#amp-tbl"><b>Amplitud de cada clase</b></a> de abajo: con la amplitud activada se agregan las columnas <b>Frecuencia</b>, <b>Densidad</b> y <b>Comparación</b> (la densidad más alta es la clase modal).</div></div>`;
    }
    function renderSteps(s) {
      if (s.var) { renderVarSteps(s); return; }
      const a = '#e03131', b = '#1c7ed6', cc = '#f08c00', d = '#2f9e44', st = s.step, f = fmt;
      const pmax = reg('Límite superior', [['Dato mayor que escribiste', T`X_{sup} = ${f(s.hi)}`, 'res']], a);
      const pmin = reg('Límite inferior', [['Dato menor que escribiste', T`X_{inf} = ${f(s.lo)}`, 'res']], b);
      const pR = reg('Rango', [['Límite superior − límite inferior', T`R = ${f(s.hi)} - ${f(s.lo)} = ${f(s.R)}`, 'res']], a);
      const pk = reg('Número de clases', [['Lo elegiste con el control (o con Sturges)', T`k = ${s.k}`, 'res']], b);
      const pc = reg('Comprobación', [['Amplitud a la precisión de tus datos', T`A = ${f(st.trunc)}`], ['Multiplica por k', T`${f(st.trunc)} \cdot ${s.k} = ${f(st.prod)}`], ['Compara con el rango', T`${f(st.prod)} ${st.pure ? '=' : '\\neq'} ${f(s.R)}`, 'res'], st.pure ? 'Son iguales: fracción pura.' : 'Son distintos: fracción impura → se redondea el decimal.'], cc);
      const s3 = `$${pp(pc, `${f(st.trunc)} \\times ${s.k} = ${f(st.prod)}`)}$ y el rango es $${f(s.R)}$ → ${st.pure ? `<span class="verdict pure">son iguales: PURA</span>` : `<span class="verdict impure">son distintos: IMPURA</span>`}`;
      const pr = reg('Redondeo hacia arriba', [['Amplitud exacta', T`R / k = ${f(st.raw, 6)}`], ['Se sube a la precisión de los datos', T`${f(st.raw, 6)} \rightarrow ${f(s.c)}`, 'res'], ['Ahora cubre todos los datos', T`A \cdot k = ${f(s.c * s.k)} \ge ${f(s.R)}`]], d);
      const s4 = st.pure ? `Se usa tal cual: $A = ${f(s.c)}$. Las clases llegan justo a <strong>${f(s.hi)}</strong>.` : `Redondeo hacia arriba: $${pp(pr, `${f(st.raw)} \\rightarrow ${f(s.c)}`)}$. Ahora $A \\cdot k = ${f(s.c * s.k)} \\ge R$ y las clases llegan a <strong>${f(s.lo + s.c * s.k)}</strong>.`;
      $('#steps').innerHTML = [
        [a, 'Hallar el rango', `$R = ${pp(pmax, f(s.hi))} - ${pp(pmin, f(s.lo))} = ${pp(pR, f(s.R))}$`],
        [b, 'Dividir entre $k$', `$A = \\frac{${pp(pR, f(s.R))}}{${pp(pk, s.k)}} = ${f(st.raw, 6)}$`],
        [cc, 'Comprobar multiplicando', s3],
        [d, st.pure ? 'Amplitud final' : 'Redondear el decimal', s4]
      ].map(([c, t, body], i) => `<div class="col-md-6 col-xl-3"><div class="istep" style="--c:${c};animation-delay:${i * 90}ms"><h6><span class="badge-n">${i + 1}</span>${t}</h6><div class="small">${body}</div></div></div>`).join('');
    }

    /* Tabla de amplitud por clase */
    function typeOf(s, r) { return r.closed ? 'cc' : 'ca'; }
    function renderAmpTbl(s) {
      /* SITIO: tabla única. Con «Diferentes amplitudes» activado se agregan Frecuencia, Densidad y Comparación;
         desactivado, esas columnas se ocultan. Fronteras reales: media unidad u/2 (0.5 con datos enteros). */
      const f = fmt, u = s.u, h2 = f(u / 2), hm = Math.max(...s.rows.map(r => r.h).filter(isFinite)) || 1;
      $('#amp-head-note').innerHTML = s.var ? ' · con <b>frecuencia</b>, <b>densidad</b> y <b>comparación</b> (amplitudes diferentes)' : '';
      $('#amp-tbl').classList.toggle('vary', s.var);
      $('#amp-foot').innerHTML = `<i class="bi bi-rulers me-1"></i><b>Fronteras reales:</b> al límite inferior se le resta y al superior se le suma la <b>media unidad</b> $\\frac{u}{2}$ de la precisión de los datos: enteros → <b>0.5</b>, 1 decimal → 0.05, 2 decimales → 0.005. Con tus datos ($u = ${f(u)}$) es <b class="text-danger">${h2}</b>. Ejemplo: la clase <span class="mono">${notation(s.rows[0].Li, s.rows[0].Ls, TYPES[typeOf(s, s.rows[0])])}</span> va de <b>${f(r10(s.rows[0].Li - u / 2))}</b> a <b>${f(s.rows[0].closed ? r10(s.rows[0].Ls + u / 2) : r10(s.rows[0].Ls - u / 2))}</b>.`;
      math($('#amp-foot'));
      $('#amp-tbl thead').innerHTML = `<tr><th>Clase</th><th>Intervalo<small>notación</small></th><th>Amplitud<small>${s.var ? 'A<sub>j</sub> = Ls − Li + u' : 'A = Ls − Li + u'}<br>última: Ls − Li</small></th>${s.var ? '<th class="vcol">Frecuencia<small>f<sub>j</sub></small></th><th class="vcol">Densidad<small>h = f / A</small></th><th class="vcol" style="min-width:140px">Comparación<small>densidad</small></th>' : ''}<th>Fronteras reales<small>Li − ${h2} , Ls + ${h2}</small></th><th>Amplitud real<small>Fsup − Finf</small></th></tr>`;
      $('#amp-tbl tbody').innerHTML = s.rows.map(r => {
        const t = TYPES[typeOf(s, r)], fl = r10(r.Li - u / 2), fu = r.closed ? r10(r.Ls + u / 2) : r10(r.Ls - u / 2), md = s.var && r.j === s.oi;
        return `<tr class="${r.j === S.sel ? 'r-sel' : ''} ${md ? 'r-modal' : ''}" data-sel="${r.j}" style="cursor:pointer"><td class="cl-n">${r.j + 1}</td><td class="mono">${notation(r.Li, r.Ls, t)}</td><td class="mc" style="background:#d3f9d8">${f(r.A)}</td>${s.var ? `<td class="vcol">${r.fi}</td><td class="vcol mono fw-bold">${f(r.h, DEC)}</td><td class="vcol"><span class="dens-bar" style="width:${Math.max(3, r.h / hm * 100)}%"></span>${md ? ' <span class="modal-tag">modal</span>' : ''}</td>` : ''}<td class="mono">[${f(fl)}, ${f(fu)}${r.closed ? ']' : ')'}</td><td>${f(r10(fu - fl))}${r.ext ? ' <small class="text-muted">(abierta hasta X<sub>sup</sub> + u: A + u)</small>' : ''}</td></tr>`;
      }).join('');
    }

    /* ---------- Popovers de la tabla ---------- */
    function buildPops(s) {
      const f = fmt, R = s.real, h = f(s.u / 2);
      RP = s.rows.map(r => {
        const j = r.j, t = `Clase ${j + 1}`;
        const ivl = s.var ? [[j ? 'Límite inferior = límite superior de la clase anterior + u' : 'Límite inferior = el que escribiste', j ? T`L_i = ${f(s.rows[j - 1].Ls)} + ${f(s.u)} = ${f(r.Li)}` : T`L_i = X_{inf} = ${f(s.lo)}`],
          ['Límite superior' + (r.closed ? '' : ' (última clase: abierto, no se incluye)'), r.ext ? T`L_s = X_{sup} + u = ${f(s.hi)} + ${f(s.u)} = ${f(r.Ls)}` : !r.closed ? T`L_s = L_i + A_{${j + 1}} = ${f(r.Li)} + ${f(s.ws[j])} = ${f(r.Ls)}` : T`L_s = L_i + A_{${j + 1}} - u = ${f(r.Li)} + ${f(s.ws[j])} - ${f(s.u)} = ${f(r.Ls)}`, R ? '' : 'res']] : [[j ? 'Límite inferior' : 'Límite inferior = el que escribiste', j ? T`L_i = X_{inf} + ${j} \cdot A = ${f(s.lo)} + ${j} \cdot ${f(s.c)} = ${f(r.Li)}` : T`L_i = X_{inf} = ${f(s.lo)}`],
          ['Límite superior' + (r.closed ? '' : ' (última clase: abierto, no se incluye)'), r.ext ? T`L_s = X_{sup} + u = ${f(s.hi)} + ${f(s.u)} = ${f(r.Ls)}` : !r.closed ? T`L_s = L_i + A = ${f(r.Li)} + ${f(s.c)} = ${f(r.Ls)}` : T`L_s = L_i + A - u = ${f(r.Li)} + ${f(s.c)} - ${f(s.u)} = ${f(r.Ls)}`, R ? '' : 'res']];
        if (R) ivl.push(['Frontera real inferior', T`F_{inf} = L_i - \frac{u}{2} = ${f(r.Li)} - ${h} = ${f(r.lb)}`], ['Frontera real superior', r.closed ? T`F_{sup} = L_s + \frac{u}{2} = ${f(r.Ls)} + ${h} = ${f(r.ub)}` : T`F_{sup} = L_s - \frac{u}{2} = ${f(r.Ls)} - ${h} = ${f(r.ub)}`, 'res'], ['Amplitud real', T`F_{sup} - F_{inf} = ${f(r.ub)} - ${f(r.lb)} = ${f(r.w)}`]);
        else ivl.push(['Amplitud', r.closed ? T`A = L_s - L_i + u = ${f(r.Ls)} - ${f(r.Li)} + ${f(s.u)} = ${f(r.w)}` : T`A = L_s - L_i = ${f(r.Ls)} - ${f(r.Li)} = ${f(r.w)}`, 'res']);
        const mid = R ? [['Punto medio de las fronteras', T`x_i = \frac{F_{inf} + F_{sup}}{2} = \frac{${f(r.lb)} + ${f(r.ub)}}{2} = ${f(r.x)}`, 'res']] : [['Punto medio del intervalo', T`x_i = \frac{L_i + L_s}{2} = \frac{${f(r.Li)} + ${f(r.Ls)}}{2} = ${f(r.x)}`, 'res']];
        return {
          ivl: reg(`${t}: intervalo`, ivl, '#fcc419'), xi: reg(`${t}: marca de clase`, mid, CL.xi),
          fx: reg(`${t}: xi · fi`, [['Marca de clase por frecuencia', T`x_i \cdot f_i = ${f(r.x)} \cdot ${r.fi} = ${f2(r.fx)}`, 'res']], CL.mean),
          fr: reg(`${t}: frecuencia relativa`, [['Frecuencia entre el total', T`f_r = \frac{${r.fi}}{${s.n}} = ${f(r.fr, DEC)}`, 'res']], CL.fi),
          fa: reg(`${t}: frecuencia acumulada`, [['Acumulada anterior + frecuencia', j ? T`Fa = ${r.faPrev} + ${r.fi} = ${r.Fa}` : T`Fa = f_1 = ${r.Fa}`, 'res']], CL.fa)
        };
      });
      const rs = s.rows, all = g => sumList(rs, g);
      TOT = {
        fi: reg('Suma de frecuencias', [['Todas las clases', T`\sum f_i = ${all(r => r.fi)} = ${s.n}`, 'res']], CL.fi),
        fx: reg('Suma de xi · fi', [['Se suman los productos', T`\sum x_i f_i = ${all(r => f2(r.fx))} = ${f2(s.sfx)}`, 'res'], 'Este total es el numerador de la media.'], CL.mean),
        fr: reg('Suma de frecuencias relativas', [['Deben sumar 1', T`\sum f_r = 1`, 'res']], CL.fi)
      };
      HP = {
        ivl: reg(R ? 'Fronteras reales' : 'Intervalos', [s.var ? ['Cada clase empieza donde termina la anterior', T`L_{i,j+1} = L_{s,j}`] : ['Límite inferior de cada clase', T`L_i = X_{inf} + (j-1) \cdot A`], s.var ? ['Límite superior = inferior + su amplitud', T`L_s = L_i + A_j`] : ['Límite superior = inferior + A', T`L_s = L_i + A`], ...(R ? [['Fronteras reales', T`F_{inf} = L_i - \frac{u}{2}`, 'res'], ['', T`F_{sup} = L_s - \frac{u}{2}`, 'res']] : [])], '#fcc419'),
        fi: reg('Frecuencia fi', [['Número de observaciones de la clase', T`f_i`], 'Escríbela en la columna rosa: la suma es n.'], CL.fi),
        xi: reg(R ? 'Marca de clase real' : 'Marca de clase', [['Punto medio', R ? T`x_i = \frac{F_{inf} + F_{sup}}{2}` : T`x_i = \frac{L_i + L_s}{2}`, 'res']], CL.xi),
        fx: reg('Producto xi · fi', [['Marca por frecuencia', T`x_i \cdot f_i`], ['Su suma es el numerador de la media', T`\sum x_i f_i`, 'res']], CL.mean),
        fr: reg('Frecuencia relativa', [['Proporción de datos', T`f_r = \frac{f_i}{n}`, 'res']], CL.fi),
        fa: reg('Frecuencia acumulada', [['Suma corrida', T`Fa_j = Fa_{j-1} + f_j`, 'res'], 'La mediana está en la primera clase con Fa ≥ n/2.'], CL.fa)
      };
      RP.forEach((p, j) => { const r = s.rows[j]; p.h = reg(`Clase ${j + 1}: densidad`, [['Frecuencia entre amplitud', T`h = \frac{f}{A} = \frac{${r.fi}}{${f(r.w)}} = ${f(r.h, DEC)}`, 'res']], CL.d1); });
      HP.h = reg('Densidad', [['Datos por unidad de amplitud', T`h_j = \frac{f_j}{A_j}`, 'res'], 'La clase modal es la de mayor densidad.'], CL.d1);
    }

    /* ---------- Tabla de frecuencias ---------- */
    const MCOL = { mean: ['fx'], median: ['fa'], mode: [] };
    function renderTable(s) {
      const R = s.real, f = fmt, cols = S.m === 'mode' && s.var ? ['h'] : MCOL[S.m];
      $('#tbl-wrap').dataset.m = S.m;
      const TH = { h: 'Densidad<small>h = f / A</small>', fx: 'x<sub>i</sub> · f<sub>i</sub>', fr: 'Frec. relativa<small>f<sub>r</sub></small>', fa: 'Acumulada<small>Fa</small>' };
      const thc = (k, extra = '') => `<th class="pp ${cols.includes(k) ? 'mc' : ''} ${extra}" ${cols.includes(k) ? `style="--ci:${cols.indexOf(k)}"` : ''} data-pop="${HP[k]}" tabindex="0" role="button">${TH[k]} <i class="bi bi-question-circle"></i></th>`;
      $('#tbl thead').innerHTML = `<tr><th>Clase</th><th class="pp" data-pop="${HP.ivl}" tabindex="0" role="button">${R ? 'Fronteras reales<small>Li − u/2 , Ls + u/2</small>' : 'Intervalos<small>[Li, Ls] · última [Li, Ls)</small>'} <i class="bi bi-question-circle"></i></th><th class="cb-fi pp" data-pop="${HP.fi}" tabindex="0" role="button">Frecuencia<small>f<sub>i</sub> (${SOURCE_VALUES ? 'de la hoja' : 'editable'})</small></th><th class="cb-x pp" data-pop="${HP.xi}" tabindex="0" role="button">${R ? 'Marca real' : 'Marca de clase'}<small>x<sub>i</sub></small></th>${thc('fx')}${thc('fr')}${thc('fa')}${s.var ? thc('h') : ''}</tr>`;
      const td = (id, inner, c = '', st = '') => `<td class="pp ${c}" ${st ? `style="${st}"` : ''} data-pop="${id}" tabindex="0" role="button">${inner}</td>`;
      const cls = r => S.m === 'median' ? (r.j < s.mi ? 'r-before' : r.j === s.mi ? 'r-med' : '') : S.m === 'mode' ? (r.j === s.oi ? 'r-mode' : (r.j === s.oi - 1 || r.j === s.oi + 1) ? 'r-near' : '') : '';
      const mcc = (k, r) => cols.includes(k) ? `mc${k === cols[cols.length - 1] ? ' last' : ''}` : '';
      $('#tbl tbody').innerHTML = s.rows.map((r, j) => `<tr data-j="${j}" class="${cls(r)} ${j === S.sel ? 'r-sel' : ''}"><td class="cl-n" data-sel="${j}" title="Dibujar esta clase">${j + 1}</td>
        ${td(RP[j].ivl, `<span class="mono">${R ? labF(r) : lab(r)}</span>${s.var ? `<small class="d-block fw-bold" style="color:#087f5b">A = ${f(r.A)}</small>` : ''}`)}
        <td class="cb-fi"><input class="fi-in" type="text" inputmode="numeric" autocomplete="off" data-j="${j}" value="${r.fi}" aria-label="Frecuencia de la clase ${j + 1}"></td>
        ${td(RP[j].xi, f(r.x), 'cb-x')}
        ${td(RP[j].fx, f2(r.fx), mcc('fx', r), `--ci:0;--ri:${j}`)}${td(RP[j].fr, `${f(r.fr, DEC)}`, '')}${td(RP[j].fa, r.Fa, mcc('fa', r), `--ci:0;--ri:${j}`)}${s.var ? td(RP[j].h, f(r.h, DEC), mcc('h', r), `--ci:0;--ri:${j}`) : ''}</tr>`).join('');
      $('#tbl tfoot').innerHTML = `<tr><td colspan="2">Total</td>${td(TOT.fi, s.n, 'cb-fi')}<td class="cb-x">—</td>${td(TOT.fx, f2(s.sfx), cols.includes('fx') ? 'mc' : '')}${td(TOT.fr, '1')}<td>—</td>${s.var ? '<td>—</td>' : ''}</tr>`;
      const M = { mean: 'Media: se usa la columna x<sub>i</sub>·f<sub>i</sub> y su total, entre n.', median: 'Mediana: la primera clase con Fa ≥ n/2 (fila naranja); las anteriores en tono suave.', mode: s.var ? 'Moda: la clase de mayor densidad h = f / A (fila morada) y sus vecinas (turquesa).' : 'Moda: la clase de mayor frecuencia (fila morada) y sus vecinas (turquesa).' }[S.m];
      $('#col-legend').innerHTML = `<span><i style="background:${CL.fi}"></i>f<sub>i</sub> (${SOURCE_VALUES ? 'calculada desde la hoja' : 'la escribes tú'})</span><span><i style="background:${CL.xi}"></i>x<sub>i</sub></span><span><i style="background:${MC[S.m]}"></i>${M}</span>`;
      const t = $('#tbl'); t.classList.remove('anim'); if (ANIM) { void t.offsetWidth; t.classList.add('anim'); }
    }
    function renderReal(s) {
      const box = $('#real-info'); $$('.real-switch').forEach(e => e.classList.toggle('on', s.real));
      if (!s.real) { box.classList.add('d-none'); box.innerHTML = ''; return; }
      box.classList.remove('d-none'); const f = fmt, r0 = s.rows[0];
      box.innerHTML = `<div class="real-banner"><div class="d-flex flex-wrap align-items-center gap-2 mb-2"><h5 class="fw-bold mb-0 me-auto"><i class="bi bi-rulers text-warning me-1"></i>Fronteras reales activas</h5><button class="btn btn-sm btn-dark rounded-pill" id="b-unreal"><i class="bi bi-arrow-counterclockwise me-1"></i>Volver a los intervalos originales</button></div>
        ${s.fine ? '<div class="tip-box s-res small mb-2"><i class="bi bi-exclamation-triangle-fill text-danger me-1"></i>Tus límites tienen más decimales que la precisión elegida. Ajusta «Decimales».</div>' : ''}
        <div class="row g-3"><div class="col-lg-7"><p class="small mb-2"><strong>¿Qué son?</strong> Con la unidad $u = ${f(s.u)}$, en la clase <span class="mono">${lab(r0)}</span> el dato mayor posible es <strong>${f(r0.Ls)}</strong> y la siguiente empieza en <strong>${f(r10(r0.Ls + s.u))}</strong>: entre ambos hay un hueco de $u$. La <strong>frontera real</strong> es el punto medio de ese hueco: las clases se tocan sin vacíos. Con clases cerradas, $x_i$, $f_i$, $n$, $A$ y la media no cambian; en la mediana y la moda, $L_i$ pasa a ser la frontera inferior real. La última clase es cerrada a abierta $[L_i, L_s)$: su frontera superior es $L_s - \\frac{u}{2}$. ${s.closedEnd ? 'Como $A\\cdot k = R$, se abre en $X_{sup} + u$ para incluir el dato mayor y mide $A + u$.' : ''}</p></div>
        <div class="col-lg-5"><div class="formula-card"><div class="small fw-bold text-muted">Fórmula</div>${fd(F.front)}</div></div></div></div>`;
    }

    /* ---------- Visualizador de intervalos (SVG animado) ---------- */
    function resolveType(s) { return S.vt === 'auto' ? typeOf(s, s.rows[S.sel]) : S.vt; }
    function drawViz(s) {
      const r = s.rows[S.sel], u = s.u, a = r.Li, b = r.Ls, A = r.A, tk = resolveType(s), t = TYPES[tk], R = s.real, f = fmt;
      const W = 900, H = 300, ml = 36, mr = 36, AX = 178;
      const pad = r10(Math.max(2 * u, Math.round(A * .4 / u) * u)), d0 = r10(a - pad), d1 = r10(b + pad);
      const X = v => ml + (v - d0) / (d1 - d0) * (W - ml - mr), N = Math.round((d1 - d0) / u), step = Math.max(1, Math.ceil(N / 20));
      let g = `<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#0ca678"/></marker></defs>`;
      g += `<line class="vz-axis" pathLength="1" x1="${ml - 14}" x2="${W - mr + 14}" y1="${AX}" y2="${AX}"/>`;
      let dl = 0.4;
      for (let i = 0; i <= N; i++) { const v = r10(d0 + i * u), x = X(v);
        if (i % step === 0) g += `<line class="vz-fade" style="--d:${.2 + i * .02}s" x1="${x}" x2="${x}" y1="${AX - 6}" y2="${AX + 6}" stroke="#334155" stroke-width="2"/><text class="vz-fade" style="--d:${.3 + i * .02}s" x="${x}" y="${AX + 26}" text-anchor="middle" font-size="13" fill="#334155">${f(v)}</text>`; }
      const vals = gridVals(r10(d0), r10(d1), u), n1 = (W - ml - mr) / Math.max(1, N);
      // puntos de datos
      if (N <= 70) vals.forEach((v, i) => { const ins = R ? (v > r.lb && v < r.ub) : inside(v, a, b, t);
        g += `<circle class="vz-pop ${ins ? 'vz-in' : 'vz-out'}" style="--d:${1.2 + i * .03}s" cx="${X(v)}" cy="${AX}" r="${ins ? 5.5 : 4}"/>`; });
      const mid = (a + b) / 2, yb = 96; let cells = [];
      if (!R) {
        // barra del intervalo
        g += `<rect class="vz-grow" style="--d:.7s" x="${X(a)}" y="${yb - 9}" width="${X(b) - X(a)}" height="18" rx="9" fill="#0ca678" opacity=".35"/>`;
        [[a, t.lc, 'l'], [b, t.rc, 'r']].forEach(([v, inc, side], i) => { const x = X(v), dd = 1.3 + i * .25;
          g += `<line class="vz-dash" style="--d:${dd}s" x1="${x}" x2="${x}" y1="${yb + 24}" y2="${AX - 8}" stroke="#0ca678" stroke-width="2"/>`;
          const bx = side === 'l' ? 1 : -1, p = inc ? `M${x + 9 * bx} ${yb - 24} H${x} V${yb + 24} H${x + 9 * bx}` : `M${x + 7 * bx} ${yb - 24} Q${x - 9 * bx} ${yb} ${x + 7 * bx} ${yb + 24}`;
          g += `<path class="vz-pop" style="--d:${dd}s" d="${p}" fill="none" stroke="#087f5b" stroke-width="4" stroke-linecap="round"/>`;
          g += `<circle class="vz-pop vz-pulse" style="--d:${dd + .15}s" cx="${x}" cy="${AX}" r="10" fill="${inc ? '#0ca678' : '#fff'}" stroke="#087f5b" stroke-width="3.5"/>`;
          g += `<text class="vz-fade" style="--d:${dd}s" x="${x}" y="${yb - 36}" text-anchor="middle" font-size="15" font-weight="800" fill="${side === 'l' ? CL.Li : CL.Ls}">${side === 'l' ? 'Li' : 'Ls'} = ${f(v)}</text>`;
          g += `<text class="vz-fade" style="--d:${dd + .2}s" x="${x}" y="${AX + 50}" text-anchor="middle" font-size="12" font-weight="700" fill="#087f5b">${inc ? 'lo incluye' : 'no lo incluye'}</text>`; });
        g += `<g class="vz-fade" style="--d:1.9s"><path d="M${X(mid) - 7} ${yb - 20} h14 l-7 10z" fill="${CL.xi}"/><text x="${X(mid)}" y="${yb - 26}" text-anchor="middle" font-size="13" font-weight="800" fill="${CL.xi}">xi = ${f(mid)}</text></g>`;
      } else {
        const lb = r.lb, ub = r.ub; cells = gridVals(r10(lb + u / 2), r10(ub - u / 2), u);
        cells.forEach((v, i) => { const w = X(v + u / 2) - X(v - u / 2);
          g += `<rect class="vz-rise" style="--d:${.7 + i * .12}s" x="${X(v - u / 2) + 1}" y="${AX - 56}" width="${Math.max(1, w - 2)}" height="40" rx="5" fill="#0ca678" opacity="${i % 2 ? .45 : .62}"/>`;
          if (w > 18) g += `<text class="vz-fade" style="--d:${.9 + i * .12}s" x="${X(v)}" y="${AX - 31}" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">${f(v)}</text>`; });
        [[lb, 'F_inf', CL.Li], [ub, 'F_sup', CL.Ls]].forEach(([v, nm, c], i) => { const x = X(v), dd = 1.4 + cells.length * .12 + i * .25;
          g += `<line class="vz-dash" style="--d:${dd}s" x1="${x}" x2="${x}" y1="${yb - 30}" y2="${AX + 12}" stroke="${c}" stroke-width="2.6"/>`;
          g += `<text class="vz-fade" style="--d:${dd}s" x="${x}" y="${yb - 42}" text-anchor="middle" font-size="14" font-weight="800" fill="${c}">${nm.replace('_', '')} = ${f(v)}</text>`; });
        g += `<g class="vz-fade" style="--d:${1.9 + cells.length * .12}s"><text x="${X((lb + ub) / 2)}" y="${AX - 64}" text-anchor="middle" font-size="13" font-weight="800" fill="${CL.xi}">xi = ${f(r.x)}</text></g>`;
      }
      // cota de amplitud
      const aa = R ? r10(r.ub - r.lb) : A, xa = X(R ? r.lb : a), xb = X(R ? r.ub : (r.closed ? r10(b + u) : b)), yc = 252;
      g += `<g class="vz-fade" style="--d:${R ? 2.6 + 1 : 2.2}s"><line x1="${xa}" x2="${xb}" y1="${yc}" y2="${yc}" stroke="#0ca678" stroke-width="3" marker-start="url(#ah)" marker-end="url(#ah)"/><line x1="${xa}" x2="${xa}" y1="${yc - 8}" y2="${yc + 8}" stroke="#0ca678" stroke-width="3"/><line x1="${xb}" x2="${xb}" y1="${yc - 8}" y2="${yc + 8}" stroke="#0ca678" stroke-width="3"/>
        <rect x="${(xa + xb) / 2 - 150}" y="${yc + 6}" width="300" height="30" rx="15" fill="#0ca678"/><text x="${(xa + xb) / 2}" y="${yc + 26}" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">${R ? `A real = ${f(r.ub)} − ${f(r.lb)} = ${f(aa)}` : (r.closed ? `A = ${f(b)} − ${f(a)} + ${f(u)} = ${f(aa)}` : `A = ${f(b)} − ${f(a)} = ${f(aa)}`)}</text></g>`;
      $('#v-svg').innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Intervalo ${notation(a, b, t)} en la recta numérica">${g}</svg>`;
      // explicación
      const inc = vals.filter(v => v >= a - 1e-9 && v <= b + 1e-9 && inside(v, a, b, t)), exc = vals.filter(v => v >= a - 1e-9 && v <= b + 1e-9 && !inside(v, a, b, t));
      const showV = arr => arr.length > 24 ? [...arr.slice(0, 10), '…', ...arr.slice(-3)] : arr;
      const chipV = (arr, cl) => showV(arr).map(v => `<span class="${cl}">${v === '…' ? '…' : f(v)}</span>`).join('');
      let html;
      if (!R) html = `<div class="panel"><div class="d-flex flex-wrap align-items-center gap-2 mb-2"><span class="vchip" style="--c:#0ca678;font-size:1.05rem">Clase ${r.j + 1}</span><span class="mono fw-bold fs-5">${notation(a, b, t)}</span><span class="badge bg-dark">${t.name}</span>${S.vt === 'auto' ? '<span class="badge bg-secondary">convención de la tabla</span>' : ''}</div>
        <div class="row g-2"><div class="col-md-6"><div class="v-inc"><span class="dot ${t.lc ? 'full' : ''}"></span> Extremo izquierdo <span class="mono">${t.l}</span>: ${t.lc ? `<strong>incluye</strong> el ${f(a)}` : `<strong>no incluye</strong> el ${f(a)}`}</div>
          <div class="v-inc mt-1"><span class="dot ${t.rc ? 'full' : ''}"></span> Extremo derecho <span class="mono">${t.r}</span>: ${t.rc ? `<strong>incluye</strong> el ${f(b)}` : `<strong>no incluye</strong> el ${f(b)}`}</div>
          <div class="small mt-2">Desigualdad: <span class="mono fw-bold">${f(a)} ${t.lc ? '≤' : '<'} x ${t.rc ? '≤' : '<'} ${f(b)}</span></div></div>
        <div class="col-md-6">${fd(r.closed ? T`A = ${K(CL.Ls, 'L_s')} - ${K(CL.Li, 'L_i')} + u = ${f(b)} - ${f(a)} + ${f(u)} = ${K(CL.A, f(A))}` : T`A = ${K(CL.Ls, 'L_s')} - ${K(CL.Li, 'L_i')} = ${f(b)} - ${f(a)} = ${K(CL.A, f(A))}`)}<div class="small text-muted">${r.closed ? 'En la tabla las clases son cerradas: se suma $u$ porque $L_i$ y $L_s$ pertenecen a la clase (es la distancia hasta el $L_i$ de la siguiente).' : 'Es la última clase, cerrada a abierta: $L_s$ no se incluye, así que no se suma $u$.'} Cambiar el tipo de intervalo solo cambia qué valores contiene.</div></div></div>
        <div class="mt-2 small fw-bold">Valores medibles (de ${f(u)} en ${f(u)}) que contiene: <span class="badge bg-success">${inc.length}</span></div><div class="vals">${chipV(inc, '')}${exc.length ? chipV(exc, 'no') : ''}</div>
        <div class="small text-muted mt-1">En gris tachado: valores que quedan fuera por ser extremos excluidos.</div></div>`;
      else html = `<div class="panel"><div class="d-flex flex-wrap align-items-center gap-2 mb-2"><span class="vchip" style="--c:#0ca678;font-size:1.05rem">Clase ${r.j + 1}</span><span class="mono fw-bold fs-5">${f(r.lb)} – ${f(r.ub)}</span><span class="badge bg-warning text-dark">fronteras reales</span></div>
        <div class="row g-2"><div class="col-md-6">${fd(T`F_{inf} = L_i - \frac{u}{2} = ${f(r.Li)} - ${f(u / 2)} = ${K(CL.Li, f(r.lb))}`)}${fd(r.closed ? T`F_{sup} = L_s + \frac{u}{2} = ${f(r.Ls)} + ${f(u / 2)} = ${K(CL.Ls, f(r.ub))}` : T`F_{sup} = L_s - \frac{u}{2} = ${f(r.Ls)} - ${f(u / 2)} = ${K(CL.Ls, f(r.ub))}`)}</div>
        <div class="col-md-6">${fd(T`A_{real} = ${f(r.ub)} - ${f(r.lb)} = ${K(CL.A, f(aa))}`)}<div class="small text-muted">${r.ext ? 'Última clase, cerrada a abierta: se abre en X<sub>sup</sub> + u para incluir el dato mayor, por eso mide una unidad más (A + u).' : !r.closed ? 'Última clase, cerrada a abierta: su límite superior no se incluye, así que la frontera es Ls − u/2.' : 'Clase cerrada: cada dato ocupa un «cuadrito» de ancho u centrado en su valor; entre Ls y el Li de la siguiente hay un hueco de u y la frontera es su punto medio. Las clases quedan pegadas sin huecos.'}</div></div></div>
        <div class="mt-2 small fw-bold">Datos que caben: <span class="badge bg-success">${cells.length}</span></div><div class="vals">${chipV(cells, '')}</div></div>`;
      $('#v-expl').innerHTML = html;
      $('#cls-chips').innerHTML = s.rows.map(q => `<button class="cls-chip ${q.j === S.sel ? 'on' : ''}" data-sel="${q.j}">${q.j + 1}</button>`).join('');
      const real = TYPES[typeOf(s, r)];
      $('#type-sw').innerHTML = `<button class="type-btn auto ${S.vt === 'auto' ? 'on' : ''}" data-vt="auto">Convención de la tabla<small>esta clase es ${notation(a, b, real)}</small></button>` + Object.entries(TYPES).map(([k, q]) => `<button class="type-btn ${S.vt === k ? 'on' : ''}" data-vt="${k}">${q.l}a, b${q.r}<small>${q.name}</small></button>`).join('');
      math($('#v-expl'));
    }
    function drawStrip(s) {
      const W = 900, H = 120, ml = 30, mr = 30, d0 = s.lo, d1 = s.rows[s.k - 1].Ls, X = v => ml + (v - d0) / (d1 - d0) * (W - ml - mr), f = fmt;
      let g = `<line x1="${ml - 10}" x2="${W - mr + 10}" y1="86" y2="86" stroke="#334155" stroke-width="2"/>`;
      s.rows.forEach(r => { const x1 = X(r.Li), x2 = X(Math.min(r10(r.Li + r.A), d1)), on = r.j === S.sel, col = on ? '#0ca678' : (r.j % 2 ? '#74c0fc' : '#a5d8ff'), dd = r.j * .07;
        g += `<g class="vz-sel" data-sel="${r.j}"><rect class="vz-grow" style="--d:${dd}s" x="${x1 + 1}" y="36" width="${Math.max(2, x2 - x1 - 2)}" height="30" rx="7" fill="${col}" stroke="${on ? '#087f5b' : '#1c7ed6'}" stroke-width="${on ? 3.5 : 1.5}"/>
          <text class="vz-fade" style="--d:${dd + .3}s" x="${(x1 + x2) / 2}" y="56" text-anchor="middle" font-size="${x2 - x1 > 30 ? 14 : 11}" font-weight="800" fill="${on ? '#fff' : '#1c4f8a'}">${r.j + 1}</text></g>
          <circle class="vz-pop" style="--d:${dd + .3}s" cx="${x1}" cy="86" r="6" fill="#0ca678" stroke="#087f5b" stroke-width="2"/>
          <text class="vz-fade" style="--d:${dd + .3}s" x="${x1}" y="108" text-anchor="middle" font-size="${s.k > 14 ? 10 : 12}" fill="#334155">${f(r.Li)}</text>`; });
      const lastR = s.rows[s.k - 1];
      g += `<circle class="vz-pop" style="--d:${s.k * .07 + .3}s" cx="${X(d1)}" cy="86" r="6" fill="${lastR.closed ? '#0ca678' : '#fff'}" stroke="#087f5b" stroke-width="2"/><text class="vz-fade" style="--d:${s.k * .07 + .3}s" x="${X(d1)}" y="108" text-anchor="middle" font-size="${s.k > 14 ? 10 : 12}" fill="#334155">${f(d1)}</text>`;
      g += `<text x="${ml}" y="20" font-size="12" fill="#64748b">● extremo incluido   ○ extremo no incluido</text>`;
      $('#v-strip').innerHTML = `<svg viewBox="0 0 ${W} ${H}">${g}</svg>`;
    }
    function renderOpen(s) {
      const c = s.c, f = fmt, A1 = s.rows[0].A, Ak = s.rows[s.k - 1].A;
      $('#open-ended').innerHTML = `<i class="bi bi-infinity text-primary me-1"></i><strong>Clases abiertas en los extremos.</strong> «Menos de ${f(s.lo)}» es <span class="mono">(−∞, ${f(s.lo)})</span> y «${f(s.hi)} o más» es <span class="mono">[${f(s.hi)}, +∞)</span>: su amplitud no está definida, así que se <strong>supone igual a la de la clase vecina</strong> (${s.var ? `$A_1 = ${f(A1)}$ y $A_k = ${f(Ak)}$` : `$A = ${f(c)}$`}). Con eso su marca de clase es $x_1 = L_s - A/2 = ${f(r10(s.lo - A1 / 2))}$ (primera) y $x_k = L_i + A/2 = ${f(r10(s.hi + Ak / 2))}$ (última).
        <svg data-c3d="si" viewBox="0 0 420 46" style="width:100%;max-width:420px;display:block;margin-top:.3rem"><line x1="10" x2="410" y1="26" y2="26" stroke="#334155" stroke-width="2"/><path class="vz-fade" style="--d:.2s" d="M10 26 l10 -6 v12z" fill="#334155"/><path class="vz-fade" style="--d:.2s" d="M410 26 l-10 -6 v12z" fill="#334155"/>
        <rect class="vz-grow" style="--d:.4s" x="14" y="20" width="136" height="12" rx="6" fill="#74c0fc"/><circle class="vz-pop" style="--d:.9s" cx="150" cy="26" r="6" fill="#fff" stroke="#1c7ed6" stroke-width="2.5"/><text x="150" y="44" font-size="11" text-anchor="middle" fill="#334155">${f(s.lo)}</text>
        <rect class="vz-grow" style="--d:.6s" x="270" y="20" width="136" height="12" rx="6" fill="#74c0fc"/><circle class="vz-pop" style="--d:1.1s" cx="270" cy="26" r="6" fill="#1c7ed6"/><text x="270" y="44" font-size="11" text-anchor="middle" fill="#334155">${f(s.hi)}</text></svg>`;
      math($('#open-ended'));
    }

    /* ---------- Resultados: media, mediana y moda ---------- */
    const chip = (c, s) => `<span class="vchip" style="--c:${c}">${s}</span>`;
    const use = (c, h) => `<div class="usebox" style="--c:${c}">${h}</div>`;
    function renderTiles(s) {
      const sym = { mean: 'x̄', median: 'x̃', mode: 'x̂' };
      $('#tiles').innerHTML = MS.map(m => `<div class="col-12 col-md-4"><div class="tile ${S.m === m.k ? 'on' : ''}" data-mm="${m.k}" style="--c:${MC[m.k]}" tabindex="0" role="button"><div class="tl"><i class="bi ${m.ic} me-1"></i>${m.name}</div><div class="tv">${f2(s.val[m.k])}</div><div class="ts">${sym[m.k]}${s.real ? ' · con fronteras reales' : ''}</div></div></div>`).join('');
    }
    function renderDetail(s) {
      const m = S.m, c = MC[m], meta = MS.find(q => q.k === m), f = fmt;
      let steps = [], resTex = '', note = '';
      const nId = reg('Tamaño de la muestra', [['Suma de todas las frecuencias', T`n = \sum f_i = ${s.n}`, 'res']], CL.n);
      const lis = (L, extra = '') => `<span class="mono">${f(L)}</span>${extra}`;
      if (m === 'mean') {
        const sId = reg('Suma de productos', [['Se suman todos los xi · fi', T`\sum x_i f_i = ${sumList(s.rows, r => f2(r.fx))} = ${f2(s.sfx)}`, 'res']], CL.mean);
        const terms = s.rows.map((r, j) => pp(RP[j].fx, T`(${K(CL.xi, f(r.x))})(${K(CL.fi, r.fi)})`)), tx = terms.length > 6 ? [...terms.slice(0, 3), '\\cdots', terms[terms.length - 1]] : terms;
        const rId = reg('Resultado', [['Suma entre n', T`\bar{x} = \frac{${f2(s.sfx)}}{${s.n}} = ${f(s.mean, 6)}`], ['A 2 decimales', T`\bar{x} = ${f2(s.mean)}`, 'res']], CL.mean);
        steps = [['Multiplicar cada marca por su frecuencia y sumar', fd(T`\sum x_i f_i = ${tx.join(' + ')} = ${pp(sId, f2(s.sfx))}`)],
          ['Dividir entre el tamaño de la muestra', fd(T`\bar{x} = \frac{${pp(sId, f2(s.sfx))}}{${pp(nId, K(CL.n, s.n))}}`)]];
        resTex = T`\bar{x} = ${pp(rId, f2(s.mean))}`;
        note = use(CL.xi, `<strong>De la tabla usamos:</strong> ${chip(CL.xi, s.real ? 'marca real $x_i$' : 'marca de clase $x_i$')}, ${chip(CL.fi, 'frecuencia $f_i$')} y ${chip(CL.n, `$n = ${s.n}$`)}.`);
      } else if (m === 'median') {
        const r = s.rows[s.mi], fl = s.rows.map(q => `<div class="${q.j === s.mi ? 'fw-bold text-danger' : ''}">Clase ${q.j + 1}: Fa = ${q.Fa}${q.j === s.mi ? ' ← primera ≥ ' + f(s.half) : ''}</div>`).join('');
        const pPos = reg('Clase mediana', [['Mitad de los datos', T`\frac{n}{2} = \frac{${s.n}}{2} = ${f(s.half)}`], ['Primera clase con Fa ≥ ' + f(s.half), `<div style="max-height:150px;overflow:auto">${fl}</div>`, 'html'], ['Resultado', T`\text{clase } ${r.j + 1}`, 'res']], CL.fmed);
        const pL = reg(s.real ? 'Frontera real inferior' : 'Límite inferior', [[s.real ? 'Frontera real de la clase mediana' : 'Límite inferior de la clase mediana', T`L_i = ${f(r.L)}`, 'res'], s.real ? 'Sin fronteras valdría ' + f(r.Li) + '.' : ''].filter(Boolean), CL.Li);
        const pA = reg('Amplitud de la clase mediana', [[s.real ? 'Ancho entre fronteras' : 'Límite superior − inferior + u', s.real ? T`A = ${f(r.ub)} - ${f(r.lb)} = ${f(r.w)}` : r.closed ? T`A = ${f(r.Ls)} - ${f(r.Li)} + ${f(s.u)} = ${f(r.w)}` : T`A = ${f(r.Ls)} - ${f(r.Li)} = ${f(r.w)}`, 'res']], CL.A);
        const pFa = reg('Frecuencias anteriores', [['Fa de la clase anterior', T`\sum fa = ${r.faPrev}`, 'res']], CL.fa);
        const pFm = reg('Frecuencia de la clase mediana', [['Frecuencia de la clase ' + (r.j + 1), T`f_{med} = ${r.fi}`, 'res']], CL.fmed);
        const q = (s.half - r.faPrev) / r.fi, rId = reg('Resultado', [['Fracción', T`\frac{${f(s.half)} - ${r.faPrev}}{${r.fi}} = ${f(q, 6)}`], ['Por la amplitud y sumando Li', T`${f(r.L)} + ${f(q, 6)} \cdot ${f(r.w)} = ${f(s.median, 6)}`], ['A 2 decimales', T`\tilde{x} = ${f2(s.median)}`, 'res']], CL.median);
        steps = [['Hallar la mitad de los datos', fd(T`\frac{n}{2} = \frac{${pp(nId, s.n)}}{2} = ${f(s.half)}`)],
          ['Ubicar la clase mediana (primera con Fa ≥ n/2)', `<div class="small">${s.rows.map(q => `<span class="cmp-chip ${q.j === s.mi ? 'on' : ''}">Clase ${q.j + 1}: Fa = ${q.Fa}</span>`).join(' ')}</div><div class="small mt-1">→ ${pp0(pPos, `la clase ${r.j + 1}`)}</div>`],
          ['Tomar los datos de esa clase', `<div class="d-flex flex-wrap gap-2">${chip(CL.Li, '$L_i$ = ' + f(r.L))} ${chip(CL.fa, '$\\sum fa$ = ' + r.faPrev)} ${chip(CL.fmed, '$f_{med}$ = ' + r.fi)} ${chip(CL.A, '$A$ = ' + f(r.w))}</div>`],
          ['Sustituir en la fórmula', fd(T`\tilde{x} = ${pp(pL, K(CL.Li, f(r.L)))} + \left( \frac{\frac{${s.n}}{2} - ${pp(pFa, K(CL.fa, r.faPrev))}}{${pp(pFm, K(CL.fmed, r.fi))}} \right) ${pp(pA, K(CL.A, f(r.w)))} = ${f(r.L)} + ${f(q, DEC)} \cdot ${f(r.w)}`)]];
        resTex = T`\tilde{x} = ${pp(rId, f2(s.median))}`;
        note = use(CL.A, `<strong>Amplitud:</strong> $A = ${f(r.w)}$ es el ancho de la clase mediana${s.real ? ' (entre fronteras reales)' : ''}; multiplica a la fracción para avanzar dentro de la clase.`);
      } else {
        const r = s.rows[s.oi];
        if (s.var && isFinite(s.mode)) {
          const hs = s.rows.map(q => `<span class="cmp-chip ${q.j === s.oi ? 'on' : ''}">Clase ${q.j + 1}: h = ${f(q.h, 3)}</span>`).join(' ');
          const pc = reg('Clase modal (densidad)', [['La de mayor densidad', T`h_{max} = \frac{${r.fi}}{${f(r.w)}} = ${f(r.h, DEC)}`], ['Resultado', T`\text{clase } ${r.j + 1}`, 'res'], s.modals.length > 1 ? 'Hay varias con la misma densidad máxima: se usa la primera.' : ''].filter(Boolean), CL.mode);
          const pD1 = reg('Delta 1 (densidades)', [['Densidad modal menos la anterior (0 si no hay)', T`\Delta_1 = ${f(r.h, DEC)} - ${f(s.hprev, DEC)} = ${f(s.d1, DEC)}`, 'res']], CL.d1), pD2 = reg('Delta 2 (densidades)', [['Densidad modal menos la siguiente (0 si no hay)', T`\Delta_2 = ${f(r.h, DEC)} - ${f(s.hnext, DEC)} = ${f(s.d2, DEC)}`, 'res']], CL.d2);
          const pL = reg(s.real ? 'Frontera real inferior' : 'Límite inferior', [['Límite inferior de la clase modal', T`L_i = ${f(r.L)}`, 'res']], CL.Li), pA = reg('Amplitud de la clase modal', [['Ancho de la clase', T`A_i = ${f(r.w)}`, 'res']], CL.A);
          const q = s.d1 / (s.d1 + s.d2), rId = reg('Resultado', [['Fracción', T`\frac{${f(s.d1, DEC)}}{${f(s.d1, DEC)} + ${f(s.d2, DEC)}} = ${f(q, 6)}`], ['Por la amplitud y sumando Li', T`${f(r.L)} + ${f(q, 6)} \cdot ${f(r.w)} = ${f(s.mode, 6)}`], ['A 2 decimales', T`\hat{x} = ${f2(s.mode)}`, 'res']], CL.mode);
          steps = [['Calcular la densidad de cada clase', `<div class="small">${hs}</div>` + fd(T`h_j = \frac{f_j}{A_j}`)],
            ['Ubicar la clase modal (mayor densidad)', `<div class="small">→ ${pp0(pc, `la clase ${r.j + 1}`)}</div>`],
            ['Calcular los excesos de densidad', fd(T`${pp(pD1, K(CL.d1, '\\Delta_1'))} = ${f(r.h, DEC)} - ${f(s.hprev, DEC)} = ${f(s.d1, DEC)} \qquad ${pp(pD2, K(CL.d2, '\\Delta_2'))} = ${f(r.h, DEC)} - ${f(s.hnext, DEC)} = ${f(s.d2, DEC)}`)],
            ['Sustituir en la fórmula', fd(T`\hat{x} = ${pp(pL, K(CL.Li, f(r.L)))} + \left( \frac{${f(s.d1, DEC)}}{${f(s.d1, DEC)} + ${f(s.d2, DEC)}} \right) ${pp(pA, K(CL.A, f(r.w)))} = ${f(r.L)} + ${f(q, DEC)} \cdot ${f(r.w)}`)]];
          resTex = T`\hat{x} = ${pp(rId, f2(s.mode))}`;
          note = use(CL.d1, `<strong>Amplitudes diferentes:</strong> la frecuencia depende del ancho de la clase, por eso se comparan las <strong>densidades</strong> $h = f/A$ en lugar de las frecuencias.`);
        } else if (!isFinite(s.mode)) { steps = [['No hay moda única', `<div class="small">Las clases vecinas tienen la misma frecuencia que la modal ($\\Delta_1 + \\Delta_2 = 0$): la distribución es plana en ese punto.</div>`]]; resTex = T`\hat{x} = \text{—}`; note = ''; }
        else {
          const pc = reg('Clase modal', [['La de mayor frecuencia', T`f_{max} = ${r.fi}`], ['Resultado', T`\text{clase } ${r.j + 1}`, 'res'], s.modals.length > 1 ? 'Hay varias clases con la misma frecuencia máxima: se usa la primera.' : ''].filter(Boolean), CL.mode);
          const pD1 = reg('Delta 1', [['Modal menos la anterior (0 si no hay)', T`\Delta_1 = ${r.fi} - ${s.fprev} = ${s.d1}`, 'res']], CL.d1), pD2 = reg('Delta 2', [['Modal menos la siguiente (0 si no hay)', T`\Delta_2 = ${r.fi} - ${s.fnext} = ${s.d2}`, 'res']], CL.d2);
          const pL = reg(s.real ? 'Frontera real inferior' : 'Límite inferior', [['Límite inferior de la clase modal', T`L_i = ${f(r.L)}`, 'res']], CL.Li), pA = reg('Amplitud de la clase modal', [['Ancho de la clase', T`A = ${f(r.w)}`, 'res']], CL.A);
          const q = s.d1 / (s.d1 + s.d2), rId = reg('Resultado', [['Fracción', T`\frac{${s.d1}}{${s.d1} + ${s.d2}} = ${f(q, 6)}`], ['Por la amplitud y sumando Li', T`${f(r.L)} + ${f(q, 6)} \cdot ${f(r.w)} = ${f(s.mode, 6)}`], ['A 2 decimales', T`\hat{x} = ${f2(s.mode)}`, 'res']], CL.mode);
          steps = [['Ubicar la clase modal (mayor frecuencia)', `<div class="small">${s.rows.map(q => `<span class="cmp-chip ${q.j === s.oi ? 'on' : ''}">Clase ${q.j + 1}: f = ${q.fi}</span>`).join(' ')}</div><div class="small mt-1">→ ${pp0(pc, `la clase ${r.j + 1}`)}</div>`],
            ['Calcular los excesos de frecuencia', fd(T`${pp(pD1, K(CL.d1, '\\Delta_1'))} = ${r.fi} - ${s.fprev} = ${s.d1} \qquad ${pp(pD2, K(CL.d2, '\\Delta_2'))} = ${r.fi} - ${s.fnext} = ${s.d2}`)],
            ['Sustituir en la fórmula', fd(T`\hat{x} = ${pp(pL, K(CL.Li, f(r.L)))} + \left( \frac{${s.d1}}{${s.d1} + ${s.d2}} \right) ${pp(pA, K(CL.A, f(r.w)))} = ${f(r.L)} + ${f(q, DEC)} \cdot ${f(r.w)}`)]];
          resTex = T`\hat{x} = ${pp(rId, f2(s.mode))}`;
          note = use(CL.A, `<strong>Amplitud:</strong> $A = ${f(r.w)}$ es el ancho de la clase modal${s.real ? ' (entre fronteras reales)' : ''}.`);
        }
      }
      $('#m-detail').innerHTML = `<div class="measure-head" style="background:${c}"><i class="bi ${meta.ic} fs-4"></i><h5 class="fw-bold mb-0 me-auto">${meta.name}</h5><a class="btn btn-sm btn-light rounded-pill" href="#s2"><i class="bi bi-table me-1"></i>Ver tabla</a><button class="btn btn-sm btn-light rounded-pill" data-man="${m}"><i class="bi bi-book-half me-1"></i>Manual</button></div>
        <div class="p-3"><div class="row g-3"><div class="col-lg-5"><div class="small fw-bold text-muted">Fórmula</div>${fd(m === 'mode' && s.var ? F.modeVar : F[m])}<div class="small fw-bold text-muted mt-2">Dónde</div>${legRows(m === 'mode' && s.var ? LEG.modeVar : LEG[m])}</div>
        <div class="col-lg-7">${note}<div class="small fw-bold text-muted">Paso a paso <span class="fw-normal">(toca cualquier número)</span></div>
        ${steps.map(([t, b], i) => `<div class="sstep" style="--i:${i * .35};animation-delay:${i * 250}ms"><div class="sn">${i + 1}</div><div class="sb"><div class="st">${t}</div>${b}</div></div>`).join('')}
        <div class="calc-screen mt-2" style="--c:${c}">${fi(resTex)}</div><div class="small text-muted mt-2"><i class="bi bi-info-circle me-1"></i>Resultado a <strong>2 decimales</strong>.</div></div></div></div>`;
    }
    const pp0 = (id, txt) => `<span class="pp" data-pop="${id}" tabindex="0" role="button">${txt}</span>`;

    /* ---------- Formulario ---------- */
    LEG.sturges = [['k', 'Número de clases (se redondea al entero más cercano)', '#0c8599'], ['n', 'Tamaño de la muestra', CL.n]];
    LEG.range = [['R', 'Rango o recorrido', CL.R], ['X_{sup}', 'Dato mayor', CL.sup], ['X_{inf}', 'Dato menor', CL.inf]];
    /* ---------- Recta interactiva de «Tipos de intervalo» (Formulario completo) ----------
       Elige un tipo (o «Sin intervalo»): se dibuja la recta, el tramo [5, 10], los corchetes/paréntesis
       y los círculos relleno (incluido) / vacío (excluido). Tocar un extremo lo alterna. Con animación. */
    let IVR = 'none', IVRT = null;
    const IVR_A = 5, IVR_B = 10, IVR_ORD = ['cc', 'ca', 'ac', 'aa'];
    function ivrSVG(k) {
      const t = TYPES[k], X = v => 40 + (v - 3) * 50, xa = X(IVR_A), xb = X(IVR_B), Y = 32;
      const axis = y => `<line x1="18" x2="542" y1="${y}" y2="${y}" class="ivr-ax"/><path d="M548 ${y} l-12 -7 v14z" class="ivr-arr"/><path d="M12 ${y} l12 -7 v14z" class="ivr-arr"/>`
        + Array.from({ length: 10 }, (_, i) => { const v = 3 + i, xin = t && inside(v, IVR_A, IVR_B, t), end = t && (v === IVR_A || v === IVR_B) && !xin;
          return `<line x1="${X(v)}" x2="${X(v)}" y1="${y - 6}" y2="${y + 6}" class="ivr-tk"/><text x="${X(v)}" y="${y + 48}" class="ivr-n ${xin ? 'in' : ''} ${end ? 'out' : ''}" style="--i:${i}">${v}</text>`; }).join('');
      const seg = y => t ? `<line class="ivr-seg" x1="${xa}" x2="${xb}" y1="${y}" y2="${y}" pathLength="1"/>` : '';
      const br = (x, y, left, closed) => { const d = left ? 1 : -1;
        return `<path class="ivr-br ${closed ? 'cl' : 'op'}" d="${closed ? `M${x + 10 * d} ${y - 18} H${x} V${y + 18} H${x + 10 * d}` : `M${x + 9 * d} ${y - 19} Q${x - 9 * d} ${y} ${x + 9 * d} ${y + 19}`}"/>`; };
      const dot = (x, y, closed) => `<circle class="ivr-c ${closed ? 'full' : ''}" cx="${x}" cy="${y}" r="8.5"/>`;
      const hit = (x, side) => `<circle class="ivr-hit" cx="${x}" cy="${Y}" r="24" data-ivr-end="${side}" tabindex="0" role="button" aria-label="Alternar el extremo ${side === 'l' ? 'inferior' : 'superior'} (incluido / excluido)"><title>Toca para alternar: incluido ↔ excluido</title></circle>`;
      const lbl = t ? `Intervalo ${t.name.toLowerCase()} ${t.l}${IVR_A}, ${IVR_B}${t.r} en la recta numérica` : 'Recta numérica sin intervalo';
      const svg = (cap, marks) => `<div class="ivr-cap">${cap}</div><svg viewBox="0 0 560 92" class="ivr-svg" role="img" aria-label="${lbl}">${axis(Y)}${t ? seg(Y) + marks + hit(xa, 'l') + hit(xb, 'r') : ''}</svg>`;
      return svg('<b>[ ]</b> corchetes y <b>( )</b> paréntesis', t ? br(xa, Y, true, t.lc) + br(xb, Y, false, t.rc) : '')
        + svg('Círculos: <b>●</b> relleno = incluido · <b>○</b> vacío = excluido', t ? dot(xa, Y, t.lc) + dot(xb, Y, t.rc) : '')
        + (t ? '' : '<div class="ivr-hint"><i class="bi bi-arrow-up-circle me-1"></i>Elige un tipo de intervalo y se dibuja sobre las rectas</div>');
    }
    function ivrInfo(k) {
      const t = TYPES[k];
      if (!t) return `<div class="ivr-empty"><i class="bi bi-hand-index-thumb me-1"></i><b>Sin intervalo:</b> solo la recta numérica. Elige <b>Cerrado</b>, <b>Semiabierto</b> o <b>Abierto</b> para ver cómo cambian los extremos.</div>`;
      const v = gridVals(IVR_A, IVR_B, 1).filter(x => inside(x, IVR_A, IVR_B, t)), ex = e => `<span class="ivr-ex ${e ? 'in' : 'out'}"><span class="dot ${e ? 'full' : ''}"></span> ${e ? 'incluido' : 'excluido'}</span>`;
      return `<div class="ivr-nota mono"><span class="ivr-g">${t.l}</span>${IVR_A}, ${IVR_B}<span class="ivr-g">${t.r}</span></div>
        <div class="ivr-name">${t.name} <small>· ${t.sub}</small></div>
        <div class="ivr-row2"><span class="mono">${IVR_A} ${t.lc ? '≤' : '<'} x ${t.rc ? '≤' : '<'} ${IVR_B}</span></div>
        <div class="ivr-row2">Inferior ${IVR_A}: ${ex(t.lc)}<br>Superior ${IVR_B}: ${ex(t.rc)}</div>
        <div class="ivr-row2">Enteros que contiene: <b class="ivr-ok">${v.join(', ')}</b> <span class="ivr-cnt">(${v.length})</span></div>
        <div class="small text-muted mt-1"><b>[ ]</b> = <b>●</b> incluye el extremo (≤) · <b>( )</b> = <b>○</b> lo excluye (&lt;). Toca un extremo de la recta para alternarlo.</div>`;
    }
    function ivrSet(k) {
      IVR = k; const box = $('#ivr'); if (!box) return;
      box.querySelector('#ivr-svg').innerHTML = ivrSVG(k); box.querySelector('#ivr-info').innerHTML = ivrInfo(k);
      box.querySelectorAll('[data-ivr]').forEach(b => { const on = b.dataset.ivr === k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      $$('#man-body tr[data-ivr]').forEach(r => r.classList.toggle('on', r.dataset.ivr === k));
    }
    function ivrStop() { clearInterval(IVRT); IVRT = null; const b = $('#ivr [data-ivr-play]'); if (b) b.innerHTML = '<i class="bi bi-play-fill me-1"></i>Recorrer los 4'; }
    function ivrPlay() {
      if (IVRT) return ivrStop();
      let i = IVR === 'none' ? 0 : (IVR_ORD.indexOf(IVR) + 1) % 4; ivrSet(IVR_ORD[i]);
      IVRT = setInterval(() => { if (!$('#ivr')) return ivrStop(); i = (i + 1) % 4; ivrSet(IVR_ORD[i]); }, 2200);
      $('#ivr [data-ivr-play]').innerHTML = '<i class="bi bi-pause-fill me-1"></i>Pausar';
    }
    function ivrToggle(side) {
      const t = TYPES[IVR]; if (!t) return; ivrStop();
      const lc = side === 'l' ? !t.lc : t.lc, rc = side === 'r' ? !t.rc : t.rc;
      ivrSet(Object.keys(TYPES).find(q => TYPES[q].lc === lc && TYPES[q].rc === rc));
    }
    const ivrHTML = () => `<div class="ivr" id="ivr"><div class="ivr-chips" role="group" aria-label="Tipo de intervalo">`
      + [['none', 'Sin intervalo', '—']].concat(IVR_ORD.map(q => [q, TYPES[q].name, `${TYPES[q].l}a, b${TYPES[q].r}`])).map(([q, n, nt]) => `<button type="button" class="ivr-chip" data-ivr="${q}" aria-pressed="false"><span class="mono">${nt}</span> ${n}</button>`).join('')
      + `<button type="button" class="ivr-chip ivr-play" data-ivr-play><i class="bi bi-play-fill me-1"></i>Recorrer los 4</button></div>
      <div class="row g-2 align-items-center"><div class="col-lg-8"><div id="ivr-svg"></div></div><div class="col-lg-4"><div id="ivr-info" class="ivr-info" aria-live="polite"></div></div></div></div>`;
    document.addEventListener('click', e => {
      const c = e.target.closest('[data-ivr]'); if (c && c.closest('#man-body')) { ivrStop(); ivrSet(c.dataset.ivr); return; }
      const en = e.target.closest('[data-ivr-end]'); if (en) { ivrToggle(en.dataset.ivrEnd); return; }
      if (e.target.closest('[data-ivr-play]')) ivrPlay();
    });
    document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-ivr-end], tr[data-ivr]')) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
    $('#manualModal').addEventListener('hidden.bs.modal', ivrStop);

    function formHTML() {
      const sheets = [['Amplitud de una clase', 'amp', 'bi-distribute-horizontal'], ['Rango', 'range', 'bi-arrows-expand'], ['Amplitud para formar las clases', 'ampR', 'bi-rulers'], ['Número de clases (Sturges)', 'sturges', 'bi-magic'], ['Marca de clase', 'xi', 'bi-bullseye'], ['Fronteras reales', 'front', 'bi-rulers'], ['Amplitud con fronteras reales', 'ampReal', 'bi-distribute-horizontal'], ['Media', 'mean', 'bi-graph-up'], ['Mediana', 'median', 'bi-distribute-vertical'], ['Moda', 'mode', 'bi-bar-chart-fill'], ['Diferentes amplitudes: llenar el rango', 'varSum', 'bi-distribute-horizontal'], ['Límites encadenados', 'varLim', 'bi-link-45deg'], ['Última amplitud', 'varLast', 'bi-arrow-bar-right'], ['Densidad de frecuencia', 'dens', 'bi-bar-chart-steps'], ['Moda con amplitudes diferentes', 'modeVar', 'bi-bar-chart-fill']];
      const row = k => `<tr class="vm"><td class="fl" style="width:46%">${fd(k === 'range' || k === 'sturges' || k === 'xi' || k === 'front' ? F[k] : F[k])}</td><td class="fr2"><div class="fw-bold">Donde:</div>${LEG[k].map(([t, d, c]) => `<div class="dw"><span class="vchip" style="--c:${c}">${fi(t)}</span> = ${d}</div>`).join('')}</td></tr>`;
      const TT = `<div class="sheet-title" style="color:#087f5b"><i class="bi bi-code-square me-1"></i>Tipos de intervalo</div>${ivrHTML()}<div class="table-responsive"><table class="form-tbl int"><tr style="font-weight:800;background:#e6fcf5"><td>Notación</td><td>Nombre</td><td>Desigualdad</td><td>Extremo inferior</td><td>Extremo superior</td><td>Ejemplo (valores enteros)</td></tr>`
        + Object.entries(TYPES).map(([k, t]) => { const v = gridVals(5, 10, 1).filter(x => inside(x, 5, 10, t)); return `<tr data-ivr="${k}" class="ivr-tr" tabindex="0" role="button" aria-label="Ver ${t.name.toLowerCase()} en la recta"><td class="mono">${t.l}a, b${t.r}</td><td>${t.name}</td><td class="mono">a ${t.lc ? '≤' : '<'} x ${t.rc ? '≤' : '<'} b</td><td><span class="dot ${t.lc ? 'full' : ''}"></span> ${t.lc ? 'incluido' : 'excluido'}</td><td><span class="dot ${t.rc ? 'full' : ''}"></span> ${t.rc ? 'incluido' : 'excluido'}</td><td class="mono">${t.l}5, 10${t.r} → ${v.join(', ')} (${v.length})</td></tr>`; }).join('')
        + `</table></div><div class="small text-muted mb-3">En todos la amplitud es la misma: $A = b - a = 5$. Cambia cuántos valores caben: cerrado $A+1$, semiabiertos $A$, abierto $A-1$ (con datos enteros).</div>`;
      return TT + sheets.map(([t, k, ic], i) => `<div class="sheet-title"><i class="bi ${ic} me-1"></i>${t}</div><div class="table-responsive"><table class="form-tbl" style="animation-delay:${i * 60}ms">${row(k)}</table></div>`).join('')
        + `<div class="tip-box s-volt small"><i class="bi bi-diagram-3-fill text-warning me-1"></i><strong>Resumen:</strong> la <strong>amplitud</strong> $A$ aparece en el cálculo de la <strong>mediana</strong> y de la <strong>moda</strong>, que usan la clase donde se ubican; la media solo usa marcas de clase y frecuencias. Con <strong>fronteras reales</strong>, $L_i$ es la frontera inferior de la clase y $A$ el ancho entre fronteras.</div>`;
    }


    /* ---------- Panel de amplitudes diferentes (editable) ---------- */
    function renderW() {
      const on = S.var;
      $$('.sw-var').forEach(e => { e.checked = on; }); $$('.var-sw').forEach(e => e.classList.toggle('on', on));
      $$('.b-wrand').forEach(e => e.classList.toggle('d-none', !on));
      $('#w-edit').classList.toggle('d-none', !on); $('#var-block').classList.toggle('on', on); $('#var-details').classList.toggle('d-none', !on);
      if (!on) return;
      const grid = $('#w-grid'), ver = S.k + '|' + S.wVer;
      if (grid.dataset.ver !== ver) { grid.innerHTML = Array.from({ length: S.k }, (_, j) => `<label class="w-cell">A<sub>${j + 1}</sub><input class="w-in" data-j="${j}" type="text" inputmode="decimal" autocomplete="off" value="${fmt(S.ws[j])}" aria-label="Amplitud de la clase ${j + 1}"></label>`).join(''); grid.dataset.ver = ver; }
      else $$('.w-in').forEach(el => { if (document.activeElement !== el) { const v = S.ws[+el.dataset.j]; el.value = isFinite(v) ? fmt(v) : ''; el.classList.toggle('bad', !(v > 0)); } });
    }
    function renderWStatus(s) {
      const box = $('#w-status'); if (!S.var) { box.innerHTML = ''; return; }
      const f = fmt, diff = r10(s.sumW - s.R);
      box.innerHTML = Math.abs(diff) < 1e-9 ? `<span class="verdict pure">Σ A = ${f(s.sumW)} = R: las clases cubren justo el rango</span> <span class="text-muted">Si cambias una amplitud, ajusta otra para que la suma siga siendo $R = ${f(s.R)}$.</span>`
        : diff < 0 ? `<span class="verdict impure">Σ A = ${f(s.sumW)} &lt; R = ${f(s.R)}: faltan ${f(-diff)}</span> <span class="text-muted">las clases no llegan al dato mayor; sube alguna amplitud.</span>`
        : `<span class="verdict impure">Σ A = ${f(s.sumW)} &gt; R = ${f(s.R)}: sobran ${f(diff)}</span> <span class="text-muted">las clases se pasan del dato mayor; baja alguna amplitud.</span>`;
    }

    /* ---------- Manual: definición, teorema o regla, fórmula y ejemplo ---------- */
    const MAN = [
      { k: 'intervalo', g: 'Datos y clases', t: 'Intervalo de clase', ic: 'bi-code-square', c: '#087f5b', sec: ['iv', 'Intervalos abiertos y cerrados (ventana animada)'],
        def: 'Un <strong>intervalo de clase</strong> es el conjunto de valores comprendidos entre un límite inferior $L_i$ y un límite superior $L_s$; agrupa los datos que caen entre esos extremos. Según incluya o no sus extremos es <em>cerrado</em> <span class="mono">[a, b]</span>, <em>semiabierto</em> <span class="mono">[a, b)</span> o <span class="mono">(a, b]</span>, o <em>abierto</em> <span class="mono">(a, b)</span>.',
        thmT: 'Regla de pertenencia (convención de la tabla)', thm: 'Para que cada dato quede en <strong>una sola clase</strong>, las clases se escriben <strong>cerradas</strong> <span class="mono">[Li, Ls]</span>: incluyen ambos límites y la siguiente empieza una unidad después (<span class="mono">Li<sub>sig</sub> = Ls + u</span>), por ejemplo <span class="mono">[58, 65]</span>, <span class="mono">[66, 73]</span>. La <strong>última clase</strong> es <strong>cerrada a abierta</strong> <span class="mono">[Li, Ls)</span>: no incluye su límite superior; si A·k = R se abre en X<sub>sup</sub> + u para que el dato mayor quede dentro. Así las clases son una <em>partición</em> de los datos: no se traslapan y entre todas los cubren. <strong>En la gráfica:</strong> extremo incluido = <strong>círculo relleno ●</strong> con corchete; extremo no incluido = <strong>círculo vacío ○</strong> con paréntesis. Los signos <strong>&lt;</strong> y <strong>&gt;</strong> dan intervalos abiertos; <strong>≤</strong> y <strong>≥</strong> los cierran, así que x ≤ 3 es (−∞, 3] (corchete, círculo relleno), mientras que (x, 3) con paréntesis lleva círculo vacío.',
        form: ['interval', 'amp'],
        ex: s => { const r = s.rows[S.sel], t = TYPES[typeOf(s, r)], f = fmt; return `Tu clase ${r.j + 1} es <span class="mono fw-bold">${notation(r.Li, r.Ls, t)}</span>: contiene el ${f(r.Li)} y ${t.rc ? 'también contiene' : '<strong>no</strong> contiene'} el ${f(r.Ls)}${t.rc ? '' : ' (ese dato pasa a la clase siguiente)'}.` + fd(T`${f(r.Li)} \le x ${t.rc ? '\\le' : '<'} ${f(r.Ls)}`); } },
      { k: 'rango', g: 'Datos y clases', t: 'Rango', ic: 'bi-arrows-expand', c: '#495057', sec: ['s1', 'Datos'],
        def: 'El <strong>rango</strong> (o recorrido) $R$ es la distancia entre el dato mayor $X_{sup}$ y el dato menor $X_{inf}$: mide cuánto se extienden los datos.',
        thmT: 'Regla de cobertura', thm: 'Todo dato $x$ cumple $X_{inf} \\le x \\le X_{sup}$; por eso el rango es la longitud <strong>mínima</strong> de un intervalo que contiene todos los datos. Si se forman $k$ clases de amplitud $A$, para no dejar datos fuera debe cumplirse $A \\cdot k \\ge R$.',
        form: ['range'], ex: s => fd(T`R = ${K(CL.sup, fmt(s.hi))} - ${K(CL.inf, fmt(s.lo))} = ${K(CL.R, fmt(s.R))}`) },
      { k: 'sturges', g: 'Datos y clases', t: 'Número de clases (Sturges)', ic: 'bi-magic', c: '#0c8599', sec: ['s1', 'Datos'],
        def: 'El <strong>número de clases</strong> $k$ es en cuántos intervalos se agrupan los datos. La <strong>regla de Sturges</strong> propone un valor de $k$ a partir del tamaño de la muestra $n$.',
        thmT: 'Regla de Sturges (1926)', thm: 'Si una muestra de $n = 2^{k-1}$ datos se reparte en $k$ clases según los coeficientes binomiales de $(1+1)^{k-1}$ (1, k−1, …, 1), la suma de frecuencias es $2^{k-1}$. Despejando: $k = 1 + \\log_2 n = 1 + 3.322\\,\\log_{10} n$. Es una <em>guía</em> (funciona mejor con distribuciones simétricas y $n$ moderado), no una ley exacta.',
        form: ['sturges'], ex: s => { if (s.n < 2) return exNo; const kS = sturgesK(s.n); return fd(T`k = 1 + 3.322 \log_{10}(${s.n}) = ${fmt(kS, 2)} \approx ${K('#0c8599', Math.round(kS))}`); } },
      { k: 'amplitud', g: 'Amplitud', t: 'Amplitud de clase', ic: 'bi-distribute-horizontal', c: '#0ca678', sec: ['s4', 'Amplitud'],
        def: 'La <strong>amplitud</strong> (o tamaño de clase) $A$ es el <strong>ancho</strong> de un intervalo: la diferencia entre su límite superior y su límite inferior. No depende de si el intervalo es abierto o cerrado; eso solo cambia qué valores contiene.',
        thmT: 'Teorema de cobertura del rango', thm: 'Para cubrir el rango con $k$ clases iguales se necesita $A \\ge R/k$. Si $R/k$ no es exacto (<em>fracción impura</em>) se <strong>redondea hacia arriba</strong> a la precisión de los datos: redondear hacia abajo daría $A \\cdot k < R$ y el dato mayor quedaría fuera. Si $A \\cdot k = R$ la fracción es <em>pura</em>.',
        form: ['amp', 'ampR', 'ampReal'],
        ex: s => { if (s.var) return 'Estás en modo <strong>diferentes amplitudes</strong>: mira el concepto «Diferentes amplitudes». Amplitud media: ' + fmt(s.c) + '.'; const f = fmt, st = s.step; return fd(T`A = \frac{${f(s.hi)} - ${f(s.lo)}}{${s.k}} = \frac{${f(s.R)}}{${s.k}} = ${f(st.raw, 4)} \rightarrow ${K(CL.A, f(s.c))}`) + (st.pure ? '<span class="verdict pure">fracción pura</span>' : '<span class="verdict impure">fracción impura: se redondea hacia arriba</span>'); } },
      { k: 'varias', g: 'Amplitud', t: 'Diferentes amplitudes', ic: 'bi-distribute-vertical', c: '#087f5b', sec: ['s4', 'Amplitud'],
        def: 'Se dice que hay <strong>amplitudes diferentes</strong> cuando las clases no miden lo mismo: se usan clases angostas donde hay muchos datos y anchas donde hay pocos. Cada clase tiene su propia amplitud $A_j$, y las clases siguen pegadas (el $L_s$ de una es el $L_i$ de la siguiente).',
        thmT: 'Propiedad de partición y teorema de la densidad', thm: 'Las clases deben ser <strong>contiguas</strong> ($L_{i,j+1} = L_{s,j}$) y sus amplitudes deben <strong>sumar el rango</strong> ($\\sum A_j = R$); por eso la última amplitud es lo que falta. Como la frecuencia de una clase depende de su ancho, se compara con la <strong>densidad</strong> $h_j = f_j / A_j$: el área de cada barra del histograma es $h_j \\cdot A_j = f_j$ y el área total es $n$. Por eso la <strong>clase modal</strong> es la de mayor densidad, no la de mayor frecuencia.',
        form: ['varSum', 'varLim', 'varLast', 'dens', 'modeVar'],
        ex: s => { if (!s.var) return 'Activa el interruptor <strong>«Diferentes amplitudes»</strong> para ver aquí el ejemplo con tus datos.'; const f = fmt, r = s.rows[s.oi]; return fd(T`\sum A_j = ${sumList(s.ws, f)} = ${f(s.sumW)} \;\;(R = ${f(s.R)})`) + fd(T`h_{${r.j + 1}} = \frac{${r.fi}}{${f(r.w)}} = ${K(CL.d1, f(r.h, DEC))} \quad (\text{la mayor: clase modal})`); } },
      { k: 'xi', g: 'Tabla', t: 'Marca de clase', ic: 'bi-bullseye', c: '#2f9e44', sec: ['s2', 'Tabla'],
        def: 'La <strong>marca de clase</strong> $x_i$ es el punto medio del intervalo: el valor que <em>representa</em> a todos los datos de esa clase.',
        thmT: 'Supuesto de uniformidad y cota del error', thm: 'Se supone que los datos de la clase se reparten alrededor de su punto medio. Consecuencia: al representar un dato por $x_i$ se comete un error de a lo sumo la mitad de la amplitud, $|x - x_i| \\le A/2$. Por eso las medidas con datos agrupados son <em>aproximaciones</em>.',
        form: ['xi'], ex: s => { const r = s.rows[S.sel], f = fmt, a = s.real ? r.lb : r.Li, b = s.real ? r.ub : r.Ls; return fd(T`x_{${r.j + 1}} = \frac{${f(a)} + ${f(b)}}{2} = ${K(CL.xi, f(r.x))}`); } },
      { k: 'front', g: 'Tabla', t: 'Fronteras reales', ic: 'bi-rulers', c: '#f08c00', sec: ['s2', 'Tabla'],
        def: 'Las <strong>fronteras reales</strong> son los límites «verdaderos» de cada clase cuando los datos se midieron con una unidad $u$ (1 si son enteros, 0.1 con un decimal…). Cierran el hueco que queda entre el $L_s$ de una clase y el $L_i$ de la siguiente.',
        thmT: 'Regla del redondeo', thm: 'Un valor registrado $v$ representa en realidad el intervalo $[v - u/2,\\; v + u/2)$. Entonces el mayor valor posible de una clase y el menor de la siguiente quedan separados por un hueco de tamaño $u$, y la frontera real es el <strong>punto medio</strong> de ese hueco: $F = L \\mp u/2$. Las clases quedan pegadas sin vacíos y la amplitud real coincide con $A$ (si $A\\cdot k = R$, la última clase mide $A + u$).',
        form: ['front', 'ampReal'], ex: s => { const r = s.rows[S.sel], f = fmt, fu = r.closed ? r10(r.Ls + s.u / 2) : r10(r.Ls - s.u / 2); return fd(T`F_{inf} = ${f(r.Li)} - ${f(s.u / 2)} = ${K(CL.Li, f(r10(r.Li - s.u / 2)))} \qquad F_{sup} = ${f(r.Ls)} ${r.closed ? '+' : '-'} ${f(s.u / 2)} = ${K(CL.Ls, f(fu))}`); } },
      { k: 'frec', g: 'Tabla', t: 'Frecuencias', ic: 'bi-table', c: '#d6336c', sec: ['s2', 'Tabla'],
        def: 'La <strong>frecuencia absoluta</strong> $f_i$ cuenta los datos de la clase; la <strong>relativa</strong> $f_r = f_i / n$ es la proporción de datos; la <strong>acumulada</strong> $Fa$ suma las frecuencias desde la primera clase hasta la actual.',
        thmT: 'Propiedades de las frecuencias', thm: '$\\sum f_i = n$, $\\sum f_r = 1$ y la última acumulada es $Fa_k = n$. Además $Fa$ nunca disminuye, porque cada $f_i \\ge 0$. Estas igualdades sirven para <em>comprobar</em> la tabla.',
        form: ['fr', 'fa'], ex: s => fd(T`\sum f_i = ${sumList(s.rows, r => r.fi)} = ${K(CL.n, s.n)}`) + fd(T`Fa_{${s.k}} = ${s.rows[s.k - 1].Fa} = n`) },
      { k: 'mean', g: 'Medidas', t: 'Media', ic: 'bi-graph-up', c: CL.mean, sec: ['s5', 'Media, mediana y moda'],
        def: 'La <strong>media</strong> $\\bar{x}$ es el promedio aritmético. Con datos agrupados se calcula como un <em>promedio ponderado</em> de las marcas de clase, con pesos $f_i$.',
        thmT: 'Propiedad del punto de equilibrio', thm: 'La media cumple $\\sum f_i\\,(x_i - \\bar{x}) = 0$: las desviaciones positivas y negativas se compensan, es el punto de equilibrio de la distribución. Con datos agrupados es una aproximación, porque cada dato se sustituye por la marca de su clase.',
        form: ['mean'], ex: s => fd(T`\bar{x} = \frac{${fmt(s.sfx, 2)}}{${s.n}} = ${K(CL.mean, f2(s.mean))}`) },
      { k: 'median', g: 'Medidas', t: 'Mediana', ic: 'bi-distribute-vertical', c: CL.median, sec: ['s5', 'Media, mediana y moda'],
        def: 'La <strong>mediana</strong> $\\tilde{x}$ es el valor que deja la mitad de los datos por debajo y la otra mitad por encima. Se ubica en la <strong>clase mediana</strong>: la primera con $Fa \\ge n/2$.',
        thmT: 'Interpolación lineal dentro de la clase', thm: 'Se supone que los $f_{med}$ datos de la clase mediana están repartidos <strong>uniformemente</strong>. Antes de ella hay $\\sum fa$ datos y faltan $n/2 - \\sum fa$ para llegar a la mitad; esa fracción de $f_{med}$ se avanza sobre la amplitud: $\\tilde{x} = L_i + \\frac{n/2 - \\sum fa}{f_{med}}\\,A$. Con amplitudes diferentes se usa la amplitud de <em>esa</em> clase.',
        form: ['median'], ex: s => { const r = s.rows[s.mi], f = fmt; return fd(T`\tilde{x} = ${f(r.L)} + \left( \frac{${f(s.half)} - ${r.faPrev}}{${r.fi}} \right) ${f(r.w)} = ${K(CL.median, f2(s.median))}`); } },
      { k: 'mode', g: 'Medidas', t: 'Moda', ic: 'bi-bar-chart-fill', c: CL.mode, sec: ['s5', 'Media, mediana y moda'],
        def: 'La <strong>moda</strong> $\\hat{x}$ es el valor que más se repite. Con datos agrupados se busca la <strong>clase modal</strong> (la de mayor frecuencia, o de mayor <em>densidad</em> si las amplitudes son diferentes) y se ubica dentro de ella.',
        thmT: 'Método de los excesos (interpolación)', thm: 'La moda está en la clase modal y se acerca a la vecina que tiene más datos: se avanza la fracción $\\Delta_1 / (\\Delta_1 + \\Delta_2)$ de la amplitud, donde $\\Delta_1$ y $\\Delta_2$ son los excesos de la clase modal sobre la anterior y la siguiente. Si las amplitudes son <strong>diferentes</strong>, las frecuencias se sustituyen por las densidades $h = f/A$, porque la frecuencia depende del ancho.',
        form: ['mode', 'modeVar'], ex: s => { if (!isFinite(s.mode)) return 'No hay moda única con estos datos (las clases vecinas empatan).'; const r = s.rows[s.oi], f = fmt; return s.var ? fd(T`\hat{x} = ${f(r.L)} + \left( \frac{${f(s.d1, DEC)}}{${f(s.d1, DEC)} + ${f(s.d2, DEC)}} \right) ${f(r.w)} = ${K(CL.mode, f2(s.mode))}`) : fd(T`\hat{x} = ${f(r.L)} + \left( \frac{${s.d1}}{${s.d1} + ${s.d2}} \right) ${f(r.w)} = ${K(CL.mode, f2(s.mode))}`); } },
      { k: 'todo', g: 'Formulario', t: 'Formulario completo', ic: 'bi-journal-richtext', c: '#862e9c', sec: null, all: true }
    ];
    const exNo = '<span class="text-muted">Escribe límites válidos y frecuencias para ver el ejemplo con tus datos.</span>';
    let MANK = 'amplitud';
    function renderManIndex() {
      $('#man-index').innerHTML = MAN.map(m => `<div class="col-md-6 col-xl-4"><button class="man-card" style="--c:${m.c}" data-man="${m.k}"><span class="mi"><i class="bi ${m.ic}"></i></span><span><b>${m.t}</b><small>${m.g}</small></span></button></div>`).join('');
    }
    function renderManual(k) {
      if (k) MANK = k;
      const m = MAN.find(q => q.k === MANK) || MAN[0];
      $('#man-list').innerHTML = [...new Set(MAN.map(q => q.g))].map(g => `<div class="grp">${g}</div>` + MAN.filter(q => q.g === g).map(q => `<button class="man-pill ${q.k === m.k ? 'on' : ''}" style="--c:${q.c}" data-mk="${q.k}"><i class="bi ${q.ic}"></i>${q.t}</button>`).join('')).join('');
      const head = `<div class="man-title"><div class="mi" style="background:${m.c}"><i class="bi ${m.ic}"></i></div><div><h4 class="fw-bold mb-0">${m.t}</h4><small class="text-muted">${m.g}</small></div></div>`;
      if (m.all) { ivrStop(); $('#man-body').innerHTML = head + formHTML(); math($('#man-body')); ivrSet(IVR); return; }
      const seen = new Set(), leg = m.form.flatMap(q => LEG[q] || []).filter(([s]) => !seen.has(s) && seen.add(s));
      $('#man-body').innerHTML = head
        + `<div class="man-sec" style="--c:#1c7ed6"><h6><i class="bi bi-chat-quote-fill me-1"></i>Definición</h6><div>${m.def}</div></div>`
        + `<div class="man-sec thm" style="--c:#e67700"><h6><i class="bi bi-patch-check-fill me-1"></i>${m.thmT}</h6><div>${m.thm}</div></div>`
        + `<div class="man-sec" style="--c:${m.c}"><h6><i class="bi bi-calculator-fill me-1"></i>Fórmula${m.form.length > 1 ? 's' : ''}</h6>${m.form.map(q => fd(F[q])).join('')}<div class="small fw-bold text-muted mt-2">Dónde</div>${legRows(leg)}</div>`
        + `<div class="man-sec" style="--c:#2f9e44"><h6><i class="bi bi-lightning-charge-fill me-1"></i>Ejemplo con tus datos</h6><div>${ST ? m.ex(ST) : exNo}</div></div>`
        + (m.sec ? (m.sec[0] === 'iv' ? `<button class="btn btn-sm btn-outline-secondary rounded-pill" data-iv-open><i class="bi bi-record-circle me-1"></i>Abrir: ${m.sec[1]}</button>` : `<a class="btn btn-sm btn-outline-secondary rounded-pill" href="#${m.sec[0]}" data-bs-dismiss="modal"><i class="bi bi-box-arrow-up-right me-1"></i>Ir a la sección: ${m.sec[1]}</a>`) : '');
      math($('#man-body'));
    }
    function openManual(k) {
      if (k === 'media') k = S.m;
      renderManual(k); bootstrap.Modal.getOrCreateInstance($('#manualModal')).show(); $('#man-body').scrollTop = 0;
    }

    /* ---------- Ejercicios ---------- */
    const EXS = []; let EXN = 0;
    function qsOf(ex) {
      if (ex.kind === 'int') { const t = TYPES[ex.tk], vals = gridVals(ex.a, ex.b, 1).filter(v => inside(v, ex.a, ex.b, t)); return [{ k: 'A', label: 'Amplitud A', ans: r10(ex.b - ex.a) }, { k: 'cnt', label: '¿Cuántos enteros contiene?', ans: vals.length }, { k: 'xi', label: 'Marca de clase x_i', ans: (ex.a + ex.b) / 2 }]; }
      const s = ex.s; return [{ k: 'A', label: 'Amplitud de la clase 1', ans: s.rows[0].w }, { k: 'n', label: 'Tamaño de la muestra n', ans: s.n }, { k: 'mean', label: 'Media', ans: s.mean }, { k: 'median', label: 'Mediana', ans: s.median }, { k: 'mode', label: 'Moda', ans: s.mode }];
    }
    function addInt(a, A, tk) { const ex = { id: ++EXN, kind: 'int', a, b: a + A, tk, lv: 'Intervalos' }; ex.qs = qsOf(ex); EXS.push(ex); return ex; }
    function addTab(lo, c, fi, real, lv) { const ex = { id: ++EXN, kind: 'tab', lo, c, fi, real, lv: lv || 'Tabla' }; ex.s = build({ lo, c, k: fi.length, d: 0, fi, real, closedEnd: false });   /* SITIO: clases cerradas iguales, p. ej. 20–24, 25–29 */ ex.qs = qsOf(ex); EXS.push(ex); return ex; }
    function genTab() {
      for (let t = 0; t < 50; t++) { const k = rnd(5, 7), c = [5, 10][rnd(0, 1)], lo = rnd(1, 9) * 10, n = rnd(30, 60), fi = alloc(genW(k, 'rand'), n), mx = Math.max(...fi);
        if (fi.filter(v => v === mx).length === 1 && fi.every(v => v >= 1)) { const ex = addTab(lo, c, fi, Math.random() < .35); return ex; } }
      return addTab(20, 5, [3, 7, 12, 10, 6, 2], false);
    }
    function exCard(ex) {
      const stmt = ex.kind === 'int'
        ? `Dado el intervalo <strong class="mono fs-5">${notation(ex.a, ex.b, TYPES[ex.tk])}</strong> (${TYPES[ex.tk].name.toLowerCase()}) con datos enteros, calcula:`
        : `En una muestra de datos enteros se formaron las clases de la tabla (clases cerradas $[L_i, L_s]$; la última es cerrada a abierta $[L_i, L_s)$). ${ex.real ? '<strong>Resuélvelo con fronteras reales.</strong>' : 'Usa los intervalos tal como están.'}<div class="table-responsive"><table class="ex-tbl"><tr><th>Clase</th>${ex.s.rows.map(r => `<td class="mono">${lab(r)}</td>`).join('')}</tr><tr><th>f<sub>i</sub></th>${ex.s.rows.map(r => `<td>${r.fi}</td>`).join('')}</tr></table></div>`;
      return `<div class="ex-card" id="ex-${ex.id}"><div class="ex-head"><div class="en">${ex.id}</div><strong>${ex.kind === 'int' ? 'Intervalo y amplitud' : 'Media, mediana y moda con amplitud'}</strong><span class="lvb">${ex.lv}</span></div>
        <div class="ex-body"><div class="mb-2">${stmt}</div>
        ${ex.qs.map(q => `<div class="q-row"><label for="q-${ex.id}-${q.k}">${q.label.replace(/x_i/, 'xᵢ')}</label><input class="form-control form-control-sm" id="q-${ex.id}-${q.k}" data-ex="${ex.id}" data-q="${q.k}" inputmode="decimal" autocomplete="off"><span class="mk"></span></div>`).join('')}
        <div class="d-flex flex-wrap gap-2 mt-2"><button class="btn btn-sm btn-success rounded-pill" data-chk="${ex.id}"><i class="bi bi-check2-circle me-1"></i>Comprobar</button><button class="btn btn-sm btn-primary rounded-pill" data-sol="${ex.id}"><i class="bi bi-play-circle-fill me-1"></i>Ver solución paso a paso</button><span class="small align-self-center text-muted" id="fb-${ex.id}"></span></div>
        <div id="sl-${ex.id}" class="mt-2"></div></div></div>`;
    }
    function addCard(ex) { $('#ex-list').insertAdjacentHTML('beforeend', exCard(ex)); math($('#ex-' + ex.id)); }
    function checkEx(id) {
      const ex = EXS.find(e => e.id === id); let ok = 0, tot = 0;
      ex.qs.forEach(q => { const el = $(`#q-${id}-${q.k}`), v = parseFloat(String(el.value).replace(',', '.')), mk = el.parentElement.querySelector('.mk'); if (!isFinite(q.ans)) return; tot++;
        const good = isFinite(v) && Math.abs(v - q.ans) <= 0.011; el.classList.toggle('ok', good); el.classList.toggle('bad', !good && el.value !== ''); mk.textContent = good ? '✓' : (el.value === '' ? '' : '✗'); mk.style.color = good ? '#2f9e44' : '#e03131'; if (good) ok++; });
      $('#fb-' + id).textContent = ok === tot ? '¡Todo correcto! 🎉' : `${ok} de ${tot} correctas. Revisa la solución paso a paso si lo necesitas.`;
    }
    const stepsHTML = st => st.map(([t, body, nt], i) => `<div class="sstep" style="--i:${i}"><div class="sn">${i + 1}</div><div class="sb"><div class="st">${t}</div>${body}${nt ? `<div class="sx">${nt}</div>` : ''}</div></div>`).join('');
    function solInt(ex) {
      const t = TYPES[ex.tk], a = ex.a, b = ex.b, A = r10(b - a), vals = gridVals(a, b, 1), inc = vals.filter(v => inside(v, a, b, t)), f = fmt;
      const lst = arr => arr.length > 14 ? [...arr.slice(0, 6).map(f), '\\ldots', ...arr.slice(-3).map(f)].join(',\\, ') : arr.map(f).join(',\\, ');
      const cnt = ex.tk === 'cc' ? 'A + 1' : ex.tk === 'aa' ? 'A - 1' : 'A', cv = ex.tk === 'cc' ? A + 1 : ex.tk === 'aa' ? A - 1 : A;
      return [['Amplitud: restar los límites', fd(T`A = L_s - L_i = ${f(b)} - ${f(a)} = ${K(CL.A, f(A))}`), 'La amplitud no depende de si los extremos son abiertos o cerrados.'],
        ['Leer la notación', `<div class="small">Intervalo <span class="mono fw-bold">${notation(a, b, t)}</span>: el extremo izquierdo <span class="mono">${t.l}</span> ${t.lc ? '<strong>incluye</strong>' : '<strong>no incluye</strong>'} el ${f(a)} y el derecho <span class="mono">${t.r}</span> ${t.rc ? '<strong>incluye</strong>' : '<strong>no incluye</strong>'} el ${f(b)}.</div>${fd(T`${f(a)} ${t.lc ? '\\le' : '<'} x ${t.rc ? '\\le' : '<'} ${f(b)}`)}`],
        ['Contar los enteros que caben', fd(T`\{${lst(inc)}\}`) + fd(T`\text{cantidad} = ${cnt} = ${f(cv)}`), 'Con datos enteros: cerrado A + 1, semiabierto A, abierto A − 1.'],
        ['Marca de clase: el punto medio', fd(T`x_i = \frac{L_i + L_s}{2} = \frac{${f(a)} + ${f(b)}}{2} = ${K(CL.xi, f((a + b) / 2))}`)]];
    }
    function solTab(ex) {
      const s = ex.s, f = fmt, rs = s.rows, R = ex.real, r1 = rs[0], u = 1;
      const pr = (j, r) => pp(reg(`Clase ${j + 1}: xi · fi`, [['Marca por frecuencia', T`x_i \cdot f_i = ${f(r.x)} \cdot ${r.fi} = ${f2(r.fx)}`, 'res']], CL.mean), `${f(r.x)}\\cdot ${r.fi}`);
      const tx = rs.map((r, j) => pr(j, r)), txs = tx.length > 6 ? [...tx.slice(0, 3), '\\cdots', tx[tx.length - 1]] : tx;
      const mr = rs[s.mi], q = (s.half - mr.faPrev) / mr.fi, or = rs[s.oi];
      const st = [];
      st.push(['Amplitud de la clase', fd(R ? T`A = F_{sup} - F_{inf} = ${f(r1.ub)} - ${f(r1.lb)} = ${K(CL.A, f(r1.w))}` : T`A = L_s - L_i + 1 = ${f(r1.Ls)} - ${f(r1.Li)} + 1 = ${K(CL.A, f(r1.w))}`), R ? 'Con fronteras reales: Li − 0.5 y Ls + 0.5.' : 'Se suma 1 porque la clase es cerrada (incluye ambos límites).']);
      st.push([R ? 'Fronteras reales y marcas de clase' : 'Marcas de clase', fd(T`${rs.map((r, j) => `x_{${j + 1}} = ${R ? `\\frac{${f(r.lb)} + ${f(r.ub)}}{2}` : `\\frac{${f(r.Li)} + ${f(r.Ls)}}{2}`} = ${f(r.x)}`).slice(0, 3).join(' \\qquad ')} \qquad \cdots`), 'Se calcula igual en cada clase; mira la tabla de la sección «Tabla de frecuencias» para ver todas.']);
      st.push(['Suma de xi · fi y tamaño de la muestra', fd(T`\sum x_i f_i = ${txs.join(' + ')} = ${f2(s.sfx)}`) + fd(T`n = \sum f_i = ${rs.map(r => r.fi).join(' + ')} = ${K(CL.n, s.n)}`)]);
      st.push(['Media', fd(T`\bar{x} = \frac{\sum x_i f_i}{n} = \frac{${f2(s.sfx)}}{${s.n}} = ${K(CL.mean, f2(s.mean))}`)]);
      st.push(['Mediana: mitad de los datos y clase mediana', fd(T`\frac{n}{2} = \frac{${s.n}}{2} = ${f(s.half)}`) + `<div class="small">${rs.map(r => `<span class="cmp-chip ${r.j === s.mi ? 'on' : ''}">Fa${r.j + 1} = ${r.Fa}</span>`).join(' ')}</div>`, `La primera Fa ≥ ${f(s.half)} es ${mr.Fa}: la clase mediana es la ${mr.j + 1}.`]);
      st.push(['Mediana: sustituir', fd(T`\tilde{x} = L_i + \left( \frac{\frac{n}{2} - \sum fa}{f_{med}} \right) A = ${f(mr.L)} + \left( \frac{${f(s.half)} - ${mr.faPrev}}{${mr.fi}} \right) ${f(mr.w)} = ${f(mr.L)} + ${f(q, DEC)} \cdot ${f(mr.w)} = ${K(CL.median, f2(s.median))}`)]);
      st.push(['Moda: clase modal y excesos', `<div class="small">La mayor frecuencia es ${or.fi}, en la clase ${or.j + 1}.</div>` + fd(T`\Delta_1 = ${or.fi} - ${s.fprev} = ${s.d1} \qquad \Delta_2 = ${or.fi} - ${s.fnext} = ${s.d2}`)]);
      st.push(['Moda: sustituir', fd(T`\hat{x} = L_i + \left( \frac{\Delta_1}{\Delta_1 + \Delta_2} \right) A = ${f(or.L)} + \left( \frac{${s.d1}}{${s.d1} + ${s.d2}} \right) ${f(or.w)} = ${K(CL.mode, f2(s.mode))}`)]);
      return st;
    }
    function showSol(id) {
      const ex = EXS.find(e => e.id === id), box = $('#sl-' + id);
      box.innerHTML = `<div class="d-flex align-items-center gap-2"><strong class="text-primary"><i class="bi bi-list-check me-1"></i>Solución paso a paso</strong><button class="btn btn-sm btn-outline-primary rounded-pill" data-rep="${id}"><i class="bi bi-arrow-repeat me-1"></i>Repetir</button></div>` + stepsHTML(ex.kind === 'int' ? solInt(ex) : solTab(ex));
      math(box); initPops(box);
    }

    /* ---------- Orquestador ---------- */
    function update(force) {
      hideAllPops(); $$('.popover').forEach(p => p.remove());
      S.lo = parseFloat($('#lo').value); S.hi = parseFloat($('#hi').value); S.d = +$('#dec').value;
      syncW(); renderW();
      if (!SOURCE_VALUES && S.fi.length !== S.k) S.fi = genFi(S.dist);
      S.n = SOURCE_VALUES ? SOURCE_VALUES.length : S.fi.reduce((a, b) => a + b, 0); S.sel = clamp(S.sel, 0, S.k - 1);
      $('#k').value = S.k; $('#k-out').textContent = S.k; if (document.activeElement !== $('#nn')) $('#nn').value = S.n;
      /* Siempre editables: con hoja de datos, límites y decimales vuelven a clasificar los datos reales;
         n, las frecuencias y los generadores pasan a frecuencias de práctica (ver detach). */
      ['#lo', '#hi', '#dec', '#nn', '#b-bell', '#b-rand', '#b-flat'].forEach(q => { $(q).disabled = false; });
      let sn = $('#src-note'); if (!sn) { sn = document.createElement('div'); sn.id = 'src-note'; sn.className = 'src-note small mt-2'; $('#data-stats').before(sn); }
      if (SOURCE_VALUES) {
        const mn = Math.min(...SOURCE_VALUES), mx = Math.max(...SOURCE_VALUES);
        sn.innerHTML = `<i class="bi bi-database-fill me-1"></i>Usas los datos de la hoja: dato menor <b>${fmt(mn)}</b>, dato mayor <b>${fmt(mx)}</b>, $n = ${SOURCE_VALUES.length}$. Puedes mover los límites (sin dejar datos fuera) y cambiar los decimales; si cambias $n$ o las frecuencias, pasarás a frecuencias de práctica.`;
        sn.hidden = false;
      } else { sn.innerHTML = ''; sn.hidden = true; }
      $('#m-group').innerHTML = MS.map(m => `<button class="mbtn ${S.m === m.k ? 'on' : ''}" data-mm="${m.k}" style="--c:${MC[m.k]}"><i class="bi ${m.ic} me-1"></i>${m.name}</button>`).join('');
      $$('.sw-real').forEach(e => e.checked = S.real);
      const ae = document.activeElement, keep = ae && ae.classList && ae.classList.contains('fi-in') ? { j: +ae.dataset.j, a: ae.selectionStart, b: ae.selectionEnd } : null;
      const n = S.n;
      if (n >= 2) {
        const kS = sturgesK(n), lg = Math.log10(n), kr = clamp(Math.round(kS), 2, 20), f = fmt;
        const id = reg('Regla de Sturges', [['Logaritmo base 10 de n', T`\log_{10}(${n}) = ${f(lg, DEC)}`], ['Se multiplica por 3.322', T`3.322 \cdot ${f(lg, DEC)} = ${f(3.322 * lg, DEC)}`], ['Se suma 1', T`1 + ${f(3.322 * lg, DEC)} = ${f(kS, DEC)}`], ['Se redondea', T`k \approx ${Math.round(kS)}`, 'res'], kr !== Math.round(kS) ? `El deslizador admite de 2 a 20: se usará ${kr}.` : ''].filter(Boolean), '#0c8599');
        $('#sturges-live').innerHTML = fi(T`k = 1 + 3.322 \, \log_{10}(${n}) = ${pp(id, f(kS, 2))} \approx \mathbf{${Math.round(kS)}}`);
      } else $('#sturges-live').textContent = 'Necesitas n ≥ 2 para aplicar Sturges.';
      const s = calc(), err = $('#err');
      if (s.err) { avisaClases(null); err.classList.remove('d-none'); err.innerHTML = `<i class="bi bi-exclamation-triangle-fill text-danger me-1"></i>${s.err}`; $('#results').classList.add('d-none'); ST = null; $('#data-stats').innerHTML = ''; math($('#s1')); initPops(); return; }
      ST = s;
      if (n < 2) { err.classList.remove('d-none'); err.innerHTML = `<i class="bi bi-exclamation-triangle-fill text-danger me-1"></i>La suma de frecuencias es ${n}: necesitas al menos 2 observaciones.`; } else err.classList.add('d-none');
      $('#results').classList.remove('d-none');
      $('#data-stats').innerHTML = [['Rango R', fmt(s.R)], ['Clases k', s.k], [s.var ? 'Amplitud media' : 'Amplitud A', fmt(s.c)], ...(s.var ? [['Σ A', fmt(s.sumW)]] : []), ['n (suma de fi)', n]].map(([a, b]) => `<span class="stat-pill">${a}: <b>${b}</b></span>`).join('');
      buildPops(s); renderWStatus(s); renderSteps(s); renderVarLive(s); renderAmpTbl(s); renderTable(s); renderReal(s); renderTiles(s); renderDetail(s); avisaClases(s);
      const key = [S.lo, S.hi, S.k, S.d, S.sel, S.vt, S.real, s.var ? s.ws.join(',') : ''].join('|');
      if (force || key !== VKEY) { VKEY = key; drawViz(s); drawStrip(s); renderOpen(s); }
      math(); initPops(); ANIM = false;
      if ($('#manualModal').classList.contains('show')) renderManual();
      if (keep) { const el = $(`.fi-in[data-j="${keep.j}"]`); if (el) { el.focus(); try { el.setSelectionRange(keep.a, keep.b); } catch (e) {} } }
    }

    /* Avisa a la página (est1-u1-t02.js) las clases calculadas, para colorear cada dato según su clase.
       rows: Li, top (mayor valor que cabe), fi; u: unidad de medida; source: true si las frecuencias salen de datos reales. */
    function avisaClases(s) {
      window.dispatchEvent(new CustomEvent('est1:grouped-render', { detail: s ? { rows: s.rows.map(r => ({ j: r.j, Li: r.Li, Ls: r.Ls, top: r.top, fi: r.fi, closed: r.closed })), u: s.u, real: s.real, source: !!SOURCE_VALUES } : null }));
    }

    window.addEventListener('est1:grouped-data', e => {
      const values = e.detail && Array.isArray(e.detail.values) ? e.detail.values : null;
      SOURCE_VALUES = values && values.length ? values : null;
      if (SOURCE_VALUES) {
        S.lo = Math.min(...SOURCE_VALUES); S.hi = Math.max(...SOURCE_VALUES);
        S.d = e.detail.digits || 0; S.n = SOURCE_VALUES.length;
        S.k = clamp(Math.round(sturgesK(S.n)), 2, 20); S.fi = Array(S.k).fill(0); S.dist = 'custom';
        S.real = false; S.var = false; S.ws = []; S.wKey = '';
        $('#lo').value = S.lo; $('#hi').value = S.hi; $('#dec').value = S.d; $('#nn').value = S.n;
      } else {
        S.lo = 55; S.hi = 100; S.d = 2; S.n = 60; S.k = 9; S.fi = [];
        S.dist = 'bell'; S.real = false; S.var = false; S.ws = []; S.wKey = '';
        $('#lo').value = 55; $('#hi').value = 100; $('#dec').value = 2; $('#nn').value = 60;
      }
      update(true);
    });

    /* ---------- Eventos ---------- */
    let tm; const later = (ms = 200) => { clearTimeout(tm); tm = setTimeout(update, ms); };
    /* Sale de la hoja de datos conservando límites, clases y frecuencias; la página actualiza el select (est1-u1-t02.js). */
    function detach(why) {
      if (!SOURCE_VALUES) return;
      SOURCE_VALUES = null; S.dist = 'custom';
      window.dispatchEvent(new CustomEvent('est1:grouped-detach', { detail: { why } }));
    }
    ['#lo', '#hi'].forEach(q => $(q).addEventListener('input', () => later()));
    $('#dec').addEventListener('change', () => update());
    $('#k').addEventListener('input', e => { S.k = +e.target.value; syncW(); S.fi = genFi(S.dist); $('#k-out').textContent = S.k; later(120); });
    $('#nn').addEventListener('input', e => { const v = Math.floor(+e.target.value); if (!(v >= 2)) return; if (SOURCE_VALUES) { if (v === SOURCE_VALUES.length) return; detach('n'); S.dist = 'bell'; } S.n = Math.min(5000, v); S.fi = genFi(S.dist); later(250); });
    $('#nn').addEventListener('blur', () => update());
    $('#b-sturges').onclick = () => { if (S.n < 2) return; S.k = clamp(Math.round(sturgesK(S.n)), 2, 20); syncW(); S.fi = genFi(S.dist); update(); };
    [['#b-bell', 'bell'], ['#b-rand', 'rand'], ['#b-flat', 'flat']].forEach(([q, kd]) => $(q).onclick = () => { detach('gen'); S.dist = kd; if (S.n < 2) S.n = 2; S.fi = genFi(kd); ANIM = true; update(); });
    $('#tbl').addEventListener('input', e => { const el = e.target.closest('.fi-in'); if (!el) return; detach('fi'); const v = parseInt(el.value.replace(/\D/g, ''), 10) || 0; S.fi[+el.dataset.j] = Math.min(v, 9999); S.dist = 'custom'; later(160); });
    $('#tbl').addEventListener('focusin', e => { if (e.target.classList.contains('fi-in')) e.target.select(); });
    $$('.sw-real').forEach(el => el.onchange = e => { S.real = e.target.checked; ANIM = true; update(); });
    $('#v-play').onclick = () => update(true);
    $$('.sw-var').forEach(el => el.onchange = e => { S.var = e.target.checked; if (S.var) { syncW(true); if (S.dist !== 'custom') S.fi = genFi(S.dist); } ANIM = true; update(true); });
    $$('.b-wrand').forEach(el => el.onclick = () => { syncW(true); if (S.dist !== 'custom') S.fi = genFi(S.dist); ANIM = true; update(true); });
    $('#w-grid').addEventListener('input', e => { const el = e.target.closest('.w-in'); if (!el) return; const v = parseFloat(String(el.value).replace(',', '.')); S.ws[+el.dataset.j] = v; el.classList.toggle('bad', !(v > 0)); later(250); });
    $('#w-grid').addEventListener('focusin', e => { if (e.target.classList.contains('w-in')) e.target.select(); });
    document.addEventListener('click', e => {
      const mn = e.target.closest('[data-man]'); if (mn) { openManual(mn.dataset.man); return; }
      const mk = e.target.closest('[data-mk]'); if (mk) { renderManual(mk.dataset.mk); $('#man-body').scrollTop = 0; return; }
      if (e.target.closest('#b-unreal')) { S.real = false; ANIM = true; update(); return; }
      const mm = e.target.closest('[data-mm]'); if (mm) { S.m = mm.dataset.mm; ANIM = true; update(); return; }
      const vt = e.target.closest('[data-vt]'); if (vt) { S.vt = vt.dataset.vt; update(); return; }
      const sl = e.target.closest('[data-sel]'); if (sl && !e.target.closest('input')) { S.sel = +sl.dataset.sel; update(); if (sl.closest('#tbl') || sl.closest('#amp-tbl')) window.openIv && window.openIv('t'); return; }
      const ck = e.target.closest('[data-chk]'); if (ck) { checkEx(+ck.dataset.chk); return; }
      const so = e.target.closest('[data-sol]'); if (so) { const box = $('#sl-' + so.dataset.sol); if (box.innerHTML) box.innerHTML = ''; else showSol(+so.dataset.sol); return; }
      const rp = e.target.closest('[data-rep]'); if (rp) { showSol(+rp.dataset.rep); return; }
    });
    document.addEventListener('keydown', e => { const t = e.target.closest && e.target.closest('.tile'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); t.click(); } });
    $('#g-int').onclick = () => { const A = rnd(4, 18), ex = addInt(rnd(5, 80), A, Object.keys(TYPES)[rnd(0, 3)]); addCard(ex); $('#ex-' + ex.id).scrollIntoView({ behavior: 'smooth', block: 'center' }); };
    $('#g-tab').onclick = () => { const ex = genTab(); addCard(ex); $('#ex-' + ex.id).scrollIntoView({ behavior: 'smooth', block: 'center' }); };

    /* ---------- Arranque ---------- */
    $$('[data-f]').forEach(el => el.innerHTML = fd(F[el.dataset.f]));
    $('#hero-bars').innerHTML = [30, 48, 70, 92, 100, 80, 58, 38, 22].map((h, i) => `<span style="--h:${h}%;--i:${i}"></span>`).join('');
    addInt(20, 15, 'ca'); addInt(10, 8, 'ac'); addInt(40, 12, 'cc');
    addTab(20, 5, [3, 7, 12, 10, 6, 2], false, 'Tabla'); addTab(100, 10, [5, 12, 20, 9, 4], false, 'Tabla'); addTab(45, 5, [2, 5, 9, 13, 8, 3], true, 'Fronteras reales');
    EXS.forEach(ex => $('#ex-list').insertAdjacentHTML('beforeend', exCard(ex)));
    renderManIndex();
    /* Datos temporales del navegador: los valores de ejemplo se usan hasta que el usuario capture algo */
    AulaDatos.controls({ early: true, skip: '#k,#nn,[id^="q-"]' });
    AulaDatos.link('S', S, ['k', 'fi', 'dist', 'real', 'm', 'sel', 'vt', 'var', 'ws', 'wKey']);
        S.fi = genFi('bell');
    /* Datos temporales del navegador: se usan los valores de ejemplo hasta que el usuario capture algo */
    AulaDatos.controls({ early: true, skip: '#k,#nn,[id^="q-"]' });
    AulaDatos.link('S', S, ['k', 'fi', 'dist', 'real', 'm', 'sel', 'vt', 'var', 'ws', 'wKey']);
    update(true);
  

  /* ===== Modal de intervalos: círculo vacío/relleno, < ≤ > ≥ y números 1–10 ===== */
  (() => {
    const IV = { tab: 't', op: '<', a: 5, b: 8, ty: 'oo', k: 10, timer: null }, PUR = '#7048e8';
    const OPS = { '<': { n: a => `(−∞, ${a})`, cl: false, side: 'L', w: 'menor que' }, '≤': { n: a => `(−∞, ${a}]`, cl: true, side: 'L', w: 'menor o igual que' }, '>': { n: a => `(${a}, ∞)`, cl: false, side: 'R', w: 'mayor que' }, '≥': { n: a => `[${a}, ∞)`, cl: true, side: 'R', w: 'mayor o igual que' } };
    const TYS = { oo: { l: '(a, b)', ineq: 'a < x < b', lc: false, rc: false, w: 'abierto' }, cc: { l: '[a, b]', ineq: 'a ≤ x ≤ b', lc: true, rc: true, w: 'cerrado' }, oc: { l: '(a, b]', ineq: 'a < x ≤ b', lc: false, rc: true, w: 'semiabierto por la izquierda' }, co: { l: '[a, b)', ineq: 'a ≤ x < b', lc: true, rc: false, w: 'semiabierto por la derecha' } };
    const inIv = n => { if (IV.tab === 'n1') { const o = IV.op, a = IV.a; return o === '<' ? n < a : o === '≤' ? n <= a : o === '>' ? n > a : n >= a; } const t = TYS[IV.ty]; return (t.lc ? n >= IV.a : n > IV.a) && (t.rc ? n <= IV.b : n < IV.b); };
    const X = v => 40 + v / 11 * 680;
    const circ = (x, closed) => `<g class="vz-fade"><circle cx="${x}" cy="90" r="11" fill="${closed ? PUR : '#fff'}" stroke="${PUR}" stroke-width="4"/></g><text x="${x}" y="128" text-anchor="middle" font-size="14" font-weight="800" fill="${PUR}">${closed ? 'relleno ●' : 'vacío ○'}</text>`;
    function line() {
      const a = IV.a, b = IV.b; let s = `<defs><marker id="ivh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#334155"/></marker></defs><line x1="20" x2="745" y1="90" y2="90" stroke="#334155" stroke-width="2.5" marker-start="url(#ivh)" marker-end="url(#ivh)"/><text x="14" y="70" font-size="13" fill="#64748b">−∞</text><text x="742" y="70" text-anchor="end" font-size="13" fill="#64748b">∞</text>`;
      for (let n = 1; n <= 10; n++) s += `<line x1="${X(n)}" x2="${X(n)}" y1="84" y2="96" stroke="#334155" stroke-width="2"/><text x="${X(n)}" y="156" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">${n}</text>`;
      if (IV.tab === 'n1') { const o = OPS[IV.op], x = X(a); s += `<line x1="${x}" x2="${o.side === 'L' ? 24 : 741}" y1="90" y2="90" stroke="${PUR}" stroke-width="9" opacity=".55"/>` + circ(x, o.cl) + `<text x="${x}" y="66" text-anchor="middle" font-size="15" font-weight="800" fill="${PUR}">a = ${a}</text>`; }
      else { const t = TYS[IV.ty]; s += `<line x1="${X(a)}" x2="${X(b)}" y1="90" y2="90" stroke="${PUR}" stroke-width="9" opacity=".55"/>` + circ(X(a), t.lc) + circ(X(b), t.rc) + `<text x="${X(a)}" y="66" text-anchor="middle" font-size="15" font-weight="800" fill="${PUR}">a = ${a}</text><text x="${X(b)}" y="66" text-anchor="middle" font-size="15" font-weight="800" fill="${PUR}">b = ${b}</text>`; }
      for (let n = 1; n <= 10; n++) if (n <= IV.k && n !== a && !(IV.tab === 'n2' && n === b)) { const ok = inIv(n); s += `<circle cx="${X(n)}" cy="90" r="${ok ? 6 : 4}" fill="${ok ? '#2f9e44' : '#adb5bd'}" stroke="#fff" stroke-width="1.5"/>`; }
      return `<svg viewBox="0 0 760 175" role="img" style="width:100%">${s}</svg>`;
    }
    function row(n) {
      const ok = inIv(n); let ex, t;
      if (IV.tab === 'n1') { const o = IV.op, a = IV.a, eq = n === a; ex = eq ? (OPS[o].cl ? `es igual a ${a} y «${o}» <b>sí incluye</b> el igual` : `es igual a ${a} y «${o}» <b>no incluye</b> el igual`) : ok ? `${n} es ${OPS[o].w} ${a}` : `${n} no es ${OPS[o].w} ${a}`; return [`${n} ${o} ${a}`, ok, ex, eq]; }
      t = TYS[IV.ty]; const a = IV.a, b = IV.b, eq = n === a || n === b;
      ex = eq ? (n === a ? (t.lc ? 'extremo izquierdo: <b>incluido</b> (corchete)' : 'extremo izquierdo: <b>excluido</b> (paréntesis)') : (t.rc ? 'extremo derecho: <b>incluido</b> (corchete)' : 'extremo derecho: <b>excluido</b> (paréntesis)')) : ok ? `queda entre ${a} y ${b}` : `queda fuera de ${a} y ${b}`;
      return [`${a} ${t.lc ? '≤' : '<'} ${n} ${t.rc ? '≤' : '<'} ${b}`, ok, ex, eq];
    }
    const stp = (n, c, t, b) => `<div class="panel mb-2" style="border-left:5px solid ${c}"><div class="fw-bold mb-1"><span class="badge rounded-pill me-1" style="background:${c}">${n}</span>${t}</div>${b}</div>`;
    function render() {
      $('#iv-tabs').innerHTML = [['t', 'Tus clases de la tabla'], ['n1', 'Un extremo: &lt; ≤ &gt; ≥'], ['n2', 'Dos extremos'], ['cmp', 'Comparativa ○ vs ●']].map(t => `<button class="btn btn-sm rounded-pill fw-bold ${IV.tab === t[0] ? 'text-white' : ''}" style="border:2px solid ${PUR};${IV.tab === t[0] ? 'background:' + PUR : 'color:' + PUR}" data-ivt="${t[0]}">${t[1]}</button>`).join('');
      $('#iv-pane-t').hidden = IV.tab !== 't'; $('#iv-pane-n').hidden = IV.tab === 't'; if (IV.tab === 't') return;
      let h = '';
      if (IV.tab === 'cmp') {
        h = `<div class="row g-3">${[['(a, b)  ó  x < a', false, 'Intervalo ABIERTO', 'No incluye el extremo. <b>Círculo vacío ○</b> y <b>paréntesis ( )</b>. Corresponde a los signos <b>&lt;</b> y <b>&gt;</b>.', '#e03131'], ['[a, b]  ó  x ≤ a', true, 'Intervalo CERRADO', 'Sí incluye el extremo. <b>Círculo relleno ●</b> y <b>corchetes [ ]</b>. Corresponde a <b>≤</b> y <b>≥</b> («o igual»).', '#2f9e44']].map(c => `<div class="col-md-6"><div class="panel h-100" style="border-left:5px solid ${c[4]}"><div class="fw-bold mb-1">${c[2]}</div><svg viewBox="0 0 360 70" style="width:100%"><line x1="10" x2="350" y1="35" y2="35" stroke="#334155" stroke-width="2.5"/><line x1="70" x2="350" y1="35" y2="35" stroke="${c[4]}" stroke-width="8" opacity=".5"/><circle cx="70" cy="35" r="11" fill="${c[1] ? c[4] : '#fff'}" stroke="${c[4]}" stroke-width="4"/></svg><div class="text-center fw-bold">${c[0]}</div><div class="small mt-1">${c[3]}</div></div></div>`).join('')}</div>
        <div class="table-responsive mt-3"><table class="table table-sm table-bordered align-middle text-center bg-white"><thead><tr><th>Símbolo</th><th>Se lee</th><th>Extremo</th><th>Círculo</th><th>Intervalo</th><th>1…10 con a = 3</th></tr></thead><tbody>${[['<', 'menor que', 'no incluido', '○ vacío', '(−∞, 3)', '1, 2'], ['≤', 'menor o igual que', 'incluido', '● relleno', '(−∞, 3]', '1, 2, 3'], ['>', 'mayor que', 'no incluido', '○ vacío', '(3, ∞)', '4 … 10'], ['≥', 'mayor o igual que', 'incluido', '● relleno', '[3, ∞)', '3, 4 … 10']].map(r => `<tr><td class="fw-bold fs-5">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td class="fw-bold mono">${r[4]}</td><td>${r[5]}</td></tr>`).join('')}</tbody></table></div>
        ${stp('!', '#e8590c', 'Aclaración sobre «(x, 3)»', '<b>≤ sí es círculo relleno, pero el relleno lo da el corchete, no el paréntesis.</b><br>• x ≤ 3 se escribe <b>(−∞, 3]</b>: corchete en el 3 → círculo <b>relleno</b>.<br>• (x, 3) con <b>paréntesis</b> es abierto: ni x ni 3 entran → círculo <b>vacío</b>.<br>• Para incluir el 3: (x, 3] o [x, 3].<br>• El infinito siempre lleva paréntesis.')}
        ${stp('▦', '#087f5b', 'En las tablas de esta página', 'Cada clase es <b>cerrada</b> <b class="mono">[Li, Ls]</b>: los dos límites son <b>rellenos ●</b> (sí entran) y la siguiente clase empieza una unidad después. Ejemplo: <b class="mono">[58, 65]</b> y <b class="mono">[66, 73]</b>. La <b>última</b> es cerrada a abierta <b class="mono">[Li, Ls)</b>: su límite superior es <b>vacío ○</b>.')}`;
      } else {
        const sl = (id, mn, mx, v) => `<input type="range" min="${mn}" max="${mx}" step="1" value="${v}" data-ivin="${id}" style="width:110px"><b>${v}</b>`;
        const ctl = IV.tab === 'n1'
          ? `<div class="d-flex flex-wrap gap-3 align-items-center mb-2"><div class="d-flex gap-1">${Object.keys(OPS).map(o => `<button class="btn btn-sm rounded-pill fw-bold ${IV.op === o ? 'btn-dark' : 'btn-outline-secondary'}" data-ivop="${o}">x ${o} a</button>`).join('')}</div><div class="d-flex align-items-center gap-2"><b>a =</b>${sl('a', 1, 10, IV.a)}</div><button class="btn btn-sm btn-primary rounded-pill" data-ivplay><i class="bi bi-play-fill"></i> Animar 1 → 10</button></div>`
          : `<div class="d-flex flex-wrap gap-3 align-items-center mb-2"><div class="d-flex gap-1">${Object.keys(TYS).map(k => `<button class="btn btn-sm rounded-pill fw-bold ${IV.ty === k ? 'btn-dark' : 'btn-outline-secondary'}" data-ivty="${k}">${TYS[k].l}</button>`).join('')}</div><div class="d-flex align-items-center gap-2"><b>a =</b>${sl('a', 1, 9, IV.a)}<b>b =</b>${sl('b', 2, 10, IV.b)}</div><button class="btn btn-sm btn-primary rounded-pill" data-ivplay><i class="bi bi-play-fill"></i> Animar 1 → 10</button></div>`;
        const rows = Array.from({ length: 10 }, (_, i) => i + 1).filter(n => n <= IV.k).map(n => { const r = row(n); return `<tr class="${r[3] ? 'table-warning' : ''}"><td class="fw-bold">${n}</td><td class="mono">${r[0]}</td><td class="${r[1] ? 'text-success' : 'text-danger'} fw-bold">${r[1] ? '✓ sí' : '✗ no'}</td><td class="small">${r[2]}</td></tr>`; }).join('');
        const yes = Array.from({ length: 10 }, (_, i) => i + 1).filter(inIv); let head, nota, cc;
        if (IV.tab === 'n1') { const o = OPS[IV.op]; nota = o.n(IV.a); cc = o.cl ? '<b>círculo relleno ●</b> (el extremo sí entra)' : '<b>círculo vacío ○</b> (el extremo no entra)'; head = `<b>x ${IV.op} ${IV.a}</b>: «x es ${o.w} ${IV.a}»`; }
        else { const t = TYS[IV.ty]; nota = t.l.replace('a', IV.a).replace('b', IV.b); cc = `extremo ${IV.a}: ${t.lc ? '<b>relleno ●</b>' : '<b>vacío ○</b>'}; extremo ${IV.b}: ${t.rc ? '<b>relleno ●</b>' : '<b>vacío ○</b>'}`; head = `<b>${t.ineq.replace('a', IV.a).replace('b', IV.b)}</b> (${t.w})`; }
        h = ctl + `<div class="row g-3"><div class="col-lg-7"><div class="viz-card">${line()}</div><div class="table-responsive mt-2 bg-white rounded-3 border" style="max-height:330px;overflow:auto"><table class="table table-sm align-middle mb-0"><thead><tr><th>n</th><th>Comparación</th><th>¿Cumple?</th><th>Explicación</th></tr></thead><tbody>${rows}</tbody></table></div></div>
        <div class="col-lg-5">${stp(1, '#1c7ed6', 'Desigualdad', head)}${stp(2, '#e03131', 'Círculo en la gráfica', cc)}${stp(3, PUR, 'Notación de intervalo', `<div class="mono fs-4 fw-bold text-center">${nota}</div>`)}${stp(4, '#2f9e44', 'Números del 1 al 10 que cumplen', yes.length ? `<b>${yes.join(', ')}</b> (${yes.length} de 10)` : 'Ninguno')}<div class="small text-muted">${IV.tab === 'n1' ? 'Prueba a = 3: con «&lt;» el 3 queda fuera; cambia a «≤» y entra (el círculo se rellena).' : 'Compara (a, b) con [a, b]: solo cambian los extremos.'}</div></div></div>`;
      }
      $('#iv-body').innerHTML = h;
    }
    const stop = () => { if (IV.timer) { clearInterval(IV.timer); IV.timer = null; } };
    document.addEventListener('click', e => {
      const t = e.target.closest('[data-ivt]'); if (t) { stop(); IV.k = 10; IV.tab = t.dataset.ivt; if (IV.tab !== 't' && IV.a >= IV.b && IV.tab === 'n2') IV.a = IV.b - 1; render(); if (IV.tab === 't') update(true); return; }
      const o = e.target.closest('[data-ivop]'); if (o) { stop(); IV.k = 10; IV.op = o.dataset.ivop; render(); return; }
      const y = e.target.closest('[data-ivty]'); if (y) { stop(); IV.k = 10; IV.ty = y.dataset.ivty; render(); return; }
      if (e.target.closest('[data-ivplay]')) { stop(); IV.k = 0; render(); IV.timer = setInterval(() => { IV.k++; if (IV.k >= 10) stop(); render(); }, 750); return; }
      if (e.target.closest('[data-iv-open]')) { e.preventDefault(); const mm = $('#manualModal'); if (mm.classList.contains('show')) { mm.addEventListener('hidden.bs.modal', () => bootstrap.Modal.getOrCreateInstance($('#ivModal')).show(), { once: true }); bootstrap.Modal.getOrCreateInstance(mm).hide(); } else bootstrap.Modal.getOrCreateInstance($('#ivModal')).show(); return; }
      if (e.target.closest('[data-iv-man]')) { const m = bootstrap.Modal.getOrCreateInstance($('#ivModal')); $('#ivModal').addEventListener('hidden.bs.modal', () => openManual('intervalo'), { once: true }); m.hide(); }
    });
    document.addEventListener('input', e => { const i = e.target.closest('[data-ivin]'); if (!i) return; stop(); IV.k = 10; const v = +i.value; if (i.dataset.ivin === 'a') { IV.a = v; if (IV.tab === 'n2' && IV.b <= v) IV.b = v + 1; } else { IV.b = v; if (IV.a >= v) IV.a = v - 1; } render(); });
    $('#ivModal').addEventListener('shown.bs.modal', () => { render(); if (IV.tab === 't') update(true); });
    $('#ivModal').addEventListener('hidden.bs.modal', () => { stop(); IV.k = 10; });
    window.openIv = tab => { IV.tab = tab; stop(); IV.k = 10; render(); bootstrap.Modal.getOrCreateInstance($('#ivModal')).show(); };
    render();
  })();
