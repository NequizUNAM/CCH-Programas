/* LABORATORIOS · MAT2-U1-T01 (1.1 Problemas que dan lugar a ecuaciones cuadráticas) · Aprendizaje 1.
   Rectángulo animado (búsqueda del ancho), planteamiento de cinco situaciones (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, P = X.polyTex, V2 = X.V2;

  function labRect() {
    var raiz = $('#lab-rect'); if (!raiz) return;
    var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), d = 3, A = 40, x = 0, an = null, sl;
    function sol() { return (-d + Math.sqrt(d * d + 4 * A)) / 2; }
    function draw() {
      var G = X.geo(svg, 640, 320), s = 230 / Math.max(sol() + d, 1), x0 = 30, y0 = 40, w = (x + d) * s, h = x * s;
      G.poly([[x0, y0], [x0 + x * s, y0], [x0 + x * s, y0 + h], [x0, y0 + h]], { col: X.COL.x, fill: 'rgba(21,101,192,.18)' });
      G.poly([[x0 + x * s, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0 + x * s, y0 + h]], { col: X.COL.par, fill: 'rgba(239,108,0,.18)' });
      if (x > 0.4) { G.txt([x0 + x * s / 2, y0 + h / 2 + 5], 'x²', { col: X.COL.x }); G.txt([x0 + x * s + d * s / 2, y0 + h / 2 + 5], d + 'x', { col: X.COL.par }); }
      G.txt([x0 + w / 2, y0 - 10], 'largo = x + ' + d); G.txt([x0 - 6, y0 + h / 2], 'x', { anchor: 'end', col: X.COL.x });
      var area = x * (x + d), bx = 420, H = 230, sc = H / Math.max(A * 1.25, area, 1);
      G.seg([bx - 10, y0 + H], [bx + 170, y0 + H], { w: 1.5 });
      G.poly([[bx, y0 + H], [bx + 60, y0 + H], [bx + 60, y0 + H - area * sc], [bx, y0 + H - area * sc]], { col: X.COL.x, fill: 'rgba(21,101,192,.35)' });
      G.poly([[bx + 90, y0 + H], [bx + 150, y0 + H], [bx + 150, y0 + H - A * sc], [bx + 90, y0 + H - A * sc]], { col: X.COL.sol, fill: 'rgba(136,14,79,.25)' });
      G.txt([bx + 30, y0 + H + 18], 'x(x + ' + d + ')'); G.txt([bx + 120, y0 + H + 18], 'A = ' + A); G.txt([bx + 30, y0 + H - area * sc - 6], X.fmt(area, 1));
      var r = X.raices(1, d, -A), ok = Math.abs(area - A) < 0.05;
      res.innerHTML = '<p class="mb-1">Ancho ' + M(C('x', 'x') + ' = ' + X.fmt(x, 2)) + ' → área ' + M('x(x + ' + d + ') = ' + X.fmt(area, 2)) + (ok ? ' ✔ coincide con ' + M('A = ' + A) : '') + '</p>' +
        '<p class="mb-0">Ecuación: ' + M('x(x + ' + C('par', d) + ') = ' + C('par', A) + '\\;\\Rightarrow\\;' + P(1, d, -A) + ' = 0') + '. Su solución positiva es ' + M(C('sol', 'x = ' + (r.exacta ? r.t1 : r.t1 + '\\approx ' + X.fmt(r.x1, 3)))) + ' m; la negativa, ' + M(X.fmt(r.x2, 3)) + ', no es un ancho posible.</p>';
      Util.tex(res);
    }
    sl = X.sliders($('.ctl', raiz), [['d', 'Diferencia d (m)', 1, 10, 1, 3], ['A', 'Área A (m²)', 10, 150, 1, 40]], function (v) { d = v.d; A = v.A; if (an) an.stop(); x = sol(); draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); var fin = sol(); an = X.anima(2600, function (t) { x = fin * X.suave(t); draw(); }); });
    $('[data-accion="reset"]', raiz).addEventListener('click', function () { if (an) an.stop(); x = 0; draw(); });
  }

  /* ---------- planteamiento ---------- */
  function datos(v) {
    var p = +v.p, q = +v.q, r = +v.r, o = { tipo: v.tipo, p: p, q: q, r: r };
    if (v.tipo === 'rect') { o.inc = 'x = ancho (m)'; o.cons = 'p = ' + p + ' (diferencia) y q = ' + q + ' (área)'; o.rel = 'x(x + ' + C('par', p) + ') = ' + C('par', q); o.des = ['x^2 + ' + p + 'x = ' + q, P(1, p, -q) + ' = 0']; o.abc = [1, p, -q]; o.ok = function (s) { return s > 0; }; o.u = 'm'; }
    if (v.tipo === 'cons') { o.inc = 'x = el menor de los dos enteros'; o.cons = 'p = ' + p + ' (producto)'; o.rel = 'x(x + 1) = ' + C('par', p); o.des = ['x^2 + x = ' + p, P(1, 1, -p) + ' = 0']; o.abc = [1, 1, -p]; o.ok = function (s) { return Number.isInteger(Math.round(s * 1e9) / 1e9); }; o.u = ''; }
    if (v.tipo === 'suma') { o.inc = 'x = uno de los números (el otro es ' + p + ' − x)'; o.cons = 'p = ' + p + ' (suma) y q = ' + q + ' (producto)'; o.rel = 'x(' + C('par', p) + ' - x) = ' + C('par', q); o.des = [p + 'x - x^2 = ' + q, P(-1, p, -q) + ' = 0', P(1, -p, q) + ' = 0\\quad(\\text{multiplicando por } -1)']; o.abc = [1, -p, q]; o.ok = function () { return true; }; o.u = ''; }
    if (v.tipo === 'marco') { o.inc = 'x = ancho del marco (cm)'; o.cons = 'p = ' + p + ', q = ' + q + ' (medidas de la foto) y r = ' + r + ' (área total)'; o.rel = '(' + C('par', p) + ' + 2x)(' + C('par', q) + ' + 2x) = ' + C('par', r); o.des = [(p * q) + ' + ' + (2 * p) + 'x + ' + (2 * q) + 'x + 4x^2 = ' + r, P(4, 2 * (p + q), p * q - r) + ' = 0']; o.abc = [4, 2 * (p + q), p * q - r]; o.ok = function (s) { return s > 0; }; o.u = 'cm'; }
    if (v.tipo === 'tiro') { o.inc = 't = tiempo (s)'; o.cons = 'p = ' + p + ' m/s (velocidad inicial), 5 ≈ g/2 y q = ' + q + ' m (altura)'; o.rel = C('par', p) + 't - 5t^2 = ' + C('par', q); o.des = [P(-5, p, -q, 't') + ' = 0', P(5, -p, q, 't') + ' = 0\\quad(\\text{multiplicando por } -1)']; o.abc = [5, -p, q]; o.ok = function (s) { return s > 0; }; o.u = 's'; o.v = 't'; }
    var g = o.abc.reduce(function (m, k) { return X.gcd(m, k); }, 0); if (g > 1) { o.abc = o.abc.map(function (k) { return k / g; }); o.des.push(P(o.abc[0], o.abc[1], o.abc[2], o.v) + ' = 0\\quad(\\text{dividiendo entre } ' + g + ')'); }
    o.raiz = X.raices(o.abc[0], o.abc[1], o.abc[2]); return o;
  }
  function croquis(svg, o) {
    var G = X.geo(svg, 640, 240);
    if (o.tipo === 'rect') { G.poly([[200, 50], [460, 50], [460, 190], [200, 190]], { col: X.COL.x }); G.txt([330, 40], 'x + ' + o.p); G.txt([190, 125], 'x', { anchor: 'end', col: X.COL.x }); G.txt([330, 128], 'Área = ' + o.q + ' m²'); }
    else if (o.tipo === 'cons' || o.tipo === 'suma') { [0, 1].forEach(function (i) { G.poly([[180 + i * 170, 70], [290 + i * 170, 70], [290 + i * 170, 150], [180 + i * 170, 150]], { col: i ? X.COL.par : X.COL.x }); }); G.txt([235, 117], 'x', { col: X.COL.x }); G.txt([405, 117], o.tipo === 'cons' ? 'x + 1' : o.p + ' − x', { col: X.COL.par }); G.txt([320, 117], '×'); G.txt([320, 200], o.tipo === 'cons' ? 'producto = ' + o.p : 'suma = ' + o.p + ', producto = ' + o.q); }
    else if (o.tipo === 'marco') { G.poly([[180, 30], [460, 30], [460, 210], [180, 210]], { col: X.COL.par, fill: 'rgba(239,108,0,.2)' }); G.poly([[215, 65], [425, 65], [425, 175], [215, 175]], { col: X.COL.x, fill: '#fff' }); G.txt([320, 125], o.p + ' × ' + o.q + ' cm'); G.txt([197, 125], 'x', { col: X.COL.sol }); G.txt([320, 52], 'x', { col: X.COL.sol }); G.txt([320, 228], 'Área total = ' + o.r + ' cm²'); }
    else { var Cc = X.cart(svg, { W: 640, H: 240, x0: -0.3, x1: Math.max(o.p / 5, 1) * 1.08, y0: -2, y1: Math.max(o.p * o.p / 20, o.q) * 1.2 + 2, xn: 't', yn: 'h' }); var pth = Cc.plot(function (t) { return o.p * t - 5 * t * t; }, { from: 0, to: o.p / 5, col: X.COL.y }); X.animatePath(pth, 1200); Cc.hline(o.q, { col: X.COL.par }); Cc.txt(0.15 * o.p / 5, o.q, 'h = ' + o.q, { dy: -6, anchor: 'start' }); }
  }
  function ejPlantea() {
    X.ejemplo({
      raiz: '#ej-plantea', id: 'MAT2-U1-T01-EJ01', propuesta: { tipo: 'rect', p: '3', q: '40', r: '0' },
      validar: function (v) {
        var p = +v.p, q = +v.q, r = +v.r; if ([v.p, v.q, v.r].some(function (s) { return s.trim() === '' || !Number.isInteger(+s); })) return 'Escribe números enteros en p, q y r.';
        if (v.tipo === 'rect' && (p <= 0 || q <= 0)) return '<b>Restricción:</b> la diferencia y el área deben ser positivas.';
        if (v.tipo === 'cons' && p <= 0) return '<b>Restricción:</b> usa un producto positivo.';
        if (v.tipo === 'marco' && (p <= 0 || q <= 0 || r <= p * q)) return '<b>Restricción:</b> el área total debe ser mayor que el área de la foto (' + p * q + ' cm²).';
        if (v.tipo === 'tiro' && (p <= 0 || q < 0)) return '<b>Restricción:</b> la velocidad debe ser positiva y la altura no negativa.';
        if (Math.abs(p) > 2000 || Math.abs(q) > 100000 || Math.abs(r) > 100000) return 'Usa números más pequeños.';
        return null;
      },
      preparar: datos,
      resumen: function (o) { return MD(C('sol', P(o.abc[0], o.abc[1], o.abc[2], o.v) + ' = 0') + '\\qquad ' + C('par', 'a = ' + o.abc[0] + ',\\ b = ' + o.abc[1] + ',\\ c = ' + o.abc[2])); },
      pasos: function (o) {
        var r = o.raiz, v = o.v || 'x', S = [['Incógnita', M(C('x', o.inc.split(' = ')[0])) + ' = ' + o.inc.split(' = ').slice(1).join(' = ')], ['Constantes (datos)', o.cons], ['Relación entre datos e incógnita', MD(o.rel)]];
        o.des.forEach(function (d, i) { S.push([i === 0 ? 'Desarrolla (propiedad distributiva)' : 'Iguala a cero (inverso aditivo)', MD(d)]); });
        S.push(['Identifica a, b, c', M(C('par', 'a = ' + o.abc[0]) + ',\\quad ' + C('par', 'b = ' + o.abc[1]) + ',\\quad ' + C('par', 'c = ' + o.abc[2]))]);
        if (r.tipo === 'complejas') S.push(['¿Tiene solución?', '<div class="tarjeta tarjeta--alerta">' + M('b^2 - 4ac = ' + r.D + ' < 0') + ': no hay solución real; con esos datos la situación es imposible.</div>']);
        else { var ss = r.tipo === 'doble' ? [r.x1] : [r.x1, r.x2], val = ss.filter(o.ok);
          S.push(['Soluciones (se resolverán en 1.2 y 1.3)', M(v + '_1 = ' + (r.exacta ? r.t1 : X.fmt(r.x1, 4)) + (r.tipo === 'doble' ? '' : ',\\quad ' + v + '_2 = ' + (r.exacta ? r.t2 : X.fmt(r.x2, 4))))]);
          S.push(['Interpreta', '<div class="tarjeta tarjeta--' + (val.length ? 'ej' : 'alerta') + '">' + (val.length ? 'Tiene sentido: ' + val.map(function (s) { return M(C('sol', v + ' = ' + X.fmt(s, 3))) + (o.u ? ' ' + o.u : ''); }).join(' y ') + (val.length < ss.length ? '. Se descarta la otra porque ' + (o.tipo === 'cons' ? 'no es entera.' : 'es negativa.') : '.') + (o.tipo === 'tiro' && val.length === 2 ? ' (sube y luego baja).' : '') : 'Ninguna solución cumple las condiciones del problema.') + '</div>']); }
        return S;
      },
      dibujar: function (o, i, raiz) { if (i <= 0) croquis($('svg.mx-fig', raiz), o); }
    });
  }

  function tipos() { X.porTipo('#ej-plantea', { rect: { p: '3', q: '40', r: '0' }, cons: { p: '156', q: '0', r: '0' }, suma: { p: '17', q: '72', r: '0' }, marco: { p: '20', q: '30', r: '704' }, tiro: { p: '25', q: '30', r: '0' } }); }

  var gens = [
    function () { var a = R.pick([2, 3, 4, 5]), b = R.int(-9, 9) || 4, c = R.int(-12, 12) || -3, k = R.int(1, 4);
      return { enun: 'Escribe ' + M((a + k) + 'x^2' + X.term(b, 'x') + ' = ' + k + 'x^2' + X.term(-c, '')) + ' en la forma ' + M('ax^2 + bx + c = 0') + ' y da ' + M('a, b, c') + '.', campos: [{ et: 'a', v: a }, { et: 'b', v: b }, { et: 'c', v: c }],
        resp: [['Pasa todo al lado izquierdo', 'Resta ' + M(k + 'x^2') + ', suma o resta los demás términos.'], ['Forma general', M(P(a, b, c) + ' = 0') + ' → ' + M(C('sol', 'a = ' + a + ',\\ b = ' + b + ',\\ c = ' + c))]] }; },
    function () { var w = R.int(4, 15), d = R.int(2, 9), A = w * (w + d), ok = 'x(x + ' + d + ') = ' + A;
      return X.opcion('El largo de un rectángulo mide ' + d + ' cm más que el ancho ' + M('x') + ' y su área es ' + A + ' cm². ¿Qué ecuación lo modela?', M(ok), [M(ok), M('x + (x + ' + d + ') = ' + A), M('2x + 2(x + ' + d + ') = ' + A), M('x^2 + ' + d + ' = ' + A)], [['Relación', 'Área = largo × ancho: ' + M(ok) + ', es decir ' + M(P(1, d, -A) + ' = 0') + '.'], ['Solución', M('x = ' + w) + ' cm (la otra, ' + (-w - d) + ', es negativa).']]); },
    function () { var n = R.int(5, 25), p = n * (n + 1);
      return { enun: 'El producto de dos enteros positivos consecutivos es ' + p + '. Plantea la ecuación y da el menor de ellos.', campos: [{ et: 'Menor', v: n }],
        resp: [['Plantea', M('x(x + 1) = ' + p + '\\Rightarrow ' + P(1, 1, -p) + ' = 0')], ['Resuelve', M('(x - ' + n + ')(x + ' + (n + 1) + ') = 0')], ['Interpreta', 'Positivo: ' + M(C('sol', 'x = ' + n)) + '.']] }; },
    function () { var T = R.pick([['(x + 2)^2 = x^2 + 3', 'No: se reduce a lineal', '4x + 1 = 0'], ['x(x - 3) = 10', 'Sí, es cuadrática', 'x^2 - 3x - 10 = 0'], ['(2x - 1)^2 = 4x^2', 'No: se reduce a lineal', '-4x + 1 = 0'], ['x^2 + 1 = (x - 1)(x + 2)', 'No: se reduce a lineal', '-x + 3 = 0'], ['(x + 1)(x - 1) = 3x', 'Sí, es cuadrática', 'x^2 - 3x - 1 = 0']]);
      return X.opcion('¿La ecuación ' + M(T[0]) + ' es cuadrática?', T[1], ['Sí, es cuadrática', 'No: se reduce a lineal'], [['Desarrolla y simplifica', M(T[2])], ['Criterio', 'Es cuadrática solo si después de simplificar queda ' + M('a \\neq 0') + '.']]); },
    function () { var v = R.pick([20, 25, 30]), H = R.pick([15, 20, 25]), ok = '5t^2 - ' + v + 't + ' + H + ' = 0';
      return X.opcion('Una pelota se lanza hacia arriba con ' + M('h = ' + v + 't - 5t^2') + ' (m, s). ¿Qué ecuación da los instantes en que está a ' + H + ' m?', M(ok), [M(ok), M('5t^2 - ' + v + 't = 0'), M(v + 't - 5t^2 = 0'), M('5t^2 + ' + v + 't + ' + H + ' = 0')], [['Iguala la altura', M(v + 't - 5t^2 = ' + H)], ['Ordena', M('-5t^2 + ' + v + 't - ' + H + ' = 0') + ' y multiplica por −1: ' + M(ok) + '.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labRect, tipos, ejPlantea, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  });
})();
