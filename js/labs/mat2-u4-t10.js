/* LABORATORIOS · MAT2-U4-T10 (4.10 Teorema de Tales) · Aprendizajes 15 y 16.
   Paralelas que cortan transversales (lab), aplicación del teorema (EJ), recíproco con segmento móvil (animación) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, V2 = X.V2;

  function figTales(G, y1, y2, y3, t1, t2, etq) {
    /* transversales que salen de O hacia abajo con pendientes t1, t2 */
    var O = [140, 20], pt = function (t, y) { return [O[0] + t * (y - O[1]), y]; }, P = [[pt(t1, y1), pt(t2, y1)], [pt(t1, y2), pt(t2, y2)], [pt(t1, y3), pt(t2, y3)]];
    [y1, y2, y3].forEach(function (y, i) { G.seg([20, y], [620, y], { w: 2, col: '#64748b' }); G.txt([612, y - 6], 'ℓ' + '₁₂₃'[i], { anchor: 'end', col: '#64748b' }); });
    G.seg(O, pt(t1, 300), { col: X.COL.x, w: 2.5 }); G.seg(O, pt(t2, 300), { col: X.COL.y, w: 2.5 });
    G.seg(P[0][0], P[1][0], { col: X.COL.x, w: 6 }); G.seg(P[1][0], P[2][0], { col: X.COL.par, w: 6 }); G.seg(P[0][1], P[1][1], { col: X.COL.x, w: 6 }); G.seg(P[1][1], P[2][1], { col: X.COL.par, w: 6 });
    ['A', 'B', 'C'].forEach(function (l, i) { G.pt(P[i][0], l, { dx: -16, dy: -6 }); G.pt(P[i][1], l + "'", { dy: -6 }); });
    if (etq) { G.cota(P[0][0], P[1][0], etq[0], { d: 18 }); G.cota(P[1][0], P[2][0], etq[1], { d: 18 }); G.cota(P[0][1], P[1][1], etq[2], { d: -18 }); G.cota(P[1][1], P[2][1], etq[3], { d: -18 }); }
    return P;
  }

  function labTales() {
    var raiz = $('#lab-tales'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['y2', 'Posición de ℓ₂', 110, 210, 1, 150], ['y3', 'Posición de ℓ₃', 220, 300, 1, 270], ['t', 'Abertura de la 2.ª transversal', 0.6, 1.6, 0.05, 1.3]], function (v) {
      var G = X.geo(svg, 640, 320), P = figTales(G, 70, v.y2, v.y3, 0.15, v.t), d = V2.dist, AB = d(P[0][0], P[1][0]), BC = d(P[1][0], P[2][0]), A2 = d(P[0][1], P[1][1]), B2 = d(P[1][1], P[2][1]);
      res.innerHTML = '<p class="mb-0">' + M('\\dfrac{AB}{BC} = \\dfrac{' + f(AB / 20, 2) + '}{' + f(BC / 20, 2) + '} = ' + f(AB / BC, 3)) + ' &nbsp; y &nbsp; ' + M("\\dfrac{A'B'}{B'C'} = \\dfrac{" + f(A2 / 20, 2) + '}{' + f(B2 / 20, 2) + '} = ' + f(A2 / B2, 3)) + '. Por más que cambies la posición de las paralelas o la abertura, los cocientes coinciden: <b>teorema de Tales</b>.</p>'; Util.tex(res);
    });
  }

  function ejTales() {
    X.ejemplo({
      raiz: '#ej-tales', id: 'MAT2-U4-T10-EJ01', propuesta: { ab: '4', bc: '6', ab2: '5' },
      validar: function (v) { var n = [v.ab, v.bc, v.ab2].map(X.parseNum); if (n.some(function (z) { return z === null || z <= 0; })) return 'Escribe longitudes positivas.'; return null; },
      preparar: function (v) { var a = X.parseNum(v.ab), b = X.parseNum(v.bc), c = X.parseNum(v.ab2); return { a: a, b: b, c: c, x: c * b / a }; },
      resumen: function (o) { return MD(C('sol', "B'C' = " + f(o.x, 4))); },
      pasos: function (o) { return [['Teorema de Tales', MD("\\dfrac{AB}{BC} = \\dfrac{A'B'}{B'C'}")], ['Sustituye', MD('\\dfrac{' + f(o.a) + '}{' + f(o.b) + '} = \\dfrac{' + f(o.c) + "}{B'C'}")], ['Producto cruzado', MD(f(o.a) + "\\cdot B'C' = " + f(o.b) + '\\cdot ' + f(o.c) + ' = ' + f(o.b * o.c, 4))], ['Despeja', MD("B'C' = \\dfrac{" + f(o.b * o.c, 4) + '}{' + f(o.a) + '} = ' + C('sol', f(o.x, 4)))]]; },
      dibujar: function (o, i, raiz) { var G = X.geo($('svg.mx-fig', raiz), 640, 260), tot = o.a + o.b, s = 180 / tot, y1 = 50, y2 = y1 + o.a * s * 0.99, y3 = y1 + tot * s * 0.99;
        figTales(G, y1, y2, y3, 0.15, 1.3 * Math.min(1, 1), ['AB = ' + f(o.a), 'BC = ' + f(o.b), "A'B' = " + f(o.c), i < 0 || i >= 3 ? "B'C' = " + f(o.x, 3) : "B'C' = ?"]); }
    });
  }

  function labRec() {
    var raiz = $('#lab-rec'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), tD = 0.4, tE = 0.6, an = null;
    function draw() {
      var G = X.geo(svg, 640, 300), A = [320, 30], B = [120, 270], Cp = [560, 270], D = V2.lerp(A, B, tD), E = V2.lerp(A, Cp, tE), ok = Math.abs(tD - tE) < 0.006;
      G.poly([A, B, Cp], { col: '#1f2937', fill: 'rgba(148,163,184,.1)' }); G.seg(D, E, { col: ok ? X.COL.sol : X.COL.par, w: 4 }); if (ok) G.line(D, E, { col: X.COL.sol, w: 1, dash: '4 4' });
      G.pt(A, 'A'); G.pt(B, 'B', { dx: -16, dy: 18 }); G.pt(Cp, 'C', { dy: 18 }); G.pt(D, 'D', { dx: -16 }); G.pt(E, 'E');
      var r1 = tD / (1 - tD), r2 = tE / (1 - tE);
      res.innerHTML = '<p class="mb-0 tarjeta tarjeta--' + (ok ? 'ej' : 'ctx') + '">' + M('\\dfrac{AD}{DB} = ' + f(r1, 3)) + ', ' + M('\\dfrac{AE}{EC} = ' + f(r2, 3)) + '. ' + (ok ? '¡Iguales! Por el <b>recíproco de Tales</b>, ' + M('DE\\parallel BC') + '.' : 'Distintos: DE <b>no</b> es paralela a BC.') + '</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['d', 'Posición de D en AB (fracción)', 0.1, 0.9, 0.01, 0.4], ['e', 'Posición de E en AC (fracción)', 0.1, 0.9, 0.01, 0.6]], function (v) { if (an) an.stop(); tD = v.d; tE = v.e; draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); var e0 = tE; an = X.anima(3000, function (t) { tE = e0 + (tD - e0) * X.suave(t); if (t >= 1) tE = tD; draw(); }); });
  }

  var gens = [
    function () { var a = R.int(2, 8), b = R.int(2, 8), k = R.pick([1.5, 2, 2.5, 3]); return { enun: 'Tres paralelas cortan dos transversales. En una, ' + M('AB = ' + a) + ' y ' + M('BC = ' + b) + '; en la otra, ' + M("A'B' = " + a * k) + '. ¿Cuánto mide ' + M("B'C'") + '?', campos: [{ et: "B'C'", v: b * k }], resp: [['Tales', M("\\tfrac{" + a + '}{' + b + "} = \\tfrac{" + a * k + "}{B'C'}")], ['Resultado', M(C('sol', b * k))]] }; },
    function () { var AD = R.int(2, 6), DB = R.int(2, 6), AE = R.int(2, 6); return { enun: 'En △ABC, ' + M('DE\\parallel BC') + ' con D en AB y E en AC. Si ' + M('AD = ' + AD) + ', ' + M('DB = ' + DB) + ' y ' + M('AE = ' + AE) + ', ¿cuánto mide EC?', campos: [{ et: 'EC', v: AE * DB / AD, tol: 0.01 }], resp: [['Tales en el triángulo', M('\\tfrac{AD}{DB} = \\tfrac{AE}{EC}')], ['EC', M('\\tfrac{' + AE + '\\cdot ' + DB + '}{' + AD + '} = ' + C('sol', f(AE * DB / AD, 3)))]] }; },
    function () { var a = R.int(2, 5), b = R.int(2, 5), k = R.pick([2, 3]), ok = R.pick([true, false]), c = a * k, d = ok ? b * k : b * k + 1; return X.opcion('En △ABC, ' + M('AD = ' + a + ',\\ DB = ' + b + ',\\ AE = ' + c + ',\\ EC = ' + d) + '. ¿Es ' + M('DE\\parallel BC') + '?', ok ? 'Sí' : 'No', ['Sí', 'No'], [['Recíproco', M('\\tfrac{' + a + '}{' + b + '} = ' + f(a / b, 3) + ',\\ \\tfrac{' + c + '}{' + d + '} = ' + f(c / d, 3))]]); },
    function () { return X.opcion('¿Qué criterio de semejanza se usa para deducir el teorema de Tales en un triángulo?', 'AA', ['AA', 'LLL', 'LAL', 'Ninguno'], [['Razón', 'El ángulo en A es común y los ángulos en D y B son correspondientes entre paralelas.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labTales, ejTales, labRec, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
