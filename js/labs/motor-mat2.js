/* EXTENSIÓN DEL MOTOR PARA MATEMÁTICAS II · window.MX
   Cuadráticas exactas (raíces simplificadas, forma estándar), parábolas animadas,
   lienzo geométrico en píxeles (puntos, ángulos, arcos, marcas de congruencia),
   reproductor de construcciones con regla y compás y animaciones por cuadros.
   Requiere js/labs/motor-mat.js. */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, el = X.el, COL = X.COL;
  var RM = function () { return window.Util && Util.reduceMotion; };

  /* ---------------- Aritmética auxiliar ---------------- */
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  /* √n = k√r con r libre de cuadrados (n entero ≥ 0) */
  function sqrtS(n) { var k = 1, r = n; for (var p = 2; p * p <= r; p++) while (r % (p * p) === 0) { r /= p * p; k *= p; } return [k, r]; }
  function raizTex(n) { if (n === 0) return '0'; var s = sqrtS(n); if (s[1] === 1) return String(s[0]); return (s[0] === 1 ? '' : s[0]) + '\\sqrt{' + s[1] + '}'; }
  /* fracción (p + q·√r·u)/d donde u = '' o 'i' ; devuelve tex simplificado */
  function fracRaiz(p, q, r, d, u, signo) {
    u = u || ''; if (d < 0) { p = -p; q = -q; d = -d; }
    if (q < 0) { q = -q; if (signo === ' + ') signo = ' - '; else if (signo === ' - ') signo = ' + '; }
    if (q === 0 || r === 0) return Q.tex(Q.F(p, d));
    var g = gcd(gcd(p, q), d); p /= g; q /= g; d /= g;
    var rad = (Math.abs(q) === 1 ? '' : Math.abs(q)) + (r === 1 ? (Math.abs(q) === 1 && !u ? '1' : '') : '\\sqrt{' + r + '}') + u;
    if (r === 1 && Math.abs(q) === 1 && u) rad = u;
    var num = (p !== 0 ? p + (signo || ' \\pm ') : (signo ? (signo.indexOf('-') >= 0 ? '-' : '') : '\\pm ')) + rad;
    return d === 1 ? num : '\\dfrac{' + num + '}{' + d + '}';
  }
  /* Raíces de ax² + bx + c = 0 con a, b, c enteros */
  /* √(n/d) para una fracción no negativa [n, d]: exacta o simplificada */
  function sqrtQ(k) {
    var n = k[0], d = k[1], s = sqrtS(n * d);
    if (s[1] === 1) return { exacta: true, q: Q.F(s[0], d), tex: Q.tex(Q.F(s[0], d)), val: s[0] / d };
    var g = gcd(s[0], d), nn = (s[0] / g === 1 ? '' : s[0] / g) + '\\sqrt{' + s[1] + '}', den = d / g;
    return { exacta: false, tex: den === 1 ? nn : '\\dfrac{' + nn + '}{' + den + '}', val: Math.sqrt(n / d) };
  }
  function raices(a, b, c) {
    var D = b * b - 4 * a * c, o = { a: a, b: b, c: c, D: D };
    if (D > 0) {
      var s = sqrtS(D), k = s[0], r = s[1];
      o.tipo = 'dos'; o.x1 = (-b + Math.sqrt(D)) / (2 * a); o.x2 = (-b - Math.sqrt(D)) / (2 * a);
      if (r === 1) { o.t1 = Q.tex(Q.F(-b + k, 2 * a)); o.t2 = Q.tex(Q.F(-b - k, 2 * a)); o.exacta = true; }
      else { o.t1 = fracRaiz(-b, k, r, 2 * a, '', ' + '); o.t2 = fracRaiz(-b, k, r, 2 * a, '', ' - '); o.tpm = fracRaiz(-b, k, r, 2 * a, ''); o.exacta = false; }
    } else if (D === 0) { o.tipo = 'doble'; o.x1 = o.x2 = -b / (2 * a); o.t1 = o.t2 = Q.tex(Q.F(-b, 2 * a)); o.exacta = true; }
    else { var s2 = sqrtS(-D); o.tipo = 'complejas'; o.re = -b / (2 * a); o.im = Math.sqrt(-D) / Math.abs(2 * a);
      var gg = gcd(s2[0], Math.abs(2 * a)), kk = s2[0] / gg, dd = Math.abs(2 * a) / gg, cf = (kk === 1 ? '' : kk) + (s2[1] === 1 ? '' : '\\sqrt{' + s2[1] + '}'),
        im = dd === 1 ? cf + 'i' : '\\dfrac{' + (cf || '1') + '}{' + dd + '}i', re = b === 0 ? '' : Q.tex(Q.F(-b, 2 * a));
      o.imTex = im; o.reTex = re || '0'; o.t1 = re ? re + ' + ' + im : im; o.t2 = re ? re + ' - ' + im : '-' + im; o.tpm = re ? re + ' \\pm ' + im : '\\pm ' + im; }
    return o;
  }
  /* Polinomio ax² + bx + c (coeficientes número o fracción [n,d]) */
  function num(k) { return Array.isArray(k) ? Q.val(k) : k; }
  function coefTex(k, v, first) {
    var q = Array.isArray(k) ? k : (X.toFrac(k, 1000) || null), val = num(k);
    if (val === 0) return '';
    var abs = q ? Q.tex([Math.abs(q[0]), q[1]]) : X.fmt(Math.abs(val), 4);
    if (v && abs === '1') abs = '';
    return (first ? (val < 0 ? '-' : '') : (val < 0 ? ' - ' : ' + ')) + abs + (v || '');
  }
  function polyTex(a, b, c, v) { v = v || 'x'; var out = ''; [[a, v + '^2'], [b, v], [c, '']].forEach(function (t) { var s = coefTex(t[0], t[1], out === ''); out += s; }); return out || '0'; }
  /* Forma estándar exacta: a(x − h)² + k con fracciones */
  function estandar(a, b, c) {
    var A = Q.parse(String(a)), B = Q.parse(String(b)), Cc = Q.parse(String(c));
    var h = Q.neg(Q.div(B, Q.mul([2, 1], A))), k = Q.sub(Cc, Q.div(Q.mul(B, B), Q.mul([4, 1], A)));
    return { a: A, b: B, c: Cc, h: h, k: k };
  }
  function binTex(h, v) { v = v || 'x'; if (h[0] === 0) return v; return '(' + v + (h[0] > 0 ? ' - ' : ' + ') + Q.tex([Math.abs(h[0]), h[1]]) + ')'; }
  function estTex(e, v) {
    var a = Q.tex(e.a), lead = a === '1' ? '' : a === '-1' ? '-' : a, b = binTex(e.h, v), sq = e.h[0] === 0 ? (v || 'x') + '^2' : b + '^2';
    return lead + sq + (e.k[0] === 0 ? '' : (e.k[0] > 0 ? ' + ' : ' - ') + Q.tex([Math.abs(e.k[0]), e.k[1]]));
  }

  /* ---------------- Parábola animada en un plano ---------------- */
  /* op: {a,b,c, anim, vert, eje, ceros, oy, ventana:{x0,x1,y0,y1}, col, extra(C)} */
  function parabola(svg, op) {
    var a = op.a, b = op.b, c = op.c, f = function (x) { return a * x * x + b * x + c; };
    var w = op.ventana;
    if (!w) {
      var h = a !== 0 ? -b / (2 * a) : 0, k = f(h), D = b * b - 4 * a * c, span = 4;
      if (a !== 0 && D > 0) span = Math.max(span, Math.abs(Math.sqrt(D) / (2 * a)) + 1.5);
      span = Math.min(Math.max(span, 3), 30); var x0 = h - span, x1 = h + span, ys = [f(x0), f(x1), k, 0, c].filter(isFinite);
      var y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), pad = (y1 - y0) * 0.1 + 1;
      x0 = Math.min(x0, -1); x1 = Math.max(x1, 1);
      w = { x0: x0, x1: x1, y0: y0 - pad, y1: y1 + pad };
    }
    var Cc = X.cart(svg, Object.assign({ W: op.W || 640, H: op.H || 320 }, w, op.cart || {}));
    if (op.eje !== false && a !== 0) Cc.vline(-b / (2 * a), { col: COL.par });
    var p = Cc.plot(f, { col: op.col || COL.y, w: 3.2 }); if (op.anim !== false) X.animatePath(p, 1100);
    if (a !== 0 && op.vert !== false) { var hv = -b / (2 * a); Cc.pt(hv, f(hv), { col: COL.sol, label: 'V(' + X.fmt(hv, 2) + ', ' + X.fmt(f(hv), 2) + ')' }); }
    if (op.oy !== false) Cc.pt(0, c, { col: COL.par, r: 4.5, label: op.oyLabel === false ? '' : '(0, ' + X.fmt(c, 2) + ')', dx: -8, dy: 18, anchor: 'end' });
    if (op.ceros !== false && a !== 0) { var D2 = b * b - 4 * a * c; if (D2 >= 0) { var r1 = (-b + Math.sqrt(D2)) / (2 * a), r2 = (-b - Math.sqrt(D2)) / (2 * a); (D2 === 0 ? [r1] : [r1, r2]).forEach(function (r, i) { Cc.pt(r, 0, { col: COL.x, label: X.fmt(r, 2), dy: i ? 18 : -10 }); }); } }
    if (op.extra) op.extra(Cc, f);
    return Cc;
  }

  /* ---------------- Lienzo geométrico (píxeles, y hacia abajo) ---------------- */
  var V = function (x, y) { return [x, y]; }, add = function (a, b) { return [a[0] + b[0], a[1] + b[1]]; }, sub = function (a, b) { return [a[0] - b[0], a[1] - b[1]]; };
  var mul = function (a, k) { return [a[0] * k, a[1] * k]; }, len = function (a) { return Math.hypot(a[0], a[1]); }, dist = function (a, b) { return len(sub(a, b)); };
  var mid = function (a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }, lerp = function (a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
  var rad = function (d) { return d * Math.PI / 180; }, deg = function (r) { return r * 180 / Math.PI; };
  function angAt(Vt, A, B) { var u = sub(A, Vt), w = sub(B, Vt), c = (u[0] * w[0] + u[1] * w[1]) / (len(u) * len(w)); return deg(Math.acos(Math.max(-1, Math.min(1, c)))); }
  function ccInter(c1, r1, c2, r2) { var d = dist(c1, c2); if (d > r1 + r2 + 1e-9 || d < Math.abs(r1 - r2) - 1e-9 || d === 0) return []; var a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, r1 * r1 - a * a)); var P = add(c1, mul(sub(c2, c1), a / d)); var n = [-(c2[1] - c1[1]) / d, (c2[0] - c1[0]) / d]; return [add(P, mul(n, h)), sub(P, mul(n, h))]; }
  function rot(P, Cn, t) { var s = Math.sin(t), c = Math.cos(t), d = sub(P, Cn); return [Cn[0] + d[0] * c - d[1] * s, Cn[1] + d[0] * s + d[1] * c]; }
  function arcPath(c, r, a1, a2) { var p1 = [c[0] + r * Math.cos(a1), c[1] + r * Math.sin(a1)], p2 = [c[0] + r * Math.cos(a2), c[1] + r * Math.sin(a2)], large = Math.abs(a2 - a1) > Math.PI ? 1 : 0; return 'M' + p1[0].toFixed(2) + ',' + p1[1].toFixed(2) + 'A' + r + ',' + r + ' 0 ' + large + ' ' + (a2 > a1 ? 1 : 0) + ' ' + p2[0].toFixed(2) + ',' + p2[1].toFixed(2); }
  /* sector del ángulo AVB (el menor), en píxeles */
  function sectorPts(Vt, A, B, r) { var a1 = Math.atan2(A[1] - Vt[1], A[0] - Vt[0]), a2 = Math.atan2(B[1] - Vt[1], B[0] - Vt[0]), d = a2 - a1; while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI; return { a1: a1, a2: a1 + d, m: a1 + d / 2 }; }

  function geo(svg, W, H) {
    W = W || 640; H = H || 320; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); X.clear(svg);
    var g0 = el('g', {}, svg), g = el('g', {}, svg), gT = el('g', {}, svg);
    var G = { svg: svg, W: W, H: H, g: g, top: gT, back: g0 };
    function st(o, def) { o = o || {}; return { stroke: o.col || def || '#1f2937', 'stroke-width': o.w || 2.5, 'stroke-dasharray': o.dash || '', 'stroke-linecap': 'round', fill: 'none' }; }
    G.seg = function (A, B, o) { o = o || {}; var e = el('line', Object.assign({ x1: A[0], y1: A[1], x2: B[0], y2: B[1] }, st(o)), o.back ? g0 : g); if (o.anim) X.animatePath(e, o.ms); return e; };
    G.ray = function (A, B, o) { var u = sub(B, A), n = len(u) || 1; return G.seg(A, add(A, mul(u, 2000 / n)), o); };
    G.line = function (A, B, o) { var u = sub(B, A), n = len(u) || 1; return G.seg(sub(A, mul(u, 2000 / n)), add(A, mul(u, 2000 / n)), o); };
    G.path = function (d, o) { o = o || {}; var e = el('path', Object.assign({ d: d }, st(o), { fill: o.fill || 'none' }), o.back ? g0 : g); if (o.anim) X.animatePath(e, o.ms); return e; };
    G.arc = function (c, r, a1, a2, o) { return G.path(arcPath(c, r, a1, a2), Object.assign({ col: '#7c3aed', w: 1.8 }, o || {})); };
    G.arcAt = function (c, r, P, s, o) { var t = Math.atan2(P[1] - c[1], P[0] - c[0]); return G.arc(c, r, t - rad(s || 18), t + rad(s || 18), o); };
    G.circ = function (c, r, o) { o = o || {}; var e = el('circle', Object.assign({ cx: c[0], cy: c[1], r: r }, st(o), { fill: o.fill || 'none' }), o.back ? g0 : g); if (o.anim) X.animatePath(e, o.ms); return e; };
    G.poly = function (pts, o) { o = o || {}; return el('polygon', Object.assign({ points: pts.map(function (p) { return p[0].toFixed(2) + ',' + p[1].toFixed(2); }).join(' ') }, st(o), { fill: o.fill || 'rgba(21,101,192,.12)', 'stroke-linejoin': 'round' }), o.back ? g0 : g); };
    G.pt = function (P, l, o) { o = o || {}; var gg = el('g', {}, gT); el('circle', { cx: P[0], cy: P[1], r: o.r || 4.5, fill: o.col || '#1f2937', stroke: '#fff', 'stroke-width': 1.5 }, gg); if (l) el('text', { x: P[0] + (o.dx == null ? 8 : o.dx), y: P[1] + (o.dy == null ? -8 : o.dy), class: 'mx-lbl', 'text-anchor': o.anchor || 'start', fill: o.lcol || '#1f2937', text: l }, gg); return gg; };
    G.txt = function (P, t, o) { o = o || {}; return el('text', { x: P[0] + (o.dx || 0), y: P[1] + (o.dy || 0), class: o.cls || 'mx-lbl', 'text-anchor': o.anchor || 'middle', fill: o.col || '#1f2937', 'font-size': o.size || null, text: t }, gT); };
    /* ángulo AVB sombreado con etiqueta */
    G.ang = function (Vt, A, B, o) { o = o || {}; var r = o.r || 28, s = sectorPts(Vt, A, B, r), col = o.col || COL.par;
      var e = el('path', { d: 'M' + Vt[0] + ',' + Vt[1] + 'L' + arcPath(Vt, r, s.a1, s.a2).slice(1) + 'Z', fill: o.fill || col, 'fill-opacity': o.op == null ? 0.28 : o.op, stroke: col, 'stroke-width': 1.5 }, g);
      if (o.label) G.txt([Vt[0] + (r + (o.lr || 16)) * Math.cos(s.m), Vt[1] + (r + (o.lr || 16)) * Math.sin(s.m) + 5], o.label, { col: o.lcol || '#1f2937' }); return e; };
    G.recto = function (Vt, A, B, o) { o = o || {}; var s = o.s || 14, u = mul(sub(A, Vt), 1 / len(sub(A, Vt))), w = mul(sub(B, Vt), 1 / len(sub(B, Vt))), P1 = add(Vt, mul(u, s)), P2 = add(add(Vt, mul(u, s)), mul(w, s)), P3 = add(Vt, mul(w, s));
      return G.path('M' + P1[0] + ',' + P1[1] + 'L' + P2[0] + ',' + P2[1] + 'L' + P3[0] + ',' + P3[1], { col: o.col || '#1f2937', w: 1.6 }); };
    /* marcas de congruencia en un segmento (n rayitas) */
    G.marca = function (A, B, n, o) { o = o || {}; var M2 = mid(A, B), u = mul(sub(B, A), 1 / len(sub(B, A))), nn = [-u[1], u[0]]; for (var i = 0; i < n; i++) { var c = add(M2, mul(u, (i - (n - 1) / 2) * 6)); G.seg(add(c, mul(nn, 7)), sub(c, mul(nn, 7)), { col: o.col || '#1f2937', w: 2 }); } };
    G.cota = function (A, B, t, o) { o = o || {}; var M2 = mid(A, B), u = sub(B, A), nn = [-u[1] / len(u), u[0] / len(u)], d = o.d == null ? 14 : o.d; return G.txt(add(M2, mul(nn, d)), t, { col: o.col || '#1f2937', dy: 5 }); };
    return G;
  }

  /* ---------------- Reproductor de construcciones ---------------- */
  /* def: { clave: { n: nombre, pasos: function () { return [[prim..., 'texto'], ...] } } }
     prim: {t:'seg'|'ray'|'line', a, b, hl, d} · {t:'arc', c, r, at, s} · {t:'arcab', c, r, a1, a2} · {t:'pt', p, l} · {t:'circ', c, r, hl} · {t:'poly', pts} · {t:'ang', v, a, b, l, col} */
  function dibujaPrims(G, lista, anim) {
    lista.forEach(function (o) {
      if (typeof o === 'string') return; var e = null, hl = o.hl ? { col: COL.sol, w: 3.5 } : o.d ? { col: '#94a3b8', w: 1.6, dash: '6 5' } : { col: '#1f2937', w: 2.2 };
      if (o.t === 'seg') e = G.seg(o.a, o.b, hl); else if (o.t === 'ray') e = G.ray(o.a, o.b, hl); else if (o.t === 'line') e = G.line(o.a, o.b, hl);
      else if (o.t === 'arc') e = G.arcAt(o.c, o.r, o.at, o.s); else if (o.t === 'arcab') e = G.arc(o.c, o.r, o.a1, o.a2);
      else if (o.t === 'circ') e = G.circ(o.c, o.r, o.hl ? { col: COL.sol, w: 2.6 } : { col: '#7c3aed', w: 1.6 });
      else if (o.t === 'pt') G.pt(o.p, o.l, { col: o.col }); else if (o.t === 'poly') G.poly(o.pts, { col: o.col || COL.x, fill: o.fill });
      else if (o.t === 'ang') G.ang(o.v, o.a, o.b, { label: o.l, col: o.col, r: o.r });
      else if (o.t === 'txt') G.txt(o.p, o.s, { col: o.col });
      if (e && anim && !RM()) X.animatePath(e, 800);
    });
  }
  function construccion(raiz, def, inicial, W, H, intervalo) {
    raiz = typeof raiz === 'string' ? X.$(raiz) : raiz; if (!raiz) return;
    var svg = X.$('svg.mx-fig', raiz), txt = X.$('.construct-step', raiz), sel = X.$('.sel', raiz), key = inicial || Object.keys(def)[0], k = 0, S, timer = null;
    sel.innerHTML = Object.keys(def).map(function (kk) { return '<button type="button" class="btn-lab btn-lab--sec" data-k="' + kk + '" aria-pressed="false">' + def[kk].n + '</button>'; }).join('');
    function show() { var G = geo(svg, W || 640, H || 340); S.slice(0, k + 1).forEach(function (s, i) { dibujaPrims(G, s, i === k); });
      txt.innerHTML = '<b>Paso ' + (k + 1) + ' de ' + S.length + '.</b> ' + S[k][S[k].length - 1]; if (window.Util) Util.tex(txt);
      X.$('[data-accion="prev"]', raiz).disabled = k === 0; X.$('[data-accion="next"]', raiz).disabled = k >= S.length - 1; }
    function load(kk) { key = kk; S = def[kk].pasos(); k = 0; parar(); X.$$('button[data-k]', sel).forEach(function (b) { var on = b.getAttribute('data-k') === kk; b.classList.toggle('btn-lab--sec', !on); b.setAttribute('aria-pressed', on); }); show(); }
    function parar() { if (timer) { clearInterval(timer); timer = null; } }
    sel.addEventListener('click', function (e) { var b = e.target.closest('button[data-k]'); if (b) load(b.getAttribute('data-k')); });
    X.$('[data-accion="next"]', raiz).addEventListener('click', function () { parar(); if (k < S.length - 1) { k++; show(); } });
    X.$('[data-accion="prev"]', raiz).addEventListener('click', function () { parar(); if (k > 0) { k--; show(); } });
    X.$('[data-accion="play"]', raiz).addEventListener('click', function () { parar(); k = 0; show(); timer = setInterval(function () { if (k >= S.length - 1) return parar(); k++; show(); }, RM() ? 400 : (intervalo || 1500)); });
    load(key); return { load: load };
  }

  /* ---------------- Animación por cuadros (t de 0 a 1) ---------------- */
  function anima(ms, cb, fin) {
    if (RM()) { cb(1); if (fin) fin(); return { stop: function () {} }; }
    var t0 = null, id = null, vivo = true;
    function f(ts) { if (!vivo) return; if (t0 === null) t0 = ts; var t = Math.min(1, (ts - t0) / ms); cb(t); if (t < 1) id = requestAnimationFrame(f); else if (fin) fin(); }
    id = requestAnimationFrame(f); return { stop: function () { vivo = false; if (id) cancelAnimationFrame(id); } };
  }
  var suave = function (t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };

  /* Triángulo arrastrable en un plano con proporción 1:1. op: {pts, draw(C, P), ventana} */
  function triDrag(svg, op) {
    var P = op.pts.map(function (p) { return p.slice(); }), w = op.ventana || { x0: -1, x1: 13, y0: -1, y1: 8.5 };
    function draw() {
      var Cc = X.cart(svg, Object.assign({ eq: true, W: op.W || 640, H: op.H || 340, axes: false, labels: false, grid: op.grid !== false, step: 1, ystep: 1 }, w));
      op.draw(Cc, P);
      (op.nombres || ['A', 'B', 'C']).forEach(function (l, i) { Cc.drag(P[i][0], P[i][1], function (x, y) { var Qp = P.slice(); Qp[i] = [x, y];
        var ar = Math.abs((Qp[1][0] - Qp[0][0]) * (Qp[2][1] - Qp[0][1]) - (Qp[2][0] - Qp[0][0]) * (Qp[1][1] - Qp[0][1])); if (ar < 0.8) return false; P[i] = [x, y]; setTimeout(draw, 0); }, { label: l, snap: op.snap || 0.5, col: '#002663', aria: 'Vértice ' + l + ' movible; usa las flechas' }); });
    }
    draw(); return { set: function (pts) { P = pts.map(function (p) { return p.slice(); }); draw(); }, get: function () { return P; } };
  }
  /* medidas de un triángulo en coordenadas */
  function triMed(P) { var A = P[0], B = P[1], Cc = P[2], a = dist(B, Cc), b = dist(A, Cc), c = dist(A, B); return { a: a, b: b, c: c, A: angAt(A, B, Cc), B: angAt(B, A, Cc), C: angAt(Cc, A, B), area: Math.abs((B[0] - A[0]) * (Cc[1] - A[1]) - (Cc[0] - A[0]) * (B[1] - A[1])) / 2 }; }
  function clasifTri(s, ang) {
    var e = 0.05, iguales = (Math.abs(s[0] - s[1]) < e) + (Math.abs(s[1] - s[2]) < e) + (Math.abs(s[0] - s[2]) < e);
    var porLados = iguales >= 3 ? 'equilátero' : iguales >= 1 ? 'isósceles' : 'escaleno', mx = Math.max.apply(null, ang);
    var porAng = Math.abs(mx - 90) < 0.6 ? 'rectángulo' : mx > 90 ? 'obtusángulo' : 'acutángulo';
    return { lados: porLados, ang: porAng };
  }
  var fg = function (x, d) { return X.fmt(x, d == null ? 1 : d) + '°'; };

  /* Figura SVG como cadena (para enunciados del banco): fn(G) dibuja con el lienzo geométrico */
  function figStr(fn, W, H, aria) { var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'mx-fig mx-fig--ej'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', aria || 'Figura del ejercicio'); var G = geo(s, W || 420, H || 220); fn(G); return s.outerHTML; }
  function cartStr(fn, o, aria) { var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'mx-fig mx-fig--ej'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', aria || 'Gráfica del ejercicio'); fn(X.cart(s, o)); return s.outerHTML; }

  /* Al cambiar el <select name="tipo"> de un ejemplo, carga datos adecuados para esa opción */
  function porTipo(sel, mapa) { var raiz = typeof sel === 'string' ? X.$(sel) : sel; if (!raiz) return; var s = X.$('select[name="tipo"]', raiz); if (!s) return;
    s.addEventListener('change', function () { var d = mapa[s.value]; if (!d) return; Object.keys(d).forEach(function (k) { var i = X.$('[name="' + k + '"]', raiz); if (i) i.value = d[k]; }); }); }

  Object.assign(X, {
    porTipo: porTipo, triLados: function (a, b, c) { var x = (b * b - a * a + c * c) / (2 * c), y = Math.sqrt(Math.max(0, b * b - x * x)); return [[0, 0], [c, 0], [x, y]]; },
    figStr: figStr, cartStr: cartStr,
    sqrtS: sqrtS, sqrtQ: sqrtQ, raizTex: raizTex, raices: raices, polyTex: polyTex, coefTex: coefTex, estandar: estandar, estTex: estTex, binTex: binTex,
    parabola: parabola, geo: geo, construccion: construccion, dibujaPrims: dibujaPrims, anima: anima, suave: suave, triDrag: triDrag, triMed: triMed, clasifTri: clasifTri, fg: fg,
    V2: { V: V, add: add, sub: sub, mul: mul, len: len, dist: dist, mid: mid, lerp: lerp, rad: rad, deg: deg, angAt: angAt, ccInter: ccInter, rot: rot, arcPath: arcPath, sectorPts: sectorPts }
  });
})();
