/* LABORATORIOS · MAT2-U4-T08 (4.8 Razón entre perímetros y áreas) · Aprendizaje 13.
   Triángulo ampliado relleno con k² copias (animación), perímetros y áreas a partir de k (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt;

  function labK2() {
    var raiz = $('#lab-k2'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), k = 3, an = null;
    function draw(t) {
      var G = X.geo(svg, 640, 320), u = 260 / k, h = u * 0.87, x0 = 300, y0 = 290, A = [30, 290], tri = function (x, y, up) { return up ? [[x, y], [x + u, y], [x + u / 2, y - h]] : [[x, y - h], [x + u, y - h], [x + u / 2, y]]; };
      G.poly(tri(A[0], A[1], true), { col: X.COL.x, fill: 'rgba(21,101,192,.35)' }); G.txt([A[0] + u / 2, A[1] + 18], 'original (lado 1)', { col: X.COL.x });
      var tot = k * k, vis = Math.floor(t * tot + 1e-9), n = 0;
      for (var row = 0; row < k; row++) for (var j = 0; j < 2 * (k - row) - 1; j++) { var up = j % 2 === 0, x = x0 + row * u / 2 + Math.floor(j / 2) * u + (up ? 0 : u / 2), y = y0 - row * h;
        var P = tri(x, y, up); if (n < vis) G.poly(P, { col: '#fff', w: 1, fill: n % 2 ? 'rgba(21,101,192,.45)' : 'rgba(21,101,192,.3)' }); n++; }
      G.poly([[x0, y0], [x0 + k * u, y0], [x0 + k * u / 2, y0 - k * h]], { col: X.COL.sol, fill: 'none', w: 3 }); G.txt([x0 + k * u / 2, y0 + 18], 'ampliado (lado ' + k + ')', { col: X.COL.sol });
      G.txt([160, 60], vis + ' / ' + tot + ' copias', { col: X.COL.sol, size: 20 });
      res.innerHTML = '<p class="mb-0">Con razón ' + M('k = ' + k) + ': el perímetro se multiplica por ' + M(String(k)) + ' (' + M('3\\cdot ' + k + ' = ' + 3 * k) + ' lados unitarios), pero caben ' + M(k + '^2 = ' + tot) + ' copias del original: ' + M("\\dfrac{A'}{A} = k^2 = " + tot) + '.</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['k', 'Razón k (entera)', 1, 6, 1, 3]], function (v) { if (an) an.stop(); k = v.k; draw(1); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(500 * k * k, draw); });
  }

  function lista(s) { return s.split(';').map(function (t) { return X.parseNum(t.trim()); }); }
  function ejK() {
    X.ejemplo({
      raiz: '#ej-k', id: 'MAT2-U4-T08-EJ01', propuesta: { a: '3; 4; 5', k: '2.5' },
      validar: function (v) { var s = lista(v.a), k = X.parseNum(v.k); if (s.length !== 3 || s.some(function (z) { return z === null || z <= 0; })) return 'Escribe tres lados positivos separados por punto y coma.'; var o = s.slice().sort(function (p, q) { return p - q; }); if (o[2] >= o[0] + o[1]) return '<b>Restricción:</b> los lados no forman triángulo.'; if (k === null || k <= 0) return '<b>Restricción:</b> la razón k debe ser positiva.'; return null; },
      preparar: function (v) { var s = lista(v.a), k = X.parseNum(v.k), P = s[0] + s[1] + s[2], sp = P / 2, A = Math.sqrt(sp * (sp - s[0]) * (sp - s[1]) * (sp - s[2])); return { s: s, k: k, P: P, A: A }; },
      resumen: function (o) { return MD(C('sol', "P' = " + f(o.k * o.P, 4) + ',\\quad A\' \\approx ' + f(o.k * o.k * o.A, 4))); },
      pasos: function (o) { return [['Lados ampliados', M(o.s.map(function (x) { return f(x) + '\\cdot ' + f(o.k) + ' = ' + f(x * o.k, 4); }).join(',\\quad '))], ['Perímetro original', M('P = ' + o.s.map(f).join(' + ') + ' = ' + f(o.P, 4))], ["Perímetro ampliado", M("P' = kP = " + f(o.k) + '\\cdot ' + f(o.P, 4) + ' = ' + C('sol', f(o.k * o.P, 4)))],
        ['Área original (Herón)', M('A \\approx ' + f(o.A, 4))], ['Área ampliada', M("A' = k^2 A = " + f(o.k * o.k, 4) + '\\cdot ' + f(o.A, 4) + ' \\approx ' + C('sol', f(o.k * o.k * o.A, 4)))], ['Razones', M("\\dfrac{P'}{P} = " + f(o.k, 4) + ',\\qquad \\dfrac{A\'}{A} = ' + f(o.k * o.k, 4))]]; }
    });
  }

  var gens = [
    function () { var k = R.pick([2, 3, 4, 1.5]), P = R.int(10, 30); return { enun: 'Dos triángulos semejantes tienen razón ' + k + '. Si el perímetro del menor es ' + P + ' cm, ¿cuál es el del mayor?', campos: [{ et: 'cm', v: k * P }], resp: [['Perímetros', M("P' = kP = " + k + '\\cdot ' + P + ' = ' + C('sol', k * P))]] }; },
    function () { var k = R.pick([2, 3, 4, 5]), A = R.int(5, 20); return { enun: 'Dos triángulos semejantes tienen razón ' + k + '. Si el área del menor es ' + A + ' cm², ¿cuál es la del mayor?', campos: [{ et: 'cm²', v: k * k * A }], resp: [['Áreas', M("A' = k^2A = " + k * k + '\\cdot ' + A + ' = ' + C('sol', k * k * A))]] }; },
    function () { var k = R.pick([2, 3, 4, 5]); return { enun: 'Las áreas de dos triángulos semejantes están en razón ' + k * k + ' : 1. ¿Cuál es la razón de sus lados?', campos: [{ et: 'k', v: k }], resp: [['Raíz', M('k = \\sqrt{' + k * k + '} = ' + C('sol', k))]] }; },
    function () { return X.opcion('Si todos los lados de un triángulo se duplican, su área…', 'se cuadruplica', ['se duplica', 'se cuadruplica', 'se triplica', 'no cambia'], [['k²', M('2^2 = 4')]]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labK2, ejK, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
