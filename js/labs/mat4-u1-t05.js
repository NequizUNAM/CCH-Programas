/* LABORATORIOS · MAT4-U1-T05 (1.5 Problemas de aplicación) · Aprendizaje 12.
   Caja de volumen máximo con animación de plegado (lab), población de México con datos censales del INEGI
   y ajuste polinomial por mínimos cuadrados (lab), corral junto al río (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, $$ = X.$$, R = X.R, C = X.C, f = X.fmt, vt = X.vtex;

  /* ---------- Lab: caja de volumen máximo ---------- */
  function labCaja() {
    var raiz = $('#lab-caja2'); if (!raiz) return; var svgs = $$('svg', raiz), res = $('.mx-resumen', raiz), L = 30, W = 20, c = [4, -2 * (L + W), L * W, 0], an = null, xs = 4, traza = null;
    var V = function (x) { return X.horner(c, x); }, mejor = (function () { var bx = 0, bv = 0; for (var x = 0; x <= 10; x += 0.01) if (V(x) > bv) { bv = V(x); bx = x; } return [bx, bv]; })();
    function draw(x, th, tr) {
      var s = svgs[0]; X.clear(s); s.setAttribute('viewBox', '0 0 640 240'); X.caja(s, L, W, x, th, { x: 120, y: 10, w: 400, h: 210 });
      X.el('text', { x: 320, y: 234, 'text-anchor': 'middle', class: 'mx-lbl', text: 'x = ' + f(x, 2) + ' cm → caja de ' + f(L - 2 * x, 2) + ' × ' + f(W - 2 * x, 2) + ' × ' + f(x, 2) }, s);
      var Cc = X.cart(svgs[1], { W: 640, H: 300, x0: -1.2, x1: 10.5, y0: -60, y1: 1250, step: 0.5, lstep: 1, ystep: 100, lystep: 200, xn: 'x (cm)', yn: 'V (cm³)' }); X.recorta(Cc);
      Cc.plot(V, { from: 0, to: tr == null ? 10 : tr, col: X.COL.x }); Cc.pt(x, V(x), { col: X.COL.sol, r: 7, label: 'V = ' + f(V(x), 1) });
      if (tr == null || tr >= mejor[0]) { Cc.vline(mejor[0], { col: X.COL.y }); }
      res.innerHTML = '<p class="mb-0">' + M('V(x) = x(30 - 2x)(20 - 2x) = ' + X.polTex(c)) + ', dominio ' + M('(0,\\ 10)') + '. Con ' + M('x = ' + f(x, 2)) + ': ' + M('V = ' + f(V(x), 1)) + ' cm³. ' +
        (tr == null || tr >= mejor[0] ? 'Recorriendo la tabla con pasos de 0.01 cm, el volumen mayor se obtiene con ' + M(C('y', 'x \\approx ' + f(mejor[0], 2))) + ' cm: ' + M('V \\approx ' + f(mejor[1], 1)) + ' cm³ (línea verde).' : '') + '</p>'; Util.tex(res);
    }
    var sl = X.sliders($('.ctl', raiz), [['x', 'Recorte x (cm)', 0.5, 9.5, 0.1, 4]], function (v) { if (an) an.stop(); xs = v.x; draw(xs, Math.PI / 2); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop();
      an = X.anima(7000, function (t) { if (t < 0.25) draw(2, (t / 0.25) * Math.PI / 2, 0); else { var x = 0.2 + (t - 0.25) / 0.75 * 9.6; draw(x, Math.PI / 2, x); } }, function () { draw(mejor[0], Math.PI / 2); }); });
    draw(xs, Math.PI / 2);
  }

  /* ---------- Lab: población de México (INEGI, censos 1950–2020) ---------- */
  var POB = [[1950, 25.791017], [1960, 34.923129], [1970, 48.225238], [1980, 66.846833], [1990, 81.249645], [2000, 97.483412], [2010, 112.336538], [2020, 126.014024]];
  function ajusta(g) { /* mínimos cuadrados en t = (año − 1950)/10 */
    var n = g + 1, A = [], b = [], i, j, k;
    for (i = 0; i < n; i++) { A.push([]); for (j = 0; j < n; j++) A[i].push(POB.reduce(function (s, p) { return s + Math.pow((p[0] - 1950) / 10, i + j); }, 0)); b.push(POB.reduce(function (s, p) { return s + p[1] * Math.pow((p[0] - 1950) / 10, i); }, 0)); }
    for (k = 0; k < n; k++) { var mx = k; for (i = k + 1; i < n; i++) if (Math.abs(A[i][k]) > Math.abs(A[mx][k])) mx = i; var t = A[k]; A[k] = A[mx]; A[mx] = t; t = b[k]; b[k] = b[mx]; b[mx] = t;
      for (i = k + 1; i < n; i++) { var m = A[i][k] / A[k][k]; for (j = k; j < n; j++) A[i][j] -= m * A[k][j]; b[i] -= m * b[k]; } }
    var x = []; for (i = n - 1; i >= 0; i--) { var s = b[i]; for (j = i + 1; j < n; j++) s -= A[i][j] * x[j]; x[i] = s / A[i][i]; }
    return x.reverse(); /* de mayor a menor grado */
  }
  /* polinomio con coeficientes decimales (sin convertir a fracción) */
  function dec(c, v) { var n = c.length - 1, out = ''; c.forEach(function (k, i) { var g = n - i, a = f(Math.abs(k), 4), t = a + (g === 0 ? '' : g === 1 ? v : v + '^{' + g + '}'); out += out ? (k < 0 ? ' - ' : ' + ') + t : (k < 0 ? '-' : '') + t; }); return out; }
  function labPob() {
    var raiz = $('#lab-pob'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), g = 2, anio = 2030;
    function draw() {
      var c = ajusta(g), P = function (yr) { return X.horner(c, (yr - 1950) / 10); }, Cc = X.cart(svg, { W: 640, H: 340, x0: 1935, x1: 2065, y0: 0, y1: 200, step: 10, lstep: 20, ystep: 20, lystep: 40, xn: 'año', yn: 'millones', xf: function (x) { return String(Math.round(x)); } }); X.recorta(Cc);
      Cc.rect(1950, 0, 70, 200, { fill: 'rgba(46,125,50,.07)' });
      Cc.plot(P, { col: X.COL.x, from: 1935, to: 2065 });
      POB.forEach(function (p) { Cc.pt(p[0], p[1], { col: X.COL.par, r: 5.5 }); });
      Cc.vline(anio, { col: X.COL.sol }); Cc.pt(anio, P(anio), { col: X.COL.sol, r: 7, label: f(P(anio), 1) + ' M', dx: anio > 2040 ? -10 : 10, anchor: anio > 2040 ? 'end' : 'start' });
      var sse = POB.reduce(function (s, p) { return s + Math.pow(p[1] - P(p[0]), 2); }, 0), ma = POB.reduce(function (s, p) { return s + p[1]; }, 0) / POB.length, sst = POB.reduce(function (s, p) { return s + Math.pow(p[1] - ma, 2); }, 0);
      var fuera = anio < 1950 || anio > 2020;
      res.innerHTML = '<p class="mb-1">Modelo de grado ' + g + ' (mínimos cuadrados, ' + M('t') + ' = décadas desde 1950): ' + M('P(t) = ' + dec(c, 't')) + ' millones. ' + M('R^2 = ' + f(1 - sse / sst, 4)) + '.</p>' +
        '<p class="mb-1">Para ' + anio + ' (' + M('t = ' + f((anio - 1950) / 10, 2)) + '): ' + M(C('sol', 'P \\approx ' + f(P(anio), 1))) + ' millones.' + (fuera ? ' <b>⚠ Extrapolación:</b> ese año está fuera de los datos (zona verde, 1950–2020); el modelo puede fallar mucho.' : '') + '</p>' +
        X.htable(['Año', 'Censo (millones)', 'Modelo', 'Diferencia'], POB.map(function (p) { return [p[0], f(p[1], 2), f(P(p[0]), 2), f(p[1] - P(p[0]), 2)]; })) + '<p class="mx-nota mb-0">Compara las predicciones de los tres grados para 2050 o para 1940: coinciden dentro de los datos y se separan fuera de ellos.</p>';
      Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['y', 'Año a estimar', 1940, 2060, 5, 2030]], function (v) { anio = v.y; draw(); });
    $$('.sel-grado [data-g]', raiz).forEach(function (b) { b.addEventListener('click', function () { g = +b.getAttribute('data-g'); $$('.sel-grado [data-g]', raiz).forEach(function (o) { o.classList.toggle('btn-lab--sec', o !== b); }); draw(); }); });
  }

  /* ---------- EJ: corral junto al río ---------- */
  function ejCorral() {
    X.ejemplo({
      raiz: '#ej-corral', id: 'MAT4-U1-T05-EJ01', propuesta: { P: '120', x: '20' },
      validar: function (v) { var P = X.num(v.P), x = X.num(v.x); if (P === null || x === null) return 'Escribe la malla y el lado x.'; if (P <= 0) return 'La malla debe medir más de 0 m.'; if (!(x > 0 && x < P / 2)) return '<b>Restricción del contexto:</b> ' + M('0 < x < ' + vt(P / 2)) + ' (si ' + M('x \\ge ' + vt(P / 2)) + ' no queda malla para el lado paralelo al río).'; return null; },
      preparar: function (v) { var P = X.num(v.P), x = X.num(v.x); return { P: P, x: x, A: x * (P - 2 * x), h: P / 4, Am: P * P / 8 }; },
      abc: function (o) { return X.funABC(-2, o.P, 0, 'A(x) ='); },
      resumen: function (o) { return '<p class="mb-0">' + M('A(x) = x(' + vt(o.P) + ' - 2x) = -2x^2 + ' + vt(o.P) + 'x') + ', dominio ' + M('(0,\\ ' + vt(o.P / 2) + ')') + '. Área máxima: ' + M(C('sol', vt(o.Am) + '\\ \\text{m}^2')) + ' con ' + M('x = ' + vt(o.h)) + ' m.</p>'; },
      pasos: function (o) {
        return [['1. Variables', M('x') + ' = lado perpendicular al río (hay dos). El lado paralelo usa lo que sobra: ' + M(vt(o.P) + ' - 2x') + ' m.'],
          ['2. Modelo', M('A(x) = x(' + vt(o.P) + ' - 2x) = ' + X.terms([[-2, 'x^2'], [o.P, 'x']])) + ': polinomio de grado 2 con ' + M(X.cabc('a', -2) + ' < 0') + ' (abre hacia abajo).'],
          ['3. Dominio en contexto', 'Los dos lados son positivos: ' + M('x > 0') + ' y ' + M(vt(o.P) + ' - 2x > 0') + ' → ' + M('x \\in (0,\\ ' + vt(o.P / 2) + ')') + '.'],
          ['4. Evaluación', M('A(' + vt(o.x) + ') = ' + vt(o.x) + '(' + vt(o.P - 2 * o.x) + ') = ' + vt(o.A)) + ' m².'],
          ['5. Máximo (vértice)', M('h = -\\dfrac{b}{2a} = -\\dfrac{' + X.cabc('b', o.P) + '}{2' + X.cabc('a', -2, true) + '} = ' + vt(o.h)) + ' y ' + M('A(' + vt(o.h) + ') = ' + C('sol', vt(o.Am))) + ' m². El corral mide ' + M(vt(o.h)) + ' × ' + M(vt(o.P / 2)) + ' m: el lado paralelo al río es el doble.']];
      },
      dibujar: function (o, i, raiz) {
        var svg = $('svg.mx-fig', raiz), Cc = X.cart(svg, { W: 640, H: 300, x0: -o.P * 0.32, x1: o.P / 2 * 1.08, y0: 0, y1: o.Am * 1.18, xn: 'x (m)', yn: 'A (m²)' }); X.recorta(Cc);
        Cc.plot(function (x) { return x * (o.P - 2 * x); }, { from: 0, to: o.P / 2, col: X.COL.x, anim: i === 1 });
        Cc.pt(o.x, o.A, { col: X.COL.par, r: 6, label: 'A(' + f(o.x) + ') = ' + f(o.A, 1) });
        if (i < 0 || i >= 4) { Cc.pt(o.h, o.Am, { col: X.COL.sol, r: 7, label: 'máximo', dy: -12 }); Cc.vline(o.h, { col: X.COL.sol }); }
        /* croquis del corral (en píxeles, a la izquierda del eje) */
        var e = X.el, x0 = Cc.sx(-o.P * 0.3), x1 = Cc.sx(-o.P * 0.1), y0 = 40, w = x1 - x0, h = Math.min(160, w * 2 * o.x / (o.P - 2 * o.x));
        e('rect', { x: x0 - 6, y: y0 - 16, width: w + 12, height: 12, fill: '#90CAF9' }, Cc.gTop); e('text', { x: x0 + w / 2, y: y0 - 20, 'text-anchor': 'middle', class: 'mx-tick', text: 'río' }, Cc.gTop);
        e('path', { d: 'M' + x0 + ',' + y0 + 'v' + h + 'h' + w + 'v' + (-h), fill: 'rgba(46,125,50,.12)', stroke: X.COL.par, 'stroke-width': 3 }, Cc.gTop);
        e('text', { x: x0 - 6, y: y0 + h / 2, 'text-anchor': 'end', class: 'mx-tick', text: 'x' }, Cc.gTop); e('text', { x: x0 + w / 2, y: y0 + h + 16, 'text-anchor': 'middle', class: 'mx-tick', text: f(o.P - 2 * o.x, 1) + ' m' }, Cc.gTop);
      }
    });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var L = R.pick([20, 24, 30, 36]), W = L - R.pick([4, 6, 8]), x = R.int(1, Math.floor(W / 2) - 1), V = x * (L - 2 * x) * (W - 2 * x);
      return { enun: 'A una lámina de ' + L + ' cm × ' + W + ' cm se le recortan cuadrados de ' + x + ' cm en las esquinas para hacer una caja sin tapa. ¿Cuál es su volumen?', campos: [{ et: 'V (cm³)', v: V }], resp: [['Medidas', (L - 2 * x) + ' × ' + (W - 2 * x) + ' × ' + x], ['Volumen', M('V = ' + x + '(' + (L - 2 * x) + ')(' + (W - 2 * x) + ') = ' + V)]] }; },
    function () { var L = R.pick([16, 20, 24]), W = L - R.pick([2, 4, 6]);
      return X.opcion('¿Cuál es el dominio en el contexto de ' + M('V(x) = x(' + L + ' - 2x)(' + W + ' - 2x)') + '?', M('(0,\\ ' + W / 2 + ')'), [M('(0,\\ ' + L / 2 + ')'), M('(-\\infty,\\ \\infty)'), M('[0,\\ ' + W + ']')], [['Medidas positivas', M('x > 0') + ', ' + M(L + ' - 2x > 0') + ' y ' + M(W + ' - 2x > 0') + '; la más restrictiva es ' + M('x < ' + W / 2) + '.']]); },
    function () { var P = R.pick([80, 100, 160, 200, 240]); return { enun: 'Con ' + P + ' m de malla se cerca un terreno rectangular junto a un río (ese lado no lleva malla). ¿Cuál es el área máxima?', campos: [{ et: 'Área máxima (m²)', v: P * P / 8 }], resp: [['Modelo', M('A(x) = x(' + P + ' - 2x)')], ['Vértice', M('x = \\tfrac{' + P + '}{4} = ' + P / 4) + ', ' + M('A = ' + P / 4 + '\\cdot' + P / 2 + ' = ' + P * P / 8)]] }; },
    function () { return X.opcion('Un polinomio de grado 3 ajusta muy bien la población de 1950 a 2020. ¿Qué conviene hacer antes de usarlo para estimar la población de 2100?', 'Desconfiar: es extrapolar lejos de los datos', ['Usarlo sin problema porque R² es casi 1', 'Cambiarlo por uno de grado 7 para que pase por todos los puntos', 'Usarlo, porque los polinomios están definidos en todos los reales'],
      [['Validez del modelo', 'Un buen ajuste dentro de los datos no garantiza nada fuera de ellos: el dominio del modelo es el periodo estudiado.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labCaja, labPob, ejCorral, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
