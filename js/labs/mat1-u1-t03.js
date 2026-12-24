/* LABORATORIOS · MAT1-U1-T03 (1.3 Relación de orden) · Aprendizaje 9.
   Muro de fracciones (SVG), comparación en cualquier representación y ordenamiento de listas (EJ, localStorage), banco de ejercicios (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, el = X.el, R = X.R;

  /* ---------- utilidades de representación ---------- */
  function rep(s) {
    s = String(s).trim();
    if (/%$/.test(s)) return 'porcentaje';
    if (/^[+-]?\d+ \d+\/\d+$/.test(s)) return 'número mixto';
    if (/\//.test(s)) return 'fracción';
    if (/\./.test(s)) return 'decimal';
    return 'entero';
  }
  function texOrig(s) {
    s = String(s).trim().replace(/\s+/g, ' ');
    var m;
    if (/%$/.test(s)) return s.slice(0, -1).trim() + '\\%';
    if ((m = /^([+-]?)(\d+) (\d+)\/(\d+)$/.exec(s))) return m[1] + m[2] + '\\tfrac{' + m[3] + '}{' + m[4] + '}';
    if ((m = /^([+-]?)(\d+)\/(\d+)$/.exec(s))) return (m[1] === '-' ? '-' : '') + '\\dfrac{' + m[2] + '}{' + m[3] + '}';
    return s.replace(/^\+/, '');
  }
  function conv(s, q) {
    var r = rep(s), t = texOrig(s);
    if (r === 'porcentaje') return t + ' = \\dfrac{' + s.slice(0, -1).trim() + '}{100} = ' + Q.tex(q);
    if (r === 'decimal') { var dec = s.split('.')[1].length; return t + ' = \\dfrac{' + Math.round(Q.val(q) * Math.pow(10, dec)) + '}{' + Math.pow(10, dec) + '} = ' + Q.tex(q); }
    if (r === 'número mixto') return t + ' = ' + Q.tex(q);
    if (r === 'fracción') { var m = /^([+-]?\d+)\/(\d+)$/.exec(s.trim()); return (m && (+m[1] !== q[0] || +m[2] !== q[1])) ? t + ' = ' + Q.tex(q) + '\\;\\text{(simplificada)}' : t; }
    return t;
  }
  var dec = function (q) { var D = X.decimalParts(q[0], q[1]); return X.decTex(D); };
  var simb = function (c) { return c < 0 ? '<' : c > 0 ? '>' : '='; };

  /* dibuja puntos en una recta numérica ajustada a los valores */
  function rectaPuntos(svg, pts, marca) {
    var vs = pts.map(function (p) { return Q.val(p.q); }), lo = Math.min.apply(null, vs), hi = Math.max.apply(null, vs);
    if (hi - lo < 1e-9) { lo -= 0.5; hi += 0.5; }
    var span = hi - lo, st = X.niceStep(span * 1.3) || 0.1, x0 = Math.floor((lo - span * 0.15) / st) * st, x1 = Math.ceil((hi + span * 0.15) / st) * st;
    var H = +svg.getAttribute('viewBox').split(' ')[3], rr = X.recta(svg, { W: 640, H: H, x0: x0, x1: x1, step: st, lstep: st * 2, y: H / 2 });
    /* etiquetas en cuatro niveles (arriba/abajo, cerca/lejos) según el orden en la recta para que no se encimen */
    var orden = pts.map(function (p, i) { return i; }).sort(function (a, b) { return vs[a] - vs[b]; }), nivel = {};
    orden.forEach(function (i, k) { nivel[i] = k % 4; });
    pts.forEach(function (p, i) {
      var cx = rr.sx(vs[i]), nv = nivel[i], arriba = nv % 2 === 0, lejos = nv >= 2, on = marca == null || marca >= i;
      var dy = (lejos ? 22 : 0), g = el('g', { class: on ? 'mx-in-ani' : '', opacity: on ? 1 : 0.15 }, svg);
      el('line', { x1: cx, x2: cx, y1: rr.y + (arriba ? -9 : 9), y2: rr.y + (arriba ? -24 - dy : 28 + dy), stroke: p.col, 'stroke-width': 1.5 }, g);
      el('circle', { cx: cx, cy: rr.y, r: 7, fill: p.col, stroke: '#fff', 'stroke-width': 2 }, g);
      el('text', { x: cx, y: rr.y + (arriba ? -29 - dy : 44 + dy), 'text-anchor': 'middle', class: 'mx-lbl', fill: p.col, text: p.et }, g);
    });
  }

  /* ---------- 1. Muro de fracciones ---------- */
  function labMuro() {
    var raiz = $('#lab-muro'); if (!raiz) return;
    var svg = $('svg.mx-fig', raiz), out = $('.mx-salida', raiz), sl = $('.s-filas', raiz), lbl = $('.v-filas', raiz), sel = null;
    var COLS = ['#002663', '#1565C0', '#00838F', '#2E7D32', '#558B2F', '#EF6C00', '#BF360C', '#C62828', '#880E4F', '#6A1B9A', '#4527A0', '#283593'];
    function dibujar() {
      var N = +sl.value; lbl.textContent = N; X.clear(svg);
      var W = 640, x0 = 44, w = W - x0 - 10, h = Math.min(32, 400 / N), y0 = 8;
      /* V-130 (D12): en el celular cada fila mide al menos 46 px de alto para tocarla (el ancho de cada pieza es la
         fracción y no cambia); la figura, más alta, deja desplazar la página con el dedo */
      var hc = Util.unidadesTactiles ? Util.unidadesTactiles(svg, W) : 0; if (hc) h = Math.max(h, hc + 2);
      svg.style.touchAction = hc ? 'manipulation' : '';
      svg.setAttribute('viewBox', '0 0 640 ' + (y0 + N * h + 14));
      for (var d = 1; d <= N; d++) {
        el('text', { x: 6, y: y0 + (d - 1) * h + h / 2 + 4, class: 'mx-tick', text: '1/' + d }, svg);
        for (var k = 1; k <= d; k++) {
          var x = x0 + w * (k - 1) / d, iguales = sel && Q.eq([k, d], sel);
          var r = el('rect', { x: x + 1, y: y0 + (d - 1) * h + 1, width: w / d - 2, height: h - 2, rx: 4, fill: COLS[(d - 1) % COLS.length], 'fill-opacity': iguales ? 0.9 : 0.16, stroke: COLS[(d - 1) % COLS.length], 'stroke-width': iguales ? 2.5 : 1, class: 'mx-pieza', tabindex: 0, role: 'button', 'aria-label': k + '/' + d, 'data-k': k, 'data-d': d }, svg);
          if (w / d > 34) el('text', { x: x + w / d / 2, y: y0 + (d - 1) * h + h / 2 + 4, 'text-anchor': 'middle', style: 'font-size:' + Math.min(12, h * 0.45) + 'px;font-weight:700;pointer-events:none', fill: iguales ? '#fff' : '#1f2937', text: k + '/' + d }, svg);
        }
      }
      if (sel) {
        var xs = x0 + w * Q.val(sel);
        el('line', { x1: xs, x2: xs, y1: 2, y2: y0 + N * h + 6, stroke: '#C9A227', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, svg);
        var eq = []; for (var e = 1; e <= N; e++) for (var j = 1; j <= e; j++) if (Q.eq([j, e], sel)) eq.push('\\tfrac{' + j + '}{' + e + '}');
        out.innerHTML = 'Fracciones equivalentes a ' + M(Q.tex(sel, 'tfrac')) + ' en el muro: ' + M(eq.join(' = ')) + '. Todas terminan en la misma línea: valen ' + M(X.fmt(Q.val(sel), 4)) + '.' + (eq.length === 1 ? ' (Aumenta las filas para encontrar más.)' : '');
        Util.tex(out);
      } else out.textContent = 'Toca una pieza del muro.';
    }
    svg.addEventListener('click', function (e) { var t = e.target.closest('[data-k]'); if (!t) return; sel = Q.F(+t.dataset.k, +t.dataset.d); dibujar(); });
    svg.addEventListener('keydown', function (e) { var t = e.target.closest('[data-k]'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); sel = Q.F(+t.dataset.k, +t.dataset.d); dibujar(); var n = svg.querySelector('[data-k="' + t.dataset.k + '"][data-d="' + t.dataset.d + '"]'); if (n) n.focus(); } });
    sl.addEventListener('input', dibujar);
    sel = Q.F(2, 3); dibujar();
    if (Util.alCambiarAncho) Util.alCambiarAncho(svg, dibujar);
  }

  /* ---------- 2. EJ: comparar dos cantidades ---------- */
  function ejOrden() {
    X.ejemplo({
      raiz: '#ej-orden', id: 'MAT1-U1-T03-EJ01', propuesta: { a: '62%', b: '5/8' },
      validar: function (v) {
        if (!Q.parse(v.a) || !Q.parse(v.b)) return 'Escribe dos cantidades válidas: fracción (3/4), decimal (0.75), porcentaje (75%) o mixto (1 1/2). El denominador no puede ser 0.';
        var a = Q.parse(v.a), b = Q.parse(v.b); if (Math.abs(a[1]) > 100000 || Math.abs(b[1]) > 100000) return 'Usa números con menos cifras decimales (hasta 5).';
        return null;
      },
      preparar: function (v) { var a = Q.parse(v.a), b = Q.parse(v.b); return { sa: v.a.trim(), sb: v.b.trim(), a: a, b: b, c: Q.cmp(a, b) }; },
      resumen: function (v) { return '<div class="mx-cmp">' + M(texOrig(v.sa) + '\\;' + simb(v.c) + '\\;' + texOrig(v.sb)) + '</div>'; },
      pasos: function (v) {
        var ra = rep(v.sa), rb = rep(v.sb), L = X.lcm(v.a[1], v.b[1]), na = v.a[0] * L / v.a[1], nb = v.b[0] * L / v.b[1], p = [];
        p.push(['Identificar', 'A está en <b>' + ra + '</b> (' + M(texOrig(v.sa)) + ') y B en <b>' + rb + '</b> (' + M(texOrig(v.sb)) + '). ' + (ra === rb ? 'Es la <b>misma representación</b>.' : 'Son <b>distintas representaciones</b>: hay que llevarlas a una sola.')]);
        p.push(['A fracción', MD(X.C('x', conv(v.sa, v.a))) + MD(X.C('par', conv(v.sb, v.b)))]);
        p.push(['Común denominador (m.c.m.)', 'm.c.m.(' + v.a[1] + ', ' + v.b[1] + ') = <b>' + L + '</b>. Fracciones equivalentes ' + M('\\tfrac{a}{b}=\\tfrac{a\\cdot c}{b\\cdot c}') + ':' + MD(Q.tex(v.a) + ' = \\dfrac{' + v.a[0] + '\\cdot ' + (L / v.a[1]) + '}{' + v.a[1] + '\\cdot ' + (L / v.a[1]) + '} = \\dfrac{' + X.C('x', na) + '}{' + L + '}\\qquad ' + Q.tex(v.b) + ' = \\dfrac{' + X.C('par', nb) + '}{' + L + '}')]);
        p.push(['Comparar numeradores', 'Con el mismo denominador positivo, es mayor la de mayor numerador: ' + M(X.C('x', na) + '\\;' + simb(v.c) + '\\;' + X.C('par', nb)) + '. Equivale a los productos cruzados ' + M(v.a[0] + '\\cdot ' + v.b[1] + ' = ' + v.a[0] * v.b[1]) + ' y ' + M(v.a[1] + '\\cdot ' + X.par(v.b[0]) + ' = ' + v.a[1] * v.b[0]) + '.']);
        p.push(['Comprobación decimal', M(Q.tex(v.a) + ' = ' + dec(v.a)) + ' y ' + M(Q.tex(v.b) + ' = ' + dec(v.b)) + '.']);
        p.push(['Conclusión', '<div class="tarjeta tarjeta--ej">' + M(X.C('sol', texOrig(v.sa) + '\\;' + simb(v.c) + '\\;' + texOrig(v.sb))) + (v.c === 0 ? ': son <b>equivalentes</b>, ocupan el mismo punto de la recta.' : ': en la recta, ' + (v.c > 0 ? 'A' : 'B') + ' queda a la derecha.') + '</div>']);
        return p;
      },
      dibujar: function (v, i, raiz) { rectaPuntos($('svg.mx-fig', raiz), [{ q: v.a, col: '#1565C0', et: 'A = ' + v.sa }, { q: v.b, col: '#EF6C00', et: 'B = ' + v.sb }], i >= 4 || i < 0 ? null : -1); }
    });
  }

  /* ---------- 3. EJ: ordenar una lista ---------- */
  function ejOrdenar() {
    X.ejemplo({
      raiz: '#ej-ordenar', id: 'MAT1-U1-T03-EJ02', propuesta: { lista: '3/5; 0.58; 62%; 2/3' },
      validar: function (v) {
        var it = v.lista.split(';').map(function (s) { return s.trim(); }).filter(Boolean);
        if (it.length < 2 || it.length > 8) return 'Escribe entre 2 y 8 cantidades separadas por punto y coma (;).';
        for (var i = 0; i < it.length; i++) if (!Q.parse(it[i])) return '«' + X.esc(it[i]) + '» no es una cantidad válida (usa 3/4, 0.75, 75% o 1 1/2).';
        return null;
      },
      preparar: function (v) {
        var it = v.lista.split(';').map(function (s) { return s.trim(); }).filter(Boolean).map(function (s, i) { return { s: s, q: Q.parse(s), i: i }; });
        var L = it.reduce(function (m, o) { return X.lcm(m, o.q[1]); }, 1), ord = it.slice().sort(function (a, b) { return Q.cmp(a.q, b.q) || a.i - b.i; });
        return { it: it, L: L, ord: ord };
      },
      pasos: function (v) {
        var p = [], grande = v.L > 1000;
        p.push(['A la misma representación', 'Se escribe cada cantidad como fracción y como decimal:' + X.htable(['Cantidad', 'Representación', 'Fracción', 'Decimal'], v.it.map(function (o) { return [M(texOrig(o.s)), rep(o.s), M(Q.tex(o.q)), M(dec(o.q))]; }))]);
        if (!grande) p.push(['Común denominador', 'm.c.m. de los denominadores = <b>' + v.L + '</b>: ' + v.it.map(function (o) { return M(Q.tex(o.q, 'tfrac') + ' = \\tfrac{' + (o.q[0] * v.L / o.q[1]) + '}{' + v.L + '}'); }).join(', ') + '.']);
        p.push(['Comparar', 'Se ordenan los numeradores' + (grande ? ' (o los decimales)' : ' sobre ' + v.L) + ' de menor a mayor.']);
        var cad = v.ord.map(function (o, k) { return (k ? (Q.eq(v.ord[k - 1].q, o.q) ? ' = ' : ' < ') : '') + texOrig(o.s); }).join('');
        p.push(['Orden', MD(X.C('sol', cad))]);
        return p;
      },
      dibujar: function (v, i, raiz) {
        var cols = ['#1565C0', '#EF6C00', '#2E7D32', '#880E4F', '#6A1B9A', '#00838F', '#BF360C', '#002663'];
        rectaPuntos($('svg.mx-fig', raiz), v.ord.map(function (o, k) { return { q: o.q, col: cols[o.i % cols.length], et: o.s }; }), i >= 3 || i < 0 ? null : -1);
      }
    });
  }

  /* ---------- 4. Banco de ejercicios ---------- */
  function fr(n, d) { return '\\dfrac{' + n + '}{' + d + '}'; }
  var gens = [
    function () { /* comparar en distinta representación (de la plantilla) */
      var a, b, c, d; do { a = R.int(1, 11); b = R.int(2, 12); c = R.int(1, 11); d = R.int(2, 12); } while (a * d === b * c || a >= 2 * b || c >= 2 * d || (100 * c) % d !== 0 && R.int(0, 1));
      var usaPct = (100 * c) % d === 0, B = usaPct ? (100 * c / d) + '\\%' : X.decTex(X.decimalParts(c, d)), mayorA = a * d > b * c;
      var cor = mayorA ? M(fr(a, b)) : M(B);
      return X.opcion('¿Cuál es mayor: ' + M(fr(a, b)) + ' o ' + M(B) + '?', cor, [M(fr(a, b)), M(B), 'Son iguales'],
        [['Misma representación', 'Como decimales: ' + M(fr(a, b) + ' = ' + X.decTex(X.decimalParts(a, b))) + ' y ' + M(B + ' = ' + X.decTex(X.decimalParts(c, d))) + '.'],
         ['Productos cruzados', 'Con ' + M(fr(c, d)) + ': ' + M(a + '\\cdot ' + d + ' = ' + a * d) + ' y ' + M(b + '\\cdot ' + c + ' = ' + b * c) + '.'],
         ['Conclusión', 'Es mayor ' + cor + '.']]);
    },
    function () { /* fracción equivalente faltante */
      var a = R.int(1, 9), b = R.int(a + 1, 12), k = R.int(2, 9), g = X.gcd(a, b); a /= g; b /= g; var ar = R.int(0, 1);
      var enun = ar ? 'Completa la fracción equivalente: ' + M(fr(a, b) + ' = \\dfrac{\\square}{' + b * k + '}') : 'Completa la fracción equivalente: ' + M(fr(a, b) + ' = \\dfrac{' + a * k + '}{\\square}');
      return { enun: enun, campos: [{ et: 'Valor del cuadro', v: ar ? a * k : b * k }],
        resp: [['Factor de amplificación', (ar ? M(b * k + '\\div ' + b + ' = ' + k) : M(a * k + '\\div ' + a + ' = ' + k)) + ': se multiplicó por ' + k + '.'],
               ['Propiedad', M('\\dfrac{a}{b} = \\dfrac{a\\cdot c}{b\\cdot c}') + ' ⇒ ' + M(fr(a, b) + ' = \\dfrac{' + a + '\\cdot ' + k + '}{' + b + '\\cdot ' + k + '} = ' + X.C('sol', fr(a * k, b * k)))]] };
    },
    function () { /* ordenar tres cantidades */
      var base; do { base = [[R.int(1, 7), R.pick([4, 5, 8, 10])], [R.int(1, 19), 20], [R.int(1, 9), R.pick([3, 6, 12])]]; } while (Q.eq(Q.F(base[0][0], base[0][1]), Q.F(base[1][0], base[1][1])) || Q.eq(Q.F(base[1][0], base[1][1]), Q.F(base[2][0], base[2][1])) || Q.eq(Q.F(base[0][0], base[0][1]), Q.F(base[2][0], base[2][1])) || base.some(function (f) { return f[0] >= f[1]; }));
      var it = [{ t: fr(base[0][0], base[0][1]), q: Q.F(base[0][0], base[0][1]) }, { t: (100 * base[1][0] / 20) + '\\%', q: Q.F(base[1][0], 20) }, { t: X.fmt(base[2][0] / base[2][1], 3), q: Q.F(Math.round(base[2][0] / base[2][1] * 1000), 1000) }];
      var ord = it.slice().sort(function (a, b) { return Q.cmp(a.q, b.q); }), txt = function (o) { return M(o.map(function (x) { return x.t; }).join('<')); };
      var correcto = txt(ord), dist = [txt([ord[2], ord[1], ord[0]]), txt([ord[1], ord[0], ord[2]]), txt([ord[0], ord[2], ord[1]]), txt([ord[2], ord[0], ord[1]])];
      return X.opcion('Ordena de menor a mayor: ' + it.map(function (o) { return M(o.t); }).join(', ') + '.', correcto, dist,
        [['A decimal', it.map(function (o) { return M(o.t + ' = ' + X.fmt(Q.val(o.q), 4)); }).join(', ')], ['Orden', correcto]]);
    },
    function () { /* negativos */
      var a = R.int(1, 7), b = R.int(a + 1, 9), c = R.int(1, 7), d = R.int(c + 1, 9); if (a * d === b * c) d++;
      var A = '-' + fr(a, b), B = '-' + fr(c, d), mayorA = -a / b > -c / d;
      return X.opcion('¿Cuál es mayor: ' + M(A) + ' o ' + M(B) + '?', M(mayorA ? A : B), [M(A), M(B), 'Son iguales'],
        [['Valor absoluto', M(fr(a, b) + ' = ' + X.fmt(a / b, 4)) + ', ' + M(fr(c, d) + ' = ' + X.fmt(c / d, 4)) + '.'],
         ['Entre negativos', 'El de <b>menor</b> valor absoluto está más cerca de 0, es decir, más a la derecha: es el mayor.'],
         ['Conclusión', M(X.C('sol', (mayorA ? A + '>' + B : B + '>' + A)))]]);
    },
    function () { /* problema en contexto */
      var n1 = R.int(18, 35), t1 = R.pick([40, 45, 50]), n2 = R.int(14, 30), t2 = R.pick([32, 36, 30]); if (n1 * t2 === n2 * t1) n2++;
      var g = n1 / t1 > n2 / t2 ? 'Grupo A' : 'Grupo B';
      return X.opcion('En el grupo A aprobaron ' + n1 + ' de ' + t1 + ' estudiantes y en el grupo B, ' + n2 + ' de ' + t2 + '. ¿Qué grupo tuvo <b>mayor proporción</b> de aprobados?', g, ['Grupo A', 'Grupo B', 'Igual proporción'],
        [['Fracciones', M('A: ' + fr(n1, t1) + '\\qquad B: ' + fr(n2, t2))], ['Porcentajes', M('A: ' + X.fmt(100 * n1 / t1, 2) + '\\%\\qquad B: ' + X.fmt(100 * n2 / t2, 2) + '\\%')], ['Conclusión', '<b>' + g + '</b>. Comparar cantidades absolutas (' + n1 + ' contra ' + n2 + ') sería un error porque los grupos tienen distinto total.']]);
    }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labMuro, ejOrden, ejOrdenar, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  });
})();
