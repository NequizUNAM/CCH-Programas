/* LABORATORIOS · MAT1-U2-T02 (2.2 Variables independiente y dependiente) · Aprendizaje 1 (compartido con 2.1).
   Clasificador con ejes (SVG), máquina de entrada y salida (EJ), banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, $$ = X.$$, el = X.el, R = X.R;

  var PARES = [['Kilómetros recorridos', 'Costo del viaje en taxi'], ['Horas de estudio', 'Páginas leídas'], ['Minutos de llenado', 'Litros en el tinaco'], ['Número de boletos', 'Total a pagar'], ['Lado del cuadrado', 'Área del cuadrado'], ['Tiempo con la llave abierta', 'Agua desperdiciada'], ['Horas encendida', 'Altura de la vela'], ['Kilogramos de tortilla', 'Precio']];
  function labClasif() {
    var raiz = $('#lab-clasif'); if (!raiz) return;
    var sit = $('[data-out="sit"]', raiz), ops = $('[data-out="ops"]', raiz), msg = $('.lab-msg', raiz), svg = $('svg.mx-fig', raiz), cur, orden;
    function ejes(ind, dep) {
      X.clear(svg); var C = X.cart(svg, { W: 640, H: 230, x0: -0.5, x1: 10, y0: -0.6, y1: 6, step: 1, labels: false, xn: '', yn: '' });
      if (!ind) { C.txt(4.75, 3, '¿Qué va en cada eje?', { col: '#475569' }); return; }
      C.txt(9.6, -0.45, ind + ' (independiente, x)', { anchor: 'end', col: '#1565C0' }); C.txt(0.15, 5.6, dep + ' (dependiente, y)', { anchor: 'start', col: '#2E7D32' });
      C.plot(function (x) { return 0.45 * x + 0.6; }, { from: 0, to: 9.5, col: '#880E4F', anim: true });
    }
    function nueva() { cur = R.pick(PARES); orden = R.shuffle([0, 1]); sit.innerHTML = '<p class="mb-0">Dos magnitudes de una misma situación:</p>'; ops.innerHTML = orden.map(function (k) { return '<button type="button" class="chipx" data-k="' + k + '">' + cur[k] + '</button>'; }).join(''); X.sinAviso(msg); ejes(); }
    ops.addEventListener('click', function (e) {
      var b = e.target.closest('[data-k]'); if (!b) return; var ok = +b.dataset.k === 0;
      if (ok) { X.okMsg(msg, '✔ <b>' + cur[0] + '</b> se elige libremente; <b>' + cur[1].toLowerCase() + '</b> depende de ello: ' + M('y = f(x)') + '.'); ejes(cur[0], cur[1]); }
      else X.aviso(msg, '✘ «' + cur[1] + '» se <b>obtiene</b> a partir de «' + cur[0].toLowerCase() + '»; no se elige libremente. Intenta de nuevo.');
    });
    $('[data-accion="otra"]', raiz).addEventListener('click', nueva); nueva();
  }

  var P_ = function (x) { return '\\left(' + X.C('x', Q.tex(x)) + '\\right)'; };
  var REGLAS = {
    '3x+2': { t: '3x + 2', f: function (x) { return Q.add(Q.mul(Q.F(3), x), Q.F(2)); }, s: function (x) { return '3' + P_(x) + ' + 2'; }, dom: null },
    '2x': { t: '2x', f: function (x) { return Q.mul(Q.F(2), x); }, s: function (x) { return '2' + P_(x); }, dom: null },
    '100-8x': { t: '100 - 8x', f: function (x) { return Q.sub(Q.F(100), Q.mul(Q.F(8), x)); }, s: function (x) { return '100 - 8' + P_(x); }, dom: null },
    'x^2': { t: 'x^2', f: function (x) { return Q.mul(x, x); }, s: function (x) { return P_(x) + '^2'; }, dom: null },
    '60/x': { t: '\\dfrac{60}{x}', f: function (x) { return Q.div(Q.F(60), x); }, s: function (x) { return '\\dfrac{60}{' + P_(x) + '}'; }, dom: 'x\\neq0' }
  };
  function ejMaq() {
    var raiz = $('#ej-maq'); if (!raiz) return; var sel = $('[name="regla"]', raiz), xs = $('[name="xs"]', raiz);
    /* con y = 60 / x se proponen entradas sin el 0 (restricción x ≠ 0) */
    sel.addEventListener('change', function () { if (sel.value === '60/x' && xs.value.split(';').some(function (t) { var q = Q.parse(t.trim()); return q && q[0] === 0; })) xs.value = '1; 2; 3; 4; 5; 6'; });
    X.ejemplo({
      raiz: '#ej-maq', id: 'MAT1-U2-T02-EJ01', propuesta: { regla: '3x+2', xs: '0; 1; 2; 3; 4' },
      validar: function (v) {
        var it = v.xs.split(';').map(function (s) { return s.trim(); }).filter(Boolean); if (it.length < 2 || it.length > 8) return 'Escribe de 2 a 8 entradas separadas por punto y coma.';
        for (var i = 0; i < it.length; i++) { var q = Q.parse(it[i]); if (!q) return '«' + X.esc(it[i]) + '» no es un número válido.'; if (Math.abs(Q.val(q)) > 1000) return 'Usa entradas entre −1000 y 1000.'; if (v.regla === '60/x' && q[0] === 0) return '<b>Restricción:</b> en ' + 'y = 60 / x no se permite x = 0 (división entre cero).'; }
        return null;
      },
      preparar: function (v) { var Rg = REGLAS[v.regla], xs = v.xs.split(';').map(function (s) { return Q.parse(s.trim()); }).filter(Boolean); return { Rg: Rg, xs: xs, ys: xs.map(Rg.f) }; },
      resumen: function (v) { return MD('y = ' + v.Rg.t + (v.Rg.dom ? ',\\quad ' + X.C('res', v.Rg.dom) : '')); },
      pasos: function (v) {
        var P = [['Regla', 'A cada entrada ' + M(X.C('x', 'x')) + ' (independiente) la máquina le asigna <b>una sola</b> salida ' + M(X.C('y', 'y')) + ' (dependiente).']];
        v.xs.forEach(function (x, k) { P.push(['Sustituir x = ' + Q.str(x), M('y = ' + v.Rg.s(x) + ' = ' + X.C('y', Q.tex(v.ys[k])))]); });
        P.push(['Tabla y puntos', X.htable(['x'].concat(v.xs.map(function (x) { return M(Q.tex(x)); })), [['y'].concat(v.ys.map(function (y) { return M(Q.tex(y)); }))]) + 'Cada pareja ' + M('(x,\\,y)') + ' es un punto del plano.']);
        return P;
      },
      dibujar: function (v, i, raiz) {
        var pts = v.xs.map(function (x, k) { return [Q.val(x), Q.val(v.ys[k])]; }), C = X.cartAuto($('svg.mx-fig', raiz), pts);
        pts.forEach(function (p, k) { if (i < 0 || i > k) C.pt(p[0], p[1], { col: '#880E4F', label: '(' + X.fmt(p[0], 2) + ', ' + X.fmt(p[1], 2) + ')' }); });
      }
    });
  }

  var gens = [
    function () { var p = R.pick(PARES); return X.opcion('Situación: «' + p[1] + '» y «' + p[0].toLowerCase() + '». ¿Cuál es la variable <b>dependiente</b>?', p[1], [p[0], p[1]], [['Pregunta clave', '«' + p[1] + '» depende de «' + p[0].toLowerCase() + '»: es la dependiente (eje vertical).']]); },
    function () { var a = R.int(2, 9), b = R.int(-5, 9), x = R.int(-4, 6); return { enun: 'Con la regla ' + M('y = ' + X.terms([[a, 'x'], [b, '']])) + ', ¿qué salida corresponde a la entrada ' + M('x = ' + x) + '?', campos: [{ et: 'y', v: a * x + b }], resp: [['Sustituir entre paréntesis', M('y = ' + a + '(' + x + ') ' + X.term(b, '') + ' = ' + X.C('sol', String(a * x + b)))]] }; },
    function () { var a = R.int(2, 6), b = R.int(1, 9), y = a * R.int(2, 8) + b; return { enun: 'Con la regla ' + M('y = ' + a + 'x + ' + b) + ', ¿qué entrada produce la salida ' + M('y = ' + y) + '?', campos: [{ et: 'x', v: (y - b) / a }], resp: [['Plantear', M(a + 'x + ' + b + ' = ' + y)], ['Despejar', M(a + 'x = ' + (y - b) + '\\Rightarrow x = ' + X.C('sol', String((y - b) / a)))]] }; },
    function () { return X.opcion('¿En qué eje se representa la variable independiente?', 'En el eje horizontal', ['En el eje horizontal', 'En el eje vertical', 'En cualquiera de los dos'], [['Convención', 'La independiente (x) va en el eje horizontal y la dependiente (y) en el vertical.']]); },
    function () { var n = R.pick([0, 2, 3, 5]); return X.opcion('Con la regla ' + M('y = \\dfrac{60}{x}') + ', ¿qué valor de ' + M('x') + ' <b>no</b> puede ser entrada?', M('x = 0'), [M('x = 0'), M('x = 60'), M('x = -1'), M('x = ' + (n || 1))], [['Restricción', 'La división entre cero no está definida: ' + M(X.C('res', 'x\\neq 0')) + '.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labClasif, ejMaq, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  });
})();
