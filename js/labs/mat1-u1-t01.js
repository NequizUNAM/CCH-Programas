/* LABORATORIOS · MAT1-U1-T01 (1.1 Significado de los números) · Aprendizajes 1 a 3 (ℕ, ℤ, ℚ), mapa y clasificador.
   Ejemplos interactivos: se guardan en localStorage (README §11.1). */
(function () {
  'use strict';
  var R = Util.reduceMotion;
  var fmt = function (x) { return (+x.toFixed(4)).toLocaleString('es-MX', { maximumFractionDigits: 4 }); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, at, txt) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (txt != null) e.textContent = txt; return e; }

  /* ---------- 1. Contar y ordenar (usos cardinal y ordinal) ---------- */
  var ORD = ['primera', 'segunda', 'tercera', 'cuarta', 'quinta', 'sexta', 'séptima', 'octava', 'novena', 'décima', 'undécima', 'duodécima'];
  function labContar() {
    var raiz = $('#lab-contar'); if (!raiz) return;
    var ID = 'MAT1-U1-T01-EJ01', inp = $('#contar-n', raiz), caja = $('.fichas', raiz), msg = $('.lab-msg', raiz), timers = [];
    var guardado = Util.ejemplo.leer(ID); if (guardado && guardado.n) inp.value = guardado.n;
    function limpiar() { timers.forEach(clearTimeout); timers = []; }
    function leer() {
      var n = Math.round(+inp.value);
      if (!(n >= 1 && n <= 12)) { msg.className = 'lab-msg tarjeta tarjeta--alerta'; msg.textContent = 'Escribe un número natural del 1 al 12 para dibujar las fichas.'; return 0; }
      Util.ejemplo.guardar(ID, { n: n }); return n;
    }
    function dibujar(n, conTexto) {
      caja.innerHTML = '';
      for (var i = 0; i < n; i++) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'ficha'; b.dataset.i = i;
        b.setAttribute('aria-label', 'Ficha ' + (i + 1)); b.textContent = conTexto ? conTexto(i) : ''; caja.appendChild(b);
      }
      return caja.querySelectorAll('.ficha');
    }
    $('[data-accion="contar"]', raiz).addEventListener('click', function () {
      limpiar(); var n = leer(); if (!n) return; msg.textContent = '';
      var fs = dibujar(n); msg.className = 'lab-msg';
      fs.forEach(function (f, i) {
        timers.push(setTimeout(function () { f.classList.add('on', 'marcada'); f.textContent = i + 1; msg.textContent = 'Contando… ' + (i + 1); }, R ? 0 : 450 * i));
      });
      timers.push(setTimeout(function () {
        fs.forEach(function (f) { f.classList.remove('marcada'); });
        msg.className = 'lab-msg tarjeta tarjeta--ej';
        msg.innerHTML = 'Hay <span class="c-sol">' + n + '</span> fichas: el número ' + n + ' dice <b>cuántos</b> elementos tiene el conjunto (uso <b>cardinal</b>).';
      }, R ? 0 : 450 * n + 300));
    });
    $('[data-accion="ordenar"]', raiz).addEventListener('click', function () {
      limpiar(); var n = leer(); if (!n) return;
      var fs = dibujar(n, function (i) { return (i + 1) + '.º'; });
      fs.forEach(function (f, i) { timers.push(setTimeout(function () { f.classList.add('on'); }, R ? 0 : 120 * i)); });
      msg.className = 'lab-msg tarjeta tarjeta--ej';
      msg.textContent = 'Toca una ficha para saber qué lugar ocupa en la fila (uso ordinal).';
    });
    caja.addEventListener('click', function (e) {
      var f = e.target.closest('.ficha'); if (!f || f.textContent.indexOf('º') < 0) return;
      var i = +f.dataset.i; caja.querySelectorAll('.ficha').forEach(function (x) { x.classList.remove('marcada'); }); f.classList.add('marcada');
      msg.innerHTML = 'Esta ficha ocupa el lugar <span class="c-sol">' + (i + 1) + '</span>: es la <b>' + ORD[i] + '</b> de la fila. El número indica <b>orden</b> (uso <b>ordinal</b>).';
    });
    $('[data-accion="restablecer"]', raiz).addEventListener('click', function () { limpiar(); inp.value = 5; Util.ejemplo.borrar(ID); caja.innerHTML = ''; msg.textContent = ''; });
  }

  /* ---------- 2. Sucesor y antecesor en la recta numérica ---------- */
  function labSucesor() {
    var raiz = $('#lab-sucesor'); if (!raiz) return;
    var ID = 'MAT1-U1-T01-EJ02', svg = $('svg', raiz), inp = $('#suc-n', raiz), cero = $('#suc-cero', raiz), msg = $('.lab-msg', raiz), sal = $('.suc-salida', raiz);
    var g0 = $('[data-g="eje"]', svg), gp = $('[data-g="punto"]', svg), ga = $('[data-g="arco"]', svg);
    var st = Util.ejemplo.leer(ID) || { n: 5, cero: true }; inp.value = st.n; cero.checked = st.cero !== false;
    var X0 = 30, PASO = 58, inicio = 0;
    function primero() { return cero.checked ? 0 : 1; }
    function x(v) { return X0 + (v - inicio) * PASO; }
    function eje() {
      g0.innerHTML = '';
      g0.appendChild(el('line', { x1: 10, y1: 70, x2: 630, y2: 70, stroke: '#002663', 'stroke-width': 2 }));
      g0.appendChild(el('polygon', { points: '630,70 620,65 620,75', fill: '#002663' }));
      for (var v = inicio; v <= inicio + 10; v++) {
        var nat = v >= primero();
        g0.appendChild(el('line', { x1: x(v), y1: 63, x2: x(v), y2: 77, stroke: nat ? '#002663' : '#C62828', 'stroke-width': 2 }));
        g0.appendChild(el('text', { x: x(v), y: 100, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 700, fill: nat ? '#002663' : '#C62828' }, v));
      }
    }
    function punto(n) {
      gp.innerHTML = '';
      gp.appendChild(el('circle', { cx: x(n), cy: 70, r: 9, fill: '#C9A227', stroke: '#002663', 'stroke-width': 2, class: 'suc-punto' }));
      gp.appendChild(el('text', { x: x(n), y: 50, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: '#880E4F' }, 'n = ' + n));
    }
    function ventana(n) { if (n < inicio + 1 || n > inicio + 9) inicio = Math.max(0, n - 5); }
    function mostrar(n) { ventana(n); eje(); punto(n); ga.innerHTML = ''; }
    function salto(a, b) {
      ga.innerHTML = '';
      var xa = x(a), xb = x(b), cx = (xa + xb) / 2;
      var p = el('path', { d: 'M' + xa + ',62 Q' + cx + ',4 ' + xb + ',62', fill: 'none', stroke: b > a ? '#2E7D32' : '#1565C0', 'stroke-width': 3, 'stroke-linecap': 'round' });
      ga.appendChild(p);
      if (!R) { var L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; p.getBoundingClientRect(); p.style.transition = 'stroke-dashoffset .6s ease-out'; p.style.strokeDashoffset = 0; }
      ga.appendChild(el('text', { x: cx, y: 20, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 700, fill: b > a ? '#2E7D32' : '#1565C0' }, b > a ? '+1' : '−1'));
    }
    function leer() {
      var n = +inp.value;
      if (!Number.isInteger(n) || n < primero()) {
        msg.className = 'lab-msg tarjeta tarjeta--alerta';
        msg.textContent = n < primero() && Number.isInteger(n) ? n + ' no es un número natural en esta convención: ℕ empieza en ' + primero() + '.' : 'Escribe un número natural (sin decimales ni signo).';
        return null;
      }
      msg.textContent = ''; msg.className = 'lab-msg'; return n;
    }
    function guardar(n) { Util.ejemplo.guardar(ID, { n: n, cero: cero.checked }); }
    function mover(d) {
      var n = leer(); if (n === null) return;
      if (d < 0 && n === primero()) {
        mostrar(n); msg.className = 'lab-msg tarjeta tarjeta--alerta';
        msg.textContent = cero.checked ? '0 no tiene antecesor en ℕ: ningún número natural tiene como sucesor al 0 (axioma P3).' : 'Con ℕ = {1, 2, 3, …}, el 1 es el primer número natural: no tiene antecesor en ℕ.';
        return;
      }
      var m = n + d; ventana(Math.max(n, m)); if (m < inicio) inicio = Math.max(0, m - 1); eje(); punto(n);
      salto(n, m);
      setTimeout(function () { punto(m); inp.value = m; guardar(m); }, R ? 0 : 600);
      sal.setAttribute('data-tex', d > 0 ? 'S(' + n + ') = ' + m + '\\quad\\text{(sucesor)}' : n + '\\text{ es el sucesor de } ' + m + '\\quad\\text{(antecesor)}');
      Util.tex(raiz);
    }
    $('[data-accion="suc"]', raiz).addEventListener('click', function () { mover(1); });
    $('[data-accion="ant"]', raiz).addEventListener('click', function () { mover(-1); });
    inp.addEventListener('change', function () { var n = leer(); if (n !== null) { mostrar(n); guardar(n); } });
    cero.addEventListener('change', function () { var n = leer(); eje(); if (n !== null) { mostrar(n); guardar(n); } else eje(); });
    $('[data-accion="restablecer"]', raiz).addEventListener('click', function () { inp.value = 5; cero.checked = true; Util.ejemplo.borrar(ID); msg.textContent = ''; sal.removeAttribute('data-tex'); sal.textContent = ''; mostrar(5); });
    var n0 = leer(); mostrar(n0 === null ? primero() : n0);
  }

  /* ---------- 3. Axiomas de Peano: aparecen uno por uno al llegar a ellos ---------- */
  function axiomas() {
    var lis = document.querySelectorAll('.axiomas li'); if (!lis.length) return;
    function revelar() { lis.forEach(function (li, i) { setTimeout(function () { li.classList.add('visible'); }, R ? 0 : 350 * i); }); }
    var btn = $('[data-accion="axiomas"]');
    if (btn) btn.addEventListener('click', function () { lis.forEach(function (li) { li.classList.remove('visible'); }); setTimeout(revelar, 50); });
    if (R || !('IntersectionObserver' in window)) return revelar();
    var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { revelar(); io.disconnect(); } }, { threshold: .3 });
    io.observe(lis[0].parentNode);
  }

  /* ---------- 4. Ejemplo paso a paso: medir una magnitud con una unidad ---------- */
  function labMedir() {
    var raiz = $('#lab-medir'); if (!raiz) return;
    var ID = 'MAT1-U1-T01-EJ03', PROP = { M: 12, u: 3 };
    var fM = $('#medir-M', raiz), fu = $('#medir-u', raiz), msg = $('.lab-msg', raiz), svg = $('svg', raiz), ol = $('.pasos ol', raiz), datos = null, timers = [];
    var gu = $('[data-g="unidades"]', svg), gm = $('[data-g="magnitud"]', svg);
    var st = Util.ejemplo.leer(ID) || PROP; fM.value = st.M; fu.value = st.u;
    var pasos = new Util.Pasos($('.pasos', raiz), {
      alPaso: function (i) { if (i === 1) animarUnidades(); if (i < 1) { limpiarAnim(); gu.innerHTML = ''; } if (i >= 2 && datos) dibujarUnidades(false); },
      pausa: function (i) { return i === 1 && datos ? Math.min(450 * datos.k + 900, 9000) : 1800; }
    });
    function limpiarAnim() { timers.forEach(clearTimeout); timers = []; }
    function magnitud() {
      gm.innerHTML = '';
      gm.appendChild(el('rect', { x: 20, y: 34, width: 600, height: 26, rx: 4, fill: '#FDF6E3', stroke: '#002663', 'stroke-width': 2 }));
      gm.appendChild(el('text', { x: 320, y: 24, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 700, fill: '#EF6C00' }, 'Magnitud M = ' + fmt(datos.M) + ' cm'));
    }
    function unidad(i, visible) {
      var w = 600 * datos.u / datos.M, g = el('g', { class: 'u-pieza', style: visible ? '' : 'opacity:0;transform:translateY(-16px);transition:opacity .35s,transform .35s' });
      g.appendChild(el('rect', { x: 20 + i * w, y: 74, width: w, height: 26, rx: 3, fill: i % 2 ? '#90CAF9' : '#E8F1FA', stroke: '#1565C0', 'stroke-width': 1.5 }));
      if (w > 16) g.appendChild(el('text', { x: 20 + i * w + w / 2, y: 95, 'text-anchor': 'middle', 'font-size': Math.min(22, w / 1.6), 'font-weight': 800, fill: '#880E4F' }, i + 1));
      gu.appendChild(g); return g;
    }
    function sobrante() {
      if (!datos.r) return;
      var w = 600 * datos.u / datos.M, x0 = 20 + datos.k * w, wr = 600 - datos.k * w;
      gu.appendChild(el('rect', { x: x0, y: 74, width: wr, height: 26, rx: 3, fill: '#FDECEC', stroke: '#C62828', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }));
      gu.appendChild(el('text', { x: x0 + wr / 2, y: 124, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 700, fill: '#C62828' }, 'sobra ' + fmt(datos.r) + ' cm'));
    }
    function dibujarUnidades() { limpiarAnim(); gu.innerHTML = ''; for (var i = 0; i < datos.k; i++) unidad(i, true); sobrante(); leyenda(); }
    function leyenda() { gu.appendChild(el('text', { x: 20, y: 148, 'font-size': 18, fill: '#475569' }, 'Unidad u = ' + fmt(datos.u) + ' cm · cabe ' + datos.k + (datos.k === 1 ? ' vez' : ' veces'))); }
    function animarUnidades() {
      if (!datos) return; limpiarAnim(); gu.innerHTML = '';
      if (R) return dibujarUnidades();
      for (var i = 0; i < datos.k; i++) (function (i) {
        timers.push(setTimeout(function () { var g = unidad(i, false); g.getBoundingClientRect(); g.style.opacity = 1; g.style.transform = 'none'; }, 450 * i));
      })(i);
      timers.push(setTimeout(function () { sobrante(); leyenda(); }, 450 * datos.k + 100));
    }
    function construirPasos() {
      var d = datos, M = fmt(d.M), u = fmt(d.u), k = d.k, r = fmt(d.r), exacto = d.r === 0;
      var html =
        '<li class="paso"><span class="paso__regla">Datos</span><div>Magnitud por medir: <span class="c-par">M = ' + M + ' cm</span>. Unidad de medida: <span class="c-par">u = ' + u + ' cm</span>.</div></li>' +
        '<li class="paso"><span class="paso__regla">Colocar la unidad</span><div>Se coloca la unidad una vez tras otra, sin dejar huecos ni encimarla, desde un extremo de la magnitud (mira la animación).</div></li>' +
        '<li class="paso"><span class="paso__regla">Contar las unidades</span><div>La unidad cabe <span class="c-sol">' + k + '</span> ' + (k === 1 ? 'vez' : 'veces') + ' y sobra <span class="' + (exacto ? 'c-x' : 'c-res') + '">' + r + ' cm</span>:' +
          '<div data-tex="M = k\\cdot u + r \\quad\\Longrightarrow\\quad ' + M.replace(',', '{,}') + ' = (' + k + ')(' + u.replace(',', '{,}') + ') + (' + r.replace(',', '{,}') + ')" data-display></div></div></li>';
      html += exacto
        ? '<li class="paso"><span class="paso__regla">Conclusión</span><div class="tarjeta tarjeta--ej">La unidad cabe un <b>número exacto de veces</b>, así que la medida de M con la unidad u es un <b>número natural</b>:' +
          '<div data-tex="\\text{medida} = \\color{#880E4F}{' + k + '} \\in \\mathbb{N}" data-display></div></div></li>'
        : '<li class="paso"><span class="paso__regla">Conclusión</span><div class="tarjeta tarjeta--alerta">La unidad <b>no cabe un número exacto de veces</b>: después de ' + k + (k === 1 ? ' vez' : ' veces') + ' sobran ' + r + ' cm. Esta medida <b>no es un número natural</b>; para expresarla hace falta una subunidad (números racionales, Aprendizaje 3).</div></li>';
      ol.innerHTML = html; Util.tex(ol);
    }
    function calcular() {
      var M = +fM.value, u = +fu.value;
      if (!(M > 0) || !(u > 0)) { msg.className = 'lab-msg tarjeta tarjeta--alerta'; msg.textContent = 'La magnitud y la unidad deben ser números mayores que 0.'; return false; }
      var k = Math.floor(M / u + 1e-9), r = M - k * u; if (Math.abs(r) < 1e-9) r = 0; r = +r.toFixed(4);
      if (k > 60) { msg.className = 'lab-msg tarjeta tarjeta--alerta'; msg.textContent = 'La unidad cabe más de 60 veces y no se alcanza a ver en el dibujo: usa una unidad más grande.'; return false; }
      msg.textContent = ''; msg.className = 'lab-msg';
      datos = { M: M, u: u, k: k, r: r }; Util.ejemplo.guardar(ID, { M: M, u: u });
      magnitud(); construirPasos(); pasos.reiniciar(); return true;
    }
    $('form', raiz).addEventListener('submit', function (e) { e.preventDefault(); if (calcular()) pasos.reproducir(); });
    $('[data-accion="restablecer"]', raiz).addEventListener('click', function () { fM.value = PROP.M; fu.value = PROP.u; Util.ejemplo.borrar(ID); calcular(); });
    calcular();
  }

  /* =================== Aprendizaje 2: números enteros =================== */
  var AZ = '#1565C0', VE = '#2E7D32', MENOS = '−';
  var ent = function (n) { return n < 0 ? MENOS + Math.abs(n) : String(n); };
  function aviso(msg, txt) { msg.className = 'lab-msg tarjeta tarjeta--alerta'; msg.textContent = txt; }
  function sinAviso(msg) { msg.className = 'lab-msg'; msg.textContent = ''; }

  /* ---------- 5. El cero relativo (temperatura, altura, dinero) ---------- */
  var CTX = {
    temp: { min: -30, max: 40, paso: 10, ini: -5, u: '°C', tex: function (v) { return v + '\\,{}^{\\circ}\\mathrm{C}'; }, cero: '0 °C: se congela el agua',
      pos: function (v) { return v + ' grados sobre cero'; }, neg: function (v) { return v + ' grados bajo cero'; }, nulo: 'justo en cero grados' },
    alt: { min: -50, max: 50, paso: 10, ini: -20, u: 'm', tex: function (v) { return v + '\\text{ m}'; }, cero: '0 m: nivel del mar', mar: true,
      pos: function (v) { return v + ' m sobre el nivel del mar'; }, neg: function (v) { return v + ' m bajo el nivel del mar'; }, nulo: 'justo al nivel del mar' },
    din: { min: -500, max: 500, paso: 100, ini: -300, u: '$', tex: function (v) { return (v < 0 ? '-' : '') + '\\$' + Math.abs(v); }, cero: '$0: ni tengo ni debo',
      pos: function (v) { return 'tengo $' + v + ' (ganancia)'; }, neg: function (v) { return 'debo $' + v + ' (pérdida o deuda)'; }, nulo: 'no tengo ni debo dinero' }
  };
  function labCero() {
    var raiz = $('#lab-cero'); if (!raiz) return;
    var ID = 'MAT1-U1-T01-EJ04', sel = $('#cero-ctx', raiz), inp = $('#cero-v', raiz), rng = $('#cero-rango', raiz), msg = $('.lab-msg', raiz), sal = $('.cero-salida', raiz), svg = $('svg', raiz);
    var gf = $('[data-g="fondo"]', svg), ge = $('[data-g="escala"]', svg), gv = $('[data-g="valor"]', svg);
    var Y0 = 20, Y1 = 280, XE = 150;
    var st = Util.ejemplo.leer(ID); if (st && CTX[st.ctx]) { sel.value = st.ctx; }
    function c() { return CTX[sel.value]; }
    function y(v) { var k = c(); return Y0 + (k.max - v) / (k.max - k.min) * (Y1 - Y0); }
    function escala() {
      var k = c(); gf.innerHTML = ''; ge.innerHTML = '';
      rng.min = inp.min = k.min; rng.max = inp.max = k.max; rng.step = k.u === '$' ? 10 : 1; inp.step = rng.step;
      if (k.mar) {
        gf.appendChild(el('rect', { x: 0, y: y(0), width: 640, height: 300 - y(0), fill: '#E8F1FA' }));
        gf.appendChild(el('text', { x: 620, y: 292, 'text-anchor': 'end', 'font-size': 16, fill: AZ }, 'mar'));
      }
      gf.appendChild(el('rect', { x: XE - 14, y: Y0, width: 28, height: Y1 - Y0, rx: 14, fill: '#fff', stroke: '#002663', 'stroke-width': 2 }));
      for (var v = k.min; v <= k.max; v += k.paso) {
        ge.appendChild(el('line', { x1: XE - 24, y1: y(v), x2: XE - 14, y2: y(v), stroke: '#002663', 'stroke-width': 2 }));
        ge.appendChild(el('text', { x: XE - 30, y: y(v) + 6, 'text-anchor': 'end', 'font-size': 17, 'font-weight': 700, fill: v < 0 ? AZ : v > 0 ? VE : '#002663' }, ent(v)));
      }
      ge.appendChild(el('line', { x1: XE - 20, y1: y(0), x2: 630, y2: y(0), stroke: '#C9A227', 'stroke-width': 3, 'stroke-dasharray': '8 5' }));
      ge.appendChild(el('text', { x: 630, y: y(0) - 8, 'text-anchor': 'end', 'font-size': 16, 'font-weight': 700, fill: '#7a5c00' }, 'Cero relativo · ' + k.cero));
    }
    function valor(v) {
      var k = c(); gv.innerHTML = '';
      var col = v < 0 ? AZ : v > 0 ? VE : '#002663', ya = y(v), yz = y(0);
      gv.appendChild(el('rect', { x: XE - 9, y: Math.min(ya, yz), width: 18, height: Math.max(Math.abs(ya - yz), 2), rx: 6, fill: col, class: 'cero-barra' }));
      gv.appendChild(el('line', { x1: XE + 16, y1: ya, x2: 330, y2: ya, stroke: col, 'stroke-width': 2 }));
      gv.appendChild(el('circle', { cx: XE, cy: ya, r: 10, fill: '#C9A227', stroke: '#002663', 'stroke-width': 2 }));
      gv.appendChild(el('text', { x: 340, y: ya + (v === 0 ? 24 : 7), 'font-size': 22, 'font-weight': 800, fill: col }, ent(v) + ' ' + k.u));
      var frase = v > 0 ? k.pos(v) : v < 0 ? k.neg(-v) : k.nulo;
      sal.setAttribute('data-tex', k.tex(v) + '\\quad\\text{' + frase.replace(/\$/g, '\\$') + '}');
      Util.tex(raiz);
    }
    function poner(v, guardar) {
      var k = c();
      if (!Number.isInteger(v)) return aviso(msg, 'Escribe un número entero: sin decimales.');
      if (v < k.min || v > k.max) return aviso(msg, 'En esta escala el valor va de ' + ent(k.min) + ' a ' + ent(k.max) + '.');
      sinAviso(msg); inp.value = rng.value = v; valor(v);
      if (guardar) Util.ejemplo.guardar(ID, { ctx: sel.value, v: v });
    }
    sel.addEventListener('change', function () { escala(); poner(c().ini, true); });
    rng.addEventListener('input', function () { poner(+rng.value, true); });
    inp.addEventListener('change', function () { poner(+inp.value, true); });
    $('[data-accion="restablecer"]', raiz).addEventListener('click', function () { sel.value = 'temp'; Util.ejemplo.borrar(ID); escala(); poner(c().ini); });
    escala(); poner(st && CTX[st.ctx] && Number.isInteger(st.v) ? st.v : c().ini);
  }

  /* ---------- 6. Ausencia o falta de elementos (canicas y huecos) ---------- */
  function labFalta() {
    var raiz = $('#lab-falta'); if (!raiz) return;
    var ID = 'MAT1-U1-T01-EJ05', caja = $('.canicas', raiz), sal = $('.falta-salida', raiz), msg = $('.lab-msg', raiz), LIM = 12;
    var st = Util.ejemplo.leer(ID), n = st && Number.isInteger(st.n) && Math.abs(st.n) <= LIM ? st.n : 3;
    function pieza(hueco, animar) {
      var d = document.createElement('span'); d.className = hueco ? 'hueco' : 'canica';
      if (hueco) d.textContent = 'falta';
      caja.appendChild(d);
      if (animar && !R) { d.getBoundingClientRect(); } d.classList.add('on');
      return d;
    }
    function quitar(clase) {
      var p = caja.querySelectorAll('.' + clase + ':not(.sale)'), d = p[p.length - 1]; if (!d) return;
      d.classList.add('sale'); d.classList.remove('on'); setTimeout(function () { d.remove(); }, R ? 0 : 320);
    }
    function salida() {
      var txt = n > 0 ? '\\text{Tengo ' + n + (n === 1 ? ' canica' : ' canicas') + '}' : n < 0 ? '\\text{Me ' + (n === -1 ? 'falta 1 canica' : 'faltan ' + -n + ' canicas') + '}' : '\\text{No tengo ninguna ni me falta ninguna: ausencia total}';
      sal.setAttribute('data-tex', txt + '\\quad\\longrightarrow\\quad \\color{#880E4F}{' + n + '}');
      Util.tex(raiz); Util.ejemplo.guardar(ID, { n: n });
    }
    function dibujar() { caja.innerHTML = ''; for (var i = 0; i < Math.abs(n); i++) pieza(n < 0, false); salida(); }
    $('[data-accion="recibir"]', raiz).addEventListener('click', function () {
      if (n >= LIM) return aviso(msg, 'Ya hay ' + LIM + ' canicas: es el máximo de este dibujo.');
      sinAviso(msg); if (n < 0) quitar('hueco'); else pieza(false, true); n++; salida();
    });
    $('[data-accion="entregar"]', raiz).addEventListener('click', function () {
      if (n <= -LIM) return aviso(msg, 'Ya faltan ' + LIM + ' canicas: es el máximo de este dibujo.');
      sinAviso(msg); if (n > 0) quitar('canica'); else pieza(true, true); n--; salida();
    });
    $('[data-accion="restablecer"]', raiz).addEventListener('click', function () { n = 3; sinAviso(msg); Util.ejemplo.borrar(ID); dibujar(); });
    dibujar();
  }

  /* ---------- 7. Ejemplo paso a paso: arriba y abajo del nivel del mar ---------- */
  function labNivel() {
    var raiz = $('#lab-nivel'); if (!raiz) return;
    var ID = 'MAT1-U1-T01-EJ06', PROP = { b: 12, a: 8 };
    var fb = $('#nivel-b', raiz), fa = $('#nivel-a', raiz), msg = $('.lab-msg', raiz), svg = $('svg', raiz), ol = $('.pasos ol', raiz), d = null;
    var gf = $('[data-g="fondo"]', svg), ge = $('[data-g="eje"]', svg), gx = $('[data-g="extra"]', svg), gp = $('[data-g="puntos"]', svg);
    var st = Util.ejemplo.leer(ID) || PROP; fb.value = st.b; fa.value = st.a;
    var XE = 110, XB = 290, XA = 400, XD = 540;
    function y(v) { return 160 - v / d.S * 135; }
    function fondo() {
      gf.innerHTML = ''; ge.innerHTML = '';
      gf.appendChild(el('rect', { x: 0, y: 160, width: 640, height: 160, fill: '#E8F1FA' }));
      gf.appendChild(el('path', { d: 'M0,160 q20,-8 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0', fill: 'none', stroke: '#90CAF9', 'stroke-width': 3 }));
      ge.appendChild(el('line', { x1: XE, y1: 12, x2: XE, y2: 308, stroke: '#002663', 'stroke-width': 2 }));
      ge.appendChild(el('polygon', { points: XE + ',6 ' + (XE - 6) + ',18 ' + (XE + 6) + ',18', fill: '#002663' }));
      for (var v = -d.S; v <= d.S; v += d.S / 5) {
        ge.appendChild(el('line', { x1: XE - 7, y1: y(v), x2: XE + 7, y2: y(v), stroke: '#002663', 'stroke-width': 2 }));
        ge.appendChild(el('text', { x: XE - 14, y: y(v) + 6, 'text-anchor': 'end', 'font-size': 16, 'font-weight': 700, fill: v < 0 ? AZ : v > 0 ? VE : '#002663' }, ent(v)));
      }
    }
    function cero() {
      var g = el('g', {});
      g.appendChild(el('line', { x1: XE, y1: 160, x2: 630, y2: 160, stroke: '#C9A227', 'stroke-width': 3, 'stroke-dasharray': '8 5' }));
      g.appendChild(el('text', { x: 630, y: 152, 'text-anchor': 'end', 'font-size': 16, 'font-weight': 700, fill: '#7a5c00' }, 'nivel del mar = 0'));
      return gx.appendChild(g);
    }
    function marca(x, v, nombre, col, hueca) {
      var g = el('g', {});
      g.appendChild(el('line', { x1: XE, y1: y(v), x2: x, y2: y(v), stroke: col, 'stroke-width': 1.5, 'stroke-dasharray': '3 4' }));
      g.appendChild(el('circle', { cx: x, cy: y(v), r: 11, fill: hueca ? '#fff' : col, stroke: col, 'stroke-width': 3, 'stroke-dasharray': hueca ? '4 3' : 'none' }));
      g.appendChild(el('text', { x: x + 18, y: y(v) + 6, 'font-size': 17, 'font-weight': 800, fill: col }, nombre + ' (' + ent(v) + ')'));
      return gp.appendChild(g);
    }
    function absol() {
      var g = el('g', {});
      [[XB, -d.b, AZ], [XA, d.a, VE]].forEach(function (p) {
        if (p[1] === 0) return;
        g.appendChild(el('line', { x1: p[0], y1: 160, x2: p[0], y2: y(p[1]), stroke: p[2], 'stroke-width': 6, 'stroke-linecap': 'round', opacity: .55 }));
        g.appendChild(el('text', { x: p[0] - 14, y: (160 + y(p[1])) / 2 + 6, 'text-anchor': 'end', 'font-size': 16, 'font-weight': 800, fill: p[2] }, '|' + ent(p[1]) + '| = ' + Math.abs(p[1])));
      });
      return gx.appendChild(g);
    }
    function opuesto() { if (d.b === 0) return null; return marca(XB, d.b, 'opuesto', '#880E4F', true); }
    function distancia() {
      var g = el('g', {}), y1 = y(d.a), y2 = y(-d.b);
      g.appendChild(el('path', { d: 'M' + (XD - 10) + ',' + y1 + ' h10 V' + y2 + ' h-10', fill: 'none', stroke: '#C62828', 'stroke-width': 3 }));
      g.appendChild(el('text', { x: XD + 8, y: (y1 + y2) / 2 + 6, 'font-size': 20, 'font-weight': 800, fill: '#880E4F' }, d.dist + ' m'));
      return gx.appendChild(g);
    }
    function dibujar(i) {
      gx.innerHTML = ''; gp.innerHTML = '';
      /* solo lo que agrega el paso actual entra animado; lo anterior queda fijo */
      var nuevo = function (k, nodos) { if (k === i && !R) [].concat(nodos).forEach(function (n) { if (n) n.classList.add('svg-in'); }); };
      if (i >= 1) nuevo(1, cero());
      if (i >= 2) nuevo(2, [marca(XB, -d.b, 'buzo', AZ), marca(XA, d.a, 'gaviota', VE)]);
      if (i >= 3) nuevo(3, absol());
      if (i >= 4) nuevo(4, opuesto());
      if (i >= 5) nuevo(5, distancia());
    }
    var pasos = new Util.Pasos($('.pasos', raiz), { alPaso: function (i) { if (d) dibujar(i); }, pausa: function () { return 2200; } });
    function construirPasos() {
      var B = d.b, A = d.a, nb = -B, cmp;
      if (B > A) cmp = 'El buzo está <b>más lejos</b> del nivel del mar que la gaviota.';
      else if (B < A) cmp = 'La gaviota está <b>más lejos</b> del nivel del mar que el buzo.';
      else cmp = 'Los dos están <b>a la misma distancia</b> del nivel del mar' + (B ? ': sus números son <b>opuestos</b>.' : '.');
      ol.innerHTML =
        '<li class="paso"><span class="paso__regla">Datos</span><div>Buzo: <span class="c-par">' + B + ' m bajo</span> el nivel del mar. Gaviota: <span class="c-par">' + A + ' m sobre</span> el nivel del mar.</div></li>' +
        '<li class="paso"><span class="paso__regla">Elegir el cero relativo</span><div>El <b>nivel del mar</b> es la referencia: vale <b>0</b>. Hacia arriba se cuenta con <span class="c-y">positivos</span> y hacia abajo con <span class="c-x">negativos</span>.</div></li>' +
        '<li class="paso"><span class="paso__regla">Expresar con enteros</span><div>«Bajo» el nivel del mar es negativo y «sobre» es positivo:<div data-tex="\\text{buzo} = \\color{#1565C0}{' + nb + '}\\text{ m}\\qquad \\text{gaviota} = \\color{#2E7D32}{' + A + '}\\text{ m}" data-display></div></div></li>' +
        '<li class="paso"><span class="paso__regla">Valor absoluto = distancia al 0</span><div><div data-tex="|{' + nb + '}| = ' + B + '\\qquad |' + A + '| = ' + A + '" data-display></div>' + cmp + '</div></li>' +
        '<li class="paso"><span class="paso__regla">Opuesto</span><div>' + (B ? 'El opuesto de ' + ent(nb) + ' está a la misma distancia del 0, del otro lado: sería un punto ' + B + ' m <b>sobre</b> el nivel del mar.<div data-tex="-(' + nb + ') = ' + B + '" data-display></div>' : 'El buzo está justo en el 0, y el opuesto de 0 es el mismo 0.<div data-tex="-(0) = 0" data-display></div>') + '</div></li>' +
        '<li class="paso"><span class="paso__regla">Contar unidades entre ellos</span><div>Del buzo al nivel del mar hay ' + B + ' m y del nivel del mar a la gaviota hay ' + A + ' m. Como están en lados opuestos del cero, se juntan las dos distancias:<div data-tex="|{' + nb + '}| + |' + A + '| = ' + B + ' + ' + A + ' = \\color{#880E4F}{' + d.dist + '}" data-display></div></div></li>' +
        '<li class="paso"><span class="paso__regla">Conclusión</span><div class="tarjeta tarjeta--ej">Con el nivel del mar como cero relativo, el buzo está en <span class="c-x">' + ent(nb) + ' m</span> y la gaviota en <span class="c-y">' + A + ' m</span>. Los separan <span class="c-sol">' + d.dist + ' m</span>.</div></li>';
      Util.tex(ol);
    }
    function calcular() {
      var B = +fb.value, A = +fa.value;
      if (fb.value === '' || fa.value === '' || !Number.isInteger(B) || !Number.isInteger(A)) { aviso(msg, 'Escribe números enteros de metros, sin decimales.'); return false; }
      if (B < 0 || A < 0) { aviso(msg, 'Escribe cuántos metros (sin signo): el texto «bajo» o «sobre» ya indica el lado del cero. El signo aparece en el paso 3.'); return false; }
      if (B > 60 || A > 60) { aviso(msg, 'Usa valores de 0 a 60 m para que se vean en el dibujo.'); return false; }
      sinAviso(msg);
      /* b: metros bajo el mar (sin signo), a: metros sobre el mar; S: tope de la escala, múltiplo de 5 */
      d = { b: B, a: A, dist: A + B, S: Math.ceil(Math.max(B, A, 5) / 5) * 5 };
      Util.ejemplo.guardar(ID, { b: B, a: A });
      return true;
    }
    function listo() { construirPasos(); fondo(); pasos.reiniciar(); }
    $('form', raiz).addEventListener('submit', function (e) { e.preventDefault(); if (calcular()) { listo(); pasos.reproducir(); } });
    $('[data-accion="restablecer"]', raiz).addEventListener('click', function () { fb.value = PROP.b; fa.value = PROP.a; Util.ejemplo.borrar(ID); if (calcular()) listo(); });
    if (calcular()) listo();
  }

  /* =================== Aprendizaje 3: números racionales =================== */
  var ROJO = '#C62828', GUINDA = '#880E4F';
  function mcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  /* División larga de |p| entre q: parte entera, filas (residuo×10, cifra, nuevo residuo) y dónde empieza el periodo. */
  function divLarga(p, q) {
    var neg = p < 0, a = Math.abs(p), ent = Math.floor(a / q), r = a % q, filas = [], vistos = {}, ini = -1;
    while (r !== 0) {
      if (vistos[r] !== undefined) { ini = vistos[r]; break; }
      vistos[r] = filas.length;
      var d = r * 10, c = Math.floor(d / q), nr = d % q;
      filas.push({ r: r, d: d, c: c, nr: nr }); r = nr;
    }
    var cif = filas.map(function (f) { return f.c; }).join('');
    return { neg: neg && p !== 0, ent: ent, r0: a % q, filas: filas, ini: ini, pre: ini < 0 ? cif : cif.slice(0, ini), per: ini < 0 ? '' : cif.slice(ini) };
  }
  function decTex(D) {
    var s = (D.neg ? '-' : '') + D.ent;
    if (!D.filas.length) return s;
    return s + '.' + D.pre + (D.per ? '\\overline{' + D.per + '}' : '');
  }
  function decTxt(D) {
    var s = (D.neg ? MENOS : '') + D.ent;
    if (!D.filas.length) return s;
    return s + '.' + D.pre + (D.per ? D.per + D.per.slice(0, Math.max(1, 3 - D.per.length)) + '…' : '');
  }
  function fracTex(p, q) { return (p < 0 ? '-' : '') + '\\dfrac{' + Math.abs(p) + '}{' + q + '}'; }

  /* ---------- 8. Explora: la subunidad que cabe exacta ---------- */
  function labSub() {
    var raiz = $('#lab-sub'); if (!raiz) return;
    var ID = 'MAT1-U1-T01-EJ08', PROP = { p: 7, q: 4, n: 1 };
    var rng = $('#sub-n', raiz), out = $('#sub-n-out', raiz), fp = $('#sub-p', raiz), fq = $('#sub-q', raiz), msg = $('.lab-msg', raiz),
      sal = $('.sub-salida', raiz), reps = $('.sub-reps', raiz), svg = $('svg', raiz);
    var gb = $('[data-g="base"]', svg), gpz = $('[data-g="piezas"]', svg), gr = $('[data-g="recta"]', svg);
    var st = Util.ejemplo.leer(ID) || PROP, d = { p: st.p, q: st.q }, n = st.n || 1;
    fp.value = d.p; fq.value = d.q;
    var X0 = 20, ANCHO = 600;
    function U() { return Math.max(2, Math.ceil(d.p / d.q)); }
    function W() { return ANCHO / U(); }
    function guardar() { Util.ejemplo.guardar(ID, { p: d.p, q: d.q, n: n }); }
    function base(exacta, k) {
      gb.innerHTML = '';
      var w = W(), u = U();
      for (var i = 0; i < u; i++) {
        gb.appendChild(el('rect', { x: X0 + i * w, y: 22, width: w, height: 24, rx: 3, fill: i % 2 ? '#C5E1A5' : '#E8F5E9', stroke: VE, 'stroke-width': 1.5 }));
        gb.appendChild(el('text', { x: X0 + i * w + w / 2, y: 40, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: '#1B5E20' }, 'u'));
      }
      gb.appendChild(el('text', { x: X0, y: 15, 'font-size': 14, 'font-weight': 700, fill: '#475569' }, 'Unidad u (' + u + ' copias)'));
      var mw = w * d.p / d.q;
      gb.appendChild(el('rect', { x: X0, y: 62, width: mw, height: 26, rx: 4, fill: '#FDF6E3', stroke: '#C9A227', 'stroke-width': 2.5 }));
      gb.appendChild(el('text', { x: X0 + mw / 2, y: 81, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 800, fill: '#7a5c00' },
        exacta ? 'M = ' + k + '/' + n + ' u' : 'M = ?'));
    }
    function piezas(k, exacta) {
      gpz.innerHTML = '';
      var s = W() / n, mw = W() * d.p / d.q;
      for (var i = 0; i < k; i++) {
        var r = el('rect', { x: X0 + i * s, y: 104, width: s, height: 26, rx: 2, fill: i % 2 ? '#A5D6A7' : '#E8F5E9', stroke: VE, 'stroke-width': 1.3 });
        if (!R) { r.classList.add('svg-in'); r.style.animationDelay = Math.min(i * 70, 2000) + 'ms'; }
        gpz.appendChild(r);
        if (s > 20) gpz.appendChild(el('text', { x: X0 + i * s + s / 2, y: 122, 'text-anchor': 'middle', 'font-size': Math.min(13, s / 2.4), 'font-weight': 700, fill: '#1B5E20' }, i + 1));
      }
      if (!exacta) {
        var x0 = X0 + k * s, wr = mw - k * s;
        gpz.appendChild(el('rect', { x: x0, y: 104, width: wr, height: 26, rx: 2, fill: '#FDECEC', stroke: ROJO, 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }));
        gpz.appendChild(el('text', { x: Math.min(x0 + wr / 2, 600), y: 148, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: ROJO }, 'sobra'));
      }
    }
    function recta(k, exacta) {
      gr.innerHTML = '';
      var w = W(), u = U(), y0 = 185;
      gr.appendChild(el('line', { x1: X0, y1: y0, x2: X0 + ANCHO, y2: y0, stroke: '#002663', 'stroke-width': 2 }));
      for (var j = 0; j <= u * n; j++) {
        var x = X0 + j * w / n, ent = j % n === 0;
        gr.appendChild(el('line', { x1: x, y1: y0 - (ent ? 9 : 5), x2: x, y2: y0 + (ent ? 9 : 5), stroke: '#002663', 'stroke-width': ent ? 2 : 1 }));
        if (ent) gr.appendChild(el('text', { x: x, y: y0 + 27, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: '#002663' }, j / n));
      }
      if (exacta) {
        var xm = X0 + w * d.p / d.q, g = el('g', {});
        g.appendChild(el('circle', { cx: xm, cy: y0, r: 8, fill: GUINDA }));
        g.appendChild(el('text', { x: xm, y: y0 - 14, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 800, fill: GUINDA }, k + '/' + n));
        if (!R) g.classList.add('svg-in');
        gr.appendChild(g);
      }
    }
    function representaciones(k) {
      var g = mcd(k, n), ps = k / g, qs = n / g, D = divLarga(k, n), ent = Math.floor(k / n), res = k % n;
      var cajas = [['Fracción', '\\dfrac{' + k + '}{' + n + '}']];
      if (g > 1) cajas.push(['Simplificada', '\\dfrac{' + ps + '}{' + qs + '}']);
      if (ent > 0 && res) cajas.push(['Número mixto', ent + '\\tfrac{' + res + '}{' + n + '}']);
      cajas.push(['Decimal', decTex(D)]);
      reps.innerHTML = '<p class="sub-reps__t">El mismo número racional, en sus diferentes representaciones:</p><div class="sub-reps__g">' +
        cajas.map(function (c, i) { return '<div class="sub-rep" style="--i:' + i + '"><span>' + c[0] + '</span><b data-tex="' + c[1] + '"></b></div>'; }).join('') +
        '<div class="sub-rep" style="--i:' + cajas.length + '"><span>Recta numérica</span><b>el punto ' + k + '/' + n + '</b></div></div>';
      Util.tex(reps);
    }
    function pintar() {
      rng.value = n; out.textContent = n;
      var pn = d.p * n, k = Math.floor(pn / d.q), exacta = pn % d.q === 0;
      base(exacta, k); piezas(k, exacta); recta(k, exacta);
      var sub = n === 1 ? 'La unidad entera' : 'La subunidad 1/' + n;
      if (exacta) {
        sal.innerHTML = '<span class="c-sol">¡Cabe exacta!</span> ' + sub + ' cabe ' + k + ' veces en M, sin que sobre nada: M mide <b>' + k + '/' + n + '</b> de la unidad.' +
          (n > d.q / mcd(d.p, d.q) ? ' Prueba también con menos partes: hay una subunidad más grande que también cabe exacta.' : '');
        representaciones(k);
      } else {
        sal.innerHTML = sub + ' cabe <b>' + k + '</b> ' + (k === 1 ? 'vez' : 'veces') + ' y <span class="c-res">sobra un pedazo</span>: todavía no es una medida exacta. Parte la unidad en más partes.';
        reps.innerHTML = '';
      }
    }
    function cambiar(m) { if (m < 1 || m > 12) return; n = m; sinAviso(msg); guardar(); pintar(); }
    rng.addEventListener('input', function () { cambiar(+rng.value); });
    $('[data-accion="mas"]', raiz).addEventListener('click', function () { if (n >= 12) return aviso(msg, 'El dibujo llega hasta 12 partes.'); cambiar(n + 1); });
    $('[data-accion="menos"]', raiz).addEventListener('click', function () { if (n <= 1) return aviso(msg, 'Con 1 parte la subunidad es la unidad entera: no se puede partir en menos.'); cambiar(n - 1); });
    $('form', raiz).addEventListener('submit', function (e) {
      e.preventDefault();
      var p = +fp.value, q = +fq.value;
      if (fp.value === '' || fq.value === '' || !Number.isInteger(p) || !Number.isInteger(q)) return aviso(msg, 'Escribe números enteros en p y q, sin decimales.');
      if (q < 2 || q > 12) return aviso(msg, 'Usa un denominador q de 2 a 12 para que se vean las partes.');
      if (p < 1 || p > 4 * q) return aviso(msg, 'Usa p de 1 a ' + (4 * q) + ': así M es mayor que 0 y mide a lo más 4 unidades.');
      if (p % q === 0) return aviso(msg, 'Con p = ' + p + ' y q = ' + q + ' la unidad cabe exacta ' + (p / q) + ' veces: la medida es un número natural y no hace falta subunidad. Elige otro p.');
      d = { p: p, q: q }; n = 1; sinAviso(msg); guardar(); pintar();
    });
    $('[data-accion="restablecer"]', raiz).addEventListener('click', function () { d = { p: PROP.p, q: PROP.q }; n = 1; fp.value = PROP.p; fq.value = PROP.q; sinAviso(msg); Util.ejemplo.borrar(ID); pintar(); });
    pintar();
  }

  /* ---------- 9. Ejemplo paso a paso: de fracción a decimal con la división larga ---------- */
  function labDiv() {
    var raiz = $('#lab-div'); if (!raiz) return;
    var ID = 'MAT1-U1-T01-EJ09', PROP = { p: 5, q: 6 };
    var fp = $('#div-p', raiz), fq = $('#div-q', raiz), msg = $('.lab-msg', raiz), ol = $('.pasos ol', raiz), caja = $('.divl', raiz),
      coc = $('.casita__coc', raiz), dsor = $('.casita__dsor', raiz), dndo = $('.casita__dndo', raiz), tb = $('.divl__tabla tbody', raiz), res = $('.divl__res', raiz), d = null;
    var st = Util.ejemplo.leer(ID) || PROP; fp.value = st.p; fq.value = st.q;
    function filasHTML(anim) {
      var D = d.D;
      return D.filas.map(function (f, i) {
        var cls = D.ini >= 0 && i >= D.ini ? ' class="divl__per"' : '';
        return '<tr' + cls + ' style="--i:' + i + '"' + (anim ? ' data-anim' : '') + '><td>' + f.r + ' × 10 = ' + f.d + '</td><td>' + f.d + ' ÷ ' + d.q + '</td><td><b class="divl__c">' + f.c + '</b></td><td><span class="divl__r" data-r="' + f.nr + '">' + f.nr + '</span></td></tr>';
      }).join('');
    }
    function dibujar(i) {
      var D = d.D, cif = D.filas.map(function (f) { return f.c; }).join('');
      caja.classList.toggle('divl--on', i >= 1);
      caja.classList.toggle('divl--rep', i >= 3);
      dsor.textContent = d.q;
      dndo.textContent = Math.abs(d.p) + (D.filas.length && i >= 2 ? '.' + '0'.repeat(D.filas.length) : '');
      coc.textContent = i < 1 ? '' : D.ent + (i >= 2 && D.filas.length ? '.' + cif : '');
      tb.innerHTML = i >= 2 ? filasHTML(i === 2 && !R) : '';
      if (i >= 3 && D.ini >= 0) {
        var rr = D.filas[D.ini].r;
        tb.querySelectorAll('.divl__r[data-r="' + rr + '"]').forEach(function (s) { s.classList.add('divl__r--rep'); });
        var r0 = tb.rows[D.ini] && tb.rows[D.ini].cells[0]; if (r0) r0.classList.add('divl__ini');
      }
      res.innerHTML = i >= 4 ? '<span data-tex="' + fracTex(d.p, d.q) + ' = ' + decTex(D) + '"></span>' : '';
      if (i >= 4) Util.tex(res);
    }
    var pasos = new Util.Pasos($('.pasos', raiz), {
      alPaso: function (i) { if (d) dibujar(i); },
      pausa: function (i) { return i === 2 && d ? Math.min(220 * d.D.filas.length + 1800, 9000) : 2200; }
    });
    function construirPasos() {
      var D = d.D, P = Math.abs(d.p), Q = d.q, nf = D.filas.length, signo = D.neg ? 'El signo negativo se escribe al final, delante del resultado. ' : '';
      var html =
        '<li class="paso"><span class="paso__regla">Datos</span><div>Fracción: <span class="c-par" data-tex="' + fracTex(d.p, Q) + '"></span>. «Para convertir una fracción a decimal, divida el numerador de la fracción por el denominador de la fracción.» ' + signo + 'Se divide <b>' + P + ' entre ' + Q + '</b>.</div></li>' +
        '<li class="paso"><span class="paso__regla">Parte entera</span><div>' + Q + ' cabe <span class="c-sol">' + D.ent + '</span> ' + (D.ent === 1 ? 'vez' : 'veces') + ' en ' + P + ' y sobra ' + D.r0 + ':' +
          '<div data-tex="' + P + ' = (' + Q + ')(' + D.ent + ') + ' + D.r0 + '" data-display></div></div></li>';
      if (!nf) {
        html += '<li class="paso"><span class="paso__regla">Cifras decimales</span><div>El residuo es <b>0</b>: la división termina sin cifras decimales.</div></li>' +
          '<li class="paso"><span class="paso__regla">¿Se detiene o se repite?</span><div>Se detiene de inmediato: la fracción es un <b>número entero</b>.</div></li>';
      } else {
        html += '<li class="paso"><span class="paso__regla">Cifras decimales</span><div>Se pone el punto decimal en el cociente. A cada residuo se le agrega un 0 (residuo × 10) y se vuelve a dividir entre ' + Q + '; la cifra que sale va al cociente (mira la tabla).</div></li>';
        html += D.ini < 0
          ? '<li class="paso"><span class="paso__regla">¿Se detiene o se repite?</span><div>Después de ' + nf + (nf === 1 ? ' cifra' : ' cifras') + ' el residuo llega a <b>0</b>: la división termina. El decimal <b>se detiene</b>.</div></li>'
          : '<li class="paso"><span class="paso__regla">¿Se detiene o se repite?</span><div>El residuo <span class="c-res">' + D.filas[D.ini].r + '</span> vuelve a aparecer (está marcado en la tabla). Desde ahí la división se repite igual, así que ' + (D.per.length === 1 ? 'la cifra <b>' + D.per + '</b> se repite' : 'las cifras <b>' + D.per + '</b> se repiten') + ' sin cesar: es un <b>decimal repetido</b> y se escribe con una línea sobre ' + (D.per.length === 1 ? 'la cifra que se repite' : 'las cifras que se repiten') + '.</div></li>';
      }
      html += '<li class="paso"><span class="paso__regla">Resultado</span><div><div data-tex="' + fracTex(d.p, Q) + ' = \\color{#880E4F}{' + decTex(D) + '}" data-display></div>' +
          (D.per ? '<p>Se lee: ' + decTxt(D) + '</p>' : '') + '</div></li>' +
        '<li class="paso"><span class="paso__regla">Conclusión</span><div class="tarjeta tarjeta--ej"><span data-tex="' + fracTex(d.p, Q) + '"></span> es un <b>número racional</b> (cociente de enteros con denominador distinto de 0) y su forma decimal ' +
          (!nf ? 'no tiene cifras decimales: es el entero ' + (D.neg ? MENOS : '') + D.ent + '.' : D.ini < 0 ? '<b>se detiene</b>.' : '<b>se repite</b>.') +
          ' «Cada número racional se puede escribir tanto como una relación de enteros como como un decimal que se detiene o se repite.»</div></li>';
      ol.innerHTML = html; Util.tex(ol);
    }
    function calcular() {
      var p = +fp.value, q = +fq.value;
      if (fp.value === '' || fq.value === '' || !Number.isInteger(p) || !Number.isInteger(q)) { aviso(msg, 'Escribe números enteros en el numerador y el denominador, sin decimales.'); return false; }
      if (q === 0) { aviso(msg, 'El denominador no puede ser 0: en p/q se pide q ≠ 0.'); return false; }
      if (q < 0) { aviso(msg, 'Escribe el denominador positivo; si la fracción es negativa, pon el signo en el numerador.'); return false; }
      if (q > 30) { aviso(msg, 'Usa un denominador de 1 a 30 para que la tabla de la división quepa.'); return false; }
      if (Math.abs(p) > 999) { aviso(msg, 'Usa un numerador de −999 a 999.'); return false; }
      sinAviso(msg);
      d = { p: p, q: q, D: divLarga(p, q) }; Util.ejemplo.guardar(ID, { p: p, q: q });
      construirPasos(); pasos.reiniciar(); return true;
    }
    $('form', raiz).addEventListener('submit', function (e) { e.preventDefault(); if (calcular()) pasos.reproducir(); });
    raiz.querySelectorAll('[data-div]').forEach(function (b) {
      b.addEventListener('click', function () { var v = b.getAttribute('data-div').split('/'); fp.value = v[0]; fq.value = v[1]; if (calcular()) pasos.reproducir(); });
    });
    $('[data-accion="restablecer"]', raiz).addEventListener('click', function () { fp.value = PROP.p; fq.value = PROP.q; Util.ejemplo.borrar(ID); calcular(); });
    calcular();
  }

  /* =================== Mapa de los conjuntos y clasificador =================== */
  var TRADLER = 'Tradler y Carley, <i>Precálculo</i>, 1.1', OPENSTAX = 'OpenStax, <i>Prealgebra</i>, 7.1';
  var SETS = {
    N: { sym: 'ℕ', nombre: 'Números naturales', c: '#1565C0', tex: '\\mathbb{N} = \\{1,\\, 2,\\, 3,\\, 4,\\, 5,\\, \\dots\\}',
      def: '«Los números naturales (denotados por ℕ) son los números 1, 2, 3, 4, 5, …»', fuente: TRADLER,
      nota: 'Otros textos incluyen el 0 en ℕ: es una convención (Aprendizaje 1).', si: ['1', '7', '42'], no: ['−3', '1/2', '√2'], cont: 'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ', ir: '#a1' },
    Z: { sym: 'ℤ', nombre: 'Números enteros', c: '#00838F', tex: '\\mathbb{Z} = \\{\\dots,\\, -2,\\, -1,\\, 0,\\, 1,\\, 2,\\, \\dots\\}',
      def: '«Los enteros (denotados por ℤ) son los números …, −4, −3, −2, −1, 0, 1, 2, 3, 4, 5, …»', fuente: TRADLER,
      si: ['−5', '0', '8'], no: ['1/2', '0.75', 'π'], cont: 'ℤ ⊂ ℚ ⊂ ℝ', ir: '#a2' },
    Q: { sym: 'ℚ', nombre: 'Números racionales', c: '#2E7D32', tex: '\\mathbb{Q} = \\left\\{ \\tfrac{a}{b} \\;:\\; a, b \\in \\mathbb{Z},\\ b \\neq 0 \\right\\}',
      def: '«Los números racionales (denotados por ℚ) son las fracciones a/b de enteros a y b con b≠0.»', fuente: TRADLER,
      nota: '«Si la forma decimal de un número se detiene o repite, el número es racional.» (' + OPENSTAX + ')', si: ['1/2', '−3/4', '0.75', '5'], no: ['√2', 'π'], cont: 'ℚ ⊂ ℝ', ir: '#a3' },
    I: { sym: 'ℝ∖ℚ', nombre: 'Números irracionales', c: '#BF360C', tex: '\\mathbb{R} \\setminus \\mathbb{Q}',
      def: '«Un número real que no es un número racional se llama número irracional.»', fuente: TRADLER,
      nota: '«Su forma decimal no se detiene y no se repite.» (' + OPENSTAX + ')', si: ['√2', 'π', 'e'], no: ['√4 = 2', '0.25', '1/3'], cont: 'Están en ℝ, pero ninguno está en ℚ' },
    R: { sym: 'ℝ', nombre: 'Números reales', c: '#6A1B9A', tex: '\\mathbb{R} = \\mathbb{Q} \\cup (\\mathbb{R} \\setminus \\mathbb{Q})',
      def: '«Los números reales son números que son racionales o irracionales.»', fuente: OPENSTAX,
      nota: 'Tradler y Carley: «los números en la línea numérica real».', si: ['−2', '0.5', '√2', 'π'], no: [], cont: 'Contiene a todos los anteriores' }
  };
  var ORDEN = ['R', 'Q', 'Z', 'N', 'I'];
  var mapa = null;

  function labMapa() {
    var raiz = $('#lab-mapa'); if (!raiz) return;
    var svg = $('svg', raiz), botones = $('.nsel', raiz), info = $('.mapa__info', raiz), sel = 'N';
    var FORMAS = {
      R: { shp: ['rect', { x: 14, y: 14, width: 732, height: 412, rx: 34 }], lbl: [[44, 56, 'ℝ', 30], [86, 52, 'reales', 18]] },
      Q: { shp: ['ellipse', { cx: 268, cy: 240, rx: 228, ry: 172 }], lbl: [[268, 106, 'ℚ', 28], [268, 128, '1/2 · −3/4 · 0.333…', 18]] },
      Z: { shp: ['ellipse', { cx: 268, cy: 262, rx: 158, ry: 114 }], lbl: [[268, 182, 'ℤ', 28], [268, 204, '… −2 · −1 · 0', 18]] },
      N: { shp: ['ellipse', { cx: 268, cy: 294, rx: 88, ry: 56 }], lbl: [[268, 286, 'ℕ', 28], [268, 314, '1 · 2 · 3 · …', 18]] },
      I: { shp: ['ellipse', { cx: 612, cy: 240, rx: 112, ry: 150 }], lbl: [[612, 198, 'irracionales', 21], [612, 232, 'ℝ ∖ ℚ', 20], [612, 270, '√2 · π · e', 21]] }
    };
    ORDEN.forEach(function (k, i) {
      var f = FORMAS[k], d = SETS[k];
      var g = el('g', { class: 'reg', 'data-set': k, tabindex: 0, role: 'button', 'aria-label': d.nombre, style: '--c:' + d.c + ';--d:' + (i * .15) + 's' });
      g.appendChild(el(f.shp[0], Object.assign({ class: 'shp' }, f.shp[1])));
      f.lbl.forEach(function (l, j) {
        var t = el('text', { x: l[0], y: l[1], 'font-size': l[3], 'font-weight': 800, fill: d.c }, l[2]);
        if (k !== 'R') t.setAttribute('text-anchor', 'middle');
        if (k === 'R' && j === 1) t.setAttribute('font-weight', 700);
        g.appendChild(t);
      });
      svg.appendChild(g);
    });
    botones.innerHTML = ['N', 'Z', 'Q', 'I', 'R'].map(function (k) {
      return '<button type="button" class="mbtn" data-set="' + k + '" style="--c:' + SETS[k].c + '" aria-pressed="false">' + SETS[k].sym + ' ' + SETS[k].nombre.replace('Números ', '') + '</button>';
    }).join('');
    function chips(a, no) { return a.map(function (x, i) { return '<span class="chipx' + (no ? ' no' : '') + '" style="animation-delay:' + i * 60 + 'ms">' + x + '</span>'; }).join(''); }
    function pintar(k) {
      sel = k; var d = SETS[k];
      info.style.setProperty('--c', d.c);
      info.innerHTML = '<div class="mapa__cab"><span class="bigsym">' + d.sym + '</span><h3>' + d.nombre + '</h3></div>' +
        '<div class="setdef" data-tex="' + d.tex + '" data-display></div>' +
        '<blockquote class="def">' + d.def + '</blockquote><p class="cita">' + d.fuente + ' (LibreTexts Español).</p>' +
        (d.nota ? '<p class="mapa__nota">' + d.nota + '</p>' : '') +
        '<p class="mapa__et">Sí pertenecen</p>' + chips(d.si) +
        (d.no.length ? '<p class="mapa__et">No pertenecen</p>' + chips(d.no, true) : '') +
        '<p class="mapa__cont"><b>Contención:</b> ' + d.cont + '</p>' +
        (d.ir ? '<a class="btn-lab mapa__ir" href="' + d.ir + '" style="background:' + d.c + ';border-color:' + d.c + '">Ir al aprendizaje ↓</a>' : '');
      Util.tex(info);
      svg.querySelectorAll('.reg').forEach(function (g) { var s = g.getAttribute('data-set') === k; g.classList.toggle('sel', s); g.classList.toggle('dim', !s); g.setAttribute('aria-pressed', s); });
      botones.querySelectorAll('button').forEach(function (b) { var s = b.dataset.set === k; b.classList.toggle('on', s); b.setAttribute('aria-pressed', s); });
    }
    function elegir(e) { var t = e.target.closest('[data-set]'); if (t && raiz.contains(t)) { e.stopPropagation(); pintar(t.getAttribute('data-set')); } }
    raiz.addEventListener('click', elegir);
    svg.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elegir(e); } });
    pintar(sel);
    mapa = { seleccionar: pintar };
  }

  /* Clasificador: lee el número, dice a qué conjuntos pertenece y lo ubica en la recta. */
  var mcd = function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; };
  function leerNumero(txt) {
    var s = String(txt).trim().replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/^sqrt\((.*)\)$/i, '√$1').replace(/^sqrt/i, '√');
    if (!s) return null;
    if (s === 'π' || s.toLowerCase() === 'pi') return { v: Math.PI, irr: true, tex: '\\pi', por: 'π es irracional: L. Moser presenta la prueba de I. Niven (1947); Tradler y Carley lo dan como ejemplo de irracional.' };
    if (s === 'e') return { v: Math.E, irr: true, tex: 'e', por: 'Tradler y Carley dan a e como ejemplo de número irracional.' };
    var m;
    if ((m = s.match(/^√\(?(-?\d+)\)?$/))) {
      var n = +m[1];
      if (n < 0) return { err: 'La raíz cuadrada de un número negativo no es un número real.' };
      var r = Math.round(Math.sqrt(n));
      if (r * r === n) return { v: r, p: r, q: 1, tex: '\\sqrt{' + n + '} = ' + r, por: '√' + n + ' = ' + r + ' porque ' + r + '² = ' + n + ': es un entero.' };
      if (n === 2) return { v: Math.SQRT2, irr: true, tex: '\\sqrt{2}', por: '√2 no se puede escribir como fracción de enteros (L. Moser, 1.4).' };
      return { err: 'Por ahora el clasificador reconoce raíces de cuadrados perfectos (√9, √16, …) y √2.' };
    }
    if ((m = s.match(/^(-?\d+)\/(-?\d+)$/))) {
      var p = +m[1], q = +m[2];
      if (q === 0) return { err: 'El denominador no puede ser 0: la división entre 0 no está definida.' };
      return { v: p / q, p: p, q: q, tex: '\\frac{' + p + '}{' + q + '}', por: 'Es una fracción de enteros con denominador distinto de 0.' };
    }
    if ((m = s.match(/^(-?)(\d+)\.(\d*)\((\d+)\)$/))) {
      var I = m[2], A = m[3], B = m[4], num = parseInt(I + A + B, 10) - parseInt(I + A, 10), den = Math.pow(10, A.length) * (Math.pow(10, B.length) - 1);
      if (m[1]) num = -num;
      return { v: num / den, p: num, q: den, tex: (m[1] ? '-' : '') + I + '.' + A + '\\overline{' + B + '}', por: 'Su forma decimal se repite (el bloque ' + B + '), así que es racional.' };
    }
    if ((m = s.match(/^(-?)(\d+)(?:\.(\d+))?$/))) {
      var dec = m[3] || '', p2 = parseInt(m[2] + dec, 10) * (m[1] ? -1 : 1), q2 = Math.pow(10, dec.length);
      if (dec.length > 9) return { err: 'Usa a lo más 9 decimales.' };
      return { v: p2 / q2, p: p2, q: q2, tex: s, por: dec ? 'Su forma decimal se detiene, así que es racional.' : 'Es un número entero.' };
    }
    return { err: 'No lo reconozco. Prueba con 7, −3, 1/2, 0.75, 0.(3), √16, √2, π o e.' };
  }
  function labClasif() {
    var raiz = $('#lab-clasif'); if (!raiz) return;
    var ID = 'MAT1-U1-T01-EJ07', inp = $('#cl-in', raiz), out = $('.cl-out', raiz), recta = $('.cl-recta', raiz), INI = '-3';
    var st = Util.ejemplo.leer(ID); if (st && typeof st.x === 'string') inp.value = st.x;
    function dibujarRecta(v, col) {
      recta.innerHTML = '';
      var span = Math.max(4, Math.ceil(Math.abs(v)) + 1), paso = span > 12 ? Math.ceil(span / 10) : 1, sx = function (t) { return 30 + (t + span) / (2 * span) * 640; };
      recta.appendChild(el('line', { x1: 14, y1: 50, x2: 686, y2: 50, stroke: '#334155', 'stroke-width': 2.4 }));
      recta.appendChild(el('path', { d: 'M686 50 l-9 -5 v10z M14 50 l9 -5 v10z', fill: '#334155' }));
      for (var t = -span; t <= span; t += paso) {
        recta.appendChild(el('line', { x1: sx(t), y1: 44, x2: sx(t), y2: 56, stroke: '#334155' }));
        recta.appendChild(el('text', { x: sx(t), y: 76, 'font-size': 13, 'text-anchor': 'middle', fill: t === 0 ? '#002663' : '#475569', 'font-weight': t === 0 ? 800 : 400 }, ent(t)));
      }
      var g = el('g', { class: 'cl-punto' });
      g.appendChild(el('line', { x1: sx(v), y1: 16, x2: sx(v), y2: 46, stroke: col, 'stroke-width': 2.4 }));
      g.appendChild(el('circle', { cx: sx(v), cy: 50, r: 7, fill: col, stroke: '#fff', 'stroke-width': 2 }));
      g.appendChild(el('text', { x: sx(v), y: 12, 'font-size': 13, 'font-weight': 800, 'text-anchor': 'middle', fill: col }, ent(+v.toFixed(4))));
      recta.appendChild(g);
    }
    function clasificar() {
      var x = leerNumero(inp.value);
      if (!x) { out.innerHTML = '<p class="lab-msg">Escribe un número para clasificarlo.</p>'; recta.innerHTML = ''; return; }
      if (x.err) { out.innerHTML = '<p class="lab-msg tarjeta tarjeta--alerta">' + x.err + '</p>'; recta.innerHTML = ''; return; }
      Util.ejemplo.guardar(ID, { x: inp.value });
      var ent0 = !x.irr && x.p % x.q === 0, val = ent0 ? x.p / x.q : null;
      var m = { N: ent0 && val >= 1 ? 1 : ent0 && val === 0 ? 'dep' : 0, Z: ent0 ? 1 : 0, Q: x.irr ? 0 : 1, I: x.irr ? 1 : 0, R: 1 };
      var menor = x.irr ? 'I' : m.N === 1 ? 'N' : m.Z ? 'Z' : 'Q';
      var frac = '';
      if (!x.irr && !ent0) { var g = mcd(x.p, x.q), a = x.p / g, b = x.q / g; if (b < 0) { a = -a; b = -b; } frac = '<div class="cl-frac" data-tex="' + x.tex + ' = \\frac{' + a + '}{' + b + '}" data-display></div>'; }
      else frac = '<div class="cl-frac" data-tex="' + x.tex + (ent0 && x.q !== 1 && x.tex.indexOf('=') < 0 ? ' = ' + val : '') + '" data-display></div>';
      out.innerHTML = frac + '<div class="cl-res">' + ['N', 'Z', 'Q', 'I', 'R'].map(function (k, i) {
        var e = m[k] === 1 ? 'si' : m[k] === 'dep' ? 'dep' : 'no';
        return '<div class="cl-box cl-box--' + e + '" style="--c:' + SETS[k].c + ';--i:' + i + '"><span class="cl-box__s">' + SETS[k].sym + '</span><span class="cl-box__t">' + (e === 'si' ? '✓ sí' : e === 'dep' ? '≈ depende' : '✗ no') + '</span></div>';
      }).join('') + '</div>' +
        '<p class="tarjeta tarjeta--ej cl-por">' + x.por + (m.N === 'dep' ? ' El 0 es natural solo en la convención ℕ = {0, 1, 2, …}.' : '') + '</p>';
      Util.tex(out);
      dibujarRecta(x.v, SETS[menor].c);
      if (mapa) mapa.seleccionar(menor);
    }
    inp.addEventListener('input', clasificar);
    raiz.addEventListener('click', function (e) { var b = e.target.closest('[data-cl]'); if (b) { inp.value = b.dataset.cl; clasificar(); } });
    $('[data-accion="restablecer"]', raiz).addEventListener('click', function () { inp.value = INI; Util.ejemplo.borrar(ID); clasificar(); });
    clasificar();
  }

  document.addEventListener('DOMContentLoaded', function () { labMapa(); labClasif(); labContar(); labSucesor(); axiomas(); labMedir(); labCero(); labFalta(); labNivel(); labSub(); labDiv(); });
})();

