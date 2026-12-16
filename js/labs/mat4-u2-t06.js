/* LABORATORIOS · MAT4-U2-T06 (2.6 Elementos de las funciones con radicales) · Aprendizajes 8 y 9.
   Del radicando a la raíz con transformación animada (lab), elementos y bosquejo de √(ax+b) y √(ax²+bx+c) (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, $$ = X.$$, R = X.R, C = X.C, Q = X.Q, f = X.fmt, vt = X.vtex, el = X.el, COL = X.COL;
  var AB = function (k, t) { return C(X.ABC[k], t); };

  /* √ de una fracción [n, d] ≥ 0, exacta si se puede */
  function raizQ(Fr) { var n = Fr[0], d = Fr[1], sn = Math.round(Math.sqrt(n)), sd = Math.round(Math.sqrt(d)); if (sn * sn === n && sd * sd === d) return Q.tex(Q.F(sn, sd)); return '\\sqrt{' + Q.tex(Fr) + '}'; }

  /* Elementos de f(x) = √g(x), g lineal (tipo 'l') o cuadrática ('q') con coeficientes enteros */
  function radInfo(tipo, a, b, c) {
    var o = { tipo: tipo, a: a, b: b, c: c }, I = '\\infty';
    if (tipo === 'l') {
      o.g = function (x) { return a * x + b; }; o.gTex = X.terms([[a, 'x'], [b, '']]);
      var z = -b / a, zt = Q.tex(Q.F(-b, a)); o.zeros = [z]; o.zerosTex = [zt];
      o.ints = a > 0 ? [[z, Infinity]] : [[-Infinity, z]]; o.domTex = a > 0 ? '[' + zt + ',\\ ' + I + ')' : '(-' + I + ',\\ ' + zt + ']';
      o.rango = [0, Infinity]; o.rangoTex = '[0,\\ ' + I + ')'; o.ancla = z;
    } else {
      o.g = function (x) { return (a * x + b) * x + c; }; o.gTex = X.polTex([a, b, c]);
      var D = b * b - 4 * a * c, Rr = X.raicesReales([a, b, c]), kF = Q.F(-D, 4 * a), k = -D / (4 * a), xv = -b / (2 * a);
      o.D = D; o.k = k; o.kF = kF; o.xv = xv; o.ancla = xv;
      if (D < 0) { o.zeros = []; o.zerosTex = []; }
      else if (D === 0) { o.zeros = [xv]; o.zerosTex = [Rr.tex[0]]; }
      else { o.zeros = Rr.xs; o.zerosTex = Rr.tex; }
      if (a > 0) {
        if (D <= 0) { o.ints = [[-Infinity, Infinity]]; o.domTex = '\\mathbb{R}'; }
        else { o.ints = [[-Infinity, o.zeros[0]], [o.zeros[1], Infinity]]; o.domTex = '(-' + I + ',\\ ' + o.zerosTex[0] + '] \\cup [' + o.zerosTex[1] + ',\\ ' + I + ')'; }
        o.rango = [D < 0 ? Math.sqrt(k) : 0, Infinity]; o.rangoTex = '[' + (D < 0 ? raizQ(kF) : '0') + ',\\ ' + I + ')';
      } else {
        if (D < 0) { o.ints = []; o.domTex = '\\varnothing'; o.vacio = true; o.rango = null; o.rangoTex = '\\varnothing'; }
        else if (D === 0) { o.ints = [[xv, xv]]; o.domTex = '\\{' + o.zerosTex[0] + '\\}'; o.rango = [0, 0]; o.rangoTex = '\\{0\\}'; o.punto = true; }
        else { o.ints = [[o.zeros[0], o.zeros[1]]]; o.domTex = '[' + o.zerosTex[0] + ',\\ ' + o.zerosTex[1] + ']'; o.rango = [0, Math.sqrt(k)]; o.rangoTex = '[0,\\ ' + raizQ(kF) + ']'; }
      }
    }
    o.enDom = function (x) { return o.ints.some(function (J) { return x >= J[0] - 1e-12 && x <= J[1] + 1e-12; }); };
    o.fn = function (x) { var g = o.g(x); return g < 0 ? (g > -1e-12 ? 0 : NaN) : Math.sqrt(g); };
    o.yint = o.enDom(0) ? Math.sqrt(Math.max(0, c0(o))) : null; o.yintTex = o.yint === null ? null : raizQ([Math.max(0, c0(o)), 1]);
    return o;
  }
  function c0(o) { return o.tipo === 'l' ? o.b : o.c; }
  var fTex = function (o) { return 'f(x) = \\sqrt{' + o.gTex + '}'; };
  var abcEq = function (o, pre) { return o.tipo === 'l' ? X.linABC(o.a, o.b, pre || 'g(x) =') : X.funABC(o.a, o.b, o.c, pre || 'g(x) ='); };

  /* Dibujo. nivel: 0 radicando, 1 ceros, 2 dominio, 3 ordenada al origen, 4 rango, 5 puntos de la tabla, 6 curva. t: transformación g → √g */
  function radDibuja(svg, o, nivel, op) {
    op = op || {}; var w = op.w || { x0: -8, x1: 8, y0: -6, y1: 8 }, t = op.t == null ? 1 : op.t;
    var Cc = X.cart(svg, Object.assign({ W: 640, H: +(svg.getAttribute('viewBox') || '0 0 640 320').split(' ')[3] || 320, step: 1, ystep: 1, lstep: 2, lystep: 2 }, w)); X.recorta(Cc);
    var segs = [], prev = w.x0;
    o.ints.forEach(function (J) { var lo = Math.max(J[0], w.x0), hi = Math.min(J[1], w.x1); if (lo > prev) segs.push([prev, lo]); prev = Math.max(prev, hi); });
    if (prev < w.x1) segs.push([prev, w.x1]);
    if (nivel >= 2) segs.forEach(function (S) { if (S[1] - S[0] > 1e-9) Cc.rect(S[0], w.y0, S[1] - S[0], w.y1 - w.y0, { fill: 'rgba(198,40,40,.07)' }); });
    Cc.plot(o.g, { col: COL.par, w: 2.2, dash: '6 5' });
    if (nivel >= 1) o.zeros.forEach(function (z) { Cc.pt(z, 0, { col: COL.res, r: 6.5 }); });
    if (nivel >= 2) o.ints.forEach(function (J) { var lo = Math.max(J[0], w.x0), hi = Math.min(J[1], w.x1); if (hi >= lo) { Cc.seg(lo, 0, hi, 0, { col: COL.y, w: 7, top: false }); if (o.punto) Cc.pt(lo, 0, { col: COL.y, r: 7 }); } });
    if (nivel >= 3 && o.yint !== null && o.yint <= w.y1) Cc.pt(0, o.yint, { col: COL.x, r: 6, label: '(0, ' + f(o.yint, 2) + ')', dx: 10, dy: o.yint > w.y1 * 0.7 ? 20 : -8 });
    if (nivel >= 4 && o.rango) { var r1 = Math.min(o.rango[1], w.y1); var xr = w.x0 > 0 || w.x1 < 0 ? w.x0 + 0.15 : 0; Cc.seg(xr, o.rango[0], xr, r1, { col: COL.sol, w: 7, top: true }); }
    if (nivel >= 5 && op.tabla) op.tabla.forEach(function (x) { var y = o.fn(x); if (isFinite(y) && y <= w.y1) Cc.pt(x, y, { col: COL.x, r: 5 }); });
    if (nivel >= 6) {
      var mez = function (x) { var g = o.g(x); if (g < -1e-12) return NaN; g = Math.max(0, g); return (1 - t) * g + t * Math.sqrt(g); };
      o.ints.forEach(function (J) { var lo = Math.max(J[0], w.x0), hi = Math.min(J[1], w.x1); if (hi > lo) Cc.plot(mez, { from: lo, to: hi, col: COL.x, w: 3.5, n: 400, anim: op.anim }); });
    }
    return Cc;
  }
  function ventana(o, H) {
    var cx = Math.round(o.ancla), x0 = cx - 8, x1 = cx + 8, ym = 2;
    for (var x = x0; x <= x1; x += 0.25) { var y = o.fn(x); if (isFinite(y)) ym = Math.max(ym, y); }
    var y1 = Math.min(10, Math.ceil(ym + 1)); return { x0: x0, x1: x1, y0: -Math.max(3, Math.round(y1 * 0.5)), y1: y1 };
  }

  /* ---------- Lab: del radicando a la raíz ---------- */
  function labRad() {
    var raiz = $('#lab-rad'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), box = $('.ctl', raiz), sel = $('#rad-tipo', raiz) || $('select[name="tipo"]', raiz), an = null, o = null;
    var DEF = { q: [['a', 'a', -2, 2, 1, 1], ['b', 'b', -6, 6, 1, 0], ['c', 'c', -9, 9, 1, -4]], l: [['a', 'a', -3, 3, 1, 1], ['b', 'b', -6, 6, 1, 3]] };
    function resumen() {
      if (!o) return;
      res.innerHTML = '<p class="mb-1">' + abcEq(o) + ' (naranja punteada) y ' + M(fTex(o)) + ' (azul).</p><ul class="mb-0">' +
        '<li><b>Dominio</b> (verde): donde el radicando es ' + M('\\ge 0') + ': ' + M(o.domTex) + '. En las franjas rojas ' + M('g(x) < 0') + ' y la raíz no existe en los reales.</li>' +
        '<li><b>Ceros</b> (rojos): ' + (o.zeros.length ? M('x = ' + o.zerosTex.filter(function (t, i, A) { return A.indexOf(t) === i; }).join(',\\ ')) : 'no hay (el radicando nunca vale 0)') + '.</li>' +
        '<li><b>Rango</b>: ' + M(o.rangoTex) + '. La raíz «aplana» los valores grandes (' + M('\\sqrt{9} = 3') + ') y levanta los que están entre 0 y 1 (' + M('\\sqrt{0.25} = 0.5') + ').</li></ul>';
      Util.tex(res);
    }
    function montar() {
      var tipo = sel ? sel.value : 'q';
      X.sliders(box, DEF[tipo], function (v) {
        if (an) { an.stop(); an = null; }
        if (v.a === 0) { X.clear(svg); res.innerHTML = '<p class="mb-0 lab-msg">Con ' + M('a = 0') + ' el radicando ya no es ' + (tipo === 'l' ? 'lineal' : 'cuadrático') + '; mueve ' + M('a') + '.</p>'; Util.tex(res); o = null; return; }
        o = radInfo(tipo, v.a, v.b, tipo === 'q' ? v.c : 0); radDibuja(svg, o, 6); resumen();
      });
      X.abcCtl(raiz, { a: 'a', b: 'b', c: 'c' });
    }
    if (sel) sel.addEventListener('change', montar);
    montar();
    $('[data-accion="play"]', raiz).addEventListener('click', function () {
      if (!o) return; if (an) an.stop();
      an = X.anima(2600, function (t) { radDibuja(svg, o, 6, { t: X.suave(t) }); }, function () { an = null; });
    });
  }

  /* ---------- EJ: elementos y gráfica ---------- */
  function leeE(s) { var x = X.parseNum(s); return x === null || !Number.isInteger(x) || Math.abs(x) > 30 ? null : x; }
  function tablaXs(o) {
    var xs = [], cand = [];
    o.ints.forEach(function (J) {
      if (J[0] === J[1]) { cand.push(J[0]); return; }
      var lo = isFinite(J[0]) ? J[0] : J[1] - 6, hi = isFinite(J[1]) ? J[1] : J[0] + 6;
      if (!isFinite(lo)) { lo = o.ancla - 4; hi = o.ancla + 4; }
      var n = J === o.ints[0] && o.ints.length > 1 ? 2 : 4; for (var i = 0; i <= n; i++) cand.push(lo + (hi - lo) * i / n);
    });
    cand.forEach(function (x) { x = Math.round(x * 4) / 4; if (o.enDom(x) && xs.indexOf(x) < 0) xs.push(x); });
    return xs.sort(function (p, q) { return p - q; }).slice(0, 7);
  }
  function ejElrad() {
    var raiz = $('#ej-elrad');
    X.ejemplo({
      raiz: raiz, id: 'MAT4-U2-T06-EJ01', propuesta: { tipo: 'q', a: '-1', b: '2', c: '8' },
      validar: function (v) {
        var a = leeE(v.a), b = leeE(v.b), c = v.tipo === 'l' ? 0 : leeE(v.c);
        if (a === null || b === null || c === null) return 'Escribe coeficientes <b>enteros</b> entre −30 y 30.';
        if (a === 0) return '<b>Restricción:</b> ' + M('a \\ne 0') + ' (si no, el radicando no es ' + (v.tipo === 'l' ? 'lineal' : 'cuadrático') + ').';
        return null;
      },
      preparar: function (v) { var o = radInfo(v.tipo === 'l' ? 'l' : 'q', leeE(v.a), leeE(v.b), v.tipo === 'l' ? 0 : leeE(v.c)); o.w = ventana(o); o.tabla = tablaXs(o); return o; },
      abc: function (o) { return abcEq(o); },
      resumen: function (o) { return MD(fTex(o) + ':\\quad \\text{Dom} = ' + o.domTex + ',\\quad \\text{Rango} = ' + o.rangoTex); },
      pasos: function (o) {
        var st = [], a = o.a, b = o.b, c = o.c;
        st.push(['1. Condición', 'La raíz cuadrada existe en los reales solo si el radicando es no negativo: ' + M(o.gTex + ' \\ge 0') + '.']);
        if (o.tipo === 'l') st.push(['2. Resuelve g(x) = 0', M(AB('a', vt(a)) + 'x ' + (b < 0 ? '-' : '+') + ' ' + AB('b', vt(Math.abs(b))) + ' = 0 \\Rightarrow x = \\dfrac{-(' + AB('b', vt(b)) + ')}{' + AB('a', vt(a)) + '} = ' + o.zerosTex[0])]);
        else st.push(['2. Resuelve g(x) = 0', M('\\Delta = ' + AB('b', X.pvp(b)) + '^2 - 4(' + AB('a', vt(a)) + ')(' + AB('c', vt(c)) + ') = ' + o.D) + '. ' + (o.D < 0 ? 'Como ' + M('\\Delta < 0') + ', el radicando no tiene raíces reales.' : M('x = \\dfrac{-(' + AB('b', vt(b)) + ') \\pm \\sqrt{' + o.D + '}}{2(' + AB('a', vt(a)) + ')}') + ': ' + M(o.D === 0 ? 'x = ' + o.zerosTex[0] + '\\ (\\text{doble})' : 'x_1 = ' + o.zerosTex[0] + ',\\ x_2 = ' + o.zerosTex[1]))]);
        var sig;
        if (o.tipo === 'l') sig = 'Es una recta con pendiente ' + (a > 0 ? 'positiva: vale ' + M('\\ge 0') + ' a la <b>derecha</b>' : 'negativa: vale ' + M('\\ge 0') + ' a la <b>izquierda</b>') + ' de su cero.';
        else if (a > 0) sig = 'Parábola que abre hacia arriba (' + M('a > 0') + '): ' + (o.D < 0 ? 'queda toda arriba del eje, siempre positiva.' : o.D === 0 ? 'solo toca el eje en el vértice.' : 'es ' + M('\\ge 0') + ' <b>fuera</b> de sus raíces.');
        else sig = 'Parábola que abre hacia abajo (' + M('a < 0') + '): ' + (o.D < 0 ? 'queda toda debajo del eje: <b>no hay ningún</b> ' + M('x') + ' con radicando ' + M('\\ge 0') + '.' : o.D === 0 ? 'solo vale 0 en el vértice; en los demás puntos es negativa.' : 'es ' + M('\\ge 0') + ' <b>entre</b> sus raíces.');
        st.push(['3. Dominio', sig + MD('\\text{Dom}(f) = ' + o.domTex)]);
        st.push(['4. Ceros e intersección con y', (o.zeros.length ? 'Ceros de ' + M('f') + ': los del radicando, ' + M('x = ' + o.zerosTex.filter(function (t, i, A) { return A.indexOf(t) === i; }).join(',\\ ')) + '. ' : 'No tiene ceros. ') +
          (o.vacio ? '' : o.yint === null ? M('x = 0') + ' no está en el dominio: no corta al eje ' + M('y') + '.' : M('f(0) = \\sqrt{' + vt(c0(o)) + '} = ' + o.yintTex) + '.')]);
        var rg = o.vacio ? 'No hay rango (la función no está definida en ningún punto).' : o.tipo === 'l' ? 'El radicando toma todos los valores ' + M('\\ge 0') + ', y la raíz también.' :
          a > 0 ? (o.D < 0 ? 'El menor valor del radicando es el del vértice: ' + M('g(' + Q.tex(Q.F(-b, 2 * a)) + ') = ' + Q.tex(o.kF)) + ', así que el menor valor de ' + M('f') + ' es ' + M(raizQ(o.kF)) + '.' : 'El radicando toma todos los valores ' + M('\\ge 0') + '.') :
            o.D === 0 ? 'Solo vale 0.' : 'El radicando va de 0 hasta su máximo en el vértice, ' + M('g(' + Q.tex(Q.F(-b, 2 * a)) + ') = ' + Q.tex(o.kF)) + '; la raíz va de 0 a ' + M(raizQ(o.kF)) + '.';
        st.push(['5. Rango', rg + MD('\\text{Rango}(f) = ' + o.rangoTex)]);
        if (!o.vacio) st.push(['6. Tabla', X.tablaFx(o.tabla, o.fn, { fx: function (x) { return f(x, 2); }, fy: function (y) { return f(y, 3); } })]);
        st.push(['7. Bosquejo', o.vacio ? 'No hay gráfica: todo el plano queda en la franja roja.' : 'Une los puntos con una curva que nunca baja del eje ' + M('x') + ' y que solo existe sobre el dominio (verde).']);
        return st;
      },
      dibujar: function (o, i, rz) { var mapa = [0, 1, 2, 3, 4, 5, 6], n = i < 0 ? 6 : mapa[Math.min(i, 6)]; radDibuja($('svg.mx-fig', rz), o, n, { w: o.w, tabla: o.tabla, anim: i === 6 }); }
    });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var a = R.pick([1, 2, 3]), z = R.int(-5, 5), b = -a * z; return { enun: '¿Desde qué valor de ' + M('x') + ' está definida ' + M('f(x) = \\sqrt{' + X.terms([[a, 'x'], [b, '']]) + '}') + '? (Dominio ' + M('[x_0,\\ \\infty)') + ')', campos: [{ et: 'x₀', v: z }], resp: [['Radicando ≥ 0', M(X.terms([[a, 'x'], [b, '']]) + ' \\ge 0 \\Rightarrow x \\ge ' + z)]] }; },
    function () { var r = R.int(1, 6); return { enun: 'Escribe el extremo derecho del dominio de ' + M('f(x) = \\sqrt{' + r * r + ' - x^2}') + ', que es ' + M('[-r,\\ r]') + '.', campos: [{ et: 'r', v: r }], resp: [['Entre las raíces', M(r * r + ' - x^2 \\ge 0 \\Leftrightarrow x^2 \\le ' + r * r + ' \\Leftrightarrow -' + r + ' \\le x \\le ' + r)]] }; },
    function () { var r = R.int(1, 6); return X.opcion('¿Cuál es el dominio de ' + M('f(x) = \\sqrt{x^2 - ' + r * r + '}') + '?', M('(-\\infty,\\ -' + r + '] \\cup [' + r + ',\\ \\infty)'), [M('[-' + r + ',\\ ' + r + ']'), M('[' + r + ',\\ \\infty)'), M('\\mathbb{R}')], [['Fuera de las raíces', M('a = 1 > 0') + ': la parábola ' + M('x^2 - ' + r * r) + ' es ' + M('\\ge 0') + ' fuera de ' + M('\\pm ' + r) + '.']]); },
    function () { var k = R.pick([1, 4, 9, 16]), h = R.int(-3, 3); return { enun: '¿Cuál es el valor mínimo de ' + M('f(x) = \\sqrt{' + X.polTex([1, -2 * h, h * h + k]) + '}') + '? (Pista: completa el cuadrado.)', campos: [{ et: 'mínimo', v: Math.sqrt(k) }], resp: [['Vértice', M(X.polTex([1, -2 * h, h * h + k]) + ' = (x ' + (h < 0 ? '+ ' + (-h) : '- ' + h) + ')^2 + ' + k) + ': el radicando vale al menos ' + k + ', así que ' + M('f \\ge \\sqrt{' + k + '} = ' + Math.sqrt(k)) + '. Rango: ' + M('[' + Math.sqrt(k) + ',\\ \\infty)') + '.']] }; },
    function () { return X.opcion('¿Para qué función el dominio es vacío?', M('\\sqrt{-x^2 - 1}'), [M('\\sqrt{x^2 + 1}'), M('\\sqrt{-x^2 + 1}'), M('\\sqrt{-x}')], [['Signo', M('-x^2 - 1 \\le -1 < 0') + ' para todo ' + M('x') + ': nunca hay radicando no negativo.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labRad, ejElrad, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
