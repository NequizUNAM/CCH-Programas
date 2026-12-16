/* LABORATORIOS · MAT4-U3-T01 (3.1 Situaciones de crecimiento o decaimiento exponencial) · Aprendizajes 1 y 2.
   Cuatro escenas animadas (lab), diferencias frente a cocientes (lab), ¿la tabla es exponencial? (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, $$ = X.$$, R = X.R, C = X.C, f = X.fmt, vt = X.vtex, el = X.el, COL = X.COL;
  var miles = function (y) { return Math.abs(y) >= 10000 ? f(y / 1000, 1) + ' mil' : f(y, 2); };

  /* ---------- Lab: cuatro escenas ---------- */
  var ESC = {
    bact: { a: 100, b: 2, N: 6, xn: 'periodos', yn: 'bacterias', paso: 1, u: 'bacterias', txt: 'Una colonia de 100 bacterias que se duplica en cada periodo (ilustrativo).' },
    int: { a: 1000, b: 1.1, N: 10, xn: 'años', yn: 'pesos', paso: 1, u: 'pesos', txt: 'Un ahorro de 1000 pesos con 10 % de interés compuesto anual (ilustrativo): cada año se multiplica por 1.1.' },
    c14: { a: 100, b: 0.5, N: 5, xn: 'semividas', yn: 'g de ¹⁴C', paso: 5730, u: 'g', txt: '100 g de carbono 14: cada 5730 años (una semivida, NOAA) queda la mitad.' },
    dep: { a: 300000, b: 0.85, N: 8, xn: 'años', yn: 'pesos', paso: 1, u: 'pesos', txt: 'Un auto de 300 000 pesos que pierde 15 % de su valor cada año (ilustrativo): se multiplica por 0.85.' }
  };
  function labEsc() {
    var raiz = $('#lab-esc'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), cual = 'bact', an = null;
    function dibuja(t) {
      var E = ESC[cual], fn = function (x) { return E.a * Math.pow(E.b, x); }, ym = Math.max(fn(0), fn(E.N)) * 1.15, k = t * (E.N + 1);
      var Cc = X.cart(svg, { W: 640, H: 320, x0: -0.6, x1: E.N + 0.8, y0: -ym * 0.06, y1: ym, step: 1, xn: E.xn, yn: E.yn, yf: miles });
      for (var i = 0; i <= E.N; i++) {
        var s = Math.max(0, Math.min(1, k - i)); if (s <= 0) continue; var y = fn(i) * X.suave(s);
        Cc.rect(i - 0.3, 0, 0.6, y, { fill: E.b > 1 ? 'rgba(21,101,192,.25)' : 'rgba(239,108,0,.25)', col: E.b > 1 ? COL.x : COL.par, w: 1.5, rx: 2 });
        if (s >= 1) Cc.txt(i, fn(i), miles(fn(i)), { dy: -8, cls: 'mx-tick', col: '#1f2937' });
        if (s >= 1 && i > 0) Cc.txt(i - 0.5, Math.max(fn(i), fn(i - 1)) + ym * 0.08, '×' + f(E.b, 2), { cls: 'mx-tick', col: COL.sol });
      }
      Cc.plot(fn, { from: 0, to: Math.min(E.N, Math.max(0, k - 1)), col: E.b > 1 ? COL.x : COL.par, w: 2.5 });
      if (cual === 'bact' && k > 0) {
        var n = Math.min(E.N, Math.floor(k - 0.001)), dots = Math.pow(2, n), gx = Cc.sx(0.9), gy = 40;
        for (var j = 0; j < Math.min(dots, 64); j++) el('circle', { cx: gx + (j % 16) * 9, cy: gy + Math.floor(j / 16) * 9, r: 3.2, fill: '#2E7D32', opacity: 0.8 }, Cc.gTop);
        el('text', { x: gx, y: gy + 46, class: 'mx-tick', text: '1 punto = 100 bacterias' }, Cc.gTop);
      }
    }
    function resumen() {
      var E = ESC[cual], xs = []; for (var i = 0; i <= E.N; i++) xs.push(i);
      res.innerHTML = '<p class="mb-1">' + E.txt + '</p><p class="mb-1">' + M('f(x) = ' + C(X.ABC.a, f(E.a)) + '\\cdot ' + X.potTex(E.b, 'x').replace(X.qTex(E.b), C(X.ABC.b, X.qTex(E.b)))) + ' con ' + M('x') + ' en ' + E.xn + (E.paso > 1 ? ' (1 semivida = ' + E.paso + ' años)' : '') + '.</p>' +
        X.tablaFx(xs, function (x) { return E.a * Math.pow(E.b, x); }, { xn: 'x', yn: 'f(x)', fy: function (y) { return f(y, 2); } }) +
        '<p class="mb-0">De un periodo al siguiente se <b>multiplica</b> por ' + M(C(X.ABC.b, X.qTex(E.b))) + ': ' + (E.b > 1 ? '<b>crecimiento</b> exponencial (' + M('b > 1') + ').' : '<b>decaimiento</b> exponencial (' + M('0 < b < 1') + '). La curva se acerca a ' + M('y = 0') + ' sin tocarla.') + '</p>';
      Util.tex(res);
    }
    $$('.sel-esc [data-e]', raiz).forEach(function (bt) { bt.addEventListener('click', function () { cual = bt.dataset.e; $$('.sel-esc [data-e]', raiz).forEach(function (o) { o.classList.toggle('btn-lab--sec', o !== bt); }); if (an) an.stop(); dibuja(1); resumen(); }); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); var E = ESC[cual]; an = X.anima(900 * (E.N + 1), dibuja, function () { an = null; }); });
    dibuja(1); resumen();
  }

  /* ---------- Lab: diferencias frente a cocientes ---------- */
  function labCmp() {
    var raiz = $('#lab-cmp'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['a', 'Valor inicial a', 1, 5, 1, 2], ['m', 'Lineal: suma m', 1, 6, 1, 3], ['b', 'Exponencial: multiplica por b', 1.5, 3, 0.5, 2]], function (v) {
      var a = v.a, m = v.m, b = v.b, L = function (x) { return a + m * x; }, E = function (x) { return a * Math.pow(b, x); }, ym = Math.max(E(5), L(5)) * 1.1;
      var Cc = X.cart(svg, { W: 640, H: 300, x0: -0.4, x1: 5.6, y0: -ym * 0.06, y1: ym, step: 1, xf: function (x) { return f(x); } }); X.recorta(Cc);
      Cc.plot(L, { from: 0, to: 5.6, col: COL.y }); Cc.plot(E, { from: 0, to: 5.6, col: COL.x });
      for (var x = 0; x <= 5; x++) { Cc.pt(x, L(x), { col: COL.y, r: 4.5 }); Cc.pt(x, E(x), { col: COL.x, r: 4.5 }); }
      Cc.txt(5.3, L(5.3), 'lineal', { col: COL.y, dy: 18 }); Cc.txt(4.6, Math.min(E(4.6), ym * 0.95), 'exponencial', { col: COL.x, anchor: 'end', dx: -8 });
      var fil = ''; for (x = 0; x <= 5; x++) fil += '<tr><td>' + x + '</td><td>' + f(L(x), 2) + '</td><td>' + (x ? M('+' + f(m)) : '') + '</td><td>' + f(E(x), 3) + '</td><td>' + (x ? M('\\times ' + f(b)) : '') + '</td><td>' + (x ? M('+' + f(E(x) - E(x - 1), 3)) : '') + '</td></tr>';
      res.innerHTML = '<div class="table-responsive"><table class="table table-sm tabla-mx text-center mb-1"><thead><tr><th>' + M('x') + '</th><th>' + M(C('y', 'a + mx')) + '</th><th>diferencia</th><th>' + M(C('x', 'a\\,b^x')) + '</th><th>cociente</th><th>diferencia (exp.)</th></tr></thead><tbody>' + fil + '</tbody></table></div>' +
        '<p class="mb-0">La lineal <b>suma</b> siempre ' + M(f(m)) + '; la exponencial <b>multiplica</b> siempre por ' + M(f(b)) + ', y sus diferencias crecen cada vez más. Por eso, aunque empiecen igual, la exponencial termina rebasando a cualquier lineal.</p>';
      Util.tex(res);
    });
  }

  /* ---------- EJ: ¿la tabla es exponencial? ---------- */
  var cte = function (arr) { var r = arr[0]; return arr.every(function (x) { return Math.abs(x - r) <= 1e-9 * Math.max(1, Math.abs(r)); }); };
  function ejTabla() {
    X.ejemplo({
      raiz: '#ej-tabla', id: 'MAT4-U3-T01-EJ01', propuesta: { ys: '3, 6, 12, 24, 48' },
      validar: function (v) { var ys = X.leeLista(v.ys); if (!ys || ys.length < 4 || ys.length > 8) return 'Escribe entre 4 y 8 números separados por comas (los valores de y para x = 0, 1, 2, …).'; if (ys.some(function (y) { return y === 0; })) return 'Con un valor 0 no se pueden calcular cocientes; una exponencial nunca vale 0.'; return null; },
      preparar: function (v) {
        var ys = X.leeLista(v.ys), d = [], q = []; for (var i = 1; i < ys.length; i++) { d.push(ys[i] - ys[i - 1]); q.push(ys[i] / ys[i - 1]); }
        var o = { ys: ys, d: d, q: q, lin: cte(d), exp: cte(q) && q[0] > 0 && Math.abs(q[0] - 1) > 1e-12 };
        o.fn = o.exp ? function (x) { return ys[0] * Math.pow(q[0], x); } : o.lin ? function (x) { return ys[0] + d[0] * x; } : null; return o;
      },
      resumen: function (o) { return o.exp ? MD('\\text{Exponencial: } f(x) = ' + X.expTex(o.ys[0], o.q[0])) : o.lin ? MD('\\text{Lineal: } f(x) = ' + X.terms([[o.d[0], 'x'], [o.ys[0], '']])) : '<p class="text-center mb-0">Ni lineal ni exponencial.</p>'; },
      pasos: function (o) {
        var n = o.ys.length, st = [], fila = function (arr, pre) { return arr.map(function (x) { return '<td>' + M(pre + X.qTex(x)) + '</td>'; }).join(''); };
        st.push(['1. Diferencias', '<div class="table-responsive"><table class="table table-sm tabla-mx text-center mb-1"><tbody><tr><th>' + M('y') + '</th>' + fila(o.ys, '') + '</tr><tr><th>' + M('y_{k+1} - y_k') + '</th>' + fila(o.d, '') + '</tr></tbody></table></div>' + (o.lin ? 'Son <b>constantes</b>: variación lineal.' : 'No son constantes: no es lineal.')]);
        st.push(['2. Cocientes', '<div class="table-responsive"><table class="table table-sm tabla-mx text-center mb-1"><tbody><tr><th>' + M('y_{k+1} / y_k') + '</th>' + fila(o.q, '') + '</tr></tbody></table></div>' + (o.exp ? 'Son <b>constantes</b> e iguales a ' + M(C(X.ABC.b, X.qTex(o.q[0]))) + ': variación exponencial.' : cte(o.q) && o.q[0] < 0 ? 'Son constantes pero negativos: los signos alternan, no es una exponencial ' + M('ab^x') + ' con ' + M('b > 0') + '.' : 'No son constantes: no es exponencial.')]);
        if (o.exp) st.push(['3. Parámetros', M('a = f(0) = ' + C(X.ABC.a, X.qTex(o.ys[0]))) + ' y ' + M('b = ' + C(X.ABC.b, X.qTex(o.q[0]))) + '. ' + (o.q[0] > 1 ? 'Como ' + M('b > 1') + ', es <b>crecimiento</b>.' : 'Como ' + M('0 < b < 1') + ', es <b>decaimiento</b>.') + MD('f(x) = ' + X.expTex(o.ys[0], o.q[0]))]);
        else if (o.lin) st.push(['3. Parámetros', 'Ordenada al origen ' + M(X.qTex(o.ys[0])) + ' y pendiente ' + M(X.qTex(o.d[0])) + ': ' + M('f(x) = ' + X.terms([[o.d[0], 'x'], [o.ys[0], '']])) + '.']);
        else st.push(['3. Conclusión', 'Ni diferencias ni cocientes constantes: otro tipo de función (por ejemplo, cuadrática si las <b>segundas</b> diferencias son constantes).']);
        if (o.fn) st.push(['4. Predice', 'Siguiente valor: ' + M('f(' + n + ') = ' + X.qTex(o.fn(n))) + '.']);
        return st;
      },
      dibujar: function (o, i, rz) {
        var n = o.ys.length, ys = o.ys.concat(o.fn ? [o.fn(n)] : []), lo = Math.min(0, Math.min.apply(null, ys)), hi = Math.max(0, Math.max.apply(null, ys)), pad = (hi - lo) * 0.12 || 1;
        var Cc = X.cart($('svg.mx-fig', rz), { W: 640, H: 300, x0: -0.6, x1: n + 0.6, y0: lo - pad, y1: hi + pad, step: 1, yf: miles }); X.recorta(Cc);
        if (o.fn && (i < 0 || i >= 2)) Cc.plot(o.fn, { from: -0.5, to: n + 0.5, col: o.exp ? COL.x : COL.y, anim: i === 2 });
        o.ys.forEach(function (y, k) { Cc.pt(k, y, { col: COL.sol, r: 6 }); });
        if (o.fn && (i < 0 || i >= 3)) Cc.pt(n, o.fn(n), { col: COL.par, r: 7, label: 'f(' + n + ')', dx: 10 });
      }
    });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var a = R.pick([2, 3, 5, -2]), b = R.pick([2, 3, 0.5, 0.25, 1.5]); var crece = (a > 0) === (b > 1); return X.opcion('La función ' + M('f(x) = ' + X.expTex(a, b)) + ', al aumentar ' + M('x') + '…', crece ? 'crece' : 'decrece', [crece ? 'decrece' : 'crece', 'es constante', 'es lineal'], [['Signos', M('b ' + (b > 1 ? '> 1' : '< 1')) + ' y ' + M('a ' + (a > 0 ? '> 0' : '< 0')) + (a < 0 ? ' (reflejada en el eje x)' : '') + '.']]); },
    function () { var a = R.pick([2, 3, 4, 5]), b = R.pick([2, 3, 0.5]); return { enun: 'Una tabla con ' + M('x = 0, 1, 2') + ' tiene ' + M('y = ' + X.qTex(a) + ',\\ ' + X.qTex(a * b) + ',\\ ' + X.qTex(a * b * b)) + '. ¿Cuál es el factor ' + M('b') + '?', campos: [{ et: 'b', v: b }], resp: [['Cociente', M('\\dfrac{' + X.qTex(a * b) + '}{' + X.qTex(a) + '} = ' + X.qTex(b))]] }; },
    function () { var N = R.pick([50, 100, 200]), k = R.int(3, 6); return { enun: 'Una colonia de ' + N + ' bacterias se duplica cada hora (modelo ilustrativo). ¿Cuántas hay después de ' + k + ' horas?', campos: [{ et: 'Bacterias', v: N * Math.pow(2, k) }], resp: [['Modelo', M('N(' + k + ') = ' + N + '\\cdot 2^{' + k + '} = ' + N * Math.pow(2, k))]] }; },
    function () { var b = R.pick([2, 3]), a = R.pick([1, 2, 4]); return X.opcion('¿Qué tabla (x = 0, 1, 2, 3) corresponde a una función exponencial?', M([a, a * b, a * b * b, a * b * b * b].join(',\\ ')), [M([a, a + b, a + 2 * b, a + 3 * b].join(',\\ ')), M([0, 1, 4, 9].join(',\\ ')), M([a, a * b, a * b * b, a * b * b + a].join(',\\ '))], [['Cocientes', 'Solo en la correcta el cociente es siempre ' + M(b) + '.']]); },
    function () { var m = R.pick([40, 80, 120, 200]), k = R.pick([2, 3]); return { enun: 'Una muestra tiene ' + m + ' g de carbono 14. ¿Cuántos gramos quedan después de ' + 5730 * k + ' años (semivida 5730 años)?', campos: [{ et: 'g', v: m / Math.pow(2, k) }], resp: [['Semividas', M('\\tfrac{' + 5730 * k + '}{5730} = ' + k) + ' semividas: ' + M(m + '\\left(\\tfrac12\\right)^{' + k + '} = ' + vt(m / Math.pow(2, k)))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labEsc, labCmp, ejTabla, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
