/* LABORATORIOS · MAT3-U5-T06 (5.6 Ecuación ordinaria de la elipse) · Aprendizajes 12 y 13.
   Circunferencia unitaria estirada (animación), deducción con PF₁ + PF₂ = 2a (EJ), ecuación ordinaria y pertenencia (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, Q = X.Q, vt = X.vtex;
  function leeQ(v, ks) { var o = {}; for (var i = 0; i < ks.length; i++) { var q = Q.parse(v[ks[i]]); if (!q) return null; o[ks[i]] = Q.val(q); } return o; }
  var VEN = { W: 640, H: 360, x0: -9, x1: 9, y0: -5.5, y1: 5.5, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true };

  function labEstira() {
    var raiz = $('#lab-estira'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), v = { a: 6, b: 3 }, an = null;
    function draw(t) {
      var e = t == null ? 1 : X.suave(t), sx = 1 + (v.a - 1) * e, sy = 1 + (v.b - 1) * e, Cc = X.cart(svg, VEN); X.recorta(Cc);
      X.curva(Cc, Math.cos, Math.sin, 0, 2 * Math.PI, { col: '#94a3b8', w: 2, dash: '5 4' });
      X.curva(Cc, function (s) { return sx * Math.cos(s); }, function (s) { return sy * Math.sin(s); }, 0, 2 * Math.PI, { col: X.COL.sol, w: 3.5 });
      var th = 0.9, U = [Math.cos(th), Math.sin(th)], P = [sx * U[0], sy * U[1]];
      Cc.seg(U[0], U[1], P[0], P[1], { col: '#7c3aed', w: 1.6, dash: '3 3' }); Cc.pt(U[0], U[1], { col: '#475569', r: 5, label: '(u, v)' });
      Cc.pt(P[0], P[1], { col: X.COL.sol, r: 6, label: '(x, y)' }); Cc.pt(sx, 0, { col: X.COL.par, r: 5, label: 'a', dy: 18 }); Cc.pt(0, sy, { col: X.COL.y, r: 5, label: 'b' });
      res.innerHTML = '<p class="mb-0">' + M('x = ' + f(sx, 2) + 'u,\\ y = ' + f(sy, 2) + 'v') + ' con ' + M('u^2 + v^2 = 1') + ' (gris). Al despejar ' + M('u = \\tfrac{x}{' + f(sx, 2) + '},\\ v = \\tfrac{y}{' + f(sy, 2) + '}') + ' se obtiene ' + M('\\dfrac{x^2}{' + f(sx * sx, 2) + '} + \\dfrac{y^2}{' + f(sy * sy, 2) + '} = 1') + '. ' + (Math.abs(sx - sy) < 1e-9 ? 'Con el mismo estiramiento en ambos ejes sigue siendo una circunferencia.' : 'El semieje mayor es ' + M(f(Math.max(sx, sy), 2)) + ' (eje ' + (sx > sy ? 'x' : 'y') + ').') + '</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['a', 'Estiramiento horizontal a', 1, 8, 0.5, 6], ['b', 'Estiramiento vertical b', 1, 5, 0.5, 3]], function (o) { v = o; if (an) an.stop(); draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(3000, draw); });
  }

  function ejDede() {
    X.ejemplo({
      raiz: '#ej-dede', id: 'MAT3-U5-T06-EJ01', propuesta: { eje: 'h', c: '4', a: '5' },
      validar: function (v) { var o = leeQ(v, ['c', 'a']); if (!o) return 'Escribe c y a (acepta fracciones).'; if (!(o.c > 0)) return '<b>Restricción:</b> c > 0 (si c = 0 es una circunferencia).'; if (!(o.a > o.c)) return '<b>Restricción:</b> 2a debe ser mayor que la distancia entre los focos: a > c.'; return null; },
      preparar: function (v) { var o = leeQ(v, ['c', 'a']); o.hz = v.eje === 'h'; o.b2 = o.a * o.a - o.c * o.c; o.E = { h: 0, k: 0, a: o.a, b: Math.sqrt(o.b2), hz: o.hz }; return o; },
      resumen: function (o) { return MD(C('sol', X.elOrdTex(o.E))); },
      pasos: function (o) { var u = o.hz ? 'x' : 'y', w = o.hz ? 'y' : 'x', a = vt(o.a), c = vt(o.c), a2 = vt(o.a * o.a), c2 = vt(o.c * o.c), a4 = vt(Math.pow(o.a, 4)), b2 = vt(o.b2), a2b2 = vt(o.a * o.a * o.b2);
        var F1 = o.hz ? '(-' + c + ',\\ 0)' : '(0,\\ -' + c + ')', F2 = o.hz ? '(' + c + ',\\ 0)' : '(0,\\ ' + c + ')';
        return [['Definición', M('PF_1 + PF_2 = 2a') + ' con ' + M('F_1' + F1 + ',\\ F_2' + F2) + ' y ' + M('2a = ' + vt(2 * o.a))],
          ['Distancias', M('\\sqrt{(' + u + ' + ' + c + ')^2 + ' + w + '^2} + \\sqrt{(' + u + ' - ' + c + ')^2 + ' + w + '^2} = ' + vt(2 * o.a))],
          ['Aísla un radical y eleva al cuadrado', M('(' + u + ' + ' + c + ')^2 + ' + w + '^2 = ' + vt(4 * o.a * o.a) + ' - ' + vt(4 * o.a) + '\\sqrt{(' + u + ' - ' + c + ')^2 + ' + w + '^2} + (' + u + ' - ' + c + ')^2 + ' + w + '^2')],
          ['Simplifica', M(vt(4 * o.c) + u + ' - ' + vt(4 * o.a * o.a) + ' = -' + vt(4 * o.a) + '\\sqrt{(' + u + ' - ' + c + ')^2 + ' + w + '^2}') + ' y, al dividir entre ' + M('-4') + ': ' + M(a2 + ' - ' + c + u + ' = ' + a + '\\sqrt{(' + u + ' - ' + c + ')^2 + ' + w + '^2}')],
          ['Eleva al cuadrado otra vez', M(a4 + ' - ' + vt(2 * o.a * o.a * o.c) + u + ' + ' + c2 + u + '^2 = ' + a2 + '(' + u + '^2 - ' + vt(2 * o.c) + u + ' + ' + c2 + ' + ' + w + '^2)')],
          ['Agrupa', M('(' + a2 + ' - ' + c2 + ')' + u + '^2 + ' + a2 + w + '^2 = ' + a2 + '(' + a2 + ' - ' + c2 + ')') + ', es decir, ' + M(b2 + u + '^2 + ' + a2 + w + '^2 = ' + a2b2) + ' con ' + M('b^2 = a^2 - c^2 = ' + b2)],
          ['Divide entre ' + M('a^2b^2 = ' + a2b2), M(C('sol', X.elOrdTex(o.E)))]]; },
      dibujar: function (o, i, raiz) { var Cc = X.plano($('svg.mx-fig', raiz), X.elPts(o.E), { H: 340, marg: 1 }), L = X.elEl(o.E);
        if (i < 0 || i >= 6) X.elDibuja(Cc, o.E, { anim: i === 6 }); else { Cc.pt(L.F1[0], L.F1[1], { col: X.COL.res, r: 6, label: 'F₁' }); Cc.pt(L.F2[0], L.F2[1], { col: X.COL.res, r: 6, label: 'F₂' }); }
        if (i < 0 || i >= 1) { var th = 1.1, P = o.hz ? [o.a * Math.cos(th), o.E.b * Math.sin(th)] : [o.E.b * Math.cos(th), o.a * Math.sin(th)];
          Cc.seg(L.F1[0], L.F1[1], P[0], P[1], { col: X.COL.par, w: 2.5 }); Cc.seg(L.F2[0], L.F2[1], P[0], P[1], { col: X.COL.par, w: 2.5 }); Cc.pt(P[0], P[1], { col: X.COL.sol, r: 6, label: 'P(x, y)' }); } }
    });
  }

  function ejOrdE() {
    X.ejemplo({
      raiz: '#ej-ordE', id: 'MAT3-U5-T06-EJ02', propuesta: { eje: 'h', h: '2', k: '-1', a: '5', b: '3', px: '5', py: '1.4' },
      validar: function (v) { var o = leeQ(v, ['h', 'k', 'a', 'b', 'px', 'py']); if (!o) return 'Escribe todos los números (acepta fracciones).'; if (!(o.b > 0 && o.a > o.b)) return '<b>Restricción:</b> a > b > 0 (a es el semieje mayor).'; return null; },
      preparar: function (v) { var o = leeQ(v, ['h', 'k', 'a', 'b', 'px', 'py']); o.E = { h: o.h, k: o.k, a: o.a, b: o.b, hz: v.eje === 'h' };
        o.dx = o.E.hz ? o.a * o.a : o.b * o.b; o.dy = o.E.hz ? o.b * o.b : o.a * o.a; o.tx = Math.pow(o.px - o.h, 2) / o.dx; o.ty = Math.pow(o.py - o.k, 2) / o.dy; o.s = o.tx + o.ty;
        o.cmp = Math.abs(o.s - 1) < 1e-9 ? 0 : o.s < 1 ? -1 : 1; return o; },
      resumen: function (o) { return MD(C('sol', X.elOrdTex(o.E))) + '<p class="mb-0">P ' + ['está <b>dentro</b> de la elipse', '<b>pertenece</b> a la elipse', 'está <b>fuera</b> de la elipse'][o.cmp + 1] + '.</p>'; },
      pasos: function (o) { var L = X.elEl(o.E);
        return [['Eje mayor', o.E.hz ? 'Horizontal: ' + M('a^2 = ' + vt(o.a * o.a)) + ' va bajo ' + M('(x - h)^2') + '.' : 'Vertical: ' + M('a^2 = ' + vt(o.a * o.a)) + ' va bajo ' + M('(y - k)^2') + '.'],
          ['Ecuación ordinaria', M(C('sol', X.elOrdTex(o.E)))],
          ['Elementos', M('V_1(' + vt(L.V1[0]) + ',\\ ' + vt(L.V1[1]) + '),\\ V_2(' + vt(L.V2[0]) + ',\\ ' + vt(L.V2[1]) + '),\\ c = ' + X.raizQ(o.a * o.a - o.b * o.b))],
          ['Sustituye P', M('\\dfrac{(' + f(o.px) + ' - ' + X.pvp(o.h) + ')^2}{' + vt(o.dx) + '} + \\dfrac{(' + f(o.py) + ' - ' + X.pvp(o.k) + ')^2}{' + vt(o.dy) + '} = ' + f(o.tx, 4) + ' + ' + f(o.ty, 4) + ' = ' + f(o.s, 4))],
          ['Compara con 1', M(f(o.s, 4) + ' ' + ['<', '=', '>'][o.cmp + 1] + ' 1') + ': ' + ['P es <b>interior</b>; no pertenece.', 'P satisface la ecuación: <b>pertenece</b>.', 'P es <b>exterior</b>; no pertenece.'][o.cmp + 1]]]; },
      dibujar: function (o, i, raiz) { var Cc = X.plano($('svg.mx-fig', raiz), X.elPts(o.E).concat([[o.px, o.py]]), { H: 340, marg: 1 });
        if (i < 0 || i >= 1) X.elDibuja(Cc, o.E, { anim: i === 1 }); else Cc.pt(o.h, o.k, { col: '#1f2937', r: 5, label: 'C' });
        if (i < 0 || i >= 3) { Cc.seg(o.h, o.k, o.px, o.py, { col: '#7c3aed', w: 1.6, dash: '4 3' }); Cc.pt(o.px, o.py, { col: i < 0 || i >= 4 ? (o.cmp === 0 ? X.COL.y : X.COL.res) : '#002663', r: 7, label: 'P' }); } }
    });
  }

  var gens = [
    function () { var t = R.pick([[5, 3], [13, 5], [10, 6], [17, 8]]); return { enun: 'Focos ' + M('(\\pm' + Math.sqrt(t[0] * t[0] - t[1] * t[1]) + ',\\ 0)') + ' y vértices ' + M('(\\pm' + t[0] + ',\\ 0)') + '. Escribe ' + M('a^2') + ' y ' + M('b^2') + ' de ' + M('\\tfrac{x^2}{a^2} + \\tfrac{y^2}{b^2} = 1') + '.', campos: [{ et: 'a²', v: t[0] * t[0] }, { et: 'b²', v: t[1] * t[1] }], resp: [['Relación', M('b^2 = a^2 - c^2 = ' + t[0] * t[0] + ' - ' + (t[0] * t[0] - t[1] * t[1]) + ' = ' + t[1] * t[1])]] }; },
    function () { var a = R.int(3, 7), b = R.int(1, a - 1), h = R.int(-4, 4), k = R.int(-4, 4); return { enun: 'Una elipse tiene centro ' + M('(' + h + ',\\ ' + k + ')') + ', eje mayor vertical, ' + M('a = ' + a) + ' y ' + M('b = ' + b) + '. Escribe la ordenada del vértice superior.', campos: [{ et: 'y', v: k + a }], resp: [['Vértice', M('V_2 = (h,\\ k + a) = (' + h + ',\\ ' + (k + a) + ')')], ['Ecuación', M(X.elOrdTex({ h: h, k: k, a: a, b: b, hz: false }))]] }; },
    function () { var t = R.pick([[25, 9, 3, 2.4], [25, 9, 4, 1.8], [100, 36, 6, 4.8], [169, 25, 5, 4.6153846]]), dentro = R.pick([true, false]); var x = t[2], y = dentro ? 1 : Math.ceil(t[3]) + 1; var s = x * x / t[0] + y * y / t[1];
      return X.opcion('¿Dónde está el punto ' + M('(' + x + ',\\ ' + y + ')') + ' respecto a ' + M('\\tfrac{x^2}{' + t[0] + '} + \\tfrac{y^2}{' + t[1] + '} = 1') + '?', s < 1 ? 'Dentro' : 'Fuera', [s < 1 ? 'Fuera' : 'Dentro', 'Sobre la elipse'], [['Sustituye', M('\\tfrac{' + x * x + '}{' + t[0] + '} + \\tfrac{' + y * y + '}{' + t[1] + '} \\approx ' + f(s, 3) + (s < 1 ? ' < 1' : ' > 1'))]]); },
    function () { var a = R.int(3, 8), b = R.int(1, a - 1); return { enun: 'En ' + M('\\tfrac{x^2}{' + b * b + '} + \\tfrac{y^2}{' + a * a + '} = 1') + ', ¿cuánto mide el eje mayor?', campos: [{ et: '2a', v: 2 * a }], resp: [['Denominador mayor', M('a^2 = ' + a * a + ' \\Rightarrow 2a = ' + 2 * a) + ' (eje vertical)']] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labEstira, ejDede, ejOrdE, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
