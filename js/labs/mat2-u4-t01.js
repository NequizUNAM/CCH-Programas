/* LABORATORIOS · MAT2-U4-T01 (4.1 Congruencia de triángulos) · Aprendizajes 1, 2 y 3.
   Movimientos rígidos que enciman un triángulo en otro (animación), lectura de correspondencias (EJ),
   comparación de lados (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, V2 = X.V2;

  /* triángulo a partir de lados (a opuesto a A …): A en el origen, B sobre el eje */
  function triLados(a, b, c) { var x = (b * b - a * a + c * c) / (2 * c), y = Math.sqrt(Math.max(0, b * b - x * x)); return [[0, 0], [c, 0], [x, y]]; }

  function labRig() {
    var raiz = $('#lab-rig'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), an = null;
    var base = [[0, 0], [120, 0], [30, -80]], T = [440, 220], cfg;
    function nueva() { cfg = { ref: R.pick([true, false]), rot: R.pick([-150, -90, 60, 120, 170]), pos: [R.int(90, 200), R.int(110, 220)] }; }
    function ubica(t) {
      /* t: 0 = posición inicial; 1 = encima del objetivo. Fases: reflexión, rotación, traslación */
      var e1 = X.suave(Math.min(1, t * 3)), e2 = X.suave(Math.max(0, Math.min(1, t * 3 - 1))), e3 = X.suave(Math.max(0, Math.min(1, t * 3 - 2)));
      var sx = cfg.ref ? -1 + 2 * e1 : 1, ang = V2.rad(cfg.rot * (1 - e2)), c = V2.lerp(cfg.pos, T, e3);
      return base.map(function (p) { var q = [p[0] * sx, p[1]], r = [q[0] * Math.cos(ang) - q[1] * Math.sin(ang), q[0] * Math.sin(ang) + q[1] * Math.cos(ang)]; return [r[0] + c[0], r[1] + c[1]]; });
    }
    function draw(t) {
      var G = X.geo(svg, 640, 300), tg = base.map(function (p) { return [p[0] + T[0], p[1] + T[1]]; });
      G.poly(tg, { col: '#94a3b8', fill: 'rgba(148,163,184,.15)', dash: '6 4' }); ['D', 'E', 'F'].forEach(function (l, i) { G.pt(tg[i], l, { col: '#64748b', r: 3, dx: i === 0 ? -16 : 8 }); });
      var P = ubica(t); G.poly(P, { col: X.COL.x, fill: 'rgba(21,101,192,.25)' }); ['A', 'B', 'C'].forEach(function (l, i) { G.pt(P[i], l, { col: X.COL.x }); });
      G.marca(P[0], P[1], 1); G.marca(P[1], P[2], 2); G.marca(P[2], P[0], 3); G.marca(tg[0], tg[1], 1); G.marca(tg[1], tg[2], 2); G.marca(tg[2], tg[0], 3);
      var fase = t <= 0 ? 'Posición inicial.' : t < 1 / 3 ? (cfg.ref ? 'Reflexión (se voltea)…' : 'Sin reflexión…') : t < 2 / 3 ? 'Rotación…' : t < 1 ? 'Traslación…' : '¡Coinciden! △ABC ≅ △DEF.';
      res.innerHTML = '<p class="mb-0"><b>' + fase + '</b> Los movimientos rígidos no cambian longitudes ni ángulos; por eso las rayitas (lados iguales) siguen marcando las mismas parejas: ' + M('\\overline{AB}\\cong\\overline{DE},\\ \\overline{BC}\\cong\\overline{EF},\\ \\overline{CA}\\cong\\overline{FD}') + '.</p>'; Util.tex(res);
    }
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(4200, draw); });
    $('[data-accion="otra"]', raiz).addEventListener('click', function () { if (an) an.stop(); nueva(); draw(0); });
    nueva(); draw(0);
  }

  function ejCorr() {
    X.ejemplo({
      raiz: '#ej-corr', id: 'MAT2-U4-T01-EJ01', propuesta: { t1: 'ABC', t2: 'QPR' },
      validar: function (v) { var a = v.t1.trim().toUpperCase(), b = v.t2.trim().toUpperCase(); if (!/^[A-Z]{3}$/.test(a) || !/^[A-Z]{3}$/.test(b)) return 'Cada nombre debe tener exactamente tres letras (A–Z).'; if (new Set(a).size < 3 || new Set(b).size < 3) return '<b>Restricción:</b> un triángulo tiene tres vértices distintos.'; return null; },
      preparar: function (v) { return { a: v.t1.trim().toUpperCase().split(''), b: v.t2.trim().toUpperCase().split('') }; },
      resumen: function (o) { return MD(C('sol', '\\triangle ' + o.a.join('') + '\\cong\\triangle ' + o.b.join(''))); },
      pasos: function (o) { var a = o.a, b = o.b, s = function (p, q) { return '\\overline{' + p + q + '}'; };
        return [['Vértices (por posición)', M(a.map(function (x, i) { return x + '\\leftrightarrow ' + b[i]; }).join(',\\quad '))],
          ['Lados correspondientes', M(s(a[0], a[1]) + '\\cong ' + s(b[0], b[1]) + ',\\quad ' + s(a[1], a[2]) + '\\cong ' + s(b[1], b[2]) + ',\\quad ' + s(a[2], a[0]) + '\\cong ' + s(b[2], b[0]))],
          ['Ángulos correspondientes', M(a.map(function (x, i) { return '\\angle ' + x + '\\cong\\angle ' + b[i]; }).join(',\\quad '))],
          ['Para recordar', 'Seis igualdades (3 lados y 3 ángulos) se leen directamente del orden de las letras.']]; }
    });
  }

  function lista(s) { return s.split(';').map(function (t) { return X.parseNum(t.trim()); }); }
  function dibujaDos(svg, s1, s2) {
    var G = X.geo(svg, 640, 260), mx = Math.max.apply(null, s1.concat(s2)), sc = 200 / mx;
    [[s1, 40, X.COL.x], [s2, 360, X.COL.y]].forEach(function (z) { var o = z[0].slice().sort(function (p, q) { return p - q; }), P = triLados(o[0], o[1], o[2]).map(function (p) { return [z[1] + p[0] * sc, 220 - p[1] * sc]; });
      G.poly(P, { col: z[2], fill: z[2] === X.COL.x ? 'rgba(21,101,192,.15)' : 'rgba(46,125,50,.15)' }); G.cota(P[0], P[1], f(o[2]), { d: 16 }); G.cota(P[1], P[2], f(o[0]), { d: 16 }); G.cota(P[2], P[0], f(o[1]), { d: 16 }); });
  }
  function ejComp() {
    X.ejemplo({
      raiz: '#ej-comp', id: 'MAT2-U4-T01-EJ02', propuesta: { a: '5; 7; 9', b: '9; 5; 7' },
      validar: function (v) { var a = lista(v.a), b = lista(v.b); if (a.length !== 3 || b.length !== 3 || a.concat(b).some(function (z) { return z === null || z <= 0; })) return 'Escribe tres longitudes positivas para cada triángulo, separadas por punto y coma.';
        var bad = [a, b].some(function (s) { var o = s.slice().sort(function (p, q) { return p - q; }); return o[2] >= o[0] + o[1]; }); if (bad) return '<b>Restricción:</b> alguna terna no forma triángulo (desigualdad del triángulo).'; return null; },
      preparar: function (v) { var a = lista(v.a), b = lista(v.b), oa = a.slice().sort(function (p, q) { return p - q; }), ob = b.slice().sort(function (p, q) { return p - q; }); return { a: a, b: b, oa: oa, ob: ob, ok: oa.every(function (x, i) { return Math.abs(x - ob[i]) < 1e-9; }) }; },
      resumen: function (o) { return '<p class="mb-0 tarjeta tarjeta--' + (o.ok ? 'ej' : 'alerta') + '">' + (o.ok ? '✔ Son congruentes.' : '✘ No son congruentes.') + '</p>'; },
      pasos: function (o) { return [['Ordena los lados', M('(' + o.oa.map(f).join(',\\ ') + ')') + ' y ' + M('(' + o.ob.map(f).join(',\\ ') + ')')], ['Compara pareja por pareja', o.oa.map(function (x, i) { return M(f(x) + (Math.abs(x - o.ob[i]) < 1e-9 ? ' = ' : ' \\neq ') + f(o.ob[i])); }).join(', ')],
        ['Conclusión', o.ok ? 'Los tres lados correspondientes son iguales; por LLL (tema 4.2) también los ángulos: ' + M(C('sol', '\\text{congruentes}')) + '.' : 'Al menos una pareja de lados es distinta: no pueden encimarse. ' + M(C('res', '\\text{No congruentes}'))]]; },
      dibujar: function (o, i, raiz) { dibujaDos($('svg.mx-fig', raiz), o.a, o.b); }
    });
  }

  var gens = [
    function () { var T = R.pick([['PQR', 'XYZ'], ['ABC', 'EFD'], ['LMN', 'RTS'], ['ABC', 'CAB']]), k = R.int(0, 2), sides = [[0, 1], [1, 2], [2, 0]][k], a = T[0], b = T[1], ok = '\\overline{' + b[sides[0]] + b[sides[1]] + '}';
      return X.opcion('Si ' + M('\\triangle ' + a + '\\cong\\triangle ' + b) + ', ¿qué lado es congruente con ' + M('\\overline{' + a[sides[0]] + a[sides[1]] + '}') + '?', M(ok), [M('\\overline{' + b[0] + b[1] + '}'), M('\\overline{' + b[1] + b[2] + '}'), M('\\overline{' + b[2] + b[0] + '}')], [['Orden de las letras', M(a[sides[0]] + '\\leftrightarrow ' + b[sides[0]] + ',\\ ' + a[sides[1]] + '\\leftrightarrow ' + b[sides[1]])]]); },
    function () { var A = R.int(30, 80), B = R.int(30, 80); return { enun: M('\\triangle ABC\\cong\\triangle DEF') + ', ' + M('\\angle A = ' + A + '^\\circ') + ' y ' + M('\\angle B = ' + B + '^\\circ') + '. ¿Cuánto mide ' + M('\\angle F') + '?', campos: [{ et: '°', v: 180 - A - B }], resp: [['Correspondencia', M('\\angle F = \\angle C')], ['Suma 180°', M('180 - ' + A + ' - ' + B + ' = ' + C('sol', 180 - A - B))]] }; },
    function () { return X.opcion('¿Cuál de estos movimientos <b>no</b> conserva la congruencia?', 'Una ampliación al doble', ['Una ampliación al doble', 'Una traslación', 'Una rotación', 'Una reflexión'], [['Razón', 'Ampliar cambia el tamaño: produce una figura semejante, no congruente.']]); },
    function () { var s = R.pick([[3, 4, 5], [6, 6, 9], [5, 7, 8]]), t = s.slice().reverse(); return X.opcion('¿Son congruentes dos triángulos con lados ' + s.join(', ') + ' y ' + t.join(', ') + '?', 'Sí', ['Sí', 'No'], [['Ordena', 'Ambos ordenados dan ' + s.slice().sort(function (p, q) { return p - q; }).join(', ') + ': LLL.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labRig, ejCorr, ejComp, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
