/* LABORATORIOS · MAT3-U2-T06 (2.6 Punto que divide al segmento en una razón dada) · Aprendizajes 8 y 9.
   Recorrido de la razón r (animación), punto de división (EJ), extremo faltante (EJ), vértices desde puntos medios (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, Q = X.Q;
  var qt = function (q) { return Q.tex(q); }, qp = function (q) { return Q.texp(q); };

  function labRazon() {
    var raiz = $('#lab-razon'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), A = [-3, -1], B = [4, 3], an = null, sl;
    function draw(r) {
      var Cc = X.cart(svg, { W: 640, H: 340, x0: -9, x1: 15, y0: -5, y1: 8, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true }); X.recorta(Cc);
      Cc.line(A[0], A[1], B[0], B[1], { col: '#cbd5e1', w: 1.4, dash: '6 5' }); Cc.seg(A[0], A[1], B[0], B[1], { col: X.COL.x, w: 4 });
      var P = [(A[0] + r * B[0]) / (1 + r), (A[1] + r * B[1]) / (1 + r)], ok = isFinite(P[0]) && Math.abs(P[0]) < 60;
      Cc.pt(A[0], A[1], { label: 'P₁', col: '#002663' }); Cc.pt(B[0], B[1], { label: 'P₂', col: '#002663' });
      if (ok) { Cc.seg(A[0], A[1], P[0], P[1], { col: X.COL.par, w: 2.5, dash: r < 0 ? '4 3' : '' }); Cc.pt(P[0], P[1], { col: X.COL.sol, r: 7, label: 'P(' + f(P[0], 2) + ', ' + f(P[1], 2) + ')', dy: 22 }); }
      var tipo = Math.abs(r - 1) < 1e-9 ? 'el <b>punto medio</b>' : r > 0 ? 'un punto <b>interior</b> (más cerca de ' + (r < 1 ? 'P₁' : 'P₂') + ')' : r > -1 ? 'un punto <b>exterior</b> del lado de P₁' : 'un punto <b>exterior</b> del lado de P₂';
      res.innerHTML = '<p class="mb-0">Con ' + M('r = ' + f(r, 2)) + ', P es ' + tipo + ': ' + M('x = \\dfrac{' + A[0] + ' + (' + f(r, 2) + ')(' + B[0] + ')}{1 + (' + f(r, 2) + ')} \\approx ' + f(P[0], 3)) + ', ' + M('y \\approx ' + f(P[1], 3)) + '.' + (Math.abs(r + 1) < 0.06 ? ' Cerca de ' + M('r = -1') + ' el punto se va al infinito (no existe).' : '') + '</p>'; Util.tex(res);
    }
    sl = X.sliders($('.ctl', raiz), [['r', 'Razón r', -3, 6, 0.05, 0.5]], function (v) { if (an) an.stop(); if (Math.abs(v.r + 1) < 0.02) v.r = -1.05; draw(v.r); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(6000, function (t) { draw(-0.6 + 6.6 * t); }); });
  }

  function leeQ(v, ks) { var o = {}; for (var i = 0; i < ks.length; i++) { var q = Q.parse(v[ks[i]]); if (!q) return null; o[ks[i]] = q; } return o; }
  function ejRazon() {
    X.ejemplo({
      raiz: '#ej-razon', id: 'MAT3-U2-T06-EJ01', propuesta: { x1: '-3', y1: '2', x2: '6', y2: '8', r: '1/2' },
      validar: function (v) { var o = leeQ(v, ['x1', 'y1', 'x2', 'y2', 'r']); if (!o) return 'Escribe números (enteros, decimales o fracciones como 1/2).'; if (Q.eq(o.r, [-1, 1])) return '<b>Restricción:</b> r ≠ −1 (el denominador 1 + r sería 0).'; return null; },
      preparar: function (v) { var o = leeQ(v, ['x1', 'y1', 'x2', 'y2', 'r']), d = Q.add([1, 1], o.r); o.x = Q.div(Q.add(o.x1, Q.mul(o.r, o.x2)), d); o.y = Q.div(Q.add(o.y1, Q.mul(o.r, o.y2)), d); o.d = d; return o; },
      resumen: function (o) { return MD(C('sol', 'P\\left(' + qt(o.x) + ',\\ ' + qt(o.y) + '\\right)')); },
      pasos: function (o) { return [['Fórmula', M('x = \\dfrac{x_1 + r\\,x_2}{1 + r},\\quad y = \\dfrac{y_1 + r\\,y_2}{1 + r}')],
        ['Sustituye en x', M('x = \\dfrac{' + qt(o.x1) + ' + ' + qp(o.r) + qp(o.x2) + '}{1 + ' + qp(o.r) + '} = \\dfrac{' + qt(Q.add(o.x1, Q.mul(o.r, o.x2))) + '}{' + qt(o.d) + '} = ' + qt(o.x))],
        ['Sustituye en y', M('y = \\dfrac{' + qt(o.y1) + ' + ' + qp(o.r) + qp(o.y2) + '}{1 + ' + qp(o.r) + '} = \\dfrac{' + qt(Q.add(o.y1, Q.mul(o.r, o.y2))) + '}{' + qt(o.d) + '} = ' + qt(o.y))],
        ['Interpreta', Q.eq(o.r, [1, 1]) ? 'Es el punto medio.' : o.r[0] > 0 ? 'r > 0: P es interior; ' + M('P_1P : PP_2 = ' + Q.str(o.r)) + '.' : 'r < 0: P es exterior al segmento.']]; },
      dibujar: function (o, i, raiz) { var A = [Q.val(o.x1), Q.val(o.y1)], B = [Q.val(o.x2), Q.val(o.y2)], P = [Q.val(o.x), Q.val(o.y)], Cc = X.plano($('svg.mx-fig', raiz), [A, B, P], { H: 320 });
        Cc.line(A[0], A[1], B[0], B[1], { col: '#cbd5e1', dash: '6 5', w: 1.4 }); Cc.seg(A[0], A[1], B[0], B[1], { col: X.COL.x, w: 4 }); Cc.pt(A[0], A[1], { label: 'P₁', col: '#002663' }); Cc.pt(B[0], B[1], { label: 'P₂', col: '#002663' });
        if (i >= 1 || i < 0) Cc.pt(P[0], P[1], { label: 'P', col: X.COL.sol, r: 7, dy: 22 }); }
    });
  }

  function ejExt() {
    X.ejemplo({
      raiz: '#ej-ext', id: 'MAT3-U2-T06-EJ02', propuesta: { x1: '2', y1: '-1', x: '5', y: '3', r: '1' },
      validar: function (v) { var o = leeQ(v, ['x1', 'y1', 'x', 'y', 'r']); if (!o) return 'Escribe números (enteros, decimales o fracciones).'; if (o.r[0] === 0 || Q.eq(o.r, [-1, 1])) return '<b>Restricción:</b> r ≠ 0 y r ≠ −1.'; return null; },
      preparar: function (v) { var o = leeQ(v, ['x1', 'y1', 'x', 'y', 'r']), k = Q.add([1, 1], o.r); o.x2 = Q.div(Q.sub(Q.mul(k, o.x), o.x1), o.r); o.y2 = Q.div(Q.sub(Q.mul(k, o.y), o.y1), o.r); o.k = k; return o; },
      resumen: function (o) { return MD(C('sol', 'P_2\\left(' + qt(o.x2) + ',\\ ' + qt(o.y2) + '\\right)')); },
      pasos: function (o) { return [['Parte de la fórmula', M('x(1 + r) = x_1 + r\\,x_2')], ['Despeja x₂', M('x_2 = \\dfrac{(1 + r)\\,x - x_1}{r}')],
        ['Sustituye', M('x_2 = \\dfrac{' + qp(o.k) + qp(o.x) + ' - ' + qp(o.x1) + '}{' + qt(o.r) + '} = ' + qt(o.x2) + ',\\quad y_2 = \\dfrac{' + qp(o.k) + qp(o.y) + ' - ' + qp(o.y1) + '}{' + qt(o.r) + '} = ' + qt(o.y2))],
        ['Comprueba', 'Con ' + M('P_1') + ', ' + M('P_2') + ' y ' + M('r') + ' vuelves a obtener ' + M('P(' + qt(o.x) + ',\\ ' + qt(o.y) + ')') + ' ✔']]; },
      dibujar: function (o, i, raiz) { var A = [Q.val(o.x1), Q.val(o.y1)], P = [Q.val(o.x), Q.val(o.y)], B = [Q.val(o.x2), Q.val(o.y2)], Cc = X.plano($('svg.mx-fig', raiz), [A, B, P], { H: 320 });
        if (i >= 2 || i < 0) { Cc.seg(A[0], A[1], B[0], B[1], { col: X.COL.x, w: 4 }); Cc.pt(B[0], B[1], { label: 'P₂', col: X.COL.sol, r: 7 }); } else Cc.seg(A[0], A[1], P[0], P[1], { col: X.COL.x, w: 4 });
        Cc.pt(A[0], A[1], { label: 'P₁', col: '#002663' }); Cc.pt(P[0], P[1], { label: 'P', col: X.COL.par }); }
    });
  }

  function ejMedios() {
    X.ejemplo({
      raiz: '#ej-medios', id: 'MAT3-U2-T06-EJ03', propuesta: { m1x: '2', m1y: '3', m2x: '4', m2y: '0', m3x: '0', m3y: '-1' },
      validar: function (v) { var o = leeQ(v, ['m1x', 'm1y', 'm2x', 'm2y', 'm3x', 'm3y']); if (!o) return 'Escribe las seis coordenadas.'; var a = Q.val, ar = (a(o.m2x) - a(o.m1x)) * (a(o.m3y) - a(o.m1y)) - (a(o.m3x) - a(o.m1x)) * (a(o.m2y) - a(o.m1y)); if (Math.abs(ar) < 1e-12) return '<b>Restricción:</b> los puntos medios no pueden estar alineados.'; return null; },
      preparar: function (v) { var o = leeQ(v, ['m1x', 'm1y', 'm2x', 'm2y', 'm3x', 'm3y']), s = function (p, q, r) { return Q.sub(Q.add(p, q), r); };
        o.A = [s(o.m1x, o.m3x, o.m2x), s(o.m1y, o.m3y, o.m2y)]; o.B = [s(o.m1x, o.m2x, o.m3x), s(o.m1y, o.m2y, o.m3y)]; o.C = [s(o.m2x, o.m3x, o.m1x), s(o.m2y, o.m3y, o.m1y)]; return o; },
      resumen: function (o) { var p = function (P) { return '(' + qt(P[0]) + ',\\ ' + qt(P[1]) + ')'; }; return MD(C('sol', 'A' + p(o.A) + ',\\quad B' + p(o.B) + ',\\quad C' + p(o.C))); },
      pasos: function (o) { var p = function (P) { return '(' + qt(P[0]) + ',\\ ' + qt(P[1]) + ')'; };
        return [['Punto medio de cada lado', M('M_1 = \\tfrac{A + B}{2},\\ M_2 = \\tfrac{B + C}{2},\\ M_3 = \\tfrac{C + A}{2}')], ['Suma y resta las ecuaciones', M('A = M_1 + M_3 - M_2,\\quad B = M_1 + M_2 - M_3,\\quad C = M_2 + M_3 - M_1')],
          ['Vértice A', M('A = ' + p(o.A))], ['Vértice B', M('B = ' + p(o.B))], ['Vértice C', M('C = ' + p(o.C))], ['Comprueba', 'El punto medio de ' + M('A') + ' y ' + M('B') + ' es ' + M('\\left(' + qt(Q.div(Q.add(o.A[0], o.B[0]), [2, 1])) + ',\\ ' + qt(Q.div(Q.add(o.A[1], o.B[1]), [2, 1])) + '\\right) = M_1') + ' ✔']]; },
      dibujar: function (o, i, raiz) { var v = function (P) { return [Q.val(P[0]), Q.val(P[1])]; }, A = v(o.A), B = v(o.B), Cc0 = v(o.C), Ms = [[Q.val(o.m1x), Q.val(o.m1y)], [Q.val(o.m2x), Q.val(o.m2y)], [Q.val(o.m3x), Q.val(o.m3y)]], Cc = X.plano($('svg.mx-fig', raiz), [A, B, Cc0], { H: 340 });
        Cc.poly(Ms, { col: X.COL.par, fill: 'rgba(239,108,0,.15)' }); Ms.forEach(function (m, k) { Cc.pt(m[0], m[1], { label: 'M' + (k + 1), col: X.COL.par }); });
        var n = i < 0 ? 3 : Math.max(0, i - 1); if (n >= 3) Cc.poly([A, B, Cc0], { col: X.COL.x, fill: 'rgba(21,101,192,.08)' }); [['A', A], ['B', B], ['C', Cc0]].slice(0, n).forEach(function (q) { Cc.pt(q[1][0], q[1][1], { label: q[0], col: X.COL.sol, r: 6 }); }); }
    });
  }

  var gens = [
    function () { var a = [R.int(-6, 6), R.int(-6, 6)], b = [a[0] + 2 * R.int(-4, 4), a[1] + 2 * R.int(-4, 4)]; return { enun: 'Punto medio entre ' + M(X.ptx(a)) + ' y ' + M(X.ptx(b)) + '.', campos: [{ et: 'x', v: (a[0] + b[0]) / 2 }, { et: 'y', v: (a[1] + b[1]) / 2 }], resp: [['Promedios', M('\\left(\\dfrac{' + a[0] + ' + ' + X.pvp(b[0]) + '}{2},\\ \\dfrac{' + a[1] + ' + ' + X.pvp(b[1]) + '}{2}\\right) = (' + (a[0] + b[0]) / 2 + ',\\ ' + (a[1] + b[1]) / 2 + ')')]] }; },
    function () { var r = R.pick([2, 3, [1, 2], [1, 3]]), rq = Array.isArray(r) ? Q.F(r[0], r[1]) : [r, 1], a = [R.int(-5, 5), R.int(-5, 5)], b = [R.int(-5, 5), R.int(-5, 5)], d = Q.add([1, 1], rq), x = Q.div(Q.add([a[0], 1], Q.mul(rq, [b[0], 1])), d), y = Q.div(Q.add([a[1], 1], Q.mul(rq, [b[1], 1])), d);
      return { enun: 'Halla el punto que divide el segmento de ' + M(X.ptx(a)) + ' a ' + M(X.ptx(b)) + ' en la razón ' + M('r = ' + Q.tex(rq)) + '.', campos: [{ et: 'x', v: x }, { et: 'y', v: y }], resp: [['Fórmula', M('x = \\dfrac{' + a[0] + ' + ' + Q.texp(rq) + '(' + b[0] + ')}{1 + ' + Q.texp(rq) + '} = ' + Q.tex(x) + ',\\ y = ' + Q.tex(y))]] }; },
    function () { var a = [R.int(-5, 5), R.int(-5, 5)], m = [R.int(-5, 5), R.int(-5, 5)]; return { enun: 'Un extremo es ' + M(X.ptx(a)) + ' y el punto medio ' + M(X.ptx(m)) + '. ¿Cuál es el otro extremo?', campos: [{ et: 'x', v: 2 * m[0] - a[0] }, { et: 'y', v: 2 * m[1] - a[1] }], resp: [['r = 1', M('x_2 = 2x_m - x_1 = ' + (2 * m[0] - a[0]) + ',\\ y_2 = ' + (2 * m[1] - a[1]))]] }; },
    function () { var r = R.pick([-3, -2, -0.5, 0.25, 1, 4]), ok = r === 1 ? 'Punto medio' : r > 0 ? 'Interior' : 'Exterior'; return X.opcion('Si ' + M('r = ' + X.vtex(r)) + ', el punto de división es…', ok, ['Interior', 'Exterior', 'Punto medio'], [['Signo de r', 'r > 0 interior (r = 1 punto medio); r < 0 exterior.']]); },
    function () { var a = [0, 0], b = [R.int(2, 9) * 3, R.int(1, 6) * 3]; return { enun: 'Divide el segmento de ' + M('(0,0)') + ' a ' + M(X.ptx(b)) + ' en tres partes iguales. ¿Cuál es el punto de trisección más cercano al origen?', campos: [{ et: 'x', v: b[0] / 3 }, { et: 'y', v: b[1] / 3 }], resp: [['r = 1/2', 'Ese punto cumple ' + M('P_1P : PP_2 = 1 : 2') + ': ' + M('(' + b[0] / 3 + ',\\ ' + b[1] / 3 + ')')]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labRazon, ejRazon, ejExt, ejMedios, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
