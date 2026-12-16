/* LABORATORIOS · MAT1-U2-T04 (2.4 Variación lineal y = ax + b) · Aprendizaje 3.
   Taxi en cuatro representaciones (SVG, de la plantilla), tránsito entre representaciones (EJ), banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, el = X.el, R = X.R;
  var eqTex = function (a, b) { return 'y = ' + X.terms([[a, 'x'], [b, '']]); };
  var eqQ = function (a, b) { var t = ''; if (a[0] !== 0) t = (Q.eq(a, [1, 1]) ? '' : Q.eq(a, [-1, 1]) ? '-' : Q.tex(a)) + 'x'; if (b[0] !== 0 || !t) t += (t ? (b[0] < 0 ? ' - ' : ' + ') + Q.tex([Math.abs(b[0]), b[1]]) : Q.tex(b)); return 'y = ' + t; };

  function labTaxi() {
    var raiz = $('#lab-taxi'); if (!raiz) return;
    var svg = $('svg.mx-fig', raiz), tb = $('.tb', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['a', 'Costo por km a ($)', 0, 20, 0.5, 9], ['b', 'Banderazo b ($)', 0, 60, 1, 15], ['x', 'Distancia x (km)', 0, 10, 1, 4]], function (o) {
      var a = o.a, b = o.b, x = o.x, ymax = Math.max(40, 10 * a + b) * 1.08;
      var C = X.cart(svg, { W: 640, H: 300, x0: -0.5, x1: 10.5, y0: -ymax * 0.06, y1: ymax, step: 1, ystep: X.niceStep(ymax), lstep: 1, lystep: X.niceStep(ymax) * 2, xn: 'x (km)', yn: 'y ($)' });
      C.plot(function (t) { return a * t + b; }, { from: 0, to: 10, col: '#00838F' }); C.pt(0, b, { col: X.ABC.b, label: 'b = ' + X.fmt(b) });
      var y1 = a * x + b, y2 = a * (x + 1) + b;
      if (x < 10) { C.seg(x, y1, x + 1, y1, { col: '#1565C0', dash: '4 3' }); C.seg(x + 1, y1, x + 1, y2, { col: '#2E7D32', dash: '4 3' }); C.txt(x + 0.5, y1, 'Δx = 1', { dy: 16, col: '#1565C0' }); C.txt(x + 1, (y1 + y2) / 2, 'Δy = ' + X.fmt(a), { dx: 36, col: '#2E7D32' }); }
      C.pt(x, y1, { col: '#880E4F', label: '(' + x + ', ' + X.fmt(y1) + ')' });
      tb.innerHTML = X.htable(['x (km)', 0, 1, 2, 3, 4, 5], [['y ($)'].concat([0, 1, 2, 3, 4, 5].map(function (t) { return X.fmt(a * t + b); })), ['Δy', '—'].concat([1, 2, 3, 4, 5].map(function () { return '+' + X.fmt(a); }))]);
      res.innerHTML = '<b>Algebraica:</b> ' + X.linABC(a, b) + ' ·<b>Verbal:</b> «se cobran $' + X.fmt(b) + ' al subir y $' + X.fmt(a) + ' por cada kilómetro». ' + (b === 0 ? '<b>Como b = 0, la variación es directamente proporcional:</b> la gráfica pasa por el origen y ' + M('\\tfrac{y}{x}') + ' es constante.' : 'Como ' + M('b\\neq0') + ' la variación es lineal pero <b>no</b> proporcional: si la distancia se duplica, el costo no se duplica.');
      Util.tex(res);
    });
  }

  function ejRepr() {
    X.ejemplo({
      raiz: '#ej-repr', id: 'MAT1-U2-T04-EJ01', propuesta: { modo: 'tabla', x1: '2', y1: '190', x2: '5', y2: '265' },
      validar: function (v) {
        var n = ['x1', 'y1', 'x2', 'y2'].map(function (k) { return Q.parse(v[k]); });
        if (v.modo === 'param') { if (!n[0] || !n[1]) return 'Escribe a (casilla x₁) y b (casilla y₁) como números.'; return null; }
        if (n.some(function (q) { return !q; })) return 'Escribe las dos filas de la tabla como números.';
        if (Q.eq(n[0], n[2])) return '<b>Restricción:</b> las dos filas deben tener distinto valor de x (si Δx = 0 no hay razón de cambio).';
        return null;
      },
      preparar: function (v) {
        var a, b, P = [];
        if (v.modo === 'param') { a = Q.parse(v.x1); b = Q.parse(v.y1); }
        else { var x1 = Q.parse(v.x1), y1 = Q.parse(v.y1), x2 = Q.parse(v.x2), y2 = Q.parse(v.y2); a = Q.div(Q.sub(y2, y1), Q.sub(x2, x1)); b = Q.sub(y1, Q.mul(a, x1)); P = [x1, y1, x2, y2]; }
        return { modo: v.modo, a: a, b: b, P: P };
      },
      resumen: function (v) { return MD(X.C('sol', eqQ(v.a, v.b))); },
      pasos: function (v) {
        var a = v.a, b = v.b, S = [], av = Q.val(a), bv = Q.val(b);
        if (v.modo === 'tabla') {
          var x1 = v.P[0], y1 = v.P[1], x2 = v.P[2], y2 = v.P[3];
          S.push(['Razón de cambio (a)', MD('a = \\dfrac{' + Q.tex(y2) + ' - ' + Q.texp(y1) + '}{' + Q.tex(x2) + ' - ' + Q.texp(x1) + '} = ' + X.C('par', Q.tex(a)))]);
          S.push(['Condición inicial (b)', 'De ' + M('y_1 = a x_1 + b') + ': ' + MD('b = ' + Q.tex(y1) + ' - ' + Q.texp(a) + '\\left(' + Q.tex(x1) + '\\right) = ' + X.C('par', Q.tex(b)))]);
        } else S.push(['Parámetros', 'Razón de cambio ' + M('a = ' + X.C('par', Q.tex(a))) + ' y condición inicial ' + M('b = ' + X.C('par', Q.tex(b))) + '.']);
        S.push(['Algebraica', MD(X.C('sol', eqQ(a, b)))]);
        var xs = [0, 1, 2, 3, 4, 5];
        S.push(['Tabular', X.htable(['x'].concat(xs), [['y'].concat(xs.map(function (x) { return M(Q.tex(Q.add(Q.mul(a, Q.F(x)), b))); })), ['Δy', '—'].concat(xs.slice(1).map(function () { return M((av >= 0 ? '+' : '') + Q.tex(a)); }))]) + 'Los incrementos son constantes: <b>variación lineal</b>.']);
        S.push(['Gráfica', 'Recta que corta al eje y en ' + M('(0,\\ ' + Q.tex(b) + ')') + ' y que ' + (av > 0 ? 'sube' : av < 0 ? 'baja' : 'es horizontal') + (av !== 0 ? ' ' + X.fmt(Math.abs(av), 4) + ' unidades por cada unidad a la derecha.' : '.')]);
        S.push(['Verbal', '<div class="tarjeta tarjeta--ej">«Se parte de ' + X.fmt(bv, 4) + ' y, por cada unidad que aumenta x, y ' + (av >= 0 ? 'aumenta ' : 'disminuye ') + X.fmt(Math.abs(av), 4) + '». ' + (b[0] === 0 ? 'Como b = 0, es <b>directamente proporcional</b>.' : 'Como b ≠ 0, <b>no</b> es proporcional.') + '</div>']);
        return S;
      },
      dibujar: function (v, i, raiz) {
        var a = Q.val(v.a), b = Q.val(v.b), pts = [0, 1, 2, 3, 4, 5].map(function (x) { return [x, a * x + b]; }), C = X.cartAuto($('svg.mx-fig', raiz), pts);
        C.plot(function (x) { return a * x + b; }, { col: '#00838F', anim: i < 0 });
        pts.forEach(function (p) { C.pt(p[0], p[1], { col: '#1565C0', r: 4 }); });
        C.pt(0, b, { col: '#EF6C00', label: 'b' });
        if (v.P.length) { C.pt(Q.val(v.P[0]), Q.val(v.P[1]), { col: '#880E4F', label: '(x₁, y₁)' }); C.pt(Q.val(v.P[2]), Q.val(v.P[3]), { col: '#880E4F', label: '(x₂, y₂)' }); }
      }
    });
  }

  var gens = [
    function () { var a = R.pick([2, 3, 4, 5, -2, -3]), b = R.int(-6, 9), xs = [0, 1, 2, 3], ys = xs.map(function (x) { return a * x + b; });
      return { enun: 'Escribe la expresión algebraica ' + M('y = ax + b') + ' de la tabla:' + X.htable(['x'].concat(xs), [['y'].concat(ys)]), campos: [{ et: 'a', v: a }, { et: 'b', v: b }],
        resp: [['a: incremento constante', M('a = ' + ys[1] + ' - ' + X.par(ys[0]) + ' = ' + a)], ['b: valor en x = 0', M('b = ' + b)], ['Modelo', M(X.C('sol', eqTex(a, b)))]] }; },
    function () { var a = R.pick([12, 15, 20, 25]), b = R.pick([50, 80, 100, 120]); return X.opcion('«Un gimnasio cobra $' + b + ' de inscripción y $' + a + ' por cada clase.» ¿Qué expresión lo representa (x = clases, y = pago)?', M('y = ' + a + 'x + ' + b), [M('y = ' + a + 'x + ' + b), M('y = ' + b + 'x + ' + a), M('y = ' + (a + b) + 'x'), M('y = ' + a + '(x + ' + b + ')')], [['Razón de cambio', a + ' $ por clase → coeficiente de x.'], ['Condición inicial', b + ' $ con 0 clases → término independiente.']]); },
    function () { var a = R.pick([2, 3, -1, -2]), b = R.int(-3, 4), x = R.int(-3, 5); return { enun: 'En la recta ' + M(eqTex(a, b)) + ', ¿cuál es la ordenada del punto con abscisa ' + M('x = ' + x) + '?', campos: [{ et: 'y', v: a * x + b }], resp: [['Sustitución', M('y = ' + a + '(' + x + ') ' + X.term(b, '') + ' = ' + X.C('sol', String(a * x + b)))]] }; },
    function () { var b = R.pick([0, 0, 5, 12]), a = R.pick([3, 4, 6]); return X.opcion('La relación ' + M(eqTex(a, b)) + ', ¿es directamente proporcional?', b === 0 ? 'Sí' : 'No', ['Sí', 'No'], [['Criterio', 'Es proporcional solo si b = 0 (pasa por el origen).'], ['Aquí', M('b = ' + b) + (b === 0 ? ': sí lo es.' : ': no lo es.')]]); },
    function () { var a = R.pick([2, 3, 4]), b = R.int(1, 6), x1 = R.int(0, 3), x2 = x1 + R.int(2, 4); return { enun: 'Una recta pasa por ' + M('(' + x1 + ',\\ ' + (a * x1 + b) + ')') + ' y ' + M('(' + x2 + ',\\ ' + (a * x2 + b) + ')') + '. ¿Cuál es su condición inicial b?', campos: [{ et: 'b', v: b }],
      resp: [['a', M('a = \\dfrac{' + (a * x2 + b) + ' - ' + (a * x1 + b) + '}{' + x2 + ' - ' + x1 + '} = ' + a)], ['b', M('b = ' + (a * x1 + b) + ' - ' + a + '(' + x1 + ') = ' + X.C('sol', String(b)))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labTaxi, ejRepr, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
    X.abcCtl('#lab-taxi', { a: 'a', b: 'b' }); /* regla 9.1 */
  });
})();
