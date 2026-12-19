/* LABORATORIOS · Cibernética y Computación I · Unidad 2 (temáticas 2.1 a 2.15).
   Conversiones (escalera), tipos de datos, aritmética en columnas, álgebra de Boole, Karnaugh y circuitos.
   Base: páginas del Aula «conversiones», «operaciones básicas con binarios», «compuertas lógicas» y «protoboard». */
(function () {
  'use strict';
  var X = window.MX, C = window.CIB, $ = X.$, $$ = X.$$, el = X.el, esc = X.esc, R = X.R, M = X.M, MD = X.MD;
  var banco = function (gens) { X.banco('#banco-ejercicios', gens, { color: '#7B3FA0' }); };
  var NB = C.nombreBase, DIG = C.DIG;
  var sub = function (s, b) { return '<span class="text-nowrap nbx b' + b + '"><code>' + esc(s) + '</code><sub>' + b + '</sub></span>'; }; /* color por base (punto 38) */
  var limpia = function (s) { return String(s).trim().toUpperCase().replace(/\s+/g, ''); };
  var sinCeros = function (s) { return String(s).replace(/^0+(?=.)/, ''); };
  var pad = function (s, n) { s = String(s); while (s.length < n) s = '0' + s; return s; };
  /* interruptores para variables booleanas */
  function interruptores(box, vs, env, cb) {
    box.innerHTML = vs.map(function (v) { return '<button type="button" class="sw' + (env[v] ? ' on' : '') + '" data-v="' + v + '" aria-pressed="' + (env[v] ? 'true' : 'false') + '">' + v + ' = ' + (env[v] ? 1 : 0) + '</button>'; }).join('');
    box.onclick = function (e) { var b = e.target.closest('[data-v]'); if (!b) return; var v = b.dataset.v; env[v] = env[v] ? 0 : 1; b.classList.toggle('on', !!env[v]); b.setAttribute('aria-pressed', env[v] ? 'true' : 'false'); b.textContent = v + ' = ' + env[v]; cb(env); };
  }
  function parseSeguro(s) { try { return { ast: C.parse(s) }; } catch (e) { return { err: e.message }; } }
  function equivalentes(a, b) { var vs = C.vars(a).concat(C.vars(b)).filter(function (v, i, A) { return A.indexOf(v) === i; }).sort(); return C.filas(vs).every(function (r) { return C.ev(a, r.env) === C.ev(b, r.env); }); }
  function listaNums(s, max) { var L = String(s || '').split(/[\s,;]+/).filter(Boolean).map(Number); if (L.some(function (x) { return !Number.isInteger(x) || x < 0 || x >= max; })) return null; return L.filter(function (x, i) { return L.indexOf(x) === i; }).sort(function (a, b) { return a - b; }); }
  var VS = function (n) { return 'ABCD'.slice(0, n).split(''); };

  /* ================= 2.1 Sistemas de numeración ================= */
  function rutaConv(s, de, a) {
    var v = C.valor(s, de), P = [], fig = [];
    if (de === a) { P.push(['Misma base', 'El número ya está en ' + NB(a) + '.']); fig.push(''); return { P: P, fig: fig, res: s }; }
    if (de === 10) {
      var L = C.divisiones(v, a);
      P.push(['Método', 'De decimal a ' + NB(a) + ': <b>divisiones sucesivas entre ' + a + '</b>. Cada residuo es un dígito.']); fig.push(C.escalera(v, a, 0));
      L.forEach(function (d, i) { P.push(['División ' + (i + 1), M(d.n + '\\div ' + a + '=' + d.q) + ', residuo ' + M(DIG[d.r]) + (a === 16 && d.r > 9 ? ' (' + d.r + ')' : '') + (d.q === 0 ? '. El cociente es 0: se termina.' : '.')]); fig.push(C.escalera(v, a, i + 1)); });
      P.push(['Lectura', 'Se leen los residuos de abajo hacia arriba: ' + sub(C.aBase(v, a), a) + '.']); fig.push(C.escalera(v, a));
    } else if (a === 10) {
      var T = C.posicionalTex(s, de);
      P.push(['Método', 'De ' + NB(de) + ' a decimal: <b>valor posicional</b>. Cada dígito se multiplica por su peso ' + M(de + '^k') + '.']); fig.push(C.tablaPesos(s, de));
      P.push(['Suma de aportes', MD(T.tex)]); fig.push(C.tablaPesos(s, de));
    } else if (de === 2) {
      var k = a === 8 ? 3 : 4;
      P.push(['Método', 'De binario a ' + NB(a) + ': como ' + M(a + '=2^' + k) + ', se agrupan los bits de ' + k + ' en ' + k + ' <b>desde la derecha</b>.']); fig.push(C.gruposHTML(s, k));
      P.push(['Cada grupo, un dígito', C.grupos(s, k).map(function (g) { return '<code>' + g + '</code> → ' + DIG[parseInt(g, 2)]; }).join(' · ')]); fig.push(C.gruposHTML(s, k));
    } else if (a === 2) {
      var k2 = de === 8 ? 3 : 4;
      P.push(['Método', 'De ' + NB(de) + ' a binario: cada dígito se sustituye por sus ' + k2 + ' bits.']); fig.push('');
      P.push(['Sustitución', s.split('').map(function (d) { return d + ' → <code>' + pad(DIG.indexOf(d).toString(2), k2) + '</code>'; }).join(' · ') + '. Se quitan los ceros a la izquierda.']); fig.push('');
    } else {
      var bin = C.aBase(v, 2), k3 = a === 8 ? 3 : 4, k4 = de === 8 ? 3 : 4;
      P.push(['Método', 'Entre ' + NB(de) + ' y ' + NB(a) + ' se pasa <b>por binario</b>.']); fig.push('');
      P.push(['A binario', s.split('').map(function (d) { return d + ' → <code>' + pad(DIG.indexOf(d).toString(2), k4) + '</code>'; }).join(' · ') + ' ⇒ ' + sub(bin, 2)]); fig.push('');
      P.push(['Agrupar de ' + k3 + ' en ' + k3, C.grupos(bin, k3).map(function (g) { return '<code>' + g + '</code> → ' + DIG[parseInt(g, 2)]; }).join(' · ')]); fig.push(C.gruposHTML(bin, k3));
    }
    var res = C.aBase(v, a);
    P.push(['Resultado', sub(s, de) + ' = ' + sub(res, a) + (de !== 10 && a !== 10 ? ' (= ' + v + '<sub>10</sub>)' : '')]); fig.push(fig[fig.length - 1]);
    return { P: P, fig: fig, res: res, v: v };
  }
  C.pagina('CIB1-U2-T01', function () {
    X.ejemplo({
      raiz: '#ej-conv', id: 'CIB1-U2-T01-conv', propuesta: { n: '173', de: '10', a: '2' },
      validar: function (d) { var s = limpia(d.n), b = +d.de; if (!C.valido(s, b)) return 'En ' + NB(b) + ' solo se usan los dígitos ' + DIG.slice(0, b).split('').join(', ') + '.'; if (C.valor(s, b) > 1e9) return 'Usa un número menor que mil millones.'; return null; },
      preparar: function (d) { var s = sinCeros(limpia(d.n)); var r = rutaConv(s, +d.de, +d.a); r.s = s; r.de = +d.de; r.a = +d.a; return r; },
      resumen: function (r) { return sub(r.s, r.de) + ' = <b>' + sub(r.res, r.a) + '</b>'; },
      pasos: function (r) { return r.P; },
      dibujar: function (r, i, raiz) { $('#conv-fig', raiz).innerHTML = r.fig[Math.max(0, i)] || ''; }
    });
    /* Tabla de equivalencias interactiva (punto 38): rango 0–15/31/63, filas que se colorean al pasar el puntero y lectura de la fila */
    var lee = $('#nb-lee'), fija = null;
    function leeFila(n) {
      if (n == null) { lee.innerHTML = 'Pasa el puntero por una fila para ver cómo se lee.'; return; }
      var b = n.toString(2), ap = b.split('').map(function (c, i) { return c === '1' ? Math.pow(2, b.length - 1 - i) : 0; }).filter(Boolean);
      lee.innerHTML = '<b class="b10">' + n + '</b><sub>10</sub> = ' + sub(b, 2) + ' = ' + sub(n.toString(8), 8) + ' = ' + sub(n.toString(16).toUpperCase(), 16) +
        ' · pesos encendidos: ' + (ap.length ? ap.join(' + ') + ' = ' + n : 'ninguno (0)');
    }
    function tablaEq(max) {
      var bl = max <= 15 ? 4 : max <= 31 ? 5 : 6, f = '';
      for (var n = 0; n <= max; n++) {
        var bin = pad(n.toString(2), bl), hx = n.toString(16).toUpperCase();
        var pes = bin.split('').map(function (c, i) { return c === '1' ? Math.pow(2, bl - 1 - i) : null; }).filter(function (x) { return x !== null; });
        var exTxt = n === 0 ? 'Todos los bits en 0 = 0' : pes.join(' + ') + ' = ' + n;
        f += '<tr data-n="' + n + '" tabindex="0"><td class="fw-bold b10">' + n + '</td><td class="mono" data-bs-toggle="popover" data-bs-trigger="hover" data-bs-placement="top" data-bs-title="Pesos activos" data-bs-content="' + exTxt + '">' + bin.split('').map(function (c) { return '<span class="' + (c === '1' ? 'bit-on' : 'bit-off') + '">' + c + '</span>'; }).join('') + '</td><td class="fw-bold b8">' + n.toString(8) + '</td><td>' + (n >= 10 ? '<span class="hex-letter fw-bold" data-bs-toggle="tooltip" title="' + hx + ' vale ' + n + '">' + hx + '</span>' : '<span class="fw-bold b16">' + hx + '</span>') + '</td></tr>';
      }
      $$('#tabla-eq16 [data-bs-toggle]').forEach(function (x) { var p = bootstrap.Popover.getInstance(x) || bootstrap.Tooltip.getInstance(x); if (p) p.dispose(); });
      $('#tabla-eq16').innerHTML = '<div class="tabla-wrap table-eq"><table class="nb-eq"><thead><tr><th scope="col" class="nb-c10"><i class="bi bi-123" aria-hidden="true"></i> Decimal <small>(base 10)</small></th><th scope="col" class="nb-c2"><i class="bi bi-toggles" aria-hidden="true"></i> Binario <small>(base 2)</small></th><th scope="col" class="nb-c8"><i class="bi bi-hash" aria-hidden="true"></i> Octal <small>(base 8)</small></th><th scope="col" class="nb-c16"><i class="bi bi-type" aria-hidden="true"></i> Hexadecimal <small>(base 16)</small></th></tr></thead><tbody>' + f + '</tbody></table></div>';
      $$('#tabla-eq16 [data-bs-toggle="popover"]').forEach(function (x) { new bootstrap.Popover(x); });
      $$('#tabla-eq16 [data-bs-toggle="tooltip"]').forEach(function (x) { new bootstrap.Tooltip(x); });
      fija = null; leeFila(null);
    }
    $$('.nb-pesos[data-bs-toggle="popover"]').forEach(function (x) { new bootstrap.Popover(x); });
    var eqBox = $('#tabla-eq16');
    eqBox.addEventListener('mouseover', function (e) { var tr = e.target.closest('tr[data-n]'); if (tr) leeFila(+tr.dataset.n); });
    eqBox.addEventListener('focusin', function (e) { var tr = e.target.closest('tr[data-n]'); if (tr) leeFila(+tr.dataset.n); });
    eqBox.addEventListener('mouseleave', function () { leeFila(fija); });
    function marca(tr) { var on = tr.classList.contains('sel'); $$('tr.sel', eqBox).forEach(function (r) { r.classList.remove('sel'); }); if (!on) tr.classList.add('sel'); fija = on ? null : +tr.dataset.n; leeFila(fija); }
    eqBox.addEventListener('click', function (e) { var tr = e.target.closest('tr[data-n]'); if (tr) marca(tr); });
    eqBox.addEventListener('keydown', function (e) { var tr = e.target.closest('tr[data-n]'); if (tr && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); marca(tr); } });
    $('.nb-rango').addEventListener('click', function (e) { var b = e.target.closest('[data-max]'); if (!b) return; $$('.nb-rango button').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); tablaEq(+b.dataset.max); });
    tablaEq(15);

    /* Tarjetas por sistema y ventana «Ver ejemplo» (punto 95: réplica de conversiones.html del autor: «Antes de empezar», pestañas
       por destino, tablas de pasos, método de la escalera animado, agrupación y sustitución con fichas; adaptado: se puede cambiar el sistema de origen) */
    var ORD = [2, 8, 10, 16], NOMB = { 2: 'Binario', 8: 'Octal', 10: 'Decimal', 16: 'Hexadecimal' }, ICO = { 2: 'bi-toggles', 8: 'bi-hash', 10: 'bi-123', 16: 'bi-type' };
    var DIGS = { 2: '0 y 1', 8: '0 al 7', 10: '0 al 9', 16: '0-9 y A-F (A=10 … F=15)' };
    var INFO = {
      2: { what: 'Es el idioma del hardware: cada bit es un interruptor apagado (0) o encendido (1).', weights: '128 · 64 · 32 · 16 · 8 · 4 · 2 · 1', tip: 'Memoriza los pesos 128-64-32-16-8-4-2-1 y suma solo donde haya un 1.' },
      8: { what: 'Cada dígito octal equivale exactamente a 3 bits, por eso abrevia el binario.', weights: '8<sup>3</sup>=512 · 8<sup>2</sup>=64 · 8<sup>1</sup>=8 · 8<sup>0</sup>=1', tip: 'Un dígito = 3 bits con pesos 4-2-1. Ejemplo: 5 = 4 + 1 = 101.' },
      10: { what: 'El sistema de todos los días, con diez dígitos. Cada posición vale 10 veces la anterior.', weights: '10<sup>3</sup>=1000 · 10<sup>2</sup>=100 · 10<sup>1</sup>=10 · 10<sup>0</sup>=1', tip: 'Para salir del decimal: divide entre la base destino y lee los residuos de abajo hacia arriba.' },
      16: { what: 'Cada dígito hexadecimal equivale exactamente a 4 bits. Usa letras para 10 a 15.', weights: '16<sup>3</sup>=4096 · 16<sup>2</sup>=256 · 16<sup>1</sup>=16 · 16<sup>0</sup>=1', tip: 'Un dígito = 4 bits con pesos 8-4-2-1. A=10, B=11, C=12, D=13, E=14, F=15.' }
    };
    var sb = function (s, b) { return s + '<sub>' + b + '</sub>'; };
    $$('[data-nb-eq]').forEach(function (s) { var p = s.dataset.nbEq.split('|'), b = +p[0], v = C.valor(p[1], b); s.innerHTML = '= ' + ORD.filter(function (t) { return t !== b; }).map(function (t) { return sub(C.aBase(v, t), t); }).join(' = '); });

    /* ----- Método de la escalera (divisiones sucesivas), animado paso a paso ----- */
    function stairData(n, b) { var qs = [n], rs = []; while (qs[qs.length - 1] > 0) { var q = qs[qs.length - 1]; rs.push(q % b); qs.push(Math.floor(q / b)); } return { qs: qs, rs: rs, m: rs.length }; }
    function stairInner(n, b, k) {
      var S = stairData(n, b), qs = S.qs, rs = S.rs, m = S.m, done = k > m, kk = Math.min(k, m), cells = [];
      function put(row, col, cls, html, vis, cur) { cells.push('<div class="' + cls + (vis ? ' on' : '') + (cur ? ' cur' : '') + '" style="grid-row:' + (row + 1) + ';grid-column:' + (col + 1) + '">' + html + '</div>'); }
      put(0, 0, 'st-q', qs[0], true, kk === 0 && !done);
      for (var i = 0; i < m; i++) {
        var vis = kk >= i + 1, cur = kk === i + 1 && !done;
        put(i, i + 1, 'st-d', b, vis, cur);
        put(i + 1, i, 'st-r' + (done ? ' hl' : ''), '<span>' + DIG[rs[i]] + '</span>', vis, cur);
        put(i + 1, i + 1, 'st-q' + (qs[i + 1] === 0 ? ' zero' : ''), qs[i + 1], vis, cur);
      }
      var cols = m + 1, small = m > 9, cap;
      if (kk === 0) cap = 'Empieza con el número que quieres convertir: <b>' + n + '</b>. Lo vas a dividir entre la base <b class="st-red">' + b + '</b> (el divisor se coloca a la derecha).';
      else if (!done) { var j = kk - 1, r = rs[j]; cap = '<b>' + qs[j] + ' ÷ ' + b + ' = ' + qs[j + 1] + '</b> y sobra <b>' + r + '</b>' + (r > 9 ? ' (= <b>' + DIG[r] + '</b>)' : '') + '. El cociente <b>' + qs[j + 1] + '</b> baja a la siguiente fila y el residuo <b>' + DIG[r] + '</b> se encierra en un círculo. Comprobación: ' + b + ' × ' + qs[j + 1] + ' + ' + r + ' = ' + qs[j] + ' ✔' + (qs[j + 1] === 0 ? ' · el cociente llegó a 0, ¡se acabó!' : ''); }
      else cap = 'Con el cociente en 0 terminamos. Ahora <b>lee los residuos encerrados de abajo hacia arriba</b> (flecha azul): el último residuo es el dígito de más a la izquierda.';
      var cw = small ? 2.7 : 3.4;
      var arrow = done && m > 1 ? '<div class="stair-arrow" style="width:' + (cols * cw) + 'rem"><svg style="width:100%;height:100%;display:block" viewBox="0 0 ' + cols + ' 1" preserveAspectRatio="none" aria-hidden="true"><path d="M ' + (m - 0.5) + ' 0.05 Q ' + ((m - 1) / 2 + 0.5) + ' 1.6 0.5 0.15" fill="none" stroke="#1c7ed6" stroke-width="3" vector-effect="non-scaling-stroke"/></svg><span class="st-ah" style="left:' + (0.5 * cw - 0.55) + 'rem">▲</span></div>' : '';
      var res = done ? '<div class="stair-res">' + n + '<sub>10</sub> = <b>' + rs.slice().reverse().map(function (x) { return DIG[x]; }).join('') + '</b><sub>' + b + '</sub></div>' : '';
      return '<div class="stair-ctl"><button type="button" class="btn btn-sm btn-outline-dark" data-st="first" aria-label="Reiniciar"><i class="bi bi-skip-start-fill" aria-hidden="true"></i></button><button type="button" class="btn btn-sm btn-outline-dark" data-st="prev"' + (kk === 0 && !done ? ' disabled' : '') + '><i class="bi bi-chevron-left" aria-hidden="true"></i> Anterior</button><button type="button" class="btn btn-sm btn-primary" data-st="next"' + (done ? ' disabled' : '') + '>Siguiente <i class="bi bi-chevron-right" aria-hidden="true"></i></button><button type="button" class="btn btn-sm btn-success" data-st="play"><i class="bi bi-play-fill" aria-hidden="true"></i> Animar</button><button type="button" class="btn btn-sm btn-outline-secondary" data-st="all">Ver todo</button><span class="small text-muted ms-auto">Paso ' + Math.min(k, m + 1) + ' de ' + (m + 1) + '</span></div>' +
        '<div class="stair-scroll"><div class="stair' + (small ? ' small' : '') + '" style="--cols:' + cols + '" role="img" aria-label="Escalera de divisiones de ' + n + ' entre ' + b + '">' + cells.join('') + '</div>' + arrow + '</div><div class="stair-cap" aria-live="polite">' + cap + '</div>' + res;
    }
    function stairHTML(n, b) { var m = stairData(n, b).m; return '<div class="stair-box" data-n="' + n + '" data-b="' + b + '" data-k="' + (m + 1) + '">' + stairInner(n, b, m + 1) + '</div>'; }
    var stairT = new WeakMap();
    function stairGo(box, act) {
      var n = +box.dataset.n, b = +box.dataset.b, m = stairData(n, b).m, k = +box.dataset.k;
      function stop() { var t = stairT.get(box); if (t) { clearInterval(t); stairT.delete(box); } }
      function set(v) { k = Math.max(0, Math.min(m + 1, v)); box.dataset.k = k; box.innerHTML = stairInner(n, b, k); }
      if (act === 'play') { if (stairT.get(box)) { stop(); return; } set(0); stairT.set(box, setInterval(function () { if (!box.isConnected || k >= m + 1) { stop(); return; } set(k + 1); }, 1100)); return; }
      stop();
      if (act === 'first') set(0); else if (act === 'prev') set(k - 1); else if (act === 'next') set(k + 1); else if (act === 'all') set(m + 1);
    }

    /* ----- Generadores de pasos (como en la página de referencia) ----- */
    var step = function (k, html) { return '<div class="step-box"><span class="step-num">' + k + '</span>' + html + '</div>'; };
    function stepsToDecimal(str, b) {
      var n = str.length, rows = '', terms = [], total = 0;
      str.split('').forEach(function (ch, i) { var p = n - 1 - i, v = DIG.indexOf(ch), w = Math.pow(b, p); total += v * w; terms.push(v * w); rows += '<tr><td class="mono">' + ch + (ch !== String(v) ? ' (=' + v + ')' : '') + '</td><td>' + b + '<sup>' + p + '</sup></td><td>' + w + '</td><td>' + v + ' × ' + w + ' = <strong>' + (v * w) + '</strong></td></tr>'; });
      return step(1, 'Escribe cada dígito con su <strong>peso</strong> (la base elevada a su posición, empezando por 0 a la derecha).<div class="table-responsive mt-2"><table class="table table-sm table-bordered bg-white mb-0 text-center"><thead class="table-light"><tr><th>Dígito</th><th>Potencia</th><th>Peso</th><th>Producto</th></tr></thead><tbody>' + rows + '</tbody></table></div>') +
        step(2, 'Suma todos los productos:<div class="result-line mt-2">' + terms.join(' + ') + ' = ' + total + '</div>');
    }
    function stepsFromDecimal(n, b) {
      if (n === 0) return '<div class="step-box">El cero se escribe igual en cualquier base: <strong>0</strong></div>';
      var q = n, rows = '', rems = [];
      while (q > 0) { var r = q % b, nq = Math.floor(q / b); rows += '<tr><td>' + q + ' ÷ ' + b + '</td><td>' + nq + '</td><td><strong>' + r + '</strong>' + (r > 9 ? ' → <span class="hex-letter">' + DIG[r] + '</span>' : '') + '</td></tr>'; rems.push(DIG[r]); q = nq; }
      return step(1, '<strong>Método de la escalera:</strong> divide entre <strong>' + b + '</strong> una y otra vez. Cada cociente baja a la siguiente fila (debajo del divisor) y cada residuo se encierra en un círculo. Usa los botones para verlo paso a paso.' + stairHTML(n, b)) +
        step(2, 'Lo mismo en forma de tabla: se divide hasta que el cociente sea 0 y se guarda cada residuo.<div class="table-responsive mt-2"><table class="table table-sm table-bordered bg-white mb-0 text-center"><thead class="table-light"><tr><th>División</th><th>Cociente</th><th>Residuo</th></tr></thead><tbody>' + rows + '</tbody></table></div>') +
        step(3, 'Lee los residuos <strong>de abajo hacia arriba</strong> <i class="bi bi-arrow-up-circle-fill text-primary" aria-hidden="true"></i><div class="result-line mt-2">' + rems.slice().reverse().join('') + '</div>');
    }
    function stepsGroup(bin, size) {
      var g = C.grupos(bin, size);
      return step(1, 'Agrupa los bits de <strong>' + size + ' en ' + size + '</strong>, de derecha a izquierda (rellena con ceros a la izquierda si falta).<div class="mt-2">' + g.map(function (x) { return '<span class="bchip">' + x + '<small>= ' + DIG[parseInt(x, 2)] + '</small></span>'; }).join('') + '</div>') +
        step(2, 'Convierte cada grupo a su dígito (' + (size === 3 ? 'pesos 4-2-1' : 'pesos 8-4-2-1') + '):<div class="result-line mt-2">' + g.map(function (x) { return DIG[parseInt(x, 2)]; }).join('') + '</div>');
    }
    function stepsExpand(str, b) {
      var size = b === 8 ? 3 : 4, parts = str.split('').map(function (ch) { return { ch: ch, bits: pad(DIG.indexOf(ch).toString(2), size) }; });
      var all = parts.map(function (p) { return p.bits; }).join(''), clean = all.replace(/^0+(?=.)/, '');
      return step(1, 'Cambia cada dígito por sus <strong>' + size + ' bits</strong>:<div class="mt-2">' + parts.map(function (p) { return '<span class="bchip">' + p.ch + '<small>' + p.bits + '</small></span>'; }).join('') + '</div>') +
        step(2, 'Une todos los bits' + (clean !== all ? ' y quita los ceros sobrantes de la izquierda' : '') + ':<div class="result-line mt-2">' + clean + '</div>');
    }
    function explain(from, to, str) {
      var n = C.valor(str, from), result = C.aBase(n, to), html;
      if (to === 10) html = stepsToDecimal(str, from);
      else if (from === 10) html = stepsFromDecimal(n, to);
      else if (from === 2) html = stepsGroup(str, to === 8 ? 3 : 4);
      else if (to === 2) html = stepsExpand(str, from);
      else html = '<div class="alert alert-info py-2 small mb-3"><i class="bi bi-info-circle me-1" aria-hidden="true"></i>Octal y hexadecimal no se convierten directo: se pasa por <strong>binario</strong>.</div>' +
        '<h6 class="fw-bold b2"><i class="bi bi-1-circle-fill me-1" aria-hidden="true"></i>' + NOMB[from] + ' → Binario</h6>' + stepsExpand(str, from) +
        '<h6 class="fw-bold b2 mt-3"><i class="bi bi-2-circle-fill me-1" aria-hidden="true"></i>Binario → ' + NOMB[to] + '</h6>' + stepsGroup(C.aBase(n, 2), to === 8 ? 3 : 4);
      return { html: html, result: result, n: n };
    }

    /* ----- Ventana ----- */
    var MB = { b: 10, s: '187', t: 0 }, modalEl = $('#nb-modal');
    function modal(foco) {
      var b = MB.b, info = INFO[b], dest = ORD.filter(function (x) { return x !== b; });
      var ok = C.valido(MB.s, b) && C.valor(MB.s, b) <= 4294967295;
      $('#nb-mh').className = 'modal-header nb-mh nb-c' + b;
      $('#nb-modal-t').innerHTML = '<i class="bi ' + ICO[b] + ' me-2" aria-hidden="true"></i>' + NOMB[b] + ' (base ' + b + ') → ' + dest.map(function (t) { return NOMB[t]; }).join(', ');
      var h = '<div class="row g-3 mb-3"><div class="col-lg-5"><div class="card border-0 shadow-sm h-100"><div class="card-body">' +
        '<h3 class="h6 fw-bold b' + b + '"><i class="bi bi-mortarboard me-1" aria-hidden="true"></i>Antes de empezar</h3><p class="small mb-2">' + info.what + '</p><p class="small mb-2"><strong>Dígitos:</strong> ' + DIGS[b] + '</p><p class="small mb-2"><strong>Pesos:</strong> ' + info.weights + '</p><div class="tip-box nb-s' + b + '"><i class="bi bi-lightbulb-fill me-1" aria-hidden="true"></i>' + info.tip + '</div></div></div></div>' +
        '<div class="col-lg-7"><div class="card border-0 shadow-sm h-100"><div class="card-body">' +
        '<span class="form-label fw-bold d-block">Sistema de origen <small class="text-muted fw-normal">(adaptación: elige cualquiera)</small></span><div class="nb-bases mb-2" role="group" aria-label="Sistema de origen">' + ORD.map(function (x) { return '<button type="button" class="nb-chip nb-c' + x + (x === b ? ' on' : '') + '" data-nb-base="' + x + '" aria-pressed="' + (x === b) + '">' + NOMB[x] + '</button>'; }).join('') + '</div>' +
        '<label class="form-label fw-bold" for="nb-in">Número de ejemplo en ' + NB(b) + ' <small class="text-muted fw-normal">(puedes cambiarlo)</small></label>' +
        '<div class="input-group mb-2"><span class="input-group-text nb-ig nb-c' + b + '"><i class="bi ' + ICO[b] + '" aria-hidden="true"></i></span><input type="text" id="nb-in" class="form-control form-control-lg mono' + (ok ? '' : ' is-invalid') + '" value="' + esc(MB.s) + '" autocomplete="off" spellcheck="false" aria-describedby="nb-in-msg"><button type="button" class="btn btn-outline-dark" data-nb-reset aria-label="Restaurar ejemplo"><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i></button></div>' +
        '<div class="invalid-feedback d-block small" id="nb-in-msg" role="alert">' + (ok ? '' : (C.valido(MB.s, b) ? 'El número es demasiado grande (máximo 4 294 967 295).' : 'Usa solo dígitos válidos de la base ' + b + ': ' + DIGS[b] + '.')) + '</div>';
      if (ok) { var v = C.valor(MB.s, b); h += '<div class="mt-2 nb-mres">' + dest.map(function (t) { return '<span class="bchip nb-s' + t + '"><span class="b' + t + '">' + C.aBase(v, t) + '</span><small>' + NOMB[t] + ' (' + t + ')</small></span>'; }).join('') + '</div>'; }
      h += '</div></div></div></div>';
      if (ok) h += '<ul class="nav nav-pills nav-fill gap-2 mb-3 nb-pills" role="tablist">' + dest.map(function (t, i) { return '<li class="nav-item" role="presentation"><button type="button" role="tab" class="nav-link t' + t + (i === MB.t ? ' active' : '') + '" aria-selected="' + (i === MB.t) + '" data-nb-t="' + i + '"><i class="bi ' + ICO[t] + ' me-1" aria-hidden="true"></i>A ' + NOMB[t] + '</button></li>'; }).join('') + '</ul><div id="nb-pane" class="nb-pane" role="tabpanel"></div>';
      $('#nb-mb').innerHTML = h;
      if (ok) pane();
      if (foco) { var i = $('#nb-in'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }
    }
    function pane() {
      var t = ORD.filter(function (x) { return x !== MB.b; })[MB.t], ex = explain(MB.b, t, MB.s), box = $('#nb-pane');
      box.innerHTML = '<h3 class="h6 fw-bold mb-3">' + sub(MB.s, MB.b) + ' <i class="bi bi-arrow-right" aria-hidden="true"></i> ' + sub(ex.result, t) + '</h3><div class="nb-steps nb-c' + t + '">' + ex.html + '</div>';
      box.classList.remove('pane-in'); void box.offsetWidth; box.classList.add('pane-in');
    }
    document.addEventListener('click', function (e) {
      var ab = e.target.closest('[data-nb-abrir]');
      if (ab) { MB.b = +ab.dataset.nbAbrir; MB.s = ab.dataset.nbEj; MB.t = 0; modal(); bootstrap.Modal.getOrCreateInstance(modalEl).show(); }
    });
    modalEl.addEventListener('click', function (e) {
      var bb = e.target.closest('[data-nb-base]'), tb = e.target.closest('[data-nb-t]'), st = e.target.closest('[data-st]');
      if (st) { stairGo(st.closest('.stair-box'), st.dataset.st); return; }
      if (e.target.closest('[data-nb-reset]')) { var c = $('[data-nb-abrir="' + MB.b + '"]'); MB.s = c ? c.dataset.nbEj : '0'; MB.t = 0; modal(true); return; }
      if (bb) { var nb = +bb.dataset.nbBase; if (nb !== MB.b) { var v = C.valido(MB.s, MB.b) ? C.valor(MB.s, MB.b) : 0; MB.b = nb; MB.s = C.aBase(v, nb); MB.t = 0; modal(); } }
      if (tb) { MB.t = +tb.dataset.nbT; $$('[data-nb-t]', modalEl).forEach(function (x) { var on = x === tb; x.classList.toggle('active', on); x.setAttribute('aria-selected', on); }); pane(); }
    });
    modalEl.addEventListener('input', function (e) {
      if (e.target.id !== 'nb-in') return;
      var s = limpia(e.target.value); if (C.valido(s, MB.b) && C.valor(s, MB.b) > 4294967295) s = s.slice(0, -1);
      MB.s = s.length > 1 ? sinCeros(s) : s; modal(true);
    });

    /* Tabla de focos binarios (punto 38; réplica del «Simulador de interruptores y focos» de la referencia, con la tabla de pesos y los colores por sistema) */
    var fb = $('#focos'), bits = [1, 0, 1, 0, 1, 1, 0, 1], W8 = [128, 64, 32, 16, 8, 4, 2, 1], cont = null, meta = null;
    function pinta() {
      fb.innerHTML = bits.map(function (b, i) {
        var on = b === 1;
        return '<div class="bulb-col"><button type="button" class="bulb-box ' + (on ? 'bulb-on' : 'bulb-off') + '" data-i="' + i + '" aria-pressed="' + on + '" aria-label="Bit ' + (7 - i) + ', peso ' + W8[i] + ', ' + (on ? 'encendido' : 'apagado') + '">' +
          '<span class="bit-weight">2<sup>' + (7 - i) + '</sup> = ' + W8[i] + '</span><i class="bi bi-lightbulb-fill bulb-icon my-1" aria-hidden="true"></i>' +
          '<span class="form-check form-switch m-0" aria-hidden="true"><span class="form-check-input custom-toggle' + (on ? ' is-on' : '') + '"></span></span>' +
          '<span class="bit-val">' + b + '</span><span class="bit-ap">' + (on ? '+' + W8[i] : '+0') + '</span></button></div>';
      }).join('');
      var v = 0, T = [], ap = [];
      bits.forEach(function (b, i) { if (b) { v += W8[i]; ap.push(W8[i]); } T.push('<span class="' + (b ? 'on' : '') + '">(' + b + '×' + W8[i] + ')</span>'); });
      $('#sw-res-bin').textContent = bits.join('');
      $('#sw-res-dec').textContent = v;
      $('#sw-res-hex').textContent = '0x' + pad(v.toString(16).toUpperCase(), 2);
      $('#sw-res-oct').textContent = pad(v.toString(8), 3);
      $('#sw-res-math').innerHTML = T.join(' + ') + ' = ' + (ap.length > 1 ? ap.join(' + ') + ' = ' : '') + '<b>' + v + '</b>';
      if (meta !== null) { var r = $('#nb-reto'); if (v === meta) { r.className = 'nb-reto ok'; r.innerHTML = '<i class="bi bi-check-circle-fill" aria-hidden="true"></i> ¡Lo lograste! ' + meta + ' = ' + ap.join(' + ') + ' = ' + bits.join('') + '<sub>2</sub>. Pulsa «Reto» para otro número.'; meta = null; } else { r.className = 'nb-reto'; r.innerHTML = '<i class="bi bi-bullseye" aria-hidden="true"></i> Reto: enciende los focos necesarios para formar el número <b>' + meta + '</b>. Ahora llevas ' + v + (v > meta ? ' (te pasaste).' : '.'); } }
    }
    function pon(v) { for (var i = 0; i < 8; i++) bits[i] = (v >> (7 - i)) & 1; pinta(); }
    function paraCont() { if (!cont) return; clearInterval(cont); cont = null; var b = $('#sw-animate'); b.classList.remove('btn-danger'); b.classList.add('btn-primary'); b.setAttribute('aria-pressed', 'false'); b.innerHTML = '<i class="bi bi-play-fill me-1" aria-hidden="true"></i><span>Contador +1</span>'; }
    fb.addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (!b) return; paraCont(); bits[+b.dataset.i] ^= 1; pinta(); fb.querySelector('[data-i="' + b.dataset.i + '"]').focus(); });
    $('#nb-focos .nb-panel__btns').addEventListener('click', function (e) {
      var b = e.target.closest('[data-f]'); if (!b) return; var f = b.dataset.f;
      if (f === 'cont') {
        if (cont) { paraCont(); return; }
        b.classList.remove('btn-primary'); b.classList.add('btn-danger'); b.setAttribute('aria-pressed', 'true'); b.innerHTML = '<i class="bi bi-stop-fill me-1" aria-hidden="true"></i><span>Pausar</span>';
        var count = parseInt(bits.join(''), 2); cont = setInterval(function () { count = (count + 1) % 256; pon(count); }, 350); return;
      }
      paraCont();
      if (f === 'cero') pon(0); else if (f === 'todo') pon(255); else if (f === 'alt') pon(170); else if (f === 'azar') pon(Math.floor(Math.random() * 256));
      else if (f === 'reto') { var v = parseInt(bits.join(''), 2); do { meta = R.int(1, 255); } while (meta === v); $('#nb-reto').hidden = false; pinta(); }
    });
    pinta();
    function genConv(de, a, lo, hi, tag) {
      return function () {
        var v = R.int(lo, hi), s = C.aBase(v, de), r = C.aBase(v, a), ac = [r, r.toLowerCase(), pad(r, 8), pad(r, 4)];
        var res = rutaConv(s, de, a);
        return { enun: 'Convierte ' + sub(s, de) + ' a ' + NB(a) + '.', campos: [{ et: 'Resultado en base ' + a, texto: ac }], resp: res.P.map(function (p, k) { return [p[0], p[1] + (k === res.P.length - 1 || !res.fig[k] || res.fig[k] === res.fig[k + 1] ? '' : '')]; }).concat(de === 10 ? [['Escalera', C.escalera(v, a)]] : []), tag: tag };
      };
    }
    banco([genConv(10, 2, 20, 255, 'decimal → binario'), genConv(2, 10, 9, 255, 'binario → decimal'), genConv(2, 16, 40, 1023, 'binario → hexadecimal'), genConv(16, 10, 30, 4000, 'hexadecimal → decimal'), genConv(8, 2, 20, 511, 'octal → binario'), genConv(10, 16, 100, 3000, 'decimal → hexadecimal')]);
  });

  /* ================= 2.2 Tipos de datos primitivos ================= */
  C.pagina('CIB1-U2-T02', function () {
    function bitsHTML(b, n, con) { return '<div class="tabla-wrap"><table class="tabla-eq pesos"><thead><tr><th scope="row">Peso</th>' + b.split('').map(function (c, i) { var p = n - 1 - i; return '<th>' + (con && i === 0 ? '−2<sup>' + p + '</sup>' : '2<sup>' + p + '</sup>') + '</th>'; }).join('') + '</tr></thead><tbody><tr><th scope="row">Bit</th>' + b.split('').map(function (c) { return '<td class="pesos__d' + (c === '1' ? ' on' : '') + '">' + c + '</td>'; }).join('') + '</tr></tbody></table></div>'; }
    X.ejemplo({
      raiz: '#ej-c2', id: 'CIB1-U2-T02-c2', propuesta: { x: '-75', n: '8', modo: 'con' },
      validar: function (d) { if (d.x === '' || !Number.isInteger(+d.x)) return 'Escribe un número entero.'; if (Math.abs(+d.x) > 1e6) return 'Usa un entero entre −1 000 000 y 1 000 000.'; if (d.modo === 'sin' && +d.x < 0) return 'Un entero sin signo no puede ser negativo.'; return null; },
      preparar: function (d) {
        var x = +d.x, n = +d.n, con = d.modo === 'con', lo = con ? -Math.pow(2, n - 1) : 0, hi = con ? Math.pow(2, n - 1) - 1 : Math.pow(2, n) - 1, cabe = x >= lo && x <= hi, bits = C.comp2(x, n);
        var leido = con ? (bits[0] === '1' ? parseInt(bits, 2) - Math.pow(2, n) : parseInt(bits, 2)) : parseInt(bits, 2);
        return { x: x, n: n, con: con, lo: lo, hi: hi, cabe: cabe, bits: bits, leido: leido };
      },
      resumen: function (v) { return v.cabe ? v.x + ' en ' + v.n + ' bits = <b><code>' + v.bits + '</code></b>' : '<b>Desbordamiento:</b> ' + v.x + ' no cabe; se guarda <code>' + v.bits + '</code>, que se lee como ' + v.leido + '.'; },
      pasos: function (v) {
        var P = [['Rango', 'Con ' + v.n + ' bits ' + (v.con ? 'con signo' : 'sin signo') + ': de ' + M(v.lo) + ' a ' + M(v.hi) + (v.cabe ? '. El número cabe.' : '. El número <b>no cabe</b>.')]];
        var ax = Math.abs(v.x), bm = pad(C.aBase(ax % Math.pow(2, v.n), 2), v.n);
        if (v.con && v.x < 0) {
          var inv = bm.split('').map(function (c) { return c === '1' ? '0' : '1'; }).join('');
          P.push(['Magnitud', '|' + v.x + '| = ' + ax + ' = <code>' + bm + '</code>']);
          P.push(['Invertir bits', '<code>' + bm + '</code> → <code>' + inv + '</code> (complemento a uno)']);
          P.push(['Sumar 1', '<code>' + inv + '</code> + 1 = <code>' + v.bits + '</code> (complemento a dos)']);
        } else P.push(['Binario', v.x + ' = <code>' + v.bits + '</code> (con ceros a la izquierda hasta ' + v.n + ' bits)']);
        var tr = v.bits.split('').map(function (c, i) { return c === '1' ? (v.con && i === 0 ? -Math.pow(2, v.n - 1) : Math.pow(2, v.n - 1 - i)) : 0; }).filter(Boolean);
        P.push(['Comprobación', 'Suma de pesos: ' + (tr.length ? tr.join(' + ').replace(/\+ -/g, '− ') : '0') + ' = ' + v.leido + (v.cabe ? ' ✔' : ' (por eso se dice que el valor «da la vuelta»)')]);
        return P;
      },
      dibujar: function (v, i, raiz) { $('#c2-fig', raiz).innerHTML = bitsHTML(v.bits, v.n, v.con); }
    });
    var ci = $('#char-in'), co = $('#char-out');
    function chars() { var s = ci.value || ''; co.innerHTML = s ? X.htable(['Carácter', 'Código (decimal)', 'Hexadecimal', 'Binario'], s.split('').map(function (c) { var k = c.charCodeAt(0); return ['<code>' + esc(c) + '</code>', k, 'U+' + pad(k.toString(16).toUpperCase(), 4), '<code>' + pad(k.toString(2), k < 256 ? 8 : 16) + '</code>']; })) : ''; }
    ci.addEventListener('input', chars); chars();
    var gR = function () { var n = R.pick([4, 8, 16]), con = R.pick([true, false]), q = R.pick(['máximo', 'mínimo']); var v = con ? (q === 'máximo' ? Math.pow(2, n - 1) - 1 : -Math.pow(2, n - 1)) : (q === 'máximo' ? Math.pow(2, n) - 1 : 0); return { enun: '¿Cuál es el valor ' + q + ' de un entero ' + (con ? 'con signo (complemento a dos)' : 'sin signo') + ' de ' + n + ' bits?', campos: [{ et: 'Valor', v: v }], resp: [['Fórmula', con ? MD('-2^{' + (n - 1) + '}\\le x\\le 2^{' + (n - 1) + '}-1') : MD('0\\le x\\le 2^{' + n + '}-1')], ['Resultado', M(v)]], tag: 'rango' }; };
    var TT = [['byte', -128, 127], ['short', -32768, 32767], ['int', -2147483648, 2147483647]];
    var gT = function () { var t = R.pick(TT), x = R.pick([R.int(t[0] === 'byte' ? -128 : 128, t[2]), R.int(t[1], t[0] === 'byte' ? 127 : -129)]); var k = TT.filter(function (q) { return x >= q[1] && x <= q[2]; })[0]; return X.opcion('¿Cuál es el tipo entero <b>más pequeño</b> de Java en el que cabe ' + M(x) + '?', '<code>' + k[0] + '</code>', ['<code>byte</code>', '<code>short</code>', '<code>int</code>', '<code>long</code>'], [['Rangos', 'byte: −128 a 127 · short: −32 768 a 32 767 · int: −2 147 483 648 a 2 147 483 647.']], { tag: 'tipos' }); };
    var gC = function () { var x = -R.int(1, 128), b = C.comp2(x, 8); return { enun: 'Escribe ' + M(x) + ' en complemento a dos con 8 bits.', campos: [{ et: '8 bits', texto: [b] }], resp: [['Magnitud', '<code>' + pad(C.aBase(-x, 2), 8) + '</code>'], ['Invertir y sumar 1', '<code>' + b + '</code>']], tag: 'complemento a dos' }; };
    var LET = ['A', 'B', 'C', 'H', 'M', 'Z', 'a', 'b', 'z', '0', '5', '9', ' '];
    var gK = function () { var c = R.pick(LET), k = c.charCodeAt(0); return { enun: '¿Qué código Unicode (decimal) tiene el carácter <code>\'' + (c === ' ' ? '␣ (espacio)' : c) + '\'</code>? Pista: \'A\' = 65, \'a\' = 97, \'0\' = 48.', campos: [{ et: 'Código', v: k }], resp: [['Tabla', 'Las letras y dígitos son consecutivos: <code>' + esc(c) + '</code> = ' + k + ' = <code>' + pad(k.toString(2), 8) + '</code>.']], tag: 'char' }; };
    banco([gR, gT, gC, gK]);
  });

  /* ================= 2.3 Aritmética binaria ================= */
  function pasosArit(op, a, b) {
    var P = [], fig = [], va = parseInt(a, 2), vb = parseInt(b, 2);
    if (op === '+') {
      var S = C.suma(a, b, 2);
      S.pasos.forEach(function (p, i) { P.push(['Columna ' + (i + 1), p.da + ' + ' + p.db + (p.c ? ' + ' + p.c + ' (acarreo)' : '') + ' = ' + p.s + ' → escribe <b>' + p.d + '</b>' + (p.nc ? ', lleva <b>1</b>' : '')]); fig.push(C.sumaHTML(S, 2, i)); });
      if (S.res.length > S.n) { P.push(['Último acarreo', 'El acarreo final se escribe a la izquierda.']); fig.push(C.sumaHTML(S, 2, S.n)); }
      P.push(['Comprobación', M(va + '+' + vb + '=' + (va + vb)) + ' y ' + sub(S.res, 2) + ' = ' + parseInt(S.res, 2) + ' ✔']); fig.push(C.sumaHTML(S, 2));
      return { P: P, fig: fig, res: S.res };
    }
    if (op === '-') {
      var T = C.resta(a, b, 2);
      T.pasos.forEach(function (p, i) { var izq = p.da - p.p; P.push(['Columna ' + (i + 1), (p.p ? p.da + ' − 1 (prestado) = ' + izq + '; ' : '') + (p.presta ? izq + ' &lt; ' + p.db + ': pide prestado, ' + (izq + 2) + ' − ' + p.db + ' = ' : izq + ' − ' + p.db + ' = ') + '<b>' + p.d + '</b>']); fig.push(C.restaHTML(T, 2, i)); });
      P.push(['Comprobación', M(va + '-' + vb + '=' + (va - vb)) + ' y ' + sub(T.res, 2) + ' = ' + parseInt(T.res, 2) + ' ✔']); fig.push(C.restaHTML(T, 2));
      return { P: P, fig: fig, res: T.res };
    }
    if (op === 'c2') {
      var n = Math.max(a.length, b.length), A2 = pad(a, n), B2 = pad(b, n), inv = B2.split('').map(function (c) { return c === '1' ? '0' : '1'; }).join(''), c2 = C.comp2(-vb, n), S2 = C.suma(A2, c2, 2), r = S2.res.length > n ? S2.res.slice(1) : pad(S2.res, n), neg = va < vb;
      P.push(['Igualar bits', 'A = <code>' + A2 + '</code>, B = <code>' + B2 + '</code> (' + n + ' bits)']); fig.push('');
      P.push(['Complemento a uno de B', '<code>' + B2 + '</code> → <code>' + inv + '</code>']); fig.push('');
      P.push(['Complemento a dos de B', '<code>' + inv + '</code> + 1 = <code>' + c2 + '</code>']); fig.push('');
      P.push(['Sumar A + complemento', 'Se suma como siempre.']); fig.push(C.sumaHTML(S2, 2));
      P.push([neg ? 'Sin acarreo final' : 'Descartar acarreo', neg ? 'No hubo acarreo: el resultado es negativo y está en complemento a dos: <code>' + r + '</code> = ' + M(va - vb) + '.' : 'Se descarta el acarreo final: resultado <code>' + sinCeros(r) + '</code> = ' + (va - vb) + ' ✔']); fig.push(C.sumaHTML(S2, 2));
      return { P: P, fig: fig, res: neg ? r : sinCeros(r) };
    }
    if (op === 'x') {
      var Mu = C.multBin(a, b);
      b.split('').reverse().forEach(function (bit, i) { P.push(['Producto parcial ' + (i + 1), 'Bit ' + bit + ' del multiplicador → ' + (bit === '1' ? 'copia del multiplicando' : 'ceros') + ', desplazado ' + i + ' lugar' + (i === 1 ? '' : 'es') + '.']); fig.push(Mu.html); });
      P.push(['Suma de parciales', 'Resultado ' + sub(Mu.res, 2) + '. Comprobación: ' + M(va + '\\times ' + vb + '=' + va * vb) + ' ✔']); fig.push(Mu.html);
      return { P: P, fig: fig, res: Mu.res };
    }
    var D = C.divBin(a, b);
    D.pasos.forEach(function (p, i) { P.push(['Baja el bit ' + (i + 1), 'Residuo parcial <code>' + p.parcial + '</code>: ' + (p.cabe ? '¿cabe <code>' + b + '</code>? Sí → cociente 1; <code>' + p.parcial + '</code> − <code>' + b + '</code> = <code>' + p.resta + '</code>' : '¿cabe <code>' + b + '</code>? No → cociente 0')]); fig.push(''); });
    P.push(['Resultado', 'Cociente ' + sub(D.q, 2) + ', residuo ' + sub(D.r, 2) + '. Comprobación: ' + M(va + '=' + vb + '\\cdot ' + Math.floor(va / vb) + '+' + (va % vb)) + ' ✔']); fig.push('');
    return { P: P, fig: fig, res: D.q + ' r ' + D.r, q: D.q, r: D.r };
  }

  /* ================= 2.2 · Mapa mental «un mismo binario» (checklist.json, verificación 97) =================
     24 bits = 3 bytes leídos como: número sin signo, 3 caracteres ASCII, color RGB (#RRGGBB), píxel de una imagen de 8 × 8
     y 3 notas MIDI (0–127; nota 69 = La4 = 440 Hz, f = 440 · 2^((n − 69)/12); nota 60 = Do4). */
  C.pagina('CIB1-U2-T02', function () {
    var box = $('#bm'); if (!box) return;
    var bits = [], CTRL = ['NUL', 'SOH', 'STX', 'ETX', 'EOT', 'ENQ', 'ACK', 'BEL', 'BS', 'HT', 'LF', 'VT', 'FF', 'CR', 'SO', 'SI', 'DLE', 'DC1', 'DC2', 'DC3', 'DC4', 'NAK', 'SYN', 'ETB', 'CAN', 'EM', 'SUB', 'ESC', 'FS', 'GS', 'RS', 'US'];
    var NOTAS = ['Do', 'Do♯', 'Re', 'Re♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];
    var SPR = ['00111100', '01111110', '11011011', '11111111', '11111111', '10111101', '11000011', '01111110']; /* imagen de 8 × 8: una carita */
    var PIX = 19; /* el píxel (fila 2, columna 3) que se marca como «tu» píxel */
    function bytes() { return [0, 1, 2].map(function (k) { return parseInt(bits.slice(k * 8, k * 8 + 8).join(''), 2); }); }
    function ponBytes(B) { bits = []; B.forEach(function (v) { pad(v.toString(2), 8).split('').forEach(function (c) { bits.push(+c); }); }); pinta(true); }
    function chr(v) { return v < 32 ? CTRL[v] : v === 32 ? 'SP' : v === 127 ? 'DEL' : v > 127 ? null : String.fromCharCode(v); }
    function hex2(v) { return pad(v.toString(16).toUpperCase(), 2); }
    function nota(n) { return n > 127 ? null : { nom: NOTAS[n % 12] + (Math.floor(n / 12) - 1), f: 440 * Math.pow(2, (n - 69) / 12) }; }
    function lineas(animar) {
      var svg = $('#bm-lines'), r0 = box.getBoundingClientRect(), c = $('#bm-c').getBoundingClientRect();
      if (window.matchMedia('(max-width: 767px)').matches) { svg.innerHTML = ''; return; }
      var cx = c.left + c.width / 2 - r0.left, cy = c.top + c.height / 2 - r0.top;
      svg.setAttribute('viewBox', '0 0 ' + r0.width + ' ' + r0.height);
      svg.innerHTML = $$('.bm__n', box).map(function (n) {
        var r = n.getBoundingClientRect(), x = r.left + r.width / 2 - r0.left, y = r.top + r.height / 2 - r0.top, col = getComputedStyle(n).getPropertyValue('--bc').trim() || '#64748b';
        var mx = (cx + x) / 2, d = 'M' + cx + ',' + cy + ' C' + mx + ',' + cy + ' ' + mx + ',' + y + ' ' + x + ',' + y;
        return '<path d="' + d + '" stroke="' + col + '" class="' + (animar ? 'dib' : '') + '" pathLength="1"/>';
      }).join('');
    }
    function pinta(animar) {
      var B = bytes(), v = B[0] * 65536 + B[1] * 256 + B[2], hx = B.map(hex2).join('');
      $('#bm-bits').innerHTML = [0, 1, 2].map(function (k) { return '<div class="bm-byte" style="--bb:' + ['#e03131', '#2f9e44', '#1c7ed6'][k] + '"><span class="bm-byte__l">Byte ' + (k + 1) + ' · ' + ['R', 'G', 'B'][k] + '</span>' + bits.slice(k * 8, k * 8 + 8).map(function (b, i) { var j = k * 8 + i; return '<button type="button" class="bm-bit' + (b ? ' on' : '') + '" data-j="' + j + '" aria-pressed="' + (b ? 'true' : 'false') + '" aria-label="Bit ' + (j + 1) + '">' + b + '</button>'; }).join('') + '</div>'; }).join('');
      $('#bm-hex').innerHTML = sub(hx, 16) + ' · ' + B.map(function (b) { return '<span class="b10">' + b + '</span>'; }).join(' · ');
      /* número */
      $('#bm-num').innerHTML = '<div class="bm-big b10">' + v.toLocaleString('es-MX') + '</div><div class="mx-nota">Entero sin signo de 24 bits (0 a 16,777,215).<br>' + sub(hx, 16) + ' = ' + B[0] + ' × 65,536 + ' + B[1] + ' × 256 + ' + B[2] + '</div>';
      /* texto */
      $('#bm-txt-o').innerHTML = '<div class="bm-letras">' + B.map(function (b) { var c = chr(b); return '<span class="' + (c === null ? 'no' : c.length > 1 ? 'ctl' : '') + '"><b>' + (c === null ? '—' : esc(c)) + '</b><small>' + b + '</small></span>'; }).join('') + '</div><div class="mx-nota">Cada byte es un código ASCII (0–127).' + (B.some(function (b) { return b > 127; }) ? ' Los bytes de 128 a 255 <b>no son ASCII</b>.' : '') + (B.some(function (b) { return b < 32 || b === 127; }) ? ' NUL, LF, ESC… son caracteres de control (no se imprimen).' : '') + '</div>';
      /* color */
      var css = '#' + hx, lum = (0.299 * B[0] + 0.587 * B[1] + 0.114 * B[2]) / 255;
      $('#bm-n-col').style.setProperty('--bc', css);
      $('#bm-col-o').innerHTML = '<div class="bm-sw" style="background:' + css + ';color:' + (lum > 0.55 ? '#212529' : '#fff') + '">' + css + '</div><div class="mx-nota">Rojo <b style="color:#e03131">' + B[0] + '</b>, verde <b style="color:#2f9e44">' + B[1] + '</b>, azul <b style="color:#1c7ed6">' + B[2] + '</b> (0–255 cada uno, como en CSS y en las fotos).</div>';
      /* píxel */
      var g = ''; SPR.forEach(function (fila, r) { fila.split('').forEach(function (p, c) { var k = r * 8 + c; g += '<i class="' + (k === PIX ? 'yo' : '') + '" style="background:' + (p === '1' ? css : '#f1f5f9') + '"></i>'; }); });
      $('#bm-pix').innerHTML = '<div class="bm-pix-w"><div class="bm-img" role="img" aria-label="Imagen de 8 por 8 píxeles pintada con el color ' + css + '">' + g + '</div><div class="mx-nota">Cada píxel guarda 24 bits de color. Esta imagen de 8 × 8 = 64 píxeles ocupa 64 × 24 = 1,536 bits = <b>192 bytes</b>. El píxel con borde es tu binario.</div></div>';
      /* música */
      var N = B.map(nota);
      $('#bm-mus').innerHTML = '<div class="bm-notas">' + B.map(function (b, k) { var n = N[k]; return '<span class="' + (n ? '' : 'no') + '"><b>' + (n ? n.nom : '—') + '</b><small>' + (n ? 'MIDI ' + b + ' · ' + n.f.toFixed(1) + ' Hz' : b + ': fuera de 0–127') + '</small></span>'; }).join('') + '</div><div class="mx-nota">En MIDI cada nota es un número de 0 a 127 (60 = Do4, 69 = La4 = 440 Hz). En un archivo de audio, cada muestra del sonido también es un binario (un CD usa 16 bits, 44,100 veces por segundo).</div>';
      $('#bm-txt').value = B.every(function (b) { return b >= 32 && b < 127; }) ? B.map(function (b) { return String.fromCharCode(b); }).join('') : '';
      $('#bm-col').value = css.toLowerCase();
      requestAnimationFrame(function () { lineas(animar); });
    }
    $('#bm-bits').addEventListener('click', function (e) { var b = e.target.closest('[data-j]'); if (!b) return; var j = +b.dataset.j; bits[j] ^= 1; pinta(false); $('#bm-bits [data-j="' + j + '"]').focus(); });
    $('#bm-lab').addEventListener('click', function (e) {
      var c = e.target.closest('[data-bm]'); if (!c) return; var p = c.dataset.bm.split(':'), s = p.slice(1).join(':');
      ponBytes(p[0] === 'txt' ? s.split('').map(function (ch) { return ch.charCodeAt(0); }) : [0, 2, 4].map(function (i) { return parseInt(s.substr(i, 2), 16); }));
    });
    $('#bm-txt').addEventListener('input', function (e) { var s = e.target.value; if (s.length === 3 && /^[\x20-\x7E]{3}$/.test(s)) ponBytes(s.split('').map(function (ch) { return ch.charCodeAt(0); })); });
    $('#bm-col').addEventListener('input', function (e) { var s = e.target.value.slice(1); ponBytes([0, 2, 4].map(function (i) { return parseInt(s.substr(i, 2), 16); })); });
    $('#bm-play').addEventListener('click', function () {
      var A = window.AudioContext || window.webkitAudioContext; if (!A) return; var ac = new A(), t = ac.currentTime + 0.05;
      bytes().forEach(function (b, k) { var n = nota(b); if (!n) return; var o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = n.f; g.gain.setValueAtTime(0.0001, t + k * 0.45); g.gain.exponentialRampToValueAtTime(0.25, t + k * 0.45 + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + k * 0.45 + 0.4); o.connect(g).connect(ac.destination); o.start(t + k * 0.45); o.stop(t + k * 0.45 + 0.42); });
      $$('.bm-notas span').forEach(function (s, k) { setTimeout(function () { s.classList.add('suena'); setTimeout(function () { s.classList.remove('suena'); }, 400); }, k * 450); });
      setTimeout(function () { ac.close(); }, 1800);
    });
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { lineas(false); }, 150); });
    ponBytes([83, 111, 108]); /* «Sol» */
    window.BM_TEST = { bytes: bytes, ponBytes: ponBytes, nota: nota };
  });

  C.pagina('CIB1-U2-T03', function () {
    X.ejemplo({
      raiz: '#ej-arit', id: 'CIB1-U2-T03-arit', propuesta: { op: '+', a: '101101', b: '11011' },
      validar: function (d) { var a = limpia(d.a), b = limpia(d.b); if (!/^[01]+$/.test(a) || !/^[01]+$/.test(b)) return 'Escribe solo ceros y unos.'; if (a.length > 12 || b.length > 12) return 'Usa a lo más 12 bits.'; if (d.op === '-' && parseInt(a, 2) < parseInt(b, 2)) return 'Para restar con préstamos, el primer número debe ser mayor o igual (prueba la resta con complemento a dos).'; if (d.op === '/' && parseInt(b, 2) === 0) return 'No se puede dividir entre cero.'; return null; },
      preparar: function (d) { var a = sinCeros(limpia(d.a)), b = sinCeros(limpia(d.b)), r = pasosArit(d.op, a, b); r.a = a; r.b = b; r.op = d.op; return r; },
      resumen: function (r) { var s = { '+': '+', '-': '−', c2: '−', x: '×', '/': '÷' }[r.op]; return sub(r.a, 2) + ' ' + s + ' ' + sub(r.b, 2) + ' = <b>' + esc(r.res) + '</b>'; },
      pasos: function (r) { return r.P; },
      dibujar: function (r, i, raiz) { $('#arit-fig', raiz).innerHTML = r.fig[i < 0 ? r.fig.length - 1 : i] || r.fig.filter(Boolean).pop() || ''; }
    });
    function gen(op, tag) {
      return function () {
        var a, b; if (op === '+') { a = R.int(9, 63); b = R.int(5, 63); } else if (op === '-') { a = R.int(20, 63); b = R.int(3, a - 1); } else if (op === 'x') { a = R.int(5, 15); b = R.int(3, 7); } else { b = R.int(2, 7); a = b * R.int(2, 9) + R.int(0, b - 1); }
        var A = C.aBase(a, 2), B = C.aBase(b, 2), r = pasosArit(op, A, B), s = { '+': '+', '-': '−', x: '×', '/': '÷' }[op];
        var campos = op === '/' ? [{ et: 'Cociente', texto: [r.q] }, { et: 'Residuo', texto: [r.r] }] : [{ et: 'Resultado (binario)', texto: [r.res] }];
        return { enun: 'Calcula ' + sub(A, 2) + ' ' + s + ' ' + sub(B, 2) + '.', campos: campos, resp: r.P.concat(r.fig.filter(Boolean).length ? [['Operación', r.fig.filter(Boolean).pop()]] : []), tag: tag };
      };
    }
    banco([gen('+', 'suma'), gen('-', 'resta'), gen('x', 'multiplicación'), gen('/', 'división')]);
  });

  /* ================= 2.4 Octal y hexadecimal ================= */
  function pasosOH(op, x, y, b) {
    var P = [], fig = [], vx = C.valor(x, b), vy = C.valor(y, b), S, res;
    if (op === '+') {
      S = C.suma(x, y, b); res = S.res;
      S.pasos.forEach(function (p, i) { P.push(['Columna ' + (i + 1), DIG[p.da] + (p.da > 9 ? ' (' + p.da + ')' : '') + ' + ' + DIG[p.db] + (p.db > 9 ? ' (' + p.db + ')' : '') + (p.c ? ' + 1' : '') + ' = ' + p.s + (p.s >= b ? ' ≥ ' + b + ' → ' + p.s + ' − ' + b + ' = ' + (p.s - b) + ': escribe <b>' + DIG[p.d] + '</b>, lleva 1' : ' &lt; ' + b + ' → escribe <b>' + DIG[p.d] + '</b>')]); fig.push(C.sumaHTML(S, b, i)); });
      if (S.res.length > S.n) { P.push(['Acarreo final', 'Se escribe el 1 a la izquierda.']); fig.push(C.sumaHTML(S, b, S.n)); }
    } else {
      S = C.resta(x, y, b); res = S.res;
      S.pasos.forEach(function (p, i) { var iz = p.da - p.p; P.push(['Columna ' + (i + 1), (p.p ? DIG[p.da] + ' − 1 (prestado) = ' + iz + '; ' : '') + (p.presta ? iz + ' &lt; ' + p.db + ': pide prestado ' + b + ' → ' + (iz + b) + ' − ' + p.db + ' = ' : iz + ' − ' + p.db + ' = ') + p.d + ' → <b>' + DIG[p.d] + '</b>']); fig.push(C.restaHTML(S, b, i)); });
    }
    var vr = C.valor(res, b);
    P.push(['Comprobación en decimal', M(vx + (op === '+' ? '+' : '-') + vy + '=' + vr) + ' ✔']); fig.push(op === '+' ? C.sumaHTML(S, b) : C.restaHTML(S, b));
    P.push(['En binario', sub(C.aBase(vx, 2), 2) + ' ' + (op === '+' ? '+' : '−') + ' ' + sub(C.aBase(vy, 2), 2) + ' = ' + sub(C.aBase(vr, 2), 2) + ': cada dígito ' + NB(b) + ' resume ' + (b === 8 ? 3 : 4) + ' bits.']); fig.push(fig[fig.length - 1]);
    return { P: P, fig: fig, res: res };
  }
  C.pagina('CIB1-U2-T04', function () {
    var svg = $('#reloj-svg'), base = 8, val = 0;
    function reloj(carry) {
      X.clear(svg); var cx = 150, cy = 130, r = 100, u = val % base, d = Math.floor(val / base) % base;
      el('circle', { cx: cx, cy: cy, r: r, fill: '#fff', stroke: '#7B3FA0', 'stroke-width': 4 }, svg);
      for (var k = 0; k < base; k++) { var a = -Math.PI / 2 + k * 2 * Math.PI / base; el('text', { x: cx + (r - 20) * Math.cos(a), y: cy + (r - 20) * Math.sin(a) + 5, 'text-anchor': 'middle', class: 'circ-lbl', fill: k === u ? '#C62828' : '#1E293B', text: DIG[k] }, svg); }
      var ang = -90 + u * 360 / base, h = el('line', { x1: cx, y1: cy, x2: cx + (r - 40), y2: cy, stroke: '#C62828', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg);
      h.setAttribute('transform', 'rotate(' + ang + ' ' + cx + ' ' + cy + ')'); el('circle', { cx: cx, cy: cy, r: 7, fill: '#C62828' }, svg);
      el('rect', { x: 330, y: 70, width: 260, height: 110, rx: 14, fill: '#F3E8FF', stroke: '#C39BD3', 'stroke-width': 2 }, svg);
      el('text', { x: 460, y: 140, 'text-anchor': 'middle', style: 'font:900 52px Consolas,monospace', fill: '#3B1A57', text: DIG[d] + DIG[u] }, svg);
      el('text', { x: 460, y: 205, 'text-anchor': 'middle', class: 'sis-txt', text: '= ' + val + ' en decimal (base ' + base + ')' }, svg);
      if (carry) { var t = el('text', { x: 400, y: 60, class: 'sis-retro', text: '¡Dio la vuelta: lleva 1 a la izquierda!' }, svg); t.classList.add('persona'); }
    }
    function mas(k) { var antes = Math.floor(val / base); val = (val + k) % (base * base); reloj(Math.floor(val / base) !== antes); }
    $$('#lab-reloj [data-base]').forEach(function (b) { b.addEventListener('click', function () { $$('#lab-reloj [data-base]').forEach(function (x) { x.classList.toggle('on', x === b); }); base = +b.dataset.base; val = 0; reloj(false); }); });
    $('#reloj-mas').addEventListener('click', function () { mas(1); }); $('#reloj-mas5').addEventListener('click', function () { mas(5); }); $('#reloj-cero').addEventListener('click', function () { val = 0; reloj(false); });
    reloj(false);
    X.ejemplo({
      raiz: '#ej-ohx', id: 'CIB1-U2-T04-ohx', propuesta: { b: '16', op: '+', x: '3AF', y: '1B8' },
      validar: function (d) { var b = +d.b, x = limpia(d.x), y = limpia(d.y); if (!C.valido(x, b) || !C.valido(y, b)) return 'En ' + NB(b) + ' solo se usan los dígitos ' + DIG.slice(0, b).split('').join(', ') + '.'; if (x.length > 8 || y.length > 8) return 'Usa a lo más 8 dígitos.'; if (d.op === '-' && C.valor(x, b) < C.valor(y, b)) return 'El primer número debe ser mayor o igual que el segundo.'; return null; },
      preparar: function (d) { var b = +d.b, x = sinCeros(limpia(d.x)), y = sinCeros(limpia(d.y)), r = pasosOH(d.op, x, y, b); r.x = x; r.y = y; r.b = b; r.op = d.op; return r; },
      resumen: function (r) { return sub(r.x, r.b) + (r.op === '+' ? ' + ' : ' − ') + sub(r.y, r.b) + ' = <b>' + sub(r.res, r.b) + '</b>'; },
      pasos: function (r) { return r.P; },
      dibujar: function (r, i, raiz) { $('#ohx-fig', raiz).innerHTML = r.fig[i < 0 ? r.fig.length - 1 : i]; }
    });
    function gen(b, op) { return function () { var x = R.int(b === 8 ? 64 : 256, b === 8 ? 511 : 4095), y = op === '+' ? R.int(b === 8 ? 20 : 100, b === 8 ? 511 : 4095) : R.int(b === 8 ? 10 : 50, x - 1), X1 = C.aBase(x, b), Y1 = C.aBase(y, b), r = pasosOH(op, X1, Y1, b); return { enun: 'Calcula en ' + NB(b) + ': ' + sub(X1, b) + (op === '+' ? ' + ' : ' − ') + sub(Y1, b), campos: [{ et: 'Resultado (base ' + b + ')', texto: [r.res, r.res.toLowerCase()] }], resp: r.P.concat([['Operación', r.fig[r.fig.length - 1]]]), tag: NB(b) + (op === '+' ? ' · suma' : ' · resta') }; }; }
    banco([gen(8, '+'), gen(16, '+'), gen(8, '-'), gen(16, '-')]);
  });

  /* ================= 2.5 Variable booleana ================= */
  var SIT = {
    alarma: { v: [['A', 'la alarma está armada', 'desarmada'], ['P', 'la puerta está abierta', 'cerrada'], ['M', 'el sensor detecta movimiento', 'no detecta']], s: ['S', 'la sirena suena', 'no suena'] },
    riego: { v: [['H', 'el suelo está seco', 'húmedo'], ['L', 'está lloviendo', 'no llueve']], s: ['V', 'la válvula de riego se abre', 'se cierra'] },
    puerta: { v: [['P', 'hay una persona frente al sensor', 'no hay'], ['N', 'la tienda está abierta', 'cerrada']], s: ['M', 'el motor abre la puerta', 'no la abre'] },
    voto: { v: [['E', 'tiene 18 años o más', 'es menor de edad'], ['K', 'tiene credencial para votar', 'no la tiene']], s: ['V', 'puede votar', 'no puede votar'] }
  };
  C.pagina('CIB1-U2-T05', function () {
    var svg = $('#rep-svg'), sw = $('#rep-sw'), A = 0;
    function rep() {
      X.clear(svg); var W = 640 / 6;
      ['Lógica', 'Interruptor', 'LED', 'Voltaje TTL', 'Java', 'PSeInt'].forEach(function (t, i) {
        var x = i * W + W / 2; el('rect', { x: i * W + 4, y: 8, width: W - 8, height: 210, rx: 12, fill: '#FCF8FF', stroke: '#C39BD3' }, svg); el('text', { x: x, y: 30, 'text-anchor': 'middle', class: 'sis-et', text: t.toUpperCase() }, svg);
        if (i === 0) el('text', { x: x, y: 125, 'text-anchor': 'middle', style: 'font:900 40px system-ui', fill: A ? '#2E7D32' : '#C62828', text: A ? 'V' : 'F' }, svg);
        if (i === 1) { el('circle', { cx: x - 30, cy: 120, r: 5, fill: '#334155' }, svg); el('circle', { cx: x + 30, cy: 120, r: 5, fill: '#334155' }, svg); var l = el('line', { x1: x - 30, y1: 120, x2: x + 28, y2: A ? 120 : 92, stroke: '#334155', 'stroke-width': 4, 'stroke-linecap': 'round' }, svg); l.style.transition = 'all .3s'; el('text', { x: x, y: 170, 'text-anchor': 'middle', class: 'sis-txt', text: A ? 'cerrado' : 'abierto' }, svg); }
        if (i === 2) { el('circle', { cx: x, cy: 112, r: 26, fill: A ? '#FFD54F' : '#E2E8F0', stroke: A ? '#C9A227' : '#94A3B8', 'stroke-width': 4, class: A ? 'led led--on' : 'led' }, svg); el('text', { x: x, y: 170, 'text-anchor': 'middle', class: 'sis-txt', text: A ? 'encendido' : 'apagado' }, svg); }
        if (i === 3) { el('rect', { x: x - 35, y: 70, width: 70, height: 60, rx: 8, fill: '#fff', stroke: '#334155', 'stroke-width': 2 }, svg); el('text', { x: x, y: 108, 'text-anchor': 'middle', style: 'font:800 20px Consolas,monospace', fill: '#1565C0', text: A ? '5.0 V' : '0.0 V' }, svg); el('text', { x: x, y: 170, 'text-anchor': 'middle', class: 'sis-txt', text: A ? 'nivel alto' : 'nivel bajo' }, svg); }
        if (i === 4) el('text', { x: x, y: 125, 'text-anchor': 'middle', style: 'font:800 17px Consolas,monospace', fill: '#0000C8', text: A ? 'true' : 'false' }, svg);
        if (i === 5) el('text', { x: x, y: 125, 'text-anchor': 'middle', style: 'font:800 15px Consolas,monospace', fill: '#5B2C83', text: A ? 'Verdadero' : 'Falso' }, svg);
        el('text', { x: x, y: 205, 'text-anchor': 'middle', style: 'font:900 18px Consolas,monospace', fill: '#3B1A57', text: 'A = ' + A }, svg);
      });
    }
    var csvg = $('#circ-svg'), csw = $('#circ-sw');
    function circ() {
      if (!csvg) return;
      var on = !!A, w = on ? '#2E7D32' : '#94A3B8', lazo = 'M80 92 V50 H254 M326 50 H520 V102 M520 158 V214 H80 V170', o = '';
      o += '<path d="' + lazo + '" fill="none" stroke="' + w + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>';
      if (on) o += '<path class="cir-flujo" d="M80 92 V50 H520 V102 M520 158 V214 H80 V170" fill="none" stroke="#B9F6CA" stroke-width="3" stroke-linecap="round"/>';
      o += '<line x1="80" y1="92" x2="80" y2="110" stroke="' + w + '" stroke-width="6"/><line x1="80" y1="156" x2="80" y2="170" stroke="' + w + '" stroke-width="6"/>' +
        '<line x1="54" y1="110" x2="106" y2="110" stroke="#C62828" stroke-width="3"/><line x1="66" y1="122" x2="94" y2="122" stroke="#334155" stroke-width="8"/><line x1="54" y1="142" x2="106" y2="142" stroke="#C62828" stroke-width="3"/><line x1="66" y1="156" x2="94" y2="156" stroke="#334155" stroke-width="8"/>' +
        '<text x="114" y="116" font-size="16" font-weight="800" fill="#C62828">+</text><text x="114" y="162" font-size="18" font-weight="800" fill="#334155">−</text><text x="44" y="132" text-anchor="end" font-size="12" font-weight="700" fill="#334155">Pila</text><text x="44" y="147" text-anchor="end" font-size="12" font-weight="700" fill="#334155">5 V</text>';
      o += '<circle cx="258" cy="50" r="6" fill="#334155"/><circle cx="322" cy="50" r="6" fill="#334155"/><line x1="258" y1="50" x2="' + (on ? 320 : 310) + '" y2="' + (on ? 50 : 14) + '" stroke="#334155" stroke-width="6" stroke-linecap="round" class="cir-palanca"/>' +
        '<text x="290" y="84" text-anchor="middle" font-size="13" font-weight="800" fill="' + (on ? '#2E7D32' : '#C62828') + '">Interruptor A = ' + A + '</text>';
      if (on) for (var k = 0; k < 8; k++) { var an = k * Math.PI / 4; o += '<line class="cir-rayo" x1="' + (520 + 34 * Math.cos(an)).toFixed(1) + '" y1="' + (130 + 34 * Math.sin(an)).toFixed(1) + '" x2="' + (520 + 46 * Math.cos(an)).toFixed(1) + '" y2="' + (130 + 46 * Math.sin(an)).toFixed(1) + '" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>'; }
      o += '<circle cx="520" cy="130" r="28" fill="' + (on ? '#FFD54F' : '#E2E8F0') + '" stroke="' + (on ? '#C9A227' : '#94A3B8') + '" stroke-width="4" class="' + (on ? 'led led--on' : 'led') + '"/><path d="M506 140 Q513 118 520 140 Q527 118 534 140" fill="none" stroke="' + (on ? '#B45309' : '#64748b') + '" stroke-width="2.5"/>' +
        '<text x="580" y="134" font-size="12" font-weight="700" fill="#334155">Foco</text>';
      o += '<text x="300" y="150" text-anchor="middle" font-size="15" font-weight="800" fill="' + (on ? '#2E7D32' : '#C62828') + '">' + (on ? 'Circuito cerrado: circula corriente' : 'Circuito abierto: no circula corriente') + '</text>' +
        '<text x="300" y="174" text-anchor="middle" font-size="12.5" fill="#475569">' + (on ? 'el foco enciende (1 lógico, cerca de 5 V)' : 'el foco está apagado (0 lógico, 0 V)') + '</text>';
      csvg.innerHTML = o;
      var m = $('#circ-msg'); if (m) m.textContent = on ? 'A = 1: el interruptor está cerrado y la corriente recorre todo el circuito.' : 'A = 0: el interruptor está abierto; el circuito se interrumpe y no hay corriente.';
    }
    function ponA(v) { A = v; [sw, csw].forEach(function (b) { if (!b) return; b.classList.toggle('on', !!A); b.setAttribute('aria-pressed', A ? 'true' : 'false'); b.textContent = 'A = ' + A; }); rep(); circ(); }
    if (csw) csw.addEventListener('click', function () { ponA(A ^ 1); });
    sw.addEventListener('click', function () { ponA(A ^ 1); });
    rep(); circ();
    X.ejemplo({
      raiz: '#ej-vb', id: 'CIB1-U2-T05-vb', propuesta: { s: 'alarma' },
      preparar: function (d) { return SIT[d.s] || SIT.alarma; },
      pasos: function (s) { var n = s.v.length; return s.v.map(function (v) { return ['Variable ' + v[0], M(v[0] + '=1') + ': ' + v[1] + ' · ' + M(v[0] + '=0') + ': ' + v[2] + '.']; }).concat([['Salida ' + s.s[0], M(s.s[0] + '=1') + ': ' + s.s[1] + ' · ' + M(s.s[0] + '=0') + ': ' + s.s[2] + '.'], ['Combinaciones', 'Con ' + n + ' variables de entrada hay ' + M('2^' + n + '=' + Math.pow(2, n)) + ' combinaciones posibles: serán las filas de la tabla de verdad.']]); }
    });
    var gR = C.preg([
      { p: 'En lógica de 5 V (TTL), una entrada de 4.2 V se interpreta como…', ok: '1 (nivel alto)', no: ['0 (nivel bajo)', 'un valor intermedio 0.5', 'un error de sintaxis'], r: 'En TTL una entrada de 2 V o más es nivel alto.' },
      { p: 'Un interruptor abierto representa el valor…', ok: '0', no: ['1', 'true', 'Verdadero'], r: 'Abierto: no pasa corriente → 0.' },
      { p: 'En Java, el valor booleano verdadero se escribe…', ok: '<code>true</code>', no: ['<code>Verdadero</code>', '<code>1</code>', '<code>TRUE()</code>'], r: 'Los literales booleanos de Java son <code>true</code> y <code>false</code>.' },
      { p: 'En PSeInt, el valor lógico falso se escribe…', ok: '<code>Falso</code>', no: ['<code>false</code>', '<code>0V</code>', '<code>No</code>'], r: 'PSeInt usa <code>Verdadero</code> y <code>Falso</code>.' },
      { p: '¿Quién propuso en 1854 el álgebra que hoy lleva su nombre?', ok: 'George Boole', no: ['Claude Shannon', 'Alan Turing', 'Maurice Karnaugh'], r: '<i>An Investigation of the Laws of Thought</i> (1854).' }
    ], 'representaciones');
    var gN = function () { var n = R.int(2, 6); return { enun: '¿Cuántas combinaciones de valores tienen ' + n + ' variables booleanas?', campos: [{ et: 'Combinaciones', v: Math.pow(2, n) }], resp: [['Regla', 'Cada variable tiene 2 valores: ' + MD('2^{' + n + '}=' + Math.pow(2, n))]], tag: 'combinaciones' }; };
    banco([gR, gN]);
  });

  /* ================= 2.6 Operaciones básicas ================= */
  var GATES = { NOT: "A'", AND: 'AB', OR: 'A+B', NAND: "(AB)'", NOR: "(A+B)'", XOR: 'A^B', XNOR: "(A^B)'" };
  var LEYES = { dm1: ['De Morgan (OR)', "(A+B)'", "A'B'"], dm2: ['De Morgan (AND)', "(AB)'", "A'+B'"], abs: ['Absorción', 'A+AB', 'A'], dis: ['Distributiva de la suma', 'A+BC', '(A+B)(A+C)'], com: ['Complemento', "A+A'", '1'] };
  C.pagina('CIB1-U2-T06', function () {
    var svg = $('#serie-svg'), env = { A: 0, B: 0 };
    function serie() {
      X.clear(svg);
      function swt(x, y, on, et) { el('circle', { cx: x, cy: y, r: 4, fill: '#334155' }, svg); el('circle', { cx: x + 44, cy: y, r: 4, fill: '#334155' }, svg); el('line', { x1: x, y1: y, x2: x + 42, y2: on ? y : y - 22, stroke: '#334155', 'stroke-width': 4, 'stroke-linecap': 'round' }, svg); el('text', { x: x + 22, y: y + 22, 'text-anchor': 'middle', class: 'circ-lbl', text: et }, svg); }
      function foco(x, y, on, et) { el('circle', { cx: x, cy: y, r: 16, fill: on ? '#FFD54F' : '#E2E8F0', stroke: on ? '#C9A227' : '#94A3B8', 'stroke-width': 3, class: on ? 'led led--on' : 'led' }, svg); el('text', { x: x, y: y + 36, 'text-anchor': 'middle', class: 'circ-lbl', text: et }, svg); }
      var s = env.A && env.B, p = env.A || env.B, w = function (d, on) { el('path', { d: d, fill: 'none', stroke: on ? '#2E7D32' : '#94A3B8', 'stroke-width': 3, class: on ? 'cable cable--on' : '' }, svg); };
      el('text', { x: 20, y: 24, class: 'sis-tit', text: 'Serie = AND' }, svg);
      w('M20 80 H60', s); swt(60, 80, env.A, 'A'); w('M104 80 H140', s); swt(140, 80, env.B, 'B'); w('M184 80 H240', s); foco(260, 80, s, 'A·B = ' + (s ? 1 : 0));
      el('text', { x: 340, y: 24, class: 'sis-tit', text: 'Paralelo = OR' }, svg);
      w('M340 60 H380 M340 60 V140 H380', p); swt(380, 60, env.A, 'A'); swt(380, 140, env.B, 'B'); w('M424 60 H470 V100 M424 140 H470 V100 H540', p); foco(560, 100, p, 'A+B = ' + (p ? 1 : 0));
    }
    $$('#lab-serie [data-sw]').forEach(function (b) { b.addEventListener('click', function () { var v = b.dataset.sw; env[v] ^= 1; b.classList.toggle('on', !!env[v]); b.setAttribute('aria-pressed', env[v] ? 'true' : 'false'); b.textContent = v + ' = ' + env[v]; serie(); }); });
    serie();
    var reinicios = [];
    $$('#gate-cat .gate-card').forEach(function (card) {
      var g = card.dataset.g, ast = C.parse(GATES[g]), vs = g === 'NOT' ? ['A'] : ['A', 'B'], k = 0, s = $('svg', card);
      function pinta() {
        var env2 = {}; vs.forEach(function (v, j) { env2[v] = (k >> (vs.length - 1 - j)) & 1; }); var out = C.ev(ast, env2);
        X.clear(s); var y0 = 35, gg = el('g', {}, s); C.compuerta(gg, g, 92, y0, out);
        vs.forEach(function (v, j) { var y = vs.length === 1 ? y0 : y0 - 10 + 20 * j; el('line', { x1: 14, y1: y, x2: 38, y2: y, stroke: env2[v] ? '#2E7D32' : '#94A3B8', 'stroke-width': 3 }, s); el('text', { x: 8, y: y + 4, 'text-anchor': 'middle', class: 'circ-lbl', text: env2[v] }, s); });
        el('line', { x1: 92, y1: y0, x2: 112, y2: y0, stroke: out ? '#2E7D32' : '#94A3B8', 'stroke-width': 3 }, s); el('text', { x: 116, y: y0 + 4, class: 'circ-lbl', fill: out ? '#C62828' : '#1E293B', text: out }, s);
        $('.gate-tv', card).innerHTML = C.tablaVerdad(ast, { vars: vs, marca: k, f: 'F' }); Util.tex(card);
      }
      card.setAttribute('tabindex', '0'); card.setAttribute('role', 'button'); card.setAttribute('aria-label', 'Compuerta ' + g + ': toca para cambiar las entradas');
      reinicios.push(function () { k = 0; pinta(); });
      card.addEventListener('click', function () { k = (k + 1) % (1 << vs.length); pinta(); });
      card.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); k = (k + 1) % (1 << vs.length); pinta(); } });
      pinta();
    });
    var rg = $('#gate-reset'); if (rg) rg.addEventListener('click', function () { reinicios.forEach(function (f) { f(); }); });
    X.ejemplo({
      raiz: '#ej-ley', id: 'CIB1-U2-T06-ley', propuesta: { ley: 'dm1' },
      preparar: function (d) { var l = LEYES[d.ley] || LEYES.dm1, a = C.parse(l[1]), b = C.parse(l[2]), vs = C.vars(a).concat(C.vars(b)).filter(function (v, i, A) { return A.indexOf(v) === i; }).sort(); return { l: l, a: a, b: b, vs: vs }; },
      resumen: function (v) { return '<b>' + v.l[0] + ':</b> ' + M(C.btex(v.a) + '=' + C.btex(v.b)); },
      pasos: function (v) { var F = C.filas(v.vs), ok = F.every(function (r) { return C.ev(v.a, r.env) === C.ev(v.b, r.env); }); return [['Variables', v.vs.join(', ') + ': ' + F.length + ' filas.'], ['Lado izquierdo', C.tablaVerdad(v.a, { vars: v.vs, sub: true })], ['Lado derecho', C.tablaVerdad(v.b, { vars: v.vs, sub: true })], ['Comparación', ok ? 'Las columnas finales coinciden en las ' + F.length + ' filas: la igualdad se cumple siempre ✔' : 'Hay filas distintas.']]; }
    });
    var gG = function () { var g = R.pick(Object.keys(GATES)), vs = g === 'NOT' ? ['A'] : ['A', 'B'], env2 = {}; vs.forEach(function (v) { env2[v] = R.int(0, 1); }); var o = C.ev(C.parse(GATES[g]), env2); return { enun: 'Compuerta <b>' + g + '</b> con ' + vs.map(function (v) { return M(v + '=' + env2[v]); }).join(' y ') + '. ¿Cuánto vale la salida?', campos: [{ et: 'F =', v: o }], resp: [['Tabla', C.tablaVerdad(C.parse(GATES[g]), { vars: vs, f: 'F' })], ['Resultado', M('F=' + o)]], tag: 'compuertas' }; };
    var gL = C.preg([
      { p: M('\\overline{A+B}=\\overline{A}\\cdot\\overline{B}') + ' es la ley de…', ok: 'De Morgan', no: ['absorción', 'distributiva', 'idempotencia'], r: 'El complemento de una suma es el producto de los complementos.' },
      { p: M('A+AB=A') + ' es la ley de…', ok: 'absorción', no: ['De Morgan', 'complemento', 'involución'], r: 'A absorbe al término AB.' },
      { p: M('A\\cdot\\overline{A}=0') + ' es la ley del…', ok: 'complemento', no: ['elemento nulo', 'identidad', 'idempotencia'], r: 'Una variable y su complemento nunca valen 1 al mismo tiempo.' },
      { p: M('A+A=A') + ' es la ley de…', ok: 'idempotencia', no: ['identidad', 'absorción', 'conmutativa'], r: 'Sumar algo consigo mismo no cambia su valor.' },
      { p: M('\\overline{\\overline{A}}=A') + ' es la ley de…', ok: 'involución', no: ['complemento', 'De Morgan', 'identidad'], r: 'Negar dos veces deja la variable igual.' },
      { p: M('A+BC=(A+B)(A+C)') + ' es la ley…', ok: 'distributiva de la suma sobre el producto', no: ['de absorción', 'de De Morgan', 'asociativa'], r: 'Es la forma dual de ' + M('A(B+C)=AB+AC') + '.' }
    ], 'leyes');
    var gS = C.preg([
      { p: 'Dos interruptores en serie que encienden un foco se comportan como la operación…', ok: 'AND', no: ['OR', 'NOT', 'XOR'], r: 'El foco enciende solo si ambos están cerrados.' },
      { p: 'Dos interruptores en paralelo que encienden un foco se comportan como la operación…', ok: 'OR', no: ['AND', 'NOT', 'NAND'], r: 'Basta un interruptor cerrado.' },
      { p: 'La compuerta que vale 1 solo cuando sus dos entradas son distintas es…', ok: 'XOR', no: ['XNOR', 'NAND', 'OR'], r: 'O exclusiva: ' + M('A\\oplus B=\\overline{A}B+A\\overline{B}') + '.' }
    ], 'interruptores');
    banco([gG, gL, gS]);
  });

  /* ================= 2.7 Función booleana y tablas ================= */
  C.pagina('CIB1-U2-T07', function () {
    var env = {}, ast = null;
    X.ejemplo({
      raiz: '#ej-tv', id: 'CIB1-U2-T07-tv', propuesta: { f: "A'B + AC'" },
      validar: function (d) { var p = parseSeguro(d.f); if (p.err) return 'Revisa la expresión: ' + p.err + '.'; if (C.vars(p.ast).length > 4) return 'Usa a lo más 4 variables.'; if (!C.vars(p.ast).length) return 'Usa al menos una variable.'; return null; },
      preparar: function (d) { var a = C.parse(d.f); return { ast: a, vs: C.vars(a), S: C.subs(a) }; },
      resumen: function (v) { return 'F = ' + M(C.btex(v.ast)) + ' · ' + v.vs.length + ' variables · ' + Math.pow(2, v.vs.length) + ' filas · F = 1 en las filas ' + (C.minterminos(v.ast).join(', ') || 'ninguna') + '.'; },
      pasos: function (v) {
        var P = [['Variables', v.vs.join(', ') + ' → ' + M('2^' + v.vs.length + '=' + Math.pow(2, v.vs.length)) + ' filas en orden binario.']];
        v.S.forEach(function (s, i) { P.push([i === v.S.length - 1 ? 'Columna final F' : 'Columna ' + (i + 1), M(C.btex(s)) + (s.t === 'not' ? ': se invierte' : s.t === 'and' ? ': vale 1 solo si ambos factores valen 1' : s.t === 'or' ? ': vale 1 si algún sumando vale 1' : ': vale 1 si son distintos') + '.']); });
        return P;
      },
      dibujar: function (v, i, raiz) {
        var k = i < 0 ? v.S.length : Math.max(0, i), parcial = v.S.slice(0, k);
        var head = v.vs.concat(parcial.map(function (s) { return M(C.btex(s)); })), F = C.filas(v.vs);
        $('#tv-fig', raiz).innerHTML = X.htable(['m'].concat(head), F.map(function (r) { return [{ v: r.m, c: 'tv-m' }].concat(v.vs.map(function (x) { return r.env[x]; })).concat(parcial.map(function (s, j) { var x = C.ev(s, r.env); return { v: x, c: (j === v.S.length - 1 ? 'tv-f ' : 'tv-sub ') + 'tv-' + x }; })); }), 'tabla-eq tabla-mx tabla-verdad');
        Util.tex($('#tv-fig', raiz));
        if (ast !== v.ast) { ast = v.ast; env = {}; v.vs.forEach(function (x) { env[x] = 0; }); interruptores($('#tv-sw', raiz), v.vs, env, function () { C.circuito($('#tv-circ', raiz), ast, env); }); }
        C.circuito($('#tv-circ', raiz), ast, env);
      }
    });
    var EXP = ["AB + C", "A'B + AB'", "(A+B)C'", "A(B+C)", "AB'C + A'", "(A+B)(A'+C)", "A'B'C'", "AB + A'C"];
    var gE = function () { var e = R.pick(EXP), a = C.parse(e), vs = C.vars(a), r = R.int(0, Math.pow(2, vs.length) - 1), env2 = {}; vs.forEach(function (v, k) { env2[v] = (r >> (vs.length - 1 - k)) & 1; }); var f = C.ev(a, env2); return { enun: 'Evalúa ' + M('F=' + C.btex(a)) + ' con ' + vs.map(function (v) { return M(v + '=' + env2[v]); }).join(', ') + '.', campos: [{ et: 'F =', v: f }], resp: [['Tabla con columnas intermedias', C.tablaVerdad(a, { sub: true, marca: r })], ['Resultado', 'Fila ' + r + ': ' + M('F=' + f)]], tag: 'evaluar' }; };
    var gN = function () { var n = R.int(2, 5); return { enun: '¿Cuántas filas tiene la tabla de verdad de una función de ' + n + ' variables?', campos: [{ et: 'Filas', v: Math.pow(2, n) }], resp: [['Regla', MD('2^{' + n + '}=' + Math.pow(2, n))]], tag: 'filas' }; };
    var gC = function () { var e = R.pick(EXP.filter(function (x) { return C.vars(C.parse(x)).length === 3; })), a = C.parse(e), col = C.minterminos(a, ['A', 'B', 'C']); var otras = EXP.filter(function (x) { return x !== e && C.vars(C.parse(x)).length === 3; }).map(function (x) { return M(C.btex(C.parse(x))); }); return X.opcion('¿Qué expresión vale 1 exactamente en las filas ' + col.join(', ') + ' (variables A, B, C)?', M(C.btex(a)), otras, [['Tabla', C.tablaVerdad(a, { vars: ['A', 'B', 'C'] })]], { tag: 'tabla → expresión' }); };
    banco([gE, gN, gC]);
  });

  /* ================= 2.8 Caja negra ================= */
  var OCULTAS = ['AB + C', "A'B + AB'", 'AB + AC + BC', "A(B + C')", "A'C + B", "(A + B)C'", "A'B'C'", "A + B'C"];
  var PROB = {
    alarma: { t: 'Una alarma suena si está armada (A) y además la puerta está abierta (P) o hay movimiento (M).', v: ['A', 'P', 'M'], f: 'A(P+M)', sig: ['A: alarma armada', 'P: puerta abierta', 'M: movimiento'] },
    votacion: { t: 'Tres jueces (A, B, C) votan sí (1) o no (0). La propuesta se aprueba con mayoría.', v: ['A', 'B', 'C'], f: 'AB+AC+BC', sig: ['A, B, C: voto de cada juez'] },
    lampara: { t: 'Una lámpara solar enciende si es de noche (N) y la batería tiene carga (B).', v: ['B', 'N'], f: 'BN', sig: ['B: batería con carga', 'N: es de noche'] },
    bomba: { t: 'Una bomba sube agua si la cisterna tiene agua (C) y el tinaco no está lleno (T = 1 si está lleno).', v: ['C', 'T'], f: "CT'", sig: ['C: cisterna con agua', 'T: tinaco lleno'] }
  };
  C.pagina('CIB1-U2-T08', function () {
    var svg = $('#caja-svg'), env = { A: 0, B: 0, C: 0 }, oculta = null, vistos = {};
    function nueva() { oculta = C.parse(R.pick(OCULTAS)); vistos = {}; env.A = env.B = env.C = 0; interruptores($('#caja-sw'), ['A', 'B', 'C'], env, pinta); $('#caja-msg').className = 'lab-msg'; $('#caja-msg').textContent = ''; pinta(); }
    function pinta() {
      var f = C.ev(oculta, env), m = env.A * 4 + env.B * 2 + env.C; vistos[m] = f; X.clear(svg);
      ['A', 'B', 'C'].forEach(function (v, i) { var y = 60 + i * 50; el('line', { x1: 60, y1: y, x2: 230, y2: y, stroke: env[v] ? '#2E7D32' : '#94A3B8', 'stroke-width': 4, class: env[v] ? 'cable cable--on' : '' }, svg); el('text', { x: 40, y: y + 6, 'text-anchor': 'middle', class: 'circ-lbl', text: v + '=' + env[v] }, svg); });
      el('rect', { x: 230, y: 30, width: 180, height: 160, rx: 14, fill: '#1E1E1E' }, svg); el('text', { x: 320, y: 125, 'text-anchor': 'middle', style: 'font:900 64px system-ui', fill: '#C9A227', text: '?' }, svg);
      el('line', { x1: 410, y1: 110, x2: 540, y2: 110, stroke: f ? '#2E7D32' : '#94A3B8', 'stroke-width': 4 }, svg);
      el('circle', { cx: 565, cy: 110, r: 22, fill: f ? '#FFD54F' : '#E2E8F0', stroke: f ? '#C9A227' : '#94A3B8', 'stroke-width': 4, class: f ? 'led led--on' : 'led' }, svg); el('text', { x: 565, y: 155, 'text-anchor': 'middle', class: 'circ-lbl', text: 'F=' + f }, svg);
      var rows = []; for (var k = 0; k < 8; k++) rows.push([{ v: k, c: 'tv-m' }, (k >> 2) & 1, (k >> 1) & 1, k & 1, k in vistos ? { v: vistos[k], c: 'tv-f tv-' + vistos[k] + (k === m ? ' mx-on' : '') } : { v: '?', c: k === m ? 'mx-on' : '' }]);
      $('#caja-tabla').innerHTML = X.htable(['m', 'A', 'B', 'C', 'F'], rows, 'tabla-eq tabla-mx tabla-verdad') + '<p class="mx-nota">Filas observadas: ' + Object.keys(vistos).length + ' de 8.</p>';
    }
    $('#caja-form').addEventListener('submit', function (e) { e.preventDefault(); var p = parseSeguro($('#caja-f').value), msg = $('#caja-msg'); if (p.err) return X.aviso(msg, 'Revisa la expresión: ' + p.err + '.'); if (equivalentes(p.ast, oculta)) X.okMsg(msg, '✔ ¡Correcto! La caja contenía ' + M(C.btex(oculta)) + ' y tu expresión es equivalente.'); else X.aviso(msg, '✘ Tu expresión no tiene la misma tabla. Observa más filas.'); });
    $('#caja-nueva').addEventListener('click', nueva);
    nueva();
    X.ejemplo({
      raiz: '#ej-cn', id: 'CIB1-U2-T08-cn', propuesta: { p: 'alarma' },
      preparar: function (d) { var p = PROB[d.p] || PROB.alarma, a = C.parse(p.f), mins = C.minterminos(a, p.v), q = C.qm(p.v.length, mins); return { p: p, a: a, mins: mins, sol: q.sol }; },
      resumen: function (v) { return 'F = ' + M(C.solTex(v.sol, v.p.v)); },
      pasos: function (v) { var p = v.p; return [['Problema', esc(p.t)], ['Entradas y salida', p.sig.join(' · ') + ' · F: salida.'], ['Tabla de verdad', C.tablaVerdad(v.a, { vars: p.v, f: 'F' })], ['Suma de productos', MD('F=' + C.sumaM(v.mins) + '=' + C.sopTex(v.mins, p.v))], ['Función reducida', MD('F=' + C.solTex(v.sol, p.v)) + 'Es <b>equivalente</b>: tiene la misma tabla con menos compuertas.']]; },
      dibujar: function (v, i, raiz) { $('#cn-fig', raiz).innerHTML = ''; }
    });
    var gP = function () { var k = R.pick(Object.keys(PROB)), p = PROB[k], a = C.parse(p.f), r = R.int(0, Math.pow(2, p.v.length) - 1), env2 = {}; p.v.forEach(function (v, j) { env2[v] = (r >> (p.v.length - 1 - j)) & 1; }); var f = C.ev(a, env2); return { enun: esc(p.t) + '<br>Si ' + p.v.map(function (v) { return M(v + '=' + env2[v]); }).join(', ') + ', ¿cuánto vale la salida F?', campos: [{ et: 'F =', v: f }], resp: [['Función', MD('F=' + C.btex(a))], ['Tabla', C.tablaVerdad(a, { vars: p.v, marca: r, f: 'F' })]], tag: 'caja negra' }; };
    var gE = function () { var pares = [["A + A'B", 'A + B'], ["AB + AB'", 'A'], ["(A + B)(A + B')", 'A'], ["A'B' + A'B", "A'"], ['AB + A', 'A'], ["(AB)'", "A' + B'"]], p = R.pick(pares), otros = pares.filter(function (x) { return x !== p; }).map(function (x) { return M(C.btex(C.parse(x[1]))); }); return X.opcion('¿Qué expresión es equivalente a ' + M(C.btex(C.parse(p[0]))) + '?', M(C.btex(C.parse(p[1]))), otros.concat([M('A\\,B'), M('\\overline{B}')]), [['Tablas', C.tablaVerdad(C.parse(p[0]), { vars: C.vars(C.parse(p[0])) }) + C.tablaVerdad(C.parse(p[1]), { vars: C.vars(C.parse(p[0])) })]], { tag: 'equivalencia' }); };
    banco([gP, gE]);
  });

  /* ================= 2.9 Suma de productos ================= */
  C.pagina('CIB1-U2-T09', function () {
    X.ejemplo({
      raiz: '#ej-sop', id: 'CIB1-U2-T09-sop', propuesta: { n: '3', m: '1, 3, 6' },
      validar: function (d) { var n = +d.n, L = listaNums(d.m, 1 << n); if (!L) return 'Escribe números de fila entre 0 y ' + ((1 << n) - 1) + ', separados por comas.'; return null; },
      preparar: function (d) { var n = +d.n; return { n: n, vs: VS(n), mins: listaNums(d.m, 1 << n) }; },
      resumen: function (v) { return MD('F=' + C.sumaM(v.mins) + '=' + C.sopTex(v.mins, v.vs)); },
      pasos: function (v) {
        var P = [['Filas con F = 1', v.mins.length ? v.mins.join(', ') : 'ninguna (F = 0)']];
        v.mins.forEach(function (m) { var b = pad(m.toString(2), v.n); P.push(['Fila ' + m, v.vs.map(function (x, k) { return x + '=' + b[k]; }).join(', ') + ' → ' + M('m_{' + m + '}=' + C.minTex(m, v.vs)) + ' (el 0 se niega, el 1 queda igual)']); });
        P.push(['Suma de productos', MD('F=' + C.sopTex(v.mins, v.vs))]);
        return P;
      },
      dibujar: function (v, i, raiz) {
        var mk = i >= 1 && i <= v.mins.length ? v.mins[i - 1] : null, F = C.filas(v.vs);
        $('#sop-tabla', raiz).innerHTML = X.htable(['m'].concat(v.vs).concat(['F', 'Mintérmino']), F.map(function (r) { var f = v.mins.indexOf(r.m) >= 0 ? 1 : 0; return [{ v: r.m, c: 'tv-m' }].concat(v.vs.map(function (x) { return r.env[x]; })).concat([{ v: f, c: 'tv-f tv-' + f + (r.m === mk ? ' mx-on' : '') }, f ? M(C.minTex(r.m, v.vs)) : '']); }), 'tabla-eq tabla-mx tabla-verdad');
        Util.tex($('#sop-tabla', raiz));
      }
    });
    var gM = function () { var n = R.pick([3, 4]), vs = VS(n), m = R.int(0, (1 << n) - 1), otros = []; for (var k = 0; k < (1 << n); k++) if (k !== m) otros.push(M(C.minTex(k, vs))); return X.opcion('¿Cuál es el mintérmino ' + M('m_{' + m + '}') + ' con variables ' + vs.join(', ') + '?', M(C.minTex(m, vs)), R.shuffle(otros).slice(0, 5), [['Fila ' + m, m + ' = <code>' + pad(m.toString(2), n) + '</code>: cada 0 se niega → ' + M(C.minTex(m, vs))]], { tag: 'mintérmino' }); };
    var gS = function () { var mins = []; for (var k = 0; k < 8; k++) if (Math.random() < 0.45) mins.push(k); if (!mins.length) mins = [R.int(0, 7)]; var a = C.parse(C.sopTex(mins, ['A', 'B', 'C']).replace(/\\overline\{(\w)\}/g, "$1'")); return { enun: 'Esta tabla tiene F = 1 en algunas filas. Escribe la lista de mintérminos separados por comas (por ejemplo 1,3,6).' + C.tablaVerdad(a, { vars: ['A', 'B', 'C'], f: 'F' }), campos: [{ et: 'Σm(…)', texto: [mins.join(','), mins.join(', ')] }], resp: [['Función', MD('F=' + C.sumaM(mins) + '=' + C.sopTex(mins, ['A', 'B', 'C']))]], tag: 'Σm' }; };
    var gC = function () { var n = R.pick([2, 3, 4]), mins = R.shuffle(Array.from({ length: 1 << n }, function (x, i) { return i; })).slice(0, R.int(1, (1 << n) - 1)).sort(function (a, b) { return a - b; }); return { enun: 'La función ' + M('F=' + C.sumaM(mins)) + ' tiene ' + n + ' variables. ¿Cuántos productos tiene su forma canónica y cuántas filas valen 0?', campos: [{ et: 'Productos', v: mins.length }, { et: 'Filas con 0', v: (1 << n) - mins.length }], resp: [['Canónica', MD('F=' + C.sopTex(mins, VS(n)))], ['Conteo', 'Un producto por cada mintérmino; ' + M('2^' + n + '-' + mins.length + '=' + ((1 << n) - mins.length)) + ' filas valen 0.']], tag: 'conteo' }; };
    banco([gM, gS, gC]);
  });

  /* ================= 2.10 Simplificación ================= */
  var SIMP = {
    e1: { m: [1, 3, 6, 7], p: [["A'B'C + A'BC + ABC' + ABC", 'Suma de productos canónica'], ["A'C(B' + B) + AB(C' + C)", 'Distributiva (factor común)'], ["A'C·1 + AB·1", 'Complemento: X + X\' = 1'], ["A'C + AB", 'Identidad: X·1 = X']] },
    e2: { m: [3, 5, 6, 7], p: [["A'BC + AB'C + ABC' + ABC", 'Suma de productos canónica'], ["A'BC + ABC + AB'C + ABC + ABC' + ABC", 'Idempotencia: ABC = ABC + ABC + ABC'], ["BC(A' + A) + AC(B' + B) + AB(C' + C)", 'Distributiva (factor común)'], ['BC + AC + AB', 'Complemento e identidad']] },
    e3: { m: [0, 1, 2, 3, 7], p: [["A'B'C' + A'B'C + A'BC' + A'BC + ABC", 'Suma de productos canónica'], ["A'B'(C' + C) + A'B(C' + C) + ABC", 'Distributiva'], ["A'B' + A'B + ABC", 'Complemento e identidad'], ["A'(B' + B) + ABC", 'Distributiva'], ["A' + ABC", 'Complemento e identidad'], ["A' + BC", 'Absorción del complemento: X\' + XY = X\' + Y']] },
    e4: { m: [2, 3, 6, 7], p: [["A'BC' + A'BC + ABC' + ABC", 'Suma de productos canónica'], ["A'B(C' + C) + AB(C' + C)", 'Distributiva'], ["A'B + AB", 'Complemento e identidad'], ["B(A' + A)", 'Distributiva'], ['B', 'Complemento e identidad']] }
  };
  C.pagina('CIB1-U2-T10', function () {
    X.ejemplo({
      raiz: '#ej-simp', id: 'CIB1-U2-T10-simp', propuesta: { e: 'e1' },
      preparar: function (d) { var e = SIMP[d.e] || SIMP.e1; return { e: e, ini: C.parse(e.p[0][0]), fin: C.parse(e.p[e.p.length - 1][0]) }; },
      resumen: function (v) { return MD('F=' + C.sumaM(v.e.m) + '=' + C.btex(v.fin)); },
      pasos: function (v) { return v.e.p.map(function (p, i) { return [p[1], MD((i ? '=' : 'F=') + C.btex(C.parse(p[0])))]; }).concat([['Comprobación', equivalentes(v.ini, v.fin) ? 'Las tablas de verdad de la primera y la última expresión son iguales ✔' : '—']]); },
      dibujar: function (v, i, raiz) { $('#simp-fig', raiz).innerHTML = i === v.e.p.length ? C.tablaVerdad(v.fin, { vars: ['A', 'B', 'C'], f: M(C.btex(v.fin)) }) : ''; Util.tex($('#simp-fig', raiz)); }
    });
    $('#eq-form').addEventListener('submit', function (e) {
      e.preventDefault(); var p1 = parseSeguro($('#eq-1').value), p2 = parseSeguro($('#eq-2').value), msg = $('#eq-msg'), tb = $('#eq-tabla');
      if (p1.err || p2.err) { tb.innerHTML = ''; return X.aviso(msg, 'Revisa: ' + (p1.err || p2.err) + '.'); }
      var vs = C.vars(p1.ast).concat(C.vars(p2.ast)).filter(function (v, i, A) { return A.indexOf(v) === i; }).sort(), F = C.filas(vs), dif = 0;
      tb.innerHTML = X.htable(['m'].concat(vs).concat([M(C.btex(p1.ast)), M(C.btex(p2.ast))]), F.map(function (r) { var a = C.ev(p1.ast, r.env), b = C.ev(p2.ast, r.env); if (a !== b) dif++; return [{ v: r.m, c: 'tv-m' }].concat(vs.map(function (x) { return r.env[x]; })).concat([{ v: a, c: a !== b ? 'mx-on' : '' }, { v: b, c: a !== b ? 'mx-on' : '' }]); }), 'tabla-eq tabla-mx tabla-verdad'); Util.tex(tb);
      if (dif) X.aviso(msg, '✘ No son equivalentes: difieren en ' + dif + ' fila(s) (resaltadas).'); else X.okMsg(msg, '✔ Son equivalentes: coinciden en las ' + F.length + ' filas.');
    });
    $('#eq-form').dispatchEvent(new Event('submit'));
    var gL = C.preg([
      { p: 'En el paso ' + M("A'C(B'+B)\\;\\to\\;A'C\\cdot 1") + ' se aplicó…', ok: 'complemento', no: ['De Morgan', 'absorción', 'involución'], r: M("B'+B=1") + '.' },
      { p: 'En el paso ' + M('AB+AC\\;\\to\\;A(B+C)') + ' se aplicó…', ok: 'distributiva (factor común)', no: ['asociativa', 'idempotencia', 'complemento'], r: 'Se saca A como factor común.' },
      { p: 'En el paso ' + M('A+AB\\;\\to\\;A') + ' se aplicó…', ok: 'absorción', no: ['identidad', 'De Morgan', 'conmutativa'], r: 'A absorbe a AB.' },
      { p: 'Para combinar ABC con dos términos distintos se escribe ' + M('ABC=ABC+ABC') + '. Esa ley es…', ok: 'idempotencia', no: ['involución', 'complemento', 'elemento nulo'], r: M('X+X=X') + ', leída al revés.' }
    ], 'leyes');
    var gS = function () { var mins = R.shuffle([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, R.int(2, 5)).sort(function (a, b) { return a - b; }), vs = ['A', 'B', 'C'], sol = C.qm(3, mins).sol, ok = M(C.solTex(sol, vs)), ds = []; for (var t = 0; t < 8 && ds.length < 4; t++) { var m2 = mins.slice(); var k = R.int(0, 7); if (m2.indexOf(k) >= 0) m2.splice(m2.indexOf(k), 1); else m2.push(k); if (!m2.length) continue; var d = M(C.solTex(C.qm(3, m2.sort()).sol, vs)); if (d !== ok && ds.indexOf(d) < 0) ds.push(d); } return X.opcion('¿Cuál es la forma simplificada de ' + M('F=' + C.sumaM(mins)) + ' (variables A, B, C)?', ok, ds, [['Canónica', MD(C.sopTex(mins, vs))], ['Simplificada', MD(C.solTex(sol, vs))]], { tag: 'simplificar' }); };
    banco([gL, gS]);
  });

  /* ================= 2.11 Mapas de Karnaugh ================= */
  function grupoDesc(p, vs) { var n = vs.length, celdas = []; for (var m = 0; m < (1 << n); m++) if (C.cubre(p, m)) celdas.push('m' + m); var quedan = [], van = []; vs.forEach(function (v, k) { var bit = 1 << (n - 1 - k); if (p.d & bit) van.push(v); else quedan.push(v); }); return 'Grupo de ' + celdas.length + ' (' + celdas.join(', ') + '): ' + (van.length ? 'cambian ' + van.join(', ') + ' y se eliminan; ' : '') + 'queda ' + M(C.impTex(p, vs)) + '.'; }
  C.pagina('CIB1-U2-T11', function () {
    X.ejemplo({
      raiz: '#ej-km', id: 'CIB1-U2-T11-km', propuesta: { n: '4', m: '0, 2, 5, 7, 8, 10, 13, 15', x: '' },
      validar: function (d) { var n = +d.n, L = listaNums(d.m, 1 << n), Dc = d.x.trim() ? listaNums(d.x, 1 << n) : []; if (!L) return 'Escribe mintérminos entre 0 y ' + ((1 << n) - 1) + '.'; if (!Dc) return 'Los indiferentes también deben estar entre 0 y ' + ((1 << n) - 1) + '.'; if (L.some(function (m) { return Dc.indexOf(m) >= 0; })) return 'Un número no puede ser mintérmino e indiferente a la vez.'; return null; },
      preparar: function (d) { var n = +d.n, L = listaNums(d.m, 1 << n), Dc = d.x.trim() ? listaNums(d.x, 1 << n) : [], vals = []; for (var m = 0; m < (1 << n); m++) vals.push(L.indexOf(m) >= 0 ? 1 : Dc.indexOf(m) >= 0 ? 'X' : 0); var q = C.qm(n, L, Dc); return { n: n, vs: VS(n), L: L, Dc: Dc, vals: vals, sol: q.sol }; },
      resumen: function (v) { return MD('F=' + C.sumaM(v.L) + (v.Dc.length ? '+d(' + v.Dc.join(',') + ')' : '') + '=' + C.solTex(v.sol, v.vs)); },
      pasos: function (v) { return [['Acomodar', 'Se escribe 1 en las celdas de los mintérminos' + (v.Dc.length ? ' y X en las indiferentes' : '') + '. Filas y columnas siguen el código Gray.']].concat(v.sol.map(function (p, i) { return ['Grupo ' + (i + 1), grupoDesc(p, v.vs)]; })).concat([['Expresión mínima', MD('F=' + C.solTex(v.sol, v.vs))]]); },
      dibujar: function (v, i, raiz) { var g = i < 0 ? v.sol : v.sol.slice(0, Math.max(0, i)); $('#km-fig', raiz).innerHTML = C.kmapHTML(v.n, v.vals, v.vs, g) + (g.length ? '<div>' + g.map(function (p, k) { return '<span class="grupo-chip" style="--gc:' + C.GCOL[k % C.GCOL.length] + '">' + M(C.impTex(p, v.vs)) + '</span>'; }).join('') + '</div>' : ''); Util.tex($('#km-fig', raiz)); }
    });
    var n = 4, vals = [];
    function reset() { vals = []; for (var m = 0; m < (1 << n); m++) vals.push(0); }
    function pinta() {
      var L = [], Dc = []; vals.forEach(function (x, m) { if (x === 1) L.push(m); if (x === 'X') Dc.push(m); });
      var sol = C.qm(n, L, Dc).sol, vs = VS(n); $('#km-edit').innerHTML = C.kmapHTML(n, vals, vs, sol, { editable: true });
      $('#km-edit-res').innerHTML = MD('F=' + (L.length ? C.sumaM(L) : '0') + (Dc.length ? '+d(' + Dc.join(',') + ')' : '') + '=' + C.solTex(sol, vs)); Util.tex($('#km-edit-res'));
    }
    $('#km-edit').addEventListener('click', function (e) { var c = e.target.closest('[data-m]'); if (!c) return; var m = +c.dataset.m; vals[m] = vals[m] === 0 ? 1 : vals[m] === 1 ? 'X' : 0; pinta(); var q = $('#km-edit [data-m="' + m + '"]'); if (q) q.focus(); });
    $('#km-edit').addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('[data-m]')) { e.preventDefault(); e.target.click(); } });
    $$('[data-kn]').forEach(function (b) { b.addEventListener('click', function () { $$('[data-kn]').forEach(function (x) { x.classList.toggle('on', x === b); }); n = +b.dataset.kn; reset(); pinta(); }); });
    reset(); [1, 5, 7, 13, 15].forEach(function (m) { vals[m] = 1; }); pinta();
    var gK = function () { var nn = R.pick([3, 4]), vs = VS(nn), all = Array.from({ length: 1 << nn }, function (x, i) { return i; }), mins = R.shuffle(all).slice(0, R.int(3, nn === 3 ? 5 : 8)).sort(function (a, b) { return a - b; }), sol = C.qm(nn, mins).sol, ok = M(C.solTex(sol, vs)), ds = [], vals2 = all.map(function (m) { return mins.indexOf(m) >= 0 ? 1 : 0; });
      for (var t = 0; t < 20 && ds.length < 4; t++) { var m2 = mins.slice(), k = R.int(0, all.length - 1); if (m2.indexOf(k) >= 0) m2.splice(m2.indexOf(k), 1); else m2.push(k); if (!m2.length) continue; var d = M(C.solTex(C.qm(nn, m2.sort(function (a, b) { return a - b; })).sol, vs)); if (d !== ok && ds.indexOf(d) < 0) ds.push(d); }
      return X.opcion('Simplifica con el mapa de Karnaugh:' + C.kmapHTML(nn, vals2, vs, []), ok, ds, [['Grupos', C.kmapHTML(nn, vals2, vs, sol) + sol.map(function (p) { return grupoDesc(p, vs); }).join('<br>')], ['Resultado', MD('F=' + C.solTex(sol, vs))]], { tag: 'Karnaugh' }); };
    var gG = C.preg([
      { p: '¿Cuál es el orden de las columnas de un mapa con dos variables (código Gray)?', ok: '00, 01, 11, 10', no: ['00, 01, 10, 11', '00, 10, 01, 11', '11, 10, 01, 00'], r: 'En código Gray dos vecinos difieren en un solo bit.' },
      { p: 'Un grupo de 4 celdas en un mapa de 4 variables da un producto de…', ok: '2 literales', no: ['4 literales', '1 literal', '3 literales'], r: 'Un grupo de ' + M('2^k') + ' celdas elimina k variables: 4 − 2 = 2.' },
      { p: '¿Se puede formar un grupo de 6 celdas?', ok: 'No, los grupos tienen 1, 2, 4, 8 o 16 celdas', no: ['Sí, si son vecinas', 'Sí, en mapas de 4 variables', 'Solo con indiferentes'], r: 'Los grupos deben ser potencias de 2.' },
      { p: 'Las celdas m0 y m2 de un mapa de 3 variables (A | BC)…', ok: 'son vecinas porque el mapa da la vuelta', no: ['no son vecinas', 'solo se agrupan con m1', 'están en filas distintas'], r: 'Las columnas 00 y 10 se tocan por los bordes.' }
    ], 'reglas');
    banco([gK, gG]);
  });

  /* ================= 2.12 Implementación ================= */
  var PATAS2 = [[1, 2, 3], [4, 5, 6], [9, 10, 8], [12, 13, 11]], PATAS1 = [[1, 2], [3, 4], [5, 6], [9, 8], [11, 10], [13, 12]];
  var CI = { and: '74LS08', or: '74LS32', xor: '74LS86', not: '74LS04' };
  function conteo(ast) {
    var c = { and: 0, or: 0, xor: 0, not: 0 }, nots = {}, lista = [];
    (function f(n) {
      if (n.t === 'not') { var k = C.bstr(n); if (!nots[k]) { nots[k] = 1; c.not++; lista.push(['not', C.bstr(n.a)]); } f(n.a); return; }
      if (n.t === 'and' || n.t === 'or' || n.t === 'xor') { c[n.t]++; lista.push([n.t, C.bstr(n.a) + ', ' + C.bstr(n.b)]); f(n.a); f(n.b); }
    })(ast);
    return { c: c, lista: lista };
  }
  C.pagina('CIB1-U2-T12', function () {
    var env = {}, actual = null;
    X.ejemplo({
      raiz: '#ej-impl', id: 'CIB1-U2-T12-impl', propuesta: { f: "AB + A'C" },
      validar: function (d) { var p = parseSeguro(d.f); if (p.err) return 'Revisa la expresión: ' + p.err + '.'; if (C.vars(p.ast).length > 4) return 'Usa a lo más 4 variables.'; return null; },
      preparar: function (d) { var a = C.parse(d.f), k = conteo(a); return { ast: a, vs: C.vars(a), k: k }; },
      resumen: function (v) { var c = v.k.c; return Object.keys(c).filter(function (t) { return c[t]; }).map(function (t) { var por = t === 'not' ? 6 : 4; return Math.ceil(c[t] / por) + ' × ' + CI[t] + ' (' + c[t] + ' ' + t.toUpperCase() + ')'; }).join(' · ') || 'No necesita compuertas.'; },
      pasos: function (v) {
        var c = v.k.c, uso = { and: 0, or: 0, xor: 0, not: 0 }, con = v.k.lista.map(function (g) { var t = g[0], i = uso[t]++, por = t === 'not' ? 6 : 4, chip = Math.floor(i / por) + 1, pt = (t === 'not' ? PATAS1 : PATAS2)[i % por]; return CI[t] + ' #' + chip + ', compuerta ' + (i % por + 1) + ': ' + (t === 'not' ? 'entrada pata ' + pt[0] + ' (' + esc(g[1]) + ') → salida pata ' + pt[1] : 'entradas patas ' + pt[0] + ' y ' + pt[1] + ' (' + esc(g[1]) + ') → salida pata ' + pt[2]); });
        return [['Función', MD('F=' + C.btex(v.ast)) + 'Entradas: ' + v.vs.join(', ') + ' (un interruptor con resistencia a tierra para cada una).'],
          ['Compuertas de 2 entradas', 'AND: ' + c.and + ' · OR: ' + c.or + ' · XOR: ' + c.xor + ' · NOT: ' + c.not + '. Un producto de k variables usa k − 1 compuertas AND de 2 entradas.'],
          ['Circuitos integrados', Object.keys(c).filter(function (t) { return c[t]; }).map(function (t) { var por = t === 'not' ? 6 : 4; return CI[t] + ': ' + M('\\left\\lceil\\dfrac{' + c[t] + '}{' + por + '}\\right\\rceil=' + Math.ceil(c[t] / por)); }).join(' · ') || '—'],
          ['Conexiones sugeridas', con.length ? '<ul class="mb-0">' + con.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '—'],
          ['Alimentación y salida', 'Pata 14 de cada CI a +5 V y pata 7 a tierra. La salida final va a una resistencia de 220 Ω y a un LED hacia tierra.'],
          ['Prueba', 'Recorre las ' + Math.pow(2, v.vs.length) + ' combinaciones con los interruptores y compara el LED con la tabla de verdad.']];
      },
      dibujar: function (v, i, raiz) { if (actual !== v.ast) { actual = v.ast; env = {}; v.vs.forEach(function (x) { env[x] = 0; }); interruptores($('#impl-sw', raiz), v.vs, env, function () { C.circuito($('#impl-circ', raiz), actual, env); }); } C.circuito($('#impl-circ', raiz), actual, env); }
    });
    var gP = function () { var chip = R.pick(['74LS08', '74LS32', '74LS86', '74LS00']), k = R.int(0, 3), pt = PATAS2[k]; return { enun: 'En el ' + chip + ', la compuerta con entradas en las patas ' + pt[0] + ' y ' + pt[1] + ', ¿en qué pata tiene su salida?', campos: [{ et: 'Pata', v: pt[2] }], resp: [['Distribución', '1, 2 → 3 · 4, 5 → 6 · 9, 10 → 8 · 12, 13 → 11. Pata 14: +5 V; pata 7: tierra.']], tag: 'patas' }; };
    var gC = function () { var na = R.int(1, 9), nn = R.int(1, 8); return { enun: 'Un circuito necesita ' + na + ' compuertas AND de 2 entradas y ' + nn + ' inversores NOT. ¿Cuántos 74LS08 y cuántos 74LS04 se necesitan?', campos: [{ et: '74LS08', v: Math.ceil(na / 4) }, { et: '74LS04', v: Math.ceil(nn / 6) }], resp: [['74LS08 (4 AND)', MD('\\left\\lceil\\dfrac{' + na + '}{4}\\right\\rceil=' + Math.ceil(na / 4))], ['74LS04 (6 NOT)', MD('\\left\\lceil\\dfrac{' + nn + '}{6}\\right\\rceil=' + Math.ceil(nn / 6))]], tag: 'material' }; };
    var gR = function () { var vf = R.pick([[1.8, 'rojo'], [2, 'rojo'], [2.1, 'amarillo'], [3, 'azul']]), I = R.pick([10, 15, 20]), r = (5 - vf[0]) / (I / 1000); return { enun: 'Con una fuente de 5 V, un LED ' + vf[1] + ' de ' + vf[0] + ' V y una corriente de ' + I + ' mA, ¿qué resistencia se necesita?', campos: [{ et: 'R (Ω) =', v: r, tol: 0.5 }], resp: [['Ley de Ohm', MD('R=\\dfrac{V_{fuente}-V_{LED}}{I}=\\dfrac{5-' + vf[0] + '}{' + (I / 1000) + '}=' + X.fmt(r, 1) + '\\,\\Omega')], ['Valor comercial', 'Se elige el valor comercial igual o inmediato superior.']], tag: 'LED' }; };
    var gE = C.preg([
      { p: '¿Para qué sirve la etapa de potencia?', ok: 'Para que la salida débil de una compuerta controle una carga grande (motor, foco)', no: ['Para convertir binario a decimal', 'Para simplificar la función', 'Para dar el valor de las entradas'], r: 'Un transistor o relevador amplifica la capacidad de corriente.' },
      { p: '¿Qué función cumple la resistencia conectada a tierra en un interruptor de entrada?', ok: 'Que la entrada valga 0 cuando el interruptor está abierto', no: ['Encender el LED', 'Aumentar el voltaje de la fuente', 'Convertir la señal en hexadecimal'], r: 'Es una resistencia de <i>pull-down</i>: evita que la entrada quede «al aire».' }
    ], 'elementos');
    banco([gP, gC, gR, gE]);
  });

  /* ================= 2.13 Construcción o simulación ================= */
  var CIRC = {
    hs: { v: ['A', 'B'], s: [['S', 'A^B', 'suma'], ['C', 'AB', 'acarreo']], n: 'Semisumador' },
    fs: { v: ['A', 'B', 'E'], s: [['S', 'A^B^E', 'suma'], ['C', 'AB + E(A^B)', 'acarreo de salida']], n: 'Sumador completo (E = acarreo de entrada)' },
    hr: { v: ['A', 'B'], s: [['D', 'A^B', 'diferencia'], ['P', "A'B", 'préstamo']], n: 'Semirrestador' },
    fr: { v: ['A', 'B', 'E'], s: [['D', 'A^B^E', 'diferencia'], ['P', "A'B + (A^B)'E", 'préstamo de salida']], n: 'Restador completo (E = préstamo de entrada)' }
  };
  var GUIA = {
    hs: ['Coloca el 74LS86 (XOR) y el 74LS08 (AND) sobre el canal central de la protoboard, con la muesca a la izquierda.', 'Conecta la pata 14 de ambos al riel de +5 V y la pata 7 al riel de tierra.', 'Interruptor A → pata 1 del 74LS86 y pata 1 del 74LS08 (con resistencia de 1 kΩ a tierra en la entrada).', 'Interruptor B → pata 2 del 74LS86 y pata 2 del 74LS08 (también con resistencia a tierra).', 'Pata 3 del 74LS86 → resistencia de 220 Ω → LED «S» → tierra.', 'Pata 3 del 74LS08 → resistencia de 220 Ω → LED «C» → tierra.', 'Prueba las 4 combinaciones: solo con A = B = 1 enciende C; S enciende cuando A ≠ B.'],
    fs: ['Coloca el 74LS86, el 74LS08 y el 74LS32 sobre el canal central; pata 14 a +5 V y pata 7 a tierra en los tres.', 'A → pata 1 del 74LS86 y pata 1 del 74LS08; B → pata 2 del 74LS86 y pata 2 del 74LS08.', 'Primer semisumador: la pata 3 del 74LS86 es A ⊕ B; la pata 3 del 74LS08 es A·B.', 'Acarreo de entrada Cin → pata 5 del 74LS86 y pata 5 del 74LS08; une la pata 3 del 74LS86 con las patas 4 de ambos CI.', 'Segundo semisumador: la pata 6 del 74LS86 es S = A ⊕ B ⊕ Cin → 220 Ω → LED «S».', 'La pata 6 del 74LS08 es Cin·(A ⊕ B). Lleva la pata 3 y la pata 6 del 74LS08 a las patas 1 y 2 del 74LS32.', 'La pata 3 del 74LS32 es Cout = AB + Cin(A ⊕ B) → 220 Ω → LED «Cout». Prueba las 8 combinaciones.']
  };
  C.pagina('CIB1-U2-T13', function () {
    var cur = 'hs', env = {};
    function pinta() {
      var c = CIRC[cur], asts = c.s.map(function (s) { return C.parse(s[1]); });
      C.circuito($('#sum-c1'), asts[0], env, { salida: c.s[0][0] }); C.circuito($('#sum-c2'), asts[1], env, { salida: c.s[1][0] });
      var m = c.v.reduce(function (a, v) { return a * 2 + env[v]; }, 0);
      $('#sum-tabla').innerHTML = '<p class="mb-1"><b>' + c.n + ':</b> ' + c.s.map(function (s) { return M(s[0] + '=' + C.btex(C.parse(s[1]))) + ' (' + s[2] + ')'; }).join(' · ') + '</p>' +
        X.htable(c.v.concat(c.s.map(function (s) { return s[0]; })), C.filas(c.v).map(function (r) { return c.v.map(function (v) { return r.env[v]; }).concat(asts.map(function (a) { var x = C.ev(a, r.env); return { v: x, c: 'tv-f tv-' + x + (r.m === m ? ' mx-on' : '') }; })); }), 'tabla-eq tabla-mx tabla-verdad');
      Util.tex($('#sum-tabla'));
    }
    function cambia(k) { cur = k; env = {}; CIRC[k].v.forEach(function (v) { env[v] = 0; }); interruptores($('#sum-sw'), CIRC[k].v, env, pinta); pinta(); }
    $$('#lab-sum [data-c]').forEach(function (b) { b.addEventListener('click', function () { $$('#lab-sum [data-c]').forEach(function (x) { x.classList.toggle('on', x === b); }); cambia(b.dataset.c); }); });
    cambia('hs');
    X.ejemplo({ raiz: '#ej-proto', id: 'CIB1-U2-T13-proto', propuesta: { c: 'hs' }, preparar: function (d) { return GUIA[d.c] || GUIA.hs; }, pasos: function (g) { return g.map(function (t, i) { return ['Paso ' + (i + 1), esc(t)]; }); } });
    function gen(k) { return function () { var c = CIRC[k], env2 = {}; c.v.forEach(function (v) { env2[v] = R.int(0, 1); }); var o = c.s.map(function (s) { return C.ev(C.parse(s[1]), env2); }); return { enun: '<b>' + c.n + '</b> con ' + c.v.map(function (v) { return M(v + '=' + env2[v]); }).join(', ') + '. ¿Cuánto valen ' + c.s[0][0] + ' y ' + c.s[1][0] + '?', campos: [{ et: c.s[0][0] + ' =', v: o[0] }, { et: c.s[1][0] + ' =', v: o[1] }], resp: c.s.map(function (s, i) { return [s[0] + ' (' + s[2] + ')', MD(s[0] + '=' + C.btex(C.parse(s[1])) + '=' + o[i])]; }), tag: k === 'hs' || k === 'fs' ? 'sumador' : 'restador' }; }; }
    banco([gen('hs'), gen('fs'), gen('hr'), gen('fr')]);
  });

  /* ================= 2.14 Circuitos complejos ================= */
  C.pagina('CIB1-U2-T14', function () {
    function etapas(a, b, m) {
      var A = a.split('').reverse().map(Number), B = b.split('').reverse().map(Number), c = m, E = [];
      for (var i = 0; i < 4; i++) { var bb = B[i] ^ m, s = A[i] ^ bb ^ c, co = (A[i] & bb) | (c & (A[i] ^ bb)); E.push({ a: A[i], b: B[i], bb: bb, ci: c, s: s, co: co }); c = co; }
      return E;
    }
    function dib(svg, E, k) {
      X.clear(svg);
      for (var i = 0; i < 4; i++) {
        var x = 470 - i * 140, on = k == null || i <= k, e = E[i], g = el('g', { opacity: on ? 1 : 0.35 }, svg);
        el('rect', { x: x, y: 70, width: 110, height: 80, rx: 12, fill: k === i ? '#FFF3C4' : '#fff', stroke: '#EF6C00', 'stroke-width': 3 }, g);
        el('text', { x: x + 55, y: 106, 'text-anchor': 'middle', class: 'sis-tit', text: 'FA' + i }, g);
        el('text', { x: x + 55, y: 128, 'text-anchor': 'middle', class: 'circ-tipo', text: 'sumador completo' }, g);
        el('text', { x: x + 30, y: 55, 'text-anchor': 'middle', class: 'circ-lbl', text: 'a' + i + '=' + e.a }, g); el('text', { x: x + 80, y: 55, 'text-anchor': 'middle', class: 'circ-lbl', text: 'b' + i + '\'=' + e.bb }, g);
        el('line', { x1: x + 30, y1: 60, x2: x + 30, y2: 70, stroke: '#334155', 'stroke-width': 2 }, g); el('line', { x1: x + 80, y1: 60, x2: x + 80, y2: 70, stroke: '#334155', 'stroke-width': 2 }, g);
        el('line', { x1: x + 55, y1: 150, x2: x + 55, y2: 175, stroke: '#334155', 'stroke-width': 2 }, g);
        el('text', { x: x + 55, y: 195, 'text-anchor': 'middle', style: 'font:900 18px Consolas,monospace', fill: '#C62828', text: on ? 's' + i + '=' + e.s : 's' + i }, g);
        el('path', { d: 'M' + x + ' 110 H' + (x - 30), stroke: on && e.co ? '#2E7D32' : '#94A3B8', 'stroke-width': 3, fill: 'none', class: on && e.co ? 'cable cable--on' : '' }, g);
        el('text', { x: x - 15, y: 102, 'text-anchor': 'middle', class: 'circ-tipo', text: on ? 'c' + (i + 1) + '=' + e.co : 'c' + (i + 1) }, g);
      }
      el('text', { x: 600, y: 102, 'text-anchor': 'middle', class: 'circ-tipo', text: 'c0=' + E[0].ci }, svg); el('line', { x1: 610, y1: 110, x2: 580, y2: 110, stroke: '#334155', 'stroke-width': 3 }, svg);
      el('text', { x: 18, y: 230, class: 'circ-tipo', text: 'b\' = b ⊕ M  ·  c0 = M' }, svg);
    }
    X.ejemplo({
      raiz: '#ej-rca', id: 'CIB1-U2-T14-rca', propuesta: { a: '1011', b: '0110', m: '0' },
      validar: function (d) { if (!/^[01]{1,4}$/.test(limpia(d.a)) || !/^[01]{1,4}$/.test(limpia(d.b))) return 'Escribe A y B con 1 a 4 bits (solo 0 y 1).'; return null; },
      preparar: function (d) { var a = pad(limpia(d.a), 4), b = pad(limpia(d.b), 4), m = +d.m, E = etapas(a, b, m), s = E.map(function (e) { return e.s; }).reverse().join(''), co = E[3].co; return { a: a, b: b, m: m, E: E, s: s, co: co, va: parseInt(a, 2), vb: parseInt(b, 2) }; },
      resumen: function (v) { return v.m ? sub(v.a, 2) + ' − ' + sub(v.b, 2) + ' = <b>' + sub(v.s, 2) + '</b>' + (v.co ? ' = ' + (v.va - v.vb) : ' (sin acarreo final: negativo en complemento a dos = ' + (v.va - v.vb) + ')') : sub(v.a, 2) + ' + ' + sub(v.b, 2) + ' = <b>' + sub((v.co ? '1' : '') + v.s, 2) + '</b> = ' + (v.va + v.vb); },
      pasos: function (v) {
        var P = [['Preparación', v.m ? 'M = 1: cada bit de B pasa por una XOR con 1 (se invierte) y c0 = 1; así se suma el complemento a dos de B.' : 'M = 0: B pasa sin cambio y c0 = 0.']];
        v.E.forEach(function (e, i) { P.push(['Etapa ' + i, 'a' + i + ' = ' + e.a + ', b' + i + '\' = ' + e.bb + ', c' + i + ' = ' + e.ci + ' → ' + M('s_' + i + '=' + e.a + '\\oplus ' + e.bb + '\\oplus ' + e.ci + '=' + e.s) + ', ' + M('c_{' + (i + 1) + '}=' + e.co)]); });
        P.push(['Resultado', v.m ? (v.co ? 'Se descarta el acarreo final: ' + sub(v.s, 2) + ' = ' + (v.va - v.vb) + ' ✔' : 'No hay acarreo final: el resultado ' + sub(v.s, 2) + ' es negativo en complemento a dos (' + (v.va - v.vb) + ').') : (v.co ? 'El acarreo final es el quinto bit: ' : 'Resultado: ') + sub((v.co ? '1' : '') + v.s, 2) + ' = ' + (v.va + v.vb) + ' ✔']);
        return P;
      },
      dibujar: function (v, i, raiz) { dib($('#rca-svg', raiz), v.E, i <= 0 ? (i < 0 ? null : -1) : Math.min(3, i - 1)); }
    });
    var gS = function () { var a = R.int(1, 15), b = R.int(1, 15), A = pad(C.aBase(a, 2), 4), B = pad(C.aBase(b, 2), 4), s = a + b; return { enun: 'Un sumador de 4 bits recibe ' + sub(A, 2) + ' y ' + sub(B, 2) + '. ¿Qué bits de suma (4 bits) y qué acarreo final produce?', campos: [{ et: 'Suma (4 bits)', texto: [pad(C.aBase(s % 16, 2), 4)] }, { et: 'Acarreo final', v: s > 15 ? 1 : 0 }], resp: [['Decimal', M(a + '+' + b + '=' + s)], ['Binario', sub(C.aBase(s, 2), 2) + (s > 15 ? ': el quinto bit es el acarreo final.' : ': no hay acarreo final.')]], tag: 'sumador de 4 bits' }; };
    var gN = function () { var n = R.int(2, 16); return { enun: '¿Cuántos sumadores completos se necesitan para sumar números de ' + n + ' bits con acarreo en cascada?', campos: [{ et: 'Sumadores completos', v: n }], resp: [['Regla', 'Uno por bit: ' + n + '. (También puede usarse un semisumador en la primera etapa si no hay acarreo de entrada.)']], tag: 'cascada' }; };
    var gR = function () { var a = R.int(5, 15), b = R.int(1, a), A = pad(C.aBase(a, 2), 4), B = pad(C.aBase(b, 2), 4), c2 = C.comp2(-b, 4); return { enun: 'Para calcular ' + sub(A, 2) + ' − ' + sub(B, 2) + ' con el sumador, ¿qué número de 4 bits se suma en lugar de B?', campos: [{ et: 'Complemento a dos de B', texto: [c2] }], resp: [['Invertir', '<code>' + B + '</code> → <code>' + B.split('').map(function (c) { return c === '1' ? '0' : '1'; }).join('') + '</code>'], ['Sumar 1', '<code>' + c2 + '</code>'], ['Comprobación', sub(A, 2) + ' + ' + sub(c2, 2) + ' = ' + sub(C.aBase(a + parseInt(c2, 2), 2), 2) + ' → se descarta el acarreo: ' + (a - b)]], tag: 'restador' }; };
    banco([gS, gN, gR]);
  });

  /* ================= 2.15 Proposiciones lógicas ================= */
  C.pagina('CIB1-U2-T15', function () {
    X.ejemplo({
      raiz: '#ej-prop', id: 'CIB1-U2-T15-prop', propuesta: { s: 'voto', x: '17', y: '1' },
      validar: function (d) { if (d.x === '' || !isFinite(+d.x)) return 'Escribe la edad o el promedio.'; return null; },
      preparar: function (d) {
        var x = +d.x, y = +d.y, S;
        if (d.s === 'beca') { var p = x >= 9 ? 1 : 0, q = x >= 8 ? 1 : 0; S = { vars: [['p', 'promedio ≥ 9', p], ['q', 'promedio ≥ 8', q], ['r', 'adeuda materias', y]], bool: 'p+q\\,\\overline{r}', ps: 'promedio >= 9 O (promedio >= 8 Y NO adeuda)', java: 'promedio >= 9 || (promedio >= 8 && !adeuda)', f: p | (q & (1 - y)) }; }
        else if (d.s === 'cine') { var m = x < 18 ? 1 : 0; S = { vars: [['p', 'es menor de edad (edad < 18)', m], ['q', 'viene con un adulto', y]], bool: '\\overline{p}+q', ps: 'NO (edad < 18) O conAdulto', java: '!(edad < 18) || conAdulto', f: (1 - m) | y }; }
        else { var e = x >= 18 ? 1 : 0; S = { vars: [['p', 'edad ≥ 18', e], ['q', 'tiene credencial', y]], bool: 'p\\cdot q', ps: 'edad >= 18 Y credencial', java: 'edad >= 18 && credencial', f: e & y }; }
        return S;
      },
      resumen: function (S) { return 'Resultado: <b>' + (S.f ? 'Verdadero (1)' : 'Falso (0)') + '</b>'; },
      pasos: function (S) { return [['Variables', S.vars.map(function (v) { return M(v[0]) + ': ' + v[1] + ' → ' + (v[2] ? 'V (1)' : 'F (0)'); }).join('<br>')], ['Álgebra de Boole', MD('F=' + S.bool)], ['PSeInt', '<code>' + esc(S.ps) + '</code>'], ['Java', '<code>' + esc(S.java) + '</code>'], ['Evaluación', 'Sustituyendo: ' + MD('F=' + S.bool.replace(/\b([pqr])\b/g, function (k) { return S.vars.filter(function (v) { return v[0] === k; })[0][2]; }) + '=' + S.f)]]; }
    });
    var gE = function () { var p = R.int(0, 1), q = R.int(0, 1), r = R.int(0, 1), F = R.pick([['p\\cdot q', p & q, 'p Y q', 'p && q'], ['p+q', p | q, 'p O q', 'p || q'], ['\\overline{p}+q', (1 - p) | q, 'NO p O q', '!p || q'], ['p\\cdot\\overline{q}+r', (p & (1 - q)) | r, 'p Y NO q O r', 'p && !q || r'], ['\\overline{p\\cdot q}', 1 - (p & q), 'NO (p Y q)', '!(p && q)']]); return { enun: 'Con ' + M('p=' + p) + ', ' + M('q=' + q) + ', ' + M('r=' + r) + ', evalúa ' + M(F[0]) + ' (en PSeInt <code>' + esc(F[2]) + '</code>).', campos: [{ et: 'Resultado (0 o 1)', v: F[1] }], resp: [['Jerarquía', 'Primero NO, luego Y, al final O.'], ['Java', '<code>' + esc(F[3]) + '</code> → ' + (F[1] ? 'true' : 'false')]], tag: 'evaluar' }; };
    var gT = C.preg([
      { p: 'El conectivo «y» de PSeInt (<code>Y</code>) se escribe en Java como…', ok: '<code>&amp;&amp;</code>', no: ['<code>||</code>', '<code>!</code>', '<code>==</code>'], r: 'Conjunción: AND.' },
      { p: 'El conectivo «o» de PSeInt (<code>O</code>) corresponde en álgebra de Boole a…', ok: 'la suma lógica (+)', no: ['el producto lógico (·)', 'la negación', 'la XOR'], r: 'Disyunción: OR.' },
      { p: '«No llueve» es la negación de la proposición «llueve». En Java, si <code>llueve</code> es boolean, se escribe…', ok: '<code>!llueve</code>', no: ['<code>~llueve</code>', '<code>NO llueve</code>', '<code>llueve!</code>'], r: 'Java usa <code>!</code> para la negación.' },
      { p: '¿Cuál de las siguientes es una proposición lógica?', ok: '«7 es un número primo»', no: ['«¿Qué hora es?»', '«Cierra la puerta»', '«x + 2»'], r: 'Una proposición es un enunciado que es verdadero o falso.' }
    ], 'traducir');
    var gR = function () { var e = R.int(12, 25), c = R.int(0, 1); return X.opcion('Con <code>edad = ' + e + '</code> y <code>credencial = ' + (c ? 'true' : 'false') + '</code>, ¿qué vale <code>edad &gt;= 18 &amp;&amp; credencial</code>?', (e >= 18 && c) ? '<code>true</code>' : '<code>false</code>', ['<code>true</code>', '<code>false</code>'], [['Evaluación', '<code>edad &gt;= 18</code> es ' + (e >= 18) + '; ' + (e >= 18) + ' && ' + !!c + ' = ' + (e >= 18 && !!c)]], { tag: 'decisión' }); };
    banco([gE, gT, gR]);
  });

  /* ---------- 2.8 · Modal «Datasheets»: vista superior de CI 74LS (DIP-14) ----------
     Pines verificados en las hojas de datos de Texas Instruments (SN74LS00/02/04/08/32/86A).
     Cada compuerta: [entradas…, salida]. */
  var DS = {
    '00': { f: 'NAND', n: 'cuatro compuertas NAND de 2 entradas', g: [[1, 2, 3], [4, 5, 6], [10, 9, 8], [13, 12, 11]] },
    '02': { f: 'NOR', n: 'cuatro compuertas NOR de 2 entradas', g: [[2, 3, 1], [5, 6, 4], [8, 9, 10], [11, 12, 13]] },
    '04': { f: 'NOT', n: 'seis inversores (NOT)', g: [[1, 2], [3, 4], [5, 6], [9, 8], [11, 10], [13, 12]] },
    '08': { f: 'AND', n: 'cuatro compuertas AND de 2 entradas', g: [[1, 2, 3], [4, 5, 6], [9, 10, 8], [12, 13, 11]] },
    '32': { f: 'OR', n: 'cuatro compuertas OR de 2 entradas', g: [[1, 2, 3], [4, 5, 6], [9, 10, 8], [12, 13, 11]] },
    '86': { f: 'XOR', n: 'cuatro compuertas XOR de 2 entradas', g: [[1, 2, 3], [4, 5, 6], [9, 10, 8], [12, 13, 11]] }
  };
  var dsChip = '00', dsNiv = {};
  var dsOp = function (f, a, b) { return f === 'NOT' ? 1 - a : f === 'AND' ? a & b : f === 'OR' ? a | b : f === 'NAND' ? 1 - (a & b) : f === 'NOR' ? 1 - (a | b) : a ^ b; };
  var dsY = function (p) { return p <= 7 ? 62 + (p - 1) * 46 : 62 + (14 - p) * 46; };
  function dsNombres(c) { var nm = { 7: 'GND', 14: 'VCC' }; c.g.forEach(function (g, i) { var k = i + 1; if (g.length === 2) { nm[g[0]] = k + 'A'; nm[g[1]] = k + 'Y'; } else { nm[g[0]] = k + 'A'; nm[g[1]] = k + 'B'; nm[g[2]] = k + 'Y'; } }); return nm; }
  function dsDibuja() {
    var svg = document.getElementById('ds-svg'); if (!svg) return;
    var c = DS[dsChip], nm = dsNombres(c), on = '#2E7D32', off = '#94A3B8', L = 190, Rx = 450;
    X.clear(svg);
    $$('.ds-chip').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.ds === dsChip ? 'true' : 'false'); b.classList.toggle('activo', b.dataset.ds === dsChip); });
    var gB = el('g', {}, svg), gW = el('g', {}, svg), gG = el('g', {}, svg), gP = el('g', {}, svg), sal = {};
    c.g.forEach(function (g) { var ins = g.slice(0, g.length - 1); sal[g[g.length - 1]] = dsOp(c.f, dsNiv[ins[0]] || 0, dsNiv[ins[1]] || 0); });
    el('rect', { x: L, y: 28, width: Rx - L, height: 350, rx: 10, fill: '#334155', stroke: '#0F172A', 'stroke-width': 2 }, gB);
    el('path', { d: 'M' + (320 - 18) + ' 28 A18 18 0 0 0 ' + (320 + 18) + ' 28', fill: '#F8FAFC', stroke: '#0F172A', 'stroke-width': 2 }, gB);
    el('circle', { cx: L + 18, cy: 46, r: 5, fill: '#94A3B8' }, gB);
    el('text', { x: 320, y: 362, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: '#CBD5E1', text: 'SN74LS' + dsChip }, gB);
    el('text', { x: 320, y: 400, 'text-anchor': 'middle', 'font-size': 14, fill: '#334155', text: 'Vista superior · ' + c.n }, gB);
    /* compuertas: las del lado izquierdo miran a la derecha; las del derecho, en espejo */
    c.g.forEach(function (g) {
      var ins = g.slice(0, g.length - 1), o = g[g.length - 1], izq = o <= 7, yc = ins.map(dsY).reduce(function (s, y) { return s + y; }, 0) / ins.length, yo = dsY(o), v = sal[o];
      var gx = 96, sx = izq ? 1 : -1, ox = izq ? L : Rx, X0 = function (d) { return ox + sx * d; };
      var gg = el('g', { transform: izq ? 'translate(' + L + ' 0)' : 'translate(' + Rx + ' 0) scale(-1 1)' }, gG);
      C.compuerta(gg, c.f, gx, yc, !!v);
      ins.forEach(function (p, j) { var yi = ins.length === 1 ? yc : yc + (j ? 10 : -10), lv = dsNiv[p] || 0; el('path', { d: 'M' + X0(0) + ' ' + dsY(p) + ' H' + X0(gx - 72) + ' V' + yi + ' H' + X0(gx - 56), fill: 'none', stroke: lv ? on : off, 'stroke-width': lv ? 3 : 2.2 }, gW); });
      el('path', { d: 'M' + X0(gx) + ' ' + yc + ' H' + X0(gx + 22) + ' V' + yo + ' H' + X0(0), fill: 'none', stroke: v ? on : off, 'stroke-width': v ? 3 : 2.2 }, gW);
    });
    el('path', { d: 'M' + Rx + ' ' + dsY(14) + ' H' + (Rx - 26), stroke: '#EF9A9A', 'stroke-width': 2.4 }, gW);
    el('path', { d: 'M' + L + ' ' + dsY(7) + ' H' + (L + 26), stroke: '#CBD5E1', 'stroke-width': 2.4 }, gW);
    for (var p = 1; p <= 14; p++) (function (p) {
      var izq = p <= 7, y = dsY(p), n = nm[p], ent = /[AB]$/.test(n), sv = /Y$/.test(n), lv = ent ? (dsNiv[p] || 0) : sv ? sal[p] : null;
      var px = izq ? L - 34 : Rx, col = n === 'VCC' ? '#C62828' : n === 'GND' ? '#0F172A' : lv ? on : '#E2E8F0';
      var g = el('g', ent ? { class: 'ds-pin', role: 'button', tabindex: 0, 'data-pin': p, 'aria-pressed': lv ? 'true' : 'false', 'aria-label': 'Pin ' + p + ', entrada ' + n + ', vale ' + lv + '. Activa para cambiar' } : { 'aria-hidden': 'true' }, gP);
      if (ent) el('rect', { x: izq ? 0 : Rx, y: y - 22, width: L, height: 44, fill: 'transparent' }, g);
      el('rect', { x: px, y: y - 9, width: 34, height: 18, rx: 3, fill: col, stroke: '#475569', 'stroke-width': 1.2 }, g);
      el('text', { x: izq ? L - 17 : Rx + 17, y: y + 5, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: lv || n === 'VCC' || n === 'GND' ? '#fff' : '#0F172A', text: String(p) }, g);
      el('text', { x: izq ? L - 42 : Rx + 42, y: y + 5, 'text-anchor': izq ? 'end' : 'start', 'font-size': 15, 'font-weight': 700, fill: ent ? '#1565C0' : sv ? (lv ? on : '#475569') : col, text: n + (lv === null ? '' : ' = ' + lv) }, g);
    })(p);
    var lista = c.g.map(function (g, i) {
      var k = i + 1, ins = g.slice(0, g.length - 1), o = g[g.length - 1], A = '\\mathrm{' + k + 'A}', B = '\\mathrm{' + k + 'B}';
      var ex = c.f === 'NOT' ? '\\overline{' + A + '}' : { AND: A + '\\cdot ' + B, OR: A + '+' + B, NAND: '\\overline{' + A + '\\cdot ' + B + '}', NOR: '\\overline{' + A + '+' + B + '}', XOR: A + '\\oplus ' + B }[c.f];
      return '<span class="text-nowrap">' + M('\\mathrm{' + k + 'Y}=' + ex + '=' + sal[o]) + ' <small>(pines ' + ins.join(', ') + ' → ' + o + ')</small></span>';
    });
    var sw = document.getElementById('ds-sw');
    if (sw) sw.innerHTML = Object.keys(nm).filter(function (p) { return /[AB]$/.test(nm[p]); }).sort(function (a, b) { return nm[a] < nm[b] ? -1 : 1; }).map(function (p) { var lv = dsNiv[p] || 0; return '<button type="button" class="sw' + (lv ? ' on' : '') + '" data-dspin="' + p + '" aria-pressed="' + (lv ? 'true' : 'false') + '">' + nm[p] + ' (pin ' + p + ') = ' + lv + '</button>'; }).join('');
    var info = document.getElementById('ds-info'); if (info) { info.innerHTML = '<b>SN74LS' + dsChip + ':</b> ' + lista.join(' · ') + '<br>Alimentación: VCC en el pin 14 y GND en el pin 7.'; if (window.Util) Util.tex(info); }
  }
  function dsPin(p) { dsNiv[p] = dsNiv[p] ? 0 : 1; dsDibuja(); var b = document.querySelector('#ds-svg [data-pin="' + p + '"]'); if (b) b.focus(); }
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var b = e.target.closest('.ds-chip'); if (b) { dsChip = b.dataset.ds; dsNiv = {}; dsDibuja(); return; }
    var p = e.target.closest('#ds-svg .ds-pin'); if (p) dsPin(+p.dataset.pin);
    var s = e.target.closest('#ds-sw [data-dspin]'); if (s) { var k = s.dataset.dspin; dsNiv[k] = dsNiv[k] ? 0 : 1; dsDibuja(); var n = document.querySelector('#ds-sw [data-dspin="' + k + '"]'); if (n) n.focus(); }
  });
  document.addEventListener('keydown', function (e) { var p = e.target.closest && e.target.closest('#ds-svg .ds-pin'); if (p && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); dsPin(+p.dataset.pin); } });
  document.addEventListener('shown.bs.modal', function (e) { if (e.target && e.target.id === 'cons-ds') dsDibuja(); });
})();
