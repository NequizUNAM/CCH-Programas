/**
 * ==========================================================================
 * COMPONENTE TRANSVERSAL: Modal de Control de Visibilidad en Aula
 * Archivo: proyecto-web/js/auth-modal.js
 * Documento Rector: 0056.5 v1.0 | Plataforma Unificada Programas 2024
 * Autoría: Prof. Pedro Ernesto Nequiz Medina — UNAM CCH Plantel Oriente | NEQUIZ
 * ==========================================================================
 */

(function (window, document) {
  'use strict';

  function getCatalog() {
    if (window.UnamHeader && Array.isArray(window.UnamHeader.SUBJECTS_CATALOG)) {
      return window.UnamHeader.SUBJECTS_CATALOG;
    }
    return [
      { id: 'matematicas-1', title: 'Matemáticas I' },
      { id: 'matematicas-2', title: 'Matemáticas II' },
      { id: 'matematicas-3', title: 'Matemáticas III' },
      { id: 'matematicas-4', title: 'Matemáticas IV' },
      { id: 'estadistica-1', title: 'Estadística y Probabilidad I' },
      { id: 'estadistica-2', title: 'Estadística y Probabilidad II' },
      { id: 'cibernetica-1', title: 'Cibernética y Computación I' },
      { id: 'cibernetica-2', title: 'Cibernética y Computación II' }
    ];
  }

  function ensureModalMarkup() {
    if (document.getElementById('classroomControlModal')) {
      return document.getElementById('classroomControlModal');
    }

    const checkboxesHTML = getCatalog().map(function (subj, idx) {
      const marginClass = idx === getCatalog().length - 1 ? 'mb-3' : 'mb-1';
      return (
        '<div class="form-check ' + marginClass + '">' +
          '<input class="form-check-input js-subject-toggle" type="checkbox" value="' + subj.id + '" id="chkSubj_' + subj.id + '" checked>' +
          '<label class="form-check-label small" for="chkSubj_' + subj.id + '">' + subj.title + '</label>' +
        '</div>'
      );
    }).join('');

    const wrapper = document.createElement('div');
    wrapper.innerHTML =
      '<div class="modal fade" id="classroomControlModal" tabindex="-1" aria-labelledby="classroomControlModalLabel" aria-hidden="true">' +
        '<div class="modal-dialog modal-dialog-centered">' +
          '<div class="modal-content border-0 shadow">' +
            '<div class="modal-header text-white" style="background-color: var(--unam-navy); border-bottom: 3px solid var(--unam-gold);">' +
              '<h2 class="modal-title h5 text-white" id="classroomControlModalLabel">Control de Visibilidad en Aula</h2>' +
              '<button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Cerrar"></button>' +
            '</div>' +
            '<div class="modal-body">' +
              '<p class="small text-secondary mb-3">' +
                'Herramienta docente para enfocar las asignaturas visibles en el laboratorio de cómputo y gestionar las respuestas desplegables de autoevaluación.' +
              '</p>' +
              '<form id="classroomAuthForm" class="mb-3">' +
                '<label for="classroomPinInput" class="form-label fw-semibold small">Clave de acceso docente</label>' +
                '<div class="input-group">' +
                  '<input type="password" class="form-control" id="classroomPinInput" placeholder="Ingresa la clave de sesión" autocomplete="off">' +
                  '<button type="submit" class="btn btn-unam-primary">Desbloquear</button>' +
                '</div>' +
                '<div id="classroomAuthFeedback" class="form-text mt-1"></div>' +
              '</form>' +
              '<div id="classroomControlsPanel" class="border-top pt-3 d-none">' +
                '<p class="fw-bold small text-uppercase mb-2" style="color: var(--unam-navy);">Asignaturas visibles en menú y portal:</p>' +
                checkboxesHTML +
                '<div class="form-check form-switch mb-3">' +
                  '<input class="form-check-input" type="checkbox" role="switch" id="chkLockSolutions">' +
                  '<label class="form-check-label small fw-semibold" for="chkLockSolutions">Pausar soluciones desplegables en ejercicios</label>' +
                '</div>' +
                '<div class="d-flex justify-content-between gap-2">' +
                  '<button type="button" class="btn btn-sm btn-outline-danger" id="btnClassroomLogout">Cerrar sesión docente</button>' +
                  '<button type="button" class="btn btn-sm btn-unam-primary" id="btnClassroomSave" data-bs-dismiss="modal">Aplicar configuración</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    const modalNode = wrapper.firstElementChild;
    document.body.appendChild(modalNode);
    return modalNode;
  }

  function initAuthModal() {
    const modalEl = ensureModalMarkup();
    if (!modalEl || modalEl.dataset.authInitialized === 'true') return;
    modalEl.dataset.authInitialized = 'true';

    const authForm = modalEl.querySelector('#classroomAuthForm');
    const pinInput = modalEl.querySelector('#classroomPinInput');
    const authFeedback = modalEl.querySelector('#classroomAuthFeedback');
    const controlsPanel = modalEl.querySelector('#classroomControlsPanel');
    const subjectCheckboxes = Array.from(modalEl.querySelectorAll('.js-subject-toggle'));
    const chkLockSolutions = modalEl.querySelector('#chkLockSolutions');
    const btnClassroomSave = modalEl.querySelector('#btnClassroomSave');
    const btnClassroomLogout = modalEl.querySelector('#btnClassroomLogout');

    function getState() {
      if (window.UnamHeader && typeof window.UnamHeader.getClassroomState === 'function') {
        return window.UnamHeader.getClassroomState();
      }
      const defaultVisible = {};
      getCatalog().forEach(function (subj) { defaultVisible[subj.id] = true; });
      return {
        teacherMode: Boolean(false),
        pin: 'cch2024',
        visibleSubjects: defaultVisible,
        lockSolutions: false
      };
    }

    function saveAndApply(state) {
      if (window.UnamHeader) {
        window.UnamHeader.saveClassroomState(state);
        window.UnamHeader.applyClassroomVisibility(state);
      }
      document.dispatchEvent(new CustomEvent('unam:classroom-updated', { detail: state }));
    }

    function syncModalUI() {
      const state = getState();
      if (controlsPanel) {
        controlsPanel.classList.toggle('d-none', !state.teacherMode);
      }
      subjectCheckboxes.forEach(function (chk) {
        chk.checked = state.visibleSubjects[chk.value] !== false;
      });
      if (chkLockSolutions) {
        chkLockSolutions.checked = Boolean(state.lockSolutions);
      }
      if (authFeedback) {
        if (state.teacherMode) {
          authFeedback.textContent = 'Sesión docente activa en este navegador.';
          authFeedback.className = 'form-text mt-1 text-success fw-semibold';
        } else {
          authFeedback.textContent = '';
          authFeedback.className = 'form-text mt-1';
        }
      }
    }

    if (authForm) {
      authForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        const state = getState();
        const entered = (pinInput && pinInput.value ? pinInput.value : '').trim();
        if (entered === state.pin) {
          state.teacherMode = true;
          saveAndApply(state);
          if (pinInput) pinInput.value = '';
          syncModalUI();
        } else if (authFeedback) {
          authFeedback.textContent = 'Clave incorrecta. Verifica la contraseña de laboratorio.';
          authFeedback.className = 'form-text mt-1 text-danger fw-semibold';
        }
      });
    }

    if (btnClassroomSave) {
      btnClassroomSave.addEventListener('click', function () {
        const state = getState();
        subjectCheckboxes.forEach(function (chk) {
          state.visibleSubjects[chk.value] = chk.checked;
        });
        state.lockSolutions = Boolean(chkLockSolutions && chkLockSolutions.checked);
        saveAndApply(state);
      });
    }

    if (btnClassroomLogout) {
      btnClassroomLogout.addEventListener('click', function () {
        const state = getState();
        state.teacherMode = false;
        saveAndApply(state);
        syncModalUI();
      });
    }

    modalEl.addEventListener('show.bs.modal', syncModalUI);
    syncModalUI();
  }

  window.UnamAuthModal = {
    init: initAuthModal
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAuthModal);
  } else {
    initAuthModal();
  }
})(window, document);
