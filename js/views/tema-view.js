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
      /* G24 (hallazgo V-129): temática aún sin construir (cuerpo vacío). Se muestran el título, los aprendizajes y la temática
         literales del Programa de Estudio 2024 (del JSON de la asignatura) y el aviso «Página en preparación». Las páginas
         construidas no cambian: solo actúa si <main id="contenido"> no tiene ningún elemento. */
      var main = document.getElementById('contenido');
      if (main && !main.children.length) {
        var nums = t.aprendizajes.map(function (a) { return a.numero; });
        main.innerHTML = '<header class="tema-hero"><div class="contenedor"><h1 class="tema-hero__unidad" data-unidad-titulo></h1><p class="tema-hero__tema" data-tema-titulo></p>' +
          '<div class="tema-hero__acciones"><button type="button" class="btn-carta" data-bs-toggle="modal" data-bs-target="#modal-carta">Carta descriptiva</button><span class="tema-hero__horas" data-unidad-horas></span></div></div></header>' +
          '<div class="contenedor pagina en-prep">' +
          '<div class="en-prep__aviso" role="status"><span class="en-prep__ico" aria-hidden="true">🛠️</span><div><h2 class="en-prep__t">Página en preparación</h2>' +
          '<p class="mb-0">El contenido de esta temática se está construyendo con investigación documentada. Mientras tanto, aquí están los aprendizajes y la temática del Programa de Estudio 2024.</p></div></div>' +
          (nums.length ? '<h2 class="en-prep__h">Aprendizajes</h2>' + nums.map(function (n) { return '<div class="aprendizaje" data-aprendizaje="' + n + '"></div>'; }).join('') : '') +
          '<h2 class="en-prep__h">Temática</h2><p class="literal en-prep__lit">' + Util.esc(t.tematicaLiteral || (t.numeracion + ' ' + t.titulo)) + '</p>' +
          '<p class="en-prep__pie"><a class="en-prep__volver" href="index.html">← Volver a ' + Util.esc(asig.nombre) + '</a></p></div>';
        document.body.classList.add('pagina-en-prep');
      }
      var set = function (sel, txt) { document.querySelectorAll(sel).forEach(function (el) { el.textContent = txt; }); };
      set('[data-unidad-titulo]', 'Unidad ' + u.numero + '. ' + u.titulo);
      set('[data-unidad-horas]', u.horas);
      set('[data-tema-titulo]', t.numeracion + ' ' + t.titulo);
      document.querySelectorAll('[data-aprendizaje]').forEach(function (el) {
        var n = +el.getAttribute('data-aprendizaje'), a = t.aprendizajes.filter(function (x) { return x.numero === n; })[0];
        /* aprendizaje compartido (celda combinada del programa): se busca en las demás temáticas de la unidad */
        if (!a) u.temas.forEach(function (y) { y.aprendizajes.forEach(function (x) { if (x.numero === n && !a) a = x; }); });
        if (a) el.innerHTML = '<span class="aprendizaje__num">Aprendizaje ' + a.numero + '</span> ' + Util.esc(a.texto);
      });
      document.body.insertAdjacentHTML('beforeend', MODAL.render({ asig: asig.nombre, u: u, t: t }));
      return { unidad: u, tema: t };
    },
    /* Diseño Aula de la página de temática (sirve a todas las temáticas):
       - barras animadas en el hero ([data-barras]);
       - barra de secciones pegajosa (#sec-nav) armada con las <section data-nav="…">, que marca la sección visible;
       - aparición de las tarjetas .revela al llegar a ellas. */
    estructura: function () {
      var reduce = Util.reduceMotion;
      var hero = document.querySelector('.tema-hero[data-barras]');
      if (hero && !hero.querySelector('.hero-bars')) {
        var b = document.createElement('div'); b.className = 'hero-bars'; b.setAttribute('aria-hidden', 'true');
        b.innerHTML = [30, 48, 70, 92, 100, 80, 58, 38, 22].map(function (h, i) { return '<span style="--h:' + h + '%;--i:' + i + '"></span>'; }).join('');
        hero.insertBefore(b, hero.firstChild);
      }
      /* La barra de secciones se pega justo debajo del header (cuya altura cambia con las migas). */
      var header = document.getElementById('site-header');
      function alto() { if (header) document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px'); }
      alto(); window.addEventListener('resize', alto);
      if (window.ResizeObserver && header) new ResizeObserver(alto).observe(header);

      var nav = document.getElementById('sec-nav'), secs = [].slice.call(document.querySelectorAll('section[data-nav][id]'));
      if (nav && secs.length) {
        nav.innerHTML = '<div class="contenedor">' + secs.map(function (s) {
          return '<a href="#' + s.id + '"' + (s.style.getPropertyValue('--c') ? ' style="--c:' + s.style.getPropertyValue('--c') + '"' : '') + '>' + Util.esc(s.getAttribute('data-nav')) + '</a>';
        }).join('') + '</div>';
        /* Material de consulta (<template class="consulta">): botón al final de la barra y modal de Bootstrap */
        [].slice.call(document.querySelectorAll('template.consulta')).forEach(function (t) {
          var id = 'cons-' + t.getAttribute('data-id'), tit = t.getAttribute('data-titulo') || 'Consulta', ico = t.getAttribute('data-icono') || 'bi-journal-text';
          var b = document.createElement('button'); b.type = 'button'; b.className = 'sec-nav__btn';
          b.setAttribute('data-bs-toggle', 'modal'); b.setAttribute('data-bs-target', '#' + id); b.setAttribute('aria-haspopup', 'dialog');
          b.innerHTML = '<i class="bi ' + ico + '" aria-hidden="true"></i> ' + Util.esc(t.getAttribute('data-corto') || tit); b.title = tit;
          nav.querySelector('.contenedor').appendChild(b);
          var m = document.createElement('div'); m.className = 'modal fade modal-consulta'; m.id = id; m.tabIndex = -1; m.setAttribute('aria-labelledby', id + '-t'); m.setAttribute('aria-hidden', 'true');
          m.innerHTML = '<div class="modal-dialog modal-xl modal-dialog-scrollable"><div class="modal-content"><div class="modal-header"><h2 class="modal-title fs-5" id="' + id + '-t"><i class="bi ' + ico + '" aria-hidden="true"></i> ' + Util.esc(tit) + '</h2><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button></div><div class="modal-body"></div></div></div>';
          m.querySelector('.modal-body').appendChild(t.content.cloneNode(true));
          document.body.appendChild(m); Util.tex(m); t.parentNode.removeChild(t);
        });
        var links = [].slice.call(nav.querySelectorAll('a'));
        if ('IntersectionObserver' in window) {
          var io = new IntersectionObserver(function (es) {
            es.forEach(function (e) {
              if (!e.isIntersecting) return;
              links.forEach(function (l) {
                var act = l.getAttribute('href') === '#' + e.target.id;
                l.classList.toggle('activo', act);
                if (act) { l.setAttribute('aria-current', 'location'); if (nav.scrollWidth > nav.clientWidth) nav.scrollLeft = l.offsetLeft - 16; }
                else l.removeAttribute('aria-current');
              });
            });
          }, { rootMargin: '-35% 0px -60% 0px' });
          secs.forEach(function (s) { io.observe(s); });
        }
      }
      /* REGLA (verificación 103): «Actividades y autoevaluación» empieza plegada; solo se ve el título.
         Se abre con su botón, con el enlace de la barra de secciones o al llegar con #ejercicios (o un ancla interna). */
      var ej = document.getElementById('ejercicios');
      var ejTit = ej && ej.querySelector('.leccion__tit'), ejCuerpo = ej && ej.querySelector('.leccion__body');
      if (ejTit && ejCuerpo && !ej.classList.contains('plegable')) {
        var ejNota = ej.querySelector('.leccion__head small'), bt = document.createElement('button');
        ej.classList.add('plegable');
        if (!ejCuerpo.id) ejCuerpo.id = 'ejercicios-cuerpo';
        bt.type = 'button'; bt.className = 'plegable__btn'; bt.setAttribute('aria-controls', ejCuerpo.id);
        while (ejTit.firstChild) bt.appendChild(ejTit.firstChild);
        bt.insertAdjacentHTML('beforeend', '<span class="plegable__ico" aria-hidden="true"></span><span class="visually-hidden plegable__est"></span>');
        ejTit.appendChild(bt);
        var poner = function (ab) {
          bt.setAttribute('aria-expanded', ab ? 'true' : 'false');
          bt.querySelector('.plegable__est').textContent = ab ? '' : ' (plegado: pulsa para desplegar)';
          ejCuerpo.hidden = !ab; if (ejNota) ejNota.hidden = !ab; ej.classList.toggle('abierta', ab);
          /* los laboratorios que miden su ancho se redibujan al hacerse visibles */
          if (ab) setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 30);
        };
        poner(false);
        bt.addEventListener('click', function () { poner(bt.getAttribute('aria-expanded') !== 'true'); });
        var porHash = function (ini) {
          var h = location.hash.slice(1), dest = null;
          try { dest = h && document.getElementById(decodeURIComponent(h)); } catch (e) { dest = null; }
          if (dest && (dest === ej || ejCuerpo.contains(dest))) { poner(true); if (ini === true || dest !== ej) setTimeout(function () { dest.scrollIntoView({ block: 'start', behavior: ini === true ? 'instant' : 'smooth' }); }, 350); }
        };
        window.addEventListener('hashchange', porHash); porHash(true);
        document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a[href="#ejercicios"]')) poner(true); });
      }
      var rv = document.querySelectorAll('.revela');
      if (reduce || !('IntersectionObserver' in window)) return;
      /* solo se ocultan si este código corre: sin JS el contenido queda visible */
      document.documentElement.classList.add('rv-on');
      var io2 = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visto'); io2.unobserve(e.target); } }); }, { threshold: .08 });
      rv.forEach(function (el) { io2.observe(el); });
    }
  };
})();
