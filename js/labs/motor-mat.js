/* MOTOR COMPARTIDO DE LABORATORIOS (Matemáticas y Estadística) · window.MX
   Basado en la plantilla «Cuadernillos interactivos de Matemáticas I a IV» (Prof. Nequiz) y adaptado a las reglas del README:
   - Ejemplos (EJ): datos del alumnado guardados en localStorage con Util.ejemplo (clave nequiz:ej:{codigo}).
   - Ejercicios (PR): no se guardan; botón de ícono que muestra/oculta la resolución; «Reiniciar» y «Otro».
   - Pasos con la propiedad o regla aplicada a la izquierda (.paso__regla) y controles Anterior / Siguiente / Reproducir.
   - Fracciones apiladas (\dfrac), sustituciones entre paréntesis y color por papel: x #1565C0, y #2E7D32, parámetros #EF6C00,
     solución #880E4F, restricciones #C62828.
   Uso: MX.ejemplo({...}), MX.banco('#id', [generadores]), MX.cart(svg, {...}), MX.Q (fracciones exactas). */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var COL = { x: '#1565C0', y: '#2E7D32', par: '#EF6C00', sol: '#880E4F', res: '#C62828', azul: '#002663', oro: '#C9A227' };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* ---------- aleatorios ---------- */
  var R = {
    int: function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); },
    pick: function (arr) { return arr[Math.floor(Math.random() * arr.length)]; },
    shuffle: function (arr) { var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; },
    nz: function (a, b) { var v; do { v = R.int(a, b); } while (v === 0); return v; }
  };

  /* ---------- aritmética exacta: fracción = [n, d] con d > 0, irreducible ---------- */
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function lcm(a, b) { return Math.abs(a * b) / (gcd(a, b) || 1); }
  function F(n, d) { if (d === undefined) d = 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d) || 1; return [n / g, d / g]; }
  var Q = {
    F: F,
    add: function (a, b) { return F(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); },
    sub: function (a, b) { return F(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); },
    mul: function (a, b) { return F(a[0] * b[0], a[1] * b[1]); },
    div: function (a, b) { return F(a[0] * b[1], a[1] * b[0]); },
    pow: function (a, n) { return n >= 0 ? F(Math.pow(a[0], n), Math.pow(a[1], n)) : F(Math.pow(a[1], -n), Math.pow(a[0], -n)); },
    neg: function (a) { return [-a[0], a[1]]; },
    val: function (a) { return a[0] / a[1]; },
    eq: function (a, b) { return a[0] * b[1] === b[0] * a[1]; },
    cmp: function (a, b) { var x = a[0] * b[1], y = b[0] * a[1]; return x < y ? -1 : x > y ? 1 : 0; },
    esEntero: function (a) { return a[1] === 1; },
    /* TeX: \dfrac apilada; con signo al frente */
    tex: function (a, estilo) { a = F(a[0], a[1]); if (a[1] === 1) return String(a[0]); return (a[0] < 0 ? '-' : '') + '\\' + (estilo || 'dfrac') + '{' + Math.abs(a[0]) + '}{' + a[1] + '}'; },
    /* entre paréntesis si es negativo (para sustituciones) */
    texp: function (a, estilo) { var t = Q.tex(a, estilo); return a[0] < 0 ? '\\left(' + t + '\\right)' : t; },
    str: function (a) { a = F(a[0], a[1]); return a[1] === 1 ? String(a[0]) : a[0] + '/' + a[1]; },
    /* Lee «3/4», «-2.75», «5», «1 1/2», «75%» → [n, d] exacto o null */
    parse: function (s) {
      s = String(s == null ? '' : s).trim().replace(/\s+/g, ' ').replace(/,/g, '.').replace(/−/g, '-');
      if (!s) return null;
      var pct = /%$/.test(s); if (pct) s = s.slice(0, -1).trim();
      var m, r = null;
      if ((m = /^([+-]?)(\d+) (\d+)\/(\d+)$/.exec(s))) { var d0 = +m[4]; if (!d0) return null; r = F((+m[2] * d0 + +m[3]) * (m[1] === '-' ? -1 : 1), d0); }
      else if ((m = /^([+-]?\d+)\/([+-]?\d+)$/.exec(s))) { if (+m[2] === 0) return null; r = F(+m[1], +m[2]); }
      else if ((m = /^([+-]?)(\d*)\.?(\d*)$/.exec(s)) && (m[2] + m[3]).length) { var k = Math.pow(10, m[3].length); r = F((+(m[2] || 0) * k + +(m[3] || 0)) * (m[1] === '-' ? -1 : 1), k); }
      else return null;
      return pct ? F(r[0], r[1] * 100) : r;
    }
  };

  /* Lee números como los escribe el alumnado: 3/4, -2.5, 2√3, sqrt(5), 2^3, π (de la plantilla). null si no se entiende. */
  function parseNum(str) {
    var s = String(str).trim().toLowerCase().replace(/\s+/g, '').replace(/,/g, '.').replace(/−/g, '-').replace(/×|·/g, '*').replace(/÷/g, '/').replace(/sqrt|raiz|raíz/g, '√').replace(/pi/g, 'π');
    if (!s) return null; var i = 0;
    function prim() { var c = s[i]; if (c === '(') { i++; var v = expr(); if (s[i] !== ')') throw 0; i++; return v; } if (c === '√') { i++; var w = s[i] === '(' ? prim() : num(); return Math.sqrt(w); } if (c === 'π') { i++; return Math.PI; } return num(); }
    function num() { var m = /^\d*\.?\d+/.exec(s.slice(i)); if (!m) throw 0; i += m[0].length; return parseFloat(m[0]); }
    function pw() { var b = prim(); if (s[i] === '^') { i++; b = Math.pow(b, un()); } return b; }
    function imp() { var v = pw(); while (i < s.length && /[\d(√π]/.test(s[i])) v *= pw(); return v; }
    function un() { if (s[i] === '-') { i++; return -un(); } if (s[i] === '+') { i++; return un(); } return imp(); }
    function term() { var v = un(); while (s[i] === '*' || s[i] === '/') { var o = s[i++], w = un(); v = o === '*' ? v * w : v / w; } return v; }
    function expr() { var v = term(); while (s[i] === '+' || s[i] === '-') { var o = s[i++], w = term(); v = o === '+' ? v + w : v - w; } return v; }
    try { var v = expr(); var pct = s[i] === '%'; if (pct) i++; return i === s.length && isFinite(v) ? (pct ? v / 100 : v) : null; } catch (e) { return null; }
  }

  /* desarrollo decimal exacto: parte entera, anteperiodo y periodo */
  function decimalParts(n, d) {
    var neg = n * d < 0; n = Math.abs(n); d = Math.abs(d); var ip = Math.floor(n / d), r = n % d, seen = {}, digs = '';
    while (r && seen[r] === undefined && digs.length < 60) { seen[r] = digs.length; r *= 10; digs += Math.floor(r / d); r %= d; }
    if (!r) return { neg: neg, ip: ip, pre: digs, per: '' };
    var k = seen[r]; return { neg: neg, ip: ip, pre: digs.slice(0, k), per: digs.slice(k) };
  }
  var decTex = function (D) { return (D.neg ? '-' : '') + D.ip + (D.pre || D.per ? '.' + D.pre + (D.per ? '\\overline{' + D.per + '}' : '') : ''); };
  function primeFactors(n) { var f = []; n = Math.abs(n); for (var p = 2; p * p <= n; p++) while (n % p === 0) { f.push(p); n /= p; } if (n > 1) f.push(n); return f; }
  function pfTex(n) { var f = primeFactors(n), c = {}, o = []; f.forEach(function (p) { if (!c[p]) o.push(p); c[p] = (c[p] || 0) + 1; }); return o.map(function (p) { return c[p] > 1 ? p + '^{' + c[p] + '}' : p; }).join('\\cdot ') || '1'; }

  /* número con formato (sin ceros sobrantes) y TeX del valor (fracción si es «bonita») */
  function fmt(x, d) { d = d === undefined ? 4 : d; var f = Math.pow(10, d), v = Math.round((x + Number.EPSILON * Math.sign(x)) * f) / f; if (Object.is(v, -0)) v = 0; return String(v); }
  function toFrac(x, maxD) { maxD = maxD || 1000; for (var d = 1; d <= maxD; d++) { var n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-9) return F(n, d); } return null; }
  function vtex(x) { var f = toFrac(x, 200); return f ? Q.tex(f) : fmt(x, 4); }
  var par = function (x) { return x < 0 ? '(' + x + ')' : String(x); };
  /* término con signo: k·v; first = primer término */
  function term(k, v, first) {
    v = v || ''; if (k === 0) return '';
    var a = Math.abs(k), body = v ? ((a === 1 ? '' : (Number.isInteger(a) ? a : vtex(a))) + v) : (Number.isInteger(a) ? String(a) : vtex(a));
    if (first) return (k < 0 ? '-' : '') + body;
    return (k < 0 ? ' - ' : ' + ') + body;
  }
  function terms(list) { var out = ''; list.forEach(function (t) { if (t[0] === 0) return; out += term(t[0], t[1], out === ''); }); return out || '0'; }
  var cx = function (k, v) { return terms([[k, v]]); };
  var C = function (col, t) { return '\\color{' + (COL[col] || col) + '}{' + t + '}'; };

  /* ---------- HTML auxiliares ---------- */
  var M = function (t) { return '<span data-tex="' + esc(t) + '"></span>'; };
  var MD = function (t) { return '<div data-tex="' + esc(t) + '" data-display></div>'; };
  var paso = function (regla, html) { return '<li class="paso"><span class="paso__regla">' + regla + '</span><div>' + html + '</div></li>'; };
  function aviso(msg, txt) { if (!msg) return; msg.className = 'lab-msg tarjeta tarjeta--alerta'; msg.innerHTML = txt; }
  function okMsg(msg, txt) { if (!msg) return; msg.className = 'lab-msg tarjeta tarjeta--ej'; msg.innerHTML = txt; Util.tex(msg); }
  function sinAviso(msg) { if (!msg) return; msg.className = 'lab-msg'; msg.textContent = ''; }
  function htable(head, rows, cls) { return '<div class="tabla-wrap"><table class="' + (cls || 'tabla-eq tabla-mx') + '"><thead><tr>' + head.map(function (h) { return '<th scope="col">' + h + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return c && typeof c === 'object' ? '<td class="' + (c.c || '') + '">' + c.v + '</td>' : '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; }

  /* ---------- Regla 9.1 (README): insignias de coeficientes a, b, c ----------
     tipo 'a' | 'b' | 'c' da el color (a azul, b verde, c ocre); nombre es la letra que se lee (a, A, a₁, …).
     valor: número o fracción [n, d]; si no es entero se muestra apilada (regla 10.1). */
  var ABC = { a: '#1565C0', b: '#2E7D32', c: '#B45309' };
  function abcTexto(v) { return Array.isArray(v) ? Q.tex(v) : vtex(v); }
  function abcLeer(v) { return Array.isArray(v) ? Q.str(v) : fmt(v, 4); }
  function insignia(tipo, valor, nombre) {
    var ent = Array.isArray(valor) ? Q.F(valor[0], valor[1])[1] === 1 : Number.isInteger(valor) || !toFrac(valor, 1000), vis = ent ? esc(abcLeer(valor)) : M(abcTexto(valor));
    return '<span class="badge mx-abc-badge mx-abc-badge--' + tipo + '" aria-label="Coeficiente ' + esc(nombre || tipo) + ': ' + esc(abcLeer(valor)) + '">' + vis + '</span>';
  }
  /* ecuación con cada insignia junto a su término: partes = [[tipo, valor, términoTeX, nombre], …];
     op = {pre, rhs (TeX del segundo miembro, '= 0' por omisión), der: [tipo, valor, nombre] (segundo miembro con insignia), aria} */
  function abcEq(partes, op) {
    op = op || {};
    return '<span class="mx-abc-equation" role="group" aria-label="' + esc(op.aria || 'Ecuación con sus coeficientes') + '">' + (op.pre ? M(op.pre) : '') +
      partes.map(function (p) { return '<span class="mx-abc-term">' + M('(') + insignia(p[0], p[1], p[3]) + M(')' + (p[2] ? '\\cdot ' + p[2] : '')) + '</span>'; }).join(M('+')) +
      (op.der ? M('=') + '<span class="mx-abc-term">' + insignia(op.der[0], op.der[1], op.der[2]) + '</span>' : M(op.rhs == null ? '= 0' : op.rhs)) + '</span>';
  }
  /* valor sustituido en una fórmula KaTeX con el color de su coeficiente; entre paréntesis si es negativo o si par = true */
  function cabc(tipo, valor, par) { var t = abcTexto(valor), neg = Array.isArray(valor) ? valor[0] < 0 : valor < 0; return (par || neg ? '\\left(' : '') + C(ABC[tipo], t) + (par || neg ? '\\right)' : ''); }
  /* atajos: recta Ax + By + C = 0, cuadrática ax² + bx + c = 0 y discriminante con los valores en el color de su coeficiente */
  function rectaABC(A, B, Cn, aria) { return abcEq([['a', A, 'x', 'A'], ['b', B, 'y', 'B'], ['c', Cn, '', 'C']], { aria: aria || 'Coeficientes A, B y C de la recta' }); }
  function cuadABC(a, b, c, v, aria) { v = v || 'x'; return abcEq([['a', a, v + '^2', 'a'], ['b', b, v, 'b'], ['c', c, '', 'c']], { aria: aria || 'Coeficientes a, b y c de la ecuación cuadrática' }); }
  function funABC(a, b, c, pre) { return abcEq([['a', a, 'x^2', 'a'], ['b', b, 'x', 'b'], ['c', c, '', 'c']], { pre: pre || 'f(x) =', rhs: '', aria: 'Función cuadrática con sus coeficientes a, b y c' }); }
  function linABC(a, b, pre, v) { v = v || 'x'; return abcEq([['a', a, v, 'a'], ['b', b, '', 'b']], { pre: pre || 'y =', rhs: '', aria: 'Función lineal con sus coeficientes a y b' }); }
  /* ax + by = c (sufijo para sistemas: '₁' → a₁, b₁, c₁) */
  function ecABC(a, b, c, suf) { suf = suf || ''; return abcEq([['a', a, 'x', 'a' + suf], ['b', b, 'y', 'b' + suf]], { der: ['c', c, 'c' + suf], aria: 'Ecuación con sus coeficientes a' + suf + ', b' + suf + ' y c' + suf }); }
  /* sistema 2×2 {a1, b1, c1, a2, b2, c2} (números o fracciones [n, d]) con insignias en cada ecuación */
  function sisABC(s) { return '<div class="d-flex flex-column gap-1">' + ecABC(s.a1, s.b1, s.c1, '₁') + ecABC(s.a2, s.b2, s.c2, '₂') + '</div>'; }
  function discABC(a, b, c, D, sim) { return (sim || '\\Delta') + ' = b^2 - 4ac = ' + cabc('b', b, true) + '^2 - 4' + cabc('a', a, true) + cabc('c', c, true) + ' = ' + fmt(D, 4); }
  /* misma codificación en los controles: mapa {nombreDelControl: 'a'|'b'|'c'} para deslizadores (.s-k) y campos [name=k] */
  function abcCtl(raiz, mapa) {
    raiz = typeof raiz === 'string' ? $(raiz) : raiz; if (!raiz) return;
    Object.keys(mapa).forEach(function (k) {
      var s = $('.s-' + k, raiz), lb = s && s.closest('.mx-sl'); if (lb) lb.classList.add('mx-sl--' + mapa[k]);
      $$('[name="' + k + '"]', raiz).forEach(function (i) { var l = i.closest('label'); if (l) l.classList.add('mx-campo--' + mapa[k]); });
    });
  }

  /* ---------- SVG ---------- */
  function el(tag, attrs, parent) { var e = document.createElementNS(NS, tag); for (var k in attrs) { if (k === 'text') e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); } if (parent) parent.appendChild(e); return e; }
  function clear(svg) { while (svg.firstChild) svg.removeChild(svg.firstChild); }
  function niceStep(span) { var raw = span / 10, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }
  function animatePath(p, ms) { if (Util.reduceMotion) return; try { var L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; p.getBoundingClientRect(); p.style.transition = 'stroke-dashoffset ' + (ms || 900) + 'ms ease'; p.style.strokeDashoffset = 0; } catch (e) { /* sin animación */ } }

  /* Plano cartesiano (de la plantilla). o: {W, H, x0, x1, y0, y1, step, ystep, lstep, lystep, xn, yn, eq, grid, labels} */
  function cart(svg, o) {
    var W = o.W || 520, H = o.H || 360, pad = o.pad == null ? 26 : o.pad;
    if (o.eq) { var kx = (W - 2 * pad) / (o.x1 - o.x0), ky = (H - 2 * pad) / (o.y1 - o.y0), c, h;
      if (kx > ky) { c = (o.x0 + o.x1) / 2; h = (W - 2 * pad) / ky / 2; o = Object.assign({}, o, { x0: c - h, x1: c + h }); }
      else if (ky > kx) { c = (o.y0 + o.y1) / 2; h = (H - 2 * pad) / kx / 2; o = Object.assign({}, o, { y0: c - h, y1: c + h }); } }
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); if (!o.keep) clear(svg);
    var sx = function (x) { return pad + (x - o.x0) / (o.x1 - o.x0) * (W - 2 * pad); }, sy = function (y) { return H - pad - (y - o.y0) / (o.y1 - o.y0) * (H - 2 * pad); };
    var ix = function (X) { return o.x0 + (X - pad) / (W - 2 * pad) * (o.x1 - o.x0); }, iy = function (Y) { return o.y0 + (H - pad - Y) / (H - 2 * pad) * (o.y1 - o.y0); };
    var gGrid = el('g', {}, svg), gAx = el('g', {}, svg), g = el('g', {}, svg), gTop = el('g', {}, svg);
    var sxp = o.step || niceStep(o.x1 - o.x0), syp = o.ystep || niceStep(o.y1 - o.y0), x, y;
    if (o.grid !== false) {
      for (x = Math.ceil(o.x0 / sxp) * sxp; x <= o.x1 + 1e-9; x += sxp) el('line', { x1: sx(x), x2: sx(x), y1: sy(o.y0), y2: sy(o.y1), class: 'mx-grid' }, gGrid);
      for (y = Math.ceil(o.y0 / syp) * syp; y <= o.y1 + 1e-9; y += syp) el('line', { x1: sx(o.x0), x2: sx(o.x1), y1: sy(y), y2: sy(y), class: 'mx-grid' }, gGrid);
    }
    var ax = Math.min(Math.max(0, o.x0), o.x1), ay = Math.min(Math.max(0, o.y0), o.y1);
    if (o.axes !== false) {
      el('line', { x1: sx(o.x0), x2: sx(o.x1), y1: sy(ay), y2: sy(ay), class: 'mx-ax' }, gAx);
      if (o.yaxis !== false) el('line', { x1: sx(ax), x2: sx(ax), y1: sy(o.y0), y2: sy(o.y1), class: 'mx-ax' }, gAx);
      el('path', { d: 'M' + sx(o.x1) + ',' + sy(ay) + 'l-8,-4v8z', class: 'mx-axarr' }, gAx);
      if (o.yaxis !== false) el('path', { d: 'M' + sx(ax) + ',' + sy(o.y1) + 'l-4,8h8z', class: 'mx-axarr' }, gAx);
      el('text', { x: sx(o.x1) - 4, y: sy(ay) - 8, 'text-anchor': 'end', class: 'mx-tick mx-fw', fill: COL.x, text: o.xn || 'x' }, gAx);
      if (o.yaxis !== false) el('text', { x: sx(ax) + 8, y: sy(o.y1) + 12, class: 'mx-tick mx-fw', fill: COL.y, text: o.yn || 'y' }, gAx);
      if (o.labels !== false) {
        var lx = o.lstep || sxp, ly = o.lystep || syp;
        for (x = Math.ceil(o.x0 / lx) * lx; x <= o.x1 - lx / 2; x += lx) if (Math.abs(x) > 1e-9) el('text', { x: sx(x), y: sy(ay) + 15, 'text-anchor': 'middle', class: 'mx-tick', text: o.xf ? o.xf(x) : fmt(x, 3) }, gAx);
        if (o.yaxis !== false) for (y = Math.ceil(o.y0 / ly) * ly; y <= o.y1 - ly / 2; y += ly) if (Math.abs(y) > 1e-9) el('text', { x: sx(ax) - 6, y: sy(y) + 4, 'text-anchor': 'end', class: 'mx-tick', text: o.yf ? o.yf(y) : fmt(y, 3) }, gAx);
        if (o.x0 <= 0 && o.x1 >= 0 && o.y0 <= 0 && o.y1 >= 0) el('text', { x: sx(ax) - 6, y: sy(ay) + 15, 'text-anchor': 'end', class: 'mx-tick', text: '0' }, gAx);
      }
    }
    var Cc = { svg: svg, W: W, H: H, sx: sx, sy: sy, ix: ix, iy: iy, g: g, gTop: gTop, o: o };
    Cc.plot = function (f, a) { a = a || {}; var x0 = a.from == null ? o.x0 : a.from, x1 = a.to == null ? o.x1 : a.to, n = a.n || 300, d = '', pen = false;
      for (var i = 0; i <= n; i++) { var xx = x0 + (x1 - x0) * i / n, yy = f(xx), ok = isFinite(yy) && yy > o.y0 - (o.y1 - o.y0) && yy < o.y1 + (o.y1 - o.y0);
        if (!ok) { pen = false; continue; } d += (pen ? 'L' : 'M') + sx(xx).toFixed(2) + ',' + sy(yy).toFixed(2); pen = true; }
      var p = el('path', { d: d, fill: 'none', stroke: a.col || 'var(--c)', 'stroke-width': a.w || 3, 'stroke-dasharray': a.dash || '', 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'clip-path': '' }, a.top ? gTop : g); if (a.anim) animatePath(p); return p; };
    Cc.pt = function (x, y, a) { a = a || {}; var gg = el('g', { class: 'mx-pt' }, a.under ? g : gTop); el('circle', { cx: sx(x), cy: sy(y), r: a.r || 5.5, fill: a.col || 'var(--c)', stroke: '#fff', 'stroke-width': 2 }, gg);
      if (a.label) el('text', { x: sx(x) + (a.dx == null ? 8 : a.dx), y: sy(y) + (a.dy == null ? -9 : a.dy), class: 'mx-lbl', 'text-anchor': a.anchor || 'start', fill: a.lcol || '#1f2937', text: a.label }, gg); return gg; };
    Cc.seg = function (x1, y1, x2, y2, a) { a = a || {}; return el('line', { x1: sx(x1), y1: sy(y1), x2: sx(x2), y2: sy(y2), stroke: a.col || 'var(--c)', 'stroke-width': a.w || 2.5, 'stroke-dasharray': a.dash || '', 'stroke-linecap': 'round' }, a.top ? gTop : g); };
    Cc.line = function (x1, y1, x2, y2, a) { if (Math.abs(x2 - x1) < 1e-12) return Cc.seg(x1, o.y0, x1, o.y1, a); var m = (y2 - y1) / (x2 - x1); return Cc.seg(o.x0, y1 + m * (o.x0 - x1), o.x1, y1 + m * (o.x1 - x1), a); };
    /* recta ax + by = c */
    Cc.recta = function (A, B, Cn, a) { if (Math.abs(B) < 1e-12) { if (Math.abs(A) < 1e-12) return null; return Cc.seg(Cn / A, o.y0, Cn / A, o.y1, a); } return Cc.plot(function (x) { return (Cn - A * x) / B; }, a); };
    Cc.txt = function (x, y, t, a) { a = a || {}; return el('text', { x: sx(x) + (a.dx || 0), y: sy(y) + (a.dy || 0), class: a.cls || 'mx-lbl', 'text-anchor': a.anchor || 'middle', fill: a.col || '#1f2937', text: t }, gTop); };
    Cc.poly = function (pts, a) { a = a || {}; return el('polygon', { points: pts.map(function (p) { return sx(p[0]) + ',' + sy(p[1]); }).join(' '), fill: a.fill || 'rgba(21,101,192,.12)', stroke: a.col || 'var(--c)', 'stroke-width': a.w || 2, 'stroke-linejoin': 'round' }, a.top ? gTop : g); };
    Cc.rect = function (x, y, w, h, a) { a = a || {}; return el('rect', { x: sx(x), y: sy(y + h), width: Math.abs(sx(x + w) - sx(x)), height: Math.abs(sy(y) - sy(y + h)), fill: a.fill || 'rgba(21,101,192,.18)', stroke: a.col || 'none', 'stroke-width': a.w || 1, rx: a.rx || 0 }, a.top ? gTop : g); };
    Cc.vline = function (x, a) { return Cc.seg(x, o.y0, x, o.y1, Object.assign({ dash: '6 5', w: 1.6, col: '#64748b' }, a || {})); };
    Cc.hline = function (y, a) { return Cc.seg(o.x0, y, o.x1, y, Object.assign({ dash: '6 5', w: 1.6, col: '#64748b' }, a || {})); };
    /* punto arrastrable con ratón, táctil y flechas del teclado; cb(x, y) devuelve false para rechazar */
    Cc.drag = function (x, y, cb, a) { a = a || {};
      var gg = el('g', { class: 'mx-drag', tabindex: 0, role: 'slider', 'aria-label': a.aria || 'Punto movible; usa las flechas' }, gTop);
      var c = el('circle', { cx: sx(x), cy: sy(y), r: a.r || 10, fill: a.col || 'var(--c)', stroke: '#fff', 'stroke-width': 3 }, gg);
      var lab = a.label ? el('text', { x: sx(x) + 12, y: sy(y) - 12, class: 'mx-lbl', text: a.label }, gg) : null, snap = a.snap == null ? 1 : a.snap;
      function mover(px, py) { if (snap) { px = Math.round(px / snap) * snap; py = Math.round(py / snap) * snap; } px = Math.min(o.x1, Math.max(o.x0, px)); py = Math.min(o.y1, Math.max(o.y0, py));
        if (a.only === 'x') py = y; if (a.only === 'y') px = x; var rr = cb(px, py); if (rr === false) return; if (Array.isArray(rr)) { px = rr[0]; py = rr[1]; } x = px; y = py; c.setAttribute('cx', sx(x)); c.setAttribute('cy', sy(y)); if (lab) { lab.setAttribute('x', sx(x) + 12); lab.setAttribute('y', sy(y) - 12); } gg.setAttribute('aria-valuetext', '(' + fmt(x) + ', ' + fmt(y) + ')'); if (window.Util && Util.tactil) Util.tactil(); /* V-130 (D12): el área táctil sigue al punto */ }
      function toSvg(e) { var pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; return pt.matrixTransform(svg.getScreenCTM().inverse()); }
      gg.addEventListener('pointerdown', function (e) { e.preventDefault(); gg.setPointerCapture(e.pointerId); gg.classList.add('on');
        function mv(ev) { var p = toSvg(ev); mover(ix(p.x), iy(p.y)); } function up() { gg.classList.remove('on'); gg.removeEventListener('pointermove', mv); gg.removeEventListener('pointerup', up); }
        gg.addEventListener('pointermove', mv); gg.addEventListener('pointerup', up); });
      gg.addEventListener('keydown', function (e) { var st = snap || 0.1, k = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, st], ArrowDown: [0, -st] }[e.key]; if (k) { e.preventDefault(); mover(x + k[0], y + k[1]); } });
      gg.mover = mover; return gg; };
    return Cc;
  }

  /* Plano con rango automático que contiene los puntos dados (y el origen si o.origen !== false) */
  function cartAuto(svg, pts, o) {
    o = o || {}; var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    if (o.origen !== false) { xs.push(0); ys.push(0); }
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    if (x1 - x0 < 1e-9) { x0 -= 1; x1 += 1; } if (y1 - y0 < 1e-9) { y0 -= 1; y1 += 1; }
    var dx = (x1 - x0) * 0.12, dy = (y1 - y0) * 0.14, sx = niceStep(x1 - x0 + 2 * dx), sy = niceStep(y1 - y0 + 2 * dy);
    return cart(svg, Object.assign({ W: 640, H: +(svg.getAttribute('viewBox') || '0 0 640 300').split(' ')[3] || 300,
      x0: Math.floor((x0 - dx) / sx) * sx, x1: Math.ceil((x1 + dx) / sx) * sx, y0: Math.floor((y0 - dy) / sy) * sy, y1: Math.ceil((y1 + dy) / sy) * sy, step: sx, ystep: sy, lstep: sx * 2, lystep: sy * 2 }, o));
  }

  /* Recta numérica simple: devuelve {sx, g}; o: {W, H, x0, x1, step, lstep, y} */
  function recta(svg, o) {
    var W = o.W || 640, H = o.H || 110, pad = 30, y = o.y || H / 2;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); if (!o.keep) clear(svg);
    var sx = function (x) { return pad + (x - o.x0) / (o.x1 - o.x0) * (W - 2 * pad); }, g = el('g', {}, svg);
    el('line', { x1: pad - 10, x2: W - pad + 10, y1: y, y2: y, class: 'mx-ax' }, g);
    el('path', { d: 'M' + (W - pad + 14) + ',' + y + 'l-9,-5v10z', class: 'mx-axarr' }, g);
    var st = o.step || 1, ls = o.lstep || st;
    for (var x = Math.ceil(o.x0 / st - 1e-9) * st; x <= o.x1 + 1e-9; x += st) {
      var mayor = Math.abs(x / ls - Math.round(x / ls)) < 1e-9;
      el('line', { x1: sx(x), x2: sx(x), y1: y - (mayor ? 8 : 5), y2: y + (mayor ? 8 : 5), stroke: '#334155', 'stroke-width': mayor ? 1.6 : 1 }, g);
      if (mayor) el('text', { x: sx(x), y: y + 24, 'text-anchor': 'middle', class: 'mx-tick', text: o.xf ? o.xf(x) : fmt(x, 3) }, g);
    }
    return { sx: sx, g: g, y: y, W: W, H: H };
  }

  /* Deslizadores: defs [[clave, etiqueta, min, max, paso, valor]] → cb(valores) */
  function sliders(box, defs, cb) {
    box.innerHTML = defs.map(function (d) { return '<label class="mx-sl"><span>' + d[1] + ' = <b class="v-' + d[0] + '">' + d[5] + '</b></span><input type="range" class="rango s-' + d[0] + '" min="' + d[2] + '" max="' + d[3] + '" step="' + d[4] + '" value="' + d[5] + '" aria-label="' + esc(d[1].replace(/<[^>]+>/g, '')) + '"></label>'; }).join('');
    function read() { var o = {}; defs.forEach(function (d) { o[d[0]] = +$('.s-' + d[0], box).value; $('.v-' + d[0], box).textContent = fmt(o[d[0]], 3); }); return o; }
    defs.forEach(function (d) { $('.s-' + d[0], box).addEventListener('input', function () { cb(read()); }); });
    cb(read());
    return { read: read, set: function (k, x) { $('.s-' + k, box).value = x; cb(read()); } };
  }

  /* =====================================================================
     EJEMPLO INTERACTIVO (EJ) — propuesta inicial, datos del alumnado guardados, pasos animados.
     op: { raiz, id, propuesta:{campo:valor}, validar(v)->msg|null, pasos(v)->[[regla, html]],
           dibujar(v, i, raiz)?, resumen(v)->html?, alCambiar?:true (recalcula al escribir) }
     HTML esperado dentro de raiz: <form class="lab-form"> con controles [name], botón submit y
     [data-accion="restablecer"]; <p class="lab-msg">; opcional <div class="mx-resumen">; <div class="pasos"></div>.
     ===================================================================== */
  function ejemplo(op) {
    var raiz = typeof op.raiz === 'string' ? $(op.raiz) : op.raiz; if (!raiz) return null;
    var form = $('form', raiz), msg = $('.lab-msg', raiz), caja = $('.pasos', raiz), res = $('.mx-resumen', raiz), v = null;
    /* Cib II (checklist.json, verificación 71): controles de pasos como iconos de reproductor en la misma fila que el botón principal y «Restablecer propuesta» */
    var ctl = null;
    if (caja && form && !$('ol', caja) && /^CIB2/.test(document.body.getAttribute('data-codigo') || '')) {
      caja.innerHTML = '<div class="pasos__barra pasos__barra--min"><span class="pasos__contador" aria-live="polite"></span></div><ol></ol>';
      var acc = document.createElement('div'), sub = $('button[type="submit"]', form), rst = $('[data-accion="restablecer"]', form); acc.className = 'lab-acc';
      if (sub) acc.appendChild(sub); if (rst) acc.appendChild(rst);
      ctl = document.createElement('div'); ctl.className = 'lab-media'; ctl.setAttribute('role', 'group'); ctl.setAttribute('aria-label', 'Controles de los pasos');
      ctl.innerHTML = '<button type="button" class="btn-lab btn-lab--sec btn-ico" data-paso="prev" aria-label="Paso anterior" title="Paso anterior"><i class="bi bi-skip-start-fill" aria-hidden="true"></i></button>' +
        '<button type="button" class="btn-lab btn-ico" data-paso="play" data-ico="1" aria-label="Reproducir los pasos" title="Reproducir" aria-pressed="false"><i class="bi bi-play-fill" aria-hidden="true"></i></button>' +
        '<button type="button" class="btn-lab btn-lab--sec btn-ico" data-paso="next" aria-label="Paso siguiente" title="Paso siguiente"><i class="bi bi-skip-end-fill" aria-hidden="true"></i></button>';
      acc.appendChild(ctl); form.appendChild(acc);
    }
    if (caja && !$('ol', caja)) caja.innerHTML = '<div class="pasos__barra"><button type="button" class="btn-lab btn-lab--sec" data-paso="prev">◀ Anterior</button><button type="button" class="btn-lab" data-paso="next">Siguiente ▶</button><button type="button" class="btn-lab btn-lab--sec" data-paso="play">⏵ Reproducir</button><span class="pasos__contador" aria-live="polite"></span></div><ol></ol>';
    var ol = caja ? $('ol', caja) : null;
    var pasos = caja ? new Util.Pasos(caja, { ctl: ctl, pausar: !!ctl, alPaso: function (i) { if (op.dibujar && v) op.dibujar(v, i, raiz); } }) : null;
    var campos = function () { return $$('[name]', form); };
    function poner(d) { campos().forEach(function (c) { if (d[c.name] !== undefined) { if (c.type === 'checkbox') c.checked = !!d[c.name]; else c.value = d[c.name]; } }); }
    function leer() { var d = {}; campos().forEach(function (c) { d[c.name] = c.type === 'checkbox' ? c.checked : c.value; }); return d; }
    function calcular(guardar) {
      var d = leer(), err = op.validar ? op.validar(d) : null;
      if (err) { aviso(msg, err); return false; }
      sinAviso(msg); v = op.preparar ? op.preparar(d) : d;
      if (guardar) Util.ejemplo.guardar(op.id, d);
      if (res && op.resumen) { res.innerHTML = op.resumen(v); Util.tex(res); }
      if (ol) { var lp = op.pasos(v); if (op.abc && lp.length) lp[0] = [lp[0][0], '<div class="mb-1">' + op.abc(v) + '</div>' + lp[0][1]]; /* regla 9.1: insignias de coeficientes en el primer paso */
        ol.innerHTML = lp.map(function (p) { return paso(p[0], p[1]); }).join(''); Util.tex(ol); pasos.reiniciar(); }
      if (op.dibujar) op.dibujar(v, -1, raiz);
      return true;
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); if (calcular(true) && pasos) pasos.reproducir(); });
    if (op.alCambiar) form.addEventListener('input', function () { calcular(true); });
    form.addEventListener('change', function (e) { if (e.target.tagName === 'SELECT' || e.target.type === 'checkbox') calcular(true); });
    var rb = $('[data-accion="restablecer"]', raiz);
    if (rb) rb.addEventListener('click', function () { Util.ejemplo.borrar(op.id); poner(op.propuesta); calcular(false); });
    raiz.addEventListener('click', function (e) { var b = e.target.closest('[data-carga]'); if (!b) return; try { poner(JSON.parse(b.getAttribute('data-carga'))); } catch (x) { return; } if (calcular(true) && pasos) pasos.reproducir(); });
    poner(op.propuesta); var guardado = Util.ejemplo.leer(op.id); if (guardado) poner(guardado);
    if (!calcular(false)) { poner(op.propuesta); calcular(false); }
    return { calcular: calcular, pasos: pasos, valor: function () { return v; } };
  }

  /* =====================================================================
     BANCO DE EJERCICIOS (PR) — no se guardan. Cada generador devuelve:
     { enun: html, campos: [{et, v: número | [n,d], tol?, texto?: [aceptadas]}] | opciones: [html], correcta: índice,
       resp: [[regla, html]] , pista?: html }
     ===================================================================== */
  var nBanco = 0;
  function banco(sel, gens, opts) {
    var caja = typeof sel === 'string' ? $(sel) : sel; if (!caja) return; opts = opts || {}; nBanco++;
    caja.classList.add('ej-lista');
    gens.forEach(function (gen, k) {
      var id = 'pr' + nBanco + '-' + (k + 1), card = document.createElement('article'); card.className = 'tarjeta ej-card'; card.setAttribute('data-ej', id);
      if (opts.color) card.style.setProperty('--c', opts.color);
      caja.appendChild(card); var cur = null;
      function nuevo() {
        cur = gen();
        var campos = cur.opciones ? '<div class="mx-opciones" role="group" aria-label="Opciones">' + cur.opciones.map(function (o, i) { return '<button type="button" class="chipx mx-op" data-i="' + i + '">' + o + '</button>'; }).join('') + '</div>'
          : '<div class="lab-form">' + cur.campos.map(function (c, i) { return '<label for="' + id + '-c' + i + '">' + c.et + '<input id="' + id + '-c' + i + '" type="text" autocomplete="off" spellcheck="false" inputmode="' + (c.texto ? 'text' : 'decimal') + '" placeholder="' + (c.ph || '') + '"></label>'; }).join('') +
            '<button type="button" class="btn-lab" data-accion="comprobar">Comprobar</button></div>';
        card.innerHTML = '<div class="ej-card__cab"><span class="ej-card__num">Ejercicio ' + (k + 1) + (cur.tag ? ' · ' + cur.tag : '') + '</span><div class="ej-card__enun">' + cur.enun + '</div>' +
          '<button type="button" class="btn-resp" aria-expanded="false" aria-controls="resp-' + id + '" aria-label="Mostrar respuesta del ejercicio ' + (k + 1) + '" title="Mostrar respuesta"><i class="bi bi-eye" aria-hidden="true"></i></button></div>' +
          campos + '<div class="mx-ej-acc"><button type="button" class="btn-lab btn-lab--sec" data-accion="reiniciar">Reiniciar</button>' + (gen.fijo ? '' : '<button type="button" class="btn-lab btn-lab--sec" data-accion="otro">↻ Otro ejercicio</button>') + '</div>' +
          (cur.campos && !cur.campos.some(function (c) { return c.texto; }) ? '<p class="mx-nota">Puedes escribir enteros, decimales o fracciones (3/4).</p>' : '') +
          '<p class="lab-msg" aria-live="polite"></p>' +
          '<div class="ej-resp" id="resp-' + id + '" hidden><p class="fw-bold mb-1">Resolución paso a paso:</p><ol class="mx-pasos-fijos">' + cur.resp.map(function (p) { return '<li class="paso visible"><span class="paso__regla">' + p[0] + '</span><div>' + p[1] + '</div></li>'; }).join('') + '</ol></div>';
        Util.tex(card); conectar();
      }
      function conectar() {
        var msg = $('.lab-msg', card), btn = $('.btn-resp', card), resp = $('.ej-resp', card);
        btn.addEventListener('click', function () { var ab = resp.hidden; resp.hidden = !ab; btn.setAttribute('aria-expanded', ab ? 'true' : 'false');
          var t = (ab ? 'Ocultar' : 'Mostrar') + ' respuesta'; btn.setAttribute('title', t); btn.setAttribute('aria-label', t + ' del ejercicio ' + (k + 1)); btn.innerHTML = '<i class="bi ' + (ab ? 'bi-eye-slash' : 'bi-eye') + '" aria-hidden="true"></i>'; });
        if (cur.opciones) {
          $$('.mx-op', card).forEach(function (b) { b.addEventListener('click', function () { if ($('.mx-op.ok', card)) return; var ok = +b.dataset.i === cur.correcta;
            b.classList.add(ok ? 'ok' : 'mal'); $$('.mx-op', card).forEach(function (x) { if (+x.dataset.i === cur.correcta) x.classList.add('ok'); });
            if (ok) okMsg(msg, '✔ ¡Correcto!'); else aviso(msg, '✘ No es la opción correcta. Abre la resolución con el ícono del ojo.'); }); });
        } else {
          var ins = $$('input', card);
          var comp = function () {
            var bien = true, vacio = false;
            cur.campos.forEach(function (c, i) { var s = ins[i].value; if (!s.trim()) { vacio = true; return; } var ok;
              if (c.texto) ok = c.texto.map(norm).indexOf(norm(s)) >= 0;
              else if (Array.isArray(c.v)) { var q = Q.parse(s); ok = q ? Q.eq(q, c.v) : (function () { var x = parseNum(s); return x !== null && Math.abs(x - Q.val(c.v)) <= (c.tol || 1e-9); })(); }
              else { var x = parseNum(s); ok = x !== null && Math.abs(x - c.v) <= (c.tol == null ? 1e-9 : c.tol); }
              ins[i].classList.toggle('mx-bien', !!ok); ins[i].classList.toggle('mx-mal', !ok); if (!ok) bien = false; });
            if (vacio) { aviso(msg, 'Escribe un valor en cada casilla.'); return; }
            if (bien) okMsg(msg, '✔ ¡Correcto! Revisa la resolución para confirmar tu procedimiento.'); else aviso(msg, '✘ Aún no. Revisa las casillas en coral' + (cur.pista ? '. Pista: ' + cur.pista : '') + '.');
            Util.tex(msg);
          };
          $('[data-accion="comprobar"]', card).addEventListener('click', comp);
          ins.forEach(function (x) { x.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); comp(); } }); });
        }
        $('[data-accion="reiniciar"]', card).addEventListener('click', function () {
          $$('input', card).forEach(function (x) { x.value = ''; x.classList.remove('mx-bien', 'mx-mal'); });
          $$('.mx-op', card).forEach(function (x) { x.classList.remove('ok', 'mal'); });
          sinAviso(msg); resp.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('title', 'Mostrar respuesta'); btn.setAttribute('aria-label', 'Mostrar respuesta del ejercicio ' + (k + 1)); btn.innerHTML = '<i class="bi bi-eye" aria-hidden="true"></i>';
        });
        var ot = $('[data-accion="otro"]', card); if (ot) ot.addEventListener('click', nuevo);
      }
      nuevo();
    });
  }
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, '').replace(/[()·*]/g, ''); }

  /* Ejercicio de opción múltiple con distractores sin repetir (de la plantilla) */
  function opcion(enun, correcta, distractores, resp, extra) {
    var ds = []; distractores.forEach(function (d) { if (d !== correcta && ds.indexOf(d) < 0) ds.push(d); });
    var ops = R.shuffle([correcta].concat(R.shuffle(ds).slice(0, 3)));
    return Object.assign({ enun: enun, opciones: ops, correcta: ops.indexOf(correcta), resp: resp }, extra || {});
  }

  /* ---------- sistemas 2×2: pasos por método (de la plantilla, con la regla a la izquierda) ---------- */
  function sistema2Pasos(S, m) {
    var a1 = S.a1, b1 = S.b1, c1 = S.c1, a2 = S.a2, b2 = S.b2, c2 = S.c2, D = a1 * b2 - a2 * b1, x = Q.F(c1 * b2 - c2 * b1, D), y = Q.F(a1 * c2 - a2 * c1, D), st = [];
    var eq = function (a, b, c) { return terms([[a, 'x'], [b, 'y']]) + ' = ' + c; };
    if (m === 'red') {
      var L = lcm(Math.abs(b1), Math.abs(b2)), k1 = L / b1, k2 = -L / b2;
      st.push(['Propiedad multiplicativa', 'Multiplicamos (1) por ' + M(par(k1)) + ' y (2) por ' + M(par(k2)) + ' para que los coeficientes de ' + M('y') + ' sean opuestos:' + MD('\\begin{aligned}' + terms([[a1 * k1, 'x'], [b1 * k1, 'y']]) + ' &= ' + c1 * k1 + '\\\\ ' + terms([[a2 * k2, 'x'], [b2 * k2, 'y']]) + ' &= ' + c2 * k2 + '\\end{aligned}')]);
      var A = a1 * k1 + a2 * k2, Cc = c1 * k1 + c2 * k2;
      st.push(['Suma de ecuaciones', 'Sumamos miembro a miembro; ' + M('y') + ' se elimina:' + MD(cx(A, 'x') + ' = ' + Cc + '\\;\\Rightarrow\\; x = \\dfrac{' + Cc + '}{' + A + '} = ' + C('x', Q.tex(x)))]);
      st.push(['Sustitución en (1)', MD(a1 + '\\left(' + Q.tex(x) + '\\right) ' + term(b1, 'y') + ' = ' + c1 + '\\;\\Rightarrow\\; y = ' + C('y', Q.tex(y)))]);
    } else if (m === 'sus') {
      st.push(['Despeje de x en (1)', MD('x = \\dfrac{' + c1 + ' ' + term(-b1, 'y') + '}{' + a1 + '}')]);
      st.push(['Sustitución en (2)', MD(a2 + '\\left(\\dfrac{' + c1 + ' ' + term(-b1, 'y') + '}{' + a1 + '}\\right) ' + term(b2, 'y') + ' = ' + c2) + 'Multiplicamos todo por ' + a1 + ' y reducimos:' + MD(cx(a1 * b2 - a2 * b1, 'y') + ' = ' + (a1 * c2 - a2 * c1) + '\\;\\Rightarrow\\; y = ' + C('y', Q.tex(y)))]);
      st.push(['Valor de x', MD('x = \\dfrac{' + c1 + ' - ' + par(b1) + '\\left(' + Q.tex(y) + '\\right)}{' + a1 + '} = ' + C('x', Q.tex(x)))]);
    } else {
      st.push(['Despeje de y en ambas', MD('y = \\dfrac{' + c1 + ' ' + term(-a1, 'x') + '}{' + b1 + '}\\qquad y = \\dfrac{' + c2 + ' ' + term(-a2, 'x') + '}{' + b2 + '}')]);
      st.push(['Igualación', MD('\\dfrac{' + c1 + ' ' + term(-a1, 'x') + '}{' + b1 + '} = \\dfrac{' + c2 + ' ' + term(-a2, 'x') + '}{' + b2 + '}') + 'Multiplicamos en cruz y reducimos:' + MD(b2 + '\\left(' + c1 + ' ' + term(-a1, 'x') + '\\right) = ' + b1 + '\\left(' + c2 + ' ' + term(-a2, 'x') + '\\right)\\;\\Rightarrow\\; ' + cx(a2 * b1 - a1 * b2, 'x') + ' = ' + (b1 * c2 - b2 * c1) + '\\;\\Rightarrow\\; x = ' + C('x', Q.tex(x)))]);
      st.push(['Valor de y', MD('y = \\dfrac{' + c1 + ' - ' + par(a1) + '\\left(' + Q.tex(x) + '\\right)}{' + b1 + '} = ' + C('y', Q.tex(y)))]);
    }
    st.push(['Comprobación', M(a1 + '\\left(' + Q.tex(x, 'tfrac') + '\\right) ' + term(b1, '') + '\\left(' + Q.tex(y, 'tfrac') + '\\right) = ' + c1) + ' ✔ y ' + M(a2 + '\\left(' + Q.tex(x, 'tfrac') + '\\right) ' + term(b2, '') + '\\left(' + Q.tex(y, 'tfrac') + '\\right) = ' + c2) + ' ✔ · Solución: ' + M(C('sol', '(' + Q.tex(x) + ',\\ ' + Q.tex(y) + ')'))]);
    return st;
  }

  /* ---------- expresiones lineales: «3(x - 2) + x/4» → {a, b} con a·x + b (fracciones exactas) ---------- */
  function lineal(str, v) {
    v = v || 'x';
    var s = String(str).replace(/\s+/g, '').replace(/,/g, '.').replace(/−/g, '-').replace(/×|·/g, '*').replace(/÷/g, '/').toLowerCase(), i = 0;
    if (!s) throw 'Falta un miembro de la ecuación.';
    function L(a, b) { return { a: a, b: b }; }
    function num() { var m = /^\d*\.?\d+/.exec(s.slice(i)); if (!m) throw 0; i += m[0].length; return Q.parse(m[0]); }
    function fac() {
      var c = s[i];
      if (c === '-') { i++; var f = fac(); return L(Q.neg(f.a), Q.neg(f.b)); }
      if (c === '+') { i++; return fac(); }
      if (c === '(') { i++; var e = expr(); if (s[i] !== ')') throw 'Falta cerrar un paréntesis.'; i++; return e; }
      if (c === v) { i++; return L(Q.F(1), Q.F(0)); }
      if (/[\d.]/.test(c)) return L(Q.F(0), num());
      if (/[a-z]/.test(c)) throw 'Usa solo la letra ' + v + ' como incógnita.';
      throw 'Revisa la expresión cerca de «' + (c || 'el final') + '».';
    }
    function mul(p, q) { if (p.a[0] !== 0 && q.a[0] !== 0) throw 'Aparece ' + v + '·' + v + ': la ecuación no sería de primer grado.'; return p.a[0] !== 0 ? L(Q.mul(p.a, q.b), Q.mul(p.b, q.b)) : L(Q.mul(q.a, p.b), Q.mul(q.b, p.b)); }
    function term() {
      var t = fac();
      while (i < s.length && (s[i] === '*' || s[i] === '/' || s[i] === '(' || s[i] === v || /[\d.]/.test(s[i]))) {
        if (s[i] === '/') { i++; var d = fac(); if (d.a[0] !== 0) throw 'No se puede dividir entre una expresión con ' + v + ' (no sería de primer grado).'; if (d.b[0] === 0) throw 'Restricción: hay una división entre cero.'; t = L(Q.div(t.a, d.b), Q.div(t.b, d.b)); }
        else { if (s[i] === '*') i++; t = mul(t, fac()); }
      }
      return t;
    }
    function expr() { var e = term(); while (s[i] === '+' || s[i] === '-') { var o = s[i++], t = term(); e = o === '+' ? L(Q.add(e.a, t.a), Q.add(e.b, t.b)) : L(Q.sub(e.a, t.a), Q.sub(e.b, t.b)); } return e; }
    var r; try { r = expr(); } catch (e) { throw typeof e === 'string' ? e : 'No pude leer «' + str + '».'; }
    if (i < s.length) throw 'Sobra algo en «' + str + '» (revisa signos y paréntesis).';
    return r;
  }
  /* «a·x + b» en TeX con coeficientes exactos */
  function linTex(e, v) { v = v || 'x'; var a = e.a, b = e.b, out = ''; if (a[0] !== 0) out = (Q.eq(a, [1, 1]) ? '' : Q.eq(a, [-1, 1]) ? '-' : Q.tex(a)) + v; if (b[0] !== 0 || !out) out += (out ? (b[0] < 0 ? ' - ' : ' + ') + Q.tex([Math.abs(b[0]), b[1]]) : Q.tex(b)); return out; }
  /* ecuación de texto en TeX legible: fracciones a/b apiladas, * → · */
  function ecTex(s) { return String(s).replace(/\s+/g, ' ').replace(/\(([^()]+)\)\s*\/\s*(\d+)/g, '\\dfrac{$1}{$2}').replace(/(\d+)\s*\/\s*(\d+)/g, '\\dfrac{$1}{$2}').replace(/([a-z])\s*\/\s*(\d+)/g, '\\dfrac{$1}{$2}').replace(/\*/g, '\\cdot ').replace(/−/g, '-'); }

  window.MX = {
    lineal: lineal, linTex: linTex, ecTex: ecTex,
    COL: COL, R: R, Q: Q, gcd: gcd, lcm: lcm, parseNum: parseNum, decimalParts: decimalParts, decTex: decTex, primeFactors: primeFactors, pfTex: pfTex,
    fmt: fmt, toFrac: toFrac, vtex: vtex, par: par, term: term, terms: terms, cx: cx, C: C, esc: esc, $: $, $$: $$,
    M: M, MD: MD, paso: paso, aviso: aviso, okMsg: okMsg, sinAviso: sinAviso, htable: htable,
    ABC: ABC, insignia: insignia, abcEq: abcEq, cabc: cabc, abcCtl: abcCtl, rectaABC: rectaABC, cuadABC: cuadABC, funABC: funABC, linABC: linABC, ecABC: ecABC, sisABC: sisABC, discABC: discABC,
    el: el, clear: clear, niceStep: niceStep, animatePath: animatePath, cart: cart, cartAuto: cartAuto, recta: recta, sliders: sliders,
    ejemplo: ejemplo, banco: banco, opcion: opcion, sistema2Pasos: sistema2Pasos
  };
})();

