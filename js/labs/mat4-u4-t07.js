/* LABORATORIOS · MAT4-U4-T07 (4.7 Problemas de aplicación) · Aprendizaje 13.
   Horas de luz con las ecuaciones de NOAA y ajuste senoidal (EJ), rueda de la fortuna (lab, animación),
   altura de la canastilla (EJ), cabeza al caminar como modelo hipotético (lab, animación) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, f = X.fmt, el = X.el, COL = X.COL;
  var PI = Math.PI, TAU = 2 * PI, MOR = '#6A1B9A', NAR = COL.par, SEN = X.SEN, P = X.PAR, pc = X.pc;
  var MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  var fecha = function (d) { var D = new Date(2025, 0, Math.round(d)); return D.getDate() + ' ' + MESES[D.getMonth()]; };

  /* NOAA «General Solar Position Calculations»: declinación y horas entre amanecer y ocaso (cenit 90.833°) */
  function decl(d) { var g = TAU / 365 * (d - 1); return 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g); }
  function luz(d, lat) { var L = lat * PI / 180, de = decl(d), c = Math.cos(90.833 * PI / 180) / (Math.cos(L) * Math.cos(de)) - Math.tan(L) * Math.tan(de); if (c <= -1) return 24; if (c >= 1) return 0; return 2 * Math.acos(c) * 180 / PI / 15; }

  /* ---------- EJ: horas de luz ---------- */
  function ejLuz() {
    X.ejemplo({
      raiz: '#ej-luz', id: 'MAT4-U4-T07-EJ01', propuesta: { lat: '19.4' },
      validar: function (v) { var l = X.parseNum(v.lat); if (l == null) return 'Escribe la latitud en grados (negativa al sur del ecuador).'; if (Math.abs(l) > 60) return 'Usa una latitud entre −60° y 60° (más allá hay días sin ocaso o sin amanecer).'; return null; },
      preparar: function (v) {
        var lat = X.parseNum(v.lat), h = [], mx = -1, mn = 99, dM = 1, dm = 1;
        for (var d = 1; d <= 365; d++) { var y = luz(d, lat); h.push(y); if (y > mx) { mx = y; dM = d; } if (y < mn) { mn = y; dm = d; } }
        var A = (mx - mn) / 2, D = (mx + mn) / 2, B = TAU / 365, Cs = PI / 2 - B * dM, err = 0, dE = 1;
        var mod = function (d) { return A * Math.sin(B * d + Cs) + D; };
        h.forEach(function (y, i) { var e = Math.abs(y - mod(i + 1)); if (e > err) { err = e; dE = i + 1; } });
        return { lat: lat, h: h, mx: mx, mn: mn, dM: dM, dm: dm, A: A, D: D, B: B, Cs: Cs, mod: mod, err: err, dE: dE };
      },
      resumen: function (o) { return MD('h(d) \\approx ' + pc('A', f(o.A, 3)) + '\\,' + SEN + '\\left(' + pc('B', '\\tfrac{2\\pi}{365}') + 'd ' + (o.Cs < 0 ? '-' : '+') + ' ' + pc('C', f(Math.abs(o.Cs), 3)) + '\\right) + ' + pc('D', f(o.D, 3))) + '<p class="mb-0 text-center small">h: horas de luz; d: día del año (1 = 1 de enero). Diferencia máxima con el cálculo de NOAA: ' + f(o.err * 60, 1) + ' min.</p>'; },
      pasos: function (o) {
        var st = [], dias = [1, 32, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335];
        st.push(['1. Datos (NOAA)', 'Para cada día se calcula la declinación solar ' + M('\\delta') + ' y el ángulo horario del amanecer ' + M('\\cos h_0 = \\tfrac{\\cos 90.833^\\circ}{\\cos\\varphi\\cos\\delta} - \\tan\\varphi\\tan\\delta') + ' con ' + M('\\varphi = ' + f(o.lat) + '^\\circ') + '; las horas de luz son ' + M('\\tfrac{2h_0}{15^\\circ}') + '. Día 1 de cada mes:' +
          X.htable([M('d')].concat(dias.map(function (d) { return fecha(d); })), [['h'].concat(dias.map(function (d) { return f(o.h[d - 1], 2); }))])]);
        st.push(['2. Máximo y mínimo', 'Máximo ' + M(f(o.mx, 3)) + ' h el ' + fecha(o.dM) + ' (día ' + o.dM + '); mínimo ' + M(f(o.mn, 3)) + ' h el ' + fecha(o.dm) + ' (día ' + o.dm + ').']);
        st.push(['3. Amplitud y línea media', MD(pc('A', 'A') + ' = \\dfrac{' + f(o.mx, 3) + ' - ' + f(o.mn, 3) + '}{2} \\approx ' + f(o.A, 3) + ',\\qquad ' + pc('D', 'D') + ' = \\dfrac{' + f(o.mx, 3) + ' + ' + f(o.mn, 3) + '}{2} \\approx ' + f(o.D, 3))]);
        st.push(['4. Periodo', 'El ciclo dura un año: ' + M('T = 365') + ' días, ' + M(pc('B', 'B') + ' = \\tfrac{2\\pi}{365} \\approx ' + f(o.B, 5)) + '.']);
        st.push(['5. Desfase', 'El seno alcanza su máximo cuando el argumento vale ' + M('\\tfrac{\\pi}{2}') + ': ' + M(pc('C', 'C') + ' = \\tfrac{\\pi}{2} - \\tfrac{2\\pi}{365}\\cdot ' + o.dM + ' \\approx ' + f(o.Cs, 3)) + '.']);
        st.push(['6. ¿Qué tan bueno es el modelo?', 'La mayor diferencia con el cálculo de NOAA es de ' + M(f(o.err * 60, 1)) + ' minutos (día ' + o.dE + '). ' + (o.err * 60 < 10 ? 'La senoidal describe muy bien los datos.' : 'A mayor latitud la forma real se aleja más de una senoidal pura.') + (Math.abs(o.lat) < 1 ? ' En el ecuador casi no cambia: la amplitud es muy pequeña.' : '')]);
        return st;
      },
      dibujar: function (o, i, rz) {
        var n = i < 0 ? 9 : i, pad = Math.max(0.4, o.A * 0.5);
        var Cc = X.cart($('svg.mx-fig', rz), { W: 640, H: 300, x0: -10, x1: 380, y0: Math.floor(o.mn - pad), y1: Math.ceil(o.mx + 2.2 * pad), step: 30, lstep: 60, ystep: 0.5, lystep: 1, xn: 'día', yn: 'horas' });
        for (var d = 1; d <= 365; d += 7) Cc.pt(d, o.h[d - 1], { col: COL.x, r: 3.2, under: true });
        if (n >= 1) { Cc.pt(o.dM, o.mx, { col: COL.res, r: 6.5, label: f(o.mx, 2) + ' h', dy: -10 }); Cc.pt(o.dm, o.mn, { col: MOR, r: 6.5, label: f(o.mn, 2) + ' h', dy: 20 }); }
        if (n >= 2) Cc.hline(o.D, { col: P.D, w: 2 });
        if (n >= 3) { Cc.seg(1, o.D + o.A + pad * 1.4, 366, o.D + o.A + pad * 1.4, { col: P.B, w: 3, top: true }); Cc.txt(183, o.D + o.A + pad * 1.4, 'T = 365 días', { dy: -6, col: P.B, cls: 'mx-tick' }); }
        if (n >= 4) Cc.plot(o.mod, { from: 1, to: 365, col: NAR, w: 2.6, dash: '8 5', anim: i === 4, top: true });
      }
    });
  }

  /* ---------- Rueda de la fortuna ---------- */
  function rueda(svg, d, h0, T, t, op) {
    op = op || {}; var r = d / 2, D = r + h0, alto = d + h0, s = 236 / (alto * 1.08), gy = 280, cx = 118, cy = gy - D * s, Rp = r * s, a = TAU * t / T;
    el('line', { x1: 6, x2: 230, y1: gy, y2: gy, stroke: '#64748b', 'stroke-width': 3 }, svg);
    el('polygon', { points: (cx - Rp * 0.45) + ',' + gy + ' ' + cx + ',' + cy + ' ' + (cx + Rp * 0.45) + ',' + gy, fill: 'none', stroke: '#94a3b8', 'stroke-width': 3 }, svg);
    el('circle', { cx: cx, cy: cy, r: Rp, fill: 'none', stroke: '#475569', 'stroke-width': 3 }, svg);
    for (var i = 0; i < 12; i++) { var b = a + i * PI / 6; el('line', { x1: cx, y1: cy, x2: cx + Rp * Math.sin(b), y2: cy + Rp * Math.cos(b), stroke: '#cbd5e1', 'stroke-width': 1.5 }, svg); el('circle', { cx: cx + Rp * Math.sin(b), cy: cy + Rp * Math.cos(b), r: 3.5, fill: '#94a3b8' }, svg); }
    var px = cx + Rp * Math.sin(a), py = cy + Rp * Math.cos(a), h = -r * Math.cos(a) + D;
    el('line', { x1: px, y1: py, x2: px, y2: gy, stroke: COL.y, 'stroke-width': 2.4, 'stroke-dasharray': '5 4' }, svg);
    el('rect', { x: px - 9, y: py - 4, width: 18, height: 14, rx: 3, fill: NAR, stroke: '#fff', 'stroke-width': 1.5 }, svg);
    el('text', { x: cx, y: 298, 'text-anchor': 'middle', class: 'mx-tick', text: 't = ' + f(t, 1) + ' min,  h = ' + f(h, 1) + ' m' }, svg);
    return h;
  }
  function labRueda() {
    var raiz = $('#lab-rueda'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), an = null, v0;
    function dibuja(v, t) {
      X.clear(svg); svg.setAttribute('viewBox', '0 0 640 320');
      var r = v.d / 2, D = r + v.h0, fn = function (x) { return -r * Math.cos(TAU * x / v.T) + D; };
      rueda(svg, v.d, v.h0, v.T, t);
      var top = v.d + v.h0, Cc = X.cart(X.anida(svg, 240, 0, 400, 320), { W: 400, H: 320, x0: 0, x1: 1.5 * v.T, y0: 0, y1: top * 1.15, step: v.T / 4, lstep: v.T / 2, xn: 't (min)', yn: 'h (m)' });
      Cc.hline(D, { col: P.D, w: 1.8 }); Cc.plot(fn, { col: '#e2e8f0', w: 2 });
      if (t > 0) Cc.plot(fn, { from: 0, to: t, col: COL.x, n: 400 });
      Cc.pt(t, fn(t), { col: NAR, r: 6.5 });
    }
    function resumen(v) {
      var r = v.d / 2, D = r + v.h0, B = TAU / v.T, q = X.toFrac(B / PI, 200), lond = v.d === 135 && v.h0 === 2 && v.T === 30;
      var Bt = q ? (q[1] === 1 ? (q[0] === 1 ? '' : q[0]) + '\\pi' : '\\tfrac{' + (q[0] === 1 ? '' : q[0]) + '\\pi}{' + q[1] + '}') : f(B, 4);
      res.innerHTML = MD('h(t) = ' + pc('A', '-' + f(r, 2)) + '\\cos\\left(' + pc('B', Bt) + '\\,t\\right) + ' + pc('D', f(D, 2))) + '<ul class="mb-0"><li>' + M('|A| = r = ' + f(r, 2)) + ' m (radio); ' + M('A < 0') + ' porque se aborda en el punto más bajo.</li><li>' + M('D = r + ' + f(v.h0, 2) + ' = ' + f(D, 2)) + ' m: altura del centro (línea media).</li><li>' + M('B = \\tfrac{2\\pi}{' + v.T + '}') + ': una vuelta cada ' + v.T + ' min. Altura máxima ' + M(f(v.d + v.h0, 2)) + ' m.</li></ul>' + (lond ? '<p class="mb-0 small">Son los datos del London Eye en OpenStax: ' + M('h(t) = -67.5\\cos\\left(\\tfrac{\\pi}{15}t\\right) + 69.5') + '.</p>' : '');
      Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['d', 'Diámetro (m)', 20, 150, 5, 135], ['h0', 'Altura de abordaje (m)', 0, 10, 0.5, 2], ['T', 'Minutos por vuelta', 2, 40, 1, 30]], function (v) { v0 = v; if (an) { an.stop(); an = null; } dibuja(v, 0); resumen(v); });
    X.ctlP(raiz, { d: 'A', h0: 'D', T: 'B' });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); var v = v0; an = X.anima(9000, function (t) { dibuja(v, 1.5 * v.T * t); }, function () { an = null; }); });
  }

  /* ---------- EJ: altura de la canastilla ---------- */
  function ejRueda() {
    X.ejemplo({
      raiz: '#ej-rueda', id: 'MAT4-U4-T07-EJ02', propuesta: { d: '135', h0: '2', T: '30', t: '10' },
      validar: function (v) { var o = X.nums(v, ['d', 'h0', 'T', 't']); if (!o) return 'Escribe los cuatro datos.'; if (o.d <= 0 || o.T <= 0) return 'El diámetro y el tiempo de una vuelta deben ser positivos.'; if (o.h0 < 0 || o.t < 0) return 'La altura de abordaje y el tiempo no pueden ser negativos.'; if (o.d > 1000 || o.T > 600 || o.t > 6000) return 'Usa valores moderados.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['d', 'h0', 'T', 't']); o.r = o.d / 2; o.D = o.r + o.h0; o.B = TAU / o.T; o.fn = function (x) { return -o.r * Math.cos(o.B * x) + o.D; }; o.h = o.fn(o.t); return o; },
      abc: function (o) { return '<div class="d-flex flex-wrap gap-1 mb-1">' + X.insP('A', -o.r, f(-o.r, 3)) + X.insP('B', o.B, '2π/' + f(o.T)) + X.insP('D', o.D, f(o.D, 3)) + '</div>'; },
      resumen: function (o) { return MD('h(' + f(o.t) + ') = -' + f(o.r, 3) + '\\cos\\left(\\tfrac{2\\pi}{' + f(o.T) + '}\\cdot ' + f(o.t) + '\\right) + ' + f(o.D, 3) + ' \\approx ' + f(o.h, 2) + '\\ \\text{m}'); },
      pasos: function (o) {
        var st = [], arg = o.B * o.t;
        st.push(['1. Radio y centro', M('r = \\tfrac{' + f(o.d) + '}{2} = ' + f(o.r, 3)) + ' m. El centro está a ' + M(pc('D', 'D') + ' = r + ' + f(o.h0) + ' = ' + f(o.D, 3)) + ' m: es la línea media.']);
        st.push(['2. Amplitud y signo', M('|A| = r = ' + f(o.r, 3)) + '. En ' + M('t = 0') + ' la canastilla está en el punto <b>más bajo</b>; ' + M('\\cos 0 = 1') + ', así que se usa ' + M(pc('A', 'A') + ' = -' + f(o.r, 3)) + '.']);
        st.push(['3. Periodo', 'Una vuelta cada ' + f(o.T) + ' min: ' + M(pc('B', 'B') + ' = \\tfrac{2\\pi}{' + f(o.T) + '} \\approx ' + f(o.B, 4)) + '.' + MD('h(t) = -' + f(o.r, 3) + '\\cos\\left(\\tfrac{2\\pi}{' + f(o.T) + '}\\,t\\right) + ' + f(o.D, 3))]);
        st.push(['4. Evaluar', MD('h(' + f(o.t) + ') = -' + f(o.r, 3) + '\\cos(' + f(arg, 4) + ') + ' + f(o.D, 3) + ' \\approx ' + f(o.h, 2) + '\\ \\text{m}') + '(el argumento está en radianes).']);
        st.push(['5. Forma con seno', 'Como ' + M('-\\cos u = ' + SEN + '\\left(u - \\tfrac{\\pi}{2}\\right)') + ', también ' + M('h(t) = ' + f(o.r, 3) + SEN + '\\left(\\tfrac{2\\pi}{' + f(o.T) + '}t - \\tfrac{\\pi}{2}\\right) + ' + f(o.D, 3)) + ', con la forma ' + M('A' + SEN + '(Bt + C) + D') + ' del programa.']);
        return st;
      },
      dibujar: function (o, i, rz) {
        var n = i < 0 ? 9 : i, x1 = Math.max(1.5 * o.T, o.t * 1.1), Cc = X.cart($('svg.mx-fig', rz), { W: 640, H: 300, x0: 0, x1: x1, y0: 0, y1: (o.d + o.h0) * 1.18, xn: 't (min)', yn: 'h (m)' });
        if (n >= 0) Cc.hline(o.D, { col: P.D, w: 2 });
        if (n >= 1) Cc.pt(0, o.h0, { col: P.A, r: 6, label: 'abordaje', dy: -10 });
        Cc.plot(o.fn, { col: n >= 2 ? COL.x : '#e2e8f0', w: 3, n: 800, anim: i === 2 });
        if (n >= 3) { Cc.seg(o.t, 0, o.t, o.h, { col: NAR, w: 2, dash: '5 4' }); Cc.pt(o.t, o.h, { col: NAR, r: 7, label: '(' + f(o.t) + ', ' + f(o.h, 2) + ')' }); }
      }
    });
  }

  /* ---------- Lab: la cabeza al caminar (hipotético) ---------- */
  function labAndar() {
    var raiz = $('#lab-andar'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), an = null, v0;
    function dibuja(v, t) {
      X.clear(svg); svg.setAttribute('viewBox', '0 0 640 300');
      var H = v.H, A = v.A, s = 230 / (H * 1.05), gy = 270, L = 0.5 * H, hip = L - A + A * Math.sin(TAU * t / v.T - PI / 2), half = Math.sqrt(Math.max(0, L * L - hip * hip)), cx = 120;
      var head = H - A + A * Math.sin(TAU * t / v.T - PI / 2), hy = gy - hip * s, ty = gy - (head - 0.13 * H) * s;
      el('line', { x1: 10, x2: 230, y1: gy, y2: gy, stroke: '#64748b', 'stroke-width': 3 }, svg);
      for (var k = -1; k < 8; k++) { var gx = 10 + ((k * 40 - t * 120) % 40 + 40) % 40 + k * 0; el('line', { x1: gx + k * 40, x2: gx + k * 40 + 16, y1: gy + 8, y2: gy + 8, stroke: '#cbd5e1', 'stroke-width': 3 }, svg); }
      var ph = Math.floor(2 * t / v.T) % 2 ? 1 : -1;
      el('line', { x1: cx, y1: hy, x2: cx + ph * half * s, y2: gy, stroke: '#1f2937', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg);
      el('line', { x1: cx, y1: hy, x2: cx - ph * half * s, y2: gy, stroke: '#64748b', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg);
      el('line', { x1: cx, y1: hy, x2: cx, y2: ty, stroke: '#1f2937', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg);
      el('line', { x1: cx, y1: ty + 14, x2: cx + 22 * Math.sin(TAU * t / v.T / 2), y2: ty + 70, stroke: '#64748b', 'stroke-width': 4, 'stroke-linecap': 'round' }, svg);
      el('circle', { cx: cx, cy: gy - (head - 0.065 * H) * s, r: 0.065 * H * s, fill: NAR }, svg);
      el('line', { x1: 60, x2: 200, y1: gy - (H - A) * s, y2: gy - (H - A) * s, stroke: P.D, 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }, svg);
      var Cc = X.cart(X.anida(svg, 240, 0, 400, 300), { W: 400, H: 300, x0: 0, x1: 4 * v.T, y0: H - 3 * A - 1, y1: H + 2 * A + 1, step: v.T / 2, lstep: v.T, ystep: A, lystep: A, xn: 't (s)', yn: 'cm', xf: function (x) { return f(x, 2); } });
      var fn = function (x) { return H - A + A * Math.sin(TAU * x / v.T - PI / 2); };
      Cc.hline(H - A, { col: P.D, w: 1.8 }); Cc.plot(fn, { col: '#e2e8f0', w: 2 }); if (t > 0) Cc.plot(fn, { from: 0, to: Math.min(t, 4 * v.T), col: COL.x });
      Cc.pt(Math.min(t, 4 * v.T), fn(Math.min(t, 4 * v.T)), { col: NAR, r: 6 });
    }
    function resumen(v) {
      var B = TAU / v.T;
      res.innerHTML = MD('h(t) = ' + pc('A', f(v.A, 2)) + '\\,' + SEN + '\\left(' + pc('B', f(B, 3)) + '\\,t - ' + pc('C', '\\tfrac{\\pi}{2}') + '\\right) + ' + pc('D', f(v.H - v.A, 2))) + '<p class="mb-0"><b>Modelo hipotético</b> (no son mediciones): la cabeza está en su punto más bajo cuando las piernas están abiertas y en el más alto, ' + M(f(v.H)) + ' cm, cuando pasan juntas. Amplitud ' + M(f(v.A)) + ' cm, periodo ' + M(f(v.T)) + ' s (un paso), frecuencia ' + M(f(1 / v.T, 3)) + ' pasos por segundo. Para comprobarlo habría que medir, por ejemplo, con un video y una regla.</p>';
      Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['A', 'Amplitud (cm)', 1, 6, 0.5, 3], ['T', 'Duración de un paso (s)', 0.4, 1.2, 0.05, 0.6], ['H', 'Estatura (cm)', 140, 190, 5, 165]], function (v) { v0 = v; if (an) { an.stop(); an = null; } dibuja(v, 0); resumen(v); });
    X.ctlP(raiz, { A: 'A', T: 'B', H: 'D' });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); var v = v0; an = X.anima(4 * v.T * 1000 * 2, function (t) { dibuja(v, 4 * v.T * t); }, function () { an = null; }); });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { return { enun: 'Según OpenStax, la altura de una canastilla del London Eye es ' + M('h(t) = -67.5\\cos\\left(\\tfrac{\\pi}{15}t\\right) + 69.5') + ' (m, min). ¿Cuál es la altura máxima?', campos: [{ et: 'Metros', v: 137 }], resp: [['D + |A|', M('69.5 + 67.5 = 137')]] }; },
    function () { var k = R.pick([2, 3, 5, 6, 10]); return { enun: 'Una rueda tiene ' + M('h(t) = -10\\cos\\left(\\tfrac{\\pi}{' + k + '}t\\right) + 12') + ' (t en minutos). ¿Cuántos minutos tarda en dar una vuelta?', campos: [{ et: 'Minutos', v: 2 * k }], resp: [['T = 2π/B', M('T = \\tfrac{2\\pi}{\\pi/' + k + '} = ' + 2 * k)]] }; },
    function () { var mn = R.int(8, 12), mx = mn + 2 * R.int(1, 3); return { enun: 'Unos datos periódicos tienen máximo ' + M(mx) + ' y mínimo ' + M(mn) + '. Encuentra ' + M('A') + ' (positiva) y ' + M('D') + ' de un modelo senoidal.', campos: [{ et: 'A', v: (mx - mn) / 2 }, { et: 'D', v: (mx + mn) / 2 }], resp: [['Ajuste', M('A = \\tfrac{' + mx + ' - ' + mn + '}{2} = ' + (mx - mn) / 2 + ',\\ D = \\tfrac{' + mx + ' + ' + mn + '}{2} = ' + (mx + mn) / 2)]] }; },
    function () { return { enun: 'La temperatura de un lugar varía con un ciclo diario de 24 horas. ¿Qué valor tiene ' + M('B') + ' en ' + M('T(t) = A' + SEN + '(Bt + C) + D') + ' con ' + M('t') + ' en horas? (con pi)', campos: [{ et: 'B', v: PI / 12, tol: 1e-4, ph: 'ej. pi/12' }], resp: [['B = 2π/T', M('B = \\tfrac{2\\pi}{24} = \\tfrac{\\pi}{12}')]] }; },
    function () { var w = R.pick([2, 4, 6, 10]); return { enun: 'Una masa en un resorte oscila con ' + M('x(t) = 5\\cos(' + w + '\\pi t)') + ' (cm, s). Encuentra el periodo y la frecuencia.', campos: [{ et: 'T (s)', v: 2 / w }, { et: 'f (Hz)', v: w / 2 }], resp: [['ω = 2π/T', M('T = \\tfrac{2\\pi}{' + w + '\\pi} = ' + f(2 / w, 4) + ',\\ f = \\tfrac{1}{T} = ' + w / 2)]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [ejLuz, labRueda, ejRueda, labAndar, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
