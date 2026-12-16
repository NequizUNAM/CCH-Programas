/* LABORATORIOS · MAT3-U4-T05 (4.5 Transformación de la ecuación general a la ordinaria) · Aprendizaje 11.
   Completar el cuadrado con piezas que se reacomodan (animación), general → ordinaria con fracciones exactas y elementos (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, Q = X.Q, vt = X.vtex, el = X.el;
  var qt = function (q) { return Q.tex(q); }, qp = function (q) { return Q.texp(q); };

  function labCuad() {
    var raiz = $('#lab-cuad'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), D = 6, an = null;
    function rect(G, x, y, w, h, fill, txt) { el('rect', { x: x, y: y, width: w, height: h, fill: fill, stroke: '#1f2937', 'stroke-width': 1.5 }, G.g); if (txt && w > 18 && h > 14) G.txt([x + w / 2, y + h / 2 + 5], txt, { col: '#1f2937' }); }
    function draw(t) {
      var e = t == null ? 1 : X.suave(t), G = X.geo(svg, 640, 330), S = 150, u = 15, w = D / 2 * u, x0 = 40, y0 = 40, lerp = function (a, b) { return a + (b - a) * e; };
      rect(G, x0, y0, S, S, 'rgba(21,101,192,.22)', 'x²');
      var sx = x0 + S + 30; /* tira original D·x partida en dos mitades */
      rect(G, lerp(sx, x0 + S), y0, w, S, 'rgba(46,125,50,.25)', (D / 2) + 'x');
      var hx = lerp(sx + w + 6, x0), hy = lerp(y0, y0 + S), hw = lerp(w, S), hh = lerp(S, w);
      rect(G, hx, hy, hw, hh, 'rgba(46,125,50,.25)', (D / 2) + 'x');
      if (e > 0.85) { var op = (e - 0.85) / 0.15; el('rect', { x: x0 + S, y: y0 + S, width: w, height: w, fill: 'rgba(239,108,0,' + (0.45 * op) + ')', stroke: X.COL.par, 'stroke-width': 2, 'stroke-dasharray': '5 3' }, G.g); if (op > 0.5) G.txt([x0 + S + w / 2, y0 + S + w / 2 + 5], '' + (D / 2) * (D / 2), { col: X.COL.par }); }
      G.txt([x0 + S / 2, y0 - 10], 'x', { col: X.COL.x }); G.txt([x0 - 12, y0 + S / 2], 'x', { col: X.COL.x });
      if (e >= 1) { G.txt([x0 + (S + w) / 2, y0 + S + w + 22], 'x + ' + D / 2, { col: X.COL.sol }); G.txt([x0 + S + w + 34, y0 + (S + w) / 2], 'x + ' + D / 2, { col: X.COL.sol }); }
      var tx = 440; G.txt([tx, 70], 'x² + ' + D + 'x', { size: 22 }); G.txt([tx, 115], e >= 1 ? '= x² + ' + D + 'x + ' + (D / 2) * (D / 2) + ' − ' + (D / 2) * (D / 2) : '', { size: 18 });
      G.txt([tx, 160], e >= 1 ? '= (x + ' + D / 2 + ')² − ' + (D / 2) * (D / 2) : '', { size: 20, col: X.COL.sol });
      res.innerHTML = '<p class="mb-0">' + (e >= 1 ? 'La tira de ' + M(D + 'x') + ' se parte en dos de ' + M((D / 2) + 'x') + ' que rodean al cuadrado ' + M('x^2') + '. Falta el cuadrito de ' + M((D / 2) + '\\times' + (D / 2) + ' = ' + (D / 2) * (D / 2)) + ' (la mitad de D, al cuadrado) para completar un cuadrado de lado ' + M('x + ' + D / 2) + ': ' + M('x^2 + ' + D + 'x = (x + ' + D / 2 + ')^2 - ' + (D / 2) * (D / 2)) + '.' : 'Las piezas se reacomodan…') + '</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['D', 'Coeficiente D (par)', 2, 10, 2, 6]], function (o) { D = o.D; if (an) an.stop(); draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(4000, draw); });
  }

  function leeQ(v, ks) { var o = {}; for (var i = 0; i < ks.length; i++) { var q = Q.parse(v[ks[i]]); if (!q) return null; o[ks[i]] = q; } return o; }
  function ejG2o() {
    X.ejemplo({
      raiz: '#ej-g2o', id: 'MAT3-U4-T05-EJ01', propuesta: { eje: 'v', a: '1', D: '-4', E: '-8', F: '28' },
      validar: function (v) { var o = leeQ(v, ['a', 'D', 'E', 'F']); if (!o) return 'Escribe los coeficientes (enteros, decimales o fracciones).'; if (o.a[0] === 0) return '<b>Restricción:</b> el coeficiente del término cuadrático no puede ser 0.';
        if ((v.eje === 'v' ? o.E : o.D)[0] === 0) return '<b>Restricción:</b> el coeficiente de la variable lineal (' + (v.eje === 'v' ? 'E' : 'D') + ') no puede ser 0; si lo es, la ecuación no es una parábola.'; return null; },
      preparar: function (v) { var o = leeQ(v, ['a', 'D', 'E', 'F']), vtc = v.eje === 'v'; o.vtc = vtc;
        o.d = Q.div(vtc ? o.D : o.E, o.a); o.e = Q.div(vtc ? o.E : o.D, o.a); o.f = Q.div(o.F, o.a); /* s² + d s + e t + f = 0 */
        o.m = Q.div(o.d, [2, 1]); o.m2 = Q.mul(o.m, o.m); o.R0 = Q.sub(o.m2, o.f); /* (s + m)² = −e t + R0 */
        o.hs = Q.neg(o.m); o.kt = Q.div(o.R0, o.e); o.c4 = Q.neg(o.e);
        o.P = vtc ? { eje: 'v', h: Q.val(o.hs), k: Q.val(o.kt), p: Q.val(o.c4) / 4 } : { eje: 'h', h: Q.val(o.kt), k: Q.val(o.hs), p: Q.val(o.c4) / 4 }; o.E2 = X.parEl(o.P); return o; },
      resumen: function (o) { return MD(C('sol', X.parOrdTex(o.P))) + '<p class="mb-0">' + M('V(' + vt(o.P.h) + ',\\ ' + vt(o.P.k) + '),\\ p = ' + vt(o.P.p) + ',\\ F(' + vt(o.E2.F[0]) + ',\\ ' + vt(o.E2.F[1]) + ')') + '</p>'; },
      pasos: function (o) { var s = o.vtc ? 'x' : 'y', t = o.vtc ? 'y' : 'x', st = [];
        var orig = o.vtc ? X.terms([[Q.val(o.a), 'x^2'], [Q.val(o.D), 'x'], [Q.val(o.E), 'y'], [Q.val(o.F), '']]) : X.terms([[Q.val(o.a), 'y^2'], [Q.val(o.D), 'x'], [Q.val(o.E), 'y'], [Q.val(o.F), '']]);
        st.push(['Ecuación general', M(orig + ' = 0')]);
        if (!Q.eq(o.a, [1, 1])) st.push(['Divide entre ' + Q.str(o.a), M(X.terms([[1, s + '^2'], [Q.val(o.d), s], [Q.val(o.e), t], [Q.val(o.f), '']]) + ' = 0')]);
        st.push(['Separa las variables', M(X.terms([[1, s + '^2'], [Q.val(o.d), s]]) + ' = ' + X.terms([[-Q.val(o.e), t], [-Q.val(o.f), '']]))]);
        st.push(['Suma (la mitad de ' + Q.str(o.d) + ')²', M('\\left(\\dfrac{' + qt(o.d) + '}{2}\\right)^2 = ' + qt(o.m2)) + ' en ambos miembros: ' + M(X.terms([[1, s + '^2'], [Q.val(o.d), s], [Q.val(o.m2), '']]) + ' = ' + X.terms([[-Q.val(o.e), t], [Q.val(o.R0), '']]))]);
        st.push(['Factoriza el trinomio', M(X.sq(s, Q.val(o.hs)) + ' = ' + X.terms([[-Q.val(o.e), t], [Q.val(o.R0), '']]))]);
        st.push(['Factor común ' + Q.str(o.c4), M(C('sol', X.parOrdTex(o.P)))]);
        st.push(['Elementos', M('V(' + vt(o.P.h) + ',\\ ' + vt(o.P.k) + '),\\ 4p = ' + qt(o.c4) + '\\Rightarrow p = ' + vt(o.P.p) + ',\\ F(' + vt(o.E2.F[0]) + ',\\ ' + vt(o.E2.F[1]) + '),\\ ' + (o.vtc ? 'y = ' + vt(o.E2.dir.y) : 'x = ' + vt(o.E2.dir.x)) + ',\\ LR = ' + vt(o.E2.lr))]);
        return st; },
      dibujar: function (o, i, raiz) { var Cc = X.plano($('svg.mx-fig', raiz), X.parPts(o.P), { H: 340, marg: 2 }); if (i < 0 || i >= 4) X.parDibuja(Cc, o.P, { col: X.COL.sol, anim: i === 4 }); }
    });
  }

  var gens = [
    function () { var d = 2 * R.nz(-5, 5); return { enun: '¿Qué número se suma a ' + M(X.terms([[1, 'x^2'], [d, 'x']])) + ' para completar un trinomio cuadrado perfecto?', campos: [{ et: 'n', v: d * d / 4 }], resp: [['Mitad al cuadrado', M('\\left(\\dfrac{' + d + '}{2}\\right)^2 = ' + d * d / 4)]] }; },
    function () { var h = R.int(-4, 4), k = R.int(-4, 4), p = R.nz(-2, 2), G = X.parGen({ eje: 'v', h: h, k: k, p: p });
      return { enun: 'Vértice de la parábola ' + M(X.genTex(G)) + '.', campos: [{ et: 'h', v: h }, { et: 'k', v: k }], resp: [['Completa el cuadrado', M(X.parOrdTex({ eje: 'v', h: h, k: k, p: p }))]] }; },
    function () { var h = R.int(-4, 4), k = R.int(-4, 4), p = R.nz(-2, 2), G = X.parGen({ eje: 'h', h: h, k: k, p: p });
      return { enun: 'Escribe p para la parábola ' + M(X.genTex(G)) + '.', campos: [{ et: 'p', v: p }], resp: [['Ordinaria', M(X.parOrdTex({ eje: 'h', h: h, k: k, p: p })) + ', así que ' + M('4p = ' + 4 * p)]] }; },
    function () { return X.opcion('Para pasar ' + M('3x^2 + 12x - 6y + 1 = 0') + ' a la forma ordinaria, el primer paso es…', 'Dividir entre 3', ['Sumar 36 en ambos miembros', 'Elevar al cuadrado', 'Despejar x'], [['Coeficiente 1', 'Para completar el cuadrado el término cuadrático debe tener coeficiente 1.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labCuad, ejG2o, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
