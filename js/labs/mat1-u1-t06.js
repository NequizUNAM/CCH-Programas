/* LABORATORIOS · MAT1-U1-T06 (1.6 Significado contextual de las operaciones) · Aprendizaje 13.
   ¿Qué operación modela la situación? (juego), modelo de barra (SVG), traducir y resolver (EJ con 5 situaciones), banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, $$ = X.$$, el = X.el, R = X.R;
  var OPN = ['Suma', 'Resta', 'Multiplicación', 'División', 'Potenciación', 'Radicación'];

  /* ---------- 1. ¿Qué operación? ---------- */
  var SITS = [
    function () { var a = R.int(120, 480), b = R.int(40, 200); return { t: 'En la biblioteca del plantel había ' + a + ' libros y llegó una donación de ' + b + '. ¿Cuántos hay ahora?', op: 0, por: '«llegó una donación»: se <b>agrega</b> una cantidad.', c: a + ' + ' + b + ' = ' + (a + b) + '\\text{ libros}' }; },
    function () { var a = R.int(-12, -3), b = R.int(5, 15); return { t: 'A las 6:00 la temperatura en el Nevado de Toluca era de ' + a + ' °C y a mediodía de ' + b + ' °C. ¿Cuántos grados subió?', op: 1, por: '«¿cuántos grados subió?»: se <b>compara</b> el estado final con el inicial (final − inicial).', c: b + ' - (' + a + ') = ' + (b - a) + '\\text{ °C}' }; },
    function () { var n = R.int(3, 9), p = R.pick([15, 18, 22, 25]); return { t: 'Cada cuaderno cuesta $' + p + '. ¿Cuánto se paga por ' + n + ' cuadernos?', op: 2, por: '«cada uno cuesta… por n»: suma repetida, <b>precio por cantidad</b>.', c: n + '\\cdot ' + p + ' = ' + n * p + '\\text{ pesos}' }; },
    function () { var g = R.pick([4, 5, 6, 8]), n = g * R.int(6, 15); return { t: 'Se reparten ' + n + ' hojas en partes iguales entre ' + g + ' equipos. ¿Cuántas recibe cada equipo?', op: 3, por: '«repartir en partes iguales».', c: '\\dfrac{' + n + '}{' + g + '} = ' + n / g + '\\text{ hojas}' }; },
    function () { var l = R.int(3, 12); return { t: 'Una caja tiene forma de cubo con aristas de ' + l + ' cm. ¿Cuál es su volumen?', op: 4, por: '«volumen de un cubo»: la arista se multiplica <b>tres veces</b> por sí misma.', c: l + '^{3} = ' + l * l * l + '\\text{ cm}^3' }; },
    function () { var l = R.int(5, 25); return { t: 'Un terreno cuadrado tiene un área de ' + l * l + ' m². ¿Cuánto mide cada lado?', op: 5, por: '«conocemos el área del cuadrado y buscamos el lado»: la operación inversa de elevar al cuadrado.', c: '\\sqrt{' + l * l + '} = ' + l + '\\text{ m}' }; },
    function () { var d = R.pick([4, 5, 8]), n = R.int(1, d - 1), T = d * R.int(20, 60); return { t: 'En un grupo de ' + T + ' estudiantes, ' + n + '/' + d + ' practican algún deporte. ¿Cuántos son?', op: 2, por: '«la fracción <b>de</b> una cantidad» se calcula multiplicando.', c: '\\dfrac{' + n + '}{' + d + '}\\cdot ' + T + ' = ' + n * T / d + '\\text{ estudiantes}' }; },
    function () { var L = R.int(3, 9), p = R.pick([[3, 4], [1, 2], [3, 8], [1, 4]]); return { t: 'Se tienen ' + L + ' m de listón y se cortan moños de ' + p[0] + '/' + p[1] + ' m. ¿Cuántos moños salen?', op: 3, por: '«¿cuántas veces cabe?»: se divide el total entre el tamaño de cada parte.', c: L + '\\div\\dfrac{' + p[0] + '}{' + p[1] + '} = ' + Q.tex(Q.div(Q.F(L), Q.F(p[0], p[1]))) }; }
  ];
  function labQueOp() {
    var raiz = $('#lab-que-op'); if (!raiz) return;
    var sit = $('[data-out="sit"]', raiz), ops = $('[data-out="ops"]', raiz), msg = $('.lab-msg', raiz), cur;
    ops.innerHTML = OPN.map(function (o, i) { return '<button type="button" class="chipx" data-i="' + i + '">' + o + '</button>'; }).join('');
    function nueva() { cur = R.pick(SITS)(); sit.innerHTML = '<p class="mb-0 mx-big">' + cur.t + '</p>'; X.sinAviso(msg); $$('button', ops).forEach(function (b) { b.classList.remove('mx-op', 'ok', 'mal'); b.disabled = false; }); }
    ops.addEventListener('click', function (e) {
      var b = e.target.closest('[data-i]'); if (!b) return; var ok = +b.dataset.i === cur.op;
      b.classList.add('mx-op', ok ? 'ok' : 'mal');
      if (ok) { X.okMsg(msg, '✔ <b>' + OPN[cur.op] + '</b>. ' + cur.por + MD(X.C('sol', cur.c))); $$('button', ops).forEach(function (x) { x.disabled = true; }); }
      else X.aviso(msg, '✘ ' + OPN[+b.dataset.i] + ' no modela esta acción. Fíjate en el verbo o en la pregunta.');
    });
    $('[data-accion="otra"]', raiz).addEventListener('click', nueva); nueva();
  }

  /* ---------- 2. Modelo de barra ---------- */
  function labBarra() {
    var raiz = $('#lab-barra'); if (!raiz) return;
    var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['T', 'Cantidad total', 12, 600, 12, 360], ['a', 'Partes tomadas a', 1, 12, 1, 3], ['b', 'Partes iguales b', 1, 12, 1, 8]], function (o) {
      var T = o.T, a = Math.min(o.a, o.b), b = o.b, x0 = 30, W = 580, parte = Q.F(T, b), tot = Q.mul(Q.F(a, b), Q.F(T)); X.clear(svg);
      el('text', { x: x0, y: 22, class: 'mx-lbl', fill: '#002663', text: 'Total: ' + T }, svg);
      el('path', { d: 'M' + x0 + ',34 v-6 h' + W + ' v6', fill: 'none', stroke: '#002663', 'stroke-width': 1.5 }, svg);
      for (var k = 0; k < b; k++) {
        el('rect', { x: x0 + W * k / b, y: 42, width: W / b, height: 56, fill: k < a ? '#00838F' : '#fff', 'fill-opacity': k < a ? 0.75 : 1, stroke: '#1f2937', 'stroke-width': 1.5, class: 'mx-in-ani', style: 'animation-delay:' + k * 0.05 + 's' }, svg);
        if (W / b > 40) el('text', { x: x0 + W * (k + 0.5) / b, y: 76, 'text-anchor': 'middle', class: 'mx-lbl', fill: k < a ? '#fff' : '#475569', style: 'stroke:none', text: X.fmt(Q.val(parte), 2) }, svg);
      }
      el('path', { d: 'M' + x0 + ',106 v6 h' + (W * a / b) + ' v-6', fill: 'none', stroke: '#00838F', 'stroke-width': 2 }, svg);
      el('text', { x: x0 + W * a / b / 2, y: 132, 'text-anchor': 'middle', class: 'mx-lbl', fill: '#00838F', text: a + '/' + b + ' de ' + T + ' = ' + X.fmt(Q.val(tot), 3) }, svg);
      res.innerHTML = 'Cada parte vale ' + M('\\dfrac{' + T + '}{' + b + '} = ' + Q.tex(parte)) + '; se toman ' + a + ' partes: ' + M('\\dfrac{' + a + '}{' + b + '}\\cdot ' + T + ' = \\left(\\dfrac{' + T + '}{' + b + '}\\right)\\cdot ' + a + ' = ' + X.C('sol', Q.tex(tot))) + '. Por eso «la fracción <b>de</b>» se traduce como <b>multiplicación</b>.';
      Util.tex(res);
    });
  }

  /* ---------- 3. EJ: traducir y resolver ---------- */
  var TIPOS = {
    reparte: { et: ['Total (L)', 'Tamaño de cada vaso (L)', '—'], d: ['6', '3/8', '0'] },
    fraccion: { et: ['Cantidad total', 'Fracción que cumple', '—'], d: ['480', '3/8', '0'] },
    temp: { et: ['Temperatura inicial (°C)', 'Primer cambio (°C, + sube / − baja)', 'Segundo cambio (°C)'], d: ['-7', '12', '-9'] },
    area: { et: ['Área del cuadrado (m²)', '—', '—'], d: ['169', '0', '0'] },
    mixta: { et: ['Precio unitario ($)', 'Número de artículos', 'Descuento (%)'], d: ['85', '6', '15'] }
  };
  function etiquetas(raiz, tipo) { ['d1', 'd2', 'd3'].forEach(function (k, i) { var inp = $('[name="' + k + '"]', raiz), lab = inp.parentNode, t = TIPOS[tipo].et[i]; lab.firstChild.nodeValue = t; lab.style.display = t === '—' ? 'none' : ''; }); }
  function ejCtx() {
    var raiz = $('#ej-ctx'); if (!raiz) return; var sel = $('[name="tipo"]', raiz);
    sel.addEventListener('change', function () { var T = TIPOS[sel.value]; ['d1', 'd2', 'd3'].forEach(function (k, i) { $('[name="' + k + '"]', raiz).value = T.d[i]; }); etiquetas(raiz, sel.value); });
    X.ejemplo({
      raiz: raiz, id: 'MAT1-U1-T06-EJ01', propuesta: { tipo: 'reparte', d1: '6', d2: '3/8', d3: '0' },
      validar: function (v) {
        etiquetas(raiz, v.tipo);
        var a = Q.parse(v.d1), b = Q.parse(v.d2), c = Q.parse(v.d3);
        if (!a || !b || !c) return 'Escribe números válidos (enteros, decimales o fracciones).';
        if (v.tipo === 'reparte' && (Q.val(a) <= 0 || Q.val(b) <= 0)) return 'El total y el tamaño de cada vaso deben ser positivos (no se puede dividir entre cero).';
        if (v.tipo === 'fraccion' && (Q.val(a) < 0 || Q.val(b) < 0 || Q.val(b) > 1)) return 'La cantidad debe ser positiva y la fracción estar entre 0 y 1.';
        if (v.tipo === 'area' && Q.val(a) <= 0) return '<b>Restricción:</b> el área debe ser positiva para obtener un lado real.';
        if (v.tipo === 'mixta' && (Q.val(a) < 0 || Q.val(b) < 0 || Q.val(c) < 0 || Q.val(c) > 100)) return 'Precio y cantidad no negativos; el descuento entre 0 y 100 %.';
        return null;
      },
      preparar: function (v) { return { tipo: v.tipo, a: Q.parse(v.d1), b: Q.parse(v.d2), c: Q.parse(v.d3) }; },
      pasos: function (v) {
        var a = v.a, b = v.b, c = v.c, P = [], r;
        if (v.tipo === 'reparte') {
          r = Q.div(a, b); var ent = Math.floor(Q.val(r)), sob = Q.sub(a, Q.mul(Q.F(ent), b));
          P.push(['Acción', '«¿Cuántos vasos de ' + M(Q.tex(b)) + ' L caben en ' + M(Q.tex(a)) + ' L?»: es la pregunta <b>¿cuántas veces cabe?</b>']);
          P.push(['Operación', '<b>División</b>: total ÷ tamaño de cada parte.' + MD(Q.tex(a) + '\\div ' + Q.texp(b))]);
          P.push(['Multiplicar por el recíproco', MD(Q.tex(a) + '\\cdot ' + Q.tex(Q.F(b[1], b[0])) + ' = ' + Q.tex(r))]);
          P.push(['Interpretar', r[1] === 1 ? 'Se llenan ' + M(X.C('sol', String(r[0]))) + ' vasos exactos.' : 'Se llenan ' + M(X.C('sol', String(ent))) + ' vasos completos y sobran ' + M(Q.tex(sob)) + ' L (no alcanza para otro vaso).']);
        } else if (v.tipo === 'fraccion') {
          r = Q.mul(b, a);
          P.push(['Acción', '«' + M(Q.tex(b)) + ' <b>de</b> ' + M(Q.tex(a)) + '»: se toma una parte de un total.']);
          P.push(['Operación', '<b>Multiplicación</b> de la fracción por la cantidad:' + MD(Q.tex(b) + '\\cdot ' + Q.texp(a) + ' = \\dfrac{' + b[0] + '\\cdot ' + Q.tex(a) + '}{' + b[1] + '}')]);
          P.push(['Calcular', MD('= ' + X.C('sol', Q.tex(r))) + (r[1] !== 1 ? '<small>El resultado no es entero: si se cuentan personas u objetos, revisa los datos.</small>' : '')]);
        } else if (v.tipo === 'temp') {
          var t1 = Q.add(a, b); r = Q.add(t1, c);
          P.push(['Acción', 'Cada cambio <b>sube</b> (positivo) o <b>baja</b> (negativo) la temperatura: se acumulan con <b>sumas de enteros</b>.']);
          P.push(['Primer cambio', MD(Q.tex(a) + ' + ' + Q.texp(b) + ' = ' + Q.tex(t1) + '\\text{ °C}')]);
          P.push(['Segundo cambio', MD(Q.tex(t1) + ' + ' + Q.texp(c) + ' = ' + X.C('sol', Q.tex(r)) + '\\text{ °C}')]);
          P.push(['Examinar', 'Cambio neto: ' + M(Q.texp(b) + ' + ' + Q.texp(c) + ' = ' + Q.tex(Q.add(b, c))) + ' °C respecto a la temperatura inicial.']);
        } else if (v.tipo === 'area') {
          var A = Q.val(a), l = Math.sqrt(A), le = Number.isInteger(l);
          P.push(['Acción', 'Se conoce el <b>área</b> de un cuadrado y se busca el <b>lado</b>: es la operación inversa de elevar al cuadrado.']);
          P.push(['Radicación', MD('\\ell = \\sqrt{' + Q.tex(a) + '} ' + (le ? '= ' : '\\approx ') + X.C('sol', X.fmt(l, 4)) + '\\text{ m}') + (le ? 'porque ' + M(l + '^2 = ' + A) + '.' : 'No es cuadrado perfecto: el lado es irracional.')]);
          P.push(['Otra operación', 'Perímetro (multiplicación): ' + M('4\\cdot ' + X.fmt(l, 4) + ' ' + (le ? '=' : '\\approx') + ' ' + X.fmt(4 * l, 4) + '\\text{ m}')]);
        } else {
          var sub = Q.mul(a, b), des = Q.mul(sub, Q.F(c[0], c[1] * 100)); r = Q.sub(sub, des);
          P.push(['Plan (más de una operación)', '1) <b>Multiplicar</b> precio por cantidad; 2) calcular el descuento (<b>porcentaje</b> = multiplicación); 3) <b>restar</b>.']);
          P.push(['Subtotal', MD(Q.tex(a) + '\\cdot ' + Q.tex(b) + ' = ' + Q.tex(sub))]);
          P.push(['Descuento', MD(Q.tex(c) + '\\%\\text{ de } ' + Q.tex(sub) + ' = \\dfrac{' + Q.tex(c) + '}{100}\\cdot ' + Q.tex(sub) + ' = ' + X.fmt(Q.val(des), 2))]);
          P.push(['Total', MD(Q.tex(sub) + ' - ' + X.fmt(Q.val(des), 2) + ' = ' + X.C('sol', X.fmt(Q.val(r), 2)) + '\\text{ pesos}') + 'Atajo: ' + M(Q.tex(sub) + '\\cdot ' + X.fmt(1 - Q.val(c) / 100, 4))]);
        }
        return P;
      }
    });
  }

  /* ---------- 4. Banco ---------- */
  var gens = [
    function () { var S = R.pick(SITS)(); return X.opcion('¿Qué operación resuelve la situación? <i>' + S.t + '</i>', OPN[S.op], OPN, [['Acción clave', S.por], ['Cálculo', M(S.c)]]); },
    function () { var d = R.pick([4, 5, 8, 10]), n = R.int(1, d - 1), T = d * R.int(10, 40); return { enun: 'De ' + T + ' boletos para una función, se vendieron los ' + M('\\tfrac{' + n + '}{' + d + '}') + '. ¿Cuántos boletos <b>quedan</b>?', campos: [{ et: 'Boletos', v: T - n * T / d }],
      resp: [['Fracción de una cantidad', M('\\tfrac{' + n + '}{' + d + '}\\cdot ' + T + ' = ' + n * T / d) + ' vendidos.'], ['Resta', M(T + ' - ' + n * T / d + ' = ' + X.C('sol', String(T - n * T / d))) + ' (o bien ' + M('\\tfrac{' + (d - n) + '}{' + d + '}\\cdot ' + T) + ').']] }; },
    function () { var t0 = R.int(-15, -3), s = R.int(6, 20), b = R.int(3, 12); return { enun: 'Un congelador estaba a ' + t0 + ' °C; se descompuso y su temperatura subió ' + s + ' °C; al repararlo bajó ' + b + ' °C. ¿A qué temperatura quedó?', campos: [{ et: '°C', v: t0 + s - b }],
      resp: [['Sube: suma', M(t0 + ' + ' + s + ' = ' + (t0 + s))], ['Baja: resta', M((t0 + s) + ' - ' + b + ' = ' + X.C('sol', String(t0 + s - b)))]] }; },
    function () { var p = R.pick([[1, 4], [3, 4], [2, 3], [1, 3]]), L = R.int(2, 6) * p[0]; var r = Q.div(Q.F(L), Q.F(p[0], p[1])); return { enun: '¿Cuántas botellas de ' + M('\\tfrac{' + p[0] + '}{' + p[1] + '}') + ' L se llenan con ' + L + ' L de agua?', campos: [{ et: 'Botellas', v: Q.val(r) }],
      resp: [['¿Cuántas veces cabe?', 'División: ' + M(L + '\\div\\tfrac{' + p[0] + '}{' + p[1] + '} = ' + L + '\\cdot\\tfrac{' + p[1] + '}{' + p[0] + '} = ' + X.C('sol', Q.tex(r)))]] }; },
    function () { var l = R.int(4, 15); return { enun: 'El área de un mosaico cuadrado es ' + l * l + ' cm². Se colocan 10 en una fila. ¿Cuánto mide la fila de largo?', campos: [{ et: 'cm', v: 10 * l }],
      resp: [['Radicación', M('\\sqrt{' + l * l + '} = ' + l) + ' cm por lado.'], ['Multiplicación', M('10\\cdot ' + l + ' = ' + X.C('sol', String(10 * l))) + ' cm.']] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labQueOp, labBarra, ejCtx, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  });
})();
