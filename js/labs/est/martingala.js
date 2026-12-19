/* Est II 1.1 · Sección «Martingala» (checklist.json, verificación 92).
   Mesa de fichas paso a paso, tabla de rachas, esperanza de la estrategia y «¿evento seguro?».
   Fórmulas verificadas con código: E(serie) = b[1 − (2q)^k] = b(1 − q^k) − b(2^k − 1)q^k.
   Arranca en window.DOMContentLoaded DESPUÉS de fdp.js (math(document.body)) para que el signo $ del dinero no se lea como fórmula. */
(function () {
  'use strict';
  function init() {
    var raiz = document.getElementById('sM'); if (!raiz) return;
    var $ = function (s, r) { return (r || raiz).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || raiz).querySelectorAll(s)); };
    var RM = function () { return matchMedia('(prefers-reduced-motion: reduce)').matches; };
    function tex(s, blk) { try { return window.katex ? katex.renderToString(s, { throwOnError: false, displayMode: !!blk }) : s; } catch (e) { return s; } }
    var money = function (x) { var r = Math.round(x * 100) / 100; return (r < 0 ? '−' : '') + '$' + Math.abs(r).toLocaleString('es-MX', { minimumFractionDigits: Number.isInteger(r) ? 0 : 2, maximumFractionDigits: 2 }); };
    var dec = function (x, n) { if (x !== 0 && Math.abs(x) < 0.001) { var m = x.toExponential(2).split('e'); return m[0] + ' × 10<sup>' + m[1].replace('-', '−') + '</sup>'; } return (Math.round(x * Math.pow(10, n || 4)) / Math.pow(10, n || 4)).toLocaleString('es-MX', { maximumFractionDigits: n || 4 }); };
    var PS = { justa: { p: 1 / 2, t: 'Moneda justa', fr: ['1', '2'] }, eur: { p: 18 / 37, t: 'Ruleta europea (rojo)', fr: ['18', '37'] }, ame: { p: 18 / 38, t: 'Ruleta americana (rojo)', fr: ['18', '38'] } };
    var C = function () { var b = Math.max(1, Math.round(+$('#mt-b').value || 10)), L = Math.max(1, +$('#mt-l').value || 500), k = $('#mt-p').value; return { b: b, L: L, key: k, p: PS[k].p, q: 1 - PS[k].p }; };

    /* ---------- 1 · mesa de fichas paso a paso ---------- */
    var nP = 3, paso = -1, tAuto = null;
    var ZX = { tu: 72, mesa: 210, casa: 350 }, BASEY = 228;
    function ficha(x, y, cls, col, st) { return '<g class="mt-f ' + (cls || '') + '"' + (st ? ' style="' + st + '"' : '') + '><ellipse cx="' + x + '" cy="' + (y + 3) + '" rx="11" ry="4.5" fill="#0f172a" opacity=".25"/><ellipse cx="' + x + '" cy="' + y + '" rx="11" ry="4.5" fill="' + col + '" stroke="#fff" stroke-width="1.4" stroke-dasharray="3 2.4"/></g>'; }
    /* pila de n fichas en columnas de 12; 'nuevas' = cuántas de arriba llegan animadas desde dx */
    function pila(cx, n, col, nuevas, dx) {
      if (!n) return '';
      var cols = Math.ceil(n / 12), x0 = cx - (cols - 1) * 11, o = '';
      for (var i = 0; i < n; i++) { var c = Math.floor(i / 12), h = i % 12, mv = nuevas && i >= n - nuevas; o += ficha(x0 + c * 22, BASEY - h * 5.2, mv ? 'mv' : '', col, mv ? '--dx:' + dx + 'px;--d:' + ((i - (n - nuevas)) * 0.025) + 's' : ''); }
      return o;
    }
    function mesa() {
      var c = C(), b = c.b, L = []; for (var i = 0; i < nP; i++) L.push('p'); L.push('g');
      var k = Math.min(paso, nP + 1), o = '<svg class="mt-svg" viewBox="0 0 420 270" role="img" aria-label="Mesa de apuestas con fichas: ' + nP + ' pérdidas seguidas y luego una victoria">';
      o += '<rect x="145" y="40" width="130" height="205" rx="18" fill="#2b8a3e" opacity=".14"/><text class="mt-t" x="' + ZX.tu + '" y="262" text-anchor="middle">Lo que recibes</text><text class="mt-t" x="' + ZX.mesa + '" y="262" text-anchor="middle">Apuesta en la mesa</text><text class="mt-t" x="' + ZX.casa + '" y="262" text-anchor="middle">Se lleva la casa</text>';
      /* pista de rondas */
      L.forEach(function (r, i) { var x = 210 + (i - nP / 2) * 40, hecho = k >= i, act = k === i; o += '<g><circle cx="' + x + '" cy="20" r="14" fill="' + (!hecho ? '#fff' : r === 'g' ? '#2f9e44' : '#e03131') + '" stroke="' + (act ? '#0f172a' : '#94a3b8') + '" stroke-width="' + (act ? 3 : 1.5) + '"/><text class="mt-t" x="' + x + '" y="25" text-anchor="middle" fill="' + (hecho ? '#fff' : '#64748b') + '">' + (hecho ? (r === 'g' ? 'G' : 'P') : i + 1) + '</text></g>'; });
      var anima = !RM();
      if (k < 0) { o += '<text class="mt-t" x="210" y="150" text-anchor="middle">Presiona «Siguiente ronda»</text>'; }
      else if (k <= nP) {
        var ap = Math.pow(2, k), antes = Math.pow(2, k) - 1;
        if (k < nP) { o += pila(ZX.casa, antes + ap, '#e03131', anima ? ap : 0, ZX.mesa - ZX.casa); o += '<text class="mt-t mt-big" x="' + ZX.mesa + '" y="140" text-anchor="middle" fill="#e03131">Pierde ' + money(b * ap) + '</text>'; }
        else { o += pila(ZX.casa, antes, '#e03131', 0, 0); o += pila(ZX.tu, 2 * ap, '#2f9e44', anima ? 2 * ap : 0, ZX.mesa - ZX.tu); o += '<text class="mt-t mt-big" x="' + ZX.mesa + '" y="140" text-anchor="middle" fill="#2f9e44">Recibe ' + money(2 * b * ap) + '</text>'; }
        o += '<text class="mt-t" x="' + ZX.mesa + '" y="68" text-anchor="middle">Ronda ' + (k + 1) + ': ' + money(b * ap) + '</text><text class="mt-t mt-s" x="' + ZX.mesa + '" y="84" text-anchor="middle">' + ap + ' ficha' + (ap > 1 ? 's' : '') + ' de ' + money(b) + '</text>';
      } else {
        var tot = Math.pow(2, nP + 1) - 1;
        o += pila(ZX.casa, tot - Math.pow(2, nP), '#e03131', 0, 0) + pila(ZX.tu, Math.pow(2, nP + 1), '#2f9e44', 0, 0);
        o += '<text class="mt-t mt-big" x="' + ZX.mesa + '" y="120" text-anchor="middle" fill="#e03131">Neto: +' + money(b) + '</text><text class="mt-t" x="' + ZX.mesa + '" y="145" text-anchor="middle">(una sola ficha)</text>';
      }
      $('#mt-fig').innerHTML = o + '</svg>';
      var t;
      if (k < 0) t = 'Cada ficha vale <b>' + money(b) + '</b> (la apuesta inicial b). Elige cuántas veces se pierde antes de ganar y avanza ronda por ronda.';
      else if (k <= nP) { var apu = b * Math.pow(2, k), acum = b * (Math.pow(2, k + 1) - 1); t = '<b>Ronda ' + (k + 1) + '.</b> Apuesta ' + tex('b\\cdot 2^{' + k + '}') + ' = ' + money(apu) + '. Total apostado hasta aquí: ' + tex('b\\,(2^{' + (k + 1) + '}-1)') + ' = ' + money(acum) + '. ' + (k < nP ? '<span class="text-danger fw-bold">Pierde</span>: la regla dice <b>doblar</b>, la siguiente apuesta es ' + money(2 * apu) + '.' : '<span class="text-success fw-bold">Gana</span>: la casa paga 1 a 1, así que recibe ' + money(2 * apu) + ' (su apuesta más otro tanto).'); }
      else { var n1 = nP + 1; t = '<b>Balance de la serie.</b> ' + tex('\\underbrace{b\\cdot 2^{' + n1 + '}}_{\\text{recibe}}-\\underbrace{b\\,(2^{' + n1 + '}-1)}_{\\text{apostó en total}}=b') + ' → recibió ' + money(b * Math.pow(2, n1)) + ', apostó ' + money(b * (Math.pow(2, n1) - 1)) + ': <span class="mt-res">ganancia neta = ' + money(b) + '</span>. No importa cuántas veces haya perdido antes: <b>cada serie ganada deja solo b</b>.'; }
      var lim = c.L, maxAp = b * Math.pow(2, nP); if (maxAp > lim) t += ' <span class="text-danger">⚠ La última apuesta (' + money(maxAp) + ') supera el límite de mesa de ' + money(lim) + ': en un casino real esta serie no se podría jugar.</span>';
      $('#mt-txt').innerHTML = t;
      $('#mt-cnt').textContent = k < 0 ? 'Listo' : k <= nP ? 'Ronda ' + (k + 1) + ' de ' + (nP + 1) : 'Resumen';
      $('#mt-sig').disabled = k > nP;
      $$('#mt-n button').forEach(function (x) { x.classList.toggle('on', +x.dataset.n === nP); });
    }
    $('#mt-n').innerHTML = [0, 1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-n="' + n + '">' + n + '</button>'; }).join('');
    $('#mt-n').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; clearInterval(tAuto); nP = +b.dataset.n; paso = -1; mesa(); });
    $('#mt-sig').addEventListener('click', function () { clearInterval(tAuto); paso = Math.min(nP + 1, paso + 1); mesa(); });
    $('#mt-rei').addEventListener('click', function () { clearInterval(tAuto); paso = -1; mesa(); });
    $('#mt-azar').addEventListener('click', function () {
      clearInterval(tAuto); var c = C(), n = 0; while (n < 5 && Math.random() >= c.p) n++; nP = n; paso = -1; mesa();
      if (RM()) { paso = nP + 1; mesa(); return; }
      tAuto = setInterval(function () { paso++; mesa(); if (paso > nP) clearInterval(tAuto); }, 1100);
    });

    /* ---------- 2 · tabla de rachas ---------- */
    function tabla() {
      var c = C(), b = c.b, q = c.q, just = c.key === 'justa', o = '<div class="mt-tw"><table class="ntb ft mt-tab"><thead><tr><th>Ronda n</th><th>Apuesta ' + tex('b\\cdot2^{n-1}') + '</th><th>Total arriesgado ' + tex('b\\,(2^{n}-1)') + '</th><th>P(perder las n seguidas) = ' + tex('q^{n}') + '</th><th>¿Se puede?</th></tr></thead><tbody>';
      for (var n = 1; n <= 10; n++) {
        var ap = b * Math.pow(2, n - 1), tot = b * (Math.pow(2, n) - 1), pn = Math.pow(q, n), ok = ap <= c.L;
        o += '<tr class="' + (ok ? '' : 'mt-no') + '"><td>' + n + '</td><td>' + money(ap) + '</td><td>' + money(tot) + '</td><td>' + (just ? tex('\\tfrac{1}{' + Math.pow(2, n) + '}') + ' ≈ ' : '') + dec(pn, 4) + '</td><td>' + (ok ? '✓' : '✗ supera ' + money(c.L)) + '</td></tr>';
      }
      $('#mt-tabla').innerHTML = o + '</tbody></table></div>';
    }

    /* ---------- 3 · esperanza ---------- */
    function esperanza() {
      var c = C(), b = c.b, q = c.q, p = c.p, k = +$('#mt-k').value, just = c.key === 'justa', pk = Math.pow(q, k), gan = 1 - pk, perd = b * (Math.pow(2, k) - 1), E = b * (1 - Math.pow(2 * q, k)), E1 = b * (p - q);
      $('#mt-ko').textContent = k;
      var fr = PS[c.key].fr, qfr = just ? '\\tfrac12' : '\\tfrac{' + (+fr[1] - +fr[0]) + '}{' + fr[1] + '}', pfr = '\\tfrac{' + fr[0] + '}{' + fr[1] + '}';
      var h = '<div class="row g-3"><div class="col-lg-6"><div class="mt-card"><h4>Una sola apuesta de b</h4>' + tex('E=b\\cdot p+(-b)\\cdot q=b\\,(p-q)', true) + tex('E=' + b + '\\left(' + (just ? '\\tfrac12-\\tfrac12' : pfr + '-' + qfr) + '\\right)', true) + '<div class="mt-res">' + 'E = ' + money(E1) + (just ? ' → juego justo' : ' por apuesta') + '</div></div></div>';
      h += '<div class="col-lg-6"><div class="mt-card"><h4>Toda la serie (aguantas k = ' + k + ' pérdidas)</h4>' + tex('E=\\underbrace{b\\,(1-q^{k})}_{\\text{gana } b}-\\underbrace{b\\,(2^{k}-1)\\,q^{k}}_{\\text{pierde todo}}=b\\left[1-(2q)^{k}\\right]', true) +
        tex('E=' + b + '\\left[1-\\left(2\\cdot' + qfr + '\\right)^{' + k + '}\\right]', true) + '<div class="mt-res">E = ' + (just ? money(0) : money(E)) + ' por serie</div></div></div></div>';
      /* balanza de contribuciones */
      var A = b * gan, B = perd * pk, M = Math.max(A, B) || 1, W = 260;
      h += '<div class="mt-bal mt-2"><div class="mt-bar"><span class="lab">Lo que aporta ganar: ' + money(b) + ' × ' + dec(gan, 4) + ' = <b>' + dec(A, 4) + '</b></span><span class="bar ok" style="width:' + (A / M * W) + 'px"></span></div><div class="mt-bar"><span class="lab">Lo que resta perder: ' + money(perd) + ' × ' + dec(pk, 4) + ' = <b>' + dec(B, 4) + '</b></span><span class="bar no" style="width:' + (B / M * W) + 'px"></span></div></div>';
      h += '<p class="small mt-2 mb-0">' + (just ? 'Con moneda justa las dos barras <b>miden lo mismo</b> para cualquier k: muchas ganancias pequeñas equilibran una pérdida rara pero enorme. La martingala <b>no cambia</b> la esperanza: sigue siendo 0.' : 'Con la ruleta, 2q &gt; 1, así que ' + tex('(2q)^{k}') + ' crece con k: <b>mientras más dobles, más negativa es la esperanza</b>. Doblar no vence la ventaja de la casa; la hace más grande en pesos.') + '</p>';
      $('#mt-esp').innerHTML = h;
    }

    /* ---------- 4 · ¿evento seguro? ---------- */
    function seguro() {
      var c = C(), q = c.q, b = c.b, W = 600, H = 230, gx = function (k) { return 52 + (k - 1) * 54; }, gy = function (v) { return 190 - v * 150; }, o = '<svg class="mt-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Probabilidad de ganar la serie según cuántas pérdidas aguantas: se acerca a 1 pero nunca llega">';
      [0, .25, .5, .75, 1].forEach(function (v) { o += '<line x1="40" x2="' + (W - 10) + '" y1="' + gy(v) + '" y2="' + gy(v) + '" stroke="#e2e8f0"/><text class="mt-t" x="34" y="' + (gy(v) + 4) + '" text-anchor="end">' + v + '</text>'; });
      o += '<line x1="40" x2="' + (W - 10) + '" y1="' + gy(1) + '" y2="' + gy(1) + '" stroke="#e03131" stroke-width="2" stroke-dasharray="6 4"/><text class="mt-t" x="' + (W - 12) + '" y="' + (gy(1) - 6) + '" text-anchor="end" fill="#e03131">P = 1: evento seguro</text>';
      for (var k = 1; k <= 10; k++) { var v = 1 - Math.pow(q, k); o += '<rect class="' + (RM() ? '' : 'mt-crece') + '" style="--d:' + (k * .06) + 's" x="' + (gx(k) - 17) + '" y="' + gy(v) + '" width="34" height="' + (190 - gy(v)) + '" rx="3" fill="#1c7ed6"/><text class="mt-t" x="' + gx(k) + '" y="206" text-anchor="middle">k=' + k + '</text><text class="mt-t mt-s" x="' + gx(k) + '" y="222" text-anchor="middle">' + money(b * (Math.pow(2, k) - 1)) + '</text>'; }
      o += '<text class="mt-t" x="40" y="16">P(ganar la serie) = 1 − q^k · abajo: capital necesario b(2^k − 1)</text>';
      $('#mt-seg-fig').innerHTML = '<div class="mt-tw"><div class="mt-sw">' + o + '</svg></div></div>';
      var k10 = 1 - Math.pow(q, 10);
      $('#mt-seg-txt').innerHTML = 'Con k = 10 la probabilidad es ' + dec(k10, 6) + ', <b>menor que 1</b>: siempre queda ' + tex('q^{k}>0') + '. Para que fuera un evento seguro haría falta doblar <b>sin fin</b>, es decir, capital infinito y sin límite de mesa.';
    }

    /* cuestionario V/F */
    var Q = [['Con la martingala, ganar la serie es un evento seguro.', 'F', 'P(ganar) = 1 − q^k &lt; 1 con capital finito; un evento seguro tiene P = 1.'],
      ['Con moneda justa, la esperanza de la martingala es 0, igual que apostar siempre lo mismo.', 'V', 'E = b[1 − (2 · ½)^k] = b(1 − 1) = 0.'],
      ['En la ruleta, mientras más veces puedas doblar (k mayor), más se acerca E a 0.', 'F', 'Como 2q &gt; 1, (2q)^k crece y E = b[1 − (2q)^k] se vuelve cada vez más negativa.'],
      ['Cada serie que termina en victoria deja exactamente b de ganancia neta.', 'V', 'b · 2^n − b(2^n − 1) = b.']];
    $('#mt-quiz').innerHTML = Q.map(function (it, i) { return '<div class="mt-q" data-i="' + i + '"><p>' + it[0] + '</p><div class="btn-group btn-group-sm" role="group" aria-label="Verdadero o falso"><button type="button" class="btn btn-outline-dark" data-v="V">Verdadero</button><button type="button" class="btn btn-outline-dark" data-v="F">Falso</button></div><p class="r small mb-0" aria-live="polite"></p></div>'; }).join('');
    $('#mt-quiz').addEventListener('click', function (e) { var bt = e.target.closest('button[data-v]'); if (!bt) return; var q = bt.closest('.mt-q'), it = Q[+q.dataset.i], ok = bt.dataset.v === it[1]; $$('button', q).forEach(function (x) { x.classList.toggle('active', x === bt); }); q.classList.toggle('ok', ok); q.classList.toggle('no', !ok); $('.r', q).innerHTML = (ok ? '✓ Correcto. ' : '✗ Es <b>' + (it[1] === 'V' ? 'verdadero' : 'falso') + '</b>. ') + it[2]; });

    function todo() { mesa(); tabla(); esperanza(); seguro(); }
    ['#mt-b', '#mt-l', '#mt-p'].forEach(function (s) { $(s).addEventListener('input', todo); $(s).addEventListener('change', todo); });
    $('#mt-k').addEventListener('input', esperanza);
    todo();
    window.MT_TEST = { C: C };
  }
  window.addEventListener('DOMContentLoaded', init);
})();
