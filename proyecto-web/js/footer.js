/**
 * ==========================================================================
 * BLOQUE 7: Navegación Secuencial Relativa y Pie Institucional Oficial
 * Archivo: proyecto-web/js/footer.js
 * Documento Rector: 0056.5 v1.0 | Plataforma Unificada Programas 2024
 * Autoría: Prof. Pedro Ernesto Nequiz Medina — UNAM CCH Plantel Oriente | NEQUIZ
 * ==========================================================================
 */

(function (window, document) {
  'use strict';

  const PROGRESS_STORAGE_KEY = 'unam_cch_2024_reading_progress';

  function resolveBasePath(container) {
    if (window.UnamHeader && typeof window.UnamHeader.resolveBasePath === 'function') {
      return window.UnamHeader.resolveBasePath(container);
    }
    if (window.PAGE_META && typeof window.PAGE_META.basePath === 'string') {
      return window.PAGE_META.basePath;
    }
    if (container && container.dataset.basePath) {
      return container.dataset.basePath;
    }
    const pathname = window.location.pathname.replace(/\\/g, '/');
    return pathname.indexOf('/pages/') !== -1 ? '../../' : './';
  }

  function recordVisitedLesson(meta) {
    if (!meta || meta.pageType !== 'lesson' || !meta.subjectId || !meta.lessonSlug) return;
    try {
      const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
      const data = raw ? JSON.parse(raw) : {};
      if (!data[meta.subjectId]) data[meta.subjectId] = {};
      data[meta.subjectId][meta.lessonSlug] = {
        visitedAt: new Date().toISOString().slice(0, 10),
        title: meta.lessonTitle || meta.lessonSlug
      };
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      // Ignorar si localStorage no está disponible
    }
  }

  function getNequizMarkSVG() {
    return (
      '<svg width="26" height="26" viewBox="0 0 36 36" role="img" aria-label="Isotipo NEQUIZ">' +
      '<rect x="2" y="2" width="32" height="32" rx="7" fill="#001942" stroke="#C9A227" stroke-width="2"/>' +
      '<path d="M10 25 L10 11 L18 25 L18 11 M22 11 L27 18 L22 25 M27 11 L22 18 L27 25" fill="none" stroke="#C9A227" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>'
    );
  }

  function buildSequentialNavHTML(basePath, meta) {
    if (!meta || meta.pageType === 'portal') {
      return '';
    }

    const subjectIndexHref = meta.subjectId
      ? basePath + 'pages/' + meta.subjectId + '/index.html'
      : basePath + 'index.html';

    if (meta.pageType === 'subject-index') {
      const firstLessonHref = meta.firstLessonHref || '';
      if (!firstLessonHref) return '';
      return (
        '<section class="seq-nav-section" aria-label="Inicio de recorrido curricular">' +
        '<div class="container d-flex flex-wrap justify-content-between align-items-center gap-3">' +
        '<a href="' + basePath + 'index.html" class="btn btn-unam-outline">&larr; Volver al Portal de Asignaturas</a>' +
        '<a href="' + firstLessonHref + '" class="btn btn-unam-primary">Comenzar Unidad 1 (Tema 1.1) &rarr;</a>' +
        '</div>' +
        '</section>'
      );
    }

    const prevHref = meta.prevHref || subjectIndexHref;
    const prevLabel = meta.prevTitle || 'Índice de la Asignatura';
    const nextHref = meta.nextHref || subjectIndexHref;
    const nextLabel = meta.nextTitle || 'Finalizar y volver al Índice';

    return (
      '<section class="seq-nav-section" aria-label="Navegación secuencial entre lecciones">' +
      '<div class="container">' +
      '<div class="seq-nav-grid">' +
      '<a href="' + prevHref + '" class="btn-seq-nav is-prev">' +
      '<span class="btn-seq-direction">&larr; Lección Anterior</span>' +
      '<span class="btn-seq-label">' + prevLabel + '</span>' +
      '</a>' +
      '<div class="text-center">' +
      '<a href="' + subjectIndexHref + '" class="btn btn-unam-outline btn-sm">Índice de Materia</a>' +
      '</div>' +
      '<a href="' + nextHref + '" class="btn-seq-nav is-next">' +
      '<span class="btn-seq-direction">Siguiente Lección &rarr;</span>' +
      '<span class="btn-seq-label">' + nextLabel + '</span>' +
      '</a>' +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  function renderFooter(overrideMeta) {
    const container = document.getElementById('global-footer');
    if (!container) return;

    const basePath = resolveBasePath(container);
    const ds = container.dataset || {};
    const meta = Object.assign(
      {
        pageType: ds.pageType || 'lesson',
        subjectId: ds.subject || '',
        lessonSlug: ds.lessonSlug || '',
        lessonTitle: ds.lessonTitle || '',
        prevHref: ds.prevHref || '',
        prevTitle: ds.prevTitle || '',
        nextHref: ds.nextHref || '',
        nextTitle: ds.nextTitle || '',
        firstLessonHref: ds.firstLessonHref || '',
        updatedDate: ds.updatedDate || 'Diciembre 2026 · Programas de Estudio 2024 (ENCCH-UNAM)'
      },
      window.PAGE_META || {},
      overrideMeta || {}
    );

    recordVisitedLesson(meta);

    container.innerHTML =
      buildSequentialNavHTML(basePath, meta) +
      '<footer class="footer-unam" role="contentinfo">' +
      '<div class="container">' +
      '<div class="row gy-3 align-items-center">' +
      '<div class="col-lg-7">' +
      '<p class="fw-bold mb-1 text-white">Universidad Nacional Autónoma de México · Escuela Nacional Colegio de Ciencias y Humanidades</p>' +
      '<p class="mb-1 text-light">Plantel Oriente · Área de Matemáticas · Plataforma Educativa Digital (Plan de Estudios 2024)</p>' +
      '<p class="mb-0 small text-white-50">Actualización curricular: ' + meta.updatedDate + '</p>' +
      '</div>' +
      '<div class="col-lg-5 text-lg-end">' +
      '<div class="d-inline-flex align-items-center gap-2 justify-content-lg-end mb-1">' +
      getNequizMarkSVG() +
      '<span class="fw-semibold text-white">Prof. Pedro Ernesto Nequiz Medina</span>' +
      '</div>' +
      '<p class="mb-1 small">' +
      '<a href="mailto:pedro.nequizmedina@cch.unam.mx">pedro.nequizmedina@cch.unam.mx</a> · <span class="text-warning fw-semibold">NEQUIZ</span>' +
      '</p>' +
      '<p class="mb-0 small">' +
      '<a href="' + basePath + 'index.html">Portal Principal</a> &middot; ' +
      '<a href="#global-header">Volver arriba &uarr;</a>' +
      '</p>' +
      '</div>' +
      '</div>' +
      '<hr class="footer-divider">' +
      '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 small text-white-50">' +
      '<span>Material didáctico de acceso abierto para la comunidad estudiantil y docente del CCH.</span>' +
      '<span>HTML5 Semántico &middot; Bootstrap 5 &middot; jsrender &middot; KaTeX &middot; SVG Nativo</span>' +
      '</div>' +
      '</div>' +
      '</footer>';
  }

  window.UnamFooter = {
    PROGRESS_STORAGE_KEY: PROGRESS_STORAGE_KEY,
    render: renderFooter
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      renderFooter();
    });
  } else {
    renderFooter();
  }
})(window, document);
