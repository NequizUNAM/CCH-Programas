/**
 * ==========================================================================
 * HERRAMIENTAS MODALES TRANSVERSALES: Tablas Z/t/Binomial con Crosshair,
 * Triángulo de Pascal Interactivo y Formulario Estadístico KaTeX
 * Archivo: proyecto-web/js/modales-estadistica.js
 * Documento Rector: 0056.5 v1.0 & 0056.2 Sección 6.1
 * Autoría: Prof. Pedro Ernesto Nequiz Medina — UNAM CCH Plantel Oriente | NEQUIZ
 * ==========================================================================
 */

(function (window, document) {
  'use strict';

  // Aproximación numérica de alta precisión para la FDA Normal Estándar Phi(z)
  function normalCDF(z) {
    const sign = z < 0 ? -1 : 1;
    const x = Math.abs(z) / Math.SQRT2;
    const t = 1 / (1 + 0.3275911 * x);
    const a1 = 0.254829592;
    const a2 = -0.284496736;
    const a3 = 1.421413741;
    const a4 = -1.453152027;
    const a5 = 1.061405429;
    const erf = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
    return 0.5 * (1 + sign * erf);
  }

  function binomialPMF(n, k, p) {
    if (k < 0 || k > n) return 0;
    let coeff = 1;
    for (let i = 1; i <= k; i++) {
      coeff = (coeff * (n - i + 1)) / i;
    }
    return coeff * Math.pow(p, k) * Math.pow(1 - p, n - k);
  }

  function binomialCDF(n, k, p) {
    let sum = 0;
    for (let i = 0; i <= k; i++) {
      sum += binomialPMF(n, i, p);
    }
    return Math.min(1, sum);
  }

  function buildZTableHTML(isPositive) {
    const cols = ['0.00', '0.01', '0.02', '0.03', '0.04', '0.05', '0.06', '0.07', '0.08', '0.09'];
    let thead = '<thead><tr><th scope="col">z</th>';
    cols.forEach(function (c, idx) {
      thead += '<th scope="col" data-col-idx="' + idx + '">' + c + '</th>';
    });
    thead += '</tr></thead>';

    let tbody = '<tbody>';
    const start = isPositive ? 0 : -34;
    const end = isPositive ? 34 : 0;

    for (let r = start; r <= end; r++) {
      const tenth = r / 10;
      const rowLabel = (!isPositive && r === 0) ? '-0.0' : tenth.toFixed(1);
      const rowIndex = r - start;
      tbody += '<tr data-row-idx="' + rowIndex + '"><th scope="row" data-row-header="' + rowIndex + '">' + rowLabel + '</th>';
      for (let c = 0; c < 10; c++) {
        const zVal = isPositive ? (tenth + c / 100) : (tenth - c / 100);
        const prob = normalCDF(zVal);
        const zStr = (!isPositive && r === 0 && c === 0) ? '-0.00' : zVal.toFixed(2);
        tbody += '<td tabindex="0" data-row="' + rowIndex + '" data-col="' + c + '" data-readout="z = ' + zStr + ' &rarr; P(Z &le; ' + zStr + ') = ' + prob.toFixed(4) + '">' + prob.toFixed(4) + '</td>';
      }
      tbody += '</tr>';
    }
    tbody += '</tbody>';

    return '<div class="table-responsive" style="max-height: 360px;"><table class="table table-bordered table-sm stat-table-crosshair mb-0">' + thead + tbody + '</table></div>';
  }

  function buildCriticalZTableHTML() {
    const rows = [
      { conf: '80%', alpha: '0.20', halfAlpha: '0.10', zTwo: '1.282', zOne: '0.842' },
      { conf: '85%', alpha: '0.15', halfAlpha: '0.075', zTwo: '1.440', zOne: '1.036' },
      { conf: '90%', alpha: '0.10', halfAlpha: '0.05', zTwo: '1.645', zOne: '1.282' },
      { conf: '95%', alpha: '0.05', halfAlpha: '0.025', zTwo: '1.960', zOne: '1.645' },
      { conf: '96%', alpha: '0.04', halfAlpha: '0.02', zTwo: '2.054', zOne: '1.751' },
      { conf: '98%', alpha: '0.02', halfAlpha: '0.01', zTwo: '2.326', zOne: '2.054' },
      { conf: '99%', alpha: '0.01', halfAlpha: '0.005', zTwo: '2.576', zOne: '2.326' },
      { conf: '99.5%', alpha: '0.005', halfAlpha: '0.0025', zTwo: '2.807', zOne: '2.576' },
      { conf: '99.9%', alpha: '0.001', halfAlpha: '0.0005', zTwo: '3.291', zOne: '3.090' }
    ];

    let html = '<table class="table table-bordered table-sm stat-table-crosshair mb-0">' +
      '<thead><tr><th>Nivel de Confianza (1 - &alpha;)</th><th data-col-idx="0">&alpha; (Dos colas)</th><th data-col-idx="1">&alpha;/2 (Una cola)</th><th data-col-idx="2">Valor Crítico z<sub>&alpha;/2</sub></th><th data-col-idx="3">Valor Crítico z<sub>&alpha;</sub></th></tr></thead><tbody>';

    rows.forEach(function (r, idx) {
      html += '<tr data-row-idx="' + idx + '">' +
        '<th scope="row" data-row-header="' + idx + '">' + r.conf + '</th>' +
        '<td tabindex="0" data-row="' + idx + '" data-col="0" data-readout="Confianza ' + r.conf + ' &rarr; &alpha; = ' + r.alpha + '">' + r.alpha + '</td>' +
        '<td tabindex="0" data-row="' + idx + '" data-col="1" data-readout="Confianza ' + r.conf + ' &rarr; &alpha;/2 = ' + r.halfAlpha + '">' + r.halfAlpha + '</td>' +
        '<td tabindex="0" data-row="' + idx + '" data-col="2" data-readout="Confianza ' + r.conf + ' (IC bilateral) &rarr; z(&alpha;/2) = ' + r.zTwo + '">' + r.zTwo + '</td>' +
        '<td tabindex="0" data-row="' + idx + '" data-col="3" data-readout="Significancia &alpha; = ' + r.alpha + ' (unilateral) &rarr; z(&alpha;) = ' + r.zOne + '">' + r.zOne + '</td>' +
      '</tr>';
    });
    html += '</tbody></table>';
    return html;
  }

  function buildBinomialTableHTML(nVal) {
    const n = Math.max(2, Math.min(15, parseInt(nVal || '10', 10)));
    const probs = [0.05, 0.10, 0.20, 0.25, 0.30, 0.40, 0.50];
    let html = '<div class="table-responsive" style="max-height: 320px;"><table class="table table-bordered table-sm stat-table-crosshair mb-0">' +
      '<thead><tr><th>k</th>';
    probs.forEach(function (p, cIdx) {
      html += '<th data-col-idx="' + cIdx + '">p = ' + p.toFixed(2) + '</th>';
    });
    html += '</tr></thead><tbody>';

    for (let k = 0; k <= n; k++) {
      html += '<tr data-row-idx="' + k + '"><th scope="row" data-row-header="' + k + '">k = ' + k + '</th>';
      probs.forEach(function (p, cIdx) {
        const cum = binomialCDF(n, k, p);
        const pmf = binomialPMF(n, k, p);
        html += '<td tabindex="0" data-row="' + k + '" data-col="' + cIdx + '" data-readout="Binomial(n=' + n + ', p=' + p.toFixed(2) + '): P(X &le; ' + k + ') = ' + cum.toFixed(4) + ' | P(X = ' + k + ') = ' + pmf.toFixed(4) + '">' + cum.toFixed(4) + '</td>';
      });
      html += '</tr>';
    }
    html += '</tbody></table></div>';
    return html;
  }

  function attachCrosshairHandlers(container, readoutEl) {
    if (!container) return;

    function clearHighlight(table) {
      table.querySelectorAll('.is-row-hover, .is-col-hover, .is-cell-active').forEach(function (el) {
        el.classList.remove('is-row-hover', 'is-col-hover', 'is-cell-active');
      });
    }

    function highlightCell(td) {
      const table = td.closest('table');
      if (!table) return;
      clearHighlight(table);

      const row = td.getAttribute('data-row');
      const col = td.getAttribute('data-col');

      table.querySelectorAll('[data-row="' + row + '"], [data-row-header="' + row + '"]').forEach(function (el) {
        el.classList.add('is-row-hover');
      });
      table.querySelectorAll('[data-col="' + col + '"], [data-col-idx="' + col + '"]').forEach(function (el) {
        el.classList.add('is-col-hover');
      });
      td.classList.add('is-cell-active');

      if (readoutEl) {
        readoutEl.innerHTML = td.getAttribute('data-readout') || td.textContent;
      }
    }

    container.addEventListener('mouseover', function (ev) {
      const td = ev.target.closest('td[data-row][data-col]');
      if (td) highlightCell(td);
    });

    container.addEventListener('focusin', function (ev) {
      const td = ev.target.closest('td[data-row][data-col]');
      if (td) highlightCell(td);
    });
  }

  function ensureModalsInDOM() {
    if (document.getElementById('modalTablasEstadisticas')) return;

    const host = document.createElement('div');
    host.innerHTML =
      // 1. Modal Tablas Estadísticas con Crosshair
      '<div class="modal fade" id="modalTablasEstadisticas" tabindex="-1" aria-labelledby="modalTablasEstadisticasLabel" aria-hidden="true">' +
        '<div class="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">' +
          '<div class="modal-content border-0 shadow">' +
            '<div class="modal-header text-white" style="background-color: var(--unam-navy); border-bottom: 3px solid var(--unam-gold);">' +
              '<h2 class="modal-title h5 text-white" id="modalTablasEstadisticasLabel">Tablas Estadísticas Interactivas (Programa 2024)</h2>' +
              '<button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Cerrar"></button>' +
            '</div>' +
            '<div class="modal-body">' +
              '<div class="alert py-2 px-3 mb-3 d-flex justify-content-between align-items-center flex-wrap gap-2" style="background-color: var(--unam-gold-soft); border: 1px solid var(--unam-gold);">' +
                '<span class="small fw-semibold" style="color: var(--unam-navy);">Lectura reticular activa (pasa el cursor o usa Tab):</span>' +
                '<span id="crosshairReadoutBar" class="font-monospace fw-bold small" style="color: var(--unam-navy);">Selecciona una celda de probabilidad</span>' +
              '</div>' +
              '<ul class="nav nav-tabs mb-3" role="tablist">' +
                '<li class="nav-item"><button class="nav-link active" data-bs-toggle="tab" data-bs-target="#tabZPos" type="button">Normal Z (+)</button></li>' +
                '<li class="nav-item"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#tabZNeg" type="button">Normal Z (-)</button></li>' +
                '<li class="nav-item"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#tabZCrit" type="button">Valores Críticos z</button></li>' +
                '<li class="nav-item"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#tabBinom" type="button">Binomial Acumulada</button></li>' +
              '</ul>' +
              '<div class="tab-content" id="statTablesTabContent">' +
                '<div class="tab-pane fade show active" id="tabZPos">' + buildZTableHTML(true) + '</div>' +
                '<div class="tab-pane fade" id="tabZNeg">' + buildZTableHTML(false) + '</div>' +
                '<div class="tab-pane fade" id="tabZCrit">' + buildCriticalZTableHTML() + '</div>' +
                '<div class="tab-pane fade" id="tabBinom">' +
                  '<div class="d-flex align-items-center gap-2 mb-2">' +
                    '<label for="selectBinomialN" class="small fw-bold mb-0">Número de ensayos (n):</label>' +
                    '<select id="selectBinomialN" class="form-select form-select-sm" style="width: auto;">' +
                      '<option value="5">n = 5</option><option value="8">n = 8</option><option value="10" selected>n = 10</option><option value="12">n = 12</option><option value="15">n = 15</option>' +
                    '</select>' +
                  '</div>' +
                  '<div id="binomialTableContainer">' + buildBinomialTableHTML(10) + '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      // 2. Modal Triángulo de Pascal Interactivo
      '<div class="modal fade" id="modalTrianguloPascal" tabindex="-1" aria-labelledby="modalTrianguloPascalLabel" aria-hidden="true">' +
        '<div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">' +
          '<div class="modal-content border-0 shadow">' +
            '<div class="modal-header text-white" style="background-color: var(--unam-navy); border-bottom: 3px solid var(--unam-gold);">' +
              '<h2 class="modal-title h5 text-white" id="modalTrianguloPascalLabel">Triángulo de Pascal y Coeficientes Binomiales</h2>' +
              '<button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Cerrar"></button>' +
            '</div>' +
            '<div class="modal-body">' +
              '<div class="row g-2 align-items-center mb-3">' +
                '<div class="col-auto"><label for="pascalRowsRange" class="small fw-bold mb-0">Filas (n = 0 a 12):</label></div>' +
                '<div class="col"><input type="range" class="form-range" id="pascalRowsRange" min="0" max="12" value="6"></div>' +
                '<div class="col-auto"><span id="pascalRowsBadge" class="badge-unam-navy">n = 6</span></div>' +
              '</div>' +
              '<div id="pascalInfoBox" class="callout-box callout-definicion py-2 px-3 mb-3 small">' +
                'Pulsa cualquier coeficiente del triángulo para visualizar la regla aditiva C(n-1, k-1) + C(n-1, k) = C(n, k) y su vínculo con ensayos de Bernoulli.' +
              '</div>' +
              '<div id="pascalTriangleStage" class="text-center overflow-auto py-2"></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      // 3. Modal Formulario Estadístico KaTeX
      '<div class="modal fade" id="modalFormularioEstadistico" tabindex="-1" aria-labelledby="modalFormularioEstadisticoLabel" aria-hidden="true">' +
        '<div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">' +
          '<div class="modal-content border-0 shadow">' +
            '<div class="modal-header text-white" style="background-color: var(--unam-navy); border-bottom: 3px solid var(--unam-gold);">' +
              '<h2 class="modal-title h5 text-white" id="modalFormularioEstadisticoLabel">Formulario Estadístico Institucional (Plan 2024)</h2>' +
              '<button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Cerrar"></button>' +
            '</div>' +
            '<div class="modal-body">' +
              '<div class="callout-box callout-definicion mb-3">' +
                '<div class="callout-header">1. Estadística Descriptiva y Probabilidad</div>' +
                '<p class="small mb-1"><strong>Media muestral:</strong> <span data-katex="\\bar{x} = \\dfrac{\\sum_{i=1}^{n} x_i}{n}"></span> &nbsp;|&nbsp; <strong>Varianza muestral:</strong> <span data-katex="s^2 = \\dfrac{\\sum_{i=1}^{n} (x_i - \\bar{x})^2}{n - 1}"></span></p>' +
                '<p class="small mb-0"><strong>Probabilidad condicional:</strong> <span data-katex="P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}"></span></p>' +
              '</div>' +
              '<div class="callout-box callout-ejemplo mb-3">' +
                '<div class="callout-header">2. Modelos Binomial y Normal Estándar</div>' +
                '<p class="small mb-1"><strong>Distribución Binomial:</strong> <span data-katex="P(X = k) = \\binom{n}{k} p^k (1 - p)^{n - k}, \\quad \\mu = np, \\quad \\sigma = \\sqrt{np(1-p)}"></span></p>' +
                '<p class="small mb-0"><strong>Estandarización Z:</strong> <span data-katex="Z = \\dfrac{X - \\mu}{\\sigma}"></span></p>' +
              '</div>' +
              '<div class="callout-box callout-laboratorio mb-0">' +
                '<div class="callout-header">3. Muestreo, Intervalos de Confianza y Contraste de Hipótesis</div>' +
                '<p class="small mb-1"><strong>IC para la media (&sigma; conocida):</strong> <span data-katex="\\bar{x} \\pm z_{\\alpha/2} \\dfrac{\\sigma}{\\sqrt{n}}"></span> &nbsp;|&nbsp; <strong>IC para proporción:</strong> <span data-katex="\\hat{p} \\pm z_{\\alpha/2} \\sqrt{\\dfrac{\\hat{p}(1 - \\hat{p})}{n}}"></span></p>' +
                '<p class="small mb-0"><strong>Estadístico de prueba Z (media):</strong> <span data-katex="z = \\dfrac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}}"></span></p>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    while (host.firstElementChild) {
      document.body.appendChild(host.firstElementChild);
    }

    const tabContent = document.getElementById('statTablesTabContent');
    const readoutBar = document.getElementById('crosshairReadoutBar');
    attachCrosshairHandlers(tabContent, readoutBar);

    const selectBinomN = document.getElementById('selectBinomialN');
    const binomContainer = document.getElementById('binomialTableContainer');
    if (selectBinomN && binomContainer) {
      selectBinomN.addEventListener('change', function () {
        binomContainer.innerHTML = buildBinomialTableHTML(selectBinomN.value);
      });
    }

    initPascalTriangle();
    if (window.UnamApp && typeof window.UnamApp.renderMath === 'function') {
      window.UnamApp.renderMath(document.getElementById('modalFormularioEstadistico'));
    }
  }

  function initPascalTriangle() {
    const range = document.getElementById('pascalRowsRange');
    const badge = document.getElementById('pascalRowsBadge');
    const stage = document.getElementById('pascalTriangleStage');
    const infoBox = document.getElementById('pascalInfoBox');
    if (!range || !stage) return;

    function renderRows(maxN) {
      if (badge) badge.textContent = 'n = ' + maxN;
      const triangle = [];
      for (let n = 0; n <= maxN; n++) {
        triangle[n] = [];
        for (let k = 0; k <= n; k++) {
          triangle[n][k] = (k === 0 || k === n) ? 1 : (triangle[n - 1][k - 1] + triangle[n - 1][k]);
        }
      }

      let html = '';
      for (let n = 0; n <= maxN; n++) {
        html += '<div class="d-flex justify-content-center align-items-center gap-1 mb-1">';
        html += '<span class="small text-muted font-monospace me-2" style="min-width: 36px;">n=' + n + '</span>';
        for (let k = 0; k <= n; k++) {
          const val = triangle[n][k];
          html += '<button type="button" class="btn btn-sm btn-outline-primary font-monospace js-pascal-cell" ' +
            'style="min-width: 44px; padding: 0.2rem 0.35rem;" ' +
            'data-n="' + n + '" data-k="' + k + '" data-val="' + val + '">' + val + '</button>';
        }
        html += '</div>';
      }
      stage.innerHTML = html;

      stage.querySelectorAll('.js-pascal-cell').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const n = parseInt(btn.getAttribute('data-n'), 10);
          const k = parseInt(btn.getAttribute('data-k'), 10);
          const val = parseInt(btn.getAttribute('data-val'), 10);

          stage.querySelectorAll('.js-pascal-cell').forEach(function (b) {
            b.classList.remove('btn-warning', 'btn-primary', 'text-white', 'fw-bold');
            b.classList.add('btn-outline-primary');
          });

          btn.classList.remove('btn-outline-primary');
          btn.classList.add('btn-primary', 'text-white', 'fw-bold');

          let ruleText = 'Extremo de fila: C(' + n + ', ' + k + ') = 1.';
          if (n > 0 && k > 0 && k < n) {
            const pLeft = stage.querySelector('.js-pascal-cell[data-n="' + (n - 1) + '"][data-k="' + (k - 1) + '"]');
            const pRight = stage.querySelector('.js-pascal-cell[data-n="' + (n - 1) + '"][data-k="' + k + '"]');
            if (pLeft) { pLeft.classList.remove('btn-outline-primary'); pLeft.classList.add('btn-warning', 'fw-bold'); }
            if (pRight) { pRight.classList.remove('btn-outline-primary'); pRight.classList.add('btn-warning', 'fw-bold'); }
            const vL = pLeft ? pLeft.getAttribute('data-val') : '0';
            const vR = pRight ? pRight.getAttribute('data-val') : '0';
            ruleText = 'Regla aditiva: C(' + (n - 1) + ', ' + (k - 1) + ') + C(' + (n - 1) + ', ' + k + ') = ' + vL + ' + ' + vR + ' = ' + val + '.';
          }

          const rowSum = Math.pow(2, n);
          const probFairCoin = (val / rowSum).toFixed(4);
          if (infoBox) {
            infoBox.innerHTML =
              '<strong>Coeficiente C(' + n + ', ' + k + ') = ' + val + '</strong> &middot; ' + ruleText +
              '<br><span class="text-muted">Suma de la fila 2<sup>' + n + '</sup> = ' + rowSum +
              ' &rarr; En ' + n + ' lanzamientos de moneda justa (p = 0.5), P(X = ' + k + ') = ' + val + '/' + rowSum + ' = <strong>' + probFairCoin + '</strong>.</span>';
          }
        });
      });
    }

    range.addEventListener('input', function () {
      renderRows(parseInt(range.value, 10));
    });
    renderRows(parseInt(range.value, 10));
  }

  function openModal(modalId) {
    ensureModalsInDOM();
    const el = document.getElementById(modalId);
    if (el && window.bootstrap && window.bootstrap.Modal) {
      window.bootstrap.Modal.getOrCreateInstance(el).show();
    }
  }

  window.UnamStatModals = {
    init: ensureModalsInDOM,
    openTablas: function () { openModal('modalTablasEstadisticas'); },
    openPascal: function () { openModal('modalTrianguloPascal'); },
    openFormulario: function () { openModal('modalFormularioEstadistico'); }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensureModalsInDOM);
  } else {
    ensureModalsInDOM();
  }
})(window, document);
