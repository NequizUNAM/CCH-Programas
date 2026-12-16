/* LABORATORIOS · MAT2-U1-T02 (1.2 Resolución por transposición de términos) · Aprendizajes 2 y 3.
   Cruces parábola–recta (animación), transposición paso a paso (EJ), interpretación en contexto (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C;

  /* √(n/d) exacta o simplificada */
  function sqrtQ(k) {
    var n = k[0], d = k[1], s = X.sqrtS(n * d);
    if (s[1] === 1) return { exacta: true, q: Q.F(s[0], d), tex: Q.tex(Q.F(s[0], d)) };
    var g = X.gcd(s[0], d), num = (s[0] / g === 1 ? '' : s[0] / g) + '\\sqrt{' + s[1] + '}', den = d / g;
    return { exacta: false, tex: den === 1 ? num : '\\dfrac{' + num + '}{' + den + '}', val: Math.sqrt(n / d) };
  }
  function eqTex(a, p, q, r) {
    var at = Q.tex(a), lead = at === '1' ? '' : at === '-1' ? '-' : at;
    var base = p[0] === 0 ? 'x^2' : '\\left(x ' + (p[0] > 0 ? '+ ' : '- ') + Q.tex([Math.abs(p[0]), p[1]]) + '\\right)^2';
    return lead + base + (q[0] === 0 ? '' : (q[0] > 0 ? ' + ' : ' - ') + Q.tex([Math.abs(q[0]), q[1]])) + ' = ' + Q.tex(r);
  }
  function resuelve(a, p, q, r) {
    var k = Q.div(Q.sub(r, q), a), o = { a: a, p: p, q: q, r: r, k: k };
    if (k[0] < 0) { o.tipo = 'ninguna'; return o; }
    if (k[0] === 0) { o.tipo = 'doble'; o.x = [Q.neg(p)]; return o; }
    var s = sqrtQ(k); o.s = s; o.tipo = 'dos';
    if (s.exacta) { o.x = [Q.add(Q.neg(p), s.q), Q.sub(Q.neg(p), s.q)]; o.t = o.x.map(Q.tex); }
    else { var mp = p[0] === 0 ? '' : Q.tex(Q.neg(p)) + ' '; o.t = [mp + (mp ? '+ ' : '') + s.tex, mp + '- ' + s.tex]; o.xv = [-Q.val(p) + s.val, -Q.val(p) - s.val]; }
    return o;
  }
  function vals(o) { return o.x ? o.x.map(Q.val) : o.xv || []; }

  function labTrans() {
    var raiz = $('#lab-trans'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['a', 'a', -10, 10, 0.5, 1], ['p', 'p', -10, 10, 1, -1], ['q', 'q', -10, 10, 1, -2], ['r', 'r', -10, 12, 1, 7]], function (v) {
      var Cc = X.cart(svg, { W: 640, H: 320, x0: -10, x1: 10, y0: -10, y1: 14, step: 1, ystep: 2, lstep: 2, lystep: 4 });
      if (v.a === 0) { res.innerHTML = '<p class="tarjeta tarjeta--alerta mb-0">Con ' + M('a = 0') + ' no hay término cuadrático.</p>'; Util.tex(res); return; }
      Cc.plot(function (x) { return v.a * (x + v.p) * (x + v.p) + v.q; }, { col: X.COL.y });
      Cc.hline(v.r, { col: X.COL.par, dash: '', w: 2.4 }); Cc.txt(8.5, v.r, 'y = ' + v.r, { dy: -8, col: X.COL.par });
      var o = resuelve(Q.parse(String(v.a)), Q.F(v.p), Q.F(v.q), Q.F(v.r)), xs = vals(o);
      xs.forEach(function (x, i) { Cc.vline(x, { col: X.COL.x }); Cc.pt(x, v.r, { col: X.COL.sol, label: 'x = ' + X.fmt(x, 3), dy: i ? 20 : -10 }); });
      res.innerHTML = MD('\\begin{aligned}' + eqTex(o.a, o.p, o.q, o.r) + '\\\\ ' + (v.p ? '(x ' + X.term(v.p, '') + ')^2' : 'x^2') + ' &= \\dfrac{' + v.r + ' - (' + v.q + ')}{' + X.fmt(v.a) + '} = ' + Q.tex(o.k) + '\\end{aligned}')
        + '<p class="mb-0">' + (o.tipo === 'ninguna' ? '✘ ' + M(Q.tex(o.k) + ' < 0') + ': ningún número al cuadrado es negativo; la parábola y la recta <b>no se cortan</b>.' : o.tipo === 'doble' ? 'Una solución: ' + M(C('sol', 'x = ' + Q.tex(o.x[0]))) + ' (la recta toca el vértice).' : 'Dos soluciones: ' + M(C('sol', 'x = ' + o.t[0])) + ' y ' + M(C('sol', 'x = ' + o.t[1])) + ': los dos cruces.') + '</p>';
      Util.tex(res);
    });
  }

  function ejTrans() {
    X.ejemplo({
      raiz: '#ej-trans', id: 'MAT2-U1-T02-EJ01', propuesta: { a: '2', p: '-1', q: '3', r: '21' },
      validar: function (v) { var k = ['a', 'p', 'q', 'r'].map(function (c) { return Q.parse(v[c]); }); if (k.some(function (z) { return !z; })) return 'Escribe números (enteros, decimales o fracciones).'; if (k[0][0] === 0) return '<b>Restricción:</b> ' + 'a no puede ser 0 (no habría término cuadrático).'; if (k.some(function (z) { return Math.abs(Q.val(z)) > 1e4 || z[1] > 1000; })) return 'Usa números más pequeños.'; return null; },
      preparar: function (v) { return resuelve(Q.parse(v.a), Q.parse(v.p), Q.parse(v.q), Q.parse(v.r)); },
      resumen: function (o) { return MD(o.tipo === 'ninguna' ? '\\text{Sin solución real}' : o.tipo === 'doble' ? C('sol', 'x = ' + Q.tex(o.x[0])) : C('sol', 'x_1 = ' + o.t[0] + ',\\quad x_2 = ' + o.t[1])); },
      pasos: function (o) {
        var sq = o.p[0] === 0 ? 'x^2' : '\\left(x ' + (o.p[0] > 0 ? '+ ' : '- ') + Q.tex([Math.abs(o.p[0]), o.p[1]]) + '\\right)', sq2 = o.p[0] === 0 ? 'x^2' : sq + '^2', at = Q.tex(o.a), S = [];
        S.push(['Ecuación', MD(eqTex(o.a, o.p, o.q, o.r))]);
        if (o.q[0] !== 0) S.push(['Inverso aditivo: resta ' + M(Q.tex(o.q)) + ' en ambos lados', MD((at === '1' ? '' : at === '-1' ? '-' : at) + sq2 + ' = ' + Q.tex(o.r) + ' - \\left(' + Q.tex(o.q) + '\\right) = ' + Q.tex(Q.sub(o.r, o.q)))]);
        if (at !== '1') S.push(['Inverso multiplicativo: divide entre ' + M(at), MD(sq2 + ' = \\dfrac{' + Q.tex(Q.sub(o.r, o.q)) + '}{' + at + '} = ' + C('par', Q.tex(o.k)))]);
        if (o.tipo === 'ninguna') { S.push(['¿Se puede sacar raíz?', '<div class="tarjeta tarjeta--alerta">' + M(sq2 + ' = ' + Q.tex(o.k) + ' < 0') + ': el cuadrado de un número real nunca es negativo. <b>No hay solución real.</b></div>']); return S; }
        if (o.tipo === 'doble') { S.push(['Raíz de cero', M(sq + ' = 0') + ' → una sola solución: ' + M(C('sol', 'x = ' + Q.tex(o.x[0]))) + '.']); return S; }
        S.push(['Propiedad de la raíz cuadrada (±)', MD(o.p[0] === 0 ? 'x = \\pm\\sqrt{' + Q.tex(o.k) + '} = \\pm ' + o.s.tex : sq + ' = \\pm\\sqrt{' + Q.tex(o.k) + '} = \\pm ' + o.s.tex)]);
        if (o.p[0] !== 0) S.push(['Despeja x (inverso aditivo)', MD('x = ' + Q.tex(Q.neg(o.p)) + ' \\pm ' + o.s.tex)]);
        S.push(['Soluciones', MD(C('sol', 'x_1 = ' + o.t[0]) + ',\\qquad ' + C('sol', 'x_2 = ' + o.t[1])) + (o.s.exacta ? '' : '<small>' + M('x_1 \\approx ' + X.fmt(o.xv[0], 4) + ',\\ x_2 \\approx ' + X.fmt(o.xv[1], 4)) + '</small>')]);
        var x1 = vals(o)[0], chk = Q.val(o.a) * Math.pow(x1 + Q.val(o.p), 2) + Q.val(o.q);
        S.push(['Comprobación', 'Con ' + M('x_1') + ': ' + M(at + '\\left(' + X.fmt(x1, 4) + ' ' + X.term(Q.val(o.p), '') + '\\right)^2 ' + X.term(Q.val(o.q), '') + ' \\approx ' + X.fmt(chk, 3)) + ' ✔ (igual a ' + M(Q.tex(o.r)) + ').']);
        return S;
      },
      dibujar: function (o, i, raiz) {
        var a = Q.val(o.a), p = Q.val(o.p), q = Q.val(o.q), r = Q.val(o.r), h = -p, span = Math.max(4, vals(o).reduce(function (m, x) { return Math.max(m, Math.abs(x - h)); }, 0) * 1.4);
        var ys = [q, r, a * span * span + q], y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), pad = (y1 - y0) * 0.12 + 1;
        var Cc = X.cart($('svg.mx-fig', raiz), { W: 640, H: 280, x0: Math.min(h - span, -1), x1: Math.max(h + span, 1), y0: Math.min(y0 - pad, -1), y1: Math.max(y1 + pad, 1) });
        var pa = Cc.plot(function (x) { return a * (x + p) * (x + p) + q; }, { col: X.COL.y }); if (i < 0) X.animatePath(pa, 1000);
        Cc.hline(r, { col: X.COL.par, dash: '', w: 2.2 }); vals(o).forEach(function (x) { Cc.pt(x, r, { col: X.COL.sol, label: X.fmt(x, 3) }); });
      }
    });
  }

  function ejCtx() {
    X.ejemplo({
      raiz: '#ej-ctx', id: 'MAT2-U1-T02-EJ02', propuesta: { tipo: 'caida', d1: '44.1', d2: '0' },
      validar: function (v) { var a = X.parseNum(v.d1), b = X.parseNum(v.d2); if (a === null || a <= 0) return '<b>Restricción:</b> el dato 1 debe ser un número positivo.'; if (v.tipo === 'interes' && (b === null || b <= 0)) return '<b>Restricción:</b> el monto final M debe ser positivo.'; return null; },
      preparar: function (v) { return { tipo: v.tipo, a: X.parseNum(v.d1), b: X.parseNum(v.d2) }; },
      pasos: function (o) {
        var a = o.a, b = o.b, f = X.fmt;
        if (o.tipo === 'caida') { var t = Math.sqrt(a / 4.9);
          return [['Modelo', MD('4.9\\,' + C('x', 't') + '^2 = ' + C('par', f(a)))], ['Inverso multiplicativo', MD('t^2 = \\dfrac{' + f(a) + '}{4.9} = ' + f(a / 4.9, 4))], ['Raíz cuadrada (±)', MD('t = \\pm\\sqrt{' + f(a / 4.9, 4) + '} \\approx \\pm ' + f(t, 3))],
            ['Interpreta', '<div class="tarjeta tarjeta--ej">' + M('t \\approx -' + f(t, 3)) + ' sería un instante <b>antes</b> de soltar la piedra: se descarta. Tarda ' + M(C('sol', 't \\approx ' + f(t, 3) + '\\text{ s}')) + '.</div>']]; }
        if (o.tipo === 'cuadro') { var l = Math.sqrt(a);
          return [['Modelo', MD(C('x', '\\ell') + '^2 = ' + C('par', f(a)))], ['Raíz cuadrada (±)', MD('\\ell = \\pm\\sqrt{' + f(a) + '} ' + (Number.isInteger(l) ? '= \\pm ' + l : '\\approx \\pm ' + f(l, 3)))],
            ['Interpreta', '<div class="tarjeta tarjeta--ej">Un lado no mide una cantidad negativa: ' + M(C('sol', '\\ell ' + (Number.isInteger(l) ? '= ' : '\\approx ') + f(l, 3) + '\\text{ m}')) + '. Perímetro: ' + M('4\\ell \\approx ' + f(4 * l, 2)) + ' m.</div>']]; }
        if (o.tipo === 'circulo') { var r = Math.sqrt(a / Math.PI);
          return [['Modelo', MD('\\pi ' + C('x', 'r') + '^2 = ' + C('par', f(a)))], ['Divide entre π', MD('r^2 = \\dfrac{' + f(a) + '}{\\pi} \\approx ' + f(a / Math.PI, 4))], ['Raíz cuadrada (±)', MD('r \\approx \\pm ' + f(r, 3))],
            ['Interpreta', '<div class="tarjeta tarjeta--ej">El radio es positivo: ' + M(C('sol', 'r \\approx ' + f(r, 2) + '\\text{ cm}')) + ' (diámetro ' + M('\\approx ' + f(2 * r, 2)) + ' cm).</div>']]; }
        var k = b / a, s = Math.sqrt(k);
        return [['Modelo (2 años)', MD(C('par', f(a)) + '(1 + ' + C('x', 'i') + ')^2 = ' + C('par', f(b)))], ['Divide entre C', MD('(1 + i)^2 = \\dfrac{' + f(b) + '}{' + f(a) + '} = ' + f(k, 6))], ['Raíz cuadrada (±)', MD('1 + i = \\pm ' + f(s, 6))],
          ['Despeja', MD('i_1 = ' + f(s, 6) + ' - 1 = ' + f(s - 1, 6) + ',\\qquad i_2 = -' + f(s, 6) + ' - 1 = ' + f(-s - 1, 6))],
          ['Interpreta', '<div class="tarjeta tarjeta--' + (s > 1 ? 'ej' : 'alerta') + '">' + M('i_2 < -1') + ' significaría perder más que todo el dinero: se descarta. La tasa anual es ' + M(C('sol', 'i \\approx ' + f((s - 1) * 100, 3) + '\\%')) + (s < 1 ? ' (negativa: hubo pérdida).' : '.') + '</div>']];
      }
    });
  }

  function tipos() { X.porTipo('#ej-ctx', { caida: { d1: '44.1', d2: '0' }, cuadro: { d1: '900', d2: '0' }, circulo: { d1: '706.86', d2: '0' }, interes: { d1: '10000', d2: '12100' } }); }

  var gens = [
    function () { var r = R.int(2, 15); return { enun: 'Resuelve ' + M('x^2 = ' + r * r) + '.', campos: [{ et: 'x₁ (mayor)', v: r }, { et: 'x₂ (menor)', v: -r }], resp: [['Raíz cuadrada (±)', M('x = \\pm\\sqrt{' + r * r + '} = \\pm ' + r)]] }; },
    function () { var a = R.int(2, 5), r = R.int(1, 9), b = R.int(-20, 20) || 5, d = a * r * r + b; return { enun: 'Resuelve ' + M(a + 'x^2 ' + X.term(b, '') + ' = ' + d) + '.', campos: [{ et: 'x₁ (mayor)', v: r }, { et: 'x₂ (menor)', v: -r }], resp: [['Resta ' + b, M(a + 'x^2 = ' + (d - b))], ['Divide entre ' + a, M('x^2 = ' + r * r)], ['Raíz (±)', M('x = \\pm ' + r)]] }; },
    function () { var h = R.int(-7, 7) || 3, r = R.int(1, 8); return { enun: 'Resuelve ' + M('(x ' + X.term(-h, '') + ')^2 = ' + r * r) + '.', campos: [{ et: 'x₁ (mayor)', v: h + r }, { et: 'x₂ (menor)', v: h - r }], resp: [['Raíz (±)', M('x ' + X.term(-h, '') + ' = \\pm ' + r)], ['Despeja', M('x = ' + h + ' \\pm ' + r) + ': ' + M(C('sol', (h + r) + '\\ \\text{y}\\ ' + (h - r)))]] }; },
    function () { var k = R.int(2, 12); return X.opcion('¿Cuántas soluciones reales tiene ' + M('x^2 + ' + k + ' = 0') + '?', 'Ninguna', ['Ninguna', 'Una', 'Dos'], [['Transposición', M('x^2 = -' + k)], ['Criterio', 'Ningún número real al cuadrado da un negativo.']]); },
    function () { var m = R.int(2, 9); return X.opcion('Al resolver ' + M('x^2 = ' + m + 'x') + ', un alumno divide entre ' + M('x') + ' y obtiene ' + M('x = ' + m) + '. ¿Qué pasó?', 'Perdió la solución x = 0', ['Perdió la solución x = 0', 'Es correcto, solo hay una solución', 'Debió obtener x = −' + m, 'No tiene solución'], [['Correcto', M('x^2 - ' + m + 'x = 0 \\Rightarrow x(x - ' + m + ') = 0') + ' → ' + M('x = 0') + ' o ' + M('x = ' + m) + '.'], ['Regla', 'Nunca dividas entre una expresión que puede valer cero.']]); },
    function () { var H = R.pick([19.6, 44.1, 78.4, 122.5]), t = Math.sqrt(H / 4.9); return { enun: 'Una piedra se suelta desde ' + H + ' m (' + M('d = 4.9t^2') + '). ¿En cuántos segundos llega al suelo?', campos: [{ et: 't (s)', v: t, tol: 0.01 }], resp: [['Modelo', M('4.9t^2 = ' + H + '\\Rightarrow t^2 = ' + X.fmt(H / 4.9))], ['Raíz', M('t = \\pm ' + X.fmt(t))], ['Interpreta', 'Se descarta el tiempo negativo: ' + M(C('sol', 't = ' + X.fmt(t) + '\\text{ s}')) + '.']] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labTrans, ejTrans, tipos, ejCtx, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  });
})();
