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

  /* ACCESIBILIDAD (auditoría 2026-12-21): los laboratorios generan controles cuyo texto visible está al lado
     pero no asociado («μ 50», «Media μ = 70», celdas de tablas, botones solo con ícono). A cada control que
     todavía no tiene nombre accesible se le da un aria-label tomado de ese texto visible. No toca los que ya lo tienen. */
  var ICONOS = { 'chevron-left': 'Anterior', 'chevron-right': 'Siguiente', 'plus-lg': 'Agregar', 'plus': 'Agregar', 'dash-lg': 'Quitar', 'dash': 'Quitar',
    'x-lg': 'Cerrar', 'arrow-counterclockwise': 'Reiniciar', 'play-fill': 'Reproducir', 'pause-fill': 'Pausa', 'shuffle': 'Al azar', 'trash': 'Borrar', 'eye': 'Mostrar' };
  function limpio(t) { return String(t || '').replace(/\s+/g, ' ').trim(); }
  function propio(e) { /* texto visible del elemento sin los valores dinámicos (hijos con id) ni otros controles */
    var c = e.cloneNode(true);
    [].forEach.call(c.querySelectorAll('[id],input,select,textarea,button,svg,.katex-mathml'), function (x) { x.remove(); });
    return limpio(c.textContent);
  }
  /* quita el valor que se muestra al final («Media μ = 70», «P(E | H₁) = 2 %») y descarta textos que solo son números */
  function sinValor(t) { if (/^[\d.,]+\s*[–-]\s*[\d.,]+$/.test(limpio(t))) return 'Intervalo ' + limpio(t); t = limpio(t.replace(/\s*[=:]?\s*[-−]?[\d.,/]*\s*%?\s*$/, '')); return /[A-Za-zÀ-ÿΑ-ωµ]/.test(t) ? t : ''; }
  function tieneNombre(e) {
    return !!(e.getAttribute('aria-label') || e.getAttribute('aria-labelledby') || e.title || (e.labels && e.labels.length));
  }
  function nombreCampo(e) {
    var p = e.previousElementSibling;
    while (p) { if (!p.matches('input,select,textarea,button') && !p.querySelector('input,select,textarea')) { var t = sinValor(propio(p)); if (t && t.length <= 60) return t; } p = p.previousElementSibling; }
    var td = e.closest('td,th');
    if (td) {
      var tr = td.parentElement, i = [].indexOf.call(tr.children, td), fila = limpio(tr.children[0] && tr.children[0] !== td ? tr.children[0].textContent : ''),
        tab = td.closest('table'), cab = tab && (tab.tHead && tab.tHead.rows[0] || tab.rows[0]),
        th = cab && cab !== tr && cab.children[i], col = th ? limpio(th.textContent) : '';
      if (!col) col = 'columna ' + (i + 1);
      var r = [fila, col].filter(Boolean).join(', ');
      return fila ? r : ('Fila ' + (tr.rowIndex + 1) + ', ' + col);
    }
    if (e.placeholder) return /[A-Za-zÀ-ÿ]/.test(e.placeholder) ? e.placeholder : 'Respuesta';
    var pa = e.parentElement; if (pa) { var tp = sinValor(propio(pa)); if (tp && tp.length <= 60) return tp; }
    return '';
  }
  function nombrar(raiz) {
    [].forEach.call(raiz.querySelectorAll('input:not([type=hidden]),select,textarea'), function (e) { if (!tieneNombre(e)) { var n = nombreCampo(e); if (n) e.setAttribute('aria-label', n); } });
    [].forEach.call(raiz.querySelectorAll('button,a[href],[role=button]'), function (e) {
      if (tieneNombre(e) || limpio(e.textContent)) return;
      var i = e.querySelector('i.bi'), k = i && [].filter.call(i.classList, function (c) { return c.indexOf('bi-') === 0; }).map(function (c) { return c.slice(3); })[0];
      if (k && ICONOS[k]) e.setAttribute('aria-label', ICONOS[k]);
    });
  }
  var pend = 0;
  function programar() { if (pend) return; pend = setTimeout(function () { pend = 0; nombrar(document.body); }, 250); }
  document.addEventListener('DOMContentLoaded', function () {
    programar();
    if (window.MutationObserver) new MutationObserver(programar).observe(document.body, { childList: true, subtree: true });
  });
})();

/* AMPLIAR EN CELULAR Y TABLETA (tarea D10, 2026-12-21): en pantallas de menos de 992 px, las figuras SVG
   cuyo texto queda por debajo de 10 px reciben un botón «Ampliar». El botón mueve el bloque completo
   (la tarjeta del laboratorio, con sus controles y sus eventos) a un modal de pantalla completa donde la
   figura se muestra al ancho necesario para leerla (con desplazamiento si el teléfono está vertical);
   al cerrar, el bloque vuelve a su lugar. */
