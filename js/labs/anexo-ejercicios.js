/* Anexo «Ejercicios» genérico (Mat, Est, Cib): avance por página según data-codigo del body.
   Avance del alumno: la casilla «Lo resolví» de cada ejercicio se guarda en localStorage (si está disponible)
   y actualiza la barra de progreso y la lista; el botón abre o cierra todas las soluciones. */
(function () {
  'use strict';
  var CLAVE = 'nequiz:' + (document.body.dataset.codigo || 'anexo').toLowerCase() + ':resueltos';
  function leer() { try { return JSON.parse(localStorage.getItem(CLAVE) || '[]'); } catch (e) { return []; } }
  function guardar(l) { try { localStorage.setItem(CLAVE, JSON.stringify(l)); } catch (e) { /* sin almacenamiento: el avance dura mientras la página esté abierta */ } }

  document.addEventListener('DOMContentLoaded', function () {
    var cajas = [].slice.call(document.querySelectorAll('[data-hecho]'));
    if (!cajas.length) return;
    var total = cajas.length, hechos = leer();
    var barra = document.getElementById('ej-barra'), cuenta = document.getElementById('ej-cuenta');

    /* cada tarjeta toma el color de su unidad */
    [].forEach.call(document.querySelectorAll('.anexo-ejercicios section.leccion'), function (s) {
      var c = s.style.getPropertyValue('--c');
      [].forEach.call(s.querySelectorAll('.ej-java'), function (a) { a.style.setProperty('--c', c); });
    });

    function pintar() {
      cajas.forEach(function (c) {
        var on = hechos.indexOf(c.dataset.hecho) >= 0;
        c.checked = on;
        c.closest('.ej-java').classList.toggle('hecho', on);
        var li = document.querySelector('.ej-indice a[href="#' + c.dataset.hecho + '"]');
        if (li) li.parentNode.classList.toggle('hecho', on);
      });
      var n = hechos.length;
      if (barra) barra.style.width = (100 * n / total) + '%';
      if (cuenta) cuenta.textContent = n + ' de ' + total + ' resueltos';
    }
    cajas.forEach(function (c) {
      c.addEventListener('change', function () {
        var id = c.dataset.hecho, i = hechos.indexOf(id);
        if (c.checked && i < 0) hechos.push(id);
        if (!c.checked && i >= 0) hechos.splice(i, 1);
        guardar(hechos); pintar();
      });
    });
    pintar();

    var abrir = document.getElementById('ej-abrir');
    if (abrir) abrir.addEventListener('click', function () {
      var sol = [].slice.call(document.querySelectorAll('.ej-java__sol'));
      var cerrar = sol.every(function (d) { return d.open; });
      sol.forEach(function (d) { d.open = !cerrar; });
      abrir.innerHTML = cerrar ? '<i class="bi bi-arrows-expand" aria-hidden="true"></i> Abrir todas las soluciones' : '<i class="bi bi-arrows-collapse" aria-hidden="true"></i> Cerrar todas las soluciones';
    });

    /* si se llega con #ej-NN, se abre ese ejercicio */
    var h = location.hash && document.querySelector(location.hash);
    if (h && h.classList && h.classList.contains('ej-java')) h.scrollIntoView();
  });
})();
