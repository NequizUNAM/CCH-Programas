/* LABORATORIOS · MAT1-U1-T01 (1.1 Significado de los números) · Aprendizaje 1: números naturales.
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

  document.addEventListener('DOMContentLoaded', function () { labContar(); labSucesor(); axiomas(); labMedir(); labCero(); labFalta(); labNivel(); });
})();
