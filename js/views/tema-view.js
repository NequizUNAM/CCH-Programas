/* VISTA: datos literales de una temática (bloque 2). Rellena desde el JSON de la asignatura:
   [data-unidad-titulo], [data-tema-titulo], [data-aprendizaje="n"] y el modal de la carta descriptiva. */
(function () {
  'use strict';
  var MODAL = jsrender.templates(
    '<div class="modal fade" id="modal-carta" tabindex="-1" aria-labelledby="modal-carta-t" aria-hidden="true">' +
    '<div class="modal-dialog modal-lg modal-dialog-scrollable"><div class="modal-content">' +
    '<div class="modal-header"><h2 class="modal-title fs-5" id="modal-carta-t">Carta descriptiva · Unidad {{:u.numero}}. {{>u.titulo}}</h2>' +
    '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button></div>' +
    '<div class="modal-body carta">' +
      '<p class="carta__meta">{{>asig}} · {{>u.horas}}</p>' +
      '<h3>Propósito</h3><p class="literal">{{>u.proposito}}</p>' +
      '<h3>Aprendizajes</h3><p class="literal">{{>u.introAprendizajes}}</p><ol class="literal">{{for t.aprendizajes}}<li value="{{:numero}}">{{>texto}}</li>{{/for}}</ol>' +
      '<h3>Temática</h3><p class="literal">{{>t.tematicaLiteral}}</p>' +
      '{{if t.estrategiasSugeridas}}<h3>Estrategias sugeridas</h3><p class="literal">{{>t.estrategiasSugeridas}}</p>{{/if}}' +
      '<p class="carta__fuente">Texto literal del Programa de Estudio 2024, Primera edición, julio de 2024.</p>' +
    '</div></div></div></div>'
  );
  window.VistaTema = {
    render: function (asig, codigo) {
      var u = null, t = null;
      asig.unidades.forEach(function (x) { x.temas.forEach(function (y) { if (y.codigo === codigo) { u = x; t = y; } }); });
      if (!t) return null;
      var set = function (sel, txt) { document.querySelectorAll(sel).forEach(function (el) { el.textContent = txt; }); };
      set('[data-unidad-titulo]', 'Unidad ' + u.numero + '. ' + u.titulo);
      set('[data-unidad-horas]', u.horas);
      set('[data-tema-titulo]', t.numeracion + ' ' + t.titulo);
      document.querySelectorAll('[data-aprendizaje]').forEach(function (el) {
        var n = +el.getAttribute('data-aprendizaje'), a = t.aprendizajes.filter(function (x) { return x.numero === n; })[0];
        if (a) el.innerHTML = '<span class="aprendizaje__num">Aprendizaje ' + a.numero + '</span> ' + Util.esc(a.texto);
      });
      document.body.insertAdjacentHTML('beforeend', MODAL.render({ asig: asig.nombre, u: u, t: t }));
      return { unidad: u, tema: t };
    },
    /* Bloque 7: lección anterior / siguiente dentro de la asignatura (desde catalogo.json). */
    nav: function (ub) {
      var host = document.getElementById('nav-tema'); if (!host) return;
      var lista = [], base = Modelo.base(), A = ub.asignatura;
      A.unidades.forEach(function (u) { u.temas.forEach(function (t) { lista.push(t); }); });
      var i = lista.map(function (t) { return t.codigo; }).indexOf(ub.tema.codigo), ant = lista[i - 1], sig = lista[i + 1];
      var a = function (t, txt, cls) { return t ? '<a class="btn-lab ' + cls + '" href="' + base + t.archivo + '">' + txt + '</a>' : '<span></span>'; };
      host.innerHTML = a(ant, '← ' + (ant ? ant.numeracion + ' ' + Util.esc(ant.titulo) : ''), 'btn-lab--sec') +
        '<a class="btn-lab btn-lab--sec" href="' + base + 'materias/' + A.carpeta + '/index.html#u' + ub.unidad.numero + '">Índice de ' + Util.esc(A.nombre) + '</a>' +
        a(sig, (sig ? sig.numeracion + ' ' + Util.esc(sig.titulo) : '') + ' →', '');
    }
  };
})();
