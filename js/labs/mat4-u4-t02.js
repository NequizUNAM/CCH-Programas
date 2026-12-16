/* LABORATORIOS · MAT4-U4-T02 (4.2 Círculo unitario) · Aprendizaje 2.
   Radio que gira (lab, animación), punto arrastrable (lab), describe un giro (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, f = X.fmt, el = X.el, COL = X.COL;
  var rad = X.radDe, MOR = '#6A1B9A', VER = '#2E7D32';
  var mod360 = function (g) { return ((g % 360) + 360) % 360; };
  var CUAD = ['sobre un eje', 'I', 'II', 'III', 'IV'];
  function ejeNom(g) { var c = mod360(g); return c === 0 ? 'eje x positivo' : c === 90 ? 'eje y positivo' : c === 180 ? 'eje x negativo' : 'eje y negativo'; }
  function dondeTxt(g) { var q = X.cuadrante(g); return q ? 'cuadrante ' + CUAD[q] : ejeNom(g); }
  /* punta de flecha al final del arco del ángulo (radio rr) */
  function flecha(Cc, th, rr, col) {
    if (Math.abs(th) < 1e-6) return; var s = th > 0 ? 1 : -1, px = rr * Math.cos(th), py = rr * Math.sin(th), tx = -s * Math.sin(th), ty = s * Math.cos(th), nx = Math.cos(th), ny = Math.sin(th), k = 0.07;
    Cc.poly([[px + tx * k, py + ty * k], [px - tx * k * 0.3 + nx * k * 0.6, py - ty * k * 0.3 + ny * k * 0.6], [px - tx * k * 0.3 - nx * k * 0.6, py - ty * k * 0.3 - ny * k * 0.6]], { col: col || COL.par, fill: col || COL.par, w: 1, top: true });
  }
  var rArco = function (th) { return 0.18 + (Math.abs(th) / (2 * Math.PI) > 1 ? 0.06 * Math.abs(th) / (2 * Math.PI) : 0); };
  function panel(svg, lineas) {
    lineas.forEach(function (L, i) { el('text', { x: 412, y: 46 + i * 30, class: L[2] ? 'mx-lbl' : 'mx-tick', fill: L[1] || '#1f2937', 'font-weight': L[2] ? 700 : 500, text: L[0] }, svg); });
  }
  function etiquetas(Cc, th) {
    Cc.txt(1.02, 0, 'lado inicial', { dy: 18, anchor: 'end', col: '#1f2937', cls: 'mx-tick' });
    var c = Math.cos(th), s = Math.sin(th); Cc.txt(0.6 * c - 0.16 * s, 0.6 * s + 0.16 * c, 'lado final', { dy: 5, col: MOR, cls: 'mx-tick' });
  }

  /* ---------- Lab: el radio que gira ---------- */
  function labGiro() {
    var raiz = $('#lab-giro'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), an = null, v0;
    function dibuja(g) {
      X.clear(svg); svg.setAttribute('viewBox', '0 0 640 400');
      var th = rad(g), C1 = X.circulo(X.anida(svg, 0, 0, 400, 400), th, { W: 400, H: 400, proy: false, etq: 'P' }), Cc = C1.Cc;
      flecha(Cc, th, rArco(th)); etiquetas(Cc, th);
      var n = Math.floor(Math.abs(g) / 360 + 1e-9);
      panel(svg, [['θ = ' + f(g, 1) + '°', COL.par, 1], ['Sentido: ' + (g > 0 ? 'antihorario (+)' : g < 0 ? 'horario (−)' : 'sin giro')], ['Vueltas completas: ' + n], ['Coterminal en [0°, 360°): ' + f(mod360(g), 1) + '°', VER], ['Lado final: ' + dondeTxt(g)], ['P ≈ (' + f(Math.cos(th), 3) + ', ' + f(Math.sin(th), 3) + ')', MOR]]);
    }
    function resumen(g) {
      var n = Math.floor(Math.abs(g) / 360 + 1e-9), c = mod360(g);
      res.innerHTML = '<p class="mb-0">' + M('\\theta = ' + f(g) + '^\\circ') + ': el radio gira en sentido <b>' + (g >= 0 ? 'antihorario' : 'horario') + '</b>' + (n ? ', da ' + n + ' vuelta' + (n > 1 ? 's' : '') + ' completa' + (n > 1 ? 's' : '') + ' y sigue' : '') + ' hasta el lado final, que es el mismo que el de ' + M(f(c) + '^\\circ') + (g !== c ? ' (ángulos coterminales: ' + M(f(g) + '^\\circ = ' + f(c) + '^\\circ ' + (g - c < 0 ? '-' : '+') + ' ' + f(Math.abs(g - c)) + '^\\circ') + ')' : '') + '.</p>';
      Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['g', 'Ángulo θ (grados)', -720, 720, 15, 135]], function (v) { v0 = v.g; if (an) { an.stop(); an = null; } dibuja(v.g); resumen(v.g); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); var g = v0; an = X.anima(Math.min(6000, 900 + Math.abs(g) * 5), function (t) { dibuja(g * X.suave(t)); }, function () { an = null; dibuja(g); }); });
  }

  /* ---------- Lab: punto arrastrable ---------- */
  function labPunto() {
    var raiz = $('#lab-punto'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), g = 60, dyn = [], txt = null, Cc;
    X.clear(svg); svg.setAttribute('viewBox', '0 0 640 400');
    Cc = X.cart(X.anida(svg, 0, 0, 400, 400), { W: 400, H: 400, x0: -1.45, x1: 1.45, y0: -1.38, y1: 1.38, step: 0.5, ystep: 0.5, lstep: 1, lystep: 1, eq: true });
    X.curva(Cc, Math.cos, Math.sin, 0, 2 * Math.PI, { col: '#94a3b8', w: 2 });
    Cc.seg(0, 0, 1, 0, { col: '#1f2937', w: 2.5 });
    ['I', 'II', 'III', 'IV'].forEach(function (q, i) { var a = Math.PI / 4 + i * Math.PI / 2; Cc.txt(1.2 * Math.cos(a), 1.2 * Math.sin(a), q, { col: '#94a3b8', cls: 'mx-lbl' }); });
    function actualiza() {
      dyn.forEach(function (e) { if (e && e.parentNode) e.parentNode.removeChild(e); }); dyn = []; if (txt) txt.parentNode.removeChild(txt);
      var th = rad(g), c = Math.cos(th), s = Math.sin(th);
      dyn.push(X.curva(Cc, function (t) { return 0.2 * Math.cos(t); }, function (t) { return 0.2 * Math.sin(t); }, 0, th, { col: COL.par, w: 2.5 }));
      dyn.push(Cc.seg(c, 0, c, s, { col: COL.res, w: 3 })); dyn.push(Cc.seg(0, 0, c, 0, { col: COL.x, w: 3 })); dyn.push(Cc.seg(0, 0, c, s, { col: MOR, w: 3 }));
      dyn.push(Cc.txt(c / 2, 0, 'cos θ', { dy: s >= 0 ? 18 : -8, col: COL.x, cls: 'mx-tick' })); dyn.push(Cc.txt(c, s / 2, 'sen θ', { dx: c >= 0 ? 8 : -8, anchor: c >= 0 ? 'start' : 'end', col: COL.res, cls: 'mx-tick' }));
      var q = X.cuadrante(g); txt = el('g', {}, svg);
      [['θ = ' + g + '°', COL.par, 1], ['cos θ = ' + f(c, 3), COL.x], ['sen θ = ' + f(s, 3), COL.res], ['Lado final: ' + dondeTxt(g)], ['Signos: (' + (Math.abs(c) < 1e-9 ? '0' : c > 0 ? '+' : '−') + ', ' + (Math.abs(s) < 1e-9 ? '0' : s > 0 ? '+' : '−') + ')']].forEach(function (L, i) { el('text', { x: 412, y: 60 + i * 32, class: L[2] ? 'mx-lbl' : 'mx-tick', fill: L[1] || '#1f2937', 'font-weight': L[2] ? 700 : 500, text: L[0] }, txt); });
      var ce = X.cosExacto(g), se = X.senExacto(g);
      res.innerHTML = '<p class="mb-0">' + M('P(' + g + '^\\circ) = (\\cos ' + g + '^\\circ,\\ \\operatorname{sen} ' + g + '^\\circ)' + (ce != null && se != null ? ' = \\left(' + ce + ',\\ ' + se + '\\right)' : '') + ' \\approx (' + f(c, 3) + ',\\ ' + f(s, 3) + ')') + '. ' + (q ? 'En el cuadrante ' + CUAD[q] + ' el coseno es ' + (c > 0 ? 'positivo' : 'negativo') + ' y el seno ' + (s > 0 ? 'positivo' : 'negativo') + '.' : 'Sobre un eje, una de las coordenadas es 0.') + ' Siempre ' + M('\\cos^2\\theta + \\operatorname{sen}^2\\theta = 1') + '.</p>';
      Util.tex(res);
    }
    actualiza();
    Cc.drag(Math.cos(rad(g)), Math.sin(rad(g)), function (x, y) {
      if (Math.abs(x) < 1e-9 && Math.abs(y) < 1e-9) return false;
      var a = Math.atan2(y, x) * 180 / Math.PI; g = mod360(Math.round(a / 5) * 5); actualiza(); return [Math.cos(rad(g)), Math.sin(rad(g))];
    }, { snap: 0, col: MOR, aria: 'Punto P sobre el círculo unitario; usa las flechas' });
  }

  /* ---------- EJ: describe un giro ---------- */
  function ejAng() {
    X.ejemplo({
      raiz: '#ej-ang', id: 'MAT4-U4-T02-EJ01', propuesta: { g: '405' },
      validar: function (v) { var g = X.parseNum(v.g); if (g == null) return 'Escribe el ángulo en grados (por ejemplo, −120).'; if (Math.abs(g) > 3600) return 'Usa un ángulo entre −3600° y 3600°.'; return null; },
      preparar: function (v) { var g = X.parseNum(v.g); return { g: g, n: Math.floor(Math.abs(g) / 360 + 1e-9), c: mod360(g) }; },
      resumen: function (o) { return MD(f(o.g) + '^\\circ = ' + f(o.c) + '^\\circ ' + (o.g - o.c < 0 ? '-' : '+') + ' 360^\\circ\\cdot ' + f(Math.abs(o.g - o.c) / 360)); },
      pasos: function (o) {
        var g = o.g, st = [], r = Math.abs(g) - 360 * o.n, th = rad(g), k = (g - o.c) / 360;
        st.push(['1. Sentido', g > 0 ? M(f(g) + '^\\circ > 0') + ': el radio gira en sentido <b>antihorario</b> desde el lado inicial (eje ' + M('x') + ' positivo).' : g < 0 ? M(f(g) + '^\\circ < 0') + ': el radio gira en sentido <b>horario</b>.' : 'No hay giro: el lado final coincide con el inicial.']);
        st.push(['2. Vueltas', M('|' + f(g) + '^\\circ| = 360^\\circ\\cdot ' + o.n + ' + ' + f(r) + '^\\circ') + ': ' + (o.n ? o.n + ' vuelta' + (o.n > 1 ? 's' : '') + ' completa' + (o.n > 1 ? 's' : '') + ' y ' + f(r) + '° más.' : 'menos de una vuelta.')]);
        st.push(['3. Ángulo coterminal', 'Se suma o resta ' + M('360^\\circ') + ' hasta quedar entre 0° y 360°: ' + M(f(g) + '^\\circ ' + (k < 0 ? '+' : '-') + ' 360^\\circ\\cdot ' + f(Math.abs(k)) + ' = ' + f(o.c) + '^\\circ') + '. Ambos tienen el mismo lado final.']);
        st.push(['4. Ubicación del lado final', X.cuadrante(g) ? 'Cuadrante <b>' + CUAD[X.cuadrante(g)] + '</b>.' : 'Sobre el <b>' + ejeNom(g) + '</b> (ángulo cuadrantal).']);
        st.push(['5. Punto en el círculo unitario', M('P(' + f(g) + '^\\circ) = (\\cos ' + f(g) + '^\\circ,\\ \\operatorname{sen} ' + f(g) + '^\\circ) \\approx (' + f(Math.cos(th), 3) + ',\\ ' + f(Math.sin(th), 3) + ')') + '. Es el mismo punto que para ' + M(f(o.c) + '^\\circ') + '.']);
        return st;
      },
      dibujar: function (o, i, rz) {
        var svg = $('svg.mx-fig', rz), n = i < 0 ? 4 : i, th = rad(o.g), tc = rad(o.c), lin = [];
        X.clear(svg); svg.setAttribute('viewBox', '0 0 640 400');
        var ang = n === 0 ? (o.g === 0 ? 0 : Math.sign(th) * Math.min(Math.abs(th), Math.PI / 4)) : th;
        var C1 = X.circulo(X.anida(svg, 0, 0, 400, 400), ang, { W: 400, H: 400, proy: n >= 4, etq: 'P' }), Cc = C1.Cc;
        flecha(Cc, ang, rArco(ang));
        if (n >= 2 && Math.abs(th - tc) > 1e-9) { X.curva(Cc, function (t) { return 0.42 * Math.cos(t); }, function (t) { return 0.42 * Math.sin(t); }, 0, tc, { col: VER, w: 3, dash: '6 4' }); flecha(Cc, tc, 0.42, VER); }
        if (n >= 3 && X.cuadrante(o.g)) { var q = X.cuadrante(o.g) - 1; Cc.poly([[0, 0], [1.4 * Math.cos(q * Math.PI / 2), 1.4 * Math.sin(q * Math.PI / 2)], [1.4 * Math.SQRT2 * Math.cos(q * Math.PI / 2 + Math.PI / 4), 1.4 * Math.SQRT2 * Math.sin(q * Math.PI / 2 + Math.PI / 4)], [1.4 * Math.cos((q + 1) * Math.PI / 2), 1.4 * Math.sin((q + 1) * Math.PI / 2)]], { fill: 'rgba(106,27,154,.08)', col: 'none' }); }
        lin.push(['θ = ' + f(o.g) + '°', COL.par, 1]);
        if (n >= 0) lin.push(['Sentido: ' + (o.g > 0 ? 'antihorario' : o.g < 0 ? 'horario' : '—')]);
        if (n >= 1) lin.push(['Vueltas completas: ' + o.n]);
        if (n >= 2) lin.push(['Coterminal: ' + f(o.c) + '° (verde)', VER]);
        if (n >= 3) lin.push(['Lado final: ' + dondeTxt(o.g)]);
        if (n >= 4) lin.push(['P ≈ (' + f(Math.cos(th), 3) + ', ' + f(Math.sin(th), 3) + ')', MOR]);
        panel(svg, lin);
      }
    });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var c = R.pick([30, 45, 60, 120, 150, 210, 240, 300, 315, 330]), k = R.pick([-2, -1, 1, 2, 3]), g = c + 360 * k; return { enun: '¿Qué ángulo entre 0° y 360° es coterminal con ' + M(g + '^\\circ') + '?', campos: [{ et: 'Grados', v: c }], resp: [['Sumar o restar 360°', M(g + '^\\circ ' + (k > 0 ? '-' : '+') + ' 360^\\circ\\cdot ' + Math.abs(k) + ' = ' + c + '^\\circ')]] }; },
    function () { var g = -R.pick([30, 135, 200, 400]); return X.opcion('El ángulo ' + M(g + '^\\circ') + ' se forma girando el radio…', 'en sentido horario', ['en sentido antihorario', 'en cualquier sentido', 'sobre el eje y'], [['Signo', 'Los ángulos negativos se miden en sentido horario desde el lado inicial.']]); },
    function () { var c = R.pick([20, 100, 200, 300, 160, 250]), g = c + 360 * R.pick([-1, 1, 2]), q = X.cuadrante(c); return X.opcion('¿En qué cuadrante está el lado final de ' + M(g + '^\\circ') + '?', CUAD[q], ['I', 'II', 'III', 'IV'], [['Coterminal', M(g + '^\\circ') + ' es coterminal con ' + M(c + '^\\circ') + ', que está en el cuadrante ' + CUAD[q] + '.']]); },
    function () { var n = R.int(1, 4), r = R.pick([30, 90, 150, 270]), g = 360 * n + r; return { enun: '¿Cuántas vueltas completas da el radio para formar un ángulo de ' + M(g + '^\\circ') + '?', campos: [{ et: 'Vueltas', v: n }], resp: [['División entre 360', M(g + ' = 360\\cdot ' + n + ' + ' + r)]] }; },
    function () { var g = R.pick([90, 180, 270, 360, -90, -180]), P = { 90: [0, 1], 180: [-1, 0], 270: [0, -1], 360: [1, 0], '-90': [0, -1], '-180': [-1, 0] }[g]; return { enun: '¿Cuáles son las coordenadas del punto ' + M('P(' + g + '^\\circ)') + ' del círculo unitario?', campos: [{ et: 'x = cos θ', v: P[0] }, { et: 'y = sen θ', v: P[1] }], resp: [['Ángulo cuadrantal', 'El lado final está sobre un eje y corta al círculo en ' + M('(' + P[0] + ',\\ ' + P[1] + ')')]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labGiro, labPunto, ejAng, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
