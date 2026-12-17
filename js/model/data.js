/* MODELO: acceso a datos (JSON). Todo lo demás consume solo este objeto. */
(function () {
  'use strict';
  var cache = {};

  function base() { return document.body.dataset.base || './'; }

  function cargar(ruta) {
    if (!cache[ruta]) {
      cache[ruta] = fetch(base() + ruta).then(function (r) {
        if (!r.ok) throw new Error('No se pudo cargar ' + ruta + ' (' + r.status + ')');
        return r.json();
      });
    }
    return cache[ruta];
  }

  window.Modelo = {
    base: base,
    catalogo: function () { return cargar(window.APP.datos.catalogo); },
    /* Datos completos (cartas literales) de una asignatura: data/asignaturas/<carpeta>.json */
    asignatura: function (carpeta) { return cargar('data/asignaturas/' + carpeta + '.json'); },
    /* Busca por código interno: MAT3 | MAT3-U2 | MAT3-U2-T04 */
    ubicar: function (cat, codigo) {
      var p = (codigo || '').split('-'), a = null, u = null, t = null, i, j, k;
      for (i = 0; i < cat.asignaturas.length; i++) if (cat.asignaturas[i].codigo === p[0]) a = cat.asignaturas[i];
      if (a && p[1]) for (j = 0; j < a.unidades.length; j++) if (a.unidades[j].codigo === p[0] + '-' + p[1]) u = a.unidades[j];
      if (u && p[2]) for (k = 0; k < u.temas.length; k++) if (u.temas[k].codigo === codigo) t = u.temas[k];
      /* anexo editorial (fuera del programa): CIB1-AX01 */
      var x = null;
      if (a && !u && a.anexos) for (k = 0; k < a.anexos.length; k++) if (a.anexos[k].codigo === codigo) x = a.anexos[k];
      return { asignatura: a, unidad: u, tema: t, anexo: x };
    }
  };
})();
