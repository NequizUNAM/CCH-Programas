/* LABORATORIOS · MAT2-U4-T04 (4.4 Problemas con congruencia) · Aprendizaje 7.
   Ancho de un río con triángulos congruentes (animación), cálculo del ancho (EJ), lados correspondientes algebraicos (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, V2 = X.V2, V = V2.V;

  /* esquema: orilla en y = yb, árbol T al otro lado; A frente a T; se camina hacia la derecha */
  function escena(G, d, w, t, H) {
    var yb = 95, s = Math.min(240 / (2 * d), 160 / w), x0 = 80, A = V(x0, yb), T = V(x0, yb - w * s * 0.45), E = V(x0 + d * s, yb), D = V(x0 + 2 * d * s, yb), Cp = V(x0 + 2 * d * s, yb + w * s * 0.45);
    G.poly([V(20, 10), V(620, 10), V(620, yb - 6), V(20, yb - 6)], { col: 'none', fill: 'rgba(59,130,246,.22)' }); G.txt([560, 30], 'río', { col: '#1d4ed8' });
    G.pt(T, 'T (árbol)', { col: '#2E7D32', r: 7 }); G.pt(A, 'A', { dx: -16, dy: 18 });
    var e = function (a, b) { return Math.max(0, Math.min(1, t * 4 - a)) ; };
    var p1 = V2.lerp(A, E, X.suave(e(0))), p2 = V2.lerp(E, D, X.suave(e(1))), p3 = V2.lerp(D, Cp, X.suave(e(2)));
    G.seg(A, p1, { col: '#1f2937', w: 3 }); if (t > 0.25) { G.pt(E, 'E (estaca)', { col: X.COL.par, dy: 20 }); G.seg(E, p2, { col: '#1f2937', w: 3 }); } if (t > 0.5) { G.pt(D, 'D', { dy: -10 }); G.recto(D, E, Cp, { s: 12 }); G.seg(D, p3, { col: '#1f2937', w: 3 }); }
    if (t > 0.75) { G.pt(Cp, 'C', { dy: 20 }); var q = X.suave(e(3)); G.seg(T, V2.lerp(T, Cp, q), { col: X.COL.par, w: 1.8, dash: '6 4' }); }
    if (t >= 1) { G.poly([A, T, E], { col: '#1565C0', fill: 'rgba(21,101,192,.2)', w: 1.5 }); G.poly([D, Cp, E], { col: '#2E7D32', fill: 'rgba(46,125,50,.2)', w: 1.5 }); G.recto(A, T, E, { s: 12 }); G.marca(A, E, 1); G.marca(E, D, 1); G.cota(A, T, 'ancho = ?', { d: -16 }); G.cota(D, Cp, f(w) + ' m', { d: -18 }); }
  }

  function labRio() {
    var raiz = $('#lab-rio'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), d = 30, w = 42, an = null;
    function draw(t) { escena(X.geo(svg, 640, 320), d, w, t); res.innerHTML = '<p class="mb-0">' + (t < 1 ? 'Recorrido: de A a la estaca E (' + d + ' m), otros ' + d + ' m hasta D, giro de 90° y caminar hasta ver E y el árbol alineados.' : 'En △ATE y △DCE: ' + M('AE = ED') + ' (pasos iguales), ' + M('\\angle A = \\angle D = 90^\\circ') + ' y ' + M('\\angle AET = \\angle DEC') + ' (opuestos por el vértice). Por <b>ALA</b> son congruentes y ' + M('AT = DC = ' + C('sol', w + '\\text{ m}')) + '.') + '</p>'; Util.tex(res); }
    X.sliders($('.ctl', raiz), [['d', 'Pasos hasta la estaca (m)', 10, 50, 1, 30], ['w', 'Ancho real del río (m)', 10, 80, 1, 42]], function (v) { if (an) an.stop(); d = v.d; w = v.w; draw(1); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(5000, draw); });
  }

  function ejRio() {
    X.ejemplo({
      raiz: '#ej-rio', id: 'MAT2-U4-T04-EJ01', propuesta: { d: '30', w: '42' },
      validar: function (v) { var d = X.parseNum(v.d), w = X.parseNum(v.w); if (d === null || w === null || d <= 0 || w <= 0) return 'Escribe distancias positivas.'; return null; },
      preparar: function (v) { return { d: X.parseNum(v.d), w: X.parseNum(v.w) }; },
      resumen: function (o) { return MD(C('sol', '\\text{ancho} = AT = ' + f(o.w) + '\\text{ m}')); },
      pasos: function (o) { return [['Triángulos', '△ATE (A, árbol, estaca) y △DCE (D, punto final, estaca).'], ['Lado', M('AE = ED = ' + f(o.d) + '\\text{ m}') + ' (se midieron iguales).'], ['Ángulos adyacentes al lado', M('\\angle TAE = \\angle CDE = 90^\\circ') + ' (se camina perpendicular) y ' + M('\\angle AET = \\angle DEC') + ' (opuestos por el vértice).'],
        ['Criterio', M('\\triangle ATE\\cong\\triangle DCE') + ' por <b>ALA</b>.'], ['Lados correspondientes', M('AT = DC = ' + C('sol', f(o.w) + '\\text{ m}')) + '. Se midió el río sin cruzarlo.']]; },
      dibujar: function (o, i, raiz) { escena(X.geo($('svg.mx-fig', raiz), 640, 260), o.d, o.w, i < 0 ? 1 : Math.min(1, (i + 1) / 4)); }
    });
  }

  function ejAlg() {
    X.ejemplo({
      raiz: '#ej-alg', id: 'MAT2-U4-T04-EJ02', propuesta: { a1: '3', b1: '2', a2: '5', b2: '-6' },
      validar: function (v) { var k = ['a1', 'b1', 'a2', 'b2'].map(function (c) { return Q.parse(v[c]); }); if (k.some(function (z) { return !z; })) return 'Escribe números.'; if (Q.eq(k[0], k[2])) return '<b>Restricción:</b> con a₁ = a₂ no se puede despejar x.'; return null; },
      preparar: function (v) { var a1 = Q.parse(v.a1), b1 = Q.parse(v.b1), a2 = Q.parse(v.a2), b2 = Q.parse(v.b2), x = Q.div(Q.sub(b2, b1), Q.sub(a1, a2)); return { a1: a1, b1: b1, a2: a2, b2: b2, x: x, L: Q.add(Q.mul(a1, x), b1) }; },
      resumen: function (o) { return MD(C('sol', 'x = ' + Q.tex(o.x) + ',\\quad AB = DE = ' + Q.tex(o.L))); },
      pasos: function (o) { var e1 = X.linTex({ a: o.a1, b: o.b1 }), e2 = X.linTex({ a: o.a2, b: o.b2 }), ok = o.L[0] > 0;
        return [['Congruencia', M('\\triangle ABC\\cong\\triangle DEF \\Rightarrow AB = DE') + ' (lados correspondientes).'], ['Ecuación', MD(e1 + ' = ' + e2)], ['Despeja', MD(C('sol', 'x = ' + Q.tex(o.x)))], ['Longitud', M('AB = ' + Q.tex(o.L))],
          ['¿Tiene sentido?', '<div class="tarjeta tarjeta--' + (ok ? 'ej' : 'alerta') + '">' + (ok ? 'Longitud positiva ✔' : 'La longitud no es positiva: con esos datos no hay tales triángulos.') + '</div>']]; }
    });
  }

  var gens = [
    function () { var d = R.int(15, 40), w = R.int(20, 70); return { enun: 'Para medir un río se caminan ' + d + ' m hasta una estaca, otros ' + d + ' m, se gira 90° y se recorren ' + w + ' m hasta alinear estaca y árbol. ¿Cuánto mide el río?', campos: [{ et: 'm', v: w }], resp: [['ALA', 'Los triángulos son congruentes.'], ['Ancho', M(C('sol', w + '\\text{ m}'))]] }; },
    function () { var x = R.int(2, 9), a = R.pick([2, 3, 4]), b = R.int(1, 10), c = R.pick([5, 6, 7]), d = (a - c) * x + b; return { enun: M('\\triangle PQR\\cong\\triangle XYZ') + ', ' + M('QR = ' + X.terms([[a, 'x'], [b, '']])) + ' y ' + M('YZ = ' + X.terms([[c, 'x'], [d, '']])) + '. ¿Cuánto mide QR?', campos: [{ et: 'QR', v: a * x + b }], resp: [['Iguales', M(X.terms([[a, 'x'], [b, '']]) + ' = ' + X.terms([[c, 'x'], [d, '']]) + '\\Rightarrow x = ' + x)], ['QR', M(C('sol', a * x + b))]] }; },
    function () { return X.opcion('El punto M es punto medio de ' + M('\\overline{AB}') + ' y de ' + M('\\overline{CD}') + '. ¿Por qué ' + M('AC = BD') + '?', 'Porque △AMC ≅ △BMD por LAL', ['Porque △AMC ≅ △BMD por LAL', 'Porque △AMC ≅ △BMD por LLL', 'Porque son paralelas', 'No necesariamente'], [['LAL', 'AM = MB, CM = MD y ∠AMC = ∠BMD (opuestos por el vértice).']]); },
    function () { var l = R.int(4, 12); return X.opcion('Una diagonal divide a un rombo de lado ' + l + ' en dos triángulos. ¿Qué criterio prueba que son congruentes?', 'LLL', ['LLL', 'LAL', 'ALA', 'Ninguno'], [['Lados', 'Dos lados de ' + l + ' en cada uno y la diagonal común.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labRio, ejRio, ejAlg, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
