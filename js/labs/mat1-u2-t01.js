/* LABORATORIOS · MAT1-U2-T01 (2.1 Variación entre dos magnitudes) · Aprendizaje 1.
   Tinaco animado con tabla y gráfica (SVG + requestAnimationFrame), análisis de situaciones (EJ), banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, el = X.el, R = X.R;

  /* ---------- 1. Tinaco animado ---------- */
  function labTinaco() {
    var raiz = $('#lab-tinaco'); if (!raiz) return;
    var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), tb = $('.tabla-mini', raiz), p = { b: 200, a: 40 }, t = 0, anim = null, T = 10;
    function dibujar() {
      X.clear(svg); var vmax = p.b + p.a * T, V = p.b + p.a * t, cap = Math.max(vmax, 100);
      /* tinaco */
      var tx = 20, ty = 40, tw = 140, th = 220;
      el('rect', { x: tx, y: ty, width: tw, height: th, rx: 14, fill: '#fff', stroke: '#1f2937', 'stroke-width': 2.5 }, svg);
      var h = th * V / cap; el('rect', { x: tx + 3, y: ty + th - h, width: tw - 6, height: Math.max(0, h - 3), rx: 10, fill: '#1565C0', 'fill-opacity': 0.55 }, svg);
      el('text', { x: tx + tw / 2, y: ty - 12, 'text-anchor': 'middle', class: 'mx-lbl', fill: '#2E7D32', text: 'V = ' + X.fmt(V, 1) + ' L' }, svg);
      el('text', { x: tx + tw / 2, y: ty + th + 24, 'text-anchor': 'middle', class: 'mx-lbl', fill: '#1565C0', text: 't = ' + X.fmt(t, 1) + ' min' }, svg);
      /* gráfica */
      var g = el('g', { transform: 'translate(190,0)' }, svg), sub = el('svg', { x: 190, y: 0, width: 450, height: 300, viewBox: '0 0 450 300' }, svg); svg.removeChild(g);
      var C = X.cart(sub, { W: 450, H: 300, x0: 0, x1: T + 0.5, y0: 0, y1: cap * 1.1, step: 1, ystep: X.niceStep(cap * 1.1), lstep: 2, lystep: X.niceStep(cap * 1.1) * 2, xn: 't (min)', yn: 'V (L)', keep: true });
      C.plot(function (x) { return p.b + p.a * x; }, { from: 0, to: t, col: '#2E7D32' });
      for (var k = 0; k <= Math.floor(t + 1e-9); k++) C.pt(k, p.b + p.a * k, { col: '#1565C0', r: 4 });
      C.pt(t, V, { col: '#880E4F', r: 6 });
      var filas = []; for (k = 0; k <= Math.min(5, Math.floor(t + 1e-9)); k++) filas.push([k, X.fmt(p.b + p.a * k, 1), k ? '+' + X.fmt(p.a, 1) : '—']);
      tb.innerHTML = X.htable(['t (min)', 'V (L)', 'ΔV'], filas.length ? filas : [['0', X.fmt(p.b, 1), '—']]);
    }
    function play() {
      cancelAnimationFrame(anim);
      if (Util.reduceMotion) { t = T; dibujar(); fin(); return; }
      t = 0; var t0 = null;
      (function paso(ts) { if (t0 === null) t0 = ts; t = Math.min(T, (ts - t0) / 600); dibujar(); if (t < T) anim = requestAnimationFrame(paso); else fin(); })(performance.now());
    }
    function fin() { res.innerHTML = 'Magnitudes: <b>tiempo</b> ' + M('t') + ' (min, independiente) y <b>volumen</b> ' + M('V') + ' (L, dependiente). Por cada minuto el volumen aumenta lo mismo, ' + M(X.C('par', X.fmt(p.a, 1)) + '\\text{ L}') + ': la variación tiene incrementos constantes y los puntos quedan alineados. Al inicio ya había ' + M(X.C('par', X.fmt(p.b, 1)) + '\\text{ L}') + '.'; Util.tex(res); }
    X.sliders($('.ctl', raiz), [['b', 'Agua inicial (L)', 0, 400, 20, 200], ['a', 'Gasto de la llave (L/min)', 5, 80, 5, 40]], function (o) { p = o; t = 0; cancelAnimationFrame(anim); dibujar(); res.innerHTML = 'Presiona <b>⏵ Llenar</b> para ver cómo cambian juntas las dos magnitudes.'; });
    $('[data-accion="play"]', raiz).addEventListener('click', play);
    $('[data-accion="reset"]', raiz).addEventListener('click', function () { cancelAnimationFrame(anim); t = 0; dibujar(); });
  }

  /* ---------- 2. EJ: situaciones ---------- */
  var SIT = {
    taxi: { e: ['Banderazo b ($)', 'Costo por km a ($)'], d: ['15', '9'], x: ['la distancia', 'km'], y: ['el costo', '$'], f: function (p, x) { return p[0] + p[1] * x; }, xs: [0, 1, 2, 3, 4, 5], dep: 'el costo depende de la distancia recorrida' },
    bateria: { e: ['Carga inicial (%)', 'Descarga por hora (%)'], d: ['100', '12'], x: ['el tiempo de uso', 'h'], y: ['la carga', '%'], f: function (p, x) { return Math.max(0, p[0] - p[1] * x); }, xs: [0, 1, 2, 3, 4, 5], dep: 'la carga depende del tiempo de uso' },
    vela: { e: ['Altura inicial (cm)', 'Se consume por hora (cm)'], d: ['30', '3'], x: ['el tiempo encendida', 'h'], y: ['la altura', 'cm'], f: function (p, x) { return Math.max(0, p[0] - p[1] * x); }, xs: [0, 1, 2, 3, 4, 5], dep: 'la altura depende del tiempo que lleva encendida' },
    cuadrado: { e: ['Lado inicial (m)', 'Aumento del lado (m)'], d: ['1', '1'], x: ['el lado', 'm'], y: ['el área', 'm²'], f: function (p, x) { return x * x; }, xs: null, dep: 'el área depende de la medida del lado' },
    reparto: { e: ['Premio ($)', 'Ganadores (máximo)'], d: ['1200', '6'], x: ['el número de ganadores', 'personas'], y: ['el pago a cada uno', '$'], f: function (p, x) { return p[0] / x; }, xs: null, dep: 'lo que recibe cada ganador depende de cuántos son' }
  };
  function xsDe(tipo, p) { if (tipo === 'cuadrado') { var r = []; for (var k = 0; k < 6; k++) r.push(p[0] + k * p[1]); return r; } if (tipo === 'reparto') { var q = []; for (var j = 1; j <= Math.min(8, Math.max(2, Math.round(p[1]))); j++) q.push(j); return q; } return SIT[tipo].xs; }
  function ejSitu() {
    var raiz = $('#ej-situ'); if (!raiz) return; var sel = $('[name="tipo"]', raiz);
    function etq(t) { ['p1', 'p2'].forEach(function (k, i) { $('[name="' + k + '"]', raiz).parentNode.firstChild.nodeValue = SIT[t].e[i]; }); }
    sel.addEventListener('change', function () { ['p1', 'p2'].forEach(function (k, i) { $('[name="' + k + '"]', raiz).value = SIT[sel.value].d[i]; }); etq(sel.value); });
    X.ejemplo({
      raiz: raiz, id: 'MAT1-U2-T01-EJ01', propuesta: { tipo: 'taxi', p1: '15', p2: '9' },
      validar: function (v) { etq(v.tipo); var a = X.parseNum(v.p1), b = X.parseNum(v.p2); if (a === null || b === null) return 'Escribe dos números.'; if (a < 0 || b <= 0) return 'Usa valores positivos (el segundo, mayor que 0).'; if (a > 100000 || b > 100000) return 'Usa números más pequeños.'; return null; },
      preparar: function (v) { var p = [X.parseNum(v.p1), X.parseNum(v.p2)], S = SIT[v.tipo], xs = xsDe(v.tipo, p); return { tipo: v.tipo, S: S, p: p, xs: xs, ys: xs.map(function (x) { return S.f(p, x); }) }; },
      pasos: function (v) {
        var S = v.S, d = v.ys.slice(1).map(function (y, i) { return y - v.ys[i]; }), cte = d.every(function (x) { return Math.abs(x - d[0]) < 1e-9; }), crece = v.ys[v.ys.length - 1] > v.ys[0];
        return [
          ['¿Qué cambia?', 'Dos magnitudes: <span class="c-x">' + S.x[0] + '</span> (' + S.x[1] + ') y <span class="c-y">' + S.y[0] + '</span> (' + S.y[1] + ').'],
          ['¿Cuál depende de cuál?', 'Se elige libremente <span class="c-x">' + S.x[0] + '</span>; ' + S.dep + '. Independiente: ' + S.x[0] + ' (' + M(X.C('x', 'x')) + '); dependiente: ' + S.y[0] + ' (' + M(X.C('y', 'y')) + ').'],
          ['Tabla de valores', X.htable([S.x[0].replace(/^(el|la) /, '') + ' (' + S.x[1] + ')'].concat(v.xs.map(function (x) { return X.fmt(x, 2); })), [[S.y[0].replace(/^(el|la) /, '') + ' (' + S.y[1] + ')'].concat(v.ys.map(function (y) { return X.fmt(y, 2); })), ['Incremento'].concat(['—'].concat(d.map(function (x) { return (x >= 0 ? '+' : '') + X.fmt(x, 2); })))])],
          ['¿Cómo varía?', 'Cuando aumenta ' + S.x[0] + ', ' + S.y[0] + ' <b>' + (crece ? 'aumenta' : 'disminuye') + '</b>. Los incrementos ' + (cte ? 'son <b>constantes</b> (' + X.fmt(d[0], 2) + '): la variación es <b>lineal</b> y los puntos quedan en una recta.' : '<b>no</b> son constantes: la variación <b>no es lineal</b> y los puntos forman una curva.')]
        ];
      },
      dibujar: function (v, i, raiz2) {
        var pts = v.xs.map(function (x, k) { return [x, v.ys[k]]; }), C = X.cartAuto($('svg.mx-fig', raiz2), pts, { xn: v.S.x[0].replace(/^(el|la) /, ''), yn: v.S.y[0].replace(/^(el|la) /, '') });
        pts.forEach(function (p, k) { if (i < 0 || i >= 2) { var g = C.pt(p[0], p[1], { col: '#1565C0', r: 5 }); g.classList.add('mx-in-ani'); g.style.animationDelay = k * 0.08 + 's'; } });
        if (i < 0 || i >= 3) C.plot(function (x) { return v.S.f(v.p, x); }, { from: v.xs[0], to: v.xs[v.xs.length - 1], col: '#2E7D32', w: 2, dash: '6 4' });
      }
    });
  }

  /* ---------- 3. Banco ---------- */
  var CASOS = [['El costo de las tortillas que compras', 'los kilogramos que compras', 'el costo'], ['La distancia que recorre un ciclista a velocidad constante', 'el tiempo', 'la distancia'], ['La temperatura de un café que se enfría', 'el tiempo transcurrido', 'la temperatura'], ['El pago de luz según el consumo', 'los kWh consumidos', 'el pago'], ['El área de un círculo', 'el radio', 'el área']];
  var gens = [
    function () { var c = R.pick(CASOS); return X.opcion('<i>' + c[0] + '.</i> ¿Cuál es la magnitud <b>independiente</b>?', c[1], [c[1], c[2], 'Ninguna, no cambian'], [['Pregunta clave', '¿Qué se elige o cambia libremente? ' + c[1] + '. Entonces ' + c[2] + ' depende de ello.']]); },
    function () { var b = R.int(10, 50), a = R.int(3, 12), x = R.int(4, 9); return { enun: 'Un estacionamiento cobra $' + b + ' por entrar y $' + a + ' por cada hora. Completa: ¿cuánto se paga por ' + x + ' horas?', campos: [{ et: '$', v: b + a * x }], resp: [['Variables', 'Independiente: horas; dependiente: pago.'], ['Cálculo', M(b + ' + ' + a + '\\cdot ' + x + ' = ' + X.C('sol', String(b + a * x)))]] }; },
    function () { var a = R.int(2, 9), xs = [0, 1, 2, 3], ys = xs.map(function (x) { return 50 - a * x; }); return X.opcion('En la tabla, cuando <i>x</i> aumenta, ¿qué pasa con <i>y</i>?' + X.htable(['x'].concat(xs), [['y'].concat(ys)]), 'Disminuye ' + a + ' por cada unidad', ['Aumenta ' + a + ' por cada unidad', 'Disminuye ' + a + ' por cada unidad', 'No cambia', 'Disminuye, pero no de forma constante'], [['Incrementos', ys.slice(1).map(function (y, i) { return M(y + ' - ' + ys[i] + ' = ' + (y - ys[i])); }).join(', ')], ['Conclusión', 'Disminuye ' + a + ' por cada unidad: variación lineal decreciente.']]); },
    function () { var s = R.pick([['lado de un cuadrado', 'área', [1, 4, 9, 16]], ['tiempo (h)', 'distancia a 60 km/h', [60, 120, 180, 240]], ['minutos', 'agua en un tinaco con 100 L que recibe 20 L/min', [120, 140, 160, 180]]]), lin = s[2][1] - s[2][0] === s[2][2] - s[2][1];
      return X.opcion('Para ' + s[0] + ' = 1, 2, 3, 4 los valores de ' + s[1] + ' son ' + s[2].join(', ') + '. ¿Los incrementos son constantes?', lin ? 'Sí: variación lineal' : 'No: variación no lineal', ['Sí: variación lineal', 'No: variación no lineal'], [['Incrementos', s[2].slice(1).map(function (y, i) { return y - s[2][i]; }).join(', ')]]); },
    function () { var p = R.pick([600, 900, 1200]), n = R.pick([3, 4, 5, 6]); return { enun: 'Un premio de $' + p + ' se reparte en partes iguales. ¿Cuánto recibe cada uno si son ' + n + ' ganadores? ¿La relación entre ganadores y pago es lineal?', campos: [{ et: '$ por persona', v: p / n }], resp: [['Cálculo', M('\\dfrac{' + p + '}{' + n + '} = ' + X.C('sol', X.fmt(p / n, 2)))], ['¿Lineal?', 'No: al aumentar los ganadores el pago disminuye cada vez menos (' + [1, 2, 3, 4].map(function (k) { return X.fmt(p / k, 0); }).join(', ') + '…).']] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labTinaco, ejSitu, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  });
})();
