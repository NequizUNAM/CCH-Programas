/* LABORATORIOS · MAT1-U4-T03 (4.3 Sistemas consistentes e inconsistentes) · Aprendizaje 3.
   Rectas con deslizadores (SVG, de la plantilla), clasificación por cocientes y pendientes (EJ), banco (PR, de la plantilla). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, R = X.R;

  function labSis() {
    var raiz = $('#lab-sis'); if (!raiz) return;
    var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['m1', 'Pendiente de L₁', -3, 3, 0.5, 1], ['b1', 'Ordenada de L₁', -5, 5, 0.5, 1], ['m2', 'Pendiente de L₂', -3, 3, 0.5, -0.5], ['b2', 'Ordenada de L₂', -5, 5, 0.5, 4]], function (o) {
      var C = X.cart(svg, { W: 640, H: 340, x0: -7, x1: 7, y0: -6, y1: 8, step: 1, lstep: 2, lystep: 2 });
      C.plot(function (x) { return o.m1 * x + o.b1; }, { col: '#1565C0' }); C.plot(function (x) { return o.m2 * x + o.b2; }, { col: '#EF6C00', w: o.m1 === o.m2 && o.b1 === o.b2 ? 7 : 3, dash: o.m1 === o.m2 && o.b1 === o.b2 ? '2 9' : '' });
      var msg;
      if (o.m1 === o.m2 && o.b1 === o.b2) msg = '<b>Consistente indeterminado (dependiente):</b> las rectas coinciden; hay una infinidad de soluciones.';
      else if (o.m1 === o.m2) msg = '<b>Inconsistente:</b> rectas paralelas (misma pendiente, distinta ordenada); no hay solución.';
      else { var x = (o.b2 - o.b1) / (o.m1 - o.m2), y = o.m1 * x + o.b1; C.pt(x, y, { col: '#880E4F', r: 7, label: '(' + X.fmt(x, 2) + ', ' + X.fmt(y, 2) + ')' }); msg = '<b>Consistente determinado:</b> pendientes distintas, las rectas se cortan en un solo punto, ' + M('(' + X.vtex(x) + ',\\ ' + X.vtex(y) + ')') + '.'; }
      res.innerHTML = M('L_1: y = ' + X.terms([[o.m1, 'x'], [o.b1, '']])) + ' &nbsp; ' + M('L_2: y = ' + X.terms([[o.m2, 'x'], [o.b2, '']])) + '<br>' + msg; Util.tex(res);
    });
  }

  function ejClas() {
    X.ejemplo({
      raiz: '#ej-clas', abc: function (v) { return X.sisABC(v.s); }, id: 'MAT1-U4-T03-EJ01', propuesta: { a1: '2', b1: '-3', c1: '6', a2: '4', b2: '-6', c2: '5' },
      validar: X.validaSis, preparar: function (v) { var s = X.leeSis(v); return { s: s, r: X.resuelveSis(s) }; },
      resumen: function (v) { return MD(X.sisTex(v.s)); },
      pasos: function (v) {
        var s = v.s, r = v.r, t = Q.tex, cq = function (p, q) { return q[0] === 0 ? (p[0] === 0 ? '\\tfrac{0}{0}' : '\\infty') : t(Q.div(p, q)); };
        var m1 = s.b1[0] ? t(Q.neg(Q.div(s.a1, s.b1))) : '\\text{vertical}', m2 = s.b2[0] ? t(Q.neg(Q.div(s.a2, s.b2))) : '\\text{vertical}';
        var nom = { unica: ['Consistente determinado', 'una única solución', 'ej'], ninguna: ['Inconsistente', 'ninguna solución', 'alerta'], infinitas: ['Consistente indeterminado (dependiente)', 'una infinidad de soluciones', 'ej'] }[r.tipo];
        var P = [
          ['Cocientes de coeficientes', MD('\\dfrac{a_1}{a_2} = ' + cq(s.a1, s.a2) + ',\\qquad \\dfrac{b_1}{b_2} = ' + cq(s.b1, s.b2) + ',\\qquad \\dfrac{c_1}{c_2} = ' + cq(s.c1, s.c2))],
          ['Pendientes', M('m_1 = -\\tfrac{a_1}{b_1} = ' + m1) + ' y ' + M('m_2 = -\\tfrac{a_2}{b_2} = ' + m2) + '. ' + (r.tipo === 'unica' ? 'Son <b>distintas</b>: las rectas se cortan.' : 'Son <b>iguales</b>: las rectas son paralelas o coinciden.')],
          ['Criterio', r.tipo === 'unica' ? M('\\tfrac{a_1}{a_2}\\neq\\tfrac{b_1}{b_2}') + ' ⇒ una solución.' : r.tipo === 'ninguna' ? M('\\tfrac{a_1}{a_2}=\\tfrac{b_1}{b_2}\\neq\\tfrac{c_1}{c_2}') + ' ⇒ ninguna solución (paralelas distintas).' : M('\\tfrac{a_1}{a_2}=\\tfrac{b_1}{b_2}=\\tfrac{c_1}{c_2}') + ' ⇒ una ecuación es múltiplo de la otra: misma recta.'],
          ['Clasificación', '<div class="tarjeta tarjeta--' + nom[2] + '"><b>' + nom[0] + '</b>: ' + nom[1] + (r.tipo === 'unica' ? ', ' + M(X.C('sol', '(' + t(r.x) + ',\\ ' + t(r.y) + ')')) : '') + '.</div>']
        ];
        return P;
      },
      dibujar: function (v, i, raiz) { X.grafSis($('svg.mx-fig', raiz), v.s, v.r, { pt: i < 0 || i >= 3 }); }
    });
  }

  var gens = [1, 2, 3].map(function () { return function () {
    var t = R.int(0, 2), a1 = R.int(1, 5), b1 = R.pick([-3, -2, -1, 1, 2, 3]), c1 = R.int(-10, 10), k = R.pick([2, 3, -2]), a2, b2, c2, ans;
    if (t === 0) { a2 = k * a1; b2 = k * b1; c2 = k * c1; ans = 'Infinidad de soluciones (consistente indeterminado)'; }
    else if (t === 1) { a2 = k * a1; b2 = k * b1; c2 = k * c1 + R.pick([1, 2, 3, -1]); ans = 'Ninguna solución (inconsistente)'; }
    else { do { a2 = R.int(-4, 5); b2 = R.int(-4, 5); } while (a1 * b2 - a2 * b1 === 0 || !b2); c2 = R.int(-10, 10); ans = 'Una única solución (consistente determinado)'; }
    return X.opcion('¿Cuántas soluciones tiene el sistema? ' + MD('\\begin{cases} ' + X.terms([[a1, 'x'], [b1, 'y']]) + ' = ' + c1 + '\\\\ ' + X.terms([[a2, 'x'], [b2, 'y']]) + ' = ' + c2 + '\\end{cases}'), ans, ['Una única solución (consistente determinado)', 'Ninguna solución (inconsistente)', 'Infinidad de soluciones (consistente indeterminado)'],
      [['Pendientes', M('m_1 = ' + X.vtex(-a1 / b1)) + ', ' + M('m_2 = ' + X.vtex(-a2 / b2))], ['Compara', t === 2 ? 'Pendientes distintas: las rectas se cortan en un punto.' : t === 0 ? 'La segunda ecuación es la primera multiplicada por ' + k + ': son la misma recta.' : 'Coeficientes proporcionales (×' + k + ') pero el término independiente no: rectas paralelas distintas.']]);
  }; }).concat([
    function () { return X.opcion('Un sistema que representa datos <b>contradictorios</b> (dos condiciones imposibles a la vez) es…', 'Inconsistente', ['Inconsistente', 'Consistente determinado', 'Consistente indeterminado'], [['Interpretación', 'Rectas paralelas distintas: no hay punto común.']]); },
    function () { var k = R.pick([2, 3, 4]), c = R.int(2, 9); return { enun: '¿Qué valor debe tener ' + M('m') + ' para que ' + M('\\begin{cases}x + 2y = ' + c + '\\\\ ' + k + 'x + ' + 2 * k + 'y = m\\end{cases}') + ' tenga infinitas soluciones?', campos: [{ et: 'm', v: k * c }], resp: [['Proporcionalidad', 'La segunda ecuación debe ser la primera multiplicada por ' + k + ': ' + M('m = ' + k + '\\cdot ' + c + ' = ' + X.C('sol', String(k * c)))]] }; }
  ]);

  document.addEventListener('DOMContentLoaded', function () {
    [labSis, ejClas, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
    X.abcCtl('#ej-clas', { a1: 'a', b1: 'b', c1: 'c', a2: 'a', b2: 'b', c2: 'c' }); /* regla 9.1 */
  });
})();
