/* LABORATORIOS · MAT3-U4-T07 (4.7 Resolución de problemas en diversos contextos) · Aprendizaje 14.
   Rayos paralelos que se reflejan al foco (animación), foco de una antena o estufa solar (EJ), altura de un arco parabólico (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, vt = X.vtex;

  function labRefl() {
    var raiz = $('#lab-refl'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), v = { p: 2 }, an = null;
    function draw(t) {
      var Cc = X.cart(svg, { W: 640, H: 360, x0: -8, x1: 8, y0: -1, y1: 8, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true }); X.recorta(Cc);
      var p = v.p, e = t == null ? 1 : t, F = [0, p], xs = [-6, -4.5, -3, -1.5, 1.5, 3, 4.5, 6];
      X.curva(Cc, function (s) { return s; }, function (s) { return s * s / (4 * p); }, -7, 7, { col: '#334155', w: 5 });
      xs.forEach(function (x, j) { var P = [x, x * x / (4 * p)], top = 8, L1 = top - P[1], L2 = Math.hypot(P[0], P[1] - p), d = e * (L1 + L2);
        if (P[1] > top) return; var a = Math.min(d, L1); Cc.seg(x, top, x, top - a, { col: '#f59e0b', w: 2.2 });
        if (d > L1) { var r = Math.min(1, (d - L1) / L2); Cc.seg(P[0], P[1], P[0] + (F[0] - P[0]) * r, P[1] + (F[1] - P[1]) * r, { col: '#f59e0b', w: 2.2 }); }
        if (j === 5 && e >= 1) { var n = [-x / (2 * p), 1], nl = Math.hypot(n[0], n[1]); Cc.seg(P[0], P[1], P[0] + 1.6 * n[0] / nl, P[1] + 1.6 * n[1] / nl, { col: '#7c3aed', w: 1.6, dash: '4 3' }); Cc.txt(P[0] + 1.8 * n[0] / nl, P[1] + 1.8 * n[1] / nl, 'normal', { col: '#7c3aed', dy: -4 }); } });
      Cc.pt(F[0], F[1], { col: X.COL.par, r: 8, label: 'F(0, ' + f(p) + ')' });
      res.innerHTML = '<p class="mb-0">Cada rayo paralelo al eje se refleja con el mismo ángulo respecto a la normal (morada) y <b>todos</b> pasan por el foco ' + M('F(0,\\ ' + f(p) + ')') + ' de ' + M('x^2 = ' + vt(4 * p) + 'y') + '. Ahí se coloca el receptor de una antena o la olla de una estufa solar; en una linterna el foco está en la fuente de luz y los rayos salen paralelos.</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['p', 'Distancia focal p', 1, 4, 0.25, 2]], function (o) { v = o; if (an) an.stop(); draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(3500, draw); });
  }

  function ejAntena() {
    X.ejemplo({
      raiz: '#ej-antena', id: 'MAT3-U4-T07-EJ01', propuesta: { D: '120', H: '15' },
      validar: function (v) { var o = X.nums(v, ['D', 'H']); if (!o) return 'Escribe el diámetro y la profundidad.'; if (o.D <= 0 || o.H <= 0) return '<b>Restricción:</b> medidas positivas.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['D', 'H']); o.r = o.D / 2; o.p = o.r * o.r / (4 * o.H); return o; },
      resumen: function (o) { return MD(C('sol', 'p = ' + f(o.p, 4) + '\\ \\text{cm}')) + '<p class="mb-0">El receptor va sobre el eje, a ' + f(o.p, 2) + ' cm del fondo (vértice)' + (o.p > o.H ? ', por fuera del borde del plato.' : ', dentro del plato.') + '</p>'; },
      pasos: function (o) { return [['Planteamiento', 'Vértice en el fondo, en el origen, y eje vertical: ' + M('x^2 = 4py') + '.'],
        ['Un punto del borde', 'El borde está a ' + M(f(o.r) + '\\ \\text{cm}') + ' del eje y a la altura de la profundidad: ' + M('(' + f(o.r) + ',\\ ' + f(o.H) + ')')],
        ['Sustituye', M(f(o.r) + '^2 = 4p(' + f(o.H) + ') \\Rightarrow p = \\dfrac{' + f(o.r * o.r) + '}{' + f(4 * o.H) + '} = ' + f(o.p, 4))],
        ['Ecuación', M('x^2 = ' + f(4 * o.p, 4) + 'y')],
        ['Interpreta', 'El foco ' + M('F(0,\\ ' + f(o.p, 2) + ')') + ' es donde se concentran las señales (o los rayos del Sol en una estufa solar).']]; },
      dibujar: function (o, i, raiz) { var Cc = X.plano($('svg.mx-fig', raiz), [[-o.r, o.H], [o.r, o.H], [0, o.p]], { H: 340, marg: o.r * 0.15 });
        X.curva(Cc, function (s) { return s; }, function (s) { return s * s / (4 * o.p); }, -o.r, o.r, { col: '#334155', w: 5 });
        Cc.seg(-o.r, o.H, o.r, o.H, { col: X.COL.x, w: 1.6, dash: '6 4' }); Cc.txt(0, o.H, 'D = ' + f(o.D) + ' cm', { dy: -8, col: X.COL.x });
        Cc.seg(o.r, 0, o.r, o.H, { col: X.COL.y, w: 1.6, dash: '6 4' }); Cc.txt(o.r, o.H / 2, 'H = ' + f(o.H), { dx: 30, col: X.COL.y });
        if (i < 0 || i >= 2) Cc.pt(0, o.p, { col: X.COL.par, r: 7, label: 'F (receptor)' }); }
    });
  }

  function ejArco() {
    X.ejemplo({
      raiz: '#ej-arco', id: 'MAT3-U4-T07-EJ02', propuesta: { L: '20', H: '8', x: '6', alto: '4', ancho: '2.5' },
      validar: function (v) { var o = X.nums(v, ['L', 'H', 'x', 'alto', 'ancho']); if (!o) return 'Escribe las cinco medidas.'; if (o.L <= 0 || o.H <= 0 || o.alto <= 0 || o.ancho <= 0) return '<b>Restricción:</b> medidas positivas.'; if (Math.abs(o.x) > o.L / 2) return '<b>Restricción:</b> la distancia al centro no puede pasar de la mitad del claro (' + f(o.L / 2) + ' m).'; return null; },
      preparar: function (v) { var o = X.nums(v, ['L', 'H', 'x', 'alto', 'ancho']); o.c = o.L * o.L / (4 * o.H); o.y = o.H - o.x * o.x / o.c; o.xb = Math.abs(o.x) + o.ancho / 2; o.yb = o.xb >= o.L / 2 ? 0 : o.H - o.xb * o.xb / o.c; o.cabe = o.yb >= o.alto; return o; },
      resumen: function (o) { return MD(C('sol', 'y(' + f(o.x) + ') \\approx ' + f(o.y, 3) + '\\ \\text{m}')) + '<p class="mb-0 tarjeta tarjeta--' + (o.cabe ? 'ej' : 'alerta') + '">' + (o.cabe ? '✔ El vehículo cabe: en su orilla exterior el arco mide ' + f(o.yb, 2) + ' m ≥ ' + f(o.alto) + ' m.' : '✘ No cabe: en su orilla exterior (a ' + f(o.xb, 2) + ' m del centro) el arco solo mide ' + f(o.yb, 2) + ' m < ' + f(o.alto) + ' m.') + '</p>'; },
      pasos: function (o) { return [['Planteamiento', 'Origen al centro del claro, al nivel del piso. Vértice ' + M('V(0,\\ ' + f(o.H) + ')') + ', abre hacia abajo: ' + M('x^2 = -4p(y - ' + f(o.H) + ')') + '.'],
        ['Un punto conocido', 'El arco toca el piso a ' + M(f(o.L / 2)) + ' m del centro: ' + M('(' + f(o.L / 2) + ',\\ 0)')],
        ['Encuentra 4p', M(f(o.L / 2) + '^2 = -4p(0 - ' + f(o.H) + ') \\Rightarrow 4p = \\dfrac{' + f(o.L * o.L / 4) + '}{' + f(o.H) + '} = ' + f(o.c, 4))],
        ['Ecuación', M('x^2 = -' + f(o.c, 4) + '(y - ' + f(o.H) + ')') + ', es decir ' + M('y = ' + f(o.H) + ' - \\dfrac{x^2}{' + f(o.c, 4) + '}')],
        ['Altura a ' + f(o.x) + ' m', M('y = ' + f(o.H) + ' - \\dfrac{' + f(o.x) + '^2}{' + f(o.c, 4) + '} \\approx ' + f(o.y, 3))],
        ['¿Cabe el vehículo?', 'Su orilla más alejada del centro está a ' + M(f(Math.abs(o.x)) + ' + \\dfrac{' + f(o.ancho) + '}{2} = ' + f(o.xb, 3)) + ' m: ahí la altura es ' + M('\\approx ' + f(o.yb, 3)) + ' m ' + (o.cabe ? '≥' : '<') + ' ' + f(o.alto) + ' m.']]; },
      dibujar: function (o, i, raiz) { var Cc = X.cart($('svg.mx-fig', raiz), { W: 640, H: 340, x0: -o.L / 2 - 1, x1: o.L / 2 + 1, y0: -0.5, y1: o.H + 1, step: 1, ystep: 1, lstep: Math.max(1, Math.round(o.L / 10)), lystep: Math.max(1, Math.round(o.H / 5)), eq: true }); X.recorta(Cc);
        X.curva(Cc, function (s) { return s; }, function (s) { return o.H - s * s / o.c; }, -o.L / 2, o.L / 2, { col: '#334155', w: 5, fill: '#cbd5e1', fop: 0.25 });
        if (i < 0 || i >= 4) { Cc.seg(o.x, 0, o.x, o.y, { col: X.COL.y, w: 2.5, dash: '6 4' }); Cc.pt(o.x, o.y, { col: X.COL.sol, label: f(o.y, 2) + ' m' }); }
        if (i < 0 || i >= 5) Cc.rect(o.x - o.ancho / 2, 0, o.ancho, o.alto, { fill: o.cabe ? 'rgba(46,125,50,.35)' : 'rgba(198,40,40,.35)', col: o.cabe ? X.COL.y : X.COL.res, w: 2 }); }
    });
  }

  var gens = [
    function () { var r = R.pick([30, 40, 50, 60]), H = R.pick([10, 15, 20, 25]); return { enun: 'Un plato parabólico mide ' + 2 * r + ' cm de diámetro y ' + H + ' cm de profundidad. ¿A qué distancia del fondo va el receptor? (a centésimos)', campos: [{ et: 'p', v: r * r / (4 * H), tol: 0.01 }], resp: [['Sustituye el borde', M(r + '^2 = 4p(' + H + ') \\Rightarrow p = ' + f(r * r / (4 * H), 2))]] }; },
    function () { var L = R.pick([10, 12, 16, 20]), H = R.pick([4, 5, 6, 8]), x = L / 4; return { enun: 'Un arco parabólico tiene ' + L + ' m de claro y ' + H + ' m de altura. ¿Qué altura tiene a ' + x + ' m del centro?', campos: [{ et: 'y', v: H - 4 * H * x * x / (L * L), tol: 0.01 }], resp: [['Ecuación', M('y = ' + H + ' - \\dfrac{4(' + H + ')x^2}{' + L + '^2}')], ['A la cuarta parte del claro', M('y = ' + H + '\\left(1 - \\tfrac14\\right) = ' + f(H - 4 * H * x * x / (L * L), 2))]] }; },
    function () { var p = R.int(1, 5); return { enun: 'Una estufa solar tiene la forma ' + M('x^2 = ' + 4 * p + 'y') + ' (en dm). ¿A qué altura sobre el fondo se coloca la olla?', campos: [{ et: 'p', v: p }], resp: [['Foco', M('4p = ' + 4 * p + ' \\Rightarrow p = ' + p) + ' dm']] }; },
    function () { return X.opcion('¿Por qué los rayos del Sol se concentran en el foco de un espejo parabólico?', 'Porque todo rayo paralelo al eje se refleja pasando por el foco', ['Porque el foco es el punto más bajo', 'Porque la directriz absorbe la luz', 'Porque el lado recto es el doble de p'], [['Reflexión', 'Propiedad de reflexión de la parábola.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labRefl, ejAntena, ejArco, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
