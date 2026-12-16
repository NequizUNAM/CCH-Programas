/* LABORATORIOS · MAT4-U3-T08 (3.8 La función f(x) = k log_b x) · Aprendizajes 11 y 12.
   Proyección animada a los ejes (lab), parámetros k y b (lab), bosquejo guiado (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, COL = X.COL, A = X.ABC, q = X.qTex;
  var CK = A.a, CB = A.b;
  var fTex = function (k, b) { return (k === 1 ? '' : k === -1 ? '-' : C(CK, q(k)) + '\\,') + '\\log_{' + C(CB, q(b)) + '} x'; };
  var lgb = function (x, b) { return Math.log(x) / Math.log(b); };

  /* ---------- Lab: proyección ---------- */
  function labLogpr() {
    var raiz = $('#lab-logpr'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), an = null, v0;
    function dibuja(v, t) {
      var Cc = X.cart(svg, { W: 640, H: 340, x0: -1, x1: 9, y0: -6, y1: 6, step: 1, ystep: 1, lystep: 2 }); X.recorta(Cc);
      if (v.k === 0 || v.b === 1) return; var fn = function (x) { return v.k * lgb(x, v.b); };
      Cc.vline(0, { col: COL.res, w: 2 }); Cc.plot(fn, { from: 0.0005, to: 9, col: '#cbd5e1', w: 2, n: 600 });
      X.proyecta(Cc, fn, 0.0005, 9, t); X.hueco(Cc, 0, 0, COL.y);
    }
    function resumen(v) {
      if (v.k === 0 || v.b === 1) { res.innerHTML = '<p class="mb-0 lab-msg">Elige ' + M('k \\ne 0') + ' y ' + M('b \\ne 1') + '.</p>'; Util.tex(res); return; }
      res.innerHTML = '<p class="mb-1">' + M('f(x) = ' + fTex(v.k, v.b)) + '. Verde: valores de ' + M('x') + ' con imagen; morado: valores que toma ' + M('f') + '. Reproduce la animación y observa cómo la franja morada sigue creciendo hacia arriba y hacia abajo.</p><ul class="mb-0">' +
        '<li>' + M('\\text{Dom}(f) = (0,\\ \\infty)') + ': el círculo vacío indica que ' + M('x = 0') + ' no está incluido (asíntota vertical, roja).</li><li>' + M('\\text{Rango}(f) = (-\\infty,\\ \\infty)') + ': cerca de 0 los valores se van a ' + M(((v.k > 0) === (v.b > 1)) ? '-\\infty' : '\\infty') + ' y para ' + M('x') + ' grande, lentamente, a ' + M(((v.k > 0) === (v.b > 1)) ? '\\infty' : '-\\infty') + '.</li></ul>';
      Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['k', 'k', -3, 3, 0.5, 1], ['b', 'b', 0.25, 10, 0.25, 2]], function (v) { v0 = v; if (an) { an.stop(); an = null; } dibuja(v, 1); resumen(v); });
    X.abcCtl(raiz, { k: 'a', b: 'b' });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); var v = v0; an = X.anima(5000, function (t) { dibuja(v, t * t); }, function () { an = null; }); });
  }

  /* ---------- Lab: parámetros k y b ---------- */
  function labKb() {
    var raiz = $('#lab-kb'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['k', 'k', -3, 3, 0.5, 2], ['b', 'b', 0.25, 10, 0.25, 3]], function (v) {
      var k = v.k, b = v.b, Cc = X.cart(svg, { W: 640, H: 340, x0: -1, x1: 11, y0: -7, y1: 7, step: 1, ystep: 1, lystep: 2 }); X.recorta(Cc);
      if (k === 0 || b === 1) { res.innerHTML = '<p class="mb-0 lab-msg">' + (k === 0 ? 'Con ' + M('k = 0') + ' la función es la constante 0.' : 'Con ' + M('b = 1') + ' no hay logaritmo: ' + M('1^y = 1') + ' para todo ' + M('y') + '.') + '</p>'; Util.tex(res); return; }
      var fn = function (x) { return k * lgb(x, b); };
      Cc.vline(0, { col: COL.res, w: 2 });
      Cc.plot(function (x) { return lgb(x, b); }, { from: 0.001, to: 11, col: '#94a3b8', w: 2, dash: '6 5', n: 500 });
      Cc.plot(fn, { from: 0.0005, to: 11, col: COL.x, n: 600 });
      Cc.pt(1, 0, { col: '#1f2937', r: 6.5, label: '(1, 0)', dx: 8, dy: k * (b > 1 ? 1 : -1) > 0 ? 18 : -10 });
      if (b <= 11) Cc.pt(b, k, { col: CB, r: 7, label: '(' + f(b) + ', ' + f(k) + ')', dx: 10, dy: k > 0 ? -8 : 18 });
      if (1 / b <= 11 && Math.abs(k) <= 7) Cc.pt(1 / b, -k, { col: CK, r: 6, label: '(' + f(1 / b, 3) + ', ' + f(-k) + ')', dx: 10, dy: -k > 0 ? -8 : 18 });
      var crece = (k > 0) === (b > 1);
      res.innerHTML = '<p class="mb-1">' + M('f(x) = ' + fTex(k, b)) + ' (azul); en gris, ' + M('\\log_{' + q(b) + '} x') + '.</p><ul class="mb-0">' +
        '<li>Pasa por ' + M('(1,\\ 0)') + ' siempre y por ' + M('(' + C(CB, q(b)) + ',\\ ' + C(CK, q(k)) + ')') + ' porque ' + M('\\log_b b = 1') + '.</li>' +
        '<li>' + M('|k| = ' + q(Math.abs(k))) + ' estira o comprime la curva gris verticalmente' + (k < 0 ? '; con ' + M('k < 0') + ' se refleja en el eje ' + M('x') : '') + '.</li>' +
        '<li>' + (b > 1 ? M('b > 1') : M('0 < b < 1')) + ' y ' + (k > 0 ? M('k > 0') : M('k < 0')) + ': la función <b>' + (crece ? 'crece' : 'decrece') + '</b>. Asíntota ' + M('x = 0') + ' (roja).</li></ul>';
      Util.tex(res);
    });
    X.abcCtl(raiz, { k: 'a', b: 'b' });
  }

  /* ---------- EJ: bosquejo ---------- */
  function ejLogb() {
    X.ejemplo({
      raiz: '#ej-logb', id: 'MAT4-U3-T08-EJ01', propuesta: { k: '2', b: '3' },
      validar: function (v) { var o = X.nums(v, ['k', 'b']); if (!o) return 'Escribe ' + M('k') + ' y ' + M('b') + ' (b puede ser fracción, 1/2).'; if (o.k === 0) return '<b>Restricción:</b> ' + M('k \\ne 0') + '.'; if (o.b <= 0 || o.b === 1) return '<b>Restricción:</b> ' + M('b > 0') + ' y ' + M('b \\ne 1') + '.'; if (Math.abs(o.k) > 20 || o.b > 20 || o.b < 0.05) return 'Usa ' + M('|k| \\le 20') + ' y ' + M('0.05 \\le b \\le 20') + '.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['k', 'b']); o.fn = function (x) { return o.k * lgb(x, o.b); }; o.crece = (o.k > 0) === (o.b > 1); return o; },
      resumen: function (o) { return MD('f(x) = ' + fTex(o.k, o.b) + ':\\quad \\text{Dom} = (0,\\ \\infty),\\quad \\text{Rango} = \\mathbb{R}'); },
      pasos: function (o) {
        var k = q(o.k), b = q(o.b), st = [];
        st.push(['1. Dominio', 'El argumento del logaritmo debe ser positivo: ' + M('x > 0') + '. ' + M('\\text{Dom}(f) = (0,\\ \\infty)') + '.']);
        st.push(['2. Punto (1, 0)', M('f(1) = ' + k + '\\log_{' + b + '}1 = ' + k + '\\cdot 0 = 0') + ': corta al eje ' + M('x') + ' en ' + M('(1,\\ 0)') + '.']);
        st.push(['3. Punto (b, k)', M('f(' + b + ') = ' + k + '\\log_{' + b + '}' + b + ' = ' + k + '\\cdot 1 = ' + k) + ': punto ' + M('(' + b + ',\\ ' + k + ')') + '.']);
        st.push(['4. Punto (1/b, −k)', M('f\\left(' + q(1 / o.b) + '\\right) = ' + k + '\\log_{' + b + '}' + b + '^{-1} = ' + q(-o.k)) + ': punto ' + M('(' + q(1 / o.b) + ',\\ ' + q(-o.k) + ')') + '.']);
        st.push(['5. Asíntota', 'Al acercarse ' + M('x') + ' a 0 por la derecha, ' + M('|f(x)|') + ' crece sin límite: ' + M('x = 0') + ' es asíntota vertical.']);
        st.push(['6. Forma y rango', (o.b > 1 ? M('b > 1') : M('0 < b < 1')) + ' y ' + (o.k > 0 ? M('k > 0') : M('k < 0')) + ': <b>' + (o.crece ? 'crece' : 'decrece') + '</b>. Toma todos los valores reales: ' + M('\\text{Rango}(f) = (-\\infty,\\ \\infty)') + '.']);
        st.push(['7. Bosquejo', 'Une los puntos con una curva que baja (o sube) junto a la asíntota y se aplana lentamente hacia la derecha.']);
        return st;
      },
      dibujar: function (o, i, rz) {
        var n = i < 0 ? 7 : i + 1, x1 = Math.max(4, Math.max(o.b, 1 / o.b) * 1.3), yk = Math.abs(o.k) * 1.8 + 1;
        var Cc = X.cart($('svg.mx-fig', rz), { W: 640, H: 320, x0: -x1 * 0.08, x1: x1, y0: -yk, y1: yk }); X.recorta(Cc);
        if (n >= 1) Cc.seg(0, 0, x1, 0, { col: COL.y, w: 6 });
        if (n >= 5) Cc.vline(0, { col: COL.res, w: 2.4 });
        if (n >= 7) Cc.plot(o.fn, { from: 0.0005, to: x1, col: COL.x, anim: i === 6, n: 600 });
        if (n >= 2) Cc.pt(1, 0, { col: '#1f2937', r: 7, label: '(1, 0)', dx: 8, dy: o.crece ? 18 : -10 });
        if (n >= 3) Cc.pt(o.b, o.k, { col: CB, r: 7, label: '(' + f(o.b, 3) + ', ' + f(o.k, 3) + ')', dx: 10, dy: o.k > 0 ? -8 : 18 });
        if (n >= 4) Cc.pt(1 / o.b, -o.k, { col: CK, r: 7, label: '(' + f(1 / o.b, 3) + ', ' + f(-o.k, 3) + ')', dx: 10, dy: -o.k > 0 ? -8 : 18 });
      }
    });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var k = R.pick([2, 3, -1]), b = R.pick([2, 5, 10]); return X.opcion('¿Cuál es el dominio de ' + M('f(x) = ' + (k === 1 ? '' : k === -1 ? '-' : k) + X.logOp(b) + ' x') + '?', M('(0,\\ \\infty)'), [M('(-\\infty,\\ \\infty)'), M('[0,\\ \\infty)'), M('(' + b + ',\\ \\infty)')], [['Argumento positivo', 'Solo hay logaritmos de números positivos.']]); },
    function () { var k = R.pick([2, 3, 4, -2]), b = R.pick([2, 3, 5]); return { enun: 'Si ' + M('f(x) = ' + k + '\\log_{' + b + '}x') + ', ¿cuánto vale ' + M('f(' + b + ')') + '?', campos: [{ et: 'f(' + b + ')', v: k }], resp: [['log_b b = 1', M(k + '\\cdot\\log_{' + b + '}' + b + ' = ' + k + '\\cdot 1 = ' + k)]] }; },
    function () { var k = R.pick([2, 3]), b = R.pick([2, 3]), e = R.int(2, 4); return { enun: 'Si ' + M('f(x) = ' + k + '\\log_{' + b + '}x') + ', ¿cuánto vale ' + M('f(' + Math.pow(b, e) + ')') + '?', campos: [{ et: 'Valor', v: k * e }], resp: [['Potencia', M(k + '\\log_{' + b + '}' + b + '^{' + e + '} = ' + k + '\\cdot ' + e + ' = ' + k * e)]] }; },
    function () { return X.opcion('¿Qué punto está en la gráfica de cualquier función ' + M('f(x) = k\\log_b x') + '?', M('(1,\\ 0)'), [M('(0,\\ 1)'), M('(0,\\ 0)'), M('(b,\\ 1)')], [['log_b 1 = 0', M('f(1) = k\\cdot 0 = 0') + ' para toda ' + M('k') + ' y toda ' + M('b') + '.']]); },
    function () { var b = R.pick([2, 3, 10]); return X.opcion('La función ' + M('f(x) = -2\\log_{' + b + '}x') + '…', 'decrece y su rango es ℝ', ['crece y su rango es ℝ', 'decrece y su rango es (0, ∞)', 'crece y su rango es (0, ∞)'], [['Signo de k', M('b > 1') + ' haría crecer a ' + M('\\log_b x') + '; ' + M('k = -2 < 0') + ' la refleja. El rango sigue siendo todo ' + M('\\mathbb{R}') + '.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labLogpr, labKb, ejLogb, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
