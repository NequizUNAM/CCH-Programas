/* LABORATORIOS · MAT3-U2-T05 (2.5 Condiciones analíticas para localizar un segmento) · Aprendizaje 7.
   Construcción animada desde el punto inicial con L cos α y L sen α (lab), localización con ángulo o pendiente, punto inicial o final (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, T = X.T;

  function labLoc() {
    var raiz = $('#lab-loc'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), v = { x: -3, y: -2, L: 8, a: 50 }, an = null;
    function draw(t) {
      var e = t == null ? 1 : X.suave(t), P = [v.x, v.y], cx = v.L * T.cos(v.a), cy = v.L * T.sen(v.a), Q = [P[0] + cx, P[1] + cy];
      var Cc = X.cart(svg, { W: 640, H: 360, x0: -12, x1: 12, y0: -4, y1: 10, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true }); X.recorta(Cc);
      var e1 = Math.min(1, e * 3), e2 = Math.max(0, Math.min(1, e * 3 - 1)), e3 = Math.max(0, e * 3 - 2);
      var aa = v.a * e1; X.curva(Cc, function (s) { return P[0] + 1.2 * Math.cos(s); }, function (s) { return P[1] + 1.2 * Math.sin(s); }, 0, T.rad(aa), { col: X.COL.par, w: 3, n: 40 });
      Cc.seg(P[0], P[1], P[0] + 20 * T.cos(aa), P[1] + 20 * T.sen(aa), { col: '#cbd5e1', w: 1.4, dash: '5 4' });
      if (e2 > 0) Cc.seg(P[0], P[1], P[0] + cx * e2, P[1] + cy * e2, { col: X.COL.sol, w: 4 });
      if (e3 > 0) { Cc.seg(P[0], P[1], P[0] + cx * e3, P[1], { col: X.COL.x, w: 3, dash: '6 4' }); Cc.seg(P[0] + cx, P[1], P[0] + cx, P[1] + cy * e3, { col: X.COL.y, w: 3, dash: '6 4' });
        Cc.txt(P[0] + cx / 2, P[1], 'L cos α ≈ ' + f(cx, 2), { dy: 20, col: X.COL.x }); Cc.txt(Q[0], P[1] + cy / 2, 'L sen α ≈ ' + f(cy, 2), { dx: cx >= 0 ? 70 : -70, col: X.COL.y }); }
      Cc.pt(P[0], P[1], { col: X.COL.x, label: 'P₁(' + v.x + ', ' + v.y + ')', dy: 18 }); if (e >= 1) Cc.pt(Q[0], Q[1], { col: X.COL.sol, label: 'P₂ ≈ (' + f(Q[0], 2) + ', ' + f(Q[1], 2) + ')' });
      res.innerHTML = '<p class="mb-0">' + M('x_2 = ' + v.x + ' + ' + v.L + '\\cos ' + v.a + '^\\circ \\approx ' + f(Q[0], 3) + ',\\quad y_2 = ' + X.pvp(v.y) + ' + ' + v.L + '\\operatorname{sen} ' + v.a + '^\\circ \\approx ' + f(Q[1], 3)) + '. La pendiente es ' + M('m = \\tan ' + v.a + '^\\circ \\approx ' + (v.a === 90 ? '\\text{no definida}' : f(T.tan(v.a), 3))) + '.</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['x', 'x₁', -6, 6, 1, -3], ['y', 'y₁', -3, 3, 1, -2], ['L', 'Longitud L', 1, 10, 0.5, 8], ['a', 'Ángulo α (°)', 0, 179, 1, 50]], function (o) { v = o; if (an) an.stop(); draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(3600, draw); });
  }

  function ejLoc() {
    X.ejemplo({
      raiz: '#ej-loc', id: 'MAT3-U2-T05-EJ01', propuesta: { modo: 'ang', cual: 'ini', x: '-2', y: '1', L: '10', d: '36.87' },
      validar: function (v) { var o = X.nums(v, ['x', 'y', 'L', 'd']); if (!o) return 'Escribe números en x, y, L y en α o m (m puede ser fracción, p. ej. 3/4).'; if (o.L <= 0) return '<b>Restricción:</b> la longitud es positiva.'; if (v.modo === 'ang' && (o.d < 0 || o.d >= 180)) return '<b>Restricción:</b> el ángulo de inclinación cumple 0° ≤ α < 180°.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['x', 'y', 'L', 'd']); o.modo = v.modo; o.cual = v.cual; o.a = v.modo === 'ang' ? o.d : X.incl(o.d); o.ca = T.cos(o.a); o.sa = T.sen(o.a); o.sg = v.cual === 'ini' ? 1 : -1;
        o.Q = [o.x + o.sg * o.L * o.ca, o.y + o.sg * o.L * o.sa]; return o; },
      resumen: function (o) { return MD(C('sol', (o.cual === 'ini' ? 'P_2' : 'P_1') + ' \\approx (' + f(o.Q[0], 3) + ',\\ ' + f(o.Q[1], 3) + ')')); },
      pasos: function (o) { var s = [];
        if (o.modo === 'm') { var r = Math.sqrt(1 + o.d * o.d); s.push(['De la pendiente al ángulo', M('\\alpha = ' + (o.d >= 0 ? '\\tan^{-1}(' + X.vtex(o.d) + ')' : '180^\\circ + \\tan^{-1}(' + X.vtex(o.d) + ')') + ' \\approx ' + X.gtex(o.a))]);
          s.push(['O sin ángulo', M('\\cos\\alpha = \\dfrac{' + (o.d >= 0 ? '1' : '-1') + '}{\\sqrt{1 + (' + X.vtex(o.d) + ')^2}} \\approx ' + f(o.ca, 4) + ',\\quad \\operatorname{sen}\\alpha = \\dfrac{' + X.vtex(Math.abs(o.d)) + '}{\\sqrt{' + f(r * r, 4) + '}} \\approx ' + f(o.sa, 4))]); }
        else s.push(['Seno y coseno del ángulo', M('\\cos ' + f(o.a) + '^\\circ \\approx ' + f(o.ca, 4) + ',\\quad \\operatorname{sen} ' + f(o.a) + '^\\circ \\approx ' + f(o.sa, 4))]);
        var op = o.cual === 'ini' ? '+' : '-';
        s.push([o.cual === 'ini' ? 'Avanza desde el punto inicial' : 'Retrocede desde el punto final', M('x = ' + f(o.x) + ' ' + op + ' ' + f(o.L) + '(' + f(o.ca, 4) + ') \\approx ' + f(o.Q[0], 3))]);
        s.push(['Componente vertical', M('y = ' + f(o.y) + ' ' + op + ' ' + f(o.L) + '(' + f(o.sa, 4) + ') \\approx ' + f(o.Q[1], 3))]);
        s.push(['Comprueba la longitud', M('\\sqrt{(\\Delta x)^2 + (\\Delta y)^2} \\approx ' + f(Math.hypot(o.Q[0] - o.x, o.Q[1] - o.y), 4)) + ' = L ✔']); return s; },
      dibujar: function (o, i, raiz) { var P = [o.x, o.y], Cc = X.plano($('svg.mx-fig', raiz), [P, o.Q], { H: 340 }), ini = o.cual === 'ini' ? P : o.Q;
        X.curva(Cc, function (t) { return ini[0] + 0.8 * Math.cos(t); }, function (t) { return ini[1] + 0.8 * Math.sin(t); }, 0, T.rad(o.a), { col: X.COL.par, w: 3, n: 30 });
        Cc.seg(P[0], P[1], o.Q[0], o.Q[1], { col: X.COL.sol, w: 4 }); Cc.pt(P[0], P[1], { col: '#002663', label: o.cual === 'ini' ? 'P₁ (dado)' : 'P₂ (dado)' }); if (i >= 2 || i < 0) Cc.pt(o.Q[0], o.Q[1], { col: X.COL.sol, label: o.cual === 'ini' ? 'P₂' : 'P₁' }); }
    });
  }

  var gens = [
    function () { var x = R.int(-5, 5), y = R.int(-5, 5), t = R.pick([[5, 3, 4], [10, 6, 8], [13, 5, 12]]); return { enun: 'Desde el punto inicial ' + M(X.ptx([x, y])) + ' se traza un segmento de longitud ' + t[0] + ' con pendiente ' + M('\\tfrac{' + t[2] + '}{' + t[1] + '}') + '. ¿Cuál es el extremo final?', campos: [{ et: 'x₂', v: x + t[1] }, { et: 'y₂', v: y + t[2] }],
      resp: [['cos y sen', M('\\cos\\alpha = \\tfrac{' + t[1] + '}{' + t[0] + '},\\ \\operatorname{sen}\\alpha = \\tfrac{' + t[2] + '}{' + t[0] + '}')], ['Extremo', M('(' + x + ' + ' + t[1] + ',\\ ' + X.pvp(y) + ' + ' + t[2] + ') = (' + (x + t[1]) + ',\\ ' + (y + t[2]) + ')')]] }; },
    function () { var L = R.int(2, 10), a = R.pick([30, 45, 60, 120, 135]); return { enun: 'Un segmento parte de ' + M('(0,0)') + ' con longitud ' + L + ' y ' + M('\\alpha = ' + a + '^\\circ') + '. Coordenadas del extremo (a centésimos).', campos: [{ et: 'x', v: L * T.cos(a), tol: 0.01 }, { et: 'y', v: L * T.sen(a), tol: 0.01 }], resp: [['Componentes', M('(' + L + '\\cos ' + a + '^\\circ,\\ ' + L + '\\operatorname{sen} ' + a + '^\\circ) \\approx (' + f(L * T.cos(a), 2) + ',\\ ' + f(L * T.sen(a), 2) + ')')]] }; },
    function () { var x = R.int(-4, 6), y = R.int(2, 8), L = R.int(2, 6); return { enun: 'El extremo <b>final</b> de un segmento vertical (α = 90°) es ' + M(X.ptx([x, y])) + ' y su longitud es ' + L + '. ¿Cuál es el punto inicial?', campos: [{ et: 'x₁', v: x }, { et: 'y₁', v: y - L }], resp: [['Retrocede', M('(' + x + ',\\ ' + y + ' - ' + L + ') = (' + x + ',\\ ' + (y - L) + ')')]] }; },
    function () { return X.opcion('Si un segmento tiene pendiente negativa y se da su punto inicial, al avanzar hacia el extremo final…', 'x disminuye y y aumenta', ['x aumenta y y aumenta', 'x aumenta y y disminuye', 'x disminuye y y disminuye'], [['α obtuso', 'Con m < 0, 90° < α < 180°: cos α < 0 (x disminuye) y sen α > 0 (y aumenta, porque el inicial tiene la menor ordenada).']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labLoc, ejLoc, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
