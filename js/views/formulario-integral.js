/* G90: Formulario Integral CCH. Chips por materia (filtran y quedan en la dirección: #mat3, #fisica), buscador en todas
   las materias o en la elegida, abrir o cerrar todo y ajuste de las fórmulas anchas a su recuadro.
   Carga rápida: la página arranca sin dibujar fórmulas; cada acordeón pinta con KaTeX sus data-tx la primera vez que se
   abre (al abrir varios, uno por cuadro de animación). Antes de imprimir se pintan todas. Los acordeones son <details>:
   se abren aunque este archivo no cargue. */
(function () {
  'use strict';
  var raiz = document.querySelector('.fmi'); if (!raiz) return;
  var q = document.getElementById('fmi-q'), bt = document.getElementById('fmi-todo'), res = document.getElementById('fmi-res');
  var chips = [].slice.call(raiz.querySelectorAll('.fmi-chip')), secs = [].slice.call(raiz.querySelectorAll('.fmi-m'));
  var us = [], materia = '', previo = null;
  function norma(t) { return String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }

  secs.forEach(function (s) {
    s._u = [].slice.call(s.querySelectorAll('.fml-u'));
    s._uno = s.getAttribute('data-uno') || 'fórmula'; s._varios = s.getAttribute('data-varios') || 'fórmulas';
    s._u.forEach(function (u) {
      u._s = s; us.push(u);
      u._c = [].slice.call(u.querySelectorAll('.fml-c'));
      u._c.forEach(function (c) {
        c._t = norma(c.querySelector('h3').textContent + ' ' + (c.getAttribute('data-k') || '') + ' ' +
          [].map.call(c.querySelectorAll('.fml-j, .fml-t'), function (j) { return j.textContent; }).join(' '));
      });
    });
  });

  /* KaTeX bajo demanda */
  function pinta(u) {
    if (u._pintado || !window.katex) return;
    u._pintado = true;
    [].forEach.call(u.querySelectorAll('[data-tx]'), function (el) {
      try { katex.render(el.getAttribute('data-tx'), el, { throwOnError: false }); }
      catch (e) { el.textContent = el.getAttribute('data-tx'); }
    });
  }
  var cola = [], enCola = false;
  function encola(u) {
    if (u._pintado) return ajusta(u);
    if (cola.indexOf(u) < 0) cola.push(u);
    if (!enCola) { enCola = true; requestAnimationFrame(paso); }
  }
  function paso() {
    var u = cola.shift();
    if (u) { pinta(u); ajusta(u); }
    if (cola.length) requestAnimationFrame(paso); else enCola = false;
  }

  /* Una fórmula más ancha que su recuadro se reduce hasta 70 %; si aún no cabe, el recuadro se desplaza. */
  function ajusta(u) {
    if (!u.open || !u._pintado) return;
    var cajas = [].slice.call(u.querySelectorAll('.fml-c:not([hidden]) .fml-f'));
    cajas.forEach(function (f) { f.style.fontSize = ''; f.removeAttribute('tabindex'); });
    var m = cajas.map(function (f) {
      var s = getComputedStyle(f), w = f.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight), a = 0;
      [].forEach.call(f.children, function (d) { if (d.tagName !== 'P') a = Math.max(a, d.getBoundingClientRect().width); });
      return [f, w, a, parseFloat(s.fontSize)];
    });
    m.forEach(function (x) { if (x[2] > x[1] && x[1] > 0) x[0].style.fontSize = x[3] * Math.max(0.7, x[1] / x[2] * 0.99) + 'px'; });
    m.forEach(function (x) { if (x[0].scrollWidth > x[0].clientWidth + 1) x[0].tabIndex = 0; });
  }

  function visibles() { return us.filter(function (u) { return !u.hidden && !u._s.hidden; }); }
  function boton() {
    var v = visibles(), todo = v.length > 0 && v.every(function (u) { return u.open; });
    bt.textContent = todo ? 'Cerrar todo' : 'Abrir todo'; bt.disabled = !v.length;
  }
  us.forEach(function (u) {
    u.addEventListener('toggle', function () {
      if (u.open) encola(u);
      boton();
      /* la tipografía de KaTeX llega al pintar el primer acordeón: se vuelve a medir */
      if (u.open && document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ajusta(u); });
    });
  });
  bt.addEventListener('click', function () {
    var v = visibles(), abrir = v.some(function (u) { return !u.open; });
    v.forEach(function (u) { u.open = abrir; }); boton();
  });

  function cuenta(n, s) { return n + ' ' + (n === 1 ? (s ? s._uno : 'resultado') : (s ? s._varios : 'resultados')); }
  function aplica() {
    var p = norma(q.value).split(/\s+/).filter(Boolean), total = 0, nm = 0, porM = {};
    if (p.length && !previo) previo = us.map(function (u) { return u.open; });
    secs.forEach(function (s) {
      var n = 0, fuera = materia && s.id !== materia;
      s._u.forEach(function (u) {
        var k = 0;
        u._c.forEach(function (c) { var si = p.every(function (w) { return c._t.indexOf(w) >= 0; }); c.hidden = !si; if (si) k++; });
        u.hidden = !k; n += k;
        u.querySelector('.fml-u__c').textContent = cuenta(k, s);
        if (!fuera) { if (p.length) u.open = k > 0; else if (previo) u.open = previo[us.indexOf(u)]; }
        if (u.open && !fuera) encola(u);
      });
      porM[s.id] = n;
      s.hidden = fuera || !n;
      if (!fuera) { total += n; if (n) nm++; }
      s.querySelector('.fmi-m__c b').textContent = n;
    });
    chips.forEach(function (c) {
      var id = c.getAttribute('data-m'), n = id ? porM[id] : Object.keys(porM).reduce(function (a, k) { return a + (porM[k] ? 1 : 0); }, 0);
      c.querySelector('.n').textContent = n;
      if (p.length && !n) c.setAttribute('data-vacio', ''); else c.removeAttribute('data-vacio');
    });
    if (!p.length) previo = null;
    res.textContent = !p.length ? '' : total ? cuenta(total) + (materia ? '' : ' en ' + nm + (nm === 1 ? ' materia' : ' materias')) : 'Sin resultados';
    boton();
  }
  function elige(id, desplazar) {
    materia = secs.some(function (s) { return s.id === id; }) ? id : '';
    chips.forEach(function (c) { var on = c.getAttribute('data-m') === materia; c.classList.toggle('on', on); c.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    try { history.replaceState(null, '', materia ? '#' + materia : location.pathname + location.search); } catch (e) { /* file: */ }
    aplica();
    if (desplazar) {
      var dest = materia ? document.getElementById(materia) : raiz;
      var tope = dest.getBoundingClientRect().top;
      if (tope < 0 || materia) dest.scrollIntoView({ behavior: Util.reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }
  chips.forEach(function (c) { c.addEventListener('click', function () { elige(c.getAttribute('data-m'), true); }); });
  var t0; q.addEventListener('input', function () { clearTimeout(t0); t0 = setTimeout(aplica, 120); });
  window.addEventListener('hashchange', function () { elige(location.hash.slice(1), true); });

  var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { visibles().forEach(ajusta); }, 150); });
  window.addEventListener('beforeprint', function () { us.forEach(pinta); });

  function arranca() {
    var h = location.hash.slice(1), u = h && document.getElementById(h);
    /* #est1-u2 abre esa unidad dentro de su materia */
    if (u && u.classList.contains('fml-u')) { elige(u._s.id, false); try { history.replaceState(null, '', '#' + h); } catch (e) { /* file: */ } u.open = true; u.scrollIntoView(); }
    else if (h) elige(h, true); else aplica();
    if (q.value) aplica();
  }
  /* KaTeX llega con defer (antes de DOMContentLoaded): se espera para pintar lo que ya esté abierto */
  if (window.katex) arranca();
  else document.addEventListener('DOMContentLoaded', arranca);
})();

/* Migas «Inicio › Formulario Integral CCH»: el header compartido solo las arma para asignaturas; aquí se agregan
   después de que se pinta (y si se vuelve a pintar al desbloquear). No cambia js/views/header.js. */
(function () {
  'use strict';
  var host = document.getElementById('site-header'), t = document.body.getAttribute('data-miga');
  if (!host || !t || !window.MutationObserver) return;
  function pon() {
    if (!host.querySelector('.navbar') || host.querySelector('.migas')) return;
    var b = document.body.getAttribute('data-base') || '', n = document.createElement('nav');
    n.className = 'migas'; n.setAttribute('aria-label', 'Ruta de navegación');
    n.innerHTML = '<div class="contenedor"><ol><li><a href="' + b + 'index.html">Inicio</a></li><li><span aria-current="page"></span></li></ol></div>';
    n.querySelector('span').textContent = t;
    host.appendChild(n);
    if (window.VistaHeader && VistaHeader.medir) VistaHeader.medir();
  }
  new MutationObserver(pon).observe(host, { childList: true });
  pon();
})();
