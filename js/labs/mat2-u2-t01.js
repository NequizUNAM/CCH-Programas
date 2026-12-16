/* LABORATORIOS · MAT2-U2-T01 (2.1 Modelo de función cuadrática) · Aprendizaje 1.
   Balón lanzado con su gráfica (animación), rectángulos de perímetro fijo (animación), modelado de cinco situaciones (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt;
  /* polinomio con decimales (sin convertir a fracción) */
  function pd(a, b, c, v) { v = v || 'x'; var o = ''; [[a, v + '^2'], [b, v], [c, '']].forEach(function (t) { var k = +f(t[0], 4); if (k === 0) return; var ab = Math.abs(k), s = (t[1] && ab === 1 ? '' : f(ab, 4)) + t[1]; o += o ? (k < 0 ? ' - ' : ' + ') + s : (k < 0 ? '-' : '') + s; }); return o || '0'; }

  function labTiro() {
    var raiz = $('#lab-tiro'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), v0 = 15, h0 = 10, tt = null, an = null;
    function T() { return (v0 + Math.sqrt(v0 * v0 + 4 * 4.9 * h0)) / 9.8; }
    function h(t) { return h0 + v0 * t - 4.9 * t * t; }
    function draw(tc) {
      var G = X.geo(svg, 640, 320), Tf = T(), hm = h0 + v0 * v0 / 19.6, gx0 = 190, gx1 = 620, gy0 = 290, gy1 = 25, sy = function (y) { return gy0 - (gy0 - gy1) * y / (hm * 1.1); }, sx = function (t) { return gx0 + (gx1 - gx0) * t / (Tf * 1.02); };
      G.seg([20, gy0], [150, gy0], { w: 2 }); if (h0 > 0) G.poly([[60, gy0], [100, gy0], [100, sy(h0)], [60, sy(h0)]], { col: '#64748b', fill: 'rgba(100,116,139,.2)' });
      G.seg([gx0, gy0], [gx1, gy0], { w: 1.5 }); G.seg([gx0, gy0], [gx0, gy1], { w: 1.5 }); G.txt([gx1 - 4, gy0 + 18], 't (s)', { anchor: 'end', col: X.COL.x }); G.txt([gx0 + 6, gy1 + 4], 'h (m)', { anchor: 'start', col: X.COL.y });
      for (var k = 1; k <= Math.floor(Tf); k++) G.txt([sx(k), gy0 + 16], String(k), { cls: 'mx-tick' });
      var d = ''; for (var i = 0; i <= 120; i++) { var t = tc * i / 120; d += (i ? 'L' : 'M') + sx(t).toFixed(1) + ',' + sy(h(t)).toFixed(1); }
      if (tc > 0) G.path(d, { col: X.COL.y, w: 3 });
      var hb = h(tc); G.circ([80, sy(hb) - 9], 9, { col: X.COL.par, fill: 'rgba(239,108,0,.85)', w: 1.5 }); G.seg([80, sy(hb)], [sx(tc), sy(hb)], { col: '#94a3b8', w: 1.2, dash: '4 4' }); G.pt([sx(tc), sy(hb)], '', { col: X.COL.sol });
      res.innerHTML = '<p class="mb-0">' + M('h(t) = ' + C('par', f(h0)) + ' + ' + C('par', f(v0)) + 't - 4.9t^2') + ' &nbsp;·&nbsp; ' + M('t = ' + f(tc, 2) + '\\text{ s},\\ h = ' + f(Math.max(0, hb), 2) + '\\text{ m}') + '<br>Altura máxima ' + M(f(hm, 2) + '\\text{ m}') + ' en ' + M('t = \\dfrac{' + f(v0) + '}{9.8} \\approx ' + f(v0 / 9.8, 2) + '\\text{ s}') + '; llega al suelo en ' + M('t \\approx ' + f(Tf, 2) + '\\text{ s}') + '. La gráfica es una <b>parábola</b>, aunque el balón sube y baja en línea recta.</p>';
      Util.tex(res); tt = tc;
    }
    X.sliders($('.ctl', raiz), [['v0', 'Velocidad inicial v₀ (m/s)', 5, 30, 1, 15], ['h0', 'Altura inicial h₀ (m)', 0, 30, 1, 10]], function (v) { if (an) an.stop(); v0 = v.v0; h0 = v.h0; draw(T()); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); var Tf = T(); an = X.anima(Tf * 900, function (t) { draw(Tf * t); }); });
    $('[data-accion="reset"]', raiz).addEventListener('click', function () { if (an) an.stop(); draw(0); });
  }

  function labPerim() {
    var raiz = $('#lab-perim'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), P = 40, x = 6, an = null;
    function draw() {
      var G = X.geo(svg, 640, 320), L = P / 2, y = L - x, s = 200 / L, x0 = 25, y0 = 40;
      G.poly([[x0, y0], [x0 + x * s, y0], [x0 + x * s, y0 + y * s], [x0, y0 + y * s]], { col: X.COL.x, fill: 'rgba(21,101,192,.18)' }); G.txt([x0 + x * s / 2, y0 - 8], 'x = ' + f(x, 2), { col: X.COL.x }); G.txt([x0 + x * s + 6, y0 + y * s / 2], f(y, 2), { anchor: 'start' });
      var gx0 = 280, gx1 = 620, gy0 = 290, gy1 = 30, Am = L * L / 4, sx = function (t) { return gx0 + (gx1 - gx0) * t / L; }, sy = function (A) { return gy0 - (gy0 - gy1) * A / (Am * 1.1); };
      G.seg([gx0, gy0], [gx1, gy0], { w: 1.5 }); G.seg([gx0, gy0], [gx0, gy1], { w: 1.5 }); G.txt([gx1, gy0 + 18], 'x', { anchor: 'end', col: X.COL.x }); G.txt([gx0 + 6, gy1], 'A', { anchor: 'start', col: X.COL.y });
      var d = ''; for (var i = 0; i <= 100; i++) { var t = L * i / 100; d += (i ? 'L' : 'M') + sx(t).toFixed(1) + ',' + sy(t * (L - t)).toFixed(1); } G.path(d, { col: X.COL.y, w: 3 });
      G.pt([sx(L / 2), sy(Am)], 'máx (' + f(L / 2) + ', ' + f(Am) + ')', { col: X.COL.sol, anchor: 'middle', dx: 0, dy: -10 }); G.pt([sx(x), sy(x * y)], '', { col: X.COL.x, r: 6 });
      res.innerHTML = '<p class="mb-0">Perímetro ' + M('2x + 2y = ' + C('par', P)) + ' ⇒ ' + M('y = ' + f(L) + ' - x') + ' ⇒ ' + M('A(x) = x(' + f(L) + ' - x) = ' + pd(-1, L, 0)) + '. Con ' + M('x = ' + f(x, 2)) + ': ' + M('A = ' + f(x * y, 2)) + '. El área máxima la da el <b>cuadrado</b> de lado ' + M(f(L / 2)) + '.</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['P', 'Perímetro P (m)', 8, 80, 2, 40], ['x', 'Base x (m)', 0.5, 39.5, 0.5, 6]], function (v) { if (an) an.stop(); P = v.P; x = Math.min(v.x, P / 2 - 0.5); draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); var L = P / 2; an = X.anima(3000, function (t) { x = 0.25 + (L - 0.5) * t; draw(); }); });
    $('[data-accion="reset"]', raiz).addEventListener('click', function () { if (an) an.stop(); x = P / 8; draw(); });
  }

  function modelo(v) {
    var p = +v.p, q = +v.q, r = +v.r, o = { tipo: v.tipo, p: p, q: q, r: r, v: 'x' };
    if (v.tipo === 'perim') { o.var = 'x = base (m)'; o.otra = 'altura: ' + M('\\dfrac{' + f(p) + '}{2} - x = ' + f(p / 2) + ' - x'); o.fn = 'A(x) = x(' + f(p / 2) + ' - x)'; o.abc = [-1, p / 2, 0]; o.dom = [0, p / 2]; o.dt = '0 < x < ' + f(p / 2); o.n = 'A'; }
    if (v.tipo === 'rio') { o.var = 'x = lado perpendicular al río (m)'; o.otra = 'lado paralelo: ' + M(f(p) + ' - 2x'); o.fn = 'A(x) = x(' + f(p) + ' - 2x)'; o.abc = [-2, p, 0]; o.dom = [0, p / 2]; o.dt = '0 < x < ' + f(p / 2); o.n = 'A'; }
    if (v.tipo === 'tiro') { var T = (q + Math.sqrt(q * q + 19.6 * p)) / 9.8; o.v = 't'; o.var = 't = tiempo (s)'; o.otra = 'cada segundo sube ' + M(f(q) + '\\text{ m}') + ' por la velocidad y cae ' + M('4.9t^2') + ' por la gravedad'; o.fn = 'h(t) = ' + f(p) + ' + ' + f(q) + 't - 4.9t^2'; o.abc = [-4.9, q, p]; o.dom = [0, T]; o.dt = '0 \\le t \\le ' + f(T, 2); o.n = 'h'; }
    if (v.tipo === 'ingreso') { o.var = 'x = aumento del precio ($)'; o.otra = 'precio ' + M(f(p) + ' + x') + ', ventas ' + M(f(q) + ' - ' + f(r) + 'x'); o.fn = 'I(x) = (' + f(p) + ' + x)(' + f(q) + ' - ' + f(r) + 'x)'; o.abc = [-r, q - p * r, p * q]; o.dom = [-p, q / r]; o.dt = '-' + f(p) + ' \\le x \\le ' + f(q / r, 3); o.n = 'I'; }
    if (v.tipo === 'suma') { o.var = 'x = uno de los números'; o.otra = 'el otro es ' + M(f(p) + ' - x'); o.fn = 'P(x) = x(' + f(p) + ' - x)'; o.abc = [-1, p, 0]; o.dom = [Math.min(0, p) - 2, Math.max(0, p) + 2]; o.dt = 'x \\in \\mathbb{R}'; o.n = 'P'; }
    return o;
  }
  function ejModelo() {
    X.ejemplo({
      raiz: '#ej-modelo', id: 'MAT2-U2-T01-EJ01', propuesta: { tipo: 'perim', p: '40', q: '0', r: '0' },
      validar: function (v) { var n = [v.p, v.q, v.r].map(X.parseNum); if (n.some(function (z) { return z === null; })) return 'Escribe números en p, q y r.';
        if ((v.tipo === 'perim' || v.tipo === 'rio') && n[0] <= 0) return '<b>Restricción:</b> la malla o el perímetro deben ser positivos.';
        if (v.tipo === 'tiro' && (n[0] < 0 || n[1] <= 0)) return '<b>Restricción:</b> altura inicial ≥ 0 y velocidad > 0.';
        if (v.tipo === 'ingreso' && (n[0] <= 0 || n[1] <= 0 || n[2] <= 0)) return '<b>Restricción:</b> precio, ventas y r deben ser positivos.';
        if (n.some(function (z) { return Math.abs(z) > 1e6; })) return 'Usa números más pequeños.'; return null; },
      preparar: modelo,
      resumen: function (o) { return MD(C('sol', o.n + '(' + o.v + ') = ' + pd(o.abc[0], o.abc[1], o.abc[2], o.v)) + ',\\qquad ' + o.dt); },
      pasos: function (o) {
        return [['Variable independiente', M(C('x', o.var.split(' = ')[0])) + ' = ' + o.var.split(' = ')[1]], ['Las otras cantidades en términos de ' + M(o.v), o.otra], ['Cantidad de interés', MD(o.fn)],
          ['Desarrolla (propiedad distributiva)', MD(o.n + '(' + o.v + ') = ' + pd(o.abc[0], o.abc[1], o.abc[2], o.v))],
          ['Identifica la forma general', M(C('par', 'a = ' + f(o.abc[0], 4)) + ',\\ ' + C('par', 'b = ' + f(o.abc[1], 4)) + ',\\ ' + C('par', 'c = ' + f(o.abc[2], 4))) + ': es cuadrática porque ' + M('a \\neq 0') + '.'],
          ['Dominio en el contexto', M(o.dt) + (o.tipo === 'suma' ? ' (cualquier número real).' : ' (las medidas, el tiempo o las ventas no pueden ser negativos).')]];
      },
      dibujar: function (o, i, raiz) {
        var a = o.abc[0], b = o.abc[1], c = o.abc[2], g = function (x) { return a * x * x + b * x + c; }, x0 = o.dom[0], x1 = o.dom[1], hv = -b / (2 * a), ys = [g(x0), g(x1), g(Math.min(Math.max(hv, x0), x1)), 0];
        var y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), pad = (y1 - y0) * 0.12 || 1;
        var Cc = X.cart($('svg.mx-fig', raiz), { W: 640, H: 280, x0: x0 - (x1 - x0) * 0.06, x1: x1 + (x1 - x0) * 0.06, y0: y0 - pad, y1: y1 + pad, xn: o.v, yn: o.n });
        var pa = Cc.plot(g, { from: x0, to: x1, col: X.COL.y }); if (i < 0) X.animatePath(pa, 1200);
        if (hv >= x0 && hv <= x1) Cc.pt(hv, g(hv), { col: X.COL.sol, label: '(' + f(hv, 2) + ', ' + f(g(hv), 2) + ')' });
      }
    });
    X.porTipo('#ej-modelo', { perim: { p: '40', q: '0', r: '0' }, rio: { p: '80', q: '0', r: '0' }, tiro: { p: '2', q: '14', r: '0' }, ingreso: { p: '50', q: '2000', r: '20' }, suma: { p: '30', q: '0', r: '0' } });
  }

  var gens = [
    function () { var P = R.pick([24, 36, 40, 60, 100]), L = P / 2, ok = 'A(x) = x(' + L + ' - x)';
      return X.opcion('Un rectángulo tiene perímetro ' + P + ' cm y base ' + M('x') + '. ¿Cuál es su área en función de ' + M('x') + '?', M(ok), [M(ok), M('A(x) = x(' + P + ' - x)'), M('A(x) = ' + P + 'x'), M('A(x) = x^2 + ' + L)], [['Altura', M('2x + 2y = ' + P + '\\Rightarrow y = ' + L + ' - x')], ['Área', M(ok + ' = -x^2 + ' + L + 'x')]]); },
    function () { var v = R.pick([10, 15, 20, 25]), h0 = R.pick([0, 1, 2, 5]), t = R.pick([1, 2, 3]), hh = h0 + v * t - 4.9 * t * t;
      return { enun: 'Un balón sigue ' + M('h(t) = ' + h0 + ' + ' + v + 't - 4.9t^2') + ' (m, s). ¿A qué altura está en ' + M('t = ' + t) + ' s?', campos: [{ et: 'h (m)', v: +f(hh, 4), tol: 0.01 }], resp: [['Sustituye entre paréntesis', M('h(' + t + ') = ' + h0 + ' + ' + v + '(' + t + ') - 4.9(' + t + ')^2 = ' + C('sol', f(hh, 2)) + '\\text{ m}')]] }; },
    function () { var L = R.pick([40, 60, 80, 100, 120]); return { enun: 'Con ' + L + ' m de malla se cerca un corral junto a un río (el lado del río no se cerca). Escribe ' + M('A(x)') + ' en forma general: da ' + M('a') + ' y ' + M('b') + '.', campos: [{ et: 'a', v: -2 }, { et: 'b', v: L }], resp: [['Lados', M('x,\\ x,\\ ' + L + ' - 2x')], ['Área', M('A(x) = x(' + L + ' - 2x) = -2x^2 + ' + L + 'x')]] }; },
    function () { var p = R.pick([40, 50, 60]), q = R.pick([1000, 1200, 1500]), r = R.pick([10, 20]), x = R.pick([5, 10, 15]), I = (p + x) * (q - r * x);
      return { enun: 'Se venden ' + q + ' boletos a $' + p + '; por cada $1 de aumento se venden ' + r + ' menos. ¿Cuánto se ingresa si el precio sube $' + x + '?', campos: [{ et: 'Ingreso $', v: I }], resp: [['Modelo', M('I(x) = (' + p + ' + x)(' + q + ' - ' + r + 'x)')], ['Sustituye', M('I(' + x + ') = (' + (p + x) + ')(' + (q - r * x) + ') = ' + C('sol', I))]] }; },
    function () { var P = R.pick([20, 30, 48]); return X.opcion('En ' + M('A(x) = x(' + P / 2 + ' - x)') + ' (base ' + M('x') + ' de un rectángulo de perímetro ' + P + '), ¿cuál es el dominio que tiene sentido?', M('0 < x < ' + P / 2), [M('0 < x < ' + P / 2), M('x \\in \\mathbb{R}'), M('0 < x < ' + P), M('x > ' + P / 2)], [['Razonamiento', 'La base y la altura ' + M(P / 2 + ' - x') + ' deben ser positivas.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labTiro, labPerim, ejModelo, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
