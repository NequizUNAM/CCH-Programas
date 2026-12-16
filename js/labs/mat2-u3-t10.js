/* LABORATORIOS · MAT2-U3-T10 (3.10 Polígonos) · Aprendizaje 11.
   Triangulación animada de un polígono regular (lab), propiedades de un polígono regular (EJ), fórmula de Herón (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt;
  var NOM = { 3: 'triángulo', 4: 'cuadrado', 5: 'pentágono', 6: 'hexágono', 7: 'heptágono', 8: 'octágono', 9: 'eneágono', 10: 'decágono', 11: 'endecágono', 12: 'dodecágono' };
  function verts(n, c, r) { var P = []; for (var k = 0; k < n; k++) { var t = -Math.PI / 2 + Math.PI / n + 2 * Math.PI * k / n; P.push([c[0] + r * Math.cos(t), c[1] - r * Math.sin(t)]); } return P; }

  function labPol() {
    var raiz = $('#lab-pol'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), n = 6, an = null;
    function draw(t) {
      var G = X.geo(svg, 640, 320), c = [190, 160], P = verts(n, c, 130), k = n - 2, vis = t * k, cols = ['rgba(21,101,192,.22)', 'rgba(46,125,50,.22)', 'rgba(239,108,0,.25)', 'rgba(136,14,79,.18)'];
      for (var i = 0; i < k; i++) if (i < vis) { var tri = G.poly([P[0], P[i + 1], P[i + 2]], { col: '#94a3b8', w: 1, fill: cols[i % 4] }); tri.style.opacity = Math.min(1, vis - i); }
      G.poly(P, { col: '#002663', fill: 'none', w: 3 });
      for (var j = 2; j < n - 1; j++) if (j - 1 < vis) G.seg(P[0], P[j], { col: X.COL.sol, w: 1.8, dash: '5 4' });
      P.forEach(function (p, q) { G.pt(p, q === 0 ? 'V' : '', { r: q === 0 ? 6 : 3.5, col: q === 0 ? X.COL.sol : '#1f2937' }); });
      var y = 50, L = function (s, col) { G.txt([360, y], s, { anchor: 'start', col: col || '#1f2937' }); y += 32; };
      L(NOM[n] + ' regular (n = ' + n + ')', '#002663'); L('Diagonales desde V: n − 3 = ' + (n - 3), X.COL.sol); L('Triángulos: n − 2 = ' + k + (t >= 1 ? '  ✔' : ''), X.COL.x);
      L('Sᵢ = ' + k + ' · 180° = ' + k * 180 + '°'); L('Ángulo interior = ' + f(k * 180 / n, 2) + '°');
      var exterior = G.txt([360, y], 'Ángulo exterior =', { anchor: 'start' });
      exterior.setAttribute('role', 'img');
      exterior.setAttribute('aria-label', 'Ángulo exterior: 360 grados dividido entre ' + n + ', igual a ' + f(360 / n, 2) + ' grados');
      var numerador = G.txt([490, y - 4], '360°', { size: 12 });
      numerador.setAttribute('aria-hidden', 'true');
      G.seg([478, y], [502, y], { col: '#1f2937', w: 1.2 }).setAttribute('aria-hidden', 'true');
      var denominador = G.txt([490, y + 13], String(n), { size: 12 });
      denominador.setAttribute('aria-hidden', 'true');
      var igualdad = G.txt([511, y], '= ' + f(360 / n, 2) + '°', { anchor: 'start' });
      igualdad.setAttribute('aria-hidden', 'true');
      y += 32;
      L('Diagonales en total = ' + n * (n - 3) / 2);
      res.innerHTML = '<p class="mb-0">Desde un vértice salen ' + M('n - 3') + ' diagonales que dividen al polígono en ' + M('n - 2') + ' triángulos; cada uno aporta 180°: ' + M('S_i = (n - 2)\\cdot 180^\\circ') + '.</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['n', 'Número de lados n', 3, 12, 1, 6]], function (v) { if (an) an.stop(); n = v.n; draw(1); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(600 * (n - 2), draw); });
  }

  function ejPol() {
    X.ejemplo({
      raiz: '#ej-pol', id: 'MAT2-U3-T10-EJ01', propuesta: { n: '6', l: '4' },
      validar: function (v) { var n = +v.n, l = X.parseNum(v.l); if (!Number.isInteger(n) || n < 3) return 'n debe ser un entero mayor o igual a 3.'; if (n > 100) return 'Usa n ≤ 100.'; if (l === null || l <= 0) return '<b>Restricción:</b> el lado debe ser positivo.'; return null; },
      preparar: function (v) { var n = +v.n, l = X.parseNum(v.l), ap = l / (2 * Math.tan(Math.PI / n)); return { n: n, l: l, ap: ap, P: n * l, A: n * l * ap / 2 }; },
      resumen: function (o) { return MD(C('sol', 'P = ' + f(o.P, 3) + ',\\quad A \\approx ' + f(o.A, 3))); },
      pasos: function (o) { var n = o.n;
        return [['Suma de ángulos interiores', M('S_i = (' + n + ' - 2)\\cdot 180^\\circ = ' + C('sol', (n - 2) * 180 + '^\\circ'))], ['Cada ángulo interior', M('\\dfrac{' + (n - 2) * 180 + '^\\circ}{' + n + '} = ' + C('sol', f((n - 2) * 180 / n, 3) + '^\\circ'))],
          ['Cada ángulo exterior', M('\\dfrac{360^\\circ}{' + n + '} = ' + f(360 / n, 3) + '^\\circ') + ' (interior + exterior = 180° ✔)'], ['Diagonales', M('\\dfrac{n(n - 3)}{2} = \\dfrac{' + n + '\\cdot ' + (n - 3) + '}{2} = ' + C('sol', n * (n - 3) / 2))],
          ['Perímetro', M('P = n\\ell = ' + n + '(' + f(o.l) + ') = ' + C('sol', f(o.P, 3)))], ['Apotema (triángulo rectángulo con ángulo central/2)', M('a = \\dfrac{\\ell}{2\\tan(180^\\circ/' + n + ')} \\approx ' + f(o.ap, 4))],
          ['Área', M('A = \\dfrac{P\\cdot a}{2} \\approx \\dfrac{' + f(o.P, 3) + '\\cdot ' + f(o.ap, 4) + '}{2} \\approx ' + C('sol', f(o.A, 3)))]]; },
      dibujar: function (o, i, raiz) { var G = X.geo($('svg.mx-fig', raiz), 640, 280), c = [320, 140], r = 115, P = verts(Math.min(o.n, 60), c, r), st = i < 0 ? 9 : i;
        G.poly(P, { col: '#002663', fill: 'rgba(21,101,192,.1)', w: 2.5 }); if (st >= 3 && o.n <= 20) for (var a = 0; a < o.n; a++) for (var b = a + 2; b < o.n; b++) if (!(a === 0 && b === o.n - 1)) G.seg(P[a], P[b], { col: 'rgba(136,14,79,.35)', w: 1 });
        if (st >= 5) { var Mm = [(P[0][0] + P[1][0]) / 2, (P[0][1] + P[1][1]) / 2]; G.seg(c, Mm, { col: X.COL.par, w: 2.5 }); G.seg(c, P[0], { col: '#94a3b8', w: 1.2, dash: '4 4' }); G.seg(c, P[1], { col: '#94a3b8', w: 1.2, dash: '4 4' }); G.txt([(c[0] + Mm[0]) / 2 + 14, (c[1] + Mm[1]) / 2], 'a', { col: X.COL.par }); G.pt(c, '', { r: 3 }); }
        G.cota(P[0], P[1], 'ℓ = ' + f(o.l), { d: 16 }); }
    });
  }

  function ejHeron() {
    X.ejemplo({
      raiz: '#ej-heron', id: 'MAT2-U3-T10-EJ02', propuesta: { a: '13', b: '14', c: '15' },
      validar: function (v) { var s = [v.a, v.b, v.c].map(X.parseNum); if (s.some(function (z) { return z === null || z <= 0; })) return 'Escribe tres longitudes positivas.'; var o = s.slice().sort(function (p, q) { return p - q; }); if (o[2] >= o[0] + o[1]) return '<b>Restricción:</b> no cumplen la desigualdad del triángulo.'; return null; },
      preparar: function (v) { var a = X.parseNum(v.a), b = X.parseNum(v.b), c = X.parseNum(v.c), s = (a + b + c) / 2, p = s * (s - a) * (s - b) * (s - c); return { a: a, b: b, c: c, s: s, p: p, A: Math.sqrt(p) }; },
      resumen: function (o) { return MD(C('sol', 'A \\approx ' + f(o.A, 4))); },
      pasos: function (o) { return [['Semiperímetro', M('s = \\dfrac{' + f(o.a) + ' + ' + f(o.b) + ' + ' + f(o.c) + '}{2} = ' + f(o.s, 4))], ['Diferencias', M('s - a = ' + f(o.s - o.a, 4) + ',\\ s - b = ' + f(o.s - o.b, 4) + ',\\ s - c = ' + f(o.s - o.c, 4))],
        ['Producto', M('s(s - a)(s - b)(s - c) = ' + f(o.p, 4))], ['Raíz cuadrada', M('A = \\sqrt{' + f(o.p, 4) + '} ' + (Number.isInteger(o.A) ? '= ' : '\\approx ') + C('sol', f(o.A, 4)))]]; }
    });
  }

  var gens = [
    function () { var n = R.int(5, 12); return { enun: '¿Cuánto suman los ángulos interiores de un ' + NOM[n] + '?', campos: [{ et: '°', v: (n - 2) * 180 }], resp: [['Fórmula', M('(' + n + ' - 2)\\cdot 180^\\circ = ' + C('sol', (n - 2) * 180 + '^\\circ'))]] }; },
    function () { var n = R.pick([5, 6, 8, 9, 10, 12]); return { enun: '¿Cuánto mide cada ángulo interior de un ' + NOM[n] + ' regular?', campos: [{ et: '°', v: (n - 2) * 180 / n }], resp: [['Divide entre n', M('\\dfrac{' + (n - 2) * 180 + '}{' + n + '} = ' + C('sol', (n - 2) * 180 / n))]] }; },
    function () { var n = R.int(5, 15); return { enun: '¿Cuántas diagonales tiene un polígono de ' + n + ' lados?', campos: [{ et: 'Diagonales', v: n * (n - 3) / 2 }], resp: [['Fórmula', M('\\dfrac{' + n + '(' + n + ' - 3)}{2} = ' + C('sol', n * (n - 3) / 2))]] }; },
    function () { var e = R.pick([30, 36, 40, 45, 60, 72, 24, 20]); return { enun: 'Cada ángulo exterior de un polígono regular mide ' + e + '°. ¿Cuántos lados tiene?', campos: [{ et: 'n', v: 360 / e }], resp: [['Exteriores suman 360°', M('n = \\dfrac{360}{' + e + '} = ' + C('sol', 360 / e))]] }; },
    function () { var T = R.pick([[5, 12, 13, 30], [6, 8, 10, 24], [13, 14, 15, 84], [7, 15, 20, 42], [9, 10, 17, 36]]); return { enun: 'Con la fórmula de Herón, calcula el área del triángulo de lados ' + T.slice(0, 3).join(', ') + '.', campos: [{ et: 'Área', v: T[3] }], resp: [['Semiperímetro', M('s = ' + (T[0] + T[1] + T[2]) / 2)], ['Herón', M('A = ' + C('sol', T[3]))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labPol, ejPol, ejHeron, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
