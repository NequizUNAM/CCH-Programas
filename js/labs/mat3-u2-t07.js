/* LABORATORIOS · MAT3-U2-T07 (2.7 Lugares geométricos en el plano cartesiano) · Aprendizaje 10.
   Punto que cumple la condición y deja rastro (animación: y = 2x, mediatriz, equidistantes del origen), mediatriz deducida (EJ),
   puntos a distancia r de un centro (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt;

  function labLG() {
    var raiz = $('#lab-lg'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), lg = 'doble', an = null, A = [-2, -1], B = [4, 3];
    var DEF = {
      doble: { p: function (t) { return [-3 + 6 * t, 2 * (-3 + 6 * t)]; }, txt: 'La ordenada es el doble de la abscisa: ' + M('y = 2x') + '. Todos esos puntos (y solo ellos) forman una recta que pasa por el origen con pendiente 2.' },
      medi: { p: function (t) { var Mm = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], u = [-(B[1] - A[1]), B[0] - A[0]], s = -1.1 + 2.2 * t; return [Mm[0] + s * u[0], Mm[1] + s * u[1]]; }, txt: 'Puntos que están a la misma distancia de ' + M('A') + ' y de ' + M('B') + ': ' + M('PA = PB') + '. Forman la <b>mediatriz</b>: perpendicular a AB por su punto medio.' },
      circ: { p: function (t) { return [4 * Math.cos(2 * Math.PI * t), 4 * Math.sin(2 * Math.PI * t)]; }, txt: 'Puntos a distancia 4 del origen: ' + M('\\sqrt{x^2 + y^2} = 4 \\iff x^2 + y^2 = 16') + '. Forman una <b>circunferencia</b> (unidad 5).' }
    };
    function draw(t) {
      var Cc = X.cart(svg, { W: 640, H: 380, x0: -9, x1: 9, y0: -6.5, y1: 6.5, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true }); X.recorta(Cc); var D = DEF[lg], e = t == null ? 1 : t;
      if (e > 0.005) X.curva(Cc, function (s) { return D.p(s)[0]; }, function (s) { return D.p(s)[1]; }, 0, e, { col: X.COL.sol, w: 3.5, n: 200 });
      var P = D.p(e);
      if (lg === 'medi') { Cc.seg(A[0], A[1], B[0], B[1], { col: X.COL.x, w: 3 }); Cc.pt(A[0], A[1], { label: 'A', col: '#002663' }); Cc.pt(B[0], B[1], { label: 'B', col: '#002663' });
        Cc.seg(P[0], P[1], A[0], A[1], { col: X.COL.par, w: 2, dash: '5 4' }); Cc.seg(P[0], P[1], B[0], B[1], { col: X.COL.y, w: 2, dash: '5 4' });
        var da = Math.hypot(P[0] - A[0], P[1] - A[1]); Cc.txt(P[0], P[1], 'PA = PB ≈ ' + f(da, 2), { dy: -16, col: X.COL.sol }); }
      if (lg === 'circ') { Cc.seg(0, 0, P[0], P[1], { col: X.COL.par, w: 2.5 }); Cc.txt(P[0] / 2, P[1] / 2, 'd = 4', { dy: -10, col: X.COL.par }); }
      if (lg === 'doble') { Cc.seg(P[0], 0, P[0], P[1], { col: X.COL.y, w: 2, dash: '5 4' }); Cc.txt(P[0], P[1], '(' + f(P[0], 1) + ', ' + f(P[1], 1) + ')', { dx: 50, col: X.COL.sol }); }
      Cc.pt(P[0], P[1], { col: X.COL.sol, r: 7 });
      res.innerHTML = '<p class="mb-0">' + D.txt + '</p>'; Util.tex(res);
    }
    $('.sel-lg', raiz).addEventListener('click', function (e) { var b = e.target.closest('[data-lg]'); if (!b) return; lg = b.getAttribute('data-lg'); X.$$('[data-lg]', raiz).forEach(function (x) { var on = x === b; x.classList.toggle('btn-lab--sec', !on); x.setAttribute('aria-pressed', on); }); if (an) an.stop(); an = X.anima(3500, draw); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(3500, draw); });
    draw();
  }

  function ejMedi() {
    X.ejemplo({
      raiz: '#ej-medi', id: 'MAT3-U2-T07-EJ01', propuesta: { ax: '1', ay: '2', bx: '5', by: '4' },
      validar: function (v) { var o = X.nums(v, ['ax', 'ay', 'bx', 'by']); if (!o) return 'Escribe las cuatro coordenadas.'; if (o.ax === o.bx && o.ay === o.by) return 'A y B deben ser distintos.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['ax', 'ay', 'bx', 'by']); o.D = 2 * (o.bx - o.ax); o.E = 2 * (o.by - o.ay); o.F = o.ax * o.ax + o.ay * o.ay - o.bx * o.bx - o.by * o.by; o.R = X.normGen(o.D, o.E, o.F); return o; },
      resumen: function (o) { return MD(C('sol', X.genRectaTex(o.R))); },
      pasos: function (o) { var p = X.pvp, sA = '(x - ' + p(o.ax) + ')^2 + (y - ' + p(o.ay) + ')^2', sB = '(x - ' + p(o.bx) + ')^2 + (y - ' + p(o.by) + ')^2';
        return [['Punto genérico y condición', M('P(x,y):\\ PA = PB')], ['Fórmula de la distancia', M('\\sqrt{' + sA + '} = \\sqrt{' + sB + '}')], ['Eleva al cuadrado', M(sA + ' = ' + sB)],
          ['Desarrolla: x² y y² se cancelan', M(X.terms([[-2 * o.ax, 'x'], [-2 * o.ay, 'y'], [o.ax * o.ax + o.ay * o.ay, '']]) + ' = ' + X.terms([[-2 * o.bx, 'x'], [-2 * o.by, 'y'], [o.bx * o.bx + o.by * o.by, '']]))],
          ['Pasa todo a un lado', M(X.terms([[o.D, 'x'], [o.E, 'y'], [o.F, '']]) + ' = 0')], ['Simplifica', M(C('sol', X.genRectaTex(o.R)))],
          ['Comprueba con el punto medio', M('M\\left(' + X.pv((o.ax + o.bx) / 2) + ',\\ ' + X.pv((o.ay + o.by) / 2) + '\\right)') + ' satisface la ecuación ✔']]; },
      dibujar: function (o, i, raiz) { var A = [o.ax, o.ay], B = [o.bx, o.by], Mm = [(o.ax + o.bx) / 2, (o.ay + o.by) / 2], Cc = X.plano($('svg.mx-fig', raiz), [A, B], { H: 340, marg: 3 });
        Cc.seg(A[0], A[1], B[0], B[1], { col: X.COL.x, w: 3 }); Cc.pt(A[0], A[1], { label: 'A', col: '#002663' }); Cc.pt(B[0], B[1], { label: 'B', col: '#002663' });
        if (i >= 5 || i < 0) { Cc.recta(o.R.A, o.R.B, -o.R.C, { col: X.COL.sol, w: 3.5, anim: i >= 0 }); Cc.pt(Mm[0], Mm[1], { label: 'M', col: X.COL.par }); } }
    });
  }

  function ejEqui() {
    X.ejemplo({
      raiz: '#ej-equi', id: 'MAT3-U2-T07-EJ02', propuesta: { h: '0', k: '0', r: '5', px: '3', py: '4' },
      validar: function (v) { var o = X.nums(v, ['h', 'k', 'r', 'px', 'py']); if (!o) return 'Escribe los cinco números.'; if (o.r <= 0) return '<b>Restricción:</b> la distancia r es positiva.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['h', 'k', 'r', 'px', 'py']); o.d2 = (o.px - o.h) ** 2 + (o.py - o.k) ** 2; o.pert = Math.abs(o.d2 - o.r * o.r) < 1e-9; return o; },
      resumen: function (o) { return MD(C('sol', X.circOrdTex(o.h, o.k, o.r * o.r))) + '<p class="mb-0 tarjeta tarjeta--' + (o.pert ? 'ej' : 'alerta') + '">' + (o.pert ? '✔ El punto pertenece al lugar geométrico.' : '✘ El punto no pertenece: su distancia al centro no es r.') + '</p>'; },
      pasos: function (o) { return [['Condición', M('d(P, C) = ' + f(o.r))], ['Fórmula de la distancia', M('\\sqrt{' + X.sq('x', o.h) + ' + ' + X.sq('y', o.k) + '} = ' + f(o.r))], ['Eleva al cuadrado', M(X.circOrdTex(o.h, o.k, o.r * o.r))],
        ['¿Pertenece P?', 'Sustituye: ' + M('(' + f(o.px) + ' - ' + X.pvp(o.h) + ')^2 + (' + f(o.py) + ' - ' + X.pvp(o.k) + ')^2 = ' + f(o.d2, 4)) + (o.pert ? ' = ' : ' ≠ ') + M(f(o.r * o.r, 4)) + (o.pert ? ' ✔' : ' ✘')]]; },
      dibujar: function (o, i, raiz) { var Cc = X.plano($('svg.mx-fig', raiz), [[o.h - o.r, o.k - o.r], [o.h + o.r, o.k + o.r], [o.px, o.py]], { H: 340, marg: 1 }); if (i >= 2 || i < 0) X.circDibuja(Cc, o.h, o.k, o.r, { anim: i >= 0, etq: false });
        Cc.pt(o.h, o.k, { label: 'C', col: '#002663' }); Cc.seg(o.h, o.k, o.px, o.py, { col: X.COL.par, w: 2, dash: '5 4' }); Cc.pt(o.px, o.py, { label: 'P', col: o.pert ? X.COL.y : X.COL.res, r: 6 }); }
    });
  }

  var gens = [
    function () { var k = R.pick([2, 3, -2, 0.5]); return X.opcion('¿Cuál es la ecuación del lugar de los puntos cuya ordenada es ' + { 2: 'el doble', 3: 'el triple', '-2': 'el doble con signo contrario', 0.5: 'la mitad' }[k] + ' de su abscisa?', M('y = ' + X.terms([[k, 'x']])), [M('x = ' + X.terms([[k, 'y']])), M('y = x + ' + k), M('y = ' + X.terms([[1 / k, 'x']]))], [['Traduce', M('y = ' + X.terms([[k, 'x']]))]]); },
    function () { var a = [R.int(-4, 4), R.int(-4, 4)], b = [a[0] + 2 * R.nz(-3, 3), a[1]]; return { enun: 'La mediatriz del segmento de ' + M(X.ptx(a)) + ' a ' + M(X.ptx(b)) + ' es una recta vertical ' + M('x = c') + '. ¿Cuánto vale c?', campos: [{ et: 'c', v: (a[0] + b[0]) / 2 }], resp: [['Punto medio', 'El segmento es horizontal; la mediatriz es vertical por su punto medio: ' + M('x = ' + (a[0] + b[0]) / 2)]] }; },
    function () { var r = R.pick([[5, 3, 4], [13, 5, 12], [10, 6, 8]]); return X.opcion('¿El punto ' + M('(' + r[1] + ',\\ ' + (-r[2]) + ')') + ' pertenece a ' + M('x^2 + y^2 = ' + r[0] * r[0]) + '?', 'Sí', ['No'], [['Sustituye', M(r[1] * r[1] + ' + ' + r[2] * r[2] + ' = ' + r[0] * r[0]) + ' ✔']]); },
    function () { var r = R.int(2, 9); return { enun: 'Escribe el valor de ' + M('c') + ' en ' + M('x^2 + y^2 = c') + ' para el lugar de los puntos a distancia ' + r + ' del origen.', campos: [{ et: 'c', v: r * r }], resp: [['Eleva al cuadrado', M('\\sqrt{x^2 + y^2} = ' + r + ' \\Rightarrow x^2 + y^2 = ' + r * r)]] }; },
    function () { return X.opcion('Para obtener la ecuación de un lugar geométrico, el primer paso es…', 'Tomar un punto genérico P(x, y) y escribir la condición', ['Dibujar tres puntos y unirlos', 'Suponer que es una recta', 'Elegir la pendiente'], [['Método', 'Punto genérico → condición con fórmulas → simplificar.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labLG, ejMedi, ejEqui, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
