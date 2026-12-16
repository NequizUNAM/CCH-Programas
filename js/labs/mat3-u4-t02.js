/* LABORATORIOS · MAT3-U4-T02 (4.2 Ecuación ordinaria de la parábola) · Aprendizajes 4, 5 y 6.
   Deducción desde PF = Pd (EJ), traslación animada del origen a V(h, k) (lab), pertenencia de un punto (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, Q = X.Q, vt = X.vtex;

  function leeQ(v, ks) { var o = {}; for (var i = 0; i < ks.length; i++) { var q = Q.parse(v[ks[i]]); if (!q) return null; o[ks[i]] = Q.val(q); } return o; }
  /* binomio (v − c) con signo limpio */
  var bin = function (v, c) { return Math.abs(c) < 1e-12 ? v : '(' + v + (c > 0 ? ' - ' : ' + ') + vt(Math.abs(c)) + ')'; };

  function ejDed() {
    X.ejemplo({
      raiz: '#ej-ded', id: 'MAT3-U4-T02-EJ01', propuesta: { eje: 'v', h: '0', k: '0', p: '2' },
      validar: function (v) { var o = leeQ(v, ['h', 'k', 'p']); if (!o) return 'Escribe h, k y p (acepta fracciones).'; if (o.p === 0) return '<b>Restricción:</b> p ≠ 0 (el foco no puede estar en la directriz).'; return null; },
      preparar: function (v) { var o = leeQ(v, ['h', 'k', 'p']); o.eje = v.eje; o.P = { eje: v.eje, h: o.h, k: o.k, p: o.p }; o.E = X.parEl(o.P); return o; },
      resumen: function (o) { return MD(C('sol', X.parOrdTex(o.P))); },
      pasos: function (o) { var vtc = o.eje === 'v', a = vtc ? 'x' : 'y', b = vtc ? 'y' : 'x', ha = vtc ? o.h : o.k, kb = vtc ? o.k : o.h, F = o.E.F, dirc = vtc ? o.E.dir.y : o.E.dir.x;
        return [['Datos', 'Foco ' + M('F(' + vt(F[0]) + ',\\ ' + vt(F[1]) + ')') + ', directriz ' + M(b + ' = ' + vt(dirc)) + ' y un punto cualquiera ' + M('P(x,\\ y)') + '.'],
          ['Definición PF = Pd', M('\\sqrt{' + X.sq(a, ha) + ' + ' + X.sq(b, vtc ? F[1] : F[0]) + '} = |' + (Math.abs(dirc) < 1e-12 ? b : b + (dirc > 0 ? ' - ' : ' + ') + vt(Math.abs(dirc))) + '|')],
          ['Eleva al cuadrado', M(X.sq(a, ha) + ' + ' + X.sq(b, vtc ? F[1] : F[0]) + ' = ' + X.sq(b, dirc))],
          ['Desarrolla (u = ' + b + ' − k)', 'Como ' + M(b + ' - ' + X.pvp(vtc ? F[1] : F[0]) + ' = u - ' + X.pvp(o.p)) + ' y ' + M(b + ' - ' + X.pvp(dirc) + ' = u + ' + X.pvp(o.p)) + ': ' + M(X.sq(a, ha) + ' + u^2 - 2(' + vt(o.p) + ')u + ' + X.pvp(o.p) + '^2 = u^2 + 2(' + vt(o.p) + ')u + ' + X.pvp(o.p) + '^2')],
          ['Cancela u² y p²', M(X.sq(a, ha) + ' = 4(' + vt(o.p) + ')u = ' + vt(4 * o.p) + bin(b, kb))],
          ['Ecuación ordinaria', M(C('sol', X.parOrdTex(o.P))) + (o.h === 0 && o.k === 0 ? ' (vértice en el origen)' : ' (vértice ' + M('V(' + vt(o.h) + ',\\ ' + vt(o.k) + ')') + ')')]]; },
      dibujar: function (o, i, raiz) { var Cc = X.plano($('svg.mx-fig', raiz), X.parPts(o.P), { H: 340, marg: 2 }), x = o.E.LR[1], E = o.E;
        if (i < 0 || i >= 5) X.parDibuja(Cc, o.P, { col: X.COL.sol, anim: i === 5 }); else { if (o.eje === 'v') Cc.hline(E.dir.y, { col: X.COL.res, dash: '8 5', w: 2 }); else Cc.vline(E.dir.x, { col: X.COL.res, dash: '8 5', w: 2 }); Cc.pt(E.F[0], E.F[1], { col: X.COL.par, label: 'F' }); }
        var P = x, D = o.eje === 'v' ? [P[0], E.dir.y] : [E.dir.x, P[1]]; if (i >= 1 || i < 0) { Cc.seg(P[0], P[1], E.F[0], E.F[1], { col: X.COL.y, w: 3 }); Cc.seg(P[0], P[1], D[0], D[1], { col: X.COL.x, w: 3, dash: '6 4' }); Cc.pt(P[0], P[1], { col: X.COL.sol, label: 'P(x, y)' }); } }
    });
  }

  function labTras() {
    var raiz = $('#lab-tras'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), v = { h: 3, k: -1, p: 1 }, an = null;
    function draw(t) {
      var e = t == null ? 1 : X.suave(t), Cc = X.cart(svg, { W: 640, H: 360, x0: -9, x1: 9, y0: -5.5, y1: 5.5, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true }); X.recorta(Cc);
      var P0 = { eje: 'v', h: 0, k: 0, p: v.p }, P1 = { eje: 'v', h: v.h * e, k: v.k * e, p: v.p };
      X.parDibuja(Cc, P0, { col: '#94a3b8', dir: false, eje: false, lr: false, pts: false, span: 9 });
      X.parDibuja(Cc, P1, { col: X.COL.sol, span: 9 });
      Cc.seg(0, 0, P1.h, P1.k, { col: X.COL.par, w: 2.5, dash: '5 4' }); if (e > 0.05) Cc.txt(P1.h / 2, P1.k / 2, '(h, k)', { dy: -10, col: X.COL.par });
      res.innerHTML = '<p class="mb-0">' + M('x^2 = ' + vt(4 * v.p) + 'y') + ' (gris) ' + (e >= 1 ? '→ ' + M(X.parOrdTex({ eje: 'v', h: v.h, k: v.k, p: v.p })) + '. El vértice pasa de ' + M('(0,0)') + ' a ' + M('V(' + v.h + ',\\ ' + v.k + ')') + '; el foco pasa a ' + M('(' + v.h + ',\\ ' + vt(v.k + v.p) + ')') + ' y la directriz a ' + M('y = ' + vt(v.k - v.p)) + '. Cada punto se movió ' + M(v.h) + ' a la derecha y ' + M(v.k) + ' arriba: por eso se escribe ' + M(X.sq('x', v.h)) + ' y ' + M(bin('y', v.k)) + '.' : '…') + '</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['h', 'h', -5, 5, 1, 3], ['k', 'k', -4, 4, 1, -1], ['p', 'p', -3, 3, 0.5, 1]], function (o) { if (o.p === 0) o.p = 0.5; v = o; if (an) an.stop(); draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(3000, draw); });
  }

  function ejPert2() {
    X.ejemplo({
      raiz: '#ej-pert2', id: 'MAT3-U4-T02-EJ02', propuesta: { eje: 'v', h: '1', k: '-2', p: '2', px: '5', py: '0' },
      validar: function (v) { var o = leeQ(v, ['h', 'k', 'p', 'px', 'py']); if (!o) return 'Escribe todos los números.'; if (o.p === 0) return '<b>Restricción:</b> p ≠ 0.'; return null; },
      preparar: function (v) { var o = leeQ(v, ['h', 'k', 'p', 'px', 'py']); o.P = { eje: v.eje, h: o.h, k: o.k, p: o.p }; var vtc = v.eje === 'v';
        o.izq = Math.pow((vtc ? o.px - o.h : o.py - o.k), 2); o.der = 4 * o.p * (vtc ? o.py - o.k : o.px - o.h); o.si = Math.abs(o.izq - o.der) < 1e-9; o.vtc = vtc; return o; },
      resumen: function (o) { return '<p class="mb-0 fs-5">' + M(C('sol', f(o.izq, 4) + (o.si ? ' = ' : ' \\neq ') + f(o.der, 4))) + ' · P ' + (o.si ? '<b>pertenece</b>' : '<b>no pertenece</b>') + ' a la parábola.</p>'; },
      pasos: function (o) { var a = o.vtc ? o.px : o.py, b = o.vtc ? o.py : o.px, ha = o.vtc ? o.h : o.k, kb = o.vtc ? o.k : o.h;
        return [['Ecuación', M(X.parOrdTex(o.P))], ['Sustituye P', M('(' + f(a) + ' - ' + X.pvp(ha) + ')^2 \\overset{?}{=} ' + vt(4 * o.p) + '(' + f(b) + ' - ' + X.pvp(kb) + ')')],
          ['Calcula cada miembro', M(f(o.izq, 4) + (o.si ? ' = ' : ' \\neq ') + f(o.der, 4))],
          ['Conclusión', o.si ? 'Las coordenadas satisfacen la ecuación: P está en la parábola (y equidista del foco y la directriz).' : 'No satisfacen la ecuación: P no está en la parábola.']]; },
      dibujar: function (o, i, raiz) { var Cc = X.plano($('svg.mx-fig', raiz), X.parPts(o.P).concat([[o.px, o.py]]), { H: 340, marg: 2 }); X.parDibuja(Cc, o.P, { col: X.COL.sol });
        Cc.pt(o.px, o.py, { col: i >= 2 || i < 0 ? (o.si ? X.COL.y : X.COL.res) : '#002663', r: 7, label: 'P' }); }
    });
  }

  var gens = [
    function () { var p = R.nz(-3, 3); return { enun: 'Ecuación de la parábola con vértice en el origen y foco ' + M('(0,\\ ' + p + ')') + ': ' + M('x^2 = cy') + '. ¿Cuánto vale c?', campos: [{ et: 'c', v: 4 * p }], resp: [['x² = 4py', M('c = 4p = ' + 4 * p)]] }; },
    function () { var h = R.int(-4, 4), k = R.int(-4, 4), p = R.nz(-3, 3); return { enun: 'Parábola horizontal con vértice ' + M(X.ptx([h, k])) + ' y ' + M('p = ' + p) + ': ' + M('(y - k)^2 = c(x - h)') + '. Escribe c y la abscisa del foco.', campos: [{ et: 'c', v: 4 * p }, { et: 'x del foco', v: h + p }], resp: [['Ecuación', M(X.parOrdTex({ eje: 'h', h: h, k: k, p: p }))], ['Foco', M('(h + p,\\ k) = (' + (h + p) + ',\\ ' + k + ')')]] }; },
    function () { var p = R.int(1, 3), x0 = 2 * R.int(1, 3), y0 = x0 * x0 / (4 * p); return { enun: 'Una parábola ' + M('x^2 = 4py') + ' pasa por ' + M(X.ptx([x0, y0])) + '. ¿Cuánto vale p?', campos: [{ et: 'p', v: p }], resp: [['Sustituye', M(x0 + '^2 = 4p(' + y0 + ') \\Rightarrow p = \\dfrac{' + x0 * x0 + '}{' + 4 * y0 + '} = ' + p)]] }; },
    function () { var p = R.int(1, 2), q = R.pick([[2 * p, p], [2 * p, p + 1], [4 * p, 4 * p]]), si = q[0] * q[0] === 4 * p * q[1]; return X.opcion('¿El punto ' + M(X.ptx(q)) + ' pertenece a ' + M('x^2 = ' + 4 * p + 'y') + '?', si ? 'Sí' : 'No', ['Sí', 'No'], [['Sustituye', M(q[0] + '^2 = ' + q[0] * q[0] + (si ? ' = ' : ' \\neq ') + 4 * p + '(' + q[1] + ')')]]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [ejDed, labTras, ejPert2, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
