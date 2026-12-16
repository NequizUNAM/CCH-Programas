/* LABORATORIOS · MAT1-U3-T04 (3.4 Aplicación de ecuaciones de primer grado) · Aprendizaje 4.
   Del tanteo a la ecuación (SVG), problemas con planteamiento, resolución y comprobación (EJ), banco (PR, de la plantilla). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, el = X.el, R = X.R;

  function labTanteo() {
    var raiz = $('#lab-tanteo'); if (!raiz) return;
    var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['x', 'Edad que pruebas para Luis (años)', 5, 25, 1, 9]], function (o) {
      var x = o.x, izq = x + 6, der = 2 * (x - 4), W = 520, mx = 50; X.clear(svg);
      [['Dentro de 6 años: x + 6', izq, '#1565C0'], ['Doble de hace 4 años: 2(x − 4)', der, '#EF6C00']].forEach(function (f, i) {
        var y = 30 + i * 70, w = Math.max(4, W * Math.max(0, f[1]) / mx);
        el('text', { x: 10, y: y - 6, class: 'mx-tick', fill: f[2], text: f[0] }, svg);
        el('rect', { x: 10, y: y, width: w, height: 34, rx: 6, fill: f[2], 'fill-opacity': 0.75, class: 'mx-in-ani' }, svg);
        el('text', { x: 18 + w, y: y + 23, class: 'mx-lbl', fill: f[2], text: String(f[1]) }, svg);
      });
      var ok = izq === der;
      el('text', { x: 10, y: 190, class: 'mx-lbl', fill: ok ? '#2E7D32' : '#C62828', text: ok ? '¡Las barras son iguales: x = ' + x + ' cumple la condición!' : (izq > der ? 'El lado izquierdo es mayor: prueba una edad más grande.' : 'El lado derecho es mayor: prueba una edad más pequeña.') }, svg);
      res.innerHTML = 'Ecuación: ' + M('x + 6 = 2(x - 4)') + ' ⇒ ' + M('x + 6 = 2x - 8') + ' ⇒ ' + M('14 = x') + '. ' + (ok ? 'Coincide con tu tanteo.' : 'Con x = ' + x + ': ' + M(izq + (izq > der ? ' > ' : ' < ') + der) + '.');
      Util.tex(res);
    });
  }

  var TIPOS = {
    consec: { et: ['Cuántos consecutivos', 'Suma', '—', '—'], d: ['3', '87', '0', '0'] },
    edad: { et: ['Dentro de (años)', 'Veces (doble = 2)', 'Hace (años)', '—'], d: ['6', '2', '4', '0'] },
    rect: { et: ['Largo − ancho (m)', 'Perímetro (m)', '—', '—'], d: ['5', '58', '0', '0'] },
    bol: { et: ['Total de boletos', 'Precio adulto ($)', 'Precio estudiante ($)', 'Recaudado ($)'], d: ['80', '60', '35', '3925'] }
  };
  function etq(raiz, t) { ['d1', 'd2', 'd3', 'd4'].forEach(function (k, i) { var lab = $('[name="' + k + '"]', raiz).parentNode; lab.firstChild.nodeValue = TIPOS[t].et[i]; lab.style.display = TIPOS[t].et[i] === '—' ? 'none' : ''; }); }
  function ejProb() {
    var raiz = $('#ej-prob'); if (!raiz) return; var sel = $('[name="tipo"]', raiz);
    sel.addEventListener('change', function () { ['d1', 'd2', 'd3', 'd4'].forEach(function (k, i) { $('[name="' + k + '"]', raiz).value = TIPOS[sel.value].d[i]; }); etq(raiz, sel.value); });
    X.ejemplo({
      raiz: raiz, id: 'MAT1-U3-T04-EJ01', propuesta: { tipo: 'consec', d1: '3', d2: '87', d3: '0', d4: '0' },
      validar: function (v) {
        etq(raiz, v.tipo); var d = ['d1', 'd2', 'd3', 'd4'].map(function (k) { return +v[k]; });
        if (d.some(function (z) { return !isFinite(z); })) return 'Escribe números.';
        if (v.tipo === 'consec' && (!Number.isInteger(d[0]) || d[0] < 2 || d[0] > 8)) return 'Usa de 2 a 8 números consecutivos.';
        if (v.tipo === 'edad' && (d[1] <= 1 || d[0] < 0 || d[2] < 0)) return 'Las veces deben ser mayores que 1 y los años no negativos.';
        if (v.tipo === 'rect' && (d[0] < 0 || d[1] <= 2 * d[0])) return 'El perímetro debe ser mayor que el doble de la diferencia (si no, el ancho no sería positivo).';
        if (v.tipo === 'bol' && (d[1] === d[2] || d[0] <= 0)) return 'Los dos precios deben ser distintos y el total de boletos positivo.';
        return null;
      },
      preparar: function (v) { return { tipo: v.tipo, d: ['d1', 'd2', 'd3', 'd4'].map(function (k) { return Q.parse(v[k]) || Q.F(0); }) }; },
      pasos: function (v) {
        var d = v.d, P = [], x, ok, t = Q.tex;
        if (v.tipo === 'consec') {
          var n = Q.val(d[0]), S = d[1], suma = Q.F(n * (n - 1) / 2); x = Q.div(Q.sub(S, suma), Q.F(n)); ok = x[1] === 1;
          P.push(['Incógnita', M('x') + ' = el menor de los ' + n + ' números; los demás son ' + M(Array.from({ length: n - 1 }, function (_, i) { return 'x + ' + (i + 1); }).join(',\\ ')) + '.']);
          P.push(['Ecuación', MD(Array.from({ length: n }, function (_, i) { return i ? '(x + ' + i + ')' : 'x'; }).join(' + ') + ' = ' + t(S))]);
          P.push(['Reducir', MD(n + 'x + ' + t(suma) + ' = ' + t(S))]);
          P.push(['Resolver', MD(n + 'x = ' + t(Q.sub(S, suma)) + '\\;\\Rightarrow\\; x = ' + X.C('sol', t(x)))]);
          P.push(['Comprobar en el enunciado', ok ? 'Los números son ' + Array.from({ length: n }, function (_, i) { return Q.val(x) + i; }).join(', ') + ' y suman ' + t(S) + ' ✔' : '<span class="c-res">x no es entero: no existen ' + n + ' enteros consecutivos con esa suma.</span>']);
        } else if (v.tipo === 'edad') {
          var a = d[0], k = d[1], b = d[2]; /* x + a = k(x − b) */ x = Q.div(Q.add(a, Q.mul(k, b)), Q.sub(k, Q.F(1))); ok = Q.val(x) - Q.val(b) >= 0;
          P.push(['Incógnita', M('x') + ' = edad actual de Luis (años).']);
          P.push(['Expresar', 'Dentro de ' + t(a) + ' años: ' + M('x + ' + t(a)) + '; hace ' + t(b) + ' años: ' + M('x - ' + t(b)) + '.']);
          P.push(['Ecuación', MD('x + ' + t(a) + ' = ' + t(k) + '(x - ' + t(b) + ')')]);
          P.push(['Distributiva y transposición', MD('x + ' + t(a) + ' = ' + t(k) + 'x - ' + t(Q.mul(k, b)) + '\\;\\Rightarrow\\; ' + t(Q.add(a, Q.mul(k, b))) + ' = ' + t(Q.sub(k, Q.F(1))) + 'x')]);
          P.push(['Resolver', MD('x = ' + X.C('sol', t(x)) + '\\text{ años}')]);
          P.push(['Comprobar', ok ? 'En ' + t(a) + ' años tendrá ' + M(t(Q.add(x, a))) + '; hace ' + t(b) + ' tenía ' + M(t(Q.sub(x, b))) + '; ' + M(t(k) + '\\cdot ' + t(Q.sub(x, b)) + ' = ' + t(Q.mul(k, Q.sub(x, b)))) + ' ✔' : '<span class="c-res">Hace ' + t(b) + ' años la edad sería negativa: los datos no son posibles.</span>']);
        } else if (v.tipo === 'rect') {
          var dif = d[0], Pm = d[1]; x = Q.div(Q.sub(Pm, Q.mul(Q.F(2), dif)), Q.F(4)); var largo = Q.add(x, dif);
          P.push(['Incógnita', M('x') + ' = ancho (m); largo = ' + M('x + ' + t(dif)) + '.']);
          P.push(['Ecuación (perímetro)', MD('2x + 2(x + ' + t(dif) + ') = ' + t(Pm))]);
          P.push(['Resolver', MD('4x + ' + t(Q.mul(Q.F(2), dif)) + ' = ' + t(Pm) + '\\;\\Rightarrow\\; x = ' + X.C('sol', t(x)))]);
          P.push(['Responder', 'Ancho ' + M(t(x)) + ' m, largo ' + M(t(largo)) + ' m; área ' + M(t(x) + '\\cdot ' + t(largo) + ' = ' + t(Q.mul(x, largo)) + '\\text{ m}^2') + '.']);
          P.push(['Comprobar', M('2\\left(' + t(x) + '\\right) + 2\\left(' + t(largo) + '\\right) = ' + t(Pm)) + ' ✔']);
        } else {
          var T = d[0], pa = d[1], pe = d[2], I = d[3]; x = Q.div(Q.sub(I, Q.mul(pe, T)), Q.sub(pa, pe)); var y = Q.sub(T, x); ok = x[1] === 1 && Q.val(x) >= 0 && Q.val(y) >= 0;
          P.push(['Incógnita', M('x') + ' = boletos de adulto; estudiantes = ' + M(t(T) + ' - x') + '.']);
          P.push(['Ecuación (dinero)', MD(t(pa) + 'x + ' + t(pe) + '(' + t(T) + ' - x) = ' + t(I))]);
          P.push(['Distributiva y reducción', MD(t(Q.sub(pa, pe)) + 'x + ' + t(Q.mul(pe, T)) + ' = ' + t(I))]);
          P.push(['Resolver', MD('x = \\dfrac{' + t(I) + ' - ' + t(Q.mul(pe, T)) + '}{' + t(Q.sub(pa, pe)) + '} = ' + X.C('sol', t(x)))]);
          P.push(['Comprobar', ok ? t(x) + ' de adulto y ' + t(y) + ' de estudiante: ' + M(t(pa) + '(' + t(x) + ') + ' + t(pe) + '(' + t(y) + ') = ' + t(I)) + ' ✔' : '<span class="c-res">El resultado no es un número entero no negativo de boletos: revisa los datos.</span>']);
        }
        return P;
      }
    });
  }

  var gens = [
    function () { var x = R.int(10, 60), n = R.pick([3, 4, 5]), S = n * x + n * (n - 1) / 2; return { enun: 'La suma de ' + n + ' números enteros consecutivos es ' + S + '. ¿Cuál es el menor?', campos: [{ et: 'Menor', v: x }], resp: [['Ecuación', M(Array.from({ length: n }, function (_, i) { return i ? '(x+' + i + ')' : 'x'; }).join(' + ') + ' = ' + S)], ['Reducir', M(n + 'x + ' + n * (n - 1) / 2 + ' = ' + S)], ['Resolver', M('x = ' + X.C('sol', String(x))) + ' → ' + Array.from({ length: n }, function (_, i) { return x + i; }).join(', ')]] }; },
    function () { var x, k, a, b; do { x = R.int(8, 20); k = R.pick([2, 3]); a = R.int(2, 10); b = k * (x - a) - x; } while (b <= 0); return { enun: 'Dentro de ' + b + ' años, la edad de Luis será ' + (k === 2 ? 'el doble' : 'el triple') + ' de la que tenía hace ' + a + ' años. ¿Qué edad tiene Luis?', campos: [{ et: 'Edad', v: x }], resp: [['Ecuación', M('x + ' + b + ' = ' + k + '(x - ' + a + ')')], ['Resolver', M('x + ' + b + ' = ' + k + 'x - ' + k * a + '\\Rightarrow x = ' + X.C('sol', String(x)))]] }; },
    function () { var w = R.int(4, 20), d = R.int(2, 9), P = 4 * w + 2 * d; return { enun: 'El largo de un terreno rectangular mide ' + d + ' m más que su ancho y su perímetro es de ' + P + ' m. ¿Cuánto mide el ancho y cuál es el área?', campos: [{ et: 'Ancho (m)', v: w }, { et: 'Área (m²)', v: w * (w + d) }], resp: [['Ecuación', M('2x + 2(x + ' + d + ') = ' + P)], ['Resolver', M('4x + ' + 2 * d + ' = ' + P + '\\Rightarrow x = ' + w)], ['Área', M(w + '\\cdot ' + (w + d) + ' = ' + X.C('sol', String(w * (w + d))))]] }; },
    function () { var ca = R.pick([18, 20, 25]), cb = R.pick([10, 12, 15]), na = R.int(20, 60), nb = R.int(20, 60), T = na + nb, I = ca * na + cb * nb; return { enun: 'Se vendieron ' + T + ' boletos: los de adulto a $' + ca + ' y los de estudiante a $' + cb + '. Si se recaudaron $' + I + ', ¿cuántos de adulto se vendieron?', campos: [{ et: 'Adultos', v: na }], resp: [['Una incógnita', 'Adultos x, estudiantes ' + M(T + ' - x')], ['Ecuación', M(ca + 'x + ' + cb + '(' + T + ' - x) = ' + I)], ['Resolver', M((ca - cb) + 'x = ' + (I - cb * T) + '\\Rightarrow x = ' + X.C('sol', String(na)))]] }; },
    function () { var p = R.pick([120, 180, 240, 300]), f = R.pick([[1, 3], [1, 4], [2, 5]]); var x = p / (1 - f[0] / f[1]); if (!Number.isInteger(x)) { x = 360; p = x * (1 - f[0] / f[1]); } return { enun: 'Gasté ' + M('\\tfrac{' + f[0] + '}{' + f[1] + '}') + ' de mi dinero y me quedan $' + p + '. ¿Cuánto tenía?', campos: [{ et: '$', v: x }], resp: [['Ecuación', M('x - \\tfrac{' + f[0] + '}{' + f[1] + '}x = ' + p)], ['Resolver', M('\\tfrac{' + (f[1] - f[0]) + '}{' + f[1] + '}x = ' + p + '\\Rightarrow x = ' + X.C('sol', String(x)))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labTanteo, ejProb, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  });
})();
