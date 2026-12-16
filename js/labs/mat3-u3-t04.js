/* LABORATORIOS · MAT3-U3-T04 (3.4 Ecuación de la recta: ordinaria, general y simétrica) · Aprendizajes 5 y 6.
   Deslizadores A, B, C con las tres formas a la vez e intersecciones (lab), de una forma a las otras dos (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, Q = X.Q;
  var vt = X.vtex;

  /* las tres formas a partir de A, B, C (números) */
  function formas(A, B, Cn) {
    var o = { gen: X.genRectaTex({ A: A, B: B, C: Cn }) };
    o.ord = B === 0 ? null : 'y = ' + X.terms([[-A / B, 'x'], [-Cn / B, '']]);
    o.m = B === 0 ? null : -A / B; o.b = B === 0 ? null : -Cn / B; o.a = A === 0 ? null : -Cn / A;
    o.sim = (A === 0 || B === 0 || Cn === 0) ? null : '\\dfrac{x}{' + vt(o.a) + '} + \\dfrac{y}{' + vt(o.b) + '} = 1';
    o.porque = Cn === 0 ? 'pasa por el origen' : A === 0 ? 'es horizontal (no corta al eje x)' : B === 0 ? 'es vertical (no corta al eje y)' : '';
    return o;
  }

  function labFormas() {
    var raiz = $('#lab-formas'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    function draw(v) {
      var Cc = X.cart(svg, { W: 640, H: 360, x0: -9, x1: 9, y0: -6, y1: 6, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true }); X.recorta(Cc);
      if (v.A === 0 && v.B === 0) { res.innerHTML = '<p class="mb-0 tarjeta tarjeta--alerta"><b>Restricción:</b> A y B no pueden ser ambos cero (no hay recta).</p>'; return; }
      var F = formas(v.A, v.B, v.C);
      Cc.recta(v.A, v.B, -v.C, { col: X.COL.sol, w: 3.5 });
      if (F.a !== null && v.C !== 0) Cc.pt(F.a, 0, { col: X.COL.x, r: 7, label: 'a = ' + f(F.a, 2), dy: 22 });
      if (F.b !== null && v.C !== 0) Cc.pt(0, F.b, { col: X.COL.y, r: 7, label: 'b = ' + f(F.b, 2), dx: 10 });
      if (F.m !== null && Math.abs(F.b) < 6) { Cc.seg(0, F.b, 1, F.b, { col: X.COL.x, w: 2, dash: '4 3' }); Cc.seg(1, F.b, 1, F.b + F.m, { col: X.COL.y, w: 2, dash: '4 3' }); }
      res.innerHTML = X.htable(['Forma', 'Ecuación', 'Lo que se lee'], [
        ['General', M(F.gen), X.rectaABC(v.A, v.B, v.C)],
        ['Ordinaria', F.ord ? M(F.ord) : '<span class="c-res">No existe: ' + F.porque + '</span>', F.ord ? M('m = -\\dfrac{A}{B} = -\\dfrac{' + X.cabc('a', v.A) + '}{' + X.cabc('b', v.B) + '} = ' + vt(F.m)) + '<br>' + M('b = -\\dfrac{C}{B} = -\\dfrac{' + X.cabc('c', v.C) + '}{' + X.cabc('b', v.B) + '} = ' + vt(F.b)) : '—'],
        ['Simétrica', F.sim ? M(F.sim) : '<span class="c-res">No existe: ' + (F.porque || 'pasa por el origen') + '</span>', F.sim ? 'Corta los ejes en ' + M('(' + vt(F.a) + ',\\ 0)') + ' y ' + M('(0,\\ ' + vt(F.b) + ')') : '—']
      ]); Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['A', 'A', -5, 5, 1, 2], ['B', 'B', -5, 5, 1, 3], ['C', 'C', -10, 10, 1, -6]], draw);
    X.abcCtl(raiz, { A: 'a', B: 'b', C: 'c' });
  }

  function leeQ(v, ks) { var o = {}; for (var i = 0; i < ks.length; i++) { var q = Q.parse(v[ks[i]]); if (!q) return null; o[ks[i]] = q; } return o; }
  var CAMPOS = { gen: ['A', 'B', 'C'], ord: ['m', 'b'], sim: ['sa', 'sb'] };
  function ejFormas() {
    X.ejemplo({
      raiz: '#ej-formas', id: 'MAT3-U3-T04-EJ01', propuesta: { origen: 'gen', A: '3', B: '4', C: '-12', m: '-2/3', b: '2', sa: '5', sb: '-2' },
      validar: function (v) { var o = leeQ(v, CAMPOS[v.origen]); if (!o) return 'Escribe números o fracciones en los campos de la forma elegida.';
        if (v.origen === 'gen' && o.A[0] === 0 && o.B[0] === 0) return '<b>Restricción:</b> A y B no pueden ser ambos cero.';
        if (v.origen === 'sim' && (o.sa[0] === 0 || o.sb[0] === 0)) return '<b>Restricción:</b> en la forma simétrica a ≠ 0 y b ≠ 0.'; return null; },
      preparar: function (v) { var o = leeQ(v, CAMPOS[v.origen]); o.origen = v.origen;
        if (v.origen === 'gen') o.G = X.normGen(Q.val(o.A), Q.val(o.B), Q.val(o.C));
        if (v.origen === 'ord') o.G = X.normGen(Q.val(o.m), -1, Q.val(o.b));
        if (v.origen === 'sim') o.G = X.normGen(Q.val(o.sb), Q.val(o.sa), -Q.val(o.sa) * Q.val(o.sb));
        o.F = formas(o.G.A, o.G.B, o.G.C); return o; },
      resumen: function (o) { var F = o.F; return MD('\\begin{aligned}&\\text{General: } & ' + C('sol', F.gen) + '\\\\ &\\text{Ordinaria: } & ' + (F.ord ? C('sol', F.ord) : '\\text{no existe}') + '\\\\ &\\text{Simétrica: } & ' + (F.sim ? C('sol', F.sim) : '\\text{no existe}') + '\\end{aligned}'); },
      pasos: function (o) { var s = [], F = o.F, G = o.G;
        if (o.origen === 'ord') { s.push(['Pasa todo a un miembro', M(X.terms([[Q.val(o.m), 'x'], [-1, 'y'], [Q.val(o.b), '']]) + ' = 0')]); s.push(['Quita denominadores y ordena', M(C('sol', F.gen))]); }
        if (o.origen === 'sim') { s.push(['Multiplica por ' + M('ab = ' + Q.tex(Q.mul(o.sa, o.sb))), M('\\dfrac{x}{' + Q.tex(o.sa) + '} + \\dfrac{y}{' + Q.tex(o.sb) + '} = 1 \\;\\Rightarrow\\; ' + X.terms([[Q.val(o.sb), 'x'], [Q.val(o.sa), 'y']]) + ' = ' + Q.tex(Q.mul(o.sa, o.sb)))]); s.push(['Iguala a cero', M(C('sol', F.gen))]); }
        if (o.origen === 'gen') s.push(['Forma general (simplificada)', M(C('sol', F.gen)) + '<br>' + X.rectaABC(G.A, G.B, G.C)]);
        if (o.origen !== 'ord') { if (F.ord) { s.push(['Despeja y', M(X.terms([[G.B, 'y']]) + ' = ' + X.terms([[-G.A, 'x'], [-G.C, '']]) + ' \\;\\Rightarrow\\; y = -\\dfrac{' + X.cabc('a', G.A) + '}{' + X.cabc('b', G.B) + '}x - \\dfrac{' + X.cabc('c', G.C) + '}{' + X.cabc('b', G.B) + '}')]); s.push(['Ordinaria', M(C('sol', F.ord)) + ': ' + M('m = ' + vt(F.m) + ',\\ b = ' + vt(F.b))]); }
          else s.push(['Ordinaria', 'No existe: la recta ' + F.porque + '.']); }
        if (o.origen !== 'sim') { if (F.sim) { s.push(['Pasa C al otro miembro', M(X.terms([[G.A, 'x'], [G.B, 'y']]) + ' = ' + (-G.C))]); s.push(['Divide entre ' + M(-G.C), M(C('sol', F.sim)) + ': corta los ejes en ' + M('(' + vt(F.a) + ',\\ 0)') + ' y ' + M('(0,\\ ' + vt(F.b) + ')')]); }
          else s.push(['Simétrica', 'No existe: la recta ' + F.porque + '.']); }
        return s; },
      dibujar: function (o, i, raiz) { var F = o.F, pts = [[0, 0]]; if (F.a !== null) pts.push([F.a, 0]); if (F.b !== null) pts.push([0, F.b]); if (pts.length < 3) pts.push([3, 3], [-3, -3]);
        var Cc = X.plano($('svg.mx-fig', raiz), pts, { H: 340, marg: 2 }); Cc.recta(o.G.A, o.G.B, -o.G.C, { col: X.COL.sol, w: 3.5, anim: i === 0 });
        if (F.a !== null && o.G.C !== 0) Cc.pt(F.a, 0, { col: X.COL.x, r: 6, label: '(' + f(F.a, 2) + ', 0)', dy: 22 }); if (F.b !== null && o.G.C !== 0) Cc.pt(0, F.b, { col: X.COL.y, r: 6, label: '(0, ' + f(F.b, 2) + ')' }); }
    });
    X.abcCtl('#ej-formas', { A: 'a', B: 'b', C: 'c' });
  }

  var gens = [
    function () { var A = R.nz(-6, 6), B = R.nz(-6, 6), Cn = R.int(-9, 9), G = X.normGen(A, B, Cn); return { enun: 'Escribe m y b de la recta ' + M(X.genRectaTex(G)) + '.', campos: [{ et: 'm', v: Q.F(-G.A, G.B) }, { et: 'b', v: Q.F(-G.C, G.B) }], resp: [['Despeja y', M('m = -\\dfrac{A}{B} = ' + Q.tex(Q.F(-G.A, G.B)) + ',\\ b = -\\dfrac{C}{B} = ' + Q.tex(Q.F(-G.C, G.B)))]] }; },
    function () { var a = R.nz(-6, 6), b = R.nz(-6, 6), G = X.normGen(b, a, -a * b); return { enun: 'Escribe en forma general (A, B, C enteros sin factor común, A > 0) la recta ' + M('\\dfrac{x}{' + a + '} + \\dfrac{y}{' + b + '} = 1') + '.', campos: [{ et: 'A', v: G.A }, { et: 'B', v: G.B }, { et: 'C', v: G.C }], resp: [['Multiplica por ab', M(X.terms([[b, 'x'], [a, 'y']]) + ' = ' + a * b)], ['General', M(X.genRectaTex(G))]] }; },
    function () { var A = R.nz(-5, 5), B = R.nz(-5, 5), Cn = R.nz(-12, 12), G = X.normGen(A, B, Cn); return { enun: '¿En qué puntos corta los ejes la recta ' + M(X.genRectaTex(G)) + '? Escribe a (sobre x) y b (sobre y).', campos: [{ et: 'a', v: Q.F(-G.C, G.A) }, { et: 'b', v: Q.F(-G.C, G.B) }], resp: [['Intersecciones', M('y = 0 \\Rightarrow a = -\\dfrac{C}{A} = ' + Q.tex(Q.F(-G.C, G.A)) + ';\\quad x = 0 \\Rightarrow b = -\\dfrac{C}{B} = ' + Q.tex(Q.F(-G.C, G.B)))]] }; },
    function () { return X.opcion('¿Cuál recta <b>no</b> tiene forma simétrica?', M('3x - 2y = 0'), [M('3x - 2y - 6 = 0'), M('x + y - 1 = 0'), M('2x + 5y + 10 = 0')], [['Pasa por el origen', 'Con C = 0 las dos intersecciones son 0 y no se puede dividir entre a ni b.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labFormas, ejFormas, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
