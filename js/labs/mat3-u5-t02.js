/* LABORATORIOS · MAT3-U5-T02 (5.2 Ecuación general de la circunferencia) · Aprendizaje 6.
   De la ordinaria (o del centro y el radio) a la general con desarrollo de binomios (EJ), de la gráfica a la ecuación con centro y punto arrastrables (lab) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, Q = X.Q, vt = X.vtex;
  function leeQ(v, ks) { var o = {}; for (var i = 0; i < ks.length; i++) { var q = Q.parse(v[ks[i]]); if (!q) return null; o[ks[i]] = Q.val(q); } return o; }
  function genC(h, k, r2) { return { A: 1, C: 1, D: -2 * h, E: -2 * k, F: h * h + k * k - r2 }; }

  function ejO2gc() {
    X.ejemplo({
      raiz: '#ej-o2gc', id: 'MAT3-U5-T02-EJ01', propuesta: { h: '2', k: '-3', r: '4' },
      validar: function (v) { var o = leeQ(v, ['h', 'k', 'r']); if (!o) return 'Escribe h, k y r (acepta fracciones).'; if (o.r <= 0) return '<b>Restricción:</b> r > 0.'; return null; },
      preparar: function (v) { var o = leeQ(v, ['h', 'k', 'r']); o.r2 = o.r * o.r; o.G = genC(o.h, o.k, o.r2); o.Z = X.entera(o.G); return o; },
      resumen: function (o) { return MD(C('sol', X.genTex(o.Z.G))); },
      pasos: function (o) { var s = [['Ordinaria', M(X.circOrdTex(o.h, o.k, o.r2))],
        ['Desarrolla (x − h)²', M(X.sq('x', o.h) + ' = ' + X.terms([[1, 'x^2'], [-2 * o.h, 'x'], [o.h * o.h, '']]))],
        ['Desarrolla (y − k)²', M(X.sq('y', o.k) + ' = ' + X.terms([[1, 'y^2'], [-2 * o.k, 'y'], [o.k * o.k, '']]))],
        ['Suma y pasa r² al primer miembro', M(X.terms([[1, 'x^2'], [1, 'y^2'], [-2 * o.h, 'x'], [-2 * o.k, 'y'], [o.h * o.h + o.k * o.k, ''], [-o.r2, '']]) + ' = 0')],
        ['Reduce', M(X.genTex(o.G)) + ': ' + M('D = -2h = ' + vt(o.G.D) + ',\\ E = -2k = ' + vt(o.G.E) + ',\\ F = h^2 + k^2 - r^2 = ' + vt(o.G.F))]];
        if (o.Z.L !== 1) s.push(['Multiplica por ' + o.Z.L, 'Coeficientes enteros: ' + M(X.genTex(o.Z.G)) + ' (x² y y² siguen con el mismo coeficiente).']);
        s.push(['Ecuación general', M(C('sol', X.genTex(o.Z.G)))]); return s; },
      dibujar: function (o, i, raiz) { var Cc = X.plano($('svg.mx-fig', raiz), [[o.h - o.r, o.k - o.r], [o.h + o.r, o.k + o.r]], { H: 340, marg: 1 }); X.circDibuja(Cc, o.h, o.k, o.r, { col: X.COL.x }); Cc.seg(o.h, o.k, o.h + o.r, o.k, { col: X.COL.par, w: 2.5 }); Cc.txt(o.h + o.r / 2, o.k, 'r', { dy: -8, col: X.COL.par }); }
    });
  }

  function labGraf2() {
    var raiz = $('#lab-graf2'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), Ct = [1, -1], P = [4, 3];
    function draw() {
      var Cc = X.cart(svg, { W: 640, H: 380, x0: -9, x1: 9, y0: -6, y1: 6, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true }); X.recorta(Cc);
      var r2 = Math.pow(P[0] - Ct[0], 2) + Math.pow(P[1] - Ct[1], 2), r = Math.sqrt(r2), G = genC(Ct[0], Ct[1], r2);
      X.circDibuja(Cc, Ct[0], Ct[1], r, { col: X.COL.x, centro: false }); Cc.seg(Ct[0], Ct[1], P[0], P[1], { col: X.COL.par, w: 2.5, dash: '6 4' });
      Cc.drag(Ct[0], Ct[1], function (x, y) { if (x === P[0] && y === P[1]) return false; Ct = [x, y]; setTimeout(draw, 0); }, { label: 'C', col: X.COL.sol, aria: 'Centro movible; usa las flechas' });
      Cc.drag(P[0], P[1], function (x, y) { if (x === Ct[0] && y === Ct[1]) return false; P = [x, y]; setTimeout(draw, 0); }, { label: 'P', col: X.COL.par, aria: 'Punto de la circunferencia movible; usa las flechas' });
      res.innerHTML = '<p class="mb-1">Centro ' + M('C(' + Ct[0] + ',\\ ' + Ct[1] + ')') + ' y ' + M('r^2 = d(C, P)^2 = (' + P[0] + ' - ' + X.pvp(Ct[0]) + ')^2 + (' + P[1] + ' - ' + X.pvp(Ct[1]) + ')^2 = ' + r2) + '.</p>' +
        '<p class="mb-0">Ordinaria: ' + M(X.circOrdTex(Ct[0], Ct[1], r2)) + ' → general: ' + M(C('sol', X.genTex(G))) + '</p>'; Util.tex(res);
    }
    draw();
  }

  var gens = [
    function () { var h = R.int(-5, 5), k = R.int(-5, 5), r = R.int(1, 6), G = genC(h, k, r * r); return { enun: 'Escribe D, E y F de la forma general de ' + M(X.circOrdTex(h, k, r * r)) + '.', campos: [{ et: 'D', v: G.D }, { et: 'E', v: G.E }, { et: 'F', v: G.F }], resp: [['Fórmulas', M('D = -2h = ' + G.D + ',\\ E = -2k = ' + G.E + ',\\ F = h^2 + k^2 - r^2 = ' + G.F)]] }; },
    function () { var h = R.int(-4, 4), k = R.int(-4, 4), r = R.int(1, 5); return { enun: 'Circunferencia con centro ' + M(X.ptx([h, k])) + ' y radio ' + r + ': ¿cuánto vale F en su forma general ' + M('x^2 + y^2 + Dx + Ey + F = 0') + '?', campos: [{ et: 'F', v: h * h + k * k - r * r }], resp: [['F', M('F = ' + h * h + ' + ' + k * k + ' - ' + r * r + ' = ' + (h * h + k * k - r * r))]] }; },
    function () { return X.opcion('¿Cuál ecuación puede ser de una circunferencia?', M('x^2 + y^2 - 4x + 2y - 4 = 0'), [M('x^2 - y^2 - 4x + 2y - 4 = 0'), M('2x^2 + y^2 - 4x - 4 = 0'), M('x^2 + y^2 + xy - 4 = 0')], [['Tipo de términos', 'x² y y² con el mismo coeficiente y sin término xy.']]); },
    function () { var h = R.int(-3, 3), k = R.int(-3, 3); return { enun: 'Una circunferencia con centro ' + M(X.ptx([h, k])) + ' pasa por el origen. ¿Cuánto vale F en su forma general?', campos: [{ et: 'F', v: 0 }], resp: [['Origen', 'Si ' + M('(0,0)') + ' satisface ' + M('x^2 + y^2 + Dx + Ey + F = 0') + ', entonces ' + M('F = 0') + '.']] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [ejO2gc, labGraf2, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
