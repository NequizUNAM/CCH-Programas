/**
 * ==========================================================================
 * HERRAMIENTAS MODALES TRANSVERSALES: Tablas Z/t/Binomial con Crosshair,
 * Triángulo de Pascal Dinámico e Interactivo (ECMAScript + jsrender + CDN)
 * y Formulario Estadístico KaTeX para Despliegue en GitHub Pages
 * Archivo: proyecto-web/js/modales-estadistica.js
 * Documento Rector: 0056.5 v1.0 & 0056.2 Sección 6.1
 * Autoría: Prof. Pedro Ernesto Nequiz Medina — UNAM CCH Plantel Oriente | NEQUIZ
 * ==========================================================================
 */

(function (window, document) {
  'use strict';

  const EXTERNAL_CDN_ASSETS = {
    jsrender: 'https://cdnjs.cloudflare.com/ajax/libs/jsrender/1.0.14/jsrender.min.js',
    datatablesCss: 'https://cdn.datatables.net/1.13.8/css/dataTables.bootstrap5.min.css',
    datatablesJs: 'https://cdn.datatables.net/1.13.8/js/jquery.dataTables.min.js',
    datatablesBs5Js: 'https://cdn.datatables.net/1.13.8/js/dataTables.bootstrap5.min.js'
  };

  // Plantillas jsrender definidas en JS nativo para evitar plantillas embebidas en HTML
  const PASCAL_TEMPLATES = {
    summary: [
      '<strong>Coeficiente C({{:n}}, {{:k}}) = {{:n}}! / [{{:k}}!({{:nMinusK}})!] = {{:val}}</strong> &middot; {{:ruleText}}',
      '<br><span style="color: #002663;">Para Binomial(n = {{:n}}, p = {{:pFmt}}, q = {{:qFmt}}): ',
      '<strong>P(X = {{:k}}) = {{:val}}({{:pFmt}})<sup>{{:k}}</sup>({{:qFmt}})<sup>{{:nMinusK}}</sup> = {{:pmfFmt}}</strong> ',
      '| P(X &le; {{:k}}) = <strong>{{:cdfFmt}}</strong> | &mu; = {{:meanFmt}}, &sigma; = {{:sdFmt}}.</span>'
    ].join(''),

    expansion: [
      '{{if n === 0}}',
      'Expansión binomial: (p + q)<sup>0</sup> = 1',
      '{{else n > 8}}',
      'Expansión binomial: (p + q)<sup>{{:n}}</sup> contiene <strong>{{:termsCount}}</strong> términos cuyos coeficientes son la fila n = {{:n}} (suma total = 2<sup>{{:n}}</sup> = <strong>{{:rowSum}}</strong>).',
      '{{else}}',
      'Expansión binomial: (p + q)<sup>{{:n}}</sup> = ',
      '{{for terms tmpl="#pascalTermTpl"}}',
      '{{if #get("index") < #get("array").length - 1}} + {{/if}}',
      '{{/for}}',
      '{{/if}}'
    ].join(''),

    term: [
      '{{if coeff > 1 || (pExp === 0 && qExp === 0)}}{{:coeff}}{{/if}}',
      '{{if pExp > 0}}p{{if pExp > 1}}<sup>{{:pExp}}</sup>{{/if}}{{/if}}',
      '{{if qExp > 0}}q{{if qExp > 1}}<sup>{{:qExp}}</sup>{{/if}}{{/if}}'
    ].join(''),

    rows: [
      '{{for rows}}',
      '<div class="d-flex justify-content-center align-items-center gap-1 mb-1 flex-nowrap">',
      '<span class="small text-muted font-monospace me-2 text-end" style="min-width: 42px;">n={{:n}}</span>',
      '{{for cells}}',
      '<button type="button" class="btn btn-sm font-monospace js-pascal-cell" ',
      'style="min-width: 46px; padding: 0.2rem 0.35rem; background-color: #FFFFFF; color: #002663; border: 1px solid #90CAF9; transition: all 0.15s ease;" ',
      'title="C({{:n}}, {{:k}}) = {{:val}}" ',
      'data-n="{{:n}}" data-k="{{:k}}" data-val="{{:val}}">{{:val}}</button>',
      '{{/for}}',
      '<span class="small text-muted font-monospace ms-2 text-start" style="min-width: 64px;">&Sigma;={{:rowSum}}</span>',
      '</div>',
      '{{/for}}'
    ].join('')
  };

  function ensureExternalCDN(url, kind) {
    if (!url || typeof document === 'undefined') return;
    if (kind === 'css') {
      if (document.querySelector('link[href="' + url + '"]')) return;
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = url;
      link.dataset.cdnAsset = 'datatables';
      document.head.appendChild(link);
    } else if (kind === 'script') {
      if (document.querySelector('script[src="' + url + '"]')) return;
      const script = document.createElement('script');
      script.src = url;
      script.defer = true;
      script.dataset.cdnAsset = 'stat-modal';
      document.head.appendChild(script);
    }
  }

  function registerPascalJsRenderTemplates() {
    if (!window.jQuery || !window.jQuery.templates) return false;
    if (!window.jQuery.templates.pascalTermTpl) {
      window.jQuery.templates({
        pascalTermTpl: PASCAL_TEMPLATES.term,
        pascalExpansionTpl: PASCAL_TEMPLATES.expansion,
        pascalSummaryTpl: PASCAL_TEMPLATES.summary,
        pascalRowsTpl: PASCAL_TEMPLATES.rows
      });
    }
    return true;
  }

  function renderWithJsRender(templateKey, data) {
    const hasJsRender = registerPascalJsRenderTemplates();
    if (hasJsRender && window.jQuery.templates[templateKey]) {
      return window.jQuery.templates[templateKey].render(data);
    }
    // Respaldo ECMAScript nativo si el CDN jsrender aún no ha cargado
    if (templateKey === 'pascalSummaryTpl') {
      return '<strong>Coeficiente C(' + data.n + ', ' + data.k + ') = ' + data.n + '! / [' + data.k + '!(' + data.nMinusK + ')!] = ' + data.val + '</strong> &middot; ' + data.ruleText +
        '<br><span style="color: #002663;">Para Binomial(n = ' + data.n + ', p = ' + data.pFmt + ', q = ' + data.qFmt + '): ' +
        '<strong>P(X = ' + data.k + ') = ' + data.val + '(' + data.pFmt + ')<sup>' + data.k + '</sup>(' + data.qFmt + ')<sup>' + data.nMinusK + '</sup> = ' + data.pmfFmt + '</strong> ' +
        '| P(X &le; ' + data.k + ') = <strong>' + data.cdfFmt + '</strong> | &mu; = ' + data.meanFmt + ', &sigma; = ' + data.sdFmt + '.</span>';
    }
    return '';
  }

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

  function binomialCoeff(n, k) {
    if (k < 0 || k > n) return 0;
    if (k === 0 || k === n) return 1;
    let coeff = 1;
    const limit = Math.min(k, n - k);
    for (let i = 1; i <= limit; i++) {
      coeff = (coeff * (n - i + 1)) / i;
    }
    return Math.round(coeff);
  }

  function binomialPMF(n, k, p) {
    if (k < 0 || k > n) return 0;
    return binomialCoeff(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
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

    const tableId = isPositive ? 'tablaNormalZPos' : 'tablaNormalZNeg';
    return '<div class="table-responsive" style="max-height: 360px;"><table id="' + tableId + '" class="table table-bordered table-sm stat-table-crosshair mb-0">' + thead + tbody + '</table></div>';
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

    let html = '<table id="tablaValoresCriticosZ" class="table table-bordered table-sm stat-table-crosshair mb-0">' +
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
    let html = '<div class="table-responsive" style="max-height: 320px;"><table id="tablaBinomialAcumulada" class="table table-bordered table-sm stat-table-crosshair mb-0">' +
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

  function tryUpgradeCriticalTableWithDataTables() {
    if (!window.jQuery || !window.jQuery.fn || typeof window.jQuery.fn.DataTable !== 'function') return;
    const tableEl = window.jQuery('#tablaValoresCriticosZ');
    if (tableEl.length && !window.jQuery.fn.DataTable.isDataTable(tableEl)) {
      tableEl.DataTable({
        paging: false,
        searching: false,
        info: false,
        order: []
      });
    }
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
    ensureExternalCDN(EXTERNAL_CDN_ASSETS.datatablesCss, 'css');
    if (!window.jQuery || !window.jQuery.templates) {
      ensureExternalCDN(EXTERNAL_CDN_ASSETS.jsrender, 'script');
    }
    if (window.jQuery && (!window.jQuery.fn || typeof window.jQuery.fn.DataTable !== 'function')) {
      ensureExternalCDN(EXTERNAL_CDN_ASSETS.datatablesJs, 'script');
      ensureExternalCDN(EXTERNAL_CDN_ASSETS.datatablesBs5Js, 'script');
    }

    if (document.getElementById('modalTablasEstadisticas')) {
      registerPascalJsRenderTemplates();
      tryUpgradeCriticalTableWithDataTables();
      return;
    }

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

      // 2. Modal Triángulo de Pascal Dinámico e Interactivo
      '<div class="modal fade" id="modalTrianguloPascal" tabindex="-1" aria-labelledby="modalTrianguloPascalLabel" aria-hidden="true">' +
      '<div class="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">' +
      '<div class="modal-content border-0 shadow">' +
      '<div class="modal-header text-white" style="background-color: var(--unam-navy); border-bottom: 3px solid var(--unam-gold);">' +
      '<h2 class="modal-title h5 text-white" id="modalTrianguloPascalLabel">Triángulo de Pascal Dinámico e Interactivo &middot; Coeficientes Binomiales</h2>' +
      '<button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Cerrar"></button>' +
      '</div>' +
      '<div class="modal-body">' +
      '<div class="row g-3 align-items-center mb-3 p-2 rounded" style="background-color: #F8FAFC; border: 1px solid #E2E8F0;">' +
      '<div class="col-md-4">' +
      '<div class="d-flex justify-content-between align-items-center mb-1">' +
      '<label for="pascalRowsRange" class="small fw-bold mb-0" style="color: var(--unam-navy);">Filas visibles (n):</label>' +
      '<span id="pascalRowsBadge" class="badge text-white" style="background-color: var(--unam-navy);">n = 6</span>' +
      '</div>' +
      '<input type="range" class="form-range" id="pascalRowsRange" min="0" max="15" value="6">' +
      '</div>' +
      '<div class="col-md-4">' +
      '<div class="d-flex justify-content-between align-items-center mb-1">' +
      '<label for="pascalProbRange" class="small fw-bold mb-0" style="color: var(--unam-navy);">Probabilidad de éxito (p):</label>' +
      '<span id="pascalProbBadge" class="badge text-dark" style="background-color: #FDF6E3; border: 1px solid #C9A227;">p = 0.50</span>' +
      '</div>' +
      '<input type="range" class="form-range" id="pascalProbRange" min="0.05" max="0.95" step="0.05" value="0.50">' +
      '</div>' +
      '<div class="col-md-4">' +
      '<label for="pascalPatternSelect" class="small fw-bold mb-1 d-block" style="color: var(--unam-navy);">Resaltar patrón notable:</label>' +
      '<select id="pascalPatternSelect" class="form-select form-select-sm">' +
      '<option value="none" selected>Selección manual de celda C(n, k)</option>' +
      '<option value="naturals">Diagonal 1: Números naturales (k = 1)</option>' +
      '<option value="triangular">Diagonal 2: Números triangulares (k = 2)</option>' +
      '<option value="symmetry">Simetría binomial: C(n, k) = C(n, n - k)</option>' +
      '<option value="powers2">Suma de filas: 2^n (Espacio muestral)</option>' +
      '</select>' +
      '</div>' +
      '</div>' +
      '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">' +
      '<div class="d-flex flex-wrap gap-2 small">' +
      '<span class="px-2 py-1 rounded text-white fw-semibold" style="background-color: #002663;">Celda C(n, k)</span>' +
      '<span class="px-2 py-1 rounded text-dark fw-semibold" style="background-color: #F5D77F;">Sumandos superiores</span>' +
      '<span class="px-2 py-1 rounded text-dark fw-semibold" style="background-color: #82E0AA;">Simétrico C(n, n-k)</span>' +
      '</div>' +
      '<div class="btn-group btn-group-sm" role="group" aria-label="Animación de construcción">' +
      '<button type="button" class="btn btn-outline-primary" id="btnPascalAnimate">&#9654; Construir fila por fila</button>' +
      '<button type="button" class="btn btn-outline-secondary" id="btnPascalReset">Reiniciar</button>' +
      '</div>' +
      '</div>' +
      '<div id="pascalInfoBox" class="callout-box callout-definicion py-2 px-3 mb-3 small">' +
      'Pulsa cualquier coeficiente del triángulo para inspeccionar su fórmula combinatoria, la regla aditiva de Pascal y su probabilidad binomial exacta.' +
      '</div>' +
      '<div id="pascalBinomialFormulaBar" class="callout-box callout-ejemplo py-2 px-3 mb-3 small font-monospace">' +
      'Expansión binomial: (p + q)<sup>6</sup> = 1p<sup>6</sup> + 6p<sup>5</sup>q + 15p<sup>4</sup>q<sup>2</sup> + 20p<sup>3</sup>q<sup>3</sup> + 15p<sup>2</sup>q<sup>4</sup> + 6pq<sup>5</sup> + 1q<sup>6</sup>' +
      '</div>' +
      '<div id="pascalTriangleStage" class="text-center overflow-auto py-2 px-1" style="background-color: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 0.5rem;"></div>' +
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

    registerPascalJsRenderTemplates();
    tryUpgradeCriticalTableWithDataTables();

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
    const probRange = document.getElementById('pascalProbRange');
    const patternSelect = document.getElementById('pascalPatternSelect');
    const badge = document.getElementById('pascalRowsBadge');
    const probBadge = document.getElementById('pascalProbBadge');
    const stage = document.getElementById('pascalTriangleStage');
    const infoBox = document.getElementById('pascalInfoBox');
    const formulaBar = document.getElementById('pascalBinomialFormulaBar');
    const btnAnimate = document.getElementById('btnPascalAnimate');
    const btnReset = document.getElementById('btnPascalReset');
    if (!range || !stage) return;

    let selectedCell = { n: 4, k: 2 };
    let animTimer = null;

    function buildBinomialExpansionHTML(n) {
      if (n === 0) return 'Expansión binomial: (p + q)<sup>0</sup> = 1';
      if (n > 8) {
        return 'Expansión binomial: (p + q)<sup>' + n + '</sup> contiene <strong>' + (n + 1) + '</strong> términos cuyos coeficientes son la fila n = ' + n + ' (suma total = 2<sup>' + n + '</sup> = <strong>' + Math.pow(2, n) + '</strong>).';
      }
      const terms = [];
      for (let k = 0; k <= n; k++) {
        terms.push({
          coeff: binomialCoeff(n, k),
          pExp: n - k,
          qExp: k
        });
      }
      if (registerPascalJsRenderTemplates() && window.jQuery.templates.pascalExpansionTpl) {
        return window.jQuery.templates.pascalExpansionTpl.render({
          n: n,
          terms: terms,
          termsCount: n + 1,
          rowSum: Math.pow(2, n)
        });
      }
      const fallback = terms.map(function (t) {
        let s = (t.coeff > 1 || (t.pExp === 0 && t.qExp === 0)) ? String(t.coeff) : '';
        if (t.pExp > 0) s += 'p' + (t.pExp > 1 ? '<sup>' + t.pExp + '</sup>' : '');
        if (t.qExp > 0) s += 'q' + (t.qExp > 1 ? '<sup>' + t.qExp + '</sup>' : '');
        return s;
      });
      return 'Expansión binomial: (p + q)<sup>' + n + '</sup> = ' + fallback.join(' + ');
    }

    function clearCellStyles() {
      stage.querySelectorAll('.js-pascal-cell').forEach(function (b) {
        b.style.backgroundColor = '#FFFFFF';
        b.style.color = '#002663';
        b.style.borderColor = '#90CAF9';
        b.classList.remove('fw-bold', 'shadow-sm');
      });
    }

    function applyPatternHighlight(pattern, maxN) {
      clearCellStyles();
      if (pattern === 'naturals') {
        stage.querySelectorAll('.js-pascal-cell[data-k="1"]').forEach(function (b) {
          b.style.backgroundColor = '#E8F1FA';
          b.style.borderColor = '#1565C0';
          b.classList.add('fw-bold');
        });
        if (infoBox) {
          infoBox.innerHTML = '<strong>Diagonal de los Números Naturales (k = 1):</strong> Los coeficientes C(n, 1) = n representan las formas de obtener exactamente 1 éxito en n ensayos de Bernoulli.';
        }
      } else if (pattern === 'triangular') {
        stage.querySelectorAll('.js-pascal-cell[data-k="2"]').forEach(function (b) {
          b.style.backgroundColor = '#F3E8FF';
          b.style.borderColor = '#8E24AA';
          b.classList.add('fw-bold');
        });
        if (infoBox) {
          infoBox.innerHTML = '<strong>Diagonal de los Números Triangulares (k = 2):</strong> Cada entrada C(n, 2) = n(n - 1)/2 cuenta las combinaciones de 2 éxitos en n ensayos.';
        }
      } else if (pattern === 'symmetry') {
        stage.querySelectorAll('.js-pascal-cell[data-n="' + maxN + '"]').forEach(function (b) {
          b.style.backgroundColor = '#E8F6EF';
          b.style.borderColor = '#2E7D32';
          b.classList.add('fw-bold');
        });
        if (infoBox) {
          infoBox.innerHTML = '<strong>Propiedad de Simetría (fila n = ' + maxN + '):</strong> C(n, k) = C(n, n - k). Elegir k éxitos equivale combinatoriamente a elegir n - k fracasos.';
        }
      } else if (pattern === 'powers2') {
        stage.querySelectorAll('.js-pascal-cell[data-n="' + maxN + '"]').forEach(function (b) {
          b.style.backgroundColor = '#FDF6E3';
          b.style.borderColor = '#C9A227';
          b.classList.add('fw-bold');
        });
        if (infoBox) {
          infoBox.innerHTML = '<strong>Suma de la fila n = ' + maxN + ':</strong> &Sigma; C(' + maxN + ', k) = 2<sup>' + maxN + '</sup> = <strong>' + Math.pow(2, maxN) + '</strong> secuencias posibles de resultados en ' + maxN + ' ensayos.';
        }
      }
    }

    function inspectCell(n, k) {
      const maxN = parseInt(range.value, 10);
      if (n > maxN) {
        n = maxN;
        k = Math.min(k, n);
      }
      selectedCell = { n: n, k: k };
      const p = probRange ? parseFloat(probRange.value) : 0.5;
      const q = +(1 - p).toFixed(2);
      const val = binomialCoeff(n, k);

      clearCellStyles();

      const targetBtn = stage.querySelector('.js-pascal-cell[data-n="' + n + '"][data-k="' + k + '"]');
      if (targetBtn) {
        targetBtn.style.backgroundColor = '#002663';
        targetBtn.style.color = '#FFFFFF';
        targetBtn.style.borderColor = '#C9A227';
        targetBtn.classList.add('fw-bold', 'shadow-sm');
      }

      const symK = n - k;
      if (symK !== k) {
        const symBtn = stage.querySelector('.js-pascal-cell[data-n="' + n + '"][data-k="' + symK + '"]');
        if (symBtn) {
          symBtn.style.backgroundColor = '#E8F6EF';
          symBtn.style.color = '#1B5E20';
          symBtn.style.borderColor = '#82E0AA';
          symBtn.classList.add('fw-bold');
        }
      }

      let ruleText = 'Extremo de fila: C(' + n + ', ' + k + ') = 1.';
      if (n > 0 && k > 0 && k < n) {
        const pLeft = stage.querySelector('.js-pascal-cell[data-n="' + (n - 1) + '"][data-k="' + (k - 1) + '"]');
        const pRight = stage.querySelector('.js-pascal-cell[data-n="' + (n - 1) + '"][data-k="' + k + '"]');
        if (pLeft) {
          pLeft.style.backgroundColor = '#FDF6E3';
          pLeft.style.color = '#7E5109';
          pLeft.style.borderColor = '#C9A227';
          pLeft.classList.add('fw-bold');
        }
        if (pRight) {
          pRight.style.backgroundColor = '#FDF6E3';
          pRight.style.color = '#7E5109';
          pRight.style.borderColor = '#C9A227';
          pRight.classList.add('fw-bold');
        }
        const vL = binomialCoeff(n - 1, k - 1);
        const vR = binomialCoeff(n - 1, k);
        ruleText = 'Regla aditiva: C(' + (n - 1) + ', ' + (k - 1) + ') + C(' + (n - 1) + ', ' + k + ') = ' + vL + ' + ' + vR + ' = ' + val + '.';
      }

      const pmf = binomialPMF(n, k, p);
      const cdf = binomialCDF(n, k, p);
      const mean = (n * p).toFixed(2);
      const sd = Math.sqrt(n * p * q).toFixed(4);

      if (infoBox) {
        infoBox.innerHTML = renderWithJsRender('pascalSummaryTpl', {
          n: n,
          k: k,
          nMinusK: n - k,
          val: val,
          ruleText: ruleText,
          pFmt: p.toFixed(2),
          qFmt: q.toFixed(2),
          pmfFmt: pmf.toFixed(4),
          cdfFmt: cdf.toFixed(4),
          meanFmt: mean,
          sdFmt: sd
        });
      }

      if (formulaBar) {
        formulaBar.innerHTML = buildBinomialExpansionHTML(n);
      }
    }

    function renderRows(maxN) {
      if (badge) badge.textContent = 'n = ' + maxN;
      const p = probRange ? parseFloat(probRange.value) : 0.5;
      if (probBadge) probBadge.textContent = 'p = ' + p.toFixed(2);

      const triangle = [];
      const rowsModel = [];
      for (let n = 0; n <= maxN; n++) {
        triangle[n] = [];
        const cells = [];
        for (let k = 0; k <= n; k++) {
          const val = (k === 0 || k === n) ? 1 : (triangle[n - 1][k - 1] + triangle[n - 1][k]);
          triangle[n][k] = val;
          cells.push({ n: n, k: k, val: val });
        }
        rowsModel.push({
          n: n,
          rowSum: Math.pow(2, n),
          cells: cells
        });
      }

      if (registerPascalJsRenderTemplates() && window.jQuery.templates.pascalRowsTpl) {
        stage.innerHTML = window.jQuery.templates.pascalRowsTpl.render({ rows: rowsModel });
      } else {
        let html = '';
        rowsModel.forEach(function (row) {
          html += '<div class="d-flex justify-content-center align-items-center gap-1 mb-1 flex-nowrap">';
          html += '<span class="small text-muted font-monospace me-2 text-end" style="min-width: 42px;">n=' + row.n + '</span>';
          row.cells.forEach(function (cell) {
            html += '<button type="button" class="btn btn-sm font-monospace js-pascal-cell" ' +
              'style="min-width: 46px; padding: 0.2rem 0.35rem; background-color: #FFFFFF; color: #002663; border: 1px solid #90CAF9; transition: all 0.15s ease;" ' +
              'title="C(' + cell.n + ', ' + cell.k + ') = ' + cell.val + '" ' +
              'data-n="' + cell.n + '" data-k="' + cell.k + '" data-val="' + cell.val + '">' + cell.val + '</button>';
          });
          html += '<span class="small text-muted font-monospace ms-2 text-start" style="min-width: 64px;">&Sigma;=' + row.rowSum + '</span>';
          html += '</div>';
        });
        stage.innerHTML = html;
      }

      stage.querySelectorAll('.js-pascal-cell').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (patternSelect) patternSelect.value = 'none';
          const n = parseInt(btn.getAttribute('data-n'), 10);
          const k = parseInt(btn.getAttribute('data-k'), 10);
          inspectCell(n, k);
        });
      });

      const activePattern = patternSelect ? patternSelect.value : 'none';
      if (activePattern && activePattern !== 'none') {
        applyPatternHighlight(activePattern, maxN);
        if (formulaBar) formulaBar.innerHTML = buildBinomialExpansionHTML(maxN);
      } else {
        inspectCell(selectedCell.n, selectedCell.k);
      }
    }

    range.addEventListener('input', function () {
      if (animTimer) { clearInterval(animTimer); animTimer = null; }
      renderRows(parseInt(range.value, 10));
    });

    if (probRange) {
      probRange.addEventListener('input', function () {
        renderRows(parseInt(range.value, 10));
      });
    }

    if (patternSelect) {
      patternSelect.addEventListener('change', function () {
        renderRows(parseInt(range.value, 10));
      });
    }

    if (btnAnimate) {
      btnAnimate.addEventListener('click', function () {
        if (animTimer) clearInterval(animTimer);
        const targetN = parseInt(range.value, 10) || 6;
        let current = 0;
        range.value = '0';
        renderRows(0);
        animTimer = setInterval(function () {
          current++;
          if (current > targetN) {
            clearInterval(animTimer);
            animTimer = null;
            return;
          }
          range.value = String(current);
          selectedCell = { n: current, k: Math.floor(current / 2) };
          renderRows(current);
        }, 420);
      });
    }

    if (btnReset) {
      btnReset.addEventListener('click', function () {
        if (animTimer) { clearInterval(animTimer); animTimer = null; }
        range.value = '6';
        if (probRange) probRange.value = '0.50';
        if (patternSelect) patternSelect.value = 'none';
        selectedCell = { n: 4, k: 2 };
        renderRows(6);
      });
    }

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
