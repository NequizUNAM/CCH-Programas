/* LABORATORIOS · MAT2-U3-T06 (3.6 Clasificación de los triángulos) · Aprendizaje 7.
   Triángulo con vértices movibles clasificado en vivo (lab), clasificación por lados (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, V2 = X.V2;

  function marcasIguales(Cc, P, m) { var G = { seg: function (A, B, o) { return Cc.seg(A[0], A[1], B[0], B[1], o); } }, L = [[P[1], P[2], m.a], [P[0], P[2], m.b], [P[0], P[1], m.c]], e = 0.05;
    var grupos = []; L.forEach(function (s, i) { var g = grupos.find(function (q) { return Math.abs(q.v - s[2]) < e; }); if (g) g.k.push(i); else grupos.push({ v: s[2], k: [i] }); });
    grupos.filter(function (g) { return g.k.length > 1; }).forEach(function (g, gi) { g.k.forEach(function (i) { var A = L[i][0], B = L[i][1], Mx = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], u = [B[0] - A[0], B[1] - A[1]], n = Math.hypot(u[0], u[1]), nn = [-u[1] / n * 0.25, u[0] / n * 0.25];
      for (var t = 0; t <= gi; t++) { var c = [Mx[0] + u[0] / n * 0.18 * (t - gi / 2), Mx[1] + u[1] / n * 0.18 * (t - gi / 2)]; Cc.seg(c[0] - nn[0], c[1] - nn[1], c[0] + nn[0], c[1] + nn[1], { col: '#1f2937', w: 2 }); } }); }); }
  function labTri() {
    var svg = $('#lab-tri svg.mx-fig'), res = $('#lab-tri .mx-resumen'); if (!svg) return;
    X.triDrag(svg, { pts: [[1, 1], [9, 1], [4, 6]], snap: 0.5, draw: function (Cc, P) {
      var m = X.triMed(P), cl = X.clasifTri([m.a, m.b, m.c], [m.A, m.B, m.C]); Cc.poly(P, { col: X.COL.x, fill: cl.ang === 'rectángulo' ? 'rgba(136,14,79,.12)' : cl.ang === 'obtusángulo' ? 'rgba(239,108,0,.14)' : 'rgba(46,125,50,.12)' });
      marcasIguales(Cc, P, m);
      [['A', 0, m.A], ['B', 1, m.B], ['C', 2, m.C]].forEach(function (t) { var Pk = P[t[1]], G = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3], d = [G[0] - Pk[0], G[1] - Pk[1]], n = Math.hypot(d[0], d[1]); Cc.txt(Pk[0] + d[0] / n * 1.0, Pk[1] + d[1] / n * 1.0, f(t[2], 1) + '°', { col: Math.abs(t[2] - 90) < 0.6 ? X.COL.sol : t[2] > 90 ? X.COL.par : '#1f2937', dy: 4 }); });
      res.innerHTML = '<p class="mb-0">Lados: ' + M('a \\approx ' + f(m.a, 2) + ',\\ b \\approx ' + f(m.b, 2) + ',\\ c \\approx ' + f(m.c, 2)) + ' · Ángulos: ' + M(f(m.A, 1) + '^\\circ + ' + f(m.B, 1) + '^\\circ + ' + f(m.C, 1) + '^\\circ = ' + f(m.A + m.B + m.C, 0) + '^\\circ') + '<br>Por sus lados: <b>' + cl.lados + '</b>. Por sus ángulos: <b>' + cl.ang + '</b>. <span class="small">(Las rayitas marcan lados iguales.)</span></p>'; Util.tex(res);
    } });
  }

  function ejClas() {
    X.ejemplo({
      raiz: '#ej-clas', id: 'MAT2-U3-T06-EJ01', propuesta: { a: '6', b: '8', c: '10' },
      validar: function (v) { var s = [v.a, v.b, v.c].map(X.parseNum); if (s.some(function (z) { return z === null; })) return 'Escribe tres longitudes.'; if (s.some(function (z) { return z <= 0; })) return '<b>Restricción:</b> las longitudes son positivas.'; var o = s.slice().sort(function (p, q) { return p - q; }); if (o[2] >= o[0] + o[1]) return '<b>Restricción:</b> con esos lados no hay triángulo (' + f(o[2]) + ' ≥ ' + f(o[0]) + ' + ' + f(o[1]) + '); revisa 3.7 Desigualdad del triángulo.'; return null; },
      preparar: function (v) { var s = [v.a, v.b, v.c].map(X.parseNum), o = s.slice().sort(function (p, q) { return p - q; }); return { s: s, o: o, d: o[2] * o[2] - (o[0] * o[0] + o[1] * o[1]) }; },
      resumen: function (z) { var e = z.s[0] === z.s[1] && z.s[1] === z.s[2] ? 'equilátero' : z.s[0] === z.s[1] || z.s[1] === z.s[2] || z.s[0] === z.s[2] ? 'isósceles' : 'escaleno'; return '<p class="mb-0">Triángulo <b>' + e + '</b> y <b>' + (Math.abs(z.d) < 1e-9 ? 'rectángulo' : z.d > 0 ? 'obtusángulo' : 'acutángulo') + '</b>.</p>'; },
      pasos: function (z) { var s = z.s, o = z.o, ig = (s[0] === s[1]) + (s[1] === s[2]) + (s[0] === s[2]), e = ig === 3 ? 'equilátero' : ig === 1 ? 'isósceles' : 'escaleno', q = Math.abs(z.d) < 1e-9 ? 'rectángulo' : z.d > 0 ? 'obtusángulo' : 'acutángulo';
        return [['Compara los lados', M(f(s[0]) + ',\\ ' + f(s[1]) + ',\\ ' + f(s[2])) + ': ' + (ig === 3 ? 'los tres iguales' : ig === 1 ? 'dos iguales' : 'todos distintos') + ' → <b>' + e + '</b>.'],
          ['Lado mayor al cuadrado', M('c^2 = ' + f(o[2]) + '^2 = ' + f(o[2] * o[2], 4))], ['Suma de los cuadrados de los otros', M('a^2 + b^2 = ' + f(o[0]) + '^2 + ' + f(o[1]) + '^2 = ' + f(o[0] * o[0] + o[1] * o[1], 4))],
          ['Compara', M(f(o[2] * o[2], 4) + (Math.abs(z.d) < 1e-9 ? ' = ' : z.d > 0 ? ' > ' : ' < ') + f(o[0] * o[0] + o[1] * o[1], 4)) + ' → <b>' + q + '</b>' + (q === 'rectángulo' ? ' (recíproco del teorema de Pitágoras).' : q === 'obtusángulo' ? ': el ángulo opuesto al lado mayor es obtuso.' : ': el mayor ángulo es agudo.')],
          ['Clasificación completa', M(C('sol', '\\text{' + e + ' y ' + q + '}'))]]; },
      dibujar: function (z, i, raiz) { var a = z.o[0], b = z.o[1], c = z.o[2], x = (b * b - a * a + c * c) / (2 * c), y = Math.sqrt(Math.max(0, b * b - x * x)), P = [[0, 0], [c, 0], [x, y]], Cc = X.cartAuto($('svg.mx-fig', raiz), P, { W: 640, H: 260, eq: true, axes: false, labels: false, grid: false });
        Cc.poly(P, { col: X.COL.x }); Cc.txt(c / 2, 0, f(c), { dy: 18 }); Cc.txt(x / 2, y / 2, f(b), { dx: -16 }); Cc.txt((x + c) / 2, y / 2, f(a), { dx: 16 });
        if (Math.abs(z.d) < 1e-9 && (i < 0 || i >= 3)) Cc.pt(x, y, { col: X.COL.sol, label: '90°' }); }
    });
  }

  var gens = [
    function () { var T = R.pick([['Equilátero y acutángulo', [5, 5, 5]], ['Isósceles y obtusángulo', [5, 5, 9]], ['Isósceles y acutángulo', [6, 6, 5]], ['Escaleno y rectángulo', [6, 8, 10]], ['Escaleno y obtusángulo', [4, 6, 9]], ['Escaleno y acutángulo', [5, 6, 7]], ['Escaleno y rectángulo', [5, 12, 13]], ['Isósceles y rectángulo', [1, 1, Math.SQRT2]]]), s = T[1], o = s.slice().sort(function (p, q) { return p - q; });
      return X.opcion('Un triángulo tiene lados ' + s.map(function (x) { return Number.isInteger(x) ? x : '√2'; }).join(', ') + '. ¿Cómo se clasifica?', T[0], ['Equilátero y acutángulo', 'Isósceles y obtusángulo', 'Isósceles y acutángulo', 'Escaleno y rectángulo', 'Escaleno y obtusángulo', 'Escaleno y acutángulo', 'Isósceles y rectángulo'], [['Lados', T[0].split(' y ')[0] + '.'], ['Ángulos', M(f(o[2] * o[2], 3) + '\\ \\text{vs}\\ ' + f(o[0] * o[0] + o[1] * o[1], 3))]]); },
    function () { return X.opcion('¿Cuál de estos triángulos <b>no</b> puede existir?', 'Equilátero rectángulo', ['Equilátero rectángulo', 'Isósceles rectángulo', 'Escaleno obtusángulo', 'Isósceles acutángulo'], [['Razón', 'En un equilátero los tres ángulos miden 60°.']]); },
    function () { var A = R.int(20, 80), B = R.int(20, 170 - A), Cc = 180 - A - B, mx = Math.max(A, B, Cc), ans = mx === 90 ? 'Rectángulo' : mx > 90 ? 'Obtusángulo' : 'Acutángulo';
      return X.opcion('Dos ángulos de un triángulo miden ' + A + '° y ' + B + '°. ¿Cómo se clasifica por sus ángulos?', ans, ['Acutángulo', 'Rectángulo', 'Obtusángulo'], [['Tercer ángulo', M('180 - ' + A + ' - ' + B + ' = ' + Cc)], ['Mayor', mx + '° → ' + ans.toLowerCase()]]); },
    function () { var b = R.int(4, 12), l = R.int(b, 15); return { enun: 'Un triángulo isósceles tiene base ' + b + ' cm y lados iguales de ' + l + ' cm. ¿Cuál es su perímetro?', campos: [{ et: 'cm', v: b + 2 * l }], resp: [['Isósceles', 'Dos lados iguales: ' + M(b + ' + 2(' + l + ') = ' + C('sol', b + 2 * l))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labTri, ejClas, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
