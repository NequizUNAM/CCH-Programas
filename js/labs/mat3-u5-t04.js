/* LABORATORIOS · MAT3-U5-T04 (5.4 Problemas de aplicación de la circunferencia) · Aprendizaje 9.
   Rueda de la fortuna (animación), tangente en un punto (EJ), centro dado y tangente a una recta (EJ), por tres puntos (EJ),
   intersección recta-circunferencia (EJ), código de llantas (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, Q = X.Q, T = X.T, vt = X.vtex;
  function leeQ(v, ks) { var o = {}; for (var i = 0; i < ks.length; i++) { var q = Q.parse(v[ks[i]]); if (!q) return null; o[ks[i]] = Q.val(q); } return o; }
  var nt = function (x) { return X.toFrac(x, 200) ? vt(x) : f(x, 4); };

  function labRueda() {
    var raiz = $('#lab-rueda'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), v = { r: 15, H: 18 }, an = null;
    function draw(t) {
      var r = v.r, H = Math.max(v.H, r + 1), Cc = X.cart(svg, { W: 640, H: 380, x0: -26, x1: 26, y0: -2, y1: 42, step: 2, ystep: 2, lstep: 10, lystep: 10, eq: true }); X.recorta(Cc);
      var th = -Math.PI / 2 + 2 * Math.PI * (t == null ? 0.2 : t);
      Cc.seg(-26, 0, 26, 0, { col: '#64748b', w: 3 }); Cc.seg(0, H, -r * 0.55, 0, { col: '#94a3b8', w: 3 }); Cc.seg(0, H, r * 0.55, 0, { col: '#94a3b8', w: 3 });
      X.circDibuja(Cc, 0, H, r, { col: X.COL.x, centro: false });
      for (var j = 0; j < 8; j++) { var a = th + j * Math.PI / 4; Cc.seg(0, H, r * Math.cos(a), H + r * Math.sin(a), { col: '#cbd5e1', w: 1.5 }); Cc.pt(r * Math.cos(a), H + r * Math.sin(a), { col: '#94a3b8', r: 4 }); }
      var P = [r * Math.cos(th), H + r * Math.sin(th)];
      Cc.seg(P[0], 0, P[0], P[1], { col: X.COL.y, w: 2, dash: '5 4' }); Cc.pt(P[0], P[1], { col: X.COL.sol, r: 9, label: '(' + f(P[0], 1) + ', ' + f(P[1], 1) + ')' }); Cc.pt(0, H, { col: '#1f2937', r: 5, label: 'C(0, ' + H + ')' });
      var deg = ((T.deg(th) % 360) + 360) % 360;
      res.innerHTML = '<p class="mb-0">Rueda hipotética: ' + M('x^2 + (y - ' + H + ')^2 = ' + r * r) + '. Con ' + M('\\theta \\approx ' + f(deg, 0) + '^\\circ') + ' la canastilla está a ' + M(f(P[1], 2)) + ' m del suelo. Comprueba: ' + M(f(P[0], 2) + '^2 + (' + f(P[1], 2) + ' - ' + H + ')^2 \\approx ' + f(P[0] * P[0] + Math.pow(P[1] - H, 2), 1)) + '. Altura mínima ' + M(H - r) + ' m y máxima ' + M(H + r) + ' m.</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['r', 'Radio r (m)', 5, 20, 1, 15], ['H', 'Altura del centro H (m)', 6, 24, 1, 18]], function (o) { v = o; if (an) an.stop(); draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(9000, draw); });
  }

  function ejTang() {
    X.ejemplo({
      raiz: '#ej-tang', id: 'MAT3-U5-T04-EJ01', propuesta: { h: '1', k: '-2', r2: '25', px: '4', py: '2' },
      validar: function (v) { var o = leeQ(v, ['h', 'k', 'r2', 'px', 'py']); if (!o) return 'Escribe todos los números.'; if (o.r2 <= 0) return '<b>Restricción:</b> r² > 0.';
        if (Math.abs(Math.pow(o.px - o.h, 2) + Math.pow(o.py - o.k, 2) - o.r2) > 1e-9) return '<b>Restricción:</b> el punto debe estar sobre la circunferencia (sus coordenadas deben satisfacer la ecuación).'; return null; },
      preparar: function (v) { var o = leeQ(v, ['h', 'k', 'r2', 'px', 'py']); o.A = o.px - o.h; o.B = o.py - o.k; o.Rt = X.normGen(o.A, o.B, -(o.A * o.px + o.B * o.py)); return o; },
      resumen: function (o) { return MD(C('sol', X.genRectaTex(o.Rt))); },
      pasos: function (o) { var s = [['Propiedad', 'La tangente en ' + M('P') + ' es perpendicular al radio ' + M('\\overline{CP}') + '.']];
        s.push(['Pendiente del radio', o.A === 0 ? 'El radio es vertical; la tangente será horizontal.' : M('m_{CP} = \\dfrac{' + f(o.py) + ' - ' + X.pvp(o.k) + '}{' + f(o.px) + ' - ' + X.pvp(o.h) + '} = ' + nt(o.B / o.A))]);
        s.push(['Pendiente de la tangente', o.B === 0 ? 'El radio es horizontal: la tangente es vertical, ' + M('x = ' + nt(o.px)) : o.A === 0 ? M('m = 0') : M('m_t = -\\dfrac{1}{m_{CP}} = ' + nt(-o.A / o.B))]);
        if (o.A !== 0 && o.B !== 0) s.push(['Punto-pendiente', M('y - ' + X.pvp(o.py) + ' = ' + nt(-o.A / o.B) + '(x - ' + X.pvp(o.px) + ')')]);
        s.push(['Forma general', M(C('sol', X.genRectaTex(o.Rt)))]); return s; },
      dibujar: function (o, i, raiz) { var r = Math.sqrt(o.r2), Cc = X.plano($('svg.mx-fig', raiz), [[o.h - r, o.k - r], [o.h + r, o.k + r]], { H: 340, marg: 2 }); X.circDibuja(Cc, o.h, o.k, r, { col: X.COL.x });
        Cc.seg(o.h, o.k, o.px, o.py, { col: X.COL.par, w: 2.5 }); if (i < 0 || i >= 2) Cc.recta(o.Rt.A, o.Rt.B, -o.Rt.C, { col: X.COL.sol, w: 3, anim: i === 2 }); Cc.pt(o.px, o.py, { col: X.COL.sol, r: 6, label: 'P' }); }
    });
  }

  function ejCtan() {
    X.ejemplo({
      raiz: '#ej-ctan', id: 'MAT3-U5-T04-EJ02', propuesta: { h: '2', k: '3', A: '3', B: '4', C: '2' },
      validar: function (v) { var o = leeQ(v, ['h', 'k', 'A', 'B', 'C']); if (!o) return 'Escribe todos los números.'; if (o.A === 0 && o.B === 0) return '<b>Restricción:</b> A y B no pueden ser ambos cero.'; if (Math.abs(o.A * o.h + o.B * o.k + o.C) < 1e-12) return '<b>Restricción:</b> el centro no puede estar sobre la recta (el radio sería 0).'; return null; },
      preparar: function (v) { var o = leeQ(v, ['h', 'k', 'A', 'B', 'C']); o.N = o.A * o.h + o.B * o.k + o.C; o.S = o.A * o.A + o.B * o.B; o.r2 = o.N * o.N / o.S; var k2 = o.N / o.S; o.T = [o.h - k2 * o.A, o.k - k2 * o.B]; return o; },
      resumen: function (o) { return MD(C('sol', X.circOrdTex(o.h, o.k, o.r2))); },
      pasos: function (o) { return [['Idea', 'Si la recta es tangente, el radio es la distancia del centro a la recta.'],
        ['Distancia punto-recta', X.rectaABC(o.A, o.B, o.C) + '<br>' + M('r = \\dfrac{|Ah + Bk + C|}{\\sqrt{A^2 + B^2}} = \\dfrac{|' + X.cabc('a', o.A) + '\\cdot' + X.pvp(o.h) + ' + ' + X.cabc('b', o.B) + '\\cdot' + X.pvp(o.k) + ' + ' + X.cabc('c', o.C) + '|}{\\sqrt{' + X.cabc('a', o.A, true) + '^2 + ' + X.cabc('b', o.B, true) + '^2}} = \\dfrac{' + nt(Math.abs(o.N)) + '}{\\sqrt{' + nt(o.S) + '}} = ' + X.raizQ(o.r2))],
        ['Ecuación', M(C('sol', X.circOrdTex(o.h, o.k, o.r2)))], ['Punto de tangencia', 'El pie de la perpendicular desde el centro: ' + M('(' + nt(o.T[0]) + ',\\ ' + nt(o.T[1]) + ')')]]; },
      dibujar: function (o, i, raiz) { var r = Math.sqrt(o.r2), Cc = X.plano($('svg.mx-fig', raiz), [[o.h - r, o.k - r], [o.h + r, o.k + r], o.T], { H: 340, marg: 2 }); Cc.recta(o.A, o.B, -o.C, { col: '#002663', w: 3 }); Cc.pt(o.h, o.k, { col: X.COL.sol, label: 'C' });
        if (i < 0 || i >= 1) Cc.seg(o.h, o.k, o.T[0], o.T[1], { col: X.COL.par, w: 2.5, dash: '6 4' }); if (i < 0 || i >= 2) X.circDibuja(Cc, o.h, o.k, r, { col: X.COL.x, centro: false, anim: i === 2 }); if (i < 0 || i >= 3) Cc.pt(o.T[0], o.T[1], { col: X.COL.par, r: 6, label: 'T' }); }
    });
    X.abcCtl('#ej-ctan', { A: 'a', B: 'b', C: 'c' });
  }

  function det3(m) { return m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]); }
  function ej3p() {
    X.ejemplo({
      raiz: '#ej-3p', id: 'MAT3-U5-T04-EJ03', propuesta: { ax: '1', ay: '1', bx: '5', by: '1', cx: '3', cy: '5' },
      validar: function (v) { var o = leeQ(v, ['ax', 'ay', 'bx', 'by', 'cx', 'cy']); if (!o) return 'Escribe las seis coordenadas.'; if (Math.abs((o.bx - o.ax) * (o.cy - o.ay) - (o.cx - o.ax) * (o.by - o.ay)) < 1e-12) return '<b>Restricción:</b> los tres puntos no deben estar alineados (no hay circunferencia que pase por ellos).'; return null; },
      preparar: function (v) { var o = leeQ(v, ['ax', 'ay', 'bx', 'by', 'cx', 'cy']), P = [[o.ax, o.ay], [o.bx, o.by], [o.cx, o.cy]], Mx = P.map(function (p) { return [p[0], p[1], 1]; }), b = P.map(function (p) { return -(p[0] * p[0] + p[1] * p[1]); }), D0 = det3(Mx);
        var sol = [0, 1, 2].map(function (c) { var Mc = Mx.map(function (row, i) { var r = row.slice(); r[c] = b[i]; return r; }); return det3(Mc) / D0; });
        o.P = P; o.b = b; o.D = sol[0]; o.E = sol[1]; o.F = sol[2]; o.h = -o.D / 2; o.k = -o.E / 2; o.r2 = o.h * o.h + o.k * o.k - o.F; o.Z = X.entera({ A: 1, C: 1, D: o.D, E: o.E, F: o.F }); return o; },
      resumen: function (o) { return MD(C('sol', X.circOrdTex(o.h, o.k, o.r2)) + '\\qquad ' + X.genTex(o.Z.G)); },
      pasos: function (o) { return [['Planteamiento', 'Cada punto satisface ' + M('x^2 + y^2 + Dx + Ey + F = 0') + ':'],
        ['Sistema 3×3', M('\\begin{cases}' + o.P.map(function (p, i) { return X.terms([[p[0], 'D'], [p[1], 'E'], [1, 'F']]) + ' = ' + nt(o.b[i]); }).join('\\\\ ') + '\\end{cases}')],
        ['Resuelve (eliminación o Cramer)', M('D = ' + nt(o.D) + ',\\ E = ' + nt(o.E) + ',\\ F = ' + nt(o.F))],
        ['Ecuación general', M(X.genTex(o.Z.G))],
        ['Centro y radio', M('C\\left(-\\tfrac{D}{2},\\ -\\tfrac{E}{2}\\right) = (' + nt(o.h) + ',\\ ' + nt(o.k) + '),\\ r^2 = ' + nt(o.r2)) + ' ⇒ ' + M(C('sol', X.circOrdTex(o.h, o.k, o.r2)))],
        ['Otra forma de verlo', 'El centro es el <b>circuncentro</b>: el corte de las mediatrices de ' + M('\\overline{AB}') + ' y ' + M('\\overline{BC}') + ' (unidad 3).']]; },
      dibujar: function (o, i, raiz) { var r = Math.sqrt(o.r2), Cc = X.plano($('svg.mx-fig', raiz), [[o.h - r, o.k - r], [o.h + r, o.k + r]], { H: 340, marg: 1 });
        if (i < 0 || i >= 4) X.circDibuja(Cc, o.h, o.k, r, { col: X.COL.x, anim: i === 4 }); ['A', 'B', 'C'].forEach(function (l, j) { Cc.pt(o.P[j][0], o.P[j][1], { col: '#002663', label: l }); }); }
    });
  }

  function ejRc() {
    X.ejemplo({
      raiz: '#ej-rc', id: 'MAT3-U5-T04-EJ04', propuesta: { h: '0', k: '0', r2: '25', A: '1', B: '-1', C: '1' },
      validar: function (v) { var o = leeQ(v, ['h', 'k', 'r2', 'A', 'B', 'C']); if (!o) return 'Escribe todos los números.'; if (o.r2 <= 0) return '<b>Restricción:</b> r² > 0.'; if (o.A === 0 && o.B === 0) return '<b>Restricción:</b> A y B no pueden ser ambos cero.'; return null; },
      preparar: function (v) { var o = leeQ(v, ['h', 'k', 'r2', 'A', 'B', 'C']), sol = [];
        if (o.B !== 0) { o.m = -o.A / o.B; o.q = -o.C / o.B; var q2 = o.q - o.k; o.a = 1 + o.m * o.m; o.b = -2 * o.h + 2 * o.m * q2; o.c = o.h * o.h + q2 * q2 - o.r2; o.Dl = o.b * o.b - 4 * o.a * o.c;
          if (o.Dl > 1e-9) { var s = Math.sqrt(o.Dl); [(-o.b - s) / (2 * o.a), (-o.b + s) / (2 * o.a)].forEach(function (x) { sol.push([x, o.m * x + o.q]); }); } else if (Math.abs(o.Dl) <= 1e-9) { var x = -o.b / (2 * o.a); sol.push([x, o.m * x + o.q]); } }
        else { o.x0 = -o.C / o.A; var w = o.r2 - Math.pow(o.x0 - o.h, 2); o.w = w; if (w > 1e-9) sol.push([o.x0, o.k - Math.sqrt(w)], [o.x0, o.k + Math.sqrt(w)]); else if (Math.abs(w) <= 1e-9) sol.push([o.x0, o.k]); }
        o.sol = sol; o.d = Math.abs(o.A * o.h + o.B * o.k + o.C) / Math.sqrt(o.A * o.A + o.B * o.B); return o; },
      resumen: function (o) { return '<p class="mb-0 fs-5">' + (o.sol.length ? M(C('sol', o.sol.map(function (P) { return '(' + nt(P[0]) + ',\\ ' + nt(P[1]) + ')'; }).join(',\\ '))) : M(C('sol', '\\text{No se cortan}'))) + ' · ' + ['exterior', 'tangente', 'secante'][o.sol.length] + '</p>'; },
      pasos: function (o) { var s = [['Sistema', M('\\begin{cases}' + X.circOrdTex(o.h, o.k, o.r2) + '\\\\ ' + X.genRectaTex({ A: o.A, B: o.B, C: o.C }) + '\\end{cases}') + '<br>Recta: ' + X.rectaABC(o.A, o.B, o.C)]];
        if (o.B !== 0) { var qa = +f(o.a, 6), qb = +f(o.b, 6), qc = +f(o.c, 6); s.push(['Despeja y', M('y = -\\dfrac{A}{B}x - \\dfrac{C}{B} = ' + X.terms([[o.m, 'x'], [o.q, '']]))]); s.push(['Sustituye y ordena', M(X.terms([[qa, 'x^2'], [qb, 'x'], [qc, '']]) + ' = 0') + '<br>' + X.cuadABC(qa, qb, qc)]); s.push(['Discriminante', M(X.discABC(qa, qb, qc, o.Dl)) + (o.Dl > 1e-9 ? ' > 0' : Math.abs(o.Dl) <= 1e-9 ? ' = 0' : ' < 0')]); }
        else s.push(['Recta vertical', M('x = ' + nt(o.x0)) + ' ⇒ ' + M('(y - ' + X.pvp(o.k) + ')^2 = ' + nt(o.w))]);
        s.push(['Puntos', o.sol.length ? o.sol.map(function (P) { return M('(' + nt(P[0]) + ',\\ ' + nt(P[1]) + ')'); }).join(' y ') : 'No hay soluciones reales.']);
        s.push(['Comprueba con la distancia', M('d(C, \\ell) \\approx ' + f(o.d, 4)) + ' ' + (o.sol.length === 2 ? '<' : o.sol.length === 1 ? '=' : '>') + ' ' + M('r \\approx ' + f(Math.sqrt(o.r2), 4)) + ' ✔']); return s; },
      dibujar: function (o, i, raiz) { var r = Math.sqrt(o.r2), Cc = X.plano($('svg.mx-fig', raiz), [[o.h - r, o.k - r], [o.h + r, o.k + r]], { H: 340, marg: 2 }); X.circDibuja(Cc, o.h, o.k, r, { col: X.COL.x, etq: false });
        Cc.recta(o.A, o.B, -o.C, { col: X.COL.y, w: 3 }); if (i < 0 || i >= 3) o.sol.forEach(function (P) { Cc.pt(P[0], P[1], { col: X.COL.sol, r: 7 }); }); }
    });
    X.abcCtl('#ej-rc', { A: 'a', B: 'b', C: 'c' });
  }

  function ejLlanta() {
    X.ejemplo({
      raiz: '#ej-llanta', id: 'MAT3-U5-T04-EJ05', propuesta: { w: '205', ar: '55', rin: '16' },
      validar: function (v) { var o = X.nums(v, ['w', 'ar', 'rin']); if (!o) return 'Escribe ancho, relación de aspecto y rin.'; if (o.w <= 0 || o.ar <= 0 || o.rin <= 0) return '<b>Restricción:</b> valores positivos.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['w', 'ar', 'rin']); o.fl = o.w * o.ar / 100; o.rr = o.rin * 25.4 / 2; o.R = o.rr + o.fl; return o; },
      resumen: function (o) { return MD(C('sol', 'x^2 + y^2 = ' + f(o.R, 2) + '^2 \\approx ' + f(o.R * o.R, 0)) + '\\qquad \\text{diámetro} \\approx ' + f(2 * o.R, 1) + '\\ \\text{mm}'); },
      pasos: function (o) { return [['Lee el código', M(o.w + '/' + o.ar + '\\ \\text{R}' + o.rin) + ': ancho ' + o.w + ' mm; el flanco mide el ' + o.ar + ' % del ancho; rin de ' + o.rin + ' pulgadas.'],
        ['Altura del flanco', M(o.w + '\\times' + f(o.ar / 100, 2) + ' = ' + f(o.fl, 2)) + ' mm'],
        ['Radio del rin', M('\\dfrac{' + o.rin + '\\times 25.4}{2} = ' + f(o.rr, 2)) + ' mm'],
        ['Radio exterior', M('R = ' + f(o.rr, 2) + ' + ' + f(o.fl, 2) + ' = ' + f(o.R, 2)) + ' mm'],
        ['Ecuaciones (centro en el origen)', 'Borde exterior ' + M(C('sol', 'x^2 + y^2 = ' + f(o.R, 2) + '^2')) + ' y borde del rin ' + M('x^2 + y^2 = ' + f(o.rr, 2) + '^2') + ': circunferencias <b>concéntricas</b>.'],
        ['Una aplicación', 'En una vuelta la llanta avanza su perímetro: ' + M('2\\pi R \\approx ' + f(2 * Math.PI * o.R / 1000, 3)) + ' m.']]; },
      dibujar: function (o, i, raiz) { var L = o.R * 1.15, Cc = X.cart($('svg.mx-fig', raiz), { W: 640, H: 340, x0: -L, x1: L, y0: -L * 0.95, y1: L * 0.95, step: 50, ystep: 50, lstep: 100, lystep: 100, eq: true }); X.recorta(Cc);
        X.circDibuja(Cc, 0, 0, o.R, { col: '#1f2937', w: 4, fill: '#334155', centro: false }); X.circDibuja(Cc, 0, 0, o.rr, { col: '#94a3b8', w: 3, fill: '#e2e8f0', centro: false });
        Cc.seg(0, 0, o.rr, 0, { col: X.COL.x, w: 3 }); Cc.seg(o.rr, 0, o.R, 0, { col: X.COL.par, w: 3 }); Cc.txt(o.rr / 2, 0, 'rin ' + f(o.rr, 0), { dy: -8, col: X.COL.x }); Cc.txt((o.rr + o.R) / 2, 0, 'flanco', { dy: 18, col: X.COL.par }); Cc.pt(0, 0, { col: X.COL.sol, r: 4 }); }
    });
  }

  var gens = [
    function () { var t = R.pick([[3, 4], [5, 12], [6, 8]]), r2 = t[0] * t[0] + t[1] * t[1], Rt = X.normGen(t[0], t[1], -r2); return { enun: 'Tangente a ' + M('x^2 + y^2 = ' + r2) + ' en ' + M('(' + t[0] + ',\\ ' + t[1] + ')') + ' en la forma ' + M('Ax + By + C = 0') + ' (enteros sin factor común, A > 0).', campos: [{ et: 'A', v: Rt.A }, { et: 'B', v: Rt.B }, { et: 'C', v: Rt.C }], resp: [['Normal = radio', M(t[0] + 'x + ' + t[1] + 'y = ' + r2)]] }; },
    function () { var t = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), h = R.int(-3, 3), k = R.int(-3, 3), m = R.int(1, 3), Cn = m * t[2] - t[0] * h - t[1] * k;
      return { enun: 'Radio de la circunferencia con centro ' + M(X.ptx([h, k])) + ' tangente a ' + M(X.genRectaTex({ A: t[0], B: t[1], C: Cn })) + '.', campos: [{ et: 'r', v: m }], resp: [['Distancia', M('r = \\dfrac{|' + t[0] + X.pvp(h) + ' + ' + t[1] + X.pvp(k) + ' + ' + X.pvp(Cn) + '|}{' + t[2] + '} = ' + m)]] }; },
    function () { var r = R.int(5, 15), H = r + R.int(1, 5); return { enun: 'Una rueda de la fortuna (hipotética) tiene radio ' + r + ' m y su centro a ' + H + ' m del suelo. ¿A qué altura está una canastilla a 90° del punto más bajo (al nivel del centro)? ¿Y la altura máxima?', campos: [{ et: 'y (90°)', v: H }, { et: 'y máx', v: H + r }], resp: [['Ecuación', M('x^2 + (y - ' + H + ')^2 = ' + r * r) + '; con ' + M('x = ' + r) + ', ' + M('y = ' + H) + '; el punto más alto es ' + M('(0,\\ ' + (H + r) + ')')]] }; },
    function () { return X.opcion('Si la distancia del centro de una circunferencia a una recta es menor que el radio, la recta es…', 'secante (2 puntos de corte)', ['tangente', 'exterior', 'el diámetro'], [['Comparar', 'd < r: secante; d = r: tangente; d > r: exterior.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labRueda, ejTang, ejCtan, ej3p, ejRc, ejLlanta, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
