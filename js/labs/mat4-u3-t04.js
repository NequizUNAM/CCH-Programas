/* LABORATORIOS · MAT4-U3-T04 (3.4 Función exponencial de base e) · Aprendizajes 6 y 7.
   Línea de tiempo del número e (lab), (1 + 1/n)ⁿ animado (lab), bases 2, e y 3 con a·e^(kx) (lab), interés continuo (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, COL = X.COL, A = X.ABC, q = X.qTex;

  /* ---------- Línea de tiempo (MacTutor: «The number e» y «John Napier») ---------- */
  var TL = [
    { a: 1614, t: 'Napier', h: 'Tablas de logaritmos', d: '<p class="mb-0">John Napier publica <i>Mirifici logarithmorum canonis descriptio</i>: los logaritmos convierten productos en sumas (los estudiarás en 3.6).</p>' },
    { a: 1683, t: 'J. Bernoulli', h: 'Interés compuesto continuo', d: '<p class="mb-0">Jacob Bernoulli estudia el interés compuesto y busca el límite de ' + M('\\left(1+\\tfrac1n\\right)^n') + ' cuando ' + M('n') + ' crece sin límite; muestra que está entre 2 y 3.</p>' },
    { a: 1690, t: 'Leibniz', h: 'La letra b', d: '<p class="mb-0">En una carta a Christiaan Huygens, Gottfried Leibniz representa esta constante con la letra <b>b</b>.</p>' },
    { a: 1731, t: 'Euler', h: 'La letra e', d: '<p class="mb-0">Leonhard Euler usa la letra <b>e</b> en una carta a Christian Goldbach.</p>' },
    { a: 1748, t: 'Euler', h: '<i>Introductio</i>', d: '<p class="mb-0">En <i>Introductio in analysin infinitorum</i> Euler estudia a fondo el número ' + M('e') + ' y la función exponencial.</p>' }
  ];
  function labTL() { X.lineaTiempo('#lab-tl', TL); }

  /* ---------- Lab: (1 + 1/n)ⁿ ---------- */
  var NN = [[1, 'anual'], [2, 'semestral'], [4, 'trimestral'], [12, 'mensual'], [52, 'semanal'], [365, 'diaria'], [8760, 'cada hora'], [525600, 'cada minuto'], [31536000, 'cada segundo']];
  var bern = function (n) { return Math.pow(1 + 1 / n, n); };
  function labBern() {
    var raiz = $('#lab-bern'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), an = null, ctl;
    function dibuja(k, s) {
      var Cc = X.cart(svg, { W: 640, H: 300, x0: -0.4, x1: 7.9, y0: 1.85, y1: 2.85, step: 1, ystep: 0.1, lystep: 0.2, xn: 'n', yn: '', xf: function (x) { return x === 0 ? '1' : x <= 3 ? f(Math.pow(10, x)) : '10' + '⁰¹²³⁴⁵⁶⁷⁸⁹'[x]; } });
      Cc.hline(Math.E, { col: COL.res, dash: '7 5', w: 2 }); Cc.txt(7.8, Math.E, 'e ≈ 2.71828', { col: COL.res, anchor: 'end', dy: -8 });
      var pts = NN.slice(0, k + 1).map(function (N) { return [Math.log10(N[0]), bern(N[0])]; });
      for (var i = 1; i < pts.length; i++) Cc.seg(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], { col: '#94a3b8', w: 1.5 });
      pts.forEach(function (P, i) { var last = i === pts.length - 1; Cc.pt(P[0], P[1], { col: last ? COL.sol : COL.x, r: last ? 7 * (s == null ? 1 : 0.5 + 0.5 * s) : 5 }); if (last) Cc.txt(P[0], P[1], f(P[1], 6), { col: COL.sol, dy: 22 }); });
    }
    function resumen(k) {
      var fil = NN.slice(0, k + 1).map(function (N) { return '<tr><td>' + N[1] + '</td><td>' + f(N[0]) + '</td><td>' + M('\\left(1+\\tfrac{1}{' + N[0] + '}\\right)^{' + N[0] + '}') + '</td><td>' + f(bern(N[0]), 7) + '</td></tr>'; }).join('');
      res.innerHTML = '<div class="table-responsive"><table class="table table-sm tabla-mx text-center mb-1"><thead><tr><th>Capitalización</th><th>' + M('n') + '</th><th>Expresión</th><th>Monto (pesos)</th></tr></thead><tbody>' + fil + '</tbody></table></div>' +
        '<p class="mb-0">Capitalizar más seguido aumenta el monto, pero cada vez menos: los valores se acercan a ' + M('e = 2.718\\,281\\,8\\ldots') + ' sin rebasarlo. Por eso, al capitalizar «en todo momento», 1 peso al 100 % anual se convierte en ' + M('e') + ' pesos.</p>';
      Util.tex(res);
    }
    ctl = X.sliders($('.ctl', raiz), [['k', 'Paso (1 = anual … 9 = cada segundo)', 1, 9, 1, 4]], function (v) { if (an) { an.stop(); an = null; } dibuja(v.k - 1); resumen(v.k - 1); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () {
      if (an) an.stop(); var last = -1;
      an = X.anima(7200, function (t) { var k = Math.min(8, Math.floor(t * 9)), s = t * 9 - k; dibuja(k, s); if (k !== last) { last = k; resumen(k); $('.s-k', raiz).value = k + 1; $('.v-k', raiz).textContent = k + 1; } }, function () { an = null; });
    });
  }

  /* ---------- Lab: bases 2, e, 3 y a·e^(kx) ---------- */
  function labBases() {
    var raiz = $('#lab-bases'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['a', 'a', -3, 3, 0.5, 1], ['k', 'k', -2, 2, 0.25, 1]], function (v) {
      var a = v.a, k = v.k, Cc = X.cart(svg, { W: 640, H: 320, x0: -3, x1: 3, y0: -10, y1: 10, step: 0.5, lstep: 1, ystep: 1, lystep: 2 }); X.recorta(Cc);
      Cc.hline(0, { col: COL.sol, w: 1.6 });
      Cc.plot(function (x) { return Math.pow(2, x); }, { col: COL.y, w: 2 }); Cc.plot(function (x) { return Math.pow(3, x); }, { col: COL.par, w: 2 }); Cc.plot(Math.exp, { col: COL.res, w: 2.5, dash: '7 4' });
      Cc.txt(2.3, Math.pow(2, 2.3), '2ˣ', { col: COL.y, dx: 14 }); Cc.txt(1.9, Math.pow(3, 1.9), '3ˣ', { col: COL.par, dx: -14 }); Cc.txt(2.15, Math.exp(2.15), 'eˣ', { col: COL.res, dx: 14, dy: 6 });
      var ok = a !== 0 && k !== 0;
      if (ok) { Cc.plot(function (x) { return a * Math.exp(k * x); }, { col: COL.x, w: 3.5, n: 400 }); Cc.pt(0, a, { col: A.a, r: 6.5, label: '(0, ' + f(a) + ')', dx: 10, dy: a > 0 ? -8 : 18 }); }
      Cc.pt(1, Math.E, { col: COL.res, r: 5 });
      res.innerHTML = '<p class="mb-1">En ' + M('x = 1') + ': ' + M(C(COL.y, '2^1 = 2') + ' < ' + C(COL.res, 'e^1 \\approx 2.718') + ' < ' + C(COL.par, '3^1 = 3')) + ': la curva de ' + M('e^x') + ' (roja punteada) queda entre las otras dos.</p>' +
        (ok ? '<p class="mb-0">Azul: ' + M('f(x) = ' + C(A.a, q(a)) + 'e^{' + C(A.b, q(k)) + 'x} = ' + C(A.a, q(a)) + '\\left(e^{' + q(k) + '}\\right)^x \\approx ' + q(a) + '\\cdot ' + f(Math.exp(k), 4) + '^x') + ': base ' + M('b = e^{k} \\approx ' + f(Math.exp(k), 4)) + ', así que ' + (k > 0 ? M('k > 0') + ' da base mayor que 1' : M('k < 0') + ' da base entre 0 y 1') + (a < 0 ? ' y ' + M('a < 0') + ' refleja la curva' : '') + ': <b>' + ((a > 0) === (k > 0) ? 'crece' : 'decrece') + '</b>.</p>' :
          '<p class="mb-0 lab-msg">El programa pide ' + M('a \\ne 0') + ' y ' + M('k \\ne 0') + ' (con ' + M('k = 0') + ' la función es constante).</p>');
      Util.tex(res);
    });
    X.abcCtl(raiz, { a: 'a', k: 'b' });
  }

  /* ---------- EJ: interés compuesto frente a continuo ---------- */
  var pesos = function (x) { return '\\$' + x.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/,/g, '{,}'); };
  function ejCont() {
    X.ejemplo({
      raiz: '#ej-cont', id: 'MAT4-U3-T04-EJ01', propuesta: { P: '10000', r: '8', t: '5', n: '12' },
      validar: function (v) { var o = X.nums(v, ['P', 'r', 't', 'n']); if (!o) return 'Escribe los cuatro números.'; if (o.P <= 0) return 'El capital debe ser positivo.'; if (o.r <= 0 || o.r > 100) return 'Usa una tasa entre 0 y 100 %.'; if (o.t <= 0 || o.t > 100) return 'Usa entre 0 y 100 años.'; if (!Number.isInteger(o.n) || o.n < 1 || o.n > 100000) return 'El número de capitalizaciones por año debe ser un entero positivo.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['P', 'r', 't', 'n']); o.i = o.r / 100; o.An = o.P * Math.pow(1 + o.i / o.n, o.n * o.t); o.Ac = o.P * Math.exp(o.i * o.t); return o; },
      resumen: function (o) { return MD('A_{n=' + o.n + '} = ' + pesos(o.An) + ',\\qquad A_{\\text{continuo}} = ' + pesos(o.Ac)); },
      pasos: function (o) {
        var st = [], P = f(o.P), r = f(o.i, 6), t = f(o.t);
        st.push(['1. Datos', M('P = ' + P) + ', ' + M('r = ' + f(o.r) + '\\% = ' + r) + ', ' + M('t = ' + t) + ' años, ' + M('n = ' + o.n) + ' capitalizaciones al año.']);
        st.push(['2. Compuesto n veces', M('A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt} = ' + P + '\\left(1 + \\dfrac{' + r + '}{' + o.n + '}\\right)^{' + o.n + '\\cdot ' + t + '} = ' + C('x', pesos(o.An)))]);
        st.push(['3. Continuo', M('A = Pe^{rt} = ' + P + '\\,e^{' + r + '\\cdot ' + t + '} = ' + P + '\\,e^{' + f(o.i * o.t, 6) + '} = ' + C('sol', pesos(o.Ac)))]);
        var ns = [1, 4, 12, 365];
        st.push(['4. Compara', '<div class="table-responsive"><table class="table table-sm tabla-mx text-center mb-1"><thead><tr><th>' + M('n') + '</th>' + ns.map(function (n) { return '<th>' + n + '</th>'; }).join('') + '<th>continuo</th></tr></thead><tbody><tr><th>' + M('A') + '</th>' + ns.map(function (n) { return '<td>' + M(pesos(o.P * Math.pow(1 + o.i / n, n * o.t))) + '</td>'; }).join('') + '<td>' + M(pesos(o.Ac)) + '</td></tr></tbody></table></div>' +
          'El interés continuo es el máximo posible con esa tasa: la diferencia con ' + M('n = ' + o.n) + ' es de ' + M(pesos(o.Ac - o.An)) + '.']);
        return st;
      },
      dibujar: function (o, i, rz) {
        var Cc = X.cart($('svg.mx-fig', rz), { W: 640, H: 300, x0: -o.t * 0.05, x1: o.t * 1.05, y0: 0, y1: o.Ac * 1.12, xn: 't (años)', yn: 'A', yf: function (y) { return y >= 10000 ? f(y / 1000) + ' mil' : f(y); } }); X.recorta(Cc);
        Cc.hline(o.P, { col: '#94a3b8' });
        if (i < 0 || i >= 1) Cc.plot(function (s) { return o.P * Math.pow(1 + o.i / o.n, Math.floor(o.n * s + 1e-9)); }, { from: 0, to: o.t, col: COL.x, n: Math.min(2000, Math.max(300, o.n * o.t * 4)), anim: i === 1 });
        if (i < 0 || i >= 2) Cc.plot(function (s) { return o.P * Math.exp(o.i * s); }, { from: 0, to: o.t, col: COL.sol, dash: '7 4', anim: i === 2 });
        if (i < 0 || i >= 3) { Cc.pt(o.t, o.An, { col: COL.x, r: 6, label: 'n = ' + o.n, anchor: 'end', dx: -10, dy: 16 }); Cc.pt(o.t, o.Ac, { col: COL.sol, r: 6, label: 'continuo', anchor: 'end', dx: -10 }); }
      }
    });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var n = R.pick([10, 100, 1000]); return { enun: 'Calcula ' + M('\\left(1 + \\tfrac{1}{' + n + '}\\right)^{' + n + '}') + ' con calculadora (4 decimales).', campos: [{ et: 'Valor', v: +bern(n).toFixed(4), tol: 0.00011 }], resp: [['Calculadora', M('\\left(1 + \\tfrac{1}{' + n + '}\\right)^{' + n + '} \\approx ' + f(bern(n), 4)) + '; al crecer ' + M('n') + ' se acerca a ' + M('e \\approx 2.7183') + '.']] }; },
    function () { var P = R.pick([1000, 5000, 20000]), r = R.pick([0.04, 0.05, 0.06]), t = R.pick([5, 10]); var A0 = P * Math.exp(r * t); return { enun: 'Se invierten ' + P + ' pesos al ' + r * 100 + ' % anual con capitalización continua. ¿Cuánto hay después de ' + t + ' años? (2 decimales)', campos: [{ et: 'A', v: +A0.toFixed(2), tol: 0.011 }], resp: [['Pe^{rt}', M('A = ' + P + 'e^{' + r + '\\cdot ' + t + '} = ' + P + 'e^{' + f(r * t) + '} \\approx ' + f(A0, 2))]] }; },
    function () { var k = R.pick([-0.5, -1, -2]); return X.opcion('La función ' + M('f(x) = 4e^{' + k + 'x}') + '…', 'decrece', ['crece', 'es constante', 'no está definida para x < 0'], [['Signo de k', M('k = ' + k + ' < 0') + ': ' + M('e^{' + k + '} \\approx ' + f(Math.exp(k), 3)) + ' está entre 0 y 1.']]); },
    function () { return X.opcion('¿Entre qué valores está ' + M('e^2') + '?', M('4 < e^2 < 9'), [M('2 < e^2 < 3'), M('9 < e^2 < 27'), M('1 < e^2 < 2')], [['Bases', M('2 < e < 3 \\Rightarrow 2^2 < e^2 < 3^2') + '; de hecho ' + M('e^2 \\approx 7.389') + '.']]); },
    function () { var a = R.pick([3, 5, -2]), k = R.pick([0.5, 2, -1]); return { enun: '¿En qué punto corta al eje y la gráfica de ' + M('f(x) = ' + a + 'e^{' + k + 'x}') + '? Escribe la ordenada.', campos: [{ et: 'y', v: a }], resp: [['x = 0', M('e^{0} = 1 \\Rightarrow f(0) = ' + a)]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labTL, labBern, labBases, ejCont, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
