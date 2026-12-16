/* LABORATORIOS · MAT3-U4-T04 (4.4 Representación algebraica y gráfica de la parábola) · Aprendizajes 9 y 10.
   De la ecuación a la gráfica paso a paso (EJ), vértice y foco arrastrables con la ecuación actualizada (lab) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, Q = X.Q, vt = X.vtex;
  function leeQ(v, ks) { var o = {}; for (var i = 0; i < ks.length; i++) { var q = Q.parse(v[ks[i]]); if (!q) return null; o[ks[i]] = Q.val(q); } return o; }
  var pt = function (P) { return '(' + vt(P[0]) + ',\\ ' + vt(P[1]) + ')'; };

  function ejGraf() {
    X.ejemplo({
      raiz: '#ej-graf', id: 'MAT3-U4-T04-EJ01', propuesta: { eje: 'v', h: '-1', k: '3', cp: '-8' },
      validar: function (v) { var o = leeQ(v, ['h', 'k', 'cp']); if (!o) return 'Escribe h, k y el coeficiente 4p.'; if (o.cp === 0) return '<b>Restricción:</b> 4p ≠ 0.'; return null; },
      preparar: function (v) { var o = leeQ(v, ['h', 'k', 'cp']); o.P = { eje: v.eje, h: o.h, k: o.k, p: o.cp / 4 }; o.E = X.parEl(o.P); o.vtc = v.eje === 'v'; return o; },
      resumen: function (o) { return MD(C('sol', X.parOrdTex(o.P))) + '<p class="mb-0">' + M('V' + pt(o.E.V) + ',\\ F' + pt(o.E.F) + ',\\ ' + (o.vtc ? 'y = ' + vt(o.E.dir.y) : 'x = ' + vt(o.E.dir.x)) + ',\\ LR = ' + vt(o.E.lr)) + '</p>'; },
      pasos: function (o) { var P = o.P, E = o.E;
        return [['Lee los parámetros', M('h = ' + vt(P.h) + ',\\ k = ' + vt(P.k) + ',\\ 4p = ' + vt(4 * P.p) + '\\Rightarrow p = ' + vt(P.p))],
          ['Vértice', M('V' + pt(E.V))],
          ['Orientación', 'Eje ' + (o.vtc ? 'vertical; como p ' + (P.p > 0 ? '> 0 abre hacia arriba' : '< 0 abre hacia abajo') : 'horizontal; como p ' + (P.p > 0 ? '> 0 abre a la derecha' : '< 0 abre a la izquierda')) + '.'],
          ['Foco y directriz', M('F' + pt(E.F)) + ' y ' + M(o.vtc ? 'y = ' + vt(E.dir.y) : 'x = ' + vt(E.dir.x)) + ', ambos a ' + M('|p| = ' + vt(Math.abs(P.p))) + ' del vértice.'],
          ['Lado recto', 'Mide ' + M('|4p| = ' + vt(E.lr)) + ': extremos ' + M(pt(E.LR[0])) + ' y ' + M(pt(E.LR[1])) + ' (a ' + M('|2p|') + ' del foco).'],
          ['Traza la curva', 'Por el vértice y los extremos del lado recto, simétrica respecto al eje.']]; },
      dibujar: function (o, i, raiz) { var Cc = X.plano($('svg.mx-fig', raiz), X.parPts(o.P), { H: 340, marg: 2 }), E = o.E, all = i < 0;
        if (all || i >= 1) Cc.pt(E.V[0], E.V[1], { col: X.COL.sol, label: 'V' });
        if (all || i >= 2) { if (o.vtc) Cc.vline(o.P.h, { col: X.COL.par, w: 1.4 }); else Cc.hline(o.P.k, { col: X.COL.par, w: 1.4 }); }
        if (all || i >= 3) { Cc.pt(E.F[0], E.F[1], { col: X.COL.par, label: 'F' }); if (o.vtc) Cc.hline(E.dir.y, { col: X.COL.res, dash: '8 5', w: 2 }); else Cc.vline(E.dir.x, { col: X.COL.res, dash: '8 5', w: 2 }); }
        if (all || i >= 4) { Cc.seg(E.LR[0][0], E.LR[0][1], E.LR[1][0], E.LR[1][1], { col: '#7c3aed', w: 2 }); Cc.pt(E.LR[0][0], E.LR[0][1], { col: '#7c3aed', r: 4 }); Cc.pt(E.LR[1][0], E.LR[1][1], { col: '#7c3aed', r: 4 }); }
        if (all || i >= 5) X.parDibuja(Cc, o.P, { col: X.COL.sol, anim: i === 5, pts: false, dir: false, eje: false, lr: false }); }
    });
  }

  function labArr() {
    var raiz = $('#lab-arr'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), V = [1, -1], F = [1, 1];
    function draw() {
      var Cc = X.cart(svg, { W: 640, H: 380, x0: -9, x1: 9, y0: -6, y1: 6, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true }); X.recorta(Cc);
      var vtc = F[0] === V[0], P = vtc ? { eje: 'v', h: V[0], k: V[1], p: F[1] - V[1] } : { eje: 'h', h: V[0], k: V[1], p: F[0] - V[0] };
      X.parDibuja(Cc, P, { col: X.COL.sol, span: 14, pts: false });
      Cc.drag(V[0], V[1], function (x, y) { var d = [F[0] - V[0], F[1] - V[1]]; V = [x, y]; F = [x + d[0], y + d[1]]; setTimeout(draw, 0); }, { label: 'V', col: X.COL.sol, aria: 'Vértice movible; usa las flechas', snap: 0.5 });
      Cc.drag(F[0], F[1], function (x, y) { var n = Math.abs(x - V[0]) <= Math.abs(y - V[1]) ? [V[0], y] : [x, V[1]]; if (n[0] === V[0] && n[1] === V[1]) return false; F = n; setTimeout(draw, 0); return n; }, { label: 'F', col: X.COL.par, aria: 'Foco movible sobre el eje; usa las flechas', snap: 0.5 });
      var G = X.entera(X.parGen(P)).G;
      res.innerHTML = '<p class="mb-0">' + M('V(' + vt(V[0]) + ',\\ ' + vt(V[1]) + '),\\ F(' + vt(F[0]) + ',\\ ' + vt(F[1]) + ')\\Rightarrow p = ' + vt(P.p)) + ': ' + M(C('sol', X.parOrdTex(P))) + ' · general ' + M(X.genTex(G)) + '. ' +
        (Math.abs(P.p) >= 2 ? 'Con ' + M('|p|') + ' grande la parábola es más abierta.' : 'Con ' + M('|p|') + ' pequeño la parábola es más cerrada.') + '</p>'; Util.tex(res);
    }
    draw();
  }

  var gens = [
    function () { var h = R.int(-4, 4), k = R.int(-4, 4), p = R.nz(-3, 3), e = R.pick(['v', 'h']), P = { eje: e, h: h, k: k, p: p }, E = X.parEl(P);
      return { enun: 'Una parábola tiene vértice ' + M(X.ptx([h, k])) + ', eje ' + (e === 'v' ? 'vertical' : 'horizontal') + ', abre hacia ' + (e === 'v' ? (p > 0 ? 'arriba' : 'abajo') : (p > 0 ? 'la derecha' : 'la izquierda')) + ' y su lado recto mide ' + Math.abs(4 * p) + '. Escribe ' + M('4p') + ' (con signo).', campos: [{ et: '4p', v: 4 * p }], resp: [['Ecuación', M(X.parOrdTex(P))]] }; },
    function () { var h = R.int(-4, 4), k = R.int(-4, 4), p = R.nz(-3, 3), P = { eje: 'v', h: h, k: k, p: p }, E = X.parEl(P);
      return { enun: 'Para ' + M(X.parOrdTex(P)) + ', escribe los extremos del lado recto (primero el de menor abscisa).', campos: [{ et: 'x₁', v: Math.min(E.LR[0][0], E.LR[1][0]) }, { et: 'x₂', v: Math.max(E.LR[0][0], E.LR[1][0]) }, { et: 'y', v: k + p }], resp: [['Extremos', M('(h \\pm 2p,\\ k + p) = (' + (h - 2 * Math.abs(p)) + ',\\ ' + (k + p) + '),\\ (' + (h + 2 * Math.abs(p)) + ',\\ ' + (k + p) + ')')]] }; },
    function () { var h = R.int(-3, 3), k = R.int(-3, 3), a = R.pick([2, 4]), cp = R.pick([1, 2, -1, -2]) * 4, y0 = k + a * a / cp; return { enun: 'Una parábola vertical con vértice ' + M(X.ptx([h, k])) + ' pasa por ' + M(X.ptx([h + a, y0])) + '. ¿Cuánto vale ' + M('4p') + '?', campos: [{ et: '4p', v: cp }], resp: [['Sustituye', M('4p = \\dfrac{(x_0 - h)^2}{y_0 - k} = \\dfrac{' + a * a + '}{' + vt(y0 - k) + '} = ' + cp)]] }; },
    function () { return X.opcion('En ' + M('(x - h)^2 = 4p(y - k)') + ', ¿qué hace aumentar ' + M('|p|') + '?', 'La parábola se vuelve más abierta', ['La parábola sube', 'La parábola se mueve a la derecha', 'Cambia de orientación'], [['Parámetro p', 'Para un mismo avance horizontal la altura es ' + M('\\tfrac{(x-h)^2}{4p}') + ': con p mayor, sube más despacio.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [ejGraf, labArr, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
