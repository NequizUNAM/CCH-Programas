/* Anexo de formulario (G39; en Filosofía, de conceptos): buscador, abrir o cerrar todo y ajuste de las fórmulas anchas al recuadro.
   Los acordeones son <details>: funcionan aunque este archivo no cargue. */
(function () {
  'use strict';
  var raiz = document.querySelector('.fml'); if (!raiz) return;
  var q = document.getElementById('fml-q'), bt = document.getElementById('fml-todo'), res = document.getElementById('fml-res');
  var us = [].slice.call(raiz.querySelectorAll('.fml-u')), previo = null;
  function norma(t) { return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  us.forEach(function (u) {
    u._c = [].slice.call(u.querySelectorAll('.fml-c'));
    u._c.forEach(function (c) { c._t = norma(c.querySelector('h2').textContent + ' ' + (c.getAttribute('data-k') || '') + ' ' + [].map.call(c.querySelectorAll('.fml-j, .fml-t'), function (j) { return j.textContent; }).join(' ')); });
  });
  var uno = raiz.getAttribute('data-uno') || 'fórmula', varios = raiz.getAttribute('data-varios') || 'fórmulas';
  function cuenta(n) { return n + ' ' + (n === 1 ? uno : varios); }

  /* Una fórmula más ancha que su recuadro se reduce hasta 70 %; si aún no cabe, el recuadro se desplaza. */
  function ajusta(u) {
    if (!u.open) return;
    var cajas = [].slice.call(u.querySelectorAll('.fml-c:not([hidden]) .fml-f'));
    cajas.forEach(function (f) { f.style.fontSize = ''; f.removeAttribute('tabindex'); });
    var m = cajas.map(function (f) {
      var s = getComputedStyle(f), w = f.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight), a = 0;
      [].forEach.call(f.children, function (d) { a = Math.max(a, d.getBoundingClientRect().width); });
      return [f, w, a, parseFloat(s.fontSize)];
    });
    m.forEach(function (x) { if (x[2] > x[1] && x[1] > 0) x[0].style.fontSize = x[3] * Math.max(0.7, x[1] / x[2] * 0.99) + 'px'; });
    m.forEach(function (x) { if (x[0].scrollWidth > x[0].clientWidth + 1) x[0].tabIndex = 0; });
  }
  function visibles() { return us.filter(function (u) { return !u.hidden; }); }
  function boton() {
    var v = visibles(), todo = v.length > 0 && v.every(function (u) { return u.open; });
    bt.textContent = todo ? 'Cerrar todo' : 'Abrir todo'; bt.disabled = !v.length;
  }
  us.forEach(function (u) { u.addEventListener('toggle', function () {
    ajusta(u); boton();
    /* la tipografía de KaTeX se descarga al abrir la primera unidad: se vuelve a medir cuando llega */
    if (u.open && document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ajusta(u); });
  }); });
  bt.addEventListener('click', function () {
    var abrir = visibles().some(function (u) { return !u.open; });
    visibles().forEach(function (u) { u.open = abrir; }); boton();
  });
  function busca() {
    var p = norma(q.value).split(/\s+/).filter(Boolean), total = 0;
    if (p.length && !previo) previo = us.map(function (u) { return u.open; });
    us.forEach(function (u, i) {
      var n = 0;
      u._c.forEach(function (c) { var si = p.every(function (w) { return c._t.indexOf(w) >= 0; }); c.hidden = !si; if (si) n++; });
      u.hidden = !n; total += n;
      u.querySelector('.fml-u__c').textContent = cuenta(n);
      if (p.length) u.open = n > 0; else if (previo) u.open = previo[i];
      ajusta(u);
    });
    if (!p.length) previo = null;
    res.textContent = !p.length ? '' : total ? cuenta(total) : 'Sin resultados';
    boton();
  }
  q.addEventListener('input', busca);
  var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { us.forEach(ajusta); }, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { us.forEach(ajusta); });
  if (q.value) busca();
  boton();
})();
