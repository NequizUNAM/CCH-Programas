/* LABORATORIOS · MAT2-U4-T07 (4.7 Criterios de semejanza) · Aprendizaje 12.
   Familia de triángulos con los mismos ángulos (animación), ¿qué criterio aplica? (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, rad = X.V2.rad;

  function labAA() {
    var raiz = $('#lab-aa'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), A = 50, B = 65, an = null, esc = 1;
    function tri(Ad, Bd, c) { var a = rad(Ad), b = rad(Bd), x = c * Math.tan(b) / (Math.tan(a) + Math.tan(b)); return [[0, 0], [c, 0], [x, x * Math.tan(a)]]; }
    function draw() {
      var h1 = tri(A, B, 1)[2][1], fit = Math.min(1, 255 / (330 * h1)), G = X.geo(svg, 640, 300), cols = ['rgba(21,101,192,.18)', 'rgba(46,125,50,.18)', 'rgba(239,108,0,.2)', 'rgba(136,14,79,.15)'], base = [40, 280];
      [0.35, 0.6, 0.85, 1.1].forEach(function (s, i) { var P = tri(A, B, 300 * s * esc * fit).map(function (p) { return [base[0] + p[0], base[1] - p[1]]; }); G.poly(P, { col: '#475569', fill: cols[i], w: 1.4 }); });
      var P0 = tri(A, B, 300 * 1.1 * esc * fit).map(function (p) { return [base[0] + p[0], base[1] - p[1]]; }); G.ang(P0[0], P0[1], P0[2], { label: A + '°', r: 40, col: X.COL.x }); G.ang(P0[1], P0[2], P0[0], { label: B + '°', r: 40, col: X.COL.y });
      res.innerHTML = '<p class="mb-0">Todos los triángulos tienen ' + M('\\angle A = ' + A + '^\\circ') + ' y ' + M('\\angle B = ' + B + '^\\circ') + ' (y por lo tanto ' + M('\\angle C = ' + (180 - A - B) + '^\\circ') + '): comparten el vértice A y sus lados opuestos son paralelos. Son <b>semejantes</b> (criterio <b>AA</b>), aunque de distinto tamaño.</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['A', '∠A (°)', 20, 85, 1, 50], ['B', '∠B (°)', 20, 85, 1, 65]], function (v) { if (an) an.stop(); if (v.A + v.B >= 165) v.B = 164 - v.A; A = v.A; B = v.B; esc = 1; draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(2500, function (t) { esc = 0.3 + 0.7 * X.suave(t); draw(); }); });
  }

  function lista(s) { return s.split(';').map(function (t) { return X.parseNum(t.trim()); }); }
  function ejCrit() {
    X.ejemplo({
      raiz: '#ej-crit', id: 'MAT2-U4-T07-EJ01', propuesta: { tipo: 'lll', a: '5; 7; 8', b: '7.5; 10.5; 12' },
      validar: function (v) { var a = lista(v.a), b = lista(v.b), n = v.tipo === 'aa' ? 2 : 3; if (a.length !== n || b.length !== n || a.concat(b).some(function (z) { return z === null || z <= 0; })) return 'Escribe ' + n + ' datos positivos por triángulo' + (v.tipo === 'lal' ? ' (lado; lado; ángulo comprendido)' : v.tipo === 'aa' ? ' (ángulo; ángulo)' : '') + ', separados por punto y coma.';
        if (v.tipo === 'aa' && (a[0] + a[1] >= 180 || b[0] + b[1] >= 180)) return '<b>Restricción:</b> dos ángulos de un triángulo suman menos de 180°.'; if (v.tipo === 'lal' && (a[2] >= 180 || b[2] >= 180)) return '<b>Restricción:</b> el ángulo debe ser menor que 180°.'; return null; },
      preparar: function (v) { return { t: v.tipo, a: lista(v.a), b: lista(v.b) }; },
      pasos: function (o) { var a = o.a, b = o.b, S = [];
        if (o.t === 'lll') { var x = a.slice().sort(function (p, q) { return p - q; }), y = b.slice().sort(function (p, q) { return p - q; }), k = y.map(function (z, i) { return z / x[i]; }), ok = Math.abs(k[0] - k[1]) < 1e-6 && Math.abs(k[1] - k[2]) < 1e-6;
          S.push(['Ordena', M('(' + x.map(f).join(',\\ ') + ')\\ \\text{y}\\ (' + y.map(f).join(',\\ ') + ')')], ['Cocientes', M(k.map(function (z) { return f(z, 4); }).join(',\\ '))], ['Criterio LLL', ok ? 'Los tres cocientes son iguales: ' + M(C('sol', '\\text{semejantes},\\ k = ' + f(k[0], 4))) : M(C('res', '\\text{No semejantes}')) + ': los cocientes difieren.']); }
        if (o.t === 'lal') { var k1 = b[0] / a[0], k2 = b[1] / a[1], ok2 = Math.abs(k1 - k2) < 1e-6 && Math.abs(a[2] - b[2]) < 1e-9;
          S.push(['Lados que forman el ángulo', M('\\dfrac{' + f(b[0]) + '}{' + f(a[0]) + '} = ' + f(k1, 4) + ',\\quad \\dfrac{' + f(b[1]) + '}{' + f(a[1]) + '} = ' + f(k2, 4))], ['Ángulo comprendido', M(f(a[2]) + '^\\circ' + (a[2] === b[2] ? ' = ' : ' \\neq ') + f(b[2]) + '^\\circ')], ['Criterio LAL', ok2 ? M(C('sol', '\\text{semejantes}')) + ' con razón ' + M(f(k1, 4)) + '.' : M(C('res', '\\text{No se cumple LAL}')) + '.']); }
        if (o.t === 'aa') { var c1 = 180 - a[0] - a[1], c2 = 180 - b[0] - b[1], s1 = a.concat([c1]).sort(function (p, q) { return p - q; }), s2 = b.concat([c2]).sort(function (p, q) { return p - q; }), ok3 = s1.every(function (z, i) { return Math.abs(z - s2[i]) < 1e-9; });
          S.push(['Tercer ángulo de cada uno', M(f(c1) + '^\\circ') + ' y ' + M(f(c2) + '^\\circ')], ['Compara los ángulos', M('(' + s1.map(f).join(',\\ ') + ')\\ \\text{vs}\\ (' + s2.map(f).join(',\\ ') + ')')], ['Criterio AA', ok3 ? 'Coinciden: ' + M(C('sol', '\\text{semejantes}')) + '.' : M(C('res', '\\text{No semejantes}')) + '.']); }
        return S; }
    });
    X.porTipo('#ej-crit', { lll: { a: '5; 7; 8', b: '7.5; 10.5; 12' }, lal: { a: '4; 6; 50', b: '10; 15; 50' }, aa: { a: '40; 75', b: '65; 40' } });
  }

  var gens = [
    function () { var A = R.int(30, 70), B = R.int(30, 70); return X.opcion('Dos triángulos tienen ángulos de ' + A + '° y ' + B + '° el primero, y de ' + B + '° y ' + (180 - A - B) + '° el segundo. ¿Son semejantes?', 'Sí, por AA', ['Sí, por AA', 'No', 'Solo si los lados son iguales'], [['Tercer ángulo', 'Del primero: ' + (180 - A - B) + '°. Comparten dos ángulos.']]); },
    function () { var a = R.int(3, 6), b = R.int(4, 9), k = R.pick([2, 3, 1.5]), ang = R.int(30, 120); return X.opcion('△1: lados ' + a + ' y ' + b + ' con ángulo comprendido de ' + ang + '°. △2: lados ' + a * k + ' y ' + b * k + ' con ángulo comprendido de ' + ang + '°. ¿Qué criterio aplica?', 'LAL de semejanza', ['LAL de semejanza', 'LLL de semejanza', 'AA', 'Ninguno'], [['Razón', M('\\tfrac{' + a * k + '}{' + a + '} = \\tfrac{' + b * k + '}{' + b + '} = ' + k) + ' y el ángulo comprendido es igual.']]); },
    function () { var s = [4, 6, 9], k = R.pick([1.5, 2, 2.5]); return { enun: 'Los lados de un triángulo miden 4, 6 y 9. Otro triángulo semejante tiene lado mayor ' + 9 * k + '. ¿Cuánto mide su lado menor?', campos: [{ et: 'Lado menor', v: 4 * k }], resp: [['LLL', M('k = \\tfrac{' + 9 * k + '}{9} = ' + k)], ['Menor', M('4\\cdot ' + k + ' = ' + C('sol', 4 * k))]] }; },
    function () { return X.opcion('Una recta paralela a un lado de un triángulo corta a los otros dos. ¿Por qué el triángulo pequeño es semejante al grande?', 'Por AA: comparten un ángulo y los otros son correspondientes entre paralelas', ['Por AA: comparten un ángulo y los otros son correspondientes entre paralelas', 'Por LLL', 'Por LAL', 'No son semejantes'], [['Paralelas', 'Ángulos correspondientes iguales.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labAA, ejCrit, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
