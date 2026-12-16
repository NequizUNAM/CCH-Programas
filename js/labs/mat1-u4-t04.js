/* LABORATORIOS · MAT1-U4-T04 (4.4 Sistemas equivalentes de ecuaciones lineales) · Aprendizaje 4.
   Transformaciones con el punto solución fijo (SVG), sistema equivalente que elimina una incógnita (EJ), banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, $$ = X.$$, R = X.R;
  var INI = { a1: [1, 1], b1: [2, 1], c1: [8, 1], a2: [3, 1], b2: [-1, 1], c2: [3, 1] };
  var copia = function (s) { var o = {}; for (var k in s) o[k] = s[k].slice(); return o; };

  function labEquiv() {
    var raiz = $('#lab-equiv'); if (!raiz) return;
    var svg = $('svg.mx-fig', raiz), sis = $('[data-out="sis"]', raiz), hist = $('[data-out="hist"]', raiz), msg = $('.lab-msg', raiz), s = copia(INI), h = [], k = 2;
    function draw() {
      var r = X.resuelveSis(s); sis.innerHTML = MD(X.sisTex(s)); X.grafSis(svg, s, r);
      hist.innerHTML = h.map(function (t, i) { return '<li class="paso visible"><span class="paso__regla">Paso ' + (i + 1) + '</span><div>' + t + '</div></li>'; }).join('');
      if (r.tipo === 'unica') X.okMsg(msg, 'La solución sigue siendo ' + M(X.C('sol', '(' + Q.tex(r.x) + ',\\ ' + Q.tex(r.y) + ')')) + ': las rectas cambian, pero el punto común no se mueve.'); Util.tex(raiz);
    }
    function op(t) {
      var K = Q.F(k), e1 = ['a1', 'b1', 'c1'], e2 = ['a2', 'b2', 'c2'];
      if (t === 'm1' || t === 'm2') { (t === 'm1' ? e1 : e2).forEach(function (c) { s[c] = Q.mul(s[c], K); }); h.push('Multiplicar ' + (t === 'm1' ? 'E₁' : 'E₂') + ' por ' + M(String(k)) + ' (propiedad multiplicativa, ' + M('k\\neq0') + ').'); }
      else if (t === 's21') { e2.forEach(function (c, i) { s[c] = Q.add(s[c], Q.mul(K, s[e1[i]])); }); h.push('Sumar a E₂ el producto ' + M(k + '\\cdot E_1') + ' (propiedad aditiva).'); }
      else if (t === 's12') { e1.forEach(function (c, i) { s[c] = Q.add(s[c], Q.mul(K, s[e2[i]])); }); h.push('Sumar a E₁ el producto ' + M(k + '\\cdot E_2') + '.'); }
      else { e1.forEach(function (c, i) { var tmp = s[c]; s[c] = s[e2[i]]; s[e2[i]] = tmp; }); h.push('Intercambiar E₁ y E₂.'); }
      if (Object.keys(s).some(function (c) { return Math.abs(s[c][0]) > 1e6 || s[c][1] > 1e6; })) { s = copia(INI); h = []; X.aviso(msg, 'Los coeficientes crecieron demasiado; se reinició el sistema.'); }
      draw();
    }
    X.sliders($('.ctl', raiz), [['k', 'Número k', -4, 4, 1, 2]], function (o) { k = o.k || 1; });
    $$('[data-op]', raiz).forEach(function (b) { b.addEventListener('click', function () { if ($('.s-k', raiz).value === '0' && b.dataset.op.charAt(0) === 'm') { X.aviso(msg, '<b>Restricción:</b> multiplicar una ecuación por 0 la destruye (0 = 0) y se pierde información. Usa k ≠ 0.'); return; } op(b.dataset.op); }); });
    $('[data-accion="reset"]', raiz).addEventListener('click', function () { s = copia(INI); h = []; draw(); });
    draw();
  }

  function ejEquiv() {
    X.ejemplo({
      raiz: '#ej-equiv', abc: function (v) { return X.sisABC(v.s); }, id: 'MAT1-U4-T04-EJ01', propuesta: { a1: '1', b1: '2', c1: '8', a2: '3', b2: '-1', c2: '3' },
      validar: function (v) { var e = X.validaSis(v); if (e) return e; var s = X.leeSis(v); if (s.a1[0] === 0) return 'Para este ejemplo, el coeficiente de x en E₁ debe ser distinto de cero.'; if (X.resuelveSis(s).tipo !== 'unica') return 'Este sistema no tiene solución única; prueba otro (o revisa 4.3).'; return null; },
      preparar: function (v) {
        var s = X.leeSis(v), r = X.resuelveSis(s), k = Q.neg(Q.div(s.a2, s.a1)), n = { a1: s.a1, b1: s.b1, c1: s.c1, a2: Q.add(s.a2, Q.mul(k, s.a1)), b2: Q.add(s.b2, Q.mul(k, s.b1)), c2: Q.add(s.c2, Q.mul(k, s.c1)) };
        return { s: s, r: r, k: k, n: n };
      },
      resumen: function (v) { return MD(X.sisTex(v.s) + '\\;\\sim\\;' + X.sisTex(v.n)); },
      pasos: function (v) {
        var t = Q.tex, k = v.k, n = v.n, s = v.s, r = v.r, ev = function (a, b) { return Q.add(Q.mul(a, r.x), Q.mul(b, r.y)); };
        return [
          ['Elegir el múltiplo', 'Para eliminar x de E₂ se suma ' + M('k\\cdot E_1') + ' con ' + M('k = -\\tfrac{a_2}{a_1} = -\\tfrac{' + t(s.a2) + '}{' + t(s.a1) + '} = ' + X.C('par', t(k)))],
          ['E₂ ← E₂ + k·E₁', (function () { var l1 = X.ecSis(s.a1, s.b1, s.c1).split(' = ')[0], l2 = X.ecSis(s.a2, s.b2, s.c2).split(' = ')[0];
            return MD('\\left(' + l2 + '\\right) + ' + Q.texp(k) + '\\left(' + l1 + '\\right) = ' + t(s.c2) + ' + ' + Q.texp(k) + '\\left(' + t(s.c1) + '\\right)') + MD('\\Rightarrow\\; ' + X.ecSis(n.a2, n.b2, n.c2)); })()],
          ['Sistema equivalente', MD(X.sisTex(n)) + 'La segunda ecuación ya no tiene x.'],
          ['Misma solución', 'La solución del sistema original, ' + M('(' + t(r.x) + ',\\ ' + t(r.y) + ')') + ', cumple también el nuevo: ' + M(t(n.b2) + '\\left(' + t(r.y) + '\\right) = ' + t(ev(n.a2, n.b2))) + ' ✔'],
          ['Resolver', M('y = \\dfrac{' + t(n.c2) + '}{' + t(n.b2) + '} = ' + X.C('y', t(r.y))) + '; en E₁: ' + M(X.C('x', 'x = ' + t(r.x))) + '. Solución ' + M(X.C('sol', '(' + t(r.x) + ',\\ ' + t(r.y) + ')')) + '.']
        ];
      },
      dibujar: function (v, i, raiz) { var C = X.grafSis($('svg.mx-fig', raiz), v.s, v.r); if (i < 0 || i >= 2) { var V = Q.val; C.recta(V(v.n.a2), V(v.n.b2), V(v.n.c2), { col: '#2E7D32', dash: '7 5', w: 2.5 }); C.txt(C.o.x1, V(v.n.c2) / V(v.n.b2), 'E₂ nueva (horizontal)', { anchor: 'end', dy: -8, col: '#2E7D32' }); } }
    });
  }

  var gens = [
    function () { var a = R.int(1, 4), b = R.pick([1, 2, -1]), c = R.int(2, 12), k = R.pick([2, 3, -2]); var ok = M(k * a + 'x ' + (k * b < 0 ? '- ' + Math.abs(k * b) : '+ ' + k * b) + 'y = ' + k * c);
      return X.opcion('¿Cuál ecuación es equivalente a ' + M(X.terms([[a, 'x'], [b, 'y']]) + ' = ' + c) + '?', ok, [ok, M(k * a + 'x ' + (k * b < 0 ? '- ' + Math.abs(k * b) : '+ ' + k * b) + 'y = ' + c), M(a + 'x + ' + (b + k) + 'y = ' + (c + k)), M(k * a + 'x + ' + b + 'y = ' + k * c)], [['Propiedad multiplicativa', 'Se multiplican <b>todos</b> los términos de ambos miembros por ' + k + '.']]); },
    function () { return X.opcion('¿Qué operación <b>no</b> produce un sistema equivalente?', 'Multiplicar una ecuación por 0', ['Multiplicar una ecuación por 0', 'Multiplicar una ecuación por −3', 'Sumar a una ecuación el doble de la otra', 'Intercambiar las ecuaciones'], [['Razón', 'Al multiplicar por 0 queda 0 = 0 y se pierde una condición: el nuevo sistema tiene más soluciones.']]); },
    function () { var a1 = R.int(1, 3), a2 = a1 * R.pick([2, 3, -2]); return { enun: 'En ' + M('\\begin{cases}' + a1 + 'x + y = 5\\\\ ' + a2 + 'x - 2y = 1\\end{cases}') + ', ¿por qué número hay que multiplicar E₁ para que, al sumarla a E₂, se elimine la x?', campos: [{ et: 'k', v: -a2 / a1 }], resp: [['Opuestos', M(a2 + ' + k\\cdot ' + a1 + ' = 0\\Rightarrow k = ' + X.C('sol', X.vtex(-a2 / a1)))]] }; },
    function () { var x = R.int(-3, 4), y = R.int(-3, 4); return X.opcion('Si ' + M('(' + x + ',\\ ' + y + ')') + ' es solución de un sistema y se suma 3 veces la primera ecuación a la segunda, la solución del nuevo sistema es…', M('(' + x + ',\\ ' + y + ')'), [M('(' + x + ',\\ ' + y + ')'), M('(' + 3 * x + ',\\ ' + 3 * y + ')'), M('(' + (x + 3) + ',\\ ' + (y + 3) + ')'), 'No se puede saber'], [['Sistemas equivalentes', 'Tienen la misma solución.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labEquiv, ejEquiv, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
    X.abcCtl('#ej-equiv', { a1: 'a', b1: 'b', c1: 'c', a2: 'a', b2: 'b', c2: 'c' }); /* regla 9.1 */
  });
})();
