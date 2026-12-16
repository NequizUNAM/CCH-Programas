/* LABORATORIOS · MAT2-U3-T08 (3.8 Propiedades del triángulo) · Aprendizaje 9.
   Demostración con la paralela y ángulo exterior (lab arrastrable), esquinas que se juntan (animación),
   ángulos interiores y exteriores (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, $$ = X.$$, R = X.R, C = X.C, f = X.fmt, V2 = X.V2;
  var COLS = ['#1565C0', '#2E7D32', '#EF6C00'];

  /* sector angular en un plano cartesiano (coordenadas de datos) */
  function sectorC(Cc, V, A, B, r, col, lbl) {
    var a1 = Math.atan2(A[1] - V[1], A[0] - V[0]), a2 = Math.atan2(B[1] - V[1], B[0] - V[0]), d = a2 - a1; while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI;
    var pth = 'M' + Cc.sx(V[0]) + ',' + Cc.sy(V[1]); for (var k = 0; k <= 24; k++) { var u = a1 + d * k / 24; pth += 'L' + Cc.sx(V[0] + r * Math.cos(u)) + ',' + Cc.sy(V[1] + r * Math.sin(u)); }
    X.el('path', { d: pth + 'Z', fill: col, 'fill-opacity': 0.35, stroke: col, 'stroke-width': 1.2 }, Cc.g);
    if (lbl) { var m = a1 + d / 2; Cc.txt(V[0] + (r + 0.55) * Math.cos(m), V[1] + (r + 0.55) * Math.sin(m), lbl, { col: col, dy: 4 }); }
  }

  function labSuma() {
    var raiz = $('#lab-suma'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), tg = { par: false, ext: false }, T;
    $$('[data-tg]', raiz).forEach(function (b) { b.addEventListener('click', function () { var k = b.getAttribute('data-tg'); tg[k] = !tg[k]; b.classList.toggle('btn-lab--sec', !tg[k]); b.setAttribute('aria-pressed', tg[k]); T.set(T.get()); }); });
    T = X.triDrag(svg, { pts: [[1, 1], [10, 1], [4, 6]], snap: 0.5, grid: false, draw: function (Cc, P) {
      var A = P[0], B = P[1], Cp = P[2], m = X.triMed(P);
      Cc.poly(P, { col: '#1f2937', fill: 'rgba(148,163,184,.12)' });
      sectorC(Cc, A, B, Cp, 0.9, COLS[0], f(m.A, 0) + '°'); sectorC(Cc, B, Cp, A, 0.9, COLS[1], f(m.B, 0) + '°'); sectorC(Cc, Cp, A, B, 0.9, COLS[2], f(m.C, 0) + '°');
      if (tg.par) { var u = [B[0] - A[0], B[1] - A[1]]; Cc.line(Cp[0], Cp[1], Cp[0] + u[0], Cp[1] + u[1], { col: X.COL.sol, w: 2.2 });
        sectorC(Cc, Cp, [Cp[0] - u[0], Cp[1] - u[1]], A, 0.75, COLS[0]); sectorC(Cc, Cp, B, [Cp[0] + u[0], Cp[1] + u[1]], 0.75, COLS[1]); }
      if (tg.ext) { var w = [Cp[0] - B[0], Cp[1] - B[1]], E = [Cp[0] + w[0] * 0.6, Cp[1] + w[1] * 0.6]; Cc.seg(Cp[0], Cp[1], E[0], E[1], { col: '#64748b', dash: '5 4', w: 2 }); sectorC(Cc, Cp, E, A, 1.25, X.COL.sol, 'ext ' + f(180 - m.C, 0) + '°'); }
      res.innerHTML = '<p class="mb-0">' + M(f(m.A, 1) + '^\\circ + ' + f(m.B, 1) + '^\\circ + ' + f(m.C, 1) + '^\\circ = ' + C('sol', f(m.A + m.B + m.C, 0) + '^\\circ')) + '. ' +
        (tg.par ? 'La paralela por C forma ángulos <b>alternos internos</b> iguales a ∠A (azul) y ∠B (verde); con ∠C completan un ángulo llano. ' : 'Activa «Paralela por C» para ver la demostración. ') +
        (tg.ext ? 'Ángulo exterior en C: ' + M('180^\\circ - ' + f(m.C, 1) + '^\\circ = ' + f(180 - m.C, 1) + '^\\circ = \\angle A + \\angle B') + '.' : '') + '</p>'; Util.tex(res);
    } });
  }

  function labCorte() {
    var raiz = $('#lab-corte'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), an = null, P = [[110, 240], [330, 240], [190, 80]];
    function draw(t) {
      var G = X.geo(svg, 640, 300), A = P[0], B = P[1], Cp = P[2], ang = [V2.angAt(A, B, Cp), V2.angAt(B, Cp, A), V2.angAt(Cp, A, B)];
      G.poly(P, { col: '#1f2937', fill: 'rgba(148,163,184,.1)' }); var O = [480, 200]; G.seg([360, 200], [620, 200], { w: 2, col: '#94a3b8' }); G.pt(O, '', { r: 3 });
      /* posición final: ángulos consecutivos sobre la recta en O, empezando en 0° (derecha) */
      var acum = 0;
      [[A, B, Cp], [B, Cp, A], [Cp, A, B]].forEach(function (tr, i) {
        var Vt = tr[0], s = V2.sectorPts(Vt, tr[1], tr[2], 40), ini = { c: Vt, a1: s.a1, a2: s.a2 }, fa1 = -V2.rad(acum + ang[i]), fa2 = -V2.rad(acum);
        var e = X.suave(Math.max(0, Math.min(1, t * 3 - i))), c = V2.lerp(Vt, O, e), lo = Math.min(ini.a1, ini.a2), hi = Math.max(ini.a1, ini.a2), a1 = lo + (fa1 - lo) * e, a2 = hi + (fa2 - hi) * e, r = 40;
        G.path('M' + c[0] + ',' + c[1] + 'L' + (c[0] + r * Math.cos(a1)) + ',' + (c[1] + r * Math.sin(a1)) + 'A' + r + ',' + r + ' 0 0 1 ' + (c[0] + r * Math.cos(a2)) + ',' + (c[1] + r * Math.sin(a2)) + 'Z', { col: COLS[i], fill: COLS[i], w: 1.2 }).setAttribute('fill-opacity', 0.55);
        acum += ang[i];
      });
      if (t >= 1) G.txt([480, 240], '∠A + ∠B + ∠C = 180° (ángulo llano)', { col: X.COL.sol });
      res.innerHTML = '<p class="mb-0">Al «arrancar» las tres esquinas y juntarlas por el vértice, quedan una junto a otra sobre una recta: forman un <b>ángulo llano</b>. Es una comprobación experimental; la <b>demostración</b> es la de la paralela por C.</p>';
    }
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(3600, draw); });
    $('[data-accion="reset"]', raiz).addEventListener('click', function () { if (an) an.stop(); draw(0); });
    draw(0);
  }

  function ejTri() {
    X.ejemplo({
      raiz: '#ej-tri', id: 'MAT2-U3-T08-EJ01', propuesta: { A: '48', B: '67' },
      validar: function (v) { var a = X.parseNum(v.A), b = X.parseNum(v.B); if (a === null || b === null) return 'Escribe dos medidas en grados.'; if (a <= 0 || b <= 0) return '<b>Restricción:</b> los ángulos son positivos.'; if (a + b >= 180) return '<b>Restricción:</b> ∠A + ∠B debe ser menor que 180° (si no, no queda lugar para ∠C).'; return null; },
      preparar: function (v) { var a = X.parseNum(v.A), b = X.parseNum(v.B); return { A: a, B: b, C: 180 - a - b }; },
      resumen: function (o) { return MD(C('sol', '\\angle C = ' + f(o.C, 3) + '^\\circ')); },
      pasos: function (o) { var mx = Math.max(o.A, o.B, o.C);
        return [['Teorema (Euclides I.32)', M('\\angle A + \\angle B + \\angle C = 180^\\circ')], ['Despeja ∠C', M('\\angle C = 180^\\circ - ' + f(o.A, 3) + '^\\circ - ' + f(o.B, 3) + '^\\circ = ' + C('sol', f(o.C, 3) + '^\\circ'))],
          ['Ángulos exteriores (suplementos)', M('\\text{ext}_A = ' + f(180 - o.A, 3) + '^\\circ,\\ \\text{ext}_B = ' + f(180 - o.B, 3) + '^\\circ,\\ \\text{ext}_C = ' + f(180 - o.C, 3) + '^\\circ')],
          ['Ángulo exterior = suma de los interiores no adyacentes', M('\\text{ext}_C = \\angle A + \\angle B = ' + f(o.A, 3) + ' + ' + f(o.B, 3) + ' = ' + f(o.A + o.B, 3) + '^\\circ') + ' ✔'],
          ['Suma de exteriores', M(f(180 - o.A, 3) + ' + ' + f(180 - o.B, 3) + ' + ' + f(180 - o.C, 3) + ' = 360^\\circ')],
          ['Clasificación', 'Mayor ángulo ' + M(f(mx, 3) + '^\\circ') + ': triángulo <b>' + (Math.abs(mx - 90) < 1e-9 ? 'rectángulo' : mx > 90 ? 'obtusángulo' : 'acutángulo') + '</b>.']]; },
      dibujar: function (o, i, raiz) { var a = V2.rad(o.A), b = V2.rad(o.B), c = 8, x = c * Math.tan(b) / (Math.tan(a) + Math.tan(b)), y = x * Math.tan(a); if (o.A === 90) { x = 0; y = c * Math.tan(b); } if (o.B === 90) { x = c; y = c * Math.tan(a); }
        var P = [[0, 0], [c, 0], [x, y]], Cc = X.cartAuto($('svg.mx-fig', raiz), P.concat([[c * 1.35, 0]]), { W: 640, H: 280, eq: true, axes: false, labels: false, grid: false });
        Cc.poly(P, { col: '#1f2937', fill: 'rgba(148,163,184,.12)' }); var r = 0.9;
        sectorC(Cc, P[0], P[1], P[2], r, COLS[0], f(o.A, 1) + '°'); sectorC(Cc, P[1], P[2], P[0], r, COLS[1], f(o.B, 1) + '°'); if (i < 0 || i >= 1) sectorC(Cc, P[2], P[0], P[1], r, COLS[2], f(o.C, 1) + '°');
        if (i < 0 || i >= 3) { Cc.seg(c, 0, c * 1.35, 0, { col: '#64748b', dash: '5 4' }); sectorC(Cc, P[1], [c * 1.35, 0], P[2], 1.3, X.COL.sol, f(180 - o.B, 1) + '°'); }
        Cc.pt(0, 0, { label: 'A', dx: -14 }); Cc.pt(c, 0, { label: 'B', dy: 18 }); Cc.pt(x, y, { label: 'C' }); }
    });
  }

  var gens = [
    function () { var a = R.int(25, 90), b = R.int(20, 150 - a); return { enun: 'En un triángulo ' + M('\\angle A = ' + a + '^\\circ') + ' y ' + M('\\angle B = ' + b + '^\\circ') + '. ¿Cuánto mide ' + M('\\angle C') + '?', campos: [{ et: '°', v: 180 - a - b }], resp: [['Suma 180°', M('180 - ' + a + ' - ' + b + ' = ' + C('sol', 180 - a - b))]] }; },
    function () { var a = R.int(30, 80), b = R.int(30, 80); return { enun: 'Los ángulos interiores no adyacentes a un ángulo exterior miden ' + a + '° y ' + b + '°. ¿Cuánto mide el ángulo exterior?', campos: [{ et: '°', v: a + b }], resp: [['Teorema del ángulo exterior', M(a + ' + ' + b + ' = ' + C('sol', a + b))]] }; },
    function () { var x = R.int(10, 30), k = R.pick([2, 3]), r = 180 - (1 + k) * x; if (r <= 0) r = 20; var tot = x + k * x + r;
      return { enun: 'Los ángulos de un triángulo miden ' + M('x') + ', ' + M(k + 'x') + ' y ' + M(r + '^\\circ') + '. ¿Cuánto vale x?', campos: [{ et: 'x', v: (180 - r) / (1 + k), tol: 0.01 }], resp: [['Ecuación', M('x + ' + k + 'x + ' + r + ' = 180 \\Rightarrow ' + (1 + k) + 'x = ' + (180 - r))], ['x', M(C('sol', 'x = ' + f((180 - r) / (1 + k), 2)))]] }; },
    function () { var a = R.int(15, 75); return { enun: 'En un triángulo rectángulo un ángulo agudo mide ' + a + '°. ¿Cuánto mide el otro?', campos: [{ et: '°', v: 90 - a }], resp: [['Agudos complementarios', M('90 - ' + a + ' = ' + C('sol', 90 - a))]] }; },
    function () { var v = R.int(30, 140); return { enun: 'En un triángulo isósceles el ángulo desigual mide ' + v + '°. ¿Cuánto mide cada uno de los otros dos?', campos: [{ et: '°', v: (180 - v) / 2 }], resp: [['Iguales', M('\\dfrac{180 - ' + v + '}{2} = ' + C('sol', f((180 - v) / 2)))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labSuma, labCorte, ejTri, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
