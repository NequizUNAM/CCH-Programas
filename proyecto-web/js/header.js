/**
 * ==========================================================================
 * BLOQUE 1: Encabezado Institucional Global, Breadcrumbs y Selector Global
 * Archivo: proyecto-web/js/header.js
 * Documento Rector: 0056.5 v1.0 | Plataforma Unificada Programas 2024
 * Autoría: Prof. Pedro Ernesto Nequiz Medina — UNAM CCH Plantel Oriente | NEQUIZ
 * ==========================================================================
 */

(function (window, document) {
  'use strict';

  const STORAGE_CLASSROOM_KEY = 'unam_cch_2024_classroom_state';
  const DEFAULT_TEACHER_PIN = 'cch2024';

  const SUBJECTS_CATALOG = [
    {
      id: 'matematicas-1',
      shortTitle: 'Matemáticas I',
      title: 'Matemáticas I',
      semester: '1.º Semestre',
      hours: '80 h',
      unitsCount: 4,
      pagesCount: 20,
      area: 'matematicas',
      areaLabel: 'Matemáticas',
      path: 'pages/matematicas-1/index.html',
      firstLesson: 'pages/matematicas-1/u1-01-significado-numeros-mcm-mcd.html'
    },
    {
      id: 'matematicas-2',
      shortTitle: 'Matemáticas II',
      title: 'Matemáticas II',
      semester: '2.º Semestre',
      hours: '80 h',
      unitsCount: 4,
      pagesCount: 19,
      area: 'matematicas',
      areaLabel: 'Matemáticas',
      path: 'pages/matematicas-2/index.html',
      firstLesson: 'pages/matematicas-2/u1-01-problemas-ecuaciones-cuadraticas-planteamiento.html'
    },
    {
      id: 'matematicas-3',
      shortTitle: 'Matemáticas III',
      title: 'Matemáticas III',
      semester: '3.º Semestre',
      hours: '80 h',
      unitsCount: 5,
      pagesCount: 19,
      area: 'matematicas',
      areaLabel: 'Matemáticas',
      path: 'pages/matematicas-3/index.html',
      firstLesson: 'pages/matematicas-3/u1-01-razones-trigonometricas-triangulo-rectangulo.html'
    },
    {
      id: 'matematicas-4',
      shortTitle: 'Matemáticas IV',
      title: 'Matemáticas IV',
      semester: '4.º Semestre',
      hours: '80 h',
      unitsCount: 4,
      pagesCount: 17,
      area: 'matematicas',
      areaLabel: 'Matemáticas',
      path: 'pages/matematicas-4/index.html',
      firstLesson: 'pages/matematicas-4/u1-01-relacion-funcion-dominio-codominio-rango.html'
    },
    {
      id: 'estadistica-1',
      shortTitle: 'Estadística I',
      title: 'Estadística y Probabilidad I',
      semester: '5.º Semestre',
      hours: '64 h',
      unitsCount: 3,
      pagesCount: 12,
      area: 'estadistica',
      areaLabel: 'Estadística',
      path: 'pages/estadistica-1/index.html',
      firstLesson: 'pages/estadistica-1/u1-01-nociones-basicas.html'
    },
    {
      id: 'estadistica-2',
      shortTitle: 'Estadística II',
      title: 'Estadística y Probabilidad II',
      semester: '6.º Semestre',
      hours: '64 h',
      unitsCount: 3,
      pagesCount: 10,
      area: 'estadistica',
      areaLabel: 'Estadística',
      path: 'pages/estadistica-2/index.html',
      firstLesson: 'pages/estadistica-2/u1-01-variables-aleatorias-discretas.html'
    },
    {
      id: 'cibernetica-1',
      shortTitle: 'Cibernética I',
      title: 'Cibernética y Computación I',
      semester: '5.º Semestre',
      hours: '64 h',
      unitsCount: 3,
      pagesCount: 19,
      area: 'cibernetica',
      areaLabel: 'Cibernética',
      path: 'pages/cibernetica-1/index.html',
      firstLesson: 'pages/cibernetica-1/u1-01-concepto-antecedentes-cibernetica.html'
    },
    {
      id: 'cibernetica-2',
      shortTitle: 'Cibernética II',
      title: 'Cibernética y Computación II',
      semester: '6.º Semestre',
      hours: '64 h',
      unitsCount: 4,
      pagesCount: 19,
      area: 'cibernetica',
      areaLabel: 'Cibernética',
      path: 'pages/cibernetica-2/index.html',
      firstLesson: 'pages/cibernetica-2/u1-01-conceptos-principios-poo.html'
    }
  ];

  function resolveBasePath(container) {
    if (window.PAGE_META && typeof window.PAGE_META.basePath === 'string') {
      return window.PAGE_META.basePath;
    }
    if (container && container.dataset.basePath) {
      return container.dataset.basePath;
    }
    const pathname = window.location.pathname.replace(/\\/g, '/');
    return pathname.indexOf('/pages/') !== -1 ? '../../' : './';
  }

  function getClassroomState() {
    const defaultVisible = {};
    SUBJECTS_CATALOG.forEach(function (subj) {
      defaultVisible[subj.id] = true;
    });
    const defaultState = {
      teacherMode: false,
      pin: DEFAULT_TEACHER_PIN,
      visibleSubjects: defaultVisible,
      lockSolutions: false
    };
    try {
      const raw = window.localStorage.getItem(STORAGE_CLASSROOM_KEY);
      if (!raw) return defaultState;
      const parsed = JSON.parse(raw);
      return {
        teacherMode: Boolean(parsed.teacherMode),
        pin: typeof parsed.pin === 'string' && parsed.pin.trim() ? parsed.pin : DEFAULT_TEACHER_PIN,
        visibleSubjects: Object.assign({}, defaultState.visibleSubjects, parsed.visibleSubjects || {}),
        lockSolutions: Boolean(parsed.lockSolutions)
      };
    } catch (err) {
      return defaultState;
    }
  }

  function saveClassroomState(state) {
    try {
      window.localStorage.setItem(STORAGE_CLASSROOM_KEY, JSON.stringify(state));
    } catch (err) {
      // Ignorar si el almacenamiento local está restringido en navegador privado
    }
  }

  function getUnamEmblemSVG() {
    return (
      '<svg viewBox="0 0 48 48" role="img" aria-label="Escudo institucional UNAM">' +
      '<circle cx="24" cy="24" r="22" fill="#002663" stroke="#C9A227" stroke-width="2.5"/>' +
      '<path d="M12 15 L24 10 L36 15 L34 31 C32 36 24 39 24 39 C24 39 16 36 14 31 Z" fill="none" stroke="#C9A227" stroke-width="2"/>' +
      '<text x="24" y="27" text-anchor="middle" fill="#FFFFFF" font-family="Georgia, serif" font-size="9.5" font-weight="bold">UNAM</text>' +
      '</svg>'
    );
  }

  function getCchEmblemSVG() {
    return (
      '<svg viewBox="0 0 48 48" role="img" aria-label="Emblema Colegio de Ciencias y Humanidades">' +
      '<circle cx="24" cy="24" r="22" fill="#002663" stroke="#C9A227" stroke-width="2.5"/>' +
      '<polygon points="24,10 36,24 24,38 12,24" fill="none" stroke="#C9A227" stroke-width="2"/>' +
      '<text x="24" y="27" text-anchor="middle" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold">CCH</text>' +
      '</svg>'
    );
  }

  function getPageMetadata(container) {
    const meta = window.PAGE_META || {};
    const ds = (container && container.dataset) || {};
    return {
      pageType: meta.pageType || ds.pageType || 'lesson',
      subjectId: meta.subjectId || ds.subject || '',
      unitNumber: meta.unitNumber || ds.unit || '',
      unitTitle: meta.unitTitle || ds.unitTitle || '',
      lessonNum: meta.lessonNum || ds.lessonNum || '',
      lessonTitle: meta.lessonTitle || ds.lessonTitle || ''
    };
  }

  function buildBreadcrumbHTML(basePath, meta) {
    const currentSubject = SUBJECTS_CATALOG.find(function (s) {
      return s.id === meta.subjectId;
    });

    const items = [];
    if (meta.pageType === 'portal' || !currentSubject) {
      items.push(
        '<li class="breadcrumb-item active" aria-current="page">Inicio · Portal Programas de Estudio 2024</li>'
      );
    } else {
      items.push(
        '<li class="breadcrumb-item"><a href="' + basePath + 'index.html">Inicio</a></li>'
      );
      if (meta.pageType === 'subject-index') {
        items.push(
          '<li class="breadcrumb-item active" aria-current="page">' + currentSubject.title + '</li>'
        );
      } else {
        items.push(
          '<li class="breadcrumb-item"><a href="' + basePath + currentSubject.path + '">' + currentSubject.title + '</a></li>'
        );
        if (meta.unitNumber) {
          items.push(
            '<li class="breadcrumb-item"><a href="' + basePath + currentSubject.path + '#unidad-' + meta.unitNumber + '">Unidad ' + meta.unitNumber + '</a></li>'
          );
        }
        const activeLabel = meta.lessonNum
          ? 'Tema ' + meta.lessonNum + (meta.lessonTitle ? ': ' + meta.lessonTitle : '')
          : (meta.lessonTitle || 'Contenido temático');
        items.push(
          '<li class="breadcrumb-item active" aria-current="page">' + activeLabel + '</li>'
        );
      }
    }

    return (
      '<nav aria-label="Ruta de navegación" class="breadcrumb-unam">' +
      '<div class="container">' +
      '<ol class="breadcrumb">' + items.join('') + '</ol>' +
      '</div>' +
      '</nav>'
    );
  }

  function applyClassroomVisibility(state) {
    const currentState = state || getClassroomState();
    const visibleMap = currentState.visibleSubjects || {};

    // Ocultar/mostrar enlaces en menú global
    document.querySelectorAll('[data-subject-nav]').forEach(function (el) {
      const subjId = el.getAttribute('data-subject-nav');
      const isVisible = visibleMap[subjId] !== false;
      el.classList.toggle('d-none', !isVisible);
    });

    // Ocultar grupo de área si todas sus asignaturas están ocultas
    document.querySelectorAll('[data-area-nav]').forEach(function (areaEl) {
      const areaKey = areaEl.getAttribute('data-area-nav');
      const anyVisible = SUBJECTS_CATALOG.some(function (s) {
        return s.area === areaKey && visibleMap[s.id] !== false;
      });
      areaEl.classList.toggle('d-none', !anyVisible);
    });

    // Ocultar/mostrar tarjetas en el portal selector
    let hiddenCount = 0;
    document.querySelectorAll('[data-subject-card]').forEach(function (card) {
      const subjId = card.getAttribute('data-subject-card');
      const isVisible = visibleMap[subjId] !== false;
      card.classList.toggle('d-none', !isVisible);
      if (!isVisible) hiddenCount++;
    });

    const filterNotice = document.getElementById('classroom-filter-notice');
    if (filterNotice) {
      filterNotice.classList.toggle('d-none', hiddenCount === 0);
    }

    // Bloqueo de soluciones colapsables en aula si está activo
    document.querySelectorAll('.actividad-details').forEach(function (det) {
      if (currentState.lockSolutions) {
        det.removeAttribute('open');
        det.setAttribute('data-classroom-locked', 'true');
      } else {
        det.removeAttribute('data-classroom-locked');
      }
    });

    const triggerBtn = document.getElementById('btn-open-classroom-modal');
    if (triggerBtn) {
      triggerBtn.classList.toggle('is-teacher-active', currentState.teacherMode);
      const labelSpan = triggerBtn.querySelector('.classroom-btn-label');
      if (labelSpan) {
        labelSpan.textContent = currentState.teacherMode ? 'Aula: Docente' : 'Vista Aula';
      }
    }
  }

  function renderHeader() {
    const container = document.getElementById('global-header');
    if (!container) return;

    const basePath = resolveBasePath(container);
    const meta = getPageMetadata(container);
    const state = getClassroomState();

    const areaGroups = [
      { key: 'matematicas', label: 'Matemáticas I–IV' },
      { key: 'estadistica', label: 'Estadística I–II' },
      { key: 'cibernetica', label: 'Cibernética I–II' }
    ];

    const areaDropdownsHTML = areaGroups.map(function (grp) {
      const grpSubjects = SUBJECTS_CATALOG.filter(function (s) { return s.area === grp.key; });
      const isAreaActive = grpSubjects.some(function (s) { return s.id === meta.subjectId; });
      const itemsHTML = grpSubjects.map(function (subj) {
        const isActive = meta.subjectId === subj.id;
        const isHidden = state.visibleSubjects[subj.id] === false ? ' d-none' : '';
        return (
          '<li data-subject-nav="' + subj.id + '" class="' + isHidden.trim() + '">' +
            '<a class="dropdown-item' + (isActive ? ' active' : '') + '" href="' + basePath + subj.path + '">' +
              '<span>' + subj.title + '</span>' +
              '<span class="badge bg-light text-dark border">' + subj.semester + ' · ' + subj.unitsCount + ' U</span>' +
            '</a>' +
          '</li>'
        );
      }).join('');

      return (
        '<li class="nav-item dropdown" data-area-nav="' + grp.key + '">' +
          '<a class="nav-link dropdown-toggle' + (isAreaActive ? ' active' : '') + '" href="#" id="menuArea_' + grp.key + '" role="button" data-bs-toggle="dropdown" aria-expanded="false">' +
            grp.label +
          '</a>' +
          '<ul class="dropdown-menu dropdown-menu-end" aria-labelledby="menuArea_' + grp.key + '">' +
            itemsHTML +
          '</ul>' +
        '</li>'
      );
    }).join('');

    const dropdownItemsHTML = SUBJECTS_CATALOG.map(function (subj) {
      const isActive = meta.subjectId === subj.id;
      const isHidden = state.visibleSubjects[subj.id] === false ? ' d-none' : '';
      return (
        '<li data-subject-nav="' + subj.id + '" class="' + isHidden.trim() + '">' +
        '<a class="dropdown-item' + (isActive ? ' active' : '') + '" href="' + basePath + subj.path + '">' +
        '<span>' + subj.title + '</span>' +
        '<span class="badge bg-light text-dark border">' + subj.unitsCount + ' U · ' + subj.pagesCount + ' p.</span>' +
        '</a>' +
        '</li>'
      );
    }).join('');

    container.innerHTML =
      '<a href="#main-content" class="skip-link">Saltar al contenido principal</a>' +
      '<div class="site-header-wrapper">' +
      '<nav class="navbar navbar-expand-lg navbar-dark navbar-unam" aria-label="Navegación institucional principal">' +
      '<div class="container">' +
      '<a class="navbar-brand" href="' + basePath + 'index.html">' +
      '<span class="brand-emblems" aria-hidden="true">' +
      '<span class="brand-emblem-badge">' + getUnamEmblemSVG() + '</span>' +
      '<span class="brand-emblem-badge">' + getCchEmblemSVG() + '</span>' +
      '</span>' +
      '<span class="brand-title-group">' +
      '<span class="brand-title-main">Programas de Estudio 2024</span>' +
      '<span class="brand-title-sub">UNAM · ENCCH Plantel Oriente · Área de Matemáticas</span>' +
      '</span>' +
      '</a>' +
      '<button class="navbar-toggler border-warning" type="button" data-bs-toggle="collapse" data-bs-target="#navbarUnamContent" aria-controls="navbarUnamContent" aria-expanded="false" aria-label="Alternar menú de navegación">' +
      '<span class="navbar-toggler-icon"></span>' +
      '</button>' +
      '<div class="collapse navbar-collapse" id="navbarUnamContent">' +
      '<ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1 my-2 my-lg-0">' +
      '<li class="nav-item">' +
      '<a class="nav-link' + (meta.pageType === 'portal' ? ' active' : '') + '" href="' + basePath + 'index.html">Inicio</a>' +
      '</li>' +
      areaDropdownsHTML +
      '<li class="nav-item dropdown">' +
      '<a class="nav-link dropdown-toggle" href="#" id="selectorAsignaturasMenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">Todas (8)</a>' +
      '<ul class="dropdown-menu dropdown-menu-end" aria-labelledby="selectorAsignaturasMenu">' +
      dropdownItemsHTML +
      '</ul>' +
      '</li>' +
      '<li class="nav-item ms-lg-2 mt-2 mt-lg-0">' +
      '<button type="button" id="btn-open-classroom-modal" class="btn-classroom-trigger' + (state.teacherMode ? ' is-teacher-active' : '') + '" data-bs-toggle="modal" data-bs-target="#classroomControlModal" title="Control de visibilidad en laboratorio y aula">' +
      '<span aria-hidden="true">&#128274;</span>' +
      '<span class="classroom-btn-label">' + (state.teacherMode ? 'Aula: Docente' : 'Vista Aula') + '</span>' +
      '</button>' +
      '</li>' +
      '</ul>' +
      '</div>' +
      '</div>' +
      '</nav>' +
      buildBreadcrumbHTML(basePath, meta) +
      '</div>';

    // Evitar apertura de <details> bloqueados por modo aula
    document.addEventListener('click', function (ev) {
      const summary = ev.target.closest('.actividad-details summary');
      if (!summary) return;
      const details = summary.parentElement;
      if (details && details.getAttribute('data-classroom-locked') === 'true') {
        ev.preventDefault();
        window.alert('Las soluciones desplegables están pausadas temporalmente por el profesor en modo laboratorio.');
      }
    });

    applyClassroomVisibility(state);
  }

  window.UnamHeader = {
    SUBJECTS_CATALOG: SUBJECTS_CATALOG,
    STORAGE_CLASSROOM_KEY: STORAGE_CLASSROOM_KEY,
    DEFAULT_TEACHER_PIN: DEFAULT_TEACHER_PIN,
    resolveBasePath: resolveBasePath,
    getClassroomState: getClassroomState,
    saveClassroomState: saveClassroomState,
    applyClassroomVisibility: applyClassroomVisibility,
    render: renderHeader
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderHeader);
  } else {
    renderHeader();
  }
})(window, document);
