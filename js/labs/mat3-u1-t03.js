/* LABORATORIOS · MAT3-U1-T03 (1.3 Solución de problemas de aplicación) · Aprendizaje 5.
   Elevación / depresión (animación), experimento de Eratóstenes (lab), seis tipos de problema (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, T = X.T;

  function labElev() {
    var raiz = $('#lab-elev'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), modo = 'elev', v = { d: 40, a: 35 }, an = null;
    function draw(t) {
      var G = X.geo(svg, 640, 320), e = X.suave(t == null ? 1 : t), base = 290, s = Math.min(9, 420 / v.d), x0 = 80, h = v.d * T.tan(v.a);
      var sy = Math.min(1, 240 / (h * s)) * s; G.seg([20, base], [620, base], { col: '#64748b', w: 2 });
      if (modo === 'elev') {
        var O = [x0, base - 12], Tb = [x0 + v.d * s, base], Tt = [x0 + v.d * s, base - h * sy];
        G.poly([[Tb[0] - 14, base], [Tb[0] + 14, base], [Tt[0] + 14, Tt[1]], [Tt[0] - 14, Tt[1]]], { col: '#475569', fill: 'rgba(148,163,184,.5)', w: 1.5 });
        G.pt(O, 'observador', { dy: 22 }); G.seg(O, [Tb[0], O[1]], { col: '#94a3b8', dash: '6 4', w: 1.6 });
        var P = X.V2.lerp(O, Tt, e); G.seg(O, P, { col: X.COL.sol, w: 3 }); if (e > 0.5) G.ang(O, [Tb[0], O[1]], Tt, { label: v.a + '°', col: X.COL.par, r: 46 });
        G.cota([O[0], base], Tb, 'd = ' + f(v.d, 1) + ' m', { d: 18 }); if (e > 0.95) G.txt([Tt[0] + 24, (Tt[1] + O[1]) / 2], 'h ≈ ' + f(h, 2) + ' m', { anchor: 'start', col: X.COL.sol });
        res.innerHTML = '<p class="mb-0">Ángulo de <b>elevación</b> (se mira hacia arriba desde la horizontal): ' + M('h = d\\tan\\alpha = ' + f(v.d, 1) + '\\tan ' + v.a + '^\\circ \\approx ' + f(h, 2)) + ' m (más la estatura del observador si se mide desde el piso).</p>';
      } else {
        var Hc = Math.min(h, 1e6), top = [x0, base - Hc * sy], B = [x0 + v.d * s, base];
        G.poly([[x0 - 40, base], [x0 + 6, base], [x0 + 6, top[1]], [x0 - 40, top[1]]], { col: '#78350f', fill: 'rgba(180,83,9,.35)', w: 1.5 });
        G.pt(top, 'observador', { dy: -10 }); G.seg(top, [B[0] + 30, top[1]], { col: '#94a3b8', dash: '6 4', w: 1.6 });
        var Q2 = X.V2.lerp(top, B, e); G.seg(top, Q2, { col: X.COL.sol, w: 3 }); if (e > 0.5) G.ang(top, [B[0], top[1]], B, { label: v.a + '°', col: X.COL.par, r: 52 });
        G.pt(B, 'barco', { dy: 20 }); G.cota([x0, base], B, 'd = ' + f(v.d, 1) + ' m', { d: 18 }); G.txt([x0 - 50, (top[1] + base) / 2], 'h ≈ ' + f(h, 2), { anchor: 'end', col: X.COL.sol });
        res.innerHTML = '<p class="mb-0">Ángulo de <b>depresión</b> (se mira hacia abajo desde la horizontal). Es igual al ángulo de elevación desde el barco (alternos internos entre paralelas), por eso ' + M('\\tan\\beta = \\tfrac{h}{d}') + ': con ' + M('h \\approx ' + f(h, 2)) + ' m el barco está a ' + M('d = \\tfrac{h}{\\tan\\beta} = ' + f(v.d, 1)) + ' m.</p>';
      }
      Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['d', 'Distancia horizontal d (m)', 10, 100, 1, 40], ['a', 'Ángulo (°)', 5, 70, 1, 35]], function (o) { v = o; if (an) an.stop(); draw(1); });
    $('[data-accion="elev"]', raiz).addEventListener('click', function () { modo = 'elev'; if (an) an.stop(); an = X.anima(1600, draw); });
    $('[data-accion="dep"]', raiz).addEventListener('click', function () { modo = 'dep'; if (an) an.stop(); an = X.anima(1600, draw); });
  }

  function labErat() {
    var raiz = $('#lab-erat'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['a', 'Ángulo de la sombra en Alejandría (°)', 1, 15, 0.1, 7.2], ['d', 'Distancia Siena–Alejandría (estadios)', 1000, 10000, 100, 5000]], function (v) {
      var G = X.geo(svg, 640, 320), O = [220, 170], r = 130, th = T.rad(v.a * 2.2), S = [O[0] + r, O[1]], A = [O[0] + r * Math.cos(-th), O[1] + r * Math.sin(-th)];
      G.circ(O, r, { col: X.COL.x, w: 2.5, fill: 'rgba(21,101,192,.08)' });
      for (var i = -2; i <= 3; i++) { var y = O[1] - 160 + i * 34; G.seg([630, y], [O[0] + 150, y], { col: '#f59e0b', w: 1.6 }); }
      G.seg(O, [O[0] + 220, O[1]], { col: '#94a3b8', dash: '5 4', w: 1.5 }); G.seg(O, X.V2.add(O, X.V2.mul(X.V2.sub(A, O), 1.55)), { col: '#94a3b8', dash: '5 4', w: 1.5 });
      G.seg(A, [A[0] + 60, A[1]], { col: '#f59e0b', w: 2.5 }); G.ang(A, [A[0] + 60, A[1]], X.V2.add(A, X.V2.mul(X.V2.sub(A, O), 0.45)), { label: f(v.a, 1) + '°', col: X.COL.par, r: 26, lr: 14 });
      G.ang(O, S, A, { label: f(v.a, 1) + '°', col: X.COL.sol, r: 34 }); G.pt(S, 'Siena', { dy: 18 }); G.pt(A, 'Alejandría', { dy: -10 }); G.pt(O, 'centro', { dy: 18 });
      G.path(X.V2.arcPath(O, r, -th, 0), { col: X.COL.sol, w: 5 }); G.txt([470, 40], 'rayos del Sol (paralelos)', { col: '#b45309' });
      var L = v.d * 360 / v.a; res.innerHTML = '<p class="mb-0">Por ser paralelos los rayos, el ángulo de la sombra es igual al ángulo central (correspondientes). El arco es a la circunferencia como el ángulo a 360°: ' +
        M('L = ' + f(v.d) + '\\cdot\\dfrac{360^\\circ}{' + f(v.a, 1) + '^\\circ} \\approx ' + f(L, 0)) + ' estadios. Con los datos de Eratóstenes (7.2°, 5000) resultan 250 000 estadios.</p>'; Util.tex(res);
    });
  }

  var MAPA = { elev: { p: '40', q: '35', r: '0' }, dep: { p: '60', q: '12', r: '0' }, inac: { p: '200', q: '25', r: '40' }, pol: { p: '6', q: '6', r: '0' }, fza: { p: '500', q: '30', r: '0' }, somb: { p: '1.6', q: '2.3', r: '0' } };
  function ejApl() {
    X.ejemplo({
      raiz: '#ej-apl', id: 'MAT3-U1-T03-EJ01', propuesta: { tipo: 'elev', p: '40', q: '35', r: '0' },
      validar: function (v) { var o = X.nums(v, ['p', 'q', 'r']); if (!o) return 'Escribe números en p, q y r.'; if (o.p <= 0 || o.q <= 0) return 'Usa valores positivos.';
        if (['elev', 'dep', 'inac'].indexOf(v.tipo) >= 0 && o.q >= 90) return '<b>Restricción:</b> el ángulo debe ser agudo (menor que 90°).';
        if (v.tipo === 'inac' && !(o.r > o.q && o.r < 90)) return '<b>Restricción:</b> el ángulo r (desde el punto más cercano) debe ser mayor que q y menor que 90°.';
        if (v.tipo === 'pol' && (!Number.isInteger(o.p) || o.p < 3)) return '<b>Restricción:</b> un polígono tiene al menos 3 lados (entero).'; return null; },
      preparar: function (v) { var o = X.nums(v, ['p', 'q', 'r']); o.tipo = v.tipo; return o; },
      resumen: function (o) { var r = { elev: 'h \\approx ' + f(o.p * T.tan(o.q), 2) + '\\text{ m}', dep: 'd \\approx ' + f(o.p / T.tan(o.q), 2) + '\\text{ m}', inac: 'h \\approx ' + f(o.p / (1 / T.tan(o.q) - 1 / T.tan(o.r)), 2) + '\\text{ m}',
        pol: '\\text{Área} \\approx ' + f(o.p * o.q * o.q / (4 * T.tan(180 / o.p)), 3), fza: 'F_x \\approx ' + f(o.p * T.cos(o.q), 2) + ',\\ F_y \\approx ' + f(o.p * T.sen(o.q), 2), somb: '\\alpha \\approx ' + X.gtex(T.atan(o.p / o.q)) }[o.tipo]; return MD(C('sol', r)); },
      pasos: function (o) {
        var p = f(o.p), q = f(o.q);
        if (o.tipo === 'elev') return [['Dibuja y nombra', 'Cateto adyacente ' + M('d = ' + p) + ', cateto opuesto ' + M('h') + ' (incógnita), ángulo ' + M(q + '^\\circ') + '.'], ['¿Qué razón une op y ady?', M('\\tan ' + q + '^\\circ = \\dfrac{h}{' + p + '}')], ['Despeja', M('h = ' + p + '\\tan ' + q + '^\\circ \\approx ' + p + '(' + f(T.tan(o.q), 4) + ') \\approx ' + f(o.p * T.tan(o.q), 2))], ['Interpreta', 'Altura ≈ ' + f(o.p * T.tan(o.q), 2) + ' m sobre el nivel de los ojos del observador.']];
        if (o.tipo === 'dep') return [['Ángulo de depresión = de elevación', 'Por alternos internos, desde el objeto se ve al observador con ' + M(q + '^\\circ') + '.'], ['Tangente', M('\\tan ' + q + '^\\circ = \\dfrac{' + p + '}{d}')], ['Despeja', M('d = \\dfrac{' + p + '}{\\tan ' + q + '^\\circ} \\approx \\dfrac{' + p + '}{' + f(T.tan(o.q), 4) + '} \\approx ' + f(o.p / T.tan(o.q), 2))], ['Interpreta', 'Distancia horizontal ≈ ' + f(o.p / T.tan(o.q), 2) + ' m.']];
        if (o.tipo === 'inac') { var ca = 1 / T.tan(o.q), cb = 1 / T.tan(o.r), h = o.p / (ca - cb);
          return [['Plantea dos triángulos', 'Sea ' + M('x') + ' la distancia del punto cercano a la base: ' + M('h = x\\tan ' + f(o.r) + '^\\circ') + ' y ' + M('h = (x + ' + p + ')\\tan ' + q + '^\\circ') + '.'], ['Escribe x con cotangentes', M('x = h\\cot ' + f(o.r) + '^\\circ,\\quad x + ' + p + ' = h\\cot ' + q + '^\\circ')],
            ['Resta', M(p + ' = h(\\cot ' + q + '^\\circ - \\cot ' + f(o.r) + '^\\circ)')], ['Despeja', M('h = \\dfrac{' + p + '}{' + f(ca, 4) + ' - ' + f(cb, 4) + '} \\approx ' + f(h, 2))], ['Distancia a la base', M('x = h\\cot ' + f(o.r) + '^\\circ \\approx ' + f(h * cb, 2)) + ' m, sin haber llegado al pie.']]; }
        if (o.tipo === 'pol') { var ap = o.q / (2 * T.tan(180 / o.p)), P = o.p * o.q;
          return [['Ángulo central', M('\\dfrac{360^\\circ}{' + p + '} = ' + X.gtex(360 / o.p)) + '; la apotema lo divide en dos ángulos de ' + M(X.gtex(180 / o.p)) + '.'], ['Apotema (tangente)', M('\\tan ' + X.gtex(180 / o.p) + ' = \\dfrac{' + q + '/2}{ap} \\Rightarrow ap = \\dfrac{' + q + '}{2\\tan ' + X.gtex(180 / o.p) + '} \\approx ' + f(ap, 4))],
            ['Perímetro', M('P = ' + p + '\\cdot ' + q + ' = ' + f(P))], ['Área', M('\\text{Área} = \\dfrac{P\\cdot ap}{2} \\approx \\dfrac{' + f(P) + '\\cdot ' + f(ap, 4) + '}{2} \\approx ' + f(P * ap / 2, 3))]]; }
        if (o.tipo === 'fza') return [['La fuerza es la hipotenusa', 'Las componentes son los catetos sobre los ejes.'], ['Componente horizontal', M('F_x = ' + p + '\\cos ' + q + '^\\circ \\approx ' + f(o.p * T.cos(o.q), 2))], ['Componente vertical', M('F_y = ' + p + '\\operatorname{sen} ' + q + '^\\circ \\approx ' + f(o.p * T.sen(o.q), 2))], ['Comprobación', M('\\sqrt{F_x^2 + F_y^2} \\approx ' + f(Math.hypot(o.p * T.cos(o.q), o.p * T.sen(o.q)), 2)) + ' ✔']];
        return [['Catetos', 'El objeto (' + p + ' m) es el cateto opuesto al ángulo del Sol; la sombra (' + q + ' m), el adyacente.'], ['Tangente inversa', M('\\alpha = \\tan^{-1}\\!\\left(\\dfrac{' + p + '}{' + q + '}\\right) \\approx ' + X.gtex(T.atan(o.p / o.q)) + ' = ' + X.gmsTex(T.atan(o.p / o.q)))], ['Interpreta', 'Es el ángulo de elevación del Sol en ese momento.']];
      },
      dibujar: function (o, i, raiz) {
        var G = X.geo($('svg.mx-fig', raiz), 640, 280), b = 250;
        if (o.tipo === 'pol') { var n = o.p, c = [320, 140], rr = 110, pts = []; for (var k = 0; k < n; k++) { var a = -Math.PI / 2 + 2 * Math.PI * k / n; pts.push([c[0] + rr * Math.cos(a), c[1] + rr * Math.sin(a)]); }
          G.poly(pts, { col: X.COL.x, fill: 'rgba(21,101,192,.12)' }); var Mm = X.V2.mid(pts[0], pts[1]); G.seg(c, pts[0], { col: '#94a3b8', w: 1.5 }); G.seg(c, pts[1], { col: '#94a3b8', w: 1.5 }); G.seg(c, Mm, { col: X.COL.sol, w: 2.5 }); G.txt(X.V2.lerp(c, Mm, 0.5), 'ap', { col: X.COL.sol, dx: 12 }); G.cota(pts[0], pts[1], 'L = ' + f(o.q), { d: -14 }); return; }
        if (o.tipo === 'fza') { var O = [180, 230], L = 230, P = [O[0] + L * T.cos(o.q), O[1] - L * T.sen(o.q)]; G.seg(O, [P[0], O[1]], { col: X.COL.x, w: 4 }); G.seg([P[0], O[1]], P, { col: X.COL.y, w: 4, dash: '6 4' }); G.seg(O, P, { col: X.COL.sol, w: 5 });
          G.ang(O, [P[0], O[1]], P, { label: f(o.q) + '°', r: 40 }); G.txt([(O[0] + P[0]) / 2, O[1] + 20], 'Fx', { col: X.COL.x }); G.txt([P[0] + 20, (O[1] + P[1]) / 2], 'Fy', { col: X.COL.y }); G.txt(X.V2.mid(O, P), 'F = ' + f(o.p) + ' N', { dx: -40, col: X.COL.sol }); return; }
        if (o.tipo === 'inac') { var ca = 1 / T.tan(o.q), cb = 1 / T.tan(o.r), h = o.p / (ca - cb), x = h * cb, W = x + o.p, s = Math.min(480 / W, 200 / h), xa = 560 - W * s, Bp = [560, b], Tp = [560, b - h * s], P1 = [xa, b], P2 = [xa + o.p * s, b];
          G.seg([20, b], [620, b], { col: '#64748b' }); G.poly([[540, b], [600, b], Tp], { col: '#166534', fill: 'rgba(22,101,52,.25)' }); G.seg(P1, Tp, { col: X.COL.par, w: 2 }); G.seg(P2, Tp, { col: X.COL.x, w: 2 });
          G.ang(P1, Bp, Tp, { label: f(o.q) + '°', col: X.COL.par, r: 40 }); G.ang(P2, Bp, Tp, { label: f(o.r) + '°', col: X.COL.x, r: 30 }); G.cota(P1, P2, f(o.p) + ' m', { d: 18 }); G.seg(Bp, Tp, { col: X.COL.sol, w: 3, dash: '5 4' }); G.txt([566, (b + Tp[1]) / 2], i >= 3 || i < 0 ? 'h ≈ ' + f(h, 1) : 'h', { anchor: 'start', col: X.COL.sol }); return; }
        var ang = o.tipo === 'somb' ? T.atan(o.p / o.q) : o.q, ady = o.tipo === 'elev' ? o.p : o.tipo === 'dep' ? o.p / T.tan(o.q) : o.q, op = ady * T.tan(ang), s2 = Math.min(440 / ady, 200 / op), A = [100, b], B = [100 + ady * s2, b], Cc = [100 + ady * s2, b - op * s2];
        G.poly([A, B, Cc], { col: '#1f2937', fill: 'rgba(21,101,192,.1)' }); G.recto(B, A, Cc, { s: 12 }); G.ang(A, B, Cc, { label: f(ang, 2) + '°', col: X.COL.par, r: 40 });
        G.cota(A, B, (o.tipo === 'dep' && i < 2 ? 'd = ?' : f(ady, 2)), { d: 16, col: X.COL.y }); G.cota(B, Cc, (o.tipo === 'elev' && i < 2 ? 'h = ?' : f(op, 2)), { d: 20, col: X.COL.par });
      }
    });
    X.porTipo('#ej-apl', MAPA);
  }

  var gens = [
    function () { var d = R.int(15, 80), a = R.int(20, 60); return { enun: 'Desde ' + d + ' m de la base de un árbol se ve su copa con un ángulo de elevación de ' + a + '°. Calcula su altura (a décimos).', campos: [{ et: 'h (m)', v: d * T.tan(a), tol: 0.06 }], resp: [['Tangente', M('h = ' + d + '\\tan ' + a + '^\\circ \\approx ' + C('sol', f(d * T.tan(a), 1)))]] }; },
    function () { var h = R.int(20, 120), a = R.int(8, 40); return { enun: 'Desde un faro de ' + h + ' m se ve un barco con un ángulo de depresión de ' + a + '°. ¿A qué distancia horizontal está (a décimos)?', campos: [{ et: 'd (m)', v: h / T.tan(a), tol: 0.06 }], resp: [['Depresión = elevación', M('d = \\dfrac{' + h + '}{\\tan ' + a + '^\\circ} \\approx ' + C('sol', f(h / T.tan(a), 1)))]] }; },
    function () { var h = R.pick([1.5, 1.8, 2, 3]), s = R.pick([1.5, 2, 2.5, 3.2, 4]); return { enun: 'Un poste de ' + h + ' m proyecta una sombra de ' + s + ' m. ¿Cuál es el ángulo de elevación del Sol (a décimos de grado)?', campos: [{ et: 'α (°)', v: T.atan(h / s), tol: 0.06 }], resp: [['Tangente inversa', M('\\alpha = \\tan^{-1}(' + h + '/' + s + ') \\approx ' + C('sol', f(T.atan(h / s), 1) + '^\\circ'))]] }; },
    function () { var n = R.pick([5, 6, 8, 10]), L = R.int(2, 12), ap = L / (2 * T.tan(180 / n)); return { enun: 'Calcula el área de un polígono regular de ' + n + ' lados que miden ' + L + ' cm (a centésimos).', campos: [{ et: 'Área (cm²)', v: n * L * ap / 2, tol: 0.02 }], resp: [['Apotema', M('ap = \\dfrac{' + L + '}{2\\tan(' + f(180 / n, 2) + '^\\circ)} \\approx ' + f(ap, 4))], ['Área', M('\\dfrac{' + n * L + '\\cdot ' + f(ap, 4) + '}{2} \\approx ' + C('sol', f(n * L * ap / 2, 2)))]] }; },
    function () { var F = R.int(10, 90) * 10, a = R.int(15, 75); return { enun: 'Una cuerda jala un objeto con ' + F + ' N formando ' + a + '° con el piso. Calcula las componentes horizontal y vertical (a décimos).', campos: [{ et: 'Fx', v: F * T.cos(a), tol: 0.06 }, { et: 'Fy', v: F * T.sen(a), tol: 0.06 }], resp: [['Coseno y seno', M('F_x = ' + F + '\\cos ' + a + '^\\circ \\approx ' + f(F * T.cos(a), 1) + ',\\ F_y = ' + F + '\\operatorname{sen}' + a + '^\\circ \\approx ' + f(F * T.sen(a), 1))]] }; },
    function () { var a = R.pick([5, 6, 7.2, 8]), d = R.pick([4000, 5000, 6000]); return { enun: 'Repite el razonamiento de Eratóstenes con un ángulo de ' + a + '° y una distancia de ' + d + ' estadios. ¿Qué circunferencia terrestre obtienes?', campos: [{ et: 'L (estadios)', v: d * 360 / a, tol: 1 }], resp: [['Proporción', M('\\dfrac{' + d + '}{L} = \\dfrac{' + a + '}{360} \\Rightarrow L = ' + C('sol', f(d * 360 / a, 0)))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labElev, labErat, ejApl, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
