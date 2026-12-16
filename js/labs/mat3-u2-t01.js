/* LABORATORIOS · MAT3-U2-T01 (2.1 Representación de puntos en el plano cartesiano) · Aprendizajes 1 y 2.
   Punto arrastrable con proyecciones y animación «ir al punto» (lab), conjuntos de puntos que cumplen una condición (EJ),
   batalla naval con distancias dirigidas (lab) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt;
  function cuad(x, y) { if (x === 0 && y === 0) return 'el origen'; if (x === 0) return 'el eje y'; if (y === 0) return 'el eje x'; return 'el cuadrante ' + (x > 0 ? (y > 0 ? 'I' : 'IV') : (y > 0 ? 'II' : 'III')); }
  var W = { W: 640, H: 380, x0: -8, x1: 8, y0: -6, y1: 6, step: 1, ystep: 1, eq: true };

  function labPto() {
    var raiz = $('#lab-pto'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), P = [3, 2], an = null;
    function draw(t) {
      var Cc = X.cart(svg, W), e = t == null ? 1 : X.suave(t), x = P[0], y = P[1];
      var ex = Math.min(1, e * 2), ey = Math.max(0, e * 2 - 1);
      if (ex > 0) { Cc.seg(0, 0, x * ex, 0, { col: X.COL.x, w: 5 }); if (x) Cc.txt(x * ex / 2, 0, (x > 0 ? '+' + f(x) + ' →' : '← −' + f(-x)), { dy: y >= 0 ? 36 : -14, col: X.COL.x }); }
      if (ey > 0) { Cc.seg(x, 0, x, y * ey, { col: X.COL.y, w: 5 }); if (y) Cc.txt(x, y * ey / 2, (y > 0 ? '↑ +' : '↓ −') + f(Math.abs(y)), { dx: x >= 0 ? 28 : -28, col: X.COL.y }); }
      Cc.seg(0, y, x, y, { col: '#94a3b8', dash: '4 4', w: 1.4 });
      if (e >= 1) Cc.drag(x, y, function (a, b) { P = [a, b]; setTimeout(function () { draw(); info(); }, 0); }, { label: 'P(' + f(x) + ', ' + f(y) + ')', col: X.COL.sol, aria: 'Punto P movible; usa las flechas' });
      else Cc.pt(x * ex, y * ey, { col: X.COL.sol, r: 7 });
    }
    function info() { res.innerHTML = '<p class="mb-0">' + M('P(' + C('x', f(P[0])) + ',\\ ' + C('y', f(P[1])) + ')') + ' está en ' + cuad(P[0], P[1]) + '. Abscisa ' + M(C('x', f(P[0]))) + ': ' + Math.abs(P[0]) + ' unidades a la ' + (P[0] >= 0 ? 'derecha' : 'izquierda') + ' del eje y. Ordenada ' + M(C('y', f(P[1]))) + ': ' + Math.abs(P[1]) + ' unidades ' + (P[1] >= 0 ? 'arriba' : 'abajo') + ' del eje x.</p>'; Util.tex(res); }
    $('[data-accion="ir"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(2200, draw, function () { draw(); }); });
    $('[data-accion="azar"]', raiz).addEventListener('click', function () { P = [R.int(-7, 7), R.int(-5, 5)]; info(); if (an) an.stop(); an = X.anima(2200, draw, function () { draw(); }); });
    draw(); info();
  }

  var REG = { doble: { tex: 'x = 2y', p: function (t) { return [2 * t, t]; }, var: 'y' }, cuad: { tex: 'y = x^2', p: function (t) { return [t, t * t]; }, var: 'x' }, suma: { tex: 'x + y = 4', p: function (t) { return [t, 4 - t]; }, var: 'x' }, igual: { tex: 'y = x', p: function (t) { return [t, t]; }, var: 'x' } };
  function ejConj() {
    X.ejemplo({
      raiz: '#ej-conj', id: 'MAT3-U2-T01-EJ01', propuesta: { regla: 'doble', a: '-3', b: '3' },
      validar: function (v) { var a = +v.a, b = +v.b; if (!Number.isInteger(a) || !Number.isInteger(b)) return 'Usa enteros para el intervalo.'; if (b < a) return '«Hasta» debe ser mayor o igual que «Desde».'; if (b - a > 12) return 'Usa a lo más 13 valores (b − a ≤ 12).'; return null; },
      preparar: function (v) { var r = REG[v.regla], pts = []; for (var t = +v.a; t <= +v.b; t++) pts.push(r.p(t)); return { r: r, pts: pts, a: +v.a, b: +v.b }; },
      resumen: function (o) { return X.htable(['x'].concat(o.pts.map(function (p) { return f(p[0]); })), [['y'].concat(o.pts.map(function (p) { return f(p[1]); }))]); },
      pasos: function (o) { return [['Condición en símbolos', M(o.r.tex)], ['Da valores a ' + o.r.var, 'De ' + o.a + ' a ' + o.b + ' y calcula la otra coordenada (tabla).'], ['Ubica cada par', 'Primero la abscisa (horizontal), luego la ordenada (vertical).'], ['Observa', o.r.tex === 'y = x^2' ? 'Los puntos no quedan alineados: dibujan una <b>parábola</b> (variación cuadrática).' : 'Los puntos quedan <b>alineados</b>: la condición es lineal.']]; },
      dibujar: function (o, i, raiz) { var Cc = X.cartAuto($('svg.mx-fig', raiz), o.pts, { H: 360 }); var n = i < 2 ? 0 : i === 2 ? o.pts.length : o.pts.length;
        if (i >= 3 || i < 0) { var r = o.r, t0 = o.a, t1 = o.b; X.curva(Cc, function (t) { return r.p(t)[0]; }, function (t) { return r.p(t)[1]; }, t0, t1, { col: '#cbd5e1', w: 2, dash: '5 4' }); }
        o.pts.slice(0, i < 0 ? o.pts.length : n).forEach(function (p, k) { var g = Cc.pt(p[0], p[1], { col: X.COL.sol, label: '(' + f(p[0]) + ', ' + f(p[1]) + ')' }); if (!Util.reduceMotion) { g.style.opacity = 0; g.style.transition = 'opacity .3s ' + (k * 0.12) + 's'; requestAnimationFrame(function () { g.style.opacity = 1; }); } }); }
    });
  }

  function labNaval() {
    var raiz = $('#lab-naval'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), form = $('form', raiz), B, tiros;
    function nuevo() { B = [R.int(-6, 6), R.int(-6, 6)]; tiros = []; draw(); res.innerHTML = '<p class="mb-0">Nuevo barco escondido. ¡Dispara!</p>'; }
    function draw(fin) { var Cc = X.cart(svg, { W: 640, H: 360, x0: -7, x1: 7, y0: -7, y1: 7, step: 1, ystep: 1, eq: true });
      tiros.forEach(function (t, k) { Cc.pt(t[0], t[1], { col: k === tiros.length - 1 ? X.COL.par : '#94a3b8', r: 6, label: k === tiros.length - 1 ? '(' + t[0] + ', ' + t[1] + ')' : '' }); });
      if (fin) { Cc.pt(B[0], B[1], { col: X.COL.sol, r: 10, label: '¡Hundido!' }); } }
    form.addEventListener('submit', function (e) { e.preventDefault(); var x = +$('#nv-x').value, y = +$('#nv-y').value;
      if (!Number.isInteger(x) || !Number.isInteger(y) || $('#nv-x').value === '' || $('#nv-y').value === '') { X.aviso(res, 'Escribe dos enteros entre −6 y 6.'); return; }
      tiros.push([x, y]); var dx = B[0] - x, dy = B[1] - y, ok = !dx && !dy; draw(ok); res.className = 'mx-resumen';
      res.innerHTML = ok ? '<p class="tarjeta tarjeta--ej mb-0">✔ ¡Hundido en ' + tiros.length + ' disparo(s)! El barco estaba en ' + M('(' + B[0] + ',\\ ' + B[1] + ')') + '.</p>'
        : '<p class="mb-0">Disparo ' + tiros.length + ': agua. Te falta moverte ' + M(C('x', (dx > 0 ? '+' : '') + dx)) + ' en x (' + (dx === 0 ? 'ya estás en la abscisa correcta' : dx > 0 ? 'a la derecha' : 'a la izquierda') + ') y ' + M(C('y', (dy > 0 ? '+' : '') + dy)) + ' en y (' + (dy === 0 ? 'ya estás en la ordenada correcta' : dy > 0 ? 'hacia arriba' : 'hacia abajo') + ').</p>';
      Util.tex(res); });
    $('[data-accion="nuevo"]', raiz).addEventListener('click', nuevo); nuevo();
  }

  var gens = [
    function () { var x = R.nz(-9, 9), y = R.nz(-9, 9), q = x > 0 ? (y > 0 ? 'I' : 'IV') : (y > 0 ? 'II' : 'III'); return X.opcion('¿En qué cuadrante está ' + M('(' + x + ',\\ ' + y + ')') + '?', q, ['I', 'II', 'III', 'IV'], [['Signos', 'Abscisa ' + (x > 0 ? 'positiva' : 'negativa') + ', ordenada ' + (y > 0 ? 'positiva' : 'negativa') + ' → cuadrante ' + q + '.']]); },
    function () { var x = R.int(-5, 5), y = R.int(-4, 4), fig = X.cartStr(function (Cc) { Cc.pt(x, y, { col: X.COL.sol, label: 'P', r: 6 }); }, { W: 420, H: 300, x0: -6, x1: 6, y0: -5, y1: 5, step: 1, ystep: 1 }, 'Punto P en el plano');
      return { enun: 'Escribe las coordenadas del punto P.' + fig, campos: [{ et: 'x', v: x }, { et: 'y', v: y }], resp: [['Lectura', 'Abscisa ' + x + ', ordenada ' + y + ': ' + M('P(' + x + ',\\ ' + y + ')')]] }; },
    function () { var x = R.nz(-8, 8), y = R.nz(-8, 8); return { enun: 'El punto P está ' + Math.abs(x) + ' unidades a la ' + (x > 0 ? 'derecha' : 'izquierda') + ' del eje y y ' + Math.abs(y) + ' unidades ' + (y > 0 ? 'arriba' : 'abajo') + ' del eje x. ¿Cuáles son sus coordenadas?', campos: [{ et: 'x', v: x }, { et: 'y', v: y }], resp: [['Distancias dirigidas', 'Derecha/arriba con signo +, izquierda/abajo con signo −: ' + M('(' + x + ',\\ ' + y + ')')]] }; },
    function () { var t = R.int(-4, 4); return { enun: 'Un punto cumple que su abscisa es el doble de su ordenada y su ordenada es ' + t + '. ¿Cuál es su abscisa?', campos: [{ et: 'x', v: 2 * t }], resp: [['Condición', M('x = 2y = 2(' + t + ') = ' + 2 * t)]] }; },
    function () { var x = R.nz(-6, 6), y = R.nz(-6, 6), c = R.pick([['x', [-x, y]], ['y', [x, -y]], ['o', [-x, -y]]]);
      return { enun: '¿Cuál es el simétrico de ' + M('(' + x + ',\\ ' + y + ')') + ' respecto ' + { x: 'al eje y', y: 'al eje x', o: 'al origen' }[c[0]] + '?', campos: [{ et: 'x', v: c[1][0] }, { et: 'y', v: c[1][1] }], resp: [['Cambia de signo', { x: 'la abscisa', y: 'la ordenada', o: 'ambas coordenadas' }[c[0]] + ': ' + M('(' + c[1][0] + ',\\ ' + c[1][1] + ')')]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labPto, ejConj, labNaval, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
