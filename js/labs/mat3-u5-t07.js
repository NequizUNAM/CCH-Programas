/* LABORATORIOS · MAT3-U5-T07 (5.7 La elipse y los parámetros de su representación algebraica) · Aprendizajes 14 y 15.
   Bosquejo paso a paso con a, b, c y lado recto (EJ), excentricidad con órbitas reales de la NASA (lab) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, Q = X.Q, vt = X.vtex;
  function leeQ(v, ks) { var o = {}; for (var i = 0; i < ks.length; i++) { var q = Q.parse(v[ks[i]]); if (!q) return null; o[ks[i]] = Q.val(q); } return o; }
  var pt = function (P) { return '(' + (X.toFrac(P[0], 200) ? vt(P[0]) : f(P[0], 3)) + ',\\ ' + (X.toFrac(P[1], 200) ? vt(P[1]) : f(P[1], 3)) + ')'; };

  function ejBosq() {
    X.ejemplo({
      raiz: '#ej-bosq', id: 'MAT3-U5-T07-EJ01', propuesta: { h: '-1', k: '2', dx: '9', dy: '25' },
      validar: function (v) { var o = leeQ(v, ['h', 'k', 'dx', 'dy']); if (!o) return 'Escribe h, k y los dos denominadores (acepta fracciones).'; if (!(o.dx > 0 && o.dy > 0)) return '<b>Restricción:</b> los denominadores son positivos.'; if (o.dx === o.dy) return 'Con denominadores iguales es una <b>circunferencia</b> de radio ' + M(X.raizQ(o.dx)) + '.'; return null; },
      preparar: function (v) { var o = leeQ(v, ['h', 'k', 'dx', 'dy']); o.hz = o.dx > o.dy; o.a2 = Math.max(o.dx, o.dy); o.b2 = Math.min(o.dx, o.dy); o.c2 = o.a2 - o.b2;
        o.E = { h: o.h, k: o.k, a: Math.sqrt(o.a2), b: Math.sqrt(o.b2), hz: o.hz }; o.L = X.elEl(o.E); return o; },
      resumen: function (o) { return MD(C('sol', X.elOrdTex(o.E))) + '<p class="mb-0">Eje mayor ' + (o.hz ? 'horizontal' : 'vertical') + ', ' + M('e \\approx ' + f(o.L.e, 3)) + '.</p>'; },
      pasos: function (o) { var L = o.L;
        return [['1. Centro', M('C' + pt([o.h, o.k]))],
          ['2. Eje mayor', 'El denominador mayor es ' + M('a^2 = ' + vt(o.a2)) + ', bajo ' + M(o.hz ? '(x - h)^2' : '(y - k)^2') + ': eje mayor <b>' + (o.hz ? 'horizontal' : 'vertical') + '</b>.'],
          ['3. Vértices', M('a = ' + X.raizQ(o.a2)) + ' desde el centro: ' + M('V_1' + pt(L.V1) + ',\\ V_2' + pt(L.V2))],
          ['4. Eje menor', M('b = ' + X.raizQ(o.b2)) + ': ' + M('B_1' + pt(L.B1) + ',\\ B_2' + pt(L.B2))],
          ['5. Focos', M('c = \\sqrt{a^2 - b^2} = \\sqrt{' + vt(o.c2) + '} = ' + X.raizQ(o.c2)) + ': ' + M('F_1' + pt(L.F1) + ',\\ F_2' + pt(L.F2))],
          ['6. Lado recto', M('LR = \\dfrac{2b^2}{a} = \\dfrac{' + vt(2 * o.b2) + '}{' + X.raizQ(o.a2, true) + '} \\approx ' + f(L.lr, 3)) + ': en cada foco, ' + M(f(L.lr / 2, 3)) + ' hacia cada lado del eje mayor.'],
          ['7. Traza la curva', 'Une los vértices, los extremos del eje menor y los extremos de los lados rectos con una curva suave.']]; },
      dibujar: function (o, i, raiz) { var Cc = X.plano($('svg.mx-fig', raiz), X.elPts(o.E), { H: 340, marg: 1 }), L = o.L, todo = i < 0;
        if (todo || i >= 6) { X.elDibuja(Cc, o.E, { lr: true, anim: i === 6 }); return; }
        Cc.pt(o.h, o.k, { col: '#1f2937', r: 5, label: 'C' });
        if (i >= 1) Cc.seg(L.V1[0], L.V1[1], L.V2[0], L.V2[1], { col: X.COL.par, w: 1.6, dash: '6 4' });
        if (i >= 2) [L.V1, L.V2].forEach(function (p, j) { Cc.pt(p[0], p[1], { col: X.COL.par, r: 5.5, label: 'V' + (j + 1) }); });
        if (i >= 3) { Cc.seg(L.B1[0], L.B1[1], L.B2[0], L.B2[1], { col: X.COL.y, w: 1.6, dash: '6 4' }); [L.B1, L.B2].forEach(function (p, j) { Cc.pt(p[0], p[1], { col: X.COL.y, r: 5.5, label: 'B' + (j + 1) }); }); }
        if (i >= 4) [L.F1, L.F2].forEach(function (p, j) { Cc.pt(p[0], p[1], { col: X.COL.res, r: 5.5, label: 'F' + (j + 1) }); });
        if (i >= 5) L.LR.forEach(function (s) { Cc.seg(s[0][0], s[0][1], s[1][0], s[1][1], { col: '#7c3aed', w: 2.5 }); Cc.pt(s[0][0], s[0][1], { col: '#7c3aed', r: 4 }); Cc.pt(s[1][0], s[1][1], { col: '#7c3aed', r: 4 }); }); }
    });
  }

  function labExc() {
    var raiz = $('#lab-exc'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), a = 6;
    function draw(v) {
      var e = v.e, c = a * e, b = a * Math.sqrt(1 - e * e), Cc = X.cart(svg, { W: 640, H: 340, x0: -9, x1: 9, y0: -4.8, y1: 4.8, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true }); X.recorta(Cc);
      X.curva(Cc, function (s) { return a * Math.cos(s); }, function (s) { return a * Math.sin(s); }, 0, 2 * Math.PI, { col: '#cbd5e1', w: 1.5, dash: '5 4' });
      X.elDibuja(Cc, { h: 0, k: 0, a: a, b: b, hz: true }, { fill: X.COL.sol, etq: false });
      Cc.pt(-c, 0, { col: X.COL.res, r: 6, label: 'F₁', dy: 20 }); Cc.pt(c, 0, { col: X.COL.res, r: 6, label: 'F₂', dy: 20 });
      res.innerHTML = '<p class="mb-0">Con ' + M('a = 6') + ' fijo: ' + M('e = ' + f(e, 3)) + ', ' + M('c = ae = ' + f(c, 3)) + ', ' + M('b = a\\sqrt{1 - e^2} = ' + f(b, 3)) + ' y ' + M('\\tfrac{b}{a} = ' + f(b / a, 5)) + '. ' +
        (e === 0 ? 'Con ' + M('e = 0') + ' los focos coinciden con el centro: es la circunferencia (gris punteado).' : e < 0.25 ? 'Aunque los focos ya se separan, ' + M('b') + ' casi no cambia: la elipse se ve casi como la circunferencia punteada.' : 'Los focos se alejan del centro y la elipse se aplana.') + '</p>'; Util.tex(res);
    }
    var sl = X.sliders($('.ctl', raiz), [['e', 'Excentricidad e', 0, 0.95, 0.001, 0.5]], draw);
    X.$$('.sel-orb [data-e]', raiz).forEach(function (bt) { bt.addEventListener('click', function () { sl.set('e', +bt.getAttribute('data-e')); }); });
  }

  var gens = [
    function () { var t = R.pick([[25, 16, 3], [25, 9, 4], [169, 144, 5], [100, 64, 6]]), hz = R.pick([true, false]); return { enun: 'En ' + M(hz ? '\\tfrac{x^2}{' + t[0] + '} + \\tfrac{y^2}{' + t[1] + '} = 1' : '\\tfrac{x^2}{' + t[1] + '} + \\tfrac{y^2}{' + t[0] + '} = 1') + ', ¿cuánto vale c?', campos: [{ et: 'c', v: t[2] }], resp: [['Pitágoras', M('c = \\sqrt{' + t[0] + ' - ' + t[1] + '} = ' + t[2])]] }; },
    function () { var t = R.pick([[5, 3], [5, 4], [13, 12], [10, 8]]); return { enun: 'Excentricidad de ' + M('\\tfrac{x^2}{' + t[0] * t[0] + '} + \\tfrac{y^2}{' + (t[0] * t[0] - t[1] * t[1]) + '} = 1') + ' (fracción o decimal).', campos: [{ et: 'e', v: Q.F(t[1], t[0]) }], resp: [['Calcula c', M('c = \\sqrt{' + t[0] * t[0] + ' - ' + (t[0] * t[0] - t[1] * t[1]) + '} = ' + t[1])], ['e = c/a', M('e = \\tfrac{' + t[1] + '}{' + t[0] + '}')]] }; },
    function () { var A = R.pick([['Tierra', 0.017], ['Marte', 0.094], ['Mercurio', 0.206]]), B = R.pick([0.5, 0.8]);
      return X.opcion('¿Cuál elipse se parece más a una circunferencia: la órbita de ' + A[0] + ' (' + M('e = ' + A[1]) + ', NASA) o una elipse con ' + M('e = ' + B) + '?', 'La órbita de ' + A[0], ['La elipse con e = ' + B, 'Son igual de redondas'], [['Criterio', 'Cuanto menor es ' + M('e') + ', más cerca está de 0 (circunferencia).']]); },
    function () { var a = R.int(3, 8), b = R.int(1, a - 1), h = R.int(-3, 3); return { enun: 'Bosqueja ' + M('\\tfrac{' + X.sq('x', h) + '}{' + a * a + '} + \\tfrac{y^2}{' + b * b + '} = 1') + ': escribe la abscisa del vértice derecho.', campos: [{ et: 'x', v: h + a }], resp: [['Vértice', M('V_2 = (h + a,\\ 0) = (' + (h + a) + ',\\ 0)')]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [ejBosq, labExc, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
