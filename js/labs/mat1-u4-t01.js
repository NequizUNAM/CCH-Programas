/* LABORATORIOS · MAT1-U4-T01 (4.1 Soluciones de una ecuación lineal con dos incógnitas) · Aprendizaje 1.
   Punto arrastrable sobre ax + by = c (SVG, de la plantilla), soluciones de tu ecuación (EJ), banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, el = X.el, R = X.R;

  function labSol() {
    var raiz = $('#lab-sol'); if (!raiz) return;
    var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), cnt = $('.cnt', raiz), st = { a: 2, b: 3, c: 12 }, marcas = [], C;
    function dib() {
      var a = st.a, b = st.b, c = st.c; marcas = []; cnt.textContent = 0;
      C = X.cart(svg, { W: 640, H: 340, x0: -4, x1: 12, y0: -4, y1: 9, step: 1, lstep: 2, lystep: 2 });
      C.recta(a, b, c, { col: '#1565C0' });
      function lee(x, y) { var v = a * x + b * y, ok = Math.abs(v - c) < 1e-9;
        res.innerHTML = X.ecABC(a, b, c) + '<br>' + M(X.cabc('a', a) + '\\left(' + X.C('x', X.fmt(x)) + '\\right) + ' + X.cabc('b', b) + '\\left(' + X.C('y', X.fmt(y)) + '\\right) = ' + X.fmt(v)) + ' → ' + (ok ? '<b class="c-y">✔ es solución de ' + M(a + 'x + ' + b + 'y = ' + c) + '</b>' : '<span class="c-res">✘ no es solución (no da ' + c + ')</span>'); Util.tex(res); }
      C.drag(3, (c - 3 * a) / b, function (x, y) { lee(x, y); }, { snap: 0.5, label: 'P', col: '#880E4F' });
      lee(3, (c - 3 * a) / b);
    }
    $('[data-accion="marcar"]', raiz).addEventListener('click', function () {
      var a = st.a, b = st.b, c = st.c, cand = [-3, -1.5, 0, 1.5, 3, 4.5, 6, 7.5, 9, 10.5].filter(function (x) { var y = (c - a * x) / b; return y >= -4 && y <= 9 && marcas.indexOf(x) < 0; });
      if (!cand.length) return; var x = R.pick(cand), y = (c - a * x) / b; marcas.push(x); C.pt(x, y, { col: '#2E7D32', r: 5, label: '(' + X.fmt(x) + ', ' + X.fmt(y, 2) + ')' }); cnt.textContent = marcas.length;
    });
    X.sliders($('.ctl', raiz), [['a', 'a (coef. de x)', 1, 6, 1, 2], ['b', 'b (coef. de y)', 1, 6, 1, 3], ['c', 'c', 6, 30, 1, 12]], function (o) { st = o; dib(); });
  }

  function ejSol2() {
    X.ejemplo({
      raiz: '#ej-sol2', id: 'MAT1-U4-T01-EJ01', propuesta: { a: '50', b: '30', c: '600', x: '6' },
      validar: function (v) { var a = Q.parse(v.a), b = Q.parse(v.b), c = Q.parse(v.c), x = Q.parse(v.x); if (!a || !b || !c || !x) return 'Escribe a, b, c y x como números.'; if (b[0] === 0) return '<b>Restricción:</b> b ≠ 0 para poder despejar y.'; return null; },
      preparar: function (v) { var a = Q.parse(v.a), b = Q.parse(v.b), c = Q.parse(v.c), x = Q.parse(v.x), f = function (t) { return Q.div(Q.sub(c, Q.mul(a, t)), b); }; return { a: a, b: b, c: c, x: x, y: f(x), f: f }; },
      resumen: function (v) { return MD(X.ecSis(v.a, v.b, v.c) + '\\qquad (' + X.C('x', Q.tex(v.x)) + ',\\ ' + X.C('y', Q.tex(v.y)) + ')'); },
      pasos: function (v) {
        var t = Q.tex, xs = [0, 3, 6, 9, 12].map(function (k) { return Q.F(k); }), filas = xs.map(function (x) { return [M(t(x)), M(t(v.f(x)))]; });
        return [
          ['Sustituir x', X.ecABC(v.a, v.b, v.c) + '<br>Con ' + M('x = ' + X.C('x', t(v.x))) + ':' + MD(X.cabc('a', v.a) + '\\left(' + t(v.x) + '\\right) + ' + X.cabc('b', v.b) + 'y = ' + X.cabc('c', v.c))],
          ['Propiedad aditiva', MD(t(v.b) + 'y = ' + t(v.c) + ' - ' + Q.texp(Q.mul(v.a, v.x)) + ' = ' + t(Q.sub(v.c, Q.mul(v.a, v.x))))],
          ['Propiedad multiplicativa', MD('y = ' + X.C('y', t(v.y))) + 'El par ' + M('(' + t(v.x) + ',\\ ' + t(v.y) + ')') + ' es <b>una</b> solución.'],
          ['Despeje general', 'Para cualquier x: ' + MD('y = \\dfrac{' + t(v.c) + ' - ' + t(v.a) + 'x}{' + t(v.b) + '}') + 'Es una función lineal: hay una solución por cada valor de x.'],
          ['Más soluciones', X.htable(['x', 'y'], filas) + '<small>En un problema de conteo (boletos, personas) solo sirven las soluciones con números enteros no negativos.</small>']
        ];
      },
      dibujar: function (v, i, raiz) {
        var a = Q.val(v.a), b = Q.val(v.b), c = Q.val(v.c), pts = [[0, c / b], [Q.val(v.x), Q.val(v.y)]]; if (a !== 0) pts.push([c / a, 0]);
        var C = X.cartAuto($('svg.mx-fig', raiz), pts); C.recta(a, b, c, { col: '#1565C0' });
        if (i < 0 || i >= 4) [0, 3, 6, 9, 12].forEach(function (k) { var y = (c - a * k) / b; if (y >= C.o.y0 && y <= C.o.y1 && k <= C.o.x1) C.pt(k, y, { col: '#2E7D32', r: 4 }); });
        if (i < 0 || i >= 2) C.pt(pts[1][0], pts[1][1], { col: '#880E4F', r: 7, label: '(' + X.fmt(pts[1][0], 2) + ', ' + X.fmt(pts[1][1], 2) + ')' });
      }
    });
  }

  var gens = [
    function () { var a = R.int(1, 6), b = R.int(1, 6), x = R.int(-4, 6), y = R.int(-4, 6), c = a * x + b * y, good = '(' + x + ', ' + y + ')', bad = []; while (bad.length < 3) { var p = [x + R.int(-3, 3), y + R.int(-3, 3)]; if (a * p[0] + b * p[1] !== c && bad.indexOf('(' + p[0] + ', ' + p[1] + ')') < 0) bad.push('(' + p[0] + ', ' + p[1] + ')'); }
      return X.opcion('¿Cuál de los pares ' + M('(x, y)') + ' es solución de ' + M(X.terms([[a, 'x'], [b, 'y']]) + ' = ' + c) + '?', good, bad.concat([good]), [['Sustituye', M(a + '(' + x + ') + ' + b + '(' + y + ') = ' + c) + ' ✔'], ['Recuerda', 'Hay una infinidad de soluciones: todos los puntos de la recta.']]); },
    function () { var a = R.int(2, 5), b = R.int(2, 5), x = R.int(1, 6), y = R.int(1, 6), c = a * x + b * y; return { enun: 'Completa la solución ' + M('(' + x + ',\\ \\square)') + ' de ' + M(a + 'x + ' + b + 'y = ' + c), campos: [{ et: 'y', v: y }], resp: [['Sustituir', M(a + '(' + x + ') + ' + b + 'y = ' + c + '\\Rightarrow ' + b + 'y = ' + (c - a * x) + '\\Rightarrow y = ' + X.C('sol', String(y)))]] }; },
    function () { return X.opcion('¿Cuántas soluciones tiene la ecuación ' + M('3x - y = 5') + '?', 'Una infinidad', ['Una infinidad', 'Una', 'Dos', 'Ninguna'], [['Explicación', 'Cada x da un valor de y (y = 3x − 5): las soluciones forman una recta.']]); },
    function () { var pa = R.pick([40, 50, 60]), pn = R.pick([20, 25, 30]), na = R.int(2, 8), nn = R.int(2, 10), T = pa * na + pn * nn; return { enun: 'Boletos de adulto a $' + pa + ' y de niño a $' + pn + '; se recaudaron $' + T + '. Si se vendieron ' + na + ' de adulto, ¿cuántos de niño?', campos: [{ et: 'Niños', v: nn }], resp: [['Ecuación', M(pa + 'x + ' + pn + 'y = ' + T)], ['Sustituir x = ' + na, M(pn + 'y = ' + (T - pa * na) + '\\Rightarrow y = ' + X.C('sol', String(nn)))]] }; },
    function () { var a = R.int(1, 4), b = R.int(1, 4), c = R.int(6, 20); return X.opcion('¿Dónde corta la recta ' + M(a + 'x + ' + b + 'y = ' + c) + ' al eje y?', M('(0,\\ ' + X.vtex(c / b) + ')'), [M('(0,\\ ' + X.vtex(c / b) + ')'), M('(' + X.vtex(c / a) + ',\\ 0)'), M('(0,\\ ' + c + ')'), M('(0,\\ ' + b + ')')], [['Eje y', 'En el eje y, x = 0: ' + M(b + 'y = ' + c + '\\Rightarrow y = ' + X.vtex(c / b))]]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labSol, ejSol2, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
    X.abcCtl('#lab-sol', { a: 'a', b: 'b', c: 'c' }); X.abcCtl('#ej-sol2', { a: 'a', b: 'b', c: 'c' }); /* regla 9.1 */
  });
})();
