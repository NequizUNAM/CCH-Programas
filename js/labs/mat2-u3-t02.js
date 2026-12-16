/* LABORATORIOS · MAT2-U3-T02 (3.2 Elementos básicos de geometría plana) · Aprendizaje 2.
   Puntos movibles con recta, segmento y semirrecta (lab), conteo de segmentos y rectas (EJ), intersección de rectas (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, $$ = X.$$, R = X.R, C = X.C, f = X.fmt;

  function labElem() {
    var raiz = $('#lab-elem'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), sel = $('.sel', raiz), modo = 'seg';
    var P = { A: [2, 2], B: [7, 4.5], C: [3, 7], D: [10, 1] }, MOD = { recta: ['Recta AB', '\\overleftrightarrow{AB}'], seg: ['Segmento AB', '\\overline{AB}'], ray: ['Semirrecta AB', '\\overrightarrow{AB}'], rayba: ['Semirrecta BA', '\\overrightarrow{BA}'] };
    sel.innerHTML = Object.keys(MOD).map(function (k) { return '<button type="button" class="btn-lab' + (k === modo ? '' : ' btn-lab--sec') + '" data-m="' + k + '" aria-pressed="' + (k === modo) + '">' + MOD[k][0] + '</button>'; }).join('');
    sel.addEventListener('click', function (e) { var b = e.target.closest('[data-m]'); if (!b) return; modo = b.getAttribute('data-m'); $$('[data-m]', sel).forEach(function (x) { var on = x === b; x.classList.toggle('btn-lab--sec', !on); x.setAttribute('aria-pressed', on); }); draw(); });
    function draw() {
      var Cc = X.cart(svg, { W: 640, H: 340, eq: true, x0: -1, x1: 13, y0: -1, y1: 8.5, step: 1, lstep: 2 }), A = P.A, B = P.B, Cp = P.C, D = P.D, big = 60;
      var u = [B[0] - A[0], B[1] - A[1]], ext = function (Q0, d, t) { return [Q0[0] + d[0] * t, Q0[1] + d[1] * t]; };
      var tr = modo === 'seg' ? [0, 1] : modo === 'ray' ? [0, big] : modo === 'rayba' ? [-big, 1] : [-big, big], p1 = ext(A, u, tr[0]), p2 = ext(A, u, tr[1]);
      Cc.seg(p1[0], p1[1], p2[0], p2[1], { col: X.COL.x, w: 3.5 }); Cc.line(Cp[0], Cp[1], D[0], D[1], { col: X.COL.y, w: 2.5 });
      var w = [D[0] - Cp[0], D[1] - Cp[1]], den = u[0] * w[1] - u[1] * w[0], msg;
      if (Math.abs(den) < 1e-9) msg = 'Las rectas son <b>paralelas</b>: ' + M('\\overleftrightarrow{AB} \\parallel \\overleftrightarrow{CD}') + '; no hay intersección.';
      else { var t = ((Cp[0] - A[0]) * w[1] - (Cp[1] - A[1]) * w[0]) / den, I = ext(A, u, t), dentro = t >= tr[0] - 1e-9 && t <= tr[1] + 1e-9, perp = Math.abs(u[0] * w[0] + u[1] * w[1]) < 1e-9;
        if (dentro) { Cc.pt(I[0], I[1], { col: X.COL.sol, r: 6, label: 'P(' + f(I[0], 2) + ', ' + f(I[1], 2) + ')' }); msg = M(MOD[modo][1] + ' \\cap \\overleftrightarrow{CD} = \\{P\\}') + (perp ? ' y además son <b>perpendiculares</b> (' + M('\\perp') + ').' : '.'); }
        else msg = 'La recta ' + M('\\overleftrightarrow{CD}') + ' corta a la recta ' + M('\\overleftrightarrow{AB}') + ', pero <b>no</b> a ' + M(MOD[modo][1]) + ': el punto de corte queda fuera de ella.'; }
      ['A', 'B', 'C', 'D'].forEach(function (k) { Cc.drag(P[k][0], P[k][1], function (x, y) { var o = P[k]; P[k] = [x, y]; if ((P.A[0] === P.B[0] && P.A[1] === P.B[1]) || (P.C[0] === P.D[0] && P.C[1] === P.D[1])) { P[k] = o; return false; } setTimeout(draw, 0); }, { label: k, snap: 0.5, col: k < 'C' ? X.COL.x : X.COL.y, aria: 'Punto ' + k + ' movible; usa las flechas' }); });
      res.innerHTML = '<p class="mb-1"><b>' + MOD[modo][0] + '</b> ' + M(MOD[modo][1]) + (modo === 'seg' ? ': tiene extremos y longitud ' + M('AB \\approx ' + f(Math.hypot(u[0], u[1]), 3)) + '.' : modo === 'recta' ? ': no tiene extremos; se extiende sin fin en ambos sentidos.' : ': tiene origen en ' + (modo === 'ray' ? 'A' : 'B') + ' y se extiende sin fin en un sentido.') + '</p><p class="mb-0">' + msg + '</p>'; Util.tex(res);
    }
    draw();
  }

  function ejCuenta() {
    X.ejemplo({
      raiz: '#ej-cuenta', id: 'MAT2-U3-T02-EJ01', propuesta: { n: '5', tipo: 'lin' },
      validar: function (v) { var n = +v.n; if (!Number.isInteger(n) || n < 2) return 'Escribe un entero mayor o igual a 2.'; if (n > 12) return 'Usa a lo más 12 puntos para poder dibujarlos.'; return null; },
      preparar: function (v) { var n = +v.n; return { n: n, tipo: v.tipo, s: n * (n - 1) / 2, t: n * (n - 1) * (n - 2) / 6 }; },
      resumen: function (o) { return '<p class="mb-0">' + M(C('sol', o.s)) + ' segmentos · ' + (o.tipo === 'lin' ? M(C('sol', 2 * o.n)) + ' semirrectas · ' + M(C('sol', 1)) + ' recta' : M(C('sol', o.s)) + ' rectas · ' + M(C('sol', o.t)) + ' triángulos') + '</p>'; },
      pasos: function (o) {
        var n = o.n, S = [['Cada punto con los demás', 'Cada uno de los ' + n + ' puntos se une con los otros ' + (n - 1) + ': ' + M(n + '\\cdot ' + (n - 1) + ' = ' + n * (n - 1)) + ' parejas ordenadas.'], ['Cada segmento se contó dos veces', M('\\overline{AB} = \\overline{BA}') + ': ' + MD('\\dfrac{n(n-1)}{2} = \\dfrac{' + n + '\\cdot ' + (n - 1) + '}{2} = ' + C('sol', o.s) + '\\ \\text{segmentos}')]];
        if (o.tipo === 'lin') S.push(['Semirrectas', 'Cada punto es origen de dos semirrectas (una hacia cada lado): ' + M('2n = ' + C('sol', 2 * n)) + '.'], ['Rectas', 'Todos están en la misma: ' + M(C('sol', '1')) + ' recta (por dos puntos pasa una sola).']);
        else S.push(['Rectas', 'Sin tres alineados, cada pareja determina una recta distinta: ' + M(C('sol', o.s)) + '.'], ['Triángulos', 'Cada terna de puntos determina un triángulo: ' + MD('\\dfrac{n(n-1)(n-2)}{6} = ' + C('sol', o.t))]);
        return S;
      },
      dibujar: function (o, i, raiz) {
        var G = X.geo($('svg.mx-fig', raiz), 640, 260), n = o.n, pts = [];
        for (var k = 0; k < n; k++) pts.push(o.tipo === 'lin' ? [60 + 520 * k / (n - 1), 130] : [320 + 105 * Math.cos(2 * Math.PI * k / n - Math.PI / 2) * 2.2, 130 + 105 * Math.sin(2 * Math.PI * k / n - Math.PI / 2)]);
        if (i !== 0) { var c = 0; for (var a = 0; a < n; a++) for (var b = a + 1; b < n; b++) { var e = G.seg(pts[a], pts[b], { col: o.tipo === 'lin' ? 'hsl(' + (c * 47 % 360) + ',60%,45%)' : 'rgba(21,101,192,.55)', w: o.tipo === 'lin' ? 2 : 1.6, dash: '' }); if (o.tipo === 'lin') { e.setAttribute('transform', 'translate(0,' + (-8 - (c % 8) * 9) + ')'); } if (i === 1) { e.style.opacity = 0; e.style.transition = 'opacity .25s ' + (c * 0.06) + 's'; (function (el) { requestAnimationFrame(function () { el.style.opacity = 1; }); })(e); } c++; } }
        if (o.tipo === 'lin') G.line(pts[0], pts[n - 1], { col: '#94a3b8', w: 1.2, dash: '4 4', back: true });
        pts.forEach(function (p, k) { G.pt(p, String.fromCharCode(65 + k), { dy: o.tipo === 'lin' ? 22 : -8 }); });
      }
    });
  }

  function recta(P1, P2) { var a = Q.sub(P2[1], P1[1]), b = Q.neg(Q.sub(P2[0], P1[0])); return { a: a, b: b, c: Q.add(Q.mul(a, P1[0]), Q.mul(b, P1[1])) }; }
  function ecT(r) { return X.ecSis(r.a, r.b, r.c); }
  function ejInter() {
    X.ejemplo({
      raiz: '#ej-inter', id: 'MAT2-U3-T02-EJ02', propuesta: { ax: '0', ay: '1', bx: '4', by: '3', cx: '1', cy: '5', dx: '3', dy: '-1' },
      validar: function (v) { var k = ['ax', 'ay', 'bx', 'by', 'cx', 'cy', 'dx', 'dy'].map(function (c) { return Q.parse(v[c]); }); if (k.some(function (z) { return !z; })) return 'Escribe las ocho coordenadas como números.'; if (Q.eq(k[0], k[2]) && Q.eq(k[1], k[3])) return '<b>Restricción:</b> A y B deben ser distintos (por un solo punto pasan infinitas rectas).'; if (Q.eq(k[4], k[6]) && Q.eq(k[5], k[7])) return '<b>Restricción:</b> C y D deben ser distintos.'; if (k.some(function (z) { return Math.abs(Q.val(z)) > 100; })) return 'Usa coordenadas entre −100 y 100.'; return null; },
      preparar: function (v) { var p = function (x, y) { return [Q.parse(v[x]), Q.parse(v[y])]; }, A = p('ax', 'ay'), B = p('bx', 'by'), Cp = p('cx', 'cy'), D = p('dx', 'dy'), r1 = recta(A, B), r2 = recta(Cp, D), det = Q.sub(Q.mul(r1.a, r2.b), Q.mul(r2.a, r1.b)), o = { A: A, B: B, C: Cp, D: D, r1: r1, r2: r2, det: det };
        if (det[0] !== 0) { o.x = Q.div(Q.sub(Q.mul(r1.c, r2.b), Q.mul(r2.c, r1.b)), det); o.y = Q.div(Q.sub(Q.mul(r1.a, r2.c), Q.mul(r2.a, r1.c)), det); o.perp = Q.add(Q.mul(r1.a, r2.a), Q.mul(r1.b, r2.b))[0] === 0; }
        else o.coinc = Q.eq(Q.sub(Q.mul(r1.a, r2.c), Q.mul(r2.a, r1.c)), [0, 1]) && Q.eq(Q.sub(Q.mul(r1.b, r2.c), Q.mul(r2.b, r1.c)), [0, 1]); return o; },
      resumen: function (o) { return MD(o.det[0] !== 0 ? C('sol', '\\overleftrightarrow{AB}\\cap\\overleftrightarrow{CD} = \\left\\{P\\left(' + Q.tex(o.x) + ',\\ ' + Q.tex(o.y) + '\\right)\\right\\}') : o.coinc ? '\\text{Coincidentes (la misma recta)}' : '\\overleftrightarrow{AB}\\parallel\\overleftrightarrow{CD}'); },
      pasos: function (o) {
        var pend = function (P1, P2) { var dx = Q.sub(P2[0], P1[0]); return dx[0] === 0 ? '\\text{vertical}' : Q.tex(Q.div(Q.sub(P2[1], P1[1]), dx)); };
        var S = [['Pendientes', M('m_{AB} = ' + pend(o.A, o.B)) + ', ' + M('m_{CD} = ' + pend(o.C, o.D))], ['Ecuación de la recta AB', MD(ecT(o.r1))], ['Ecuación de la recta CD', MD(ecT(o.r2))], ['Determinante del sistema', M('\\Delta = ' + Q.tex(o.det))]];
        if (o.det[0] === 0) { S.push(['Conclusión', '<div class="tarjeta tarjeta--alerta">' + M('\\Delta = 0') + ': misma pendiente. ' + (o.coinc ? 'Las ecuaciones son proporcionales: es <b>la misma recta</b> (infinitos puntos comunes).' : 'Las rectas son <b>paralelas</b>: no se cortan.') + '</div>']); return S; }
        S.push(['Punto de intersección (Cramer)', MD('x = ' + Q.tex(o.x) + ',\\qquad y = ' + Q.tex(o.y))], ['Conclusión', 'Son <b>secantes</b>' + (o.perp ? ' y <b>perpendiculares</b> (' + M('m_{AB}\\cdot m_{CD} = -1') + ' o una horizontal y otra vertical)' : '') + ': ' + M(C('sol', 'P\\left(' + Q.tex(o.x) + ',\\ ' + Q.tex(o.y) + '\\right)'))]);
        return S;
      },
      dibujar: function (o, i, raiz) { var pts = [o.A, o.B, o.C, o.D].map(function (p) { return [Q.val(p[0]), Q.val(p[1])]; }); if (o.x) pts.push([Q.val(o.x), Q.val(o.y)]);
        var Cc = X.cartAuto($('svg.mx-fig', raiz), pts, { W: 640, H: 300 }); Cc.line(pts[0][0], pts[0][1], pts[1][0], pts[1][1], { col: X.COL.x }); Cc.line(pts[2][0], pts[2][1], pts[3][0], pts[3][1], { col: X.COL.y });
        ['A', 'B', 'C', 'D'].forEach(function (l, k) { Cc.pt(pts[k][0], pts[k][1], { label: l, col: k < 2 ? X.COL.x : X.COL.y }); }); if (o.x && (i < 0 || i >= 4)) Cc.pt(pts[4][0], pts[4][1], { label: 'P', col: X.COL.sol, r: 7 }); }
    });
  }

  var gens = [
    function () { var T = R.pick([['\\overline{AB}', 'Segmento AB'], ['\\overrightarrow{AB}', 'Semirrecta con origen en A que pasa por B'], ['\\overleftrightarrow{AB}', 'Recta que pasa por A y B'], ['AB', 'Longitud del segmento AB']]);
      return X.opcion('¿Qué representa ' + M(T[0]) + '?', T[1], ['Segmento AB', 'Semirrecta con origen en A que pasa por B', 'Recta que pasa por A y B', 'Longitud del segmento AB'], [['Notación', 'Barra: segmento; flecha: semirrecta; doble flecha: recta; sin símbolo: número (longitud).']]); },
    function () { var n = R.int(4, 10); return { enun: '¿Cuántos segmentos distintos determinan ' + n + ' puntos sobre una recta?', campos: [{ et: 'Segmentos', v: n * (n - 1) / 2 }], resp: [['Fórmula', M('\\dfrac{n(n-1)}{2} = \\dfrac{' + n + '\\cdot ' + (n - 1) + '}{2} = ' + C('sol', n * (n - 1) / 2))]] }; },
    function () { var n = R.int(4, 9); return { enun: '¿Cuántas rectas determinan ' + n + ' puntos del plano si no hay tres alineados?', campos: [{ et: 'Rectas', v: n * (n - 1) / 2 }], resp: [['Por cada pareja pasa una recta', M('\\dfrac{' + n + '\\cdot ' + (n - 1) + '}{2} = ' + C('sol', n * (n - 1) / 2))]] }; },
    function () { return X.opcion('Dos rectas distintas del plano pueden tener en común…', 'Ningún punto o exactamente uno', ['Ningún punto o exactamente uno', 'Exactamente dos puntos', 'Siempre un punto', 'Infinitos puntos'], [['Razón', 'Si tuvieran dos puntos comunes serían la misma recta (por dos puntos pasa una sola). Si no se cortan, son paralelas.']]); },
    function () { return X.opcion('¿Cuál de estos objetos tiene longitud definida?', 'El segmento', ['El segmento', 'La recta', 'La semirrecta', 'El plano'], [['Razón', 'Solo el segmento tiene dos extremos.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labElem, ejCuenta, ejInter, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
