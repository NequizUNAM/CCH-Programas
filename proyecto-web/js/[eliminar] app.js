/**
 * ==========================================================================
 * MOTOR NUCLEAR: jsrender, Carga de JSON, KaTeX y Persistencia localStorage
 * Archivo: proyecto-web/js/app.js
 * Documento Rector: 0056.5 v1.0 | Plataforma Unificada Programas 2024
 * Autoría: Prof. Pedro Ernesto Nequiz Medina — UNAM CCH Plantel Oriente | NEQUIZ
 * ==========================================================================
 */

(function (window, document) {
  'use strict';

  const EXERCISES_STORAGE_KEY = 'unam_cch_2024_exercises_progress';
  const jsonCache = {};

  const LEGACY_LINK_FIXES = {
    'pages/cibernetica-1/u1-01-enfoque-sistemas.html': 'pages/cibernetica-1/u1-01-concepto-antecedentes-cibernetica.html',
    'pages/cibernetica-2/u1-01-paradigma-poo.html': 'pages/cibernetica-2/u1-01-conceptos-principios-poo.html',
    'u1-01-enfoque-sistemas.html': 'u1-01-concepto-antecedentes-cibernetica.html',
    'u1-01-paradigma-poo.html': 'u1-01-conceptos-principios-poo.html'
  };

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

  function renderTemplate(templateSelector, targetSelector, data) {
    const targetEl = typeof targetSelector === 'string'
      ? document.querySelector(targetSelector)
      : targetSelector;
    if (!targetEl) return false;

    if (window.jQuery && window.jQuery.templates && window.jQuery.render) {
      const tplEl = typeof templateSelector === 'string'
        ? document.querySelector(templateSelector)
        : templateSelector;
      if (tplEl) {
        const tmpl = window.jQuery.templates(tplEl.innerHTML);
        targetEl.innerHTML = tmpl.render(data);
        renderMath(targetEl);
        return true;
      }
    }
    return false;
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
            { left: '\\(', right: '\\)', display: false }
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

  async function hydrateDynamicSubjectContainers() {
    const dynamicTargets = Array.from(document.querySelectorAll('[data-json-source]'));
    for (let i = 0; i < dynamicTargets.length; i++) {
      const container = dynamicTargets[i];
      const src = container.getAttribute('data-json-source');
      const tplId = container.getAttribute('data-template-id');
      if (!src) continue;
      try {
        const data = await fetchJSON(src);
        if (tplId) {
          renderTemplate('#' + tplId, container, data);
        }
      } catch (err) {
        container.innerHTML =
          '<div class="callout-box callout-alerta">' +
            '<div class="callout-header">Aviso de carga curricular</div>' +
            '<p class="small mb-0">No fue posible cargar dinámicamente el archivo <code>' + src + '</code>. Verifica que el sitio se ejecute mediante servidor HTTP o GitHub Pages.</p>' +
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
