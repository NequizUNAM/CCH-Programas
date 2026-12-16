/* LABORATORIOS · MAT2-U2-T03 (2.3 Definición y elementos de la gráfica) · Aprendizajes 3 y 4.
   Representaciones sincronizadas (animación), tabulación y gráfica progresiva (EJ), elementos resaltados (lab),
   todos los elementos de una parábola (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, $$ = X.$$, R = X.R, C = X.C, P = X.polyTex, f = X.fmt;

  function labRepr() {
    var raiz = $('#lab-repr'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), tb = $('.tb', raiz), res = $('.mx-resumen', raiz), x = 3, an = null, a = 1, b = -2, c = -3, g = function (t) { return a * t * t + b * t + c; };
    function draw() {
      var Cc = X.cart(svg, { W: 640, H: 320, x0: -3.5, x1: 5.5, y0: -5, y1: 13, step: 1, ystep: 1, lystep: 2 }); Cc.plot(g, { col: X.COL.y });
      Cc.seg(x, 0, x, g(x), { col: X.COL.x, dash: '5 4', w: 1.6 }); Cc.seg(0, g(x), x, g(x), { col: X.COL.y, dash: '5 4', w: 1.6 }); Cc.pt(x, g(x), { col: X.COL.sol, label: '(' + f(x, 2) + ', ' + f(g(x), 2) + ')' });
      var xs = [-2, -1, 0, 1, 2, 3, 4]; tb.innerHTML = X.htable(['x'].concat(xs.map(function (k) { return Math.abs(k - x) < 0.26 ? '<b>' + k + '</b>' : k; })), [['f(x)'].concat(xs.map(function (k) { return { v: g(k), c: Math.abs(k - x) < 0.26 ? 'hl' : '' }; }))]);
      res.innerHTML = '<p class="mb-0"><b>Verbal:</b> «el cuadrado de un número, menos su doble, menos 3». <b>Algebraica:</b> ' + M('f(x) = x^2 - 2x - 3') + '. <b>Sustitución:</b> ' + M('f(' + f(x, 2) + ') = (' + f(x, 2) + ')^2 - 2(' + f(x, 2) + ') - 3 = ' + C('y', f(g(x), 4))) + '.</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['x', 'x', -3, 5, 0.25, 3]], function (v) { if (an) an.stop(); x = v.x; draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(4000, function (t) { x = -3 + 8 * t; draw(); }); });
    $('[data-accion="reset"]', raiz).addEventListener('click', function () { if (an) an.stop(); x = 3; draw(); });
  }

  function ejTabla() {
    X.ejemplo({
      raiz: '#ej-tabla', id: 'MAT2-U2-T03-EJ01', propuesta: { a: '1', b: '-2', c: '-3', x0: '-2', x1: '4' },
      validar: function (v) { var n = ['a', 'b', 'c', 'x0', 'x1'].map(function (k) { return +v[k]; }); if (['a', 'b', 'c', 'x0', 'x1'].some(function (k) { return v[k].trim() === '' || !Number.isInteger(+v[k]); })) return 'Escribe enteros.'; if (n[0] === 0) return '<b>Restricción:</b> a ≠ 0.'; if (n[4] <= n[3]) return 'El extremo derecho debe ser mayor.'; if (n[4] - n[3] > 8) return 'Usa a lo más 9 valores de x (x₁ − x₀ ≤ 8).'; if (n.some(function (z) { return Math.abs(z) > 50; })) return 'Usa números entre −50 y 50.'; return null; },
      preparar: function (v) { var a = +v.a, b = +v.b, c = +v.c, xs = []; for (var x = +v.x0; x <= +v.x1; x++) xs.push(x); return { a: a, b: b, c: c, xs: xs, ys: xs.map(function (x) { return a * x * x + b * x + c; }) }; },
      pasos: function (o) {
        var S = [['Expresión', MD('f(x) = ' + P(o.a, o.b, o.c)) + X.funABC(o.a, o.b, o.c)]];
        o.xs.forEach(function (x, i) { S.push(['x = ' + x, M('f(' + x + ') = ' + X.cabc('a', o.a, true) + '(' + x + ')^2 + ' + X.cabc('b', o.b, true) + '(' + x + ') + ' + X.cabc('c', o.c, true) + ' = ' + C('y', o.ys[i]))]); });
        S.push(['Tabla completa', X.htable(['x'].concat(o.xs), [['f(x)'].concat(o.ys)])]);
        S.push(['Gráfica', 'Los puntos ' + M('(x, f(x))') + ' se unen con una curva suave: una <b>parábola</b>' + (o.a > 0 ? ' que abre hacia arriba.' : ' que abre hacia abajo.')]);
        return S;
      },
      dibujar: function (o, i, raiz) {
        var pts = o.xs.map(function (x, k) { return [x, o.ys[k]]; }), Cc = X.cartAuto($('svg.mx-fig', raiz), pts, { W: 640, H: 280 }), n = i < 0 ? pts.length : Math.max(0, Math.min(pts.length, i));
        if (i < 0 || i > pts.length) { var p = Cc.plot(function (x) { return o.a * x * x + o.b * x + o.c; }, { col: X.COL.y, from: o.xs[0] - 0.3, to: o.xs[o.xs.length - 1] + 0.3 }); X.animatePath(p, 900); }
        pts.slice(0, n).forEach(function (p, k) { Cc.pt(p[0], p[1], { col: k === n - 1 && i >= 0 ? X.COL.sol : X.COL.x, label: k === n - 1 && i >= 0 ? '(' + p[0] + ', ' + p[1] + ')' : '' }); });
      }
    });
  }

  var EL = {
    vert: function (o) { return 'El <b>vértice</b> ' + M(C('sol', 'V(' + f(o.h, 3) + ',\\ ' + f(o.k, 3) + ')')) + ' es el punto ' + (o.a > 0 ? '<b>mínimo</b>' : '<b>máximo</b>') + ': ' + M('h = -\\dfrac{b}{2a} = -\\dfrac{' + f(o.b) + '}{2(' + f(o.a) + ')} = ' + f(o.h, 3)) + ', ' + M('k = f(h) = ' + f(o.k, 3)) + '.'; },
    eje: function (o) { return 'El <b>eje de simetría</b> es la recta vertical ' + M(C('par', 'x = ' + f(o.h, 3))) + ': los puntos a la misma distancia del eje están a la misma altura.'; },
    conc: function (o) { return M('a = ' + f(o.a)) + (o.a > 0 ? ' > 0: la parábola es <b>cóncava hacia arriba</b> (abre hacia arriba).' : ' < 0: la parábola es <b>cóncava hacia abajo</b> (abre hacia abajo).'); },
    oy: function (o) { return 'La <b>ordenada al origen</b> es ' + M('f(0) = c = ' + f(o.c)) + ': el punto ' + M('(0,\\ ' + f(o.c) + ')') + '.'; },
    ceros: function (o) { var D = o.b * o.b - 4 * o.a * o.c; return D < 0 ? 'No hay <b>ceros</b> reales (' + M('D = ' + f(D, 3) + ' < 0') + '): la parábola no corta al eje x.' : 'Los <b>ceros</b> son ' + M('x = ' + f((-o.b - Math.sqrt(D)) / (2 * o.a), 3)) + (D > 0 ? ' y ' + M('x = ' + f((-o.b + Math.sqrt(D)) / (2 * o.a), 3)) : ' (doble)') + '.'; },
    rango: function (o) { return '<b>Dominio:</b> ' + M('\\mathbb{R}') + '. <b>Rango:</b> ' + M(o.a > 0 ? '[' + f(o.k, 3) + ',\\ \\infty)' : '(-\\infty,\\ ' + f(o.k, 3) + ']') + '.'; }
  };
  function labElem() {
    var raiz = $('#lab-elem'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), act = { vert: true }, o = { a: -1, b: 4, c: 5 };
    function draw() {
      o.h = -o.b / (2 * o.a); o.k = o.a * o.h * o.h + o.b * o.h + o.c; var g = function (x) { return o.a * x * x + o.b * x + o.c; };
      var Cc = X.cart(svg, { W: 640, H: 320, x0: -8, x1: 8, y0: -10, y1: 10, step: 1, lstep: 2, lystep: 2 });
      if (act.rango) { Cc.rect(-8, o.a > 0 ? o.k : -10, 16, o.a > 0 ? 10 - o.k : o.k + 10, { fill: 'rgba(46,125,50,.10)' }); Cc.seg(-7.8, Math.max(-10, Math.min(10, o.k)), -7.8, o.a > 0 ? 10 : -10, { col: X.COL.y, w: 6 }); }
      if (act.eje) Cc.vline(o.h, { col: X.COL.par, w: 2.4 });
      var p = Cc.plot(g, { col: X.COL.y, w: act.conc ? 4.5 : 3 }); if (act.conc) X.animatePath(p, 900);
      if (act.vert) Cc.pt(o.h, o.k, { col: X.COL.sol, r: 7, label: 'V' });
      if (act.oy) Cc.pt(0, o.c, { col: X.COL.par, r: 6, label: '(0, ' + f(o.c) + ')' });
      if (act.ceros) { var D = o.b * o.b - 4 * o.a * o.c; if (D >= 0) [-1, 1].forEach(function (s) { Cc.pt((-o.b + s * Math.sqrt(D)) / (2 * o.a), 0, { col: X.COL.x, r: 6 }); }); }
      res.innerHTML = '<p class="mb-1">' + X.funABC(o.a, o.b, o.c) + '</p>' + (Object.keys(act).filter(function (k) { return act[k]; }).map(function (k) { return '<p class="mb-1">' + EL[k](o) + '</p>'; }).join('') || '<p class="mb-0">Activa un elemento.</p>'); Util.tex(res);
    }
    $$('.sel button', raiz).forEach(function (bt) { var k = bt.getAttribute('data-el'); bt.classList.toggle('btn-lab--sec', !act[k]); bt.setAttribute('aria-pressed', !!act[k]);
      bt.addEventListener('click', function () { act[k] = !act[k]; bt.classList.toggle('btn-lab--sec', !act[k]); bt.setAttribute('aria-pressed', act[k]); draw(); }); });
    X.sliders($('.ctl', raiz), [['a', 'a', -3, 3, 0.5, -1], ['b', 'b', -6, 6, 0.5, 4], ['c', 'c', -6, 6, 0.5, 5]], function (v) { if (v.a === 0) v.a = 0.5; o.a = v.a; o.b = v.b; o.c = v.c; draw(); });
  }

  function ejElem() {
    X.ejemplo({
      raiz: '#ej-elem', id: 'MAT2-U2-T03-EJ02', propuesta: { a: '-1', b: '4', c: '5' },
      validar: function (v) { if ([v.a, v.b, v.c].some(function (s) { return s.trim() === '' || !Number.isInteger(+s); })) return 'Escribe enteros.'; if (+v.a === 0) return '<b>Restricción:</b> a ≠ 0.'; if ([v.a, v.b, v.c].some(function (s) { return Math.abs(+s) > 200; })) return 'Usa números entre −200 y 200.'; return null; },
      preparar: function (v) { var a = +v.a, b = +v.b, c = +v.c, e = X.estandar(a, b, c); return { a: a, b: b, c: c, e: e, r: X.raices(a, b, c) }; },
      resumen: function (o) { return MD(C('sol', 'V\\left(' + Q.tex(o.e.h) + ',\\ ' + Q.tex(o.e.k) + '\\right)') + '\\quad x = ' + Q.tex(o.e.h) + '\\quad ' + (o.a > 0 ? '\\text{mínimo}' : '\\text{máximo}')); },
      pasos: function (o) {
        var hq = o.e.h, kq = o.e.k, r = o.r;
        return [['Concavidad', X.funABC(o.a, o.b, o.c) + '<br>' + M('a = ' + X.cabc('a', o.a)) + (o.a > 0 ? ' > 0: abre hacia arriba → el vértice es un <b>mínimo</b>.' : ' < 0: abre hacia abajo → el vértice es un <b>máximo</b>.')],
          ['Abscisa del vértice', MD('h = -\\dfrac{b}{2a} = -\\dfrac{' + X.cabc('b', o.b) + '}{2' + X.cabc('a', o.a, true) + '} = ' + C('x', Q.tex(hq)))],
          ['Ordenada del vértice (sustituye h)', MD('k = f\\left(' + Q.tex(hq) + '\\right) = ' + X.terms([[o.a, '\\left(' + Q.tex(hq) + '\\right)^2'], [o.b, '\\left(' + Q.tex(hq) + '\\right)'], [o.c, '']]) + ' = ' + C('y', Q.tex(kq)))],
          ['Vértice y eje de simetría', M(C('sol', 'V\\left(' + Q.tex(hq) + ',\\ ' + Q.tex(kq) + '\\right)')) + '; eje ' + M(C('par', 'x = ' + Q.tex(hq)))],
          ['Ordenada al origen', M('f(0) = c = ' + X.cabc('c', o.c)) + ' → ' + M('(0,\\ ' + o.c + ')')],
          ['Ceros', r.tipo === 'complejas' ? 'No hay ceros reales (' + M('D = ' + r.D + ' < 0') + '); raíces ' + M(r.tpm) + '.' : r.tipo === 'doble' ? 'Un cero doble: ' + M('x = ' + r.t1) + '.' : M('x_1 = ' + r.t1 + ',\\ x_2 = ' + r.t2) + (r.exacta ? '' : ' (' + M('\\approx ' + f(r.x1, 3) + ',\\ ' + f(r.x2, 3)) + ')')],
          ['Dominio y rango', 'Dominio ' + M('\\mathbb{R}') + '; rango ' + M(o.a > 0 ? '\\left[' + Q.tex(kq) + ',\\ \\infty\\right)' : '\\left(-\\infty,\\ ' + Q.tex(kq) + '\\right]')]];
      },
      dibujar: function (o, i, raiz) { var st = i < 0 ? 9 : i; X.parabola($('svg.mx-fig', raiz), { a: o.a, b: o.b, c: o.c, H: 280, anim: i < 0, vert: st >= 3, eje: st >= 3, oy: st >= 4, ceros: st >= 5 }); }
    });
  }

  var gens = [
    function () { var a = R.pick([-3, -2, -1, 1, 2, 3]), h = R.int(-5, 5), k = R.int(-8, 8), b = -2 * a * h, c = a * h * h + k;
      return { enun: 'Encuentra el vértice de ' + M('f(x) = ' + P(a, b, c)) + '.', campos: [{ et: 'h', v: h }, { et: 'k', v: k }], resp: [['Abscisa', M('h = -\\dfrac{' + b + '}{2(' + a + ')} = ' + h)], ['Ordenada', M('k = f(' + h + ') = ' + k)], ['Tipo', a > 0 ? 'Mínimo (a > 0).' : 'Máximo (a < 0).']] }; },
    function () { var a = R.pick([-2, -1, 1, 2]), b = R.int(-6, 6), c = R.int(-9, 9); return { enun: '¿En qué punto corta al eje ' + M('y') + ' la gráfica de ' + M('f(x) = ' + P(a, b, c)) + '? Da la ordenada.', campos: [{ et: 'f(0)', v: c }], resp: [['Ordenada al origen', M('f(0) = ' + c) + ' → ' + M('(0,\\ ' + c + ')')]] }; },
    function () { var a = R.pick([-3, -2, -1, 1, 2, 3]), b = R.int(-6, 6), c = R.int(-6, 6), ans = a > 0 ? 'Hacia arriba; el vértice es un mínimo' : 'Hacia abajo; el vértice es un máximo';
      return X.opcion('¿Cómo abre la parábola ' + M('y = ' + P(a, b, c)) + '?', ans, ['Hacia arriba; el vértice es un mínimo', 'Hacia abajo; el vértice es un máximo'], [['Criterio', 'Signo de ' + M('a = ' + a) + '.']]); },
    function () { var a = R.pick([-2, -1, 1, 2]), h = R.int(-4, 4), k = R.int(-6, 6), ok = a > 0 ? '[' + k + ',\\ \\infty)' : '(-\\infty,\\ ' + k + ']';
      return X.opcion('Una parábola tiene vértice ' + M('(' + h + ',\\ ' + k + ')') + ' y ' + M('a = ' + a) + '. ¿Cuál es su rango?', M(ok), [M('[' + k + ',\\ \\infty)'), M('(-\\infty,\\ ' + k + ']'), M('[' + h + ',\\ \\infty)'), M('\\mathbb{R}')], [['Criterio', 'Si ' + M('a > 0') + ' el mínimo es ' + M('k') + '; si ' + M('a < 0') + ', el máximo.']]); },
    function () { var h = R.int(-4, 6), d = R.int(1, 5); return { enun: 'Una parábola pasa por ' + M('(' + (h - d) + ',\\ 7)') + ' y ' + M('(' + (h + d) + ',\\ 7)') + '. ¿Cuál es la ecuación de su eje de simetría? Da el número.', campos: [{ et: 'x =', v: h }], resp: [['Simetría', 'Puntos a la misma altura equidistan del eje: ' + M('x = \\dfrac{' + (h - d) + ' + ' + (h + d) + '}{2} = ' + C('sol', h)) + '.']] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labRepr, ejTabla, labElem, ejElem, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
    /* regla 9.1: a, b, c con el mismo color en deslizadores y campos */
    ['#ej-tabla', '#lab-elem', '#ej-elem'].forEach(function (s) { X.abcCtl(s, { a: 'a', b: 'b', c: 'c' }); });
  });
})();
