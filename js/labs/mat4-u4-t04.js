/* LABORATORIOS · MAT4-U4-T04 (4.4 Razones trigonométricas para cualquier ángulo) · Aprendizajes 5 y 6.
   Punto cualquiera del lado final (lab), ángulo de referencia con triángulos notables (lab, animación),
   valores exactos en radianes (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, f = X.fmt, el = X.el, COL = X.COL;
  var MOR = '#6A1B9A', VER = '#2E7D32', NAR = COL.par, rad = X.radDe, piTex = X.piTex;
  var mod360 = function (g) { return ((g % 360) + 360) % 360; };
  var CUAD = ['', 'I', 'II', 'III', 'IV'];
  var NOT = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330];
  /* TeX exacto → texto plano: \tfrac{\sqrt{3}}{2} → √3/2 */
  function plano(t) { return t == null ? null : t.replace(/\\sqrt\{(\d+)\}/g, '√$1').replace(/\\tfrac\{([^}]*)\}\{([^}]*)\}/g, '$1/$2').replace(/^-/, '−'); }
  function signo(v) { return Math.abs(v) < 1e-9 ? '0' : v > 0 ? '+' : '−'; }
  function donde(g) { var q = X.cuadrante(g), c = mod360(g); return q ? 'cuadrante ' + CUAD[q] : c === 0 ? 'eje x positivo' : c === 90 ? 'eje y positivo' : c === 180 ? 'eje x negativo' : 'eje y negativo'; }
  function panel(svg, lineas, x) { var g = el('g', {}, svg); lineas.forEach(function (L, i) { el('text', { x: x || 412, y: 46 + i * 30, class: L[2] ? 'mx-lbl' : 'mx-tick', fill: L[1] || '#1f2937', 'font-weight': L[2] ? 700 : 500, text: L[0] }, g); }); return g; }

  /* ---------- Lab: punto cualquiera (x, y) ---------- */
  function labXy() {
    var raiz = $('#lab-xy'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), P = [-3, 4], dyn = [];
    var Cc = X.cart(svg, { W: 640, H: 360, x0: -7, x1: 7, y0: -5, y1: 5, step: 1, ystep: 1, eq: true }); X.recorta(Cc);
    function rTex(n) { return X.raizTex(n); }
    function actualiza() {
      dyn.forEach(function (e) { if (e && e.parentNode) e.parentNode.removeChild(e); }); dyn = [];
      var x = P[0], y = P[1], n = x * x + y * y, r = Math.sqrt(n), th = Math.atan2(y, x), g = mod360(th * 180 / Math.PI), k = 20 / r;
      dyn.push(Cc.seg(0, 0, x * k, y * k, { col: MOR, w: 1.6, dash: '6 5' }));
      dyn.push(X.curva(Cc, function (t) { return 0.7 * Math.cos(t); }, function (t) { return 0.7 * Math.sin(t); }, 0, rad(g), { col: NAR, w: 2.5 }));
      dyn.push(Cc.seg(x, 0, x, y, { col: COL.res, w: 3.5 })); dyn.push(Cc.seg(0, 0, x, 0, { col: COL.x, w: 3.5 })); dyn.push(Cc.seg(0, 0, x, y, { col: MOR, w: 3.5 }));
      dyn.push(Cc.txt(x / 2, 0, 'x = ' + x, { dy: y >= 0 ? 36 : -24, col: COL.x, cls: 'mx-tick' }));
      dyn.push(Cc.txt(x, y / 2, 'y = ' + y, { dx: x >= 0 ? 8 : -8, anchor: x >= 0 ? 'start' : 'end', col: COL.res, cls: 'mx-tick' }));
      dyn.push(Cc.txt(x / 2, y / 2, 'r', { dx: -y * 3, dy: x * 3 + 4, col: MOR }));
      var rt = rTex(n), fr = function (a) { return '\\dfrac{' + a + '}{' + rt + '}'; };
      res.innerHTML = '<p class="mb-1">' + M('P(' + x + ',\\ ' + y + ')') + ', ' + M('r = \\sqrt{(' + x + ')^2 + (' + y + ')^2} = \\sqrt{' + n + '}' + (rt !== '\\sqrt{' + n + '}' ? ' = ' + rt : '')) + ', ' + M('\\theta \\approx ' + f(g, 1) + '^\\circ') + ' (' + donde(g) + ').</p>' +
        MD('\\operatorname{sen}\\theta = ' + fr(y) + ' \\approx ' + f(y / r, 4) + ',\\qquad \\cos\\theta = ' + fr(x) + ' \\approx ' + f(x / r, 4) + ',\\qquad \\tan\\theta = ' + (x === 0 ? '\\text{no definida}' : '\\dfrac{' + y + '}{' + x + '} \\approx ' + f(y / x, 4))) +
        '<p class="mb-0 small">Si mueves el punto sobre la misma semirrecta punteada (por ejemplo, al doble de distancia), ' + M('x') + ', ' + M('y') + ' y ' + M('r') + ' cambian en la misma proporción y las razones no cambian.</p>';
      Util.tex(res);
    }
    actualiza();
    Cc.drag(P[0], P[1], function (x, y) { if (x === 0 && y === 0) return false; P = [x, y]; actualiza(); }, { col: MOR, snap: 1, label: 'P', aria: 'Punto P del lado final; usa las flechas' });
  }

  /* ---------- Triángulo de referencia en el círculo unitario ---------- */
  function triRef(Cc, g, op) {
    op = op || {}; var th = rad(mod360(g)), c = Math.cos(th), s = Math.sin(th), q = X.cuadrante(g), ref = X.refAng(g);
    if (q && op.tri !== false) Cc.poly([[0, 0], [c, 0], [c, s]], { fill: 'rgba(46,125,50,.12)', col: 'none' });
    if (op.lados !== false) { Cc.seg(0, 0, c, 0, { col: COL.x, w: 4 }); Cc.seg(c, 0, c, s, { col: COL.res, w: 4 }); }
    if (q && op.ref !== false) { var a0 = q === 1 ? 0 : q === 4 ? 2 * Math.PI : Math.PI, a1 = th;
      X.curva(Cc, function (t) { return 0.3 * Math.cos(t); }, function (t) { return 0.3 * Math.sin(t); }, a0, a1, { col: VER, w: 3.5 });
      var am = (a0 + a1) / 2; Cc.txt(0.45 * Math.cos(am), 0.45 * Math.sin(am), ref + '°', { dy: 5, col: VER, cls: 'mx-tick' }); }
    if (op.etq !== false) {
      var ce = plano(X.cosExacto(g)), se = plano(X.senExacto(g));
      Cc.txt(c / 2, 0, ce || f(c, 3), { dy: s >= 0 ? 20 : -10, col: COL.x, cls: 'mx-tick' });
      Cc.txt(c, s / 2, se || f(s, 3), { dx: c >= 0 ? 10 : -10, anchor: c >= 0 ? 'start' : 'end', col: COL.res, cls: 'mx-tick' });
    }
  }

  /* ---------- Lab: ángulo de referencia ---------- */
  function labRef() {
    var raiz = $('#lab-ref'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), an = null, S;
    function dibuja(g) {
      X.clear(svg); svg.setAttribute('viewBox', '0 0 640 400');
      var Cc = X.circulo(X.anida(svg, 0, 0, 400, 400), rad(g), { W: 400, H: 400, proy: false, etq: 'P', ventana: { labels: false } }).Cc; triRef(Cc, g);
      var q = X.cuadrante(g), th = rad(g), ce = plano(X.cosExacto(g)), se = plano(X.senExacto(g)), te = plano(X.tanExacto(g));
      panel(svg, [['θ = ' + g + '° = ' + X.piTxt(th) + ' rad', NAR, 1], ['Lado final: ' + donde(g)], ['Ángulo de referencia: ' + X.refAng(g) + '°', VER], ['cos θ = ' + (ce || f(Math.cos(th), 4)), COL.x], ['sen θ = ' + (se || f(Math.sin(th), 4)), COL.res], ['tan θ = ' + (X.tanExacto(g) === null ? 'no definida' : te || f(Math.tan(th), 4)), MOR], ['Signos (cos, sen): (' + signo(Math.cos(th)) + ', ' + signo(Math.sin(th)) + ')']]);
    }
    function resumen(g) {
      var q = X.cuadrante(g), ref = X.refAng(g), regla = ['', '\\theta_{\\text{ref}} = \\theta', '\\theta_{\\text{ref}} = 180^\\circ - \\theta', '\\theta_{\\text{ref}} = \\theta - 180^\\circ', '\\theta_{\\text{ref}} = 360^\\circ - \\theta'][q];
      var ce = X.cosExacto(g), se = X.senExacto(g);
      res.innerHTML = '<p class="mb-0">' + (q ? 'Cuadrante ' + CUAD[q] + ': ' + M(regla + ' = ' + ref + '^\\circ') + '. El triángulo verde es el ' + (ref === 45 ? '45°-45°-90°' : ref === 30 || ref === 60 ? '30°-60°-90°' : 'de referencia') + '; sus catetos dan los valores absolutos y el cuadrante, los signos: ' : 'Ángulo cuadrantal: el punto está sobre un eje. ') +
        M('\\cos ' + g + '^\\circ = ' + (ce || f(Math.cos(rad(g)), 4)) + ',\\ \\operatorname{sen} ' + g + '^\\circ = ' + (se || f(Math.sin(rad(g)), 4))) + '.</p>';
      Util.tex(res);
    }
    S = X.sliders($('.ctl', raiz), [['g', 'Ángulo θ (grados)', 0, 360, 15, 150]], function (v) { if (an) { an.stop(); an = null; } dibuja(v.g); resumen(v.g); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); var last = -1; an = X.anima(NOT.length * 1300, function (t) { var k = Math.min(NOT.length - 1, Math.floor(t * NOT.length)); if (k !== last) { last = k; dibuja(NOT[k]); resumen(NOT[k]); } }, function () { an = null; }); });
  }

  /* ---------- EJ: valores exactos ---------- */
  function ejExacto() {
    X.ejemplo({
      raiz: '#ej-exacto', id: 'MAT4-U4-T04-EJ01', propuesta: { r: '5pi/6' },
      validar: function (v) { var p = X.leePi(v.r); if (!p || !p.pi) return 'Escribe el ángulo con π, por ejemplo 5pi/6 o -3π/4.'; if (!p.q || [1, 2, 3, 4, 6].indexOf(p.q[1]) < 0) return 'El denominador debe ser 1, 2, 3, 4 o 6 (ángulos notables).'; if (Math.abs(p.v) > 12 * Math.PI) return 'Usa un ángulo entre −12π y 12π.'; return null; },
      preparar: function (v) { var p = X.leePi(v.r), g = Math.round(p.q[0] * 180 / p.q[1]); return { th: p.v, g: g, c: mod360(g), q: X.cuadrante(g), ref: X.refAng(g) }; },
      resumen: function (o) { var t = piTex(o.th), te = X.tanExacto(o.g); return MD('\\operatorname{sen}' + t + ' = ' + X.senExacto(o.g) + ',\\quad \\cos' + t + ' = ' + X.cosExacto(o.g) + ',\\quad \\tan' + t + ' = ' + (te === null ? '\\text{no definida}' : te)); },
      pasos: function (o) {
        var st = [], t = piTex(o.th), ct = piTex(rad(o.c)), k = (o.g - o.c) / 360, rt = piTex(rad(o.ref));
        st.push(['1. En grados', M(t + '\\cdot\\dfrac{180^\\circ}{\\pi} = ' + o.g + '^\\circ') + ' (opcional, ayuda a ubicarlo).']);
        st.push(['2. Coterminal entre 0 y 2π', k === 0 ? 'Ya está entre ' + M('0') + ' y ' + M('2\\pi') + '.' : M(t + (k > 0 ? ' - ' : ' + ') + piTex(2 * Math.PI * Math.abs(k)) + ' = ' + ct) + ': tiene el mismo lado final.']);
        st.push(['3. Cuadrante', o.q ? 'El lado final está en el cuadrante <b>' + CUAD[o.q] + '</b>: ' + M('\\cos') + ' ' + (o.q === 1 || o.q === 4 ? 'positivo' : 'negativo') + ', ' + M('\\operatorname{sen}') + ' ' + (o.q <= 2 ? 'positivo' : 'negativo') + '.' : 'Ángulo cuadrantal: el lado final está sobre el ' + donde(o.g) + '.']);
        if (o.q) {
          var regla = ['', ct, '\\pi - ' + ct, ct + ' - \\pi', '2\\pi - ' + ct][o.q];
          st.push(['4. Ángulo de referencia', M('\\theta_{\\text{ref}} = ' + regla + ' = ' + rt) + ' (' + o.ref + '°).']);
          st.push(['5. Triángulo notable', 'En el triángulo de ' + o.ref + '°: ' + M('\\operatorname{sen}' + rt + ' = ' + X.senExacto(o.ref) + ',\\ \\cos' + rt + ' = ' + X.cosExacto(o.ref)) + '.']);
        } else st.push(['4. Coordenadas del punto', 'El punto del círculo unitario es ' + M('(' + X.cosExacto(o.g) + ',\\ ' + X.senExacto(o.g) + ')') + '.']);
        var te = X.tanExacto(o.g);
        st.push([(o.q ? '6' : '5') + '. Resultado con signos', MD('\\operatorname{sen}' + t + ' = ' + X.senExacto(o.g) + ',\\qquad \\cos' + t + ' = ' + X.cosExacto(o.g) + ',\\qquad \\tan' + t + ' = ' + (te === null ? '\\dfrac{' + X.senExacto(o.g) + '}{0}\\ \\text{no definida}' : '\\dfrac{\\operatorname{sen}}{\\cos} = ' + te))]);
        return st;
      },
      dibujar: function (o, i, rz) {
        var svg = $('svg.mx-fig', rz), n = i < 0 ? 9 : i; X.clear(svg); svg.setAttribute('viewBox', '0 0 640 400');
        var Cc = X.circulo(X.anida(svg, 0, 0, 400, 400), n >= 1 ? rad(o.c) : o.th, { W: 400, H: 400, proy: false, etq: 'P', ventana: { labels: false } }).Cc;
        if (n >= 2 && o.q) Cc.poly([[0, 0], [1.4 * Math.cos((o.q - 1) * Math.PI / 2), 1.4 * Math.sin((o.q - 1) * Math.PI / 2)], [1.98 * Math.cos((o.q - 0.5) * Math.PI / 2), 1.98 * Math.sin((o.q - 0.5) * Math.PI / 2)], [1.4 * Math.cos(o.q * Math.PI / 2), 1.4 * Math.sin(o.q * Math.PI / 2)]], { fill: 'rgba(106,27,154,.07)', col: 'none' });
        if (n >= 3) triRef(Cc, o.g, { etq: n >= 4, lados: n >= 4 || !o.q });
        var L = [['θ = ' + X.piTxt(o.th) + ' (' + o.g + '°)', NAR, 1]];
        if (n >= 1) L.push(['Coterminal: ' + X.piTxt(rad(o.c))]); if (n >= 2) L.push(['Lado final: ' + donde(o.g)]); if (n >= 3 && o.q) L.push(['Referencia: ' + X.piTxt(rad(o.ref)) + ' (' + o.ref + '°)', VER]);
        if (n >= (o.q ? 5 : 4)) { var te = X.tanExacto(o.g); L.push(['sen θ = ' + plano(X.senExacto(o.g)), COL.res, 1]); L.push(['cos θ = ' + plano(X.cosExacto(o.g)), COL.x, 1]); L.push(['tan θ = ' + (te === null ? 'no definida' : plano(te)), MOR, 1]); }
        panel(svg, L);
      }
    });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var q = R.int(1, 4), s = [['+', '+'], ['−', '+'], ['−', '−'], ['+', '−']][q - 1], t = function (p) { return '(' + p[0] + ', ' + p[1] + ')'; }; return X.opcion('En el cuadrante ' + CUAD[q] + ', ¿qué signos tienen ' + M('(\\cos\\theta,\\ \\operatorname{sen}\\theta)') + '?', t(s), ['(+, +)', '(−, +)', '(−, −)', '(+, −)'], [['Coordenadas', 'En el cuadrante ' + CUAD[q] + ' el punto tiene ' + M('x') + ' ' + (s[0] === '+' ? 'positiva' : 'negativa') + ' y ' + M('y') + ' ' + (s[1] === '+' ? 'positiva' : 'negativa') + '.']]); },
    function () { var g = R.pick([120, 135, 150, 210, 225, 240, 300, 315, 330, 160, 250, 290]); return { enun: '¿Cuál es el ángulo de referencia de ' + M(g + '^\\circ') + '? (en grados)', campos: [{ et: 'Grados', v: X.refAng(g) }], resp: [['Ángulo agudo con el eje x', 'Cuadrante ' + CUAD[X.cuadrante(g)] + ': ' + M('\\theta_{\\text{ref}} = ' + X.refAng(g) + '^\\circ')]] }; },
    function () { var g = R.pick([120, 135, 150, 210, 225, 240, 300, 315, 330]), th = rad(g), v = Math.sin(th); return { enun: 'Calcula el valor exacto de ' + M('\\operatorname{sen}' + piTex(th)) + ' (puedes escribir sqrt(3)/2).', campos: [{ et: 'Valor', v: v, tol: 1e-4, ph: 'ej. -sqrt(2)/2' }], resp: [['Referencia y signo', 'Referencia ' + M(X.refAng(g) + '^\\circ') + ', cuadrante ' + CUAD[X.cuadrante(g)] + ': ' + M('\\operatorname{sen}' + piTex(th) + ' = ' + X.senExacto(g))]] }; },
    function () { var g = R.pick([120, 135, 150, 210, 225, 240, 300, 315, 330, 180, 270]), th = rad(g) + 2 * Math.PI * R.pick([0, 1, -1]), v = Math.cos(th); return { enun: 'Calcula el valor exacto de ' + M('\\cos\\left(' + piTex(th) + '\\right)') + '.', campos: [{ et: 'Valor', v: v, tol: 1e-4, ph: 'ej. -1/2' }], resp: [['Coterminal y referencia', M(piTex(th)) + ' es coterminal con ' + M(g + '^\\circ') + ': ' + M('\\cos = ' + X.cosExacto(g))]] }; },
    function () { var P = R.pick([[-3, 4], [3, -4], [-4, -3], [5, -12], [-12, 5], [-6, 8]]), r = Math.sqrt(P[0] * P[0] + P[1] * P[1]); return { enun: 'El lado final de ' + M('\\theta') + ' pasa por ' + M('(' + P[0] + ',\\ ' + P[1] + ')') + '. Calcula ' + M('\\operatorname{sen}\\theta') + ' y ' + M('\\cos\\theta') + '.', campos: [{ et: 'sen θ', v: [P[1], r] }, { et: 'cos θ', v: [P[0], r] }], resp: [['r = √(x² + y²)', M('r = ' + r + ',\\ \\operatorname{sen}\\theta = \\tfrac{' + P[1] + '}{' + r + '},\\ \\cos\\theta = \\tfrac{' + P[0] + '}{' + r + '}')]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labXy, labRef, ejExacto, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
