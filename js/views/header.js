/* VISTA: encabezado compartido (navbar fija + migas). Bloque 1 de la plantilla. */
(function () {
  'use strict';
  var T = jsrender.templates(
    '<a class="skip-link" href="#contenido">Saltar al contenido</a>' +
    '<nav class="navbar navbar-expand-lg navbar-dark" aria-label="Principal">' +
    '<div class="contenedor d-flex flex-wrap align-items-center justify-content-between">' +
    '<a class="navbar-brand" href="{{:base}}index.html">' +
      '<span class="marca-escudos" aria-hidden="true"><span>UNAM</span><span>CCH</span></span>' +
      '<span class="brand-texto">{{>marca}}<small>Programas 2024 · Plantel Oriente</small></span></a>' +
    '<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu-principal" ' +
      'aria-controls="menu-principal" aria-expanded="false" aria-label="Abrir menú"><span class="navbar-toggler-icon"></span></button>' +
    '<div class="collapse navbar-collapse" id="menu-principal"><ul class="navbar-nav ms-auto">' +
      '<li class="nav-item"><a class="nav-link" href="{{:base}}index.html">Inicio</a></li>' +
      '<li class="nav-item dropdown"><a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">Asignaturas</a>' +
      '<ul class="dropdown-menu dropdown-menu-end">' +
      '{{for grupos}}<li><h6 class="dropdown-header">{{>nombre}}</h6></li>' +
        '{{for items}}<li><a class="dropdown-item{{if activo}} activo{{/if}}" href="{{:href}}"{{if activo}} aria-current="page"{{/if}}>{{>nombre}}</a></li>{{/for}}' +
      '{{/for}}</ul></li></ul></div></div></nav>' +
    '{{if migas}}<nav class="migas" aria-label="Ruta de navegación"><div class="contenedor"><ol>' +
      '{{for migas}}<li>{{if href}}<a href="{{:href}}">{{>texto}}</a>{{else}}<span aria-current="page">{{>texto}}</span>{{/if}}</li>{{/for}}' +
    '</ol></div></nav>{{/if}}'
  );

  var AREAS = { MAT: 'Matemáticas', EST: 'Estadística y Probabilidad', CIB: 'Cibernética y Computación' };

  function grupos(cat, base, activa) {
    var out = [], mapa = {};
    cat.asignaturas.forEach(function (a) {
      var k = a.codigo.slice(0, 3);
      if (!mapa[k]) { mapa[k] = { nombre: AREAS[k], items: [] }; out.push(mapa[k]); }
      mapa[k].items.push({ nombre: a.nombre, href: base + 'materias/' + a.carpeta + '/index.html', activo: a.codigo === activa });
    });
    return out;
  }

  window.VistaHeader = {
    render: function (cat, ctx) {
      var base = Modelo.base(), ub = ctx.ubicacion, migas = null, activa = ub.asignatura && ub.asignatura.codigo;
      if (ub.asignatura) {
        var A = ub.asignatura, am = [{ texto: 'Inicio', href: base + 'index.html' }];
        if (ub.unidad) {
          am.push({ texto: A.nombre, href: base + 'materias/' + A.carpeta + '/index.html' });
          am.push({ texto: 'Unidad ' + ub.unidad.numero, href: base + 'materias/' + A.carpeta + '/index.html#u' + ub.unidad.numero });
          am.push({ texto: ub.tema.numeracion + ' ' + ub.tema.titulo });
        } else { am.push({ texto: A.nombre }); }
        migas = am;
      }
      var host = document.getElementById('site-header');
      host.className = 'site-header';
      host.innerHTML = T.render({ base: base, marca: APP.marca, grupos: grupos(cat, base, activa), migas: migas });
    }
  };
})();
