/* LABORATORIOS · MAT2-U4-T06 (4.6 Semejanza de triángulos) · Aprendizaje 11.
   Triángulo movible y su copia escalada (lab), comprobación por definición con seis lados (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt;

  function labTri() {
    var raiz = $('#lab-tri'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), k = 1.5, T;
    X.sliders($('.ctl', raiz), [['k', 'Razón k', 0.5, 2, 0.1, 1.5]], function (v) { k = v.k; if (T) T.set(T.get()); });
    T = X.triDrag(svg, { pts: [[0.5, 0.5], [4.5, 0.5], [1.5, 3.5]], snap: 0.5, ventana: { x0: -0.5, x1: 15, y0: -0.5, y1: 8.2 }, draw: function (Cc, P) {
      var m = X.triMed(P), Q = P.map(function (p) { return [7 + k * (p[0] - P[0][0]), 0.5 + k * (p[1] - P[0][1])]; }), m2 = X.triMed(Q);
      Cc.poly(P, { col: X.COL.x, fill: 'rgba(21,101,192,.2)' }); Cc.poly(Q, { col: X.COL.sol, fill: 'rgba(136,14,79,.12)' });
      ["A'", "B'", "C'"].forEach(function (l, i) { Cc.txt(Q[i][0], Q[i][1], l, { dy: i < 2 ? 18 : -10, col: X.COL.sol }); });
      res.innerHTML = '<p class="mb-1">Ángulos: ' + M('\\angle A = \\angle A\' = ' + f(m.A, 1) + '^\\circ,\\ \\angle B = ' + f(m.B, 1) + '^\\circ,\\ \\angle C = ' + f(m.C, 1) + '^\\circ') + '</p><p class="mb-0">Cocientes: ' + M("\\dfrac{A'B'}{AB} = \\dfrac{" + f(m2.c, 2) + '}{' + f(m.c, 2) + '} = ' + f(m2.c / m.c, 2) + ",\\ \\dfrac{B'C'}{BC} = " + f(m2.a / m.a, 2) + ",\\ \\dfrac{C'A'}{CA} = " + f(m2.b / m.b, 2)) + ' → ' + M("\\triangle ABC\\sim\\triangle A'B'C'") + ' con ' + M('k = ' + f(k, 2)) + '.</p>'; Util.tex(res);
    } });
  }

  function lista(s) { return s.split(';').map(function (t) { return X.parseNum(t.trim()); }); }
  function ejDef() {
    X.ejemplo({
      raiz: '#ej-def', id: 'MAT2-U4-T06-EJ01', propuesta: { a: '4; 6; 8', b: '6; 9; 12' },
      validar: function (v) { var a = lista(v.a), b = lista(v.b); if (a.length !== 3 || b.length !== 3 || a.concat(b).some(function (z) { return z === null || z <= 0; })) return 'Escribe tres longitudes positivas por triángulo, separadas por punto y coma.'; if ([a, b].some(function (s) { var o = s.slice().sort(function (p, q) { return p - q; }); return o[2] >= o[0] + o[1]; })) return '<b>Restricción:</b> alguna terna no forma triángulo.'; return null; },
      preparar: function (v) { var a = lista(v.a).sort(function (p, q) { return p - q; }), b = lista(v.b).sort(function (p, q) { return p - q; }), k = b.map(function (x, i) { return x / a[i]; }); return { a: a, b: b, k: k, ok: Math.abs(k[0] - k[1]) < 1e-6 && Math.abs(k[1] - k[2]) < 1e-6 }; },
      resumen: function (o) { return '<p class="mb-0 tarjeta tarjeta--' + (o.ok ? 'ej' : 'alerta') + '">' + (o.ok ? '✔ Semejantes, k = ' + f(o.k[0], 4) : '✘ No son semejantes') + '</p>'; },
      pasos: function (o) { var ang = function (s) { var a = s[0], b = s[1], c = s[2]; return [Math.acos((b * b + c * c - a * a) / (2 * b * c)), Math.acos((a * a + c * c - b * b) / (2 * a * c))].map(function (r) { return r * 180 / Math.PI; }); }, A1 = ang(o.a), A2 = ang(o.b);
        return [['Ordena y empareja', M('(' + o.a.map(f).join(',\\ ') + ')\\leftrightarrow(' + o.b.map(f).join(',\\ ') + ')')], ['Cocientes de lados correspondientes', M(o.b.map(function (x, i) { return '\\dfrac{' + f(x) + '}{' + f(o.a[i]) + '} = ' + f(o.k[i], 4); }).join(',\\quad '))],
          ['¿Proporcionales?', o.ok ? 'Sí: los tres cocientes valen ' + M('k = ' + f(o.k[0], 4)) + '.' : 'No: los cocientes son distintos.'],
          ['Ángulos (por la ley de cosenos, para verificar)', 'Ángulos opuestos al lado menor: ' + M(f(A1[0], 2) + '^\\circ') + ' y ' + M(f(A2[0], 2) + '^\\circ') + '; al lado mediano: ' + M(f(A1[1], 2) + '^\\circ') + ' y ' + M(f(A2[1], 2) + '^\\circ') + '.'],
          ['Conclusión', o.ok ? 'Ángulos iguales y lados proporcionales: ' + M(C('sol', '\\text{semejantes}')) + '.' : M(C('res', '\\text{No son semejantes}')) + '.']]; },
      dibujar: function (o, i, raiz) { var G = X.geo($('svg.mx-fig', raiz), 640, 260), mx = Math.max.apply(null, o.a.concat(o.b)), s = 210 / mx;
        [[o.a, 30, X.COL.x, 'rgba(21,101,192,.18)'], [o.b, 340, X.COL.sol, 'rgba(136,14,79,.12)']].forEach(function (z) { var P = X.triLados(z[0][0], z[0][1], z[0][2]).map(function (p) { return [z[1] + p[0] * s, 235 - p[1] * s]; }); G.poly(P, { col: z[2], fill: z[3] }); G.cota(P[0], P[1], f(z[0][2]), { d: 16 }); G.cota(P[1], P[2], f(z[0][0]), { d: 16 }); G.cota(P[2], P[0], f(z[0][1]), { d: 16 }); }); }
    });
  }

  var gens = [
    function () { var a = [R.int(3, 6), R.int(6, 9), R.int(9, 12)], k = R.pick([2, 3, 1.5]); a.sort(function (p, q) { return p - q; }); if (a[2] >= a[0] + a[1]) a[2] = a[0] + a[1] - 1;
      return { enun: M('\\triangle ABC\\sim\\triangle DEF') + ' con lados ' + a.join(', ') + ' en ABC. Si el lado menor de DEF mide ' + a[0] * k + ', ¿cuánto mide su lado mayor?', campos: [{ et: 'Lado mayor', v: a[2] * k }], resp: [['Razón', M('k = \\tfrac{' + a[0] * k + '}{' + a[0] + '} = ' + k)], ['Lado mayor', M(a[2] + '\\cdot ' + k + ' = ' + C('sol', a[2] * k))]] }; },
    function () { var s = R.pick([[3, 4, 5], [5, 12, 13], [6, 7, 9]]), k = R.pick([2, 3]), ok = R.pick([true, false]), t = s.map(function (x) { return x * k; }); if (!ok) t[2] += 1;
      return X.opcion('¿Son semejantes los triángulos de lados ' + s.join(', ') + ' y ' + t.join(', ') + '?', ok ? 'Sí' : 'No', ['Sí', 'No'], [['Cocientes', t.map(function (x, i) { return f(x / s[i], 3); }).join(', ')]]); },
    function () { var A = R.int(30, 80), B = R.int(30, 80); return { enun: M('\\triangle ABC\\sim\\triangle PQR') + ', ' + M('\\angle A = ' + A + '^\\circ') + ', ' + M('\\angle B = ' + B + '^\\circ') + '. ¿Cuánto mide ' + M('\\angle R') + '?', campos: [{ et: '°', v: 180 - A - B }], resp: [['Correspondencia', M('\\angle R = \\angle C = 180 - ' + A + ' - ' + B + ' = ' + C('sol', 180 - A - B))]] }; },
    function () { var x = R.pick([4, 6, 8]), y = R.pick([6, 9, 12]), z = R.pick([2, 3]); return { enun: 'En triángulos semejantes, ' + M('\\tfrac{x}{' + x + '} = \\tfrac{' + y * z + '}{' + y + '}') + '. ¿Cuánto vale x?', campos: [{ et: 'x', v: x * z }], resp: [['Proporción', M('x = ' + x + '\\cdot\\tfrac{' + y * z + '}{' + y + '} = ' + C('sol', x * z))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labTri, ejDef, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
