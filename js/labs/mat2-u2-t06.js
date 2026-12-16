/* LABORATORIOS · MAT2-U2-T06 (2.6 Forma estándar) · Aprendizaje 7.
   Dos expresiones de la misma parábola (animación), de general a estándar (EJ), de estándar a general (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, P = X.polyTex, f = X.fmt;
  var qt = Q.tex, pq = function (k) { return k[0] < 0 ? '\\left(' + Q.tex(k) + '\\right)' : Q.tex(k); };
  function lead(a) { var t = qt(a); return t === '1' ? '' : t === '-1' ? '-' : t; }

  function labStd() {
    var raiz = $('#lab-std'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), o = { a: 2, b: -12, c: 13 }, an = null;
    function draw(t) {
      var e = X.estandar(o.a, o.b, o.c), h = Q.val(e.h), k = Q.val(e.k), Cc = X.cart(svg, { W: 640, H: 320, x0: h - 6, x1: h + 6, y0: Math.min(k, 0) - 3, y1: Math.max(k, o.c, 0) + 8, step: 1, lstep: 2 });
      Cc.plot(function (x) { return o.a * x * x + o.b * x + o.c; }, { col: X.COL.y });
      if (t > 0.5) { Cc.vline(h, { col: X.COL.par }); Cc.seg(h, 0, h, k, { col: X.COL.par, w: 3 }); }
      Cc.pt(h, k, { col: X.COL.sol, r: 4 + 5 * Math.sin(Math.PI * t), label: 'V(' + f(h, 3) + ', ' + f(k, 3) + ')' });
      var h2 = Q.mul(Q.F(o.b, 2 * o.a), Q.F(o.b, 2 * o.a)), lineas = ['y = ' + P(o.a, o.b, o.c), 'y = ' + lead(Q.F(o.a)) + '\\left(x^2 ' + X.coefTex(Q.F(o.b, o.a), 'x') + '\\right) ' + X.coefTex(o.c, ''), 'y = ' + lead(Q.F(o.a)) + '\\left(x^2 ' + X.coefTex(Q.F(o.b, o.a), 'x') + ' + ' + qt(h2) + ' - ' + qt(h2) + '\\right) ' + X.coefTex(o.c, ''), 'y = ' + X.estTex(e)];
      var n = Math.max(1, Math.ceil(t * lineas.length));
      res.innerHTML = '<p class="mb-1">' + X.funABC(o.a, o.b, o.c, 'y =') + '</p>' + MD('\\begin{aligned}' + lineas.slice(0, n).map(function (l, i) { return (i === lineas.length - 1 ? '\\color{#880E4F}{' + l + '}' : l); }).join('\\\\ ') + '\\end{aligned}') + '<p class="mb-0 small">Las dos expresiones dan la misma parábola; la estándar muestra el vértice ' + M('(h,\\ k) = (' + qt(e.h) + ',\\ ' + qt(e.k) + ')') + '.</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['a', 'a', -3, 3, 1, 2], ['b', 'b', -12, 12, 1, -12], ['c', 'c', -10, 15, 1, 13]], function (v) { if (an) an.stop(); o = { a: v.a === 0 ? 1 : v.a, b: v.b, c: v.c }; draw(1); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(4000, function (t) { draw(Math.max(0.01, t)); }); });
  }

  function ejStd() {
    X.ejemplo({
      raiz: '#ej-std', id: 'MAT2-U2-T06-EJ01', propuesta: { a: '2', b: '-12', c: '13' },
      validar: function (v) { var a = Q.parse(v.a), b = Q.parse(v.b), c = Q.parse(v.c); if (!a || !b || !c) return 'Escribe números (enteros, decimales o fracciones).'; if (a[0] === 0) return '<b>Restricción:</b> a ≠ 0.'; if ([a, b, c].some(function (z) { return Math.abs(Q.val(z)) > 500 || z[1] > 200; })) return 'Usa números más sencillos.'; return null; },
      preparar: function (v) { return X.estandar(v.a, v.b, v.c); },
      resumen: function (e) { return MD(C('sol', 'y = ' + X.estTex(e)) + '\\qquad V\\left(' + qt(e.h) + ',\\ ' + qt(e.k) + '\\right)'); },
      pasos: function (e) {
        var B = Q.div(e.b, e.a), m = Q.div(B, [2, 1]), m2 = Q.mul(m, m), uno = qt(e.a) === '1', S = [['Forma general', MD('y = ' + P(e.a, e.b, e.c)) + X.funABC(e.a, e.b, e.c, 'y =')]];
        if (!uno) S.push(['Factoriza a = ' + qt(e.a) + ' en los términos con x', MD('y = ' + lead(e.a) + '\\left(x^2 ' + X.coefTex(B, 'x') + '\\right) ' + X.coefTex(e.c, ''))]);
        S.push(['Mitad del coeficiente de x, al cuadrado', M('\\left(\\dfrac{' + qt(B) + '}{2}\\right)^2 = ' + pq(m) + '^2 = ' + C('par', qt(m2)))]);
        S.push(['Suma y resta ese número (elemento neutro)', MD('y = ' + lead(e.a) + '\\left(x^2 ' + X.coefTex(B, 'x') + ' + ' + qt(m2) + ' - ' + qt(m2) + '\\right) ' + X.coefTex(e.c, ''))]);
        S.push(['Agrupa el TCP y saca el término restado (multiplicado por a)', MD('y = ' + lead(e.a) + X.binTex(Q.neg(m)) + '^2 ' + (uno ? '- ' + qt(m2) : '- ' + pq(e.a) + '\\cdot ' + qt(m2)) + ' ' + X.coefTex(e.c, ''))]);
        S.push(['Simplifica las constantes', MD(C('sol', 'y = ' + X.estTex(e)))]);
        S.push(['Lee los elementos', 'Vértice ' + M(C('sol', 'V\\left(' + qt(e.h) + ',\\ ' + qt(e.k) + '\\right)')) + ', eje ' + M('x = ' + qt(e.h)) + '; ' + (e.a[0] > 0 ? 'mínimo ' : 'máximo ') + M(qt(e.k)) + '.']);
        return S;
      },
      dibujar: function (e, i, raiz) { X.parabola($('svg.mx-fig', raiz), { a: Q.val(e.a), b: Q.val(e.b), c: Q.val(e.c), H: 260, anim: i < 0, ceros: false, vert: i < 0 || i >= 5 }); }
    });
  }

  function ejInv() {
    X.ejemplo({
      raiz: '#ej-inv', id: 'MAT2-U2-T06-EJ02', propuesta: { a: '3', h: '-1', k: '-7' },
      validar: function (v) { var a = Q.parse(v.a), h = Q.parse(v.h), k = Q.parse(v.k); if (!a || !h || !k) return 'Escribe números.'; if (a[0] === 0) return '<b>Restricción:</b> a ≠ 0.'; return null; },
      preparar: function (v) { var a = Q.parse(v.a), h = Q.parse(v.h), k = Q.parse(v.k); return { a: a, h: h, k: k, e: { a: a, h: h, k: k }, B: Q.mul(Q.mul([-2, 1], a), h), Cq: Q.add(Q.mul(a, Q.mul(h, h)), k) }; },
      resumen: function (o) { return MD(C('sol', 'y = ' + P(o.a, o.B, o.Cq))); },
      pasos: function (o) {
        var h2 = Q.mul(o.h, o.h), m2h = Q.mul([-2, 1], o.h);
        return [['Forma estándar', MD('y = ' + X.estTex(o.e))], ['Binomio al cuadrado: (x − h)² = x² − 2hx + h²', MD('y = ' + lead(o.a) + '\\left(' + P(1, m2h, h2) + '\\right) ' + X.coefTex(o.k, ''))],
          ['Propiedad distributiva', MD('y = ' + P(o.a, o.B, Q.mul(o.a, h2)) + ' ' + X.coefTex(o.k, ''))], ['Reduce términos semejantes', MD(C('sol', 'y = ' + P(o.a, o.B, o.Cq)))],
          ['Comprueba con h = −b/(2a)', M('-\\dfrac{' + qt(o.B) + '}{2' + pq(o.a) + '} = ' + qt(Q.neg(Q.div(o.B, Q.mul([2, 1], o.a))))) + ' ✔']];
      }
    });
  }

  var gens = [
    function () { var a = R.pick([1, 1, 2, -1, 3]), h = R.int(-5, 5), k = R.int(-9, 9), b = -2 * a * h, c = a * h * h + k;
      return { enun: 'Escribe ' + M('f(x) = ' + P(a, b, c)) + ' en la forma ' + M('a(x - h)^2 + k') + '. Da ' + M('h') + ' y ' + M('k') + '.', campos: [{ et: 'h', v: h }, { et: 'k', v: k }],
        resp: [['Factoriza a', a === 1 ? 'a = 1.' : M(a + '\\left(x^2 ' + X.term(b / a, 'x') + '\\right) ' + X.term(c, ''))], ['Completa', 'suma y resta ' + M(String(h * h)) + ' dentro del paréntesis.'], ['Resultado', M(C('sol', X.estTex(X.estandar(a, b, c))))]] }; },
    function () { var a = R.pick([1, 2, -1, 3, -2]), h = R.int(-4, 4) || 1, k = R.int(-6, 6), b = -2 * a * h, c = a * h * h + k;
      return { enun: 'Desarrolla ' + M('y = ' + X.estTex({ a: Q.F(a), h: Q.F(h), k: Q.F(k) })) + ' y da ' + M('b') + ' y ' + M('c') + ' de ' + M('ax^2 + bx + c') + '.', campos: [{ et: 'b', v: b }, { et: 'c', v: c }], resp: [['Binomio', M('(x ' + X.term(-h, '') + ')^2 = x^2 ' + X.term(-2 * h, 'x') + ' + ' + h * h)], ['Distribuye', M(C('sol', P(a, b, c)))]] }; },
    function () { var b = R.pick([-10, -8, -6, -4, 4, 6, 8, 10]), ans = String((b / 2) * (b / 2));
      return X.opcion('Al pasar ' + M('y = x^2 ' + X.term(b, 'x') + ' + 1') + ' a forma estándar, ¿qué número se suma y se resta?', ans, [ans, String(b * b), String(b / 2), String(2 * b)], [['Regla', M('\\left(\\tfrac{' + b + '}{2}\\right)^2 = ' + ans)], ['Resultado', M('y = (x ' + X.term(b / 2, '') + ')^2 ' + X.term(1 - b * b / 4, ''))]]); },
    function () { var a = 2, h = R.int(1, 4), k = R.int(-6, 6), b = -4 * h, c = 2 * h * h + k, mal = 'y = 2(x - ' + h + ')^2 ' + X.term(c - h * h, ''), ok = 'y = 2(x - ' + h + ')^2 ' + X.term(k, '');
      return X.opcion('¿Cuál es la forma estándar correcta de ' + M('y = ' + P(a, b, c)) + '?', M(ok), [M(ok), M(mal), M('y = 2(x + ' + h + ')^2 ' + X.term(k, '')), M('y = (x - ' + h + ')^2 ' + X.term(k, ''))], [['Atención', 'El término que se resta dentro del paréntesis sale multiplicado por 2: ' + M('2\\cdot ' + h * h + ' = ' + 2 * h * h) + '.'], ['Resultado', M(ok)]]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labStd, ejStd, ejInv, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
    X.abcCtl('#lab-std', { a: 'a', b: 'b', c: 'c' }); X.abcCtl('#ej-std', { a: 'a', b: 'b', c: 'c' }); /* regla 9.1 */
  });
})();
