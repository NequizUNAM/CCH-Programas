/* LABORATORIOS · MAT2-U3-T07 (3.7 Desigualdad del triángulo) · Aprendizaje 8.
   Arcos de compás animados (lab), ¿se puede construir? (EJ), rango del tercer lado (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt;

  /* dibuja base c y arcos de radios b (desde A) y a (desde B), animados hasta t */
  function compas(svg, a, b, c, t, H) {
    var mx = Math.max(a, b, c), Cc = X.cart(svg, { W: 640, H: H || 300, eq: true, x0: -mx * 0.35 - 1, x1: c + mx * 0.35 + 1, y0: -Math.max(a, b) * 0.5 - 0.5, y1: Math.max(a, b) * 1.05 + 0.5, axes: false, labels: false, grid: false });
    Cc.seg(0, 0, c, 0, { col: X.COL.par, w: 4 }); Cc.pt(0, 0, { label: 'A', dx: -16 }); Cc.pt(c, 0, { label: 'B' }); Cc.txt(c / 2, 0, 'c = ' + f(c), { dy: 20, col: X.COL.par });
    var arco = function (cx, r, a0, a1, col) { var d = ''; for (var k = 0; k <= 80; k++) { var u = a0 + (a1 - a0) * k / 80 * t; d += (k ? 'L' : 'M') + Cc.sx(cx + r * Math.cos(u)) + ',' + Cc.sy(r * Math.sin(u)); } X.el('path', { d: d, fill: 'none', stroke: col, 'stroke-width': 2.2, 'stroke-dasharray': '6 4' }, Cc.g); };
    arco(0, b, 0, Math.PI, X.COL.x); arco(c, a, Math.PI, 0, X.COL.y);
    var ok = a + b > c && a + c > b && b + c > a;
    if (t >= 1 && ok) { var x = (b * b - a * a + c * c) / (2 * c), y = Math.sqrt(Math.max(0, b * b - x * x)); Cc.poly([[0, 0], [c, 0], [x, y]], { col: X.COL.sol, fill: 'rgba(136,14,79,.12)' }); Cc.pt(x, y, { label: 'C', col: X.COL.sol }); Cc.txt(x / 2, y / 2, 'b = ' + f(b), { dx: -26, col: X.COL.x }); Cc.txt((x + c) / 2, y / 2, 'a = ' + f(a), { dx: 26, col: X.COL.y }); }
    if (t >= 1 && !ok) { Cc.seg(0, 0, Math.min(b, c), 0, { col: X.COL.x, w: 3 }); Cc.seg(c, 0, Math.max(0, c - a), 0, { col: X.COL.y, w: 3 }); }
    return ok;
  }
  function revisa(a, b, c) { return [[a + b, c, 'a + b', 'c'], [a + c, b, 'a + c', 'b'], [b + c, a, 'b + c', 'a']].map(function (r) { return M(r[2] + ' = ' + f(r[0]) + (r[0] > r[1] ? ' > ' : r[0] === r[1] ? ' = ' : ' < ') + f(r[1]) + ' = ' + r[3]) + (r[0] > r[1] ? ' ✔' : ' ✘'); }).join('<br>'); }

  function labDes() {
    var raiz = $('#lab-des'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), v = { a: 5, b: 4, c: 7 }, an = null;
    function draw(t) { var ok = compas(svg, v.a, v.b, v.c, t); res.innerHTML = '<p class="mb-0">' + revisa(v.a, v.b, v.c) + '<br>' + (ok ? '<b class="text-success">Sí se puede construir:</b> los arcos se cortan en C.' : '<b class="text-danger">No se puede:</b> los arcos ' + (v.a + v.b === v.c || v.a + v.c === v.b || v.b + v.c === v.a ? 'solo se tocan sobre la base (triángulo degenerado).' : 'no se cortan.')) + '</p>'; Util.tex(res); }
    X.sliders($('.ctl', raiz), [['a', 'a (desde B)', 1, 12, 0.5, 5], ['b', 'b (desde A)', 1, 12, 0.5, 4], ['c', 'c (base)', 1, 12, 0.5, 7]], function (s) { if (an) an.stop(); v = s; draw(1); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(2000, function (t) { draw(t); }); });
  }

  function ejDes() {
    X.ejemplo({
      raiz: '#ej-des', id: 'MAT2-U3-T07-EJ01', propuesta: { a: '3', b: '4', c: '8' },
      validar: function (v) { var s = [v.a, v.b, v.c].map(X.parseNum); if (s.some(function (z) { return z === null; })) return 'Escribe tres longitudes.'; if (s.some(function (z) { return z <= 0; })) return '<b>Restricción:</b> las longitudes deben ser positivas.'; if (s.some(function (z) { return z > 1000; })) return 'Usa longitudes menores.'; return null; },
      preparar: function (v) { var s = [v.a, v.b, v.c].map(X.parseNum), o = s.slice().sort(function (p, q) { return p - q; }); return { a: s[0], b: s[1], c: s[2], o: o, ok: o[2] < o[0] + o[1] }; },
      resumen: function (z) { return '<p class="mb-0 tarjeta tarjeta--' + (z.ok ? 'ej' : 'alerta') + '">' + (z.ok ? '✔ Sí se puede construir el triángulo.' : '✘ No se puede construir.') + '</p>'; },
      pasos: function (z) { return [['Las tres desigualdades', revisa(z.a, z.b, z.c)], ['Atajo: basta el lado mayor', M(f(z.o[2]) + (z.ok ? ' < ' : ' \\ge ') + f(z.o[0]) + ' + ' + f(z.o[1]) + ' = ' + f(z.o[0] + z.o[1]))], ['Conclusión', z.ok ? 'Los arcos de compás se cortan: ' + M(C('sol', '\\text{sí hay triángulo}')) + '.' : (z.o[2] === z.o[0] + z.o[1] ? 'Igualdad: los puntos quedan alineados (triángulo degenerado). ' : 'Los arcos no alcanzan a cortarse. ') + M(C('res', '\\text{No hay triángulo}')) + '.']]; },
      dibujar: function (z, i, raiz) { compas($('svg.mx-fig', raiz), z.a, z.b, z.c, 1, 260); }
    });
  }

  function ejRango() {
    X.ejemplo({
      raiz: '#ej-rango', id: 'MAT2-U3-T07-EJ02', propuesta: { a: '7', b: '12' },
      validar: function (v) { var a = X.parseNum(v.a), b = X.parseNum(v.b); if (a === null || b === null) return 'Escribe dos longitudes.'; if (a <= 0 || b <= 0) return '<b>Restricción:</b> deben ser positivas.'; return null; },
      preparar: function (v) { var a = X.parseNum(v.a), b = X.parseNum(v.b); return { a: a, b: b, lo: Math.abs(a - b), hi: a + b }; },
      resumen: function (o) { return MD(C('sol', f(o.lo) + ' < c < ' + f(o.hi))); },
      pasos: function (o) { return [['Primera condición', M('c < a + b = ' + f(o.a) + ' + ' + f(o.b) + ' = ' + f(o.hi))], ['Segunda condición', M('a < b + c') + ' y ' + M('b < a + c') + ' ⇒ ' + M('c > |a - b| = |' + f(o.a) + ' - ' + f(o.b) + '| = ' + f(o.lo))], ['Rango', MD(C('sol', f(o.lo) + ' < c < ' + f(o.hi)))], ['Valores enteros posibles', (Math.floor(o.hi - 1e-9) - Math.floor(o.lo) > 0 ? 'de ' + (Math.floor(o.lo) + 1) + ' a ' + (Math.ceil(o.hi) - 1) + ': ' + (Math.ceil(o.hi) - 1 - Math.floor(o.lo)) + ' valores.' : 'ninguno.')]]; }
    });
  }

  var gens = [
    function () { var a, b, c; do { a = R.int(2, 15); b = R.int(2, 15); c = R.int(2, 15); } while (a === b && b === c); var ok = a + b > c && a + c > b && b + c > a, mx = Math.max(a, b, c), rest = a + b + c - mx;
      return X.opcion('¿Se puede construir un triángulo con segmentos de ' + a + ', ' + b + ' y ' + c + ' cm?', ok ? 'Sí' : 'No', ['Sí', 'No'], [['Lado mayor', M(mx + (rest > mx ? ' < ' : ' \\ge ') + rest + ' = ') + ' suma de los otros dos.']]); },
    function () { var a = R.int(3, 12), b = R.int(3, 12); return { enun: 'Dos lados de un triángulo miden ' + a + ' y ' + b + ' cm. ¿Entre qué valores está el tercero? Da los extremos.', campos: [{ et: 'Mayor que', v: Math.abs(a - b) }, { et: 'Menor que', v: a + b }], resp: [['Rango', M('|' + a + ' - ' + b + '| < c < ' + a + ' + ' + b) + ' → ' + M(C('sol', Math.abs(a - b) + ' < c < ' + (a + b)))]] }; },
    function () { var a = R.int(3, 9), b = R.int(3, 9), n = a + b - 1 - Math.abs(a - b); return { enun: 'Dos lados miden ' + a + ' y ' + b + ' cm. ¿Cuántos valores <b>enteros</b> puede tomar el tercero?', campos: [{ et: 'Valores', v: n }], resp: [['Rango', M(Math.abs(a - b) + ' < c < ' + (a + b))], ['Enteros', 'De ' + (Math.abs(a - b) + 1) + ' a ' + (a + b - 1) + ': ' + M(C('sol', n))]] }; },
    function () { return X.opcion('Si ' + M('c = a + b') + ', ¿qué ocurre al intentar construir el triángulo?', 'Los arcos solo se tocan en la base y los tres puntos quedan alineados', ['Los arcos solo se tocan en la base y los tres puntos quedan alineados', 'Se forma un triángulo rectángulo', 'Se forman dos triángulos', 'Se forma un triángulo equilátero'], [['Caso límite', 'No hay triángulo: la desigualdad es estricta.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labDes, ejDes, ejRango, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
