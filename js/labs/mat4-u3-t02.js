/* LABORATORIOS · MAT4-U3-T02 (3.2 Funciones exponenciales: estudio analítico y gráfico) · Aprendizaje 3.
   Parámetros a y b (lab), familia bˣ animada (lab), exponencial por dos puntos (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, el = X.el, COL = X.COL, A = X.ABC;
  var q = X.qTex, ca = function (x) { return C(A.a, q(x)); }, cb = function (x) { return C(A.b, q(x)); };
  var expCol = function (a, b) { return (a === 1 ? '' : a === -1 ? '-' : ca(a) + '\\cdot ') + (/frac|\.|^-/.test(q(b)) ? '\\left(' + cb(b) + '\\right)' : cb(b)) + '^{x}'; };

  /* ---------- Lab: parámetros a y b ---------- */
  function labAb() {
    var raiz = $('#lab-ab'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['a', 'a', -4, 4, 0.5, 2], ['b', 'b', 0.25, 4, 0.25, 2]], function (v) {
      var a = v.a, b = v.b, Cc = X.cart(svg, { W: 640, H: 340, x0: -5, x1: 5, y0: -10, y1: 10, step: 1, ystep: 1, lystep: 2 }); X.recorta(Cc);
      if (a === 0 || b === 1) {
        Cc.plot(function () { return a; }, { col: COL.x });
        res.innerHTML = '<p class="mb-0 lab-msg">' + (a === 0 ? 'Con ' + M('a = 0') + ' la función vale 0 siempre: no es exponencial (' + M('a \\ne 0') + ').' : 'Con ' + M('b = 1') + ', ' + M('1^x = 1') + ' y la función es constante ' + M('y = ' + q(a)) + ': no es exponencial (' + M('b \\ne 1') + ').') + '</p>'; Util.tex(res); return;
      }
      var fn = function (x) { return a * Math.pow(b, x); };
      Cc.hline(0, { col: COL.sol, w: 2 });
      Cc.plot(function (x) { return Math.pow(b, x); }, { col: '#94a3b8', w: 2, dash: '6 5' });
      Cc.plot(fn, { col: COL.x, n: 400 });
      Cc.pt(0, a, { col: A.a, r: 7, label: '(0, ' + f(a) + ')', dx: 10, dy: a > 0 ? -8 : 18 });
      if (Math.abs(a * b) <= 10) Cc.pt(1, a * b, { col: A.b, r: 7, label: '(1, ' + f(a * b, 3) + ')', dx: 10, dy: a > 0 ? -8 : 18 });
      var crece = (a > 0) === (b > 1);
      res.innerHTML = '<p class="mb-1">' + M('f(x) = ' + expCol(a, b)) + ' (azul); en gris, ' + M(X.potTex(b, 'x')) + ' (con ' + M('a = 1') + ').</p><ul class="mb-0">' +
        '<li>Corta al eje ' + M('y') + ' en ' + M('(0,\\ ' + ca(a) + ')') + ' y pasa por ' + M('(1,\\ ' + ca(a) + '\\cdot ' + cb(b) + ') = (1,\\ ' + q(a * b) + ')') + '.</li>' +
        '<li>' + (b > 1 ? M('b > 1') + ': la base crece' : M('0 < b < 1') + ': la base decrece') + (a < 0 ? '; como ' + M('a < 0') + ', la gráfica se <b>refleja</b> en el eje ' + M('x') : '') + '. Resultado: ' + M('f') + ' <b>' + (crece ? 'crece' : 'decrece') + '</b>.</li>' +
        '<li>' + M('|a| = ' + q(Math.abs(a))) + (Math.abs(a) > 1 ? ' estira' : Math.abs(a) < 1 ? ' comprime' : ' no cambia') + ' verticalmente la gráfica gris. La asíntota es ' + M('y = 0') + ' (morada) y el rango, ' + M(a > 0 ? '(0,\\ \\infty)' : '(-\\infty,\\ 0)') + '.</li></ul>';
      Util.tex(res);
    });
    X.abcCtl(raiz, { a: 'a', b: 'b' });
  }

  /* ---------- Lab: familia bˣ ---------- */
  var FAM = [[2, COL.x, '2ˣ'], [3, COL.y, '3ˣ'], [0.5, COL.par, '(1/2)ˣ'], [1 / 3, COL.sol, '(1/3)ˣ']];
  function labFam() {
    var raiz = $('#lab-fam'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), an = null;
    function dibuja(t) {
      var Cc = X.cart(svg, { W: 640, H: 340, x0: -4, x1: 4, y0: -1, y1: 9, step: 1, ystep: 1 }); X.recorta(Cc);
      Cc.vline(0, { col: '#64748b', dash: '3 5' });
      FAM.forEach(function (F, i) {
        var s = Math.max(0, Math.min(1, t * 4 - i)); if (s <= 0) return; var x1 = -4 + 8 * s;
        Cc.plot(function (x) { return Math.pow(F[0], x); }, { from: -4, to: x1, col: F[1], n: 300 });
        if (s >= 1) { var xl = F[0] > 1 ? (F[0] === 2 ? 2.9 : 1.75) : (F[0] === 0.5 ? -2.9 : -1.75); Cc.txt(xl, Math.pow(F[0], xl), F[2], { col: F[1], dx: F[0] > 1 ? 18 : -18, dy: 4 }); }
      });
      Cc.pt(0, 1, { col: '#1f2937', r: 6.5, label: '(0, 1)', dx: 10, dy: 18 });
    }
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(6000, dibuja, function () { an = null; }); });
    dibuja(1);
    var xs = [-2, -1, 0, 1, 2], fila = function (b, c, n) { return '<tr><th>' + M(C(c, n)) + '</th>' + xs.map(function (x) { return '<td>' + M(q(Math.pow(b, x))) + '</td>'; }).join('') + '</tr>'; };
    res.innerHTML = '<div class="table-responsive"><table class="table table-sm tabla-mx text-center mb-1"><thead><tr><th>' + M('x') + '</th>' + xs.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr></thead><tbody>' +
      fila(2, COL.x, '2^x') + fila(0.5, COL.par, '\\left(\\tfrac12\\right)^x') + fila(3, COL.y, '3^x') + fila(1 / 3, COL.sol, '\\left(\\tfrac13\\right)^x') + '</tbody></table></div>' +
      '<p class="mb-0">Las filas de ' + M('2^x') + ' y ' + M('(\\tfrac12)^x') + ' tienen los mismos valores en orden inverso: ' + M('\\left(\\tfrac12\\right)^x = 2^{-x}') + ', así que sus gráficas son <b>reflejo</b> una de otra respecto al eje ' + M('y') + '. Todas valen 1 en ' + M('x = 0') + ' porque ' + M('b^0 = 1') + '.</p>';
    Util.tex(res);
  }

  /* ---------- EJ: exponencial por dos puntos ---------- */
  function ejDos() {
    X.ejemplo({
      raiz: '#ej-dos', id: 'MAT4-U3-T02-EJ01', propuesta: { x1: '0', y1: '3', x2: '2', y2: '12' },
      validar: function (v) {
        var o = X.nums(v, ['x1', 'y1', 'x2', 'y2']); if (!o) return 'Escribe los cuatro números.';
        if (o.x1 === o.x2) return '<b>Restricción:</b> ' + M('x_1 \\ne x_2') + ' (dos puntos con la misma abscisa no pueden estar en una función).';
        if (o.y1 === 0 || o.y2 === 0) return 'Una exponencial ' + M('ab^x') + ' nunca vale 0.';
        if (o.y1 * o.y2 < 0) return 'Las dos ordenadas deben tener el mismo signo (el signo lo da ' + M('a') + ').';
        if (o.y1 === o.y2) return 'Con ordenadas iguales, ' + M('b = 1') + ' y la función sería constante.';
        return null;
      },
      preparar: function (v) { var o = X.nums(v, ['x1', 'y1', 'x2', 'y2']); o.r = o.y2 / o.y1; o.dx = o.x2 - o.x1; o.b = Math.pow(o.r, 1 / o.dx); o.a = o.y1 / Math.pow(o.b, o.x1); o.fn = function (x) { return o.a * Math.pow(o.b, x); }; return o; },
      resumen: function (o) { return MD('f(x) = ' + expCol(+o.a.toFixed(6), +o.b.toFixed(6))); },
      pasos: function (o) {
        var st = [];
        st.push(['1. Plantea', 'Si ' + M('f(x) = ab^x') + ' pasa por los puntos: ' + M('\\begin{cases} ' + q(o.y1) + ' = a\\,b^{' + q(o.x1) + '} \\\\ ' + q(o.y2) + ' = a\\,b^{' + q(o.x2) + '} \\end{cases}')]);
        st.push(['2. Divide para eliminar a', M('\\dfrac{' + q(o.y2) + '}{' + q(o.y1) + '} = \\dfrac{a\\,b^{' + q(o.x2) + '}}{a\\,b^{' + q(o.x1) + '}} = b^{' + q(o.dx) + '}') + ', es decir, ' + M('b^{' + q(o.dx) + '} = ' + q(o.r)) + '.']);
        st.push(['3. Despeja b', M('b = \\left(' + q(o.r) + '\\right)^{1/' + (o.dx < 0 ? '(' + q(o.dx) + ')' : q(o.dx)) + '} = ' + cb(+o.b.toFixed(6))) + (Math.abs(o.b - Math.round(o.b * 100) / 100) > 1e-9 ? ' (aprox.)' : '') + '. ' + (o.b > 1 ? M('b > 1') : M('0 < b < 1')) + '.']);
        st.push(['4. Despeja a', M('a = \\dfrac{' + q(o.y1) + '}{b^{' + q(o.x1) + '}} = ' + ca(+o.a.toFixed(6))) + '.']);
        st.push(['5. Comprueba', MD('f(x) = ' + expCol(+o.a.toFixed(6), +o.b.toFixed(6))) + M('f(' + q(o.x1) + ') = ' + f(o.fn(o.x1), 4)) + ' y ' + M('f(' + q(o.x2) + ') = ' + f(o.fn(o.x2), 4)) + '. ✔']);
        return st;
      },
      dibujar: function (o, i, rz) {
        var xs = [o.x1, o.x2], x0 = Math.min.apply(null, xs) - 2, x1 = Math.max.apply(null, xs) + 2, ys = [o.y1, o.y2, o.fn(x0), o.fn(x1), 0], lo = Math.max(Math.min.apply(null, ys), -40), hi = Math.min(Math.max.apply(null, ys), 40), p = (hi - lo) * 0.1 || 1;
        var Cc = X.cart($('svg.mx-fig', rz), { W: 640, H: 300, x0: x0, x1: x1, y0: lo - p, y1: hi + p }); X.recorta(Cc);
        Cc.hline(0, { col: COL.sol });
        if (i < 0 || i >= 4) Cc.plot(o.fn, { col: COL.x, anim: i === 4, n: 400 });
        Cc.pt(o.x1, o.y1, { col: COL.par, r: 7, label: '(' + f(o.x1) + ', ' + f(o.y1) + ')', dx: -10, anchor: 'end' });
        Cc.pt(o.x2, o.y2, { col: COL.par, r: 7, label: '(' + f(o.x2) + ', ' + f(o.y2) + ')', dx: 10 });
        if (i < 0 || i >= 3) Cc.pt(0, o.a, { col: A.a, r: 6, label: 'a', dx: 8, dy: 16 });
      }
    });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var a = R.pick([2, 3, 4, -2, -5]); return { enun: '¿En qué punto corta la gráfica de ' + M('f(x) = ' + X.expTex(a, R.pick([2, 3, 0.5]))) + ' al eje y? Escribe la ordenada.', campos: [{ et: 'y', v: a }], resp: [['x = 0', M('b^0 = 1 \\Rightarrow f(0) = a = ' + a)]] }; },
    function () { var a = R.pick([1, 2, 3]), b = R.pick([2, 3, 4]); return { enun: 'Una exponencial pasa por ' + M('(0,\\ ' + a + ')') + ' y ' + M('(1,\\ ' + a * b + ')') + '. ¿Cuánto vale ' + M('b') + '?', campos: [{ et: 'b', v: b }], resp: [['Cociente', M('b = \\dfrac{f(1)}{f(0)} = \\dfrac{' + a * b + '}{' + a + '} = ' + b)]] }; },
    function () { var b = R.pick([2, 3, 5]); return X.opcion('La gráfica de ' + M('y = \\left(\\tfrac1' + b + '\\right)^x') + ' es el reflejo de la de ' + M('y = ' + b + '^x') + ' respecto…', 'al eje y', ['al eje x', 'a la recta y = x', 'al origen'], [['Exponentes', M('\\left(\\tfrac1' + b + '\\right)^x = ' + b + '^{-x}') + ': cambia ' + M('x') + ' por ' + M('-x') + '.']]); },
    function () { var a = R.pick([2, 3]), b = R.pick([2, 3]); return X.opcion('¿Cuál es el rango de ' + M('f(x) = -' + a + '\\cdot ' + b + '^x') + '?', M('(-\\infty,\\ 0)'), [M('(0,\\ \\infty)'), M('(-\\infty,\\ \\infty)'), M('(-\\infty,\\ -' + a + ']')], [['Signo de a', M('a < 0') + ': todos los valores son negativos y se acercan a 0 sin alcanzarlo.']]); },
    function () { var b = R.pick([2, 3]), k = R.pick([2, 3]); return { enun: 'Si ' + M('f(x) = 5\\cdot ' + b + '^x') + ', ¿cuántas veces es mayor ' + M('f(x + ' + k + ')') + ' que ' + M('f(x)') + '?', campos: [{ et: 'veces', v: Math.pow(b, k) }], resp: [['Leyes de exponentes', M('\\dfrac{5\\cdot ' + b + '^{x+' + k + '}}{5\\cdot ' + b + '^x} = ' + b + '^{' + k + '} = ' + Math.pow(b, k))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labAb, labFam, ejDos, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
