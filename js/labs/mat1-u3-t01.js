/* LABORATORIOS · MAT1-U3-T01 (3.1 Lenguaje algebraico) · Aprendizaje 1.
   Traductor de enunciados (opción múltiple), ¿el valor es solución? con balanza (EJ), banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, $$ = X.$$, el = X.el, R = X.R;

  var TRAD = [
    ['El doble de un número, aumentado en 5, es 17.', '2x + 5 = 17', ['2(x + 5) = 17', 'x^2 + 5 = 17', '2x = 17 + 5']],
    ['El doble de la suma de un número y 5 es 17.', '2(x + 5) = 17', ['2x + 5 = 17', '2 + x + 5 = 17', 'x + 5 = 2\\cdot 17']],
    ['La tercera parte de un número, disminuida en 4, es igual a 2.', '\\dfrac{x}{3} - 4 = 2', ['\\dfrac{x - 4}{3} = 2', '3x - 4 = 2', '\\dfrac{x}{3} = 2 - 4']],
    ['La suma de tres números consecutivos es 72.', 'x + (x + 1) + (x + 2) = 72', ['3x = 72 + 3', 'x + 2x + 3x = 72', 'x(x+1)(x+2) = 72']],
    ['Dentro de 8 años, Ana tendrá el triple de la edad que tenía hace 4 años.', 'x + 8 = 3(x - 4)', ['3(x + 8) = x - 4', 'x + 8 = 3x - 4', 'x - 8 = 3(x + 4)']],
    ['El perímetro de un rectángulo cuyo largo mide 3 cm más que el ancho es 46 cm.', '2x + 2(x + 3) = 46', ['x(x + 3) = 46', 'x + (x + 3) = 46', '2x + 3 = 46']],
    ['Un número disminuido en su cuarta parte es 30.', 'x - \\dfrac{x}{4} = 30', ['\\dfrac{x - 4}{4} = 30', 'x - 4 = 30', '\\dfrac{x}{4} - x = 30']]
  ];
  function labTrad() {
    var raiz = $('#lab-trad'); if (!raiz) return;
    var sit = $('[data-out="sit"]', raiz), ops = $('[data-out="ops"]', raiz), msg = $('.lab-msg', raiz), cur, bien;
    function nueva() {
      cur = R.pick(TRAD); var o = R.shuffle([cur[1]].concat(cur[2])); bien = o.indexOf(cur[1]);
      sit.innerHTML = '<p class="mb-0 mx-big">«' + cur[0] + '»</p><small>x representa el número, la edad o el ancho buscado.</small>';
      ops.innerHTML = o.map(function (t, i) { return '<button type="button" class="chipx" data-i="' + i + '">' + M(t) + '</button>'; }).join(''); Util.tex(ops); X.sinAviso(msg);
    }
    ops.addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (!b) return; var ok = +b.dataset.i === bien;
      $$('button', ops).forEach(function (x, i) { x.classList.toggle('mx-op', true); x.classList.toggle('ok', i === bien && ok); });
      b.classList.add(ok ? 'ok' : 'mal');
      if (ok) X.okMsg(msg, '✔ Correcto: ' + M(cur[1]) + '. Lee por partes y decide qué afecta a qué (la coma y la palabra «suma» cambian el orden).');
      else X.aviso(msg, '✘ Esa ecuación dice otra cosa. Léela en voz alta y compárala con el enunciado.'); Util.tex(msg); });
    $('[data-accion="otra"]', raiz).addEventListener('click', nueva); nueva();
  }

  function ejEsSol() {
    X.ejemplo({
      raiz: '#ej-essol', id: 'MAT1-U3-T01-EJ01', propuesta: { ec: 'x/3 - 4 = 2', val: '18' },
      validar: function (v) {
        var p = v.ec.split('='); if (p.length !== 2) return 'Escribe una ecuación con un solo signo «=».';
        try { X.lineal(p[0]); X.lineal(p[1]); } catch (e) { return typeof e === 'string' ? e : 'No pude leer la ecuación.'; }
        if (!Q.parse(v.val)) return 'Escribe el valor de x como número (entero, decimal o fracción).';
        return null;
      },
      preparar: function (v) {
        var p = v.ec.split('='), L = X.lineal(p[0]), D = X.lineal(p[1]), x = Q.parse(v.val), ev = function (e) { return Q.add(Q.mul(e.a, x), e.b); };
        var vl = ev(L), vd = ev(D), A = Q.sub(L.a, D.a), B = Q.sub(D.b, L.b), sol = A[0] === 0 ? null : Q.div(B, A);
        return { l: p[0].trim(), d: p[1].trim(), L: L, D: D, x: x, vl: vl, vd: vd, ok: Q.eq(vl, vd), sol: sol, ident: A[0] === 0 && B[0] === 0 };
      },
      resumen: function (v) { return MD(X.ecTex(v.l) + ' = ' + X.ecTex(v.d) + '\\qquad ' + (v.ok ? X.C('y', 'x = ' + Q.tex(v.x) + '\\ \\text{sí es solución}') : X.C('res', 'x = ' + Q.tex(v.x) + '\\ \\text{no es solución}'))); },
      pasos: function (v) {
        var sx = '\\left(' + X.C('x', Q.tex(v.x)) + '\\right)', sub = function (s) { return X.ecTex(s).replace(/x/g, sx); };
        return [
          ['Condición', 'La ecuación ' + M(X.ecTex(v.l) + ' = ' + X.ecTex(v.d)) + ' es la condición que debe cumplir la incógnita.'],
          ['Sustituir (entre paréntesis)', MD(sub(v.l) + ' \\;\\overset{?}{=}\\; ' + sub(v.d))],
          ['Miembro izquierdo', M(sub(v.l) + ' = ' + X.C('par', Q.tex(v.vl)))],
          ['Miembro derecho', M(sub(v.d) + ' = ' + X.C('par', Q.tex(v.vd)))],
          ['Conclusión', '<div class="tarjeta tarjeta--' + (v.ok ? 'ej' : 'alerta') + '">' + (v.ok ? M(Q.tex(v.vl) + ' = ' + Q.tex(v.vd)) + ': la igualdad es <b>verdadera</b>, ' + M('x = ' + Q.tex(v.x)) + ' <b>es solución</b>.' : M(Q.tex(v.vl) + '\\neq ' + Q.tex(v.vd)) + ': la igualdad es <b>falsa</b>, ' + M('x = ' + Q.tex(v.x)) + ' <b>no es solución</b>.' + (v.sol ? ' (La solución es ' + M('x = ' + Q.tex(v.sol)) + '; en 3.3 aprenderás a obtenerla.)' : v.ident ? ' (Toda x es solución: es una identidad.)' : ' (Ningún valor la cumple.)')) + '</div>']
        ];
      },
      dibujar: function (v, i, raiz) {
        var svg = $('svg.mx-fig', raiz), a = Q.val(v.vl), b = Q.val(v.vd), m = Math.max(Math.abs(a), Math.abs(b), 1), inc = i >= 0 && i < 4 ? 0 : Math.max(-14, Math.min(14, (b - a) / m * 14));
        X.clear(svg); el('path', { d: 'M310,205h20l-10,-110z', fill: '#94a3b8' }, svg);
        var g = el('g', { transform: 'rotate(' + inc + ' 320 95)', style: Util.reduceMotion ? '' : 'transition:transform .8s' }, svg);
        el('line', { x1: 110, x2: 530, y1: 95, y2: 95, stroke: '#1f2937', 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
        [[110, a, 'izquierdo'], [530, b, 'derecho']].forEach(function (f) {
          el('line', { x1: f[0], x2: f[0], y1: 95, y2: 125, stroke: '#64748b', 'stroke-width': 2 }, g);
          el('rect', { x: f[0] - 80, y: 125, width: 160, height: 46, rx: 10, fill: '#F3E8FF', stroke: '#6A1B9A', 'stroke-width': 2 }, g);
          el('text', { x: f[0], y: 155, 'text-anchor': 'middle', class: 'mx-lbl', fill: '#6A1B9A', text: i >= 0 && i < (f[2] === 'izquierdo' ? 2 : 3) ? '?' : X.fmt(f[1], 4) }, g);
        });
        el('text', { x: 320, y: 30, 'text-anchor': 'middle', class: 'mx-lbl', fill: v.ok ? '#2E7D32' : '#C62828', text: i >= 0 && i < 4 ? 'Sustituye y evalúa cada miembro' : v.ok ? 'En equilibrio: es solución' : 'Desequilibrio: no es solución' }, svg);
      }
    });
  }

  var gens = [
    function () { var c = R.pick(TRAD); return X.opcion('¿Qué ecuación traduce el enunciado? <i>«' + c[0] + '»</i>', M(c[1]), [M(c[1])].concat(c[2].map(function (t) { return M(t); })), [['Traducción', 'La ecuación es ' + M(c[1]) + '.']]); },
    function () { var a = R.int(2, 7), x = R.int(-5, 9), b = R.int(-9, 12), c = a * x + b, prueba = R.pick([x, x + 1, x - 2]); var ok = prueba === x;
      return X.opcion('¿' + M('x = ' + prueba) + ' es solución de ' + M(X.terms([[a, 'x'], [b, '']]) + ' = ' + c) + '?', ok ? 'Sí' : 'No', ['Sí', 'No'], [['Sustituir', M(a + '(' + prueba + ') ' + X.term(b, '') + ' = ' + (a * prueba + b))], ['Comparar', (ok ? 'Es igual a ' : 'No es igual a ') + c + '.']]); },
    function () { return X.opcion('¿Cuál de las siguientes es una <b>ecuación</b>?', M('3x - 1 = 11'), [M('3x - 1 = 11'), M('3x - 1'), M('3(x - 1)'), M('x + x + 1')], [['Definición', 'Una ecuación es una <b>igualdad</b> con incógnita; las demás son expresiones (no tienen «=»).']]); },
    function () { var n = R.int(10, 40); return { enun: 'Traduce y responde: «un número aumentado en 12 es igual a ' + (n + 12) + '». ¿Cuál es el número?', campos: [{ et: 'x', v: n }], resp: [['Ecuación', M('x + 12 = ' + (n + 12))], ['Solución', M('x = ' + (n + 12) + ' - 12 = ' + X.C('sol', String(n)))]] }; },
    function () { var k = R.pick([2, 3, 4, 5]); return X.opcion('«El ' + ['', '', 'doble', 'triple', 'cuádruple', 'quíntuple'][k] + ' de un número, disminuido en 7» se escribe:', M(k + 'x - 7'), [M(k + 'x - 7'), M(k + '(x - 7)'), M('x - ' + 7 * k), M('7 - ' + k + 'x')], [['Lectura', 'Primero se multiplica el número por ' + k + ' y al resultado se le resta 7.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labTrad, ejEsSol, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  });
})();