/* ===== AMPLIACIÓN · Aprendizajes 4 (𝕀), 5 (ℝ) y 6 (m.c.m. y M.C.D.) + banco de ejercicios =====
   Usa js/labs/motor-mat.js (window.MX). Ejemplos en localStorage; ejercicios sin guardar. */
(function () {
  'use strict';
  var X = window.MX; if (!X) return;
  var Q = X.Q, M = X.M, MD = X.MD, $ = X.$, el = X.el, R = X.R;

  /* raíz entera exacta con BigInt: ⌊√N⌋ */
  function isqrt(N) { if (N < 2n) return N; var x = BigInt(Math.floor(Math.sqrt(Number(N)))); while (x * x > N) x--; while ((x + 1n) * (x + 1n) <= N) x++; return x; }
  function trunc(n, j) { var s = isqrt(BigInt(n) * 10n ** BigInt(2 * j)).toString(); if (j === 0) return s; s = s.padStart(j + 1, '0'); return s.slice(0, -j) + '.' + s.slice(-j); }

  /* ---------- A4 · intervalos encajados ---------- */
  function labRaiz2() {
    var raiz = $('#lab-raiz2'); if (!raiz) return;
    var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['n', 'Radicando n', 2, 30, 1, 2], ['k', 'Cifras decimales', 0, 5, 1, 3]], function (o) {
      var n = o.n, K = o.k, r = Math.sqrt(n), x0 = 60, W = 560; X.clear(svg);
      svg.setAttribute('viewBox', '0 0 640 ' + (30 + (K + 1) * 44));
      for (var j = 0; j <= K; j++) {
        var lo = +trunc(n, j), st = Math.pow(10, -j), y = 24 + j * 44, a = j === 0 ? Math.floor(r) - 0 : lo, b = a + st;
        el('text', { x: 6, y: y + 5, class: 'mx-tick', text: j === 0 ? 'enteros' : j + (j === 1 ? ' cifra' : ' cifras') }, svg);
        el('line', { x1: x0, x2: x0 + W, y1: y, y2: y, class: 'mx-ax' }, svg);
        for (var t = 0; t <= 10; t++) { var xx = x0 + W * t / 10; el('line', { x1: xx, x2: xx, y1: y - 5, y2: y + 5, stroke: '#334155', 'stroke-width': t % 10 ? 1 : 1.6 }, svg); }
        if (j < K) { var sub = +trunc(n, j + 1), t0 = Math.round((sub - a) / st * 10); el('rect', { x: x0 + W * t0 / 10, y: y - 7, width: W / 10, height: 14, fill: '#BF360C', 'fill-opacity': 0.25, stroke: '#BF360C', class: 'mx-in-ani' }, svg); }
        var px = x0 + W * (r - a) / st; el('circle', { cx: px, cy: y, r: 5, fill: '#BF360C', class: 'mx-in-ani' }, svg);
        el('text', { x: x0, y: y + 20, 'text-anchor': 'middle', class: 'mx-tick', text: X.fmt(a, j) }, svg);
        el('text', { x: x0 + W, y: y + 20, 'text-anchor': 'middle', class: 'mx-tick', text: X.fmt(b, j) }, svg);
      }
      var cuad = Math.round(r) * Math.round(r) === n, aK = trunc(n, K), bK = (+aK + Math.pow(10, -K)).toFixed(K);
      res.innerHTML = cuad ? M('\\sqrt{' + n + '} = ' + Math.round(r)) + ' es <b>exacta</b>: ' + n + ' es cuadrado perfecto, así que la raíz es racional (de hecho natural).'
        : MD(aK + '^2 = ' + X.fmt(aK * aK, 2 * K) + ' \\;<\\; ' + n + ' \\;<\\; ' + bK + '^2 = ' + X.fmt(bK * bK, 2 * K)) + 'Por eso ' + M(aK + ' < \\sqrt{' + n + '} < ' + bK) + '. La sombra coral es el décimo donde cae la raíz en el siguiente nivel; el proceso nunca termina ni se vuelve periódico.';
      Util.tex(res);
    });
  }
  /* ---------- A4 · EJ: ¿√n racional? ---------- */
  function ejIrr() {
    X.ejemplo({
      raiz: '#ej-irr', id: 'MAT1-U1-T01-EJ10', propuesta: { n: '2', d: '4' },
      validar: function (v) { var n = +v.n, d = +v.d; if (!Number.isInteger(n) || n < 1 || n > 100000) return 'Escribe un número natural de 1 a 100 000.'; if (!Number.isInteger(d) || d < 1 || d > 6) return 'Las cifras decimales van de 1 a 6.'; return null; },
      preparar: function (v) { var n = +v.n; return { n: n, d: +v.d, k: Math.floor(Math.sqrt(n)), cuad: Math.pow(Math.round(Math.sqrt(n)), 2) === n }; },
      resumen: function (v) { return MD(v.cuad ? '\\sqrt{' + v.n + '} = ' + X.C('sol', String(Math.round(Math.sqrt(v.n)))) + '\\in\\mathbb{Q}' : '\\sqrt{' + v.n + '} \\approx ' + X.C('sol', trunc(v.n, v.d) + '\\ldots') + '\\in\\mathbb{I}'); },
      pasos: function (v) {
        var n = v.n, k = v.k, P = [];
        P.push(['Cuadrados perfectos', M(k + '^2 = ' + k * k) + (v.cuad ? ' = ' + n : ' < ' + n + ' < ' + M((k + 1) + '^2 = ' + (k + 1) * (k + 1))) + (v.cuad ? '' : ': la raíz está entre ' + k + ' y ' + (k + 1) + '.')]);
        if (v.cuad) { P.push(['Conclusión', '<div class="tarjeta tarjeta--ej">' + n + ' es cuadrado perfecto: ' + M('\\sqrt{' + n + '} = ' + k) + '. Es <b>racional</b> (y natural).</div>']); return P; }
        var f = X.primeFactors(n), c = {}; f.forEach(function (p) { c[p] = (c[p] || 0) + 1; }); var impar = Object.keys(c).filter(function (p) { return c[p] % 2; });
        P.push(['Factorización', M(n + ' = ' + X.pfTex(n)) + '. El primo ' + M(impar[0]) + ' aparece un número <b>impar</b> de veces, así que ' + n + ' no es cuadrado de ningún entero.']);
        P.push(['Propiedad', 'La raíz cuadrada de un natural que no es cuadrado perfecto es <b>irracional</b>: no existe fracción ' + M('\\tfrac{p}{q}') + ' con ' + M('\\left(\\tfrac{p}{q}\\right)^2 = ' + n) + '.']);
        var filas = []; for (var j = 1; j <= v.d; j++) { var a = trunc(n, j), b = (+a + Math.pow(10, -j)).toFixed(j); filas.push([j, M(a + '^2 = ' + X.fmt(a * a, 2 * j)), M(b + '^2 = ' + X.fmt(b * b, 2 * j))]); }
        P.push(['Aproximaciones', 'Cada cifra encierra a la raíz:' + X.htable(['Cifras', 'Por debajo', 'Por encima'], filas)]);
        P.push(['Conclusión', '<div class="tarjeta tarjeta--ej">' + M('\\sqrt{' + n + '} = ' + trunc(n, v.d) + '\\ldots') + ': su decimal no termina ni se repite; es <b>irracional</b>. ' + M(trunc(n, v.d)) + ' es solo una aproximación racional.</div>']);
        return P;
      }
    });
  }

  /* ---------- A5 · EJ: clasificar reales ---------- */
  function cuadradoQ(q) { var a = Math.round(Math.sqrt(q[0])), b = Math.round(Math.sqrt(q[1])); return q[0] >= 0 && a * a === q[0] && b * b === q[1]; }
  function analiza(s) {
    var t = s.trim().replace(/sqrt/gi, '√').replace(/pi/gi, 'π'), v = X.parseNum(t);
    if (v === null) { if (/√\(?-/.test(t)) return { err: '«' + s + '» no es real: no existe raíz cuadrada real de un negativo.' }; return { err: '«' + X.esc(s) + '» no se pudo leer.' }; }
    var irr = /π/.test(t), re = /√\(?(\d*\.?\d+(?:\/\d+)?)\)?/g, m;
    while ((m = re.exec(t))) { var q = Q.parse(m[1]); if (q && !cuadradoQ(q)) irr = true; }
    var q2 = irr ? null : (Q.parse(t) || X.toFrac(v, 10000)), set = irr ? 'I' : q2 && q2[1] === 1 ? (q2[0] >= 1 ? 'N' : 'Z') : 'Q';
    var tx = t.replace(/√\(?(\d*\.?\d+)\)?/g, '\\sqrt{$1}').replace(/π/g, '\\pi ').replace(/(\\sqrt\{[^}]+\}|\\pi )\/(\d+)/g, '\\tfrac{$1}{$2}').replace(/(\d+)\/(\d+)/g, '\\tfrac{$1}{$2}');
    return { s: s.trim(), v: v, set: set, tex: tx, q: q2 };
  }
  var SET = { N: ['ℕ natural', '#1565C0'], Z: ['ℤ entero', '#00838F'], Q: ['ℚ racional', '#2E7D32'], I: ['𝕀 irracional', '#BF360C'] };
  function ejReales() {
    X.ejemplo({
      raiz: '#ej-reales', id: 'MAT1-U1-T01-EJ11', propuesta: { lista: '√2; 7/5; π/2; -1; 1.5' },
      validar: function (v) { var it = v.lista.split(';').map(function (s) { return s.trim(); }).filter(Boolean); if (it.length < 2 || it.length > 8) return 'Escribe entre 2 y 8 números separados por punto y coma.'; for (var i = 0; i < it.length; i++) { var a = analiza(it[i]); if (a.err) return a.err; } return null; },
      preparar: function (v) { var it = v.lista.split(';').map(function (s) { return s.trim(); }).filter(Boolean).map(analiza); return { it: it, ord: it.slice().sort(function (a, b) { return a.v - b.v; }) }; },
      pasos: function (v) {
        return [
          ['Valor decimal', X.htable(['Número', 'Valor', '¿Por qué?'], v.it.map(function (o) { return [M(o.tex), M((o.set === 'I' ? '\\approx ' : '= ') + X.fmt(o.v, 5) + (o.set === 'I' ? '\\ldots' : '')), o.set === 'I' ? 'decimal infinito no periódico' : o.q ? 'es ' + M(Q.tex(o.q)) : 'cociente de enteros']; }))],
          ['Conjunto más pequeño', v.it.map(function (o) { return '<span class="chipx" style="--c:' + SET[o.set][1] + '">' + M(o.tex) + '&nbsp;∈ ' + SET[o.set][0] + '</span>'; }).join(' ') + '<p class="mb-0 mt-1"><small>Todos son <b>reales</b>. El 0 es entero (y natural solo si se usa la convención ℕ = {0, 1, 2, …}).</small></p>'],
          ['Orden en la recta', MD(X.C('sol', v.ord.map(function (o) { return o.tex; }).join(' < ').replace(/</g, '<')))]
        ];
      },
      dibujar: function (v, i, raiz) {
        var svg = $('svg.mx-fig', raiz), vs = v.it.map(function (o) { return o.v; }), lo = Math.min.apply(null, vs), hi = Math.max.apply(null, vs), span = Math.max(hi - lo, 1), st = X.niceStep(span * 1.3);
        var rr = X.recta(svg, { W: 640, H: 190, x0: Math.floor((lo - span * 0.15) / st) * st, x1: Math.ceil((hi + span * 0.15) / st) * st, step: st, lstep: st * 2, y: 95 });
        v.ord.forEach(function (o, k) { var x = rr.sx(o.v), up = k % 2 === 0, far = k % 4 >= 2 ? 24 : 0, c = SET[o.set][1], g = el('g', { class: 'mx-in-ani' }, svg);
          el('line', { x1: x, x2: x, y1: rr.y + (up ? -8 : 8), y2: rr.y + (up ? -26 - far : 30 + far), stroke: c, 'stroke-width': 1.5 }, g);
          el('circle', { cx: x, cy: rr.y, r: 7, fill: c, stroke: '#fff', 'stroke-width': 2 }, g);
          el('text', { x: x, y: rr.y + (up ? -31 - far : 46 + far), 'text-anchor': 'middle', class: 'mx-lbl', fill: c, text: o.s }, g); });
      }
    });
  }

  /* ---------- A6 · EJ: Venn de factores primos + Euclides (de la plantilla) ---------- */
  function ejMcd() {
    X.ejemplo({
      raiz: '#ej-mcd', id: 'MAT1-U1-T01-EJ12', propuesta: { a: '84', b: '120' },
      validar: function (v) { var a = +v.a, b = +v.b; if (!Number.isInteger(a) || !Number.isInteger(b) || a < 2 || b < 2 || a > 9999 || b > 9999) return 'Escribe dos números naturales de 2 a 9999.'; return null; },
      preparar: function (v) {
        var a = +v.a, b = +v.b, fa = X.primeFactors(a), fb = X.primeFactors(b), com = [], ra = fa.slice(), rb = [];
        fb.forEach(function (p) { var k = ra.indexOf(p); if (k >= 0) { com.push(p); ra.splice(k, 1); } else rb.push(p); });
        var e = [], p = Math.max(a, b), q = Math.min(a, b); while (q) { e.push([p, q, Math.floor(p / q), p % q]); var t = p % q; p = q; q = t; }
        return { a: a, b: b, com: com, ra: ra, rb: rb, g: X.gcd(a, b), l: X.lcm(a, b), eu: e };
      },
      resumen: function (v) { return MD('\\text{M.C.D.}(' + v.a + ',' + v.b + ') = ' + X.C('sol', String(v.g)) + '\\qquad \\text{m.c.m.}(' + v.a + ',' + v.b + ') = ' + X.C('sol', String(v.l))); },
      pasos: function (v) {
        return [
          ['Factorización prima', MD(X.C('x', v.a + ' = ' + X.pfTex(v.a)) + '\\qquad ' + X.C('par', v.b + ' = ' + X.pfTex(v.b)))],
          ['M.C.D. (intersección)', 'Factores <b>comunes</b> con su menor exponente: ' + M(X.C('sol', (v.com.join('\\cdot ') || '1') + ' = ' + v.g)) + (v.g === 1 ? ' — los números son <b>primos relativos</b> (coprimos).' : '')],
          ['m.c.m. (unión)', '<b>Todos</b> los factores de la figura con su mayor exponente: ' + M(X.C('sol', v.ra.concat(v.com, v.rb).sort(function (p, q) { return p - q; }).join('\\cdot ') + ' = ' + v.l))],
          ['Comprobación', M('\\text{M.C.D.}\\cdot\\text{m.c.m.} = ' + v.g + '\\cdot ' + v.l + ' = ' + v.g * v.l + ' = ' + v.a + '\\cdot ' + v.b)],
          ['Algoritmo de Euclides', X.htable(['Dividendo', 'Divisor', 'Cociente', 'Residuo'], v.eu.map(function (r, i) { return i === v.eu.length - 1 ? [r[0], { v: r[1], c: 'hl' }, r[2], r[3]] : r; })) + '<small>El último divisor antes del residuo 0 es el M.C.D.: <b>' + v.g + '</b>.</small>'],
          ['Interpretar', '<div class="tarjeta tarjeta--ej">Listones de ' + v.a + ' y ' + v.b + ' cm: trozos de <b>' + v.g + ' cm</b> (M.C.D.), ' + (v.a / v.g + v.b / v.g) + ' trozos en total. Alarmas cada ' + v.a + ' y ' + v.b + ' s: vuelven a coincidir a los <b>' + v.l + ' s</b> (m.c.m.).</div>']
        ];
      },
      dibujar: function (v, i, raiz) {
        var svg = $('svg.mx-fig', raiz); X.clear(svg);
        el('circle', { cx: 250, cy: 128, r: 106, fill: '#1565C0', 'fill-opacity': 0.12, stroke: '#1565C0', 'stroke-width': 3 }, svg);
        el('circle', { cx: 390, cy: 128, r: 106, fill: '#EF6C00', 'fill-opacity': 0.12, stroke: '#EF6C00', 'stroke-width': 3 }, svg);
        el('text', { x: 170, y: 18, 'text-anchor': 'middle', class: 'mx-lbl', fill: '#1565C0', text: 'Factores de ' + v.a }, svg);
        el('text', { x: 470, y: 18, 'text-anchor': 'middle', class: 'mx-lbl', fill: '#EF6C00', text: 'Factores de ' + v.b }, svg);
        function poner(arr, cx, w, col) { var cols = Math.max(1, Math.ceil(Math.sqrt(arr.length))), filas = Math.ceil(arr.length / cols);
          arr.forEach(function (p, k) { var r = Math.floor(k / cols), c = k % cols; el('text', { x: cx + (c - (cols - 1) / 2) * w, y: 134 + (r - (filas - 1) / 2) * 30, 'text-anchor': 'middle', class: 'mx-lbl mx-in-ani', fill: col, style: 'font-size:19px;animation-delay:' + k * 0.07 + 's', text: p }, svg); }); }
        poner(v.ra, 180, 34, '#1565C0'); poner(v.com, 320, 32, '#880E4F'); poner(v.rb, 460, 34, '#EF6C00');
        el('text', { x: 320, y: 255, 'text-anchor': 'middle', class: 'mx-tick', text: 'Centro (comunes) → M.C.D. = ' + v.g + '   ·   Toda la figura → m.c.m. = ' + v.l }, svg);
      }
    });
  }

  /* ---------- Banco de ejercicios del tema 1.1 ---------- */
  var NUMS = [['7', 'N', 'Sirve para contar.'], ['0', 'Z', 'El 0 es entero; es natural solo con la convención ℕ = {0, 1, 2, …}.'], ['-4', 'Z', 'Es un entero negativo.'], ['\\frac{3}{5}', 'Q', 'Es cociente de dos enteros y no es entero.'],
    ['-2.75', 'Q', 'Decimal finito: −2.75 = −11/4.'], ['0.\\overline{3}', 'Q', 'Decimal periódico: 0.333… = 1/3.'], ['\\sqrt{2}', 'I', 'No existe fracción cuyo cuadrado sea 2.'], ['\\pi', 'I', 'Su decimal no termina ni se repite.'],
    ['\\sqrt{9}', 'N', '√9 = 3, que es natural.'], ['-\\frac{\\sqrt{16}}{2}', 'Z', '−√16/2 = −4/2 = −2, entero.'], ['1.010010001\\ldots', 'I', 'Sigue un patrón, pero ningún bloque se repite: no es periódico.'], ['\\frac{22}{7}', 'Q', 'Es racional; solo aproxima a π.']];
  var NOM = { N: 'Naturales (ℕ)', Z: 'Enteros (ℤ)', Q: 'Racionales (ℚ)', I: 'Irracionales (𝕀)' };
  var gens = [
    function () { var x = R.pick(NUMS); return X.opcion('¿Cuál es el conjunto <b>más pequeño</b> (ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ, o bien 𝕀) al que pertenece ' + M(x[0]) + '?', NOM[x[1]], [NOM.N, NOM.Z, NOM.Q, NOM.I], [['Razonamiento', x[2]], ['Respuesta', NOM[x[1]]]]); },
    function () { var n = R.pick([2, 3, 5, 6, 7, 8, 10, 12, 16, 25, 36, 49, 50, 64, 72, 81, 100]), c = Math.pow(Math.round(Math.sqrt(n)), 2) === n;
      return X.opcion('¿' + M('\\sqrt{' + n + '}') + ' es racional o irracional?', c ? 'Racional' : 'Irracional', ['Racional', 'Irracional'], [['Cuadrados perfectos', c ? M(Math.sqrt(n) + '^2 = ' + n) + ': la raíz es exacta.' : M(Math.floor(Math.sqrt(n)) + '^2 < ' + n + ' < ' + (Math.floor(Math.sqrt(n)) + 1) + '^2') + ': no es cuadrado perfecto.'], ['Conclusión', c ? 'Racional (' + M('\\sqrt{' + n + '} = ' + Math.sqrt(n)) + ').' : 'Irracional: ' + M('\\sqrt{' + n + '} \\approx ' + X.fmt(Math.sqrt(n), 5) + '\\ldots')]]); },
    function () { var g = R.pick([2, 3, 4, 5, 6, 8, 12]), a = g * R.pick([2, 3, 5, 7]), b = g * R.pick([3, 4, 5, 7, 9, 11]); if (a === b) b += g; var G = X.gcd(a, b), L = X.lcm(a, b);
      return { enun: 'Calcula el máximo común divisor y el mínimo común múltiplo de ' + a + ' y ' + b + '.', campos: [{ et: 'M.C.D.', v: G }, { et: 'm.c.m.', v: L }],
        resp: [['Factoriza', MD(a + ' = ' + X.pfTex(a) + '\\qquad ' + b + ' = ' + X.pfTex(b))], ['M.C.D.', 'Comunes, menor exponente: ' + M(X.pfTex(G) + ' = ' + G)], ['m.c.m.', 'Todos, mayor exponente: ' + M(X.pfTex(L) + ' = ' + L)], ['Comprobación', M(G + '\\cdot ' + L + ' = ' + a * b + ' = ' + a + '\\cdot ' + b)]] }; },
    function () { if (Math.random() < 0.5) { var t = R.pick([[12, 18, 30], [8, 12, 20], [6, 10, 15], [15, 20, 25], [9, 12, 18]]), L = X.lcm(X.lcm(t[0], t[1]), t[2]);
        return { enun: 'Tres semáforos cambian a verde cada ' + t.join(', ').replace(/, (\d+)$/, ' y $1') + ' segundos. Si acaban de coincidir, ¿dentro de cuántos segundos vuelven a coincidir?', campos: [{ et: 'Segundos', v: L }],
          resp: [['¿m.c.m. o M.C.D.?', 'Se busca el primer tiempo que es <b>múltiplo</b> de los tres: el m.c.m.'], ['Factoriza', MD(t.map(function (x) { return x + ' = ' + X.pfTex(x); }).join(',\\quad '))], ['m.c.m.', M(X.pfTex(L) + ' = ' + L) + ' s']] }; }
      var p = R.pick([[120, 84], [96, 72], [150, 90], [180, 126], [64, 40]]), G = X.gcd(p[0], p[1]);
      return { enun: 'Dos listones de ' + p[0] + ' cm y ' + p[1] + ' cm se cortan en trozos iguales, lo más largos posible, sin que sobre material. ¿Cuánto mide cada trozo y cuántos salen?', campos: [{ et: 'Trozo (cm)', v: G }, { et: 'Trozos', v: (p[0] + p[1]) / G }],
        resp: [['¿m.c.m. o M.C.D.?', 'La longitud debe <b>dividir</b> a ambas medidas y ser la mayor: el M.C.D.'], ['M.C.D.', M(p[0] + ' = ' + X.pfTex(p[0]) + ',\\ ' + p[1] + ' = ' + X.pfTex(p[1]) + '\\Rightarrow ' + G)], ['Trozos', M('\\tfrac{' + p[0] + '}{' + G + '} + \\tfrac{' + p[1] + '}{' + G + '} = ' + (p[0] + p[1]) / G)]] }; },
    function () { var L = R.shuffle([['\\sqrt{2}', Math.SQRT2], ['\\tfrac{7}{5}', 1.4], ['1.42', 1.42], ['\\tfrac{\\pi}{2}', Math.PI / 2]]).slice(0, 3), o = L.slice().sort(function (a, b) { return a[1] - b[1]; }), txt = function (a) { return M(a.map(function (x) { return x[0]; }).join('<')); };
      return X.opcion('Ordena de menor a mayor: ' + L.map(function (x) { return M(x[0]); }).join(', ') + '.', txt(o), [txt([o[2], o[1], o[0]]), txt([o[1], o[0], o[2]]), txt([o[0], o[2], o[1]])], [['Decimales', L.map(function (x) { return M(x[0] + '\\approx ' + X.fmt(x[1], 4)); }).join(', ')], ['Orden', txt(o)]]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labRaiz2, ejIrr, ejReales, ejMcd, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  });
})();
