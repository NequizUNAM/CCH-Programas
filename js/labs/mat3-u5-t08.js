/* LABORATORIOS · MAT3-U5-T08 (5.8 Ecuación general de la elipse) · Aprendizajes 16 y 17.
   De la general a la ordinaria completando cuadrados con coeficientes (EJ), ambas formas a la vez con deslizadores (lab) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, Q = X.Q, vt = X.vtex;
  function leeQ(v, ks) { var o = {}; for (var i = 0; i < ks.length; i++) { var q = Q.parse(v[ks[i]]); if (!q) return null; o[ks[i]] = Q.val(q); } return o; }
  var co = function (k) { return k === 1 ? '' : k === -1 ? '-' : vt(k); };
  /* A(x² + (D/A)x) con el signo del término lineal */
  function grupo(A, D, v) { return co(A) + '\\left(' + X.terms([[1, v + '^2'], [D / A, v]]) + '\\right)'; }

  function ejG2oe() {
    X.ejemplo({
      raiz: '#ej-g2oe', id: 'MAT3-U5-T08-EJ01', propuesta: { A: '9', C: '4', D: '-36', E: '8', F: '4' },
      validar: function (v) { var o = leeQ(v, ['A', 'C', 'D', 'E', 'F']); if (!o) return 'Escribe los cinco coeficientes (acepta fracciones).';
        if (o.A === 0 || o.C === 0) return '<b>Restricción:</b> A y C distintos de cero (si uno es 0 es una parábola).'; if (o.A * o.C < 0) return '<b>Restricción:</b> A y C del mismo signo (con signos contrarios es una hipérbola).';
        if (o.A === o.C) return 'Con ' + M('A = C') + ' es una <b>circunferencia</b>: revísala en el tema 5.3.'; return null; },
      preparar: function (v) { var o = leeQ(v, ['A', 'C', 'D', 'E', 'F']); o.h = -o.D / (2 * o.A); o.k = -o.E / (2 * o.C); o.sx = o.D * o.D / (4 * o.A); o.sy = o.E * o.E / (4 * o.C); o.S = -o.F + o.sx + o.sy;
        o.caso = Math.abs(o.S) < 1e-12 ? 0 : o.S * o.A > 0 ? 1 : -1;
        if (o.caso === 1) { o.dx = o.S / o.A; o.dy = o.S / o.C; o.E2 = { h: o.h, k: o.k, a: Math.sqrt(Math.max(o.dx, o.dy)), b: Math.sqrt(Math.min(o.dx, o.dy)), hz: o.dx > o.dy }; } return o; },
      resumen: function (o) { return o.caso === 1 ? MD(C('sol', X.elOrdTex(o.E2))) : '<p class="mb-0 fs-5">' + (o.caso === 0 ? 'Representa solo el <b>punto</b> ' + M(C('sol', '(' + vt(o.h) + ',\\ ' + vt(o.k) + ')')) + '.' : '<b>Ningún punto real</b> la satisface.') + '</p>'; },
      pasos: function (o) { var s = [];
        s.push(['Ecuación general', M(X.genTex(o))]);
        s.push(['Agrupa y factoriza A y C', M(grupo(o.A, o.D, 'x') + ' + ' + grupo(o.C, o.E, 'y') + ' = ' + vt(-o.F))]);
        s.push(['Completa los cuadrados', 'Suma ' + M(co(o.A) + '\\left(' + vt(o.D / (2 * o.A)) + '\\right)^2 = ' + vt(o.sx)) + ' y ' + M(co(o.C) + '\\left(' + vt(o.E / (2 * o.C)) + '\\right)^2 = ' + vt(o.sy)) + ' en ambos miembros: ' + M(co(o.A) + X.sq('x', o.h) + ' + ' + co(o.C) + X.sq('y', o.k) + ' = ' + vt(-o.F) + ' + ' + X.pvp(o.sx) + ' + ' + X.pvp(o.sy) + ' = ' + vt(o.S))]);
        if (o.caso !== 1) { s.push(['Analiza el segundo miembro', o.caso === 0 ? 'Vale 0: solo ' + M('x = ' + vt(o.h) + ',\\ y = ' + vt(o.k)) + ' anulan ambos cuadrados. Es un <b>punto</b>.' : 'Tiene signo contrario a ' + M('A') + ' y ' + M('C') + ': una suma de términos del mismo signo no puede valer eso. <b>No hay gráfica real.</b>']); return s; }
        s.push(['Divide entre ' + M(vt(o.S)), M('\\dfrac{' + X.sq('x', o.h) + '}{' + vt(o.dx) + '} + \\dfrac{' + X.sq('y', o.k) + '}{' + vt(o.dy) + '} = 1')]);
        var L = X.elEl(o.E2);
        s.push(['Identifica', 'Centro ' + M('(' + vt(o.h) + ',\\ ' + vt(o.k) + ')') + '; el denominador mayor ' + M('a^2 = ' + vt(o.E2.a * o.E2.a)) + ' está bajo ' + M(o.E2.hz ? 'x' : 'y') + ' (eje mayor ' + (o.E2.hz ? 'horizontal' : 'vertical') + '); ' + M('a = ' + X.raizQ(o.E2.a * o.E2.a) + ',\\ b = ' + X.raizQ(o.E2.b * o.E2.b) + ',\\ c = ' + X.raizQ(o.E2.a * o.E2.a - o.E2.b * o.E2.b))]);
        s.push(['Bosquejo', 'Vértices ' + M('(' + f(L.V1[0], 3) + ',\\ ' + f(L.V1[1], 3) + ')') + ' y ' + M('(' + f(L.V2[0], 3) + ',\\ ' + f(L.V2[1], 3) + ')') + '; focos a ' + M('c \\approx ' + f(L.c, 3)) + ' del centro.']);
        return s; },
      dibujar: function (o, i, raiz) { var svg = $('svg.mx-fig', raiz);
        if (o.caso !== 1) { var Cc = X.plano(svg, [[o.h - 3, o.k - 3], [o.h + 3, o.k + 3]], { H: 340, marg: 1 }); if (o.caso === 0 && (i < 0 || i >= 3)) Cc.pt(o.h, o.k, { col: X.COL.sol, r: 7, label: 'único punto' }); return; }
        var Cc2 = X.plano(svg, X.elPts(o.E2), { H: 340, marg: 1 });
        if (i < 0 || i >= 5) X.elDibuja(Cc2, o.E2, { anim: i === 5 }); else if (i >= 3) Cc2.pt(o.h, o.k, { col: '#1f2937', r: 5, label: 'C' }); }
    });
  }

  function labAmbas() {
    var raiz = $('#lab-ambas'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    function draw(v) {
      var Cc = X.cart(svg, { W: 640, H: 340, x0: -10, x1: 10, y0: -5.3, y1: 5.3, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true }); X.recorta(Cc);
      var circ = v.rx === v.ry, E = { h: v.h, k: v.k, a: Math.max(v.rx, v.ry), b: Math.min(v.rx, v.ry), hz: v.rx >= v.ry };
      X.elDibuja(Cc, E, { fill: X.COL.sol, etq: false });
      var G = X.entera(X.elGen(E)).G;
      res.innerHTML = X.htable(['Forma', 'Ecuación'], [['Ordinaria', M(X.elOrdTex(E))], ['General', M(X.genTex(G))]]) +
        '<p class="mb-0 mt-1">' + (circ ? 'Con ' + M('a = b') + ' los coeficientes de ' + M('x^2') + ' y ' + M('y^2') + ' son iguales: es una circunferencia.' :
        'En la general, ' + M('A = ' + G.A) + ' y ' + M('C = ' + G.C) + ' son distintos y del mismo signo; ' + M('D') + ' y ' + M('E') + ' dependen del centro (son 0 si ' + M('h = 0') + ' y ' + M('k = 0') + ').') + '</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['h', 'Centro h', -4, 4, 1, 1], ['k', 'Centro k', -2, 2, 1, -1], ['rx', 'Semieje horizontal', 1, 5, 1, 4], ['ry', 'Semieje vertical', 1, 3, 1, 2]], draw);
  }

  var gens = [
    function () { var a = R.int(2, 5), b = R.int(1, a - 1), h = R.int(-3, 3), k = R.int(-3, 3), E = { h: h, k: k, a: a, b: b, hz: R.pick([true, false]) }, G = X.entera(X.elGen(E)).G;
      return { enun: 'Escribe el centro de ' + M(X.genTex(G)) + '.', campos: [{ et: 'h', v: h }, { et: 'k', v: k }], resp: [['Centro', M('h = -\\dfrac{D}{2A} = ' + h + ',\\ k = -\\dfrac{E}{2C} = ' + k)], ['Ordinaria', M(X.elOrdTex(E))]] }; },
    function () { var a = R.int(2, 5), b = R.int(1, a - 1), E = { h: 0, k: 0, a: a, b: b, hz: R.pick([true, false]) }, G = X.entera(X.elGen(E)).G;
      return { enun: 'En ' + M(X.genTex(G)) + ', ¿cuánto vale el semieje mayor a?', campos: [{ et: 'a', v: a }], resp: [['Divide entre ' + (-G.F), M(X.elOrdTex(E))]] }; },
    function () { var t = R.pick([['4x^2 + 9y^2 + 36 = 0', 'Ningún punto real'], ['4x^2 + 9y^2 - 36 = 0', 'Una elipse'], ['4(x - 1)^2 + 9(y + 2)^2 = 0', 'Un solo punto']]);
      return X.opcion('¿Qué representa ' + M(t[0]) + '?', t[1], ['Ningún punto real', 'Una elipse', 'Un solo punto'].filter(function (x) { return x !== t[1]; }), [['Segundo miembro', 'Positivo: elipse; cero: un punto; negativo: ningún punto real.']]); },
    function () { var A = R.pick([4, 9]), h = R.int(-3, 3) || 1, D = -2 * A * h; return { enun: 'Al completar el cuadrado en ' + M(X.terms([[A, 'x^2'], [D, 'x']])) + ', ¿qué número se suma?', campos: [{ et: 'suma', v: D * D / (4 * A) }], resp: [['Regla', M(A + '\\left(\\dfrac{' + D + '}{' + 2 * A + '}\\right)^2 = ' + D * D / (4 * A))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [ejG2oe, labAmbas, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
