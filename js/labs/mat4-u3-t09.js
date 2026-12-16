/* LABORATORIOS · MAT4-U3-T09 (3.9 El logaritmo como función inversa de la exponencial) · Aprendizaje 13.
   Espejo y = x animado con tabla de columnas intercambiadas (lab), inversa de exponencial y logarítmica (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, el = X.el, COL = X.COL, A = X.ABC, q = X.qTex;
  var lgb = function (x, b) { return Math.log(x) / Math.log(b); };

  /* ---------- Lab: espejo y = x ---------- */
  function labEspejo() {
    var raiz = $('#lab-espejo'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), an = null, v0;
    function dibuja(b, t) {
      var Cc = X.cart(svg, { W: 640, H: 360, eq: true, x0: -4, x1: 8, y0: -4, y1: 8, step: 1, ystep: 1, lstep: 2, lystep: 2 }); X.recorta(Cc);
      Cc.line(0, 0, 1, 1, { col: '#64748b', dash: '7 5', w: 2 }); Cc.txt(7, 7, 'y = x', { col: '#64748b', dx: -20, dy: -6 });
      var e = function (x) { return Math.pow(b, x); };
      Cc.plot(e, { col: COL.x, n: 400 });
      var xs = []; for (var x = -3; x <= 3.01; x += 0.5) if (e(x) <= 8) xs.push(x);
      var n = xs.length, s = t * (n + 1);
      xs.forEach(function (x, i) {
        var u = Math.max(0, Math.min(1, s - i)), P = [x, e(x)], Qp = [e(x), x], m = X.suave(u), cx = P[0] + (Qp[0] - P[0]) * m, cy = P[1] + (Qp[1] - P[1]) * m;
        if (u > 0) Cc.seg(P[0], P[1], cx, cy, { col: '#94a3b8', dash: '3 4', w: 1.2 });
        Cc.pt(P[0], P[1], { col: COL.x, r: 4 }); if (u > 0) Cc.pt(cx, cy, { col: COL.y, r: u >= 1 ? 4.5 : 6 });
      });
      if (s >= n) Cc.plot(function (x) { return lgb(x, b); }, { from: 0.001, to: 8, col: COL.y, n: 500, anim: t < 1 });
      Cc.txt(2.2, Math.min(e(2.2), 7.6), 'y = ' + f(b) + 'ˣ', { col: COL.x, anchor: 'end', dx: -10 });
      if (s >= n) Cc.txt(7.5, lgb(7.5, b), 'y = log_' + f(b) + ' x', { col: COL.y, anchor: 'end', dy: b > 1 ? -10 : 18 });
    }
    function resumen(b) {
      var xs = [-2, -1, 0, 1, 2, 3];
      res.innerHTML = '<div class="table-responsive"><table class="table table-sm tabla-mx text-center mb-1"><tbody><tr><th>' + M(C('x', 'x')) + '</th>' + xs.map(function (x) { return '<td>' + M(q(x)) + '</td>'; }).join('') + '</tr><tr><th>' + M(C('x', q(b) + '^x')) + '</th>' + xs.map(function (x) { return '<td>' + M(q(Math.pow(b, x))) + '</td>'; }).join('') + '</tr>' +
        '<tr><th>' + M(C('y', 'x')) + '</th>' + xs.map(function (x) { return '<td>' + M(q(Math.pow(b, x))) + '</td>'; }).join('') + '</tr><tr><th>' + M(C('y', '\\log_{' + q(b) + '}x')) + '</th>' + xs.map(function (x) { return '<td>' + M(q(x)) + '</td>'; }).join('') + '</tr></tbody></table></div>' +
        '<p class="mb-0">Las dos últimas filas son las dos primeras <b>intercambiadas</b>: cada punto ' + M('(x,\\ ' + q(b) + '^x)') + ' de la exponencial (azul) corresponde al punto ' + M('(' + q(b) + '^x,\\ x)') + ' de la logarítmica (verde), su reflejo respecto a ' + M('y = x') + '. Por eso ' + M('\\log_{' + q(b) + '}(' + q(b) + '^x) = x') + ' y ' + M(q(b) + '^{\\log_{' + q(b) + '}x} = x') + '.</p>';
      Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['b', 'Base b', 1.25, 4, 0.25, 2]], function (v) { v0 = v; if (an) { an.stop(); an = null; } dibuja(v.b, 1); resumen(v.b); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); var b = v0.b; an = X.anima(6500, function (t) { dibuja(b, t); }, function () { an = null; }); });
  }

  /* ---------- EJ: inversa ---------- */
  function ejInv() {
    X.ejemplo({
      raiz: '#ej-inv', id: 'MAT4-U3-T09-EJ01', propuesta: { tipo: 'e', p: '2', b: '3' },
      validar: function (v) { var o = X.nums(v, ['p', 'b']); if (!o) return 'Escribe el coeficiente y la base (la base puede ser fracción, 1/2).'; if (o.p === 0) return '<b>Restricción:</b> el coeficiente no puede ser 0.'; if (o.b <= 0 || o.b === 1) return '<b>Restricción:</b> ' + M('b > 0') + ' y ' + M('b \\ne 1') + '.'; if (Math.abs(o.p) > 20 || o.b > 20 || o.b < 0.05) return 'Usa valores moderados (coeficiente hasta 20; base entre 0.05 y 20).'; return null; },
      preparar: function (v) {
        var o = X.nums(v, ['p', 'b']); o.tipo = v.tipo === 'l' ? 'l' : 'e'; var p = o.p, b = o.b;
        if (o.tipo === 'e') { o.f = function (x) { return p * Math.pow(b, x); }; o.g = function (x) { return lgb(x / p, b); }; o.fT = X.expTex(p, b); o.gT = '\\log_{' + q(b) + '}' + (p === 1 ? 'x' : '\\dfrac{x}{' + q(p) + '}'); o.domG = p > 0 ? '(0,\\ \\infty)' : '(-\\infty,\\ 0)'; o.ranG = '\\mathbb{R}'; }
        else { o.f = function (x) { return p * lgb(x, b); }; o.g = function (x) { return Math.pow(b, x / p); }; o.fT = (p === 1 ? '' : p === -1 ? '-' : q(p)) + '\\log_{' + q(b) + '}x'; o.gT = X.potTex(b, p === 1 ? 'x' : '\\frac{x}{' + q(p) + '}'); o.domG = '\\mathbb{R}'; o.ranG = '(0,\\ \\infty)'; }
        o.x0 = o.tipo === 'e' ? 1 : b; o.y0 = o.f(o.x0); return o;
      },
      resumen: function (o) { return MD('f(x) = ' + o.fT + '\\quad\\Longrightarrow\\quad f^{-1}(x) = ' + C('y', o.gT)); },
      pasos: function (o) {
        var p = q(o.p), b = q(o.b), st = [];
        st.push(['1. Escribe y = f(x)', M('y = ' + o.fT)]);
        st.push(['2. Intercambia x y y', M('x = ' + (o.tipo === 'e' ? (o.p === 1 ? '' : p + '\\cdot ') + X.potTex(o.b, 'y') : (o.p === 1 ? '' : o.p === -1 ? '-' : p) + '\\log_{' + b + '}y')) + ' (así se refleja en ' + M('y = x') + ').']);
        if (o.tipo === 'e') st.push(['3. Despeja y', (o.p === 1 ? '' : M(X.potTex(o.b, 'y') + ' = \\dfrac{x}{' + p + '}') + '; ') + 'por la definición de logaritmo, ' + M('y = ' + o.gT) + '.']);
        else st.push(['3. Despeja y', (o.p === 1 ? '' : M('\\log_{' + b + '}y = \\dfrac{x}{' + p + '}') + '; ') + 'en forma exponencial, ' + M('y = ' + o.gT) + '.']);
        st.push(['4. La inversa', MD('f^{-1}(x) = ' + C('y', o.gT))]);
        st.push(['5. Dominio y rango', 'Se intercambian: ' + M('\\text{Dom}(f^{-1}) = ' + o.domG) + ' y ' + M('\\text{Rango}(f^{-1}) = ' + o.ranG) + '.']);
        st.push(['6. Comprueba', M('f(' + q(o.x0) + ') = ' + f(o.y0, 4)) + ' y ' + M('f^{-1}(' + f(o.y0, 4) + ') = ' + f(o.g(o.y0), 4)) + ': regresa al valor inicial. ✔']);
        return st;
      },
      dibujar: function (o, i, rz) {
        var Cc = X.cart($('svg.mx-fig', rz), { W: 640, H: 340, eq: true, x0: -7, x1: 9, y0: -6, y1: 8, step: 1, ystep: 1, lstep: 2, lystep: 2 }); X.recorta(Cc);
        Cc.line(0, 0, 1, 1, { col: '#64748b', dash: '7 5', w: 2 });
        var dom = function (fn, tipo) { return tipo === 'exp' ? { from: -7, to: 9 } : o.p > 0 || o.tipo === 'l' ? { from: 0.0005, to: 9 } : { from: -7, to: -0.0005 }; };
        Cc.plot(o.f, Object.assign({ col: COL.x, n: 600 }, o.tipo === 'e' ? { from: -7, to: 9 } : { from: 0.0005, to: 9 }));
        if (i < 0 || i >= 3) Cc.plot(o.g, Object.assign({ col: COL.y, n: 600, anim: i === 3 }, o.tipo === 'l' ? { from: -7, to: 9 } : dom(o.g, 'log')));
        if (i < 0 || i >= 1) { Cc.pt(o.x0, o.y0, { col: COL.x, r: 6.5 }); Cc.pt(o.y0, o.x0, { col: COL.y, r: 6.5 }); Cc.seg(o.x0, o.y0, o.y0, o.x0, { col: '#94a3b8', dash: '3 4', w: 1.4 }); }
      }
    });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var b = R.pick([2, 3, 5, 10]); return X.opcion('¿Cuál es la inversa de ' + M('f(x) = ' + b + '^x') + '?', M(X.logOp(b) + ' x'), [M(b + '^{-x}'), M('\\dfrac{1}{' + b + '^x}'), M('x^{' + b + '}')], [['Definición', M('y = ' + b + '^x \\iff x = \\log_{' + b + '}y') + '; al intercambiar, ' + M('f^{-1}(x) = \\log_{' + b + '}x') + '.']]); },
    function () { var k = R.int(2, 5); return { enun: 'Si ' + M('f(x) = 10^x') + ', ¿cuánto vale ' + M('f^{-1}(' + Math.pow(10, k) + ')') + '?', campos: [{ et: 'Valor', v: k }], resp: [['Inversa', M('f^{-1}(x) = \\log x') + ' y ' + M('\\log ' + Math.pow(10, k) + ' = ' + k)]] }; },
    function () { var b = R.pick([2, 3]), x = R.int(2, 4), y = Math.pow(b, x); return X.opcion('El punto ' + M('(' + x + ',\\ ' + y + ')') + ' está en la gráfica de ' + M('y = ' + b + '^x') + '. ¿Qué punto está en la de ' + M('y = \\log_{' + b + '}x') + '?', M('(' + y + ',\\ ' + x + ')'), [M('(' + x + ',\\ ' + y + ')'), M('(-' + x + ',\\ ' + y + ')'), M('(' + x + ',\\ -' + y + ')')], [['Reflejo en y = x', 'Se intercambian las coordenadas.']]); },
    function () { var b = R.pick([2, 3]), k = R.int(2, 4); return { enun: 'Calcula ' + M(b + '^{\\log_{' + b + '}' + k + '}') + '.', campos: [{ et: 'Valor', v: k }], resp: [['Inversas', 'La exponencial deshace al logaritmo: ' + M('b^{\\log_b x} = x') + '.']] }; },
    function () { var b = R.pick([2, 3]); return X.opcion('¿Cuál es el rango de la inversa de ' + M('f(x) = ' + b + '^x') + '?', M('(-\\infty,\\ \\infty)'), [M('(0,\\ \\infty)'), M('[0,\\ \\infty)'), M('(1,\\ \\infty)')], [['Se intercambian', 'El rango de la inversa es el dominio de ' + M('f') + ': ' + M('\\mathbb{R}') + '.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labEspejo, ejInv, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
