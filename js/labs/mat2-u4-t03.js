/* LABORATORIOS · MAT2-U4-T03 (4.3 Construcciones y triángulo isósceles) · Aprendizajes 5 y 6.
   Construcciones con sus triángulos congruentes (animación), vértice que recorre la mediatriz (animación),
   ángulos del isósceles (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, V2 = X.V2, V = V2.V, cc = V2.ccInter, dist = V2.dist;
  var AZ = 'rgba(21,101,192,.25)', VE = 'rgba(46,125,50,.25)';

  var ARG = {
    bis: { n: 'Bisectriz (LLL)', pasos: function () { var Vx = V(110, 280), th = -0.85, r = 160, P = V(Vx[0] + r, Vx[1]), Qp = V(Vx[0] + r * Math.cos(th), Vx[1] + r * Math.sin(th)), Rr = cc(P, 130, Qp, 130).sort(function (p, q) { return dist(q, Vx) - dist(p, Vx); })[0];
      return [[{ t: 'seg', a: Vx, b: V(580, 280) }, { t: 'seg', a: Vx, b: V(110 + 460 * Math.cos(th), 280 + 460 * Math.sin(th)) }, { t: 'pt', p: Vx, l: 'V' }, 'Ángulo con vértice V.'],
        [{ t: 'arcab', c: Vx, r: r, a1: th - 0.12, a2: 0.12 }, { t: 'pt', p: P, l: 'P' }, { t: 'pt', p: Qp, l: 'Q' }, 'Arco con centro V: <b>VP = VQ</b> (radios del mismo arco).'],
        [{ t: 'arc', c: P, r: 130, at: Rr, s: 18 }, { t: 'arc', c: Qp, r: 130, at: Rr, s: 18 }, { t: 'pt', p: Rr, l: 'R' }, 'Arcos de igual abertura desde P y Q: <b>PR = QR</b>.'],
        [{ t: 'poly', pts: [Vx, P, Rr], col: '#1565C0', fill: AZ }, { t: 'poly', pts: [Vx, Qp, Rr], col: '#2E7D32', fill: VE }, { t: 'seg', a: Vx, b: Rr, hl: 1 }, '<b>VR</b> es lado común. Por <b>LLL</b>, △VPR ≅ △VQR.'],
        [{ t: 'ang', v: Vx, a: P, b: Rr, r: 60, col: '#1565C0' }, { t: 'ang', v: Vx, a: Rr, b: Qp, r: 60, col: '#2E7D32' }, 'Ángulos correspondientes: ∠PVR = ∠QVR. VR es la bisectriz. ∎']]; } },
    med: { n: 'Mediatriz (LLL y LAL)', pasos: function () { var A = V(170, 190), B = V(470, 190), I = cc(A, 200, B, 200).sort(function (p, q) { return p[1] - q[1]; }), P = I[0], Qp = I[1], Mm = V2.mid(A, B);
      return [[{ t: 'seg', a: A, b: B }, { t: 'pt', p: A, l: 'A' }, { t: 'pt', p: B, l: 'B' }, 'Segmento AB.'],
        [{ t: 'arc', c: A, r: 200, at: P, s: 15 }, { t: 'arc', c: A, r: 200, at: Qp, s: 15 }, { t: 'arc', c: B, r: 200, at: P, s: 15 }, { t: 'arc', c: B, r: 200, at: Qp, s: 15 }, { t: 'pt', p: P, l: 'P' }, { t: 'pt', p: Qp, l: 'Q' }, 'Misma abertura desde A y B: <b>PA = PB</b> y <b>QA = QB</b>.'],
        [{ t: 'poly', pts: [A, P, Qp], col: '#1565C0', fill: AZ }, { t: 'poly', pts: [B, P, Qp], col: '#2E7D32', fill: VE }, 'PQ común: △APQ ≅ △BPQ por <b>LLL</b>, así ∠APQ = ∠BPQ.'],
        [{ t: 'poly', pts: [A, P, Mm], col: '#1565C0', fill: AZ }, { t: 'poly', pts: [B, P, Mm], col: '#2E7D32', fill: VE }, { t: 'pt', p: Mm, l: 'M', col: '#880E4F' }, '△APM ≅ △BPM por <b>LAL</b> (PA = PB, ángulo en P igual, PM común).'],
        [{ t: 'line', a: P, b: Qp, hl: 1 }, 'Entonces AM = MB y los ángulos en M son iguales y suplementarios: rectos. PQ es la mediatriz. ∎']]; } },
    copia: { n: 'Copia de un ángulo (LLL)', pasos: function () { var A = V(100, 190), t = -0.7, r = 100, B = V(A[0] + r, A[1]), Cp = V(A[0] + r * Math.cos(t), A[1] + r * Math.sin(t)), A2 = V(360, 290), B2 = V(A2[0] + r, A2[1]), C2 = cc(A2, r, B2, dist(B, Cp)).sort(function (p, q) { return p[1] - q[1]; })[0];
      return [[{ t: 'ray', a: A, b: V(300, 190) }, { t: 'ray', a: A, b: V(100 + 200 * Math.cos(t), 190 + 200 * Math.sin(t)) }, { t: 'ray', a: A2, b: V(620, 290) }, { t: 'pt', p: A, l: 'A' }, { t: 'pt', p: A2, l: "A'" }, 'Ángulo A y semirrecta con origen A′.'],
        [{ t: 'pt', p: B, l: 'B' }, { t: 'pt', p: Cp, l: 'C' }, { t: 'pt', p: B2, l: "B'" }, { t: 'pt', p: C2, l: "C'" }, { t: 'ray', a: A2, b: C2, hl: 1 }, 'Construcción: AB = A′B′ = AC = A′C′ (mismo radio) y BC = B′C′ (abertura copiada).'],
        [{ t: 'poly', pts: [A, B, Cp], col: '#1565C0', fill: AZ }, { t: 'poly', pts: [A2, B2, C2], col: '#2E7D32', fill: VE }, 'Por <b>LLL</b>, △ABC ≅ △A′B′C′, así que ∠A′ = ∠A. ∎']]; } }
  };

  function labIso() {
    var raiz = $('#lab-iso'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), h = 160, an = null;
    function draw() {
      var G = X.geo(svg, 640, 300), A = V(200, 260), B = V(440, 260), Mm = V2.mid(A, B), Cp = V(320, 260 - h), aA = V2.angAt(A, B, Cp), aC = 180 - 2 * aA;
      G.line(Mm, V(320, 10), { col: '#94a3b8', dash: '5 5', w: 1.4 }); G.poly([A, Mm, Cp], { col: '#1565C0', fill: AZ, w: 1.5 }); G.poly([B, Mm, Cp], { col: '#2E7D32', fill: VE, w: 1.5 });
      G.poly([A, B, Cp], { col: '#1f2937', fill: 'none', w: 3 }); G.marca(A, Cp, 2); G.marca(B, Cp, 2); G.marca(A, Mm, 1); G.marca(Mm, B, 1); G.recto(Mm, B, Cp, { s: 12 });
      G.ang(A, B, Cp, { label: f(aA, 1) + '°', r: 34, col: X.COL.sol }); G.ang(B, Cp, A, { label: f(aA, 1) + '°', r: 34, col: X.COL.sol }); G.ang(Cp, A, B, { label: f(aC, 1) + '°', r: 30, col: X.COL.par });
      G.pt(A, 'A', { dx: -16, dy: 18 }); G.pt(B, 'B', { dy: 18 }); G.pt(Cp, 'C', { dy: -10 }); G.pt(Mm, 'M', { dy: 20, r: 3 });
      res.innerHTML = '<p class="mb-0">Para cualquier posición de C sobre la mediatriz, ' + M('AC = BC') + ' y ' + M('\\triangle AMC\\cong\\triangle BMC') + ' (LLL): por eso ' + M('\\angle A = \\angle B = ' + f(aA, 1) + '^\\circ') + '. Además ' + M('\\angle C = 180^\\circ - 2(' + f(aA, 1) + '^\\circ) = ' + f(aC, 1) + '^\\circ') + ', y CM es a la vez mediana, altura y bisectriz.</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['h', 'Altura del vértice C (px)', 30, 245, 5, 160]], function (v) { if (an) an.stop(); h = v.h; draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(3500, function (t) { h = 30 + 215 * (t < 0.5 ? 2 * t : 2 - 2 * t); draw(); }); });
  }

  function ejIso() {
    X.ejemplo({
      raiz: '#ej-iso', id: 'MAT2-U4-T03-EJ01', propuesta: { tipo: 'v', x: '40' },
      validar: function (v) { var x = X.parseNum(v.x); if (x === null || x <= 0) return 'Escribe una medida positiva.'; if (v.tipo === 'v' && x >= 180) return '<b>Restricción:</b> el ángulo del vértice debe ser menor que 180°.'; if (v.tipo === 'b' && x >= 90) return '<b>Restricción:</b> los ángulos de la base de un isósceles miden menos de 90° (dos de ellos suman menos de 180°).'; return null; },
      preparar: function (v) { var x = X.parseNum(v.x); return v.tipo === 'v' ? { tipo: 'v', v: x, b: (180 - x) / 2 } : { tipo: 'b', b: x, v: 180 - 2 * x }; },
      resumen: function (o) { return MD(C('sol', '\\angle C = ' + f(o.v, 3) + '^\\circ,\\quad \\angle A = \\angle B = ' + f(o.b, 3) + '^\\circ')); },
      pasos: function (o) { return [['Teorema del isósceles', M('\\angle A = \\angle B') + ' (ángulos de la base).'], ['Suma de ángulos', M('\\angle C + 2\\angle A = 180^\\circ')],
        [o.tipo === 'v' ? 'Despeja la base' : 'Despeja el vértice', o.tipo === 'v' ? M('\\angle A = \\dfrac{180^\\circ - ' + f(o.v, 3) + '^\\circ}{2} = ' + C('sol', f(o.b, 3) + '^\\circ')) : M('\\angle C = 180^\\circ - 2(' + f(o.b, 3) + '^\\circ) = ' + C('sol', f(o.v, 3) + '^\\circ'))],
        ['Clasificación por ángulos', o.v > 90 ? 'obtusángulo' : Math.abs(o.v - 90) < 1e-9 ? 'rectángulo (isósceles rectángulo)' : 'acutángulo' + (Math.abs(o.v - 60) < 1e-9 ? ' (¡equilátero!)' : '')]]; },
      dibujar: function (o, i, raiz) { var G = X.geo($('svg.mx-fig', raiz), 640, 260), A = V(200, 230), B = V(440, 230), h = 120 * Math.tan(V2.rad(o.b)), Cp = V(320, 230 - Math.min(h, 215)), sc = h > 215 ? 215 / h : 1;
        if (sc < 1) { A = V(320 - 120 * sc, 230); B = V(320 + 120 * sc, 230); }
        G.poly([A, B, Cp], { col: '#1f2937', fill: 'rgba(148,163,184,.12)' }); G.marca(A, Cp, 2); G.marca(B, Cp, 2); G.ang(A, B, Cp, { label: f(o.b, 1) + '°', col: X.COL.sol }); G.ang(B, Cp, A, { label: f(o.b, 1) + '°', col: X.COL.sol }); G.ang(Cp, A, B, { label: f(o.v, 1) + '°', col: X.COL.par, r: 24 }); }
    });
    X.porTipo('#ej-iso', { v: { x: '40' }, b: { x: '70' } });
  }

  var gens = [
    function () { var v = R.int(20, 140); return { enun: 'Un triángulo isósceles tiene ángulo desigual de ' + v + '°. ¿Cuánto mide cada ángulo de la base?', campos: [{ et: '°', v: (180 - v) / 2 }], resp: [['Isósceles', M('\\dfrac{180 - ' + v + '}{2} = ' + C('sol', f((180 - v) / 2)))]] }; },
    function () { var b = R.int(20, 85); return { enun: 'Los ángulos de la base de un isósceles miden ' + b + '°. ¿Cuánto mide el tercer ángulo?', campos: [{ et: '°', v: 180 - 2 * b }], resp: [['Suma', M('180 - 2(' + b + ') = ' + C('sol', 180 - 2 * b))]] }; },
    function () { return X.opcion('¿Qué criterio justifica que la bisectriz construida con compás divide al ángulo en dos iguales?', 'LLL', ['LLL', 'LAL', 'ALA', 'AAA'], [['Argumento', 'VP = VQ, PR = QR y VR común: tres lados iguales.']]); },
    function () { return X.opcion('En un triángulo con dos ángulos iguales, ¿qué se puede afirmar?', 'Los lados opuestos a esos ángulos son iguales (es isósceles)', ['Los lados opuestos a esos ángulos son iguales (es isósceles)', 'Es equilátero', 'Es rectángulo', 'Nada'], [['Recíproco', 'Euclides I.6: ángulos iguales ⇒ lados opuestos iguales.']]); },
    function () { var x = R.int(5, 15), k = R.pick([2, 3]), c = R.int(1, 20), d = k * x + c - x; return { enun: 'En un isósceles los lados iguales miden ' + M(k + 'x + ' + c) + ' y ' + M('x + ' + d) + ' cm. ¿Cuánto mide cada uno?', campos: [{ et: 'cm', v: k * x + c }], resp: [['Iguales', M(k + 'x + ' + c + ' = x + ' + d + '\\Rightarrow x = ' + x)], ['Lado', M(C('sol', k * x + c))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [function () { X.construccion('#lab-arg', ARG, 'bis', 640, 340); }, labIso, ejIso, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
