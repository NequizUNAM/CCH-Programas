/* EXTENSIÓN DEL MOTOR PARA MATEMÁTICAS III · window.MX
   Trigonometría en grados (valores exactos, grados-minutos-segundos, resolución de triángulos por casos),
   radicales exactos q·√r, rectas (formas ordinaria, general y simétrica), cónicas en el plano
   (parábola, circunferencia y elipse con sus elementos), completar cuadrados con fracciones exactas
   y línea de tiempo interactiva. Requiere js/labs/motor-mat.js y js/labs/motor-mat2.js. */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, el = X.el, COL = X.COL, f = X.fmt;
  var R2D = 180 / Math.PI, D2R = Math.PI / 180;

  /* ---------------- Trigonometría en grados ---------------- */
  var T = {
    sen: function (d) { return Math.sin(d * D2R); }, cos: function (d) { return Math.cos(d * D2R); }, tan: function (d) { return Math.tan(d * D2R); },
    asen: function (x) { return Math.asin(Math.max(-1, Math.min(1, x))) * R2D; }, acos: function (x) { return Math.acos(Math.max(-1, Math.min(1, x))) * R2D; },
    atan: function (x) { return Math.atan(x) * R2D; }, rad: function (d) { return d * D2R; }, deg: function (r) { return r * R2D; }
  };
  /* 36.87 → «36° 52′ 12″» */
  function gms(d) { var s = d < 0 ? '-' : ''; d = Math.abs(d); var g = Math.floor(d), mm = (d - g) * 60, m = Math.floor(mm), ss = Math.round((mm - m) * 60);
    if (ss === 60) { ss = 0; m++; } if (m === 60) { m = 0; g++; } return s + g + '° ' + m + '′ ' + ss + '″'; }
  var gmsTex = function (d) { return gms(d).replace(/° /, '^\\circ\\,').replace(/′ /, "'\\,").replace(/″/, "''"); };
  var gtex = function (d, k) { return f(d, k == null ? 2 : k) + '^\\circ'; };

  /* ---------------- Radicales exactos q·√r (q fracción, r libre de cuadrados) ---------------- */
  function rad(q, r) { q = Array.isArray(q) ? q : Q.parse(String(q)) || [0, 1]; r = r || 1; var s = X.sqrtS(r); return { q: Q.mul(q, [s[0], 1]), r: s[1] }; }
  function radMul(a, b) { return rad(Q.mul(a.q, b.q), a.r * b.r); }
  function radDiv(a, b) { /* a/b = (qa/qb)·√(ra/rb) = (qa/(qb·rb))·√(ra·rb) */ return rad(Q.div(a.q, Q.mul(b.q, [b.r, 1])), a.r * b.r); }
  function radVal(a) { return Q.val(a.q) * Math.sqrt(a.r); }
  function radTex(a) {
    if (a.q[0] === 0) return '0';
    var n = Math.abs(a.q[0]), d = a.q[1], sg = a.q[0] < 0 ? '-' : '', s = a.r === 1 ? '' : '\\sqrt{' + a.r + '}';
    var num = (n === 1 && s ? '' : n) + s;
    return sg + (d === 1 ? num : '\\dfrac{' + num + '}{' + d + '}');
  }
  /* valores exactos de 30°, 45° y 60° como radicales */
  var EX = {
    30: { sen: rad([1, 2]), cos: rad([1, 2], 3), tan: rad([1, 3], 3), cot: rad(1, 3), sec: rad([2, 3], 3), csc: rad(2) },
    45: { sen: rad([1, 2], 2), cos: rad([1, 2], 2), tan: rad(1), cot: rad(1), sec: rad(1, 2), csc: rad(1, 2) },
    60: { sen: rad([1, 2], 3), cos: rad([1, 2]), tan: rad(1, 3), cot: rad([1, 3], 3), sec: rad(2), csc: rad([2, 3], 3) }
  };
  var NOMBRES = { sen: '\\operatorname{sen}', cos: '\\cos', tan: '\\tan', cot: '\\cot', sec: '\\sec', csc: '\\csc' };

  /* ---------------- Resolución de triángulos ---------------- */
  /* Devuelve lista de soluciones {a,b,c,A,B,C,area}. Casos: LLL(a,b,c) · LAL(b,c,A) · ALA(A,B,c) · AAL(A,B,a) · LLA(a,b,A) */
  function triSol(o) { o.area = 0.5 * o.b * o.c * T.sen(o.A); return o; }
  function resolver(caso, p) {
    var s = [], A, B, C, a, b, c;
    if (caso === 'LLL') { a = p.a; b = p.b; c = p.c; A = T.acos((b * b + c * c - a * a) / (2 * b * c)); B = T.acos((a * a + c * c - b * b) / (2 * a * c)); s.push(triSol({ a: a, b: b, c: c, A: A, B: B, C: 180 - A - B })); }
    else if (caso === 'LAL') { b = p.b; c = p.c; A = p.A; a = Math.sqrt(b * b + c * c - 2 * b * c * T.cos(A)); B = T.acos((a * a + c * c - b * b) / (2 * a * c)); s.push(triSol({ a: a, b: b, c: c, A: A, B: B, C: 180 - A - B })); }
    else if (caso === 'ALA' || caso === 'AAL') { A = p.A; B = p.B; C = 180 - A - B; var k = caso === 'ALA' ? p.c / T.sen(C) : p.a / T.sen(A); s.push(triSol({ a: k * T.sen(A), b: k * T.sen(B), c: k * T.sen(C), A: A, B: B, C: C })); }
    else if (caso === 'LLA') { a = p.a; b = p.b; A = p.A; var sB = b * T.sen(A) / a;
      if (sB <= 1 + 1e-12) { var B1 = T.asen(sB), cand = [B1]; if (Math.abs(B1 - 90) > 1e-9) cand.push(180 - B1);
        cand.forEach(function (Bx) { var Cx = 180 - A - Bx; if (Cx > 1e-9) s.push(triSol({ a: a, b: b, c: a * T.sen(Cx) / T.sen(A), A: A, B: Bx, C: Cx })); }); } }
    return s;
  }
  /* vértices en píxeles de un triángulo con lados a, b, c (A en el origen, B sobre el eje): para dibujar */
  function triPts(t, W, H, pad) {
    pad = pad || 40; var P = [[0, 0], [t.c, 0], [t.b * T.cos(t.A), t.b * T.sen(t.A)]];
    var xs = P.map(function (q) { return q[0]; }), ys = P.map(function (q) { return q[1]; }), x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y1 = Math.max.apply(null, ys);
    var k = Math.min((W - 2 * pad) / (x1 - x0 || 1), (H - 2 * pad) / (y1 || 1)), ox = (W - (x1 - x0) * k) / 2 - x0 * k, oy = H - pad;
    return P.map(function (q) { return [ox + q[0] * k, oy - q[1] * k]; });
  }
  function dibujaTri(svg, t, op) {
    op = op || {}; var G = X.geo(svg, op.W || 640, op.H || 300), P = triPts(t, G.W, G.H, op.pad), A = P[0], B = P[1], Cc = P[2];
    G.poly(P, { col: op.col || COL.x, fill: op.fill || 'rgba(21,101,192,.12)' });
    G.ang(A, B, Cc, { label: 'A', col: COL.par, r: 24 }); G.ang(B, Cc, A, { label: 'B', col: COL.y, r: 24 }); G.ang(Cc, A, B, { label: 'C', col: COL.sol, r: 22 });
    var l = op.lados || {}; G.cota(B, Cc, l.a || 'a = ' + f(t.a, 2), { d: -16 }); G.cota(Cc, A, l.b || 'b = ' + f(t.b, 2), { d: -16 }); G.cota(A, B, l.c || 'c = ' + f(t.c, 2), { d: -16 });
    return { G: G, P: P };
  }

  /* ---------------- Curvas en un plano cartesiano ---------------- */
  /* curva paramétrica (x(t), y(t)) sobre Cc = MX.cart(...) */
  function curva(Cc, fx, fy, t0, t1, a) {
    a = a || {}; var n = a.n || 360, d = '', o = Cc.o, pen = false;
    for (var i = 0; i <= n; i++) { var t = t0 + (t1 - t0) * i / n, x = fx(t), y = fy(t), ok = isFinite(x) && isFinite(y) && x > o.x0 - 3 * (o.x1 - o.x0) && x < o.x1 + 3 * (o.x1 - o.x0) && y > o.y0 - 3 * (o.y1 - o.y0) && y < o.y1 + 3 * (o.y1 - o.y0);
      if (!ok) { pen = false; continue; } d += (pen ? 'L' : 'M') + Cc.sx(x).toFixed(2) + ',' + Cc.sy(y).toFixed(2); pen = true; }
    var p = el('path', { d: d, fill: a.fill || 'none', 'fill-opacity': a.fop || 0.12, stroke: a.col || COL.y, 'stroke-width': a.w || 3, 'stroke-dasharray': a.dash || '', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, a.top ? Cc.gTop : Cc.g);
    if (a.anim) X.animatePath(p, a.ms || 1200); return p;
  }
  /* recorte del plano (clipPath) para que las curvas no salgan del área */
  function recorta(Cc) { var id = 'clip' + Math.random().toString(36).slice(2, 8), defs = el('defs', {}, Cc.svg), cp = el('clipPath', { id: id }, defs), o = Cc.o;
    el('rect', { x: Cc.sx(o.x0), y: Cc.sy(o.y1), width: Cc.sx(o.x1) - Cc.sx(o.x0), height: Cc.sy(o.y0) - Cc.sy(o.y1) }, cp); Cc.g.setAttribute('clip-path', 'url(#' + id + ')'); return id; }
  /* ventana cuadrada (escala 1:1) que contiene los puntos */
  function ventana(pts, marg) {
    marg = marg == null ? 1.5 : marg; var xs = pts.map(function (p) { return p[0]; }).concat([0]), ys = pts.map(function (p) { return p[1]; }).concat([0]);
    var x0 = Math.min.apply(null, xs) - marg, x1 = Math.max.apply(null, xs) + marg, y0 = Math.min.apply(null, ys) - marg, y1 = Math.max.apply(null, ys) + marg;
    var span = Math.max(x1 - x0, y1 - y0), st = X.niceStep(span) ; return { x0: Math.floor(x0 / st) * st, x1: Math.ceil(x1 / st) * st, y0: Math.floor(y0 / st) * st, y1: Math.ceil(y1 / st) * st, step: st, ystep: st, lstep: st * 2, lystep: st * 2, eq: true };
  }
  function plano(svg, pts, extra) { var w = ventana(pts, extra && extra.marg); var Cc = X.cart(svg, Object.assign({ W: 640, H: +(svg.getAttribute('viewBox') || '0 0 640 360').split(' ')[3] || 360 }, w, extra || {})); recorta(Cc); return Cc; }

  /* ---------------- Parábola: {eje:'v'|'h', h, k, p} ---------------- */
  /* 'v': (x − h)² = 4p(y − k) (abre arriba si p > 0) · 'h': (y − k)² = 4p(x − h) (abre a la derecha si p > 0) */
  function parEl(P) {
    var h = P.h, k = P.k, p = P.p, v = P.eje === 'v';
    return { V: [h, k], F: v ? [h, k + p] : [h + p, k], dir: v ? { y: k - p } : { x: h - p }, eje: v ? { x: h } : { y: k },
      LR: v ? [[h - 2 * p, k + p], [h + 2 * p, k + p]] : [[h + p, k - 2 * p], [h + p, k + 2 * p]], lr: Math.abs(4 * p) };
  }
  function parDibuja(Cc, P, a) {
    a = a || {}; var E = parEl(P), span = a.span || Math.max(6, Math.abs(P.p) * 6), v = P.eje === 'v';
    if (a.dir !== false) { if (v) Cc.hline(E.dir.y, { col: COL.res, dash: '8 5', w: 2 }); else Cc.vline(E.dir.x, { col: COL.res, dash: '8 5', w: 2 }); }
    if (a.eje !== false) { if (v) Cc.vline(P.h, { col: COL.par, w: 1.4 }); else Cc.hline(P.k, { col: COL.par, w: 1.4 }); }
    if (a.lr !== false) Cc.seg(E.LR[0][0], E.LR[0][1], E.LR[1][0], E.LR[1][1], { col: '#7c3aed', w: 2 });
    var c = curva(Cc, function (t) { return v ? P.h + t : P.h + t * t / (4 * P.p); }, function (t) { return v ? P.k + t * t / (4 * P.p) : P.k + t; }, -span, span, { col: a.col || COL.y, anim: a.anim, w: 3.2 });
    if (a.pts !== false) { Cc.pt(E.V[0], E.V[1], { col: COL.sol, label: a.etq === false ? '' : 'V', r: 5 }); Cc.pt(E.F[0], E.F[1], { col: COL.par, label: a.etq === false ? '' : 'F', r: 5 });
      if (a.lr !== false) { Cc.pt(E.LR[0][0], E.LR[0][1], { col: '#7c3aed', r: 3.5 }); Cc.pt(E.LR[1][0], E.LR[1][1], { col: '#7c3aed', r: 3.5 }); } }
    return { E: E, c: c };
  }
  function parPts(P) { var E = parEl(P); return [E.V, E.F, E.LR[0], E.LR[1], P.eje === 'v' ? [P.h, E.dir.y] : [E.dir.x, P.k]]; }
  /* binomio al cuadrado con número: (x − 3)², (y + 1/2)², x² */
  function sq(v, h) { if (Math.abs(h) < 1e-12) return v + '^2'; return '(' + v + (h > 0 ? ' - ' : ' + ') + X.vtex(Math.abs(h)) + ')^2'; }
  function lin(v, h) { if (Math.abs(h) < 1e-12) return v; return '(' + v + (h > 0 ? ' - ' : ' + ') + X.vtex(Math.abs(h)) + ')'; }
  function coefLin(k, b) { /* k·b con k numérico: 4p(y − k) */ var t = X.vtex(k); return (t === '1' ? '' : t === '-1' ? '-' : t) + b; }
  function parOrdTex(P) { var v = P.eje === 'v'; return v ? sq('x', P.h) + ' = ' + coefLin(4 * P.p, lin('y', P.k)) : sq('y', P.k) + ' = ' + coefLin(4 * P.p, lin('x', P.h)); }
  /* general: vertical x² + Dx + Ey + F = 0 ; horizontal y² + Dx + Ey + F = 0 */
  function parGen(P) { var h = P.h, k = P.k, p = P.p; return P.eje === 'v' ? { A: 1, C: 0, D: -2 * h, E: -4 * p, F: h * h + 4 * p * k } : { A: 0, C: 1, D: -4 * p, E: -2 * k, F: k * k + 4 * p * h }; }
  function genTex(G) { return X.terms([[G.A || 0, 'x^2'], [G.C || 0, 'y^2'], [G.D || 0, 'x'], [G.E || 0, 'y'], [G.F || 0, '']]) + ' = 0'; }

  /* ---------------- Circunferencia y elipse ---------------- */
  function circDibuja(Cc, h, k, r, a) { a = a || {}; var c = curva(Cc, function (t) { return h + r * Math.cos(t); }, function (t) { return k + r * Math.sin(t); }, 0, 2 * Math.PI, { col: a.col || COL.x, anim: a.anim, fill: a.fill, w: a.w || 3 });
    if (a.centro !== false) Cc.pt(h, k, { col: COL.sol, label: a.etq === false ? '' : 'C(' + f(h, 2) + ', ' + f(k, 2) + ')' }); return c; }
  function circOrdTex(h, k, r2) { return sq('x', h) + ' + ' + sq('y', k) + ' = ' + X.vtex(r2); }
  /* elipse {h, k, a, b, hz}: hz = eje mayor horizontal; a ≥ b */
  function elEl(E) { var c = Math.sqrt(Math.max(0, E.a * E.a - E.b * E.b)), hz = E.hz !== false, h = E.h, k = E.k;
    var dx = function (d) { return hz ? [h + d, k] : [h, k + d]; }, dy = function (d) { return hz ? [h, k + d] : [h + d, k]; };
    return { c: c, e: c / E.a, V1: dx(-E.a), V2: dx(E.a), B1: dy(-E.b), B2: dy(E.b), F1: dx(-c), F2: dx(c), lr: 2 * E.b * E.b / E.a,
      LR: [[dx(-c), E.b * E.b / E.a], [dx(c), E.b * E.b / E.a]].map(function (q) { var P0 = q[0], L = q[1]; return hz ? [[P0[0], P0[1] - L], [P0[0], P0[1] + L]] : [[P0[0] - L, P0[1]], [P0[0] + L, P0[1]]]; }) };
  }
  function elDibuja(Cc, E, a) {
    a = a || {}; var L = elEl(E), hz = E.hz !== false, rx = hz ? E.a : E.b, ry = hz ? E.b : E.a;
    if (a.ejes !== false) { Cc.seg(L.V1[0], L.V1[1], L.V2[0], L.V2[1], { col: COL.par, w: 1.6, dash: '6 4' }); Cc.seg(L.B1[0], L.B1[1], L.B2[0], L.B2[1], { col: COL.y, w: 1.6, dash: '6 4' }); }
    if (a.lr) L.LR.forEach(function (s) { Cc.seg(s[0][0], s[0][1], s[1][0], s[1][1], { col: '#7c3aed', w: 2 }); });
    var c = curva(Cc, function (t) { return E.h + rx * Math.cos(t); }, function (t) { return E.k + ry * Math.sin(t); }, 0, 2 * Math.PI, { col: a.col || COL.sol, anim: a.anim, w: 3, fill: a.fill });
    if (a.pts !== false) { var et = a.etq !== false;
      Cc.pt(E.h, E.k, { col: '#1f2937', r: 4, label: et ? 'C' : '' }); [L.V1, L.V2].forEach(function (p, i) { Cc.pt(p[0], p[1], { col: COL.par, label: et ? 'V' + (i + 1) : '', r: 4.5 }); });
      [L.B1, L.B2].forEach(function (p, i) { Cc.pt(p[0], p[1], { col: COL.y, label: et ? 'B' + (i + 1) : '', r: 4.5 }); });
      if (L.c > 1e-9) [L.F1, L.F2].forEach(function (p, i) { Cc.pt(p[0], p[1], { col: COL.res, label: et ? 'F' + (i + 1) : '', r: 4.5, dy: 18 }); }); }
    return { L: L, c: c };
  }
  function elPts(E) { var L = elEl(E); return [L.V1, L.V2, L.B1, L.B2]; }
  function elOrdTex(E) { var hz = E.hz !== false, A2 = X.vtex(E.a * E.a), B2 = X.vtex(E.b * E.b), nx = sq('x', E.h), ny = sq('y', E.k);
    return '\\dfrac{' + nx + '}{' + (hz ? A2 : B2) + '} + \\dfrac{' + ny + '}{' + (hz ? B2 : A2) + '} = 1'; }
  /* general (multiplicando por a²b²): A x² + C y² + D x + E y + F = 0 */
  function elGen(E) { var hz = E.hz !== false, ax = hz ? E.a * E.a : E.b * E.b, by = hz ? E.b * E.b : E.a * E.a; /* (x−h)²/ax + (y−k)²/by = 1 */
    var A = by, C = ax; return { A: A, C: C, D: -2 * A * E.h, E: -2 * C * E.k, F: A * E.h * E.h + C * E.k * E.k - ax * by }; }
  function simplGen(G) { var ks = ['A', 'C', 'D', 'E', 'F'], ent = ks.every(function (k) { return Number.isInteger(G[k] || 0); }); if (!ent) return G;
    var g = ks.reduce(function (s, k) { return X.gcd(s, G[k] || 0); }, 0) || 1, o = {}; ks.forEach(function (k) { o[k] = (G[k] || 0) / g; }); return o; }

  /* raíz cuadrada exacta de un racional no negativo: 3, 2\sqrt{3}, \dfrac{\sqrt{6}}{2}; con «≈ decimal» si es irracional */
  function raizQ(x, sinAprox) { if (x < 0) return null; var q = X.toFrac(x, 1000); if (!q) return X.fmt(Math.sqrt(x), 4);
    var exacta = Number.isInteger(Math.sqrt(q[0])) && Number.isInteger(Math.sqrt(q[1])); if (exacta) return X.vtex(Math.sqrt(x));
    var s = X.sqrtS(q[0] * q[1]), g = X.gcd(s[0], q[1]), nu = s[0] / g, de = q[1] / g, nt = (nu === 1 ? '' : nu) + '\\sqrt{' + s[1] + '}'; /* √(n/d) = k√r / d, reducida */
    var t = de === 1 ? nt : '\\dfrac{' + nt + '}{' + de + '}';
    return t + (sinAprox ? '' : ' \\approx ' + X.fmt(Math.sqrt(x), 4)); }

  /* coeficientes de una ecuación general con fracciones → enteros sin factor común (multiplica por el mcm de los denominadores) */
  function entera(G) { var ks = ['A', 'C', 'D', 'E', 'F'], L = 1, ok = true; ks.forEach(function (k) { var q = X.toFrac(G[k] || 0, 1000); if (!q) ok = false; else L = X.lcm(L, q[1]); });
    if (!ok) return { G: G, L: 1 }; var o = {}; ks.forEach(function (k) { o[k] = Math.round((G[k] || 0) * L); }); return { G: simplGen(o), L: L }; }

  /* ---------------- Completar el cuadrado con fracciones exactas ---------------- */
  /* a·v² + b·v = a(v + b/2a)² − b²/4a ; devuelve {h (= −b/2a), sumar (= b²/4a)} como fracciones */
  function completa(a, b) { a = Q.parse(String(a)); b = Q.parse(String(b)); var m = Q.div(b, Q.mul([2, 1], a)); return { m: m, h: Q.neg(m), mitad2: Q.mul(m, m), sumar: Q.mul(a, Q.mul(m, m)) }; }

  /* ---------------- Rectas ---------------- */
  /* recta por dos puntos en forma general Ax + By + C = 0 (enteros reducidos si se puede, A > 0) */
  function rectaGen(P1, P2) {
    var A = P2[1] - P1[1], B = P1[0] - P2[0], C = P2[0] * P1[1] - P1[0] * P2[1];
    return normGen(A, B, C);
  }
  function normGen(A, B, C) {
    var fr = [A, B, C].map(function (v) { return X.toFrac(v, 1000); });
    if (fr.every(Boolean)) { var L = fr.reduce(function (s, q) { return X.lcm(s, q[1]); }, 1); A = Math.round(A * L); B = Math.round(B * L); C = Math.round(C * L);
      var g = X.gcd(X.gcd(A, B), C) || 1; A /= g; B /= g; C /= g; }
    if (A < 0 || (A === 0 && B < 0)) { A = -A; B = -B; C = -C; }
    return { A: A + 0, B: B + 0, C: C + 0 };
  }
  function genRectaTex(R) { return X.terms([[R.A, 'x'], [R.B, 'y'], [R.C, '']]) + ' = 0'; }
  function ordRectaTex(m, b) { var t = X.terms([[m, 'x'], [b, '']]); return 'y = ' + t; }
  /* pendiente como fracción exacta (null si vertical) */
  function pend(P1, P2) { var dx = P2[0] - P1[0], dy = P2[1] - P1[1]; if (Math.abs(dx) < 1e-12) return null; var q = X.toFrac(dy / dx, 1000); return { v: dy / dx, tex: q ? Q.tex(q) : f(dy / dx, 4) }; }
  /* ángulo de inclinación 0 ≤ α < 180 */
  function incl(m) { if (m === null || m === undefined) return 90; var a = T.atan(m); return a < 0 ? a + 180 : a; }

  /* ---------------- Línea de tiempo interactiva ---------------- */
  /* datos: [{a: año (negativo = a. C.), t: 'etiqueta corta', h: 'título', d: 'html', cat?: 'mujer'|'' , cita?: html}] */
  function lineaTiempo(raiz, datos, op) {
    raiz = typeof raiz === 'string' ? X.$(raiz) : raiz; if (!raiz) return; op = op || {};
    var svg = X.$('svg.mx-fig', raiz), info = X.$('.mx-resumen', raiz), i = 0, timer = null;
    var a0 = op.desde == null ? Math.min.apply(null, datos.map(function (d) { return d.a; })) : op.desde, a1 = op.hasta == null ? Math.max.apply(null, datos.map(function (d) { return d.a; })) : op.hasta;
    /* escala por rango (posición uniforme por orden, para que no se encimen) */
    function dibuja() {
      var G = X.geo(svg, 640, 200), n = datos.length, x = function (j) { return 56 + j * (528 / (n - 1)); };
      G.seg([20, 100], [620, 100], { col: '#94a3b8', w: 3 });
      datos.forEach(function (d, j) {
        var on = j === i, up = j % 2 === 0, c = d.cat === 'mujer' ? COL.sol : COL.azul, gg = el('g', { class: 'mx-drag', tabindex: 0, role: 'button', 'aria-label': añoTxt(d.a) + ': ' + d.h, 'aria-pressed': on ? 'true' : 'false', style: 'cursor:pointer' }, G.top);
        el('line', { x1: x(j), x2: x(j), y1: 100, y2: up ? 70 : 130, stroke: c, 'stroke-width': on ? 3 : 1.5 }, gg);
        el('circle', { cx: x(j), cy: 100, r: on ? 11 : 7, fill: on ? c : '#fff', stroke: c, 'stroke-width': 3 }, gg);
        el('text', { x: x(j), y: up ? 62 : 148, 'text-anchor': 'middle', class: 'mx-tick', 'font-weight': on ? 800 : 500, fill: c, text: añoTxt(d.a) }, gg);
        el('text', { x: x(j), y: up ? 44 : 166, 'text-anchor': 'middle', class: 'mx-tick', fill: '#334155', text: d.t }, gg);
        var go = function () { parar(); i = j; dibuja(); };
        gg.addEventListener('click', go); gg.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } if (e.key === 'ArrowRight') { i = Math.min(n - 1, j + 1); dibuja(); foco(); } if (e.key === 'ArrowLeft') { i = Math.max(0, j - 1); dibuja(); foco(); } });
      });
      var d = datos[i];
      info.innerHTML = '<div class="tarjeta tarjeta--' + (d.cat === 'mujer' ? 'ctx' : 'def') + ' mb-0"><h3>' + añoTxt(d.a) + ' · ' + d.h + '</h3>' + d.d + (d.cita ? '<p class="cita">' + d.cita + '</p>' : '') + '</div>';
      if (window.Util) Util.tex(info);
    }
    function foco() { var g = svg.querySelectorAll('[role="button"]')[i]; if (g) g.focus(); }
    function parar() { if (timer) { clearInterval(timer); timer = null; } }
    var bp = X.$('[data-accion="prev"]', raiz), bn = X.$('[data-accion="next"]', raiz), bpl = X.$('[data-accion="play"]', raiz);
    if (bp) bp.addEventListener('click', function () { parar(); i = Math.max(0, i - 1); dibuja(); });
    if (bn) bn.addEventListener('click', function () { parar(); i = Math.min(datos.length - 1, i + 1); dibuja(); });
    if (bpl) bpl.addEventListener('click', function () { parar(); i = 0; dibuja(); timer = setInterval(function () { if (i >= datos.length - 1) return parar(); i++; dibuja(); }, window.Util && Util.reduceMotion ? 600 : 3200); });
    dibuja(); return { ir: function (j) { i = j; dibuja(); } };
  }
  function añoTxt(a) { return a < 0 ? 'c. ' + (-a) + ' a. C.' : (a < 1000 ? 'c. ' + a : String(a)); }

  /* ---------------- Fracción apilada en SVG (README §10.1) ----------------
     g: grupo SVG (G.top de MX.geo o Cc.gTop de MX.cart) o el propio G / Cc; P: [x, y] de la línea base.
     Dibuja «pre» + num/den apilados + «post». o: {anchor:'start'|'middle'|'end', col, size} */
  function fracSvg(g, P, pre, num, den, post, o) {
    o = o || {}; if (g && !g.appendChild) g = g.top || g.gTop; var fs = o.size || 15, cw = fs * 0.56, sp = fs * 0.3;
    pre = pre || ''; post = post || ''; num = String(num); den = String(den);
    var wpre = pre.length * cw, wf = Math.max(num.length, den.length) * cw + 6, wpost = post.length * cw, W = wpre + wf + wpost + (pre ? sp : 0) + (post ? sp : 0);
    var x = P[0] - (o.anchor === 'middle' ? W / 2 : o.anchor === 'end' ? W : 0), y = P[1], col = o.col || '#1f2937', gg = el('g', { 'aria-label': (pre + ' ' + num + ' entre ' + den + ' ' + post).trim() }, g);
    var at = { class: 'mx-lbl', fill: col, 'font-size': fs };
    if (pre) el('text', Object.assign({ x: x, y: y + fs * 0.35, 'text-anchor': 'start', text: pre }, at), gg);
    var xf = x + wpre + (pre ? sp : 0);
    el('text', Object.assign({ x: xf + wf / 2, y: y - 4, 'text-anchor': 'middle', text: num }, at), gg);
    el('line', { x1: xf, x2: xf + wf, y1: y, y2: y, stroke: col, 'stroke-width': 1.4 }, gg);
    el('text', Object.assign({ x: xf + wf / 2, y: y + fs + 1, 'text-anchor': 'middle', text: den }, at), gg);
    if (post) el('text', Object.assign({ x: xf + wf + sp, y: y + fs * 0.35, 'text-anchor': 'start', text: post }, at), gg);
    return gg;
  }

  /* lectura de números (null si no se entiende) */
  var num = function (s) { var v = X.parseNum(s); return v === null || !isFinite(v) ? null : v; };
  function nums(v, ks) { var o = {}; for (var i = 0; i < ks.length; i++) { var x = num(v[ks[i]]); if (x === null) return null; o[ks[i]] = x; } return o; }
  /* punto como texto (2, −3) */
  var ptx = function (P, d) { return '(' + f(P[0], d == null ? 3 : d) + ',\\ ' + f(P[1], d == null ? 3 : d) + ')'; };
  var pv = function (x) { return X.vtex(x); };
  var pvp = function (x) { var t = X.vtex(x); return x < 0 ? '(' + t + ')' : t; };

  Object.assign(X, {
    T: T, gms: gms, gmsTex: gmsTex, gtex: gtex, rad: rad, radMul: radMul, radDiv: radDiv, radVal: radVal, radTex: radTex, EX: EX, NOMBRES: NOMBRES,
    resolver: resolver, triPts: triPts, dibujaTri: dibujaTri,
    curva: curva, recorta: recorta, ventana: ventana, plano: plano,
    parEl: parEl, parDibuja: parDibuja, parPts: parPts, parOrdTex: parOrdTex, parGen: parGen, genTex: genTex, sq: sq, lin: lin,
    circDibuja: circDibuja, circOrdTex: circOrdTex, elEl: elEl, elDibuja: elDibuja, elPts: elPts, elOrdTex: elOrdTex, elGen: elGen, simplGen: simplGen,
    completa: completa, entera: entera, raizQ: raizQ, rectaGen: rectaGen, normGen: normGen, genRectaTex: genRectaTex, ordRectaTex: ordRectaTex, pend: pend, incl: incl,
    lineaTiempo: lineaTiempo, fracSvg: fracSvg, añoTxt: añoTxt, num: num, nums: nums, ptx: ptx, pv: pv, pvp: pvp
  });
})();
