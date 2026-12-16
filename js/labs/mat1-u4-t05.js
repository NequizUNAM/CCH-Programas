/* LABORATORIOS · MAT1-U4-T05 (4.5 Métodos algebraicos) · Aprendizajes 5 y 6.
   El mismo sistema por igualación, sustitución o reducción (EJ, de la plantilla), problemas 2×2 (EJ), banco (PR, de la plantilla). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, R = X.R;

  function recomienda(s) {
    var uno = function (q) { return Math.abs(q[0]) === 1 && q[1] === 1; };
    if (uno(s.a1) || uno(s.b1) || uno(s.a2) || uno(s.b2)) return 'Hay un coeficiente 1 o −1: <b>sustitución</b> es cómoda.';
    return 'Coeficientes enteros sin unos: <b>reducción</b> suele ser la más corta.';
  }
  function ejMet() {
    X.ejemplo({
      raiz: '#ej-met', abc: function (v) { return X.sisABC(v.s); }, id: 'MAT1-U4-T05-EJ01', propuesta: { m: 'red', a1: '3', b1: '2', c1: '16', a2: '2', b2: '-1', c2: '6' },
      validar: function (v) {
        var e = X.validaSis(v); if (e) return e; var s = X.leeSis(v);
        if ([s.a1, s.b1, s.c1, s.a2, s.b2, s.c2].some(function (q) { return q[1] !== 1; })) return 'Para mostrar los métodos paso a paso usa coeficientes enteros (multiplica la ecuación por su denominador).';
        if (X.resuelveSis(s).tipo !== 'unica') return 'El sistema no tiene solución única (ver 4.3).';
        if (v.m === 'sus' && s.a1[0] === 0) return 'Para sustitución despejamos x de (1): a₁ no puede ser 0. Intercambia las ecuaciones o elige otro método.';
        if ((v.m === 'igu' || v.m === 'red') && (s.b1[0] === 0 || s.b2[0] === 0)) return 'Para este método se despeja o elimina y: b₁ y b₂ deben ser distintos de 0.';
        return null;
      },
      preparar: function (v) { var s = X.leeSis(v), S = { a1: s.a1[0], b1: s.b1[0], c1: s.c1[0], a2: s.a2[0], b2: s.b2[0], c2: s.c2[0] }; return { m: v.m, s: s, S: S, r: X.resuelveSis(s) }; },
      resumen: function (v) { return MD(X.sisTex(v.s)) + '<p class="mb-0 small">' + recomienda(v.s) + '</p>'; },
      pasos: function (v) { return X.sistema2Pasos(v.S, v.m); }
    });
  }

  var TIPOS = {
    pap: { et: ['Total de artículos', 'Precio cuaderno ($)', 'Precio pluma ($)', 'Total pagado ($)'], d: ['14', '18', '9', '189'] },
    mez: { et: ['Concentración A (%)', 'Concentración B (%)', 'Litros de mezcla', 'Concentración deseada (%)'], d: ['20', '50', '30', '30'] },
    lan: { et: ['Distancia (km)', 'Horas río abajo', 'Horas río arriba', '—'], d: ['60', '2', '3', '0'] }
  };
  function ejProb2() {
    var raiz = $('#ej-prob2'); if (!raiz) return; var sel = $('[name="tipo"]', raiz);
    function etq(t) { ['d1', 'd2', 'd3', 'd4'].forEach(function (k, i) { var lab = $('[name="' + k + '"]', raiz).parentNode; lab.firstChild.nodeValue = TIPOS[t].et[i]; lab.style.display = TIPOS[t].et[i] === '—' ? 'none' : ''; }); }
    sel.addEventListener('change', function () { ['d1', 'd2', 'd3', 'd4'].forEach(function (k, i) { $('[name="' + k + '"]', raiz).value = TIPOS[sel.value].d[i]; }); etq(sel.value); });
    X.ejemplo({
      raiz: raiz, id: 'MAT1-U4-T05-EJ02', propuesta: { tipo: 'pap', d1: '14', d2: '18', d3: '9', d4: '189' },
      validar: function (v) { etq(v.tipo); var d = ['d1', 'd2', 'd3', 'd4'].map(function (k) { return Q.parse(v[k]); }); if (d.some(function (q) { return !q; })) return 'Escribe números.';
        if (v.tipo === 'pap' && Q.eq(d[1], d[2])) return 'Los dos precios deben ser distintos.'; if (v.tipo === 'mez' && Q.eq(d[0], d[1])) return 'Las dos concentraciones deben ser distintas.'; if (v.tipo === 'lan' && (Q.val(d[1]) <= 0 || Q.val(d[2]) <= 0)) return 'Los tiempos deben ser positivos.'; return null; },
      preparar: function (v) { return { tipo: v.tipo, d: ['d1', 'd2', 'd3', 'd4'].map(function (k) { return Q.parse(v[k]); }) }; },
      pasos: function (v) {
        var d = v.d, t = Q.tex, P = [], s, r, nx, ny;
        if (v.tipo === 'pap') { s = { a1: Q.F(1), b1: Q.F(1), c1: d[0], a2: d[1], b2: d[2], c2: d[3] }; nx = 'cuadernos'; ny = 'plumas'; P.push(['Incógnitas', M('x') + ' = cuadernos, ' + M('y') + ' = plumas.']); P.push(['Dos condiciones', 'Total de artículos y total pagado:' + MD(X.sisTex(s))]); }
        else if (v.tipo === 'mez') { var c = function (q) { return Q.div(q, Q.F(100)); }; s = { a1: Q.F(1), b1: Q.F(1), c1: d[2], a2: c(d[0]), b2: c(d[1]), c2: Q.mul(c(d[3]), d[2]) }; nx = 'L de A'; ny = 'L de B'; P.push(['Incógnitas', M('x') + ' = litros al ' + t(d[0]) + ' %, ' + M('y') + ' = litros al ' + t(d[1]) + ' %.']); P.push(['Dos condiciones', 'Litros totales y cantidad de sustancia pura:' + MD(X.sisTex(s))]); }
        else { s = { a1: Q.F(1), b1: Q.F(1), c1: Q.div(d[0], d[1]), a2: Q.F(1), b2: Q.F(-1), c2: Q.div(d[0], d[2]) }; nx = 'km/h lancha'; ny = 'km/h corriente'; P.push(['Incógnitas', M('v') + ' = rapidez de la lancha en agua tranquila (x), ' + M('c') + ' = de la corriente (y).']); P.push(['Dos condiciones', 'A favor de la corriente las rapideces se suman; en contra se restan (rapidez = distancia ÷ tiempo):' + MD(X.sisTex(s))]); }
        r = X.resuelveSis(s);
        if (r.tipo !== 'unica') { P.push(['Conclusión', 'El sistema no tiene solución única: revisa los datos.']); return P; }
        var L = Q.neg(Q.div(s.a2, s.a1)), ny2 = Q.add(s.b2, Q.mul(L, s.b1)), nc2 = Q.add(s.c2, Q.mul(L, s.c1));
        P.push(['Reducción', 'Sumamos a (2) la (1) multiplicada por ' + M(t(L)) + ' para eliminar x:' + MD(t(ny2) + 'y = ' + t(nc2) + '\\;\\Rightarrow\\; y = ' + X.C('y', t(r.y)))]);
        P.push(['Sustitución en (1)', M('x = ' + t(s.c1) + ' - ' + Q.texp(r.y) + ' = ' + X.C('x', t(r.x)))]);
        var ok = Q.val(r.x) >= 0 && Q.val(r.y) >= 0;
        P.push(['Responder y comprobar', '<div class="tarjeta tarjeta--' + (ok ? 'ej' : 'alerta') + '">' + M(X.C('sol', t(r.x))) + ' ' + nx + ' y ' + M(X.C('sol', t(r.y))) + ' ' + ny + '. ' + (ok ? 'Cumplen las dos condiciones del enunciado.' : 'Un valor es negativo: los datos no son posibles en el contexto.') + '</div>']);
        return P;
      }
    });
  }

  var gens = [
    function () { var a1, b1, a2, b2; do { a1 = R.int(1, 5); b1 = R.pick([-3, -2, -1, 1, 2, 3, 4]); a2 = R.pick([-3, -2, -1, 1, 2, 3, 4]); b2 = R.int(1, 5); } while (a1 * b2 - a2 * b1 === 0);
      var x = R.int(-5, 6), y = R.int(-5, 6), S = { a1: a1, b1: b1, c1: a1 * x + b1 * y, a2: a2, b2: b2, c2: a2 * x + b2 * y }, m = R.pick(['red', 'sus', 'igu']), nm = { red: 'reducción (suma o resta)', sus: 'sustitución', igu: 'igualación' }[m];
      return { enun: 'Resuelve por <b>' + nm + '</b>: ' + MD('\\begin{cases} ' + X.terms([[a1, 'x'], [b1, 'y']]) + ' = ' + S.c1 + ' & (1)\\\\ ' + X.terms([[a2, 'x'], [b2, 'y']]) + ' = ' + S.c2 + ' & (2)\\end{cases}'), campos: [{ et: 'x', v: x }, { et: 'y', v: y }], resp: X.sistema2Pasos(S, m) }; },
    function () { var pa = R.pick([12, 15, 18, 20]), pb = R.pick([6, 8, 9, 10]), x = R.int(3, 15), y = R.int(3, 15);
      return { enun: 'En una papelería, ' + (x + y) + ' artículos entre cuadernos de $' + pa + ' y plumas de $' + pb + ' costaron $' + (pa * x + pb * y) + '. ¿Cuántos cuadernos y cuántas plumas?', campos: [{ et: 'Cuadernos', v: x }, { et: 'Plumas', v: y }],
        resp: [['Plantear', MD('\\begin{cases} x + y = ' + (x + y) + '\\\\ ' + pa + 'x + ' + pb + 'y = ' + (pa * x + pb * y) + '\\end{cases}')], ['Reducción', 'Multiplica (1) por ' + (-pb) + ' y suma: ' + M((pa - pb) + 'x = ' + (pa * x + pb * y - pb * (x + y))) + ' ⇒ ' + M('x = ' + x)], ['Sustituir', M('y = ' + (x + y) + ' - ' + x + ' = ' + y)]] }; },
    function () { var vc = R.pick([[15, 3, 2], [20, 4, 2], [12, 4, 1], [18, 2, 2], [25, 5, 2], [10, 2, 3]]), v = vc[0], c = vc[1], t1 = vc[2], D = (v + c) * t1, t2 = D / (v - c);
      return { enun: 'Una lancha recorre ' + D + ' km río abajo en ' + t1 + ' h y regresa la misma distancia río arriba en ' + X.fmt(t2, 2) + ' h. ¿Cuál es la rapidez de la lancha en agua tranquila y la de la corriente (km/h)?', campos: [{ et: 'v', v: v }, { et: 'c', v: c }],
        resp: [['Plantear', MD('\\begin{cases} v + c = ' + (v + c) + '\\\\ v - c = ' + (v - c) + '\\end{cases}')], ['Sumar', M('2v = ' + 2 * v + '\\Rightarrow v = ' + v) + '; ' + M('c = ' + (v + c) + ' - ' + v + ' = ' + c)]] }; },
    function () { return X.opcion('¿Qué método conviene para ' + M('\\begin{cases}y = 3x - 1\\\\ y = -2x + 9\\end{cases}') + '?', 'Igualación', ['Igualación', 'Reducción', 'Ninguno, no tiene solución'], [['Por qué', 'Ambas ecuaciones ya tienen y despejada: se igualan ' + M('3x - 1 = -2x + 9\\Rightarrow x = 2') + '.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [ejMet, ejProb2, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
    X.abcCtl('#ej-met', { a1: 'a', b1: 'b', c1: 'c', a2: 'a', b2: 'b', c2: 'c' }); /* regla 9.1 */
  });
})();
