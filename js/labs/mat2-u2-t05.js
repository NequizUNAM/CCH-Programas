/* LABORATORIOS · MAT2-U2-T05 (2.5 Ceros de la función) · Aprendizaje 6.
   Parábola que sube y raíces en el plano complejo (animación), ceros e intersecciones (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, $$ = X.$$, R = X.R, C = X.C, P = X.polyTex, f = X.fmt;

  function labCeros() {
    var raiz = $('#lab-ceros'); if (!raiz) return; var svgs = $$('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), a = 1, h = 1, k = -4, an = null;
    function draw() {
      var Cc = X.cart(svgs[0], { W: 420, H: 320, x0: -4, x1: 6, y0: -6, y1: 10, step: 1, lstep: 2, lystep: 2 }), g = function (x) { return a * (x - h) * (x - h) + k; };
      Cc.plot(g, { col: X.COL.y }); Cc.pt(h, k, { col: X.COL.sol, r: 4, label: 'V' });
      var d = -k / a, rs = d >= 0 ? [h - Math.sqrt(d), h + Math.sqrt(d)] : null; if (rs) rs.forEach(function (r) { Cc.pt(r, 0, { col: X.COL.x }); });
      /* plano complejo */
      var G = X.geo(svgs[1], 320, 320), O = [160, 200], s = 40; G.seg([10, O[1]], [310, O[1]], { w: 1.5 }); G.seg([O[0], 310], [O[0], 10], { w: 1.5 }); G.txt([304, O[1] - 8], 'Re', { anchor: 'end' }); G.txt([O[0] + 8, 22], 'Im', { anchor: 'start' });
      for (var t = -3; t <= 3; t++) if (t) { G.txt([O[0] + t * s, O[1] + 16], String(t), { cls: 'mx-tick' }); G.txt([O[0] - 8, O[1] - t * s + 4], t + 'i', { cls: 'mx-tick', anchor: 'end' }); }
      var pts = rs ? rs.map(function (r) { return [r, 0]; }) : [[h, Math.sqrt(-d)], [h, -Math.sqrt(-d)]];
      pts.forEach(function (p) { G.pt([O[0] + p[0] * s, O[1] - p[1] * s], '', { col: rs ? X.COL.x : X.COL.sol, r: 7 }); });
      if (!rs) G.seg([O[0] + h * s, O[1] - pts[0][1] * s], [O[0] + h * s, O[1] - pts[1][1] * s], { col: '#94a3b8', dash: '4 4', w: 1.5 });
      var D = -4 * a * k;
      res.innerHTML = '<p class="mb-0">' + M('f(x) = (x - ' + h + ')^2 ' + X.term(k, '')) + '; ' + M('D = ' + f(D, 3)) + ': ' + (rs ? (Math.abs(d) < 1e-9 ? 'un cero doble ' + M('x = ' + h) + ' (las dos raíces se juntan).' : 'dos ceros reales ' + M('x = ' + f(rs[0], 3)) + ' y ' + M(f(rs[1], 3)) + ', sobre el eje real.') : 'sin ceros reales; las raíces ' + M(h + ' \\pm ' + f(Math.sqrt(-d), 3) + 'i') + ' salen del eje real en direcciones opuestas: son <b>conjugadas</b>, con parte real ' + M(h) + ' = abscisa del vértice.') + '</p>'; Util.tex(res);
    }
    var sl = X.sliders($('.ctl', raiz), [['k', 'Desplazamiento vertical k', -5, 5, 0.25, -4]], function (v) { if (an) an.stop(); k = v.k; draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(5000, function (t) { k = -4 + 8 * t; draw(); }); });
    $('[data-accion="reset"]', raiz).addEventListener('click', function () { if (an) an.stop(); k = -4; draw(); });
  }

  function ejCeros() {
    X.ejemplo({
      raiz: '#ej-ceros', id: 'MAT2-U2-T05-EJ01', propuesta: { a: '2', b: '-2', c: '-12' },
      validar: function (v) { if ([v.a, v.b, v.c].some(function (s) { return s.trim() === '' || !Number.isInteger(+s); })) return 'Escribe enteros.'; if (+v.a === 0) return '<b>Restricción:</b> a ≠ 0.'; if ([v.a, v.b, v.c].some(function (s) { return Math.abs(+s) > 300; })) return 'Usa números entre −300 y 300.'; return null; },
      preparar: function (v) { return X.raices(+v.a, +v.b, +v.c); },
      resumen: function (r) { return MD(r.tipo === 'complejas' ? '\\text{Sin ceros reales: } ' + C('sol', 'x = ' + r.tpm) : C('sol', r.tipo === 'doble' ? 'x = ' + r.t1 : 'x_1 = ' + r.t1 + ',\\ x_2 = ' + r.t2)); },
      pasos: function (r) {
        var a = r.a, A = a === 1 ? '' : a === -1 ? '-' : a, S = [['Ceros: resuelve f(x) = 0', MD(P(a, r.b, r.c) + ' = 0') + X.cuadABC(a, r.b, r.c)], ['Discriminante', MD(X.discABC(a, r.b, r.c, r.D, 'D'))]];
        if (r.tipo === 'complejas') { S.push(['Raíces complejas', MD(C('sol', 'x = ' + r.tpm))]); S.push(['Lectura gráfica', '<div class="tarjeta tarjeta--alerta">' + M('D < 0') + ': la parábola <b>no corta</b> al eje de las abscisas. La parte real ' + M(r.reTex) + ' es la abscisa del vértice.</div>']); return S; }
        S.push(['Raíces reales (fórmula general)', MD(C('sol', r.tipo === 'doble' ? 'x = ' + r.t1 : 'x_1 = ' + r.t1 + ',\\quad x_2 = ' + r.t2)) + (r.exacta ? '' : '<small>' + M('\\approx ' + f(r.x1, 4) + ',\\ ' + f(r.x2, 4)) + '</small>')]);
        S.push(['Intersecciones con el eje x', r.tipo === 'doble' ? M('(' + r.t1 + ',\\ 0)') + ': la gráfica toca el eje en el vértice.' : M('(' + r.t1 + ',\\ 0)') + ' y ' + M('(' + r.t2 + ',\\ 0)')]);
        var b1 = function (t) { return t === '0' ? 'x' : '\\left(x ' + (t.charAt(0) === '-' ? '+ ' + t.slice(1) : '- ' + t) + '\\right)'; };
        S.push(['Forma factorizada', MD('f(x) = ' + A + (r.tipo === 'doble' ? b1(r.t1) + '^2' : b1(r.t1) + b1(r.t2))) + (r.exacta ? '' : '<small>(con raíces irracionales).</small>')]);
        S.push(['Comprobación (Vieta)', M('x_1 + x_2 = ' + f(r.x1 + r.x2, 6) + ' = -\\tfrac{b}{a}') + ', ' + M('x_1 x_2 = ' + f(r.x1 * r.x2, 6) + ' = \\tfrac{c}{a}') + ' ✔']);
        return S;
      },
      dibujar: function (r, i, raiz) { X.parabola($('svg.mx-fig', raiz), { a: r.a, b: r.b, c: r.c, H: 280, anim: i < 0, ceros: i < 0 || i >= 2 }); }
    });
  }

  var gens = [
    function () { var p = R.int(-8, 8), q = R.int(-8, 8); if (p === q) q = p + 3; var a = R.pick([1, 2, -1]);
      return { enun: 'Encuentra los ceros de ' + M('f(x) = ' + P(a, -a * (p + q), a * p * q)) + '.', campos: [{ et: 'x₁ (mayor)', v: Math.max(p, q) }, { et: 'x₂ (menor)', v: Math.min(p, q) }], resp: [['Factoriza', M('f(x) = ' + (a === 1 ? '' : a === -1 ? '-' : a) + '(x ' + X.term(-p, '') + ')(x ' + X.term(-q, '') + ')')], ['Ceros', M(C('sol', 'x = ' + p + ',\\ x = ' + q))]] }; },
    function () { var t = R.int(0, 2), a, b, c; if (t === 1) { var r = R.int(-5, 5); a = R.pick([1, -1, 2]); b = -2 * a * r; c = a * r * r; } else { do { a = R.pick([1, -1, 2, -2]); b = R.int(-7, 7); c = R.int(-8, 8); } while (t === 0 ? b * b - 4 * a * c <= 0 : b * b - 4 * a * c >= 0); }
      var D = b * b - 4 * a * c, ans = D > 0 ? 'Dos puntos' : D === 0 ? 'Un punto (el vértice)' : 'Ningún punto';
      return X.opcion('¿En cuántos puntos corta (o toca) al eje x la gráfica de ' + M('f(x) = ' + P(a, b, c)) + '?', ans, ['Dos puntos', 'Un punto (el vértice)', 'Ningún punto'], [['Discriminante', M('D = ' + D)], ['Raíces', (function () { var rr = X.raices(a, b, c); return M('x = ' + (rr.tpm || (rr.tipo === 'doble' ? rr.t1 : rr.t1 + ',\\ ' + rr.t2))); })()]]); },
    function () { var p = R.int(-6, 6), q = R.int(-6, 6) || 2, ok = 'f(x) = (x ' + X.term(-p, '') + ')(x ' + X.term(-q, '') + ')';
      return X.opcion('Una parábola con ' + M('a = 1') + ' corta al eje x en ' + M('x = ' + p) + ' y ' + M('x = ' + q) + '. ¿Cuál es su expresión?', M(ok), [M(ok), M('f(x) = (x ' + X.term(p, '') + ')(x ' + X.term(q, '') + ')'), M('f(x) = x^2 ' + X.term(p + q, 'x') + X.term(p * q, '')), M('f(x) = (x - ' + p * q + ')^2')], [['Forma factorizada', M('a(x - x_1)(x - x_2)') + ' con ' + M('a = 1') + '.'], ['Desarrollada', M(P(1, -(p + q), p * q))]]); },
    function () { var h = R.int(-4, 4), q = R.int(1, 5); return { enun: 'Las raíces de una cuadrática son ' + M(h + ' \\pm ' + q + 'i') + '. ¿Cuál es la abscisa del vértice de su gráfica?', campos: [{ et: 'h', v: h }], resp: [['Simetría', 'La parte real de las raíces conjugadas es ' + M('-\\tfrac{b}{2a}') + ': ' + M(C('sol', 'h = ' + h)) + '.']] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labCeros, ejCeros, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
    X.abcCtl('#ej-ceros', { a: 'a', b: 'b', c: 'c' }); /* regla 9.1 */
  });
})();
