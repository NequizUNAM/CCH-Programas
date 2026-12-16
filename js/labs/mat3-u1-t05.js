/* LABORATORIOS · MAT3-U1-T05 (1.5 Resolución de triángulos oblicuángulos) · Aprendizajes 7, 8 y 9.
   Ley de senos con circunferencia circunscrita (lab), corrección −2ab cos C (lab), resolución por casos LLL, LAL, ALA, AAL y LLA (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, T = X.T, V2 = X.V2;
  var S = '\\operatorname{sen}';
  function circun(A, B, Cc) { var d = 2 * (A[0] * (B[1] - Cc[1]) + B[0] * (Cc[1] - A[1]) + Cc[0] * (A[1] - B[1])), a2 = A[0] * A[0] + A[1] * A[1], b2 = B[0] * B[0] + B[1] * B[1], c2 = Cc[0] * Cc[0] + Cc[1] * Cc[1];
    return [(a2 * (B[1] - Cc[1]) + b2 * (Cc[1] - A[1]) + c2 * (A[1] - B[1])) / d, (a2 * (Cc[0] - B[0]) + b2 * (A[0] - Cc[0]) + c2 * (B[0] - A[0])) / d]; }

  function labSenos() {
    var raiz = $('#lab-senos'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['A', 'Ángulo A (°)', 15, 120, 1, 50], ['B', 'Ángulo B (°)', 15, 120, 1, 65], ['c', 'Lado c', 4, 10, 0.5, 7]], function (v) {
      if (v.A + v.B >= 170) { res.innerHTML = '<p class="lab-msg tarjeta tarjeta--alerta mb-0"><b>Restricción:</b> A + B debe ser menor que 180° para que exista C.</p>'; return; }
      var t = X.resolver('ALA', v)[0], d = X.dibujaTri(svg, t, { W: 640, H: 320, pad: 70 }), G = d.G, P = d.P, O = circun(P[0], P[1], P[2]), rr = V2.dist(O, P[0]);
      G.circ(O, rr, { col: '#94a3b8', w: 1.4, dash: '6 5', back: true });
      var foot = function (Cp, A, B) { var u = V2.sub(B, A), k = ((Cp[0] - A[0]) * u[0] + (Cp[1] - A[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1]); return V2.add(A, V2.mul(u, k)); };
      var H = foot(P[2], P[0], P[1]); G.seg(P[2], H, { col: X.COL.sol, w: 2.2, dash: '5 4' }); G.txt(V2.mid(P[2], H), 'h', { dx: 10, col: X.COL.sol });
      var k = t.a / T.sen(t.A);
      res.innerHTML = X.htable(['Par', 'Razón', 'Valor'], [[M('a,\\ A'), M('\\tfrac{' + f(t.a, 3) + '}{' + S + ' ' + f(t.A, 1) + '^\\circ}'), f(t.a / T.sen(t.A), 4)], [M('b,\\ B'), M('\\tfrac{' + f(t.b, 3) + '}{' + S + ' ' + f(t.B, 1) + '^\\circ}'), f(t.b / T.sen(t.B), 4)], [M('c,\\ C'), M('\\tfrac{' + f(t.c, 3) + '}{' + S + ' ' + f(t.C, 1) + '^\\circ}'), f(t.c / T.sen(t.C), 4)]]) +
        '<p class="mb-0">Las tres razones valen lo mismo, ' + M('2R \\approx ' + f(k, 4)) + ' (diámetro de la circunferencia punteada). La altura cumple ' + M('h = b\\,' + S + 'A = a\\,' + S + 'B \\approx ' + f(t.b * T.sen(t.A), 3)) + '.</p>'; Util.tex(res);
    });
  }

  function labCosenos() {
    var raiz = $('#lab-cosenos'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['a', 'Lado a', 2, 8, 0.5, 5], ['b', 'Lado b', 2, 8, 0.5, 6], ['C', 'Ángulo C (°)', 10, 170, 1, 70]], function (v) {
      var G = X.geo(svg, 640, 320), s = 24, Cp = [70, 270], B = [70 + v.a * s, 270], A = [70 + v.b * s * T.cos(v.C), 270 - v.b * s * T.sen(v.C)], c2 = v.a * v.a + v.b * v.b - 2 * v.a * v.b * T.cos(v.C);
      G.poly([Cp, B, A], { col: X.COL.x, fill: 'rgba(21,101,192,.12)' }); G.ang(Cp, B, A, { label: v.C + '°', col: X.COL.par, r: 26 }); G.cota(Cp, B, 'a', { d: 16 }); G.cota(A, Cp, 'b', { d: 16 }); G.cota(B, A, 'c ≈ ' + f(Math.sqrt(c2), 2), { d: 16, col: X.COL.sol });
      var x0 = 380, k = 210 / 160, bar = function (y, val, col, txt) { var w = Math.abs(val) * k, x = val >= 0 ? x0 : x0 - w; G.poly([[x, y], [x + w, y], [x + w, y + 22], [x, y + 22]], { col: col, fill: col, w: 1 }); G.txt([x0 + 232, y + 16], txt, { anchor: 'end', col: '#1f2937' }); };
      G.seg([x0, 40], [x0, 260], { col: '#334155', w: 1.5 });
      bar(50, v.a * v.a, X.COL.x, 'a² = ' + f(v.a * v.a, 2)); bar(90, v.b * v.b, X.COL.y, 'b² = ' + f(v.b * v.b, 2)); bar(130, -2 * v.a * v.b * T.cos(v.C), X.COL.par, '−2ab cos C = ' + f(-2 * v.a * v.b * T.cos(v.C), 2)); bar(190, c2, X.COL.sol, 'c² = ' + f(c2, 2));
      var tipo = Math.abs(v.C - 90) < 0.5 ? 'C = 90°: el término de corrección es 0 y queda Pitágoras.' : v.C > 90 ? 'C obtuso: cos C < 0, la corrección <b>suma</b> y c² > a² + b².' : 'C agudo: cos C > 0, la corrección <b>resta</b> y c² < a² + b².';
      res.innerHTML = '<p class="mb-0">' + M('c^2 = ' + f(v.a * v.a, 2) + ' + ' + f(v.b * v.b, 2) + ' - 2(' + f(v.a) + ')(' + f(v.b) + ')\\cos ' + v.C + '^\\circ \\approx ' + f(c2, 3)) + '. ' + tipo + '</p>'; Util.tex(res);
    });
  }

  var MAPA = { LAL: { p: '120', q: '85', r: '64' }, LLL: { p: '7', q: '8', r: '13' }, ALA: { p: '52', q: '71', r: '300' }, AAL: { p: '40', q: '75', r: '18' }, LLA: { p: '8', q: '10', r: '40' } };
  var ETQ = { LAL: ['b', 'c', 'A'], LLL: ['a', 'b', 'c'], ALA: ['A', 'B', 'c'], AAL: ['A', 'B', 'a'], LLA: ['a', 'b', 'A'] };
  function ejObl() {
    X.ejemplo({
      raiz: '#ej-obl', id: 'MAT3-U1-T05-EJ01', propuesta: { caso: 'LAL', p: '120', q: '85', r: '64' },
      validar: function (v) { var o = X.nums(v, ['p', 'q', 'r']); if (!o) return 'Escribe tres números.'; if (o.p <= 0 || o.q <= 0 || o.r <= 0) return 'Los lados y ángulos deben ser positivos.';
        var c = v.caso; if (c === 'LLL') { var s = [o.p, o.q, o.r].sort(function (a, b) { return a - b; }); if (s[2] >= s[0] + s[1]) return '<b>Restricción (desigualdad del triángulo):</b> el lado mayor debe ser menor que la suma de los otros dos.'; }
        if (c === 'LAL' && o.r >= 180) return 'El ángulo debe ser menor que 180°.'; if ((c === 'ALA' || c === 'AAL') && o.p + o.q >= 180) return '<b>Restricción:</b> A + B debe ser menor que 180°.'; if (c === 'LLA' && o.r >= 180) return 'El ángulo debe ser menor que 180°.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['p', 'q', 'r']), e = ETQ[v.caso], d = {}; d[e[0]] = o.p; d[e[1]] = o.q; d[e[2]] = o.r; return { caso: v.caso, d: d, sol: X.resolver(v.caso, d) }; },
      resumen: function (o) { if (!o.sol.length) return '<p class="tarjeta tarjeta--alerta mb-0">✘ No existe ningún triángulo con esos datos.</p>';
        return o.sol.map(function (t, i) { return MD((o.sol.length > 1 ? '\\text{Triángulo ' + (i + 1) + ':}\\ ' : '') + C('sol', 'a \\approx ' + f(t.a, 3) + ',\\ b \\approx ' + f(t.b, 3) + ',\\ c \\approx ' + f(t.c, 3) + ',\\ A \\approx ' + X.gtex(t.A) + ',\\ B \\approx ' + X.gtex(t.B) + ',\\ C \\approx ' + X.gtex(t.C) + ',\\ \\text{Área} \\approx ' + f(t.area, 3))); }).join(''); },
      pasos: function (o) {
        var d = o.d, t = o.sol[0], s = [['Identifica el caso', '<b>' + o.caso + '</b> · datos: ' + ETQ[o.caso].map(function (k) { return M(k + ' = ' + f(d[k]) + (k === k.toUpperCase() ? '^\\circ' : '')); }).join(', ')]];
        if (o.caso === 'LLL') { s.push(['Ley de cosenos para A', M('\\cos A = \\dfrac{b^2 + c^2 - a^2}{2bc} = \\dfrac{' + f(d.b) + '^2 + ' + f(d.c) + '^2 - ' + f(d.a) + '^2}{2(' + f(d.b) + ')(' + f(d.c) + ')} \\approx ' + f(T.cos(t.A), 5) + ' \\Rightarrow A \\approx ' + X.gtex(t.A))]);
          s.push(['Ley de cosenos para B', M('\\cos B = \\dfrac{a^2 + c^2 - b^2}{2ac} \\approx ' + f(T.cos(t.B), 5) + ' \\Rightarrow B \\approx ' + X.gtex(t.B))]); s.push(['Suma de ángulos', M('C = 180^\\circ - A - B \\approx ' + X.gtex(t.C))]); }
        if (o.caso === 'LAL') { s.push(['Ley de cosenos: tercer lado', M('a^2 = b^2 + c^2 - 2bc\\cos A = ' + f(d.b) + '^2 + ' + f(d.c) + '^2 - 2(' + f(d.b) + ')(' + f(d.c) + ')\\cos ' + f(d.A) + '^\\circ \\approx ' + f(t.a * t.a, 3) + ' \\Rightarrow a \\approx ' + f(t.a, 3))]);
          s.push(['Ley de cosenos para B (evita la ambigüedad del seno)', M('\\cos B = \\dfrac{a^2 + c^2 - b^2}{2ac} \\approx ' + f(T.cos(t.B), 5) + ' \\Rightarrow B \\approx ' + X.gtex(t.B))]); s.push(['Suma de ángulos', M('C \\approx ' + X.gtex(t.C))]); }
        if (o.caso === 'ALA' || o.caso === 'AAL') { s.push(['Tercer ángulo', M('C = 180^\\circ - ' + f(d.A) + '^\\circ - ' + f(d.B) + '^\\circ = ' + X.gtex(t.C))]); var kn = o.caso === 'ALA' ? 'c' : 'a', kA = o.caso === 'ALA' ? 'C' : 'A', K = d[kn] / T.sen(o.caso === 'ALA' ? t.C : d.A);
          s.push(['Razón conocida (ley de senos)', M('\\dfrac{' + kn + '}{' + S + kA + '} = \\dfrac{' + f(d[kn]) + '}{' + S + ' ' + f(o.caso === 'ALA' ? t.C : d.A, 2) + '^\\circ} \\approx ' + f(K, 4))]);
          s.push(['Despeja los lados', M(['a', 'b', 'c'].filter(function (z) { return z !== kn; }).map(function (z) { return z + ' = ' + f(K, 4) + '\\,' + S + ' ' + f(t[z.toUpperCase()], 2) + '^\\circ \\approx ' + f(t[z], 3); }).join(',\\quad '))]); }
        if (o.caso === 'LLA') { var sB = d.b * T.sen(d.A) / d.a; s.push(['Ley de senos para B', M(S + 'B = \\dfrac{b\\,' + S + 'A}{a} = \\dfrac{' + f(d.b) + '\\,' + S + ' ' + f(d.A) + '^\\circ}{' + f(d.a) + '} \\approx ' + f(sB, 5))]);
          if (sB > 1) s.push(['¿Existe?', M(S + 'B > 1') + ' es imposible: el lado ' + M('a') + ' es demasiado corto para cerrar el triángulo. <b>No hay solución.</b>']);
          else { s.push(['Dos candidatos', M('B_1 \\approx ' + X.gtex(T.asen(sB)) + ',\\quad B_2 = 180^\\circ - B_1 \\approx ' + X.gtex(180 - T.asen(sB)))]); s.push(['¿Cabe C?', o.sol.length === 2 ? 'Ambos dejan ' + M('C > 0') + ': hay <b>dos triángulos</b> (caso ambiguo).' : 'Solo ' + M('B_1') + ' deja espacio para ' + M('C') + ': hay <b>un triángulo</b>.']);
            o.sol.forEach(function (z, i) { s.push(['Triángulo ' + (i + 1), M('C \\approx ' + X.gtex(z.C) + ',\\ c = \\dfrac{a\\,' + S + 'C}{' + S + 'A} \\approx ' + f(z.c, 3))]); }); } }
        if (t) s.push(['Área', M('\\tfrac12\\,bc\\,' + S + 'A \\approx \\tfrac12(' + f(t.b, 3) + ')(' + f(t.c, 3) + ')\\,' + S + ' ' + f(t.A, 2) + '^\\circ \\approx ' + f(t.area, 3)) + (o.sol.length > 1 ? ' (triángulo 1)' : '')]);
        return s;
      },
      dibujar: function (o, i, raiz) { var sv = $('svg.mx-fig', raiz); if (!o.sol.length) { X.geo(sv, 640, 300).txt([320, 150], 'Sin solución', { col: X.COL.res, size: 22 }); return; }
        X.dibujaTri(sv, o.sol[0], { W: 640, H: 300, pad: 50 }); }
    });
    X.porTipo('#ej-obl', MAPA);
  }

  var gens = [
    function () { var A = R.int(30, 70), B = R.int(30, 70), a = R.int(5, 20), Cc = 180 - A - B, b = a * T.sen(B) / T.sen(A); return { enun: 'En un triángulo, ' + M('A = ' + A + '^\\circ,\\ B = ' + B + '^\\circ,\\ a = ' + a) + '. Calcula ' + M('C') + ' y ' + M('b') + ' (a centésimos).', campos: [{ et: 'C (°)', v: Cc }, { et: 'b', v: b, tol: 0.01 }],
      resp: [['Ángulos', M('C = 180 - ' + A + ' - ' + B + ' = ' + Cc + '^\\circ')], ['Ley de senos', M('b = \\dfrac{' + a + '\\,' + S + ' ' + B + '^\\circ}{' + S + ' ' + A + '^\\circ} \\approx ' + C('sol', f(b, 2)))]] }; },
    function () { var a = R.int(4, 12), b = R.int(4, 12), Cg = R.int(30, 140), c = Math.sqrt(a * a + b * b - 2 * a * b * T.cos(Cg)); return { enun: 'Dos lados miden ' + a + ' y ' + b + ' y forman un ángulo de ' + Cg + '°. Calcula el tercer lado (a centésimos).', campos: [{ et: 'c', v: c, tol: 0.01 }],
      resp: [['Ley de cosenos', M('c = \\sqrt{' + a + '^2 + ' + b + '^2 - 2(' + a + ')(' + b + ')\\cos ' + Cg + '^\\circ} \\approx ' + C('sol', f(c, 2)))]] }; },
    function () { var s = R.pick([[5, 7, 8], [3, 5, 7], [7, 8, 13], [4, 5, 6], [6, 7, 9]]), ang = T.acos((s[0] * s[0] + s[1] * s[1] - s[2] * s[2]) / (2 * s[0] * s[1])); return { enun: 'Un triángulo mide ' + s.join(', ') + '. Calcula el ángulo opuesto al lado ' + s[2] + ' (a décimos de grado).', campos: [{ et: 'Ángulo (°)', v: ang, tol: 0.06 }],
      resp: [['Ley de cosenos', M('\\cos C = \\dfrac{' + s[0] + '^2 + ' + s[1] + '^2 - ' + s[2] + '^2}{2(' + s[0] + ')(' + s[1] + ')} \\Rightarrow C \\approx ' + C('sol', f(ang, 1) + '^\\circ'))]] }; },
    function () { var c = R.pick(['LLL', 'LAL', 'ALA', 'LLA']), ok = { LLL: 'Ley de cosenos', LAL: 'Ley de cosenos', ALA: 'Ley de senos', LLA: 'Ley de senos (revisar el caso ambiguo)' }[c];
      return X.opcion('Conoces ' + { LLL: 'los tres lados', LAL: 'dos lados y el ángulo entre ellos', ALA: 'dos ángulos y el lado entre ellos', LLA: 'dos lados y un ángulo no comprendido' }[c] + '. ¿Qué usas primero?', ok, ['Ley de cosenos', 'Ley de senos', 'Ley de senos (revisar el caso ambiguo)', 'Teorema de Pitágoras'], [['Tabla de casos', c + ' → ' + ok]]); },
    function () { var d = R.int(100, 400), A = R.int(40, 75), B = R.int(40, 75), Cc = 180 - A - B, x = d * T.sen(B) / T.sen(Cc); return { enun: 'Para medir el ancho de un río se marcan A y B en una orilla, a ' + d + ' m. Desde A y B se ve un árbol P en la otra orilla con ángulos ' + M('\\angle PAB = ' + A + '^\\circ') + ' y ' + M('\\angle PBA = ' + B + '^\\circ') + '. Calcula AP (a décimos).', campos: [{ et: 'AP (m)', v: x, tol: 0.06 }],
      resp: [['Ángulo en P', M('180 - ' + A + ' - ' + B + ' = ' + Cc + '^\\circ')], ['Ley de senos', M('AP = \\dfrac{' + d + '\\,' + S + ' ' + B + '^\\circ}{' + S + ' ' + Cc + '^\\circ} \\approx ' + C('sol', f(x, 1)))]] }; },
    function () { var a = R.int(5, 15), b = R.int(5, 15), Cg = R.int(30, 150); return { enun: 'Un terreno triangular tiene lados de ' + a + ' m y ' + b + ' m que forman ' + Cg + '°. Calcula su área (a centésimos).', campos: [{ et: 'Área (m²)', v: 0.5 * a * b * T.sen(Cg), tol: 0.01 }], resp: [['Área', M('\\tfrac12(' + a + ')(' + b + ')\\,' + S + ' ' + Cg + '^\\circ \\approx ' + C('sol', f(0.5 * a * b * T.sen(Cg), 2)))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labSenos, labCosenos, ejObl, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
