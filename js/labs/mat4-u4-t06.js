/* LABORATORIOS · MAT4-U4-T06 (4.6 Funciones A sen(Bx + C) + D y A cos(Bx + C) + D) · Aprendizajes 10, 11 y 12.
   Deslizadores A, B, C, D con colores (lab, regla 9.1), identificar parámetros (EJ), de los parámetros a la gráfica
   con cinco puntos clave (EJ), de la gráfica a la expresión (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, f = X.fmt, el = X.el, COL = X.COL;
  var PI = Math.PI, TAU = 2 * PI, P = X.PAR, pc = X.pc, piTxt = X.piTxt, SEN = X.SEN;
  /* número en TeX: múltiplo sencillo de π o fracción */
  function tx(v) { if (Math.abs(v) < 1e-12) return '0'; return X.toFrac(v / PI, 24) ? X.piTex(v, 24) : X.qTex(v); }
  function txt(v) { if (Math.abs(v) < 1e-12) return '0'; return X.toFrac(v / PI, 24) ? piTxt(v, 24) : f(v, 3); }
  /* A·sen(Bx + C) + D con los colores de cada parámetro */
  function fT(A, B, Cn, D, fn, v) {
    v = v || 'x'; var nom = X.trigTex(fn), a = A === 1 ? '' : A === -1 ? pc('A', '-') : pc('A', tx(A)) + '\\,';
    var b = B === 1 ? v : B === -1 ? pc('B', '-') + v : pc('B', tx(B)) + v, c = Math.abs(Cn) < 1e-12 ? '' : (Cn < 0 ? ' - ' : ' + ') + pc('C', tx(Math.abs(Cn)));
    var d = Math.abs(D) < 1e-12 ? '' : (D < 0 ? ' - ' : ' + ') + pc('D', tx(Math.abs(D)));
    return a + nom + '\\left(' + b + c + '\\right)' + d;
  }
  function insignias(A, B, Cn, D) { return '<div class="d-flex flex-wrap gap-1 mb-1">' + X.insP('A', A, txt(A)) + X.insP('B', B, txt(B)) + X.insP('C', Cn, txt(Cn)) + X.insP('D', D, txt(D)) + '</div>'; }
  function datos(A, B, Cn, D, fn) { var F = X.trig(fn); return { A: A, B: B, C: Cn, D: D, fn: fn, T: TAU / Math.abs(B), h: -Cn / B, fx: function (x) { return A * F(B * x + Cn) + D; } }; }
  /* gráfica anotada: niv 0 base, 1 línea media, 2 amplitud, 3 periodo, 4 desfase */
  function grafica(svg, o, niv, op) {
    op = op || {}; var span = Math.max(TAU, 2.2 * o.T), x0 = op.x0 != null ? op.x0 : Math.min(-0.4, o.h - 0.25 * o.T), x1 = op.x1 != null ? op.x1 : x0 + span, top = o.D + Math.abs(o.A), bot = o.D - Math.abs(o.A);
    var y0 = Math.min(-1.5, bot - 1.2), y1 = Math.max(1.5, top + 1.6), Hh = +(svg.getAttribute('viewBox') || '0 0 640 320').split(' ')[3] || 320;
    var st = o.T >= 3 * PI ? PI : o.T >= PI ? PI / 2 : o.T >= 1.5 ? 0.5 : 0.25, piEje = X.toFrac(o.T / PI, 24) || X.toFrac(o.h / PI, 24);
    if (!piEje) st = o.T >= 6 ? 1 : o.T >= 2 ? 0.5 : 0.25;
    var Cc = X.cart(svg, { W: 640, H: Hh, x0: x0, x1: x1, y0: y0, y1: y1, step: st, lstep: (x1 - x0) / st > 14 ? st * 2 : st, ystep: 1, lystep: (y1 - y0) > 12 ? 2 : 1, xf: piEje ? function (t) { return piTxt(t, 24); } : null }); X.recorta(Cc);
    if (op.base !== false) Cc.plot(X.trig(o.fn), { col: '#94a3b8', w: 2, dash: '6 5', n: 600 });
    if (niv >= 1) { Cc.hline(o.D, { col: P.D, w: 2.2 }); Cc.txt(x1, o.D, 'y = ' + txt(o.D), { dx: -4, dy: -6, anchor: 'end', col: P.D, cls: 'mx-tick' }); }
    if (niv >= 2) { Cc.hline(top, { col: '#cbd5e1', w: 1.2 }); Cc.hline(bot, { col: '#cbd5e1', w: 1.2 }); }
    Cc.plot(o.fx, { col: op.col || COL.x, w: 3.2, n: 800, anim: op.anim });
    var xs = o.h; /* inicio de un ciclo (argumento 0) */
    if (niv >= 2) { var xa = xs + (o.fn === 'cos' ? 0 : o.T / 4) * 1; if (o.A < 0) xa = xs + (o.fn === 'cos' ? o.T / 2 : 3 * o.T / 4); if (o.B < 0) xa = 2 * xs - xa; Cc.seg(xa, o.D, xa, top, { col: P.A, w: 4, top: true }); Cc.txt(xa, (o.D + top) / 2, '|A| = ' + txt(Math.abs(o.A)), { dx: 8, anchor: 'start', col: P.A, cls: 'mx-tick' }); }
    if (niv >= 3) { var yb = top + 0.7; Cc.seg(xs, yb, xs + o.T, yb, { col: P.B, w: 3.5, top: true }); Cc.seg(xs, top, xs, yb + 0.2, { col: P.B, w: 1.4, dash: '3 3', top: true }); Cc.seg(xs + o.T, top, xs + o.T, yb + 0.2, { col: P.B, w: 1.4, dash: '3 3', top: true }); Cc.txt(xs + o.T / 2, yb, 'T = ' + txt(o.T), { dy: -7, col: P.B, cls: 'mx-tick' }); }
    if (niv >= 4 && Math.abs(o.h) > 1e-9) { Cc.seg(0, o.D, o.h, o.D, { col: P.C, w: 4.5, top: true }); Cc.pt(o.h, o.D, { col: P.C, r: 6, label: 'desfase ' + txt(o.h), dy: 18, dx: 0, anchor: 'middle', lcol: P.C }); }
    return Cc;
  }

  /* ---------- Lab: A, B, C, D ---------- */
  function labAbcd() {
    var raiz = $('#lab-abcd'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), sel = $('#abcd-fn', raiz), S;
    function dibuja(v) {
      var A = v.A, B = v.B, Cn = v.k * PI / 4, D = v.D, fn = sel.value;
      if (A === 0) { var Cc = X.cart(svg, { W: 640, H: 360, x0: -TAU, x1: TAU, y0: -5, y1: 5, step: PI / 2, lstep: PI, ystep: 1, xf: function (t) { return piTxt(t); } }); Cc.plot(function () { return D; }, { col: COL.x }); res.innerHTML = '<p class="mb-0 lab-msg">Con ' + M('A = 0') + ' la función es la constante ' + M('y = ' + f(D)) + ': no oscila.</p>'; Util.tex(res); return; }
      var o = datos(A, B, Cn, D, fn); grafica(svg, o, 4, { x0: -TAU - 0.2, x1: TAU + 0.2 });
      res.innerHTML = insignias(A, B, Cn, D) + MD('f(x) = ' + fT(A, B, Cn, D, fn)) + '<ul class="mb-0">' +
        '<li>' + M(pc('A', 'A')) + ': amplitud ' + M('|A| = ' + tx(Math.abs(A))) + (A < 0 ? ', y como ' + M('A < 0') + ' la gráfica se refleja respecto a la línea media' : '') + '. Máximo ' + M(tx(D + Math.abs(A))) + ', mínimo ' + M(tx(D - Math.abs(A))) + '.</li>' +
        '<li>' + M(pc('B', 'B')) + ': periodo ' + M('T = \\tfrac{2\\pi}{' + tx(Math.abs(B)) + '} = ' + tx(o.T)) + ', frecuencia ' + M('\\tfrac{1}{T} \\approx ' + f(1 / o.T, 3)) + ' ciclos por unidad.</li>' +
        '<li>' + M(pc('C', 'C')) + ': desfase ' + M('-\\tfrac{C}{B} = ' + tx(o.h)) + (Math.abs(o.h) < 1e-9 ? ' (sin desplazamiento).' : ' (' + (o.h > 0 ? 'a la derecha' : 'a la izquierda') + ').') + '</li>' +
        '<li>' + M(pc('D', 'D')) + ': línea media ' + M('y = ' + tx(D)) + ' (desplazamiento vertical).</li></ul>';
      Util.tex(res);
    }
    S = X.sliders($('.ctl', raiz), [['A', 'A', -3, 3, 0.5, 2], ['B', 'B', 0.5, 4, 0.5, 2], ['k', 'C (múltiplos de π/4)', -8, 8, 1, 2], ['D', 'D', -2, 2, 0.5, 1]], dibuja);
    X.ctlP(raiz, { A: 'A', B: 'B', k: 'C', D: 'D' });
    sel.addEventListener('change', function () { dibuja(S.read()); });
  }

  function leeP(s) { var p = X.leePi(s); return p ? p.v : null; }

  /* ---------- EJ: identificar ---------- */
  function ejIdent() {
    X.ejemplo({
      raiz: '#ej-ident', id: 'MAT4-U4-T06-EJ01', propuesta: { fn: 'sen', A: '3', B: '2', C: '-pi/2', D: '1' },
      validar: function (v) { var o = ['A', 'B', 'C', 'D'].map(function (k) { return leeP(v[k]); }); if (o.some(function (x) { return x == null; })) return 'Escribe A, B, C y D (puedes usar pi: -pi/2).'; if (o[0] === 0) return '<b>Restricción:</b> ' + M('A \\ne 0') + '.'; if (o[1] === 0) return '<b>Restricción:</b> ' + M('B \\ne 0') + '.'; if (Math.abs(o[0]) > 20 || Math.abs(o[3]) > 20 || Math.abs(o[1]) > 20 || Math.abs(o[1]) < 0.05 || Math.abs(o[2]) > 40) return 'Usa valores moderados (|A|, |D| ≤ 20; 0.05 ≤ |B| ≤ 20).'; return null; },
      preparar: function (v) { return datos(leeP(v.A), leeP(v.B), leeP(v.C), leeP(v.D), v.fn); },
      abc: function (o) { return insignias(o.A, o.B, o.C, o.D); },
      resumen: function (o) { return MD('f(x) = ' + fT(o.A, o.B, o.C, o.D, o.fn)); },
      pasos: function (o) {
        var st = [];
        st.push(['1. Parámetros', 'Se compara con ' + M(pc('A', 'A') + X.trigTex(o.fn) + '(' + pc('B', 'B') + 'x + ' + pc('C', 'C') + ') + ' + pc('D', 'D')) + ': ' + M('A = ' + tx(o.A) + ',\\ B = ' + tx(o.B) + ',\\ C = ' + tx(o.C) + ',\\ D = ' + tx(o.D)) + '.']);
        st.push(['2. Desplazamiento vertical', 'Línea media ' + M('y = D = ' + tx(o.D)) + '.']);
        st.push(['3. Amplitud', M('|A| = ' + tx(Math.abs(o.A))) + (o.A < 0 ? '; el signo negativo refleja la gráfica respecto a la línea media' : '') + '. Máximo ' + M('D + |A| = ' + tx(o.D + Math.abs(o.A))) + ' y mínimo ' + M('D - |A| = ' + tx(o.D - Math.abs(o.A))) + '.']);
        st.push(['4. Periodo y frecuencia', MD('T = \\dfrac{2\\pi}{|B|} = \\dfrac{2\\pi}{' + tx(Math.abs(o.B)) + '} = ' + tx(o.T) + ',\\qquad \\text{frecuencia} = \\dfrac{1}{T} \\approx ' + f(1 / o.T, 4))]);
        st.push(['5. Desfasamiento', MD('-\\dfrac{C}{B} = -\\dfrac{' + tx(o.C) + '}{' + tx(o.B) + '} = ' + tx(o.h)) + (Math.abs(o.h) < 1e-9 ? 'No hay desplazamiento horizontal.' : 'La gráfica básica se recorre ' + M(tx(Math.abs(o.h))) + ' unidades a la <b>' + (o.h > 0 ? 'derecha' : 'izquierda') + '</b>: un ciclo empieza en ' + M('x = ' + tx(o.h)) + '.')]);
        return st;
      },
      dibujar: function (o, i, rz) { var n = i < 0 ? 4 : [0, 1, 2, 3, 4][i]; grafica($('svg.mx-fig', rz), o, n, { anim: i === 0 }); }
    });
  }

  /* ---------- EJ: cinco puntos clave ---------- */
  function ejCinco() {
    X.ejemplo({
      raiz: '#ej-cinco', id: 'MAT4-U4-T06-EJ02', propuesta: { fn: 'sen', A: '2', T: 'pi', h: 'pi/4', D: '1' },
      validar: function (v) { var A = leeP(v.A), T = leeP(v.T), h = leeP(v.h), D = leeP(v.D); if ([A, T, h, D].some(function (x) { return x == null; })) return 'Escribe los cuatro valores (puedes usar pi).'; if (A <= 0) return 'La amplitud debe ser positiva.'; if (T <= 0) return 'El periodo debe ser positivo.'; if (T < 0.3 || T > 60 || A > 20 || Math.abs(D) > 20 || Math.abs(h) > 60) return 'Usa valores moderados (0.3 ≤ T ≤ 60, amplitud ≤ 20).'; return null; },
      preparar: function (v) { var T = leeP(v.T), h = leeP(v.h), B = TAU / T, o = datos(leeP(v.A), B, -B * h, leeP(v.D), v.fn); o.T = T; o.h = h;
        var ys = v.fn === 'cos' ? [1, 0, -1, 0, 1] : [0, 1, 0, -1, 0]; o.P = ys.map(function (k, j) { return [h + j * T / 4, o.D + k * o.A]; }); return o; },
      abc: function (o) { return insignias(o.A, o.B, o.C, o.D); },
      resumen: function (o) { return MD('f(x) = ' + fT(o.A, o.B, o.C, o.D, o.fn)); },
      pasos: function (o) {
        var st = [];
        st.push(['1. B a partir del periodo', MD('|B| = \\dfrac{2\\pi}{T} = \\dfrac{2\\pi}{' + tx(o.T) + '} = ' + tx(o.B)) + 'Frecuencia: ' + M('\\tfrac{1}{T} \\approx ' + f(1 / o.T, 4)) + '.']);
        st.push(['2. C a partir del desfase', 'Como el desfase es ' + M('-\\tfrac{C}{B}') + ': ' + M('C = -B\\cdot(' + tx(o.h) + ') = ' + tx(o.C)) + '.']);
        st.push(['3. La función', M('A = ' + tx(o.A) + '') + ' (amplitud), ' + M('D = ' + tx(o.D)) + ':' + MD('f(x) = ' + fT(o.A, o.B, o.C, o.D, o.fn))]);
        st.push(['4. Cinco puntos clave', 'Un ciclo va de ' + M('x = ' + tx(o.h)) + ' a ' + M(tx(o.h + o.T)) + '; se divide en cuartos de ' + M('\\tfrac{T}{4} = ' + tx(o.T / 4)) + ':' + X.htable([M('x')].concat(o.P.map(function (p) { return M(tx(p[0])); })), [[M('f(x)')].concat(o.P.map(function (p) { return M(tx(p[1])); }))])]);
        st.push(['5. Graficar', 'Se unen los cinco puntos con una curva suave y el ciclo se repite a ambos lados cada ' + M(tx(o.T)) + '.']);
        return st;
      },
      dibujar: function (o, i, rz) {
        var n = i < 0 ? 9 : i, svg = $('svg.mx-fig', rz);
        if (n < 4) { var Cc = grafica(svg, o, 1, { base: false, col: 'rgba(0,0,0,0)' }); if (n >= 2) { Cc.vline(o.h, { col: P.C }); Cc.vline(o.h + o.T, { col: P.B }); } return; }
        var C2 = grafica(svg, o, 3, { base: false, col: n >= 4 ? COL.x : 'rgba(0,0,0,0)', anim: i === 4 });
        o.P.forEach(function (p, j) { C2.pt(p[0], p[1], { col: COL.par, r: 6.5, label: '(' + txt(p[0]) + ', ' + txt(p[1]) + ')', dy: p[1] >= o.D ? -10 : 20, anchor: 'middle', dx: 0 }); });
      }
    });
  }

  /* ---------- EJ: de la gráfica a la expresión ---------- */
  function ejGraf() {
    X.ejemplo({
      raiz: '#ej-graf', id: 'MAT4-U4-T06-EJ03', propuesta: { mx: '5', mn: '-1', T: '2pi', xm: 'pi/3' },
      validar: function (v) { var a = ['mx', 'mn', 'T', 'xm'].map(function (k) { return leeP(v[k]); }); if (a.some(function (x) { return x == null; })) return 'Escribe los cuatro valores (puedes usar pi).'; if (a[0] <= a[1]) return 'El máximo debe ser mayor que el mínimo.'; if (a[2] <= 0) return 'El periodo debe ser positivo.'; if (a[2] < 0.3 || a[2] > 60 || Math.abs(a[0]) > 30 || Math.abs(a[1]) > 30 || Math.abs(a[3]) > 60) return 'Usa valores moderados.'; return null; },
      preparar: function (v) { var mx = leeP(v.mx), mn = leeP(v.mn), T = leeP(v.T), xm = leeP(v.xm), A = (mx - mn) / 2, D = (mx + mn) / 2, B = TAU / T;
        var o = datos(A, B, -B * xm, D, 'cos'); o.T = T; o.h = xm; o.mx = mx; o.mn = mn; o.xm = xm; o.Cs = PI / 2 - B * xm; return o; },
      abc: function (o) { return insignias(o.A, o.B, o.C, o.D); },
      resumen: function (o) { return MD('f(x) = ' + fT(o.A, o.B, o.C, o.D, 'cos') + '\\quad\\text{o}\\quad f(x) = ' + fT(o.A, o.B, o.Cs, o.D, 'sen')); },
      pasos: function (o) {
        var st = [];
        st.push(['1. Amplitud y línea media', MD('A = \\dfrac{' + tx(o.mx) + ' - ' + X.par(tx(o.mn)) + '}{2} = ' + tx(o.A) + ',\\qquad D = \\dfrac{' + tx(o.mx) + ' + ' + X.par(tx(o.mn)) + '}{2} = ' + tx(o.D))]);
        st.push(['2. B a partir del periodo', MD('B = \\dfrac{2\\pi}{T} = \\dfrac{2\\pi}{' + tx(o.T) + '} = ' + tx(o.B))]);
        st.push(['3. Con coseno', 'El coseno tiene su máximo cuando el argumento vale 0: ' + M(tx(o.B) + '\\cdot ' + X.par(tx(o.xm)) + ' + C = 0 \\Rightarrow C = ' + tx(o.C)) + '.' + MD('f(x) = ' + fT(o.A, o.B, o.C, o.D, 'cos'))]);
        st.push(['4. Con seno', 'El seno tiene su máximo cuando el argumento vale ' + M('\\tfrac{\\pi}{2}') + ': ' + M(tx(o.B) + '\\cdot ' + X.par(tx(o.xm)) + ' + C = \\tfrac{\\pi}{2} \\Rightarrow C = ' + tx(o.Cs)) + '.' + MD('f(x) = ' + fT(o.A, o.B, o.Cs, o.D, 'sen'))]);
        st.push(['5. Comprobación', M('f(' + tx(o.xm) + ') = ' + tx(o.A) + '\\cos 0 + ' + X.par(tx(o.D)) + ' = ' + tx(o.mx)) + ': coincide con el máximo. Las dos expresiones describen la misma gráfica.']);
        return st;
      },
      dibujar: function (o, i, rz) {
        var n = i < 0 ? 9 : i, Cc = grafica($('svg.mx-fig', rz), o, n >= 1 ? 3 : 1, { base: false });
        Cc.pt(o.xm, o.mx, { col: COL.res, r: 7, label: 'máx (' + txt(o.xm) + ', ' + txt(o.mx) + ')', dy: -10, dx: 0, anchor: 'middle' });
        if (n >= 3) Cc.plot(function (x) { return o.A * Math.sin(o.B * x + o.Cs) + o.D; }, { col: COL.par, w: 2, dash: '4 6', n: 800, top: true });
      }
    });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var A = R.pick([-4, -3, -2, 2, 3, 5]), B = R.pick([1, 2, 3]), D = R.int(-2, 2); return { enun: '¿Cuál es la amplitud de ' + M('f(x) = ' + fT(A, B, 0, D, R.pick(['sen', 'cos']))) + '?', campos: [{ et: 'Amplitud', v: Math.abs(A) }], resp: [['|A|', M('|' + A + '| = ' + Math.abs(A))]] }; },
    function () { var B = R.pick([2, 3, 4, 0.5, PI, PI / 2]); return { enun: '¿Cuál es el periodo de ' + M('f(x) = ' + fT(1, B, 0, 0, R.pick(['sen', 'cos']))) + '? (puedes escribir con pi)', campos: [{ et: 'T', v: TAU / B, tol: 1e-3 }], resp: [['2π/|B|', M('T = \\tfrac{2\\pi}{' + tx(B) + '} = ' + tx(TAU / B))]] }; },
    function () { var B = R.pick([1, 2, 3]), h = R.pick([PI / 4, PI / 6, -PI / 3, PI / 2, -PI / 4]), Cn = -B * h; return { enun: 'Encuentra el desfasamiento ' + M('-\\tfrac{C}{B}') + ' de ' + M('f(x) = ' + fT(1, B, Cn, 0, 'sen')) + ' (con pi).', campos: [{ et: 'Desfase', v: h, tol: 1e-3 }], resp: [['−C/B', M('-\\tfrac{' + tx(Cn) + '}{' + B + '} = ' + tx(h))]] }; },
    function () { var A = R.pick([-3, -2, 2, 4]), D = R.int(-3, 3); return { enun: '¿Cuáles son el valor máximo y el mínimo de ' + M('f(x) = ' + fT(A, 2, 0, D, 'cos')) + '?', campos: [{ et: 'Máximo', v: D + Math.abs(A) }, { et: 'Mínimo', v: D - Math.abs(A) }], resp: [['D ± |A|', M(D + ' \\pm ' + Math.abs(A))]] }; },
    function () { return X.opcion('¿Qué parámetro de ' + M('A' + SEN + '(Bx + C) + D') + ' cambia el periodo?', M('B'), [M('A'), M('C'), M('D')], [['Periodo', M('T = \\tfrac{2\\pi}{|B|}') + ': solo depende de ' + M('B') + '. ' + M('A') + ' cambia la amplitud, ' + M('C') + ' el desfase y ' + M('D') + ' la línea media.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labAbcd, ejIdent, ejCinco, ejGraf, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
