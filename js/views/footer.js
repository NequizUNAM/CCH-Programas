/* VISTA: pie de página compartido, una sola línea. Bloque 7 (parte institucional). */
(function () {
  'use strict';
  window.VistaFooter = {
    render: function () {
      var host = document.getElementById('site-footer');
      host.className = 'site-footer';
      host.innerHTML = 'ENCCH-UNAM · Plantel Oriente · Programas de Estudio 2024 · ' +
        APP.autor + ' · <strong>' + APP.marca + '</strong>';
    }
  };
})();
