/* LABORATORIOS · MAT1-U1-T04 (1.4 Operaciones de suma, resta, multiplicación y división) · Aprendizajes 10 y 11.
   Modelo de área y de barras (SVG), una operación paso a paso (EJ), evaluador con jerarquía de operaciones (EJ), banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, $$ = X.$$, el = X.el, R = X.R;
  var OPS = { '+': '+', '-': '-', '*': '\\cdot', '/': '\\div' }, NOM = { '+': 'Suma', '-': 'Resta', '*': 'Multiplicación', '/': 'División', '^': 'Potencia' };

  /* ---------- 1. Modelo de área / barras ---------- */
  function labArea() {
    var raiz = $('#lab-area'); if (!raiz) return;
    var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), modo = 'mul', v = null;
    function dibujar() {
      if (!v) return; X.clear(svg); var a = v.a, b = v.b, c = v.c, d = v.d;
      if (modo === 'mul') {
        var x0 = 150, y0 = 20, S = 290;
        el('rect', { x: x0, y: y0, width: S, height: S, fill: '#fff', stroke: '#1f2937', 'stroke-width': 2 }, svg);
        for (var i = 0; i < b; i++) for (var j = 0; j < d; j++) {
          var enA = i < a, enC = j < c;
          el('rect', { x: x0 + S * i / b, y: y0 + S * j / d, width: S / b, height: S / d, fill: enA && enC ? '#6A1B9A' : enA ? '#1565C0' : enC ? '#EF6C00' : '#fff', 'fill-opacity': enA && enC ? 0.75 : enA || enC ? 0.25 : 0, stroke: '#94a3b8', 'stroke-width': 0.8, class: 'mx-in-ani', style: 'animation-delay:' + ((i + j) * 0.02) + 's' }, svg);
        }
        el('text', { x: x0 + S * a / b / 2, y: y0 - 6, 'text-anchor': 'middle', class: 'mx-lbl', fill: '#1565C0', text: a + '/' + b }, svg);
        el('text', { x: x0 - 8, y: y0 + S * c / d / 2 + 4, 'text-anchor': 'end', class: 'mx-lbl', fill: '#EF6C00', text: c + '/' + d }, svg);
        el('text', { x: x0 + S + 14, y: y0 + 40, class: 'mx-lbl', fill: '#6A1B9A', text: 'Traslape: ' + (a * c) + ' de ' + (b * d) }, svg);
        el('text', { x: x0 + S + 14, y: y0 + 62, class: 'mx-tick', text: 'partes del cuadrado unidad' }, svg);
        var p = Q.F(a * c, b * d);
        res.innerHTML = 'El cuadrado mide 1 × 1. Las columnas azules son ' + M('\\tfrac{' + a + '}{' + b + '}') + ' del ancho y las filas naranjas ' + M('\\tfrac{' + c + '}{' + d + '}') + ' del alto; el traslape morado es el producto:' + MD('\\dfrac{' + a + '}{' + b + '}\\cdot\\dfrac{' + c + '}{' + d + '} = \\dfrac{' + a + '\\cdot ' + c + '}{' + b + '\\cdot ' + d + '} = \\dfrac{' + (a * c) + '}{' + (b * d) + '}' + (p[1] !== b * d ? ' = ' + Q.tex(p) : ''));
      } else {
        var L = X.lcm(b, d), W = 520, bx = 90, filas = [[a, b, '#1565C0', a + '/' + b], [c, d, '#EF6C00', c + '/' + d]], s = Q.add(Q.F(a, b), Q.F(c, d)), tot = a * L / b + c * L / d, uni = Math.max(1, Math.ceil(tot / L));
        var sc = W / uni;
        filas.forEach(function (f, k) {
          var y = 18 + k * 70; el('text', { x: bx - 10, y: y + 22, 'text-anchor': 'end', class: 'mx-lbl', fill: f[2], text: f[3] }, svg);
          for (var u = 0; u < uni; u++) el('rect', { x: bx + u * sc, y: y, width: sc, height: 34, fill: '#fff', stroke: '#1f2937' }, svg);
          for (var t = 0; t < f[0]; t++) el('rect', { x: bx + sc * t / f[1], y: y, width: sc / f[1], height: 34, fill: f[2], 'fill-opacity': 0.55, stroke: '#fff', class: 'mx-in-ani' }, svg);
          for (t = 1; t < f[1] * uni; t++) el('line', { x1: bx + sc * t / f[1], x2: bx + sc * t / f[1], y1: y, y2: y + 34, stroke: '#64748b', 'stroke-width': 0.7 }, svg);
          el('text', { x: bx + sc * uni + 8, y: y + 22, class: 'mx-tick', text: '= ' + (f[0] * L / f[1]) + '/' + L }, svg);
        });
        var y2 = 168; el('text', { x: bx - 10, y: y2 + 22, 'text-anchor': 'end', class: 'mx-lbl', fill: '#6A1B9A', text: 'suma' }, svg);
        for (var u2 = 0; u2 < uni; u2++) el('rect', { x: bx + u2 * sc, y: y2, width: sc, height: 34, fill: '#fff', stroke: '#1f2937' }, svg);
        var p1 = a * L / b;
        for (var t2 = 0; t2 < tot; t2++) el('rect', { x: bx + sc * t2 / L, y: y2, width: sc / L, height: 34, fill: t2 < p1 ? '#1565C0' : '#EF6C00', 'fill-opacity': 0.6, stroke: '#fff', class: 'mx-in-ani', style: 'animation-delay:' + (t2 * 0.03) + 's' }, svg);
        el('text', { x: bx + sc * uni + 8, y: y2 + 22, class: 'mx-tick', text: '= ' + tot + '/' + L }, svg);
        for (u2 = 0; u2 <= uni; u2++) el('text', { x: bx + u2 * sc, y: y2 + 52, 'text-anchor': 'middle', class: 'mx-tick', text: u2 }, svg);
        res.innerHTML = 'Para sumar se cortan ambas barras en <b>' + L + '</b> partes iguales (m.c.m. de ' + b + ' y ' + d + '); así las piezas son del mismo tamaño y se pueden juntar:' + MD('\\dfrac{' + a + '}{' + b + '} + \\dfrac{' + c + '}{' + d + '} = \\dfrac{' + p1 + '}{' + L + '} + \\dfrac{' + (c * L / d) + '}{' + L + '} = \\dfrac{' + tot + '}{' + L + '}' + (Q.F(tot, L)[1] !== L ? ' = ' + Q.tex(s) : ''));
      }
      Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['a', 'Numerador de la 1.ª', 1, 12, 1, 2], ['b', 'Denominador de la 1.ª', 1, 12, 1, 3], ['c', 'Numerador de la 2.ª', 1, 12, 1, 3], ['d', 'Denominador de la 2.ª', 1, 12, 1, 4]],
      function (o) { o.a = Math.min(o.a, o.b); o.c = Math.min(o.c, o.d); v = o; dibujar(); });
    $$('[data-op]', raiz).forEach(function (b) { b.addEventListener('click', function () { modo = b.dataset.op; $$('[data-op]', raiz).forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); dibujar(); }); });
  }

  /* recta con tres puntos (A, B y resultado) */
  function rectaOp(svg, pts) {
    var vs = pts.map(function (p) { return Q.val(p.q); }).concat([0]), lo = Math.min.apply(null, vs), hi = Math.max.apply(null, vs), span = Math.max(hi - lo, 1), st = X.niceStep(span * 1.3);
    var rr = X.recta(svg, { W: 640, H: 170, x0: Math.floor((lo - span * 0.12) / st) * st, x1: Math.ceil((hi + span * 0.12) / st) * st, step: st, lstep: st * 2, y: 95 });
    pts.forEach(function (p, i) { if (p.off) return; var x = rr.sx(Q.val(p.q)), up = i !== 1, dy = i === 2 ? 46 : 22;
      var g = el('g', { class: 'mx-in-ani' }, svg); el('line', { x1: x, x2: x, y1: rr.y + (up ? -8 : 8), y2: rr.y + (up ? -dy : dy + 6), stroke: p.col, 'stroke-width': 1.5 }, g);
      el('circle', { cx: x, cy: rr.y, r: i === 2 ? 8 : 6, fill: p.col, stroke: '#fff', 'stroke-width': 2 }, g);
      el('text', { x: x, y: rr.y + (up ? -dy - 6 : dy + 22), 'text-anchor': 'middle', class: 'mx-lbl', fill: p.col, text: p.et }, g); });
  }

  /* ---------- 2. EJ: una operación ---------- */
  function convTex(s, q) {
    s = String(s).trim(); var m;
    if (/%$/.test(s)) return s.slice(0, -1) + '\\% = ' + Q.tex(q);
    if ((m = /^([+-]?)(\d+) (\d+)\/(\d+)$/.exec(s))) return m[1] + m[2] + '\\tfrac{' + m[3] + '}{' + m[4] + '} = ' + Q.tex(q);
    if (/\./.test(s)) { var k = s.split('.')[1].length, n = Math.round(Q.val(q) * Math.pow(10, k)); return s + ' = \\dfrac{' + n + '}{' + Math.pow(10, k) + '} = ' + Q.tex(q); }
    return null;
  }
  function pasosOp(a, op, b, sa, sb) {
    var p = [], r, A = X.C('x', Q.texp(a)), B = X.C('par', Q.texp(b));
    var ca = convTex(sa, a), cb = convTex(sb, b);
    if (ca || cb) p.push(['A fracción', 'Para operar de forma exacta:' + (ca ? MD(ca) : '') + (cb ? MD(cb) : '')]);
    if (op === '+' || op === '-') {
      var bb = op === '-' ? Q.neg(b) : b;
      if (op === '-') p.push(['Restar es sumar el opuesto', MD(A + ' - ' + B + ' = ' + A + ' + ' + Q.texp(bb))]);
      var L = X.lcm(a[1], bb[1]), na = a[0] * L / a[1], nb = bb[0] * L / bb[1]; r = Q.add(a, bb);
      if (a[1] === bb[1]) p.push(['Denominador común', 'Ya tienen el mismo denominador, ' + a[1] + '.']);
      else p.push(['Mínimo común denominador', 'm.c.m.(' + a[1] + ', ' + bb[1] + ') = <b>' + L + '</b>. Fracciones equivalentes:' + MD(Q.tex(a) + ' = \\dfrac{' + na + '}{' + L + '}\\qquad ' + Q.tex(bb) + ' = \\dfrac{' + nb + '}{' + L + '}')]);
      p.push(['Sumar numeradores', MD('\\dfrac{' + na + '}{' + L + '} + \\dfrac{' + X.par(nb) + '}{' + L + '} = \\dfrac{' + na + ' ' + X.term(nb, '') + '}{' + L + '} = \\dfrac{' + (na + nb) + '}{' + L + '}')]);
      if (Q.F(na + nb, L)[1] !== L) { var g = X.gcd(na + nb, L); p.push(['Simplificar (M.C.D.)', 'M.C.D.(' + Math.abs(na + nb) + ', ' + L + ') = ' + g + ':' + MD('\\dfrac{' + (na + nb) + '\\div ' + g + '}{' + L + '\\div ' + g + '} = ' + Q.tex(r))]); }
    } else if (op === '*') {
      r = Q.mul(a, b); var sg = (a[0] < 0) !== (b[0] < 0);
      p.push(['Ley de los signos', (a[0] === 0 || b[0] === 0) ? 'Un factor es cero: el producto es 0.' : 'Signos ' + (sg ? 'distintos → resultado <b>negativo</b>.' : 'iguales → resultado <b>positivo</b>.')]);
      p.push(['Producto de fracciones', MD(Q.tex(a) + '\\cdot ' + Q.texp(b) + ' = \\dfrac{' + a[0] + '\\cdot ' + X.par(b[0]) + '}{' + a[1] + '\\cdot ' + b[1] + '} = \\dfrac{' + a[0] * b[0] + '}{' + a[1] * b[1] + '}')]);
      if (Q.F(a[0] * b[0], a[1] * b[1])[1] !== a[1] * b[1] || a[0] * b[0] === 0) p.push(['Simplificar (M.C.D.)', MD('\\dfrac{' + a[0] * b[0] + '}{' + a[1] * b[1] + '} = ' + Q.tex(r))]);
    } else {
      var rec = Q.F(b[1], b[0]); r = Q.div(a, b);
      p.push(['Restricción', 'El divisor no es cero (' + M(Q.tex(b) + '\\neq 0') + '), así que la división existe.']);
      p.push(['Multiplicar por el recíproco', 'El recíproco de ' + M(Q.tex(b)) + ' es ' + M(Q.tex(rec)) + ' porque su producto es 1:' + MD(Q.tex(a) + '\\div ' + Q.texp(b) + ' = ' + Q.tex(a) + '\\cdot ' + Q.texp(rec))]);
      p.push(['Ley de los signos', (a[0] === 0) ? 'El dividendo es 0: el cociente es 0.' : 'Signos ' + ((a[0] < 0) !== (rec[0] < 0) ? 'distintos → <b>negativo</b>.' : 'iguales → <b>positivo</b>.')]);
      p.push(['Producto y simplificación', MD('\\dfrac{' + a[0] + '\\cdot ' + X.par(rec[0]) + '}{' + a[1] + '\\cdot ' + rec[1] + '} = \\dfrac{' + a[0] * rec[0] + '}{' + a[1] * rec[1] + '} = ' + Q.tex(r))]);
    }
    var D = X.decimalParts(r[0], r[1]);
    p.push(['Resultado', '<div class="tarjeta tarjeta--ej">' + M(X.C('sol', Q.tex(r))) + (r[1] !== 1 ? ' ≈ ' + M(X.decTex(D)) : '') + (Math.abs(r[0]) > r[1] && r[1] !== 1 ? ' (número mixto: ' + M((r[0] < 0 ? '-' : '') + Math.floor(Math.abs(r[0]) / r[1]) + '\\tfrac{' + (Math.abs(r[0]) % r[1]) + '}{' + r[1] + '}') + ')' : '') + '</div>']);
    return { p: p, r: r };
  }
  function ejOp() {
    X.ejemplo({
      raiz: '#ej-op', id: 'MAT1-U1-T04-EJ01', propuesta: { a: '3/4', op: '+', b: '2/3' },
      validar: function (v) {
        var a = Q.parse(v.a), b = Q.parse(v.b);
        if (!a || !b) return 'Escribe números válidos: enteros (−7), decimales (2.5), fracciones (3/4) o mixtos (1 1/2).';
        if (v.op === '/' && b[0] === 0) return '<b>Restricción:</b> no se puede dividir entre cero. Cambia el número B.';
        if (Math.abs(a[0]) > 1e6 || Math.abs(b[0]) > 1e6 || a[1] > 1e5 || b[1] > 1e5) return 'Usa números más pequeños (hasta 6 cifras).';
        return null;
      },
      preparar: function (v) { var a = Q.parse(v.a), b = Q.parse(v.b), o = pasosOp(a, v.op, b, v.a, v.b); return { a: a, b: b, op: v.op, P: o.p, r: o.r }; },
      resumen: function (v) { return '<div class="mx-cmp">' + M(X.C('x', Q.texp(v.a)) + ' ' + OPS[v.op] + ' ' + X.C('par', Q.texp(v.b)) + ' = ' + X.C('sol', Q.tex(v.r))) + '</div>'; },
      pasos: function (v) { return v.P; },
      dibujar: function (v, i, raiz) { rectaOp($('svg.mx-fig', raiz), [{ q: v.a, col: '#1565C0', et: 'A' }, { q: v.b, col: '#EF6C00', et: 'B' }, { q: v.r, col: '#880E4F', et: 'resultado', off: i >= 0 && i < v.P.length - 1 }]); }
    });
  }

  /* ---------- 3. Evaluador con jerarquía (exacto) ---------- */
  function tokens(s) {
    s = s.replace(/×|·/g, '*').replace(/÷/g, ' / ').replace(/−/g, '-').replace(/,/g, '.');
    var t = [], i = 0, m;
    while (i < s.length) {
      var c = s[i];
      if (c === ' ') { i++; continue; }
      if ((m = /^(\d+)\/(\d+)(?![\d.^])/.exec(s.slice(i))) && !(t.length && t[t.length - 1].t === 'op' && t[t.length - 1].v === '^')) { if (+m[2] === 0) throw 'Hay una fracción con denominador 0.'; t.push({ t: 'num', q: Q.F(+m[1], +m[2]), lit: true }); i += m[0].length; continue; }
      if ((m = /^\d*\.?\d+/.exec(s.slice(i)))) { t.push({ t: 'num', q: Q.parse(m[0]) }); i += m[0].length; continue; }
      if ('+-*/^()'.indexOf(c) >= 0) { t.push({ t: c === '(' || c === ')' ? c : 'op', v: c }); i++; continue; }
      throw 'No reconozco el símbolo «' + c + '».';
    }
    return t;
  }
  function parse(tk) {
    var i = 0;
    function peek() { return tk[i]; }
    function prim() {
      var x = tk[i];
      if (!x) throw 'La expresión está incompleta.';
      if (x.t === 'num') { i++; return { t: 'num', q: x.q }; }
      if (x.t === '(') { i++; var e = expr(); if (!tk[i] || tk[i].t !== ')') throw 'Falta cerrar un paréntesis.'; i++; return { t: 'grp', a: e }; }
      throw 'Hay un operador fuera de lugar.';
    }
    function pot() { var b = prim(); if (peek() && peek().t === 'op' && peek().v === '^') { i++; var e = un(); return { t: 'op', o: '^', a: b, b: e }; } return b; }
    function un() { if (peek() && peek().t === 'op' && peek().v === '-') { i++; return { t: 'neg', a: un() }; } if (peek() && peek().t === 'op' && peek().v === '+') { i++; return un(); } return pot(); }
    function term() { var a = un(); while (peek() && peek().t === 'op' && (peek().v === '*' || peek().v === '/')) { var o = tk[i++].v; a = { t: 'op', o: o, a: a, b: un() }; } return a; }
    function expr() { var a = term(); while (peek() && peek().t === 'op' && (peek().v === '+' || peek().v === '-')) { var o = tk[i++].v; a = { t: 'op', o: o, a: a, b: term() }; } return a; }
    var e = expr(); if (i < tk.length) throw tk[i].t === ')' ? 'Sobra un paréntesis de cierre.' : 'La expresión tiene símbolos de más.'; return e;
  }
  /* normaliza: neg(num) → num; grp(num) → num */
  function norm(n) {
    if (n.t === 'neg') { n.a = norm(n.a); if (n.a.t === 'num') return { t: 'num', q: Q.neg(n.a.q) }; return n; }
    if (n.t === 'grp') { n.a = norm(n.a); if (n.a.t === 'num') return n.a; return n; }
    if (n.t === 'op') { n.a = norm(n.a); n.b = norm(n.b); }
    return n;
  }
  function texN(n, ctx) {
    if (n.t === 'num') { var t = Q.tex(n.q); return n.q[0] < 0 && ctx !== 'izq' && ctx !== 'raiz' ? '\\left(' + t + '\\right)' : (ctx === 'base' && n.q[1] !== 1 ? '\\left(' + t + '\\right)' : t); }
    if (n.t === 'neg') return '-' + texN(n.a, 'neg');
    if (n.t === 'grp') return '\\left(' + texN(n.a, 'raiz') + '\\right)';
    if (n.o === '^') return texN(n.a, 'base') + '^{' + texN(n.b, 'raiz') + '}';
    var izq = texN(n.a, n.o === '+' || n.o === '-' ? (ctx === 'raiz' || ctx === 'izq' ? 'izq' : 'der') : 'der');
    return izq + ' ' + OPS[n.o] + ' ' + texN(n.b, 'der');
  }
  /* Elige la operación que toca según la jerarquía: más adentro de los signos de agrupación, luego potencia,
     luego × ÷ y al final + −; empates de izquierda a derecha. Devuelve el árbol con esa operación aplicada. */
  var PRIO = { '^': 3, '*': 2, '/': 2, '+': 1, '-': 1 };
  function paso1(raiz) {
    var cand = [], pos = 0;
    (function rec(n, padre, k, g) {
      if (n.t === 'num') return;
      if (n.t === 'neg' || n.t === 'grp') return rec(n.a, n, 'a', g + (n.t === 'grp' ? 1 : 0));
      rec(n.a, n, 'a', g); var mi = pos++; rec(n.b, n, 'b', g);
      if (n.a.t === 'num' && n.b.t === 'num') cand.push({ n: n, padre: padre, k: k, g: g, p: PRIO[n.o], pos: mi });
    })(raiz, null, null, 0);
    cand.sort(function (x, y) { return y.g - x.g || y.p - x.p || x.pos - y.pos; });
    var c = cand[0], r = reducir(c.n, c.g > 0);
    if (!c.padre) return { n: r.n, d: r.d };
    c.padre[c.k] = r.n; return { n: raiz, d: r.d };
  }
  function reducir(n, dentro) {
    var a = n.a.q, b = n.b.q, v, nota = '';
    if (n.o === '^') { if (b[1] !== 1) throw 'Usa exponentes enteros.'; if (Math.abs(b[0]) > 12) throw 'Usa exponentes entre −12 y 12.'; if (a[0] === 0 && b[0] <= 0) throw 'La potencia 0 con exponente 0 o negativo no está definida.'; v = Q.pow(a, b[0]); }
    else if (n.o === '*') { v = Q.mul(a, b); if (a[0] < 0 || b[0] < 0) nota = ' · ley de los signos'; }
    else if (n.o === '/') { if (b[0] === 0) throw 'Restricción: hay una división entre cero.'; v = Q.div(a, b); if (a[0] < 0 || b[0] < 0) nota = ' · ley de los signos'; }
    else if (n.o === '+') v = Q.add(a, b); else v = Q.sub(a, b);
    if (Math.abs(v[0]) > 1e12 || v[1] > 1e12) throw 'Los números crecen demasiado; usa valores más pequeños.';
    var op = texN({ t: 'op', o: n.o, a: n.a, b: n.b }, 'raiz') + ' = ' + Q.tex(v);
    return { n: { t: 'num', q: v }, d: { regla: (dentro ? 'Agrupación · ' : '') + NOM[n.o] + nota, op: op } };
  }
  function evaluar(s) {
    var ast = norm(parse(tokens(s))), pasos = [], ini = texN(ast, 'raiz'), k = 0;
    while (ast.t !== 'num' && k++ < 60) { var r = paso1(ast); ast = norm(r.n); pasos.push({ regla: r.d.regla, op: r.d.op, exp: texN(ast, 'raiz') }); }
    return { ini: ini, pasos: pasos, v: ast.q };
  }
  function ejJer() {
    X.ejemplo({
      raiz: '#ej-jer', id: 'MAT1-U1-T04-EJ02', propuesta: { expr: '3/4 + 2*(1/2 - 5/6)^2 - 1' },
      validar: function (v) { if (!v.expr.trim()) return 'Escribe una expresión.'; if (v.expr.length > 80) return 'Escribe una expresión más corta (hasta 80 caracteres).'; try { var e = evaluar(v.expr); if (!e.pasos.length) return 'Escribe al menos una operación.'; } catch (x) { return typeof x === 'string' ? x : 'No pude leer la expresión. Revisa los signos y paréntesis.'; } return null; },
      preparar: function (v) { return evaluar(v.expr); },
      resumen: function (v) { return MD(v.ini + ' = ' + X.C('sol', Q.tex(v.v))); },
      pasos: function (v) {
        var p = [['Expresión', MD(v.ini) + '<small>Orden: agrupación → potencias → × ÷ (izquierda a derecha) → + − (izquierda a derecha).</small>']];
        v.pasos.forEach(function (s, i) { p.push([s.regla, M(X.C('par', s.op)) + MD((i === v.pasos.length - 1 ? '= ' + X.C('sol', s.exp) : '= ' + s.exp))]); });
        if (v.v[1] !== 1) p.push(['Decimal', M(Q.tex(v.v) + ' = ' + X.decTex(X.decimalParts(v.v[0], v.v[1])))]);
        return p;
      }
    });
  }

  /* ---------- 4. Banco ---------- */
  var JERAR = [
    function () { var a = R.int(2, 9), b = R.int(2, 6), c = R.int(2, 6), d = R.int(1, 9); return a + ' + ' + b + '*' + c + ' - ' + d; },
    function () { var a = R.int(10, 30), b = R.int(3, 6), c = R.int(1, 2), d = R.int(2, 3); return a + ' - ' + d + '*(' + b + ' - ' + c + ')^2'; },
    function () { return R.int(1, 5) + '/' + R.pick([2, 3, 4]) + ' + ' + R.int(1, 4) + '/' + R.pick([3, 5]) + ' * ' + R.int(1, 5) + '/' + R.pick([2, 4, 6]); },
    function () { return '(' + R.int(2, 7) + '/' + R.pick([3, 4, 6]) + ' - ' + R.int(1, 3) + '/' + R.pick([2, 4]) + ') / (' + R.int(1, 5) + '/' + R.pick([2, 3]) + ')'; },
    function () { var a = R.int(-9, -2), b = R.int(2, 5), d = R.pick([2, 3, 4]), c = R.int(2, 9) * d; return a + '*' + b + ' + ' + c + ' / ' + d + ' - (' + (-b) + ')'; }];
  var gens = [
    function () { /* una operación con fracciones (plantilla) */
      var op = R.pick(['+', '-', '*', '/']), a, b; do { a = Q.F(R.nz(-9, 9), R.int(2, 9)); b = Q.F(R.int(1, 9), R.int(2, 9)); } while (a[1] === 1 || b[1] === 1); var o = pasosOp(a, op, b, Q.str(a), Q.str(b));
      return { enun: 'Calcula y simplifica: ' + M(Q.texp(a) + ' ' + OPS[op] + ' ' + Q.texp(b)), campos: [{ et: 'Resultado', v: o.r, ph: 'p/q' }], resp: o.p };
    },
    function () { /* secuencia con jerarquía */
      var e = evaluar(R.pick(JERAR)());
      return { enun: 'Calcula respetando la jerarquía de las operaciones: ' + M(e.ini), campos: [{ et: 'Resultado', v: e.v }], resp: e.pasos.map(function (s) { return [s.regla, M(s.op) + ' ⇒ ' + M(s.exp)]; }) };
    },
    function () { /* leyes de los signos */
      var a = R.nz(-12, 12), b = R.nz(-12, 12), c = R.nz(-6, 6), e = evaluar('(' + a + ')*(' + b + ') / (' + c + ')');
      return { enun: 'Aplica las leyes de los signos: ' + M(e.ini), campos: [{ et: 'Resultado', v: e.v }], resp: e.pasos.map(function (s) { return [s.regla, M(s.op)]; }).concat([['Recuerda', 'Signos iguales → positivo; signos distintos → negativo.']]) };
    },
    function () { /* decimales y fracciones mezclados */
      var d = R.pick(['0.5', '0.25', '1.5', '0.75', '2.5']), f = R.pick(['1/3', '2/5', '3/4', '5/6']), op = R.pick(['+', '*']), a = Q.parse(d), b = Q.parse(f), o = pasosOp(a, op, b, d, f);
      return { enun: 'Calcula de forma exacta: ' + M(d + ' ' + OPS[op] + ' ' + Q.tex(b)), campos: [{ et: 'Resultado', v: o.r }], resp: o.p };
    },
    function () { /* problema: fracciones de un listón */
      var L = R.pick([3, 4, 5, 6]), f1 = Q.F(R.int(1, 3), R.pick([4, 8])), f2 = Q.F(R.int(1, 2), R.pick([3, 6])), resto = Q.sub(Q.F(L), Q.add(f1, f2));
      return { enun: 'De un listón de ' + L + ' m se cortan ' + M(Q.tex(f1)) + ' m y luego ' + M(Q.tex(f2)) + ' m. ¿Cuántos metros quedan?', campos: [{ et: 'Metros', v: resto }],
        resp: [['Suma de lo cortado', M(Q.tex(f1) + ' + ' + Q.tex(f2) + ' = ' + Q.tex(Q.add(f1, f2)))], ['Resta del total', M(L + ' - ' + Q.tex(Q.add(f1, f2)) + ' = ' + X.C('sol', Q.tex(resto)) + '\\text{ m} \\approx ' + X.fmt(Q.val(resto), 3) + '\\text{ m}')]] };
    }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labArea, ejOp, ejJer, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  });
})();
