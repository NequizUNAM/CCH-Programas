/* LABORATORIOS · MAT2-U4-T12 (4.12 Problemas de longitudes y áreas) · Aprendizaje 19.
   Cinco problemas integradores con esquema (EJ) y banco mixto (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt;

  function resolver(v) {
    var p = X.parseNum(v.p), q = X.parseNum(v.q), r = X.parseNum(v.r), o = { t: v.tipo, p: p, q: q, r: r };
    if (v.tipo === 'esc') o.x = Math.sqrt(p * p - q * q);
    if (v.tipo === 'tv') { o.x = Math.hypot(p, q); o.pul = o.x / 2.54; }
    if (v.tipo === 'rampa') { o.x = Math.hypot(p, q); o.pend = q / p * 100; }
    if (v.tipo === 'cono') o.x = Math.hypot(p, q);
    if (v.tipo === 'lago') o.x = p * r / q;
    return o;
  }
  function ejMix() {
    X.ejemplo({
      raiz: '#ej-mix', id: 'MAT2-U4-T12-EJ01', propuesta: { tipo: 'esc', p: '5', q: '1.4', r: '0' },
      validar: function (v) { var n = [v.p, v.q, v.r].map(X.parseNum); if (n[0] === null || n[1] === null || n[0] <= 0 || n[1] <= 0) return 'Escribe datos positivos en p y q.'; if (v.tipo === 'esc' && n[1] >= n[0]) return '<b>Restricción:</b> el pie de la escalera debe estar a menos distancia que su longitud.'; if (v.tipo === 'lago' && (n[2] === null || n[2] <= 0)) return '<b>Restricción:</b> r debe ser positivo.'; return null; },
      preparar: resolver,
      resumen: function (o) { return MD(C('sol', o.t === 'esc' ? 'h \\approx ' + f(o.x, 3) + '\\text{ m}' : o.t === 'tv' ? 'd \\approx ' + f(o.x, 3) + '\\text{ cm} \\approx ' + f(o.pul, 1) + '\\text{ pulgadas}' : o.t === 'rampa' ? 'L \\approx ' + f(o.x, 3) + '\\text{ m},\\ ' + f(o.pend, 2) + '\\%' : o.t === 'cono' ? '\\text{cable} \\approx ' + f(o.x, 3) + '\\text{ m}' : 'x = ' + f(o.x, 3) + '\\text{ m}')); },
      pasos: function (o) {
        if (o.t === 'esc') return [['Modelo', 'Pared, suelo y escalera forman un triángulo rectángulo; la escalera es la hipotenusa.'], ['Pitágoras', M('h^2 + ' + f(o.q) + '^2 = ' + f(o.p) + '^2')], ['Despeja', M('h = \\sqrt{' + f(o.p * o.p, 4) + ' - ' + f(o.q * o.q, 4) + '} = \\sqrt{' + f(o.p * o.p - o.q * o.q, 4) + '} \\approx ' + C('sol', f(o.x, 3) + '\\text{ m}'))], ['¿Razonable?', 'Es menor que la escalera ✔']];
        if (o.t === 'tv') return [['Modelo', 'La diagonal de la pantalla es la hipotenusa del rectángulo.'], ['Pitágoras', M('d = \\sqrt{' + f(o.p) + '^2 + ' + f(o.q) + '^2} \\approx ' + f(o.x, 3) + '\\text{ cm}')], ['Convierte (1 pulgada = 2.54 cm)', M('\\dfrac{' + f(o.x, 3) + '}{2.54} \\approx ' + C('sol', f(o.pul, 1) + '\\text{ pulgadas}'))]];
        if (o.t === 'rampa') return [['Modelo', 'La rampa es la hipotenusa; la pendiente es la razón altura/avance.'], ['Longitud', M('L = \\sqrt{' + f(o.p) + '^2 + ' + f(o.q) + '^2} \\approx ' + C('sol', f(o.x, 3) + '\\text{ m}'))], ['Pendiente', M('\\dfrac{' + f(o.q) + '}{' + f(o.p) + '}\\cdot 100 = ' + C('sol', f(o.pend, 2) + '\\%'))], ['Accesibilidad', o.pend <= 8.33 ? 'Pendiente moderada, adecuada para silla de ruedas (relación 1:12 o menor).' : 'Pendiente mayor que 1:12 (8.33 %): demasiado inclinada para silla de ruedas.']];
        if (o.t === 'cono') return [['Modelo', 'Poste vertical, suelo y cable forman un triángulo rectángulo.'], ['Pitágoras', M('\\text{cable} = \\sqrt{' + f(o.p) + '^2 + ' + f(o.q) + '^2} \\approx ' + C('sol', f(o.x, 3) + '\\text{ m}'))]];
        return [['Modelo', 'Dos triángulos semejantes (AA): ángulo opuesto por el vértice y ángulos rectos.'], ['Proporción', MD('\\dfrac{x}{' + f(o.r) + '} = \\dfrac{' + f(o.p) + '}{' + f(o.q) + '}')], ['Despeja', M('x = \\dfrac{' + f(o.p) + '\\cdot ' + f(o.r) + '}{' + f(o.q) + '} = ' + C('sol', f(o.x, 3) + '\\text{ m}'))]];
      },
      dibujar: function (o, i, raiz) {
        var G = X.geo($('svg.mx-fig', raiz), 640, 260);
        if (o.t === 'esc' || o.t === 'cono') { var s = 200 / Math.max(o.t === 'esc' ? o.x : o.p, o.q, 1), y = 235, xw = 200, top = [xw, y - (o.t === 'esc' ? o.x : o.p) * s], foot = [xw + o.q * s, y];
          G.seg([60, y], [600, y], { w: 2 }); G.seg([xw, y], [xw, 20], { col: '#64748b', w: o.t === 'esc' ? 8 : 5 }); G.seg(top, foot, { col: X.COL.par, w: 4 }); G.recto([xw, y], foot, top, { s: 12 });
          G.cota([xw, y], foot, f(o.q) + ' m', { d: -16 }); G.txt([xw - 10, (y + top[1]) / 2], o.t === 'esc' ? 'h = ?' : f(o.p) + ' m', { anchor: 'end', col: X.COL.sol }); G.txt([(top[0] + foot[0]) / 2 + 12, (top[1] + foot[1]) / 2], o.t === 'esc' ? f(o.p) + ' m' : 'cable', { anchor: 'start', col: X.COL.par }); return; }
        if (o.t === 'tv' || o.t === 'rampa') { var s2 = Math.min(400 / o.p, 180 / o.q), x0 = 120, y0 = 220, W = o.p * s2, Hh = o.q * s2;
          if (o.t === 'tv') { G.poly([[x0, y0], [x0 + W, y0], [x0 + W, y0 - Hh], [x0, y0 - Hh]], { col: '#1f2937', fill: 'rgba(15,23,42,.85)' }); G.seg([x0, y0], [x0 + W, y0 - Hh], { col: '#C9A227', w: 3, dash: '6 4' }); }
          else { G.poly([[x0, y0], [x0 + W, y0], [x0 + W, y0 - Hh]], { col: X.COL.par, fill: 'rgba(239,108,0,.2)' }); G.recto([x0 + W, y0], [x0, y0], [x0 + W, y0 - Hh], { s: 10 }); }
          G.cota([x0, y0], [x0 + W, y0], f(o.p) + (o.t === 'tv' ? ' cm' : ' m'), { d: -16 }); G.cota([x0 + W, y0], [x0 + W, y0 - Hh], f(o.q) + (o.t === 'tv' ? ' cm' : ' m'), { d: -30 }); return; }
        var A = [100, 60], B = [100 + 260, 60], E = [100 + 260 * o.q / (o.q + o.r) * 0 + 360, 60];
        G.poly([[60, 20], [600, 20], [600, 50], [60, 50]], { col: 'none', fill: 'rgba(59,130,246,.25)' }); G.txt([330, 40], 'lago (ancho x)', { col: '#1d4ed8' });
        var P = [140, 55], Qp = [140, 160], Sx = 140 + 200 * o.r / (o.r + o.q), Sp = [Sx, 160], Tp = [Sx + (Sx - 140) * o.q / o.r * 0 , 160];
        G.seg([140, 55], [140, 230], { w: 2 }); G.seg([140, 160], [520, 160], { col: '#94a3b8', w: 1.5, dash: '4 4' });
        var D = [140 + 260 * o.r / (o.r + o.q), 160], K = [140 + 260, 160 + 70 * 0], L2 = [140 + 260, 230]; G.poly([[140, 55], [140, 160], D], { col: X.COL.x, fill: 'rgba(21,101,192,.15)' }); G.poly([D, [400, 160], [400, 160 + (400 - D[0]) * (105 / (D[0] - 140))]], { col: X.COL.y, fill: 'rgba(46,125,50,.15)' });
        G.txt([130, 110], 'x', { anchor: 'end', col: X.COL.sol }); G.txt([(140 + D[0]) / 2, 178], 'r = ' + f(o.r)); G.txt([(D[0] + 400) / 2, 150], 'q = ' + f(o.q)); G.txt([412, 190], 'p = ' + f(o.p), { anchor: 'start' });
      }
    });
    X.porTipo('#ej-mix', { esc: { p: '5', q: '1.4', r: '0' }, tv: { p: '121', q: '68', r: '0' }, rampa: { p: '12', q: '1', r: '0' }, cono: { p: '9', q: '4', r: '0' }, lago: { p: '15', q: '10', r: '40' } });
  }

  var gens = [
    function () { var L = R.pick([5, 6.5, 10, 13]), d = R.pick([1.2, 1.5, 2.5, 5]); return { enun: 'Una escalera de ' + L + ' m se apoya en una pared con su pie a ' + d + ' m. ¿A qué altura llega? (centésimos)', campos: [{ et: 'm', v: Math.sqrt(L * L - d * d), tol: 0.01 }], resp: [['Pitágoras', M('h = \\sqrt{' + L + '^2 - ' + d + '^2} \\approx ' + C('sol', f(Math.sqrt(L * L - d * d), 2)))]] }; },
    function () { var w = R.pick([88.6, 110.7, 121.8, 143.9]), h = R.pick([49.8, 62.3, 68.5, 80.9]); return { enun: 'Una pantalla mide ' + w + ' × ' + h + ' cm. ¿Cuántas pulgadas mide su diagonal? (1 pulgada = 2.54 cm, redondea a enteros)', campos: [{ et: 'pulgadas', v: Math.round(Math.hypot(w, h) / 2.54), tol: 0.6 }], resp: [['Diagonal', M('\\sqrt{' + w + '^2 + ' + h + '^2} \\approx ' + f(Math.hypot(w, h), 1) + '\\text{ cm}')], ['Pulgadas', M('\\approx ' + C('sol', Math.round(Math.hypot(w, h) / 2.54)))]] }; },
    function () { var k = R.pick([2, 3]), A = R.int(6, 30); return { enun: 'Un triángulo de área ' + A + ' cm² se amplía con razón ' + k + '. ¿Cuál es el área nueva?', campos: [{ et: 'cm²', v: A * k * k }], resp: [['Semejanza', M("A' = k^2A = " + k * k + '\\cdot ' + A + ' = ' + C('sol', A * k * k))]] }; },
    function () { var a = R.int(2, 6), b = R.int(2, 6), k = R.pick([2, 3]); return { enun: 'Paralelas a un lado de un triángulo: ' + M('AD = ' + a + ',\\ DB = ' + b) + ' y ' + M('AE = ' + a * k) + '. ¿Cuánto mide EC?', campos: [{ et: 'EC', v: b * k }], resp: [['Tales', M('\\tfrac{' + a + '}{' + b + '} = \\tfrac{' + a * k + '}{EC} \\Rightarrow EC = ' + C('sol', b * k))]] }; },
    function () { var l = R.int(4, 12); return { enun: 'Un triángulo equilátero tiene lado ' + l + ' cm. ¿Cuál es su altura? (centésimos)', campos: [{ et: 'cm', v: l * Math.sqrt(3) / 2, tol: 0.01 }], resp: [['La altura parte la base a la mitad', M('h = \\sqrt{' + l + '^2 - ' + f(l / 2) + '^2} = \\tfrac{\\sqrt{3}}{2}\\cdot ' + l + ' \\approx ' + C('sol', f(l * Math.sqrt(3) / 2, 2)))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [ejMix, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
