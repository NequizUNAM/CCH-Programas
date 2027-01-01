/* Código de la página Aula «correlacion» del autor (separado por tools/separar_aula_est.py).
   Ajustes para el sitio marcados con «SITIO». */
window.AulaDatos||(window.AulaDatos={link(){},controls(){},dirty(){}});

/*FX*/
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
    const DEC = window.EST_DEC ?? 2;   /* Regla 10.2: resultados a 2 decimales; fmt sin decimales conserva la precisión de los datos */
    const f2 = x => { if (!isFinite(x)) return '—'; const v = x.toFixed(2); return v === '-0.00' ? '0.00' : v; };
    const f4 = x => { if (!isFinite(x)) return '—'; const v = x.toFixed(DEC); return /^-0\.?0*$/.test(v) ? v.slice(1) : v; };   /* Regla 10.2 (antes 4 decimales) */
    const ng = v => v < 0 ? `(${f2(v)})` : f2(v), ngx = v => v < 0 ? `(${fmt(v)})` : fmt(v);
    const num = v => { const q = parseFloat(String(v).replace(',', '.')); return isFinite(q) ? q : 0; };
    const sumList = (a, f = x => x) => a.length > 5 ? [...a.slice(0, 2).map(f), '\\cdots', f(a[a.length - 1])].join(' + ') : a.map(f).join(' + ');

    const CX = '#1c7ed6', CY = '#e8590c', CM = '#e03131', CB = '#2f9e44', CR = '#7048e8', CC = '#0c8599', CN = '#343a40', CZ = '#d6336c';
    const SC = { cov: CC, r: CR, m: CM, b: CB };
    const K = (c, s) => T`\textcolor{${c}}{${s}}`;
    const fd = t => `<div class="cx d">${fx(t)}</div>`, fi = t => `<span class="cx">${fx(t)}</span>`;
    const escH = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    function math(root) {
      root = root || document.body;
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue.includes('$') && !n.parentElement.closest('.cx,script,style,textarea,input,code') ? 1 : 2 }), nodes = [];
      while (w.nextNode()) nodes.push(w.currentNode);
      nodes.forEach(n => { const t = n.nodeValue, re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g; let m, at = 0, html = '', found = false;
        while ((m = re.exec(t))) { found = true; html += escH(t.slice(at, m.index)) + (m[1] !== undefined ? fd(m[1]) : fi(m[2])); at = re.lastIndex; }
        if (!found) return; html += escH(t.slice(at)); const sp = document.createElement('span'); sp.innerHTML = html; n.replaceWith(...sp.childNodes); });
    }

    let POPS = {}, PID = 0;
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

    const SYP = pop => pop ? { mx: 'μ_x', my: 'μ_y', N: 'N', cov: 'σ_{xy}', sx: 'σ_x', sy: 'σ_y', vx: 'σ_x^2', den: 'N' } : { mx: '\\bar{x}', my: '\\bar{y}', N: 'n', cov: 's_{xy}', sx: 's_x', sy: 's_y', vx: 's_x^2', den: 'n - 1' };
    const X = K(CX, 'x_i'), Y = K(CY, 'y_i'), BX = K(CX, '\\bar{x}'), BY = K(CY, '\\bar{y}'), NN = K(CN, 'n');
    const SUMN = T`\sum_{i=1}^{n}`;
    const SXY = K(CC, 'S_{xy}'), SXX = K(CX, 'S_{xx}'), SYY = K(CY, 'S_{yy}');
    const FT = {
      cov: {
        std: pop => { const y = SYP(pop); return [T`${K(CC, y.cov)} = \frac{\sum_{i=1}^{${y.N}} (${X} - ${K(CX, y.mx)})(${Y} - ${K(CY, y.my)})}{${K(CN, y.den)}}`]; },
        ari: pop => { const y = SYP(pop); return [pop ? T`${K(CC, y.cov)} = \frac{\sum_{i=1}^{N} ${X} ${Y}}{${K(CN, 'N')}} - ${K(CX, y.mx)} \, ${K(CY, y.my)}` : T`${K(CC, y.cov)} = \frac{\sum_{i=1}^{n} ${X} ${Y} - ${NN} \, ${BX} \, ${BY}}{${K(CN, 'n - 1')}}`]; },
        sums: pop => { const y = SYP(pop); return [pop ? T`${K(CC, y.cov)} = \frac{\sum ${K(CX, 'x')}${K(CY, 'y')}}{${K(CN, 'N')}} - \frac{(\sum ${K(CX, 'x')})(\sum ${K(CY, 'y')})}{${K(CN, 'N')}^2}` : T`${K(CC, y.cov)} = \frac{\sum ${K(CX, 'x')}${K(CY, 'y')} - \frac{(\sum ${K(CX, 'x')})(\sum ${K(CY, 'y')})}{${NN}}}{${K(CN, 'n - 1')}}`]; }
      },
      r: {
        sums: () => [T`${K(CR, 'r')} = \frac{${NN} \sum ${K(CX, 'x')}${K(CY, 'y')} - (\sum ${K(CX, 'x')})(\sum ${K(CY, 'y')})}{\sqrt{\left[${NN} \sum ${K(CX, 'x^2')} - (\sum ${K(CX, 'x')})^2\right]\left[${NN} \sum ${K(CY, 'y^2')} - (\sum ${K(CY, 'y')})^2\right]}}`],
        dev: () => [T`${K(CR, 'r')} = \frac{${SXY}}{\sqrt{${SXX} \cdot ${SYY}}} = \frac{\sum (${X} - ${BX})(${Y} - ${BY})}{\sqrt{\left[\sum (${X} - ${BX})^2\right]\left[\sum (${Y} - ${BY})^2\right]}}`,
          T`${SXY} = \sum (${X} - ${BX})(${Y} - ${BY}) = \sum ${K(CX, 'x')}${K(CY, 'y')} - \frac{(\sum ${K(CX, 'x')})(\sum ${K(CY, 'y')})}{${NN}}`,
          T`${SXX} = \sum (${X} - ${BX})^2 = \sum ${K(CX, 'x^2')} - \frac{(\sum ${K(CX, 'x')})^2}{${NN}}`,
          T`${SYY} = \sum (${Y} - ${BY})^2 = \sum ${K(CY, 'y^2')} - \frac{(\sum ${K(CY, 'y')})^2}{${NN}}`],
        cov: pop => { const y = SYP(pop); return [T`${K(CR, 'r')} = \frac{${K(CC, y.cov)}}{${K(CX, y.sx)} \, ${K(CY, y.sy)}}`, T`${K(CX, y.sx)} = \sqrt{\frac{\sum (x_i - \bar{x})^2}{${y.den}}} \qquad ${K(CY, y.sy)} = \sqrt{\frac{\sum (y_i - \bar{y})^2}{${y.den}}}`]; },
        z: pop => { const y = SYP(pop); return [T`${K(CR, 'r')} = \frac{\sum ${K(CZ, 'z_x')} \, ${K(CZ, 'z_y')}}{${K(CN, y.den)}}`, T`${K(CZ, 'z_x')} = \frac{x_i - \bar{x}}{${y.sx}} \qquad ${K(CZ, 'z_y')} = \frac{y_i - \bar{y}}{${y.sy}}`]; }
      },
      m: {
        sums: () => [T`${K(CM, 'm')} = \frac{${NN} \sum ${K(CX, 'x')}${K(CY, 'y')} - (\sum ${K(CX, 'x')})(\sum ${K(CY, 'y')})}{${NN} \sum ${K(CX, 'x^2')} - (\sum ${K(CX, 'x')})^2}`],
        dev: () => [T`${K(CM, 'm')} = \frac{${SXY}}{${SXX}} = \frac{\sum (${X} - ${BX})(${Y} - ${BY})}{\sum (${X} - ${BX})^2}`,
          T`${SXY} = \sum (${X} - ${BX})(${Y} - ${BY}) \qquad ${SXX} = \sum (${X} - ${BX})^2`],
        cov: pop => { const y = SYP(pop); return [T`${K(CM, 'm')} = \frac{${K(CC, y.cov)}}{${K(CX, y.vx)}}`]; },
        r: pop => { const y = SYP(pop); return [T`${K(CM, 'm')} = ${K(CR, 'r')} \, \frac{${K(CY, y.sy)}}{${K(CX, y.sx)}}`]; }
      },
      b: {
        sums: () => [T`${K(CB, 'b')} = \frac{\sum ${K(CY, 'y')} - ${K(CM, 'm')} \sum ${K(CX, 'x')}}{${NN}}`],
        means: () => [T`${K(CB, 'b')} = ${BY} - ${K(CM, 'm')} \, ${BX}`]
      }
    };
    const VN = {
      cov: { std: ['Estándar (definición)', 'bi-bullseye'], ari: ['Aritmética (de cálculo)', 'bi-calculator'], sums: ['Con sumas Σ', 'bi-plus-slash-minus'] },
      r: { sums: ['Con sumas (tu fórmula)', 'bi-plus-slash-minus'], dev: ['Con desviaciones', 'bi-arrows-expand'], cov: ['Con la covarianza', 'bi-bounding-box'], z: ['Con puntajes z', 'bi-distribute-horizontal'] },
      m: { sums: ['Con sumas (tu fórmula)', 'bi-plus-slash-minus'], dev: ['Con desviaciones', 'bi-arrows-expand'], cov: ['Covarianza / varianza', 'bi-bounding-box'], r: ['Con r y desv. estándar', 'bi-link-45deg'] },
      b: { sums: ['Con sumas (tu fórmula)', 'bi-plus-slash-minus'], means: ['Con las medias', 'bi-graph-up'] }
    };
    const SECN = { cov: 'Covarianza', r: 'Coeficiente de Pearson', m: 'Pendiente', b: 'Ordenada al origen' };

    const SYM = {
      n: ['n', 'Número de pares de datos (tamaño de la muestra)', CN], N: ['N', 'Número total de pares (tamaño de la población)', CN], n1: ['n - 1', 'Grados de libertad: corrección de Bessel para muestras', CN],
      sum: ['\\sum', 'Suma de todos los pares (de i = 1 hasta n)', '#495057'], x: ['x_i', 'Valor de la variable X (independiente) en el par i', CX], y: ['y_i', 'Valor de la variable Y (dependiente) en el par i', CY],
      xb: ['\\bar{x}', 'Media de X', CX], yb: ['\\bar{y}', 'Media de Y', CY], mx: ['μ_x', 'Media poblacional de X', CX], my: ['μ_y', 'Media poblacional de Y', CY],
      sxy: ['\\sum xy', 'Suma de los productos x · y de cada par', CR], sx: ['\\sum x', 'Suma de todos los valores de x', CX], sy: ['\\sum y', 'Suma de todos los valores de y', CY],
      sx2: ['\\sum x^2', 'Suma de los cuadrados de x (primero se eleva cada x, luego se suma)', CX], sy2: ['\\sum y^2', 'Suma de los cuadrados de y', CY],
      sxsq: ['(\\sum x)^2', 'Cuadrado de la suma de x (primero se suma, luego se eleva)', CX], sysq: ['(\\sum y)^2', 'Cuadrado de la suma de y', CY],
      Sxy: ['S_{xy}', 'Suma de productos de las desviaciones: Σ(x − x̄)(y − ȳ)', CC], Sxx: ['S_{xx}', 'Suma de cuadrados de las desviaciones de x: Σ(x − x̄)²', CX], Syy: ['S_{yy}', 'Suma de cuadrados de las desviaciones de y: Σ(y − ȳ)²', CY],
      cov: ['s_{xy}', 'Covarianza muestral', CC], covp: ['σ_{xy}', 'Covarianza poblacional', CC],
      sdx: ['s_x', 'Desviación estándar muestral de X', CX], sdy: ['s_y', 'Desviación estándar muestral de Y', CY], sdxp: ['σ_x', 'Desviación estándar poblacional de X', CX], sdyp: ['σ_y', 'Desviación estándar poblacional de Y', CY],
      vx: ['s_x^2', 'Varianza muestral de X', CX], vxp: ['σ_x^2', 'Varianza poblacional de X', CX],
      zx: ['z_x', 'Puntaje estándar de x: a cuántas desviaciones de su media está', CZ], zy: ['z_y', 'Puntaje estándar de y', CZ],
      r: ['r', 'Coeficiente de correlación de Pearson (−1 ≤ r ≤ 1)', CR], m: ['m', 'Pendiente de la recta: cuánto cambia Y por cada unidad que aumenta X', CM], b: ['b', 'Ordenada al origen: valor de Y cuando X = 0 (donde la recta cruza el eje y)', CB],
      yh: ['\\hat{y}', 'Valor de Y que predice la recta', CB], e: ['e_i', 'Residuo: valor real menos valor predicho', CY], r2: ['r^2', 'Coeficiente de determinación: proporción de la variabilidad de Y explicada por X', CR]
    };
    const legRows = keys => keys.map(k => { const [s, t, c] = SYM[k]; return `<div class="legend-row"><span class="vchip" style="--c:${c}">${fi(s)}</span><span>${t}</span></div>`; }).join('');
    const LK = {
      cov: { std: pop => pop ? ['covp', 'sum', 'x', 'y', 'mx', 'my', 'N'] : ['cov', 'sum', 'x', 'y', 'xb', 'yb', 'n', 'n1'], ari: pop => pop ? ['covp', 'sum', 'x', 'y', 'mx', 'my', 'N'] : ['cov', 'sum', 'x', 'y', 'xb', 'yb', 'n', 'n1'], sums: pop => pop ? ['covp', 'sxy', 'sx', 'sy', 'N'] : ['cov', 'sxy', 'sx', 'sy', 'n', 'n1'] },
      r: { sums: () => ['r', 'n', 'sxy', 'sx', 'sy', 'sx2', 'sy2', 'sxsq', 'sysq'], dev: () => ['r', 'Sxy', 'Sxx', 'Syy', 'sum', 'x', 'y', 'xb', 'yb', 'n'], cov: pop => pop ? ['r', 'covp', 'sdxp', 'sdyp', 'N'] : ['r', 'cov', 'sdx', 'sdy', 'n1'], z: pop => pop ? ['r', 'zx', 'zy', 'sdxp', 'sdyp', 'N'] : ['r', 'zx', 'zy', 'sdx', 'sdy', 'n1'] },
      m: { sums: () => ['m', 'n', 'sxy', 'sx', 'sy', 'sx2', 'sxsq'], dev: () => ['m', 'Sxy', 'Sxx', 'sum', 'x', 'y', 'xb', 'yb'], cov: pop => pop ? ['m', 'covp', 'vxp'] : ['m', 'cov', 'vx'], r: pop => pop ? ['m', 'r', 'sdyp', 'sdxp'] : ['m', 'r', 'sdy', 'sdx'] },
      b: { sums: () => ['b', 'm', 'sy', 'sx', 'n'], means: () => ['b', 'm', 'yb', 'xb'] }
    };

    const S = { xs: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], ys: ['52', '55', '61', '60', '68', '72', '75', '80', '79', '88'], pop: false, v: { cov: 'std', r: 'sums', m: 'sums', b: 'sums' }, px: '' };
    let ST = null, ANIM = new Set(), P = {};
    function stats() {
      const x = S.xs.map(num), y = S.ys.map(num), n = x.length, sx = x.reduce((a, b) => a + b, 0), sy = y.reduce((a, b) => a + b, 0), mx = sx / n, my = sy / n;
      const rows = x.map((xi, i) => ({ i, x: xi, y: y[i], xy: xi * y[i], x2: xi * xi, y2: y[i] * y[i], dx: xi - mx, dy: y[i] - my }));
      rows.forEach(r => { r.dxy = r.dx * r.dy; r.dx2 = r.dx * r.dx; r.dy2 = r.dy * r.dy; });
      const sum = k => rows.reduce((a, r) => a + r[k], 0), den = S.pop ? n : n - 1;
      const st = { n, x, y, sx, sy, mx, my, rows, sxy: sum('xy'), sx2: sum('x2'), sy2: sum('y2'), Sxy: sum('dxy'), Sxx: sum('dx2'), Syy: sum('dy2'), den, pop: S.pop };
      st.cov = n > 1 || S.pop ? st.Sxy / den : NaN; st.vx = st.Sxx / den; st.vy = st.Syy / den; st.sdx = Math.sqrt(st.vx); st.sdy = Math.sqrt(st.vy);
      st.num = n * st.sxy - sx * sy; st.Dx = n * st.sx2 - sx * sx; st.Dy = n * st.sy2 - sy * sy;
      st.r = st.Sxx > 0 && st.Syy > 0 ? st.Sxy / Math.sqrt(st.Sxx * st.Syy) : NaN; st.r2 = st.r * st.r;
      st.m = st.Sxx > 0 ? st.Sxy / st.Sxx : NaN; st.b = my - st.m * mx;
      rows.forEach(r => { r.zx = r.dx / st.sdx; r.zy = r.dy / st.sdy; r.zxy = r.zx * r.zy; r.mxc = st.m * r.x; r.ymx = r.y - r.mxc; r.yh = r.mxc + st.b; r.e = r.y - r.yh; r.e2 = r.e * r.e; });
      st.SSE = sum('e2'); st.sumE = sum('e');
      return st;
    }
    const interp = r => { const a = Math.abs(r); return !isFinite(r) ? ['Sin datos suficientes', '#868e96', -1] : a >= .9 ? ['Muy fuerte', '#1864ab', 4] : a >= .7 ? ['Fuerte', '#2f9e44', 3] : a >= .4 ? ['Moderada', '#f08c00', 2] : a >= .2 ? ['Débil', '#e8590c', 1] : ['Muy débil o nula', '#868e96', 0]; };

    let CPM = {};
    function buildP(st) {
      const f = fmt, rs = st.rows, y = SYP(st.pop), L = g => sumList(rs, g); CPM = {};
      P = {
        n: reg('Número de pares', [['Cantidad de datos', T`n = ${st.n}`, 'res']], CN),
        sx: reg('Suma de x', [['Se suman todos los x', T`\sum x = ${L(r => ngx(r.x))} = ${f2(st.sx)}`, 'res']], CX),
        sy: reg('Suma de y', [['Se suman todos los y', T`\sum y = ${L(r => ngx(r.y))} = ${f2(st.sy)}`, 'res']], CY),
        sxy: reg('Suma de x · y', [['Se suman los productos', T`\sum xy = ${L(r => f2(r.xy))} = ${f2(st.sxy)}`, 'res']], CR),
        sx2: reg('Suma de x²', [['Se suman los cuadrados', T`\sum x^2 = ${L(r => f2(r.x2))} = ${f2(st.sx2)}`, 'res']], CX),
        sy2: reg('Suma de y²', [['Se suman los cuadrados', T`\sum y^2 = ${L(r => f2(r.y2))} = ${f2(st.sy2)}`, 'res']], CY),
        mx: reg('Media de x', [['Suma de x entre n', T`\bar{x} = \frac{${f2(st.sx)}}{${st.n}} = ${f(st.mx, DEC)}`, 'res']], CX),
        my: reg('Media de y', [['Suma de y entre n', T`\bar{y} = \frac{${f2(st.sy)}}{${st.n}} = ${f(st.my, DEC)}`, 'res']], CY),
        Sxy: reg('Sxy = Σ(x − x̄)(y − ȳ)', [['Suma de productos de desviaciones', T`S_{xy} = \sum (x_i - \bar{x})(y_i - \bar{y}) = ${L(r => ng(r.dxy))} = ${f2(st.Sxy)}`, 'res'], ['Comprobación con sumas', T`S_{xy} = \sum xy - \frac{(\sum x)(\sum y)}{n} = ${f2(st.sxy)} - \frac{(${f2(st.sx)})(${f2(st.sy)})}{${st.n}} = ${f2(st.sxy - st.sx * st.sy / st.n)}`]], CC),
        Sxx: reg('Sxx = Σ(x − x̄)²', [['Suma de desviaciones al cuadrado', T`S_{xx} = \sum (x_i - \bar{x})^2 = ${L(r => f2(r.dx2))} = ${f2(st.Sxx)}`, 'res'], ['Comprobación con sumas', T`S_{xx} = \sum x^2 - \frac{(\sum x)^2}{n} = ${f2(st.sx2)} - \frac{(${f2(st.sx)})^2}{${st.n}} = ${f2(st.sx2 - st.sx * st.sx / st.n)}`]], CX),
        Syy: reg('Syy = Σ(y − ȳ)²', [['Suma de desviaciones al cuadrado', T`S_{yy} = \sum (y_i - \bar{y})^2 = ${L(r => f2(r.dy2))} = ${f2(st.Syy)}`, 'res'], ['Comprobación con sumas', T`S_{yy} = \sum y^2 - \frac{(\sum y)^2}{n} = ${f2(st.sy2)} - \frac{(${f2(st.sy)})^2}{${st.n}} = ${f2(st.sy2 - st.sy * st.sy / st.n)}`]], CY),
        den: reg(st.pop ? 'Denominador N' : 'Denominador n − 1', st.pop ? [['Población: se divide entre N', T`N = ${st.n}`, 'res']] : [['Muestra: n − 1 (corrección de Bessel)', T`n - 1 = ${st.n} - 1 = ${st.n - 1}`, 'res']], CN),
        cov: reg('Covarianza', [['Suma de productos entre el denominador', T`${y.cov} = \frac{${f2(st.Sxy)}}{${st.den}} = ${f(st.cov, DEC)}`, 'res']], CC),
        vx: reg('Varianza de x', [['Σ(x − x̄)² entre el denominador', T`${y.vx} = \frac{${f2(st.Sxx)}}{${st.den}} = ${f(st.vx, DEC)}`, 'res']], CX),
        sdx: reg('Desviación estándar de x', [['Raíz de la varianza', T`${y.sx} = \sqrt{${f(st.vx, DEC)}} = ${f(st.sdx, DEC)}`, 'res']], CX),
        sdy: reg('Desviación estándar de y', [['Raíz de la varianza', T`${y.sy} = \sqrt{${f(st.vy, DEC)}} = ${f(st.sdy, DEC)}`, 'res']], CY),
        num: reg('Numerador: nΣxy − (Σx)(Σy)', [['Se sustituyen las sumas', T`n\sum xy - (\sum x)(\sum y) = ${st.n}(${f2(st.sxy)}) - (${f2(st.sx)})(${f2(st.sy)}) = ${f2(st.num)}`, 'res']], CR),
        Dx: reg('nΣx² − (Σx)²', [['Se sustituyen las sumas', T`n\sum x^2 - (\sum x)^2 = ${st.n}(${f2(st.sx2)}) - (${f2(st.sx)})^2 = ${f2(st.Dx)}`, 'res']], CX),
        Dy: reg('nΣy² − (Σy)²', [['Se sustituyen las sumas', T`n\sum y^2 - (\sum y)^2 = ${st.n}(${f2(st.sy2)}) - (${f2(st.sy)})^2 = ${f2(st.Dy)}`, 'res']], CY),
        r: reg('Coeficiente r', [['Valor sin redondear', T`r = ${f(st.r, 6)}`], ['A 2 decimales', T`r = ${f2(st.r)}`, 'res']], CR),
        m: reg('Pendiente m', [['Valor sin redondear', T`m = ${f(st.m, 6)}`], ['A 2 decimales', T`m = ${f2(st.m)}`, 'res']], CM)
      };
    }
    function colMeta(k, st) {
      const y = SYP(st.pop), mxH = st.pop ? 'μ<sub>x</sub>' : 'x̄', myH = st.pop ? 'μ<sub>y</sub>' : 'ȳ', mx = ng(st.mx), my = ng(st.my);
      const M = {
        xy: ['x<sub>i</sub> · y<sub>i</sub>', 'Producto de x por y', T`x_i \cdot y_i`, r => T`x_i y_i = ${ngx(r.x)} \cdot ${ngx(r.y)} = ${f2(r.xy)}`, CR],
        x2: ['x<sub>i</sub>²', 'x al cuadrado', T`x_i^2`, r => T`x_i^2 = (${ngx(r.x)})^2 = ${f2(r.x2)}`, CX],
        y2: ['y<sub>i</sub>²', 'y al cuadrado', T`y_i^2`, r => T`y_i^2 = (${ngx(r.y)})^2 = ${f2(r.y2)}`, CY],
        dx: [`x<sub>i</sub> − ${mxH}`, 'Desviación de x respecto a su media', T`x_i - ${y.mx}`, r => T`x_i - ${y.mx} = ${ngx(r.x)} - ${mx} = ${f2(r.dx)}`, CX],
        dy: [`y<sub>i</sub> − ${myH}`, 'Desviación de y respecto a su media', T`y_i - ${y.my}`, r => T`y_i - ${y.my} = ${ngx(r.y)} - ${my} = ${f2(r.dy)}`, CY],
        dxy: [`(x<sub>i</sub> − ${mxH})(y<sub>i</sub> − ${myH})`, 'Producto de las dos desviaciones', T`(x_i - ${y.mx})(y_i - ${y.my})`, r => T`(${f2(r.dx)})(${f2(r.dy)}) = ${f2(r.dxy)}`, CC],
        dx2: [`(x<sub>i</sub> − ${mxH})²`, 'Desviación de x al cuadrado', T`(x_i - ${y.mx})^2`, r => T`(x_i - ${y.mx})^2 = (${f2(r.dx)})^2 = ${f2(r.dx2)}`, CX],
        dy2: [`(y<sub>i</sub> − ${myH})²`, 'Desviación de y al cuadrado', T`(y_i - ${y.my})^2`, r => T`(y_i - ${y.my})^2 = (${f2(r.dy)})^2 = ${f2(r.dy2)}`, CY],
        zx: ['z<sub>x</sub>', 'Puntaje estándar de x', T`z_x = \frac{x_i - ${y.mx}}{${y.sx}}`, r => T`z_x = \frac{${f2(r.dx)}}{${f2(st.sdx)}} = ${f2(r.zx)}`, CZ],
        zy: ['z<sub>y</sub>', 'Puntaje estándar de y', T`z_y = \frac{y_i - ${y.my}}{${y.sy}}`, r => T`z_y = \frac{${f2(r.dy)}}{${f2(st.sdy)}} = ${f2(r.zy)}`, CZ],
        zxy: ['z<sub>x</sub> · z<sub>y</sub>', 'Producto de los puntajes', T`z_x \cdot z_y`, r => T`z_x z_y = (${f2(r.zx)})(${f2(r.zy)}) = ${f2(r.zxy)}`, CZ],
        mxc: ['m · x<sub>i</sub>', 'Pendiente por x', T`m \cdot x_i`, r => T`m x_i = ${ng(st.m)}(${ngx(r.x)}) = ${f2(r.mxc)}`, CM],
        ymx: ['y<sub>i</sub> − m · x<sub>i</sub>', 'y menos pendiente por x', T`y_i - m x_i`, r => T`y_i - m x_i = ${ngx(r.y)} - ${ng(r.mxc)} = ${f2(r.ymx)}`, CB],
        yh: ['ŷ = m·x + b', 'Valor predicho por la recta', T`\hat{y} = m x_i + b`, r => T`\hat{y} = ${ng(st.m)}(${ngx(r.x)}) + ${ng(st.b)} = ${f2(r.yh)}`, CB],
        e: ['e = y − ŷ', 'Residuo: real menos predicho', T`e_i = y_i - \hat{y}_i`, r => T`e = ${ngx(r.y)} - ${ng(r.yh)} = ${f2(r.e)}`, CY],
        e2: ['e²', 'Residuo al cuadrado', T`e_i^2`, r => T`e^2 = (${f2(r.e)})^2 = ${f2(r.e2)}`, CY]
      };
      return M[k];
    }
    const hpId = (k, st) => { const m = colMeta(k, st); return reg('Columna ' + m[0].replace(/<\/?sub>/g, ''), [[m[1], m[2], 'res']], m[4]); };
    const cp = (k, i) => { const key = k + i; if (!CPM[key]) { const st = ST, m = colMeta(k, st); CPM[key] = reg(`Par ${i + 1}: ${m[1].toLowerCase()}`, [[m[1], m[3](st.rows[i]), 'res'], k === 'dxy' ? (st.rows[i].dxy >= 0 ? 'Producto positivo: este par aporta a una relación directa.' : 'Producto negativo: este par aporta a una relación inversa.') : ''].filter(Boolean), m[4]); } return CPM[key]; };
    const totPop = (k, st) => { const m = colMeta(k, st), tot = st.rows.reduce((a, r) => a + r[k], 0); return reg('Suma de ' + m[0].replace(/<\/?sub>/g, ''), [['Se suman todos los valores', T`\sum = ${sumList(st.rows, r => ng(r[k]))} = ${f2(tot)}`, 'res'], ['dx', 'dy', 'e'].includes(k) ? 'La suma de las desviaciones respecto a la media siempre es 0 (salvo redondeo).' : ''].filter(Boolean), m[4]); };

    function fillTbl(tbl, cols, st, o = {}) {
      const lastC = cols[cols.length - 1], tot = k => st.rows.reduce((a, r) => a + r[k], 0), td = (id, inner, c = '', s = '') => `<td class="pp ${c}" ${s ? `style="${s}"` : ''} data-pop="${id}" tabindex="0" role="button">${inner}</td>`;
      tbl.querySelector('thead').innerHTML = `<tr><th>#</th><th class="cb-x">x<sub>i</sub></th><th class="cb-y">y<sub>i</sub></th>${cols.map((k, ci) => `<th class="mc pp${k === lastC ? ' last' : ''}" style="--ci:${ci}" data-pop="${hpId(k, st)}" tabindex="0" role="button">${colMeta(k, st)[0]} <i class="bi bi-question-circle"></i></th>`).join('')}</tr>`;
      tbl.querySelector('tbody').innerHTML = st.rows.map((r, i) => `<tr><td>${i + 1}</td><td class="cb-x">${fmt(r.x)}</td><td class="cb-y">${fmt(r.y)}</td>${cols.map((k, ci) => td(cp(k, i), f2(r[k]), 'mc' + (k === lastC ? ' last' : '') + (k === 'dxy' || k === 'zxy' ? (r[k] >= 0 ? ' pos' : ' neg') : ''), `--ci:${ci};--ri:${i}`)).join('')}</tr>`).join('');
      tbl.querySelector('tfoot').innerHTML = `<tr><td>Σ</td>${td(P.sx, f2(st.sx), 'cb-x')}${td(P.sy, f2(st.sy), 'cb-y')}${cols.map((k, ci) => td(totPop(k, st), f2(tot(k)), 'mc', `--ci:${ci};--ri:${st.n}`)).join('')}</tr><tr class="mean-r"><td>Media</td>${td(P.mx, f2(st.mx), 'cb-x')}${td(P.my, f2(st.my), 'cb-y')}${cols.map(() => '<td>—</td>').join('')}</tr>`;
      tbl.classList.remove('anim'); if (o.anim) { void tbl.offsetWidth; tbl.classList.add('anim'); }
    }

    const VALS = {
      cov: st => ({ std: st.Sxy / st.den, ari: st.pop ? st.sxy / st.n - st.mx * st.my : (st.sxy - st.n * st.mx * st.my) / (st.n - 1), sums: st.pop ? st.sxy / st.n - st.sx * st.sy / (st.n * st.n) : (st.sxy - st.sx * st.sy / st.n) / (st.n - 1) }),
      r: st => ({ sums: st.num / Math.sqrt(st.Dx * st.Dy), dev: st.Sxy / Math.sqrt(st.Sxx * st.Syy), cov: st.cov / (st.sdx * st.sdy), z: st.rows.reduce((a, r) => a + r.zxy, 0) / st.den }),
      m: st => ({ sums: st.num / st.Dx, dev: st.Sxy / st.Sxx, cov: st.cov / st.vx, r: st.r * st.sdy / st.sdx }),
      b: st => ({ sums: (st.sy - st.m * st.sx) / st.n, means: st.my - st.m * st.mx })
    };
    const stp = (t, h) => [t, h];
    function SPEC(sec, v, st) {
      const y = SYP(st.pop), f = fmt, n = st.n, pn = pp(P.n, n), den = st.pop ? pp(P.n, n) : pp(P.den, `${n} - 1`), denV = st.den;
      const mm = T`${y.mx} = \frac{${pp(P.sx, f2(st.sx))}}{${pn}} = ${pp(P.mx, f2(st.mx))} \qquad ${y.my} = \frac{${pp(P.sy, f2(st.sy))}}{${pn}} = ${pp(P.my, f2(st.my))}`;
      const tr = (k, g) => { const t = st.rows.map((r, i) => pp(cp(k, i), g(r))); return (t.length > 5 ? [...t.slice(0, 2), '\\cdots', t[t.length - 1]] : t).join(' + '); };
      const F = FT[sec][v](st.pop), val = VALS[sec](st)[v];
      let cols, steps, sym, valId, resLines;
      const res = (title, lines) => reg(title, lines, SC[sec]);
      if (sec === 'cov') {
        sym = y.cov;
        if (v === 'std') {
          cols = ['dx', 'dy', 'dxy'];
          steps = [stp('Hallar las medias', fd(mm)), stp('Restar la media y multiplicar (columnas de la tabla)', fd(T`\sum (x_i - ${y.mx})(y_i - ${y.my}) = ${tr('dxy', r => T`(${f2(r.dx)})(${f2(r.dy)})`)}`)), stp('Sumar los productos', fd(T`\sum = ${pp(P.Sxy, f2(st.Sxy))}`)), stp(st.pop ? 'Dividir entre N' : 'Dividir entre n − 1', fd(T`${y.cov} = \frac{${pp(P.Sxy, f2(st.Sxy))}}{${den}} = ${f(val, DEC)}`))];
        } else if (v === 'ari') {
          cols = ['xy'];
          steps = [stp('Hallar las medias', fd(mm)), stp('Multiplicar x por y en cada par y sumar', fd(T`\sum x_i y_i = ${tr('xy', r => T`(${ngx(r.x)})(${ngx(r.y)})`)} = ${pp(P.sxy, f2(st.sxy))}`)),
            st.pop ? stp('Promedio de los productos y producto de medias', fd(T`\frac{\sum xy}{N} = \frac{${f2(st.sxy)}}{${n}} = ${f2(st.sxy / n)} \qquad ${y.mx} \, ${y.my} = (${f2(st.mx)})(${f2(st.my)}) = ${f2(st.mx * st.my)}`)) : stp('Restar n · x̄ · ȳ', fd(T`n \bar{x} \bar{y} = ${n}(${f2(st.mx)})(${f2(st.my)}) = ${f2(n * st.mx * st.my)}`) + fd(T`\sum xy - n\bar{x}\bar{y} = ${f2(st.sxy)} - ${ng(n * st.mx * st.my)} = ${f2(st.sxy - n * st.mx * st.my)}`)),
            stp(st.pop ? 'Restar' : 'Dividir entre n − 1', fd(st.pop ? T`${y.cov} = ${f2(st.sxy / n)} - ${ng(st.mx * st.my)} = ${f(val, DEC)}` : T`${y.cov} = \frac{${f2(st.sxy - n * st.mx * st.my)}}{${den}} = ${f(val, DEC)}`))];
        } else {
          cols = ['xy'];
          steps = [stp('Sumas necesarias', fd(T`\sum x = ${pp(P.sx, f2(st.sx))} \quad \sum y = ${pp(P.sy, f2(st.sy))} \quad \sum xy = ${pp(P.sxy, f2(st.sxy))}`)),
            stp(st.pop ? 'Producto de sumas entre N²' : 'Producto de sumas entre n', fd(st.pop ? T`\frac{(\sum x)(\sum y)}{N^2} = \frac{(${f2(st.sx)})(${f2(st.sy)})}{${n * n}} = ${f2(st.sx * st.sy / (n * n))}` : T`\frac{(\sum x)(\sum y)}{n} = \frac{(${f2(st.sx)})(${f2(st.sy)})}{${n}} = ${f2(st.sx * st.sy / n)}`)),
            stp(st.pop ? 'Promedio de productos menos lo anterior' : 'Restar y dividir entre n − 1', fd(st.pop ? T`${y.cov} = ${f2(st.sxy / n)} - ${ng(st.sx * st.sy / (n * n))} = ${f(val, DEC)}` : T`${y.cov} = \frac{${f2(st.sxy)} - ${ng(st.sx * st.sy / n)}}{${den}} = ${f(val, DEC)}`))];
        }
        valId = res('Resultado de la covarianza', [['Valor sin redondear', T`${y.cov} = ${f(val, 6)}`], ['A 2 decimales', T`${y.cov} = ${f2(val)}`, 'res']]);
      } else if (sec === 'r') {
        sym = 'r';
        if (v === 'sums') {
          cols = ['xy', 'x2', 'y2'];
          steps = [stp('Numerador: nΣxy − (Σx)(Σy)', fd(T`${pn}(${pp(P.sxy, f2(st.sxy))}) - (${pp(P.sx, f2(st.sx))})(${pp(P.sy, f2(st.sy))}) = ${pp(P.num, f2(st.num))}`)), stp('Primer radicando (x)', fd(T`${pn}(${pp(P.sx2, f2(st.sx2))}) - (${pp(P.sx, f2(st.sx))})^2 = ${pp(P.Dx, f2(st.Dx))}`)), stp('Segundo radicando (y)', fd(T`${pn}(${pp(P.sy2, f2(st.sy2))}) - (${pp(P.sy, f2(st.sy))})^2 = ${pp(P.Dy, f2(st.Dy))}`)),
            stp('Multiplicar, sacar la raíz y dividir', fd(T`r = \frac{${f2(st.num)}}{\sqrt{\left[${f2(st.Dx)}\right]\left[${f2(st.Dy)}\right]}} = \frac{${f2(st.num)}}{\sqrt{${f2(st.Dx * st.Dy)}}} = \frac{${f2(st.num)}}{${f2(Math.sqrt(st.Dx * st.Dy))}} = ${f(val, DEC)}`))];
        } else if (v === 'dev') {
          cols = ['dx', 'dy', 'dxy', 'dx2', 'dy2'];
          steps = [stp('Hallar las medias', fd(mm)), stp('Calcular Sxy, Sxx y Syy (sumar las columnas de la tabla)', fd(T`S_{xy} = \sum (x-\bar{x})(y-\bar{y}) = ${pp(P.Sxy, f2(st.Sxy))}`) + fd(T`S_{xx} = \sum (x-\bar{x})^2 = ${pp(P.Sxx, f2(st.Sxx))}`) + fd(T`S_{yy} = \sum (y-\bar{y})^2 = ${pp(P.Syy, f2(st.Syy))}`)),
            stp('Multiplicar Sxx · Syy y sacar la raíz', fd(T`\sqrt{S_{xx} \cdot S_{yy}} = \sqrt{\left[${f2(st.Sxx)}\right]\left[${f2(st.Syy)}\right]} = \sqrt{${f2(st.Sxx * st.Syy)}} = ${f2(Math.sqrt(st.Sxx * st.Syy))}`)), stp('Dividir Sxy entre la raíz', fd(T`r = \frac{S_{xy}}{\sqrt{S_{xx} \cdot S_{yy}}} = \frac{${f2(st.Sxy)}}{${f2(Math.sqrt(st.Sxx * st.Syy))}} = ${f(val, DEC)}`))];
        } else if (v === 'cov') {
          cols = ['dx2', 'dy2', 'dxy'];
          steps = [stp('Covarianza', fd(T`${y.cov} = \frac{${pp(P.Sxy, f2(st.Sxy))}}{${den}} = ${pp(P.cov, f2(st.cov))}`)), stp('Desviaciones estándar', fd(T`${y.sx} = \sqrt{\frac{${pp(P.Sxx, f2(st.Sxx))}}{${denV}}} = ${pp(P.sdx, f2(st.sdx))} \qquad ${y.sy} = \sqrt{\frac{${pp(P.Syy, f2(st.Syy))}}{${denV}}} = ${pp(P.sdy, f2(st.sdy))}`)),
            stp('Dividir la covarianza entre el producto', fd(T`r = \frac{${f2(st.cov)}}{(${f2(st.sdx)})(${f2(st.sdy)})} = \frac{${f2(st.cov)}}{${f2(st.sdx * st.sdy)}} = ${f(val, DEC)}`))];
        } else {
          cols = ['dx', 'dy', 'zx', 'zy', 'zxy'];
          steps = [stp('Desviaciones estándar', fd(T`${y.sx} = ${pp(P.sdx, f2(st.sdx))} \qquad ${y.sy} = ${pp(P.sdy, f2(st.sdy))}`)), stp('Estandarizar cada dato (columnas z)', fd(T`z_x = \frac{x_i - \bar{x}}{${y.sx}} \qquad z_y = \frac{y_i - \bar{y}}{${y.sy}}`)), stp('Multiplicar z_x · z_y y sumar', fd(T`\sum z_x z_y = ${tr('zxy', r => f2(r.zxy))} = ${f2(st.rows.reduce((a, r) => a + r.zxy, 0))}`)), stp(st.pop ? 'Dividir entre N' : 'Dividir entre n − 1', fd(T`r = \frac{${f2(st.rows.reduce((a, r) => a + r.zxy, 0))}}{${den}} = ${f(val, DEC)}`))];
        }
        valId = res('Resultado de r', [['Valor sin redondear', T`r = ${f(val, 6)}`], ['A 2 decimales', T`r = ${f2(val)}`, 'res']]);
      } else if (sec === 'm') {
        sym = 'm';
        if (v === 'sums') {
          cols = ['xy', 'x2'];
          steps = [stp('Numerador: nΣxy − (Σx)(Σy)', fd(T`${pn}(${pp(P.sxy, f2(st.sxy))}) - (${pp(P.sx, f2(st.sx))})(${pp(P.sy, f2(st.sy))}) = ${pp(P.num, f2(st.num))}`)), stp('Denominador: nΣx² − (Σx)²', fd(T`${pn}(${pp(P.sx2, f2(st.sx2))}) - (${pp(P.sx, f2(st.sx))})^2 = ${pp(P.Dx, f2(st.Dx))}`)), stp('Dividir', fd(T`m = \frac{${f2(st.num)}}{${f2(st.Dx)}} = ${f(val, DEC)}`))];
        } else if (v === 'dev') {
          cols = ['dx', 'dy', 'dxy', 'dx2'];
          steps = [stp('Hallar las medias', fd(mm)), stp('Calcular Sxy y Sxx (sumar las columnas)', fd(T`S_{xy} = \sum (x-\bar{x})(y-\bar{y}) = ${pp(P.Sxy, f2(st.Sxy))}`) + fd(T`S_{xx} = \sum (x-\bar{x})^2 = ${pp(P.Sxx, f2(st.Sxx))}`)), stp('Dividir Sxy entre Sxx', fd(T`m = \frac{S_{xy}}{S_{xx}} = \frac{${f2(st.Sxy)}}{${f2(st.Sxx)}} = ${f(val, DEC)}`))];
        } else if (v === 'cov') {
          cols = ['dx', 'dy', 'dxy', 'dx2'];
          steps = [stp('Covarianza', fd(T`${y.cov} = \frac{${pp(P.Sxy, f2(st.Sxy))}}{${den}} = ${pp(P.cov, f2(st.cov))}`)), stp('Varianza de x', fd(T`${y.vx} = \frac{${pp(P.Sxx, f2(st.Sxx))}}{${den}} = ${pp(P.vx, f2(st.vx))}`)), stp('Dividir covarianza entre varianza', fd(T`m = \frac{${f2(st.cov)}}{${f2(st.vx)}} = ${f(val, DEC)}`))];
        } else {
          cols = ['dx2', 'dy2', 'dxy'];
          steps = [stp('Coeficiente r', fd(T`r = ${pp(P.r, f2(st.r))}`)), stp('Desviaciones estándar', fd(T`${y.sx} = ${pp(P.sdx, f2(st.sdx))} \qquad ${y.sy} = ${pp(P.sdy, f2(st.sdy))}`)), stp('Sustituir', fd(T`m = r \, \frac{${y.sy}}{${y.sx}} = (${f4(st.r)}) \frac{${f2(st.sdy)}}{${f2(st.sdx)}} = ${f(val, DEC)}`))];
        }
        valId = res('Resultado de m', [['Valor sin redondear', T`m = ${f(val, 6)}`], ['A 2 decimales', T`m = ${f2(val)}`, 'res'], val >= 0 ? 'Pendiente positiva: la recta sube.' : 'Pendiente negativa: la recta baja.']);
      } else {
        sym = 'b';
        const mId = P.m;
        if (v === 'sums') {
          cols = ['mxc', 'ymx'];
          steps = [stp('Necesitamos la pendiente', fd(T`m = ${pp(mId, f2(st.m))}`)), stp('Restar a Σy la pendiente por Σx', fd(T`\sum y - m \sum x = ${pp(P.sy, f2(st.sy))} - (${pp(mId, f2(st.m))})(${pp(P.sx, f2(st.sx))}) = ${f2(st.sy - st.m * st.sx)}`), 'Es lo mismo que sumar la columna y − m·x de la tabla.'), stp('Dividir entre n', fd(T`b = \frac{${f2(st.sy - st.m * st.sx)}}{${pn}} = ${f(val, DEC)}`))];
        } else {
          cols = ['mxc'];
          steps = [stp('Hallar las medias', fd(mm)), stp('Pendiente por la media de x', fd(T`m \, \bar{x} = (${pp(mId, f2(st.m))})(${pp(P.mx, f2(st.mx))}) = ${f2(st.m * st.mx)}`)), stp('Restar a la media de y', fd(T`b = ${f2(st.my)} - ${ng(st.m * st.mx)} = ${f(val, DEC)}`))];
        }
        valId = res('Resultado de b', [['Valor sin redondear', T`b = ${f(val, 6)}`], ['A 2 decimales', T`b = ${f2(val)}`, 'res'], 'Es el valor de Y cuando X = 0.']);
      }
      const uses = { cov: { std: 'las columnas $x_i-\\bar{x}$, $y_i-\\bar{y}$ y su producto', ari: 'la columna $x_i\\cdot y_i$ y las medias', sums: 'la columna $x_i\\cdot y_i$ y las sumas $\\sum x$, $\\sum y$' }, r: { sums: 'las sumas $\\sum x, \\sum y, \\sum xy, \\sum x^2, \\sum y^2$', dev: 'las desviaciones, sus productos y cuadrados, que al sumarse dan $S_{xy}$, $S_{xx}$ y $S_{yy}$', cov: 'la covarianza y las dos desviaciones estándar', z: 'los puntajes $z_x$, $z_y$ y su producto' }, m: { sums: 'las sumas $\\sum x, \\sum y, \\sum xy, \\sum x^2$', dev: 'las desviaciones de x y el producto con las de y', cov: 'la covarianza y la varianza de x', r: 'el coeficiente $r$ y las desviaciones estándar' }, b: { sums: 'la pendiente $m$ y las sumas $\\sum x$, $\\sum y$', means: 'la pendiente $m$ y las medias' } }[sec][v];
      return { cols, F, steps, sym, val, valId, uses, vals: VALS[sec](st) };
    }
    function renderSec(sec) {
      const st = ST, v = S.v[sec], sp = SPEC(sec, v, st), col = SC[sec], dec = sec === 'r' ? f4 : f2;
      $('#v-' + sec).innerHTML = Object.entries(VN[sec]).map(([k, [t, ic]]) => `<button class="mbtn ${k === v ? 'on' : ''}" data-sec="${sec}" data-v="${k}" style="--c:${col}"><i class="bi ${ic} me-1"></i>${t}</button>`).join('');
      const agree = Object.values(sp.vals).every(q => Math.abs(q - sp.val) < 1e-7);
      $('#x-' + sec).innerHTML = `<div class="table-responsive rounded-3 border mb-3" id="w-${sec}" style="--mc:${col}"><table class="table table-bordered freq-table mb-0" id="t-${sec}"><thead></thead><tbody></tbody><tfoot></tfoot></table></div>
        <div class="row g-3"><div class="col-lg-5"><div class="small fw-bold text-muted">Fórmula</div><div class="formula-card" style="border-color:${col}">${sp.F.map(fd).join('')}</div>
          <div class="usebox mt-2" style="--c:${col}"><strong>De la tabla usamos:</strong> ${sp.uses}.</div>
          <div class="calc-screen mt-3" style="--c:${col}">${fi(T`${sp.sym} = ${pp(sp.valId, dec(sp.val))}`)}</div>
          <div class="cmp-chips">${Object.entries(sp.vals).map(([k, q]) => `<span class="cmp-chip ${k === v ? 'on' : ''}">${VN[sec][k][0]}: <b>${dec(q)}</b></span>`).join('')}<span class="cmp-chip">${agree ? '✓ Todas las fórmulas coinciden' : '≠'}</span></div>
          ${sec === 'r' ? `<div class="strength mt-2">${['Muy débil', 'Débil', 'Moderada', 'Fuerte', 'Muy fuerte'].map((t, i) => `<span class="${interp(st.r)[2] === i ? 'on' : ''}" style="--c:${['#868e96', '#e8590c', '#f08c00', '#2f9e44', '#1864ab'][i]}">${t}</span>`).join('')}</div><div class="small">${isFinite(st.r) ? `Correlación <strong>${st.r >= 0 ? 'positiva' : 'negativa'}</strong> ${interp(st.r)[0].toLowerCase()}.` : ''}</div>` : ''}</div>
        <div class="col-lg-7"><div class="small fw-bold text-muted">Paso a paso <span class="fw-normal">(toca cualquier número)</span></div>${sp.steps.map(([t, h, nt], i) => `<div class="sstep" style="--i:${i};--sc:${col}"><div class="sn">${i + 1}</div><div class="sb"><div class="st">${t}</div>${h}${nt ? `<div class="sx">${nt}</div>` : ''}</div></div>`).join('')}</div></div>`;
      fillTbl($('#t-' + sec), sp.cols, st, { anim: ANIM.has(sec) }); ANIM.delete(sec);
    }

    function niceTicks(lo, hi, cnt = 6) {
      const span = (hi - lo) || 1, raw = span / cnt, p = Math.pow(10, Math.floor(Math.log10(raw))), q = raw / p, step = (q <= 1 ? 1 : q <= 2 ? 2 : q <= 5 ? 5 : 10) * p;
      const a = Math.floor(lo / step + 1e-9) * step, out = [];
      for (let v = a; v <= hi + step * 1e-9; v += step) out.push(+v.toFixed(10));
      if (out[out.length - 1] < hi) out.push(+(out[out.length - 1] + step).toFixed(10));
      return { ticks: out, lo: out[0], hi: out[out.length - 1] };
    }
    function scatter(id, o = {}) {
      const st = ST, W = 560, H = 380, ml = 54, mr = 18, mt = 16, mb = 46, el = $('#' + id);
      const pv = o.px != null && isFinite(o.px) ? o.px : null, yhp = pv != null ? st.m * pv + st.b : null;
      const pad = a => { const lo = Math.min(...a), hi = Math.max(...a), s = (hi - lo) || 1; return [lo - s * .06, hi + s * .06]; };
      const [xl, xh] = pad(st.x.concat(pv != null ? [pv] : [])), [yl, yh] = pad(st.y.concat(yhp != null ? [yhp] : []));
      const NX = niceTicks(xl, xh), NY = niceTicks(yl, yh);
      const sx = v => ml + (v - NX.lo) / (NX.hi - NX.lo) * (W - ml - mr), sy = v => H - mb - (v - NY.lo) / (NY.hi - NY.lo) * (H - mt - mb);
      let s = `<svg viewBox="0 0 ${W} ${H}" class="${o.anim ? '' : 'noanim'}" role="img" aria-label="Diagrama de dispersión"><defs><clipPath id="clip-${id}"><rect x="${ml}" y="${mt}" width="${W - ml - mr}" height="${H - mt - mb}"/></clipPath></defs>`;
      NY.ticks.forEach(t => { s += `<line x1="${ml}" x2="${W - mr}" y1="${sy(t)}" y2="${sy(t)}" stroke="#e9ecef"/><text x="${ml - 8}" y="${sy(t) + 4}" text-anchor="end" font-size="11" fill="#64748b">${fmt(t, 2)}</text>`; });
      NX.ticks.forEach(t => { s += `<line y1="${mt}" y2="${H - mb}" x1="${sx(t)}" x2="${sx(t)}" stroke="#f1f3f5"/><text x="${sx(t)}" y="${H - mb + 16}" text-anchor="middle" font-size="11" fill="#64748b">${fmt(t, 2)}</text>`; });
      s += `<line x1="${ml}" x2="${W - mr}" y1="${H - mb}" y2="${H - mb}" stroke="#334155" stroke-width="1.6"/><line x1="${ml}" x2="${ml}" y1="${mt}" y2="${H - mb}" stroke="#334155" stroke-width="1.6"/>`;
      s += `<text x="${(ml + W - mr) / 2}" y="${H - 8}" text-anchor="middle" font-size="13" font-weight="700" fill="${CX}">X</text><text transform="translate(14 ${(mt + H - mb) / 2}) rotate(-90)" text-anchor="middle" font-size="13" font-weight="700" fill="${CY}">Y</text>`;
      const n = st.n, d0 = n * .07 + .3;
      if (o.means) s += `<g clip-path="url(#clip-${id})" class="sc-fade" style="--d:.2s"><line x1="${sx(st.mx)}" x2="${sx(st.mx)}" y1="${mt}" y2="${H - mb}" stroke="${CX}" stroke-width="1.6" stroke-dasharray="6 5"/><line x1="${ml}" x2="${W - mr}" y1="${sy(st.my)}" y2="${sy(st.my)}" stroke="${CY}" stroke-width="1.6" stroke-dasharray="6 5"/></g><text class="sc-fade" style="--d:.3s" x="${sx(st.mx) + 4}" y="${mt + 11}" font-size="11" font-weight="700" fill="${CX}">x̄ = ${fmt(st.mx, 2)}</text><text class="sc-fade" style="--d:.3s" x="${W - mr - 4}" y="${sy(st.my) - 5}" text-anchor="end" font-size="11" font-weight="700" fill="${CY}">ȳ = ${fmt(st.my, 2)}</text>`;
      if (o.res) st.rows.forEach((r, i) => { s += `<line class="sc-res" style="--d:${d0 + 1.2 + i * .05}s" x1="${sx(r.x)}" x2="${sx(r.x)}" y1="${sy(r.y)}" y2="${sy(r.yh)}" stroke="${r.e >= 0 ? CB : CM}" stroke-width="2.4"><title>e = ${f2(r.e)}</title></line>`; });
      if (o.line && isFinite(st.m)) s += `<g clip-path="url(#clip-${id})"><path class="sc-line" pathLength="1" style="--d:${d0}s" d="M${sx(NX.lo)} ${sy(st.m * NX.lo + st.b)} L${sx(NX.hi)} ${sy(st.m * NX.hi + st.b)}" stroke="${CM}" stroke-width="3" stroke-linecap="round"/></g>`;
      st.rows.forEach((r, i) => { s += `<circle class="sc-pt" style="--d:${.1 + i * .07}s" cx="${sx(r.x)}" cy="${sy(r.y)}" r="6.5" fill="${CX}" stroke="#fff" stroke-width="2"><title>(${fmt(r.x)}, ${fmt(r.y)})</title></circle>`; });
      if (pv != null) { const inR = pv >= Math.min(...st.x) && pv <= Math.max(...st.x), c = inR ? CB : '#f08c00'; s += `<g class="sc-fade" style="--d:.3s"><line x1="${sx(pv)}" x2="${sx(pv)}" y1="${H - mb}" y2="${sy(yhp)}" stroke="${c}" stroke-dasharray="4 4" stroke-width="1.8"/><line x1="${ml}" x2="${sx(pv)}" y1="${sy(yhp)}" y2="${sy(yhp)}" stroke="${c}" stroke-dasharray="4 4" stroke-width="1.8"/><path d="M${sx(pv)} ${sy(yhp) - 9} l9 9 l-9 9 l-9 -9z" fill="${c}" stroke="#fff" stroke-width="2"><title>ŷ = ${f2(yhp)}</title></path></g>`; }
      el.innerHTML = s + '</svg>';
    }
    const drawSc2 = anim => scatter('sc2', { means: $('#g-mean').checked, line: $('#g-line').checked, res: $('#g-res').checked, px: S.px !== '' && isFinite(parseFloat(S.px)) ? parseFloat(S.px) : null, anim: anim !== false });

    const escA = t => String(t).replace(/"/g, '&quot;');
    function renderDataBody() {
      const t = $('#d-tbl');
      t.querySelector('thead').innerHTML = '<tr><th>#</th><th class="cb-x">x<sub>i</sub></th><th class="cb-y">y<sub>i</sub></th></tr>';
      t.querySelector('tbody').innerHTML = S.xs.map((x, i) => `<tr><td>${i + 1}</td><td class="cb-x"><input class="d-in" data-ax="x" data-i="${i}" inputmode="decimal" value="${escA(x)}" aria-label="x ${i + 1}"></td><td class="cb-y"><input class="d-in" data-ax="y" data-i="${i}" inputmode="decimal" value="${escA(S.ys[i])}" aria-label="y ${i + 1}"></td></tr>`).join('');
    }
    function renderDataFoot() {
      const st = ST, td = (id, v, c) => `<td class="pp ${c}" data-pop="${id}" tabindex="0" role="button">${v}</td>`;
      $('#d-tbl').querySelector('tfoot').innerHTML = `<tr><td>Σ</td>${td(P.sx, f2(st.sx), 'cb-x')}${td(P.sy, f2(st.sy), 'cb-y')}</tr><tr class="mean-r"><td>Media</td>${td(P.mx, f2(st.mx), 'cb-x')}${td(P.my, f2(st.my), 'cb-y')}</tr>`;
    }
    function renderSums() {
      const st = ST, c = (id, tex, col) => `<span class="vchip pp" style="--c:${col}" data-pop="${id}" tabindex="0" role="button">${fi(tex)}</span>`;
      $('#sums').innerHTML = [c(P.n, T`n = ${st.n}`, CN), c(P.sx, T`\sum x = ${f2(st.sx)}`, CX), c(P.sy, T`\sum y = ${f2(st.sy)}`, CY), c(P.sxy, T`\sum xy = ${f2(st.sxy)}`, CR), c(P.sx2, T`\sum x^2 = ${f2(st.sx2)}`, CX), c(P.sy2, T`\sum y^2 = ${f2(st.sy2)}`, CY), c(P.mx, T`\bar{x} = ${f2(st.mx)}`, CX), c(P.my, T`\bar{y} = ${f2(st.my)}`, CY)].join('');
    }

    function renderPred() {
      const st = ST, v = parseFloat(String(S.px).replace(',', '.')), box = $('#pred');
      if (S.px === '' || !isFinite(v)) { box.innerHTML = '<div class="small text-muted">Escribe un valor de $x$ para ver el punto en la gráfica.</div>'; math(box); return; }
      const yh = st.m * v + st.b, inR = v >= Math.min(...st.x) && v <= Math.max(...st.x);
      const id = reg('Valor predicho ŷ', [['Se sustituye x en la recta', T`\hat{y} = m x + b = ${ng(st.m)}(${ngx(v)}) + ${ng(st.b)} = ${f2(yh)}`, 'res']], CB);
      box.innerHTML = `<div class="calc-screen" style="--c:${CB}">${fi(T`\hat{y} = ${f2(st.m)}(${ngx(v)}) + ${ng(st.b)} = ${pp(id, f2(yh))}`)}</div>${inR ? '<div class="small text-success mt-1"><i class="bi bi-check-circle-fill me-1"></i>x está dentro del rango de tus datos (interpolación).</div>' : '<div class="small text-warning-emphasis mt-1"><i class="bi bi-exclamation-triangle-fill me-1"></i>x está fuera del rango de tus datos: es una extrapolación y puede ser poco confiable.</div>'}`;
      initPops(box);
    }
    function renderS6(anim) {
      const st = ST, it = interp(st.r), c = (id, l, v, sub, col) => `<div class="col-6 col-md"><div class="tile pp" style="--c:${col}" data-pop="${id}" tabindex="0" role="button"><div class="tl">${l}</div><div class="tv">${v}</div><div class="ts">${sub}</div></div></div>`;
      const r2id = reg('Coeficiente de determinación', [['Se eleva r al cuadrado', T`r^2 = (${ng(st.r)})^2 = ${f4(st.r2)}`, 'res'], `Aproximadamente el ${fmt(st.r2 * 100, 1)} % de la variación de Y se explica por X.`], CR);
      const bid = reg('Ordenada al origen b', [['Valor sin redondear', T`b = ${fmt(st.b, 6)}`], ['A 2 decimales', T`b = ${f2(st.b)}`, 'res']], CB);
      $('#tiles').innerHTML = c(P.r, 'r de Pearson', f4(st.r), it[0], CR) + c(r2id, 'r²', f4(st.r2), `${fmt(st.r2 * 100, 1)} % explicado`, '#845ef7') + c(P.m, 'Pendiente m', f2(st.m), st.m >= 0 ? 'la recta sube' : 'la recta baja', CM) + c(bid, 'Ordenada b', f2(st.b), 'Y cuando X = 0', CB) + c(P.cov, st.pop ? 'σxy' : 'sxy', f2(st.cov), st.cov >= 0 ? 'relación directa' : 'relación inversa', CC);
      $('#eq').innerHTML = fd(T`Y = \textcolor{#ff8787}{m}\,x + \textcolor{#69db7c}{b}`) + fd(T`Y = \textcolor{#ff8787}{${f2(st.m)}}\,x ${st.b >= 0 ? '+' : '-'} \textcolor{#69db7c}{${f2(Math.abs(st.b))}}`);
      $('#interp').innerHTML = `<strong style="color:${it[1]}"><i class="bi bi-lightbulb-fill me-1"></i>Interpretación</strong><br>Hay una correlación <strong>${st.r >= 0 ? 'positiva' : 'negativa'}</strong> <strong style="color:${it[1]}">${it[0].toLowerCase()}</strong> ($r = ${f2(st.r)}$). Por cada unidad que aumenta $x$, la recta predice que $y$ ${st.m >= 0 ? 'aumenta' : 'disminuye'} ${f2(Math.abs(st.m))}. El modelo explica ${fmt(st.r2 * 100, 1)} % de la variación de $y$. <span class="text-muted">Correlación no implica causalidad.</span>`;
      drawSc2(anim);
      renderPred();
      const w = $('#w-reg'); w.style.setProperty('--mc', CB); fillTbl($('#t-reg'), ['yh', 'e', 'e2'], st, { anim: !!anim });
    }

    function renderForm() {
      const popDep = (sec, v) => sec === 'cov' || (sec === 'r' && (v === 'cov' || v === 'z')) || (sec === 'm' && (v === 'cov' || v === 'r'));
      let h = '<p class="small text-muted">Cada fórmula se calcula con las mismas columnas de la página; «Muestra» divide entre $n-1$ y «Población» entre $N$. Las fórmulas marcadas con <i class="bi bi-star-fill text-warning"></i> son las de tu hoja.</p>';
      ['cov', 'r', 'm', 'b'].forEach((sec, k) => {
        h += `<div class="sheet-title" style="color:${SC[sec]}">${k + 1}. ${SECN[sec]}</div>`;
        Object.keys(VN[sec]).forEach(v => {
          const modes = popDep(sec, v) ? [false, true] : [null], mine = VN[sec][v][0].includes('tu fórmula');
          h += `<div class="small fw-bold mt-2" style="color:${SC[sec]}"><i class="bi ${VN[sec][v][1]} me-1"></i>${VN[sec][v][0]} ${mine ? '<i class="bi bi-star-fill text-warning"></i>' : ''}</div><table class="form-tbl">` + modes.map(p => `<tr class="${p === true ? 'vp' : p === false ? 'vm' : ''}"><td class="fl"><span class="badge-v">${p === null ? 'General' : p ? 'Población' : 'Muestra'}</span><div class="mt-3">${FT[sec][v](!!p).map(fd).join('')}</div></td><td class="fr2"><div class="dw">Donde:</div>${legRows(LK[sec][v](!!p))}</td></tr>`).join('') + '</table>';
        });
      });
      const aux = [
        ['Media', T`\bar{x} = \frac{\sum x}{n} \qquad \bar{y} = \frac{\sum y}{n}`, ['xb', 'yb', 'sx', 'sy', 'n']],
        ['Desviación estándar muestral', T`s_x = \sqrt{\frac{\sum (x_i - \bar{x})^2}{n - 1}} \qquad s_y = \sqrt{\frac{\sum (y_i - \bar{y})^2}{n - 1}}`, ['sdx', 'sdy', 'x', 'y', 'xb', 'yb', 'n1']],
        ['Puntaje z', T`z_x = \frac{x_i - \bar{x}}{s_x} \qquad z_y = \frac{y_i - \bar{y}}{s_y}`, ['zx', 'zy', 'x', 'y', 'xb', 'yb', 'sdx', 'sdy']],
        ['Coeficiente de determinación', T`r^2 = (r)^2`, ['r2', 'r']],
        ['Valor predicho y residuo', T`\hat{y} = m x + b \qquad e_i = y_i - \hat{y}_i`, ['yh', 'e', 'm', 'b', 'y']]
      ];
      h += '<div class="sheet-title" style="color:#495057">Fórmulas auxiliares</div><table class="form-tbl">' + aux.map(([t, f, ks]) => `<tr><td class="fl"><span class="badge-v">${t}</span><div class="mt-3">${fd(f)}</div></td><td class="fr2"><div class="dw">Donde:</div>${legRows(ks)}</td></tr>`).join('') + '</table>';
      $('#form-wrap').innerHTML = h; math($('#form-wrap'));
    }

    const TABS = [['fund', 'Fundamentos', 'bi-book', '#0b7285'], ['cov', 'Covarianza', 'bi-bullseye', CC], ['r', 'Pearson', 'bi-link-45deg', CR], ['ls', 'Mínimos cuadrados', 'bi-graph-up', CM], ['int', 'Interpretación y cuidados', 'bi-lightbulb', '#f08c00']];
    const card = (c, title, body) => `<div class="theo-card" style="--c:${c}"><h6>${title}</h6>${body}</div>`;
    function theoHtml(tab) {
      const st = ST && isFinite(ST.r) ? ST : null, live = (c, t) => st ? `<div class="box" style="--c:${c}"><strong><i class="bi bi-pc-display me-1"></i>Con tus datos:</strong> ${t}</div>` : '';
      if (tab === 'fund') return card('#0b7285', '¿Qué estudia la correlación?', String.raw`<p>La <strong>correlación lineal</strong> mide qué tan bien se parece la nube de puntos $(x_i, y_i)$ a una <em>recta</em> y en qué sentido va: hacia arriba (directa) o hacia abajo (inversa). El <strong>diagrama de dispersión</strong> es siempre el primer paso.</p><ul><li><strong>Variable independiente $X$:</strong> la que se usa para explicar o predecir.</li><li><strong>Variable dependiente $Y$:</strong> la que se quiere explicar o predecir.</li><li><strong>Muestra o población:</strong> los estadísticos (letras latinas: $r$, $s_{xy}$, $s_x$) se calculan con una muestra; los parámetros (letras griegas: ρ, σ<sub>xy</sub>, σ<sub>x</sub>) con toda la población.</li></ul>`)
        + card('#1c7ed6', 'Ruta de cálculo que sigue esta página', String.raw`<ol><li><strong>Covarianza</strong> $s_{xy}$: mide cómo varían juntas $X$ y $Y$ (depende de las unidades).</li><li><strong>Coeficiente de Pearson</strong> $r$: covarianza sin unidades, siempre entre $-1$ y $1$.</li><li><strong>Pendiente</strong> $m$: cuánto cambia $Y$ por cada unidad de $X$.</li><li><strong>Ordenada</strong> $b$: valor de $Y$ cuando $X = 0$.</li><li><strong>Recta</strong> $Y = mx + b$ para predecir y analizar residuos.</li></ol>`)
        + card('#e8590c', 'Supuestos del modelo lineal', String.raw`<ul><li>La relación entre $X$ y $Y$ es aproximadamente <em>lineal</em>.</li><li>Los datos son <em>pares</em> $(x_i, y_i)$ medidos en la misma unidad de observación.</li><li>Hay variación en ambas variables ($\sum (x-\bar{x})^2 > 0$ y $\sum (y-\bar{y})^2 > 0$); si todos los $x$ son iguales no se puede trazar la recta.</li><li>Sin valores atípicos extremos que dominen el resultado.</li></ul>`);
      if (tab === 'cov') return card(CC, 'Definición de covarianza', String.raw`<p>La covarianza es el promedio del producto de las desviaciones de cada variable respecto a su media:</p><div class="box">$$s_{xy} = \frac{\sum_{i=1}^{n} (x_i - \bar{x})(y_i - \bar{y})}{n - 1} \qquad σ_{xy} = \frac{\sum_{i=1}^{N} (x_i - μ_x)(y_i - μ_y)}{N}$$</div><p>Se divide entre $n-1$ en muestras (corrección de Bessel: se usaron $\bar{x}$ y $\bar{y}$ estimadas con los mismos datos) y entre $N$ en poblaciones.</p><ul><li><strong>$s_{xy} > 0$:</strong> cuando $x$ está sobre su media, $y$ tiende a estar sobre la suya: relación <em>directa</em>.</li><li><strong>$s_{xy} < 0$:</strong> relación <em>inversa</em>.</li><li><strong>$s_{xy} \approx 0$:</strong> no hay relación <em>lineal</em>.</li><li>Sus unidades son (unidades de $X$) × (unidades de $Y$), por eso su tamaño no dice si la relación es fuerte: de ahí nace $r$.</li></ul>`)
        + card('#7048e8', 'Teorema (fórmula aritmética o de cálculo)', String.raw`<div class="box">$$\sum (x_i - \bar{x})(y_i - \bar{y}) = \sum x_i y_i - n\,\bar{x}\,\bar{y} = \sum xy - \frac{(\sum x)(\sum y)}{n}$$</div><p class="pf"><strong>Demostración.</strong> Se desarrolla el producto y se suma término a término:</p><div class="box pf">$$\sum (x_i y_i - x_i \bar{y} - \bar{x} y_i + \bar{x}\bar{y}) = \sum x_i y_i - \bar{y} \sum x_i - \bar{x} \sum y_i + n\bar{x}\bar{y}$$</div><p class="pf">Como $\sum x_i = n\bar{x}$ y $\sum y_i = n\bar{y}$, queda $\sum xy - n\bar{x}\bar{y} - n\bar{x}\bar{y} + n\bar{x}\bar{y} = \sum xy - n\bar{x}\bar{y}$. Y como $n\bar{x}\bar{y} = \frac{(\sum x)(\sum y)}{n}$ se obtiene la tercera forma. ∎</p><p class="pf">En población equivale a $σ_{xy} = \dfrac{\sum xy}{N} - μ_x μ_y$, que es $E[XY] - E[X]E[Y]$.</p>`) + live(CC, st ? `$\\sum (x-\\bar{x})(y-\\bar{y}) = ${f2(st.Sxy)}$ y $\\sum xy - \\frac{(\\sum x)(\\sum y)}{n} = ${f2(st.sxy - st.sx * st.sy / st.n)}$: son iguales.` : '')
        + card('#1864ab', '¿Por qué la covarianza aparece con las medias?', String.raw`<p>La covarianza se define como el promedio del producto de las desviaciones respecto a las <strong>medias</strong>:</p><div class="box">$$Cov(X,Y) = E[(X - μ_x)(Y - μ_y)]$$</div><p>Cada término mide <em>hacia dónde se aleja cada observación de su centro</em>. La media es el punto de equilibrio; sin ella no hay "dirección" que medir. Por eso en la fórmula <strong>estándar</strong> aparecen las desviaciones y en la <strong>aritmética</strong> aparece restando el producto de las medias:</p><div class="box">$$Cov(X,Y) = E[XY] - E[X]E[Y] = \frac{\sum xy}{n} - \bar{x}\,\bar{y}$$</div><p>La suma de las desviaciones respecto a la media siempre es cero; la covarianza "rescata" el producto de esas desviaciones que de otro modo se cancelarían.</p>`)
        + card('#7048e8', '¿Por qué la covarianza está dentro de Pearson?', String.raw`<p>La covarianza mezcla las unidades de X y de Y (kg·cm, por ejemplo). Eso impide juzgar si un valor como 250 es "fuerte". Pearson la <strong>estandariza</strong>:</p><div class="box">$$r = \frac{Cov(X,Y)}{s_x \cdot s_y}$$</div><p>Al dividir entre el producto de las desviaciones estándar se cancelan las unidades y el resultado queda siempre entre −1 y 1. El <strong>signo</strong> de r es exactamente el signo de la covarianza (las desviaciones siempre son positivas). Pearson es covarianza normalizada; sin covarianza no existe r.</p>`)
        + card('#e03131', '¿Por qué la covarianza está dentro de la pendiente m?', String.raw`<p>La pendiente mide cuánto cambia Y por cada unidad que aumenta X. Esa razón de cambio promedio es exactamente la covarianza dividida entre la varianza de X:</p><div class="box">$$m = \frac{Cov(X,Y)}{Var(X)} = \frac{s_{xy}}{s_x^2} = \frac{S_{xy}}{S_{xx}}$$</div><ul><li>Cov &gt; 0 → X e Y crecen juntas → <strong>m &gt; 0</strong> (recta sube).</li><li>Cov &lt; 0 → X crece mientras Y baja → <strong>m &lt; 0</strong> (recta baja).</li><li>Cov = 0 → sin variación conjunta → <strong>m = 0</strong> (recta horizontal).</li></ul><p>La recta de mínimos cuadrados es, literalmente, <em>la covarianza repartida entre la varianza de X</em>. Por eso la fórmula con sumas <em>n∑xy − (∑x)(∑y)</em> sobre <em>n∑x² − (∑x)²</em> es equivalente: numerador = covarianza·n, denominador = varianza·n.</p>`)
        + card('#0c8599', '¿Para qué se calcula la covarianza?', String.raw`<ul><li><strong>Detectar variación conjunta:</strong> saber si dos variables se mueven en el mismo sentido o en sentidos opuestos.</li><li><strong>Base del coeficiente de Pearson:</strong> sin covarianza no hay r.</li><li><strong>Base de la recta de regresión:</strong> m = Cov(X,Y) / Var(X); sin covarianza no hay pendiente.</li><li><strong>Varianza de una suma:</strong> Var(X+Y) = Var(X) + Var(Y) + 2·Cov(X,Y). Fundamental en finanzas y estadística multivariante.</li><li><strong>Diversificación de portafolios:</strong> se buscan activos con covarianza baja o negativa para reducir riesgo.</li><li><strong>Matriz de covarianzas:</strong> aparece en PCA, análisis factorial, regresión múltiple y filtros de Kalman.</li><li><strong>Método de los momentos:</strong> es el momento central de orden (1,1), base de muchos estimadores.</li></ul>`)
        + card('#0c8599', 'Propiedades', String.raw`<ul><li><strong>Simétrica:</strong> $\text{Cov}(X,Y) = \text{Cov}(Y,X)$.</li><li><strong>Con ella misma:</strong> $\text{Cov}(X,X) = \text{Var}(X)$.</li><li><strong>Cambio lineal:</strong> $\text{Cov}(aX+b,\ cY+d) = ac\ \text{Cov}(X,Y)$. Sumar constantes no la cambia; multiplicar la escala sí.</li><li><strong>Suma de variables:</strong> $\text{Var}(X+Y) = \text{Var}(X) + \text{Var}(Y) + 2\,\text{Cov}(X,Y)$.</li><li><strong>Independencia:</strong> si $X$ y $Y$ son independientes, $\text{Cov} = 0$. El recíproco es falso: con $Y = X^2$ y $X$ simétrica alrededor de 0, la covarianza es 0 y aun así $Y$ depende de $X$.</li></ul>`);
      if (tab === 'r') return card(CR, 'Definición del coeficiente de Pearson', String.raw`<p>Es la covarianza «estandarizada», es decir, dividida entre las desviaciones estándar para quitar las unidades:</p><div class="box">$$r = \frac{s_{xy}}{s_x\, s_y} = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sqrt{\left[\sum (x_i - \bar{x})^2\right]\left[\sum (y_i - \bar{y})^2\right]}} = \frac{\sum z_x z_y}{n - 1}$$</div><p class="pf">Con la notación de sumas de cuadrados la fórmula estándar se escribe:</p><div class="box">$$r = \frac{S_{xy}}{\sqrt{S_{xx} \cdot S_{yy}}} \qquad m = \frac{S_{xy}}{S_{xx}}$$</div><div class="box">$$S_{xy} = \sum (x_i - \bar{x})(y_i - \bar{y}) = \sum xy - \frac{(\sum x)(\sum y)}{n}$$ $$S_{xx} = \sum (x_i - \bar{x})^2 = \sum x^2 - \frac{(\sum x)^2}{n} \qquad S_{yy} = \sum (y_i - \bar{y})^2 = \sum y^2 - \frac{(\sum y)^2}{n}$$</div><p class="pf">Las tres son sumas, no promedios: no se dividen entre $n$ ni entre $n-1$. Por eso $s_{xy} = \frac{S_{xy}}{n-1}$ y $s_x^2 = \frac{S_{xx}}{n-1}$.</p><p class="pf">Los factores $n-1$ del numerador y de las dos desviaciones estándar se cancelan: por eso $r$ vale lo mismo en muestra y en población.</p>`) 
        + card('#7048e8', 'De la forma con desviaciones a la forma con sumas (tu fórmula)', String.raw`<p class="pf">Se sustituyen $\sum (x-\bar{x})(y-\bar{y}) = \sum xy - \frac{(\sum x)(\sum y)}{n}$ y $\sum (x-\bar{x})^2 = \sum x^2 - \frac{(\sum x)^2}{n}$ (igual para $y$). Al multiplicar numerador y denominador por $n$:</p><div class="box">$$r = \frac{n\sum xy - (\sum x)(\sum y)}{\sqrt{\left[n\sum x^2 - (\sum x)^2\right]\left[n\sum y^2 - (\sum y)^2\right]}}$$</div><p class="pf">Dentro de la raíz, el producto de los dos corchetes queda multiplicado por $n^2$; al extraer la raíz sale $n$, que es justo el factor con el que se multiplicó el numerador. ∎</p>`)
        + card('#e03131', 'Teorema: −1 ≤ r ≤ 1', String.raw`<p class="pf"><strong>Demostración.</strong> Con los puntajes z, $\sum z_x^2 = n-1$ y $\sum z_y^2 = n-1$ (cada variable estandarizada tiene varianza 1). Como un cuadrado nunca es negativo:</p><div class="box">$$0 \le \sum (z_x \pm z_y)^2 = \sum z_x^2 \pm 2\sum z_x z_y + \sum z_y^2 = 2(n-1) \pm 2(n-1)\,r = 2(n-1)(1 \pm r)$$</div><p class="pf">Entonces $1 + r \ge 0$ y $1 - r \ge 0$, es decir, $-1 \le r \le 1$. ∎ (Es la desigualdad de Cauchy–Schwarz.) La igualdad ocurre solo si $z_x = \mp z_y$ en todos los pares, o sea, si <em>todos los puntos están exactamente sobre una recta</em>.</p>`) + live(CR, st ? `$\\sum z_x^2 = ${f2(st.rows.reduce((a, q) => a + q.zx * q.zx, 0))}$ y $n - 1 = ${st.n - 1}$ (o $N = ${st.n}$ si es población).` : '')
        + card('#2f9e44', 'Otras propiedades', String.raw`<ul><li><strong>Sin unidades:</strong> no cambia si se pasa de metros a centímetros.</li><li><strong>Invariancia lineal:</strong> $r(aX+b,\ cY+d) = \text{signo}(ac)\cdot r(X,Y)$.</li><li><strong>Simétrica:</strong> $r(X,Y) = r(Y,X)$.</li><li><strong>$r = 1$:</strong> recta perfecta creciente; <strong>$r = -1$:</strong> recta perfecta decreciente; <strong>$r = 0$:</strong> sin relación lineal.</li><li><strong>Prueba de significancia (opcional):</strong> para $H_0\!: ρ = 0$ se usa $t = r\sqrt{\dfrac{n-2}{1-r^2}}$ con $n-2$ grados de libertad.</li></ul>`);
      if (tab === 'ls') return card(CM, 'Método de mínimos cuadrados', String.raw`<p>Entre todas las rectas $\hat{y} = mx + b$ se elige la que hace mínima la suma de los residuos al cuadrado:</p><div class="box">$$SSE = \sum e_i^2 = \sum (y_i - m x_i - b)^2$$</div><p class="pf">Se derivan respecto a $b$ y a $m$ y se iguala a 0 (<em>ecuaciones normales</em>):</p><div class="box">$$\sum y = m \sum x + n\,b \qquad\qquad \sum xy = m \sum x^2 + b \sum x$$</div>`)
        + card(CB, 'Despeje de b (ordenada)', String.raw`<p class="pf">De la primera ecuación normal:</p><div class="box">$$b = \frac{\sum y - m \sum x}{n} = \bar{y} - m\,\bar{x}$$</div><p class="pf">Esto significa que <strong>la recta siempre pasa por el punto de las medias $(\bar{x}, \bar{y})$</strong>.</p>`)
        + card(CM, 'Despeje de m (pendiente)', String.raw`<p class="pf">Se sustituye $b$ en la segunda ecuación: $\sum xy = m\sum x^2 + \dfrac{(\sum y - m\sum x)\sum x}{n}$. Al multiplicar por $n$:</p><div class="box">$$n\sum xy = m\,n\sum x^2 + \sum x \sum y - m (\sum x)^2 \;\Rightarrow\; m = \frac{n\sum xy - (\sum x)(\sum y)}{n\sum x^2 - (\sum x)^2}$$</div><p class="pf">Formas equivalentes: $m = \dfrac{\sum (x-\bar{x})(y-\bar{y})}{\sum (x-\bar{x})^2} = \dfrac{s_{xy}}{s_x^2} = r\,\dfrac{s_y}{s_x}$. Es un mínimo porque el denominador $\sum (x-\bar{x})^2$ es positivo. ∎</p>`) + live(CM, st ? `$m = ${f4(st.m)}$ y $r\\,\\frac{s_y}{s_x} = ${f4(st.r * st.sdy / st.sdx)}$: coinciden.` : '')
        + card('#7048e8', 'Coeficiente de determinación r²', String.raw`<p class="pf">La variación total $SST = \sum (y-\bar{y})^2$ se reparte en la explicada por la recta $SSR$ y la que queda en los residuos $SSE$:</p><div class="box">$$SST = SSR + SSE \qquad r^2 = \frac{SSR}{SST} = 1 - \frac{SSE}{SST}$$</div><p class="pf">En regresión lineal simple, $r^2$ es exactamente el cuadrado de $r$ y dice qué porcentaje de la variación de $Y$ explica $X$.</p>`) + live('#7048e8', st ? `$SST = ${f2(st.Syy)}$, $SSE = ${f2(st.SSE)}$, $1 - SSE/SST = ${f4(1 - st.SSE / st.Syy)} = r^2$.` : '')
        + card('#e8590c', 'Propiedades de los residuos', String.raw`<ul><li>$\sum e_i = 0$ (los errores positivos y negativos se compensan).</li><li>$\sum x_i e_i = 0$ (los residuos no tienen relación lineal con $x$).</li><li>Residuos grandes señalan puntos mal explicados o atípicos.</li></ul>`) + live('#e8590c', st ? `$\\sum e = ${f2(st.sumE)}$.` : '');
      return card('#f08c00', 'Fuerza de la correlación (criterio usado en esta página)', String.raw`<table class="table table-sm table-bordered text-center bg-white"><thead class="table-light"><tr><th>|r|</th><th>Interpretación</th></tr></thead><tbody><tr><td>0.00 – 0.19</td><td>Muy débil o nula</td></tr><tr><td>0.20 – 0.39</td><td>Débil</td></tr><tr><td>0.40 – 0.69</td><td>Moderada</td></tr><tr><td>0.70 – 0.89</td><td>Fuerte</td></tr><tr><td>0.90 – 1.00</td><td>Muy fuerte</td></tr></tbody></table><div class="small text-muted">Los límites cambian según el área (ciencias sociales, ingeniería, medicina); úsalos como guía, no como regla fija.</div>`)
        + card('#e03131', 'Precauciones', String.raw`<ul><li><strong>Correlación no es causalidad:</strong> dos variables pueden moverse juntas por una tercera (variable de confusión) o por casualidad.</li><li><strong>Solo mide relaciones lineales:</strong> una parábola perfecta puede tener $r \approx 0$. Siempre mira el diagrama de dispersión.</li><li><strong>Valores atípicos:</strong> un solo punto extremo puede crear o destruir una correlación.</li><li><strong>Cuarteto de Anscombe:</strong> cuatro conjuntos muy distintos con casi los mismos $r$, $m$ y $b$.</li><li><strong>Extrapolar:</strong> predecir fuera del rango de $x$ observado no está respaldado por los datos.</li><li><strong>Rango restringido:</strong> si solo se observa una parte de $X$, $r$ suele verse más pequeño.</li></ul>`)
        + card('#2f9e44', '¿Qué fórmula conviene usar?', String.raw`<ul><li><strong>Con sumas:</strong> la más directa con calculadora; evita calcular medias (pero cuidado con restar números grandes).</li><li><strong>Con desviaciones:</strong> más estable numéricamente y más clara conceptualmente.</li><li><strong>Con covarianza / desviaciones estándar:</strong> útil cuando ya tienes esos valores de otros cálculos.</li><li><strong>Con puntajes z:</strong> muestra que $r$ es el promedio del producto de valores estandarizados.</li></ul><p class="pf">Todas dan el mismo resultado; la página lo comprueba en cada sección.</p>`);
    }
    function showTheo(tab) {
      tab = tab === '1' || !TABS.some(t => t[0] === tab) ? 'fund' : tab;
      $('#theo-tabs').innerHTML = TABS.map(([k, t, ic, c]) => `<li class="nav-item"><button class="nav-link ${k === tab ? 'active' : ''}" data-tab="${k}" style="${k === tab ? `background:${c}` : `color:${c}`}"><i class="bi ${ic} me-1"></i>${t}</button></li>`).join('');
      $('#theo-body').innerHTML = theoHtml(tab); math($('#theo-body'));
    }

    const validNum = v => isFinite(parseFloat(String(v).replace(',', '.')));
    function update(o = {}) {
      POPS = {}; PID = 0; hideAllPops();
      ST = stats(); buildP(ST);
      const st = ST, numsOk = S.xs.concat(S.ys).every(validNum), ok = numsOk && st.n >= 3 && st.Sxx > 0 && st.Syy > 0;
      if (o.anim) ['cov', 'r', 'm', 'b'].forEach(s => ANIM.add(s));
      $$('.seg-sw button').forEach(b => b.classList.toggle('on', (b.dataset.popMode === 'poblacion') === S.pop));
      if (o.full !== false) renderDataBody();
      renderDataFoot(); renderSums();
      scatter('sc1', { means: numsOk && st.n >= 1, anim: !!o.anim });
      $('#err').classList.toggle('d-none', ok); $('#results').classList.toggle('d-none', !ok);
      if (!ok) $('#err').innerHTML = `<i class="bi bi-exclamation-triangle-fill me-1"></i>${!numsOk ? 'Hay campos vacíos o con texto: escribe un número en cada $x$ y cada $y$.' : st.n < 3 ? 'Se necesitan al menos 3 pares de datos.' : st.Sxx <= 0 ? 'Todos los valores de $x$ son iguales: no se puede calcular la recta (hace falta variación en $x$).' : 'Todos los valores de $y$ son iguales: $r$ no está definido (hace falta variación en $y$).'}`;
      if (ok) { ['cov', 'r', 'm', 'b'].forEach(renderSec); renderS6(o.anim); }
      math(document.body); initPops();
    }

    const EX = { xs: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], ys: ['52', '55', '61', '60', '68', '72', '75', '80', '79', '88'] };
    const rnd = (a, b) => a + Math.random() * (b - a);
    function gen(kind) {
      const xs = [...Array(10)].map((_, i) => i + 1);
      const ys = xs.map(x => Math.round(kind === 'pos' ? 30 + 5 * x + rnd(-6, 6) : kind === 'neg' ? 95 - 6 * x + rnd(-6, 6) : rnd(30, 80)));
      S.xs = xs.map(String); S.ys = ys.map(String);
    }
    let tmr = null;
    document.addEventListener('input', e => {
      const t = e.target;
      if (t.classList && t.classList.contains('d-in')) { (t.dataset.ax === 'x' ? S.xs : S.ys)[+t.dataset.i] = t.value; clearTimeout(tmr); tmr = setTimeout(() => update({ full: false }), 220); }
      if (t.id === 'px') { S.px = t.value; if (ST) { renderPred(); drawSc2(false); } }
    });
    document.addEventListener('focusin', e => { if (e.target.classList && e.target.classList.contains('d-in')) e.target.select(); });
    document.addEventListener('click', e => {
      const t = e.target, vb = t.closest('[data-sec][data-v]');
      if (vb) { const sec = vb.dataset.sec; S.v[sec] = vb.dataset.v; ANIM.add(sec); hideAllPops(); renderSec(sec); math($('#x-' + sec)); initPops($('#x-' + sec)); return; }
      const pm = t.closest('[data-pop-mode]'); if (pm) { S.pop = pm.dataset.popMode === 'poblacion'; update({ anim: true }); return; }
      const fb = t.closest('[data-form]'); if (fb) { hideAllPops(); bootstrap.Modal.getOrCreateInstance($('#formModal')).show(); return; }
      const tb = t.closest('[data-theo]'); if (tb) { hideAllPops(); showTheo(tb.dataset.theo); bootstrap.Modal.getOrCreateInstance($('#theoModal')).show(); return; }
      const tt = t.closest('[data-tab]'); if (tt) { showTheo(tt.dataset.tab); return; }
      const g = t.closest('#g-ex,#g-pos,#g-neg,#g-none,#g-add,#g-del,#g-play'); if (!g) return;
      if (g.id === 'g-ex') { S.xs = EX.xs.slice(); S.ys = EX.ys.slice(); }
      else if (g.id === 'g-pos') gen('pos'); else if (g.id === 'g-neg') gen('neg'); else if (g.id === 'g-none') gen('none');
      else if (g.id === 'g-add') { if (S.xs.length >= 15) return; const lx = num(S.xs[S.xs.length - 1]) + 1, ok = ST && isFinite(ST.m); S.xs.push(String(lx)); S.ys.push(String(ok ? Math.round(ST.m * lx + ST.b + rnd(-4, 4)) : S.ys[S.ys.length - 1])); }
      else if (g.id === 'g-del') { if (S.xs.length <= 3) return; S.xs.pop(); S.ys.pop(); }
      else if (g.id === 'g-play') { ['cov', 'r', 'm', 'b'].forEach(s => ANIM.add(s)); update({ anim: true }); return; }
      update({ anim: true });
    });
    $$('.g-opt').forEach(el => el.addEventListener('change', () => ST && drawSc2(true)));
    document.addEventListener('keydown', e => { const t = e.target.closest && e.target.closest('.tile'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); t.click(); } });
    const navLinks = $$('#sec-nav a'), io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-30% 0px -60% 0px' });
    $$('section.lesson').forEach(s => io.observe(s));

    $('#hero-bars').innerHTML = [30, 48, 70, 92, 100, 80, 58, 38, 22].map((h, i) => `<span style="--h:${h}%;--i:${i}"></span>`).join('');
    AulaDatos.controls({ early: true });
    AulaDatos.link('S', S, ['xs', 'ys', 'pop', 'v', 'px']);
    renderForm();
    update({ anim: true });

    /* ============================================================
       NUEVOS MODALES: ELEMENTOS DE CORRELACIÓN Y RECTA INTERACTIVA
       ============================================================ */
    document.addEventListener('click', e => {
      const btnCorr = e.target.closest('[data-modal="correlacion"]');
      const btnRecta = e.target.closest('[data-modal="recta"]');
      if (btnCorr) { hideAllPops(); bootstrap.Modal.getOrCreateInstance(document.getElementById('correlacionModal')).show(); }
      if (btnRecta) { hideAllPops(); bootstrap.Modal.getOrCreateInstance(document.getElementById('rectaModal')).show(); }
    });

    (function initRectaInteractiva() {
      const modal = document.getElementById('rectaModal');
      if (!modal) return;
      const sliderM = document.getElementById('slider-m');
      const sliderB = document.getElementById('slider-b');
      const valM = document.getElementById('val-m');
      const valB = document.getElementById('val-b');
      const linea = document.getElementById('recta-linea');
      const puntoB = document.getElementById('punto-b');
      const labelB = document.getElementById('label-b');
      const eqText = document.getElementById('eq-text');
      const grid = document.getElementById('recta-grid');
      const X_MIN = -5, X_MAX = 10, Y_MIN = -10, Y_MAX = 10;
      const margenIzq = 40, margenDer = 15, margenSup = 15, margenInf = 50;
      const svgW = 500, svgH = 320;
      const anchoUtil = svgW - margenIzq - margenDer;
      const altoUtil = svgH - margenSup - margenInf;
      const dataToPxX = x => margenIzq + ((x - X_MIN) / (X_MAX - X_MIN)) * anchoUtil;
      const dataToPxY = y => margenSup + altoUtil - ((y - Y_MIN) / (Y_MAX - Y_MIN)) * altoUtil;

      function dibujarCuadricula() {
        if (!grid) return;
        let html = '';
        for (let x = Math.ceil(X_MIN); x <= X_MAX; x++) {
          const px = dataToPxX(x);
          html += `<line class="grid-line" x1="${px}" y1="${margenSup}" x2="${px}" y2="${svgH - margenInf}" opacity=".35"/>`;
        }
        for (let y = Math.ceil(Y_MIN); y <= Y_MAX; y++) {
          const py = dataToPxY(y);
          html += `<line class="grid-line" x1="${margenIzq}" y1="${py}" x2="${svgW - margenDer}" y2="${py}" opacity=".35"/>`;
        }
        for (let x = -4; x <= 10; x += 2) {
          if (x === 0) continue;
          html += `<text x="${dataToPxX(x)}" y="${svgH - margenInf + 14}" text-anchor="middle" font-size="10" fill="#64748b">${x}</text>`;
        }
        for (let y = -10; y <= 10; y += 5) {
          if (y === 0) continue;
          html += `<text x="${margenIzq - 6}" y="${dataToPxY(y) + 3}" text-anchor="end" font-size="10" fill="#64748b">${y}</text>`;
        }
        grid.innerHTML = html;
      }

      function actualizarRecta() {
        const m = parseFloat(sliderM.value);
        const b = parseFloat(sliderB.value);
        valM.textContent = m.toFixed(2);
        valB.textContent = b.toFixed(2);
        eqText.textContent = `Y = ${m.toFixed(2)}·X ${b >= 0 ? '+' : '−'} ${Math.abs(b).toFixed(2)}`;
        const x1 = X_MIN, y1 = m * x1 + b;
        const x2 = X_MAX, y2 = m * x2 + b;
        linea.setAttribute('x1', dataToPxX(x1));
        linea.setAttribute('y1', dataToPxY(y1));
        linea.setAttribute('x2', dataToPxX(x2));
        linea.setAttribute('y2', dataToPxY(y2));
        const pxB = dataToPxX(0);
        const pyB = dataToPxY(b);
        puntoB.setAttribute('cx', pxB);
        puntoB.setAttribute('cy', pyB);
        labelB.setAttribute('x', pxB + 8);
        labelB.setAttribute('y', pyB - 8);
        labelB.textContent = `(0, ${b.toFixed(2)})`;
      }

      sliderM.addEventListener('input', actualizarRecta);
      sliderB.addEventListener('input', actualizarRecta);
      document.getElementById('reset-recta')?.addEventListener('click', () => {
        sliderM.value = 1;
        sliderB.value = 0;
        actualizarRecta();
      });
      modal.addEventListener('shown.bs.modal', () => {
        dibujarCuadricula();
        actualizarRecta();
      });
      dibujarCuadricula();
      actualizarRecta();
    })();

    /* ============================================================
       FIX: mantener el nav de secciones pegado al scroll
       ============================================================ */
    (function fixSecNav() {
      const nav = document.getElementById('sec-nav');
      if (!nav) return;
      function computeTop() {
        const fixed = document.getElementById('site-header') || document.querySelector('.app-navbar, .navbar.fixed-top, header.fixed-top');   /* SITIO: el header del sitio es sticky */
        let offset = 0;
        if (fixed) {
          const s = getComputedStyle(fixed);
          if (s.position === 'fixed' || s.position === 'sticky') {
            offset = Math.round(fixed.getBoundingClientRect().height);
          }
        }
        nav.style.top = 'var(--header-h, ' + offset + 'px)';   /* 0 cuando en celular el header se oculta al desplazarse */
        document.documentElement.style.setProperty('--sec-nav-h', nav.offsetHeight + 'px');
      }
      computeTop();
      window.addEventListener('resize', computeTop, { passive: true });
      window.addEventListener('load', computeTop, { once: true });
      let ticking = false;
      window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const topOffset = parseFloat(getComputedStyle(nav).top) || 0;
          nav.classList.toggle('is-stuck', nav.getBoundingClientRect().top <= topOffset + 1);
          ticking = false;
        });
      }, { passive: true });
    })();
