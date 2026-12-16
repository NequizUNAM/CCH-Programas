/* LABORATORIOS · MAT3-U1-T02 (1.2 Solución de triángulos rectángulos especiales) · Aprendizaje 4.
   Animación equilátero → 30°-60° y cuadrado → 45° (lab), triángulo especial con valores exactos (EJ),
   modos DEG / RAD / GRAD de la calculadora (EJ) y banco sin calculadora (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, T = X.T, Q = X.Q;
  /* q·√r en texto plano para el SVG */
  function radTxt(a) { if (a.q[1] !== 1) return null; var q = String(a.q[0]); if (a.r === 1) return q; return (q === '1' ? '' : q === '-1' ? '-' : q) + '√' + a.r; }
  /* etiqueta «nombre = exacto ≈ decimal»; si el exacto lleva fracción, solo el decimal (las fracciones en SVG van apiladas) */
  function etq(nom, a) { var t = radTxt(a), v = f(X.radVal(a), 2); return nom + ' = ' + (t === null ? '≈ ' + v : t + (a.r === 1 ? '' : ' ≈ ' + v)); }

  function labEsp() {
    var raiz = $('#lab-esp'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), an = null;
    function eq(t) {
      var G = X.geo(svg, 640, 320), s = 120, A = [120, 290], B = [120 + 2 * s, 290], Cc = [120 + s, 290 - Math.sqrt(3) * s], H = [120 + s, 290], e = X.suave(t);
      G.poly([A, B, Cc], { col: '#1f2937', fill: 'rgba(21,101,192,.12)' });
      if (e > 0.05) { var Hp = X.V2.lerp(Cc, H, Math.min(1, e * 1.4)); G.seg(Cc, Hp, { col: X.COL.sol, w: 3, dash: '6 4' }); }
      if (e > 0.6) { G.poly([A, H, Cc], { col: X.COL.x, fill: 'rgba(21,101,192,.28)' }); G.recto(H, A, Cc, { s: 12 }); G.ang(A, H, Cc, { label: '60°', col: X.COL.par, r: 30 }); G.ang(Cc, A, H, { label: '30°', col: X.COL.y, r: 40 });
        G.cota(A, H, '1', { d: 16 }); G.cota(Cc, A, '2', { d: 18 }); G.txt([H[0] + 22, (H[1] + Cc[1]) / 2], '√3', { col: X.COL.sol, size: 18 }); }
      G.cota(H, B, e > 0.6 ? '1' : '', { d: 16 }); G.cota(B, Cc, '2', { d: 16 }); if (e <= 0.6) G.cota(A, B, '2', { d: 16 });
      G.txt([470, 70], 'Equilátero de lado 2', { anchor: 'start' }); if (e > 0.6) { G.txt([470, 110], 'altura² = 2² − 1² = 3', { anchor: 'start', col: X.COL.sol }); X.fracSvg(G, [455, 150], 'sen 30° =', '1', '2'); X.fracSvg(G, [455, 195], 'cos 30° =', '√3', '2'); X.fracSvg(G, [455, 240], 'sen 60° =', '√3', '2'); G.txt([455, 290], 'tan 60° = √3', { anchor: 'start' }); }
      res.innerHTML = '<p class="mb-0">La altura del equilátero es mediana y bisectriz: corta la base en dos partes de 1 y el ángulo de 60° en dos de 30°. Por Pitágoras, ' + M('h = \\sqrt{2^2 - 1^2} = \\sqrt{3}') + '.</p>'; Util.tex(res);
    }
    function cu(t) {
      var G = X.geo(svg, 640, 320), s = 200, A = [120, 290], B = [120 + s, 290], Cc = [120 + s, 90], D = [120, 90], e = X.suave(t);
      G.poly([A, B, Cc, D], { col: '#1f2937', fill: 'rgba(46,125,50,.1)' });
      if (e > 0.05) G.seg(A, X.V2.lerp(A, Cc, Math.min(1, e * 1.4)), { col: X.COL.sol, w: 3 });
      if (e > 0.6) { G.poly([A, B, Cc], { col: X.COL.y, fill: 'rgba(46,125,50,.3)' }); G.recto(B, A, Cc, { s: 12 }); G.ang(A, B, Cc, { label: '45°', col: X.COL.par, r: 36 }); G.ang(Cc, A, B, { label: '45°', col: X.COL.par, r: 36 }); G.cota(Cc, A, '√2', { d: -18, col: X.COL.sol });
        G.txt([380, 110], 'diagonal² = 1² + 1² = 2', { anchor: 'start', col: X.COL.sol }); X.fracSvg(G, [380, 160], 'sen 45° =', '1', '√2'); X.fracSvg(G, [500, 160], '=', '√2', '2'); X.fracSvg(G, [380, 210], 'cos 45° =', '√2', '2'); X.fracSvg(G, [380, 260], 'tan 45° =', '1', '1', '= 1'); }
      G.cota(A, B, '1', { d: 16 }); G.cota(B, Cc, '1', { d: 16 }); G.txt([380, 70], 'Cuadrado de lado 1', { anchor: 'start' });
      res.innerHTML = '<p class="mb-0">La diagonal parte el cuadrado en dos triángulos rectángulos <b>isósceles</b>: sus ángulos agudos son iguales, ' + M('\\tfrac{90^\\circ}{2} = 45^\\circ') + ', y la hipotenusa mide ' + M('\\sqrt{2}') + '.</p>'; Util.tex(res);
    }
    $('[data-accion="eq"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(2400, eq); });
    $('[data-accion="cu"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(2400, cu); });
    eq(0);
  }

  function ejEsp() {
    var NOM = { hip: 'hipotenusa', op: 'cateto opuesto', ady: 'cateto adyacente' };
    X.ejemplo({
      raiz: '#ej-esp', id: 'MAT3-U1-T02-EJ01', propuesta: { ang: '30', lado: 'hip', v: '10' },
      validar: function (v) { var q = Q.parse(v.v); if (!q) return 'Escribe la medida como entero, decimal o fracción.'; if (q[0] <= 0) return '<b>Restricción:</b> una longitud es positiva.'; return null; },
      preparar: function (v) { var th = +v.ang, E = X.EX[th], m = X.rad(Q.parse(v.v)), H;
        if (v.lado === 'hip') H = m; else if (v.lado === 'op') H = X.radDiv(m, E.sen); else H = X.radDiv(m, E.cos);
        return { th: th, lado: v.lado, m: m, E: E, H: H, op: X.radMul(H, E.sen), ady: X.radMul(H, E.cos) }; },
      resumen: function (o) { return MD(C('sol', '\\text{hip} = ' + X.radTex(o.H) + ',\\quad \\text{op} = ' + X.radTex(o.op) + ',\\quad \\text{ady} = ' + X.radTex(o.ady))); },
      pasos: function (o) {
        var s = [['Dato', 'Ángulo ' + M(o.th + '^\\circ') + ' y ' + NOM[o.lado] + ' ' + M('= ' + X.radTex(o.m)) + '.'], ['Valores exactos', M('\\operatorname{sen}' + o.th + '^\\circ = ' + X.radTex(o.E.sen) + ',\\quad \\cos' + o.th + '^\\circ = ' + X.radTex(o.E.cos) + ',\\quad \\tan ' + o.th + '^\\circ = ' + X.radTex(o.E.tan))]];
        if (o.lado === 'op') s.push(['Hipotenusa: despeja de sen', M('\\text{hip} = \\dfrac{\\text{op}}{\\operatorname{sen}' + o.th + '^\\circ} = \\dfrac{' + X.radTex(o.m) + '}{' + X.radTex(o.E.sen) + '} = ' + X.radTex(o.H))]);
        if (o.lado === 'ady') s.push(['Hipotenusa: despeja de cos', M('\\text{hip} = \\dfrac{\\text{ady}}{\\cos' + o.th + '^\\circ} = \\dfrac{' + X.radTex(o.m) + '}{' + X.radTex(o.E.cos) + '} = ' + X.radTex(o.H))]);
        if (o.lado !== 'op') s.push(['Cateto opuesto', M('\\text{op} = \\text{hip}\\cdot\\operatorname{sen}' + o.th + '^\\circ = ' + X.radTex(o.H) + '\\cdot ' + X.radTex(o.E.sen) + ' = ' + X.radTex(o.op))]);
        if (o.lado !== 'ady') s.push(['Cateto adyacente', M('\\text{ady} = \\text{hip}\\cdot\\cos' + o.th + '^\\circ = ' + X.radTex(o.H) + '\\cdot ' + X.radTex(o.E.cos) + ' = ' + X.radTex(o.ady))]);
        s.push(['Comprobación (Pitágoras)', M('(' + X.radTex(o.op) + ')^2 + (' + X.radTex(o.ady) + ')^2 = ' + f(X.radVal(o.op) ** 2 + X.radVal(o.ady) ** 2, 6) + ' = (' + X.radTex(o.H) + ')^2') + ' ✔']);
        return s;
      },
      dibujar: function (o, i, raiz) {
        var G = X.geo($('svg.mx-fig', raiz), 640, 260), h = X.radVal(o.H), a = X.radVal(o.op), b = X.radVal(o.ady), s = Math.min(380 / b, 200 / a), A = [110, 235], B = [110 + b * s, 235], Cc = [110 + b * s, 235 - a * s];
        G.poly([A, B, Cc], { col: '#1f2937', fill: 'rgba(21,101,192,.1)' }); G.recto(B, A, Cc, { s: 12 }); G.ang(A, B, Cc, { label: o.th + '°', col: X.COL.x, r: 34 });
        var vis = function (k) { return i < 0 || o.lado === k || i >= 2; };
        G.cota(A, B, vis('ady') ? etq('ady', o.ady) : 'ady = ?', { d: 16, col: X.COL.y }); G.cota(B, Cc, vis('op') ? etq('op', o.op) : 'op = ?', { d: 20, col: X.COL.par }); G.cota(Cc, A, vis('hip') ? etq('hip', o.H) : 'hip = ?', { d: 16, col: X.COL.sol });
      }
    });
  }

  function ejModo() {
    X.ejemplo({
      raiz: '#ej-modo', id: 'MAT3-U1-T02-EJ02', propuesta: { n: '30', fn: 'sen' },
      validar: function (v) { return X.num(v.n) === null ? 'Escribe un número.' : null; },
      preparar: function (v) { var n = X.num(v.n), fn = v.fn, g = { DEG: n, RAD: n * 180 / Math.PI, GRAD: n * 0.9 }, val = {}; Object.keys(g).forEach(function (k) { val[k] = T[fn](g[k]); }); return { n: n, fn: fn, g: g, val: val }; },
      resumen: function (o) { return X.htable(['Modo', 'El número ' + f(o.n, 6) + ' significa…', 'En grados', X.NOMBRES[o.fn] === '\\operatorname{sen}' ? 'sen' : o.fn], ['DEG', 'RAD', 'GRAD'].map(function (k) {
        return [k, { DEG: f(o.n, 6) + ' grados', RAD: f(o.n, 6) + ' radianes', GRAD: f(o.n, 6) + ' gradianes' }[k], f(o.g[k], 4) + '°', Math.abs(Math.cos(o.g[k] * Math.PI / 180)) < 1e-12 && o.fn === 'tan' ? 'no definida' : f(o.val[k], 6)]; })); },
      pasos: function (o) { var nm = X.NOMBRES[o.fn];
        return [['DEG (grados)', M(nm + '(' + f(o.n, 6) + '^\\circ) \\approx ' + f(o.val.DEG, 6))],
          ['RAD: convierte a grados', M(f(o.n, 6) + '\\text{ rad}\\cdot\\dfrac{180^\\circ}{\\pi} \\approx ' + f(o.g.RAD, 4) + '^\\circ') + ', ' + M(nm + ' \\approx ' + f(o.val.RAD, 6))],
          ['GRAD: convierte a grados', M(f(o.n, 6) + '^g\\cdot\\dfrac{9}{10} = ' + f(o.g.GRAD, 4) + '^\\circ') + ', ' + M(nm + ' \\approx ' + f(o.val.GRAD, 6))],
          ['Conclusión', 'El mismo número da resultados distintos: antes de calcular, revisa el modo de tu calculadora (D, R o G en la pantalla).']]; }
    });
  }

  var EXPR = [['\\operatorname{sen}30^\\circ + \\cos 60^\\circ', [1, 1], '\\tfrac12 + \\tfrac12'], ['2\\operatorname{sen}30^\\circ\\tan 45^\\circ', [1, 1], '2\\cdot\\tfrac12\\cdot 1'], ['\\operatorname{sen}^2 45^\\circ + \\cos^2 45^\\circ', [1, 1], '\\tfrac24 + \\tfrac24'],
    ['\\tan^2 60^\\circ - \\sec^2 60^\\circ', [-1, 1], '3 - 4'], ['\\tan^2 30^\\circ + 1', [4, 3], '\\tfrac13 + 1'], ['\\operatorname{sen}^2 60^\\circ', [3, 4], '\\left(\\tfrac{\\sqrt3}{2}\\right)^2'], ['\\cos^2 30^\\circ - \\operatorname{sen}^2 30^\\circ', [1, 2], '\\tfrac34 - \\tfrac14'],
    ['4\\operatorname{sen}30^\\circ\\cos 60^\\circ', [1, 1], '4\\cdot\\tfrac12\\cdot\\tfrac12'], ['\\csc 30^\\circ \\cdot \\cos 60^\\circ', [1, 1], '2\\cdot\\tfrac12'], ['\\cot 45^\\circ + \\sec 60^\\circ', [3, 1], '1 + 2']];
  var gens = [
    function () { var th = R.pick([30, 45, 60]), fn = R.pick(['sen', 'cos', 'tan']), ok = X.radTex(X.EX[th][fn]), ds = ['\\tfrac12', '\\tfrac{\\sqrt3}{2}', '\\tfrac{\\sqrt2}{2}', '\\sqrt3', '1', '\\tfrac{\\sqrt3}{3}', '2'].map(function (t) { return M(t); });
      return X.opcion('Sin calculadora: ' + M(X.NOMBRES[fn] + ' ' + th + '^\\circ = ') + ' …', M(ok), ds, [['Tabla de valores exactos', M(X.NOMBRES[fn] + ' ' + th + '^\\circ = ' + ok)]]); },
    function () { var e = R.pick(EXPR); return { enun: 'Calcula sin calculadora: ' + M(e[0]), campos: [{ et: 'Resultado', v: e[1] }], resp: [['Sustituye valores exactos', M(e[0] + ' = ' + e[2] + ' = ' + C('sol', Q.tex(e[1])))]] }; },
    function () { var k = R.int(2, 12); return { enun: 'En un triángulo 30°–60°–90° la hipotenusa mide ' + 2 * k + '. ¿Cuánto mide el cateto opuesto a 30°? ¿Y el opuesto a 60° (a centésimos)?', campos: [{ et: 'op. 30°', v: k }, { et: 'op. 60°', v: k * Math.sqrt(3), tol: 0.01 }],
      resp: [['sen 30°', M(2 * k + '\\cdot\\tfrac12 = ' + k)], ['sen 60°', M(2 * k + '\\cdot\\tfrac{\\sqrt3}{2} = ' + k + '\\sqrt3 \\approx ' + f(k * Math.sqrt(3), 2))]] }; },
    function () { var k = R.int(2, 15); return { enun: 'Los catetos de un triángulo rectángulo isósceles miden ' + k + '. Calcula la hipotenusa (a centésimos).', campos: [{ et: 'hip', v: k * Math.SQRT2, tol: 0.01 }], resp: [['45°', M('\\text{hip} = \\dfrac{' + k + '}{\\operatorname{sen}45^\\circ} = ' + k + '\\sqrt2 \\approx ' + f(k * Math.SQRT2, 2))]] }; },
    function () { var d = R.pick([30, 45, 60, 90, 120, 135, 150, 180, 270]); return { enun: 'Convierte ' + M(d + '^\\circ') + ' a radianes (decimal, 4 cifras) y a gradianes.', campos: [{ et: 'rad', v: d * Math.PI / 180, tol: 0.001 }, { et: 'grad', v: d * 10 / 9, tol: 0.01 }],
      resp: [['Radianes', M(d + '\\cdot\\dfrac{\\pi}{180} = ' + Q.tex(Q.F(d, 180)) + '\\pi \\approx ' + f(d * Math.PI / 180, 4))], ['Gradianes', M(d + '\\cdot\\dfrac{10}{9} \\approx ' + f(d * 10 / 9, 2) + '^g')]] }; },
    function () { var k = R.int(3, 20); return { enun: 'Una escalera forma un ángulo de 60° con el piso y su pie está a ' + k + ' m de la pared. ¿Cuánto mide la escalera?', campos: [{ et: 'L (m)', v: 2 * k }], resp: [['cos 60°', M('L = \\dfrac{' + k + '}{\\cos 60^\\circ} = \\dfrac{' + k + '}{1/2} = ' + C('sol', 2 * k))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labEsp, ejEsp, ejModo, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
