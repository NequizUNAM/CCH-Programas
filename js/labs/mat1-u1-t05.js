/* LABORATORIOS · MAT1-U1-T05 (1.5 Operaciones con potencias) · Aprendizaje 12.
   Escalera de potencias (SVG), leyes de los exponentes con factores visibles (EJ), radicales y exponentes fraccionarios (EJ), banco (PR). */
(function () {
  'use strict';
  var X = window.MX, Q = X.Q, M = X.M, MD = X.MD, $ = X.$, el = X.el, R = X.R;

  /* ---------- 1. Escalera de potencias ---------- */
  function labEscalera() {
    var raiz = $('#lab-escalera'); if (!raiz) return;
    var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['b', 'Base b', 2, 5, 1, 2], ['n', 'Exponente n', -3, 4, 1, 3]], function (o) {
      var b = o.b, n = o.n, ks = [-3, -2, -1, 0, 1, 2, 3, 4], W = 640, x0 = 30, w = (W - 60) / ks.length, base = 250, maxv = Math.pow(b, 4);
      X.clear(svg);
      ks.forEach(function (k, i) {
        var v = Math.pow(b, k), h = Math.max(6, 190 * Math.sqrt(v / maxv)), x = x0 + i * w, on = k === n, alc = (n >= 0 ? k >= 0 && k <= n : k <= 0 && k >= n);
        el('rect', { x: x + 6, y: base - h, width: w - 12, height: h, rx: 6, fill: on ? '#6A1B9A' : alc ? '#CE93D8' : '#E2E8F0', stroke: on ? '#C9A227' : '#94a3b8', 'stroke-width': on ? 3 : 1, class: 'mx-in-ani', style: 'animation-delay:' + i * 0.04 + 's' }, svg);
        el('text', { x: x + w / 2, y: base + 18, 'text-anchor': 'middle', class: 'mx-lbl', fill: '#1f2937', text: b + (k < 0 ? '⁻' : '') + ['⁰', '¹', '²', '³', '⁴'][Math.abs(k)] }, svg);
        el('text', { x: x + w / 2, y: base - h - 8, 'text-anchor': 'middle', class: 'mx-lbl', fill: on ? '#6A1B9A' : '#475569', text: k >= 0 ? String(v) : '1/' + Math.pow(b, -k) }, svg);
        if (i < ks.length - 1) { el('text', { x: x + w, y: 34, 'text-anchor': 'middle', class: 'mx-tick', fill: '#2E7D32', text: '×' + b + ' →' }, svg); el('text', { x: x + w, y: 52, 'text-anchor': 'middle', class: 'mx-tick', fill: '#C62828', text: '← ÷' + b }, svg); }
      });
      var val = Q.pow(Q.F(b), n), cuerpo;
      if (n > 0) cuerpo = b + '^{' + n + '} = ' + Array(n + 1).join(b + '\\cdot ').slice(0, -6) + ' = ' + Q.tex(val);
      else if (n === 0) cuerpo = b + '^{0} = \\dfrac{' + b + '^{1}}{' + b + '^{1}} = 1';
      else cuerpo = b + '^{' + n + '} = \\dfrac{' + b + '^{0}}{' + b + '^{' + (-n) + '}} = \\dfrac{1}{' + b + '^{' + (-n) + '}} = ' + Q.tex(val);
      res.innerHTML = MD(cuerpo) + '<p class="mb-0">' + (n > 0 ? 'Cada paso a la derecha <b>multiplica por ' + b + '</b>.' : n === 0 ? 'Desde ' + M(b + '^1=' + b) + ', un paso a la izquierda <b>divide entre ' + b + '</b>: queda 1. Por eso ' + M('a^0=1') + ' si ' + M('a\\neq0') + '.' : 'Seguir dividiendo entre ' + b + ' a la izquierda de ' + M(b + '^0=1') + ' produce los recíprocos: ' + M('a^{-n}=\\tfrac{1}{a^n}') + '. El valor sigue siendo <b>positivo</b>.') + '</p>';
      Util.tex(res);
    });
  }

  /* ---------- 2. EJ: leyes de los exponentes ---------- */
  var base = function (a) { return a < 0 ? '(' + a + ')' : String(a); };
  function fact(a, k, cancel) { var s = []; for (var i = 0; i < k; i++) s.push(i < cancel ? '\\cancel{' + base(a) + '}' : base(a)); return s.join('\\cdot ') || '1'; }
  function valTex(a, e) { var v = Q.pow(Q.F(a), e); return Q.tex(v); }
  function ejLeyes() {
    X.ejemplo({
      raiz: '#ej-leyes', id: 'MAT1-U1-T05-EJ01', propuesta: { ley: 'cociente', a: '2', m: '5', n: '3', p: '6' },
      validar: function (v) {
        var a = +v.a, m = +v.m, n = +v.n, p = +v.p;
        if ([a, m, n, p].some(function (x) { return !Number.isInteger(x); })) return 'Escribe números enteros en la base y en los exponentes.';
        if (a === 0) return '<b>Restricción:</b> la base debe ser distinta de cero (' + 'con base 0 no están definidos el exponente 0 ni los negativos).';
        if (Math.abs(a) > 12 || Math.abs(m) > 8 || Math.abs(n) > 8 || Math.abs(p) > 12) return 'Usa |a| ≤ 12 y exponentes entre −8 y 8.';
        if (v.ley === 'pprod' && p === 0) return 'En (a·b)ⁿ el número b (casilla p) debe ser distinto de cero.';
        if (v.ley === 'potencia' && Math.abs(m * n) > 24) return 'El exponente m·n queda muy grande; usa números más pequeños.';
        return null;
      },
      preparar: function (v) { return { ley: v.ley, a: +v.a, m: +v.m, n: +v.n, p: +v.p }; },
      resumen: function (v) {
        var a = v.a, m = v.m, n = v.n, p = v.p, t;
        if (v.ley === 'cociente') t = '\\dfrac{' + base(a) + '^{' + m + '}\\cdot ' + base(a) + '^{' + n + '}}{' + base(a) + '^{' + p + '}} = ' + base(a) + '^{' + (m + n - p) + '} = ' + valTex(a, m + n - p);
        else if (v.ley === 'producto') t = base(a) + '^{' + m + '}\\cdot ' + base(a) + '^{' + n + '} = ' + base(a) + '^{' + (m + n) + '} = ' + valTex(a, m + n);
        else if (v.ley === 'potencia') t = '\\left(' + base(a) + '^{' + m + '}\\right)^{' + n + '} = ' + base(a) + '^{' + m * n + '} = ' + valTex(a, m * n);
        else if (v.ley === 'negativo') t = base(a) + '^{-' + Math.abs(n) + '} = \\dfrac{1}{' + base(a) + '^{' + Math.abs(n) + '}} = ' + valTex(a, -Math.abs(n));
        else t = '(' + a + '\\cdot ' + base(p) + ')^{' + n + '} = ' + base(a) + '^{' + n + '}\\cdot ' + base(p) + '^{' + n + '} = ' + Q.tex(Q.pow(Q.F(a * p), n));
        return MD(X.C('sol', t));
      },
      pasos: function (v) {
        var a = v.a, m = v.m, n = v.n, p = v.p, P = [], e;
        if (v.ley === 'cociente' || v.ley === 'producto') {
          e = m + n;
          if (m > 0 && n > 0 && e <= 12) P.push(['Definición de potencia', 'Se escriben los factores: ' + MD('(' + fact(a, m, 0) + ')\\cdot(' + fact(a, n, 0) + ')') + 'Hay ' + m + ' + ' + n + ' = <b>' + e + '</b> factores iguales.']);
          P.push(['Producto de potencias de igual base', 'Se conserva la base y se <b>suman</b> los exponentes:' + MD(base(a) + '^{' + m + '}\\cdot ' + base(a) + '^{' + n + '} = ' + base(a) + '^{' + m + ' + ' + X.par(n) + '} = ' + base(a) + '^{' + e + '}')]);
          if (v.ley === 'cociente') {
            var q = e - p;
            if (e > 0 && p > 0 && e <= 12 && p <= 12) P.push(['Simplificar factores', 'Cada factor ' + M(base(a)) + ' del denominador se cancela con uno del numerador (' + M('\\tfrac{a}{a}=1') + '):' + MD('\\dfrac{' + fact(a, e, Math.min(e, p)) + '}{' + fact(a, p, Math.min(e, p)) + '}')]);
            P.push(['Cociente de potencias de igual base', 'Se <b>restan</b> los exponentes (numerador menos denominador):' + MD('\\dfrac{' + base(a) + '^{' + e + '}}{' + base(a) + '^{' + p + '}} = ' + base(a) + '^{' + e + ' - ' + X.par(p) + '} = ' + base(a) + '^{' + q + '}')]);
            e = q;
          }
        } else if (v.ley === 'potencia') {
          e = m * n;
          if (m > 0 && n > 0 && e <= 12) P.push(['Definición de potencia', 'Elevar a la ' + n + ' es multiplicar ' + n + ' veces la base ' + M(base(a) + '^{' + m + '}') + ':' + MD(Array(n + 1).join('(' + fact(a, m, 0) + ')').replace(/\)\(/g, ')\\cdot('))]);
          P.push(['Potencia de una potencia', 'Se <b>multiplican</b> los exponentes:' + MD('\\left(' + base(a) + '^{' + m + '}\\right)^{' + n + '} = ' + base(a) + '^{' + X.par(m) + '\\cdot ' + X.par(n) + '} = ' + base(a) + '^{' + e + '}')]);
        } else if (v.ley === 'negativo') {
          var k = Math.abs(n); e = -k;
          P.push(['Ley del cociente', 'Como ' + M('a^0 = 1') + ', se puede escribir ' + MD(base(a) + '^{-' + k + '} = ' + base(a) + '^{0 - ' + k + '} = \\dfrac{' + base(a) + '^{0}}{' + base(a) + '^{' + k + '}} = \\dfrac{1}{' + base(a) + '^{' + k + '}}')]);
          P.push(['Exponente negativo', 'El exponente negativo indica el <b>recíproco</b>; no cambia el signo del número: ' + M('a^{-n} = \\tfrac{1}{a^{n}}') + '.']);
        } else {
          P.push(['Potencia de un producto', 'El exponente afecta a <b>cada factor</b>:' + MD('(' + a + '\\cdot ' + base(p) + ')^{' + n + '} = ' + base(a) + '^{' + n + '}\\cdot ' + base(p) + '^{' + n + '}')]);
          P.push(['Valores', MD(base(a) + '^{' + n + '} = ' + valTex(a, n) + ',\\qquad ' + base(p) + '^{' + n + '} = ' + valTex(p, n))]);
          var r = Q.pow(Q.F(a * p), n);
          P.push(['Comprobación', 'Por el otro camino: ' + M('(' + (a * p) + ')^{' + n + '} = ' + Q.tex(r)) + ' ✔']);
          P.push(['Resultado', M(X.C('sol', Q.tex(r)))]);
          return P;
        }
        if (e < 0) P.push(['Exponente negativo', M(base(a) + '^{' + e + '} = \\dfrac{1}{' + base(a) + '^{' + (-e) + '}}')]);
        if (e === 0) P.push(['Exponente cero', M(base(a) + '^{0} = 1') + ' porque ' + M('a\\neq 0') + '.']);
        var val = Q.pow(Q.F(a), e);
        P.push(['Valor', MD(base(a) + '^{' + e + '} = ' + X.C('sol', Q.tex(val))) + (a < 0 ? '<small>Base negativa: con exponente ' + (Math.abs(e) % 2 ? '<b>impar</b> el resultado es negativo.' : '<b>par</b> el resultado es positivo.') + '</small>' : '')]);
        return P;
      }
    });
  }

  /* ---------- 3. EJ: radicales ---------- */
  function raizEntera(b, n) { var r = Math.round(Math.pow(b, 1 / n)); for (var k = Math.max(0, r - 1); k <= r + 1; k++) if (Math.pow(k, n) === b) return k; return null; }
  function simpRad(N, n) { /* ⁿ√N = k ⁿ√m */ var f = X.primeFactors(N), c = {}, k = 1, m = 1; f.forEach(function (p) { c[p] = (c[p] || 0) + 1; }); Object.keys(c).forEach(function (p) { var e = c[p]; k *= Math.pow(+p, Math.floor(e / n)); m *= Math.pow(+p, e % n); }); return { k: k, m: m, c: c }; }
  var radTex = function (n, x) { return n === 2 ? '\\sqrt{' + x + '}' : '\\sqrt[' + n + ']{' + x + '}'; };
  function ejRad() {
    X.ejemplo({
      raiz: '#ej-rad', id: 'MAT1-U1-T05-EJ02', propuesta: { b: '8', m: '2', n: '3', r: '72' },
      validar: function (v) {
        var b = +v.b, m = +v.m, n = +v.n, r = +v.r;
        if (![b, m, n, r].every(Number.isInteger)) return 'Escribe números enteros.';
        if (b < 1 || b > 10000 || r < 2 || r > 100000) return 'Usa una base de 1 a 10 000 y un radicando a simplificar de 2 a 100 000.';
        if (n < 2 || n > 6) return 'El índice n debe ir de 2 a 6.';
        if (m === 0 || Math.abs(m) > 6) return 'El numerador m debe ser distinto de 0 y estar entre −6 y 6.';
        if (Math.pow(b, Math.abs(m)) > 1e12) return 'La potencia crece demasiado; usa números más pequeños.';
        return null;
      },
      preparar: function (v) { return { b: +v.b, m: +v.m, n: +v.n, r: +v.r }; },
      pasos: function (v) {
        var b = v.b, m = v.m, n = v.n, P = [], am = Math.abs(m), rz = raizEntera(b, n);
        P.push(['Exponente fraccionario', MD(b + '^{\\frac{' + m + '}{' + n + '}} = ' + (m < 0 ? '\\dfrac{1}{' + b + '^{\\frac{' + am + '}{' + n + '}}}' : '\\left(' + radTex(n, b) + '\\right)^{' + m + '}')) + (m < 0 ? 'El exponente negativo indica el recíproco.' : 'El denominador ' + n + ' es el <b>índice</b> de la raíz y el numerador ' + m + ' es la <b>potencia</b>.')]);
        if (rz !== null) {
          P.push(['Raíz exacta', M(radTex(n, b) + ' = ' + rz) + ' porque ' + M(rz + '^{' + n + '} = ' + b) + '.']);
          var val = Q.pow(Q.F(rz), m);
          P.push(['Potencia', MD((m < 0 ? '\\dfrac{1}{' + rz + '^{' + am + '}} = ' : rz + '^{' + m + '} = ') + X.C('sol', Q.tex(val)))]);
        } else {
          var s = simpRad(Math.pow(b, am), n);
          P.push(['Sin raíz exacta', b + ' no es potencia ' + n + '-ésima de un entero; se usa ' + M(b + '^{\\frac{' + am + '}{' + n + '}} = ' + radTex(n, b + '^{' + am + '}') + ' = ' + radTex(n, Math.pow(b, am))) + '.']);
          var t = s.m === 1 ? String(s.k) : (s.k === 1 ? '' : s.k) + radTex(n, s.m);
          P.push(['Simplificar el radical', 'Se sacan los factores que forman grupos de ' + n + ': ' + M(radTex(n, Math.pow(b, am)) + ' = ' + t) + (m < 0 ? ', y el resultado es ' + M('\\dfrac{1}{' + t + '}') : '') + ' ≈ ' + M(X.fmt(Math.pow(b, m / n), 4)) + '.']);
        }
        var S = simpRad(v.r, 2), fac = Object.keys(S.c).map(function (p) { return S.c[p] > 1 ? p + '^{' + S.c[p] + '}' : p; }).join('\\cdot ');
        P.push(['Factorización prima', 'Para simplificar ' + M('\\sqrt{' + v.r + '}') + ': ' + M(v.r + ' = ' + fac)]);
        P.push(['Raíz de un producto', 'Con ' + M('\\sqrt{ab}=\\sqrt{a}\\sqrt{b}') + ' (a, b ≥ 0) cada pareja de factores iguales sale de la raíz como un solo factor:' + MD('\\sqrt{' + v.r + '} = ' + X.C('sol', S.m === 1 ? String(S.k) : (S.k === 1 ? '' : S.k) + '\\sqrt{' + S.m + '}') + (S.m === 1 ? '' : '\\approx ' + X.fmt(Math.sqrt(v.r), 4)))]);
        return P;
      },
      dibujar: function (v, i, raiz) {
        var svg = $('svg.mx-fig', raiz), f = X.primeFactors(v.r), x = 20; X.clear(svg);
        el('text', { x: 10, y: 22, class: 'mx-lbl', fill: '#002663', text: 'Factores primos de ' + v.r + ' (las parejas salen de la raíz):' }, svg);
        var usados = {}, cnt = {}; f.forEach(function (p) { cnt[p] = (cnt[p] || 0) + 1; });
        f.forEach(function (p, k) {
          usados[p] = (usados[p] || 0) + 1; var par = usados[p] <= cnt[p] - (cnt[p] % 2), w = 16 + String(p).length * 9;
          el('rect', { x: x, y: 44, width: w, height: 36, rx: 8, fill: par ? '#E8F6EF' : '#FDECEC', stroke: par ? '#2E7D32' : '#C62828', 'stroke-width': 2, class: 'mx-in-ani', style: 'animation-delay:' + k * 0.06 + 's' }, svg);
          el('text', { x: x + w / 2, y: 68, 'text-anchor': 'middle', class: 'mx-lbl', fill: par ? '#2E7D32' : '#C62828', text: p }, svg);
          if (par && usados[p] % 2 === 0) el('path', { d: 'M' + (x - w / 2 - 6) + ',90 q' + (w / 2 + 6) + ',16 ' + (w + 12) + ',0', fill: 'none', stroke: '#2E7D32', 'stroke-width': 2 }, svg);
          x += w + 8; if (x > 600) x = 600;
        });
        var S = simpRad(v.r, 2);
        el('text', { x: 10, y: 130, class: 'mx-lbl', fill: '#880E4F', text: '√' + v.r + ' = ' + (S.m === 1 ? S.k : (S.k === 1 ? '' : S.k) + '√' + S.m) + '   (verde: en parejas; coral: se quedan dentro)' }, svg);
      }
    });
  }

  /* ---------- 4. Banco (de la plantilla, con la ley a la izquierda) ---------- */
  var T = [
    function () { var b = R.pick([2, 3, 4, 5, 10]), n = R.int(1, 3); return { t: b + '^{-' + n + '}', s: [['Exponente negativo', b + '^{-' + n + '} = \\dfrac{1}{' + b + '^{' + n + '}} = \\dfrac{1}{' + Math.pow(b, n) + '}']], v: Q.F(1, Math.pow(b, n)) }; },
    function () { var pq = R.pick([[2, 3], [3, 4], [1, 2], [2, 5], [3, 2]]), n = R.int(1, 3); return { t: '\\left(\\dfrac{' + pq[0] + '}{' + pq[1] + '}\\right)^{-' + n + '}', s: [['Recíproco', '\\left(\\dfrac{' + pq[0] + '}{' + pq[1] + '}\\right)^{-' + n + '} = \\left(\\dfrac{' + pq[1] + '}{' + pq[0] + '}\\right)^{' + n + '} = \\dfrac{' + Math.pow(pq[1], n) + '}{' + Math.pow(pq[0], n) + '}']], v: Q.F(Math.pow(pq[1], n), Math.pow(pq[0], n)) }; },
    function () { var c = R.pick([[8, 2, 3, 2], [27, 2, 3, 3], [16, 3, 4, 2], [32, 3, 5, 2], [125, 2, 3, 5], [4, 3, 2, 2], [9, 3, 2, 3], [64, 5, 6, 2], [81, 3, 4, 3]]); return { t: c[0] + '^{\\frac{' + c[1] + '}{' + c[2] + '}}', s: [['Exponente fraccionario', c[0] + '^{\\frac{' + c[1] + '}{' + c[2] + '}} = \\left(\\sqrt[' + c[2] + ']{' + c[0] + '}\\right)^{' + c[1] + '}'], ['Raíz exacta', '\\sqrt[' + c[2] + ']{' + c[0] + '} = ' + c[3] + '\\;\\text{porque}\\;' + c[3] + '^{' + c[2] + '} = ' + c[0]], ['Potencia', c[3] + '^{' + c[1] + '} = ' + Math.pow(c[3], c[1])]], v: Q.F(Math.pow(c[3], c[1])) }; },
    function () { var c = R.pick([[9, 2, 3], [16, 2, 4], [8, 3, 2], [27, 3, 3], [100, 2, 10]]); return { t: c[0] + '^{-\\frac{1}{' + c[1] + '}}', s: [['Recíproco y raíz', c[0] + '^{-\\frac{1}{' + c[1] + '}} = \\dfrac{1}{\\sqrt[' + c[1] + ']{' + c[0] + '}} = \\dfrac{1}{' + c[2] + '}']], v: Q.F(1, c[2]) }; },
    function () { var b = R.pick([2, 3]), m = R.int(2, 6), n = R.int(2, 5), p = R.int(1, m + n - 1), e = m + n - p; return { t: '\\dfrac{' + b + '^{' + m + '}\\cdot ' + b + '^{' + n + '}}{' + b + '^{' + p + '}}', s: [['Producto: se suman exponentes', b + '^{' + (m + n) + '}'], ['Cociente: se restan', b + '^{' + (m + n) + ' - ' + p + '} = ' + b + '^{' + e + '}'], ['Valor', b + '^{' + e + '} = ' + Math.pow(b, e)]], v: Q.F(Math.pow(b, e)) }; },
    function () { var c = R.pick([[2, 8], [3, 12], [5, 20], [2, 18], [3, 27]]); return { t: '\\sqrt{' + c[0] + '}\\cdot\\sqrt{' + c[1] + '}', s: [['Raíz de un producto', '\\sqrt{' + c[0] + '}\\cdot\\sqrt{' + c[1] + '} = \\sqrt{' + c[0] * c[1] + '} = ' + Math.sqrt(c[0] * c[1])]], v: Q.F(Math.sqrt(c[0] * c[1])) }; }];
  var gens = [
    function () { var P = R.pick(T)(); return { enun: 'Calcula el valor exacto de ' + M(P.t), campos: [{ et: 'Valor', v: P.v }], resp: P.s.map(function (s) { return [s[0], MD(s[1])]; }) }; },
    function () { var P = R.pick(T)(); return { enun: 'Calcula el valor exacto de ' + M(P.t), campos: [{ et: 'Valor', v: P.v }], resp: P.s.map(function (s) { return [s[0], MD(s[1])]; }) }; },
    function () { var N = R.pick([12, 18, 20, 27, 28, 32, 45, 48, 50, 63, 72, 75, 80, 98, 108, 200]), S = simpRad(N, 2);
      return { enun: 'Simplifica ' + M('\\sqrt{' + N + '}') + ' en la forma ' + M('k\\sqrt{m}') + '.', campos: [{ et: 'k', v: S.k }, { et: 'm', v: S.m }],
        resp: [['Factorización', M(N + ' = ' + X.pfTex(N))], ['Parejas fuera', MD('\\sqrt{' + N + '} = ' + X.C('sol', S.k + '\\sqrt{' + S.m + '}'))]] }; },
    function () { var n = R.pick([2, 4]), b = R.pick([2, 3, 5]), v1 = -Math.pow(b, n), v2 = Math.pow(b, n);
      return X.opcion('¿Cuánto vale ' + M('-' + b + '^{' + n + '}') + '?', M(String(v1)), [M(String(v1)), M(String(v2)), M(String(-b * n)), M(String(b * n))],
        [['Jerarquía', 'La potencia se calcula antes que el signo menos: ' + M('-' + b + '^{' + n + '} = -(' + b + '^{' + n + '}) = ' + v1) + '.'], ['Comparación', M('(-' + b + ')^{' + n + '} = ' + v2) + ' sí incluye el signo en la base.']]); },
    function () { var a = R.pick([2, 3, 5]), m = R.int(2, 4), n = R.int(2, 3);
      return { enun: 'Escribe como una sola potencia de ' + a + ' y da el exponente: ' + M('\\left(' + a + '^{' + m + '}\\right)^{' + n + '}\\cdot ' + a + '^{-' + (m) + '}'), campos: [{ et: 'Exponente', v: m * n - m }],
        resp: [['Potencia de potencia', M('\\left(' + a + '^{' + m + '}\\right)^{' + n + '} = ' + a + '^{' + m * n + '}')], ['Producto de igual base', M(a + '^{' + m * n + '}\\cdot ' + a + '^{-' + m + '} = ' + a + '^{' + (m * n - m) + '}')]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labEscalera, ejLeyes, ejRad, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  });
})();
