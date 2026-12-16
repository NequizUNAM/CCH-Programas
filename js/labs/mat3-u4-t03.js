/* LABORATORIOS · MAT3-U4-T03 (4.3 Vértice, eje de simetría, foco, directriz y lado recto) · Aprendizajes 7 y 8.
   Elementos con h, k, p y eje (lab), de dos datos a la ecuación ordinaria (EJ), de la ordinaria a la general (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, Q = X.Q, vt = X.vtex;
  function leeQ(v, ks) { var o = {}; for (var i = 0; i < ks.length; i++) { var q = Q.parse(v[ks[i]]); if (!q) return null; o[ks[i]] = Q.val(q); } return o; }
  var pt = function (P) { return '(' + vt(P[0]) + ',\\ ' + vt(P[1]) + ')'; };
  function elemTex(P) { var E = X.parEl(P), v = P.eje === 'v';
    return [['Vértice', M('V' + pt(E.V))], ['Foco', M('F' + pt(E.F))], ['Directriz', M(v ? 'y = ' + vt(E.dir.y) : 'x = ' + vt(E.dir.x))], ['Eje', M(v ? 'x = ' + vt(P.h) : 'y = ' + vt(P.k))],
      ['Lado recto', M('|4p| = ' + vt(E.lr)) + ', extremos ' + M(pt(E.LR[0])) + ' y ' + M(pt(E.LR[1]))], ['Abre hacia', v ? (P.p > 0 ? 'arriba' : 'abajo') : (P.p > 0 ? 'la derecha' : 'la izquierda')]]; }
  function genDe(P) { return X.entera(X.parGen(P)).G; }

  function labElem() {
    var raiz = $('#lab-elem'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), v = { h: 1, k: -1, p: 1 }, eje = 'v';
    function draw() {
      var Cc = X.cart(svg, { W: 640, H: 360, x0: -9, x1: 9, y0: -5.5, y1: 5.5, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true }); X.recorta(Cc);
      var P = { eje: eje, h: v.h, k: v.k, p: v.p }, E = X.parEl(P); X.parDibuja(Cc, P, { col: X.COL.sol, span: 12 });
      Cc.txt(E.LR[1][0], E.LR[1][1], 'LR', { dx: 16, dy: -6, col: '#7c3aed' });
      if (eje === 'v') Cc.txt(8.6, E.dir.y, 'directriz', { dy: -8, anchor: 'end', col: X.COL.res }); else Cc.txt(E.dir.x, 5, 'directriz', { dx: 6, anchor: 'start', col: X.COL.res });
      res.innerHTML = X.htable(['Elemento', 'Valor'], elemTex(P)) + '<p class="mb-0 mt-1">Ordinaria: ' + M(X.parOrdTex(P)) + ' · General: ' + M(X.genTex(genDe(P))) + '</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['h', 'h', -5, 5, 1, 1], ['k', 'k', -4, 4, 1, -1], ['p', 'p', -3, 3, 0.5, 1]], function (o) { if (o.p === 0) o.p = 0.5; v = o; draw(); });
    $('.sel-eje', raiz).addEventListener('click', function (e) { var b = e.target.closest('[data-eje]'); if (!b) return; eje = b.getAttribute('data-eje'); X.$$('[data-eje]', raiz).forEach(function (x) { var on = x === b; x.classList.toggle('btn-lab--sec', !on); x.setAttribute('aria-pressed', on); }); draw(); });
  }

  var NEC = { fv: ['x1', 'y1', 'x2', 'y2'], vd: ['x1', 'y1', 'c'], fd: ['x1', 'y1', 'c'], lrv: ['x1', 'y1', 'x2', 'y2', 'x3', 'y3'] };
  function deDatos(v, o) {
    if (v.tipo === 'fv') { if (o.x1 === o.x2 && o.y1 !== o.y2) return { eje: 'v', h: o.x2, k: o.y2, p: o.y1 - o.y2 }; if (o.y1 === o.y2 && o.x1 !== o.x2) return { eje: 'h', h: o.x2, k: o.y2, p: o.x1 - o.x2 }; return 'El foco y el vértice deben ser distintos y estar en una misma recta vertical u horizontal (el eje).'; }
    if (v.tipo === 'vd') { var p = (v.dir === 'h' ? o.y1 : o.x1) - o.c; if (p === 0) return 'El vértice no puede estar sobre la directriz.'; return v.dir === 'h' ? { eje: 'v', h: o.x1, k: o.y1, p: p } : { eje: 'h', h: o.x1, k: o.y1, p: p }; }
    if (v.tipo === 'fd') { var q = (v.dir === 'h' ? o.y1 : o.x1) - o.c; if (q === 0) return 'El foco no puede estar sobre la directriz.'; return v.dir === 'h' ? { eje: 'v', h: o.x1, k: (o.y1 + o.c) / 2, p: q / 2 } : { eje: 'h', h: (o.x1 + o.c) / 2, k: o.y1, p: q / 2 }; }
    var F = [(o.x1 + o.x2) / 2, (o.y1 + o.y2) / 2], L = Math.hypot(o.x2 - o.x1, o.y2 - o.y1);
    if (o.y1 === o.y2 && o.x1 !== o.x2 && o.x3 === F[0] && o.y3 !== F[1]) { var pv = F[1] - o.y3; return Math.abs(Math.abs(4 * pv) - L) < 1e-9 ? { eje: 'v', h: o.x3, k: o.y3, p: pv } : 'Datos inconsistentes: el lado recto debe medir |4p| = ' + f(Math.abs(4 * pv)) + ' con ese vértice, y mide ' + f(L) + '.'; }
    if (o.x1 === o.x2 && o.y1 !== o.y2 && o.y3 === F[1] && o.x3 !== F[0]) { var ph = F[0] - o.x3; return Math.abs(Math.abs(4 * ph) - L) < 1e-9 ? { eje: 'h', h: o.x3, k: o.y3, p: ph } : 'Datos inconsistentes: el lado recto debe medir |4p| = ' + f(Math.abs(4 * ph)) + ' con ese vértice, y mide ' + f(L) + '.'; }
    return 'El lado recto debe ser horizontal o vertical y el vértice debe estar en la perpendicular por su punto medio.';
  }
  function ejDos() {
    X.ejemplo({
      raiz: '#ej-dos', id: 'MAT3-U4-T03-EJ01', propuesta: { tipo: 'fv', x1: '2', y1: '3', x2: '2', y2: '1', x3: '0', y3: '0', dir: 'h', c: '-1' },
      validar: function (v) { var o = leeQ(v, NEC[v.tipo]); if (!o) return 'Escribe números (o fracciones) en los campos de los datos elegidos.'; var P = deDatos(v, o); return typeof P === 'string' ? '<b>Restricción:</b> ' + P : null; },
      preparar: function (v) { var o = leeQ(v, NEC[v.tipo]); o.tipo = v.tipo; o.dir = v.dir; o.P = deDatos(v, o); o.E = X.parEl(o.P); o.G = genDe(o.P); return o; },
      resumen: function (o) { return MD(C('sol', X.parOrdTex(o.P)) + '\\qquad ' + X.genTex(o.G)); },
      pasos: function (o) { var P = o.P, vtc = P.eje === 'v', s = [];
        var dat = { fv: 'Foco ' + M(pt([o.x1, o.y1])) + ' y vértice ' + M(pt([o.x2, o.y2])), vd: 'Vértice ' + M(pt([o.x1, o.y1])) + ' y directriz ' + M((o.dir === 'h' ? 'y' : 'x') + ' = ' + vt(o.c)), fd: 'Foco ' + M(pt([o.x1, o.y1])) + ' y directriz ' + M((o.dir === 'h' ? 'y' : 'x') + ' = ' + vt(o.c)), lrv: 'Lado recto de ' + M(pt([o.x1, o.y1])) + ' a ' + M(pt([o.x2, o.y2])) + ' y vértice ' + M(pt([o.x3, o.y3])) };
        s.push(['Bosquejo', dat[o.tipo] + ': el eje es ' + (vtc ? 'vertical' : 'horizontal') + ' y la parábola abre hacia ' + (vtc ? (P.p > 0 ? 'arriba' : 'abajo') : (P.p > 0 ? 'la derecha' : 'la izquierda')) + ' (hacia el foco, lejos de la directriz).']);
        if (o.tipo === 'fd') s.push(['Vértice: punto medio', 'Entre el foco y la directriz: ' + M('V' + pt([P.h, P.k]))]);
        if (o.tipo === 'lrv') s.push(['Foco: punto medio del lado recto', M('F' + pt(o.E.F))]);
        s.push(['Valor de p (con signo)', M('p = ' + vt(P.p)) + (o.tipo === 'fd' ? ': la mitad de la distancia dirigida de la directriz al foco.' : ': distancia dirigida del vértice al foco.')]);
        s.push(['Ecuación ordinaria', M(C('sol', X.parOrdTex(P)))]);
        s.push(['Elementos', elemTex(P).map(function (r) { return r[0] + ': ' + r[1]; }).join('; ') + '.']);
        s.push(['Ecuación general', M(X.genTex(o.G))]); return s; },
      dibujar: function (o, i, raiz) { var Cc = X.plano($('svg.mx-fig', raiz), X.parPts(o.P), { H: 340, marg: 2 }), E = o.E;
        if (i < 0 || i >= 3) X.parDibuja(Cc, o.P, { col: X.COL.sol, anim: i === 3 }); else { Cc.pt(E.V[0], E.V[1], { col: X.COL.sol, label: 'V' }); Cc.pt(E.F[0], E.F[1], { col: X.COL.par, label: 'F' }); if (o.P.eje === 'v') Cc.hline(E.dir.y, { col: X.COL.res, dash: '8 5', w: 2 }); else Cc.vline(E.dir.x, { col: X.COL.res, dash: '8 5', w: 2 }); } }
    });
  }

  function ejGen() {
    X.ejemplo({
      raiz: '#ej-gen', id: 'MAT3-U4-T03-EJ02', propuesta: { eje: 'v', h: '2', k: '1', p: '2' },
      validar: function (v) { var o = leeQ(v, ['h', 'k', 'p']); if (!o) return 'Escribe h, k y p.'; if (o.p === 0) return '<b>Restricción:</b> p ≠ 0.'; return null; },
      preparar: function (v) { var o = leeQ(v, ['h', 'k', 'p']); o.P = { eje: v.eje, h: o.h, k: o.k, p: o.p }; o.G0 = X.parGen(o.P); o.Z = X.entera(o.G0); return o; },
      resumen: function (o) { return MD(C('sol', X.genTex(o.Z.G))); },
      pasos: function (o) { var vtc = o.P.eje === 'v', a = vtc ? 'x' : 'y', b = vtc ? 'y' : 'x', ha = vtc ? o.h : o.k, kb = vtc ? o.k : o.h, p4 = 4 * o.p;
        var s = [['Ordinaria', M(X.parOrdTex(o.P))],
          ['Desarrolla el binomio', M(X.sq(a, ha) + ' = ' + X.terms([[1, a + '^2'], [-2 * ha, a], [ha * ha, '']]))],
          ['Desarrolla el otro miembro', M(vt(p4) + (Math.abs(kb) < 1e-12 ? b : '(' + b + (kb > 0 ? ' - ' : ' + ') + vt(Math.abs(kb)) + ')') + ' = ' + X.terms([[p4, b], [-p4 * kb, '']]))],
          ['Pasa todo a un miembro', M(X.terms([[1, a + '^2'], [-2 * ha, a], [-p4, b], [ha * ha + p4 * kb, '']]) + ' = 0')]];
        if (o.Z.L !== 1) s.push(['Multiplica por ' + o.Z.L, 'Para tener coeficientes enteros: ' + M(X.genTex(o.Z.G))]);
        s.push(['Ecuación general', M(C('sol', X.genTex(o.Z.G)))]); return s; },
      dibujar: function (o, i, raiz) { var Cc = X.plano($('svg.mx-fig', raiz), X.parPts(o.P), { H: 320, marg: 2 }); X.parDibuja(Cc, o.P, { col: X.COL.sol }); }
    });
  }

  var gens = [
    function () { var h = R.int(-4, 4), k = R.int(-4, 4), p = R.nz(-3, 3), e = R.pick(['v', 'h']), P = { eje: e, h: h, k: k, p: p }, E = X.parEl(P);
      return { enun: 'Para ' + M(X.parOrdTex(P)) + ', escribe las coordenadas del foco.', campos: [{ et: 'x', v: E.F[0] }, { et: 'y', v: E.F[1] }], resp: [['Elementos', M('V(' + h + ',\\ ' + k + '),\\ p = ' + p + ',\\ F' + pt(E.F))]] }; },
    function () { var h = R.int(-4, 4), k = R.int(-4, 4), p = R.nz(-3, 3); return { enun: 'Vértice ' + M(X.ptx([h, k])) + ' y directriz ' + M('y = ' + (k - p)) + '. En ' + M('(x - h)^2 = c(y - k)') + ', ¿cuánto vale c?', campos: [{ et: 'c', v: 4 * p }], resp: [['p', M('p = k - (' + (k - p) + ') = ' + p + ',\\ c = 4p = ' + 4 * p)]] }; },
    function () { var h = R.int(-4, 4), k = R.int(-4, 4), p = R.nz(-2, 2), G = X.parGen({ eje: 'v', h: h, k: k, p: p }); return { enun: 'Escribe D, E y F de la forma general de ' + M(X.parOrdTex({ eje: 'v', h: h, k: k, p: p })) + ' (con ' + M('x^2') + ' de coeficiente 1).', campos: [{ et: 'D', v: G.D }, { et: 'E', v: G.E }, { et: 'F', v: G.F }], resp: [['Fórmulas', M('D = -2h = ' + G.D + ',\\ E = -4p = ' + G.E + ',\\ F = h^2 + 4pk = ' + G.F)]] }; },
    function () { var p = R.nz(-3, 3); return { enun: 'Si una parábola tiene ' + M('p = ' + p) + ', ¿cuánto mide su lado recto?', campos: [{ et: 'LR', v: Math.abs(4 * p) }], resp: [['|4p|', M('|4(' + p + ')| = ' + Math.abs(4 * p))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labElem, ejDos, ejGen, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
