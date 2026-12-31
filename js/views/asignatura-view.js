/* VISTA: índice de una asignatura. Unidades con sus temáticas (anclas #u1, #u2…).
   Candado (G69): sin la contraseña de la sesión (APP.abierto, config.js) las temáticas no se pintan; se muestra el candado
   de js/acceso.js, que se carga aquí si la página no lo trae. Al acertar se pintan las unidades y el menú se abre. */
(function () {
  'use strict';
  var T = jsrender.templates(
    '<div class="intro"><h1>{{>nombre}}</h1><p>{{:unidades.length}} unidades · {{:total}} temáticas</p></div>' +
    '{{for unidades}}<section class="materia" data-area="{{:~area}}" id="u{{:numero}}" aria-labelledby="t-u{{:numero}}">' +
      '<div class="materia__head"><h2 id="t-u{{:numero}}">Unidad {{:numero}}. {{>titulo}}</h2><span class="materia__meta">{{>horas}}</span></div>' +
      '<ol class="temas">{{for temas}}<li><a class="tema-link" href="{{:~base}}{{:archivo}}"><span class="tema-link__num">{{:numeracion}}</span>{{>titulo}}</a></li>{{/for}}</ol>' +
    '</section>{{/for}}' +
    '{{if anexos}}<section class="materia" data-area="{{:~area}}" id="anexos" aria-labelledby="t-anexos">' +
      '<div class="materia__head"><h2 id="t-anexos">Anexos</h2><span class="materia__meta">Complementarios · no forman parte del programa</span></div>' +
      '<ol class="temas">{{for anexos}}<li><a class="tema-link" href="{{:~base}}{{:archivo}}"><span class="tema-link__num">{{:numeracion}}</span>{{>titulo}}</a></li>{{/for}}</ol>' +
    '</section>{{/if}}'
  );
  var T_CERRADO = jsrender.templates(
    '<div class="contenedor materias"><div class="intro"><h1>{{>nombre}}</h1><p>Temáticas protegidas</p></div><div id="candado-asig"></div></div>'
  );
  /* ruta de js/acceso.js a partir de la de este archivo (js/views/asignatura-view.js) */
  var yo = document.currentScript && document.currentScript.src;
  var RUTA_ACCESO = yo ? yo.replace(/views\/asignatura-view\.js(\?.*)?$/, 'acceso.js') : '';

  /* el candado usa íconos de Bootstrap Icons (misma versión que la portada); los índices de asignatura no los traen */
  function iconos() {
    if (document.querySelector('link[href*="bootstrap-icons"]')) return;
    var l = document.createElement('link'); l.rel = 'stylesheet';
    l.href = 'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css';
    document.head.appendChild(l);
  }

  function conAcceso(listo, fallo) {
    iconos();
    if (window.Acceso) return listo();
    if (!RUTA_ACCESO) return fallo();
    var s = document.createElement('script');
    s.src = RUTA_ACCESO;
    s.onload = function () { if (window.Acceso) listo(); else fallo(); };
    s.onerror = fallo;
    document.head.appendChild(s);
  }

  function pintar(a, host) {
    var total = a.unidades.reduce(function (n, u) { return n + u.temas.length; }, 0);
    host.innerHTML = '<div class="contenedor materias">' + T.render({ nombre: a.nombre, unidades: a.unidades, total: total, anexos: a.anexos || null },
      { base: Modelo.base(), area: a.codigo.slice(0, 3) }) + '</div>';
    if (location.hash && /^#[\w-]+$/.test(location.hash)) { var el = document.querySelector(location.hash); if (el) el.scrollIntoView(); }
  }

  window.VistaAsignatura = {
    render: function (a) {
      var host = document.getElementById('contenido');
      if (APP.abierto()) return pintar(a, host);
      host.innerHTML = T_CERRADO.render({ nombre: a.nombre });
      var caja = document.getElementById('candado-asig');
      conAcceso(function () {
        Acceso.candado(function () { pintar(a, host); }, {
          host: caja, ocultos: [],
          texto: 'Escribe la contraseña para ver las unidades y temáticas de esta asignatura.'
        });
      }, function () {
        caja.innerHTML = '<p role="alert" class="candado">No se pudo cargar el candado. Vuelve a la <a href="' + Modelo.base() + 'index.html#acceso">página principal</a> para escribir la contraseña.</p>';
      });
    }
  };
})();
