/* LABORATORIOS · MAT3-U2-T02 (2.2 Condiciones necesarias y suficientes para determinar un segmento) · Aprendizaje 3.
   Trazo con transportador y regla (animación), descripción de un segmento dado por sus extremos (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, T = X.T;
  var VEN = { W: 640, H: 360, x0: -6, x1: 10, y0: -4, y1: 8, step: 1, ystep: 1, eq: true };

  /* transportador semicircular en P (unidades del plano) */
  function transportador(Cc, P, r, hasta) {
    X.curva(Cc, function (t) { return P[0] + r * Math.cos(t); }, function (t) { return P[1] + r * Math.sin(t); }, 0, Math.PI, { col: '#7c3aed', w: 1.6, fill: 'rgba(124,58,237,.08)', n: 60 });
    Cc.seg(P[0] - r, P[1], P[0] + r, P[1], { col: '#7c3aed', w: 1.6 });
    for (var g = 0; g <= 180; g += 30) { var a = T.rad(g); Cc.seg(P[0] + 0.85 * r * Math.cos(a), P[1] + 0.85 * r * Math.sin(a), P[0] + r * Math.cos(a), P[1] + r * Math.sin(a), { col: '#7c3aed', w: 1 }); }
    if (hasta != null) X.curva(Cc, function (t) { return P[0] + 0.55 * r * Math.cos(t); }, function (t) { return P[1] + 0.55 * r * Math.sin(t); }, 0, T.rad(hasta), { col: X.COL.par, w: 3, n: 40 });
  }

  function labSeg() {
    var raiz = $('#lab-seg'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), v = { x: -2, y: -1, L: 7, a: 40 }, an = null, modo = 'cond';
    function draw(t) {
      var Cc = X.cart(svg, VEN); X.recorta(Cc); var P = [v.x, v.y], e = t == null ? 1 : t, ang = v.a * Math.min(1, e * 2), len = v.L * Math.max(0, Math.min(1, e * 2 - 1));
      var Q = [P[0] + v.L * T.cos(v.a), P[1] + v.L * T.sen(v.a)];
      if (modo === 'cond') { transportador(Cc, P, 1.6, ang); Cc.seg(P[0], P[1], P[0] + 12 * T.cos(ang), P[1] + 12 * T.sen(ang), { col: '#cbd5e1', w: 1.4, dash: '5 4' });
        if (len > 0) Cc.seg(P[0], P[1], P[0] + len * T.cos(v.a), P[1] + len * T.sen(v.a), { col: X.COL.sol, w: 4 });
        Cc.pt(P[0], P[1], { col: X.COL.x, label: 'P₁ (inicial)', dy: 18 }); if (e >= 1) Cc.pt(Q[0], Q[1], { col: X.COL.sol, label: 'P₂' });
        Cc.txt(P[0] + 2.2 * T.cos(v.a / 2), P[1] + 2.2 * T.sen(v.a / 2), 'α = ' + v.a + '°', { col: X.COL.par, anchor: 'start' });
        res.innerHTML = '<p class="mb-0">Con <b>punto inicial</b> ' + M('(' + f(v.x) + ',\\ ' + f(v.y) + ')') + ', <b>longitud</b> ' + M(f(v.L)) + ' y <b>ángulo</b> ' + M(v.a + '^\\circ') + ' el segmento queda determinado: su otro extremo resulta ' + M('\\approx(' + f(Q[0], 2) + ',\\ ' + f(Q[1], 2) + ')') + '. Quita cualquiera de los tres datos y hay infinitas posibilidades.</p>';
      } else { Cc.seg(P[0], P[1], Q[0], Q[1], { col: X.COL.sol, w: 4 }); Cc.pt(P[0], P[1], { col: X.COL.x, label: '(' + f(P[0]) + ', ' + f(P[1]) + ')', dy: 18 }); Cc.pt(Q[0], Q[1], { col: X.COL.sol, label: '(' + f(Q[0], 2) + ', ' + f(Q[1], 2) + ')' });
        res.innerHTML = '<p class="mb-0">El mismo segmento queda determinado por sus <b>dos extremos</b>. Las dos descripciones son equivalentes.</p>'; }
      Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['x', 'x del punto inicial', -5, 5, 1, -2], ['y', 'y del punto inicial', -3, 3, 1, -1], ['L', 'Longitud L', 1, 9, 0.5, 7], ['a', 'Ángulo α (°)', 0, 179, 1, 40]], function (o) { v = o; if (an) an.stop(); draw(); });
    $('[data-accion="trazar"]', raiz).addEventListener('click', function () { modo = 'cond'; if (an) an.stop(); an = X.anima(3200, draw); });
    $('[data-accion="ext"]', raiz).addEventListener('click', function () { modo = modo === 'ext' ? 'cond' : 'ext'; this.textContent = modo === 'ext' ? 'Ver con punto, L y α' : 'Ver con los extremos'; draw(); });
  }

  function desc(P1, P2) { var ini = P1[1] < P2[1] || (P1[1] === P2[1] && P1[0] <= P2[0]) ? P1 : P2, fin = ini === P1 ? P2 : P1, L = Math.hypot(fin[0] - ini[0], fin[1] - ini[1]), a = T.deg(Math.atan2(fin[1] - ini[1], fin[0] - ini[0])); if (a >= 180) a -= 180; return { ini: ini, fin: fin, L: L, a: a }; }
  function ejDicta() {
    X.ejemplo({
      raiz: '#ej-dicta', id: 'MAT3-U2-T02-EJ01', propuesta: { x1: '5', y1: '4', x2: '1', y2: '1' },
      validar: function (v) { var o = X.nums(v, ['x1', 'y1', 'x2', 'y2']); if (!o) return 'Escribe las cuatro coordenadas.'; if (o.x1 === o.x2 && o.y1 === o.y2) return '<b>Restricción:</b> los extremos deben ser distintos.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['x1', 'y1', 'x2', 'y2']); return desc([o.x1, o.y1], [o.x2, o.y2]); },
      resumen: function (d) { return MD(C('sol', '\\text{Inicial } ' + X.ptx(d.ini) + ',\\quad L \\approx ' + f(d.L, 3) + ',\\quad \\alpha \\approx ' + X.gtex(d.a))); },
      pasos: function (d) { return [['Punto inicial = menor ordenada', 'Comparando ordenadas, el punto inicial es ' + M(X.ptx(d.ini)) + ' y el final ' + M(X.ptx(d.fin)) + (d.ini[1] === d.fin[1] ? ' (misma ordenada: segmento horizontal; tomamos el de la izquierda).' : '.')],
        ['Mide la longitud', 'Con regla (o con la fórmula de la temática 2.3): ' + M('L \\approx ' + f(d.L, 3))], ['Mide el ángulo', 'Con el transportador en el punto inicial, desde la horizontal hacia la derecha: ' + M('\\alpha \\approx ' + X.gtex(d.a) + (Math.abs(d.a - 90) < 1e-9 ? '\\ (\\text{vertical})' : ''))],
        ['Dicta', '«Desde ' + M(X.ptx(d.ini)) + ', traza ' + f(d.L, 2) + ' unidades con ' + f(d.a, 1) + '° de inclinación». Con eso tu compañero o compañera lo reproduce.']]; },
      dibujar: function (d, i, raiz) { var Cc = X.plano($('svg.mx-fig', raiz), [d.ini, d.fin], { H: 340 }); if (i >= 2 || i < 0) transportador(Cc, d.ini, Math.max(0.8, d.L / 5), d.a);
        Cc.seg(d.ini[0], d.ini[1], d.fin[0], d.fin[1], { col: X.COL.sol, w: 4 }); Cc.pt(d.ini[0], d.ini[1], { col: X.COL.x, label: 'inicial', dy: 18 }); Cc.pt(d.fin[0], d.fin[1], { col: X.COL.sol, label: 'final' }); }
    });
  }

  var gens = [
    function () { var a = [R.int(-5, 5), R.int(-5, 5)], b = [R.int(-5, 5), R.int(-5, 5)]; while (a[1] === b[1]) b[1] = R.int(-5, 5); var ini = a[1] < b[1] ? a : b;
      return { enun: 'Un segmento tiene extremos ' + M(X.ptx(a)) + ' y ' + M(X.ptx(b)) + '. ¿Cuál es su punto inicial?', campos: [{ et: 'x', v: ini[0] }, { et: 'y', v: ini[1] }], resp: [['Convención', 'El punto inicial es el de menor ordenada: ' + M(X.ptx(ini))]] }; },
    function () { return X.opcion('¿Cuál conjunto de datos determina un único segmento?', 'Punto inicial, longitud y ángulo de inclinación', ['Punto inicial y longitud', 'Punto inicial y ángulo de inclinación', 'Longitud y ángulo de inclinación'], [['Condiciones necesarias y suficientes', 'Faltando cualquiera de los tres datos hay infinitos segmentos (radios de una circunferencia, segmentos sobre un rayo, o segmentos paralelos en cualquier lugar).']]); },
    function () { var x = R.int(-4, 4), y = R.int(-4, 4), L = R.int(2, 8), a = R.pick([0, 90]), Q = a === 0 ? [x + L, y] : [x, y + L]; return { enun: 'Desde ' + M(X.ptx([x, y])) + ' se traza un segmento de longitud ' + L + ' con ángulo de inclinación ' + a + '°. ¿Cuál es el otro extremo?', campos: [{ et: 'x', v: Q[0] }, { et: 'y', v: Q[1] }], resp: [['Dirección', a === 0 ? 'Horizontal a la derecha: suma L a la abscisa.' : 'Vertical hacia arriba: suma L a la ordenada.'], ['Extremo', M(X.ptx(Q))]] }; },
    function () { return X.opcion('Con punto inicial ' + M('(0,0)') + ' y longitud 5, ¿cuántos segmentos distintos hay si no se da el ángulo?', 'Infinitos', ['Uno', 'Dos', 'Cuatro'], [['Lugar de los extremos', 'Los extremos finales forman una semicircunferencia de radio 5 (ángulos de 0° a 180°).']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labSeg, ejDicta, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
