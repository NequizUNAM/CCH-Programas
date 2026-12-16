/* LABORATORIOS · MAT2-U2-T02 (2.2 Variación lineal y cuadrática) · Aprendizaje 2.
   Diferencias finitas animadas, análisis de una tabla propia con modelo (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt;

  function difs(ys) { var d1 = ys.slice(1).map(function (y, i) { return Q.sub(y, ys[i]); }), d2 = d1.slice(1).map(function (y, i) { return Q.sub(y, d1[i]); }); return { d1: d1, d2: d2, c1: d1.every(function (d) { return Q.eq(d, d1[0]); }), c2: d2.length > 0 && d2.every(function (d) { return Q.eq(d, d2[0]); }) }; }

  function labDif() {
    var raiz = $('#lab-dif'); if (!raiz) return; var tb = $('.tb', raiz), svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), xs, ys, kind, timers = [];
    function gen() {
      timers.forEach(clearTimeout); timers = []; kind = R.pick(['lin', 'cuad', 'cuad', 'exp']); var a = R.pick([-2, -1, 1, 2, 3]), b = R.int(-4, 4), c = R.int(-5, 5);
      xs = [0, 1, 2, 3, 4, 5]; ys = xs.map(function (x) { return Q.F(kind === 'lin' ? (b || 2) * x + c : kind === 'cuad' ? a * x * x + b * x + c : Math.pow(2, x) + c); });
      tb.innerHTML = X.htable(['x'].concat(xs), [['y'].concat(ys.map(Q.str))]); res.innerHTML = ''; plot(-1);
    }
    function plot(n) {
      var D = difs(ys), pts = xs.map(function (x, i) { return [x, Q.val(ys[i])]; }), Cc = X.cartAuto(svg, pts.concat([[0, 0]]), { W: 640, H: 260 });
      if (n >= 1) D.d1.forEach(function (d, i) { Cc.seg(xs[i + 1], Q.val(ys[i]), xs[i + 1], Q.val(ys[i + 1]), { col: X.COL.par, w: 4 }); Cc.seg(xs[i], Q.val(ys[i]), xs[i + 1], Q.val(ys[i]), { col: '#94a3b8', w: 1.5, dash: '4 4' }); Cc.txt(xs[i + 1], (Q.val(ys[i]) + Q.val(ys[i + 1])) / 2, Q.str(d), { dx: 16, col: X.COL.par }); });
      pts.forEach(function (p) { Cc.pt(p[0], p[1], { col: X.COL.x }); });
    }
    $('[data-accion="chk"]', raiz).addEventListener('click', function () {
      timers.forEach(clearTimeout); timers = []; var D = difs(ys), dl = Util.reduceMotion ? 0 : 700;
      var filas = [['y'].concat(ys.map(Q.str)), ['Δy', ''].concat(D.d1.map(function (d) { return { v: Q.str(d), c: D.c1 ? 'hl' : '' }; })), ['Δ²y', '', ''].concat(D.d2.map(function (d) { return { v: Q.str(d), c: !D.c1 && D.c2 ? 'hl' : '' }; }))];
      [1, 2, 3].forEach(function (k) { timers.push(setTimeout(function () {
        tb.innerHTML = X.htable(['x'].concat(xs), filas.slice(0, k)); if (k === 2) plot(1);
        if (k === 3) { res.innerHTML = '<p class="mb-0 tarjeta tarjeta--' + (D.c1 || D.c2 ? 'ej' : 'alerta') + '">' + (D.c1 ? '✔ Primeras diferencias constantes (' + Q.str(D.d1[0]) + '): variación <b>lineal</b>.' : D.c2 ? '✔ Segundas diferencias constantes (' + Q.str(D.d2[0]) + '): variación <b>cuadrática</b>, con ' + M('a = \\dfrac{' + Q.str(D.d2[0]) + '}{2} = ' + Q.tex(Q.div(D.d2[0], [2, 1]))) + '.' : '✘ Ni las primeras ni las segundas diferencias son constantes: no es lineal ni cuadrática (aquí cada valor de y − c se duplica: es exponencial).') + '</p>'; Util.tex(res); }
      }, dl * (k - 1))); });
    });
    $('[data-accion="otra"]', raiz).addEventListener('click', gen); gen();
  }

  function lista(s) { return s.split(';').map(function (t) { return t.trim(); }).filter(Boolean); }
  function ejTabla() {
    X.ejemplo({
      raiz: '#ej-tabla', id: 'MAT2-U2-T02-EJ01', propuesta: { xs: '0; 1; 2; 3; 4; 5', ys: '0; 0.049; 0.196; 0.441; 0.784; 1.225' },
      validar: function (v) { var a = lista(v.xs), b = lista(v.ys); if (a.length < 4 || a.length > 8) return 'Escribe de 4 a 8 valores de x.'; if (a.length !== b.length) return 'Debe haber tantos valores de y como de x.';
        var xs = a.map(Q.parse), ys = b.map(Q.parse); if (xs.concat(ys).some(function (z) { return !z; })) return 'Todos los valores deben ser números.';
        var o = xs.map(function (x, i) { return [x, ys[i]]; }).sort(function (p, q) { return Q.cmp(p[0], q[0]); }), h = Q.sub(o[1][0], o[0][0]);
        if (h[0] === 0) return 'No repitas valores de x.';
        for (var i = 2; i < o.length; i++) if (!Q.eq(Q.sub(o[i][0], o[i - 1][0]), h)) return '<b>Restricción:</b> los valores de x deben estar igualmente espaciados (mismo paso).'; return null; },
      preparar: function (v) {
        var o = lista(v.xs).map(Q.parse).map(function (x, i) { return [x, Q.parse(lista(v.ys)[i])]; }).sort(function (p, q) { return Q.cmp(p[0], q[0]); });
        var xs = o.map(function (p) { return p[0]; }), ys = o.map(function (p) { return p[1]; }), h = Q.sub(xs[1], xs[0]), D = difs(ys), r = { xs: xs, ys: ys, h: h, D: D };
        if (D.c1) { r.m = Q.div(D.d1[0], h); r.b0 = Q.sub(ys[0], Q.mul(r.m, xs[0])); }
        else if (D.c2) { r.a = Q.div(D.d2[0], Q.mul([2, 1], Q.mul(h, h))); r.b = Q.sub(Q.div(D.d1[0], h), Q.mul(r.a, Q.add(Q.mul([2, 1], xs[0]), h))); r.c = Q.sub(Q.sub(ys[0], Q.mul(r.a, Q.mul(xs[0], xs[0]))), Q.mul(r.b, xs[0])); }
        return r;
      },
      resumen: function (r) { return MD(r.D.c1 ? C('sol', 'y = ' + X.polyTex(0, r.m, r.b0)) + '\\ \\ (\\text{lineal})' : r.D.c2 ? C('sol', 'y = ' + X.polyTex(r.a, r.b, r.c)) + '\\ \\ (\\text{cuadrática})' : '\\text{Ni lineal ni cuadrática}'); },
      pasos: function (r) {
        var S = [['Paso constante', M('h = ' + Q.tex(r.h))], ['Primeras diferencias', X.htable(['Δy'].concat(r.D.d1.map(function (d) { return M(Q.tex(d)); })), []) + (r.D.c1 ? '→ <b>constantes</b>.' : '→ no constantes.')]];
        if (r.D.c1) { S.push(['Conclusión: lineal', 'Razón de cambio ' + M('m = \\dfrac{\\Delta y}{h} = \\dfrac{' + Q.tex(r.D.d1[0]) + '}{' + Q.tex(r.h) + '} = ' + Q.tex(r.m)) + ' y ' + M('b = ' + Q.tex(r.b0)) + ': ' + M(C('sol', 'y = ' + X.polyTex(0, r.m, r.b0)))]); return S; }
        S.push(['Segundas diferencias', X.htable(['Δ²y'].concat(r.D.d2.map(function (d) { return M(Q.tex(d)); })), []) + (r.D.c2 ? '→ <b>constantes</b>: variación <b>cuadrática</b>.' : '→ no constantes.')]);
        if (!r.D.c2) { S.push(['Conclusión', '<div class="tarjeta tarjeta--alerta">No es lineal ni cuadrática.</div>']); return S; }
        S.push(['Coeficiente a', MD('a = \\dfrac{\\Delta^2 y}{2h^2} = \\dfrac{' + Q.tex(r.D.d2[0]) + '}{2\\left(' + Q.tex(r.h) + '\\right)^2} = ' + C('par', Q.tex(r.a)))]);
        S.push(['Coeficiente b (primera diferencia)', MD('\\Delta y_0 = a(2x_0h + h^2) + bh \\Rightarrow b = \\dfrac{' + Q.tex(r.D.d1[0]) + '}{' + Q.tex(r.h) + '} - ' + Q.tex(r.a) + '\\left(2\\cdot' + (r.xs[0][0] < 0 ? '(' + Q.tex(r.xs[0]) + ')' : Q.tex(r.xs[0])) + ' + ' + Q.tex(r.h) + '\\right) = ' + C('par', Q.tex(r.b)))]);
        S.push(['Coeficiente c (primer punto)', MD('c = y_0 - ax_0^2 - bx_0 = ' + C('par', Q.tex(r.c)))]);
        S.push(['Modelo', MD(C('sol', 'y = ' + X.polyTex(r.a, r.b, r.c)))]);
        return S;
      },
      dibujar: function (r, i, raiz) { var pts = r.xs.map(function (x, k) { return [Q.val(x), Q.val(r.ys[k])]; }), Cc = X.cartAuto($('svg.mx-fig', raiz), pts, { W: 640, H: 280 });
        if (r.D.c1 || r.D.c2) { var a = r.a ? Q.val(r.a) : 0, b = r.D.c1 ? Q.val(r.m) : Q.val(r.b), c = r.D.c1 ? Q.val(r.b0) : Q.val(r.c), p = Cc.plot(function (x) { return a * x * x + b * x + c; }, { col: X.COL.y, w: 2.5 }); if (i < 0) X.animatePath(p, 1000); }
        pts.forEach(function (p) { Cc.pt(p[0], p[1], { col: X.COL.x }); }); }
    });
  }

  var gens = [
    function () { var kind = R.pick(['Lineal', 'Cuadrática', 'Ni lineal ni cuadrática']), a = R.pick([-2, -1, 1, 2, 3]), b = R.int(-5, 5) || 1, c = R.int(-6, 6), xs = [0, 1, 2, 3, 4];
      var g = kind === 'Lineal' ? function (x) { return b * x + c; } : kind === 'Cuadrática' ? function (x) { return a * x * x + b * x + c; } : function (x) { return Math.pow(3, x) + c; }, ys = xs.map(g), d1 = ys.slice(1).map(function (y, i) { return y - ys[i]; }), d2 = d1.slice(1).map(function (y, i) { return y - d1[i]; });
      return X.opcion('¿Qué tipo de variación muestra la tabla?' + X.htable(['x'].concat(xs), [['y'].concat(ys)]), kind, ['Lineal', 'Cuadrática', 'Ni lineal ni cuadrática'], [['Δy', d1.join(', ')], ['Δ²y', d2.join(', ')], ['Conclusión', kind]]); },
    function () { var a = R.pick([1, 2, 3, -1]), b = R.int(-4, 4), c = R.int(-5, 5), xs = [0, 1, 2, 3, 4], ys = xs.map(function (x) { return a * x * x + b * x + c; }), nx = a * 25 + b * 5 + c;
      return { enun: 'La tabla tiene variación cuadrática. ¿Cuál es el valor de ' + M('y') + ' para ' + M('x = 5') + '?' + X.htable(['x'].concat(xs), [['y'].concat(ys)]), campos: [{ et: 'y(5)', v: nx }],
        resp: [['Δy', ys.slice(1).map(function (y, i) { return y - ys[i]; }).join(', ')], ['Δ²y constante', String(2 * a) + ': la siguiente Δy es ' + (ys[4] - ys[3] + 2 * a)], ['Siguiente valor', M(ys[4] + ' + ' + X.par(ys[4] - ys[3] + 2 * a) + ' = ' + C('sol', nx))]] }; },
    function () { var a = R.pick([-3, -2, -1, 1, 2, 3, 4]), h = R.pick([1, 2]), d2 = 2 * a * h * h; return { enun: 'En una tabla con paso ' + M('h = ' + h) + ', las segundas diferencias son todas ' + d2 + '. ¿Cuánto vale ' + M('a') + ' en ' + M('y = ax^2 + bx + c') + '?', campos: [{ et: 'a', v: a }], resp: [['Relación', M('\\Delta^2 y = 2ah^2 \\Rightarrow a = \\dfrac{' + d2 + '}{2(' + h + ')^2} = ' + C('sol', a))]] }; },
    function () { return X.opcion('¿Por qué se exige que los valores de x estén igualmente espaciados?', 'Porque las diferencias comparan cambios de y para el mismo cambio de x', ['Porque las diferencias comparan cambios de y para el mismo cambio de x', 'Porque así los valores de y son enteros', 'Porque la parábola es simétrica', 'No es necesario'], [['Razón', 'Si el paso cambia, Δy cambia aunque la relación sea lineal.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labDif, ejTabla, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
