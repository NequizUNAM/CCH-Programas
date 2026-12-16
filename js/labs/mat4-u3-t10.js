/* LABORATORIOS · MAT4-U3-T10 (3.10 Situaciones de variación de tipo logarítmico) · Aprendizajes 14 y 15.
   Tiempo de duplicación (EJ), a·bˣ = c con logaritmos (EJ), comparación de sismos animada (lab), decibeles y pH (lab) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, el = X.el, COL = X.COL, q = X.qTex;
  var L10 = Math.log10;

  /* ---------- EJ: tiempo de duplicación ---------- */
  function ejDup() {
    X.ejemplo({
      raiz: '#ej-dup', id: 'MAT4-U3-T10-EJ01', propuesta: { r: '5', f: '2' },
      validar: function (v) { var o = X.nums(v, ['r', 'f']); if (!o) return 'Escribe el porcentaje y el factor.'; if (o.r <= -100) return 'Con ' + M('r \\le -100\\%') + ' la cantidad desaparece en un periodo.'; if (o.r === 0) return 'Con ' + M('r = 0') + ' la cantidad no cambia.'; if (o.f <= 0 || o.f === 1) return 'El factor debe ser positivo y distinto de 1.'; if ((o.r > 0) !== (o.f > 1)) return o.r > 0 ? 'Si crece, solo puede alcanzar factores mayores que 1.' : 'Si decrece, solo puede alcanzar factores menores que 1.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['r', 'f']); o.g = 1 + o.r / 100; o.t = L10(o.f) / L10(o.g); return o; },
      resumen: function (o) { return MD('(' + f(o.g, 4) + ')^t = ' + q(o.f) + '\\ \\Rightarrow\\ t = \\dfrac{\\log ' + q(o.f) + '}{\\log ' + f(o.g, 4) + '} \\approx ' + C('sol', f(o.t, 3))); },
      pasos: function (o) {
        var g = f(o.g, 4), st = [];
        st.push(['1. Modelo', 'Si cada periodo cambia ' + M(f(o.r) + '\\%') + ', se multiplica por ' + M('1 ' + (o.r > 0 ? '+' : '-') + ' ' + f(Math.abs(o.r / 100), 4) + ' = ' + g) + ': ' + M('P(t) = P_0(' + g + ')^t') + '.']);
        st.push(['2. Plantea', M('P_0(' + g + ')^t = ' + q(o.f) + 'P_0 \\Rightarrow (' + g + ')^t = ' + q(o.f)) + '. El valor inicial se cancela: el tiempo no depende de cuánto había.']);
        st.push(['3. Aplica logaritmo', M('\\log(' + g + ')^t = \\log ' + q(o.f) + ' \\Rightarrow t\\log ' + g + ' = \\log ' + q(o.f)) + ' (propiedad de la potencia).']);
        st.push(['4. Despeja', M('t = \\dfrac{\\log ' + q(o.f) + '}{\\log ' + g + '} = \\dfrac{' + f(L10(o.f), 5) + '}{' + f(L10(o.g), 5) + '} \\approx ' + C('sol', f(o.t, 3))) + ' periodos.']);
        st.push(['5. Interpreta', 'Si el cambio se aplica al final de cada periodo, se necesitan ' + M(Math.ceil(o.t - 1e-9)) + ' periodos completos: ' + M('(' + g + ')^{' + Math.ceil(o.t - 1e-9) + '} \\approx ' + f(Math.pow(o.g, Math.ceil(o.t - 1e-9)), 4)) + (o.f > 1 ? ' ≥ ' : ' ≤ ') + M(q(o.f)) + '.']);
        return st;
      },
      dibujar: function (o, i, rz) {
        var tm = Math.max(4, o.t * 1.35), ys = [1, o.f, Math.pow(o.g, tm)], hi = Math.max.apply(null, ys) * 1.1;
        var Cc = X.cart($('svg.mx-fig', rz), { W: 640, H: 280, x0: -tm * 0.04, x1: tm, y0: -hi * 0.06, y1: hi, xn: 't (periodos)', yn: 'P / P₀' }); X.recorta(Cc);
        Cc.hline(o.f, { col: COL.par, w: 2 }); Cc.txt(tm * 0.02, o.f, 'factor ' + f(o.f), { col: COL.par, anchor: 'start', dy: -8 });
        Cc.plot(function (t) { return Math.pow(o.g, t); }, { from: 0, to: tm, col: COL.x, anim: i === 1 });
        for (var k = 0; k <= Math.floor(tm); k++) Cc.pt(k, Math.pow(o.g, k), { col: '#94a3b8', r: 3.5, under: true });
        if (i < 0 || i >= 3) { Cc.seg(o.t, 0, o.t, o.f, { col: COL.sol, dash: '5 4', w: 2 }); Cc.pt(o.t, o.f, { col: COL.sol, r: 7, label: 't ≈ ' + f(o.t, 2), dx: 10, dy: o.f > 1 ? -8 : 20 }); }
      }
    });
  }

  /* ---------- EJ: a·bˣ = c ---------- */
  function ejEcu() {
    X.ejemplo({
      raiz: '#ej-ecu', id: 'MAT4-U3-T10-EJ02', propuesta: { a: '3', b: '2', c: '50' },
      validar: function (v) { var o = X.nums(v, ['a', 'b', 'c']); if (!o) return 'Escribe ' + M('a') + ', ' + M('b') + ' y ' + M('c') + '.'; if (o.a === 0) return M('a \\ne 0') + '.'; if (o.b <= 0 || o.b === 1) return '<b>Restricción:</b> ' + M('b > 0') + ' y ' + M('b \\ne 1') + '.'; if (o.c / o.a <= 0) return M('b^x') + ' siempre es positivo, así que ' + M('\\tfrac{c}{a}') + ' debe ser positivo: la ecuación <b>no tiene solución</b>.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['a', 'b', 'c']); o.k = o.c / o.a; o.x = L10(o.k) / L10(o.b); return o; },
      resumen: function (o) { return MD(X.expTex(o.a, o.b) + ' = ' + q(o.c) + '\\ \\Rightarrow\\ x = \\dfrac{\\log ' + q(o.k) + '}{\\log ' + q(o.b) + '} \\approx ' + C('sol', f(o.x, 4))); },
      pasos: function (o) {
        var st = [];
        st.push(['1. Aísla la potencia', M(X.potTex(o.b, 'x') + ' = \\dfrac{' + q(o.c) + '}{' + q(o.a) + '} = ' + q(o.k))]);
        st.push(['2. Logaritmo en ambos lados', M('\\log ' + X.potTex(o.b, 'x') + ' = \\log ' + q(o.k) + ' \\Rightarrow x\\log ' + q(o.b) + ' = \\log ' + q(o.k))]);
        st.push(['3. Despeja', M('x = \\dfrac{\\log ' + q(o.k) + '}{\\log ' + q(o.b) + '} = \\dfrac{' + f(L10(o.k), 5) + '}{' + f(L10(o.b), 5) + '} \\approx ' + C('sol', f(o.x, 4))) + '. Es lo mismo que ' + M('x = \\log_{' + q(o.b) + '}' + q(o.k)) + '.']);
        st.push(['4. Comprueba', M(q(o.a) + '\\cdot ' + X.potTex(o.b, f(o.x, 4)) + ' \\approx ' + f(o.a * Math.pow(o.b, +o.x.toFixed(4)), 3)) + ' ≈ ' + M(q(o.c)) + ' ✔']);
        return st;
      }
    });
  }

  /* ---------- Lab: dos sismos ---------- */
  function labSismo() {
    var raiz = $('#lab-sismo'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), an = null, v0;
    var ruido = []; for (var i = 0; i <= 400; i++) ruido.push(Math.sin(i * 12.9898) * 43758.5453 % 1);
    function traza(g, y0, amp, t, col, M1) {
      var d = '', n = Math.floor(400 * t);
      for (var k = 0; k <= n; k++) { var s = k / 400, env = Math.exp(-Math.pow((s - 0.35) / 0.12, 2)) + 0.25 * Math.exp(-Math.pow((s - 0.6) / 0.15, 2)), y = y0 - amp * env * (Math.sin(2 * Math.PI * 22 * s) * 0.8 + 0.2 * ruido[k]);
        d += (k ? 'L' : 'M') + (60 + s * 560).toFixed(1) + ',' + Math.max(y0 - 78, Math.min(y0 + 78, y)).toFixed(1); }
      el('line', { x1: 60, x2: 620, y1: y0, y2: y0, stroke: '#cbd5e1' }, g);
      if (d) el('path', { d: d, fill: 'none', stroke: col, 'stroke-width': 1.6 }, g);
      el('text', { x: 8, y: y0 + 5, class: 'mx-lbl', fill: col, text: 'M ' + f(M1, 1) }, g);
    }
    function dibuja(v, t) {
      X.clear(svg); svg.setAttribute('viewBox', '0 0 640 300'); var g = el('g', {}, svg), mx = Math.max(v.a, v.b), A1 = 70 * Math.pow(10, v.a - mx), A2 = 70 * Math.pow(10, v.b - mx);
      traza(g, 80, A1, t, COL.x, v.a); traza(g, 215, A2, t, COL.par, v.b);
      el('text', { x: 620, y: 292, 'text-anchor': 'end', class: 'mx-tick', text: 'Sismogramas esquemáticos: la altura de cada trazo es proporcional a 10^M (escala común)' }, g);
    }
    function resumen(v) {
      var d = Math.abs(v.a - v.b), may = v.a >= v.b ? 'el primero' : 'el segundo';
      res.innerHTML = '<p class="mb-1">Diferencia de magnitudes: ' + M('\\Delta M = ' + f(d, 1)) + '.</p><ul class="mb-1"><li>Amplitud: ' + M('10^{' + f(d, 1) + '} \\approx ' + C('sol', f(Math.pow(10, d), 1))) + ' veces mayor en ' + may + '.</li><li>Energía: ' + M('10^{1.5(' + f(d, 1) + ')} = 10^{' + f(1.5 * d, 2) + '} \\approx ' + C('sol', f(Math.pow(10, 1.5 * d), 1))) + ' veces mayor.</li></ul>' +
        '<p class="mb-0">Valores iniciales: el sismo de Michoacán del 19 de septiembre de 1985 (' + M('M_w\\,8.0') + ') y el de Puebla-Morelos del 19 de septiembre de 2017 (' + M('M_w\\,7.1') + '), según el catálogo del USGS. La magnitud es un <b>logaritmo</b>: sumar 1 multiplica la amplitud por 10.</p>';
      Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['a', 'Magnitud del sismo 1', 4, 9.5, 0.1, 8], ['b', 'Magnitud del sismo 2', 4, 9.5, 0.1, 7.1]], function (v) { v0 = v; if (an) { an.stop(); an = null; } dibuja(v, 1); resumen(v); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); var v = v0; an = X.anima(4500, function (t) { dibuja(v, t); }, function () { an = null; }); });
  }

  /* ---------- Lab: decibeles y pH ---------- */
  function labEscala() {
    var raiz = $('#lab-escala'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), sel = $('#esc-tipo', raiz);
    function dibuja(tipo, e) {
      X.clear(svg); svg.setAttribute('viewBox', '0 0 640 240'); var g = el('g', {}, svg), lo = tipo === 'db' ? -12 : -14, hi = 0, px = function (k) { return 40 + (k - lo) / (hi - lo) * 560; };
      var grad = el('linearGradient', { id: 'gr-esc', x1: 0, x2: 1, y1: 0, y2: 0 }, el('defs', {}, g));
      (tipo === 'db' ? [['0', '#dbeafe'], ['1', '#1565C0']] : [['0', '#1565C0'], ['0.5', '#2E7D32'], ['1', '#C62828']]).forEach(function (s) { el('stop', { offset: s[0], 'stop-color': s[1] }, grad); });
      el('rect', { x: 40, y: 95, width: 560, height: 22, rx: 6, fill: 'url(#gr-esc)' }, g);
      for (var k = lo; k <= hi; k++) {
        el('line', { x1: px(k), x2: px(k), y1: 117, y2: 128, stroke: '#334155' }, g);
        el('text', { x: px(k), y: 145, 'text-anchor': 'middle', class: 'mx-tick', style: 'font-size:11px', text: '10' + String(k).replace('-', '⁻').replace(/\d/g, function (c) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]; }) }, g);
        el('text', { x: px(k), y: 86, 'text-anchor': 'middle', class: 'mx-tick', text: tipo === 'db' ? String(10 * (k + 12)) : String(-k) }, g);
      }
      el('text', { x: 40, y: 66, class: 'mx-lbl', text: tipo === 'db' ? 'Nivel sonoro β (dB)' : 'pH' }, g);
      el('text', { x: 40, y: 168, class: 'mx-tick', text: tipo === 'db' ? 'Intensidad I (W/m²)' : '[H₃O⁺] (mol/L)' }, g);
      if (tipo === 'ph') { el('line', { x1: px(-7), x2: px(-7), y1: 90, y2: 122, stroke: '#fff', 'stroke-width': 3 }, g); el('text', { x: px(-7), y: 190, 'text-anchor': 'middle', class: 'mx-tick', text: 'agua pura (25 °C): pH 7' }, g); el('text', { x: px(-1), y: 190, 'text-anchor': 'middle', class: 'mx-tick', text: 'ácido' }, g); el('text', { x: px(-13), y: 190, 'text-anchor': 'middle', class: 'mx-tick', text: 'básico' }, g); }
      else el('text', { x: px(-12), y: 190, 'text-anchor': 'start', class: 'mx-tick', text: 'I₀ = 10⁻¹² W/m²: umbral de audición a 1000 Hz' }, g);
      var x = px(e); el('path', { d: 'M' + x + ',92l-9,-14h18z', fill: COL.sol }, g); el('line', { x1: x, x2: x, y1: 92, y2: 220, stroke: COL.sol, 'stroke-width': 2.5 }, g);
      el('text', { x: Math.min(560, Math.max(80, x)), y: 236, 'text-anchor': 'middle', class: 'mx-lbl', fill: COL.sol, text: tipo === 'db' ? 'β = ' + f(10 * (e + 12), 1) + ' dB' : 'pH = ' + f(-e, 1) }, g);
    }
    function montar() {
      var tipo = sel ? sel.value : 'db';
      X.sliders($('.ctl', raiz), tipo === 'db' ? [['e', 'Exponente de la intensidad (I = 10^e W/m²)', -12, 0, 0.5, -6]] : [['e', 'Exponente de la concentración ([H₃O⁺] = 10^e)', -14, 0, 0.5, -7]], function (v) {
        var e = v.e; dibuja(tipo, e);
        res.innerHTML = tipo === 'db' ? '<p class="mb-1">' + M('\\beta = 10\\log\\dfrac{I}{I_0} = 10\\log\\dfrac{10^{' + f(e, 1) + '}}{10^{-12}} = 10(' + f(e, 1) + ' + 12) = ' + C('sol', f(10 * (e + 12), 1)) + '\\ \\text{dB}') + '.</p><p class="mb-0">Cada aumento de 10 dB significa una intensidad <b>10 veces</b> mayor: la escala de decibeles «comprime» intensidades que van de ' + M('10^{-12}') + ' a ' + M('1') + ' W/m² en números de 0 a 120.</p>'
          : '<p class="mb-1">' + M('\\text{pH} = -\\log[\\text{H}_3\\text{O}^+] = -\\log 10^{' + f(e, 1) + '} = ' + C('sol', f(-e, 1))) + '.</p><p class="mb-0">Bajar una unidad de pH significa <b>10 veces</b> más iones hidronio. A 25 °C el agua pura tiene ' + M('[\\text{H}_3\\text{O}^+] = 1.0\\times10^{-7}') + ' mol/L, es decir, pH 7.</p>';
        Util.tex(res);
      });
    }
    if (sel) sel.addEventListener('change', montar);
    montar();
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var m = R.int(3, 6), d = R.int(1, 3); return { enun: '¿Cuántas veces mayor es la amplitud registrada de un sismo de magnitud ' + (m + d) + ' que la de uno de magnitud ' + m + '?', campos: [{ et: 'veces', v: Math.pow(10, d) }], resp: [['Escala logarítmica', M('10^{' + d + '} = ' + Math.pow(10, d))]] }; },
    function () { var d = R.pick([2, 4]); return { enun: 'Si dos sismos difieren en ' + d + ' unidades de magnitud, ¿cuántas veces más energía libera el mayor? (Usa ' + M('10^{1.5\\Delta M}') + ')', campos: [{ et: 'veces', v: Math.pow(10, 1.5 * d) }], resp: [['Energía', M('10^{1.5\\cdot ' + d + '} = 10^{' + 1.5 * d + '} = ' + Math.pow(10, 1.5 * d))]] }; },
    function () { var b = R.pick([2, 3]), c = R.pick([10, 20, 50]), x = Math.log(c) / Math.log(b); return { enun: 'Resuelve ' + M(b + '^x = ' + c) + ' (4 decimales).', campos: [{ et: 'x', v: +x.toFixed(4), tol: 0.00011 }], resp: [['Logaritmos', M('x = \\dfrac{\\log ' + c + '}{\\log ' + b + '} \\approx ' + f(x, 4))]] }; },
    function () { var e = R.int(-10, -2); return { enun: 'Un sonido tiene intensidad ' + M('I = 10^{' + e + '}') + ' W/m². ¿Cuál es su nivel en decibeles? (' + M('I_0 = 10^{-12}') + ')', campos: [{ et: 'β (dB)', v: 10 * (e + 12) }], resp: [['Fórmula', M('10\\log\\dfrac{10^{' + e + '}}{10^{-12}} = 10(' + (e + 12) + ') = ' + 10 * (e + 12))]] }; },
    function () { var k = R.int(2, 12); return { enun: 'Una disolución tiene ' + M('[\\text{H}_3\\text{O}^+] = 10^{-' + k + '}') + ' mol/L. ¿Cuál es su pH?', campos: [{ et: 'pH', v: k }], resp: [['Definición', M('\\text{pH} = -\\log 10^{-' + k + '} = ' + k)]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [ejDup, ejEcu, labSismo, labEscala, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
