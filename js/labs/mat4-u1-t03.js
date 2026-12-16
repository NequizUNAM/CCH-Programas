/* LABORATORIOS · MAT4-U1-T03 (1.3 División sintética, teorema del residuo, del factor y su recíproco) · Aprendizaje 9.
   División sintética animada (EJ), residuo = f(k) (lab), raíces racionales y factorización completa (EJ),
   multiplicidad par e impar (lab), bisección para raíces irracionales (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, vt = X.vtex, Q = X.Q;
  var qt = function (q) { return Q.tex(q); };

  /* ---------- EJ: división sintética paso a paso ---------- */
  function ejSint() {
    X.ejemplo({
      raiz: '#ej-sint', id: 'MAT4-U1-T03-EJ01', propuesta: { c: '2, -3, -11, 6', k: '3' },
      validar: function (v) { var c = X.leePol(v.c), k = Q.parse(String(v.k).replace(/−/g, '-')); if (!c || c.length < 2) return 'Escribe al menos dos coeficientes, de mayor a menor grado (con 0 en los términos que falten).'; if (c[0] === 0) return 'El primer coeficiente no puede ser 0.'; if (c.length > 7) return 'Usa un polinomio de grado 6 o menor.'; if (!k) return 'Escribe k como entero, decimal o fracción (por ejemplo 1/2).'; return null; },
      preparar: function (v) { var c = X.leePol(v.c), k = Q.parse(String(v.k).replace(/−/g, '-')); return { c: c, k: k, S: X.sintetica(c, k) }; },
      resumen: function (o) { return MD('f(x) = \\left(x ' + (o.k[0] < 0 ? '+ ' : '- ') + Q.tex([Math.abs(o.k[0]), o.k[1]]) + '\\right)\\left(' + X.polTexQ(o.S.coc) + '\\right) ' + (o.S.r[0] < 0 ? '- ' : '+ ') + C('res', Q.tex([Math.abs(o.S.r[0]), o.S.r[1]]))); },
      pasos: function (o) {
        var S = o.S, n = S.c.length, st = [];
        st.push(['1. Acomoda', 'Escribe ' + M(C('sol', 'k = ' + qt(o.k))) + ' a la izquierda y los coeficientes de ' + M('f(x) = ' + X.polTex(o.c)) + ' en orden (los términos que faltan llevan 0).' + X.sintTabla(S, -1)]);
        st.push(['2. Baja', 'Baja el primer coeficiente sin cambio: ' + M(qt(S.baja[0])) + '.' + X.sintTabla(S, 0)]);
        for (var i = 1; i < n; i++) st.push([(i + 2) + '. Multiplica y suma', 'Multiplica ' + M(qt(S.baja[i - 1])) + ' por ' + M(C('sol', qt(o.k))) + ': ' + M(C('par', qt(S.mult[i]))) + '; súmalo con ' + M(qt(S.c[i])) + ': ' + M(qt(S.c[i]) + ' + ' + Q.texp(S.mult[i]) + ' = ' + (i === n - 1 ? C('res', qt(S.baja[i])) : qt(S.baja[i]))) + (i === n - 1 ? ' ← <b>residuo</b>.' : '.') + X.sintTabla(S, i)]);
        st.push([(n + 2) + '. Lee el resultado', 'Cociente (un grado menos): ' + M('q(x) = ' + X.polTexQ(S.coc)) + ' y residuo ' + M(C('res', 'r = ' + qt(S.r))) + '.']);
        var fk = X.horner(o.c, Q.val(o.k));
        st.push([(n + 3) + '. Teorema del residuo', 'Comprueba evaluando directamente: ' + M('f\\left(' + qt(o.k) + '\\right) = ' + X.sustTex(o.c, Q.val(o.k)) + ' = ' + vt(fk)) + ' = ' + M(C('res', 'r')) + ' ✔. ' +
          (S.r[0] === 0 ? '<b>Teorema del factor:</b> como el residuo es 0, ' + M('x ' + (o.k[0] < 0 ? '+ ' : '- ') + Q.tex([Math.abs(o.k[0]), o.k[1]])) + ' es <b>factor</b> de ' + M('f(x)') + ' y ' + M('x = ' + qt(o.k)) + ' es un cero.' : 'Como el residuo no es 0, ' + M('x ' + (o.k[0] < 0 ? '+ ' : '- ') + Q.tex([Math.abs(o.k[0]), o.k[1]])) + ' <b>no</b> es factor y ' + M(qt(o.k)) + ' no es cero de ' + M('f') + '.')]);
        return st;
      },
      dibujar: function (o, i, raiz) { var caja = $('.sint-caja', raiz), n = o.S.c.length; var p = i < 0 ? null : i === 0 ? -1 : i <= n ? i - 1 : null; caja.innerHTML = X.sintTabla(o.S, p); Util.tex(caja); }
    });
  }

  /* ---------- Lab: residuo = f(k) ---------- */
  function labRes() {
    var raiz = $('#lab-res'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), c = [1, -2, -5, 6];
    X.sliders($('.ctl', raiz), [['k', 'k (divisor x − k)', -3, 4, 0.5, 2]], function (v) {
      var fn = function (x) { return X.horner(c, x); }, fk = fn(v.k), S = X.sintetica(c, v.k), cero = S.r[0] === 0;
      var Cc = X.cart(svg, { W: 640, H: 320, x0: -3.5, x1: 4.5, y0: -12, y1: 14, step: 0.5, lstep: 1, ystep: 2, lystep: 4 }); X.recorta(Cc);
      Cc.plot(fn, { col: X.COL.x });
      Cc.seg(v.k, 0, v.k, fk, { col: X.COL.res, w: 3, dash: cero ? '' : '6 4' });
      Cc.pt(v.k, fk, { col: cero ? X.COL.y : X.COL.res, r: 8, label: 'r = f(' + f(v.k) + ') = ' + f(fk, 3), dy: fk > 8 ? 20 : -12 });
      res.innerHTML = '<p class="mb-1">' + M('f(x) = ' + X.polTex(c)) + ' dividida entre ' + M('x ' + (v.k < 0 ? '+ ' + vt(-v.k) : '- ' + vt(v.k))) + ':</p>' + X.sintTabla(S, null) +
        '<p class="mb-0">El residuo ' + M(C('res', 'r = ' + qt(S.r))) + ' es la altura del punto: ' + M('f(' + vt(v.k) + ') = ' + vt(fk)) + '. ' + (cero ? '<b>Residuo 0:</b> la curva cruza el eje en ' + M('x = ' + vt(v.k)) + ' y ' + M('(x ' + (v.k < 0 ? '+ ' + vt(-v.k) : '- ' + vt(v.k)) + ')') + ' es factor.' : 'Mueve ' + M('k') + ' hasta que el residuo sea 0: encontrarás los tres factores.') + '</p>';
      Util.tex(res);
    });
  }

  /* ---------- EJ: raíces racionales y factorización completa ---------- */
  function ejRac() {
    X.ejemplo({
      raiz: '#ej-rac', id: 'MAT4-U1-T03-EJ02', propuesta: { c: '2, -3, -11, 6' },
      validar: function (v) { var c = X.leePol(v.c); if (!c || c.length < 3) return 'Escribe los coeficientes de un polinomio de grado 2 a 5, de mayor a menor grado.'; if (c.length > 6) return 'Usa grado 5 o menor.'; if (c.some(function (a) { return !Number.isInteger(a) || Math.abs(a) > 400; })) return '<b>Restricción del teorema:</b> los coeficientes deben ser enteros (y no muy grandes, para que la lista de candidatos sea manejable).'; if (c[0] === 0) return 'El coeficiente principal no puede ser 0.'; if (c.every(function (a, i) { return i === 0 || a === 0; })) return 'Ese polinomio es ' + M(vt(c[0]) + 'x^{' + (c.length - 1) + '}') + ': su único cero es 0.'; return null; },
      preparar: function (v) {
        var c = X.leePol(v.c), Rr = X.raicesRac(c), o = { c: c, n: c.length - 1, R: Rr, rest: Rr.resto, g: Rr.resto.length - 1 };
        var ent = c.slice(0, c.length - Rr.ceros); o.cand = X.candidatos(ent);
        o.reales = Rr.raices.map(Q.val); o.extra = null;
        if (o.g === 2) { var L = 1; o.rest.forEach(function (q) { L = X.lcm(L, q[1]); }); var ab = o.rest.map(function (q) { return q[0] * L / q[1]; }); o.extra = X.raices(ab[0], ab[1], ab[2]); if (o.extra.tipo === 'dos') o.reales.push(o.extra.x1, o.extra.x2); }
        return o; },
      resumen: function (o) { return '<p class="mb-0">Raíces racionales: ' + (o.R.raices.length ? M(o.R.raices.map(qt).join(',\\ ')) : 'ninguna') + (o.extra ? ' · del factor cuadrático: ' + M(o.extra.tipo === 'complejas' ? o.extra.tpm : o.extra.tipo === 'doble' ? o.extra.t1 : (o.extra.tpm || o.extra.t1 + ',\\ ' + o.extra.t2)) : '') + ' · Total: ' + o.n + ' raíces (teorema fundamental del álgebra).</p>'; },
      pasos: function (o) {
        var st = [], ant = o.R.ceros ? 'Como el término independiente es 0, ' + M('x' + (o.R.ceros > 1 ? '^{' + o.R.ceros + '}' : '')) + ' es factor (' + M('x = 0') + ' es raíz). Trabajamos con el resto. ' : '';
        st.push(['1. Candidatos ±p/q', ant + M('p') + ' divide al término independiente: ' + M('p\\in' + X.conjTex(o.cand.p)) + '; ' + M('q') + ' divide al coeficiente principal: ' + M('q\\in' + X.conjTex(o.cand.q)) + '. Candidatos:' + MD('\\pm\\left\\{' + o.cand.lista.filter(function (q) { return q[0] > 0; }).map(function (q) { return Q.tex(q, 'tfrac'); }).join(',\\ ') + '\\right\\}')]);
        var filas = o.R.pruebas.map(function (p) { return [M(qt(p.k)), p.r[0] === 0 ? { v: M(C('y', '0')) + ' ✔ raíz', c: 'mx-on' } : M(qt(p.r)), 'grado ' + p.grado]; });
        st.push(['2. Prueba con división sintética', 'Se prueban candidatos hasta encontrar residuo 0; cada raíz hallada baja un grado (deflación) y se sigue con el cociente:' + X.htable(['k', 'Residuo', 'Polinomio probado'], filas)]);
        var fr = X.agrupa(o.R.raices).map(function (g) { return X.factorTex(g[0], g[1]); }).join('');
        st.push(['3. Lo que queda', o.R.raices.length ? M('f(x) = ' + fr + '\\left(' + X.polTexQ(o.rest) + '\\right)') : 'Ningún candidato dio residuo 0: <b>no hay raíces racionales</b>.']);
        if (o.g === 2) { var e = o.extra; st.push(['4. Factor cuadrático', 'Para ' + M(X.polTexQ(o.rest) + ' = 0') + ' usa la fórmula general: ' + M('\\Delta = ' + f(e.D, 4)) + '. ' + (e.tipo === 'complejas' ? 'Como ' + M('\\Delta < 0') + ', las raíces son <b>complejas conjugadas</b>: ' + M('x = ' + e.tpm) + '. No cortan el eje ' + M('x') + '.' : e.tipo === 'doble' ? 'Raíz doble ' + M('x = ' + e.t1) + '.' : 'Raíces <b>irracionales</b>: ' + M('x = ' + (e.tpm || e.t1 + ',\\ ' + e.t2)) + ' (≈ ' + f(e.x1, 4) + ' y ' + f(e.x2, 4) + ').')]); }
        else if (o.g > 2) st.push(['4. Sin más raíces racionales', 'El cociente de grado ' + o.g + ' no tiene raíces racionales: sus raíces reales (si las hay) se aproximan por bisección.']);
        else if (o.g === 1) st.push(['4. Factor lineal', 'Queda un factor lineal: su raíz ya es racional.']);
        st.push(['5. Teorema fundamental del álgebra', 'Grado ' + o.n + ' → ' + o.n + ' raíces contando multiplicidad. Reales (ceros de la gráfica): ' + (o.reales.length ? M(o.reales.map(function (x) { return f(x, 4); }).join(',\\ ')) : 'ninguna') + '.']);
        return st;
      },
      dibujar: function (o, i, raiz) {
        var xs = o.reales.concat([0]), x0 = Math.min.apply(null, xs) - 1.5, x1 = Math.max.apply(null, xs) + 1.5, ys = [], fn = function (x) { return X.horner(o.c, x); };
        var xa = Math.min.apply(null, xs) - 0.6, xb = Math.max.apply(null, xs) + 0.6; for (var t = xa; t <= xb; t += (xb - xa) / 80) ys.push(fn(t)); var y0 = Math.max(Math.min.apply(null, ys), -60), y1 = Math.min(Math.max.apply(null, ys), 60), p = (y1 - y0) * 0.12 + 1;
        var Cc = X.cart($('svg.mx-fig', raiz), { W: 640, H: 320, x0: x0, x1: x1, y0: Math.min(y0, 0) - p, y1: Math.max(y1, 0) + p }); X.recorta(Cc);
        Cc.plot(fn, { col: X.COL.x, anim: i === 4 });
        if (i < 0 || i >= 2) o.R.raices.forEach(function (q) { Cc.pt(Q.val(q), 0, { col: X.COL.y, r: 7, label: qt(q).replace(/\\dfrac\{(\d+)\}\{(\d+)\}/, '$1/$2'), dy: 20 }); });
        if ((i < 0 || i >= 3) && o.extra && o.extra.tipo === 'dos') [o.extra.x1, o.extra.x2].forEach(function (x) { Cc.pt(x, 0, { col: X.COL.par, r: 6, label: '≈' + f(x, 3), dy: 20 }); });
      }
    });
  }

  /* ---------- Lab: multiplicidad ---------- */
  function labMult() {
    var raiz = $('#lab-mult'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['m1', 'Multiplicidad de x = −2', 1, 4, 1, 2], ['m2', 'Multiplicidad de x = 1', 1, 4, 1, 1]], function (v) {
      var fn = function (x) { return Math.pow(x + 2, v.m1) * Math.pow(x - 1, v.m2); }, mx = 0; for (var t = -3.2; t <= 2.2; t += 0.02) mx = Math.max(mx, Math.abs(fn(t)));
      var Y = Math.max(2, mx * 1.1), Cc = X.cart(svg, { W: 640, H: 320, x0: -3.5, x1: 2.5, y0: -Y, y1: Y, step: 0.5, lstep: 1 }); X.recorta(Cc);
      Cc.plot(fn, { col: X.COL.x });
      var dsc = function (m) { return m % 2 === 0 ? 'toca el eje y <b>rebota</b> (multiplicidad par)' : m === 1 ? '<b>cruza</b> el eje (multiplicidad 1)' : '<b>cruza aplanándose</b> (multiplicidad impar ≥ 3)'; };
      Cc.pt(-2, 0, { col: X.COL.par, r: 7, label: 'x = −2 (m = ' + v.m1 + ')', dy: 20 }); Cc.pt(1, 0, { col: X.COL.y, r: 7, label: 'x = 1 (m = ' + v.m2 + ')', dy: 20 });
      var n = v.m1 + v.m2;
      res.innerHTML = '<p class="mb-1">' + M('f(x) = (x + 2)^{' + v.m1 + '}(x - 1)^{' + v.m2 + '}') + ', grado ' + M(n) + '.</p><ul class="mb-0"><li>En ' + M('x = -2') + ' la gráfica ' + dsc(v.m1) + '.</li><li>En ' + M('x = 1') + ' la gráfica ' + dsc(v.m2) + '.</li><li>Grado ' + (n % 2 ? '<b>impar</b>: los extremos van a lados opuestos.' : '<b>par</b>: los dos extremos suben.') + '</li></ul><p class="mt-1 mb-0 mx-nota">La escala vertical se ajusta sola para que se vea la forma completa.</p>';
      Util.tex(res);
    });
  }

  /* ---------- EJ: bisección ---------- */
  function ejBis() {
    X.ejemplo({
      raiz: '#ej-bis', id: 'MAT4-U1-T03-EJ03', propuesta: { c: '1, 0, 0, -2', a: '1', b: '2', n: '6' },
      validar: function (v) { var c = X.leePol(v.c), a = X.num(v.a), b = X.num(v.b), n = X.num(v.n); if (!c || c.length < 2) return 'Escribe los coeficientes de f.'; if (a === null || b === null || !(a < b)) return 'Escribe un intervalo con ' + M('a < b') + '.'; if (!(n >= 1 && n <= 12 && Number.isInteger(n))) return 'Usa de 1 a 12 iteraciones.';
        var fa = X.horner(c, a), fb = X.horner(c, b); if (fa === 0 || fb === 0) return 'Un extremo ya es raíz: ' + M('f(' + (fa === 0 ? vt(a) : vt(b)) + ') = 0') + '.'; if (fa * fb > 0) return '<b>Condición del método:</b> ' + M('f(a)') + ' y ' + M('f(b)') + ' deben tener signos contrarios (' + M('f(a) = ' + f(fa, 4)) + ', ' + M('f(b) = ' + f(fb, 4)) + ').'; return null; },
      preparar: function (v) { var c = X.leePol(v.c), a = X.num(v.a), b = X.num(v.b), n = X.num(v.n), it = [], A = a, B = b;
        for (var k = 1; k <= n; k++) { var m = (A + B) / 2, fa = X.horner(c, A), fm = X.horner(c, m); it.push({ k: k, a: A, b: B, m: m, fa: fa, fm: fm }); if (fm === 0) { A = B = m; break; } if (fa * fm < 0) B = m; else A = m; }
        return { c: c, a0: a, b0: b, it: it, A: A, B: B, m: (A + B) / 2, err: (B - A) / 2 }; },
      resumen: function (o) { return '<p class="mb-0">Aproximación: ' + M(C('sol', 'x \\approx ' + f(o.m, 6))) + ' con error menor que ' + M(f(o.err, 6)) + '.</p>'; },
      pasos: function (o) {
        var st = [['1. Cambio de signo', M('f(' + vt(o.a0) + ') = ' + f(X.horner(o.c, o.a0), 4)) + ' y ' + M('f(' + vt(o.b0) + ') = ' + f(X.horner(o.c, o.b0), 4)) + ' tienen signos contrarios: hay un cero en ' + M('[' + vt(o.a0) + ',\\ ' + vt(o.b0) + ']') + '.']];
        st.push(['2. Iteraciones', 'En cada fila se evalúa el punto medio ' + M('m') + ' y se conserva la mitad donde cambia el signo:' + X.htable(['k', 'a', 'b', 'm', 'f(m)', 'Nuevo intervalo'], o.it.map(function (r) { var izq = r.fa * r.fm < 0; return [r.k, f(r.a, 6), f(r.b, 6), f(r.m, 6), { v: f(r.fm, 5), c: r.fm > 0 ? '' : '' }, M(izq ? '[' + f(r.a, 6) + ',\\ ' + f(r.m, 6) + ']' : '[' + f(r.m, 6) + ',\\ ' + f(r.b, 6) + ']')]; }))]);
        st.push(['3. Resultado', 'Tras ' + o.it.length + ' pasos el intervalo mide ' + M(f(o.B - o.A, 6)) + ' (la mitad cada vez: ' + M('\\tfrac{' + vt(o.b0 - o.a0) + '}{2^{' + o.it.length + '}}') + '). Su punto medio ' + M(C('sol', f(o.m, 6))) + ' aproxima la raíz con error menor que ' + M(f(o.err, 6)) + '.']);
        return st;
      },
      dibujar: function (o, i, raiz) { var w = o.b0 - o.a0, Cc, fn = function (x) { return X.horner(o.c, x); }, ys = [];
        for (var t = o.a0 - w * 0.3; t <= o.b0 + w * 0.3; t += w / 50) ys.push(fn(t)); var y0 = Math.min.apply(null, ys.concat([0])), y1 = Math.max.apply(null, ys.concat([0])), p = (y1 - y0) * 0.12 + 0.2;
        Cc = X.cart($('svg.mx-fig', raiz), { W: 640, H: 300, x0: o.a0 - w * 0.3, x1: o.b0 + w * 0.3, y0: y0 - p, y1: y1 + p }); X.recorta(Cc);
        var A = o.a0, B = o.b0; if (i < 0 || i >= 1) { A = o.A; B = o.B; }
        Cc.rect(A, y0 - p, B - A, y1 - y0 + 2 * p, { fill: 'rgba(136,14,79,.12)' });
        Cc.plot(fn, { col: X.COL.x }); Cc.pt(A, 0, { col: X.COL.par, r: 5, label: 'a', dy: 18 }); Cc.pt(B, 0, { col: X.COL.par, r: 5, label: 'b', dy: 18 });
        if (i < 0 || i >= 2) Cc.pt(o.m, 0, { col: X.COL.sol, r: 6, label: '≈ ' + f(o.m, 4), dy: -12 }); }
    });
  }

  /* ---------- Banco ---------- */
  function polAz() { var r = [R.nz(-3, 3), R.int(-3, 3), R.nz(-4, 4)], a = R.pick([1, 1, 2, -1]); return X.desdeRaices(a, r); }
  var gens = [
    function () { var c = [R.nz(-2, 2), R.int(-4, 4), R.int(-6, 6), R.int(-8, 8)], k = R.nz(-3, 3), S = X.sintetica(c, k), r = Q.val(S.r);
      return { enun: 'Sin dividir, ¿cuál es el residuo de dividir ' + M('f(x) = ' + X.polTex(c)) + ' entre ' + M('x ' + (k < 0 ? '+ ' + (-k) : '- ' + k)) + '?', campos: [{ et: 'Residuo', v: r }],
        resp: [['Teorema del residuo', 'El residuo es ' + M('f(' + k + ')') + '.'], ['Evaluación', M('f(' + k + ') = ' + X.sustTex(c, k) + ' = ' + r)]] }; },
    function () { var c = polAz(), k = R.int(-4, 4), r = X.horner(c, k), es = r === 0;
      return X.opcion('¿Es ' + M('x ' + (k < 0 ? '+ ' + (-k) : '- ' + k)) + ' un factor de ' + M('f(x) = ' + X.polTex(c)) + '?', es ? 'Sí, porque f(' + k + ') = 0' : 'No, porque f(' + k + ') = ' + r, [es ? 'No, porque el residuo no es 0' : 'Sí, porque f(' + k + ') = 0', 'Solo si el coeficiente principal es 1'],
        [['Teorema del factor', M('f(' + k + ') = ' + X.sustTex(c, k) + ' = ' + r) + '. ' + (es ? 'Residuo 0: sí es factor.' : 'Residuo distinto de 0: no es factor.')]]); },
    function () { var c = [1, R.int(-5, 5), R.int(-6, 6), R.int(-9, 9)], k = R.nz(-3, 3), S = X.sintetica(c, k);
      return { enun: 'Divide ' + M(X.polTex(c)) + ' entre ' + M('x ' + (k < 0 ? '+ ' + (-k) : '- ' + k)) + ' con división sintética. Escribe los coeficientes del cociente y el residuo.', campos: [{ et: 'Coef. de x²', v: Q.val(S.coc[0]) }, { et: 'Coef. de x', v: Q.val(S.coc[1]) }, { et: 'Término indep.', v: Q.val(S.coc[2]) }, { et: 'Residuo', v: Q.val(S.r) }],
        resp: [['División sintética', X.sintTabla(S, null)], ['Resultado', M('q(x) = ' + X.polTexQ(S.coc)) + ', ' + M('r = ' + qt(S.r))]] }; },
    function () { var an = R.pick([1, 2, 3]), a0 = R.pick([4, 6, 8, 9, 10, 12]), cand = X.candidatos([an, 0, a0]).lista.map(Q.val), no = R.pick([5, 7, 11, 13].filter(function (t) { return a0 % t !== 0; })) / (an === 1 ? 1 : R.pick([1, an])), sis = R.shuffle(cand.filter(function (x) { return x > 0; })).slice(0, 3);
      return X.opcion('Para un polinomio con coeficientes enteros, coeficiente principal ' + M(an) + ' y término independiente ' + M(a0) + ', ¿cuál de estos números <b>no</b> puede ser raíz racional?', M(vt(no)), sis.map(function (x) { return M(vt(x)); }),
        [['Raíces racionales', 'Los candidatos son ' + M('\\pm\\tfrac{p}{q}') + ' con ' + M('p\\mid ' + a0) + ' y ' + M('q\\mid ' + an) + '. ' + M(vt(no)) + ' no tiene esa forma.']]); },
    function () { var r = R.int(-3, 3), m = R.int(1, 4), s = R.int(-3, 3), mm = R.int(1, 3);
      if (s === r) s = r + 1; var tx = 'f(x) = (x ' + (r < 0 ? '+ ' + (-r) : '- ' + r) + ')^{' + m + '}(x ' + (s < 0 ? '+ ' + (-s) : '- ' + s) + ')^{' + mm + '}', cor = m % 2 === 0 ? 'Toca el eje y rebota' : m === 1 ? 'Cruza el eje' : 'Cruza el eje aplanándose';
      return X.opcion('En ' + M(tx) + ', ¿qué hace la gráfica en ' + M('x = ' + r) + '?', cor, ['Toca el eje y rebota', 'Cruza el eje', 'Cruza el eje aplanándose', 'No toca el eje'], [['Multiplicidad', M('x = ' + r) + ' tiene multiplicidad ' + m + ' (' + (m % 2 ? 'impar' : 'par') + ').']]); },
    function () { var n = R.int(3, 7); return { enun: 'Un polinomio de grado ' + n + ' con coeficientes reales tiene 2 raíces complejas no reales. ¿Cuántas raíces reales tiene (contando multiplicidad)?', campos: [{ et: 'Raíces reales', v: n - 2 }], resp: [['Teorema fundamental del álgebra', 'Grado ' + n + ' → ' + n + ' raíces en total; ' + n + ' − 2 = ' + (n - 2) + ' son reales.']] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [ejSint, labRes, ejRac, labMult, ejBis, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
