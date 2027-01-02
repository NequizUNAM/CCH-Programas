/* VISTA: página principal (estilo Aula con colores UNAM).
   Hero con buscador y cifras, chips por área y una tarjeta de ancho completo por asignatura con sus unidades en fila.
   La búsqueda revisa asignatura, unidades y temáticas (sin importar acentos). */
(function () {
  'use strict';
  var AREAS = [
    { id: 'MAT', nombre: 'Matemáticas', icono: 'bi-calculator' },
    { id: 'EST', nombre: 'Estadística y Probabilidad', icono: 'bi-bar-chart-line' },
    { id: 'CIB', nombre: 'Cibernética y Computación', icono: 'bi-cpu' },
    { id: 'FIL', nombre: 'Filosofía', icono: 'bi-lightbulb' },
    { id: 'TSF', nombre: 'Temas Selectos de Filosofía', icono: 'bi-bank2' }
  ];
  var ICONO = { MAT: 'bi-calculator', EST: 'bi-bar-chart-line', CIB: 'bi-cpu', FIL: 'bi-lightbulb', TSF: 'bi-bank2' };

  var T_MATERIA = jsrender.templates(
    '<section class="materia rv" data-area="{{:area}}" style="animation-delay:{{:retraso}}ms" aria-labelledby="h-{{:carpeta}}">' +
      '<div class="materia__head">' +
        '<span class="materia__ico" aria-hidden="true"><i class="bi {{:icono}}"></i></span>' +
        '<div class="materia__tit"><h3 id="h-{{:carpeta}}"><a href="{{:href}}">{{:nombreHL}}</a></h3>' +
        '<span class="materia__meta">{{:unidades.length}} unidades · {{:totalTemas}} temáticas</span></div>' +
        '<a class="materia__ir" href="{{:href}}" aria-label="Abrir el índice de {{>nombre}}"><span>Índice</span><i class="bi bi-chevron-right" aria-hidden="true"></i></a>' +
      '</div>' +
      '<ul class="unidades" style="--n:{{:unidades.length}}">' +
      '{{for unidades}}<li><a class="unidad{{if coincide}} unidad--coincide{{/if}}" href="{{:href}}">' +
        '<span class="unidad__num">Unidad {{:numero}}</span>' +
        '<span class="unidad__titulo">{{:tituloHL}}</span>' +
        '<span class="unidad__meta"><i class="bi bi-clock" aria-hidden="true"></i> {{>horas}} · {{:temas.length}} temáticas</span></a></li>{{/for}}' +
      '</ul>' +
      '{{if temasCoinciden.length}}<div class="coinciden"><p class="coinciden__t"><i class="bi bi-search" aria-hidden="true"></i> Temáticas que coinciden ({{:temasCoinciden.length}})</p><ul>' +
        '{{for temasCoinciden}}<li><a class="row-link" href="{{:href}}"><span class="row-link__num">{{>numeracion}}</span><span class="row-link__tx">{{:tituloHL}}</span><i class="bi bi-chevron-right" aria-hidden="true"></i></a></li>{{/for}}' +
      '</ul></div>{{/if}}' +
    '</section>'
  );

  var norm = function (s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };
  var esc = Util.esc;
  var estado = { q: '', area: 'todo' };

  /* Resalta la búsqueda sin depender de acentos */
  function hl(txt) {
    var q = norm(estado.q.trim()); if (!q) return esc(txt);
    var i = norm(txt).indexOf(q); if (i < 0) return esc(txt);
    return esc(txt.slice(0, i)) + '<mark>' + esc(txt.slice(i, i + q.length)) + '</mark>' + esc(txt.slice(i + q.length));
  }
  function tiene(txt) { var q = norm(estado.q.trim()); return !q || norm(txt).indexOf(q) >= 0; }

  function modelo(cat) {
    var base = Modelo.base();
    return cat.asignaturas.map(function (a) {
      var href = base + 'materias/' + a.carpeta + '/index.html';
      return {
        a: a, area: a.codigo.slice(0, 3), carpeta: a.carpeta, nombre: a.nombre, href: href, icono: ICONO[a.codigo.slice(0, 3)],
        totalTemas: a.unidades.reduce(function (n, u) { return n + u.temas.length; }, 0)
      };
    });
  }

  function vista(m, k) {
    var q = estado.q.trim(), todaLaMateria = !q || tiene(m.nombre), temasCoinciden = [];
    var unidades = m.a.unidades.map(function (u) {
      var ts = q ? u.temas.filter(function (t) { return tiene(t.numeracion + ' ' + t.titulo); }) : [];
      ts.forEach(function (t) { temasCoinciden.push({ numeracion: t.numeracion, tituloHL: hl(t.titulo), href: Modelo.base() + t.archivo }); });
      return { numero: u.numero, tituloHL: hl(u.titulo), horas: u.horas, temas: u.temas, href: m.href + '#u' + u.numero,
        coincide: !!q && (tiene(u.titulo) || ts.length > 0) };
    });
    var hay = todaLaMateria || temasCoinciden.length || unidades.some(function (u) { return u.coincide; });
    if (!hay) return null;
    return { area: m.area, carpeta: m.carpeta, nombre: m.nombre, nombreHL: hl(m.nombre), href: m.href, icono: m.icono,
      totalTemas: m.totalTemas, unidades: unidades, temasCoinciden: temasCoinciden.slice(0, 12), retraso: k * 60 };
  }

  function pintar(lista) {
    var host = document.getElementById('lista-materias'), html = '', k = 0;
    AREAS.forEach(function (ar) {
      if (estado.area !== 'todo' && estado.area !== ar.id) return;
      var ms = lista.filter(function (m) { return m.area === ar.id; }).map(function (m) { return vista(m, k++); }).filter(Boolean);
      if (!ms.length) return;
      var nu = ms.reduce(function (n, m) { return n + m.unidades.length; }, 0);
      html += '<div class="sec-h" data-area="' + ar.id + '"><span class="sec-h__badge" aria-hidden="true"><i class="bi ' + ar.icono + '"></i></span>' +
        '<div><h2>' + esc(ar.nombre) + '</h2><p>' + ms.length + (ms.length === 1 ? ' asignatura' : ' asignaturas') + ' · ' + nu + ' unidades</p></div></div>' +
        '<div class="materias">' + T_MATERIA.render(ms) + '</div>';
    });
    /* G90: anexo general con las fórmulas de todas las materias; se ve con «Todo» o si la búsqueda lo nombra.
       Usa las clases de la tarjeta de asignatura (sin CSS nuevo) con los colores del sitio: azul UNAM y oro. */
    var qi = norm(estado.q.trim());
    if (estado.area === 'todo' && (!qi || 'formulario integral formulas conceptos todas las materias fisica quimica'.indexOf(qi) >= 0)) {
      var hi = Modelo.base() + 'anexos/formulario-integral.html';
      html += '<div class="sec-h" style="--gc:var(--unam-azul)"><span class="sec-h__badge" aria-hidden="true"><i class="bi bi-journal-text"></i></span>' +
        '<div><h2>Anexo general</h2><p>Para todas las materias</p></div></div>' +
        '<div class="materias"><section class="materia rv" style="--gc:var(--oro);--gp:var(--pastel-crema)" aria-labelledby="h-integral"><div class="materia__head">' +
        '<span class="materia__ico" aria-hidden="true" style="color:var(--unam-azul)"><i class="bi bi-journal-text"></i></span>' +
        '<div class="materia__tit"><h3 id="h-integral"><a href="' + hi + '">Formulario Integral CCH</a></h3>' +
        '<span class="materia__meta">Fórmulas y conceptos de todas las materias, más Física y Química, con buscador por materia</span></div>' +
        '<a class="materia__ir" style="color:var(--unam-azul)" href="' + hi + '" aria-label="Abrir el Formulario Integral CCH"><span>Abrir</span><i class="bi bi-chevron-right" aria-hidden="true"></i></a>' +
        '</div></section></div>';
    }
    if (!html) html = '<div class="vacio rv"><i class="bi bi-search" aria-hidden="true"></i><h2>Sin resultados</h2><p>No hay asignaturas, unidades ni temáticas que coincidan con «' + esc(estado.q) + '».</p></div>';
    host.innerHTML = html;
  }

  function herramientas(cat, lista) {
    var nU = 0, nT = 0, cuenta = {};
    lista.forEach(function (m) { nU += m.a.unidades.length; nT += m.totalTemas; cuenta[m.area] = (cuenta[m.area] || 0) + 1; });
    document.getElementById('inicio-stats').innerHTML =
      '<span class="st"><b>' + lista.length + '</b>asignaturas</span><span class="st"><b>' + nU + '</b>unidades</span><span class="st"><b>' + nT + '</b>temáticas</span>';
    var chips = document.getElementById('chips');
    chips.innerHTML = '<div class="contenedor"><div class="chips__scroller" role="toolbar" aria-label="Filtrar por área">' +
      '<button type="button" class="chip on" data-area="todo" aria-pressed="true"><i class="bi bi-grid-fill" aria-hidden="true"></i>Todo<span class="n">' + lista.length + '</span></button>' +
      AREAS.map(function (ar) {
        return '<button type="button" class="chip" data-area="' + ar.id + '" aria-pressed="false"><i class="bi ' + ar.icono + '" aria-hidden="true"></i>' + esc(ar.nombre) + '<span class="n">' + (cuenta[ar.id] || 0) + '</span></button>';
      }).join('') + '</div></div>';
    chips.querySelectorAll('.chip').forEach(function (c) {
      c.addEventListener('click', function () {
        estado.area = c.dataset.area;
        chips.querySelectorAll('.chip').forEach(function (x) { x.classList.toggle('on', x === c); x.setAttribute('aria-pressed', x === c ? 'true' : 'false'); });
        pintar(lista);
        var cont = document.getElementById('lista-materias');
        if (cont.getBoundingClientRect().top < 0) cont.scrollIntoView({ behavior: Util.reduceMotion ? 'auto' : 'smooth', block: 'start' });
      });
    });
    var q = document.getElementById('q'), borrar = document.getElementById('q-borrar');
    q.addEventListener('input', function () { estado.q = q.value; borrar.hidden = !q.value; pintar(lista); });
    borrar.addEventListener('click', function () { q.value = ''; estado.q = ''; borrar.hidden = true; pintar(lista); q.focus(); });
  }

  window.VistaIndex = {
    render: function (cat) {
      var lista = modelo(cat), mostrar = function () { herramientas(cat, lista); pintar(lista); };
      /* candado (js/acceso.js): las cifras del hero se ven; asignaturas, chips y buscador esperan la contraseña */
      if (window.Acceso && !APP.abierto()) {
        document.getElementById('inicio-stats').innerHTML = '';
        return Acceso.candado(mostrar);
      }
      mostrar();
    }
  };
})();
