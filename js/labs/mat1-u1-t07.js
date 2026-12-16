/* LABORATORIOS · MAT1-U1-T07 (1.7 Problemas de aplicación) · Aprendizaje 14.
   Descuentos sucesivos (SVG), problema con las cuatro fases de Pólya (EJ con 5 tipos), banco (PR, de la plantilla). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, el = X.el, R = X.R, f2 = function (x) { return X.fmt(x, 2); };

  /* ---------- 1. Descuentos sucesivos ---------- */
  function labDesc() {
    var raiz = $('#lab-desc'); if (!raiz) return;
    var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['P', 'Precio ($)', 100, 5000, 50, 1200], ['p1', 'Primer descuento (%)', 5, 60, 5, 20], ['p2', 'Segundo descuento (%)', 5, 60, 5, 10]], function (o) {
      var P = o.P, a = P * (1 - o.p1 / 100), b = a * (1 - o.p2 / 100), s = P * (1 - (o.p1 + o.p2) / 100), W = 470, x0 = 150; X.clear(svg);
      [['Precio', P, '#002663'], ['−' + o.p1 + ' %', a, '#1565C0'], ['−' + o.p2 + ' % (sobre el nuevo)', b, '#880E4F'], ['−' + (o.p1 + o.p2) + ' % de golpe', s, '#C62828']].forEach(function (f, i) {
        var y = 14 + i * 52, w = Math.max(2, W * f[1] / P);
        el('text', { x: x0 - 8, y: y + 24, 'text-anchor': 'end', class: 'mx-tick', fill: f[2], text: f[0] }, svg);
        el('rect', { x: x0, y: y, width: w, height: 36, rx: 6, fill: f[2], 'fill-opacity': i === 3 ? 0.35 : 0.8, class: 'mx-in-ani', style: 'animation-delay:' + i * 0.1 + 's' }, svg);
        el('text', { x: x0 + w + 8, y: y + 24, class: 'mx-lbl', fill: f[2], text: '$' + f2(f[1]) }, svg);
      });
      var real = 100 * (1 - b / P);
      res.innerHTML = 'Con dos descuentos se paga ' + M(P + '\\cdot ' + X.fmt(1 - o.p1 / 100, 4) + '\\cdot ' + X.fmt(1 - o.p2 / 100, 4) + ' = ' + f2(b)) + '. El descuento real es ' + M(X.C('sol', f2(real) + '\\%')) + ', <b>menor</b> que ' + (o.p1 + o.p2) + ' %, porque el segundo porcentaje se aplica a una cantidad que ya es más pequeña.';
      Util.tex(res);
    });
  }

  /* ---------- 2. EJ: cuatro fases ---------- */
  var TIPOS = {
    tinaco: { et: ['Capacidad (L)', 'Fracción llena', 'Fracción que se consume'], d: ['1100', '3/4', '2/5'] },
    receta: { et: ['Personas de la receta', 'Personas a servir', 'Harina de la receta (kg)'], d: ['6', '15', '3/4'] },
    desc: { et: ['Precio ($)', 'Primer descuento (%)', 'Segundo descuento (%)'], d: ['1500', '20', '10'] },
    temp: { et: ['Temperatura a las 6:00 (°C)', 'Sube al mediodía (°C)', 'Baja en la noche (°C)'], d: ['-8', '15', '9'] },
    ahorro: { et: ['Meta ($)', 'Ya ahorrado ($)', 'Ahorro por semana ($)'], d: ['2400', '350', '180'] }
  };
  function etiquetas(raiz, t) { ['d1', 'd2', 'd3'].forEach(function (k, i) { var inp = $('[name="' + k + '"]', raiz); inp.parentNode.firstChild.nodeValue = TIPOS[t].et[i]; }); }
  function ejPolya() {
    var raiz = $('#ej-polya'); if (!raiz) return; var sel = $('[name="tipo"]', raiz);
    sel.addEventListener('change', function () { ['d1', 'd2', 'd3'].forEach(function (k, i) { $('[name="' + k + '"]', raiz).value = TIPOS[sel.value].d[i]; }); etiquetas(raiz, sel.value); });
    X.ejemplo({
      raiz: raiz, id: 'MAT1-U1-T07-EJ01', propuesta: { tipo: 'tinaco', d1: '1100', d2: '3/4', d3: '2/5' },
      validar: function (v) {
        etiquetas(raiz, v.tipo);
        var a = Q.parse(v.d1), b = Q.parse(v.d2), c = Q.parse(v.d3); if (!a || !b || !c) return 'Escribe números válidos (enteros, decimales o fracciones).';
        var A = Q.val(a), B = Q.val(b), Cc = Q.val(c);
        if (v.tipo === 'tinaco' && (A <= 0 || B < 0 || B > 1 || Cc < 0 || Cc > 1)) return 'La capacidad debe ser positiva y las fracciones estar entre 0 y 1.';
        if (v.tipo === 'receta' && (A <= 0 || B <= 0 || Cc <= 0)) return 'Las personas y la cantidad deben ser positivas.';
        if (v.tipo === 'desc' && (A <= 0 || B < 0 || B >= 100 || Cc < 0 || Cc >= 100)) return 'Precio positivo y descuentos de 0 a 99 %.';
        if (v.tipo === 'ahorro' && (A <= 0 || B < 0 || Cc <= 0)) return 'La meta y el ahorro semanal deben ser positivos.';
        return null;
      },
      preparar: function (v) { return { tipo: v.tipo, a: Q.parse(v.d1), b: Q.parse(v.d2), c: Q.parse(v.d3) }; },
      pasos: function (v) {
        var a = v.a, b = v.b, c = v.c, t = Q.tex, P = [];
        if (v.tipo === 'tinaco') {
          var ini = Q.mul(b, a), con = Q.mul(c, ini), q = Q.sub(ini, con);
          P.push(['1. Comprender', 'Datos: capacidad ' + M(t(a)) + ' L, lleno a ' + M(t(b)) + ', se consume ' + M(t(c)) + ' <b>de lo que contenía</b>. Se pide: litros que quedan.']);
          P.push(['2. Planear', 'Fracción de una cantidad (multiplicar) para el agua inicial; otra vez para lo consumido; luego restar.']);
          P.push(['3. Ejecutar', MD('\\text{inicial} = ' + t(b) + '\\cdot ' + t(a) + ' = ' + t(ini)) + MD('\\text{consumo} = ' + t(c) + '\\cdot ' + t(ini) + ' = ' + t(con)) + MD('\\text{quedan} = ' + t(ini) + ' - ' + t(con) + ' = ' + X.C('sol', t(q)) + '\\text{ L}')]);
          P.push(['4. Examinar', 'Otro camino: quedan ' + M(t(Q.sub(Q.F(1), c))) + ' del agua inicial, ' + M(t(Q.sub(Q.F(1), c)) + '\\cdot ' + t(ini) + ' = ' + t(q)) + ' ✔. Es menor que ' + M(t(ini)) + ', como debe ser.']);
        } else if (v.tipo === 'receta') {
          var pp = Q.div(c, a), tot = Q.mul(pp, b);
          P.push(['1. Comprender', 'La receta para ' + M(t(a)) + ' personas lleva ' + M(t(c)) + ' kg; se pide la cantidad para ' + M(t(b)) + ' personas.']);
          P.push(['2. Planear', 'Cantidad por persona (<b>dividir</b>) y luego por el nuevo número de personas (<b>multiplicar</b>). Es variación proporcional.']);
          P.push(['3. Ejecutar', MD('\\text{por persona} = ' + t(c) + '\\div ' + t(a) + ' = ' + t(pp) + '\\text{ kg}') + MD(t(pp) + '\\cdot ' + t(b) + ' = ' + X.C('sol', t(tot)) + '\\text{ kg} \\approx ' + X.fmt(Q.val(tot), 3) + '\\text{ kg}')]);
          P.push(['4. Examinar', 'Razón de personas: ' + M(t(b) + '\\div ' + t(a) + ' = ' + t(Q.div(b, a))) + '; la harina se multiplica por lo mismo: ' + M(t(c) + '\\cdot ' + t(Q.div(b, a)) + ' = ' + t(tot)) + ' ✔']);
        } else if (v.tipo === 'desc') {
          var A = Q.val(a), x1 = A * (1 - Q.val(b) / 100), x2 = x1 * (1 - Q.val(c) / 100);
          P.push(['1. Comprender', 'Precio ' + M('\\$' + f2(A)) + '; un descuento de ' + M(t(b) + '\\%') + ' y luego otro de ' + M(t(c) + '\\%') + ' sobre el <b>nuevo</b> precio.']);
          P.push(['2. Planear', 'Pagar el ' + M((100 - Q.val(b)) + '\\%') + ' equivale a multiplicar por ' + M(X.fmt(1 - Q.val(b) / 100, 4)) + '; igual con el segundo.']);
          P.push(['3. Ejecutar', MD(f2(A) + '\\cdot ' + X.fmt(1 - Q.val(b) / 100, 4) + ' = ' + f2(x1)) + MD(f2(x1) + '\\cdot ' + X.fmt(1 - Q.val(c) / 100, 4) + ' = ' + X.C('sol', f2(x2)))]);
          P.push(['4. Examinar', 'Descuento real: ' + M(f2(100 * (1 - x2 / A)) + '\\%') + ', distinto de ' + M((Q.val(b) + Q.val(c)) + '\\%') + ' (que daría ' + M('\\$' + f2(A * (1 - (Q.val(b) + Q.val(c)) / 100))) + ').']);
        } else if (v.tipo === 'temp') {
          var m = Q.add(a, b), n = Q.sub(m, c);
          P.push(['1. Comprender', 'Temperatura inicial ' + M(t(a) + '\\text{ °C}') + '; sube ' + M(t(b)) + ' y después baja ' + M(t(c)) + ' respecto al mediodía.']);
          P.push(['2. Planear', 'Subir = <b>sumar</b>; bajar = <b>restar</b> (operaciones con enteros).']);
          P.push(['3. Ejecutar', MD('\\text{mediodía}: ' + t(a) + ' + ' + Q.texp(b) + ' = ' + t(m)) + MD('\\text{noche}: ' + t(m) + ' - ' + Q.texp(c) + ' = ' + X.C('sol', t(n)) + '\\text{ °C}')]);
          P.push(['4. Examinar', 'Cambio total: ' + M(t(b) + ' - ' + Q.texp(c) + ' = ' + t(Q.sub(b, c))) + ' °C; ' + M(t(a) + ' + ' + Q.texp(Q.sub(b, c)) + ' = ' + t(n)) + ' ✔']);
        } else {
          var falta = Q.sub(a, b), sem = Q.div(falta, c), s = Math.ceil(Q.val(sem) - 1e-12);
          P.push(['1. Comprender', 'Meta ' + M('\\$' + t(a)) + ', ya hay ' + M('\\$' + t(b)) + ', se ahorran ' + M('\\$' + t(c)) + ' por semana. ¿Cuántas semanas faltan?']);
          P.push(['2. Planear', '<b>Restar</b> para saber cuánto falta y <b>dividir</b> entre el ahorro semanal («¿cuántas veces cabe?»).']);
          P.push(['3. Ejecutar', MD('\\text{falta} = ' + t(a) + ' - ' + t(b) + ' = ' + t(falta)) + MD(t(falta) + '\\div ' + t(c) + ' = ' + t(sem) + ' \\approx ' + X.fmt(Q.val(sem), 3))]);
          P.push(['4. Examinar', Q.val(falta) <= 0 ? '¡La meta ya se alcanzó!' : 'Como las semanas son completas, se redondea <b>hacia arriba</b>: ' + M(X.C('sol', s + '\\text{ semanas}')) + '. En ' + (s - 1) + ' semanas se tendrían ' + M('\\$' + f2(Q.val(b) + (s - 1) * Q.val(c))) + ' y no alcanza.']);
        }
        return P;
      }
    });
  }

  /* ---------- 3. Banco (de la plantilla) ---------- */
  var gens = [
    function () { var P = R.pick([800, 1200, 1500, 2400, 3600]), p1 = R.pick([10, 20, 25, 30]), p2 = R.pick([5, 10, 15]), v = P * (1 - p1 / 100) * (1 - p2 / 100);
      return { enun: 'Una chamarra cuesta $' + P + '. Se aplica un descuento de ' + p1 + ' % y, sobre el nuevo precio, otro de ' + p2 + ' %. ¿Cuánto se paga?', campos: [{ et: '$', v: v, tol: 0.01 }],
        resp: [['Primer descuento', M(P + '\\cdot ' + X.fmt(1 - p1 / 100) + ' = ' + f2(P * (1 - p1 / 100)))], ['Segundo descuento', M(f2(P * (1 - p1 / 100)) + '\\cdot ' + X.fmt(1 - p2 / 100) + ' = ' + X.C('sol', f2(v)))], ['Examinar', 'No es lo mismo que ' + (p1 + p2) + ' %: el descuento real es ' + M(f2(100 * (1 - v / P)) + '\\%') + '.']] }; },
    function () { var n = R.pick([4, 6, 8]), m = R.pick([10, 12, 15, 18]), ab = R.pick([[3, 4], [1, 2], [2, 3], [5, 8]]), v = Q.F(ab[0] * m, ab[1] * n);
      return { enun: 'Una receta para ' + n + ' personas lleva ' + M('\\tfrac{' + ab[0] + '}{' + ab[1] + '}') + ' kg de harina. ¿Cuántos kilogramos se necesitan para ' + m + ' personas?', campos: [{ et: 'kg', v: v }],
        resp: [['Por persona', M('\\tfrac{' + ab[0] + '}{' + ab[1] + '}\\div ' + n + ' = \\tfrac{' + ab[0] + '}{' + ab[1] * n + '}')], ['Para ' + m, M('\\tfrac{' + ab[0] + '}{' + ab[1] * n + '}\\cdot ' + m + ' = ' + X.C('sol', Q.tex(v)) + '\\approx ' + X.fmt(Q.val(v), 3))]] }; },
    function () { var C = R.pick([1100, 1200, 2500, 750]), a = R.pick([[3, 4], [2, 3], [5, 6], [4, 5]]), b = R.pick([[1, 3], [2, 5], [1, 4], [3, 10]]), ini = Q.mul(Q.F(a[0], a[1]), Q.F(C)), q = Q.mul(ini, Q.F(b[1] - b[0], b[1]));
      return { enun: 'Un tinaco de ' + C + ' L está a ' + M('\\tfrac{' + a[0] + '}{' + a[1] + '}') + ' de su capacidad y se consume ' + M('\\tfrac{' + b[0] + '}{' + b[1] + '}') + ' del agua que contenía. ¿Cuántos litros quedan?', campos: [{ et: 'L', v: q, tol: 0.01 }],
        resp: [['Agua inicial', M('\\tfrac{' + a[0] + '}{' + a[1] + '}\\cdot ' + C + ' = ' + Q.tex(ini))], ['Quedan', M('\\tfrac{' + (b[1] - b[0]) + '}{' + b[1] + '}\\cdot ' + Q.tex(ini) + ' = ' + X.C('sol', Q.tex(q)) + '\\approx ' + X.fmt(Q.val(q), 2))]] }; },
    function () { var t0 = R.int(-12, -2), s = R.int(8, 20), b = R.int(3, 9);
      return { enun: 'A las 6:00 h la temperatura en una sierra era de ' + t0 + ' °C. Al mediodía había subido ' + s + ' °C y en la noche bajó ' + b + ' °C respecto al mediodía. ¿Qué temperatura había en la noche?', campos: [{ et: '°C', v: t0 + s - b }],
        resp: [['Mediodía', M(t0 + ' + ' + s + ' = ' + (t0 + s))], ['Noche', M((t0 + s) + ' - ' + b + ' = ' + X.C('sol', String(t0 + s - b)))]] }; },
    function () { var meta = R.pick([1500, 2000, 3200]), ya = R.pick([200, 350, 500]), s = R.pick([150, 180, 250]), n = Math.ceil((meta - ya) / s);
      return { enun: 'Quieres juntar $' + meta + ' para una tableta. Ya tienes $' + ya + ' y ahorras $' + s + ' cada semana. ¿Cuántas semanas completas necesitas como mínimo?', campos: [{ et: 'Semanas', v: n }],
        resp: [['Falta', M(meta + ' - ' + ya + ' = ' + (meta - ya))], ['¿Cuántas veces cabe?', M('\\dfrac{' + (meta - ya) + '}{' + s + '} \\approx ' + X.fmt((meta - ya) / s, 3))], ['Examinar', 'Se redondea hacia arriba: ' + M(X.C('sol', String(n))) + ' semanas.']] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labDesc, ejPolya, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  });
})();