(function () {
  'use strict';
  var MIN = 10, META = 12, LIM = 992, pend = 0, modal = null, actual = null, marca = null;
  /* canvas: se dibujan en coordenadas fijas (ancho lógico = width / dpr); se supone texto de 11 px
     salvo que el canvas declare data-texto-min */
  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  function minTexto(s) {
    if (s.tagName === 'CANVAS') {
      var bc = s.getBoundingClientRect(), lw = s.width / DPR;
      return bc.width < 60 || !lw ? 99 : (parseFloat(s.getAttribute('data-texto-min')) || 11) * bc.width / lw;
    }
    var b = s.getBoundingClientRect(), vb = s.viewBox && s.viewBox.baseVal;
    if (!vb || !vb.width || b.width < 60) return 99;
    var sc = Math.min(b.width / vb.width, b.height / vb.height), m = 99;
    [].forEach.call(s.querySelectorAll('text'), function (t) { var fs = parseFloat(getComputedStyle(t).fontSize); if (fs) m = Math.min(m, fs * sc); });
    return m;
  }
  function bloqueDe(s) {
    var lab = s.closest('.tarjeta--lab, .demo, .ej-card, .explora');
    if (!lab && s.tagName === 'CANVAS') {
      /* animación en canvas: el bloque más pequeño que ya incluye sus controles (deslizadores, botones) */
      for (var x = s.parentElement; x && !x.matches('section, main, body'); x = x.parentElement)
        if (x.querySelector('input:not([type=hidden]), select, button:not(.amp-btn)')) return x;
    }
    /* G29: si la figura está dentro del envoltorio 2D|3D (js/3d/c3d.js), el bloque es el contenedor del envoltorio */
    return s.closest('.tarjeta--lab, .demo, .ej-card, .explora') || s.closest('figure, .tarjeta') || (s.closest('.c3d') || s).parentElement;
  }
  function revisar() {
    pend = 0;
    if (window.innerWidth >= LIM) return;
    [].forEach.call(document.querySelectorAll('main svg[viewBox], main canvas, #contenido svg[viewBox], #contenido canvas'), function (s) {
      if (s.closest('.amp-modal, .modal, header, footer')) return;
      var bl = bloqueDe(s); if (!bl || bl.classList.contains('amp-bloque') || bl.closest('.amp-bloque')) return;
      if (minTexto(s) >= MIN) return;
      bl.classList.add('amp-bloque');
      var b = document.createElement('button'); b.type = 'button'; b.className = 'amp-btn';
      b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-label', 'Ampliar esta figura a pantalla completa');
      b.innerHTML = '<span aria-hidden="true">⤢</span> Ampliar';
      bl.insertBefore(b, bl.firstChild);
    });
  }
  function programar() { if (!pend) pend = setTimeout(revisar, 400); }
  function crearModal() {
    var m = document.createElement('div'); m.className = 'modal fade amp-modal'; m.id = 'amp-modal'; m.tabIndex = -1;
    m.setAttribute('aria-labelledby', 'amp-modal-t'); m.setAttribute('aria-hidden', 'true');
    m.innerHTML = '<div class="modal-dialog modal-fullscreen"><div class="modal-content"><div class="modal-header py-2"><h2 class="modal-title fs-6" id="amp-modal-t">Vista ampliada</h2><span class="amp-tip">Gira el teléfono para verla aún más grande</span><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar vista ampliada"></button></div><div class="modal-body"><div class="amp-lienzo"></div></div></div></div>';
    document.body.appendChild(m);
    m.addEventListener('hidden.bs.modal', function () {
      if (actual && marca && marca.parentNode) { marca.parentNode.replaceChild(actual, marca); actual.classList.remove('amp-dentro'); }
      var b = actual && actual.querySelector('.amp-btn'); actual = null; marca = null;
      window.dispatchEvent(new Event('resize')); if (b) b.focus();
    });
    m.addEventListener('shown.bs.modal', function () { window.dispatchEvent(new Event('resize')); });
    return m;
  }
  function abrir(bl) {
    if (!window.bootstrap) return;
    modal = modal || crearModal();
    var anchoNec = 0;
    [].forEach.call(bl.querySelectorAll('svg[viewBox], canvas'), function (s) {
      var w = s.getBoundingClientRect().width, m = minTexto(s);
      if (m < META && w) anchoNec = Math.max(anchoNec, w * META / m);
    });
    var sec = bl.closest('section, article'), t = bl.querySelector('h2,h3,h4,.tarjeta__tit,figcaption') || (sec && sec.querySelector('h2,h3,h4'));
    modal.querySelector('#amp-modal-t').textContent = t ? t.textContent.trim().slice(0, 80) : 'Vista ampliada';
    var lz = modal.querySelector('.amp-lienzo'); lz.style.setProperty('--amp-w', Math.min(1100, Math.ceil(anchoNec)) + 'px');
    marca = document.createComment('amp'); bl.parentNode.replaceChild(marca, bl);
    actual = bl; bl.classList.add('amp-dentro'); lz.appendChild(bl);
    window.bootstrap.Modal.getOrCreateInstance(modal).show();
  }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.amp-btn'); if (b) { e.preventDefault(); abrir(b.parentElement); } });
  document.addEventListener('DOMContentLoaded', function () {
    programar();
    window.addEventListener('resize', function () { if (!actual) programar(); });
    document.addEventListener('shown.bs.tab', programar);
    document.addEventListener('click', function () { if (!actual) programar(); });
    if (window.MutationObserver) new MutationObserver(function () { if (!actual) programar(); }).observe(document.body, { childList: true, subtree: true });
  });
})();

/* IMPRESIÓN (G27, 2026-12-25): al imprimir se abren los <details> cerrados para que salga todo su contenido;
   al terminar se vuelven a cerrar solo los que se abrieron aquí. Los demás ajustes están en @media print de main.css. */
(function () {
  'use strict';
  var abiertos = [];
  window.addEventListener('beforeprint', function () {
    abiertos = [].filter.call(document.querySelectorAll('details:not([open])'), function (d) { d.open = true; return true; });
  });
  window.addEventListener('afterprint', function () {
    abiertos.forEach(function (d) { d.open = false; });
    abiertos = [];
  });
})();