/* ---------- Sistemas 2×2 compartidos por la Unidad 4 de Matemáticas I ---------- */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q;
  /* lee a1..c2 del objeto de valores; devuelve null si alguno no es número */
  X.leeSis = function (v) { var o = {}, ok = true; ['a1', 'b1', 'c1', 'a2', 'b2', 'c2'].forEach(function (k) { o[k] = Q.parse(v[k]); if (!o[k]) ok = false; }); return ok ? o : null; };
  X.validaSis = function (v) { var s = X.leeSis(v); if (!s) return 'Escribe los seis coeficientes como números (enteros, decimales o fracciones).'; if ((s.a1[0] === 0 && s.b1[0] === 0) || (s.a2[0] === 0 && s.b2[0] === 0)) return 'En cada ecuación, a y b no pueden ser ambos cero (no sería una recta).'; return null; };
  /* clasifica y resuelve (Cramer) con fracciones exactas */
  X.resuelveSis = function (s) {
    var D = Q.sub(Q.mul(s.a1, s.b2), Q.mul(s.a2, s.b1)), Dx = Q.sub(Q.mul(s.c1, s.b2), Q.mul(s.c2, s.b1)), Dy = Q.sub(Q.mul(s.a1, s.c2), Q.mul(s.a2, s.c1));
    if (D[0] !== 0) return { tipo: 'unica', x: Q.div(Dx, D), y: Q.div(Dy, D), D: D };
    return { tipo: Dx[0] === 0 && Dy[0] === 0 ? 'infinitas' : 'ninguna', D: D };
  };
  X.ecSis = function (a, b, c, v1, v2) { v1 = v1 || 'x'; v2 = v2 || 'y'; var t = ''; [[a, v1], [b, v2]].forEach(function (p) { var k = p[0]; if (k[0] === 0) return; var abs = Q.tex([Math.abs(k[0]), k[1]]); abs = abs === '1' ? '' : abs; t += t ? (k[0] < 0 ? ' - ' : ' + ') + abs + p[1] : (k[0] < 0 ? '-' : '') + abs + p[1]; }); return (t || '0') + ' = ' + Q.tex(c); };
  X.sisTex = function (s) { return '\\begin{cases}' + X.ecSis(s.a1, s.b1, s.c1) + ' & (1)\\\\ ' + X.ecSis(s.a2, s.b2, s.c2) + ' & (2)\\end{cases}'; };
  /* grafica las dos rectas (y su intersección si existe) con rango automático */
  X.grafSis = function (svg, s, r, op) {
    op = op || {}; var V = function (q) { return Q.val(q); }, pts = [];
    [[s.a1, s.b1, s.c1], [s.a2, s.b2, s.c2]].forEach(function (e) { if (e[0][0] !== 0) pts.push([V(e[2]) / V(e[0]), 0]); if (e[1][0] !== 0) pts.push([0, V(e[2]) / V(e[1])]); });
    if (r && r.tipo === 'unica') pts.push([V(r.x), V(r.y)]);
    pts = pts.filter(function (p) { return Math.abs(p[0]) < 1e4 && Math.abs(p[1]) < 1e4; }); if (!pts.length) pts = [[-5, -5], [5, 5]];
    var C = X.cartAuto(svg, pts, { eq: false });
    if (op.l1 !== false) C.recta(V(s.a1), V(s.b1), V(s.c1), { col: '#1565C0', anim: op.anim });
    if (op.l2 !== false) C.recta(V(s.a2), V(s.b2), V(s.c2), { col: '#EF6C00', w: r && r.tipo === 'infinitas' ? 6 : 3, dash: r && r.tipo === 'infinitas' ? '2 8' : '', anim: op.anim });
    if (r && r.tipo === 'unica' && op.pt !== false) C.pt(V(r.x), V(r.y), { col: '#880E4F', r: 7, label: '(' + X.fmt(V(r.x), 3) + ', ' + X.fmt(V(r.y), 3) + ')' });
    return C;
  };
  X.camposSis = function (raiz, s) { ['a1', 'b1', 'c1', 'a2', 'b2', 'c2'].forEach(function (k) { var i = raiz.querySelector('[name="' + k + '"]'); if (i) i.value = Q.str(s[k]); }); };
})();
