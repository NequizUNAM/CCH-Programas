/* LABORATORIOS · MAT4-U3-T06 (3.6 Logaritmo base b de un número) · Aprendizaje 9.
   Traductor animado bʸ = x ↔ y = log_b x (lab), regla de cálculo (lab), logaritmo con la definición (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, el = X.el, COL = X.COL, q = X.qTex;
  var CB = X.ABC.a, CY = COL.y, CX = COL.par;
  var num = function (x) { return f(x, 4).replace('-', '−'); };

  /* ---------- Lab: traductor ---------- */
  function labTrad() {
    var raiz = $('#lab-trad'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), an = null, v0;
    function dibuja(v, t) {
      var b = v.b, y = v.y, x = Math.pow(b, y), s = X.suave(t); X.clear(svg); svg.setAttribute('viewBox', '0 0 640 230'); var g = el('g', {}, svg);
      el('text', { x: 20, y: 30, class: 'mx-tick', text: 'Forma exponencial' }, g); el('text', { x: 20, y: 140, class: 'mx-tick', text: 'Forma logarítmica' }, g);
      el('line', { x1: 20, x2: 620, y1: 112, y2: 112, stroke: '#e2e8f0', 'stroke-width': 2 }, g);
      var T = function (txt, x0, y0, x1, y1, col, fs, anc, op) { var gg = el('g', { opacity: op == null ? 1 : op }, g); el('text', { x: x0 + (x1 - x0) * s, y: y0 + (y1 - y0) * s, 'text-anchor': anc || 'start', fill: col, style: 'font: 600 ' + fs + 'px "Cambria Math", "Times New Roman", serif', text: txt }, gg); return gg; };
      /* fila de arriba fija (tenue mientras se traduce) */
      var fija = function (op) { T(num(b), 200, 85, 200, 85, CB, 44, 'end', op); T(num(y), 204, 55, 204, 55, CY, 28, 'start', op); T('=', 290, 85, 290, 85, '#334155', 44, 'middle', op); T(num(x), 320, 85, 320, 85, CX, 44, 'start', op); };
      fija(t > 0 ? 0.25 : 1);
      if (t > 0) {
        T(num(y), 204, 55, 200, 195, CY, 28 + 16 * s, 'start').firstChild.setAttribute('text-anchor', s > 0.5 ? 'end' : 'start');
        T('=', 290, 85, 225, 195, '#334155', 44, 'middle');
        T('log', 255, 195, 255, 195, '#334155', 44, 'start', s);
        T(num(b), 200, 85, 323, 210, CB, 44 - 18 * s, s > 0.5 ? 'start' : 'end');
        T(num(x), 320, 85, 360 + 12 * Math.max(0, num(b).length - 1), 195, CX, 44, 'start');
      }
      el('text', { x: 620, y: 222, 'text-anchor': 'end', class: 'mx-tick', text: 'El logaritmo es el exponente.' }, g);
    }
    function resumen(v) {
      var b = v.b, y = v.y, x = Math.pow(b, y), ys = [-2, -1, 0, 1, 2, 3];
      res.innerHTML = '<p class="mb-1">' + M(C(CB, q(b)) + '^{' + C(CY, q(y)) + '} = ' + C(CX, q(x))) + ' &nbsp;⟺&nbsp; ' + M(C(CY, q(y)) + ' = \\log_{' + C(CB, q(b)) + '} ' + C(CX, q(x))) + '. Se lee: «el logaritmo base ' + q(b).replace(/\\tfrac\{(\d+)\}\{(\d+)\}/, '$1/$2') + ' de ' + num(x) + ' es ' + num(y) + '».</p>' +
        '<div class="table-responsive"><table class="table table-sm tabla-mx text-center mb-1"><thead><tr><th>' + M(C(CY, 'y')) + '</th>' + ys.map(function (k) { return '<td>' + k + '</td>'; }).join('') + '</tr></thead><tbody><tr><th>' + M(C(CX, 'x') + ' = ' + C(CB, String(b)) + '^{' + C(CY, 'y') + '}') + '</th>' + ys.map(function (k) { return '<td>' + M(q(Math.pow(b, k))) + '</td>'; }).join('') + '</tr></tbody></table></div>' +
        '<p class="mb-0">Leída de abajo hacia arriba, la tabla da los logaritmos: ' + M('\\log_{' + b + '}' + q(Math.pow(b, 2)) + ' = 2') + ', ' + M('\\log_{' + b + '}1 = 0') + ', ' + M('\\log_{' + b + '}' + q(Math.pow(b, -1)) + ' = -1') + '.</p>';
      Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['b', 'Base b', 2, 10, 1, 2], ['y', 'Exponente y', -3, 4, 0.5, 3]], function (v) { v0 = v; if (an) { an.stop(); an = null; } dibuja(v, 1); resumen(v); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); var v = v0; an = X.anima(2400, function (t) { dibuja(v, t); }, function () { an = null; }); });
  }

  /* ---------- Lab: regla de cálculo ---------- */
  function labRegla() {
    var raiz = $('#lab-regla'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), an = null, v0, L = 280, x0 = 40;
    var px = function (v) { return x0 + L * Math.log10(v); };
    function dibuja(v, t) {
      var a = v.a, b = v.b, off = L * Math.log10(a) * X.suave(t); X.clear(svg); svg.setAttribute('viewBox', '0 0 640 240'); var g = el('g', {}, svg), k;
      el('rect', { x: x0 - 20, y: 40, width: 2 * L + 40, height: 60, rx: 6, fill: '#fef3c7', stroke: '#b45309' }, g);
      for (k = 1; k <= 100; k += (k < 10 ? 0.5 : 5)) { var may = k < 10 ? Number.isInteger(k) : k % 10 === 0; el('line', { x1: px(k), x2: px(k), y1: 100, y2: 100 - (may ? 22 : 11), stroke: '#334155', 'stroke-width': may ? 1.6 : 1 }, g); if (may && (k <= 10 || k % 20 === 0 || k === 50)) el('text', { x: px(k), y: 70, 'text-anchor': 'middle', class: 'mx-tick', text: String(k) }, g); }
      el('text', { x: x0 - 16, y: 58, class: 'mx-tick', text: 'D' }, g);
      var gb = el('g', { transform: 'translate(' + off + ',0)' }, g);
      el('rect', { x: x0 - 20, y: 102, width: L + 40, height: 56, rx: 6, fill: '#e0f2fe', stroke: '#0369a1' }, gb);
      for (k = 1; k <= 10; k += 0.5) { var mj = Number.isInteger(k); el('line', { x1: px(k), x2: px(k), y1: 102, y2: 102 + (mj ? 22 : 11), stroke: '#334155', 'stroke-width': mj ? 1.6 : 1 }, gb); if (mj) el('text', { x: px(k), y: 140, 'text-anchor': 'middle', class: 'mx-tick', text: String(k) }, gb); }
      el('text', { x: x0 - 16, y: 152, class: 'mx-tick', text: 'C' }, gb);
      el('line', { x1: px(b), x2: px(b), y1: 102, y2: 160, stroke: COL.y, 'stroke-width': 3 }, gb);
      el('line', { x1: px(a), x2: px(a), y1: 34, y2: 100, stroke: COL.x, 'stroke-width': 3 }, g);
      el('text', { x: px(a), y: 28, 'text-anchor': 'middle', class: 'mx-lbl', fill: COL.x, text: 'a = ' + f(a) }, g);
      if (t >= 1) {
        var p = px(a * b); el('line', { x1: p, x2: p, y1: 34, y2: 175, stroke: COL.sol, 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, g);
        el('text', { x: p, y: 192, 'text-anchor': 'middle', class: 'mx-lbl', fill: COL.sol, text: 'a·b = ' + f(a * b, 3) }, g);
        var y = 212; el('line', { x1: px(1), x2: px(a), y1: y, y2: y, stroke: COL.x, 'stroke-width': 5 }, g); el('line', { x1: px(a), x2: px(a * b), y1: y, y2: y, stroke: COL.y, 'stroke-width': 5 }, g);
        el('text', { x: (px(1) + px(a)) / 2, y: y + 18, 'text-anchor': 'middle', class: 'mx-tick', fill: COL.x, text: 'log a' }, g); el('text', { x: (px(a) + px(a * b)) / 2, y: y + 18, 'text-anchor': 'middle', class: 'mx-tick', fill: COL.y, text: 'log b' }, g);
      }
    }
    function resumen(v) {
      var a = v.a, b = v.b;
      res.innerHTML = '<p class="mb-1">Distancias desde el 1: ' + M(C('x', '\\log ' + f(a) + ' \\approx ' + f(Math.log10(a), 4))) + ' y ' + M(C('y', '\\log ' + f(b) + ' \\approx ' + f(Math.log10(b), 4))) + '. Juntas miden ' + M(f(Math.log10(a) + Math.log10(b), 4) + ' = \\log ' + C('sol', f(a * b, 4))) + '.</p>' +
        '<p class="mb-0">La regla <b>suma longitudes</b> y, como las marcas están en escala logarítmica, el resultado es el <b>producto</b>: ' + M('\\log a + \\log b = \\log(ab)') + '. Así se multiplicaba con reglas de cálculo, inventadas a partir de los logaritmos de Napier (Oughtred diseñó una circular en 1630).</p>';
      Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['a', 'a', 1, 10, 0.5, 2], ['b', 'b', 1, 10, 0.5, 3]], function (v) { v0 = v; if (an) { an.stop(); an = null; } dibuja(v, 1); resumen(v); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); var v = v0; an = X.anima(2600, function (t) { dibuja(v, t); }, function () { an = null; dibuja(v, 1); }); });
  }

  /* ---------- EJ: logaritmo con la definición ---------- */
  function baseComun(b, x) {
    for (var c = 2; c <= 12; c++) { var m = Math.log(b) / Math.log(c), n = Math.log(x) / Math.log(c), Fm = X.toFrac(m, 1), Fn = X.toFrac(n, 6);
      if (Fm && Fn && Math.abs(Math.pow(c, Fm[0]) - b) < 1e-9 * b && Math.abs(Math.pow(c, Fn[0] / Fn[1]) - x) < 1e-9 * x) return { c: c, m: Fm[0], n: Fn[0] / Fn[1] }; }
    return null;
  }
  function ejLog() {
    X.ejemplo({
      raiz: '#ej-log', id: 'MAT4-U3-T06-EJ01', propuesta: { b: '2', x: '8' },
      validar: function (v) { var o = X.nums(v, ['b', 'x']); if (!o) return 'Escribe la base y el número.'; if (o.b <= 0 || o.b === 1) return '<b>Restricción:</b> la base debe ser positiva y distinta de 1.'; if (o.x <= 0) return M('\\log_b x') + ' solo existe para ' + M('x > 0') + ': ninguna potencia de una base positiva da ' + M(q(o.x)) + '.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['b', 'x']); o.y = Math.log(o.x) / Math.log(o.b); o.bc = baseComun(o.b, o.x); o.exacto = !!o.bc || Math.abs(o.y - Math.round(o.y)) < 1e-12; o.op = X.logOp(o.b); return o; },
      resumen: function (o) { return MD(o.op + ' ' + q(o.x) + ' = ' + C('sol', o.exacto ? q(+o.y.toFixed(9)) : '\\approx ' + f(o.y, 4))); },
      pasos: function (o) {
        var st = [], b = q(o.b), x = q(o.x);
        st.push(['1. Definición', M(o.op + ' ' + x + ' = y \\iff ' + X.potTex(o.b, 'y') + ' = ' + x) + ': hay que encontrar el exponente.']);
        if (o.bc) {
          var c = o.bc.c, m = o.bc.m, n = o.bc.n;
          st.push(['2. Misma base', (m === 1 ? '' : M(b + ' = ' + c + '^{' + m + '}') + ' y ') + M(x + ' = ' + c + '^{' + q(n) + '}') + '. Entonces ' + M(X.potTex(o.b, 'y') + ' = ' + c + '^{' + (m === 1 ? '' : m) + 'y}') + ' y la ecuación queda ' + M(c + '^{' + (m === 1 ? '' : m) + 'y} = ' + c + '^{' + q(n) + '}') + '.']);
          st.push(['3. Iguala exponentes', M((m === 1 ? '' : m) + 'y = ' + q(n) + ' \\Rightarrow y = ' + C('sol', q(+o.y.toFixed(9))))]);
        } else {
          var k = Math.floor(o.y);
          st.push(['2. Acota', M(X.potTex(o.b, k) + ' = ' + q(Math.pow(o.b, k)) + ' < ' + x + ' < ' + q(Math.pow(o.b, k + 1)) + ' = ' + X.potTex(o.b, k + 1)) + ', así que ' + M(k + ' < y < ' + (k + 1)) + '. No es un exponente «exacto».']);
          st.push(['3. Aproxima', 'Con el cambio de base (3.7): ' + M('y = \\dfrac{\\log ' + x + '}{\\log ' + b + '} \\approx ' + C('sol', f(o.y, 4)))]);
        }
        st.push(['4. Comprueba', M(X.potTex(o.b, o.exacto ? q(+o.y.toFixed(9)) : f(o.y, 4)) + (o.exacto ? ' = ' : ' \\approx ') + f(Math.pow(o.b, o.exacto ? o.y : +o.y.toFixed(4)), 4)) + ' ✔']);
        return st;
      },
      dibujar: function (o, i, rz) {
        var t0 = Math.min(-3, Math.floor(o.y) - 1), t1 = Math.max(3, Math.ceil(o.y) + 1), g = function (t) { return Math.pow(o.b, t); }, hi = Math.min(Math.max(g(t0), g(t1), o.x) * 1.1, Math.max(o.x * 2, 4));
        var Cc = X.cart($('svg.mx-fig', rz), { W: 640, H: 280, x0: t0, x1: t1, y0: -hi * 0.08, y1: hi, step: 1, xn: 'y', yn: 'bʸ' }); X.recorta(Cc);
        Cc.plot(g, { col: X.ABC.a, n: 400 });
        Cc.hline(o.x, { col: CX, w: 2 }); Cc.txt(t0 + 0.2, o.x, 'x = ' + f(o.x, 4), { col: CX, anchor: 'start', dy: -8 });
        if (i < 0 || i >= 2) { Cc.seg(o.y, o.x, o.y, 0, { col: CY, dash: '5 4', w: 2 }); Cc.pt(o.y, o.x, { col: COL.sol, r: 7 }); Cc.pt(o.y, 0, { col: CY, r: 6, label: 'y = ' + f(o.y, 4), dy: 20, anchor: 'middle', dx: 0 }); }
      }
    });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var b = R.pick([2, 3, 5]), k = R.int(2, 6); return { enun: 'Calcula ' + M('\\log_{' + b + '}' + Math.pow(b, k)), campos: [{ et: 'Resultado', v: k }], resp: [['Definición', M(b + '^{' + k + '} = ' + Math.pow(b, k) + ' \\Rightarrow \\log_{' + b + '}' + Math.pow(b, k) + ' = ' + k)]] }; },
    function () { var b = R.pick([2, 3, 4]), y = R.int(2, 4), x = Math.pow(b, y); return X.opcion('¿Cuál es la forma logarítmica de ' + M(b + '^{' + y + '} = ' + x) + '?', M('\\log_{' + b + '}' + x + ' = ' + y), [M('\\log_{' + y + '}' + x + ' = ' + b), M('\\log_{' + b + '}' + y + ' = ' + x), M('\\log_{' + x + '}' + b + ' = ' + y)], [['El logaritmo es el exponente', 'Base ' + M(b) + ', exponente ' + M(y) + ', resultado ' + M(x) + '.']]); },
    function () { var k = R.int(1, 4); return { enun: 'Calcula ' + M('\\log 0.' + '0'.repeat(k - 1) + '1') + ' (base 10).', campos: [{ et: 'Resultado', v: -k }], resp: [['Potencia negativa', M('0.' + '0'.repeat(k - 1) + '1 = 10^{-' + k + '}')]] }; },
    function () { var b = R.pick([3, 7, 12]); return X.opcion('¿Cuánto vale ' + M('\\log_{' + b + '}1 + \\log_{' + b + '}' + b) + '?', M('1'), [M('0'), M(b), M('2')], [['Propiedades', M('\\log_b1 = 0') + ' porque ' + M('b^0 = 1') + '; ' + M('\\log_bb = 1') + ' porque ' + M('b^1 = b') + '.']]); },
    function () { var b = R.pick([2, 3, 5]), y = R.int(2, 4); return { enun: 'Si ' + M('\\log_{' + b + '}x = ' + y) + ', ¿cuánto vale ' + M('x') + '?', campos: [{ et: 'x', v: Math.pow(b, y) }], resp: [['Forma exponencial', M('x = ' + b + '^{' + y + '} = ' + Math.pow(b, y))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labTrad, labRegla, ejLog, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
