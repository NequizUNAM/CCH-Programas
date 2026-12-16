/* LABORATORIOS · MAT4-U1-T02 (1.2 Función polinomial: notación funcional e intervalos) · Aprendizajes 5 a 8.
   Caja sin tapa (EJ), máquina f (animación), evaluar-tabular-graficar (EJ), intervalos en la recta numérica (lab) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, $$ = X.$$, R = X.R, C = X.C, f = X.fmt, vt = X.vtex, Q = X.Q;
  var num = function (s) { var q = Q.parse(String(s)); return q ? Q.val(q) : X.num(s); };

  /* ---------- EJ: caja sin tapa ---------- */
  function ejCaja() {
    X.ejemplo({
      raiz: '#ej-caja', id: 'MAT4-U1-T02-EJ01', propuesta: { L: '30', W: '20', x: '4' },
      validar: function (v) { var L = num(v.L), W = num(v.W), x = num(v.x); if ([L, W, x].some(function (t) { return t === null; })) return 'Escribe largo, ancho y recorte como números.'; if (L <= 0 || W <= 0) return 'Las medidas de la lámina son positivas.'; if (!(x > 0 && x < Math.min(L, W) / 2)) return '<b>Restricción del contexto:</b> el recorte cumple ' + M('0 < x < ' + vt(Math.min(L, W) / 2)) + ' (la mitad del lado menor); si no, no queda caja.'; return null; },
      preparar: function (v) { var L = num(v.L), W = num(v.W), x = num(v.x), c = [4, -2 * (L + W), L * W, 0]; return { L: L, W: W, x: x, c: c, m: Math.min(L, W) / 2, V: X.horner(c, x) }; },
      resumen: function (o) { return MD(C('sol', 'V(x) = x(' + vt(o.L) + ' - 2x)(' + vt(o.W) + ' - 2x) = ' + X.polTex(o.c))) + '<p class="mb-0">Dominio en el contexto: ' + M('(0,\\ ' + vt(o.m) + ')') + '. Con ' + M('x = ' + vt(o.x)) + ': ' + M('V = ' + f(o.V, 3) + '\\ \\text{cm}^3') + '.</p>'; },
      pasos: function (o) {
        var xs = []; for (var t = 1; t < o.m && xs.length < 7; t += Math.max(1, Math.floor(o.m / 6))) xs.push(t);
        return [['1. Variables', 'Variable independiente: ' + M(C('x', 'x')) + ' = lado del cuadrado recortado (cm). Al doblar, la caja mide ' + M('(' + vt(o.L) + ' - 2x)') + ' de largo, ' + M('(' + vt(o.W) + ' - 2x)') + ' de ancho y ' + M('x') + ' de alto.'],
          ['2. Modelo', 'Volumen = largo · ancho · alto:' + MD('V(x) = x(' + vt(o.L) + ' - 2x)(' + vt(o.W) + ' - 2x)')],
          ['3. Forma desarrollada', 'Multiplicando los factores:' + MD('V(x) = ' + X.polTex(o.c)) + 'Es una función polinomial de <b>grado 3</b> con coeficiente principal 4.'],
          ['4. Dominio en el contexto', 'Las tres medidas deben ser positivas: ' + M('x > 0') + ' y ' + M(vt(o.W < o.L ? o.W : o.L) + ' - 2x > 0') + ', así que ' + M(C('sol', 'x \\in (0,\\ ' + vt(o.m) + ')')) + '. Aunque el polinomio acepta cualquier real, el problema no.'],
          ['5. Evaluación y tabla', M('V(' + vt(o.x) + ') = ' + vt(o.x) + '(' + vt(o.L - 2 * o.x) + ')(' + vt(o.W - 2 * o.x) + ') = ' + C('sol', f(o.V, 3))) + ' cm³.' + X.tablaFx(xs, function (x) { return X.horner(o.c, x); }, { yn: 'V(x)' })]];
      },
      dibujar: function (o, i, raiz) { var svg = $('svg.mx-fig', raiz); X.clear(svg); svg.setAttribute('viewBox', '0 0 640 260');
        X.caja(svg, o.L, o.W, o.x, 0, { x: 10, y: 20, w: 300, h: 220 });
        X.caja(svg, o.L, o.W, o.x, i < 0 || i >= 1 ? Math.PI / 2 : 0.6, { x: 330, y: 20, w: 300, h: 220 });
        X.el('text', { x: 160, y: 250, 'text-anchor': 'middle', class: 'mx-lbl', text: 'Lámina con recortes x = ' + f(o.x, 2) }, svg);
        X.el('text', { x: 480, y: 250, 'text-anchor': 'middle', class: 'mx-lbl', text: 'Caja: ' + f(o.L - 2 * o.x, 2) + ' × ' + f(o.W - 2 * o.x, 2) + ' × ' + f(o.x, 2) }, svg); }
    });
  }

  /* ---------- Lab: la máquina f ---------- */
  function labMaq() {
    var raiz = $('#lab-maq'); if (!raiz) return; var svgs = $$('svg', raiz), res = $('.mx-resumen', raiz), c = [1, 0, -3, 1], pts = [], an = null, xv = 1.5;
    var fn = function (x) { return X.horner(c, x); };
    function maquina(t, x) {
      var s = svgs[0]; s.setAttribute('viewBox', '0 0 640 200'); X.clear(s); var el = X.el;
      el('rect', { x: 230, y: 40, width: 180, height: 110, rx: 18, fill: '#002663' }, s);
      el('text', { x: 320, y: 88, 'text-anchor': 'middle', class: 'mx-lbl mx-lbl--claro', fill: '#fff', text: 'f(x) = x³ − 3x + 1' }, s);
      el('text', { x: 320, y: 116, 'text-anchor': 'middle', class: 'mx-tick', fill: '#C9A227', text: t > 0.35 && t < 0.7 ? 'sustituyendo…' : 'máquina f' }, s);
      el('path', { d: 'M150,95 h70 m-10,-8 l10,8 l-10,8', stroke: '#64748b', 'stroke-width': 2, fill: 'none' }, s);
      el('path', { d: 'M420,95 h70 m-10,-8 l10,8 l-10,8', stroke: '#64748b', 'stroke-width': 2, fill: 'none' }, s);
      el('text', { x: 80, y: 60, 'text-anchor': 'middle', class: 'mx-tick', text: 'entrada' }, s); el('text', { x: 560, y: 60, 'text-anchor': 'middle', class: 'mx-tick', text: 'salida' }, s);
      var xin = t < 0.35 ? 80 + (320 - 80) * X.suave(t / 0.35) : null, xout = t >= 0.7 ? 320 + (560 - 320) * X.suave((t - 0.7) / 0.3) : null;
      if (xin !== null && t < 0.35) { el('circle', { cx: xin, cy: 95, r: 24, fill: X.COL.x }, s); el('text', { x: xin, y: 101, 'text-anchor': 'middle', class: 'mx-lbl mx-lbl--claro', fill: '#fff', text: f(x, 2) }, s); }
      if (xout !== null) { el('circle', { cx: xout, cy: 95, r: 26, fill: X.COL.sol }, s); el('text', { x: xout, y: 101, 'text-anchor': 'middle', class: 'mx-lbl mx-lbl--claro', fill: '#fff', text: f(fn(x), 3) }, s); }
      if (t === 0) { el('circle', { cx: 80, cy: 95, r: 24, fill: X.COL.x }, s); el('text', { x: 80, y: 101, 'text-anchor': 'middle', class: 'mx-lbl mx-lbl--claro', fill: '#fff', text: f(x, 2) }, s); }
    }
    function graf() {
      var Cc = X.cart(svgs[1], { W: 640, H: 300, x0: -3, x1: 3, y0: -18, y1: 20, step: 0.5, lstep: 1, ystep: 2, lystep: 4 }); X.recorta(Cc);
      if (pts.length >= 5) Cc.plot(fn, { col: '#94a3b8', w: 2, dash: '6 5' });
      pts.forEach(function (p, i) { Cc.pt(p[0], p[1], { col: i === pts.length - 1 ? X.COL.sol : X.COL.x, r: i === pts.length - 1 ? 7 : 5 }); });
    }
    function texto(x) { res.innerHTML = '<p class="mb-1">' + M('f(' + C('x', vt(x)) + ') = ' + X.sustTex(c, x) + ' = ' + C('sol', vt(fn(x)))) + '</p><p class="mb-0">Puntos obtenidos: ' + (pts.length ? M(pts.map(function (p) { return '(' + vt(p[0]) + ',\\,' + vt(p[1]) + ')'; }).join(',\\ ')) : 'ninguno todavía') + (pts.length >= 5 ? '. Con varios puntos ya se adivina la forma (curva punteada).' : '.') + '</p>'; Util.tex(res); }
    X.sliders($('.ctl', raiz), [['x', 'Valor de entrada x', -3, 3, 0.5, 1.5]], function (v) { xv = v.x; if (an) an.stop(); maquina(0, xv); texto(xv); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); var x = xv;
      an = X.anima(2600, function (t) { maquina(t, x); }, function () { if (!pts.some(function (p) { return p[0] === x; })) pts.push([x, fn(x)]); pts.sort(function (a, b) { return a[0] - b[0]; }); pts = pts.filter(function () { return true; }); graf(); texto(x); }); });
    $('[data-accion="limpia"]', raiz).addEventListener('click', function () { pts = []; graf(); texto(xv); });
    maquina(0, xv); graf(); texto(xv);
  }

  /* ---------- EJ: evaluar, tabular y graficar ---------- */
  function ejEval() {
    X.ejemplo({
      raiz: '#ej-eval', id: 'MAT4-U1-T02-EJ02', propuesta: { c: '1, 0, -4, 1', xs: '-2, -1, 0, 1, 2' },
      validar: function (v) { var c = X.leePol(v.c), xs = X.leeLista(v.xs); if (!c || c.length < 2) return 'Escribe al menos dos coeficientes separados por comas (de mayor a menor grado).'; if (c[0] === 0) return 'El coeficiente principal no puede ser 0: quítalo de la lista.'; if (c.length > 7) return 'Usa un polinomio de grado 6 o menor.'; if (!xs || !xs.length) return 'Escribe los valores de x separados por comas.'; if (xs.length > 9) return 'Usa a lo más 9 valores de x.'; return null; },
      preparar: function (v) { var c = X.leePol(v.c), xs = X.leeLista(v.xs).slice().sort(function (a, b) { return a - b; }); return { c: c, xs: xs, ys: xs.map(function (x) { return X.horner(c, x); }) }; },
      resumen: function (o) { return MD('f(x) = ' + X.polTex(o.c)) + X.tablaFx(o.xs, function (x) { return X.horner(o.c, x); }); },
      pasos: function (o) {
        var st = [['1. La función', M('f(x) = ' + X.polTex(o.c)) + ': grado ' + (o.c.length - 1) + ', coeficiente principal ' + M(vt(o.c[0])) + ', término independiente ' + M(vt(o.c[o.c.length - 1])) + '.']];
        o.xs.forEach(function (x, k) { st.push([(k + 2) + '. Sustituye x = ' + f(x, 3), M('f(' + C('x', vt(x)) + ') = ' + X.sustTex(o.c, x) + ' = ' + C('sol', vt(o.ys[k])))]); });
        st.push([(o.xs.length + 2) + '. Une los puntos', 'Ubica los ' + o.xs.length + ' pares y únelos con una curva <b>suave</b> (los polinomios no tienen saltos ni picos). La curva punteada es la gráfica completa para comparar.']);
        return st;
      },
      dibujar: function (o, i, raiz) { var pts = o.xs.map(function (x, k) { return [x, o.ys[k]]; }), ys = o.ys.concat([0]), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), pad = (y1 - y0) * 0.15 + 1;
        var x0 = Math.min(o.xs[0], 0) - 1, x1 = Math.max(o.xs[o.xs.length - 1], 0) + 1, Cc = X.cart($('svg.mx-fig', raiz), { W: 640, H: 320, x0: x0, x1: x1, y0: y0 - pad, y1: y1 + pad }); X.recorta(Cc);
        var n = i < 0 ? pts.length : Math.max(0, Math.min(pts.length, i)), todo = i < 0 || i > pts.length;
        if (todo) Cc.plot(function (x) { return X.horner(o.c, x); }, { col: X.COL.x, dash: i < 0 ? '' : '6 5', anim: i > pts.length });
        pts.slice(0, n).forEach(function (p, k) { Cc.pt(p[0], p[1], { col: k === n - 1 && !todo ? X.COL.sol : X.COL.x, r: 6, label: '(' + f(p[0], 2) + ', ' + f(p[1], 2) + ')', dy: p[1] > (y0 + y1) / 2 ? 18 : -10 }); }); }
    });
  }

  /* ---------- Lab: intervalos ---------- */
  function labInt() {
    var raiz = $('#lab-int'); if (!raiz) return; var svg = $('svg', raiz), res = $('.mx-resumen', raiz), si = $('#int-izq'), sd = $('#int-der'), a = -2, b = 3;
    function draw() {
      var L = si.value, Rr = sd.value, Cc = X.cart(svg, { W: 640, H: 140, x0: -10, x1: 10, y0: -1, y1: 1, step: 1, lstep: 2, yaxis: false, grid: false, pad: 22 });
      var xa = L === 'i' ? -10 : a, xb = Rr === 'i' ? 10 : b;
      Cc.seg(xa, 0, xb, 0, { col: X.COL.sol, w: 8 });
      if (L === 'i') X.el('path', { d: 'M' + (Cc.sx(-10) - 4) + ',' + Cc.sy(0) + 'l14,-9v18z', fill: X.COL.sol }, Cc.gTop);
      if (Rr === 'i') X.el('path', { d: 'M' + (Cc.sx(10) + 4) + ',' + Cc.sy(0) + 'l-14,-9v18z', fill: X.COL.sol }, Cc.gTop);
      [[L, a, 'a'], [Rr, b, 'b']].forEach(function (e) { if (e[0] === 'i') return; X.el('circle', { cx: Cc.sx(e[1]), cy: Cc.sy(0), r: 9, fill: e[0] === 'c' ? X.COL.sol : '#fff', stroke: X.COL.sol, 'stroke-width': 3 }, Cc.gTop); });
      if (L !== 'i') Cc.drag(a, 0, function (x) { if (x >= b) return false; a = x; setTimeout(draw, 0); }, { only: 'x', snap: 0.5, r: 13, col: 'rgba(136,14,79,.25)', aria: 'Extremo izquierdo; usa las flechas' });
      if (Rr !== 'i') Cc.drag(b, 0, function (x) { if (x <= a && L !== 'i') return false; b = x; setTimeout(draw, 0); }, { only: 'x', snap: 0.5, r: 13, col: 'rgba(136,14,79,.25)', aria: 'Extremo derecho; usa las flechas' });
      var des = (L === 'i' ? '' : vt(a) + (L === 'c' ? ' \\le ' : ' < ')) + 'x' + (Rr === 'i' ? '' : (Rr === 'c' ? ' \\le ' : ' < ') + vt(b));
      if (L === 'i' && Rr === 'i') des = 'x \\in \\mathbb{R}';
      var verb = L === 'i' && Rr === 'i' ? 'todos los números reales' : L === 'i' ? 'los números ' + (Rr === 'c' ? 'menores o iguales que ' : 'menores que ') + f(b) : Rr === 'i' ? 'los números ' + (L === 'c' ? 'mayores o iguales que ' : 'mayores que ') + f(a) : 'los números entre ' + f(a) + ' y ' + f(b) + ', ' + (L === 'c' ? 'incluido ' : 'sin incluir ') + f(a) + ' y ' + (Rr === 'c' ? 'incluido ' : 'sin incluir ') + f(b);
      res.innerHTML = '<p class="mb-0">Desigualdad: ' + M(des) + ' · Intervalo: ' + M(C('sol', X.intTex(L === 'i' ? -Infinity : a, Rr === 'i' ? Infinity : b, L === 'c', Rr === 'c'))) + ' · En palabras: ' + verb + '.</p>'; Util.tex(res);
    }
    si.addEventListener('change', draw); sd.addEventListener('change', draw); draw();
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var a = R.nz(-2, 2), b = R.int(-3, 3), c = R.int(-4, 4), d = R.int(-5, 5), x = R.nz(-2, 2), C4 = [a, b, c, d], y = X.horner(C4, x);
      return { enun: 'Si ' + M('f(x) = ' + X.polTex(C4)) + ', calcula ' + M('f(' + x + ')') + '.', campos: [{ et: 'f(' + x + ')', v: y }], resp: [['Sustitución', M('f(' + x + ') = ' + X.sustTex(C4, x) + ' = ' + y)]] }; },
    function () { var a = R.int(-6, 2), b = a + R.int(1, 6), t = R.pick(['cc', 'aa', 'ca', 'ac', 'ge', 'lt']), D, I;
      if (t === 'cc') { D = a + ' \\le x \\le ' + b; I = '[' + a + ',\\ ' + b + ']'; } else if (t === 'aa') { D = a + ' < x < ' + b; I = '(' + a + ',\\ ' + b + ')'; } else if (t === 'ca') { D = a + ' \\le x < ' + b; I = '[' + a + ',\\ ' + b + ')'; } else if (t === 'ac') { D = a + ' < x \\le ' + b; I = '(' + a + ',\\ ' + b + ']'; } else if (t === 'ge') { D = 'x \\ge ' + a; I = '[' + a + ',\\ \\infty)'; } else { D = 'x < ' + b; I = '(-\\infty,\\ ' + b + ')'; }
      var dis = ['[' + a + ',\\ ' + b + ']', '(' + a + ',\\ ' + b + ')', '[' + a + ',\\ ' + b + ')', '(' + a + ',\\ ' + b + ']', '[' + a + ',\\ \\infty)', '(-\\infty,\\ ' + b + ']', '(' + a + ',\\ \\infty]'].filter(function (s) { return s !== I; });
      return X.opcion('¿Qué intervalo corresponde a ' + M(D) + '?', M(I), dis.map(M), [['Regla', M('\\le') + ' o ' + M('\\ge') + ' → corchete; ' + M('<') + ' o ' + M('>') + ' → paréntesis; ' + M('\\infty') + ' siempre con paréntesis.']]); },
    function () { var n = R.int(2, 6), a = R.nz(-7, 7), c = [a]; for (var i = 0; i < n; i++) c.push(R.int(-5, 5)); var ord = R.shuffle(c.map(function (k, i) { return [k, n - i]; })).filter(function (t) { return t[0] !== 0 || t[1] === n; });
      var tx = X.terms(ord.map(function (t) { return [t[0], t[1] === 0 ? '' : t[1] === 1 ? 'x' : 'x^{' + t[1] + '}']; }));
      return { enun: 'En ' + M('g(x) = ' + tx) + ', escribe el grado y el coeficiente principal.', campos: [{ et: 'Grado', v: n }, { et: 'Coeficiente principal', v: a }], resp: [['Ordena por grado', M('g(x) = ' + X.polTex(c))], ['Lectura', 'Grado ' + n + ' (mayor exponente); coeficiente principal ' + M(a) + '.']] }; },
    function () { var ok = R.pick(['3x^4 - x + 2', '\\tfrac{1}{2}x^3 - 5', '-x^2 + \\sqrt{2}\\,x']), no = ['\\sqrt{x} + 1', '\\tfrac{1}{x} - 3', '2^x + x', 'x^{-2} + 4'];
      return X.opcion('¿Cuál de estas funciones es polinomial?', M('f(x) = ' + ok), no.map(function (t) { return M('f(x) = ' + t); }), [['Definición', 'En un polinomio los exponentes de ' + M('x') + ' son enteros no negativos (los coeficientes sí pueden ser irracionales). ' + M('\\sqrt{x}=x^{1/2}') + ', ' + M('\\tfrac1x = x^{-1}') + ' y ' + M('2^x') + ' no lo son.']]); },
    function () { var h = R.int(-4, 4), k = R.int(-5, 5), s = R.pick([1, -1]), cor = s > 0 ? '[' + k + ',\\ \\infty)' : '(-\\infty,\\ ' + k + ']';
      return X.opcion('¿Cuál es el rango de ' + M('f(x) = ' + (s < 0 ? '-' : '') + '(x ' + (h < 0 ? '+ ' + (-h) : '- ' + h) + ')^2 ' + (k < 0 ? '- ' + (-k) : '+ ' + k)) + '?', M(cor), [M('(-\\infty,\\ \\infty)'), M(s > 0 ? '(-\\infty,\\ ' + k + ']' : '[' + k + ',\\ \\infty)'), M('[' + h + ',\\ \\infty)')],
        [['Vértice', 'La parábola tiene vértice ' + M('(' + h + ',\\ ' + k + ')') + ' y abre hacia ' + (s > 0 ? 'arriba: ' + M(k) + ' es el valor mínimo.' : 'abajo: ' + M(k) + ' es el valor máximo.')], ['Rango', M(cor) + '. El dominio es ' + M('(-\\infty,\\ \\infty)') + '.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [ejCaja, labMaq, ejEval, labInt, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
