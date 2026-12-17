/* CONTROLADOR: arranque común. Lee data-codigo del <body> y compone header, footer y la vista que toque. */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    var cuerpo = document.body, codigo = cuerpo.dataset.codigo || '';
    VistaFooter.render();
    Util.tex(document);
    Modelo.catalogo().then(function (cat) {
      var ub = Modelo.ubicar(cat, codigo);
      VistaHeader.render(cat, { ubicacion: ub });
      if (cuerpo.dataset.pagina === 'index') return VistaIndex.render(cat);
      if (ub.anexo && window.VistaTema) {
        VistaTema.estructura();
        return document.dispatchEvent(new CustomEvent('tema:listo', { detail: { anexo: ub.anexo } }));
      }
      if (ub.asignatura && !ub.unidad && window.VistaAsignatura) return VistaAsignatura.render(ub.asignatura);
      if (ub.tema && window.VistaTema) {
        return Modelo.asignatura(ub.asignatura.carpeta).then(function (asig) {
          var r = VistaTema.render(asig, codigo); VistaTema.estructura();
          document.dispatchEvent(new CustomEvent('tema:listo', { detail: r }));
        });
      }
    }).catch(function (e) {
      console.error(e);
      var m = document.getElementById('contenido');
      if (m) m.insertAdjacentHTML('afterbegin', '<p role="alert" class="contenedor">No se pudieron cargar los datos. Abre el sitio desde un servidor (GitHub Pages o <code>python -m http.server</code>).</p>');
    });
  });
})();
