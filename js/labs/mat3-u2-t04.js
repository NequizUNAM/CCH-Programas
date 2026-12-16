/* LABORATORIOS · MAT3-U2-T04 (2.4 Ángulo de inclinación y pendiente) · Aprendizaje 6.
   Segmento con extremos arrastrables, Δx, Δy, α y m (lab), pendiente y ángulo (EJ), rampas frente a la norma (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, T = X.T, Q = X.Q;
  var VEN = { W: 640, H: 380, x0: -7, x1: 9, y0: -5, y1: 7, step: 1, ystep: 1, eq: true };
  function pendInfo(A, B) { var dx = B[0] - A[0], dy = B[1] - A[1], m = dx === 0 ? null : dy / dx, q = dx === 0 ? null : X.toFrac(m, 1000); return { dx: dx, dy: dy, m: m, mt: q ? Q.tex(q) : (m === null ? '' : f(m, 4)), a: X.incl(m) }; }
  function arcoIncl(Cc, P, a, r) { X.curva(Cc, function (t) { return P[0] + r * Math.cos(t); }, function (t) { return P[1] + r * Math.sin(t); }, 0, T.rad(a), { col: X.COL.par, w: 3, n: 40 }); Cc.seg(P[0], P[1], P[0] + r * 2, P[1], { col: '#94a3b8', dash: '4 4', w: 1.4 }); }

  function labPend() {
    var raiz = $('#lab-pend'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), A = [-3, -1], B = [4, 3];
    function draw() {
      var Cc = X.cart(svg, VEN); X.recorta(Cc); var p = pendInfo(A, B);
      Cc.line(A[0], A[1], B[0], B[1], { col: '#cbd5e1', w: 1.6, dash: '6 5' });
      var L = A[1] <= B[1] ? A : B; /* cruce con el eje x para medir α como en la recta */
      if (p.dx !== 0) { Cc.seg(A[0], A[1], B[0], A[1], { col: X.COL.x, w: 3 }); Cc.seg(B[0], A[1], B[0], B[1], { col: X.COL.y, w: 3 }); Cc.txt((A[0] + B[0]) / 2, A[1], 'Δx = ' + p.dx, { dy: p.dy >= 0 ? 20 : -10, col: X.COL.x }); Cc.txt(B[0], (A[1] + B[1]) / 2, 'Δy = ' + p.dy, { dx: p.dx > 0 ? 40 : -40, col: X.COL.y }); }
      arcoIncl(Cc, L, p.a, 1.3); Cc.txt(L[0] + 1.9 * Math.cos(T.rad(p.a / 2)), L[1] + 1.9 * Math.sin(T.rad(p.a / 2)), 'α', { col: X.COL.par });
      Cc.seg(A[0], A[1], B[0], B[1], { col: X.COL.sol, w: 4 });
      Cc.drag(A[0], A[1], function (x, y) { if (x === B[0] && y === B[1]) return false; A = [x, y]; setTimeout(draw, 0); }, { label: 'P₁', col: '#002663', aria: 'Punto P1 movible' });
      Cc.drag(B[0], B[1], function (x, y) { if (x === A[0] && y === A[1]) return false; B = [x, y]; setTimeout(draw, 0); }, { label: 'P₂', col: '#002663', aria: 'Punto P2 movible' });
      if (p.dx !== 0) X.fracSvg(Cc, [470, 40], 'm =', 'Δy', 'Δx', '= ' + f(p.m, 3), { col: X.COL.sol });
      res.innerHTML = '<p class="mb-0">' + (p.dx === 0 ? 'Segmento <b>vertical</b>: ' + M('\\Delta x = 0') + ', la pendiente no está definida y ' + M('\\alpha = 90^\\circ') + '.' :
        M('m = \\dfrac{' + p.dy + '}{' + p.dx + '} = ' + p.mt) + ' y ' + M('\\alpha = ' + (p.m >= 0 ? '\\tan^{-1}(' + p.mt + ')' : '180^\\circ + \\tan^{-1}(' + p.mt + ')') + ' \\approx ' + X.gtex(p.a)) + '. ' + (p.m > 0 ? 'Sube de izquierda a derecha.' : p.m < 0 ? 'Baja de izquierda a derecha (α obtuso).' : 'Horizontal.')) + '</p>'; Util.tex(res);
    }
    draw();
  }

  function ejPend() {
    X.ejemplo({
      raiz: '#ej-pend', id: 'MAT3-U2-T04-EJ01', propuesta: { x1: '-1', y1: '4', x2: '5', y2: '-2' },
      validar: function (v) { var o = X.nums(v, ['x1', 'y1', 'x2', 'y2']); if (!o) return 'Escribe las cuatro coordenadas.'; if (o.x1 === o.x2 && o.y1 === o.y2) return 'Los puntos deben ser distintos.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['x1', 'y1', 'x2', 'y2']); o.p = pendInfo([o.x1, o.y1], [o.x2, o.y2]); return o; },
      resumen: function (o) { return MD(C('sol', o.p.m === null ? 'm\\ \\text{no definida},\\quad \\alpha = 90^\\circ' : 'm = ' + o.p.mt + ',\\quad \\alpha \\approx ' + X.gtex(o.p.a) + ' = ' + X.gmsTex(o.p.a))); },
      pasos: function (o) { var p = o.p, s = [['Fórmula', M('m = \\dfrac{y_2 - y_1}{x_2 - x_1}')], ['Sustituye', M('m = \\dfrac{' + f(o.y2) + ' - ' + X.pvp(o.y1) + '}{' + f(o.x2) + ' - ' + X.pvp(o.x1) + '} = \\dfrac{' + f(p.dy) + '}{' + f(p.dx) + '}')]];
        if (p.m === null) return s.concat([['Denominador cero', 'El segmento es vertical: la pendiente no está definida y ' + M('\\alpha = 90^\\circ') + '.']]);
        s.push(['Simplifica', M('m = ' + p.mt)]); s.push(['Ángulo de inclinación', p.m >= 0 ? M('\\alpha = \\tan^{-1}(' + p.mt + ') \\approx ' + X.gtex(p.a)) : M('\\tan^{-1}(' + p.mt + ') \\approx ' + X.gtex(p.a - 180)) + '; como ' + M('m < 0') + ', ' + M('\\alpha = 180^\\circ + (' + X.gtex(p.a - 180) + ') \\approx ' + X.gtex(p.a))]);
        s.push(['Comprueba', M('\\tan ' + X.gtex(p.a) + ' \\approx ' + f(T.tan(p.a), 4)) + ' = m ✔']); return s; },
      dibujar: function (o, i, raiz) { var A = [o.x1, o.y1], B = [o.x2, o.y2], Cc = X.plano($('svg.mx-fig', raiz), [A, B], { H: 340 }); Cc.line(A[0], A[1], B[0], B[1], { col: '#cbd5e1', w: 1.5, dash: '6 5' });
        if (o.p.dx !== 0) { Cc.seg(A[0], A[1], B[0], A[1], { col: X.COL.x, w: 3 }); Cc.seg(B[0], A[1], B[0], B[1], { col: X.COL.y, w: 3 }); }
        if (i >= 3 || i < 0) arcoIncl(Cc, A[1] <= B[1] ? A : B, o.p.a, 0.9); Cc.seg(A[0], A[1], B[0], B[1], { col: X.COL.sol, w: 4 }); Cc.pt(A[0], A[1], { label: 'P₁', col: '#002663' }); Cc.pt(B[0], B[1], { label: 'P₂', col: '#002663' }); }
    });
  }

  function ejRampa() {
    X.ejemplo({
      raiz: '#ej-rampa', id: 'MAT3-U2-T04-EJ02', propuesta: { h: '0.45', L: '5', max: '8.33' },
      validar: function (v) { var o = X.nums(v, ['h', 'L', 'max']); if (!o) return 'Escribe tres números.'; if (o.h <= 0 || o.L <= 0 || o.max <= 0) return 'Usa valores positivos.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['h', 'L', 'max']); o.m = o.h / o.L; o.a = T.atan(o.m); o.ok = o.m * 100 <= o.max + 1e-9; o.Lmin = o.h / (o.max / 100); return o; },
      resumen: function (o) { return '<p class="mb-0 tarjeta tarjeta--' + (o.ok ? 'ej' : 'alerta') + '">' + (o.ok ? '✔ Cumple: ' : '✘ No cumple: ') + 'pendiente ' + f(o.m * 100, 2) + ' % frente a un máximo de ' + f(o.max, 2) + ' %.</p>'; },
      pasos: function (o) { return [['Pendiente', M('m = \\dfrac{\\text{altura}}{\\text{recorrido}} = \\dfrac{' + f(o.h) + '}{' + f(o.L) + '} = ' + f(o.m, 4))], ['En porcentaje', M(f(o.m, 4) + '\\times 100 = ' + f(o.m * 100, 2) + '\\,\\%')], ['Ángulo', M('\\alpha = \\tan^{-1}(' + f(o.m, 4) + ') \\approx ' + X.gtex(o.a))],
        ['Compara con la norma', M(f(o.m * 100, 2) + '\\,\\% ' + (o.ok ? '\\le' : '>') + ' ' + f(o.max, 2) + '\\,\\%')], ['Recorrido mínimo', 'Para subir ' + f(o.h) + ' m sin pasar del máximo se necesitan ' + M('\\dfrac{' + f(o.h) + '}{' + f(o.max / 100, 4) + '} \\approx ' + f(o.Lmin, 2)) + ' m de recorrido horizontal.']]; },
      dibujar: function (o, i, raiz) { var G = X.geo($('svg.mx-fig', raiz), 640, 220), s = Math.min(500 / Math.max(o.L, o.Lmin), 900), A = [60, 190], B = [60 + o.L * s, 190], Cc = [60 + o.L * s, 190 - o.h * s];
        G.poly([A, B, Cc], { col: o.ok ? X.COL.y : X.COL.res, fill: o.ok ? 'rgba(46,125,50,.2)' : 'rgba(198,40,40,.15)' }); G.ang(A, B, Cc, { label: f(o.a, 2) + '°', col: X.COL.par, r: 60 });
        var Lm = [60 + o.Lmin * s, 190]; G.seg(A, [Lm[0], 190 - o.h * s], { col: '#64748b', dash: '6 4', w: 1.6 }); G.txt([Lm[0], 190 - o.h * s - 8], 'máx. ' + f(o.max, 2) + ' %', { col: '#64748b' }); G.cota(A, B, f(o.L) + ' m', { d: 16 }); G.cota(B, Cc, f(o.h) + ' m', { d: 30 }); }
    });
  }

  var gens = [
    function () { var a = [R.int(-5, 5), R.int(-5, 5)], b = [R.int(-5, 5), R.int(-5, 5)]; while (b[0] === a[0]) b[0] = R.int(-5, 5); var m = Q.F(b[1] - a[1], b[0] - a[0]);
      return { enun: 'Calcula la pendiente del segmento de ' + M(X.ptx(a)) + ' a ' + M(X.ptx(b)) + '.', campos: [{ et: 'm', v: m }], resp: [['Fórmula', M('m = \\dfrac{' + b[1] + ' - ' + X.pvp(a[1]) + '}{' + b[0] + ' - ' + X.pvp(a[0]) + '} = ' + C('sol', Q.tex(m)))]] }; },
    function () { var m = R.pick([1, -1, 2, -2, 0.5, -0.5, 3]), a = X.incl(m); return { enun: 'Un segmento tiene pendiente ' + M(X.vtex(m)) + '. ¿Cuál es su ángulo de inclinación (a décimos de grado)?', campos: [{ et: 'α (°)', v: a, tol: 0.06 }], resp: [['Tangente inversa', M('\\tan^{-1}(' + X.vtex(m) + ') \\approx ' + X.gtex(T.atan(m), 1)) + (m < 0 ? '; m < 0 → ' + M('\\alpha = 180^\\circ + (' + X.gtex(T.atan(m), 1) + ') \\approx ' + X.gtex(a, 1)) : '')]] }; },
    function () { var a = R.pick([30, 45, 60, 120, 135, 150]), m = T.tan(a); return { enun: 'Si ' + M('\\alpha = ' + a + '^\\circ') + ', ¿cuánto vale la pendiente? (a milésimos)', campos: [{ et: 'm', v: m, tol: 0.001 }], resp: [['m = tan α', M('\\tan ' + a + '^\\circ \\approx ' + C('sol', f(m, 3)))]] }; },
    function () { var t = R.pick([['sube de izquierda a derecha', 'm > 0'], ['baja de izquierda a derecha', 'm < 0'], ['es horizontal', 'm = 0'], ['es vertical', 'm no está definida']]); return X.opcion('Un segmento ' + t[0] + '. Entonces…', t[1], ['m > 0', 'm < 0', 'm = 0', 'm no está definida'], [['Signo de la pendiente', t[1]]]); },
    function () { var h = R.pick([0.3, 0.5, 0.6, 0.8]), L = R.pick([4, 5, 6, 8, 10]); return { enun: 'Una rampa sube ' + h + ' m en ' + L + ' m horizontales. ¿Qué pendiente tiene en porcentaje (a centésimos)?', campos: [{ et: '%', v: h / L * 100, tol: 0.01 }], resp: [['Porcentaje', M('\\dfrac{' + h + '}{' + L + '}\\times100 = ' + C('sol', f(h / L * 100, 2)) + '\\,\\%')]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labPend, ejPend, ejRampa, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
