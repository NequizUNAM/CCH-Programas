/* LABORATORIOS · MAT2-U4-T05 (4.5 Semejanza) · Aprendizajes 8, 9 y 10.
   Homotecia animada, ¿son semejantes dos rectángulos? (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, V2 = X.V2;
  var CASA = [[0, 0], [60, 0], [60, -45], [30, -70], [0, -45]];

  function labHom() {
    var raiz = $('#lab-hom'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), k = 2, an = null, O = [90, 270], B = [140, 250];
    function draw() {
      var G = X.geo(svg, 640, 320), orig = CASA.map(function (p) { return [B[0] + p[0], B[1] + p[1]]; }), img = orig.map(function (p) { return [O[0] + k * (p[0] - O[0]), O[1] + k * (p[1] - O[1])]; });
      orig.forEach(function (p, i) { G.seg(O, img[i], { col: '#cbd5e1', w: 1.2, dash: '4 4' }); });
      G.poly(orig, { col: X.COL.x, fill: 'rgba(21,101,192,.2)' }); G.poly(img, { col: X.COL.sol, fill: 'rgba(136,14,79,.12)' }); G.pt(O, 'O (centro)', { dy: 20 });
      ['A', 'B', 'C', 'D', 'E'].forEach(function (l, i) { G.txt([orig[i][0], orig[i][1] + (i < 2 ? 16 : -6)], l, { col: X.COL.x }); G.txt([img[i][0] + 8, img[i][1] + (i < 2 ? 16 : -6)], l + "'", { col: X.COL.sol, anchor: 'start' }); });
      res.innerHTML = '<p class="mb-0">Homotecia de centro O y razón ' + M('k = ' + f(k, 2)) + ': cada punto se aleja (o acerca) de O multiplicando su distancia por k. ' + M("\\dfrac{OA'}{OA} = \\dfrac{A'B'}{AB} = " + f(k, 2)) + '; los ángulos no cambian. ' + (k > 1 ? '<b>Ampliación.</b>' : k < 1 ? '<b>Reducción.</b>' : '<b>k = 1:</b> figuras congruentes.') + ' ' + M("ABCDE \\sim A'B'C'D'E'") + '.</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['k', 'Razón k', 0.3, 2.6, 0.05, 2]], function (v) { if (an) an.stop(); k = v.k; draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(5000, function (t) { k = t < 0.5 ? 1 + 1.6 * Math.sin(Math.PI * t) : 1 - 0.6 * Math.sin(Math.PI * (t - 0.5) * 2) * 1; draw(); }); });
  }

  function ejSem() {
    X.ejemplo({
      raiz: '#ej-sem', id: 'MAT2-U4-T05-EJ01', propuesta: { a: '4', b: '6', c: '10', d: '15' },
      validar: function (v) { var n = [v.a, v.b, v.c, v.d].map(X.parseNum); if (n.some(function (z) { return z === null || z <= 0; })) return 'Escribe cuatro medidas positivas.'; return null; },
      preparar: function (v) { var n = [v.a, v.b, v.c, v.d].map(X.parseNum), r1 = [Math.min(n[0], n[1]), Math.max(n[0], n[1])], r2 = [Math.min(n[2], n[3]), Math.max(n[2], n[3])], k1 = r2[0] / r1[0], k2 = r2[1] / r1[1]; return { r1: r1, r2: r2, k1: k1, k2: k2, ok: Math.abs(k1 - k2) < 1e-3 * Math.max(k1, k2) }; },
      resumen: function (o) { return '<p class="mb-0 tarjeta tarjeta--' + (o.ok ? 'ej' : 'alerta') + '">' + (o.ok ? '✔ Semejantes con razón k = ' + f(o.k1, 4) : '✘ No son semejantes') + '</p>'; },
      pasos: function (o) { return [['Ángulos', 'Todos los ángulos de un rectángulo miden 90°: ya son iguales.'], ['Empareja los lados', 'lado corto con lado corto, largo con largo.'], ['Cocientes', M('\\dfrac{' + f(o.r2[0]) + '}{' + f(o.r1[0]) + '} \\approx ' + f(o.k1, 4) + ',\\qquad \\dfrac{' + f(o.r2[1]) + '}{' + f(o.r1[1]) + '} \\approx ' + f(o.k2, 4))],
        ['Conclusión', o.ok ? 'Los cocientes son iguales: los lados son proporcionales; los rectángulos son <b>semejantes</b>.' : 'Los cocientes son distintos: tienen distinta forma (proporción largo/ancho ' + f(o.r1[1] / o.r1[0], 3) + ' frente a ' + f(o.r2[1] / o.r2[0], 3) + ').'],
        ['Prueba de la diagonal', 'Al encimarlos desde una esquina, ' + (o.ok ? 'las diagonales quedan sobre la misma recta.' : 'las diagonales <b>no</b> quedan alineadas.')]]; },
      dibujar: function (o, i, raiz) { var mx = Math.max(o.r1[1], o.r2[1], o.r1[0], o.r2[0]), s = 200 / mx, G = X.geo($('svg.mx-fig', raiz), 640, 260), x0 = 200, y0 = 240;
        [[o.r2, X.COL.sol, 'rgba(136,14,79,.12)'], [o.r1, X.COL.x, 'rgba(21,101,192,.25)']].forEach(function (z) { var w = z[0][1] * s, h = z[0][0] * s; G.poly([[x0, y0], [x0 + w, y0], [x0 + w, y0 - h], [x0, y0 - h]], { col: z[1], fill: z[2] }); G.seg([x0, y0], [x0 + w, y0 - h], { col: z[1], w: 1.8, dash: '6 4' }); }); }
    });
  }

  var gens = [
    function () { var a = R.int(2, 8), b = R.int(a + 1, 12), k = R.pick([1.5, 2, 2.5, 3]); return { enun: 'Un rectángulo de ' + a + ' × ' + b + ' cm se amplía con razón ' + k + '. ¿Cuáles son las nuevas medidas?', campos: [{ et: 'Lado corto', v: a * k }, { et: 'Lado largo', v: b * k }], resp: [['Multiplica por k', M(a + '\\cdot ' + k + ' = ' + a * k + ',\\quad ' + b + '\\cdot ' + k + ' = ' + b * k)]] }; },
    function () { var a = R.int(2, 6), b = R.int(a + 1, 9), k = R.pick([2, 3]), ok = R.pick([true, false]), c = a * k, d = ok ? b * k : b * k + 1; return X.opcion('¿Son semejantes los rectángulos de ' + a + ' × ' + b + ' y ' + c + ' × ' + d + '?', ok ? 'Sí' : 'No', ['Sí', 'No'], [['Cocientes', M('\\tfrac{' + c + '}{' + a + '} = ' + f(c / a, 3) + ',\\ \\tfrac{' + d + '}{' + b + '} = ' + f(d / b, 3))]]); },
    function () { var e = R.pick([50000, 25000, 100000]), cm = R.pick([3, 4.5, 6, 8]); return { enun: 'En un mapa a escala 1 : ' + e + ', dos plantas del CCH están a ' + cm + ' cm. ¿Cuál es la distancia real en km?', campos: [{ et: 'km', v: cm * e / 100000 }], resp: [['Escala', M(cm + '\\cdot ' + e + ' = ' + cm * e + '\\text{ cm}')], ['Convierte', M(C('sol', f(cm * e / 100000, 3) + '\\text{ km}'))]] }; },
    function () { return X.opcion('¿Cuál de estas parejas es <b>siempre</b> semejante?', 'Dos cuadrados cualesquiera', ['Dos cuadrados cualesquiera', 'Dos rectángulos cualesquiera', 'Dos rombos cualesquiera', 'Dos triángulos isósceles cualesquiera'], [['Razón', 'Ángulos rectos y lados en proporción k = ℓ₂/ℓ₁. Los otros pueden tener distinta forma.']]); },
    function () { return X.opcion('¿Qué significa ' + M("ABCD\\sim A'B'C'D'") + '?', 'Las figuras tienen ángulos correspondientes iguales y lados proporcionales', ['Las figuras tienen ángulos correspondientes iguales y lados proporcionales', 'Las figuras son congruentes', 'Las figuras tienen la misma área', 'Las figuras tienen el mismo perímetro'], [['Notación', '∼ = «es semejante a».']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labHom, ejSem, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
