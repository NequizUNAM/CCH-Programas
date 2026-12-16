/* LABORATORIOS · MAT1-U3-T02 (3.2 La ecuación como estado específico de una función lineal) · Aprendizaje 2.
   Línea horizontal arrastrable que corta a la recta (SVG), plantear y resolver en contexto (EJ), banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, el = X.el, R = X.R;

  function labEstado() {
    var raiz = $('#lab-estado'); if (!raiz) return;
    var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), st = { a: 15, b: 200 }, y0 = 800;
    function dib() {
      var a = st.a, b = st.b, C = X.cart(svg, { W: 640, H: 320, x0: -5, x1: 65, y0: -100, y1: 1400, step: 5, ystep: 100, lstep: 10, lystep: 200, xn: 't (min)', yn: 'V (L)' });
      C.plot(function (x) { return a * x + b; }, { from: 0, to: 65, col: '#1565C0' }); C.pt(0, b, { col: '#EF6C00', label: 'b' });
      var capa = el('g', {}, C.g);
      function cortar() {
        while (capa.firstChild) capa.removeChild(capa.firstChild);
        var t = (y0 - b) / a;
        el('line', { x1: C.sx(-5), x2: C.sx(65), y1: C.sy(y0), y2: C.sy(y0), stroke: '#2E7D32', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, capa);
        if (t >= 0 && t <= 65) { el('line', { x1: C.sx(t), x2: C.sx(t), y1: C.sy(y0), y2: C.sy(0), stroke: '#880E4F', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, capa); el('circle', { cx: C.sx(t), cy: C.sy(y0), r: 7, fill: '#880E4F' }, capa); el('text', { x: C.sx(t), y: C.sy(0) + 30, 'text-anchor': 'middle', class: 'mx-lbl', fill: '#880E4F', text: 't = ' + X.fmt(t, 2) }, capa); }
        res.innerHTML = 'Estado buscado: ' + M('V = ' + X.C('y', String(y0))) + MD(a + 't + ' + b + ' = ' + y0 + '\\;\\Rightarrow\\; ' + a + 't = ' + (y0 - b) + '\\;\\Rightarrow\\; t = \\dfrac{' + (y0 - b) + '}{' + a + '} = ' + X.C('sol', X.fmt(t, 3))) + (t < 0 ? '<span class="c-res">t negativo: ese volumen ya se había rebasado antes de empezar a medir.</span>' : 'En la gráfica, la solución es la <b>abscisa</b> del punto de corte.');
        Util.tex(res);
      }
      C.drag(0, y0, function (x, y) { y0 = y; cortar(); return [0, y]; }, { only: 'y', snap: 50, col: '#2E7D32', label: 'y₀', aria: 'Valor buscado y cero; flechas arriba y abajo' });
      cortar();
    }
    X.sliders($('.ctl', raiz), [['a', 'Gasto a (L/min)', 5, 40, 5, 15], ['b', 'Agua inicial b (L)', 0, 500, 50, 200]], function (o) { st = o; dib(); });
  }

  var CTX = {
    tinaco: { x: ['t', 'min'], y: ['V', 'L'], q: function (v) { return '¿En qué minuto el tinaco tendrá ' + v + ' L?'; }, d: { a: '15', b: '200', y0: '1100' } },
    ahorro: { x: ['s', 'semanas'], y: ['A', '$'], q: function (v) { return '¿En cuántas semanas se juntan $' + v + '?'; }, d: { a: '150', b: '400', y0: '2500' } },
    vela: { x: ['t', 'h'], y: ['h', 'cm'], q: function (v) { return '¿Cuándo medirá la vela ' + v + ' cm?'; }, d: { a: '-2.5', b: '30', y0: '10' } },
    taxi: { x: ['d', 'km'], y: ['C', '$'], q: function (v) { return '¿Cuántos kilómetros se recorrieron si se pagaron $' + v + '?'; }, d: { a: '9', b: '15', y0: '96' } }
  };
  function ejEstado() {
    var raiz = $('#ej-estado'); if (!raiz) return; var sel = $('[name="tipo"]', raiz);
    sel.addEventListener('change', function () { var d = CTX[sel.value].d; ['a', 'b', 'y0'].forEach(function (k) { $('[name="' + k + '"]', raiz).value = d[k]; }); });
    X.ejemplo({
      raiz: raiz, id: 'MAT1-U3-T02-EJ01', propuesta: { tipo: 'tinaco', a: '15', b: '200', y0: '1100' },
      validar: function (v) { var a = Q.parse(v.a), b = Q.parse(v.b), y = Q.parse(v.y0); if (!a || !b || !y) return 'Escribe a, b y y₀ como números.'; if (a[0] === 0) return '<b>Restricción:</b> a ≠ 0; si no, la función es constante y no hay un único valor de x.'; return null; },
      preparar: function (v) { var c = CTX[v.tipo], a = Q.parse(v.a), b = Q.parse(v.b), y0 = Q.parse(v.y0); return { c: c, a: a, b: b, y0: y0, d: Q.sub(y0, b), x: Q.div(Q.sub(y0, b), a) }; },
      resumen: function (v) { return MD(v.c.x[0] + ' = ' + X.C('sol', Q.tex(v.x)) + '\\ \\text{' + v.c.x[1] + '}'); },
      pasos: function (v) {
        var c = v.c, xv = c.x[0], yv = c.y[0], fx = Q.tex(v.a) + xv + (v.b[0] < 0 ? ' - ' + Q.tex(Q.neg(v.b)) : ' + ' + Q.tex(v.b));
        return [
          ['Función', 'Modelo: ' + M(yv + ' = ' + fx) + ' (' + yv + ' en ' + c.y[1] + ', ' + xv + ' en ' + c.x[1] + ').'],
          ['Estado específico', c.q(Q.str(v.y0)) + ' Se pide el valor de ' + M(X.C('x', xv)) + ' para el cual ' + M(yv + ' = ' + X.C('y', Q.tex(v.y0))) + ':' + MD(fx + ' = ' + Q.tex(v.y0))],
          ['Propiedad aditiva', 'Restamos ' + M(Q.tex(v.b)) + ' en ambos miembros:' + MD(Q.tex(v.a) + xv + ' = ' + Q.tex(v.y0) + ' - ' + Q.texp(v.b) + ' = ' + Q.tex(v.d))],
          ['Propiedad multiplicativa', 'Dividimos ambos miembros entre ' + M(Q.tex(v.a)) + ' (≠ 0):' + MD(xv + ' = \\dfrac{' + Q.tex(v.d) + '}{' + Q.tex(v.a) + '} = ' + X.C('sol', Q.tex(v.x)))],
          ['Comprobación e interpretación', M(Q.tex(v.a) + '\\left(' + Q.tex(v.x) + '\\right) ' + (v.b[0] < 0 ? '- ' + Q.tex(Q.neg(v.b)) : '+ ' + Q.tex(v.b)) + ' = ' + Q.tex(v.y0)) + ' ✔ ' + (v.x[0] < 0 ? '<span class="c-res">El valor es negativo: en el contexto, ese estado no ocurre después del inicio.</span>' : 'Se alcanza cuando ' + xv + ' = ' + X.fmt(Q.val(v.x), 3) + ' ' + c.x[1] + '.')]
        ];
      },
      dibujar: function (v, i, raiz2) {
        var a = Q.val(v.a), b = Q.val(v.b), x0 = Q.val(v.x), y0 = Q.val(v.y0), C = X.cartAuto($('svg.mx-fig', raiz2), [[0, b], [x0, y0], [x0 * 1.15 + 1, a * (x0 * 1.15 + 1) + b]], { xn: v.c.x[0], yn: v.c.y[0] });
        C.plot(function (x) { return a * x + b; }, { col: '#1565C0' }); C.pt(0, b, { col: '#EF6C00', label: 'b' });
        if (i < 0 || i >= 1) C.hline(y0, { col: '#2E7D32' });
        if (i < 0 || i >= 3) { C.vline(x0, { col: '#880E4F' }); C.pt(x0, y0, { col: '#880E4F', label: '(' + X.fmt(x0, 2) + ', ' + X.fmt(y0, 2) + ')' }); }
      }
    });
  }

  var gens = [
    function () { var a = R.pick([12, 15, 18, 20, 25]), b = R.pick([200, 300, 450, 500]), Y = b + a * R.int(5, 40); return { enun: 'Un tanque tiene ' + b + ' L y se llena a ' + a + ' L/min: ' + M('V(t) = ' + a + 't + ' + b) + '. ¿En qué minuto tendrá ' + Y + ' L?', campos: [{ et: 'min', v: (Y - b) / a }], resp: [['Estado específico', M(a + 't + ' + b + ' = ' + Y)], ['Resolver', M(a + 't = ' + (Y - b) + '\\Rightarrow t = ' + X.C('sol', String((Y - b) / a)))]] }; },
    function () { var a = R.pick([2, 3, 4]), h = R.pick([24, 30, 36]), y = h - a * R.int(2, 5); return { enun: 'Una vela mide ' + h + ' cm y se consume ' + a + ' cm por hora: ' + M('h(t) = ' + h + ' - ' + a + 't') + '. ¿A las cuántas horas medirá ' + y + ' cm?', campos: [{ et: 'h', v: (h - y) / a }], resp: [['Ecuación', M(h + ' - ' + a + 't = ' + y)], ['Resolver', M('-' + a + 't = ' + (y - h) + '\\Rightarrow t = ' + X.C('sol', String((h - y) / a)))]] }; },
    function () { return X.opcion('En la gráfica de ' + M('y = ax + b') + ', la solución de ' + M('ax + b = 7') + ' es…', 'La abscisa del punto de la recta con ordenada 7', ['La abscisa del punto de la recta con ordenada 7', 'La ordenada del punto con abscisa 7', 'El punto donde la recta corta al eje y', 'La pendiente de la recta'], [['Interpretación', 'Se busca x tal que y = 7: se traza la horizontal y = 7 y se lee la x del corte.']]); },
    function () { var a = R.pick([8, 9, 10]), b = R.pick([12, 15, 20]), d = R.int(4, 15); return { enun: 'Un taxi cobra ' + M('C = ' + a + 'd + ' + b) + ' pesos por d km. Si se pagaron $' + (a * d + b) + ', ¿cuántos kilómetros se recorrieron?', campos: [{ et: 'km', v: d }], resp: [['Ecuación', M(a + 'd + ' + b + ' = ' + (a * d + b))], ['Resolver', M('d = \\dfrac{' + (a * d) + '}{' + a + '} = ' + X.C('sol', String(d)))]] }; },
    function () { var a = R.pick([100, 150, 200]), b = R.pick([300, 500]), s = R.int(6, 15); return { enun: 'Tienes $' + b + ' y ahorras $' + a + ' cada semana. ¿En cuántas semanas tendrás $' + (b + a * s) + '?', campos: [{ et: 'semanas', v: s }], resp: [['Modelo', M('A = ' + a + 's + ' + b)], ['Estado', M(a + 's + ' + b + ' = ' + (b + a * s) + '\\Rightarrow s = ' + X.C('sol', String(s)))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labEstado, ejEstado, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  });
})();
