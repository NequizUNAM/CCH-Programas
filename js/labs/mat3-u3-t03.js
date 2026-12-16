/* LABORATORIOS · MAT3-U3-T03 (3.3 Condiciones y relaciones de paralelismo y perpendicularidad) · Aprendizajes 3 y 4.
   Giro de 90° del triángulo de pendiente (animación), clasificación de dos rectas (EJ), paralela y perpendicular por un punto arrastrable (lab),
   ecuaciones de la paralela y la perpendicular (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, T = X.T, Q = X.Q;
  var gen = function (A, B, Cn) { return X.genRectaTex(X.normGen(A, B, Cn)); };

  function labGiro() {
    var raiz = $('#lab-giro'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), v = { run: 3, rise: 2 }, an = null;
    function rot(p, ph) { return [p[0] * Math.cos(ph) - p[1] * Math.sin(ph), p[0] * Math.sin(ph) + p[1] * Math.cos(ph)]; }
    function draw(t) {
      var Cc = X.cart(svg, { W: 640, H: 360, x0: -8, x1: 8, y0: -4.5, y1: 6, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true }); X.recorta(Cc);
      var e = t == null ? 1 : X.suave(t), ph = Math.PI / 2 * e, a = v.run, b = v.rise;
      Cc.plot(function (x) { return b / a * x; }, { col: X.COL.x, w: 3 }); Cc.seg(0, 0, a, 0, { col: X.COL.x, w: 2, dash: '5 4' }); Cc.seg(a, 0, a, b, { col: X.COL.x, w: 2, dash: '5 4' });
      Cc.txt(a / 2, 0, String(a), { dy: b >= 0 ? 18 : -8, col: X.COL.x }); Cc.txt(a, b / 2, String(b), { dx: 14, col: X.COL.x });
      var p1 = rot([a, 0], ph), p2 = rot([a, b], ph), d = rot([1, b / a], ph);
      Cc.seg(-20 * d[0], -20 * d[1], 20 * d[0], 20 * d[1], { col: X.COL.y, w: 3.5 }); Cc.poly([[0, 0], p1, p2], { col: X.COL.y, fill: 'rgba(46,125,50,.12)' });
      if (e >= 0.999) { Cc.txt(p1[0], p1[1] / 2, String(a), { dx: -14, col: X.COL.y }); Cc.txt((p1[0] + p2[0]) / 2, p2[1], String(-b), { dy: -8, col: X.COL.y });
        X.fracSvg(Cc, [24, 36], 'm₁ =', String(b), String(a), '', { col: X.COL.x }); if (b !== 0) X.fracSvg(Cc, [24, 84], 'm₂ =', String(a), String(-b), '', { col: X.COL.y }); }
      Cc.pt(0, 0, { col: '#002663' });
      res.innerHTML = '<p class="mb-0">Al girar 90°, el avance horizontal ' + M(a) + ' se vuelve vertical y la subida ' + M(b) + ' se vuelve un avance de ' + M(-b) + '. ' +
        (b === 0 ? 'La recta horizontal (' + M('m_1 = 0') + ') se vuelve vertical: su pendiente no está definida.' : 'Por eso ' + M('m_1 = \\dfrac{' + b + '}{' + a + '}') + ' y ' + M('m_2 = \\dfrac{' + a + '}{' + (-b) + '} = -\\dfrac{1}{m_1}') + ': ' + M('m_1 m_2 = \\dfrac{' + b + '}{' + a + '}\\cdot\\dfrac{' + a + '}{' + (-b) + '} = -1') + '.') + '</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['run', 'Avance horizontal', 1, 5, 1, 3], ['rise', 'Subida', -4, 4, 1, 2]], function (o) { v = o; if (an) an.stop(); draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(3000, draw); });
  }

  function ejClasif() {
    X.ejemplo({
      raiz: '#ej-clasif', id: 'MAT3-U3-T03-EJ01', propuesta: { a1: '2', b1: '-3', c1: '6', a2: '3', b2: '2', c2: '-4' },
      validar: function (v) { var o = X.nums(v, ['a1', 'b1', 'c1', 'a2', 'b2', 'c2']); if (!o) return 'Escribe los seis coeficientes.'; if ((o.a1 === 0 && o.b1 === 0) || (o.a2 === 0 && o.b2 === 0)) return '<b>Restricción:</b> en cada recta A y B no pueden ser ambos cero.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['a1', 'b1', 'c1', 'a2', 'b2', 'c2']); o.par = Math.abs(o.a1 * o.b2 - o.a2 * o.b1) < 1e-12; o.perp = Math.abs(o.a1 * o.a2 + o.b1 * o.b2) < 1e-12;
        o.coin = o.par && Math.abs(o.a1 * o.c2 - o.a2 * o.c1) < 1e-12 && Math.abs(o.b1 * o.c2 - o.b2 * o.c1) < 1e-12;
        o.tipo = o.coin ? 'Coincidentes (la misma recta)' : o.par ? 'Paralelas' : o.perp ? 'Perpendiculares' : 'Ni paralelas ni perpendiculares';
        if (!o.par) { var D = o.a1 * o.b2 - o.a2 * o.b1; o.I = [(o.b1 * o.c2 - o.b2 * o.c1) / D, (o.c1 * o.a2 - o.c2 * o.a1) / D]; }
        o.m1 = o.b1 === 0 ? null : -o.a1 / o.b1; o.m2 = o.b2 === 0 ? null : -o.a2 / o.b2; return o; },
      resumen: function (o) { return '<p class="mb-0 fs-5">' + M(C('sol', '\\text{' + o.tipo + '}')) + (o.I ? ' · se cortan en ' + M('\\left(' + X.vtex(o.I[0]) + ',\\ ' + X.vtex(o.I[1]) + '\\right)') : '') + '</p>'; },
      pasos: function (o) { var mt = function (m, A, B) { return m === null ? '\\text{no definida (vertical)}' : '-\\dfrac{' + A + '}{' + B + '} = ' + X.vtex(m); };
        var s = [['Pendientes', M('m = -\\dfrac{A}{B}') + ': ' + M('m_1 = ' + mt(o.m1, o.a1, o.b1) + ',\\quad m_2 = ' + mt(o.m2, o.a2, o.b2))],
          ['¿Paralelas?', M('A_1B_2 - A_2B_1 = ' + o.a1 + X.pvp(o.b2) + ' - ' + X.pvp(o.a2) + X.pvp(o.b1) + ' = ' + f(o.a1 * o.b2 - o.a2 * o.b1)) + (o.par ? ' = 0 ⇒ misma pendiente.' : ' ≠ 0 ⇒ no son paralelas.')]];
        if (o.par) s.push(['¿Coincidentes?', o.coin ? 'Los tres coeficientes son proporcionales: es la misma recta.' : 'C no es proporcional: rectas distintas y paralelas.']);
        else s.push(['¿Perpendiculares?', M('A_1A_2 + B_1B_2 = ' + o.a1 + X.pvp(o.a2) + ' + ' + X.pvp(o.b1) + X.pvp(o.b2) + ' = ' + f(o.a1 * o.a2 + o.b1 * o.b2)) + (o.perp ? ' = 0 ⇒ ' + (o.m1 !== null && o.m2 !== null ? M('m_1m_2 = -1') : 'una vertical y otra horizontal') + '.' : ' ≠ 0 ⇒ no son perpendiculares.')]);
        s.push(['Conclusión', M(C('sol', '\\text{' + o.tipo + '}'))]); return s; },
      dibujar: function (o, i, raiz) { var pts = o.I ? [o.I] : [[0, 0]], Cc = X.plano($('svg.mx-fig', raiz), pts.concat([[pts[0][0] + 4, pts[0][1] + 3], [pts[0][0] - 4, pts[0][1] - 3]]), { H: 340 });
        Cc.recta(o.a1, o.b1, -o.c1, { col: X.COL.x, w: o.coin ? 6 : 3 }); Cc.recta(o.a2, o.b2, -o.c2, { col: X.COL.y, w: 3, dash: o.coin ? '8 6' : '' });
        if (o.I && (i < 0 || i >= 2)) Cc.pt(o.I[0], o.I[1], { col: X.COL.sol, label: o.perp ? '90°' : '' }); }
    });
  }

  function labParPer() {
    var raiz = $('#lab-parper'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), v = { m: 0.5, b: -1 }, P = [-2, 3];
    function draw() {
      var Cc = X.cart(svg, { W: 640, H: 360, x0: -8, x1: 8, y0: -5, y1: 5, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true }); X.recorta(Cc); var m = v.m;
      Cc.plot(function (x) { return m * x + v.b; }, { col: '#002663', w: 3.5 }); Cc.plot(function (x) { return P[1] + m * (x - P[0]); }, { col: X.COL.x, w: 3, dash: '9 6' });
      var Fp; if (m === 0) { Cc.seg(P[0], -5, P[0], 5, { col: X.COL.y, w: 3 }); Fp = [P[0], v.b]; } else { Cc.plot(function (x) { return P[1] - (x - P[0]) / m; }, { col: X.COL.y, w: 3 }); var xf = (P[1] + P[0] / m - v.b) / (m + 1 / m); Fp = [xf, m * xf + v.b]; }
      Cc.pt(Fp[0], Fp[1], { col: X.COL.par, r: 5, label: 'Q' });
      Cc.drag(P[0], P[1], function (x, y) { P = [x, y]; setTimeout(draw, 0); }, { label: 'P', col: X.COL.sol, aria: 'Punto P movible; usa las flechas', snap: 1 });
      var bp = P[1] - m * P[0];
      res.innerHTML = '<p class="mb-1"><span style="color:#002663">■</span> Recta dada: ' + M('y = ' + X.terms([[m, 'x'], [v.b, '']])) + ' &nbsp; <span style="color:' + X.COL.x + '">■</span> Paralela por P: ' + M('y = ' + X.terms([[m, 'x'], [bp, '']])) + ' (misma pendiente).</p>' +
        '<p class="mb-0"><span style="color:' + X.COL.y + '">■</span> Perpendicular por P: ' + (m === 0 ? M('x = ' + P[0]) + ' (la recta dada es horizontal).' : M('y = ' + X.terms([[-1 / m, 'x'], [P[1] + P[0] / m, '']])) + ', pendiente ' + M('-\\dfrac{1}{m} = ' + X.vtex(-1 / m))) + '. Su pie Q es el punto de la recta más cercano a P (lo usarás en 3.5).</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['m', 'Pendiente de la recta dada', -3, 3, 0.5, 0.5], ['b', 'Ordenada al origen', -4, 4, 1, -1]], function (o) { v = o; draw(); });
  }

  function ejParPer() {
    X.ejemplo({
      raiz: '#ej-parper', id: 'MAT3-U3-T03-EJ02', propuesta: { A: '3', B: '-4', C: '8', x0: '2', y0: '-1' },
      validar: function (v) { var o = X.nums(v, ['A', 'B', 'C', 'x0', 'y0']); if (!o) return 'Escribe A, B, C y las coordenadas del punto.'; if (o.A === 0 && o.B === 0) return '<b>Restricción:</b> A y B no pueden ser ambos cero.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['A', 'B', 'C', 'x0', 'y0']); o.Rp = X.normGen(o.A, o.B, -(o.A * o.x0 + o.B * o.y0)); o.Rq = X.normGen(o.B, -o.A, -(o.B * o.x0 - o.A * o.y0)); o.m = o.B === 0 ? null : -o.A / o.B; o.en = Math.abs(o.A * o.x0 + o.B * o.y0 + o.C) < 1e-12; return o; },
      resumen: function (o) { return MD(C(X.COL.x, '\\parallel:\\ ' + X.genRectaTex(o.Rp)) + '\\qquad ' + C(X.COL.y, '\\perp:\\ ' + X.genRectaTex(o.Rq))) + (o.en ? '<p class="mb-0">P está sobre la recta dada: la paralela coincide con ella.</p>' : ''); },
      pasos: function (o) { var s = [['Coeficientes y pendiente de la recta dada', X.rectaABC(o.A, o.B, o.C) + '<br>' + (o.m === null ? M('B = ' + X.cabc('b', 0)) + ': la recta es vertical (' + M('x = -\\dfrac{C}{A} = ' + X.vtex(-o.C / o.A)) + ').' : M('m = -\\dfrac{A}{B} = -\\dfrac{' + X.cabc('a', o.A) + '}{' + X.cabc('b', o.B) + '} = ' + X.vtex(o.m)))]];
        if (o.m === null) { s.push(['Paralela', 'Otra vertical por P: ' + M('x = ' + X.vtex(o.x0))]); s.push(['Perpendicular', 'Una horizontal por P: ' + M('y = ' + X.vtex(o.y0))]); }
        else if (o.m === 0) { s.push(['Paralela', 'Horizontal por P: ' + M('y = ' + X.vtex(o.y0))]); s.push(['Perpendicular', 'Vertical por P: ' + M('x = ' + X.vtex(o.x0))]); }
        else { s.push(['Paralela: misma m', M('y - ' + X.pvp(o.y0) + ' = ' + X.vtex(o.m) + '(x - ' + X.pvp(o.x0) + ')')]); s.push(['Perpendicular: −1/m', M('m_\\perp = -\\dfrac{1}{' + X.vtex(o.m) + '} = ' + X.vtex(-1 / o.m)) + ' ⇒ ' + M('y - ' + X.pvp(o.y0) + ' = ' + X.vtex(-1 / o.m) + '(x - ' + X.pvp(o.x0) + ')')]); }
        s.push(['Forma general', M(C(X.COL.x, X.genRectaTex(o.Rp)) + ',\\qquad ' + C(X.COL.y, X.genRectaTex(o.Rq)))]);
        s.push(['Atajo con la forma general', 'Paralela: mismos A y B, ' + M('Ax + By + C\' = 0') + '; perpendicular: intercambia A y B y cambia un signo, ' + M('Bx - Ay + C\'\' = 0') + '; C\' y C″ salen de sustituir P.']); return s; },
      dibujar: function (o, i, raiz) { var Cc = X.plano($('svg.mx-fig', raiz), [[o.x0, o.y0], [o.x0 + 3, o.y0 + 3], [o.x0 - 3, o.y0 - 3]], { H: 340 });
        Cc.recta(o.A, o.B, -o.C, { col: '#002663', w: 3.5 }); if (i < 0 || i >= 1) Cc.recta(o.Rp.A, o.Rp.B, -o.Rp.C, { col: X.COL.x, w: 3, dash: '9 6', anim: i >= 0 }); if (i < 0 || i >= 2) Cc.recta(o.Rq.A, o.Rq.B, -o.Rq.C, { col: X.COL.y, w: 3, anim: i >= 0 });
        Cc.pt(o.x0, o.y0, { col: X.COL.sol, label: 'P' }); }
    });
    X.abcCtl('#ej-parper', { A: 'a', B: 'b', C: 'c' });
  }

  var gens = [
    function () { var m = R.pick([2, -3, 0.5, -0.25, 4]), k = R.pick(['par', 'perp', 'nin']), m2 = k === 'par' ? m : k === 'perp' ? -1 / m : m + 1, ok = { par: 'Paralelas', perp: 'Perpendiculares', nin: 'Ninguna de las dos' }[k];
      return X.opcion('¿Cómo son las rectas ' + M('y = ' + X.terms([[m, 'x'], [R.int(-4, 4) || 1, '']])) + ' y ' + M('y = ' + X.terms([[m2, 'x'], [R.int(5, 8), '']])) + '?', ok, ['Paralelas', 'Perpendiculares', 'Ninguna de las dos'], [['Pendientes', M('m_1 = ' + X.vtex(m) + ',\\ m_2 = ' + X.vtex(m2)) + (k === 'perp' ? ' y ' + M('m_1m_2 = -1') : '')]]); },
    function () { var a = R.nz(-5, 5), b = R.nz(-5, 5); return { enun: 'Pendiente de una recta perpendicular a ' + M(gen(a, b, R.int(-6, 6))) + '.', campos: [{ et: 'm', v: Q.F(b, a) }], resp: [['Pendiente dada', M('m = -\\dfrac{A}{B} = ' + X.vtex(-a / b))], ['Perpendicular', M('m_\\perp = \\dfrac{B}{A} = ' + Q.tex(Q.F(b, a)))]] }; },
    function () { var m = R.nz(-3, 3), x0 = R.int(-4, 4), y0 = R.int(-4, 4); return { enun: 'Ordenada al origen de la paralela a ' + M('y = ' + X.terms([[m, 'x'], [1, '']])) + ' que pasa por ' + M(X.ptx([x0, y0])) + '.', campos: [{ et: 'b', v: y0 - m * x0 }], resp: [['Misma pendiente', M('b = y_0 - m x_0 = ' + y0 + ' - ' + X.pvp(m) + X.pvp(x0) + ' = ' + (y0 - m * x0))]] }; },
    function () { var a = R.int(-5, 5), b = R.int(-5, 5), c = R.int(-5, 5), d = R.int(-5, 5); if (a === c && b === d) c++; var Mx = (a + c) / 2, My = (b + d) / 2, Rr = X.normGen(c - a, d - b, -((c - a) * Mx + (d - b) * My));
      return { enun: 'Mediatriz del segmento de ' + M(X.ptx([a, b])) + ' a ' + M(X.ptx([c, d])) + ' en forma ' + M('Ax + By + C = 0') + ' (A, B, C enteros sin factor común, A ≥ 0).', campos: [{ et: 'A', v: Rr.A }, { et: 'B', v: Rr.B }, { et: 'C', v: Rr.C }],
        resp: [['Punto medio', M('M\\left(' + X.vtex(Mx) + ',\\ ' + X.vtex(My) + '\\right)')], ['Normal = dirección del segmento', M('(' + (c - a) + ')x + (' + (d - b) + ')y + C = 0')], ['Resultado', M(X.genRectaTex(Rr))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labGiro, ejClasif, labParPer, ejParPer, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
