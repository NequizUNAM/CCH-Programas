/* LABORATORIOS · MAT2-U4-T11 (4.11 Teorema de Pitágoras y su recíproco) · Aprendizajes 17 y 18.
   Demostración por reacomodo (animación), altura sobre la hipotenusa (lab), lado faltante (EJ), recíproco (EJ),
   ternas pitagóricas (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, V2 = X.V2;

  function labPit() {
    var raiz = $('#lab-pit'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), a = 3, b = 4, an = null;
    function draw(t) {
      var G = X.geo(svg, 640, 320), S = 280, k = S / (a + b), A = a * k, B = b * k, o = [20, 20], p = function (x, y) { return [o[0] + x, o[1] + y]; }, e = X.suave(t);
      var T = [[[0, 0], [A, 0], [0, B], [0, A]], [[S, 0], [S - B, 0], [S, A], [0, 0]], [[S, S], [S, A], [S - A, S], [-B, 0]], [[0, S], [B, S], [0, S - A], [A, A - S]]];
      G.poly([p(0, 0), p(S, 0), p(S, S), p(0, S)], { col: '#1f2937', fill: 'rgba(201,162,39,.15)', w: 2 });
      if (e < 0.02) { G.poly([p(A, 0), p(S, A), p(S - A, S), p(0, S - A)], { col: X.COL.sol, fill: 'rgba(136,14,79,.25)' }); G.txt(p(S / 2, S / 2 + 6), 'c²', { col: X.COL.sol, size: 22 }); }
      if (e > 0.98) { G.poly([p(0, 0), p(A, 0), p(A, A), p(0, A)], { col: X.COL.x, fill: 'rgba(21,101,192,.3)' }); G.poly([p(A, A), p(S, A), p(S, S), p(A, S)], { col: X.COL.y, fill: 'rgba(46,125,50,.3)' }); G.txt(p(A / 2, A / 2 + 6), 'a²', { col: X.COL.x, size: 20 }); G.txt(p(A + B / 2, A + B / 2 + 6), 'b²', { col: X.COL.y, size: 20 }); }
      T.forEach(function (tr) { var d = [tr[3][0] * e, tr[3][1] * e]; G.poly(tr.slice(0, 3).map(function (q) { return p(q[0] + d[0], q[1] + d[1]); }), { col: '#475569', fill: 'rgba(148,163,184,.75)', w: 1.5 }); });
      var x = 330; G.txt([x, 60], 'Cuadrado grande: (a + b)²', { anchor: 'start' }); G.txt([x, 100], '4 triángulos iguales: 4 · ab/2', { anchor: 'start' });
      G.txt([x, 150], 'Antes: sobra c²', { anchor: 'start', col: X.COL.sol }); G.txt([x, 185], 'Después: sobran a² + b²', { anchor: 'start', col: e > 0.98 ? X.COL.y : '#94a3b8' }); if (e > 0.98) G.txt([x, 240], '⇒ c² = a² + b²', { anchor: 'start', col: X.COL.sol, size: 22 });
      res.innerHTML = '<p class="mb-0">Con ' + M('a = ' + a + ',\\ b = ' + b) + ': ' + M('c^2 = ' + a * a + ' + ' + b * b + ' = ' + (a * a + b * b)) + ', ' + M('c = ' + X.raizTex(a * a + b * b)) + '. Los cuatro triángulos solo se <b>trasladan</b>; el área que no cubren es la misma antes y después.</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['a', 'Cateto a', 1, 8, 1, 3], ['b', 'Cateto b', 1, 8, 1, 4]], function (v) { if (an) an.stop(); a = v.a; b = v.b; draw(0); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(3000, draw); });
  }

  function labAlt() {
    var raiz = $('#lab-alt'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['t', 'Ángulo en A (°)', 15, 75, 1, 37]], function (v) {
      var G = X.geo(svg, 640, 300), c = 10, th = V2.rad(v.t), b = c * Math.cos(th), a = c * Math.sin(th), n = b * b / c, m = a * a / c, h = Math.sqrt(m * n), s = 52, A = [60, 260], B = [60 + c * s, 260], Cp = [60 + n * s, 260 - h * s], H = [60 + n * s, 260];
      G.poly([A, H, Cp], { col: X.COL.x, fill: 'rgba(21,101,192,.2)' }); G.poly([H, B, Cp], { col: X.COL.y, fill: 'rgba(46,125,50,.2)' }); G.poly([A, B, Cp], { col: '#1f2937', fill: 'none', w: 3 });
      G.seg(Cp, H, { col: X.COL.sol, w: 2.5, dash: '5 4' }); G.recto(H, B, Cp, { s: 10 }); G.recto(Cp, A, B, { s: 12 });
      G.pt(A, 'A', { dx: -16, dy: 18 }); G.pt(B, 'B', { dy: 18 }); G.pt(Cp, 'C'); G.pt(H, 'H', { dy: 18, r: 3 });
      G.cota(A, H, 'n = ' + f(n, 2), { d: -18 }); G.cota(H, B, 'm = ' + f(m, 2), { d: -18 }); G.cota(A, Cp, 'b = ' + f(b, 2), { d: -16 }); G.cota(Cp, B, 'a = ' + f(a, 2), { d: -16 });
      res.innerHTML = '<p class="mb-0">Los tres triángulos (azul, verde y el grande) son semejantes por AA. De ahí: ' + M('a^2 = cm = 10(' + f(m, 3) + ') = ' + f(a * a, 3)) + ', ' + M('b^2 = cn = ' + f(b * b, 3)) + ' y ' + M('h^2 = mn') + '. Sumando: ' + M('a^2 + b^2 = c(m + n) = c^2 = 100') + '.</p>'; Util.tex(res);
    });
  }

  function triCuad(svg, a, b, H) {
    var G = X.geo(svg, 640, H || 300), s = Math.min(70 / Math.max(a, b), 150 / Math.hypot(a, b)), O = [300, 190], A = [O[0] + b * s, O[1]], B = [O[0], O[1] - a * s];
    var sq = function (P, Q, col, fill) { var d = [Q[0] - P[0], Q[1] - P[1]], n = [d[1], -d[0]]; return G.poly([P, Q, [Q[0] + n[0], Q[1] + n[1]], [P[0] + n[0], P[1] + n[1]]], { col: col, fill: fill }); };
    sq(A, O, X.COL.y, 'rgba(46,125,50,.2)'); sq(O, B, X.COL.x, 'rgba(21,101,192,.2)'); sq(B, A, X.COL.sol, 'rgba(136,14,79,.15)');
    G.poly([O, A, B], { col: '#1f2937', fill: 'rgba(255,255,255,.9)', w: 2.5 }); G.recto(O, A, B, { s: 10 });
    return G;
  }
  function ejPit() {
    X.ejemplo({
      raiz: '#ej-pit', id: 'MAT2-U4-T11-EJ01', propuesta: { tipo: 'c', p: '9', q: '12' },
      validar: function (v) { var p = X.parseNum(v.p), q = X.parseNum(v.q); if (p === null || q === null || p <= 0 || q <= 0) return 'Escribe longitudes positivas.'; if (v.tipo === 'a' && p <= q) return '<b>Restricción:</b> la hipotenusa (dato 1) debe ser mayor que el cateto (dato 2).'; return null; },
      preparar: function (v) { var p = X.parseNum(v.p), q = X.parseNum(v.q), ent = Number.isInteger(p) && Number.isInteger(q); if (v.tipo === 'c') { var s = p * p + q * q; return { t: 'c', a: p, b: q, c: Math.sqrt(s), s: s, ex: ent ? X.raizTex(s) : null }; } var d = p * p - q * q; return { t: 'a', c: p, b: q, a: Math.sqrt(d), s: d, ex: ent ? X.raizTex(d) : null }; },
      resumen: function (o) { return MD(C('sol', (o.t === 'c' ? 'c' : 'a') + ' = ' + (o.ex && o.ex.indexOf('sqrt') < 0 ? o.ex : (o.ex ? o.ex + '\\approx ' : '\\approx ') + f(o.t === 'c' ? o.c : o.a, 4)))); },
      pasos: function (o) { var r = o.t === 'c' ? o.c : o.a;
        return [['Teorema de Pitágoras', M('c^2 = a^2 + b^2')], o.t === 'c' ? ['Sustituye los catetos', M('c^2 = (' + f(o.a) + ')^2 + (' + f(o.b) + ')^2 = ' + f(o.a * o.a, 4) + ' + ' + f(o.b * o.b, 4) + ' = ' + f(o.s, 4))] : ['Despeja el cateto', M('a^2 = c^2 - b^2 = (' + f(o.c) + ')^2 - (' + f(o.b) + ')^2 = ' + f(o.s, 4))],
          ['Raíz cuadrada (positiva: es una longitud)', M((o.t === 'c' ? 'c' : 'a') + ' = \\sqrt{' + f(o.s, 4) + '}' + (o.ex ? ' = ' + o.ex : '') + (o.ex && o.ex.indexOf('sqrt') < 0 ? '' : ' \\approx ' + f(r, 4)))],
          ['Comprobación', M(f(o.a, 4) + '^2 + ' + f(o.b, 4) + '^2 = ' + f(o.a * o.a + o.b * o.b, 4) + ' = ' + f(o.c, 4) + '^2') + ' ✔']]; },
      dibujar: function (o, i, raiz) { var G = triCuad($('svg.mx-fig', raiz), o.a, o.b, 300), s = Math.min(70 / Math.max(o.a, o.b), 150 / Math.hypot(o.a, o.b)); G.txt([300 + o.b * s / 2, 190 + 18], 'b = ' + f(o.b, 3), { col: X.COL.y }); G.txt([292, 190 - o.a * s / 2], 'a = ' + f(o.a, 3), { anchor: 'end', col: X.COL.x }); G.txt([300 + o.b * s / 2 + 12, 190 - o.a * s / 2 - 8], 'c = ' + (i < 0 || i >= 2 || o.t === 'a' ? f(o.c, 3) : '?'), { anchor: 'start', col: X.COL.sol }); }
    });
    X.porTipo('#ej-pit', { c: { p: '9', q: '12' }, a: { p: '13', q: '5' } });
  }

  function ejRec() {
    X.ejemplo({
      raiz: '#ej-rec', id: 'MAT2-U4-T11-EJ02', propuesta: { a: '20', b: '21', c: '29' },
      validar: function (v) { var s = [v.a, v.b, v.c].map(X.parseNum); if (s.some(function (z) { return z === null || z <= 0; })) return 'Escribe tres longitudes positivas.'; var o = s.slice().sort(function (p, q) { return p - q; }); if (o[2] >= o[0] + o[1]) return '<b>Restricción:</b> no forman triángulo.'; return null; },
      preparar: function (v) { var o = [v.a, v.b, v.c].map(X.parseNum).sort(function (p, q) { return p - q; }), L = o[2] * o[2], S = o[0] * o[0] + o[1] * o[1]; return { o: o, L: L, S: S, eq: Math.abs(L - S) <= 1e-6 * L }; },
      resumen: function (z) { return '<p class="mb-0 tarjeta tarjeta--' + (z.eq ? 'ej' : 'alerta') + '">' + (z.eq ? '✔ Es rectángulo (el ángulo opuesto a ' + f(z.o[2]) + ' mide 90°).' : '✘ No es rectángulo: es ' + (z.L > z.S ? 'obtusángulo.' : 'acutángulo.')) + '</p>'; },
      pasos: function (z) { return [['Lado mayor (posible hipotenusa)', M('c = ' + f(z.o[2]))], ['Aritmético: compara', M('c^2 = ' + f(z.L, 6)) + ' y ' + M('a^2 + b^2 = ' + f(z.o[0]) + '^2 + ' + f(z.o[1]) + '^2 = ' + f(z.S, 6))],
        ['Recíproco de Pitágoras', z.eq ? 'Son iguales: el triángulo es <b>rectángulo</b> (Euclides I.48).' : 'No son iguales: no es rectángulo. Como ' + M('c^2 ' + (z.L > z.S ? '>' : '<') + ' a^2 + b^2') + ', es ' + (z.L > z.S ? 'obtusángulo' : 'acutángulo') + '.'],
        ['Geométrico', 'Construye un triángulo rectángulo con catetos ' + f(z.o[0]) + ' y ' + f(z.o[1]) + ': su hipotenusa mide ' + M('\\sqrt{' + f(z.S, 6) + '} \\approx ' + f(Math.sqrt(z.S), 4)) + (z.eq ? ', igual a c; por LLL ambos triángulos son congruentes y el ángulo es recto.' : ', distinta de c.')]]; }
    });
  }

  function ejTernas() {
    X.ejemplo({
      raiz: '#ej-ternas', id: 'MAT2-U4-T11-EJ03', propuesta: { m: '2', n: '1' },
      validar: function (v) { var m = +v.m, n = +v.n; if (!Number.isInteger(m) || !Number.isInteger(n)) return 'Escribe enteros.'; if (!(m > n && n > 0)) return '<b>Restricción:</b> se necesita m > n > 0.'; if (m > 100) return 'Usa m ≤ 100.'; return null; },
      preparar: function (v) { var m = +v.m, n = +v.n; return { m: m, n: n, a: m * m - n * n, b: 2 * m * n, c: m * m + n * n, prim: X.gcd(m, n) === 1 && (m - n) % 2 === 1 }; },
      resumen: function (o) { return MD(C('sol', '(' + o.a + ',\\ ' + o.b + ',\\ ' + o.c + ')')); },
      pasos: function (o) { return [['Fórmulas', M('a = m^2 - n^2 = ' + o.a + ',\\quad b = 2mn = ' + o.b + ',\\quad c = m^2 + n^2 = ' + o.c)], ['Comprobación', M(o.a + '^2 + ' + o.b + '^2 = ' + (o.a * o.a) + ' + ' + (o.b * o.b) + ' = ' + (o.c * o.c) + ' = ' + o.c + '^2') + ' ✔'],
        ['¿Por qué funciona?', M('(m^2 - n^2)^2 + (2mn)^2 = m^4 + 2m^2n^2 + n^4 = (m^2 + n^2)^2')], ['Primitiva', o.prim ? 'Sí: los tres números no tienen factor común (m y n coprimos, de distinta paridad).' : 'No es primitiva: es múltiplo de otra terna.']]; }
    });
  }

  var gens = [
    function () { var T = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 40, 41]]); return { enun: 'Los catetos de un triángulo rectángulo miden ' + T[0] + ' y ' + T[1] + '. ¿Cuánto mide la hipotenusa?', campos: [{ et: 'c', v: T[2] }], resp: [['Pitágoras', M('c = \\sqrt{' + T[0] * T[0] + ' + ' + T[1] * T[1] + '} = ' + C('sol', T[2]))]] }; },
    function () { var T = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [20, 21, 29]]); return { enun: 'La hipotenusa mide ' + T[2] + ' y un cateto ' + T[0] + '. ¿Cuánto mide el otro cateto?', campos: [{ et: 'b', v: T[1] }], resp: [['Despeja', M('b = \\sqrt{' + T[2] * T[2] + ' - ' + T[0] * T[0] + '} = ' + C('sol', T[1]))]] }; },
    function () { var s = R.pick([[6, 8, 10], [5, 6, 8], [7, 24, 25], [4, 5, 6], [9, 12, 16]]), L = s[2] * s[2], S = s[0] * s[0] + s[1] * s[1], ans = L === S ? 'Rectángulo' : L > S ? 'Obtusángulo' : 'Acutángulo';
      return X.opcion('Un triángulo tiene lados ' + s.join(', ') + '. Por el recíproco de Pitágoras, es…', ans, ['Rectángulo', 'Obtusángulo', 'Acutángulo'], [['Compara', M(s[2] + '^2 = ' + L + '\\ \\text{vs}\\ ' + S)]]); },
    function () { var l = R.int(2, 12); return { enun: '¿Cuánto mide la diagonal de un cuadrado de lado ' + l + '? (redondea a centésimos)', campos: [{ et: 'd', v: l * Math.SQRT2, tol: 0.01 }], resp: [['Pitágoras', M('d = \\sqrt{' + l + '^2 + ' + l + '^2} = ' + l + '\\sqrt{2} \\approx ' + C('sol', f(l * Math.SQRT2, 2)))]] }; },
    function () { var m = R.int(2, 7), n = R.int(1, m - 1); return { enun: 'Con la fórmula de Euclides y ' + M('m = ' + m + ',\\ n = ' + n) + ', ¿cuál es la hipotenusa de la terna?', campos: [{ et: 'c', v: m * m + n * n }], resp: [['Fórmula', M('c = m^2 + n^2 = ' + C('sol', m * m + n * n))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labPit, labAlt, ejPit, ejRec, ejTernas, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
