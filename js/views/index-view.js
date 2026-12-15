/* VISTA: página principal. Una tarjeta por asignatura con sus unidades en fila. */
(function () {
  'use strict';
  var T = jsrender.templates(
    '{{for asignaturas}}' +
    '<section class="materia" data-area="{{:area}}" aria-labelledby="h-{{:carpeta}}">' +
      '<div class="materia__head"><h2 id="h-{{:carpeta}}"><a href="{{:href}}">{{>nombre}}</a></h2>' +
      '<span class="materia__meta">{{:unidades.length}} unidades · {{:totalTemas}} temáticas</span></div>' +
      '<ul class="unidades" style="--n:{{:unidades.length}}">' +
      '{{for unidades}}<li><a class="unidad" href="{{:href}}">' +
        '<span class="unidad__num">Unidad {{:numero}}</span>' +
        '<span class="unidad__titulo">{{>titulo}}</span>' +
        '<span class="unidad__meta">{{>horas}} · {{:temas.length}} temáticas</span></a></li>{{/for}}' +
      '</ul></section>' +
    '{{/for}}'
  );

  window.VistaIndex = {
    render: function (cat) {
      var base = Modelo.base();
      var datos = cat.asignaturas.map(function (a) {
        var href = base + 'materias/' + a.carpeta + '/index.html';
        return {
          carpeta: a.carpeta, nombre: a.nombre, area: a.codigo.slice(0, 3), href: href,
          totalTemas: a.unidades.reduce(function (n, u) { return n + u.temas.length; }, 0),
          unidades: a.unidades.map(function (u) {
            return { numero: u.numero, titulo: u.titulo, horas: u.horas, temas: u.temas, href: href + '#u' + u.numero };
          })
        };
      });
      document.getElementById('lista-materias').innerHTML = T.render({ asignaturas: datos });
    }
  };
})();
