/* LABORATORIOS · MAT1-U4-T02 (4.2 Método gráfico) · Aprendizaje 2.
   Dos planes de pago y su punto de equilibrio (SVG), método gráfico con tu sistema (EJ), banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, R = X.R;

  function labPlanes() {
    var raiz = $('#lab-planes'); if (!raiz) return;
    var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['b1', 'Plan A: renta ($)', 0, 300, 10, 200], ['a1', 'Plan A: por GB ($)', 5, 60, 5, 10], ['b2', 'Plan B: renta ($)', 0, 300, 10, 50], ['a2', 'Plan B: por GB ($)', 5, 60, 5, 40]], function (o) {
      var C = X.cart(svg, { W: 640, H: 320, x0: -0.5, x1: 12.5, y0: -40, y1: 800, step: 1, ystep: 100, lstep: 2, lystep: 200, xn: 'GB', yn: '$' });
      C.plot(function (x) { return o.a1 * x + o.b1; }, { from: 0, to: 12.5, col: '#1565C0' }); C.plot(function (x) { return o.a2 * x + o.b2; }, { from: 0, to: 12.5, col: '#EF6C00' });
      C.txt(12.3, o.a1 * 12.3 + o.b1, 'A', { anchor: 'end', dy: -8, col: '#1565C0' }); C.txt(12.3, o.a2 * 12.3 + o.b2, 'B', { anchor: 'end', dy: -8, col: '#EF6C00' });
      var msg;
      if (o.a1 === o.a2) msg = o.b1 === o.b2 ? 'Los planes son <b>iguales</b> (rectas coincidentes).' : 'Las rectas son <b>paralelas</b>: nunca cuestan lo mismo; siempre conviene el de menor renta.';
      else { var x = (o.b2 - o.b1) / (o.a1 - o.a2), y = o.a1 * x + o.b1;
        if (x >= 0 && x <= 12.5) C.pt(x, y, { col: '#880E4F', r: 7, label: '(' + X.fmt(x, 2) + ', ' + X.fmt(y, 1) + ')' });
        msg = MD('\\begin{cases}y = ' + o.a1 + 'x + ' + o.b1 + '\\\\ y = ' + o.a2 + 'x + ' + o.b2 + '\\end{cases}\\;\\Rightarrow\\; x = ' + X.fmt(x, 3)) + (x >= 0 ? 'Con ' + X.fmt(x, 2) + ' GB ambos planes cuestan $' + X.fmt(y, 2) + '. Antes conviene el plan ' + (o.b1 < o.b2 ? 'A' : 'B') + ' y después el ' + (o.b1 < o.b2 ? 'B' : 'A') + '.' : 'El punto de equilibrio queda en x negativo: para cualquier consumo conviene el mismo plan.'); }
      res.innerHTML = msg; Util.tex(res);
    });
  }

  function ejGraf() {
    X.ejemplo({
      raiz: '#ej-graf', abc: function (v) { return X.sisABC(v.s); }, id: 'MAT1-U4-T02-EJ01', propuesta: { a1: '1', b1: '1', c1: '7', a2: '2', b2: '-1', c2: '2' },
      validar: X.validaSis, preparar: function (v) { var s = X.leeSis(v); return { s: s, r: X.resuelveSis(s) }; },
      resumen: function (v) { return MD(X.sisTex(v.s)); },
      pasos: function (v) {
        var s = v.s, r = v.r, t = Q.tex, P = [];
        [[s.a1, s.b1, s.c1, '1', '#1565C0'], [s.a2, s.b2, s.c2, '2', '#EF6C00']].forEach(function (e) {
          var cortes = [];
          if (e[0][0] !== 0) cortes.push(M('(' + t(Q.div(e[2], e[0])) + ',\\ 0)'));
          if (e[1][0] !== 0) cortes.push(M('(0,\\ ' + t(Q.div(e[2], e[1])) + ')'));
          P.push(['Graficar la recta (' + e[3] + ')', '<span style="color:' + e[4] + '">●</span> ' + M(X.ecSis(e[0], e[1], e[2])) + (e[1][0] !== 0 ? ' ⇒ ' + M('y = ' + X.linTex({ a: Q.neg(Q.div(e[0], e[1])), b: Q.div(e[2], e[1]) })) : '') + '. Puntos de corte con los ejes: ' + cortes.join(' y ') + '.']);
        });
        if (r.tipo === 'unica') {
          var ent = r.x[1] === 1 && r.y[1] === 1;
          P.push(['Leer la intersección', 'Las rectas se cortan en ' + M(X.C('sol', '(' + X.fmt(Q.val(r.x), 3) + ',\\ ' + X.fmt(Q.val(r.y), 3) + ')')) + (ent ? '.' : ' (aproximado en la gráfica; el valor exacto es ' + M('(' + t(r.x) + ',\\ ' + t(r.y) + ')') + ').')]);
          P.push(['Comprobar', M(X.ecSis(s.a1, s.b1, s.c1).replace(/x/, '(' + t(r.x) + ')').replace(/y/, '(' + t(r.y) + ')')) + ' ✔ y ' + M(X.ecSis(s.a2, s.b2, s.c2).replace(/x/, '(' + t(r.x) + ')').replace(/y/, '(' + t(r.y) + ')')) + ' ✔']);
        } else P.push(['Leer la intersección', r.tipo === 'ninguna' ? 'Las rectas son <b>paralelas</b>: no hay punto común, el sistema no tiene solución.' : 'Las rectas <b>coinciden</b>: todos sus puntos son soluciones.']);
        return P;
      },
      dibujar: function (v, i, raiz) { X.grafSis($('svg.mx-fig', raiz), v.s, v.r, { l1: i < 0 || i >= 0, l2: i < 0 || i >= 1, pt: i < 0 || i >= 2, anim: i >= 0 && i <= 1 }); }
    });
  }

  var gens = [
    function () { var x = R.int(-3, 5), y = R.int(-3, 5), a1 = R.int(1, 3), b1 = R.pick([1, -1, 2]), a2 = R.pick([1, -1, 2]), b2 = R.int(1, 3); if (a1 * b2 === a2 * b1) b2++; return { enun: 'Observa las rectas ' + M(X.terms([[a1, 'x'], [b1, 'y']]) + ' = ' + (a1 * x + b1 * y)) + ' y ' + M(X.terms([[a2, 'x'], [b2, 'y']]) + ' = ' + (a2 * x + b2 * y)) + '. ¿En qué punto se cortan?', campos: [{ et: 'x', v: x }, { et: 'y', v: y }], resp: [['Gráfica', 'Traza cada recta con dos puntos (sus cortes con los ejes).'], ['Intersección', M(X.C('sol', '(' + x + ',\\ ' + y + ')')) + '; comprobación: ' + M(a1 + '(' + x + ') ' + X.term(b1, '') + '(' + y + ') = ' + (a1 * x + b1 * y))]] }; },
    function () { return X.opcion('En el método gráfico, la solución del sistema es…', 'El punto donde se cortan las rectas', ['El punto donde se cortan las rectas', 'El punto donde cada recta corta al eje y', 'La pendiente de cada recta', 'Cualquier punto de la primera recta'], [['Idea', 'El punto común cumple las dos ecuaciones a la vez.']]); },
    function () { var a = R.pick([10, 15, 20]), b = R.pick([100, 150]), c = R.pick([25, 30, 40]), x = b / (c - a); return { enun: 'Plan A: $' + b + ' de renta + $' + a + ' por hora. Plan B: $' + c + ' por hora sin renta. ¿A partir de cuántas horas cuestan lo mismo?', campos: [{ et: 'horas', v: x, tol: 0.01 }], resp: [['Sistema', M('y = ' + a + 'x + ' + b + ',\\quad y = ' + c + 'x')], ['Igualar', M(c + 'x = ' + a + 'x + ' + b + '\\Rightarrow x = ' + X.C('sol', X.vtex(x)))]] }; },
    function () { return X.opcion('¿Por qué el método gráfico puede dar una solución aproximada?', 'Porque si la intersección no es entera, se lee a simple vista en la cuadrícula', ['Porque si la intersección no es entera, se lee a simple vista en la cuadrícula', 'Porque las rectas nunca se cortan', 'Porque solo sirve para sistemas 3×3', 'Porque cambia las ecuaciones'], [['Limitación', 'Por eso se completan los métodos algebraicos (4.5).']]); },
    function () { var x = R.int(3, 12), y = R.int(1, x - 1); return { enun: 'Dos números suman ' + (x + y) + ' y su diferencia es ' + (x - y) + '. Plantea el sistema y encuentra los números (x el mayor).', campos: [{ et: 'x', v: x }, { et: 'y', v: y }], resp: [['Sistema', M('x + y = ' + (x + y) + ',\\quad x - y = ' + (x - y))], ['Intersección', M(X.C('sol', '(' + x + ',\\ ' + y + ')'))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labPlanes, ejGraf, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
    X.abcCtl('#ej-graf', { a1: 'a', b1: 'b', c1: 'c', a2: 'a', b2: 'b', c2: 'c' }); /* regla 9.1 */
  });
})();
