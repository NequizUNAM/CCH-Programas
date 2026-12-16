/* LABORATORIOS · MAT4-U2-T05 (2.5 Funciones con radicales: forma general) · Aprendizaje 7.
   El gato en la escalera (lab animado), hipotenusa con un cateto fijo (lab), tiempo de caída (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, $$ = X.$$, R = X.R, C = X.C, f = X.fmt, vt = X.vtex, el = X.el, COL = X.COL, G = 9.80665;

  /* ---------- Lab: el gato en la escalera ---------- */
  function gato(Cc, x, y) {
    var X0 = Cc.sx(x), Y0 = Cc.sy(y), g = el('g', { transform: 'translate(' + X0 + ',' + Y0 + ')' }, Cc.gTop);
    el('path', { d: 'M-9,-8l3,-9l5,6zM9,-8l-3,-9l-5,6z', fill: COL.par }, g);
    el('circle', { cx: 0, cy: -4, r: 10, fill: COL.par, stroke: '#fff', 'stroke-width': 2 }, g);
    el('circle', { cx: -3.5, cy: -6, r: 1.6, fill: '#1f2937' }, g); el('circle', { cx: 3.5, cy: -6, r: 1.6, fill: '#1f2937' }, g);
  }
  function labGato() {
    var raiz = $('#lab-gato'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), box = $('.ctl', raiz), an = null, ctl;
    function dibuja(L, k, x, rastro) {
      var y = Math.sqrt(Math.max(0, L * L - x * x));
      var Cc = X.cart(svg, { eq: true, W: 640, H: 340, x0: -0.8, x1: 6.8, y0: -0.5, y1: 6.5, step: 0.5, lstep: 1, ystep: 0.5, lystep: 1, xn: 'x (m)', yn: 'y (m)' });
      el('rect', { x: Cc.sx(-0.35), y: Cc.sy(6.5), width: Cc.sx(0) - Cc.sx(-0.35), height: Cc.sy(0) - Cc.sy(6.5), fill: '#cbd5e1' }, Cc.g);
      el('rect', { x: Cc.sx(-0.35), y: Cc.sy(0), width: Cc.sx(6.8) - Cc.sx(-0.35), height: 8, fill: '#cbd5e1' }, Cc.g);
      Cc.plot(function (t) { return Math.sqrt(L * L - t * t); }, { from: 0, to: L, col: '#94a3b8', w: 2, dash: '5 5', n: 200 });
      var a = (1 - k) * L, b = k * L, d = '', d2 = '', n = 120, i, t, px, py;
      for (i = 0; i <= n; i++) { t = i / n * Math.PI / 2; px = a * Math.sin(t); py = b * Math.cos(t); d += (i ? 'L' : 'M') + Cc.sx(px).toFixed(1) + ',' + Cc.sy(py).toFixed(1); }
      el('path', { d: d, fill: 'none', stroke: COL.sol, 'stroke-width': 1.6, 'stroke-dasharray': '3 4' }, Cc.g);
      if (rastro) { for (i = 0; i <= n; i++) { var xx = x * i / n, yy = Math.sqrt(L * L - xx * xx); d2 += (i ? 'L' : 'M') + Cc.sx((1 - k) * xx).toFixed(1) + ',' + Cc.sy(k * yy).toFixed(1); } el('path', { d: d2, fill: 'none', stroke: COL.sol, 'stroke-width': 3.5, 'stroke-linecap': 'round' }, Cc.g); }
      Cc.seg(x, 0, 0, y, { col: '#7c4a03', w: 7 });
      for (i = 1; i < 8; i++) { var s = i / 8; Cc.seg(x * (1 - s) - 0.06, y * s - 0.06, x * (1 - s) + 0.06, y * s + 0.06, { col: '#b45309', w: 2 }); }
      Cc.pt(x, 0, { col: COL.x, r: 6, label: 'x = ' + f(x, 2), dy: 22, anchor: 'middle', dx: 0 });
      Cc.pt(0, y, { col: COL.y, r: 6, label: 'y = ' + f(y, 2), dx: 10, dy: -4 });
      Cc.pt(x, y, { col: '#94a3b8', r: 4.5, under: true });
      gato(Cc, (1 - k) * x, k * y);
      return y;
    }
    function resumen(v, y) {
      var L = v.L, k = v.k, x = Math.min(v.x, L), a = (1 - k) * L, b = k * L, circ = Math.abs(k - 0.5) < 1e-9;
      res.innerHTML = '<p class="mb-1">Altura del extremo: ' + M('y = \\sqrt{L^2 - x^2} = \\sqrt{' + C('par', vt(L)) + '^2 - ' + C('x', vt(+x.toFixed(2))) + '^2} = ' + C('y', f(y, 3))) + ' m. En gris punteado, la gráfica de esa función: ' + M('\\text{Dom} = [0,\\ ' + vt(L) + ']') + ', ' + M('\\text{Rango} = [0,\\ ' + vt(L) + ']') + '.</p>' +
        '<p class="mb-1">El gato está a la fracción ' + M('k = ' + vt(k)) + ' de la escalera, contando desde el pie: en ' + M('\\big((1-k)x,\\ k\\sqrt{L^2-x^2}\\big) = (' + f((1 - k) * x, 2) + ',\\ ' + f(k * y, 2) + ')') + '.</p>' +
        '<p class="mb-0">Su trayectoria (morada) cumple ' + M('\\dfrac{X^2}{' + f(a, 2) + '^2} + \\dfrac{Y^2}{' + f(b, 2) + '^2} = 1') + ': ' + (circ ? 'con ' + M('k = \\tfrac12') + ' es un <b>cuarto de circunferencia</b> de radio ' + M('\\tfrac{L}{2} = ' + vt(L / 2)) + ' (el punto medio de la hipotenusa equidista de los tres vértices).' : 'un <b>cuarto de elipse</b>; mueve ' + M('k') + ' a 0.5 para obtener una circunferencia.') + '</p>';
      Util.tex(res);
    }
    ctl = X.sliders(box, [['L', 'Largo de la escalera L (m)', 2, 6, 0.5, 5], ['k', 'Posición del gato k', 0.1, 0.9, 0.1, 0.5], ['x', 'Pie de la escalera x (m)', 0, 6, 0.1, 3]], function (v) {
      if (an) { an.stop(); an = null; } var x = Math.min(v.x, v.L); resumen(v, dibuja(v.L, v.k, x, true));
    });
    $('[data-accion="play"]', raiz).addEventListener('click', function () {
      if (an) an.stop(); var v = ctl.read();
      an = X.anima(4200, function (t) { var x = v.L * t; $('.s-x', box).value = x; $('.v-x', box).textContent = f(x, 2); dibuja(v.L, v.k, x, true); }, function () { an = null; var w = ctl.read(); resumen(w, dibuja(w.L, w.k, Math.min(w.x, w.L), true)); });
    });
  }

  /* ---------- Lab: hipotenusa con un cateto fijo ---------- */
  function labCat() {
    var raiz = $('#lab-cat'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['a', 'Cateto fijo a', 1, 6, 0.5, 3], ['x', 'Cateto variable x', 0, 8, 0.5, 4]], function (v) {
      var a = v.a, x = v.x, h = Math.sqrt(a * a + x * x); X.clear(svg); svg.setAttribute('viewBox', '0 0 640 300');
      var k = Math.min(26, 200 / Math.max(a, x, 1)), ox = 30, oy = 260, g = el('g', {}, svg);
      el('polygon', { points: ox + ',' + oy + ' ' + (ox + x * k) + ',' + oy + ' ' + ox + ',' + (oy - a * k), fill: 'rgba(136,14,79,.08)' }, g);
      el('line', { x1: ox, y1: oy, x2: ox, y2: oy - a * k, stroke: COL.x, 'stroke-width': 4 }, g);
      el('line', { x1: ox, y1: oy, x2: ox + x * k, y2: oy, stroke: COL.y, 'stroke-width': 4 }, g);
      el('line', { x1: ox + x * k, y1: oy, x2: ox, y2: oy - a * k, stroke: COL.sol, 'stroke-width': 4 }, g);
      el('path', { d: 'M' + (ox + 10) + ',' + oy + 'v-10h-10', fill: 'none', stroke: '#334155', 'stroke-width': 1.5 }, g);
      el('text', { x: ox - 8, y: oy - a * k / 2, 'text-anchor': 'end', class: 'mx-lbl', fill: COL.x, text: 'a' }, g);
      el('text', { x: ox + x * k / 2, y: oy + 20, 'text-anchor': 'middle', class: 'mx-lbl', fill: COL.y, text: 'x' }, g);
      el('text', { x: ox + x * k / 2 + 10, y: oy - a * k / 2 - 6, class: 'mx-lbl', fill: COL.sol, text: 'h = ' + f(h, 2) }, g);
      var sub = el('svg', { x: 245, y: 0, width: 395, height: 300 }, svg);
      var Cc = X.cart(sub, { W: 395, H: 300, x0: -8.5, x1: 8.5, y0: -1, y1: 11, step: 1, lstep: 2, ystep: 1, lystep: 2, xn: 'x', yn: 'h' }); X.recorta(Cc);
      Cc.plot(function (t) { return Math.abs(t); }, { col: '#94a3b8', w: 1.6, dash: '5 5' });
      Cc.plot(function (t) { return Math.sqrt(a * a + t * t); }, { from: -8.5, to: 0, col: COL.x, w: 2, dash: '7 5' });
      Cc.plot(function (t) { return Math.sqrt(a * a + t * t); }, { from: 0, to: 8.5, col: COL.x });
      Cc.pt(0, a, { col: COL.x, r: 5.5, label: '(0, ' + f(a) + ')', dx: 8, dy: 16 });
      Cc.pt(x, h, { col: COL.sol, r: 7, label: '(' + f(x) + ', ' + f(h, 2) + ')', anchor: x > 5 ? 'end' : 'start', dx: x > 5 ? -10 : 8 });
      var ent = Math.abs(h - Math.round(h)) < 1e-9;
      res.innerHTML = '<p class="mb-1">' + M('h(x) = \\sqrt{' + C('x', 'a') + '^2 + x^2} = \\sqrt{' + C('x', vt(a)) + '^2 + ' + C('y', vt(x)) + '^2} = \\sqrt{' + vt(a * a + x * x) + '}' + (ent ? ' = ' + C('sol', String(Math.round(h))) : ' \\approx ' + C('sol', f(h, 3)))) + '.</p><ul class="mb-0">' +
        '<li>El radicando ' + M('a^2 + x^2') + ' nunca es negativo: el dominio es ' + M('\\mathbb{R}') + ' (en el contexto, ' + M('x \\ge 0') + '; la rama punteada es ' + M('x < 0') + ').</li>' +
        '<li>El valor mínimo es ' + M('h(0) = a = ' + vt(a)) + ': rango ' + M('[' + vt(a) + ',\\ \\infty)') + '.</li>' +
        '<li>Para ' + M('x') + ' grande, ' + M('h \\approx x') + ': la curva se pega a la recta gris ' + M('y = |x|') + ' (la hipotenusa casi mide lo mismo que el cateto largo).</li></ul>';
      Util.tex(res);
    });
  }

  /* ---------- EJ: tiempo de caída ---------- */
  function tCae(h, v) { return (v + Math.sqrt(v * v + 2 * G * h)) / G; }
  function ejCaida() {
    X.ejemplo({
      raiz: '#ej-caida', id: 'MAT4-U2-T05-EJ01', propuesta: { h: '20', v: '0' },
      validar: function (v) { var o = X.nums(v, ['h', 'v']); if (!o) return 'Escribe dos números.'; if (o.h <= 0) return '<b>Restricción:</b> la altura debe ser positiva (para ' + M('h < 0') + ' el radicando de ' + M('\\sqrt{2h/g}') + ' es negativo).'; if (o.h > 10000) return 'Usa una altura de a lo más 10 000 m (con más altura la resistencia del aire ya no se puede ignorar).'; if (Math.abs(o.v) > 200) return 'Usa una velocidad de a lo más 200 m/s.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['h', 'v']); o.t = tCae(o.h, o.v); return o; },
      resumen: function (o) { return MD('t = ' + (o.v === 0 ? '\\sqrt{\\dfrac{2h}{g}}' : '\\dfrac{v_0 + \\sqrt{v_0^2 + 2gh}}{g}') + ' \\approx ' + C('sol', f(o.t, 3)) + '\\ \\text{s}'); },
      pasos: function (o) {
        var h = o.h, v = o.v, st = [], hs = C('par', vt(h)), vs = C('x', X.pvp ? X.pvp(v) : vt(v));
        st.push(['1. Modelo', 'Con el suelo en ' + M('y = 0') + ' y sin resistencia del aire: ' + M('y(t) = h + v_0t - \\tfrac12 gt^2') + ', con ' + M('g = 9.806\\,65') + ' m/s². Llega al suelo cuando ' + M('y(t) = 0') + '.']);
        if (v === 0) st.push(['2. Despeja t', M('h = \\tfrac12 gt^2 \\Rightarrow t^2 = \\dfrac{2h}{g} \\Rightarrow t = \\sqrt{\\dfrac{2h}{g}}') + ' (la raíz positiva: el tiempo no es negativo).']);
        else st.push(['2. Fórmula general', M('\\tfrac12 gt^2 - v_0t - h = 0 \\Rightarrow t = \\dfrac{v_0 \\pm \\sqrt{v_0^2 + 2gh}}{g}') + '. Como ' + M('\\sqrt{v_0^2 + 2gh} > |v_0|') + ', solo el signo + da ' + M('t > 0') + '.']);
        st.push(['3. Sustituye', v === 0 ? M('t = \\sqrt{\\dfrac{2(' + hs + ')}{9.806\\,65}} = \\sqrt{' + f(2 * h / G, 4) + '} \\approx ' + C('sol', f(o.t, 3)) + '\\ \\text{s}') :
          M('t = \\dfrac{' + vs + ' + \\sqrt{' + vs + '^2 + 2(9.806\\,65)(' + hs + ')}}{9.806\\,65} = \\dfrac{' + f(v, 4) + ' + ' + f(Math.sqrt(v * v + 2 * G * h), 4) + '}{9.806\\,65} \\approx ' + C('sol', f(o.t, 3)) + '\\ \\text{s}')]);
        var hs2 = [h / 4, h, 4 * h, 9 * h];
        st.push(['4. Función de h', 'Con ' + M('v_0 = ' + vt(v)) + ' fija, ' + M('t') + ' es una función con radical de la altura:' + X.tablaFx(hs2, function (x) { return tCae(x, v); }, { xn: 'h\\ (\\text{m})', yn: 't\\ (\\text{s})', fx: function (x) { return f(x, 2); }, fy: function (y) { return f(y, 3); } }) +
          (v === 0 ? 'Al multiplicar la altura por 4, el tiempo solo se duplica; por 9, se triplica: ' + M('t \\propto \\sqrt{h}') + '.' : 'Compara con la curva gris (soltar desde el reposo): lanzar hacia arriba agrega tiempo.')]);
        return st;
      },
      dibujar: function (o, i, rz) {
        var hm = Math.max(o.h * 1.6, 10), tm = tCae(hm, o.v), ls = [0.1, 0.2, 0.25, 0.5, 1, 2, 2.5, 5, 10, 20, 50].filter(function (s) { return tm * 1.2 / s <= 7; })[0] || 100, Cc = X.cart($('svg.mx-fig', rz), { W: 640, H: 300, x0: -hm * 0.06, x1: hm, y0: -tm * 0.1, y1: tm * 1.12, ystep: ls / 2, lystep: ls, xn: 'h (m)', yn: 't (s)' }); X.recorta(Cc);
        if (o.v !== 0) Cc.plot(function (x) { return tCae(x, 0); }, { from: 0, to: hm, col: '#94a3b8', w: 2, dash: '6 5' });
        Cc.plot(function (x) { return tCae(x, o.v); }, { from: 0, to: hm, col: COL.x, anim: i === 3 });
        if (i < 0 || i >= 2) { Cc.seg(o.h, 0, o.h, o.t, { col: COL.par, dash: '4 4', w: 1.6 }); Cc.seg(0, o.t, o.h, o.t, { col: COL.sol, dash: '4 4', w: 1.6 }); Cc.pt(o.h, o.t, { col: COL.sol, r: 7, label: '(' + f(o.h, 2) + ', ' + f(o.t, 2) + ')', dx: 10, dy: 18 }); }
      }
    });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var p = R.pick([[3, 4], [6, 8], [5, 12], [8, 15], [9, 12], [7, 24]]); return { enun: 'La escalera de un gato llega a ' + p[1] + ' m de altura en la pared y su pie está a ' + p[0] + ' m de ella. ¿Cuánto mide la escalera?', campos: [{ et: 'L (m)', v: Math.hypot(p[0], p[1]) }], resp: [['Pitágoras', M('L = \\sqrt{' + p[0] + '^2 + ' + p[1] + '^2} = \\sqrt{' + (p[0] * p[0] + p[1] * p[1]) + '} = ' + Math.hypot(p[0], p[1]))]] }; },
    function () { var L = R.pick([5, 10, 13, 25]), x = { 5: 3, 10: 6, 13: 5, 25: 7 }[L]; return { enun: 'Una escalera de ' + L + ' m resbala y su pie queda a ' + x + ' m de la pared. ¿A qué altura queda su extremo superior? ' + M('y = \\sqrt{L^2 - x^2}'), campos: [{ et: 'y (m)', v: Math.sqrt(L * L - x * x) }], resp: [['Sustituye', M('y = \\sqrt{' + L + '^2 - ' + x + '^2} = \\sqrt{' + (L * L - x * x) + '} = ' + Math.sqrt(L * L - x * x))]] }; },
    function () { var h = R.pick([5, 20, 45, 80]); return { enun: 'Con ' + M('g \\approx 10') + ' m/s², ¿cuánto tarda en caer un objeto que se suelta desde ' + h + ' m? ' + M('t = \\sqrt{\\tfrac{2h}{g}}'), campos: [{ et: 't (s)', v: Math.sqrt(h / 5) }], resp: [['Sustituye', M('t = \\sqrt{\\dfrac{2(' + h + ')}{10}} = \\sqrt{' + h / 5 + '} = ' + Math.sqrt(h / 5))]] }; },
    function () { var n = R.pick([4, 9, 16]); return X.opcion('Si la altura desde la que se suelta un objeto se multiplica por ' + n + ', el tiempo de caída…', 'se multiplica por ' + Math.sqrt(n), ['se multiplica por ' + n, 'se multiplica por ' + n * n, 'no cambia'], [['Radical', M('t = \\sqrt{\\tfrac{2(' + n + 'h)}{g}} = \\sqrt{' + n + '}\\sqrt{\\tfrac{2h}{g}} = ' + Math.sqrt(n) + 't_0')]]); },
    function () { var L = R.pick([2, 3, 4, 5, 6]); return X.opcion('Un gato está a la mitad de una escalera de ' + L + ' m que resbala. ¿Qué curva describe?', 'Un cuarto de circunferencia de radio ' + L / 2 + ' m', ['Un segmento de recta', 'Una parábola', 'Un cuarto de circunferencia de radio ' + L + ' m'], [['Punto medio', 'Con ' + M('k = \\tfrac12') + ': ' + M('X = \\tfrac{x}{2},\\ Y = \\tfrac{y}{2}') + ' y ' + M('x^2 + y^2 = ' + L + '^2') + ', así que ' + M('X^2 + Y^2 = \\left(\\tfrac{' + L + '}{2}\\right)^2') + '.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labGato, labCat, ejCaida, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
