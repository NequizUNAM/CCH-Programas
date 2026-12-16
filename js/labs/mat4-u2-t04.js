/* LABORATORIOS · MAT4-U2-T04 (2.4 Problemas de aplicación: funciones racionales) · Aprendizaje 6.
   Resistencias en paralelo (lab), ley de Boyle con émbolo animado (lab), fuerza de cuadrado inverso (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, $$ = X.$$, R = X.R, C = X.C, f = X.fmt, vt = X.vtex, el = X.el, COL = X.COL;

  /* lectura que acepta notación científica: 5.9722e24, 5.9722×10^24, 2*10^-6 */
  function leeN(s) {
    var t = String(s == null ? '' : s).trim().replace(/\s+/g, '').replace(/−/g, '-').replace(/,/g, '.').replace(/(×|\*|x)10\^?\(?(-?\d+)\)?$/i, 'e$2');
    if (t === '') return null; var v = Number(t); if (isFinite(v)) return v; v = X.parseNum(s); return v === null || !isFinite(v) ? null : v;
  }
  /* número en notación científica para KaTeX */
  function cient(x, d) {
    d = d == null ? 4 : d; if (x === 0) return '0'; var e = Math.floor(Math.log10(Math.abs(x)));
    if (e >= -2 && e <= 4) return f(x, Math.max(0, d - 1 - e));
    var m = +(x / Math.pow(10, e)).toFixed(d - 1); if (Math.abs(m) >= 10) { m /= 10; e++; }
    return String(m) + '\\times 10^{' + e + '}';
  }
  var cp = function (x) { var t = cient(x); return x < 0 || /times/.test(t) ? '(' + t + ')' : t; };

  /* ---------- Lab: dos resistencias en paralelo ---------- */
  function zigzag(g, x, y1, y2, col) {
    var n = 6, h = (y2 - y1) / (n + 2), d = 'M' + x + ',' + y1 + 'v' + h;
    for (var i = 0; i < n; i++) d += 'l' + (i % 2 ? -12 : 12) + ',' + h / 2 + 'l' + (i % 2 ? 12 : -12) + ',' + h / 2;
    d += 'V' + y2; el('path', { d: d, fill: 'none', stroke: col, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
  }
  function labPar() {
    var raiz = $('#lab-par'); if (!raiz) return; var svgs = $$('svg', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['a', 'R₁ (Ω)', 5, 100, 5, 30], ['b', 'R₂ (Ω)', 5, 200, 5, 60]], function (v) {
      var R1 = v.a, R2 = v.b, Rq = R1 * R2 / (R1 + R2), s = svgs[0]; X.clear(s); s.setAttribute('viewBox', '0 0 640 150');
      var w = { fill: 'none', stroke: '#334155', 'stroke-width': 2.5 }, g = el('g', {}, s);
      el('path', Object.assign({ d: 'M90,30H440M90,125H440M90,30V62M90,93V125M260,30V125M260,30' }, w), g);
      el('line', { x1: 74, x2: 106, y1: 64, y2: 64, stroke: '#334155', 'stroke-width': 3 }, g); el('line', { x1: 82, x2: 98, y1: 76, y2: 76, stroke: '#334155', 'stroke-width': 5 }, g);
      el('path', Object.assign({ d: 'M90,76V93' }, w), g);
      el('text', { x: 62, y: 74, 'text-anchor': 'end', class: 'mx-tick', text: 'V' }, g);
      el('rect', { x: 250, y: 28, width: 20, height: 99, fill: '#fff' }, g); el('rect', { x: 430, y: 28, width: 20, height: 99, fill: '#fff' }, g);
      el('path', Object.assign({ d: 'M260,30H440M260,125H440' }, w), g);
      zigzag(g, 260, 30, 125, COL.x); zigzag(g, 440, 30, 125, COL.y);
      el('circle', { cx: 260, cy: 30, r: 4, fill: '#334155' }, g); el('circle', { cx: 260, cy: 125, r: 4, fill: '#334155' }, g);
      el('text', { x: 282, y: 82, class: 'mx-lbl', fill: COL.x, text: 'R₁ = ' + f(R1) + ' Ω' }, g);
      el('text', { x: 462, y: 82, class: 'mx-lbl', fill: COL.y, text: 'R₂ = ' + f(R2) + ' Ω' }, g);
      el('text', { x: 630, y: 140, 'text-anchor': 'end', class: 'mx-lbl', fill: COL.sol, text: 'R = ' + f(Rq, 2) + ' Ω' }, g);
      var y1 = Math.ceil(R1 * 1.3 / 10) * 10, Cc = X.cart(svgs[1], { W: 640, H: 300, x0: -12, x1: 210, y0: -y1 * 0.12, y1: y1, step: 10, lstep: 40, xn: 'R₂ (Ω)', yn: 'R (Ω)' }); X.recorta(Cc);
      Cc.hline(R1, { col: COL.sol }); Cc.txt(200, R1, 'R = R₁ = ' + f(R1), { col: COL.sol, dy: -8, anchor: 'end' });
      Cc.plot(function (x) { return R1 * x / (R1 + x); }, { from: 0, to: 210, col: COL.x });
      Cc.seg(R2, 0, R2, Rq, { col: COL.y, dash: '4 4', w: 1.6 }); Cc.pt(R2, Rq, { col: COL.sol, r: 7, label: '(' + f(R2) + ', ' + f(Rq, 2) + ')', anchor: R2 > 150 ? 'end' : 'start', dx: R2 > 150 ? -10 : 8, dy: 22 });
      res.innerHTML = '<p class="mb-1">' + M('R(R_2) = \\dfrac{R_1R_2}{R_1 + R_2} = \\dfrac{' + C('x', vt(R1)) + '\\cdot ' + C('y', vt(R2)) + '}{' + C('x', vt(R1)) + ' + ' + C('y', vt(R2)) + '} = ' + C('sol', f(Rq, 3)) + '\\ \\Omega') + '.</p>' +
        '<p class="mb-1">Con ' + M('R_1 = ' + vt(R1)) + ' fija, al crecer ' + M('R_2') + ':</p>' + X.tablaFx([10, 100, 1000, 10000], function (x) { return R1 * x / (R1 + x); }, { xn: 'R_2', yn: 'R', fy: function (y) { return f(y, 3); } }) +
        '<ul class="mb-0"><li>' + M('R') + ' siempre es menor que la menor de las dos (' + M(f(Rq, 2) + ' < ' + f(Math.min(R1, R2))) + ').</li><li>Se acerca a ' + M('R_1') + ' sin alcanzarla: ' + M('R = R_1') + ' es la <b>asíntota horizontal</b> (morada).</li>' + (R1 === R2 ? '<li>Con resistencias iguales, ' + M('R = \\tfrac{R_1}{2}') + '.</li>' : '') + '</ul>';
      Util.tex(res);
    });
  }

  /* ---------- Lab: ley de Boyle con émbolo ---------- */
  function labBoyle() {
    var raiz = $('#lab-boyle'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), box = $('.ctl', raiz), K = 200, an = null, traza = [];
    var semilla = 7, rnd = function () { semilla = (semilla * 16807) % 2147483647; return (semilla - 1) / 2147483646; }, part = [];
    for (var i = 0; i < 46; i++) part.push([rnd(), rnd()]);
    function dibuja(V) {
      var P = K / V; X.clear(svg); svg.setAttribute('viewBox', '0 0 640 300');
      var x0 = 40, w = 150, yb = 270, top = yb - V * 22, g = el('g', {}, svg);
      el('rect', { x: x0, y: 36, width: w, height: yb - 36, rx: 4, fill: '#f8fafc', stroke: '#334155', 'stroke-width': 3 }, g);
      el('rect', { x: x0 + 3, y: top, width: w - 6, height: yb - top - 2, fill: 'rgba(239,108,0,' + Math.min(0.45, 0.06 + P / 600) + ')' }, g);
      part.forEach(function (p) { el('circle', { cx: x0 + 10 + p[0] * (w - 20), cy: top + 8 + p[1] * (yb - top - 16), r: 3.5, fill: COL.par }, g); });
      el('rect', { x: x0 + 3, y: top - 12, width: w - 6, height: 12, fill: '#64748b' }, g);
      el('rect', { x: x0 + w / 2 - 5, y: 14, width: 10, height: top - 26, fill: '#94a3b8' }, g);
      el('rect', { x: x0 + w / 2 - 30, y: 8, width: 60, height: 10, rx: 3, fill: '#64748b' }, g);
      el('text', { x: x0 + w + 10, y: top + 4, class: 'mx-tick', text: 'V = ' + f(V, 2) + ' L' }, g);
      el('text', { x: x0 + w / 2, y: 292, 'text-anchor': 'middle', class: 'mx-lbl', fill: COL.sol, text: 'P = ' + f(P, 1) + ' kPa' }, g);
      var sub = el('svg', { x: 245, y: 0, width: 395, height: 300 }, svg);
      var Cc = X.cart(sub, { W: 395, H: 300, x0: -0.6, x1: 11, y0: -20, y1: 230, step: 1, lstep: 2, ystep: 25, lystep: 50, xn: 'V (L)', yn: 'P (kPa)' }); X.recorta(Cc);
      Cc.plot(function (x) { return K / x; }, { from: 0.85, to: 11, col: '#94a3b8', w: 2, dash: '6 5' });
      if (traza.length > 1) Cc.plot(function (x) { return K / x; }, { from: Math.min.apply(null, traza), to: Math.max.apply(null, traza), col: COL.x });
      Cc.rect(0, 0, V, P, { fill: 'rgba(239,108,0,.12)', col: COL.par, w: 1 });
      Cc.pt(V, P, { col: COL.sol, r: 7, label: '(' + f(V, 2) + ', ' + f(P, 1) + ')', anchor: V < 4 ? 'start' : 'end', dx: V < 4 ? 10 : -10 });
    }
    function resumen(V) {
      res.innerHTML = '<p class="mb-1">' + M('P = \\dfrac{200}{V}') + ': con ' + M('V = ' + f(V, 2)) + ' L, ' + M(C('sol', 'P = ' + f(K / V, 2)) + '\\ \\text{kPa}') + '. El rectángulo naranja tiene área ' + M('P\\cdot V = 200') + ' en cualquier posición.</p>' +
        X.tablaFx([10, 5, 4, 2, 1], function (x) { return K / x; }, { xn: 'V\\ (\\text{L})', yn: 'P\\ (\\text{kPa})' }) +
        '<p class="mb-0">Al reducir el volumen a la mitad, la presión se duplica: es una <b>variación inversa</b>, una función racional con asíntotas ' + M('V = 0') + ' y ' + M('P = 0') + '. Las partículas no cambian; solo chocan más seguido contra las paredes. <i>Modelo ilustrativo</i> (gas ideal a temperatura constante).</p>';
      Util.tex(res);
    }
    var ctl = X.sliders(box, [['V', 'Volumen V (L)', 1, 10, 0.5, 5]], function (v) { if (an) { an.stop(); an = null; } traza = []; dibuja(v.V); resumen(v.V); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () {
      if (an) an.stop(); traza = [10];
      an = X.anima(4500, function (t) { var V = 10 - 9 * X.suave(t); traza.push(V); $('.s-V', box).value = V; $('.v-V', box).textContent = f(V, 2); dibuja(V); }, function () { an = null; resumen(1); });
    });
  }

  /* ---------- EJ: fuerza de cuadrado inverso ---------- */
  var LEY = {
    g: { K: 6.6743e-11, Kt: 'G', Kv: '6.674\\,30\\times 10^{-11}', a: 'm_1', b: 'm_2', u: 'kg', nom: 'gravitación universal' },
    c: { K: 8.99e9, Kt: 'k', Kv: '8.99\\times 10^{9}', a: 'q_1', b: 'q_2', u: 'C', nom: 'Coulomb' }
  };
  function ejGrav() {
    var raiz = $('#ej-grav');
    X.ejemplo({
      raiz: raiz, id: 'MAT4-U2-T04-EJ01', propuesta: { ley: 'g', m1: '5.9722e24', m2: '7.346e22', r: '3.844e8' },
      validar: function (v) {
        var a = leeN(v.m1), b = leeN(v.m2), r = leeN(v.r);
        if (a === null || b === null || r === null) return 'Escribe números; para potencias de 10 usa, por ejemplo, <b>5.9722e24</b> o <b>2e-6</b>.';
        if (r <= 0) return '<b>Restricción:</b> la distancia ' + M('r') + ' debe ser positiva (con ' + M('r = 0') + ' la fórmula no está definida: asíntota vertical).';
        if (v.ley === 'g' && (a <= 0 || b <= 0)) return 'Las masas deben ser positivas.';
        if (v.ley === 'c' && (a === 0 || b === 0)) return 'Las cargas no pueden ser 0 (no habría fuerza eléctrica).';
        return null;
      },
      preparar: function (v) { var L = LEY[v.ley] || LEY.g, a = leeN(v.m1), b = leeN(v.m2), r = leeN(v.r); return { L: L, c: v.ley === 'c', a: a, b: b, r: r, F: L.K * a * b / (r * r) }; },
      resumen: function (o) { return MD('F = ' + o.L.Kt + '\\dfrac{' + o.L.a + o.L.b + '}{r^2} \\approx ' + cient(Math.abs(o.F)) + '\\ \\text{N}') + (o.c ? '<p class="text-center mb-0">' + (o.F > 0 ? 'Cargas del mismo signo: se <b>repelen</b>.' : 'Cargas de signo contrario: se <b>atraen</b>.') + '</p>' : ''); },
      pasos: function (o) {
        var L = o.L, F = Math.abs(o.F), st = [];
        st.push(['1. Ley y constante', 'Ley de ' + L.nom + ': ' + M('F = ' + L.Kt + '\\dfrac{' + L.a + L.b + '}{r^2}') + ' con ' + M(L.Kt + ' = ' + L.Kv) + '. Unidades: ' + L.u + ' y metros; la fuerza sale en newtons.']);
        st.push(['2. Sustituye', M('F = ' + L.Kv.replace(/^(.*)$/, '($1)') + '\\cdot\\dfrac{' + C('x', cp(o.a)) + '\\cdot ' + C('y', cp(o.b)) + '}{' + C('par', cp(o.r)) + '^2}')]);
        st.push(['3. Calcula', M('r^2 = ' + cient(o.r * o.r)) + ', ' + M(L.a + L.b + ' = ' + cient(o.a * o.b)) + '. ' + MD(C('sol', 'F \\approx ' + cient(F) + '\\ \\text{N}')) +
          (o.c ? (o.F > 0 ? 'El producto de cargas es positivo: fuerza de <b>repulsión</b>.' : 'El producto de cargas es negativo: fuerza de <b>atracción</b>.') : 'La gravedad siempre es atractiva.')]);
        var ks = [0.5, 1, 2, 3, 4];
        st.push(['4. Cuadrado inverso', 'Si la distancia se multiplica por ' + M('n') + ', la fuerza se divide entre ' + M('n^2') + ':' +
          '<div class="table-responsive"><table class="table table-sm tabla-mx text-center mb-1"><thead><tr><th>' + M('r') + '</th>' + ks.map(function (k) { return '<th>' + M((k === 1 ? '' : vt(k)) + 'r') + '</th>'; }).join('') + '</tr></thead><tbody><tr><th>' + M('F') + '</th>' +
          ks.map(function (k) { return '<td>' + M(k === 1 ? 'F' : k < 1 ? vt(1 / (k * k)) + 'F' : '\\tfrac{F}{' + k * k + '}') + '</td>'; }).join('') + '</tr><tr><th>N</th>' + ks.map(function (k) { return '<td>' + M(cient(F / (k * k), 3)) + '</td>'; }).join('') + '</tr></tbody></table></div>' +
          'En la gráfica, ' + M('\\tfrac{F}{F_0}') + ' contra ' + M('\\tfrac{r}{r_0}') + ' es ' + M('y = \\tfrac{1}{x^2}') + ': racional con asíntotas en los dos ejes.']);
        return st;
      },
      dibujar: function (o, i, rz) {
        var Cc = X.cart($('svg.mx-fig', rz), { W: 640, H: 300, x0: -0.25, x1: 4.6, y0: -0.5, y1: 5, step: 0.5, lstep: 1, ystep: 0.5, lystep: 1, xn: 'r / r₀', yn: 'F / F₀' }); X.recorta(Cc);
        var todo = i < 0 || i >= 3;
        Cc.plot(function (x) { return 1 / (x * x); }, { from: 0.4, to: 4.6, col: COL.x, anim: i === 3 });
        Cc.pt(1, 1, { col: COL.sol, r: 7, label: 'F₀ = ' + cient(Math.abs(o.F), 3).replace('\\times 10^{', '×10^').replace('}', '') + ' N', dx: 10, dy: -6 });
        if (todo) [0.5, 2, 3, 4].forEach(function (k) { Cc.pt(k, 1 / (k * k), { col: k < 1 ? COL.res : COL.y, r: 5.5, label: k < 1 ? '4F₀' : 'F₀/' + k * k, dx: k < 1 ? 10 : -6, dy: k < 1 ? 4 : -12, anchor: k < 1 ? 'start' : 'middle' }); });
      }
    });
    if (raiz) { var s = $('select[name="ley"]', raiz); if (s) s.addEventListener('change', function () { var d = s.value === 'c' ? ['2e-6', '2e-6', '0.05'] : ['5.9722e24', '7.346e22', '3.844e8'];['m1', 'm2', 'r'].forEach(function (k, j) { var inp = $('[name="' + k + '"]', raiz); if (inp) inp.value = d[j]; }); }); }
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var n = R.pick([2, 3, 4, 5]); return { enun: 'Si la distancia entre dos cargas se multiplica por ' + n + ', ¿entre cuánto se divide la fuerza eléctrica?', campos: [{ et: 'Se divide entre', v: n * n }], resp: [['Cuadrado inverso', M('F = k\\dfrac{q_1q_2}{(' + n + 'r)^2} = \\dfrac{1}{' + n * n + '}\\cdot k\\dfrac{q_1q_2}{r^2}')]] }; },
    function () { var p = R.pick([[6, 3], [12, 6], [10, 15], [20, 30], [4, 12], [30, 60], [10, 40], [12, 24]]); return { enun: 'Dos resistencias de ' + p[0] + ' Ω y ' + p[1] + ' Ω se conectan en paralelo. ¿Cuál es la resistencia equivalente?', campos: [{ et: 'R (Ω)', v: p[0] * p[1] / (p[0] + p[1]) }], resp: [['Fórmula', M('R = \\dfrac{' + p[0] + '\\cdot ' + p[1] + '}{' + p[0] + ' + ' + p[1] + '} = \\dfrac{' + p[0] * p[1] + '}{' + (p[0] + p[1]) + '} = ' + vt(p[0] * p[1] / (p[0] + p[1])))]] }; },
    function () { var V = R.pick([6, 9, 12, 24]), Rr = R.pick([2, 3, 4, 6, 8, 12]); return { enun: 'Con un voltaje de ' + V + ' V, ¿qué corriente circula por una resistencia de ' + Rr + ' Ω? (Ley de Ohm)', campos: [{ et: 'I (A)', v: V / Rr }], resp: [['Ohm', M('I = \\dfrac{V}{R} = \\dfrac{' + V + '}{' + Rr + '} = ' + vt(V / Rr)) + ' A']] }; },
    function () { var V2 = R.pick([2, 3, 4, 12]); return { enun: 'Un gas ocupa 6 L a 100 kPa. A temperatura constante se lleva a ' + V2 + ' L. ¿Cuál es su nueva presión? (Ley de Boyle)', campos: [{ et: 'P (kPa)', v: 600 / V2 }], resp: [['PV constante', M('100\\cdot 6 = P\\cdot ' + V2 + '\\ \\Rightarrow\\ P = \\dfrac{600}{' + V2 + '} = ' + vt(600 / V2))]] }; },
    function () { var R1 = R.pick([10, 20, 47, 100]); return X.opcion('En ' + M('R(R_2) = \\dfrac{' + R1 + 'R_2}{' + R1 + ' + R_2}') + ', ¿a qué valor se acerca ' + M('R') + ' cuando ' + M('R_2') + ' crece mucho?', M(R1), [M('0'), M(R1 / 2), M('\\infty')], [['Asíntota horizontal', 'Grados iguales en ' + M('R_2') + ': ' + M('\\dfrac{' + R1 + '}{1} = ' + R1) + '.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labPar, labBoyle, ejGrav, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
