/* LABORATORIOS · MAT2-U2-T04 (2.4 Representación analítica y gráfica) · Aprendizaje 5.
   Transformación por etapas de y = x² (animación), rastro del vértice al variar b (animación),
   descripción de transformaciones (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt;
  function stdTex(a, h, k) { var at = typeof a === 'string' ? a : f(a, 3), lead = at === '1' ? '' : at === '-1' ? '-' : at; return 'y = ' + lead + (h === 0 ? 'x^2' : '(x ' + (h > 0 ? '- ' + f(h, 3) : '+ ' + f(-h, 3)) + ')^2') + (k === 0 ? '' : (k > 0 ? ' + ' : ' - ') + f(Math.abs(k), 3)); }

  function labParam() {
    var raiz = $('#lab-param'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), v = { a: -2, h: 3, k: 4 }, an = null;
    function draw(a, h, k, etapa) {
      var Cc = X.cart(svg, { W: 640, H: 340, eq: true, x0: -9, x1: 9, y0: -8, y1: 9, step: 1, lstep: 2, lystep: 2 });
      Cc.plot(function (x) { return x * x; }, { col: '#94a3b8', w: 2, dash: '6 5' });
      Cc.vline(h, { col: X.COL.par }); Cc.plot(function (x) { return a * (x - h) * (x - h) + k; }, { col: X.COL.y, w: 3.2 }); Cc.pt(h, k, { col: X.COL.sol, label: 'V(' + f(h, 2) + ', ' + f(k, 2) + ')' });
      if (h !== 0 && etapa >= 2) Cc.seg(0, 0, h, 0, { col: X.COL.x, w: 4 }); if (k !== 0 && etapa >= 3) Cc.seg(h, 0, h, k, { col: X.COL.par, w: 4 });
      res.innerHTML = '<p class="mb-0">' + M(stdTex(a, h, k)) + '<br><b>a = ' + f(a, 2) + '</b>: ' + (a < 0 ? 'refleja hacia abajo y ' : '') + (Math.abs(a) > 1 ? 'cierra (estira verticalmente ×' + f(Math.abs(a), 2) + ')' : Math.abs(a) < 1 ? 'abre (comprime ×' + f(Math.abs(a), 2) + ')' : 'misma abertura') + '. <b>h = ' + f(h, 2) + '</b>: ' + (h > 0 ? h + ' a la derecha' : h < 0 ? (-h) + ' a la izquierda' : 'sin desplazamiento horizontal') + '. <b>k = ' + f(k, 2) + '</b>: ' + (k > 0 ? k + ' hacia arriba' : k < 0 ? (-k) + ' hacia abajo' : 'sin desplazamiento vertical') + '. La punteada es ' + M('y = x^2') + '.</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['a', 'a', -3, 3, 0.25, -2], ['h', 'h', -6, 6, 0.5, 3], ['k', 'k', -6, 6, 0.5, 4]], function (s) { if (an) an.stop(); v = { a: s.a === 0 ? 0.25 : s.a, h: s.h, k: s.k }; draw(v.a, v.h, v.k, 3); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(4500, function (t) { var e = X.suave;
      if (t < 1 / 3) draw(1 + (v.a - 1) * e(t * 3), 0, 0, 1); else if (t < 2 / 3) draw(v.a, v.h * e(t * 3 - 1), 0, 2); else draw(v.a, v.h, v.k * e(t * 3 - 2), 3); }); });
  }

  function labAbc() {
    var raiz = $('#lab-abc'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), o = { a: 1, b: 2, c: -1 }, rastro = [], an = null, sl;
    function draw() {
      var Cc = X.cart(svg, { W: 640, H: 340, x0: -8, x1: 8, y0: -10, y1: 8, step: 1, lstep: 2, lystep: 2 }), h = -o.b / (2 * o.a), k = o.c - o.b * o.b / (4 * o.a);
      Cc.plot(function (x) { return -o.a * x * x + o.c; }, { col: X.COL.par, w: 1.8, dash: '6 5' });
      rastro.forEach(function (p) { Cc.pt(p[0], p[1], { col: 'rgba(136,14,79,.35)', r: 3.5 }); });
      Cc.plot(function (x) { return o.a * x * x + o.b * x + o.c; }, { col: X.COL.y, w: 3 }); Cc.pt(h, k, { col: X.COL.sol, label: 'V' }); Cc.pt(0, o.c, { col: X.COL.par, r: 4.5, label: '(0, ' + f(o.c) + ')', dx: 8, dy: 16 });
      res.innerHTML = '<p class="mb-0">' + X.funABC(o.a, o.b, o.c, 'y =') + ' · vértice ' + M('\\left(-\\tfrac{b}{2a},\\ c - \\tfrac{b^2}{4a}\\right) = (' + f(h, 2) + ',\\ ' + f(k, 2) + ')') + '. Al cambiar solo ' + M('b') + ', la parábola conserva su forma y su corte ' + M('(0,\\ c)') + ', y el vértice se mueve sobre la parábola punteada ' + M('y = ' + X.polyTex(-o.a, 0, o.c)) + '.</p>'; Util.tex(res);
    }
    sl = X.sliders($('.ctl', raiz), [['a', 'a', -2, 2, 0.5, 1], ['b', 'b', -6, 6, 0.5, 2], ['c', 'c', -5, 5, 0.5, -1]], function (v) { if (v.a !== o.a || v.c !== o.c) rastro = []; o = { a: v.a === 0 ? 0.5 : v.a, b: v.b, c: v.c }; rastro.push([-o.b / (2 * o.a), o.c - o.b * o.b / (4 * o.a)]); draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); rastro = []; an = X.anima(4000, function (t) { o.b = -6 + 12 * t; rastro.push([-o.b / (2 * o.a), o.c - o.b * o.b / (4 * o.a)]); draw(); }); });
    $('[data-accion="reset"]', raiz).addEventListener('click', function () { if (an) an.stop(); rastro = []; draw(); });
  }

  function ejTransf() {
    X.ejemplo({
      raiz: '#ej-transf', id: 'MAT2-U2-T04-EJ01', propuesta: { a: '-2', h: '3', k: '4' },
      validar: function (v) { var a = Q.parse(v.a), h = Q.parse(v.h), k = Q.parse(v.k); if (!a || !h || !k) return 'Escribe números (enteros, decimales o fracciones).'; if (a[0] === 0) return '<b>Restricción:</b> a ≠ 0.'; if ([a, h, k].some(function (z) { return Math.abs(Q.val(z)) > 50; })) return 'Usa valores entre −50 y 50.'; return null; },
      preparar: function (v) { return { a: Q.parse(v.a), h: Q.parse(v.h), k: Q.parse(v.k) }; },
      resumen: function (o) { var at = Q.tex(o.a), ab = function (q) { return Q.tex([Math.abs(q[0]), q[1]]); }; return MD(C('sol', 'y = ' + (at === '1' ? '' : at === '-1' ? '-' : at) + (o.h[0] === 0 ? 'x^2' : '\\left(x ' + (o.h[0] > 0 ? '- ' : '+ ') + ab(o.h) + '\\right)^2') + (o.k[0] === 0 ? '' : (o.k[0] > 0 ? ' + ' : ' - ') + ab(o.k)))); },
      pasos: function (o) {
        var a = Q.val(o.a), h = Q.val(o.h), k = Q.val(o.k), at = Q.tex(o.a), ab = Q.tex([Math.abs(o.a[0]), o.a[1]]), S = [['Gráfica base', M('y = x^2') + ': vértice en el origen, abre hacia arriba.']];
        S.push(['Parámetro a = ' + at, (a < 0 ? '<b>Reflexión</b> respecto al eje x (abre hacia abajo) y ' : '') + (Math.abs(a) > 1 ? '<b>estiramiento vertical</b> por ' + M(ab) + ' (más cerrada)' : Math.abs(a) < 1 ? '<b>compresión vertical</b> por ' + M(ab) + ' (más abierta)' : 'misma abertura') + ': ' + M('y = ' + (at === '1' ? '' : at === '-1' ? '-' : at) + 'x^2')]);
        S.push(['Parámetro h = ' + Q.tex(o.h), h === 0 ? 'Sin traslación horizontal.' : '<b>Traslación horizontal</b> de ' + M(Q.tex([Math.abs(o.h[0]), o.h[1]])) + ' unidades a la ' + (h > 0 ? 'derecha' : 'izquierda') + (h < 0 ? ' (ojo: ' + M('x + ' + Q.tex(Q.neg(o.h)) + ' = x - (' + Q.tex(o.h) + ')') + ')' : '') + '.']);
        S.push(['Parámetro k = ' + Q.tex(o.k), k === 0 ? 'Sin traslación vertical.' : '<b>Traslación vertical</b> de ' + M(Q.tex([Math.abs(o.k[0]), o.k[1]])) + ' unidades hacia ' + (k > 0 ? 'arriba' : 'abajo') + '.']);
        S.push(['Elementos', 'Vértice ' + M(C('sol', '(' + Q.tex(o.h) + ',\\ ' + Q.tex(o.k) + ')')) + ', eje ' + M('x = ' + Q.tex(o.h)) + ', ' + (a > 0 ? 'mínimo' : 'máximo') + ' ' + M(Q.tex(o.k)) + '.']);
        var B = Q.mul(Q.mul([-2, 1], o.a), o.h), Cq = Q.add(Q.mul(o.a, Q.mul(o.h, o.h)), o.k);
        S.push(['Forma general (desarrolla)', MD('y = ' + X.polyTex(o.a, B, Cq))]);
        return S;
      },
      dibujar: function (o, i, raiz) { var a = Q.val(o.a), h = Q.val(o.h), k = Q.val(o.k), st = i < 0 ? 9 : i, aa = st >= 1 ? a : 1, hh = st >= 2 ? h : 0, kk = st >= 3 ? k : 0, span = Math.max(5, Math.abs(h) + 4), ys = [0, k, 1, a * 16 + k];
        var y0 = Math.min.apply(null, ys) - 2, y1 = Math.max.apply(null, ys) + 2, Cc = X.cart($('svg.mx-fig', raiz), { W: 640, H: 300, x0: Math.min(-span, h - span), x1: Math.max(span, h + span), y0: Math.max(y0, -40), y1: Math.min(y1, 40) });
        Cc.plot(function (x) { return x * x; }, { col: '#94a3b8', dash: '6 5', w: 2 }); var p = Cc.plot(function (x) { return aa * (x - hh) * (x - hh) + kk; }, { col: X.COL.y }); X.animatePath(p, 700); Cc.pt(hh, kk, { col: X.COL.sol, label: 'V' }); }
    });
  }

  var gens = [
    function () { var h = R.int(-5, 5) || 2, k = R.int(-5, 5) || -3, ok = stdTex(1, h, k);
      return X.opcion('La parábola ' + M('y = x^2') + ' se traslada ' + Math.abs(h) + ' unidades a la ' + (h > 0 ? 'derecha' : 'izquierda') + ' y ' + Math.abs(k) + ' hacia ' + (k > 0 ? 'arriba' : 'abajo') + '. ¿Cuál es su ecuación?', M(ok), [M(ok), M(stdTex(1, -h, k)), M(stdTex(1, h, -k)), M(stdTex(1, k, h))], [['Regla', M('h') + ' se resta dentro del paréntesis; ' + M('k') + ' se suma fuera.']]); },
    function () { var a = R.pick([-3, -2, -0.5, 0.5, 2, 3]), ans = (a < 0 ? 'Abre hacia abajo y es ' : 'Abre hacia arriba y es ') + (Math.abs(a) > 1 ? 'más cerrada que y = x²' : 'más abierta que y = x²');
      return X.opcion('¿Cómo es ' + M('y = ' + f(a) + 'x^2') + ' comparada con ' + M('y = x^2') + '?', ans, ['Abre hacia abajo y es más cerrada que y = x²', 'Abre hacia abajo y es más abierta que y = x²', 'Abre hacia arriba y es más cerrada que y = x²', 'Abre hacia arriba y es más abierta que y = x²'], [['Signo', 'a ' + (a < 0 ? '< 0: hacia abajo.' : '> 0: hacia arriba.')], ['|a|', M('|a| = ' + Math.abs(a)) + (Math.abs(a) > 1 ? ' > 1: más cerrada.' : ' < 1: más abierta.')]]); },
    function () { var h = R.int(-4, 4), k = R.int(-4, 4), a = R.pick([-1, 1]);
      var fig = X.cartStr(function (Cc) { Cc.plot(function (x) { return a * (x - h) * (x - h) + k; }, { col: X.COL.y }); Cc.pt(h, k, { col: X.COL.sol }); }, { W: 420, H: 240, x0: -8, x1: 8, y0: -8, y1: 8, step: 1, lstep: 2, lystep: 2 }, 'Parábola con vértice marcado');
      return { enun: 'La gráfica es ' + M('y = ' + (a < 0 ? '-' : '') + '(x - h)^2 + k') + '. Lee ' + M('h') + ' y ' + M('k') + '.' + fig, campos: [{ et: 'h', v: h }, { et: 'k', v: k }], resp: [['Vértice', M('(' + h + ',\\ ' + k + ')') + ' → ' + M(C('sol', stdTex(a, h, k)))]] }; },
    function () { return X.opcion('En ' + M('y = ax^2 + bx + c') + ', si solo cambia ' + M('c') + ', ¿qué le pasa a la gráfica?', 'Se traslada verticalmente', ['Se traslada verticalmente', 'Se traslada horizontalmente', 'Cambia su abertura', 'Se refleja'], [['Razón', 'Sumar una constante sube o baja todos los puntos la misma cantidad.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labParam, labAbc, ejTransf, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
    X.abcCtl('#lab-abc', { a: 'a', b: 'b', c: 'c' }); /* regla 9.1 */
  });
})();
