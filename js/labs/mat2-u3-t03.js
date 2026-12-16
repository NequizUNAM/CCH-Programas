/* LABORATORIOS · MAT2-U3-T03 (3.3 Construcciones con regla y compás) · Aprendizaje 3.
   Diez construcciones animadas paso a paso, mediatriz de un segmento propio en coordenadas (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, V2 = X.V2;
  var V = V2.V, add = V2.add, sub = V2.sub, mul = V2.mul, dist = V2.dist, mid = V2.mid, cc = V2.ccInter;

  var CONS = {
    seg: { n: 'Copiar un segmento', pasos: function () { var A = V(80, 90), B = V(250, 60), Cp = V(90, 240), r = dist(A, B), D = V(Cp[0] + r, Cp[1]);
      return [[{ t: 'seg', a: A, b: B }, { t: 'pt', p: A, l: 'A' }, { t: 'pt', p: B, l: 'B' }, { t: 'ray', a: Cp, b: V(600, 240) }, { t: 'pt', p: Cp, l: 'C' }, 'Se tiene el segmento AB y una semirrecta con origen en C.'],
        [{ t: 'arc', c: A, r: r, at: B, s: 25 }, 'Abre el compás con la medida de AB (punta en A, lápiz en B).'],
        [{ t: 'arc', c: Cp, r: r, at: D, s: 22 }, { t: 'pt', p: D, l: 'D' }, 'Sin cambiar la abertura, apoya en C y marca D sobre la semirrecta.'],
        [{ t: 'seg', a: Cp, b: D, hl: 1 }, 'CD ≅ AB: ambos son radios de circunferencias del mismo radio (Euclides I.3).']]; } },
    medio: { n: 'Mediatriz y punto medio', pasos: function () { var A = V(170, 170), B = V(470, 170), r = 200, I = cc(A, r, B, r).sort(function (p, q) { return p[1] - q[1]; }), P = I[0], Qp = I[1];
      return [[{ t: 'seg', a: A, b: B }, { t: 'pt', p: A, l: 'A' }, { t: 'pt', p: B, l: 'B' }, 'Se tiene el segmento AB.'],
        [{ t: 'arc', c: A, r: r, at: P, s: 18 }, { t: 'arc', c: A, r: r, at: Qp, s: 18 }, 'Con centro en A y abertura <b>mayor que la mitad</b> de AB, traza arcos arriba y abajo.'],
        [{ t: 'arc', c: B, r: r, at: P, s: 18 }, { t: 'arc', c: B, r: r, at: Qp, s: 18 }, { t: 'pt', p: P, l: 'P' }, { t: 'pt', p: Qp, l: 'Q' }, 'Con la misma abertura y centro en B, corta los arcos anteriores en P y Q.'],
        [{ t: 'line', a: P, b: Qp, hl: 1 }, { t: 'pt', p: mid(A, B), l: 'M', col: '#880E4F' }, 'PQ es la <b>mediatriz</b>: perpendicular a AB por su punto medio M. Cada punto suyo equidista de A y de B.']]; } },
    bis: { n: 'Bisectriz de un ángulo', pasos: function () { var Vx = V(110, 270), th = -0.8, S1 = V(560, 270), S2 = V(110 + 420 * Math.cos(th), 270 + 420 * Math.sin(th)), r = 150, P = V(Vx[0] + r, Vx[1]), Qp = V(Vx[0] + r * Math.cos(th), Vx[1] + r * Math.sin(th)), rr = 120, Rr = cc(P, rr, Qp, rr).sort(function (p, q) { return dist(q, Vx) - dist(p, Vx); })[0];
      return [[{ t: 'seg', a: Vx, b: S1 }, { t: 'seg', a: Vx, b: S2 }, { t: 'pt', p: Vx, l: 'V' }, 'Se tiene el ángulo con vértice V.'],
        [{ t: 'arcab', c: Vx, r: r, a1: th - 0.15, a2: 0.15 }, { t: 'pt', p: P, l: 'P' }, { t: 'pt', p: Qp, l: 'Q' }, 'Con centro en V traza un arco que corte los lados en P y Q.'],
        [{ t: 'arc', c: P, r: rr, at: Rr, s: 20 }, { t: 'arc', c: Qp, r: rr, at: Rr, s: 20 }, { t: 'pt', p: Rr, l: 'R' }, 'Con centros en P y Q y la misma abertura, traza arcos que se corten en R.'],
        [{ t: 'ray', a: Vx, b: Rr, hl: 1 }, 'VR es la <b>bisectriz</b>: △VPR ≅ △VQR por LLL, así que ∠PVR = ∠QVR (Euclides I.9).']]; } },
    perp: { n: 'Perpendicular por un punto exterior', pasos: function () { var y0 = 210, P = V(300, 70), r = 190, dx = Math.sqrt(r * r - (y0 - P[1]) * (y0 - P[1])), A = V(P[0] - dx, y0), B = V(P[0] + dx, y0), rr = 170, Qp = cc(A, rr, B, rr).sort(function (p, q) { return q[1] - p[1]; })[0];
      return [[{ t: 'line', a: V(30, y0), b: V(600, y0) }, { t: 'pt', p: P, l: 'P' }, 'Se tiene una recta y un punto P fuera de ella.'],
        [{ t: 'arc', c: P, r: r, at: A, s: 10 }, { t: 'arc', c: P, r: r, at: B, s: 10 }, { t: 'pt', p: A, l: 'A' }, { t: 'pt', p: B, l: 'B' }, 'Con centro en P traza un arco que corte la recta en A y B.'],
        [{ t: 'arc', c: A, r: rr, at: Qp, s: 15 }, { t: 'arc', c: B, r: rr, at: Qp, s: 15 }, { t: 'pt', p: Qp, l: 'Q' }, 'Con centros en A y B (misma abertura) traza arcos que se corten del otro lado en Q.'],
        [{ t: 'line', a: P, b: Qp, hl: 1 }, 'PQ ⊥ recta: es la mediatriz de AB (Euclides I.12).']]; } },
    perp2: { n: 'Perpendicular por un punto de la recta', pasos: function () { var y0 = 240, P = V(320, y0), r = 120, A = V(P[0] - r, y0), B = V(P[0] + r, y0), rr = 190, Qp = cc(A, rr, B, rr).sort(function (p, q) { return p[1] - q[1]; })[0];
      return [[{ t: 'line', a: V(30, y0), b: V(600, y0) }, { t: 'pt', p: P, l: 'P' }, 'Se tiene una recta y un punto P sobre ella.'],
        [{ t: 'arc', c: P, r: r, at: A, s: 12 }, { t: 'arc', c: P, r: r, at: B, s: 12 }, { t: 'pt', p: A, l: 'A' }, { t: 'pt', p: B, l: 'B' }, 'Con centro en P marca A y B a la misma distancia.'],
        [{ t: 'arc', c: A, r: rr, at: Qp, s: 15 }, { t: 'arc', c: B, r: rr, at: Qp, s: 15 }, { t: 'pt', p: Qp, l: 'Q' }, 'Con centros en A y B y abertura mayor que AP, traza arcos que se corten en Q.'],
        [{ t: 'line', a: P, b: Qp, hl: 1 }, 'PQ es la perpendicular buscada (Euclides I.11).']]; } },
    ang: { n: 'Copiar un ángulo', pasos: function () { var A = V(90, 180), t = -0.75, P1 = V(260, 180), P2 = V(90 + 170 * Math.cos(t), 180 + 170 * Math.sin(t)), A2 = V(340, 290), Q1 = V(610, 290), r = 85;
      var B = V(A[0] + r, A[1]), Cp = V(A[0] + r * Math.cos(t), A[1] + r * Math.sin(t)), B2 = V(A2[0] + r, A2[1]), rr = dist(B, Cp), C2 = cc(A2, r, B2, rr).sort(function (p, q) { return p[1] - q[1]; })[0];
      return [[{ t: 'seg', a: A, b: P1 }, { t: 'seg', a: A, b: P2 }, { t: 'pt', p: A, l: 'A' }, { t: 'ray', a: A2, b: Q1 }, { t: 'pt', p: A2, l: "A'" }, 'Se quiere copiar el ángulo A sobre la semirrecta con origen A′.'],
        [{ t: 'arcab', c: A, r: r, a1: t - 0.2, a2: 0.2 }, { t: 'pt', p: B, l: 'B' }, { t: 'pt', p: Cp, l: 'C' }, 'Con centro en A traza un arco que corte ambos lados en B y C.'],
        [{ t: 'arcab', c: A2, r: r, a1: t - 0.2, a2: 0.2 }, { t: 'pt', p: B2, l: "B'" }, 'Con la misma abertura y centro en A′ traza otro arco; corta la semirrecta en B′.'],
        [{ t: 'arc', c: B2, r: rr, at: C2, s: 18 }, { t: 'pt', p: C2, l: "C'" }, 'Toma con el compás la distancia BC y, con centro en B′, corta el arco en C′.'],
        [{ t: 'ray', a: A2, b: C2, hl: 1 }, '∠B′A′C′ ≅ ∠BAC: △ABC ≅ △A′B′C′ por LLL (Euclides I.23).']]; } },
    par: { n: 'Paralela por un punto exterior', pasos: function () { var y0 = 240, P = V(260, 90), A = V(170, y0), r = dist(P, A), B = V(A[0] + r, y0), Qp = add(P, sub(B, A));
      return [[{ t: 'line', a: V(30, y0), b: V(600, y0) }, { t: 'pt', p: P, l: 'P' }, 'Se tiene una recta y un punto P fuera de ella.'],
        [{ t: 'pt', p: A, l: 'A' }, { t: 'seg', a: P, b: A, d: 1 }, { t: 'arc', c: A, r: r, at: B, s: 12 }, { t: 'pt', p: B, l: 'B' }, 'Elige A en la recta. Con centro en A y radio AP marca B sobre la recta.'],
        [{ t: 'arc', c: P, r: r, at: Qp, s: 12 }, { t: 'arc', c: B, r: r, at: Qp, s: 12 }, { t: 'pt', p: Qp, l: 'Q' }, 'Con el mismo radio y centros en P y en B traza arcos que se corten en Q.'],
        [{ t: 'line', a: P, b: Qp, hl: 1 }, { t: 'seg', a: B, b: Qp, d: 1 }, 'PABQ es un rombo; sus lados opuestos son paralelos: PQ ∥ AB (Euclides I.31).']]; } },
    tri: { n: 'Triángulo con tres lados', pasos: function () { var a = 170, b = 140, c = 230, A = V(200, 260), B = V(A[0] + c, 260), Cp = cc(A, b, B, a).sort(function (p, q) { return p[1] - q[1]; })[0];
      return [[{ t: 'seg', a: V(30, 40), b: V(30 + a, 40) }, { t: 'txt', p: V(30 + a / 2, 30), s: 'a' }, { t: 'seg', a: V(240, 40), b: V(240 + b, 40) }, { t: 'txt', p: V(240 + b / 2, 30), s: 'b' }, { t: 'seg', a: V(410, 40), b: V(410 + c, 40) }, { t: 'txt', p: V(410 + c / 2, 30), s: 'c' }, 'Se tienen tres segmentos a, b, c.'],
        [{ t: 'seg', a: A, b: B }, { t: 'pt', p: A, l: 'A' }, { t: 'pt', p: B, l: 'B' }, 'Copia c como base AB.'],
        [{ t: 'arc', c: A, r: b, at: Cp, s: 25 }, 'Con centro en A y radio b traza un arco.'],
        [{ t: 'arc', c: B, r: a, at: Cp, s: 25 }, { t: 'pt', p: Cp, l: 'C' }, 'Con centro en B y radio a traza otro arco; se cortan en C.'],
        [{ t: 'poly', pts: [A, B, Cp], col: '#880E4F', fill: 'rgba(136,14,79,.12)' }, 'Une A y B con C. Solo es posible si cada segmento es menor que la suma de los otros dos (Euclides I.22).']]; } },
    eq: { n: 'Triángulo equilátero', pasos: function () { var A = V(220, 250), B = V(420, 250), r = 200, Cp = cc(A, r, B, r).sort(function (p, q) { return p[1] - q[1]; })[0];
      return [[{ t: 'seg', a: A, b: B }, { t: 'pt', p: A, l: 'A' }, { t: 'pt', p: B, l: 'B' }, 'Se tiene AB.'], [{ t: 'circ', c: A, r: r }, { t: 'circ', c: B, r: r }, { t: 'pt', p: Cp, l: 'C' }, 'Circunferencias con centros A y B y radio AB.'],
        [{ t: 'poly', pts: [A, B, Cp], col: '#880E4F', fill: 'rgba(136,14,79,.12)' }, 'AC = AB = BC: triángulo equilátero (Euclides I.1).']]; } },
    hex: { n: 'Hexágono regular inscrito', pasos: function () { var O = V(320, 170), r = 130, Pk = []; for (var k = 0; k < 6; k++) Pk.push(V(O[0] + r * Math.cos(Math.PI * k / 3), O[1] + r * Math.sin(Math.PI * k / 3)));
      var S = [[{ t: 'circ', c: O, r: r }, { t: 'pt', p: O, l: 'O' }, { t: 'pt', p: Pk[0], l: 'P₁' }, 'Traza una circunferencia y marca un punto P₁.']];
      for (var j = 1; j < 6; j++) S.push([{ t: 'arc', c: Pk[j - 1], r: r, at: Pk[j], s: 14 }, { t: 'pt', p: Pk[j], l: 'P' + '₁₂₃₄₅₆'[j] }, 'Con el mismo radio, centro en P' + '₁₂₃₄₅₆'[j - 1] + ', marca P' + '₁₂₃₄₅₆'[j] + '.']);
      S.push([{ t: 'poly', pts: Pk, col: '#880E4F', fill: 'rgba(136,14,79,.1)' }, 'El lado del hexágono regular inscrito es igual al radio (seis triángulos equiláteros, Euclides IV.15).']); return S; } }
  };

  function ejMed() {
    X.ejemplo({
      raiz: '#ej-med', id: 'MAT2-U3-T03-EJ01', propuesta: { ax: '1', ay: '1', bx: '7', by: '3', r: '5' },
      validar: function (v) { var n = ['ax', 'ay', 'bx', 'by', 'r'].map(function (k) { return X.parseNum(v[k]); }); if (n.some(function (z) { return z === null; })) return 'Escribe números.'; if (n[0] === n[2] && n[1] === n[3]) return '<b>Restricción:</b> A y B deben ser distintos.';
        var d = Math.hypot(n[2] - n[0], n[3] - n[1]); if (n[4] <= d / 2) return '<b>Restricción:</b> la abertura r debe ser mayor que la mitad de AB (' + f(d / 2, 3) + '); si no, los arcos no se cortan.'; if (n.some(function (z) { return Math.abs(z) > 100; })) return 'Usa números entre −100 y 100.'; return null; },
      preparar: function (v) { var A = [+X.parseNum(v.ax), +X.parseNum(v.ay)], B = [X.parseNum(v.bx), X.parseNum(v.by)], r = X.parseNum(v.r), I = cc(A, r, B, r), Mq = [Q.div(Q.add(Q.parse(v.ax), Q.parse(v.bx)), [2, 1]), Q.div(Q.add(Q.parse(v.ay), Q.parse(v.by)), [2, 1])];
        return { A: A, B: B, r: r, P: I[0], Q: I[1], M: Mq, d: dist(A, B) }; },
      pasos: function (o) {
        var dx = o.B[0] - o.A[0], dy = o.B[1] - o.A[1];
        return [['Longitud de AB', M('AB = \\sqrt{(' + f(dx) + ')^2 + (' + f(dy) + ')^2} \\approx ' + f(o.d, 4))], ['Condición de la abertura', M('r = ' + f(o.r) + ' > \\dfrac{AB}{2} \\approx ' + f(o.d / 2, 4)) + ' ✔'], ['Arcos con centro en A (radio r)', 'Puntos a distancia ' + f(o.r) + ' de A.'], ['Arcos con centro en B (mismo radio)', 'Se cortan en ' + M('P(' + f(o.P[0], 3) + ',\\ ' + f(o.P[1], 3) + ')') + ' y ' + M('Q(' + f(o.Q[0], 3) + ',\\ ' + f(o.Q[1], 3) + ')') + '.'],
          ['Recta PQ', 'Es la mediatriz; corta a AB en el punto medio ' + M(C('sol', 'M\\left(' + Q.tex(o.M[0]) + ',\\ ' + Q.tex(o.M[1]) + '\\right)')) + ' (promedio de las coordenadas).'],
          ['Comprobación', M('PA = PB = ' + f(o.r)) + ' (radios iguales) y ' + (dy === 0 ? 'AB es horizontal y PQ vertical' : dx === 0 ? 'AB es vertical y PQ horizontal' : M('m_{AB}\\cdot m_{PQ} = ' + f(dy / dx, 4) + '\\cdot(' + f(-dx / dy, 4) + ') = -1')) + ': ' + M('PQ \\perp AB') + '.']];
      },
      dibujar: function (o, i, raiz) {
        var st = i < 0 ? 9 : i, pts = [o.A, o.B, o.P, o.Q], Cc = X.cartAuto($('svg.mx-fig', raiz), pts, { W: 640, H: 320, eq: true });
        function arco(c, P, an) { var t = Math.atan2(P[1] - c[1], P[0] - c[0]), d = ''; for (var k = 0; k <= 30; k++) { var u = t - 0.35 + 0.7 * k / 30; d += (k ? 'L' : 'M') + Cc.sx(c[0] + o.r * Math.cos(u)) + ',' + Cc.sy(c[1] + o.r * Math.sin(u)); } var p = X.el('path', { d: d, fill: 'none', stroke: '#7c3aed', 'stroke-width': 1.8 }, Cc.g); if (an) X.animatePath(p, 700); }
        Cc.seg(o.A[0], o.A[1], o.B[0], o.B[1], { col: '#1f2937', w: 3 }); Cc.pt(o.A[0], o.A[1], { label: 'A', col: X.COL.x }); Cc.pt(o.B[0], o.B[1], { label: 'B', col: X.COL.x });
        if (st >= 2) { arco(o.A, o.P, st === 2); arco(o.A, o.Q, st === 2); } if (st >= 3) { arco(o.B, o.P, st === 3); arco(o.B, o.Q, st === 3); Cc.pt(o.P[0], o.P[1], { label: 'P' }); Cc.pt(o.Q[0], o.Q[1], { label: 'Q' }); }
        if (st >= 4) { Cc.line(o.P[0], o.P[1], o.Q[0], o.Q[1], { col: X.COL.sol, w: 3 }); Cc.pt(Q.val(o.M[0]), Q.val(o.M[1]), { label: 'M', col: X.COL.sol }); }
        if (st >= 5) { Cc.seg(o.P[0], o.P[1], o.A[0], o.A[1], { col: X.COL.par, dash: '5 4', w: 1.6 }); Cc.seg(o.P[0], o.P[1], o.B[0], o.B[1], { col: X.COL.par, dash: '5 4', w: 1.6 }); }
      }
    });
  }

  var gens = [
    function () { return X.opcion('En la construcción de la mediatriz, ¿por qué cada punto de PQ equidista de A y B?', 'Porque P y Q equidistan de A y B, y todo punto de PQ forma triángulos congruentes', ['Porque P y Q equidistan de A y B, y todo punto de PQ forma triángulos congruentes', 'Porque se midió con la regla', 'Porque AB es horizontal', 'Porque el compás mide ángulos'], [['Argumento', 'PA = PB y QA = QB (radios iguales); △APQ ≅ △BPQ por LLL, y de ahí se deduce que PQ ⊥ AB por el punto medio.']]); },
    function () { var T = R.pick([['Bisectriz de un ángulo', 'Divide un ángulo en dos ángulos congruentes'], ['Mediatriz de un segmento', 'Recta perpendicular a un segmento por su punto medio'], ['Paralela por un punto', 'Recta que pasa por un punto y no corta a la recta dada']]);
      return X.opcion('¿Qué se obtiene con la construcción «' + T[0] + '»?', T[1], ['Divide un ángulo en dos ángulos congruentes', 'Recta perpendicular a un segmento por su punto medio', 'Recta que pasa por un punto y no corta a la recta dada', 'Un triángulo equilátero'], [['Definición', T[0] + ': ' + T[1].toLowerCase() + '.']]); },
    function () { var AB = R.pick([6, 8, 10, 12, 9]); return { enun: 'Para trazar la mediatriz de un segmento de ' + AB + ' cm, ¿cuál es la abertura mínima (que no funciona) del compás? Escribe el valor que debe superarse.', campos: [{ et: 'cm', v: AB / 2 }], resp: [['Condición', 'La abertura debe ser mayor que ' + M('\\tfrac{AB}{2} = ' + AB / 2) + ' cm.']] }; },
    function () { var ax = R.int(-6, 6), ay = R.int(-6, 6), bx = R.int(-6, 6), by = R.int(-6, 6); if (ax === bx && ay === by) bx += 3;
      return { enun: 'La mediatriz de ' + M('\\overline{AB}') + ' con ' + M('A(' + ax + ',' + ay + ')') + ' y ' + M('B(' + bx + ',' + by + ')') + ' pasa por el punto medio. ¿Cuál es?', campos: [{ et: 'Mₓ', v: Q.F(ax + bx, 2) }, { et: 'M_y', v: Q.F(ay + by, 2) }], resp: [['Punto medio', M('M = \\left(\\tfrac{' + ax + ' + ' + X.par(bx) + '}{2},\\ \\tfrac{' + ay + ' + ' + X.par(by) + '}{2}\\right) = \\left(' + Q.tex(Q.F(ax + bx, 2)) + ',\\ ' + Q.tex(Q.F(ay + by, 2)) + '\\right)')]] }; },
    function () { return X.opcion('¿Qué instrumento <b>no</b> se permite en las construcciones euclidianas?', 'El transportador', ['El transportador', 'El compás', 'La regla sin marcas', 'El lápiz'], [['Regla', 'Solo regla (sin medir) y compás; los ángulos se copian con arcos, no se miden.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [function () { X.construccion('#lab-cons', CONS, 'medio', 640, 340); }, ejMed, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
