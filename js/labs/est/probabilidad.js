/* Código de la página Aula «probabilidad» del autor (separado por tools/separar_aula_est.py).
   Ajustes para el sitio marcados con «SITIO». */
window.AulaDatos||(window.AulaDatos={link(){},controls(){},dirty(){}});


    const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
    const T = String.raw;
    const escH = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    function math(root) {
      root = root || document.body;
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue.includes('$') && !n.parentElement.closest('.cx,script,style,textarea,input,code') ? 1 : 2 }), nodes = [];
      while (w.nextNode()) nodes.push(w.currentNode);
      nodes.forEach(n => { const t = n.nodeValue, re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g; let m, at = 0, html = '', found = false;
        while ((m = re.exec(t))) { found = true; html += escH(t.slice(at, m.index)) + (m[1] !== undefined ? `<div class="cx d">${fx(m[1])}</div>` : `<span class="cx">${fx(m[2])}</span>`); at = re.lastIndex; }
        if (!found) return; html += escH(t.slice(at)); const sp = document.createElement('span'); sp.innerHTML = html; n.replaceWith(...sp.childNodes); });
    }
        /*FX*/
    /* ---- Renderizador estilo calculadora: convierte la notación de fórmulas a HTML (fracciones apiladas, √ con vinculum, exponentes elevados) ---- */
    const UNK = [];
    function fx(src) {
      const s = String(src); let i = 0, last = 'start';
      const esc = c => c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '&' ? '&amp;' : c;
      const SP = { ';': '.28em', ',': '.17em', ':': '.22em', ' ': '.3em', '!': '0', quad: '1em', qquad: '2em' };
      const SYM = { Omega: 'Ω', omega: 'ω', mu: 'μ', sigma: 'σ', lambda: 'λ', cap: '∩', cup: '∪', emptyset: '∅', setminus: '∖', in: '∈', notin: '∉', subset: '⊂', subseteq: '⊆', land: '∧', lor: '∨', lnot: '¬', triangle: '△', mid: '∣', vee: '∨', wedge: '∧', cdot: '·', times: '×', div: '÷', Rightarrow: '⇒', Leftrightarrow: '⇔', to: '→', approx: '≈', neq: '≠', pm: '±', mp: '∓', checkmark: '✓', le: '≤', ge: '≥', leq: '≤', geq: '≥', infty: '∞', bigcup: '⋃', bigcap: '⋂', varepsilon: 'ε', epsilon: 'ε', delta: 'δ', ne: '≠', iff: '⇔', rightarrow: '→',  ldots: '…', dots: '…', cdots: '⋯', circ: '°', alpha: 'α', beta: 'β', gamma: 'γ', theta: 'θ', pi: 'π' };
      const OPS = new Set(['cap', 'cup', 'setminus', 'in', 'notin', 'subset', 'subseteq', 'land', 'lor', 'mid', 'triangle', 'cdot', 'times', 'div', 'Rightarrow', 'Leftrightarrow', 'to', 'approx', 'neq', 'ne', 'iff', 'rightarrow', 'pm', 'mp', 'le', 'ge', 'leq', 'geq']);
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
    const fd = t => `<div class="cx d">${fx(t)}</div>`, fi = t => `<span class="cx">${fx(t)}</span>`;
    const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; };
    const fred = (n, d) => { if (d === 0) return { n: 0, d: 1 }; const g = gcd(n, d) || 1; let N = n / g, D = d / g; if (D < 0) { N = -N; D = -D; } return { n: N, d: D }; };
    const fmul = (a, b) => fred(a.n * b.n, a.d * b.d), fadd = (a, b) => fred(a.n * b.d + b.n * a.d, a.d * b.d), fsub = (a, b) => fred(a.n * b.d - b.n * a.d, a.d * b.d), fdiv = (a, b) => fred(a.n * b.d, a.d * b.n);
    const F = (n, d = 1) => fred(n, d), F1 = F(1), F0 = F(0), fval = f => f.n / f.d;
    const dec2 = x => (Math.round((x + Number.EPSILON) * 100) / 100).toFixed(2);
    const MODE = { dec: false };
    const ptex = f => { f = fred(f.n, f.d); if (MODE.dec) return dec2(f.n / f.d); return f.d === 1 ? String(f.n) : `\\frac{${f.n}}{${f.d}}`; };
    const ptxt = f => { f = fred(f.n, f.d); return MODE.dec ? dec2(f.n / f.d) : (f.d === 1 ? String(f.n) : `${f.n}/${f.d}`); };
    const pfx = f => fi(ptex(f)), pfd = f => fd(ptex(f)), pct = f => dec2(100 * f.n / f.d) + ' %';
    const fnum = x => Number.isInteger(x) ? String(x) : dec2(x);
    const fact = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
    const perm = (n, r) => { let x = 1; for (let i = 0; i < r; i++) x *= (n - i); return x; };
    const comb = (n, r) => { if (r < 0 || r > n) return 0; r = Math.min(r, n - r); let x = 1; for (let i = 1; i <= r; i++) x = x * (n - r + i) / i; return Math.round(x); };
    const DEC = window.EST_DEC ?? 2;   /* Regla 10.2: decimales de los resultados (las fracciones se muestran exactas) */
    const fmtN = n => Number(n).toLocaleString('es-MX', { maximumFractionDigits: 0 });
    const tag = (t, c) => `<span class="badge-s" style="background:${c}">${t}</span>`;
    const store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } } };
    const stepsBox = lines => lines.map((l, k) => `<div class="opc anim-in" style="--k:${k}">${l[0] ? `<div class="cl"><b>${l[0]}</b></div>` : ''}${fd(l[1])}</div>`).join('');
    const leg = a => `<div class="leg"><b>Donde:</b> ${a.map(x => `<span>${fi(x[0])} = ${x[1]}</span>`).join('')}</div>`;
    const kpi = (l, v, c, k = 0) => `<span class="kpi" style="--c:${c};--k:${k}"><span class="kl">${l}</span><span class="kv">${v}</span></span>`;

    /* ===================== Espacios muestrales (vectores) ===================== */
    const PAL = ['#e8590c', '#1c7ed6', '#2f9e44', '#7048e8', '#e03131', '#f08c00', '#0ca678', '#d6336c', '#4263eb', '#74b816', '#c2255c', '#1098ad', '#9c36b5', '#f76707', '#364fc7'];
    const SP = {}, SP_ORDER = [];
    function def(id, name, icon, desc, its, opt = {}) { its.forEach((it, i) => { it.col = it.col || PAL[i % PAL.length]; if (it.val === undefined) it.val = i + 1; it.w = it.w || 1; it.ic = it.ic || ''; });
      SP[id] = { id, name, icon, desc, items: its, quick: opt.quick || [], grp: opt.grp || 0, note: opt.note || '' }; SP_ORDER.push(id); }
    const L = (label, extra = {}) => ({ label, ...extra });
    def('dado', 'Dado', '🎲', 'Un dado de 6 caras: Ω = {1, 2, 3, 4, 5, 6}, todas igual de probables.', ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'].map((f, i) => L(String(i + 1), { ic: f })), { quick: [['Pares', it => it.val % 2 === 0], ['Impares', it => it.val % 2 === 1], ['Mayor que 4', it => it.val > 4], ['Primos', it => [2, 3, 5].includes(it.val)], ['Múltiplos de 3', it => it.val % 3 === 0]] });
    def('moneda', 'Moneda', '🪙', 'Una moneda: Ω = {Sol, Águila}. Experimento de Bernoulli (dos resultados).', [L('Sol', { ic: '☀️', val: 1, col: '#f08c00' }), L('Águila', { ic: '🦅', val: 0, col: '#1c7ed6' })], { quick: [['Sol', it => it.label === 'Sol'], ['Águila', it => it.label === 'Águila']] });
    def('palos', 'Cartas (palos)', '🃏', 'Se saca una carta y solo importa su palo: 4 resultados.', [L('Picas', { ic: '♠', col: '#1e293b' }), L('Corazones', { ic: '♥', col: '#e03131' }), L('Diamantes', { ic: '♦', col: '#e03131' }), L('Tréboles', { ic: '♣', col: '#1e293b' })], { quick: [['Rojos', it => it.col === '#e03131'], ['Negros', it => it.col === '#1e293b'], ['Picas', it => it.label === 'Picas'], ['Corazones', it => it.label === 'Corazones']] });
    const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'], SUITS = [['♠', 'Picas', '#1e293b'], ['♥', 'Corazones', '#e03131'], ['♦', 'Diamantes', '#e03131'], ['♣', 'Tréboles', '#1e293b']];
    def('baraja', 'Baraja (52 cartas)', '🂡', 'Baraja francesa: 4 palos × 13 valores = 52 cartas distintas.', SUITS.flatMap(s => RANKS.map((r, i) => L(r + s[0], { val: i + 1, col: s[2], s: s[1], r }))), { quick: [['Corazones', it => it.s === 'Corazones'], ['Picas', it => it.s === 'Picas'], ['Diamantes', it => it.s === 'Diamantes'], ['Tréboles', it => it.s === 'Tréboles'], ['Rojas', it => it.col === '#e03131'], ['Negras', it => it.col === '#1e293b'], ['Figuras (J Q K)', it => ['J', 'Q', 'K'].includes(it.r)], ['Ases', it => it.r === 'A'], ['Menores que 5', it => it.val < 5]] });
    def('semana', 'Días de la semana', '📅', 'Se elige un día al azar: 7 resultados.', ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'].map(x => L(x, { ic: '📅' })), { quick: [['Laborales', (it, i) => i < 5], ['Fin de semana', (it, i) => i >= 5], ['Empiezan con M', it => it.label[0] === 'M'], ['Lunes o viernes', (it, i) => i === 0 || i === 4]] });
    def('meses', 'Meses del año', '🗓️', 'Se elige un mes al azar: 12 resultados.', ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'].map(x => L(x.slice(0, 3), { full: x })), { quick: [['Con 31 días', (it, i) => [0, 2, 4, 6, 7, 9, 11].includes(i)], ['Con 30 días', (it, i) => [3, 5, 8, 10].includes(i)], ['Primer semestre', (it, i) => i < 6], ['Verano (Jun–Ago)', (it, i) => i >= 5 && i <= 7], ['Invierno (Dic–Feb)', (it, i) => i === 11 || i <= 1]] });
    def('artefacto', 'Artefacto: funcional / descompuesto', '🔧', 'Un artefacto sale de fábrica: 4 de cada 5 funcionan (pesos 4 y 1). ¡No es equiprobable!', [L('Funcional', { ic: '✅', val: 1, w: 4, col: '#2f9e44' }), L('Descompuesto', { ic: '🔧', val: 0, w: 1, col: '#e03131' })], { quick: [['Funcional', it => it.label === 'Funcional'], ['Descompuesto', it => it.label === 'Descompuesto']], note: 'Pesos de ejemplo: puedes cambiarlos en «Vector personalizado».' });
    def('semaforo', 'Semáforo', '🚦', 'Color que encuentras al llegar a un semáforo (pesos según la duración del ciclo: 5-1-4).', [L('Rojo', { ic: '🔴', w: 5, col: '#e03131' }), L('Amarillo', { ic: '🟡', w: 1, col: '#f08c00' }), L('Verde', { ic: '🟢', w: 4, col: '#2f9e44' })], { grp: 1, quick: [['Debo parar (rojo)', it => it.label === 'Rojo'], ['Puedo avanzar (verde)', it => it.label === 'Verde'], ['No es rojo', it => it.label !== 'Rojo']] });
    def('urna', 'Urna con bolas', '🔮', 'Una urna con 5 bolas rojas, 3 azules y 2 verdes (pesos 5-3-2).', [L('Roja', { ic: '🔴', w: 5, col: '#e03131' }), L('Azul', { ic: '🔵', w: 3, col: '#1c7ed6' }), L('Verde', { ic: '🟢', w: 2, col: '#2f9e44' })], { grp: 1, quick: [['Roja', it => it.label === 'Roja'], ['Azul', it => it.label === 'Azul'], ['No roja', it => it.label !== 'Roja']] });
    def('ruleta', 'Ruleta de 8 sectores', '🎡', 'Ruleta numerada del 1 al 8, sectores iguales.', Array.from({ length: 8 }, (_, i) => L(String(i + 1), { ic: '🎡' })), { grp: 1, quick: [['Pares', it => it.val % 2 === 0], ['Impares', it => it.val % 2 === 1], ['Múltiplos de 3', it => it.val % 3 === 0], ['Mayor que 5', it => it.val > 5]] });
    def('clima', 'Clima del día', '🌦️', 'Pronóstico de un día (pesos de ejemplo 4-3-2-1).', [L('Soleado', { ic: '☀️', w: 4, col: '#f08c00' }), L('Nublado', { ic: '☁️', w: 3, col: '#868e96' }), L('Lluvioso', { ic: '🌧️', w: 2, col: '#1c7ed6' }), L('Tormenta', { ic: '⛈️', w: 1, col: '#7048e8' })], { grp: 1, quick: [['Llueve (lluvia o tormenta)', it => ['Lluvioso', 'Tormenta'].includes(it.label)], ['Sin lluvia', it => ['Soleado', 'Nublado'].includes(it.label)]] });
    /* SITIO · EST1-U3-T03: espacios de tres monedas y de dos dados para el Venn; no se agregan al menú de experimentos */
    const U33 = document.body.dataset.codigo === 'EST1-U3-T03';
    if (U33) {
      const SOLC = ['#7048e8', '#1c7ed6', '#f08c00', '#e8590c'];
      const m3 = []; for (let m = 0; m < 8; m++) { const t = [4, 2, 1].map(b => m & b ? 'A' : 'S').join(''), so = [...t].filter(c => c === 'S').length; m3.push(L(t, { val: so, col: SOLC[so] })); }
      def('monedas3', 'Tres monedas', '🪙', 'Se lanzan tres monedas (o una moneda tres veces): Ω tiene 2 · 2 · 2 = 8 resultados igual de probables. S = sol, A = águila.', m3,
        { quick: [['Al menos 2 soles', it => it.val >= 2], ['Primera moneda sol', it => it.label[0] === 'S'], ['3 soles', it => it.val === 3], ['2 soles', it => it.val === 2], ['1 sol', it => it.val === 1], ['0 soles', it => it.val === 0], ['Al menos un sol', it => it.val >= 1]] });
      const d2 = []; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) d2.push(L(`(${i},${j})`, { val: i + j, d1: i, d2: j, col: '#1e293b' }));
      def('dados2', 'Dos dados', '🎲', 'Se lanza un par de dados: Ω tiene 6 · 6 = 36 parejas (primer dado, segundo dado) igual de probables.', d2,
        { quick: [['Primer dado = 4', it => it.d1 === 4], ['Segundo dado = 4', it => it.d2 === 4], ['Suma = 7', it => it.val === 7], ['Suma a lo más 3', it => it.val <= 3], ['Suma = 6', it => it.val === 6], ['Suma a lo más 7', it => it.val <= 7], ['Suma menor que 3', it => it.val < 3], ['Dobles', it => it.d1 === it.d2], ['Suma par', it => it.val % 2 === 0]] });
      SP_ORDER.splice(SP_ORDER.indexOf('monedas3'), 1); SP_ORDER.splice(SP_ORDER.indexOf('dados2'), 1);
    }
    const CUS = { n: 5, items: ['A', 'B', 'C', 'D', 'E'].map((x, i) => ({ label: x, w: 1 })) };
    const ES = { id: 'dado' };
    function getSp() { if (ES.id !== 'custom') return SP[ES.id];
      const its = CUS.items.slice(0, CUS.n).map((it, i) => ({ label: it.label || 'ω' + (i + 1), w: Math.max(1, parseInt(it.w, 10) || 1), val: i + 1, col: PAL[i % PAL.length], ic: '' }));
      return { id: 'custom', name: 'Vector personalizado', icon: '🧩', desc: 'Tú defines de 2 a 15 resultados y el peso de cada uno (vector Ω y vector de pesos).', items: its, quick: [['Los dos primeros', (it, i) => i < 2], ['Posiciones pares', (it, i) => i % 2 === 1], ['Posiciones impares', (it, i) => i % 2 === 0]], note: '' }; }
    const spOf = id => id === 'custom' ? (() => { const s = ES.id; ES.id = 'custom'; const r = getSp(); ES.id = s; return r; })() : SP[id];
    const totW = sp => sp.items.reduce((a, b) => a + b.w, 0);
    const pOfSet = (sp, set) => { let m = 0; sp.items.forEach((it, i) => { if (set.has(i)) m += it.w; }); return F(m, totW(sp)); };
    const itP = (sp, i) => F(sp.items[i].w, totW(sp));
    const quickSet = (sp, q) => new Set(sp.items.map((it, i) => q[1](it, i) ? i : -1).filter(i => i >= 0));
    const chipHTML = (it, i, cls = '', sup = true) => `<button class="och ${cls}" data-i="${i}" style="--c:${it.col};--k:${Math.min(i, 40)}" title="${escH(it.full || it.label)}">${it.ic ? `<span class="oi">${it.ic}</span>` : ''}<span>${escH(it.label)}</span>${sup && it.w > 1 ? `<sup>×${it.w}</sup>` : ''}</button>`;
    const chipSpan = (it, i, cls = '') => chipHTML(it, i, cls).replace('<button', '<span').replace('</button>', '</span>');

    /* Registro de renderizado */
    const RENDERS = []; const renderAll = (skip) => RENDERS.forEach(f => { try { f(skip); } catch (e) { console.error(e); } });

    CUS.items = 'ABCDEFGHIJKLMNO'.split('').map(x => ({ label: x, w: 1 }));
    let EVA = new Set();
    const defaultEvent = sp => { const q = sp.quick[0]; const s = q ? quickSet(sp, q) : new Set([0]); return s.size ? s : new Set([0]); };

    /* ---------- selector de experimento ---------- */
    function spMenuBuild() {
      const item = id => { const s = id === 'custom' ? { icon: '🧩', name: 'Vector personalizado (2–15)', items: { length: CUS.n } } : SP[id]; return `<button data-sp="${id}" class="${ES.id === id ? 'on' : ''}"><span class="ic">${s.icon}</span><span>${s.name}</span><span class="n">${s.items.length} res.</span></button>`; };
      $('#sp-menu').innerHTML = `<div class="dropdown-header">Predeterminados</div>${SP_ORDER.filter(i => !SP[i].grp).map(item).join('')}<div class="dropdown-header mt-1">Más experimentos</div>${SP_ORDER.filter(i => SP[i].grp).map(item).join('')}<div class="dropdown-header mt-1">Hazlo tú</div>${item('custom')}`;
      const sp = getSp(); $('#sp-btn').innerHTML = `<span style="font-size:1.15rem">${sp.icon}</span> ${sp.name} <span class="badge text-bg-light ms-1">${sp.items.length}</span>`; }
    function setSpace(id) { ES.id = id; const sp = getSp(); EVA = defaultEvent(sp); VN.init(); TR.sel = null; if (typeof SMP !== 'undefined') SMP.draws = null; spMenuBuild(); customBuild(); renderAll(); }

    /* ---------- 1. Conceptos y Ω ---------- */
    const CONC = [['🎲', 'Experimento aleatorio', '#e8590c', 'Un proceso cuyo resultado no se puede predecir con certeza, aunque sí se conocen los resultados posibles (lanzar un dado).'],
      ['Ω', 'Espacio muestral', '#1c7ed6', 'El conjunto Ω de <b>todos</b> los resultados posibles. Se puede escribir como vector: Ω = (ω₁, …, ωₙ).'],
      ['⊂', 'Evento', '#2f9e44', 'Cualquier subconjunto de Ω: «sale par», «es de corazones», «es fin de semana».'],
      ['½', 'Probabilidad', '#7048e8', 'Un número entre 0 y 1 que mide qué tan posible es un evento. 0 = imposible, 1 = seguro.']];
    function s1cards() { $('#s1-cards').innerHTML = CONC.map((c, i) => `<div class="col-sm-6 col-lg-3 reveal"><div class="cc" style="--c:${c[2]};transition-delay:${i * 90}ms"><span class="ci">${c[0]}</span><div class="ct">${c[1]}</div><p>${c[3]}</p></div></div>`).join(''); }
    function customBuild() { const el = $('#s1-custom'); if (ES.id !== 'custom') { el.hidden = true; el.innerHTML = ''; return; } el.hidden = false;
      el.innerHTML = `<div class="d-flex align-items-center gap-3 flex-wrap mb-2"><b>Número de elementos n:</b><input type="range" id="cu-n" min="2" max="15" value="${CUS.n}" style="width:220px"><b id="cu-nv">${CUS.n}</b><span class="small text-muted">Edita el nombre y el <b>peso</b> de cada resultado (peso 1 = equiprobable).</span></div><div class="row g-2" id="cu-rows">${CUS.items.slice(0, CUS.n).map((it, i) => `<div class="col-6 col-md-4 col-lg-3"><div class="input-group input-group-sm"><span class="input-group-text" style="color:${PAL[i % PAL.length]};font-weight:800">ω<sub>${i + 1}</sub></span><input class="form-control cu-l" data-i="${i}" value="${escH(it.label)}" maxlength="10" aria-label="Nombre"><input type="number" class="form-control cu-w" data-i="${i}" value="${it.w}" min="1" max="99" style="max-width:62px" aria-label="Peso"></div></div>`).join('')}</div>`; }
    function s1r() { const sp = getSp(), N = sp.items.length, W = totW(sp), uni = sp.items.every(i => i.w === 1);
      $('#s1-name').innerHTML = `${sp.icon} <b>${sp.name}</b>`; $('#s1-desc').innerHTML = sp.desc + (sp.note ? ` <i>${sp.note}</i>` : '');
      $('#s1-chips').innerHTML = sp.items.map((it, i) => chipSpan(it, i)).join('');
      const idx = N > 15 ? [0, 1, 2, 3, 4, 5, -1, N - 2, N - 1] : sp.items.map((_, i) => i);
      const col = (i, k, mk) => i < 0 ? `<span class="vc" style="--k:${k}"><b>⋯</b><b>⋯</b></span>` : `<span class="vc" style="--k:${k}">${mk(i)}</span>`;
      const lab = i => `<span class="och sm" style="--c:${sp.items[i].col};animation:none">${sp.items[i].ic}${escH(sp.items[i].label)}</span>`;
      let h = `<div class="vecrow"><span class="vn">Ω =</span><span class="vecm">${idx.map((i, k) => col(i, k, i2 => lab(i2))).join('')}</span></div>`;
      h += `<div class="vecrow"><span class="vn">p =</span><span class="vecm">${idx.map((i, k) => col(i, k, i2 => pfx(itP(sp, i2)))).join('')}</span></div>`;
      if (!uni) h += `<div class="vecrow"><span class="vn">w =</span><span class="vecm">${idx.map((i, k) => col(i, k, i2 => `<b>${sp.items[i2].w}</b>`)).join('')}</span></div>`;
      h += `<div class="mt-2">${kpi('|Ω| = n', N, '#1c7ed6', 0)} ${uni ? kpi('p de cada uno', pfx(F(1, N)), '#2f9e44', 1) : kpi('peso total', W, '#e8590c', 1)} ${kpi('Σ p', pfx(F1), '#7048e8', 2)}</div>`; $('#s1-vec').innerHTML = h;
      $('#s1-bars').innerHTML = N <= 16 ? sp.items.map((it, i) => { const p = itP(sp, i); return `<div class="pbar"><span class="pl">${it.ic} ${escH(it.label)}</span><span class="pt"><i style="--c:${it.col};--w:${(100 * fval(p)).toFixed(1)}%;--k:${i}"></i></span><span class="pv">${pfx(p)}</span></div>`; }).join('') : `<div class="pbar"><span class="pl">cada uno</span><span class="pt"><i style="--c:#7048e8;--w:${(100 / N).toFixed(1)}%"></i></span><span class="pv">${pfx(F(1, N))}</span></div><div class="small text-muted">Los ${N} resultados son equiprobables.</div>`; }

    /* ---------- 2. Eventos ---------- */
    function s2setup() {
      $('#s2-chips').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i; EVA.has(i) ? EVA.delete(i) : EVA.add(i); renderAll(); });
      $('#s2-quick').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (!b) return; const sp = getSp(), q = b.dataset.q; if (q === 'all') EVA = new Set(sp.items.map((_, i) => i)); else if (q === 'none') EVA = new Set(); else if (q === 'inv') EVA = new Set(sp.items.map((_, i) => i).filter(i => !EVA.has(i))); else EVA = quickSet(sp, sp.quick[+q]); renderAll(); }); }
    function setText(sp, set, max = 14) { const a = [...set].sort((x, y) => x - y); if (!a.length) return '∅ (evento imposible)'; const t = a.slice(0, max).map(i => sp.items[i].label).join(', '); return `{ ${escH(t)}${a.length > max ? ', … (' + a.length + ')' : ''} }`; }
    function s2r() { const sp = getSp(), N = sp.items.length, W = totW(sp), uni = sp.items.every(i => i.w === 1), A = EVA, a = [...A].sort((x, y) => x - y);
      $('#s2-quick').innerHTML = sp.quick.map((q, i) => `<button class="btn btn-sm btn-outline-primary rounded-pill" data-q="${i}">${q[0]}</button>`).join('') + `<button class="btn btn-sm btn-outline-secondary rounded-pill" data-q="all">Todo Ω</button><button class="btn btn-sm btn-outline-secondary rounded-pill" data-q="none">Ninguno</button><button class="btn btn-sm btn-outline-secondary rounded-pill" data-q="inv">Invertir</button>`;
      $('#s2-chips').innerHTML = sp.items.map((it, i) => chipHTML(it, i, A.has(i) ? 'sel' : '')).join('');
      $('#s2-set').innerHTML = `<b style="color:#2f9e44">A</b> = ${setText(sp, A)}`;
      const p = pOfSet(sp, A), pc = fsub(F1, p), m = a.length, wA = a.reduce((s, i) => s + sp.items[i].w, 0); let L;
      const raw = uni ? `\\frac{${m}}{${N}}` : `\\frac{${a.map(i => sp.items[i].w).join(' + ') || 0}}{${W}}`;
      const calc = MODE.dec ? `${raw} = ${dec2(wA / W)}` : (raw.includes('+') || fred(wA, W).d !== W || (uni && fred(m, N).d !== N) ? `${raw} = ${ptex(p)}` : raw);
      if (uni) L = [['Casos posibles: el espacio muestral tiene N elementos', `n(\\Omega) = ${N}`], ['Casos favorables: los resultados que están en A', `n(A) = ${m}`], ['Probabilidad clásica', `P(A) = \\frac{n(A)}{n(\\Omega)} = ${calc}`]];
      else L = [['Resultados no equiprobables: se suman los pesos. Peso total', `\\sum w = ${sp.items.map(i => i.w).join(' + ')} = ${W}`], ['Peso de los resultados de A', `\\sum_{\\omega \\in A} w = ${a.map(i => sp.items[i].w).join(' + ') || 0} = ${wA}`], ['Probabilidad de A', `P(A) = \\frac{\\sum_{A} w}{\\sum w} = ${calc}`]];
      L.push(['Complemento: lo que NO está en A', `P(A') = 1 - P(A) = 1 - ${ptex(p)} = ${ptex(pc)}`]);
      const pa = 100 * fval(p), pcw = 100 - pa;
      const LG = uni ? leg([['P(A)', 'probabilidad del evento A'], ['n(A)', 'casos favorables: cuántos resultados de Ω están en A'], ['n(\\Omega)', 'casos posibles: tamaño del espacio muestral'], ["P(A')", 'probabilidad del complemento (lo que NO es A)']]) : leg([['w', 'peso de cada resultado'], ['\\sum w', 'peso total de Ω'], ['P(A)', 'suma de los pesos de A entre el peso total'], ["P(A')", 'probabilidad del complemento']]);
      $('#s2-out').innerHTML = `<div class="row g-4 mt-1"><div class="col-lg-7">${stepsBox(L)}${LG}</div><div class="col-lg-5"><div class="vis" style="padding:.8rem"><div class="small fw-bold mb-1">Probabilidad de A frente a su complemento</div><div class="meter"><span style="--w:${pa}%;background:#2f9e44">A · ${ptxt(p)}</span><span style="--w:${pcw}%;background:#868e96">A′ · ${ptxt(pc)}</span></div><div class="text-center mt-2">${kpi('P(A)', pfx(p), '#2f9e44', 0)} ${kpi('P(A′)', pfx(pc), '#868e96', 1)} ${kpi('%', dec2(pa) + ' %', '#7048e8', 2)}</div></div></div></div>`; }

    RENDERS.push(s1r, s2r);

    /* ===================== 3. Diagrama de árbol ===================== */
    const TR = { k: 2, probs: true, sel: null };
    function buildTree(sp, k) {
      const n = sp.items.length, W = totW(sp), M = Math.pow(n, k) <= 100 || k === 1 ? n : Math.max(2, Math.floor(Math.pow(60, 1 / k))), show = Math.min(n, M), trunc = show < n; let id = 0, leaves = 0;
      function node(depth, path, p, item) { const nd = { id: id++, depth, path, p, item, ch: [] };
        if (depth < k) { for (let j = 0; j < show; j++) nd.ch.push(node(depth + 1, [...path, j], fmul(p, F(sp.items[j].w, W)), sp.items[j]));
          if (trunc) nd.ch.push({ id: id++, depth: depth + 1, dots: true, rest: n - show, path, ch: [] }); } return nd; }
      const root = node(0, [], F1, null), RH = 30;
      (function lay(nd) { if (!nd.ch.length) { nd.y = leaves * RH + 28; leaves++; return; } nd.ch.forEach(lay); nd.y = (nd.ch[0].y + nd.ch[nd.ch.length - 1].y) / 2; })(root);
      return { root, leaves, height: leaves * RH + 40, n, W, show, trunc }; }
    function trDraw() { const sp = getSp(), k = TR.k, T = buildTree(sp, k), W = T.W, colW = 156, padX = 44, width = padX + k * colW + 270; let edges = '', nodes = '', labels = '', leafs = '';
      const X = d => padX + d * colW;
      (function walk(nd, pe) { nd.ch.forEach((c, j) => { const x1 = X(nd.depth), y1 = nd.y, x2 = X(c.depth), y2 = c.y, xm = (x1 + x2) / 2, delay = (nd.depth * 0.55 + Math.min(j, 12) * 0.05).toFixed(2), ids = [...pe, 'e' + c.id];
          edges += `<path class="te" pathLength="1" id="e${c.id}" d="M${x1},${y1} C${xm},${y1} ${xm},${y2} ${x2},${y2}" style="--d:${delay}s${c.dots ? ';stroke-dasharray:.04 .03;stroke-dashoffset:0' : ''}"/>`;
          if (c.dots) { nodes += `<g class="tn" style="--d:${(+delay + .4).toFixed(2)}s"><circle cx="${x2}" cy="${y2}" r="9" fill="#fff" stroke="#868e96" stroke-dasharray="3 2" stroke-width="2"/><text x="${x2}" y="${y2 + 4}" text-anchor="middle" font-size="12" font-weight="800" fill="#868e96">⋯</text></g><text class="tl" x="${x2 + 16}" y="${y2 + 4}" style="fill:#868e96;font-size:11px">+${c.rest} resultados más</text>`; return; }
          nodes += `<circle class="tn" cx="${x2}" cy="${y2}" r="8" fill="${c.item.col}" stroke="#fff" stroke-width="2" style="--d:${(+delay + .45).toFixed(2)}s"/>`;
          if (TR.probs) labels += `<text class="tt" x="${x2 - 56}" y="${y2 - 6}" text-anchor="middle" style="--d:${(+delay + .45).toFixed(2)}s">${ptxt(F(c.item.w, W))}</text>`;
          if (!c.ch.length) { const lab = c.path.map(i => sp.items[i].label).join(' · ');
            leafs += `<g class="lf" data-path="${ids.join(',')}" data-p="${c.path.join(',')}"><rect x="${x2 + 10}" y="${y2 - 12}" width="250" height="24" fill="transparent"/><text class="tl" x="${x2 + 16}" y="${y2 + 4}">${escH(lab)} <tspan style="fill:#7048e8">→ ${ptxt(c.p)}</tspan></text></g>`; }
          walk(c, ids); }); })(T.root, []);
      const root = `<circle class="tn" cx="${X(0)}" cy="${T.root.y}" r="15" fill="#0f172a"/><text x="${X(0)}" y="${T.root.y + 5}" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">Ω</text>`;
      $('#tr-svg').innerHTML = `<svg viewBox="0 0 ${width} ${T.height}" width="${width}" height="${T.height}" role="img" aria-label="Diagrama de árbol">${edges}${root}${nodes}${labels}${leafs}</svg>`;
      const tot = Math.pow(T.n, k); $('#tr-note').innerHTML = T.trunc ? `<i class="bi bi-info-circle-fill text-primary me-1"></i>Árbol <b>resumido</b>: se dibujan ${T.show} de las ${T.n} ramas de cada nodo para que quepa en pantalla. El espacio muestral completo tiene ${fmtN(tot)} resultados.` : `<i class="bi bi-info-circle-fill text-primary me-1"></i>Cada rama lleva su probabilidad; al final de cada camino está la probabilidad del camino (producto de las ramas). Pasa el cursor o toca una hoja para resaltar su camino.`; }
    function trSelHTML() { const sp = getSp(), k = TR.k, W = totW(sp), path = (TR.sel && TR.sel.length === k) ? TR.sel : Array(k).fill(0); let p = F1; path.forEach(i => p = fmul(p, F(sp.items[i].w, W)));
      const fac = path.map(i => ptex(F(sp.items[i].w, W))), lab = path.map(i => sp.items[i].label).join(', ');
      const tex = `P(${path.map(i => escH(sp.items[i].label)).map(x => `\\text{${x}}`).join(', ')}) = ${path.map((_, i) => `P(\\omega_{${i + 1}})`).join(' \\cdot ')} = ${fac.join(' \\cdot ')} = ${ptex(p)}`;
      return `<div class="opc anim-in"><div class="cl"><b>Camino elegido: (${escH(lab)})</b> — se multiplican las probabilidades de sus ramas (etapas independientes)</div>${fd(tex)}${leg([['P(\\omega_i)', 'probabilidad del resultado obtenido en la etapa i (una rama)'], ['\\cdot', 'se multiplican las ramas del camino (regla del producto)']])}</div>`; }
    function trOmega() { const sp = getSp(), n = sp.items.length, k = TR.k, tot = Math.pow(n, k), lim = tot <= 216 ? tot : 48; const out = []; const idx = Array(k).fill(0);
      for (let c = 0; c < lim; c++) { out.push(idx.map(i => sp.items[i].label).join('·')); for (let d = k - 1; d >= 0; d--) { if (++idx[d] < n) break; idx[d] = 0; } }
      const uni = sp.items.every(i => i.w === 1);
      $('#tr-omega').innerHTML = `<div class="small mb-2">Todos los caminos posibles del árbol forman el espacio muestral de ${k} ${k === 1 ? 'etapa' : 'etapas'}:</div>${fd(`\\Omega_{${k}} = \\Omega^{${k}} \\quad\\Rightarrow\\quad |\\Omega_{${k}}| = n^{k} = ${n}^{${k}} = ${fmtN(tot)}`)}${k === 2 && n <= 13 ? `<div style="overflow-x:auto"><table class="sgm" style="--hc:#7048e8"><thead><tr><th class="corner">1.ª ↓ &nbsp; 2.ª →</th>${sp.items.map(it => `<th>${it.ic || ''}${escH(it.label)}</th>`).join('')}</tr></thead><tbody>${sp.items.map((a, i) => `<tr><th>${a.ic || ''}${escH(a.label)}</th>${sp.items.map((b, j) => `<td class="c all" style="--d:${(i + j) * 70}ms">${escH(a.label)}·${escH(b.label)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}<div class="chips" ${k === 2 && n <= 13 ? 'hidden' : ''} style="max-height:220px;overflow:auto">${out.map((x, i) => `<span class="och sm" style="--c:#7048e8;--k:${Math.min(i, 40)}">${escH(x)}</span>`).join('')}${tot > lim ? `<span class="och sm" style="--c:#868e96">… y ${fmtN(tot - lim)} más</span>` : ''}</div>${leg([['\\Omega_{k}', 'espacio muestral tras k etapas (todas las secuencias)'], ['n', 'resultados de un solo experimento'], ['k', 'número de etapas (repeticiones)'], ['\\omega', 'un resultado completo: secuencia de k etapas']])}<div class="mt-2 small">${uni ? `Todos son equiprobables: ${fi(`P(\\omega) = \\frac{1}{${fmtN(tot)}}`)}` : 'Los resultados no son equiprobables: la probabilidad de cada camino es el producto de los pesos de sus ramas.'}</div>`; }
    function trR() { trDraw(); $('#tr-sel').innerHTML = trSelHTML(); trOmega();
      $('#tr-k').innerHTML = [2, 3, 4].map(k => `<button class="btn btn-outline-dark ${TR.k === k ? 'active' : ''}" data-k="${k}">${k}</button>`).join('');
      if (U33) { let ex = $('#tr-ex'); if (!ex) { $('#tr-k').closest('.demo').insertAdjacentHTML('afterbegin', '<div class="tabp mb-2" id="tr-ex" role="group" aria-label="Ejemplos del árbol"></div>'); ex = $('#tr-ex'); }
        const on = (id, k) => ES.id === id && TR.k === k;
        ex.innerHTML = `<button type="button" style="--c:#f08c00" class="${on('moneda', 3) ? 'on' : ''}" data-trx="moneda" data-trk="3">🪙 Tres monedas (2 · 2 · 2 = 8)</button><button type="button" style="--c:#1c7ed6" class="${on('dado', 2) ? 'on' : ''}" data-trx="dado" data-trk="2">🎲 Dos dados (6 · 6 = 36)</button>`; } }
    function trSetup() {
      if (U33) $('#s3').addEventListener('click', e => { const b = e.target.closest('[data-trx]'); if (!b) return; TR.k = +b.dataset.trk; setSpace(b.dataset.trx); });
      $('#tr-k').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; TR.k = +b.dataset.k; TR.sel = null; renderAll(); });
      $('#tr-p').addEventListener('change', e => { TR.probs = e.target.checked; trDraw(); });
      $('#tr-play').addEventListener('click', trDraw);
      const svgBox = $('#tr-svg');
      svgBox.addEventListener('mouseover', e => { const g = e.target.closest('.lf'); if (!g) return; g.dataset.path.split(',').forEach(id => { const el = svgBox.querySelector('#' + id); if (el) el.classList.add('hl'); }); });
      svgBox.addEventListener('mouseout', e => { svgBox.querySelectorAll('.te.hl').forEach(el => el.classList.remove('hl')); });
      svgBox.addEventListener('click', e => { const g = e.target.closest('.lf'); if (!g) return; TR.sel = g.dataset.p.split(',').map(Number); $('#tr-sel').innerHTML = trSelHTML(); f4Count(); }); }

    /* ===================== 4. Fórmulas Ω, población y muestra ===================== */
    const SMP = { n: 30, draws: null };
    function popStats(sp) { const W = totW(sp); let sx = 0, sxx = 0; sp.items.forEach(it => { sx += it.w * it.val; sxx += it.w * it.val * it.val; });
      const mu = F(sx, W), s2 = F(W * sxx - sx * sx, W * W); return { mu, s2, sd: Math.sqrt(Math.max(0, fval(s2))), W }; }
    function f4Count() { const sp = getSp(), n = sp.items.length, k = TR.k, W = totW(sp), path = (TR.sel && TR.sel.length === k) ? TR.sel : Array(k).fill(0); let p = F1; path.forEach(i => p = fmul(p, F(sp.items[i].w, W)));
      const A = EVA, pA = pOfSet(sp, A), m = A.size, card = (c, t, f, num, note, kk) => `<div class="col-md-6 col-xl-3 reveal in"><div class="fm" style="--c:${c};animation:slideIn .5s both;animation-delay:${kk * 120}ms"><div class="ft">${t}</div><div class="ff">${fd(f)}</div><div class="ff" style="background:#fff;border:1px dashed #cbd5e1">${fd(num)}</div><div class="fe">${note}</div></div></div>`;
      const okR = k <= n;
      $('#f4-count').innerHTML = `<div class="row g-3">${card('#e8590c', 'Tamaño de Ω (con reemplazo)', '|\\Omega_k| = n^{k}', `${n}^{${k}} = ${fmtN(Math.pow(n, k))}`, 'Regla del producto: n opciones en cada una de las k etapas.', 0)}${card('#1c7ed6', 'Sin reemplazo (importa el orden)', 'P(n,k) = \\frac{n!}{(n-k)!}', okR ? `\\frac{${n}!}{${n - k}!} = ${fmtN(perm(n, k))}` : '\\text{k > n: no se puede}', 'Variaciones: no se repite ningún elemento.', 1)}${card('#2f9e44', 'Combinaciones (no importa el orden)', 'C(n,k) = \\frac{n!}{k!\\,(n-k)!}', okR ? `\\binom{${n}}{${k}} = ${fmtN(comb(n, k))}` : '\\text{k > n: no se puede}', 'Subconjuntos de k elementos.', 2)}${card('#7048e8', 'Probabilidad de un camino', 'P(\\omega_1,\\ldots,\\omega_k) = \\prod_{i=1}^{k} p_i', `${path.map(i => ptex(F(sp.items[i].w, W))).join(' \\cdot ')} = ${ptex(p)}`, 'Etapas independientes: se multiplican las ramas. (Toca otra hoja del árbol.)', 3)}${card('#d6336c', 'Probabilidad clásica del evento A', 'P(A) = \\frac{n(A)}{n(\\Omega)}', `P(A) = ${ptex(pA)}`, `A tiene ${m} de ${n} resultados (sección 2).`, 4)}${card('#0ca678', 'Complemento', "P(A') = 1 - P(A)", `1 - ${ptex(pA)} = ${ptex(fsub(F1, pA))}`, 'Lo que no es A.', 5)}</div>${leg([['n', 'resultados de un experimento'], ['k', 'etapas o elementos elegidos'], ['n!', 'factorial: n · (n−1) · … · 1'], ['P(n,k)', 'ordenaciones de k elementos tomados de n'], ['C(n,k)', 'subconjuntos de k elementos de n'], ['p_i', 'probabilidad de la rama i'], ['n(A)', 'casos favorables del evento A']])}`; }
    function f4Bin() { const sp = getSp(), k = TR.k, p = pOfSet(sp, EVA), q = fsub(F1, p); let rows = '';
      for (let r = 0; r <= k; r++) { let pr = F(comb(k, r)); for (let i = 0; i < r; i++) pr = fmul(pr, p); for (let i = 0; i < k - r; i++) pr = fmul(pr, q); rows += `<div class="pbar"><span class="pl" style="width:70px">r = ${r}</span><span class="pt"><i style="--c:#7048e8;--w:${(100 * fval(pr)).toFixed(1)}%;--k:${r}"></i></span><span class="pv" style="width:110px">${pfx(pr)}</span></div>`; }
      const mean = fmul(F(k), p), vr = fmul(fmul(F(k), p), q);
      $('#f4-bin').innerHTML = `<p class="small mb-2">Si «éxito» es que ocurra A en una etapa ${fi('(p = ' + ptex(p) + ')')}, la probabilidad de exactamente <b>r</b> éxitos en <b>k = ${k}</b> etapas es:</p>${fd(`P(X = r) = \\binom{k}{r}\\, p^{r}\\,(1-p)^{k-r}`)}${leg([['X', 'número de éxitos (veces que ocurre A)'], ['r', 'éxitos que buscamos (0 … k)'], ['k', 'número de etapas'], ['p', 'probabilidad de éxito en una etapa = P(A)'], ['1-p', 'probabilidad de fracaso (q)'], ['\\binom{k}{r}', 'formas de ubicar los r éxitos entre las k etapas'], ['E[X]=kp', 'éxitos esperados'], ['Var=kpq', 'varianza']])}<div class="row g-3 align-items-center"><div class="col-lg-7">${rows}</div><div class="col-lg-5 text-center">${kpi('E[X] = k·p', pfx(mean), '#2f9e44', 0)} ${kpi('Var = k·p·q', pfx(vr), '#e8590c', 1)} ${kpi('σ = √Var', dec2(Math.sqrt(fval(vr))), '#1c7ed6', 2)}</div></div>`; }
    function f4Pop() { const sp = getSp(), st = popStats(sp), p = pOfSet(sp, EVA), card = (t, f, v, c) => `<div class="opc anim-in" style="border-left:5px solid ${c}"><div class="cl"><b>${t}</b></div>${fd(f)}<div class="text-center fw-bold">${v}</div></div>`;
      $('#f4-pop').innerHTML = `<div class="fw-bold mb-1" style="color:#1c7ed6"><i class="bi bi-people-fill me-1"></i>Población (todo Ω, ÷ N)</div>${card('Media', '\\mu = \\frac{\\sum w_i\\, x_i}{N}', fi('\\mu = ' + ptex(st.mu)), '#1c7ed6')}${card('Varianza', '\\sigma^{2} = \\frac{\\sum w_i\\,(x_i-\\mu)^{2}}{N}', fi('\\sigma^{2} = ' + ptex(st.s2)), '#1c7ed6')}${card('Desviación estándar', '\\sigma = \\sqrt{\\sigma^{2}}', fi('\\sigma = ' + dec2(st.sd)), '#1c7ed6')}${card('Proporción del evento A', 'p = \\frac{n(A)}{N}', fi('p = ' + ptex(p)), '#1c7ed6')}<div class="small text-muted">x<sub>i</sub> es el valor de cada resultado (cara del dado, 1/0 en moneda, 1…n en los demás). N = peso total ${st.W}.</div>`; }
    function f4Smp() { const sp = getSp(), p = pOfSet(sp, EVA), S = SMP.draws; let st = null;
      if (S && S.length > 1) { const x = S.map(i => sp.items[i].val), n = x.length, mean = x.reduce((a, b) => a + b, 0) / n, s2 = x.reduce((a, b) => a + (b - mean) ** 2, 0) / (n - 1), f = S.filter(i => EVA.has(i)).length; st = { n, mean, s2, sd: Math.sqrt(s2), f, ph: F(f, n) }; }
      const card = (t, f, v, c) => `<div class="opc anim-in" style="border-left:5px solid ${c}"><div class="cl"><b>${t}</b></div>${fd(f)}<div class="text-center fw-bold">${v}</div></div>`, dash = '<span class="text-muted">toma una muestra</span>';
      $('#f4-smp').innerHTML = `<div class="fw-bold mb-1" style="color:#e8590c"><i class="bi bi-person-fill me-1"></i>Muestra (n elegidos, ÷ n − 1)</div>${card('Media muestral', '\\bar{x} = \\frac{\\sum x_i}{n}', st ? fi('\\bar{x} = ' + dec2(st.mean)) : dash, '#e8590c')}${card('Varianza muestral', 's^{2} = \\frac{\\sum (x_i-\\bar{x})^{2}}{n-1}', st ? fi('s^{2} = ' + dec2(st.s2)) : dash, '#e8590c')}${card('Desviación estándar muestral', 's = \\sqrt{s^{2}}', st ? fi('s = ' + dec2(st.sd)) : dash, '#e8590c')}${card('Proporción muestral', '\\hat{p} = \\frac{f}{n}', st ? fi('\\hat{p} = \\frac{' + st.f + '}{' + st.n + '} = ' + ptex(st.ph)) : dash, '#e8590c')}<div class="small text-muted">Se divide entre <b>n − 1</b> (corrección de Bessel) para que s² no subestime a σ².</div>`;
      if (!st) { $('#f4-res').innerHTML = ''; return; }
      const pop = popStats(sp), N = S.length, show = Math.min(N, 48); let cum = 0, pts = [];
      S.forEach((i, j) => { if (EVA.has(i)) cum++; pts.push([j + 1, cum / (j + 1)]); });
      const Wd = 600, H = 190, px = j => 40 + (j - 1) / Math.max(1, N - 1) * (Wd - 60), py = v => 160 - v * 140, pTheo = fval(p);
      const poly = pts.map(q => `${px(q[0]).toFixed(1)},${py(q[1]).toFixed(1)}`).join(' ');
      const grid = [0, .25, .5, .75, 1].map(v => `<line x1="40" x2="${Wd - 20}" y1="${py(v)}" y2="${py(v)}" stroke="#e2e8f0"/><text x="34" y="${py(v) + 4}" text-anchor="end" font-size="10" fill="#64748b">${v}</text>`).join('');
      $('#f4-res').innerHTML = `<div class="row g-3"><div class="col-lg-6"><div class="small fw-bold mb-1">Muestra obtenida (${N} lanzamientos${N > show ? ', se muestran ' + show : ''})</div><div class="chips" style="max-height:130px;overflow:auto">${S.slice(0, show).map((i, j) => `<span class="och sm ${EVA.has(i) ? 'sel' : ''}" style="--c:${sp.items[i].col};--k:${j}">${sp.items[i].ic}${escH(sp.items[i].label)}</span>`).join('')}</div>
        <table class="table table-sm bg-white mt-2 mb-0" style="font-size:.88rem"><thead><tr><th></th><th>Población</th><th>Muestra</th><th>Diferencia</th></tr></thead><tbody><tr><td>Media</td><td>${dec2(fval(pop.mu))}</td><td>${dec2(st.mean)}</td><td>${dec2(Math.abs(fval(pop.mu) - st.mean))}</td></tr><tr><td>Varianza</td><td>${dec2(fval(pop.s2))}</td><td>${dec2(st.s2)}</td><td>${dec2(Math.abs(fval(pop.s2) - st.s2))}</td></tr><tr><td>Proporción de A</td><td>${ptxt(p)}</td><td>${ptxt(st.ph)}</td><td>${dec2(Math.abs(pTheo - fval(st.ph)))}</td></tr></tbody></table></div>
        <div class="col-lg-6"><div class="small fw-bold mb-1">Ley de los grandes números: p̂ se acerca a P(A)</div><div class="vis"><svg viewBox="0 0 ${Wd} ${H}">${grid}<line x1="40" x2="${Wd - 20}" y1="${py(pTheo)}" y2="${py(pTheo)}" stroke="#e03131" stroke-width="2" stroke-dasharray="6 4"/><text x="${Wd - 22}" y="${py(pTheo) - 5}" text-anchor="end" font-size="11" font-weight="800" fill="#e03131">P(A) = ${ptxt(p)}</text><polyline class="pl" pathLength="1" points="${poly}"/><text x="40" y="${H - 6}" font-size="10" fill="#64748b">1</text><text x="${Wd - 20}" y="${H - 6}" text-anchor="end" font-size="10" fill="#64748b">n = ${N}</text></svg></div></div></div>`; }
    function f4Take() { const sp = getSp(), W = totW(sp), n = +$('#f4-n').value; const cum = []; let a = 0; sp.items.forEach(it => { a += it.w; cum.push(a); });
      SMP.draws = Array.from({ length: n }, () => { const r = Math.random() * W; return cum.findIndex(c => r < c); }); f4Smp(); }
    function f4Setup() { $('#f4-pop-leg').innerHTML = leg([['\\mu', 'media de la población'], ['N', 'tamaño (peso total) de la población'], ['x_i', 'valor de cada resultado'], ['w_i', 'peso (cuántas veces cuenta) del resultado i'], ['\\sigma^2, \\sigma', 'varianza y desviación estándar poblacionales'], ['p', 'proporción poblacional = n(A)/N']]);
      $('#f4-smp-leg').innerHTML = leg([['\\bar{x}', 'media de la muestra'], ['n', 'tamaño de la muestra'], ['s^2, s', 'varianza y desviación muestrales (÷ n−1)'], ['n-1', 'grados de libertad: corrige el sesgo al estimar'], ['\\hat{p}', 'proporción en la muestra = éxitos / n']]); $('#f4-n').addEventListener('input', e => { $('#f4-nv').textContent = e.target.value; }); $('#f4-go').addEventListener('click', f4Take); }
    RENDERS.push(trR, f4Count, f4Bin, f4Pop, f4Smp);

    /* ===================== 5. Diagramas de Venn ===================== */
    const VN = { mode: 'el', rg: 'and', st: [], qa: 0, qb: 1, pa: 50, pb: 40, pab: 20, sp: U33 ? 'dados2' : null,
      init() { const sp = vnSp(); this.qa = 0; this.qb = Math.min(1, sp.quick.length - 1); const A = quickSet(sp, sp.quick[this.qa]), B = quickSet(sp, sp.quick[this.qb]); this.st = sp.items.map((_, i) => (A.has(i) ? 1 : 0) + (B.has(i) ? 2 : 0)); } };
    const RG = [['and', 'A ∩ B', 'Conjunción · A y B', '#0E7490', (a, b) => a && b], ['or', 'A ∪ B', 'Disyunción · A o B', '#A8327A', (a, b) => a || b], ['aonly', 'A − B', 'Solo A', '#e8590c', (a, b) => a && !b], ['bonly', 'B − A', 'Solo B', '#1098ad', (a, b) => b && !a], ['na', "A′", 'No A', '#868e96', a => !a], ['nb', "B′", 'No B', '#868e96', (a, b) => !b], ['none', '(A ∪ B)′', 'Ninguno', '#2f9e44', (a, b) => !a && !b], ['xor', 'A △ B', 'Uno solo de los dos', '#f08c00', (a, b) => a !== b]];
    /* SITIO · EST1-U3-T03: regiones extra para enlazar con el espacio muestral (un evento solo y la negación de la intersección) */
    if (U33) { RG.unshift(['a', 'A', 'Todo el evento A', '#e8590c', a => a], ['b', 'B', 'Todo el evento B', '#1c7ed6', (a, b) => b]); RG.push(['nand', '(A ∩ B)′', 'No ambos (negación de A ∩ B)', '#495057', (a, b) => !(a && b)]); }
    const VP = { A: 'M320 92.4 A115 115 0 1 0 320 257.6 A115 115 0 0 1 320 92.4 Z', L: 'M320 92.4 A115 115 0 0 1 320 257.6 A115 115 0 0 1 320 92.4 Z', B: 'M320 92.4 A115 115 0 1 1 320 257.6 A115 115 0 0 0 320 92.4 Z', U: 'M320 92.4 A115 115 0 1 0 320 257.6 A115 115 0 1 0 320 92.4 Z' };
    const vnSp = () => VN.sp ? SP[VN.sp] : getSp();
    function vennData() { const sp = vnSp(); let lists, R;
      if (VN.mode === 'el') { const W = totW(sp), g = k => sp.items.map((it, i) => ({ it, i })).filter(x => VN.st[x.i] === k), w = a => a.reduce((s, x) => s + x.it.w, 0);
        lists = { aonly: g(1), both: g(3), bonly: g(2), none: g(0) }; R = { aonly: F(w(lists.aonly), W), both: F(w(lists.both), W), bonly: F(w(lists.bonly), W), none: F(w(lists.none), W) };
      } else { const pa = VN.pa, pb = VN.pb, pab = VN.pab; lists = null; R = { aonly: F(pa - pab, 100), both: F(pab, 100), bonly: F(pb - pab, 100), none: F(100 - pa - pb + pab, 100) }; }
      return { sp, lists, R }; }
    function vennSVG(D) { const rg = RG.find(r => r[0] === VN.rg), pred = rg[4], col = rg[3]; let hl = '';
      const parts = [['A', 1, 0, 'aonly'], ['L', 1, 1, 'both'], ['B', 0, 1, 'bonly']]; parts.forEach(p => { if (pred(!!p[1], !!p[2])) hl += `<path class="vhl" d="${VP[p[0]]}" fill="${col}"/>`; });
      if (pred(false, false)) hl += `<path class="vhl" d="M10 10 H630 V330 H10 Z ${VP.U}" fill-rule="evenodd" fill="${col}"/>`;
      let lab = '';
      const put = (arr, cx, y0, cols, dx, dy, max, key) => { const shown = arr.slice(0, max); shown.forEach((x, k) => { const c = k % cols, r = Math.floor(k / cols), x0 = cx + (c - (Math.min(cols, shown.length) - 1) / 2) * dx; lab += `<text class="vlab vin" x="${x0}" y="${y0 + r * dy}" text-anchor="middle" fill="${x.it.col}" style="animation-delay:${Math.min(k, 20) * 40}ms">${escH(x.it.ic && x.it.ic.length < 3 && x.it.label.length < 3 ? x.it.ic + x.it.label : x.it.label)}</text>`; }); if (arr.length > max) lab += `<text class="vlab" x="${cx}" y="${y0 + Math.ceil(max / cols) * dy}" text-anchor="middle" fill="#64748b">+${arr.length - max} más</text>`; };
      const cnt = (t, x, y, c) => `<text class="vcnt" x="${x}" y="${y}" text-anchor="middle" fill="${c}">${t}</text>`;
      if (D.lists) { put(D.lists.aonly, 205, 140, 2, 66, 17, 14, 'a'); put(D.lists.both, 320, 140, 1, 0, 17, 7, 'l'); put(D.lists.bonly, 435, 140, 2, 66, 17, 14, 'b');
        const none = D.lists.none; const half = Math.ceil(Math.min(none.length, 28) / 2); put(none.slice(0, half), 66, 52, 2, 46, 17, 17, 'n1'); put(none.slice(half, 28), 574, 52, 2, 46, 17, 17, 'n2'); if (none.length > 28) lab += `<text class="vlab" x="574" y="322" text-anchor="middle" fill="#64748b">+${none.length - 28} más</text>`;
        lab += cnt(D.lists.aonly.length, 205, 122, '#e8590c') + cnt(D.lists.both.length, 320, 122, '#7048e8') + cnt(D.lists.bonly.length, 435, 122, '#1098ad') + cnt('n = ' + D.lists.none.length, 66, 36, '#2f9e44');
      } else { const t = (f, x, y, c) => `<text class="vcnt vin" x="${x}" y="${y}" text-anchor="middle" fill="${c}" style="font-size:20px">${ptxt(f)}</text>`; lab += t(D.R.aonly, 205, 180, '#e8590c') + t(D.R.both, 320, 180, '#7048e8') + t(D.R.bonly, 435, 180, '#1098ad') + t(D.R.none, 66, 60, '#2f9e44'); }
      return `<svg viewBox="0 0 640 340" role="img" aria-label="Diagrama de Venn de los eventos A y B dentro del espacio muestral"><rect x="10" y="10" width="620" height="320" rx="14" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="26" y="30" font-size="15" font-weight="800" fill="#334155" style="display:none"></text><text x="618" y="28" text-anchor="end" font-size="18" font-weight="800" fill="#334155">Ω</text>
        <circle cx="240" cy="175" r="115" fill="#e8590c" fill-opacity=".1" stroke="#e8590c" stroke-width="3"/><circle cx="400" cy="175" r="115" fill="#1c7ed6" fill-opacity=".1" stroke="#1c7ed6" stroke-width="3"/>${hl}
        <circle cx="240" cy="175" r="115" fill="none" stroke="#e8590c" stroke-width="3"/><circle cx="400" cy="175" r="115" fill="none" stroke="#1c7ed6" stroke-width="3"/>
        <text x="150" y="68" font-size="22" font-weight="800" fill="#e8590c">A</text><text x="490" y="68" font-size="22" font-weight="800" fill="#1c7ed6">B</text>${lab}</svg>`; }
    function vennOut(D) { const R = D.R, rg = RG.find(r => r[0] === VN.rg), pa = fadd(R.aonly, R.both), pb = fadd(R.bonly, R.both), pab = R.both, pu = fadd(fadd(R.aonly, R.both), R.bonly), prod = fmul(pa, pb), indep = prod.n === pab.n && prod.d === pab.d, excl = pab.n === 0;
      const cond = (x, y) => y.n === 0 ? '—' : ptex(fdiv(x, y)); let L;
      const pctx = t => t;
      switch (VN.rg) {
        case 'and': L = [['Conjunción (A y B): ocurren los dos a la vez = la zona de traslape', `P(A \\cap B) = ${ptex(pab)}`], ['Si fueran independientes, el producto P(A)·P(B) coincidiría', `P(A)\\cdot P(B) = ${ptex(pa)} \\cdot ${ptex(pb)} = ${ptex(prod)}`]]; break;
        case 'or': L = [['Disyunción (A o B): al menos uno ocurre', `P(A \\cup B) = P(A) + P(B) - P(A \\cap B)`], ['Se resta el traslape porque se contó dos veces', `= ${ptex(pa)} + ${ptex(pb)} - ${ptex(pab)} = ${ptex(pu)}`], ['Comprobación sumando zonas: solo A + ambos + solo B', `${ptex(R.aonly)} + ${ptex(R.both)} + ${ptex(R.bonly)} = ${ptex(pu)}`]]; break;
        case 'aonly': L = [['Solo A: A pero no B', `P(A \\setminus B) = P(A) - P(A \\cap B) = ${ptex(pa)} - ${ptex(pab)} = ${ptex(R.aonly)}`]]; break;
        case 'bonly': L = [['Solo B: B pero no A', `P(B \\setminus A) = P(B) - P(A \\cap B) = ${ptex(pb)} - ${ptex(pab)} = ${ptex(R.bonly)}`]]; break;
        case 'na': L = [['Complemento de A', `P(A') = 1 - P(A) = 1 - ${ptex(pa)} = ${ptex(fsub(F1, pa))}`]]; break;
        case 'nb': L = [['Complemento de B', `P(B') = 1 - P(B) = 1 - ${ptex(pb)} = ${ptex(fsub(F1, pb))}`]]; break;
        case 'a': L = [['Evento A: todo el círculo A (solo A y la zona común)', `P(A) = P(A \\setminus B) + P(A \\cap B) = ${ptex(R.aonly)} + ${ptex(pab)} = ${ptex(pa)}`]]; break;
        case 'b': L = [['Evento B: todo el círculo B (solo B y la zona común)', `P(B) = P(B \\setminus A) + P(A \\cap B) = ${ptex(R.bonly)} + ${ptex(pab)} = ${ptex(pb)}`]]; break;
        case 'nand': L = [['No ambos: negación de la intersección (ley de De Morgan: (A ∩ B)′ = A′ ∪ B′)', `P((A \\cap B)') = 1 - P(A \\cap B) = 1 - ${ptex(pab)} = ${ptex(fsub(F1, pab))}`]]; break;
        case 'none': L = [['Ni A ni B (ley de De Morgan: (A ∪ B)′ = A′ ∩ B′)', `P((A \\cup B)') = 1 - P(A \\cup B) = 1 - ${ptex(pu)} = ${ptex(R.none)}`]]; break;
        default: L = [['Exactamente uno de los dos (diferencia simétrica)', `P(A \\triangle B) = P(A) + P(B) - 2\\,P(A \\cap B) = ${ptex(pa)} + ${ptex(pb)} - 2 \\cdot ${ptex(pab)} = ${ptex(fadd(R.aonly, R.bonly))}`]]; }
      let sel = fi(''); const selP = (() => { let s = F0; [['aonly', 1, 0], ['both', 1, 1], ['bonly', 0, 1], ['none', 0, 0]].forEach(x => { if (rg[4](!!x[1], !!x[2])) s = fadd(s, R[x[0]]); }); return s; })();
      return `<div class="mb-2">${kpi(rg[1], pfx(selP), rg[3], 0)} <span class="small fw-bold" style="color:${rg[3]}">${rg[2]}</span></div>${stepsBox(L)}${leg([['A, B', 'los dos eventos'], ['A \\cap B', 'intersección = conjunción «A y B»'], ['A \\cup B', 'unión = disyunción «A o B»'], ['A \\setminus B', 'A pero no B'], ["A'", 'complemento de A'], ['P(A \\mid B)', 'probabilidad de A sabiendo que ocurrió B']])}
        <table class="table table-sm bg-white mt-2 mb-1" style="font-size:.86rem"><tbody><tr><td>P(A)</td><td>${pfx(pa)}</td><td>P(B)</td><td>${pfx(pb)}</td></tr><tr><td>P(A∩B)</td><td>${pfx(pab)}</td><td>P(A∪B)</td><td>${pfx(pu)}</td></tr><tr><td>P(A | B)</td><td>${cond(pab, pb) === '—' ? '—' : pfx(fdiv(pab, pb))}</td><td>P(B | A)</td><td>${cond(pab, pa) === '—' ? '—' : pfx(fdiv(pab, pa))}</td></tr></tbody></table>
        ${tag(indep ? 'Independientes: P(A∩B) = P(A)·P(B)' : 'No independientes', indep ? '#2f9e44' : '#e03131')} ${tag(excl ? 'Mutuamente excluyentes (A∩B = ∅)' : 'Se traslapan', excl ? '#7048e8' : '#868e96')}`; }
    function vnR() { const sp = vnSp(), D = vennData(); vnSpBar(); const N = sp.items.length;
      $('#vn-rg').innerHTML = RG.map(r => `<button class="btn btn-sm ${VN.rg === r[0] ? 'text-white' : ''}" style="border:2px solid ${r[3]};color:${VN.rg === r[0] ? '#fff' : r[3]};background:${VN.rg === r[0] ? r[3] : '#fff'}" data-r="${r[0]}" title="${r[2]}">${r[1]}</button>`).join('');
      if (VN.mode === 'el') { const opts = sp.quick.map((q, i) => `<option value="${i}">${q[0]}</option>`).join('') + '<option value="c">Personalizado (tú eliges)</option>'; $('#vn-qa').innerHTML = opts; $('#vn-qb').innerHTML = opts;
        const isQ = (bit, q) => { const S = quickSet(sp, sp.quick[q] || sp.quick[0]); return sp.items.every((_, i) => !!(VN.st[i] & bit) === S.has(i)); };
        let qa = sp.quick.findIndex((_, q) => isQ(1, q)), qb = sp.quick.findIndex((_, q) => isQ(2, q)); $('#vn-qa').value = qa < 0 ? 'c' : qa; $('#vn-qb').value = qb < 0 ? 'c' : qb;
        $('#vn-chips').innerHTML = sp.items.map((it, i) => chipHTML(it, i, ['s0', 'sA', 'sB', 'sAB'][VN.st[i]] + (N > 20 ? ' sm' : ''), false)).join(''); }
      $('#vn-svg').innerHTML = vennSVG(D); $('#vn-out').innerHTML = vennOut(D); }
    /* SITIO · EST1-U3-T03: el Venn elige su experimento (dos dados o tres monedas) y recuerda la negación */
    const VN_SP = [['dados2', '🎲 Dos dados (36)', '#1c7ed6'], ['monedas3', '🪙 Tres monedas (8)', '#f08c00']];
    function vnSpBar() {
      if (!U33) return; let bar = $('#vn-sp');
      if (!bar) { $('#vn-tabs').insertAdjacentHTML('beforebegin', '<div class="tabp mb-2" id="vn-sp" role="group" aria-label="Experimento del diagrama de Venn"></div><div class="tip-box small mb-2 u33-neg"><b>Negación (complemento):</b> A′ es todo lo que está en Ω y <b>fuera</b> de A. Pulsa A′, B′ o (A ∪ B)′: $P(A\') = 1 - P(A)$.</div>'); bar = $('#vn-sp'); math(bar.nextElementSibling); }
      bar.innerHTML = VN_SP.map(x => `<button type="button" style="--c:${x[2]}" class="${VN.sp === x[0] ? 'on' : ''}" data-vsp="${x[0]}">${x[1]}</button>`).join('');
    }
    function vnSetup() {
      if (U33) $('#s5').addEventListener('click', e => { const b = e.target.closest('[data-vsp]'); if (!b) return; VN.sp = b.dataset.vsp; VN.init(); vnR(); });
      $('#vn-tabs').addEventListener('click', e => { const b = e.target.closest('[data-vm]'); if (!b) return; VN.mode = b.dataset.vm; $$('#vn-tabs .nav-link').forEach(x => x.classList.toggle('active', x === b)); $('#vn-el').hidden = VN.mode !== 'el'; $('#vn-pr').hidden = VN.mode !== 'pr'; vnR(); });
      $('#vn-rg').addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (!b) return; VN.rg = b.dataset.r; vnR(); });
      $('#vn-chips').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i; VN.st[i] = (VN.st[i] + 1) % 4; vnR(); });
      const setQ = bit => e => { const v = e.target.value; if (v === 'c') return; const sp = vnSp(), S = quickSet(sp, sp.quick[+v]); VN.st = VN.st.map((s, i) => (s & (3 - bit)) | (S.has(i) ? bit : 0)); vnR(); };
      $('#vn-qa').addEventListener('change', setQ(1)); $('#vn-qb').addEventListener('change', setQ(2));
      const sl = () => { let pa = +$('#pa').value, pb = +$('#pb').value, pab = +$('#pab').value; const lo = Math.max(0, pa + pb - 100), hi = Math.min(pa, pb); pab = Math.min(hi, Math.max(lo, pab)); $('#pab').min = lo; $('#pab').max = hi; $('#pab').value = pab; VN.pa = pa; VN.pb = pb; VN.pab = pab; $('#pa-v').textContent = pa; $('#pb-v').textContent = pb; $('#pab-v').textContent = pab; vnR(); };
      ['pa', 'pb', 'pab'].forEach(id => $('#' + id).addEventListener('input', sl)); sl(); }
    RENDERS.push(vnR);

    /* ===================== 6. Avanzado: eventos compuestos ===================== */
    const ADV = { rows: [{ sp: 'moneda', sel: new Set([0]) }, { sp: 'moneda', sel: new Set([0]) }], op: 'and', repl: true, sim: null };
    const ADV_ORDER = ['moneda', 'dado', 'baraja', 'semana', 'meses'];
    const spOptions = sel => [...SP_ORDER, 'custom'].map(id => `<option value="${id}" ${id === sel ? 'selected' : ''}>${(id === 'custom' ? '🧩 Vector personalizado' : SP[id].icon + ' ' + SP[id].name)}</option>`).join('');
    const defSel = sp => { const q = sp.quick[0]; const s = q ? quickSet(sp, q) : new Set([0]); return s.size ? s : new Set([0]); };
    function noRepl(sp, sets) { const k = sets.length, N = totW(sp); if (k > N) return null; const cnt = {};
      sp.items.forEach((it, i) => { let m = 0; sets.forEach((s, j) => { if (s.has(i)) m |= (1 << j); }); cnt[m] = (cnt[m] || 0) + it.w; }); const masks = Object.keys(cnt).map(Number);
      const rec = j => { if (j === k) return 1; let t = 0; for (const m of masks) { if (!(m & (1 << j)) || cnt[m] <= 0) continue; const c = cnt[m]; cnt[m]--; t += c * rec(j + 1); cnt[m]++; } return t; };
      const fav = rec(0); let den = 1; for (let j = 0; j < k; j++) den *= (N - j); return { fav, den, p: F(fav, den) }; }
    function advCalc() { const rows = ADV.rows.map(r => { const sp = spOf(r.sp); return { r, sp, n: sp.items.length, m: r.sel.size, p: pOfSet(sp, r.sel) }; });
      const k = rows.length, same = rows.every(x => x.r.sp === rows[0].r.sp), allowed = k > 1 && same, repl = ADV.repl || !allowed, and = ADV.op === 'and';
      const prefix = j => { const rs = rows.slice(0, j);
        if (repl) { if (and) return rs.reduce((a, x) => fmul(a, x.p), F1); return fsub(F1, rs.reduce((a, x) => fmul(a, fsub(F1, x.p)), F1)); }
        const sp = rs[0].sp; if (and) { const r = noRepl(sp, rs.map(x => x.r.sel)); return r ? r.p : null; }
        const comp = rs.map(x => new Set(sp.items.map((_, i) => i).filter(i => !x.r.sel.has(i)))); const r = noRepl(sp, comp); return r ? fsub(F1, r.p) : null; };
      return { rows, k, same, allowed, repl, and, prefix, total: prefix(k) }; }
    function advR() { const C = advCalc(), { rows, k } = C;
      $('#ad-rows').innerHTML = rows.map((x, i) => { const col = PAL[i % PAL.length], sp = x.sp;
        return `<div class="erow" data-r="${i}" style="--c:${col}"><div class="eh"><span class="en">${i + 1}</span><select class="form-select form-select-sm ad-sp" aria-label="Experimento">${spOptions(x.r.sp)}</select><span class="small text-muted">evento E<sub>${i + 1}</sub></span>${k > 2 ? `<button class="btn btn-sm btn-outline-danger rounded-pill ad-del" title="Quitar"><i class="bi bi-x-lg"></i></button>` : ''}<span class="ep">${kpi(`P(E${i + 1})`, pfx(x.p), col, 0)}</span></div>
          <div class="d-flex flex-wrap gap-1 mb-1">${sp.quick.slice(0, 6).map((q, qi) => `<button class="btn btn-sm btn-outline-secondary rounded-pill py-0 ad-q" data-q="${qi}" style="font-size:.74rem">${q[0]}</button>`).join('')}</div>
          <div class="chips">${sp.items.map((it, j) => chipHTML(it, j, (x.r.sel.has(j) ? 'sel' : '') + (sp.items.length > 20 ? ' sm' : ''), false)).join('')}</div></div>`; }).join('');
      $('#ad-add').disabled = k >= 5; $('#ad-cnt').textContent = `${k} de 5 eventos (mínimo 2)`;
      $$('#ad-op button').forEach(b => b.classList.toggle('active', b.dataset.o === ADV.op)); $$('#ad-rp button').forEach(b => { b.classList.toggle('active', (b.dataset.r === '1') === C.repl); b.disabled = !C.allowed && b.dataset.r === '0'; });
      $('#ad-rn').innerHTML = C.allowed ? (C.repl ? 'Con reemplazo: cada intento es independiente (el resultado se «devuelve»).' : 'Sin reemplazo: el resultado ya no se devuelve, así que los eventos <b>dependen</b> unos de otros.') : (k > 1 ? 'El modo «sin reemplazo» solo existe cuando todos los eventos son del mismo experimento (por ejemplo, sacar varias cartas).' : 'Con un solo evento no hay combinación todavía: agrega otro para combinar.');
      advOmega(C); advOut(C); }
    function advOut(C) { const { rows, k } = C, out = $('#ad-out'); if (C.total === null) { out.innerHTML = '<div class="alert alert-warning mb-0">No hay suficientes elementos para sacar tantos sin reemplazo.</div>'; return; }
      const sym = C.and ? '\\cap' : '\\cup', symN = C.and ? 'conjunción (Y)' : 'disyunción (O)', names = rows.map((_, i) => `E_{${i + 1}}`), inter = names.join(` ${sym} `), L = [];
      L.push(['Probabilidad de cada evento (casos favorables ÷ casos posibles)', rows.map((x, i) => `P(E_{${i + 1}}) = ${rowTex(x)}`).join(' \\qquad ')]);
      if (k === 1) L.push(['Un solo evento: la probabilidad es la clásica', `P(E_1) = ${ptex(C.total)}`]);
      else if (C.repl && C.and) { L.push([`Eventos independientes (con reemplazo): la conjunción se obtiene multiplicando`, `P(${inter}) = ${names.map(n => `P(${n})`).join(' \\cdot ')}`]);
        L.push(['Se sustituyen los valores y se multiplica', `${rows.map(x => ptex(x.p)).join(' \\cdot ')} = ${rawProd(rows)}${MODE.dec ? '' : ' = ' + ptex(C.total)}${MODE.dec ? ' \\approx ' + ptex(C.total) : ''}`]); }
      else if (C.repl && !C.and) { L.push(['Disyunción: «al menos uno». Es más fácil con el complemento (ninguno ocurre)', `P(${inter}) = 1 - ${names.map(n => `P(${n}')`).join(' \\cdot ')}`]);
        L.push(['Cada complemento es 1 − P(E)', rows.map((x, i) => `P(E_{${i + 1}}') = ${ptex(fsub(F1, x.p))}`).join(' \\quad ')]); L.push(['Se multiplican los complementos y se resta a 1', `1 - ${rows.map(x => ptex(fsub(F1, x.p))).join(' \\cdot ')} = 1 - ${ptex(rows.reduce((a, x) => fmul(a, fsub(F1, x.p)), F1))} = ${ptex(C.total)}`]); }
      else { const sp = rows[0].sp, sets = C.and ? rows.map(x => x.r.sel) : rows.map(x => new Set(sp.items.map((_, i) => i).filter(i => !x.r.sel.has(i)))), r = noRepl(sp, sets), N = totW(sp), den = Array.from({ length: k }, (_, j) => N - j);
        L.push([`Sin reemplazo hay ${den.join(' × ')} = ${fmtN(r.den)} secuencias posibles y cada extracción depende de las anteriores`, `P(${inter}) = P(E_1)\\,P(E_2 \\mid E_1)\\cdots`]);
        if (C.and) L.push(['Se cuentan las secuencias favorables (conteo exacto) y se divide', `\\frac{${fmtN(r.fav)}}{${fmtN(r.den)}} = ${ptex(C.total)}`]);
        else L.push(['Disyunción sin reemplazo: 1 − P(ningún evento)', `1 - \\frac{${fmtN(r.fav)}}{${fmtN(r.den)}} = 1 - ${ptex(r.p)} = ${ptex(C.total)}`]); }
      const sizes = rows.map(x => x.n), uni = rows.every(x => x.sp.items.every(i => i.w === 1));
      const cum = []; for (let j = 1; j <= k; j++) cum.push(C.prefix(j));
      const fl = j => (j === 1 ? 'E₁' : C.and ? 'E₁…E' + 'ⓘ₂₃₄₅'.charAt(j - 1 + 1 > 4 ? 4 : j - 1 + 1).replace('ⓘ', '') : 'E₁…E' + j);
      const lbl = j => j === 1 ? 'E1' : (C.and ? 'E1' + Array.from({ length: j - 1 }, (_, t) => ' ∩ E' + (t + 2)).join('') : 'E1' + Array.from({ length: j - 1 }, (_, t) => ' ∪ E' + (t + 2)).join(''));
      const funnel = cum.map((p, j) => `<div class="fb"><span class="fl">${lbl(j + 1)}</span><span class="bb" style="--c:${PAL[j % PAL.length]};--w:${Math.max(1.5, 100 * fval(p) * .62)}%;--k:${j}">${ptxt(p)}</span></div>`).join('');
      const pt = fval(C.total), odds = pt > 0 && 1 / pt >= 1.5 ? Math.round(1 / pt) : null;
      out.innerHTML = `<div class="demo"><div class="demo-t"><i class="bi bi-calculator-fill"></i>Resultado: ${C.and ? 'se cumplen todos los eventos' : 'se cumple al menos uno'} (${symN})</div>
        <div class="row g-4"><div class="col-lg-7">${stepsBox(L)}${leg([['E_i', 'evento elegido en la etapa i'], ['P(E_i)', 'probabilidad de ese evento'], ["E_i'", 'complemento: no ocurre E<sub>i</sub>'], ['\\cap', 'conjunción «Y»: ocurren todos'], ['\\cup', 'disyunción «O»: ocurre al menos uno'], ['\\prod', 'producto de los factores'], ['\\mid', '«dado que» (condicional)']])}</div><div class="col-lg-5"><div class="vis" style="padding:.8rem"><div class="small fw-bold mb-1">Cómo va cambiando la probabilidad al sumar eventos</div><div class="funnel">${funnel}</div></div>
        <div class="text-center mt-3">${kpi('Probabilidad', pfx(C.total), '#7048e8', 0)} ${kpi('Porcentaje', dec2(pt * 100) + ' %', '#e8590c', 1)} ${odds ? kpi('Aprox.', '1 de cada ' + fmtN(odds), '#2f9e44', 2) : ''}</div>
        <div class="meter mt-3"><span style="--w:${pt * 100}%;background:#7048e8">${pt > .08 ? dec2(pt * 100) + ' %' : ''}</span></div>
        <div class="d-flex align-items-center gap-2 mt-3 flex-wrap"><button class="btn btn-dark rounded-pill btn-sm" id="ad-sim"><i class="bi bi-dice-3-fill me-1"></i>Simular 1000 intentos</button><span class="small" id="ad-sim-o">${ADV.sim ? simHTML(ADV.sim, C.total) : ''}</span></div></div></div></div>`; }
    function rowTex(x) { const uni = x.sp.items.every(i => i.w === 1), W = totW(x.sp), w = [...x.r.sel].reduce((s, i) => s + x.sp.items[i].w, 0), raw = uni ? `\\frac{${x.m}}{${x.n}}` : `\\frac{${w}}{${W}}`; return MODE.dec ? `${raw} = ${ptex(x.p)}` : (fred(w, W).d !== W ? `${raw} = ${ptex(x.p)}` : raw); }
    function rawProd(rows) { const n = rows.reduce((a, x) => a * x.p.n, 1), d = rows.reduce((a, x) => a * x.p.d, 1); return MODE.dec ? ptex(rows.reduce((a, x) => fmul(a, x.p), F1)) : `\\frac{${n}}{${d}}`; }
    function simHTML(s, p) { return `Éxitos: <b>${s.ok}</b> de ${s.n} → p̂ = <b>${dec2(s.ok / s.n)}</b> (teórica ${dec2(fval(p))}) <span class="och sm" style="--c:#7048e8;animation:none">${dec2(Math.abs(s.ok / s.n - fval(p)))} de diferencia</span>`; }
    function advSim() { const C = advCalc(), n = 1000; let ok = 0; const draw = (sp, W) => { let r = Math.random() * W, a = 0; for (let i = 0; i < sp.items.length; i++) { a += sp.items[i].w; if (r < a) return i; } return sp.items.length - 1; };
      for (let t = 0; t < n; t++) { let hit;
        if (C.repl) { const h = C.rows.map(x => x.r.sel.has(draw(x.sp, totW(x.sp)))); hit = C.and ? h.every(Boolean) : h.some(Boolean); }
        else { const sp = C.rows[0].sp, units = []; sp.items.forEach((it, i) => { for (let q = 0; q < it.w; q++) units.push(i); }); for (let i = units.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [units[i], units[j]] = [units[j], units[i]]; } const h = C.rows.map((x, j) => x.r.sel.has(units[j])); hit = C.and ? h.every(Boolean) : h.some(Boolean); }
        if (hit) ok++; }
      ADV.sim = { ok, n }; $('#ad-sim-o').innerHTML = simHTML(ADV.sim, C.total); }
    const ADV_PRE = [['🪙🪙 Dos monedas: dos soles', () => ({ rows: [['moneda', 'Sol'], ['moneda', 'Sol']], op: 'and', repl: true })], ['🎲🎲 Dos dados: par y luego mayor que 4', () => ({ rows: [['dado', 'Pares'], ['dado', 'Mayor que 4']], op: 'and', repl: true })], ['🎲🎲 Dos dados: al menos un primo', () => ({ rows: [['dado', 'Primos'], ['dado', 'Primos']], op: 'or', repl: true })],
      ['🪙🎲 Sol y número par', () => ({ rows: [['moneda', 'Sol'], ['dado', 'Pares']], op: 'and', repl: true })], ['🪙🪙🪙 Tres soles seguidos', () => ({ rows: [['moneda', 'Sol'], ['moneda', 'Sol'], ['moneda', 'Sol']], op: 'and', repl: true })],
      ['🃏 Dos cartas: as y luego corazón (sin reemplazo)', () => ({ rows: [['baraja', 'Ases'], ['baraja', 'Corazones']], op: 'and', repl: false })], ['📅 Día laboral O mes de verano', () => ({ rows: [['semana', 'Laborales'], ['meses', 'Verano (Jun–Ago)']], op: 'or', repl: true })], ['✋ Los 5 a la vez', () => ({ rows: [['moneda', 'Sol'], ['dado', 'Mayor que 4'], ['baraja', 'Corazones'], ['semana', 'Fin de semana'], ['meses', 'Con 31 días']], op: 'and', repl: true })]];
    /* Espacio muestral combinado, animado */
    function advOmega(C) { const el = $('#ad-omega'), { rows, k } = C, sp0 = rows[0].sp, sizes = rows.map(x => x.n), uni = rows.every(x => x.sp.items.every(i => i.w === 1)), and = C.and;
      if (!C.repl && !uni) { el.innerHTML = '<div class="alert alert-info mb-0">Sin reemplazo con resultados de distinto peso: el espacio muestral se cuenta por «unidades» (ver el cálculo abajo).</div>'; return; }
      const tot = C.repl ? sizes.reduce((a, b) => a * b, 1) : sizes.reduce((a, _, j) => a * Math.max(0, sizes[0] - j), 1);
      const hit = t => { const h = t.map((i, j) => rows[j].r.sel.has(i)); return and ? h.every(Boolean) : h.some(Boolean); };
      const tuples = [], LIM = 216, idx = Array(k).fill(0); let fav = 0, done = false;
      const next = () => { for (let d = k - 1; d >= 0; d--) { if (++idx[d] < sizes[d]) return true; idx[d] = 0; } return false; };
      let guard = 0; while (!done && guard++ < 400000) { const t = idx.slice(), ok = C.repl || new Set(t).size === k; if (ok) { const h = hit(t); if (h) fav++; if (tuples.length < LIM) tuples.push([t, h]); } if (!next()) done = true; }
      const exact = tot <= 400000;
      const col = and ? '#7048e8' : '#e8590c', lab = (r, i) => `${rows[r].sp.items[i].ic || ''}${escH(rows[r].sp.items[i].label)}`;
      let vis;
      if (k === 2 && sizes[0] <= 13 && sizes[1] <= 13 && C.repl) { const a = rows[0], b = rows[1];
        vis = `<div style="overflow-x:auto"><table class="sgm" style="--hc:${col}"><thead><tr><th class="corner">E₁ ↓ &nbsp; E₂ →</th>${b.sp.items.map((it, j) => `<th class="${b.r.sel.has(j) ? 'on2' : ''}">${lab(1, j)}</th>`).join('')}</tr></thead><tbody>${a.sp.items.map((it, i) => `<tr><th class="${a.r.sel.has(i) ? 'on1' : ''}">${lab(0, i)}</th>${b.sp.items.map((it2, j) => { const h = hit([i, j]); return `<td class="c ${h ? 'hit' : 'no'}" style="--d:${(i + j) * 70}ms">${escH(it.label)}·${escH(it2.label)}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>`; }
      else vis = `<div class="chips" style="max-height:260px;overflow:auto">${tuples.map(([t, h], q) => `<span class="och sm ${h ? 'sel' : ''}" style="--c:${col};--k:${Math.min(q, 60)}">${t.map((i, j) => escH(rows[j].sp.items[i].label)).join('·')}</span>`).join('')}${tot > tuples.length ? `<span class="och sm" style="--c:#868e96">… y ${fmtN(tot - tuples.length)} más</span>` : ''}</div>`;
      const nm = C.repl ? sizes.join(' \\cdot ') : sizes.map((n, j) => `${sizes[0] - j}`).join(' \\cdot '), ms = rows.map(x => x.m);
      const L = [];
      L.push(C.repl ? `|\\Omega| = ${Array.from({ length: k }, (_, j) => `n_{${j + 1}}`).join(' \\cdot ')} = ${nm} = ${fmtN(tot)}` : `|\\Omega| = n\\,(n-1)\\cdots(n-k+1) = ${nm} = ${fmtN(tot)}`);
      if (C.repl && and) L.push(`|E_1 \\cap \\dots \\cap E_{${k}}| = ${Array.from({ length: k }, (_, j) => `m_{${j + 1}}`).join(' \\cdot ')} = ${ms.join(' \\cdot ')} = ${fmtN(ms.reduce((a, b) => a * b, 1))}`);
      if (C.repl && !and) L.push(`|E_1 \\cup \\dots \\cup E_{${k}}| = |\\Omega| - \\prod_{i}(n_i - m_i) = ${fmtN(tot)} - ${rows.map(x => x.n - x.m).join(' \\cdot ')} = ${fmtN(fav)}`);
      if (!C.repl) L.push(`\\text{casos favorables} = ${fmtN(fav)}`);
      L.push(`P = \\frac{\\text{casos favorables}}{|\\Omega|} = \\frac{${fmtN(fav)}}{${fmtN(tot)}} = ${ptex(fred(fav, tot))}`);
      el.innerHTML = `<div class="demo"><div class="demo-t"><i class="bi bi-grid-3x3-gap-fill"></i>Espacio muestral combinado Ω<button class="btn btn-sm btn-outline-dark rounded-pill" style="float:right" id="ad-replay"><i class="bi bi-arrow-repeat me-1"></i>Repetir animación</button></div>
        <p class="small mb-2">Cada casilla es un resultado posible del experimento completo: ${k === 2 ? 'fila = primer evento, columna = segundo.' : 'se listan las k etapas en orden.'} <span class="och sm sel" style="--c:${col};animation:none">favorable</span> <span class="och sm" style="--c:#94a3b8;animation:none">no favorable</span></p>
        ${vis}${exact ? '' : '<div class="small text-muted">Se muestran solo algunos resultados.</div>'}
        <div class="row g-2 mt-1"><div class="col-lg-7">${L.map(t => fd(t)).join('')}</div><div class="col-lg-5">${kpi('|Ω|', fmtN(tot), '#1c7ed6', 0)} ${kpi('Favorables', fmtN(fav), col, 1)} ${kpi('P', pfx(fred(fav, tot)), '#2f9e44', 2)}</div></div>
        ${leg([['\\Omega', 'espacio muestral combinado: todas las secuencias posibles'], ['|\\Omega|', 'cuántos resultados tiene Ω'], ['n_i', 'número de resultados posibles del experimento i'], ['m_i', 'resultados que cumplen el evento E<sub>i</sub>'], ['E_i', 'evento elegido en la etapa i'], ['\\prod', 'producto de todos los factores']])}</div>`; }
    function advSetup() { const ro = $('#ad-rows');
      ro.addEventListener('change', e => { const s = e.target.closest('.ad-sp'); if (!s) return; const i = +s.closest('.erow').dataset.r; ADV.rows[i].sp = s.value; ADV.rows[i].sel = defSel(spOf(s.value)); ADV.sim = null; advR(); });
      ro.addEventListener('click', e => { const row = e.target.closest('.erow'); if (!row) return; const i = +row.dataset.r, r = ADV.rows[i];
        if (e.target.closest('.ad-del') && ADV.rows.length > 2) { ADV.rows.splice(i, 1); ADV.sim = null; advR(); return; }
        const q = e.target.closest('.ad-q'); if (q) { r.sel = quickSet(spOf(r.sp), spOf(r.sp).quick[+q.dataset.q]); ADV.sim = null; advR(); return; }
        const c = e.target.closest('[data-i]'); if (c) { const j = +c.dataset.i; r.sel.has(j) ? r.sel.delete(j) : r.sel.add(j); ADV.sim = null; advR(); } });
      $('#ad-add').addEventListener('click', () => { if (ADV.rows.length >= 5) return; const id = ADV_ORDER[ADV.rows.length % ADV_ORDER.length]; ADV.rows.push({ sp: id, sel: defSel(SP[id]) }); ADV.sim = null; advR(); });
      $('#ad-op').addEventListener('click', e => { const b = e.target.closest('[data-o]'); if (!b) return; ADV.op = b.dataset.o; ADV.sim = null; advR(); });
      $('#ad-rp').addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (!b || b.disabled) return; ADV.repl = b.dataset.r === '1'; ADV.sim = null; advR(); });
      $('#ad-out').addEventListener('click', e => { if (e.target.closest('#ad-sim')) advSim(); });
      $('#ad-omega').addEventListener('click', e => { if (e.target.closest('#ad-replay')) advOmega(advCalc()); });
      $('#ad-pre').innerHTML = ADV_PRE.map((p, i) => `<button class="btn btn-sm btn-outline-primary rounded-pill" data-p="${i}">${p[0]}</button>`).join('');
      $('#ad-pre').addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (!b) return; const P = ADV_PRE[+b.dataset.p][1](); ADV.rows = P.rows.map(([id, qn]) => { const sp = SP[id], q = sp.quick.find(x => x[0] === qn); return { sp: id, sel: q ? quickSet(sp, q) : defSel(sp) }; }); ADV.op = P.op; ADV.repl = P.repl; ADV.sim = null; advR(); }); }
    RENDERS.push(advR);

    /* ===================== 7. Condicional y Bayes ===================== */
    const BY_PRE = { maq: { n: 3, ev: 'la pieza sale defectuosa', rows: [['Máquina A', 50, 2], ['Máquina B', 30, 3], ['Máquina C', 20, 5]] }, med: { n: 2, ev: 'la prueba da positivo', rows: [['Enfermo', 1, 99], ['Sano', 99, 5]] }, art: { n: 2, ev: 'el artefacto sale descompuesto', rows: [['Línea 1', 60, 3], ['Línea 2', 40, 6]] } };
    const BY = { n: 3, ev: BY_PRE.maq.ev, rows: BY_PRE.maq.rows.map(r => ({ name: r[0], w: r[1], l: r[2] })).concat([{ name: 'Máquina D', w: 10, l: 4 }]) };
    function byCalc() { const rows = BY.rows.slice(0, BY.n), W = rows.reduce((s, r) => s + r.w, 0); const pri = rows.map(r => F(r.w, W)), lik = rows.map(r => F(r.l, 100)), joint = pri.map((p, i) => fmul(p, lik[i])), pE = joint.reduce((a, b) => fadd(a, b), F0); return { rows, pri, lik, joint, pE, post: joint.map(j => pE.n === 0 ? null : fdiv(j, pE)) }; }
    function byR() { const C = byCalc(), n = BY.n, el = $('#by-rows');
      if (!el.dataset.built || +el.dataset.n !== n) { el.dataset.built = 1; el.dataset.n = n; el.innerHTML = C.rows.map((r, i) => `<div class="hyp-row" style="--c:${PAL[i]}"><span class="hn">H<sub>${i + 1}</sub></span><div><label>Hipótesis (nombre) · peso</label><div class="input-group input-group-sm"><input class="form-control by-nm" data-i="${i}" aria-label="Nombre de la hipótesis H${i + 1}" value="${escH(r.name)}" maxlength="16"><input type="number" class="form-control by-w" data-i="${i}" aria-label="Peso de la hipótesis H${i + 1}" value="${r.w}" min="1" max="999" style="max-width:70px"></div></div><div><label>P(E | H<sub>${i + 1}</sub>) = <b class="by-lv">${r.l}</b> %</label><input type="range" class="form-range by-l" data-i="${i}" min="0" max="100" value="${r.l}"></div></div>`).join(''); }
      /* el campo de evidencia no se vuelve a dibujar mientras se escribe en él (si no, perdía el foco tras cada letra) */
      if (!$('#by-evt')) $('#by-ev').innerHTML = `Evidencia <b>E</b>: <input class="form-control form-control-sm d-inline-block" id="by-evt" style="width:260px" value="${escH(BY.ev)}" maxlength="40">`;
      else if (document.activeElement !== $('#by-evt')) $('#by-evt').value = BY.ev;
      $$('#by-n button').forEach(b => b.classList.toggle('active', +b.dataset.n === n));
      const out = $('#by-out'); if (C.pE.n === 0) { out.innerHTML = '<div class="alert alert-warning">P(E) = 0: con esos datos la evidencia es imposible y Bayes no se puede calcular.</div>'; return; }
      const terms = C.rows.map((r, i) => `${ptex(C.pri[i])} \\cdot ${ptex(C.lik[i])}`).join(' + '), tj = C.joint.map(j => ptex(j)).join(' + ');
      const L = [['Probabilidad total de la evidencia: se suma por cada hipótesis', `P(E) = \\sum_{i} P(H_i)\\,P(E \\mid H_i) = ${terms}`], ['Cada término es P(Hᵢ ∩ E) (rama del árbol)', `P(E) = ${tj} = ${ptex(C.pE)}`],
        ...C.rows.map((r, i) => [i === 0 ? 'Bayes: la probabilidad de cada hipótesis ya sabiendo que ocurrió E' : '', `P(H_{${i + 1}} \\mid E) = \\frac{P(H_{${i + 1}})\\,P(E \\mid H_{${i + 1}})}{P(E)} = \\frac{${ptex(C.joint[i])}}{${ptex(C.pE)}} = ${ptex(C.post[i])}`])];
      const best = C.post.reduce((b, p, i) => fval(p) > fval(C.post[b]) ? i : b, 0);
      const tree = (() => { const H = 70 * n + 20, W = 560; let s = ''; C.rows.forEach((r, i) => { const y = 40 + i * 70, col = PAL[i]; s += `<path class="te" pathLength="1" d="M40,${H / 2} C110,${H / 2} 110,${y} 180,${y}" style="--d:${i * .2}s;stroke:${col}"/><text class="tt" x="110" y="${(H / 2 + y) / 2 - 6}" text-anchor="middle" style="--d:${i * .2 + .4}s">${ptxt(C.pri[i])}</text><circle class="tn" cx="180" cy="${y}" r="9" fill="${col}" style="--d:${i * .2 + .4}s"/><text class="tl" x="180" y="${y - 16}" text-anchor="middle" style="fill:${col}">${escH(r.name)}</text>`;
          [[0, C.lik[i], 'E', '#e03131'], [1, fsub(F1, C.lik[i]), 'E′', '#adb5bd']].forEach(([k, f, nm, cc]) => { const y2 = y - 17 + k * 34; s += `<path class="te" pathLength="1" d="M180,${y} C240,${y} 250,${y2} 320,${y2}" style="--d:${i * .2 + .5}s;stroke:${cc}"/><text class="tt" x="262" y="${(y + y2) / 2 - 3}" text-anchor="middle" style="--d:${i * .2 + .9}s">${ptxt(f)}</text><circle class="tn" cx="320" cy="${y2}" r="6" fill="${cc}" style="--d:${i * .2 + .9}s"/><text class="tl" x="332" y="${y2 + 4}" style="${k ? 'fill:#868e96' : ''}">${nm}${k ? '' : ' → ' + ptxt(C.joint[i])}</text>`; }); });
        return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px" role="img" aria-label="Diagrama de árbol del teorema de Bayes: cada hipótesis con su peso y la probabilidad de la evidencia"><circle class="tn" cx="40" cy="${H / 2}" r="14" fill="#0f172a"/><text x="40" y="${H / 2 + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">Ω</text>${s}</svg>`; })();
      const bars = C.rows.map((r, i) => `<div class="mb-2"><div class="small fw-bold" style="color:${PAL[i]}">${escH(r.name)}${i === best ? ' ★' : ''}</div><div class="pbar"><span class="pl" style="width:60px">antes</span><span class="pt"><i style="--c:#adb5bd;--w:${100 * fval(C.pri[i])}%"></i></span><span class="pv" style="width:90px">${pfx(C.pri[i])}</span></div><div class="pbar"><span class="pl" style="width:60px">después</span><span class="pt"><i style="--c:${PAL[i]};--w:${100 * fval(C.post[i])}%;--k:2"></i></span><span class="pv" style="width:90px">${pfx(C.post[i])}</span></div></div>`).join('');
      out.innerHTML = `<div class="row g-4"><div class="col-lg-6"><div class="vis">${tree}<div class="cap">Árbol: hipótesis → evidencia. Las ramas rojas (E) suman P(E).</div></div><div class="mt-3 text-center">${kpi('P(E)', pfx(C.pE), '#e03131', 0)} ${kpi('Más probable', escH(C.rows[best].name), PAL[best], 1)} ${kpi('P(H|E)', pfx(C.post[best]), '#2f9e44', 2)}</div></div><div class="col-lg-6"><div class="vis" style="padding:.8rem"><div class="small fw-bold mb-2">Probabilidad de cada hipótesis, antes y después de saber que ${escH(BY.ev)}</div>${bars}</div></div></div><div class="mt-3">${stepsBox(L)}${leg([['H_i', 'hipótesis i (las causas posibles)'], ['E', 'evidencia que ya observamos'], ['P(H_i)', 'probabilidad previa (a priori)'], ['P(E \\mid H_i)', 'verosimilitud: qué tan probable es E si H_i es cierta'], ['P(E)', 'probabilidad total de la evidencia'], ['P(H_i \\mid E)', 'probabilidad posterior (después de ver E)'], ['\\sum', 'suma sobre todas las hipótesis']])}</div>`; }
    function bySetup() { $('#by-pre').innerHTML = `<button class="btn btn-sm btn-outline-primary rounded-pill" data-p="maq">🏭 Máquinas</button><button class="btn btn-sm btn-outline-primary rounded-pill" data-p="med">🩺 Prueba médica</button><button class="btn btn-sm btn-outline-primary rounded-pill" data-p="art">🔧 Artefacto descompuesto</button>`;
      const reset = () => { $('#by-rows').dataset.built = ''; byR(); };
      $('#by-pre').addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (!b) return; const P = BY_PRE[b.dataset.p]; BY.n = P.n; BY.ev = P.ev; P.rows.forEach((r, i) => { BY.rows[i] = { name: r[0], w: r[1], l: r[2] }; }); reset(); });
      $('#by-n').addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (!b) return; BY.n = +b.dataset.n; reset(); });
      $('#by-rows').addEventListener('input', e => { const t = e.target, i = +t.dataset.i; if (t.classList.contains('by-nm')) BY.rows[i].name = t.value || 'H' + (i + 1); else if (t.classList.contains('by-w')) BY.rows[i].w = Math.max(1, parseInt(t.value, 10) || 1); else if (t.classList.contains('by-l')) { BY.rows[i].l = +t.value; t.parentElement.querySelector('.by-lv').textContent = t.value; } byR(); });
      $('#by-ev').addEventListener('input', e => { if (e.target.id === 'by-evt') { BY.ev = e.target.value; byR(); } }); }
    RENDERS.push(byR);

    /* ===================== 8. Manual paso a paso ===================== */
    const MM = { i: 0, timer: null };
    const miniVenn = mode => { const A = '#1c7ed6', B = '#e8590c', X = '#7048e8';
      const base = `<circle cx="92" cy="65" r="52" fill="#fff" stroke="${A}" stroke-width="3"/><circle cx="148" cy="65" r="52" fill="#fff" stroke="${B}" stroke-width="3"/>`;
      let hl = '';
      if (mode === 'and') hl = `<clipPath id="mvc"><circle cx="92" cy="65" r="52"/></clipPath><circle cx="148" cy="65" r="52" fill="${X}" clip-path="url(#mvc)" class="vin vhl"/>`;
      else if (mode === 'or') hl = `<circle cx="92" cy="65" r="52" fill="${X}" class="vin vhl"/><circle cx="148" cy="65" r="52" fill="${X}" class="vin vhl"/>`;
      else if (mode === 'a') hl = `<circle cx="92" cy="65" r="52" fill="${A}" class="vin vhl"/>`;
      const lab = `<text x="60" y="68" text-anchor="middle" font-weight="800" fill="#0f172a">2</text><text x="120" y="55" text-anchor="middle" font-weight="800" fill="#0f172a">4</text><text x="120" y="82" text-anchor="middle" font-weight="800" fill="#0f172a">6</text><text x="180" y="68" text-anchor="middle" font-weight="800" fill="#0f172a">5</text><text x="40" y="22" font-weight="800" fill="${A}">A</text><text x="198" y="22" font-weight="800" fill="${B}">B</text>`;
      return `<svg viewBox="0 0 240 130" width="100%" style="max-width:300px">${base}${hl}${base.replace(/fill="#fff"/g, 'fill="none"')}${lab}</svg>`; };
    const dieChips = (on, col) => [1, 2, 3, 4, 5, 6].map(i => `<span class="och sm ${on.includes(i) ? 'sel' : ''}" style="--c:${col};animation:none">${i}</span>`).join('');
    const MSTEPS = [
      { t: 'El experimento aleatorio', ic: '🎲', c: '#e8590c', vis: () => `<div class="d-flex gap-4 align-items-center"><span class="coin">🦅</span><span class="die">🎲</span></div><div class="small text-muted">Lanzamos una moneda (sol o águila) y un dado</div>`,
        say: () => `<p>Un <b>experimento aleatorio</b> es una acción cuyo resultado no puedes predecir, pero sí sabes <b>qué puede pasar</b>.</p><div class="mm-def">Ejemplos: lanzar una moneda, un dado, sacar una carta o elegir un artefacto al azar.</div><p>Antes de calcular, siempre pregúntate: <b>¿qué experimento estoy haciendo?</b></p>` },
      { t: 'El espacio muestral Ω', ic: 'Ω', c: '#1c7ed6', vis: () => `<div class="vecrow"><span class="vn">Ω =</span><span class="vecm">${[1, 2, 3, 4, 5, 6].map((n, k) => `<span class="vc" style="--k:${k}"><span class="och sm" style="--c:#1c7ed6;animation:none">${n}</span></span>`).join('')}</span></div><div class="vecrow"><span class="vn">p =</span><span class="vecm">${[1, 2, 3, 4, 5, 6].map((n, k) => `<span class="vc" style="--k:${k}">${pfx(F(1, 6))}</span>`).join('')}</span></div>`,
        say: () => `<p>El <b>espacio muestral Ω</b> es el conjunto (vector) de <b>todos</b> los resultados posibles.</p><div class="mm-def">Dado: ${fi('\\Omega = (1, 2, 3, 4, 5, 6)')} → ${fi('n(\\Omega) = 6')}</div><div class="mm-def">Dos monedas: ${fi('\\Omega = ((S,S),(S,A),(A,S),(A,A))')} → ${fi('n(\\Omega) = 2 \\cdot 2 = 4')} (S = sol, A = águila)</div><p>Si todos son igual de probables, cada uno vale ${fi('\\frac{1}{n}')}. La suma de todas las probabilidades siempre es <b>1</b>.</p>` },
      { t: 'Un evento es un subconjunto', ic: '⊂', c: '#2f9e44', vis: () => `<div>${dieChips([2, 4, 6], '#2f9e44')}</div><div class="small">A = «sale par» = {2, 4, 6}</div>`,
        say: () => `<p>Un <b>evento</b> es cualquier grupo de resultados de Ω que te interesa.</p><div class="mm-def">A = «sale par» = {2, 4, 6} ⊂ Ω</div><p>Si el evento ocurre cuando sale 2, 4 o 6, decimos que esos son los <b>casos favorables</b>.</p>` },
      { t: 'Probabilidad clásica', ic: '½', c: '#7048e8', vis: () => `<div>${dieChips([2, 4, 6], '#7048e8')}</div><div class="meter w-100"><span style="--w:50%;background:#7048e8">${ptxt(F(1, 2))}</span><span style="--w:50%;background:#cbd5e1"></span></div>`,
        say: () => `<p>Casos favorables entre casos posibles:</p>${fd(`P(A) = \\frac{n(A)}{n(\\Omega)} = \\frac{3}{6} = ${ptex(F(1, 2))}`)}<p>Siempre ${fi('0 \\le P(A) \\le 1')}. En <b>fracción</b> se simplifica; en <b>decimal</b> se redondea a 2 cifras.</p>${leg([['P(A)', 'probabilidad del evento A'], ['n(A)', 'casos favorables (resultados de A)'], ['n(\\Omega)', 'casos posibles (todos los resultados)']])}` },
      { t: 'El complemento A′', ic: '¬', c: '#868e96', vis: () => `<div>${dieChips([1, 3, 5], '#868e96')}</div><div class="small">A′ = «NO sale par» = {1, 3, 5}</div>`,
        say: () => `<p>El <b>complemento</b> A′ son los resultados de Ω que <b>no</b> están en A.</p>${fd(`P(A') = 1 - P(A) = 1 - ${ptex(F(1, 2))} = ${ptex(F(1, 2))}`)}<div class="mm-def">Truco: «al menos uno» = 1 − «ninguno».</div>${leg([["A'", 'complemento de A: lo que no está en A']])}` },
      { t: 'Intersección ∩ = conjunción «Y»', ic: '∩', c: '#7048e8', vis: () => miniVenn('and'),
        say: () => `<p>Sea A = «par» = {2,4,6} y B = «mayor que 3» = {4,5,6}.</p><div class="mm-def"><b>Intersección</b> (${fi('A \\cap B')}) es el <i>conjunto</i> de resultados que están en A <b>y</b> en B: {4, 6}.</div><div class="mm-def"><b>Conjunción</b> es la <i>operación lógica «Y»</i>. Es lo mismo visto desde la lógica: «sale par <b>Y</b> mayor que 3».</div>${fd(`P(A \\cap B) = \\frac{n(A \\cap B)}{n(\\Omega)} = \\frac{2}{6} = ${ptex(F(1, 3))}`)}${leg([['A \\cap B', 'intersección: elementos comunes a A y B'], ['n(A \\cap B)', 'cuántos elementos comparten']])}` },
      { t: 'Unión ∪ = disyunción «O»', ic: '∪', c: '#e8590c', vis: () => miniVenn('or'),
        say: () => `<p>La <b>unión</b> ${fi('A \\cup B')} junta los resultados que están en A <b>o</b> en B (o en ambos): {2, 4, 5, 6}.</p><div class="mm-def"><b>Disyunción</b> = «O» inclusivo. Los de la intersección se cuentan una sola vez:</div>${fd(`P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = ${ptex(F(1, 2))} + ${ptex(F(1, 2))} - ${ptex(F(1, 3))} = ${ptex(F(2, 3))}`)}${leg([['A \\cup B', 'unión: elementos de A, de B o de ambos'], ['P(A \\cap B)', 'se resta porque se contó dos veces']])}` },
      { t: 'Independencia y regla del producto', ic: '✕', c: '#1098ad', vis: () => `<div class="d-flex gap-2 align-items-center flex-wrap justify-content-center"><span class="coin" style="width:46px;height:46px;font-size:1.1rem">☀️</span><span>×</span><span class="die" style="width:46px;height:46px;font-size:1.8rem">🎲</span><span>=</span><b>12 resultados</b></div><div class="small">(Sol, par) = 3 de 12 = ${pfx(F(1, 4))}</div>`,
        say: () => `<p>Sea ahora A = «sale sol» (moneda) y B = «sale par» (dado). Son <b>independientes</b>: la moneda no afecta al dado.</p>${fd(`P(A \\cap B) = P(A) \\cdot P(B) = ${ptex(F(1, 2))} \\cdot ${ptex(F(1, 2))} = ${ptex(F(1, 4))}`)}<div class="mm-def">Comprobación: ${fi('P(A \\cap B) = P(A)\\,P(B)')} ⇔ independientes. (Ojo: «par» y «mayor que 3» del dado <b>no</b> lo son: ${fi('\\frac{1}{2}\\cdot\\frac{1}{2} = \\frac{1}{4} \\neq \\frac{1}{3}')}.)</div>${leg([['P(A)', 'probabilidad de A'], ['P(B)', 'probabilidad de B'], ['P(A \\cap B)', 'probabilidad de que ocurran A y B juntos']])}` },
      { t: 'Probabilidad condicional', ic: '∣', c: '#c2255c', vis: () => miniVenn('and'),
        say: () => `<p>«¿Cuál es la probabilidad de A <b>sabiendo que</b> ya ocurrió B?» Ω se reduce a B.</p>${fd(`P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{${ptex(F(1, 3))}}{${ptex(F(1, 2))}} = ${ptex(F(2, 3))}`)}<p>Entre {4,5,6} hay 2 pares (4 y 6): ${fi('\\frac{2}{3}')}. Coincide.</p>${leg([['P(A \\mid B)', 'probabilidad de A dado que ya ocurrió B'], ['P(B)', 'debe ser mayor que 0']])}` },
      { t: 'Eventos compuestos (hasta 5)', ic: '5', c: '#2f9e44', vis: () => [1, 2, 3, 4, 5].map((k, j) => `<div class="pbar w-100"><span class="pl" style="width:84px">${k} sol${k > 1 ? 'es' : ''}</span><span class="pt"><i style="--c:#2f9e44;--w:${100 * Math.pow(.5, k)}%;--k:${j}"></i></span><span class="pv" style="width:80px">${pfx(F(1, Math.pow(2, k)))}</span></div>`).join(''),
        say: () => `<p>Puedes combinar hasta <b>5 eventos</b>. Con <b>Y</b> se multiplica (cada evento extra baja la probabilidad); con <b>O</b> se usa el complemento.</p>${fd(`P(E_1 \\cap \\dots \\cap E_5) = \\prod_{i=1}^{5} P(E_i) = \\left(${ptex(F(1, 2))}\\right)^5 = ${ptex(F(1, 32))}`)}<p>Pruébalo en la sección <b>Avanzado</b>.</p>${leg([['E_i', 'cada evento (hasta 5)'], ['\\prod', 'multiplicar todos los P(E<sub>i</sub>)'], ['\\cap', 'conjunción «Y»']])}` }
    ];
    function mmR() { const s = MSTEPS[MM.i], n = MSTEPS.length; $('#mm').style.setProperty('--c', s.c);
      $('#mm-top').innerHTML = `<span class="mi">${s.ic}</span><div><div class="mk">Paso ${MM.i + 1} de ${n}</div><div class="mt">${s.t}</div></div>`;
      $('#mm-vis').innerHTML = `<div class="anim-in w-100 d-flex flex-column align-items-center gap-2">${s.vis()}</div>`; $('#mm-say').innerHTML = `<div class="anim-in" style="--c:${s.c}">${s.say()}</div>`;
      $('#mm-dots').innerHTML = MSTEPS.map((x, i) => `<button class="mm-dot ${i < MM.i ? 'done' : ''} ${i === MM.i ? 'on' : ''}" style="--c:${x.c}" data-i="${i}" title="${x.t}">${i + 1}</button>`).join('');
      $('#mm-count').textContent = `${MM.i + 1} / ${n}`; $('#mm-prev').disabled = MM.i === 0; $('#mm-next').disabled = MM.i === n - 1; }
    function mmStop() { if (MM.timer) { clearInterval(MM.timer); MM.timer = null; } $('#mm-play').innerHTML = '<i class="bi bi-play-fill me-1"></i>Reproducir'; }
    function mmSetup() { const go = i => { MM.i = Math.max(0, Math.min(MSTEPS.length - 1, i)); mmR(); };
      $('#mm-prev').addEventListener('click', () => { mmStop(); go(MM.i - 1); }); $('#mm-next').addEventListener('click', () => { mmStop(); go(MM.i + 1); });
      $('#mm-dots').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) { mmStop(); go(+b.dataset.i); } });
      $('#mm-play').addEventListener('click', () => { if (MM.timer) { mmStop(); return; } if (MM.i >= MSTEPS.length - 1) go(0); $('#mm-play').innerHTML = '<i class="bi bi-pause-fill me-1"></i>Pausar';
        MM.timer = setInterval(() => { if (MM.i >= MSTEPS.length - 1) { mmStop(); return; } go(MM.i + 1); }, 4500); });
      const G = [['#7048e8', 'Intersección (∩)', 'Operación de <b>conjuntos</b>: elementos que están en A y en B a la vez.', 'Conjunción (Y, ∧)'], ['#e8590c', 'Unión (∪)', 'Operación de <b>conjuntos</b>: elementos que están en A, en B o en ambos.', 'Disyunción (O, ∨)'],
        ['#7048e8', 'Conjunción', 'Operación <b>lógica</b> «Y». Se calcula como la intersección: P(A ∩ B).', 'Equivale a ∩'], ['#e8590c', 'Disyunción', 'Operación <b>lógica</b> «O» inclusivo. Se calcula como la unión: P(A ∪ B).', 'Equivale a ∪'],
        ['#868e96', 'Complemento A′', 'Todo lo que <b>no</b> está en A. Es la negación (¬A).', 'P(A′) = 1 − P(A)'], ['#2f9e44', 'Evento seguro', 'Es todo Ω: siempre ocurre.', 'P = 1'], ['#e03131', 'Evento imposible', 'Es el vacío ∅: nunca ocurre.', 'P = 0'],
        ['#1098ad', 'Excluyentes', 'No pueden ocurrir juntos: A ∩ B = ∅.', 'P(A ∩ B) = 0'], ['#1c7ed6', 'Independientes', 'Que ocurra uno no cambia al otro.', 'P(A ∩ B) = P(A)·P(B)'], ['#c2255c', 'Condicional', 'Probabilidad de A cuando ya sabes que ocurrió B.', 'P(A|B) = P(A ∩ B)/P(B)']];
      $('#gloss').innerHTML = G.map(g => `<tr style="--c:${g[0]}"><td><b>${g[1]}</b></td><td>${g[2]}</td><td class="text-muted">${g[3]}</td></tr>`).join(''); mmR(); }

    /* ===================== 9. Formulario ===================== */
    const FCATS = [['all', 'Todas'], ['b', 'Básicas'], ['e', 'Eventos'], ['c', 'Condicional y Bayes'], ['n', 'Conteo'], ['p', 'Muestra vs población'], ['v', 'Variables'], ['t', 'Enfoques y tablas']];
    function fmCards() { const h = F(1, 2), t = F(1, 3);
      return [
        ['b', '#1c7ed6', 'Probabilidad clásica', 'P(A) = \\frac{n(A)}{n(\\Omega)}', 'Casos favorables ÷ casos posibles (resultados equiprobables).', 'Dado, par: 3/6 = ' + ptxt(h), [['P(A)', 'probabilidad del evento A'], ['n(A)', 'casos favorables'], ['n(\\Omega)', 'casos posibles']]],
        ['b', '#2f9e44', 'Espacio muestral por vectores', '\\Omega = (\\omega_1, \\omega_2, \\dots, \\omega_n) \\qquad \\sum_{i=1}^{n} p_i = 1', 'Un vector con los resultados y otro con sus probabilidades; siempre suman 1.', 'Moneda: Ω = (Sol, Águila), p = (1/2, 1/2)', [['\\Omega', 'espacio muestral'], ['\\omega_i', 'resultado número i'], ['n', 'cuántos resultados hay'], ['p_i', 'probabilidad del resultado i']]],
        ['b', '#7048e8', 'Resultados con pesos', 'P(\\omega_i) = \\frac{w_i}{\\sum w}', 'Cuando los resultados no son equiprobables se usan pesos.', 'Artefacto funcional 4 : descompuesto 1 → 4/5 y 1/5', [['w_i', 'peso del resultado i'], ['\\sum w', 'suma de todos los pesos']]],
        ['b', '#868e96', 'Complemento', "P(A') = 1 - P(A)", 'Lo que no es A. Útil para «al menos uno».', "P(A′) = 1 − 1/2 = " + ptxt(h), [["A'", 'complemento de A (ocurre todo menos A)'], ['P(A)', 'probabilidad de A']]],
        ['b', '#e8590c', 'Probabilidad frecuencial', '\\hat{p} = \\frac{x}{n}', 'Lo observado al repetir el experimento n veces.', '48 soles en 100 lanzamientos: 0.48', [['\\hat{p}', 'proporción observada (estimador)'], ['x', 'veces que ocurrió el evento'], ['n', 'repeticiones del experimento']]],
        ['e', '#7048e8', 'Intersección / conjunción (Y)', 'P(A \\cap B) = P(A)\\,P(B \\mid A)', 'Regla general de la multiplicación (funciona siempre).', 'Par y mayor que 3 en un dado: 1/2 · 2/3 = ' + ptxt(t), [['A \\cap B', 'ocurren A y B a la vez'], ['P(B \\mid A)', 'probabilidad de B sabiendo que ocurrió A']]],
        ['e', '#e8590c', 'Unión / disyunción (O)', 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B)', 'Se resta la intersección para no contarla dos veces.', '1/2 + 1/2 − 1/3 = ' + ptxt(F(2, 3)), [['A \\cup B', 'ocurre A, B o ambos'], ['P(A \\cap B)', 'probabilidad de la intersección']]],
        ['e', '#e03131', 'Mutuamente excluyentes', ['A \\cap B = \\emptyset', '\\Rightarrow \\quad P(A \\cup B) = P(A) + P(B)'], 'No pueden ocurrir juntos, así que no hay nada que restar.', 'Sol o águila: 1/2 + 1/2 = 1', [['\\emptyset', 'conjunto vacío (evento imposible)'], ['\\Rightarrow', 'entonces']]],
        ['e', '#1098ad', 'Independientes', 'P(A \\cap B) = P(A)\\,P(B)', 'Regla del producto: uno no cambia la probabilidad del otro.', 'Sol y par: 1/2 · 1/2 = ' + ptxt(F(1, 4)), [['P(A)', 'probabilidad de A'], ['P(B)', 'probabilidad de B']]],
        ['e', '#2f9e44', 'Unión de 3 eventos', ['P(A \\cup B \\cup C) = P(A) + P(B) + P(C)', '- P(A \\cap B) - P(A \\cap C) - P(B \\cap C)', '+ P(A \\cap B \\cap C)'], 'Inclusión–exclusión: suma, resta pares y suma el triple.', 'Generaliza la unión de dos', [['P(A \\cap B \\cap C)', 'los tres a la vez (se vuelve a sumar)']]],
        ['e', '#c2255c', 'Leyes de De Morgan', ["(A \\cup B)' = A' \\cap B'", "(A \\cap B)' = A' \\cup B'"], 'El complemento de una unión es la intersección de complementos, y viceversa.', '«Ni A ni B» = «no A y no B»', [["A'", 'complemento de A']]],
        ['e', '#1c7ed6', 'Al menos uno (independientes)', "P(E_1 \\cup \\dots \\cup E_n) = 1 - \\prod_{i=1}^{n} \\left(1 - P(E_i)\\right)", 'Es 1 menos la probabilidad de que no ocurra ninguno.', '3 monedas, al menos un sol: 1 − (1/2)³ = 7/8', [['E_i', 'evento i'], ['n', 'cantidad de eventos (hasta 5)'], ['\\prod', 'producto de todos los factores']]],
        ['e', '#2f9e44', 'Todos a la vez (independientes)', 'P(E_1 \\cap \\dots \\cap E_n) = \\prod_{i=1}^{n} P(E_i)', 'Se multiplican las probabilidades de cada evento.', '5 soles seguidos: (1/2)⁵ = 1/32', [['E_i', 'evento i'], ['\\prod', 'producto de todos los P(E<sub>i</sub>)']]],
        ['c', '#c2255c', 'Probabilidad condicional', 'P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}, \\quad P(B) > 0', 'Ω se reduce a B: solo cuentan los casos donde ocurrió B.', '(1/3) ÷ (1/2) = ' + ptxt(F(2, 3)), [['P(A \\mid B)', 'probabilidad de A dado B'], ['P(B)', 'probabilidad de B (no puede ser 0)']]],
        ['c', '#7048e8', 'Probabilidad total', 'P(E) = \\sum_{i=1}^{m} P(H_i)\\,P(E \\mid H_i)', 'Las hipótesis H₁…H_m son una partición de Ω (no se traslapan y cubren todo).', 'Pieza defectuosa de las máquinas A, B y C', [['H_i', 'hipótesis i (causa posible)'], ['P(H_i)', 'probabilidad previa'], ['P(E \\mid H_i)', 'probabilidad de E si H_i es cierta']]],
        ['c', '#e8590c', 'Teorema de Bayes', 'P(H_i \\mid E) = \\frac{P(H_i)\\,P(E \\mid H_i)}{P(E)}', 'Actualiza la probabilidad de una causa cuando ya sabemos que ocurrió E.', 'Prueba médica positiva → ¿está enfermo?', [['P(H_i \\mid E)', 'probabilidad posterior'], ['P(E)', 'probabilidad total de E']]],
        ['n', '#1c7ed6', 'Con reemplazo (regla del producto)', '|\\Omega| = n^{k}', 'k repeticiones, cada una con n resultados posibles.', '3 monedas: 2³ = 8 resultados', [['n', 'resultados por etapa'], ['k', 'número de etapas']]],
        ['n', '#2f9e44', 'Permutaciones sin reemplazo', 'P(n,k) = \\frac{n!}{(n-k)!}', 'Importa el orden y no se repite ningún elemento.', 'P(52,2) = 2,652', [['n!', 'factorial: n · (n−1) · … · 1'], ['k', 'elementos que se ordenan (k ≤ n)']]],
        ['n', '#e8590c', 'Combinaciones sin reemplazo', 'C(n,k) = \\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!}', 'No importa el orden: se cuentan subconjuntos.', 'C(52,5) = 2,598,960', [['\\binom{n}{k}', '«n sobre k»: subconjuntos de k elementos tomados de n']]],
        ['n', '#7048e8', 'Árbol: producto por rama', 'P(\\omega_1, \\dots, \\omega_k) = p_1 \\cdot p_2 \\cdots p_k', 'Las ramas de un camino se multiplican; las hojas suman 1.', 'Sol y 5: 1/2 · 1/6 = 1/12', [['p_i', 'probabilidad de la rama i del camino']]],
        ['p', '#1c7ed6', 'Media poblacional', '\\mu = \\frac{\\sum_{i=1}^{N} x_i}{N}', 'POBLACIÓN: se usan los N datos.', 'Parámetro: μ', [['\\mu', 'media de la población'], ['x_i', 'dato i'], ['N', 'tamaño de la población']]],
        ['p', '#e8590c', 'Media muestral', '\\bar{x} = \\frac{\\sum_{i=1}^{n} x_i}{n}', 'MUESTRA: n datos tomados de la población.', 'Estadístico: x̄', [['\\bar{x}', 'media de la muestra'], ['n', 'tamaño de la muestra']]],
        ['p', '#1c7ed6', 'Varianza poblacional', '\\sigma^{2} = \\frac{\\sum_{i=1}^{N} (x_i - \\mu)^{2}}{N}', 'POBLACIÓN: se divide entre N.', 'Desviación: σ = √σ²', [['\\sigma^{2}', 'varianza poblacional'], ['(x_i - \\mu)^{2}', 'distancia al cuadrado de cada dato a la media']]],
        ['p', '#e8590c', 'Varianza muestral', 's^{2} = \\frac{\\sum_{i=1}^{n} (x_i - \\bar{x})^{2}}{n - 1}', 'MUESTRA: se divide entre n − 1 (corrección de Bessel).', 'Desviación: s = √s²', [['s^{2}', 'varianza muestral'], ['n-1', 'grados de libertad']]],
        ['p', '#1c7ed6', 'Proporción poblacional', 'p = \\frac{X}{N}', 'POBLACIÓN: parámetro (casi siempre desconocido).', 'p = verdadera proporción', [['X', 'elementos de la población con la característica'], ['N', 'tamaño de la población']]],
        ['p', '#e8590c', 'Proporción muestral', '\\hat{p} = \\frac{x}{n}', 'MUESTRA: estimador de p.', 'p̂ = lo observado', [['x', 'éxitos en la muestra'], ['n', 'tamaño de la muestra']]],
        ['v', '#2f9e44', 'Esperanza (valor esperado)', 'E[X] = \\sum_{i} x_i\\,p_i', 'Promedio de los valores ponderado por sus probabilidades.', 'Dado: 3.5', [['X', 'variable aleatoria'], ['x_i', 'valor posible'], ['p_i', 'su probabilidad']]],
        ['v', '#7048e8', 'Varianza de X', 'Var(X) = E[X^{2}] - \\left(E[X]\\right)^{2}', 'Qué tan dispersos están los valores.', 'Dado: 35/12 ≈ 2.92', [['E[X^{2}]', 'esperanza del cuadrado de X']]],
        ['v', '#e8590c', 'Distribución binomial', 'P(X = r) = \\binom{k}{r}\\,p^{r}(1-p)^{k-r}', 'r éxitos en k intentos independientes.', '2 soles en 3 monedas: 3/8', [['k', 'intentos'], ['r', 'éxitos buscados'], ['p', 'probabilidad de éxito en un intento']]],
        ['t', '#2f9e44', 'Axiomas de Kolmogorov', ['P(A) \\ge 0 \\qquad P(\\Omega) = 1', 'A_i \\cap A_j = \\emptyset \;\\Rightarrow\; P(A_1 \\cup A_2 \\cup \\cdots) = P(A_1) + P(A_2) + \\cdots'], 'Tres reglas de las que se deducen todas las demás (P(∅) = 0, 0 ≤ P(A) ≤ 1, monotonía).', 'P(par) = 1/6 + 1/6 + 1/6 = 1/2', [['A_i', 'eventos disjuntos de dos en dos']]],
        ['t', '#e8590c', 'Ley de los grandes números', '\\hat{p}_n = \\frac{x}{n} \;\\to\; p \\qquad (n \\to \\infty)', 'Con muchas repeticiones la frecuencia relativa se estabiliza alrededor de p.', 'Simula al menos 500 lanzamientos', [['\\hat{p}_n', 'frecuencia relativa con n repeticiones'], ['p', 'probabilidad verdadera']]],
        ['t', '#1c7ed6', 'Cota de Chebyshev para p̂', 'P\\left(|\\hat{p}_n - p| \\ge \\varepsilon\\right) \\le \\frac{p(1-p)}{n\\,\\varepsilon^{2}}', 'Cuánto puede alejarse la frecuencia observada de la probabilidad verdadera.', 'n = 500, ε = 0.05: cota 0.20', [['\\varepsilon', 'error tolerado'], ['n', 'repeticiones']]],
        ['t', '#7048e8', 'Conjunta y marginal (tabla)', ['P(A \\cap B) = \\frac{n(A \\cap B)}{n(\\Omega)}', 'P(A) = \\sum_{j} P(A \\cap B_j)'], 'La conjunta es una celda; la marginal es la suma de una fila o columna.', 'P(H) = 140/300', [['n(A \\cap B)', 'elementos de la celda'], ['B_j', 'categorías de la otra variable']]],
        ['t', '#c2255c', 'Condicional en una tabla', 'P(A \\mid B) = \\frac{n(A \\cap B)}{n(B)}', 'Se divide entre el total de la fila o columna de la condición.', 'P(Fuma | Mujer) = 40/160', [['n(B)', 'total del margen de B']]],
        ['e', '#e03131', 'Excluyentes ≠ independientes', 'A \\cap B = \\emptyset,\; P(A)>0,\; P(B)>0 \;\\Rightarrow\; P(A \\cap B) \\neq P(A)\\,P(B)', 'Dos eventos excluyentes con probabilidad positiva son dependientes.', 'A = {1,2}, B = {3,4,5}', [['P(A \\cap B)', '0 si son excluyentes']]],
        ['c', '#2f9e44', 'Regla de la cadena', 'P(A \\cap B \\cap C) = P(A)\\,P(B \\mid A)\\,P(C \\mid A \\cap B)', 'Se multiplican las probabilidades condicionales a lo largo de una rama.', 'Sin reemplazo: 2/5 · 1/4 · ...', [['P(C \\mid A \\cap B)', 'C dado que ya ocurrieron A y B']]],
        ['c', '#e8590c', 'Bayes en forma de razones', '\\frac{P(H \\mid E)}{P(H^{c} \\mid E)} = \\frac{P(H)}{P(H^{c})} \\cdot \\frac{P(E \\mid H)}{P(E \\mid H^{c})}', 'Posterior = a priori × razón de verosimilitudes.', 'Prueba 90 % / 5 %: factor 18', [['P(H)', 'a priori'], ['P(E \\mid H)', 'verosimilitud']]],
        ['c', '#7c4a1e', 'Tres puertas (Monty Hall)', ['P(\\text{ganar} \\mid \\text{mantener}) = \\frac{1}{3}', 'P(\\text{ganar} \\mid \\text{cambiar}) = \\frac{2}{3}'], 'El conductor sabe dónde está el regalo, por eso cambiar duplica la probabilidad.', 'Cambiar gana en 2 de 3 casos', [['mantener', 'quedarte con tu puerta']]]]; }
    const FMS = { cat: 'all' };
    function fmR() { $('#fm-cat').innerHTML = FCATS.map(c => `<button class="btn btn-sm rounded-pill ${FMS.cat === c[0] ? 'btn-dark' : 'btn-outline-dark'}" data-c="${c[0]}">${c[1]}</button>`).join('');
      $('#fm-grid').innerHTML = fmCards().map((c, i) => `<div class="col-md-6 col-xl-4 fcol" data-c="${c[0]}" ${FMS.cat !== 'all' && FMS.cat !== c[0] ? 'hidden' : ''}><div class="fm reveal in" style="--c:${c[1]};transition-delay:${(i % 6) * 40}ms"><div class="ft">${c[2]}</div><div class="ff">${[].concat(c[3]).map(fd).join('')}</div><div class="fe">${c[4]}</div>${leg(c[6])}<div class="fx"><i class="bi bi-lightbulb-fill me-1" style="color:#f59f00"></i>${c[5]}</div></div></div>`).join(''); }
    function fmSetup() { $('#fm-cat').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return; FMS.cat = b.dataset.c; fmR(); }); fmR(); }
    RENDERS.push(mmR, fmR);

    /* ===================== Nuevas secciones: enfoques, contingencia, independencia ===================== */
    const R = String.raw;
    const tabsP = (tabs, cur) => tabs.map(t => `<button class="${cur === t[0] ? 'on' : ''}" style="--c:${t[3]}" data-t="${t[0]}"><i class="bi ${t[2]} me-1"></i>${t[1]}</button>`).join('');
    const rndI = n => Math.floor(Math.random() * n);
    const verd = (ok, a, b) => `<div class="tip-box mt-2" style="background:${ok ? '#d3f9d8' : '#fff3bf'};border:1px solid ${ok ? '#8ce99a' : '#ffe066'}"><b>${ok ? '✔ ' : '💡 '}${a}</b> ${b || ''}</div>`;

    /* ---------- 3. Enfoques ---------- */
    const EN = { tab: 'cla', pick: null, usim: [null, null, null], exp: 'moneda', n: 500, runs: null, ten: [], two: null, pri: 30, pEH: 80, pEN: 30 };
    const EN_TABS = [['cla', 'Clásico', 'bi-box-seam-fill', '#2f9e44'], ['fre', 'Frecuencial', 'bi-graph-up', '#e8590c'], ['dos', 'Dos monedas: ¿cuál Ω?', 'bi-coin', '#1c7ed6'], ['sub', 'Subjetivo', 'bi-lightbulb-fill', '#7048e8']];
    const URNS = [[3, 4], [1, 2], [4, 5]];
    const ballsH = (N, B) => `<div class="balls">${'<i class="bl n"></i>'.repeat(N)}${'<i class="bl b"></i>'.repeat(B)}</div>`;
    function enCla() {
      const ps = URNS.map(u => F(u[0], u[0] + u[1])), best = ps.reduce((m, p, i) => fval(p) > fval(ps[m]) ? i : m, 0), sel = EN.pick;
      let h = `<div class="tip-box mb-3" style="background:#ebfbee;border:1px solid #b2f2bb"><b>Reto:</b> quieres sacar una bola <b>negra</b> con los ojos cerrados. Hay tres urnas (bolas del mismo tamaño y mezcladas). <b>¿De cuál urna te conviene extraer?</b> Elige una y luego revisa.</div><div class="row g-3">`;
      h += URNS.map((u, i) => { const T = u[0] + u[1];
        return `<div class="col-md-4"><div class="urn ${sel === i ? 'sel' : ''} ${sel !== null && best === i ? 'best' : ''}"><div class="fw-bold">Urna ${i + 1}</div>${ballsH(u[0], u[1])}<div class="small text-muted">${u[0]} negras · ${u[1]} blancas</div>
          ${sel === null ? `<button class="btn btn-sm btn-dark rounded-pill mt-2" data-u="${i}">Elijo esta urna</button>` : `<div class="mt-2">${fd(R`P(N)=\frac{n(N)}{n(\Omega)}=\frac{${u[0]}}{${T}}\approx ${fval(ps[i]).toFixed(DEC)}`)}<div class="pbar" style="--c:${best === i ? '#f08c00' : '#2f9e44'}"><div class="pt"><i style="--w:${(fval(ps[i]) * 100).toFixed(1)}%"></i></div><b>${pct(ps[i])}</b></div>
          <button class="btn btn-sm btn-outline-dark rounded-pill" data-us="${i}"><i class="bi bi-play-fill"></i> 200 extracciones</button>${EN.usim[i] !== null ? `<div class="small mt-1">p̂ = ${(EN.usim[i] / 200).toFixed(DEC)} <span class="text-muted">(teórica ${fval(ps[i]).toFixed(DEC)})</span></div>` : ''}</div>`}</div></div>`; }).join('') + '</div>';
      if (sel !== null) h += verd(sel === best, sel === best ? '¡Acertaste!' : `La mejor era la urna ${best + 1}.`, `Lo que importa no es cuántas negras hay, sino la <b>proporción</b> $\\frac{n(N)}{n(\\Omega)}$: ${URNS.map((u, i) => `${u[0]}/${u[0] + u[1]} = ${fval(ps[i]).toFixed(DEC)}`).join(' · ')}.`) + `<button class="btn btn-sm btn-outline-secondary rounded-pill mt-2" data-ureset="1"><i class="bi bi-arrow-repeat me-1"></i>Intentar de nuevo</button>`;
      h += `<div class="lesson mt-3"><h5>Enfoque clásico (Laplace)</h5><p>Si los $n(\\Omega)$ resultados son <b>igualmente probables</b>, la probabilidad de un evento A es casos favorables entre casos posibles.</p>${fd(R`P(A)=\frac{n(A)}{n(\Omega)}`)}
        <p class="mb-1"><b>Cuidado:</b> el espacio $\\Omega=\\{N, B\\}$ <u>no</u> es equiprobable (salir negra no vale 1/2). Lo equiprobable son las <b>bolas</b>: cada bola tiene la misma oportunidad, así que se cuentan bolas, no colores.</p></div>`;
      return h; }
    const EXPS = { moneda: ['Moneda: sale Sol', 0.5], dado: ['Dado: sale 6', 1 / 6], carg: ['Moneda cargada: sale Sol (p desconocida)', 0.7] };
    function logIdx(N) { const s = new Set([1, N]); [10, 100, 1000].forEach(x => { if (x < N) s.add(x); }); for (let k = 0; k <= 110; k++) s.add(Math.max(1, Math.round(Math.exp(Math.log(N) * k / 110)))); return [...s].sort((a, b) => a - b); }
    function enRun() { const e = EXPS[EN.exp], N = EN.n, idx = logIdx(N), runs = [];
      for (let r = 0; r < 5; r++) { let s = 0, j = 0; const pts = [], chk = {}; for (let i = 1; i <= N; i++) { if (Math.random() < e[1]) s++; if (i === idx[j]) { pts.push([i, s / i]); chk[i] = s / i; j++; } } runs.push({ pts, chk, s }); }
      EN.runs = { exp: EN.exp, N, p: e[1], runs }; }
    const RUNC = ['#e8590c', '#1c7ed6', '#2f9e44', '#7048e8', '#e03131'];
    function enChart() { const Z = EN.runs; if (!Z) return ''; const W = 620, H = 270, L = 46, B = 32, T = 10, Rr = 12, N = Z.N, lg = Math.log(N) || 1;
      const X = n => L + (Math.log(n) / lg) * (W - L - Rr), Y = v => T + (1 - v) * (H - T - B);
      let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Frecuencia relativa contra número de repeticiones"><rect x="${L}" y="${Y(Math.min(1, Z.p + .05)).toFixed(1)}" width="${W - L - Rr}" height="${(Y(Math.max(0, Z.p - .05)) - Y(Math.min(1, Z.p + .05))).toFixed(1)}" fill="#fff3bf" opacity=".7"/>`;
      [0, .25, .5, .75, 1].forEach(v => s += `<line x1="${L}" x2="${W - Rr}" y1="${Y(v)}" y2="${Y(v)}" stroke="#e2e8f0"/><text x="${L - 6}" y="${Y(v) + 4}" font-size="11" text-anchor="end" fill="#64748b">${v}</text>`);
      for (let k = 0; Math.pow(10, k) <= N; k++) s += `<line x1="${X(Math.pow(10, k))}" x2="${X(Math.pow(10, k))}" y1="${T}" y2="${H - B}" stroke="#f1f5f9"/><text x="${X(Math.pow(10, k))}" y="${H - B + 15}" font-size="11" text-anchor="middle" fill="#64748b">${fmtN(Math.pow(10, k))}</text>`;
      s += `<text x="${(L + W - Rr) / 2}" y="${H - 4}" font-size="11" text-anchor="middle" fill="#475569">repeticiones n (escala logarítmica)</text><line x1="${L}" x2="${W - Rr}" y1="${Y(Z.p)}" y2="${Y(Z.p)}" stroke="#0f172a" stroke-dasharray="5 4" stroke-width="1.6"/>`;
      Z.runs.forEach((r, k) => s += `<path class="trl" pathLength="1" d="${r.pts.map((q, i) => (i ? 'L' : 'M') + X(q[0]).toFixed(1) + ' ' + Y(q[1]).toFixed(1)).join('')}" stroke="${RUNC[k]}"/>`);
      return s + '</svg>'; }
    function enFre() { const Z = EN.runs; const e = EXPS[EN.exp];
      let h = `<div class="row g-3"><div class="col-lg-5"><div class="demo"><div class="demo-t"><i class="bi bi-sliders"></i>Simulador de la ley de los grandes números</div>
        <label class="small fw-bold">Experimento</label><select class="form-select form-select-sm mb-2" id="fr-exp">${Object.entries(EXPS).map(([k, v]) => `<option value="${k}" ${EN.exp === k ? 'selected' : ''}>${v[0]}</option>`).join('')}</select>
        <label class="small fw-bold">Repeticiones por corrida (se recomienda ≥ 500)</label><div class="btn-group btn-group-sm w-100 mb-2" id="fr-n">${[20, 100, 500, 2000, 5000].map(n => `<button class="btn ${EN.n === n ? 'btn-dark' : 'btn-outline-dark'}" data-n="${n}">${fmtN(n)}</button>`).join('')}</div>
        <button class="btn btn-warning fw-bold rounded-pill w-100" id="fr-run"><i class="bi bi-play-fill me-1"></i>Simular 5 corridas</button>
        <p class="small text-muted mt-2 mb-0">Cada color es una corrida independiente: la <b>frecuencia relativa</b> $\\hat{p}_n=x/n$ al ir aumentando n. La línea punteada es la probabilidad teórica y la franja amarilla es ±0.05.</p></div>
        <div class="demo"><div class="demo-t"><i class="bi bi-1-circle-fill"></i>Mini-experimento: 10 lanzamientos</div><p class="small mb-2"><b>Predice:</b> en 10 lanzamientos de una moneda, ¿saldrán exactamente 5 soles? ¿Qué proporción esperas? Lanza varias veces y compara.</p>
        <button class="btn btn-sm btn-dark rounded-pill" id="ten-go"><i class="bi bi-coin me-1"></i>Lanzar 10 monedas</button> <button class="btn btn-sm btn-outline-secondary rounded-pill" id="ten-clr">Borrar</button><div id="ten-out" class="mt-2"></div></div></div>
        <div class="col-lg-7"><div class="vis">${Z ? enChart() : '<div class="text-center text-muted p-5"><i class="bi bi-graph-up fs-1"></i><br>Pulsa «Simular» para ver cómo se estabilizan las frecuencias relativas.</div>'}<div class="cap">Trayectorias de la frecuencia relativa</div></div>${Z ? enFreTab() : ''}</div></div>
        <div class="lesson mt-3"><h5>Enfoque frecuencial</h5><p>Cuando no hay simetría que permita contar casos, se <b>repite</b> el experimento y se observa $\\hat{p}_n=\\frac{x}{n}$. Con muchas repeticiones esa proporción se estabiliza cerca de la probabilidad $p$ (<b>ley de los grandes números</b>).</p>${fd(R`\hat{p}_n=\frac{x}{n}\;\to\;p \qquad (n \to \infty)`)}<p class="mb-0">Con pocas repeticiones, ${fi('\\hat{p}_n')} puede ser muy distinto de $p$; con cientos o miles, casi siempre queda dentro de la franja.</p></div>`;
      return h; }
    function enFreTab() { const Z = EN.runs, cks = [10, 100, 1000].filter(c => c < Z.N).concat([Z.N]);
      return `<div class="table-responsive mt-2"><table class="table table-sm align-middle text-center mb-0"><thead><tr><th>Corrida</th>${cks.map(c => `<th>p̂ con n = ${fmtN(c)}</th>`).join('')}<th>|p̂ − p| final</th></tr></thead><tbody>${Z.runs.map((r, k) => `<tr><td><span class="sw-x" style="background:${RUNC[k]}">${k + 1}</span></td>${cks.map(c => `<td>${r.chk[c] !== undefined ? r.chk[c].toFixed(DEC) : '—'}</td>`).join('')}<td class="${Math.abs(r.chk[Z.N] - Z.p) <= .05 ? 'text-success' : 'text-danger'} fw-bold">${Math.abs(r.chk[Z.N] - Z.p).toFixed(DEC)}</td></tr>`).join('')}</tbody></table></div><div class="small text-muted mt-1">p teórica = ${Z.p.toFixed(DEC)}. Observa cómo las diferencias se hacen pequeñas al crecer n.</div>`; }
    function enTen() { const o = $('#ten-out'); if (!o) return; o.innerHTML = EN.ten.length ? EN.ten.slice(-6).map((t, i) => `<div class="small mb-1">${t.map(x => x ? '☀️' : '🦅').join('')} → <b>${t.filter(Boolean).length}</b> soles, p̂ = <b>${(t.filter(Boolean).length / 10).toFixed(1)}</b></div>`).join('') + `<div class="small text-muted">${EN.ten.length} intento(s). ¿Siempre sale 0.5? La variación con n = 10 es grande.</div>` : '<div class="small text-muted">Aún no has lanzado.</div>'; }
    function enDos() { const Z = EN.two, two = Z && Z.n;
      let h = `<div class="row g-3"><div class="col-lg-6"><div class="lesson"><h5>Se lanzan dos monedas justas</h5><p>Dos alumnos proponen espacios muestrales distintos para contar los <b>soles</b>:</p>
        <div class="opc"><div class="on">Ω₁ = {0 soles, 1 sol, 2 soles}</div><div class="cl">3 resultados → ¿cada uno con probabilidad ${fi('\\frac{1}{3}')}?</div></div>
        <div class="opc"><div class="on">Ω₂ = {SS, SA, AS, AA}</div><div class="cl">4 resultados (se distingue cuál moneda es cuál) → ¿cada uno con ${fi('\\frac{1}{4}')}?</div></div>
        <p class="mb-1"><b>Predice:</b> ¿cuál modelo describe bien la realidad? Lanza 50 veces y decide con datos.</p>
        <div class="d-flex gap-2 flex-wrap"><button class="btn btn-warning fw-bold rounded-pill" data-two="50"><i class="bi bi-play-fill"></i> 50 lanzamientos</button><button class="btn btn-outline-dark rounded-pill" data-two="1000">1,000 lanzamientos</button></div></div></div>
        <div class="col-lg-6"><div class="demo"><div class="demo-t"><i class="bi bi-bar-chart-fill"></i>Resultados</div>`;
      if (!two) h += '<div class="text-muted">Pulsa un botón de lanzamientos.</div>';
      else { const c = Z.c, n = Z.n; const rows = [['0 soles', 0, 1 / 3, 1 / 4, '#1c7ed6'], ['1 sol', 1, 1 / 3, 1 / 2, '#e8590c'], ['2 soles', 2, 1 / 3, 1 / 4, '#2f9e44']];
        h += rows.map(r => `<div class="pbar" style="--c:${r[4]}"><span class="pl">${r[0]}</span><div class="pt"><i style="--w:${(100 * c[r[1]] / n).toFixed(1)}%"></i></div><b style="min-width:128px">${c[r[1]]} → ${(c[r[1]] / n).toFixed(DEC)}</b></div>`).join('')
          + `<div class="small mt-2">Teoría Ω₁: <b>0.333</b> cada uno · Teoría Ω₂: <b>0.250 · 0.500 · 0.250</b></div>` + verd(Math.abs(c[1] / n - .5) < Math.abs(c[1] / n - 1 / 3), 'Los datos apoyan a Ω₂:', `«1 sol» ocurre en ${(100 * c[1] / n).toFixed(1)} % de los casos, cerca de 1/2 y lejos de 1/3. Ω₁ <u>no es equiprobable</u>: el resultado «1 sol» agrupa dos casos (SA y AS).`); }
      return h + '</div></div></div><div class="lesson mt-3"><h5>Lección</h5><p class="mb-0">Para usar $P(A)=\\frac{n(A)}{n(\\Omega)}$ hay que elegir un espacio muestral <b>cuyos resultados sean igualmente probables</b>. Si no lo son, se usan pesos (o se refina Ω) y la simulación sirve para comprobar.</p></div>'; }
    function enSubOut() { const o = $('#sub-out'); if (!o) return; const pr = EN.pri / 100, a = EN.pEH / 100, b = EN.pEN / 100, pe = pr * a + (1 - pr) * b, post = pe > 0 ? pr * a / pe : 0;
      o.innerHTML = `<div class="meter mb-2"><span style="background:#adb5bd;--w:${(100 * pr).toFixed(1)}%">antes ${(100 * pr).toFixed(0)}%</span></div><div class="meter mb-2"><span style="background:#7048e8;--w:${(100 * post).toFixed(1)}%">después ${(100 * post).toFixed(1)}%</span></div>`
        + fd(R`P(H \mid E)=\frac{P(H)\,P(E \mid H)}{P(H)\,P(E \mid H)+P(H^{c})\,P(E \mid H^{c})}`) + fd(`=\\frac{${pr.toFixed(2)} \\cdot ${a.toFixed(2)}}{${pr.toFixed(2)} \\cdot ${a.toFixed(2)} + ${(1 - pr).toFixed(2)} \\cdot ${b.toFixed(2)}} = ${post.toFixed(DEC)}`)
        + `<div class="small text-muted">${a > b ? 'La evidencia es más probable si H es cierta, así que tu creencia <b>sube</b>.' : a < b ? 'La evidencia es más probable si H es falsa, así que tu creencia <b>baja</b>.' : 'La evidencia no distingue entre H y no H: tu creencia no cambia.'}</div>`; }
    function enSub() { return `<div class="row g-3"><div class="col-lg-5"><div class="lesson"><h5>Enfoque subjetivo</h5><p>Algunos eventos <b>no se repiten</b> ni tienen casos simétricos: «¿lloverá mañana?», «¿ganará mi equipo el domingo?», «¿aprobaré el examen?». Ahí la probabilidad es un <b>grado de creencia</b> entre 0 y 1 de una persona con cierta información.</p>
      <ul class="mb-2"><li>Debe ser <b>coherente</b>: cumplir los axiomas (si no, se pueden armar apuestas perdedoras).</li><li>Se <b>actualiza</b> con nueva evidencia mediante el teorema de Bayes.</li><li>Personas con información distinta pueden dar valores distintos.</li></ul>
      <div class="small text-muted">Piensa: ¿qué probabilidad le das a «lloverá mañana»? ¿Qué información te haría cambiarla?</div></div></div>
      <div class="col-lg-7"><div class="demo"><div class="demo-t"><i class="bi bi-arrow-repeat"></i>Actualiza tu creencia con evidencia</div>
        <label class="small fw-bold d-flex justify-content-between"><span>Creencia inicial P(H)</span><b id="sl-a">${EN.pri}%</b></label><input type="range" class="form-range" min="1" max="99" value="${EN.pri}" id="sub-pri">
        <label class="small fw-bold d-flex justify-content-between"><span>P(evidencia | H cierta)</span><b id="sl-b">${EN.pEH}%</b></label><input type="range" class="form-range" min="1" max="99" value="${EN.pEH}" id="sub-eh">
        <label class="small fw-bold d-flex justify-content-between"><span>P(evidencia | H falsa)</span><b id="sl-c">${EN.pEN}%</b></label><input type="range" class="form-range" min="1" max="99" value="${EN.pEN}" id="sub-en">
        <div id="sub-out"></div></div></div></div>`; }
    /* ---------- 3. Enfoques · Moneda: águila o sol (solo EST1-U3-T02) ----------
       Moneda 3D (dos caras con backface-visibility) que se lanza con Web Animations: sube, gira sobre su eje X y cae
       en la cara que salió al azar; después se ilumina la tarjeta de esa cara y se actualizan p̂ = x/n e historial. */
    const MO = { s: 0, a: 0, h: [], rot: 0, busy: false, batch: false, last: null };
    const moQuieto = () => document.body.classList.contains('no-anim') || matchMedia('(prefers-reduced-motion: reduce)').matches;
    const MO_C = { S: ['Sol', '☀️', '#f08c00'], A: ['Águila', '🦅', '#1c7ed6'] };
    const moRays = () => Array.from({ length: 12 }, (_, i) => `<path d="M100 40 L106 61 L94 61 Z" transform="rotate(${i * 30} 100 92)"/>`).join('');
    const moRim = id => `<defs><radialGradient id="${id}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#fff9db"/><stop offset=".5" stop-color="#fcc419"/><stop offset="1" stop-color="#d9480f"/></radialGradient></defs><circle cx="100" cy="100" r="96" fill="url(#${id})" stroke="#9c4a00" stroke-width="5"/><circle cx="100" cy="100" r="84" fill="none" stroke="#9c4a00" stroke-opacity=".55" stroke-width="2.5" stroke-dasharray="1 5.5" stroke-linecap="round"/>`;
    const moFace = k => k === 'S'
      ? `<svg viewBox="0 0 200 200" class="mo-svg" role="img" aria-label="Cara Sol">${moRim('mo-gs')}<g class="mo-rays" fill="#d9480f">${moRays()}</g><circle cx="100" cy="92" r="27" fill="#ffd43b" stroke="#9c4a00" stroke-width="3"/><circle cx="92" cy="85" r="9" fill="#fff9db" opacity=".7"/><text x="100" y="166" text-anchor="middle" class="mo-lbl">SOL</text></svg>`
      : `<svg viewBox="0 0 200 200" class="mo-svg" role="img" aria-label="Cara Águila">${moRim('mo-ga')}<text x="100" y="120" text-anchor="middle" class="mo-emo">🦅</text><text x="100" y="166" text-anchor="middle" class="mo-lbl">ÁGUILA</text></svg>`;
    function moMsg() {
      const r = MO.last; if (!r) return 'Pulsa «Lanzar» y observa en qué cara cae.';
      let k = 0; for (let i = MO.h.length - 1; i >= 0 && MO.h[i] === r; i--) k++;
      return `Cayó <b style="color:${MO_C[r][2]}">${MO_C[r][1]} ${MO_C[r][0]}</b>.` + (k >= 3 ? ` <span class="mo-racha">Van ${k} ${r === 'S' ? 'soles' : 'águilas'} seguidos: la moneda <b>no tiene memoria</b>; en el siguiente lanzamiento la probabilidad sigue siendo 1/2.</span>` : '');
    }
    function moStats() {
      const n = MO.s + MO.a, ph = n ? MO.s / n : 0, w = n ? 100 * ph : 50;
      return `<div class="mo-om">${fd(R`\Omega=\{\text{Sol},\ \text{Águila}\} \qquad n(\Omega)=2`)}</div>
        <div class="row g-2"><div class="col-sm-6"><div class="mo-en" style="--c:#2f9e44"><div class="mo-et"><i class="bi bi-box-seam-fill me-1"></i>Clásico: contar</div>${fd(R`P(\text{Sol})=\frac{n(\text{Sol})}{n(\Omega)}=\frac{1}{2}`)}<div class="mo-res">P(Sol) = ${(0.5).toFixed(DEC)}</div><div class="small text-muted">Las dos caras son igual de probables (moneda equilibrada): no hace falta lanzar.</div></div></div>
        <div class="col-sm-6"><div class="mo-en" style="--c:#e8590c"><div class="mo-et"><i class="bi bi-graph-up me-1"></i>Frecuencial: lanzar</div>${n ? fd(R`\hat{p}=\frac{x}{n}=\frac{${MO.s}}{${n}}`) + `<div class="mo-res">p̂ = ${ph.toFixed(DEC)}</div><div class="small text-muted">x = soles obtenidos · n = lanzamientos.</div>` : '<div class="small text-muted py-3">Aún no hay lanzamientos: lanza la moneda.</div>'}</div></div></div>
        <div class="mo-bar mt-3" role="img" aria-label="Proporción de soles: ${n ? (100 * ph).toFixed(0) : 0} %"><i class="mo-bs" style="width:${w.toFixed(1)}%"><span>${n ? `☀️ ${(100 * ph).toFixed(0)} %` : ''}</span></i><i class="mo-ba"><span>${n ? `🦅 ${(100 - 100 * ph).toFixed(0)} %` : ''}</span></i><span class="mo-half" title="1/2"></span></div>
        <div class="small text-muted mt-1">La línea blanca marca la mitad (1/2). ${n < 10 ? 'Con pocos lanzamientos la barra puede quedar lejos de ella.' : n < 100 ? `Con ${n} lanzamientos, p̂ se aleja ${Math.abs(ph - .5).toFixed(DEC)} de 0.50.` : `Con ${n} lanzamientos, p̂ ya está cerca de 0.50 (diferencia ${Math.abs(ph - .5).toFixed(DEC)}): <b>ley de los grandes números</b>.`}</div>
        <div class="mo-hl mt-2"><b class="small">Historial</b> <span class="small text-muted">(${n > 40 ? `últimos 40 de ${n}` : `${n} lanzamiento${n === 1 ? "" : "s"}`})</span></div><div class="mo-hist">${MO.h.slice(-40).map((r, i, a) => `<span class="mo-h ${r}${i === a.length - 1 ? ' new' : ''}" title="${MO_C[r][0]}">${r}</span>`).join('') || '<span class="small text-muted">—</span>'}</div>`;
    }
    function enMon() {
      return `<div class="row g-3"><div class="col-lg-5"><div class="demo mo-demo h-100"><div class="demo-t"><i class="bi bi-coin"></i>Lanza la moneda</div>
        <div class="mo-esc"><canvas class="mo-lienzo" id="mo-lienzo" width="300" height="250" aria-hidden="true"></canvas><div class="mo-stage" data-c3d="no"><div class="mo-coin" id="mo-coin" style="transform:rotateX(${MO.rot}deg)" aria-hidden="true"><div class="mo-face mo-f-s">${moFace('S')}</div><div class="mo-face mo-f-a">${moFace('A')}</div></div><div class="mo-shadow" id="mo-shadow"></div></div></div>
        <div class="mo-cards">${['S', 'A'].map(k => `<div class="mo-card${MO.last === k ? ' on' : ''}" data-r="${k}" style="--c:${MO_C[k][2]}"><span class="mo-ci">${MO_C[k][1]}</span><b>${MO_C[k][0]}</b><span class="mo-cn" id="mo-n${k}">${k === 'S' ? MO.s : MO.a}</span></div>`).join('')}</div>
        <div class="mo-msg" id="mo-msg" aria-live="polite">${moMsg()}</div>
        <div class="d-flex flex-wrap gap-2 justify-content-center mt-2"><button class="btn btn-warning fw-bold rounded-pill" data-mo="1"${MO.batch ? ' disabled' : ''}><i class="bi bi-hand-index-thumb-fill me-1"></i>Lanzar</button><button class="btn btn-outline-dark rounded-pill" data-mo="10"${MO.batch ? ' disabled' : ''}><i class="bi bi-fast-forward-fill me-1"></i>Lanzar 10 veces</button><button class="btn btn-outline-secondary rounded-pill" data-mo="0"${MO.batch ? ' disabled' : ''}><i class="bi bi-arrow-counterclockwise me-1"></i>Reiniciar</button></div></div></div>
        <div class="col-lg-7"><div class="demo h-100"><div class="demo-t"><i class="bi bi-calculator-fill"></i>Una moneda, dos enfoques</div><div id="mo-stats">${moStats()}</div></div></div></div>
        <div class="lesson mt-3"><h5>La moneda: el ejemplo más sencillo</h5><p>Con el enfoque <b>clásico</b> se cuenta: hay dos caras igual de probables, así que $P(\\text{Sol})=\\frac{1}{2}$ sin lanzar (es el modelo ideal de una moneda equilibrada). Con el enfoque <b>frecuencial</b> se lanza muchas veces y se calcula $\\hat{p}=\\frac{x}{n}$: con pocos lanzamientos $\\hat{p}$ puede alejarse bastante de 0.50, y con muchos se estabiliza cerca de ese valor (ley de los grandes números).</p><p class="mb-0"><b>Ojo:</b> la moneda <b>no tiene memoria</b>. Aunque salgan varios soles seguidos, el siguiente lanzamiento sigue teniendo probabilidad $\\frac{1}{2}$ de caer en Sol.</p></div>`;
    }
    function moUpdate() {
      const st = $('#mo-stats'); if (!st) return;
      ['S', 'A'].forEach(k => { const c = $(`.mo-card[data-r="${k}"]`), on = MO.last === k; $('#mo-n' + k).textContent = k === 'S' ? MO.s : MO.a; c.classList.remove('pop'); c.classList.toggle('on', on); c.classList.remove('wait'); if (on) { void c.offsetWidth; c.classList.add('pop'); } });
      $('#mo-msg').innerHTML = moMsg(); st.innerHTML = moStats(); math(st);
    }
    /* Un lanzamiento: devuelve una promesa que se cumple cuando la moneda ya cayó. */
    function moFlip(dur) {
      return new Promise(done => {
        const r = Math.random() < .5 ? 'S' : 'A', coin = $('#mo-coin'), sh = $('#mo-shadow'), from = MO.rot;
        const to = Math.ceil((from + 1) / 360) * 360 + 360 * (dur > 1000 ? 3 + Math.floor(Math.random() * 2) : 2) + (r === 'A' ? 180 : 0);
        const end = () => { MO.rot = to % 360; if (coin) coin.style.transform = `rotateX(${MO.rot}deg)`; if (r === 'S') MO.s++; else MO.a++; MO.h.push(r); MO.last = r; MO.busy = false; moUpdate(); done(); };
        MO.busy = true;
        $$('.mo-card').forEach(c => { c.classList.remove('on', 'pop'); c.classList.add('wait'); }); const m = $('#mo-msg'); if (m) m.innerHTML = '<span class="mo-wait"><i class="bi bi-arrow-repeat me-1"></i>Girando…</span>';
        if (!coin || !coin.animate || moQuieto()) return end();
        const a = coin.animate([
          { transform: `translateY(0) rotateX(${from}deg) scale(1)`, easing: 'cubic-bezier(.2,.7,.4,1)' },
          { transform: `translateY(-118px) rotateX(${(from + to) / 2}deg) scale(1.16)`, offset: .45, easing: 'cubic-bezier(.6,0,.8,.45)' },
          { transform: `translateY(0) rotateX(${to}deg) scale(1)`, offset: .84, easing: 'ease-out' },
          { transform: `translateY(-14px) rotateX(${to}deg) scale(1)`, offset: .92, easing: 'ease-in' },
          { transform: `translateY(0) rotateX(${to}deg) scale(1)` }], { duration: dur });
        if (sh) sh.animate([{ transform: 'scale(1)', opacity: .4 }, { transform: 'scale(.45)', opacity: .12, offset: .45 }, { transform: 'scale(1)', opacity: .4, offset: .84 }, { transform: 'scale(.85)', opacity: .3, offset: .92 }, { transform: 'scale(1)', opacity: .4 }], { duration: dur });
        a.onfinish = end; a.oncancel = end;
      });
    }
    async function moGo(v) {
      if (MO.busy || MO.batch) return;
      if (v === 0) { Object.assign(MO, { s: 0, a: 0, h: [], last: null }); enR(); return; }
      MO.batch = true; $$('[data-mo]').forEach(b => { b.disabled = true; });
      for (let i = 0; i < v; i++) await moFlip(v === 1 ? 1500 : 650);
      MO.batch = false; $$('[data-mo]').forEach(b => { b.disabled = false; });
    }
    if (document.body.dataset.codigo === 'EST1-U3-T02') { EN_TABS.unshift(['mon', 'Moneda: águila o sol', 'bi-coin', '#f08c00']); EN.tab = 'mon'; }
    function enR() { $('#en-tabs').innerHTML = tabsP(EN_TABS, EN.tab); const b = $('#en-body'); b.innerHTML = EN.tab === 'mon' ? enMon() : EN.tab === 'cla' ? enCla() : EN.tab === 'fre' ? enFre() : EN.tab === 'dos' ? enDos() : enSub(); math(b); if (EN.tab === 'fre') enTen(); if (EN.tab === 'sub') enSubOut(); }
    function enSetup() { const sec = $('#sE1');
      sec.addEventListener('click', e => { const m = e.target.closest('[data-mo]'); if (m) moGo(+m.dataset.mo); });
      sec.addEventListener('click', e => { const t = e.target.closest('[data-t]'); if (t && t.parentElement.id === 'en-tabs') { EN.tab = t.dataset.t; enR(); return; }
        const u = e.target.closest('[data-u]'); if (u) { EN.pick = +u.dataset.u; enR(); return; }
        if (e.target.closest('[data-ureset]')) { EN.pick = null; EN.usim = [null, null, null]; enR(); return; }
        const us = e.target.closest('[data-us]'); if (us) { const i = +us.dataset.us, p = URNS[i][0] / (URNS[i][0] + URNS[i][1]); let c = 0; for (let k = 0; k < 200; k++) if (Math.random() < p) c++; EN.usim[i] = c; enR(); return; }
        const n = e.target.closest('#fr-n [data-n]'); if (n) { EN.n = +n.dataset.n; EN.runs = null; enR(); return; }
        if (e.target.closest('#fr-run')) { enRun(); enR(); return; }
        if (e.target.closest('#ten-go')) { EN.ten.push(Array.from({ length: 10 }, () => Math.random() < .5)); enTen(); return; } if (e.target.closest('#ten-clr')) { EN.ten = []; enTen(); return; }
        const tw = e.target.closest('[data-two]'); if (tw) { const n = +tw.dataset.two, c = [0, 0, 0]; for (let i = 0; i < n; i++) c[(Math.random() < .5) + (Math.random() < .5)]++; EN.two = { n, c }; enR(); } });
      sec.addEventListener('change', e => { if (e.target.id === 'fr-exp') { EN.exp = e.target.value; EN.runs = null; enR(); } });
      sec.addEventListener('input', e => { const t = e.target; if (t.id === 'sub-pri') EN.pri = +t.value; else if (t.id === 'sub-eh') EN.pEH = +t.value; else if (t.id === 'sub-en') EN.pEN = +t.value; else return; $('#sl-a').textContent = EN.pri + '%'; $('#sl-b').textContent = EN.pEH + '%'; $('#sl-c').textContent = EN.pEN + '%'; enSubOut(); });
      enR(); }

    /* ---------- 4. Tablas de contingencia ---------- */
    const TC = { tab: 'tab', v: [[85, 12, 43], [103, 17, 40]], x: 'H', y: 'N', op: 'and', sel: 'A' };
    const TC_TABS = [['tab', 'Tabaquismo (300 estudiantes)', 'bi-table', '#1c7ed6'], ['eq', 'Equipo de 6: 20 casos', 'bi-people-fill', '#e8590c']];
    const TCE = { H: ['Hombre', 'r', 0], M: ['Mujer', 'r', 1], N: ['Nunca ha fumado', 'c', 0], D: ['Dejó de fumar', 'c', 1], F: ['Fuma', 'c', 2] };
    const tcCells = k => { const e = TCE[k], s = new Set(); for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) if ((e[1] === 'r' && r === e[2]) || (e[1] === 'c' && c === e[2])) s.add(r + ',' + c); return s; };
    const tcN = s => { let n = 0; s.forEach(k => { const [r, c] = k.split(',').map(Number); n += TC.v[r][c]; }); return n; };
    const tcTot = () => TC.v[0].concat(TC.v[1]).reduce((a, b) => a + b, 0);
    const setI = (a, b) => new Set([...a].filter(x => b.has(x))), setU = (a, b) => new Set([...a, ...b]), setC = a => { const s = new Set(); for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) if (!a.has(r + ',' + c)) s.add(r + ',' + c); return s; };
    const EVC = { H: '#e8590c', M: '#d6336c', N: '#1c7ed6', D: '#7048e8', F: '#e03131' };
    function tcStats() { const T = tcTot(), X = tcCells(TC.x), Y = tcCells(TC.y), I = setI(X, Y), U = setU(X, Y); let res;
      if (TC.op === 'x') res = X; else if (TC.op === 'xc') res = setC(X); else if (TC.op === 'and') res = I; else if (TC.op === 'or') res = U; else res = I;
      return { T, X, Y, I, U, res, nX: tcN(X), nY: tcN(Y), nI: tcN(I), nU: tcN(U), nR: tcN(res) }; }
    function tcTable(S) { const hd = ['Nunca ha fumado (N)', 'Dejó de fumar (D)', 'Fuma (F)']; const rt = [0, 1].map(r => TC.v[r].reduce((a, b) => a + b, 0)), ct = [0, 1, 2].map(c => TC.v[0][c] + TC.v[1][c]);
      let h = `<table class="tcT"><thead><tr><th></th>${hd.map(x => `<th>${x}</th>`).join('')}<th>Total</th></tr></thead><tbody>`;
      [['Hombre (H)', 0], ['Mujer (M)', 1]].forEach(([nm, r]) => { h += `<tr><th>${nm}</th>${[0, 1, 2].map(c => { const k = r + ',' + c, inX = S.X.has(k), inY = S.Y.has(k); return `<td class="${inX && inY ? 'xy' : inX ? 'x' : inY ? 'y' : ''} ${S.res.has(k) ? 'res' : ''}">${TC.v[r][c]}</td>`; }).join('')}<td class="tot">${rt[r]}</td></tr>`; });
      return h + `<tr><th>Total</th>${ct.map(x => `<td class="tot">${x}</td>`).join('')}<td class="tot">${S.T}</td></tr></tbody></table>`; }
    function tcRes(S) { const T = S.T; if (T <= 0) return '<div class="text-danger">La tabla debe tener al menos un dato.</div>'; const pf = (n, d) => ptex(F(n, d)), x = TC.x, y = TC.y; const A = k => k;
      const lines = []; let big = '', note = '';
      if (TC.op === 'x') { lines.push(['Cuenta los casos del evento ' + x, R`n(${x})=${S.nX}`]); big = R`P(${x})=\frac{n(${x})}{n(\Omega)}=\frac{${S.nX}}{${T}}=` + pf(S.nX, T); }
      else if (TC.op === 'xc') { lines.push(['Por conteo directo', R`P(${x}^{c})=\frac{${T - S.nX}}{${T}}=` + pf(T - S.nX, T)]); lines.push(['Por la regla del complemento', R`P(${x}^{c})=1-P(${x})=1-` + pf(S.nX, T) + '=' + pf(T - S.nX, T)]); big = R`P(${x}^{c})=` + pf(T - S.nX, T); note = 'Coinciden: el complemento es «todo lo que no es el evento».'; }
      else if (TC.op === 'and') { lines.push(['Celdas que cumplen ambos', R`n(${x} \cap ${y})=${S.nI}`]); big = R`P(${x} \cap ${y})=\frac{${S.nI}}{${T}}=` + pf(S.nI, T); if (S.nI === 0) note = '<b>Intersección vacía:</b> los eventos son <b>mutuamente excluyentes</b>.'; }
      else if (TC.op === 'or') { lines.push(['Conteo directo (celdas coloreadas sin repetir)', R`n(${x} \cup ${y})=${S.nU}`]); lines.push(['Inclusión–exclusión con probabilidades', R`P(${x} \cup ${y})=P(${x})+P(${y})-P(${x} \cap ${y})`]); lines.push(['Sustituye', '=' + pf(S.nX, T) + '+' + pf(S.nY, T) + '-' + pf(S.nI, T) + '=' + pf(S.nU, T)]); big = R`P(${x} \cup ${y})=` + pf(S.nU, T); note = S.nI === 0 ? 'Como la intersección es vacía, basta <b>sumar</b>: regla de la suma para excluyentes.' : 'Si solo sumaras P(' + x + ') + P(' + y + ') contarías dos veces la intersección: por eso se resta.'; }
      else { if (S.nY === 0) return '<div class="text-danger">P(' + y + ') = 0: no se puede condicionar.</div>'; lines.push(['Ω se reduce a ' + y + ': su total es ahora el denominador', R`n(${y})=${S.nY}`]); lines.push(['Casos de ' + x + ' dentro de ' + y, R`n(${x} \cap ${y})=${S.nI}`]); big = R`P(${x} \mid ${y})=\frac{n(${x} \cap ${y})}{n(${y})}=\frac{${S.nI}}{${S.nY}}=` + pf(S.nI, S.nY); note = `Compara con P(${x}) = ${ptxt(F(S.nX, T))}: ${S.nI * T === S.nX * S.nY ? 'son iguales → ' + x + ' y ' + y + ' son <b>independientes</b>.' : 'son distintas → ' + x + ' y ' + y + ' son <b>dependientes</b>.'}`; }
      const indep = S.nI * T === S.nX * S.nY, excl = S.nI === 0;
      return `${stepsBox(lines)}<div class="resb mt-2" style="background:#f3f0ff;border-radius:14px;padding:.4rem">${fd(big)}</div>${note ? `<div class="small mt-2">${note}</div>` : ''}
        ${TC.op === 'x' || TC.op === 'xc' ? '' : `<div class="mt-2"><span class="sw-x" style="background:${excl ? '#e03131' : '#868e96'}">${excl ? 'Mutuamente excluyentes' : 'No son excluyentes'}</span><span class="sw-x" style="background:${indep ? '#2f9e44' : '#f08c00'}">${indep ? 'Independientes' : 'Dependientes'}</span>
        <div class="small text-muted mt-1">Independencia: ¿${R``}P(${x}∩${y}) = P(${x})·P(${y})? &nbsp; ${ptxt(F(S.nI, T))} ${indep ? '=' : '≠'} ${ptxt(F(S.nX, T))}·${ptxt(F(S.nY, T))}</div></div>`}`; }
    function tcOut() { const S = tcStats(); $('#tc-tab').innerHTML = tcTable(S); $('#tc-res').innerHTML = tcRes(S); math($('#tc-res'));
      const T = S.T; if (T > 0) $('#tc-basic').innerHTML = ['H', 'M', 'N', 'D', 'F'].map(k => { const n = tcN(tcCells(k)); return `<span class="kpi" style="--c:${EVC[k]}"><span class="kl">P(${k})</span><span class="kv">${ptxt(F(n, T))}</span></span>`; }).join(' '); }
    const EQP = ['👩', '👩', '👩', '👨', '👨', '👨'];
    const EQC = (() => { const a = []; for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) for (let k = j + 1; k < 6; k++) a.push([i, j, k]); return a; })();
    const nW = c => c.filter(i => i < 3).length;
    const EQE = [['A', 'A: exponen tres mujeres', c => nW(c) === 3], ['B', 'B: al menos una mujer', c => nW(c) >= 1], ['C', 'C: al menos un hombre', c => nW(c) <= 2], ['D', 'D: exponen tres hombres', c => nW(c) === 0],
      ['AD', 'A ∩ D', c => nW(c) === 3 && nW(c) === 0], ['BC', 'B ∩ C', c => nW(c) >= 1 && nW(c) <= 2], ['AuD', 'A ∪ D', c => nW(c) === 3 || nW(c) === 0], ['Ac', 'Aᶜ (complemento de A)', c => nW(c) !== 3]];
    function tcEq() { const sel = EQE.find(e => e[0] === TC.sel) || EQE[0], cnt = e => EQC.filter(c => e[2](c)).length;
      let h = `<div class="row g-3"><div class="col-lg-7"><div class="lesson"><h5>Tres alumnas y tres alumnos forman un equipo</h5><p class="small">Tres del equipo preparan los materiales y los otros tres <b>exponen</b>; se reparte al azar. Cada combinación de quiénes exponen es un resultado: $\\binom{6}{3}=20$ casos <b>igualmente probables</b>. Toca un evento de la tabla para verlo marcado.</p><div>${EQC.map((c, i) => `<span class="cmb ${sel[2](c) ? 'hi' : 'dim'}">${c.map(k => EQP[k]).join('')}<sup>${i + 1}</sup></span>`).join('')}</div></div></div>
        <div class="col-lg-5"><table class="eqt"><thead><tr><th>Evento</th><th>n</th><th>Probabilidad</th></tr></thead><tbody>${EQE.map(e => `<tr class="pk ${e[0] === sel[0] ? 'sel' : ''}" data-e="${e[0]}"><td>${e[1]}</td><td>${cnt(e)}</td><td><b>${ptxt(F(cnt(e), 20))}</b></td></tr>`).join('')}</tbody></table></div></div>`;
      h += `<div class="demo mt-3"><div class="demo-t"><i class="bi bi-lightbulb-fill"></i>Preguntas guía</div><ol class="mb-0"><li>${R``}¿Qué significa que $P(A \\cap D)=0$? <span class="text-muted">→ A y D no pueden ocurrir juntos: son <b>mutuamente excluyentes</b> (${'A ∩ D = ∅'}).</span></li>
        <li>¿Cómo se relaciona $P(A \\cup D)$ con $P(A)$ y $P(D)$? <span class="text-muted">→ Para excluyentes se <b>suman</b>: ${ptxt(F(1, 20))} + ${ptxt(F(1, 20))} = ${ptxt(F(2, 20))}.</span></li>
        <li>Compara $P(B \\cap C)=${ptxt(F(18, 20))}$ con $P(B)+P(C)-P(B \\cup C)$: ${ptxt(F(19, 20))} + ${ptxt(F(19, 20))} − 1 = ${ptxt(F(18, 20))}. <span class="text-muted">B y C <b>no</b> son excluyentes: comparten los casos con mujeres y hombres mezclados.</span></li>
        <li>Verifica el complemento: $P(A^{c})=1-P(A)=1-${ptxt(F(1, 20))}=${ptxt(F(19, 20))}$.</li></ol></div>`; return h; }
    function tcR() { $('#tc-tabs').innerHTML = tabsP(TC_TABS, TC.tab); const b = $('#tc-body');
      if (TC.tab === 'eq') { b.innerHTML = tcEq(); math(b); return; }
      const opB = [['x', 'X'], ['xc', 'Xᶜ'], ['and', 'X ∩ Y'], ['or', 'X ∪ Y'], ['cond', 'X | Y']];
      b.innerHTML = `<div class="row g-3"><div class="col-lg-7"><div class="lesson"><h5>Hábitos de tabaquismo en 300 estudiantes</h5><p class="small mb-2">Se elige un estudiante al azar. Eventos: <b>H</b> hombre, <b>M</b> mujer, <b>N</b> nunca ha fumado, <b>D</b> dejó de fumar, <b>F</b> fuma.</p><div id="tc-tab"></div>
          <div class="mt-2 small"><span class="sw-x" style="background:#e8590c">X</span><span class="sw-x" style="background:#1c7ed6">Y</span><span class="sw-x" style="background:#7048e8">X y Y a la vez</span> · borde morado = resultado</div>
          <details class="mt-2"><summary class="small fw-bold">Editar los datos de la tabla</summary><div class="table-responsive mt-2"><table class="table table-sm text-center align-middle mb-0"><thead><tr><th></th><th>N</th><th>D</th><th>F</th></tr></thead><tbody>${[0, 1].map(r => `<tr><th>${r ? 'M' : 'H'}</th>${[0, 1, 2].map(c => `<td><input type="number" min="0" max="9999" class="form-control form-control-sm tcin" data-r="${r}" data-c="${c}" value="${TC.v[r][c]}"></td>`).join('')}</tr>`).join('')}</tbody></table></div><button class="btn btn-sm btn-outline-secondary rounded-pill mt-2" id="tc-reset">Restaurar valores originales</button></details>
          <div class="mt-3"><div class="small fw-bold mb-1">Probabilidades básicas (conteo directo)</div><div id="tc-basic" class="d-flex flex-wrap gap-2"></div></div></div></div>
        <div class="col-lg-5"><div class="demo"><div class="demo-t"><i class="bi bi-calculator-fill"></i>Construye un evento</div>
          <div class="d-flex gap-2 align-items-center flex-wrap mb-2"><span class="small fw-bold">X =</span><div class="btn-group btn-group-sm" id="tc-x">${Object.keys(TCE).map(k => `<button class="btn ${TC.x === k ? 'btn-dark' : 'btn-outline-dark'}" data-k="${k}">${k}</button>`).join('')}</div>
          <span class="small fw-bold ms-2">Y =</span><div class="btn-group btn-group-sm" id="tc-y">${Object.keys(TCE).map(k => `<button class="btn ${TC.y === k ? 'btn-dark' : 'btn-outline-dark'}" data-k="${k}">${k}</button>`).join('')}</div></div>
          <div class="btn-group btn-group-sm flex-wrap mb-2" id="tc-op">${opB.map(o => `<button class="btn ${TC.op === o[0] ? 'btn-warning fw-bold' : 'btn-outline-warning text-dark'}" data-op="${o[0]}">${o[1]}</button>`).join('')}</div>
          <div class="small text-muted mb-2">Atajos del programa: <a href="#" data-pre="H,N,and">H∩N</a> · <a href="#" data-pre="M,D,or">M∪D</a> · <a href="#" data-pre="F,F,xc">Fᶜ</a> · <a href="#" data-pre="H,D,or">H∪D</a> · <a href="#" data-pre="H,M,and">H∩M</a> · <a href="#" data-pre="F,M,cond">F | M</a></div>
          <div id="tc-res"></div></div></div></div>`; math(b); tcOut(); }
    function tcSetup() { const sec = $('#sE2');
      sec.addEventListener('click', e => { const t = e.target.closest('[data-t]'); if (t && t.parentElement.id === 'tc-tabs') { TC.tab = t.dataset.t; tcR(); return; }
        const q = e.target.closest('#tc-x [data-k]'); if (q) { TC.x = q.dataset.k; tcR(); return; } const w = e.target.closest('#tc-y [data-k]'); if (w) { TC.y = w.dataset.k; tcR(); return; }
        const o = e.target.closest('[data-op]'); if (o) { TC.op = o.dataset.op; tcR(); return; }
        const p = e.target.closest('[data-pre]'); if (p) { e.preventDefault(); [TC.x, TC.y, TC.op] = p.dataset.pre.split(','); tcR(); return; }
        if (e.target.closest('#tc-reset')) { TC.v = [[85, 12, 43], [103, 17, 40]]; tcR(); return; }
        const r = e.target.closest('[data-e]'); if (r) { TC.sel = r.dataset.e; tcR(); } });
      sec.addEventListener('input', e => { const t = e.target; if (!t.classList.contains('tcin')) return; TC.v[+t.dataset.r][+t.dataset.c] = Math.max(0, parseInt(t.value, 10) || 0); tcOut(); });
      tcR(); }

    /* ---------- 10. Independencia y paradojas ---------- */
    const IN = { tab: 'urn', N: 2, B: 3, sim: null, A: new Set([1, 2]), Bs: new Set([3, 4, 5]), kid: 'none', m: { stage: 0, pick: null, prize: null, open: null, last: null, st: { stay: [0, 0], sw: [0, 0] } }, ms: null };
    const IN_TABS = [['urn', 'Con y sin reemplazo', 'bi-box2-fill', '#1c7ed6'], ['exc', 'Excluyentes ≠ independientes', 'bi-intersect', '#e03131'], ['kid', 'Dos hijos', 'bi-people-fill', '#c2255c'], ['mon', 'Tres puertas (Monty Hall)', 'bi-door-open-fill', '#7c4a1e']];
    function inUrn() { const N = IN.N, B = IN.B, T = N + B, pA = F(N, T), pB = F(B, T), pBA1 = F(B, T - 1), pAB1 = fmul(pA, pBA1), pAB2 = fmul(pA, pB);
      const sit = (title, ic, nameB, pBA, pAB, indep) => `<div class="col-lg-6"><div class="demo h-100"><div class="demo-t"><i class="bi ${ic}"></i>${title}</div>${nameB}
        <div class="small">${fi(R`P(A)=\frac{${N}}{${T}}=` + ptex(pA))} &nbsp; ${fi('P(B)=' + ptex(pB))}</div>
        ${fd(R`P(B \mid A)=` + ptex(pBA) + (indep ? '' : R`\;\neq\;P(B)=` + ptex(pB)))}${fd(R`P(A \cap B)=P(A)\,P(B \mid A)=` + ptex(pAB))}
        <div class="mt-1"><span class="sw-x" style="background:${indep ? '#2f9e44' : '#f08c00'}">${indep ? 'P(B|A) = P(B) → independientes' : 'P(B|A) ≠ P(B) → dependientes'}</span></div></div></div>`;
      return `<div class="tip-box mb-3" style="background:#e7f5ff;border:1px solid #a5d8ff"><b>Conjetura:</b> A = «la primera bola es negra», B = «la segunda bola es blanca». ¿Saber que ocurrió A cambia la probabilidad de B? ¿Depende de si la bola se devuelve o no? Piénsalo y compara.</div>
        <div class="d-flex gap-3 align-items-center flex-wrap mb-3"><label class="small fw-bold">Negras <input type="number" min="1" max="8" class="form-control form-control-sm d-inline-block" style="width:64px" id="un-n" value="${N}"></label><label class="small fw-bold">Blancas <input type="number" min="1" max="8" class="form-control form-control-sm d-inline-block" style="width:64px" id="un-b" value="${B}"></label><span>${ballsH(N, B)}</span></div>
        <div class="row g-3">${sit('Situación 1: una urna, SIN reemplazo', 'bi-box-fill', '<p class="small mb-1">Se extraen dos bolas de la misma urna sin devolver la primera.</p>', pBA1, pAB1, false)}${sit('Situación 2: dos urnas iguales (o CON reemplazo)', 'bi-boxes', '<p class="small mb-1">Se extrae una bola de cada urna (equivale a devolver la primera).</p>', pB, pAB2, true)}</div>
        <div class="demo mt-3"><div class="d-flex gap-2 align-items-center flex-wrap"><button class="btn btn-warning fw-bold rounded-pill" id="un-sim"><i class="bi bi-play-fill"></i> Simular 3,000 veces cada situación</button><span class="small text-muted">Comprueba con datos: estima P(B|A) y P(B).</span></div><div id="un-simout" class="mt-2"></div></div>
        <div class="lesson mt-3"><p class="mb-1"><b>Conclusión:</b> A y B son <b>independientes</b> cuando $P(B \\mid A)=P(B)$ (o $P(A \\mid B)=P(A)$), es decir, cuando $P(A \\cap B)=P(A)\\,P(B)$. Sin reemplazo la composición de la urna cambia después de A, así que la probabilidad de B cambia.</p></div>`; }
    function unSim() { const N = IN.N, T = IN.N + IN.B, n = 3000; let a1 = 0, ab1 = 0, b1 = 0, a2 = 0, ab2 = 0, b2 = 0;
      for (let i = 0; i < n; i++) { const arr = Array.from({ length: T }, (_, k) => k < N ? 'N' : 'B'); const p = rndI(T), f = arr.splice(p, 1)[0], s = arr[rndI(T - 1)]; if (f === 'N') { a1++; if (s === 'B') ab1++; } if (s === 'B') b1++;
        const f2 = rndI(T) < N ? 'N' : 'B', s2 = rndI(T) < N ? 'N' : 'B'; if (f2 === 'N') { a2++; if (s2 === 'B') ab2++; } if (s2 === 'B') b2++; }
      $('#un-simout').innerHTML = `<table class="table table-sm text-center mb-0"><thead><tr><th></th><th>P̂(B | A)</th><th>P̂(B)</th><th>¿Iguales?</th></tr></thead><tbody><tr><td class="fw-bold">Sin reemplazo</td><td>${(ab1 / a1).toFixed(DEC)}</td><td>${(b1 / n).toFixed(DEC)}</td><td>${Math.abs(ab1 / a1 - b1 / n) > .05 ? '❌ no' : '≈ sí'}</td></tr><tr><td class="fw-bold">Dos urnas</td><td>${(ab2 / a2).toFixed(DEC)}</td><td>${(b2 / n).toFixed(DEC)}</td><td>${Math.abs(ab2 / a2 - b2 / n) > .05 ? '❌ no' : '≈ sí'}</td></tr></tbody></table>`; }
    const DICE = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
    function inExc() { const A = IN.A, B = IN.Bs, nA = A.size, nB = B.size, nI = [...A].filter(x => B.has(x)).length, nU = new Set([...A, ...B]).size, excl = nI === 0, ind = nI * 6 === nA * nB;
      const row = (nm, S, col, key) => `<div class="d-flex align-items-center gap-2 mb-2"><b style="color:${col};width:24px">${nm}</b>${[1, 2, 3, 4, 5, 6].map(v => `<button class="btn btn-sm ${S.has(v) ? '' : 'btn-outline-secondary'}" style="font-size:1.5rem;line-height:1;${S.has(v) ? `background:${col};color:#fff` : ''}" data-d="${key}${v}">${DICE[v - 1]}</button>`).join('')}</div>`;
      const P = (n) => ptex(F(n, 6));
      return `<div class="row g-3"><div class="col-lg-6"><div class="tip-box mb-2" style="background:#fff5f5;border:1px solid #ffc9c9"><b>Conjetura:</b> si dos eventos no pueden ocurrir a la vez (excluyentes), ¿son independientes? Elige A y B en un dado y averígualo.</div>${row('A', A, '#e8590c', 'a')}${row('B', B, '#1c7ed6', 'b')}
        <div class="small text-muted">Ejemplos: <a href="#" data-pre2="12|345">A={1,2}, B={3,4,5}</a> · <a href="#" data-pre2="246|12">A=pares, B={1,2}</a> · <a href="#" data-pre2="246|135">pares / impares</a> · <a href="#" data-pre2="1234|456">A={1..4}, B={4,5,6}</a></div></div>
        <div class="col-lg-6"><div class="demo"><div class="demo-t"><i class="bi bi-calculator-fill"></i>Verificación</div>
          ${fd(R`P(A)=` + P(nA) + R`\quad P(B)=` + P(nB))}${fd(R`P(A \cap B)=` + P(nI) + R`\qquad P(A)\,P(B)=` + ptex(fmul(F(nA, 6), F(nB, 6))))}
          <span class="sw-x" style="background:${excl ? '#e03131' : '#868e96'}">${excl ? 'Excluyentes (A∩B = ∅)' : 'No excluyentes'}</span><span class="sw-x" style="background:${ind ? '#2f9e44' : '#f08c00'}">${ind ? 'Independientes' : 'Dependientes'}</span>
          ${excl && nA && nB ? verd(true, 'Teorema:', 'si $P(A)>0$, $P(B)>0$ y $A \\cap B=\\emptyset$, entonces $P(A \\cap B)=0 \\neq P(A)P(B)$: <b>excluyentes con probabilidad positiva son dependientes</b> (si ocurre A, B ya no puede ocurrir).') : ''}
          ${!excl && ind ? verd(true, 'Independientes pero no excluyentes:', 'comparten resultados y aun así saber A no cambia la probabilidad de B.') : ''}
          ${!excl && !ind ? '<div class="small mt-1">Se traslapan y además dependen: ocurrir A cambia la probabilidad de B.</div>' : ''}
          ${nA === 0 || nB === 0 ? '<div class="small text-muted mt-1">Elige al menos un resultado en cada evento.</div>' : ''}</div></div></div>`; }
    const KIDS = [['👧', '👧'], ['👧', '👦'], ['👦', '👧'], ['👦', '👦']], KC = { none: ['Sin información', () => true], any: ['Al menos una es niña', k => k[0] === '👧' || k[1] === '👧'], old: ['La mayor es niña', k => k[0] === '👧'], young: ['La menor es niña', k => k[1] === '👧'] };
    function inKid() { const f = KC[IN.kid][1], inC = KIDS.map(f), nC = inC.filter(Boolean).length, nAC = KIDS.filter((k, i) => inC[i] && k[0] === '👧' && k[1] === '👧').length;
      return `<div class="row g-3"><div class="col-lg-6"><div class="tip-box mb-2" style="background:#fff0f6;border:1px solid #fcc2d7"><b>Conjetura:</b> una familia tiene dos hijos. Sabemos que <i>al menos una es niña</i>. ¿Cuál es la probabilidad de que <b>ambas</b> sean niñas? (¿1/2 o 1/3?) ¿Y si sabemos que <i>la mayor</i> es niña?</div>
        <div class="lesson"><h5>Espacio muestral (mayor, menor)</h5><div>${KIDS.map((k, i) => `<span class="cmb ${inC[i] ? 'hi' : 'dim'}" style="font-size:1.4rem">${k[0]}${k[1]}</span>`).join('')}</div><div class="small text-muted mt-1">Cuatro casos igualmente probables. Los atenuados quedan fuera al saber la condición.</div></div></div>
        <div class="col-lg-6"><div class="demo"><div class="demo-t"><i class="bi bi-funnel-fill"></i>Condición conocida</div><div class="btn-group-vertical w-100 mb-2" id="kid-c">${Object.entries(KC).map(([k, v]) => `<button class="btn btn-sm ${IN.kid === k ? 'btn-dark' : 'btn-outline-dark'}" data-k="${k}">${v[0]}</button>`).join('')}</div>
          ${fd(R`P(\text{ambas niñas} \mid \text{condición})=\frac{n(\text{ambas} \cap \text{cond.})}{n(\text{cond.})}=\frac{${nAC}}{${nC}}=` + ptex(F(nAC, nC)))}<div class="small text-muted">Ω se reduce a ${nC} resultado(s): la probabilidad condicional es contar dentro del nuevo espacio muestral.</div></div></div></div>
        <div class="lesson mt-3"><p class="mb-0"><b>Por qué 1/3:</b> «al menos una es niña» deja {👧👧, 👧👦, 👦👧}; solo uno de los tres es ambas niñas. «La mayor es niña» deja {👧👧, 👧👦}: ahora sí 1/2. La <b>información exacta</b> que se conoce cambia el espacio muestral.</p></div>`; }
    function monPlay(pick) { const M = IN.m; M.pick = pick; M.prize = rndI(3); const opts = [0, 1, 2].filter(d => d !== pick && d !== M.prize); M.open = opts[rndI(opts.length)]; M.stage = 1; M.last = null; }
    function monFinish(sw) { const M = IN.m; const fin = sw ? [0, 1, 2].find(d => d !== M.pick && d !== M.open) : M.pick, win = fin === M.prize; M.stage = 2; M.fin = fin; M.last = { sw, win }; const s = M.st[sw ? 'sw' : 'stay']; s[1]++; if (win) s[0]++; }
    function monSim() { const n = 3000; let st = 0, sw = 0; for (let i = 0; i < n; i++) { const prize = rndI(3), pick = rndI(3); if (pick === prize) st++; else sw++; } IN.ms = { n, st, sw }; }
    function inMon() { const M = IN.m, S = M.st;
      const door = d => { const op = M.stage >= 1 && M.open === d, end = M.stage === 2, show = end ? (d === M.prize ? '🎁' : '🐐') : op ? '🐐' : (M.stage === 1 && d === M.pick ? '🚪✋' : '🚪');
        return `<div class="col-4"><button class="door ${M.pick === d ? 'pick' : ''} ${op || end ? 'open' : ''} ${end && d === M.prize ? 'win' : ''}" data-door="${d}" ${M.stage !== 0 ? 'disabled' : ''}>${show}</button><div class="text-center small fw-bold">Puerta ${d + 1}${M.pick === d ? ' · tu elección' : ''}${M.stage === 1 && M.open === d ? ' · abierta' : ''}</div></div>`; };
      const pc = s => s[1] ? (100 * s[0] / s[1]).toFixed(0) + ' %' : '—';
      return `<div class="row g-3"><div class="col-lg-7"><div class="tip-box mb-2" style="background:#fff9db;border:1px solid #ffe066"><b>Conjetura:</b> detrás de una puerta hay un regalo y detrás de las otras dos, una cabra. Eliges una puerta; el conductor (que sabe dónde está el regalo) abre <b>otra con cabra</b>. ¿Conviene <b>mantener</b> o <b>cambiar</b>? ¿O da igual (1/2 y 1/2)?</div>
        <div class="row g-2 mb-2">${[0, 1, 2].map(door).join('')}</div>
        <div id="mon-msg" class="mb-2">${M.stage === 0 ? '<b>Paso 1:</b> elige una puerta.' : M.stage === 1 ? `<b>Paso 2:</b> el conductor abrió la puerta ${M.open + 1} (cabra). ¿Qué haces? <div class="mt-1"><button class="btn btn-dark rounded-pill btn-sm" data-mv="stay">Mantener</button> <button class="btn btn-warning fw-bold rounded-pill btn-sm" data-mv="sw">Cambiar</button></div>` : `${M.last.win ? '🎉 <b>¡Ganaste!</b>' : '😕 <b>Perdiste.</b>'} Elegiste ${M.last.sw ? 'cambiar' : 'mantener'}. <div class="mt-1"><button class="btn btn-outline-dark rounded-pill btn-sm" data-mv="again">Jugar de nuevo</button></div>`}</div>
        <div class="small">Tus partidas — Mantener: <b>${S.stay[0]}/${S.stay[1]}</b> (${pc(S.stay)}) · Cambiar: <b>${S.sw[0]}/${S.sw[1]}</b> (${pc(S.sw)})</div></div>
        <div class="col-lg-5"><div class="demo"><div class="demo-t"><i class="bi bi-cpu-fill"></i>Simulación masiva</div><button class="btn btn-warning fw-bold rounded-pill w-100" id="mon-sim"><i class="bi bi-play-fill"></i> Simular 3,000 juegos</button>
          ${IN.ms ? `<div class="mt-2"><div class="pbar" style="--c:#e03131"><span class="pl">Mantener</span><div class="pt"><i style="--w:${(100 * IN.ms.st / IN.ms.n).toFixed(1)}%"></i></div><b>${(IN.ms.st / IN.ms.n).toFixed(DEC)}</b></div><div class="pbar" style="--c:#2f9e44"><span class="pl">Cambiar</span><div class="pt"><i style="--w:${(100 * IN.ms.sw / IN.ms.n).toFixed(1)}%"></i></div><b>${(IN.ms.sw / IN.ms.n).toFixed(DEC)}</b></div></div>` : ''}</div></div></div>
        <div class="lesson mt-3"><h5>¿Por qué cambiar gana 2/3?</h5><table class="table table-sm text-center align-middle mb-2"><thead><tr><th>El regalo está…</th><th>Probabilidad</th><th>Si mantienes</th><th>Si cambias</th></tr></thead><tbody><tr><td>en tu puerta</td><td>${ptxt(F(1, 3))}</td><td class="text-success fw-bold">gana</td><td class="text-danger fw-bold">pierde</td></tr><tr><td>en otra puerta</td><td>${ptxt(F(2, 3))}</td><td class="text-danger fw-bold">pierde</td><td class="text-success fw-bold">gana</td></tr></tbody></table>
        <p class="mb-0">Tu primera elección acierta con probabilidad ${fi('\\frac{1}{3}')} y eso no cambia cuando el conductor abre una puerta con cabra (él <b>no abre al azar</b>: usa su información). Por la <b>probabilidad total</b>, cambiar gana con ${fi('1-\\frac{1}{3}=\\frac{2}{3}')}.</p></div>`; }
    function inR() { $('#in-tabs').innerHTML = tabsP(IN_TABS, IN.tab); const b = $('#in-body'); b.innerHTML = IN.tab === 'urn' ? inUrn() : IN.tab === 'exc' ? inExc() : IN.tab === 'kid' ? inKid() : inMon(); math(b); }
    function inSetup() { const sec = $('#sI');
      sec.addEventListener('click', e => { const t = e.target.closest('[data-t]'); if (t && t.parentElement.id === 'in-tabs') { IN.tab = t.dataset.t; inR(); return; }
        if (e.target.closest('#un-sim')) { unSim(); return; }
        const d = e.target.closest('[data-d]'); if (d) { const k = d.dataset.d[0], v = +d.dataset.d.slice(1), S = k === 'a' ? IN.A : IN.Bs; S.has(v) ? S.delete(v) : S.add(v); inR(); return; }
        const p = e.target.closest('[data-pre2]'); if (p) { e.preventDefault(); const [a, b] = p.dataset.pre2.split('|'); IN.A = new Set([...a].map(Number)); IN.Bs = new Set([...b].map(Number)); inR(); return; }
        const k = e.target.closest('#kid-c [data-k]'); if (k) { IN.kid = k.dataset.k; inR(); return; }
        const dr = e.target.closest('[data-door]'); if (dr && IN.m.stage === 0) { monPlay(+dr.dataset.door); inR(); return; }
        const mv = e.target.closest('[data-mv]'); if (mv) { const v = mv.dataset.mv; if (v === 'again') { IN.m.stage = 0; IN.m.pick = null; } else monFinish(v === 'sw'); inR(); return; }
        if (e.target.closest('#mon-sim')) { monSim(); inR(); } });
      sec.addEventListener('change', e => { const t = e.target; if (t.id === 'un-n' || t.id === 'un-b') { IN[t.id === 'un-n' ? 'N' : 'B'] = Math.max(1, Math.min(8, parseInt(t.value, 10) || 1)); inR(); } });
      inR(); }
    RENDERS.push(enR, tcR, inR);

    /* ===================== Manual de conceptos (modal): definición → teorema → fórmula → uso → ejemplo ===================== */
    const MN = { k: 'espacio', q: '' };
    const Pq = (n, d) => ptxt(F(n, d));
    function manDefs() {
      const S = tcStats(), T = S.T, tn = k => tcN(tcCells(k)), tI = (a, b) => tcN(setI(tcCells(a), tcCells(b))), tU = (a, b) => tcN(setU(tcCells(a), tcCells(b)));
      const tcx = T > 0;
      return [
        { k: 'espacio', t: 'Experimento y espacio muestral Ω', c: '#2f9e44',
          def: R`Un <b>experimento aleatorio</b> es aquel cuyo resultado no puede predecirse con certeza, aunque se conocen todos los resultados posibles y puede repetirse en condiciones similares. El <b>espacio muestral</b> $\Omega$ es el conjunto de <b>todos</b> los resultados posibles; cada resultado $\omega$ es un <b>punto muestral</b>.`,
          thm: [R`Los resultados de $\Omega$ son <b>mutuamente excluyentes</b> (solo ocurre uno) y <b>exhaustivos</b> (siempre ocurre alguno).`, R`<b>Principio multiplicativo:</b> si un experimento tiene $k$ etapas con $n_1, n_2, \dots, n_k$ resultados cada una, $|\Omega| = n_1 \cdot n_2 \cdots n_k$.`, R`Si $\Omega$ es finito con $n$ resultados, hay $2^{n}$ eventos posibles (todos sus subconjuntos).`],
          f: [R`\Omega = (\omega_1, \omega_2, \dots, \omega_n)`, R`p = (p_1, p_2, \dots, p_n) \qquad \sum_{i=1}^{n} p_i = 1`, R`N_{\text{eventos}} = 2^{n}`],
          dn: [[R`\omega_i`, 'resultado número i'], ['p_i', 'probabilidad del resultado i'], ['n', 'cantidad de resultados']],
          use: 'Lista primero los resultados posibles, comprueba que no se traslapan y que no falta ninguno; después decide si son igual de probables (enfoque clásico) o si necesitan pesos.',
          ex: () => R`Dos monedas: $\Omega=\{SS, SA, AS, AA\}$, $|\Omega|=2\cdot 2=4$ y existen $2^{4}=16$ eventos posibles. Las probabilidades suman $${Pq(1, 4)}+${Pq(1, 4)}+${Pq(1, 4)}+${Pq(1, 4)}=1$.` },
        { k: 'evento', t: 'Eventos y operaciones entre eventos', c: '#1c7ed6',
          def: R`Un <b>evento</b> es un subconjunto $A \subseteq \Omega$; <b>ocurre</b> cuando el resultado del experimento pertenece a $A$. Es <b>simple</b> si tiene un solo resultado y <b>compuesto</b> si tiene varios; $\emptyset$ es el evento <b>imposible</b> y $\Omega$ el <b>seguro</b>. Operaciones: unión $A \cup B$ («A o B»), intersección $A \cap B$ («A y B»), complemento $A^{c}$ («no A»).`,
          thm: [R`<b>Leyes de De Morgan:</b> $(A \cup B)^{c} = A^{c} \cap B^{c}$ y $(A \cap B)^{c} = A^{c} \cup B^{c}$.`, R`<b>Distributividad:</b> $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$.`, R`$A$ y $B$ son <b>disjuntos</b> (mutuamente excluyentes) si $A \cap B = \emptyset$.`],
          f: [R`(A \cup B)^{c} = A^{c} \cap B^{c}`, R`(A \cap B)^{c} = A^{c} \cup B^{c}`, R`A \cap (B \cup C) = (A \cap B) \cup (A \cap C)`],
          dn: [[R`A^{c}`, 'complemento de A: lo que no es A'], [R`\cup`, 'unión: ocurre al menos uno'], [R`\cap`, 'intersección: ocurren ambos']],
          use: 'Traduce las palabras a operaciones: «o» → unión, «y» → intersección, «no» → complemento, «al menos uno» → unión, «ninguno» → complemento de la unión.',
          ex: () => R`Dado: $A$ = pares $=\{2,4,6\}$ y $B=\{4,5,6\}$. Entonces $A \cap B=\{4,6\}$, $A \cup B=\{2,4,5,6\}$ y $A^{c}=\{1,3,5\}$. «Ni A ni B» $=(A \cup B)^{c}=\{1,3\}=A^{c} \cap B^{c}$.` },
        { k: 'enfoques', t: 'Enfoques de la probabilidad', c: '#e8590c',
          def: R`La <b>probabilidad</b> mide qué tan posible es un evento (un número entre 0 y 1). Se interpreta de cuatro formas: <b>clásica</b> (Laplace: casos favorables entre posibles, con resultados equiprobables), <b>frecuencial</b> (von Mises: límite de la frecuencia relativa al repetir el experimento), <b>subjetiva</b> (grado de creencia de una persona con cierta información) y <b>axiomática</b> (Kolmogorov: cualquier función que cumpla tres axiomas).`,
          thm: [R`Las tres interpretaciones <b>cumplen los axiomas de Kolmogorov</b>; por eso todas las reglas (complemento, suma, producto, Bayes) valen en cualquiera de ellas.`, R`El enfoque <b>clásico</b> exige resultados equiprobables; el <b>frecuencial</b> exige repetir el experimento en las mismas condiciones; el <b>subjetivo</b> se usa cuando ninguna de las dos se puede aplicar.`],
          f: [R`P(A) = \frac{n(A)}{n(\Omega)}`, R`P(A) \approx \hat{p}_n = \frac{x}{n}`, R`P(H \mid E) = \frac{P(H)\,P(E \mid H)}{P(E)}`],
          dn: [['n(A)', 'casos favorables'], [R`n(\Omega)`, 'casos posibles'], ['x', 'veces que ocurre A en n repeticiones'], ['H', 'hipótesis cuya creencia se actualiza']],
          use: '¿Hay simetría? → clásico. ¿Se puede repetir? → frecuencial (simula). ¿Es un evento único? → subjetivo.',
          ex: () => R`Moneda: por simetría, $P(\text{Sol})=${Pq(1, 2)}$ (clásico). Si en 100 lanzamientos salen 52 soles, $\hat{p}=0.52$ (frecuencial). «¿Lloverá mañana?» no se puede repetir: se da un valor subjetivo, p. ej. 0.30, y se actualiza al ver el pronóstico.` },
        { k: 'clasica', t: 'Probabilidad clásica (Laplace)', c: '#2f9e44',
          def: R`Si $\Omega$ es finito y sus $n(\Omega)$ resultados son <b>igualmente probables</b>, la probabilidad de un evento $A$ es el cociente entre los <b>casos favorables</b> $n(A)$ y los <b>casos posibles</b> $n(\Omega)$.`,
          thm: [R`<b>Regla de Laplace:</b> $P(A)=\frac{n(A)}{n(\Omega)}$, válida <u>solo</u> si los resultados son equiprobables.`, R`Si hay <b>pesos</b> $w_i$ (resultados no equiprobables): $P(\omega_i)=\frac{w_i}{\sum w}$.`, R`Se cumple $0 \le P(A) \le 1$, porque $0 \le n(A) \le n(\Omega)$.`],
          f: [R`P(A) = \frac{n(A)}{n(\Omega)}`, R`P(\omega_i) = \frac{w_i}{\sum w}`], dn: [['n(A)', 'casos favorables a A'], [R`n(\Omega)`, 'casos posibles'], ['w_i', 'peso del resultado i']],
          use: 'Verifica que los casos sean igual de probables (cuenta bolas, no colores; distingue las monedas). Cuenta favorables y posibles, y divide.',
          ex: () => R`Tres urnas (negras/blancas): 3/4, 1/2, 4/5 → P(negra) $=${Pq(3, 7)}\approx 0.4286$, $${Pq(1, 3)}\approx 0.3333$ y $${Pq(4, 9)}\approx 0.4444$. La mejor es la urna 3 aunque la urna 1 tenga más bolas negras en total.` },
        { k: 'lgn', t: 'Frecuencia relativa y ley de los grandes números', c: '#e8590c',
          def: R`La <b>frecuencia relativa</b> de un evento $A$ en $n$ repeticiones es $\hat{p}_n = x/n$, donde $x$ es el número de veces que ocurrió. La <b>ley de los grandes números</b> afirma que, al repetir el experimento muchas veces, $\hat{p}_n$ se <b>estabiliza</b> alrededor de la probabilidad $p$.`,
          thm: [R`<b>Ley (débil) de los grandes números, Bernoulli:</b> para todo $\varepsilon>0$, $P\left(\,|\hat{p}_n - p| \ge \varepsilon\,\right) \to 0$ cuando $n \to \infty$.`, R`<b>Cota de Chebyshev:</b> $P\left(|\hat{p}_n - p| \ge \varepsilon\right) \le \frac{p(1-p)}{n\,\varepsilon^{2}} \le \frac{1}{4n\varepsilon^{2}}$.`, R`<b>Falacia del apostador:</b> la <i>proporción</i> converge, pero las desviaciones absolutas $x-np$ no se «compensan»; los lanzamientos pasados no cambian los futuros (son independientes).`],
          f: [R`\hat{p}_n = \frac{x}{n} \;\to\; p`, R`P\left(|\hat{p}_n - p| \ge \varepsilon\right) \le \frac{p(1-p)}{n\,\varepsilon^{2}}`], dn: [[R`\hat{p}_n`, 'frecuencia relativa con n repeticiones'], ['p', 'probabilidad verdadera'], [R`\varepsilon`, 'error tolerado']],
          use: 'Para aproximar una probabilidad por simulación usa muchas repeticiones (≥ 500); con pocas, la frecuencia varía demasiado. Repite la simulación varias veces para ver la variación.',
          ex: () => { const b1 = 0.25 / (500 * 0.0025), b2 = 0.25 / (5000 * 0.0025); return R`Moneda, $\varepsilon=0.05$: con $n=500$ la cota es $\frac{0.25}{500\cdot 0.0025}=${b1.toFixed(2)}$ (a lo más 20 % de las corridas se alejan más de 0.05); con $n=5000$ baja a $${b2.toFixed(DEC)}$.`; } },
        { k: 'axiomas', t: 'Axiomas de Kolmogorov y propiedades', c: '#7048e8',
          def: R`Una <b>probabilidad</b> es una función $P$ que asigna a cada evento $A \subseteq \Omega$ un número real y cumple los tres <b>axiomas de Kolmogorov</b> (1933).`,
          thm: [R`<b>Axioma 1 (no negatividad):</b> $P(A) \ge 0$.`, R`<b>Axioma 2 (normalización):</b> $P(\Omega)=1$.`, R`<b>Axioma 3 (aditividad):</b> si $A_1, A_2, \dots$ son disjuntos, $P(A_1 \cup A_2 \cup \cdots)=P(A_1)+P(A_2)+\cdots$.`, R`<b>Consecuencias:</b> $P(\emptyset)=0$; $0 \le P(A) \le 1$; si $A \subseteq B$ entonces $P(A) \le P(B)$ (monotonía).`],
          f: [R`P(A) \ge 0 \qquad P(\Omega) = 1`, R`A_i \cap A_j = \emptyset \;\Rightarrow\; P\left(\bigcup A_i\right) = \sum P(A_i)`], dn: [[R`A_i`, 'eventos disjuntos de dos en dos']],
          use: 'Sirve para validar una asignación: ninguna probabilidad negativa, el total debe ser 1 y la de una unión disjunta es la suma.',
          ex: () => R`Dado: $P(\{2\})+P(\{4\})+P(\{6\})=${Pq(1, 6)}+${Pq(1, 6)}+${Pq(1, 6)}=${Pq(1, 2)}=P(\text{par})$, y todas las probabilidades suman $6\cdot ${Pq(1, 6)}=1$.` },
        { k: 'complemento', t: 'Regla del complemento', c: '#868e96',
          def: R`El <b>complemento</b> de $A$, $A^{c}$, contiene todos los resultados de $\Omega$ que <b>no</b> están en $A$.`,
          thm: [R`<b>Regla del complemento:</b> $P(A^{c})=1-P(A)$. <i>Demostración:</i> $A$ y $A^{c}$ son disjuntos y $A \cup A^{c}=\Omega$, así que $P(A)+P(A^{c})=P(\Omega)=1$.`, R`<b>Al menos uno:</b> $P(\text{al menos uno})=1-P(\text{ninguno})$; para eventos independientes, $1-\prod (1-P(E_i))$.`],
          f: [R`P(A^{c}) = 1 - P(A)`, R`P(E_1 \cup \dots \cup E_n) = 1 - \prod_{i=1}^{n} \left(1 - P(E_i)\right)`], dn: [[R`A^{c}`, 'no ocurre A']],
          use: 'Cuando «al menos…» es difícil de contar, calcula lo contrario («ninguno») y réstalo de 1.',
          ex: () => R`3 monedas, al menos un sol: $1-(${Pq(1, 2)})^{3}=${Pq(7, 8)}$. En el equipo de 6: $P(A^{c})=1-${Pq(1, 20)}=${Pq(19, 20)}$.` },
        { k: 'union', t: 'Unión de eventos (inclusión–exclusión)', c: '#e8590c',
          def: R`La <b>unión</b> $A \cup B$ ocurre cuando ocurre $A$, $B$ o ambos.`,
          thm: [R`<b>Regla de la suma (caso general):</b> $P(A \cup B)=P(A)+P(B)-P(A \cap B)$. <i>Idea:</i> $P(A)+P(B)$ cuenta dos veces la intersección; se resta una vez.`, R`<b>Tres eventos:</b> se suman los individuales, se restan las intersecciones por pares y se suma la triple.`],
          f: [R`P(A \cup B) = P(A) + P(B) - P(A \cap B)`, R`P(A \cup B \cup C) = \sum P(\cdot) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C)`], dn: [[R`P(A \cap B)`, 'probabilidad de que ocurran ambos']],
          use: 'Calcula P(A), P(B) y P(A∩B) (tabla, árbol o Venn) y aplica la fórmula; verifica contando directamente las celdas de la unión.',
          ex: () => tcx ? R`En la tabla de tabaquismo: $P(H \cup D)=\frac{${tn('H')}}{${T}}+\frac{${tn('D')}}{${T}}-\frac{${tI('H', 'D')}}{${T}}=\frac{${tU('H', 'D')}}{${T}}=${Pq(tU('H', 'D'), T)}$.` : 'Escribe datos en la tabla de contingencia.' },
        { k: 'excluyentes', t: 'Eventos mutuamente excluyentes y regla de la suma', c: '#e03131',
          def: R`$A$ y $B$ son <b>mutuamente excluyentes</b> (disjuntos) si <b>no pueden ocurrir a la vez</b>: $A \cap B=\emptyset$, es decir, $P(A \cap B)=0$.`,
          thm: [R`<b>Regla de la suma:</b> si $A \cap B=\emptyset$, entonces $P(A \cup B)=P(A)+P(B)$ (es el caso particular del axioma 3).`, R`<b>Generalización:</b> para $A_1,\dots,A_k$ disjuntos de dos en dos, $P(\bigcup A_i)=\sum P(A_i)$.`, R`Una <b>partición</b> de $\Omega$ es una familia de eventos excluyentes y exhaustivos: sus probabilidades suman 1.`],
          f: [R`A \cap B = \emptyset \;\Rightarrow\; P(A \cup B) = P(A) + P(B)`, R`\sum_{i=1}^{k} P(A_i) = 1 \quad \text{(partición)}`], dn: [[R`\emptyset`, 'conjunto vacío (evento imposible)']],
          use: 'Pregunta: ¿pueden pasar juntos? Si no, suma directamente; si sí, resta la intersección.',
          ex: () => R`Equipo de 6: $A$ (tres mujeres exponen) y $D$ (tres hombres exponen) no pueden ocurrir juntos: $P(A \cap D)=0$ y $P(A \cup D)=${Pq(1, 20)}+${Pq(1, 20)}=${Pq(2, 20)}$.` },
        { k: 'contingencia', t: 'Tablas de contingencia', c: '#1c7ed6',
          def: R`Una <b>tabla de contingencia</b> (de doble entrada) cuenta cuántos elementos presentan cada combinación de dos características. Las celdas internas son las frecuencias <b>conjuntas</b>; las sumas de filas y columnas (márgenes) son las frecuencias <b>marginales</b>; el total es $n(\Omega)$.`,
          thm: [R`<b>Probabilidad conjunta:</b> $P(A \cap B)=\frac{n(A \cap B)}{n(\Omega)}$ (una celda).`, R`<b>Probabilidad marginal:</b> $P(A)=\sum_j P(A \cap B_j)$ (suma de una fila o columna), si los $B_j$ forman una partición.`, R`<b>Probabilidad condicional:</b> $P(A \mid B)=\frac{n(A \cap B)}{n(B)}$: se divide entre el total del <i>margen</i> de la condición.`],
          f: [R`P(A \cap B) = \frac{n(A \cap B)}{n(\Omega)}`, R`P(A) = \sum_{j} P(A \cap B_j)`, R`P(A \mid B) = \frac{n(A \cap B)}{n(B)}`], dn: [[R`n(A \cap B)`, 'número de elementos de la celda'], [R`n(B)`, 'total de la fila o columna de B']],
          use: 'Identifica qué celdas forman cada evento; para «y» toma la celda común, para «o» todas las celdas sin repetir, para «dado que» cambia el denominador al total de la condición.',
          ex: () => tcx ? R`300 estudiantes: $P(H)=\frac{${tn('H')}}{${T}}=${Pq(tn('H'), T)}$, $P(F)=${Pq(tn('F'), T)}$, $P(H \cap F)=${Pq(tI('H', 'F'), T)}$ y $P(F \mid H)=\frac{${tI('H', 'F')}}{${tn('H')}}=${Pq(tI('H', 'F'), tn('H'))}$.`.replace(/300 estudiantes/, T + ' estudiantes') : 'Escribe datos en la tabla.' },
        { k: 'condicional', t: 'Probabilidad condicional', c: '#c2255c',
          def: R`La <b>probabilidad condicional</b> de $A$ dado $B$ es la probabilidad de $A$ sabiendo que $B$ <b>ya ocurrió</b>. El espacio muestral <b>se reduce</b> a $B$.`,
          thm: [R`<b>Definición:</b> $P(A \mid B)=\frac{P(A \cap B)}{P(B)}$, con $P(B)>0$.`, R`$P(\cdot \mid B)$ es una probabilidad: cumple los tres axiomas dentro del nuevo espacio $B$ (por eso también $P(A^{c} \mid B)=1-P(A \mid B)$).`, R`<b>Regla del producto:</b> despejando, $P(A \cap B)=P(B)\,P(A \mid B)$.`],
          f: [R`P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \quad P(B)>0`], dn: [[R`P(A \mid B)`, 'probabilidad de A dado B'], [R`P(B)`, 'no puede ser 0']],
          use: 'Pregúntate: «¿entre cuáles casos me muevo ahora?». Cuenta solo dentro de B, o divide la intersección entre P(B).',
          ex: () => tcx && tn('M') > 0 ? R`Entre las mujeres, ¿cuál es la probabilidad de que fume? $P(F \mid M)=\frac{${tI('F', 'M')}}{${tn('M')}}=${Pq(tI('F', 'M'), tn('M'))}$, distinta de $P(F)=${Pq(tn('F'), T)}$. Dos hijos: $P(\text{ambas niñas} \mid \text{al menos una niña})=${Pq(1, 3)}$.` : R`Dos hijos: $P(\text{ambas niñas} \mid \text{al menos una niña})=${Pq(1, 3)}$.` },
        { k: 'producto', t: 'Regla del producto (multiplicación)', c: '#7048e8',
          def: R`La <b>regla del producto</b> da la probabilidad de que ocurran varios eventos a la vez (intersección) a partir de condicionales: se multiplica la probabilidad del primero por la del segundo <b>dado</b> el primero, etc. En un diagrama de árbol equivale a multiplicar las ramas.`,
          thm: [R`<b>Dos eventos:</b> $P(A \cap B)=P(A)\,P(B \mid A)$ (siempre válida).`, R`<b>Regla de la cadena:</b> $P(A \cap B \cap C)=P(A)\,P(B \mid A)\,P(C \mid A \cap B)$.`, R`Si son independientes, cada condicional se reduce a la probabilidad simple y queda $\prod P(E_i)$.`],
          f: [R`P(A \cap B) = P(A)\,P(B \mid A)`, R`P(A \cap B \cap C) = P(A)\,P(B \mid A)\,P(C \mid A \cap B)`], dn: [[R`P(B \mid A)`, 'probabilidad de B una vez ocurrido A']],
          use: 'Ordena los eventos en el tiempo, multiplica a lo largo de la rama y recuerda actualizar la composición (sin reemplazo).',
          ex: () => R`Urna con 2 negras y 3 blancas, sin reemplazo: $P(N \text{ y luego } B)=\frac{2}{5}\cdot\frac{3}{4}=${Pq(3, 10)}$. Con reemplazo sería $\frac{2}{5}\cdot\frac{3}{5}=${Pq(6, 25)}$.` },
        { k: 'independencia', t: 'Independencia de eventos', c: '#1098ad',
          def: R`Dos eventos son <b>independientes</b> cuando la ocurrencia de uno <b>no modifica</b> la probabilidad del otro.`,
          thm: [R`<b>Caracterización:</b> $A$ y $B$ son independientes $\iff P(A \cap B)=P(A)\,P(B) \iff P(B \mid A)=P(B)$ (con $P(A)>0$) $\iff P(A \mid B)=P(A)$.`.replace('\\iff', '\\Leftrightarrow').replace('\\iff', '\\Leftrightarrow').replace('\\iff', '\\Leftrightarrow'), R`<b>Complementos:</b> si $A$ y $B$ son independientes, también lo son $A$ y $B^{c}$, $A^{c}$ y $B$, y $A^{c}$ y $B^{c}$.`, R`<b>Excluyentes ≠ independientes:</b> si $P(A)>0$, $P(B)>0$ y $A \cap B=\emptyset$, entonces $P(A \cap B)=0 \ne P(A)P(B)$: son <u>dependientes</u>.`, R`<b>Reemplazo:</b> con reemplazo (o urnas distintas) las extracciones son independientes; sin reemplazo son dependientes.`, R`<b>Independencia mutua</b> de $n$ eventos: la regla del producto debe valer para <i>toda</i> subcolección.`],
          f: [R`P(A \cap B) = P(A)\,P(B)`, R`P(B \mid A) = P(B)`], dn: [[R`P(A)`, 'probabilidad de A'], [R`P(B \mid A)`, 'probabilidad de B dado A']],
          use: 'Comprueba con números: ¿P(A∩B) = P(A)·P(B)? ¿P(B|A) = P(B)? Si no se cumple, los eventos son dependientes.',
          ex: () => R`Urna 2N/3B: sin reemplazo $P(B \mid A)=${Pq(3, 4)} \ne P(B)=${Pq(3, 5)}$ → dependientes. Con dos urnas: $P(B \mid A)=${Pq(3, 5)}=P(B)$ → independientes. Dado: «par» y «≤ 2» son independientes ($\frac{1}{6}=\frac{1}{2}\cdot\frac{1}{3}$).` },
        { k: 'total', t: 'Partición y probabilidad total', c: '#f08c00',
          def: R`Una <b>partición</b> de $\Omega$ es un conjunto de eventos $H_1, \dots, H_m$ <b>disjuntos</b>, <b>exhaustivos</b> ($\bigcup H_i=\Omega$) y con $P(H_i)>0$. Cada $H_i$ es una «causa» o «hipótesis».`,
          thm: [R`<b>Teorema de la probabilidad total:</b> $P(E)=\sum_{i=1}^{m} P(H_i)\,P(E \mid H_i)$.`, R`<i>Demostración:</i> $E=\bigcup (E \cap H_i)$ (disjuntos) y $P(E \cap H_i)=P(H_i)P(E \mid H_i)$.`],
          f: [R`P(E) = \sum_{i=1}^{m} P(H_i)\,P(E \mid H_i)`], dn: [[R`H_i`, 'hipótesis (partición de Ω)'], [R`P(E \mid H_i)`, 'probabilidad de E si H_i es cierta']],
          use: 'Dibuja el árbol: una rama por hipótesis, multiplica a lo largo de cada rama que termina en E y suma esas ramas.',
          ex: () => R`Máquinas A, B, C producen 50 %, 30 % y 20 % con 2 %, 3 % y 5 % defectuosas: $P(D)=0.5\cdot 0.02+0.3\cdot 0.03+0.2\cdot 0.05=0.010+0.009+0.010=0.029$.` },
        { k: 'bayes', t: 'Teorema de Bayes', c: '#e8590c',
          def: R`El <b>teorema de Bayes</b> invierte una condicional: pasa de $P(E \mid H)$ (<b>verosimilitud</b>) a $P(H \mid E)$ (<b>probabilidad posterior</b>), usando la creencia inicial $P(H)$ (<b>a priori</b>).`,
          thm: [R`<b>Bayes:</b> $P(H_i \mid E)=\frac{P(H_i)\,P(E \mid H_i)}{P(E)}$. <i>Demostración:</i> $P(H_i \cap E)=P(H_i)P(E \mid H_i)=P(E)P(H_i \mid E)$; se despeja y se usa la probabilidad total en $P(E)$.`, R`<b>Forma en razones (odds):</b> posterior = a priori × razón de verosimilitudes.`],
          f: [R`P(H_i \mid E) = \frac{P(H_i)\,P(E \mid H_i)}{\sum_{j} P(H_j)\,P(E \mid H_j)}`, R`\frac{P(H \mid E)}{P(H^{c} \mid E)} = \frac{P(H)}{P(H^{c})} \cdot \frac{P(E \mid H)}{P(E \mid H^{c})}`], dn: [[R`P(H_i)`, 'a priori'], [R`P(E \mid H_i)`, 'verosimilitud'], [R`P(H_i \mid E)`, 'posterior']],
          use: 'Pasos: (1) a priori de cada hipótesis, (2) verosimilitud de la evidencia, (3) multiplica, (4) divide entre la suma (probabilidad total).',
          ex: () => { const pr = .01, a = .9, b = .05, pe = pr * a + (1 - pr) * b; return R`Prueba médica: prevalencia 1 %, sensibilidad 90 %, falsos positivos 5 %. $P(+)=0.01\cdot 0.90+0.99\cdot 0.05=${pe.toFixed(DEC)}$ y $P(\text{enfermo} \mid +)=\frac{0.009}{${pe.toFixed(DEC)}}=${(pr * a / pe).toFixed(DEC)}$: solo ≈ ${(100 * pr * a / pe).toFixed(1)} % aunque la prueba parezca buena.`; } },
        { k: 'subjetiva', t: 'Probabilidad subjetiva', c: '#7048e8',
          def: R`La <b>probabilidad subjetiva</b> (o bayesiana) es el <b>grado de creencia</b> racional de una persona en que un evento ocurra, dada su información. Se usa en eventos únicos o no repetibles.`,
          thm: [R`<b>Coherencia (de Finetti):</b> si las probabilidades asignadas violan los axiomas, existe un conjunto de apuestas que garantiza pérdida (libro holandés).`, R`<b>Actualización:</b> la creencia se modifica con Bayes al llegar evidencia; con suficiente evidencia común, creencias iniciales distintas tienden a coincidir.`],
          f: [R`P(H \mid E) = \frac{P(H)\,P(E \mid H)}{P(H)\,P(E \mid H) + P(H^{c})\,P(E \mid H^{c})}`], dn: [[R`P(H)`, 'creencia inicial'], [R`P(H \mid E)`, 'creencia después de la evidencia']],
          use: 'Asigna un valor inicial honesto, estima cuán probable es la evidencia con y sin H y actualiza.',
          ex: () => { const pr = .3, a = .8, b = .3, pe = pr * a + (1 - pr) * b; return R`Creencia inicial 30 %; la evidencia es 80 % probable si H es cierta y 30 % si es falsa: $P(H \mid E)=\frac{0.30\cdot 0.80}{0.30\cdot 0.80+0.70\cdot 0.30}=${(pr * a / pe).toFixed(DEC)}$ → sube a ≈ ${(100 * pr * a / pe).toFixed(1)} %.`; } },
        { k: 'conteo', t: 'Técnicas de conteo', c: '#1c7ed6',
          def: R`Las <b>técnicas de conteo</b> calculan $n(A)$ y $n(\Omega)$ sin listar todos los casos. Dependen de si <b>importa el orden</b> y de si hay <b>reemplazo</b>.`,
          thm: [R`<b>Principio multiplicativo:</b> $n_1 \cdot n_2 \cdots n_k$. Con reemplazo y $k$ etapas iguales: $n^{k}$.`, R`<b>Permutaciones</b> (orden importa, sin reemplazo): $P(n,k)=\frac{n!}{(n-k)!}$.`, R`<b>Combinaciones</b> (orden no importa): $C(n,k)=\binom{n}{k}=\frac{n!}{k!\,(n-k)!}$ y $\binom{n}{k}=\binom{n}{n-k}$.`],
          f: [R`|\Omega| = n^{k}`, R`P(n,k) = \frac{n!}{(n-k)!}`, R`\binom{n}{k} = \frac{n!}{k!\,(n-k)!}`], dn: [['n!', 'factorial: n·(n−1)·…·1'], ['n', 'elementos disponibles'], ['k', 'elementos que se toman']],
          use: 'Pregunta: ¿importa el orden? ¿se repiten elementos? Elige la fórmula y simplifica antes de calcular.',
          ex: () => R`Equipo de 6 (3 exponen): $|\Omega|=\binom{6}{3}=\frac{720}{6\cdot 6}=20$ y $P(\text{tres mujeres})=\frac{1}{20}=${Pq(1, 20)}$. Baraja: $\binom{52}{5}=${fmtN(comb(52, 5))}$.` },
        { k: 'montyhall', t: 'Juego de las tres puertas (Monty Hall)', c: '#7c4a1e',
          def: R`Un regalo está tras una de tres puertas. Eliges una; el conductor, que <b>sabe</b> dónde está, abre otra con cabra y te deja <b>mantener</b> o <b>cambiar</b>. Es un problema de probabilidad condicional donde la información del conductor no es aleatoria.`,
          thm: [R`<b>Resultado:</b> mantener gana con $\frac{1}{3}$; cambiar gana con $\frac{2}{3}$.`, R`<i>Razón (probabilidad total):</i> tu elección inicial acierta con $\frac{1}{3}$ (entonces cambiar pierde) y falla con $\frac{2}{3}$ (entonces el conductor deja solo la puerta ganadora y cambiar gana).`],
          f: [R`P(\text{ganar} \mid \text{mantener}) = \frac{1}{3}`, R`P(\text{ganar} \mid \text{cambiar}) = 1 - \frac{1}{3} = \frac{2}{3}`], dn: [['mantener', 'quedarte con tu puerta'], ['cambiar', 'pasar a la otra puerta cerrada']],
          use: 'Enumera los 3 casos igualmente probables (dónde está el regalo) y revisa qué pasa con cada estrategia; después simula.',
          ex: () => R`Si eliges la puerta 1: regalo en 1 → cambiar pierde; regalo en 2 → el conductor abre 3 y cambiar gana; regalo en 3 → abre 2 y cambiar gana. Cambiar gana en 2 de 3 casos: ${Pq(2, 3)}.` },
        { k: 'variable', t: 'Variable aleatoria, esperanza y binomial', c: '#2f9e44',
          def: R`Una <b>variable aleatoria</b> $X$ asigna un número a cada resultado de $\Omega$. Su <b>esperanza</b> $E[X]$ es el promedio ponderado por probabilidades y la <b>varianza</b> mide la dispersión.`,
          thm: [R`<b>Linealidad:</b> $E[aX+b]=aE[X]+b$.`, R`<b>Varianza:</b> $Var(X)=E[X^{2}]-(E[X])^{2}$.`, R`<b>Binomial:</b> si hay $k$ intentos independientes con éxito $p$, $P(X=r)=\binom{k}{r}p^{r}(1-p)^{k-r}$, con $E[X]=kp$.`],
          f: [R`E[X] = \sum_{i} x_i\,p_i`, R`Var(X) = E[X^{2}] - \left(E[X]\right)^{2}`, R`P(X = r) = \binom{k}{r}\,p^{r}(1-p)^{k-r}`], dn: [[R`x_i`, 'valor posible'], [R`p_i`, 'su probabilidad'], ['k', 'intentos'], ['r', 'éxitos']],
          use: 'Construye la tabla de x y P(x), multiplica y suma; si hay intentos independientes con dos resultados usa la binomial.',
          ex: () => R`Dado: $E[X]=\frac{1+2+\cdots+6}{6}=\frac{7}{2}=3.5$ y $Var(X)=\frac{91}{6}-\left(\frac{7}{2}\right)^{2}=\frac{35}{12}\approx 2.92$. Tres monedas, 2 soles: $\binom{3}{2}(${Pq(1, 2)})^{3}=${Pq(3, 8)}$.` }
      ]; }
    const manEl = () => $('#man-body');
    function manR() { const m = $('#manualModal'); if (!m) return; const D = manDefs(), q = MN.q.trim().toLowerCase();
      const items = D.filter(c => !q || c.t.toLowerCase().includes(q)); $('#man-nav').innerHTML = `<button style="--c:#0f172a" class="${MN.k === 'todo' ? 'on' : ''}" data-mk="todo"><i class="bi bi-grid-fill me-1"></i>Formulario completo</button>` + items.map(c => `<button style="--c:${c.c}" class="${MN.k === c.k ? 'on' : ''}" data-mk="${c.k}">${c.t}</button>`).join('');
      const b = manEl();
      if (MN.k === 'todo') { b.innerHTML = `<div class="man-h" style="--c:#0f172a">Formulario completo</div><div class="small text-muted mb-2">Toca un tema para abrir su ficha con definición, teorema y ejemplo.</div><div class="row g-2">${D.map(c => `<div class="col-md-6"><div class="fm" style="--c:${c.c}"><div class="ft" role="button" data-mk="${c.k}">${c.t}</div><div class="ff">${c.f.map(fd).join('')}</div></div></div>`).join('')}</div>`; return; }
      const c = D.find(x => x.k === MN.k) || D[0];
      b.innerHTML = `<div style="--c:${c.c}"><div class="man-h">${c.t}</div>
        <div class="man-sec"><div class="man-lb"><i class="bi bi-bookmark-fill me-1"></i>Definición</div>${c.def}</div>
        <div class="man-sec"><div class="man-lb"><i class="bi bi-patch-check-fill me-1"></i>Teorema / regla / propiedad</div>${c.thm.map(t => `<div class="man-thm">${t}</div>`).join('')}</div>
        <div class="man-sec"><div class="man-lb"><i class="bi bi-calculator-fill me-1"></i>Fórmula</div>${c.f.map(fd).join('')}${leg(c.dn)}</div>
        <div class="man-sec"><div class="man-lb"><i class="bi bi-compass-fill me-1"></i>Cómo se usa</div>${c.use}</div>
        <div class="man-sec man-ex"><div class="man-lb"><i class="bi bi-lightbulb-fill me-1"></i>Ejemplo</div>${c.ex()}</div></div>`; math(b); }
    function openManual(k) { if (k) MN.k = k; const el = $('#manualModal'); manR(); if (window.bootstrap) bootstrap.Modal.getOrCreateInstance(el).show(); }
    function manSetup() {
      document.addEventListener('click', e => { const b = e.target.closest('[data-man]'); if (b) { e.preventDefault(); openManual(b.dataset.man || MN.k); return; } const k = e.target.closest('#manualModal [data-mk]'); if (k) { MN.k = k.dataset.mk; manR(); const mb = $('#manualModal .modal-body'); if (mb) mb.scrollTo({ top: 0, behavior: 'smooth' }); } });
      $('#man-q').addEventListener('input', e => { MN.q = e.target.value; manR(); });
      const MAP = { s1: 'espacio', s2: 'clasica', s3: 'producto', s4: 'conteo', s5: 'union', s6: 'independencia', s7: 'bayes' };
      Object.entries(MAP).forEach(([id, k]) => { const h = $('#' + id + ' .sec-h'); if (h && !h.querySelector('[data-man]')) h.insertAdjacentHTML('beforeend', `<button class="btn btn-sm btn-warning rounded-pill fw-bold ms-auto manb" data-man="${k}"><i class="bi bi-book-half me-1"></i>Manual</button>`); }); }
    RENDERS.push(() => { const m = $('#manualModal'); if (m && m.classList.contains('show')) manR(); });

    /* ===================== Navegación, interruptores y arranque ===================== */
    const GROUPS = [['b', 'Básico', '#2f9e44', 'bi-1-circle-fill'], ['e', 'Enfoques y tablas', '#0ca678', 'bi-table'], ['t', 'Árbol y fórmulas', '#1c7ed6', 'bi-diagram-3-fill'], ['v', 'Venn', '#7048e8', 'bi-circle-half'], ['a', 'Avanzado', '#e03131', 'bi-3-circle-fill'], ['m', 'Manual', '#f08c00', 'bi-mortarboard-fill'], ['f', 'Formulario', '#c2255c', 'bi-journal-richtext'], ['all', 'Todo', '#0f172a', 'bi-grid-fill']];
    const EST_G0 = window.estTema ? estTema(GROUPS) : null;   /* SITIO: grupo «Este tema» de la temática */
    let curGrp = 'b';
    function setGroup(g, scroll) { curGrp = g; store.set('prob-grp', g);
      $$('section.sec').forEach(s => { s.hidden = !(g === 'all' || s.dataset.g === g); }); $$('#sec-nav a').forEach(a => { a.hidden = !(g === 'all' || a.dataset.g === g); });
      $$('#grp-bar button').forEach(b => b.classList.toggle('active', b.dataset.g === g)); const act = GROUPS.find(x => x[0] === g); $('#grp-bar').style.setProperty('--g', act ? act[2] : '#0f172a');
      $$('section.sec:not([hidden]) .reveal').forEach(r => r.classList.add('in'));
      if (scroll) window.scrollTo({ top: Math.max(0, $('#content').offsetTop - 70), behavior: 'smooth' }); spy(); }
    function spy() { const links = $$('#sec-nav a:not([hidden])'), y = window.scrollY + 190; let k = -1; links.forEach((a, i) => { const s = $(a.getAttribute('href')); if (s && !s.hidden && s.offsetTop <= y) k = i; }); $$('#sec-nav a').forEach(a => a.classList.remove('active')); if (links[Math.max(k, 0)]) links[Math.max(k, 0)].classList.add('active'); $('#to-top').classList.toggle('on', window.scrollY > 700); }
    function navInit() {
      $('#grp-bar').innerHTML = GROUPS.map(g => `<button data-g="${g[0]}" style="--g:${g[2]}"><i class="bi ${g[3]}"></i>${g[1]}</button>`).join('');
      $('#grp-bar').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setGroup(b.dataset.g, true); });
      const secs = $$('section.sec'); secs.forEach((s, i) => { const nx = secs[i + 1], title = nx ? nx.querySelector('h2').textContent : null;
        /* SITIO: ninguna sección lleva botón «Siguiente»; solo la última conserva «Volver al inicio». */
        const sinBoton = !!nx;
        const bar = document.createElement('div'); bar.className = 'nextbar'; bar.innerHTML = `<span class="small text-muted">Sección ${i + 1} de ${secs.length}</span>${sinBoton ? '' : nx ? `<button class="btn btn-dark rounded-pill px-3">Siguiente: ${title} <i class="bi bi-arrow-right ms-1"></i></button>` : `<button class="btn btn-outline-dark rounded-pill px-3"><i class="bi bi-arrow-up me-1"></i>Volver al inicio</button>`}`;
        if (!sinBoton) bar.querySelector('button').addEventListener('click', () => { if (!nx) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; } if (curGrp !== 'all' && nx.dataset.g !== curGrp) setGroup(nx.dataset.g, false); setTimeout(() => nx.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30); }); s.appendChild(bar); });
      let g = EST_G0 || store.get('prob-grp'); if (!GROUPS.some(x => x[0] === g)) g = 'b'; const h = location.hash && $(location.hash); if (h && h.matches && h.matches('section.sec')) g = h.dataset.g;
      setGroup(g, false); if (h && h.matches && h.matches('section.sec')) setTimeout(() => h.scrollIntoView(), 50);
      window.addEventListener('scroll', spy, { passive: true }); $('#to-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
      $$('[data-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); setGroup(a.dataset.go, false); setTimeout(() => $(a.getAttribute('href')).scrollIntoView({ behavior: 'smooth', block: 'start' }), 40); })); }

    function switchesInit() {
      const d = $('#dec-sw'), lb = $('#dec-lb'), a = $('#anim-sw');
      const applyDec = () => { MODE.dec = d.checked; lb.textContent = d.checked ? 'Decimales (2)' : 'Fracciones'; store.set('prob-dec', d.checked ? '1' : '0'); renderAll(); bySetupRefresh(); };
      d.checked = store.get('prob-dec') === '1'; MODE.dec = d.checked; lb.textContent = d.checked ? 'Decimales (2)' : 'Fracciones'; d.addEventListener('change', applyDec);
      const applyAn = () => { document.body.classList.toggle('no-anim', !a.checked); store.set('prob-anim', a.checked ? '1' : '0'); };
      a.checked = store.get('prob-anim') !== '0'; applyAn(); a.addEventListener('change', applyAn); }
    function bySetupRefresh() { /* los renders ya incluyen Bayes, Avanzado, Manual y Formulario */ }

    function menuInit() { const btn = $('#sp-btn'), menu = $('#sp-menu');
      menu.addEventListener('click', e => { const b = e.target.closest('[data-sp]'); if (!b) return; setSpace(b.dataset.sp); const dd = window.bootstrap && bootstrap.Dropdown.getInstance(btn); if (dd) dd.hide(); }); }
    function customInit() { const el = $('#s1-custom');
      const fix = () => { EVA = new Set([...EVA].filter(i => i < CUS.n)); if (!EVA.size) EVA = new Set([0]); VN.init(); TR.sel = null; SMP.draws = null; spMenuBuild(); };
      el.addEventListener('input', e => { const t = e.target;
        if (t.id === 'cu-n') { CUS.n = +t.value; fix(); customBuild(); renderAll(); return; }
        const i = +t.dataset.i; if (t.classList.contains('cu-l')) CUS.items[i].label = t.value.trim() || String.fromCharCode(65 + i); else if (t.classList.contains('cu-w')) CUS.items[i].w = Math.max(1, Math.min(99, parseInt(t.value, 10) || 1));
        SMP.draws = null; renderAll(); }); }
    function revealInit() { const els = $$('.reveal'); if (!('IntersectionObserver' in window)) { els.forEach(r => r.classList.add('in')); return; }
      const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .15 }); els.forEach(r => io.observe(r)); }

    /* Datos temporales del navegador: las tablas y datos de ejemplo se usan hasta que el usuario capture otros */
    AulaDatos.link('CUS', CUS, ['n', 'items']);
    AulaDatos.link('BY', BY, ['n', 'ev', 'rows']);
    AulaDatos.link('EN', EN, ['tab', 'exp', 'n', 'pri', 'pEH', 'pEN']);
    AulaDatos.link('TC', TC, ['tab', 'v', 'x', 'y', 'op', 'sel']);
    AulaDatos.link('TR', TR, ['k', 'probs']);
    AulaDatos.link('IN', IN, ['N', 'B']);
    (function boot() {
      s1cards(); s2setup(); trSetup(); f4Setup(); vnSetup(); advSetup(); bySetup(); mmSetup(); fmSetup(); enSetup(); tcSetup(); inSetup(); manSetup(); menuInit(); customInit(); switchesInit();
      if (U33) TR.k = 3; setSpace(U33 ? 'moneda' : 'dado'); navInit(); math(document.body); revealInit();
      $$('section.sec:not([hidden]) .reveal').forEach(r => r.classList.add('in'));
    })();

    AulaDatos.controls({ skip: '#by-evt,#cu-n,#un-n,#un-b,#sub-pri,#sub-en,#sub-eh,#dec-sw' });
