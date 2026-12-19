/* REGLA «Fórmula anatómica» (checklist.json, verificación 93) · componente reutilizable para Estadística.
   Anatomica(raiz, cfg): dibuja una fórmula con KaTeX donde cada elemento lleva \htmlClass{an-<clave>}{…}.
   La fila de botones-leyenda ilumina TODAS las apariciones de un elemento (clic, cursor o Tab), atenúa el resto
   y muestra una tarjeta: qué es, sus valores posibles y una pregunta guía. No depende solo del color:
   lo iluminado se subraya y la tarjeta repite el nombre.
   cfg = { lineas: [tex, …], partes: [{k, nombre, c (color), tex, que, rango, pregunta}], titulo }
   Aquí se configura la binomial (Est II 1.2) con su modo «Sustituir»; Poisson, normal y esperanza pueden reutilizarlo. */
(function () {
  'use strict';
  function K(s, blk) {
    try { return katex.renderToString(s, { throwOnError: false, displayMode: !!blk, strict: 'ignore', trust: function (c) { return c.command === '\\htmlClass'; } }); }
    catch (e) { return s; }
  }
  var H = function (k, t) { return '\\htmlClass{an-' + k + '}{' + t + '}'; };

  function Anatomica(raiz, cfg) {
    var css = cfg.partes.map(function (p) { return '#' + raiz.id + ' .an-' + p.k + '{--ac:' + p.c + '}'; }).join('');
    raiz.classList.add('anat');
    raiz.innerHTML = '<style>' + css + '</style>' +
      '<div class="anat-f" aria-hidden="true">' + cfg.lineas.map(function (l, i) { return '<div class="anat-l' + (i ? ' anat-l2' : '') + '">' + K(l, !i) + '</div>'; }).join('') + '</div>' +
      '<p class="visually-hidden">' + cfg.leer + '</p>' +
      '<div class="anat-leg" role="group" aria-label="Elementos de la fórmula: elige uno para resaltarlo">' + cfg.partes.map(function (p) { return '<button type="button" data-k="' + p.k + '" style="--ac:' + p.c + '" aria-pressed="false"><span class="anat-sw" aria-hidden="true">' + K(p.tex) + '</span><span>' + p.nombre + '</span></button>'; }).join('') + '</div>' +
      '<div class="anat-card" aria-live="polite"></div>';
    var leg = raiz.querySelector('.anat-leg'), card = raiz.querySelector('.anat-card'), fija = null;
    function muestra(k) {
      raiz.dataset.sel = k || '';
      raiz.querySelectorAll('.anat-f [class*="an-"]').forEach(function (e) { e.classList.toggle('an-on', !!k && e.classList.contains('an-' + k)); });
      leg.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b.dataset.k === k); b.setAttribute('aria-pressed', String(b.dataset.k === fija)); });
      var p = cfg.partes.filter(function (x) { return x.k === k; })[0];
      card.style.setProperty('--ac', p ? p.c : '#94a3b8');
      card.innerHTML = p ? '<div class="anat-ct"><span class="anat-sw">' + K(p.tex) + '</span><b>' + p.nombre + '</b></div><p class="mb-1"><b>¿Qué es?</b> ' + p.que + '</p><p class="mb-1"><b>Valores posibles:</b> ' + p.rango + '</p><p class="mb-0 anat-pg"><i class="bi bi-question-circle-fill me-1" aria-hidden="true"></i>' + p.pregunta + '</p>'
        : '<p class="mb-0 text-muted small"><i class="bi bi-hand-index-thumb me-1" aria-hidden="true"></i>Toca (o pasa el cursor por) el nombre de un elemento para ver dónde aparece en la fórmula y qué significa.</p>';
    }
    leg.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; fija = fija === b.dataset.k ? null : b.dataset.k; muestra(fija); });
    leg.addEventListener('mouseover', function (e) { var b = e.target.closest('button'); if (b) muestra(b.dataset.k); });
    leg.addEventListener('mouseleave', function () { muestra(fija); });
    leg.addEventListener('focusin', function (e) { var b = e.target.closest('button'); if (b) muestra(b.dataset.k); });
    leg.addEventListener('focusout', function (e) { if (!leg.contains(e.relatedTarget)) muestra(fija); });
    /* también al tocar la fórmula misma */
    raiz.querySelector('.anat-f').addEventListener('click', function (e) { var el = e.target.closest('[class*="an-"]'); if (!el) return; var k = [].slice.call(el.classList).filter(function (c) { return /^an-/.test(c) && c !== 'an-on'; })[0]; if (k) { fija = k.slice(3); muestra(fija); } });
    muestra(null);
    return { muestra: muestra };
  }
  window.Anatomica = Anatomica;

  /* =================== binomial (Est II 1.2) =================== */
  function binomial() {
    var raiz = document.getElementById('anat-bin'); if (!raiz || !window.katex) return;
    var C = { b: '#334155', C: '#0f172a', n: '#1c7ed6', x: '#e8590c', p: '#2f9e44', q: '#7048e8', nx: '#0c8599' };
    var n = H('n', 'n'), x = H('x', 'x'), p = H('p', 'p'), q = H('q', 'q');
    var nx = H('nx', n + '-' + x);
    var lin = [
      H('b', 'b(' + x + ';\\,' + n + ',\\,' + p + ')') + '=' + H('C', '\\boxed{\\dbinom{' + n + '}{' + x + '}}') + '\\,' + p + '^{' + x + '}\\,' + q + '^{' + nx + '}',
      H('b', 'b(' + x + ';\\,' + n + ',\\,' + p + ')') + '=P(X=' + x + ')\\qquad ' + q + '=1-' + p + '\\qquad ' + x + '=0,1,\\dots,' + n
    ];
    Anatomica(raiz, {
      leer: 'Fórmula binomial: b de x; n, p es igual a combinaciones de n en x, por p a la x, por q a la n menos x, para x = 0, 1, …, n, con q = 1 − p.',
      lineas: lin,
      partes: [
        { k: 'b', nombre: 'b(x; n, p)', c: C.b, tex: 'b(x;n,p)', que: 'La probabilidad de obtener <b>exactamente</b> x éxitos en n ensayos. Es lo mismo que P(X = x).', rango: 'un número entre 0 y 1; si se suman todas, de x = 0 a x = n, dan 1.', pregunta: '¿La pregunta pide «exactamente», «a lo más» o «al menos»? Solo «exactamente» es un solo término.' },
        { k: 'C', nombre: 'Combinaciones C(n, x)', c: C.C, tex: '\\tbinom{n}{x}', que: 'Cuántas formas hay de acomodar los x éxitos entre los n ensayos: es el número de ramas del árbol con exactamente x éxitos. Se calcula con ' + K('\\tbinom{n}{x}=\\tfrac{n!}{x!\\,(n-x)!}') + '.', rango: 'un entero ≥ 1 (es 1 cuando x = 0 o x = n).', pregunta: '¿Cuántas ramas del árbol tienen exactamente x éxitos?' },
        { k: 'n', nombre: 'n · ensayos', c: C.n, tex: 'n', que: 'El número de ensayos (repeticiones independientes del experimento de Bernoulli). Se fija antes de empezar.', rango: 'entero positivo: 1, 2, 3, …', pregunta: '¿Cuántas veces se repite el experimento?' },
        { k: 'x', nombre: 'x · éxitos', c: C.x, tex: 'x', que: 'El número de éxitos que pide la pregunta. En la fórmula aparece cuatro veces: en b(x; …), abajo en las combinaciones, como exponente de p y dentro de n − x.', rango: '0, 1, 2, …, n.', pregunta: '¿Cuántos éxitos pide la pregunta?' },
        { k: 'p', nombre: 'p · prob. de éxito', c: C.p, tex: 'p', que: 'La probabilidad de éxito en <b>un</b> ensayo; es la misma en todos.', rango: '0 ≤ p ≤ 1.', pregunta: '¿Qué cuenta como «éxito» y con qué probabilidad ocurre en un ensayo?' },
        { k: 'q', nombre: 'q · prob. de fracaso', c: C.q, tex: 'q', que: 'La probabilidad de fracaso en un ensayo. Como éxito y fracaso son complementarios, q = 1 − p.', rango: '0 ≤ q ≤ 1, y p + q = 1.', pregunta: 'Si conoces p, ¿qué probabilidad queda para el fracaso?' },
        { k: 'nx', nombre: 'n − x · fracasos', c: C.nx, tex: 'n-x', que: 'El número de fracasos: si en n ensayos hubo x éxitos, los demás fueron fracasos. Es el exponente de q.', rango: '0, 1, …, n (y x + (n − x) = n).', pregunta: 'Si hay x éxitos en n ensayos, ¿cuántos fracasos quedan?' }
      ]
    });

    /* ---------- modo «Sustituir» ---------- */
    var sus = document.getElementById('anat-sus'); if (!sus) return;
    var big = function (v) { return BigInt(v); };
    var gcdB = function (a, b) { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) { var t = b; b = a % b; a = t; } return a; };
    function fracP(s) {
      s = String(s).trim().replace(',', '.'); var m = s.match(/^(\d+)\s*\/\s*(\d+)$/);
      if (m) { var a = +m[1], d = +m[2]; if (!d || a > d) return null; return [a, d]; }
      if (/^(0(\.\d{1,4})?|1(\.0{1,4})?|\.\d{1,4})$/.test(s)) { var dg = (s.split('.')[1] || '').length, d2 = Math.pow(10, dg), a2 = Math.round(parseFloat(s) * d2); return [a2, d2]; }
      return null;
    }
    var fact = function (k) { var r = 1n; for (var i = 2n; i <= big(k); i++) r *= i; return r; };
    var DEC = false, LIM = 1000000n;
    var frT = function (a, d) { a = big(a); d = big(d); var g = gcdB(a, d) || 1n; a /= g; d /= g; if (d === 1n) return String(a); if (DEC || d > LIM) return dec(a, d); return '\\tfrac{' + a + '}{' + d + '}'; };
    var eqT = function (a, d) { a = big(a); d = big(d); var g = gcdB(a, d) || 1n; a /= g; d /= g; return (d === 1n || !(DEC || d > LIM) || Number(a) * 1e6 % Number(d) === 0 ? '=' : '\\approx ') + frT(a, d); };
    var dec = function (a, d) { var v = Number(a) / Number(d); if (v !== 0 && v < 0.0001) { var e = v.toExponential(3).split('e'); return e[0] + '\\times 10^{' + (+e[1]) + '}'; } return String(Math.round(v * 1e6) / 1e6); };
    var paso = -1, D = null;
    function datos() {
      var N = Math.round(+document.getElementById('as-n').value), X = Math.round(+document.getElementById('as-x').value), P = fracP(document.getElementById('as-p').value), m = document.getElementById('as-msg');
      if (!(N >= 1 && N <= 30)) { m.textContent = 'n debe ser un entero de 1 a 30.'; return null; }
      if (!(X >= 0 && X <= N)) { m.textContent = 'x debe ser un entero de 0 a n.'; return null; }
      if (!P) { m.textContent = 'Escribe p como fracción (1/2) o decimal (0.35), entre 0 y 1.'; return null; }
      m.textContent = '';
      var a = P[0], d = P[1], g = Number(gcdB(big(a), big(d))); a /= g; d /= g;
      var Cn = fact(N) / (fact(X) * fact(N - X)), num = Cn * big(a) ** big(X) * big(d - a) ** big(N - X), den = big(d) ** big(N);
      DEC = !/\//.test(document.getElementById('as-p').value);
      return { n: N, x: X, a: a, d: d, C: Cn, num: num, den: den, ps: String(document.getElementById('as-p').value).trim().replace(',', '.') };
    }
    var pT = function (o) { return DEC ? String(Number(o.ps)) : o.d === 1 ? String(o.a) : '\\tfrac{' + o.a + '}{' + o.d + '}'; }, qT = function (o) { return DEC ? String(Math.round((1 - Number(o.ps)) * 1e4) / 1e4) : o.d === 1 ? String(o.d - o.a) : '\\tfrac{' + (o.d - o.a) + '}{' + o.d + '}'; };
    var co = function (k, t) { return '\\htmlClass{an-' + k + ' an-on}{' + t + '}'; };
    function pasos(o) {
      var nn = co('n', o.n), xx = co('x', o.x), nxv = co('nx', o.n - o.x), pp = co('p', '\\left(' + pT(o) + '\\right)'), qq = co('q', '\\left(' + qT(o) + '\\right)');
      var pxN = big(o.a) ** big(o.x), pxD = big(o.d) ** big(o.x), qxN = big(o.d - o.a) ** big(o.n - o.x), qxD = big(o.d) ** big(o.n - o.x);
      var g = gcdB(o.num, o.den), rN = o.num / g, rD = o.den / g;
      return [
        ['d', 'Identifica los datos', '\\begin{array}{l}' + co('n', 'n') + '=' + o.n + ',\\quad ' + co('x', 'x') + '=' + o.x + ',\\quad ' + co('p', 'p') + '=' + pT(o) + '\\\\[4pt]' + co('q', 'q') + '=1-' + pT(o) + '=' + qT(o) + ',\\quad ' + co('nx', 'n-x') + '=' + o.n + '-' + o.x + '=' + (o.n - o.x) + '\\end{array}'],
        ['f', 'Sustituye cada letra por su número', 'b(' + xx + ';\\,' + nn + ',\\,' + co('p', pT(o)) + ')=' + co('C', '\\boxed{\\dbinom{' + o.n + '}{' + o.x + '}}') + pp + '^{' + xx + '}' + qq + '^{' + nxv + '}'],
        ['c', 'Combinaciones', co('C', '\\boxed{\\dbinom{' + o.n + '}{' + o.x + '}}') + '=\\frac{' + o.n + '!}{' + o.x + '!\\,' + (o.n - o.x) + '!}=' + String(o.C)],
        ['c', 'Potencias', pp + '^{' + o.x + '}' + eqT(pxN, pxD) + '\\qquad ' + qq + '^{' + (o.n - o.x) + '}' + eqT(qxN, qxD)],
        ['r', 'Multiplica', String(o.C) + '\\cdot' + frT(pxN, pxD) + '\\cdot' + frT(qxN, qxD) + (rD === 1n ? '=' + String(rN) : (DEC || rD > LIM) ? eqT(rN, rD) : '=\\frac{' + rN + '}{' + rD + '}\\approx ' + dec(rN, rD))]
      ];
    }
    function pinta() {
      var o = datos(), box = document.getElementById('as-pasos'); D = o;
      if (!o) { box.innerHTML = ''; return; }
      var L = pasos(o), k = paso;
      box.innerHTML = L.map(function (s, i) { if (i > k) return ''; return '<div class="as-st" data-k="' + s[0] + '"' + (i === k && !matchMedia('(prefers-reduced-motion: reduce)').matches ? ' style="animation:asIn .45s both"' : '') + '><span class="as-n">' + (i + 1) + '</span><div><b>' + s[1] + '</b><div class="as-m">' + K(s[2], true) + '</div></div></div>'; }).join('') || '<p class="text-muted small mb-0">Presiona «Sustituir paso a paso».</p>';
      document.getElementById('as-sig').disabled = k >= L.length - 1;
      document.getElementById('as-cnt').textContent = k < 0 ? '' : 'Paso ' + (k + 1) + ' de ' + L.length;
    }
    document.getElementById('as-sig').addEventListener('click', function () { paso = Math.min(4, paso + 1); pinta(); });
    document.getElementById('as-todo').addEventListener('click', function () { paso = 4; pinta(); });
    document.getElementById('as-rei').addEventListener('click', function () { paso = -1; pinta(); });
    ['as-n', 'as-x', 'as-p'].forEach(function (id) { document.getElementById(id).addEventListener('input', function () { pinta(); }); });
    pinta();
    window.ANAT_TEST = { datos: datos };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', binomial); else binomial();
})();
