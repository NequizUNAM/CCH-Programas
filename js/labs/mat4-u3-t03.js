/* LABORATORIOS · MAT4-U3-T03 (3.3 Dominio, rango y gráfica de funciones exponenciales) · Aprendizajes 4 y 5.
   Proyección animada a los ejes (lab), bosquejo guiado (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, COL = X.COL, A = X.ABC, q = X.qTex;
  var expCol = function (a, b) { return (a === 1 ? '' : a === -1 ? '-' : C(A.a, q(a)) + '\\cdot ') + (/frac|\.|^-/.test(q(b)) ? '\\left(' + C(A.b, q(b)) + '\\right)' : C(A.b, q(b))) + '^{x}'; };
  var rangoTex = function (a) { return a > 0 ? '(0,\\ \\infty)' : '(-\\infty,\\ 0)'; };

  /* ---------- Lab: proyección a los ejes ---------- */
  function labProy() {
    var raiz = $('#lab-proy'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), an = null, v0 = null;
    function dibuja(v, t) {
      var Cc = X.cart(svg, { W: 640, H: 340, x0: -6, x1: 6, y0: -8, y1: 8, step: 1, ystep: 1, lystep: 2 }); X.recorta(Cc);
      if (v.a === 0 || v.b === 1) return;
      var fn = function (x) { return v.a * Math.pow(v.b, x); };
      Cc.hline(0, { col: COL.sol, dash: '6 5', w: 1.6 });
      Cc.plot(fn, { col: '#cbd5e1', w: 2, n: 300 });
      X.proyecta(Cc, fn, -6, 6, t);
      X.hueco(Cc, 0, 0, COL.sol);
    }
    function resumen(v) {
      if (v.a === 0 || v.b === 1) { res.innerHTML = '<p class="mb-0 lab-msg">Elige ' + M('a \\ne 0') + ' y ' + M('b \\ne 1') + '.</p>'; Util.tex(res); return; }
      res.innerHTML = '<p class="mb-1">' + M('f(x) = ' + expCol(v.a, v.b)) + '. La franja verde (eje ' + M('x') + ') recorre todos los valores de ' + M('x') + ' que tienen imagen; la morada (eje ' + M('y') + '), los valores que toma ' + M('f') + '.</p><ul class="mb-0">' +
        '<li>' + MD('\\text{Dom}(f) = (-\\infty,\\ \\infty)') + '</li><li>' + MD('\\text{Rango}(f) = ' + rangoTex(v.a)) + 'El círculo vacío en el origen recuerda que ' + M('0') + ' no se alcanza: ' + M('f(x) \\ne 0') + ' para todo ' + M('x') + ' (asíntota ' + M('y = 0') + ').</li></ul>';
      Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['a', 'a', -3, 3, 0.5, 2], ['b', 'b', 0.25, 4, 0.25, 2]], function (v) { v0 = v; if (an) { an.stop(); an = null; } dibuja(v, 1); resumen(v); });
    X.abcCtl(raiz, { a: 'a', b: 'b' });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); var v = v0; an = X.anima(5000, function (t) { dibuja(v, t); }, function () { an = null; }); });
  }

  /* ---------- EJ: bosquejo guiado ---------- */
  function ejBosq() {
    X.ejemplo({
      raiz: '#ej-bosq', id: 'MAT4-U3-T03-EJ01', propuesta: { a: '2', b: '3' },
      validar: function (v) { var o = X.nums(v, ['a', 'b']); if (!o) return 'Escribe ' + M('a') + ' y ' + M('b') + ' (pueden ser fracciones como 1/2).'; if (o.a === 0) return '<b>Restricción:</b> ' + M('a \\ne 0') + '.'; if (o.b <= 0 || o.b === 1) return '<b>Restricción:</b> ' + M('b > 0') + ' y ' + M('b \\ne 1') + '.'; if (Math.abs(o.a) > 50 || o.b > 20 || o.b < 0.05) return 'Usa ' + M('|a| \\le 50') + ' y ' + M('0.05 \\le b \\le 20') + ' para que la gráfica se vea bien.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['a', 'b']); o.fn = function (x) { return o.a * Math.pow(o.b, x); }; o.crece = (o.a > 0) === (o.b > 1); return o; },
      resumen: function (o) { return MD('f(x) = ' + expCol(o.a, o.b) + ':\\quad \\text{Dom} = \\mathbb{R},\\quad \\text{Rango} = ' + rangoTex(o.a)); },
      pasos: function (o) {
        var a = o.a, b = o.b, st = [], izq = (b > 1) ? 'x \\to -\\infty' : 'x \\to \\infty';
        st.push(['1. Ordenada al origen', M('f(0) = ' + C(A.a, q(a)) + '\\cdot ' + C(A.b, q(b)) + '^0 = ' + q(a)) + ': punto ' + M('(0,\\ ' + q(a) + ')') + '.']);
        st.push(['2. Otro punto', M('f(1) = ' + C(A.a, q(a)) + '\\cdot ' + C(A.b, q(b)) + ' = ' + q(a * b)) + ': punto ' + M('(1,\\ ' + q(a * b) + ')') + '.']);
        st.push(['3. Un punto a la izquierda', M('f(-1) = \\dfrac{' + q(a) + '}{' + q(b) + '} = ' + q(a / b)) + ': punto ' + M('(-1,\\ ' + q(a / b) + ')') + '.']);
        st.push(['4. Asíntota', 'Cuando ' + M(izq) + ', ' + M(X.potTex(b, 'x') + ' \\to 0') + ' y ' + M('f(x) \\to 0') + ': la recta ' + M('y = 0') + ' es asíntota horizontal.']);
        st.push(['5. Forma', (b > 1 ? M('b > 1') : M('0 < b < 1')) + (a < 0 ? ' y ' + M('a < 0') + ' (reflejo en el eje ' + M('x') + ')' : ' y ' + M('a > 0')) + ': la función <b>' + (o.crece ? 'crece' : 'decrece') + '</b> y queda ' + (a > 0 ? '<b>arriba</b>' : '<b>abajo</b>') + ' del eje ' + M('x') + '.']);
        st.push(['6. Dominio y rango', MD('\\text{Dom}(f) = (-\\infty,\\ \\infty),\\qquad \\text{Rango}(f) = ' + rangoTex(a))]);
        st.push(['7. Bosquejo', 'Une los puntos con una curva suave que se pega a ' + M('y = 0') + ' por un lado y se aleja rápidamente por el otro.']);
        return st;
      },
      dibujar: function (o, i, rz) {
        var n = i < 0 ? 7 : i + 1, ys = [-2, -1, 0, 1, 2].map(o.fn).concat([0]), lo = Math.min.apply(null, ys), hi = Math.max.apply(null, ys), p = (hi - lo) * 0.15 || 1;
        var Cc = X.cart($('svg.mx-fig', rz), { W: 640, H: 320, x0: -4, x1: 4, y0: lo - p, y1: hi + p, step: 1 }); X.recorta(Cc);
        if (n >= 4) Cc.hline(0, { col: COL.sol, w: 2.4 });
        if (n >= 6) { Cc.seg(-4, 0, 4, 0, { col: COL.y, w: 6 }); X.hueco(Cc, 0, 0, COL.sol); }
        if (n >= 7) Cc.plot(o.fn, { col: COL.x, anim: i === 6, n: 300 });
        if (n >= 1) Cc.pt(0, o.a, { col: A.a, r: 7, label: '(0, ' + f(o.a, 3) + ')', dx: 10, dy: o.a < 0 ? 22 : -9 });
        if (n >= 2) Cc.pt(1, o.a * o.b, { col: A.b, r: 7, label: '(1, ' + f(o.a * o.b, 3) + ')', dx: 10, dy: o.a < 0 ? 22 : -9 });
        if (n >= 3) Cc.pt(-1, o.a / o.b, { col: COL.par, r: 7, label: '(−1, ' + f(o.a / o.b, 3) + ')', dx: -10, anchor: 'end', dy: o.a < 0 ? 22 : -9 });
      }
    });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var a = R.pick([2, 3, -1, -4]), b = R.pick([2, 3, 0.5]); return X.opcion('¿Cuál es el rango de ' + M('f(x) = ' + X.expTex(a, b)) + '?', M(rangoTex(a)), [M(rangoTex(-a)), M('(-\\infty,\\ \\infty)'), M(a > 0 ? '[0,\\ \\infty)' : '(-\\infty,\\ 0]')], [['Signo de a', M('b^x > 0') + ' siempre; multiplicar por ' + M(a) + (a > 0 ? ' mantiene' : ' cambia') + ' el signo. El 0 nunca se alcanza.']]); },
    function () { return X.opcion('¿Cuál es el dominio de ' + M('f(x) = 5\\cdot 2^x') + '?', M('(-\\infty,\\ \\infty)'), [M('(0,\\ \\infty)'), M('[0,\\ \\infty)'), M('(5,\\ \\infty)')], [['Exponente real', M('2^x') + ' está definida para todo número real.']]); },
    function () { var a = R.pick([2, 4, 6]), b = R.pick([2, 3]); return { enun: 'Para bosquejar ' + M('f(x) = ' + a + '\\cdot ' + b + '^x') + ' se calcula ' + M('f(-1)') + '. ¿Cuánto vale?', campos: [{ et: 'f(−1)', v: a / b }], resp: [['Exponente negativo', M(a + '\\cdot ' + b + '^{-1} = \\dfrac{' + a + '}{' + b + '}')]] }; },
    function () { var a = R.pick([1, 3]), b = R.pick([2, 0.5]); return X.opcion('¿Qué recta es asíntota de ' + M('f(x) = ' + X.expTex(a, b)) + '?', M('y = 0'), [M('x = 0'), M('y = ' + a), M('y = x')], [['Asíntota horizontal', 'Hacia un lado ' + M(X.potTex(b, 'x')) + ' se acerca a 0.']]); },
    function () { var a = R.pick([2, 3]), b = R.pick([2, 3]); return X.opcion('La función ' + M('f(x) = -' + a + '\\cdot ' + b + '^x') + '…', 'decrece y está debajo del eje x', ['crece y está arriba del eje x', 'crece y está debajo del eje x', 'decrece y está arriba del eje x'], [['Reflejo', M(a + '\\cdot ' + b + '^x') + ' crece; el signo menos la refleja en el eje ' + M('x') + '.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labProy, ejBosq, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
