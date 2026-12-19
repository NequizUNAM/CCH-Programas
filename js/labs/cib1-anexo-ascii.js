/* LABORATORIO · Cibernética y Computación I · Anexo A.2 «Código ASCII» (CIB1-AX02).
   Detalle de cada carácter (tabla oficial 8 × 16 y lista), filtros y búsqueda, y el reto «palabra secreta»:
   binario → hexadecimal → suma binaria de una clave → decimal → ASCII (checklist.json, verificaciones 96 y 98). */
(function () {
  'use strict';
  var C = window.CIB, X = window.MX;
  C.pagina('CIB1-AX02', function () {
    var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
    var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var pad = function (s, n) { s = String(s); while (s.length < n) s = '0' + s; return s; };
    var sub = function (s, b) { return '<span class="nbx b' + b + '"><code>' + esc(s) + '</code><sub>' + b + '</sub></span>'; };

    /* ---------- Detalle de un carácter ---------- */
    function filaDe(n) { return $('#ax-lista tr[data-n="' + n + '"]'); }
    function det(n) {
      var tr = filaDe(n), g = tr.querySelector('.ax-g span').textContent, nom = tr.querySelector('.ax-nom').innerHTML, tipo = tr.dataset.t, b = pad(n.toString(2), 7);
      var col = n >> 4, row = n & 15;
      $('#ax-det').innerHTML = '<div class="ax-det__g ax-' + tipo + '">' + esc(g) + '</div><div class="ax-det__d"><div class="ax-det__nom">' + nom + '</div>' +
        '<div class="ax-det__bits" aria-label="Bits b7 a b1">' + b.split('').map(function (c, i) { return '<span class="' + (i < 3 ? 'c' : 'r') + (c === '1' ? ' on' : '') + '"><b>' + c + '</b><small>b' + (7 - i) + '</small></span>'; }).join('') + '</div>' +
        '<div class="ax-det__v">' + sub(n, 10) + ' = ' + sub(pad(n.toString(16).toUpperCase(), 2), 16) + ' = ' + sub(pad(n.toString(8), 3), 8) + ' = ' + sub(b, 2) + '</div>' +
        '<div class="mx-nota">Posición ' + col + '/' + row + ': columna <span class="b2">' + pad(col.toString(2), 3) + '</span> y fila <span class="b2">' + pad(row.toString(2), 4) + '</span> → ' + col + ' × 16 + ' + row + ' = ' + n + '.' +
        (tipo === 'may' ? ' Su minúscula es ' + String.fromCharCode(n + 32) + ' = ' + n + ' + 32 = ' + (n + 32) + '.' : tipo === 'min' ? ' Su mayúscula es ' + String.fromCharCode(n - 32) + ' = ' + n + ' − 32 = ' + (n - 32) + '.' : tipo === 'dig' ? ' Su valor es ' + n + ' − 48 = ' + (n - 48) + '.' : '') + '</div></div>';
      $$('.ax-sel').forEach(function (x) { x.classList.remove('ax-sel'); });
      $$('[data-n="' + n + '"]').forEach(function (x) { x.classList.add('ax-sel'); });
      $$('#ax-grid th.ax-hl').forEach(function (x) { x.classList.remove('ax-hl'); });
      var hc = $('#ax-grid th[data-col="' + col + '"]'), hr = $('#ax-grid th[data-row="' + row + '"]'); if (hc) hc.classList.add('ax-hl'); if (hr) hr.classList.add('ax-hl');
    }
    ['#ax-grid', '#ax-lista'].forEach(function (s) {
      var t = $(s);
      t.addEventListener('click', function (e) { var c = e.target.closest('[data-n]'); if (c) det(+c.dataset.n); });
      t.addEventListener('keydown', function (e) { var c = e.target.closest('[data-n]'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); det(+c.dataset.n); } });
    });
    det(65);

    /* ---------- Vistas, filtros y búsqueda ---------- */
    $('.ax-vistas').addEventListener('click', function (e) {
      var b = e.target.closest('[data-v]'); if (!b) return;
      $$('.ax-v').forEach(function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
      $$('.ax-panel').forEach(function (p) { p.hidden = p.dataset.vp !== b.dataset.v; });
    });
    var ft = 'todo';
    function filtra() {
      var q = ($('#ax-q').value || '').trim(), ql = q.toLowerCase();
      $$('#ax-lista tbody tr').forEach(function (tr) {
        var n = +tr.dataset.n, okT = ft === 'todo' || tr.dataset.t === ft, okQ = true;
        if (q) {
          var g = tr.querySelector('.ax-g span').textContent, nom = tr.querySelector('.ax-nom').textContent.toLowerCase();
          okQ = String(n) === q || pad(n.toString(16), 2).toLowerCase() === ql || (q.length === 1 && g === q) || (q.length > 1 && (g.toLowerCase() === ql || nom.indexOf(ql) >= 0)) || (/^[01]{7}$/.test(q) && pad(n.toString(2), 7) === q);
        }
        tr.hidden = !(okT && okQ);
      });
    }
    $('.ax-filtros').addEventListener('click', function (e) { var b = e.target.closest('[data-ft]'); if (!b) return; ft = b.dataset.ft; $$('.ax-f').forEach(function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); }); filtra(); });
    $('#ax-q').addEventListener('input', filtra);

    /* ---------- Reto: la palabra secreta ---------- */
    var FIJOS = [{ w: 'Binario', k: 10 }, { w: 'ASCII', k: 7 }, { w: 'Byte', k: 13 }, { w: 'Hola', k: 18 }, { w: 'CCH', k: 25 }];
    var PAL = ['Bit', 'Nibble', 'Memoria', 'Teclado', 'Codigo', 'Datos', 'Robot', 'Sistema', 'Algoritmo', 'Pixel', 'Logica', 'Java', 'Bucle', 'Circuito', 'Compuerta'];
    var RT = null;
    /* Un reto: cada letra L con código c se da como b = c − k en binario; la respuesta es b + k = c */
    function crea(w, k) {
      return { w: w, k: k, kb: k.toString(2), nums: w.split('').map(function (ch) { var c = ch.charCodeAt(0), b = c - k; return { ch: ch, c: c, b: b, bb: b.toString(2), hx: b.toString(16).toUpperCase(), S: C.suma(b.toString(2), k.toString(2), 2) }; }), sel: 0 };
    }
    function verifica(r) { return r.nums.every(function (x) { return parseInt(x.S.res, 2) === x.c && x.b > 0 && String.fromCharCode(parseInt(x.S.res, 2)) === x.ch; }); }
    function botones() {
      $('#ax-retos').innerHTML = FIJOS.map(function (f, i) { return '<button type="button" class="ax-f' + (RT && RT.fijo === i ? ' on' : '') + '" data-rf="' + i + '" aria-pressed="' + (RT && RT.fijo === i) + '">' + (i + 1) + '</button>'; }).join('');
    }
    function pinta() {
      var r = RT, box = $('#ax-reto');
      var filas = r.nums.map(function (x, i) {
        return '<tr data-i="' + i + '"><th scope="row">' + (i + 1) + '</th><td class="b2 mono">' + x.bb + '</td>' +
          '<td><input class="ax-in" data-c="hx" aria-label="Hexadecimal del número ' + (i + 1) + '" autocomplete="off" spellcheck="false"></td>' +
          '<td class="b2 mono ax-k">+ ' + r.kb + '</td>' +
          '<td><input class="ax-in ax-in--l" data-c="rb" aria-label="Resultado binario del número ' + (i + 1) + '" autocomplete="off" spellcheck="false" inputmode="numeric"></td>' +
          '<td><input class="ax-in" data-c="dc" aria-label="Decimal del número ' + (i + 1) + '" autocomplete="off" inputmode="numeric"></td>' +
          '<td><input class="ax-in ax-in--s" data-c="lt" maxlength="1" aria-label="Letra del número ' + (i + 1) + '" autocomplete="off" spellcheck="false"></td></tr>';
      }).join('');
      box.innerHTML = '<article class="tarjeta ax-enun"><h3>' + (r.fijo != null ? 'Reto ' + (r.fijo + 1) : r.propio ? 'Reto propio' : 'Reto al azar') + ' · planteamiento</h3>' +
        '<p>Descubre la palabra secreta. Serie de números en <b class="b2">binario</b>:</p><div class="ax-serie">' + r.nums.map(function (x) { return '<span>' + x.bb + '</span>'; }).join('') + '</div>' +
        '<p class="mb-1">Clave que se suma a cada número: <b class="b2 mono">' + r.kb + '</b><sub>2</sub>.</p><p class="mx-nota mb-0">Llena la tabla (el hexadecimal y el binario sin ceros a la izquierda) y escribe la palabra. Las mayúsculas y minúsculas cuentan: tienen códigos distintos.</p></article>' +
        '<div class="tabla-wrap"><table class="ax-fill" id="ax-fill"><thead><tr><th scope="col">#</th><th scope="col" class="nb-c2">Binario dado</th><th scope="col" class="nb-c16">1 · Hexadecimal</th><th scope="col" class="nb-c2">2 · + clave</th><th scope="col" class="nb-c2">Resultado (binario)</th><th scope="col" class="nb-c10">3 · Decimal</th><th scope="col">4 · Letra</th></tr></thead><tbody>' + filas + '</tbody></table></div>' +
        '<div class="ax-palabra"><label>5 · Palabra secreta <input id="ax-word" autocomplete="off" spellcheck="false"></label><button type="button" class="btn-lab" id="ax-check"><i class="bi bi-check2-circle" aria-hidden="true"></i> Comprobar</button><button type="button" class="btn-lab btn-lab--sec" id="ax-ver" aria-expanded="false"><i class="bi bi-eye" aria-hidden="true"></i> Ver solución paso a paso</button></div>' +
        '<p class="ax-fb" id="ax-fb" aria-live="polite"></p><div id="ax-sol" hidden></div>';
      botones();
    }
    function nrm(s) { return String(s || '').trim().toUpperCase().replace(/^0+(?=.)/, ''); }
    function comprueba() {
      var ok = 0, tot = 0;
      $$('#ax-fill tbody tr').forEach(function (tr) {
        var x = RT.nums[+tr.dataset.i];
        var esp = { hx: x.hx, rb: x.S.res.replace(/^0+(?=.)/, ''), dc: String(x.c), lt: x.ch };
        $$('.ax-in', tr).forEach(function (inp) {
          var c = inp.dataset.c, v = inp.value.trim(), bien = c === 'lt' ? v === esp.lt : nrm(v) === nrm(esp[c]);
          tot++; if (bien) ok++;
          inp.classList.toggle('bien', bien && v !== ''); inp.classList.toggle('mal', !bien && v !== '');
        });
      });
      var w = $('#ax-word').value.trim(), wok = w === RT.w;
      $('#ax-word').classList.toggle('bien', wok); $('#ax-word').classList.toggle('mal', !wok && w !== '');
      var fb = $('#ax-fb');
      fb.className = 'ax-fb ' + (wok && ok === tot ? 'ok' : 'no');
      fb.innerHTML = wok && ok === tot ? '<i class="bi bi-trophy-fill" aria-hidden="true"></i> ¡Excelente! Descubriste la palabra <b>' + esc(RT.w) + '</b> y todas las casillas son correctas.'
        : (wok ? '<i class="bi bi-check-circle-fill" aria-hidden="true"></i> La palabra es correcta. ' : '') + 'Casillas correctas: <b>' + ok + ' de ' + tot + '</b>.' + (wok ? '' : ' Revisa las casillas en rojo.');
    }
    function solucion() {
      var r = RT, x = r.nums[r.sel], bits = x.S.res.replace(/^0+(?=.)/, ''), L = bits.length;
      var pes = bits.split('').map(function (c, i) { return c === '1' ? Math.pow(2, L - 1 - i) : 0; }).filter(Boolean);
      var res = '<div class="tabla-wrap"><table class="ax-res"><thead><tr><th>#</th><th>Binario</th><th>Hex</th><th>+ ' + r.kb + '</th><th>Resultado</th><th>Decimal</th><th>Letra</th></tr></thead><tbody>' +
        r.nums.map(function (y, i) { return '<tr class="' + (i === r.sel ? 'on' : '') + '" data-sel="' + i + '" tabindex="0"><td>' + (i + 1) + '</td><td class="b2 mono">' + y.bb + '</td><td class="b16 mono">' + y.hx + '</td><td class="b2 mono">' + r.kb + '</td><td class="b2 mono">' + y.S.res + '</td><td class="b10 mono">' + y.c + '</td><td class="ax-r">' + esc(y.ch) + '</td></tr>'; }).join('') +
        '</tbody></table></div><p class="ax-ans">Palabra secreta: <b>' + esc(r.w) + '</b></p>';
      var pasos = '<h4 class="ax-sh">Procedimiento detallado del número ' + (r.sel + 1) + ' (' + x.bb + '<sub>2</sub>) <small>· pulsa una fila de la tabla para ver otro</small></h4>' +
        '<div class="step-box"><span class="step-num">1</span><b>Binario → hexadecimal:</b> agrupa de 4 en 4 desde la derecha.' + C.gruposHTML(x.bb, 4) + '<div class="result-line mt-2">' + x.bb + '<sub>2</sub> = ' + x.hx + '<sub>16</sub></div></div>' +
        '<div class="step-box"><span class="step-num">2</span><b>Suma binaria:</b> ' + x.bb + ' + ' + r.kb + ', columna por columna de derecha a izquierda (1 + 1 = 10: se escribe 0 y se lleva 1).' + C.sumaHTML(x.S, 2) +
        '<ol class="small mt-2 mb-0">' + x.S.pasos.map(function (p) { return '<li>Columna ' + (p.col + 1) + ': ' + p.da + ' + ' + p.db + (p.c ? ' + ' + p.c + ' (acarreo)' : '') + ' = ' + p.s + ' → escribe <b>' + p.d + '</b>' + (p.nc ? ', lleva 1' : '') + '</li>'; }).join('') + '</ol></div>' +
        '<div class="step-box"><span class="step-num">3</span><b>Binario → decimal:</b> suma los pesos donde hay un 1.<div class="result-line mt-2">' + bits + '<sub>2</sub> = ' + pes.join(' + ') + ' = ' + x.c + '</div></div>' +
        '<div class="step-box"><span class="step-num">4</span><b>Tabla ASCII:</b> ' + (x.c >= 65 && x.c <= 90 ? x.c + ' está entre 65 (A) y 90 (Z): es <b>mayúscula</b>; ' + x.c + ' − 64 = ' + (x.c - 64) + ', la letra número ' + (x.c - 64) + ' del alfabeto inglés.' : x.c + ' está entre 97 (a) y 122 (z): es <b>minúscula</b>; ' + x.c + ' − 96 = ' + (x.c - 96) + ', la letra número ' + (x.c - 96) + ' del alfabeto inglés.') +
        ' <button type="button" class="ax-link" data-ir="' + x.c + '">Verla en la tabla</button><div class="result-line mt-2">' + x.c + ' → <span class="ax-r">' + esc(x.ch) + '</span> (comprobación: ' + x.c + ' = ' + x.c.toString(16).toUpperCase() + '<sub>16</sub>, ' + x.hx + '<sub>16</sub> + ' + r.k.toString(16).toUpperCase() + '<sub>16</sub> = ' + x.c.toString(16).toUpperCase() + '<sub>16</sub> ✔)</div></div>';
      $('#ax-sol').innerHTML = res + pasos;
    }
    function carga(r) { RT = r; if (!verifica(r)) { console.error('Reto inconsistente', r); } pinta(); }
    $('#ax-retos').addEventListener('click', function (e) { var b = e.target.closest('[data-rf]'); if (!b) return; var f = FIJOS[+b.dataset.rf], r = crea(f.w, f.k); r.fijo = +b.dataset.rf; carga(r); });
    $('#ax-azar').addEventListener('click', function () { var w, k = 1 + Math.floor(Math.random() * 31); do { w = PAL[Math.floor(Math.random() * PAL.length)]; } while (RT && RT.w === w); if (Math.random() < 0.4) w = w.toUpperCase(); carga(crea(w, k)); });
    $('#ax-crear').addEventListener('submit', function (e) {
      e.preventDefault(); var w = $('#ax-pal').value.trim(), k = +$('#ax-k').value, m = $('#ax-crear-msg');
      if (!/^[A-Za-z]{1,10}$/.test(w)) { m.textContent = 'Usa solo letras sin acento (A–Z, a–z), de 1 a 10.'; return; }
      if (!Number.isInteger(k) || k < 1 || k > 31) { m.textContent = 'La clave debe ser un entero de 1 a 31.'; return; }
      m.textContent = ''; var r = crea(w, k); r.propio = true; carga(r); $('#ax-reto').scrollIntoView({ block: 'start' });
    });
    $('#ax-reto').addEventListener('click', function (e) {
      if (e.target.closest('#ax-check')) comprueba();
      var v = e.target.closest('#ax-ver');
      if (v) { var s = $('#ax-sol'), abre = s.hidden; s.hidden = !abre; v.setAttribute('aria-expanded', abre); v.innerHTML = abre ? '<i class="bi bi-eye-slash" aria-hidden="true"></i> Ocultar solución' : '<i class="bi bi-eye" aria-hidden="true"></i> Ver solución paso a paso'; if (abre) solucion(); }
      var t = e.target.closest('[data-sel]'); if (t) { RT.sel = +t.dataset.sel; solucion(); }
      var ir = e.target.closest('[data-ir]'); if (ir) { det(+ir.dataset.ir); $('#ax-det').scrollIntoView({ block: 'center' }); }
    });
    $('#ax-reto').addEventListener('keydown', function (e) { var t = e.target.closest('[data-sel]'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); RT.sel = +t.dataset.sel; solucion(); } if (e.key === 'Enter' && e.target.matches('.ax-in, #ax-word')) comprueba(); });
    var r0 = crea(FIJOS[0].w, FIJOS[0].k); r0.fijo = 0; carga(r0);
    window.AX_TEST = { crea: crea, verifica: verifica };
  });
})();
