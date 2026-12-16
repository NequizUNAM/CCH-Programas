/* LABORATORIOS · MAT3-U3-T05 (3.5 Distancia de una recta a un punto; problemas; rectas notables) · Aprendizajes 7 y 8.
   Perpendicular animada desde un punto arrastrable (lab), distancia punto-recta (EJ), entre paralelas (EJ), rectas notables del triángulo (EJ),
   modelo lineal del CO₂ con datos de NOAA GML (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, Q = X.Q;

  function pie(A, B, Cn, P) { var k = (A * P[0] + B * P[1] + Cn) / (A * A + B * B); return [P[0] - k * A, P[1] - k * B]; }
  /* |N| / √S exacto si S es cuadrado perfecto, si no |N|/√S ≈ decimal */
  function distTex(N, S) { var r = Math.sqrt(S), n = Math.abs(N), q = n / r;
    if (Number.isInteger(r)) return '\\dfrac{' + X.vtex(n) + '}{' + r + '} = ' + X.vtex(q) + (Number.isInteger(q) ? '' : ' \\approx ' + f(q, 4));
    return '\\dfrac{' + X.vtex(n) + '}{\\sqrt{' + S + '}} \\approx ' + f(q, 4); }
  function insigniaDpr(tipo, nombre, valor) {
    var visible = f(valor, 4);
    return '<span class="badge mx-abc-badge mx-abc-badge--' + tipo + '" aria-label="Coeficiente ' + nombre + ': ' + visible + '">' + visible + '</span>';
  }
  function terminoDpr(tipo, nombre, coeficiente, coordenada) {
    var valorCoeficiente = insigniaDpr(tipo, nombre, coeficiente), valorCoordenada = f(coordenada, 4);
    if (coeficiente < 0) valorCoeficiente = '(' + valorCoeficiente + ')';
    if (coordenada < 0) valorCoordenada = '(' + valorCoordenada + ')';
    return '<span class="mx-abc-term">' + valorCoeficiente + '<span>·</span><span>' + valorCoordenada + '</span></span>';
  }
  function ecuacionDpr(numerador, denominador, N, S) {
    return '<span class="mx-abc-equation" role="group" aria-label="Sustitución de coeficientes en la fórmula de distancia">' +
      '<span>d =</span><span class="mx-substitution-fraction"><span class="mx-substitution-fraction__numerator">' + numerador + '</span>' +
      '<span class="mx-substitution-fraction__denominator">' + denominador + '</span></span><span>=</span>' + M(distTex(N, S)) + '</span>';
  }
  function numeradorPuntoDpr(A, B, Cn, x, y, N) {
    return '<span class="mx-abc-equation" role="group" aria-label="Sustitución en el numerador">| ' + terminoDpr('a', 'A', A, x) + ' + ' +
      terminoDpr('b', 'B', B, y) + ' + (' + insigniaDpr('c', 'C', Cn) + ') | = |' + f(N) + '| = ' + f(Math.abs(N)) + '</span>';
  }
  function denominadorPuntoDpr(A, B, S) {
    return '<span class="mx-abc-equation" role="group" aria-label="Sustitución en el denominador">√((' + insigniaDpr('a', 'A', A) + ')² + (' +
      insigniaDpr('b', 'B', B) + ')²) = √(' + f(S, 4) + ')</span>';
  }
  function sustitucionPuntoDpr(A, B, Cn, x, y, N, S) {
    return ecuacionDpr('| ' + terminoDpr('a', 'A', A, x) + ' + ' + terminoDpr('b', 'B', B, y) + ' + (' + insigniaDpr('c', 'C', Cn) + ') |',
      '√((' + insigniaDpr('a', 'A', A) + ')² + (' + insigniaDpr('b', 'B', B) + ')²)', N, S);
  }
  function sustitucionParalDpr(A, B, C1, C2, N, S) {
    return ecuacionDpr('| (' + insigniaDpr('c', 'C₂', C2) + ') − (' + insigniaDpr('c', 'C₁', C1) + ') |',
      '√((' + insigniaDpr('a', 'A', A) + ')² + (' + insigniaDpr('b', 'B', B) + ')²)', N, S);
  }

  function labDpr() {
    var raiz = $('#lab-dpr'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), v = { A: 3, B: 4, C: -4 }, P = [4, 4], an = null;
    function draw(t) {
      var Cc = X.cart(svg, { W: 640, H: 360, x0: -8, x1: 8, y0: -5, y1: 5, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true }); X.recorta(Cc);
      if (v.A === 0 && v.B === 0) { res.innerHTML = '<p class="mb-0 tarjeta tarjeta--alerta"><b>Restricción:</b> A y B no pueden ser ambos cero.</p>'; return; }
      var e = t == null ? 1 : X.suave(t), Fq = pie(v.A, v.B, v.C, P), N = v.A * P[0] + v.B * P[1] + v.C, S = v.A * v.A + v.B * v.B;
      Cc.recta(v.A, v.B, -v.C, { col: '#002663', w: 3.5 });
      Cc.seg(P[0], P[1], P[0] + (Fq[0] - P[0]) * e, P[1] + (Fq[1] - P[1]) * e, { col: X.COL.sol, w: 4 });
      if (e >= 1 && Math.abs(N) > 1e-9) { Cc.pt(Fq[0], Fq[1], { col: X.COL.par, label: 'Q', r: 5 });
        var u = [v.A / Math.sqrt(S), v.B / Math.sqrt(S)], w = [-u[1], u[0]], s = 0.35, sg = N > 0 ? 1 : -1;
        Cc.seg(Fq[0] + sg * u[0] * s, Fq[1] + sg * u[1] * s, Fq[0] + sg * u[0] * s + w[0] * s, Fq[1] + sg * u[1] * s + w[1] * s, { col: '#1f2937', w: 1.5 }); Cc.seg(Fq[0] + w[0] * s, Fq[1] + w[1] * s, Fq[0] + sg * u[0] * s + w[0] * s, Fq[1] + sg * u[1] * s + w[1] * s, { col: '#1f2937', w: 1.5 });
        Cc.txt((P[0] + Fq[0]) / 2, (P[1] + Fq[1]) / 2, 'd ≈ ' + f(Math.abs(N) / Math.sqrt(S), 3), { dx: 44, col: X.COL.sol }); }
      Cc.drag(P[0], P[1], function (x, y) { P = [x, y]; if (an) an.stop(); setTimeout(function () { draw(); }, 0); }, { label: 'P', col: X.COL.sol, aria: 'Punto P movible; usa las flechas' });
      var sustitucion = sustitucionPuntoDpr(v.A, v.B, v.C, P[0], P[1], N, S);
      res.innerHTML = '<p class="mb-0">' + M(X.genRectaTex({ A: v.A, B: v.B, C: v.C })) + ' y ' + M('P' + X.ptx(P)) + ': ' + sustitucion +
        (Math.abs(N) < 1e-9 ? '. P está <b>sobre</b> la recta.' : '. El signo de ' + M('Ax_1 + By_1 + C = ' + N) + ' indica de qué lado de la recta está P; el valor absoluto lo quita.') + '</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['A', 'A', -5, 5, 1, 3], ['B', 'B', -5, 5, 1, 4], ['C', 'C', -10, 10, 1, -4]], function (o) { v = o; if (an) an.stop(); draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(2200, draw); });
  }

  function ejDpr() {
    X.ejemplo({
      raiz: '#ej-dpr', id: 'MAT3-U3-T05-EJ01', propuesta: { A: '3', B: '4', C: '-4', x1: '5', y1: '6' },
      validar: function (v) { var o = X.nums(v, ['A', 'B', 'C', 'x1', 'y1']); if (!o) return 'Escribe A, B, C y las coordenadas de P.'; if (o.A === 0 && o.B === 0) return '<b>Restricción:</b> A y B no pueden ser ambos cero.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['A', 'B', 'C', 'x1', 'y1']); o.N = o.A * o.x1 + o.B * o.y1 + o.C; o.S = o.A * o.A + o.B * o.B; o.d = Math.abs(o.N) / Math.sqrt(o.S); o.Q = pie(o.A, o.B, o.C, [o.x1, o.y1]); return o; },
      resumen: function (o) { return MD(C('sol', 'd = ' + distTex(o.N, o.S))); },
      pasos: function (o) { return [['Fórmula', M('d = \\dfrac{|Ax_1 + By_1 + C|}{\\sqrt{A^2 + B^2}}')],
        ['Numerador', numeradorPuntoDpr(o.A, o.B, o.C, o.x1, o.y1, o.N)],
        ['Denominador', denominadorPuntoDpr(o.A, o.B, o.S)],
        ['Distancia', M(C('sol', 'd = ' + distTex(o.N, o.S)))],
        ['Comprueba con la perpendicular', 'El pie de la perpendicular es ' + M('Q \\approx (' + f(o.Q[0], 3) + ',\\ ' + f(o.Q[1], 3) + ')') + ' y ' + M('d(P, Q) \\approx ' + f(Math.hypot(o.x1 - o.Q[0], o.y1 - o.Q[1]), 4)) + ' ✔']]; },
      dibujar: function (o, i, raiz) { var P = [o.x1, o.y1], Cc = X.plano($('svg.mx-fig', raiz), [P, o.Q], { H: 340, marg: 2 }); Cc.recta(o.A, o.B, -o.C, { col: '#002663', w: 3.5 });
        if (i < 0 || i >= 3) { Cc.seg(P[0], P[1], o.Q[0], o.Q[1], { col: X.COL.sol, w: 4 }); Cc.pt(o.Q[0], o.Q[1], { col: X.COL.par, label: 'Q' }); } Cc.pt(P[0], P[1], { col: X.COL.sol, label: 'P' }); }
    });
  }

  function ejParal() {
    X.ejemplo({
      raiz: '#ej-paral', id: 'MAT3-U3-T05-EJ02', propuesta: { a1: '2', b1: '-1', c1: '3', a2: '4', b2: '-2', c2: '-8' },
      validar: function (v) { var o = X.nums(v, ['a1', 'b1', 'c1', 'a2', 'b2', 'c2']); if (!o) return 'Escribe los seis coeficientes.'; if ((o.a1 === 0 && o.b1 === 0) || (o.a2 === 0 && o.b2 === 0)) return '<b>Restricción:</b> A y B no pueden ser ambos cero.'; if (Math.abs(o.a1 * o.b2 - o.a2 * o.b1) > 1e-12) return '<b>Restricción:</b> las rectas deben ser paralelas (A₁B₂ − A₂B₁ = 0); estas se cortan y su distancia es 0.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['a1', 'b1', 'c1', 'a2', 'b2', 'c2']); o.k = o.a2 !== 0 ? o.a1 / o.a2 : o.b1 / o.b2; o.c2k = o.c2 * o.k; o.S = o.a1 * o.a1 + o.b1 * o.b1; o.N = o.c2k - o.c1; return o; },
      resumen: function (o) { return MD(C('sol', 'd = ' + distTex(o.N, o.S))); },
      pasos: function (o) { var s = [['Mismos A y B', o.k === 1 ? 'Las dos ya tienen ' + M('A = ' + o.a1 + ',\\ B = ' + o.b1) + '.' : 'Multiplica la segunda por ' + M(X.vtex(o.k)) + ': ' + M(X.genRectaTex({ A: o.a1, B: o.b1, C: o.c2k })) + '.']];
        s.push(['Fórmula', M('d = \\dfrac{|C_2 - C_1|}{\\sqrt{A^2 + B^2}}')]);
        s.push(['Sustituye', sustitucionParalDpr(o.a1, o.b1, o.c1, o.c2k, o.N, o.S)]);
        s.push(['Interpreta', Math.abs(o.N) < 1e-12 ? 'd = 0: son la <b>misma</b> recta.' : 'Es la longitud de cualquier segmento perpendicular a ambas.']); return s; },
      dibujar: function (o, i, raiz) { var P0 = pie(o.a1, o.b1, o.c1, [0, 0]), P1 = pie(o.a1, o.b1, o.c2k, P0), Cc = X.plano($('svg.mx-fig', raiz), [P0, P1], { H: 340, marg: 2 });
        Cc.recta(o.a1, o.b1, -o.c1, { col: X.COL.x, w: 3 }); Cc.recta(o.a1, o.b1, -o.c2k, { col: X.COL.y, w: 3 });
        if (i < 0 || i >= 2) { Cc.seg(P0[0], P0[1], P1[0], P1[1], { col: X.COL.sol, w: 4 }); Cc.pt(P0[0], P0[1], { col: X.COL.sol, r: 4 }); Cc.pt(P1[0], P1[1], { col: X.COL.sol, r: 4, label: 'd' }); } }
    });
  }

  /* rectas notables: cada una como {A, B, C} (Ax + By + C = 0) */
  var NOMB = { alt: ['altura', 'Ortocentro', 'H'], med: ['mediana', 'Baricentro', 'G'], mtz: ['mediatriz', 'Circuncentro', 'O'] };
  function notable(tipo, V, P, Qp) { var Mm = [(P[0] + Qp[0]) / 2, (P[1] + Qp[1]) / 2], n = [Qp[0] - P[0], Qp[1] - P[1]];
    if (tipo === 'med') return X.rectaGen(V, Mm);
    var Pt = tipo === 'alt' ? V : Mm; return X.normGen(n[0], n[1], -(n[0] * Pt[0] + n[1] * Pt[1])); }
  function corte(L1, L2) { var D = L1.A * L2.B - L2.A * L1.B; return [(L1.B * L2.C - L2.B * L1.C) / D, (L1.C * L2.A - L2.C * L1.A) / D]; }
  function ejNotables() {
    X.ejemplo({
      raiz: '#ej-notables', id: 'MAT3-U3-T05-EJ03', propuesta: { tipo: 'alt', ax: '-4', ay: '-2', bx: '6', by: '0', cx: '0', cy: '6' },
      validar: function (v) { var o = X.nums(v, ['ax', 'ay', 'bx', 'by', 'cx', 'cy']); if (!o) return 'Escribe las seis coordenadas.'; if (Math.abs((o.bx - o.ax) * (o.cy - o.ay) - (o.cx - o.ax) * (o.by - o.ay)) < 1e-12) return '<b>Restricción:</b> los vértices no deben estar alineados.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['ax', 'ay', 'bx', 'by', 'cx', 'cy']), A = [o.ax, o.ay], B = [o.bx, o.by], Cv = [o.cx, o.cy]; o.tipo = v.tipo; o.V = { A: A, B: B, C: Cv };
        o.L = { A: notable(v.tipo, A, B, Cv), B: notable(v.tipo, B, Cv, A), C: notable(v.tipo, Cv, A, B) }; o.P = corte(o.L.A, o.L.B); o.ok3 = Math.abs(o.L.C.A * o.P[0] + o.L.C.B * o.P[1] + o.L.C.C) < 1e-7; return o; },
      resumen: function (o) { var n = NOMB[o.tipo]; return MD(C('sol', '\\text{' + n[1] + ' } ' + n[2] + '\\left(' + X.vtex(o.P[0]) + ',\\ ' + X.vtex(o.P[1]) + '\\right)')); },
      pasos: function (o) { var n = NOMB[o.tipo], s = [], op = { A: 'BC', B: 'CA', C: 'AB' };
        s.push(['Qué se traza', o.tipo === 'alt' ? 'Cada altura pasa por un vértice y es perpendicular al lado opuesto: su vector normal es la dirección de ese lado.' : o.tipo === 'med' ? 'Cada mediana une un vértice con el punto medio del lado opuesto (fórmula de dos puntos).' : 'Cada mediatriz pasa por el punto medio de un lado y es perpendicular a él.']);
        ['A', 'B', 'C'].forEach(function (k) { s.push([n[0].charAt(0).toUpperCase() + n[0].slice(1) + (o.tipo === 'mtz' ? ' del lado ' + op[k] : ' desde ' + k), M(X.genRectaTex(o.L[k]))]); });
        s.push(['Corta las dos primeras', 'Resuelve el sistema 2×2: ' + M(n[2] + '\\left(' + X.vtex(o.P[0]) + ',\\ ' + X.vtex(o.P[1]) + '\\right)')]);
        s.push(['Verifica con la tercera', (o.ok3 ? 'El punto satisface la tercera ecuación ✔: las tres rectas son concurrentes.' : 'Revisa los datos.') + (o.tipo === 'med' ? ' Además ' + M('G = \\left(\\tfrac{x_1 + x_2 + x_3}{3},\\ \\tfrac{y_1 + y_2 + y_3}{3}\\right)') + '.' : o.tipo === 'mtz' ? ' O equidista de los tres vértices: radio ' + M('\\approx ' + f(Math.hypot(o.P[0] - o.V.A[0], o.P[1] - o.V.A[1]), 4)) + '.' : '')]); return s; },
      dibujar: function (o, i, raiz) { var V = o.V, pts = [V.A, V.B, V.C, o.P], Cc; if (o.tipo === 'mtz') { var r = Math.hypot(o.P[0] - V.A[0], o.P[1] - V.A[1]); pts.push([o.P[0] - r, o.P[1] - r], [o.P[0] + r, o.P[1] + r]); }
        Cc = X.plano($('svg.mx-fig', raiz), pts, { H: 360, marg: 1.5 }); Cc.poly([V.A, V.B, V.C], { col: '#002663', fill: 'rgba(21,101,192,.08)' });
        var cols = { A: X.COL.x, B: X.COL.y, C: X.COL.par }; ['A', 'B', 'C'].forEach(function (k, j) { if (i < 0 || i >= j + 1) Cc.recta(o.L[k].A, o.L[k].B, -o.L[k].C, { col: cols[k], w: 2.5, anim: i === j + 1 }); Cc.pt(V[k][0], V[k][1], { col: '#002663', label: k }); });
        if (i < 0 || i >= 4) { Cc.pt(o.P[0], o.P[1], { col: X.COL.sol, r: 7, label: NOMB[o.tipo][2] }); if (o.tipo === 'mtz') X.circDibuja(Cc, o.P[0], o.P[1], Math.hypot(o.P[0] - V.A[0], o.P[1] - V.A[1]), { col: X.COL.sol, w: 1.6, centro: false }); } }
    });
  }

  /* Promedios anuales de CO₂ en Mauna Loa (ppm), NOAA GML, archivo co2_annmean_mlo.txt (consultado en dic. 2026) */
  var CO2 = { 1960: 316.91, 1970: 325.68, 1980: 338.76, 1990: 354.45, 2000: 369.71, 2010: 390.10, 2020: 414.21 };
  function ejCO2() {
    X.ejemplo({
      raiz: '#ej-co2', id: 'MAT3-U3-T05-EJ04', propuesta: { t1: '2000', t2: '2020', tp: '2030' },
      validar: function (v) { if (v.t1 === v.t2) return 'Elige dos años distintos.'; var tp = X.num(v.tp); if (tp === null || tp < 1900 || tp > 2100) return 'Escribe un año entre 1900 y 2100 para estimar.'; return null; },
      preparar: function (v) { var o = { t1: +v.t1, t2: +v.t2, tp: X.num(v.tp) }; o.c1 = CO2[o.t1]; o.c2 = CO2[o.t2]; o.x1 = o.t1 - 1960; o.x2 = o.t2 - 1960;
        o.m = (o.c2 - o.c1) / (o.x2 - o.x1); o.b = o.c1 - o.m * o.x1; o.xp = o.tp - 1960; o.cp = o.m * o.xp + o.b; o.real = CO2[o.tp]; return o; },
      resumen: function (o) { return MD(C('sol', 'C(x) = ' + f(o.m, 4) + 'x + ' + f(o.b, 2)) + '\\qquad C(' + o.xp + ') \\approx ' + f(o.cp, 2) + '\\ \\text{ppm}'); },
      pasos: function (o) { var s = [['Variable', M('x') + ' = años desde 1960; ' + M('C') + ' = CO₂ en partes por millón (ppm). Puntos: ' + M('(' + o.x1 + ',\\ ' + o.c1 + ')') + ' y ' + M('(' + o.x2 + ',\\ ' + o.c2 + ')') + '.'],
        ['Pendiente: razón de cambio', M('m = \\dfrac{' + o.c2 + ' - ' + o.c1 + '}{' + o.x2 + ' - ' + X.pvp(o.x1) + '} \\approx ' + f(o.m, 4)) + ' ppm por año.'],
        ['Ecuación punto-pendiente', M('C - ' + o.c1 + ' = ' + f(o.m, 4) + '(x - ' + X.pvp(o.x1) + ') \\;\\Rightarrow\\; C = ' + f(o.m, 4) + 'x + ' + f(o.b, 2))],
        ['Interpreta b', M('b \\approx ' + f(o.b, 2)) + ' ppm es lo que el modelo «predice» para 1960; el dato real fue 316.91 ppm.'],
        ['Estima ' + o.tp, M('C(' + o.xp + ') = ' + f(o.m, 4) + '(' + o.xp + ') + ' + f(o.b, 2) + ' \\approx ' + f(o.cp, 2)) + ' ppm' + (o.real ? '; el dato real fue ' + o.real + ' ppm (error ' + f(o.cp - o.real, 2) + ' ppm).' : ' (estimación; aún no hay dato).')]];
        var err = Object.keys(CO2).map(function (t) { var x = t - 1960, c = o.m * x + o.b; return [t, CO2[t].toFixed(2), c.toFixed(2), (c - CO2[t]).toFixed(2)]; });
        s.push(['Compara con todos los datos', X.htable(['Año', 'Dato (ppm)', 'Modelo', 'Diferencia'], err) + '<p class="mb-0 mt-1">Si la diferencia crece en los extremos, el ritmo de aumento <b>no</b> ha sido constante: una recta solo es un modelo aproximado y conviene usar datos recientes para estimar.</p>']); return s; },
      dibujar: function (o, i, raiz) { var Cc = X.cart($('svg.mx-fig', raiz), { W: 640, H: 340, x0: -4, x1: Math.max(74, o.xp + 6), y0: 300, y1: Math.max(440, o.cp + 15), step: 10, ystep: 20, lstep: 10, lystep: 20, xf: function (x) { return String(1960 + x); } }); X.recorta(Cc);
        Object.keys(CO2).forEach(function (t) { Cc.pt(t - 1960, CO2[t], { col: '#002663', r: 5 }); });
        if (i < 0 || i >= 2) Cc.plot(function (x) { return o.m * x + o.b; }, { col: X.COL.sol, w: 3, anim: i === 2 });
        Cc.pt(o.x1, o.c1, { col: X.COL.par, r: 7 }); Cc.pt(o.x2, o.c2, { col: X.COL.par, r: 7 });
        if (i < 0 || i >= 4) { Cc.pt(o.xp, o.cp, { col: X.COL.sol, r: 7, label: o.tp + ': ' + f(o.cp, 1) + ' ppm', anchor: 'end', dx: -10 }); }
        Cc.txt(Cc.o.x0 + 2, Cc.o.y1, 'ppm', { dy: 14, anchor: 'start', col: '#334155' }); }
    });
  }

  var gens = [
    function () { var t = R.pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]]), A = t[0] * R.pick([1, -1]), B = t[1], x1 = R.int(-5, 5), y1 = R.int(-5, 5), k = R.int(1, 4) * R.pick([1, -1]), Cn = k * t[2] - A * x1 - B * y1;
      return { enun: 'Distancia del punto ' + M(X.ptx([x1, y1])) + ' a la recta ' + M(X.genRectaTex({ A: A, B: B, C: Cn })) + '.', campos: [{ et: 'd', v: Math.abs(k) }], resp: [['Fórmula', M('d = \\dfrac{|' + A + X.pvp(x1) + ' + ' + B + X.pvp(y1) + ' + ' + X.pvp(Cn) + '|}{\\sqrt{' + X.pvp(A) + '^2 + ' + B + '^2}} = \\dfrac{' + Math.abs(k * t[2]) + '}{' + t[2] + '} = ' + Math.abs(k))]] }; },
    function () { var t = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), c1 = R.int(-10, 10), k = R.int(1, 3), c2 = c1 + k * t[2]; return { enun: 'Distancia entre ' + M(X.genRectaTex({ A: t[0], B: t[1], C: c1 })) + ' y ' + M(X.genRectaTex({ A: t[0], B: t[1], C: c2 })) + '.', campos: [{ et: 'd', v: k }], resp: [['Paralelas', M('d = \\dfrac{|' + c2 + ' - ' + X.pvp(c1) + '|}{\\sqrt{' + t[0] + '^2 + ' + t[1] + '^2}} = ' + k)]] }; },
    function () { var P = [[R.int(-6, 6), R.int(-6, 6)], [R.int(-6, 6), R.int(-6, 6)], [R.int(-6, 6), R.int(-6, 6)]], sx = P[0][0] + P[1][0] + P[2][0], sy = P[0][1] + P[1][1] + P[2][1];
      return { enun: 'Baricentro del triángulo con vértices ' + P.map(function (p) { return M(X.ptx(p)); }).join(', ') + '.', campos: [{ et: 'x', v: Q.F(sx, 3) }, { et: 'y', v: Q.F(sy, 3) }], resp: [['Promedio de vértices', M('G = \\left(\\dfrac{' + sx + '}{3},\\ \\dfrac{' + sy + '}{3}\\right)')]] }; },
    function () { return X.opcion('Con los datos de NOAA, la recta por 1960 (316.91 ppm) y 2020 (414.21 ppm) tiene pendiente ≈ 1.62 ppm/año. ¿Qué significa?', 'En promedio, el CO₂ aumentó 1.62 ppm cada año en ese periodo', ['En 1960 había 1.62 ppm de CO₂', 'El CO₂ se duplica cada 1.62 años', 'El CO₂ aumentará 1.62 ppm en total'], [['Razón de cambio', M('m = \\dfrac{414.21 - 316.91}{60} \\approx 1.62') + ' ppm por año.']]); },
    function () { return X.opcion('La distancia de un punto a una recta se mide…', 'sobre la perpendicular a la recta que pasa por el punto', ['sobre una recta horizontal', 'hasta el origen', 'sobre una recta vertical'], [['Definición', 'Es el segmento más corto: el perpendicular.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labDpr, ejDpr, ejParal, ejNotables, ejCO2, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
    /* regla 9.1: misma codificación de A, B, C en deslizadores y campos */
    X.abcCtl('#lab-dpr', { A: 'a', B: 'b', C: 'c' }); X.abcCtl('#ej-dpr', { A: 'a', B: 'b', C: 'c' }); X.abcCtl('#ej-paral', { a1: 'a', b1: 'b', c1: 'c', a2: 'a', b2: 'b', c2: 'c' });
  });
})();
