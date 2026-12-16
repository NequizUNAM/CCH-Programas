/* LABORATORIOS · MAT3-U5-T09 (5.9 Problemas de aplicación de la elipse) · Aprendizaje 18.
   Cámara susurrante: rayos de F₁ que se reflejan hacia F₂ (animación), órbita con datos de la NASA (EJ), arco semielíptico de un túnel (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, Q = X.Q, vt = X.vtex;
  function leeQ(v, ks) { var o = {}; for (var i = 0; i < ks.length; i++) { var q = Q.parse(v[ks[i]]); if (!q) return null; o[ks[i]] = Q.val(q); } return o; }

  function labSusurro() {
    var raiz = $('#lab-susurro'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), v = { n: 12, b: 4 }, a = 7, an = null;
    /* punto donde el rayo que sale de F₁(−c, 0) con ángulo φ toca la elipse x²/a² + y²/b² = 1 */
    function impacto(c, b, fi) { var u = Math.cos(fi), w = Math.sin(fi), A = u * u / (a * a) + w * w / (b * b), B = -2 * c * u / (a * a), Cn = c * c / (a * a) - 1, t = (-B + Math.sqrt(B * B - 4 * A * Cn)) / (2 * A); return [-c + t * u, t * w]; }
    function draw(t) {
      var b = v.b, c = Math.sqrt(a * a - b * b), s = t == null ? null : 2 * a * t, Cc = X.cart(svg, { W: 640, H: 340, x0: -9, x1: 9, y0: -4.8, y1: 4.8, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true }); X.recorta(Cc);
      X.elDibuja(Cc, { h: 0, k: 0, a: a, b: b, hz: true }, { ejes: false, pts: false, col: '#334155' });
      for (var j = 0; j < v.n; j++) { var fi = 2 * Math.PI * (j + 0.5) / v.n, P = impacto(c, b, fi), d1 = Math.hypot(P[0] + c, P[1]);
        if (s == null) { Cc.seg(-c, 0, P[0], P[1], { col: X.COL.par, w: 1.4 }); Cc.seg(P[0], P[1], c, 0, { col: X.COL.x, w: 1.4, dash: '4 3' }); continue; }
        if (s <= d1) { var q = s / d1; Cc.seg(-c, 0, -c + q * (P[0] + c), q * P[1], { col: X.COL.par, w: 2 }); Cc.pt(-c + q * (P[0] + c), q * P[1], { col: X.COL.par, r: 3 }); }
        else { var d2 = 2 * a - d1, r2 = Math.min(1, (s - d1) / d2); Cc.seg(-c, 0, P[0], P[1], { col: X.COL.par, w: 1.2 }); Cc.seg(P[0], P[1], P[0] + r2 * (c - P[0]), P[1] + r2 * (0 - P[1]), { col: X.COL.x, w: 2 }); Cc.pt(P[0] + r2 * (c - P[0]), P[1] * (1 - r2), { col: X.COL.x, r: 3 }); } }
      Cc.pt(-c, 0, { col: X.COL.res, r: 7, label: 'F₁ (habla)', dy: 22 }); Cc.pt(c, 0, { col: X.COL.y, r: 7, label: 'F₂ (escucha)', dy: 22 });
      res.innerHTML = '<p class="mb-0">Elipse con ' + M('a = 7,\\ b = ' + f(b)) + ' y focos en ' + M('(\\pm' + f(c, 3) + ',\\ 0)') + '. Cada rayo que sale de ' + M('F_1') + ' se refleja y pasa por ' + M('F_2') + '. Además, como ' + M('PF_1 + PF_2 = 2a = 14') + ' para todo ' + M('P') + ', todos los rayos recorren la misma distancia: el sonido emitido en un foco llega <b>al mismo tiempo</b> por todos los caminos al otro foco.' + (t != null && t >= 1 ? ' <b>¡Llegaron todos juntos a F₂!</b>' : '') + '</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['n', 'Número de rayos', 4, 24, 2, 12], ['b', 'Semieje menor b', 3, 6.5, 0.5, 4]], function (o) { v = o; if (an) an.stop(); draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(4000, draw); });
  }

  function ejOrbita() {
    X.ejemplo({
      raiz: '#ej-orbita', id: 'MAT3-U5-T09-EJ01', propuesta: { pe: '147.1', af: '152.1' },
      validar: function (v) { var o = leeQ(v, ['pe', 'af']); if (!o) return 'Escribe el perihelio y el afelio.'; if (!(o.pe > 0 && o.af >= o.pe)) return '<b>Restricción:</b> 0 < perihelio ≤ afelio.'; return null; },
      preparar: function (v) { var o = leeQ(v, ['pe', 'af']); o.a = (o.pe + o.af) / 2; o.c = (o.af - o.pe) / 2; o.e = o.c / o.a; o.b = Math.sqrt(o.a * o.a - o.c * o.c); return o; },
      resumen: function (o) { return MD(C('sol', '\\dfrac{x^2}{' + f(o.a * o.a, 4) + '} + \\dfrac{y^2}{' + f(o.b * o.b, 4) + '} = 1')) + '<p class="mb-0">' + M('e \\approx ' + f(o.e, 4)) + (o.e < 0.05 ? ': la órbita es casi circular (' + M('b/a \\approx ' + f(o.b / o.a, 5)) + ').' : '.') + '</p>'; },
      pasos: function (o) { return [
        ['Ubica los datos', 'El Sol está en un foco. El perihelio (distancia mínima) es ' + M('a - c = ' + f(o.pe)) + ' y el afelio (máxima) es ' + M('a + c = ' + f(o.af)) + '.'],
        ['Semieje mayor', M('a = \\dfrac{' + f(o.pe) + ' + ' + f(o.af) + '}{2} = ' + f(o.a, 4))],
        ['Distancia del centro al Sol', M('c = \\dfrac{' + f(o.af) + ' - ' + f(o.pe) + '}{2} = ' + f(o.c, 4))],
        ['Excentricidad', M('e = \\dfrac{c}{a} = \\dfrac{' + f(o.c, 4) + '}{' + f(o.a, 4) + '} \\approx ' + f(o.e, 4))],
        ['Semieje menor', M('b = \\sqrt{a^2 - c^2} \\approx ' + f(o.b, 4))],
        ['Ecuación (centro en el origen)', M(C('sol', '\\dfrac{x^2}{' + f(o.a * o.a, 4) + '} + \\dfrac{y^2}{' + f(o.b * o.b, 4) + '} = 1'))]]; },
      dibujar: function (o, i, raiz) { var E = { h: 0, k: 0, a: o.a, b: o.b, hz: true }, Cc = X.plano($('svg.mx-fig', raiz), X.elPts(E), { H: 340, marg: o.a * 0.15 });
        if (i < 0 || i >= 4) X.elDibuja(Cc, E, { pts: false, anim: i === 4, col: X.COL.x }); else Cc.seg(-o.a, 0, o.a, 0, { col: X.COL.par, w: 1.6, dash: '6 4' });
        Cc.pt(o.c, 0, { col: '#f59e0b', r: 9, label: 'Sol (foco)' });
        if (i < 0 || i >= 1) { Cc.pt(o.a, 0, { col: X.COL.sol, r: 6, label: 'perihelio' }); Cc.pt(-o.a, 0, { col: X.COL.sol, r: 6, label: 'afelio' }); }
        if (i < 0 || i >= 2) Cc.pt(0, 0, { col: '#1f2937', r: 4, label: 'C', dy: 24 }); }
    });
  }

  function ejTunel() {
    X.ejemplo({
      raiz: '#ej-tunel', id: 'MAT3-U5-T09-EJ02', propuesta: { W: '12', H: '5', x: '4' },
      validar: function (v) { var o = leeQ(v, ['W', 'H', 'x']); if (!o) return 'Escribe el ancho, la altura y la distancia (acepta fracciones).'; if (!(o.W > 0 && o.H > 0)) return '<b>Restricción:</b> ancho y altura positivos.'; if (Math.abs(o.x) > o.W / 2) return '<b>Restricción:</b> la distancia al centro no puede pasar de la mitad del ancho (' + f(o.W / 2) + ' m).'; return null; },
      preparar: function (v) { var o = leeQ(v, ['W', 'H', 'x']); o.s = o.W / 2; o.y2 = o.H * o.H * (1 - o.x * o.x / (o.s * o.s)); o.y = Math.sqrt(Math.max(0, o.y2)); return o; },
      resumen: function (o) { return '<p class="mb-0 fs-5">A ' + M(f(Math.abs(o.x)) + '\\text{ m}') + ' del centro, la altura es ' + M(C('sol', 'y = ' + X.raizQ(o.y2) + '\\text{ m}')) + '. <small class="text-muted">(Datos hipotéticos.)</small></p>'; },
      pasos: function (o) { return [
        ['Modelo', 'Centro de la elipse en el punto medio del piso; semiejes ' + M(f(o.s) + '\\text{ (mitad del ancho)}') + ' y ' + M(f(o.H) + '\\text{ (altura)}') + ': ' + M('\\dfrac{x^2}{' + vt(o.s * o.s) + '} + \\dfrac{y^2}{' + vt(o.H * o.H) + '} = 1,\\ y \\ge 0')],
        ['Despeja y', M('y = ' + vt(o.H) + '\\sqrt{1 - \\dfrac{x^2}{' + vt(o.s * o.s) + '}}')],
        ['Sustituye x = ' + f(o.x), M('y = ' + vt(o.H) + '\\sqrt{1 - \\dfrac{' + vt(o.x * o.x) + '}{' + vt(o.s * o.s) + '}} = ' + vt(o.H) + '\\sqrt{' + vt(1 - o.x * o.x / (o.s * o.s)) + '}')],
        ['Resultado', M(C('sol', 'y = ' + X.raizQ(o.y2))) + ' m. ' + (o.y < o.H * 0.5 ? 'Cerca de las orillas la altura baja rápido.' : 'Aún queda más de la mitad de la altura máxima.')]]; },
      dibujar: function (o, i, raiz) { var Cc = X.plano($('svg.mx-fig', raiz), [[-o.s, 0], [o.s, o.H]], { H: 300, marg: 1 });
        Cc.poly([[-o.s - 1, 0], [o.s + 1, 0], [o.s + 1, -0.4], [-o.s - 1, -0.4]], { col: 'none', fill: 'rgba(100,116,139,.35)' });
        X.curva(Cc, function (t) { return o.s * Math.cos(t); }, function (t) { return o.H * Math.sin(t); }, 0, Math.PI, { col: X.COL.sol, w: 3.5, fill: '#94a3b8', fop: 0.15, anim: i === 0 });
        Cc.seg(-o.s, 0, o.s, 0, { col: X.COL.par, w: 1.6, dash: '6 4' }); Cc.seg(0, 0, 0, o.H, { col: X.COL.y, w: 1.6, dash: '6 4' });
        Cc.txt(o.s / 2, 0, f(o.s) + ' m', { dy: 18, col: X.COL.par }); Cc.txt(0, o.H / 2, f(o.H) + ' m', { dx: -28, col: X.COL.y });
        if (i < 0 || i >= 2) { Cc.seg(o.x, 0, o.x, o.y, { col: X.COL.res, w: 3 }); Cc.pt(o.x, o.y, { col: X.COL.res, r: 6 }); Cc.txt(o.x, o.y / 2, 'y ≈ ' + f(o.y, 2) + ' m', { dx: o.x >= 0 ? 52 : -52, col: X.COL.res }); } }
    });
  }

  var gens = [
    function () { var t = R.pick([[2, 8], [3, 7], [1, 9], [4, 6]]); return { enun: 'Una órbita hipotética tiene perihelio ' + M(t[0]) + ' y afelio ' + M(t[1]) + ' (unidades arbitrarias). Calcula a y c.', campos: [{ et: 'a', v: (t[0] + t[1]) / 2 }, { et: 'c', v: (t[1] - t[0]) / 2 }], resp: [['Fórmulas', M('a = \\tfrac{' + t[0] + ' + ' + t[1] + '}{2} = ' + (t[0] + t[1]) / 2 + ',\\ c = \\tfrac{' + t[1] + ' - ' + t[0] + '}{2} = ' + (t[1] - t[0]) / 2)]] }; },
    function () { var a = R.pick([5, 10, 13]), x = a === 5 ? 3 : a === 10 ? 6 : 5, H = R.int(2, 6); return { enun: 'Un arco semielíptico (hipotético) tiene ' + 2 * a + ' m de ancho y ' + H + ' m de altura. ¿Qué altura tiene a ' + x + ' m del centro?', campos: [{ et: 'y (m)', v: H * Math.sqrt(a * a - x * x) / a, tol: 0.01 }], resp: [['Sustituye', M('y = ' + H + '\\sqrt{1 - \\tfrac{' + x * x + '}{' + a * a + '}} = ' + H + '\\cdot\\tfrac{' + Math.sqrt(a * a - x * x) + '}{' + a + '}')]] }; },
    function () { var a = R.int(4, 9); return X.opcion('En una cámara susurrante elíptica con ' + M('a = ' + a) + ' m, ¿cuánto recorre el sonido de un foco al otro, rebotando en la pared?', M(2 * a + '\\text{ m}'), [M(a + '\\text{ m}'), M(4 * a + '\\text{ m}')], [['Definición', M('PF_1 + PF_2 = 2a = ' + 2 * a) + ' sin importar el punto de rebote.']]); },
    function () { var e = R.pick([['Tierra', 0.017], ['Marte', 0.094], ['Mercurio', 0.206]]); return { enun: 'Según la NASA, la excentricidad de la órbita de ' + e[0] + ' es ' + M(e[1]) + '. En un modelo a escala con ' + M('a = 10') + ' cm, ¿a cuántos cm del centro va el Sol (' + M('c') + ')?', campos: [{ et: 'c (cm)', v: 10 * e[1], tol: 0.005 }], resp: [['c = ae', M('c = 10\\cdot ' + e[1] + ' = ' + f(10 * e[1], 3)) + ' cm: casi en el centro.']] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labSusurro, ejOrbita, ejTunel, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
