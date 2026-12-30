/* Infografías CCH-Programas: ajuste de texto, galería, visor, modo compartido (?ver=ID), exportar y compartir. */
(function () {
  'use strict';
  var CDN = {
    img: 'https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js',
    pdf: 'https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js'
  };
  var secciones = Array.prototype.slice.call(document.querySelectorAll('.pg-scale > .ig'));
  var ids = secciones.map(function (s) { return s.id; });
  var vw = document.getElementById('vw'), fit = vw.querySelector('.vw-fit'), titulo = document.getElementById('vw-t');
  var msg = vw.querySelector('.vw-msg'), actual = -1, origen = null, solo = false;

  /* ---- Entrada animada con Motion (js/vendor/motion-15.0.3, MIT): las piezas aparecen una tras otra ----
     Se descarga aparte (4.4 KB comprimido) sin frenar la página; con «menos movimiento» o si no carga, todo se ve igual, sin animar.
     Al exportar se termina la animación para que el PNG y el PDF salgan completos. */
  var SRC_JS = (document.currentScript && document.currentScript.src) || '';
  var REDUCE = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var entrada = null, motionListo = null;
  function motion() {
    if (REDUCE || !SRC_JS || !(window.Element && 'animate' in Element.prototype)) return Promise.resolve(null);
    if (!motionListo) motionListo = new Promise(function (ok) {
      if (window.Motion) return ok(window.Motion);
      var s = document.createElement('script');
      s.src = new URL('../../js/vendor/motion-15.0.3/motion-mini.min.js', SRC_JS).href;
      s.onload = function () { ok(window.Motion || null); }; s.onerror = function () { ok(null); };
      document.head.appendChild(s);
    });
    return motionListo;
  }
  function terminar() { if (entrada) { try { entrada.complete(); } catch (e) { /* sin animación activa */ } entrada = null; } }
  function escalonar(ig) {
    terminar();
    var M = window.Motion;   /* solo si ya cargó: así nunca se oculta algo que ya se veía */
    if (REDUCE || !M || !ig) return;
    entrada = M.animate(ig.querySelectorAll('.ig-head, .ig-card, .ig-graf, .ig-foot'),
      { opacity: [0, 1], transform: ['translateY(28px)', 'none'] },
      { duration: 0.5, delay: M.stagger(0.08), ease: [0.22, 0.7, 0.2, 1] });
  }
  /* Galería: solo las miniaturas que aún no se ven entran escalonadas al llegar a ellas */
  function galeria(M) {
    if (!M || solo) return;
    var abajo = window.innerHeight, lote = [], t = 0;
    var items = Array.prototype.filter.call(document.querySelectorAll('.pg-item'), function (it) { return it.getBoundingClientRect().top > abajo; });
    if (!items.length) return;
    items.forEach(function (it) { it.style.opacity = '0'; });
    M.inView(items, function (el) {
      lote.push(el);
      if (!t) t = requestAnimationFrame(function () {
        M.animate(lote, { opacity: [0, 1], transform: ['translateY(22px)', 'none'] }, { duration: 0.45, delay: M.stagger(0.07), ease: [0.22, 0.7, 0.2, 1] });
        lote = []; t = 0;
      });
    }, { amount: 0.15 });
  }

  /* ---- Ajuste: ningún texto se corta ni se desborda (pasos de 5 %, como pide la guía) ---- */
  function ajustar(ig) {
    var t = ig.querySelector('.ig-title'), ts = 64;
    while (t.scrollWidth > t.clientWidth + 1 && ts > 44) { ts -= 2; ig.style.setProperty('--ts', ts + 'px'); }
    if (t.scrollWidth > t.clientWidth + 1) {            /* título largo: dos líneas */
      t.classList.add('ig-wrap'); ts = 52; ig.style.setProperty('--ts', ts + 'px');
      while (t.scrollHeight > ts * 1.08 * 2 + 4 && ts > 34) { ts -= 2; ig.style.setProperty('--ts', ts + 'px'); }
    }
    /* Ventana IDE: si el código no cabe a lo alto, baja la letra de medio en medio píxel. */
    ig.querySelectorAll('.ig-ide').forEach(function (w) {
      var ed = w.querySelector('.ig-ed'), f = parseFloat(getComputedStyle(w).fontSize);
      for (var k = 0; k < 16 && ed && ed.scrollHeight > ed.clientHeight + 1; k++) { f -= 0.5; w.style.fontSize = f + 'px'; }
    });
    ig.querySelectorAll('.ig-card').forEach(function (c) {
      var s = 1;
      function anchos() {
        c.querySelectorAll('.ig-fx').forEach(function (fx) {
          var i = fx.querySelector('.ig-fxi'), fs = parseFloat(getComputedStyle(fx).getPropertyValue('--fs')) || 34;
          while (i.scrollWidth > fx.clientWidth - 30 && fs > 15) { fs -= 1; fx.style.setProperty('--fs', fs + 'px'); }
        });
        c.querySelectorAll('.ig-code').forEach(function (cd) {
          var p = cd.querySelector('pre'), cs = 21;
          while (p.scrollWidth > p.clientWidth && cs > 18) { cs -= 1; cd.style.setProperty('--cs', cs + 'px'); }
          if (p.scrollWidth > p.clientWidth) cd.classList.add('ig-wrap');
        });
      }
      anchos();
      var cn0 = c.querySelector('.ig-cn'), ancho = function () { return cn0 && cn0.scrollWidth > cn0.clientWidth + 1; };
      for (var k = 0; k < 9 && (c.scrollHeight > c.clientHeight + 1 || ancho()); k++) { s -= 0.05; c.style.setProperty('--s', s.toFixed(2)); anchos(); }
      c.dataset.s = s;
    });
    /* Si todas las tarjetas caben a tamaño normal, crecen juntas (mismo tamaño en todas) hasta 1.3. */
    var cards = [].slice.call(ig.querySelectorAll('.ig-card'));
    if (cards.length && cards.every(function (c) { return c.dataset.s === '1'; })) {
      var cabe = function (c) {
        if (c.scrollHeight > c.clientHeight + 1) return false;
        var ok = true;
        c.querySelectorAll('.ig-fx').forEach(function (fx) {
          var i = fx.querySelector('.ig-fxi');
          if (i.scrollWidth > fx.clientWidth - 30 || fx.scrollHeight > fx.clientHeight + 1 || i.getBoundingClientRect().height > fx.getBoundingClientRect().height + 1) ok = false;
        });
        c.querySelectorAll('.ig-code pre').forEach(function (p) { if (p.scrollWidth > p.clientWidth) ok = false; });
        var cn = c.querySelector('.ig-cn'); if (cn && cn.scrollWidth > cn.clientWidth + 1) ok = false; if (cn && cn.getClientRects().length > 1 || cn && cn.offsetHeight > parseFloat(getComputedStyle(cn).lineHeight) * 1.5 && !c.dataset.dos) ok = false;
        var v = c.querySelector('.ig-vis'); if (v && v.getBoundingClientRect().height < 110 * (ig.getBoundingClientRect().width / 1920)) ok = false;
        return ok;
      };
      cards.forEach(function (c) { var cn = c.querySelector('.ig-cn'); if (cn && cn.offsetHeight > parseFloat(getComputedStyle(cn).lineHeight) * 1.5) c.dataset.dos = '1'; });
      var g = 1;
      while (g < 1.3) {
        var n = (g + 0.05).toFixed(2);
        cards.forEach(function (c) { c.style.setProperty('--s', n); });
        if (!cards.every(cabe)) { cards.forEach(function (c) { c.style.setProperty('--s', g.toFixed(2)); }); break; }
        g += 0.05;
      }
    }
  }
  function ajustarTodo() { secciones.forEach(ajustar); }

  /* ---- Miniaturas escaladas ---- */
  function escalarMiniaturas() {
    document.querySelectorAll('.pg-thumb').forEach(function (b) { b.style.setProperty('--k', b.clientWidth / 1920); });
  }
  function escalarVisor() {
    var st = vw.querySelector('.vw-stage'), m = solo ? 16 : 80;
    var k = Math.min((st.clientWidth - m) / 1920, (st.clientHeight - 24) / 1080);
    fit.style.setProperty('--k', Math.max(k, 0.05));
  }

  /* ---- Visor ---- */
  function abrir(i, sinHistorial) {
    if (i < 0 || i >= secciones.length) return;
    actual = i;
    var copia = secciones[i].cloneNode(true);
    copia.removeAttribute('id');
    fit.innerHTML = ''; fit.appendChild(copia);
    titulo.textContent = 'Tema ' + secciones[i].dataset.tema + ' · ' + secciones[i].dataset.titulo;
    if (vw.hidden) { origen = document.activeElement; vw.hidden = false; document.body.classList.add('vw-open'); }
    if (solo) ajustar(copia);   /* en modo compartido la galería está oculta: se ajusta la copia visible */
    escalarVisor();
    escalonar(copia);
    if (!solo && !sinHistorial) history.replaceState(null, '', '#' + ids[i]);
    vw.querySelector(solo ? '.vw-b' : '.vw-x').focus({ preventScroll: true });
  }
  function cerrar() {
    if (solo) return;
    terminar(); vw.hidden = true; document.body.classList.remove('vw-open'); fit.innerHTML = '';
    history.replaceState(null, '', location.pathname + location.search);
    if (origen && origen.focus) origen.focus();
  }
  function aviso(t) {
    msg.textContent = t; msg.classList.add('on');
    clearTimeout(aviso.t); aviso.t = setTimeout(function () { msg.classList.remove('on'); }, 2600);
  }

  /* ---- Exportar ---- */
  function cargar(src) {
    return new Promise(function (ok, mal) {
      if (document.querySelector('script[src="' + src + '"]')) return ok();
      var s = document.createElement('script'); s.src = src; s.crossOrigin = 'anonymous';
      s.onload = ok; s.onerror = function () { mal(new Error('No se pudo cargar ' + src)); };
      document.head.appendChild(s);
    });
  }
  function png() {
    terminar();
    var nodo = fit.querySelector('.ig');
    return cargar(CDN.img).then(function () { return document.fonts.ready; }).then(function () {
      return window.htmlToImage.toPng(nodo, { width: 1920, height: 1080, pixelRatio: 1, backgroundColor: '#FFFFFF' });
    });
  }
  function bajar(url, nombre) { var a = document.createElement('a'); a.href = url; a.download = nombre; document.body.appendChild(a); a.click(); a.remove(); }
  function slug() { return secciones[actual].dataset.slug; }
  function enlace() { return location.origin + location.pathname + '?ver=' + encodeURIComponent(ids[actual]); }

  function accion(nombre, boton) {
    if (nombre === 'close') return cerrar();
    if (nombre === 'prev') return abrir((actual - 1 + secciones.length) % secciones.length);
    if (nombre === 'next') return abrir((actual + 1) % secciones.length);
    if (boton) boton.disabled = true;
    var listo = function () { if (boton) boton.disabled = false; };
    var p;
    if (nombre === 'png') {
      aviso('Preparando la imagen…');
      p = png().then(function (u) { bajar(u, slug() + '.png'); aviso('Imagen descargada'); });
    } else if (nombre === 'pdf') {
      aviso('Preparando el PDF…');
      p = Promise.all([png(), cargar(CDN.pdf)]).then(function (r) {
        var doc = new window.jspdf.jsPDF({ orientation: 'landscape', unit: 'px', format: [1920, 1080], hotfixes: ['px_scaling'], compress: true });
        doc.addImage(r[0], 'PNG', 0, 0, 1920, 1080, undefined, 'FAST'); doc.save(slug() + '.pdf'); aviso('PDF descargado');
      });
    } else if (nombre === 'share') {
      var url = enlace(), t = titulo.textContent;
      var copiar = function () { return navigator.clipboard.writeText(url).then(function () { aviso('Enlace copiado'); }); };
      var tactil = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
      if (navigator.share && tactil) {
        p = png().then(function (u) { return fetch(u).then(function (r) { return r.blob(); }); }).then(function (b) {
          var f = new File([b], slug() + '.png', { type: 'image/png' });
          var datos = { title: t, url: url };
          if (navigator.canShare && navigator.canShare({ files: [f] })) datos.files = [f];
          return navigator.share(datos);
        }).catch(function (e) {
          if (e && e.name === 'AbortError') return;
          return navigator.share({ title: t, url: url }).catch(function (e2) { if (e2 && e2.name === 'AbortError') return; if (navigator.clipboard) return copiar(); throw e2; });
        });
      } else if (navigator.clipboard) {
        p = copiar();
      } else { aviso(url); p = Promise.resolve(); }
    }
    return (p || Promise.resolve()).catch(function (e) {
      if (e && e.name === 'AbortError') return;
      aviso(nombre === 'share' ? 'No se pudo compartir: ' + enlace() : 'No se pudo descargar. Revisa tu conexión e inténtalo de nuevo.');
    }).then(listo);
  }

  /* ---- Eventos ---- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.pg-thumb'); if (b) return abrir(ids.indexOf(b.dataset.id));
    var a = e.target.closest('[data-acc]'); if (a) accion(a.dataset.acc, a.classList.contains('vw-b') ? a : null);
  });
  document.addEventListener('keydown', function (e) {
    if (vw.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); cerrar(); }
    else if (!solo && e.key === 'ArrowLeft') accion('prev');
    else if (!solo && e.key === 'ArrowRight') accion('next');
    else if (e.key === 'Tab') {
      var f = Array.prototype.filter.call(vw.querySelectorAll('button'), function (x) { return x.offsetParent !== null; });
      var i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
  window.addEventListener('resize', function () { escalarMiniaturas(); if (!vw.hidden) escalarVisor(); });

  /* ---- Inicio ---- */
  var ver = new URLSearchParams(location.search).get('ver');
  if (ver !== null) { solo = true; document.body.classList.add('solo'); }
  escalarMiniaturas();
  var conMotion = motion();   /* empieza a bajar en paralelo con las fuentes */
  var fuentes = document.fonts ? Promise.all(['700 64px "Libre Baskerville"', '700 28px "Barlow Semi Condensed"', '600 20px "Barlow Semi Condensed"', '500 23px "Source Sans 3"', '400 21px "JetBrains Mono"',
    '20px KaTeX_Main', 'italic 20px KaTeX_Math', '20px KaTeX_Size1', '20px KaTeX_Size2', '20px KaTeX_AMS'].map(function (f) {
      return document.fonts.load(f).catch(function () {});
    })).then(function () { return document.fonts.ready; }) : Promise.resolve();
  fuentes.then(function () {
    if (!solo) ajustarTodo();
    document.documentElement.dataset.listo = '1';
    conMotion.then(galeria);
    if (solo) {
      var i = ids.indexOf(ver);
      if (i < 0) {
        var d = document.createElement('p'); d.className = 'solo-aviso'; d.setAttribute('role', 'alert');
        d.textContent = 'No se encontró esa infografía. Revisa el enlace.'; document.body.appendChild(d);
      } else { document.title = secciones[i].dataset.titulo + ' · Infografía'; abrir(i, true); }
    } else if (location.hash) {
      var j = ids.indexOf(decodeURIComponent(location.hash.slice(1)));
      if (j >= 0) abrir(j, true);
    }
  });
})();
