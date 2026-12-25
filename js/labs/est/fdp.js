/* Código de la página Aula «fdp» del autor (separado por tools/separar_aula_est.py).
   Ajustes para el sitio marcados con «SITIO». */
window.AulaDatos||(window.AulaDatos={link(){},controls(){},dirty(){}});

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

    const R = String.raw;
    const fd = t => `<div class="cx d">${fx(t)}</div>`, fi = t => `<span class="cx">${fx(t)}</span>`;
    const store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } } };
    const ACT = {}, INP = {}, RENDERS = [];
    const renderAll = () => RENDERS.forEach(f => { try { f(); } catch (e) { console.error(e); } });

    /* ===================== Fracciones exactas ===================== */
    const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; };
    const lcm = (a, b) => a / gcd(a, b) * b;
    const F = (n, d = 1) => { if (d === 0) return { n: 0, d: 1 }; const g = gcd(n, d) || 1; let N = n / g, D = d / g; if (D < 0) { N = -N; D = -D; } return { n: N, d: D }; };
    const fadd = (a, b) => F(a.n * b.d + b.n * a.d, a.d * b.d), fsub = (a, b) => F(a.n * b.d - b.n * a.d, a.d * b.d);
    const fmul = (a, b) => F(a.n * b.n, a.d * b.d), fdiv = (a, b) => F(a.n * b.d, a.d * b.n);
    const fval = f => f.n / f.d, fcmp = (a, b) => a.n * b.d - b.n * a.d, fpow = (f, k) => { let r = F(1); for (let i = 0; i < k; i++) r = fmul(r, f); return r; };
    const fneg = f => F(-f.n, f.d), fabs = f => F(Math.abs(f.n), f.d), fint = n => F(n, 1);
    const ftx = f => f.n < 0 ? '-' + ftx(fneg(f)) : f.d === 1 ? String(f.n) : `\\frac{${f.n}}{${f.d}}`;
    const fover = (f, D) => f.n * (D / f.d);                    /* numerador de f sobre el denominador D */
    const overTx = (f, D) => `\\frac{${fover(f, D)}}{${D}}`;
    const DEC = window.EST_DEC ?? 2;   /* Regla 10.2: decimales de los resultados; si saldría 0.00 se usan 2 cifras significativas */
    const dec = (v, d = DEC) => { v = Number(v); let s = String(+v.toFixed(d)); if (+s === 0 && v !== 0 && d >= 2) s = String(+v.toPrecision(2)); return s === '-0' ? '0' : s; };
    const decT = (f, d = DEC) => dec(fval(f), d);
    const sgnJoin = ts => ts.map((t, i) => i === 0 ? t : (t.startsWith('-') ? ' - ' + t.slice(1) : ' + ' + t)).join('');
    const colF = (t, c) => `\\textcolor{${c}}{${t}}`;
    const CX = '#1c7ed6', CP = '#e8590c', CF = '#2f9e44', CE = '#7048e8', CS = '#e03131', CG = '#0ca678';
    const casesHTML = (lhs, rows) => `<div class="pw"><span class="pw-l">${fi(lhs)}</span><span class="pw-b" style="font-size:${(1.2 + rows.length * 1.05).toFixed(1)}rem">{</span><table class="pw-t">${rows.map(r => `<tr><td>${fi(r[0])}</td><td>${fi(r[1])}</td></tr>`).join('')}</table></div>`;
    const pU = (f, D) => f.d === D ? fi(ftx(f)) : fi(overTx(f, D) + (f.d === 1 ? '' : '=' + ftx(f)));
    const sumF = a => a.reduce((s, f) => fadd(s, f), F(0));
    const xs_ = x => x < 0 ? '−' + Math.abs(x) : String(x);

    /* ===================== Experimentos (problemas) ===================== */
    const EXS = [
      { id: 'mon', ico: '🪙', tit: 'Tres monedas y el dinero', lv: 1, kind: 'tree', L: 3,
        opts: () => [{ s: 'A', n: 'Águila', p: F(1, 2), c: '#e8590c' }, { s: 'S', n: 'Sol', p: F(1, 2), c: '#1c7ed6' }],
        xf: s => [-16, 2, 4, 6][s.filter(c => c === 'A').length],
        exp: 'Lanzar <b>3 monedas justas</b> (águila A o sol S, cada una con probabilidad ½, lanzamientos independientes). Hay $2\\cdot 2\\cdot 2 = 8$ resultados posibles.',
        enun: `Se lanzan <span class="hl hl-e">3 monedas justas</span> (P(águila) = P(sol) = ½, lanzamientos independientes). Si aparece <b>1 águila</b>, la persona gana <span class="cx">$2</span>; si aparecen <b>2 águilas</b>, gana <span class="cx">$4</span>; si aparecen <b>3 águilas</b>, gana <span class="cx">$6</span>; y si <b>no aparece ninguna águila</b>, debe pagar <span class="cx">$16</span> (es decir, gana −16). Sea <span class="hl hl-v">X la variable aleatoria que asocia a cada resultado el monto que recibe la persona</span> (negativo = paga).<br><span class="hl hl-q"><b>a)</b> Construye la función de distribución de probabilidad (FDP). <b>b)</b> Grafica la FDP acumulada. <b>c)</b> Calcula la esperanza E(X). <b>d)</b> Calcula la desviación estándar σ.</span>`,
        va: 'X = monto (en pesos) que recibe la persona. Regla: 0 águilas → −16 · 1 águila → 2 · 2 águilas → 4 · 3 águilas → 6.',
        rule: 'águilas → X: 0 → −16 · 1 → 2 · 2 → 4 · 3 → 6',
        asks: ['Construir la FDP', 'Graficar la FDP acumulada', 'Calcular E(X)', 'Calcular σ'],
        interp: m => `En promedio la persona <b>gana ${decT(m.E, 2)} pesos</b> por juego (el juego le favorece), pero con σ ≈ ${dec(m.sd, 2)} pesos el resultado de una sola jugada puede ser muy distinto: el −16 es raro (⅛) pero pesa mucho.`,
        sym: null },
      { id: 'dad', ico: '🎲', tit: 'Dos dados: el mayor', lv: 2, kind: 'grid',
        xf: s => Math.max(s[0], s[1]),
        exp: 'Lanzar <b>dos dados justos</b> de 6 caras, independientes. Hay $6\\cdot 6 = 36$ pares $(a,b)$ igualmente probables.',
        enun: `Se lanzan <span class="hl hl-e">dos dados justos de 6 caras</span> (independientes). Sea <span class="hl hl-v">X la variable aleatoria que asocia a cada par el <b>mayor</b> de los dos números</span> (si salen iguales, ese número).<br><span class="hl hl-q"><b>a)</b> Construye la FDP de X (¿qué patrón siguen los valores?). <b>b)</b> Calcula E(X). <b>c)</b> Calcula la varianza y la desviación estándar.</span>`,
        va: 'X = máx(a, b), donde a es el resultado del 1.er dado y b el del 2.º.',
        rule: 'X = máx(a, b)',
        asks: ['Construir la FDP', 'Calcular E(X)', 'Calcular σ² y σ'],
        interp: m => `El mayor de dos dados se espera cerca de <b>${decT(m.E, 2)}</b> (más cerca de 6 que del 3.5 de un solo dado) y los valores altos son más probables: $P(X=x)=\\frac{2x-1}{36}$ (las «escuadras» crecen de 1 en 1 celdas impares).`,
        sym: (x, m) => `\\frac{2\\cdot ${x}-1}{36}=\\frac{${2 * x - 1}}{36}` },
      { id: 'rat', ico: '🐭', tit: 'Cuatro ratones y el veneno', lv: 3, kind: 'tree', L: 4, par: { p: F(1, 4) },
        opts: ex => [{ s: 'V', n: 'Vive', p: fsub(F(1), ex.par.p), c: '#2f9e44' }, { s: 'M', n: 'Muere', p: ex.par.p, c: '#e03131' }],
        xf: s => s.filter(c => c === 'M').length,
        exp: 'Aplicar el veneno a <b>4 ratones</b>; cada uno <b>muere (M)</b> con probabilidad p o <b>vive (V)</b> con probabilidad 1 − p, independientemente de los demás. Hay $2^4 = 16$ resultados.',
        enun: `A <span class="hl hl-e">4 ratones se les suministra una dosis de veneno</span>; al aplicarla, cada ratón puede morir (probabilidad <b>p</b>) o vivir (probabilidad <b>1 − p</b>), independientemente de los demás. Sea <span class="hl hl-v">X la variable aleatoria que asocia el <b>número de ratones muertos</b></span>.<br><span class="hl hl-q"><b>a)</b> Construye la FDP de X. <b>b)</b> Calcula E(X). <b>c)</b> Calcula la desviación estándar σ. (Aquí se usa un valor numérico de p para obtener fracciones; el patrón general es el de la binomial.)</span>`,
        va: 'X = número de ratones muertos (0, 1, 2, 3 o 4).',
        rule: 'X = número de M en el resultado',
        asks: ['Construir la FDP', 'Calcular E(X)', 'Calcular σ'],
        interp: m => `En promedio mueren <b>${decT(m.E, 2)}</b> de los 4 ratones, es decir, $E(X)=4p=4\\cdot ${ftx(m.ex.par.p)}=${ftx(m.E)}$. Es el modelo <b>binomial</b> $X\\sim B(4,p)$: $\\sigma^2=4p(1-p)$.`,
        sym: (x, m) => { const p = m.ex.par.p, q = fsub(F(1), p); return `\\binom{4}{${x}}\\left(${ftx(p)}\\right)^{${x}}\\left(${ftx(q)}\\right)^{${4 - x}}`; } },
      { id: 'ber', ico: '🐀', tit: 'Un ratón al azar (Bernoulli)', lv: 1, kind: 'tree', L: 1,
        opts: () => [{ s: 'M', n: 'Macho', p: F(2, 5), c: '#1c7ed6' }, { s: 'H', n: 'Hembra', p: F(3, 5), c: '#d6336c' }],
        xf: s => s[0] === 'H' ? 1 : 0,
        exp: 'Elegir <b>un ratón al azar</b> de un grupo con 40 % machos y 60 % hembras: $P(M)=\\frac{2}{5}$ y $P(H)=\\frac{3}{5}$.',
        enun: `En un grupo de ratones el 40 % son machos y el 60 % son hembras. <span class="hl hl-e">Se selecciona un ratón al azar</span>. Sea <span class="hl hl-v">X la variable aleatoria: X = 0 si el ratón es macho y X = 1 si es hembra</span>.<br><span class="hl hl-q"><b>a)</b> Construye la FDP (tabla y función definida por casos). <b>b)</b> Grafica la FDP y la acumulada. <b>c)</b> Calcula E(X) y σ.</span>`,
        va: 'X = 0 si es macho, X = 1 si es hembra. (Variable de Bernoulli: éxito = hembra.)',
        rule: 'macho → 0 · hembra → 1',
        asks: ['Construir la FDP', 'Graficar FDP y acumulada', 'Calcular E(X) y σ'],
        interp: m => `$E(X)=p=${ftx(m.E)}$: el promedio de una Bernoulli es la probabilidad de «éxito» (hembra). Su varianza es $pq=\\frac{3}{5}\\cdot\\frac{2}{5}=${ftx(m.V)}$.`,
        sym: (x, m) => x === 0 ? `0.40` : `0.60` },
      { id: 'jue', ico: '🎰', tit: 'Un dado y una apuesta justa', lv: 2, kind: 'tree', L: 1,
        opts: () => [{ s: '6', n: 'Sale 6', p: F(1, 6), c: '#e8590c' }, { s: 'o', t: '6′', n: 'No sale 6 (sale 1, 2, 3, 4 o 5)', p: F(5, 6), c: '#868e96' }],
        xf: s => s[0] === '6' ? 5 : -1,
        exp: 'Lanzar <b>un dado justo</b>: $P(6)=\\frac{1}{6}$ y $P(\\text{no }6)=\\frac{5}{6}$.',
        enun: `Se juega con <span class="hl hl-e">un dado justo</span>: si sale <b>6</b> el jugador gana <span class="cx">$5</span>; si sale cualquier otro número paga <span class="cx">$1</span>. Sea <span class="hl hl-v">X la variable aleatoria que asocia la ganancia del jugador en una jugada</span>.<br><span class="hl hl-q"><b>a)</b> Construye la FDP. <b>b)</b> Calcula E(X): ¿es un juego justo (E = 0), favorable o desfavorable? <b>c)</b> Calcula σ.</span>`,
        va: 'X = ganancia del jugador: 5 si sale 6, −1 en caso contrario.',
        rule: '6 → 5 · otro → −1',
        asks: ['Construir la FDP', 'Calcular E(X) y decidir si es justo', 'Calcular σ'],
        interp: m => fval(m.E) === 0 ? `$E(X)=0$: es un <b>juego justo</b>. A la larga el jugador ni gana ni pierde (aunque en una jugada sí: gana 5 o pierde 1).` : `$E(X)=${ftx(m.E)}$.`,
        sym: null }
      ,{ id: 'cer', ico: '0️⃣', tit: 'Tres lanzamientos: número de ceros', lv: 1, kind: 'tree', L: 3,
        opts: () => [{ s: '0', n: 'Cero', p: F(1, 2), c: '#e8590c' }, { s: '1', n: 'Uno', p: F(1, 2), c: '#1c7ed6' }],
        xf: s => s.filter(c => c === '0').length,
        exp: 'Lanzar <b>3 veces una moneda</b> con una cara marcada «0» y la otra «1» (cada cara con probabilidad ½, lanzamientos independientes). Hay $2\\cdot 2\\cdot 2 = 8$ resultados.',
        enun: `Un experimento consiste en <span class="hl hl-e">lanzar 3 veces una moneda justa</span> con una cara marcada «0» y la otra «1» (lanzamientos independientes). Se define <span class="hl hl-v">la V.A. X como el número de ceros que se obtienen</span>. (Aquí «cara» se entiende como el lado marcado con 0, por eso «a lo más dos caras» equivale a X ≤ 2.)<br><span class="hl hl-q"><b>a)</b> La distribución de probabilidad de X. <b>b)</b> La distribución acumulada: escribe su función y grafícala. <b>c)</b> La media, la varianza y la desviación estándar de X. <b>d)</b> Probabilidad de que salgan a lo más dos ceros. <b>e)</b> Probabilidad de que salgan al menos 2 ceros.</span>`,
        va: 'X = número de ceros en los 3 lanzamientos (0, 1, 2 o 3).',
        rule: 'X = número de «0» en el resultado',
        asks: ['FDP de X', 'FDP acumulada (función y gráfica)', 'Media, varianza y σ', 'P(X ≤ 2)', 'P(X ≥ 2)'],
        interp: m => `$\\mu=${ftx(m.E)}$: en 3 lanzamientos se espera 1.5 ceros (la mitad). Es una binomial $B(3,\\frac{1}{2})$: $\\sigma^2=npq=3\\cdot\\frac{1}{2}\\cdot\\frac{1}{2}=${ftx(m.V)}$.`,
        sym: (x, m) => `\\binom{3}{${x}}\\left(\\frac{1}{2}\\right)^{3}` },
      { id: 'med1', ico: '💊', tit: 'Antibiótico en 3 pacientes', lv: 2, kind: 'tree', L: 3, par: { p: F(4, 5) }, parLab: 'Probabilidad de curación p =', parOpts: [F(1, 2), F(3, 5), F(7, 10), F(4, 5), F(9, 10)],
        opts: ex => [{ s: 'C', n: 'Se cura', p: ex.par.p, c: '#2f9e44' }, { s: 'N', n: 'No se cura', p: fsub(F(1), ex.par.p), c: '#e03131' }],
        xf: s => s.filter(c => c === 'C').length,
        exp: 'Administrar un antibiótico a <b>3 pacientes</b> sin relación entre sí; cada uno <b>se cura (C)</b> con probabilidad p o <b>no se cura (N)</b> con probabilidad 1 − p, independientemente de los demás. Hay $2^3=8$ resultados.',
        enun: `Un antibiótico cura una infección bacteriana con probabilidad <b>p</b> (por defecto 80 %). Se administra a <span class="hl hl-e">3 pacientes sin relación entre sí</span> (la respuesta de cada uno es independiente de las demás). Sea <span class="hl hl-v">X la variable aleatoria que cuenta el número de pacientes que se curan</span>.<br><span class="hl hl-q"><b>a)</b> Construye la FDP de X. <b>b)</b> Grafica la FDP acumulada. <b>c)</b> Calcula la esperanza, la varianza y σ. <b>d)</b> ¿Probabilidad de que se curen al menos 2? <b>e)</b> ¿Probabilidad de que no se cure ninguno?</span>`,
        va: 'X = número de pacientes curados (0, 1, 2 o 3).',
        rule: 'X = número de C en el resultado',
        asks: ['FDP de X', 'FDP acumulada', 'E(X), σ² y σ', 'P(X ≥ 2)', 'P(X = 0)'],
        interp: m => `Se esperan <b>${decT(m.E, 2)}</b> pacientes curados de 3, es decir $E(X)=3p=${ftx(m.E)}$. Es una binomial $B(3,p)$: $\\sigma^2=3pq=${ftx(m.V)}$. Con p = 80 %, que no se cure nadie es muy raro (⅟125), pero no imposible.`,
        sym: (x, m) => { const p = m.ex.par.p, q = fsub(F(1), p); return `\\binom{3}{${x}}\\left(${ftx(p)}\\right)^{${x}}\\left(${ftx(q)}\\right)^{${3 - x}}`; } },
      { id: 'med2', ico: '🩺', tit: 'Prueba diagnóstica y costo', lv: 3, kind: 'tree', L: 2, cond: true,
        br: pre => { if (pre.length === 0) return [{ s: 'E', n: 'Enfermo', p: F(1, 5), c: '#e03131' }, { s: 'S', n: 'Sano', p: F(4, 5), c: '#2f9e44' }];
          return pre[0] === 'E' ? [{ s: 'P', n: 'Positivo', p: F(9, 10), c: '#e8590c' }, { s: 'N', n: 'Negativo', p: F(1, 10), c: '#1c7ed6' }] : [{ s: 'P', n: 'Positivo', p: F(1, 10), c: '#e8590c' }, { s: 'N', n: 'Negativo', p: F(9, 10), c: '#1c7ed6' }]; },
        xf: s => ({ EP: 500, EN: 3000, SP: 800, SN: 0 })[s.join('')],
        exp: 'Elegir a <b>una persona al azar</b> y aplicarle la prueba. Primero es <b>enfermo (E)</b> o <b>sano (S)</b>; después la prueba sale <b>positiva (P)</b> o <b>negativa (N)</b>, con probabilidades que <b>dependen</b> de si está enfermo o sano (probabilidad condicional).',
        enun: `En una población, el 20 % de las personas tiene cierta enfermedad. Una prueba diagnóstica da <b>positivo</b> en el 90 % de los enfermos (sensibilidad) y <b>negativo</b> en el 90 % de los sanos (especificidad). <span class="hl hl-e">Se elige una persona al azar y se le aplica la prueba</span>. El costo de atención (en pesos) es: enfermo con prueba positiva, <span class="cx">$500</span> (recibe tratamiento); enfermo con prueba negativa (falso negativo, se complica), <span class="cx">$3000</span>; sano con prueba positiva (falso positivo, estudios adicionales), <span class="cx">$800</span>; sano con prueba negativa, <span class="cx">$0</span>. Sea <span class="hl hl-v">X la variable aleatoria que asocia el costo de atención de la persona</span>.<br><span class="hl hl-q"><b>a)</b> Construye el árbol con probabilidades condicionales y la FDP de X. <b>b)</b> Calcula el costo esperado E(X). <b>c)</b> Calcula σ. <b>d)</b> ¿Probabilidad de que el costo sea de al menos <span class="cx">$800</span> (es decir, de que la prueba se equivoque)? <b>e)</b> ¿Probabilidad de que el costo sea a lo más <span class="cx">$500</span>?</span>`,
        va: 'X = costo de atención: EP → 500 · EN → 3000 · SP → 800 · SN → 0.',
        rule: 'EP → 500 · EN → 3000 · SP → 800 · SN → 0',
        asks: ['Árbol y FDP de X', 'Costo esperado E(X)', 'Desviación estándar σ', 'P(X ≥ 800)', 'P(X ≤ 500)'],
        interp: m => `El costo promedio por persona es <b>${decT(m.E, 2)} pesos</b>. Aunque el falso negativo (X = 3000) tiene solo probabilidad $\\frac{1}{50}$, aporta $\\frac{3000}{50}=60$ pesos al promedio: los eventos raros pero muy costosos pesan. Además $P(\\text{error de la prueba})=P(X\\ge 800)=\\frac{1}{10}$.`,
        sym: null }
    ];

    /* ===================== Hoja de ejercicios 6–14 ===================== */
    const OK = '#2f9e44', BAD = '#e03131', BLU = '#1c7ed6', ORG = '#e8590c', PUR = '#7048e8';
    const bin2 = (a, b) => ex => [a, b];
    const ctr = (counts, tot) => ({ D: counts.D, C: counts.C, M: counts.M });
    const coinBr = (cnt, name) => pre => { const c = Object.assign({}, cnt); pre.forEach(k => c[k]--); const n = Object.values(c).reduce((a, b) => a + b, 0);
      return Object.keys(c).filter(k => c[k] > 0).map(k => ({ s: k, t: name[k].t, n: name[k].n, p: F(c[k], n), c: name[k].c })); };
    const CNAME = { D: { t: '10', n: 'moneda de 10 pesos', c: OK }, C: { t: '5', n: 'moneda de 5 pesos', c: BLU }, M: { t: '2', n: 'moneda de 2 pesos', c: ORG } };
    const ANAME = { a: { t: '17', n: 'estudiante de 17 años', c: OK }, b: { t: '19', n: 'estudiante de 19 años', c: BLU }, c: { t: '21', n: 'estudiante de 21 años', c: ORG } };
    EXS.push(
      { id: 'maq', ico: '⚙️', tit: 'Tres máquinas (A, B y C)', lv: 2, kind: 'tree', L: 3, lev: ['máquina A (p = 0.9)', 'máquina B (p = 0.8)', 'máquina C (p = 0.7)'],
        br: pre => { const p = [F(9, 10), F(4, 5), F(7, 10)][pre.length]; return [{ s: 'T', n: 'Trabaja', p, c: OK }, { s: 'N', n: 'No trabaja', p: fsub(F(1), p), c: BAD }]; },
        xf: s => s.filter(c => c === 'T').length,
        exp: 'Observar <b>3 máquinas independientes</b>: A, B y C trabajan (T) con probabilidades <b>distintas</b> $0.9=\\frac{9}{10}$, $0.8=\\frac{4}{5}$ y $0.7=\\frac{7}{10}$; si no trabajan (N) es el complemento. Hay $2^3=8$ resultados.',
        enun: `Se tienen <span class="hl hl-e">3 máquinas A, B y C que trabajan independientemente</span> en una empresa. Por observaciones anteriores, la probabilidad de que cada una trabaje es <b>P(A) = 0.9</b>, <b>P(B) = 0.8</b> y <b>P(C) = 0.7</b>. Sea <span class="hl hl-v">X la variable aleatoria que asocia el número de máquinas que trabajan</span>.<br><span class="hl hl-q"><b>a)</b> Construye la función de distribución de probabilidad (FDP) de X. <b>b)</b> (Extra) Calcula E(X) y σ.</span>`,
        va: 'X = número de máquinas que trabajan (0, 1, 2 o 3).',
        rule: 'X = número de «T» (máquinas que trabajan)',
        asks: ['Construir la FDP de X', 'FDP acumulada', 'E(X) y σ'],
        interp: m => `Se espera que trabajen <b>${decT(m.E, 2)}</b> de las 3 máquinas: $E(X)=0.9+0.8+0.7=${ftx(m.E)}$ (suma de las probabilidades individuales). Como las probabilidades son distintas, <b>no es binomial</b>: se necesita el árbol. La probabilidad de que trabajen las tres es $0.9\\cdot 0.8\\cdot 0.7=0.504$.`, sym: null },
      { id: 'dro', ico: '🧪', tit: 'Tres drogas: adivinar el sabor', lv: 2, kind: 'tree', L: 3,
        opts: () => [{ s: 'A', n: 'Acierta', p: F(1, 3), c: OK }, { s: 'F', n: 'Falla', p: F(2, 3), c: BAD }],
        xf: s => s.filter(c => c === 'A').length,
        exp: 'Se prueban <b>3 drogas</b> (con remplazo). Cada una sabe a <i>ácido</i>, <i>dulce</i> o <i>amarga</i>, y el estudiante <b>adivina al azar</b>: acierta (A) con probabilidad $\\frac{1}{3}$ y falla (F) con $\\frac{2}{3}$, independientemente. Hay $2^3=8$ resultados.',
        enun: `A un estudiante se le pide que diga qué sabor tienen <span class="hl hl-e">3 drogas diferentes</span>: ácido, dulce o amarga (cada una corresponde a una de las drogas). El experimento se realiza <b>con remplazo</b>: se le da una droga y se vuelve a mezclar, de modo que una droga puede salir dos o más veces. El estudiante desconoce las drogas y su sentido del gusto es defectuoso, por lo que <b>adivina</b>. Sea <span class="hl hl-v">X la variable aleatoria que asocia el número de veces que acierta</span>.<br><span class="hl hl-q"><b>a)</b> Construye la FDP. <b>b)</b> Calcula la varianza σ² de la FDP (y σ).</span>`,
        va: 'X = número de aciertos del estudiante (0, 1, 2 o 3).',
        rule: 'X = número de «A» (aciertos)',
        asks: ['Construir la FDP', 'Esperanza E(X)', 'Varianza σ² y σ'],
        interp: m => `Adivinando al azar se acierta en promedio <b>${decT(m.E, 2)}</b> de 3 veces ($E=np=3\\cdot\\frac{1}{3}=1$). Es binomial $B(3,\\frac{1}{3})$: $\\sigma^2=npq=3\\cdot\\frac{1}{3}\\cdot\\frac{2}{3}=${ftx(m.V)}$.`,
        sym: (x, m) => `\\binom{3}{${x}}\\left(\\frac{1}{3}\\right)^{${x}}\\left(\\frac{2}{3}\\right)^{${3 - x}}` },
      { id: 'caj', ico: '🔢', tit: 'Caja con 9 etiquetas: la suma', lv: 3, kind: 'grid', grid: { n: 9, skipEq: true, rowL: '1.ª etiqueta', colL: '2.ª etiqueta',
          t1: 'La caja tiene 9 etiquetas. Se extraen 2 <b>sin reemplazamiento</b>: la 1.ª puede ser cualquiera de las 9 y la 2.ª una de las 8 restantes. Hay $9\\cdot 8=72$ pares ordenados $(a,b)$ con $a\\ne b$, <b>igualmente probables</b>: $P(a,b)=\\frac{1}{9}\\cdot\\frac{1}{8}=\\frac{1}{72}$. (La diagonal $a=b$ queda vacía: no se repite etiqueta.)',
          rule: 'X = a + b', t2: 'Cada color es un valor de la suma. Las celdas con la misma suma forman una <b>diagonal</b> (↙): la suma 10 es la más larga, con 8 celdas.' },
        xf: s => s[0] + s[1],
        exp: 'Extraer <b>2 etiquetas</b> de una caja con las etiquetas 1 a 9, <b>sin reemplazamiento</b>. Hay $9\\cdot 8=72$ pares ordenados igualmente probables.',
        enun: `Una caja contiene <span class="hl hl-e">9 etiquetas numeradas del 1 al 9</span>. Se extraen <b>dos</b> de ellas al azar, <b>sin reemplazamiento</b>. Sea <span class="hl hl-v">X la variable aleatoria que asocia la suma de las dos etiquetas</span>.<br><span class="hl hl-q"><b>a)</b> Construye la FDP de X. <b>b)</b> (Extra) Calcula E(X) y σ.</span>`,
        va: 'X = a + b, la suma de las dos etiquetas extraídas (de 3 a 17).',
        rule: 'X = a + b',
        asks: ['Construir la FDP de X', 'FDP acumulada', 'E(X) y σ'],
        interp: m => `La suma se espera en <b>${decT(m.E, 2)}</b>: el doble del promedio de una etiqueta (5). La FDP es <b>simétrica</b> alrededor de 10, y la suma 10 es la más probable porque tiene más formas de obtenerse (8 pares).`, sym: null },
      { id: 'san', ico: '🩸', tit: 'Grupos sanguíneos (tipo O)', lv: 2, kind: 'tree', L: 4,
        opts: () => [{ s: 'O', n: 'Tipo O', p: F(9, 20), c: BAD }, { s: 'x', t: 'O′', n: 'No es O (A, B o AB)', p: F(11, 20), c: '#868e96' }],
        xf: s => s.filter(c => c === 'O').length,
        exp: 'Analizar la sangre de <b>4 personas</b>. Para contar el tipo O basta distinguir <b>«O»</b> ($0.45=\\frac{9}{20}$) de <b>«no O»</b> (A, B o AB: $0.40+0.10+0.05=0.55=\\frac{11}{20}$). Hay $2^4=16$ resultados.',
        enun: `Los cuatro grupos sanguíneos básicos se distribuyen con probabilidades <b>P(O) = 0.45</b>, <b>P(A) = 0.40</b>, <b>P(B) = 0.10</b> y <b>P(AB) = 0.05</b>. Se dispone de <span class="hl hl-e">4 personas</span> a las que se les hará un análisis sanguíneo. Sea <span class="hl hl-v">X la variable aleatoria que asocia el número de personas con sangre tipo «O»</span>.<br><span class="hl hl-q"><b>a)</b> Construye la FDP de X. <b>b)</b> Calcula σ (la desviación estándar).</span>`,
        va: 'X = número de personas con sangre tipo O (0, 1, 2, 3 o 4).',
        rule: 'X = número de «O» en el resultado',
        asks: ['Construir la FDP', 'Esperanza E(X)', 'Desviación estándar σ'],
        interp: m => `Se esperan <b>${decT(m.E, 2)}</b> personas tipo O de 4. Es binomial $B(4,0.45)$: $\\sigma^2=npq=4\\cdot 0.45\\cdot 0.55=${decT(m.V, DEC)}$ y $\\sigma=\\sqrt{0.99}\\approx ${dec(m.sd, DEC)}$. Los otros grupos (A, B, AB) se agrupan en «no O».`,
        sym: (x, m) => `\\binom{4}{${x}}\\left(\\frac{9}{20}\\right)^{${x}}\\left(\\frac{11}{20}\\right)^{${4 - x}}` },
      { id: 'mo4', ico: '🎯', tit: 'Moneda: hasta 4 lanzamientos', lv: 3, kind: 'tree', L: 4, stop: s => s[s.length - 1] === 'A',
        opts: () => [{ s: 'A', n: 'Acierta', p: F(1, 2), c: OK }, { s: 'F', n: 'Falla', p: F(1, 2), c: BAD }],
        xf: s => s.length,
        treeNote: 'Las ramas «A» terminan en cuanto la persona acierta; el árbol <b>no es completo</b>. Con 4 lanzamientos se acaba aunque falle',
        exp: 'Lanzar una moneda <b>hasta 4 veces</b>; antes de cada lanzamiento la persona adivina la cara. Acierta (A) con probabilidad $\\frac{1}{2}$ o falla (F) con $\\frac{1}{2}$. <b>Se deja de lanzar cuando acierta</b> o al llegar a 4 lanzamientos.',
        enun: `Se lanza una moneda <span class="hl hl-e">hasta un máximo de 4 veces</span>. Antes de cada lanzamiento se le pide a una persona que adivine la cara que aparecerá. <b>Se deja de lanzar la moneda cuando la persona acierta</b> la cara que apareció (o al llegar a 4 lanzamientos). Sea <span class="hl hl-v">X la variable aleatoria que asocia el número de veces que se lanza la moneda</span>.<br><span class="hl hl-q"><b>a)</b> Construye la FDP de X. <b>b)</b> Calcula σ.</span>`,
        va: 'X = número de lanzamientos realizados (1, 2, 3 o 4).',
        rule: 'X = longitud del resultado (cuántos lanzamientos hubo)',
        asks: ['Construir la FDP', 'Esperanza E(X)', 'Desviación estándar σ'],
        interp: m => `En promedio se lanza la moneda <b>${decT(m.E, DEC)}</b> veces. Fíjate: $P(X=4)=\\frac{1}{8}$ junta <b>dos</b> hojas (FFFA y FFFF), porque en el 4.º lanzamiento el experimento termina acierte o no. Es una distribución <b>geométrica truncada</b>.`, sym: null },
      { id: 'fab', ico: '🏭', tit: 'Tres fábricas: aparatos de C', lv: 2, kind: 'tree', L: 3,
        opts: () => [{ s: 'C', n: 'De la fábrica C', p: F(1, 8), c: ORG }, { s: 'x', t: 'C′', n: 'No es de C (es de A o de B)', p: F(7, 8), c: '#868e96' }],
        xf: s => s.filter(c => c === 'C').length,
        exp: 'Elegir <b>3 aparatos al azar</b>. Cada uno viene de C con probabilidad $\\frac{1}{8}$ o de A o B con probabilidad $\\frac{5}{8}+\\frac{2}{8}=\\frac{7}{8}$. Hay $2^3=8$ resultados.',
        enun: `Tres fábricas A, B y C producen aparatos eléctricos: A produce <b>5/8</b> de los aparatos, B produce <b>2/8</b> y C produce <b>1/8</b>. <span class="hl hl-e">Se seleccionan 3 aparatos al azar</span>. Sea <span class="hl hl-v">X la variable aleatoria que asocia el número de aparatos producidos por la fábrica C</span>.<br><span class="hl hl-q"><b>a)</b> Construye la FDP de X. <b>b)</b> Construye la <b>gráfica acumulada</b> F(x) (paso «FDP acumulada»).</span>`,
        va: 'X = número de aparatos de la fábrica C entre los 3 seleccionados (0, 1, 2 o 3).',
        rule: 'X = número de «C» en el resultado',
        asks: ['Construir la FDP', 'Gráfica de la FDP acumulada', 'E(X) y σ'],
        interp: m => `Casi siempre ningún aparato es de C: $P(X=0)=\\left(\\frac{7}{8}\\right)^3=${ftx(m.rows[0].p)}\\approx ${dec(fval(m.rows[0].p), DEC)}$. Es binomial $B(3,\\frac{1}{8})$ con $E(X)=3\\cdot\\frac{1}{8}=${ftx(m.E)}$. La acumulada sube casi toda en $x=0$.`,
        sym: (x, m) => `\\binom{3}{${x}}\\left(\\frac{1}{8}\\right)^{${x}}\\left(\\frac{7}{8}\\right)^{${3 - x}}` },
      { id: 'doc', ico: '🫁', tit: 'Pacientes de bronquios', lv: 2, kind: 'tree', L: 4,
        opts: () => [{ s: 'S', n: 'No enfermo', p: F(2, 3), c: OK }, { s: 'E', n: 'Enfermo de bronquios', p: F(1, 3), c: BAD }],
        xf: s => s.filter(c => c === 'S').length,
        exp: 'Visitan al doctor <b>4 pacientes</b>. Cada uno está <b>enfermo de los bronquios (E)</b> con probabilidad $\\frac{1}{3}$ o <b>NO enfermo (S)</b> con probabilidad $\\frac{2}{3}$. Hay $2^4=16$ resultados. Ojo: la V.A. cuenta a los que <b>no</b> están enfermos.',
        enun: `Un doctor ha observado que <b>la tercera parte</b> de sus pacientes están enfermos de los bronquios. De <span class="hl hl-e">cuatro pacientes que visitan al doctor</span>, sea <span class="hl hl-v">X la variable aleatoria que asocia el número de pacientes que NO están enfermos de los bronquios</span>.<br><span class="hl hl-q"><b>a)</b> Construye la FDP de X. <b>b)</b> Calcula la desviación estándar σ.</span>`,
        va: 'X = número de pacientes que NO están enfermos de los bronquios (0 a 4).',
        rule: 'X = número de «S» (no enfermos)',
        asks: ['Construir la FDP', 'E(X)', 'Desviación estándar σ'],
        interp: m => `Se esperan <b>${decT(m.E, 2)}</b> pacientes sanos de 4 ($E=4\\cdot\\frac{2}{3}=\\frac{8}{3}$). Con $p=\\frac{2}{3}$ de «éxito»: $\\sigma^2=4\\cdot\\frac{2}{3}\\cdot\\frac{1}{3}=${ftx(m.V)}$ y $\\sigma\\approx ${dec(m.sd, DEC)}$. Contar a los enfermos daría la misma σ (E = 4/3): la varianza no cambia al intercambiar éxito y fracaso.`,
        sym: (x, m) => `\\binom{4}{${x}}\\left(\\frac{2}{3}\\right)^{${x}}\\left(\\frac{1}{3}\\right)^{${4 - x}}` },
      { id: 'mnd', ico: '👛', tit: 'Monedero: dos monedas sin remplazo', lv: 3, kind: 'tree', L: 2, cond: true, sep: ',',
        br: coinBr({ D: 5, C: 4, M: 1 }, CNAME),
        xf: s => s.reduce((a, k) => a + { D: 10, C: 5, M: 2 }[k], 0),
        exp: 'Un monedero tiene <b>10 monedas</b>: 5 de $10, 4 de $5 y 1 de $2. Se extraen <b>2 al azar sin remplazo</b>: la 2.ª extracción depende de la 1.ª (probabilidad <b>condicional</b>, con 9 monedas restantes). La rama «$2 y luego $2» es imposible (solo hay una).',
        enun: `Un monedero contiene diferentes denominaciones: <b>5 monedas de <span class="cx">$10.00</span></b>, <b>4 de <span class="cx">$5.00</span></b> y <b>1 de <span class="cx">$2.00</span></b>. <span class="hl hl-e">Se extraen dos monedas al azar sin remplazo</span>. Sea <span class="hl hl-v">X la variable aleatoria que asocia la cantidad de dinero extraído</span>.<br><span class="hl hl-q"><b>a)</b> Construye la FDP de X. <b>b)</b> Calcula la <b>media</b> de la FDP (media poblacional μ).</span>`,
        va: 'X = suma del dinero de las dos monedas extraídas (en pesos).',
        rule: 'X = valor de la 1.ª moneda + valor de la 2.ª',
        asks: ['Construir la FDP', 'Media μ = E(X)', 'σ'],
        interp: m => `La media es <b>${decT(m.E, 2)} pesos</b>: justo el doble del valor medio de una moneda del monedero ($\\frac{5\\cdot 10+4\\cdot 5+1\\cdot 2}{10}=7.20$), porque la esperanza de una suma es la suma de las esperanzas, aun sin remplazo.`, sym: null },
      { id: 'est', ico: '🎓', tit: 'Estudiantes: edad promedio', lv: 3, kind: 'tree', L: 2, cond: true, sep: ',',
        br: coinBr({ a: 5, b: 4, c: 1 }, ANAME),
        xf: s => s.reduce((a, k) => a + { a: 17, b: 19, c: 21 }[k], 0) / 2,
        exp: 'En la clase hay <b>10 estudiantes</b>: 5 de 17 años, 4 de 19 y 1 de 21. Se eligen <b>2 al azar sin reemplazamiento</b>: la 2.ª elección depende de la 1.ª (probabilidades condicionales con 9 restantes). X es el <b>promedio de edades</b> de los dos elegidos.',
        enun: `Hay 10 estudiantes inscritos en una clase de estadística: <b>5 tienen 17 años</b>, <b>4 tienen 19 años</b> y <b>1 tiene 21</b>. De esta clase <span class="hl hl-e">se seleccionan dos estudiantes al azar sin reemplazamiento</span>. Sea <span class="hl hl-v">X la variable aleatoria que asocia la edad promedio de los dos estudiantes seleccionados</span>.<br><span class="hl hl-q"><b>a)</b> Construye la FDP de X. <b>b)</b> Calcula μ de la FDP.</span>`,
        va: 'X = (edad del 1.º + edad del 2.º) / 2 (valores 17, 18, 19 o 20).',
        rule: 'X = promedio de las dos edades',
        asks: ['Construir la FDP', 'Media μ', 'σ'],
        interp: m => `$\\mu=${decT(m.E, 2)}$ años: coincide con la edad promedio de <b>todo el grupo</b> $\\frac{5\\cdot 17+4\\cdot 19+21}{10}=18.2$. Es una propiedad útil: el promedio de una muestra aleatoria sin reemplazo tiene como media la <b>media poblacional</b>. Nota que X = 19 junta dos casos: (17, 21) y (19, 19).`, sym: null }
    );
    /* ===================== Ejemplos del Cuaderno Estadística 2 (checklist.json, verificación 60) =====================
       Enunciados del cuaderno con sus correcciones (ver «Notas de revisión»). Cuando el cuaderno solo pide los valores
       de X, la probabilidad se elige con los botones y se dice que es un supuesto. */
    const nX = s => +s[0], cnt = k => s => s.filter(c => c === k).length;
    const uno = (pairs) => () => pairs.map(([x, p, c]) => ({ s: String(x), t: 'x = ' + x, n: 'x = ' + x, p, c }));
    EXS.push(
      { id: 'tet', cuad: true, ico: '🔺', tit: 'Tetraedro lanzado dos veces', lv: 1, kind: 'grid', grid: { n: 4, rowL: '1.er lanzamiento', colL: '2.º lanzamiento',
          t1: 'El tetraedro tiene 4 caras numeradas del 1 al 4. Al lanzarlo dos veces hay $4\\cdot 4=16$ pares $(a,b)$; con un tetraedro equilibrado son <b>igualmente probables</b>: $P(a,b)=\\frac{1}{16}$.',
          rule: 'X = a + b', t2: 'Cada color es un valor de la suma: las celdas con la misma suma forman una diagonal. La suma 5 es la más larga (4 celdas).' },
        xf: s => s[0] + s[1],
        exp: 'Lanzar <b>dos veces un tetraedro</b> con caras 1, 2, 3 y 4. Hay $4\\cdot 4=16$ pares igualmente probables.',
        enun: `Un <span class="hl hl-e">tetraedro con sus caras numeradas del 1 al 4 se lanza dos veces</span>. Sea <span class="hl hl-v">X la variable aleatoria que asocia la suma de los números</span>.<br><span class="small text-muted">a) ¿Qué valores puede tomar X? b) Construye la FDP. c) Calcula E(X) y σ. (Cuaderno, Ejemplo 1; para la FDP se supone un tetraedro equilibrado.)</span>`,
        va: 'X = a + b, la suma de los dos lanzamientos. Recorrido: {2, 3, 4, 5, 6, 7, 8}.',
        rule: 'X = a + b',
        asks: ['Valores de X (recorrido)', 'Construir la FDP', 'E(X) y σ'],
        interp: m => `La suma esperada es <b>${decT(m.E, 2)}</b> (el doble de 2.5, el promedio de una cara). La FDP es simétrica alrededor de 5: $P(X=x)=\\frac{4-|x-5|}{16}$.`,
        sym: x => `\\frac{4-|${x}-5|}{16}=\\frac{${4 - Math.abs(x - 5)}}{16}` },
      { id: 'exa', cuad: true, ico: '📝', tit: 'Examen de 3 preguntas (+5 / −2)', lv: 2, kind: 'tree', L: 3, par: { p: F(1, 2) }, parLab: 'Supuesto: probabilidad de contestar bien p =', parOpts: [F(1, 4), F(1, 3), F(1, 2), F(2, 3), F(3, 4)],
        opts: ex => [{ s: 'g', n: 'Contesta bien (+5)', p: ex.par.p, c: OK }, { s: 'p', n: 'Contesta mal (−2)', p: fsub(F(1), ex.par.p), c: BAD }],
        xf: s => 5 * s.filter(c => c === 'g').length - 2 * s.filter(c => c === 'p').length,
        exp: 'Contestar <b>3 preguntas</b>: cada una bien (g, +5 puntos) o mal (p, −2 puntos). Hay $2^3=8$ resultados.',
        enun: `En un examen un estudiante <b>gana 5 puntos</b> por cada pregunta bien contestada y <b>pierde 2 puntos</b> si no la contesta correctamente. <span class="hl hl-e">El examen tiene 3 preguntas</span> y <span class="hl hl-v">X representa el número de puntos que puede ganar o perder</span>.<br><span class="small text-muted">I) Espacio muestral. II) Asignación de X a cada resultado. III) Recorrido. (Cuaderno, Ejemplo 2.) Para construir además la FDP se <b>supone</b> que cada pregunta se contesta bien con probabilidad p, de forma independiente; cámbiala con los botones.</span>`,
        va: 'X = 5·(buenas) − 2·(malas). Recorrido: {15, 8, 1, −6}.',
        rule: 'ggg → 15 · dos g → 8 · una g → 1 · ppp → −6',
        asks: ['Espacio muestral y asignación', 'Recorrido de X', 'FDP (con el supuesto p)', 'E(X)'],
        interp: m => `El recorrido no depende de p: siempre es {15, 8, 1, −6}. Con $p=${ftx(m.ex.par.p)}$ se esperan <b>${decT(m.E, 2)}</b> puntos: $E(X)=3\\,(5p-2q)=${ftx(m.E)}$.`,
        sym: null },
      { id: 'hue', cuad: true, ico: '🥚', tit: 'Canasta con dos huevos', lv: 1, kind: 'tree', L: 2, par: { p: F(1, 2) }, parLab: 'Supuesto: probabilidad de que un huevo sea rojo p =', parOpts: [F(1, 4), F(1, 3), F(1, 2), F(2, 3), F(3, 4)],
        opts: ex => [{ s: 'r', n: 'Rojo', p: ex.par.p, c: BAD }, { s: 'b', n: 'Blanco', p: fsub(F(1), ex.par.p), c: '#868e96' }],
        xf: cnt('r'),
        exp: 'Revisar <b>dos huevos</b>, uno tras otro: cada uno es rojo (r) o blanco (b). Hay $2^2=4$ resultados.',
        enun: `Una canasta contiene <span class="hl hl-e">dos huevos de gallina</span> que pueden ser blancos o rojos. Se revisan los huevos, uno tras otro. Sea <span class="hl hl-v">X = número de huevos rojos en la canasta</span>.<br><span class="small text-muted">I) Espacio muestral. II) Asignación. III) Recorrido. (Cuaderno, Ejemplo 3.) Para la FDP se <b>supone</b> que cada huevo es rojo con probabilidad p, independientemente.</span>`,
        va: 'X = número de huevos rojos. Recorrido: {0, 1, 2}.',
        rule: 'X = número de «r»',
        asks: ['Espacio muestral', 'Recorrido de X', 'FDP (con el supuesto p)'],
        interp: m => `S = {rr, rb, br, bb} y X toma los valores 0, 1 y 2. Con $p=${ftx(m.ex.par.p)}$ es una binomial $B(2,p)$: $E(X)=2p=${ftx(m.E)}$.`,
        sym: (x, m) => { const p = m.ex.par.p, q = fsub(F(1), p); return `\\binom{2}{${x}}\\left(${ftx(p)}\\right)^{${x}}\\left(${ftx(q)}\\right)^{${2 - x}}`; } },
      { id: 'def', cuad: true, ico: '🔩', tit: 'Tres artículos: número de defectuosos', lv: 1, kind: 'tree', L: 3, par: { p: F(1, 10) }, parLab: 'Supuesto: probabilidad de que un artículo sea defectuoso p =', parOpts: [F(1, 20), F(1, 10), F(1, 5), F(1, 4), F(1, 2)],
        opts: ex => [{ s: 'f', n: 'Funciona (f)', p: fsub(F(1), ex.par.p), c: OK }, { s: 'd', n: 'Defectuoso (d)', p: ex.par.p, c: BAD }],
        xf: cnt('d'),
        exp: 'Escoger <b>3 artículos</b> de un proceso de manufactura: cada uno funciona (f) o es defectuoso (d). Hay $2^3=8$ resultados.',
        enun: `Se escogen <span class="hl hl-e">3 artículos de un proceso de manufactura</span> y se desea saber el número de artículos defectuosos. Sea <span class="hl hl-v">X el número de artículos defectuosos</span>. ¿Qué valores puede tomar X?<br><span class="small text-muted">(Cuaderno, p. 12. El cuaderno dice {1, 2, 3}; el resultado fff da X = 0, así que el recorrido es {0, 1, 2, 3}.) Para la FDP se <b>supone</b> una probabilidad p de defecto por artículo.</span>`,
        va: 'X = número de «d». Recorrido: {0, 1, 2, 3}.',
        rule: 'X = número de «d»',
        asks: ['Recorrido de X', 'FDP (con el supuesto p)', 'E(X)'],
        interp: m => `Ojo: <b>X = 0 es posible</b> (fff); con $p=${ftx(m.ex.par.p)}$ es incluso el valor más probable: $P(X=0)=${ftx(m.rows[0].p)}\\approx ${decT(m.rows[0].p, 4)}$.`,
        sym: (x, m) => { const p = m.ex.par.p, q = fsub(F(1), p); return `\\binom{3}{${x}}\\left(${ftx(p)}\\right)^{${x}}\\left(${ftx(q)}\\right)^{${3 - x}}`; } },
      { id: 'pro', cuad: true, ico: '✖️', tit: 'Dos dados: el producto', lv: 2, kind: 'grid', grid: { n: 6, rowL: '1.er dado', colL: '2.º dado',
          t1: 'Dos dados justos: $6\\cdot 6=36$ pares $(a,b)$ <b>igualmente probables</b>, cada uno con $P=\\frac{1}{36}$.',
          rule: 'X = a · b', t2: 'Cada color es un valor del producto. Hay 18 productos distintos; 6 y 12 son los que más se repiten (4 celdas cada uno).' },
        xf: s => s[0] * s[1],
        exp: 'Lanzar <b>dos dados justos</b> y multiplicar los números. Hay 36 pares igualmente probables.',
        enun: `Se lanza un <span class="hl hl-e">par de dados</span>. Sea <span class="hl hl-v">X la variable aleatoria que asocia el producto de los números</span>. Calcula la media de la FDP.<br><span class="small text-muted">(Cuaderno, Ejemplo 5 a). En la tabla del cuaderno, (2,5) y (2,6) valen 10 y 12, y P(36) = 1/36.)</span>`,
        va: 'X = a · b (de 1 a 36, 18 valores distintos).',
        rule: 'X = a · b',
        asks: ['Construir la FDP', 'Media μ = E(X)', 'σ'],
        interp: m => `$\\mu=${ftx(m.E)}=${decT(m.E, 2)}$: el producto de las medias, $3.5\\cdot 3.5=12.25$, porque los dados son independientes.`,
        sym: null },
      { id: 'com', cuad: true, ico: '💡', tit: 'Tres componentes electrónicos (+10 / −4)', lv: 2, kind: 'tree', L: 3,
        opts: () => [{ s: 'F', n: 'Funciona (+$10)', p: F(7, 10), c: OK }, { s: 'D', n: 'Falla (−$4)', p: F(3, 10), c: BAD }],
        xf: s => 10 * s.filter(c => c === 'F').length - 4 * s.filter(c => c === 'D').length,
        exp: 'Revisar <b>3 componentes</b> independientes: cada uno funciona (F, 0.7) o falla (D, 0.3). Hay $2^3=8$ resultados.',
        enun: `Una empresa fabrica componentes electrónicos. Se revisan <span class="hl hl-e">3 componentes seleccionados independientemente</span>. P(F) = 0.7 de que funcione y P(D) = 0.3 de que falle. Si funciona, la empresa gana <span class="cx">$10</span>; si falla, pierde <span class="cx">$4</span>. Sea <span class="hl hl-v">X la ganancia total con los 3 componentes</span>.<br><span class="small text-muted">a)–i) Árbol, espacio muestral, FDP, Σp = 1, acumulada, E(X), σ² y σ, gráficas. (Cuaderno, Ejemplo extra; se usan las probabilidades exactas 0.343, 0.441, 0.189 y 0.027.)</span>`,
        va: 'X = 10·(funcionan) − 4·(fallan). Recorrido: {30, 16, 2, −12}.',
        rule: 'FFF → 30 · dos F → 16 · una F → 2 · DDD → −12',
        asks: ['Construir la FDP', 'FDP acumulada', 'E(X)', 'σ² y σ'],
        interp: m => `La ganancia esperada es <b>$${decT(m.E, 2)}</b> por lote de 3, con $\\sigma^2=${decT(m.V, 2)}$ y $\\sigma\\approx ${dec(m.sd, 2)}$. Si se redondean las probabilidades a 2 decimales (0.34, 0.44…) los resultados cambian un poco; por eso se usan exactas.`,
        sym: null },
      { id: 'kk', cuad: true, ico: '🔑', tit: 'Encontrar la constante k', lv: 2, kind: 'tree', L: 1,
        opts: uno([[1, F(2, 7), BLU], [3, F(4, 7), ORG], [5, F(1, 7), PUR]]),
        xf: nX,
        exp: 'La FDP tiene <b>tres valores</b>: f(1) = k, f(3) = 2k y f(5) = 0.5k. Como las probabilidades suman 1: $k+2k+0.5k=3.5k=1$, así que $k=\\frac{1}{3.5}=\\frac{2}{7}$.',
        enun: `Encuentra el valor de <span class="hl hl-e">k</span> para que la tabla represente una distribución de probabilidad de la <span class="hl hl-v">VAD X</span>: <b>f(1) = k</b>, <b>f(3) = 2k</b>, <b>f(5) = 0.5k</b>. Después grafica la FDP con segmentos verticales.<br><span class="small text-muted">(Cuaderno, Ejemplo 8. La gráfica correcta va en x = 1, 3, 5 con alturas 2/7, 4/7 y 1/7.)</span>`,
        va: 'X ∈ {1, 3, 5} con f(1) = 2/7, f(3) = 4/7, f(5) = 1/7.',
        rule: 'k = 2/7: f(1) = k, f(3) = 2k, f(5) = 0.5k',
        asks: ['Encontrar k', 'FDP y su gráfica', 'E(X)'],
        interp: m => `$3.5k=1\\Rightarrow k=\\frac{2}{7}$: $f(1)=\\frac{2}{7}$, $f(3)=\\frac{4}{7}$, $f(5)=\\frac{1}{7}$ y suman 1. Entonces $E(X)=${ftx(m.E)}\\approx ${decT(m.E, 2)}$.`,
        sym: null },
      { id: 'gat', cuad: true, ico: '🐱', tit: 'Gatitos vendidos en un día', lv: 1, kind: 'tree', L: 1,
        opts: uno([[0, F(1, 2), BLU], [1, F(3, 10), ORG], [2, F(1, 5), PUR]]),
        xf: nX,
        exp: 'Se conoce la FDP del número de gatitos vendidos en un día: f(0) = 0.5, f(1) = 0.3 y f(2) = 0.2.',
        enun: `Sea <span class="hl hl-v">X = número de gatitos vendidos en un día</span>, con <b>f(0) = 0.5</b>, <b>f(1) = 0.3</b> y <b>f(2) = 0.2</b>. Encuentra la función de distribución <b>acumulada</b> F(x).<br><span class="small text-muted">a) ¿Probabilidad de vender a lo más 1 gatito? b) ¿Probabilidad de vender exactamente 1? (Cuaderno, Ejemplo 9: la acumulada se escribe F(x), con mayúscula.)</span>`,
        va: 'X ∈ {0, 1, 2}.',
        rule: 'F(x) = P(X ≤ x)',
        asks: ['FDP acumulada F(x)', 'a) P(X ≤ 1) = F(1)', 'b) P(X = 1) = f(1)'],
        interp: () => `a) $F(1)=P(X\\le 1)=0.5+0.3=0.8$. b) $f(1)=P(X=1)=0.3$. La acumulada es escalonada: 0 si x &lt; 0; 0.5 si 0 ≤ x &lt; 1; 0.8 si 1 ≤ x &lt; 2; 1 si x ≥ 2.`,
        sym: null },
      { id: 'cr4', cuad: true, ico: '📦', tit: 'Caja: 8 buenos y 4 malos, con reemplazo', lv: 2, kind: 'tree', L: 2,
        opts: () => [{ s: 'B', n: 'Buenas condiciones', p: F(2, 3), c: OK }, { s: 'M', n: 'Malas condiciones', p: F(1, 3), c: BAD }],
        xf: cnt('M'),
        exp: 'Extraer <b>2 productos con reemplazamiento</b> de una caja con 8 buenos y 4 malos: en cada extracción $P(M)=\\frac{4}{12}=\\frac{1}{3}$.',
        enun: `Una caja contiene <b>8 productos en buenas condiciones y 4 en malas condiciones</b>. Se <span class="hl hl-e">extraen dos productos al azar con reemplazamiento</span>. Sea <span class="hl hl-v">X el número de productos en malas condiciones</span>. Calcula la desviación estándar de la FDP.<br><span class="small text-muted">(Cuaderno, Ejemplo 4.0: 4/9 es la varianza; σ = 2/3.)</span>`,
        va: 'X = número de productos en malas condiciones (0, 1 o 2).',
        rule: 'X = número de «M»',
        asks: ['Construir la FDP', 'E(X)', 'σ² y σ'],
        interp: m => `$\\mu=${ftx(m.E)}$, $\\sigma^2=${ftx(m.V)}$ y $\\sigma=\\sqrt{\\frac{4}{9}}=\\frac{2}{3}\\approx ${dec(m.sd, 4)}$. Es binomial $B(2,\\frac{1}{3})$: $\\sigma^2=npq=2\\cdot\\frac{1}{3}\\cdot\\frac{2}{3}$.`,
        sym: (x) => `\\binom{2}{${x}}\\left(\\frac{1}{3}\\right)^{${x}}\\left(\\frac{2}{3}\\right)^{${2 - x}}` },
      { id: 'rp2', cuad: true, ico: '📘', tit: 'Repaso 2: completar f(2) y calcular μ, σ', lv: 1, kind: 'tree', L: 1,
        opts: uno([[0, F(1, 4), BLU], [1, F(1, 2), ORG], [2, F(1, 4), PUR]]),
        xf: nX,
        exp: 'La tabla da f(0) = 0.25 y f(1) = 0.50; falta f(2). Como las probabilidades suman 1: f(2) = 1 − 0.25 − 0.50 = 0.25.',
        enun: `Calcula la media, la varianza y la desviación estándar de <span class="hl hl-v">X</span> con <b>f(0) = 0.25</b>, <b>f(1) = 0.50</b> y f(2) sin dato.<br><span class="small text-muted">(Cuaderno, Repaso de la Unidad 1, ejercicio 2: σ = √0.5 ≈ 0.7071, no 0.7.)</span>`,
        va: 'X ∈ {0, 1, 2} con f(2) = 0.25.',
        rule: 'f(2) = 1 − 0.25 − 0.50',
        asks: ['Completar f(2)', 'μ, σ² y σ'],
        interp: m => `$\\mu=${ftx(m.E)}$, $\\sigma^2=${ftx(m.V)}=0.5$ y $\\sigma=\\sqrt{0.5}\\approx ${dec(m.sd, 4)}$.`,
        sym: null },
      { id: 'rp3', cuad: true, ico: '📘', tit: 'Repaso 3: encontrar P₃ y X₃', lv: 3, kind: 'tree', L: 1,
        opts: uno([[-2, F(1, 2), BLU], [0, F(1, 4), ORG], [8, F(3, 16), PUR], [12, F(1, 16), BAD]]),
        xf: nX,
        exp: 'Se conocen f(−2) = 1/2, f(0) = 1/4 y f(12) = 1/16, y <b>E(X) = 5/4</b>. Faltan $P_3$ y $X_3$.',
        enun: `<span class="hl hl-v">X</span> tiene los valores −2, 0, <b>X₃</b> y 12 con probabilidades 1/2, 1/4, <b>P₃</b> y 1/16. Si <b>E(X) = 5/4</b>, encuentra P₃ y X₃.<br><span class="small text-muted">(Cuaderno, Repaso de la Unidad 1, ejercicio 3; el dato E(X) = 5/4 se agrega al enunciado porque la solución lo usa.)</span>`,
        va: 'P₃ = 3/16 y X₃ = 8.',
        rule: 'Σp = 1 da P₃; E(X) = 5/4 da X₃',
        asks: ['P₃ con Σp = 1', 'X₃ con E(X) = 5/4', 'Comprobar E(X)'],
        interp: m => `$\\frac{1}{2}+\\frac{1}{4}+P_3+\\frac{1}{16}=1\\Rightarrow P_3=\\frac{3}{16}$. Luego $-2\\cdot\\frac{1}{2}+X_3\\cdot\\frac{3}{16}+12\\cdot\\frac{1}{16}=\\frac{5}{4}\\Rightarrow \\frac{3}{16}X_3=\\frac{24}{16}\\Rightarrow X_3=8$. Comprobación: $E(X)=${ftx(m.E)}$.`,
        sym: null }
    );
    const ORDER = ['mon', 'dad', 'rat', 'ber', 'cer', 'maq', 'dro', 'caj', 'san', 'mo4', 'fab', 'doc', 'mnd', 'est', 'jue', 'med1', 'med2', 'tet', 'exa', 'hue', 'def', 'pro', 'com', 'kk', 'gat', 'cr4', 'rp2', 'rp3'];
    EXS.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id)); EXS.forEach((e, i) => { e.num = i + 1; e.grp = e.cuad ? 'Ejemplos del cuaderno' : (i < 14 ? 'Hoja de ejercicios' : 'Extras'); });
    /* G38: incisos siempre en renglón aparte. Un <span class="hl hl-q"> o <span class="small text-muted"> que empieza con a) / I)
       se parte en un renglón por inciso (.inc-i); la nota final «(Cuaderno…)» o «(Aquí…)» va en su propio renglón (.inc-n). */
    const INC_MK = '(?:<b>)?(?:[a-h]|I{1,3}|IV|VI{0,3})\\)(?:<\\/b>)?\\s', INC_0 = new RegExp('^\\s*' + INC_MK), INC_S = new RegExp('(?<=[.?!:;)]|<\\/b>|<\\/span>)\\s+(?=' + INC_MK + '|\\((?:Cuaderno|Aquí))');
    function incisos(h) {
      const t = document.createElement('template'); t.innerHTML = h;
      t.content.querySelectorAll('span.hl-q, span.small.text-muted').forEach(sp => {
        if (!INC_0.test(sp.innerHTML)) return;
        sp.classList.add('inc'); sp.innerHTML = sp.innerHTML.split(INC_S).map(p => `<span class="${/^\((?:Cuaderno|Aquí)/.test(p) ? 'inc-n' : 'inc-i'}">${p}</span>`).join('');
        const pr = sp.previousSibling; if (pr && pr.nodeName === 'BR') pr.remove();
      });
      return t.innerHTML;
    }
    EXS.forEach(e => { e.enun = incisos(e.enun); });
    EXS.find(e => e.id === 'dad').grid = { n: 6, rowL: '1.er dado', colL: '2.º dado', t1: 'Un dado tiene 6 caras, así que el experimento tiene $6\\cdot 6=36$ pares $(a,b)$ <b>igualmente probables</b>: $P(a,b)=\\frac{1}{6}\\cdot\\frac{1}{6}=\\frac{1}{36}$. (Con 36 hojas, un árbol sería enorme: se usa una <b>cuadrícula</b>.)', rule: 'X = máx(a, b)', t2: 'Cada color es un valor de X. Toca un color o una celda: las celdas con el mismo máximo forman una <b>escuadra</b> (L) con $2x-1$ celdas.' };
    EXS.forEach(e => { if (!e.br) e.br = (pre, ex) => e.opts(ex || e); });
    const PQ = { mon: [['ge', 4], ['le', 2]], dad: [['le', 3], ['ge', 5]], rat: [['ge', 2], ['le', 1]], ber: [['le', 0], ['ge', 1]], jue: [['ge', 5], ['le', -1]], cer: [['le', 2], ['ge', 2]], med1: [['ge', 2], ['eq', 0]], med2: [['ge', 800], ['le', 500]],
      maq: [['ge', 2], ['eq', 3]], dro: [['ge', 2], ['le', 1]], caj: [['le', 5], ['ge', 15]], san: [['ge', 2], ['le', 1]], mo4: [['le', 2], ['ge', 3]], fab: [['eq', 0], ['ge', 1]], doc: [['ge', 3], ['le', 2]], mnd: [['ge', 15], ['le', 10]], est: [['ge', 19], ['le', 18]],
      tet: [['le', 4], ['ge', 7]], exa: [['ge', 8], ['le', 1]], hue: [['ge', 1], ['eq', 2]], def: [['ge', 1], ['eq', 0]], pro: [['ge', 20], ['le', 6]], com: [['ge', 16], ['le', 2]],
      kk: [['le', 3], ['ge', 3]], gat: [['le', 1], ['eq', 1]], cr4: [['ge', 1], ['eq', 0]], rp2: [['ge', 1], ['le', 0]], rp3: [['ge', 8], ['le', 0]] };
    EXS.forEach(e => { e.pq = PQ[e.id]; });

    function outcomesOf(ex) {
      if (ex.kind === 'grid') { const g = ex.grid, o = []; for (let a = 1; a <= g.n; a++) for (let b = 1; b <= g.n; b++) { if (g.skipEq && a === b) continue; const parts = g.skipEq ? [F(1, g.n), F(1, g.n - 1)] : [F(1, g.n), F(1, g.n)]; o.push({ lab: `${a},${b}`, a, b, parts, pr: fmul(parts[0], parts[1]), x: ex.xf([a, b]) }); } return o; }
      const out = [], sep = ex.sep || ''; (function rec(syms, parts, pr) {
        if (syms.length === ex.L || (ex.stop && syms.length && ex.stop(syms.map(q => q.s)))) { out.push({ lab: syms.map(q => q.t || q.s).join(sep), syms: syms.slice(), parts: parts.slice(), pr, x: ex.xf(syms.map(q => q.s)) }); return; }
        ex.br(syms.map(z => z.s), ex).filter(q => q.p.n > 0).forEach(q => { syms.push(q); parts.push(q.p); rec(syms, parts, fmul(pr, q.p)); syms.pop(); parts.pop(); });
      })([], [], F(1)); return out;
    }
    function modelOf(ex) {
      const outs = outcomesOf(ex), xs = [...new Set(outs.map(o => o.x))].sort((a, b) => a - b);
      const rows = xs.map(x => { const g = outs.filter(o => o.x === x); return { x, g, n: g.length, p: sumF(g.map(o => o.pr)) }; });
      let acc = F(0); rows.forEach(r => { acc = fadd(acc, r.p); r.F = acc; });
      const E = sumF(rows.map(r => fmul(fint(r.x), r.p))), E2 = sumF(rows.map(r => fmul(fint(r.x * r.x), r.p))), V = fsub(E2, fmul(E, E));
      rows.forEach(r => { r.xp = fmul(fint(r.x), r.p); r.x2p = fmul(fint(r.x * r.x), r.p); });
      const D = rows.reduce((d, r) => lcm(d, r.p.d), 1);
      return { ex, outs, xs, rows, E, E2, V, sd: Math.sqrt(fval(V)), sum: acc, D };
    }
    const S = { ex: 0, step: 0, stage: 1, leaf: 0, hx: null, timer: null, ans: {} };
    let M = modelOf(EXS[0]);
    const refreshM = () => { M = modelOf(EXS[S.ex]); return M; };

    /* ===================== Utilidades de dibujo ===================== */
    const rv = (i, st, h) => `<div class="rv ${i === st - 1 ? 'fresh' : ''}">${h}</div>`;
    const stp = (n, c, title, body) => `<div class="stp" style="--c:${c}"><div class="sh"><span class="sn">${n}</span>${title}</div><div>${body}</div></div>`;
    const kpi = (l, v, c, k = 0) => `<span class="kpi" style="--c:${c};--k:${k}"><span class="kl">${l}</span><span class="kv">${v}</span></span>`;
    const leg = a => `<div class="leg"><b>Donde:</b> ${a.map(x => `<span>${fi(x[0])} = ${x[1]}</span>`).join('')}</div>`;
    function mkChart(o) {
      /* SITIO: el margen izquierdo crece con la etiqueta más larga del eje y (fracciones como 8000/160000 no se cortan) */
      const yl = (o.yl || []).reduce((a, s) => Math.max(a, String(s).length), 0);
      const W = o.W || 640, H = o.H || 250, l = Math.max(o.l || 50, Math.ceil(yl * 6.4) + 14), r = o.r || 18, t = o.t || 16, b = o.b || 34, x0 = o.x0, x1 = o.x1, y1 = o.y1;
      const sx = x => l + (x - x0) / (x1 - x0) * (W - l - r), sy = y => H - b - y / y1 * (H - t - b);
      const txt = (x, y, s, cls = 'ctx', anc = 'middle') => `<text class="${cls}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anc}">${s}</text>`;
      const axX = ticks => `<line class="cax" x1="${sx(x0)}" x2="${sx(x1)}" y1="${sy(0)}" y2="${sy(0)}"/>` + ticks.map(k => `<line class="cax" x1="${sx(k)}" x2="${sx(k)}" y1="${sy(0)}" y2="${sy(0) + 5}"/>` + txt(sx(k), sy(0) + 18, xs_(k))).join('');
      const axY = (ticks, lab) => `<line class="cax" x1="${l}" x2="${l}" y1="${t}" y2="${sy(0)}"/>` + ticks.map(k => `<line class="cgr" x1="${l}" x2="${W - r}" y1="${sy(k)}" y2="${sy(k)}"/>` + txt(l - 6, sy(k) + 4, lab(k), 'ctx', 'end')).join('');
      return { W, H, sx, sy, l, r, t, b, txt, axX, axY, svg: inner => `<svg class="chs" viewBox="0 0 ${W} ${H}" role="img">${inner}</svg>` };
    }
    const xTicks = m => { const a = m.xs[0], z = m.xs[m.xs.length - 1], span = z - a; if (m.xs.length <= 8 || span <= 8) return m.xs; const st = Math.ceil(span / 8); const t = []; for (let v = Math.ceil(a / st) * st; v <= z; v += st) t.push(v); return t; };
    const xRange = m => { const a = m.xs[0], z = m.xs[m.xs.length - 1], pad = Math.max(0.8, (z - a) * 0.07); return [a - pad, z + pad]; };
    function yTicksFrac(maxF, D) {                       /* marcas de probabilidad como fracciones k/D */
      const mn = fover(maxF, D), step = Math.max(1, Math.ceil(mn / 4)), t = []; for (let k = step; k <= mn + step; k += step) { if (k > mn * 1.0 + step * 0.01 && t.length) break; t.push(k); } return { step, ticks: t, D };
    }
    /* Diagrama de barras finas de la FDP (como en los apuntes) */
    function stemChart(m, o = {}) {
      const [x0, x1] = xRange(m), pmax = rows => rows.reduce((a, r) => fcmp(r.p, a) > 0 ? r.p : a, F(0)), pm = pmax(m.rows), ymax = Math.max(fval(pm) * 1.25, 0.05);
      const ys = [], D = m.D; let lab;
      if (D <= 100) { const stp_ = Math.max(1, Math.ceil(fover(pm, D) / 4)); for (let k = stp_; k / D <= ymax; k += stp_) ys.push(k / D); lab = v => `${Math.round(v * D)}/${D}`; }
      else { /* SITIO: con denominadores grandes, marcas decimales redondas (los valores de cada barra siguen en fracción exacta) */
        const st = [0.01, 0.02, 0.05, 0.1, 0.2, 0.25].find(q => ymax / q <= 5) || 0.25; for (let k = 1; k * st <= ymax + 1e-9; k++) ys.push(+(k * st).toFixed(2)); lab = v => v.toFixed(2); }
      const c = mkChart({ x0, x1, y1: ymax, yl: ys.map(lab) }), upto = o.upto === undefined ? m.rows.length : o.upto;
      let s = c.axY(ys, lab) + c.axX(xTicks(m));
      m.rows.forEach((r, i) => { if (i >= upto) return; const fr = i === upto - 1 && o.fresh, x = c.sx(r.x), y = c.sy(fval(r.p)), hot = o.hx === r.x || (o.inc && o.inc.includes(r.x)), dim = o.inc && !hot;
        s += `<line class="stem ${fr ? 'fresh' : ''} ${hot ? 'hot' : ''} ${dim ? 'dim' : ''}" x1="${x}" x2="${x}" y1="${c.sy(0)}" y2="${y}"/><circle class="stdot ${fr ? 'fresh' : ''}" cx="${x}" cy="${y}" r="5" fill="${CP}"/>` + c.txt(x, y - 9, r.p.d === 1 ? r.p.n : `${r.p.n}/${r.p.d}`, 'ctx b'); });
      s += c.txt(c.W - 14, c.sy(0) + 30, 'x', 'ctx b', 'end') + c.txt(c.l + 4, c.t - 3, 'p(x)', 'ctx b', 'start');
      return c.svg(s);
    }
    /* Gráfica escalonada de la acumulada */
    function stairChart(m, o = {}) {
      const [x0, x1] = xRange(m), c = mkChart({ x0, x1, y1: 1.12, yl: m.rows.map(r => r.F.d === 1 ? String(r.F.n) : `${r.F.n}/${r.F.d}`) }), upto = o.upto === undefined ? m.rows.length : o.upto, rs = m.rows; let s = '';
      const ys = []; const D = rs.reduce((d, r) => lcm(d, r.F.d), 1); rs.forEach(r => { if (!ys.some(f => fcmp(f, r.F) === 0)) ys.push(r.F); });
      s += c.axY([...ys.map(fval), 1].filter((v, i, a) => a.indexOf(v) === i), v => { const f = F(Math.round(v * D * 1000), D * 1000); return f.d === 1 ? String(f.n) : `${f.n}/${f.d}`; }) + c.axX(xTicks(m));
      s += `<line class="stl ${upto === 1 && o.fresh ? 'fresh' : ''}" x1="${c.sx(x0)}" x2="${c.sx(rs[0].x)}" y1="${c.sy(0)}" y2="${c.sy(0)}"/>`;
      rs.forEach((r, i) => { if (i >= upto) return; const fr = i === upto - 1 && o.fresh, xa = c.sx(r.x), xb = c.sx(i < rs.length - 1 ? rs[i + 1].x : x1), y = c.sy(fval(r.F)), yp = c.sy(i ? fval(rs[i - 1].F) : 0);
        s += `<line class="stj" x1="${xa}" x2="${xa}" y1="${yp}" y2="${y}"/><line class="stl ${fr ? 'fresh' : ''}" x1="${xa}" x2="${xb}" y1="${y}" y2="${y}"/><circle cx="${xa}" cy="${y}" r="5" fill="${CF}" class="stdot ${fr ? 'fresh' : ''}"/>`;
        if (i < rs.length - 1 && i + 1 < upto + 0) s += `<circle cx="${xb}" cy="${y}" r="5" fill="#fff" stroke="${CF}" stroke-width="2"/>`;
        else if (i < rs.length - 1) s += `<circle cx="${xb}" cy="${y}" r="5" fill="#fff" stroke="${CF}" stroke-width="2" class="${fr ? 'stdot fresh' : ''}"/>`;
        if (i === 0) s += `<circle cx="${xa}" cy="${c.sy(0)}" r="5" fill="#fff" stroke="${CF}" stroke-width="2"/>`; });
      if (o.t !== undefined) { const tt = o.t, Ft = rs.reduce((a, r) => r.x <= tt ? r.F : a, F(0)); s += `<line class="tline" x1="${c.sx(tt)}" x2="${c.sx(tt)}" y1="${c.t}" y2="${c.sy(0)}"/><circle cx="${c.sx(tt)}" cy="${c.sy(fval(Ft))}" r="6" fill="#7048e8"/>` + c.txt(c.sx(tt), c.t - 3, `t = ${dec(tt, 1)}`, 'ctx b'); }
      s += c.txt(c.W - 14, c.sy(0) + 30, 'x', 'ctx b', 'end') + c.txt(c.l + 4, c.t - 3, 'F(x)', 'ctx b', 'start');
      return c.svg(s);
    }
    /* Balanza: la esperanza como punto de equilibrio */
    function balanceHTML(m, f, pre = 'bal') {
      const [x0, x1] = xRange(m), W = 640, H = 200, l = 30, r = 30, sx = x => l + (x - x0) / (x1 - x0) * (W - l - r), by = 120;
      const ang = balAng(m, f);
      let s = `<g id="${pre}-beam" style="transform-origin:${sx(f).toFixed(1)}px ${by}px;transform:rotate(${ang}deg);transition:transform .6s cubic-bezier(.3,1.4,.5,1)"><rect x="${l - 10}" y="${by - 4}" width="${W - l - r + 20}" height="8" rx="4" fill="#475569"/>`;
      m.rows.forEach(rw => { const rad = 7 + 26 * Math.sqrt(fval(rw.p)); s += `<circle cx="${sx(rw.x).toFixed(1)}" cy="${(by - 4 - rad).toFixed(1)}" r="${rad.toFixed(1)}" fill="${CP}" opacity=".9"/><text class="ctx b" fill="#fff" x="${sx(rw.x).toFixed(1)}" y="${(by - 4 - rad + 4).toFixed(1)}" text-anchor="middle" style="fill:#fff">${rw.p.d === 1 ? rw.p.n : rw.p.n + '/' + rw.p.d}</text><text class="ctx" x="${sx(rw.x).toFixed(1)}" y="${by + 22}" text-anchor="middle">${xs_(rw.x)}</text>`; });
      s += `</g><polygon id="${pre}-fulc" points="${sx(f) - 14},${by + 46} ${sx(f) + 14},${by + 46} ${sx(f)},${by + 5}" fill="${CE}"/><text id="${pre}-ft" class="ctx b" x="${sx(f)}" y="${by + 62}" text-anchor="middle" style="fill:${CE}">${dec(f, 2)}</text>`;
      return `<svg class="chs" viewBox="0 0 ${W} ${H + 36}" role="img" style="overflow:visible">${s}</svg>`;
    }
    function balMom(m, f) { let L = 0, Rr = 0; m.rows.forEach(r => { const t = (r.x - f) * fval(r.p); if (t < 0) L += -t; else Rr += t; }); return { L, R: Rr }; }
    function balAng(m, f) { const q = balMom(m, f), sc = Math.max(1e-9, m.xs[m.xs.length - 1] - m.xs[0]); return Math.max(-8, Math.min(8, (q.R - q.L) / sc * 60)).toFixed(2); }

    /* ===================== 1. Problema guiado ===================== */
    const COLS = ['#e8590c', '#1c7ed6', '#2f9e44', '#7048e8', '#e03131', '#f08c00', '#0ca678', '#d6336c', '#4263eb', '#74b816'];
    function treeSvg(m, st) {
      const ex = m.ex, L = ex.L, nl = m.outs.length, rowH = nl > 12 ? 24 : 26, H = nl * rowH + 30, W = 740, X0 = 36, colw = (W - 330) / L, nx = d => X0 + d * colw, yRow = i => 15 + (i + 0.5) * rowH;
      const nodes = {}; m.outs.forEach((o, i) => o.syms.forEach((q, d) => { const key = o.syms.slice(0, d + 1).map(z => z.s).join('|'); (nodes[key] = nodes[key] || { d: d + 1, q, par: o.syms.slice(0, d).map(z => z.s).join('|'), lo: i, hi: i }).hi = i; }));
      const ny = n => yRow((n.lo + n.hi) / 2), root = { x: nx(0), y: yRow((nl - 1) / 2) }, pos = k => k === '' ? root : { x: nx(nodes[k].d), y: ny(nodes[k]) }, list = Object.keys(nodes).filter(k => nodes[k].d <= Math.min(st, L));
      let s = ''; const nodesOfPar = {}; Object.keys(nodes).forEach(k => { nodesOfPar[nodes[k].par] = (nodesOfPar[nodes[k].par] || 0) + 1; });
      list.forEach(k => { const n = nodes[k], par = pos(n.par), me = pos(k), o = n.q, fresh = n.d === st ? 'fresh' : '', tt = nodesOfPar[n.par] > 2 ? 0.6 : 0.5, mx = par.x + (me.x - par.x) * tt + 4, my = par.y + (me.y - par.y) * tt + (me.y > par.y ? 12 : me.y < par.y ? -5 : -6);
        s += `<path class="ed ${fresh}" pathLength="1" d="M${par.x} ${par.y}L${me.x} ${me.y}" stroke="${o.c}"/><text class="ctx edl ${fresh}" x="${mx}" y="${my}" text-anchor="middle" style="fill:${o.c}">${o.p.n}/${o.p.d}</text>`; });
      s += `<circle class="nd" cx="${root.x}" cy="${root.y}" r="9" fill="#0f172a"/>`;
      list.forEach(k => { const n = nodes[k], me = pos(k), o = n.q, fresh = n.d === st ? 'fresh' : '', tx = o.t || o.s; s += `<g class="nd ${fresh}"><circle cx="${me.x}" cy="${me.y}" r="11" fill="${o.c}"/><text x="${me.x}" y="${me.y + 4}" text-anchor="middle" class="ctx b" style="fill:#fff;${tx.length > 1 ? 'font-size:10px' : ''}">${tx}</text></g>`; });
      if (st > L) m.outs.forEach((o, i) => { const y = yRow(i), x = nx(L) + 20, sel = i === S.leaf;
        s += `<g class="leaf fresh ${sel ? 'sel' : ''}" data-a="leaf" data-v="${i}" style="--d:${i * 40}ms"><rect x="${x - 6}" y="${y - 12}" width="300" height="24" rx="8" class="lrect"/><text x="${x + 4}" y="${y + 4}" class="ctx b" style="fill:#0f172a">${o.lab}</text><text x="${x + 62}" y="${y + 4}" class="ctx" style="fill:${CP}">P = ${o.pr.n}/${o.pr.d}</text><text x="${x + 190}" y="${y + 4}" class="ctx b" style="fill:${CX}">X = ${xs_(o.x)}</text></g>`; });
      return `<svg class="tree" viewBox="0 0 ${W} ${H}" role="img">${s}</svg>`;
    }
    function gridHTML(m, st) {
      const ex = m.ex, g = ex.grid, n = g.n, pal = {}; m.xs.forEach((x, i) => pal[x] = COLS[i % 10]); let h = `<div class="dgrid ${n > 6 ? 'sm' : ''}" style="grid-template-columns:30px repeat(${n},1fr);${n > 6 ? 'max-width:560px' : ''}"><div class="dg-h"></div>`;
      for (let b = 1; b <= n; b++) h += `<div class="dg-h">${b}</div>`;
      for (let a = 1; a <= n; a++) { h += `<div class="dg-h">${a}</div>`; for (let b = 1; b <= n; b++) { if (g.skipEq && a === b) { h += '<div class="dg-c skip">—</div>'; continue; } const x = ex.xf([a, b]), on = S.hx === x; h += `<div class="dg-c ${st > 1 ? 'col' : ''} ${on ? 'on' : ''} ${S.hx !== null && !on ? 'dim' : ''}" style="${st > 1 ? `background:${pal[x]};` : ''}--i:${(a - 1) * n + b - 1}" data-a="hx" data-v="${x}">${st > 1 ? x : `${a},${b}`}</div>`; } }
      return h + `</div><div class="small text-muted mt-1">Filas: ${g.rowL} · columnas: ${g.colL}. Cada celda es un resultado con probabilidad $\\frac{1}{${m.outs.length}}$.${g.skipEq ? ' La diagonal (a = b) no existe: no se puede sacar la misma etiqueta dos veces.' : ''}</div>`;
    }
    function pqCalc(m, mode, xv) {
      const rs = m.rows, i = rs.findIndex(r => r.x === xv), a = rs[i], xa = xs_(xv), pv = i > 0 ? rs[i - 1] : null, Fp = pv ? pv.F : F(0), xp = pv ? xs_(pv.x) : '';
      const inc = rs.filter(r => mode === 'le' ? r.x <= xv : mode === 'lt' ? r.x < xv : mode === 'ge' ? r.x >= xv : mode === 'gt' ? r.x > xv : r.x === xv), pr = sumF(inc.map(r => r.p));
      const tex = { le: `P(X\\le ${xa})`, lt: `P(X<${xa})`, ge: `P(X\\ge ${xa})`, gt: `P(X>${xa})`, eq: `P(X=${xa})` }[mode];
      const via = { le: `F(${xa})=${ftx(a.F)}`, lt: pv ? `F(${xp})=${ftx(Fp)}` : '0', ge: `1-P(X<${xa})=1-${pv ? `F(${xp})` : '0'}=1-${ftx(Fp)}=${ftx(pr)}`, gt: `1-F(${xa})=1-${ftx(a.F)}=${ftx(pr)}`, eq: `F(${xa})-${pv ? `F(${xp})` : '0'}=${ftx(a.F)}-${ftx(Fp)}=${ftx(pr)}` }[mode];
      return { inc, pr, tex, via, txt: { le: 'a lo más', lt: 'menos de', ge: 'al menos', gt: 'más de', eq: 'exactamente' }[mode], xa };
    }
    const dotsOf = ex => ex.kind === 'grid' ? 2 : ex.L + 1;
    const NS = [() => 3, m => dotsOf(m.ex), () => 3, m => m.rows.length, () => 3, m => m.rows.length + 1, m => m.ex.pq.length, m => m.rows.length + 1, () => 5, () => 1];
    const STEPS = [
      { t: 'Enunciado y V.A.', ic: 'bi-file-text', c: CG, r: (m, st) => { const ex = m.ex;
          return `<div class="row g-3"><div class="col-lg-7"><div class="enun" data-st="${st}">${ex.enun}</div><div class="small text-muted mt-2"><span class="hl hl-e">&nbsp;experimento&nbsp;</span> <span class="hl hl-v">&nbsp;variable aleatoria&nbsp;</span> <span class="hl hl-q">&nbsp;lo que se pide&nbsp;</span></div></div><div class="col-lg-5">`
            + rv(0, st, stp(1, CP, 'Experimento aleatorio', ex.exp))
            + (st > 1 ? rv(1, st, stp(2, CX, 'Variable aleatoria X', `<b>V.A.</b> = función que asigna un <b>número</b> a cada resultado del experimento: $X:\\Omega\\toℝ$.<br>${ex.va}`)) : '')
            + (st > 2 ? rv(2, st, stp(3, CE, '¿Qué se va a calcular?', '<ol class="mb-0">' + ex.asks.map(a => `<li>${a}</li>`).join('') + '</ol><div class="small mt-1 text-muted">Orden de trabajo: árbol → espacio muestral Ω → agrupar → FDP → acumulada → E(X) → σ.</div>')) : '') + '</div></div>'; } },
      { t: 'Árbol / espacio muestral', ic: 'bi-diagram-3-fill', c: CP, r: (m, st) => { const ex = m.ex;
          if (ex.kind === 'grid') return `<div class="row g-3"><div class="col-lg-6">${gridHTML(m, st)}</div><div class="col-lg-6">`
            + rv(0, st, stp(1, CP, 'Espacio muestral Ω', ex.grid.t1))
            + (st > 1 ? rv(1, st, stp(2, CX, `Se colorea según ${ex.grid.rule}`, `${ex.grid.t2}<div class="stchips mt-2">${m.rows.map((r, i) => `<button class="${S.hx === r.x ? 'on' : ''}" style="background:${COLS[i % 10]};color:#fff" data-a="hx" data-v="${r.x}">X=${r.x}: ${r.n} celdas</button>`).join('')}</div>`)) : '') + '</div></div>';
          const L = ex.L, o = m.outs[S.leaf] || m.outs[0], lvTxt = () => {
            const pres = []; m.outs.forEach(q => { if (q.syms.length >= st) { const p = q.syms.slice(0, st - 1).map(z => z.s), k = p.join('|'); if (!pres.some(z => z.k === k)) pres.push({ k, p }); } });
            const opsOf = p => ex.br(p, ex).filter(q => q.p.n > 0), opTxt = op => op.map(q => `<b style="color:${q.c}">${q.t || q.s}</b> (${q.n}, probabilidad ${fi(ftx(q.p))})`).join(', ');
            if (ex.cond && st > 1) return `<b>Nivel ${st}:</b> las probabilidades ahora son <b>condicionales</b>: dependen de lo que ya se sacó (sin remplazo).<ul class="mb-1">${pres.map(z => { const prev = ex.br(z.p.slice(0, -1), ex).find(q => q.s === z.p[z.p.length - 1]); return `<li>Si salió <b>${prev.n}</b>: ${opsOf(z.p).map(q => `P(${q.n}) = ${fi(ftx(q.p))}`).join('; ')} (suman 1)</li>`; }).join('')}</ul>`;
            const op = opsOf(pres[0].p), head = ex.lev ? `<b>Nivel ${st}: ${ex.lev[st - 1]}.</b> ` : `<b>Nivel ${st}:</b> ${st === 1 ? 'se parte del inicio' : 'se abre cada rama otra vez'} con las opciones `;
            return `${head}${ex.lev ? 'Opciones: ' : ''}${opTxt(op)}. Las ramas que salen de un mismo nodo <b>suman 1</b>: $${op.map(q => ftx(q.p)).join('+')}=1$.${ex.stop && st > 1 ? ' <i>Si acierta (A), esa rama termina: ya no se lanza más.</i>' : ''}`; };
          const txtL = st <= L ? lvTxt() : '';
          return `<div class="row g-3"><div class="col-lg-8"><div class="tree-wrap">${treeSvg(m, st)}</div></div><div class="col-lg-4">`
            + (st <= L ? rv(0, 1, stp(st, CP, `Nivel ${st} de ${L}`, txtL)) : rv(0, 1, stp('Ω', CP, 'Cada trayectoria es un resultado', `Al final hay <b>${m.outs.length}</b> hojas (resultados)${ex.treeNote ? '. ' + ex.treeNote : ''}. Por la <b>regla del producto</b> (intersección de eventos independientes) la probabilidad de cada hoja es el producto de sus ramas${ex.cond ? ' (aquí con <b>probabilidades condicionales</b>: ' + (ex.id === 'med2' ? '$P(E\\cap P)=P(E)\\cdot P(P\\mid E)$' : '$P(A\\cap B)=P(A)\\cdot P(B\\mid A)$') + ')' : ''}. <i>Toca una hoja:</i><div class="my-2 p-2 rounded" style="background:#fff4e6"><b>${o.lab}</b>: ${fd(`P(${o.lab})=${o.parts.map(ftx).join('\\cdot ')}`)}${fd(`=${ftx(o.pr)}\\qquad X=${xs_(o.x)}`)}</div>`))) + '</div></div>'; } },
      { t: 'Ω → X (dominio y rango)', ic: 'bi-arrow-left-right', c: CX, r: (m, st) => { const ex = m.ex, tall = m.outs.length > 12;
          const head = `<tr><th>#</th><th>Resultado ω</th><th>P(ω)</th>${st > 1 ? '<th></th><th>X(ω)</th>' : ''}</tr>`;
          const body = m.outs.map((o, i) => `<tr class="${S.leaf === i ? 'cur' : ''}" data-a="leaf" data-v="${i}" style="--i:${i}"><td>${i + 1}</td><td><b>${ex.kind === 'grid' ? '(' + o.lab + ')' : o.lab}</b></td><td>${fi(o.parts.map(ftx).join('\\cdot ') + '=' + ftx(o.pr))}</td>${st > 1 ? `<td class="arr">→</td><td><b style="color:${CX}">${xs_(o.x)}</b></td>` : ''}</tr>`).join('');
          return `<div class="row g-3"><div class="col-lg-7"><div class="omega ${tall ? 'tall' : ''}"><table class="ntb ot">${head}${body}</table></div></div><div class="col-lg-5">`
            + rv(0, st, stp(1, CP, 'Espacio muestral Ω', `Ω tiene <b>${m.outs.length}</b> resultados. Comprobación: la suma de sus probabilidades debe ser 1: ${fd(`\\sum P(\\omega)=${m.outs.length}\\cdot ${ftx(m.outs[0].pr)}=${ftx(sumF(m.outs.map(o => o.pr)))}`)}`))
            + (st > 1 ? rv(1, st, stp(2, CX, 'Se aplica la regla de X', `<b>${ex.rule}</b><br>X «traduce» cada resultado a un número: el <b>dominio</b> es Ω y el <b>rango</b> son los valores que X puede tomar.`)) : '')
            + (st > 2 ? rv(2, st, stp(3, CE, 'Dominio y rango', `<b>Dominio:</b> Ω, con ${m.outs.length} elementos.<br><b>Rango:</b> $R_X=\\{${m.xs.map(xs_).join(',\\ ')}\\}$, con ${m.xs.length} valores.<br><span class="text-muted small">Varios resultados comparten el mismo valor de X; por eso se <b>agrupan</b> en el siguiente paso.</span>`)) : '') + '</div></div>'; } },
      { t: 'Agrupar y sumar', ic: 'bi-collection', c: CP, r: (m, st) => { const ex = m.ex;
          const cards = m.rows.map((r, i) => { if (i >= st) return ''; const same = r.g.every(o => fcmp(o.pr, r.g[0].pr) === 0), pr0 = r.g[0].pr, tot0 = F(r.n * pr0.n, pr0.d);
            const unre = `\\frac{${r.n * pr0.n}}{${pr0.d}}`, calc = r.n === 1 ? `${ftx(pr0)}` : (r.n <= 2 ? r.g.map(o => ftx(o.pr)).join('+') + '=' : `${r.n}\\cdot ${ftx(pr0)}=`) + (r.n === 1 ? '' : unre + (tot0.d === pr0.d && tot0.n === r.n * pr0.n ? '' : '=' + ftx(tot0)));
            return rv(i, st, `<div class="grp" style="--c:${COLS[i % 10]}"><div class="grp-h"><span class="badge-x" style="background:${COLS[i % 10]}">X = ${xs_(r.x)}</span><span class="small">${r.n} resultado${r.n > 1 ? 's' : ''}</span></div><div class="grp-ch">${r.g.slice(0, 14).map(o => `<span class="chp">${ex.kind === 'grid' ? '(' + o.lab + ')' : o.lab}</span>`).join('')}${r.g.length > 14 ? '<span class="chp">…</span>' : ''}</div>${fd(`P(X=${xs_(r.x)})=${calc}`)}${ex.sym ? `<div class="small text-muted">Patrón: ${fi(ex.sym(r.x, m))}</div>` : ''}</div>`); }).join('');
          return `<div class="intro-box mb-2"><b><i class="bi bi-lightbulb-fill text-warning me-1"></i>Idea:</b> $P(X=x)$ es la suma de las probabilidades de <b>todos</b> los resultados de Ω que tienen ese valor de X. Avanza para ver cada valor.</div><div class="grp-wrap">${cards}</div>${st >= m.rows.length ? `<div class="mt-2">${rv(0, 1, stp('✓', CG, 'Comprobación', fd(m.rows.map(r => overTx(r.p, m.D)).join('+') + '=' + overTx(m.sum, m.D) + '=1') + 'Las probabilidades de todos los grupos suman 1: se usó todo el espacio muestral.'))}</div>` : ''}`; } },
      { t: 'La FDP', ic: 'bi-bar-chart-fill', c: CP, r: (m, st) => { const ex = m.ex, D = m.D;
          const tbl = `<table class="ntb ft"><tr><th>x</th><th>p(x)=P(X=x)</th><th>decimal</th></tr>${m.rows.map((r, i) => `<tr style="--i:${i}"><td><b style="color:${CX}">${xs_(r.x)}</b></td><td>${pU(r.p, D)}</td><td>${decT(r.p, DEC)}</td></tr>`).join('')}<tr class="cur"><td><b>Σ</b></td><td>${fi(ftx(m.sum))}</td><td>${decT(m.sum, DEC)}</td></tr></table>`;
          const cases = casesHTML('f(x)=', ex.id === 'ber' ? [['0.40', 'x=0'], ['0.60', 'x=1'], ['0', '\\text{otro caso}']] : [...m.rows.map(r => [ftx(r.p), `x=${xs_(r.x)}`]), ['0', '\\text{otro caso}']]);
          return `<div class="row g-3"><div class="col-lg-5">${tbl}${st > 2 ? rv(2, st, cases) : ''}</div><div class="col-lg-7">`
            + (st === 1 ? rv(0, st, stp(1, CP, 'Tabla de la FDP', 'La <b>función de distribución de probabilidad</b> lista cada valor $x$ del rango con su probabilidad $p(x)=P(X=x)$. Es la tabla del paso anterior, ya ordenada.')) : '')
            + (st >= 2 ? `<div class="rv ${st === 2 ? 'fresh' : ''}">${stemChart(m, { fresh: st === 2 })}<div class="small text-muted text-center">Gráfica de la FDP: una barra por cada valor de X, con altura $p(x)$.</div></div>` : '')
            + (st > 2 ? rv(2, st, stp(3, CG, 'Condición necesaria y suficiente', `<span class="cond y">✓ 0 ≤ p(x) ≤ 1 para todo x</span><span class="cond y">✓ Σ p(x) = 1</span>${fd(m.rows.map(r => overTx(r.p, D)).join('+') + '=' + overTx(m.sum, D) + '=1')}Una tabla es una FDP <b>si y solo si</b> cumple las dos condiciones.`)) : '') + '</div></div>'; } },
      { t: 'FDP acumulada', ic: 'bi-graph-up-arrow', c: CF, r: (m, st) => { const rs = m.rows, D = m.D, n = rs.length;
          const tbl = `<table class="ntb ft"><tr><th>x</th><th>p(x)</th><th>F(x)=P(X≤x)</th></tr>${rs.map((r, i) => i >= st ? '' : `<tr class="${i === st - 1 ? 'cur' : ''}" style="--i:${i}"><td><b style="color:${CX}">${xs_(r.x)}</b></td><td>${fi(ftx(r.p))}</td><td>${fi(i === 0 ? ftx(r.F) : rs.slice(0, i + 1).map(q => overTx(q.p, D)).join('+') + '=' + ftx(r.F))}</td></tr>`).join('')}</table>`;
          const pw = casesHTML('F(x)=', [['0', `x<${xs_(rs[0].x)}`], ...rs.map((r, i) => [ftx(r.F), `${xs_(r.x)}\\le x${i < n - 1 ? `<${xs_(rs[i + 1].x)}` : ''}`])]);
          return `<div class="row g-3"><div class="col-lg-6">${tbl}${st > n ? rv(n, st, pw) : ''}</div><div class="col-lg-6">${rv(0, 1, stairChart(m, { upto: Math.min(st, n), fresh: true }))}`
            + (st <= n ? rv(0, 1, stp(st, CF, `Acumular hasta x = ${xs_(rs[st - 1].x)}`, `$F(${xs_(rs[st - 1].x)})=P(X\\le ${xs_(rs[st - 1].x)})$: suma de todas las $p(x)$ con $x\\le ${xs_(rs[st - 1].x)}$.`)) : rv(0, 1, stp('✓', CF, 'Escalera', `$F$ es <b>escalonada</b>: salta en cada valor de X una cantidad igual a $p(x)$, nunca baja, empieza en 0 y termina en 1. Punto lleno = incluido; punto vacío = no incluido.`))) + '</div></div>'; } },
      { t: 'Probabilidades pedidas', ic: 'bi-question-circle-fill', c: '#1098ad', r: (m, st) => m.ex.pq.map((q, i) => { if (i >= st) return ''; const c = pqCalc(m, q[0], q[1]);
          return rv(i, st, `<div class="row g-3 mb-2"><div class="col-lg-5">${stemChart(m, { inc: c.inc.map(r => r.x) })}</div><div class="col-lg-7">${stp(i + 1, '#1098ad', `Probabilidad de que X sea ${c.txt} ${c.xa}`, `${fd(c.tex)}<div class="small mb-1"><b>1.</b> Valores que cumplen: ${c.inc.length ? c.inc.map(r => `<span class="chp">${xs_(r.x)}</span>`).join('') : '<i>ninguno</i>'}</div><div class="small"><b>2.</b> Se suman sus p(x):</div>${fd(`${c.tex}=${c.inc.length > 1 ? sgnJoin(c.inc.map(r => ftx(r.p))) + '=' : ''}${colF(ftx(c.pr), '#1098ad')}`)}<div class="small"><b>3.</b> Atajo con la acumulada:</div>${fd(c.via)}`)}</div></div>`); }).join('') },
      { t: 'Esperanza E(X)', ic: 'bi-bullseye', c: CE, r: (m, st) => { const rs = m.rows, D = m.D, n = rs.length;
          const tbl = `<table class="ntb ft"><tr><th>x</th><th>p(x)</th><th>x · p(x)</th></tr>${rs.map((r, i) => i >= st ? '' : `<tr class="${i === st - 1 ? 'cur' : ''}" style="--i:${i}"><td><b style="color:${CX}">${xs_(r.x)}</b></td><td>${pU(r.p, D)}</td><td>${fi(`${xs_(r.x)}\\cdot ${overTx(r.p, D)}=` + overTx(r.xp, D))}</td></tr>`).join('')}${st > n ? `<tr class="cur"><td><b>Σ</b></td><td>${fi(ftx(m.sum))}</td><td>${fi(`\\frac{${rs.reduce((a, r) => a + fover(r.xp, D), 0)}}{${D}}`)}</td></tr>` : ''}</table>`;
          const tot = rs.reduce((a, r) => a + fover(r.xp, D), 0);
          return `<div class="row g-3"><div class="col-lg-6">${tbl}</div><div class="col-lg-6">`
            + (st <= n ? rv(0, 1, stp(st, CE, 'Multiplicar cada valor por su probabilidad', `${fd(`${xs_(rs[st - 1].x)}\\cdot ${ftx(rs[st - 1].p)}=${overTx(rs[st - 1].xp, D)}`)}Cada valor «pesa» según qué tan probable es.`))
              : rv(0, 1, stp('μ', CE, 'Sumar todos los productos', `${fd(`E(X)=\\sum x\\,p(x)=${sgnJoin(rs.map(r => overTx(r.xp, D)))}=\\frac{${tot}}{${D}}=${colF(ftx(m.E), CE)}`)}<span class="kpi-row">${kpi('E(X) = μ', ftx(m.E) === String(m.E.n) ? m.E.n : `${m.E.n}/${m.E.d}`, CE)}${kpi('decimal', decT(m.E, DEC), CX, 1)}</span><div class="mt-2">${balanceHTML(m, fval(m.E), 'lb')}</div><div class="small text-muted">μ es el <b>punto de equilibrio</b> de la distribución: la balanza queda horizontal justo ahí.</div>`)) ) + '</div></div>'; } },
      { t: 'Varianza y σ', ic: 'bi-arrows-expand', c: CS, r: (m, st) => { const rs = m.rows, D = m.D, E = m.E, mu2 = fmul(E, E), D2 = lcm(m.E2.d, mu2.d);
          const tbl = `<table class="ntb ft"><tr><th>x</th><th>p(x)</th><th>x²</th><th>x² · p(x)</th></tr>${rs.map((r, i) => `<tr style="--i:${i}"><td><b style="color:${CX}">${xs_(r.x)}</b></td><td>${pU(r.p, D)}</td><td>${r.x * r.x}</td><td>${fi(overTx(r.x2p, D))}</td></tr>`).join('')}<tr class="cur"><td><b>Σ</b></td><td>${fi(ftx(m.sum))}</td><td></td><td>${fi(ftx(m.E2))}</td></tr></table>`;
          let r = rv(0, st, stp(1, CS, 'Columna x² · p(x) y E(X²)', `${fd(`E(X^2)=\\sum x^2\\,p(x)=${ftx(m.E2)}`)}Se eleva al cuadrado <b>x</b> (no p(x)) y se multiplica por su probabilidad.`));
          if (st > 1) r += rv(1, st, stp(2, CE, 'Cuadrado de la media', fd(`\\mu^2=\\left(${ftx(E)}\\right)^2=${ftx(mu2)}`)));
          if (st > 2 && m.E2.d === 1 && mu2.d === 1) r += rv(2, st, stp(3, CS, 'Varianza: σ² = E(X²) − μ²', fd(`\\sigma^2=${m.E2.n}-${mu2.n}=${colF(String(m.V.n), CS)}`)));
          else if (st > 2) { const a = fover(m.E2, D2), b = fover(mu2, D2), diff = F(a - b, D2);
            r += rv(2, st, stp(3, CS, 'Varianza: σ² = E(X²) − μ²', `${fd(`\\sigma^2=${ftx(m.E2)}-${ftx(mu2)}`)}` + (m.E2.d === mu2.d ? '' : `<div class="small mb-1">Para restar se busca el <b>común denominador (MCD)</b> = ${D2}:</div>${fd(`${ftx(m.E2)}=\\frac{${m.E2.n}\\cdot ${D2 / m.E2.d}}{${m.E2.d}\\cdot ${D2 / m.E2.d}}=\\frac{${a}}{${D2}}\\qquad ${ftx(mu2)}=\\frac{${mu2.n}\\cdot ${D2 / mu2.d}}{${mu2.d}\\cdot ${D2 / mu2.d}}=\\frac{${b}}{${D2}}`)}`) + fd(`\\sigma^2=\\frac{${a}-${b}}{${D2}}=\\frac{${a - b}}{${D2}}` + (fcmp(diff, F(a - b, D2)) === 0 && (diff.d !== D2) ? `=${ftx(diff)}` : '') + `=${colF(decT(m.V, DEC), CS)}`))); }
          if (st > 3) r += rv(3, st, stp(4, CS, 'Desviación estándar: σ = √σ²', `${fd(`\\sigma=\\sqrt{${ftx(m.V)}}\\approx ${colF(dec(m.sd, DEC), CS)}`)}Tiene las mismas unidades que X; la varianza, unidades al cuadrado.`));
          if (st > 4) { const chk = m.rows.reduce((a, q) => a + Math.pow(q.x - fval(E), 2) * fval(q.p), 0); r += rv(4, st, stp('✓', CG, 'Verificación por la definición', `${fd(`\\sigma^2=\\sum (x-\\mu)^2\\,p(x)\\approx ${dec(chk, DEC)}`)}<span class="ok-t">Coincide con ${decT(m.V, DEC)} ✓</span> (la fórmula corta $E(X^2)-\\mu^2$ equivale a la definición).`)); }
          return `<div class="row g-3"><div class="col-lg-6">${tbl}</div><div class="col-lg-6">${r}</div></div>`; } },
      { t: 'Resumen y práctica', ic: 'bi-check2-circle', c: CG, r: (m, st) => { const ex = m.ex, k = S.ex;
          const qa = quizOf(m); return `<div class="row g-3"><div class="col-lg-6"><div class="res-box mb-2">${fi(`E(X)=${ftx(m.E)}`)} &nbsp; ${fi(`\\sigma^2=${ftx(m.V)}`)} &nbsp; ${fi(`\\sigma\\approx ${dec(m.sd, DEC)}`)}</div>`
            + `<span class="kpi-row">${kpi('n(Ω)', m.outs.length, CP)}${kpi('valores de X', m.xs.length, CX, 1)}${kpi('μ', decT(m.E, DEC), CE, 2)}${kpi('σ', dec(m.sd, DEC), CS, 3)}</span>`
            + `<div class="tip-box s-ok mt-3"><b><i class="bi bi-chat-square-text-fill me-1"></i>Interpretación.</b> ${ex.interp(m)}</div><div class="mt-3"><button class="btn btn-sm btn-warning rounded-pill fw-bold" data-man="fdp"><i class="bi bi-book-half me-1"></i>Abrir en el Manual</button> <button class="btn btn-sm btn-outline-dark rounded-pill" data-a="go" data-v="s5"><i class="bi bi-sliders me-1"></i>Explorar esperanza</button></div></div>`
            + `<div class="col-lg-6"><div class="fw-bold mb-2"><i class="bi bi-patch-question-fill text-warning me-1"></i>Comprueba lo aprendido</div>${qa}</div></div>`; } }
    ];
    /* Preguntas automáticas por ejemplo */
    function quizOf(m) {
      const rs = m.rows, kk = Math.min(rs.length - 1, Math.max(1, Math.floor(rs.length / 2))), a = rs[kk], key0 = S.ex + ':' + a.x;
      const items = [];
      const prG = rs.filter(r => r.x >= a.x).reduce((s, r) => fadd(s, r.p), F(0)), prGt = rs.filter(r => r.x > a.x).reduce((s, r) => fadd(s, r.p), F(0)), prL = a.F;
      items.push({ k: key0 + 'q1', q: `¿Cuánto vale ${fi(`P(X\\ge ${xs_(a.x)})`)}?`, ok: prG, opts: [prG, prGt, prL, a.p] });
      const avg = F(rs.reduce((s, r) => s + r.x, 0), rs.length), mode = rs.reduce((b, r) => fcmp(r.p, b.p) > 0 ? r : b, rs[0]);
      items.push({ k: S.ex + ':q2', q: `¿Cuál es ${fi('E(X)')}?`, ok: m.E, opts: [m.E, avg, fint(mode.x), fadd(m.E, F(1))], num: true });
      return items.map((it, qi) => { const seen = [], opts = []; it.opts.forEach(f => { if (!seen.some(g => fcmp(g, f) === 0)) { seen.push(f); opts.push(f); } });
        const order = opts.map((f, i) => ({ f, i })).sort((x, y) => ((x.i * 7 + qi * 3 + S.ex) % 5) - ((y.i * 7 + qi * 3 + S.ex) % 5)), got = S.ans[it.k];
        return `<div class="qz mb-3"><div class="mb-1">${qi + 1}. ${it.q}</div><div class="d-flex flex-wrap gap-2">${order.map(o => { const ok = fcmp(o.f, it.ok) === 0, sel = got !== undefined && got === o.i; return `<button class="btn btn-sm ${got === undefined ? 'btn-outline-primary' : ok ? 'btn-success' : sel ? 'btn-danger' : 'btn-outline-secondary'} rounded-pill" ${got !== undefined ? 'disabled' : ''} data-a="qz" data-k="${it.k}" data-v="${o.i}">${fi(ftx(o.f))}</button>`; }).join('')}</div>${got !== undefined ? `<div class="small mt-1 ${fcmp(opts[got], it.ok) === 0 ? 'ok-t' : 'no-t'}">${fcmp(opts[got], it.ok) === 0 ? '¡Correcto!' : 'Revisa: la respuesta correcta es ' + fi(ftx(it.ok)) + (qi === 1 ? ' (el promedio simple de los valores no es la esperanza: hay que ponderar con p(x)).' : ' (suma las p(x) que cumplen la condición).')}</div>` : ''}</div>`; }).join('');
    }
    ACT.qz = el => { const m = M, items = null; S.ans[el.dataset.k] = +el.dataset.v; labR(); };
    function labR() {
      const m = M = refreshM(), ex = m.ex, st = STEPS[S.step], ns = NS[S.step](m);
      const cur = $('#lab-cur'); if (cur) cur.textContent = `${ex.num}. ${ex.ico} ${ex.tit}${S.all ? ' · proceso completo' : ` · paso ${S.step + 1} de ${STEPS.length}`}`;
      S.stage = Math.max(1, Math.min(S.stage, ns));
      $('#lab-par').innerHTML = ex.par ? `<div class="d-flex flex-wrap gap-2 align-items-center mb-2"><b class="small">${ex.parLab || 'Probabilidad de morir p ='}</b><div class="stchips">${(ex.parOpts || [F(1, 5), F(1, 4), F(1, 3), F(1, 2), F(2, 3)]).map(f => `<button class="${fcmp(ex.par.p, f) === 0 ? 'on' : ''}" data-a="setp" data-n="${f.n}" data-d="${f.d}">${f.n}/${f.d}</button>`).join('')}</div><span class="small text-muted">(el árbol y la tabla se recalculan)</span></div>` : '';
      $('#lab-dots').innerHTML = STEPS.map((s, i) => `<button class="mm-dot ${i === S.step ? 'on' : i < S.step ? 'done' : ''}" style="--c:${s.c}" data-a="step" data-v="${i}" title="${s.t}">${i + 1}</button>`).join('') + `<span class="ms-2 fw-bold" style="color:${st.c}"><i class="bi ${st.ic} me-1"></i>${st.t}</span><span class="small text-muted ms-2">${ns > 1 ? `etapa ${S.stage}/${ns}` : ''}</span>`;
      $('#lab-nav').classList.toggle('d-none', !!S.all); $('#lab-all').innerHTML = S.all ? '<i class="bi bi-list-ol me-1"></i>Volver al paso a paso' : '<i class="bi bi-layout-text-sidebar-reverse me-1"></i>Ver todo el proceso';
      if (S.all) { $('#lab-dots').innerHTML = `<span class="fw-bold fs-5"><i class="bi bi-layout-text-sidebar-reverse me-1"></i>Proceso completo · ${ex.ico} ${ex.tit}</span><span class="small text-muted ms-2">${STEPS.length} pasos en una sola vista</span>`;
        $('#lab-body').innerHTML = `<div class="allidx mb-3">${STEPS.map((q, i) => `<a href="#allst${i}" class="allchip" style="--c:${q.c}"><b>${i + 1}</b> ${q.t}</a>`).join('')}</div>` + STEPS.map((q, i) => `<div class="allst" id="allst${i}" style="--c:${q.c}"><div class="allst-h"><span class="sn">${i + 1}</span><i class="bi ${q.ic}"></i> ${q.t}</div>${q.r(m, NS[i](m))}</div>`).join(''); math($('#lab-body')); return; }
      $('#lab-body').innerHTML = st.r(m, S.stage); math($('#lab-body'));
      $('#lab-prev').disabled = S.step === 0 && S.stage === 1; const last = S.step === STEPS.length - 1 && S.stage >= ns; $('#lab-next').disabled = last;
      $('#lab-next').innerHTML = last ? 'Fin' : (S.stage < ns ? 'Siguiente <i class="bi bi-chevron-right"></i>' : 'Siguiente paso <i class="bi bi-chevron-double-right"></i>');
    }
    const labNext = () => { const ns = NS[S.step](M); if (S.stage < ns) S.stage++; else if (S.step < STEPS.length - 1) { S.step++; S.stage = 1; S.hx = null; } else { labStop(); return; } labR(); };
    const labPrev = () => { if (S.stage > 1) S.stage--; else if (S.step > 0) { S.step--; S.stage = NS[S.step](M); } labR(); };
    function labStop() { if (S.timer) { clearInterval(S.timer); S.timer = null; } const b = $('#lab-play'); if (b) b.innerHTML = '<i class="bi bi-play-fill me-1"></i>Reproducir'; }
    ACT.all = () => { labStop(); S.all = !S.all; labR(); const lab = $('#lab'); if (lab) lab.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    ACT.next = labNext; ACT.prev = labPrev;
    ACT.play = () => { if (S.timer) { labStop(); return; } $('#lab-play').innerHTML = '<i class="bi bi-pause-fill me-1"></i>Pausa'; if (S.step === STEPS.length - 1 && S.stage >= NS[S.step](M)) { S.step = 0; S.stage = 1; labR(); } S.timer = setInterval(() => { const last = S.step === STEPS.length - 1 && S.stage >= NS[S.step](M); if (last) { labStop(); return; } labNext(); }, 2000); };
    ACT.step = el => { labStop(); S.step = +el.dataset.v; S.stage = 1; S.hx = null; labR(); };
    ACT.leaf = el => { S.leaf = +el.dataset.v; labR(); };
    ACT.hx = el => { const x = +el.dataset.v; S.hx = S.hx === x ? null : x; labR(); };
    ACT.setp = el => { EXS[S.ex].par.p = F(+el.dataset.n, +el.dataset.d); S.ans = {}; renderAll(); };
    ACT.ex = el => { labStop(); S.ex = +el.dataset.v; S.step = 0; S.stage = 1; S.leaf = 0; S.hx = null; renderAll();
      /* verificación 107: el procedimiento está en la misma página (sin modal) */ };
    function exCards() {
      /* checklist.json, verificación 107: un solo selector (lista desplegable con optgroups «Hoja de ejercicios», «Extras» y
         «Ejemplos del cuaderno», con el ícono y el título de cada problema) y botones Anterior/Siguiente en la misma fila.
         Al elegir un problema se ajusta toda la hoja; el procedimiento se muestra en la página (ya no en un modal). */
      const NV = ['', 'Básico', 'Intermedio', 'Avanzado'], LVC = ['', '#2f9e44', '#f08c00', '#e03131'];
      const GI = { 'Hoja de ejercicios': '📒', 'Extras': '✨', 'Ejemplos del cuaderno': '📘' };
      const grupos = []; EXS.forEach((e, i) => { let g = grupos[grupos.length - 1]; if (!g || g.n !== e.grp) grupos.push(g = { n: e.grp, o: [] }); g.o.push(`<option value="${i}"${S.ex === i ? ' selected' : ''}>${e.num}. ${e.ico} ${e.tit} · ${NV[e.lv]}</option>`); });
      const ex = EXS[S.ex];
      $('#ex-cards').innerHTML = `<div class="exsel-row"><button type="button" class="btn btn-outline-dark rounded-pill exsel-nav" data-a="exGo" data-v="-1" ${S.ex === 0 ? 'disabled' : ''} aria-label="Problema anterior"><i class="bi bi-chevron-left"></i><span class="d-none d-sm-inline ms-1">Anterior</span></button>`
        + `<label class="visually-hidden" for="ex-sel">Elegir problema</label><select class="form-select exsel-sel" id="ex-sel">${grupos.map(g => `<optgroup label="${GI[g.n] || ''} ${g.n}">${g.o.join('')}</optgroup>`).join('')}</select>`
        + `<button type="button" class="btn btn-dark rounded-pill exsel-nav" data-a="exGo" data-v="1" ${S.ex === EXS.length - 1 ? 'disabled' : ''} aria-label="Problema siguiente"><span class="d-none d-sm-inline me-1">Siguiente</span><i class="bi bi-chevron-right"></i></button></div>`
        + `<div class="exsel-info"><span class="exsel-num" style="--c:${LVC[ex.lv]}">${ex.num}</span><span>${GI[ex.grp] || ''} ${ex.grp} · <b style="color:${LVC[ex.lv]}">${NV[ex.lv]}</b> · problema ${ex.num} de ${EXS.length}</span></div>`;
      $('#ex-sel').addEventListener('change', e => ACT.ex({ dataset: { v: e.target.value } }));
      const vis = $('#ex-vis'); if (vis) { vis.innerHTML = exVis(ex); math(vis); }
    }
    /* Apoyo visual del problema (verificación 107): qué ocurre en el experimento, cuántos resultados hay y qué regla define a X */
    function exVis(ex) {
      const chip = q => `<span class="xv-op"><span class="xv-b" style="background:${q.c || '#64748b'}">${q.s}</span><span class="xv-t">${q.t || q.n || q.s}<br><small>$${ftx(q.p)}$</small></span></span>`;
      let cuerpo = '', nota = '';
      if (ex.kind === 'grid') {
        const n = ex.grid.n, cara = k => `<span class="xv-cara">${k}</span>`, caras = Array.from({ length: n }, (_, k) => cara(k + 1)).join('');
        const tot = ex.grid.skipEq ? n * (n - 1) : n * n;
        cuerpo = `<div class="xv-fila"><div class="xv-caja"><div class="xv-cab">${ex.grid.rowL || '1.º'}</div><div class="xv-caras">${caras}</div></div><span class="xv-x">×</span><div class="xv-caja"><div class="xv-cab">${ex.grid.colL || '2.º'}</div><div class="xv-caras">${caras}</div></div><span class="xv-x">=</span><div class="xv-tot"><b>${tot}</b><small>pares${ex.grid.skipEq ? ' (sin repetir)' : ''}</small></div></div>`;
      } else if (ex.L === 1 && ex.cuad) {
        cuerpo = `<div class="xv-cab mb-1">Valores de X que da la tabla</div><div class="xv-ops">${ex.br([], ex).map(chip).join('')}</div>`;
        nota = 'Aquí no hay árbol: la FDP ya viene dada y se trabaja con sus valores.';
      } else {
        const op = ex.br([], ex).filter(q => q.p.n > 0), L = ex.L || 1, niveles = ex.cond ? 1 : Math.min(L, 4);
        const caja = k => `<div class="xv-caja"><div class="xv-cab">${ex.lev ? ex.lev[k] : (L === 1 ? 'Un ensayo' : `Ensayo ${k + 1}`)}</div><div class="xv-ops">${op.map(chip).join('')}</div></div>`;
        cuerpo = `<div class="xv-fila">${Array.from({ length: niveles }, (_, k) => caja(k)).join('<span class="xv-x">×</span>')}${ex.cond && L > 1 ? `<span class="xv-x">→</span><div class="xv-tot"><b>${L}</b><small>extracciones</small></div>` : ''}</div>`;
        if (ex.cond) nota = 'Sin remplazo: después de la primera extracción las probabilidades cambian (son condicionales).';
        else if (ex.stop) nota = 'El experimento se detiene en cuanto ocurre el resultado que lo termina; por eso algunas ramas son más cortas.';
        else if (L > 1) nota = `Cada ensayo es independiente: hay $${op.length}^{${L}} = ${op.length ** L}$ resultados en el árbol.`;
      }
      return `<div class="xv"><div class="xv-h"><span class="xv-ico" aria-hidden="true">${ex.ico}</span><b>Así es el problema</b></div>${cuerpo}${nota ? `<p class="xv-nota">${nota}</p>` : ''}<div class="xv-regla"><b>Variable aleatoria:</b> ${ex.va || ex.rule || ''}</div></div>`;
    }
    RENDERS.push(exCards, labR);
    /* Selector global de ejemplo para secciones de conceptos */
    ACT.exGo = el => { const k = Math.max(0, Math.min(EXS.length - 1, S.ex + (+el.dataset.v))); el.dataset.v = k; ACT.ex(el); };
    /* G38: la numeración para cambiar de problema aparece una sola vez (arriba, en #ex-cards); las demás secciones solo dicen qué problema resuelven */
    const exBar = () => { const e = EXS[S.ex]; return `<div class="exref"><span class="exref-n">${e.num}</span><span class="exref-t"><b>Problema ${e.num}.</b> ${e.ico} ${e.tit}</span><a href="#s1" class="exref-a"><i class="bi bi-arrow-up-circle me-1"></i>Cambiar de problema</a></div>`; };


    /* ===================== Función: dominio, codominio y rango (SVG vectorial) ===================== */
    const FS = { tab: 'gen', fn: 0, x: 2, sel: 0 };
    const FNS = [
      { t: 'f(x) = 2x + 1', tex: '2x+1', f: x => 2 * x + 1, ok: () => true, dom: 'ℝ', rng: 'ℝ', domS: [[-6, 6]], rngS: [[-6, 6]], note: 'Toda x real tiene imagen y se alcanzan todos los reales: rango = codominio.' },
      { t: 'f(x) = x²', tex: 'x^2', f: x => x * x, ok: () => true, dom: 'ℝ', rng: '[0, ∞)', domS: [[-6, 6]], rngS: [[0, 6]], note: 'El cuadrado nunca es negativo: el rango es solo una parte del codominio ℝ.' },
      { t: 'f(x) = √x', tex: '\\sqrt{x}', f: x => Math.sqrt(x), ok: x => x >= 0, dom: '[0, ∞)', rng: '[0, ∞)', domS: [[0, 6]], rngS: [[0, 6]], note: 'No existe la raíz real de un negativo: el dominio se restringe a x ≥ 0.' },
      { t: 'f(x) = 1/x', tex: '\\frac{1}{x}', f: x => 1 / x, ok: x => x !== 0, dom: 'ℝ ∖ {0}', rng: 'ℝ ∖ {0}', domS: [[-6, 0, 0, 1], [0, 6, 1, 0]], rngS: [[-6, 0, 0, 1], [0, 6, 1, 0]], note: 'No se puede dividir entre 0: el 0 se excluye del dominio, y 1/x nunca vale 0.' }
    ];
    const GR = '#2f9e44', RD = '#e03131', BL2 = '#1864ab';
    function fnSvg() {
      const m = M, mode = FS.tab; let aP = [], bP = [], link = null, ruleTxt = '', bad = false, aLab = 'Conjunto<br>A';
      const defs = `<defs><marker id="fnah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#334155"/></marker></defs>`;
      let s = defs + `<text x="130" y="30" text-anchor="middle" class="fl" fill="${GR}">Dominio</text><text x="130" y="50" text-anchor="middle" class="fl" fill="${GR}">de la función</text>`
        + `<circle cx="130" cy="175" r="105" fill="#f1fbf4" stroke="${GR}" stroke-width="6"/><circle cx="130" cy="175" r="93" fill="none" stroke="${GR}" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round"/>`
        + `<rect x="300" y="115" width="160" height="120" fill="#fff5f5" stroke="${RD}" stroke-width="1.5"/>`
        + `<circle cx="630" cy="175" r="105" fill="#eef4ff" stroke="${BL2}" stroke-width="6"/><circle cx="630" cy="175" r="93" fill="none" stroke="${BL2}" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round"/>`
        + `<text x="630" y="14" text-anchor="middle" class="fl" fill="${BL2}">Codominio ó</text><text x="630" y="33" text-anchor="middle" class="fl" fill="${BL2}">Contradominio</text><text x="630" y="52" text-anchor="middle" class="fl" fill="${BL2}">de la función</text>`
        + `<line x1="240" y1="175" x2="298" y2="175" stroke="#334155" stroke-width="2.5" marker-end="url(#fnah)"/><line x1="462" y1="175" x2="522" y2="175" stroke="#334155" stroke-width="2.5" marker-end="url(#fnah)"/>`
        + `<line x1="380" y1="292" x2="380" y2="240" stroke="#334155" stroke-width="2" marker-end="url(#fnah)"/><text x="380" y="312" text-anchor="middle" class="fl" fill="${RD}">función f(x)</text>`
        + `<text x="630" y="318" text-anchor="middle" class="fl" fill="${BL2}">Rango ó imagen</text><line x1="630" y1="302" x2="630" y2="${mode === 'gen' ? 266 : 262}" stroke="#334155" stroke-width="2" marker-end="url(#fnah)"/>`;
      if (mode === 'gen') {
        const f = FNS[FS.fn], x = FS.x, ok = f.ok(x), y = ok ? f.f(x) : null;
        s += `<text x="130" y="135" text-anchor="middle" class="fbig" fill="${GR}">Conjunto</text><text x="130" y="165" text-anchor="middle" class="fbig" fill="${GR}">A</text>`
          + `<text x="630" y="135" text-anchor="middle" class="fbig" fill="${BL2}">Conjunto</text><text x="630" y="165" text-anchor="middle" class="fbig" fill="${BL2}">B = ℝ</text>`
          + `<ellipse cx="630" cy="228" rx="64" ry="34" fill="#cfe0ff" stroke="${BL2}" stroke-width="2" stroke-dasharray="5 4"/>`
          + `<text x="380" y="160" text-anchor="middle" class="fl" fill="${RD}">Regla de</text><text x="380" y="180" text-anchor="middle" class="fl" fill="${RD}">correspondencia</text><text x="380" y="210" text-anchor="middle" class="fl" fill="#0f172a">f(x) = ${f.t.slice(7)}</text>`;
        if (ok) s += `<path class="ed fresh" pathLength="1" d="M130 228 Q300 228 380 228 T630 228" fill="none" stroke="#7048e8" stroke-width="3.5"/><circle cx="130" cy="228" r="9" fill="${GR}"/><text x="130" y="256" text-anchor="middle" class="fl" fill="${GR}">x = ${dec(x, 2)}</text><g class="nd fresh"><circle cx="630" cy="228" r="9" fill="${BL2}"/></g><text x="630" y="214" text-anchor="middle" class="fl" fill="${BL2}">y = ${dec(y, DEC)}</text>`;
        else s += `<circle cx="130" cy="228" r="9" fill="${RD}"/><text x="130" y="256" text-anchor="middle" class="fl" fill="${RD}">x = ${dec(x, 2)}</text><text x="380" y="262" text-anchor="middle" class="fl" fill="${RD}">✗ no está en el dominio</text>`;
      } else {
        const outs = m.outs.slice(0, 8), vals = m.rows.slice(0, 8), sel = Math.min(FS.sel, outs.length - 1), pa = i => ({ x: 95 + (i % 2) * 70, y: 140 + Math.floor(i / 2) * 36 }), pb = i => ({ x: 598 + (i % 2) * 64, y: 135 + Math.floor(i / 2) * 36 });
        s += `<text x="130" y="108" text-anchor="middle" class="fbig" fill="${GR}">Ω</text><text x="630" y="108" text-anchor="middle" class="fbig" fill="${BL2}">ℝ</text>`
          + `<ellipse cx="630" cy="190" rx="78" ry="62" fill="#cfe0ff" stroke="${BL2}" stroke-width="2" stroke-dasharray="5 4"/>`
          + `<text x="380" y="160" text-anchor="middle" class="fl" fill="${RD}">Regla de</text><text x="380" y="180" text-anchor="middle" class="fl" fill="${RD}">correspondencia</text><text x="380" y="210" text-anchor="middle" class="fl" fill="#0f172a">X(ω)</text>`;
        const pill = (p, t, c, on, attr = '') => `<g ${attr} class="${attr ? 'fpick' : ''}"><rect x="${p.x - 27}" y="${p.y - 12}" width="54" height="24" rx="12" fill="${on ? c : '#fff'}" stroke="${c}" stroke-width="2"/><text x="${p.x}" y="${p.y + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="${on ? '#fff' : c}">${t}</text></g>`;
        const tgt = vals.findIndex(r => r.x === outs[sel].x);
        outs.forEach((o, i) => { s += pill(pa(i), m.ex.kind === 'grid' ? `(${o.lab})` : o.lab, GR, i === sel, `data-a="fsel" data-v="${i}"`); });
        if (m.outs.length > 8) s += `<text x="130" y="288" text-anchor="middle" class="fl" fill="${GR}">⋮ (${m.outs.length} resultados)</text>`;
        vals.forEach((r, i) => { s += pill(pb(i), xs_(r.x), BL2, i === tgt); });
        const A = pa(sel), Bq = pb(tgt); s += `<path class="ed fresh" pathLength="1" d="M${A.x + 27} ${A.y} Q300 ${A.y} 380 175 T${Bq.x - 27} ${Bq.y}" fill="none" stroke="#7048e8" stroke-width="3.5"/>`;
      }
      return `<svg class="chs fnsvg" viewBox="0 0 760 330" role="img">${s}</svg>`;
    }
    function nlSvg() {
      const f = FNS[FS.fn], X = v => 60 + (v + 6) / 12 * 330, Y = v => 175 - (v + 6) / 12 * 150;
      const seg = (S2, horiz, col) => S2.map(q => { const a = q[0], b = q[1]; return horiz ? `<line x1="${X(a)}" x2="${X(b)}" y1="100" y2="100" stroke="${col}" stroke-width="9" stroke-linecap="butt" opacity=".55"/>` + (q[2] ? `<circle cx="${X(a)}" cy="100" r="6" fill="#fff" stroke="${col}" stroke-width="3"/>` : '') + (q[3] ? `<circle cx="${X(b)}" cy="100" r="6" fill="#fff" stroke="${col}" stroke-width="3"/>` : '') : `<line y1="${Y(a)}" y2="${Y(b)}" x1="560" x2="560" stroke="${col}" stroke-width="9" opacity=".55"/>` + (q[2] ? `<circle cx="560" cy="${Y(a)}" r="6" fill="#fff" stroke="${col}" stroke-width="3"/>` : '') + (q[3] ? `<circle cx="560" cy="${Y(b)}" r="6" fill="#fff" stroke="${col}" stroke-width="3"/>` : ''); }).join('');
      const x = FS.x, ok = f.ok(x), y = ok ? f.f(x) : null, clamp = v => Math.max(-6, Math.min(6, v));
      return `<svg class="chs" viewBox="0 0 760 200" role="img"><defs><marker id="nlh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>
        <text x="225" y="38" text-anchor="middle" class="fl" fill="${GR}">Dominio: ${f.dom === 'ℝ' ? 'son todos los reales' : f.dom}</text><line x1="40" x2="410" y1="100" y2="100" stroke="${GR}" stroke-width="2.5" marker-start="url(#nlh)" marker-end="url(#nlh)"/>${seg(f.domS, true, GR)}
        <text x="40" y="128" text-anchor="middle" font-size="13" fill="${GR}">−∞</text><text x="410" y="128" text-anchor="middle" font-size="13" fill="${GR}">∞</text><text x="225" y="150" text-anchor="middle" class="fl" fill="${GR}">x ∈ ℝ</text>
        ${ok ? `<g class="nd fresh"><circle cx="${X(clamp(x))}" cy="100" r="8" fill="${GR}"/></g>` : `<circle cx="${X(clamp(x))}" cy="100" r="8" fill="${RD}"/>`}
        <text x="640" y="44" text-anchor="middle" class="fl" fill="${BL2}">Rango: ${f.rng === 'ℝ' ? 'son todos los reales' : f.rng}</text><line x1="560" x2="560" y1="190" y2="10" stroke="${BL2}" stroke-width="2.5" marker-start="url(#nlh)" marker-end="url(#nlh)" style="display:none"/>
        <line x1="560" x2="560" y1="182" y2="14" stroke="${BL2}" stroke-width="2.5" marker-start="url(#nlh)" marker-end="url(#nlh)"/>${seg(f.rngS, false, BL2)}
        <text x="535" y="22" text-anchor="end" font-size="13" fill="${BL2}">∞</text><text x="535" y="184" text-anchor="end" font-size="13" fill="${BL2}">−∞</text><text x="600" y="106" class="fl" fill="${BL2}">y ∈ ℝ</text>
        ${ok ? `<g class="nd fresh"><circle cx="560" cy="${Y(clamp(y))}" r="8" fill="${BL2}"/></g>` : ''}</svg>`;
    }
    function fnR() {
      const m = M, ex = m.ex;
      $('#fn-tabs').innerHTML = [['gen', 'Una función cualquiera f(x)'], ['va', 'La V.A. como función X(ω)']].map(t => `<button class="${FS.tab === t[0] ? 'on' : ''}" style="--c:${GR}" data-a="fnTab" data-v="${t[0]}">${t[1]}</button>`).join('');
      let ctl = '', txt = '', low = '';
      if (FS.tab === 'gen') {
        const f = FNS[FS.fn], x = FS.x, ok = f.ok(x), y = ok ? f.f(x) : null;
        ctl = `<div class="d-flex flex-wrap gap-3 align-items-center mb-2"><div class="stchips">${FNS.map((q, i) => `<button class="${FS.fn === i ? 'on' : ''}" data-a="fnPick" data-v="${i}">${q.t}</button>`).join('')}</div><div class="d-flex align-items-center gap-2"><b>x =</b><input type="range" min="-5" max="5" step="0.5" value="${x}" data-in="fnX" style="width:200px"><b>${dec(x, 1)}</b></div></div>`;
        txt = stp(1, GR, 'Dominio', `Valores de $x$ permitidos: <b>${f.dom}</b>. ${ok ? `Aquí $x=${dec(x, 1)}$ <span class="ok-t">sí pertenece</span>.` : `Aquí $x=${dec(x, 1)}$ <span class="no-t">no pertenece</span>: no hay imagen.`}`)
          + stp(2, RD, 'Regla de correspondencia', `${fd(`f(x)=${f.tex}`)}Dice qué hacer con cada $x$ para obtener su imagen. Cada $x$ tiene <b>una sola</b> imagen.`)
          + stp(3, '#7048e8', 'Imagen de x', ok ? fd(`f(${dec(x, 1)})=${dec(y, DEC)}`) : 'Sin imagen (fuera del dominio).')
          + stp(4, BL2, 'Codominio y rango', `<b>Codominio:</b> el conjunto B donde «caen» las imágenes: aquí ℝ.<br><b>Rango o imagen:</b> los valores que <b>realmente</b> se alcanzan: <b>${f.rng}</b>.<div class="small text-muted mt-1">${f.note}</div>`);
        low = nlSvg();
      } else {
        const o = m.outs[Math.min(FS.sel, m.outs.length - 1)];
        ctl = `<div class="small mb-1"><i>Toca un resultado de Ω</i> para ver su imagen.</div>${exBar()}`;
        txt = stp(1, GR, 'Dominio = Ω', `El espacio muestral, con <b>${m.outs.length}</b> resultados.`)
          + stp(2, RD, 'Regla de correspondencia', `<b>${ex.rule}</b>`)
          + stp(3, '#7048e8', 'Imagen del resultado elegido', fd(`X(${m.ex.kind === 'grid' ? '(' + o.lab + ')' : o.lab})=${xs_(o.x)}`))
          + stp(4, BL2, 'Codominio y rango', `<b>Codominio:</b> ℝ (cualquier número real).<br><b>Rango:</b> $R_X=\\{${m.xs.map(xs_).join(',\\ ')}\\}$, solo ${m.xs.length} valores.<div class="small text-muted mt-1">Por eso la V.A. discreta tiene una tabla finita: su rango es un conjunto pequeño dentro de ℝ.</div>`);
        const [x0, x1] = xRange(m), X = v => 40 + (v - x0) / (x1 - x0) * 680;
        low = `<svg class="chs" viewBox="0 0 760 110" role="img"><defs><marker id="nlh2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${BL2}"/></marker></defs><text x="20" y="22" class="fl" fill="${BL2}">ℝ</text><line x1="20" x2="740" y1="60" y2="60" stroke="${BL2}" stroke-width="2.5" marker-start="url(#nlh2)" marker-end="url(#nlh2)"/>${m.rows.map(r => `<g class="nd fresh"><circle cx="${X(r.x)}" cy="60" r="8" fill="${r.x === o.x ? '#7048e8' : BL2}"/></g><text x="${X(r.x)}" y="92" text-anchor="middle" font-size="13" font-weight="700" fill="${BL2}">${xs_(r.x)}</text>`).join('')}<text x="740" y="22" text-anchor="end" class="fl" fill="${BL2}">el rango son solo estos puntos de ℝ</text></svg>`;
      }
      $('#fn-body').innerHTML = `${ctl}<div class="row g-3"><div class="col-lg-8">${fnSvg()}</div><div class="col-lg-4">${txt}</div></div><div class="mt-2">${low}</div>`;
      math($('#fn-body'));
    }
    ACT.fnTab = el => { FS.tab = el.dataset.v; fnR(); }; ACT.fnPick = el => { FS.fn = +el.dataset.v; if (!FNS[FS.fn].ok(FS.x)) FS.x = 2; fnR(); }; ACT.fsel = el => { FS.sel = +el.dataset.v; fnR(); };
    INP.fnX = el => { FS.x = +el.value; fnR(); };
    RENDERS.push(fnR);

    /* ===================== Intervalos abiertos y cerrados ===================== */
    const IV = { tab: 'one', op: '<', a: 5, b: 8, ty: 'oo', k: 10, timer: null };
    const OPS = { '<': { n: (a) => `(−∞, ${a})`, cl: false, side: 'L', w: 'menor que', ineq: 'x < a' }, '≤': { n: (a) => `(−∞, ${a}]`, cl: true, side: 'L', w: 'menor o igual que', ineq: 'x ≤ a' }, '>': { n: (a) => `(${a}, ∞)`, cl: false, side: 'R', w: 'mayor que', ineq: 'x > a' }, '≥': { n: (a) => `[${a}, ∞)`, cl: true, side: 'R', w: 'mayor o igual que', ineq: 'x ≥ a' } };
    const TYS = { oo: { l: '(a, b)', ineq: 'a < x < b', lc: false, rc: false, w: 'abierto' }, cc: { l: '[a, b]', ineq: 'a ≤ x ≤ b', lc: true, rc: true, w: 'cerrado' }, oc: { l: '(a, b]', ineq: 'a < x ≤ b', lc: false, rc: true, w: 'semiabierto por la izquierda' }, co: { l: '[a, b)', ineq: 'a ≤ x < b', lc: true, rc: false, w: 'semiabierto por la derecha' } };
    const ivIn = n => { if (IV.tab === 'one') { const o = IV.op, a = IV.a; return o === '<' ? n < a : o === '≤' ? n <= a : o === '>' ? n > a : n >= a; } const t = TYS[IV.ty]; return (t.lc ? n >= IV.a : n > IV.a) && (t.rc ? n <= IV.b : n < IV.b); };
    const ivX = v => 40 + v / 11 * 680, IVC = '#7048e8';
    function ivCircle(x, closed, c = IVC) { return `<g class="nd fresh"><circle cx="${x}" cy="90" r="11" fill="${closed ? c : '#fff'}" stroke="${c}" stroke-width="4"/></g><text x="${x}" y="${closed ? 128 : 128}" text-anchor="middle" class="fl" fill="${c}">${closed ? 'relleno' : 'vacío'}</text>`; }
    function ivLine(w) {
      const a = IV.a, b = IV.b; let s = `<defs><marker id="ivh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#334155"/></marker></defs><line x1="20" x2="745" y1="90" y2="90" stroke="#334155" stroke-width="2.5" marker-start="url(#ivh)" marker-end="url(#ivh)"/><text x="14" y="70" font-size="13" fill="#64748b">−∞</text><text x="742" y="70" text-anchor="end" font-size="13" fill="#64748b">∞</text>`;
      s += Array.from({ length: 10 }, (_, i) => i + 1).map(n => `<line x1="${ivX(n)}" x2="${ivX(n)}" y1="84" y2="96" stroke="#334155" stroke-width="2"/><text x="${ivX(n)}" y="152" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">${n}</text>`).join('');
      if (IV.tab === 'one') { const o = OPS[IV.op], x = ivX(a), x2 = o.side === 'L' ? 24 : 741; s += `<path class="ed fresh" pathLength="1" d="M${x} 90 L${x2} 90" stroke="${IVC}" stroke-width="9" opacity=".55" fill="none"/>` + ivCircle(x, o.cl) + `<text x="${x}" y="66" text-anchor="middle" font-size="15" font-weight="800" fill="${IVC}">a = ${a}</text>`; }
      else { const t = TYS[IV.ty], xa = ivX(a), xb = ivX(b); s += `<path class="ed fresh" pathLength="1" d="M${xa} 90 L${xb} 90" stroke="${IVC}" stroke-width="9" opacity=".55" fill="none"/>` + ivCircle(xa, t.lc) + ivCircle(xb, t.rc) + `<text x="${xa}" y="66" text-anchor="middle" font-size="15" font-weight="800" fill="${IVC}">a = ${a}</text><text x="${xb}" y="66" text-anchor="middle" font-size="15" font-weight="800" fill="${IVC}">b = ${b}</text>`; }
      if (!w) return `<svg class="chs" viewBox="0 0 760 175" role="img">${s}</svg>`;
      for (let n = 1; n <= 10; n++) if (n <= IV.k && n !== a && !(IV.tab === 'two' && n === b)) { const ok = ivIn(n); s += `<g class="nd fresh"><circle cx="${ivX(n)}" cy="${ok ? 90 : 90}" r="${ok ? 6 : 4}" fill="${ok ? '#2f9e44' : '#adb5bd'}" stroke="#fff" stroke-width="1.5"/></g>`; }
      return `<svg class="chs" viewBox="0 0 760 175" role="img">${s}</svg>`;
    }
    function ivRow(n) {
      const ok = ivIn(n), cur = n === IV.k && IV.timer; let ex;
      if (IV.tab === 'one') { const o = IV.op, a = IV.a, eq = n === a; ex = eq ? (OPS[o].cl ? `es igual a ${a} y «${o}» <b>sí incluye</b> el igual` : `es igual a ${a} y «${o}» <b>no incluye</b> el igual`) : ok ? `${n} es ${OPS[o].w} ${a}` : `${n} no es ${OPS[o].w} ${a}`; return [`${n} ${o} ${a}`, ok, ex, eq]; }
      const t = TYS[IV.ty], a = IV.a, b = IV.b, eq = n === a || n === b; ex = eq ? (n === a ? (t.lc ? 'extremo izquierdo: <b>incluido</b> (corchete)' : 'extremo izquierdo: <b>excluido</b> (paréntesis)') : (t.rc ? 'extremo derecho: <b>incluido</b> (corchete)' : 'extremo derecho: <b>excluido</b> (paréntesis)')) : ok ? `queda entre ${a} y ${b}` : `queda fuera de ${a} y ${b}`; return [`${t.lc ? a + ' ≤ ' : a + ' < '}${n}${t.rc ? ' ≤ ' : ' < '}${b}`, ok, ex, eq];
    }
    function ivR() {
      $('#iv-tabs').innerHTML = [['one', 'Un extremo: &lt; ≤ &gt; ≥'], ['two', 'Dos extremos: (a,b) [a,b]'], ['cmp', 'Comparativa: círculo vacío vs relleno']].map(t => `<button class="${IV.tab === t[0] ? 'on' : ''}" style="--c:#7048e8" data-a="ivTab" data-v="${t[0]}">${t[1]}</button>`).join('');
      let h = '';
      if (IV.tab === 'cmp') {
        h = `<div class="row g-3">${[['(a, b)  ó  x < a', false, 'Intervalo ABIERTO', 'No incluye el extremo. Se dibuja un <b>círculo vacío ○</b> y se escribe con <b>paréntesis ( )</b>. Corresponde a los signos <b>&lt;</b> y <b>&gt;</b>.', '#e03131'], ['[a, b]  ó  x ≤ a', true, 'Intervalo CERRADO', 'Sí incluye el extremo. Se dibuja un <b>círculo relleno ●</b> y se escribe con <b>corchetes [ ]</b>. Corresponde a los signos <b>≤</b> y <b>≥</b> («o igual»).', '#2f9e44']].map(c => `<div class="col-md-6"><div class="stp" style="--c:${c[4]}"><div class="sh">${c[2]}</div><svg class="chs" viewBox="0 0 360 70"><line x1="10" x2="350" y1="35" y2="35" stroke="#334155" stroke-width="2.5"/><line x1="70" x2="350" y1="35" y2="35" stroke="${c[4]}" stroke-width="8" opacity=".5"/><circle cx="70" cy="35" r="11" fill="${c[1] ? c[4] : '#fff'}" stroke="${c[4]}" stroke-width="4"/></svg><div class="text-center fw-bold">${c[0]}</div><div class="small mt-1">${c[3]}</div></div></div>`).join('')}</div>
        <div class="table-responsive mt-3"><table class="table table-sm table-bordered align-middle text-center"><thead><tr><th>Símbolo</th><th>Se lee</th><th>Extremo</th><th>Círculo</th><th>Intervalo</th><th>1…10 con a = 3</th></tr></thead><tbody>${[['<', 'menor que', 'no incluido', '○ vacío', '(−∞, 3)', '1, 2'], ['≤', 'menor o igual que', 'incluido', '● relleno', '(−∞, 3]', '1, 2, 3'], ['>', 'mayor que', 'no incluido', '○ vacío', '(3, ∞)', '4 … 10'], ['≥', 'mayor o igual que', 'incluido', '● relleno', '[3, ∞)', '3, 4 … 10']].map(r => `<tr><td class="fw-bold fs-5">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td class="fw-bold">${r[4]}</td><td>${r[5]}</td></tr>`).join('')}</tbody></table></div>
        <div class="stp" style="--c:#e8590c"><div class="sh"><span class="sn">!</span>Aclaración importante sobre «(x, 3)»</div><b>≤ sí es círculo relleno, pero el relleno lo da el corchete, no el paréntesis.</b><br>• $x\\le 3$ se escribe <b>$(-\\infty,\\,3]$</b>: corchete en el 3 → círculo <b>relleno</b>.<br>• $(x,3)$ con <b>paréntesis</b> es intervalo abierto: ni $x$ ni 3 entran → círculo <b>vacío</b>.<br>• Si quieres el 3 incluido, es $(x,3]$ o $[x,3]$ (corchete en el extremo incluido).<br>• El infinito siempre lleva paréntesis, porque no es un número alcanzable.</div>`;
      } else {
        let ctl = '';
        if (IV.tab === 'one') ctl = `<div class="d-flex flex-wrap gap-3 align-items-center mb-2"><div class="stchips">${Object.keys(OPS).map(o => `<button class="${IV.op === o ? 'on' : ''}" style="font-size:1.1rem" data-a="ivOp" data-v="${o}">x ${o} a</button>`).join('')}</div><div class="d-flex align-items-center gap-2"><b>a =</b><input type="range" min="1" max="10" step="1" value="${IV.a}" data-in="ivA" style="width:170px"><b>${IV.a}</b></div><button class="btn btn-sm btn-primary rounded-pill" data-a="ivPlay"><i class="bi bi-play-fill"></i> Animar 1 → 10</button></div>`;
        else ctl = `<div class="d-flex flex-wrap gap-3 align-items-center mb-2"><div class="stchips">${Object.keys(TYS).map(k => `<button class="${IV.ty === k ? 'on' : ''}" data-a="ivTy" data-v="${k}">${TYS[k].l}</button>`).join('')}</div><div class="d-flex align-items-center gap-2"><b>a =</b><input type="range" min="1" max="9" step="1" value="${IV.a}" data-in="ivA" style="width:110px"><b>${IV.a}</b><b>b =</b><input type="range" min="2" max="10" step="1" value="${IV.b}" data-in="ivB" style="width:110px"><b>${IV.b}</b></div><button class="btn btn-sm btn-primary rounded-pill" data-a="ivPlay"><i class="bi bi-play-fill"></i> Animar 1 → 10</button></div>`;
        const rows = Array.from({ length: 10 }, (_, i) => i + 1).filter(n => n <= IV.k).map(n => { const r = ivRow(n); return `<tr class="${r[3] ? 'table-warning' : ''}"><td class="fw-bold">${n}</td><td><span class="cx">${r[0]}</span></td><td class="${r[1] ? 'ok-t' : 'no-t'} fw-bold">${r[1] ? '✓ sí' : '✗ no'}</td><td class="small">${r[2]}</td></tr>`; }).join('');
        const yes = Array.from({ length: 10 }, (_, i) => i + 1).filter(ivIn);
        let head, notation, circ;
        if (IV.tab === 'one') { const o = OPS[IV.op]; notation = o.n(IV.a); circ = o.cl ? '<b>círculo relleno ●</b> (el extremo sí entra)' : '<b>círculo vacío ○</b> (el extremo no entra)'; head = `<b>x ${IV.op} ${IV.a}</b>: «x es ${o.w} ${IV.a}»`; }
        else { const t = TYS[IV.ty]; notation = t.l.replace('a', IV.a).replace('b', IV.b); circ = `extremo ${IV.a}: ${t.lc ? '<b>relleno ●</b>' : '<b>vacío ○</b>'}; extremo ${IV.b}: ${t.rc ? '<b>relleno ●</b>' : '<b>vacío ○</b>'}`; head = `<b>${t.ineq.replace('a', IV.a).replace('b', IV.b)}</b> (${t.w})`; }
        h = ctl + `<div class="row g-3"><div class="col-lg-7"><div class="demo p-2">${ivLine(true)}</div><div class="table-responsive mt-2" style="max-height:340px;overflow:auto"><table class="table table-sm align-middle mb-0"><thead><tr><th>n</th><th>Comparación</th><th>¿Cumple?</th><th>Explicación</th></tr></thead><tbody>${rows}</tbody></table></div></div>
        <div class="col-lg-5">${stp(1, '#1c7ed6', 'Desigualdad', head)}${stp(2, '#e03131', 'Círculo en la gráfica', circ)}${stp(3, '#7048e8', 'Notación de intervalo', fd(notation.replace(/∞/g, '\\infty').replace(/−/g, '-')))}${stp(4, '#2f9e44', 'Números del 1 al 10 que cumplen', yes.length ? `<b>${yes.join(', ')}</b> (${yes.length} de 10)` : 'Ninguno')}<div class="small text-muted">${IV.tab === 'one' ? 'Prueba <b>a = 3</b>: con « &lt; » el 3 queda fuera; cambia a « ≤ » y el 3 entra (el círculo se rellena).' : 'Compara (a,b) con [a,b]: solo cambian los extremos a y b.'}</div></div></div>`;
      }
      $('#iv-body').innerHTML = h; math($('#iv-body'));
    }
    function ivStop() { if (IV.timer) { clearInterval(IV.timer); IV.timer = null; } }
    ACT.ivTab = el => { ivStop(); IV.k = 10; IV.tab = el.dataset.v; if (IV.a >= IV.b) IV.a = IV.b - 1; ivR(); };
    ACT.ivOp = el => { ivStop(); IV.k = 10; IV.op = el.dataset.v; ivR(); }; ACT.ivTy = el => { ivStop(); IV.k = 10; IV.ty = el.dataset.v; ivR(); };
    INP.ivA = el => { ivStop(); IV.k = 10; IV.a = +el.value; if (IV.tab === 'two' && IV.b <= IV.a) IV.b = IV.a + 1; ivR(); };
    INP.ivB = el => { ivStop(); IV.k = 10; IV.b = +el.value; if (IV.a >= IV.b) IV.a = IV.b - 1; ivR(); };
    ACT.ivPlay = () => { ivStop(); IV.k = 0; ivR(); IV.timer = setInterval(() => { IV.k++; if (IV.k >= 10) ivStop(); ivR(); }, 750); };
    RENDERS.push(() => { if (!IV.timer) ivR(); });
    /* ===================== 2. Una V.A. = una regla ===================== */
    /* SITIO: enlazada con la hoja de ejercicios (S.ex): muestra el enunciado del ejercicio elegido, sus abreviaturas,
       la regla ω → X(ω), la FDP y la comprobación Σ p(x) = 1. En el ejercicio 1 se pueden probar otras reglas. */
    const VAS = [
      { t: 'N.º de águilas', f: s => s.filter(c => c === 'A').length, d: 'X = cuántas águilas salieron' },
      { t: 'Águilas − soles', f: s => 2 * s.filter(c => c === 'A').length - 3, d: 'X = (n.º de águilas) − (n.º de soles)' },
      { t: '¿Todas iguales?', f: s => (s.every(c => c === s[0]) ? 1 : 0), d: 'X = 1 si las tres caras son iguales, 0 si no' }
    ];
    const VA = { k: -1, ex: -1 };
    function abrev(m) {
      const ex = m.ex;
      if (ex.kind === 'grid') return { L: [[`(a, b)`, `par ordenado: a = ${ex.grid.rowL}, b = ${ex.grid.colL}`, CX]], o: ex.grid.skipEq ? 'Sin reemplazamiento: no hay pares con a = b.' : '' };
      const vis = new Map(); m.outs.forEach(o => o.syms.forEach(q => { const k = q.t || q.s; if (!vis.has(k)) vis.set(k, q); }));
      const L = [...vis.entries()].map(([k, q]) => [k, q.n, q.c]);
      const o = ex.L === 1 ? 'Una sola etapa: cada resultado es un símbolo.'
        : `Cada símbolo es una etapa, leída de izquierda a derecha${ex.lev ? ' (' + ex.lev.join(' · ') + ')' : ''}${ex.sep ? '; se separan con coma' : ''}.` + (ex.stop ? ' El resultado termina en cuanto acierta (A) o al llegar a 4 lanzamientos.' : '') + (ex.cond ? ' La 2.ª etapa depende de la 1.ª (probabilidad condicional).' : '');
      return { L, o };
    }
    /* G38 (petición del autor, 2026-12-24): el problema guiado y «Variable aleatoria: una regla que convierte resultados en números»
       forman una sola sección. Arriba, una sola vez, el selector del problema (#ex-cards); debajo, el enunciado con su ícono (#pg-enun,
       incisos en renglón aparte); luego un recuadro a dos columnas (#pg-va): a la izquierda la V.A. con su descripción y un ejemplo
       tomado del problema, a la derecha la FDP que pide el enunciado, que abre en 3D (three.js); después, plegados, el árbol o la
       cuadrícula (#pg-arbol) y el espacio muestral con el recorrido de X (#va-body). El paso a paso de abajo resuelve el mismo problema. */
    function vaR() {
      if (VA.ex !== S.ex) { VA.ex = S.ex; VA.k = -1; }
      const base = EXS[S.ex], alt = base.id === 'mon' && VA.k >= 0 ? VAS[VA.k] : null;
      const ex = alt ? Object.assign({}, base, { xf: alt.f }) : base, m = alt ? modelOf(ex) : refreshM(), pal = {}; m.xs.forEach((x, i) => pal[x] = COLS[i % 10]);
      const ab = abrev(m), ok = fval(m.sum) === 1 && m.outs.every(o => fval(o.pr) > 0);
      if (!ok) console.error('fdp: la FDP no suma 1', base.id, ftx(m.sum));
      const LVC = ['', '#2f9e44', '#f08c00', '#e03131'], NV = ['', 'Básico', 'Intermedio', 'Avanzado'];
      const en = $('#pg-enun');
      if (en) en.innerHTML = `<div class="va-ej pg-enun" style="--c:${LVC[base.lv]}"><div class="va-ejh"><span class="va-ico" aria-hidden="true">${base.ico}</span><div><div class="va-ejt">${base.num}. ${base.tit}</div><div class="small text-muted">${base.cuad ? 'Ejemplo del cuaderno' : base.grp} · ${NV[base.lv]}</div></div></div><div class="enun mt-2" data-st="3">${base.enun}</div></div>`;
      const o = m.outs[0], wl = ex.kind === 'grid' ? `(${o.a}, ${o.b})` : o.lab, va = $('#pg-va');
      if (va) {
        va.innerHTML = `<div class="pg-va-i"><div class="pg-va-h"><span class="pg-va-ico" aria-hidden="true"><i class="bi bi-123"></i></span><div class="pg-va-t">Variable aleatoria: una regla que convierte resultados en números</div><button type="button" class="btn btn-sm btn-warning rounded-pill fw-bold manb ms-auto" data-man="va"><i class="bi bi-book-half me-1"></i>Manual</button></div>
          <p class="mb-2">Cada resultado $\\omega$ del experimento se convierte en un número $X(\\omega)$; por eso una V.A. es una función $X:\\Omega\\toℝ$.</p>
          <div class="va-def mt-0"><span class="va-tag">V.A.</span> ${alt ? alt.d : base.va}<span class="va-rule"><i class="bi bi-arrow-right-circle-fill me-1"></i>Regla: ${alt ? alt.d.replace(/^X = /, '') : base.rule}</span></div>
          <div class="pg-ej"><b>Ejemplo:</b> el resultado $\\omega$ = <b>${wl}</b> tiene probabilidad ${fi(ftx(o.pr))} y la regla le asigna <b class="xpill" style="background:${pal[o.x]}">X = ${xs_(o.x)}</b>.</div>
          <p class="small text-muted mb-0 mt-2">Al juntar los ${m.outs.length} resultados según su valor de X quedan ${m.rows.length} valores: esa es la FDP de la derecha.</p></div>
          <div class="pg-va-f"><div class="small fw-bold mb-1"><i class="bi bi-bar-chart-fill me-1"></i>Lo que busca el enunciado: la FDP de X</div><div id="pg-fdp">${stemChart(m).replace('<svg ', '<svg data-c3d-modo="3d" ')}</div><div class="small text-muted pg-sum">${m.rows.length <= 4 ? `$\\sum p(x)=${m.rows.map(r => ftx(r.p)).join('+')}=${ftx(m.sum)}$` : `$\\sum p(x)=${ftx(m.sum)}$ (${m.rows.length} valores; la suma completa está en «Espacio muestral y recorrido de X»)`} ${ok ? '✓' : '✗'}</div></div>`;
        math(va);
      }
      const ad = $('#pg-arbol-d'), ar = $('#pg-arbol');
      if (ar) {
        const sin = ex.L === 1 && ex.cuad; ad.hidden = !!sin;
        const t = $('#pg-arbol-t'); if (t) t.textContent = ex.kind === 'grid' ? 'Cuadrícula de resultados (espacio muestral)' : 'Diagrama de árbol';
        ar.innerHTML = sin ? '' : ex.kind === 'grid' ? gridHTML(m, NS[1](m)) : `<div class="tree-wrap">${treeSvg(m, (ex.L || 1) + 1)}</div>`;
        math(ar);
      }
      $('#va-tabs').innerHTML = base.id === 'mon' ? `<span class="small fw-bold me-1 align-self-center">Mismo experimento, otra regla:</span><button class="${VA.k < 0 ? 'on' : ''}" style="--c:${CX}" data-a="vaTab" data-v="-1">Regla del ejercicio (ganancia)</button>` + VAS.map((t, i) => `<button class="${VA.k === i ? 'on' : ''}" style="--c:${CX}" data-a="vaTab" data-v="${i}">${t.t}</button>`).join('') : '';
      const tall = m.outs.length > 10 ? ' tall' : '';
      $('#va-body').innerHTML = `<div class="row g-3"><div class="col-lg-5">
          <div class="va-ab"><div class="small fw-bold mb-1"><i class="bi bi-alphabet me-1"></i>Abreviaturas de la tabla</div><div class="va-abl">${ab.L.map(a => `<span style="--c:${a[2] || '#64748b'}"><b>${a[0]}</b> = ${a[1]}</span>`).join('')}</div>${ab.o ? `<div class="small text-muted mt-1">${ab.o}</div>` : ''}</div>
          <div class="omega${tall}"><table class="ntb ot"><tr><th>ω</th><th>P(ω)</th><th></th><th>X(ω)</th></tr>${m.outs.map((o, i) => `<tr style="--i:${i}"><td><b>${ex.kind === 'grid' ? `(${o.a}, ${o.b})` : o.lab}</b></td><td>${fi(ftx(o.pr))}</td><td class="arr">→</td><td><b class="xpill" style="background:${pal[o.x]}">${xs_(o.x)}</b></td></tr>`).join('')}</table></div>
          <div class="leg"><b>Donde:</b> <span>ω = un resultado del experimento</span><span>P(ω) = su probabilidad${ex.kind === 'grid' ? '' : ' (producto de las ramas del árbol)'}</span><span>X(ω) = el número que la regla le asigna</span></div></div>
        <div class="col-lg-7"><div class="small fw-bold mb-1">Recorrido de X: se agrupan los resultados con el mismo valor</div><div class="table-responsive"><table class="ntb ft mb-2"><tr><th>x</th>${m.rows.map(r => `<th><span class="xpill" style="background:${pal[r.x]}">${xs_(r.x)}</span></th>`).join('')}</tr><tr><th>n.º de ω</th>${m.rows.map(r => `<td>${r.n}</td>`).join('')}</tr><tr><th>p(x)</th>${m.rows.map(r => `<td data-x="${r.x}" data-p="${r.p.n}/${r.p.d}">${fi(ftx(r.p))}</td>`).join('')}</tr></table></div>
          <div class="small mb-2"><b>Recorrido:</b> $R_X=\\{${m.xs.map(xs_).join(',\\ ')}\\}$</div>
          <div class="tip-box ${ok ? 's-ok' : 's-res'} mt-2"><b><i class="bi ${ok ? 'bi-check-circle-fill' : 'bi-x-circle-fill'} me-1"></i>Comprobación:</b> n(Ω) = ${m.outs.length} resultados<div class="va-sum">$\\sum p(x) = ${m.rows.map(r => ftx(r.p)).join(' + ')} = ${ftx(m.sum)}$ ${ok ? '✓' : '✗'}</div>$E(X)=${ftx(m.E)}$ · σ ≈ ${dec(m.sd, DEC)}</div>
          <div class="leg"><b>Donde:</b> <span>x = valor posible de X</span><span>n.º de ω = cuántos resultados dan ese valor</span><span>p(x) = P(X = x), la suma de sus P(ω)</span></div></div></div>`;
      math($('#va-body'));
    }
    ACT.vaTab = el => { VA.k = +el.dataset.v; vaR(); };
    RENDERS.push(vaR);

    /* ===================== 3. Condiciones de una FDP ===================== */
    const CD = { n: [4, 6, 6, 4], form: 0, neg: false };
    const FORMS = [
      { t: 'p(x) = k·x', xs: [1, 2, 3, 4], c: x => F(x), tx: 'kx' }, { t: 'p(x) = k(5 − x)', xs: [1, 2, 3, 4], c: x => F(5 - x), tx: 'k(5-x)' },
      { t: 'p(x) = k·x²', xs: [1, 2, 3], c: x => F(x * x), tx: 'kx^2' }, { t: 'p(x) = k / x', xs: [1, 2, 3], c: x => F(1, x), tx: '\\frac{k}{x}' }];
    function cdR() {
      const ps = CD.n.map(n => F(n, 20)), s = sumF(ps), neg = ps.some(f => f.n < 0), ok1 = !neg, ok2 = fcmp(s, F(1)) === 0, last = CD.n.length - 1;
      const cell = (i) => `<td><input type="range" min="${CD.neg ? -4 : 0}" max="20" value="${CD.n[i]}" data-in="cdN" data-i="${i}" style="width:100%"><div>${fi(ftx(ps[i]))}</div></td>`;
      $('#cd-edit').innerHTML = `<table class="ntb cdt"><tr><th>x</th>${[1, 2, 3, 4].map(x => `<th style="color:${CX}">${x}</th>`).join('')}<th>Σ</th></tr><tr><th>p(x)</th>${[0, 1, 2, 3].map(cell).join('')}<td><b>${fi(colF(ftx(s), ok2 ? '#2f9e44' : '#e03131'))}</b></td></tr></table>
        <div class="d-flex flex-wrap gap-2 align-items-center my-2"><span class="cond ${ok1 ? 'y' : 'n'}">${ok1 ? '✓' : '✗'} 0 ≤ p(x) ≤ 1</span><span class="cond ${ok2 ? 'y' : 'n'}">${ok2 ? '✓' : '✗'} Σ p(x) = 1</span>
        <b class="${ok1 && ok2 ? 'ok-t' : 'no-t'}">${ok1 && ok2 ? '¡Es una FDP válida!' : !ok1 ? 'Hay probabilidades negativas.' : fcmp(s, F(1)) < 0 ? `Faltan ${ftx(fsub(F(1), s)).replace(/\\frac\{(\d+)\}\{(\d+)\}/, '$1/$2')} para llegar a 1.` : `Sobran ${ftx(fsub(s, F(1))).replace(/\\frac\{(\d+)\}\{(\d+)\}/, '$1/$2')}.`}</b></div>
        <div class="d-flex gap-2 flex-wrap"><button class="btn btn-sm btn-primary rounded-pill" data-a="cdFix"><i class="bi bi-magic me-1"></i>Completar p(4) para que sume 1</button><button class="btn btn-sm btn-outline-secondary rounded-pill" data-a="cdRst">Reiniciar</button><label class="small ms-2"><input type="checkbox" ${CD.neg ? 'checked' : ''} data-in="cdNeg"> permitir valores negativos</label></div>`;
      math($('#cd-edit'));
      const f = FORMS[CD.form], cs = f.xs.map(f.c), tot = sumF(cs), k = fdiv(F(1), tot), ps2 = cs.map(c => fmul(c, k)), mu = sumF(f.xs.map((x, i) => fmul(fint(x), ps2[i])));
      $('#cd-k-tabs').innerHTML = FORMS.map((t, i) => `<button class="${CD.form === i ? 'on' : ''}" style="--c:${CP}" data-a="cdForm" data-v="${i}">${t.t}</button>`).join('');
      $('#cd-k').innerHTML = `<div class="small text-muted mb-1">Para $x = ${f.xs.join(', ')}$. ¿Qué valor de $k$ hace que sea una FDP?</div>
        ${rv(0, 1, stp(1, CP, 'Condición: Σ p(x) = 1', fd(`\\sum p(x)=${cs.map(c => c.d === 1 ? (c.n === 1 ? 'k' : c.n + 'k') : `\\frac{${c.n === 1 ? 'k' : c.n + 'k'}}{${c.d}}`).join('+')}`)))}
        ${rv(0, 1, stp(2, CX, 'Factorizar k', fd(`k\\left(${cs.map(ftx).join('+')}\\right)=${ftx(tot)}\\,k=1`)))}
        ${rv(0, 1, stp(3, CG, 'Despejar', fd(`k=${ftx(k)}`)))}
        ${rv(0, 1, stp(4, CE, 'La FDP resultante', `<table class="ntb ft"><tr><th>x</th>${f.xs.map(x => `<th>${x}</th>`).join('')}<th>Σ</th></tr><tr><th>p(x)</th>${ps2.map(p => `<td>${fi(ftx(p))}</td>`).join('')}<td>${fi(ftx(sumF(ps2)))}</td></tr></table><div class="small mt-1">E(X) = ${fi(ftx(mu))}</div>`))}`;
      math($('#cd-k'));
    }
    INP.cdN = el => { CD.n[+el.dataset.i] = +el.value; cdR(); };
    INP.cdNeg = el => { CD.neg = el.checked; if (!CD.neg) CD.n = CD.n.map(n => Math.max(0, n)); cdR(); };
    ACT.cdFix = () => { const rest = CD.n.slice(0, 3).reduce((a, b) => a + b, 0); CD.n[3] = Math.max(CD.neg ? -4 : 0, Math.min(20, 20 - rest)); cdR(); };
    ACT.cdRst = () => { CD.n = [4, 6, 6, 4]; cdR(); };
    ACT.cdForm = el => { CD.form = +el.dataset.v; cdR(); };
    RENDERS.push(cdR);

    /* ===================== 4. FDP acumulada y probabilidades ===================== */
    const AC = { t: null, mode: 'le', a: 0, b: 1 };
    const AMODES = [['le', 'P(X ≤ a)', 'a lo más'], ['lt', 'P(X < a)', 'menos de'], ['ge', 'P(X ≥ a)', 'al menos'], ['gt', 'P(X > a)', 'más de'], ['bt', 'P(a ≤ X ≤ b)', 'entre a y b']];
    function acR() {
      const m = M, rs = m.rows, n = rs.length, [x0, x1] = xRange(m); if (AC.t === null || AC.t < x0 || AC.t > x1) AC.t = rs[0].x; AC.a = Math.min(AC.a, n - 1); AC.b = Math.max(AC.a, Math.min(AC.b, n - 1));
      const Ft = rs.reduce((a, r) => r.x <= AC.t ? r.F : a, F(0)), cont = rs.filter(r => r.x <= AC.t);
      $('#ac-ex').innerHTML = exBar();
      $('#ac-t').innerHTML = `<div class="d-flex flex-wrap gap-3 align-items-center mb-1"><b>t =</b><input type="range" min="${x0}" max="${x1}" step="0.1" value="${AC.t}" data-in="acT" style="width:min(420px,90%)"><b id="ac-tv">${dec(AC.t, 1)}</b></div>${stairChart(m, { t: AC.t })}
        <div class="res-box mt-2">${fi(`F(${dec(AC.t, 1)})=P(X\\le ${dec(AC.t, 1)})=` + (cont.length > 1 ? cont.map(r => ftx(r.p)).join('+') + '=' : '') + colF(ftx(Ft), CF))}</div>`;
      const inc = rs.filter((r, i) => AC.mode === 'le' ? i <= AC.a : AC.mode === 'lt' ? i < AC.a : AC.mode === 'ge' ? i >= AC.a : AC.mode === 'gt' ? i > AC.a : (i >= AC.a && i <= AC.b)), pr = sumF(inc.map(r => r.p));
      const A = rs[AC.a], B = rs[AC.b], xa = xs_(A.x), xb = xs_(B.x);
      const tex = { le: `P(X\\le ${xa})`, lt: `P(X<${xa})`, ge: `P(X\\ge ${xa})`, gt: `P(X>${xa})`, bt: `P(${xa}\\le X\\le ${xb})` }[AC.mode];
      const viaF = { le: `F(${xa})=${ftx(A.F)}`, lt: `F(${xa})-p(${xa})=${ftx(A.F)}-${ftx(A.p)}=${ftx(pr)}`, ge: `1-F(${xa})+p(${xa})=1-${ftx(A.F)}+${ftx(A.p)}=${ftx(pr)}`, gt: `1-F(${xa})=1-${ftx(A.F)}=${ftx(pr)}`, bt: `F(${xb})-F(${xa})+p(${xa})=${ftx(B.F)}-${ftx(A.F)}+${ftx(A.p)}=${ftx(pr)}` }[AC.mode];
      const opt = (sel, v) => rs.map((r, i) => `<option value="${i}" ${i === v ? 'selected' : ''}>${xs_(r.x)}</option>`).join('');
      $('#ac-q').innerHTML = `<div class="d-flex flex-wrap gap-2 align-items-center mb-2"><div class="btn-group btn-group-sm">${AMODES.map(q => `<button class="btn ${AC.mode === q[0] ? 'btn-dark' : 'btn-outline-dark'}" data-a="acMode" data-v="${q[0]}" title="${q[2]}">${q[1]}</button>`).join('')}</div>
        <label class="small">a = <select class="form-select form-select-sm d-inline-block w-auto" data-in="acA">${opt('a', AC.a)}</select></label>${AC.mode === 'bt' ? `<label class="small">b = <select class="form-select form-select-sm d-inline-block w-auto" data-in="acB">${opt('b', AC.b)}</select></label>` : ''}</div>
        <div class="row g-3"><div class="col-lg-6">${stemChart(m, { inc: inc.map(r => r.x) })}</div><div class="col-lg-6">
        ${stp(1, CX, `Valores que cumplen ${fi(tex)}`, inc.length ? inc.map(r => `<span class="chp">${xs_(r.x)}</span>`).join('') : '<i>ninguno</i>')}
        ${stp(2, CP, 'Sumar sus probabilidades', fd(`${tex}=${inc.length > 1 ? sgnJoin(inc.map(r => ftx(r.p))) + '=' : (inc.length ? '' : '0=')}${colF(ftx(pr), CP)}`))}
        ${stp(3, CF, 'Con la acumulada (atajo)', fd(viaF))}</div></div>`;
      math($('#ac-q'));
    }
    INP.acT = el => { AC.t = +el.value; acR(); };
    INP.acA = el => { AC.a = +el.value; acR(); }; INP.acB = el => { AC.b = +el.value; acR(); };
    ACT.acMode = el => { AC.mode = el.dataset.v; acR(); };
    RENDERS.push(acR);

    /* ===================== 5. Esperanza: equilibrio y ley de los grandes números ===================== */
    const BL = { f: null }, LG = { n: 0, sum: 0, pts: [], cnt: {}, last: null };
    function lgReset() { LG.n = 0; LG.sum = 0; LG.pts = []; LG.cnt = {}; LG.last = null; }
    function esR() {
      const m = M, mu = fval(m.E), [x0, x1] = xRange(m); if (BL.f === null || BL.f < x0 || BL.f > x1 || BL.ex !== S.ex) { BL.f = +x0.toFixed(2) + (x1 - x0) / 2; BL.f = +BL.f.toFixed(2); BL.ex = S.ex; lgReset(); }
      $('#es-ex').innerHTML = exBar();
      $('#es-bal').innerHTML = `<div class="d-flex flex-wrap gap-3 align-items-center mb-1"><b>Punto de apoyo:</b><input type="range" id="bal-r" min="${x0}" max="${x1}" step="0.05" value="${BL.f}" data-in="balF" style="width:min(420px,90%)"><button class="btn btn-sm btn-primary rounded-pill" data-a="balMu"><i class="bi bi-bullseye me-1"></i>Ir a μ</button></div><div id="bal-svg">${balanceHTML(m, BL.f)}</div><div id="bal-info"></div>`;
      balInfo(); lgR();
    }
    function balInfo() {
      const m = M, mu = fval(m.E), q = balMom(m, BL.f), eq = Math.abs(q.L - q.R) < 0.005, f = BL.f;
      $('#bal-info').innerHTML = `<div class="d-flex flex-wrap gap-2 align-items-center"><span class="kpi" style="--c:${CX}"><span class="kl">momento izquierdo</span><span class="kv">${dec(q.L, DEC)}</span></span><span class="kpi" style="--c:${CP}"><span class="kl">momento derecho</span><span class="kv">${dec(q.R, DEC)}</span></span><b class="${eq ? 'ok-t' : 'no-t'}">${eq ? '¡Equilibrio! El apoyo está en μ = ' + dec(mu, DEC) : (q.R > q.L ? 'Se inclina a la derecha: mueve el apoyo a la derecha.' : 'Se inclina a la izquierda: mueve el apoyo a la izquierda.')}</b></div><div class="small text-muted mt-1">Momento = Σ (distancia al apoyo) · p(x). Solo en $\\mu=\\sum x\\,p(x)=${ftx(M.E)}\\approx ${decT(M.E, DEC)}$ los dos lados se igualan.</div>`; math($('#bal-info'));
    }
    INP.balF = el => { BL.f = +el.value; const m = M, [x0, x1] = xRange(m), W = 640, sx = x => 30 + (x - x0) / (x1 - x0) * (W - 60); const b = $('#bal-beam'); if (!b) return;
      b.style.transformOrigin = `${sx(BL.f).toFixed(1)}px 120px`; b.style.transform = `rotate(${balAng(m, BL.f)}deg)`; const fu = $('#bal-fulc'); fu.setAttribute('points', `${sx(BL.f) - 14},166 ${sx(BL.f) + 14},166 ${sx(BL.f)},125`); const ft = $('#bal-ft'); ft.setAttribute('x', sx(BL.f)); ft.textContent = dec(BL.f, 2); balInfo(); };
    ACT.balMu = () => { BL.f = +fval(M.E).toFixed(3); $('#bal-r').value = BL.f; INP.balF({ value: BL.f }); };
    function lgPlay(n) { const m = M, rs = m.rows; for (let i = 0; i < n; i++) { const u = Math.random(); let a = 0, pick = rs[rs.length - 1]; for (const r of rs) { a += fval(r.p); if (u < a) { pick = r; break; } } LG.n++; LG.sum += pick.x; LG.cnt[pick.x] = (LG.cnt[pick.x] || 0) + 1; LG.last = pick.x; LG.pts.push(LG.sum / LG.n); } lgR(); }
    function lgR() {
      const m = M, mu = fval(m.E), sd = m.sd || 1, W = 640, H = 230, l = 46, r = 14, t = 14, b = 30, N = Math.max(LG.n, 20), half = Math.max(0.12 * sd, 3 * sd / Math.sqrt(N)), lo = mu - half, hi = mu + half;
      const sx = i => l + (i / N) * (W - l - r), sy = v => t + (1 - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo)) * (H - t - b);
      let path = ''; const step = Math.max(1, Math.floor(LG.pts.length / 400)); LG.pts.forEach((v, i) => { if (i % step === 0 || i === LG.pts.length - 1) path += (path ? 'L' : 'M') + sx(i + 1).toFixed(1) + ' ' + sy(v).toFixed(1); });
      const tk = [lo, mu, hi].map(v => `<text class="ctx" x="${l - 6}" y="${sy(v) + 4}" text-anchor="end">${dec(v, 2)}</text>`).join('');
      const svg = `<svg class="chs" viewBox="0 0 ${W} ${H}" role="img" aria-label="Promedio de los resultados simulados frente a la esperanza E(X)"><line class="cax" x1="${l}" x2="${l}" y1="${t}" y2="${H - b}"/><line class="cax" x1="${l}" x2="${W - r}" y1="${H - b}" y2="${H - b}"/><line x1="${l}" x2="${W - r}" y1="${sy(mu)}" y2="${sy(mu)}" stroke="${CE}" stroke-width="2.5" stroke-dasharray="6 4"/><text class="ctx b" x="${W - r}" y="${sy(mu) - 6}" text-anchor="end" style="fill:${CE}">μ = ${dec(mu, DEC)}</text>${path ? `<path d="${path}" fill="none" stroke="${CX}" stroke-width="2.2"/>` : ''}${tk}<text class="ctx" x="${W / 2}" y="${H - 6}" text-anchor="middle">número de jugadas n</text></svg>`;
      const avg = LG.n ? LG.sum / LG.n : 0;
      $('#lg').innerHTML = `<div class="d-flex flex-wrap gap-1 mb-2 align-items-center"><b class="me-2">Repite el experimento:</b>${[1, 10, 100, 1000].map(n => `<button class="btn btn-sm btn-primary rounded-pill" data-a="lgPlay" data-v="${n}">+${n}</button>`).join('')}<button class="btn btn-sm btn-outline-secondary rounded-pill" data-a="lgRst">Reiniciar</button></div>${svg}
        <div class="d-flex flex-wrap gap-2 mt-2 align-items-center">${kpi('jugadas', LG.n, CX)}${kpi('último X', LG.last === null ? '—' : xs_(LG.last), CP, 1)}${kpi('promedio obtenido', LG.n ? dec(avg, DEC) : '—', CF, 2)}${kpi('E(X) teórica', dec(mu, DEC), CE, 3)}${LG.n ? kpi('diferencia', dec(Math.abs(avg - mu), DEC), CS, 4) : ''}</div>
        <div class="small text-muted mt-1">El promedio de las jugadas se «estabiliza» alrededor de μ: es la <b>ley de los grandes números</b>. Con pocas jugadas puede alejarse mucho; con miles se acerca.</div>`;
    }
    ACT.lgPlay = el => lgPlay(+el.dataset.v); ACT.lgRst = () => { lgReset(); lgR(); };
    RENDERS.push(esR);

    /* ===================== 6. Varianza, σ y Chebyshev ===================== */
    const VR = { tab: 'def', k: 2 };
    function vrR() {
      const m = M, rs = m.rows, mu = m.E, T = [['def', 'Por definición'], ['cor', 'Fórmula corta'], ['che', 'Chebyshev: k·σ']];
      $('#vr-ex').innerHTML = exBar();
      $('#vr-tabs').innerHTML = T.map(t => `<button class="${VR.tab === t[0] ? 'on' : ''}" style="--c:${CS}" data-a="vrTab" data-v="${t[0]}">${t[1]}</button>`).join('');
      const b = $('#vr-body');
      if (VR.tab === 'def') {
        const terms = rs.map(r => { const d = fsub(fint(r.x), mu), d2 = fmul(d, d); return { r, d, d2, t: fmul(d2, r.p) }; }), tot = sumF(terms.map(q => q.t));
        b.innerHTML = `<div class="small text-muted mb-1">Mide el «alejamiento promedio al cuadrado» respecto de μ = ${fi(ftx(mu))}.</div><div class="omega ${rs.length > 6 ? 'tall' : ''}"><table class="ntb"><tr><th>x</th><th>x − μ</th><th>(x − μ)²</th><th>p(x)</th><th>(x − μ)² · p(x)</th></tr>${terms.map((q, i) => `<tr style="--i:${i}"><td><b style="color:${CX}">${xs_(q.r.x)}</b></td><td>${fi(ftx(q.d))}</td><td>${fi(ftx(q.d2))}</td><td>${fi(ftx(q.r.p))}</td><td>${fi(ftx(q.t))}</td></tr>`).join('')}<tr class="cur"><td colspan="4"><b>σ² = Σ</b></td><td>${fi(ftx(tot))}</td></tr></table></div><div class="res-box mt-2">${fi(`\\sigma^2=${ftx(tot)}${tot.d === 1 ? '' : `\\approx ${decT(tot, DEC)}`}\\qquad \\sigma=\\sqrt{\\sigma^2}\\approx ${dec(m.sd, DEC)}`)}</div>`;
      } else if (VR.tab === 'cor') {
        b.innerHTML = `<div class="row g-3"><div class="col-lg-6">${stp(1, CP, 'E(X²): elevar x al cuadrado', fd(`E(X^2)=${sgnJoin(rs.map(r => `${xs_(r.x)}^2\\cdot ${ftx(r.p)}`))}=${ftx(m.E2)}`))}${stp(2, CE, 'μ²: elevar la esperanza', fd(`\\mu^2=\\left(${ftx(mu)}\\right)^2=${ftx(fmul(mu, mu))}`))}${stp(3, CS, 'Restar', fd(`\\sigma^2=E(X^2)-\\mu^2=${ftx(m.E2)}-${ftx(fmul(mu, mu))}=${colF(ftx(m.V), CS)}`))}${stp(4, CG, 'Raíz cuadrada', fd(`\\sigma=\\sqrt{${ftx(m.V)}}\\approx ${dec(m.sd, DEC)}`))}</div>
          <div class="col-lg-6"><div class="tip-box s-volt"><b>¿Por qué funciona?</b> Desarrolla $\\sum (x-\\mu)^2p(x)=\\sum x^2p(x)-2\\mu\\sum x\\,p(x)+\\mu^2\\sum p(x)=E(X^2)-2\\mu^2+\\mu^2=E(X^2)-\\mu^2$.<br><b>Error común:</b> $E(X^2)\\ne [E(X)]^2$ (salvo que X sea constante). Aquí: ${fi(ftx(m.E2))} ≠ ${fi(ftx(fmul(mu, mu)))}.</div></div></div>`;
      } else {
        const sd = m.sd, mu_ = fval(mu), k = VR.k, inc = rs.filter(r => Math.abs(r.x - mu_) < k * sd), pr = sumF(inc.map(r => r.p)), bound = k > 1 ? 1 - 1 / (k * k) : 0;
        b.innerHTML = `<div class="d-flex flex-wrap gap-3 align-items-center mb-2"><b>k =</b><input type="range" min="1" max="4" step="0.1" value="${k}" data-in="vrK" style="width:min(320px,80%)"><b>${dec(k, 1)}</b><span class="small text-muted">ventana: ${dec(mu_ - k * sd, 2)} < X < ${dec(mu_ + k * sd, 2)}</span></div><div class="row g-3"><div class="col-lg-6">${stemChart(m, { inc: inc.map(r => r.x) })}</div><div class="col-lg-6">
          ${stp(1, CX, 'Probabilidad exacta dentro de μ ± kσ', fd(`P(|X-\\mu|<${dec(k, 1)}\\sigma)=${inc.length ? sgnJoin(inc.map(r => ftx(r.p))) : '0'}=${colF(decT(pr, DEC), CX)}`))}${stp(2, CS, 'Cota de Chebyshev', k > 1 ? fd(`\\ge 1-\\frac{1}{k^2}=1-\\frac{1}{${dec(k * k, 2)}}=${colF(dec(bound, DEC), CS)}`) : 'Para $k\\le 1$ la cota no dice nada.')}<div class="${fval(pr) + 1e-12 >= bound ? 'ok-t' : 'no-t'} mt-1">${fval(pr) + 1e-12 >= bound ? `✓ ${decT(pr, DEC)} ≥ ${dec(bound, DEC)}: se cumple (la cota es conservadora).` : 'No se cumple (no debería pasar).'}</div></div></div>`;
      }
      math(b);
    }
    ACT.vrTab = el => { VR.tab = el.dataset.v; vrR(); }; INP.vrK = el => { VR.k = +el.value; vrR(); };
    RENDERS.push(vrR);

    /* ===================== 7. Transformaciones aX + b ===================== */
    const TR = { a: 2, b: 1 };
    function trR() {
      const m = M, rs = m.rows, a = TR.a, b = TR.b, ys = rs.map(r => ({ y: a * r.x + b, p: r.p, x: r.x })), Ey = sumF(ys.map(q => fmul(fint(q.y), q.p))), Ey2 = sumF(ys.map(q => fmul(fint(q.y * q.y), q.p))), Vy = fsub(Ey2, fmul(Ey, Ey));
      const Ef = fadd(fmul(fint(a), m.E), fint(b)), Vf = fmul(fint(a * a), m.V);
      $('#tr-ex').innerHTML = exBar();
      $('#tr-body').innerHTML = `<div class="d-flex flex-wrap gap-4 align-items-center mb-2"><div><b>a =</b> <b id="tr-av">${a}</b><br><input type="range" min="-4" max="4" step="1" value="${a}" data-in="trA" style="width:180px"></div><div><b>b =</b> <b id="tr-bv">${b}</b><br><input type="range" min="-10" max="10" step="1" value="${b}" data-in="trB" style="width:180px"></div><div class="res-box" style="font-size:1.1rem">${fi(`Y=${a}X${b < 0 ? '-' : '+'}${Math.abs(b)}`)}</div></div>
        <div class="row g-3"><div class="col-lg-6"><table class="ntb"><tr><th>x</th><th>y = ${a}x ${b < 0 ? '−' : '+'} ${Math.abs(b)}</th><th>p</th></tr>${ys.map((q, i) => `<tr style="--i:${i}"><td><b style="color:${CX}">${xs_(q.x)}</b></td><td><b style="color:${CS}">${xs_(q.y)}</b></td><td>${fi(ftx(q.p))}</td></tr>`).join('')}</table><div class="small text-muted mt-1">Las probabilidades no cambian: solo se reetiquetan los valores.</div></div>
        <div class="col-lg-6">${stp(1, CE, 'Esperanza', fd(`E(Y)=a\\,E(X)+b=${a}\\cdot ${ftx(m.E)}${b < 0 ? '-' : '+'}${Math.abs(b)}=${colF(ftx(Ef), CE)}`) + `<span class="${fcmp(Ef, Ey) === 0 ? 'ok-t' : 'no-t'}">${fcmp(Ef, Ey) === 0 ? '✓ coincide con calcularla desde la tabla de Y' : '✗'}: ${fi(ftx(Ey))}</span>`)}
        ${stp(2, CS, 'Varianza', fd(`\\mathrm{Var}(Y)=a^2\\,\\mathrm{Var}(X)=${a * a}\\cdot ${ftx(m.V)}=${colF(ftx(Vf), CS)}`) + `<span class="${fcmp(Vf, Vy) === 0 ? 'ok-t' : 'no-t'}">${fcmp(Vf, Vy) === 0 ? '✓ coincide con la tabla de Y' : '✗'}: ${fi(ftx(Vy))}</span><div class="small text-muted mt-1">Sumar b <b>desplaza</b> (no cambia σ); multiplicar por a <b>estira</b>: $\\sigma_Y=|a|\\,\\sigma_X=${dec(Math.abs(a) * m.sd, DEC)}$.</div>`)}</div></div>`;
      math($('#tr-body'));
    }
    INP.trA = el => { TR.a = +el.value; trR(); }; INP.trB = el => { TR.b = +el.value; trR(); };
    RENDERS.push(trR);

    /* ===================== 8. Bernoulli y binomial ===================== */
    const BI = { n: 4, p: F(1, 4) };
    const binom = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
    function biR() {
      const n = BI.n, p = BI.p, q = fsub(F(1), p), rows = Array.from({ length: n + 1 }, (_, x) => { const c = binom(n, x), pw = fmul(fpow(p, x), fpow(q, n - x)); return { x, c, pw, p: fmul(fint(c), pw) }; });
      const pseudo = { xs: rows.map(r => r.x), rows: rows.map(r => ({ x: r.x, p: r.p, F: F(0) })), D: rows.reduce((d, r) => lcm(d, r.p.d), 1) }; let acc = F(0); pseudo.rows.forEach(r => { acc = fadd(acc, r.p); r.F = acc; });
      const E = sumF(rows.map(r => fmul(fint(r.x), r.p))), Ef = fmul(fint(n), p), V = fmul(fint(n), fmul(p, q)), E2 = sumF(rows.map(r => fmul(fint(r.x * r.x), r.p))), Vt = fsub(E2, fmul(E, E));
      $('#bi-body').innerHTML = `<div class="d-flex flex-wrap gap-3 align-items-center mb-2"><div><b>n =</b> <b>${n}</b> ensayos<br><input type="range" min="1" max="8" value="${n}" data-in="biN" style="width:170px"></div><div><b>p =</b> prob. de «éxito»<div class="stchips">${[F(1, 5), F(1, 4), F(1, 3), F(1, 2), F(2, 3), F(3, 4)].map(f => `<button class="${fcmp(p, f) === 0 ? 'on' : ''}" data-a="biP" data-n="${f.n}" data-d="${f.d}">${f.n}/${f.d}</button>`).join('')}</div></div><div class="small text-muted">n = 1 es una <b>Bernoulli</b> (problema del ratón al azar); n = 4, p = ¼ es el problema de los ratones.</div></div>
        <div class="row g-3"><div class="col-lg-7"><div class="omega ${n > 5 ? 'tall' : ''}"><table class="ntb"><tr><th>x</th><th>C(n, x)</th><th>pˣ · qⁿ⁻ˣ</th><th>p(x)</th></tr>${rows.map((r, i) => `<tr style="--i:${i}"><td><b style="color:${CX}">${r.x}</b></td><td>${r.c}</td><td>${fi(ftx(r.pw))}</td><td>${fi(ftx(r.p))}</td></tr>`).join('')}<tr class="cur"><td><b>Σ</b></td><td>${Math.pow(2, n)}</td><td></td><td>${fi(ftx(sumF(rows.map(r => r.p))))}</td></tr></table></div></div>
        <div class="col-lg-5">${stemChart(pseudo)}${stp(1, CE, 'Esperanza', fd(`E(X)=np=${n}\\cdot ${ftx(p)}=${colF(ftx(Ef), CE)}`) + `<span class="${fcmp(Ef, E) === 0 ? 'ok-t' : 'no-t'}">✓ igual a Σ x·p(x) = ${fi(ftx(E))}</span>`)}${stp(2, CS, 'Varianza', fd(`\\sigma^2=npq=${n}\\cdot ${ftx(p)}\\cdot ${ftx(q)}=${colF(ftx(V), CS)}`) + `<span class="${fcmp(V, Vt) === 0 ? 'ok-t' : 'no-t'}">✓ igual a E(X²) − μ² = ${fi(ftx(Vt))}</span>`)}</div></div>`;
      math($('#bi-body'));
    }
    INP.biN = el => { BI.n = +el.value; biR(); }; ACT.biP = el => { BI.p = F(+el.dataset.n, +el.dataset.d); biR(); };
    RENDERS.push(biR);

    /* ===================== 9. Práctica ===================== */
    const rint = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = a => a[rint(0, a.length - 1)];
    const PR = { cur: null, ok: 0, tot: 0, shown: false, hint: false, res: null };
    function randTable(n, den) { let cuts; do { cuts = [0, ...Array.from({ length: n - 1 }, () => rint(1, den - 1)).sort((a, b) => a - b), den]; } while (cuts.some((c, i) => i && c === cuts[i - 1])); const ps = cuts.slice(1).map((c, i) => F(c - cuts[i], den)); const xs = []; while (xs.length < n) { const v = rint(-4, 9); if (!xs.includes(v)) xs.push(v); } xs.sort((a, b) => a - b); return { xs, ps }; }
    const tblHTML = (xs, ps, q) => `<table class="ntb ft"><tr><th>x</th>${xs.map(x => `<th style="color:${CX}">${xs_(x)}</th>`).join('')}</tr><tr><th>p(x)</th>${ps.map((p, i) => `<td>${q === i ? '<b style="color:#e03131">?</b>' : fi(ftx(p))}</td>`).join('')}</tr></table>`;
    const PGEN = [
      () => { const den = pick([8, 10, 12, 20]), t = randTable(4, den), q = rint(0, 3), rest = fsub(F(1), sumF(t.ps.filter((_, i) => i !== q))); return { lv: 1, q: `Completa la FDP: ¿cuánto vale $p(${xs_(t.xs[q])})$?${tblHTML(t.xs, t.ps, q)}`, ans: fval(t.ps[q]), tol: 0.0006, hint: 'La suma de todas las p(x) debe ser 1.', sol: fd(`p(${xs_(t.xs[q])})=1-\\left(${t.ps.filter((_, i) => i !== q).map(ftx).join('+')}\\right)=1-${ftx(sumF(t.ps.filter((_, i) => i !== q)))}=${ftx(t.ps[q])}`) }; },
      () => { const cs = pick([[1, 2, 3, 4], [2, 3, 5], [1, 1, 2, 4], [1, 3, 4], [4, 3, 2, 1]]), tot = cs.reduce((a, b) => a + b, 0), xs = cs.map((_, i) => i + 1); return { lv: 1, q: `Una FDP está dada por $p(x)=k\\cdot c(x)$ con la tabla de pesos siguiente. Halla $k$.<table class="ntb ft"><tr><th>x</th>${xs.map(x => `<th>${x}</th>`).join('')}</tr><tr><th>p(x)</th>${cs.map(c => `<td>${fi(c === 1 ? 'k' : `${c}k`)}</td>`).join('')}</tr></table>`, ans: 1 / tot, tol: 0.0006, hint: 'Suma los coeficientes e iguala a 1.', sol: fd(`${cs.join('+')}=${tot}\\Rightarrow ${tot}k=1\\Rightarrow k=\\frac{1}{${tot}}`) }; },
      () => { const den = pick([10, 20]), t = randTable(pick([3, 4]), den), E = sumF(t.xs.map((x, i) => fmul(fint(x), t.ps[i]))); return { lv: 2, q: `Calcula la esperanza $E(X)$ (fracción o decimal).${tblHTML(t.xs, t.ps)}`, ans: fval(E), tol: 0.006, hint: 'E(X) = Σ x · p(x).', sol: fd(`E(X)=${sgnJoin(t.xs.map((x, i) => `${xs_(x)}\\cdot ${ftx(t.ps[i])}`))}=${ftx(E)}`) }; },
      () => { const den = pick([10, 20]), t = randTable(4, den), j = rint(1, 3), pr = sumF(t.ps.filter((_, i) => i >= j)); return { lv: 2, q: `Calcula $P(X\\ge ${xs_(t.xs[j])})$.${tblHTML(t.xs, t.ps)}`, ans: fval(pr), tol: 0.0006, hint: 'Suma las p(x) de los valores x ≥ el dado (o usa 1 − F).', sol: fd(`P(X\\ge ${xs_(t.xs[j])})=${t.ps.filter((_, i) => i >= j).map(ftx).join('+')}=${ftx(pr)}`) }; },
      () => { const c = rint(1, 4); return { lv: 2, q: `Se lanza un dado justo. Si sale 6 el jugador gana $g$ pesos; en otro caso paga $${c}. ¿Cuánto debe valer $g$ para que el juego sea <b>justo</b> (E = 0)?`, ans: 5 * c, tol: 0.001, hint: 'Plantea E(X) = g·(1/6) − c·(5/6) = 0.', sol: fd(`E=\\frac{1}{6}g-\\frac{5}{6}\\cdot ${c}=0\\Rightarrow g=5\\cdot ${c}=${5 * c}`) }; },
      () => { const n = rint(3, 5), k = rint(1, n - 1), c = binom(n, k); return { lv: 2, q: `Se lanzan ${n} monedas justas. Sea $X$ el número de águilas. Calcula $P(X=${k})$.`, ans: c / Math.pow(2, n), tol: 0.0006, hint: `Hay C(${n},${k}) resultados con ${k} águilas y cada uno tiene probabilidad (½)^${n}.`, sol: fd(`P(X=${k})=\\binom{${n}}{${k}}\\left(\\frac{1}{2}\\right)^{${n}}=\\frac{${c}}{${Math.pow(2, n)}}=${ftx(F(c, Math.pow(2, n)))}`) }; },
      () => { const den = 10, t = randTable(3, den), E = sumF(t.xs.map((x, i) => fmul(fint(x), t.ps[i]))), E2 = sumF(t.xs.map((x, i) => fmul(fint(x * x), t.ps[i]))), V = fsub(E2, fmul(E, E)); return { lv: 3, q: `Calcula la desviación estándar $\\sigma$ (2 decimales).${tblHTML(t.xs, t.ps)}`, ans: Math.sqrt(fval(V)), tol: 0.011, hint: 'σ² = E(X²) − μ²; después la raíz cuadrada.', sol: fd(`\\mu=${ftx(E)},\\quad E(X^2)=${ftx(E2)},\\quad \\sigma^2=${ftx(V)},\\quad \\sigma\\approx ${dec(Math.sqrt(fval(V)), 3)}`) }; }
    ];
    function prNew() { let g; do { g = pick(PGEN)(); } while (g.ans !== g.ans || (PR.cur && g.q === PR.cur.q)); PR.cur = g; PR.res = null; PR.shown = false; PR.hint = false; prR(); }
    const parseAns = s => { s = String(s).trim().replace(',', '.').replace('−', '-'); if (!s) return NaN; const m = s.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(-?\d+(?:\.\d+)?)$/); if (m) return +m[1] / +m[2]; return /^-?\d*\.?\d+$/.test(s) ? +s : NaN; };
    function prR() {
      const g = PR.cur; if (!g) return;
      $('#pr-body').innerHTML = `<div class="d-flex justify-content-between flex-wrap gap-2 mb-2"><span class="lvb lv${g.lv}" style="--c:${['', '#2f9e44', '#f08c00', '#e03131'][g.lv]}">${['', 'Básico', 'Intermedio', 'Avanzado'][g.lv]}</span><span class="small fw-bold">Aciertos: ${PR.ok} de ${PR.tot}</span></div><div class="mb-3">${g.q}</div>
        <div class="d-flex flex-wrap gap-2 align-items-center"><input class="form-control w-auto" id="pr-in" placeholder="Respuesta (3/8 o 0.375)" data-enter="prChk" autocomplete="off" ${PR.res !== null ? 'disabled' : ''}><button class="btn btn-primary rounded-pill" data-a="prChk" ${PR.res !== null ? 'disabled' : ''}><i class="bi bi-check2 me-1"></i>Comprobar</button><button class="btn btn-outline-secondary rounded-pill" data-a="prHint"><i class="bi bi-lightbulb me-1"></i>Pista</button><button class="btn btn-outline-dark rounded-pill" data-a="prSol"><i class="bi bi-eye me-1"></i>Solución</button><button class="btn btn-success rounded-pill" data-a="prNew"><i class="bi bi-arrow-repeat me-1"></i>Otro problema</button></div>
        ${PR.hint ? `<div class="tip-box s-volt mt-2"><i class="bi bi-lightbulb-fill me-1"></i>${g.hint}</div>` : ''}${PR.res === true ? '<div class="tip-box s-ok mt-2 ok-t">¡Correcto! 🎉</div>' : PR.res === false ? '<div class="tip-box s-res mt-2 no-t">No coincide. Revisa la pista o la solución e inténtalo de nuevo.</div>' : ''}${PR.shown ? `<div class="mt-2">${g.sol}</div>` : ''}`;
      math($('#pr-body'));
    }
    ACT.prNew = () => prNew(); ACT.prHint = () => { PR.hint = true; prR(); }; ACT.prSol = () => { PR.shown = true; prR(); };
    ACT.prChk = () => { const v = parseAns($('#pr-in').value); if (isNaN(v)) { PR.res = false; prR(); return; } const ok = Math.abs(v - PR.cur.ans) <= PR.cur.tol; PR.tot++; if (ok) { PR.ok++; PR.res = true; PR.shown = true; } else PR.res = false; prR(); };

    /* ===================== Manual y formulario ===================== */
    const MN = { k: 'fdp', q: '' };
    const cx0 = () => M, exT = () => EXS[S.ex].tit;
    const tabTx = m => `x: ${m.xs.map(xs_).join(', ')} · p(x): ${m.rows.map(r => r.p.d === 1 ? r.p.n : r.p.n + '/' + r.p.d).join(', ')}`;
    function manDefs() {
      const m = M, ex = m.ex, D = m.D, r1 = m.rows[Math.min(1, m.rows.length - 1)];
      const ORD = ['funcion', 'reales', 'intervalos', 'espacio', 'arbol', 'condic', 'sinrem', 'va', 'dominio', 'fdp', 'cond', 'acum', 'prob', 'esp', 'eprop', 'juego', 'lgn', 'var', 'sd', 'cheb', 'bern', 'bin', 'unif'];
      return [
        { k: 'funcion', cat: 'a', t: 'Función: dominio, codominio y rango', c: '#2f9e44',
          def: R`Una <b>función</b> $f:A\to B$ es una <b>regla de correspondencia</b> que asigna a <b>cada</b> elemento $x$ del conjunto $A$ <b>un único</b> elemento $f(x)$ del conjunto $B$. El conjunto $A$ es el <b>dominio</b>; $B$ es el <b>codominio</b> (o contradominio); y el conjunto de imágenes que realmente se alcanzan es el <b>rango</b> (o imagen).`,
          thm: [R`<b>Unicidad:</b> cada $x$ del dominio tiene exactamente una imagen (prueba de la recta vertical en la gráfica). Dos $x$ distintas sí pueden tener la misma imagen.`, R`<b>Rango ⊆ codominio:</b> el rango es una parte (o todo) del codominio. Si coinciden, la función es <b>sobreyectiva</b>.`, R`<b>Restricciones del dominio en ℝ:</b> no se puede dividir entre 0 ($\frac{1}{x}$: $x\ne 0$) ni sacar raíz par de un negativo ($\sqrt{x}$: $x\ge 0$).`, R`<b>Una V.A. es una función:</b> $X:\Omega\toℝ$ tiene como dominio el espacio muestral $\Omega$, como codominio los reales y como rango $R_X$, el conjunto (finito) de valores que toma.`],
          f: [R`f:A\to B,\qquad y=f(x)`, R`\mathrm{Dom}(f)=A`, R`R_f=\{\,f(x) : x\in A\,\}\subseteq B`], dn: [['A', 'conjunto de partida (dominio)'], ['B', 'conjunto de llegada (codominio o contradominio)'], [R`f(x)`, 'imagen de x'], [R`R_f`, 'rango o imagen de la función']],
          use: 'Identifica de dónde salen los datos (dominio), qué regla se aplica y qué valores se obtienen realmente (rango). En probabilidad: dominio = resultados, regla = definición de X, rango = valores posibles de X.',
          ex: () => `«${exT()}»: dominio $\\Omega$ (${m.outs.length} resultados), regla: ${ex.rule}; codominio $ℝ$; rango $R_X=\\{${m.xs.map(xs_).join(',\\ ')}\\}$.` },
        { k: 'reales', cat: 'a', t: 'Dominio y rango en la recta real', c: '#1864ab',
          def: R`Cuando una función real $f:ℝ\toℝ$ no tiene restricciones, su <b>dominio son todos los reales</b> (el eje $x$ completo, de $-\infty$ a $\infty$) y el codominio es $ℝ$ (el eje $y$). El <b>rango</b> puede ser todos los reales o solo una parte (un intervalo).`,
          thm: [R`<b>Intervalos:</b> $[a,b]$ incluye los extremos (círculo lleno); $(a,b)$ no los incluye (círculo vacío); $[0,\infty)$ significa $x\ge 0$. $ℝ\setminus\{0\}$ son todos los reales menos el 0.`, R`<b>Ejemplos:</b> $f(x)=2x+1$ tiene dominio y rango $ℝ$; $f(x)=x^2$ tiene dominio $ℝ$ y rango $[0,\infty)$; $f(x)=\sqrt{x}$ tiene dominio y rango $[0,\infty)$.`],
          f: [R`\mathrm{Dom}(f)=ℝ\quad(x\inℝ)`, R`R_f\subseteqℝ\quad(y\inℝ)`, R`[a,b]=\{x\inℝ: a\le x\le b\}`], dn: [[R`ℝ`, 'conjunto de los números reales'], [R`\infty`, 'infinito (no es un número, indica que no hay tope)']],
          use: 'Para el dominio pregunta «¿qué x no puedo usar?»; para el rango pregunta «¿qué valores de y se alcanzan?». Dibújalos como segmentos sobre las rectas.',
          ex: () => `«${exT()}»: la V.A. sale de $\\Omega$ hacia $ℝ$, pero solo toma ${m.xs.length} valores: $R_X=\\{${m.xs.map(xs_).join(',\\ ')}\\}\\subsetℝ$.` },
        { k: 'intervalos', cat: 'a', t: 'Intervalos abiertos y cerrados', c: '#7048e8',
          def: R`Un <b>intervalo</b> es el conjunto de todos los reales entre dos extremos. Es <b>abierto</b> si no incluye el extremo (se escribe con paréntesis y en la gráfica lleva <b>círculo vacío ○</b>) y <b>cerrado</b> si lo incluye (corchete y <b>círculo relleno ●</b>). Puede ser mixto (semiabierto).`,
          thm: [R`<b>Desigualdad estricta</b> ($<$, $>$) → extremo <b>excluido</b> → paréntesis y círculo vacío. <b>Desigualdad con «igual»</b> ($\le$, $\ge$) → extremo <b>incluido</b> → corchete y círculo relleno.`, R`<b>El infinito</b> ($\infty$, $-\infty$) siempre lleva paréntesis, porque no es un número que se pueda alcanzar.`, R`<b>Cuidado:</b> $(x,3)$ con paréntesis es abierto (círculo vacío). El 3 se incluye con corchete: $(x,3]$ o $[x,3]$. Así, $x\le 3$ es $(-\infty,3]$.`, R`<b>En probabilidad:</b> $P(X<a)$ no cuenta el valor $a$, pero $P(X\le a)=F(a)$ sí lo cuenta. En una V.A. discreta la diferencia es justo $P(X=a)$.`],
          f: [R`x<a\iff x\in(-\infty,a)\qquad x\le a\iff x\in(-\infty,a]`, R`x>a\iff x\in(a,\infty)\qquad x\ge a\iff x\in[a,\infty)`, R`a<x<b\iff x\in(a,b)\qquad a\le x\le b\iff x\in[a,b]`, R`P(X\le a)-P(X<a)=P(X=a)`], dn: [['a, b', 'extremos del intervalo'], ['( )', 'extremo no incluido: círculo vacío'], ['[ ]', 'extremo incluido: círculo relleno'], [R`F(a)`, 'FDP acumulada, P(X ≤ a)']],
          use: 'Traduce la desigualdad del enunciado: ¿trae «o igual»? entonces corchete y círculo relleno; si no, paréntesis y círculo vacío. Luego marca qué valores de X caen en el intervalo y suma sus probabilidades.',
          ex: () => { const xs = m.xs, v = xs[Math.min(1, xs.length - 1)], lt = m.rows.filter(r => r.x < v), le = m.rows.filter(r => r.x <= v); return `«${exT()}», con $a=${xs_(v)}$: $P(X<${xs_(v)})$ usa solo {${lt.map(r => xs_(r.x)).join(', ') || '∅'}} (círculo vacío); $P(X\\le ${xs_(v)})$ usa {${le.map(r => xs_(r.x)).join(', ')}} (círculo relleno): la diferencia es el valor ${xs_(v)} mismo.`; } },
        { k: 'sinrem', cat: 'a', t: 'Con y sin remplazo; árbol que se detiene', c: '#e8590c',
          def: R`Un muestreo es <b>con remplazo</b> cuando lo extraído se devuelve: las extracciones son <b>independientes</b> y las probabilidades no cambian. Es <b>sin remplazo</b> cuando no se devuelve: cada extracción <b>depende</b> de las anteriores y se usan probabilidades <b>condicionales</b>.`,
          thm: [R`<b>Sin remplazo</b> (monedero, etiquetas, estudiantes): en la 2.ª extracción quedan $N-1$ elementos, y las probabilidades se calculan con lo que queda: $P(B\mid A)=\frac{\text{quedan de }B}{N-1}$.`, R`<b>Con remplazo</b> (las 3 drogas, ratones, pacientes): cada nivel repite las mismas probabilidades y el modelo es binomial $B(n,p)$.`, R`<b>Árbol que se detiene:</b> si el experimento termina al ocurrir algo (acertar la cara), esa rama no se sigue abriendo. Hay <b>menos hojas</b> y varias hojas pueden dar el mismo valor de $X$ (p. ej. $X=4$ junta FFFA y FFFF).`, R`<b>Ramas imposibles:</b> si una combinación no puede ocurrir (sacar dos veces la única moneda de $2), su probabilidad es 0 y no se dibuja.`],
          f: [R`P(A\cap B)=P(A)\cdot P(B\mid A)`, R`E(X_1+X_2)=E(X_1)+E(X_2)`], dn: [[R`P(B\mid A)`, 'probabilidad de B sabiendo que ya ocurrió A'], [R`N`, 'total de elementos antes de extraer']],
          use: 'Pregunta primero: ¿se devuelve lo extraído? Si no, en cada nivel actualiza cuántos quedan y cuántos son de cada tipo. Luego multiplica a lo largo de la rama y agrupa por el valor de X.',
          ex: () => { const e = EXS.find(q => q.id === 'mnd'), mm = modelOf(e); return `Monedero (5 de 10 pesos, 4 de 5, 1 de 2), sin remplazo: $P(10,10)=\\frac{5}{10}\\cdot\\frac{4}{9}=\\frac{2}{9}$; la media es $\\mu=${ftx(mm.E)}=${dec(fval(mm.E), 2)}$ pesos.`; } },
        { k: 'va', cat: 'a', t: 'Variable aleatoria (V.A.)', c: CX,
          def: R`Una <b>variable aleatoria</b> es una función $X$ que asigna un <b>número real</b> a cada resultado $\omega$ del espacio muestral $\Omega$. Es <b>discreta</b> si solo puede tomar un número finito (o numerable) de valores.`,
          thm: [R`<b>Notación:</b> la mayúscula $X$ es la variable; la minúscula $x$ es uno de sus valores. $\{X=x\}$ es el evento formado por los resultados cuyo valor es $x$.`, R`<b>Una experiencia, muchas V.A.:</b> con 3 monedas, «n.º de águilas», «dinero ganado» o «águilas − soles» son variables distintas con FDP distintas.`],
          f: [R`X:\Omega\toℝ`, R`\{X=x\}=\{\omega\in\Omega : X(\omega)=x\}`], dn: [[R`\Omega`, 'espacio muestral'], [R`X(\omega)`, 'valor que X asigna al resultado ω'], [R`R_X`, 'rango: conjunto de valores posibles de X']],
          use: 'Lee el enunciado y pregunta: ¿qué número se le asigna a cada resultado? Esa regla es la V.A. y suele empezar con «sea X la variable que asocia…».',
          ex: () => `En «${exT()}»: ${ex.va} Rango: $R_X=\\{${m.xs.map(xs_).join(',\\ ')}\\}$.` },
        { k: 'espacio', cat: 'a', t: 'Espacio muestral y probabilidad', c: CP,
          def: R`El <b>espacio muestral</b> $\Omega$ es el conjunto de <b>todos los resultados posibles</b> de un experimento aleatorio. Un <b>evento</b> es un subconjunto de $\Omega$.`,
          thm: [R`<b>Regla de Laplace:</b> si los resultados son igualmente probables, $P(A)=\dfrac{n(A)}{n(\Omega)}$.`, R`<b>Principio multiplicativo:</b> si el experimento tiene $k$ etapas con $n_1,\dots,n_k$ opciones, $n(\Omega)=n_1\cdot n_2\cdots n_k$.`, R`<b>Axioma:</b> las probabilidades de todos los resultados de $\Omega$ suman 1.`],
          f: [R`P(A)=\frac{n(A)}{n(\Omega)}`, R`n(\Omega)=n_1\cdot n_2\cdots n_k`, R`\sum_{\omega\in\Omega}P(\omega)=1`], dn: [[R`n(A)`, 'casos favorables'], [R`n(\Omega)`, 'casos posibles'], [R`n_i`, 'opciones en la etapa i']],
          use: 'Enumera Ω con un árbol o una cuadrícula, asigna su probabilidad a cada resultado y comprueba que sumen 1 antes de seguir.',
          ex: () => `«${exT()}»: $n(\\Omega)=${m.outs.length}$ resultados; la suma de sus probabilidades es $${ftx(sumF(m.outs.map(o => o.pr)))}$.` },
        { k: 'arbol', cat: 'a', t: 'Diagrama de árbol y regla del producto', c: '#e8590c',
          def: R`Un <b>diagrama de árbol</b> representa un experimento hecho en <b>etapas</b>: cada nivel son las opciones de una etapa y cada rama lleva su probabilidad. Cada trayectoria completa es un resultado de $\Omega$.`,
          thm: [R`<b>Regla del producto:</b> $P(A\cap B)=P(A)\cdot P(B\mid A)$; con eventos independientes, $P(A\cap B)=P(A)\,P(B)$. La probabilidad de una hoja es el <b>producto</b> de las probabilidades de sus ramas.`, R`<b>Ramas que salen de un mismo nodo suman 1.</b> Y las probabilidades de todas las hojas también suman 1.`],
          f: [R`P(\omega)=p_1\cdot p_2\cdots p_k`, R`P(A\cap B)=P(A)\,P(B)\quad(\text{independientes})`], dn: [[R`p_i`, 'probabilidad de la rama elegida en la etapa i']],
          use: 'Dibuja un nivel por etapa, escribe la probabilidad en cada rama y multiplica a lo largo del camino. Si se pide «o», suma hojas; si se pide «y», multiplica ramas.',
          ex: () => { const o = m.outs[S.leaf] || m.outs[0]; return `«${exT()}», resultado ${o.lab}: $P=${o.parts.map(ftx).join('\\cdot ')}=${ftx(o.pr)}$.`; } },
        { k: 'condic', cat: 'a', t: 'Probabilidad condicional en el árbol', c: '#e03131',
          def: R`La <b>probabilidad condicional</b> $P(B\mid A)$ es la probabilidad de que ocurra $B$ <b>sabiendo que ya ocurrió</b> $A$. En un árbol, las ramas del segundo nivel llevan probabilidades que <b>dependen</b> de la rama del primer nivel.`,
          thm: [R`<b>Regla del producto general:</b> $P(A\cap B)=P(A)\cdot P(B\mid A)$. La probabilidad de cada hoja es el producto de las ramas de su camino.`, R`<b>Ramas que salen de un mismo nodo suman 1</b> (p. ej. $P(+\mid E)+P(-\mid E)=1$), pero ramas de nodos distintos no tienen por qué ser iguales.`, R`<b>Pruebas diagnósticas:</b> sensibilidad $=P(+\mid\text{enfermo})$; especificidad $=P(-\mid\text{sano})$; falso negativo $=1-$ sensibilidad; falso positivo $=1-$ especificidad.`],
          f: [R`P(A\cap B)=P(A)\cdot P(B\mid A)`, R`P(B\mid A)=\frac{P(A\cap B)}{P(A)}`, R`P(B)=\sum_i P(A_i)\,P(B\mid A_i)`], dn: [['A, B', 'eventos'], [R`P(B\mid A)`, 'probabilidad de B dado A'], [R`A_i`, 'eventos de la primera etapa (suman 1)']],
          use: 'Cuando la segunda etapa cambia según lo que pasó en la primera (medicina, calidad, fallas en cadena): escribe en cada rama la probabilidad condicional y multiplica a lo largo del camino.',
          ex: () => `Prueba diagnóstica: $P(E\\cap +)=P(E)\\cdot P(+\\mid E)=\\frac{1}{5}\\cdot\\frac{9}{10}=\\frac{9}{50}$; $P(S\\cap +)=\\frac{4}{5}\\cdot\\frac{1}{10}=\\frac{2}{25}$.` },
        { k: 'dominio', cat: 'a', t: 'Dominio, rango y agrupación', c: CE,
          def: R`Como $X$ es una función, su <b>dominio</b> es $\Omega$ y su <b>rango</b> $R_X$ es el conjunto de valores que toma. Varios resultados pueden tener el mismo valor de $X$.`,
          thm: [R`<b>Teorema (probabilidad de un valor):</b> $P(X=x)$ es la suma de las probabilidades de <b>todos</b> los resultados $\omega$ con $X(\omega)=x$.`],
          f: [R`P(X=x)=\sum_{\omega:\,X(\omega)=x}P(\omega)`], dn: [[R`\omega`, 'resultado de Ω'], [R`X(\omega)`, 'valor asignado']],
          use: 'Marca en Ω los resultados con el mismo valor de X, cuéntalos o súmalos y obtén p(x).',
          ex: () => `«${exT()}»: $P(X=${xs_(r1.x)})$ reúne ${r1.n} resultado(s): $${r1.n}\\cdot ${ftx(r1.g[0].pr)}=${ftx(r1.p)}$.` },
        { k: 'fdp', cat: 'b', t: 'FDP: función de distribución de probabilidad', c: CP,
          def: R`La <b>función de distribución de probabilidad</b> (FDP; también llamada <i>función de masa de probabilidad</i>) de una V.A. discreta $X$ es $p(x)=P(X=x)$: da la probabilidad de <b>cada valor</b> del rango. Se presenta como tabla, gráfica de barras o función por casos. <span class="text-muted">(El nombre «función de densidad» se reserva para variables continuas.)</span>`,
          thm: [R`<b>Probabilidad de un evento:</b> $P(X\in A)=\sum_{x\in A}p(x)$.`, R`<b>Condición necesaria y suficiente:</b> una tabla es una FDP si y solo si $0\le p(x)\le 1$ y $\sum p(x)=1$.`],
          f: [R`p(x)=P(X=x)`, R`P(X\in A)=\sum_{x\in A}p(x)`], dn: [['x', 'valor del rango'], [R`p(x)`, 'probabilidad de ese valor']],
          use: 'Agrupa Ω por valor de X, suma probabilidades y presenta la tabla ordenada de menor a mayor. Verifica siempre que la suma sea 1.',
          ex: () => `«${exT()}»: ${tabTx(m)}.` },
        { k: 'cond', cat: 'b', t: 'Condiciones de una FDP (hallar k)', c: CG,
          def: R`Para que una tabla o fórmula sea una FDP debe cumplir <b>dos condiciones</b>: ninguna probabilidad negativa ni mayor que 1, y que todas sumen exactamente 1.`,
          thm: [R`<b>Normalización:</b> si $p(x)$ contiene una constante desconocida $k$, se plantea $\sum p(x)=1$ y se despeja $k$.`, R`<b>Se puede violar de dos formas:</b> una $p(x)<0$ o $\sum p(x)\ne 1$ (faltan o sobran probabilidades).`],
          f: [R`0\le p(x)\le 1`, R`\sum_x p(x)=1`], dn: [[R`p(x)`, 'probabilidad del valor x']],
          use: 'Suma las probabilidades. Si piden «halla k», factoriza k en la suma, iguala a 1 y despeja.',
          ex: () => `«${exT()}»: $${m.rows.map(r => overTx(r.p, D)).join('+')}=${overTx(m.sum, D)}=1$ ✓.` },
        { k: 'acum', cat: 'b', t: 'FDP acumulada F(x)', c: CF,
          def: R`La <b>función de distribución acumulada</b> es $F(x)=P(X\le x)$: la probabilidad de que $X$ valga <b>a lo más</b> $x$. Para una V.A. discreta es una función <b>escalonada</b>.`,
          thm: [R`<b>Propiedades:</b> no decreciente; $F(-\infty)=0$ y $F(+\infty)=1$; continua por la derecha; salta en cada valor de X una altura $p(x)$.`, R`<b>Recuperar la FDP:</b> $p(x_i)=F(x_i)-F(x_{i-1})$. <b>Intervalos:</b> $P(a<X\le b)=F(b)-F(a)$.`],
          f: [R`F(x)=P(X\le x)=\sum_{x_i\le x}p(x_i)`, R`p(x_i)=F(x_i)-F(x_{i-1})`, R`P(a<X\le b)=F(b)-F(a)`], dn: [[R`x_i`, 'valores del rango'], [R`F(x)`, 'probabilidad acumulada']],
          use: 'Suma en cascada la columna p(x). En la gráfica: punto lleno en el extremo izquierdo de cada escalón y vacío en el derecho.',
          ex: () => `«${exT()}»: ${m.rows.map(r => `$F(${xs_(r.x)})=${ftx(r.F)}$`).join(' · ')}.` },
        { k: 'prob', cat: 'b', t: 'Calcular probabilidades con p(x) y F(x)', c: '#1098ad',
          def: R`Cualquier probabilidad sobre $X$ se obtiene <b>sumando</b> las $p(x)$ de los valores que cumplen la condición, o con la acumulada $F$.`,
          thm: [R`<b>Complemento:</b> $P(X>a)=1-P(X\le a)=1-F(a)$.`, R`<b>Desigualdades estrictas:</b> $P(X<a)=F(a)-p(a)$ y $P(X\ge a)=1-F(a)+p(a)$ (en variables discretas, ≤ y < no son lo mismo).`],
          f: [R`P(X\le a)=F(a)`, R`P(X>a)=1-F(a)`, R`P(a\le X\le b)=F(b)-F(a)+p(a)`], dn: [['a, b', 'valores del rango']],
          use: 'Marca en la tabla los valores incluidos. Si son muchos, suma los que faltan y resta de 1.',
          ex: () => { const a = m.rows[Math.max(0, m.rows.length - 2)]; return `«${exT()}»: $P(X>${xs_(a.x)})=1-F(${xs_(a.x)})=1-${ftx(a.F)}=${ftx(fsub(F(1), a.F))}$.`; } },
        { k: 'esp', cat: 'c', t: 'Esperanza matemática E(X)', c: CE,
          def: R`La <b>esperanza</b> (valor esperado o media) de una V.A. discreta es el <b>promedio ponderado</b> de sus valores, usando como pesos sus probabilidades: $\mu=E(X)=\sum x\,p(x)$.`,
          thm: [R`<b>Interpretación:</b> es el promedio a largo plazo (ley de los grandes números) y el <b>centro de gravedad</b> de la distribución: la balanza se equilibra en $\mu$.`, R`<b>No tiene que ser un valor posible</b> de $X$ (p. ej. 3.5 en un dado). <b>Esperanza de una función:</b> $E[g(X)]=\sum g(x)\,p(x)$.`],
          f: [R`\mu=E(X)=\sum x\,p(x)`, R`E[g(X)]=\sum g(x)\,p(x)`], dn: [['x', 'valor de X'], [R`p(x)`, 'su probabilidad']],
          use: 'Agrega a la tabla la columna x·p(x) y suma. Sirve para decidir si un juego conviene y para comparar opciones.',
          ex: () => `«${exT()}»: $E(X)=${sgnJoin(m.rows.map(r => `${xs_(r.x)}\\cdot ${ftx(r.p)}`))}=${ftx(m.E)}$.` },
        { k: 'eprop', cat: 'c', t: 'Propiedades de E y transformaciones aX + b', c: CE,
          def: R`La esperanza es un operador <b>lineal</b>: la esperanza de una transformación lineal de $X$ es la misma transformación aplicada a $E(X)$.`,
          thm: [R`$E(c)=c$ y $E(aX+b)=a\,E(X)+b$.`, R`$E(X+Y)=E(X)+E(Y)$ (aunque X e Y no sean independientes).`, R`<b>Varianza:</b> $\mathrm{Var}(aX+b)=a^2\,\mathrm{Var}(X)$; sumar una constante no cambia la dispersión.`],
          f: [R`E(aX+b)=a\,E(X)+b`, R`\mathrm{Var}(aX+b)=a^{2}\,\mathrm{Var}(X)`, R`\sigma_{aX+b}=|a|\,\sigma_X`], dn: [['a, b', 'constantes']],
          use: 'Si cambian la moneda, la escala o el costo de entrada, no recalcules: transforma μ y σ con estas fórmulas.',
          ex: () => `«${exT()}», $Y=2X+1$: $E(Y)=2\\cdot ${ftx(m.E)}+1=${ftx(fadd(fmul(F(2), m.E), F(1)))}$; $\\mathrm{Var}(Y)=4\\cdot ${ftx(m.V)}=${ftx(fmul(F(4), m.V))}$.` },
        { k: 'var', cat: 'c', t: 'Varianza σ²', c: CS,
          def: R`La <b>varianza</b> mide la dispersión de $X$ alrededor de $\mu$: el promedio ponderado de los <b>cuadrados</b> de las desviaciones, $\sigma^2=E[(X-\mu)^2]$.`,
          thm: [R`<b>Fórmula corta:</b> $\sigma^2=E(X^2)-\mu^2$ (se deduce desarrollando el cuadrado). Es mucho más cómoda con fracciones.`, R`<b>Propiedades:</b> $\sigma^2\ge 0$; vale 0 solo si $X$ es constante. En general $E(X^2)\ne[E(X)]^2$.`],
          f: [R`\sigma^2=\sum (x-\mu)^2\,p(x)`, R`\sigma^2=E(X^2)-\mu^2`, R`E(X^2)=\sum x^2\,p(x)`], dn: [[R`\mu`, 'esperanza E(X)'], [R`E(X^2)`, 'esperanza de X al cuadrado']],
          use: 'Agrega las columnas x²·p(x), suma para E(X²) y resta μ². Para restar fracciones usa el común denominador (MCD).',
          ex: () => `«${exT()}»: $\\sigma^2=${ftx(m.E2)}-\\left(${ftx(m.E)}\\right)^2=${ftx(m.V)}\\approx ${decT(m.V, DEC)}$.` },
        { k: 'sd', cat: 'c', t: 'Desviación estándar σ', c: CS,
          def: R`La <b>desviación estándar</b> es la raíz cuadrada positiva de la varianza, $\sigma=\sqrt{\sigma^2}$. Se expresa en las <b>mismas unidades</b> que $X$.`,
          thm: [R`<b>Interpretación:</b> es la «distancia típica» de $X$ a $\mu$. Más σ = resultados más dispersos = más riesgo.`, R`<b>Regla práctica:</b> la mayor parte de la probabilidad queda en $\mu\pm 2\sigma$ (Chebyshev garantiza al menos 75 %).`],
          f: [R`\sigma=\sqrt{\sigma^2}=\sqrt{E(X^2)-\mu^2}`], dn: [[R`\sigma^2`, 'varianza']],
          use: 'Reporta μ y σ juntos: «en promedio μ, con variación típica σ». Compara riesgos entre opciones con el mismo μ.',
          ex: () => `«${exT()}»: $\\sigma=\\sqrt{${ftx(m.V)}}\\approx ${dec(m.sd, DEC)}$.` },
        { k: 'juego', cat: 'c', t: 'Juego justo y valor esperado', c: '#f08c00',
          def: R`Un juego es <b>justo</b> si la esperanza de la ganancia es 0. Es <b>favorable</b> si $E>0$ y <b>desfavorable</b> si $E<0$.`,
          thm: [R`<b>Precio justo:</b> lo que debería costar participar es $E(\text{premio})$, de modo que $E(\text{ganancia})=E(\text{premio})-\text{costo}=0$.`, R`En una sola jugada puede pasar cualquier cosa; la esperanza describe el resultado <b>promedio a la larga</b>.`],
          f: [R`E(G)=\sum g\,p(g)`, R`\text{costo justo}=E(\text{premio})`], dn: [['G', 'ganancia (negativa = pérdida)']],
          use: 'Define X como ganancia neta (premio menos lo pagado) y calcula E(X). El signo decide.',
          ex: () => `Dado, gana $5 si sale 6 y paga $1 si no: $E=5\\cdot\\frac{1}{6}-1\\cdot\\frac{5}{6}=0$ → juego justo. Problema actual: $E=${ftx(m.E)}$.` },
        { k: 'lgn', cat: 'd', t: 'Ley de los grandes números', c: '#0ca678',
          def: R`Al repetir un experimento muchas veces de forma independiente, el <b>promedio</b> de los resultados se acerca a la esperanza $\mu$.`,
          thm: [R`<b>Ley débil:</b> para todo $\varepsilon>0$, $P(|\bar X_n-\mu|>\varepsilon)\to 0$ cuando $n\to\infty$.`, R`<b>Aclaración:</b> no hay «compensación» (la moneda no «se acuerda»): el promedio converge porque los nuevos datos diluyen las desviaciones.`],
          f: [R`\bar X_n=\frac{X_1+X_2+\cdots+X_n}{n}\to\mu`], dn: [[R`\bar X_n`, 'promedio de n repeticiones']],
          use: 'Es la justificación de la esperanza como «promedio a largo plazo». Compruébalo con el simulador de la sección de Esperanza.',
          ex: () => `«${exT()}»: tras muchas jugadas el promedio se acerca a $\\mu=${decT(m.E, DEC)}$.` },
        { k: 'cheb', cat: 'd', t: 'Desigualdad de Chebyshev', c: '#d6336c',
          def: R`Cota <b>universal</b> (sirve para cualquier distribución con media y varianza finitas) para la probabilidad de alejarse de la media.`,
          thm: [R`<b>Teorema:</b> para todo $k>1$, $P(|X-\mu|<k\sigma)\ge 1-\dfrac{1}{k^2}$. Con $k=2$: al menos 75 %; con $k=3$: al menos 88.9 %.`, R`Es una cota conservadora: la probabilidad real suele ser mayor.`],
          f: [R`P(|X-\mu|<k\sigma)\ge 1-\frac{1}{k^2}`], dn: [['k', 'número de desviaciones estándar (k > 1)']],
          use: 'Cuando solo conoces μ y σ y quieres garantizar un mínimo de probabilidad en un intervalo.',
          ex: () => { const inc = m.rows.filter(r => Math.abs(r.x - fval(m.E)) < 2 * m.sd); return `«${exT()}», k = 2: probabilidad exacta ${decT(sumF(inc.map(r => r.p)), 4)} ≥ cota 0.75.`; } },
        { k: 'bern', cat: 'd', t: 'Distribución de Bernoulli', c: '#d6336c',
          def: R`Experimento con <b>dos resultados</b>: éxito (probabilidad $p$) o fracaso ($q=1-p$). La V.A. $X$ vale 1 en éxito y 0 en fracaso.`,
          thm: [R`<b>FDP:</b> $p(1)=p$ y $p(0)=q$. <b>Media:</b> $E(X)=p$. <b>Varianza:</b> $\sigma^2=pq$.`],
          f: [R`p(x)=p^{x}q^{1-x},\quad x=0,1`, R`E(X)=p\qquad \sigma^2=pq`], dn: [['p', 'probabilidad de éxito'], ['q', R`1-p`]],
          use: 'Cuando pregunten por una sola prueba con dos resultados (macho/hembra, defectuoso/bueno, sale 6/no sale).',
          ex: () => `Ratón al azar: $p=\\frac{3}{5}$, $E=\\frac{3}{5}$, $\\sigma^2=\\frac{3}{5}\\cdot\\frac{2}{5}=\\frac{6}{25}$.` },
        { k: 'bin', cat: 'd', t: 'Distribución binomial', c: '#1c7ed6',
          def: R`Cuenta los <b>éxitos</b> en $n$ ensayos de Bernoulli <b>independientes</b> con la misma probabilidad $p$. Se escribe $X\sim B(n,p)$.`,
          thm: [R`<b>FDP:</b> $p(x)=\binom{n}{x}p^{x}q^{n-x}$ para $x=0,1,\dots,n$. El número combinatorio cuenta cuántas hojas del árbol tienen $x$ éxitos.`, R`<b>Media y varianza:</b> $E(X)=np$ y $\sigma^2=npq$ (suma de $n$ Bernoulli independientes).`],
          f: [R`p(x)=\binom{n}{x}p^{x}q^{n-x}`, R`E(X)=np\qquad \sigma^2=npq`], dn: [['n', 'número de ensayos'], ['x', 'número de éxitos'], ['p', 'prob. de éxito en cada ensayo'], ['q', R`1-p`]],
          use: 'Reconoce n ensayos idénticos e independientes con dos resultados. En el problema de los ratones, n = 4.',
          ex: () => { const p = EXS[2].par.p; return `4 ratones, $p=${ftx(p)}$: $E(X)=4p=${ftx(fmul(F(4), p))}$; $\\sigma^2=4pq=${ftx(fmul(F(4), fmul(p, fsub(F(1), p))))}$.`; } },
        { k: 'unif', cat: 'd', t: 'Uniforme discreta', c: '#74b816',
          def: R`Una V.A. con $n$ valores <b>igualmente probables</b>: $p(x)=\frac{1}{n}$. Ejemplo: un dado justo.`,
          thm: [R`Para valores enteros consecutivos $a,\dots,b$ con $n=b-a+1$: $E(X)=\dfrac{a+b}{2}$ y $\sigma^2=\dfrac{n^2-1}{12}$.`],
          f: [R`p(x)=\frac{1}{n}`, R`E(X)=\frac{a+b}{2}\qquad \sigma^2=\frac{n^2-1}{12}`], dn: [['a, b', 'primer y último valor'], ['n', 'número de valores']],
          use: 'Cuando todos los valores del rango tienen la misma probabilidad (dado, ruleta numerada, elegir al azar de una lista).',
          ex: () => `Dado: $E=\\frac{1+6}{2}=\\frac{7}{2}$ y $\\sigma^2=\\frac{36-1}{12}=\\frac{35}{12}\\approx 2.92$.` }
      ].sort((p, q) => { const a = ORD.indexOf(p.k), b = ORD.indexOf(q.k); return (a < 0 ? 99 : a) - (b < 0 ? 99 : b); });
    }
    const MCATS = [['a', 'FUNDAMENTOS'], ['b', 'DISTRIBUCIÓN'], ['c', 'MEDIDAS'], ['d', 'MODELOS Y TEOREMAS']];
    function manR() {
      const mod = $('#manualModal'); if (!mod) return; const D = manDefs(), qq = MN.q.trim().toLowerCase(), items = D.filter(c => !qq || c.t.toLowerCase().includes(qq));
      $('#man-nav').innerHTML = `<button style="--c:#0f172a" class="${MN.k === 'todo' ? 'on' : ''}" data-mk="todo"><i class="bi bi-grid-fill me-1"></i>Formulario completo</button>` + MCATS.map(([cat, lab]) => { const it = items.filter(c => c.cat === cat); return it.length ? `<div class="small fw-bold text-muted mt-2">${lab}</div>` + it.map(c => `<button style="--c:${c.c}" class="${MN.k === c.k ? 'on' : ''}" data-mk="${c.k}">${c.t}</button>`).join('') : ''; }).join('');
      const b = $('#man-body');
      if (MN.k === 'todo') { b.innerHTML = `<div class="man-h" style="--c:#0f172a">Formulario completo</div><div class="small text-muted mb-2">Toca un tema para abrir su ficha (definición, teorema, fórmula, uso y ejemplo).</div><div class="row g-2">${D.map(c => `<div class="col-md-6"><div class="fm" style="--c:${c.c}"><div class="ft" role="button" data-mk="${c.k}">${c.t}</div><div class="ff">${c.f.map(fd).join('')}</div></div></div>`).join('')}</div>`; math(b); return; }
      const c = D.find(x => x.k === MN.k) || D[0];
      b.innerHTML = `<div style="--c:${c.c}"><div class="man-h">${c.t}</div>
        <div class="man-sec"><div class="man-lb"><i class="bi bi-bookmark-fill me-1"></i>Definición</div>${c.def}</div>
        <div class="man-sec"><div class="man-lb"><i class="bi bi-patch-check-fill me-1"></i>Teorema / regla / propiedad</div>${c.thm.map(t => `<div class="man-thm">${t}</div>`).join('')}</div>
        <div class="man-sec"><div class="man-lb"><i class="bi bi-calculator-fill me-1"></i>Fórmula</div>${c.f.map(fd).join('')}${leg(c.dn)}</div>
        <div class="man-sec"><div class="man-lb"><i class="bi bi-compass-fill me-1"></i>Cómo se usa</div>${c.use}</div>
        <div class="man-sec man-ex"><div class="man-lb"><i class="bi bi-lightbulb-fill me-1"></i>Ejemplo con los datos actuales</div>${c.ex()}</div></div>`; math(b);
    }
    function openManual(k) { if (k) MN.k = k; manR(); const el = $('#manualModal'); if (window.bootstrap) bootstrap.Modal.getOrCreateInstance(el).show(); }
    RENDERS.push(() => { const mm = $('#manualModal'); if (mm && mm.classList.contains('show')) manR(); });
    const FM = { cat: 'all' };
    function fmR() {
      const D = manDefs(), cats = [['all', 'Todos', '#0f172a'], ['a', 'Fundamentos', CP], ['b', 'Distribución', CG], ['c', 'Medidas', CE], ['d', 'Modelos y teoremas', CX]];
      $('#fm-cat').innerHTML = cats.map(c => `<button class="fchip" style="--c:${c[2]};${FM.cat === c[0] ? `background:${c[2]};color:#fff` : ''}" data-a="fmc" data-v="${c[0]}">${c[1]}</button>`).join('');
      $('#fm-grid').innerHTML = D.filter(c => FM.cat === 'all' || c.cat === FM.cat).map(c => `<div class="col-md-6 col-lg-4"><div class="fm" style="--c:${c.c}"><div class="ft">${c.t}</div><div class="ff">${c.f.slice(0, 2).map(fd).join('')}</div><div class="fe">${c.use}</div><div class="fx"><b>Ejemplo:</b> ${c.ex()}</div><button class="btn btn-sm btn-outline-dark rounded-pill align-self-start mt-auto" data-man="${c.k}"><i class="bi bi-book-half me-1"></i>Ficha completa</button></div></div>`).join('');
      math($('#fm-grid'));
    }
    ACT.fmc = el => { FM.cat = el.dataset.v; fmR(); };
    RENDERS.push(fmR);
    ACT.go = el => { const t = $('#' + el.dataset.v); if (!t) return; setGroup(t.dataset.g, false); setTimeout(() => t.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40); };

    /* ===================== Navegación y arranque ===================== */
    const GROUPS = [['p', 'Problema guiado', '#e8590c', 'bi-signpost-split-fill'], ['c', 'Conceptos', '#1c7ed6', 'bi-lightbulb-fill'], ['a', 'Práctica', '#2f9e44', 'bi-pencil-square'], ['f', 'Manual y formulario', '#0f172a', 'bi-journal-richtext']];
    const EST_G0 = window.estTema ? estTema(GROUPS) : null;   /* SITIO: grupo «Este tema» de la temática */
    let curGrp = 'p';
    function setGroup(g, scroll) { curGrp = g; store.set('fdp-grp', g);
      $$('section.sec').forEach(s => { s.hidden = !(g === 'all' || s.dataset.g === g); }); $$('#sec-nav a').forEach(a => { a.hidden = !(g === 'all' || a.dataset.g === g); });
      $$('#grp-bar button').forEach(b => b.classList.toggle('active', b.dataset.g === g)); const act = GROUPS.find(x => x[0] === g); $('#grp-bar').style.setProperty('--g', act ? act[2] : '#0f172a');
      if (scroll) window.scrollTo({ top: Math.max(0, $('#content').offsetTop - 70), behavior: 'smooth' }); spy(); }
    function spy() { const links = $$('#sec-nav a:not([hidden])'), y = window.scrollY + 190; let k = -1; links.forEach((a, i) => { const s = $(a.getAttribute('href')); if (s && !s.hidden && s.offsetTop <= y) k = i; }); $$('#sec-nav a').forEach(a => a.classList.remove('active')); if (links[Math.max(k, 0)]) links[Math.max(k, 0)].classList.add('active'); $('#to-top').classList.toggle('on', window.scrollY > 700); }
    function navInit() {
      $$('section.sec').forEach((sc, i) => { const nb = sc.querySelector('.num'); if (nb) nb.textContent = i + 1; });
      $('#sec-nav').innerHTML = $$('section.sec').map((sc, i) => `<a href="#${sc.id}" data-g="${sc.dataset.g}">${i + 1} ${sc.dataset.s || ''}</a>`).join('');
      $('#grp-bar').innerHTML = GROUPS.map(g => `<button data-g="${g[0]}" style="--g:${g[2]}"><i class="bi ${g[3]}"></i>${g[1]}</button>`).join('');
      $('#grp-bar').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setGroup(b.dataset.g, true); });
      const secs = $$('section.sec'); secs.forEach((s, i) => { const nx = secs[i + 1], title = nx ? nx.querySelector('h2').textContent : null;
        /* SITIO: ninguna sección lleva botón «Siguiente»; solo la última conserva «Volver al inicio». */
        const sinBoton = !!nx;
        const bar = document.createElement('div'); bar.className = 'nextbar'; bar.innerHTML = `<span class="small text-muted">Sección ${i + 1} de ${secs.length}</span>${sinBoton ? '' : nx ? `<button class="btn btn-dark rounded-pill px-3">Siguiente: ${title} <i class="bi bi-arrow-right ms-1"></i></button>` : `<button class="btn btn-outline-dark rounded-pill px-3"><i class="bi bi-arrow-up me-1"></i>Volver al inicio</button>`}`;
        if (!sinBoton) bar.querySelector('button').addEventListener('click', () => { if (!nx) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; } if (curGrp !== 'all' && nx.dataset.g !== curGrp) setGroup(nx.dataset.g, false); setTimeout(() => nx.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30); }); s.appendChild(bar); });
      let g = EST_G0 || store.get('fdp-grp'); if (!GROUPS.some(x => x[0] === g)) g = 'p'; const h = location.hash && $(location.hash); if (h && h.matches && h.matches('section.sec')) g = h.dataset.g;
      setGroup(g, false); if (h && h.matches && h.matches('section.sec')) setTimeout(() => h.scrollIntoView(), 50);
      window.addEventListener('scroll', spy, { passive: true }); $('#to-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
      const rt = document.createElement('div'); rt.className = 'route'; rt.innerHTML = '<div class="rt-h"><i class="bi bi-signpost-2-fill me-1"></i>Ruta de aprendizaje sugerida <span>(toca un paso para ir a él)</span></div><div class="rt-c">' + $$('section.sec').map((sc, i) => `<a href="#${sc.id}" data-go="${sc.dataset.g}" style="--g:${(GROUPS.find(x => x[0] === sc.dataset.g) || [0, 0, '#0f172a'])[2]}"><b>${i + 1}</b>${sc.dataset.s || ''}</a>`).join('<i class="bi bi-chevron-right rt-s"></i>') + '</div>'; $('#content').prepend(rt);
      $$('[data-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); setGroup(a.dataset.go, false); setTimeout(() => $(a.getAttribute('href')).scrollIntoView({ behavior: 'smooth', block: 'start' }), 40); })); }
    function eventsInit() {
      /* SITIO: el modal «Paso a Paso» se monta en <body> (fuera de las secciones animadas); al cerrarlo se detiene la reproducción.
         Si desde un paso se abre el Manual o se va a otra sección, primero se cierra este modal. */
      const mp = $('#modal-pasos');
      if (mp) {
        document.body.appendChild(mp);
        mp.addEventListener('hidden.bs.modal', labStop);
        document.addEventListener('click', e => {
          if (!mp.classList.contains('show')) return;
          const b = e.target.closest('#modal-pasos [data-man], #modal-pasos [data-a="go"]'); if (!b) return;
          e.preventDefault(); e.stopPropagation();
          mp.addEventListener('hidden.bs.modal', () => { if (b.hasAttribute('data-man')) openManual(b.dataset.man); else ACT.go(b); }, { once: true });
          bootstrap.Modal.getOrCreateInstance(mp).hide();
        }, true);
      }
      document.addEventListener('click', e => {
        const m = e.target.closest('[data-man]'); if (m) { e.preventDefault(); openManual(m.dataset.man || MN.k); return; }
        const k = e.target.closest('#manualModal [data-mk]'); if (k) { MN.k = k.dataset.mk; manR(); const mb = $('#manualModal .modal-body'); if (mb) mb.scrollTo({ top: 0, behavior: 'smooth' }); return; }
        const b = e.target.closest('[data-a]'); if (b && ACT[b.dataset.a]) ACT[b.dataset.a](b, e); });
      document.addEventListener('input', e => { const t = e.target.closest('[data-in]'); if (t && INP[t.dataset.in]) INP[t.dataset.in](t); });
      document.addEventListener('change', e => { const t = e.target.closest('select[data-in]'); if (t && INP[t.dataset.in]) INP[t.dataset.in](t); });
      document.addEventListener('keydown', e => { if (e.key === 'Enter') { const t = e.target.closest('[data-enter]'); if (t && ACT[t.dataset.enter]) ACT[t.dataset.enter](t); } });
      $('#man-q').addEventListener('input', e => { MN.q = e.target.value; manR(); });
      const a = $('#anim-sw'); const applyAn = () => { document.body.classList.toggle('no-anim', !a.checked); store.set('fdp-anim', a.checked ? '1' : '0'); };
      a.checked = store.get('fdp-anim') !== '0'; applyAn(); a.addEventListener('change', applyAn); }
    const origRA = renderAll;
    window.addEventListener('DOMContentLoaded', () => { refreshM(); navInit(); eventsInit(); prNew(); lgReset(); renderAll(); prR(); math(document.body); });

    /* Datos temporales del navegador: los valores de ejemplo se usan hasta que el usuario cambie algo */
    AulaDatos.controls();
