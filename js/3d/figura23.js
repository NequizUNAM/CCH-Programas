/* ==========================================================================
   FIGURA ACOPLADA 2D | 3D · js/3d/figura23.js (verificación 120)
   Regla del autor (2026-12-22): «acopla los diseños 2d por defecto y ajusta a
   que se cambien a 3d». Cada figura se muestra en 2D (SVG) por defecto; el
   interruptor «2D | 3D» la cambia a su modelo 3D (motor propio M3D). Las dos
   vistas comparten los mismos elementos y la misma selección: elegir una parte
   en el SVG, en el modelo o en la lista actualiza las tres y la ficha.
   El modelo 3D se construye la primera vez que se pide (así se mide visible
   y se dibuja nítido) y se pausa al volver a 2D.
   Uso: FIG23.crea(contenedor, { titulo, desc, items:[{id,nombre,color,info}],
        svg: fn|string, escena: fn(esc, M3D, api), vista:{…}, inicial, pie })
   ========================================================================== */
(function () {
  'use strict';
  var N = 0;
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function crea(cont, cfg) {
    var k = ++N, id = cfg.id || ('f23-' + k), items = cfg.items || [], porId = {};
    items.forEach(function (it) { porId[it.id] = it; });
    var fig = document.createElement('figure');
    /* id único en el documento (verificación 129): si ya lo usa otro elemento, como la sección que contiene la figura, se agrega «-fig».
       La clave de la figura en FIL.figs sigue siendo cfg.id. */
    fig.className = 'f23'; fig.id = document.getElementById(id) ? id + '-fig' : id; fig.setAttribute('data-modo', '2d');
    fig.innerHTML =
      '<div class="f23__cab"><h4 class="f23__tit">' + (cfg.titulo || 'Figura') + '</h4>' +
      '<div class="f23__modo" role="group" aria-label="Tipo de vista de la figura">' +
      '<button type="button" data-m="2d" aria-pressed="true">2D</button><button type="button" data-m="3d" aria-pressed="false">3D</button></div></div>' +
      '<div class="f23__cuerpo"><div class="f23__vista"><div class="f23__2d"></div><div class="f23__3d" hidden></div></div>' +
      '<div class="f23__panel">' + (items.length ? '<div class="f23__chips" role="group" aria-label="Partes de la figura">' +
      items.map(function (it) { return '<button type="button" class="f23__chip" data-id="' + esc(it.id) + '" aria-pressed="false" style="--ic:' + esc(it.color || '#64748B') + '"><span class="f23__punto" aria-hidden="true"></span>' + esc(it.nombre) + '</button>'; }).join('') + '</div>' : '') +
      '<div class="f23__info" aria-live="polite">' + (cfg.ayuda || 'Elige una parte en la figura o en la lista para ver su ficha.') + '</div></div></div>' +
      (cfg.pie ? '<figcaption class="f23__pie">' + cfg.pie + '</figcaption>' : '');
    cont.appendChild(fig);

    var c2 = fig.querySelector('.f23__2d'), c3 = fig.querySelector('.f23__3d'), info = fig.querySelector('.f23__info');
    var api = { sel: null, fig: fig, esc: null, items: items, movil: esMovil(), selecciona: function (i, o) { sel(i, o || 'api'); }, modo: function (m) { modo(m); } };
    var svg = null;
    /* 2D adaptativo: en pantallas de menos de 576 px la figura se redibuja con su versión para celular
       (letra más grande, otra disposición) que la función svg(api) arma cuando api.movil es verdadero */
    function esMovil() { var w = fig.clientWidth || window.innerWidth; return w < 576; }
    function pinta2d() {
      c2.innerHTML = typeof cfg.svg === 'function' ? cfg.svg(api) : (cfg.svg || '');
      svg = c2.querySelector('svg');
      if (!svg) return;
      if (!svg.getAttribute('role')) svg.setAttribute('role', 'group');
      if (!svg.getAttribute('aria-label')) svg.setAttribute('aria-label', cfg.desc || cfg.titulo || 'Figura');
      [].forEach.call(svg.querySelectorAll('[data-id]'), function (g) {
        var it = porId[g.getAttribute('data-id')]; if (!it) return;
        g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', it.nombre);
        g.classList.add('f23-p');
      });
      if (api.sel != null) { svg.classList.add('f23-hay'); [].forEach.call(svg.querySelectorAll('[data-id]'), function (g) { g.classList.toggle('f23-on', g.getAttribute('data-id') === api.sel); }); }
    }
    pinta2d();
    /* para laboratorios que cambian la figura (p. ej., otra proporción): vuelve a dibujar la 2D conservando la selección */
    api.redibuja2d = pinta2d;
    c2.addEventListener('click', function (e) { var g = e.target.closest && e.target.closest('[data-id]'); if (g && porId[g.getAttribute('data-id')]) sel(g.getAttribute('data-id'), '2d'); });
    c2.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var g = e.target.closest && e.target.closest('[data-id]'); if (!g) return; e.preventDefault(); sel(g.getAttribute('data-id'), '2d');
    });
    if (window.ResizeObserver) new ResizeObserver(function () { var m = esMovil(); if (m !== api.movil && fig.clientWidth) { api.movil = m; pinta2d(); } }).observe(fig);
    if (cfg.alMontar2d) cfg.alMontar2d(c2, api);
    fig.addEventListener('click', function (e) {
      var ch = e.target.closest('.f23__chip'); if (ch && fig.contains(ch)) sel(ch.getAttribute('data-id'), 'lista');
      var b = e.target.closest('.f23__modo button'); if (b && fig.contains(b)) modo(b.getAttribute('data-m'));
    });

    function sel(i, origen) {
      if (i != null && !porId[i]) i = null;
      api.sel = i;
      [].forEach.call(fig.querySelectorAll('.f23__chip'), function (ch) { ch.setAttribute('aria-pressed', ch.getAttribute('data-id') === i ? 'true' : 'false'); });
      if (svg) {
        svg.classList.toggle('f23-hay', i != null);
        [].forEach.call(svg.querySelectorAll('[data-id]'), function (g) { g.classList.toggle('f23-on', g.getAttribute('data-id') === i); });
      }
      if (api.esc && origen !== '3d') api.esc.selecciona(i, true);
      var it = porId[i];
      info.innerHTML = it ? '<h5 class="f23__info-t" style="--ic:' + esc(it.color || '#64748B') + '"><span class="f23__punto" aria-hidden="true"></span>' + esc(it.nombre) + '</h5>' + (it.info || '') : (cfg.ayuda || 'Elige una parte en la figura o en la lista para ver su ficha.');
      if (api.esc && api.esc.anuncia && origen === '3d') api.esc.anuncia(it ? 'Seleccionado: ' + it.nombre : 'Sin selección');
      if (cfg.alSeleccionar) cfg.alSeleccionar(i, api, origen);
      if (window.Util && Util.tex && it) try { Util.tex(info); } catch (x) { /* sin KaTeX */ }
    }
    function modo(m) {
      if (m !== '2d' && m !== '3d') return;
      fig.setAttribute('data-modo', m);
      [].forEach.call(fig.querySelectorAll('.f23__modo button'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-m') === m ? 'true' : 'false'); });
      c2.hidden = m !== '2d'; c3.hidden = m !== '3d';
      if (m === '3d') {
        if (!api.esc && window.M3D && cfg.escena) {
          var v = cfg.vista || {};
          var o = {}; Object.keys(v).forEach(function (q) { o[q] = v[q]; });
          /* en celular la cámara puede acercarse más (vista.distMovil) para que el modelo llene el lienzo;
             también puede mirar más desde arriba (vista.pitchMovil) o a otro punto (vista.objetivoMovil) */
          if (api.movil) {
            if (v.distMovil) o.dist = v.distMovil;
            if (v.pitchMovil != null) o.pitch = v.pitchMovil;
            if (v.objetivoMovil) o.objetivo = v.objetivoMovil;
          }
          o.desc = cfg.desc3d || cfg.desc || cfg.titulo; o.pantallaDe = fig;
          o.alSeleccionar = function (i) { sel(i, '3d'); };
          api.esc = M3D.visor(c3, o);
          if (api.esc) { cfg.escena(api.esc, M3D, api); api.esc.selecciona(api.sel, true); }
          else c3.innerHTML = '<p class="m3d__sin">No se pudo crear la vista 3D en este navegador; la vista 2D muestra lo mismo.</p>';
        } else if (api.esc) { api.esc.visible = true; api.esc.medir(); api.esc.pide(); }
      } else if (api.esc) api.esc.visible = false;
      if (cfg.alCambiarModo) cfg.alCambiarModo(m, api);
    }
    if (cfg.inicial) sel(cfg.inicial, 'api');
    if (cfg.modo === '3d') modo('3d');
    return api;
  }
  window.FIG23 = { crea: crea };
})();
