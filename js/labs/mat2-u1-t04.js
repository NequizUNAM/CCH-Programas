/* LABORATORIOS · MAT2-U1-T04 (1.4 Discriminante y naturaleza de las soluciones) · Aprendizaje 8.
   Parábola y discriminante en vivo, naturaleza de las soluciones (EJ), valores de k para solución doble (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, P = X.polyTex;
  var ABC_COLOR = { a: '#1565C0', b: '#2E7D32', c: '#B45309' };
  var nat = function (D) { return D > 0 ? 'dos soluciones reales distintas' : D === 0 ? 'una solución real (doble)' : 'ninguna solución real (dos complejas conjugadas)'; };
  var tipoT = function (D) { return D > 0 ? 'ej' : D === 0 ? 'ctx' : 'alerta'; };

  function leyendaABC(svg, values) {
    ['a', 'b', 'c'].forEach(function (name, i) {
      X.el('text', {
        x: 32 + i * 190, y: 18, class: 'mx-lbl', fill: ABC_COLOR[name],
        text: name + ' = ' + X.fmt(values[name], 3)
      }, svg);
    });
  }

  function insigniaABC(name, value) {
    var formatted = X.fmt(value, 3);
    return '<span class="badge mx-abc-badge mx-abc-badge--' + name + '" aria-label="Coeficiente ' + name + ': ' + formatted + '">' + formatted + '</span>';
  }

  function ecuacionABC(values) {
    return '<span class="mx-abc-equation" role="group" aria-label="Ecuación con los valores de a, b y c">' +
      '<span class="mx-abc-term">' + M('(') + insigniaABC('a', values.a) + M(')\\cdot x^2') + '</span>' +
      M('+') +
      '<span class="mx-abc-term">' + M('(') + insigniaABC('b', values.b) + M(')\\cdot x') + '</span>' +
      M('+') +
      '<span class="mx-abc-term">' + M('(') + insigniaABC('c', values.c) + M(')') + '</span>' +
      M('= 0') + '</span>';
  }

  function labDisc() {
    var raiz = $('#lab-disc'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['a', 'a', -3, 3, 0.5, 1], ['b', 'b', -6, 6, 0.5, -2], ['c', 'c', -6, 6, 0.5, -3]], function (v) {
      var Cc = X.cart(svg, { W: 640, H: 360, x0: -8, x1: 8, y0: -8, y1: 8, step: 1, lstep: 2, lystep: 2 });
      if (v.a === 0) {
        Cc.plot(function (x) { return v.b * x + v.c; }, { col: '#64748b' });
        leyendaABC(svg, v);
        res.innerHTML = '<div class="tarjeta tarjeta--alerta mb-0">' + ecuacionABC(v) + '<br>Con ' + M('a = 0') + ' la ecuación es lineal: no hay discriminante.</div>';
        Util.tex(res); return;
      }
      var f = function (x) { return v.a * x * x + v.b * x + v.c; }, D = v.b * v.b - 4 * v.a * v.c, h = -v.b / (2 * v.a);
      Cc.plot(f, { col: X.COL.y }); Cc.pt(h, f(h), { col: X.COL.sol, r: 4, label: 'V' });
      if (D > 1e-12) [(-v.b - Math.sqrt(D)) / (2 * v.a), (-v.b + Math.sqrt(D)) / (2 * v.a)].forEach(function (r, i) { Cc.pt(r, 0, { col: X.COL.x, label: X.fmt(r, 2), dy: i ? 20 : -10 }); });
      else if (Math.abs(D) <= 1e-12) Cc.pt(h, 0, { col: X.COL.x, label: X.fmt(h, 2) });
      leyendaABC(svg, v);
      var Dt = X.fmt(D, 3);
      res.innerHTML = '<div class="tarjeta tarjeta--' + tipoT(Math.abs(D) < 1e-12 ? 0 : D) + ' mb-0">' + ecuacionABC(v) + ' &nbsp;·&nbsp; ' + M('D = (' + C(ABC_COLOR.b, X.fmt(v.b)) + ')^2 - 4(' + C(ABC_COLOR.a, X.fmt(v.a)) + ')(' + C(ABC_COLOR.c, X.fmt(v.c)) + ') = ' + C('par', Dt)) + '<br><b>' + nat(Math.abs(D) < 1e-12 ? 0 : D) + '</b>: la parábola ' + (D > 1e-12 ? 'corta al eje x en dos puntos.' : Math.abs(D) <= 1e-12 ? 'toca al eje x solo en su vértice.' : 'no toca al eje x.') + '</div>';
      Util.tex(res);
    });
    ['a', 'b', 'c'].forEach(function (name) {
      $('.s-' + name, raiz).closest('.mx-sl').classList.add('mx-sl--' + name);
    });
  }

  function leeABC(v) { if ([v.a, v.b, v.c].some(function (s) { return s.trim() === '' || !Number.isInteger(+s); })) return 'Escribe enteros en a, b y c.'; if (+v.a === 0) return '<b>Restricción:</b> a ≠ 0.'; if ([v.a, v.b, v.c].some(function (s) { return Math.abs(+s) > 500; })) return 'Usa coeficientes entre −500 y 500.'; return null; }
  function ejDisc() {
    X.ejemplo({
      raiz: '#ej-disc', id: 'MAT2-U1-T04-EJ01', propuesta: { a: '1', b: '-6', c: '9' }, validar: leeABC,
      preparar: function (v) { return X.raices(+v.a, +v.b, +v.c); },
      resumen: function (r) { return '<div class="tarjeta tarjeta--' + tipoT(r.D) + ' mb-0">' + ecuacionABC(r) + '<br>' + M('D = ' + C('par', r.D)) + ' → <b>' + nat(r.D) + '</b></div>'; },
      pasos: function (r) {
        var a = r.a, b = r.b, c = r.c, S = [['Identifica los coeficientes', ecuacionABC(r)],
          ['Discriminante (sustituye entre paréntesis)', MD('D = (' + C(ABC_COLOR.b, b) + ')^2 - 4(' + C(ABC_COLOR.a, a) + ')(' + C(ABC_COLOR.c, c) + ') = ' + b * b + ' ' + (4 * a * c >= 0 ? '- ' + 4 * a * c : '+ ' + (-4 * a * c)) + ' = ' + C('par', r.D))],
          ['Compara con cero', M('D ' + (r.D > 0 ? '> 0' : r.D === 0 ? '= 0' : '< 0')) + ' → <b>' + nat(r.D) + '</b>.']];
        if (r.tipo === 'dos') S.push(['Soluciones (fórmula general)', MD(C('sol', 'x_1 = ' + r.t1 + ',\\quad x_2 = ' + r.t2)) + (r.exacta ? '' : '<small>' + M('\\approx ' + X.fmt(r.x1, 4) + ',\\ ' + X.fmt(r.x2, 4)) + '</small>')]);
        if (r.tipo === 'doble') S.push(['Solución doble', MD(C('sol', 'x = -\\dfrac{b}{2a} = ' + r.t1)) + 'El trinomio es un cuadrado perfecto: ' + M(P(a, b, c) + ' = ' + X.estTex(X.estandar(a, b, c)))]);
        if (r.tipo === 'complejas') S.push(['Soluciones complejas', MD(C('sol', 'x = ' + r.tpm)) + 'Son <b>conjugadas</b>: misma parte real ' + M(r.reTex) + ', parte imaginaria con signo opuesto.']);
        S.push(['Lectura gráfica', 'La parábola ' + M('y = ' + P(a, b, c)) + (r.D > 0 ? ' corta al eje x en dos puntos.' : r.D === 0 ? ' toca al eje x en su vértice.' : ' queda toda ' + (a > 0 ? 'arriba' : 'abajo') + ' del eje x.')]);
        return S;
      },
      dibujar: function (r, i, raiz) { X.parabola($('svg.mx-fig', raiz), { a: r.a, b: r.b, c: r.c, H: 260, anim: i < 0 }); }
    });
  }

  function ejK() {
    X.ejemplo({
      raiz: '#ej-k', id: 'MAT2-U1-T04-EJ02', propuesta: { a: '1', c: '16' },
      validar: function (v) { if ([v.a, v.c].some(function (s) { return s.trim() === '' || !Number.isInteger(+s); })) return 'Escribe enteros en a y c.'; if (+v.a === 0 || +v.c === 0) return '<b>Restricción:</b> a y c deben ser distintos de 0.'; if (+v.a * +v.c < 0) return '<b>Restricción:</b> si a y c tienen signos distintos, D = k² − 4ac > 0 siempre: nunca hay solución doble.'; if (Math.abs(+v.a * +v.c) > 1e5) return 'Usa números más pequeños.'; return null; },
      preparar: function (v) { var a = +v.a, c = +v.c, s = X.sqrtS(4 * a * c); return { a: a, c: c, s: s, ent: s[1] === 1, k: s[1] === 1 ? s[0] : null }; },
      resumen: function (o) { return MD(C('sol', 'k = \\pm ' + X.raizTex(4 * o.a * o.c))); },
      pasos: function (o) {
        var S = [['Ecuación', MD((o.a === 1 ? '' : o.a === -1 ? '-' : o.a) + 'x^2 + ' + C('par', 'k') + 'x ' + X.term(o.c, '') + ' = 0')],
          ['Condición de solución doble', M('D = 0')], ['Sustituye', MD('k^2 - 4(' + o.a + ')(' + o.c + ') = 0 \\Rightarrow k^2 = ' + 4 * o.a * o.c)], ['Raíz cuadrada (±)', MD(C('sol', 'k = \\pm\\sqrt{' + 4 * o.a * o.c + '} = \\pm ' + X.raizTex(4 * o.a * o.c)))]];
        if (o.ent) S.push(['Comprobación', [o.k, -o.k].map(function (k) { var x = Q.F(-k, 2 * o.a); return 'Con ' + M('k = ' + k) + ': ' + M(P(o.a, k, o.c) + ' = 0') + ', solución doble ' + M('x = ' + Q.tex(x)); }).join('<br>')]);
        else S.push(['Observa', 'Los valores de ' + M('k') + ' son irracionales: ' + M('k \\approx \\pm ' + X.fmt(Math.sqrt(4 * o.a * o.c), 4)) + '.']);
        return S;
      }
    });
  }

  var gens = [
    function () { var t = R.int(0, 2), a, b, c; if (t === 1) { var r = R.int(-6, 6); a = R.pick([1, 2, 3]); b = -2 * a * r; c = a * r * r; } else { do { a = R.pick([1, 2, 3, -1, -2]); b = R.int(-8, 8); c = R.int(-8, 8); } while (t === 0 ? b * b - 4 * a * c <= 0 : b * b - 4 * a * c >= 0); }
      var D = b * b - 4 * a * c, ans = D > 0 ? 'Dos soluciones reales distintas' : D === 0 ? 'Una solución real (doble)' : 'Ninguna solución real';
      return X.opcion('Sin resolverla, ¿qué tipo de soluciones tiene ' + M(P(a, b, c) + ' = 0') + '?', ans, ['Dos soluciones reales distintas', 'Una solución real (doble)', 'Ninguna solución real'], [['Discriminante', M('D = (' + b + ')^2 - 4(' + a + ')(' + c + ') = ' + D)], ['Interpreta', M('D ' + (D > 0 ? '> 0' : D === 0 ? '= 0' : '< 0')) + ': ' + ans.toLowerCase() + '.']]); },
    function () { var a = R.pick([1, 2, 3, -2]), b = R.int(-9, 9), c = R.int(-9, 9), D = b * b - 4 * a * c; return { enun: 'Calcula el discriminante de ' + M(P(a, b, c) + ' = 0') + '.', campos: [{ et: 'D', v: D }], resp: [['Sustituye', M('(' + b + ')^2 - 4(' + a + ')(' + c + ') = ' + b * b + ' - (' + 4 * a * c + ') = ' + D)]] }; },
    function () { var r = R.int(2, 9), a = 1, c = r * r; return { enun: '¿Para qué valor <b>positivo</b> de ' + M('k') + ' la ecuación ' + M('x^2 + kx + ' + c + ' = 0') + ' tiene una solución doble?', campos: [{ et: 'k', v: 2 * r }], resp: [['Condición', M('k^2 - 4(1)(' + c + ') = 0 \\Rightarrow k^2 = ' + 4 * c)], ['Raíz', M('k = \\pm ' + 2 * r) + '; positivo: ' + M(C('sol', 'k = ' + 2 * r)) + ' (' + M('(x + ' + r + ')^2 = 0') + ').']] }; },
    function () { var a = R.pick([1, 2, 3]), c = R.int(1, 9); return X.opcion('Si ' + M('a = ' + a) + ' y ' + M('c = -' + c) + ', ¿qué se puede asegurar de ' + M(a + 'x^2 + bx - ' + c + ' = 0') + ' para <b>cualquier</b> ' + M('b') + '?', 'Siempre tiene dos soluciones reales', ['Siempre tiene dos soluciones reales', 'Nunca tiene soluciones reales', 'Depende de b', 'Siempre tiene solución doble'], [['Razonamiento', M('-4ac = -4(' + a + ')(-' + c + ') = ' + 4 * a * c + ' > 0') + ', y ' + M('b^2 \\ge 0') + ': ' + M('D > 0') + '.']]); },
    function () { var r = R.int(-4, 4), k = R.int(1, 6), cas = R.pick(['dos', 'una', 'ninguna']), cc = cas === 'dos' ? -k : cas === 'una' ? 0 : k, b = -2 * r, c = r * r + cc, ans = { dos: 'En dos puntos', una: 'En un punto (el vértice)', ninguna: 'No lo corta' }[cas];
      var fig = X.cartStr(function (Cc) { Cc.plot(function (x) { return x * x + b * x + c; }, { col: X.COL.y }); }, { W: 420, H: 220, x0: r - 5, x1: r + 5, y0: -8, y1: 12, step: 1, ystep: 2, lstep: 2, lystep: 4 }, 'Parábola del ejercicio');
      return X.opcion('¿En cuántos puntos corta al eje x la parábola ' + M('y = ' + P(1, b, c)) + '? ' + fig, ans, ['En dos puntos', 'En un punto (el vértice)', 'No lo corta'], [['Discriminante', M('D = (' + b + ')^2 - 4(1)(' + c + ') = ' + (b * b - 4 * c))], ['Gráfica', 'El vértice está en ' + M('(' + r + ',\\ ' + cc + ')') + '.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labDisc, ejDisc, ejK, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  });
})();
