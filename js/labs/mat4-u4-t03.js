/* LABORATORIOS · MAT4-U4-T03 (4.3 Medidas angulares en grados y radianes) · Aprendizajes 3 y 4.
   Radios que se doblan sobre el arco (lab, animación), grados → radianes (EJ), tabla interactiva (lab),
   radianes → grados (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, $$ = X.$$, R = X.R, f = X.fmt, el = X.el, COL = X.COL;
  var TAU = 2 * Math.PI, MOR = '#6A1B9A', NAR = COL.par, piTex = X.piTex, rad = X.radDe;
  var NOT = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360];
  function panel(svg, x, lineas) { lineas.forEach(function (L, i) { el('text', { x: x, y: 48 + i * 30, class: L[2] ? 'mx-lbl' : 'mx-tick', fill: L[1] || '#1f2937', 'font-weight': L[2] ? 700 : 500, text: L[0] }, svg); }); }
  /* ángulo en un círculo (svg anidado de ancho w) con etiqueta */
  function angulo(svg, w, H, th, etq) { var C1 = X.circulo(X.anida(svg, 0, 0, w, H), th, { W: w, H: H, proy: false, etq: etq || 'P' }); return C1.Cc; }

  /* ---------- Lab: radios que se doblan ---------- */
  function labDoblar() {
    var raiz = $('#lab-doblar'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), an = null, S;
    var cx = 190, cy = 185, Rp = 118, P = function (a, r) { r = r == null ? Rp : r; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; };
    function arco(a0, a1, r, at) { var d = '', n = Math.max(2, Math.ceil(Math.abs(a1 - a0) * 40)); for (var i = 0; i <= n; i++) { var p = P(a0 + (a1 - a0) * i / n, r); d += (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1); } return el('path', Object.assign({ d: d, fill: 'none', 'stroke-linecap': 'round' }, at), svg); }
    function dibuja(s) {
      X.clear(svg); svg.setAttribute('viewBox', '0 0 640 360');
      el('circle', { cx: cx, cy: cy, r: Rp, fill: 'none', stroke: '#cbd5e1', 'stroke-width': 2 }, svg);
      var k = Math.floor(s + 1e-9), u = s - k, cols = [NAR, '#F59E0B'];
      for (var j = 0; j < k; j++) { arco(j, j + 1, Rp, { stroke: cols[j % 2], 'stroke-width': 7 }); var m = P(j + 0.5, Rp + 20); el('text', { x: m[0], y: m[1] + 5, 'text-anchor': 'middle', class: 'mx-tick', 'font-weight': 700, fill: cols[j % 2], text: String(j + 1) }, svg); }
      if (s < TAU - 1e-9 || k < 7) {
        var a = k + u; if (u > 0) arco(k, a, Rp, { stroke: COL.res, 'stroke-width': 7 });
        var q = P(a), tx = -Math.sin(a), ty = -Math.cos(a), L = (1 - u) * Rp; /* tangente antihoraria en pantalla */
        if (a < TAU + 1) el('line', { x1: q[0], y1: q[1], x2: q[0] + tx * L, y2: q[1] + ty * L, stroke: COL.res, 'stroke-width': 7, 'stroke-linecap': 'round' }, svg);
      }
      var p0 = P(0), pa = P(Math.min(s, TAU));
      el('line', { x1: cx, y1: cy, x2: p0[0], y2: p0[1], stroke: MOR, 'stroke-width': 3 }, svg);
      el('text', { x: (cx + p0[0]) / 2, y: cy + 18, 'text-anchor': 'middle', class: 'mx-lbl', fill: MOR, text: 'r' }, svg);
      el('line', { x1: cx, y1: cy, x2: pa[0], y2: pa[1], stroke: '#1f2937', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, svg);
      if (s > 0) arco(0, Math.min(s, TAU), 26, { stroke: COL.x, 'stroke-width': 2.5 });
      el('circle', { cx: cx, cy: cy, r: 4, fill: '#1f2937' }, svg);
      panel(svg, 400, [['Arco s = ' + f(s, 2) + ' r', COL.res, 1], ['θ = s / r = ' + f(s, 2) + ' rad', COL.x], ['θ ≈ ' + f(s * 180 / Math.PI, 1) + '°'], ['1 rad ≈ 57.3°'], ['Una vuelta: 2π ≈ 6.283 radios', NAR]]);
    }
    function resumen(s) {
      res.innerHTML = '<p class="mb-0">El arco rojo mide ' + M(f(s, 2) + '\\,r') + ', así que el ángulo central mide ' + M('\\theta = \\tfrac{s}{r} = ' + f(s, 2)) + ' rad ' + M('\\approx ' + f(s * 180 / Math.PI, 1) + '^\\circ') + '. ' + (s >= TAU - 0.01 ? 'En la vuelta completa caben 6 radios y sobra un pedazo: ' + M('2\\pi \\approx 6.283') + ' radios, por eso ' + M('360^\\circ = 2\\pi') + ' rad.' : 'Sigue doblando radios hasta completar la vuelta.') + '</p>';
      Util.tex(res);
    }
    S = X.sliders($('.ctl', raiz), [['s', 'Radios doblados sobre el arco', 0, 6.28, 0.01, 1]], function (v) { if (an) { an.stop(); an = null; } var s = v.s >= 6.28 ? TAU : v.s; dibuja(s); resumen(s); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(11000, function (t) { dibuja(TAU * t); }, function () { an = null; resumen(TAU); }); });
  }

  /* ---------- EJ: grados → radianes ---------- */
  function decs(x) { var s = String(x); return s.indexOf('.') < 0 ? 0 : s.split('.')[1].length; }
  function ejG2r() {
    X.ejemplo({
      raiz: '#ej-g2r', id: 'MAT4-U4-T03-EJ01', propuesta: { g: '150' },
      validar: function (v) { var g = X.parseNum(v.g); if (g == null) return 'Escribe el ángulo en grados (por ejemplo, 150 o −60).'; if (Math.abs(g) > 3600) return 'Usa un ángulo entre −3600° y 3600°.'; if (decs(g) > 2) return 'Usa a lo más dos decimales.'; return null; },
      preparar: function (v) { var g = X.parseNum(v.g), e = Math.pow(10, decs(g)), n = Math.round(g * e), d = 180 * e, m = X.gcd(n, d) || 1; return { g: g, e: e, n: n, d: d, m: m, r: rad(g) }; },
      resumen: function (o) { return MD(f(o.g) + '^\\circ = ' + piTex(o.r, 3600) + '\\ \\text{rad} \\approx ' + f(o.r, 4) + '\\ \\text{rad}'); },
      pasos: function (o) {
        var st = [];
        st.push(['1. Regla', '180° equivalen a ' + M('\\pi') + ' rad; se multiplica por ' + M('\\dfrac{\\pi}{180^\\circ}') + ':' + MD(f(o.g) + '^\\circ\\cdot\\dfrac{\\pi}{180^\\circ} = \\dfrac{' + f(o.g) + '\\pi}{180}')]);
        if (o.e > 1) st.push(['2. Quitar decimales', 'Se multiplican numerador y denominador por ' + o.e + ':' + MD('\\dfrac{' + f(o.g) + '\\pi}{180} = \\dfrac{' + o.n + '\\pi}{' + o.d + '}')]);
        st.push([(o.e > 1 ? '3' : '2') + '. Simplificar', (o.m > 1 ? 'El máximo común divisor de ' + Math.abs(o.n) + ' y ' + o.d + ' es ' + o.m + ':' + MD('\\dfrac{' + o.n + '\\pi}{' + o.d + '} = \\dfrac{' + o.n + '\\div' + o.m + '}{' + o.d + '\\div' + o.m + '}\\,\\pi = ' + piTex(o.r, 3600)) : 'La fracción ya es irreducible: ' + M(piTex(o.r, 3600)) + '.')]);
        st.push([(o.e > 1 ? '4' : '3') + '. Valor decimal', M(piTex(o.r, 3600) + ' \\approx ' + f(o.r, 4)) + ' rad: en el círculo unitario, el arco mide ' + M(f(Math.abs(o.r), 4)) + ' unidades (' + M(f(Math.abs(o.g) / 360, 4)) + ' de vuelta).']);
        return st;
      },
      dibujar: function (o, i, rz) {
        var svg = $('svg.mx-fig', rz), n = i < 0 ? 9 : i; X.clear(svg); svg.setAttribute('viewBox', '0 0 640 320');
        var th = n >= 1 ? o.r : 0, Cc = angulo(svg, 320, 320, th);
        if (n >= 1) X.curva(Cc, Math.cos, Math.sin, 0, o.r, { col: COL.res, w: 5 });
        var L = [[f(o.g) + '°', NAR, 1]]; if (n >= 1) L.push(['= ' + X.piTxt(o.r, 3600) + ' rad', COL.x, 1]); if (n >= 2) L.push(['≈ ' + f(o.r, 4) + ' rad', COL.x]); if (n >= 2) L.push(['Arco rojo: ' + f(Math.abs(o.r), 3) + ' (radio 1)', COL.res]);
        panel(svg, 340, L);
      }
    });
  }

  /* ---------- Lab: tabla de ángulos notables ---------- */
  function labTabla() {
    var raiz = $('#lab-tabla'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), S;
    function tabla(g, lista) { return X.htable([M('\\theta^\\circ')].concat(lista.map(function (a) { return '<button type="button" class="chipx' + (a === g ? ' on' : '') + '" data-g="' + a + '" aria-label="' + a + ' grados">' + a + '°</button>'; })),
      [[M('\\text{rad}')].concat(lista.map(function (a) { var t = M(piTex(rad(a))); return a === g ? { v: t, c: 'mx-on' } : t; }))]); }
    function dibuja(v) {
      var g = v.g, th = rad(g); X.clear(svg); svg.setAttribute('viewBox', '0 0 640 340');
      var Cc = X.circulo(X.anida(svg, 0, 0, 340, 340), th, { W: 340, H: 340, proy: false, etq: ' ', ventana: { x0: -1.6, x1: 1.6, y0: -1.5, y1: 1.5, labels: false } }).Cc;
      NOT.slice(0, 16).forEach(function (a) { var t = rad(a), on = a === g % 360 && g !== 360 || (g === 360 && a === 0); Cc.pt(Math.cos(t), Math.sin(t), { col: on ? NAR : '#94a3b8', r: on ? 6 : 3.5 }); Cc.txt(1.3 * Math.cos(t), 1.3 * Math.sin(t), X.piTxt(t), { dy: 4, col: on ? NAR : '#64748b', cls: 'mx-tick' }); });
      panel(svg, 360, [[g + '°', NAR, 1], ['= ' + g + ' · π/180', '#334155'], ['= ' + X.piTxt(th) + ' rad', COL.x, 1], ['≈ ' + f(th, 4) + ' rad', COL.x]]);
      res.innerHTML = tabla(g, NOT.slice(0, 9)) + tabla(g, NOT.slice(9)); Util.tex(res);
    }
    S = X.sliders($('.ctl', raiz), [['g', 'Ángulo (grados)', 0, 360, 15, 60]], dibuja);
    res.addEventListener('click', function (e) { var b = e.target.closest('[data-g]'); if (b) { S.set('g', +b.getAttribute('data-g')); var nb = $('[data-g="' + b.getAttribute('data-g') + '"]', res); if (nb) nb.focus(); } });
  }

  /* ---------- EJ: radianes → grados ---------- */
  function ejR2g() {
    X.ejemplo({
      raiz: '#ej-r2g', id: 'MAT4-U4-T03-EJ02', propuesta: { r: '7pi/4' },
      validar: function (v) { var p = X.leePi(v.r); if (!p) return 'Escribe el ángulo, por ejemplo 7pi/4, -3π/2 o 2.5.'; if (Math.abs(p.v) > 20 * Math.PI) return 'Usa un ángulo entre −20π y 20π.'; if (p.pi && !p.q) return 'Escribe el coeficiente de π como fracción sencilla (por ejemplo 5pi/6).'; return null; },
      preparar: function (v) { var p = X.leePi(v.r); p.g = p.v * 180 / Math.PI; if (p.q) p.g = Math.round(p.g * 1e6) / 1e6; return p; },
      resumen: function (o) { return MD((o.q ? piTex(o.v, 360) : f(o.v, 4)) + '\\ \\text{rad} ' + (o.q && Math.abs(o.g - Math.round(o.g * 100) / 100) < 1e-9 ? '= ' : '\\approx ') + f(o.g, 4) + '^\\circ'); },
      pasos: function (o) {
        var st = [], t = o.q ? piTex(o.v, 360) : f(o.v, 4);
        st.push(['1. Regla', 'Como ' + M('\\pi\\ \\text{rad} = 180^\\circ') + ', se multiplica por ' + M('\\dfrac{180^\\circ}{\\pi}') + ':' + MD(t + '\\cdot\\dfrac{180^\\circ}{\\pi}')]);
        if (o.q) {
          var n = o.q[0], d = o.q[1];
          st.push(['2. Se cancela π', 'Al multiplicar, ' + M('\\pi') + ' se cancela: es lo mismo que sustituir ' + M('\\pi') + ' por ' + M('180^\\circ') + '.' + MD((d === 1 ? n : '\\dfrac{' + n + '}{' + d + '}') + '\\cdot180^\\circ = ' + (d === 1 ? '' : '\\dfrac{' + n * 180 + '^\\circ}{' + d + '} = ') + f(o.g, 4) + '^\\circ')]);
        } else {
          st.push(['2. Calcular', MD(f(o.v, 4) + '\\cdot\\dfrac{180^\\circ}{\\pi} = \\dfrac{' + f(o.v * 180, 4) + '^\\circ}{\\pi} \\approx ' + f(o.g, 4) + '^\\circ') + 'Sin ' + M('\\pi') + ' el resultado no es exacto: ' + M('1\\ \\text{rad} \\approx 57.2958^\\circ') + '.']);
        }
        st.push(['3. Interpretación', M(f(o.g, 2) + '^\\circ') + (Math.abs(o.g) > 360 ? ' da ' + Math.floor(Math.abs(o.g) / 360) + ' vuelta(s) completa(s); es coterminal con ' + M(f(((o.g % 360) + 360) % 360, 2) + '^\\circ') + '.' : ' es ' + M(f(Math.abs(o.g) / 360, 4)) + ' de vuelta' + (o.g < 0 ? ' en sentido horario.' : '.'))]);
        return st;
      },
      dibujar: function (o, i, rz) {
        var svg = $('svg.mx-fig', rz), n = i < 0 ? 9 : i; X.clear(svg); svg.setAttribute('viewBox', '0 0 640 320');
        var Cc = angulo(svg, 320, 320, n >= 1 ? o.v : 0); if (n >= 1) X.curva(Cc, Math.cos, Math.sin, 0, o.v, { col: COL.res, w: 5 });
        var L = [[(o.q ? X.piTxt(o.v, 360) : f(o.v, 4)) + ' rad', COL.x, 1]]; if (n >= 1) L.push([(o.q ? '= ' : '≈ ') + f(o.g, 4) + '°', NAR, 1]); if (n >= 2) L.push(['Arco rojo: ' + f(Math.abs(o.v), 3) + ' (radio 1)', COL.res]);
        panel(svg, 340, L);
      }
    });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var g = R.pick([30, 45, 60, 120, 135, 150, 210, 240, 270, 300, 315, 330]), r = rad(g); return { enun: 'Convierte ' + M(g + '^\\circ') + ' a radianes (escribe con pi, por ejemplo 5pi/6).', campos: [{ et: 'Radianes', v: r, tol: 1e-4, ph: 'ej. 5pi/6' }], resp: [['Multiplicar por π/180', M(g + '\\cdot\\tfrac{\\pi}{180} = ' + piTex(r))]] }; },
    function () { var q = R.pick([[1, 6], [1, 4], [2, 3], [5, 6], [3, 4], [7, 6], [5, 4], [5, 3], [11, 6], [3, 2]]), r = q[0] * Math.PI / q[1], g = q[0] * 180 / q[1]; return { enun: 'Convierte ' + M(piTex(r)) + ' rad a grados.', campos: [{ et: 'Grados', v: g }], resp: [['Sustituir π por 180°', M('\\tfrac{' + q[0] + '\\cdot180^\\circ}{' + q[1] + '} = ' + g + '^\\circ')]] }; },
    function () { var r = R.pick([1, 2, 3, 0.5]); return { enun: '¿Cuántos grados mide un ángulo de ' + M(r) + ' rad? (aproxima a una décima)', campos: [{ et: 'Grados', v: r * 180 / Math.PI, tol: 0.06 }], resp: [['Multiplicar por 180/π', M(r + '\\cdot\\tfrac{180^\\circ}{\\pi} \\approx ' + f(r * 180 / Math.PI, 1) + '^\\circ')]] }; },
    function () { return X.opcion('Un radián es el ángulo central que abarca un arco…', 'de longitud igual al radio', ['de longitud igual al diámetro', 'de 1 grado', 'igual a la circunferencia completa'], [['Definición', 'OpenStax 5.1: un radián es la medida del ángulo central que intercepta un arco de longitud igual al radio.']]); },
    function () { var r = R.pick([2, 3, 5]), q = R.pick([[1, 2], [1, 3], [2, 3], [3, 2]]), th = q[0] * Math.PI / q[1]; return { enun: 'En una circunferencia de radio ' + M(r) + ' cm, ¿cuánto mide el arco de un ángulo central de ' + M(piTex(th)) + ' rad? (con pi o decimal)', campos: [{ et: 's (cm)', v: r * th, tol: 0.01 }], resp: [['s = rθ', M('s = ' + r + '\\cdot ' + piTex(th) + ' = ' + piTex(r * th) + ' \\approx ' + f(r * th, 2))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labDoblar, ejG2r, labTabla, ejR2g, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
