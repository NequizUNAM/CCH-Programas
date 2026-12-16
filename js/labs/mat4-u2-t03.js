/* LABORATORIOS · MAT4-U2-T03 (2.3 Gráfica de funciones racionales) · Aprendizajes 4 y 5.
   x = 10, 100, 1000, 10000 con alejamiento animado (lab), coeficientes de (ax + b)/(cx + d) con colores
   de la regla 9.1 (lab), gráfica completa con asíntota horizontal distinta del eje x (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, vt = X.vtex, Q = X.Q;

  /* ---------- Lab: alejarse ---------- */
  function labLejos() {
    var raiz = $('#lab-lejos'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), fn = function (x) { return (2 * x + 1) / (x - 3); }, XS = [10, 100, 1000, 10000], k = 0, an = null;
    function draw(xmax, n) {
      var Cc = X.cart(svg, { W: 640, H: 300, x0: -0.08 * xmax, x1: xmax, y0: -1, y1: 6, ystep: 1, lystep: 1, xf: function (x) { return f(x, 0); } }); X.recorta(Cc);
      Cc.hline(2, { col: X.COL.sol, w: 2.4 }); Cc.vline(3, { col: X.COL.res });
      X.plotCortes(Cc, fn, [3], { col: X.COL.x, n: 1200 });
      XS.slice(0, n).forEach(function (x) { if (x <= xmax) Cc.pt(x, fn(x), { col: X.COL.par, r: 6, label: 'x = ' + x, dy: -12 }); });
      res.innerHTML = X.htable(['x', 'f(x)', 'f(x) − 2'], XS.slice(0, n).map(function (x) { return [x, f(fn(x), 6), f(fn(x) - 2, 6)]; })) +
        '<p class="mb-0">' + (n >= 4 ? 'Los valores se acercan a <b>2</b> = cociente de los coeficientes principales ' + M('\\tfrac{2}{1}') + ': asíntota horizontal ' + M(C('sol', 'y = 2')) + '. La diferencia ' + M('f(x) - 2 = \\tfrac{7}{x - 3}') + ' tiende a 0.' : 'Reproduce para ver la tabla completa.') + '</p>';
      Util.tex(res);
    }
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop();
      an = X.anima(8000, function (t) { var s = t * 4, i = Math.min(3, Math.floor(s)), u = X.suave(Math.min(1, (s - i) * 1.4)), a = i === 0 ? 12 : XS[i - 1] * 1.2, b = XS[i] * 1.2; draw(Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * u), i + (u > 0.95 ? 1 : 0)); }, function () { draw(12000, 4); }); });
    draw(12, 1);
  }

  /* ---------- Lab: (ax + b)/(cx + d) ---------- */
  function labCoef() {
    var raiz = $('#lab-coef'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), cd = X.PAR.D;
    X.sliders($('.ctl', raiz), [['a', 'a', -4, 4, 0.5, 2], ['b', 'b', -4, 4, 0.5, 1], ['c', 'c', -4, 4, 0.5, 1], ['d', 'd', -4, 4, 0.5, -1]], function (v) {
      var a = v.a, b = v.b, c = v.c, d = v.d, fn = function (x) { return (a * x + b) / (c * x + d); }, Cc = X.cart(svg, { W: 640, H: 340, x0: -8, x1: 8, y0: -8, y1: 8, step: 1, ystep: 1, lystep: 2 }), det = a * d - b * c; X.recorta(Cc);
      var col = function (k, x) { return C({ a: X.ABC.a, b: X.ABC.b, c: X.ABC.c, d: cd }[k], vt(x)); };
      var tx = '\\dfrac{' + col('a', a) + 'x + ' + X.par(vt(b)).replace(vt(b), col('b', b)) + '}{' + col('c', c) + 'x + ' + X.par(vt(d)).replace(vt(d), col('d', d)) + '}', msg;
      if (c === 0 && d === 0) { msg = 'Con ' + M('c = d = 0') + ' el denominador es 0: no hay función.'; }
      else if (c === 0) { Cc.plot(fn, { col: X.COL.x }); msg = 'Con ' + M(col('c', 0)) + ' el denominador es constante: es una <b>recta</b>, no una racional.'; }
      else if (Math.abs(det) < 1e-12) { var h = -d / c; Cc.plot(function () { return a / c; }, { col: X.COL.x }); X.hueco(Cc, h, a / c, X.COL.x); msg = M('ad - bc = 0') + ': numerador y denominador tienen el mismo factor. La gráfica es la recta ' + M('y = ' + vt(a / c)) + ' con un <b>hueco</b> en ' + M('x = ' + vt(h)) + '.'; }
      else {
        var av = -d / c, ah = a / c; Cc.vline(av, { col: X.COL.res }); Cc.hline(ah, { col: X.COL.sol }); X.plotCortes(Cc, fn, [av], { col: X.COL.x });
        if (a !== 0) Cc.pt(-b / a, 0, { col: X.COL.y, r: 6 }); if (d !== 0) Cc.pt(0, b / d, { col: X.COL.par, r: 6 });
        msg = '<ul class="mb-0"><li>Asíntota vertical: ' + M('x = -\\dfrac{' + col('d', d) + '}{' + col('c', c) + '} = ' + vt(av)) + ' (roja).</li><li>Asíntota horizontal (grados iguales): ' + M('y = \\dfrac{' + col('a', a) + '}{' + col('c', c) + '} = ' + vt(ah)) + ' (morada).</li><li>Cero: ' + (a !== 0 ? M('x = -\\dfrac{' + col('b', b) + '}{' + col('a', a) + '} = ' + vt(-b / a)) : 'no hay (numerador constante)') + '; ordenada al origen: ' + (d !== 0 ? M('\\dfrac{' + col('b', b) + '}{' + col('d', d) + '} = ' + vt(b / d)) : 'no hay (0 no está en el dominio)') + '.</li><li>Rango: ' + M('\\mathbb{R} - \\{' + vt(ah) + '\\}') + '.</li></ul>';
      }
      res.innerHTML = '<p class="mb-1">' + M('f(x) = ' + tx) + '</p>' + msg; Util.tex(res);
    });
    X.ctlP(raiz, { a: 'A', b: 'B', c: 'C', d: 'D' });
  }

  /* ---------- EJ: gráfica completa ---------- */
  function leeQ(s) { var c = X.leePol(s); if (!c || c.length > 3 || c.some(function (a) { return !Number.isInteger(a); })) return null; return X.limpia(c); }
  function ejGraf() {
    X.ejemplo({
      raiz: '#ej-graf', id: 'MAT4-U2-T03-EJ01', propuesta: { p: '2, 0, -2', q: '1, 0, -4' },
      validar: function (v) { var p = leeQ(v.p), q = leeQ(v.q); if (!p || !q) return 'Escribe coeficientes <b>enteros</b> de grado a lo más 2.'; if (q.length < 2) return 'El denominador debe tener grado 1 o 2.'; if (p.length > q.length) return 'Para este aprendizaje el numerador no debe tener mayor grado que el denominador (si no, no hay asíntota horizontal).'; if (p.every(function (a) { return a === 0; })) return 'Elige un numerador distinto de 0.'; return null; },
      preparar: function (v) { return X.racional(leeQ(v.p), leeQ(v.q)); },
      resumen: function (Rr) { return MD('f(x) = ' + X.racTex(Rr.p, Rr.q) + ',\\qquad \\text{AH: } y = ' + vt(Rr.ah) + ',\\qquad \\text{Ran} \\approx ' + X.unionTex(Rr.rango)); },
      pasos: function (Rr) { return X.racPasos(Rr, { lejos: true }); },
      dibujar: function (Rr, i, raiz) { var nivel = i < 0 ? 9 : [0, 0, 1, 2, 3, 4, 5, 6, 6][i]; X.racDibuja($('svg.mx-fig', raiz), Rr, nivel, { anim: i === 7 }); }
    });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var a = R.nz(-6, 6), c = R.nz(-4, 4), b = R.int(-5, 5), d = R.int(-5, 5); if (a * d === b * c) d += 1;
      return { enun: 'Asíntota horizontal de ' + M('f(x) = \\dfrac{' + X.terms([[a, 'x'], [b, '']]) + '}{' + X.terms([[c, 'x'], [d, '']]) + '}') + ': ' + M('y = ?') + ' (fracción o decimal)', campos: [{ et: 'y =', v: Q.F(a, c) }], resp: [['Grados iguales', M('y = \\dfrac{' + a + '}{' + c + '} = ' + Q.tex(Q.F(a, c)))]] }; },
    function () { var a = R.nz(-4, 4), b = R.nz(-4, 4), r = R.nz(-3, 3), s = R.nz(-3, 3); while (s === r) s = R.nz(-3, 3);
      return { enun: 'Asíntota horizontal de ' + M('f(x) = \\dfrac{' + X.polTex([a, 0, b]) + '}{' + X.polTex(X.desdeRaices(1, [r, s])) + '}') + ': ' + M('y = ?'), campos: [{ et: 'y =', v: a }], resp: [['Grados iguales (2)', M('y = \\dfrac{' + a + '}{1} = ' + a)]] }; },
    function () { var k = R.pick([1, 2, 3]), h = R.pick([-2, -1, 1, 2]), sig = R.pick([1, -1]), ok = '\\dfrac{' + (sig > 0 ? '' : '-') + '1}{x ' + (h < 0 ? '+ ' + (-h) : '- ' + h) + '} + ' + k;
      var fig = X.cartStr(function (Cc) { X.recorta(Cc); Cc.vline(h, { col: X.COL.res }); Cc.hline(k, { col: X.COL.sol }); X.plotCortes(Cc, function (x) { return sig / (x - h) + k; }, [h], { col: X.COL.x }); }, { W: 420, H: 240, x0: -5, x1: 5, y0: -4, y1: 7, step: 1, ystep: 1, lystep: 2 }, 'Gráfica de una función racional');
      return X.opcion('¿Qué expresión corresponde a la gráfica?' + fig, M(ok), [M('\\dfrac{' + (sig > 0 ? '' : '-') + '1}{x ' + (h < 0 ? '- ' + (-h) : '+ ' + h) + '} + ' + k), M('\\dfrac{' + (sig > 0 ? '-' : '') + '1}{x ' + (h < 0 ? '+ ' + (-h) : '- ' + h) + '} + ' + k), M('\\dfrac{' + (sig > 0 ? '' : '-') + '1}{x ' + (h < 0 ? '+ ' + (-h) : '- ' + h) + '} - ' + k)],
        [['Asíntotas', 'Vertical ' + M('x = ' + h) + ' y horizontal ' + M('y = ' + k) + '.'], ['Ramas', 'A la derecha de la asíntota vertical la curva va ' + (sig > 0 ? 'arriba' : 'abajo') + ': el numerador es ' + (sig > 0 ? 'positivo' : 'negativo') + '.']]); },
    function () { var a = R.nz(-5, 5), c = R.pick([1, 2]); return X.opcion('¿Cuál es el rango de ' + M('f(x) = \\dfrac{' + X.terms([[a, 'x'], [1, '']]) + '}{' + X.terms([[c, 'x'], [-3, '']]) + '}') + '?', M('\\mathbb{R} - \\{' + Q.tex(Q.F(a, c)) + '\\}'), [M('\\mathbb{R} - \\{' + Q.tex(Q.F(3, c)) + '\\}'), M('\\mathbb{R}'), M('(' + Q.tex(Q.F(a, c)) + ',\\ \\infty)')], [['Asíntota horizontal', 'Grados iguales: ' + M('y = ' + Q.tex(Q.F(a, c))) + '. La función (de la forma (ax+b)/(cx+d) con ad − bc ≠ 0) toma todos los valores excepto ese.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labLejos, labCoef, ejGraf, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
