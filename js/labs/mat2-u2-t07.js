/* LABORATORIOS · MAT2-U2-T07 (2.7 Aplicación de funciones cuadráticas) · Aprendizaje 8.
   Corral junto al río (animación), seis problemas de optimización (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt;
  function pd(a, b, c, v) { v = v || 'x'; var o = ''; [[a, v + '^2'], [b, v], [c, '']].forEach(function (t) { var k = +f(t[0], 4); if (k === 0) return; var ab = Math.abs(k), s = (t[1] && ab === 1 ? '' : f(ab, 4)) + t[1]; o += o ? (k < 0 ? ' - ' : ' + ') + s : (k < 0 ? '-' : '') + s; }); return o || '0'; }

  function labCorral() {
    var raiz = $('#lab-corral'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), L = 80, x = 12, an = null;
    function draw() {
      var G = X.geo(svg, 640, 300), y = L - 2 * x, A = x * y, s = 230 / L, x0 = 20, rio = 40;
      G.poly([[x0 - 10, 10], [x0 + 250, 10], [x0 + 250, rio], [x0 - 10, rio]], { col: 'none', fill: 'rgba(59,130,246,.25)' }); G.txt([x0 + 120, 30], 'río (no se cerca)', { col: '#1d4ed8' });
      var cx = x0 + 120 - y * s / 2; G.poly([[cx, rio], [cx + y * s, rio], [cx + y * s, rio + x * s], [cx, rio + x * s]], { col: X.COL.par, fill: 'rgba(239,108,0,.15)', w: 3 }); G.seg([cx, rio], [cx + y * s, rio], { col: 'rgba(59,130,246,.9)', w: 3 });
      G.txt([cx + y * s / 2, rio + x * s + 18], f(y, 2) + ' m'); G.txt([cx - 6, rio + x * s / 2], f(x, 2) + ' m', { anchor: 'end', col: X.COL.x });
      var gx0 = 300, gx1 = 625, gy0 = 275, gy1 = 25, Am = L * L / 8, sx = function (t) { return gx0 + (gx1 - gx0) * t / (L / 2); }, sy = function (a) { return gy0 - (gy0 - gy1) * a / (Am * 1.12); };
      G.seg([gx0, gy0], [gx1, gy0], { w: 1.5 }); G.seg([gx0, gy0], [gx0, gy1], { w: 1.5 }); G.txt([gx1, gy0 + 16], 'x', { anchor: 'end', col: X.COL.x }); G.txt([gx0 + 6, gy1 + 4], 'A', { anchor: 'start', col: X.COL.y });
      var d = ''; for (var i = 0; i <= 100; i++) { var t = L / 2 * i / 100; d += (i ? 'L' : 'M') + sx(t).toFixed(1) + ',' + sy(t * (L - 2 * t)).toFixed(1); } G.path(d, { col: X.COL.y, w: 3 });
      G.seg([sx(L / 4), gy0], [sx(L / 4), sy(Am)], { col: X.COL.par, dash: '5 4', w: 1.5 }); G.pt([sx(L / 4), sy(Am)], 'máx', { col: X.COL.sol }); G.pt([sx(x), sy(A)], '', { col: X.COL.x, r: 7 });
      res.innerHTML = '<p class="mb-0">' + M('A(x) = x(' + L + ' - 2x) = -2x^2 + ' + L + 'x') + '. Ahora ' + M('A(' + f(x, 2) + ') = ' + f(A, 2) + '\\text{ m}^2') + '. Vértice: ' + M('x = -\\dfrac{' + L + '}{2(-2)} = ' + f(L / 4)) + ' → área máxima ' + M(C('sol', f(Am) + '\\text{ m}^2')) + ' con ' + f(L / 4) + ' m × ' + f(L / 2) + ' m (el lado paralelo al río mide el doble).</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['L', 'Malla disponible (m)', 20, 160, 4, 80], ['x', 'Ancho x (m)', 1, 79, 0.5, 12]], function (v) { if (an) an.stop(); L = v.L; x = Math.min(v.x, L / 2 - 0.5); draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(3500, function (t) { x = 0.5 + (L / 2 - 1) * t; draw(); }); });
    $('[data-accion="reset"]', raiz).addEventListener('click', function () { if (an) an.stop(); x = L / 8; draw(); });
  }

  function problema(v) {
    var p = +v.p, q = +v.q, r = +v.r, o = { tipo: v.tipo, v: 'x', u: '' };
    if (v.tipo === 'rio') { o.mod = 'A(x) = x(' + f(p) + ' - 2x)'; o.abc = [-2, p, 0]; o.n = 'A'; o.dom = [0, p / 2]; o.resp = function (h, k) { return 'Ancho ' + M(f(h, 3) + '\\text{ m}') + ', largo ' + M(f(p - 2 * h, 3) + '\\text{ m}') + '; área máxima ' + M(C('sol', f(k, 3) + '\\text{ m}^2')) + '.'; }; }
    if (v.tipo === 'perim') { o.mod = 'A(x) = x(' + f(p / 2) + ' - x)'; o.abc = [-1, p / 2, 0]; o.n = 'A'; o.dom = [0, p / 2]; o.resp = function (h, k) { return 'Un <b>cuadrado</b> de lado ' + M(f(h, 3)) + '; área máxima ' + M(C('sol', f(k, 3))) + '.'; }; }
    if (v.tipo === 'tiro') { o.v = 't'; o.mod = 'h(t) = ' + f(p) + ' + ' + f(q) + 't - 4.9t^2'; o.abc = [-4.9, q, p]; o.n = 'h'; o.dom = [0, (q + Math.sqrt(q * q + 19.6 * p)) / 9.8]; o.resp = function (h, k) { return 'Altura máxima ' + M(C('sol', f(k, 3) + '\\text{ m}')) + ' a los ' + M(f(h, 3) + '\\text{ s}') + '.'; }; }
    if (v.tipo === 'ingreso') { o.mod = 'I(x) = (' + f(p) + ' + x)(' + f(q) + ' - ' + f(r) + 'x)'; o.abc = [-r, q - p * r, p * q]; o.n = 'I'; o.dom = [-p, q / r]; o.resp = function (h, k) { return 'Precio ' + M(f(p + h, 3)) + ' (aumento ' + M(f(h, 3)) + '), se venden ' + M(f(q - r * h, 3)) + '; ingreso máximo ' + M(C('sol', '\\$' + f(k, 2))) + '.'; }; }
    if (v.tipo === 'suma') { o.mod = 'P(x) = x(' + f(p) + ' - x)'; o.abc = [-1, p, 0]; o.n = 'P'; o.dom = [p / 2 - Math.abs(p) - 2, p / 2 + Math.abs(p) + 2]; o.resp = function (h, k) { return 'Los números son ' + M(f(h, 3)) + ' y ' + M(f(p - h, 3)) + ' (iguales); producto máximo ' + M(C('sol', f(k, 3))) + '.'; }; }
    if (v.tipo === 'dif') { o.mod = 'P(x) = x(x + ' + f(p) + ')'; o.abc = [1, p, 0]; o.n = 'P'; o.dom = [-p / 2 - Math.abs(p) - 2, -p / 2 + Math.abs(p) + 2]; o.resp = function (h, k) { return 'Los números son ' + M(f(h, 3)) + ' y ' + M(f(h + p, 3)) + ' (opuestos); producto mínimo ' + M(C('sol', f(k, 3))) + '.'; }; }
    var a = o.abc[0], b = o.abc[1], c = o.abc[2]; o.h = -b / (2 * a); o.k = a * o.h * o.h + b * o.h + c; return o;
  }
  function ejOpt() {
    X.ejemplo({
      raiz: '#ej-opt', id: 'MAT2-U2-T07-EJ01', propuesta: { tipo: 'rio', p: '80', q: '0', r: '0' },
      validar: function (v) { var n = [v.p, v.q, v.r].map(X.parseNum); if (n.some(function (z) { return z === null; })) return 'Escribe números en p, q y r.';
        if ((v.tipo === 'rio' || v.tipo === 'perim' || v.tipo === 'dif') && n[0] <= 0) return '<b>Restricción:</b> p debe ser positivo.';
        if (v.tipo === 'tiro' && (n[0] < 0 || n[1] <= 0)) return '<b>Restricción:</b> altura ≥ 0 y velocidad > 0.';
        if (v.tipo === 'ingreso' && (n[0] <= 0 || n[1] <= 0 || n[2] <= 0)) return '<b>Restricción:</b> precio, ventas y r positivos.';
        if (v.tipo === 'ingreso' && (n[1] - n[0] * n[2]) / (2 * n[2]) > n[1] / n[2]) return 'Con esos datos el óptimo queda fuera del dominio.';
        if (n.some(function (z) { return Math.abs(z) > 1e6; })) return 'Usa números más pequeños.'; return null; },
      preparar: problema,
      resumen: function (o) { return '<p class="mb-0">' + o.resp(o.h, o.k) + '</p>'; },
      pasos: function (o) {
        var a = o.abc[0], b = o.abc[1];
        return [['Modelo', MD(o.mod)], ['Forma general', MD(o.n + '(' + o.v + ') = ' + pd(o.abc[0], o.abc[1], o.abc[2], o.v)) + M('a = ' + f(a)) + (a < 0 ? ' < 0 → el vértice es un <b>máximo</b>.' : ' > 0 → el vértice es un <b>mínimo</b>.')],
          ['¿Dónde? Abscisa del vértice', MD(o.v + ' = -\\dfrac{b}{2a} = -\\dfrac{' + f(b, 4) + '}{2(' + f(a, 4) + ')} = ' + C('x', f(o.h, 4)))],
          ['¿Cuánto? Valor óptimo', MD(o.n + '\\left(' + f(o.h, 4) + '\\right) = ' + C('sol', f(o.k, 4)))], ['Respuesta en el contexto', o.resp(o.h, o.k)]];
      },
      dibujar: function (o, i, raiz) {
        var a = o.abc[0], b = o.abc[1], c = o.abc[2], g = function (x) { return a * x * x + b * x + c; }, x0 = o.dom[0], x1 = o.dom[1], ys = [g(x0), g(x1), o.k, 0], y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), pad = (y1 - y0) * 0.12 || 1;
        var Cc = X.cart($('svg.mx-fig', raiz), { W: 640, H: 280, x0: x0 - (x1 - x0) * 0.05, x1: x1 + (x1 - x0) * 0.05, y0: y0 - pad, y1: y1 + pad, xn: o.v, yn: o.n });
        var p = Cc.plot(g, { from: x0, to: x1, col: X.COL.y }); if (i < 0) X.animatePath(p, 1000);
        if (i < 0 || i >= 2) { Cc.vline(o.h, { col: X.COL.par }); Cc.pt(o.h, o.k, { col: X.COL.sol, label: (a < 0 ? 'máx ' : 'mín ') + '(' + f(o.h, 2) + ', ' + f(o.k, 2) + ')' }); }
      }
    });
    X.porTipo('#ej-opt', { rio: { p: '80', q: '0', r: '0' }, perim: { p: '60', q: '0', r: '0' }, tiro: { p: '1.5', q: '19.6', r: '0' }, ingreso: { p: '40', q: '1800', r: '20' }, suma: { p: '24', q: '0', r: '0' }, dif: { p: '10', q: '0', r: '0' } });
  }

  var gens = [
    function () { var L = R.pick([40, 60, 80, 100, 120]); return { enun: 'Con ' + L + ' m de malla se cerca un terreno rectangular junto a un río (ese lado no se cerca). ¿Qué ancho ' + M('x') + ' (lado perpendicular al río) da el área máxima, y cuál es esa área?', campos: [{ et: 'x (m)', v: L / 4 }, { et: 'Área (m²)', v: L * L / 8 }],
      resp: [['Modelo', M('A(x) = x(' + L + ' - 2x) = -2x^2 + ' + L + 'x')], ['Vértice', M('x = -\\dfrac{' + L + '}{2(-2)} = ' + L / 4)], ['Área', M('A(' + L / 4 + ') = ' + L / 4 + '\\cdot ' + L / 2 + ' = ' + C('sol', L * L / 8))]] }; },
    function () { var v = R.pick([9.8, 19.6, 29.4]), h0 = R.pick([0, 1, 2]), tm = v / 9.8, hm = h0 + v * tm - 4.9 * tm * tm; return { enun: 'La altura de un proyectil es ' + M('h(t) = -4.9t^2 + ' + v + 't ' + X.term(h0, '')) + ' (m). ¿En qué instante alcanza la altura máxima y cuál es?', campos: [{ et: 't (s)', v: tm, tol: 0.01 }, { et: 'h (m)', v: +f(hm, 4), tol: 0.02 }],
      resp: [['Vértice', M('t = -\\dfrac{' + v + '}{2(-4.9)} = ' + f(tm))], ['Altura', M('h(' + f(tm) + ') = ' + C('sol', f(hm, 2)))]] }; },
    function () { var S = R.pick([20, 30, 36, 50]); return { enun: 'Dos números suman ' + S + '. ¿Cuál es el mayor producto posible?', campos: [{ et: 'Producto', v: S * S / 4 }], resp: [['Modelo', M('P(x) = x(' + S + ' - x) = -x^2 + ' + S + 'x')], ['Vértice', M('x = ' + S / 2) + ': ambos números valen ' + S / 2 + '.'], ['Máximo', M(C('sol', S * S / 4))]] }; },
    function () { var d = R.pick([6, 8, 10, 14]); return { enun: 'Dos números difieren en ' + d + '. ¿Cuál es el menor producto posible?', campos: [{ et: 'Producto', v: -d * d / 4 }], resp: [['Modelo', M('P(x) = x(x + ' + d + ') = x^2 + ' + d + 'x') + ' (a > 0: mínimo).'], ['Vértice', M('x = -' + d / 2) + '; los números son ' + (-d / 2) + ' y ' + d / 2 + '.'], ['Mínimo', M(C('sol', -d * d / 4))]] }; },
    function () { var p0 = R.pick([40, 50, 60]), q0 = R.pick([1500, 1800, 2000]), dq = R.pick([10, 20]), xs = (q0 / dq - p0) / 2, P = p0 + xs, I = P * (q0 - dq * xs);
      return { enun: 'Un cine vende ' + q0 + ' boletos a $' + p0 + '. Por cada $1 de aumento vende ' + dq + ' boletos menos. ¿Qué precio maximiza el ingreso y cuál es?', campos: [{ et: 'Precio $', v: P, tol: 0.01 }, { et: 'Ingreso $', v: I, tol: 0.5 }],
        resp: [['Modelo', M('I(x) = (' + p0 + ' + x)(' + q0 + ' - ' + dq + 'x)')], ['Vértice', M('x = ' + f(xs, 2))], ['Resultado', 'Precio ' + M(f(P, 2)) + ', ingreso ' + M(C('sol', f(I, 2)))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labCorral, ejOpt, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
