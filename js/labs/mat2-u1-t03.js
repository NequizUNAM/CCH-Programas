/* LABORATORIOS · MAT2-U1-T03 (1.3 Métodos algebraicos) · Aprendizajes 4, 5, 6 y 7.
   Fichas de álgebra (animación), factorización (EJ), cuadrado de al-Juarismi (animación), TCP (EJ),
   deducción de la fórmula general en paralelo (EJ), fórmula general (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, P = X.polyTex;
  var qt = function (k) { return Q.tex(k); }, pq = function (k) { return k[0] < 0 ? '\\left(' + Q.tex(k) + '\\right)' : Q.tex(k); };

  /* ---------- 4. Fichas de álgebra ---------- */
  function labFact() {
    var raiz = $('#lab-fact'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), an = null;
    var bt = document.createElement('div'); bt.className = 'd-flex flex-wrap gap-2 mt-2'; bt.innerHTML = '<button type="button" class="btn-lab" data-accion="play">⏵ Acomodar en rectángulo</button>'; $('.ctl', raiz).after(bt);
    var m = 3, n = 2;
    function draw(t) {
      var G = X.geo(svg, 640, 270), U = 22, XL = 118, x0 = 20, y0 = 28, tiles = [];
      tiles.push({ s: [x0, y0, XL, XL], e: [x0, y0, XL, XL], c: X.COL.x, l: 'x²' });
      for (var i = 0; i < m + n; i++) { var s0 = [x0 + XL + 14 + i * (U + 6), y0, U, XL];
        tiles.push(i < m ? { s: s0, e: [x0 + XL + i * U, y0, U, XL], c: X.COL.y, l: 'x' } : { s: s0, e: [x0, y0 + XL + (i - m) * U, XL, U], c: X.COL.y, l: 'x' }); }
      var bx = x0 + XL + 14 + (m + n) * (U + 6) + 12;
      for (var j = 0; j < m * n; j++) tiles.push({ s: [bx + (j % 3) * (U + 4), y0 + Math.floor(j / 3) * (U + 4), U, U], e: [x0 + XL + (j % m) * U, y0 + XL + Math.floor(j / m) * U, U, U], c: X.COL.par, l: '' });
      tiles.forEach(function (k) { var r = k.s.map(function (v, q) { return v + (k.e[q] - v) * t; });
        G.poly([[r[0], r[1]], [r[0] + r[2], r[1]], [r[0] + r[2], r[1] + r[3]], [r[0], r[1] + r[3]]], { col: k.c, fill: k.c === X.COL.x ? 'rgba(21,101,192,.25)' : k.c === X.COL.y ? 'rgba(46,125,50,.25)' : 'rgba(239,108,0,.35)', w: 1.5 });
        if (k.l === 'x²') G.txt([r[0] + r[2] / 2, r[1] + r[3] / 2 + 6], 'x²', { col: X.COL.x }); });
      if (t > 0.98) { G.txt([x0 + (XL + m * U) / 2, y0 - 8], 'x + ' + m, { col: X.COL.sol }); G.txt([x0 + XL + m * U + 10, y0 + (XL + n * U) / 2], 'x + ' + n, { col: X.COL.sol, anchor: 'start' }); }
      res.innerHTML = MD(P(1, m + n, m * n) + (t > 0.98 ? ' = ' + C('sol', '(x + ' + m + ')(x + ' + n + ')') : '')) + '<p class="mb-0">' + (m + n) + ' tiras de ' + M('x') + ' y ' + (m * n) + ' cuadritos: dos números con <b>suma</b> ' + (m + n) + ' y <b>producto</b> ' + (m * n) + ' son ' + m + ' y ' + n + '. Por el producto cero, ' + M(P(1, m + n, m * n) + ' = 0') + ' tiene soluciones ' + M(C('sol', 'x = -' + m)) + ' y ' + M(C('sol', 'x = -' + n)) + '.</p>';
      Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['m', 'm', 1, 6, 1, 3], ['n', 'n', 1, 6, 1, 2]], function (v) { if (an) an.stop(); m = v.m; n = v.n; draw(0); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(1800, function (t) { draw(X.suave(t)); }); });
  }

  /* busca m, n enteros con m·n = ac y m + n = b */
  function parAC(a, b, c) { var ac = a * c, lim = Math.abs(ac), pares = [];
    for (var d = 1; d <= lim; d++) if (lim % d === 0) [1, -1].forEach(function (sg) { var m = sg * d, n = ac / m; if (m <= n) pares.push([m, n]); });
    var hall = pares.filter(function (p) { return p[0] + p[1] === b; })[0] || null;
    var vis = pares.slice().sort(function (p, q) { return Math.abs(p[0] + p[1] - b) - Math.abs(q[0] + q[1] - b); }).slice(0, 8).sort(function (p, q) { return p[0] - q[0]; });
    return { pares: vis, hall: hall }; }
  function lin(A, B, v) { v = v || 'x'; return (A === 1 ? '' : A === -1 ? '-' : A) + v + X.term(B, ''); }
  function ejFact() {
    X.ejemplo({
      raiz: '#ej-fact', id: 'MAT2-U1-T03-EJ01', propuesta: { a: '1', b: '-5', c: '6' },
      validar: function (v) { var k = [v.a, v.b, v.c].map(Number); if ([v.a, v.b, v.c].some(function (s) { return s.trim() === '' || !Number.isInteger(+s); })) return 'Escribe enteros en a, b y c.'; if (k[0] === 0) return '<b>Restricción:</b> a ≠ 0.'; if (k.some(function (z) { return Math.abs(z) > 400; })) return 'Usa coeficientes entre −400 y 400.'; return null; },
      preparar: function (v) { var a = +v.a, b = +v.b, c = +v.c, o = { a: a, b: b, c: c, e: P(a, b, c) + ' = 0' };
        if (c === 0) { o.caso = 'comun'; return o; }
        var r = parAC(a, b, c); o.pares = r.pares; o.h = r.hall; if (!o.h) { o.caso = 'no'; o.rz = X.raices(a, b, c); return o; }
        var m = o.h[0], n = o.h[1], g1 = X.gcd(a, m) * (a < 0 ? -1 : 1), A = a / g1, B = m / g1, g2 = n / A;
        o.caso = 'ac'; o.m = m; o.n = n; o.f1 = [A, B]; o.f2 = [g1, g2]; o.x = [Q.F(-B, A), Q.F(-g2, g1)]; return o; },
      resumen: function (o) { return o.caso === 'no' ? MD('\\text{No se factoriza con enteros}') : o.caso === 'comun' ? MD(C('sol', 'x\\left(' + lin(o.a, o.b) + '\\right) = 0')) : MD(C('sol', '\\left(' + lin(o.f1[0], o.f1[1]) + '\\right)\\left(' + lin(o.f2[0], o.f2[1]) + '\\right) = 0')); },
      pasos: function (o) {
        var S = [['Ecuación igualada a cero', MD(o.e) + X.cuadABC(o.a, o.b, o.c)]];
        if (o.caso === 'comun') { var x2 = Q.F(-o.b, o.a); S.push(['Factor común x', MD('x\\left(' + lin(o.a, o.b) + '\\right) = 0')], ['Producto cero', M('x = 0') + ' o ' + M(lin(o.a, o.b) + ' = 0')], ['Soluciones', MD(C('sol', 'x_1 = 0,\\qquad x_2 = ' + qt(x2)))]); return S; }
        S.push(['Busca dos números', 'con producto ' + M('ac = ' + X.cabc('a', o.a, true) + X.cabc('c', o.c, true) + ' = ' + C('par', o.a * o.c)) + ' y suma ' + M('b = ' + X.cabc('b', o.b)) + ':' +
          X.htable(['m', 'n', 'm + n'], o.pares.slice(0, 8).map(function (p) { var ok = o.h && p[0] === o.h[0] && p[1] === o.h[1]; return [{ v: p[0], c: ok ? 'hl' : '' }, { v: p[1], c: ok ? 'hl' : '' }, { v: (p[0] + p[1]) + (ok ? ' ✔' : ''), c: ok ? 'hl' : '' }]; }))]);
        if (o.caso === 'no') { S.push(['Conclusión', '<div class="tarjeta tarjeta--alerta">Ninguna pareja suma ' + o.b + ': el trinomio <b>no se factoriza con enteros</b> (' + M('D = ' + o.rz.D) + ' no es cuadrado perfecto). Usa completar el TCP o la fórmula general' + (o.rz.tipo === 'complejas' ? '; de hecho, no tiene soluciones reales.' : ': ' + M('x = ' + o.rz.tpm) + '.') + '</div>']); return S; }
        if (o.a !== 1) S.push(['Separa el término lineal', MD(o.a + 'x^2 ' + X.term(o.m, 'x') + X.term(o.n, 'x') + X.term(o.c, '') + ' = 0')], ['Agrupa y saca factor común', MD(lin(o.f2[0], 0) + '\\left(' + lin(o.f1[0], o.f1[1]) + '\\right) ' + (o.f2[1] < 0 ? '-' : '+') + ' ' + Math.abs(o.f2[1]) + '\\left(' + lin(o.f1[0], o.f1[1]) + '\\right) = 0')]);
        S.push(['Factoriza', MD('\\left(' + lin(o.f1[0], o.f1[1]) + '\\right)\\left(' + lin(o.f2[0], o.f2[1]) + '\\right) = 0')]);
        S.push(['Producto cero: cada factor = 0', M(lin(o.f1[0], o.f1[1]) + ' = 0') + ' o ' + M(lin(o.f2[0], o.f2[1]) + ' = 0')]);
        S.push(['Soluciones', MD(C('sol', 'x_1 = ' + qt(o.x[0]) + ',\\qquad x_2 = ' + qt(o.x[1])))]);
        var v1 = Q.val(o.x[0]); S.push(['Comprobación', M(P(o.a, o.b, o.c).replace(/x/g, '(' + X.fmt(v1, 4) + ')') + ' = ' + X.fmt(o.a * v1 * v1 + o.b * v1 + o.c, 6)) + ' ✔']);
        return S;
      }
    });
  }

  /* ---------- 5. Cuadrado de al-Juarismi ---------- */
  function labTcp() {
    var raiz = $('#lab-tcp'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), an = null, b = 10, c = 39;
    function draw(t) {
      var r = X.raices(1, b, -c), x = r.x1, h = b / 2, s = 250 / (x + h), x0 = 40, y0 = 30, G = X.geo(svg, 640, 320);
      G.poly([[x0, y0], [x0 + x * s, y0], [x0 + x * s, y0 + x * s], [x0, y0 + x * s]], { col: X.COL.x, fill: 'rgba(21,101,192,.22)' }); G.txt([x0 + x * s / 2, y0 + x * s / 2 + 6], 'x²', { col: X.COL.x });
      var t1 = Math.min(1, t / 0.55), t2 = Math.max(0, (t - 0.6) / 0.4);
      var A1 = [x0 + x * s, y0], B0 = [x0 + x * s + h * s, y0], B1 = [x0, y0 + x * s];
      G.poly([[A1[0], A1[1]], [A1[0] + h * s, A1[1]], [A1[0] + h * s, A1[1] + x * s], [A1[0], A1[1] + x * s]], { col: X.COL.y, fill: 'rgba(46,125,50,.22)' }); G.txt([A1[0] + h * s / 2, A1[1] + x * s / 2 + 5], X.fmt(h) + 'x', { col: X.COL.y });
      var pp = [B0[0] + (B1[0] - B0[0]) * t1, B0[1] + (B1[1] - B0[1]) * t1], wd = h * s + (x * s - h * s) * t1, ht = x * s + (h * s - x * s) * t1;
      G.poly([[pp[0], pp[1]], [pp[0] + wd, pp[1]], [pp[0] + wd, pp[1] + ht], [pp[0], pp[1] + ht]], { col: X.COL.y, fill: 'rgba(46,125,50,.22)' }); G.txt([pp[0] + wd / 2, pp[1] + ht / 2 + 5], X.fmt(h) + 'x', { col: X.COL.y });
      if (t2 > 0) { var e = G.poly([[x0 + x * s, y0 + x * s], [x0 + (x + h) * s, y0 + x * s], [x0 + (x + h) * s, y0 + (x + h) * s], [x0 + x * s, y0 + (x + h) * s]], { col: X.COL.par, fill: 'rgba(239,108,0,.4)', dash: '6 4' }); e.style.opacity = t2; G.txt([x0 + (x + h / 2) * s, y0 + (x + h / 2) * s + 5], X.fmt(h * h), { col: X.COL.par }); }
      if (t >= 1) { G.txt([x0 + (x + h) * s / 2, y0 - 10], 'x + ' + X.fmt(h), { col: X.COL.sol }); }
      var px = 340;
      [['x² + ' + b + 'x = ' + c, t >= 0], ['x² + 2·(' + X.fmt(h) + 'x) = ' + c, t1 >= 1], ['x² + ' + b + 'x + ' + X.fmt(h * h) + ' = ' + c + ' + ' + X.fmt(h * h), t2 >= 1], ['(x + ' + X.fmt(h) + ')² = ' + X.fmt(c + h * h), t2 >= 1], ['x + ' + X.fmt(h) + ' = ' + X.fmt(Math.sqrt(c + h * h), 4), t2 >= 1], ['x = ' + X.fmt(x, 4), t2 >= 1]].forEach(function (L, i) { if (L[1]) G.txt([px, 60 + i * 38], L[0], { anchor: 'start', col: i === 5 ? X.COL.sol : '#1f2937' }); });
      res.innerHTML = '<p class="mb-0">El rectángulo de ' + M(b + 'x') + ' se parte en dos franjas de ' + M(X.fmt(h) + 'x') + ' que se pegan a dos lados del cuadrado. Para cerrar el cuadrado grande falta la esquina ' + M('\\left(\\tfrac{' + b + '}{2}\\right)^2 = ' + X.fmt(h * h)) + ', que se suma en <b>ambos</b> lados. La solución positiva es ' + M(C('sol', 'x = ' + (r.exacta ? r.t1 : r.t1 + '\\approx ' + X.fmt(x, 4)))) + '; la negativa, ' + M(X.fmt(r.x2, 4)) + ', no se ve en el dibujo (al-Juarismi no la consideraba).</p>';
      Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['b', 'b (coeficiente de x)', 2, 16, 2, 10], ['c', 'Lado derecho', 5, 120, 1, 39]], function (v) { if (an) an.stop(); b = v.b; c = v.c; draw(1); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(3200, function (t) { draw(t); }); });
    $('[data-accion="reset"]', raiz).addEventListener('click', function () { if (an) an.stop(); draw(0); });
  }

  function leeABC(v) { if ([v.a, v.b, v.c].some(function (s) { return s.trim() === '' || !Number.isInteger(+s); })) return 'Escribe enteros en a, b y c.'; if (+v.a === 0) return '<b>Restricción:</b> a ≠ 0 (si no, la ecuación es lineal).'; if ([v.a, v.b, v.c].some(function (s) { return Math.abs(+s) > 500; })) return 'Usa coeficientes entre −500 y 500.'; return null; }
  function ejTcp() {
    X.ejemplo({
      raiz: '#ej-tcp', id: 'MAT2-U1-T03-EJ02', propuesta: { a: '1', b: '10', c: '-39' }, validar: leeABC,
      preparar: function (v) { var a = +v.a, b = +v.b, c = +v.c, B = Q.F(b, a), Cq = Q.F(c, a), h = Q.div(B, [2, 1]), K = Q.add(Q.neg(Cq), Q.mul(h, h)); return { a: a, b: b, c: c, B: B, Cq: Cq, h: h, K: K, rz: X.raices(a, b, c) }; },
      resumen: function (o) { var r = o.rz; return MD(r.tipo === 'complejas' ? C('sol', 'x = ' + r.tpm) + '\\ \\ (\\text{complejas})' : r.tipo === 'doble' ? C('sol', 'x = ' + r.t1) : C('sol', 'x_1 = ' + r.t1 + ',\\quad x_2 = ' + r.t2)); },
      pasos: function (o) {
        var S = [['Ecuación', MD(P(o.a, o.b, o.c) + ' = 0') + X.cuadABC(o.a, o.b, o.c)]], bx =Q.tex(o.B) === '0' ? '' : X.coefTex(o.B, 'x', false);
        if (o.a !== 1) S.push(['Divide entre a = ' + o.a + ' (inverso multiplicativo)', MD(P(1, o.B, o.Cq) + ' = 0')]);
        S.push(['Deja los términos con x a la izquierda', MD('x^2' + bx + ' = ' + qt(Q.neg(o.Cq)))]);
        S.push(['Suma la mitad del coeficiente de x, al cuadrado', M('\\left(\\dfrac{' + qt(o.B) + '}{2}\\right)^2 = ' + pq(o.h) + '^2 = ' + C('par', qt(Q.mul(o.h, o.h)))) + MD('x^2' + bx + ' + ' + qt(Q.mul(o.h, o.h)) + ' = ' + qt(Q.neg(o.Cq)) + ' + ' + qt(Q.mul(o.h, o.h)))]);
        S.push(['Factoriza el TCP', MD(X.binTex(Q.neg(o.h)) + '^2 = ' + C('par', qt(o.K)))]);
        var r = o.rz;
        if (o.K[0] < 0) { var s = X.sqrtQ(Q.neg(o.K)); S.push(['Raíz cuadrada', '<div class="tarjeta tarjeta--alerta">' + M(qt(o.K) + ' < 0') + ': no hay soluciones reales. Con ' + M('i = \\sqrt{-1}') + ': ' + M(X.binTex(Q.neg(o.h)) + ' = \\pm ' + s.tex + 'i') + ', así ' + M(C('sol', 'x = ' + r.tpm)) + '.</div>']); return S; }
        if (o.K[0] === 0) { S.push(['Raíz cuadrada', M(X.binTex(Q.neg(o.h)) + ' = 0') + ' → solución doble ' + M(C('sol', 'x = ' + qt(Q.neg(o.h))))]); return S; }
        var sq = X.sqrtQ(o.K); S.push(['Propiedad de la raíz cuadrada (±)', MD(X.binTex(Q.neg(o.h)) + ' = \\pm\\sqrt{' + qt(o.K) + '} = \\pm ' + sq.tex)]);
        S.push(['Despeja x', MD('x = ' + qt(Q.neg(o.h)) + ' \\pm ' + sq.tex)]);
        S.push(['Soluciones', MD(C('sol', 'x_1 = ' + r.t1 + ',\\qquad x_2 = ' + r.t2)) + (r.exacta ? '' : '<small>' + M('x_1 \\approx ' + X.fmt(r.x1, 4) + ',\\ x_2 \\approx ' + X.fmt(r.x2, 4)) + '</small>')]);
        return S;
      }
    });
  }

  /* ---------- 6. Deducción paralela ---------- */
  function dos(g, n) { return '<div class="mx-grid2"><div><small class="text-body-secondary">General</small>' + MD(g) + '</div><div><small class="text-body-secondary">Tu ecuación</small>' + MD(n) + '</div></div>'; }
  function ejDeduce() {
    X.ejemplo({
      raiz: '#ej-deduce', id: 'MAT2-U1-T03-EJ03', propuesta: { a: '2', b: '3', c: '-2' }, validar: leeABC,
      preparar: function (v) { var a = +v.a, b = +v.b, c = +v.c; return { a: a, b: b, c: c, B: Q.F(b, a), Cq: Q.F(c, a), h: Q.F(b, 2 * a), D: b * b - 4 * a * c, rz: X.raices(a, b, c) }; },
      pasos: function (o) {
        var h2 = Q.mul(o.h, o.h), bx = X.coefTex(o.B, 'x', false), r = o.rz;
        return [
          ['Forma general', dos('ax^2 + bx + c = 0', P(o.a, o.b, o.c) + ' = 0') + X.cuadABC(o.a, o.b, o.c)],
          ['Divide entre a', dos('x^2 + \\dfrac{b}{a}x + \\dfrac{c}{a} = 0', P(1, o.B, o.Cq) + ' = 0')],
          ['Pasa el término independiente', dos('x^2 + \\dfrac{b}{a}x = -\\dfrac{c}{a}', 'x^2' + bx + ' = ' + qt(Q.neg(o.Cq)))],
          ['Suma la mitad del coeficiente de x, al cuadrado', dos('x^2 + \\dfrac{b}{a}x + \\dfrac{b^2}{4a^2} = \\dfrac{b^2}{4a^2} - \\dfrac{c}{a}', 'x^2' + bx + ' + ' + qt(h2) + ' = ' + qt(h2) + ' ' + (o.Cq[0] > 0 ? '- ' : '+ ') + Q.tex([Math.abs(o.Cq[0]), o.Cq[1]]))],
          ['Factoriza y usa denominador común 4a²', dos('\\left(x + \\dfrac{b}{2a}\\right)^2 = \\dfrac{b^2 - 4ac}{4a^2}', X.binTex(Q.neg(o.h)) + '^2 = \\dfrac{' + o.D + '}{' + 4 * o.a * o.a + '}')],
          ['Raíz cuadrada (±), con √(4a²) = 2|a|', dos('x + \\dfrac{b}{2a} = \\pm\\dfrac{\\sqrt{b^2 - 4ac}}{2a}', o.D < 0 ? '\\sqrt{' + o.D + '}\\ \\text{no es real}' : 'x ' + (o.h[0] < 0 ? '- ' : '+ ') + Q.tex([Math.abs(o.h[0]), o.h[1]]) + ' = \\pm\\dfrac{\\sqrt{' + o.D + '}}{' + 2 * Math.abs(o.a) + '}')],
          ['Despeja x: ¡la fórmula general!', dos(C('sol', 'x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}'), r.tipo === 'complejas' ? 'x = ' + r.tpm : r.tipo === 'doble' ? 'x = ' + r.t1 : 'x = ' + (r.tpm || (r.t1 + ',\\ ' + r.t2)))]
        ];
      }
    });
  }

  /* ---------- 7. Fórmula general ---------- */
  function ejFormula() {
    X.ejemplo({
      raiz: '#ej-formula', id: 'MAT2-U1-T03-EJ04', propuesta: { a: '3', b: '-5', c: '-2' }, validar: leeABC,
      preparar: function (v) { return X.raices(+v.a, +v.b, +v.c); },
      resumen: function (r) { return MD(r.tipo === 'complejas' ? C('sol', 'x = ' + r.tpm) : r.tipo === 'doble' ? C('sol', 'x = ' + r.t1) : C('sol', 'x_1 = ' + r.t1 + ',\\quad x_2 = ' + r.t2)); },
      pasos: function (r) {
        var a = r.a, b = r.b, c = r.c, p = X.par, S = [['Identifica (con signo)', X.cuadABC(a, b, c)],
          ['Sustituye entre paréntesis', MD('x = \\dfrac{-' + X.cabc('b', b, true) + ' \\pm \\sqrt{' + X.cabc('b', b, true) + '^2 - 4' + X.cabc('a', a, true) + X.cabc('c', c, true) + '}}{2' + X.cabc('a', a, true) + '}')],
          ['Discriminante', MD('b^2 - 4ac = ' + b * b + ' ' + (4 * a * c > 0 ? '- ' + 4 * a * c : '+ ' + (-4 * a * c)) + ' = ' + C('par', r.D))]];
        if (r.tipo === 'complejas') { S.push(['Raíz de un negativo', '<div class="tarjeta tarjeta--alerta">' + M('\\sqrt{' + r.D + '} = ' + X.raizTex(-r.D) + 'i') + ': no hay soluciones reales; las complejas son ' + M(C('sol', 'x = ' + r.tpm)) + '.</div>']); return S; }
        S.push(['Simplifica la raíz', M('\\sqrt{' + r.D + '} = ' + X.raizTex(r.D)) + MD('x = \\dfrac{' + (-b) + ' \\pm ' + X.raizTex(r.D) + '}{' + 2 * a + '}')]);
        S.push(['Separa + y −', MD(C('sol', 'x_1 = ' + r.t1) + ',\\qquad ' + C('sol', 'x_2 = ' + r.t2)) + (r.exacta ? '' : '<small>' + M('x_1 \\approx ' + X.fmt(r.x1, 4) + ',\\ x_2 \\approx ' + X.fmt(r.x2, 4)) + '</small>')]);
        S.push(['Comprobación (suma y producto)', M('x_1 + x_2 = ' + X.fmt(r.x1 + r.x2, 6) + ' = -\\dfrac{b}{a}') + ' y ' + M('x_1 x_2 = ' + X.fmt(r.x1 * r.x2, 6) + ' = \\dfrac{c}{a}') + ' ✔']);
        return S;
      },
      dibujar: function (r, i, raiz) { X.parabola($('svg.mx-fig', raiz), { a: r.a, b: r.b, c: r.c, H: 280, anim: i < 0 }); }
    });
  }

  var gens = [
    function () { var p = R.int(-9, 9) || 2, q = R.int(-9, 9) || -5, b = -(p + q), c = p * q;
      return { tag: 'factorización', enun: 'Resuelve por factorización ' + M(P(1, b, c) + ' = 0') + '.', campos: [{ et: 'x₁ (mayor)', v: Math.max(p, q) }, { et: 'x₂ (menor)', v: Math.min(p, q) }],
        resp: [['Dos números', 'producto ' + c + ' y suma ' + b + ': ' + (-p) + ' y ' + (-q) + '.'], ['Factoriza', M('(x ' + X.term(-p, '') + ')(x ' + X.term(-q, '') + ') = 0')], ['Producto cero', M(C('sol', 'x = ' + p + '\\ \\text{o}\\ x = ' + q))]] }; },
    function () { var b = R.pick([-12, -10, -8, -6, -4, 4, 6, 8, 10, 12, 14]), h = b / 2;
      return X.opcion('Para completar el TCP en ' + M('x^2 ' + X.term(b, 'x') + ' = 7') + ', ¿qué número se suma en ambos lados?', String(h * h), [String(h * h), String(b * b), String(h), String(2 * b)], [['Regla', 'Mitad del coeficiente de x, al cuadrado: ' + M('\\left(\\tfrac{' + b + '}{2}\\right)^2 = ' + h * h)], ['TCP', M('(x ' + X.term(h, '') + ')^2 = ' + (7 + h * h))]]); },
    function () { var a, b, c, D; do { a = R.pick([1, 2, 3, -1, -2]); b = R.int(-9, 9); c = R.int(-9, 9); D = b * b - 4 * a * c; } while (D <= 0); var r = X.raices(a, b, c);
      return { tag: 'fórmula general', enun: 'Resuelve con la fórmula general ' + M(P(a, b, c) + ' = 0') + ' (redondea a centésimos si no es exacta).', campos: [{ et: 'x₁ (mayor)', v: Math.max(r.x1, r.x2), tol: 0.006 }, { et: 'x₂ (menor)', v: Math.min(r.x1, r.x2), tol: 0.006 }],
        resp: [['Discriminante', M('D = (' + b + ')^2 - 4(' + a + ')(' + c + ') = ' + D)], ['Fórmula', M('x = \\dfrac{' + (-b) + ' \\pm ' + X.raizTex(D) + '}{' + 2 * a + '}')], ['Soluciones', M(C('sol', r.t1 + '\\approx ' + X.fmt(r.x1, 2) + ',\\quad ' + r.t2 + '\\approx ' + X.fmt(r.x2, 2)))]] }; },
    function () { var k = R.int(2, 9), a = R.pick([2, 3, 5]);
      return { tag: 'factor común', enun: 'Resuelve ' + M(a + 'x^2 = ' + a * k + 'x') + '.', campos: [{ et: 'x₁ (mayor)', v: k }, { et: 'x₂ (menor)', v: 0 }], resp: [['Iguala a cero', M(a + 'x^2 - ' + a * k + 'x = 0')], ['Factor común', M(a + 'x(x - ' + k + ') = 0')], ['Soluciones', M(C('sol', 'x = 0\\ \\text{o}\\ x = ' + k))]] }; },
    function () { var T = R.pick([['x^2 - 49 = 0', 'Transposición (o diferencia de cuadrados)'], ['x^2 + 7x + 12 = 0', 'Factorización'], ['3x^2 + 5x - 1 = 0', 'Fórmula general'], ['x^2 - 6x + 4 = 0', 'Completar el TCP (o fórmula general)'], ['x^2 - 8x = 0', 'Factorización']]);
      return X.opcion('¿Qué método es más directo para ' + M(T[0]) + '?', T[1], ['Transposición (o diferencia de cuadrados)', 'Factorización', 'Fórmula general', 'Completar el TCP (o fórmula general)'], [['Criterio', 'Sin término lineal → transposición; fácil de factorizar → factorización; b par y a = 1 → TCP; en general → fórmula.']]); },
    function () { var a = R.pick([2, 3]), p = R.pick([1, 2, 3]), q = R.int(-5, 5) || 2, b = a * q + p, c = p * q;
      return { tag: 'método ac', enun: 'Resuelve ' + M(P(a, b, c) + ' = 0') + ' (fracción o decimal).', campos: [{ et: 'x₁ (mayor)', v: Math.max(-p / a, -q), tol: 1e-6 }, { et: 'x₂ (menor)', v: Math.min(-p / a, -q), tol: 1e-6 }],
        resp: [['Método ac', 'producto ' + a * c + ' y suma ' + b + ': ' + a * q + ' y ' + p + '.'], ['Factoriza', M('(' + a + 'x ' + X.term(p, '') + ')(x ' + X.term(q, '') + ') = 0')], ['Soluciones', M(C('sol', 'x = ' + Q.tex(Q.F(-p, a)) + '\\ \\text{o}\\ x = ' + (-q)))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labFact, ejFact, labTcp, ejTcp, ejDeduce, ejFormula, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
    /* regla 9.1: a, b, c con el mismo color en deslizadores y campos */
    X.abcCtl('#lab-tcp', { b: 'b' }); ['#ej-fact', '#ej-tcp', '#ej-deduce', '#ej-formula'].forEach(function (s) { X.abcCtl(s, { a: 'a', b: 'b', c: 'c' }); });
  });
})();
