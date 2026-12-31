/* Est I · Anexo A.1 «Axioma y dogma» (EST1-AX01).
   Axioma de Kolmogorov P(Ω) = 1, hoja que se corta en pedazos y carrera de tres caballos
   (con una figura pequeña de los tres caballos en el enunciado: cada caballo pasa a su probabilidad, 2026-12-28).
   Los valores se verificaron con código (PHP) para las 9 combinaciones de razones 2–4 antes de publicarse. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var RM = function () { return matchMedia('(prefers-reduced-motion: reduce)').matches; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function tex(s, blk) { try { return window.katex ? katex.renderToString(s, { throwOnError: false, displayMode: !!blk }) : esc(s); } catch (e) { return esc(s); } }
  function texAll(r) { $$('[data-tex]', r).forEach(function (e) { e.innerHTML = tex(e.getAttribute('data-tex'), e.hasAttribute('data-blk')); }); }
  function T(s) { return '<span data-tex="' + esc(s) + '"></span>'; }
  function TB(s) { return '<div data-tex="' + esc(s) + '" data-blk></div>'; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }

  /* colores fijos por evento (los mismos de axioma.css) */
  var COL = { A: '#1c7ed6', B: '#2f9e44', C: '#7048e8', R: '#e03131' };
  var SOFT = { A: '#a5d0f5', B: '#a9dfb6', C: '#cdbff6' };
  function c(k, s) { return '\\textcolor{' + COL[k] + '}{' + s + '}'; }
  function P(k) { return c(k, 'P(' + k + ')'); }
  var VEZ = { 2: 'el doble', 3: 'el triple', 4: 'el cuádruple' };

  /* fracciones y decimales */
  function decExacto(n, d) { var g = gcd(n, d); d /= g; var k = 0; while (d % 2 === 0) { d /= 2; k++; } var j = 0; while (d % 5 === 0) { d /= 5; j++; } return d === 1 ? Math.max(k, j) : Infinity; }
  function decTxt(n, d) { var L = decExacto(n, d), v = n / d; return L === Infinity ? { s: (Math.round(v * 1000) / 1000).toString(), ap: true } : { s: (+v.toFixed(L)).toString(), ap: false }; }
  function frac(n, d) { return d === 1 ? String(n) : '\\frac{' + n + '}{' + d + '}'; }
  /* \frac{n}{d} = simplificada = decimal (o ≈ decimal) */
  function cadena(n, d) { var g = gcd(n, d), o = frac(n, d); if (g > 1) o += '=' + frac(n / g, d / g); var D = decTxt(n, d); if (d / g !== 1) o += (D.ap ? '\\approx ' : '=') + D.s; return o; }
  function simp(n, d) { var g = gcd(n, d); return frac(n / g, d / g); }

  function valores(m, n) { var N = m * n + n + 1; return { m: m, n: n, N: N, A: m * n, B: n, C: 1, BuC: n + 1, noB: N - n }; }

  /* ---------- desarrollo algebraico completo (13 pasos + 3 incisos) ---------- */
  function desarrollo(m, n) {
    var V = valores(m, n), N = V.N, mn = m * n, L = [];
    function add(k, t, b) { L.push({ k: k, t: t, b: b }); }
    add('d', 'Identifica los eventos', 'Sean ' + T(c('A', 'A')) + ' = «gana el caballo A», ' + T(c('B', 'B')) + ' = «gana el caballo B» y ' + T(c('C', 'C')) + ' = «gana el caballo C». El espacio muestral es ' + T('\\Omega=\\{' + c('A', 'A') + ',' + c('B', 'B') + ',' + c('C', 'C') + '\\}') + '.');
    add('d', 'No hay empates', 'Con el <i>photo finish</i> no puede haber empate: los eventos son <b>mutuamente excluyentes</b> (no ocurren dos a la vez) y uno de los tres ocurre seguro:' + TB(c('A', 'A') + '\\cup ' + c('B', 'B') + '\\cup ' + c('C', 'C') + '=\\Omega'));
    add('d', 'Elige la incógnita', 'Se toma como incógnita la probabilidad del caballo <b>menos favorecido</b>, C:' + TB(P('C') + '=p'));
    add('c', 'Plantea P(B) a partir de P(C)', 'B tiene <b>' + VEZ[n] + '</b> de probabilidad que C:' + TB(P('B') + '=' + n + '\\cdot ' + P('C')) + 'Se sustituye ' + T(P('C') + '=p') + ':' + TB(P('B') + '=' + n + '\\cdot p=' + c('B', n + 'p')));
    add('c', 'Plantea P(A) a partir de P(B)', 'A tiene <b>' + VEZ[m] + '</b> de probabilidad que B:' + TB(P('A') + '=' + m + '\\cdot ' + P('B')) + 'Se sustituye ' + T(P('B') + '=' + n + 'p') + ':' + TB(P('A') + '=' + m + '\\cdot(' + n + 'p)=' + c('A', mn + 'p')));
    add('f', 'Axioma de Kolmogorov', 'El espacio muestral completo vale 1 (axioma 2) y, como los eventos son excluyentes, su probabilidad es la suma (axioma 3):' + TB('P(\\Omega)=1') + TB('P(\\Omega)=' + P('A') + '+' + P('B') + '+' + P('C')));
    add('c', 'Sustituye cada probabilidad', 'Se iguala la suma a 1 y se sustituye cada evento:' + TB(c('A', mn + 'p') + '+' + c('B', n + 'p') + '+' + c('C', 'p') + '=1'));
    add('c', 'Suma los términos semejantes', 'Los tres términos tienen la misma letra ' + T('p') + '; se suman sus coeficientes:' + TB('(' + c('A', mn) + '+' + c('B', n) + '+' + c('C', '1') + ')\\,p=' + N + 'p=1'));
    add('c', 'Despeja p', 'Se dividen los dos lados entre ' + N + ':' + TB('\\frac{' + N + 'p}{' + N + '}=\\frac{1}{' + N + '}\\quad\\Rightarrow\\quad p=' + cadena(1, N)));
    add('c', 'Valor de P(C)', 'Se parte de ' + T(P('C') + '=p') + ' y se sustituye ' + T('p=' + frac(1, N)) + ':' + TB(P('C') + '=' + c('C', cadena(1, N))));
    add('c', 'Valor de P(B) a partir de P(C)', 'Se parte de ' + T(P('B') + '=' + n + '\\cdot ' + P('C')) + ' y se sustituye ' + T(P('C') + '=' + frac(1, N)) + ':' + TB(P('B') + '=' + n + '\\cdot\\left(' + frac(1, N) + '\\right)=' + c('B', cadena(n, N))));
    add('c', 'Valor de P(A) a partir de P(B)', 'Se parte de ' + T(P('A') + '=' + m + '\\cdot ' + P('B')) + ' y se sustituye ' + T(P('B') + '=' + frac(n, N)) + ':' + TB(P('A') + '=' + m + '\\cdot\\left(' + frac(n, N) + '\\right)=' + c('A', cadena(mn, N))));
    add('v', 'Comprobación con el axioma', 'La suma de las tres probabilidades debe dar 1:' + TB(P('A') + '+' + P('B') + '+' + P('C') + '=' + c('A', frac(mn, N)) + '+' + c('B', frac(n, N)) + '+' + c('C', frac(1, N)) + '=\\frac{' + N + '}{' + N + '}=1\\ \\checkmark'));
    add('r', 'Inciso 1 · gane A, gane B, gane C', TB(P('A') + '=' + c('R', cadena(mn, N)) + ',\\qquad ' + P('B') + '=' + c('R', cadena(n, N)) + ',\\qquad ' + P('C') + '=' + c('R', cadena(1, N))));
    add('r', 'Inciso 2 · gane B o gane C', 'B y C son excluyentes, así que se suman (axioma 3):' + TB('P(' + c('B', 'B') + '\\cup ' + c('C', 'C') + ')=' + P('B') + '+' + P('C') + '=' + frac(n, N) + '+' + frac(1, N) + '=' + c('R', cadena(n + 1, N))));
    add('r', 'Inciso 3 · no gane B', 'B y su complemento juntos forman Ω, así que ' + T('P(B)+P(B^{c})=1') + ':' + TB('P(' + c('B', 'B') + '^{c})=1-' + P('B') + '=1-' + frac(n, N) + '=' + c('R', cadena(N - n, N))) + 'Comprobación: «no gana B» es «gana A o gana C»: ' + T('P(' + c('A', 'A') + '\\cup ' + c('C', 'C') + ')=' + frac(mn, N) + '+' + frac(1, N) + '=' + simp(N - n, N)) + ' ✓');
    return L;
  }
  function pintaPasos(ol, L, k) {
    ol.innerHTML = L.slice(0, k).map(function (s, i) { return '<li data-k="' + s.k + '"><div class="h"><b>' + (i < 13 ? 'Paso ' + (i + 1) : 'Respuesta') + '</b>' + esc(s.t) + '</div><div class="b">' + s.b + '</div></li>'; }).join('');
    texAll(ol);
  }

  /* ---------- la hoja: Ω = 1 cortada en N pedazos ---------- */
  function hoja(raiz, m, n) {
    var V = valores(m, n), N = V.N, mn = m * n, W = 720, x0 = 60, w = 600 / N, y = 64, h = 140, gap = 34;
    function ev(i) { return i < mn ? 'A' : (i < mn + n ? 'B' : 'C'); }
    var o = '<svg class="anx-svg" viewBox="0 0 ' + W + ' 290" role="img" aria-label="Hoja que representa el espacio muestral: vale 1 y se corta en ' + N + ' pedazos; ' + mn + ' para A, ' + n + ' para B y 1 para C">';
    for (var i = 0; i < N; i++) o += '<rect class="hj-pz" data-i="' + i + '" data-e="' + ev(i) + '" x="' + (x0 + i * w).toFixed(2) + '" y="' + y + '" width="' + w.toFixed(2) + '" height="' + h + '" fill="#fff" stroke="#94a3b8" stroke-width="1"/>';
    o += '<rect class="hj-borde" x="' + x0 + '" y="' + y + '" width="600" height="' + h + '" fill="none" stroke="#0f172a" stroke-width="2.4" rx="3"/>';
    for (i = 1; i < N; i++) o += '<line class="hj-cut" x1="' + (x0 + i * w).toFixed(2) + '" y1="' + (y - 8) + '" x2="' + (x0 + i * w).toFixed(2) + '" y2="' + (y + h + 8) + '" opacity="0"/>';
    o += '<text class="hj-lbl t-lg" data-l="omega" x="360" y="' + (y + h / 2 + 7) + '" text-anchor="middle">Ω = 1</text>';
    o += '<text class="hj-lbl t-md hj-top" data-l="top" x="360" y="38" text-anchor="middle"></text>';
    var cx = { A: x0 + (mn * w) / 2 - gap, B: x0 + (mn + n / 2) * w, C: x0 + (mn + n + .5) * w + gap }, tx = { A: mn + 'p', B: n + 'p', C: 'p' };
    ['A', 'B', 'C'].forEach(function (k) { o += '<text class="hj-lbl" data-l="' + k + '" x="' + cx[k].toFixed(1) + '" y="' + (y + h + 34) + '" text-anchor="middle" fill="' + COL[k] + '" font-size="22" opacity="0">' + k + ': ' + tx[k] + '</text>'; });
    o += '<text class="hj-lbl t-md hj-fin" data-l="fin" x="360" y="' + (y + h + 62) + '" text-anchor="middle" opacity="0" fill="#e03131">' + mn + 'p + ' + n + 'p + p = ' + N + 'p = 1  ⇒  p = 1/' + N + '</text></svg>';
    raiz.innerHTML = o;
    var svg = $('svg', raiz), Z = $$('.hj-pz', svg), cuts = $$('.hj-cut', svg);
    function lbl(k) { return $('[data-l="' + k + '"]', svg); }
    function fase(f) {
      lbl('omega').setAttribute('opacity', f === 0 || f === 6 ? 1 : 0);
      $('.hj-borde', svg).setAttribute('opacity', f === 0 || f === 6 ? 1 : 0);
      cuts.forEach(function (l) { l.setAttribute('opacity', f >= 1 && f <= 4 ? 1 : 0); });
      var top = ['El espacio muestral completo', 'Se corta en ' + N + ' pedazos iguales: cada uno vale p', 'C se queda con 1 pedazo', 'B: ' + VEZ[n] + ' que C → ' + n + ' pedazos', 'A: ' + VEZ[m] + ' que B → ' + m + ' × ' + n + ' = ' + mn + ' pedazos', 'Tres montones: no sobra ni falta ningún pedazo', 'Se rearma la hoja completa'][f];
      lbl('top').textContent = top;
      Z.forEach(function (r) {
        var i = +r.dataset.i, e = r.dataset.e, pint = (e === 'C' && f >= 2) || (e === 'B' && f >= 3) || (e === 'A' && f >= 4);
        r.setAttribute('fill', pint ? SOFT[e] : '#fff'); r.setAttribute('stroke', pint ? COL[e] : (f === 0 ? 'none' : '#94a3b8'));
        var dx = 0; if (f >= 1 && f <= 4) dx = (i - (N - 1) / 2) * 3; if (f === 5) dx = e === 'A' ? -gap : (e === 'C' ? gap : 0);
        r.style.transform = 'translate(' + dx + 'px,' + (f === 5 ? 6 : 0) + 'px)';
      });
      ['A', 'B', 'C'].forEach(function (k) { lbl(k).setAttribute('opacity', f >= 5 ? 1 : 0); });
      lbl('fin').setAttribute('opacity', f === 6 ? 1 : 0);
    }
    fase(0); return { fase: fase, N: N };
  }
  function textoHoja(m, n) {
    var N = m * n + n + 1, mn = m * n;
    return [
      'La hoja completa es el espacio muestral ' + T('\\Omega') + ' y vale 1: ' + T('P(\\Omega)=1') + '.',
      'Se corta en <b>' + N + ' pedazos iguales</b>. Todavía no sabemos cuánto vale cada uno; lo llamamos ' + T('p') + '.',
      'C, el menos favorecido, se queda con <b>1</b> pedazo: ' + T(P('C') + '=p') + '.',
      'B tiene ' + VEZ[n] + ' que C: se queda con <b>' + n + '</b> pedazos, ' + T(P('B') + '=' + n + 'p') + '.',
      'A tiene ' + VEZ[m] + ' que B: ' + m + ' × ' + n + ' = <b>' + mn + '</b> pedazos, ' + T(P('A') + '=' + mn + 'p') + '.',
      'Se separan tres montones: ' + T(c('A', mn + 'p')) + ', ' + T(c('B', n + 'p')) + ' y ' + T(c('C', 'p')) + '. Entre los tres están todos los pedazos.',
      'Al juntar los montones se rearma la hoja entera (axioma 2): ' + T(c('A', mn + 'p') + '+' + c('B', n + 'p') + '+' + c('C', 'p') + '=' + N + 'p=1') + ', así que cada pedazo vale ' + T(c('R', 'p=' + frac(1, N))) + '.'
    ];
  }
  /* reproductor de pasos (mismo formato que los anexos de Est II) */
  function pasos(raiz, L, pinta) {
    var k = -1, box = document.createElement('div');
    box.innerHTML = '<div class="anx-pasos"><button type="button" class="anx-btn anx-btn--p" data-p="sig"><i class="bi bi-skip-forward-fill me-1" aria-hidden="true"></i>Siguiente paso</button><button type="button" class="anx-btn" data-p="todo"><i class="bi bi-list-check me-1" aria-hidden="true"></i>Mostrar todo</button><button type="button" class="anx-btn" data-p="rei"><i class="bi bi-arrow-counterclockwise me-1" aria-hidden="true"></i>Reiniciar</button><span class="cnt" aria-live="polite"></span></div><div class="anx-paso-t" aria-live="polite"></div>';
    raiz.appendChild(box);
    function ir(i) { k = i; pinta(k); $('.cnt', box).textContent = k < 0 ? 'Listo para comenzar' : 'Paso ' + (k + 1) + ' de ' + L.length; $('.anx-paso-t', box).innerHTML = k < 0 ? 'Presiona «Siguiente paso».' : '<b class="k">' + (k + 1) + '</b>' + L[k]; texAll($('.anx-paso-t', box)); $('[data-p="sig"]', box).disabled = k >= L.length - 1; }
    box.addEventListener('click', function (e) { var b = e.target.closest('[data-p]'); if (!b) return; var p = b.dataset.p; if (p === 'sig') ir(Math.min(L.length - 1, k + 1)); else if (p === 'todo') ir(L.length - 1); else ir(-1); });
    ir(-1); return { ir: ir };
  }
  function hojaCompleta(raiz, m, n) {
    raiz.innerHTML = '<div class="hj-fig"></div>';
    var H = hoja($('.hj-fig', raiz), m, n);
    pasos(raiz, textoHoja(m, n), function (k) { H.fase(Math.max(0, k)); });
    return H;
  }
  /* ---------- figura pequeña de la carrera: cada caballo pasa a su probabilidad (abstracción) ----------
     Solo repite lo que dice el enunciado: P(A) = m·P(B) y P(B) = n·P(C); no adelanta valores. Dibujo original y simplificado. */
  var TXT = { A: '#186BB6', B: '#247834', C: '#7048e8' };
  function caballo(x, y, k) {
    var f = COL[k];
    return '<g transform="translate(' + x + ' ' + y + ')">' +
      '<path d="M-12 12h9M-16 19h11M-10 26h7" stroke="#cbd5e1" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M16 13Q7 10 2 21Q8 17 16 18Z" fill="' + f + '"/>' +
      '<ellipse cx="30" cy="16" rx="15" ry="6.5" fill="' + f + '"/>' +
      '<path d="M38 12L45 1L51 3L45 18Z" fill="' + f + '"/>' +
      '<path d="M44 0Q52 1 60 6Q62 9 59 10L50 8Z" fill="' + f + '"/><path d="M46 1L47 -4L49 1Z" fill="' + f + '"/>' +
      '<path d="M40 12L45 2" stroke="#1e293b" stroke-opacity=".35" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M40 20L46 28L48 36M37 21L41 30L39 38M21 20L14 28L8 31M24 21L20 30L16 38" fill="none" stroke="' + f + '" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="53" cy="4" r="1.1" fill="#fff"/></g>';
  }
  var nFig = 0;
  function figCarrera(m, n) {
    var id = 'cb-meta' + (++nFig), o = '<svg class="cb-fig" viewBox="0 0 400 156" role="img" aria-label="Tres caballos en sus carriles: A azul, B verde y C violeta. Cada caballo se representa con su probabilidad: P(A) es ' + VEZ[m] + ' de P(B) y P(B) es ' + VEZ[n] + ' de P(C).">';
    o += '<rect x="196" y="4" width="8" height="148" fill="url(#' + id + ')"/><defs><pattern id="' + id + '" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#334155"/><rect x="4" y="4" width="4" height="4" fill="#334155"/></pattern></defs>';
    ['A', 'B', 'C'].forEach(function (k, i) {
      var t = 6 + i * 48, cy = t + 24;
      if (i) o += '<line x1="4" y1="' + t + '" x2="200" y2="' + t + '" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="6 5"/>';
      o += '<circle cx="18" cy="' + cy + '" r="13" fill="' + COL[k] + '"/><text x="18" y="' + (cy + 5) + '" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">' + k + '</text>';
      o += caballo(52 + i * 6, t + 5, k);
      o += '<text x="124" y="' + (cy + 6) + '" font-size="17" font-weight="800" fill="' + TXT[k] + '">P(' + k + ')</text>';
    });
    /* flechas de la razón: de C a B (× n) y de B a A (× m) */
    function flecha(y1, y2, txt, k) {
      return '<path d="M214 ' + y1 + 'C246 ' + y1 + ' 246 ' + y2 + ' 218 ' + y2 + '" fill="none" stroke="' + COL[k] + '" stroke-width="2.4"/><path d="M218 ' + (y2 - 6) + 'L210 ' + y2 + 'L218 ' + (y2 + 6) + 'Z" fill="' + COL[k] + '"/>' +
        '<text x="250" y="' + ((y1 + y2) / 2 + 6) + '" font-size="16" font-weight="800" fill="' + TXT[k] + '">' + txt + '</text>';
    }
    o += flecha(126, 80, 'P(B) = ' + n + ' · P(C)', 'B') + flecha(76, 30, 'P(A) = ' + m + ' · P(B)', 'A');
    return o + '</svg>';
  }
  function enunciado(m, n) {
    return '<b>Problema.</b> Tres caballos, <span class="ax-A">A</span>, <span class="ax-B">B</span> y <span class="ax-C">C</span>, intervienen en una carrera. <span class="ax-A">A</span> tiene <b>' + VEZ[m] + '</b> de probabilidad de ganar que <span class="ax-B">B</span>, y <span class="ax-B">B</span> <b>' + VEZ[n] + '</b> que <span class="ax-C">C</span>. No hay empates (<i>photo finish</i>). Calcula la probabilidad de que:<ol><li>gane A, gane B, gane C;</li><li>gane B o gane C;</li><li>no gane B.</li></ol>' + figCarrera(m, n);
  }

  /* ---------- lectura de respuestas (fracción o decimal) ---------- */
  function lee(s) {
    s = String(s || '').trim().replace(/\s+/g, '').replace(',', '.'); if (!s) return null;
    var f = s.match(/^(-?\d+)\/(\d+)$/); if (f) { return +f[2] ? { fr: [+f[1], +f[2]] } : null; }
    if (/^-?(\d+\.?\d*|\.\d+)$/.test(s)) { var d = (s.split('.')[1] || '').length; return { dec: +s, d: d }; }
    return null;
  }
  function correcto(x, n, d) {
    if (!x) return false;
    if (x.fr) return x.fr[0] * d === n * x.fr[1];
    var L = decExacto(n, d), need = Math.min(2, L);
    return x.d >= need && Math.abs(x.dec - n / d) <= 0.5 * Math.pow(10, -x.d) + 1e-9;
  }

  /* ---------- cuestionario: ¿axioma o dogma? ---------- */
  var QZ = [
    ['«La probabilidad del espacio muestral completo es 1.» Se acepta como punto de partida y de ahí se demuestran las demás reglas.', 'Axioma', 'Es el axioma 2 de Kolmogorov: es la base de la teoría y todo lo demás se deduce de él.'],
    ['«Es verdad porque lo dijo una persona importante, y no se discute.»', 'Dogma', 'Se acepta por autoridad y no se permite revisarlo.'],
    ['«Ninguna probabilidad es negativa.» Si se cambiara, la teoría sería otra.', 'Axioma', 'Es el axioma 1; se elige porque es útil y coherente con los otros.'],
    ['«Por dos puntos distintos pasa una sola recta.» Euclides lo tomó como base de su geometría.', 'Axioma', 'Es un postulado (axioma) de la geometría de Euclides.'],
    ['«Quien dude de esta regla está equivocado; no hace falta revisarla.»', 'Dogma', 'Prohibir la revisión es lo que distingue al dogma.'],
    ['«Si dos eventos no pueden ocurrir a la vez, la probabilidad de que ocurra uno u otro es la suma.»', 'Axioma', 'Es el axioma 3 de Kolmogorov (aditividad).']
  ];
  function quiz(raiz) {
    var ops = ['Axioma', 'Dogma'];
    raiz.innerHTML = QZ.map(function (it, i) { return '<div class="anx-q" data-i="' + i + '"><p>' + it[0] + '</p><div class="anx-chips" role="group" aria-label="Respuesta">' + ops.map(function (o) { return '<button type="button" data-v="' + o + '">' + o + '</button>'; }).join('') + '</div><p class="r" aria-live="polite"></p></div>'; }).join('');
    raiz.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-v]'); if (!b) return; var q = b.closest('.anx-q'), it = QZ[+q.dataset.i], ok = b.dataset.v === it[1];
      $$('button', q).forEach(function (x) { x.classList.toggle('on', x === b); x.style.setProperty('--c', ok ? '#2f9e44' : '#e03131'); }); q.classList.toggle('ok', ok); q.classList.toggle('no', !ok);
      $('.r', q).innerHTML = (ok ? '✓ Correcto. ' : '✗ Es <b>' + it[1] + '</b>. ') + it[2];
    });
  }

  /* ---------- barra de secciones ---------- */
  function nav() {
    var nv = $('#sec-nav'), S = $$('section.sec'); if (!nv) return;
    S.forEach(function (s, i) { var b = $('.num', s); if (b) b.textContent = i + 1; });
    nv.innerHTML = S.map(function (s, i) { return '<a href="#' + s.id + '">' + (i + 1) + ' ' + esc(s.dataset.s || '') + '</a>'; }).join('');
    function spy() { var y = scrollY + 190, k = 0; S.forEach(function (s, i) { if (s.offsetTop <= y) k = i; }); $$('a', nv).forEach(function (a, i) { a.classList.toggle('active', i === k); }); }
    addEventListener('scroll', spy, { passive: true }); spy();
    var tt = $('#to-top'); if (tt) tt.addEventListener('click', function () { scrollTo({ top: 0, behavior: RM() ? 'auto' : 'smooth' }); });
  }

  function iniciar() {
    texAll(document); nav(); quiz($('#ax-quiz'));
    /* 3 · la hoja (2 y 3) */
    hojaCompleta($('#hj-pasos'), 2, 3); $('#hj-fig').remove();
    /* 4 · carrera */
    $('#cb-enun').innerHTML = enunciado(2, 3);
    var LC = desarrollo(2, 3), kc = 0, ol = $('#cb-steps'), ctl = $('#cb-ctl');
    function irC(k) { kc = k; pintaPasos(ol, LC, k); $('.cnt', ctl).textContent = k ? (k <= 13 ? 'Paso ' + k + ' de 13' : 'Paso 13 de 13 · inciso ' + (k - 13) + ' de 3') : 'Listo para comenzar'; $('[data-p="sig"]', ctl).disabled = k >= LC.length; }
    ctl.addEventListener('click', function (e) { var b = e.target.closest('[data-p]'); if (!b) return; var p = b.dataset.p; irC(p === 'sig' ? Math.min(LC.length, kc + 1) : p === 'todo' ? LC.length : 0); });
    irC(0);
    /* 5 · prueba tú */
    var CAMPOS = [['A', 'P(A)', 'A'], ['B', 'P(B)', 'B'], ['C', 'P(C)', 'C'], ['BuC', 'P(B ∪ C)', 'B'], ['noB', 'P(Bᶜ) · no gane B', 'B']];
    function m() { return +$('#pt-m').value; } function n() { return +$('#pt-n').value; }
    function nuevo() {
      $('#pt-enun').innerHTML = enunciado(m(), n());
      $('#pt-fill').innerHTML = CAMPOS.map(function (f) { return '<label><span class="ax-' + f[2] + '">' + f[1] + '</span><input type="text" inputmode="decimal" autocomplete="off" data-c="' + f[0] + '" aria-label="' + esc(f[1]) + '" placeholder="fracción o decimal"></label>'; }).join('');
      $('#pt-fb').textContent = ''; $('#pt-hoja').innerHTML = ''; var s = $('#pt-steps'); s.hidden = true; s.innerHTML = '';
    }
    function comprueba() {
      var V = valores(m(), n()), ok = 0, vac = 0;
      $$('#pt-fill input').forEach(function (inp) { var x = lee(inp.value); inp.classList.remove('bien', 'mal'); if (!inp.value.trim()) { vac++; return; } var b = correcto(x, V[inp.dataset.c], V.N); inp.classList.add(b ? 'bien' : 'mal'); if (b) ok++; });
      var fb = $('#pt-fb');
      fb.innerHTML = ok === CAMPOS.length ? '<span class="anx-res">¡Excelente! Las cinco probabilidades son correctas.</span>' : (vac === CAMPOS.length ? 'Escribe tus respuestas primero.' : 'Llevas <b>' + ok + ' de ' + CAMPOS.length + '</b> correctas. Revisa las casillas en rojo; recuerda que la suma de P(A), P(B) y P(C) debe dar 1.');
      return ok;
    }
    function solucion() { var s = $('#pt-steps'); hojaCompleta($('#pt-hoja'), m(), n()); s.hidden = false; pintaPasos(s, desarrollo(m(), n()), 16); }
    $('#pt-m').addEventListener('change', nuevo); $('#pt-n').addEventListener('change', nuevo);
    $('#pt-azar').addEventListener('click', function () { var a, b; do { a = 2 + Math.floor(Math.random() * 3); b = 2 + Math.floor(Math.random() * 3); } while (a === m() && b === n()); $('#pt-m').value = a; $('#pt-n').value = b; nuevo(); });
    $('#pt-ok').addEventListener('click', comprueba); $('#pt-sol').addEventListener('click', solucion); $('#pt-rei').addEventListener('click', nuevo);
    nuevo();
    window.AXD_TEST = { desarrollo: desarrollo, valores: valores, lee: lee, correcto: correcto, comprueba: comprueba, solucion: solucion, irC: irC };
  }
  document.addEventListener('DOMContentLoaded', function () { try { iniciar(); } catch (e) { if (window.console) console.error(e); } });
})();
