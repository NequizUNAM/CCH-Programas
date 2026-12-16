/* LABORATORIOS · MAT3-U3-T01 (3.1 Bosquejo histórico de las cónicas y elementos que determinan una recta) · Aprendizaje 1.
   Línea de tiempo verificada en MacTutor (lab), cono doble cortado por un plano (lab), la recta como lugar geométrico (lab),
   papel de m y b (lab), ecuación con dos condiciones (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, T = X.T, Q = X.Q, el = X.el;
  var qt = function (q) { return Q.tex(q); };

  var TL = [
    { a: -350, t: 'Menecmo', h: 'Menecmo y la duplicación del cubo', d: '<p class="mb-0">Al buscar dos medias proporcionales para duplicar el cubo, Menecmo (c. 380–320 a. C.) usó la intersección de dos parábolas, o de una parábola y una hipérbola: es el primer uso conocido de las cónicas. Lo sabemos por el comentario de Eutocio a Arquímedes.</p>' },
    { a: -225, t: 'Apolonio', h: 'Las «Cónicas» de Apolonio de Perga', d: '<p class="mb-0">En los ocho libros de las <i>Cónicas</i> (c. 225 a. C.) Apolonio estudia las curvas como secciones de un cono e introduce los nombres <b>elipse</b>, <b>parábola</b> e <b>hipérbola</b>.</p>' },
    { a: 400, t: 'Hipatia', cat: 'mujer', h: 'Hipatia de Alejandría', d: '<p class="mb-0">Matemática y astrónoma (c. 370–415). Según la enciclopedia bizantina <i>Suda</i>, escribió comentarios a la <i>Aritmética</i> de Diofanto y a las <i>Cónicas</i> de Apolonio; esas obras se perdieron y solo se conocen sus títulos.</p>' },
    { a: 1604, t: 'Kepler', h: 'Kepler nombra el «foco»', d: '<p class="mb-0">En <i>Astronomiae pars optica</i> (1604), estudiando la luz y la visión, Kepler introduce el término <b>foco</b> de una cónica.</p>' },
    { a: 1609, t: 'Kepler', h: 'Las órbitas son elipses', d: '<p class="mb-0">En <i>Astronomia nova</i> (1609) Kepler concluye que Marte recorre una <b>elipse</b> con el Sol en uno de sus focos (primera ley de Kepler).</p>' },
    { a: 1636, t: 'Fermat', h: 'Fermat: lugares y ecuaciones', d: '<p class="mb-0">En <i>Ad locos planos et solidos isagoge</i> (escrita hacia 1636, antes de la <i>Geometría</i> de Descartes) Fermat muestra que una ecuación con dos incógnitas describe un lugar geométrico: una recta o una curva.</p>' },
    { a: 1637, t: 'Descartes', h: 'La «Geometría» de Descartes', d: '<p class="mb-0"><i>La Géométrie</i>, apéndice del <i>Discurso del método</i> (1637), resuelve problemas geométricos con álgebra y coordenadas: nace la geometría analítica.</p>' },
    { a: 1638, t: 'Galileo', h: 'Galileo: el tiro parabólico', d: '<p class="mb-0">En los <i>Discursos sobre dos nuevas ciencias</i> (1638) Galileo demuestra que, sin resistencia del aire, un proyectil describe una <b>parábola</b>.</p>' },
    { a: 1687, t: 'Newton', h: 'Newton: gravitación y cónicas', d: '<p class="mb-0">En los <i>Principia</i> (1687) Newton deduce las leyes de Kepler de la gravitación: una fuerza inversamente proporcional al cuadrado de la distancia produce órbitas cónicas.</p>' },
    { a: 1748, t: 'Euler', h: 'Euler: la «Introductio»', d: '<p class="mb-0">El segundo volumen de <i>Introductio in analysin infinitorum</i> (1748) estudia curvas y superficies con coordenadas; se le considera el primer libro de texto de geometría analítica.</p>' },
    { a: 1809, t: 'Gauss', h: 'Gauss: órbitas en secciones cónicas', d: '<p class="mb-0">Tras calcular en 1801 la órbita del planeta enano Ceres, Gauss publica <i>Theoria motus corporum coelestium in sectionibus conicis solem ambientium</i> (1809): el movimiento de los cuerpos celestes alrededor del Sol en secciones cónicas.</p>' }
  ];
  function labTL() { X.lineaTiempo('#lab-tl', TL); }

  /* ---------- cono doble cortado por un plano ---------- */
  function labCono() {
    var raiz = $('#lab-cono'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), v = { al: 60, be: 30 }, an = null;
    function draw(beta) {
      var al = v.al, be = beta == null ? v.be : beta, k = 1 / T.tan(al), sb = T.sen(be), cb = T.cos(be);
      svg.setAttribute('viewBox', '0 0 640 340'); X.clear(svg);
      var S = 48, O = [160, 160], px = function (x, z) { return [O[0] + x * S, O[1] - z * S]; };
      el('rect', { x: 4, y: 4, width: 312, height: 332, rx: 10, fill: '#f8fafc', stroke: '#e2e8f0' }, svg); el('rect', { x: 324, y: 4, width: 312, height: 332, rx: 10, fill: '#f8fafc', stroke: '#e2e8f0' }, svg);
      el('text', { x: 160, y: 24, 'text-anchor': 'middle', class: 'mx-tick', text: 'Vista lateral del cono doble' }, svg); el('text', { x: 480, y: 24, 'text-anchor': 'middle', class: 'mx-tick', text: 'Curva de corte (vista sobre el plano)' }, svg);
      var cp = el('clipPath', { id: 'cl-cono' }, el('defs', {}, svg)); el('rect', { x: 6, y: 32, width: 308, height: 302 }, cp);
      var gL = el('g', { 'clip-path': 'url(#cl-cono)' }, svg);
      /* cono: dos generatrices */
      [1, -1].forEach(function (s) { var A = px(-3.2 * k * s, -3.2), B = px(3.2 * k * s, 3.2); el('line', { x1: A[0], y1: A[1], x2: B[0], y2: B[1], stroke: X.COL.x, 'stroke-width': 3 }, gL); });
      var E1 = px(-3.2, 0), E2 = px(3.2, 0); el('line', { x1: O[0], y1: 32, x2: O[0], y2: 334, stroke: '#94a3b8', 'stroke-dasharray': '6 5' }, gL);
      /* plano z = -1 + x tan β */
      var P1 = px(-4, -1 - 4 * Math.tan(T.rad(be))), P2 = px(4, -1 + 4 * Math.tan(T.rad(be)));
      el('line', { x1: P1[0], y1: P1[1], x2: P2[0], y2: P2[1], stroke: X.COL.par, 'stroke-width': 3 }, gL);
      /* puntos donde el plano corta a las generatrices */
      var tb = Math.tan(T.rad(be)), ta = T.tan(al);
      [1 / (tb - ta), -1 / (ta + tb)].forEach(function (x) { if (!isFinite(x) || Math.abs(x) > 6) return; var q = px(x, -1 + x * tb); el('circle', { cx: q[0], cy: q[1], r: 6, fill: X.COL.sol, stroke: '#fff', 'stroke-width': 2 }, gL); });
      /* arco de β y de α */
      var Z = px(0, -1), rA = 34; el('path', { d: 'M' + (Z[0] + rA) + ',' + Z[1] + ' A' + rA + ',' + rA + ' 0 0 0 ' + (Z[0] + rA * cb) + ',' + (Z[1] - rA * sb), fill: 'none', stroke: X.COL.par, 'stroke-width': 2 }, gL);
      el('line', { x1: Z[0], y1: Z[1], x2: Z[0] + 60, y2: Z[1], stroke: X.COL.par, 'stroke-dasharray': '3 3' }, gL);
      el('text', { x: Z[0] + rA + 14, y: Z[1] - 6, class: 'mx-lbl', fill: X.COL.par, text: 'β = ' + be + '°' }, gL);
      var V = px(0, 0), rB = 30; el('path', { d: 'M' + (V[0] + rB) + ',' + V[1] + ' A' + rB + ',' + rB + ' 0 0 0 ' + (V[0] + rB * T.cos(al)) + ',' + (V[1] - rB * T.sen(al)), fill: 'none', stroke: X.COL.x, 'stroke-width': 2 }, gL);
      el('line', { x1: V[0], y1: V[1], x2: V[0] + 50, y2: V[1], stroke: X.COL.x, 'stroke-dasharray': '3 3' }, gL);
      el('text', { x: V[0] + 44, y: V[1] - 12, class: 'mx-lbl', fill: X.COL.x, text: 'α = ' + al + '°' }, gL);
      /* curva en el plano: v² = k²(−1 + s sen β)² − s² cos² β */
      var cs = 0, S2 = 58, Oc = [480, 184];
      var cp2 = el('clipPath', { id: 'cl-sec' }, el('defs', {}, svg)); el('rect', { x: 326, y: 32, width: 308, height: 302 }, cp2);
      var gR = el('g', { 'clip-path': 'url(#cl-sec)' }, svg);
      el('line', { x1: 326, y1: Oc[1], x2: 634, y2: Oc[1], stroke: '#cbd5e1' }, gR); el('line', { x1: Oc[0], y1: 32, x2: Oc[0], y2: 334, stroke: '#cbd5e1' }, gR);
      var ds = [], n = 1200, s0 = -9, s1 = 9;
      [1, -1].forEach(function (sg) { var d = '', pen = false;
        for (var i = 0; i <= n; i++) { var s = s0 + (s1 - s0) * i / n, w = k * k * Math.pow(-1 + s * sb, 2) - s * s * cb * cb;
          if (w < 0) { pen = false; continue; } var q = [Oc[0] + (s - cs) * S2, Oc[1] - sg * Math.sqrt(w) * S2]; d += (pen ? 'L' : 'M') + q[0].toFixed(1) + ',' + q[1].toFixed(1); pen = true; }
        ds.push(d); });
      ds.forEach(function (d) { el('path', { d: d, fill: 'none', stroke: X.COL.sol, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, gR); });
      var e = sb / T.sen(al), tipo = be === 0 ? 'Circunferencia' : Math.abs(be - al) < 1e-9 ? 'Parábola' : be < al ? 'Elipse' : 'Hipérbola';
      el('text', { x: 480, y: 322, 'text-anchor': 'middle', class: 'mx-lbl', fill: X.COL.sol, 'font-weight': 800, text: tipo + ' · e ≈ ' + f(e, 3) }, svg);
      res.innerHTML = '<p class="mb-0"><b>' + tipo + '.</b> ' + M('e = \\dfrac{\\operatorname{sen} ' + be + '^\\circ}{\\operatorname{sen} ' + al + '^\\circ} \\approx ' + f(e, 3)) + '. ' +
        (tipo === 'Circunferencia' ? 'El plano es perpendicular al eje del cono.' : tipo === 'Elipse' ? 'El plano está menos inclinado que las generatrices (β < α): corta una sola hoja en una curva cerrada.' : tipo === 'Parábola' ? 'El plano es paralelo a una generatriz (β = α): la curva no se cierra.' : 'El plano está más inclinado que las generatrices (β > α): corta las dos hojas y aparecen dos ramas.') + '</p>';
      Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['al', 'Inclinación de las generatrices α (°)', 45, 75, 1, 60], ['be', 'Inclinación del plano β (°)', 0, 85, 1, 30]], function (o) { v = o; if (an) an.stop(); draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(8000, function (t) { draw(Math.round(80 * t)); }); });
  }

  /* ---------- la recta como lugar geométrico ---------- */
  function labLugar() {
    var raiz = $('#lab-lugar'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), P1 = [-2, -1], m = 2 / 3, an = null, fuera = false;
    function draw(t) {
      var Cc = X.cart(svg, { W: 640, H: 360, x0: -9, x1: 9, y0: -6, y1: 6, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true }); X.recorta(Cc);
      Cc.plot(function (x) { return P1[1] + m * (x - P1[0]); }, { col: X.COL.sol, w: 3 });
      var x = t == null ? 4 : -7 + 14 * t; if (Math.abs(x - P1[0]) < 0.25) x = P1[0] + 0.25;
      var P = fuera ? [4, P1[1] + m * 6 + 2] : [x, P1[1] + m * (x - P1[0])], dx = P[0] - P1[0], dy = P[1] - P1[1], mm = dy / dx, ok = Math.abs(mm - m) < 1e-9;
      Cc.seg(P1[0], P1[1], P[0], P1[1], { col: X.COL.x, w: 3 }); Cc.seg(P[0], P1[1], P[0], P[1], { col: X.COL.y, w: 3 });
      Cc.txt((P1[0] + P[0]) / 2, P1[1], 'Δx = ' + f(dx, 2), { dy: dy >= 0 ? 18 : -8, col: X.COL.x }); Cc.txt(P[0], (P1[1] + P[1]) / 2, 'Δy = ' + f(dy, 2), { dx: dx >= 0 ? 44 : -44, col: X.COL.y });
      if (fuera) Cc.seg(P1[0], P1[1], P[0], P[1], { col: X.COL.res, w: 2, dash: '6 4' });
      Cc.pt(P1[0], P1[1], { col: '#002663', label: 'P₁(−2, −1)', dy: 20 }); Cc.pt(P[0], P[1], { col: ok ? X.COL.sol : X.COL.res, r: 7, label: 'P' });
      X.fracSvg(Cc, [28, 40], 'm =', 'Δy', 'Δx', '= ' + f(mm, 3) + (ok ? ' ✔' : ' ✘'), { col: ok ? X.COL.sol : X.COL.res });
      res.innerHTML = '<p class="mb-0">' + (ok ? 'P está sobre la recta: aunque se mueva, ' + M('\\dfrac{y - y_1}{x - x_1} = ' + Q.tex(Q.F(2, 3))) + ' siempre. Por eso la recta es el <b>lugar geométrico</b> de los puntos con esa pendiente desde ' + M('P_1') + '.'
        : 'Este punto <b>no</b> está en la recta: la pendiente de ' + M('\\overline{P_1P}') + ' es ' + M(f(mm, 3)) + ' ≠ ' + M(Q.tex(Q.F(2, 3))) + '. No cumple la condición, así que no pertenece al lugar.') + '</p>'; Util.tex(res);
    }
    $('[data-accion="play"]', raiz).addEventListener('click', function () { fuera = false; if (an) an.stop(); an = X.anima(6000, draw); });
    $('[data-accion="fuera"]', raiz).addEventListener('click', function () { if (an) an.stop(); fuera = !fuera; draw(); });
    draw();
  }

  /* ---------- papel de m y b ---------- */
  function labMB() {
    var raiz = $('#lab-mb'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), v = { m: 1, b: 2 }, an = null, sl;
    function draw(fam) {
      var Cc = X.cart(svg, { W: 640, H: 360, x0: -9, x1: 9, y0: -6, y1: 6, step: 1, ystep: 1, lstep: 2, lystep: 2, eq: true }); X.recorta(Cc);
      if (fam === 'm') [-2, -1, -0.5, 0, 0.5, 1, 2].forEach(function (mm) { Cc.plot(function (x) { return mm * x + v.b; }, { col: '#cbd5e1', w: 1.5 }); });
      if (fam === 'b') [-4, -2, 0, 2, 4].forEach(function (bb) { Cc.plot(function (x) { return v.m * x + bb; }, { col: '#cbd5e1', w: 1.5 }); });
      Cc.plot(function (x) { return v.m * x + v.b; }, { col: X.COL.sol, w: 3.5 });
      Cc.seg(0, v.b, 1, v.b, { col: X.COL.x, w: 3 }); Cc.seg(1, v.b, 1, v.b + v.m, { col: X.COL.y, w: 3 });
      Cc.txt(0.5, v.b, '1', { dy: v.m >= 0 ? 18 : -8, col: X.COL.x }); Cc.txt(1, v.b + v.m / 2, 'm = ' + f(v.m, 2), { dx: 40, col: X.COL.y });
      Cc.pt(0, v.b, { col: X.COL.par, r: 7, label: '(0, ' + f(v.b, 2) + ')', dx: -12, anchor: 'end' });
      var dir = v.m > 0 ? 'sube (creciente)' : v.m < 0 ? 'baja (decreciente)' : 'es horizontal';
      res.innerHTML = '<p class="mb-0">' + M('y = ' + X.terms([[v.m, 'x'], [v.b, '']])) + ': la recta ' + dir + '; por cada unidad que avanza ' + M('x') + ', ' + M('y') + ' cambia ' + M(f(v.m, 2)) + ' (pendiente). Corta al eje ' + M('y') + ' en ' + M('b = ' + f(v.b, 2)) + '. ' +
        (fam === 'm' ? 'Al cambiar <b>m</b> la recta <b>gira</b> alrededor de ' + M('(0, b)') + '.' : fam === 'b' ? 'Al cambiar <b>b</b> la recta se <b>traslada</b> verticalmente sin cambiar su inclinación (rectas paralelas).' : '') + '</p>'; Util.tex(res);
    }
    sl = X.sliders($('.ctl', raiz), [['m', 'Pendiente m', -4, 4, 0.25, 1], ['b', 'Ordenada al origen b', -5, 5, 0.5, 2]], function (o) { v = o; if (an) an.stop(); draw(); });
    $('[data-accion="fam-m"]', raiz).addEventListener('click', function () { if (an) an.stop(); var b0 = v.b; an = X.anima(5000, function (t) { v = { m: Math.round((-3 + 6 * t) * 4) / 4, b: b0 }; draw('m'); }); });
    $('[data-accion="fam-b"]', raiz).addEventListener('click', function () { if (an) an.stop(); var m0 = v.m; an = X.anima(5000, function (t) { v = { m: m0, b: Math.round((-4 + 8 * t) * 2) / 2 }; draw('b'); }); });
  }

  /* ---------- EJ: ecuación con dos condiciones ---------- */
  function leeQ(v, ks) { var o = {}; for (var i = 0; i < ks.length; i++) { var q = Q.parse(v[ks[i]]); if (!q) return null; o[ks[i]] = q; } return o; }
  var NEC = { dp: ['x1', 'y1', 'x2', 'y2'], pm: ['x1', 'y1', 'm'], mb: ['m', 'b'], pa: ['x1', 'y1'] };
  function ejRecta() {
    X.ejemplo({
      raiz: '#ej-recta', id: 'MAT3-U3-T01-EJ01', propuesta: { modo: 'dp', x1: '-2', y1: '-1', x2: '4', y2: '3', m: '2/3', b: '1', a: '135' },
      validar: function (v) { var o = leeQ(v, NEC[v.modo]); if (!o) return 'Escribe números (o fracciones como 2/3) en los campos de la condición elegida.';
        if (v.modo === 'dp' && Q.eq(o.x1, o.x2) && Q.eq(o.y1, o.y2)) return 'Los dos puntos deben ser distintos.';
        if (v.modo === 'pa') { var a = X.num(v.a); if (a === null) return 'Escribe el ángulo α en grados.'; if (a < 0 || a >= 180) return '<b>Restricción:</b> 0° ≤ α < 180°.'; } return null; },
      preparar: function (v) { var o = leeQ(v, NEC[v.modo]); o.modo = v.modo; o.vert = false;
        if (v.modo === 'dp') { if (Q.eq(o.x1, o.x2)) o.vert = true; else o.mq = Q.div(Q.sub(o.y2, o.y1), Q.sub(o.x2, o.x1)); }
        if (v.modo === 'pm') o.mq = o.m;
        if (v.modo === 'mb') { o.mq = o.m; o.x1 = [0, 1]; o.y1 = o.b; }
        if (v.modo === 'pa') { o.a = X.num(v.a); if (Math.abs(o.a - 90) < 1e-9) o.vert = true; else { var tv = T.tan(o.a), q = X.toFrac(Math.round(tv * 1e9) / 1e9, 100); o.mq = q; o.mv = tv; } }
        if (!o.vert) { o.m_ = o.mq ? Q.val(o.mq) : o.mv; o.b_ = Q.val(o.y1) - o.m_ * Q.val(o.x1); o.R = X.normGen(o.m_, -1, o.b_); }
        else o.R = X.normGen(1, 0, -Q.val(o.x1));
        return o; },
      resumen: function (o) { return MD(o.vert ? C('sol', 'x = ' + qt(o.x1)) : C('sol', 'y = ' + (o.mq ? X.terms([[o.m_, 'x'], [o.b_, '']]) : f(o.m_, 4) + 'x ' + (o.b_ < 0 ? '- ' : '+ ') + f(Math.abs(o.b_), 4))) + (Number.isInteger(o.R.A) && Number.isInteger(o.R.B) ? '\\qquad ' + X.genRectaTex(o.R) : '')); },
      pasos: function (o) { var s = [], x1 = qt(o.x1), y1 = qt(o.y1), mt = o.mq ? qt(o.mq) : f(o.mv, 4);
        if (o.modo === 'dp') { s.push(['Fórmula de dos puntos', M('y - y_1 = \\dfrac{y_2 - y_1}{x_2 - x_1}\\,(x - x_1)')]);
          if (o.vert) { s.push(['Abscisas iguales', M('x_1 = x_2 = ' + x1) + ': la pendiente no está definida y la recta es vertical.']); s.push(['Ecuación', M(C('sol', 'x = ' + x1))]); return s; }
          s.push(['Pendiente', M('m = \\dfrac{' + qt(o.y2) + ' - ' + Q.texp(o.y1) + '}{' + qt(o.x2) + ' - ' + Q.texp(o.x1) + '} = ' + mt)]); }
        if (o.modo === 'pa') { s.push(['Pendiente = tangente del ángulo', o.vert ? M('\\alpha = 90^\\circ') + ': ' + M('\\tan 90^\\circ') + ' no existe; la recta es vertical.' : M('m = \\tan ' + f(o.a) + '^\\circ ' + (o.mq ? '= ' : '\\approx ') + mt)]); if (o.vert) { s.push(['Ecuación', M(C('sol', 'x = ' + x1))]); return s; } }
        if (o.modo === 'mb') { s.push(['Forma pendiente-ordenada', M('y = mx + b') + ': la ordenada al origen es el punto ' + M('(0,\\ ' + qt(o.b) + ')')]); s.push(['Sustituye', M(C('sol', 'y = ' + X.terms([[o.m_, 'x'], [o.b_, '']])))]); s.push(['Forma general', M(X.genRectaTex(o.R))]); return s; }
        s.push(['Punto-pendiente', M('y - ' + Q.texp(o.y1) + ' = ' + (o.mq ? Q.texp(o.mq) : f(o.mv, 4)) + '\\left(x - ' + Q.texp(o.x1) + '\\right)')]);
        s.push(['Despeja y', M(C('sol', 'y = ' + (o.mq ? X.terms([[o.m_, 'x'], [o.b_, '']]) : f(o.m_, 4) + 'x ' + (o.b_ < 0 ? '- ' : '+ ') + f(Math.abs(o.b_), 4))))]);
        if (o.mq) s.push(['Forma general', M(X.genRectaTex(o.R))]);
        return s; },
      dibujar: function (o, i, raiz) { var P = [Q.val(o.x1), Q.val(o.y1)], pts = [P], Cc;
        if (o.modo === 'dp') pts.push([Q.val(o.x2), Q.val(o.y2)]); if (!o.vert) pts.push([P[0] + 2, P[1] + 2 * o.m_]);
        Cc = X.plano($('svg.mx-fig', raiz), pts, { H: 340, marg: 2 });
        if (i >= 1 || i < 0) Cc.recta(o.R.A, o.R.B, -o.R.C, { col: X.COL.sol, w: 3.5, anim: i >= 0 });
        if (!o.vert && o.modo !== 'dp') { Cc.seg(P[0], P[1], P[0] + 1, P[1], { col: X.COL.x, w: 2.5 }); Cc.seg(P[0] + 1, P[1], P[0] + 1, P[1] + o.m_, { col: X.COL.y, w: 2.5 }); }
        Cc.pt(P[0], P[1], { col: '#002663', label: o.modo === 'mb' ? '(0, b)' : 'P₁' }); if (o.modo === 'dp') Cc.pt(pts[1][0], pts[1][1], { col: '#002663', label: 'P₂' }); }
    });
  }

  var gens = [
    function () { var x1 = R.int(-5, 5), y1 = R.int(-5, 5), dx = R.nz(-4, 4), dy = R.int(-6, 6), m = Q.F(dy, dx), b = Q.sub([y1, 1], Q.mul(m, [x1, 1]));
      return { enun: 'Ecuación ordinaria de la recta por ' + M(X.ptx([x1, y1])) + ' y ' + M(X.ptx([x1 + dx, y1 + dy])) + '. Escribe m y b.', campos: [{ et: 'm', v: m }, { et: 'b', v: b }],
        resp: [['Pendiente', M('m = \\dfrac{' + dy + '}{' + dx + '} = ' + Q.tex(m))], ['Ordenada', M('b = y_1 - m x_1 = ' + y1 + ' - ' + Q.texp(m) + '(' + x1 + ') = ' + Q.tex(b))]] }; },
    function () { var x1 = R.int(-5, 5), y1 = R.int(-5, 5), m = R.nz(-4, 4); return { enun: 'La recta pasa por ' + M(X.ptx([x1, y1])) + ' con pendiente ' + m + '. ¿Cuál es su ordenada al origen b?', campos: [{ et: 'b', v: y1 - m * x1 }], resp: [['Punto-pendiente', M('y - ' + X.pvp(y1) + ' = ' + m + '(x - ' + X.pvp(x1) + ')\\Rightarrow b = ' + (y1 - m * x1))]] }; },
    function () { var a = R.pick([45, 135]), x1 = R.int(-4, 4), y1 = R.int(-4, 4), m = a === 45 ? 1 : -1; return { enun: 'Recta por ' + M(X.ptx([x1, y1])) + ' con ángulo de inclinación ' + M(a + '^\\circ') + '. Escribe m y b.', campos: [{ et: 'm', v: m }, { et: 'b', v: y1 - m * x1 }], resp: [['Tangente', M('m = \\tan ' + a + '^\\circ = ' + m)], ['Ordenada', M('b = ' + (y1 - m * x1))]] }; },
    function () { var m = R.nz(-3, 3), b = R.int(-5, 5); return X.opcion('En ' + M('y = ' + X.terms([[m, 'x'], [b, '']])) + ', si b aumenta 3 unidades, la recta…', 'se traslada 3 unidades hacia arriba', ['gira alrededor del origen', 'se vuelve más inclinada', 'se refleja en el eje x'], [['Papel de b', 'b es la ordenada al origen; cambiarla traslada la recta sin cambiar la pendiente.']]); },
    function () { return X.opcion('¿Cuál de estos pares de datos <b>no</b> basta para determinar una única recta?', 'Solo la pendiente', ['Dos puntos distintos', 'Un punto y la pendiente', 'Un punto y el ángulo de inclinación'], [['Elementos', 'Con solo la pendiente hay infinitas rectas paralelas.']]); },
    function () { return X.opcion('¿Quién introdujo los nombres elipse, parábola e hipérbola?', 'Apolonio de Perga', ['Menecmo', 'René Descartes', 'Johannes Kepler'], [['Historia', 'En sus <i>Cónicas</i> (c. 225 a. C.), según MacTutor.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labTL, labCono, labLugar, labMB, ejRecta, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
