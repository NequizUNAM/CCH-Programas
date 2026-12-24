/* Anexos de Estadística y Probabilidad II · A.1 (VAD y VAC: función, dominio y rango) y A.2 (FDP).
   Verificaciones 90 y 91 de checklist.json. Todo el contenido numérico se verificó con código (PHP) antes de publicarse. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var RM = function () { return matchMedia('(prefers-reduced-motion: reduce)').matches; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function tex(s, blk) { try { return window.katex ? katex.renderToString(s, { throwOnError: false, displayMode: !!blk }) : esc(s); } catch (e) { return esc(s); } }
  function texAll(r) { $$('[data-tex]', r).forEach(function (e) { e.innerHTML = tex(e.getAttribute('data-tex'), e.hasAttribute('data-blk')); }); }
  /* La flecha se define una sola vez en la página (antes se repetía en cada SVG y duplicaba el id «anx-fl»). */
  var DEFS_FL = '<defs><marker id="anx-fl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="context-stroke"/></marker></defs>', SVGH = '';
  function defsFl() { if (document.getElementById('anx-fl')) return; var d = document.createElement('div'); d.setAttribute('aria-hidden', 'true'); d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden'; d.innerHTML = '<svg width="0" height="0" focusable="false">' + DEFS_FL + '</svg>'; document.body.prepend(d); }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }
  function fr(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); n /= g; d /= g; return d === 1 ? String(n) : n + '/' + d; }
  function frTex(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); n /= g; d /= g; return d === 1 ? String(n) : (n < 0 ? '-' : '') + '\\frac{' + Math.abs(n) + '}{' + d + '}'; }
  var r2 = function (x) { return (Math.round(x * 1000) / 1000).toString(); };

  /* ---------- barra de secciones (igual que en las temáticas) ---------- */
  function nav() {
    var n = $('#sec-nav'), S = $$('section.sec'); if (!n) return;
    S.forEach(function (s, i) { var b = $('.num', s); if (b) b.textContent = i + 1; });
    n.innerHTML = S.map(function (s, i) { return '<a href="#' + s.id + '">' + (i + 1) + ' ' + esc(s.dataset.s || '') + '</a>'; }).join('');
    function spy() { var y = scrollY + 190, k = 0; S.forEach(function (s, i) { if (s.offsetTop <= y) k = i; }); $$('a', n).forEach(function (a, i) { a.classList.toggle('active', i === k); }); }
    addEventListener('scroll', spy, { passive: true }); spy();
    var tt = $('#to-top'); if (tt) tt.addEventListener('click', function () { scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  /* ---------- reproductor de pasos: [{t, f(paso)}] ---------- */
  function pasos(raiz, L, pinta) {
    var k = -1, box = document.createElement('div');
    box.innerHTML = '<div class="anx-pasos"><button type="button" class="anx-btn anx-btn--p" data-p="sig"><i class="bi bi-skip-forward-fill me-1" aria-hidden="true"></i>Siguiente paso</button><button type="button" class="anx-btn" data-p="todo"><i class="bi bi-list-check me-1" aria-hidden="true"></i>Mostrar todo</button><button type="button" class="anx-btn" data-p="rei"><i class="bi bi-arrow-counterclockwise me-1" aria-hidden="true"></i>Reiniciar</button><span class="cnt" aria-live="polite"></span></div><div class="anx-paso-t" aria-live="polite"></div>';
    raiz.appendChild(box);
    function ir(i, anima) { k = i; pinta(k, anima); $('.cnt', box).textContent = k < 0 ? 'Listo para comenzar' : 'Paso ' + (k + 1) + ' de ' + L.length; $('.anx-paso-t', box).innerHTML = k < 0 ? 'Presiona «Siguiente paso».' : '<b class="k">' + (k + 1) + '</b>' + L[k]; texAll($('.anx-paso-t', box)); $('[data-p="sig"]', box).disabled = k >= L.length - 1; }
    box.addEventListener('click', function (e) { var b = e.target.closest('[data-p]'); if (!b) return; var p = b.dataset.p; if (p === 'sig') ir(Math.min(L.length - 1, k + 1), true); else if (p === 'todo') ir(L.length - 1, false); else ir(-1, false); });
    ir(-1, false); return { ir: ir };
  }

  /* ---------- cuestionario de clasificación ---------- */
  function quiz(raiz, items, ops) {
    raiz.innerHTML = items.map(function (it, i) { return '<div class="anx-q" data-i="' + i + '"><p>' + it[0] + '</p><div class="anx-chips" role="group" aria-label="Respuesta">' + ops.map(function (o) { return '<button type="button" data-v="' + o + '">' + o + '</button>'; }).join('') + '</div><p class="r" aria-live="polite"></p></div>'; }).join('');
    raiz.addEventListener('click', function (e) { var b = e.target.closest('button[data-v]'); if (!b) return; var q = b.closest('.anx-q'), it = items[+q.dataset.i], ok = b.dataset.v === it[1];
      $$('button', q).forEach(function (x) { x.classList.toggle('on', x === b); x.style.setProperty('--c', ok ? '#2f9e44' : '#e03131'); }); q.classList.toggle('ok', ok); q.classList.toggle('no', !ok);
      $('.r', q).innerHTML = (ok ? '✓ Correcto. ' : '✗ Es <b>' + it[1] + '</b>. ') + it[2]; });
  }

  /* =====================================================================
     A.1 · VAD y VAC: función, dominio y rango
     ===================================================================== */
  function anexo1() {
    /* 1 · VAD frente a VAC */
    var VD = { hijos: ['Hijos de una familia', 0, 5, 'X = número de hijos'], aguilas: ['Águilas al lanzar 3 monedas', 0, 3, 'X = número de águilas'], faltas: ['Alumnos que faltan hoy (de 6)', 0, 6, 'X = alumnos ausentes'] }, vdK = 'hijos';
    function pintaVD(anima) {
      var d = VD[vdK], n = d[2] - d[1], W = 560, x0 = 40, dx = (W - 80) / Math.max(n, 1), o = '<svg class="anx-svg" viewBox="0 0 ' + W + ' 120" role="img" aria-label="Valores de una variable aleatoria discreta: puntos separados ' + d[1] + ' a ' + d[2] + '">' + SVGH + '<line class="eje" x1="20" y1="70" x2="' + (W - 15) + '" y2="70" marker-end="url(#anx-fl)" stroke="#334155"/>';
      for (var i = 0; i <= n; i++) { var x = x0 + i * dx; o += '<line x1="' + x + '" y1="64" x2="' + x + '" y2="76" stroke="#334155"/><text class="t-md" x="' + x + '" y="98" text-anchor="middle">' + (d[1] + i) + '</text><circle class="' + (anima ? 'nace' : '') + '" style="--d:' + (i * .18) + 's" cx="' + x + '" cy="70" r="9" fill="#1c7ed6"/>'; if (i < n) o += '<path class="' + (anima ? 'dib' : '') + '" style="--L:120;--d:' + (i * .18 + .1) + 's" d="M' + (x + 9) + ' 60 Q' + (x + dx / 2) + ' ' + 30 + ' ' + (x + dx - 9) + ' 60" fill="none" stroke="#94a3b8" stroke-dasharray="4 4"/>'; }
      o += '<text class="t-sm" x="' + (W / 2) + '" y="22" text-anchor="middle">' + esc(d[3]) + ': se pasa de un valor al siguiente «saltando»; entre ellos no hay valores posibles</text></svg>';
      $('#vd-fig').innerHTML = o; $$('#vd-chips button').forEach(function (b) { b.classList.toggle('on', b.dataset.k === vdK); });
    }
    $('#vd-chips').innerHTML = Object.keys(VD).map(function (k) { return '<button type="button" data-k="' + k + '" style="--c:#1c7ed6">' + VD[k][0] + '</button>'; }).join('');
    $('#vd-chips').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { vdK = b.dataset.k; pintaVD(!RM()); } });
    pintaVD(false);
    var vc = $('#vc-r'), zoom = 0;
    function pintaVC() {
      var v = +vc.value, W = 560, a = 1.40, b = 2.00, px = function (t) { return 30 + (t - a) / (b - a) * (W - 60); }, o = '<svg class="anx-svg" viewBox="0 0 ' + W + ' 120" role="img" aria-label="Estatura: cualquier valor del intervalo de 1.40 a 2.00 metros">' + SVGH;
      o += '<line x1="30" y1="70" x2="' + (W - 30) + '" y2="70" stroke="#2f9e44" stroke-width="10" stroke-linecap="round" opacity=".35"/>';
      for (var t = 1.4; t <= 2.0001; t += 0.1) o += '<line x1="' + px(t) + '" y1="62" x2="' + px(t) + '" y2="78" stroke="#334155"/><text class="t-sm" x="' + px(t) + '" y="98" text-anchor="middle">' + t.toFixed(2) + '</text>';
      o += '<circle cx="' + px(v) + '" cy="70" r="10" fill="#2f9e44" stroke="#fff" stroke-width="3"/><text class="t-md" x="' + px(v) + '" y="45" text-anchor="middle">' + v.toFixed(3) + ' m</text></svg>';
      $('#vc-fig').innerHTML = o; $('#vc-out').textContent = v.toFixed(3) + ' m';
    }
    vc.addEventListener('input', pintaVC); pintaVC();
    $('#vc-zoom').addEventListener('click', function () {
      zoom++; var v = +vc.value, a = Math.min(Math.floor(v * 100) / 100, 1.99), b = a + 0.01, L = [(a + b) / 2, a + 0.0025, a + 0.00125, a + 0.000625, a + 0.0075].sort(function (x, y) { return x - y; });
      $('#vc-zoom-t').innerHTML = 'Entre <b>' + a.toFixed(2) + '</b> y <b>' + b.toFixed(2) + '</b> m también hay estaturas posibles: ' + L.map(function (x) { return '<code>' + x.toFixed(6).replace(/0+$/, '') + '</code>'; }).join(', ') + '… y entre cualesquiera dos de ellas, otra más. <b>No se pueden contar</b>: se <b>miden</b>.';
    });
    quiz($('#vq'), [
      ['Número de llamadas que recibe un centro en una hora', 'VAD', 'Se cuenta: 0, 1, 2, …'], ['Tiempo que esperas el autobús', 'VAC', 'Se mide: puede ser 4.37 min o cualquier valor de un intervalo.'],
      ['Peso de un recién nacido', 'VAC', 'Se mide con la precisión que permita la báscula.'], ['Piezas defectuosas en un lote de 50', 'VAD', 'Se cuenta: 0, 1, …, 50.'],
      ['Temperatura máxima de hoy', 'VAC', 'Es una medición: cualquier valor de un intervalo.'], ['Número de hermanos de un alumno', 'VAD', 'Se cuenta: valores enteros.'],
      ['Distancia que recorre un corredor en 10 min', 'VAC', 'Se mide en metros con decimales.'], ['Goles en un partido', 'VAD', 'Se cuenta: 0, 1, 2, …']], ['VAD', 'VAC']);

    /* 2 · concepto de función: hijo → madre biológica */
    var HIJ = ['Luis', 'Eva', 'Iván', 'Sofía', 'Tomás'], MAD = ['Ana', 'Rosa', 'Marta'], M = { Luis: 'Ana', Eva: 'Ana', Iván: 'Ana', Sofía: 'Rosa', Tomás: 'Rosa' }, dir = 'hm';
    function pintaF(anima) {
      var izq = dir === 'hm' ? HIJ : MAD, der = dir === 'hm' ? MAD : HIJ, W = 560, H = 270, yA = function (i, n) { return 50 + (i + 0.5) * (200 / n); };
      var o = '<svg class="anx-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Diagrama de flechas ' + (dir === 'hm' ? 'de cada hijo a su madre biológica' : 'de cada madre a sus hijos') + '">' + SVGH;
      o += '<ellipse cx="110" cy="145" rx="90" ry="120" fill="#e7f1fb" stroke="#1c7ed6" stroke-width="2"/><ellipse cx="450" cy="145" rx="90" ry="120" fill="#fff4e0" stroke="#f08c00" stroke-width="2"/>';
      o += '<text class="t-md" x="110" y="18" text-anchor="middle">' + (dir === 'hm' ? 'A = hijos' : 'A = madres') + '</text><text class="t-md" x="450" y="18" text-anchor="middle">' + (dir === 'hm' ? 'B = madres' : 'B = hijos') + '</text>';
      var pos = {}; izq.forEach(function (n, i) { pos['L' + n] = [110, yA(i, izq.length)]; }); der.forEach(function (n, i) { pos['R' + n] = [450, yA(i, der.length)]; });
      var fl = [], k = 0; if (dir === 'hm') HIJ.forEach(function (h) { fl.push([h, M[h]]); }); else MAD.forEach(function (m) { HIJ.forEach(function (h) { if (M[h] === m) fl.push([m, h]); }); });
      fl.forEach(function (f) { var a = pos['L' + f[0]], b = pos['R' + f[1]]; o += '<path class="fl ' + (anima ? 'dib' : '') + '" style="--L:420;--d:' + (k++ * .25) + 's" d="M' + (a[0] + 34) + ' ' + a[1] + ' C 280 ' + a[1] + ' 280 ' + b[1] + ' ' + (b[0] - 36) + ' ' + b[1] + '" stroke="' + (dir === 'hm' ? '#1c7ed6' : '#e03131') + '"/>'; });
      var cuenta = {}; fl.forEach(function (f) { cuenta[f[0]] = (cuenta[f[0]] || 0) + 1; });
      izq.forEach(function (n) { var p = pos['L' + n], c = cuenta[n] || 0, mal = c !== 1; o += '<text class="t-md" x="' + p[0] + '" y="' + (p[1] + 5) + '" text-anchor="middle" fill="' + (mal ? '#e03131' : '#0f172a') + '">' + n + '</text>' + (mal ? '<text class="t-sm" x="' + (p[0] - 48) + '" y="' + (p[1] + 5) + '" text-anchor="end" fill="#e03131">' + c + '</text>' : ''); });
      der.forEach(function (n) { var p = pos['R' + n], llega = fl.some(function (f) { return f[1] === n; }); o += '<text class="t-md" x="' + p[0] + '" y="' + (p[1] + 5) + '" text-anchor="middle" fill="' + (llega ? '#0f172a' : '#94a3b8') + '">' + n + '</text>'; });
      $('#fn-fig').innerHTML = o + '</svg>';
      $$('#fn-dir button').forEach(function (b) { b.classList.toggle('on', b.dataset.d === dir); });
      $('#fn-veredicto').className = dir === 'hm' ? 'anx-ok' : 'anx-no';
      $('#fn-veredicto').innerHTML = dir === 'hm' ? '<b>✓ Sí es función.</b> Cada hijo (elemento de A) tiene <b>exactamente una</b> madre biológica. Que Ana reciba tres flechas no importa: varios elementos de A pueden ir al mismo elemento de B. Marta (en gris) está en B pero nadie llega a ella: B es el <b>codominio</b> y {Ana, Rosa} es el <b>rango</b>.' : '<b>✗ No es función.</b> Ana tiene <b>3</b> flechas (un elemento de A con varias imágenes) y Marta tiene <b>0</b> (un elemento de A sin imagen). Basta uno de estos dos casos para que la relación no sea función.';
    }
    $('#fn-dir').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { dir = b.dataset.d; pintaF(!RM()); } });
    pintaF(false);

    /* 3 · conjunto A, regla y conjunto B */
    var A = [-2, -1, 0, 1, 2], B = [0, 1, 2, 3, 4], RG = { x2: ['f(x)=x^2', function (x) { return x * x; }], x2b: ['f(x)=x+2', function (x) { return x + 2; }], abs: ['f(x)=|x|', function (x) { return Math.abs(x); }] }, rk = 'x2', paso3 = -1;
    function pinta3(k, anima) {
      paso3 = k; var g = RG[rk][1], W = 560, H = 275, yy = function (i) { return 58 + i * 45; }, img = A.map(g), rango = B.filter(function (b) { return img.indexOf(b) >= 0; });
      var o = '<svg class="anx-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Conjunto A, regla de correspondencia y conjunto B">' + SVGH;
      o += '<ellipse cx="100" cy="148" rx="72" ry="120" fill="#e7f1fb" stroke="#1c7ed6" stroke-width="' + (k === 0 ? 4 : 2) + '"/><ellipse cx="460" cy="148" rx="72" ry="120" fill="#fff4e0" stroke="#f08c00" stroke-width="' + (k === 3 ? 4 : 2) + '"/>';
      o += '<text class="t-md" x="100" y="16" text-anchor="middle" fill="#1864ab">A (dominio)</text><text class="t-md" x="460" y="16" text-anchor="middle" fill="#c2410c">B (codominio)</text>';
      if (k >= 1) o += '<rect x="215" y="2" width="130" height="30" rx="15" fill="#efeafc" stroke="#7048e8"/><text class="t-md" x="280" y="22" text-anchor="middle" fill="#5B2C83">' + { x2: 'f(x) = x²', x2b: 'f(x) = x + 2', abs: 'f(x) = |x|' }[rk] + '</text>';
      A.forEach(function (a, i) { o += '<text class="t-lg" x="100" y="' + (yy(i) + 7) + '" text-anchor="middle">' + (a < 0 ? '−' + (-a) : a) + '</text>'; });
      B.forEach(function (b, i) { var enR = rango.indexOf(b) >= 0; o += '<g' + (k >= 4 && enR ? ' class="' + (anima ? 'nace' : '') + '"' : '') + '><circle cx="460" cy="' + yy(i) + '" r="17" fill="' + (k >= 4 ? (enR ? '#c2410c' : '#e2e8f0') : '#fff') + '" stroke="' + (k >= 4 && !enR ? '#94a3b8' : '#f08c00') + '"/><text class="t-lg" x="460" y="' + (yy(i) + 7) + '" text-anchor="middle" fill="' + (k >= 4 ? (enR ? '#fff' : '#94a3b8') : '#0f172a') + '">' + b + '</text></g>'; });
      if (k >= 2) A.forEach(function (a, i) { var b = g(a), j = B.indexOf(b); o += '<path class="fl ' + (anima && k === 2 ? 'dib' : '') + '" style="--L:420;--d:' + (i * .3) + 's" d="M125 ' + yy(i) + ' C 280 ' + yy(i) + ' 280 ' + yy(j) + ' 438 ' + yy(j) + '" stroke="#7048e8"/>' + (k === 2 ? '<text class="t-sm ' + (anima ? 'nace' : '') + '" style="--d:' + (i * .3 + .3) + 's" x="280" y="' + ((yy(i) + yy(j)) / 2 - 6) + '" text-anchor="middle" fill="#5B2C83">' + { x2: '(' + a + ')² = ' + b, x2b: a + ' + 2 = ' + b, abs: '|' + a + '| = ' + b }[rk] + '</text>' : ''); });
      $('#ar-fig').innerHTML = o + '</svg>';
      $('#ar-res').innerHTML = k >= 4 ? '<span class="anx-set">Rango = { ' + rango.map(function (r) { return '<span class="el o">' + r + '</span>'; }).join(', ') + ' }</span> ' + (rango.length === B.length ? '— aquí el rango es <b>todo</b> B.' : '— los elementos grises de B no son imagen de nadie: el rango es <b>parte</b> del codominio.') : '';
    }
    var P3 = pasos($('#ar-pasos'), ['<b>Conjunto A</b> (de salida): sus elementos son los valores que se pueden «meter» a la función. Por eso se llama <b>dominio</b>: A = {−2, −1, 0, 1, 2}.', '<b>Regla de correspondencia</b>: dice qué hacer con cada elemento de A. Debe dar <b>un solo</b> resultado para cada uno.', 'Se aplica la regla a <b>cada</b> elemento de A: sale exactamente una flecha de cada uno.', '<b>Conjunto B</b> (de llegada) o <b>codominio</b>: donde caen los resultados. B = {0, 1, 2, 3, 4}.', '<b>Rango</b> (imagen o recorrido): solo los elementos de B a los que <b>sí</b> llega alguna flecha.'], pinta3);
    $('#ar-reglas').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; rk = b.dataset.k; $$('#ar-reglas button').forEach(function (x) { x.classList.toggle('on', x === b); }); P3.ir(Math.max(paso3, 2), !RM()); });

    /* 4 · dominio y rango en el plano cartesiano */
    var CF = { par: { t: 'f(x) = ½(x − 1)² + 1,  −1 ≤ x ≤ 4', f: function (x) { return 0.5 * (x - 1) * (x - 1) + 1; }, a: -1, b: 4, dom: '[−1, 4]', ran: '[1, 5.5]' }, raiz: { t: 'g(x) = √x,  0 ≤ x ≤ 6.25', f: Math.sqrt, a: 0, b: 6.25, dom: '[0, 6.25]', ran: '[0, 2.5]' }, vad: { t: 'X: número de huevos rojos (valores 0, 1, 2)', pts: [[0, 1], [1, 2], [2, 1]], dom: '{0, 1, 2}', ran: '{1, 2}', nota: 'Puntos (x, número de resultados de S con ese valor): BB → 0; BR, RB → 1; RR → 2.' } }, ck = 'par', tAn = null;
    var GX = function (x) { return 60 + (x + 2) * 56; }, GY = function (y) { return 250 - y * 38; };
    function plano(xa, xb, ymin, ymax, done) {
      var c = CF[ck], o = '<svg class="anx-svg" viewBox="0 0 560 300" role="img" aria-label="Plano cartesiano con la gráfica de ' + esc(c.t) + ', su dominio en el eje x y su rango en el eje y">' + SVGH;
      for (var i = -2; i <= 7; i++) o += '<line class="rej" x1="' + GX(i) + '" y1="20" x2="' + GX(i) + '" y2="270"/>' + (i ? '<text class="t-sm" x="' + GX(i) + '" y="' + (GY(0) + 16) + '" text-anchor="middle">' + i + '</text>' : '');
      for (var j = 0; j <= 6; j++) o += '<line class="rej" x1="40" y1="' + GY(j) + '" x2="540" y2="' + GY(j) + '"/>' + (j ? '<text class="t-sm" x="' + (GX(0) - 8) + '" y="' + (GY(j) + 4) + '" text-anchor="end">' + j + '</text>' : '');
      o += '<line class="eje" x1="40" y1="' + GY(0) + '" x2="548" y2="' + GY(0) + '" stroke="#334155" marker-end="url(#anx-fl)"/><line class="eje" x1="' + GX(0) + '" y1="275" x2="' + GX(0) + '" y2="12" stroke="#334155" marker-end="url(#anx-fl)"/><text class="t-md" x="546" y="' + (GY(0) - 8) + '" text-anchor="end">x</text><text class="t-md" x="' + (GX(0) + 8) + '" y="22">y</text>';
      if (c.pts) {
        c.pts.forEach(function (p, i) { var vis = xb == null || i <= xb; if (!vis) return; o += '<line x1="' + GX(p[0]) + '" y1="' + GY(p[1]) + '" x2="' + GX(p[0]) + '" y2="' + GY(0) + '" stroke="#1c7ed6" stroke-dasharray="4 4"/><line x1="' + GX(p[0]) + '" y1="' + GY(p[1]) + '" x2="' + GX(0) + '" y2="' + GY(p[1]) + '" stroke="#c2410c" stroke-dasharray="4 4"/><circle cx="' + GX(p[0]) + '" cy="' + GY(0) + '" r="7" fill="#1c7ed6"/><circle cx="' + GX(0) + '" cy="' + GY(p[1]) + '" r="7" fill="#c2410c"/><circle cx="' + GX(p[0]) + '" cy="' + GY(p[1]) + '" r="8" fill="#7048e8"/>'; });
      } else {
        var d = ''; for (var t = 0; t <= 200; t++) { var x = c.a + (c.b - c.a) * t / 200; if (x > xb) break; d += (t ? 'L' : 'M') + GX(x).toFixed(1) + ' ' + GY(c.f(x)).toFixed(1); }
        o += '<line x1="' + GX(c.a) + '" y1="' + GY(0) + '" x2="' + GX(xb) + '" y2="' + GY(0) + '" stroke="#1c7ed6" stroke-width="9" stroke-linecap="round" opacity=".55"/><line x1="' + GX(0) + '" y1="' + GY(ymin) + '" x2="' + GX(0) + '" y2="' + GY(ymax) + '" stroke="#c2410c" stroke-width="9" stroke-linecap="round" opacity=".55"/>';
        o += '<path d="' + d + '" fill="none" stroke="#7048e8" stroke-width="3"/>';
        var yb = c.f(xb); o += '<line x1="' + GX(xb) + '" y1="' + GY(yb) + '" x2="' + GX(xb) + '" y2="' + GY(0) + '" stroke="#1c7ed6" stroke-dasharray="4 4"/><line x1="' + GX(xb) + '" y1="' + GY(yb) + '" x2="' + GX(0) + '" y2="' + GY(yb) + '" stroke="#c2410c" stroke-dasharray="4 4"/><circle cx="' + GX(xb) + '" cy="' + GY(yb) + '" r="7" fill="#7048e8" stroke="#fff" stroke-width="2"/><text class="t-sm" x="' + (GX(xb) + 9) + '" y="' + (GY(yb) - 9) + '" fill="#5B2C83">(' + r2(xb) + ', ' + r2(yb) + ')</text>';
        if (done) { o += '<circle cx="' + GX(c.a) + '" cy="' + GY(0) + '" r="6" fill="#1c7ed6"/><circle cx="' + GX(c.b) + '" cy="' + GY(0) + '" r="6" fill="#1c7ed6"/>'; }
      }
      $('#pl-fig').innerHTML = o + '</svg>';
      $('#pl-res').innerHTML = done ? '<span class="anx-set">Dominio = <span class="el">' + c.dom + '</span></span> <span class="anx-set">Rango = <span class="el o">' + c.ran + '</span></span>' + (c.nota ? '<p class="small text-muted mb-0 mt-1">' + c.nota + '</p>' : '') : '<span class="text-muted small">La sombra azul (eje x) es el dominio que se va recorriendo; la naranja (eje y), los valores que va tomando f.</span>';
    }
    function anima4() {
      clearInterval(tAn); var c = CF[ck];
      if (c.pts) { if (RM()) return plano(null, null, 0, 0, true); var i = -1; tAn = setInterval(function () { i++; plano(null, i, 0, 0, i >= c.pts.length - 1); if (i >= c.pts.length - 1) clearInterval(tAn); }, 650); return; }
      var x = c.a, ymin = c.f(x), ymax = c.f(x), paso = (c.b - c.a) / 60;
      if (RM()) { for (var t = 0; t <= 400; t++) { var v = c.f(c.a + (c.b - c.a) * t / 400); ymin = Math.min(ymin, v); ymax = Math.max(ymax, v); } return plano(c.a, c.b, ymin, ymax, true); }
      tAn = setInterval(function () { x = Math.min(c.b, x + paso); var v = c.f(x); ymin = Math.min(ymin, v); ymax = Math.max(ymax, v); plano(c.a, x, ymin, ymax, x >= c.b); if (x >= c.b) clearInterval(tAn); }, 40);
    }
    $('#pl-chips').innerHTML = Object.keys(CF).map(function (k) { return '<button type="button" data-k="' + k + '" style="--c:#7048e8"' + (k === ck ? ' class="on"' : '') + '>' + esc(CF[k].t) + '</button>'; }).join('');
    $('#pl-chips').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; ck = b.dataset.k; $$('#pl-chips button').forEach(function (x) { x.classList.toggle('on', x === b); }); anima4(); });
    $('#pl-anim').addEventListener('click', anima4);
    (function () { var c = CF[ck], ymin = 1, ymax = 5.5; plano(c.a, c.b, ymin, ymax, true); })();

    /* 5 · los huevos de la canasta */
    var col = { B: '#ffffff', R: '#d9480f' }, SM = ['BB', 'BR', 'RB', 'RR'], sel = null;
    function huevo(x, y, c, et, cls) { return '<g class="' + (cls || '') + '"><ellipse cx="' + x + '" cy="' + y + '" rx="17" ry="22" fill="' + (c ? col[c] : '#f1f5f9') + '" stroke="#78350f" stroke-width="2"/>' + (c ? '' : '<text class="t-md" x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" fill="#78350f">?</text>') + (et ? '<text class="t-sm" x="' + x + '" y="' + (y + 38) + '" text-anchor="middle">' + et + '</text>' : '') + '</g>'; }
    function pinta5(k, anima) {
      var o = '<svg class="anx-svg" viewBox="0 0 560 300" role="img" aria-label="Canasta con dos huevos, espacio muestral y variable aleatoria X">' + SVGH;
      o += '<path d="M20 70 Q70 125 120 70 Z" fill="#d4a373" stroke="#78350f" stroke-width="2"/><path d="M28 70 Q70 18 112 70" fill="none" stroke="#78350f" stroke-width="3"/>';
      var s = sel ? sel : null; o += huevo(52, 58, s ? s[0] : null, '1.º') + huevo(88, 58, s ? s[1] : null, '2.º');
      if (k >= 1) { o += '<text class="t-sm" x="70" y="140" text-anchor="middle">1.º huevo</text>'; ['B', 'R'].forEach(function (a, i) { var y1 = 175 + i * 80; o += '<path class="' + (anima && k === 1 ? 'dib' : '') + '" style="--L:120" d="M70 150 L150 ' + y1 + '" stroke="#64748b" stroke-width="2" fill="none"/>' + huevo(160, y1, a, '', anima && k === 1 ? 'nace' : '');
        ['B', 'R'].forEach(function (b, j) { var y2 = y1 - 20 + j * 40; o += '<path class="' + (anima && k === 1 ? 'dib' : '') + '" style="--L:120;--d:.4s" d="M178 ' + y1 + ' L232 ' + y2 + '" stroke="#64748b" stroke-width="2" fill="none"/>' + '<g transform="translate(0,0)">' + huevo(250, y2, b, '', anima && k === 1 ? 'nace' : '') + '</g>'; }); }); }
      if (k >= 2) SM.forEach(function (w, i) { var y = 155 + i * 40; o += '<g class="' + (anima && k === 2 ? 'nace' : '') + '" style="--d:' + (i * .2) + 's"><rect x="290" y="' + (y - 15) + '" width="56" height="30" rx="9" fill="#e7f1fb" stroke="#1c7ed6"/><text class="t-md" x="318" y="' + (y + 6) + '" text-anchor="middle" fill="#1864ab">' + w + '</text></g>'; });
      if (k >= 3) SM.forEach(function (w, i) { var y = 155 + i * 40, x = (w.match(/R/g) || []).length, yv = 175 + x * 40; o += '<path class="fl ' + (anima && k === 3 ? 'dib' : '') + '" style="--L:200;--d:' + (i * .3) + 's" d="M348 ' + y + ' C 400 ' + y + ' 420 ' + yv + ' 466 ' + yv + '" stroke="#7048e8"/>'; });
      if (k >= 3) [0, 1, 2].forEach(function (x) { var y = 175 + x * 40; o += '<g class="' + (anima && k === 4 ? 'nace late' : '') + '"><circle cx="490" cy="' + y + '" r="18" fill="' + (k >= 4 ? '#c2410c' : '#fff4e0') + '" stroke="#c2410c" stroke-width="2"/><text class="t-lg" x="490" y="' + (y + 7) + '" text-anchor="middle" fill="' + (k >= 4 ? '#fff' : '#c2410c') + '">' + x + '</text></g>'; });
      if (k >= 2) o += '<text class="t-md" x="318" y="128" text-anchor="middle" fill="#1864ab">S (dominio)</text>';
      if (k >= 3) o += '<text class="t-md" x="490" y="128" text-anchor="middle" fill="#c2410c">valores de X</text><text class="t-sm" x="410" y="112" text-anchor="middle" fill="#5B2C83">X = n.º de rojos</text>';
      $('#hv-fig').innerHTML = o + '</svg>';
      var t = '';
      if (k >= 2) t += '<div class="anx-set">S = { ' + SM.map(function (w) { return '<span class="el">' + w + '</span>'; }).join(', ') + ' }</div> ';
      if (k >= 3) t += '<div class="anx-set">' + SM.map(function (w) { return 'X(' + w + ') = ' + (w.match(/R/g) || []).length; }).join(' · ') + '</div> ';
      if (k >= 4) t += '<div class="anx-set">R<sub>X</sub> = { <span class="el o">0</span>, <span class="el o">1</span>, <span class="el o">2</span> }</div>';
      $('#hv-sets').innerHTML = t;
    }
    pasos($('#hv-pasos'), ['El <b>experimento</b>: en la canasta hay dos huevos de gallina y se revisan <b>uno tras otro</b>; cada uno puede ser <b>blanco (B)</b> o <b>rojo (R)</b>.', 'Diagrama de árbol: 2 posibilidades para el 1.º huevo y, para cada una, 2 para el 2.º: 2 · 2 = 4 resultados.', '<b>Espacio muestral</b> (todos los resultados, con orden): S = {BB, BR, RB, RR}. Se escribe entre llaves, separado por comas. Es el <b>dominio</b> de la variable aleatoria.', 'Regla: <b>X = número de huevos rojos</b>. A cada resultado le toca <b>un solo</b> número (por eso X es una función): BB → 0, BR → 1, RB → 1, RR → 2.', '<b>Recorrido o rango</b> de X: R<sub>X</sub> = {0, 1, 2}. Son valores que se cuentan, así que X es una <b>variable aleatoria discreta</b>.'], function (k, a) { pinta5(k, a); });
    $('#hv-prueba').innerHTML = SM.map(function (w) { return '<button type="button" data-w="' + w + '" style="--c:#d9480f">' + w + '</button>'; }).join('');
    $('#hv-prueba').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; sel = b.dataset.w; $$('#hv-prueba button').forEach(function (x) { x.classList.toggle('on', x === b); }); var x = (sel.match(/R/g) || []).length; $('#hv-x').innerHTML = 'Resultado <b>' + sel + '</b>: 1.º ' + (sel[0] === 'R' ? 'rojo' : 'blanco') + ', 2.º ' + (sel[1] === 'R' ? 'rojo' : 'blanco') + ' → <span class="anx-res">X(' + sel + ') = ' + x + '</span>'; pinta5(4, false); });
  }

  /* =====================================================================
     A.2 · FDP: del diagrama de árbol a la esperanza, comparativa Est I ↔ Est II e intervalos
     ===================================================================== */
  function anexo2() {
    /* 1 · puente: datos de una población ↔ FDP */
    function puente() {
      var L = String($('#pu-d').value).split(/[\s,;]+/).filter(Boolean).map(Number), m = $('#pu-msg');
      if (!L.length || L.length > 30 || L.some(function (x) { return !Number.isInteger(x) || Math.abs(x) > 999; })) { m.textContent = 'Escribe de 1 a 30 números enteros separados por comas.'; return; }
      m.textContent = ''; var N = L.length, S = L.reduce(function (a, b) { return a + b; }, 0), fq = {}; L.forEach(function (x) { fq[x] = (fq[x] || 0) + 1; });
      var xs = Object.keys(fq).map(Number).sort(function (a, b) { return a - b; });
      /* μ = S/N ; σ² = Σ(x−μ)²/N  → con numeradores enteros: Σ(Nx − S)² / N³ */
      var num2 = L.reduce(function (a, x) { return a + (N * x - S) * (N * x - S); }, 0), varN = [num2, N * N * N], sNum = num2, sDen = N * N * (N - 1);
      var h = '<div class="anx-tw"><table class="anx-tabla"><thead><tr><th>x</th><th>frecuencia f</th><th>p(x) = f/N</th><th>x · p(x)</th></tr></thead><tbody>' + xs.map(function (x) { return '<tr><td>' + x + '</td><td>' + fq[x] + '</td><td>' + tex(frTex(fq[x], N)) + '</td><td>' + tex(frTex(x * fq[x], N)) + '</td></tr>'; }).join('') + '<tr class="sum"><td>Σ</td><td>' + N + '</td><td>1</td><td>' + tex(frTex(S, N)) + '</td></tr></tbody></table></div>';
      h += '<div class="row g-2 mt-1"><div class="col-md-4"><div class="anx-card"><h3>Est I · población</h3>' + tex('\\mu=\\frac{\\sum x}{N}=\\frac{' + S + '}{' + N + '}=' + frTex(S, N), true) + tex('\\sigma^2=\\frac{\\sum (x-\\mu)^2}{N}=' + frTex(varN[0], varN[1]), true) + '</div></div>' +
        '<div class="col-md-4"><div class="anx-card"><h3>Est II · como FDP</h3>' + tex('\\mu=E(X)=\\sum x\\,p(x)=' + frTex(S, N), true) + tex('\\sigma^2=\\sum (x-\\mu)^2\\,p(x)=' + frTex(varN[0], varN[1]), true) + '</div></div>' +
        '<div class="col-md-4"><div class="anx-card"><h3>Est I · si fuera muestra</h3>' + (N > 1 ? tex('\\bar x=' + frTex(S, N), true) + tex('s^2=\\frac{\\sum (x-\\bar x)^2}{n-1}=' + frTex(sNum, sDen), true) : '<p class="small">Con n = 1 no se define s² (n − 1 = 0).</p>') + '</div></div></div>';
      h += '<p class="mt-2 mb-0"><span class="anx-res">μ y σ² coinciden en las dos primeras columnas</span> porque cada dato pesa 1/N. ' + (N > 1 ? 'La varianza <b>muestral</b> s² = ' + fr(sNum, sDen) + ' es mayor: divide entre n − 1.' : '') + '</p>';
      $('#pu-res').innerHTML = h;
    }
    $('#pu-d').addEventListener('input', puente); puente();

    /* 3 y 4 · tres monedas: árbol, FDP, gráficas y medidas */
    var S8 = [], i, P = [1, 3, 3, 1];
    for (i = 0; i < 8; i++) S8.push([4, 2, 1].map(function (b) { return i & b ? 'S' : 'A'; }).join(''));
    var XA = function (w) { return (w.match(/A/g) || []).length; };
    function pintaArbol(k, anima) {
      var o = '<svg class="anx-svg" viewBox="0 0 600 420" role="img" aria-label="Diagrama de árbol de tres monedas: ocho resultados del espacio muestral y su valor de X, el número de águilas">' + SVGH, y8 = function (j) { return 30 + j * 50; };
      o += '<circle cx="24" cy="205" r="7" fill="#0f172a"/>';
      var col = { A: '#f08c00', S: '#64748b' };
      for (var j = 0; j < 8; j++) {
        var w = S8[j], y3 = y8(j), y2 = (y8(Math.floor(j / 2) * 2) + y8(Math.floor(j / 2) * 2 + 1)) / 2, y1 = (y8(Math.floor(j / 4) * 4) + y8(Math.floor(j / 4) * 4 + 3)) / 2;
        if (j % 4 === 0) o += '<path class="' + (anima && k === 0 ? 'dib' : '') + '" style="--L:200" d="M24 205 L90 ' + y1 + '" stroke="#94a3b8" stroke-width="2"/><circle cx="100" cy="' + y1 + '" r="13" fill="' + col[w[0]] + '"/><text x="100" y="' + (y1 + 5) + '" text-anchor="middle" fill="#fff" font-weight="800" font-size="13">' + w[0] + '</text>';
        if (j % 2 === 0) o += '<path class="' + (anima && k === 0 ? 'dib' : '') + '" style="--L:200;--d:.3s" d="M113 ' + y1 + ' L170 ' + y2 + '" stroke="#94a3b8" stroke-width="2"/><circle cx="180" cy="' + y2 + '" r="13" fill="' + col[w[1]] + '"/><text x="180" y="' + (y2 + 5) + '" text-anchor="middle" fill="#fff" font-weight="800" font-size="13">' + w[1] + '</text>';
        o += '<path class="' + (anima && k === 0 ? 'dib' : '') + '" style="--L:200;--d:.6s" d="M193 ' + y2 + ' L250 ' + y3 + '" stroke="#94a3b8" stroke-width="2"/><circle cx="260" cy="' + y3 + '" r="13" fill="' + col[w[2]] + '"/><text x="260" y="' + (y3 + 5) + '" text-anchor="middle" fill="#fff" font-weight="800" font-size="13">' + w[2] + '</text>';
        if (k >= 1) o += '<g class="' + (anima && k === 1 ? 'nace' : '') + '" style="--d:' + (j * .1) + 's"><rect x="292" y="' + (y3 - 15) + '" width="62" height="30" rx="9" fill="#e7f1fb" stroke="#1c7ed6" stroke-width="' + (k === 1 ? 3 : 1.5) + '"/><text class="t-md" x="323" y="' + (y3 + 6) + '" text-anchor="middle" fill="#1864ab">' + w + '</text></g>';
        if (k >= 2) { var x = XA(w), yv = 80 + x * 90; o += '<path class="fl ' + (anima && k === 2 ? 'dib' : '') + '" style="--L:260;--d:' + (j * .15) + 's" d="M356 ' + y3 + ' C 420 ' + y3 + ' 440 ' + yv + ' 494 ' + yv + '" stroke="#7048e8" stroke-width="1.8"/>'; }
      }
      if (k >= 2) [0, 1, 2, 3].forEach(function (x) { var y = 80 + x * 90; o += '<g class="' + (anima && k === 3 ? 'nace' : '') + '"><circle cx="520" cy="' + y + '" r="22" fill="' + (k >= 3 ? '#c2410c' : '#fff4e0') + '" stroke="#c2410c" stroke-width="2.5"/><text class="t-lg" x="520" y="' + (y + 7) + '" text-anchor="middle" fill="' + (k >= 3 ? '#fff' : '#c2410c') + '">' + x + '</text>' + (k >= 4 ? '<text class="t-sm" x="550" y="' + (y + 5) + '" fill="#c2410c">' + P[x] + '/8</text>' : '') + '</g>'; });
      o += '<text class="t-sm" x="100" y="16" text-anchor="middle">1.ª moneda</text><text class="t-sm" x="180" y="16" text-anchor="middle">2.ª</text><text class="t-sm" x="260" y="16" text-anchor="middle">3.ª</text>';
      if (k >= 1) o += '<text class="t-md" x="323" y="16" text-anchor="middle" fill="#1864ab">Dominio: S</text>';
      if (k >= 2) o += '<text class="t-md" x="520" y="16" text-anchor="middle" fill="#c2410c">Rango: R_X</text>';
      $('#ar3-fig').innerHTML = o + '</svg>';
    }
    pasos($('#ar3-pasos'), ['Experimento de Estadística I (temática 3.3): se lanzan <b>tres monedas</b>; cada una cae <b>águila (A)</b> o <b>sol (S)</b>. El árbol tiene 2 · 2 · 2 = 8 ramas.', 'Las 8 ramas son los resultados del <b>espacio muestral</b>: S = {AAA, AAS, ASA, ASS, SAA, SAS, SSA, SSS}. Este conjunto es el <b>dominio</b> de la variable aleatoria.', 'Regla: <b>X = número de águilas</b>. Cada resultado se conecta con <b>un solo</b> número.', 'Los números a los que llega alguna flecha forman el <b>rango</b>: R<sub>X</sub> = {0, 1, 2, 3}. X es <b>discreta</b>.', 'Cada resultado tiene probabilidad 1/8 (monedas legales e independientes). Se suman las de los resultados que van al mismo valor: p(0) = 1/8, p(1) = 3/8, p(2) = 3/8, p(3) = 1/8.'], pintaArbol);
    /* tabla y gráficas */
    var acum = [1, 4, 7, 8];
    $('#fdp-tab').innerHTML = '<div class="anx-tw"><table class="anx-tabla"><thead><tr><th>x</th><th>resultados</th><th>p(x) = P(X = x)</th><th>F(x) = P(X ≤ x)</th><th>x · p(x)</th><th>x² · p(x)</th></tr></thead><tbody>' + [0, 1, 2, 3].map(function (x) { return '<tr><td>' + x + '</td><td>' + S8.filter(function (w) { return XA(w) === x; }).join(', ') + '</td><td>' + tex(frTex(P[x], 8)) + '</td><td>' + tex(frTex(acum[x], 8)) + '</td><td>' + tex(frTex(x * P[x], 8)) + '</td><td>' + tex(frTex(x * x * P[x], 8)) + '</td></tr>'; }).join('') + '<tr class="sum"><td>Σ</td><td>8</td><td>1</td><td>—</td><td>' + tex('\\frac{3}{2}') + '</td><td>3</td></tr></tbody></table></div>';
    function graf(cual) {
      var W = 300, H = 210, gx = function (x) { return 50 + x * 60; }, gy = function (p) { return 180 - p * 150; }, o = '<svg class="anx-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (cual === 'p' ? 'Gráfica de barras de la FDP' : 'Gráfica escalonada de la FDP acumulada') + '">' + SVGH;
      [0, .25, .5, .75, 1].forEach(function (p) { o += '<line class="rej" x1="40" y1="' + gy(p) + '" x2="' + (W - 10) + '" y2="' + gy(p) + '"/><text class="t-sm" x="34" y="' + (gy(p) + 4) + '" text-anchor="end">' + p + '</text>'; });
      o += '<line class="eje" x1="40" y1="180" x2="' + (W - 8) + '" y2="180" stroke="#334155"/><line class="eje" x1="40" y1="186" x2="40" y2="20" stroke="#334155"/>';
      [0, 1, 2, 3].forEach(function (x) { o += '<text class="t-sm" x="' + gx(x) + '" y="198" text-anchor="middle">' + x + '</text>'; });
      if (cual === 'p') [0, 1, 2, 3].forEach(function (x) { var p = P[x] / 8; o += '<rect class="nace" style="--d:' + (x * .15) + 's" x="' + (gx(x) - 16) + '" y="' + gy(p) + '" width="32" height="' + (180 - gy(p)) + '" fill="#1c7ed6" rx="3"/><text class="t-sm" x="' + gx(x) + '" y="' + (gy(p) - 5) + '" text-anchor="middle" fill="#1864ab">' + P[x] + '/8</text>'; });
      else {
        o += '<line x1="40" y1="180" x2="' + gx(0) + '" y2="180" stroke="#7048e8" stroke-width="3"/>';
        [0, 1, 2, 3].forEach(function (x) { var F = acum[x] / 8, xe = x < 3 ? gx(x + 1) : W - 12; o += '<line class="dib" style="--L:80;--d:' + (x * .2) + 's" x1="' + gx(x) + '" y1="' + gy(F) + '" x2="' + xe + '" y2="' + gy(F) + '" stroke="#7048e8" stroke-width="3"/><circle cx="' + gx(x) + '" cy="' + gy(F) + '" r="5" fill="#7048e8"/>' + (x < 3 ? '<circle cx="' + gx(x + 1) + '" cy="' + gy(F) + '" r="5" fill="#fff" stroke="#7048e8" stroke-width="2"/>' : '') + '<text class="t-sm" x="' + (gx(x) + 4) + '" y="' + (gy(F) - 7) + '" fill="#5B2C83">' + acum[x] + '/8</text>'; });
        o += '<circle cx="' + gx(0) + '" cy="180" r="5" fill="#fff" stroke="#7048e8" stroke-width="2"/>';
      }
      return o + '</svg>';
    }
    $('#g-fdp').innerHTML = graf('p'); $('#g-acu').innerHTML = graf('F');

    /* 5 · intervalos abiertos y cerrados */
    var IV = { a: 2, b: 5, li: 'c', ld: 'a' };   /* li: c=[ , a=( , inf=−∞ ; ld: c=] , a=) , inf=+∞ */
    function pintaIV(anima) {
      var W = 600, px = function (x) { return 40 + (x + 5) * 52; }, a = IV.a, b = IV.b, iI = IV.li === 'inf', dI = IV.ld === 'inf';
      if (!iI && !dI && a > b) { var t = a; a = b; b = t; }
      var xa = iI ? 22 : px(a), xb = dI ? W - 22 : px(b), o = '<svg class="anx-svg" viewBox="0 0 ' + W + ' 110" role="img" aria-label="Recta numérica con el intervalo elegido">' + SVGH;
      o += '<line class="eje" x1="16" y1="60" x2="' + (W - 12) + '" y2="60" stroke="#334155" marker-end="url(#anx-fl)" marker-start="url(#anx-fl)"/>';
      for (var x = -5; x <= 5; x++) o += '<line x1="' + px(x) + '" y1="54" x2="' + px(x) + '" y2="66" stroke="#334155"/><text class="t-sm" x="' + px(x) + '" y="86" text-anchor="middle">' + (x < 0 ? '−' + (-x) : x) + '</text>';
      o += '<line class="' + (anima ? 'dib' : '') + '" style="--L:600" x1="' + xa + '" y1="60" x2="' + xb + '" y2="60" stroke="#7048e8" stroke-width="7" stroke-linecap="round"' + (iI ? ' marker-start="url(#anx-fl)"' : '') + (dI ? ' marker-end="url(#anx-fl)"' : '') + '/>';
      if (!iI) o += '<circle class="' + (anima ? 'nace' : '') + '" cx="' + xa + '" cy="60" r="10" fill="' + (IV.li === 'c' ? '#7048e8' : '#fff') + '" stroke="#7048e8" stroke-width="3"/>';
      if (!dI) o += '<circle class="' + (anima ? 'nace' : '') + '" style="--d:.15s" cx="' + xb + '" cy="60" r="10" fill="' + (IV.ld === 'c' ? '#7048e8' : '#fff') + '" stroke="#7048e8" stroke-width="3"/>';
      $('#iv-fig').innerHTML = o + '</svg>';
      var fa = function (n) { return n < 0 ? '−' + (-n) : String(n); };
      var not = (iI ? '(−∞' : (IV.li === 'c' ? '[' : '(') + fa(a)) + ', ' + (dI ? '∞)' : fa(b) + (IV.ld === 'c' ? ']' : ')'));
      var des = iI && dI ? 'x es cualquier número real' : iI ? 'x ' + (IV.ld === 'c' ? '≤' : '<') + ' ' + fa(b) : dI ? 'x ' + (IV.li === 'c' ? '≥' : '>') + ' ' + fa(a) : fa(a) + ' ' + (IV.li === 'c' ? '≤' : '<') + ' x ' + (IV.ld === 'c' ? '≤' : '<') + ' ' + fa(b);
      var tipo = iI || dI ? 'no acotado' : IV.li === 'c' && IV.ld === 'c' ? 'cerrado' : IV.li === 'a' && IV.ld === 'a' ? 'abierto' : 'semiabierto (semicerrado)';
      $('#iv-not').textContent = not; $('#iv-des').innerHTML = 'Desigualdad: <b>' + des + '</b> · intervalo <b>' + tipo + '</b>';
      var ex = []; if (!iI) ex.push(fa(a) + (IV.li === 'c' ? ' <b>sí</b> pertenece: corchete [ y círculo relleno ●' : ' <b>no</b> pertenece: paréntesis ( y círculo vacío ○')); if (!dI) ex.push(fa(b) + (IV.ld === 'c' ? ' <b>sí</b> pertenece: corchete ] y círculo relleno ●' : ' <b>no</b> pertenece: paréntesis ) y círculo vacío ○')); if (iI || dI) ex.push('∞ no es un número: nunca se «alcanza», por eso <b>siempre</b> lleva paréntesis.');
      $('#iv-exp').innerHTML = ex.map(function (s) { return '<li>' + s + '</li>'; }).join('');
      $('#iv-a').value = IV.a; $('#iv-b').value = IV.b; $('#iv-ao').textContent = fa(IV.a); $('#iv-bo').textContent = fa(IV.b); $('#iv-a').disabled = iI; $('#iv-b').disabled = dI;
      $$('#iv-li button').forEach(function (x) { x.classList.toggle('on', x.dataset.v === IV.li); }); $$('#iv-ld button').forEach(function (x) { x.classList.toggle('on', x.dataset.v === IV.ld); });
    }
    $('#iv-a').addEventListener('input', function () { IV.a = +this.value; if (IV.a >= IV.b) { if (IV.a >= 5) IV.a = 4; IV.b = IV.a + 1; } pintaIV(false); }); $('#iv-b').addEventListener('input', function () { IV.b = +this.value; if (IV.b <= IV.a) { if (IV.b <= -5) IV.b = -4; IV.a = IV.b - 1; } pintaIV(false); });
    $('#iv-li').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { IV.li = b.dataset.v; pintaIV(!RM()); } });
    $('#iv-ld').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { IV.ld = b.dataset.v; pintaIV(!RM()); } });
    $('#iv-pre').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var p = b.dataset.p.split(','); IV.li = p[0]; IV.a = +p[1]; IV.b = +p[2]; IV.ld = p[3]; pintaIV(!RM()); });
    pintaIV(false);

    /* 6 · P(X ≤ x) frente a P(X < x) */
    var PQ = { x: 2, op: 'le' };
    function pintaPQ() {
      var x = PQ.x, op = PQ.op, inc = [0, 1, 2, 3].filter(function (v) { return op === 'le' ? v <= x : op === 'lt' ? v < x : op === 'ge' ? v >= x : v > x; }), s = inc.reduce(function (a, v) { return a + P[v]; }, 0);
      var W = 320, gx = function (v) { return 50 + v * 70; }, gy = function (p) { return 170 - p * 140; }, o = '<svg class="anx-svg" viewBox="0 0 ' + W + ' 200" role="img" aria-label="Barras de la FDP con las incluidas resaltadas">' + SVGH + '<line class="eje" x1="20" y1="170" x2="' + (W - 10) + '" y2="170" stroke="#334155"/>';
      [0, 1, 2, 3].forEach(function (v) { var p = P[v] / 8, on = inc.indexOf(v) >= 0; o += '<rect x="' + (gx(v) - 18) + '" y="' + gy(p) + '" width="36" height="' + (170 - gy(p)) + '" rx="3" fill="' + (on ? '#e03131' : '#e2e8f0') + '"/><text class="t-sm" x="' + gx(v) + '" y="188" text-anchor="middle">' + v + '</text><text class="t-sm" x="' + gx(v) + '" y="' + (gy(p) - 5) + '" text-anchor="middle">' + P[v] + '/8</text>'; });
      $('#pq-fig').innerHTML = o + '</svg>';
      var sim = { le: '\\le', lt: '<', ge: '\\ge', gt: '>' }[op], ivs = { le: '(-\\infty,\\,' + x + ']', lt: '(-\\infty,\\,' + x + ')', ge: '[' + x + ',\\,\\infty)', gt: '(' + x + ',\\,\\infty)' }[op];
      $('#pq-res').innerHTML = tex('P(X ' + sim + ' ' + x + ') = ' + (inc.length ? inc.map(function (v) { return 'p(' + v + ')'; }).join('+') + ' = ' : '') + frTex(s, 8), true) + '<p class="mb-1">Valores incluidos: <b>' + (inc.length ? '{' + inc.join(', ') + '}' : 'ninguno') + '</b> · en intervalo: ' + tex('X \\in ' + ivs) + '</p>' +
        (op === 'le' || op === 'lt' ? '<p class="mb-0 small">' + (op === 'le' ? 'Con ≤ el extremo <b>entra</b> (corchete ]): es la acumulada ' + tex('F(' + x + ')') + '.' : 'Con < el extremo <b>no entra</b> (paréntesis ): ' + tex('P(X<' + x + ')=F(' + x + ')-p(' + x + ')=' + frTex(acum[x], 8) + '-' + frTex(P[x], 8) + '=' + frTex(s, 8)) + '.') + ' En una variable <b>discreta</b> la diferencia importa; en una continua no, porque P(X = x) = 0.</p>' : '<p class="mb-0 small">Por el complemento: ' + tex(op === 'gt' ? 'P(X>' + x + ')=1-F(' + x + ')' : 'P(X\\ge ' + x + ')=1-P(X<' + x + ')') + '.</p>');
      $$('#pq-op button').forEach(function (b) { b.classList.toggle('on', b.dataset.v === op); }); $$('#pq-x button').forEach(function (b) { b.classList.toggle('on', +b.dataset.v === x); });
    }
    $('#pq-op').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { PQ.op = b.dataset.v; pintaPQ(); } });
    $('#pq-x').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { PQ.x = +b.dataset.v; pintaPQ(); } });
    pintaPQ();
  }

  document.addEventListener('DOMContentLoaded', function () {
    var c = document.body.dataset.codigo; defsFl(); texAll(document); nav();
    try { if (c === 'EST2-AX01') anexo1(); if (c === 'EST2-AX02') anexo2(); } catch (e) { if (window.console) console.error(e); }
  });
})();
