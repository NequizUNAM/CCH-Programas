/* LABORATORIOS · MAT4-U1-T01 (1.1 Relación, función, dominio, codominio y rango) · Aprendizajes 1 a 4.
   Línea de tiempo del concepto de función (MacTutor), diagrama sagital editable, prueba de la recta vertical (animación),
   dominio/codominio/rango de una relación (EJ), cinco registros de una función (lab) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, $$ = X.$$, R = X.R, C = X.C, f = X.fmt, vt = X.vtex;

  /* Datos verificados en MacTutor, «The function concept» (O'Connor y Robertson). */
  var TL = [
    { a: 1350, t: 'Oresme', h: 'Nicole Oresme', d: '<p class="mb-0">Describe leyes de la naturaleza como leyes que dan la <b>dependencia</b> de una cantidad respecto de otra; MacTutor lo considera un acercamiento a la idea de función.</p>' },
    { a: 1638, t: 'Galileo', h: 'Galileo Galilei', d: '<p class="mb-0">Construye correspondencias entre los puntos de dos circunferencias concéntricas: a cada punto de una le asocia uno de la otra.</p>' },
    { a: 1673, t: 'Leibniz', h: 'Leibniz usa la palabra «función»', d: '<p class="mb-0">Escribe sobre líneas que, en una figura, «realizan alguna función». Al principio la palabra tiene su sentido cotidiano, no el matemático actual.</p>' },
    { a: 1694, t: 'J. Bernoulli', h: 'Johann Bernoulli', d: '<p class="mb-0">En una carta a Leibniz describe una función como una cantidad formada de algún modo a partir de cantidades indeterminadas y constantes.</p>' },
    { a: 1748, t: 'Euler', h: 'Euler: Introductio in analysin infinitorum', d: '<p class="mb-0">Define la función de una cantidad variable como una <b>expresión analítica</b> compuesta de cualquier modo con la variable y con números o constantes.</p>' },
    { a: 1755, t: 'Euler', h: 'Euler: definición por dependencia', d: '<p class="mb-0">En <i>Institutiones calculi differentialis</i>: si unas cantidades dependen de otras de modo que al cambiar estas cambian aquellas, las primeras son funciones de las segundas. MacTutor la llama una definición «verdaderamente moderna».</p>' },
    { a: 1822, t: 'Fourier', h: 'Fourier: valores arbitrarios', d: '<p class="mb-0">En su teoría del calor escribe que, en general, ' + M('f(x)') + ' representa una sucesión de valores u ordenadas, <b>cada uno arbitrario</b>: ya no hace falta una fórmula.</p>' },
    { a: 1837, t: 'Dirichlet', h: 'Dirichlet', d: '<p class="mb-0">Acepta la definición de Fourier y da un ejemplo extremo: ' + M('f(x)=0') + ' si ' + M('x') + ' es racional y ' + M('1') + ' si es irracional, discontinua en todos sus puntos.</p>' },
    { a: 1923, t: 'Goursat', h: 'La definición de los libros de texto', d: '<p class="mb-0">MacTutor cita a Goursat (1923) con la definición que hoy aparece en los libros: ' + M('y') + ' es función de ' + M('x') + ' si a cada valor de ' + M('x') + ' le corresponde un valor de ' + M('y') + '.</p>' },
    { a: 1960, t: 'Suppes', h: 'Función como conjunto de pares', d: '<p class="mb-0">Suppes (1960) presenta la definición conjuntista: una función es una relación (conjunto de pares ordenados) en la que ningún primer elemento se repite con segundos distintos.</p>' }
  ];
  function labTL() { X.lineaTiempo('#lab-tl', TL); }

  /* ---------- Diagrama sagital editable ---------- */
  function labSag() {
    var raiz = $('#lab-sag'); if (!raiz) return; var svg = $('svg', raiz), res = $('.mx-resumen', raiz);
    var A = [-1, 0, 1, 2], B = [0, 1, 2, 3, 4], FUN = [[0, 1], [1, 0], [2, 1], [3, 4]], NOF = [[0, 1], [1, 0], [2, 1], [2, 3]];
    var fl = FUN.map(function (p) { return p.slice(); }), sel = null, aviso = '';
    function draw() {
      var cnt = A.map(function (_, i) { return fl.filter(function (p) { return p[0] === i; }).length; });
      X.sagital(svg, A.map(String), B.map(String), fl, { sel: sel, nA: 'A (partida)', nB: 'B (llegada)', clic: clic,
        colF: function (i) { return cnt[i] > 1 ? X.COL.res : X.COL.par; },
        marcaB: fl.reduce(function (o, p) { o[p[1]] = true; return o; }, {}) });
      var dos = A.filter(function (_, i) { return cnt[i] > 1; }), cero = A.filter(function (_, i) { return cnt[i] === 0; }), es = !dos.length && !cero.length;
      var ran = B.filter(function (_, j) { return fl.some(function (p) { return p[1] === j; }); }), dom = A.filter(function (_, i) { return cnt[i] > 0; });
      res.innerHTML = (aviso ? '<p class="mb-1">' + aviso + '</p>' : '') +
        '<p class="mb-1"><b>' + (es ? '✔ Es función' : '✘ No es función') + '.</b> ' +
        (es ? 'De cada elemento de A sale exactamente una flecha.' : (dos.length ? 'Con dos o más imágenes: ' + M(X.conjTex(dos)) + ' (flechas en rojo). ' : '') + (cero.length ? 'Sin imagen: ' + M(X.conjTex(cero)) + '.' : '')) + '</p>' +
        '<p class="mb-0">Pares: ' + M('\\{' + fl.map(function (p) { return '(' + A[p[0]] + ',' + B[p[1]] + ')'; }).join(',\\ ') + '\\}') + ' · Dominio de la relación: ' + M(X.conjTex(dom)) + ' · Rango: ' + M(X.conjTex(ran)) + ' (en verde) · Codominio: ' + M(X.conjTex(B)) + '</p>';
      Util.tex(res); aviso = '';
    }
    function clic(lado, i) {
      if (lado === 'A') { sel = sel === i ? null : i; draw(); return; }
      if (sel === null) { aviso = 'Primero elige un elemento de A (el origen de la flecha).'; draw(); return; }
      var k = -1; fl.forEach(function (p, n) { if (p[0] === sel && p[1] === i) k = n; });
      if (k >= 0) fl.splice(k, 1); else fl.push([sel, i]); sel = null; draw();
    }
    $('[data-accion="fun"]', raiz).addEventListener('click', function () { fl = FUN.map(function (p) { return p.slice(); }); sel = null; draw(); });
    $('[data-accion="nof"]', raiz).addEventListener('click', function () { fl = NOF.map(function (p) { return p.slice(); }); sel = null; draw(); });
    $('[data-accion="vacia"]', raiz).addEventListener('click', function () { fl = []; sel = null; draw(); });
    draw();
  }

  /* ---------- Prueba de la recta vertical ---------- */
  var REL = {
    par: { n: 'y = x^2 - 2', fx: function (t) { return t; }, fy: function (t) { return t * t - 2; }, t: [-4, 4], cor: function (c) { return [c * c - 2]; } },
    circ: { n: 'x^2 + y^2 = 9', fx: function (t) { return 3 * Math.cos(t); }, fy: function (t) { return 3 * Math.sin(t); }, t: [0, 2 * Math.PI], cor: function (c) { return Math.abs(c) <= 3 ? uniq([Math.sqrt(9 - c * c), -Math.sqrt(9 - c * c)]) : []; } },
    parh: { n: 'x = y^2', fx: function (t) { return t * t; }, fy: function (t) { return t; }, t: [-3, 3], cor: function (c) { return c >= 0 ? uniq([Math.sqrt(c), -Math.sqrt(c)]) : []; } },
    cub: { n: 'y = x^3 - 3x', fx: function (t) { return t; }, fy: function (t) { return t * t * t - 3 * t; }, t: [-3, 3], cor: function (c) { return [c * c * c - 3 * c]; } },
    vert: { n: 'x = 2', fx: function () { return 2; }, fy: function (t) { return t; }, t: [-6, 6], cor: function (c) { return Math.abs(c - 2) < 0.05 ? 'todos' : []; } },
    elip: { n: '\\tfrac{x^2}{9} + \\tfrac{y^2}{4} = 1', fx: function (t) { return 3 * Math.cos(t); }, fy: function (t) { return 2 * Math.sin(t); }, t: [0, 2 * Math.PI], cor: function (c) { return Math.abs(c) <= 3 ? uniq([2 * Math.sqrt(1 - c * c / 9), -2 * Math.sqrt(1 - c * c / 9)]) : []; } }
  };
  function uniq(ys) { return Math.abs(ys[0] - ys[1]) < 1e-9 ? [ys[0]] : ys; }
  function labVert() {
    var raiz = $('#lab-vert'); if (!raiz) return; var svg = $('svg', raiz), res = $('.mx-resumen', raiz), sel = $('select', raiz), an = null, peor = null;
    function draw(c) {
      var r = REL[sel.value], Cc = X.cart(svg, { W: 640, H: 340, x0: -5, x1: 5, y0: -4, y1: 4, step: 1, ystep: 1, eq: true }); X.recorta(Cc);
      X.curva(Cc, r.fx, r.fy, r.t[0], r.t[1], { col: X.COL.x, w: 3 });
      var ys = r.cor(c), n = ys === 'todos' ? Infinity : ys.length, col = n >= 2 ? X.COL.res : X.COL.sol;
      Cc.vline(c, { col: col, w: 3, dash: '8 5' }); Cc.txt(c, 3.6, 'x = ' + f(c, 2), { col: col, dx: c > 3 ? -30 : 30 });
      if (n === Infinity) Cc.seg(2, -4, 2, 4, { col: X.COL.res, w: 6 }); else ys.forEach(function (y) { Cc.pt(c, y, { col: col, r: 7 }); });
      return n;
    }
    function texto(n, c) { return n === Infinity ? 'infinitos puntos' : n + (n === 1 ? ' punto' : ' puntos'); }
    function final() {
      var r = REL[sel.value], es = peor.n <= 1;
      res.innerHTML = '<p class="mb-0">Relación ' + M(r.n) + ': la recta vertical llegó a cortarla en <b>' + texto(peor.n) + '</b>' + (peor.n > 1 ? ' (por ejemplo, en ' + M('x = ' + f(peor.c, 2)) + ')' : '') + '. ' +
        (es ? '<b>✔ Es función:</b> ninguna recta vertical la corta más de una vez.' : '<b>✘ No es función:</b> a ese valor de ' + M('x') + ' le corresponden varios valores de ' + M('y') + '.') + '</p>'; Util.tex(res);
    }
    function barrer() { if (an) an.stop(); peor = { n: 0, c: 0 };
      an = X.anima(4500, function (t) { var c = -5 + 10 * t, n = draw(c); if (n > peor.n) peor = { n: n, c: c }; }, final);
      if (Util.reduceMotion) { for (var c = -5; c <= 5; c += 0.05) { var n = REL[sel.value].cor(c); n = n === 'todos' ? Infinity : n.length; if (n > peor.n) peor = { n: n, c: c }; } draw(peor.c); final(); } }
    $('[data-accion="play"]', raiz).addEventListener('click', barrer);
    sel.addEventListener('change', function () { if (an) an.stop(); draw(1); res.innerHTML = '<p class="mb-0">Pulsa «Barrer» para recorrer la gráfica con la recta vertical.</p>'; });
    draw(1); res.innerHTML = '<p class="mb-0">Pulsa «Barrer» para recorrer la gráfica con la recta vertical.</p>';
  }

  /* ---------- EJ: dominio, codominio y rango de una relación dada por pares ---------- */
  function leePares(s) { var re = /\(\s*(-?\d+(?:[.,]\d+)?)\s*[,;]\s*(-?\d+(?:[.,]\d+)?)\s*\)/g, m, out = []; while ((m = re.exec(String(s)))) out.push([+m[1].replace(',', '.'), +m[2].replace(',', '.')]); return out; }
  var ord = function (a, b) { return a - b; }, uq = function (xs) { return xs.filter(function (x, i) { return xs.indexOf(x) === i; }).sort(ord); };
  function ejPares() {
    X.ejemplo({
      raiz: '#ej-pares', id: 'MAT4-U1-T01-EJ01', propuesta: { pares: '(1,2), (2,4), (3,2), (4,8)', cod: '1, 2, 3, 4, 5, 6, 7, 8' },
      validar: function (v) { var P = leePares(v.pares), B = X.leeLista(v.cod); if (!P.length) return 'Escribe los pares con el formato (x, y), separados por comas.'; if (!B) return 'Escribe el codominio como una lista de números separados por comas.';
        var fuera = P.filter(function (p) { return B.indexOf(p[1]) < 0; }); if (fuera.length) return '<b>Revisa el codominio:</b> ' + M('y = ' + fuera[0][1]) + ' no pertenece a ' + M('B') + '. Toda imagen debe estar en el conjunto de llegada.'; if (P.length > 9) return 'Usa a lo más 9 pares para que el diagrama se lea bien.'; return null; },
      preparar: function (v) { var P = leePares(v.pares), B = uq(X.leeLista(v.cod)), D = uq(P.map(function (p) { return p[0]; })), Rn = uq(P.map(function (p) { return p[1]; }));
        var dup = D.filter(function (x) { return uq(P.filter(function (p) { return p[0] === x; }).map(function (p) { return p[1]; })).length > 1; });
        return { P: P, B: B, D: D, Rn: Rn, dup: dup, falta: B.filter(function (y) { return Rn.indexOf(y) < 0; }) }; },
      resumen: function (o) { return '<p class="mb-0">' + (o.dup.length ? '✘ <b>No es función</b>' : '✔ <b>Es función</b>') + ' · ' + M('\\text{Dom} = ' + X.conjTex(o.D)) + ' · ' + M('\\text{Ran} = ' + X.conjTex(o.Rn)) + ' · ' + M('\\text{Codominio} = ' + X.conjTex(o.B)) + '</p>'; },
      pasos: function (o) {
        return [['1. Pares ordenados', M('\\{' + o.P.map(function (p) { return '(' + C('x', vt(p[0])) + ',\\,' + C('y', vt(p[1])) + ')'; }).join(',\\ ') + '\\}')],
          ['2. Dominio', 'Las primeras componentes, sin repetir: ' + M(C('x', '\\text{Dom} = ' + X.conjTex(o.D)))],
          ['3. ¿Es función?', o.dup.length ? 'El valor ' + M('x = ' + o.dup.map(vt).join(',\\ ')) + ' tiene más de una imagen (flechas en rojo): <b>no es función</b>, solo relación.' : 'Cada elemento del dominio aparece con <b>una sola</b> segunda componente: <b>es función</b>.'],
          ['4. Rango', 'Las segundas componentes, sin repetir: ' + M(C('y', '\\text{Ran} = ' + X.conjTex(o.Rn)))],
          ['5. Rango y codominio', M('\\text{Ran}\\subseteq B') + '. ' + (o.falta.length ? 'Los elementos ' + M(X.conjTex(o.falta)) + ' del codominio no son imagen de nadie: el rango es más pequeño que el codominio.' : 'Todos los elementos de ' + M('B') + ' son imagen de alguien: el rango coincide con el codominio.')]];
      },
      dibujar: function (o, i, raiz) {
        var todo = i < 0, svg = $('svg.mx-fig', raiz), fl = o.P.map(function (p) { return [o.D.indexOf(p[0]), o.B.indexOf(p[1])]; });
        var ver = todo || i >= 0 ? fl : [];
        X.sagital(svg, o.D.map(vt), o.B.map(vt), ver, { nA: 'Dominio', nB: 'Codominio B', colF: function (a) { return (todo || i >= 2) && o.dup.indexOf(o.D[a]) >= 0 ? X.COL.res : X.COL.par; },
          marcaB: (todo || i >= 3) ? o.Rn.reduce(function (m, y) { m[o.B.indexOf(y)] = true; return m; }, {}) : {} });
      }
    });
  }

  /* ---------- Lab: cinco registros ---------- */
  function labReg() {
    var raiz = $('#lab-reg'); if (!raiz) return; var svgs = $$('svg', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['a', 'a', -2, 2, 0.5, 1], ['b', 'b', -3, 3, 1, 0], ['c', 'c', -3, 3, 1, -1], ['x', 'Valor de x', -3, 3, 1, 2]], function (v) {
      var fn = function (x) { return v.a * x * x + v.b * x + v.c; }, Cc = X.cart(svgs[0], { W: 640, H: 320, x0: -4, x1: 4, y0: -10, y1: 10, step: 1, ystep: 2, lystep: 4 }); X.recorta(Cc);
      Cc.plot(fn, { col: X.COL.x }); var xs = [-3, -2, -1, 0, 1, 2, 3];
      xs.forEach(function (x) { Cc.pt(x, fn(x), { col: x === v.x ? X.COL.sol : '#94a3b8', r: x === v.x ? 7.5 : 4.5 }); });
      Cc.seg(v.x, 0, v.x, fn(v.x), { col: X.COL.sol, dash: '5 4', w: 1.6 }); Cc.txt(v.x, fn(v.x), '(' + v.x + ', ' + f(fn(v.x), 3) + ')', { dy: fn(v.x) > 7 ? 22 : -14, col: X.COL.sol });
      var A = [-2, -1, 0, 1, 2], img = A.map(fn), B = uq(img.slice());
      X.sagital(svgs[1], A.map(String), B.map(function (y) { return f(y, 3); }), A.map(function (x, i) { return [i, B.indexOf(img[i])]; }), { W: 640, H: 220, nA: 'x', nB: 'f(x)', colF: function (i) { return A[i] === v.x ? X.COL.sol : X.COL.par; } });
      var verb = 'A cada número real ' + M('x') + ' le corresponde el resultado de multiplicar su cuadrado por ' + M(C(X.ABC.a, vt(v.a))) + ', sumar ' + M(C(X.ABC.b, vt(v.b))) + ' veces el número y sumar ' + M(C(X.ABC.c, vt(v.c))) + '.';
      res.innerHTML = '<p class="mb-1"><b>Verbal:</b> ' + verb + '</p><p class="mb-1"><b>Algebraica:</b> ' + X.funABC(v.a, v.b, v.c) + '</p>' +
        '<p class="mb-1"><b>Evaluación:</b> ' + M('f(' + X.par(v.x) + ') = ' + X.cabc('a', v.a, true) + '(' + v.x + ')^2 + ' + X.cabc('b', v.b, true) + '(' + v.x + ') + ' + X.cabc('c', v.c, true) + ' = ' + C('sol', vt(fn(v.x)))) + '</p>' +
        '<p class="mb-1"><b>Tabla:</b></p>' + X.tablaFx(xs, fn, { marca: function (x) { return x === v.x; } }) + '<p class="mb-0"><b>Sagital</b> (abajo) y <b>gráfica</b> (arriba): el punto morado es ' + M('(' + v.x + ',\\ ' + vt(fn(v.x)) + ')') + '.</p>';
      Util.tex(res);
    });
    X.abcCtl(raiz, { a: 'a', b: 'b', c: 'c' });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var xs = R.shuffle([1, 2, 3, 4, 5, 6]).slice(0, 4), P = xs.map(function (x) { return [x, R.int(-3, 9)]; }), no = R.pick([true, false]);
      if (no) { var x = P[R.int(0, 3)][0]; P.push([x, P.filter(function (p) { return p[0] === x; })[0][1] + R.nz(1, 4)]); } P = R.shuffle(P);
      return X.opcion('¿La relación ' + M('\\{' + P.map(function (p) { return '(' + p[0] + ',' + p[1] + ')'; }).join(',\\ ') + '\\}') + ' es función?', no ? 'No es función' : 'Sí es función', [no ? 'Sí es función' : 'No es función'],
        [['Criterio', no ? 'Hay una primera componente repetida con segundas distintas: ese ' + M('x') + ' tiene dos imágenes.' : 'Ninguna primera componente se repite: cada ' + M('x') + ' tiene una sola imagen.']]); },
    function () { var P = [[-1, R.int(-5, 5)], [0, R.int(-5, 5)], [2, R.int(-5, 5)], [3, R.int(-5, 5)]], k = R.pick(P);
      return { enun: 'Si ' + M('f = \\{' + P.map(function (p) { return '(' + p[0] + ',' + p[1] + ')'; }).join(',\\ ') + '\\}') + ', ¿cuánto vale ' + M('f(' + k[0] + ')') + '?', campos: [{ et: 'f(' + k[0] + ')', v: k[1] }], resp: [['Lectura', 'Busca el par con primera componente ' + M(k[0]) + ': ' + M('(' + k[0] + ',' + k[1] + ')') + ', así que ' + M('f(' + k[0] + ') = ' + k[1])]] }; },
    function () { var si = R.pick(['y = 2x - 1', 'y = x^2 + 3', 'y = x^3', 'y = |x|']), no = ['x^2 + y^2 = 16', 'x = y^2', 'x = 3', 'y^2 = x + 1'];
      return X.opcion('¿Cuál de estas relaciones es función de ' + M('x') + '?', M(si), no.map(M), [['Prueba de la recta vertical', M(si) + ' da un solo valor de ' + M('y') + ' para cada ' + M('x') + '. En las otras hay rectas verticales que cortan dos o más veces (o infinitas, en ' + M('x = 3') + ').']]); },
    function () { var a = R.nz(-3, 3), b = R.int(-5, 5), c = R.int(-6, 6), x = R.nz(-3, 3), y = a * x * x + b * x + c;
      return { enun: 'Evalúa ' + M('f(x) = ' + X.terms([[a, 'x^2'], [b, 'x'], [c, '']])) + ' en ' + M('x = ' + x) + '.', campos: [{ et: 'f(' + x + ')', v: y }],
        resp: [['Sustitución con paréntesis', M('f(' + x + ') = ' + a + '(' + x + ')^2 ' + (b < 0 ? '- ' : '+ ') + Math.abs(b) + '(' + x + ') ' + (c < 0 ? '- ' : '+ ') + Math.abs(c))], ['Resultado', M('= ' + (a * x * x) + ' ' + (b * x < 0 ? '- ' : '+ ') + Math.abs(b * x) + ' ' + (c < 0 ? '- ' : '+ ') + Math.abs(c) + ' = ' + y)]] }; },
    function () { var P = [], xs = R.shuffle([1, 2, 3, 4, 5]).slice(0, R.int(3, 5)); xs.forEach(function (x) { P.push([x, R.int(1, 4)]); }); var ran = uq(P.map(function (p) { return p[1]; }));
      return { enun: 'Para ' + M('g = \\{' + P.map(function (p) { return '(' + p[0] + ',' + p[1] + ')'; }).join(',\\ ') + '\\}') + ' con codominio ' + M('\\{1,2,3,4,5\\}') + ', ¿cuántos elementos tiene el rango?', campos: [{ et: 'Elementos del rango', v: ran.length }],
        resp: [['Rango', 'Segundas componentes sin repetir: ' + M(X.conjTex(ran)) + ', con ' + ran.length + ' elementos.']] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labTL, labSag, labVert, ejPares, labReg, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
