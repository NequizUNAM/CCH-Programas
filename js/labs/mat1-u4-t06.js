/* LABORATORIOS · MAT1-U4-T06 (4.6 Sistemas de ecuaciones lineales 3×3) · Aprendizaje 7.
   Eliminación paso a paso con fracciones exactas (EJ), problema de la cafetería (EJ), banco (PR, de la plantilla). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, R = X.R, V = ['x', 'y', 'z'];

  function ec3(r) { var t = ''; r.slice(0, 3).forEach(function (k, j) { if (k[0] === 0) return; var abs = Q.tex([Math.abs(k[0]), k[1]]); abs = abs === '1' ? '' : abs; t += t ? (k[0] < 0 ? ' - ' : ' + ') + abs + V[j] : (k[0] < 0 ? '-' : '') + abs + V[j]; }); return (t || '0') + ' = ' + Q.tex(r[3]); }
  function sis3(A, et) { return '\\begin{cases}' + A.map(function (r, i) { return ec3(r) + ' & (' + (et ? et[i] : i + 1) + ')'; }).join('\\\\ ') + '\\end{cases}'; }
  function det3(A) { var a = function (i, j) { return A[i][j]; }, m = Q.mul, s = Q.sub, ad = Q.add;
    return s(ad(m(a(0, 0), s(m(a(1, 1), a(2, 2)), m(a(1, 2), a(2, 1)))), m(a(0, 2), s(m(a(1, 0), a(2, 1)), m(a(1, 1), a(2, 0))))), m(a(0, 1), s(m(a(1, 0), a(2, 2)), m(a(1, 2), a(2, 0))))); }
  /* combina fila i con fila p para eliminar la columna c: Ri ← Ri − (Ri[c]/Rp[c])·Rp */
  function elimina(Ri, Rp, c) { var k = Q.div(Ri[c], Rp[c]); return { k: k, r: Ri.map(function (q, j) { return Q.sub(q, Q.mul(k, Rp[j])); }) }; }

  function resolver3(A) {
    var P = [], D = det3(A);
    if (D[0] === 0) return { unica: false, P: [['Determinante', 'Los coeficientes forman un sistema sin solución única (determinante 0): las ecuaciones son dependientes o incompatibles.']] };
    var ord = [0, 1, 2]; if (A[0][0][0] === 0) ord = A[1][0][0] !== 0 ? [1, 0, 2] : [2, 1, 0];
    var B = ord.map(function (i) { return A[i]; });
    if (ord[0] !== 0) P.push(['Reordenar', 'Se intercambian ecuaciones para que la primera tenga x:' + MD(sis3(B))]);
    var e2 = elimina(B[1], B[0], 0), e3 = elimina(B[2], B[0], 0), S2 = [e2.r, e3.r];
    P.push(['Eliminar x', 'Con (1) se elimina x de (2) y de (3): ' + M('(2) - ' + Q.texp(e2.k) + '\\cdot(1)') + ' y ' + M('(3) - ' + Q.texp(e3.k) + '\\cdot(1)') + ':' + MD(sis3(S2, [4, 5]))]);
    var p2 = S2[0][1][0] !== 0 ? 0 : 1, q2 = 1 - p2;
    if (S2[p2][1][0] === 0) return { unica: false, P: P.concat([['Conclusión', 'No se puede continuar: el sistema no tiene solución única.']]) };
    var e5 = elimina(S2[q2], S2[p2], 1), z = Q.div(e5.r[3], e5.r[2]);
    P.push(['Eliminar y (sistema 2×2)', 'Con (' + (p2 + 4) + ') se elimina y de (' + (q2 + 4) + '):' + MD(ec3(e5.r)) + MD('z = \\dfrac{' + Q.tex(e5.r[3]) + '}{' + Q.tex(e5.r[2]) + '} = ' + X.C('sol', Q.tex(z)))]);
    var R2 = S2[p2], y = Q.div(Q.sub(R2[3], Q.mul(R2[2], z)), R2[1]);
    P.push(['Sustituir z en (' + (p2 + 4) + ')', MD(Q.tex(R2[1]) + 'y ' + (R2[2][0] < 0 ? '- ' : '+ ') + Q.tex([Math.abs(R2[2][0]), R2[2][1]]) + '\\left(' + Q.tex(z) + '\\right) = ' + Q.tex(R2[3]) + '\\;\\Rightarrow\\; y = ' + X.C('sol', Q.tex(y)))]);
    var R1 = B[0], x = Q.div(Q.sub(Q.sub(R1[3], Q.mul(R1[1], y)), Q.mul(R1[2], z)), R1[0]);
    P.push(['Sustituir y, z en (1)', MD('x = \\dfrac{' + Q.tex(R1[3]) + ' - ' + Q.texp(R1[1]) + '\\left(' + Q.tex(y) + '\\right) - ' + Q.texp(R1[2]) + '\\left(' + Q.tex(z) + '\\right)}{' + Q.tex(R1[0]) + '} = ' + X.C('sol', Q.tex(x)))]);
    var s = [x, y, z], ok = A.every(function (r) { return Q.eq(Q.add(Q.add(Q.mul(r[0], x), Q.mul(r[1], y)), Q.mul(r[2], z)), r[3]); });
    P.push(['Comprobación', A.map(function (r, i) { return '(' + (i + 1) + '): ' + M(Q.tex(Q.add(Q.add(Q.mul(r[0], x), Q.mul(r[1], y)), Q.mul(r[2], z))) + ' = ' + Q.tex(r[3])) + ' ' + (ok ? '✔' : '✘'); }).join(' · ') + ' — solución ' + M(X.C('sol', '(' + s.map(function (q) { return Q.tex(q); }).join(',\\ ') + ')'))]);
    return { unica: true, P: P, s: s };
  }

  function ej3x3() {
    var K = ['a', 'b', 'c', 'd'];
    X.ejemplo({
      raiz: '#ej-3x3', id: 'MAT1-U4-T06-EJ01', propuesta: { a1: '1', b1: '1', c1: '1', d1: '6', a2: '2', b2: '-1', c2: '1', d2: '3', a3: '1', b3: '2', c3: '-1', d3: '2' },
      validar: function (v) { for (var i = 1; i <= 3; i++) for (var j = 0; j < 4; j++) if (!Q.parse(v[K[j] + i])) return 'Escribe los doce coeficientes como números.'; return null; },
      preparar: function (v) { var A = [1, 2, 3].map(function (i) { return K.map(function (k) { return Q.parse(v[k + i]); }); }); var o = resolver3(A); o.A = A; return o; },
      resumen: function (v) { return MD(sis3(v.A) + (v.unica ? '\\;\\Rightarrow\\;(x,y,z) = ' + X.C('sol', '(' + v.s.map(function (q) { return Q.tex(q); }).join(',\\ ') + ')') : '')); },
      pasos: function (v) { return [['Sistema', MD(sis3(v.A))]].concat(v.P); }
    });
  }

  function ejP3() {
    X.ejemplo({
      raiz: '#ej-p3', id: 'MAT1-U4-T06-EJ02', propuesta: { n: '20', pa: '10', pb: '18', pc: '30', t: '384', dif: '6' },
      validar: function (v) { var d = ['n', 'pa', 'pb', 'pc', 't', 'dif'].map(function (k) { return Q.parse(v[k]); }); if (d.some(function (q) { return !q; })) return 'Escribe seis números.'; return null; },
      preparar: function (v) {
        var q = function (k) { return Q.parse(v[k]); }, A = [[Q.F(1), Q.F(1), Q.F(1), q('n')], [q('pa'), q('pb'), q('pc'), q('t')], [Q.F(1), Q.F(-1), Q.F(1), q('dif')]], o = resolver3(A); o.A = A; return o;
      },
      pasos: function (v) {
        var P = [['Incógnitas', M('x') + ' = aguas, ' + M('y') + ' = cafés, ' + M('z') + ' = licuados.'], ['Tres condiciones', 'Total de bebidas, total recaudado y la diferencia indicada:' + MD(sis3(v.A))]].concat(v.P);
        if (v.unica) { var ok = v.s.every(function (q) { return q[1] === 1 && q[0] >= 0; }); P.push(['Interpretar', '<div class="tarjeta tarjeta--' + (ok ? 'ej' : 'alerta') + '">' + (ok ? 'Se vendieron ' + v.s.map(function (q, i) { return Q.tex(q) + ' ' + ['aguas', 'cafés', 'licuados'][i]; }).join(', ') + '.' : 'Algún valor no es un entero no negativo: los datos no corresponden a una venta posible.') + '</div>']); }
        return P;
      }
    });
  }

  var gens = [
    function () { var A, s; do { A = [0, 1, 2].map(function () { return [R.int(-3, 4), R.int(-3, 4), R.int(-3, 4)]; }); } while (A[0][0] === 0 || A.some(function (r) { return r.filter(Boolean).length < 2; }) || det3(A.map(function (r) { return r.map(function (k) { return Q.F(k); }).concat([Q.F(0)]); }))[0] === 0);
      s = [R.int(-4, 5), R.int(-4, 5), R.int(-4, 5)]; var B = A.map(function (r) { return r.map(function (k) { return Q.F(k); }).concat([Q.F(r[0] * s[0] + r[1] * s[1] + r[2] * s[2])]); }), o = resolver3(B);
      return { enun: 'Resuelve el sistema ' + MD(sis3(B)), campos: [{ et: 'x', v: s[0] }, { et: 'y', v: s[1] }, { et: 'z', v: s[2] }], resp: o.P }; },
    function () { var a = R.int(2, 9), b = R.int(2, 9), c = R.int(2, 9), pa = R.pick([8, 10, 12]), pb = R.pick([15, 18, 20]), pc = R.pick([25, 30, 35]), D = a + c - b, N = a + b + c, T = pa * a + pb * b + pc * c;
      return { enun: 'Una cafetería vendió ' + N + ' bebidas entre aguas ($' + pa + '), cafés ($' + pb + ') y licuados ($' + pc + ') y recaudó $' + T + '. ' + (D >= 0 ? 'Se vendieron ' + D + ' bebidas más entre aguas y licuados que cafés.' : 'Se vendieron ' + (-D) + ' cafés más que aguas y licuados juntos.') + ' ¿Cuántas de cada tipo?', campos: [{ et: 'Aguas', v: a }, { et: 'Cafés', v: b }, { et: 'Licuados', v: c }],
        resp: [['Plantear', MD('\\begin{cases} x + y + z = ' + N + '\\\\ ' + pa + 'x + ' + pb + 'y + ' + pc + 'z = ' + T + '\\\\ x - y + z = ' + D + '\\end{cases}')], ['Restar (1) − (3)', M('2y = ' + (N - D) + '\\Rightarrow y = ' + b)], ['Queda un 2×2', MD('\\begin{cases} x + z = ' + (a + c) + '\\\\ ' + pa + 'x + ' + pc + 'z = ' + (pa * a + pc * c) + '\\end{cases}') + '⇒ ' + M('z = ' + c) + ', ' + M('x = ' + a)]] }; },
    function () { var x = R.int(-3, 4), y = R.int(-3, 4), z = R.int(-3, 4), ok = R.int(0, 1), zz = ok ? z : z + 1;
      return X.opcion('¿El triple ' + M('(' + x + ',\\ ' + y + ',\\ ' + zz + ')') + ' es solución de ' + M('\\begin{cases}x + y + z = ' + (x + y + z) + '\\\\ x - y + 2z = ' + (x - y + 2 * z) + '\\\\ 2x + y - z = ' + (2 * x + y - z) + '\\end{cases}') + '?', ok ? 'Sí' : 'No', ['Sí', 'No'], [['Sustituir', 'Debe cumplir <b>las tres</b> ecuaciones; ' + (ok ? 'las tres resultan verdaderas.' : 'al menos una resulta falsa (por ejemplo la primera da ' + (x + y + zz) + ' en lugar de ' + (x + y + z) + ').')]]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [ej3x3, ejP3, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  });
})();
