/* Est II 1.2 · Apéndice «Triángulo de Pascal y combinaciones» (checklist.json, verificación 94).
   1) Construcción número por número (Siguiente / Reproducir / Completar / Reiniciar).
   2) Al tocar una casilla: C(n, k) = n!/(k!(n − k)!) y los caminos que llegan a ella, dibujados sobre el triángulo
      (bajar a la izquierda = fracaso F, a la derecha = éxito É): hay exactamente C(n, k) caminos.
   3) Hoja binomial: cada camino con x éxitos vale p^x q^(n−x); renglón n = coeficientes de (q + p)^n; FDP que suma 1.
   Colores de la REGLA «Fórmula anatómica» (punto 93): x naranja, n azul, p verde, q violeta, C recuadrado, resultado rojo.
   Filas, combinaciones y sumas verificadas con PHP (renglones 0–7; p = 1/2, 1/3, 1/4, 2/5). */
(function () {
  'use strict';
  function init() {
    var raiz = document.getElementById('px'); if (!raiz || !window.katex) return;
    var $ = function (s) { return raiz.querySelector(s); }, $$ = function (s) { return [].slice.call(raiz.querySelectorAll(s)); };
    var RM = function () { return matchMedia('(prefers-reduced-motion: reduce)').matches; };
    var K = function (s, b) { try { return katex.renderToString(s, { throwOnError: false, displayMode: !!b, strict: 'ignore', trust: function (c) { return c.command === '\\htmlClass'; } }); } catch (e) { return s; } };
    var H = function (k, t) { return '\\htmlClass{an-' + k + ' an-on}{' + t + '}'; };
    var N = 7, W = 560, ROW = 46, DX = 62;
    var comb = function (n, k) { var r = 1; for (var i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
    var fact = function (n) { var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; };
    var gcd = function (a, b) { while (b) { var t = b; b = a % b; a = t; } return a; };
    var X = function (r, c) { return W / 2 + (c - r / 2) * DX; }, Y = function (r) { return 26 + r * ROW; };
    var S = []; for (var r = 0; r <= N; r++) for (var c = 0; c <= r; c++) S.push([r, c]);
    var hecho = -1, sel = [4, 2], camino = 0, tPlay = null, tCam = null;
    var idx = function (r, c) { return r * (r + 1) / 2 + c; };

    /* ---------- caminos de (0,0) a (n,k): secuencias de É/F con k éxitos ---------- */
    function caminos(n, k) { var L = []; (function rec(s, e) { if (s.length === n) { if (e === k) L.push(s); return; } if (e < k) rec(s + 'É', e + 1); if (s.length - e < n - k) rec(s + 'F', e); })('', 0); return L; }

    function dibuja(anima) {
      var chico = matchMedia('(max-width: 575.98px)').matches, o = '<svg class="px-svg" viewBox="' + (chico ? '36 0 488 ' : '0 0 ' + W + ' ') + (Y(N) + 30) + '" role="img" aria-label="Triángulo de Pascal construido hasta el paso ' + (hecho + 1) + ' de ' + S.length + '"><defs><marker id="px-fl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#e8590c"/></marker></defs>';
      /* aristas de la rejilla */
      for (var r = 0; r < N; r++) for (var c = 0; c <= r; c++) o += '<line class="px-ar" x1="' + X(r, c) + '" y1="' + Y(r) + '" x2="' + X(r + 1, c) + '" y2="' + Y(r + 1) + '"/><line class="px-ar" x1="' + X(r, c) + '" y1="' + Y(r) + '" x2="' + X(r + 1, c + 1) + '" y2="' + Y(r + 1) + '"/>';
      /* camino resaltado hacia la casilla elegida */
      var Ls = caminos(sel[0], sel[1]), cam = Ls[camino % Math.max(Ls.length, 1)] || '';
      if (cam !== undefined) { var rr = 0, cc = 0, d = 'M' + X(0, 0) + ' ' + Y(0); for (var i = 0; i < cam.length; i++) { rr++; if (cam[i] === 'É') cc++; d += ' L' + X(rr, cc) + ' ' + Y(rr); } if (cam.length) o += '<path class="px-cam" d="' + d + '"/>'; }
      /* pasos de construcción: padres del número actual */
      var cur = hecho >= 0 ? S[hecho] : null;
      if (cur && cur[1] > 0 && cur[1] < cur[0]) [[cur[0] - 1, cur[1] - 1], [cur[0] - 1, cur[1]]].forEach(function (p) { o += '<line class="px-pa" x1="' + X(p[0], p[1]) + '" y1="' + (Y(p[0]) + 15) + '" x2="' + X(cur[0], cur[1]) + '" y2="' + (Y(cur[0]) - 17) + '" marker-end="url(#px-fl)"/>'; });
      S.forEach(function (s, i) {
        var r = s[0], c = s[1], v = comb(r, c), on = i <= hecho, es = sel[0] === r && sel[1] === c, act = i === hecho, pad = cur && cur[1] > 0 && cur[1] < cur[0] && r === cur[0] - 1 && (c === cur[1] - 1 || c === cur[1]);
        o += '<g class="px-n' + (on ? ' on' : '') + (es ? ' sel' : '') + (act ? ' act' : '') + (pad ? ' pad' : '') + (act && anima ? ' nace' : '') + '" data-r="' + r + '" data-c="' + c + '" tabindex="0" role="button" aria-label="Renglón ' + r + ', posición ' + c + (on ? ': ' + v : ': aún sin calcular') + '"><circle cx="' + X(r, c) + '" cy="' + Y(r) + '" r="17"/><text x="' + X(r, c) + '" y="' + (Y(r) + 5) + '" text-anchor="middle">' + (on ? v : '') + '</text></g>';
      });
      for (r = 0; r <= N; r++) o += '<text class="px-rl" x="8" y="' + (Y(r) + 4) + '">n = ' + r + '</text>';
      $('#px-fig').innerHTML = o + '</svg>';
      /* explicación del paso */
      var t;
      if (!cur) t = 'Empieza con un 1 arriba (renglón n = 0). Cada número nuevo se obtiene <b>sumando los dos que tiene encima</b>; donde solo hay uno, en los extremos, vale 1.';
      else if (cur[1] === 0 || cur[1] === cur[0]) t = '<b>Renglón ' + cur[0] + ', posición ' + cur[1] + ':</b> es un extremo, así que vale <b>1</b> (solo hay un camino: ' + (cur[1] === 0 ? 'puros fracasos' : 'puros éxitos') + ').';
      else { var a = comb(cur[0] - 1, cur[1] - 1), b = comb(cur[0] - 1, cur[1]); t = '<b>Renglón ' + cur[0] + ', posición ' + cur[1] + ':</b> ' + K(a + '+' + b + '=' + (a + b)) + '. En combinaciones: ' + K('\\tbinom{' + (cur[0] - 1) + '}{' + (cur[1] - 1) + '}+\\tbinom{' + (cur[0] - 1) + '}{' + cur[1] + '}=\\tbinom{' + cur[0] + '}{' + cur[1] + '}') + '.'; }
      $('#px-txt').innerHTML = t;
      $('#px-cnt').textContent = 'Número ' + Math.max(0, hecho + 1) + ' de ' + S.length;
      $('#px-sig').disabled = hecho >= S.length - 1;
    }

    /* ---------- detalle de la casilla elegida ---------- */
    function detalle() {
      var n = sel[0], k = sel[1], v = comb(n, k), Ls = caminos(n, k);
      var f = H('C', '\\boxed{\\dbinom{' + H('n', n) + '}{' + H('x', k) + '}}') + '=\\frac{' + n + '!}{' + k + '!\\,(' + n + '-' + k + ')!}=\\frac{' + fact(n) + '}{' + fact(k) + '\\cdot' + fact(n - k) + '}=' + v;
      var h = '<div class="px-det-f">' + K(f, true) + '</div>';
      h += '<p class="small mb-1">Hay <b>' + v + '</b> camino' + (v === 1 ? '' : 's') + ' que bajan desde la punta hasta esta casilla con <b>' + k + '</b> paso' + (k === 1 ? '' : 's') + ' a la derecha (éxitos, É) y <b>' + (n - k) + '</b> a la izquierda (fracasos, F). Son las ramas del árbol de ' + n + ' ensayos con exactamente ' + k + ' éxito' + (k === 1 ? '' : 's') + '. Toca uno para verlo en el triángulo:</p>';
      h += '<div class="px-cams" role="group" aria-label="Caminos que llegan a la casilla">' + Ls.map(function (s, i) { return '<button type="button" data-i="' + i + '" class="' + (i === camino % Ls.length ? 'on' : '') + '">' + s.split('').map(function (ch) { return '<span class="' + (ch === 'É' ? 'e' : 'f') + '">' + ch + '</span>'; }).join('') + '</button>'; }).join('') + '</div>';
      h += '<div class="d-flex flex-wrap gap-2 mt-2"><button type="button" class="btn btn-sm btn-outline-dark rounded-pill" id="px-rec"><i class="bi bi-signpost-split me-1"></i>Recorrer los ' + v + ' caminos</button></div>';
      h += '<p class="small mt-2 mb-0">Cada uno de esos caminos tiene probabilidad ' + K(H('p', 'p') + '^{' + H('x', k) + '}' + H('q', 'q') + '^{' + H('nx', n - k) + '}') + ', así que ' + K('P(X=' + H('x', k) + ')=' + H('C', '\\boxed{' + v + '}') + '\\,' + H('p', 'p') + '^{' + H('x', k) + '}' + H('q', 'q') + '^{' + H('nx', n - k) + '}') + '.</p>';
      $('#px-det').innerHTML = h;
      $('#px-det-t').textContent = 'Casilla elegida: renglón n = ' + n + ', posición k = ' + k;
    }
    raiz.addEventListener('click', function (e) {
      var g = e.target.closest('.px-n'); if (g) { elige(+g.dataset.r, +g.dataset.c); return; }
      var b = e.target.closest('.px-cams button'); if (b) { clearInterval(tCam); camino = +b.dataset.i; dibuja(false); $$('.px-cams button').forEach(function (x) { x.classList.toggle('on', x === b); }); return; }
      if (e.target.closest('#px-rec')) recorre();
    });
    raiz.addEventListener('keydown', function (e) { var g = e.target.closest('.px-n'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); elige(+g.dataset.r, +g.dataset.c); } });
    function elige(r, c) { clearInterval(tCam); sel = [r, c]; camino = 0; dibuja(false); detalle(); }
    function recorre() {
      clearInterval(tCam); var L = caminos(sel[0], sel[1]); camino = 0;
      var pinta = function () { dibuja(false); $$('.px-cams button').forEach(function (x, i) { x.classList.toggle('on', i === camino); }); };
      if (RM()) { camino = L.length - 1; pinta(); return; }
      pinta(); tCam = setInterval(function () { camino++; if (camino >= L.length) { clearInterval(tCam); camino = L.length - 1; return; } pinta(); }, 700);
    }

    /* ---------- construcción ---------- */
    function avanza() { if (hecho < S.length - 1) { hecho++; dibuja(!RM()); } }
    $('#px-sig').addEventListener('click', function () { clearInterval(tPlay); avanza(); });
    $('#px-play').addEventListener('click', function () { clearInterval(tPlay); if (hecho >= S.length - 1) hecho = -1; if (RM()) { hecho = S.length - 1; dibuja(false); return; } tPlay = setInterval(function () { avanza(); if (hecho >= S.length - 1) clearInterval(tPlay); }, 520); });
    $('#px-todo').addEventListener('click', function () { clearInterval(tPlay); hecho = S.length - 1; dibuja(false); });
    $('#px-rei').addEventListener('click', function () { clearInterval(tPlay); hecho = -1; dibuja(false); });

    /* ---------- hoja binomial ---------- */
    var PV = { '1/2': [1, 2], '1/3': [1, 3], '1/4': [1, 4], '2/5': [2, 5] };
    function hoja() {
      var n = +$('#px-n').value, pk = $('#px-p').value, a = PV[pk][0], d = PV[pk][1], b = d - a, Dn = Math.pow(d, n);
      $('#px-no').textContent = n;
      var fr = function (u, v) { var g = gcd(u, v); u /= g; v /= g; return v === 1 ? String(u) : '\\tfrac{' + u + '}{' + v + '}'; };
      var pT = '\\tfrac{' + a + '}{' + d + '}', qT = '\\tfrac{' + b + '}{' + d + '}';
      var sup = function (base, e) { return e === 0 ? '' : e === 1 ? base : base + '^{' + e + '}'; };
      var terms = []; for (var x = 0; x <= n; x++) { var cf = comb(n, x); terms.push((cf === 1 ? '' : H('C', String(cf))) + sup(H('q', 'q'), n - x) + sup(H('p', 'p'), x) || '1'); }
      var h = '<div class="px-paso" data-k="f"><b>1 · El renglón ' + n + ' son los coeficientes de ' + K('(q+p)^{' + n + '}') + '</b>' + K('(' + H('q', 'q') + '+' + H('p', 'p') + ')^{' + H('n', n) + '}=' + terms.join('+'), true) + '<span class="small">El exponente de ' + K(H('p', 'p')) + ' cuenta los éxitos x y el de ' + K(H('q', 'q')) + ' los fracasos n − x; el coeficiente cuenta los caminos.</span></div>';
      var filas = '', sum = 0, bars = [];
      for (x = 0; x <= n; x++) {
        var c = comb(n, x), num = c * Math.pow(a, x) * Math.pow(b, n - x); sum += num; bars.push(num / Dn);
        filas += '<tr><td>' + K(H('x', x)) + '</td><td>' + K(H('C', '\\boxed{' + c + '}')) + '</td><td>' + K(H('p', '\\left(' + pT + '\\right)') + '^{' + H('x', x) + '}' + H('q', '\\left(' + qT + '\\right)') + '^{' + H('nx', n - x) + '}=' + fr(Math.pow(a, x) * Math.pow(b, n - x), Dn)) + '</td><td class="px-r">' + K(fr(num, Dn)) + '</td><td>' + (Math.round(num / Dn * 10000) / 10000) + '</td></tr>';
      }
      h += '<div class="px-paso" data-k="c"><b>2 · Cada camino con x éxitos vale ' + K(H('p', 'p') + '^{' + H('x', 'x') + '}' + H('q', 'q') + '^{' + H('nx', 'n-x') + '}') + '; se multiplica por el número de caminos</b> (p = ' + K(pT) + ', q = ' + K(qT) + ')<div class="px-tw"><table class="ntb ft px-tab"><thead><tr><th>x</th><th>caminos C(n, x)</th><th>un camino</th><th>P(X = x)</th><th>decimal</th></tr></thead><tbody>' + filas + '<tr class="px-sum"><td>Σ</td><td>' + Math.pow(2, n) + '</td><td></td><td>' + K(fr(sum, Dn)) + '</td><td>1</td></tr></tbody></table></div></div>';
      /* barras */
      var Wb = 420, Hb = 170, bw = Math.min(46, (Wb - 40) / (n + 1) - 6), mx = Math.max.apply(null, bars), gx = function (i) { return 30 + (i + .5) * (Wb - 40) / (n + 1); };
      var sv = '<svg class="px-bars" viewBox="0 0 ' + Wb + ' ' + Hb + '" role="img" aria-label="Gráfica de barras de la FDP binomial con n = ' + n + ' y p = ' + pk + '"><line x1="24" y1="' + (Hb - 22) + '" x2="' + (Wb - 6) + '" y2="' + (Hb - 22) + '" stroke="#334155"/>';
      bars.forEach(function (v, i) { var hh = v / mx * (Hb - 50); sv += '<rect class="' + (RM() ? '' : 'px-crece') + '" style="--d:' + (i * .06) + 's" x="' + (gx(i) - bw / 2) + '" y="' + (Hb - 22 - hh) + '" width="' + bw + '" height="' + hh + '" rx="3" fill="#1c7ed6"/><text x="' + gx(i) + '" y="' + (Hb - 7) + '" text-anchor="middle" class="px-bt" fill="#e8590c">' + i + '</text>'; });
      sv += '</svg>';
      h += '<div class="px-paso" data-k="v"><b>3 · Es una FDP:</b> todas las probabilidades están entre 0 y 1 y suman ' + K('\\frac{' + sum + '}{' + Dn + '}=1') + (pk === '1/2' ? '. Con p = 1/2 todos los caminos valen lo mismo, ' + K('\\tfrac{1}{2^{' + n + '}}=\\tfrac{1}{' + Dn + '}') + ': <b>el renglón ' + n + ' dividido entre ' + Dn + ' es la FDP</b>, y por eso la gráfica es simétrica.' : '. Con p ≠ 1/2 los caminos ya no valen lo mismo y la gráfica se carga hacia ' + (a / d < .5 ? 'la izquierda (pocos éxitos)' : 'la derecha') + '.') + sv + '</div>';
      $('#px-hoja').innerHTML = h;
    }
    $('#px-n').addEventListener('input', hoja); $('#px-p').addEventListener('change', hoja);

    dibuja(false); detalle(); hoja();
    matchMedia('(max-width: 575.98px)').addEventListener('change', function () { dibuja(false); });
    window.PX_TEST = { caminos: caminos, comb: comb };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
