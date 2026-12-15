/**
 * ==========================================================================
 * MOTOR NUCLEAR: ECMAScript Nativo, Plantillas jsrender programáticas,
 * Carga de JSON, KaTeX, Prioridad Temática y Persistencia localStorage
 * Archivo: proyecto-web/js/app.js
 * Documento Rector: 0056.5 v1.0 | Plataforma Unificada Programas 2024
 * Autoría: Prof. Pedro Ernesto Nequiz Medina — UNAM CCH Plantel Oriente | NEQUIZ
 * ==========================================================================
 */

(function (window, document) {
  'use strict';

  const EXERCISES_STORAGE_KEY = 'unam_cch_2024_exercises_progress';
  const jsonCache = {};
  const compiledTemplatesCache = {};

  const LEGACY_LINK_FIXES = {
    'pages/cibernetica-1/u1-01-enfoque-sistemas.html': 'pages/cibernetica-1/u1-01-concepto-antecedentes-cibernetica.html',
    'pages/cibernetica-2/u1-01-paradigma-poo.html': 'pages/cibernetica-2/u1-01-conceptos-principios-poo.html',
    'u1-01-enfoque-sistemas.html': 'u1-01-concepto-antecedentes-cibernetica.html',
    'u1-01-paradigma-poo.html': 'u1-01-conceptos-principios-poo.html'
  };

  // Plantillas jsrender estructuradas programáticamente desde JS nativo
  const JS_RENDER_TEMPLATES = {
    'subject-index-view': [
      '<section class="hero-tematico">',
        '<div class="container">',
          '<div class="row align-items-center gy-4">',
            '<div class="col-lg-8">',
              '<div class="hero-kicker">',
                '<span>ENCCH &middot; UNAM</span>',
                '<span>&bull;</span>',
                '<span>{{:semestre}}</span>',
                '<span>&bull;</span>',
                '<span>{{:horas_totales}} horas</span>',
              '</div>',
              '<h1 class="display-6 fw-bold mb-2">{{:titulo}}</h1>',
              '<p class="text-secondary mb-3">{{:plan_estudios}} &middot; {{:area}}</p>',
              '<div class="d-flex flex-wrap gap-2 mb-3">',
                '<span class="badge-unam-navy">{{:unidades.length}} Unidades</span>',
                '<span class="badge-unam-gold">{{:totalPaginasTematicas}} Temas Consecutivos</span>',
                '{{if firstLessonHref}}',
                '<a href="{{:firstLessonHref}}" class="btn btn-unam-primary btn-sm">Comenzar Tema 1.1 &rarr;</a>',
                '{{/if}}',
              '</div>',
              '{{if esEstadistica}}',
              '<div class="d-flex flex-wrap gap-2 pt-1">',
                '<button type="button" class="btn btn-sm btn-unam-outline" onclick="window.UnamStatModals && window.UnamStatModals.openTablas()">Tablas Estadísticas (Z / Binomial)</button>',
                '<button type="button" class="btn btn-sm btn-unam-outline" onclick="window.UnamStatModals && window.UnamStatModals.openPascal()">Triángulo de Pascal</button>',
                '<button type="button" class="btn btn-sm btn-unam-outline" onclick="window.UnamStatModals && window.UnamStatModals.openFormulario()">Formulario KaTeX</button>',
              '</div>',
              '{{/if}}',
            '</div>',
            '<div class="col-lg-4">',
              '<div class="tematica-priority-panel">',
                '<div class="tematica-priority-label">Buscador por Temática</div>',
                '<p class="small text-muted mb-2">Filtra al instante las unidades y archivos por cualquier concepto de la temática:</p>',
                '<div class="input-group input-group-sm">',
                  '<input type="search" id="subjectTematicaSearch" class="form-control" placeholder="Ej. {{:ejemploBusqueda}}" autocomplete="off">',
                  '<button class="btn btn-unam-outline" type="button" id="btnClearSubjectSearch">Limpiar</button>',
                '</div>',
                '<div id="subjectSearchStatus" class="form-text mt-2 text-muted">Mostrando {{:totalPaginasTematicas}} temas organizados por unidad.</div>',
              '</div>',
            '</div>',
          '</div>',
          '<div class="d-flex flex-wrap gap-2 mt-4 pt-3 border-top">',
            '{{for unidades}}',
            '<a href="#unidad-{{:numero}}" class="btn btn-sm btn-unam-outline">U{{:numero}}: {{:titulo}} ({{:horas}} h)</a>',
            '{{/for}}',
          '</div>',
        '</div>',
      '</section>',
      '<section class="py-4">',
        '<div class="container">',
          '<div id="subjectEmptyFilterAlert" class="callout-box callout-contexto d-none">',
            '<div class="callout-header">Sin coincidencias en las temáticas</div>',
            '<p class="small mb-0">No se encontraron temas con ese criterio. Limpia el filtro para ver todas las unidades.</p>',
          '</div>',
          '{{for unidades}}',
          '<article class="unit-section-card" id="unidad-{{:numero}}" data-unit-card="{{:numero}}">',
            '<div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3 pb-2 border-bottom">',
              '<div>',
                '<span class="badge-unam-navy me-2">Unidad {{:numero}}</span>',
                '<span class="badge-unam-gold">{{:horas}} horas &middot; {{:paginas.length}} temas</span>',
                '<h2 class="h4 mt-2 mb-1">{{:titulo}}</h2>',
                '{{if proposito}}',
                '<p class="small text-secondary mb-0">{{:proposito}}</p>',
                '{{/if}}',
              '</div>',
            '</div>',
            '<div class="row g-3">',
              '{{for paginas}}',
              '<div class="col-md-6 col-lg-4 js-topic-item" data-search-text="{{:searchBlob}}">',
                '<div class="topic-row-card">',
                  '<div>',
                    '<div class="d-flex flex-wrap justify-content-between align-items-center gap-1 mb-2">',
                      '<span class="badge-unam-navy">Tema {{:orden}}</span>',
                      '<span class="file-consecutivo-badge">{{:archivo}}</span>',
                    '</div>',
                    '<h3 class="h6 fw-bold mb-2" style="color: var(--unam-navy);">{{:titulo}}</h3>',
                  '</div>',
                  '<div class="pt-2 border-top mt-2">',
                    '<div class="d-flex flex-wrap gap-2">',
                      '<button type="button" class="btn btn-unam-outline btn-sm" data-bs-toggle="modal" data-bs-target="#{{:modalId}}">Temática y aprendizajes</button>',
                      '<a href="{{:archivo}}" class="btn btn-unam-primary btn-sm flex-grow-1">Abrir lección {{:orden}} &rarr;</a>',
                    '</div>',
                  '</div>',
                '</div>',
                '<div class="modal fade" id="{{:modalId}}" tabindex="-1" aria-labelledby="{{:modalId}}-title" aria-hidden="true">',
                  '<div class="modal-dialog modal-dialog-scrollable modal-lg modal-dialog-centered">',
                    '<div class="modal-content">',
                      '<div class="modal-header">',
                        '<div><span class="badge-unam-navy mb-2">Tema {{:orden}}</span><h2 class="modal-title h5 mb-0" id="{{:modalId}}-title">{{:titulo}}</h2></div>',
                        '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>',
                      '</div>',
                      '<div class="modal-body">',
                        '<div class="tematica-priority-label">Temática prioritaria</div>',
                        '<ul class="tematica-chip-list mb-4">{{for tematica}}<li class="tematica-chip">{{:#data}}</li>{{/for}}</ul>',
                        '{{if aprendizajes && aprendizajes.length}}',
                        '<h3 class="h6 fw-bold">Aprendizajes oficiales 2024</h3>',
                        '<ul class="small">{{for aprendizajes}}<li class="mb-2">{{:#data}}</li>{{/for}}</ul>',
                        '{{/if}}',
                      '</div>',
                      '<div class="modal-footer"><button type="button" class="btn btn-unam-primary" data-bs-dismiss="modal">Cerrar</button></div>',
                    '</div>',
                  '</div>',
                '</div>',
              '</div>',
              '{{/for}}',
            '</div>',
          '</article>',
          '{{/for}}',
          '{{if propositos_generales && propositos_generales.length}}',
          '<div class="callout-box callout-contexto mt-4">',
            '<div class="callout-header">Propósitos Generales de la Asignatura (Plan 2024)</div>',
            '<ul class="small mb-0 ps-3">',
              '{{for propositos_generales}}',
              '<li class="mb-1">{{:#data}}</li>',
              '{{/for}}',
            '</ul>',
          '</div>',
          '{{/if}}',
        '</div>',
      '</section>'
    ].join('\n'),

    'lesson-hero-tematico': [
      '<section class="hero-tematico">',
        '<div class="container">',
          '<div class="row align-items-start gy-4">',
            '<div class="col-lg-7">',
              '<div class="hero-kicker">',
                '<span>{{:asignaturaTitulo}}</span>',
                '<span>&bull;</span>',
                '<span>Unidad {{:unidadNumero}} ({{:unidadHoras}} h)</span>',
                '<span>&bull;</span>',
                '<span>Tema {{:orden}}</span>',
              '</div>',
              '<h1 class="h2 fw-bold mb-2">{{:titulo}}</h1>',
              '<p class="small text-secondary mb-3">',
                '<strong>Unidad {{:unidadNumero}}:</strong> {{:unidadTitulo}}',
              '</p>',
              '<div class="d-flex flex-wrap align-items-center gap-2">',
                '<span class="badge-unam-navy">Consecutivo {{:orden}}</span>',
                '<span class="file-consecutivo-badge">{{:archivo}}</span>',
                '{{if esEstadistica}}',
                '<button type="button" class="btn btn-sm btn-unam-outline" onclick="window.UnamStatModals && window.UnamStatModals.openTablas()">Tablas Z</button>',
                '<button type="button" class="btn btn-sm btn-unam-outline" onclick="window.UnamStatModals && window.UnamStatModals.openPascal()">Pascal</button>',
                '<button type="button" class="btn btn-sm btn-unam-outline" onclick="window.UnamStatModals && window.UnamStatModals.openFormulario()">Formulario</button>',
                '{{/if}}',
              '</div>',
            '</div>',
            '<div class="col-lg-5">',
              '<div class="tematica-priority-panel">',
                '<div class="tematica-priority-label">Temática Prioritaria del Tema {{:orden}}</div>',
                '<button type="button" class="btn btn-unam-outline btn-sm" data-bs-toggle="modal" data-bs-target="#lessonTematicaModal">Ver temáticas y aprendizajes</button>',
              '</div>',
            '</div>',
          '</div>',
          '<div class="d-flex flex-wrap align-items-center gap-2 mt-3 pt-3 border-top">',
            '<span class="small fw-bold text-muted me-1">Temas de Unidad {{:unidadNumero}}:</span>',
            '{{for unidadPaginas}}',
            '<a href="{{:archivo}}" class="btn btn-sm {{if esActual}}btn-unam-primary{{else}}btn-unam-outline{{/if}}">{{:orden}}</a>',
            '{{/for}}',
          '</div>',
        '</div>',
        '<div class="modal fade" id="lessonTematicaModal" tabindex="-1" aria-labelledby="lessonTematicaModalTitle" aria-hidden="true">',
          '<div class="modal-dialog modal-dialog-scrollable modal-lg modal-dialog-centered">',
            '<div class="modal-content">',
              '<div class="modal-header"><div><span class="badge-unam-navy mb-2">Tema {{:orden}}</span><h2 class="modal-title h5 mb-0" id="lessonTematicaModalTitle">Temáticas y aprendizajes</h2></div><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button></div>',
              '<div class="modal-body">',
                '<div class="tematica-priority-label">Temática prioritaria</div>',
                '<ul class="tematica-chip-list mb-4">{{for tematica}}<li class="tematica-chip">{{:#data}}</li>{{/for}}</ul>',
                '{{if aprendizajes && aprendizajes.length}}<h3 class="h6 fw-bold">Aprendizajes oficiales 2024</h3><ul class="small">{{for aprendizajes}}<li class="mb-2">{{:#data}}</li>{{/for}}</ul>{{/if}}',
              '</div>',
              '<div class="modal-footer"><button type="button" class="btn btn-unam-primary" data-bs-dismiss="modal">Cerrar</button></div>',
            '</div>',
          '</div>',
        '</div>',
      '</section>'
    ].join('\n'),

    'estadistica-2-extras': [
      '<section class="mt-4 pt-3 border-top" aria-label="{{:titulo_seccion}}">',
      '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">',
      '<div>',
      '<span class="badge text-dark me-2" style="background-color: #FDF6E3; border: 1px solid #C9A227;">Sección de Extras</span>',
      '<h2 class="h4 d-inline align-middle mb-0" style="color: #002663;">{{:titulo_seccion}}</h2>',
      '</div>',
      '<small class="text-muted">{{:subtitulo}}</small>',
      '</div>',
      '<div class="row g-3">',
      '{{for items}}',
      '<div class="col-md-6">',
      '<div class="card h-100 border-0 shadow-sm" style="background-color: {{if tipo === "herramienta_interactiva"}}#F3E8FF{{else}}#FDF6E3{{/if}}; border-left: 4px solid {{if tipo === "herramienta_interactiva"}}#8E24AA{{else}}#C9A227{{/if}} !important;">',
      '<div class="card-body d-flex flex-column justify-content-between">',
      '<div>',
      '<div class="d-flex justify-content-between align-items-start gap-2 mb-2">',
      '<h3 class="h6 fw-bold mb-0" style="color: #002663;">{{:titulo}}</h3>',
      '<span class="badge bg-white text-dark border">{{:etiqueta}}</span>',
      '</div>',
      '<p class="small mb-3" style="color: #1E293B;">{{:descripcion}}</p>',
      '</div>',
      '<div class="d-flex flex-wrap gap-2">',
      '{{if accion_js === "UnamStatModals.openPascal()"}}',
      '<button type="button" class="btn btn-sm text-white fw-semibold" style="background-color: #002663;" onclick="window.UnamStatModals && window.UnamStatModals.openPascal()">Abrir Triángulo de Pascal</button>',
      '{{/if}}',
      '{{if accion_js === "UnamStatModals.openTablas()"}}',
      '<button type="button" class="btn btn-sm text-white fw-semibold" style="background-color: #002663;" onclick="window.UnamStatModals && window.UnamStatModals.openTablas()">Abrir Tablas Z / Binomial</button>',
      '{{/if}}',
      '{{if accion_js === "UnamStatModals.openFormulario()"}}',
      '<button type="button" class="btn btn-sm text-white fw-semibold" style="background-color: #002663;" onclick="window.UnamStatModals && window.UnamStatModals.openFormulario()">Abrir Formulario KaTeX</button>',
      '{{/if}}',
      '{{if pagina_vinculada}}',
      '<a class="btn btn-sm btn-outline-dark" href="{{:~root.basePath}}pages/{{:~root.asignaturaId}}/{{:pagina_vinculada}}">Ir al tema {{:unidad_vinculada}}</a>',
      '{{/if}}',
      '</div>',
      '</div>',
      '</div>',
      '</div>',
      '{{/for}}',
      '</div>',
      '</section>'
    ].join('\n'),

    'pascal-extra-callout': [
      '<div class="callout-box callout-laboratorio mt-3" data-extra-id="{{:clave_interna}}">',
      '<div class="callout-header">Extra interactivo: {{:titulo}}</div>',
      '<p class="small mb-2">{{:descripcion}}</p>',
      '<button type="button" class="btn btn-sm text-white fw-semibold" style="background-color: #002663;" onclick="window.UnamStatModals && window.UnamStatModals.openPascal()">Lanzar Triángulo de Pascal Dinámico (n = 0..15)</button>',
      '</div>'
    ].join('\n')
  };

  function escapeHTML(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function resolveBasePath() {
    if (window.UnamHeader && typeof window.UnamHeader.resolveBasePath === 'function') {
      return window.UnamHeader.resolveBasePath(document.getElementById('global-header'));
    }
    const pathname = window.location.pathname.replace(/\\/g, '/');
    return pathname.indexOf('/pages/') !== -1 ? '../../' : './';
  }

  function normalizeLegacyLinks() {
    document.querySelectorAll('a[href]').forEach(function (anchor) {
      const href = anchor.getAttribute('href');
      if (href && Object.prototype.hasOwnProperty.call(LEGACY_LINK_FIXES, href)) {
        anchor.setAttribute('href', LEGACY_LINK_FIXES[href]);
      }
    });
  }

  async function fetchJSON(relativePath) {
    const basePath = resolveBasePath();
    const fullUrl = basePath + relativePath.replace(/^\.?\//, '');
    if (jsonCache[fullUrl]) {
      return jsonCache[fullUrl];
    }
    const response = await fetch(fullUrl, { cache: 'no-cache' });
    if (!response.ok) {
      throw new Error('No se pudo cargar el recurso JSON: ' + fullUrl + ' (' + response.status + ')');
    }
    const data = await response.json();
    jsonCache[fullUrl] = data;
    return data;
  }

  function getCompiledJsRenderTemplate(templateKeyOrSelector) {
    if (!window.jQuery || !window.jQuery.templates) return null;

    if (Object.prototype.hasOwnProperty.call(JS_RENDER_TEMPLATES, templateKeyOrSelector)) {
      if (!compiledTemplatesCache[templateKeyOrSelector]) {
        compiledTemplatesCache[templateKeyOrSelector] = window.jQuery.templates(JS_RENDER_TEMPLATES[templateKeyOrSelector]);
      }
      return compiledTemplatesCache[templateKeyOrSelector];
    }

    const tplEl = typeof templateKeyOrSelector === 'string'
      ? document.querySelector(templateKeyOrSelector)
      : templateKeyOrSelector;
    if (!tplEl) return null;
    return window.jQuery.templates(tplEl.innerHTML);
  }

  // Renderizado nativo de respaldo cuando CDN jsrender no está disponible (offline)
  function renderFallbackHTML(templateKey, ctx) {
    if (templateKey === 'subject-index-view') {
      const unitsNav = (ctx.unidades || []).map(function (u) {
        return '<a href="#unidad-' + u.numero + '" class="btn btn-sm btn-unam-outline">U' + u.numero + ': ' + escapeHTML(u.titulo) + ' (' + u.horas + ' h)</a>';
      }).join('');

      const statButtons = ctx.esEstadistica
        ? '<div class="d-flex flex-wrap gap-2 pt-1">' +
            '<button type="button" class="btn btn-sm btn-unam-outline" onclick="window.UnamStatModals && window.UnamStatModals.openTablas()">Tablas Estadísticas (Z / Binomial)</button>' +
            '<button type="button" class="btn btn-sm btn-unam-outline" onclick="window.UnamStatModals && window.UnamStatModals.openPascal()">Triángulo de Pascal</button>' +
            '<button type="button" class="btn btn-sm btn-unam-outline" onclick="window.UnamStatModals && window.UnamStatModals.openFormulario()">Formulario KaTeX</button>' +
          '</div>'
        : '';

      const unitsHTML = (ctx.unidades || []).map(function (u) {
        const topicsHTML = (u.paginas || []).map(function (p) {
          const temChips = (p.tematica || []).map(function (t) {
            return '<li class="tematica-chip">' + escapeHTML(t) + '</li>';
          }).join('');
          const aprendizajesHTML = (p.aprendizajes && p.aprendizajes.length)
            ? '<h3 class="h6 fw-bold">Aprendizajes oficiales 2024</h3><ul class="small">' +
                p.aprendizajes.map(function (a) { return '<li class="mb-2">' + escapeHTML(a) + '</li>'; }).join('') +
              '</ul>'
            : '';
          const modalId = escapeHTML(p.modalId);
          return (
            '<div class="col-md-6 col-lg-4 js-topic-item" data-search-text="' + escapeHTML(p.searchBlob) + '">' +
              '<div class="topic-row-card">' +
                '<div>' +
                  '<div class="d-flex flex-wrap justify-content-between align-items-center gap-1 mb-2">' +
                    '<span class="badge-unam-navy">Tema ' + escapeHTML(p.orden) + '</span>' +
                    '<span class="file-consecutivo-badge">' + escapeHTML(p.archivo) + '</span>' +
                  '</div>' +
                  '<h3 class="h6 fw-bold mb-2" style="color: var(--unam-navy);">' + escapeHTML(p.titulo) + '</h3>' +
                '</div>' +
                '<div class="pt-2 border-top mt-2">' +
                  '<div class="d-flex flex-wrap gap-2">' +
                    '<button type="button" class="btn btn-unam-outline btn-sm" data-bs-toggle="modal" data-bs-target="#' + modalId + '">Temática y aprendizajes</button>' +
                    '<a href="' + escapeHTML(p.archivo) + '" class="btn btn-unam-primary btn-sm flex-grow-1">Abrir lección ' + escapeHTML(p.orden) + ' &rarr;</a>' +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<div class="modal fade" id="' + modalId + '" tabindex="-1" aria-labelledby="' + modalId + '-title" aria-hidden="true">' +
                '<div class="modal-dialog modal-dialog-scrollable modal-lg modal-dialog-centered">' +
                  '<div class="modal-content">' +
                    '<div class="modal-header">' +
                      '<div><span class="badge-unam-navy mb-2">Tema ' + escapeHTML(p.orden) + '</span><h2 class="modal-title h5 mb-0" id="' + modalId + '-title">' + escapeHTML(p.titulo) + '</h2></div>' +
                      '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>' +
                    '</div>' +
                    '<div class="modal-body"><div class="tematica-priority-label">Temática prioritaria</div><ul class="tematica-chip-list mb-4">' + temChips + '</ul>' + aprendizajesHTML + '</div>' +
                    '<div class="modal-footer"><button type="button" class="btn btn-unam-primary" data-bs-dismiss="modal">Cerrar</button></div>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>'
          );
        }).join('');

        return (
          '<article class="unit-section-card" id="unidad-' + u.numero + '" data-unit-card="' + u.numero + '">' +
            '<div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3 pb-2 border-bottom">' +
              '<div>' +
                '<span class="badge-unam-navy me-2">Unidad ' + u.numero + '</span>' +
                '<span class="badge-unam-gold">' + u.horas + ' horas &middot; ' + (u.paginas || []).length + ' temas</span>' +
                '<h2 class="h4 mt-2 mb-1">' + escapeHTML(u.titulo) + '</h2>' +
                (u.proposito ? '<p class="small text-secondary mb-0">' + escapeHTML(u.proposito) + '</p>' : '') +
              '</div>' +
            '</div>' +
            '<div class="row g-3">' + topicsHTML + '</div>' +
          '</article>'
        );
      }).join('');

      return (
        '<section class="hero-tematico"><div class="container">' +
          '<div class="row align-items-center gy-4">' +
            '<div class="col-lg-8">' +
              '<div class="hero-kicker"><span>ENCCH &middot; UNAM</span><span>&bull;</span><span>' + escapeHTML(ctx.semestre) + '</span><span>&bull;</span><span>' + ctx.horas_totales + ' horas</span></div>' +
              '<h1 class="display-6 fw-bold mb-2">' + escapeHTML(ctx.titulo) + '</h1>' +
              '<p class="text-secondary mb-3">' + escapeHTML(ctx.plan_estudios) + ' &middot; ' + escapeHTML(ctx.area) + '</p>' +
              '<div class="d-flex flex-wrap gap-2 mb-3">' +
                '<span class="badge-unam-navy">' + (ctx.unidades || []).length + ' Unidades</span>' +
                '<span class="badge-unam-gold">' + ctx.totalPaginasTematicas + ' Temas Consecutivos</span>' +
                (ctx.firstLessonHref ? '<a href="' + escapeHTML(ctx.firstLessonHref) + '" class="btn btn-unam-primary btn-sm">Comenzar Tema 1.1 &rarr;</a>' : '') +
              '</div>' +
              statButtons +
            '</div>' +
            '<div class="col-lg-4">' +
              '<div class="tematica-priority-panel">' +
                '<div class="tematica-priority-label">Buscador por Temática</div>' +
                '<p class="small text-muted mb-2">Filtra al instante las unidades y archivos por cualquier concepto de la temática:</p>' +
                '<div class="input-group input-group-sm">' +
                  '<input type="search" id="subjectTematicaSearch" class="form-control" placeholder="Ej. ' + escapeHTML(ctx.ejemploBusqueda) + '" autocomplete="off">' +
                  '<button class="btn btn-unam-outline" type="button" id="btnClearSubjectSearch">Limpiar</button>' +
                '</div>' +
                '<div id="subjectSearchStatus" class="form-text mt-2 text-muted">Mostrando ' + ctx.totalPaginasTematicas + ' temas organizados por unidad.</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="d-flex flex-wrap gap-2 mt-4 pt-3 border-top">' + unitsNav + '</div>' +
        '</div></section>' +
        '<section class="py-4"><div class="container">' +
          '<div id="subjectEmptyFilterAlert" class="callout-box callout-contexto d-none"><div class="callout-header">Sin coincidencias en las temáticas</div><p class="small mb-0">No se encontraron temas con ese criterio.</p></div>' +
          unitsHTML +
        '</div></section>'
      );
    }

    if (templateKey === 'lesson-hero-tematico') {
      const temChips = (ctx.tematica || []).map(function (t) {
        return '<li class="tematica-chip">' + escapeHTML(t) + '</li>';
      }).join('');
      const aprendizajesHTML = (ctx.aprendizajes && ctx.aprendizajes.length)
        ? '<h3 class="h6 fw-bold">Aprendizajes oficiales 2024</h3><ul class="small">' +
            ctx.aprendizajes.map(function (a) { return '<li class="mb-2">' + escapeHTML(a) + '</li>'; }).join('') +
          '</ul>'
        : '';
      const sibHTML = (ctx.unidadPaginas || []).map(function (sib) {
        return '<a href="' + escapeHTML(sib.archivo) + '" class="btn btn-sm ' + (sib.esActual ? 'btn-unam-primary' : 'btn-unam-outline') + '">' + escapeHTML(sib.orden) + '</a>';
      }).join('');
      return (
        '<section class="hero-tematico"><div class="container">' +
          '<div class="row align-items-start gy-4">' +
            '<div class="col-lg-7">' +
              '<div class="hero-kicker"><span>' + escapeHTML(ctx.asignaturaTitulo) + '</span><span>&bull;</span><span>Unidad ' + ctx.unidadNumero + ' (' + ctx.unidadHoras + ' h)</span><span>&bull;</span><span>Tema ' + escapeHTML(ctx.orden) + '</span></div>' +
              '<h1 class="h2 fw-bold mb-2">' + escapeHTML(ctx.titulo) + '</h1>' +
              '<p class="small text-secondary mb-3"><strong>Unidad ' + ctx.unidadNumero + ':</strong> ' + escapeHTML(ctx.unidadTitulo) + '</p>' +
              '<div class="d-flex flex-wrap align-items-center gap-2">' +
                '<span class="badge-unam-navy">Consecutivo ' + escapeHTML(ctx.orden) + '</span>' +
                '<span class="file-consecutivo-badge">' + escapeHTML(ctx.archivo) + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="col-lg-5">' +
              '<div class="tematica-priority-panel">' +
                '<div class="tematica-priority-label">Temática Prioritaria del Tema ' + escapeHTML(ctx.orden) + '</div>' +
                '<button type="button" class="btn btn-unam-outline btn-sm" data-bs-toggle="modal" data-bs-target="#lessonTematicaModal">Ver temáticas y aprendizajes</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="d-flex flex-wrap align-items-center gap-2 mt-3 pt-3 border-top">' +
            '<span class="small fw-bold text-muted me-1">Temas de Unidad ' + ctx.unidadNumero + ':</span>' + sibHTML +
          '</div>' +
        '</div>' +
        '<div class="modal fade" id="lessonTematicaModal" tabindex="-1" aria-labelledby="lessonTematicaModalTitle" aria-hidden="true">' +
          '<div class="modal-dialog modal-dialog-scrollable modal-lg modal-dialog-centered">' +
            '<div class="modal-content">' +
              '<div class="modal-header"><div><span class="badge-unam-navy mb-2">Tema ' + escapeHTML(ctx.orden) + '</span><h2 class="modal-title h5 mb-0" id="lessonTematicaModalTitle">Temáticas y aprendizajes</h2></div><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button></div>' +
              '<div class="modal-body"><div class="tematica-priority-label">Temática prioritaria</div><ul class="tematica-chip-list mb-4">' + temChips + '</ul>' + aprendizajesHTML + '</div>' +
              '<div class="modal-footer"><button type="button" class="btn btn-unam-primary" data-bs-dismiss="modal">Cerrar</button></div>' +
            '</div>' +
          '</div>' +
        '</div></section>'
      );
    }

    return '';
  }

  function renderTemplate(templateKeyOrSelector, targetSelector, data, helpers) {
    const targetEl = typeof targetSelector === 'string'
      ? document.querySelector(targetSelector)
      : targetSelector;
    if (!targetEl) return false;

    const contextData = Object.assign(
      {
        basePath: resolveBasePath(),
        asignaturaId: (data && data.asignatura_id) || 'estadistica-2'
      },
      data || {}
    );

    const tmpl = getCompiledJsRenderTemplate(templateKeyOrSelector);
    if (tmpl) {
      targetEl.innerHTML = tmpl.render(contextData, helpers || {});
    } else {
      const fallback = renderFallbackHTML(templateKeyOrSelector, contextData);
      if (!fallback) return false;
      targetEl.innerHTML = fallback;
    }

    renderMath(targetEl);
    return true;
  }

  function renderMath(rootElement) {
    const scope = rootElement || document.body;
    if (!scope || !window.katex) return;

    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(scope, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '\\[', right: '\\]', display: true },
            { left: '\\(', right: '\\)', display: false },
            { left: '$', right: '$', display: false }
          ],
          throwOnError: false
        });
      } catch (err) {
        // Ignorar errores de sintaxis en expresiones aisladas
      }
    }

    scope.querySelectorAll('[data-katex]').forEach(function (node) {
      const expr = node.getAttribute('data-katex');
      const displayMode = node.getAttribute('data-katex-display') === 'true';
      if (!expr) return;
      try {
        window.katex.render(expr, node, {
          throwOnError: false,
          displayMode: displayMode
        });
      } catch (err) {
        node.textContent = expr;
      }
    });
  }

  function getExercisesState() {
    try {
      const raw = window.localStorage.getItem(EXERCISES_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (err) {
      return {};
    }
  }

  function saveExerciseAttempt(exerciseId, attemptPayload) {
    if (!exerciseId) return;
    try {
      const state = getExercisesState();
      state[exerciseId] = Object.assign(
        { updatedAt: new Date().toISOString() },
        state[exerciseId] || {},
        attemptPayload || {}
      );
      window.localStorage.setItem(EXERCISES_STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      // Ignorar si localStorage está restringido
    }
  }

  function bindInteractiveExercises(rootElement) {
    const scope = rootElement || document;
    const saved = getExercisesState();

    scope.querySelectorAll('[data-exercise-id]').forEach(function (box) {
      const exId = box.getAttribute('data-exercise-id');
      const input = box.querySelector('.js-exercise-input');
      const checkBtn = box.querySelector('.js-exercise-check');
      const feedback = box.querySelector('.js-exercise-feedback');

      if (input && saved[exId] && typeof saved[exId].lastValue !== 'undefined') {
        input.value = saved[exId].lastValue;
        if (feedback && saved[exId].feedbackText) {
          feedback.textContent = saved[exId].feedbackText;
          feedback.className = 'js-exercise-feedback small mt-2 fw-semibold ' +
            (saved[exId].isCorrect ? 'text-success' : 'text-danger');
        }
      }

      if (checkBtn && input && !checkBtn.dataset.bound) {
        checkBtn.dataset.bound = 'true';
        checkBtn.addEventListener('click', function () {
          const expectedRaw = box.getAttribute('data-expected');
          const tolerance = parseFloat(box.getAttribute('data-tolerance') || '0.02');
          const userValRaw = (input.value || '').trim().replace(',', '.');

          if (!userValRaw) {
            if (feedback) {
              feedback.textContent = 'Ingresa una respuesta antes de verificar.';
              feedback.className = 'js-exercise-feedback small mt-2 fw-semibold text-warning';
            }
            return;
          }

          let isCorrect = false;
          const expectedNum = parseFloat(expectedRaw);
          const userNum = parseFloat(userValRaw);

          if (!Number.isNaN(expectedNum) && !Number.isNaN(userNum)) {
            isCorrect = Math.abs(userNum - expectedNum) <= tolerance;
          } else {
            isCorrect = userValRaw.toLowerCase() === String(expectedRaw || '').trim().toLowerCase();
          }

          const msg = isCorrect
            ? 'Respuesta verificada correctamente. Consulta el despliegue paso a paso para confirmar tu procedimiento.'
            : 'El valor ingresado no coincide con el resultado esperado. Revisa la fórmula, la sustitución y vuelve a intentar.';

          if (feedback) {
            feedback.textContent = msg;
            feedback.className = 'js-exercise-feedback small mt-2 fw-semibold ' +
              (isCorrect ? 'text-success' : 'text-danger');
          }

          saveExerciseAttempt(exId, {
            lastValue: input.value,
            isCorrect: isCorrect,
            feedbackText: msg
          });
        });
      }
    });
  }

  function bindSubjectTematicaFilter(container, totalCount) {
    const input = container.querySelector('#subjectTematicaSearch');
    const clearBtn = container.querySelector('#btnClearSubjectSearch');
    const status = container.querySelector('#subjectSearchStatus');
    const emptyAlert = container.querySelector('#subjectEmptyFilterAlert');
    const items = Array.from(container.querySelectorAll('.js-topic-item'));
    const unitCards = Array.from(container.querySelectorAll('[data-unit-card]'));

    function applyFilter() {
      const q = normalizeText(input ? input.value.trim() : '');
      let visibleTopics = 0;

      items.forEach(function (item) {
        const text = normalizeText(item.getAttribute('data-search-text') || item.textContent);
        const match = !q || text.indexOf(q) !== -1;
        item.classList.toggle('d-none', !match);
        if (match) visibleTopics++;
      });

      unitCards.forEach(function (uc) {
        const hasVisible = uc.querySelectorAll('.js-topic-item:not(.d-none)').length > 0;
        uc.classList.toggle('d-none', !hasVisible);
      });

      if (emptyAlert) emptyAlert.classList.toggle('d-none', visibleTopics > 0);
      if (status) {
        status.textContent = q
          ? 'Coincidencias temáticas encontradas: ' + visibleTopics + ' de ' + totalCount + '.'
          : 'Mostrando ' + totalCount + ' temas organizados por unidad.';
      }
    }

    if (input) input.addEventListener('input', applyFilter);
    if (clearBtn && input) {
      clearBtn.addEventListener('click', function () {
        input.value = '';
        applyFilter();
        input.focus();
      });
    }
  }

  function prepareSubjectIndexModel(data) {
    const flatPages = [];
    const unidades = (data.unidades || []).map(function (u) {
      const paginas = (u.paginas || []).map(function (p) {
        const blob = [p.orden, p.archivo, p.titulo, u.titulo]
          .concat(p.tematica || [])
          .concat(p.aprendizajes || [])
          .join(' ');
        const enriched = Object.assign({}, p, {
          searchBlob: blob,
          modalId: 'tematica-' + p.archivo.replace(/[^a-zA-Z0-9_-]/g, '-')
        });
        flatPages.push(enriched);
        return enriched;
      });
      return Object.assign({}, u, { paginas: paginas });
    });

    const firstTopic = flatPages[0] ? flatPages[0].archivo : '';
    const sampleTematica = flatPages[0] && flatPages[0].tematica && flatPages[0].tematica[0]
      ? flatPages[0].tematica[0].split(' ').slice(0, 2).join(' ')
      : 'función';

    return Object.assign({}, data, {
      unidades: unidades,
      totalPaginasTematicas: flatPages.length,
      firstLessonHref: firstTopic,
      esEstadistica: data.asignatura_id === 'estadistica-1' || data.asignatura_id === 'estadistica-2',
      ejemploBusqueda: sampleTematica
    });
  }

  function hydrateLessonFromJSON(container, data) {
    const meta = window.PAGE_META || {};
    const pathBasename = window.location.pathname.replace(/\\/g, '/').split('/').pop() || '';
    const targetFile = meta.lessonFile || container.getAttribute('data-lesson-file') || pathBasename;

    const flatList = [];
    let foundUnit = null;
    let foundPage = null;

    (data.unidades || []).forEach(function (u) {
      (u.paginas || []).forEach(function (p) {
        flatList.push({ unit: u, page: p });
        if (p.archivo === targetFile || (meta.lessonNum && p.orden === meta.lessonNum)) {
          foundUnit = u;
          foundPage = p;
        }
      });
    });

    if (!foundPage || !foundUnit) return;

    const idx = flatList.findIndex(function (entry) {
      return entry.page.archivo === foundPage.archivo;
    });
    const prevEntry = idx > 0 ? flatList[idx - 1] : null;
    const nextEntry = idx >= 0 && idx < flatList.length - 1 ? flatList[idx + 1] : null;

    const unidadPaginas = (foundUnit.paginas || []).map(function (p) {
      return Object.assign({}, p, { esActual: p.archivo === foundPage.archivo });
    });

    const payload = {
      asignaturaId: data.asignatura_id,
      asignaturaTitulo: data.titulo,
      unidadNumero: foundUnit.numero,
      unidadTitulo: foundUnit.titulo,
      unidadHoras: foundUnit.horas,
      orden: foundPage.orden,
      archivo: foundPage.archivo,
      titulo: foundPage.titulo,
      tematica: foundPage.tematica || [],
      aprendizajes: foundPage.aprendizajes || [],
      unidadPaginas: unidadPaginas,
      esEstadistica: data.asignatura_id === 'estadistica-1' || data.asignatura_id === 'estadistica-2'
    };

    renderTemplate('lesson-hero-tematico', container, payload);

    // Actualizar navegación secuencial en Bloque 7 automáticamente desde el JSON
    if (window.UnamFooter && typeof window.UnamFooter.render === 'function') {
      window.UnamFooter.render({
        pageType: 'lesson',
        subjectId: data.asignatura_id,
        lessonSlug: foundPage.archivo,
        lessonTitle: foundPage.titulo,
        prevHref: prevEntry ? prevEntry.page.archivo : 'index.html',
        prevTitle: prevEntry ? prevEntry.page.orden + ' · ' + prevEntry.page.titulo : 'Índice de ' + data.titulo,
        nextHref: nextEntry ? nextEntry.page.archivo : 'index.html',
        nextTitle: nextEntry ? nextEntry.page.orden + ' · ' + nextEntry.page.titulo : 'Finalizar y volver al Índice'
      });
    }
  }

  async function hydrateDynamicSubjectContainers() {
    const dynamicTargets = Array.from(document.querySelectorAll('[data-json-source]'));
    for (let i = 0; i < dynamicTargets.length; i++) {
      const container = dynamicTargets[i];
      const src = container.getAttribute('data-json-source');
      const tplKey = container.getAttribute('data-template-id');
      if (!src) continue;
      try {
        const data = await fetchJSON(src);
        if (tplKey === 'subject-index-view') {
          const model = prepareSubjectIndexModel(data);
          renderTemplate('subject-index-view', container, model);
          bindSubjectTematicaFilter(container, model.totalPaginasTematicas);
          if (window.UnamFooter && typeof window.UnamFooter.render === 'function' && model.firstLessonHref) {
            window.UnamFooter.render({
              pageType: 'subject-index',
              subjectId: data.asignatura_id,
              firstLessonHref: model.firstLessonHref
            });
          }
        } else if (tplKey === 'lesson-hero-tematico') {
          hydrateLessonFromJSON(container, data);
        } else if (tplKey) {
          const payload = tplKey === 'estadistica-2-extras' && data && data.extras
            ? Object.assign({}, data.extras, { asignatura_id: data.asignatura_id || 'estadistica-2' })
            : data;
          renderTemplate(tplKey, container, payload);
        }
      } catch (err) {
        container.innerHTML =
          '<div class="callout-box callout-alerta">' +
          '<div class="callout-header">Aviso de carga curricular</div>' +
          '<p class="small mb-0">No fue posible cargar dinámicamente el archivo <code>' + escapeHTML(src) + '</code>. Verifica que el sitio se ejecute mediante servidor HTTP local o GitHub Pages.</p>' +
          '</div>';
      }
    }
  }

  function bootstrapApp() {
    normalizeLegacyLinks();
    renderMath(document.body);
    bindInteractiveExercises(document);
    hydrateDynamicSubjectContainers();

    document.addEventListener('unam:classroom-updated', function () {
      if (typeof window.filterPortalCards === 'function') {
        window.filterPortalCards();
      }
    });
  }

  window.UnamApp = {
    EXERCISES_STORAGE_KEY: EXERCISES_STORAGE_KEY,
    JS_RENDER_TEMPLATES: JS_RENDER_TEMPLATES,
    resolveBasePath: resolveBasePath,
    fetchJSON: fetchJSON,
    renderTemplate: renderTemplate,
    renderMath: renderMath,
    getExercisesState: getExercisesState,
    saveExerciseAttempt: saveExerciseAttempt,
    bindInteractiveExercises: bindInteractiveExercises,
    init: bootstrapApp
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrapApp);
  } else {
    bootstrapApp();
  }
})(window, document);
