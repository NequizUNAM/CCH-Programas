/* Código de la página Aula «frecuencias» del autor (separado por tools/separar_aula_est.py).
   Ajustes para el sitio marcados con «SITIO». */
window.AulaDatos||(window.AulaDatos={link(){},controls(){},dirty(){}});

    const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
    const T = String.raw;
    const fmt = (x, d = 4) => isFinite(x) ? String(+x.toFixed(d)) : '—';
    const DEC = window.EST_DEC ?? 2;   /* Regla 10.2: resultados a 2 decimales; fmt sin decimales conserva la precisión de los datos */
    const r10 = x => Math.round(x * 1e10) / 1e10;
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

    const SAMPLE = [55,56,58,59,60,61,61,62,63,63,64,65,65,66,66,67,67,68,68,68,69,70,70,71,71,72,72,72,73,74,74,75,75,76,76,77,78,78,79,80,80,81,82,83,84,85,85,86,87,88,89,90,91,92,93,94,95,97,98,100];

    /*PURE*/
    const parseData = t => t.split(/[,;\s]+/).map(s => s.trim()).filter(Boolean).map(Number).filter(Number.isFinite);
    const sturgesK = n => 1 + 3.322 * Math.log10(n);

    // Núcleo de cálculo (sin DOM). o.real = true → usa fronteras reales (Li - u/2, Ls - u/2)
    function calc(data, o) {
      const n = data.length; if (n < 2) return { err: 'Escribe al menos 2 datos separados por coma.' };
      const mn = Math.min(...data), mx = Math.max(...data), R = r10(mx - mn);
      if (R === 0) return { err: 'Todos los datos son iguales: el rango es 0 y no se pueden formar intervalos.' };
      const p = Math.pow(10, o.d), u = 1 / p; let k, c, step;
      if (o.manual) {
        c = o.cm; if (!(c > 0)) return { err: 'El tamaño de clase debe ser mayor que 0.' };
        k = Math.ceil(R / c - 1e-9); if (k > 40) return { err: 'Con ese tamaño resultarían más de 40 intervalos.' };
        step = { manual: true };
      } else {
        k = Math.round(o.k); if (!(k >= 1 && k <= 40)) return { err: 'El número de intervalos debe estar entre 1 y 40.' };
        const raw = R / k, trunc = Math.floor(raw * p + 1e-9) / p, prod = r10(trunc * k), pure = Math.abs(prod - R) < 1e-9;
        c = pure ? trunc : Math.ceil(raw * p - 1e-9) / p;
        step = { raw, trunc, prod, pure };
      }
      const lastLs = r10(mn + k * c), closedEnd = Math.abs(mx - lastLs) < 1e-9;
      const rows = Array.from({ length: k }, (_, j) => {
        const Li = r10(mn + j * c), Ls = r10(mn + (j + 1) * c), xi = r10((Li + Ls) / 2);
        let L = Li, w = c, x = xi, lb = null, ub = null;
        if (o.real) {
          lb = r10(Li - u / 2); ub = r10(Ls - u / 2); if (j === k - 1 && closedEnd) ub = r10(Ls + u / 2);
          L = lb; w = r10(ub - lb); x = r10((lb + ub) / 2);
        }
        return { j, Li, Ls, xi, lb, ub, L, w, x, fi: 0, mem: [] };
      });
      const origin = o.real ? mn - u / 2 : mn;
      data.forEach(v => { const r = rows[Math.min(k - 1, Math.max(0, Math.floor((v - origin) / c + 1e-9)))]; r.fi++; r.mem.push(v); });
      let Fa = 0, sxf = 0, sxf0 = 0;
      rows.forEach(r => { r.fr = r.fi / n; r.xifi0 = r10(r.xi * r.fi); r.xifi = r10(r.x * r.fi); sxf += r.xifi; sxf0 += r.xifi0; r.faPrev = Fa; Fa += r.fi; r.Fa = Fa; r.frPct = r.fr * 100; r.Fr = r.Fa / n; r.FrPct = r.Fr * 100; });
      const mean = sxf / n, half = n / 2;
      const mi = rows.findIndex(r => r.Fa >= half), mr = rows[mi];
      const median = mr.L + ((half - mr.faPrev) / mr.fi) * mr.w;
      const maxF = Math.max(...rows.map(r => r.fi)), modals = rows.filter(r => r.fi === maxF).map(r => r.j), oi = modals[0], or = rows[oi];
      const fprev = oi > 0 ? rows[oi - 1].fi : 0, fnext = oi < k - 1 ? rows[oi + 1].fi : 0, d1 = or.fi - fprev, d2 = or.fi - fnext;
      const mode = d1 + d2 === 0 ? NaN : or.L + (d1 / (d1 + d2)) * or.w;
      const sorted = [...data].sort((a, b) => a - b), cnt = new Map(); data.forEach(v => cnt.set(v, (cnt.get(v) || 0) + 1));
      const mc = Math.max(...cnt.values());
      const raw = { mean: data.reduce((a, b) => a + b, 0) / n, median: n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2, modes: mc === 1 ? [] : [...cnt].filter(([, q]) => q === mc).map(([v]) => v) };
      const fine = data.some(v => Math.abs(v * p - Math.round(v * p)) > 1e-7);
      return { sorted, n, mn, mx, R, k, c, u, step, rows, sxf, sxf0, mean, half, mi, median, modals, oi, fprev, fnext, d1, d2, mode, manual: !!o.manual, real: !!o.real, closedEnd, raw, fine };
    }
    /*ENDPURE*/

    /* ---------- Fórmulas (una sola definición; se pintan con el renderizador de calculadora) ---------- */
    const CL = { n:'#343a40', xi:'#2f9e44', fi:'#d6336c', c:'#0ca678', Li:'#1c7ed6', fa:'#e03131', fmed:'#f08c00', d1:'#7048e8', d2:'#0c8599', mean:'#1864ab', med:'#c2410c', mode:'#5130b9', sup:'#e03131', inf:'#1c7ed6' };
    const K = (c, s) => T`\textcolor{${c}}{${s}}`;
    const F = {
      range: T`R \;=\; ${K(CL.sup, 'X_{sup}')} \;-\; ${K(CL.inf, 'X_{inf}')}`,
      size:  T`${K(CL.c, 'c')} \;=\; \frac{\text{Rango}}{\text{N.º de intervalos deseados}} \;=\; \frac{R}{k}`,
      check: T`c \cdot k = R \;\Rightarrow\; \text{fracción pura} \qquad c \cdot k \neq R \;\Rightarrow\; \text{impura (se redondea)}`,
      xi:    T`${K(CL.xi, 'x_i')} \;=\; \frac{L_i + L_s}{2}`,
      fr:    T`f_r \;=\; \frac{${K(CL.fi, 'f_i')}}{${K(CL.n, 'n')}}`,
      frPct: T`f_r\% \;=\; f_r \cdot 100`,
      xifi:  T`${K(CL.xi, 'x_i')} \cdot ${K(CL.fi, 'f_i')} \qquad\Rightarrow\qquad \sum_{i=1}^{k} x_i \cdot f_i`,
      fa:    T`Fa_j \;=\; Fa_{j-1} + ${K(CL.fi, 'f_j')}`,
      Fr:    T`Fr_j \;=\; \frac{Fa_j}{${K(CL.n, 'n')}} \;=\; \sum_{i \le j} f_{r_i}`,
      sturges: T`${K('#0c8599', 'k')} \;=\; 1 + 3.322 \, \log_{10}(${K(CL.n, 'n')})`,
      front: T`F_{inf} = L_i - \frac{u}{2} \qquad F_{sup} = L_s - \frac{u}{2} \qquad u = 10^{-d}`,
      mean:  T`${K(CL.mean, '\\bar{x}')} \;=\; \frac{\sum_{i=1}^{k} ${K(CL.xi, 'x_i')} \cdot ${K(CL.fi, 'f_i')}}{${K(CL.n, 'n')}}`,
      med:   T`${K(CL.med, '\\tilde{x}')} \;=\; ${K(CL.Li, 'L_i')} + \left( \frac{\frac{${K(CL.n, 'n')}}{2} - ${K(CL.fa, 'Fa_{j-1}')}}{${K(CL.fmed, 'f_{med}')}} \right) ${K(CL.c, 'c')}`,
      mode:  T`${K(CL.mode, '\\hat{x}')} \;=\; ${K(CL.Li, 'L_i')} + \left( \frac{${K(CL.d1, '\\Delta_1')}}{${K(CL.d1, '\\Delta_1')} + ${K(CL.d2, '\\Delta_2')}} \right) ${K(CL.c, 'c')}`
    };
    const fd = t => `<div class="cx d">${fx(t)}</div>`, fi = t => `<span class="cx">${fx(t)}</span>`;
    const LEG = {
      range: [['X_{sup}', 'Es el dato mayor (límite superior de los datos)', CL.sup], ['X_{inf}', 'Es el dato menor (límite inferior de los datos)', CL.inf], ['R', 'Es el rango o recorrido de los datos', '#495057']],
      size:  [['c', 'Es el tamaño del intervalo (ancho de clase)', CL.c], ['R', 'Es el rango', '#495057'], ['k', 'Es el número de intervalos deseados', '#495057']],
      xi:    [['x_i', 'Es la marca de clase (punto medio del intervalo)', CL.xi], ['L_i', 'Límite inferior del intervalo', CL.Li], ['L_s', 'Límite superior del intervalo', CL.fa]],
      fr:    [['f_r', 'Es la frecuencia relativa (proporción de datos en la clase)', '#495057'], ['f_i', 'Es la frecuencia de clase', CL.fi], ['n', 'Es el tamaño de la muestra', CL.n]],
      frPct: [['f_r\\%', 'Frecuencia relativa en porcentaje (de 0 a 100)', '#495057'], ['f_r', 'Frecuencia relativa', CL.fi]],
      xifi:  [['x_i \\cdot f_i', 'Producto de la marca de clase por su frecuencia', CL.xi], ['\\sum x_i f_i', 'Suma de todos los productos (numerador de la media)', CL.mean]],
      fa:    [['Fa_j', 'Frecuencia acumulada: datos que hay hasta esa clase', CL.fa], ['f_j', 'Frecuencia de la clase', CL.fi]],
      Fr:    [['Fr_j', 'Frecuencia relativa acumulada hasta la clase j', CL.fa], ['Fa_j', 'Frecuencia acumulada', CL.fa], ['n', 'Tamaño de la muestra', CL.n]],
      sturges: [['k', 'Es el número de intervalos sugerido (se redondea al entero más cercano)', '#0c8599'], ['n', 'Es el tamaño de la muestra', CL.n]],
      front: [['F_{inf}', 'Frontera real inferior de la clase', CL.Li], ['F_{sup}', 'Frontera real superior de la clase', CL.fa], ['u', 'Unidad de medida de los datos (1 para enteros, 0.1 con un decimal...)', '#495057'], ['d', 'Decimales con los que se miden los datos', '#495057']],
      mean:  [['\\bar{x}', 'La media de la muestra', CL.mean], ['n', 'Es el tamaño de la muestra', CL.n], ['x_i', 'Es la marca de clase', CL.xi], ['f_i', 'Es la frecuencia de clase', CL.fi]],
      med:   [['\\tilde{x}', 'Es la mediana de la muestra', CL.med], ['n', 'Es el tamaño de la muestra', CL.n], ['L_i', 'Es el límite inferior del intervalo que contiene a la mediana', CL.Li], ['Fa_{j-1}', 'Fa de la clase anterior al intervalo mediano', CL.fa], ['f_{med}', 'Es la frecuencia del intervalo donde se ubica la mediana', CL.fmed], ['c', 'Es el tamaño del intervalo', CL.c]],
      mode:  [['\\hat{x}', 'Es la moda de la muestra', CL.mode], ['L_i', 'Es el límite inferior del intervalo que contiene a la moda', CL.Li], ['\\Delta_1', 'Es el exceso de frecuencia del intervalo donde se localiza la moda con el intervalo contiguo anterior', CL.d1], ['\\Delta_2', 'Es el exceso de frecuencia del intervalo donde se ubica la moda con el intervalo contiguo posterior', CL.d2], ['c', 'Es el tamaño del intervalo', CL.c]]
    };
    const legend = key => LEG[key].map(([s, t, c]) => `<div class="legend-row"><span class="vchip" style="--c:${c}">${fi(s)}</span><span>${t}</span></div>`).join('');

    /* ---------- Math inline: convierte $...$ y $$...$$ de los textos a formato calculadora ---------- */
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

    /* ---------- Manual ---------- */
    const MAN = {
      size:    { t: 'Rango y tamaño del intervalo', ic: 'bi-rulers', f: ['range', 'size', 'check'], leg: ['range', 'size'],
        how: ['Busca el dato <strong>mayor</strong> y el <strong>menor</strong>; réstalos para obtener el rango $R$.', 'Divide el rango entre el número de intervalos deseados $k$: ese es el tamaño $c$.', '<strong>Comprueba:</strong> multiplica $c \\cdot k$. Si da exactamente $R$, la fracción es <strong>pura</strong> y usas $c$ tal cual.', 'Si no coincide, es <strong>impura</strong>: redondea el decimal (hacia arriba) a la precisión de tus datos. Los intervalos cubrirán un poco más que el rango.', 'Construye los intervalos desde el dato menor: <code>55-60</code>, <code>60-65</code>, <code>65-70</code>… el límite superior se repite como inferior del siguiente.'] },
      sturges: { t: 'Regla de Sturges', ic: 'bi-magic', f: ['sturges'], leg: ['sturges'],
        how: ['Cuenta cuántos datos tienes ($n$).', 'Calcula $\\log_{10}(n)$ y multiplícalo por 3.322.', 'Suma 1 al resultado.', 'Redondea al entero más cercano: ese es el número de intervalos $k$ sugerido.', 'Con ese $k$ se calcula el tamaño de clase $c = R / k$ como en el instructivo.'] },
      front:   { t: 'Fronteras reales', ic: 'bi-rulers', f: ['front'], leg: ['front'],
        how: ['Determina la unidad de medida $u$ de tus datos (enteros → $u = 1$).', 'Resta $u/2$ al límite inferior y al superior de cada intervalo.', 'Si el dato máximo coincide con el último límite, ese último intervalo es cerrado: su frontera superior es $L_s + u/2$.', 'La marca de clase se recalcula como el punto medio de las fronteras.', 'En mediana y moda, $L_i$ pasa a ser la frontera inferior real y $c$ el ancho real de la clase.', 'Cambian: intervalos, $x_i$, $x_i \\cdot f_i$, media, $L_i$. No cambian: $f_i$, $f_r$, $Fa$, $\\Delta_1$, $\\Delta_2$.'] },
      marca:   { t: 'Marca de clase, frecuencias y Fa', ic: 'bi-table', f: ['xi', 'xifi', 'fr', 'frPct', 'fa', 'Fr'], leg: ['xi', 'xifi', 'fr', 'frPct', 'fa', 'Fr'],
        how: ['Cuenta cuántos datos caen en cada intervalo: esa es la frecuencia $f_i$.', 'La marca de clase es el punto medio: suma los dos límites y divide entre 2.', 'Multiplica cada marca de clase por su frecuencia: así obtienes la columna $x_i \\cdot f_i$.', 'La frecuencia relativa se obtiene dividiendo $f_i$ entre $n$. Todas deben sumar 1.', 'La frecuencia relativa en porcentaje es $f_r \\cdot 100$; todas deben sumar 100.', 'La frecuencia acumulada suma la $f_i$ de la clase a la acumulada anterior.', 'La frecuencia relativa acumulada es $Fr_j = Fa_j / n$ (también la suma de las $f_r$ hasta esa clase); en la última clase vale 1, o 100 %.'] },
      media:   { t: 'Media', ic: 'bi-graph-up', f: ['mean'], leg: ['mean'],
        how: ['Multiplica cada marca de clase $x_i$ por su frecuencia $f_i$.', 'Suma todos esos productos.', 'Divide la suma entre el tamaño de la muestra $n$.', '<em>Nota:</em> la suma recorre todas las clases de la tabla.'] },
      mediana: { t: 'Mediana', ic: 'bi-distribute-vertical', f: ['med'], leg: ['med'],
        how: ['Calcula $n/2$.', 'En la columna de frecuencia acumulada, busca la <strong>primera clase</strong> cuya Fa sea mayor o igual a $n/2$: es la clase mediana.', 'Toma de esa clase su límite inferior $L_i$ y su frecuencia $f_{med}$.', 'La suma de frecuencias anteriores es la Fa de la clase previa.', 'Sustituye y calcula; multiplica por el tamaño del intervalo $c$.'] },
      moda:    { t: 'Moda', ic: 'bi-bar-chart-fill', f: ['mode'], leg: ['mode'],
        how: ['La clase modal es la de <strong>mayor frecuencia</strong>.', 'Calcula $\\Delta_1$ = frecuencia modal − frecuencia anterior (0 si no hay anterior).', 'Calcula $\\Delta_2$ = frecuencia modal − frecuencia posterior (0 si no hay posterior).', 'Sustituye en la fórmula junto con $L_i$ y $c$.', 'Si hay varias clases con la misma frecuencia máxima, la distribución es multimodal; aquí se usa la primera.'] }
    };
    /* Fórmulas extra del manual */
    Object.assign(F, {
      interval: T`${K(CL.Li, 'L_i')} \;\le\; x \;<\; ${K(CL.fa, 'L_s')}`,
      count: T`${K(CL.fi, 'f_i')} \;=\; \#\{\, x \;:\; L_i \le x < L_s \,\}`,
      sumf: T`\sum_{i=1}^{k} f_i = n \qquad \sum_{i=1}^{k} f_r = 1 \qquad Fa_k = n`,
      pearson: T`${K(CL.mode, '\\hat{x}')} \;\approx\; 3 \, ${K(CL.med, '\\tilde{x}')} - 2 \, ${K(CL.mean, '\\bar{x}')}`,
      histo: T`\text{Área de la barra } i = c \cdot f_i \qquad \text{Área total} = c \cdot n`,
      lgn: T`\bar{x}_n \;\longrightarrow\; μ \qquad (n \rightarrow \infty)`,
      tcl: T`μ_{\bar{x}} = μ \qquad σ_{\bar{x}} = \frac{σ}{\sqrt{n}} \qquad \bar{x} \approx N\left(μ, \frac{σ}{\sqrt{n}}\right)`
    });
    Object.assign(LEG, {
      interval: [['L_i', 'Límite inferior de la clase (sí pertenece)', CL.Li], ['L_s', 'Límite superior (no pertenece: es de la clase siguiente)', CL.fa], ['x', 'Cualquier dato que cae en la clase', CL.xi]],
      count: [['f_i', 'Frecuencia absoluta: cuántos datos caen en la clase', CL.fi], ['x', 'Cada dato de la muestra', CL.xi], ['\\#', 'Cantidad de elementos del conjunto', '#495057']],
      sumf: [['\\sum f_i', 'Suma de todas las frecuencias', CL.fi], ['n', 'Tamaño de la muestra', CL.n], ['f_r', 'Frecuencia relativa', '#495057'], ['Fa_k', 'Frecuencia acumulada de la última clase', CL.fa]],
      pearson: [['\\hat{x}', 'Moda', CL.mode], ['\\tilde{x}', 'Mediana', CL.med], ['\\bar{x}', 'Media', CL.mean]],
      histo: [['c', 'Tamaño de clase (ancho de cada barra)', CL.c], ['f_i', 'Frecuencia de la clase (altura de la barra)', CL.fi], ['n', 'Tamaño de la muestra', CL.n]],
      lgn: [['\\bar{x}_n', 'Media de una muestra de tamaño n', CL.mean], ['μ', 'Media de la población (parámetro)', CL.mean], ['n', 'Tamaño de la muestra', CL.n]],
      tcl: [['μ_{\\bar{x}}', 'Media de las medias muestrales', CL.mean], ['σ_{\\bar{x}}', 'Error estándar: desviación estándar de las medias muestrales', CL.d1], ['σ', 'Desviación estándar de la población', CL.d1], ['n', 'Tamaño de cada muestra', CL.n], ['N(\\cdot)', 'Distribución normal', '#495057']]
    });
    const f2 = x => { if (!isFinite(x)) return '—'; const v = x.toFixed(2); return v === '-0.00' ? '0.00' : v; };
    const exNo = '<span class="text-muted">Escribe al menos 2 datos válidos para ver el ejemplo con tus datos.</span>';
    const sdOf = () => { const d = parseData($('#data').value), n = d.length, m = d.reduce((a, b) => a + b, 0) / n; return { n, m, sd: Math.sqrt(d.reduce((a, v) => a + (v - m) ** 2, 0) / (n - 1)) }; };
    /* Definición, teorema/regla y ejemplo con los datos de cada concepto */
    const MX = {
      size: { def: 'El <strong>rango</strong> $R$ es la distancia entre el dato mayor y el menor. El <strong>tamaño de clase</strong> $c$ (amplitud) es el ancho de cada intervalo en que se agrupan los datos.',
        thmT: 'Teorema de cobertura del rango', thm: 'Todo dato $x$ cumple $X_{inf} \\le x \\le X_{sup}$, así que $R$ es la longitud mínima de un intervalo que contiene a todos. Con $k$ clases iguales se cubren todos los datos solo si $c \\cdot k \\ge R$. Por eso, si $R/k$ no es exacto (fracción <em>impura</em>) se <strong>redondea hacia arriba</strong>; redondear hacia abajo dejaría el dato mayor fuera.',
        ex: s => fd(T`c = \frac{${fmt(s.mx)} - ${fmt(s.mn)}}{${s.k}} = \frac{${fmt(s.R)}}{${s.k}} \rightarrow ${fmt(s.c)}`) },
      sturges: { def: 'El <strong>número de intervalos</strong> $k$ indica en cuántas clases se agrupan los datos. La <strong>regla de Sturges</strong> propone un $k$ razonable a partir del tamaño de la muestra $n$.',
        thmT: 'Regla de Sturges (1926)', thm: 'Si una muestra de $n = 2^{k-1}$ datos se reparte en $k$ clases según los coeficientes binomiales de $(1+1)^{k-1}$ (1, k−1, …, 1), la suma de frecuencias es $2^{k-1}$. Despejando: $k = 1 + \\log_2 n = 1 + 3.322\\,\\log_{10} n$. Es una <em>guía</em>: funciona mejor con distribuciones simétricas y $n$ moderado.',
        ex: s => fd(T`k = 1 + 3.322 \log_{10}(${s.n}) = ${fmt(sturgesK(s.n), 2)} \approx ${Math.round(sturgesK(s.n))}`) },
      front: { def: 'Las <strong>fronteras reales</strong> son los límites «verdaderos» de cada clase cuando los datos se midieron con una unidad $u$ (1 si son enteros, 0.1 con un decimal…). Cierran el hueco entre el $L_s$ de una clase y el $L_i$ de la siguiente.',
        thmT: 'Regla del redondeo', thm: 'Un valor registrado $v$ representa en realidad el intervalo $[v - u/2,\\; v + u/2)$. Entre el mayor valor de una clase y el menor de la siguiente queda un hueco de tamaño $u$, y la frontera real es su <strong>punto medio</strong>: $F = L \\mp u/2$. Las clases quedan pegadas, ningún dato cae sobre un límite y el ancho real sigue siendo $c$ (la última clase, si es cerrada, mide $c + u$).',
        ex: s => { const r = s.rows[0]; return fd(T`F_{inf} = ${fmt(r.Li)} - ${fmt(s.u / 2)} = ${fmt(r10(r.Li - s.u / 2))} \qquad F_{sup} = ${fmt(r.Ls)} - ${fmt(s.u / 2)} = ${fmt(r10(r.Ls - s.u / 2))}`); } },
      marca: { def: 'La <strong>marca de clase</strong> $x_i$ es el punto medio del intervalo y representa a todos los datos de la clase. La <strong>frecuencia absoluta</strong> $f_i$ cuenta los datos de la clase; la <strong>relativa</strong> $f_r = f_i/n$ es su proporción; la <strong>acumulada</strong> $Fa$ suma las frecuencias hasta esa clase.',
        thmT: 'Supuesto de uniformidad y propiedades de las frecuencias', thm: 'Se supone que los datos se reparten alrededor del punto medio, de modo que al representar un dato por $x_i$ el error es a lo sumo $c/2$: $|x - x_i| \\le c/2$. Además, como las clases son una partición de los datos: $\\sum f_i = n$, $\\sum f_r = 1$ y $Fa_k = n$.',
        ex: s => { const r = s.rows[VSEL]; return fd(T`x_{${r.j + 1}} = \frac{${fmt(s.real ? r.lb : r.Li)} + ${fmt(s.real ? r.ub : r.Ls)}}{2} = ${fmt(r.x)} \qquad f_{${r.j + 1}} = ${r.fi} \qquad Fa_{${r.j + 1}} = ${r.Fa}`); } },
      media: { def: 'La <strong>media</strong> $\\bar{x}$ es el promedio aritmético. Con datos agrupados es un <em>promedio ponderado</em> de las marcas de clase, con pesos $f_i$.',
        thmT: 'Propiedad del punto de equilibrio y mínimos cuadrados', thm: 'Las desviaciones respecto a la media se compensan: $\\sum f_i (x_i - \\bar{x}) = 0$; la media es el <strong>centro de gravedad</strong> de la distribución. Además es el valor $c$ que hace mínima $\\sum f_i (x_i - c)^2$. Con datos agrupados es una aproximación, porque cada dato se sustituye por su marca; con los datos sin agrupar se obtiene el valor exacto.',
        ex: s => fd(T`\bar{x} = \frac{${fmt(s.sxf, 2)}}{${s.n}} = ${f2(s.mean)}`) + `<div class="small">Con los datos sin agrupar: $\\bar{x} = ${f2(s.raw.mean)}$.</div>` },
      mediana: { def: 'La <strong>mediana</strong> $\\tilde{x}$ es el valor que deja la mitad de los datos por debajo y la otra mitad por encima. Se ubica en la <strong>clase mediana</strong>: la primera con $Fa \\ge n/2$.',
        thmT: 'Interpolación lineal y propiedad de robustez', thm: 'Se supone que los $f_{med}$ datos de la clase mediana se reparten <strong>uniformemente</strong>: antes de ella hay $Fa_{j-1}$ datos y faltan $n/2 - Fa_{j-1}$ para llegar a la mitad; esa fracción de $f_{med}$ se avanza sobre el ancho $c$. Es <strong>robusta</strong>: un dato extremo no la mueve (sí mueve a la media), y la suma $\\sum |x_i - c|$ es mínima en la mediana.',
        ex: s => { const r = s.rows[s.mi]; return fd(T`\tilde{x} = ${fmt(r.L)} + \left( \frac{${fmt(s.half)} - ${r.faPrev}}{${r.fi}} \right) ${fmt(r.w)} = ${f2(s.median)}`); } },
      moda: { def: 'La <strong>moda</strong> $\\hat{x}$ es el valor que más se repite. Con datos agrupados se busca la <strong>clase modal</strong> (la de mayor frecuencia) y se ubica dentro de ella.',
        thmT: 'Método de los excesos (interpolación)', thm: 'La moda está en la clase modal y se acerca a la vecina que tiene más datos: se avanza la fracción $\\Delta_1/(\\Delta_1 + \\Delta_2)$ del ancho, donde $\\Delta_1$ y $\\Delta_2$ son los excesos de la clase modal sobre la anterior y la siguiente. Una distribución puede ser <em>unimodal</em>, <em>bimodal</em> o <em>amodal</em> (si todas las frecuencias empatan).',
        ex: s => { if (!isFinite(s.mode)) return 'No hay moda única con estos datos.'; const r = s.rows[s.oi]; return fd(T`\hat{x} = ${fmt(r.L)} + \left( \frac{${s.d1}}{${s.d1} + ${s.d2}} \right) ${fmt(r.w)} = ${f2(s.mode)}`); } }
    };
    const MX2 = {
      intervalo: { t: 'Intervalo de clase y sus tipos', ic: 'bi-code-square', f: ['interval'], leg: ['interval'],
        def: 'Un <strong>intervalo de clase</strong> es el conjunto de valores entre un límite inferior $L_i$ y uno superior $L_s$; agrupa los datos que caen entre esos extremos. Según incluya o no los extremos es <em>cerrado</em> <span class="mono">[a, b]</span>, <em>semiabierto</em> <span class="mono">[a, b)</span> o <span class="mono">(a, b]</span>, o <em>abierto</em> <span class="mono">(a, b)</span>.',
        thmT: 'Regla de pertenencia (partición de los datos)', thm: 'Para que cada dato quede en <strong>una sola clase</strong> las clases se escriben <span class="mono">[Li, Ls)</span>: incluyen el límite inferior y excluyen el superior, que pertenece a la clase siguiente. La última se cierra <span class="mono">[Li, Ls]</span> cuando el dato mayor coincide con su límite superior. Así las clases son una <em>partición</em>: no se traslapan y entre todas cubren los datos. Cambiar el tipo de intervalo cambia qué datos de la frontera entran.',
        how: ['Elige la clase en la animación.', 'Lee el tipo de intervalo: el corchete <span class="mono">[</span> incluye el extremo; el paréntesis <span class="mono">(</span> no lo incluye.', 'Los datos <strong>ordenados</strong> que quedan dentro son los que cuenta la frecuencia $f_i$.', 'Los datos que coinciden con un extremo excluido pasan a la clase vecina.', 'Con <strong>fronteras reales</strong> ningún dato cae sobre un límite, y el tipo de intervalo deja de importar.'],
        ex: s => { const r = s.rows[VSEL], t = TYPES[(r.j === s.k - 1 && s.closedEnd) ? 'cc' : 'ca']; return `Tu clase ${r.j + 1} es <span class="mono fw-bold">${notation(s.real ? r.lb : r.Li, s.real ? r.ub : r.Ls, t)}</span> y contiene <strong>${r.fi}</strong> datos: <span class="mono">${r.mem.slice().sort((a, b) => a - b).slice(0, 12).join(', ')}${r.mem.length > 12 ? '…' : ''}</span>`; } },
      conteo: { t: 'Datos ordenados y frecuencia', ic: 'bi-sort-numeric-down', f: ['count', 'sumf'], leg: ['count', 'sumf'],
        def: 'Una <strong>distribución de frecuencias</strong> resume un conjunto de datos: ordena los valores, los agrupa en clases y cuenta cuántos hay en cada una. Esa cuenta es la <strong>frecuencia absoluta</strong> $f_i$.',
        thmT: 'Propiedad de partición (conservación del total)', thm: 'Como cada dato pertenece a <strong>exactamente una clase</strong>, la suma de todas las frecuencias es el tamaño de la muestra: $\\sum f_i = n$. De ahí que $\\sum f_r = 1$ y que la acumulada de la última clase sea $Fa_k = n$. Estas igualdades sirven para <em>comprobar</em> que no se perdió ni se repitió ningún dato.',
        how: ['Ordena los datos de menor a mayor.', 'Recorre las clases y cuenta cuántos datos caen en cada una.', 'Suma las frecuencias: debe dar $n$.', 'Divide cada $f_i$ entre $n$ para obtener la frecuencia relativa.', 'Suma corrida de las $f_i$: frecuencia acumulada.'],
        ex: s => fd(T`\sum f_i = ${sumList(s.rows, r => r.fi)} = ${s.n}`) + `<div class="small">Datos ordenados (primeros 15): <span class="mono">${s.sorted.slice(0, 15).join(', ')}${s.n > 15 ? '…' : ''}</span></div>` },
      histo: { t: 'Histograma y polígono', ic: 'bi-bar-chart-line-fill', f: ['histo'], leg: ['histo'],
        def: 'El <strong>histograma</strong> dibuja cada clase como una barra pegada a la siguiente, con altura $f_i$ (o $f_r$). El <strong>polígono de frecuencias</strong> une con segmentos los puntos (marca de clase, frecuencia) y se cierra con una clase vacía a cada lado.',
        thmT: 'Principio del área', thm: 'Con clases del mismo ancho $c$, el área de cada barra es $c \\cdot f_i$: <strong>proporcional a la frecuencia</strong>. El área total es $c \\cdot n$ (o $c$ si se usa $f_r$). Si los anchos fueran distintos, la altura debe ser la densidad $f_i/c_i$ para que el área siga representando la frecuencia. El polígono y el histograma encierran la misma área.',
        how: ['Dibuja el eje horizontal con los límites (o fronteras reales) de las clases.', 'Levanta cada barra hasta su frecuencia.', 'Marca el punto medio de cada barra (marca de clase).', 'Une los puntos y cierra el polígono en el eje, a una clase de distancia a cada lado.'],
        ex: s => fd(T`\text{Área total} = c \cdot n = ${fmt(s.c)} \cdot ${s.n} = ${fmt(s.c * s.n)}`) },
      sesgo: { t: 'Forma y sesgo', ic: 'bi-activity', f: ['pearson'], leg: ['pearson'],
        def: 'La <strong>forma</strong> de una distribución se describe comparando media, mediana y moda. Es <em>simétrica</em> si las tres coinciden y <em>asimétrica</em> (<em>sesgada</em>) si no: sesgo positivo si la cola larga está a la derecha, negativo si está a la izquierda.',
        thmT: 'Relación empírica de Pearson', thm: 'En distribuciones unimodales y <em>moderadamente</em> asimétricas, la mediana queda aproximadamente a un tercio del camino entre la media y la moda: $\\bar{x} - \\hat{x} \\approx 3(\\bar{x} - \\tilde{x})$, o sea $\\hat{x} \\approx 3\\tilde{x} - 2\\bar{x}$. Orden típico: sesgo positivo → $\\bar{x} > \\tilde{x} > \\hat{x}$; sesgo negativo → $\\bar{x} < \\tilde{x} < \\hat{x}$. La media se mueve más hacia la cola porque es sensible a los extremos.',
        how: ['Calcula media, mediana y moda con la tabla.', 'Compáralas: si $\\bar{x} > \\tilde{x}$, la cola larga está a la derecha.', 'Verifica con el histograma (activa las líneas de media, mediana y moda).', 'Si son casi iguales, la distribución es aproximadamente simétrica.'],
        ex: s => `<div class="small">$\\bar{x} = ${f2(s.mean)}$, $\\tilde{x} = ${f2(s.median)}$, $\\hat{x} = ${isFinite(s.mode) ? f2(s.mode) : '—'}$</div>` + (isFinite(s.mode) ? fd(T`3 \cdot ${f2(s.median)} - 2 \cdot ${f2(s.mean)} = ${f2(3 * s.median - 2 * s.mean)} \;\approx\; \hat{x} = ${f2(s.mode)}`) : '') + `<div class="small">${Math.abs(s.mean - s.median) < 0.02 * s.R ? 'Media y mediana casi coinciden: distribución aproximadamente simétrica.' : s.mean > s.median ? 'Media > mediana: sesgo positivo (cola a la derecha).' : 'Media < mediana: sesgo negativo (cola a la izquierda).'}</div>` },
      lgn: { t: 'Población, muestra y ley de los grandes números', ic: 'bi-people-fill', f: ['lgn'], leg: ['lgn'],
        def: 'La <strong>población</strong> es el conjunto de todos los elementos de interés; la <strong>muestra</strong> es una parte de ella. Un <strong>parámetro</strong> (como $μ$) describe a la población; un <strong>estadístico</strong> (como $\\bar{x}$) se calcula con la muestra y sirve para estimarlo.',
        thmT: 'Ley de los grandes números (Bernoulli, 1713)', thm: 'Si la muestra se elige al azar, a medida que su tamaño $n$ crece, el estadístico (por ejemplo la media muestral) <strong>se acerca</strong> al parámetro de la población. Por eso conviene tener muestras grandes y representativas. Si la muestra está sesgada (mal elegida), aumentar $n$ no corrige el error.',
        how: ['Define la población que quieres estudiar.', 'Elige una muestra al azar (todos los elementos con la misma oportunidad).', 'Calcula el estadístico con la muestra.', 'Interprétalo como una estimación del parámetro, con cierto margen de error.'],
        ex: s => `Tu muestra tiene <strong>n = ${s.n}</strong> datos y media $\\bar{x} = ${f2(s.raw.mean)}$: es una <em>estimación</em> de la media $μ$ de la población de la que provienen.` },
      tcl: { t: 'Distribución muestral y teorema central', ic: 'bi-bell-fill', f: ['tcl'], leg: ['tcl'],
        def: 'La <strong>distribución muestral</strong> de un estadístico es la distribución de los valores que toma ese estadístico en <em>todas</em> las muestras posibles del mismo tamaño $n$. Su desviación estándar se llama <strong>error estándar</strong>.',
        thmT: 'Teorema central del límite', thm: 'Si se toman muestras aleatorias de tamaño $n$ de una población con media $μ$ y desviación estándar $σ$ (finita), la distribución de la media muestral $\\bar{x}$ tiene media $μ$ y error estándar $σ/\\sqrt{n}$, y para $n$ suficientemente grande (regla práctica: $n \\ge 30$) es <strong>aproximadamente normal</strong>, <em>sin importar la forma de la población</em>. Mientras mayor $n$, menor el error estándar: las medias se concentran más alrededor de $μ$.',
        how: ['Toma una muestra de tamaño $n$ y calcula su media.', 'Imagina repetir esto muchas veces: las medias forman la distribución muestral.', 'Su centro es $μ$ y su dispersión es $σ/\\sqrt{n}$.', 'Si $n \\ge 30$ puede aproximarse con una curva normal para calcular probabilidades.', 'Cuadruplicar $n$ reduce el error estándar a la mitad.'],
        ex: () => { const q = sdOf(); if (!(q.n > 1)) return exNo; return fd(T`\frac{s}{\sqrt{n}} = \frac{${f2(q.sd)}}{\sqrt{${q.n}}} = ${f2(q.sd / Math.sqrt(q.n))}`) + `<div class="small">Con $n = ${q.n}$ y $s = ${f2(q.sd)}$, el error estándar estimado de $\\bar{x}$ es <strong>${f2(q.sd / Math.sqrt(q.n))}</strong>.</div>`; } }
    };
    for (const [k, v] of Object.entries(MX)) Object.assign(MAN[k], v);
    Object.assign(MAN, MX2);
    MAN.todo = { t: 'Formulario completo', ic: 'bi-journal-richtext', all: true };
    function showManual(key) {
      hideAllPops();
      $('#man-tabs').innerHTML = Object.entries(MAN).map(([k, m]) => `<li class="nav-item"><button class="nav-link ${k === key ? 'active' : ''}" data-man="${k}"><i class="bi ${m.ic} me-1"></i>${m.t}</button></li>`).join('');
      const m = MAN[key], sec = (c, ic, t, inner, cls = '') => `<div class="man-sec ${cls}" style="--c:${c}"><h6><i class="bi ${ic} me-1"></i>${t}</h6>${inner}</div>`;
      if (m.all) {
        $('#man-body').innerHTML = `<h5 class="fw-bold mb-3"><i class="bi ${m.ic} me-1"></i>${m.t}</h5>` + Object.entries(MAN).filter(([, q]) => q.f && q.f.length).map(([, q]) => sec('#0c8599', q.ic, q.t, q.f.map(f => fd(F[f])).join('') + `<div class="small fw-bold text-muted mt-1">Donde:</div>` + q.leg.map(legend).join(''))).join('');
      } else {
        $('#man-body').innerHTML = `<h5 class="fw-bold mb-3"><i class="bi ${m.ic} me-1"></i>${m.t}</h5>`
          + (m.def ? sec('#1c7ed6', 'bi-chat-quote-fill', 'Definición', `<div>${m.def}</div>`) : '')
          + (m.thm ? sec('#e67700', 'bi-patch-check-fill', m.thmT || 'Teorema', `<div>${m.thm}</div>`, 'thm') : '')
          + sec('#0c8599', 'bi-calculator-fill', 'Fórmula' + (m.f.length > 1 ? 's' : ''), m.f.map(f => fd(F[f])).join('') + `<div class="small fw-bold text-muted mt-1">Donde:</div>` + m.leg.map(legend).join(''))
          + sec('#5f3dc4', 'bi-list-ol', 'Cómo se usa', `<ol class="small lh-lg mb-0">${m.how.map(x => `<li>${x}</li>`).join('')}</ol>`)
          + (m.ex ? sec('#2f9e44', 'bi-lightning-charge-fill', 'Ejemplo con tus datos', `<div>${ST ? m.ex(ST) : exNo}</div>`) : '');
      }
      math($('#man-body')); bootstrap.Modal.getOrCreateInstance($('#manualModal')).show();
    }
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-manual]'); if (b) showManual(b.dataset.manual);
      const t = e.target.closest('[data-man]'); if (t) showManual(t.dataset.man);
    });

    /* ---------- Render ---------- */
    let ST = null, chart = null, HL = 'none', hov = -1, REAL = false, RP = [], ANIM = false;
    const lab = r => `${fmt(r.Li)}-${fmt(r.Ls)}`, labF = r => `${fmt(r.lb)}-${fmt(r.ub)}`;
    const sumList = (a, f = x => x) => a.length > 6 ? [...a.slice(0, 3).map(f), '\\cdots', f(a[a.length - 1])].join(' + ') : a.map(f).join(' + ');

    /* Instructivo del tamaño del intervalo */
    function renderSteps(s) {
      const a = '#e03131', b = '#1c7ed6', cc = '#f08c00', d = '#2f9e44', st = s.step, f = fmt;
      const pmax = reg('Dato mayor', [['Se busca el mayor de tus ' + s.n + ' datos', T`X_{sup} = ${f(s.mx)}`, 'res']], a);
      const pmin = reg('Dato menor', [['Se busca el menor de tus ' + s.n + ' datos', T`X_{inf} = ${f(s.mn)}`, 'res']], b);
      const pR = reg('Rango', [['Dato mayor − dato menor', T`R = ${f(s.mx)} - ${f(s.mn)} = ${f(s.R)}`, 'res']], a);
      const pk = reg('Número de intervalos', [['Lo elegiste con el control (o con Sturges)', T`k = ${s.k}`, 'res'], s.manual ? 'Con tamaño fijo, k se obtiene como ⌈R / c⌉.' : 'Puedes cambiarlo con el deslizador o con «Aplicar Sturges».'], b);
      let s3, s4;
      if (st.manual) {
        const cov = Math.abs(s.c * s.k - s.R) < 1e-9;
        const pc = reg('Intervalos necesarios', [['Se redondea hacia arriba', T`k = \lceil \frac{R}{c} \rceil = \lceil \frac{${f(s.R)}}{${f(s.c)}} \rceil = ${s.k}`, 'res']], cc);
        s3 = `Elegiste $c = ${f(s.c)}$ manualmente, así que el número de intervalos sale de $${pp(pc, `\\lceil R / c \\rceil = ${s.k}`)}$.`;
        const pf = reg('Cobertura', [['Multiplica c por k', T`c \cdot k = ${f(s.c)} \cdot ${s.k} = ${f(s.c * s.k)}`], ['Compara con el rango', T`${f(s.c * s.k)} ${cov ? '=' : '\\ge'} ${f(s.R)}`, 'res']], d);
        s4 = `$${pp(pf, `c \\cdot k = ${f(s.c)} \\cdot ${s.k} = ${f(s.c * s.k)}`)}$ ${cov ? '= R' : '≥ R'}. Los intervalos llegan hasta <strong>${f(s.mn + s.c * s.k)}</strong>.`;
      } else {
        const pc = reg('Comprobación', [['Tamaño sin redondear, a la precisión de tus datos', T`c = ${f(st.trunc)}`], ['Multiplica por k', T`${f(st.trunc)} \cdot ${s.k} = ${f(st.prod)}`], ['Compara con el rango', T`${f(st.prod)} ${st.pure ? '=' : '\\neq'} ${f(s.R)}`, 'res'], st.pure ? 'Son iguales: fracción pura.' : 'Son distintos: fracción impura → se redondea el decimal.'], cc);
        s3 = `$${pp(pc, `${f(st.trunc)} \\times ${s.k} = ${f(st.prod)}`)}$ y el rango es $${f(s.R)}$ → ${st.pure ? `<span class="verdict pure">son iguales: fracción PURA</span>` : `<span class="verdict impure">son distintos: fracción IMPURA</span>`}`;
        const pr = reg('Redondeo hacia arriba', [['Tamaño exacto', T`R / k = ${f(st.raw, 6)}`], ['Se sube a la precisión de los datos', T`${f(st.raw, 6)} \rightarrow ${f(s.c)}`, 'res'], ['Ahora cubre todos los datos', T`c \cdot k = ${f(s.c * s.k)} \ge ${f(s.R)}`]], d);
        s4 = st.pure ? `Se usa el tamaño tal cual: $c = ${f(s.c)}$.` : `Redondeo hacia arriba: $${pp(pr, `${f(st.raw)} \\rightarrow ${f(s.c)}`)}$. Ahora $c \\cdot k = ${f(s.c * s.k)} \\ge R$ y los intervalos cubren hasta <strong>${f(s.mn + s.c * s.k)}</strong>.`;
      }
      $('#steps').innerHTML = [
        [a, 'Hallar el rango', `$R = ${pp(pmax, f(s.mx))} - ${pp(pmin, f(s.mn))} = ${pp(pR, f(s.R))}$`],
        [b, 'Dividir entre $k$', st.manual ? `Tamaño fijado por ti.` : `$c = \\frac{${pp(pR, f(s.R))}}{${pp(pk, s.k)}} = ${f(st.raw, 6)}$`],
        [cc, 'Comprobar multiplicando', s3],
        [d, st.manual || st.pure ? 'Tamaño final' : 'Redondear el decimal', s4]
      ].map(([c, t, body], i) => `<div class="col-md-6 col-xl-3"><div class="istep" style="--c:${c};animation-delay:${i * 90}ms"><h6><span class="badge-n">${i + 1}</span>${t}</h6><div class="small">${body}</div></div></div>`).join('');
    }

    /* Popovers de cada celda de la tabla (una sola vez por actualización) */
    function buildRowPops(s) {
      const f = fmt, h = f(s.u / 2), R = s.real;
      RP = s.rows.map(r => {
        const j = r.j, last = j === s.k - 1 && s.closedEnd, t = `Clase ${j + 1}`;
        const ivl = [[j ? 'Límite inferior' : 'Límite inferior = dato menor', j ? T`L_i = X_{inf} + ${j} \cdot c = ${f(s.mn)} + ${j} \cdot ${f(s.c)} = ${f(r.Li)}` : T`L_i = X_{inf} = ${f(s.mn)}`],
          ['Límite superior (= inferior de la siguiente)', T`L_s = L_i + c = ${f(r.Li)} + ${f(s.c)} = ${f(r.Ls)}`, R ? '' : 'res']];
        if (R) ivl.push(['Frontera real inferior', T`F_{inf} = L_i - \frac{u}{2} = ${f(r.Li)} - ${h} = ${f(r.lb)}`],
          ['Frontera real superior' + (last ? ' (último intervalo cerrado: incluye el dato máximo)' : ''), last ? T`F_{sup} = L_s + \frac{u}{2} = ${f(r.Ls)} + ${h} = ${f(r.ub)}` : T`F_{sup} = L_s - \frac{u}{2} = ${f(r.Ls)} - ${h} = ${f(r.ub)}`],
          ['Ancho real de la clase', T`F_{sup} - F_{inf} = ${f(r.ub)} - ${f(r.lb)} = ${f(r.w)}`, 'res']);
        const cond = R ? `${f(r.lb)} ≤ dato ${last ? '≤' : '<'} ${f(r.ub)}` : `${f(r.Li)} ≤ dato ${last ? '≤' : '<'} ${f(r.Ls)}`;
        const mid = R ? [['Punto medio de las fronteras', T`x_i = \frac{F_{inf} + F_{sup}}{2} = \frac{${f(r.lb)} + ${f(r.ub)}}{2} = \frac{${f(r.lb + r.ub)}}{2} = ${f(r.x)}`, 'res'], 'Sin fronteras valdría ' + f(r.xi) + '.']
          : [['Punto medio del intervalo', T`x_i = \frac{L_i + L_s}{2} = \frac{${f(r.Li)} + ${f(r.Ls)}}{2} = \frac{${f(r.Li + r.Ls)}}{2} = ${f(r.xi)}`, 'res']];
        return {
          ivl: reg(`${t}: intervalo`, ivl, '#fcc419'),
          fi: reg(`${t}: frecuencia`, [['Datos que cumplen ' + cond, `<div class="mem">${r.mem.map(v => `<span>${f(v)}</span>`).join('') || '(ninguno)'}</div>`, 'html'], ['Se cuentan', T`f_i = ${r.fi}`, 'res'], R ? 'Las fronteras no cambian cuántos datos caen en cada clase.' : ''].filter(Boolean), CL.fi),
          xi: reg(`${t}: marca de clase`, mid, CL.xi),
          xifi: reg(`${t}: xi · fi`, [['Marca de clase por frecuencia', T`x_i \cdot f_i = ${f(r.x)} \cdot ${r.fi} = ${f(r.xifi)}`, 'res'], R ? 'Sin fronteras: ' + f(r.xi) + ' · ' + r.fi + ' = ' + f(r.xifi0) : ''].filter(Boolean), CL.xi),
          fr: reg(`${t}: frecuencia relativa`, [['Frecuencia entre el total', T`f_r = \frac{f_i}{n} = \frac{${r.fi}}{${s.n}} = ${f(r.fr, DEC)}`], ['Como porcentaje', T`${f(r.fr, DEC)} \cdot 100 = ${f(r.fr * 100, 2)}\,\%`, 'res']], CL.fi),
          frPct: reg(`${t}: frecuencia relativa %`, [['Frecuencia relativa por 100', T`f_r\% = f_r \cdot 100 = ${f(r.fr, DEC)} \cdot 100 = ${f(r.frPct, 2)}\,\%`, 'res']], CL.fi),
          fa: reg(`${t}: frecuencia acumulada`, [['Acumulada anterior + frecuencia de la clase', j ? T`Fa = ${r.faPrev} + ${r.fi} = ${r.Fa}` : T`Fa = f_1 = ${r.Fa}`, 'res']], CL.fa),
          Fr: reg(`${t}: frecuencia relativa acumulada`, [['Acumulada entre n', T`Fr_j = \frac{Fa_j}{n} = \frac{${r.Fa}}{${s.n}} = ${f(r.Fr, DEC)}`, 'res'], ['También es la suma de las fr hasta esta clase', T`Fr_j = \sum_{i \le j} f_{r_i} = ${sumList(s.rows.slice(0, j + 1), q => f(q.fr, DEC))} = ${f(r.Fr, DEC)}`]], CL.fa),
          FrPct: reg(`${t}: frecuencia relativa acumulada %`, [['Relativa acumulada por 100', T`Fr\% = Fr_j \cdot 100 = ${f(r.Fr, DEC)} \cdot 100 = ${f(r.FrPct, 2)}\,\%`, 'res']], CL.fa)
        };
      });
      const rs = s.rows, all = f => sumList(rs, f);
      RP.tot = {
        fi: reg('Suma de frecuencias', [['Todas las clases', T`\sum f_i = ${all(r => r.fi)} = ${s.n}`, 'res'], 'Debe ser igual al tamaño de la muestra n.'], CL.fi),
        xf: reg('Suma de xi · fi', [['Se suman todos los productos', T`\sum x_i f_i = ${all(r => f(r.xifi))} = ${f(s.sxf)}`, 'res'], s.real ? 'Sin fronteras: ' + f(s.sxf0) + '.' : 'Este total es el numerador de la media.'], CL.mean),
        fr: reg('Suma de frecuencias relativas', [['Todas deben sumar 1', T`\sum f_r = ${all(r => f(r.fr, DEC))} = ${f(rs.reduce((a, r) => a + r.fr, 0), 4)}`, 'res']], CL.fi),
        frPct: reg('Suma de frecuencias relativas %', [['Todas deben sumar 100 %', T`\sum f_r\% = ${all(r => f(r.frPct, 2))} = ${f(rs.reduce((a, r) => a + r.frPct, 0), 2)}\,\%`, 'res']], CL.fi),
        Fr: reg('Relativa acumulada final', [['Última clase: Fa = n', T`Fr_k = \frac{Fa_k}{n} = \frac{${s.n}}{${s.n}} = 1`, 'res']], CL.fa),
        FrPct: reg('Relativa acumulada final %', [['Última clase', T`Fr\%_k = Fr_k \cdot 100 = 1 \cdot 100 = 100\,\%`, 'res']], CL.fa)
      };
    }
    const HP = (key, title, lines, c) => reg(title, lines, c);
    function renderTable(s) {
      const R = s.real, f = fmt;
      const hp = {
        int: reg(R ? 'Fronteras reales' : 'Intervalos', [['Límite inferior de cada clase', T`L_i = X_{inf} + (j-1) \cdot c`], ['Límite superior = inferior + c', T`L_s = L_i + c`], ...(R ? [['Fronteras reales', T`F_{inf} = L_i - \frac{u}{2}`, 'res'], ['', T`F_{sup} = L_s - \frac{u}{2}`, 'res'], `Aquí u = ${f(s.u)}. El último intervalo, si es cerrado, usa L_s + u/2.`] : ['Ejemplo de escritura', T`55\text{-}60,\; 60\text{-}65,\; \ldots`])], '#fcc419'),
        fi: reg('Frecuencia fi', [['Cuántos datos caen en cada clase', T`f_i = \#\{\text{datos en } [L_i, L_s)\}`]], CL.fi),
        xi: reg(R ? 'Marca de clase real' : 'Marca de clase', [['Punto medio', R ? T`x_i = \frac{F_{inf} + F_{sup}}{2}` : T`x_i = \frac{L_i + L_s}{2}`, 'res']], CL.xi),
        xifi: reg('Producto xi · fi', [['Marca de clase por frecuencia', T`x_i \cdot f_i`], ['Su suma es el numerador de la media', T`\sum_{i=1}^{k} x_i f_i`, 'res']], CL.xi),
        fr: reg('Frecuencia relativa', [['Proporción de datos', T`f_r = \frac{f_i}{n}`, 'res']], CL.fi),
        frPct: reg('Frecuencia relativa %', [['Porcentaje de datos', T`f_r\% = f_r \cdot 100`, 'res'], 'La suma de la columna es 100 %.'], CL.fi),
        fa: reg('Frecuencia acumulada', [['Suma corrida de las frecuencias', T`Fa_j = Fa_{j-1} + f_j`, 'res'], 'La mediana se busca aquí: primera clase con Fa ≥ n/2.'], CL.fa),
        Fr: reg('Frecuencia relativa acumulada', [['Acumulada entre n', T`Fr_j = \frac{Fa_j}{n}`, 'res'], ['También es la suma de las fr hasta esa clase', T`Fr_j = \sum_{i \le j} f_{r_i}`], 'La ojiva se dibuja con esta columna.'], CL.fa),
        FrPct: reg('Frecuencia relativa acumulada %', [['Acumulada en porcentaje', T`Fr\% = Fr_j \cdot 100`, 'res'], 'En la última clase vale 100 %.'], CL.fa)
      };
      const th = (k, html, cls = '') => `<th class="pp ${cls}" data-pop="${hp[k]}" tabindex="0" role="button">${html} <i class="bi bi-question-circle"></i></th>`;
      $('#tbl thead').innerHTML = `<tr><th>Clase</th>${th('int', R ? 'Fronteras reales<small>Li − u/2 , Ls − u/2</small>' : 'Intervalos<small>Li – Ls</small>')}${th('fi', 'Frecuencia<small>f<sub>i</sub></small>')}${th('xi', (R ? 'Marca real' : 'Marca de clase') + '<small>x<sub>i</sub></small>')}${th('xifi', 'x<sub>i</sub> · f<sub>i</sub>')}${th('fr', 'Frec. relativa<small>f<sub>r</sub></small>')}${th('frPct', 'Frec. relativa %<small>f<sub>r</sub>%</small>')}${th('fa', 'Acumulada<small>Fa</small>')}${th('Fr', 'Rel. acumulada<small>Fr</small>')}${th('FrPct', 'Rel. acum. %<small>Fr%</small>')}</tr>`;
      const cls = r => [r.j <= s.mi ? (r.j < s.mi ? 'r-before' : 'r-med') : '', s.modals[0] === r.j ? 'r-mode' : '', (r.j === s.oi - 1 || r.j === s.oi + 1) ? 'r-near' : ''].join(' ');
      const td = (id, inner, c = '') => `<td class="pp ${c}" data-pop="${id}" tabindex="0" role="button">${inner}</td>`, old = v => R ? `<span class="old">${v}</span>` : '';
      $('#tbl tbody').innerHTML = s.rows.map((r, j) => `<tr data-j="${j}" class="${cls(r)}"><td class="cl-n" data-sel="${j}" title="Ver esta clase animada" style="cursor:pointer">${j + 1}</td>
        ${td(RP[j].ivl, `<span class="mono">${R ? labF(r) : lab(r)}</span>${old(lab(r))}`, R ? 'chg' : '')}
        ${td(RP[j].fi, r.fi, 'c-use')}
        ${td(RP[j].xi, `${f(r.x)}${old(f(r.xi))}`, 'c-use' + (R ? ' chg' : ''))}
        ${td(RP[j].xifi, `${f(r.xifi)}${old(f(r.xifi0))}`, 'c-use' + (R ? ' chg' : ''))}
        ${td(RP[j].fr, f(r.fr))}
        ${td(RP[j].frPct, f(r.frPct, 2) + ' %')}
        ${td(RP[j].fa, r.Fa, 'c-fa')}
        ${td(RP[j].Fr, f(r.Fr))}
        ${td(RP[j].FrPct, f(r.FrPct, 2) + ' %')}</tr>`).join('');
      $('#tbl tfoot').innerHTML = `<tr><td colspan="2">Total</td>${td(RP.tot.fi, s.n)}<td>—</td>${td(RP.tot.xf, `${f(s.sxf)}${old(f(s.sxf0))}`, R ? 'chg' : '')}${td(RP.tot.fr, f(s.rows.reduce((a, r) => a + r.fr, 0), 4))}${td(RP.tot.frPct, f(s.rows.reduce((a, r) => a + r.frPct, 0), 2) + ' %')}<td>${s.n}</td>${td(RP.tot.Fr, f(s.rows[s.k - 1].Fr, DEC))}${td(RP.tot.FrPct, f(s.rows[s.k - 1].FrPct, 2) + ' %')}</tr>`;
      $$('#tbl tbody tr').forEach(tr => { tr.onmouseenter = () => setHover(+tr.dataset.j); tr.onmouseleave = () => setHover(-1); });
      const t = $('#tbl'); t.classList.remove('anim'); if (ANIM) { void t.offsetWidth; t.classList.add('anim'); } ANIM = false;
    }

    /* Aviso de fronteras reales (explicación + qué cambia, sin tablas extra) */
    function renderReal(s) {
      const box = $('#real-info'); $('#real-switch').classList.toggle('on', s.real);
      if (!s.real) { box.classList.add('d-none'); box.innerHTML = ''; return; }
      box.classList.remove('d-none'); const f = fmt, r0 = s.rows[0];
      const yes = ['Intervalos', 'Marca de clase xi', 'xi · fi', 'Media', 'Li de la mediana', 'Li de la moda'], no = ['Frecuencia fi', 'Frec. relativa fr', 'Frec. relativa % fr%', 'Acumulada Fa', 'Rel. acumulada Fr', 'Rel. acum. % Fr%', 'Tamaño c', 'Δ₁ y Δ₂'];
      box.innerHTML = `<div class="real-banner"><div class="d-flex flex-wrap align-items-center gap-2 mb-2"><h5 class="fw-bold mb-0 me-auto"><i class="bi bi-rulers text-warning me-1"></i>Fronteras reales activas: la tabla se ajustó en su lugar</h5><button class="btn btn-sm btn-outline-dark rounded-pill" data-manual="front"><i class="bi bi-journal-text me-1"></i>Manual</button><button class="btn btn-sm btn-dark rounded-pill" id="b-unreal"><i class="bi bi-arrow-counterclockwise me-1"></i>Volver a los intervalos originales</button></div>
        ${s.fine ? '<div class="tip-box s-res small mb-2"><i class="bi bi-exclamation-triangle-fill text-danger me-1"></i>Algunos datos tienen más decimales que la precisión elegida. Ajusta «Decimales de tus datos» para que las fronteras sean correctas.</div>' : ''}
        <div class="row g-3"><div class="col-lg-7"><p class="small mb-2"><strong>¿Qué son?</strong> Los datos se miden con una precisión limitada (aquí la unidad es <strong>$u = ${f(s.u)}$</strong>). En la clase <span class="mono">${lab(r0)}</span> el dato más grande posible es <strong>${f(r0.Ls - s.u)}</strong>; el ${f(r0.Ls)} pertenece a la siguiente, así que queda un «hueco» de una unidad. La <strong>frontera real</strong> es el punto medio de ese hueco: las clases se tocan sin vacíos ni traslapes.${s.closedEnd ? ` El máximo (${f(s.mx)}) coincide con el último límite: ese intervalo es <strong>cerrado</strong> y su frontera superior es $L_s + u/2$.` : ''}</p>
          <div class="small fw-bold text-muted">¿Qué se recalcula?</div><div>${yes.map(t => `<span class="imp yes"><i class="bi bi-arrow-repeat"></i>${t}</span>`).join('')}</div><div class="small fw-bold text-muted mt-1">¿Qué se queda igual?</div><div>${no.map(t => `<span class="imp no"><i class="bi bi-lock-fill"></i>${t}</span>`).join('')}</div></div>
          <div class="col-lg-5"><div class="formula-card"><div class="small fw-bold text-muted">Fórmula</div>${fd(F.front)}</div></div></div></div>`;
    }

    /* Media, mediana y moda */
    const MAN_KEY = { mean: 'media', med: 'mediana', mode: 'moda' };
    function measure(id, color, icon, title, key, bodyHtml, resTex, hl, cmp) {
      $(id).innerHTML = `<div class="measure-head" style="background:${color}"><i class="bi ${icon} fs-4"></i><h5 class="fw-bold mb-0 me-auto">${title}</h5>
        <button class="btn btn-sm btn-light rounded-pill" data-hl-go="${hl}"><i class="bi bi-highlighter me-1"></i>Resaltar en tabla</button>
        <button class="btn btn-sm btn-outline-light rounded-pill" data-manual="${MAN_KEY[key]}"><i class="bi bi-journal-text me-1"></i>Manual</button></div>
        <div class="p-3"><div class="row g-3"><div class="col-lg-5"><div class="small fw-bold text-muted">Fórmula</div>${fd(F[key])}<div class="small fw-bold text-muted mt-2">Dónde</div>${legend(key)}${ST.real ? '<div class="usebox" style="--c:#f08c00"><i class="bi bi-rulers me-1"></i>Con <strong>fronteras reales</strong>, $L_i$ es la <strong>frontera inferior real</strong>, $c$ el ancho real de esa clase y $x_i$ el punto medio de las fronteras.</div>' : ''}</div>
        <div class="col-lg-7">${bodyHtml}<div class="calc-screen mt-2" style="--c:${color}">${fi(resTex)}</div>
        <div class="cmp-chips">${cmp.map(([t, v, on]) => `<span class="cmp-chip ${on ? 'on' : ''}">${t}: <b>${v}</b></span>`).join('')}</div></div></div></div>`;
    }
    const use = (c, h) => `<div class="usebox" style="--c:${c}">${h}</div>`;
    const chip = (c, s) => `<span class="vchip" style="--c:${c}">${s}</span>`;

    function renderMeasures(s) {
      const f = fmt, lbl = s.real ? labF : lab, { s0, s1 } = s.cmp, mo = m => isNaN(m) ? '—' : f(m), h = f(s.u / 2);
      const cmpOf = (k, fn) => [['Sin fronteras', fn(s0[k]), !s.real], ['Con fronteras', fn(s1[k]), s.real], ['Datos sin agrupar', k === 'mode' ? (s.raw.modes.length ? s.raw.modes.join(', ') : 'sin moda') : f(s.raw[k === 'mean' ? 'mean' : 'median']), false]];
      const rLi = r => s.real ? [['Frontera real inferior', T`F_{inf} = L_i - \frac{u}{2} = ${f(r.Li)} - ${h} = ${f(r.lb)}`, 'res'], 'Sin fronteras sería ' + f(r.Li) + '.'] : [['Límite inferior de la clase', T`L_i = ${f(r.Li)}`, 'res']];
      const rW = r => s.real ? [['Ancho real de la clase', T`F_{sup} - F_{inf} = ${f(r.ub)} - ${f(r.lb)} = ${f(r.w)}`, 'res']] : [['Tamaño del intervalo', T`c = L_s - L_i = ${f(r.Ls)} - ${f(r.Li)} = ${f(r.w)}`, 'res']];
      const nId = reg('Tamaño de la muestra', [['Suma de todas las frecuencias', T`n = \sum f_i = ${s.n}`, 'res']], CL.n);
      // MEDIA
      const sId = reg('Numerador: suma de productos', [['Suma de todos los xi · fi', T`\sum x_i f_i = ${sumList(s.rows, r => f(r.xifi))} = ${f(s.sxf)}`, 'res'], s.real ? 'Con las marcas reales xi.' : ''].filter(Boolean), CL.mean);
      const mId = reg('Resultado de la media', [['Suma entre n', T`\bar{x} = \frac{${f(s.sxf)}}{${s.n}} = ${f(s.mean, DEC)}`, 'res'], ['Referencia: datos sin agrupar', T`\bar{x} = ${f(s.raw.mean, DEC)}`], ['Diferencia', T`|${f(s.mean, DEC)} - ${f(s.raw.mean, DEC)}| = ${f(Math.abs(s.mean - s.raw.mean), DEC)}`]], CL.mean);
      const terms = s.rows.map((r, j) => pp(RP[j].xifi, T`(${K(CL.xi, f(r.x))})(${K(CL.fi, r.fi)})`));
      const tx = terms.length > 6 ? [...terms.slice(0, 3), '\\cdots', terms[terms.length - 1]] : terms;
      measure('#m-mean', CL.mean, 'bi-graph-up', 'Media', 'mean',
        use(CL.xi, `<strong>De la tabla usamos:</strong> ${chip(CL.xi, s.real ? 'marca de clase real $x_i$' : 'marca de clase $x_i$')}, ${chip(CL.fi, 'frecuencia $f_i$')} de <em>todas</em> las clases, y ${chip(CL.n, '$n = ' + s.n + '$')}.`) +
        `<div class="small fw-bold text-muted">Sustitución <span class="fw-normal">(toca cada paréntesis, la suma o n)</span></div>${fd(T`\bar{x} = \frac{${tx.join(' + ')}}{${pp(nId, K(CL.n, s.n))}} = \frac{${pp(sId, f(s.sxf))}}{${pp(nId, s.n)}}`)}`,
        T`\bar{x} = ${pp(mId, f(s.mean))}`, 'mean', cmpOf('mean', f));
      // MEDIANA
      const r = s.rows[s.mi], faList = s.rows.map(q => `<div class="${q.j === s.mi ? 'fw-bold text-danger' : ''}">Clase ${q.j + 1}: Fa = ${q.Fa}${q.j === s.mi ? ' ← primera ≥ ' + f(s.half) : ''}</div>`).join('');
      const pPos = reg('Posición de la mediana', [['Mitad de los datos', T`\frac{n}{2} = \frac{${s.n}}{2} = ${f(s.half)}`], ['Se busca la primera Fa ≥ ' + f(s.half), `<div style="max-height:150px;overflow:auto">${faList}</div>`, 'html'], ['Clase mediana', T`\text{clase } ${r.j + 1}\;(\text{${lbl(r)}})`, 'res']], CL.fmed);
      const pFa = reg('Fa_{j-1}: acumulada anterior', [['Frecuencias de las clases anteriores', r.j ? T`Fa_{j-1} = ${sumList(s.rows.slice(0, r.j), q => q.fi)} = ${r.faPrev}` : T`Fa_{j-1} = 0`, 'res'], r.j ? '' : 'La clase mediana es la primera: no hay clases anteriores.'].filter(Boolean), CL.fa);
      const pFm = reg('Frecuencia de la clase mediana', [['Se lee en la tabla', T`f_{med} = f_{${r.j + 1}} = ${r.fi}`, 'res']], CL.fmed);
      const pLi = reg('Li de la clase mediana', rLi(r), CL.Li), pC = reg('Tamaño de la clase', rW(r), CL.c);
      const q = (s.half - r.faPrev) / r.fi;
      const pRes = reg('Resultado de la mediana', [['Numerador', T`\frac{n}{2} - Fa_{j-1} = ${f(s.half)} - ${r.faPrev} = ${f(s.half - r.faPrev)}`], ['Se divide entre f_med', T`\frac{${f(s.half - r.faPrev)}}{${r.fi}} = ${f(q, DEC)}`], ['Se multiplica por c', T`${f(q, DEC)} \cdot ${f(r.w)} = ${f(q * r.w, DEC)}`], ['Se suma Li', T`\tilde{x} = ${f(r.L)} + ${f(q * r.w, DEC)} = ${f(s.median, DEC)}`, 'res'], ['Referencia: datos sin agrupar', T`\tilde{x} = ${f(s.raw.median, DEC)}`]], CL.med);
      measure('#m-med', CL.med, 'bi-distribute-vertical', 'Mediana', 'med',
        use(CL.fmed, `<strong>1) Posición:</strong> $n/2 = ${s.n}/2 = ${f(s.half)}$. La primera frecuencia acumulada ≥ ${f(s.half)} es <strong>Fa = ${r.Fa}</strong>, en la <strong>clase ${r.j + 1}</strong> (${lbl(r)}).`) +
        use(CL.Li, `<strong>2) De esa clase tomamos:</strong> ${chip(CL.Li, '$L_i = ' + f(r.L) + '$')} ${chip(CL.fmed, '$f_{med} = ' + r.fi + '$')} y de la anterior ${chip(CL.fa, '$Fa_{j-1} = ' + r.faPrev + '$')} ${chip(CL.c, '$c = ' + f(r.w) + '$')}`) +
        `<div class="small fw-bold text-muted">Sustitución <span class="fw-normal">(toca los números)</span></div>${fd(T`\tilde{x} = ${pp(pLi, K(CL.Li, f(r.L)))} + \left( \frac{\frac{${pp(nId, K(CL.n, s.n))}}{2} - ${pp(pFa, K(CL.fa, r.faPrev))}}{${pp(pFm, K(CL.fmed, r.fi))}} \right) ${pp(pC, K(CL.c, f(r.w)))}`)}
        ${fd(T`= ${f(r.L)} + \left( \frac{${pp(pPos, f(s.half - r.faPrev))}}{${r.fi}} \right) ${f(r.w)} = ${f(r.L)} + ${f(q, DEC)} \cdot ${f(r.w)}`)}`,
        T`\tilde{x} = ${pp(pRes, f(s.median))}`, 'med', cmpOf('median', f));
      // MODA
      const o = s.rows[s.oi];
      const pCls = reg('Clase modal', [['La clase con mayor frecuencia', `<div style="max-height:150px;overflow:auto">${s.rows.map(q2 => `<div class="${s.modals.includes(q2.j) ? 'fw-bold text-danger' : ''}">Clase ${q2.j + 1}: f = ${q2.fi}${q2.j === s.oi ? ' ← mayor' : ''}</div>`).join('')}</div>`, 'html'], ['Clase modal', T`\text{clase } ${o.j + 1}\;(\text{${lbl(o)}}),\; f_{mod} = ${o.fi}`, 'res']], CL.mode);
      const pD1 = reg('Δ₁', [['Frecuencia modal − anterior', T`\Delta_1 = ${o.fi} - ${s.fprev} = ${s.d1}`, 'res'], o.j ? '' : 'No hay clase anterior: se toma 0.'].filter(Boolean), CL.d1);
      const pD2 = reg('Δ₂', [['Frecuencia modal − posterior', T`\Delta_2 = ${o.fi} - ${s.fnext} = ${s.d2}`, 'res'], o.j < s.k - 1 ? '' : 'No hay clase posterior: se toma 0.'].filter(Boolean), CL.d2);
      const pLi2 = reg('Li de la clase modal', rLi(o), CL.Li), pC2 = reg('Tamaño de la clase', rW(o), CL.c);
      const pRes2 = isNaN(s.mode) ? reg('Moda indeterminada', ['Δ₁ + Δ₂ = 0: no se puede dividir.'], CL.mode) : reg('Resultado de la moda', [['Cociente de excesos', T`\frac{\Delta_1}{\Delta_1 + \Delta_2} = \frac{${s.d1}}{${s.d1 + s.d2}} = ${f(s.d1 / (s.d1 + s.d2), DEC)}`], ['Se multiplica por c', T`${f(s.d1 / (s.d1 + s.d2), DEC)} \cdot ${f(o.w)} = ${f(s.d1 / (s.d1 + s.d2) * o.w, DEC)}`], ['Se suma Li', T`\hat{x} = ${f(o.L)} + ${f(s.d1 / (s.d1 + s.d2) * o.w, DEC)} = ${f(s.mode, DEC)}`, 'res'], ['Referencia: datos sin agrupar', s.raw.modes.length ? T`\text{moda} = ${s.raw.modes.join(', ')}` : '<em>Sin moda</em> (ningún dato se repite)']], CL.mode);
      measure('#m-mode', CL.mode, 'bi-bar-chart-fill', 'Moda', 'mode',
        use(CL.mode, `<strong>1) Clase modal:</strong> la de mayor frecuencia, <strong>${o.fi}</strong>, es la <strong>clase ${o.j + 1}</strong> (${lbl(o)}).${s.modals.length > 1 ? ` <span class="text-danger">Hay ${s.modals.length} clases empatadas (multimodal); se usa la primera.</span>` : ''}`) +
        use(CL.d1, `<strong>2) Excesos:</strong> ${chip(CL.d1, '$\\Delta_1 = ' + o.fi + ' - ' + s.fprev + ' = ' + s.d1 + '$')} ${chip(CL.d2, '$\\Delta_2 = ' + o.fi + ' - ' + s.fnext + ' = ' + s.d2 + '$')} ${chip(CL.Li, '$L_i = ' + f(o.L) + '$')} ${chip(CL.c, '$c = ' + f(o.w) + '$')}<br><span class="text-muted">Anterior: ${o.j ? 'f = ' + s.fprev : 'no existe → 0'} · Posterior: ${o.j < s.k - 1 ? 'f = ' + s.fnext : 'no existe → 0'}</span>`) +
        `<div class="small fw-bold text-muted">Sustitución <span class="fw-normal">(toca los números)</span></div>${fd(T`\hat{x} = ${pp(pLi2, K(CL.Li, f(o.L)))} + \left( \frac{${pp(pD1, K(CL.d1, s.d1))}}{${pp(pD1, K(CL.d1, s.d1))} + ${pp(pD2, K(CL.d2, s.d2))}} \right) ${pp(pC2, K(CL.c, f(o.w)))}`)}
        ${fd(T`= ${f(o.L)} + \left( \frac{${s.d1}}{${s.d1 + s.d2}} \right) ${f(o.w)}`)}`,
        isNaN(s.mode) ? T`\hat{x} = ${pp(pRes2, '\\text{indeterminada}')}` : T`\hat{x} = ${pp(pRes2, f(s.mode))}`, 'mode', cmpOf('mode', mo));
    }

    const HL_TXT = {
      none: '', mean: 'Azul: marca de clase y frecuencia de todas las clases.',
      med: 'Naranja fuerte: clase mediana · naranja suave: clases anteriores (suman Fa_{j-1}).',
      mode: 'Violeta: clase modal · turquesa: clases contiguas (para Δ₁ y Δ₂).'
    };
    function setHL(m) {
      HL = m; $$('#hl-group .hl-btn').forEach(b => b.classList.toggle('active', b.dataset.hl === m));
      $('#tbl-wrap').dataset.hl = m; $('#hl-legend').textContent = HL_TXT[m];
    }
    $('#hl-group').addEventListener('click', e => { const b = e.target.closest('[data-hl]'); if (b) setHL(b.dataset.hl); });
    document.addEventListener('click', e => { const b = e.target.closest('[data-hl-go]'); if (b) { setHL(b.dataset.hlGo); $('#s3').scrollIntoView({ behavior: 'smooth' }); } });

    /* ---------- Gráfica ---------- */
    const posOf = v => { const rs = ST.rows; let j = rs.findIndex(r => v < r.L + r.w - 1e-9); if (j < 0) j = rs.length - 1; return j + 1 + (v - rs[j].L) / rs[j].w; };
    const vlines = { id: 'vlines', afterDatasetsDraw(ch) {
      /* ch.$lineas: las líneas dibujadas, para la vista 3D (js/3d/c3d-est1-t03.js, G33) */
      ch.$lineas = []; if (!ST) return; const _t = $('#g-type').value; if (_t === 'Fa' || _t === 'Fr') return;
      const { ctx, chartArea: a } = ch, N = ch.data.labels.length, w = (a.right - a.left) / N;
      [['g-mean', ST.mean, CL.mean, 'Media'], ['g-med', ST.median, CL.med, 'Mediana'], ['g-mode', ST.mode, CL.mode, 'Moda']].forEach(([id, v, col, lb], i) => {
        if (!$('#' + id).checked || !isFinite(v)) return;
        const x = a.left + posOf(v) * w; ch.$lineas.push({ lb, v, col, pos: posOf(v) });
        ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.setLineDash([7, 5]); ctx.beginPath(); ctx.moveTo(x, a.top); ctx.lineTo(x, a.bottom); ctx.stroke();
        ctx.setLineDash([]); ctx.fillStyle = col; ctx.font = 'bold 12px Segoe UI, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(`${lb} ${fmt(v, 2)}`, x, a.top + 14 + i * 15); ctx.restore();
      });
    } };
    function setHover(j) {
      hov = j; $$('#tbl tbody tr').forEach(tr => tr.classList.toggle('row-hover', +tr.dataset.j === j));
      if (chart) chart.update('none');
    }
    function drawChart() {
      if (!ST) return; if (chart) chart.destroy();
      const s = ST, type = $('#g-type').value, acc = type === 'Fa' || type === 'Fr';
      const oj = $('#g-ojiva'); oj.disabled = !acc; oj.parentElement.classList.toggle('opacity-50', !acc);
      const f0 = s.rows[0], fl = s.rows[s.k - 1];
      const val = r => type === 'fi' ? r.fi : type === 'fr' ? r.fr : type === 'Fa' ? r.Fa : r.Fr;
      const yTitle = { fi: 'Frecuencia (fi)', fr: 'Frecuencia relativa', Fa: 'Frecuencia acumulada (Fa)', Fr: 'Frecuencia relativa acumulada (Fr)' }[type];
      let labels, ds = [];
      if (!acc) {
        labels = [`${fmt(f0.L - s.c)}-${fmt(f0.L)}`, ...s.rows.map(r => `${fmt(r.L)}-${fmt(r.L + r.w)}`), `${fmt(fl.L + fl.w)}-${fmt(fl.L + fl.w + fl.w)}`];
        if ($('#g-hist').checked) ds.push({ type: 'bar', label: 'Histograma', data: [null, ...s.rows.map(val), null], barPercentage: 1, categoryPercentage: 1, borderColor: '#1864ab', borderWidth: 1.5,
          backgroundColor: c => c.dataIndex === hov + 1 ? 'rgba(255,212,59,.85)' : 'rgba(28,126,214,.55)', order: 2 });
        if ($('#g-poly').checked) ds.push({ type: 'line', label: 'Polígono', data: [0, ...s.rows.map(val), 0], borderColor: '#e03131', backgroundColor: '#e03131', borderWidth: 3, tension: 0, pointRadius: 5, pointHoverRadius: 8, order: 1 });
      } else {
        labels = [fmt(f0.L), ...s.rows.map(r => fmt(r.L + r.w))];
        if ($('#g-hist').checked) ds.push({ type: 'bar', label: type === 'Fa' ? 'Frecuencia acumulada' : 'Relativa acumulada', data: [null, ...s.rows.map(val)], barPercentage: 1, categoryPercentage: 1, borderColor: '#1864ab', borderWidth: 1.5,
          backgroundColor: c => c.dataIndex === hov + 1 ? 'rgba(255,212,59,.85)' : 'rgba(28,126,214,.55)', order: 2 });
        if (oj.checked) ds.push({ type: 'line', label: 'Ojiva', data: [0, ...s.rows.map(val)], borderColor: '#e03131', backgroundColor: '#e03131', borderWidth: 3, tension: 0, pointRadius: 5, pointHoverRadius: 8, order: 1 });
        else ds.push({ type: 'line', label: 'Polígono acumulado', data: [null, ...s.rows.map(val)], borderColor: '#e03131', backgroundColor: '#e03131', borderWidth: 3, tension: 0, pointRadius: 5, pointHoverRadius: 8, order: 1 });
      }
      chart = new Chart($('#chart'), { data: { labels, datasets: ds }, plugins: [vlines], options: {
        responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false },
        onHover: (e, els, ch) => { const el = ch.getElementsAtEventForMode(e, 'index', { intersect: false }, true)[0], j = el ? el.index - 1 : -1; const nj = j >= 0 && j < s.k ? j : -1; if (nj !== hov) setHover(nj); },
        scales: { x: { title: { display: true, text: acc ? 'Límite superior de clase' : (s.real ? 'Fronteras reales de clase' : 'Intervalos de clase') }, grid: { display: false } }, y: { beginAtZero: true, title: { display: true, text: yTitle } } },
        plugins: { tooltip: { callbacks: { title: i => acc ? 'Hasta ' + i[0].label : (s.real ? 'Fronteras ' : 'Intervalo ') + i[0].label, label: c => { const r = s.rows[c.dataIndex - 1];
          if (!r) return acc ? `${c.dataset.label}: ${fmt(c.parsed.y)} (inicio, x = ${fmt(f0.L)})` : `${c.dataset.label}: 0 (clase vacía de cierre)`;
          return `${c.dataset.label}: ${fmt(c.parsed.y)}  (xi = ${fmt(r.x)}, fi = ${r.fi})`; } } }, legend: { position: 'bottom' } }
      } });
    }
    $$('.g-opt').forEach(el => el.addEventListener('change', drawChart));

    /* ---------- Intervalos animados con los datos ---------- */
    const TYPES = {
      cc: { l: '[', r: ']', lc: true, rc: true, name: 'Cerrado', sub: 'incluye ambos' },
      ca: { l: '[', r: ')', lc: true, rc: false, name: 'Semiabierto der.', sub: 'incluye el inferior' },
      ac: { l: '(', r: ']', lc: false, rc: true, name: 'Semiabierto izq.', sub: 'incluye el superior' },
      aa: { l: '(', r: ')', lc: false, rc: false, name: 'Abierto', sub: 'no incluye ninguno' }
    };
    const notation = (a, b, t) => `${t.l}${fmt(a)}, ${fmt(b)}${t.r}`;
    const inside = (v, a, b, t) => { const ea = Math.abs(v - a) < 1e-9, eb = Math.abs(v - b) < 1e-9; if (ea) return t.lc; if (eb) return t.rc; return v > a && v < b; };
    let VSEL = 0, VT = 'auto', VKEY = '', VIZ_OPEN = false;
    function setViz(open, scroll) {
      VIZ_OPEN = open; $('#viz-body').classList.toggle('d-none', !open); $('#viz-head').setAttribute('aria-expanded', open);
      $('#viz-toggle').innerHTML = open ? '<i class="bi bi-chevron-up me-1"></i>Ocultar' : '<i class="bi bi-chevron-down me-1"></i>Mostrar';
      if (open && ST) { renderViz(ST, true); math(); }
      if (open && scroll) $('#s4').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    function niceStep(span, u) { const raw = span / 10, mag = Math.pow(10, Math.floor(Math.log10(raw))); return Math.max(u, [1, 2, 5, 10].map(q => q * mag).find(q => q >= raw - 1e-12)); }
    function drawViz(s) {
      const r = s.rows[VSEL], R = s.real, u = s.u, f = fmt, auto = (r.j === s.k - 1 && s.closedEnd) ? 'cc' : 'ca', tk = VT === 'auto' ? auto : VT, t = TYPES[tk];
      const a = R ? r.lb : r.Li, b = R ? r.ub : r.Ls, A = r10(b - a);
      const ordered = a0 => a0.slice().sort((x, y) => x - y);
      const members = (VT === 'auto' || R) ? ordered(r.mem) : ordered(s.sorted.filter(v => inside(v, a, b, t)));
      const edgeOut = R ? [] : ordered(s.sorted.filter(v => (Math.abs(v - a) < 1e-9 || Math.abs(v - b) < 1e-9) && !inside(v, a, b, t)));
      const W = 900, H = 330, ml = 36, mr = 36, AX = 222, yb = 84;
      const pad = Math.max(2 * u, r10(A * .45)), d0 = r10(a - pad), d1 = r10(b + pad), X = v => ml + (v - d0) / (d1 - d0) * (W - ml - mr);
      const step = niceStep(d1 - d0, u);
      let g = `<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#0ca678"/></marker></defs>`;
      g += `<line class="vz-axis" pathLength="1" x1="${ml - 14}" x2="${W - mr + 14}" y1="${AX}" y2="${AX}"/>`;
      for (let v = Math.ceil(d0 / step - 1e-9) * step, i = 0; v <= d1 + 1e-9; v = r10(v + step), i++) g += `<line class="vz-fade" style="--d:${.2 + i * .03}s" x1="${X(v)}" x2="${X(v)}" y1="${AX - 6}" y2="${AX + 6}" stroke="#334155" stroke-width="2"/><text class="vz-fade" style="--d:${.3 + i * .03}s" x="${X(v)}" y="${AX + 26}" text-anchor="middle" font-size="13" fill="#334155">${f(v)}</text>`;
      // datos: apilados por valor
      const memSet = new Set(members.map(v => r10(v))), vis = s.sorted.filter(v => v >= d0 - 1e-9 && v <= d1 + 1e-9), cnt = new Map(); vis.forEach(v => cnt.set(r10(v), (cnt.get(r10(v)) || 0) + 1));
      let rank = 0; const CAP = 6;
      [...cnt].forEach(([v, q]) => { const ins = memSet.has(v), isEdge = edgeOut.some(e => Math.abs(e - v) < 1e-9);
        const dd = ins ? 1.1 + Math.min(rank, 60) * .05 : .6; if (ins) rank += q;
        for (let i = 0; i < Math.min(q, CAP); i++) g += `<circle class="vz-pop ${ins ? 'vz-in' : 'vz-out'}" style="--d:${dd + i * .03}s" cx="${X(v)}" cy="${AX - 11 - i * 12}" r="${ins ? 5.2 : 4}" ${isEdge ? 'stroke="#e03131" stroke-width="2"' : ''}/>`;
        if (q > CAP) g += `<text class="vz-fade" style="--d:${dd + .3}s" x="${X(v)}" y="${AX - 11 - CAP * 12 + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="${ins ? '#2b8a3e' : '#868e96'}">×${q}</text>`; });
      // barra del intervalo
      g += `<rect class="vz-grow" style="--d:.5s" x="${X(a)}" y="${yb - 9}" width="${X(b) - X(a)}" height="18" rx="9" fill="#0ca678" opacity=".35"/>`;
      if (!R) [[a, t.lc, 'l'], [b, t.rc, 'r']].forEach(([v, inc, side], i) => { const x = X(v), dd = 1 + i * .25, bx = side === 'l' ? 1 : -1;
        g += `<line class="vz-dash" style="--d:${dd}s" x1="${x}" x2="${x}" y1="${yb + 24}" y2="${AX - 8}" stroke="#0ca678" stroke-width="2"/>`;
        const p = inc ? `M${x + 9 * bx} ${yb - 24} H${x} V${yb + 24} H${x + 9 * bx}` : `M${x + 7 * bx} ${yb - 24} Q${x - 9 * bx} ${yb} ${x + 7 * bx} ${yb + 24}`;
        g += `<path class="vz-pop" style="--d:${dd}s" d="${p}" fill="none" stroke="#087f5b" stroke-width="4" stroke-linecap="round"/>`;
        g += `<circle class="vz-pop vz-pulse" style="--d:${dd + .15}s" cx="${x}" cy="${AX}" r="10" fill="${inc ? '#0ca678' : '#fff'}" stroke="#087f5b" stroke-width="3.5"/>`;
        g += `<text class="vz-fade" style="--d:${dd}s" x="${x}" y="${yb - 36}" text-anchor="middle" font-size="15" font-weight="800" fill="${side === 'l' ? CL.Li : CL.fa}">${side === 'l' ? 'Li' : 'Ls'} = ${f(v)}</text>
          <text class="vz-fade" style="--d:${dd + .2}s" x="${x}" y="${AX + 50}" text-anchor="middle" font-size="12" font-weight="700" fill="#087f5b">${inc ? 'lo incluye' : 'no lo incluye'}</text>`; });
      else [[a, 'Finf', CL.Li], [b, 'Fsup', CL.fa]].forEach(([v, nm, c], i) => { const x = X(v), dd = 1 + i * .25;
        g += `<line class="vz-dash" style="--d:${dd}s" x1="${x}" x2="${x}" y1="${yb - 30}" y2="${AX + 12}" stroke="${c}" stroke-width="2.6"/><text class="vz-fade" style="--d:${dd}s" x="${x}" y="${yb - 42}" text-anchor="middle" font-size="14" font-weight="800" fill="${c}">${nm} = ${f(v)}</text>`; });
      g += `<g class="vz-fade" style="--d:2s"><text x="${(X(a) + X(b)) / 2}" y="${yb + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="#087f5b">f = ${members.length} ${members.length === 1 ? 'dato' : 'datos'}</text></g>`;
      const xa = X(a), xb = X(b), yc = 290;
      g += `<g class="vz-fade" style="--d:2.3s"><line x1="${xa}" x2="${xb}" y1="${yc}" y2="${yc}" stroke="#0ca678" stroke-width="3" marker-start="url(#ah)" marker-end="url(#ah)"/><line x1="${xa}" x2="${xa}" y1="${yc - 8}" y2="${yc + 8}" stroke="#0ca678" stroke-width="3"/><line x1="${xb}" x2="${xb}" y1="${yc - 8}" y2="${yc + 8}" stroke="#0ca678" stroke-width="3"/>
        <rect x="${(xa + xb) / 2 - 118}" y="${yc + 4}" width="236" height="28" rx="14" fill="#0ca678"/><text x="${(xa + xb) / 2}" y="${yc + 23}" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">${R ? `c real = ${f(b)} − ${f(a)} = ${f(A)}` : `c = ${f(b)} − ${f(a)} = ${f(A)}`}</text></g>`;
      $('#v-svg').innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Clase ${r.j + 1} y los datos que entran">${g}</svg>`;
      // explicación
      const chips = (arr, cl) => arr.map(v => `<span class="${cl}">${f(v)}</span>`).join('');
      const differs = VT !== 'auto' && !R && members.length !== r.fi;
      let html = `<div class="panel"><div class="d-flex flex-wrap align-items-center gap-2 mb-2"><span class="vchip" style="--c:#0ca678;font-size:1.05rem">Clase ${r.j + 1}</span>`
        + (R ? `<span class="mono fw-bold fs-5">${f(a)} – ${f(b)}</span><span class="badge bg-warning text-dark">fronteras reales</span>` : `<span class="mono fw-bold fs-5">${notation(a, b, t)}</span><span class="badge bg-dark">${t.name}</span>${VT === 'auto' ? '<span class="badge bg-secondary">convención de la tabla</span>' : ''}`)
        + `<span class="badge bg-success ms-auto fs-6">f<sub>${r.j + 1}</sub> = ${members.length}</span></div><div class="row g-2">`;
      if (!R) html += `<div class="col-md-6"><div class="v-inc"><span class="dot ${t.lc ? 'full' : ''}"></span> Extremo izquierdo <span class="mono">${t.l}</span>: ${t.lc ? '<strong>incluye</strong>' : '<strong>no incluye</strong>'} el ${f(a)}</div>
          <div class="v-inc mt-1"><span class="dot ${t.rc ? 'full' : ''}"></span> Extremo derecho <span class="mono">${t.r}</span>: ${t.rc ? '<strong>incluye</strong>' : '<strong>no incluye</strong>'} el ${f(b)}</div>
          <div class="small mt-2">Desigualdad: <span class="mono fw-bold">${f(a)} ${t.lc ? '≤' : '<'} x ${t.rc ? '≤' : '<'} ${f(b)}</span></div></div>
          <div class="col-md-6">${fd(T`f_{${r.j + 1}} = \#\{x : ${f(a)} ${t.lc ? '\\le' : '<'} x ${t.rc ? '\\le' : '<'} ${f(b)}\} = ${K(CL.fi, members.length)}`)}<div class="small text-muted">El ancho es $c = ${f(A)}$ sin importar si el intervalo es abierto o cerrado.</div></div>`;
      else html += `<div class="col-md-6">${fd(T`F_{inf} = L_i - \frac{u}{2} = ${f(r.Li)} - ${f(u / 2)} = ${K(CL.Li, f(a))}`)}${fd(T`F_{sup} = L_s ${(r.j === s.k - 1 && s.closedEnd) ? '+' : '-'} \frac{u}{2} = ${f(r.Ls)} ${(r.j === s.k - 1 && s.closedEnd) ? '+' : '-'} ${f(u / 2)} = ${K(CL.fa, f(b))}`)}</div>
          <div class="col-md-6"><div class="small">Con fronteras reales <strong>ningún dato cae sobre un límite</strong>, así que el tipo de intervalo ya no importa. Cada dato ocupa un «cuadrito» de ancho $u = ${f(u)}$ centrado en su valor.</div>${fd(T`f_{${r.j + 1}} = ${K(CL.fi, members.length)}`)}</div>`;
      html += `</div><div class="mt-2 small fw-bold">Datos ordenados que entran <span class="badge bg-success">${members.length}</span></div><div class="vals">${members.length ? chips(members, '') : '<span class="no">ninguno</span>'}</div>`;
      if (edgeOut.length) html += `<div class="mt-2 small fw-bold text-danger">Datos sobre un extremo excluido (no entran en esta clase)</div><div class="vals">${chips(edgeOut, 'no')}</div>`;
      if (differs) html += `<div class="tip-box s-res small mt-2"><i class="bi bi-exclamation-triangle-fill text-danger me-1"></i>Con este tipo de intervalo entran <strong>${members.length}</strong> datos, pero la tabla usa la convención <span class="mono">[Li, Ls)</span> y cuenta <strong>${r.fi}</strong>.</div>`;
      html += `<div class="small text-muted mt-2">Total de datos de la muestra: ${s.n} • esta clase: ${r.fi} (${f(r.fr * 100, 1)} %) • marca de clase $x_i = ${f(r.x)}$.</div></div>`;
      $('#v-expl').innerHTML = html;
      $('#cls-chips').innerHTML = s.rows.map(q => `<button class="cls-chip ${q.j === VSEL ? 'on' : ''}" data-sel="${q.j}">${q.j + 1}</button>`).join('');
      $('#type-sw').innerHTML = `<button class="type-btn auto ${VT === 'auto' ? 'on' : ''}" data-vt="auto">Convención de la tabla<small>esta clase es ${notation(a, b, TYPES[auto])}</small></button>` + Object.entries(TYPES).map(([k, q]) => `<button class="type-btn ${VT === k ? 'on' : ''}" data-vt="${k}">${q.l}a, b${q.r}<small>${q.name}</small></button>`).join('');
      $('#type-sw').classList.toggle('opacity-50', R);
    }
    function drawStrip(s) {
      const W = 900, H = 128, ml = 30, mr = 30, d0 = s.mn, d1 = r10(s.mn + s.k * s.c), X = v => ml + (v - d0) / (d1 - d0) * (W - ml - mr), f = fmt;
      let g = `<line x1="${ml - 10}" x2="${W - mr + 10}" y1="78" y2="78" stroke="#334155" stroke-width="2"/>`;
      s.rows.forEach(r => { const x1 = X(r.Li), x2 = X(r.Ls), on = r.j === VSEL, dd = r.j * .06;
        g += `<g class="vz-sel" data-sel="${r.j}"><rect class="vz-grow" style="--d:${dd}s" x="${x1 + 1}" y="30" width="${Math.max(2, x2 - x1 - 2)}" height="30" rx="7" fill="${on ? '#0ca678' : (r.j % 2 ? '#74c0fc' : '#a5d8ff')}" stroke="${on ? '#087f5b' : '#1c7ed6'}" stroke-width="${on ? 3.5 : 1.5}"/>
          <text class="vz-fade" style="--d:${dd + .3}s" x="${(x1 + x2) / 2}" y="50" text-anchor="middle" font-size="${x2 - x1 > 30 ? 14 : 11}" font-weight="800" fill="${on ? '#fff' : '#1c4f8a'}">${r.j + 1}</text></g>
          <text class="vz-fade" style="--d:${dd + .3}s" x="${(x1 + x2) / 2}" y="22" text-anchor="middle" font-size="${s.k > 14 ? 10 : 12}" font-weight="800" fill="#d6336c">${r.fi}</text>
          <circle class="vz-pop" style="--d:${dd + .3}s" cx="${x1}" cy="78" r="5" fill="#0ca678" stroke="#087f5b" stroke-width="2"/>
          <text class="vz-fade" style="--d:${dd + .3}s" x="${x1}" y="100" text-anchor="middle" font-size="${s.k > 14 ? 10 : 12}" fill="#334155">${f(r.Li)}</text>`; });
      const last = s.rows[s.k - 1];
      g += `<circle class="vz-pop" style="--d:${s.k * .06 + .3}s" cx="${X(d1)}" cy="78" r="5" fill="${s.closedEnd ? '#0ca678' : '#fff'}" stroke="#087f5b" stroke-width="2"/><text class="vz-fade" style="--d:${s.k * .06 + .3}s" x="${X(d1)}" y="100" text-anchor="middle" font-size="${s.k > 14 ? 10 : 12}" fill="#334155">${f(d1)}</text>`;
      g += `<text x="${ml}" y="120" font-size="12" fill="#64748b">● extremo incluido   ○ extremo no incluido   <tspan fill="#d6336c" font-weight="800">rosa = frecuencia f</tspan></text>`;
      $('#v-strip').innerHTML = `<svg viewBox="0 0 ${W} ${H}">${g}</svg>`;
    }
    function renderViz(s, force) {
      VSEL = Math.max(0, Math.min(s.k - 1, VSEL));
      const key = [s.n, s.mn, s.mx, s.k, s.c, s.real, VSEL, VT, s.rows.map(r => r.fi).join(',')].join('|');
      if (VIZ_OPEN && (force || key !== VKEY)) { VKEY = key; drawViz(s); drawStrip(s); }
      $('#sw-real-v').checked = REAL; $('#real-switch-v').classList.toggle('on', REAL);
      $('#k2-out').textContent = s.manual ? s.k : $('#k').value; if (!s.manual) $('#k2').value = $('#k').value; else $('#k2').value = Math.min(40, s.k);
      $('#k2').disabled = false; if (document.activeElement !== $('#c2')) $('#c2').value = fmt(s.c);
      $('#c2-note').innerHTML = s.manual ? 'Tamaño fijado por ti; $k$ se calcula solo.' : (s.step && !s.step.pure ? 'Fracción impura: se redondeó hacia arriba.' : 'Fracción pura: se usa tal cual.');
      math($('#c2-note'));
    }

    /* ---------- Orquestador ---------- */
    function update() {
      hideAllPops(); $$('.popover').forEach(p => p.remove()); POPS = {}; PID = 0;
      const k = $('#k'); $('#k-out').textContent = k.value;
      $('#c-manual').disabled = !$('#manual').checked; k.disabled = $('#manual').checked;
      const data = parseData($('#data').value);
      if (data.length >= 2) {
        const kS = sturgesK(data.length), lg = Math.log10(data.length), kr = Math.max(2, Math.round(kS)), f = fmt;
        const id = reg('Regla de Sturges', [['Logaritmo base 10 de n', T`\log_{10}(${data.length}) = ${f(lg, DEC)}`], ['Se multiplica por 3.322', T`3.322 \cdot ${f(lg, DEC)} = ${f(3.322 * lg, DEC)}`], ['Se suma 1', T`1 + ${f(3.322 * lg, DEC)} = ${f(kS, DEC)}`], ['Se redondea al entero más cercano', T`k \approx ${kr}`, 'res']], '#0c8599');
        $('#sturges-live').innerHTML = fi(T`k = 1 + 3.322 \, \log_{10}(${data.length}) = ${pp(id, f(kS, 2))} \approx \mathbf{${kr}}`);
      } else $('#sturges-live').textContent = 'Escribe datos para calcular.';
      const o = { k: +k.value, d: +$('#dec').value, manual: $('#manual').checked, cm: +$('#c-manual').value };
      const s0 = calc(data, { ...o, real: false }), err = $('#err');
      $('#data-stats').innerHTML = data.length ? [['n', data.length], ['Mínimo', Math.min(...data)], ['Máximo', Math.max(...data)]].map(([a, b]) => `<span class="stat-pill">${a}: <b>${b}</b></span>`).join('') : '';
      if (s0.err) { err.classList.remove('d-none'); err.innerHTML = `<i class="bi bi-exclamation-triangle-fill text-danger me-1"></i>${s0.err}`; $('#results').classList.add('d-none'); ST = null; math($('#s1')); initPops(); return; }
      const s1 = calc(data, { ...o, real: true }), s = REAL ? s1 : s0; s.cmp = { s0, s1 };
      err.classList.add('d-none'); $('#results').classList.remove('d-none'); ST = s;
      if (data.length >= 2) {
        const krN = Math.max(2, Math.round(sturgesK(data.length)));
        if (krN !== +k.value) {
          const noteTxt = s0.step.pure ? `Sturges sugiere $k \\approx ${krN}$; el ejemplo usa $k = ${+k.value}$ para que $c = ${fmt(s0.c)}$ sea exacto (fracción pura).` : `Sturges sugiere $k \\approx ${krN}$; el $k$ elegido es ${+k.value}.`;   /* SITIO: había un $ suelto */
          $('#sturges-live').insertAdjacentHTML('beforeend', `<div class="small text-muted mt-1">${noteTxt}</div>`);
        }
      }
      $('#data-stats').insertAdjacentHTML('beforeend', `<span class="stat-pill">Rango: <b>${fmt(s.R)}</b></span><span class="stat-pill">Intervalos: <b>${s.k}</b></span><span class="stat-pill">$c$ = <b>${fmt(s.c)}</b></span>`);
      $('#sw-real').checked = REAL;
      buildRowPops(s); renderSteps(s); renderTable(s); renderReal(s); renderMeasures(s); renderViz(s); setHL(HL); drawChart(); math(); initPops();
    }
    let tm; const later = () => { clearTimeout(tm); tm = setTimeout(update, 220); };
    ['#data', '#k', '#dec', '#manual', '#c-manual'].forEach(s => $(s).addEventListener('input', later));
    $('#b-sample').onclick = () => { $('#data').value = SAMPLE.join(', '); $('#manual').checked = false; $('#k').value = 9; update(); };
    $('#b-random').onclick = () => {
      const g = () => { let u = 0; for (let i = 0; i < 6; i++) u += Math.random(); return (u - 3) / .7071; };
      $('#data').value = Array.from({ length: 60 }, () => Math.max(55, Math.min(100, Math.round(76 + 9 * g())))).sort((a, b) => a - b).join(', '); update();
    };
    $('#b-clear').onclick = () => { $('#data').value = ''; update(); };
    $('#b-sturges').onclick = () => {
      const n = parseData($('#data').value).length;
      if (n < 2) return Swal.fire({ icon: 'info', title: 'Faltan datos', text: 'Escribe al menos 2 datos para aplicar Sturges.' });
      $('#manual').checked = false; $('#k').value = Math.max(2, Math.min(40, Math.round(sturgesK(n)))); update();
    };
    $('#sw-real').onchange = e => { REAL = e.target.checked; ANIM = true; update(); };
    $('#sw-real-v').onchange = e => { REAL = e.target.checked; ANIM = true; update(); };
    $('#v-play').onclick = e => { e.stopPropagation(); if (!VIZ_OPEN) setViz(true); else if (ST) { VKEY = ''; renderViz(ST, true); math(); } };
    $('#viz-head').addEventListener('click', e => { if (e.target.closest('[data-manual]')) return; setViz(!VIZ_OPEN); });
    $('#viz-head').addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target === $('#viz-head')) { e.preventDefault(); setViz(!VIZ_OPEN); } });
    document.addEventListener('click', e => { if (e.target.closest('a[href="#s4"]') && !VIZ_OPEN) setViz(true); });
    $('#k2').addEventListener('input', e => { $('#manual').checked = false; $('#k').value = e.target.value; $('#k2-out').textContent = e.target.value; later(); });
    $('#c2').addEventListener('input', e => { const v = parseFloat(e.target.value); if (!(v > 0)) return; $('#manual').checked = true; $('#c-manual').value = v; later(); });
    document.addEventListener('click', e => {
      const vt = e.target.closest('[data-vt]'); if (vt && ST) { VT = vt.dataset.vt; renderViz(ST, true); math(); return; }
      const sl = e.target.closest('[data-sel]'); if (sl && ST) { VSEL = +sl.dataset.sel; renderViz(ST, true); math(); if (sl.closest('#tbl')) setViz(true, true); }
    });
    document.addEventListener('click', e => { if (e.target.closest('#b-unreal')) { REAL = false; ANIM = true; update(); } });

    /* Fórmulas estáticas, barras del hero y arranque */
    $$('[data-f]').forEach(el => el.innerHTML = fd(F[el.dataset.f]));
    $('#hero-bars').innerHTML = [30, 48, 70, 92, 100, 80, 58, 38, 22].map((h, i) => `<span style="--h:${h}%;--i:${i}"></span>`).join('');
    $('#data').value = SAMPLE.join(', ');
    /* Datos temporales del navegador: los datos de ejemplo se usan hasta que el usuario capture otros */
    AulaDatos.controls({ early: true, skip: '#k2,#c2' });
    document.addEventListener('DOMContentLoaded', () => { update(); });
