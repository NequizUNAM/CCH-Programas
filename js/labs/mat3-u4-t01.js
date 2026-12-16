/* LABORATORIOS · MAT3-U4-T01 (4.1 La parábola como lugar geométrico) · Aprendizajes 1, 2 y 3.
   Doblado de papel animado (lab), simetría con P y P' (lab), ¿P equidista del foco y la directriz? (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt;
  var VEN = { W: 640, H: 360, x0: -9, x1: 9, y0: -4, y1: 6.5, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true };
  function raizT(s) { var r = Math.sqrt(s); return Math.abs(r - Math.round(r)) < 1e-9 ? String(Math.round(r)) : '\\sqrt{' + f(s, 4) + '} \\approx ' + f(r, 4); }

  function labDoblado() {
    var raiz = $('#lab-doblado'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), v = { p: 1.5, n: 25 }, an = null;
    function draw(t) {
      var Cc = X.cart(svg, VEN); X.recorta(Cc); var p = v.p, n = v.n, k = t == null ? n : Math.floor(t * n + 1e-9), ds = [], hi;
      for (var j = 0; j < n; j++) ds.push(-8 + 16 * j / (n - 1));
      hi = t == null ? ds.reduce(function (b, d, j) { return Math.abs(d - 3.5) < Math.abs(ds[b] - 3.5) ? j : b; }, 0) : k - 1;
      Cc.hline(-p, { col: X.COL.res, dash: '8 5', w: 2.2 }); Cc.txt(-8.6, -p, 'directriz', { dy: -8, anchor: 'start', col: X.COL.res });
      ds.slice(0, k).forEach(function (d, j) { var m = [d / 2, 0], u = [2 * p, d], L = Math.hypot(u[0], u[1]); u = [u[0] / L, u[1] / L];
        Cc.seg(m[0] - 30 * u[0], m[1] - 30 * u[1], m[0] + 30 * u[0], m[1] + 30 * u[1], { col: j === hi ? X.COL.par : 'rgba(21,101,192,.35)', w: j === hi ? 2.5 : 1.2 }); });
      if (hi >= 0) { var d = ds[hi], P = [d, d * d / (4 * p)], D = [d, -p];
        Cc.seg(D[0], D[1], 0, p, { col: '#64748b', w: 1.4, dash: '4 4' }); Cc.seg(P[0], P[1], 0, p, { col: X.COL.y, w: 3 }); Cc.seg(P[0], P[1], D[0], D[1], { col: X.COL.x, w: 3 });
        Cc.pt(D[0], D[1], { col: X.COL.res, r: 5, label: 'D', dy: 18 }); Cc.pt(P[0], P[1], { col: X.COL.sol, r: 6, label: 'P' });
        res.innerHTML = '<p class="mb-0">Pliegue ' + (hi + 1) + ' de ' + n + ' (naranja): el doblez es la mediatriz de ' + M('\\overline{DF}') + '. Toca la curva en ' + M('P(' + f(P[0], 2) + ',\\ ' + f(P[1], 2) + ')') + ' con ' + M('PF = PD \\approx ' + f(P[1] + p, 3)) + '.' + (k === n ? ' Los pliegues <b>envuelven</b> una parábola: cada punto de la curva equidista del foco y de la directriz.' : '') + '</p>'; Util.tex(res); }
      if (t == null || k === n) X.parDibuja(Cc, { eje: 'v', h: 0, k: 0, p: p }, { dir: false, eje: false, lr: false, pts: false, col: X.COL.sol, span: 9 });
      Cc.pt(0, p, { col: X.COL.par, r: 7, label: 'F' });
    }
    X.sliders($('.ctl', raiz), [['p', 'Distancia del foco al vértice p', 0.5, 3, 0.25, 1.5], ['n', 'Número de pliegues', 5, 40, 1, 25]], function (o) { v = o; if (an) an.stop(); draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(9000, draw); });
  }

  function labSim() {
    var raiz = $('#lab-sim'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    function draw(v) {
      var Cc = X.cart(svg, VEN); X.recorta(Cc); var p = v.p, x = v.x, P = [x, x * x / (4 * p)], Ps = [-x, P[1]];
      X.parDibuja(Cc, { eje: 'v', h: 0, k: 0, p: p }, { col: X.COL.sol, span: 9, lr: false });
      [[P, X.COL.y, X.COL.x, 'P'], [Ps, 'rgba(46,125,50,.55)', 'rgba(21,101,192,.55)', "P'"]].forEach(function (q) { var Q = q[0]; Cc.seg(Q[0], Q[1], 0, p, { col: q[1], w: 3 }); Cc.seg(Q[0], Q[1], Q[0], -p, { col: q[2], w: 3, dash: '6 4' }); Cc.pt(Q[0], -p, { col: q[2], r: 4 }); Cc.pt(Q[0], Q[1], { col: X.COL.sol, r: 6, label: q[3] }); });
      Cc.seg(Ps[0], Ps[1], P[0], P[1], { col: '#7c3aed', w: 1.5, dash: '3 3' });
      var PF = Math.hypot(P[0], P[1] - p);
      res.innerHTML = '<p class="mb-0">' + M('PF = \\sqrt{' + X.pvp(+f(x, 2)) + '^2 + (' + f(P[1], 3) + ' - ' + p + ')^2} \\approx ' + f(PF, 3)) + ' y ' + M('PD = ' + f(P[1], 3) + ' + ' + p + ' = ' + f(P[1] + p, 3)) + '. El simétrico ' + M("P'(" + f(-x, 2) + ',\\ ' + f(P[1], 3) + ')') + ' cumple lo mismo: el segmento ' + M("PP'") + ' es perpendicular al eje ' + M('x = 0') + ' y este lo corta a la mitad.</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['x', 'Abscisa de P', -6, 6, 0.5, 3], ['p', 'p', 0.5, 3, 0.25, 1.5]], draw);
  }

  function ejPert() {
    X.ejemplo({
      raiz: '#ej-pert', id: 'MAT3-U4-T01-EJ01', propuesta: { dir: 'h', c: '-2', fx: '0', fy: '2', px: '4', py: '2' },
      validar: function (v) { var o = X.nums(v, ['c', 'fx', 'fy', 'px', 'py']); if (!o) return 'Escribe todos los números.'; if ((v.dir === 'h' ? o.fy : o.fx) === o.c) return '<b>Restricción:</b> el foco no puede estar sobre la directriz.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['c', 'fx', 'fy', 'px', 'py']); o.dir = v.dir; o.PF2 = Math.pow(o.px - o.fx, 2) + Math.pow(o.py - o.fy, 2); o.PF = Math.sqrt(o.PF2); o.Pd = Math.abs(v.dir === 'h' ? o.py - o.c : o.px - o.c); o.si = Math.abs(o.PF - o.Pd) < 1e-9;
        o.par = v.dir === 'h' ? { eje: 'v', h: o.fx, k: (o.fy + o.c) / 2, p: (o.fy - o.c) / 2 } : { eje: 'h', h: (o.fx + o.c) / 2, k: o.fy, p: (o.fx - o.c) / 2 }; return o; },
      resumen: function (o) { return '<p class="mb-0 fs-5">' + M(C('sol', 'PF ' + (o.si ? '=' : '\\neq') + ' Pd')) + ' · ' + (o.si ? 'P <b>pertenece</b> a la parábola.' : 'P <b>no</b> pertenece a la parábola.') + '</p>'; },
      pasos: function (o) { var dd = o.dir === 'h' ? '|' + f(o.py) + ' - ' + X.pvp(o.c) + '|' : '|' + f(o.px) + ' - ' + X.pvp(o.c) + '|';
        return [['Distancia al foco', M('PF = \\sqrt{(' + f(o.px) + ' - ' + X.pvp(o.fx) + ')^2 + (' + f(o.py) + ' - ' + X.pvp(o.fy) + ')^2} = ' + raizT(o.PF2))],
          ['Distancia a la directriz', (o.dir === 'h' ? 'Directriz horizontal: ' + M('Pd = |y - c|') : 'Directriz vertical: ' + M('Pd = |x - c|')) + ' = ' + M(dd + ' = ' + f(o.Pd, 4))],
          ['Compara', M(C('sol', 'PF ' + (o.si ? '=' : '\\neq') + ' Pd')) + (o.si ? ': P equidista, pertenece.' : ': no equidista, no pertenece.')],
          ['La parábola completa', 'Su vértice es el punto medio entre el foco y la directriz: ' + M('V(' + X.vtex(o.par.h) + ',\\ ' + X.vtex(o.par.k) + '),\\ p = ' + X.vtex(o.par.p)) + '; ecuación ' + M(X.parOrdTex(o.par)) + '.']]; },
      dibujar: function (o, i, raiz) { var Pp = [o.px, o.py], Cc = X.plano($('svg.mx-fig', raiz), X.parPts(o.par).concat([Pp]), { H: 340, marg: 2 });
        if (i < 0 || i >= 3) X.parDibuja(Cc, o.par, { col: X.COL.sol, lr: false, etq: true }); else { if (o.dir === 'h') Cc.hline(o.c, { col: X.COL.res, dash: '8 5', w: 2 }); else Cc.vline(o.c, { col: X.COL.res, dash: '8 5', w: 2 }); Cc.pt(o.fx, o.fy, { col: X.COL.par, label: 'F' }); }
        Cc.seg(Pp[0], Pp[1], o.fx, o.fy, { col: X.COL.y, w: 3 }); if (o.dir === 'h') Cc.seg(Pp[0], Pp[1], Pp[0], o.c, { col: X.COL.x, w: 3, dash: '6 4' }); else Cc.seg(Pp[0], Pp[1], o.c, Pp[1], { col: X.COL.x, w: 3, dash: '6 4' });
        Cc.pt(Pp[0], Pp[1], { col: o.si ? X.COL.y : X.COL.res, r: 7, label: 'P' }); }
    });
  }

  var gens = [
    function () { var p = R.nz(-3, 3), h = R.int(-3, 3), k = R.int(-3, 3); return { enun: 'Una parábola tiene foco ' + M(X.ptx([h, k + p])) + ' y directriz ' + M('y = ' + (k - p)) + '. ¿Cuál es su vértice?', campos: [{ et: 'x', v: h }, { et: 'y', v: k }], resp: [['Punto medio', 'El vértice está a la mitad entre el foco y la directriz, sobre el eje: ' + M('V(' + h + ',\\ ' + k + ')')]] }; },
    function () { var p = R.nz(-4, 4); return { enun: '¿Cuánto mide el lado recto de la parábola con foco ' + M('(0,\\ ' + p + ')') + ' y directriz ' + M('y = ' + (-p)) + '?', campos: [{ et: 'LR', v: Math.abs(4 * p) }], resp: [['Lado recto', M('|4p| = |4(' + p + ')| = ' + Math.abs(4 * p))]] }; },
    function () { var p = R.int(1, 3), x = 2 * p * R.pick([1, 2, -1, -2]), y = x * x / (4 * p); return { enun: 'El punto ' + M(X.ptx([x, y])) + ' está en la parábola con foco ' + M('(0,\\ ' + p + ')') + ' y directriz ' + M('y = ' + (-p)) + '. ¿Cuál es su simétrico respecto al eje?', campos: [{ et: 'x', v: -x }, { et: 'y', v: y }], resp: [['Reflexión en x = 0', M('(' + (-x) + ',\\ ' + y + ')')]] }; },
    function () { var p = R.int(1, 3), x = 2 * p, y = p; return X.opcion('El punto ' + M('(' + x + ',\\ ' + y + ')') + ', ¿equidista del foco ' + M('(0,\\ ' + p + ')') + ' y de la directriz ' + M('y = ' + (-p)) + '?', 'Sí: ambas distancias valen ' + 2 * p, ['No: PF = ' + p + ' y Pd = ' + 2 * p, 'No: PF = ' + 2 * p + ' y Pd = ' + p], [['Distancias', M('PF = \\sqrt{' + x + '^2 + 0^2} = ' + 2 * p + ',\\ Pd = |' + y + ' - (' + (-p) + ')| = ' + 2 * p)]]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labDoblado, labSim, ejPert, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
