/* LABORATORIOS · MAT3-U5-T05 (5.5 Elementos y definición de la elipse) · Aprendizajes 10 y 11.
   Elementos y simetría con a y b (lab), método del jardinero (animación), todos los elementos a partir de dos datos (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, Q = X.Q, vt = X.vtex;
  function leeQ(v, ks) { var o = {}; for (var i = 0; i < ks.length; i++) { var q = Q.parse(v[ks[i]]); if (!q) return null; o[ks[i]] = Q.val(q); } return o; }
  var pt = function (P) { return '(' + (X.toFrac(P[0], 200) ? vt(P[0]) : f(P[0], 3)) + ',\\ ' + (X.toFrac(P[1], 200) ? vt(P[1]) : f(P[1], 3)) + ')'; };
  function tablaEl(E) { var L = X.elEl(E), c2 = E.a * E.a - E.b * E.b;
    return [['Centro', M('C' + pt([E.h, E.k]))], ['Vértices', M('V_1' + pt(L.V1) + ',\\ V_2' + pt(L.V2))], ['Extremos del eje menor', M('B_1' + pt(L.B1) + ',\\ B_2' + pt(L.B2))],
      ['Focos', M('F_1' + pt(L.F1) + ',\\ F_2' + pt(L.F2)) + ' con ' + M('c = \\sqrt{a^2 - b^2} = ' + X.raizQ(c2))], ['Eje mayor y eje menor', M('2a = ' + vt(2 * E.a) + ',\\ 2b = ' + vt(2 * E.b))],
      ['Distancia focal', M('2c = ' + (X.toFrac(L.c, 200) ? vt(2 * L.c) : '2\\left(' + X.raizQ(c2, true) + '\\right) \\approx ' + f(2 * L.c, 3)))], ['Excentricidad', M('e = \\dfrac{c}{a} \\approx ' + f(L.e, 4))], ['Lado recto', M('LR = \\dfrac{2b^2}{a} = ' + vt(L.lr))]]; }

  function labElems() {
    var raiz = $('#lab-elems'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    function draw(v) {
      var a = Math.max(v.a, v.b), b = Math.min(v.a, v.b), E = { h: 0, k: 0, a: a, b: b, hz: true }, Cc = X.cart(svg, { W: 640, H: 360, x0: -9, x1: 9, y0: -5.5, y1: 5.5, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true }); X.recorta(Cc);
      X.elDibuja(Cc, E, { lr: true }); var u = a * Math.cos(0.7), w = b * Math.sin(0.7);
      [[u, w], [-u, w], [-u, -w], [u, -w]].forEach(function (p, j) { Cc.pt(p[0], p[1], { col: '#7c3aed', r: 5, label: ['P', 'P₁', 'P₂', 'P₃'][j] }); });
      Cc.seg(u, w, -u, w, { col: '#7c3aed', w: 1, dash: '3 3' }); Cc.seg(u, w, u, -w, { col: '#7c3aed', w: 1, dash: '3 3' }); Cc.seg(u, w, -u, -w, { col: '#7c3aed', w: 1, dash: '3 3' });
      res.innerHTML = X.htable(['Elemento', 'Valor'], tablaEl(E)) + '<p class="mb-0 mt-1">P₁, P₂ y P₃ son los reflejos de P respecto al eje y, al centro y al eje x: la elipse es simétrica respecto a sus dos ejes y a su centro.' + (v.b > v.a ? ' (Como b > a, se intercambiaron: a es siempre el semieje mayor.)' : '') + '</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['a', 'Semieje mayor a', 2, 8, 0.5, 5], ['b', 'Semieje menor b', 1, 8, 0.5, 3]], draw);
  }

  function labJardin() {
    var raiz = $('#lab-jardin'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), v = { a: 6, c: 4 }, an = null;
    function draw(t) {
      var a = v.a, c = Math.min(v.c, a - 0.5), b = Math.sqrt(a * a - c * c), th = 2 * Math.PI * (t == null ? 0.18 : t), P = [a * Math.cos(th), b * Math.sin(th)];
      var Cc = X.cart(svg, { W: 640, H: 360, x0: -9, x1: 9, y0: -5.5, y1: 5.5, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true }); X.recorta(Cc);
      X.curva(Cc, function (s) { return a * Math.cos(s); }, function (s) { return b * Math.sin(s); }, 0, 2 * Math.PI, { col: '#e2e8f0', w: 2 });
      X.curva(Cc, function (s) { return a * Math.cos(s); }, function (s) { return b * Math.sin(s); }, 0, th, { col: X.COL.sol, w: 3.5 });
      var d1 = Math.hypot(P[0] + c, P[1]), d2 = Math.hypot(P[0] - c, P[1]);
      Cc.seg(-c, 0, P[0], P[1], { col: X.COL.par, w: 3 }); Cc.seg(c, 0, P[0], P[1], { col: X.COL.par, w: 3 });
      Cc.txt((P[0] - c) / 2, P[1] / 2, f(d1, 2), { dy: -8, col: X.COL.x }); Cc.txt((P[0] + c) / 2, P[1] / 2, f(d2, 2), { dy: -8, col: X.COL.y });
      Cc.pt(-c, 0, { col: X.COL.res, r: 7, label: 'F₁', dy: 20 }); Cc.pt(c, 0, { col: X.COL.res, r: 7, label: 'F₂', dy: 20 }); Cc.pt(P[0], P[1], { col: X.COL.sol, r: 7, label: 'lápiz' });
      res.innerHTML = '<p class="mb-0">Cuerda de longitud ' + M('2a = ' + f(2 * a)) + ' atada en los focos ' + M('(\\pm' + f(c) + ',\\ 0)') + ': ' + M('PF_1 + PF_2 \\approx ' + f(d1, 2) + ' + ' + f(d2, 2) + ' = ' + f(d1 + d2, 2)) + '. La suma no cambia mientras el lápiz recorre la curva: eso define la elipse. Además ' + M('b = \\sqrt{a^2 - c^2} \\approx ' + f(b, 3)) + '.</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['a', 'Semieje a (media cuerda)', 3, 8, 0.5, 6], ['c', 'Distancia c del centro a cada foco', 0, 7.5, 0.5, 4]], function (o) { v = o; if (an) an.stop(); draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(7000, draw); });
  }

  function ejElem() {
    X.ejemplo({
      raiz: '#ej-elem', id: 'MAT3-U5-T05-EJ01', propuesta: { dato: 'ab', eje: 'h', a: '5', d2: '3' },
      validar: function (v) { var o = leeQ(v, ['a', 'd2']); if (!o) return 'Escribe a y el segundo dato (acepta fracciones).'; if (o.a <= 0 || o.d2 < 0) return '<b>Restricción:</b> a > 0 y el segundo dato no negativo.';
        if (v.dato === 'ab' && !(o.d2 > 0 && o.d2 < o.a)) return '<b>Restricción:</b> 0 < b < a (si b = a es una circunferencia).'; if (v.dato === 'ac' && !(o.d2 > 0 && o.d2 < o.a)) return '<b>Restricción:</b> 0 < c < a.'; return null; },
      preparar: function (v) { var o = leeQ(v, ['a', 'd2']); o.dato = v.dato; o.b = v.dato === 'ab' ? o.d2 : Math.sqrt(o.a * o.a - o.d2 * o.d2); o.E = { h: 0, k: 0, a: o.a, b: o.b, hz: v.eje === 'h' }; o.b2 = v.dato === 'ab' ? o.d2 * o.d2 : o.a * o.a - o.d2 * o.d2; return o; },
      resumen: function (o) { return MD(C('sol', X.elOrdTex(o.E))); },
      pasos: function (o) { var s = [];
        if (o.dato === 'ab') s.push(['Relación pitagórica', M('c^2 = a^2 - b^2 = ' + vt(o.a * o.a) + ' - ' + vt(o.b2) + ' = ' + vt(o.a * o.a - o.b2) + '\\Rightarrow c = ' + X.raizQ(o.a * o.a - o.b2))]);
        else s.push(['Relación pitagórica', M('b^2 = a^2 - c^2 = ' + vt(o.a * o.a) + ' - ' + vt(o.d2 * o.d2) + ' = ' + vt(o.b2) + '\\Rightarrow b = ' + X.raizQ(o.b2))]);
        s.push(['Eje mayor', o.E.hz ? 'Horizontal: vértices y focos sobre el eje x.' : 'Vertical: vértices y focos sobre el eje y.']);
        tablaEl(o.E).forEach(function (r) { s.push([r[0], r[1]]); });
        s.push(['Ecuación', M(C('sol', X.elOrdTex(o.E)))]); return s; },
      dibujar: function (o, i, raiz) { var Cc = X.plano($('svg.mx-fig', raiz), X.elPts(o.E), { H: 340, marg: 1 }); X.elDibuja(Cc, o.E, { lr: i < 0 || i >= 9, anim: i === 0 }); }
    });
  }

  var gens = [
    function () { var t = R.pick([[5, 3, 4], [5, 4, 3], [13, 5, 12], [10, 6, 8]]); return { enun: 'Una elipse tiene ' + M('a = ' + t[0]) + ' y ' + M('b = ' + t[1]) + '. ¿Cuánto vale c?', campos: [{ et: 'c', v: t[2] }], resp: [['Pitágoras', M('c = \\sqrt{' + t[0] * t[0] + ' - ' + t[1] * t[1] + '} = ' + t[2])]] }; },
    function () { var a = R.int(3, 9), b = R.int(1, a - 1); return { enun: 'Lado recto de la elipse con ' + M('a = ' + a) + ' y ' + M('b = ' + b) + '.', campos: [{ et: 'LR', v: Q.F(2 * b * b, a) }], resp: [['Fórmula', M('LR = \\dfrac{2b^2}{a} = \\dfrac{' + 2 * b * b + '}{' + a + '}')]] }; },
    function () { var t = R.pick([[5, 4], [10, 6], [13, 12], [25, 7]]); return { enun: 'Una elipse tiene ' + M('a = ' + t[0]) + ' y ' + M('c = ' + t[1]) + '. Escribe su excentricidad (fracción o decimal).', campos: [{ et: 'e', v: Q.F(t[1], t[0]) }], resp: [['e = c/a', M('e = \\dfrac{' + t[1] + '}{' + t[0] + '}')]] }; },
    function () { var a = R.int(3, 8); return { enun: 'Un punto P de la elipse con ' + M('a = ' + a) + ' está a ' + M(a - 1) + ' unidades de un foco. ¿A qué distancia está del otro foco?', campos: [{ et: 'PF₂', v: a + 1 }], resp: [['Definición', M('PF_1 + PF_2 = 2a = ' + 2 * a + ' \\Rightarrow PF_2 = ' + (a + 1))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labElems, labJardin, ejElem, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
