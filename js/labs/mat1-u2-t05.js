/* LABORATORIOS · MAT1-U2-T05 (2.5 Variación directamente proporcional) · Aprendizaje 4.
   ¿Es proporcional? (tablas aleatorias + gráfica), análisis de una tabla propia (EJ), valor faltante (EJ), banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, R = X.R;

  function clasifica(xs, ys) {
    var q = xs.map(function (x, i) { return x[0] === 0 ? null : Q.div(ys[i], x); }), cero = xs.some(function (x) { return x[0] === 0; });
    var qs = q.filter(Boolean), prop = qs.every(function (k) { return Q.eq(k, qs[0]); }) && (!cero || ys[xs.findIndex(function (x) { return x[0] === 0; })][0] === 0);
    var m = xs.slice(1).map(function (x, i) { return Q.div(Q.sub(ys[i + 1], ys[i]), Q.sub(x, xs[i])); }), lin = m.every(function (k) { return Q.eq(k, m[0]); });
    return { q: q, prop: prop, m: m, lin: lin, k: qs[0], b: lin ? Q.sub(ys[0], Q.mul(m[0], xs[0])) : null };
  }
  function grafica(svg, xs, ys, c) {
    var pts = xs.map(function (x, i) { return [Q.val(x), Q.val(ys[i])]; }), C = X.cartAuto(svg, pts);
    if (c.lin) { var a = Q.val(c.m[0]), b = Q.val(c.b); C.plot(function (x) { return a * x + b; }, { col: c.prop ? '#2E7D32' : '#EF6C00', w: 2, dash: c.prop ? '' : '6 4' }); }
    C.pt(0, 0, { col: '#1f2937', r: 4, label: 'origen', dy: 16 });
    pts.forEach(function (p) { C.pt(p[0], p[1], { col: '#1565C0' }); });
  }

  function labProp() {
    var raiz = $('#lab-prop'); if (!raiz) return;
    var tb = $('.tb', raiz), res = $('.mx-resumen', raiz), svg = $('svg.mx-fig', raiz), xs, ys;
    function gen() {
      var k = R.pick([1.5, 2, 2.5, 3, 4, 12, 0.5]), b = R.pick([0, 0, R.int(1, 6)]), sq = Math.random() < 0.2;
      xs = R.shuffle([1, 2, 3, 4, 5, 6, 8, 10]).slice(0, 4).sort(function (p, q) { return p - q; }).map(function (x) { return Q.F(x); });
      ys = xs.map(function (x) { var v = Q.val(x); return Q.parse(String(sq ? v * v : k * v + b)); });
      tb.innerHTML = X.htable(['x'].concat(xs.map(function (x) { return Q.str(x); })), [['y'].concat(ys.map(function (y) { return X.fmt(Q.val(y)); }))]); res.innerHTML = ''; X.clear(svg);
    }
    $('[data-accion="chk"]', raiz).addEventListener('click', function () {
      var c = clasifica(xs, ys);
      res.innerHTML = X.htable(['x'].concat(xs.map(Q.str)), [['y'].concat(ys.map(function (y) { return X.fmt(Q.val(y)); })), ['y / x'].concat(c.q.map(function (k) { return k ? X.fmt(Q.val(k), 3) : '—'; }))]) +
        (c.prop ? '<p class="mb-0 tarjeta tarjeta--ej">✔ El cociente es constante (' + X.fmt(Q.val(c.k), 3) + '): la variación es <b>directamente proporcional</b>, ' + M('y = ' + X.fmt(Q.val(c.k), 3) + 'x') + '. La recta pasa por el origen.</p>'
          : '<p class="mb-0 tarjeta tarjeta--alerta">✘ El cociente no es constante: <b>no</b> es directamente proporcional.' + (c.lin ? ' Pero Δy/Δx sí es constante: es lineal, ' + M('y = ' + X.fmt(Q.val(c.m[0]), 3) + 'x + ' + X.fmt(Q.val(c.b), 3)) + ' (no pasa por el origen).' : ' Tampoco es lineal: los incrementos de y no son constantes.') + '</p>');
      Util.tex(res); grafica(svg, xs, ys, c);
    });
    $('[data-accion="otra"]', raiz).addEventListener('click', gen); gen();
  }

  function lista(s) { return s.split(';').map(function (t) { return t.trim(); }).filter(Boolean); }
  function ejTabla() {
    X.ejemplo({
      raiz: '#ej-tabla', id: 'MAT1-U2-T05-EJ01', propuesta: { xs: '1; 2; 3; 5', ys: '24; 48; 72; 120' },
      validar: function (v) {
        var a = lista(v.xs), b = lista(v.ys); if (a.length < 3 || a.length > 6) return 'Escribe de 3 a 6 valores de x.'; if (a.length !== b.length) return 'Debe haber tantos valores de y como de x.';
        var q = a.concat(b).map(Q.parse); if (q.some(function (z) { return !z; })) return 'Todos los valores deben ser números.';
        var xs = a.map(Q.parse); for (var i = 0; i < xs.length; i++) for (var j = i + 1; j < xs.length; j++) if (Q.eq(xs[i], xs[j])) return 'No repitas valores de x.';
        return null;
      },
      preparar: function (v) { var xs = lista(v.xs).map(Q.parse), ys = lista(v.ys).map(Q.parse), o = xs.map(function (x, i) { return [x, ys[i]]; }).sort(function (p, q) { return Q.cmp(p[0], q[0]); }); xs = o.map(function (p) { return p[0]; }); ys = o.map(function (p) { return p[1]; }); return { xs: xs, ys: ys, c: clasifica(xs, ys) }; },
      pasos: function (v) {
        var c = v.c, S = [];
        S.push(['Cociente y / x', X.htable(['x'].concat(v.xs.map(function (x) { return M(Q.tex(x)); })), [['y'].concat(v.ys.map(function (y) { return M(Q.tex(y)); })), ['y / x'].concat(c.q.map(function (k) { return k ? M(Q.tex(k)) : M(X.C('res', '\\text{—}')); }))]) + (c.q.some(function (k) { return !k; }) ? '<small>Con x = 0 no se calcula y / x; para ser proporcional debe ser y = 0.</small>' : '')]);
        S.push(['¿Es constante?', c.prop ? 'Sí: todos valen ' + M(X.C('par', Q.tex(c.k))) + '.' : 'No: los cocientes cambian.']);
        S.push(['Razón de cambio Δy / Δx', c.m.map(function (m) { return M(Q.tex(m)); }).join(', ') + (c.lin ? ' → <b>constante</b>: es lineal.' : ' → <b>no</b> constante: no es lineal.')]);
        S.push(['Conclusión', '<div class="tarjeta tarjeta--' + (c.prop ? 'ej' : 'alerta') + '">' + (c.prop ? '<b>Directamente proporcional</b>: ' + M(X.C('sol', 'y = ' + Q.tex(c.k) + 'x')) + '. Si x se duplica, y se duplica; la recta pasa por el origen.' : c.lin ? '<b>Lineal, no proporcional</b>: ' + M(X.C('sol', 'y = ' + X.linTex({ a: c.m[0], b: c.b }))) + '; como ' + M('b = ' + Q.tex(c.b) + '\\neq 0') + ', no pasa por el origen.' : '<b>Ni proporcional ni lineal</b>: los puntos no están en una recta.') + '</div>']);
        return S;
      },
      dibujar: function (v, i, raiz) { grafica($('svg.mx-fig', raiz), v.xs, v.ys, i < 0 || i >= 2 ? v.c : { lin: false }); }
    });
  }
  function ejFalta() {
    X.ejemplo({
      raiz: '#ej-falta', id: 'MAT1-U2-T05-EJ02', propuesta: { x1: '3', y1: '105', x2: '8' },
      validar: function (v) { var a = Q.parse(v.x1), b = Q.parse(v.y1), c = Q.parse(v.x2); if (!a || !b || !c) return 'Escribe tres números.'; if (a[0] === 0) return '<b>Restricción:</b> x₁ no puede ser 0 (se divide entre x₁).'; return null; },
      preparar: function (v) { var x1 = Q.parse(v.x1), y1 = Q.parse(v.y1), x2 = Q.parse(v.x2), k = Q.div(y1, x1); return { x1: x1, y1: y1, x2: x2, k: k, y2: Q.mul(k, x2) }; },
      resumen: function (v) { return MD('y_2 = ' + X.C('sol', Q.tex(v.y2))); },
      pasos: function (v) {
        return [['Supuesto', 'La relación es <b>directamente proporcional</b> (por ejemplo, precio fijo por kilogramo).'],
          ['Constante k', MD('k = \\dfrac{y_1}{x_1} = \\dfrac{' + Q.tex(v.y1) + '}{' + Q.tex(v.x1) + '} = ' + X.C('par', Q.tex(v.k)))],
          ['Modelo', M('y = ' + Q.tex(v.k) + 'x')],
          ['Valor faltante', MD('y_2 = ' + Q.tex(v.k) + '\\left(' + Q.tex(v.x2) + '\\right) = ' + X.C('sol', Q.tex(v.y2)))],
          ['Comprobación (proporción)', M('\\dfrac{' + Q.tex(v.y1) + '}{' + Q.tex(v.x1) + '} = \\dfrac{' + Q.tex(v.y2) + '}{' + Q.tex(v.x2) + '}') + ' ✔ (es la «regla de tres»).']];
      }
    });
  }

  var gens = [
    function () { var k = R.pick([2, 3, 4, 2.5, 1.5, 6]), b = R.pick([0, 0, R.int(1, 5)]), xs = [1, 2, 4, 5], ys = xs.map(function (x) { return k * x + b; }), ans = b === 0 ? 'Sí, es directamente proporcional' : 'No, es lineal pero no proporcional';
      return X.opcion('¿La tabla corresponde a una variación directamente proporcional?' + X.htable(['x'].concat(xs), [['y'].concat(ys.map(function (y) { return X.fmt(y); }))]), ans, ['Sí, es directamente proporcional', 'No, es lineal pero no proporcional', 'No es lineal'],
        [['Cociente y/x', X.htable(['x'].concat(xs), [['y/x'].concat(xs.map(function (x, i) { return X.fmt(ys[i] / x, 3); }))])], ['Conclusión', b === 0 ? 'Cociente constante: ' + M('y = ' + X.fmt(k) + 'x') : 'El cociente cambia; ' + M('y = ' + X.fmt(k) + 'x + ' + b) + ' tiene b ≠ 0.']]); },
    function () { var p = R.pick([18, 22, 26, 32]), a = R.int(2, 5), c = R.int(6, 12); return { enun: a + ' kg de naranja cuestan $' + p * a + '. A precio fijo, ¿cuánto cuestan ' + c + ' kg?', campos: [{ et: '$', v: p * c }], resp: [['Constante', M('k = \\dfrac{' + p * a + '}{' + a + '} = ' + p) + ' $/kg'], ['Valor', M(p + '\\cdot ' + c + ' = ' + X.C('sol', String(p * c)))]] }; },
    function () { return X.opcion('¿Cuál gráfica corresponde a una variación directamente proporcional?', 'Una recta que pasa por el origen', ['Una recta que pasa por el origen', 'Una recta que corta al eje y en 5', 'Una curva que pasa por el origen', 'Una recta horizontal'], [['Criterio', 'y = kx: es una recta y cuando x = 0, y = 0.']]); },
    function () { var k = R.int(2, 9), x = R.int(2, 12); return { enun: 'Si ' + M('y') + ' es directamente proporcional a ' + M('x') + ' con constante ' + M('k = ' + k) + ', ¿cuánto vale ' + M('y') + ' cuando ' + M('x = ' + x) + '?', campos: [{ et: 'y', v: k * x }], resp: [['Modelo', M('y = ' + k + 'x = ' + k + '(' + x + ') = ' + X.C('sol', String(k * x)))]] }; },
    function () { var n = R.pick([4, 6]), m = R.pick([10, 15, 18]), t = R.pick([2, 3]); return { enun: 'Una receta para ' + n + ' personas lleva ' + t + ' tazas de arroz. ¿Cuántas tazas se necesitan para ' + m + ' personas?', campos: [{ et: 'Tazas', v: Q.F(t * m, n) }], resp: [['Constante', M('k = \\dfrac{' + t + '}{' + n + '} = ' + Q.tex(Q.F(t, n))) + ' taza por persona.'], ['Valor', M(Q.tex(Q.F(t, n)) + '\\cdot ' + m + ' = ' + X.C('sol', Q.tex(Q.F(t * m, n))) + '\\approx ' + X.fmt(t * m / n, 2))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labProp, ejTabla, ejFalta, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  });
})();
