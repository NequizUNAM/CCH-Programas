/* LABORATORIOS · MAT4-U1-T04 (1.4 Representación algebraica y gráfica de una función polinomial) · Aprendizajes 10 y 11.
   Ceros arrastrables con forma factorizada y desarrollada (lab), función a partir de sus ceros y un punto (EJ),
   parámetros de f(x) = axⁿ + b (lab), bosquejo paso a paso de un polinomio factorizado (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, vt = X.vtex, Q = X.Q;
  var fac = function (r) { return r === 0 ? 'x' : '(x ' + (r < 0 ? '+ ' + vt(-r) : '- ' + vt(r)) + ')'; };
  function facTex(a, rs) { var g = {}, ord = []; rs.forEach(function (r) { if (g[r] === undefined) { g[r] = 0; ord.push(r); } g[r]++; });
    return (a === 1 ? '' : a === -1 ? '-' : vt(a)) + ord.map(function (r) { return fac(r) + (g[r] > 1 ? '^{' + g[r] + '}' : ''); }).join(''); }
  function grupos(rs) { var g = {}, ord = []; rs.forEach(function (r) { if (g[r] === undefined) { g[r] = 0; ord.push(r); } g[r]++; }); return ord.sort(function (a, b) { return a - b; }).map(function (r) { return [r, g[r]]; }); }
  var cruza = function (m) { return m % 2 === 0 ? 'rebota (multiplicidad par)' : m === 1 ? 'cruza' : 'cruza aplanándose'; };
  function ventanaPol(c, rs, extra) { var xs = rs.concat(extra || [0]), x0 = Math.min.apply(null, xs) - 1.2, x1 = Math.max.apply(null, xs) + 1.2, ys = [0];
    for (var t = x0 + 0.3; t <= x1 - 0.3; t += (x1 - x0) / 120) ys.push(X.horner(c, t)); var y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), p = (y1 - y0) * 0.14 + 0.5; return { x0: x0, x1: x1, y0: y0 - p, y1: y1 + p }; }

  /* ---------- Lab: ceros arrastrables ---------- */
  function labCeros() {
    var raiz = $('#lab-ceros'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), rs = [-3, 1, 2.5], a = 0.5;
    function draw() {
      var c = X.desdeRaices(a, rs), fn = function (x) { return X.horner(c, x); }, Cc = X.cart(svg, { W: 640, H: 340, x0: -5, x1: 5, y0: -14, y1: 14, step: 0.5, lstep: 1, ystep: 2, lystep: 4 }); X.recorta(Cc);
      Cc.plot(fn, { col: X.COL.x }); Cc.pt(0, fn(0), { col: X.COL.sol, r: 5, label: 'f(0) = ' + f(fn(0), 3) });
      rs.forEach(function (r, i) { Cc.drag(r, 0, function (x) { rs[i] = x; setTimeout(draw, 0); }, { only: 'x', snap: 0.5, col: X.COL.y, label: 'r' + (i + 1), aria: 'Cero r' + (i + 1) + ' movible sobre el eje x; usa las flechas' }); });
      res.innerHTML = '<p class="mb-1">Factorizada: ' + M('f(x) = ' + C(X.ABC.a, vt(a)) + facTex(1, rs)) + '</p><p class="mb-1">Desarrollada: ' + M('f(x) = ' + X.polTex(c)) + '</p><p class="mb-0">La factorizada muestra los ceros ' + M(X.conjTex(rs.slice().sort(function (u, v) { return u - v; }))) + '; la desarrollada, el grado (3), el coeficiente principal ' + M(C(X.ABC.a, vt(a))) + ' y ' + M('f(0) = ' + vt(fn(0))) + '. Si dos ceros coinciden, la gráfica rebota ahí.</p>';
      Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['a', 'Coeficiente a', -2, 2, 0.25, 0.5]], function (v) { a = v.a === 0 ? 0.25 : v.a; draw(); });
    X.abcCtl(raiz, { a: 'a' });
  }

  /* ---------- EJ: de los ceros (y un punto) a la función ---------- */
  function ejDesde() {
    X.ejemplo({
      raiz: '#ej-desde', id: 'MAT4-U1-T04-EJ01', propuesta: { r: '-2, 1, 3', x0: '0', y0: '12' },
      validar: function (v) { var rs = X.leeLista(v.r), x0 = X.num(v.x0), y0 = X.num(v.y0); if (!rs || !rs.length || rs.length > 5) return 'Escribe de 1 a 5 ceros separados por comas.'; if (x0 === null || y0 === null) return 'Escribe las coordenadas del punto.';
        if (rs.indexOf(x0) >= 0) return '<b>Restricción:</b> el punto no puede estar en un cero (ahí ' + M('f = 0') + ' para cualquier ' + M('a') + '); elige otra abscisa.'; if (y0 === 0) return 'Con ' + M('y = 0') + ' resultaría ' + M('a = 0') + ' y ya no sería un polinomio de ese grado.'; return null; },
      preparar: function (v) { var rs = X.leeLista(v.r).slice().sort(function (a, b) { return a - b; }), x0 = X.num(v.x0), y0 = X.num(v.y0), base = X.desdeRaices(1, rs), pb = X.horner(base, x0), a = y0 / pb;
        return { rs: rs, x0: x0, y0: y0, pb: pb, a: a, c: X.desdeRaices(a, rs), g: grupos(rs) }; },
      resumen: function (o) { return MD(C('sol', 'f(x) = ' + facTex(o.a, o.rs)) + '\\;=\\;' + X.polTex(o.c)); },
      pasos: function (o) {
        return [['1. Un factor por cero', o.g.map(function (g) { return 'El cero ' + M(vt(g[0])) + (g[1] > 1 ? ' (repetido ' + g[1] + ' veces)' : '') + ' da ' + M(fac(g[0]) + (g[1] > 1 ? '^{' + g[1] + '}' : '')); }).join('; ') + '.'],
          ['2. Forma general', MD('f(x) = ' + C(X.ABC.a, 'a') + facTex(1, o.rs)) + 'Grado ' + o.rs.length + '. Falta ' + M(C(X.ABC.a, 'a')) + ': los ceros no lo determinan.'],
          ['3. Usa el punto', 'Sustituye ' + M('(' + vt(o.x0) + ',\\ ' + vt(o.y0) + ')') + ':' + MD(vt(o.y0) + ' = ' + C(X.ABC.a, 'a') + o.rs.map(function (r) { return '(' + vt(o.x0) + ' ' + (r < 0 ? '+ ' + vt(-r) : '- ' + vt(r)) + ')'; }).join('') + ' = ' + C(X.ABC.a, 'a') + '\\cdot' + X.par(vt(o.pb))) + M('\\Rightarrow\\ ' + C(X.ABC.a, 'a = \\dfrac{' + vt(o.y0) + '}{' + vt(o.pb) + '} = ' + vt(o.a)))],
          ['4. Forma factorizada', M(C('sol', 'f(x) = ' + facTex(o.a, o.rs)))],
          ['5. Forma desarrollada', 'Multiplicando los factores: ' + M('f(x) = ' + X.polTex(o.c))],
          ['6. Verificación', 'División sintética entre cada factor: ' + o.g.map(function (g) { return M('f(' + vt(g[0]) + ') = ' + vt(X.horner(o.c, g[0]))); }).join(', ') + ' ✔ y ' + M('f(' + vt(o.x0) + ') = ' + vt(X.horner(o.c, o.x0))) + ' ✔.']];
      },
      dibujar: function (o, i, raiz) { var w = ventanaPol(o.c, o.rs, [o.x0]), Cc = X.cart($('svg.mx-fig', raiz), Object.assign({ W: 640, H: 320 }, w)); X.recorta(Cc);
        if (i < 0 || i >= 3) Cc.plot(function (x) { return X.horner(o.c, x); }, { col: X.COL.x, anim: i === 3 });
        o.g.forEach(function (g) { Cc.pt(g[0], 0, { col: X.COL.y, r: 7, label: vt(g[0]) + (g[1] > 1 ? ' (×' + g[1] + ')' : ''), dy: 20 }); });
        if (i < 0 || i >= 2) Cc.pt(o.x0, o.y0, { col: X.COL.sol, r: 7, label: '(' + f(o.x0) + ', ' + f(o.y0) + ')' }); }
    });
  }

  /* ---------- Lab: f(x) = axⁿ + b ---------- */
  function labPot() {
    var raiz = $('#lab-pot'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['a', 'a', -3, 3, 0.25, 1], ['n', 'n (grado)', 1, 6, 1, 3], ['b', 'b', -4, 4, 0.5, 0]], function (v) {
      var a = v.a, n = v.n, b = v.b, fn = function (x) { return a * Math.pow(x, n) + b; }, Cc = X.cart(svg, { W: 640, H: 320, x0: -3, x1: 3, y0: -8, y1: 8, step: 0.5, lstep: 1, ystep: 1, lystep: 2 }); X.recorta(Cc);
      for (var k = 1; k <= 6; k++) if (k !== n) Cc.plot(function (x) { return Math.pow(x, k); }, { col: '#e2e8f0', w: 1.5 });
      Cc.plot(fn, { col: X.COL.x }); Cc.hline(b, { col: X.ABC.b }); Cc.pt(0, b, { col: X.ABC.b, r: 6, label: '(0, ' + f(b) + ')' });
      var par = n % 2 === 0, ext = a === 0 ? 'Con ' + M('a = 0') + ' la función es constante ' + M('y = ' + vt(b)) + ' (ya no es de grado ' + n + ').' :
        par ? 'Grado <b>par</b>: los dos extremos van hacia ' + (a > 0 ? 'arriba ↑ ↑' : 'abajo ↓ ↓') + '. La gráfica es simétrica respecto al eje ' + M('y') + '.' :
          'Grado <b>impar</b>: ' + (a > 0 ? 'baja a la izquierda y sube a la derecha ↙ ↗' : 'sube a la izquierda y baja a la derecha ↖ ↘') + '. Es simétrica respecto al punto ' + M('(0,\\ ' + vt(b) + ')') + '.';
      res.innerHTML = '<p class="mb-1">' + X.abcEq([['a', a, 'x^{' + n + '}', 'a'], ['b', b, '', 'b']], { pre: 'f(x) =', rhs: '', aria: 'f de x con coeficientes a y b' }) + '</p><p class="mb-1">' + ext + '</p><p class="mb-0">' +
        M('|' + C(X.ABC.a, 'a') + '|') + ' ' + (Math.abs(a) > 1 ? 'mayor que 1 <b>estira</b>' : Math.abs(a) < 1 && a !== 0 ? 'menor que 1 <b>comprime</b>' : 'igual a 1 no cambia') + ' la gráfica verticalmente' + (a < 0 ? ' y el signo negativo la <b>refleja</b> en el eje horizontal' : '') + '; ' + M(C(X.ABC.b, 'b')) + ' la <b>desplaza</b> ' + (b > 0 ? 'hacia arriba' : b < 0 ? 'hacia abajo' : '0 unidades') + '. En gris, ' + M('x^k') + ' para otros grados.</p>';
      Util.tex(res);
    });
    X.abcCtl(raiz, { a: 'a', b: 'b' });
  }

  /* ---------- EJ: bosquejo paso a paso ---------- */
  function ejBosq() {
    X.ejemplo({
      raiz: '#ej-bosq', id: 'MAT4-U1-T04-EJ02', propuesta: { a: '-1/2', r: '-3, 1, 1, 4' },
      validar: function (v) { var a = Q.parse(String(v.a).replace(/−/g, '-')), rs = X.leeLista(v.r); if (!a || a[0] === 0) return 'Escribe ' + M('a \\neq 0') + ' (entero, decimal o fracción).'; if (!rs || !rs.length || rs.length > 6) return 'Escribe de 1 a 6 ceros (repite los de multiplicidad mayor).'; return null; },
      preparar: function (v) { var a = Q.val(Q.parse(String(v.a).replace(/−/g, '-'))), rs = X.leeLista(v.r).slice().sort(function (p, q) { return p - q; }), c = X.desdeRaices(a, rs), g = grupos(rs), n = rs.length;
        var dist = g.map(function (t) { return t[0]; }), prueba = [dist[0] - 1]; for (var k = 0; k < dist.length - 1; k++) prueba.push((dist[k] + dist[k + 1]) / 2); prueba.push(dist[dist.length - 1] + 1);
        return { a: a, rs: rs, c: c, g: g, n: n, prueba: prueba, f0: X.horner(c, 0) }; },
      resumen: function (o) { return MD('f(x) = ' + facTex(o.a, o.rs) + ' = ' + X.polTex(o.c)); },
      pasos: function (o) {
        var fn = function (x) { return X.horner(o.c, x); };
        return [['1. Ceros y multiplicidad', o.g.map(function (g) { return M('x = ' + vt(g[0])) + ' (m = ' + g[1] + '): ' + cruza(g[1]); }).join('; ') + '.'],
          ['2. Ordenada al origen', M('f(0) = ' + vt(o.a) + o.rs.map(function (r) { return '(0 ' + (r < 0 ? '+ ' + vt(-r) : '- ' + vt(r)) + ')'; }).join('') + ' = ' + C('sol', vt(o.f0)))],
          ['3. Extremos', 'Término principal ' + M(vt(o.a) + 'x^{' + o.n + '}') + ': grado ' + (o.n % 2 ? 'impar' : 'par') + ' con ' + M('a ' + (o.a > 0 ? '> 0' : '< 0')) + ' → ' + (o.n % 2 ? (o.a > 0 ? 'baja a la izquierda y sube a la derecha.' : 'sube a la izquierda y baja a la derecha.') : (o.a > 0 ? 'ambos extremos suben.' : 'ambos extremos bajan.'))],
          ['4. Valores de prueba', 'Uno a cada lado y uno entre ceros consecutivos:' + X.tablaFx(o.prueba, fn)],
          ['5. Curva suave', 'Une todo con una curva suave que respete cruces, rebotes y extremos. A lo más hay ' + M(o.n - 1) + ' vueltas (grado − 1).']];
      },
      dibujar: function (o, i, raiz) { var w = ventanaPol(o.c, o.rs, o.prueba.concat([0])), Cc = X.cart($('svg.mx-fig', raiz), Object.assign({ W: 640, H: 320 }, w)), fn = function (x) { return X.horner(o.c, x); }, todo = i < 0; X.recorta(Cc);
        o.g.forEach(function (g) { Cc.pt(g[0], 0, { col: X.COL.y, r: 7, label: g[1] > 1 ? '×' + g[1] : '', dy: 20 }); if (todo || i >= 0) { var d = (w.x1 - w.x0) * 0.04; Cc.plot(fn, { from: g[0] - d, to: g[0] + d, col: X.COL.par, w: 5 }); } });
        if (todo || i >= 1) Cc.pt(0, o.f0, { col: X.COL.sol, r: 6, label: 'f(0)' });
        if (todo || i >= 2) { var d2 = (w.x1 - w.x0) * 0.08; Cc.plot(fn, { from: w.x0, to: w.x0 + d2, col: X.COL.par, w: 5 }); Cc.plot(fn, { from: w.x1 - d2, to: w.x1, col: X.COL.par, w: 5 }); }
        if (todo || i >= 3) o.prueba.forEach(function (x) { Cc.pt(x, fn(x), { col: X.COL.x, r: 5 }); });
        if (todo || i >= 4) Cc.plot(fn, { col: X.COL.x, anim: i === 4 }); }
    });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var r1 = R.int(-5, 5), r2 = R.int(-5, 5), c = X.desdeRaices(1, [r1, r2]);
      return { enun: 'Una cuadrática con coeficiente principal 1 tiene ceros ' + M(r1) + ' y ' + M(r2) + '. Escribe ' + M('b') + ' y ' + M('c') + ' de ' + M('f(x) = x^2 + bx + c') + '.', campos: [{ et: 'b', v: c[1] }, { et: 'c', v: c[2] }],
        resp: [['Factores', M('f(x) = ' + fac(r1) + fac(r2))], ['Desarrolla', M('f(x) = ' + X.polTex(c))]] }; },
    function () { var a = R.pick([2, -3, 0.5, -1]), n = R.int(2, 7), ops = ['Ambos extremos suben', 'Ambos extremos bajan', 'Baja a la izquierda y sube a la derecha', 'Sube a la izquierda y baja a la derecha'];
      var cor = n % 2 === 0 ? (a > 0 ? ops[0] : ops[1]) : (a > 0 ? ops[2] : ops[3]);
      return X.opcion('¿Cómo se comporta en los extremos ' + M('f(x) = ' + vt(a) + 'x^{' + n + '} + 3x - 1') + '?', cor, ops, [['Término principal', M(vt(a) + 'x^{' + n + '}') + ': grado ' + (n % 2 ? 'impar' : 'par') + ', coeficiente ' + (a > 0 ? 'positivo' : 'negativo') + '.']]); },
    function () { var rs = R.shuffle([-3, -2, -1, 1, 2, 3]).slice(0, 3).sort(function (a, b) { return a - b; }), s = R.pick([1, -1]), c = X.desdeRaices(s, rs);
      var fig = X.cartStr(function (Cc) { X.recorta(Cc); Cc.plot(function (x) { return X.horner(c, x); }, { col: X.COL.x }); rs.forEach(function (r) { Cc.pt(r, 0, { col: X.COL.y, r: 5 }); }); }, { W: 420, H: 240, x0: -4, x1: 4, y0: -20, y1: 20, step: 1, ystep: 5, lystep: 10 }, 'Gráfica de un polinomio de grado 3');
      var ok = facTex(s, rs), mal = [facTex(-s, rs), facTex(s, rs.map(function (r) { return -r; })), facTex(s, [rs[0], rs[1], rs[1]])];
      return X.opcion('¿Qué expresión corresponde a la gráfica?' + fig, M('f(x) = ' + ok), mal.map(function (t) { return M('f(x) = ' + t); }), [['Ceros', 'Corta el eje en ' + M(rs.join(',\\ ')) + ': factores ' + M(facTex(1, rs)) + '.'], ['Signo de a', 'A la derecha la gráfica ' + (s > 0 ? 'sube' : 'baja') + ': ' + M('a ' + (s > 0 ? '> 0' : '< 0')) + '.']]); },
    function () { var a = R.nz(-3, 3), rs = [R.int(-4, 4), R.int(-4, 4), R.nz(-4, 4)], y = X.horner(X.desdeRaices(a, rs), 0);
      return { enun: '¿Cuánto vale la ordenada al origen de ' + M('f(x) = ' + facTex(a, rs)) + '?', campos: [{ et: 'f(0)', v: y }], resp: [['Sustituye x = 0', M('f(0) = ' + a + rs.map(function (r) { return '(' + (-r) + ')'; }).join('') + ' = ' + y)]] }; },
    function () { var n = R.int(3, 8); return { enun: '¿Cuántas vueltas (máximos y mínimos locales) puede tener, <b>como máximo</b>, la gráfica de un polinomio de grado ' + n + '?', campos: [{ et: 'Vueltas', v: n - 1 }], resp: [['Regla', 'Un polinomio de grado ' + M('n') + ' tiene a lo más ' + M('n - 1') + ' vueltas: ' + (n - 1) + '.']] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labCeros, ejDesde, labPot, ejBosq, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
