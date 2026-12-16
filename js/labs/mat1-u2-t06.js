/* LABORATORIOS · MAT1-U2-T06 (2.6 Función lineal) · Aprendizajes 5, 6 y 7.
   Modelar, evaluar y responder (EJ), pendiente constante con puntos arrastrables (SVG), condición inicial (SVG), a y b desde dos puntos (EJ), banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, el = X.el, R = X.R;
  var eqQ = function (a, b) { return 'f(x) = ' + X.linTex({ a: a, b: b }); };

  var CTX = {
    plan: { x: ['GB adicionales', 'GB'], y: ['pago mensual', '$'], a: 'costo por GB', b: 'renta fija', d: { a: '25', b: '199', x: '6', y: '374' } },
    tinaco: { x: ['tiempo', 'min'], y: ['agua en el tinaco', 'L'], a: 'litros que entran por minuto', b: 'agua que ya había', d: { a: '15', b: '200', x: '30', y: '1100' } },
    vela: { x: ['tiempo encendida', 'h'], y: ['altura de la vela', 'cm'], a: 'centímetros que se consumen por hora (negativo)', b: 'altura inicial', d: { a: '-3', b: '30', x: '4', y: '12' } },
    gym: { x: ['meses', 'meses'], y: ['pago total', '$'], a: 'mensualidad', b: 'inscripción', d: { a: '350', b: '500', x: '5', y: '4000' } }
  };
  function ejModelo() {
    var raiz = $('#ej-modelo'); if (!raiz) return; var sel = $('[name="tipo"]', raiz);
    sel.addEventListener('change', function () { var d = CTX[sel.value].d; ['a', 'b', 'x', 'y'].forEach(function (k) { $('[name="' + k + '"]', raiz).value = d[k]; }); });
    X.ejemplo({
      raiz: raiz, id: 'MAT1-U2-T06-EJ01', propuesta: { tipo: 'plan', a: '25', b: '199', x: '6', y: '374' },
      validar: function (v) { var n = ['a', 'b', 'x', 'y'].map(function (k) { return Q.parse(v[k]); }); if (n.some(function (q) { return !q; })) return 'Escribe a, b, x e y como números.'; if (n[0][0] === 0) return '<b>Restricción:</b> con a = 0 la función es constante y la pregunta 2 no tiene una única respuesta.'; return null; },
      preparar: function (v) { var c = CTX[v.tipo], a = Q.parse(v.a), b = Q.parse(v.b), x = Q.parse(v.x), y = Q.parse(v.y); return { c: c, a: a, b: b, x: x, y: y, fx: Q.add(Q.mul(a, x), b), xy: Q.div(Q.sub(y, b), a) }; },
      resumen: function (v) { return MD(X.C('sol', eqQ(v.a, v.b))); },
      pasos: function (v) {
        var c = v.c, neg = v.xy[0] < 0;
        return [
          ['Variables', 'Independiente ' + M(X.C('x', 'x')) + ' = ' + c.x[0] + ' (' + c.x[1] + '); dependiente ' + M(X.C('y', 'y')) + ' = ' + c.y[0] + ' (' + c.y[1] + ').'],
          ['Parámetros', 'Razón de cambio ' + M('a = ' + X.cabc('a', v.a)) + ' (' + c.a + '); condición inicial ' + M('b = ' + X.cabc('b', v.b)) + ' (' + c.b + ').'],
          ['Modelo', MD(eqQ(v.a, v.b)) + X.linABC(v.a, v.b)],
          ['Pregunta 1: evaluar', MD('f\\left(' + X.C('x', Q.tex(v.x)) + '\\right) = ' + X.cabc('a', v.a) + '\\left(' + Q.tex(v.x) + '\\right) + ' + X.cabc('b', v.b) + ' = ' + X.C('sol', Q.tex(v.fx))) + 'Con ' + Q.str(v.x) + ' ' + c.x[1] + ', ' + c.y[0] + ' = ' + X.fmt(Q.val(v.fx), 3) + ' ' + c.y[1] + '.'],
          ['Pregunta 2: estado específico', 'Se busca x con ' + M('f(x) = ' + Q.tex(v.y)) + ':' + MD(Q.tex(v.a) + 'x ' + (v.b[0] < 0 ? '- ' + Q.tex(Q.neg(v.b)) : '+ ' + Q.tex(v.b)) + ' = ' + Q.tex(v.y) + '\\;\\Rightarrow\\; x = \\dfrac{' + Q.tex(v.y) + ' - ' + Q.texp(v.b) + '}{' + Q.tex(v.a) + '} = ' + X.C('sol', Q.tex(v.xy)))],
          ['Interpretar', '<div class="tarjeta tarjeta--' + (neg ? 'alerta' : 'ej') + '">' + (neg ? 'x resulta negativa: en este contexto el valor de y pedido no se alcanza (antes del inicio).' : 'Se alcanza ' + c.y[0] + ' = ' + Q.str(v.y) + ' ' + c.y[1] + ' cuando ' + c.x[0] + ' = ' + X.fmt(Q.val(v.xy), 3) + ' ' + c.x[1] + '.') + '</div>']
        ];
      },
      dibujar: function (v, i, raiz2) {
        var a = Q.val(v.a), b = Q.val(v.b), x1 = Q.val(v.x), x2 = Q.val(v.xy), pts = [[0, b], [x1, Q.val(v.fx)], [x2, Q.val(v.y)]], C = X.cartAuto($('svg.mx-fig', raiz2), pts, { xn: v.c.x[1], yn: v.c.y[1] });
        C.plot(function (x) { return a * x + b; }, { col: '#1565C0', anim: i < 0 });
        C.pt(0, b, { col: X.ABC.b, label: 'b' });
        if (i < 0 || i >= 3) { C.vline(x1, { col: '#880E4F' }); C.pt(x1, Q.val(v.fx), { col: '#880E4F', label: 'P1' }); }
        if (i < 0 || i >= 4) { C.hline(Q.val(v.y), { col: '#2E7D32' }); C.pt(x2, Q.val(v.y), { col: '#2E7D32', label: 'P2' }); }
      }
    });
  }

  function labPend() {
    var raiz = $('#lab-pend'); if (!raiz) return;
    var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), st = { a: 1.5, b: -1 }, p1 = -2, p2 = 3;
    function dib() {
      var a = st.a, b = st.b, C = X.cart(svg, { W: 640, H: 320, x0: -6, x1: 6, y0: -8, y1: 8, step: 1, lstep: 2, lystep: 2 }), f = function (x) { return a * x + b; }, capa = el('g', {}, C.g);
      C.plot(f, { col: '#1565C0' });
      function tri() { while (capa.firstChild) capa.removeChild(capa.firstChild); var x1 = Math.min(p1, p2), x2 = Math.max(p1, p2); if (x2 - x1 < 1e-9) { res.innerHTML = 'Separa los puntos.'; return; }
        el('line', { x1: C.sx(x1), y1: C.sy(f(x1)), x2: C.sx(x2), y2: C.sy(f(x1)), stroke: '#1565C0', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, capa);
        el('line', { x1: C.sx(x2), y1: C.sy(f(x1)), x2: C.sx(x2), y2: C.sy(f(x2)), stroke: '#2E7D32', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, capa);
        res.innerHTML = MD('\\dfrac{\\Delta y}{\\Delta x} = \\dfrac{' + X.C('y', X.fmt(f(x2)) + ' - ' + X.par(X.fmt(f(x1)))) + '}{' + X.C('x', X.fmt(x2) + ' - ' + X.par(X.fmt(x1))) + '} = \\dfrac{' + X.fmt(f(x2) - f(x1)) + '}{' + X.fmt(x2 - x1) + '} = ' + X.C('sol', X.fmt(a))) + X.linABC(a, b, 'f(x) =') + '<br>Mueve los puntos: el triángulo cambia de tamaño, pero el cociente siempre es ' + M('a = ' + X.cabc('a', a)) + '.'; Util.tex(res); }
      C.drag(p1, f(p1), function (x) { p1 = x; tri(); return [x, f(x)]; }, { only: 'x', snap: 0.5, label: 'A', col: '#EF6C00' });
      C.drag(p2, f(p2), function (x) { p2 = x; tri(); return [x, f(x)]; }, { only: 'x', snap: 0.5, label: 'B', col: '#880E4F' });
      tri();
    }
    X.sliders($('.ctl', raiz), [['a', 'Razón de cambio a', -3, 3, 0.5, 1.5], ['b', 'Condición inicial b', -5, 5, 0.5, -1]], function (o) { st = o; dib(); });
  }

  function labB() {
    var raiz = $('#lab-b'); if (!raiz) return;
    var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['b', 'Renta fija b ($)', 0, 300, 25, 150], ['a', 'Costo por GB a ($)', 5, 60, 5, 25]], function (o) {
      var C = X.cart(svg, { W: 640, H: 300, x0: -0.5, x1: 10.5, y0: -40, y1: 1000, step: 1, ystep: 100, lstep: 2, lystep: 200, xn: 'GB', yn: '$' });
      [0, 100, 200, 300].forEach(function (bb) { C.plot(function (x) { return o.a * x + bb; }, { from: 0, to: 10, col: '#94a3b8', w: 1.2, dash: '4 4' }); });
      C.plot(function (x) { return o.a * x + o.b; }, { from: 0, to: 10, col: '#2E7D32' });
      C.pt(0, o.b, { col: X.ABC.b, label: '(0, ' + o.b + ')' });
      res.innerHTML = '<p class="mb-1">' + X.linABC(o.a, o.b, 'f(x) =') + ' ' + M('\\qquad f(0) = ' + X.cabc('b', o.b)) + '</p>La condición inicial es lo que se paga con <b>0 GB</b>: la renta fija. Cambiar <i>b</i> desplaza la recta hacia arriba o abajo <b>sin cambiar su inclinación</b> (las punteadas grises tienen la misma <i>a</i>).';
      Util.tex(res);
    });
  }

  function ejDos() {
    X.ejemplo({
      raiz: '#ej-dos', id: 'MAT1-U2-T06-EJ02', propuesta: { x1: '2', y1: '24', x2: '5', y2: '15' },
      validar: function (v) { var n = ['x1', 'y1', 'x2', 'y2'].map(function (k) { return Q.parse(v[k]); }); if (n.some(function (q) { return !q; })) return 'Escribe los cuatro valores como números.'; if (Q.eq(n[0], n[2])) return '<b>Restricción:</b> x₁ ≠ x₂; si no, la recta sería vertical y no es una función.'; return null; },
      preparar: function (v) { var x1 = Q.parse(v.x1), y1 = Q.parse(v.y1), x2 = Q.parse(v.x2), y2 = Q.parse(v.y2), a = Q.div(Q.sub(y2, y1), Q.sub(x2, x1)); return { x1: x1, y1: y1, x2: x2, y2: y2, a: a, b: Q.sub(y1, Q.mul(a, x1)) }; },
      resumen: function (v) { return MD(X.C('sol', eqQ(v.a, v.b))); },
      pasos: function (v) {
        return [
          ['Razón de cambio', MD('a = \\dfrac{y_2 - y_1}{x_2 - x_1} = \\dfrac{' + Q.tex(v.y2) + ' - ' + Q.texp(v.y1) + '}{' + Q.tex(v.x2) + ' - ' + Q.texp(v.x1) + '} = ' + X.cabc('a', v.a))],
          ['Sustituir un punto', 'En ' + M('y = ax + b') + ' con ' + M('(x_1, y_1)') + ':' + MD(Q.tex(v.y1) + ' = ' + Q.tex(v.a) + '\\left(' + Q.tex(v.x1) + '\\right) + b')],
          ['Despejar b (propiedad aditiva)', MD('b = ' + Q.tex(v.y1) + ' - ' + Q.texp(Q.mul(v.a, v.x1)) + ' = ' + X.cabc('b', v.b))],
          ['Modelo', MD(X.C('sol', eqQ(v.a, v.b))) + X.linABC(v.a, v.b)],
          ['Comprobación', M('f\\left(' + Q.tex(v.x2) + '\\right) = ' + Q.tex(v.a) + '\\left(' + Q.tex(v.x2) + '\\right) ' + (v.b[0] < 0 ? '- ' + Q.tex(Q.neg(v.b)) : '+ ' + Q.tex(v.b)) + ' = ' + Q.tex(v.y2)) + ' ✔'],
          ['Interpretar b', '<div class="tarjeta tarjeta--ej">' + M('f(0) = ' + Q.tex(v.b)) + ': es el valor <b>al inicio</b> (x = 0). En la vela de la propuesta: medía ' + X.fmt(Q.val(v.b), 3) + ' cm al encenderla y cambia ' + X.fmt(Q.val(v.a), 3) + ' cm por hora.</div>']
        ];
      },
      dibujar: function (v, i, raiz) {
        var a = Q.val(v.a), b = Q.val(v.b), P = [[Q.val(v.x1), Q.val(v.y1)], [Q.val(v.x2), Q.val(v.y2)], [0, b]], C = X.cartAuto($('svg.mx-fig', raiz), P);
        C.plot(function (x) { return a * x + b; }, { col: '#1565C0', anim: i < 0 });
        C.pt(P[0][0], P[0][1], { col: '#880E4F', label: '(x₁, y₁)' }); C.pt(P[1][0], P[1][1], { col: '#880E4F', label: '(x₂, y₂)' });
        if (i < 0 || i >= 2) C.pt(0, b, { col: X.ABC.b, label: 'b = ' + X.fmt(b, 3) });
      }
    });
  }

  var gens = [
    function () { var a = R.pick([3, 4, 5, 6, 8, 12]), b = R.pick([40, 50, 60, 80, 100, 150]), x = R.int(3, 15), Y = b + a * R.int(16, 30);
      return { enun: 'Un plan de telefonía cobra $' + b + ' al mes más $' + a + ' por cada GB adicional. a) ¿Cuánto se paga con ' + x + ' GB adicionales? b) Si un mes se pagaron $' + Y + ', ¿cuántos GB adicionales se usaron?', campos: [{ et: 'a) $', v: a * x + b }, { et: 'b) GB', v: (Y - b) / a }],
        resp: [['Modelo', M('y = ' + a + 'x + ' + b)], ['a) Evaluar', M('y = ' + a + '(' + x + ') + ' + b + ' = ' + (a * x + b))], ['b) Resolver', M(Y + ' = ' + a + 'x + ' + b + '\\Rightarrow x = \\dfrac{' + (Y - b) + '}{' + a + '} = ' + (Y - b) / a)]] }; },
    function () { var x1 = R.int(0, 4), x2 = x1 + R.int(2, 5), a = R.pick([-3, -2, 0.5, 1.5, 2, 3, 4]), b = R.int(-6, 10), y1 = a * x1 + b, y2 = a * x2 + b;
      return { enun: 'Una función lineal pasa por ' + M('(' + x1 + ',\\ ' + X.fmt(y1) + ')') + ' y ' + M('(' + x2 + ',\\ ' + X.fmt(y2) + ')') + '. Encuentra ' + M('a') + ' y ' + M('b') + '.', campos: [{ et: 'a', v: a }, { et: 'b', v: b }],
        resp: [['Razón de cambio', M('a = \\dfrac{' + X.fmt(y2) + ' - ' + X.par(X.fmt(y1)) + '}{' + x2 + ' - ' + x1 + '} = ' + X.fmt(a))], ['Condición inicial', M('b = ' + X.fmt(y1) + ' - ' + X.fmt(a) + '(' + x1 + ') = ' + X.fmt(b))]] }; },
    function () { var b = R.pick([120, 200, 350]); return X.opcion('En el modelo ' + M('C(t) = 15t + ' + b) + ' del costo de un servicio de streaming con t meses, ¿qué representa ' + b + '?', 'Un pago inicial que se hace aunque t = 0', ['Un pago inicial que se hace aunque t = 0', 'El costo de cada mes', 'El número de meses', 'El costo total después de un año'], [['Condición inicial', M('C(0) = ' + b) + ': es lo que se paga al inicio.']]); },
    function () { var a = R.pick([-4, -2.5, 3, 7]); return X.opcion('En ' + M('f(x) = ' + a + 'x + 10') + ', si x aumenta en 2, ¿cuánto cambia f(x)?', M(String(2 * a)), [M(String(2 * a)), M(String(a)), M(String(a + 2)), M('10')], [['Razón constante', M('\\Delta y = a\\,\\Delta x = ' + a + '\\cdot 2 = ' + 2 * a)]]); },
    function () { var a = R.int(2, 6), b = R.int(10, 40), y = b + a * R.int(5, 12); return { enun: 'Un tinaco tiene ' + b + ' L y recibe ' + a + ' L/min: ' + M('V(t) = ' + a + 't + ' + b) + '. ¿En qué minuto tendrá ' + y + ' L?', campos: [{ et: 'min', v: (y - b) / a }], resp: [['Estado específico', M(a + 't + ' + b + ' = ' + y)], ['Despejar', M('t = \\dfrac{' + y + ' - ' + b + '}{' + a + '} = ' + (y - b) / a)]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [ejModelo, labPend, labB, ejDos, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
    /* regla 9.1: a y b con el mismo color en deslizadores y campos */
    ['#ej-modelo', '#lab-pend', '#lab-b'].forEach(function (s) { X.abcCtl(s, { a: 'a', b: 'b' }); });
  });
})();
