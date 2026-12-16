/* LABORATORIOS · MAT2-U3-T09 (3.9 Rectas notables del triángulo) · Aprendizaje 10.
   Medianas, mediatrices, bisectrices y alturas con vértices movibles (lab), puntos notables con coordenadas (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, $$ = X.$$, R = X.R, C = X.C, f = X.fmt;
  var COL = { med: '#1565C0', mtz: '#2E7D32', bis: '#EF6C00', alt: '#880E4F' };

  function puntos(P) {
    var A = P[0], B = P[1], Cp = P[2], m = X.triMed(P), G = [(A[0] + B[0] + Cp[0]) / 3, (A[1] + B[1] + Cp[1]) / 3];
    var d = 2 * (A[0] * (B[1] - Cp[1]) + B[0] * (Cp[1] - A[1]) + Cp[0] * (A[1] - B[1])), s = function (p) { return p[0] * p[0] + p[1] * p[1]; };
    var O = [(s(A) * (B[1] - Cp[1]) + s(B) * (Cp[1] - A[1]) + s(Cp) * (A[1] - B[1])) / d, (s(A) * (Cp[0] - B[0]) + s(B) * (A[0] - Cp[0]) + s(Cp) * (B[0] - A[0])) / d];
    var p = m.a + m.b + m.c, I = [(m.a * A[0] + m.b * B[0] + m.c * Cp[0]) / p, (m.a * A[1] + m.b * B[1] + m.c * Cp[1]) / p], H = [A[0] + B[0] + Cp[0] - 2 * O[0], A[1] + B[1] + Cp[1] - 2 * O[1]];
    return { G: G, O: O, I: I, H: H, m: m, r: 2 * m.area / p, R: Math.hypot(A[0] - O[0], A[1] - O[1]) };
  }
  function pie(V, A, B) { var u = [B[0] - A[0], B[1] - A[1]], t = ((V[0] - A[0]) * u[0] + (V[1] - A[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1]); return [A[0] + u[0] * t, A[1] + u[1] * t]; }
  function circ(Cc, c, r, col, dash) { var d = ''; for (var k = 0; k <= 90; k++) { var t = 2 * Math.PI * k / 90; d += (k ? 'L' : 'M') + Cc.sx(c[0] + r * Math.cos(t)) + ',' + Cc.sy(c[1] + r * Math.sin(t)); } X.el('path', { d: d, fill: 'none', stroke: col, 'stroke-width': 1.6, 'stroke-dasharray': dash || '' }, Cc.g); }

  function labNot() {
    var raiz = $('#lab-not'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), tg = { med: true, mtz: false, bis: false, alt: false }, T;
    $$('[data-tg]', raiz).forEach(function (b) { var k = b.getAttribute('data-tg'); b.classList.toggle('btn-lab--sec', !tg[k]); b.setAttribute('aria-pressed', tg[k]);
      b.addEventListener('click', function () { tg[k] = !tg[k]; b.classList.toggle('btn-lab--sec', !tg[k]); b.setAttribute('aria-pressed', tg[k]); T.set(T.get()); }); });
    T = X.triDrag(svg, { pts: [[1, 1], [11, 1], [4, 7]], snap: 0.5, ventana: { x0: -2, x1: 14, y0: -2.5, y1: 9.5 }, H: 360, draw: function (Cc, P) {
      var A = P[0], B = P[1], Cp = P[2], k = puntos(P), mid = function (p, q) { return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; }, L = [], V = [[A, B, Cp], [B, Cp, A], [Cp, A, B]];
      Cc.poly(P, { col: '#1f2937', fill: 'rgba(148,163,184,.1)' });
      if (tg.med) { V.forEach(function (t) { var Mm = mid(t[1], t[2]); Cc.seg(t[0][0], t[0][1], Mm[0], Mm[1], { col: COL.med, w: 2 }); Cc.pt(Mm[0], Mm[1], { col: COL.med, r: 3 }); }); Cc.pt(k.G[0], k.G[1], { col: COL.med, r: 6, label: 'G' }); L.push('<b style="color:' + COL.med + '">Baricentro</b> G(' + f(k.G[0], 2) + ', ' + f(k.G[1], 2) + ')'); }
      if (tg.mtz) { V.forEach(function (t) { var Mm = mid(t[1], t[2]), u = [t[2][0] - t[1][0], t[2][1] - t[1][1]]; Cc.line(Mm[0], Mm[1], Mm[0] - u[1], Mm[1] + u[0], { col: COL.mtz, w: 1.6, dash: '6 4' }); }); circ(Cc, k.O, k.R, COL.mtz, '2 4'); Cc.pt(k.O[0], k.O[1], { col: COL.mtz, r: 6, label: 'O' }); L.push('<b style="color:' + COL.mtz + '">Circuncentro</b> O(' + f(k.O[0], 2) + ', ' + f(k.O[1], 2) + '), radio ' + f(k.R, 2)); }
      if (tg.bis) { V.forEach(function (t) { Cc.seg(t[0][0], t[0][1], k.I[0], k.I[1], { col: COL.bis, w: 1.8 }); }); circ(Cc, k.I, k.r, COL.bis); Cc.pt(k.I[0], k.I[1], { col: COL.bis, r: 6, label: 'I' }); L.push('<b style="color:' + COL.bis + '">Incentro</b> I(' + f(k.I[0], 2) + ', ' + f(k.I[1], 2) + '), radio inscrito ' + f(k.r, 2)); }
      if (tg.alt) { V.forEach(function (t) { var F = pie(t[0], t[1], t[2]); Cc.seg(t[0][0], t[0][1], F[0], F[1], { col: COL.alt, w: 1.8 }); Cc.line(t[1][0], t[1][1], t[2][0], t[2][1], { col: '#cbd5e1', w: 1, dash: '3 4' }); Cc.pt(F[0], F[1], { col: COL.alt, r: 3 }); }); Cc.pt(k.H[0], k.H[1], { col: COL.alt, r: 6, label: 'H' }); L.push('<b style="color:' + COL.alt + '">Ortocentro</b> H(' + f(k.H[0], 2) + ', ' + f(k.H[1], 2) + ')'); }
      var cl = X.clasifTri([k.m.a, k.m.b, k.m.c], [k.m.A, k.m.B, k.m.C]).ang;
      res.innerHTML = '<p class="mb-1">' + (L.join(' · ') || 'Activa alguna familia de rectas.') + '</p><p class="mb-0 small">Triángulo ' + cl + (cl === 'obtusángulo' ? ': O y H quedan <b>fuera</b>.' : cl === 'rectángulo' ? ': O es el punto medio de la hipotenusa y H es el vértice del ángulo recto.' : ': los cuatro puntos quedan dentro.') + '</p>';
    } });
  }

  function ejNot() {
    X.ejemplo({
      raiz: '#ej-not', id: 'MAT2-U3-T09-EJ01', propuesta: { ax: '0', ay: '0', bx: '8', by: '0', cx: '2', cy: '6' },
      validar: function (v) { var k = ['ax', 'ay', 'bx', 'by', 'cx', 'cy'].map(function (c) { return Q.parse(v[c]); }); if (k.some(function (z) { return !z; })) return 'Escribe las seis coordenadas.'; var d = Q.sub(Q.mul(Q.sub(k[2], k[0]), Q.sub(k[5], k[1])), Q.mul(Q.sub(k[4], k[0]), Q.sub(k[3], k[1]))); if (d[0] === 0) return '<b>Restricción:</b> los tres puntos están alineados; no forman triángulo.'; if (k.some(function (z) { return Math.abs(Q.val(z)) > 100; })) return 'Usa coordenadas entre −100 y 100.'; return null; },
      preparar: function (v) {
        var P = [['ax', 'ay'], ['bx', 'by'], ['cx', 'cy']].map(function (c) { return [Q.parse(v[c[0]]), Q.parse(v[c[1]])]; }), A = P[0], B = P[1], Cp = P[2], tres = [3, 1];
        var G = [Q.div(Q.add(Q.add(A[0], B[0]), Cp[0]), tres), Q.div(Q.add(Q.add(A[1], B[1]), Cp[1]), tres)];
        /* circuncentro: intersección de mediatrices de AB y AC: 2(B−A)·O = |B|²−|A|², 2(C−A)·O = |C|²−|A|² */
        var n2 = function (p) { return Q.add(Q.mul(p[0], p[0]), Q.mul(p[1], p[1])); }, a1 = Q.mul([2, 1], Q.sub(B[0], A[0])), b1 = Q.mul([2, 1], Q.sub(B[1], A[1])), c1 = Q.sub(n2(B), n2(A)), a2 = Q.mul([2, 1], Q.sub(Cp[0], A[0])), b2 = Q.mul([2, 1], Q.sub(Cp[1], A[1])), c2 = Q.sub(n2(Cp), n2(A)), D = Q.sub(Q.mul(a1, b2), Q.mul(a2, b1));
        var O = [Q.div(Q.sub(Q.mul(c1, b2), Q.mul(c2, b1)), D), Q.div(Q.sub(Q.mul(a1, c2), Q.mul(a2, c1)), D)], H = [Q.sub(Q.add(Q.add(A[0], B[0]), Cp[0]), Q.mul([2, 1], O[0])), Q.sub(Q.add(Q.add(A[1], B[1]), Cp[1]), Q.mul([2, 1], O[1]))];
        return { P: P, G: G, O: O, H: H, ec: [[a1, b1, c1], [a2, b2, c2]] }; },
      resumen: function (o) { var pt = function (n, p) { return n + '\\left(' + Q.tex(p[0]) + ',\\ ' + Q.tex(p[1]) + '\\right)'; }; return MD(C('sol', pt('G', o.G) + '\\quad ' + pt('O', o.O) + '\\quad ' + pt('H', o.H))); },
      pasos: function (o) {
        var A = o.P[0], B = o.P[1], Cp = o.P[2], pt = function (p) { return '\\left(' + Q.tex(p[0]) + ',\\ ' + Q.tex(p[1]) + '\\right)'; };
        return [['Baricentro: promedio de los vértices', MD('G = \\left(\\dfrac{' + [A[0], B[0], Cp[0]].map(Q.tex).join(' + ') + '}{3},\\ \\dfrac{' + [A[1], B[1], Cp[1]].map(Q.tex).join(' + ') + '}{3}\\right) = ' + C('sol', pt(o.G)))],
          ['Mediatriz de AB (puntos que equidistan de A y B)', 'De ' + M('|OA|^2 = |OB|^2') + ': ' + MD(X.ecSis(o.ec[0][0], o.ec[0][1], o.ec[0][2]))],
          ['Mediatriz de AC', MD(X.ecSis(o.ec[1][0], o.ec[1][1], o.ec[1][2]))],
          ['Circuncentro: resuelve el sistema', MD('O = ' + C('sol', pt(o.O))) + 'Equidista de los tres vértices: radio ' + M('R = \\sqrt{(' + Q.tex(Q.sub(A[0], o.O[0])) + ')^2 + (' + Q.tex(Q.sub(A[1], o.O[1])) + ')^2} \\approx ' + f(Math.hypot(Q.val(A[0]) - Q.val(o.O[0]), Q.val(A[1]) - Q.val(o.O[1])), 4))],
          ['Ortocentro (recta de Euler: H = A + B + C − 2O)', MD('H = ' + C('sol', pt(o.H)))],
          ['Comprueba la recta de Euler', 'G está entre O y H con ' + M('OG : GH = 1 : 2') + ' (' + M('G = \\tfrac{2O + H}{3}') + ').']];
      },
      dibujar: function (o, i, raiz) { var P = o.P.map(function (p) { return [Q.val(p[0]), Q.val(p[1])]; }), g = [Q.val(o.G[0]), Q.val(o.G[1])], O = [Q.val(o.O[0]), Q.val(o.O[1])], H = [Q.val(o.H[0]), Q.val(o.H[1])], st = i < 0 ? 9 : i;
        var Cc = X.cartAuto($('svg.mx-fig', raiz), P.concat([O, H]), { W: 640, H: 320, eq: true }); Cc.poly(P, { col: '#1f2937', fill: 'rgba(148,163,184,.12)' }); ['A', 'B', 'C'].forEach(function (l, k) { Cc.pt(P[k][0], P[k][1], { label: l }); });
        if (st >= 0) { P.forEach(function (p, k) { var q = P[(k + 1) % 3], r = P[(k + 2) % 3]; Cc.seg(p[0], p[1], (q[0] + r[0]) / 2, (q[1] + r[1]) / 2, { col: COL.med, w: 1.5 }); }); Cc.pt(g[0], g[1], { col: COL.med, label: 'G', r: 6 }); }
        if (st >= 3) { circ(Cc, O, Math.hypot(P[0][0] - O[0], P[0][1] - O[1]), COL.mtz, '4 4'); Cc.pt(O[0], O[1], { col: COL.mtz, label: 'O', r: 6 }); }
        if (st >= 4) { Cc.pt(H[0], H[1], { col: COL.alt, label: 'H', r: 6 }); Cc.line(O[0], O[1], H[0], H[1], { col: '#64748b', dash: '2 5', w: 1.4 }); } }
    });
  }

  var gens = [
    function () { var A = [R.int(-6, 6), R.int(-6, 6)], B = [R.int(-6, 6), R.int(-6, 6)], Cp = [R.int(-6, 6), R.int(-6, 6)]; if ((B[0] - A[0]) * (Cp[1] - A[1]) === (Cp[0] - A[0]) * (B[1] - A[1])) Cp[1] += 3;
      return { enun: 'Calcula el baricentro del triángulo ' + M('A(' + A + '),\\ B(' + B + '),\\ C(' + Cp + ')') + '.', campos: [{ et: 'Gₓ', v: Q.F(A[0] + B[0] + Cp[0], 3) }, { et: 'G_y', v: Q.F(A[1] + B[1] + Cp[1], 3) }], resp: [['Promedio', M('G = \\left(' + Q.tex(Q.F(A[0] + B[0] + Cp[0], 3)) + ',\\ ' + Q.tex(Q.F(A[1] + B[1] + Cp[1], 3)) + '\\right)')]] }; },
    function () { var T = R.pick([['Circuncentro', 'Mediatrices'], ['Baricentro', 'Medianas'], ['Incentro', 'Bisectrices'], ['Ortocentro', 'Alturas']]);
      return X.opcion('¿Qué rectas se cortan en el ' + T[0].toLowerCase() + '?', T[1], ['Mediatrices', 'Medianas', 'Bisectrices', 'Alturas'], [['Definición', T[0] + ' = intersección de las ' + T[1].toLowerCase() + '.']]); },
    function () { return X.opcion('¿Qué punto notable es el centro de la circunferencia que pasa por los tres vértices?', 'Circuncentro', ['Circuncentro', 'Incentro', 'Baricentro', 'Ortocentro'], [['Razón', 'Equidista de los vértices porque está en las tres mediatrices.']]); },
    function () { var m = R.pick([6, 9, 12, 15, 18]); return { enun: 'Una mediana mide ' + m + ' cm. ¿A qué distancia del vértice está el baricentro?', campos: [{ et: 'cm', v: 2 * m / 3 }], resp: [['Razón 2 : 1', M('\\tfrac{2}{3}\\cdot ' + m + ' = ' + C('sol', 2 * m / 3))]] }; },
    function () { var a = R.pick([6, 8, 10, 12]), b = R.pick([8, 6, 5, 9]), h = Math.hypot(a, b); return { enun: 'En un triángulo rectángulo de catetos ' + a + ' y ' + b + ', ¿cuánto mide el radio de la circunferencia circunscrita?', campos: [{ et: 'R', v: h / 2, tol: 0.01 }], resp: [['Circuncentro', 'Es el punto medio de la hipotenusa.'], ['Radio', M('R = \\tfrac{1}{2}\\sqrt{' + a + '^2 + ' + b + '^2} \\approx ' + C('sol', f(h / 2, 3)))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labNot, ejNot, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
