/* LABORATORIOS · MAT3-U5-T01 (5.1 La circunferencia como lugar geométrico y su ecuación ordinaria) · Aprendizajes 1 a 5.
   Compás animado con centro arrastrable (lab), ¿P está en la circunferencia? (EJ), Pitágoras en cada punto (lab),
   deducción de la ecuación (EJ), de la ecuación a la gráfica (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, Q = X.Q, vt = X.vtex;
  function leeQ(v, ks) { var o = {}; for (var i = 0; i < ks.length; i++) { var q = Q.parse(v[ks[i]]); if (!q) return null; o[ks[i]] = Q.val(q); } return o; }
  var VEN = { W: 640, H: 360, x0: -9, x1: 9, y0: -5.5, y1: 5.5, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true };

  function labCompas() {
    var raiz = $('#lab-compas'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), Ct = [0, 0], r = 3, an = null;
    function draw(t) {
      var Cc = X.cart(svg, VEN); X.recorta(Cc); var e = t == null ? 1 : t, th = 2 * Math.PI * e, P = [Ct[0] + r * Math.cos(th), Ct[1] + r * Math.sin(th)];
      if (e > 0.001) X.curva(Cc, function (s) { return Ct[0] + r * Math.cos(s); }, function (s) { return Ct[1] + r * Math.sin(s); }, 0, th, { col: X.COL.x, w: 3.5 });
      var mid = [(Ct[0] + P[0]) / 2, (Ct[1] + P[1]) / 2], nrm = [-(P[1] - Ct[1]) / r, (P[0] - Ct[0]) / r], A = [mid[0] + 1.6 * nrm[0], mid[1] + 1.6 * nrm[1]];
      Cc.seg(Ct[0], Ct[1], A[0], A[1], { col: '#475569', w: 4 }); Cc.seg(A[0], A[1], P[0], P[1], { col: '#475569', w: 4 }); Cc.pt(A[0], A[1], { col: '#475569', r: 5 });
      Cc.seg(Ct[0], Ct[1], P[0], P[1], { col: X.COL.par, w: 2, dash: '5 4' }); Cc.txt(mid[0], mid[1], 'r = ' + f(r), { dy: -8, col: X.COL.par });
      Cc.pt(P[0], P[1], { col: X.COL.sol, r: 6, label: 'P' });
      Cc.drag(Ct[0], Ct[1], function (x, y) { Ct = [x, y]; if (an) an.stop(); setTimeout(function () { draw(); }, 0); }, { label: 'C', col: X.COL.sol, aria: 'Centro movible; usa las flechas' });
      res.innerHTML = '<p class="mb-0">Centro ' + M('C(' + Ct[0] + ',\\ ' + Ct[1] + ')') + ', radio ' + M('r = ' + f(r)) + '. El lápiz solo marca puntos con ' + M('d(P, C) = ' + f(r)) + ': diámetro ' + M('2r = ' + f(2 * r)) + '. Arrastra el centro: la circunferencia se mueve, pero su forma depende solo de ' + M('r') + '.</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['r', 'Radio r', 1, 5, 0.5, 3]], function (o) { r = o.r; if (an) an.stop(); draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(3500, draw); });
  }

  function ejPertc() {
    X.ejemplo({
      raiz: '#ej-pertc', id: 'MAT3-U5-T01-EJ01', propuesta: { h: '1', k: '-2', r: '5', px: '4', py: '2' },
      validar: function (v) { var o = leeQ(v, ['h', 'k', 'r', 'px', 'py']); if (!o) return 'Escribe todos los números.'; if (o.r <= 0) return '<b>Restricción:</b> r > 0.'; return null; },
      preparar: function (v) { var o = leeQ(v, ['h', 'k', 'r', 'px', 'py']); o.d2 = Math.pow(o.px - o.h, 2) + Math.pow(o.py - o.k, 2); o.d = Math.sqrt(o.d2); o.cmp = Math.abs(o.d - o.r) < 1e-9 ? 0 : o.d < o.r ? -1 : 1; return o; },
      resumen: function (o) { var t = ['dentro de la circunferencia (interior)', 'sobre la circunferencia', 'fuera de la circunferencia (exterior)'][o.cmp + 1]; return '<p class="mb-0 fs-5">' + M(C('sol', 'd(P, C) ' + ['<', '=', '>'][o.cmp + 1] + ' r')) + ': P está <b>' + t + '</b>.</p>'; },
      pasos: function (o) { return [['Distancia al centro', M('d(P, C) = \\sqrt{(' + f(o.px) + ' - ' + X.pvp(o.h) + ')^2 + (' + f(o.py) + ' - ' + X.pvp(o.k) + ')^2} = \\sqrt{' + f(o.d2, 4) + '} = ' + X.raizQ(o.d2))],
        ['Compara con el radio', M(X.raizQ(o.d2, true) + ' ' + ['<', '=', '>'][o.cmp + 1] + ' ' + f(o.r))],
        ['Conclusión', o.cmp === 0 ? 'P cumple la definición: pertenece a la circunferencia.' : 'P no está a distancia r: no pertenece (es ' + (o.cmp < 0 ? 'interior' : 'exterior') + ').']]; },
      dibujar: function (o, i, raiz) { var Cc = X.plano($('svg.mx-fig', raiz), [[o.h - o.r, o.k - o.r], [o.h + o.r, o.k + o.r], [o.px, o.py]], { H: 340, marg: 1 });
        X.circDibuja(Cc, o.h, o.k, o.r, { col: X.COL.x, etq: true }); Cc.seg(o.h, o.k, o.px, o.py, { col: X.COL.par, w: 2.5, dash: '6 4' });
        Cc.pt(o.px, o.py, { col: i < 0 || i >= 1 ? (o.cmp === 0 ? X.COL.y : X.COL.res) : '#002663', r: 7, label: 'P' }); }
    });
  }

  function labPit() {
    var raiz = $('#lab-pit'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), r = 4, an = null;
    function draw(t) {
      var Cc = X.cart(svg, VEN); X.recorta(Cc); var th = 2 * Math.PI * (t == null ? 0.15 : t), P = [r * Math.cos(th), r * Math.sin(th)];
      X.circDibuja(Cc, 0, 0, r, { col: '#94a3b8', w: 2, centro: false });
      Cc.poly([[0, 0], [P[0], 0], P], { col: 'none', fill: 'rgba(136,14,79,.08)' });
      Cc.seg(0, 0, P[0], 0, { col: X.COL.x, w: 3.5 }); Cc.seg(P[0], 0, P[0], P[1], { col: X.COL.y, w: 3.5 }); Cc.seg(0, 0, P[0], P[1], { col: X.COL.sol, w: 3.5 });
      Cc.txt(P[0] / 2, 0, '|x| = ' + f(Math.abs(P[0]), 2), { dy: P[1] >= 0 ? 18 : -8, col: X.COL.x }); Cc.txt(P[0], P[1] / 2, '|y| = ' + f(Math.abs(P[1]), 2), { dx: P[0] >= 0 ? 48 : -48, col: X.COL.y });
      Cc.pt(P[0], P[1], { col: X.COL.sol, r: 7, label: 'P' });
      res.innerHTML = '<p class="mb-0">' + M(f(P[0], 2) + '^2 + ' + X.pvp(+f(P[1], 2)) + '^2 \\approx ' + f(P[0] * P[0] + P[1] * P[1], 2) + ' = ' + r + '^2') + ': en cada posición los catetos cambian, pero la suma de sus cuadrados es siempre ' + M('r^2 = ' + r * r) + '. Por eso la circunferencia con centro en el origen es ' + M('x^2 + y^2 = ' + r * r) + '.</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['r', 'Radio r', 1, 5, 0.5, 4]], function (o) { r = o.r; if (an) an.stop(); draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(7000, draw); });
  }

  function ejDedc() {
    X.ejemplo({
      raiz: '#ej-dedc', id: 'MAT3-U5-T01-EJ02', propuesta: { h: '3', k: '-1', r: '4' },
      validar: function (v) { var o = leeQ(v, ['h', 'k', 'r']); if (!o) return 'Escribe h, k y r (acepta fracciones).'; if (o.r <= 0) return '<b>Restricción:</b> el radio es positivo.'; return null; },
      preparar: function (v) { return leeQ(v, ['h', 'k', 'r']); },
      resumen: function (o) { return MD(C('sol', X.circOrdTex(o.h, o.k, o.r * o.r))); },
      pasos: function (o) { var orig = o.h === 0 && o.k === 0; return [['Condición', 'Un punto ' + M('P(x, y)') + ' está en la circunferencia si ' + M('d(P, C) = ' + vt(o.r))],
        ['Fórmula de la distancia', M('\\sqrt{' + X.sq('x', o.h) + ' + ' + X.sq('y', o.k) + '} = ' + vt(o.r))],
        ['Eleva al cuadrado', 'Ambos miembros son positivos: ' + M(X.circOrdTex(o.h, o.k, o.r * o.r))],
        ['Ecuación ordinaria', M(C('sol', X.circOrdTex(o.h, o.k, o.r * o.r))) + (orig ? ' (centro en el origen: ' + M('x^2 + y^2 = r^2') + ')' : ' (centro ' + M('(' + vt(o.h) + ',\\ ' + vt(o.k) + ')') + ': se resta ' + M('h') + ' a ' + M('x') + ' y ' + M('k') + ' a ' + M('y') + ')')]]; },
      dibujar: function (o, i, raiz) { var Cc = X.plano($('svg.mx-fig', raiz), [[o.h - o.r, o.k - o.r], [o.h + o.r, o.k + o.r]], { H: 340, marg: 1 }), t = 0.8, P = [o.h + o.r * Math.cos(t), o.k + o.r * Math.sin(t)];
        if (i < 0 || i >= 2) X.circDibuja(Cc, o.h, o.k, o.r, { col: X.COL.x, anim: i === 2 }); else Cc.pt(o.h, o.k, { col: X.COL.sol, label: 'C' });
        Cc.seg(o.h, o.k, P[0], o.k, { col: X.COL.x, w: 2, dash: '4 3' }); Cc.seg(P[0], o.k, P[0], P[1], { col: X.COL.y, w: 2, dash: '4 3' }); Cc.seg(o.h, o.k, P[0], P[1], { col: X.COL.par, w: 2.5 }); Cc.pt(P[0], P[1], { col: X.COL.sol, label: 'P(x, y)' }); }
    });
  }

  function ejGrafc() {
    X.ejemplo({
      raiz: '#ej-grafc', id: 'MAT3-U5-T01-EJ03', propuesta: { h: '-2', k: '1', r2: '9' },
      validar: function (v) { var o = leeQ(v, ['h', 'k', 'r2']); if (!o) return 'Escribe h, k y r².'; if (o.r2 <= 0) return '<b>Restricción:</b> r² > 0 (si r² ≤ 0 no hay circunferencia).'; return null; },
      preparar: function (v) { var o = leeQ(v, ['h', 'k', 'r2']); o.r = Math.sqrt(o.r2); return o; },
      resumen: function (o) { return MD(C('sol', 'C(' + vt(o.h) + ',\\ ' + vt(o.k) + '),\\quad r = ' + X.raizQ(o.r2))); },
      pasos: function (o) { return [['Ecuación', M(X.circOrdTex(o.h, o.k, o.r2))], ['Centro (signos contrarios)', M('C(' + vt(o.h) + ',\\ ' + vt(o.k) + ')')], ['Radio', M('r = \\sqrt{' + vt(o.r2) + '} = ' + X.raizQ(o.r2))],
        ['Cuatro puntos', M('(' + f(o.h - o.r, 2) + ',\\ ' + vt(o.k) + '),\\ (' + f(o.h + o.r, 2) + ',\\ ' + vt(o.k) + '),\\ (' + vt(o.h) + ',\\ ' + f(o.k - o.r, 2) + '),\\ (' + vt(o.h) + ',\\ ' + f(o.k + o.r, 2) + ')')], ['Traza', 'Une los puntos con una curva a distancia constante del centro.']]; },
      dibujar: function (o, i, raiz) { var Cc = X.plano($('svg.mx-fig', raiz), [[o.h - o.r, o.k - o.r], [o.h + o.r, o.k + o.r]], { H: 340, marg: 1 }), all = i < 0;
        if (all || i >= 1) Cc.pt(o.h, o.k, { col: X.COL.sol, label: 'C' }); if (all || i >= 2) Cc.seg(o.h, o.k, o.h + o.r, o.k, { col: X.COL.par, w: 2.5 });
        if (all || i >= 3) [[o.r, 0], [-o.r, 0], [0, o.r], [0, -o.r]].forEach(function (d) { Cc.pt(o.h + d[0], o.k + d[1], { col: X.COL.x, r: 5 }); });
        if (all || i >= 4) X.circDibuja(Cc, o.h, o.k, o.r, { col: X.COL.x, anim: i === 4, centro: false }); }
    });
  }

  var gens = [
    function () { var h = R.int(-5, 5), k = R.int(-5, 5), r = R.int(1, 7); return { enun: 'Ecuación de la circunferencia con centro ' + M(X.ptx([h, k])) + ' y radio ' + r + ': ' + M('(x - h)^2 + (y - k)^2 = c') + '. Escribe h, k y c.', campos: [{ et: 'h', v: h }, { et: 'k', v: k }, { et: 'c', v: r * r }], resp: [['Ordinaria', M(X.circOrdTex(h, k, r * r))]] }; },
    function () { var h = R.int(-5, 5), k = R.int(-5, 5), r = R.int(2, 8); return { enun: 'Centro y radio de ' + M(X.circOrdTex(h, k, r * r)) + '.', campos: [{ et: 'h', v: h }, { et: 'k', v: k }, { et: 'r', v: r }], resp: [['Lee', M('C(' + h + ',\\ ' + k + '),\\ r = \\sqrt{' + r * r + '} = ' + r)]] }; },
    function () { var t = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), sg = R.pick([1, -1]); return X.opcion('¿El punto ' + M('(' + t[0] + ',\\ ' + sg * t[1] + ')') + ' pertenece a ' + M('x^2 + y^2 = ' + t[2] * t[2]) + '?', 'Sí', ['No'], [['Sustituye', M(t[0] * t[0] + ' + ' + t[1] * t[1] + ' = ' + t[2] * t[2]) + ' ✔']]); },
    function () { var a = R.int(-4, 4), b = R.int(-4, 4), c = R.int(-4, 4), d = R.int(-4, 4); if (a === c && b === d) c++; var r2 = (c - a) * (c - a) + (d - b) * (d - b);
      return { enun: 'Una circunferencia tiene centro ' + M(X.ptx([a, b])) + ' y pasa por ' + M(X.ptx([c, d])) + '. ¿Cuánto vale ' + M('r^2') + '?', campos: [{ et: 'r²', v: r2 }], resp: [['Distancia al cuadrado', M('r^2 = (' + c + ' - ' + X.pvp(a) + ')^2 + (' + d + ' - ' + X.pvp(b) + ')^2 = ' + r2)]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labCompas, ejPertc, labPit, ejDedc, ejGrafc, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
