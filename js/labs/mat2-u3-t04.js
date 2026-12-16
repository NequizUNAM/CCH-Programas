/* LABORATORIOS · MAT2-U3-T04 (3.4 Ángulos: clasificación) · Aprendizaje 4.
   Semirrecta que gira (animación), dos rectas secantes (lab), clasificación y relaciones de un ángulo (EJ),
   ángulos con expresiones algebraicas (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, V2 = X.V2;
  function clase(a) { return a <= 0 ? 'nulo' : a < 90 ? 'agudo' : a === 90 ? 'recto' : a < 180 ? 'obtuso' : a === 180 ? 'llano' : a < 360 ? 'cóncavo (entrante)' : 'perigonal'; }
  function sector(G, O, r, deg0, deg1, col, op) { var a1 = -V2.rad(deg0), a2 = -V2.rad(deg1), big = Math.abs(deg1 - deg0) > 180 ? 1 : 0;
    var p1 = [O[0] + r * Math.cos(a1), O[1] + r * Math.sin(a1)], p2 = [O[0] + r * Math.cos(a2), O[1] + r * Math.sin(a2)];
    return G.path('M' + O[0] + ',' + O[1] + 'L' + p1[0] + ',' + p1[1] + 'A' + r + ',' + r + ' 0 ' + big + ' 0 ' + p2[0] + ',' + p2[1] + 'Z', { col: col, w: 1.5, fill: col }).setAttribute('fill-opacity', op == null ? 0.25 : op); }

  function labGiro() {
    var raiz = $('#lab-giro'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), a = 60, an = null;
    function draw() {
      var G = X.geo(svg, 640, 300), O = [320, 160], L = 130; if (a > 0.5) sector(G, O, 50, 0, Math.min(a, 359.9), a === 90 ? X.COL.sol : X.COL.par);
      G.seg(O, [O[0] + L, O[1]], { w: 3 }); G.seg(O, [O[0] + L * Math.cos(-V2.rad(a)), O[1] + L * Math.sin(-V2.rad(a))], { w: 3, col: X.COL.x });
      if (Math.abs(a - 90) < 0.01) G.recto(O, [O[0] + 10, O[1]], [O[0], O[1] - 10], { s: 16 });
      G.pt(O, 'O', { dy: 20 }); G.txt([O[0] + 72 * Math.cos(-V2.rad(a / 2)), O[1] + 72 * Math.sin(-V2.rad(a / 2)) + 5], f(a, 1) + '°', { col: X.COL.par });
      G.txt([320, 290], 'Ángulo ' + clase(Math.round(a * 10) / 10), { size: 18, col: '#002663' });
      res.innerHTML = '<p class="mb-0">' + M('\\alpha = ' + f(a, 1) + '^\\circ') + ': ángulo <b>' + clase(Math.round(a * 10) / 10) + '</b>. ' + (a < 90 ? 'Su complemento mide ' + M(f(90 - a, 1) + '^\\circ') + ' y ' : '') + (a < 180 ? 'su suplemento ' + M(f(180 - a, 1) + '^\\circ') + '. ' : '') + 'Su conjugado (lo que falta para 360°) mide ' + M(f(360 - a, 1) + '^\\circ') + '.</p>'; Util.tex(res);
    }
    var sl = X.sliders($('.ctl', raiz), [['a', 'α (grados)', 0, 360, 1, 60]], function (v) { if (an) an.stop(); a = v.a; draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); var paradas = [45, 90, 135, 180, 270, 360], k = 0; an = X.anima(7000, function (t) { var x = 360 * t; paradas.forEach(function (p) { if (Math.abs(x - p) < 4) x = p; }); a = x; draw(); }); });
    $('[data-accion="reset"]', raiz).addEventListener('click', function () { if (an) an.stop(); a = 0; draw(); });
  }

  function labAng() {
    var raiz = $('#lab-ang'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['t', 'Ángulo α (°)', 5, 175, 1, 60]], function (v) {
      var G = X.geo(svg, 640, 280), O = [320, 140], r = 210, t = v.t, a = V2.rad(t);
      sector(G, O, 46, 0, t, X.COL.x); sector(G, O, 46, 180, 180 + t, X.COL.x); sector(G, O, 36, t, 180, X.COL.par); sector(G, O, 36, 180 + t, 360, X.COL.par);
      G.seg([O[0] - r, O[1]], [O[0] + r, O[1]], { w: 2.5 }); G.seg([O[0] - r * Math.cos(a), O[1] + r * Math.sin(a)], [O[0] + r * Math.cos(a), O[1] - r * Math.sin(a)], { w: 2.5, col: X.COL.y });
      var lab = function (deg, rr, s, col) { G.txt([O[0] + rr * Math.cos(-V2.rad(deg)), O[1] + rr * Math.sin(-V2.rad(deg)) + 5], s, { col: col }); };
      lab(t / 2, 70, 'α = ' + t + '°', X.COL.x); lab(180 + t / 2, 70, 'α = ' + t + '°', X.COL.x); lab((t + 180) / 2, 64, 'β = ' + (180 - t) + '°', X.COL.par); lab((180 + t + 360) / 2, 64, 'β = ' + (180 - t) + '°', X.COL.par);
      res.innerHTML = '<p class="mb-0">α es <b>' + clase(t) + '</b>. α y β son <b>adyacentes</b> y <b>suplementarios</b> (' + M(t + '^\\circ + ' + (180 - t) + '^\\circ = 180^\\circ') + '). Los dos α son <b>opuestos por el vértice</b>, iguales; lo mismo los dos β. ' + (t === 90 ? 'Las rectas son <b>perpendiculares</b>.' : '') + '</p>'; Util.tex(res);
    });
  }

  function ejAng() {
    X.ejemplo({
      raiz: '#ej-ang', id: 'MAT2-U3-T04-EJ01', propuesta: { a: '35' },
      validar: function (v) { var a = X.parseNum(v.a); if (a === null) return 'Escribe una medida en grados.'; if (a <= 0 || a > 360) return '<b>Restricción:</b> usa una medida mayor que 0° y hasta 360°.'; return null; },
      preparar: function (v) { return { a: X.parseNum(v.a) }; },
      resumen: function (o) { return '<p class="mb-0">Ángulo <b>' + clase(o.a) + '</b></p>'; },
      pasos: function (o) { var a = o.a, S = [['Clasificación por su medida', M(f(a, 3) + '^\\circ') + ' → <b>' + clase(a) + '</b>.']];
        S.push(['Complemento (suman 90°)', a < 90 ? M('90^\\circ - ' + f(a, 3) + '^\\circ = ' + C('sol', f(90 - a, 3) + '^\\circ')) : 'No tiene: solo los ángulos agudos tienen complemento.']);
        S.push(['Suplemento (suman 180°)', a < 180 ? M('180^\\circ - ' + f(a, 3) + '^\\circ = ' + C('sol', f(180 - a, 3) + '^\\circ')) : 'No tiene: debe ser menor que 180°.']);
        S.push(['Conjugado (suman 360°)', M('360^\\circ - ' + f(a, 3) + '^\\circ = ' + C('sol', f(360 - a, 3) + '^\\circ'))]);
        if (a < 90) S.push(['Relación', 'El suplemento excede al complemento en ' + M('90^\\circ') + ': ' + M(f(180 - a, 3) + ' - ' + f(90 - a, 3) + ' = 90') + '.']);
        return S; },
      dibujar: function (o, i, raiz) { var G = X.geo($('svg.mx-fig', raiz), 640, 260), O = [320, 200], L = 140, a = o.a;
        G.seg([O[0] - L - 40, O[1]], [O[0] + L + 40, O[1]], { w: 1.5, col: '#94a3b8' });
        if ((i < 0 || i >= 2) && a < 90) { sector(G, O, 70, a, 90, X.COL.y, 0.18); G.seg(O, [O[0], O[1] - L], { w: 1.6, dash: '5 4', col: X.COL.y }); }
        if ((i < 0 || i >= 3) && a < 180) sector(G, O, 50, a, 180, X.COL.par, 0.18);
        sector(G, O, 34, 0, Math.min(a, 359.9), X.COL.x, 0.35); G.seg(O, [O[0] + L, O[1]], { w: 3 }); G.seg(O, [O[0] + L * Math.cos(-V2.rad(a)), O[1] + L * Math.sin(-V2.rad(a))], { w: 3, col: X.COL.x });
        G.txt([O[0] + 58 * Math.cos(-V2.rad(a / 2)), O[1] + 58 * Math.sin(-V2.rad(a / 2)) + 5], 'α', { col: X.COL.x }); }
    });
  }

  function ejEcang() {
    X.ejemplo({
      raiz: '#ej-ecang', id: 'MAT2-U3-T04-EJ02', propuesta: { rel: 'sup', a1: '3', b1: '10', a2: '2', b2: '-5' },
      validar: function (v) { var k = ['a1', 'b1', 'a2', 'b2'].map(function (c) { return Q.parse(v[c]); }); if (k.some(function (z) { return !z; })) return 'Escribe números.'; if (v.rel === 'op' && Q.eq(k[0], k[2])) return '<b>Restricción:</b> con a₁ = a₂ la igualdad no determina x.'; if (v.rel !== 'op' && Q.add(k[0], k[2])[0] === 0) return '<b>Restricción:</b> a₁ + a₂ no puede ser 0.'; return null; },
      preparar: function (v) { var a1 = Q.parse(v.a1), b1 = Q.parse(v.b1), a2 = Q.parse(v.a2), b2 = Q.parse(v.b2), T = v.rel === 'sup' ? [180, 1] : v.rel === 'comp' ? [90, 1] : null, x;
        x = T ? Q.div(Q.sub(Q.sub(T, b1), b2), Q.add(a1, a2)) : Q.div(Q.sub(b2, b1), Q.sub(a1, a2)); return { rel: v.rel, a1: a1, b1: b1, a2: a2, b2: b2, T: T, x: x, g1: Q.add(Q.mul(a1, x), b1), g2: Q.add(Q.mul(a2, x), b2) }; },
      resumen: function (o) { return MD(C('sol', 'x = ' + Q.tex(o.x)) + '\\qquad ' + Q.tex(o.g1) + '^\\circ\\ \\text{y}\\ ' + Q.tex(o.g2) + '^\\circ'); },
      pasos: function (o) {
        var e1 = X.linTex({ a: o.a1, b: o.b1 }), e2 = X.linTex({ a: o.a2, b: o.b2 }), S = [];
        S.push(['Relación', o.T ? 'Suman ' + Q.tex(o.T) + '°: ' + MD('(' + e1 + ') + (' + e2 + ') = ' + Q.tex(o.T)) : 'Son iguales: ' + MD(e1 + ' = ' + e2)]);
        S.push(['Reduce términos semejantes', MD(o.T ? X.linTex({ a: Q.add(o.a1, o.a2), b: Q.add(o.b1, o.b2) }) + ' = ' + Q.tex(o.T) : X.linTex({ a: Q.sub(o.a1, o.a2), b: [0, 1] }) + ' = ' + Q.tex(Q.sub(o.b2, o.b1)))]);
        S.push(['Despeja x', MD(C('sol', 'x = ' + Q.tex(o.x)))]);
        S.push(['Medidas (sustituye)', M(e1.replace(/x/g, '(' + Q.tex(o.x) + ')') + ' = ' + Q.tex(o.g1) + '^\\circ') + ' y ' + M(e2.replace(/x/g, '(' + Q.tex(o.x) + ')') + ' = ' + Q.tex(o.g2) + '^\\circ')]);
        var ok = o.g1[0] > 0 && o.g2[0] > 0; S.push(['¿Tiene sentido?', '<div class="tarjeta tarjeta--' + (ok ? 'ej' : 'alerta') + '">' + (ok ? 'Ambas medidas son positivas ✔' + (o.T ? ' y suman ' + Q.tex(o.T) + '°.' : '.') : 'Una medida resulta negativa o cero: con esos datos no existen tales ángulos.') + '</div>']);
        return S;
      }
    });
    X.porTipo('#ej-ecang', { sup: { a1: '3', b1: '10', a2: '2', b2: '-5' }, comp: { a1: '2', b1: '6', a2: '1', b2: '-3' }, op: { a1: '5', b1: '-20', a2: '3', b2: '16' } });
  }

  var gens = [
    function () { var a = R.int(5, 85); return { enun: 'Un ángulo mide ' + a + '°. ¿Cuánto miden su complemento y su suplemento?', campos: [{ et: 'Complemento', v: 90 - a }, { et: 'Suplemento', v: 180 - a }], resp: [['Complemento', M('90 - ' + a + ' = ' + (90 - a))], ['Suplemento', M('180 - ' + a + ' = ' + (180 - a))]] }; },
    function () { var k = R.pick([2, 3, 4, 5]); return { enun: 'Dos ángulos suplementarios miden ' + M('x') + ' y ' + M(k + 'x') + '. ¿Cuánto mide el mayor?', campos: [{ et: 'Mayor (°)', v: 180 * k / (k + 1), tol: 0.01 }], resp: [['Ecuación', M('x + ' + k + 'x = 180 \\Rightarrow x = ' + f(180 / (k + 1), 2))], ['Mayor', M(k + 'x = ' + C('sol', f(180 * k / (k + 1), 2)))]] }; },
    function () { var a = R.pick([20, 45, 90, 120, 180, 200, 300]), ans = clase(a); ans = ans.charAt(0).toUpperCase() + ans.slice(1);
      return X.opcion('¿Cómo se clasifica un ángulo de ' + a + '°?', ans, ['Agudo', 'Recto', 'Obtuso', 'Llano', 'Cóncavo (entrante)'], [['Criterio', 'Compara con 90°, 180° y 360°.']]); },
    function () { var t = R.int(20, 160); return { enun: 'Dos rectas se cortan y uno de los ángulos mide ' + t + '°. ¿Cuánto mide su opuesto por el vértice y cuánto su adyacente?', campos: [{ et: 'Opuesto', v: t }, { et: 'Adyacente', v: 180 - t }], resp: [['Opuestos por el vértice', 'Son iguales: ' + t + '°.'], ['Adyacentes', 'Suman 180°: ' + (180 - t) + '°.']] }; },
    function () { var a = R.int(10, 80); return { enun: 'El suplemento de un ángulo es el triple de su complemento. ¿Cuánto mide el ángulo?', campos: [{ et: '°', v: 45 }], resp: [['Ecuación', M('180 - x = 3(90 - x)')], ['Resuelve', M('180 - x = 270 - 3x \\Rightarrow 2x = 90 \\Rightarrow ' + C('sol', 'x = 45^\\circ'))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labGiro, labAng, ejAng, ejEcang, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
