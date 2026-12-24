/* LABORATORIOS · MAT4-U2-T07 (2.7 Problemas de aplicación: funciones con radicales) · Aprendizaje 10.
   Depósito de Torricelli con chorro animado (lab), despeje de cónicas en dos ramas (EJ), periodo del péndulo con animación (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, vt = X.vtex, el = X.el, COL = X.COL, G = 9.80665;

  /* ---------- Lab: Torricelli ---------- */
  function labTorr() {
    var raiz = $('#lab-torr'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), box = $('.ctl', raiz), an = null, ctl;
    function dibuja(h, S, h0) {
      X.clear(svg); svg.setAttribute('viewBox', '0 0 640 320');
      var k = 70, yg = 305, xt = 40, wt = 110, yh = yg - S * k, g = el('g', {}, svg), v = Math.sqrt(2 * G * h), d = 2 * Math.sqrt(h * S);
      el('rect', { x: 0, y: yg, width: 400, height: 15, fill: '#cbd5e1' }, g);
      el('rect', { x: xt + 10, y: yh, width: 14, height: yg - yh, fill: '#94a3b8' }, g); el('rect', { x: xt + wt - 24, y: yh, width: 14, height: yg - yh, fill: '#94a3b8' }, g);
      var top = yh - 2.2 * k;
      el('rect', { x: xt + 3, y: yh - h * k, width: wt - 6, height: h * k, fill: 'rgba(21,101,192,.35)' }, g);
      if (h0 != null && h0 > h) el('line', { x1: xt, x2: xt + wt, y1: yh - h0 * k, y2: yh - h0 * k, stroke: COL.x, 'stroke-dasharray': '4 4', 'stroke-width': 1.2 }, g);
      el('path', { d: 'M' + xt + ',' + top + 'V' + yh + 'H' + (xt + wt) + 'V' + top, fill: 'none', stroke: '#334155', 'stroke-width': 3.5 }, g);
      el('line', { x1: xt - 12, x2: xt - 12, y1: yh, y2: yh - h * k, stroke: COL.par, 'stroke-width': 2 }, g);
      el('text', { x: xt - 16, y: yh - h * k / 2 + 4, 'text-anchor': 'end', class: 'mx-tick', fill: COL.par, text: 'h' }, g);
      el('line', { x1: 8, x2: 8, y1: yg, y2: yh, stroke: '#64748b', 'stroke-width': 1.5, 'stroke-dasharray': '3 3' }, g);
      el('text', { x: 12, y: (yg + yh) / 2, class: 'mx-tick', text: 'S' }, g);
      if (h > 0.003) {
        var tc = Math.sqrt(2 * S / G), p = '';
        for (var i = 0; i <= 40; i++) { var t = tc * i / 40; p += (i ? 'L' : 'M') + (xt + wt + v * t * k).toFixed(1) + ',' + (yh - 4 + 0.5 * G * t * t * k).toFixed(1); }
        el('path', { d: p, fill: 'none', stroke: '#42A5F5', 'stroke-width': Math.max(2, 5 * Math.sqrt(h / 2.2)), 'stroke-linecap': 'round' }, g);
        el('circle', { cx: xt + wt + d * k, cy: yg, r: 5, fill: COL.sol }, g);
        el('text', { x: xt + wt + d * k, y: yg - 10, 'text-anchor': 'middle', class: 'mx-lbl', fill: COL.sol, text: 'd = ' + f(d, 2) + ' m' }, g);
      }
      el('circle', { cx: xt + wt, cy: yh - 4, r: 3.5, fill: '#334155' }, g);
      el('text', { x: 220, y: 24, 'text-anchor': 'middle', class: 'mx-lbl', text: 'v = ' + f(v, 2) + ' m/s' }, g);
      var sub = el('svg', { x: 405, y: 0, width: 235, height: 320 }, svg);
      var Cc = X.cart(sub, { W: 235, H: 320, x0: -0.25, x1: 2.3, y0: -0.6, y1: 7, step: 0.25, lstep: 1, ystep: 0.5, lystep: 1, xn: 'h (m)', yn: 'v (m/s)' }); X.recorta(Cc);
      Cc.plot(function (x) { return Math.sqrt(2 * G * x); }, { from: 0, to: 2.3, col: COL.x, n: 200 });
      Cc.pt(h, v, { col: COL.sol, r: 6.5 });
    }
    function resumen(h, S) {
      var v = Math.sqrt(2 * G * h), d = 2 * Math.sqrt(h * S);
      res.innerHTML = '<p class="mb-1">Rapidez de salida: ' + M('v = \\sqrt{2gh} = \\sqrt{2(9.806\\,65)(' + C('par', f(h, 2)) + ')} \\approx ' + C('x', f(v, 3))) + ' m/s. Alcance del chorro: ' + M('d = v\\sqrt{\\tfrac{2S}{g}} = 2\\sqrt{hS} = 2\\sqrt{(' + f(h, 2) + ')(' + f(S, 2) + ')} \\approx ' + C('sol', f(d, 3))) + ' m.</p>' +
        X.tablaFx([0.25, 0.5, 1, 2], function (x) { return Math.sqrt(2 * G * x); }, { xn: 'h\\ (\\text{m})', yn: 'v\\ (\\text{m/s})', fy: function (y) { return f(y, 3); } }) +
        '<p class="mb-0">' + M('v') + ' es una función con radical de la profundidad: al cuadruplicar ' + M('h') + ', ' + M('v') + ' solo se duplica. Al vaciarse, ' + M('h') + ' baja, el chorro pierde rapidez y alcance. La forma en que baja el nivel, ' + M('\\sqrt{h(t)} = \\sqrt{h_0}\\,(1 - t/t_v)') + ', se usa aquí como <i>modelo ilustrativo</i> de un orificio pequeño.</p>';
      Util.tex(res);
    }
    ctl = X.sliders(box, [['h', 'Profundidad del agua h (m)', 0.1, 2.2, 0.1, 1.5], ['S', 'Altura del orificio S (m)', 0.2, 1.2, 0.1, 0.8]], function (v) { if (an) { an.stop(); an = null; } dibuja(v.h, v.S); resumen(v.h, v.S); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () {
      if (an) an.stop(); var v = ctl.read(), h0 = v.h;
      an = X.anima(5000, function (t) { var h = h0 * Math.pow(1 - t, 2); $('.v-h', box).textContent = f(h, 2); dibuja(h, v.S, h0); }, function () { an = null; $('.v-h', box).textContent = '0'; resumen(0, v.S); });
    });
  }

  /* ---------- EJ: despeja y ---------- */
  /* o.w es el parámetro k (circunferencia) o b (elipse); la ventana de la gráfica va en o.vent (2026-12-24, verificación 129:
     antes se guardaba en o.w y los pasos mostraban «(y − NaN)²»). */
  function cono(v) {
    var t = v.tipo, u = X.num(v.u), w = X.num(v.w), r = X.num(v.r), o = { tipo: t, u: u, w: w, r: r };
    if (t === 'c') {
      o.eq = '(x ' + (u < 0 ? '+ ' + vt(-u) : u === 0 ? '' : '- ' + vt(u)) + ')^2 + (y ' + (w < 0 ? '+ ' + vt(-w) : w === 0 ? '' : '- ' + vt(w)) + ')^2 = ' + vt(r * r);
      o.eq = o.eq.replace('(x )', 'x').replace('(y )', 'y');
      o.rad = vt(r * r) + ' - ' + (u === 0 ? 'x^2' : '(x ' + (u < 0 ? '+ ' + vt(-u) : '- ' + vt(u)) + ')^2');
      o.sup = function (x) { return w + Math.sqrt(r * r - (x - u) * (x - u)); }; o.inf = function (x) { return w - Math.sqrt(r * r - (x - u) * (x - u)); };
      o.ky = w === 0 ? '' : vt(w) + ' '; o.dom = [u - r, u + r]; o.domTex = '[' + vt(u - r) + ',\\ ' + vt(u + r) + ']';
      o.rs = '[' + vt(w) + ',\\ ' + vt(w + r) + ']'; o.ri = '[' + vt(w - r) + ',\\ ' + vt(w) + ']'; o.xs = u + r / 2;
      o.vent = { x0: u - r - 1.5, x1: u + r + 1.5, y0: w - r - 1.2, y1: w + r + 1.2 };
    } else if (t === 'e') {
      o.eq = '\\dfrac{x^2}{' + vt(u * u) + '} + \\dfrac{y^2}{' + vt(w * w) + '} = 1'; o.rad = vt(u * u) + ' - x^2';
      o.sup = function (x) { return w / u * Math.sqrt(u * u - x * x); }; o.inf = function (x) { return -w / u * Math.sqrt(u * u - x * x); };
      o.dom = [-u, u]; o.domTex = '[-' + vt(u) + ',\\ ' + vt(u) + ']'; o.rs = '[0,\\ ' + vt(w) + ']'; o.ri = '[-' + vt(w) + ',\\ 0]'; o.xs = u / 2;
      o.vent = { x0: -u - 1.2, x1: u + 1.2, y0: -w - 1.2, y1: w + 1.2 };
    } else {
      o.eq = 'y^2 = ' + vt(4 * u) + 'x'; o.rad = vt(4 * u) + 'x';
      o.sup = function (x) { return Math.sqrt(4 * u * x); }; o.inf = function (x) { return -Math.sqrt(4 * u * x); };
      var L = Math.max(6, 3 * Math.abs(u)); o.dom = u > 0 ? [0, L + 2] : [-L - 2, 0]; o.domTex = u > 0 ? '[0,\\ \\infty)' : '(-\\infty,\\ 0]'; o.rs = '[0,\\ \\infty)'; o.ri = '(-\\infty,\\ 0]'; o.xs = u > 0 ? L / 2 : -L / 2;
      var Y = Math.sqrt(4 * Math.abs(u) * L) + 1; o.vent = u > 0 ? { x0: -1.5, x1: L + 1, y0: -Y, y1: Y } : { x0: -L - 1, x1: 1.5, y0: -Y, y1: Y };
    }
    return o;
  }
  function ejDespeje() {
    var raiz = $('#ej-despeje');
    X.ejemplo({
      raiz: raiz, id: 'MAT4-U2-T07-EJ01', propuesta: { tipo: 'c', u: '1', w: '-2', r: '3' },
      validar: function (v) {
        var u = X.num(v.u), w = X.num(v.w), r = X.num(v.r);
        if (v.tipo === 'c') { if (u === null || w === null || r === null) return 'Escribe ' + M('h') + ', ' + M('k') + ' y ' + M('r') + '.'; if (r <= 0) return '<b>Restricción:</b> el radio debe ser positivo.'; if (r > 12 || Math.abs(u) > 12 || Math.abs(w) > 12) return 'Usa valores entre −12 y 12.'; }
        else if (v.tipo === 'e') { if (u === null || w === null) return 'Escribe ' + M('a') + ' y ' + M('b') + '.'; if (u <= 0 || w <= 0) return '<b>Restricción:</b> ' + M('a') + ' y ' + M('b') + ' deben ser positivos.'; if (u > 12 || w > 12) return 'Usa valores de a lo más 12.'; }
        else { if (u === null) return 'Escribe ' + M('p') + ' en la primera casilla.'; if (u === 0) return '<b>Restricción:</b> ' + M('p \\ne 0') + '.'; if (Math.abs(u) > 10) return 'Usa ' + M('|p| \\le 10') + '.'; }
        return null;
      },
      preparar: function (v) { return cono(Object.assign({}, v, { tipo: v.tipo || 'c', r: v.r || '0', w: v.w || '0' })); },
      resumen: function (o) { var ex = o.tipo === 'c' ? o.ky + '\\pm \\sqrt{' + o.rad + '}' : o.tipo === 'e' ? '\\pm \\dfrac{' + vt(o.w) + '}{' + vt(o.u) + '}\\sqrt{' + o.rad + '}' : '\\pm \\sqrt{' + o.rad + '}'; return MD(o.eq + '\\ \\Rightarrow\\ y = ' + ex.replace(/^\s*/, '')); },
      pasos: function (o) {
        var st = [], up = C('x', 'y_1'), lo = C('y', 'y_2');
        st.push(['1. ¿Es función?', 'La curva ' + M(o.eq) + ' no es función de ' + M('x') + ': una recta vertical en ' + M('x = ' + f(o.xs, 2)) + ' la corta en <b>dos</b> puntos (ver gráfica).']);
        if (o.tipo === 'c') {
          st.push(['2. Aísla el término con y', M('(y ' + (o.w < 0 ? '+ ' + vt(-o.w) : o.w === 0 ? '' : '- ' + vt(o.w)) + ')^2 = ' + o.rad).replace('(y )', 'y')]);
          st.push(['3. Saca raíz (dos signos)', M((o.w === 0 ? 'y' : 'y ' + (o.w < 0 ? '+ ' + vt(-o.w) : '- ' + vt(o.w))) + ' = \\pm\\sqrt{' + o.rad + '}') + ', de donde ' + M(up + ' = ' + o.ky + (o.w === 0 ? '' : '+ ') + '\\sqrt{' + o.rad + '}') + ' y ' + M(lo + ' = ' + o.ky + '- \\sqrt{' + o.rad + '}') + '.']);
        } else if (o.tipo === 'e') {
          st.push(['2. Aísla y²', M('\\dfrac{y^2}{' + vt(o.w * o.w) + '} = 1 - \\dfrac{x^2}{' + vt(o.u * o.u) + '} \\Rightarrow y^2 = \\dfrac{' + vt(o.w * o.w) + '}{' + vt(o.u * o.u) + '}(' + o.rad + ')')]);
          st.push(['3. Saca raíz (dos signos)', M(up + ' = \\dfrac{' + vt(o.w) + '}{' + vt(o.u) + '}\\sqrt{' + o.rad + '}') + ' y ' + M(lo + ' = -\\dfrac{' + vt(o.w) + '}{' + vt(o.u) + '}\\sqrt{' + o.rad + '}') + '.']);
        } else {
          st.push(['2. Ya está aislado', M('y^2 = ' + o.rad) + '.']);
          st.push(['3. Saca raíz (dos signos)', M(up + ' = \\sqrt{' + o.rad + '}') + ' y ' + M(lo + ' = -\\sqrt{' + o.rad + '}') + '.']);
        }
        st.push(['4. Dominio', 'Radicando ' + M('\\ge 0') + ': ' + M(o.rad + ' \\ge 0 \\Rightarrow x \\in ' + o.domTex) + ' (igual para las dos ramas).']);
        st.push(['5. Rangos', 'Rama superior ' + M(up) + ': ' + M(o.rs) + '. Rama inferior ' + M(lo) + ': ' + M(o.ri) + '. Cada rama sí es función: pasa la prueba de la recta vertical.']);
        return st;
      },
      dibujar: function (o, i, rz) {
        var Cc = X.cart($('svg.mx-fig', rz), Object.assign({ W: 640, H: 320, eq: true, step: 1, ystep: 1, lstep: 2, lystep: 2 }, o.vent)); X.recorta(Cc);
        var todo = i < 0, a = Math.max(o.dom[0], Cc.o.x0), b = Math.min(o.dom[1], Cc.o.x1);
        if (!todo && i < 3) { Cc.plot(o.sup, { from: a, to: b, col: '#94a3b8', n: 400 }); Cc.plot(o.inf, { from: a, to: b, col: '#94a3b8', n: 400 }); }
        if (todo || i >= 2) { Cc.plot(o.sup, { from: a, to: b, col: COL.x, n: 400, anim: i === 2 }); }
        if (todo || i >= 2) { Cc.plot(o.inf, { from: a, to: b, col: COL.y, n: 400, anim: i === 2 }); }
        if (todo || i <= 1) { Cc.vline(o.xs, { col: COL.res, dash: '5 4', w: 2 }); Cc.pt(o.xs, o.sup(o.xs), { col: COL.res, r: 6 }); Cc.pt(o.xs, o.inf(o.xs), { col: COL.res, r: 6 }); }
        if (todo || i >= 3) Cc.seg(a, 0, b, 0, { col: COL.par, w: 6 });
        if (todo || i >= 2) { Cc.txt(o.xs, o.sup(o.xs), 'y₁', { col: COL.x, dy: -12, dx: 14 }); Cc.txt(o.xs, o.inf(o.xs), 'y₂', { col: COL.y, dy: 22, dx: 14 }); }
      }
    });
    if (raiz) { var s = $('select[name="tipo"]', raiz), D = { c: ['1', '-2', '3'], e: ['4', '2', '0'], p: ['2', '0', '0'] };
      if (s) s.addEventListener('change', function () { var d = D[s.value];['u', 'w', 'r'].forEach(function (k, j) { var inp = $('[name="' + k + '"]', raiz); if (inp) inp.value = d[j]; }); }); }
  }

  /* ---------- EJ: periodo del péndulo ---------- */
  var anP = null;
  function pendulo(Cc, L, T) {
    var cx = 160, cy = 18, len = 70, g = el('g', {}, Cc.gTop);
    el('rect', { x: cx - 70, y: cy - 10, width: 140, height: 104, rx: 8, fill: '#fff', stroke: '#cbd5e1' }, g);
    el('line', { x1: cx - 30, x2: cx + 30, y1: cy, y2: cy, stroke: '#334155', 'stroke-width': 3 }, g);
    var hilo = el('line', { x1: cx, y1: cy, x2: cx, y2: cy + len, stroke: '#334155', 'stroke-width': 1.8 }, g), bola = el('circle', { cx: cx, cy: cy + len, r: 8, fill: COL.par }, g);
    var reloj = el('text', { x: cx - 62, y: cy + 88, class: 'mx-tick', text: 'T = ' + f(T, 2) + ' s' }, g);
    function pon(th) { var x = cx + len * Math.sin(th), y = cy + len * Math.cos(th); hilo.setAttribute('x2', x); hilo.setAttribute('y2', y); bola.setAttribute('cx', x); bola.setAttribute('cy', y); }
    pon(0.35); if (anP) anP.stop();
    var dur = Math.min(14000, Math.max(3000, 3 * T * 1000));
    anP = X.anima(dur, function (t) { var s = t * dur / 1000; pon(0.35 * Math.cos(2 * Math.PI * s / T)); reloj.textContent = 't = ' + f(s, 1) + ' s · T = ' + f(T, 2) + ' s'; }, function () { pon(0.35); });
  }
  function ejPend() {
    X.ejemplo({
      raiz: '#ej-pend', id: 'MAT4-U2-T07-EJ02', propuesta: { L: '1', g: '9.80665' },
      validar: function (v) { var o = X.nums(v, ['L', 'g']); if (!o) return 'Escribe dos números.'; if (o.L <= 0) return '<b>Restricción:</b> la longitud debe ser positiva (si ' + M('L < 0') + ', ' + M('\\sqrt{L/g}') + ' no existe).'; if (o.g <= 0) return 'La gravedad debe ser positiva.'; if (o.L > 100 || o.g > 300) return 'Usa ' + M('L \\le 100') + ' m y ' + M('g \\le 300') + ' m/s².'; return null; },
      preparar: function (v) { var o = X.nums(v, ['L', 'g']); o.T = 2 * Math.PI * Math.sqrt(o.L / o.g); return o; },
      resumen: function (o) { return MD('T = 2\\pi\\sqrt{\\dfrac{L}{g}} \\approx ' + C('sol', f(o.T, 3)) + '\\ \\text{s}'); },
      pasos: function (o) {
        var L = o.L, g = o.g, T = o.T, st = [];
        st.push(['1. Modelo', M('T = 2\\pi\\sqrt{\\dfrac{L}{g}}') + ' para oscilaciones pequeñas (menos de unos 15°). No depende de la masa ni de la amplitud.']);
        st.push(['2. Sustituye', M('T = 2\\pi\\sqrt{\\dfrac{' + C('par', vt(L)) + '}{' + C('x', f(g, 5)) + '}} = 2\\pi\\sqrt{' + f(L / g, 5) + '} \\approx ' + C('sol', f(T, 3)) + '\\ \\text{s}')]);
        st.push(['3. Como función de L', 'Con ' + M('g') + ' fija: ' + M('T(L) = \\dfrac{2\\pi}{\\sqrt{g}}\\sqrt{L} \\approx ' + f(2 * Math.PI / Math.sqrt(g), 3) + '\\sqrt{L}') + '. Dominio ' + M('L > 0') + '.' +
          X.tablaFx([L / 4, L, 4 * L, 9 * L], function (x) { return 2 * Math.PI * Math.sqrt(x / g); }, { xn: 'L\\ (\\text{m})', yn: 'T\\ (\\text{s})', fx: function (x) { return f(x, 3); }, fy: function (y) { return f(y, 3); } }) + 'Para duplicar el periodo hay que <b>cuadruplicar</b> la longitud.']);
        st.push(['4. Compara', Math.abs(g - G) < 1e-9 ? 'En la Luna (' + M('g = 1.62') + ' m/s², NASA) el mismo péndulo tardaría ' + M('2\\pi\\sqrt{' + vt(L) + '/1.62} \\approx ' + f(2 * Math.PI * Math.sqrt(L / 1.62), 3)) + ' s: ' + f(Math.sqrt(G / 1.62), 2) + ' veces más.' :
          'En la Tierra (' + M('g = 9.806\\,65') + ') tardaría ' + M(f(2 * Math.PI * Math.sqrt(L / G), 3)) + ' s (curva gris). El cociente de periodos es ' + M('\\sqrt{\\tfrac{9.806\\,65}{' + f(g, 5) + '}} \\approx ' + f(Math.sqrt(G / g), 3)) + '.']);
        return st;
      },
      dibujar: function (o, i, rz) {
        var Lm = Math.max(o.L * 2, 2), Tm = 2 * Math.PI * Math.sqrt(Lm / Math.min(o.g, G)), ls = [0.1, 0.2, 0.25, 0.5, 1, 2, 2.5, 5, 10, 20, 50].filter(function (s) { return Tm * 1.2 / s <= 7; })[0] || 100, Cc = X.cart($('svg.mx-fig', rz), { W: 640, H: 280, x0: -Lm * 0.05, x1: Lm, y0: -Tm * 0.08, y1: Tm * 1.12, ystep: ls / 2, lystep: ls, xn: 'L (m)', yn: 'T (s)' }); X.recorta(Cc);
        if (Math.abs(o.g - G) > 1e-9) Cc.plot(function (x) { return 2 * Math.PI * Math.sqrt(x / G); }, { from: 0, to: Lm, col: '#94a3b8', w: 2, dash: '6 5' });
        Cc.plot(function (x) { return 2 * Math.PI * Math.sqrt(x / o.g); }, { from: 0, to: Lm, col: COL.x, anim: i === 2 });
        if (i < 0 || i >= 1) { Cc.seg(o.L, 0, o.L, o.T, { col: COL.par, dash: '4 4', w: 1.6 }); Cc.pt(o.L, o.T, { col: COL.sol, r: 7, label: '(' + f(o.L, 2) + ', ' + f(o.T, 2) + ')', dx: 10, dy: 18 }); }
        if (i < 0 || i >= 3) pendulo(Cc, o.L, o.T); else if (anP) { anP.stop(); anP = null; }
      }
    });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var v = R.pick([2, 3, 4, 5, 6, 8, 10]), h = v * v / 20; return { enun: 'Con ' + M('g \\approx 10') + ' m/s², ¿con qué rapidez sale el agua por un orificio que está ' + h + ' m debajo de la superficie? ' + M('v = \\sqrt{2gh}'), campos: [{ et: 'v (m/s)', v: v }], resp: [['Torricelli', M('v = \\sqrt{2(10)(' + h + ')} = \\sqrt{' + v * v + '} = ' + v)]] }; },
    function () { var r = R.int(2, 7); return X.opcion('Al despejar ' + M('y') + ' en ' + M('x^2 + y^2 = ' + r * r) + ', ¿cuál es la rama <b>superior</b>?', M('y = \\sqrt{' + r * r + ' - x^2}'), [M('y = -\\sqrt{' + r * r + ' - x^2}'), M('y = ' + r + ' - x'), M('y = \\sqrt{x^2 - ' + r * r + '}')], [['Despeje', M('y^2 = ' + r * r + ' - x^2 \\Rightarrow y = \\pm\\sqrt{' + r * r + ' - x^2}') + '; el signo + da los valores ' + M('y \\ge 0') + '.']]); },
    function () { var n = R.pick([4, 9, 16]); return { enun: 'Si la longitud de un péndulo se multiplica por ' + n + ', ¿por cuánto se multiplica su periodo?', campos: [{ et: 'factor', v: Math.sqrt(n) }], resp: [['Raíz', M('T\' = 2\\pi\\sqrt{\\tfrac{' + n + 'L}{g}} = \\sqrt{' + n + '}\\cdot 2\\pi\\sqrt{\\tfrac{L}{g}} = ' + Math.sqrt(n) + 'T')]] }; },
    function () { var a = R.int(2, 6), b = R.int(1, 5); return { enun: 'Al despejar ' + M('y') + ' en ' + M('\\dfrac{x^2}{' + a * a + '} + \\dfrac{y^2}{' + b * b + '} = 1') + ', el dominio de cada rama es ' + M('[-c,\\ c]') + '. ¿Cuánto vale ' + M('c') + '?', campos: [{ et: 'c', v: a }], resp: [['Radicando', M('y = \\pm\\dfrac{' + b + '}{' + a + '}\\sqrt{' + a * a + ' - x^2}') + ': ' + M(a * a + ' - x^2 \\ge 0 \\Leftrightarrow -' + a + ' \\le x \\le ' + a)]] }; },
    function () { var T = R.pick([2, 4, 6]); return { enun: 'Con ' + M('g = \\pi^2 \\approx 9.87') + ' m/s², ¿qué longitud debe tener un péndulo para que su periodo sea ' + T + ' s?', campos: [{ et: 'L (m)', v: T * T / 4 }], resp: [['Despeja L', M('T = 2\\pi\\sqrt{\\tfrac{L}{\\pi^2}} = 2\\sqrt{L} \\Rightarrow \\sqrt{L} = \\tfrac{' + T + '}{2} \\Rightarrow L = ' + T * T / 4)]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labTorr, ejDespeje, ejPend, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
