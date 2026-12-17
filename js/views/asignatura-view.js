/* VISTA: índice de una asignatura. Unidades con sus temáticas (anclas #u1, #u2…). */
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
  window.VistaAsignatura = {
    render: function (a) {
      var total = a.unidades.reduce(function (n, u) { return n + u.temas.length; }, 0);
      var host = document.getElementById('contenido');
      host.innerHTML = '<div class="contenedor materias">' + T.render({ nombre: a.nombre, unidades: a.unidades, total: total, anexos: a.anexos || null },
        { base: Modelo.base(), area: a.codigo.slice(0, 3) }) + '</div>';
      if (location.hash) { var el = document.querySelector(location.hash); if (el) el.scrollIntoView(); }
    }
  };
})();
