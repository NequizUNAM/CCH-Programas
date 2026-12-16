/* LABORATORIOS · MAT1-U2-T03 (2.3 Razón de cambio) · Aprendizaje 2.
   Viaje con puntos arrastrables y secante (SVG), cálculo e interpretación con triángulo de cambio (EJ), banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, el = X.el, R = X.R;

  /* distancia del autobús a la terminal (km) en función del tiempo (h) */
  var TR = [[0, 0], [2, 160], [3, 160], [5, 300], [6, 240]];
  function d(t) { for (var k = 1; k < TR.length; k++) if (t <= TR[k][0] + 1e-9) { var a = TR[k - 1], b = TR[k]; return a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]); } return TR[TR.length - 1][1]; }
  function labViaje() {
    var raiz = $('#lab-viaje'); if (!raiz) return;
    var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), P = 1, Qx = 4, C, capa;
    function marco() {
      C = X.cart(svg, { W: 640, H: 340, x0: -0.3, x1: 6.5, y0: -20, y1: 340, step: 0.5, ystep: 20, lstep: 1, lystep: 40, xn: 't (h)', yn: 'd (km)' });
      C.plot(d, { from: 0, to: 6, col: '#1565C0', w: 3 }); capa = el('g', {}, C.g);
      C.drag(P, d(P), function (x) { P = x; actual(); return [x, d(x)]; }, { only: 'x', snap: 0.5, label: 'P', col: '#EF6C00', aria: 'Punto P sobre la gráfica; flechas izquierda y derecha' });
      C.drag(Qx, d(Qx), function (x) { Qx = x; actual(); return [x, d(x)]; }, { only: 'x', snap: 0.5, label: 'Q', col: '#880E4F', aria: 'Punto Q sobre la gráfica; flechas izquierda y derecha' });
      actual();
    }
    function actual() {
      while (capa.firstChild) capa.removeChild(capa.firstChild);
      var a = Math.min(P, Qx), b = Math.max(P, Qx), da = d(a), db = d(b);
      if (b - a < 1e-9) { res.innerHTML = 'Separa los puntos: con ' + M('\\Delta t = 0') + ' la razón de cambio no está definida (' + M(X.C('res', 't_1\\neq t_2')) + ').'; Util.tex(res); return; }
      var m = (db - da) / (b - a);
      [[C.o.x0, da + m * (C.o.x0 - a)], [C.o.x1, da + m * (C.o.x1 - a)]].reduce(function (p, q) { el('line', { x1: C.sx(p[0]), y1: C.sy(p[1]), x2: C.sx(q[0]), y2: C.sy(q[1]), stroke: '#880E4F', 'stroke-width': 1.6, 'stroke-dasharray': '6 5' }, capa); return q; });
      el('line', { x1: C.sx(a), y1: C.sy(da), x2: C.sx(b), y2: C.sy(da), stroke: '#1565C0', 'stroke-width': 2.5 }, capa);
      el('line', { x1: C.sx(b), y1: C.sy(da), x2: C.sx(b), y2: C.sy(db), stroke: '#2E7D32', 'stroke-width': 2.5 }, capa);
      el('text', { x: C.sx((a + b) / 2), y: C.sy(da) + 16, 'text-anchor': 'middle', class: 'mx-lbl', fill: '#1565C0', text: 'Δt = ' + X.fmt(b - a) + ' h' }, capa);
      el('text', { x: C.sx(b) + 6, y: C.sy((da + db) / 2), class: 'mx-lbl', fill: '#2E7D32', text: 'Δd = ' + X.fmt(db - da) + ' km' }, capa);
      var txt = m > 0 ? 'se aleja de la terminal a una rapidez media de <b>' + X.fmt(m, 2) + ' km/h</b>' : m < 0 ? 'se <b>acerca</b> a la terminal: la distancia disminuye ' + X.fmt(-m, 2) + ' km por hora' : 'está <b>detenido</b>: la distancia no cambia';
      res.innerHTML = MD('\\dfrac{\\Delta d}{\\Delta t} = \\dfrac{' + X.C('y', X.fmt(db) + ' - ' + X.fmt(da)) + '}{' + X.C('x', X.fmt(b) + ' - ' + X.fmt(a)) + '} = \\dfrac{' + X.fmt(db - da) + '}{' + X.fmt(b - a) + '} = ' + X.C('sol', X.fmt(m, 2) + '\\ \\tfrac{\\text{km}}{\\text{h}}')) + 'Entre las ' + X.fmt(a) + ' h y las ' + X.fmt(b) + ' h el autobús ' + txt + '. La razón de cambio es la inclinación de la recta punteada (secante).';
      Util.tex(res);
    }
    marco();
  }

  function ejRazon() {
    X.ejemplo({
      raiz: '#ej-razon', id: 'MAT1-U2-T03-EJ01', propuesta: { x1: '2', y1: '160', x2: '5', y2: '400', ux: 'h', uy: 'km' },
      validar: function (v) { var n = ['x1', 'y1', 'x2', 'y2'].map(function (k) { return Q.parse(v[k]); }); if (n.some(function (q) { return !q; })) return 'Escribe los cuatro valores como números (enteros, decimales o fracciones).'; if (Q.eq(n[0], n[2])) return '<b>Restricción:</b> ' + 'x₁ y x₂ deben ser distintos; si Δx = 0 la razón de cambio no está definida.'; return null; },
      preparar: function (v) { var q = {}; ['x1', 'y1', 'x2', 'y2'].forEach(function (k) { q[k] = Q.parse(v[k]); }); q.dx = Q.sub(q.x2, q.x1); q.dy = Q.sub(q.y2, q.y1); q.m = Q.div(q.dy, q.dx); q.ux = v.ux.trim() || 'u'; q.uy = v.uy.trim() || 'u'; return q; },
      resumen: function (v) { return MD('\\dfrac{\\Delta y}{\\Delta x} = ' + X.C('sol', Q.tex(v.m) + '\\ \\dfrac{\\text{' + X.esc(v.uy) + '}}{\\text{' + X.esc(v.ux) + '}}')); },
      pasos: function (v) {
        var s = Q.val(v.m) > 0 ? 'aumenta' : Q.val(v.m) < 0 ? 'disminuye' : 'no cambia';
        return [
          ['Estados', 'Estado 1: ' + M('(' + X.C('x', Q.tex(v.x1)) + ',\\ ' + X.C('y', Q.tex(v.y1)) + ')') + '; estado 2: ' + M('(' + X.C('x', Q.tex(v.x2)) + ',\\ ' + X.C('y', Q.tex(v.y2)) + ')') + '.'],
          ['Cambio en y', M('\\Delta y = y_2 - y_1 = ' + Q.tex(v.y2) + ' - ' + Q.texp(v.y1) + ' = ' + X.C('y', Q.tex(v.dy))) + ' ' + X.esc(v.uy)],
          ['Cambio en x', M('\\Delta x = x_2 - x_1 = ' + Q.tex(v.x2) + ' - ' + Q.texp(v.x1) + ' = ' + X.C('x', Q.tex(v.dx))) + ' ' + X.esc(v.ux)],
          ['Cociente', MD('\\dfrac{\\Delta y}{\\Delta x} = \\dfrac{' + Q.tex(v.dy) + '}{' + Q.tex(v.dx) + '} = ' + X.C('sol', Q.tex(v.m)))],
          ['Unidades e interpretación', '<div class="tarjeta tarjeta--ej">Por cada <b>1 ' + X.esc(v.ux) + '</b> que aumenta x, y ' + s + (Q.val(v.m) !== 0 ? ' <b>' + X.fmt(Math.abs(Q.val(v.m)), 4) + ' ' + X.esc(v.uy) + '</b>' : '') + ' (en promedio, en ese intervalo).</div>']
        ];
      },
      dibujar: function (v, i, raiz) {
        var a = [Q.val(v.x1), Q.val(v.y1)], b = [Q.val(v.x2), Q.val(v.y2)], C = X.cartAuto($('svg.mx-fig', raiz), [a, b], { xn: 'x (' + v.ux + ')', yn: 'y (' + v.uy + ')' });
        C.line(a[0], a[1], b[0], b[1], { col: '#880E4F', w: 1.6, dash: '6 5' });
        if (i < 0 || i >= 1) { C.seg(a[0], a[1], a[0], b[1], { col: '#2E7D32', w: 3 }); C.txt(a[0], (a[1] + b[1]) / 2, 'Δy = ' + X.fmt(b[1] - a[1], 3), { anchor: 'end', dx: -8, col: '#2E7D32' }); }
        if (i < 0 || i >= 2) { C.seg(a[0], b[1], b[0], b[1], { col: '#1565C0', w: 3 }); C.txt((a[0] + b[0]) / 2, b[1], 'Δx = ' + X.fmt(b[0] - a[0], 3), { dy: -10, col: '#1565C0' }); }
        C.pt(a[0], a[1], { col: '#EF6C00', label: '(x₁, y₁)' }); C.pt(b[0], b[1], { col: '#880E4F', label: '(x₂, y₂)' });
      }
    });
  }

  var gens = [
    function () { var v = R.pick([40, 50, 60, 75, 80, 90]), h1 = R.int(1, 3), h2 = h1 + R.int(1, 3), d0 = R.pick([0, 10, 20, 35]), d1 = d0 + v * h1, d2 = d0 + v * h2;
      return { enun: 'A las ' + h1 + ' h de viaje un autobús lleva ' + d1 + ' km recorridos y a las ' + h2 + ' h lleva ' + d2 + ' km. Calcula la razón de cambio de la distancia respecto al tiempo.', campos: [{ et: 'km/h', v: v }],
        resp: [['Variables', 'Independiente: tiempo (h); dependiente: distancia (km).'], ['Razón de cambio', MD('\\dfrac{\\Delta d}{\\Delta t} = \\dfrac{' + d2 + ' - ' + d1 + '}{' + h2 + ' - ' + h1 + '} = \\dfrac{' + (d2 - d1) + '}{' + (h2 - h1) + '} = ' + X.C('sol', v + '\\ \\tfrac{\\text{km}}{\\text{h}}'))], ['Interpretación', 'Por cada hora avanza ' + v + ' km: es su rapidez media.']] }; },
    function () { var b = R.int(80, 100), k = R.int(2, 6), t1 = R.int(1, 4), t2 = t1 + R.int(2, 5);
      return { enun: 'La batería de un celular marca ' + (b - k * t1) + ' % a los ' + t1 + ' min de un video y ' + (b - k * t2) + ' % a los ' + t2 + ' min. ¿Cuál es la razón de cambio (en % por minuto)?', campos: [{ et: '% / min', v: -k }],
        resp: [['Cociente', MD('\\dfrac{' + (b - k * t2) + ' - ' + (b - k * t1) + '}{' + t2 + ' - ' + t1 + '} = \\dfrac{' + (-k * (t2 - t1)) + '}{' + (t2 - t1) + '} = ' + X.C('sol', String(-k)))], ['Signo negativo', 'La carga <b>disminuye</b> ' + k + ' % por minuto.']] }; },
    function () { return X.opcion('Si la razón de cambio del agua de un tinaco respecto al tiempo es ' + M('-15\\ \\tfrac{\\text{L}}{\\text{min}}') + ', ¿qué significa?', 'El tinaco pierde 15 L cada minuto', ['El tinaco pierde 15 L cada minuto', 'El tinaco gana 15 L cada minuto', 'El tinaco tiene 15 L', 'Tarda 15 min en vaciarse'], [['Signo', 'Negativo: la variable dependiente (litros) disminuye.'], ['Unidades', 'L/min: litros por cada minuto.']]); },
    function () { var x = [0, 2, 4, 6], m = R.pick([3, -2, 5, 1.5]), b = R.int(1, 20), y = x.map(function (t) { return m * t + b; }), i = R.int(0, 2), j = i + 1;
      return { enun: 'Calcula la razón de cambio entre ' + M('x = ' + x[i]) + ' y ' + M('x = ' + x[j]) + ' con la tabla:' + X.htable(['x'].concat(x), [['y'].concat(y.map(function (z) { return X.fmt(z); }))]), campos: [{ et: 'Δy / Δx', v: m }],
        resp: [['Cociente', MD('\\dfrac{' + X.fmt(y[j]) + ' - ' + X.fmt(y[i]) + '}{' + x[j] + ' - ' + x[i] + '} = ' + X.C('sol', X.fmt(m)))]] }; },
    function () { var p = R.int(18, 30), q = R.int(2, 5), k1 = R.int(1, 3), k2 = k1 + R.int(1, 4);
      return { enun: k1 + ' kg de jitomate cuestan $' + p * k1 + ' y ' + k2 + ' kg cuestan $' + p * k2 + '. ¿Cuál es la razón de cambio del costo respecto al peso y qué representa?', campos: [{ et: '$ / kg', v: p }],
        resp: [['Cociente', MD('\\dfrac{' + p * k2 + ' - ' + p * k1 + '}{' + k2 + ' - ' + k1 + '} = ' + X.C('sol', String(p)))], ['Interpretación', 'Es el <b>precio unitario</b>: $' + p + ' por cada kilogramo.']] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labViaje, ejRazon, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  });
})();
