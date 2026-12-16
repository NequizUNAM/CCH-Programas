/* LABORATORIOS · MAT3-U4-T06 (4.6 Sistemas 2×2: recta-parábola y parábola-parábola) · Aprendizajes 12 y 13.
   Recta que se desliza con 2, 1 o 0 cortes (lab), recta-parábola por sustitución (EJ), parábola-parábola (EJ; caso mixto de cuarto grado
   resuelto por aproximación) y banco (PR). Base: OpenStax, Precálculo 2ed, 9.3. */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, Q = X.Q, vt = X.vtex;
  function leeQ(v, ks) { var o = {}; for (var i = 0; i < ks.length; i++) { var q = Q.parse(v[ks[i]]); if (!q) return null; o[ks[i]] = Q.val(q); } return o; }
  var nt = function (x) { return X.toFrac(x, 200) ? vt(x) : f(x, 4); };
  var ptT = function (P) { return '(' + nt(P[0]) + ',\\ ' + nt(P[1]) + ')'; };
  /* raíces reales de a s² + b s + c = 0 (a puede ser 0) */
  function cuad(a, b, c) { if (Math.abs(a) < 1e-12) return Math.abs(b) < 1e-12 ? [] : [-c / b]; var D = b * b - 4 * a * c; if (D < -1e-12) return []; if (Math.abs(D) < 1e-12) return [-b / (2 * a)]; var r = Math.sqrt(D); return [(-b - r) / (2 * a), (-b + r) / (2 * a)]; }

  function labSist() {
    var raiz = $('#lab-sist'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    function draw(v) {
      var Cc = X.cart(svg, { W: 640, H: 360, x0: -9, x1: 9, y0: -3, y1: 8, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true }); X.recorta(Cc);
      X.parDibuja(Cc, { eje: 'v', h: 0, k: -1, p: 1 }, { col: X.COL.sol, span: 10, lr: false, dir: false, eje: false });
      Cc.plot(function (x) { return v.m * x + v.b; }, { col: X.COL.x, w: 3 });
      var D = 16 * v.m * v.m + 16 * (1 + v.b), xs = cuad(1, -4 * v.m, -4 * (1 + v.b));
      xs.forEach(function (x) { Cc.pt(x, v.m * x + v.b, { col: X.COL.par, r: 7 }); });
      var n = xs.length, tipo = n === 2 ? '<b>secante</b>: 2 puntos de corte' : n === 1 ? '<b>tangente</b>: 1 punto de corte' : '<b>exterior</b>: no se cortan';
      res.innerHTML = '<p class="mb-0">Sustituye ' + M('y = ' + X.terms([[v.m, 'x'], [v.b, '']])) + ' en ' + M('x^2 = 4(y + 1)') + ': ' + X.cuadABC(1, -4 * v.m, -4 * (1 + v.b)) + ', ' + M(X.discABC(1, -4 * v.m, -4 * (1 + v.b), D)) + (D > 1e-9 ? ' > 0' : Math.abs(D) <= 1e-9 ? ' = 0' : ' < 0') + ': la recta es ' + tipo + (n ? ' en ' + xs.map(function (x) { return M(ptT([x, v.m * x + v.b])); }).join(' y ') : '') + '.</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['m', 'Pendiente m', -2, 2, 0.25, 0.5], ['b', 'Ordenada b', -4, 5, 0.25, 1]], draw);
  }

  /* parábola {eje, h, k, p}: devuelve punto (x, y) a partir del parámetro s del cuadrado */
  function ejRP() {
    X.ejemplo({
      raiz: '#ej-rp', id: 'MAT3-U4-T06-EJ01', propuesta: { eje: 'v', h: '1', k: '-2', p: '1', A: '1', B: '-1', C: '-3' },
      validar: function (v) { var o = leeQ(v, ['h', 'k', 'p', 'A', 'B', 'C']); if (!o) return 'Escribe todos los números.'; if (o.p === 0) return '<b>Restricción:</b> p ≠ 0.'; if (o.A === 0 && o.B === 0) return '<b>Restricción:</b> A y B no pueden ser ambos cero.'; return null; },
      preparar: function (v) { var o = leeQ(v, ['h', 'k', 'p', 'A', 'B', 'C']), vtc = v.eje === 'v'; o.vtc = vtc; o.P = { eje: v.eje, h: o.h, k: o.k, p: o.p };
        var hs = vtc ? o.h : o.k, kt = vtc ? o.k : o.h, As = vtc ? o.A : o.B, At = vtc ? o.B : o.A; o.s = vtc ? 'x' : 'y'; o.t = vtc ? 'y' : 'x'; o.hs = hs; o.kt = kt; o.As = As; o.At = At;
        var sol = [];
        if (At !== 0) { o.qa = 1; o.qb = -2 * hs + 4 * o.p * As / At; o.qc = hs * hs + 4 * o.p * o.C / At + 4 * o.p * kt; o.D = o.qb * o.qb - 4 * o.qc;
          cuad(1, o.qb, o.qc).forEach(function (s) { sol.push([s, (-As * s - o.C) / At]); }); }
        else { var s0 = -o.C / As; o.par = true; sol.push([s0, kt + Math.pow(s0 - hs, 2) / (4 * o.p)]); }
        o.sol = sol.map(function (q) { return vtc ? q : [q[1], q[0]]; }); return o; },
      resumen: function (o) { return '<p class="mb-0 fs-5">' + (o.sol.length ? M(C('sol', o.sol.map(ptT).join(',\\ '))) : M(C('sol', '\\text{No hay puntos de intersección}'))) + '</p>'; },
      pasos: function (o) { var st = [['Sistema', M('\\begin{cases}' + X.parOrdTex(o.P) + '\\\\ ' + X.genRectaTex({ A: o.A, B: o.B, C: o.C }) + '\\end{cases}') + '<br>Recta: ' + X.rectaABC(o.A, o.B, o.C)]];
        if (o.par) { st.push(['Recta paralela al eje', M(o.s + ' = ' + nt(-o.C / o.As)) + ': corta a la parábola en un solo punto.']); st.push(['Sustituye', M(o.t + ' = ' + nt(o.sol[0][o.vtc ? 1 : 0]))]); }
        else { st.push(['Despeja ' + o.t + ' de la recta', M(o.t + ' = ' + X.terms([[-o.As / o.At, o.s], [-o.C / o.At, '']]))]);
          st.push(['Sustituye en la parábola', M(X.sq(o.s, o.hs) + ' = ' + vt(4 * o.p) + '\\left(' + X.terms([[-o.As / o.At, o.s], [-o.C / o.At - o.kt, '']]) + '\\right)')]);
          st.push(['Ordena', M(X.terms([[1, o.s + '^2'], [o.qb, o.s], [o.qc, '']]) + ' = 0') + '<br>' + X.cuadABC(1, o.qb, o.qc, o.s)]);
          st.push(['Discriminante', M(X.discABC(1, o.qb, o.qc, o.D)) + (o.D > 1e-9 ? ' > 0: dos puntos (secante).' : Math.abs(o.D) <= 1e-9 ? ' = 0: un punto (tangente).' : ' < 0: no se cortan.')]);
          if (o.sol.length) st.push(['Resuelve y sustituye', M(o.s + ' = \\dfrac{-b \\pm \\sqrt{\\Delta}}{2a} = \\dfrac{-' + X.cabc('b', o.qb, true) + ' \\pm \\sqrt{' + f(o.D, 4) + '}}{2' + X.cabc('a', 1, true) + '}') + ' ⇒ ' + o.sol.map(function (P) { return M(ptT(P)); }).join(' y ')]); }
        if (o.sol.length) st.push(['Comprueba', 'Cada punto satisface las dos ecuaciones ✔']); return st; },
      dibujar: function (o, i, raiz) { var Cc = X.plano($('svg.mx-fig', raiz), X.parPts(o.P).concat(o.sol), { H: 340, marg: 2 }); X.parDibuja(Cc, o.P, { col: X.COL.sol, lr: false, dir: false, span: 14 });
        Cc.recta(o.A, o.B, -o.C, { col: X.COL.x, w: 3 }); if (i < 0 || i >= 4) o.sol.forEach(function (P) { Cc.pt(P[0], P[1], { col: X.COL.par, r: 7 }); }); }
    });
    X.abcCtl('#ej-rp', { A: 'a', B: 'b', C: 'c' });
  }

  /* intersección de dos parábolas */
  function resolverPP(P1, P2) {
    if (P1.eje === P2.eje) { var a = 1 / (4 * P1.p) - 1 / (4 * P2.p), b = -2 * P1.h / (4 * P1.p) + 2 * P2.h / (4 * P2.p), c = P1.h * P1.h / (4 * P1.p) - P2.h * P2.h / (4 * P2.p) + P1.k - P2.k;
      if (P1.eje === 'h') { a = 1 / (4 * P1.p) - 1 / (4 * P2.p); b = -2 * P1.k / (4 * P1.p) + 2 * P2.k / (4 * P2.p); c = P1.k * P1.k / (4 * P1.p) - P2.k * P2.k / (4 * P2.p) + P1.h - P2.h; }
      if (Math.abs(a) < 1e-12 && Math.abs(b) < 1e-12) return { mismo: true, iguales: Math.abs(c) < 1e-12, sol: [] };
      var ss = cuad(a, b, c), sol = ss.map(function (s) { return P1.eje === 'v' ? [s, P1.k + Math.pow(s - P1.h, 2) / (4 * P1.p)] : [P1.h + Math.pow(s - P1.k, 2) / (4 * P1.p), s]; });
      return { mismo: true, a: a, b: b, c: c, sol: sol }; }
    var Vp = P1.eje === 'v' ? P1 : P2, Hp = P1.eje === 'v' ? P2 : P1, dk = Vp.k - Hp.k;
    /* u = x − h_v; y = k_v + u²/(4p_v); (y − k_h)² − 4p_h(x − h_h) = 0 */
    var c4 = 1 / (16 * Vp.p * Vp.p), c2 = dk / (2 * Vp.p), c1 = -4 * Hp.p, c0 = dk * dk - 4 * Hp.p * (Vp.h - Hp.h), g = function (u) { return ((c4 * u * u + c2) * u + c1) * u + c0; };
    var us = [], N = 24000, u0 = -60, du = 120 / N, prev = g(u0);
    for (var i = 1; i <= N; i++) { var u = u0 + i * du, cur = g(u); if (prev === 0) us.push(u - du); else if (prev * cur < 0) { var lo = u - du, hi = u; for (var j = 0; j < 60; j++) { var mi = (lo + hi) / 2; if (g(lo) * g(mi) <= 0) hi = mi; else lo = mi; } us.push((lo + hi) / 2); }
      else { var um = u - du / 2, gm = g(um); if (Math.abs(gm) < 1e-7 && Math.abs(gm) <= Math.abs(prev) && Math.abs(gm) <= Math.abs(cur)) us.push(um); } prev = cur; }
    us = us.filter(function (u, k) { return k === 0 || Math.abs(u - us[k - 1]) > 1e-4; });
    return { mismo: false, c: [c4, c2, c1, c0], Vp: Vp, Hp: Hp, sol: us.map(function (u) { return [Vp.h + u, Vp.k + u * u / (4 * Vp.p)]; }) };
  }
  function ejPP() {
    X.ejemplo({
      raiz: '#ej-pp', id: 'MAT3-U4-T06-EJ02', propuesta: { e1: 'v', h1: '0', k1: '0', p1: '1', e2: 'v', h2: '0', k2: '8', p2: '-1' },
      validar: function (v) { var o = leeQ(v, ['h1', 'k1', 'p1', 'h2', 'k2', 'p2']); if (!o) return 'Escribe los seis parámetros.'; if (o.p1 === 0 || o.p2 === 0) return '<b>Restricción:</b> p ≠ 0 en ambas.'; return null; },
      preparar: function (v) { var o = leeQ(v, ['h1', 'k1', 'p1', 'h2', 'k2', 'p2']); o.P1 = { eje: v.e1, h: o.h1, k: o.k1, p: o.p1 }; o.P2 = { eje: v.e2, h: o.h2, k: o.k2, p: o.p2 }; o.S = resolverPP(o.P1, o.P2); return o; },
      resumen: function (o) { var S = o.S; return '<p class="mb-0 fs-5">' + (S.iguales ? 'Es la <b>misma</b> parábola: infinitos puntos comunes.' : S.sol.length ? M(C('sol', S.sol.map(ptT).join(',\\ '))) + (S.mismo ? '' : ' (aproximados)') : M(C('sol', '\\text{No se cortan}'))) + '</p>'; },
      pasos: function (o) { var S = o.S, st = [['Sistema', M('\\begin{cases}' + X.parOrdTex(o.P1) + '\\\\ ' + X.parOrdTex(o.P2) + '\\end{cases}')]];
        if (S.mismo) { var v = o.P1.eje === 'v', s = v ? 'x' : 'y', t = v ? 'y' : 'x', d = function (P) { var c = v ? P.h : P.k, kk = v ? P.k : P.h; return t + ' = \\dfrac{' + X.sq(s, c) + '}{' + vt(4 * P.p) + '}' + (kk ? (kk > 0 ? ' + ' : ' - ') + vt(Math.abs(kk)) : ''); };
          st.push(['Despeja ' + t + ' de cada una', M(d(o.P1)) + ' y ' + M(d(o.P2))]);
          if (S.iguales) { st.push(['Iguala', 'Todos los coeficientes se anulan: son la misma parábola.']); return st; }
          st.push(['Iguala y ordena', M(X.terms([[S.a, s + '^2'], [S.b, s], [S.c, '']]) + ' = 0') + (Math.abs(S.a) < 1e-12 ? ' (de primer grado: misma abertura).' : '<br>' + X.cuadABC(S.a, S.b, S.c, s))]);
          if (Math.abs(S.a) > 1e-12) { var D = S.b * S.b - 4 * S.a * S.c; st.push(['Discriminante', M(X.discABC(S.a, S.b, S.c, D)) + (D > 1e-9 ? ': dos soluciones.' : Math.abs(D) <= 1e-9 ? ': una (se tocan).' : ': ninguna; no se cortan.')]); }
          if (S.sol.length) st.push(['Puntos', S.sol.map(function (P) { return M(ptT(P)); }).join(' y ') + ' ✔ (satisfacen ambas)']); }
        else { var c = S.c; st.push(['Ejes distintos', 'Una es vertical y la otra horizontal: se despeja de la vertical ' + M('y = ' + vt(S.Vp.k) + ' + \\dfrac{u^2}{' + vt(4 * S.Vp.p) + '}') + ' con ' + M('u = x - ' + X.pvp(S.Vp.h)) + ' y se sustituye en la horizontal.']);
          st.push(['Ecuación de cuarto grado', M(X.terms([[+f(c[0], 6), 'u^4'], [+f(c[1], 6), 'u^2'], [+f(c[2], 6), 'u'], [+f(c[3], 6), '']]) + ' = 0') + ': puede tener hasta 4 soluciones reales.']);
          st.push(['Se resuelve por aproximación', 'Se buscan los cambios de signo del polinomio y se acotan por bisección (es lo que hace un software dinámico al ubicar las intersecciones).']);
          st.push(['Puntos', S.sol.length ? S.sol.map(function (P) { return M('(' + f(P[0], 4) + ',\\ ' + f(P[1], 4) + ')'); }).join(', ') + ' (≈)' : 'No hay soluciones reales.']); }
        return st; },
      dibujar: function (o, i, raiz) { var Cc = X.plano($('svg.mx-fig', raiz), X.parPts(o.P1).concat(X.parPts(o.P2), o.S.sol), { H: 340, marg: 2 });
        X.parDibuja(Cc, o.P1, { col: X.COL.x, lr: false, dir: false, eje: false, span: 16, etq: false }); X.parDibuja(Cc, o.P2, { col: X.COL.y, lr: false, dir: false, eje: false, span: 16, etq: false });
        if (i < 0 || i >= 2) o.S.sol.forEach(function (P) { Cc.pt(P[0], P[1], { col: X.COL.sol, r: 7 }); }); }
    });
  }

  var gens = [
    function () { var a = R.int(1, 4), b = -R.int(1, 4); return { enun: 'Intersecciones de ' + M('y = x^2') + ' con ' + M('y = ' + X.terms([[a + b, 'x'], [-a * b, '']])) + '. Escribe las dos abscisas (menor primero).', campos: [{ et: 'x₁', v: b }, { et: 'x₂', v: a }], resp: [['Iguala', M('x^2 ' + X.terms([[-(a + b), 'x'], [a * b, '']]).replace(/^(?!-)/, '+ ') + ' = 0 \\Rightarrow (x - ' + a + ')(x + ' + (-b) + ') = 0')]] }; },
    function () { var m = R.nz(-3, 3); return { enun: '¿Qué valor de b hace tangente la recta ' + M('y = ' + m + 'x + b') + ' a la parábola ' + M('y = x^2') + '?', campos: [{ et: 'b', v: -m * m / 4 }], resp: [['Δ = 0', M('x^2 ' + (m > 0 ? '- ' + m : '+ ' + (-m)) + 'x - b = 0,\\ \\Delta = ' + m * m + ' + 4b = 0 \\Rightarrow b = ' + vt(-m * m / 4))]] }; },
    function () { var k = R.int(1, 4); return { enun: '¿En cuántos puntos se cortan ' + M('x^2 = 4y') + ' y ' + M('x^2 = -4(y - ' + 2 * k + ')') + '?', campos: [{ et: 'n', v: 2 }], resp: [['Iguala', M('\\dfrac{x^2}{4} = ' + 2 * k + ' - \\dfrac{x^2}{4} \\Rightarrow x^2 = ' + 4 * k + ',\\ x = \\pm' + (Number.isInteger(Math.sqrt(4 * k)) ? Math.sqrt(4 * k) : '\\sqrt{' + 4 * k + '}'))]] }; },
    function () { return X.opcion('Si al sustituir la recta en la parábola el discriminante es negativo, la recta…', 'no corta a la parábola', ['es tangente', 'la corta en dos puntos', 'es el eje de simetría'], [['Δ < 0', 'La ecuación cuadrática no tiene soluciones reales.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labSist, ejRP, ejPP, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
