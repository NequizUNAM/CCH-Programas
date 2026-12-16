/* LABORATORIOS · MAT4-U4-T05 (4.5 Funciones seno y coseno) · Aprendizajes 7, 8 y 9.
   Desenrollar el círculo con tabla que se llena (lab, animación), coseno como seno desplazado (lab),
   características en un intervalo (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, f = X.fmt, el = X.el, COL = X.COL;
  var PI = Math.PI, TAU = 2 * PI, MOR = '#6A1B9A', NAR = COL.par, piTex = X.piTex, piTxt = X.piTxt, SEN = X.SEN;

  /* ---------- Lab: desenrollar el círculo ---------- */
  function labDesen() {
    var raiz = $('#lab-desen'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), sel = $('#desen-fn', raiz), an = null, S, lleno = -1, cx0 = -2.3;
    function tabla(fn, n) {
      var xs = []; for (var k = 0; k <= 12; k++) xs.push(k);
      var ex = function (k) { var t = fn === 'cos' ? X.cosExacto(30 * k) : X.senExacto(30 * k); return t; };
      return X.htable([M('x')].concat(xs.map(function (k) { return M(piTex(k * PI / 6)); })),
        [[M(fn === 'cos' ? '\\cos x' : SEN + ' x')].concat(xs.map(function (k) { return k <= n ? (k === n ? { v: M(ex(k)), c: 'mx-on' } : M(ex(k))) : '·'; })),
         [M('\\approx')].concat(xs.map(function (k) { return k <= n ? f((fn === 'cos' ? Math.cos : Math.sin)(k * PI / 6), 3) : '·'; }))]);
    }
    function dibuja(x) {
      var fn = sel.value, F = X.trig(fn), c = Math.cos(x), s = Math.sin(x), y = F(x);
      var Cc = X.cart(svg, { W: 640, H: 250, x0: -3.7, x1: TAU + 0.35, y0: -1.5, y1: 1.5, step: PI / 2, ystep: 0.5, lystep: 1, eq: true, xf: function (t) { return t < -1e-9 ? '' : piTxt(t); }, yn: fn === 'cos' ? 'cos x' : 'sen x' });
      X.curva(Cc, function (t) { return cx0 + Math.cos(t); }, Math.sin, 0, TAU, { col: '#94a3b8', w: 2 });
      Cc.seg(cx0 - 1.25, 0, cx0 + 1.25, 0, { col: '#cbd5e1', w: 1.5 }); Cc.seg(cx0, -1.25, cx0, 1.25, { col: '#cbd5e1', w: 1.5 });
      X.curva(Cc, function (t) { return cx0 + 0.25 * Math.cos(t); }, function (t) { return 0.25 * Math.sin(t); }, 0, x, { col: NAR, w: 2.5 });
      Cc.seg(cx0, 0, cx0 + c, s, { col: MOR, w: 3 });
      if (fn === 'sen') { Cc.seg(cx0 + c, 0, cx0 + c, s, { col: COL.res, w: 3.5 }); Cc.seg(cx0 + c, s, x, s, { col: '#64748b', w: 1.4, dash: '5 4' }); }
      else { Cc.seg(cx0, 0, cx0 + c, 0, { col: COL.x, w: 3.5 }); Cc.seg(cx0 + c, 0, cx0 + c, s, { col: '#94a3b8', w: 1.4, dash: '4 4' }); }
      Cc.plot(F, { from: 0, to: TAU, col: '#e2e8f0', w: 2 });
      if (x > 0) Cc.plot(F, { from: 0, to: x, col: fn === 'cos' ? COL.x : COL.res, w: 3.2 });
      Cc.seg(x, 0, x, y, { col: fn === 'cos' ? COL.x : COL.res, w: 3 });
      for (var k = 0; k * PI / 6 <= x + 1e-9; k++) Cc.pt(k * PI / 6, F(k * PI / 6), { col: fn === 'cos' ? COL.x : COL.res, r: 4.5 });
      Cc.pt(cx0 + c, s, { col: MOR, r: 6 }); Cc.pt(x, y, { col: NAR, r: 6.5 });
      Cc.txt(cx0, 1.3, 'x = ' + piTxt(x, 12) + ' ≈ ' + f(x, 2), { col: NAR, cls: 'mx-tick' });
      var n = Math.floor(x / (PI / 6) + 1e-9); if (n !== lleno) { lleno = n; res.innerHTML = '<p class="mb-1">' + (fn === 'cos' ? 'Coseno: abscisa (azul) del punto del círculo.' : 'Seno: altura (roja) del punto del círculo.') + ' Cada múltiplo de ' + M('\\tfrac{\\pi}{6}') + ' agrega una columna a la tabla y un punto a la gráfica.</p>' + tabla(fn, n); Util.tex(res); }
    }
    S = X.sliders($('.ctl', raiz), [['k', 'x en múltiplos de π/12', 0, 24, 1, 8]], function (v) { if (an) { an.stop(); an = null; } lleno = -1; dibuja(v.k * PI / 12); });
    sel.addEventListener('change', function () { lleno = -1; dibuja(S.read().k * PI / 12); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); lleno = -1; an = X.anima(9000, function (t) { dibuja(TAU * t); }, function () { an = null; }); });
  }

  /* ---------- Lab: coseno = seno desplazado ---------- */
  function labCs() {
    var raiz = $('#lab-cs'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['k', 'h en múltiplos de π/12', 0, 24, 1, 2]], function (v) {
      var h = v.k * PI / 12, ok = v.k % 24 === 6;
      var Cc = X.cart(svg, { W: 640, H: 280, x0: -TAU - 0.3, x1: TAU + 0.3, y0: -1.6, y1: 1.6, step: PI / 2, ystep: 0.5, lystep: 1, xf: function (t) { return piTxt(t); } });
      Cc.plot(Math.cos, { col: COL.x, w: 3.2 }); Cc.plot(function (x) { return Math.sin(x + h); }, { col: NAR, w: 3, dash: '8 6', top: true });
      Cc.pt(0, 1, { col: COL.x, r: 5 }); Cc.pt(-h, 0, { col: NAR, r: 5 });
      Cc.txt(TAU, 1.6, 'cos x', { dy: 16, anchor: 'end', col: COL.x }); Cc.txt(TAU, 1.6, 'sen(x + h)', { dy: 34, anchor: 'end', col: NAR });
      res.innerHTML = '<p class="mb-0">' + M('h = ' + piTex(h)) + ': ' + (ok ? '<b>¡Coinciden!</b> ' + M('\\cos x = ' + SEN + '\\left(x + \\tfrac{\\pi}{2}\\right)') + ': la gráfica del coseno es la del seno recorrida ' + M('\\tfrac{\\pi}{2}') + ' a la izquierda (el máximo de ' + M(SEN) + ' en ' + M('\\tfrac{\\pi}{2}') + ' llega a ' + M('x = 0') + ').' : 'aún no coinciden. El seno empieza su ciclo (corte que sube) en ' + M('x = ' + piTex(-h)) + '; el coseno tiene su máximo en ' + M('x = 0') + '.') + '</p>';
      Util.tex(res);
    });
  }

  /* ---------- EJ: características en un intervalo ---------- */
  function lista(base, a, b) { var o = [], k0 = Math.ceil((a - base) / TAU - 1e-9), k1 = Math.floor((b - base) / TAU + 1e-9); for (var k = k0; k <= k1; k++) o.push(base + k * TAU); return o; }
  function ejProp() {
    X.ejemplo({
      raiz: '#ej-prop', id: 'MAT4-U4-T05-EJ01', propuesta: { fn: 'sen', a: '0', b: '4pi' },
      validar: function (v) { var a = X.leePi(v.a), b = X.leePi(v.b); if (!a || !b) return 'Escribe los extremos, por ejemplo 0, -2pi o 3pi/2.'; if (b.v <= a.v) return 'El extremo derecho debe ser mayor que el izquierdo.'; if (b.v - a.v > 8 * PI + 1e-9) return 'Usa un intervalo de longitud a lo más 8π.'; return null; },
      preparar: function (v) {
        var a = X.leePi(v.a).v, b = X.leePi(v.b).v, fn = v.fn, F = X.trig(fn), sen = fn !== 'cos';
        var ceros = sen ? lista(0, a, b).concat(lista(PI, a, b)) : lista(PI / 2, a, b).concat(lista(3 * PI / 2, a, b));
        ceros.sort(function (p, q) { return p - q; });
        var mx = lista(sen ? PI / 2 : 0, a, b), mn = lista(sen ? 3 * PI / 2 : PI, a, b), lo = Infinity, hi = -Infinity;
        for (var i = 0; i <= 600; i++) { var y = F(a + (b - a) * i / 600); lo = Math.min(lo, y); hi = Math.max(hi, y); }
        if (mx.length) hi = 1; if (mn.length) lo = -1;
        return { fn: fn, F: F, a: a, b: b, ceros: ceros, mx: mx, mn: mn, lo: lo, hi: hi, nom: sen ? SEN + ' x' : '\\cos x' };
      },
      resumen: function (o) { return MD('f(x) = ' + o.nom + '\\ \\text{en}\\ \\left[' + piTex(o.a) + ',\\ ' + piTex(o.b) + '\\right]:\\quad ' + o.ceros.length + '\\ \\text{ceros},\\ ' + o.mx.length + '\\ \\text{máximos},\\ ' + o.mn.length + '\\ \\text{mínimos}'); },
      pasos: function (o) {
        var L = function (xs) { return xs.length ? M(xs.map(function (x) { return piTex(x); }).join(',\\ ')) : 'ninguno en este intervalo'; }, st = [];
        st.push(['1. Dominio', 'La función está definida para todo real: ' + M('\\text{Dom} = \\mathbb{R}') + '. Aquí solo se observa ' + M('\\left[' + piTex(o.a) + ',\\ ' + piTex(o.b) + '\\right]') + '.']);
        st.push(['2. Rango', M('\\text{Rango} = [-1,\\ 1]') + ' (coordenadas de puntos del círculo unitario).' + (o.lo > -1 + 1e-9 || o.hi < 1 - 1e-9 ? ' En este intervalo corto solo toma valores de ' + M(f(o.lo, 3)) + ' a ' + M(f(o.hi, 3)) + '.' : '')]);
        st.push(['3. Ceros', (o.fn === 'cos' ? M('\\cos x = 0') + ' en ' + M('\\tfrac{\\pi}{2} + k\\pi') : M(SEN + ' x = 0') + ' en ' + M('k\\pi')) + ': ' + L(o.ceros) + '.']);
        st.push(['4. Máximos (valor 1)', (o.fn === 'cos' ? 'en ' + M('2k\\pi') : 'en ' + M('\\tfrac{\\pi}{2} + 2k\\pi')) + ': ' + L(o.mx) + '.']);
        st.push(['5. Mínimos (valor −1)', (o.fn === 'cos' ? 'en ' + M('\\pi + 2k\\pi') : 'en ' + M('\\tfrac{3\\pi}{2} + 2k\\pi')) + ': ' + L(o.mn) + '.']);
        st.push(['6. Amplitud y periodo', 'Amplitud ' + M('\\tfrac{1 - (-1)}{2} = 1') + ', línea media ' + M('y = 0') + ', periodo ' + M('2\\pi') + '. El intervalo mide ' + M(piTex(o.b - o.a)) + ': ' + M(f((o.b - o.a) / TAU, 3)) + ' ciclos.']);
        return st;
      },
      dibujar: function (o, i, rz) {
        var n = i < 0 ? 9 : i, pad = (o.b - o.a) * 0.06;
        var Cc = X.cart($('svg.mx-fig', rz), { W: 640, H: 280, x0: Math.min(0, o.a - pad), x1: Math.max(0, o.b + pad), y0: -1.6, y1: 1.6, step: PI / 2, ystep: 0.5, lystep: 1, lstep: (o.b - o.a) > 5 * PI ? PI : PI / 2, xf: function (t) { return piTxt(t); } });
        Cc.rect(o.a, -1.6, o.b - o.a, 3.2, { fill: 'rgba(46,125,50,.07)' });
        Cc.plot(o.F, { from: o.a, to: o.b, col: COL.x, w: 3.2, n: 600 });
        if (n >= 1) { Cc.hline(1, { col: COL.sol, w: 1.6 }); Cc.hline(-1, { col: COL.sol, w: 1.6 }); }
        if (n >= 2) o.ceros.forEach(function (x) { Cc.pt(x, 0, { col: COL.y, r: 6 }); });
        if (n >= 3) o.mx.forEach(function (x) { Cc.pt(x, 1, { col: COL.res, r: 6 }); });
        if (n >= 4) o.mn.forEach(function (x) { Cc.pt(x, -1, { col: MOR, r: 6 }); });
        if (n >= 5) { var x0 = o.mx.length ? o.mx[0] : o.a; if (x0 + TAU <= Cc.o.x1) { Cc.seg(x0, 1.35, x0 + TAU, 1.35, { col: NAR, w: 3, top: true }); Cc.txt(x0 + PI, 1.35, 'periodo 2π', { dy: -6, col: NAR, cls: 'mx-tick' }); } }
      }
    });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var fn = R.pick(['sen x', 'cos x']); return X.opcion('¿Cuál es el rango de ' + M('f(x) = ' + (fn === 'sen x' ? SEN + ' x' : '\\cos x')) + '?', M('[-1,\\ 1]'), [M('(-\\infty,\\ \\infty)'), M('[0,\\ 1]'), M('(-1,\\ 1)'), M('[0,\\ 2\\pi]')], [['Círculo unitario', 'Las coordenadas de un punto del círculo de radio 1 están entre −1 y 1, incluidos.']]); },
    function () { return X.opcion('¿Cuál es el periodo de ' + M('f(x) = ' + SEN + ' x') + '?', M('2\\pi'), [M('\\pi'), M('1'), M('\\tfrac{\\pi}{2}'), M('360')], [['Una vuelta', 'El punto vuelve a la misma posición después de una vuelta: ' + M('2\\pi') + ' radianes.']]); },
    function () { var k = R.pick([0, 1, 2, 3, 4, 6, 8, 9, 10, 11]), fn = R.pick(['sen', 'cos']), x = k * PI / 6, v = fn === 'cos' ? Math.cos(x) : Math.sin(x); return { enun: 'Con la tabla del seno y el coseno, ¿cuánto vale ' + M((fn === 'cos' ? '\\cos' : SEN) + '\\left(' + piTex(x) + '\\right)') + '? (puedes escribir sqrt(3)/2)', campos: [{ et: 'Valor', v: v, tol: 1e-4 }], resp: [['Valor exacto', M((fn === 'cos' ? X.cosExacto(30 * k) : X.senExacto(30 * k)))]] }; },
    function () { var n = R.pick([1, 2, 3]); return { enun: '¿Cuántos ceros tiene ' + M('f(x) = ' + SEN + ' x') + ' en el intervalo ' + M('[0,\\ ' + (2 * n) + '\\pi]') + '?', campos: [{ et: 'Ceros', v: 2 * n + 1 }], resp: [['x = kπ', 'Los ceros son ' + M('0,\\ \\pi,\\ \\ldots,\\ ' + (2 * n) + '\\pi') + ': ' + (2 * n + 1) + ' valores.']] }; },
    function () { var fn = R.pick(['sen', 'cos']); return { enun: '¿En qué valor de ' + M('x') + ' entre ' + M('0') + ' y ' + M('2\\pi') + ' alcanza ' + M(fn === 'cos' ? '\\cos x' : SEN + ' x') + ' su mínimo? (escribe con pi)', campos: [{ et: 'x', v: fn === 'cos' ? PI : 3 * PI / 2, tol: 1e-3, ph: 'ej. 3pi/2' }], resp: [['Punto más bajo', 'El punto del círculo está en ' + M(fn === 'cos' ? '(-1,\\ 0)' : '(0,\\ -1)') + ' cuando ' + M('x = ' + (fn === 'cos' ? '\\pi' : '\\tfrac{3\\pi}{2}'))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labDesen, labCs, ejProp, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
