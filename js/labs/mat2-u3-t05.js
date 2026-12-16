/* LABORATORIOS · MAT2-U3-T05 (3.5 Ángulos entre paralelas y transversal) · Aprendizajes 5 y 6.
   Parejas de ángulos (lab), cálculo de un ángulo a partir de otro (EJ), recta que gira hasta ser paralela (animación),
   expresiones algebraicas (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, $$ = X.$$, R = X.R, C = X.C, f = X.fmt, V2 = X.V2;
  var PAIRS = { corr: ['Correspondientes', [[1, 5], [2, 6], [3, 7], [4, 8]], 'son iguales'], ai: ['Alternos internos', [[3, 5], [4, 6]], 'son iguales'], ae: ['Alternos externos', [[1, 7], [2, 8]], 'son iguales'], ci: ['Colaterales internos', [[4, 5], [3, 6]], 'suman 180°'], ce: ['Colaterales externos', [[1, 8], [2, 7]], 'suman 180°'], op: ['Opuestos por el vértice', [[1, 3], [2, 4], [5, 7], [6, 8]], 'son iguales'] };
  var val = function (q, th) { return [1, 3, 5, 7].indexOf(q) >= 0 ? th : 180 - th; };
  /* dibuja paralelas + transversal; marcar: {n: estilo} */
  function figura(G, th, marcar, etiq) {
    var t = V2.rad(th), y1 = 100, y2 = 210, cx = 320, cy = 155, I1 = [cx + (cy - y1) / Math.tan(t), y1], I2 = [cx - (y2 - cy) / Math.tan(t), y2], d = [Math.cos(t), -Math.sin(t)];
    [y1, y2].forEach(function (y, k) { G.seg([30, y], [610, y], { w: 2.5 }); G.txt([600, y - 8], k ? 'ℓ₂' : 'ℓ₁', { anchor: 'end' }); });
    G.seg([I1[0] + d[0] * 95, I1[1] + d[1] * 95], [I2[0] - d[0] * 95, I2[1] - d[1] * 95], { w: 2.5, col: X.COL.y }); G.txt([I1[0] + d[0] * 105, I1[1] + d[1] * 105 - 4], 't', { col: X.COL.y });
    var sect = { 1: [-t, 0], 2: [Math.PI, 2 * Math.PI - t], 3: [Math.PI - t, Math.PI], 4: [0, Math.PI - t] };
    [I1, I2].forEach(function (I, j) { [1, 2, 3, 4].forEach(function (q) { var n = q + 4 * j, a1 = sect[q][0], a2 = sect[q][1], mk = marcar[n], md = (a1 + a2) / 2, r = mk ? 34 : 24;
      G.path('M' + I[0] + ',' + I[1] + 'L' + (I[0] + r * Math.cos(a1)) + ',' + (I[1] + r * Math.sin(a1)) + 'A' + r + ',' + r + ' 0 0 1 ' + (I[0] + r * Math.cos(a2)) + ',' + (I[1] + r * Math.sin(a2)) + 'Z', { col: mk || '#cbd5e1', w: 1.4, fill: mk || '#94a3b8' }).setAttribute('fill-opacity', mk ? 0.4 : 0.12);
      G.txt([I[0] + 50 * Math.cos(md), I[1] + 50 * Math.sin(md) + 5], etiq ? etiq(n) : String(n), { col: mk ? '#1f2937' : '#64748b' }); }); });
  }

  function labPar() {
    var raiz = $('#lab-par'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), sel = $('.sel', raiz), par = 'corr', th = 60;
    sel.innerHTML = Object.keys(PAIRS).map(function (k) { return '<button type="button" class="btn-lab' + (k === par ? '' : ' btn-lab--sec') + '" data-k="' + k + '" aria-pressed="' + (k === par) + '">' + PAIRS[k][0] + '</button>'; }).join('');
    function draw() { var P = PAIRS[par], cols = ['#EF6C00', '#1565C0', '#2E7D32', '#880E4F'], mk = {}; P[1].forEach(function (p, i) { mk[p[0]] = cols[i]; mk[p[1]] = cols[i]; });
      figura(X.geo(svg, 640, 300), th, mk, function (n) { return mk[n] ? n + ': ' + val(n, th) + '°' : String(n); });
      res.innerHTML = '<p class="mb-0"><b>' + P[0] + '</b>: ' + P[1].map(function (p) { return '∠' + p[0] + ' y ∠' + p[1]; }).join(', ') + ' — ' + P[2] + (par === 'ci' || par === 'ce' ? ' (' + th + '° + ' + (180 - th) + '° = 180°)' : '') + '.<br><span class="small">Internos: 3, 4, 5, 6. Externos: 1, 2, 7, 8. Mismo color = misma pareja.</span></p>'; }
    sel.addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (!b) return; par = b.getAttribute('data-k'); $$('[data-k]', sel).forEach(function (x) { var on = x === b; x.classList.toggle('btn-lab--sec', !on); x.setAttribute('aria-pressed', on); }); draw(); });
    X.sliders($('.ctl', raiz), [['t', 'Inclinación de la transversal (°)', 25, 155, 1, 60]], function (v) { th = v.t; draw(); });
  }

  function nombre(m, n) {
    for (var k in PAIRS) if (PAIRS[k][1].some(function (p) { return (p[0] === m && p[1] === n) || (p[0] === n && p[1] === m); })) return [PAIRS[k][0], PAIRS[k][2]];
    if (Math.ceil(m / 4) === Math.ceil(n / 4)) return ['Adyacentes (mismo cruce)', 'suman 180°'];
    return null;
  }
  function ejPar() {
    X.ejemplo({
      raiz: '#ej-par', id: 'MAT2-U3-T05-EJ01', propuesta: { v: '65', m: '1', n: '6' },
      validar: function (v) { var x = X.parseNum(v.v); if (x === null) return 'Escribe la medida conocida.'; if (x <= 0 || x >= 180) return '<b>Restricción:</b> la medida debe estar entre 0° y 180°.'; if (v.m === v.n) return 'Elige dos ángulos distintos.'; return null; },
      preparar: function (v) { var m = +v.m, n = +v.n, x = X.parseNum(v.v), th = [1, 3, 5, 7].indexOf(m) >= 0 ? x : 180 - x; return { m: m, n: n, x: x, th: th, res: val(n, th), nom: nombre(m, n) }; },
      resumen: function (o) { return MD(C('sol', '\\angle ' + o.n + ' = ' + f(o.res, 3) + '^\\circ')); },
      pasos: function (o) { var S = [['Dato', M('\\angle ' + o.m + ' = ' + f(o.x, 3) + '^\\circ') + ', con ' + M('\\ell_1\\parallel\\ell_2') + '.']];
        if (o.nom) S.push(['Identifica la pareja', '∠' + o.m + ' y ∠' + o.n + ' son <b>' + o.nom[0].toLowerCase() + '</b>: ' + o.nom[1] + '.'], ['Calcula', o.nom[1] === 'son iguales' ? M(C('sol', '\\angle ' + o.n + ' = ' + f(o.res, 3) + '^\\circ')) : M('\\angle ' + o.n + ' = 180^\\circ - ' + f(o.x, 3) + '^\\circ = ' + C('sol', f(o.res, 3) + '^\\circ'))]);
        else { var k = o.m <= 4 ? o.m + 4 : o.m - 4; S.push(['Paso intermedio', 'No forman una pareja con nombre. Usa el correspondiente de ∠' + o.m + ': ' + M('\\angle ' + k + ' = \\angle ' + o.m + ' = ' + f(o.x, 3) + '^\\circ') + '.'], ['Mismo cruce', '∠' + k + ' y ∠' + o.n + ' están en el mismo cruce: ' + (val(k, o.th) === val(o.n, o.th) ? 'opuestos por el vértice (iguales)' : 'adyacentes (suman 180°)') + '.'], ['Resultado', M(C('sol', '\\angle ' + o.n + ' = ' + f(o.res, 3) + '^\\circ'))]); }
        S.push(['Comprobación', 'En cada cruce hay dos medidas: ' + M(f(o.th, 3) + '^\\circ') + ' (ángulos 1, 3, 5, 7) y ' + M(f(180 - o.th, 3) + '^\\circ') + ' (2, 4, 6, 8).']); return S; },
      dibujar: function (o, i, raiz) { var mk = {}; mk[o.m] = '#1565C0'; mk[o.n] = '#880E4F'; figura(X.geo($('svg.mx-fig', raiz), 640, 280), Math.min(150, Math.max(30, o.th)), mk, function (n) { return n === o.m ? f(o.x, 2) + '°' : n === o.n ? (i < 0 || i >= 2 ? f(o.res, 2) + '°' : '?') : String(n); }); }
    });
  }

  function labInv() {
    var raiz = $('#lab-inv'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), phi = 45, an = null, th = 60;
    function draw() {
      var G = X.geo(svg, 640, 300), t = V2.rad(th), y1 = 100, y2 = 215, cx = 320, cy = 157, I1 = [cx + (cy - y1) / Math.tan(t), y1], I2 = [cx - (y2 - cy) / Math.tan(t), y2], d = [Math.cos(t), -Math.sin(t)];
      G.seg([I1[0] + d[0] * 90, I1[1] + d[1] * 90], [I2[0] - d[0] * 90, I2[1] - d[1] * 90], { w: 2.5, col: X.COL.y });
      G.seg([20, y1], [620, y1], { w: 2.5 }); var p = V2.rad(th - phi), u = [Math.cos(p), -Math.sin(p)], ok = Math.abs(phi - th) < 0.5;
      G.seg([I2[0] - u[0] * 600, I2[1] - u[1] * 600], [I2[0] + u[0] * 600, I2[1] + u[1] * 600], { w: 3, col: ok ? X.COL.sol : X.COL.x });
      var ang = function (I, a0, a1, col, txt) { G.path('M' + I[0] + ',' + I[1] + 'L' + (I[0] + 34 * Math.cos(a0)) + ',' + (I[1] + 34 * Math.sin(a0)) + 'A34,34 0 0 1 ' + (I[0] + 34 * Math.cos(a1)) + ',' + (I[1] + 34 * Math.sin(a1)) + 'Z', { col: col, fill: col, w: 1.4 }).setAttribute('fill-opacity', 0.35); var md = (a0 + a1) / 2; G.txt([I[0] + 56 * Math.cos(md), I[1] + 56 * Math.sin(md) + 5], txt, { col: col }); };
      ang(I1, -t, 0, X.COL.par, th + '°'); var dirR2 = Math.atan2(u[1], u[0]); ang(I2, -t, dirR2, ok ? X.COL.sol : X.COL.x, f(phi, 1) + '°');
      G.txt([600, y1 - 8], 'ℓ₁', { anchor: 'end' }); G.txt([60, I2[1] + u[1] * (60 - I2[0]) / u[0] - 8], 'ℓ₂', { col: ok ? X.COL.sol : X.COL.x });
      res.innerHTML = '<p class="mb-0 tarjeta tarjeta--' + (ok ? 'ej' : 'ctx') + '">Ángulos correspondientes: ' + M(th + '^\\circ') + ' y ' + M(f(phi, 1) + '^\\circ') + '. ' + (ok ? '¡Son iguales! Por el <b>teorema inverso</b>, ' + M('\\ell_1\\parallel\\ell_2') + '.' : 'Son distintos: las rectas <b>no</b> son paralelas; se cortan hacia el lado ' + (phi < th ? 'derecho' : 'izquierdo') + ' (Euclides, postulado 5).') + '</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['p', 'Ángulo de ℓ₂ con la transversal (°)', 20, 110, 0.5, 45]], function (v) { if (an) an.stop(); phi = v.p; draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(4000, function (t) { var x = 30 + 60 * t; if (Math.abs(x - 60) < 2.5) x = 60; phi = x; draw(); }, function () { phi = 60; draw(); }); });
  }

  function ejAlg() {
    X.ejemplo({
      raiz: '#ej-alg', id: 'MAT2-U3-T05-EJ02', propuesta: { rel: 'igu', a1: '4', b1: '-12', a2: '2', b2: '30' },
      validar: function (v) { var k = ['a1', 'b1', 'a2', 'b2'].map(function (c) { return Q.parse(v[c]); }); if (k.some(function (z) { return !z; })) return 'Escribe números.'; if (v.rel === 'igu' && Q.eq(k[0], k[2])) return '<b>Restricción:</b> con a₁ = a₂ no se puede despejar x.'; if (v.rel === 'sup' && Q.add(k[0], k[2])[0] === 0) return '<b>Restricción:</b> a₁ + a₂ ≠ 0.'; return null; },
      preparar: function (v) { var a1 = Q.parse(v.a1), b1 = Q.parse(v.b1), a2 = Q.parse(v.a2), b2 = Q.parse(v.b2), x = v.rel === 'sup' ? Q.div(Q.sub(Q.sub([180, 1], b1), b2), Q.add(a1, a2)) : Q.div(Q.sub(b2, b1), Q.sub(a1, a2));
        return { rel: v.rel, a1: a1, b1: b1, a2: a2, b2: b2, x: x, g1: Q.add(Q.mul(a1, x), b1), g2: Q.add(Q.mul(a2, x), b2) }; },
      resumen: function (o) { return MD(C('sol', 'x = ' + Q.tex(o.x)) + '\\qquad ' + Q.tex(o.g1) + '^\\circ,\\ ' + Q.tex(o.g2) + '^\\circ'); },
      pasos: function (o) { var e1 = X.linTex({ a: o.a1, b: o.b1 }), e2 = X.linTex({ a: o.a2, b: o.b2 }), ok = o.g1[0] > 0 && o.g2[0] > 0;
        return [['Teorema de las paralelas', o.rel === 'sup' ? 'Los colaterales suman 180°:' + MD('(' + e1 + ') + (' + e2 + ') = 180') : 'Correspondientes o alternos: son iguales.' + MD(e1 + ' = ' + e2)],
          ['Transpón términos', MD(o.rel === 'sup' ? X.linTex({ a: Q.add(o.a1, o.a2), b: [0, 1] }) + ' = ' + Q.tex(Q.sub(Q.sub([180, 1], o.b1), o.b2)) : X.linTex({ a: Q.sub(o.a1, o.a2), b: [0, 1] }) + ' = ' + Q.tex(Q.sub(o.b2, o.b1)))],
          ['Despeja', MD(C('sol', 'x = ' + Q.tex(o.x)))], ['Medidas', M(Q.tex(o.g1) + '^\\circ') + ' y ' + M(Q.tex(o.g2) + '^\\circ')],
          ['Verifica', '<div class="tarjeta tarjeta--' + (ok ? 'ej' : 'alerta') + '">' + (ok ? (o.rel === 'sup' ? 'Suman 180° ✔' : 'Son iguales ✔') : 'Hay una medida no positiva: no existen tales ángulos.') + '</div>']]; }
    });
    X.porTipo('#ej-alg', { igu: { a1: '4', b1: '-12', a2: '2', b2: '30' }, sup: { a1: '3', b1: '15', a2: '2', b2: '-10' } });
  }

  var gens = [
    function () { var th = R.int(35, 145), keys = ['corr', 'ai', 'ae', 'ci', 'ce'], k = R.pick(keys), P = PAIRS[k], pr = R.pick(P[1]), m = pr[0], n = pr[1], ans = val(n, th);
      var fig = X.figStr(function (G) { var mk = {}; mk[m] = '#1565C0'; mk[n] = '#880E4F'; figura(G, th, mk, function (q) { return q === m ? val(m, th) + '°' : q === n ? '?' : String(q); }); }, 640, 300, 'Paralelas y transversal con dos ángulos marcados');
      return { enun: 'Las rectas horizontales son paralelas. ¿Cuánto mide el ángulo marcado con «?»' + fig, campos: [{ et: '°', v: ans }], resp: [['Pareja', '∠' + m + ' y ∠' + n + ' son <b>' + P[0].toLowerCase() + '</b>: ' + P[2] + '.'], ['Calcula', P[2] === 'son iguales' ? M(C('sol', ans + '^\\circ')) : M('180^\\circ - ' + val(m, th) + '^\\circ = ' + C('sol', ans + '^\\circ'))]] }; },
    function () { var x = R.int(10, 30), a1 = R.pick([3, 4, 5]), a2 = R.pick([1, 2]), b2 = R.int(5, 40), b1 = (a2 - a1) * x + b2;
      return { enun: 'Con ' + M('\\ell_1\\parallel\\ell_2') + ', dos ángulos alternos internos miden ' + M('(' + X.terms([[a1, 'x'], [b1, '']]) + ')^\\circ') + ' y ' + M('(' + X.terms([[a2, 'x'], [b2, '']]) + ')^\\circ') + '. ¿Cuánto vale x?', campos: [{ et: 'x', v: x }], resp: [['Iguales', M(X.terms([[a1, 'x'], [b1, '']]) + ' = ' + X.terms([[a2, 'x'], [b2, '']]))], ['Despeja', M(C('sol', 'x = ' + x))]] }; },
    function () { return X.opcion('Una transversal corta a dos rectas y forma ángulos alternos internos de 72° y 72°. ¿Qué se concluye?', 'Las rectas son paralelas (teorema inverso)', ['Las rectas son paralelas (teorema inverso)', 'Las rectas son perpendiculares', 'No se puede concluir nada', 'Las rectas se cortan'], [['Teorema inverso', 'Alternos internos iguales ⇒ rectas paralelas (Euclides I.27).']]); },
    function () { var a = R.int(40, 80), b = R.int(95, 140); return X.opcion('Dos colaterales internos miden ' + a + '° y ' + b + '°. ¿Son paralelas las rectas?', a + b === 180 ? 'Sí' : 'No', ['Sí', 'No'], [['Criterio', 'Serían paralelas solo si sumaran 180°: ' + M(a + ' + ' + b + ' = ' + (a + b)) + '.']]); },
    function () { var n = R.pick([1, 2, 7, 8, 3, 4, 5, 6]), ans = [3, 4, 5, 6].indexOf(n) >= 0 ? 'Interno' : 'Externo'; return X.opcion('En la numeración usual (1–4 arriba, 5–8 abajo), ¿el ángulo ' + n + ' es interno o externo?', ans, ['Interno', 'Externo'], [['Criterio', 'Internos: entre las dos rectas (3, 4, 5, 6).']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labPar, ejPar, labInv, ejAlg, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
