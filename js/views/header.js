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
      '<li class="nav-item dropdown"><a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">' +
        '{{if bloqueado}}<i class="bi bi-lock-fill me-1" aria-hidden="true"></i>{{/if}}Asignaturas{{if bloqueado}}<span class="visually-hidden"> (protegido)</span>{{/if}}</a>' +
      '<ul class="dropdown-menu dropdown-menu-end">' +
      '{{if bloqueado}}' +
        '<li><span class="dropdown-item-text small text-muted"><i class="bi bi-shield-lock me-1" aria-hidden="true"></i>Menú protegido con contraseña</span></li>' +
        '<li><a class="dropdown-item" href="{{:base}}index.html#acceso"><i class="bi bi-key me-1" aria-hidden="true"></i>Escribir la contraseña</a></li>' +
      '{{else}}' +
        '{{for grupos}}<li><h6 class="dropdown-header">{{>nombre}}</h6></li>' +
          '{{for items}}<li><a class="dropdown-item{{if activo}} activo{{/if}}" href="{{:href}}"{{if activo}} aria-current="page"{{/if}}>{{>nombre}}</a></li>{{/for}}' +
        '{{/for}}' +
        '{{if candado}}<li><hr class="dropdown-divider"></li><li><button type="button" class="dropdown-item small" data-accion="bloquear"><i class="bi bi-lock me-1" aria-hidden="true"></i>Bloquear de nuevo</button></li>{{/if}}' +
      '{{/if}}</ul></li></ul></div></div></nav>' +
    '{{if migas}}<nav class="migas" aria-label="Ruta de navegación"><div class="contenedor"><ol>' +
      '{{for migas}}<li>{{if href}}<a href="{{:href}}">{{>texto}}</a>{{else}}<span aria-current="page">{{>texto}}</span>{{/if}}</li>{{/for}}' +
    '</ol></div></nav>{{/if}}'
  );

  var AREAS = { MAT: 'Matemáticas', EST: 'Estadística y Probabilidad', CIB: 'Cibernética y Computación', FIL: 'Filosofía', TSF: 'Temas Selectos de Filosofía' };

  function grupos(cat, base, activa) {
    var out = [], mapa = {};
    cat.asignaturas.forEach(function (a) {
      var k = a.codigo.slice(0, 3);
      if (!mapa[k]) { mapa[k] = { nombre: AREAS[k], items: [] }; out.push(mapa[k]); }
      mapa[k].items.push({ nombre: a.nombre, href: base + 'materias/' + a.carpeta + '/index.html', activo: a.codigo === activa });
    });
    return out;
  }

  var ultimo = null;
  /* al desbloquear desde el índice se vuelve a pintar el menú con las asignaturas */
  document.addEventListener('acceso:abierto', function () { if (ultimo) VistaHeader.render(ultimo[0], ultimo[1]); });

  window.VistaHeader = {
    render: function (cat, ctx) {
      ultimo = [cat, ctx];
      var base = Modelo.base(), ub = ctx.ubicacion, migas = null, activa = ub.asignatura && ub.asignatura.codigo;
      if (ub.asignatura) {
        var A = ub.asignatura, am = [{ texto: 'Inicio', href: base + 'index.html' }];
        if (ub.unidad) {
          am.push({ texto: A.nombre, href: base + 'materias/' + A.carpeta + '/index.html' });
          am.push({ texto: 'Unidad ' + ub.unidad.numero, href: base + 'materias/' + A.carpeta + '/index.html#u' + ub.unidad.numero });
          am.push({ texto: ub.tema.numeracion + ' ' + ub.tema.titulo });
        } else if (ub.anexo) {
          am.push({ texto: A.nombre, href: base + 'materias/' + A.carpeta + '/index.html' });
          am.push({ texto: 'Anexos', href: base + 'materias/' + A.carpeta + '/index.html#anexos' });
          am.push({ texto: ub.anexo.numeracion + ' ' + ub.anexo.titulo });
        } else { am.push({ texto: A.nombre }); }
        migas = am;
      }
      var host = document.getElementById('site-header');
      host.className = 'site-header';
      var bloqueado = !APP.abierto();
      host.innerHTML = T.render({ base: base, marca: APP.marca, grupos: bloqueado ? [] : grupos(cat, base, activa), migas: migas, bloqueado: bloqueado, candado: !!APP.accesoMd5 });
      var bq = host.querySelector('[data-accion="bloquear"]');
      if (bq) bq.addEventListener('click', function () { APP.cerrar(); location.href = base + 'index.html'; });
    }
  };
})();
