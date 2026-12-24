/* EXTENSIÓN DEL MOTOR PARA MATEMÁTICAS IV · window.MX
   Funciones: polinomios (Horner, división sintética, raíces racionales, factorización),
   racionales (asíntotas, huecos y rango estimado), notación de intervalos, ejes en múltiplos de π,
   círculo unitario y senoidales A sen(Bx + C) + D con colores fijos para A, B, C y D (regla 9.1).
   Requiere js/labs/motor-mat.js, motor-mat2.js y motor-mat3.js. */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, el = X.el, f = X.fmt, M = X.M, MD = X.MD, C = X.C, COL = X.COL;

  /* ---------------- Polinomios: coeficientes de mayor a menor grado ---------------- */
  function horner(c, x) { var s = 0; for (var i = 0; i < c.length; i++) s = s * x + c[i]; return s; }
  function grado(c) { var i = 0; while (i < c.length - 1 && c[i] === 0) i++; return c.length - 1 - i; }
  function limpia(c) { var i = 0; while (i < c.length - 1 && Math.abs(c[i]) < 1e-12) i++; return c.slice(i); }
  function polTex(c, v) { v = v || 'x'; c = limpia(c); var n = c.length - 1; return X.terms(c.map(function (a, i) { var g = n - i; return [a, g === 0 ? '' : g === 1 ? v : v + '^{' + g + '}']; })); }
  /* polinomio con fracciones exactas [n, d] */
  function polTexQ(c, v) { return polTex(c.map(Q.val), v); }
  function mulPol(p, q) { var r = []; for (var i = 0; i < p.length + q.length - 1; i++) r.push(0); p.forEach(function (a, i) { q.forEach(function (b, j) { r[i + j] += a * b; }); }); return r; }
  /* de raíces (con multiplicidad) y coeficiente principal a la forma desarrollada */
  function desdeRaices(a, rs) { var p = [a]; rs.forEach(function (r) { p = mulPol(p, [1, -r]); }); return p.map(function (x) { return Math.abs(x - Math.round(x)) < 1e-9 ? Math.round(x) : x; }); }
  /* lee «2, -3, 0, 5» o «2 -3 0 5» → [2, -3, 0, 5] (enteros o decimales); null si falla */
  function leePol(s) {
    var t = String(s || '').replace(/−/g, '-').trim(); if (!t) return null;
    var p = t.split(/[\s,;]+/).filter(Boolean).map(function (x) { var q = Q.parse(x); return q ? Q.val(q) : NaN; });
    if (p.some(function (x) { return !isFinite(x); })) return null; return p;
  }
  /* lista de números «-2, 1, 1/2» */
  var leeLista = leePol;

  /* División sintética exacta: c enteros (o fracciones), k número o [n, d] */
  function sintetica(c, k) {
    k = Array.isArray(k) ? k : (X.toFrac(k, 1000) || [k, 1]);
    var cq = c.map(function (a) { return Array.isArray(a) ? a : (X.toFrac(a, 1000) || [a, 1]); });
    var b = [cq[0]], m = [null];
    for (var i = 1; i < cq.length; i++) { var p = Q.mul(b[i - 1], k); m.push(p); b.push(Q.add(cq[i], p)); }
    return { k: k, c: cq, mult: m, baja: b, coc: b.slice(0, -1), r: b[b.length - 1] };
  }
  /* Tabla de la división sintética; paso = hasta qué columna se muestra (null = todo, −1 = solo la primera fila). */
  function sintTabla(S, paso) {
    var n = S.c.length, todo = paso == null, td = function (t, cls) { return '<td' + (cls ? ' class="' + cls + '"' : '') + '>' + t + '</td>'; };
    var r1 = '<tr>' + td(M(C('sol', Q.tex(S.k, 'tfrac'))), 'sint-k') + S.c.map(function (a) { return td(M(Q.tex(a, 'tfrac'))); }).join('') + '</tr>';
    var r2 = '<tr>' + td('') + S.mult.map(function (a, i) { var ver = todo || i <= paso; return td(a && ver ? M(C('par', Q.tex(a, 'tfrac'))) : '', i === paso ? 'on' : ''); }).join('') + '</tr>';
    var r3 = '<tr class="sint-res">' + td('') + S.baja.map(function (a, i) { var ver = todo || i <= paso; return td(ver ? M((i === n - 1 ? C('res', Q.tex(a, 'tfrac')) : Q.tex(a, 'tfrac'))) : '', (i === n - 1 ? 'sint-r ' : '') + (i === paso ? 'on' : '')); }).join('') + '</tr>';
    return '<div class="tabla-wrap"><table class="tabla-sint" aria-label="División sintética"><tbody>' + r1 + r2 + r3 + '</tbody></table></div>';
  }
  /* divisores positivos de un entero */
  function divisores(n) { n = Math.abs(n); var d = []; for (var i = 1; i <= n; i++) if (n % i === 0) d.push(i); return d; }
  /* candidatos ±p/q del teorema de las raíces racionales (c enteros, término independiente ≠ 0) */
  function candidatos(c) {
    var a0 = c[c.length - 1], an = c[0], ps = divisores(a0), qs = divisores(an), out = [], vis = {};
    ps.forEach(function (p) { qs.forEach(function (q) { var fr = Q.F(p, q), k = fr[0] + '/' + fr[1]; if (!vis[k]) { vis[k] = 1; out.push(fr); out.push([-fr[0], fr[1]]); } }); });
    return { p: ps, q: qs, lista: out.sort(function (x, y) { return Math.abs(Q.val(x)) - Math.abs(Q.val(y)) || Q.val(y) - Q.val(x); }) };
  }
  /* busca raíces racionales con deflación sucesiva; devuelve {raices:[[n,d]…], resto:[coef Q], pruebas:[{k, r}]} */
  function raicesRac(c) {
    var cur = c.map(function (a) { return [a, 1]; }), raices = [], pruebas = [], ceros = 0;
    while (cur.length > 1 && cur[cur.length - 1][0] === 0) { cur = cur.slice(0, -1); raices.push([0, 1]); ceros++; }
    var otra = true;
    while (otra && cur.length > 1) {
      otra = false;
      var L = 1; cur.forEach(function (q) { L = X.lcm(L, q[1]); });
      var ent = cur.map(function (q) { return q[0] * L / q[1]; }), cand = candidatos(ent).lista;
      for (var i = 0; i < cand.length; i++) { var S = sintetica(cur, cand[i]); pruebas.push({ k: cand[i], r: S.r, grado: cur.length - 1 });
        if (S.r[0] === 0) { raices.push(cand[i]); cur = S.coc; otra = true; break; } }
    }
    return { raices: raices, resto: cur, pruebas: pruebas, ceros: ceros };
  }
  /* factor (x − r) en TeX con r fracción */
  function factorTex(r, m) { var t = r[0] === 0 ? 'x' : '\\left(x ' + (r[0] < 0 ? '+ ' : '- ') + Q.tex([Math.abs(r[0]), r[1]], 'tfrac') + '\\right)'; if (r[0] === 0 && m > 1) return 'x^{' + m + '}'; return t + (m > 1 ? '^{' + m + '}' : ''); }
  /* agrupa raíces repetidas: [[raíz, multiplicidad]] */
  function agrupa(rs) { var o = []; rs.forEach(function (r) { var g = o.filter(function (x) { return Q.eq(x[0], r); })[0]; if (g) g[1]++; else o.push([r, 1]); }); return o; }

  /* ---------------- Intervalos ---------------- */
  function bTex(x) { if (x === Infinity) return '\\infty'; if (x === -Infinity) return '-\\infty'; return X.vtex(x); }
  function intTex(lo, hi, loC, hiC) { return (loC && isFinite(lo) ? '[' : '(') + bTex(lo) + ',\\ ' + bTex(hi) + (hiC && isFinite(hi) ? ']' : ')'); }
  function unionTex(ints) { return ints.length ? ints.map(function (I) { return intTex(I[0], I[1], I[2], I[3]); }).join(' \\cup ') : '\\varnothing'; }
  /* ℝ menos un conjunto finito de puntos, como unión de intervalos */
  function realesMenos(pts) { pts = pts.slice().sort(function (a, b) { return a - b; }); var out = [], a = -Infinity; pts.forEach(function (p) { out.push([a, p, false, false]); a = p; }); out.push([a, Infinity, false, false]); return out; }

  /* Rango estimado por muestreo de una función continua a trozos (cortes = abscisas de asíntotas verticales o huecos) */
  function rangoEst(fn, cortes, op) {
    op = op || {}; var cs = cortes.slice().sort(function (a, b) { return a - b; }), lims = [-Infinity].concat(cs, [Infinity]), ints = [], BIG = 1e6;
    for (var j = 0; j < lims.length - 1; j++) {
      var a = lims[j], b = lims[j + 1], xs = [];
      if (a === -Infinity && b === Infinity) { for (var i = -4000; i <= 4000; i++) xs.push(Math.sign(i) * Math.pow(Math.abs(i) / 400, 3)); }
      else if (a === -Infinity) { for (i = 1; i <= 3000; i++) xs.push(b - Math.pow(10, -7 + 12 * i / 3000)); xs.reverse(); }
      else if (b === Infinity) { for (i = 1; i <= 3000; i++) xs.push(a + Math.pow(10, -7 + 12 * i / 3000)); }
      else { for (i = 1; i < 4000; i++) { var t = i / 4000, s = (1 - Math.cos(Math.PI * t)) / 2; xs.push(a + (b - a) * s); } }
      var ys = xs.map(fn).filter(function (y) { return isFinite(y); }); if (!ys.length) continue;
      var mn = Math.min.apply(null, ys), mx = Math.max.apply(null, ys), imn = ys.indexOf(mn), imx = ys.indexOf(mx), n = ys.length;
      var lo = mn < -BIG ? -Infinity : mn, hi = mx > BIG ? Infinity : mx;
      var loC = isFinite(lo) && imn > 2 && imn < n - 3, hiC = isFinite(hi) && imx > 2 && imx < n - 3;
      if (op.ah != null) { if (isFinite(lo) && !loC && Math.abs(lo - op.ah) < 1e-3) lo = op.ah; if (isFinite(hi) && !hiC && Math.abs(hi - op.ah) < 1e-3) hi = op.ah; }
      if (isFinite(lo)) lo = redondea(lo); if (isFinite(hi)) hi = redondea(hi);
      ints.push([lo, hi, loC, hiC]);
    }
    return une(ints);
  }
  function redondea(y) { var q = X.toFrac(y, 12); if (q && Math.abs(Q.val(q) - y) < 2e-4) return Q.val(q); return Math.round(y * 1000) / 1000; }
  function une(ints) {
    ints = ints.filter(function (I) { return I[0] < I[1] || (I[0] === I[1] && I[2] && I[3]); }).sort(function (A, B) { return A[0] - B[0] || (B[2] - A[2]); });
    var out = [];
    ints.forEach(function (I) { var L = out[out.length - 1];
      if (L && (I[0] < L[1] || (I[0] === L[1] && (I[2] || L[3])))) { if (I[1] > L[1] || (I[1] === L[1] && I[3])) { L[1] = I[1]; L[3] = I[3]; } if (I[0] === L[0] && I[2]) L[2] = true; }
      else out.push(I.slice()); });
    return out;
  }

  /* ---------------- Funciones racionales p/q (grado ≤ 2, coeficientes enteros) ---------------- */
  /* raíces reales de un polinomio de grado ≤ 2 (con multiplicidad); {xs:[], tex:[]} */
  function raicesReales(c) {
    c = limpia(c); var g = c.length - 1;
    if (g <= 0) return { xs: [], tex: [] };
    if (g === 1) { var r = Q.F(-c[1], c[0]); return { xs: [Q.val(r)], tex: [Q.tex(r)] }; }
    var R2 = X.raices(c[0], c[1], c[2]);
    if (R2.tipo === 'dos') return { xs: [R2.x1, R2.x2].sort(function (a, b) { return a - b; }), tex: R2.x1 < R2.x2 ? [R2.t1, R2.t2] : [R2.t2, R2.t1] };
    if (R2.tipo === 'doble') return { xs: [R2.x1, R2.x1], tex: [R2.t1, R2.t1] };
    return { xs: [], tex: [], compl: R2 };
  }
  function divLineal(c, r) { var o = [c[0]]; for (var i = 1; i < c.length - 1; i++) o.push(c[i] + o[i - 1] * r); return o; }
  function racional(p, q) {
    p = limpia(p); q = limpia(q);
    var Rp = raicesReales(p), Rq = raicesReales(q), pp = p.slice(), qq = q.slice(), huecos = [], zp = Rp.xs.slice(), zpt = Rp.tex.slice(), zq = Rq.xs.slice(), zqt = Rq.tex.slice();
    for (var i = 0; i < zq.length; i++) { for (var j = 0; j < zp.length; j++) { if (Math.abs(zq[i] - zp[j]) < 1e-9) {
      var a = zq[i]; pp = divLineal(pp, a); qq = divLineal(qq, a); huecos.push({ x: a, tex: zqt[i] }); zp.splice(j, 1); zpt.splice(j, 1); zq.splice(i, 1); zqt.splice(i, 1); i--; break; } } }
    var fn = function (x) { return horner(p, x) / horner(q, x); }, red = function (x) { return horner(pp, x) / horner(qq, x); };
    huecos.forEach(function (h) { h.y = red(h.x); });
    var av = [], avt = []; zq.forEach(function (x, k) { if (!av.some(function (y) { return Math.abs(y - x) < 1e-9; })) { av.push(x); avt.push(zqt[k]); } });
    var ceros = [], cerosT = []; zp.forEach(function (x, k) { if (!ceros.some(function (y) { return Math.abs(y - x) < 1e-9; })) { ceros.push(x); cerosT.push(zpt[k]); } });
    var gp = p.length - 1, gq = q.length - 1, ah = gp < gq ? 0 : gp === gq ? p[0] / q[0] : null;
    var exc = Rq.xs.filter(function (x, k, A) { return A.indexOf(x) === k; }), excT = []; Rq.xs.forEach(function (x, k) { if (Rq.xs.indexOf(x) === k) excT.push(Rq.tex[k]); });
    var rango = rangoEst(red, av, { ah: ah });
    huecos.forEach(function (h) { /* el valor del hueco se excluye si no se alcanza en otro punto */
      var otro = false, xs = []; for (var t = -60; t <= 60; t += 0.01) xs.push(t);
      for (var k = 1; k < xs.length; k++) { var y0 = red(xs[k - 1]) - h.y, y1 = red(xs[k]) - h.y; if (isFinite(y0) && isFinite(y1) && y0 * y1 <= 0 && Math.abs(xs[k] - h.x) > 0.05 && Math.abs(y1 - y0) < 1) { otro = true; break; } }
      h.excluido = !otro; if (!otro) rango = quita(rango, h.y); });
    return { p: p, q: q, pp: pp, qq: qq, fn: fn, red: red, gp: gp, gq: gq, huecos: huecos, av: av, avt: avt, ceros: ceros, cerosT: cerosT, ah: ah, exc: exc, excT: excT, rango: rango, yint: horner(q, 0) !== 0 ? horner(p, 0) / horner(q, 0) : null };
  }
  function quita(ints, y) { var out = []; ints.forEach(function (I) { if (y > I[0] && y < I[1]) { out.push([I[0], y, I[2], false]); out.push([y, I[1], false, I[3]]); } else if (y === I[0] && I[2]) out.push([I[0], I[1], false, I[3]]); else if (y === I[1] && I[3]) out.push([I[0], I[1], I[2], false]); else out.push(I); }); return out; }
  /* dibuja una función con cortes en asíntotas verticales (no une ramas) */
  function plotCortes(Cc, fn, cortes, a) {
    a = a || {}; var o = Cc.o, cs = cortes.filter(function (x) { return x > o.x0 && x < o.x1; }).sort(function (u, v) { return u - v; }), lims = [o.x0].concat(cs, [o.x1]), ps = [];
    for (var j = 0; j < lims.length - 1; j++) { var e = (o.x1 - o.x0) * 1e-4; ps.push(Cc.plot(fn, Object.assign({}, a, { from: lims[j] + (j ? e : 0), to: lims[j + 1] - (j < lims.length - 2 ? e : 0), n: a.n || 400 }))); }
    return ps;
  }
  /* hueco: círculo vacío */
  function hueco(Cc, x, y, col) { return el('circle', { cx: Cc.sx(x), cy: Cc.sy(y), r: 6, fill: '#fff', stroke: col || COL.y, 'stroke-width': 2.5 }, Cc.gTop); }

  /* ---------- Racionales: texto, ventana, dibujo y pasos ---------- */
  function binTex(t) { if (t === '0') return 'x'; return t.charAt(0) === '-' ? '(x + ' + t.slice(1) + ')' : '(x - ' + t + ')'; }
  function factPol(c) {
    c = limpia(c); var g = c.length - 1; if (g === 0) return X.vtex(c[0]);
    var Rr = raicesReales(c); if (Rr.xs.length < g) return '(' + polTex(c) + ')';
    var a = c[0], pre = a === 1 ? '' : a === -1 ? '-' : X.vtex(a);
    if (g === 2 && Rr.tex[0] === Rr.tex[1]) return pre + binTex(Rr.tex[0]) + '^2';
    return pre + Rr.tex.map(binTex).join('');
  }
  function racTex(p, q) { return '\\dfrac{' + polTex(p) + '}{' + polTex(q) + '}'; }
  function domTex(xs, ts) { if (!xs.length) return '\\mathbb{R}=(-\\infty,\\ \\infty)'; var o = xs.map(function (x, i) { return [x, ts[i]]; }).sort(function (a, b) { return a[0] - b[0]; }), s = [], a = '-\\infty';
    o.forEach(function (p) { s.push('(' + a + ',\\ ' + p[1] + ')'); a = p[1]; }); s.push('(' + a + ',\\ \\infty)');
    return '\\mathbb{R}-\\{' + o.map(function (p) { return p[1]; }).join(',\\ ') + '\\}=' + s.join('\\cup '); }
  function racVentana(Rr) {
    var xs = Rr.exc.concat(Rr.ceros, [0]), x0 = Math.min.apply(null, xs) - 3.5, x1 = Math.max.apply(null, xs) + 3.5; if (x1 - x0 < 9) { var m = (x0 + x1) / 2; x0 = m - 4.5; x1 = m + 4.5; }
    var ys = [0]; if (Rr.ah != null) ys.push(Rr.ah); if (Rr.yint != null) ys.push(Rr.yint); Rr.huecos.forEach(function (h) { ys.push(h.y); });
    for (var t = x0; t <= x1; t += (x1 - x0) / 300) { if (Rr.av.some(function (a) { return Math.abs(t - a) < (x1 - x0) * 0.06; })) continue; var y = Rr.red(t); if (isFinite(y)) ys.push(y); }
    var y0 = Math.max(Math.min.apply(null, ys), -15), y1 = Math.min(Math.max.apply(null, ys), 15), p = (y1 - y0) * 0.2 + 1; return { x0: x0, x1: x1, y0: y0 - p, y1: y1 + p };
  }
  /* nivel: hasta qué elemento se dibuja (0 nada … 9 todo) */
  function racDibuja(svg, Rr, nivel, op) {
    op = op || {}; nivel = nivel == null ? 9 : nivel; var w = racVentana(Rr), Cc = X.cart(svg, Object.assign({ W: 640, H: +(svg.getAttribute('viewBox') || '0 0 640 340').split(' ')[3] || 340 }, w)); X.recorta(Cc);
    if (nivel >= 2) Rr.av.forEach(function (a) { Cc.vline(a, { col: COL.res, w: 2.2 }); Cc.txt(a, w.y1, 'x = ' + f(a, 3), { dy: 14, dx: 34, col: COL.res }); });
    if (nivel >= 4 && Rr.ah != null) { Cc.hline(Rr.ah, { col: COL.sol, w: 2.2 }); Cc.txt(w.x1, Rr.ah, 'y = ' + f(Rr.ah, 3), { dy: -8, dx: -36, col: COL.sol }); }
    if (nivel >= 6) plotCortes(Cc, Rr.red, Rr.av, { col: COL.x, anim: op.anim });
    if (nivel >= 3) Rr.ceros.forEach(function (x) { Cc.pt(x, 0, { col: COL.y, r: 6.5 }); });
    if (nivel >= 5 && Rr.yint != null) Cc.pt(0, Rr.yint, { col: COL.par, r: 6 });
    if (nivel >= 1) Rr.huecos.forEach(function (h) { hueco(Cc, h.x, h.y, COL.x); });
    return Cc;
  }
  function racPasos(Rr, op) {
    op = op || {}; var st = [], ex = Rr.excT;
    st.push(['1. Factoriza', MD('f(x) = ' + racTex(Rr.p, Rr.q) + ' = \\dfrac{' + factPol(Rr.p) + '}{' + factPol(Rr.q) + '}')]);
    st.push(['2. Dominio', ex.length ? 'El denominador se anula en ' + M('x = ' + ex.join(',\\ ')) + ':' + MD('\\text{Dom}(f) = ' + domTex(Rr.exc, ex)) : 'El denominador nunca vale 0 (no tiene raíces reales): ' + M('\\text{Dom}(f) = \\mathbb{R}') + '.']);
    st.push(['3. Huecos', Rr.huecos.length ? Rr.huecos.map(function (h) { return 'Factor común ' + M(binTex(h.tex)) + ': se simplifica y queda un <b>hueco</b> en ' + M('\\left(' + h.tex + ',\\ ' + X.vtex(Math.round(h.y * 1e6) / 1e6) + '\\right)') + ' (punto vacío).'; }).join(' ') : 'No hay factores comunes: no hay huecos.']);
    st.push(['4. Asíntotas verticales', Rr.av.length ? M(Rr.avt.map(function (t) { return 'x = ' + t; }).join(',\\quad ')) + ' (el denominador se anula y el numerador no).' : 'No hay asíntotas verticales.']);
    st.push(['5. Ceros', Rr.ceros.length ? 'El numerador simplificado se anula en ' + M('x = ' + Rr.cerosT.join(',\\ ')) + '.' : 'No hay ceros: el numerador simplificado nunca vale 0 en el dominio.']);
    var gp = Rr.gp, gq = Rr.gq, ah = gp < gq ? 'Grado del numerador (' + gp + ') menor que el del denominador (' + gq + '): ' + M('y = 0') + '.' : gp === gq ? 'Grados iguales (' + gp + '): ' + M('y = \\dfrac{' + X.vtex(Rr.p[0]) + '}{' + X.vtex(Rr.q[0]) + '} = ' + X.vtex(Rr.ah)) + '.' : 'Grado del numerador mayor: no hay asíntota horizontal.';
    if (op.lejos && Rr.ah != null) ah += X.htable(['x', '10', '100', '1000', '10000'], [['f(x)'].concat([10, 100, 1000, 10000].map(function (x) { return f(Rr.fn(x), 6); }))]);
    st.push(['6. Asíntota horizontal', ah]);
    st.push(['7. Intersección con y', Rr.yint != null && Rr.exc.indexOf(0) < 0 ? M('f(0) = ' + X.vtex(Math.round(Rr.yint * 1e6) / 1e6)) : 'El 0 no está en el dominio: no corta al eje ' + M('y') + '.']);
    var cr = Rr.exc.concat(Rr.ceros).filter(function (x, i, A) { return A.indexOf(x) === i; }).sort(function (a, b) { return a - b; }), pr = [];
    if (cr.length) { pr.push(cr[0] - 1); for (var i = 0; i < cr.length - 1; i++) pr.push((cr[i] + cr[i + 1]) / 2); pr.push(cr[cr.length - 1] + 1); } else pr = [-2, -1, 1, 2];
    st.push(['8. Valores de prueba', 'Entre los elementos, para saber de qué lado va cada rama:' + tablaFx(pr.map(function (x) { return Math.round(x * 1000) / 1000; }), Rr.red)]);
    st.push(['9. Rango (estimado con la gráfica)', MD('\\text{Ran}(f) \\approx ' + unionTex(Rr.rango))]);
    return st;
  }

  /* ---------------- Trigonometría ---------------- */
  /* x como múltiplo de π: texto plano («3π/2») o TeX */
  function piTxt(x, den) { den = den || 12; var q = X.toFrac(x / Math.PI, den); if (!q) return f(x, 2); var n = q[0], d = q[1]; if (n === 0) return '0'; var s = n < 0 ? '−' : '', a = Math.abs(n); return s + (a === 1 ? '' : a) + 'π' + (d === 1 ? '' : '/' + d); }
  function piTex(x, den) { den = den || 12; var q = X.toFrac(x / Math.PI, den); if (!q) return f(x, 4); var n = q[0], d = q[1]; if (n === 0) return '0'; var s = n < 0 ? '-' : '', a = Math.abs(n); return d === 1 ? s + (a === 1 ? '' : a) + '\\pi' : s + '\\dfrac{' + (a === 1 ? '' : a) + '\\pi}{' + d + '}'; }
  var rad = function (g) { return g * Math.PI / 180; }, deg = function (r) { return r * 180 / Math.PI; };
  /* valores exactos de sen y cos en múltiplos de 30° y 45° (null si no aplica) */
  var EXACTO = { 0: '0', 30: '\\tfrac{1}{2}', 45: '\\tfrac{\\sqrt{2}}{2}', 60: '\\tfrac{\\sqrt{3}}{2}', 90: '1' };
  function senExacto(g) { g = ((Math.round(g) % 360) + 360) % 360; var ref = refAng(g), s = (g > 0 && g < 180) ? 1 : (g > 180 ? -1 : 0), v = EXACTO[ref]; if (v == null) return null; if (v === '0') return '0'; return (s < 0 ? '-' : '') + v; }
  function cosExacto(g) { return senExacto(90 - g); }
  function tanExacto(g) { g = ((Math.round(g) % 360) + 360) % 360; if (g % 180 === 90) return null; var T = { 0: '0', 30: '\\tfrac{\\sqrt{3}}{3}', 45: '1', 60: '\\sqrt{3}' }, ref = refAng(g), v = T[ref]; if (v == null) return undefined; if (v === '0') return '0'; var pos = (g < 90) || (g > 180 && g < 270); return (pos ? '' : '-') + v; }
  function refAng(g) { g = ((g % 360) + 360) % 360; if (g <= 90) return g; if (g <= 180) return 180 - g; if (g <= 270) return g - 180; return 360 - g; }
  function cuadrante(g) { g = ((g % 360) + 360) % 360; if (g % 90 === 0) return 0; return Math.floor(g / 90) + 1; }

  /* Círculo unitario en un plano 1:1. th en radianes (puede exceder 2π o ser negativo). */
  function circulo(svg, th, op) {
    op = op || {}; var Cc = X.cart(svg, Object.assign({ W: op.W || 420, H: op.H || 400, x0: -1.45, x1: 1.45, y0: -1.38, y1: 1.38, step: 0.5, ystep: 0.5, lstep: 1, lystep: 1, eq: true }, op.ventana || {}));
    X.curva(Cc, Math.cos, Math.sin, 0, 2 * Math.PI, { col: '#94a3b8', w: 2 });
    var P = [Math.cos(th), Math.sin(th)];
    /* arco del ángulo como espiral si da más de una vuelta */
    var vueltas = Math.abs(th) / (2 * Math.PI), r0 = 0.18, dr = vueltas > 1 ? 0.06 : 0;
    if (Math.abs(th) > 1e-6) X.curva(Cc, function (t) { return (r0 + dr * Math.abs(t) / (2 * Math.PI)) * Math.cos(t); }, function (t) { return (r0 + dr * Math.abs(t) / (2 * Math.PI)) * Math.sin(t); }, 0, th, { col: op.colAng || COL.par, w: 2.5, n: 200 });
    if (op.proy !== false) { Cc.seg(P[0], 0, P[0], P[1], { col: COL.res, w: 3 }); Cc.seg(0, 0, P[0], 0, { col: COL.x, w: 3 }); }
    Cc.seg(0, 0, 1, 0, { col: '#1f2937', w: 2.5 });
    Cc.seg(0, 0, P[0], P[1], { col: COL.sol, w: 3 });
    Cc.pt(P[0], P[1], { col: COL.sol, r: 6.5, label: op.etq || 'P(cos θ, sen θ)', dx: P[0] < 0 ? -10 : 10, anchor: P[0] < 0 ? 'end' : 'start', dy: P[1] < 0 ? 18 : -10 });
    return { Cc: Cc, P: P };
  }

  /* ---------------- Senoidal A·sen(Bx + C) + D ---------------- */
  var PAR = { A: '#1565C0', B: '#2E7D32', C: '#B45309', D: '#6A1B9A' };
  function pc(k, t) { return '\\color{' + PAR[k] + '}{' + t + '}'; }
  function senTex(A, B, Cn, D, fn) {
    fn = fn || 'sen'; var nom = fn === 'cos' ? '\\cos' : '\\operatorname{sen}', vt = X.vtex;
    var t = A === 1 ? '' : A === -1 ? pc('A', '-') : pc('A', vt(A));
    var bt = B === 1 ? 'x' : B === -1 ? pc('B', '-') + 'x' : pc('B', vt(B)) + 'x';
    var ct = Cn === 0 ? '' : (Cn < 0 ? ' - ' : ' + ') + pc('C', piOnum(Math.abs(Cn)));
    var dt = D === 0 ? '' : (D < 0 ? ' - ' : ' + ') + pc('D', vt(Math.abs(D)));
    return t + nom + '\\left(' + bt + ct + '\\right)' + dt;
  }
  function piOnum(v) { var q = X.toFrac(v / Math.PI, 12); return q && q[0] !== 0 ? piTex(v) : X.vtex(v); }
  /* insignias de colores A, B, C, D (como las de a, b, c) */
  function insP(k, v, txt) { return '<span class="badge mx-abc-badge mx-abc-badge--' + k.toLowerCase() + '" aria-label="Parámetro ' + k + ': ' + X.esc(txt || f(v, 4)) + '">' + k + ' = ' + X.esc(txt || f(v, 4)) + '</span>'; }
  function ctlP(raiz, mapa) { /* {nombreControl: 'A'|'B'|'C'|'D'} → clases mx-sl--a… / mx-campo--a… */
    var m = {}; Object.keys(mapa).forEach(function (k) { m[k] = mapa[k].toLowerCase(); }); X.abcCtl(raiz, m); }

  /* tabla de valores (fila de x y fila de f(x)) */
  function tablaFx(xs, fn, op) {
    op = op || {}; var fx = op.fx || function (x) { return X.vtex(x); }, fy = op.fy || function (y) { return isFinite(y) ? X.vtex(Math.round(y * 1e4) / 1e4) : '\\text{no def.}'; };
    return X.htable([M(op.xn || 'x')].concat(xs.map(function (x) { return M(fx(x)); })), [[M(op.yn || 'f(x)')].concat(xs.map(function (x, i) { var y = fn(x); return op.marca && op.marca(x, y, i) ? { v: M(fy(y)), c: 'mx-on' } : M(fy(y)); }))]);
  }

  /* ---------------- Diagrama sagital ----------------
     A, B: etiquetas; fl: [[i, j]] flechas de A[i] a B[j].
     op: {W, H, nA, nB, sel:i (A seleccionado), marcaB:{j:true}, colF(i, j), clic(lado, índice)} */
  function sagital(svg, A, B, fl, op) {
    op = op || {}; var W = op.W || 640, H = op.H || 300;
    /* V-130 (D12): si los nodos se tocan, en el celular hay al menos 46 px de alto por nodo para su área táctil; la
       figura, más alta, deja desplazar la página con el dedo y se vuelve a trazar si cambia su ancho */
    if (op.clic && window.Util && Util.unidadesTactiles) {
      var ut = Util.unidadesTactiles(svg, W); if (ut) H = Math.max(H, Math.ceil(70 + Math.max(A.length, B.length, 1) * ut));
      svg.style.touchAction = ut ? 'manipulation' : '';
      svg.__sag = [svg, A, B, fl, op]; Util.alCambiarAncho(svg, function () { sagital.apply(null, svg.__sag); });
    }
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); X.clear(svg);
    var top = 48, bot = H - 22, xa = W * 0.26, xb = W * 0.74, cy = (top + bot) / 2, ry = (bot - top) / 2 + 6;
    var yy = function (i, n) { return top + (bot - top) * (i + 0.5) / n; };
    el('ellipse', { cx: xa, cy: cy, rx: 78, ry: ry, fill: 'var(--pastel-azul)', stroke: '#90CAF9', 'stroke-width': 2 }, svg);
    el('ellipse', { cx: xb, cy: cy, rx: 78, ry: ry, fill: 'var(--pastel-menta)', stroke: '#82E0AA', 'stroke-width': 2 }, svg);
    el('text', { x: xa, y: 24, 'text-anchor': 'middle', class: 'mx-lbl', fill: COL.x, text: op.nA || 'A' }, svg);
    el('text', { x: xb, y: 24, 'text-anchor': 'middle', class: 'mx-lbl', fill: COL.y, text: op.nB || 'B' }, svg);
    var gF = el('g', {}, svg);
    fl.forEach(function (p) {
      var x1 = xa + 20, y1 = yy(p[0], A.length), x2 = xb - 22, y2 = yy(p[1], B.length), an = Math.atan2(y2 - y1, x2 - x1), col = op.colF ? op.colF(p[0], p[1]) : COL.par;
      el('line', { x1: x1, y1: y1, x2: x2 - 8 * Math.cos(an), y2: y2 - 8 * Math.sin(an), stroke: col, 'stroke-width': 2.6, 'stroke-linecap': 'round' }, gF);
      el('path', { d: 'M' + x2 + ',' + y2 + 'l' + (-12 * Math.cos(an - 0.4)) + ',' + (-12 * Math.sin(an - 0.4)) + 'l' + (12 * Math.cos(an - 0.4) - 12 * Math.cos(an + 0.4)) + ',' + (12 * Math.sin(an - 0.4) - 12 * Math.sin(an + 0.4)) + 'z', fill: col }, gF);
    });
    function nodo(lado, i, t, x, y) {
      var on = (lado === 'A' && op.sel === i) || (lado === 'B' && op.marcaB && op.marcaB[i]);
      var g = el('g', op.clic ? { class: 'mx-sag-el', tabindex: 0, role: 'button', 'aria-label': (lado === 'A' ? 'Elemento ' : 'Imagen ') + t + ' del conjunto ' + lado + (on ? ' (seleccionado)' : '') } : {}, svg);
      el('circle', { cx: x, cy: y, r: 16, fill: on ? (lado === 'A' ? '#BBDEFB' : '#C8E6C9') : '#fff', stroke: lado === 'A' ? COL.x : COL.y, 'stroke-width': on ? 3.5 : 2 }, g);
      el('text', { x: x, y: y + 5, 'text-anchor': 'middle', class: 'mx-lbl', fill: '#1f2937', text: t }, g);
      if (op.clic) { g.addEventListener('click', function () { op.clic(lado, i); }); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); op.clic(lado, i); } }); }
    }
    A.forEach(function (t, i) { nodo('A', i, t, xa, yy(i, A.length)); });
    B.forEach(function (t, i) { nodo('B', i, t, xb, yy(i, B.length)); });
  }
  /* sustitución con paréntesis: 2(−1)^3 − 4(−1) + 1 (x en azul) */
  function sustTex(c, x) {
    var n = c.length - 1, s = '';
    c.forEach(function (a, i) { if (a === 0) return; var g = n - i, A = Math.abs(a), xx = '(' + C('x', X.vtex(x)) + ')' + (g > 1 ? '^{' + g + '}' : '');
      var t = g === 0 ? X.vtex(A) : (A === 1 ? '' : X.vtex(A)) + xx; s += s ? (a < 0 ? ' - ' : ' + ') + t : (a < 0 ? '-' : '') + t; });
    return s || '0';
  }
  /* Caja sin tapa: lámina L × W con recortes x; th = ángulo de las pestañas (0 = plana, π/2 = armada).
     Proyección isométrica dentro de area {x, y, w, h} del svg (no borra el svg). */
  function caja(svg, L, W, x, th, area) {
    var a = L - 2 * x, b = W - 2 * x, cs = Math.cos(th), sn = Math.sin(th), k = Math.min(area.w / ((L + W) * 0.866), area.h / ((L + W) * 0.5 + x * 1.05));
    var P = function (u, v, z) { return [(u - v) * 0.866 * k, (u + v) * 0.5 * k - z * k]; };
    var ox = area.x + area.w / 2 - P(a / 2, b / 2, 0)[0], oy = area.y + area.h / 2 - P(a / 2, b / 2, x * sn / 2)[1];
    var pts = function (arr) { return arr.map(function (p) { var q = P(p[0], p[1], p[2]); return (ox + q[0]).toFixed(1) + ',' + (oy + q[1]).toFixed(1); }).join(' '); };
    var h = x * sn, e = x * cs, caras = [
      { d: (b / 2), p: [[0, 0, 0], [a, 0, 0], [a, -e, h], [0, -e, h]] },
      { d: (a / 2), p: [[0, 0, 0], [0, b, 0], [-e, b, h], [-e, 0, h]] },
      { d: a + b / 2, p: [[a, 0, 0], [a, b, 0], [a + e, b, h], [a + e, 0, h]] },
      { d: b + a / 2, p: [[0, b, 0], [a, b, 0], [a, b + e, h], [0, b + e, h]] }
    ];
    var g = el('g', {}, svg);
    el('polygon', { points: pts([[0, 0, 0], [a, 0, 0], [a, b, 0], [0, b, 0]]), fill: 'rgba(201,162,39,.30)', stroke: '#8a6d1a', 'stroke-width': 1.6 }, g);
    caras.sort(function (u, v) { return u.d - v.d; }).forEach(function (c) { el('polygon', { points: pts(c.p), fill: 'rgba(201,162,39,.55)', stroke: '#8a6d1a', 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, g); });
    if (th < 0.05) [[0, 0], [a, 0], [a, b], [0, b]].forEach(function (q, i) { var dx = i === 1 || i === 2 ? 1 : -1, dy = i >= 2 ? 1 : -1;
      el('polygon', { points: pts([[q[0], q[1], 0], [q[0] + dx * x, q[1], 0], [q[0] + dx * x, q[1] + dy * x, 0], [q[0], q[1] + dy * x, 0]]), fill: 'rgba(198,40,40,.18)', stroke: '#C62828', 'stroke-width': 1.4, 'stroke-dasharray': '4 3' }, g); });
    return g;
  }
  /* conjunto en TeX: {1, 2, 3} */
  function conjTex(xs) { return '\\{' + xs.map(function (x) { return typeof x === 'number' ? X.vtex(x) : x; }).join(',\\ ') + '\\}'; }

  /* =====================================================================
     UNIDAD 3 · Exponenciales y logaritmos
     ===================================================================== */
  /* número (posible fracción sencilla) en TeX: 0.5 → \tfrac{1}{2} */
  function qTex(x) { var F = X.toFrac(x, 100); if (F && F[1] !== 1) return (F[0] < 0 ? '-' : '') + '\\tfrac{' + Math.abs(F[0]) + '}{' + F[1] + '}'; return f(x, 4); }
  /* potencia b^{e} con b entre paréntesis si es fracción o negativo */
  function potTex(b, e) { var t = qTex(b); return (/frac|^-/.test(t) || /\./.test(t) ? '\\left(' + t + '\\right)' : t) + '^{' + e + '}'; }
  /* a·b^x en TeX */
  function expTex(a, b, v) { v = v || 'x'; var p = potTex(b, v); if (a === 1) return p; if (a === -1) return '-' + p; return qTex(a) + '\\cdot ' + p; }
  /* logaritmo base b como operador TeX */
  function logOp(b) { if (b === 10) return '\\log'; if (Math.abs(b - Math.E) < 1e-12) return '\\ln'; var t = qTex(b); return '\\log_{' + t + '}'; }
  function logb(x, b) { return Math.log(x) / Math.log(b); }
  /* proyección animada de una curva sobre los ejes (t de 0 a 1): banda en x (dominio recorrido) y en y (valores alcanzados) */
  function proyecta(Cc, fn, a, b, t, op) {
    op = op || {}; var o = Cc.o, x = a + (b - a) * t, lo = Infinity, hi = -Infinity, n = 200;
    for (var i = 0; i <= n * t; i++) { var xx = a + (b - a) * i / n, yy = fn(xx); if (isFinite(yy)) { lo = Math.min(lo, yy); hi = Math.max(hi, yy); } }
    var y = fn(x), ax = Math.min(Math.max(0, o.x0), o.x1), ay = Math.min(Math.max(0, o.y0), o.y1);
    Cc.seg(Math.max(a, o.x0), ay, Math.min(x, o.x1), ay, { col: COL.y, w: 8, top: true });
    if (isFinite(lo)) Cc.seg(ax, Math.max(lo, o.y0), ax, Math.min(hi, o.y1), { col: COL.sol, w: 8, top: true });
    Cc.plot(fn, { from: a, to: x, col: op.col || COL.x, n: 300 });
    if (isFinite(y) && y >= o.y0 && y <= o.y1) {
      Cc.seg(x, y, x, ay, { col: COL.y, dash: '4 4', w: 1.6, top: true }); Cc.seg(x, y, ax, y, { col: COL.sol, dash: '4 4', w: 1.6, top: true });
      Cc.pt(x, y, { col: COL.par, r: 6.5 });
    }
    return { lo: lo, hi: hi };
  }

  /* =====================================================================
     UNIDAD 4 · Trigonometría
     ===================================================================== */
  /* lee «7pi/4», «-3π/2», «2.5»: {v: valor, q: [n, d] coeficiente de π si se escribió con π} */
  function leePi(s) { s = String(s == null ? '' : s); var v = X.parseNum(s); if (v == null || !isFinite(v)) return null; var conPi = /π|pi/i.test(s); return { v: v, q: conPi ? X.toFrac(v / Math.PI, 360) : null, pi: conPi }; }
  /* ángulo en radianes como TeX: con π si es múltiplo racional sencillo de π */
  function radTex(x, den) { den = den || 24; return X.toFrac(x / Math.PI, den) ? piTex(x, den) : f(x, 4); }
  var SEN = '\\operatorname{sen}';
  function trig(fn) { return fn === 'cos' ? Math.cos : Math.sin; }
  function trigTex(fn) { return fn === 'cos' ? '\\cos' : SEN; }
  /* svg anidado (para poner un plano junto a otra figura) */
  function anida(svg, x, y, w, h) { return el('svg', { x: x, y: y, width: w, height: h }, svg); }

  Object.assign(X, {
    leePi: leePi, radTex: radTex, SEN: SEN, trig: trig, trigTex: trigTex, anida: anida,
    qTex: qTex, potTex: potTex, expTex: expTex, logOp: logOp, logb: logb, proyecta: proyecta,
    sagital: sagital, conjTex: conjTex, sustTex: sustTex, caja: caja,
    horner: horner, grado: grado, limpia: limpia, polTex: polTex, polTexQ: polTexQ, mulPol: mulPol, desdeRaices: desdeRaices, leePol: leePol, leeLista: leeLista,
    sintetica: sintetica, sintTabla: sintTabla, divisores: divisores, candidatos: candidatos, raicesRac: raicesRac, factorTex: factorTex, agrupa: agrupa,
    bTex: bTex, intTex: intTex, unionTex: unionTex, realesMenos: realesMenos, rangoEst: rangoEst, une: une,
    raicesReales: raicesReales, racional: racional, plotCortes: plotCortes, hueco: hueco,
    binTex: binTex, factPol: factPol, racTex: racTex, domTex: domTex, racVentana: racVentana, racDibuja: racDibuja, racPasos: racPasos,
    piTxt: piTxt, piTex: piTex, radDe: rad, degDe: deg, senExacto: senExacto, cosExacto: cosExacto, tanExacto: tanExacto, refAng: refAng, cuadrante: cuadrante,
    circulo: circulo, PAR: PAR, pc: pc, senTex: senTex, insP: insP, ctlP: ctlP, tablaFx: tablaFx
  });
})();
