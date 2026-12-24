/* Código de la página Aula «normal» del autor (separado por tools/separar_aula_est.py).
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

    /* ===================== 1. Binomial → normal ===================== */
    const B1 = { n: 5, p: 5, timer: null }, S1PC = [5, 50, 95], S1NC = [5, 20, 50, 100, 125, 150];
    function s1Stop() { if (B1.timer) { clearInterval(B1.timer); B1.timer = null; } const b = $('#s1-play'); if (b) b.innerHTML = '<i class="bi bi-play-fill me-1"></i>Aumentar n automáticamente'; }
    function s1R() {
      const n = B1.n, p = B1.p / 100, q = 1 - p, mu = n * p, sd = Math.sqrt(n * p * q), pl = play('s1');
      $('#s1-pv').textContent = p.toFixed(2); $('#s1-nv').textContent = n; $('[data-in="s1P"]').value = B1.p; $('[data-in="s1N"]').value = n;
      $('#s1-pc').innerHTML = S1PC.map(v => `<button class="${B1.p === v ? 'on' : ''}" data-a="s1p" data-v="${v}">p = ${(v / 100).toFixed(2)}</button>`).join('');
      $('#s1-nc').innerHTML = S1NC.map(v => `<button class="${n === v ? 'on' : ''}" data-a="s1n" data-v="${v}">n = ${v}</button>`).join('');
      const lo = Math.max(0, Math.floor(mu - 4.3 * sd - 1)), hi = Math.min(n, Math.ceil(mu + 4.3 * sd + 1)), xs = []; for (let x = lo; x <= hi; x++) xs.push(x);
      const ps = xs.map(x => pmf(n, x, p)), ymax = Math.max(...ps, nd(mu, mu, sd)) * 1.18, c = CH({ x0: lo - .5, x1: hi + .5, y1: ymax });
      const ys = niceStep(ymax, 5);
      let s = c.yax(tickSet(0, ymax, ys), v => +v.toFixed(3)) + c.axis(tickSet(lo, hi, Math.max(1, niceStep(hi - lo + 1, 14))));
      s += xs.map((x, i) => `<rect class="bar ${pl}" style="--i:${i}" x="${(c.sx(x - .5) + .5).toFixed(1)}" width="${(c.sx(x + .5) - c.sx(x - .5) - 1).toFixed(1)}" y="${c.sy(ps[i]).toFixed(1)}" height="${(c.sy(0) - c.sy(ps[i])).toFixed(1)}" fill="#a5d8ff" stroke="#1c7ed6"><title>P(X=${x}) = ${fR(ps[i])}</title></rect>`).join('');
      s += `<polyline class="ar ${pl}" fill="none" stroke="#f08c00" stroke-width="2" points="${xs.map((x, i) => `${c.sx(x).toFixed(1)},${c.sy(ps[i]).toFixed(1)}`).join(' ')}"/>` + xs.map((x, i) => `<circle cx="${c.sx(x).toFixed(1)}" cy="${c.sy(ps[i]).toFixed(1)}" r="${xs.length > 40 ? 1.8 : 3}" fill="#f08c00"/>`).join('');
      s += bell(pl, c.pth(x => nd(x, mu, sd), lo - .5, hi + .5), '#e03131', 3);
      s += `<line class="${pl ? 'drop play' : ''}" x1="${c.sx(mu)}" x2="${c.sx(mu)}" y1="${c.sy(0)}" y2="${c.sy(ymax * .97)}" stroke="#2f9e44" stroke-width="2" stroke-dasharray="6 4"/>` + c.txt(c.sx(mu) + 6, c.t + 12, `eje de simetría: μ = np = ${+mu.toFixed(2)}`, 'cap capw', 'start').replace('class="', 'fill="#2f9e44" class="');
      s += `<g font-size="11" font-weight="700"><rect x="${c.W - 232}" y="${c.t + 2}" width="222" height="52" rx="8" fill="#fff" stroke="#e2e8f0"/><rect x="${c.W - 224}" y="${c.t + 10}" width="12" height="10" fill="#a5d8ff" stroke="#1c7ed6"/><text x="${c.W - 206}" y="${c.t + 19}">Binomial exacta P(X = x)</text><line x1="${c.W - 224}" x2="${c.W - 212}" y1="${c.t + 30}" y2="${c.t + 30}" stroke="#f08c00" stroke-width="2"/><text x="${c.W - 206}" y="${c.t + 34}">Polígono de frecuencias</text><line x1="${c.W - 224}" x2="${c.W - 212}" y1="${c.t + 45}" y2="${c.t + 45}" stroke="#e03131" stroke-width="3"/><text x="${c.W - 206}" y="${c.t + 49}">Normal N(np, √npq)</text></g>`;
      $('#s1-chart').innerHTML = c.svg(s);
      let err = 0; for (let x = 0; x <= n; x++) err = Math.max(err, Math.abs(pmf(n, x, p) - (nc(x + .5, mu, sd) - nc(x - .5, mu, sd))));
      const ok = n * p >= 5 && n * q >= 5, sk = (q - p) / sd;
      $('#s1-kpi').innerHTML = kpi('μ = np', +mu.toFixed(2), '#2f9e44') + kpi('σ = √npq', fR(sd), '#7048e8', 1) + kpi('np', +(n * p).toFixed(2), n * p >= 5 ? '#2f9e44' : '#e03131', 2) + kpi('nq', +(n * q).toFixed(2), n * q >= 5 ? '#2f9e44' : '#e03131', 3) + kpi('Error máx.', fR(err), '#e8590c', 4);
      $('#s1-info').innerHTML = `<div class="tbox" style="--c:${ok ? '#2f9e44' : '#e03131'}">${ok ? `<span class="okb"><i class="bi bi-check-circle-fill"></i> Se cumplen $np\\ge 5$ y $nq\\ge 5$.</span> La binomial ya es prácticamente simétrica y la curva roja se encima a las barras (error máximo por barra ${fR(err)}).` : `<span class="nob"><i class="bi bi-x-circle-fill"></i> Todavía no: ${n * p < 5 ? '$np&lt;5$' : '$nq&lt;5$'}.</span> La binomial está ${Math.abs(sk) < 0.05 ? 'casi simétrica pero con pocos datos' : sk > 0 ? 'sesgada a la derecha (cola larga hacia más éxitos)' : 'sesgada a la izquierda (cola larga hacia menos éxitos)'} y la normal no la describe bien: <b>aumenta n</b>.`} <span class="text-muted">· Asimetría $=\\frac{q-p}{\\sqrt{npq}}=${fR(sk)}$ → 0 cuando $n$ crece.</span></div>`;
      math($('#s1-info')); KEEP.s1 = false;
    }
    ACT.s1p = el => { KEEP.s1 = true; B1.p = +el.dataset.v; s1R(); }; ACT.s1n = el => { s1Stop(); KEEP.s1 = true; B1.n = +el.dataset.v; s1R(); };
    INP.s1N = el => { s1Stop(); B1.n = +el.value; s1R(); }; INP.s1P = el => { B1.p = +el.value; s1R(); };
    ACT.s1Play = () => { if (B1.timer) { s1Stop(); return; } let i = 0; B1.n = S1NC[0]; KEEP.s1 = true; s1R(); $('#s1-play').innerHTML = '<i class="bi bi-pause-fill me-1"></i>Pausar';
      B1.timer = setInterval(() => { i++; if (i >= S1NC.length) { s1Stop(); return; } B1.n = S1NC[i]; KEEP.s1 = true; s1R(); }, 1900); };
    RENDERS.push(s1R);

    /* ===================== 2. Del histograma a la curva ===================== */
    const S2 = { N: 400, k: 8, stage: 2, seed: 11, timer: null }, S2NC = [30, 100, 400, 1500, 5000], S2SEQ = [[30, 5], [100, 8], [400, 14], [1500, 24], [5000, 40]], S2ST = ['Histograma', 'Polígono de frecuencias', 'Polígono suavizado', 'Curva normal (modelo)'];
    const S2D = { key: '', data: [] };
    function s2Data() { const key = S2.N + '-' + S2.seed; if (S2D.key !== key) { const rn = rng(S2.seed * 7919 + S2.N); S2D.data = Array.from({ length: S2.N }, () => 170 + 8 * gauss(rn)); S2D.key = key; } return S2D.data; }
    function s2Stop() { if (S2.timer) { clearInterval(S2.timer); S2.timer = null; } const b = $('#s2-play'); if (b) b.innerHTML = '<i class="bi bi-play-fill me-1"></i>Refinar paso a paso'; }
    function s2R() {
      const { N, k, stage } = S2, d = s2Data(), pl = play('s2'), A = 130, B = 210, w = (B - A) / k; $('#s2-kv').textContent = k; $('[data-in="s2K"]').value = k;
      $('#s2-nc').innerHTML = S2NC.map(v => `<button class="${N === v ? 'on' : ''}" data-a="s2N" data-v="${v}">${v}</button>`).join('');
      $('#s2-st').innerHTML = S2ST.map((t, i) => `<button class="${stage === i ? 'on' : ''}" data-a="s2St" data-v="${i}">${i + 1}. ${t}</button>`).join('');
      const cnt = Array(k).fill(0); let nin = 0; d.forEach(v => { const i = Math.floor((v - A) / w); if (i >= 0 && i < k) { cnt[i]++; nin++; } });
      const dens = cnt.map(c => c / (nin * w)), xb = d.reduce((a, b) => a + b, 0) / N, sd = Math.sqrt(d.reduce((a, b) => a + (b - xb) ** 2, 0) / (N - 1));
      const ymax = Math.max(...dens, nd(xb, xb, sd)) * 1.18, c = CH({ x0: A, x1: B, y1: ymax });
      let s = c.yax(tickSet(0, ymax, niceStep(ymax, 5)), v => +v.toFixed(3)) + c.axis(tickSet(A, B, 10)) + c.txt(c.W - 16, c.H - 4, 'estatura (cm)', 'cap s', 'end') + c.txt(10, c.t + 8, 'densidad', 'cap s', 'start');
      s += dens.map((v, i) => `<rect class="bar ${pl}" style="--i:${i}" x="${(c.sx(A + i * w) + .5).toFixed(1)}" width="${(c.sx(A + (i + 1) * w) - c.sx(A + i * w) - 1).toFixed(1)}" y="${c.sy(v).toFixed(1)}" height="${Math.max(0, c.sy(0) - c.sy(v)).toFixed(1)}" fill="#a5d8ff" stroke="#1c7ed6" opacity="${stage >= 1 ? .5 : 1}"><title>${(A + i * w).toFixed(1)}–${(A + (i + 1) * w).toFixed(1)} cm: ${cnt[i]} personas</title></rect>`).join('');
      const pts = [[A + w / 2 - w, 0], ...dens.map((v, i) => [A + (i + .5) * w, v]), [B - w / 2 + w, 0]].map(p => [c.sx(p[0]), c.sy(p[1])]);
      if (stage >= 1) s += `<polyline class="ar ${pl}" fill="none" stroke="#f08c00" stroke-width="${stage >= 2 ? 1.5 : 3}" opacity="${stage >= 2 ? .5 : 1}" stroke-dasharray="${stage >= 2 ? '4 3' : ''}" points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}"/>` + pts.slice(1, -1).map(p => `<circle class="pop ${pl}" style="--d:${(p[0] / 900).toFixed(2)}s" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${k > 24 ? 2 : 4}" fill="#f08c00"/>`).join('');
      if (stage >= 2) { const y0 = c.sy(0); let dd = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)]; const c1 = [p1[0] + (p2[0] - p0[0]) / 6, Math.min(y0, p1[1] + (p2[1] - p0[1]) / 6)], c2 = [p2[0] - (p3[0] - p1[0]) / 6, Math.min(y0, p2[1] - (p3[1] - p1[1]) / 6)]; dd += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`; } s += bell(pl, dd, '#7048e8', 3.5); }
      if (stage >= 3) s += bell(pl, c.pth(x => nd(x, xb, sd), A, B), '#e03131', 3) + c.vline(xb, 'dsh') .replace('class="dsh"', 'stroke="#2f9e44" stroke-width="2" stroke-dasharray="6 4"') + c.txt(c.sx(xb) + 6, c.t + 12, `x̄ = ${fR(xb)}`, 'cap capw', 'start').replace('class="', 'fill="#2f9e44" class="');
      $('#s2-chart').innerHTML = c.svg(s);
      const area = dens.reduce((a, v) => a + v * w, 0);
      $('#s2-kpi').innerHTML = kpi('Muestra N', N, '#1c7ed6') + kpi('Clases', k, '#e8590c', 1) + kpi('Media x̄', fR(xb), '#2f9e44', 2) + kpi('Desv. s', sd.toFixed(2), '#7048e8', 3) + kpi('Área barras', fR(area), '#c2255c', 4);
      const T = [`<b>Histograma.</b> Cada barra es una clase de ancho ${w.toFixed(1)} cm; su <i>altura</i> es la densidad $\\frac{\\text{frecuencia relativa}}{\\text{ancho}}$, así que su <i>área</i> es la frecuencia relativa de esa clase. ${N < 100 ? 'Con tan pocos datos la forma es irregular.' : ''}`,
        `<b>Polígono de frecuencias.</b> Se unen los puntos medios de las barras (y se cierra en los extremos con altura 0). El polígono encierra la <b>misma área</b> que el histograma.`,
        `<b>Polígono suavizado.</b> Al estrechar las clases y aumentar N, los vértices se aproximan a una curva continua. Esa curva es la <b>función de densidad</b>: ya no cuenta personas, describe <i>probabilidad por unidad de x</i>.`,
        `<b>Modelo normal.</b> La curva roja es $N(\\bar x,s)=N(${fR(xb)},\\,${sd.toFixed(2)})$. Con una muestra grande el polígono suavizado (morado) se pega a ella: la variable es <b>aproximadamente normal</b>.`];
      $('#s2-info').innerHTML = `<div class="tbox">${T[stage]}</div>`; math($('#s2-info')); KEEP.s2 = false;
    }
    ACT.s2N = el => { s2Stop(); KEEP.s2 = true; S2.N = +el.dataset.v; s2R(); }; ACT.s2St = el => { s2Stop(); KEEP.s2 = true; S2.stage = +el.dataset.v; s2R(); }; ACT.s2New = () => { S2.seed++; KEEP.s2 = true; s2R(); };
    INP.s2K = el => { S2.k = +el.value; s2R(); };
    ACT.s2Play = () => { if (S2.timer) { s2Stop(); return; } let i = 0; const go = () => { S2.N = S2SEQ[i][0]; S2.k = S2SEQ[i][1]; S2.stage = i === S2SEQ.length - 1 ? 3 : 2; KEEP.s2 = true; s2R(); }; go(); $('#s2-play').innerHTML = '<i class="bi bi-pause-fill me-1"></i>Pausar';
      S2.timer = setInterval(() => { i++; if (i >= S2SEQ.length) { s2Stop(); return; } go(); }, 2600); };
    RENDERS.push(s2R);

    /* ===================== 3. Anatomía de la campana ===================== */
    const S3 = { tab: 'a', mu: 50, sd: 10, d: 12, t: 50, w: 10, c: 50 };
    const S3T = [['a', 'a) Eje de simetría = μ', '#e8590c'], ['b', 'b) Cambio de concavidad = σ', '#1c7ed6'], ['c', 'c) Área total 1 · mitad 0.5', '#7048e8'], ['d', 'd) ¿Dónde están las probabilidades grandes?', '#2f9e44']];
    function s3R() {
      const { tab, mu, sd, d, t, w, c: cc } = S3, pl = play('s3'), f = x => nd(x, mu, sd), YM = 0.105, ch = CH({ x0: 0, x1: 100, y1: YM }), col = S3T.find(x => x[0] === tab)[2];
      $('#s3-tabs').innerHTML = S3T.map(x => `<button style="--c:${x[2]}" class="${tab === x[0] ? 'on' : ''}" data-a="s3Tab" data-v="${x[0]}">${x[1]}</button>`).join('');
      $$('#s3 .rg[data-t]').forEach(e => e.style.display = e.dataset.t === tab ? '' : 'none');
      [['mu', mu], ['sd', sd], ['d', d], ['t', t], ['w', w], ['c', cc]].forEach(([k, v]) => { const e = $('#s3-' + k + 'v'); if (e) e.textContent = v; });
      $('[data-in="s3Mu"]').value = mu; $('[data-in="s3Sd"]').value = sd;
      let s = ch.yax([0.02, 0.04, 0.06, 0.08, 0.1], v => v.toFixed(2)) + ch.axis(tickSet(0, 100, 10)) + ch.txt(ch.W - 16, ch.H - 4, 'x', 'cap s', 'end') + ch.txt(ch.l + 6, ch.t + 2, 'f(x)', 'cap s', 'start');
      let info = '', btns = '', extra = '';
      if (tab === 'a') {
        const x1 = mu - d, x2 = mu + d;
        s += `<path class="ar ${pl}" d="${ch.area(f, 0, mu)}" fill="#ffd8a8" opacity=".55"/><path class="ar ${pl}" d="${ch.area(f, mu, 100)}" fill="#a5d8ff" opacity=".55"/>` + bell(pl, ch.pth(f, 0, 100), '#e03131', 3);
        s += `<line class="${pl ? 'drop play' : ''}" x1="${ch.sx(mu)}" x2="${ch.sx(mu)}" y1="${ch.sy(0)}" y2="${ch.sy(YM * .98)}" stroke="#2f9e44" stroke-width="2.5" stroke-dasharray="7 4"/>` + ch.txt(ch.sx(mu), ch.t + 8, `eje de simetría  x = μ = ${mu}`, 'cap capw').replace('class="', 'fill="#2f9e44" class="');
        if (d > 0 && x1 >= 0 && x2 <= 100) s += `<line x1="${ch.sx(x1)}" x2="${ch.sx(x2)}" y1="${ch.sy(f(x1))}" y2="${ch.sy(f(x2))}" stroke="#495057" stroke-dasharray="3 3"/>` + [x1, x2].map(x => `<line x1="${ch.sx(x)}" x2="${ch.sx(x)}" y1="${ch.sy(0)}" y2="${ch.sy(f(x))}" stroke="#495057" stroke-dasharray="3 3"/><circle class="pop ${pl}" cx="${ch.sx(x)}" cy="${ch.sy(f(x))}" r="5" fill="#fff" stroke="#e03131" stroke-width="2.5"/>`).join('') + ch.txt(ch.sx(mu), ch.sy(f(x1)) - 7, `f(μ−d) = f(μ+d) = ${fR(f(x1))}`, 'cap s capw');
        info = `<b>a) El eje de simetría pasa por la media.</b> La campana se «dobla» exactamente sobre $x=\\mu=${mu}$: lo que hay a la izquierda es el reflejo de lo que hay a la derecha. Con $d=${d}$: $f(${mu - d})=f(${mu + d})=${fR(f(x1))}$. Además $\\mu$ es también la <b>mediana</b> y la <b>moda</b> (el punto más alto).`;
      } else if (tab === 'b') {
        const xa = mu - sd, xb = mu + sd, m = -f(xb) / sd, dl = sd * .8;
        s += `<path class="ar ${pl}" d="${ch.area(f, Math.max(0, xa), Math.min(100, xb))}" fill="#ffc078" opacity=".6"/><path class="ar ${pl}" d="${ch.area(f, 0, Math.max(0, xa))}" fill="#a5d8ff" opacity=".6"/><path class="ar ${pl}" d="${ch.area(f, Math.min(100, xb), 100)}" fill="#a5d8ff" opacity=".6"/>` + bell(pl, ch.pth(f, 0, 100), '#e03131', 3);
        s += [xa, xb].map(x => `<line x1="${ch.sx(x)}" x2="${ch.sx(x)}" y1="${ch.sy(0)}" y2="${ch.sy(f(x))}" stroke="#1971c2" stroke-dasharray="4 3"/><circle class="pop ${pl}" cx="${ch.sx(x)}" cy="${ch.sy(f(x))}" r="6" fill="#fff" stroke="#1971c2" stroke-width="3"/>`).join('');
        s += `<line stroke="#2f9e44" stroke-width="2" x1="${ch.sx(xb - dl)}" y1="${ch.sy(Math.max(0, f(xb) - m * dl))}" x2="${ch.sx(xb + dl)}" y2="${ch.sy(Math.max(0, f(xb) + m * dl))}"/>`;
        const yb = YM * .93; s += `<line stroke="#0f172a" stroke-width="2" x1="${ch.sx(mu)}" x2="${ch.sx(xb)}" y1="${ch.sy(yb)}" y2="${ch.sy(yb)}"/><line stroke="#0f172a" x1="${ch.sx(mu)}" x2="${ch.sx(mu)}" y1="${ch.sy(yb) - 5}" y2="${ch.sy(yb) + 5}"/><line stroke="#0f172a" x1="${ch.sx(xb)}" x2="${ch.sx(xb)}" y1="${ch.sy(yb) - 5}" y2="${ch.sy(yb) + 5}"/>` + ch.txt((ch.sx(mu) + ch.sx(xb)) / 2, ch.sy(yb) - 8, `σ = ${sd}`, 'cap capw') + ch.vline(mu, 'sl').replace('class="sl"', 'stroke="#2f9e44" stroke-width="2" stroke-dasharray="7 4"');
                s += ch.txt(ch.sx(mu), ch.sy(0) - 8, '∩ cóncava hacia abajo', 'cap s capw') + ch.txt(ch.sx(Math.max(9, xa - 12)), ch.sy(0.012), '∪ hacia arriba', 'cap s capw') + ch.txt(ch.sx(Math.min(91, xb + 12)), ch.sy(0.012), '∪ hacia arriba', 'cap s capw');
        info = `<b>b) La desviación estándar es la distancia del eje a los puntos de inflexión.</b> En $x=\\mu\\pm\\sigma=${xa}$ y $${xb}$ la curva pasa de ser cóncava hacia abajo (∩, zona naranja) a cóncava hacia arriba (∪, zona azul). Ahí la pendiente es la más empinada: $f'(\\mu+\\sigma)=-\\frac{f(\\mu+\\sigma)}{\\sigma}=${fR(m)}$ (recta verde). Se demuestra con $f''(x)=0\\iff |x-\\mu|=\\sigma$.`;
      } else if (tab === 'c') {
        const A = nc(t, mu, sd);
        s += `<clipPath id="swc"><rect class="sweep ${pl}" x="${ch.sx(0)}" y="0" width="${ch.sx(100) - ch.sx(0)}" height="${ch.H}"/></clipPath><g clip-path="url(#swc)"><path d="${ch.area(f, 0, Math.max(0, Math.min(100, t)))}" fill="#b197fc" opacity=".7"/></g>` + bell(pl, ch.pth(f, 0, 100), '#e03131', 3) + ch.vline(mu, 'sl').replace('class="sl"', 'stroke="#2f9e44" stroke-width="2" stroke-dasharray="7 4"') + `<line x1="${ch.sx(t)}" x2="${ch.sx(t)}" y1="${ch.sy(0)}" y2="${ch.sy(YM * .95)}" stroke="#7048e8" stroke-width="2.5"/>` + ch.txt(ch.sx(t) + (t > 80 ? -8 : 8), ch.t + 14, `área a la izquierda = ${fR(A)}`, 'cap capw', t > 80 ? 'end' : 'start').replace('class="', 'fill="#5f3dc4" class="');
        info = `<b>c) El área total bajo la curva vale 1</b> (la probabilidad de que $X$ tome <i>algún</i> valor) y, por la simetría, <b>del eje hacia cada lado vale 0.5</b>. Con $x=${t}$ el área acumulada es $P(X\\le ${t})=${fR(A)}$; a la derecha queda $${fR(1 - A)}$. Los dos suman 1.`;
        btns = `<button class="btn btn-sm btn-outline-primary rounded-pill" data-a="s3Set" data-k="t" data-v="${mu}">Mitad: x = μ</button><button class="btn btn-sm btn-outline-primary rounded-pill" data-a="s3Set" data-k="t" data-v="${mu - sd}">x = μ−σ</button><button class="btn btn-sm btn-outline-primary rounded-pill" data-a="s3Set" data-k="t" data-v="100">Todo: x = 100</button>`;
      } else {
        const a1 = cc - w / 2, b1 = cc + w / 2, P = nc(b1, mu, sd) - nc(a1, mu, sd), P0 = nc(mu + w / 2, mu, sd) - nc(mu - w / 2, mu, sd);
        s += `<path class="ar ${pl}" d="${ch.area(f, Math.max(0, a1), Math.min(100, b1))}" fill="#69db7c" opacity=".75"/>` + bell(pl, ch.pth(f, 0, 100), '#e03131', 3) + ch.vline(mu, 'sl').replace('class="sl"', 'stroke="#2f9e44" stroke-width="1.5" stroke-dasharray="7 4"') + ch.txt(ch.sx(cc), ch.sy(0) - 8, `P = ${fR(P)}`, 'cap capw').replace('class="', 'fill="#2b8a3e" class="');
        const K = []; for (let k = -6; k <= 6; k++) { const m = mu + k * w; if (m - w / 2 >= -1e-9 && m + w / 2 <= 100 + 1e-9) K.push([k, m, nc(m + w / 2, mu, sd) - nc(m - w / 2, mu, sd)]); }
        const c2 = CH({ H: 190, x0: 0, x1: 100, y1: Math.max(...K.map(v => v[2]), .01) * 1.25, b: 34 });
        const s2 = c2.yax(tickSet(0, c2.y1, niceStep(c2.y1, 4)), v => +v.toFixed(2)) + c2.axis(K.map(v => v[1]), v => +v.toFixed(1)) + K.map(v => `<rect class="bar ${pl}" style="--i:${v[0] + 6}" x="${c2.sx(v[1] - w / 2) + 2}" width="${c2.sx(v[1] + w / 2) - c2.sx(v[1] - w / 2) - 4}" y="${c2.sy(v[2])}" height="${c2.sy(0) - c2.sy(v[2])}" fill="${v[0] === 0 ? '#2f9e44' : '#8ce99a'}" stroke="#2b8a3e"/>` + c2.txt(c2.sx(v[1]), c2.sy(v[2]) - 4, fR(v[2]), 'cap s')).join('');
        extra = `<div class="small fw-bold mt-2">Probabilidad de ventanas contiguas del mismo ancho (${w}) a partir del centro</div>` + c2.svg(s2);
        info = `<b>d) Las probabilidades mayores están en intervalos simétricos cerca de la media.</b> La ventana de ancho ${w} centrada en $\\mu$ acumula $${fR(P0)}$; la tuya (centro ${cc}) acumula $${fR(P)}$ ${Math.abs(P - P0) < 1e-4 ? '(es la misma)' : `(${(P / P0 * 100).toFixed(0)} % de la central)`}. En el diagrama de abajo las ventanas <b>equidistantes</b> de $\\mu$ (a izquierda y derecha) tienen la misma probabilidad, y esta baja al alejarse.`;
        btns = `<button class="btn btn-sm btn-outline-success rounded-pill" data-a="s3Set" data-k="c" data-v="${mu}">Centrar en μ</button><button class="btn btn-sm btn-outline-success rounded-pill" data-a="s3Set" data-k="c" data-v="${mu + 2 * sd}">Mover a μ+2σ</button><button class="btn btn-sm btn-outline-success rounded-pill" data-a="s3Set" data-k="c" data-v="${mu - 2 * sd}">Mover a μ−2σ</button>`;
      }
      $('#s3-chart').innerHTML = ch.svg(s) + extra; $('#s3-btns').innerHTML = btns;
      $('#s3-kpi').innerHTML = kpi('μ', mu, '#e8590c') + kpi('σ', sd, '#1c7ed6', 1) + kpi('σ²', sd * sd, '#7048e8', 2) + kpi('f(μ) máx.', fR(1 / (sd * SQ2PI)), '#c2255c', 3);
      $('#s3-info').innerHTML = `<div class="tbox" style="--c:${col}">${info}</div>`;
      math($('#s3-info')); KEEP.s3 = false;
    }
    ACT.s3Tab = el => { KEEP.s3 = true; S3.tab = el.dataset.v; s3R(); }; ACT.s3Set = el => { KEEP.s3 = true; S3[el.dataset.k] = Math.max(0, Math.min(100, +el.dataset.v)); s3R(); };
    INP.s3Mu = el => { S3.mu = +el.value; S3.t = Math.max(0, Math.min(100, S3.t)); s3R(); }; INP.s3Sd = el => { S3.sd = +el.value; s3R(); };
    ['D:d', 'T:t', 'W:w', 'C:c'].forEach(p => { const [a, b] = p.split(':'); INP['s3' + a] = el => { S3[b] = +el.value; s3R(); }; });
    RENDERS.push(s3R);

    /* ===================== 4. Regla empírica ===================== */
    const CTX = [{ n: 'Estatura de adultos jóvenes', v: 'la estatura', u: 'cm', mu: 170, sd: 7, N: 10000, who: 'personas', ic: 'bi-person-standing' },
      { n: 'Talla (largo) del pie', v: 'el largo del pie', u: 'cm', mu: 25.5, sd: 1.5, N: 5000, who: 'personas', ic: 'bi-footprints' },
      { n: 'Tiempo en que hace efecto un medicamento', v: 'el tiempo de efecto', u: 'min', mu: 30, sd: 5, N: 2000, who: 'pacientes', ic: 'bi-capsule' },
      { n: 'Error de medición de una balanza', v: 'el error', u: 'g', mu: 0, sd: 2, N: 1000, who: 'mediciones', ic: 'bi-speedometer2' }];
    const S4 = { ctx: 0, on: [true, true, true], timer: null }, EMP = [[1, 68, .6827], [2, 95, .9545], [3, 99.7, .9973]];
    const S4Q = [['más de $\\mu+\\sigma$', [5, 6, 7], 'La zona central de ±1σ concentra 68 %; lo que sobra (32 %) se reparte en dos colas iguales: $\\frac{100-68}{2}=16\\ \\%$.', 16, 15.87, 'ge1'],
      ['menos de $\\mu-2\\sigma$', [0, 1], 'Fuera de ±2σ queda $100-95=5\\ \\%$, mitad en cada cola: $\\frac{5}{2}=2.5\\ \\%$.', 2.5, 2.28, 'le2'],
      ['entre $\\mu$ y $\\mu+2\\sigma$', [4, 5], 'La mitad de 95 %: $\\frac{95}{2}=47.5\\ \\%$ (34 + 13.5).', 47.5, 47.72, 'mid2'],
      ['entre $\\mu-\\sigma$ y $\\mu+2\\sigma$', [3, 4, 5], 'De $\\mu-\\sigma$ a $\\mu$ hay 34 %; de $\\mu$ a $\\mu+2\\sigma$ hay 47.5 %: $34+47.5=81.5\\ \\%$.', 81.5, 81.86, 'asy'],
      ['más de $\\mu+3\\sigma$', [7], 'Fuera de ±3σ queda $100-99.7=0.3\\ \\%$; en una cola, $0.15\\ \\%$ (muy raro).', 0.15, 0.135, 'ge3'],
      ['a más de $2\\sigma$ de la media (a cualquier lado)', [0, 1, 6, 7], 'Es el complemento del 95 % central: $100-95=5\\ \\%$.', 5, 4.55, 'out2']];
    const REG = [0.15, 2.35, 13.5, 34, 34, 13.5, 2.35, 0.15];
    function s4Stop() { if (S4.timer) { clearTimeout(S4.timer); S4.timer = null; } }
    function s4R() {
      const C = CTX[S4.ctx], { mu, sd } = C, pl = play('s4'), x0 = mu - 4 * sd, x1 = mu + 4 * sd, ch = CH({ x0, x1, y1: nd(mu, mu, sd) * 1.22 }), u = C.u, fm = v => +v.toFixed(2);
      $('#s4-ctx').innerHTML = CTX.map((c, i) => `<button class="btn btn-sm text-start ${i === S4.ctx ? 'btn-primary' : 'btn-outline-secondary'}" data-a="s4c" data-v="${i}"><i class="bi ${c.ic} me-1"></i>${c.n}</button>`).join('');
      $('#s4-k').innerHTML = EMP.map((e, i) => `<button class="bandk ${S4.on[i] ? 'on' : ''}" style="--c:${['#1971c2', '#4dabf7', '#74c0fc'][i]}" data-a="s4k" data-v="${i}">μ ± ${e[0]}σ · ${e[1]} %</button>`).join('');
      let s = ch.axis(tickSet(-4, 4, 1).map(j => mu + j * sd), fm) + ch.txt(ch.W - 16, ch.H - 4, u, 'cap s', 'end');
      [2, 1, 0].forEach(i => { if (S4.on[i]) { const k = i + 1; s += `<path class="ar ${pl}" style="animation-delay:${i * .5}s" d="${ch.area(x => nd(x, mu, sd), mu - k * sd, mu + k * sd)}" fill="${['#1c7ed6', '#74c0fc', '#d0ebff'][i]}" opacity="${[.85, .85, .9][i]}"/>`; } });
      s += bell(pl, ch.pth(x => nd(x, mu, sd), x0, x1), '#e03131', 3);
      for (let j = -3; j <= 3; j++) s += `<line x1="${ch.sx(mu + j * sd)}" x2="${ch.sx(mu + j * sd)}" y1="${ch.sy(0)}" y2="${ch.sy(nd(mu + j * sd, mu, sd))}" stroke="#334155" stroke-dasharray="3 3" opacity=".5"/>`;
      if (S4.on[0] && S4.on[1] && S4.on[2]) REG.forEach((p, i) => { const a = mu + (i - 4) * sd, b = a + sd; s += ch.txt(ch.sx((a + b) / 2), ch.sy(nd((a + b) / 2, mu, sd) / 2) + 4, p + ' %', 'cap s' + ' fdn ' + pl).replace('class="', 'fill="' + (i === 3 || i === 4 ? '#fff' : '#0f172a') + '" style="--d:1.4s" class="'); });
      s += ch.txt(ch.sx(mu), ch.t + 6, `${C.n}: X ~ N(${mu}, ${sd})`, 'cap');
      $('#s4-chart').innerHTML = ch.svg(s);
      const act = EMP.filter((e, i) => S4.on[i]);
      $('#s4-info').innerHTML = act.length ? act.map(e => { const a = mu - e[0] * sd, b = mu + e[0] * sd; return `<div class="tbox" style="--c:#1c7ed6"><b>μ ± ${e[0]}σ = [${fm(a)}, ${fm(b)}] ${u}</b> → aprox. <b>${e[1]} %</b> (exacto ${(e[2] * 100).toFixed(2)} %). <i class="bi bi-chat-quote-fill text-primary"></i> Interpretación: de ${C.N.toLocaleString('es-MX')} ${C.who}, unas <b>${Math.round(C.N * e[1] / 100).toLocaleString('es-MX')}</b> tienen ${C.v} entre ${fm(a)} y ${fm(b)} ${u}; solo unas ${Math.round(C.N * (100 - e[1]) / 100).toLocaleString('es-MX')} quedan fuera.</div>`; }).join('') : '<div class="tbox">Activa al menos una banda.</div>';
      $('#s4-q').innerHTML = `<div class="row g-3">${S4Q.map((q, qi) => { const a = mu - 3 * sd; return `<div class="col-md-6"><details class="sol"><summary class="fw-bold" style="cursor:pointer"><span class="pill me-1">${qi + 1}</span>¿Qué porcentaje de ${C.who} tiene ${C.v} ${q[0]}?</summary>
          <div class="d-flex gap-1 my-2">${REG.map((p, i) => `<div style="flex:${Math.max(p, 4)};background:${q[1].includes(i) ? '#f08c00' : '#e2e8f0'};color:${q[1].includes(i) ? '#fff' : '#475569'};border-radius:6px;text-align:center;font-size:.72rem;font-weight:800;padding:.2rem 0">${p}</div>`).join('')}</div>
          <div class="small">${q[2]}</div><div class="resb mt-2"><div class="rl">Respuesta con la regla</div><div class="text-center fw-bold fs-5">≈ ${q[3]} % <span class="small opacity-75">(exacto ${q[4]} %)</span></div></div></details></div>`; }).join('')}</div>`;
      math($('#s4-info')); math($('#s4-q')); KEEP.s4 = false;
    }
    ACT.s4c = el => { s4Stop(); KEEP.s4 = true; S4.ctx = +el.dataset.v; s4R(); }; ACT.s4k = el => { s4Stop(); KEEP.s4 = true; const i = +el.dataset.v; S4.on[i] = !S4.on[i]; s4R(); };
    ACT.s4Play = () => { s4Stop(); S4.on = [false, false, false]; KEEP.s4 = true; s4R(); let i = 0; const nx = () => { if (i > 2) return; S4.on[i] = true; i++; KEEP.s4 = true; s4R(); S4.timer = setTimeout(nx, 1500); }; S4.timer = setTimeout(nx, 600); };
    RENDERS.push(s4R);

    /* ===================== 5. Normal estándar y tabla ===================== */
    const S5 = { mode: 'le', a: 1.25, b: -0.5, p: 90 };
    const S5M = [['le', 'P(Z ≤ a)', 'Área a la izquierda'], ['ge', 'P(Z ≥ a)', 'Área a la derecha'], ['bt', 'P(a ≤ Z ≤ b)', 'Área entre dos valores'], ['tw', 'P(−a ≤ Z ≤ a)', 'Área central simétrica'], ['inv', 'Φ⁻¹(p) = z', 'Dado el área, hallar z (percentil)']];
    /* cómo se lee la tabla: fila = z hasta décimas, columna = centésimas */
    const rd = z => { const za = Math.abs(z), t = Math.round(za * 100), row = Math.floor(t / 10) / 10, col = (t % 10) / 100; return { za, row, col, v: tabV(za) }; };
    const rtx = z => { const q = rd(z); return `\\Phi(${fz(z)})`; };
    function s5R() {
      const { mode, a, b, p } = S5, pl = play('s5'), ch = CH({ x0: -4, x1: 4, y1: 0.43, b: 40 }), lo = Math.min(a, b), hi = Math.max(a, b);
      $('#s5-mode').innerHTML = S5M.map(m => `<button class="btn btn-outline-primary text-start ${m[0] === mode ? 'active' : ''}" data-a="s5m" data-v="${m[0]}"><b>${m[1]}</b> <span class="small">· ${m[2]}</span></button>`).join('');
      $('#s5-ra').style.display = mode === 'inv' ? 'none' : ''; $('#s5-rb').style.display = mode === 'bt' ? '' : 'none'; $('#s5-rp').classList.toggle('d-none', mode !== 'inv');
      $('#s5-av').textContent = fz(a); $('#s5-bv').textContent = fz(b); $('#s5-pv').textContent = p.toFixed(1) + ' %'; $('[data-in="s5A"]').value = a; $('[data-in="s5B"]').value = b; $('[data-in="s5P"]').value = p;
      $('#s5-ra').firstChild.nodeValue = mode === 'bt' ? 'a ' : mode === 'tw' ? 'a ' : 'z ';
      let from, to, zs = [], ans, zinv = null;
      if (mode === 'le') { from = -4; to = a; ans = Phi(a); zs = [a]; } else if (mode === 'ge') { from = a; to = 4; ans = 1 - Phi(a); zs = [a]; } else if (mode === 'bt') { from = lo; to = hi; ans = Phi(hi) - Phi(lo); zs = [lo, hi]; }
      else if (mode === 'tw') { const za = Math.abs(a); from = -za; to = za; ans = 2 * Phi(za) - 1; zs = [za]; } else { zinv = Phinv(p / 100); from = -4; to = zinv; ans = p / 100; zs = [zinv]; }
      const f = phi; let s = ch.yax([0.1, 0.2, 0.3, 0.4], v => v.toFixed(1)) + ch.axis(tickSet(-4, 4, 1), v => sg(v)) + ch.txt(ch.W - 14, ch.H - 4, 'z', 'cap s', 'end');
      s += `<clipPath id="sw5"><rect class="sweep ${pl}" x="${ch.sx(-4)}" y="0" width="${ch.sx(4) - ch.sx(-4)}" height="${ch.H}"/></clipPath><g clip-path="url(#sw5)"><path d="${ch.area(f, Math.max(-4, from), Math.min(4, to))}" fill="#ffa94d" opacity=".75"/></g>` + bell(pl, ch.pth(f, -4, 4), '#e03131', 3);
      zs.forEach(z => { s += `<line x1="${ch.sx(z)}" x2="${ch.sx(z)}" y1="${ch.sy(0)}" y2="${ch.sy(f(z))}" stroke="#0f172a" stroke-width="2"/><circle class="pop ${pl}" cx="${ch.sx(z)}" cy="${ch.sy(f(z))}" r="5" fill="#fff" stroke="#0f172a" stroke-width="2.5"/>` + ch.txt(ch.sx(z), ch.sy(0) + 31, 'z = ' + fz(z), 'cap'); });
      if (mode === 'tw') s += `<line x1="${ch.sx(-Math.abs(a))}" x2="${ch.sx(-Math.abs(a))}" y1="${ch.sy(0)}" y2="${ch.sy(f(a))}" stroke="#0f172a" stroke-width="2"/>` + ch.txt(ch.sx(-Math.abs(a)), ch.sy(0) + 31, 'z = ' + fz(-Math.abs(a)), 'cap');
      s += ch.txt(ch.sx(0), ch.sy(0.12), 'área = ' + fR(ans), 'cap capw').replace('class="', 'fill="#c2410c" style="font-size:15px" class="');
      $('#s5-chart').innerHTML = ch.svg(s);
      /* pasos */
      const T = z => { const q = rd(z); return `fila <b>${q.row.toFixed(1)}</b> y columna <b>${q.col.toFixed(2)}</b> → ${fi(`\\Phi(${q.za.toFixed(2)})=${colF(f4(q.v), '#7048e8')}`)}`; };
      const sym = z => z < 0 ? `<div class="small">${fi(`z=${fz(z)}<0`)}: la tabla solo trae $z\\ge 0$; se usa la simetría ${fi(`\\Phi(-z)=1-\\Phi(z)`)} → ${fi(`\\Phi(${fz(z)})=1-${f4(tabV(-z))}=${colF(f4(tabV(z)), '#7048e8')}`)}</div>` : '';
      let steps = '', res = '', tv;
      steps += stp(1, '#e8590c', 'Dibuja y sombrea', `Se sombrea ${{ le: 'a la <b>izquierda</b> de z', ge: 'a la <b>derecha</b> de z', bt: 'entre los dos valores', tw: 'la zona central entre $-a$ y $a$', inv: 'el área acumulada pedida hasta z' }[mode]}. La campana tiene área total 1.`);
      if (mode === 'le') { tv = tabV(a); steps += stp(2, '#7048e8', 'Lee la tabla', `${T(a)}${sym(a)}`); steps += stp(3, '#2f9e44', 'Resultado', fd(`P(Z\\le ${fz(a)})=\\Phi(${fz(a)})=${colF(f4(tv), '#2f9e44')}`)); }
      else if (mode === 'ge') { tv = r4(1 - tabV(a)); steps += stp(2, '#7048e8', 'Lee la tabla', `${T(a)}${sym(a)}`); steps += stp(3, '#c2255c', 'Complemento', `Se pide el área a la derecha: todo (1) menos lo acumulado.` + fd(`P(Z\\ge ${fz(a)})=1-\\Phi(${fz(a)})=1-${f4(tabV(a))}=${colF(f4(tv), '#2f9e44')}`)); }
      else if (mode === 'bt') { tv = r4(tabV(hi) - tabV(lo)); steps += stp(2, '#7048e8', 'Lee la tabla dos veces', `${T(hi)}${sym(hi)}<hr class="my-1">${T(lo)}${sym(lo)}`); steps += stp(3, '#2f9e44', 'Resta', 'El área entre dos valores es la acumulada mayor menos la menor.' + fd(`P(${fz(lo)}\\le Z\\le ${fz(hi)})=\\Phi(${fz(hi)})-\\Phi(${fz(lo)})=${f4(tabV(hi))}-${f4(tabV(lo))}=${colF(f4(tv), '#2f9e44')}`)); }
      else if (mode === 'tw') { const za = Math.abs(a); tv = r4(2 * tabV(za) - 1); steps += stp(2, '#7048e8', 'Lee la tabla', T(za)); steps += stp(3, '#2f9e44', 'Simetría', 'Por la simetría, el área central es el doble del área de 0 a z.' + fd(`P(-${za.toFixed(2)}\\le Z\\le ${za.toFixed(2)})=2\\,\\Phi(${za.toFixed(2)})-1=2(${f4(tabV(za))})-1=${colF(f4(tv), '#2f9e44')}`)); }
      else { let best = { d: 9, z: 0 }; for (let zz = -3.99; zz <= 3.995; zz += 0.01) { const dd = Math.abs(tabV(zz) - p / 100); if (dd < best.d - 1e-12) best = { d: dd, z: Math.round(zz * 100) / 100 }; } tv = best.z;
        steps += stp(2, '#7048e8', 'Busca al revés', `Se busca dentro de la tabla el valor más cercano a <b>${(p / 100).toFixed(4)}</b>: está en ${T(Math.abs(best.z)).replace(/^fila/, 'fila')} ${best.z < 0 ? '(con signo negativo, porque el área es menor que 0.5)' : ''}.`);
        steps += stp(3, '#2f9e44', 'Resultado', fd(`P(Z\\le z)=${(p / 100).toFixed(4)}\\ \\Rightarrow\\ z=${colF(fz(best.z), '#2f9e44')}\\quad (\\text{exacto } ${fz(zinv)})`)); }
      $('#s5-steps').innerHTML = steps;
      const inter = { le: `El ${(ans * 100).toFixed(2)} % de los valores de Z es menor o igual que ${fz(a)}.`, ge: `El ${(ans * 100).toFixed(2)} % de los valores de Z es mayor o igual que ${fz(a)}.`, bt: `El ${(ans * 100).toFixed(2)} % de Z cae entre ${fz(lo)} y ${fz(hi)}.`, tw: `El ${(ans * 100).toFixed(2)} % de Z cae a menos de ${Math.abs(a).toFixed(2)} desviaciones de la media.`, inv: `El percentil ${p.toFixed(1)} de la normal estándar es z = ${fz(zinv)}.` }[mode];
      res = `<div class="resb"><div class="rl">Con la tabla (4 decimales)</div><div class="text-center fw-bold fs-4">${mode === 'inv' ? 'z = ' + fz(tv) : f4(tv)}</div></div><div class="tbox mt-2" style="--c:#2f9e44"><b>Exacto (calculadora):</b> ${mode === 'inv' ? 'z = ' + zinv.toFixed(4) : ans.toFixed(6)}<br><b>Interpretación:</b> ${inter}</div><div class="tbox mt-2 small" style="--c:#868e96"><i class="bi bi-phone-fill me-1"></i><b>Con el celular o GeoGebra:</b> <code>Normal(0, 1, ${mode === 'inv' ? 'z' : fz(mode === 'bt' ? hi : a)}, true)</code> da $\\Phi$. En hoja de cálculo: <code>DISTR.NORM.ESTAND.N(z; VERDADERO)</code>.</div>`;
      $('#s5-res').innerHTML = res; math($('#s5-steps')); math($('#s5-res')); KEEP.s5 = false;
    }
    ACT.s5m = el => { KEEP.s5 = true; S5.mode = el.dataset.v; s5R(); }; ACT.s5Replay = () => { KEEP.s5 = true; s5R(); };
    ACT.s5Tab = () => { const m = S5.mode; openTable(m === 'bt' ? [S5.a, S5.b] : m === 'inv' ? [Phinv(S5.p / 100)] : [m === 'tw' ? Math.abs(S5.a) : S5.a]); };
    INP.s5A = el => { S5.a = +el.value; s5R(); }; INP.s5B = el => { S5.b = +el.value; s5R(); }; INP.s5P = el => { S5.p = +el.value; s5R(); };
    RENDERS.push(s5R);

    /* ===================== 6. Estandarización ===================== */
    const S6 = { mu: 170, sd: 7, x: 180, stage: 0, timer: null }, S6P = [['Estatura', 170, 7, 180], ['CI', 100, 15, 130], ['Calificación', 70, 10, 55], ['Medicamento', 30, 5, 24]], S6S = ['Datos', 'Restar μ', 'Dividir entre σ'];
    function s6Stop() { if (S6.timer) { clearInterval(S6.timer); S6.timer = null; } const b = $('#s6-play'); if (b) b.innerHTML = '<i class="bi bi-play-fill me-1"></i>Reproducir los 3 pasos'; }
    function s6R() {
      const { mu, sd, x, stage } = S6, pl = play('s6'), ch = CH({ x0: mu - 4 * sd, x1: mu + 4 * sd, y1: nd(mu, mu, sd) * 1.2, b: 112 }), z = (x - mu) / sd, fm = v => +v.toFixed(2);
      [['mu', mu], ['sd', sd], ['x', x]].forEach(([k, v]) => $('#s6-' + k + 'v').textContent = v); $('[data-in="s6Mu"]').value = mu; $('[data-in="s6Sd"]').value = sd; $('[data-in="s6X"]').value = x;
      $('#s6-pre').innerHTML = S6P.map((p, i) => `<button data-a="s6pre" data-v="${i}" class="${S6.pre === i ? 'on' : ''}">${p[0]}</button>`).join('');
      $('#s6-st').innerHTML = S6S.map((t, i) => `<button class="${stage === i ? 'on' : ''}" data-a="s6st" data-v="${i}">${i + 1}. ${t}</button>`).join('');
      const xl = Math.max(mu - 4 * sd, Math.min(mu + 4 * sd, x)); let s = '';
      s += `<clipPath id="sw6"><rect class="sweep ${pl}" x="${ch.sx(mu - 4 * sd)}" y="0" width="${ch.sx(mu + 4 * sd) - ch.sx(mu - 4 * sd)}" height="${ch.H}"/></clipPath><g clip-path="url(#sw6)"><path d="${ch.area(t => nd(t, mu, sd), mu - 4 * sd, xl)}" fill="#ffa94d" opacity=".75"/></g>` + bell(pl, ch.pth(t => nd(t, mu, sd), mu - 4 * sd, mu + 4 * sd), '#e03131', 3);
      s += `<line x1="${ch.sx(mu)}" x2="${ch.sx(mu)}" y1="${ch.sy(0)}" y2="${ch.sy(nd(mu, mu, sd) * 1.1)}" stroke="#2f9e44" stroke-width="2" stroke-dasharray="6 4"/><line x1="${ch.sx(xl)}" x2="${ch.sx(xl)}" y1="${ch.sy(0)}" y2="${ch.sy(nd(xl, mu, sd))}" stroke="#0f172a" stroke-width="2.5"/><circle cx="${ch.sx(xl)}" cy="${ch.sy(nd(xl, mu, sd))}" r="5.5" fill="#fff" stroke="#0f172a" stroke-width="2.5"/>`;
      const J = tickSet(-4, 4, 1), rul = (yo, tk, lab, name, mark, c) => `<g class="fdn ${pl}">${ch.axis(tk.map(j => mu + j * sd), v => lab(v), yo)}<text class="cap" x="${ch.W - 8}" y="${ch.sy(0) + yo - 5}" text-anchor="end" fill="${c}">${name}</text><line x1="${ch.sx(xl)}" x2="${ch.sx(xl)}" y1="${ch.sy(0)}" y2="${ch.sy(0) + yo}" stroke="${c}" stroke-dasharray="3 3"/><circle cx="${ch.sx(xl)}" cy="${ch.sy(0) + yo}" r="5" fill="${c}"/><text class="cap capw" x="${ch.sx(xl)}" y="${ch.sy(0) + yo + 34}" text-anchor="middle" fill="${c}">${mark}</text></g>`;
      s += rul(0, J, v => fm(v), 'X (unidades originales)', 'x = ' + fm(x), '#0f172a');
      if (stage >= 1) s += rul(38, J, v => fm(v - mu), 'X − μ (distancia a la media)', fm(x - mu), '#c2255c');
      if (stage >= 2) s += rul(76, J, v => fm((v - mu) / sd), 'Z = (X − μ) / σ', 'z = ' + fm(z), '#7048e8');
      $('#s6-chart').innerHTML = ch.svg(s);
      const tv = tabV(z), A = [`<b>Datos.</b> $X\\sim N(\\mu=${mu},\\sigma=${sd})$ y queremos $P(X\\le ${x})$: el área sombreada. La tabla solo sirve para $N(0,1)$, así que hay que <b>estandarizar</b>.`,
        `<b>Paso 1: restar la media.</b> $x-\\mu=${x}-${mu}=${fm(x - mu)}$. Es la distancia de $x$ al eje de simetría, en las unidades originales (${x >= mu ? 'a la derecha' : 'a la izquierda'} de la media). El centro de la campana pasa a valer 0.`,
        `<b>Paso 2: dividir entre σ.</b> $z=\\dfrac{x-\\mu}{\\sigma}=\\dfrac{${fm(x - mu)}}{${sd}}=${colF(fm(z), '#7048e8')}$. El dato está a ${Math.abs(z).toFixed(2)} desviaciones estándar ${z >= 0 ? 'por encima' : 'por debajo'} de la media. Ahora sí: $P(X\\le ${x})=P(Z\\le ${fm(z)})=\\Phi(${fm(z)})=${colF(f4(tv), '#2f9e44')}$ (tabla).`];
      $('#s6-info').innerHTML = `<div class="tbox" style="--c:#7048e8">${A[stage]}</div>${stage === 2 ? `<div class="tbox" style="--c:#2f9e44"><i class="bi bi-chat-quote-fill me-1"></i><b>Interpretación:</b> el ${(tv * 100).toFixed(2)} % de la población tiene un valor menor o igual que ${x}; solo el ${((1 - tv) * 100).toFixed(2)} % lo supera.</div>` : ''}`; math($('#s6-info')); KEEP.s6 = false;
    }
    ACT.s6st = el => { s6Stop(); KEEP.s6 = true; S6.stage = +el.dataset.v; s6R(); }; ACT.s6pre = el => { s6Stop(); const p = S6P[+el.dataset.v]; S6.pre = +el.dataset.v; S6.mu = p[1]; S6.sd = p[2]; S6.x = p[3]; S6.stage = 0; KEEP.s6 = true; s6R(); };
    ACT.s6Play = () => { if (S6.timer) { s6Stop(); return; } S6.stage = 0; KEEP.s6 = true; s6R(); $('#s6-play').innerHTML = '<i class="bi bi-pause-fill me-1"></i>Pausar'; S6.timer = setInterval(() => { if (S6.stage >= 2) { s6Stop(); return; } S6.stage++; KEEP.s6 = true; s6R(); }, 2800); };
    INP.s6Mu = el => { S6.mu = +el.value; S6.pre = -1; s6R(); }; INP.s6Sd = el => { S6.sd = +el.value; S6.pre = -1; s6R(); }; INP.s6X = el => { S6.x = +el.value; s6R(); };
    RENDERS.push(s6R);

    /* ===================== 7. Misma área en las dos gráficas ===================== */
    const S7 = { mu: 100, sd: 15, a: 85, b: 115 }, S7P = [['N(100,15): 85≤X<115', 100, 15, 85, 115], ['N(170,7): 163≤X<184', 170, 7, 163, 184], ['N(50,10): 40≤X<65', 50, 10, 40, 65], ['N(500,100): 450≤X<700', 500, 100, 450, 700], ['N(30,5): 25≤X<40', 30, 5, 25, 40]];
    function s7R() {
      const { mu, sd } = S7, a = Math.min(S7.a, S7.b), b = Math.max(S7.a, S7.b), pl = play('s7'), za = (a - mu) / sd, zb = (b - mu) / sd;
      [['mu', mu], ['sd', sd], ['a', S7.a], ['b', S7.b]].forEach(([k, v]) => $('#s7-' + k + 'v').textContent = v); ['Mu:mu', 'Sd:sd', 'A:a', 'B:b'].forEach(p => { const [n, k] = p.split(':'); $(`[data-in="s7${n}"]`).value = S7[k]; });
      $('#s7-pre').innerHTML = S7P.map((p, i) => `<button class="${S7.pre === i ? 'on' : ''}" data-a="s7pre" data-v="${i}">${p[0]}</button>`).join('');
      const fm = v => +v.toFixed(2), PX = nc(b, mu, sd) - nc(a, mu, sd), PZ = Phi(zb) - Phi(za);
      const mk = (id, f, x0, x1, A, B, tk, fmt, c) => { const ch = CH({ x0, x1, y1: f(( x0 + x1) / 2) * 1.2, H: 230, b: 34 }); const xa = Math.max(x0, A), xb = Math.min(x1, B); let s = ch.axis(tk, fmt);
        s += `<clipPath id="${id}"><rect class="sweep ${pl}" x="${ch.sx(x0)}" y="0" width="${ch.sx(x1) - ch.sx(x0)}" height="${ch.H}"/></clipPath><g clip-path="url(#${id})"><path d="${xb > xa ? ch.area(f, xa, xb) : ''}" fill="${c}" opacity=".75"/></g>` + bell(pl, ch.pth(f, x0, x1), '#e03131', 3);
        [A, B].forEach((v, i) => { if (v >= x0 && v <= x1) s += `<line x1="${ch.sx(v)}" x2="${ch.sx(v)}" y1="${ch.sy(0)}" y2="${ch.sy(f(v))}" stroke="#0f172a" stroke-width="2"/>`; });
        s += ch.txt((ch.sx(xa) + ch.sx(xb)) / 2, ch.sy(f((xa + xb) / 2) * .45), fR(PX), 'cap capw').replace('class="', 'style="font-size:14px" fill="#c2410c" class="'); return ch.svg(s); };
      $('#s7-cx').innerHTML = mk('sw7x', t => nd(t, mu, sd), mu - 4 * sd, mu + 4 * sd, a, b, tickSet(-4, 4, 1).map(j => mu + j * sd), fm, '#ffa94d');
      $('#s7-cz').innerHTML = mk('sw7z', phi, -4, 4, za, zb, tickSet(-4, 4, 1), v => sg(v), '#b197fc');
      $('#s7-eq').innerHTML = `<div class="eqrow"><div class="eqbox"><div class="small opacity-75">Normal original</div>${fi(`P(${a}\\le X<${b})`)}<div class="big">${fR(PX)}</div></div><div class="fs-1 fw-bold" style="color:#2f9e44">=</div><div class="eqbox"><div class="small opacity-75">Normal estándar</div>${fi(`P(${fm(za)}\\le Z<${fm(zb)})`)}<div class="big">${fR(PZ)}</div></div></div><div class="small text-center text-muted mt-1">Las dos áreas sombreadas coinciden: ${Math.abs(PX - PZ) < 1e-9 ? '<span class="okb"><i class="bi bi-check-circle-fill"></i> idénticas</span>' : ''}</div>`;
      $('#s7-steps').innerHTML = `<div class="row g-2"><div class="col-12">${stp(1, '#e8590c', 'Estandariza los extremos', fd(`z_a=\\frac{${a}-${mu}}{${sd}}=${colF(fm(za), '#7048e8')}\\qquad z_b=\\frac{${b}-${mu}}{${sd}}=${colF(fm(zb), '#7048e8')}`))}</div><div class="col-12">${stp(2, '#7048e8', 'Usa la tabla', fd(`\\Phi(${fm(zb)})-\\Phi(${fm(za)})=${f4(tabV(zb))}-${f4(tabV(za))}=${colF(f4(r4(tabV(zb) - tabV(za))), '#2f9e44')}`))}</div><div class="col-12">${stp(3, '#2f9e44', 'Formulación general', fd(`P(a\\le X<b)=P\\left(\\frac{a-\\mu}{\\sigma}\\le Z<\\frac{b-\\mu}{\\sigma}\\right)`))}</div></div>`;
      math($('#s7-steps')); math($('#s7-eq')); KEEP.s7 = false;
    }
    ACT.s7pre = el => { const p = S7P[+el.dataset.v]; S7.pre = +el.dataset.v; S7.mu = p[1]; S7.sd = p[2]; S7.a = p[3]; S7.b = p[4]; KEEP.s7 = true; s7R(); }; ACT.s7Replay = () => { KEEP.s7 = true; s7R(); };
    [['Mu', 'mu'], ['Sd', 'sd'], ['A', 'a'], ['B', 'b']].forEach(([n, k]) => { INP['s7' + n] = el => { S7[k] = +el.value; S7.pre = -1; s7R(); }; });
    RENDERS.push(s7R);

    /* ===================== 8. Aproximar la binomial ===================== */
    const S8 = { n: 40, p: 30, a: 10, b: 15 };
    function s8R() {
      const n = S8.n, p = S8.p / 100, q = 1 - p, mu = n * p, sd = Math.sqrt(n * p * q); S8.a = Math.min(S8.a, n); S8.b = Math.min(S8.b, n);
      const a = Math.min(S8.a, S8.b), b = Math.max(S8.a, S8.b);
      ['a', 'b'].forEach(k => { const e = $(`[data-in="s8${k.toUpperCase()}"]`); e.max = n; e.value = S8[k]; }); $('#s8-nv').textContent = n; $('#s8-pv').textContent = p.toFixed(2); $('#s8-av').textContent = S8.a; $('#s8-bv').textContent = S8.b; $('[data-in="s8N"]').value = n; $('[data-in="s8P"]').value = S8.p;
      const lo = Math.max(0, Math.floor(mu - 4.3 * sd - 1)), hi = Math.min(n, Math.ceil(mu + 4.3 * sd + 1)), xs = []; for (let x = lo; x <= hi; x++) xs.push(x);
      const ps = xs.map(x => pmf(n, x, p)), ch = CH({ x0: lo - .5, x1: hi + .5, y1: Math.max(...ps, nd(mu, mu, sd)) * 1.18 });
      let s = ch.yax(tickSet(0, ch.y1, niceStep(ch.y1, 5)), v => +v.toFixed(3)) + ch.axis(tickSet(lo, hi, Math.max(1, niceStep(hi - lo + 1, 14))));
      const aa = Math.max(lo - .5, a - .5), bb = Math.min(hi + .5, b + .5);
      s += xs.map(x => `<rect x="${(ch.sx(x - .5) + .5).toFixed(1)}" width="${(ch.sx(x + .5) - ch.sx(x - .5) - 1).toFixed(1)}" y="${ch.sy(pmf(n, x, p)).toFixed(1)}" height="${(ch.sy(0) - ch.sy(pmf(n, x, p))).toFixed(1)}" fill="${x >= a && x <= b ? '#ffa94d' : '#dee2e6'}" stroke="${x >= a && x <= b ? '#e8590c' : '#adb5bd'}"/>`).join('') + (bb > aa ? `<path d="${ch.area(x => nd(x, mu, sd), aa, bb)}" fill="#7048e8" opacity=".3"/>` : '') + bell('', ch.pth(x => nd(x, mu, sd), lo - .5, hi + .5), '#e03131', 3);
      if (bb > aa) s += [a - .5, b + .5].map(v => `<line x1="${ch.sx(v)}" x2="${ch.sx(v)}" y1="${ch.sy(0)}" y2="${ch.sy(0) - 34}" stroke="#7048e8" stroke-width="2"/>`).join('') + ch.txt((ch.sx(a - .5) + ch.sx(b + .5)) / 2, ch.t + 12, `desde ${a - .5} hasta ${b + .5}  (corrección ±0.5)`, 'cap').replace('class="', 'fill="#5f3dc4" class="');
      $('#s8-chart').innerHTML = ch.svg(s);
      let ex = 0; for (let x = a; x <= b; x++) ex += pmf(n, x, p);
      const z1 = (a - .5 - mu) / sd, z2 = (b + .5 - mu) / sd, ap = tabV(z2) - tabV(z1), apn = nc(b, mu, sd) - nc(a, mu, sd), ok = n * p >= 5 && n * q >= 5, fm = v => +v.toFixed(2);
      $('#s8-kpi').innerHTML = kpi('μ = np', fm(mu), '#2f9e44') + kpi('σ', fR(sd), '#7048e8', 1) + kpi('np ≥ 5', fm(n * p), n * p >= 5 ? '#2f9e44' : '#e03131', 2) + kpi('nq ≥ 5', fm(n * q), n * q >= 5 ? '#2f9e44' : '#e03131', 3);
      $('#s8-steps').innerHTML = stp(1, ok ? '#2f9e44' : '#e03131', 'Verifica las condiciones', fd(`np=${fm(n * p)}\\ ${n * p >= 5 ? '\\ge' : '<'}\\ 5\\qquad nq=${fm(n * q)}\\ ${n * q >= 5 ? '\\ge' : '<'}\\ 5`) + (ok ? '<span class="okb">Se puede aproximar.</span>' : '<span class="nob">Aproximación poco confiable: usa la binomial exacta.</span>')) +
        stp(2, '#1c7ed6', 'Parámetros de la normal', fd(`\\mu=np=${fm(mu)}\\qquad \\sigma=\\sqrt{npq}=\\sqrt{${fm(n * p * q)}}=${fR(sd)}`)) +
        stp(3, '#e8590c', 'Corrección por continuidad', fd(`P(${a}\\le X\\le ${b})\\ \\approx\\ P(${a - .5}\\le Y\\le ${b + .5})`) + '<div class="small">La barra de x ocupa de x − 0.5 a x + 0.5.</div>') +
        stp(4, '#7048e8', 'Estandariza y usa la tabla', fd(`z_1=\\frac{${a - .5}-${fm(mu)}}{${fR(sd)}}=${fm(z1)}\\qquad z_2=\\frac{${b + .5}-${fm(mu)}}{${fR(sd)}}=${fm(z2)}`) + fd(`\\Phi(${fm(z2)})-\\Phi(${fm(z1)})=${f4(tabV(z2))}-${f4(tabV(z1))}=${colF(fR(ap), '#2f9e44')}`));
      $('#s8-res').innerHTML = `<div class="resb"><div class="rl">Binomial exacta (suma de ${b - a + 1} términos)</div><div class="text-center fw-bold fs-4">${fR(ex)}</div></div><div class="resb mt-2" style="background:linear-gradient(135deg,#2b8a3e,#1b5e20)"><div class="rl">Normal con corrección (tabla)</div><div class="text-center fw-bold fs-4">${fR(ap)}</div><div class="small text-center opacity-75">error = ${fR(Math.abs(ex - ap))}</div></div><div class="tbox mt-2" style="--c:#868e96"><b>Sin corrección:</b> ${fR(apn)} <span class="small">(error ${fR(Math.abs(ex - apn))}). La corrección casi siempre acerca más al valor exacto.</span></div>`;
      math($('#s8-steps'));
    }
    ['N:n', 'P:p', 'A:a', 'B:b'].forEach(q => { const [k, v] = q.split(':'); INP['s8' + k] = el => { S8[v] = +el.value; s8R(); }; });
    RENDERS.push(s8R);

    /* ===================== 9. Problemas de aplicación ===================== */
    const EXS = [
      { t: 'Estatura', c: '#1c7ed6', ic: 'bi-person-standing', txt: 'La estatura de jóvenes de bachillerato se distribuye normal con media 170 cm y desviación estándar 7 cm. ¿Qué proporción mide 180 cm o menos? Sea <b>X = estatura de un joven (cm)</b>.', mu: 170, sd: 7, k: 'le', x: 180, u: 'cm', v: 'estatura' },
      { t: 'Coeficiente intelectual', c: '#7048e8', ic: 'bi-lightbulb', txt: 'El CI de una población es normal con media 100 y σ = 15. ¿Qué probabilidad hay de que una persona elegida al azar tenga CI mayor que 130? Sea <b>X = CI de una persona</b>.', mu: 100, sd: 15, k: 'ge', x: 130, u: 'puntos', v: 'CI' },
      { t: 'Medicamento', c: '#2f9e44', ic: 'bi-capsule', txt: 'El tiempo en que un analgésico hace efecto es normal con media 30 min y σ = 5 min. ¿Qué probabilidad hay de que tarde entre 25 y 40 minutos? Sea <b>X = tiempo en que hace efecto (min)</b>.', mu: 30, sd: 5, k: 'bt', a: 25, b: 40, u: 'min', v: 'tiempo de efecto' },
      { t: 'Control de calidad', c: '#e8590c', ic: 'bi-box-seam', txt: 'Un paquete de arroz debe pesar 1 000 g; el peso real es normal con σ = 8 g. Se rechaza el paquete si pesa menos de 984 g o más de 1 016 g. ¿Qué proporción se rechaza? Sea <b>X = peso de un paquete (g)</b>.', mu: 1000, sd: 8, k: 'out', a: 984, b: 1016, u: 'g', v: 'peso' },
      { t: 'Calificaciones', c: '#c2255c', ic: 'bi-mortarboard', txt: 'Las calificaciones de un examen son normales con media 70 y σ = 10. Para obtener «excelente» hay que estar en el 10 % superior. ¿Qué calificación mínima se necesita? Sea <b>X = calificación del examen</b>.', mu: 70, sd: 10, k: 'invge', p: 0.10, u: 'puntos', v: 'calificación' },
      { t: 'Error de medición', c: '#0c8599', ic: 'bi-speedometer2', txt: 'El error de una balanza es normal con media 0 g y σ = 2 g. ¿Qué probabilidad hay de que el error sea, en valor absoluto, de a lo más 3 g? Sea <b>X = error de la balanza (g)</b>.', mu: 0, sd: 2, k: 'bt', a: -3, b: 3, u: 'g', v: 'error' },
      { t: 'Vida de focos', c: '#f08c00', ic: 'bi-lightbulb-fill', txt: 'La duración de un foco es normal con media 1 000 h y σ = 100 h. El fabricante garantiza reponer al 5 % que dura menos. ¿Cuántas horas debe garantizar? Sea <b>X = duración de un foco (h)</b>.', mu: 1000, sd: 100, k: 'invle', p: 0.05, u: 'h', v: 'duración' },
      { t: 'Talla del pie', c: '#5c940d', ic: 'bi-footprints', txt: 'El largo del pie de mujeres adultas es normal con media 25.5 cm y σ = 1.5 cm. ¿Qué proporción tiene un pie entre 24 y 27 cm? (Compáralo con la regla empírica). Sea <b>X = largo del pie (cm)</b>.', mu: 25.5, sd: 1.5, k: 'bt', a: 24, b: 27, u: 'cm', v: 'largo del pie' }];
    const S9 = { i: 0 }, PR = { q: null, msg: '', show: false };
    const zt = (x, mu, sd) => (x - mu) / sd;
    function solve(e) {
      const { mu, sd, k } = e, fm = v => +v.toFixed(3), z = x => zt(x, mu, sd), H = [], notation = { le: `P(X\\le ${e.x})`, ge: `P(X\\ge ${e.x})`, bt: `P(${e.a}\\le X\\le ${e.b})`, out: `P(X<${e.a}\\ \\text{o}\\ X>${e.b})`, invge: `P(X\\ge x)=${e.p}`, invle: `P(X\\le x)=${e.p}` }[k];
      let zs = [], ans, final = '', inter = '', shade = null, zq = null;
      if (k === 'le') { zs = [z(e.x)]; ans = tabV(zs[0]); shade = [-Infinity, e.x]; final = fd(`P(X\\le ${e.x})=P\\left(Z\\le ${fm(zs[0])}\\right)=\\Phi(${fm(zs[0])})=${colF(fR(ans), '#2f9e44')}`); inter = `El ${(ans * 100).toFixed(2)} % tiene ${e.v} de ${e.x} ${e.u} o menos.`; }
      else if (k === 'ge') { zs = [z(e.x)]; ans = r4(1 - tabV(zs[0])); shade = [e.x, Infinity]; final = fd(`P(X\\ge ${e.x})=1-\\Phi(${fm(zs[0])})=1-${f4(tabV(zs[0]))}=${colF(fR(ans), '#2f9e44')}`); inter = `Solo el ${(ans * 100).toFixed(2)} % tiene ${e.v} de ${e.x} ${e.u} o más.`; }
      else if (k === 'bt') { zs = [z(e.a), z(e.b)]; ans = r4(tabV(zs[1]) - tabV(zs[0])); shade = [e.a, e.b]; final = fd(`P(${e.a}\\le X\\le ${e.b})=\\Phi(${fm(zs[1])})-\\Phi(${fm(zs[0])})=${f4(tabV(zs[1]))}-${f4(tabV(zs[0]))}=${colF(fR(ans), '#2f9e44')}`); inter = `El ${(ans * 100).toFixed(2)} % tiene ${e.v} entre ${e.a} y ${e.b} ${e.u}.${Math.abs(Math.abs(zs[0]) - 1) < 1e-9 && Math.abs(zs[1] - 1) < 1e-9 ? ' Son exactamente μ ± 1σ: coincide con la regla del 68 %.' : ''}`; }
      else if (k === 'out') { zs = [z(e.a), z(e.b)]; ans = r4(tabV(zs[0]) + 1 - tabV(zs[1])); shade = 'out'; final = fd(`P(X<${e.a})+P(X>${e.b})=\\Phi(${fm(zs[0])})+\\left[1-\\Phi(${fm(zs[1])})\\right]=${f4(tabV(zs[0]))}+${f4(r4(1 - tabV(zs[1])))}=${colF(fR(ans), '#2f9e44')}`); inter = `Se rechaza el ${(ans * 100).toFixed(2)} % de la producción (≈ 1 de cada ${Math.round(1 / ans)}).`; }
      else { const pp = k === 'invge' ? 1 - e.p : e.p; zq = Math.round(Phinv(pp) * 100) / 100; zs = [zq]; ans = mu + zq * sd; shade = k === 'invge' ? [ans, Infinity] : [-Infinity, ans]; final = fd(`x=\\mu+z\\,\\sigma=${mu}+(${fm(zq)})(${sd})=${colF(fm(ans), '#2f9e44')}\\ ${e.u}`); inter = k === 'invge' ? `Con ${fm(ans)} ${e.u} o más estás en el ${(e.p * 100).toFixed(0)} % superior.` : `Hay que garantizar ${fm(ans)} ${e.u}: solo el ${(e.p * 100).toFixed(0)} % dura menos.`; }
      const ch = CH({ H: 190, x0: mu - 4 * sd, x1: mu + 4 * sd, y1: nd(mu, mu, sd) * 1.2, b: 34 }); let s = ch.axis(tickSet(-4, 4, 1).map(j => mu + j * sd), v => +v.toFixed(2));
      if (shade === 'out') s += `<path d="${ch.area(t => nd(t, mu, sd), mu - 4 * sd, e.a)}" fill="#ffa94d" opacity=".8"/><path d="${ch.area(t => nd(t, mu, sd), e.b, mu + 4 * sd)}" fill="#ffa94d" opacity=".8"/>`; else { const A = Math.max(mu - 4 * sd, shade[0]), B = Math.min(mu + 4 * sd, shade[1]); s += `<path d="${ch.area(t => nd(t, mu, sd), A, B)}" fill="#ffa94d" opacity=".8"/>`; }
      s += bell('', ch.pth(t => nd(t, mu, sd), mu - 4 * sd, mu + 4 * sd), '#e03131', 3);
      const steps = stp(1, '#1c7ed6', 'Identifica la variable', `$X$ = ${e.v} (${e.u}). $X\\sim N(\\mu=${mu},\\ \\sigma=${sd})$. Se pide ${fi(notation)}.`) +
        stp(2, '#e8590c', 'Dibuja y sombrea', ch.svg(s)) +
        stp(3, '#7048e8', 'Estandariza', k.startsWith('inv') ? `Primero se busca $z$ en la tabla para el área ${(k === 'invge' ? 1 - e.p : e.p).toFixed(2)} acumulada: $z=${fm(zq)}$ (más cercano). Luego se «des-estandariza».` : fd(zs.map((zz, i) => `z_${zs.length > 1 ? i + 1 : ''}=\\frac{${[e.x, e.a, e.b][zs.length > 1 ? i + 1 : 0]}-${mu}}{${sd}}=${colF(fm(zz), '#7048e8')}`).join('\\qquad '))) +
        stp(4, '#2f9e44', 'Tabla y resultado', final) + stp(5, '#c2255c', 'Interpreta', inter);
      return { steps, ans };
    }
    function s9R() {
      const e = EXS[S9.i];
      $('#s9-cards').innerHTML = EXS.map((x, i) => `<div class="col-6 col-md-3"><div class="exc ${i === S9.i ? 'on' : ''}" style="--c:${x.c}" data-a="s9e" data-v="${i}"><div class="t"><i class="bi ${x.ic} me-1"></i>${i + 1}. ${x.t}</div><div class="small text-muted">N(${x.mu}, ${x.sd})</div></div></div>`).join('');
      const r = solve(e); $('#s9-sol').innerHTML = `<div class="tbox" style="--c:${e.c}"><b>Problema ${S9.i + 1}.</b> ${e.txt}</div><div class="row g-2 mt-1"><div class="col-12">${r.steps}</div></div>`; math($('#s9-sol'));
    }
    ACT.s9e = el => { S9.i = +el.dataset.v; s9R(); }; RENDERS.push(s9R);
    const PCTX = [['la estatura', 'cm', 165, 170, 175, [4, 6, 8]], ['el peso de un producto', 'g', 500, 1000, 250, [4, 8, 10]], ['el tiempo de espera', 'min', 12, 20, 30, [2, 4, 5]], ['la calificación', 'puntos', 60, 70, 80, [8, 10, 12]], ['la duración de una batería', 'h', 300, 400, 500, [20, 40, 50]]];
    function prNew() { const rn = Math.random, c = PCTX[Math.floor(rn() * PCTX.length)], mu = [c[2], c[3], c[4]][Math.floor(rn() * 3)], sd = c[5][Math.floor(rn() * 3)], k = ['le', 'ge', 'bt'][Math.floor(rn() * 3)], Z = [-2, -1.5, -1.25, -1, -0.5, 0.5, 1, 1.25, 1.5, 2], zr = () => Z[Math.floor(rn() * Z.length)];
      const q = { c, mu, sd, k }; if (k === 'bt') { let z1 = zr(), z2 = zr(); while (z1 === z2) z2 = zr(); if (z1 > z2) [z1, z2] = [z2, z1]; q.a = +(mu + z1 * sd).toFixed(2); q.b = +(mu + z2 * sd).toFixed(2); } else q.x = +(mu + zr() * sd).toFixed(2);
      PR.q = q; PR.msg = ''; PR.show = false; }
    const prE = q => ({ t: 'Práctica', c: '#1c7ed6', mu: q.mu, sd: q.sd, k: q.k, x: q.x, a: q.a, b: q.b, u: q.c[1], v: q.c[0].replace(/^(la|el) /, '') });
    function prR() {
      const q = PR.q, e = prE(q), r = solve(e), txt = `${q.c[0].charAt(0).toUpperCase() + q.c[0].slice(1)} sigue una distribución normal con media ${q.mu} ${q.c[1]} y desviación estándar ${q.sd} ${q.c[1]}. ${{ le: `Calcula $P(X\\le ${q.x})$.`, ge: `Calcula $P(X\\ge ${q.x})$.`, bt: `Calcula $P(${q.a}\\le X\\le ${q.b})$.` }[q.k]}`;
      $('#s9-prac').innerHTML = `<div class="tbox" style="--c:#1c7ed6">${txt}</div><div class="d-flex flex-wrap gap-2 align-items-center mt-2"><input class="form-control pvin" id="pr-in" placeholder="0.0000" inputmode="decimal" autocomplete="off" data-enter="prChk"><button class="btn btn-primary rounded-pill" data-a="prChk">Comprobar</button><button class="btn btn-outline-secondary rounded-pill" data-a="prShow">${PR.show ? 'Ocultar' : 'Ver'} solución</button><button class="btn btn-outline-dark rounded-pill" data-a="prNew"><i class="bi bi-shuffle me-1"></i>Otro problema</button><span id="pr-msg">${PR.msg}</span></div>${PR.show ? `<div class="mt-2">${r.steps}</div>` : ''}`; math($('#s9-prac')); }
    RENDERS.push(prR);
    ACT.prNew = () => { prNew(); prR(); }; ACT.prShow = () => { PR.show = !PR.show; const v = $('#pr-in').value; prR(); $('#pr-in').value = v; };
    ACT.prChk = () => { const v = parseFloat($('#pr-in').value.replace(',', '.')), r = solve(prE(PR.q)); PR.msg = isNaN(v) ? '<span class="nob">Escribe un número.</span>' : Math.abs(v - r.ans) <= 0.002 ? `<span class="okb"><i class="bi bi-check-circle-fill"></i> ¡Correcto! ${fR(r.ans)}</span>` : `<span class="nob"><i class="bi bi-x-circle-fill"></i> No coincide. Revisa z y la tabla (usa 4 decimales).</span>`; const old = $('#pr-in').value; prR(); $('#pr-in').value = old; };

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

    /* ===================== Manual de conceptos: definición → teorema → fórmula → uso → ejemplo ===================== */
    const MN = { k: 'normal', q: '' };
    function manDefs() {
      const mu = S3.mu, sd = S3.sd, C = CTX[S4.ctx], z5 = S5.a, n1 = B1.n, p1 = B1.p / 100, z6 = (S6.x - S6.mu) / S6.sd;
      return [
        /* ---------- BINOMIAL → NORMAL ---------- */
        { k: 'demoivre', cat: 'b', t: 'De la binomial a la normal (De Moivre–Laplace)', c: '#1c7ed6',
          def: R`Si $X\sim Bin(n,p)$ cuenta los éxitos en $n$ ensayos independientes de Bernoulli, su media es $np$ y su varianza $npq$. Al aumentar $n$, el histograma de $X$ se acerca cada vez más a una <b>curva en forma de campana</b>: la densidad de la distribución normal.`,
          thm: [R`<b>Teorema de De Moivre–Laplace (caso particular del Teorema Central del Límite):</b> si $X\sim Bin(n,p)$, entonces para cualesquiera $a&lt;b$, $\;P\!\left(a\le\dfrac{X-np}{\sqrt{npq}}\le b\right)\to\Phi(b)-\Phi(a)$ cuando $n\to\infty$.`, R`<b>Criterio práctico:</b> la aproximación es buena si $np\ge 5$ y $nq\ge 5$ (algunos textos piden 10). Si $p$ es muy pequeña o muy grande se necesita un $n$ mayor.`, R`<b>Por qué:</b> la asimetría de la binomial es $\dfrac{q-p}{\sqrt{npq}}\to 0$ al crecer $n$: la forma se vuelve simétrica, centrada en $np$.`],
          f: [R`X\sim Bin(n,p)\ \approx\ N\!\left(\mu=np,\ \sigma=\sqrt{npq}\right)`, R`Z=\frac{X-np}{\sqrt{npq}}\ \approx\ N(0,1)`], dn: [['n', 'número de ensayos'], ['p, q', 'probabilidad de éxito y de fracaso (q = 1 − p)'], [R`\mu,\sigma`, 'media y desviación estándar de la normal']],
          use: 'Cuando $n$ es grande y la binomial exacta exige sumar muchos términos, se aproxima con la normal (con corrección por continuidad).',
          ex: () => `$n=${n1}$, $p=${p1.toFixed(2)}$: $np=${+(n1 * p1).toFixed(2)}$, $nq=${+(n1 * (1 - p1)).toFixed(2)}$ → ${n1 * p1 >= 5 && n1 * (1 - p1) >= 5 ? 'la aproximación es buena' : 'todavía no es buena'}. La normal tendría $\\mu=${+(n1 * p1).toFixed(2)}$ y $\\sigma=${Math.sqrt(n1 * p1 * (1 - p1)).toFixed(3)}$.` },
        { k: 'densidad', cat: 'b', t: 'Variable continua y función de densidad', c: '#1c7ed6',
          def: R`Una variable aleatoria es <b>continua</b> si puede tomar cualquier valor de un intervalo. Se describe con una <b>función de densidad</b> $f(x)\ge 0$: la probabilidad de un intervalo es el <b>área</b> bajo $f$ sobre ese intervalo. La densidad se obtiene como límite de histogramas: altura = frecuencia relativa ÷ ancho de clase.`,
          thm: [R`<b>Probabilidad como área:</b> $P(a\le X\le b)=\displaystyle\int_a^b f(x)\,dx$.`, R`<b>Normalización:</b> $\displaystyle\int_{-\infty}^{\infty} f(x)\,dx=1$ (el área total es 1).`, R`<b>Un punto no tiene área:</b> $P(X=x)=0$ para toda variable continua; por eso $P(X\le a)=P(X&lt;a)$.`, R`<b>Del polígono a la curva:</b> al aumentar $N$ y reducir el ancho de clase, el polígono de frecuencias (en densidad) converge a $f$.`],
          f: [R`P(a\le X\le b)=\int_a^b f(x)\,dx`, R`\text{densidad}=\frac{\text{frecuencia relativa}}{\text{ancho de clase}}`], dn: [['f(x)', 'función de densidad'], ['a, b', 'extremos del intervalo']],
          use: 'Interpreta siempre las probabilidades como áreas. Para variables continuas no hables de «probabilidad de un valor» sino de «probabilidad de un intervalo».',
          ex: () => `En el simulador de la sección 2, la suma de (densidad × ancho) de todas las barras siempre da $1$ (área total).` },
        /* ---------- CARACTERÍSTICAS ---------- */
        { k: 'normal', cat: 'c', t: 'Distribución normal: definición y parámetros', c: '#e8590c',
          def: R`Una variable aleatoria continua $X$ tiene <b>distribución normal</b> con media $\mu$ y desviación estándar $\sigma>0$, y se escribe $X\sim N(\mu,\sigma)$, si su función de densidad es $f(x)=\dfrac{1}{\sigma\sqrt{2\pi}}\,e^{-\frac{(x-\mu)^{2}}{2\sigma^{2}}}$ para todo real $x$. Su gráfica es la <b>campana de Gauss</b>.`,
          thm: [R`<b>Los parámetros determinan la curva:</b> $\mu$ la desplaza (posición) y $\sigma$ la ensancha o estrecha (dispersión). Cada pareja $(\mu,\sigma)$ da una normal distinta; todas tienen la misma forma.`, R`<b>Esperanza y varianza:</b> $E(X)=\mu$ y $Var(X)=\sigma^{2}$.`, R`<b>Altura máxima:</b> $f(\mu)=\dfrac{1}{\sigma\sqrt{2\pi}}\approx\dfrac{0.3989}{\sigma}$: si $\sigma$ crece, la campana baja para conservar área 1.`, R`<b>Utilidad:</b> modela medidas que resultan de muchos efectos pequeños e independientes (estatura, errores de medición, tiempos de reacción, calificaciones).`],
          f: [R`f(x)=\frac{1}{\sigma\sqrt{2\pi}}\,e^{-\frac{(x-\mu)^{2}}{2\sigma^{2}}}`, R`E(X)=\mu\qquad Var(X)=\sigma^{2}`], dn: [[R`\mu`, 'media (eje de simetría)'], [R`\sigma`, 'desviación estándar (&gt; 0)'], ['e', 'número de Euler ≈ 2.71828'], [R`\pi`, '≈ 3.14159']],
          use: 'Reconoce si los datos son «aproximadamente normales» (histograma en campana, simétrico). Entonces basta conocer $\\mu$ y $\\sigma$ para calcular probabilidades.',
          ex: () => `Con $\\mu=${mu}$ y $\\sigma=${sd}$ (sección 3): $f(\\mu)=\\frac{1}{${sd}\\sqrt{2\\pi}}=${fR(1 / (sd * SQ2PI))}$ y $Var(X)=${sd * sd}$.` },
        { k: 'mu', cat: 'c', t: 'Media μ: el eje de simetría', c: '#e8590c',
          def: R`La <b>media o esperanza</b> $\mu=E(X)$ es el valor alrededor del cual se equilibra la distribución. En la gráfica normal es la abscisa del <b>punto más alto</b> y del <b>eje de simetría</b>.`,
          thm: [R`<b>Simetría respecto de $\mu$:</b> $f(\mu-d)=f(\mu+d)$ para todo $d$; de aquí $P(X\le\mu)=P(X\ge\mu)=0.5$.`, R`<b>Media = mediana = moda = $\mu$.</b>`, R`<b>Valores cercanos a la media son los más probables:</b> $f$ es creciente en $(-\infty,\mu)$ y decreciente en $(\mu,\infty)$.`, R`En una binomial aproximada, $\mu=np$.`],
          f: [R`f(\mu-d)=f(\mu+d)`, R`P(X\le\mu)=P(X\ge\mu)=0.5`, R`\mu=np\ \ (\text{binomial})`], dn: [['d', 'distancia al eje de simetría']],
          use: 'Para ubicar la campana: busca el centro de simetría; ese valor es la media.',
          ex: () => `Con $\\mu=${mu}$: $P(X\\le ${mu})=0.5$ y $f(${mu - 5})=f(${mu + 5})=${fR(nd(mu + 5, mu, sd))}$ ($\\sigma=${sd}$).` },
        { k: 'sigma', cat: 'c', t: 'Desviación estándar σ: los puntos de inflexión', c: '#e8590c',
          def: R`La <b>desviación estándar</b> $\sigma=\sqrt{Var(X)}$ mide qué tan dispersos están los valores respecto de $\mu$. Geométricamente es la <b>distancia del eje de simetría a los puntos de inflexión</b>: donde la curva cambia de cóncava hacia abajo a cóncava hacia arriba.`,
          thm: [R`<b>Teorema:</b> $f$ tiene exactamente dos puntos de inflexión, en $x=\mu-\sigma$ y $x=\mu+\sigma$.`, R`<i>Demostración:</i> $f'(x)=-\dfrac{x-\mu}{\sigma^{2}}f(x)$ y $f''(x)=\dfrac{f(x)}{\sigma^{2}}\left[\dfrac{(x-\mu)^{2}}{\sigma^{2}}-1\right]$. Como $f(x)>0$, $f''(x)=0\iff|x-\mu|=\sigma$; entre ambos puntos $f''<0$ (∩) y fuera $f''>0$ (∪).`, R`<b>σ grande → campana baja y ancha; σ pequeña → alta y angosta</b> (el área siempre es 1).`],
          f: [R`f''(x)=\frac{f(x)}{\sigma^{2}}\left[\frac{(x-\mu)^{2}}{\sigma^{2}}-1\right]`, R`f''(x)=0\iff x=\mu\pm\sigma`], dn: [[R`f''`, 'segunda derivada (concavidad)'], [R`\sigma`, 'distancia del eje a un punto de inflexión']],
          use: 'Si te dan la gráfica sin datos, mide la distancia del eje de simetría al punto donde la curva cambia de concavidad: ese valor es σ.',
          ex: () => `Con $\\mu=${mu}$ y $\\sigma=${sd}$ los puntos de inflexión están en $x=${mu - sd}$ y $x=${mu + sd}$, donde la altura es $f=${fR(nd(mu + sd, mu, sd))}$.` },
        { k: 'propiedades', cat: 'c', t: 'Propiedades de la curva normal', c: '#e8590c',
          def: R`Resumen de las características geométricas y probabilísticas de toda curva normal $N(\mu,\sigma)$.`,
          thm: [R`<b>1. Área total:</b> $\displaystyle\int_{-\infty}^{\infty}f(x)\,dx=1$. (Se demuestra con la integral de Gauss $\int_{-\infty}^{\infty}e^{-t^{2}/2}dt=\sqrt{2\pi}$.)`, R`<b>2. Simetría:</b> del eje hacia cada lado el área es $0.5$.`, R`<b>3. Forma de campana:</b> un solo máximo en $\mu$; la curva baja rápido y es <b>asintótica</b> al eje $x$ (nunca lo toca, pero el área en las colas es diminuta).`, R`<b>4. Intervalos simétricos:</b> entre los intervalos de igual longitud, el de mayor probabilidad es el centrado en $\mu$; dos intervalos equidistantes de $\mu$ (uno a cada lado) tienen la misma probabilidad.`, R`<b>5. Colas:</b> $P(X>\mu+k\sigma)=P(X<\mu-k\sigma)$ y decrece muy rápido con $k$.`],
          f: [R`\int_{-\infty}^{\infty}f(x)\,dx=1`, R`P(X\ge\mu+k\sigma)=P(X\le\mu-k\sigma)`], dn: [['k', 'número de desviaciones estándar']],
          use: 'Usa estas propiedades para estimar probabilidades sin calcular: simetría (mitades), complemento y la regla empírica.',
          ex: () => `Ventana de ancho ${S3.w} centrada en $\\mu=${mu}$: $P=${fR(nc(mu + S3.w / 2, mu, sd) - nc(mu - S3.w / 2, mu, sd))}$; la misma ventana centrada en $${mu + 2 * sd}$ vale $${(nc(mu + 2 * sd + S3.w / 2, mu, sd) - nc(mu + 2 * sd - S3.w / 2, mu, sd)).toFixed(4)}$.` },
        { k: 'empirica', cat: 'c', t: 'Regla empírica (68 – 95 – 99.7)', c: '#e8590c',
          def: R`La <b>regla empírica</b> (o regla 68–95–99.7) da las probabilidades aproximadas de que una variable normal caiga a 1, 2 o 3 desviaciones estándar de su media.`,
          thm: [R`<b>Regla:</b> $P(\mu-\sigma\le X\le\mu+\sigma)\approx 0.68$, $\;P(\mu-2\sigma\le X\le\mu+2\sigma)\approx 0.95$, $\;P(\mu-3\sigma\le X\le\mu+3\sigma)\approx 0.997$.`, R`<b>Valores exactos</b> (con $\Phi$): $2\Phi(1)-1=0.6827$, $2\Phi(2)-1=0.9545$, $2\Phi(3)-1=0.9973$.`, R`<b>Diagrama por zonas</b> (% entre cada σ): $0.15\,|\,2.35\,|\,13.5\,|\,34\,|\,34\,|\,13.5\,|\,2.35\,|\,0.15$.`, R`<b>Consecuencia:</b> casi todos los datos caen en $\mu\pm3\sigma$; un valor fuera de ese rango es muy poco común (≈ 0.3 %).`],
          f: [R`P(\mu-k\sigma\le X\le\mu+k\sigma)=2\Phi(k)-1`, R`k=1,2,3\ \Rightarrow\ 0.6827,\ 0.9545,\ 0.9973`], dn: [['k', 'número de desviaciones estándar'], [R`\Phi`, 'función de distribución normal estándar']],
          use: 'Para intervalos de la forma $\\mu\\pm k\\sigma$ (k = 1, 2, 3) sin tabla. Interpreta: «aproximadamente el 95 % de los … está entre … y …».',
          ex: () => `${C.n}: $N(${C.mu},${C.sd})$. El 95 % central está en $${C.mu}\\pm 2(${C.sd})=[${+(C.mu - 2 * C.sd).toFixed(2)},\\ ${+(C.mu + 2 * C.sd).toFixed(2)}]$ ${C.u}.` },
        /* ---------- CÁLCULO ---------- */
        { k: 'estandar', cat: 'k', t: 'Normal estándar Z y la función Φ(z)', c: '#7048e8',
          def: R`La <b>distribución normal estándar</b> es la normal con $\mu=0$ y $\sigma=1$: $Z\sim N(0,1)$, con densidad $\varphi(z)=\dfrac{1}{\sqrt{2\pi}}e^{-z^{2}/2}$. Su <b>función de distribución</b> $\Phi(z)=P(Z\le z)$ es el área a la izquierda de $z$; no tiene fórmula elemental y se consulta en una <b>tabla</b> o en una calculadora.`,
          thm: [R`<b>Simetría:</b> $\Phi(-z)=1-\Phi(z)$ y $\Phi(0)=0.5$.`, R`<b>Probabilidades:</b> $P(Z\ge a)=1-\Phi(a)$; $\;P(a\le Z\le b)=\Phi(b)-\Phi(a)$; $\;P(-z\le Z\le z)=2\Phi(z)-1$.`, R`<b>Continuidad:</b> $P(Z=z)=0$, así que $\le$ y $&lt;$ dan lo mismo.`, R`<b>Colas:</b> $\Phi(3.5)=0.9998$: casi toda el área está entre $-3.5$ y $3.5$.`],
          f: [R`\Phi(z)=P(Z\le z)=\int_{-\infty}^{z}\frac{1}{\sqrt{2\pi}}\,e^{-t^{2}/2}\,dt`, R`\Phi(-z)=1-\Phi(z)`, R`P(a\le Z\le b)=\Phi(b)-\Phi(a)`], dn: [[R`\varphi`, 'densidad normal estándar'], [R`\Phi`, 'área acumulada a la izquierda'], ['z', 'puntaje estándar']],
          use: 'Dibuja siempre la campana y sombrea el área pedida; luego decide: ¿izquierda (tabla directa), derecha (1 − Φ) o entre dos valores (resta)?',
          ex: () => `$\\Phi(${fz(z5)})=${f4(tabV(z5))}$ (tabla); $P(Z\\ge ${fz(z5)})=${f4(r4(1 - tabV(z5)))}$.` },
        { k: 'tabla', cat: 'k', t: 'Cómo usar la tabla de la normal estándar', c: '#7048e8',
          def: R`La tabla de $\Phi(z)$ organiza las áreas acumuladas $P(Z\le z)$: la <b>fila</b> da el entero y la primera decimal de $z$ y la <b>columna</b> da la segunda decimal. El valor en el cruce es el área.`,
          thm: [R`<b>Procedimiento:</b> (1) escribe $z$ con dos decimales; (2) fila = entero y décima; (3) columna = centésima; (4) el cruce es $\Phi(z)$.`, R`<b>$z$ negativo:</b> si la tabla solo trae $z\ge0$, busca $|z|$ y usa $\Phi(-z)=1-\Phi(z)$.`, R`<b>Lectura inversa:</b> para hallar $z$ dado un área, busca el valor más cercano dentro de la tabla y lee fila + columna.`, R`<b>Valores fuera de la tabla:</b> si $z\ge 3.5$, $\Phi(z)\approx 1$; si $z\le-3.5$, $\Phi(z)\approx 0$.`],
          f: [R`z=1.2\ (\text{fila})+0.05\ (\text{columna})\ \Rightarrow\ \Phi(1.25)=0.8944`, R`\Phi(-1.25)=1-0.8944=0.1056`], dn: [['fila', 'entero y décima de z'], ['columna', 'centésima de z']],
          use: 'Abre el botón «Tabla Z»: se resalta la fila y columna al pasar el cursor, y puedes buscar un z concreto. En el celular: GeoGebra <code>Normal(0,1,z,true)</code>; hoja de cálculo <code>DISTR.NORM.ESTAND.N(z;VERDADERO)</code>.',
          ex: () => { const q = rd(z5); return `$z=${fz(z5)}$ → busca $|z|=${q.za.toFixed(2)}$: fila ${q.row.toFixed(1)}, columna ${q.col.toFixed(2)} → ${f4(q.v)}${z5 < 0 ? `; como $z<0$: $\\Phi(${fz(z5)})=1-${f4(q.v)}=${f4(r4(1 - q.v))}$` : ''}.`; } },
        { k: 'estandarizacion', cat: 'k', t: 'Estandarización (puntaje z)', c: '#7048e8',
          def: R`<b>Estandarizar</b> una variable $X\sim N(\mu,\sigma)$ es transformarla en $Z=\dfrac{X-\mu}{\sigma}$: se resta la media (centra en 0) y se divide entre la desviación estándar (unidad = 1 σ). El valor $z$ indica <b>cuántas desviaciones estándar</b> está $x$ de la media.`,
          thm: [R`<b>Teorema:</b> si $X\sim N(\mu,\sigma)$, entonces $Z=\dfrac{X-\mu}{\sigma}\sim N(0,1)$.`, R`<i>Idea de la prueba:</i> $P(Z\le z)=P(X\le\mu+z\sigma)=\displaystyle\int_{-\infty}^{\mu+z\sigma}\tfrac{1}{\sigma\sqrt{2\pi}}e^{-\frac{(x-\mu)^{2}}{2\sigma^{2}}}dx$; con el cambio $t=\frac{x-\mu}{\sigma}$ queda $\int_{-\infty}^{z}\tfrac{1}{\sqrt{2\pi}}e^{-t^{2}/2}dt=\Phi(z)$.`, R`<b>Signo de z:</b> $z>0$ si $x>\mu$; $z<0$ si $x<\mu$; $z=0$ si $x=\mu$.`, R`<b>Comparabilidad:</b> permite comparar valores de variables con distinta escala.`],
          f: [R`Z=\frac{X-\mu}{\sigma}`, R`X=\mu+Z\,\sigma`, R`P(X\le x)=\Phi\!\left(\frac{x-\mu}{\sigma}\right)`], dn: [['X', 'variable original'], [R`\mu,\sigma`, 'media y desviación estándar de X'], ['Z', 'variable estandarizada']],
          use: 'Procedimiento: (1) identifica μ y σ; (2) calcula z de cada extremo; (3) usa la tabla; (4) interpreta en el contexto.',
          ex: () => `$X\\sim N(${S6.mu},${S6.sd})$, $x=${S6.x}$: $z=\\frac{${S6.x}-${S6.mu}}{${S6.sd}}=${+z6.toFixed(2)}$ → $P(X\\le ${S6.x})=\\Phi(${+z6.toFixed(2)})=${f4(tabV(z6))}$.` },
        { k: 'contraste', cat: 'k', t: 'Misma área en X y en Z', c: '#7048e8',
          def: R`Al estandarizar, el área bajo la curva de $X$ entre $a$ y $b$ es <b>igual</b> al área bajo la curva normal estándar entre $z_a=\frac{a-\mu}{\sigma}$ y $z_b=\frac{b-\mu}{\sigma}$.`,
          thm: [R`<b>Invariancia del área:</b> $P(a\le X\le b)=P\!\left(\dfrac{a-\mu}{\sigma}\le Z\le\dfrac{b-\mu}{\sigma}\right)=\Phi(z_b)-\Phi(z_a)$.`, R`<i>Prueba:</i> la desigualdad $a\le X\le b$ equivale (restando $\mu$ y dividiendo entre $\sigma>0$) a $z_a\le Z\le z_b$: son el <b>mismo evento</b> escrito en otra escala.`, R`<b>Geométricamente:</b> la transformación $x\mapsto z$ es un cambio de regla del eje horizontal (traslación + escala); la forma y el área se conservan.`],
          f: [R`P(a\le X\le b)=\Phi\!\left(\frac{b-\mu}{\sigma}\right)-\Phi\!\left(\frac{a-\mu}{\sigma}\right)`], dn: [[R`z_a,z_b`, 'extremos estandarizados']],
          use: 'Te permite calcular con una sola tabla cualquier normal. Antes de aplicar la fórmula, comprueba en casos particulares que las áreas coinciden.',
          ex: () => { const a = Math.min(S7.a, S7.b), b = Math.max(S7.a, S7.b), za = (a - S7.mu) / S7.sd, zb = (b - S7.mu) / S7.sd; return `$N(${S7.mu},${S7.sd})$, $${a}\\le X\\le ${b}$ ↔ $${+za.toFixed(2)}\\le Z\\le ${+zb.toFixed(2)}$: ambas áreas valen $${f4(Phi(zb) - Phi(za))}$.`; } },
        { k: 'inversa', cat: 'k', t: 'Percentiles: hallar x dado el área', c: '#7048e8',
          def: R`El <b>percentil</b> $p$ de $X$ es el valor $x_p$ que deja a su izquierda un área $p$: $P(X\le x_p)=p$. Se halla buscando $z_p$ (inverso de $\Phi$) y des-estandarizando.`,
          thm: [R`<b>Teorema:</b> $x_p=\mu+z_p\,\sigma$, con $z_p=\Phi^{-1}(p)$.`, R`<b>Valores útiles:</b> $z_{0.90}=1.2816$, $z_{0.95}=1.6449$, $z_{0.975}=1.96$, $z_{0.99}=2.3263$, $z_{0.995}=2.5758$.`, R`<b>Simetría:</b> $z_{1-p}=-z_{p}$.`],
          f: [R`x_p=\mu+z_p\,\sigma`, R`z_p=\Phi^{-1}(p)`], dn: [[R`z_p`, 'puntaje z del percentil p'], [R`\Phi^{-1}`, 'lectura inversa de la tabla']],
          use: 'Para «el 10 % superior» busca el área 0.90 acumulada; para «el 5 % inferior» el área 0.05. Luego aplica $x=\\mu+z\\sigma$.',
          ex: () => `Calificaciones $N(70,10)$, 10 % superior: $z_{0.90}\\approx 1.28$ → $x=70+1.28(10)=82.8$.` },
        /* ---------- APLICACIONES ---------- */
        { k: 'aproximacion', cat: 'a', t: 'Aproximación normal de la binomial y corrección por continuidad', c: '#2f9e44',
          def: R`Cuando se cumplen $np\ge5$ y $nq\ge5$, las probabilidades de $X\sim Bin(n,p)$ se aproximan con una variable continua $Y\sim N(np,\sqrt{npq})$. Como $X$ es discreta, cada valor $x$ se representa por el intervalo $[x-0.5,\;x+0.5]$: es la <b>corrección por continuidad</b>.`,
          thm: [R`<b>Con corrección:</b> $P(a\le X\le b)\approx\Phi\!\left(\dfrac{b+0.5-np}{\sqrt{npq}}\right)-\Phi\!\left(\dfrac{a-0.5-np}{\sqrt{npq}}\right)$.`, R`<b>Casos:</b> $P(X\le b)\approx\Phi\!\left(\frac{b+0.5-\mu}{\sigma}\right)$; $\;P(X\ge a)\approx1-\Phi\!\left(\frac{a-0.5-\mu}{\sigma}\right)$; $\;P(X=x)\approx\Phi\!\left(\frac{x+0.5-\mu}{\sigma}\right)-\Phi\!\left(\frac{x-0.5-\mu}{\sigma}\right)$.`, R`<b>Justificación:</b> la barra del histograma en $x$ tiene base de $x-0.5$ a $x+0.5$ y área $P(X=x)$.`],
          f: [R`P(a\le X\le b)\approx\Phi\!\left(\frac{b+0.5-np}{\sqrt{npq}}\right)-\Phi\!\left(\frac{a-0.5-np}{\sqrt{npq}}\right)`], dn: [[R`np`, 'media'], [R`\sqrt{npq}`, 'desviación estándar'], ['±0.5', 'corrección por continuidad']],
          use: 'Verifica las condiciones, calcula μ y σ, aplica ±0.5, estandariza y usa la tabla. Con $n$ pequeño usa la binomial exacta.',
          ex: () => { const n = S8.n, p = S8.p / 100, mu = n * p, sd = Math.sqrt(n * p * (1 - p)), a = Math.min(S8.a, S8.b), b = Math.max(S8.a, S8.b); return `$Bin(${n},${p.toFixed(2)})$, $P(${a}\\le X\\le ${b})\\approx\\Phi(${+((b + .5 - mu) / sd).toFixed(2)})-\\Phi(${+((a - .5 - mu) / sd).toFixed(2)})=${f4(Phi((b + .5 - mu) / sd) - Phi((a - .5 - mu) / sd))}$.`; } },
        { k: 'lineales', cat: 'a', t: 'Transformaciones, sumas y media muestral', c: '#2f9e44',
          def: R`Las normales son estables ante transformaciones lineales y sumas independientes: el resultado vuelve a ser normal.`,
          thm: [R`<b>Lineal:</b> si $X\sim N(\mu,\sigma)$, entonces $aX+b\sim N(a\mu+b,\ |a|\sigma)$.`, R`<b>Suma de independientes:</b> $X_1\sim N(\mu_1,\sigma_1)$ y $X_2\sim N(\mu_2,\sigma_2)$ independientes ⇒ $X_1+X_2\sim N\!\left(\mu_1+\mu_2,\ \sqrt{\sigma_1^{2}+\sigma_2^{2}}\right)$.`, R`<b>Media muestral:</b> si $X_i\sim N(\mu,\sigma)$ independientes, $\bar X\sim N\!\left(\mu,\ \dfrac{\sigma}{\sqrt n}\right)$. (Con otras distribuciones y $n$ grande, aproximadamente: Teorema Central del Límite.)`],
          f: [R`aX+b\sim N(a\mu+b,\ |a|\sigma)`, R`\bar X\sim N\!\left(\mu,\ \frac{\sigma}{\sqrt{n}}\right)`], dn: [['n', 'tamaño de la muestra'], [R`\bar X`, 'media muestral']],
          use: 'Cambiar de unidades (cm → m, °C → °F) es una transformación lineal; la media de muestras tiene menos dispersión que los datos individuales.',
          ex: () => `Estaturas $N(170,7)$ cm: la media de $n=49$ personas es $\\bar X\\sim N(170,\\ 7/\\sqrt{49})=N(170,\\ 1)$.` },
        { k: 'aplicaciones', cat: 'a', t: 'Cómo resolver un problema de aplicación', c: '#2f9e44',
          def: R`Método en 5 pasos para problemas contextualizados con la distribución normal.`,
          thm: [R`<b>1. Identifica</b> la variable $X$, su media $\mu$ y su desviación estándar $\sigma$; escribe $X\sim N(\mu,\sigma)$.`, R`<b>2. Traduce</b> la pregunta a símbolos: $P(X\le x)$, $P(X\ge x)$, $P(a\le X\le b)$ o un percentil.`, R`<b>3. Dibuja</b> la campana y sombrea el área pedida.`, R`<b>4. Estandariza</b> y usa la tabla (izquierda directa, derecha con $1-\Phi$, entre dos valores con resta).`, R`<b>5. Interpreta</b> en el contexto: «el __ % de los __ tiene …».`],
          f: [R`z=\frac{x-\mu}{\sigma}`, R`x=\mu+z\,\sigma`], dn: [['x', 'valor de la variable'], ['z', 'valor estandarizado']],
          use: 'Si el contexto pide un porcentaje o probabilidad, es calcular un área; si pide un valor (cota, garantía, nota mínima), es un percentil.',
          ex: () => `«Estatura $N(170,7)$: ¿qué porcentaje mide a lo más 180 cm?» → $z=1.43$ → $\\Phi(1.43)=0.9236$ → el 92.36 % mide 180 cm o menos.` }
      ];
    }
    const manEl = () => $('#man-body');
    function manR() {
      const m = $('#manualModal'); if (!m) return; const D = manDefs(), qq = MN.q.trim().toLowerCase(), items = D.filter(c => !qq || c.t.toLowerCase().includes(qq));
      const sect = (lab, cat) => { const it = items.filter(c => c.cat === cat); return it.length ? `<div class="small fw-bold text-muted mt-2">${lab}</div>` + it.map(c => `<button style="--c:${c.c}" class="${MN.k === c.k ? 'on' : ''}" data-mk="${c.k}">${c.t}</button>`).join('') : ''; };
      $('#man-nav').innerHTML = `<button style="--c:#0f172a" class="${MN.k === 'todo' ? 'on' : ''}" data-mk="todo"><i class="bi bi-grid-fill me-1"></i>Formulario completo</button>` + sect('BINOMIAL → NORMAL', 'b') + sect('CARACTERÍSTICAS', 'c') + sect('CÁLCULO DE PROBABILIDADES', 'k') + sect('APLICACIONES', 'a');
      const b = manEl();
      if (MN.k === 'todo') { b.innerHTML = `<div class="man-h" style="--c:#0f172a">Formulario completo</div><div class="small text-muted mb-2">Toca un tema para abrir su ficha con definición, teorema y ejemplo.</div><div class="row g-2">${D.map(c => `<div class="col-md-6"><div class="fm" style="--c:${c.c};cursor:pointer" data-mk="${c.k}"><div class="ft">${c.t}</div><div class="ff">${c.f.slice(0, 2).map(fd).join('')}</div></div></div>`).join('')}</div>`; math(b); return; }
      const c = D.find(x => x.k === MN.k) || D[0];
      b.innerHTML = `<div style="--c:${c.c}"><div class="man-h">${c.t}</div>
        <div class="man-sec"><div class="man-lb"><i class="bi bi-bookmark-fill me-1"></i>Definición</div>${c.def}</div>
        <div class="man-sec"><div class="man-lb"><i class="bi bi-patch-check-fill me-1"></i>Teorema / regla / propiedad</div>${c.thm.map(t => `<div class="man-thm">${t}</div>`).join('')}</div>
        <div class="man-sec"><div class="man-lb"><i class="bi bi-calculator-fill me-1"></i>Fórmula</div>${c.f.map(fd).join('')}${leg(c.dn)}</div>
        <div class="man-sec"><div class="man-lb"><i class="bi bi-compass-fill me-1"></i>Cómo se usa</div>${c.use}</div>
        <div class="man-sec man-ex"><div class="man-lb"><i class="bi bi-lightbulb-fill me-1"></i>Ejemplo con los datos actuales</div>${c.ex()}</div></div>`; math(b);
    }
    function openManual(k) { if (k) MN.k = k; manR(); const el = $('#manualModal'); if (window.bootstrap) bootstrap.Modal.getOrCreateInstance(el).show(); }
    RENDERS.push(() => { const m = $('#manualModal'); if (m && m.classList.contains('show')) manR(); });

    /* ===================== 10. Formulario ===================== */
    const FM = { cat: 'all' };
    function fmR() {
      const D = manDefs(), cats = [['all', 'Todos', '#0f172a'], ['b', 'Binomial → normal', '#1c7ed6'], ['c', 'Características', '#e8590c'], ['k', 'Cálculo', '#7048e8'], ['a', 'Aplicaciones', '#2f9e44']];
      $('#fm-cat').innerHTML = cats.map(c => `<button class="fchip" style="--c:${c[2]};${FM.cat === c[0] ? `background:${c[2]};color:#fff` : ''}" data-a="fmc" data-v="${c[0]}">${c[1]}</button>`).join('');
      $('#fm-grid').innerHTML = D.filter(c => FM.cat === 'all' || c.cat === FM.cat).map(c => `<div class="col-md-6 col-lg-4"><div class="fm" style="--c:${c.c}"><div class="ft">${c.t}</div><div class="ff">${c.f.slice(0, 2).map(fd).join('')}</div><div class="fe">${c.use}</div><div class="fx"><b>Ejemplo:</b> ${c.ex()}</div><button class="btn btn-sm btn-outline-secondary rounded-pill mt-2" data-man="${c.k}"><i class="bi bi-book-half me-1"></i>Ficha completa</button></div></div>`).join('');
      math($('#fm-grid'));
    }
    ACT.fmc = el => { FM.cat = el.dataset.v; fmR(); };
    RENDERS.push(fmR);

    /* ===================== Navegación y arranque ===================== */
    const GROUPS = [['b', 'Binomial → normal', '#1c7ed6', 'bi-bar-chart-steps'], ['c', 'Características', '#e8590c', 'bi-bullseye'], ['k', 'Cálculo', '#7048e8', 'bi-calculator-fill'], ['a', 'Aplicaciones', '#2f9e44', 'bi-trophy-fill'], ['f', 'Formulario', '#c2255c', 'bi-journal-richtext'], ['all', 'Todo', '#0f172a', 'bi-grid-fill']];
    const EST_G0 = window.estTema ? estTema(GROUPS) : null;   /* SITIO: grupo «Este tema» de la temática */
    let curGrp = 'b';
    function setGroup(g, scroll) { curGrp = g; store.set('nor-grp', g);
      $$('section.sec').forEach(s => { s.hidden = !(g === 'all' || s.dataset.g === g); }); $$('#sec-nav a').forEach(a => { a.hidden = !(g === 'all' || a.dataset.g === g); });
      $$('#grp-bar button').forEach(b => b.classList.toggle('active', b.dataset.g === g)); const act = GROUPS.find(x => x[0] === g); $('#grp-bar').style.setProperty('--g', act ? act[2] : '#0f172a');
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
      let g = EST_G0 || store.get('nor-grp'); if (!GROUPS.some(x => x[0] === g)) g = 'b'; const h = location.hash && $(location.hash); if (h && h.matches && h.matches('section.sec')) g = h.dataset.g;
      setGroup(g, false); if (h && h.matches && h.matches('section.sec')) setTimeout(() => h.scrollIntoView(), 50);
      window.addEventListener('scroll', spy, { passive: true }); $('#to-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
      $$('[data-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); setGroup(a.dataset.go, false); setTimeout(() => $(a.getAttribute('href')).scrollIntoView({ behavior: 'smooth', block: 'start' }), 40); })); }
    function eventsInit() {
      document.addEventListener('click', e => {
        const m = e.target.closest('[data-man]'); if (m) { e.preventDefault(); openManual(m.dataset.man || MN.k); return; }
        const k = e.target.closest('#manualModal [data-mk]'); if (k) { MN.k = k.dataset.mk; manR(); const mb = $('#manualModal .modal-body'); if (mb) mb.scrollTo({ top: 0, behavior: 'smooth' }); return; }
        const b = e.target.closest('[data-a]'); if (b && ACT[b.dataset.a]) ACT[b.dataset.a](b, e); });
      document.addEventListener('input', e => { const t = e.target.closest('[data-in]'); if (t && INP[t.dataset.in]) INP[t.dataset.in](t); });
      document.addEventListener('keydown', e => { if (e.key === 'Enter') { const t = e.target.closest('[data-enter]'); if (t && ACT[t.dataset.enter]) ACT[t.dataset.enter](t); } });
      $('#man-q').addEventListener('input', e => { MN.q = e.target.value; manR(); });
      const a = $('#anim-sw'); const applyAn = () => { document.body.classList.toggle('no-anim', !a.checked); store.set('nor-anim', a.checked ? '1' : '0'); };
      a.checked = store.get('nor-anim') !== '0'; applyAn(); a.addEventListener('change', applyAn); }

    (function boot() {
      prNew(); tbEvents();
      eventsInit(); navInit(); renderAll(); math(document.body);
    })();

    /* Datos temporales del navegador: los valores de ejemplo se usan hasta que el usuario cambie algo */
    AulaDatos.controls();
