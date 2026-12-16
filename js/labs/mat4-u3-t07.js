/* LABORATORIOS · MAT4-U3-T07 (3.7 Propiedades básicas de los logaritmos) · Aprendizaje 10.
   Barras de logaritmos (lab), desarrollar y condensar (EJ), cambio de base (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, el = X.el, COL = X.COL, q = X.qTex;
  var lg = function (x, b) { return Math.log(x) / Math.log(b); };

  /* ---------- Lab: barras ---------- */
  function labBarras() {
    var raiz = $('#lab-barras'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), sOp = $('#prop-op', raiz), sB = $('#prop-base', raiz), ctl;
    function barra(g, x0, y, L, col, txt, k) { var w = Math.abs(L), xs = L >= 0 ? x0 : x0 - w; el('rect', { x: xs, y: y, width: Math.max(w, 1), height: 26, rx: 4, fill: col, opacity: 0.85 }, g); if (txt) el('text', { x: xs + w / 2, y: y + 18, 'text-anchor': 'middle', class: 'mx-lbl mx-lbl--claro', fill: '#fff', style: 'font-size:' + (k || 13) + 'px', text: w > 40 ? txt : '' }, g); return xs + w; }
    function dibuja(v) {
      var op = sOp ? sOp.value : 'prod', bv = sB ? sB.value : '10', b = bv === 'e' ? Math.E : +bv, L = X.logOp(b), x = v.x, y = v.y, n = v.n;
      var lx = lg(x, b), ly = lg(y, b), tot = op === 'prod' ? lx + ly : op === 'coc' ? lx - ly : n * lx, mx = Math.max(lx, ly, Math.abs(tot), 0.3), z = op === 'coc' ? 200 : 40, k = (op === 'coc' ? 400 : 560) / (op === 'coc' ? Math.max(lx, ly, 0.3) : mx);
      X.clear(svg); svg.setAttribute('viewBox', '0 0 640 260'); var g = el('g', {}, svg), nb = bv === 'e' ? 'ln' : 'log' + (bv === '10' ? '' : '₂');
      el('line', { x1: z, x2: z, y1: 10, y2: 250, stroke: '#334155', 'stroke-width': 2 }, g);
      el('text', { x: z - 4, y: 248, 'text-anchor': 'end', class: 'mx-tick', text: '0' }, g);
      var e1 = barra(g, z, 20, lx * k, COL.x, nb + ' ' + f(x) + ' ≈ ' + f(lx, 3));
      if (op !== 'pot') barra(g, z, 60, ly * k, COL.y, nb + ' ' + f(y) + ' ≈ ' + f(ly, 3));
      el('text', { x: 620, y: 112, 'text-anchor': 'end', class: 'mx-tick', text: op === 'prod' ? 'se suman' : op === 'coc' ? 'se restan' : 'se repite ' + n + ' veces' }, g);
      if (op === 'prod') { var e = barra(g, z, 130, lx * k, COL.x, nb + ' ' + f(x)); barra(g, e, 130, ly * k, COL.y, nb + ' ' + f(y)); }
      else if (op === 'coc') { barra(g, z, 130, lx * k, COL.x, nb + ' ' + f(x)); el('rect', { x: z + Math.min(lx, lx - ly) * k, y: 128, width: Math.abs(ly) * k, height: 30, fill: 'none', stroke: COL.y, 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, g); el('text', { x: z + (lx - ly / 2) * k, y: 172, 'text-anchor': 'middle', class: 'mx-tick', fill: COL.y, text: '− ' + nb + ' ' + f(y) }, g); }
      else { var p = z; for (var i = 0; i < n; i++) p = barra(g, p, 130, lx * k, i % 2 ? '#42A5F5' : COL.x, nb + ' ' + f(x), 11); }
      var arg = op === 'prod' ? x * y : op === 'coc' ? x / y : Math.pow(x, n);
      barra(g, z, 195, tot * k, COL.sol, nb + ' ' + f(arg, 4) + ' ≈ ' + f(tot, 3));
      return { L: L, lx: lx, ly: ly, tot: tot, arg: arg, b: b };
    }
    function actualiza(v) {
      var r = dibuja(v), op = sOp ? sOp.value : 'prod', L = r.L, x = q(v.x), y = q(v.y), n = v.n;
      var id = op === 'prod' ? L + '(' + x + '\\cdot ' + y + ') = ' + L + ' ' + x + ' + ' + L + ' ' + y : op === 'coc' ? L + '\\dfrac{' + x + '}{' + y + '} = ' + L + ' ' + x + ' - ' + L + ' ' + y : L + ' ' + x + '^{' + n + '} = ' + n + '\\,' + L + ' ' + x;
      res.innerHTML = MD(C('sol', id.split(' = ')[0]) + ' = ' + id.split(' = ')[1].replace(L + ' ' + x, C('x', L + ' ' + x)).replace(L + ' ' + y, C('y', L + ' ' + y))) +
        '<p class="mb-0">Con números: ' + M(f(r.tot, 4) + (op === 'prod' ? ' = ' + f(r.lx, 4) + ' + ' + f(r.ly, 4) : op === 'coc' ? ' = ' + f(r.lx, 4) + ' - ' + f(r.ly, 4) : ' = ' + n + '(' + f(r.lx, 4) + ')')) + '. La barra morada mide lo mismo que las de arriba ' + (op === 'prod' ? 'juntas' : op === 'coc' ? 'restadas' : 'repetidas') + '. Se debe a que ' + (op === 'prod' ? M('b^u b^v = b^{u+v}') : op === 'coc' ? M('\\tfrac{b^u}{b^v} = b^{u-v}') : M('(b^u)^n = b^{nu}')) + '.' + (op === 'coc' && v.x < v.y ? ' Como ' + M('x < y') + ', el cociente es menor que 1 y su logaritmo es <b>negativo</b>.' : '') + '</p>';
      Util.tex(res);
    }
    ctl = X.sliders($('.ctl', raiz), [['x', 'x', 1, 10, 0.5, 4], ['y', 'y', 1, 10, 0.5, 2], ['n', 'n (potencia)', 1, 5, 1, 3]], actualiza);
    [sOp, sB].forEach(function (s) { if (s) s.addEventListener('change', function () { actualiza(ctl.read()); }); });
  }

  /* ---------- EJ: desarrollar y condensar ---------- */
  var VX = 4, VY = 2, VZ = 8;
  function potTx(v, e) { if (e === 1) return v; if (Math.abs(e - 0.5) < 1e-12) return '\\sqrt{' + v + '}'; return v + '^{' + q(e) + '}'; }
  function coef(e, s) { return (e === 1 ? '' : q(e) + '\\,') + s; }
  function ejDes() {
    X.ejemplo({
      raiz: '#ej-des', id: 'MAT4-U3-T07-EJ01', propuesta: { b: '2', m: '3', n: '2', p: '1' },
      validar: function (v) { var o = X.nums(v, ['b', 'm', 'n', 'p']); if (!o) return 'Escribe la base y los tres exponentes (pueden ser fracciones como 1/2).'; if (o.b <= 0 || o.b === 1) return '<b>Restricción:</b> base positiva y distinta de 1.'; if (o.m <= 0 || o.n <= 0 || o.p <= 0) return 'Usa exponentes positivos.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['b', 'm', 'n', 'p']); o.L = X.logOp(o.b); return o; },
      resumen: function (o) { var L = o.L; return MD(L + '\\dfrac{' + potTx('x', o.m) + potTx('y', o.n) + '}{' + potTx('z', o.p) + '} = ' + coef(o.m, L + ' x') + ' + ' + coef(o.n, L + ' y') + ' - ' + coef(o.p, L + ' z')); },
      pasos: function (o) {
        var L = o.L, st = [], X1 = potTx('x', o.m), Y1 = potTx('y', o.n), Z1 = potTx('z', o.p);
        st.push(['1. Cociente', M(L + '\\dfrac{' + X1 + Y1 + '}{' + Z1 + '} = ' + L + '(' + X1 + Y1 + ') - ' + L + ' ' + Z1)]);
        st.push(['2. Producto', M(L + '(' + X1 + Y1 + ') = ' + L + ' ' + X1 + ' + ' + L + ' ' + Y1)]);
        st.push(['3. Potencias', M(C('x', coef(o.m, L + ' x')) + ' + ' + C('y', coef(o.n, L + ' y')) + ' - ' + C('par', coef(o.p, L + ' z'))) + (o.m === 0.5 || o.n === 0.5 || o.p === 0.5 ? ' (recuerda ' + M('\\sqrt{u} = u^{1/2}') + ')' : '') + '.']);
        var lx = lg(VX, o.b), ly = lg(VY, o.b), lz = lg(VZ, o.b), izq = lg(Math.pow(VX, o.m) * Math.pow(VY, o.n) / Math.pow(VZ, o.p), o.b), der = o.m * lx + o.n * ly - o.p * lz;
        st.push(['4. Comprueba con x = 4, y = 2, z = 8', 'Directo: ' + M(L + '\\dfrac{' + q(Math.pow(VX, o.m)) + '\\cdot ' + q(Math.pow(VY, o.n)) + '}{' + q(Math.pow(VZ, o.p)) + '} = ' + L + ' ' + q(Math.pow(VX, o.m) * Math.pow(VY, o.n) / Math.pow(VZ, o.p)) + ' \\approx ' + f(izq, 4)) + '. Desarrollado: ' + M(q(o.m) + '(' + f(lx, 4) + ') + ' + q(o.n) + '(' + f(ly, 4) + ') - ' + q(o.p) + '(' + f(lz, 4) + ') \\approx ' + f(der, 4)) + '. ✔']);
        st.push(['5. Condensar', 'Leído al revés, el mismo cálculo junta varios logaritmos en uno: ' + M(coef(o.m, L + ' x') + ' + ' + coef(o.n, L + ' y') + ' - ' + coef(o.p, L + ' z') + ' = ' + L + '\\dfrac{' + X1 + Y1 + '}{' + Z1 + '}')]);
        return st;
      }
    });
  }

  /* ---------- EJ: cambio de base ---------- */
  function ejCambio() {
    X.ejemplo({
      raiz: '#ej-cambio', id: 'MAT4-U3-T07-EJ02', propuesta: { a: '50', b: '3' },
      validar: function (v) { var o = X.nums(v, ['a', 'b']); if (!o) return 'Escribe el número y la base.'; if (o.a <= 0) return 'Solo hay logaritmos de números positivos.'; if (o.b <= 0 || o.b === 1) return '<b>Restricción:</b> base positiva y distinta de 1.'; if (o.a > 1e6 || o.b > 1000) return 'Usa números de a lo más un millón y bases de a lo más 1000.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['a', 'b']); o.y = lg(o.a, o.b); return o; },
      resumen: function (o) { return MD('\\log_{' + q(o.b) + '}' + q(o.a) + ' = \\dfrac{\\log ' + q(o.a) + '}{\\log ' + q(o.b) + '} = \\dfrac{\\ln ' + q(o.a) + '}{\\ln ' + q(o.b) + '} \\approx ' + C('sol', f(o.y, 4))); },
      pasos: function (o) {
        var a = q(o.a), b = q(o.b), st = [];
        st.push(['1. Fórmula', M('\\log_{' + b + '}' + a + ' = \\dfrac{\\log_c ' + a + '}{\\log_c ' + b + '}') + ' para cualquier base ' + M('c') + '. Idea: si ' + M('y = \\log_{' + b + '}' + a) + ', entonces ' + M(b + '^y = ' + a) + '; aplica ' + M('\\log_c') + ': ' + M('y\\log_c ' + b + ' = \\log_c ' + a) + '.']);
        st.push(['2. Con base 10', M('\\dfrac{\\log ' + a + '}{\\log ' + b + '} = \\dfrac{' + f(Math.log10(o.a), 5) + '}{' + f(Math.log10(o.b), 5) + '} \\approx ' + C('sol', f(o.y, 4)))]);
        st.push(['3. Con base e', M('\\dfrac{\\ln ' + a + '}{\\ln ' + b + '} = \\dfrac{' + f(Math.log(o.a), 5) + '}{' + f(Math.log(o.b), 5) + '} \\approx ' + C('sol', f(o.y, 4))) + ': el mismo resultado.']);
        st.push(['4. Comprueba', M(X.potTex(o.b, f(o.y, 4)) + ' \\approx ' + f(Math.pow(o.b, +o.y.toFixed(4)), 4)) + ' (≈ ' + M(a) + ') ✔']);
        return st;
      },
      dibujar: function (o, i, rz) {
        var x1 = Math.max(o.a * 1.3, 4), ys = [Math.log10(x1), Math.log(x1), lg(x1, o.b), 0, lg(0.2, o.b), Math.log(0.2)], lo = Math.min.apply(null, ys), hi = Math.max.apply(null, ys), p = (hi - lo) * 0.1;
        var Cc = X.cart($('svg.mx-fig', rz), { W: 640, H: 260, x0: -x1 * 0.04, x1: x1, y0: lo - p, y1: hi + p }); X.recorta(Cc);
        var cur = [[function (x) { return Math.log10(x); }, COL.y, 'log x'], [Math.log, COL.par, 'ln x'], [function (x) { return lg(x, o.b); }, COL.x, 'log_' + f(o.b) + ' x']];
        cur.forEach(function (K, j) { if (i < 0 || i >= j || j === 2) Cc.plot(K[0], { from: 0.01, to: x1, col: K[1], n: 400 }); var xl = x1 * (j === 2 ? 0.72 : 0.97); Cc.txt(xl, K[0](xl), K[2], { col: K[1], anchor: 'end', dy: j === 1 ? 18 : -10 }); });
        Cc.vline(o.a, { col: '#94a3b8' }); Cc.pt(o.a, o.y, { col: COL.sol, r: 7, label: f(o.y, 4), dx: 10, dy: 16 });
      }
    });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { return X.opcion('¿Cuál es el desarrollo de ' + M('\\log\\dfrac{x^2}{y}') + '?', M('2\\log x - \\log y'), [M('\\dfrac{2\\log x}{\\log y}'), M('\\log 2x - \\log y'), M('2\\log x + \\log y')], [['Propiedades', 'Cociente: resta; potencia: el exponente pasa multiplicando.']]); },
    function () { var b = R.pick([2, 3]), p = R.int(1, 3), r = R.int(1, 3); return { enun: 'Calcula ' + M('\\log_{' + b + '}' + Math.pow(b, p) + ' + \\log_{' + b + '}' + Math.pow(b, r)), campos: [{ et: 'Resultado', v: p + r }], resp: [['Producto', M('\\log_{' + b + '}(' + Math.pow(b, p) + '\\cdot ' + Math.pow(b, r) + ') = \\log_{' + b + '}' + Math.pow(b, p + r) + ' = ' + (p + r))]] }; },
    function () { var b = R.pick([2, 3, 5]), k = R.int(3, 5); return { enun: 'Calcula ' + M('\\log_{' + b + '}' + Math.pow(b, k) + ' - \\log_{' + b + '}' + b), campos: [{ et: 'Resultado', v: k - 1 }], resp: [['Cociente', M('\\log_{' + b + '}\\dfrac{' + Math.pow(b, k) + '}{' + b + '} = \\log_{' + b + '}' + Math.pow(b, k - 1) + ' = ' + (k - 1))]] }; },
    function () { var b = R.pick([2, 3, 7]), a = R.pick([10, 20, 100]), y = lg(a, b); return { enun: 'Con cambio de base, calcula ' + M('\\log_{' + b + '}' + a) + ' (4 decimales).', campos: [{ et: 'Resultado', v: +y.toFixed(4), tol: 0.00011 }], resp: [['Cambio de base', M('\\dfrac{\\log ' + a + '}{\\log ' + b + '} \\approx ' + f(y, 4))]] }; },
    function () { var b = R.pick([2, 3]), c = R.int(2, 4), k = R.int(1, 5); return { enun: 'Resuelve ' + M('\\log_{' + b + '}(x + ' + k + ') = ' + c) + '.', campos: [{ et: 'x', v: Math.pow(b, c) - k }], resp: [['Forma exponencial', M('x + ' + k + ' = ' + b + '^{' + c + '} = ' + Math.pow(b, c) + ' \\Rightarrow x = ' + (Math.pow(b, c) - k)) + '. Comprobación: el argumento ' + M(Math.pow(b, c)) + ' es positivo.']] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labBarras, ejDes, ejCambio, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
