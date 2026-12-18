/* SITIO · Adaptador de las páginas Aula de Estadística a una temática del programa.
   - estTema(GROUPS): en las apps con grupos (probabilidad, FDP, normal), las secciones de window.EST_TEMA.secs
     forman el grupo «Este tema», van primero y se renumeran; las demás quedan en sus grupos (botón «Todo»).
   - Los enlaces «Se trabaja en» del recuadro del programa abren el grupo de la sección antes de ir a ella. */
function estTema(G) {
  var T = window.EST_TEMA; if (!T || !T.secs) return null;
  var cont = document.getElementById('content'); if (!cont) return null;
  var secs = T.secs.map(function (id) { return document.getElementById(id); }).filter(Boolean);
  var first = cont.querySelector('section.sec');
  if (first && secs.length) {
    var anc = document.createElement('div'); cont.insertBefore(anc, first);
    secs.forEach(function (s) { s.dataset.g = 'tema'; cont.insertBefore(s, anc); });
    anc.remove();
  }
  var todas = [].slice.call(cont.querySelectorAll('section.sec'));
  todas.forEach(function (s, i) { var n = s.querySelector('.sec-h .num'); if (n) n.textContent = i + 1; });
  var nav = document.getElementById('sec-nav');
  if (nav && nav.querySelector('a')) {
    todas.forEach(function (s, i) {
      var a = nav.querySelector('a[href="#' + s.id + '"]'); if (!a) return;
      a.dataset.g = s.dataset.g; a.textContent = a.textContent.replace(/^\s*\d+/, String(i + 1)); nav.appendChild(a);
    });
  }
  document.querySelectorAll('[data-go]').forEach(function (a) {
    var id = (a.getAttribute('href') || '').slice(1); if (T.secs.indexOf(id) >= 0) a.dataset.go = 'tema';
  });
  var usados = {}; todas.forEach(function (s) { usados[s.dataset.g] = 1; });
  for (var i = G.length - 1; i >= 0; i--) if (G[i][0] !== 'all' && !usados[G[i][0]]) G.splice(i, 1);
  if (!G.some(function (g) { return g[0] === 'all'; })) G.push(['all', 'Todo el material', '#0f172a', 'bi-grid-fill']);
  G.unshift(['tema', T.nombre || 'Este tema', '#e8590c', 'bi-bookmark-star-fill']);
  return 'tema';
}

document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('.est-apr a[href^="#"], .est-ir[href^="#"]'); if (!a) return;
  var s = document.querySelector(a.getAttribute('href')); if (!s) return;
  e.preventDefault();
  if (s.hidden && typeof setGroup === 'function') setGroup(s.dataset.g, false);
  setTimeout(function () { s.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 40);
});

/* Punto 89 · el selector «Ejercicio: ‹ 1 2 3 … ›» va en un solo renglón con desplazamiento horizontal:
   cada vez que se vuelve a dibujar, el chip activo se centra dentro de la tira (sin mover la página). */
(function () {
  if (!window.MutationObserver) return;
  var pend = false;
  function centra() {
    pend = false;
    document.querySelectorAll('.stchips').forEach(function (s) {
      if (s.scrollWidth <= s.clientWidth) return; var on = s.querySelector('.on'); if (!on) return;
      s.scrollLeft = Math.max(0, on.offsetLeft - s.offsetLeft - (s.clientWidth - on.offsetWidth) / 2);
    });
  }
  new MutationObserver(function () { if (!pend) { pend = true; requestAnimationFrame(centra); } }).observe(document.body, { childList: true, subtree: true });
})();
