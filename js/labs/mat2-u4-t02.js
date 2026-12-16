/* LABORATORIOS · MAT2-U4-T02 (4.2 Criterios de congruencia) · Aprendizaje 4.
   Construcción animada con LAL, LLL, ALA y el caso ambiguo LLA (lab), ¿datos que determinan un único triángulo? (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, $$ = X.$$, R = X.R, C = X.C, f = X.fmt, rad = X.V2.rad;
  var NOM = { lal: 'LAL', lll: 'LLL', ala: 'ALA', lla: 'LLA' };
  var ETQ = { lal: ['b = AC', 'c = AB', '∠A (°)'], lll: ['a = BC', 'b = AC', 'c = AB'], ala: ['c = AB', '∠A (°)', '∠B (°)'], lla: ['b = AC', 'a = BC', '∠A (°)'] };

  /* devuelve lista de triángulos [[A,B,C], …] con A en el origen y AB sobre el eje x */
  function resuelve(t, p, q, r) {
    if (t === 'lal') { if (r <= 0 || r >= 180) return []; return [[[0, 0], [q, 0], [p * Math.cos(rad(r)), p * Math.sin(rad(r))]]]; }
    if (t === 'lll') { var s = [p, q, r].sort(function (u, v) { return u - v; }); if (s[2] >= s[0] + s[1]) return []; var P = X.triLados(p, q, r); return [P]; }
    if (t === 'ala') { if (q + r >= 180) return []; var A = rad(q), B = rad(r), x = p * Math.tan(B) / (Math.tan(A) + Math.tan(B)); if (q === 90) x = 0; else if (r === 90) x = p; return [[[0, 0], [p, 0], [x, Math.abs(x * Math.tan(A)) || p * Math.tan(B)]]]; }
    var Cc = [p * Math.cos(rad(r)), p * Math.sin(rad(r))], h = p * Math.sin(rad(r)), out = [];
    if (r >= 180 || q < h - 1e-9) return [];
    var d = Math.sqrt(Math.max(0, q * q - h * h)); [Cc[0] + d, Cc[0] - d].forEach(function (x) { if (x > 1e-9 && !out.some(function (T) { return Math.abs(T[1][0] - x) < 1e-6; })) out.push([[0, 0], [x, 0], Cc]); });
    return out;
  }
  function dibuja(svg, t, p, q, r, sol, prog, H) {
    var pts = [[0, 0]]; sol.forEach(function (T) { pts = pts.concat(T); }); if (!sol.length) pts.push([Math.max(p, q), 0], [0, Math.max(p, q) * 0.6]);
    var Cc = X.cartAuto(svg, pts, { W: 640, H: H || 320, eq: true, axes: false, labels: false, grid: false }), cols = [X.COL.sol, X.COL.par];
    var e = prog == null ? 1 : prog;
    if (t === 'lla' && e > 0.3) { var Cp = [p * Math.cos(rad(r)), p * Math.sin(rad(r))], d = ''; for (var k = 0; k <= 60; k++) { var u = Math.PI + (k / 60) * Math.PI * Math.min(1, (e - 0.3) / 0.4); d += (k ? 'L' : 'M') + Cc.sx(Cp[0] + q * Math.cos(u)) + ',' + Cc.sy(Cp[1] + q * Math.sin(u)); } X.el('path', { d: d, fill: 'none', stroke: '#7c3aed', 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }, Cc.g); }
    Cc.seg(0, 0, Cc.ix(620) * 1, 0, { col: '#94a3b8', w: 1.2, dash: '4 4' });
    if (e >= 1) sol.forEach(function (T, i) { Cc.poly(T, { col: cols[i], fill: i ? 'rgba(239,108,0,.15)' : 'rgba(136,14,79,.15)' }); Cc.pt(T[1][0], T[1][1], { label: sol.length > 1 ? 'B' + (i + 1) : 'B', col: cols[i], dy: 18 }); });
    if (sol.length) Cc.pt(sol[0][2][0], sol[0][2][1], { label: 'C' });
    Cc.pt(0, 0, { label: 'A', dx: -16 });
  }

  function labCrit() {
    var raiz = $('#lab-crit'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), sel = $('.sel', raiz), modo = 'lla', vals = { lal: [6, 8, 50], lll: [6, 7, 8], ala: [8, 50, 60], lla: [8, 6, 40] }, an = null, ctl = $('.ctl', raiz);
    sel.innerHTML = Object.keys(NOM).map(function (k) { return '<button type="button" class="btn-lab' + (k === modo ? '' : ' btn-lab--sec') + '" data-k="' + k + '" aria-pressed="' + (k === modo) + '">' + NOM[k] + '</button>'; }).join('');
    function draw(e) { var v = vals[modo], sol = resuelve(modo, v[0], v[1], v[2]); dibuja(svg, modo, v[0], v[1], v[2], sol, e);
      res.innerHTML = '<p class="mb-0 tarjeta tarjeta--' + (sol.length === 1 ? 'ej' : sol.length ? 'alerta' : 'alerta') + '"><b>' + NOM[modo] + '</b> con ' + ETQ[modo].map(function (l, i) { return l.split(' (')[0] + ' = ' + f(v[i]); }).join(', ') + ': ' + (sol.length === 1 ? 'se construye <b>un único</b> triángulo → el criterio garantiza congruencia.' : sol.length === 2 ? 'se construyen <b>dos</b> triángulos distintos (B₁ y B₂): LLA <b>no</b> es criterio de congruencia.' : 'no se puede construir ningún triángulo con esos datos.') + '</p>'; }
    function montar() { var v = vals[modo]; X.sliders(ctl, ETQ[modo].map(function (l, i) { var ang = l.indexOf('°') > 0; return ['s' + i, l, ang ? 10 : 2, ang ? 170 : 12, ang ? 1 : 0.5, v[i]]; }), function (s) { if (an) an.stop(); vals[modo] = [s.s0, s.s1, s.s2]; draw(1); }); }
    sel.addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (!b) return; modo = b.getAttribute('data-k'); $$('[data-k]', sel).forEach(function (x) { var on = x === b; x.classList.toggle('btn-lab--sec', !on); x.setAttribute('aria-pressed', on); }); montar(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(2200, draw); });
    montar();
  }

  function ejCrit() {
    X.ejemplo({
      raiz: '#ej-crit', id: 'MAT2-U4-T02-EJ01', propuesta: { tipo: 'lla', p: '6', q: '4', r: '35' },
      validar: function (v) { var n = [v.p, v.q, v.r].map(X.parseNum); if (n.some(function (z) { return z === null || z <= 0; })) return 'Escribe tres datos positivos.'; if (n.some(function (z) { return z > 1000; })) return 'Usa datos menores.'; return null; },
      preparar: function (v) { var p = X.parseNum(v.p), q = X.parseNum(v.q), r = X.parseNum(v.r); return { t: v.tipo, p: p, q: q, r: r, sol: resuelve(v.tipo, p, q, r) }; },
      resumen: function (o) { return '<p class="mb-0 tarjeta tarjeta--' + (o.sol.length === 1 ? 'ej' : 'alerta') + '">' + ['Ningún triángulo', 'Un único triángulo', 'Dos triángulos distintos'][o.sol.length] + '</p>'; },
      pasos: function (o) { var e = ETQ[o.t], S = [['Datos (' + NOM[o.t] + ')', e.map(function (l, i) { return l.split(' (')[0] + ' = ' + f([o.p, o.q, o.r][i]); }).join(', ')]];
        if (o.t === 'lal') S.push(['Construcción', 'Traza AB = c, el ángulo A y sobre su lado marca C con AC = b. Solo hay un punto C posible.']);
        if (o.t === 'lll') S.push(['Construcción', 'Base AB = c; arcos de radio b desde A y a desde B. Se cortan (arriba) en un solo punto C si se cumple la desigualdad del triángulo.']);
        if (o.t === 'ala') S.push(['Construcción', 'Base AB = c y los ángulos en A y en B: sus lados se cortan en un único C si ∠A + ∠B < 180°.']);
        if (o.t === 'lla') { var h = o.p * Math.sin(rad(o.r)); S.push(['Construcción', 'Ángulo A, AC = b sobre un lado y un arco de radio a desde C hacia el otro lado.'], ['Altura desde C', M('h = b\\sin A = ' + f(o.p) + '\\sin ' + f(o.r) + '^\\circ \\approx ' + f(h, 3))], ['Compara a con h y con b', M('a = ' + f(o.q)) + (o.q < h ? ' < h: el arco no alcanza.' : Math.abs(o.q - h) < 1e-9 ? ' = h: lo toca una vez (rectángulo).' : o.q < o.p ? ' está entre h y b: el arco corta <b>dos veces</b>.' : ' ≥ b: corta una sola vez del lado correcto.')]); }
        S.push(['Conclusión', o.sol.length === 1 ? 'Los datos determinan <b>un único</b> triángulo; dos triángulos con esos datos serían congruentes.' : o.sol.length === 2 ? 'Hay <b>dos</b> triángulos no congruentes con los mismos datos: LLA no es criterio.' : 'No existe triángulo con esos datos.']);
        return S; },
      dibujar: function (o, i, raiz) { dibuja($('svg.mx-fig', raiz), o.t, o.p, o.q, o.r, o.sol, 1, 280); }
    });
    X.porTipo('#ej-crit', { lal: { p: '6', q: '8', r: '50' }, lll: { p: '6', q: '7', r: '8' }, ala: { p: '8', q: '50', r: '60' }, lla: { p: '6', q: '4', r: '35' } });
  }

  var gens = [
    function () { var T = R.pick([['Dos lados y el ángulo comprendido', 'LAL'], ['Los tres lados', 'LLL'], ['Un lado y los dos ángulos adyacentes', 'ALA']]); return X.opcion('Dos triángulos tienen iguales: ' + T[0].toLowerCase() + '. ¿Qué criterio garantiza que son congruentes?', T[1], ['LAL', 'LLL', 'ALA', 'No son necesariamente congruentes'], [['Criterio', T[1]]]); },
    function () { var T = R.pick([['Los tres ángulos', 'Solo son semejantes'], ['Dos lados y un ángulo no comprendido', 'Puede haber dos triángulos distintos']]); return X.opcion('Si dos triángulos tienen iguales ' + T[0].toLowerCase() + ', ¿son necesariamente congruentes?', 'No', ['Sí', 'No'], [['Razón', T[1] + '.']]); },
    function () { var a = R.int(30, 70), b = R.int(30, 70), c = R.int(4, 12); return X.opcion('△ABC y △DEF tienen ' + M('AB = DE = ' + c) + ', ' + M('\\angle A = \\angle D = ' + a + '^\\circ') + ' y ' + M('\\angle B = \\angle E = ' + b + '^\\circ') + '. ¿Son congruentes?', 'Sí, por ALA', ['Sí, por ALA', 'Sí, por LLL', 'No se puede saber', 'No'], [['ALA', 'Un lado y los dos ángulos adyacentes a él.']]); },
    function () { var b = R.int(7, 10), a = R.int(Math.ceil(b * 0.65), b - 1); return X.opcion('Con ' + M('b = ' + b) + ', ' + M('a = ' + a) + ' y ' + M('\\angle A = 30^\\circ') + ' (opuesto a a), ¿cuántos triángulos distintos se pueden construir?', 'Dos', ['Ninguno', 'Uno', 'Dos'], [['Altura', M('h = ' + b + '\\sin 30^\\circ = ' + b / 2)], ['Caso ambiguo', M(b / 2 + ' < a = ' + a + ' < b = ' + b) + ': dos triángulos.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labCrit, ejCrit, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
