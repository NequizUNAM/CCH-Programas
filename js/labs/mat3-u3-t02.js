/* LABORATORIOS · MAT3-U3-T02 (3.2 Ángulo entre dos rectas en términos de sus pendientes) · Aprendizaje 2.
   Dos rectas con sus inclinaciones y traslado animado del origen al punto de corte (lab), θ a partir de m₁ y m₂ (EJ),
   ángulos interiores de un triángulo con pendientes (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, T = X.T, Q = X.Q;

  function arco(Cc, c, r, a1, a2, col, w) { return X.curva(Cc, function (t) { return c[0] + r * Math.cos(t); }, function (t) { return c[1] + r * Math.sin(t); }, T.rad(a1), T.rad(a2), { col: col, w: w || 2.5, n: 60 }); }
  function mTex(a) { return Math.abs(a - 90) < 1e-9 ? '\\text{no definida}' : f(T.tan(a), 3); }

  function labAng() {
    var raiz = $('#lab-ang'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), v = { a1: 27, a2: 72 }, an = null, I = [2, 2];
    function draw(t) {
      var Cc = X.cart(svg, { W: 640, H: 380, x0: -7, x1: 9, y0: -2.5, y1: 7, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true }); X.recorta(Cc);
      var e = t == null ? 0 : X.suave(t), yh = I[1] * e, lines = [[v.a1, X.COL.x, 'ℓ₁'], [v.a2, X.COL.y, 'ℓ₂']];
      lines.forEach(function (L) { var u = [T.cos(L[0]), T.sen(L[0])]; Cc.seg(I[0] - 20 * u[0], I[1] - 20 * u[1], I[0] + 20 * u[0], I[1] + 20 * u[1], { col: L[1], w: 3 }); Cc.txt(I[0] + 4.2 * u[0], I[1] + 4.2 * u[1], L[2], { dx: 14, col: L[1] }); });
      if (e > 0) { Cc.seg(-7, yh, 9, yh, { col: X.COL.par, w: 1.8, dash: '7 5' }); Cc.seg(I[0] * e, -2.5, I[0] * e, 7, { col: X.COL.par, w: 1.4, dash: '7 5' }); Cc.txt(8.4, yh, "x'", { dy: -8, col: X.COL.par }); Cc.pt(I[0] * e, yh, { col: X.COL.par, r: 4, label: "O'", dx: -24 }); }
      lines.forEach(function (L, j) { var a = L[0], cx = Math.abs(a) < 1e-9 ? null : I[0] + (yh - I[1]) / T.tan(a); if (Math.abs(a - 90) < 1e-9) cx = I[0];
        if (cx !== null && cx > -7 && cx < 9) { arco(Cc, [cx, yh], 0.7 + 0.45 * j, 0, a, L[1], 3); Cc.txt(cx + (1.25 + 0.45 * j) * T.cos(a / 2), yh + (1.25 + 0.45 * j) * T.sen(a / 2), 'α' + (j ? '₂' : '₁'), { col: L[1], dy: 5 }); } });
      var th = v.a2 - v.a1; if (th < 0) th += 180;
      if (e >= 0.999 || t == null) { arco(Cc, I, 2.3, v.a1, v.a2 > v.a1 ? v.a2 : v.a2 + 180, X.COL.sol, 4); var mid = v.a2 > v.a1 ? (v.a1 + v.a2) / 2 : (v.a1 + v.a2 + 180) / 2; Cc.txt(I[0] + 2.85 * T.cos(mid), I[1] + 2.85 * T.sen(mid), 'θ', { col: X.COL.sol, dy: 5 }); }
      Cc.pt(I[0], I[1], { col: '#002663', r: 5 });
      var m1 = T.tan(v.a1), m2 = T.tan(v.a2), den = 1 + m1 * m2, v90 = Math.abs(v.a1 - 90) < 1e-9 || Math.abs(v.a2 - 90) < 1e-9;
      res.innerHTML = '<p class="mb-1">' + M('\\theta = \\alpha_2 - \\alpha_1 = ' + v.a2 + '^\\circ - ' + v.a1 + '^\\circ' + (v.a2 < v.a1 ? ' + 180^\\circ' : '') + ' = ' + th + '^\\circ') + (e >= 0.999 ? ' — al trasladar el origen a ' + M("O'") + ', los dos ángulos de inclinación tienen el mismo vértice y ' + M('\\theta') + ' es su diferencia.' : '') + '</p>' +
        '<p class="mb-0">' + M('m_1 = ' + mTex(v.a1) + ',\\ m_2 = ' + mTex(v.a2)) + '. ' + (v90 ? 'Una recta es vertical: la fórmula con pendientes no se aplica; se usa ' + M('\\theta = \\alpha_2 - \\alpha_1') + '.' :
          Math.abs(den) < 1e-6 ? M('1 + m_1m_2 = 0') + ': las rectas son <b>perpendiculares</b> (θ = 90°).' : M('\\tan\\theta = \\dfrac{' + f(m2, 3) + ' - ' + X.pvp(+f(m1, 3)) + '}{1 + ' + X.pvp(+f(m1, 3)) + X.pvp(+f(m2, 3)) + '} \\approx ' + f((m2 - m1) / den, 3) + ' = \\tan ' + th + '^\\circ') + ' ✔') + '</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['a1', 'Inclinación α₁ (°)', 0, 179, 1, 27], ['a2', 'Inclinación α₂ (°)', 0, 179, 1, 72]], function (o) { v = o; if (an) an.stop(); draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(3500, draw); });
  }

  function leeQ(v, ks) { var o = {}; for (var i = 0; i < ks.length; i++) { var q = Q.parse(v[ks[i]]); if (!q) return null; o[ks[i]] = q; } return o; }
  function ejAng() {
    X.ejemplo({
      raiz: '#ej-ang', id: 'MAT3-U3-T02-EJ01', propuesta: { m1: '1/2', m2: '3' },
      validar: function (v) { var o = leeQ(v, ['m1', 'm2']); if (!o) return 'Escribe las pendientes (enteros, decimales o fracciones).'; if (Q.eq(o.m1, o.m2)) return 'Con pendientes iguales las rectas son paralelas o coincidentes: no se cortan (θ = 0°).'; return null; },
      preparar: function (v) { var o = leeQ(v, ['m1', 'm2']); o.num = Q.sub(o.m2, o.m1); o.den = Q.add([1, 1], Q.mul(o.m1, o.m2)); o.perp = o.den[0] === 0;
        if (!o.perp) { o.tq = Q.div(o.num, o.den); o.t = Q.val(o.tq); o.th = T.atan(o.t); if (o.th < 0) o.th += 180; } else o.th = 90; o.a1 = X.incl(Q.val(o.m1)); o.a2 = X.incl(Q.val(o.m2)); return o; },
      resumen: function (o) { return MD(C('sol', '\\theta ' + (o.perp ? '= 90^\\circ' : '\\approx ' + X.gtex(o.th)))) + '<p class="mb-0">El otro ángulo que forman es ' + M('180^\\circ - \\theta ' + (o.perp ? '= 90^\\circ' : '\\approx ' + X.gtex(180 - o.th))) + '.</p>'; },
      pasos: function (o) { var s = [['Fórmula', M('\\tan\\theta = \\dfrac{m_2 - m_1}{1 + m_1m_2}')],
        ['Numerador', M('m_2 - m_1 = ' + Q.tex(o.m2) + ' - ' + Q.texp(o.m1) + ' = ' + Q.tex(o.num))],
        ['Denominador', M('1 + m_1m_2 = 1 + ' + Q.texp(o.m1) + Q.texp(o.m2) + ' = ' + Q.tex(o.den))]];
        if (o.perp) { s.push(['Denominador cero', 'La tangente no está definida: ' + M('\\theta = 90^\\circ') + '. Las rectas son perpendiculares.']); return s; }
        s.push(['Cociente', M('\\tan\\theta = ' + Q.tex(o.tq) + ' \\approx ' + f(o.t, 4))]);
        s.push(['Tangente inversa', M('\\theta = ' + (o.t < 0 ? '180^\\circ + \\tan^{-1}(' + f(o.t, 4) + ')' : '\\tan^{-1}(' + f(o.t, 4) + ')') + ' \\approx ' + X.gtex(o.th)) + (o.t < 0 ? ' (tangente negativa: ángulo obtuso)' : '')]);
        s.push(['Comprueba con inclinaciones', M('\\alpha_1 \\approx ' + f(o.a1, 2) + '^\\circ,\\ \\alpha_2 \\approx ' + f(o.a2, 2) + '^\\circ,\\ \\alpha_2 - \\alpha_1 ' + (o.a2 < o.a1 ? '+ 180^\\circ ' : '') + '\\approx ' + f(((o.a2 - o.a1) + 180) % 180, 2) + '^\\circ') + ' ✔']); return s; },
      dibujar: function (o, i, raiz) { var Cc = X.cart($('svg.mx-fig', raiz), { W: 640, H: 340, x0: -6, x1: 6, y0: -4, y1: 4, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true }); X.recorta(Cc);
        [[o.m1, X.COL.x, 'ℓ₁: m₁'], [o.m2, X.COL.y, 'ℓ₂: m₂']].forEach(function (L) { var m = Q.val(L[0]); Cc.plot(function (x) { return m * x; }, { col: L[1], w: 3 }); var xx = Math.min(4.5, 3.2 / Math.max(0.01, Math.abs(m))); Cc.txt(xx, m * xx, L[2], { dx: 26, col: L[1] }); });
        if (i >= 3 || i < 0) { var lo = o.a1, hi = o.a2 < o.a1 ? o.a2 + 180 : o.a2; arco(Cc, [0, 0], 1.3, lo, hi, X.COL.sol, 4); Cc.txt(1.8 * T.cos((lo + hi) / 2), 1.8 * T.sen((lo + hi) / 2), 'θ', { col: X.COL.sol, dy: 5 }); } }
    });
  }

  /* ángulo interior en V entre los lados hacia P (línea 1) y hacia Q (línea 2), vértices en sentido antihorario */
  function angInt(V, P, Qp) { var a = Math.atan2(P[1] - V[1], P[0] - V[0]), b = Math.atan2(Qp[1] - V[1], Qp[0] - V[0]), d = T.deg(b - a); while (d < 0) d += 360; while (d >= 360) d -= 360; return d; }
  function ejTriang() {
    X.ejemplo({
      raiz: '#ej-triang', id: 'MAT3-U3-T02-EJ02', propuesta: { ax: '-2', ay: '-1', bx: '5', by: '1', cx: '1', cy: '5' },
      validar: function (v) { var o = X.nums(v, ['ax', 'ay', 'bx', 'by', 'cx', 'cy']); if (!o) return 'Escribe las seis coordenadas.'; var ar = (o.bx - o.ax) * (o.cy - o.ay) - (o.cx - o.ax) * (o.by - o.ay); if (Math.abs(ar) < 1e-12) return '<b>Restricción:</b> los tres puntos no deben estar alineados.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['ax', 'ay', 'bx', 'by', 'cx', 'cy']), P = { A: [o.ax, o.ay], B: [o.bx, o.by], C: [o.cx, o.cy] }, ar = (o.bx - o.ax) * (o.cy - o.ay) - (o.cx - o.ax) * (o.by - o.ay);
        var ord = ar > 0 ? ['A', 'B', 'C'] : ['A', 'C', 'B']; o.P = P; o.ccw = ar > 0; o.ang = {};
        ord.forEach(function (k, j) { var sig = ord[(j + 1) % 3], ant = ord[(j + 2) % 3]; o.ang[k] = { l1: k + sig, l2: k + ant, v: angInt(P[k], P[sig], P[ant]), m1: X.pend(P[k], P[sig]), m2: X.pend(P[k], P[ant]) }; });
        return o; },
      resumen: function (o) { var s = o.ang.A.v + o.ang.B.v + o.ang.C.v; return MD(C('sol', 'A \\approx ' + X.gtex(o.ang.A.v) + ',\\ B \\approx ' + X.gtex(o.ang.B.v) + ',\\ C \\approx ' + X.gtex(o.ang.C.v)) + '\\qquad A + B + C \\approx ' + f(s, 6) + '^\\circ'); },
      pasos: function (o) { var s = [['Orden de los vértices', 'Recorremos el triángulo en sentido contrario a las manecillas (' + (o.ccw ? 'A → B → C' : 'A → C → B') + '); en cada vértice se gira del lado siguiente al lado anterior.']];
        s.push(['Pendientes de los lados', M('m_{AB} = ' + (X.pend(o.P.A, o.P.B) ? X.pend(o.P.A, o.P.B).tex : '\\text{no def.}') + ',\\ m_{BC} = ' + (X.pend(o.P.B, o.P.C) ? X.pend(o.P.B, o.P.C).tex : '\\text{no def.}') + ',\\ m_{CA} = ' + (X.pend(o.P.C, o.P.A) ? X.pend(o.P.C, o.P.A).tex : '\\text{no def.}'))]);
        ['A', 'B', 'C'].forEach(function (k) { var a = o.ang[k], txt;
          if (a.m1 && a.m2 && Math.abs(1 + a.m1.v * a.m2.v) > 1e-12) { var t = (a.m2.v - a.m1.v) / (1 + a.m1.v * a.m2.v); txt = M('\\tan ' + k + ' = \\dfrac{m_{' + a.l2 + '} - m_{' + a.l1 + '}}{1 + m_{' + a.l1 + '}m_{' + a.l2 + '}} = \\dfrac{' + f(a.m2.v, 4) + ' - ' + X.pvp(+f(a.m1.v, 4)) + '}{1 + ' + X.pvp(+f(a.m1.v, 4)) + X.pvp(+f(a.m2.v, 4)) + '} \\approx ' + f(t, 4)) + ' ⇒ ' + M(k + ' \\approx ' + X.gtex(a.v)) + (t < 0 ? ' (obtuso: 180° + tan⁻¹)' : ''); }
          else if (a.m1 && a.m2) txt = M('1 + m_1m_2 = 0') + ' ⇒ ' + M(k + ' = 90^\\circ');
          else txt = 'Un lado es vertical; con inclinaciones: ' + M(k + ' \\approx ' + X.gtex(a.v));
          s.push(['Ángulo ' + k, txt]); });
        s.push(['Verifica', M('A + B + C \\approx ' + f(o.ang.A.v + o.ang.B.v + o.ang.C.v, 6) + '^\\circ') + ' ✔ (suma de ángulos interiores)']); return s; },
      dibujar: function (o, i, raiz) { var P = o.P, Cc = X.plano($('svg.mx-fig', raiz), [P.A, P.B, P.C], { H: 340, marg: 1.5 });
        Cc.poly([P.A, P.B, P.C], { col: '#002663', fill: 'rgba(21,101,192,.08)' }); var cols = { A: X.COL.x, B: X.COL.y, C: X.COL.par };
        ['A', 'B', 'C'].forEach(function (k, j) { var a = o.ang[k], V = P[k], s = P[a.l1[1]], a0 = T.deg(Math.atan2(s[1] - V[1], s[0] - V[0]));
          if (i < 0 || i >= j + 2) arco(Cc, V, 0.9 * (Cc.o.step || 1), a0, a0 + a.v, cols[k], 3);
          Cc.pt(V[0], V[1], { col: '#002663', label: k }); }); }
    });
  }

  var gens = [
    function () { var p = R.pick([[1, 2, 3], [0, 1, 45], [2, -3, 45]]); var m1 = p[0], m2 = p[1], t = (m2 - m1) / (1 + m1 * m2), th = T.atan(t); if (th < 0) th += 180;
      return { enun: 'Ángulo θ (en grados, a centésimos) de la recta con ' + M('m_1 = ' + m1) + ' a la recta con ' + M('m_2 = ' + m2) + '.', campos: [{ et: 'θ', v: th, tol: 0.01 }], resp: [['Fórmula', M('\\tan\\theta = \\dfrac{' + m2 + ' - ' + X.pvp(m1) + '}{1 + ' + X.pvp(m1) + X.pvp(m2) + '} = ' + X.vtex(t))], ['Ángulo', M('\\theta \\approx ' + f(th, 2) + '^\\circ')]] }; },
    function () { var m = R.pick([2, 3, -2, 0.5, -4]); return X.opcion('Si ' + M('m_1 = ' + X.vtex(m)) + ', ¿qué pendiente da un ángulo de 90° entre las rectas?', M(X.vtex(-1 / m)), [M(X.vtex(m)), M(X.vtex(1 / m)), M(X.vtex(-m))], [['Denominador cero', M('1 + m_1m_2 = 0 \\Rightarrow m_2 = -\\dfrac{1}{m_1}')]]); },
    function () { var a1 = R.int(1, 8) * 10, a2 = a1 + R.int(2, 9) * 10; return { enun: 'Dos rectas tienen inclinaciones ' + M(a1 + '^\\circ') + ' y ' + M(a2 + '^\\circ') + '. ¿Cuánto mide θ (de la primera a la segunda)?', campos: [{ et: 'θ', v: a2 - a1 }], resp: [['Diferencia', M('\\theta = ' + a2 + '^\\circ - ' + a1 + '^\\circ = ' + (a2 - a1) + '^\\circ')]] }; },
    function () { return X.opcion('Si ' + M('\\tan\\theta') + ' resulta negativa, el ángulo θ es…', 'obtuso (entre 90° y 180°)', ['agudo', 'recto', 'nulo'], [['Signo', 'La tangente es negativa en el segundo cuadrante: θ = 180° + tan⁻¹(valor).']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labAng, ejAng, ejTriang, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
