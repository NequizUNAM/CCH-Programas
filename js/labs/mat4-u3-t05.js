/* LABORATORIOS · MAT4-U3-T05 (3.5 Uso de funciones exponenciales para modelar y resolver problemas) · Aprendizaje 8.
   Torres de Hanoi jugables (lab), tablero de ajedrez (lab), carbono 14 (EJ), enfriamiento de Newton (EJ), ecuaciones igualando bases (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, el = X.el, COL = X.COL, q = X.qTex, T12 = 5730;
  var grupos = function (s) { return s.replace(/\B(?=(\d{3})+(?!\d))/g, ' '); };
  var DISCO = ['#1565C0', '#2E7D32', '#EF6C00', '#880E4F', '#B45309', '#6A1B9A'];

  /* ---------- Lab: Torres de Hanoi ---------- */
  function labHanoi() {
    var raiz = $('#lab-hanoi'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), n = 3, P, sel = null, mov = 0, timer = null, msg = '';
    var PX = [120, 320, 520];
    function reinicia() { if (timer) { clearTimeout(timer); timer = null; } P = [[], [], []]; for (var d = n; d >= 1; d--) P[0].push(d); sel = null; mov = 0; msg = ''; dibuja(); }
    function mueve(a, b) { var d = P[a][P[a].length - 1]; if (d === undefined) return false; var t = P[b][P[b].length - 1]; if (t !== undefined && t < d) return false; P[b].push(P[a].pop()); mov++; return true; }
    function clic(i) {
      if (timer) return;
      if (sel === null) { if (P[i].length) sel = i; }
      else if (sel === i) sel = null;
      else { if (!mueve(sel, i)) msg = 'No se puede poner un disco sobre otro más pequeño.'; else msg = ''; sel = null; }
      dibuja(); var p = $('[data-peg="' + i + '"]', svg); if (p) p.focus();
    }
    function dibuja() {
      X.clear(svg); svg.setAttribute('viewBox', '0 0 640 260'); var g = el('g', {}, svg), W = 26, base = 225;
      el('rect', { x: 20, y: base, width: 600, height: 12, rx: 4, fill: '#94a3b8' }, g);
      PX.forEach(function (x, i) {
        var pg = el('g', { 'data-peg': i, tabindex: 0, role: 'button', class: 'mx-sag-el', 'aria-label': 'Varilla ' + (i + 1) + ' con ' + P[i].length + ' discos' + (sel === i ? ', seleccionada' : ''), style: 'cursor:pointer' }, g);
        el('rect', { x: x - 95, y: 40, width: 190, height: base - 40, fill: sel === i ? 'rgba(201,162,39,.18)' : 'rgba(0,0,0,0)', rx: 8 }, pg);
        el('rect', { x: x - 5, y: 60, width: 10, height: base - 60, rx: 4, fill: '#64748b' }, pg);
        P[i].forEach(function (d, k) { var w = 40 + d * 24, y = base - (k + 1) * W, top = k === P[i].length - 1 && sel === i;
          el('rect', { x: x - w / 2, y: y - (top ? 12 : 0), width: w, height: W - 3, rx: 8, fill: DISCO[d - 1], stroke: '#fff', 'stroke-width': 2 }, pg);
          el('text', { x: x, y: y + 17 - (top ? 12 : 0), 'text-anchor': 'middle', class: 'mx-lbl mx-lbl--claro', fill: '#fff', text: String(d) }, pg); });
        el('text', { x: x, y: 254, 'text-anchor': 'middle', class: 'mx-tick', text: 'Varilla ' + (i + 1) }, g);
        pg.addEventListener('click', function () { clic(i); });
        pg.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); clic(i); } });
      });
      var min = Math.pow(2, n) - 1, gano = P[2].length === n || P[1].length === n;
      el('text', { x: 20, y: 22, class: 'mx-lbl', text: 'Movimientos: ' + mov + '   ·   mínimo 2ⁿ − 1 = ' + min }, g);
      if (gano) el('text', { x: 620, y: 22, 'text-anchor': 'end', class: 'mx-lbl', fill: mov === min ? COL.y : COL.par, text: mov === min ? '¡Con el mínimo!' : '¡Resuelto! Inténtalo en ' + min }, g);
      else if (msg) el('text', { x: 620, y: 22, 'text-anchor': 'end', class: 'mx-lbl', fill: COL.res, text: msg }, g);
    }
    function resumen() {
      var fil = ''; for (var k = 1; k <= 8; k++) fil += '<td>' + (Math.pow(2, k) - 1) + '</td>';
      res.innerHTML = '<p class="mb-1">Para mover ' + M('n') + ' discos: mueve ' + M('n - 1') + ' a la varilla auxiliar (' + M('h_{n-1}') + ' movimientos), el mayor a la final (1) y los ' + M('n - 1') + ' encima (' + M('h_{n-1}') + '): ' + M('h_n = 2h_{n-1} + 1') + '.</p>' +
        '<div class="table-responsive"><table class="table table-sm tabla-mx text-center mb-1"><thead><tr><th>' + M('n') + '</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr></thead><tbody><tr><th>' + M('2^n - 1') + '</th>' + fil + '</tr></tbody></table></div>' +
        '<p class="mb-0">Cada disco más <b>duplica</b> (y suma 1) el trabajo: crecimiento exponencial. Con 64 discos serían ' + M('2^{64} - 1') + ' movimientos.</p>';
      Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['n', 'Número de discos n', 3, 6, 1, 3]], function (v) { n = v.n; reinicia(); });
    $('[data-accion="reset"]', raiz).addEventListener('click', reinicia);
    $('[data-accion="play"]', raiz).addEventListener('click', function () {
      reinicia(); var L = []; (function h(k, a, b, c) { if (!k) return; h(k - 1, a, c, b); L.push([a, c]); h(k - 1, b, a, c); })(n, 0, 1, 2);
      var i = 0, dt = Util.reduceMotion ? 0 : Math.max(180, 3200 / L.length);
      (function paso() { if (i >= L.length) { timer = null; dibuja(); return; } mueve(L[i][0], L[i][1]); i++; dibuja(); timer = setTimeout(paso, dt); })();
    });
    resumen();
  }

  /* ---------- Lab: tablero de ajedrez ---------- */
  function labAjedrez() {
    var raiz = $('#lab-ajedrez'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), an = null;
    function dibuja(k) {
      X.clear(svg); svg.setAttribute('viewBox', '0 0 640 320'); var g = el('g', {}, svg), s = 34, x0 = 16, y0 = 24;
      for (var c = 1; c <= 64; c++) {
        var r = Math.floor((c - 1) / 8), col = (c - 1) % 8, xx = x0 + (r % 2 ? 7 - col : col) * s, yy = y0 + (7 - r) * s, osc = (r + col) % 2;
        el('rect', { x: xx, y: yy, width: s, height: s, fill: c <= k ? 'rgba(180,83,9,' + (0.15 + 0.85 * (c - 1) / 63) + ')' : (osc ? '#e2e8f0' : '#f8fafc'), stroke: c === k ? COL.sol : '#cbd5e1', 'stroke-width': c === k ? 3 : 1 }, g);
        if (c <= Math.min(k, 10)) el('text', { x: xx + s / 2, y: yy + s / 2 + 4, 'text-anchor': 'middle', class: 'mx-tick', style: 'font-size:10px', fill: c > 7 ? '#fff' : '#1f2937', text: String(Math.pow(2, c - 1)) }, g);
      }
      var sub = el('svg', { x: 310, y: 0, width: 330, height: 320 }, svg), yk = Math.pow(2, k - 1);
      var Cc = X.cart(sub, { W: 330, H: 320, x0: 0, x1: k + 0.8, y0: -yk * 0.08, y1: yk * 1.15, step: k > 20 ? 8 : k > 8 ? 2 : 1, xn: 'casilla', yn: 'granos', labels: true, yf: function (y) { return y >= 1e6 ? y.toExponential(0).replace('e+', '·10^') : f(y); } });
      for (var i = 1; i <= k; i++) Cc.rect(i - 0.4, 0, 0.8, Math.pow(2, i - 1), { fill: 'rgba(180,83,9,.6)' });
    }
    function resumen(k) {
      var tot = (BigInt(1) << BigInt(k)) - BigInt(1), cas = BigInt(1) << BigInt(k - 1);
      res.innerHTML = '<p class="mb-1">Casilla ' + M(String(k)) + ': ' + M('2^{' + (k - 1) + '} = ' + grupos(cas.toString()).replace(/ /g, '\\,')) + ' granos. Total en las ' + k + ' casillas: ' + M('1 + 2 + \\cdots + 2^{' + (k - 1) + '} = 2^{' + k + '} - 1 = ' + grupos(tot.toString()).replace(/ /g, '\\,')) + '.</p>' +
        '<p class="mb-0">La última casilla tiene un grano más que todas las anteriores juntas. En la gráfica, las barras de las primeras casillas ya ni se ven: así crece una exponencial.' + (k === 64 ? ' Con las 64 casillas: ' + M('2^{64} - 1 = 18\\,446\\,744\\,073\\,709\\,551\\,615') + ' granos.' : '') + '</p>';
      Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['k', 'Casilla k', 1, 64, 1, 10]], function (v) { if (an) { an.stop(); an = null; } dibuja(v.k); resumen(v.k); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); var last = 0;
      an = X.anima(8000, function (t) { var k = Math.max(1, Math.round(t * 64)); if (k !== last) { last = k; dibuja(k); $('.s-k', raiz).value = k; $('.v-k', raiz).textContent = k; } }, function () { an = null; resumen(64); }); });
  }

  /* ---------- EJ: carbono 14 ---------- */
  function ejC14() {
    X.ejemplo({
      raiz: '#ej-c14', id: 'MAT4-U3-T05-EJ01', propuesta: { m: '100', t: '5730' },
      validar: function (v) { var o = X.nums(v, ['m', 't']); if (!o) return 'Escribe la masa inicial y los años.'; if (o.m <= 0) return 'La masa debe ser positiva.'; if (o.t < 0 || o.t > 60000) return 'Usa entre 0 y 60 000 años (más allá queda tan poco ¹⁴C que el método deja de usarse).'; return null; },
      preparar: function (v) { var o = X.nums(v, ['m', 't']); o.s = o.t / T12; o.mt = o.m * Math.pow(0.5, o.s); return o; },
      resumen: function (o) { return MD('m(' + f(o.t) + ') = ' + f(o.m) + '\\left(\\tfrac12\\right)^{' + f(o.t) + '/5730} \\approx ' + C('sol', f(o.mt, 4)) + '\\ \\text{g}'); },
      pasos: function (o) {
        var st = [];
        st.push(['1. Modelo', 'Cada 5730 años la masa se multiplica por ' + M('\\tfrac12') + ': ' + M('m(t) = m_0\\left(\\tfrac12\\right)^{t/5730}') + ' (exponencial con ' + M('a = m_0') + ').']);
        st.push(['2. Semividas transcurridas', M('\\dfrac{t}{5730} = \\dfrac{' + f(o.t) + '}{5730} \\approx ' + f(o.s, 4))]);
        st.push(['3. Sustituye', M('m = ' + C('par', f(o.m)) + '\\left(\\tfrac12\\right)^{' + f(o.s, 4) + '} \\approx ' + C('sol', f(o.mt, 4))) + ' g, es decir, ' + M(f(100 * o.mt / o.m, 2) + '\\%') + ' de la muestra original.']);
        var ks = [0, 1, 2, 3, 4, 5];
        st.push(['4. Tabla de semividas', X.tablaFx(ks, function (k) { return o.m * Math.pow(0.5, k); }, { xn: '\\text{semividas}', yn: 'm\\ (\\text{g})', fy: function (y) { return f(y, 4); } }) + 'Nunca llega a 0: la recta ' + M('m = 0') + ' es asíntota.']);
        return st;
      },
      dibujar: function (o, i, rz) {
        var tm = Math.max(o.t * 1.25, 4 * T12), Cc = X.cart($('svg.mx-fig', rz), { W: 640, H: 300, x0: -tm * 0.04, x1: tm, y0: -o.m * 0.08, y1: o.m * 1.15, xn: 't (años)', yn: 'm (g)', step: T12 / 2, lstep: T12, xf: function (x) { return f(x); } }); X.recorta(Cc);
        for (var k = 1; k * T12 <= tm; k++) { Cc.seg(k * T12, 0, k * T12, o.m * Math.pow(0.5, k), { col: '#94a3b8', dash: '3 4', w: 1.2 }); Cc.pt(k * T12, o.m * Math.pow(0.5, k), { col: COL.par, r: 4.5 }); }
        Cc.plot(function (t) { return o.m * Math.pow(0.5, t / T12); }, { from: 0, to: tm, col: COL.x, anim: i === 0 });
        if (i < 0 || i >= 2) Cc.pt(o.t, o.mt, { col: COL.sol, r: 7, label: '(' + f(o.t) + ', ' + f(o.mt, 2) + ')', dx: 10, dy: -10 });
      }
    });
  }

  /* ---------- EJ: enfriamiento de Newton ---------- */
  function ejNewton() {
    X.ejemplo({
      raiz: '#ej-newton', id: 'MAT4-U3-T05-EJ02', propuesta: { T0: '90', Ts: '20', k: '-0.05', t: '10' },
      validar: function (v) { var o = X.nums(v, ['T0', 'Ts', 'k', 't']); if (!o) return 'Escribe los cuatro números.'; if (o.k >= 0) return '<b>Restricción:</b> ' + M('k < 0') + ' (la diferencia de temperaturas disminuye con el tiempo).'; if (o.t < 0) return 'El tiempo debe ser no negativo.'; if (o.T0 === o.Ts) return 'Si ' + M('T_0 = T_s') + ' la temperatura no cambia.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['T0', 'Ts', 'k', 't']); o.A = o.T0 - o.Ts; o.fn = function (s) { return o.A * Math.exp(o.k * s) + o.Ts; }; o.T = o.fn(o.t); return o; },
      resumen: function (o) { return MD('T(t) = ' + f(o.A) + 'e^{' + f(o.k) + 't} + ' + f(o.Ts) + ',\\qquad T(' + f(o.t) + ') \\approx ' + C('sol', f(o.T, 2)) + '\\ ^\\circ\\text{C}'); },
      pasos: function (o) {
        var st = [];
        st.push(['1. Modelo', M('T(t) = Ae^{kt} + T_s') + ' con ' + M('T_s = ' + f(o.Ts)) + ' (temperatura del ambiente) y ' + M('k = ' + f(o.k)) + '.']);
        st.push(['2. Constante A', 'En ' + M('t = 0') + ': ' + M('T(0) = A + T_s = ' + f(o.T0)) + ', así que ' + M('A = ' + f(o.T0) + ' - ' + X.pvp(o.Ts) + ' = ' + f(o.A)) + '.']);
        st.push(['3. Sustituye', M('T(' + f(o.t) + ') = ' + f(o.A) + 'e^{' + X.pvp(o.k) + '\\cdot ' + f(o.t) + '} + ' + X.pvp(o.Ts) + ' = ' + f(o.A) + '(' + f(Math.exp(o.k * o.t), 4) + ') + ' + X.pvp(o.Ts) + ' \\approx ' + C('sol', f(o.T, 2))) + ' °C.']);
        st.push(['4. A largo plazo', 'Como ' + M('k < 0') + ', ' + M('e^{kt} \\to 0') + ' y ' + M('T(t) \\to ' + f(o.Ts)) + ': la recta ' + M('T = ' + f(o.Ts)) + ' es asíntota horizontal. El objeto ' + (o.A > 0 ? 'se enfría' : 'se calienta') + ' hasta casi igualar al ambiente.' + X.tablaFx([0, 10, 20, 40, 60].map(function (x) { return x; }), o.fn, { xn: 't', yn: 'T', fy: function (y) { return f(y, 2); } })]);
        return st;
      },
      dibujar: function (o, i, rz) {
        var tm = Math.max(o.t * 1.5, 4 / Math.abs(o.k)), lo = Math.min(o.T0, o.Ts), hi = Math.max(o.T0, o.Ts), p = (hi - lo) * 0.15;
        var Cc = X.cart($('svg.mx-fig', rz), { W: 640, H: 300, x0: -tm * 0.04, x1: tm, y0: Math.min(0, lo - p), y1: hi + p, xn: 't (min)', yn: 'T (°C)' }); X.recorta(Cc);
        Cc.hline(o.Ts, { col: COL.sol, w: 2 }); Cc.txt(tm * 0.98, o.Ts, 'Tₛ = ' + f(o.Ts), { col: COL.sol, anchor: 'end', dy: o.A > 0 ? 18 : -8 });
        Cc.plot(o.fn, { from: 0, to: tm, col: COL.x, anim: i === 2 });
        Cc.pt(0, o.T0, { col: COL.par, r: 6, label: 'T₀ = ' + f(o.T0), dx: 12, dy: o.A > 0 ? 20 : -10 });
        if (i < 0 || i >= 2) Cc.pt(o.t, o.T, { col: COL.sol, r: 7, label: '(' + f(o.t) + ', ' + f(o.T, 1) + ')', dx: 10, dy: o.A > 0 ? -10 : 20 });
      }
    });
  }

  /* ---------- EJ: igualar bases ---------- */
  function ejIgual() {
    X.ejemplo({
      raiz: '#ej-igual', id: 'MAT4-U3-T05-EJ03', propuesta: { b: '2', m: '1', n: '1', c: '32' },
      validar: function (v) {
        var o = X.nums(v, ['b', 'm', 'n', 'c']); if (!o) return 'Escribe los cuatro números (c puede ser fracción, 1/25).';
        if (o.b <= 0 || o.b === 1) return '<b>Restricción:</b> ' + M('b > 0') + ' y ' + M('b \\ne 1') + '.'; if (o.m === 0) return 'Con ' + M('m = 0') + ' no hay incógnita.';
        if (o.c <= 0) return M('b^{mx+n}') + ' siempre es positivo: con ' + M('c \\le 0') + ' la ecuación <b>no tiene solución</b>.';
        var k = Math.log(o.c) / Math.log(o.b), F = X.toFrac(k, 6); if (!F) return M('c') + ' no es una potencia sencilla de ' + M('b') + ': esta ecuación se resuelve con logaritmos (3.10).';
        return null;
      },
      preparar: function (v) { var o = X.nums(v, ['b', 'm', 'n', 'c']); o.kF = X.toFrac(Math.log(o.c) / Math.log(o.b), 6); o.k = o.kF[0] / o.kF[1]; o.x = (o.k - o.n) / o.m; return o; },
      resumen: function (o) { return MD(X.potTex(o.b, q(o.m) + 'x' + (o.n ? (o.n > 0 ? ' + ' : ' - ') + q(Math.abs(o.n)) : '')).replace(/\{1x/, '{x') + ' = ' + q(o.c) + '\\ \\Rightarrow\\ x = ' + C('sol', q(o.x))); },
      pasos: function (o) {
        var ex = (o.m === 1 ? '' : o.m === -1 ? '-' : q(o.m)) + 'x' + (o.n ? (o.n > 0 ? ' + ' : ' - ') + q(Math.abs(o.n)) : ''), st = [];
        st.push(['1. Escribe c como potencia de b', M(q(o.c) + ' = ' + X.potTex(o.b, q(o.k))) + ', porque ' + M(X.potTex(o.b, q(o.k)) + ' = ' + q(Math.pow(o.b, o.k))) + '.']);
        st.push(['2. Iguala exponentes', M(X.potTex(o.b, ex) + ' = ' + X.potTex(o.b, q(o.k))) + '. Como la exponencial es inyectiva (cada valor viene de un solo exponente): ' + M(ex + ' = ' + q(o.k)) + '.']);
        st.push(['3. Despeja', M('x = \\dfrac{' + q(o.k) + (o.n ? ' - ' + X.pvp(o.n) : '') + '}{' + q(o.m) + '} = ' + C('sol', q(o.x)))]);
        st.push(['4. Comprueba', M(X.potTex(o.b, q(o.m * o.x + o.n)) + ' = ' + q(Math.pow(o.b, o.m * o.x + o.n))) + ' ✔']);
        return st;
      }
    });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var n = R.int(4, 10); return { enun: '¿Cuál es el mínimo de movimientos para resolver las Torres de Hanoi con ' + n + ' discos?', campos: [{ et: 'Movimientos', v: Math.pow(2, n) - 1 }], resp: [['Fórmula', M('2^{' + n + '} - 1 = ' + (Math.pow(2, n) - 1))]] }; },
    function () { var k = R.int(8, 20); return { enun: '¿Cuántos granos hay en la casilla ' + k + ' del tablero (1 en la primera, y se duplican)?', campos: [{ et: 'Granos', v: Math.pow(2, k - 1) }], resp: [['Casilla k', M('2^{' + k + ' - 1} = 2^{' + (k - 1) + '} = ' + Math.pow(2, k - 1))]] }; },
    function () { var k = R.int(1, 4); return { enun: '¿Qué porcentaje de carbono 14 queda después de ' + (k * 5730) + ' años?', campos: [{ et: '%', v: 100 / Math.pow(2, k) }], resp: [['Semividas', M('\\tfrac{' + k * 5730 + '}{5730} = ' + k) + ': ' + M('100\\left(\\tfrac12\\right)^{' + k + '} = ' + vtx(100 / Math.pow(2, k)) + '\\%')]] }; },
    function () { var b = R.pick([2, 3, 5]), k = R.int(2, 4), n = R.pick([-1, 1, 2]); return { enun: 'Resuelve ' + M(b + '^{x ' + (n > 0 ? '+ ' + n : '- ' + (-n)) + '} = ' + Math.pow(b, k)), campos: [{ et: 'x', v: k - n }], resp: [['Iguala bases', M(Math.pow(b, k) + ' = ' + b + '^{' + k + '} \\Rightarrow x ' + (n > 0 ? '+ ' + n : '- ' + (-n)) + ' = ' + k + ' \\Rightarrow x = ' + (k - n))]] }; },
    function () { var Ts = R.pick([18, 20, 25]); return X.opcion('Según ' + M('T(t) = 70e^{-0.04t} + ' + Ts) + ', ¿a qué temperatura se acerca el objeto con el tiempo?', M(Ts + '\\ ^\\circ\\text{C}'), [M((70 + Ts) + '\\ ^\\circ\\text{C}'), M('0\\ ^\\circ\\text{C}'), M('70\\ ^\\circ\\text{C}')], [['Asíntota', M('e^{-0.04t} \\to 0') + ', así que ' + M('T \\to ' + Ts) + ', la temperatura ambiente.']]); }
  ];
  function vtx(x) { return X.vtex(x); }

  document.addEventListener('DOMContentLoaded', function () {
    [labHanoi, labAjedrez, ejC14, ejNewton, ejIgual, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
