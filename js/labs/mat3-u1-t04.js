/* LABORATORIOS · MAT3-U1-T04 (1.4 Identidades trigonométricas fundamentales) · Aprendizaje 6.
   Círculo unitario (animación), deducción de las 8 identidades del programa (EJ), equivalencia de expresiones (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, T = X.T;
  var S = '\\operatorname{sen}';

  function labCirc() {
    var raiz = $('#lab-circ'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), an = null, sl;
    function draw(a) {
      var G = X.geo(svg, 640, 320), O = [190, 165], r = 130, s = T.sen(a), c = T.cos(a), P = [O[0] + r * c, O[1] - r * s];
      G.seg([O[0] - 150, O[1]], [O[0] + 150, O[1]], { col: '#94a3b8', w: 1.4 }); G.seg([O[0], O[1] - 150], [O[0], O[1] + 150], { col: '#94a3b8', w: 1.4 });
      G.circ(O, r, { col: '#1f2937', w: 2 }); G.seg(O, P, { col: X.COL.sol, w: 3 });
      G.seg(O, [P[0], O[1]], { col: X.COL.y, w: 5 }); G.seg([P[0], O[1]], P, { col: X.COL.par, w: 5 });
      if (Math.abs(c) > 0.08) { var Tq = [O[0] + r, O[1] - r * s / c]; if (Math.abs(s / c) < 1.3) { G.seg([O[0] + r, O[1]], Tq, { col: X.COL.x, w: 3, dash: '6 4' }); G.seg(O, Tq, { col: '#cbd5e1', w: 1.2 }); } }
      G.arc(O, 26, -T.rad(a), 0, { col: X.COL.x, w: 2 }); G.pt(P, 'P(cos A, sen A)', { col: X.COL.sol, dx: c >= 0 ? 8 : -8, anchor: c >= 0 ? 'start' : 'end' });
      var bx = 380, bw = 220, y = 70; G.txt([bx, 50], 'sen² A + cos² A', { anchor: 'start' });
      G.poly([[bx, y], [bx + bw * s * s, y], [bx + bw * s * s, y + 26], [bx, y + 26]], { col: X.COL.par, fill: 'rgba(239,108,0,.6)', w: 1 });
      G.poly([[bx + bw * s * s, y], [bx + bw, y], [bx + bw, y + 26], [bx + bw * s * s, y + 26]], { col: X.COL.y, fill: 'rgba(46,125,50,.55)', w: 1 });
      G.txt([bx + bw / 2, y + 50], f(s * s, 3) + ' + ' + f(c * c, 3) + ' = 1', { col: X.COL.sol });
      G.txt([bx, 170], 'sen A = ' + f(s, 4), { anchor: 'start', col: X.COL.par }); G.txt([bx, 200], 'cos A = ' + f(c, 4), { anchor: 'start', col: X.COL.y });
      G.txt([bx, 230], 'tan A = ' + (Math.abs(c) < 1e-9 ? 'no definida' : f(s / c, 4)), { anchor: 'start', col: X.COL.x }); G.txt([bx, 260], 'sen/cos = ' + (Math.abs(c) < 1e-9 ? '—' : f(s / c, 4)), { anchor: 'start' });
      res.innerHTML = '<p class="mb-0">En el círculo de radio 1 la hipotenusa vale 1, así que ' + M(S + 'A') + ' es el cateto vertical y ' + M('\\cos A') + ' el horizontal. Por Pitágoras, ' + M(S + '^2A + \\cos^2A = 1^2') + ' para todo ángulo. ' + (a > 90 ? 'Fuera del primer cuadrante seno y coseno pueden ser negativos, pero sus cuadrados no.' : '') + '</p>'; Util.tex(res);
    }
    sl = X.sliders($('.ctl', raiz), [['A', 'Ángulo A (°)', 0, 360, 1, 40]], function (v) { if (an) an.stop(); draw(v.A); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(6000, function (t) { draw(Math.round(360 * t)); }); });
  }

  var DED = {
    p1: { l: S + '^2A + \\cos^2A = 1', v: function (a) { return [T.sen(a) ** 2 + T.cos(a) ** 2, 1]; }, s: [['Triángulo rectángulo', M(S + 'A = \\tfrac{a}{c},\\ \\cos A = \\tfrac{b}{c}')], ['Eleva al cuadrado y suma', M(S + '^2A + \\cos^2A = \\dfrac{a^2}{c^2} + \\dfrac{b^2}{c^2} = \\dfrac{a^2 + b^2}{c^2}')], ['Pitágoras', M('a^2 + b^2 = c^2 \\Rightarrow \\dfrac{c^2}{c^2} = 1')]] },
    p2: { l: '1 + \\tan^2A = \\sec^2A', v: function (a) { return [1 + T.tan(a) ** 2, 1 / T.cos(a) ** 2]; }, s: [['Parte de la pitagórica', M(S + '^2A + \\cos^2A = 1')], ['Divide todo entre cos² A (≠ 0)', M('\\dfrac{' + S + '^2A}{\\cos^2A} + \\dfrac{\\cos^2A}{\\cos^2A} = \\dfrac{1}{\\cos^2A}')], ['Cociente y recíproca', M('\\tan^2A + 1 = \\sec^2A')]] },
    p3: { l: '1 + \\cot^2A = \\csc^2A', v: function (a) { return [1 + 1 / T.tan(a) ** 2, 1 / T.sen(a) ** 2]; }, s: [['Parte de la pitagórica', M(S + '^2A + \\cos^2A = 1')], ['Divide todo entre sen² A (≠ 0)', M('\\dfrac{' + S + '^2A}{' + S + '^2A} + \\dfrac{\\cos^2A}{' + S + '^2A} = \\dfrac{1}{' + S + '^2A}')], ['Cociente y recíproca', M('1 + \\cot^2A = \\csc^2A')]] },
    q1: { l: '\\tan A = \\dfrac{' + S + 'A}{\\cos A}', v: function (a) { return [T.tan(a), T.sen(a) / T.cos(a)]; }, s: [['Definiciones', M(S + 'A = \\tfrac{a}{c},\\ \\cos A = \\tfrac{b}{c},\\ \\tan A = \\tfrac{a}{b}')], ['Divide', M('\\dfrac{' + S + 'A}{\\cos A} = \\dfrac{a/c}{b/c} = \\dfrac{a}{c}\\cdot\\dfrac{c}{b} = \\dfrac{a}{b}')], ['Concluye', M('= \\tan A')]] },
    q2: { l: '\\cot A = \\dfrac{\\cos A}{' + S + 'A}', v: function (a) { return [1 / T.tan(a), T.cos(a) / T.sen(a)]; }, s: [['Definiciones', M('\\cot A = \\tfrac{b}{a}')], ['Divide', M('\\dfrac{\\cos A}{' + S + 'A} = \\dfrac{b/c}{a/c} = \\dfrac{b}{a}')], ['Concluye', M('= \\cot A')]] },
    r1: { l: S + 'A = \\dfrac{1}{\\csc A}', v: function (a) { return [T.sen(a), 1 / (1 / T.sen(a))]; }, s: [['Definiciones', M(S + 'A = \\tfrac{a}{c},\\ \\csc A = \\tfrac{c}{a}')], ['Producto', M(S + 'A\\cdot\\csc A = \\tfrac{a}{c}\\cdot\\tfrac{c}{a} = 1')], ['Despeja', M(S + 'A = \\dfrac{1}{\\csc A}')]] },
    r2: { l: '\\cos A = \\dfrac{1}{\\sec A}', v: function (a) { return [T.cos(a), 1 / (1 / T.cos(a))]; }, s: [['Definiciones', M('\\cos A = \\tfrac{b}{c},\\ \\sec A = \\tfrac{c}{b}')], ['Producto', M('\\cos A\\cdot\\sec A = 1')], ['Despeja', M('\\cos A = \\dfrac{1}{\\sec A}')]] },
    r3: { l: '\\tan A = \\dfrac{1}{\\cot A}', v: function (a) { return [T.tan(a), 1 / (1 / T.tan(a))]; }, s: [['Definiciones', M('\\tan A = \\tfrac{a}{b},\\ \\cot A = \\tfrac{b}{a}')], ['Producto', M('\\tan A\\cdot\\cot A = 1')], ['Despeja', M('\\tan A = \\dfrac{1}{\\cot A}')]] }
  };
  function chk(v) { var a = X.num(v.A); if (a === null) return 'Escribe el ángulo en grados.'; if (a <= 0 || a >= 90) return 'Para trabajar en el triángulo rectángulo usa un ángulo agudo: 0° < A < 90°.'; return null; }
  function ejDed() {
    X.ejemplo({
      raiz: '#ej-ded', id: 'MAT3-U1-T04-EJ01', propuesta: { id: 'p2', A: '35' }, validar: chk,
      preparar: function (v) { return { d: DED[v.id], A: X.num(v.A) }; },
      resumen: function (o) { return MD(C('sol', o.d.l)); },
      pasos: function (o) { var r = o.d.v(o.A); return o.d.s.concat([['Comprobación con A = ' + f(o.A) + '°', 'Lado izquierdo ≈ ' + M(f(r[0], 6)) + ', lado derecho ≈ ' + M(f(r[1], 6)) + (Math.abs(r[0] - r[1]) < 1e-9 ? ' ✔' : '')]]); }
    });
  }

  var EQ = {
    e1: { l: '\\sec A - \\cos A = ' + S + 'A\\tan A', L: function (a) { return 1 / T.cos(a) - T.cos(a); }, R: function (a) { return T.sen(a) * T.tan(a); },
      s: [['Escribe en senos y cosenos', M('\\sec A - \\cos A = \\dfrac{1}{\\cos A} - \\cos A')], ['Común denominador', M('= \\dfrac{1 - \\cos^2A}{\\cos A}')], ['Pitagórica', M('= \\dfrac{' + S + '^2A}{\\cos A}')], ['Separa', M('= ' + S + 'A\\cdot\\dfrac{' + S + 'A}{\\cos A} = ' + S + 'A\\tan A')]] },
    e2: { l: '(1 - \\cos^2A)\\csc^2A = 1', L: function (a) { return (1 - T.cos(a) ** 2) / T.sen(a) ** 2; }, R: function () { return 1; }, s: [['Pitagórica', M('1 - \\cos^2A = ' + S + '^2A')], ['Recíproca', M(S + '^2A\\cdot\\dfrac{1}{' + S + '^2A} = 1')]] },
    e3: { l: '\\tan A + \\cot A = \\sec A\\csc A', L: function (a) { return T.tan(a) + 1 / T.tan(a); }, R: function (a) { return 1 / (T.cos(a) * T.sen(a)); },
      s: [['Cocientes', M('\\tan A + \\cot A = \\dfrac{' + S + 'A}{\\cos A} + \\dfrac{\\cos A}{' + S + 'A}')], ['Común denominador', M('= \\dfrac{' + S + '^2A + \\cos^2A}{' + S + 'A\\cos A}')], ['Pitagórica', M('= \\dfrac{1}{' + S + 'A\\cos A}')], ['Recíprocas', M('= \\sec A\\csc A')]] },
    e4: { l: '\\cos A\\tan A = ' + S + 'A', L: function (a) { return T.cos(a) * T.tan(a); }, R: function (a) { return T.sen(a); }, s: [['Cociente', M('\\cos A\\cdot\\dfrac{' + S + 'A}{\\cos A}')], ['Simplifica', M('= ' + S + 'A')]] },
    e5: { l: '(' + S + 'A + \\cos A)^2 = 1 + 2' + S + 'A\\cos A', L: function (a) { return (T.sen(a) + T.cos(a)) ** 2; }, R: function (a) { return 1 + 2 * T.sen(a) * T.cos(a); },
      s: [['Binomio al cuadrado', M('(' + S + 'A + \\cos A)^2 = ' + S + '^2A + 2' + S + 'A\\cos A + \\cos^2A')], ['Agrupa', M('= (' + S + '^2A + \\cos^2A) + 2' + S + 'A\\cos A')], ['Pitagórica', M('= 1 + 2' + S + 'A\\cos A')]] },
    e6: { l: '\\sec^2A - \\tan^2A = 1', L: function (a) { return 1 / T.cos(a) ** 2 - T.tan(a) ** 2; }, R: function () { return 1; }, s: [['Pitagórica', M('\\sec^2A = 1 + \\tan^2A')], ['Sustituye', M('(1 + \\tan^2A) - \\tan^2A = 1')]] },
    e7: { l: '\\dfrac{' + S + 'A}{1 - \\cos A} = \\dfrac{1 + \\cos A}{' + S + 'A}', L: function (a) { return T.sen(a) / (1 - T.cos(a)); }, R: function (a) { return (1 + T.cos(a)) / T.sen(a); },
      s: [['Multiplica por el conjugado', M('\\dfrac{' + S + 'A}{1 - \\cos A}\\cdot\\dfrac{1 + \\cos A}{1 + \\cos A} = \\dfrac{' + S + 'A(1 + \\cos A)}{1 - \\cos^2A}')], ['Pitagórica', M('= \\dfrac{' + S + 'A(1 + \\cos A)}{' + S + '^2A}')], ['Simplifica', M('= \\dfrac{1 + \\cos A}{' + S + 'A}')]] }
  };
  function ejEquiv() {
    X.ejemplo({
      raiz: '#ej-equiv', id: 'MAT3-U1-T04-EJ02', propuesta: { id: 'e1', A: '50' }, validar: chk,
      preparar: function (v) { return { e: EQ[v.id], A: X.num(v.A) }; },
      resumen: function (o) { return MD(o.e.l); },
      pasos: function (o) { var l = o.e.L(o.A), r = o.e.R(o.A); return [['Trabaja el lado izquierdo', 'Transformamos solo un lado hasta obtener el otro.']].concat(o.e.s, [['Comprobación numérica (A = ' + f(o.A) + '°)', M('\\text{izq} \\approx ' + f(l, 6) + ',\\quad \\text{der} \\approx ' + f(r, 6)) + (Math.abs(l - r) < 1e-9 ? ' ✔ (un ejemplo no demuestra; la demostración son los pasos anteriores)' : '')]]); }
    });
  }

  var gens = [
    function () { var t = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]); return { enun: 'Si ' + M(S + 'A = \\tfrac{' + t[0] + '}{' + t[2] + '}') + ' y ' + M('A') + ' es agudo, usa ' + M(S + '^2A + \\cos^2A = 1') + ' para hallar ' + M('\\cos A') + ' y luego ' + M('\\tan A') + '.', campos: [{ et: M('\\cos A'), v: X.Q.F(t[1], t[2]) }, { et: M('\\tan A'), v: X.Q.F(t[0], t[1]) }],
      resp: [['Pitagórica', M('\\cos A = \\sqrt{1 - \\tfrac{' + t[0] * t[0] + '}{' + t[2] * t[2] + '}} = \\sqrt{\\tfrac{' + t[1] * t[1] + '}{' + t[2] * t[2] + '}} = \\tfrac{' + t[1] + '}{' + t[2] + '}')], ['Cociente', M('\\tan A = \\dfrac{' + t[0] + '/' + t[2] + '}{' + t[1] + '/' + t[2] + '} = \\tfrac{' + t[0] + '}{' + t[1] + '}')]] }; },
    function () { var e = R.pick([['\\cos A\\tan A', M(S + 'A')], ['\\sec^2A - \\tan^2A', M('1')], ['(1 - ' + S + '^2A)\\sec^2A', M('1')], ['\\dfrac{\\tan A}{\\sec A}', M(S + 'A')], ['\\csc A\\,' + S + 'A', M('1')], ['\\cot A\\,' + S + 'A', M('\\cos A')]]);
      return X.opcion('Simplifica: ' + M(e[0]), e[1], [M(S + 'A'), M('\\cos A'), M('1'), M('\\tan A'), M('\\sec A')], [['Escribe en senos y cosenos', 'Al reescribir con ' + M(S) + ' y ' + M('\\cos') + ' y usar las identidades se obtiene ' + e[1] + '.']]); },
    function () { var k = R.pick([[2, 1], [3, 2], [5, 4], [4, 3]]); return { enun: 'Si ' + M('\\tan A = \\tfrac{' + k[0] + '}{' + k[1] + '}') + ' (A agudo), calcula ' + M('\\sec^2A') + ' con ' + M('1 + \\tan^2A = \\sec^2A') + '.', campos: [{ et: M('\\sec^2A'), v: X.Q.F(k[0] * k[0] + k[1] * k[1], k[1] * k[1]) }], resp: [['Pitagórica', M('\\sec^2A = 1 + \\tfrac{' + k[0] * k[0] + '}{' + k[1] * k[1] + '} = ' + X.Q.tex(X.Q.F(k[0] * k[0] + k[1] * k[1], k[1] * k[1])))]] }; },
    function () { return X.opcion('¿Cuál de estas igualdades <b>no</b> es una identidad?', M(S + '(2A) = 2' + S + 'A'), [M('1 + \\cot^2A = \\csc^2A'), M('\\tan A\\cot A = 1'), M('\\cos A = \\tfrac{1}{\\sec A}')], [['Contraejemplo', 'Con ' + M('A = 30^\\circ') + ': ' + M(S + '60^\\circ = \\tfrac{\\sqrt3}{2} \\neq 2\\cdot\\tfrac12 = 1') + '.']]); },
    function () { var a = R.int(10, 80); return { enun: 'Sin usar la tecla de coseno: si ' + M(S + 'A \\approx ' + f(T.sen(a), 4)) + ' (A agudo), estima ' + M('\\cos A') + ' a 3 decimales.', campos: [{ et: M('\\cos A'), v: T.cos(a), tol: 0.002 }], resp: [['Pitagórica', M('\\cos A = \\sqrt{1 - ' + f(T.sen(a), 4) + '^2} \\approx ' + C('sol', f(T.cos(a), 3)))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labCirc, ejDed, ejEquiv, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
