/* LABORATORIOS · MAT3-U2-T03 (2.3 Distancia entre dos puntos) · Aprendizajes 4 y 5.
   Deducción animada con el triángulo de catetos Δx y Δy (lab), distancia exacta (EJ), perímetro, tipo y área con Herón (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt;
  var VEN = { W: 640, H: 380, x0: -7, x1: 9, y0: -5, y1: 7, step: 1, ystep: 1, eq: true };
  /* raíz exacta si el radicando es entero */
  function raizT(s) { return Number.isInteger(s) ? X.raizTex(s) : f(Math.sqrt(s), 4); }

  function labDist() {
    var raiz = $('#lab-dist'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), A = [-3, -2], B = [4, 3], an = null;
    function draw(t) {
      var Cc = X.cart(svg, VEN), e = t == null ? 1 : X.suave(t), Q = [B[0], A[1]], dx = B[0] - A[0], dy = B[1] - A[1];
      if (e > 0) { Cc.seg(A[0], A[1], A[0] + dx * Math.min(1, e * 2), A[1], { col: X.COL.x, w: 4 }); }
      if (e > 0.5) { Cc.seg(Q[0], Q[1], Q[0], Q[1] + dy * Math.min(1, (e - 0.5) * 2), { col: X.COL.y, w: 4 }); }
      if (e >= 1) { if (dx && dy) Cc.poly([A, Q, B], { fill: 'rgba(136,14,79,.07)', col: 'none' }); Cc.txt((A[0] + Q[0]) / 2, A[1], '|Δx| = ' + Math.abs(dx), { dy: dy >= 0 ? 20 : -10, col: X.COL.x }); Cc.txt(Q[0], (Q[1] + B[1]) / 2, '|Δy| = ' + Math.abs(dy), { dx: dx >= 0 ? 44 : -44, col: X.COL.y }); }
      Cc.seg(A[0], A[1], B[0], B[1], { col: X.COL.sol, w: 4 });
      Cc.drag(A[0], A[1], function (x, y) { if (x === B[0] && y === B[1]) return false; A = [x, y]; setTimeout(function () { draw(); info(); }, 0); }, { label: 'P₁', col: '#002663', aria: 'Punto P1 movible' });
      Cc.drag(B[0], B[1], function (x, y) { if (x === A[0] && y === A[1]) return false; B = [x, y]; setTimeout(function () { draw(); info(); }, 0); }, { label: 'P₂', col: '#002663', aria: 'Punto P2 movible' });
    }
    function info() { var dx = B[0] - A[0], dy = B[1] - A[1], s = dx * dx + dy * dy;
      res.innerHTML = '<p class="mb-0">' + M('P_1' + X.ptx(A) + ',\\ P_2' + X.ptx(B)) + '. ' + (dy === 0 ? 'Segmento <b>horizontal</b>: ' + M('d = |' + B[0] + ' - ' + X.pvp(A[0]) + '| = ' + Math.abs(dx)) : dx === 0 ? 'Segmento <b>vertical</b>: ' + M('d = |' + B[1] + ' - ' + X.pvp(A[1]) + '| = ' + Math.abs(dy)) :
        'Pitágoras: ' + M('d = \\sqrt{(' + B[0] + ' - ' + X.pvp(A[0]) + ')^2 + (' + B[1] + ' - ' + X.pvp(A[1]) + ')^2} = \\sqrt{' + dx * dx + ' + ' + dy * dy + '} = ' + raizT(s) + (Number.isInteger(Math.sqrt(s)) ? '' : ' \\approx ' + f(Math.sqrt(s), 3)))) + '</p>'; Util.tex(res); }
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(2400, draw, function () { draw(); }); });
    draw(); info();
  }

  function ejDist() {
    X.ejemplo({
      raiz: '#ej-dist', id: 'MAT3-U2-T03-EJ01', propuesta: { x1: '-2', y1: '3', x2: '4', y2: '-5' },
      validar: function (v) { return X.nums(v, ['x1', 'y1', 'x2', 'y2']) ? null : 'Escribe las cuatro coordenadas.'; },
      preparar: function (v) { var o = X.nums(v, ['x1', 'y1', 'x2', 'y2']); o.dx = o.x2 - o.x1; o.dy = o.y2 - o.y1; o.s = o.dx * o.dx + o.dy * o.dy; o.d = Math.sqrt(o.s); return o; },
      resumen: function (o) { var e = raizT(+f(o.s, 6)); return MD(C('sol', 'd = ' + e + (e.indexOf('sqrt') >= 0 ? ' \\approx ' + f(o.d, 4) : ''))); },
      pasos: function (o) { return [['Fórmula', M('d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}')], ['Sustituye (entre paréntesis)', M('d = \\sqrt{(' + f(o.x2) + ' - ' + X.pvp(o.x1) + ')^2 + (' + f(o.y2) + ' - ' + X.pvp(o.y1) + ')^2}')],
        ['Diferencias = catetos', M('\\Delta x = ' + f(o.dx) + ',\\quad \\Delta y = ' + f(o.dy))], ['Cuadrados (el signo desaparece)', M('d = \\sqrt{' + f(o.dx * o.dx, 4) + ' + ' + f(o.dy * o.dy, 4) + '} = \\sqrt{' + f(o.s, 4) + '}')],
        ['Simplifica', M('d = ' + raizT(+f(o.s, 6)) + (Number.isInteger(o.d) ? '' : ' \\approx ' + f(o.d, 4)))]]; },
      dibujar: function (o, i, raiz) { var A = [o.x1, o.y1], B = [o.x2, o.y2], Q = [o.x2, o.y1], Cc = X.plano($('svg.mx-fig', raiz), [A, B], { H: 340 });
        if (i >= 2 || i < 0) { Cc.seg(A[0], A[1], Q[0], Q[1], { col: X.COL.x, w: 3, dash: '6 4' }); Cc.seg(Q[0], Q[1], B[0], B[1], { col: X.COL.y, w: 3, dash: '6 4' }); }
        Cc.seg(A[0], A[1], B[0], B[1], { col: X.COL.sol, w: 4 }); Cc.pt(A[0], A[1], { label: 'P₁', col: '#002663' }); Cc.pt(B[0], B[1], { label: 'P₂', col: '#002663' }); }
    });
  }

  function ejTri() {
    X.ejemplo({
      raiz: '#ej-tri', id: 'MAT3-U2-T03-EJ02', propuesta: { ax: '1', ay: '1', bx: '7', by: '1', cx: '4', cy: '6' },
      validar: function (v) { var o = X.nums(v, ['ax', 'ay', 'bx', 'by', 'cx', 'cy']); if (!o) return 'Escribe las seis coordenadas.'; if (Math.abs((o.bx - o.ax) * (o.cy - o.ay) - (o.cx - o.ax) * (o.by - o.ay)) < 1e-9) return '<b>Restricción:</b> los tres puntos están alineados; no forman triángulo.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['ax', 'ay', 'bx', 'by', 'cx', 'cy']), A = [o.ax, o.ay], B = [o.bx, o.by], Cc = [o.cx, o.cy], d2 = function (P, Q) { return (P[0] - Q[0]) * (P[0] - Q[0]) + (P[1] - Q[1]) * (P[1] - Q[1]); };
        var s2 = { c: d2(A, B), a: d2(B, Cc), b: d2(A, Cc) }, l = { a: Math.sqrt(s2.a), b: Math.sqrt(s2.b), c: Math.sqrt(s2.c) }, s = (l.a + l.b + l.c) / 2, area = Math.sqrt(Math.max(0, s * (s - l.a) * (s - l.b) * (s - l.c)));
        var o2 = [s2.a, s2.b, s2.c].sort(function (p, q) { return p - q; }), e = 1e-9, iguales = (Math.abs(s2.a - s2.b) < e) + (Math.abs(s2.b - s2.c) < e) + (Math.abs(s2.a - s2.c) < e);
        return { A: A, B: B, C: Cc, s2: s2, l: l, s: s, area: area, P: 2 * s, lados: iguales >= 3 ? 'equilátero' : iguales ? 'isósceles' : 'escaleno', ang: Math.abs(o2[2] - o2[0] - o2[1]) < 1e-9 ? 'rectángulo' : o2[2] > o2[0] + o2[1] ? 'obtusángulo' : 'acutángulo', o2: o2 }; },
      resumen: function (z) { return MD(C('sol', 'P \\approx ' + f(z.P, 3) + ',\\quad \\text{Área} \\approx ' + f(z.area, 3) + ',\\quad \\text{' + z.lados + ' y ' + z.ang + '}')); },
      pasos: function (z) { var L = function (n, P, Q, k) { return M(n + ' = \\sqrt{(' + f(Q[0]) + ' - ' + X.pvp(P[0]) + ')^2 + (' + f(Q[1]) + ' - ' + X.pvp(P[1]) + ')^2} = ' + raizT(z.s2[k]) + ' \\approx ' + f(z.l[k], 3)); };
        return [['Lado AB (= c)', L('c', z.A, z.B, 'c')], ['Lado BC (= a)', L('a', z.B, z.C, 'a')], ['Lado AC (= b)', L('b', z.A, z.C, 'b')], ['Perímetro', M('P = a + b + c \\approx ' + f(z.P, 3))],
          ['Tipo por lados', 'Comparando las longitudes: <b>' + z.lados + '</b>.'], ['Tipo por ángulos (recíproco de Pitágoras)', M('c_{\\max}^2 = ' + f(z.o2[2], 3) + '\\ \\text{vs}\\ ' + f(z.o2[0], 3) + ' + ' + f(z.o2[1], 3) + ' = ' + f(z.o2[0] + z.o2[1], 3)) + ' → <b>' + z.ang + '</b>.'],
          ['Herón', M('s \\approx ' + f(z.s, 4) + ',\\quad \\text{Área} = \\sqrt{s(s-a)(s-b)(s-c)} \\approx ' + f(z.area, 3))]]; },
      dibujar: function (z, i, raiz) { var Cc = X.plano($('svg.mx-fig', raiz), [z.A, z.B, z.C], { H: 340 }); Cc.poly([z.A, z.B, z.C], { col: X.COL.x, fill: i >= 6 || i < 0 ? 'rgba(136,14,79,.18)' : 'rgba(21,101,192,.1)' });
        [['A', z.A], ['B', z.B], ['C', z.C]].forEach(function (p) { Cc.pt(p[1][0], p[1][1], { label: p[0], col: '#002663' }); });
        if (i >= 0) [[z.A, z.B, 'c'], [z.B, z.C, 'a'], [z.A, z.C, 'b']].slice(0, Math.min(3, i + 1)).forEach(function (s) { Cc.seg(s[0][0], s[0][1], s[1][0], s[1][1], { col: X.COL.sol, w: 4 }); }); }
    });
  }

  var gens = [
    function () { var t = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]), x = R.int(-5, 5), y = R.int(-5, 5), sx = R.pick([1, -1]), sy = R.pick([1, -1]), Q = [x + sx * t[0], y + sy * t[1]];
      return { enun: 'Calcula la distancia entre ' + M(X.ptx([x, y])) + ' y ' + M(X.ptx(Q)) + '.', campos: [{ et: 'd', v: t[2] }], resp: [['Fórmula', M('\\sqrt{' + t[0] * t[0] + ' + ' + t[1] * t[1] + '} = ' + C('sol', t[2]))]] }; },
    function () { var x1 = R.int(-6, 6), x2 = R.int(-6, 6), y = R.int(-5, 5); while (x2 === x1) x2 = R.int(-6, 6); return { enun: '¿Qué longitud tiene el segmento de ' + M(X.ptx([x1, y])) + ' a ' + M(X.ptx([x2, y])) + '?', campos: [{ et: 'd', v: Math.abs(x2 - x1) }], resp: [['Horizontal', M('d = |' + x2 + ' - ' + X.pvp(x1) + '| = ' + Math.abs(x2 - x1))]] }; },
    function () { var a = [R.int(-4, 4), R.int(-4, 4)], b = [R.int(-4, 4), R.int(-4, 4)]; if (a[0] === b[0] && a[1] === b[1]) b[0]++; var s = (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
      return { enun: 'Distancia entre ' + M(X.ptx(a)) + ' y ' + M(X.ptx(b)) + ' (a centésimos).', campos: [{ et: 'd', v: Math.sqrt(s), tol: 0.01 }], resp: [['Fórmula', M('d = \\sqrt{' + s + '} = ' + X.raizTex(s) + ' \\approx ' + C('sol', f(Math.sqrt(s), 2)))]] }; },
    function () { var k = R.int(1, 4), P = [[0, 0], [3 * k, 0], [0, 4 * k]]; return { enun: 'Un triángulo tiene vértices ' + P.map(function (p) { return M(X.ptx(p)); }).join(', ') + '. Calcula su perímetro.', campos: [{ et: 'P', v: 12 * k }], resp: [['Lados', M(3 * k + ',\\ ' + 4 * k + ',\\ \\sqrt{' + 9 * k * k + ' + ' + 16 * k * k + '} = ' + 5 * k)], ['Suma', M('P = ' + 12 * k)]] }; },
    function () { var r = R.pick([[5, [3, 4]], [10, [6, 8]], [13, [5, 12]]]), x = r[1][0] * R.pick([1, -1]), y = r[1][1] * R.pick([1, -1]); return X.opcion('¿El punto ' + M(X.ptx([x, y])) + ' está a ' + r[0] + ' unidades del origen?', 'Sí', ['No', 'Solo si está en el primer cuadrante'], [['Distancia al origen', M('\\sqrt{' + x * x + ' + ' + y * y + '} = ' + r[0])]]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labDist, ejDist, ejTri, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
