/* LABORATORIOS · MAT1-U3-T03 (3.3 Resolución de una ecuación de primer grado) · Aprendizaje 3.
   Balanza (SVG, de la plantilla), resolvedor general con propiedades de la igualdad (EJ), banco (PR, de la plantilla). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, $$ = X.$$, el = X.el, R = X.R;

  /* ---------- 1. Balanza: a x + b = c x + d ---------- */
  function labBal() {
    var raiz = $('#lab-bal'); if (!raiz) return;
    var svg = $('svg.mx-fig', raiz), eq = $('[data-out="eq"]', raiz), hist = $('[data-out="hist"]', raiz), msg = $('.lab-msg', raiz), st, h;
    function draw() {
      X.clear(svg); var a = st[0], b = st[1], c = st[2], d = st[3];
      el('path', { d: 'M310,235h20l-10,-120z', fill: '#94a3b8' }, svg); el('line', { x1: 70, x2: 570, y1: 115, y2: 115, stroke: '#1f2937', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg);
      [[90, a, b], [350, c, d]].forEach(function (f) {
        var x0 = f[0]; el('path', { d: 'M' + x0 + ',115v24M' + (x0 + 200) + ',115v24', stroke: '#64748b', 'stroke-width': 1.5 }, svg); el('rect', { x: x0, y: 139, width: 200, height: 8, rx: 3, fill: '#1f2937' }, svg);
        var piezas = []; for (var i = 0; i < Math.min(Math.abs(f[1]), 8); i++) piezas.push(['x', f[1] < 0]); for (i = 0; i < Math.min(Math.abs(Math.round(f[2])), 12); i++) piezas.push(['1', f[2] < 0]);
        piezas.forEach(function (p, k) { var w = p[0] === 'x' ? 28 : 18, xx = x0 + 6 + (k % 7) * 27, yy = 139 - w - Math.floor(k / 7) * 31;
          el('rect', { x: xx, y: yy, width: w, height: w, rx: p[0] === 'x' ? 6 : 9, fill: p[0] === 'x' ? '#6A1B9A' : '#EF6C00', 'fill-opacity': p[1] ? 0.22 : 0.85, stroke: p[0] === 'x' ? '#6A1B9A' : '#EF6C00', 'stroke-dasharray': p[1] ? '3 2' : '', class: 'mx-in-ani' }, svg);
          el('text', { x: xx + w / 2, y: yy + w / 2 + 4, 'text-anchor': 'middle', style: 'font-size:11px;font-weight:800', fill: p[1] ? '#1f2937' : '#fff', text: (p[1] ? '−' : '') + p[0] }, svg); });
      });
      eq.innerHTML = MD(X.terms([[a, 'x'], [b, '']]) + ' = ' + X.terms([[c, 'x'], [d, '']])); Util.tex(eq);
      hist.innerHTML = h.map(function (t) { return '<li class="paso visible"><span class="paso__regla">' + t[0] + '</span><div>' + t[1] + '</div></li>'; }).join(''); Util.tex(hist);
      var listo = (a === 1 && b === 0 && c === 0) || (c === 1 && d === 0 && a === 0);
      if (listo) X.okMsg(msg, '✔ Despejada: ' + M('x = ' + X.vtex(a === 1 ? d : b)) + '. Comprueba sustituyendo en la ecuación original.'); else X.sinAviso(msg);
    }
    function nueva() { var x = R.int(-4, 6), a = R.int(2, 5), c = R.int(0, a - 1), b = R.int(-6, 8); st = [a, b, c, (a - c) * x + b]; h = []; draw(); }
    function aplicar(op) {
      var a = st[0], b = st[1], c = st[2], d = st[3];
      if (op === 'x') { if (!c) return X.aviso(msg, 'Ya no hay x en el platillo derecho.'); h.push(['Propiedad aditiva', 'Restamos ' + M(X.term(c, 'x', true)) + ' en ambos miembros: si ' + M('a=b') + ', entonces ' + M('a-c=b-c') + '.']); a -= c; c = 0; }
      else if (op === 'k') { if (!b) return X.aviso(msg, 'Ya no hay unidades en el platillo izquierdo.'); h.push(['Propiedad aditiva', 'Restamos ' + M(String(b)) + ' en ambos miembros (transposición: lo que suma pasa restando).']); d -= b; b = 0; }
      else { if (c) return X.aviso(msg, 'Primero deja todas las x en un solo platillo.'); if (a === 0 || a === 1) return X.aviso(msg, a === 1 ? 'El coeficiente ya es 1.' : 'No hay x en el platillo izquierdo.'); h.push(['Propiedad multiplicativa', 'Dividimos ambos miembros entre ' + a + ': si ' + M('a=b') + ' y ' + M('c\\neq0') + ', entonces ' + M('\\tfrac{a}{c}=\\tfrac{b}{c}') + '.']); d = d / a; b = b / a; a = 1; }
      st = [a, b, c, d]; draw();
    }
    $$('[data-op]', raiz).forEach(function (bt) { bt.addEventListener('click', function () { aplicar(bt.dataset.op); }); });
    $('[data-accion="otra"]', raiz).addEventListener('click', nueva); nueva();
  }

  /* ---------- 2. Resolvedor general ---------- */
  function ladoTex(e) { return X.linTex(e); }
  function resolver(s) {
    var p = s.split('='); if (p.length !== 2) throw 'Escribe una ecuación con un solo signo «=».';
    var L = X.lineal(p[0]), D = X.lineal(p[1]);
    if (L.a[0] === 0 && D.a[0] === 0) throw 'La ecuación no tiene la incógnita x.';
    return { l: p[0].trim(), d: p[1].trim(), L: L, D: D };
  }
  function ejEcu() {
    X.ejemplo({
      raiz: '#ej-ecu', id: 'MAT1-U3-T03-EJ01', propuesta: { ec: '3(x - 2) + 5 = x + 7' },
      validar: function (v) { try { resolver(v.ec); } catch (e) { return typeof e === 'string' ? e : 'No pude leer la ecuación.'; } return null; },
      preparar: function (v) {
        var o = resolver(v.ec), den = [o.L.a, o.L.b, o.D.a, o.D.b].reduce(function (m, q) { return X.lcm(m, q[1]); }, 1);
        var k = Q.F(den), L = { a: Q.mul(o.L.a, k), b: Q.mul(o.L.b, k) }, D = { a: Q.mul(o.D.a, k), b: Q.mul(o.D.b, k) }, A = Q.sub(L.a, D.a), B = Q.sub(D.b, L.b);
        o.den = den; o.L2 = L; o.D2 = D; o.A = A; o.B = B; o.tipo = A[0] !== 0 ? 'unica' : B[0] === 0 ? 'identidad' : 'contradiccion'; o.x = A[0] !== 0 ? Q.div(B, A) : null; return o;
      },
      resumen: function (v) { return MD(v.tipo === 'unica' ? 'x = ' + X.C('sol', Q.tex(v.x)) : v.tipo === 'identidad' ? X.C('sol', '\\text{infinitas soluciones}') : X.C('res', '\\text{sin solución}')); },
      pasos: function (v) {
        var P = [['Ecuación', MD(X.ecTex(v.l) + ' = ' + X.ecTex(v.d))]];
        var simpl = ladoTex(v.L) + ' = ' + ladoTex(v.D);
        P.push(['Distributiva y términos semejantes', 'Se simplifica cada miembro (' + M('a(b+c)=ab+ac') + ', se suman los términos con x y los números):' + MD(simpl)]);
        if (v.den > 1) P.push(['Propiedad multiplicativa', 'Hay fracciones: multiplicamos <b>ambos</b> miembros por el m.c.m. de los denominadores, ' + M(String(v.den)) + ':' + MD(ladoTex(v.L2) + ' = ' + ladoTex(v.D2))]);
        var L = v.L2, D = v.D2;
        if (D.a[0] !== 0) P.push(['Propiedad aditiva (las x)', 'Restamos ' + M(X.linTex({ a: D.a, b: Q.F(0) })) + ' en ambos miembros para reunir las x a la izquierda:' + MD(X.linTex({ a: v.A, b: L.b }) + ' = ' + Q.tex(D.b))]);
        if (L.b[0] !== 0) P.push(['Propiedad aditiva (los números)', 'Restamos ' + M(Q.tex(L.b)) + ' en ambos miembros:' + MD(X.linTex({ a: v.A, b: Q.F(0) }) + ' = ' + Q.tex(D.b) + ' - ' + Q.texp(L.b) + ' = ' + Q.tex(v.B))]);
        if (v.tipo === 'unica') {
          if (!Q.eq(v.A, [1, 1])) P.push(['Propiedad multiplicativa', 'Dividimos ambos miembros entre ' + M(Q.tex(v.A)) + ' (≠ 0):' + MD('x = \\dfrac{' + Q.tex(v.B) + '}{' + Q.tex(v.A) + '} = ' + X.C('sol', Q.tex(v.x)))]);
          else P.push(['Solución', MD('x = ' + X.C('sol', Q.tex(v.x)))]);
          var ev = function (e) { return Q.add(Q.mul(e.a, v.x), e.b); };
          P.push(['Comprobación', 'Con ' + M('x = ' + Q.tex(v.x)) + ' en la ecuación original: miembro izquierdo ' + M('= ' + Q.tex(ev(v.L))) + ', miembro derecho ' + M('= ' + Q.tex(ev(v.D))) + ' ✔']);
        } else P.push(['Conclusión', '<div class="tarjeta tarjeta--' + (v.tipo === 'identidad' ? 'ej' : 'alerta') + '">Las x se cancelan y queda ' + M('0 = ' + Q.tex(v.B)) + (v.tipo === 'identidad' ? ', que siempre es verdadero: <b>identidad</b>, todo número real es solución.' : ', que es <b>falso</b>: la ecuación <b>no tiene solución</b> (contradicción).') + '</div>']);
        return P;
      }
    });
  }

  /* ---------- 3. Banco (de la plantilla) ---------- */
  function ecu() {
    var t = R.int(0, 2), a, b, c, d, x, lhs, rhs;
    if (t === 0) { do { a = R.nz(-6, 9); c = R.int(-5, 6); } while (a === c); x = R.int(-8, 8); b = R.int(-12, 12); d = (a - c) * x + b; lhs = X.terms([[a, 'x'], [b, '']]); rhs = X.terms([[c, 'x'], [d, '']]); }
    else if (t === 1) { a = R.int(2, 5); var p = R.int(-6, 6), r = R.int(-5, 5); do { c = R.int(1, 4); } while (a === c); x = R.int(-6, 6); d = a * (x + p) - c * (x - r); lhs = a + '(' + X.terms([[1, 'x'], [p, '']]) + ') - ' + c + '(' + X.terms([[1, 'x'], [-r, '']]) + ')'; rhs = String(d); }
    else { a = R.pick([2, 3, 4]); c = R.pick([3, 5, 6]); while (c === a) c = R.pick([3, 5, 6]); var L = X.lcm(a, c); x = L * R.int(-3, 4); b = R.int(-5, 5); d = x / a - x / c + b; lhs = 'x/' + a + ' - x/' + c + (b ? (b > 0 ? ' + ' : ' - ') + Math.abs(b) : ''); rhs = String(d); }
    return { s: lhs + ' = ' + rhs, x: x };
  }
  var gens = [1, 2, 3].map(function () { return function () {
    var e = ecu(), o = resolver(e.s.replace(/\\/g, '')), A = Q.sub(o.L.a, o.D.a), B = Q.sub(o.D.b, o.L.b);
    return { enun: 'Resuelve la ecuación ' + M(X.ecTex(e.s)), campos: [{ et: 'x', v: e.x }],
      resp: [['Simplificar miembros', M(X.linTex(o.L) + ' = ' + X.linTex(o.D))], ['Transponer (propiedad aditiva)', M(X.linTex({ a: A, b: Q.F(0) }) + ' = ' + Q.tex(B))], ['Dividir (propiedad multiplicativa)', M('x = \\dfrac{' + Q.tex(B) + '}{' + Q.tex(A) + '} = ' + X.C('sol', String(e.x)))], ['Comprobación', 'Sustituye ' + M('x = ' + e.x) + ' en la ecuación original: ambos miembros valen lo mismo.']] };
  }; }).concat([
    function () { return X.opcion('¿Qué propiedad justifica pasar de ' + M('5x + 3 = 18') + ' a ' + M('5x = 15') + '?', 'Propiedad aditiva de la igualdad (restar 3 en ambos miembros)', ['Propiedad aditiva de la igualdad (restar 3 en ambos miembros)', 'Propiedad multiplicativa (dividir entre 5)', 'Propiedad distributiva', 'Propiedad conmutativa'], [['Propiedad aditiva', 'Si a = b, entonces a − 3 = b − 3.']]); },
    function () { var k = R.int(2, 6); return X.opcion('¿Cuántas soluciones tiene ' + M(k + '(x + 1) = ' + k + 'x + ' + (k + R.int(1, 4))) + '?', 'Ninguna', ['Ninguna', 'Una', 'Infinitas'], [['Simplificar', 'Las x se cancelan y queda una igualdad falsa entre números: es una contradicción.']]); }
  ]);

  document.addEventListener('DOMContentLoaded', function () {
    [labBal, ejEcu, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  });
})();
