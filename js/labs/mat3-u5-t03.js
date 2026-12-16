/* LABORATORIOS · MAT3-U5-T03 (5.3 Relación entre ecuación ordinaria y ecuación general) · Aprendizajes 7 y 8.
   Criterio D² + E² − 4F con deslizadores (lab), de la general a la ordinaria completando cuadrados con fracciones exactas y gráfica (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, Q = X.Q, vt = X.vtex;
  var qt = function (q) { return Q.tex(q); };

  function labCrit() {
    var raiz = $('#lab-crit'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    function draw(v) {
      var Cc = X.cart(svg, { W: 640, H: 360, x0: -10, x1: 10, y0: -6, y1: 6, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true }); X.recorta(Cc);
      var crit = v.D * v.D + v.E * v.E - 4 * v.F, h = -v.D / 2, k = -v.E / 2, msg;
      if (crit > 0) { var r = Math.sqrt(crit) / 2; X.circDibuja(Cc, h, k, r, { col: X.COL.x }); msg = M('> 0') + ': es una <b>circunferencia</b> de centro ' + M('(' + vt(h) + ',\\ ' + vt(k) + ')') + ' y radio ' + M('\\dfrac{\\sqrt{' + crit + '}}{2} = ' + X.raizQ(crit / 4)) + '.'; }
      else if (crit === 0) { Cc.pt(h, k, { col: X.COL.sol, r: 7, label: 'un solo punto' }); msg = M('= 0') + ': la ecuación solo la cumple el punto ' + M('(' + vt(h) + ',\\ ' + vt(k) + ')') + ' (radio cero).'; }
      else { Cc.pt(h, k, { col: '#94a3b8', r: 5, label: '(−D/2, −E/2)' }); msg = M('< 0') + ': sería ' + M('r^2 < 0') + '. <b>Ningún punto real</b> cumple la ecuación.'; }
      res.innerHTML = '<p class="mb-0">' + M(X.genTex({ A: 1, C: 1, D: v.D, E: v.E, F: v.F })) + ' · ' + M('D^2 + E^2 - 4F = ' + v.D * v.D + ' + ' + v.E * v.E + ' - ' + X.pvp(4 * v.F) + ' = ' + crit) + ' ' + msg + '</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['D', 'D', -8, 8, 1, -4], ['E', 'E', -8, 8, 1, 2], ['F', 'F', -20, 20, 1, -4]], draw);
  }

  function leeQ(v, ks) { var o = {}; for (var i = 0; i < ks.length; i++) { var q = Q.parse(v[ks[i]]); if (!q) return null; o[ks[i]] = q; } return o; }
  function ejG2oc() {
    X.ejemplo({
      raiz: '#ej-g2oc', id: 'MAT3-U5-T03-EJ01', propuesta: { A: '1', D: '-6', E: '4', F: '-12' },
      validar: function (v) { var o = leeQ(v, ['A', 'D', 'E', 'F']); if (!o) return 'Escribe A, D, E y F (acepta fracciones).'; if (o.A[0] === 0) return '<b>Restricción:</b> A ≠ 0 (si no, no hay términos cuadráticos).'; return null; },
      preparar: function (v) { var o = leeQ(v, ['A', 'D', 'E', 'F']); o.d = Q.div(o.D, o.A); o.e = Q.div(o.E, o.A); o.f = Q.div(o.F, o.A);
        o.m1 = Q.div(o.d, [2, 1]); o.m2 = Q.div(o.e, [2, 1]); o.s1 = Q.mul(o.m1, o.m1); o.s2 = Q.mul(o.m2, o.m2); o.r2 = Q.sub(Q.add(o.s1, o.s2), o.f);
        o.h = Q.val(Q.neg(o.m1)); o.k = Q.val(Q.neg(o.m2)); o.rv = Q.val(o.r2); o.tipo = o.r2[0] > 0 ? 1 : o.r2[0] === 0 ? 0 : -1; return o; },
      resumen: function (o) { return o.tipo > 0 ? MD(C('sol', X.circOrdTex(o.h, o.k, o.rv)) + '\\qquad C(' + vt(o.h) + ',\\ ' + vt(o.k) + '),\\ r = ' + X.raizQ(o.rv)) : '<p class="mb-0 fs-5">' + (o.tipo === 0 ? 'Representa solo el punto ' + M('(' + vt(o.h) + ',\\ ' + vt(o.k) + ')') : 'No representa ningún punto real (' + M('r^2 = ' + qt(o.r2) + ' < 0') + ')') + '.</p>'; },
      pasos: function (o) { var s = [['Ecuación general', M(X.genTex({ A: Q.val(o.A), C: Q.val(o.A), D: Q.val(o.D), E: Q.val(o.E), F: Q.val(o.F) }))]];
        if (!Q.eq(o.A, [1, 1])) s.push(['Divide entre ' + Q.str(o.A), M(X.genTex({ A: 1, C: 1, D: Q.val(o.d), E: Q.val(o.e), F: Q.val(o.f) }))]);
        s.push(['Agrupa y pasa F', M('\\left(' + X.terms([[1, 'x^2'], [Q.val(o.d), 'x']]) + '\\right) + \\left(' + X.terms([[1, 'y^2'], [Q.val(o.e), 'y']]) + '\\right) = ' + qt(Q.neg(o.f)))]);
        s.push(['Completa los dos cuadrados', 'Suma ' + M('\\left(\\tfrac{' + qt(o.d) + '}{2}\\right)^2 = ' + qt(o.s1)) + ' y ' + M('\\left(\\tfrac{' + qt(o.e) + '}{2}\\right)^2 = ' + qt(o.s2)) + ' en ambos miembros.']);
        s.push(['Factoriza', M(X.sq('x', o.h) + ' + ' + X.sq('y', o.k) + ' = ' + qt(Q.neg(o.f)) + ' + ' + qt(o.s1) + ' + ' + qt(o.s2) + ' = ' + qt(o.r2))]);
        s.push(['Interpreta', o.tipo > 0 ? M(C('sol', 'C(' + vt(o.h) + ',\\ ' + vt(o.k) + '),\\ r = \\sqrt{' + qt(o.r2) + '} = ' + X.raizQ(o.rv))) : o.tipo === 0 ? M('r^2 = 0') + ': un solo punto.' : M('r^2 < 0') + ': ningún punto real.']);
        if (o.tipo > 0) s.push(['Comprueba con un punto', 'El punto ' + M('(' + f(o.h + Math.sqrt(o.rv), 3) + ',\\ ' + vt(o.k) + ')') + ' satisface la ecuación general (≈ 0) ✔']); return s; },
      dibujar: function (o, i, raiz) { var r = o.tipo > 0 ? Math.sqrt(o.rv) : 1, Cc = X.plano($('svg.mx-fig', raiz), [[o.h - r, o.k - r], [o.h + r, o.k + r]], { H: 340, marg: 1 });
        if (o.tipo > 0 && (i < 0 || i >= 4)) X.circDibuja(Cc, o.h, o.k, r, { col: X.COL.x, anim: i === 4 }); else Cc.pt(o.h, o.k, { col: o.tipo === 0 ? X.COL.sol : '#94a3b8', r: 6, label: o.tipo < 0 ? 'sin gráfica' : 'C' }); }
    });
  }

  var gens = [
    function () { var h = R.int(-5, 5), k = R.int(-5, 5), r = R.int(1, 6); return { enun: 'Centro y radio de ' + M(X.genTex({ A: 1, C: 1, D: -2 * h, E: -2 * k, F: h * h + k * k - r * r })) + '.', campos: [{ et: 'h', v: h }, { et: 'k', v: k }, { et: 'r', v: r }], resp: [['Fórmulas', M('C\\left(-\\tfrac{D}{2},\\ -\\tfrac{E}{2}\\right) = (' + h + ',\\ ' + k + '),\\ r = \\tfrac{\\sqrt{D^2 + E^2 - 4F}}{2} = ' + r)]] }; },
    function () { var D = 2 * R.int(-4, 4), E = 2 * R.int(-4, 4), F = R.int(-10, 25), c = D * D + E * E - 4 * F, ok = c > 0 ? 'Una circunferencia' : c === 0 ? 'Un punto' : 'Ningún punto real';
      return X.opcion('¿Qué representa ' + M(X.genTex({ A: 1, C: 1, D: D, E: E, F: F })) + '?', ok, ['Una circunferencia', 'Un punto', 'Ningún punto real'], [['Criterio', M('D^2 + E^2 - 4F = ' + c)]]); },
    function () { var A = R.pick([2, 3, 4]), h = R.int(-3, 3), k = R.int(-3, 3), r = R.int(1, 4); return { enun: 'Radio de ' + M(X.genTex({ A: A, C: A, D: -2 * A * h, E: -2 * A * k, F: A * (h * h + k * k - r * r) })) + '.', campos: [{ et: 'r', v: r }], resp: [['Divide entre ' + A, M(X.genTex({ A: 1, C: 1, D: -2 * h, E: -2 * k, F: h * h + k * k - r * r })) + ' ⇒ ' + M(X.circOrdTex(h, k, r * r))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labCrit, ejG2oc, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
