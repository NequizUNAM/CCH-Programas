/* EST1-U1-T04 · Medidas estadísticas: sección agregada a la app «Cuartiles y percentiles».
   sm  Tendencia central y dispersión con datos sin agrupar (EJ01 en localStorage) + comparación con CV
   El renderizador fx de la app no tiene \sigma ni \mu: se escriben como caracteres σ y μ. */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var X = window.EX;
  var PRE = {
    cal: { n: 'Calificaciones (8 alumnos)', d: '6, 7, 7, 8, 8, 8, 9, 10', at: 0, atx: 'un alumno que no presentó: 0' },
    sue: { n: 'Horas de sueño (10 alumnos)', d: '7, 6, 8, 5, 7, 6, 9, 7, 6, 8', at: 14, atx: 'alguien que durmió 14 h' },
    gas: { n: 'Gasto diario en pesos (7 alumnos)', d: '25, 30, 20, 35, 30, 40, 30', at: 250, atx: 'un gasto de 250 pesos' }
  };
  var CD = X.lee('EST1-U1-T04-EJ01') || { pre: 'cal', d: PRE.cal.d, pob: 0, atip: false };

  function stats(d, pob) {
    var n = d.length, sx = d.reduce(function (a, v) { return a + v; }, 0), m = sx / n, o = d.slice().sort(function (a, b) { return a - b; });
    var med = n % 2 ? o[(n - 1) / 2] : (o[n / 2 - 1] + o[n / 2]) / 2, c = {}; d.forEach(function (v) { c[v] = (c[v] || 0) + 1; });
    var fm = Math.max.apply(null, Object.keys(c).map(function (k) { return c[k]; }));
    var modas = fm > 1 ? Object.keys(c).filter(function (k) { return c[k] === fm; }).map(Number).sort(function (a, b) { return a - b; }) : [];
    var ss = d.reduce(function (a, v) { return a + (v - m) * (v - m); }, 0), den = pob ? n : n - 1, v = den > 0 ? ss / den : NaN, s = Math.sqrt(v);
    return { n: n, sx: sx, m: m, o: o, med: med, modas: modas, fm: fm, ss: ss, den: den, v: v, s: s, rg: o[n - 1] - o[0], cv: m ? 100 * s / Math.abs(m) : NaN };
  }
  function datos() { var d = X.nums(CD.d); if (CD.atip && d.length) { var p = PRE[CD.pre]; d.push(p ? p.at : Math.max.apply(null, d) + 3 * ((Math.max.apply(null, d) - Math.min.apply(null, d)) || 1)); } return d; }

  function recta(d, S) {
    var W = 560, L = 26, R = 26, mn = Math.min(S.o[0], S.m), mx = Math.max(S.o[S.n - 1], S.m), sp = (mx - mn) || 1, sx = function (v) { return L + (W - L - R) * (v - mn) / sp; };
    var base = 150, c = {}, s = '<svg class="est-svg" viewBox="0 0 ' + W + ' 230" role="img" aria-label="Datos en la recta numérica con la media y la mediana">';
    /* desviaciones x − x̄ como segmentos desde la media */
    d.forEach(function (v, i) {
      var y = 18 + i * Math.min(10, 100 / d.length);
      s += '<line class="est-draw" pathLength="1" style="--d:' + (i * .06) + 's" x1="' + sx(S.m) + '" x2="' + sx(v) + '" y1="' + y + '" y2="' + y + '" stroke="' + (v >= S.m ? '#2f9e44' : '#e03131') + '" stroke-width="3" stroke-linecap="round"><title>x − x̄ = ' + X.r(v - S.m) + '</title></line>';
    });
    s += '<line x1="' + (L - 8) + '" x2="' + (W - R + 8) + '" y1="' + base + '" y2="' + base + '" stroke="#334155" stroke-width="1.6"/>';
    var paso = 1; while (sp / paso > 12) paso *= (String(paso)[0] === '2' ? 2.5 : 2); if (sp < 3) paso = .5;
    for (var t = Math.ceil(mn / paso) * paso; t <= mx + 1e-9; t += paso) s += '<line x1="' + sx(t) + '" x2="' + sx(t) + '" y1="' + base + '" y2="' + (base + 5) + '" stroke="#334155"/><text x="' + sx(t) + '" y="' + (base + 18) + '" text-anchor="middle" font-size="11" fill="#334155">' + X.f(t, 2) + '</text>';
    S.o.forEach(function (v, i) { c[v] = (c[v] || 0) + 1; s += '<circle class="est-drop" style="--d:' + (i * .05) + 's" cx="' + sx(v) + '" cy="' + (base - 7 - (c[v] - 1) * 12) + '" r="5.5" fill="' + (S.modas.indexOf(v) >= 0 ? '#2f9e44' : '#74c0fc') + '" stroke="#fff"/>'; });
    var mk = function (v, col, et, dy) { return '<line x1="' + sx(v) + '" x2="' + sx(v) + '" y1="10" y2="' + (base + 24) + '" stroke="' + col + '" stroke-width="2" stroke-dasharray="5 4"/><text x="' + sx(v) + '" y="' + (base + 38 + dy) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + col + '">' + et + '</text>'; };
    var cerca = Math.abs(sx(S.m) - sx(S.med)) < 60;
    s += mk(S.m, '#e03131', 'x̄ = ' + X.r(S.m), 0) + mk(S.med, '#1c7ed6', 'Mediana = ' + X.r(S.med), cerca ? 16 : 0);
    return s + '<text x="' + (W - 4) + '" y="12" text-anchor="end" font-size="10.5" fill="#64748b"><tspan fill="#2f9e44" font-weight="800">━</tspan> x − x̄ &gt; 0  <tspan fill="#e03131" font-weight="800">━</tspan> x − x̄ &lt; 0  <tspan fill="#2f9e44" font-weight="800">●</tspan> moda</text></svg>';
  }

  function cdR() {
    var d = datos(), t = $('#cd-tbl');
    document.querySelectorAll('#cd-pop [data-p]').forEach(function (b) { b.classList.toggle('active', +b.dataset.p === CD.pob); });
    $('#cd-atip').checked = CD.atip;
    $('#cd-atip').nextElementSibling.innerHTML = 'Agregar un valor atípico' + (PRE[CD.pre] ? ' (' + PRE[CD.pre].atx + ')' : '');
    if (d.length < 2) { $('#cd-svg').innerHTML = '<div class="small text-muted p-3">Escribe al menos dos datos numéricos.</div>'; ['#cd-tiles', '#cd-eleg', '#cd-pasos'].forEach(function (s) { $(s).innerHTML = ''; }); t.querySelector('tbody').innerHTML = ''; t.querySelector('tfoot').innerHTML = ''; return; }
    var S = stats(d, CD.pob), sv = CD.pob ? 'σ' : 's', nn = CD.pob ? 'N' : 'n', mb = CD.pob ? 'μ' : '\\bar{x}';
    $('#cd-svg').innerHTML = recta(d, S);
    $('#cd-tiles').innerHTML = X.kpi('Media ' + (CD.pob ? 'μ' : 'x̄'), X.r(S.m), '#e03131') + X.kpi('Mediana', X.r(S.med), '#1c7ed6') + X.kpi('Moda', S.modas.length ? S.modas.map(function (v) { return X.f(v, 3); }).join(', ') : 'no hay', '#2f9e44')
      + X.kpi('Rango', X.f(S.rg, 4), '#f08c00') + X.kpi('Varianza ' + sv + '²', X.r(S.v), '#7048e8') + X.kpi('Desv. est. ' + sv, X.r(S.s), '#7048e8') + X.kpi('CV', X.f(S.cv, 2) + ' %', '#0c8599');
    cdMed(); cdTabla(d, S); cdPasos(d, S);
    /* ¿qué medida elegir? */
    var dif = S.m - S.med, base = stats(X.nums(CD.d), CD.pob);
    $('#cd-eleg').innerHTML = '<i class="bi bi-lightbulb me-1"></i><b>¿Qué medida representa mejor a los datos?</b> '
      + (CD.atip ? 'Con el valor atípico la media pasó de ' + X.r(base.m) + ' a <b style="color:#e03131">' + X.r(S.m) + '</b>, mientras que la mediana pasó de ' + X.r(base.med) + ' a <b style="color:#1c7ed6">' + X.r(S.med) + '</b>: la <b>mediana es resistente</b> a los valores extremos y aquí representa mejor al grupo. La desviación estándar también creció de ' + X.r(base.s) + ' a ' + X.r(S.s) + '.'
        : Math.abs(dif) <= .25 * (S.s || 1) ? 'La media y la mediana son parecidas (diferencia ' + X.r(Math.abs(dif)) + '): los datos son aproximadamente simétricos y la <b>media</b> es adecuada porque usa todos los datos.'
        : 'La media (' + X.r(S.m) + ') está a la ' + (dif > 0 ? 'derecha' : 'izquierda') + ' de la mediana (' + X.r(S.med) + '): hay asimetría y conviene reportar la <b>mediana</b>.')
      + ' La <b>moda</b> es útil sobre todo con variables cualitativas o cuando interesa el valor más frecuente.';
  }
  /* ---- Medida seleccionada: una sola tabla que muestra las columnas que usa cada medida (como en u1-02) ---- */
  var MED = [
    { k: 'todas', t: 'Todas', ic: 'bi-grid-3x3-gap-fill', c: '#334155' },
    { k: 'media', t: 'Media', ic: 'bi-graph-up', c: '#e03131' },
    { k: 'mediana', t: 'Mediana', ic: 'bi-distribute-vertical', c: '#1c7ed6' },
    { k: 'moda', t: 'Moda', ic: 'bi-bar-chart-fill', c: '#2f9e44' },
    { k: 'rango', t: 'Rango', ic: 'bi-arrows-expand', c: '#f08c00' },
    { k: 'var', t: 'Varianza', ic: 'bi-bounding-box', c: '#7048e8' },
    { k: 'sd', t: 'Desv. estándar', ic: 'bi-rulers', c: '#5f3dc4' },
    { k: 'cv', t: 'Coef. de variación', ic: 'bi-percent', c: '#0c8599' }
  ];
  var medK = function () { return MED.some(function (m) { return m.k === CD.m; }) ? CD.m : 'todas'; };
  var medC = function () { var k = medK(); return MED.filter(function (m) { return m.k === k; })[0].c; };
  function cdMed() {
    var k = medK();
    $('#cd-med').innerHTML = MED.map(function (m) { return '<button type="button" class="cd-mb ' + (m.k === k ? 'on' : '') + '" data-cdm="' + m.k + '" aria-pressed="' + (m.k === k) + '" style="--c:' + m.c + '"><i class="bi ' + m.ic + ' me-1"></i>' + m.t + '</button>'; }).join('');
  }
  function cdTabla(d, S) {
    var k = medK(), t = $('#cd-tbl'), mu = CD.pob ? 'μ' : 'x̄', sv = CD.pob ? 'σ' : 's', nn = CD.pob ? 'N' : 'n', mb = CD.pob ? '\\mu' : '\\bar{x}';
    var ord = ['mediana', 'moda', 'rango', 'todas'].indexOf(k) >= 0, cnt = {};
    d.forEach(function (v) { cnt[v] = (cnt[v] || 0) + 1; });
    /* filas: en orden original (i) o ordenadas (posición), con el dato atípico marcado */
    var filas = d.map(function (v, i) { return { i: i, x: v, at: CD.atip && i === d.length - 1 }; });
    if (ord) filas = filas.slice().sort(function (a, b) { return a.x - b.x || a.i - b.i; });
    var cen = S.n % 2 ? [(S.n - 1) / 2] : [S.n / 2 - 1, S.n / 2];
    var dev = ['var', 'sd', 'cv', 'todas'].indexOf(k) >= 0, vec = k === 'moda' || k === 'todas';
    var head = '<tr><th>' + (ord ? 'Posición' : 'i') + '</th><th class="hf">x' + (ord ? ' (ordenado)' : '') + '</th>'
      + (vec ? '<th class="cd-col" style="--mc:#2f9e44">Veces que aparece</th>' : '')
      + (dev ? '<th class="cd-col" style="--mc:#e03131">x − ' + mu + '</th><th class="cd-col" style="--mc:#e8590c">(x − ' + mu + ')²</th>' : '') + '</tr>';
    t.querySelector('thead').innerHTML = head;
    t.querySelector('tbody').innerHTML = filas.map(function (r, p) {
      var dv = r.x - S.m, col = dv > 1e-12 ? '#2f9e44' : dv < -1e-12 ? '#e03131' : '#334155', ci = 0;
      var hl = (k === 'mediana' && cen.indexOf(p) >= 0) || (k === 'moda' && S.modas.indexOf(r.x) >= 0) || (k === 'rango' && (p === 0 || p === filas.length - 1));
      var cel = function (html, extra) { ci++; return '<td class="on' + (extra || '') + '" style="--ci:' + ci + ';--ri:' + p + '">' + html + '</td>'; };
      return '<tr class="' + (hl ? 'cd-hl' : '') + '"' + (r.at ? ' style="outline:2px dashed #e03131;outline-offset:-2px"' : '') + '><td>' + (ord ? p + 1 : r.i + 1) + '</td>'
        + '<td class="cf on' + (k === 'media' ? ' cd-x' : '') + '" style="--ci:0;--ri:' + p + '">' + X.f(r.x, 4) + (hl && k === 'rango' ? ' <small class="cd-tag">' + (p ? 'máx.' : 'mín.') + '</small>' : '') + (hl && k === 'mediana' ? ' <small class="cd-tag">centro</small>' : '') + '</td>'
        + (vec ? cel('<b style="color:#2f9e44">' + cnt[r.x] + '</b>' + (S.modas.indexOf(r.x) >= 0 ? ' <small class="cd-tag" style="--c:#2f9e44">moda</small>' : '')) : '')
        + (dev ? cel('<span style="color:' + col + ';font-weight:700">' + X.r(dv) + '</span>') + cel('<span style="color:#e8590c;font-weight:700">' + X.r(dv * dv) + '</span>') : '') + '</tr>';
    }).join('');
    /* pie: Σ de las columnas y el resultado de la medida en rojo */
    var nc = 2 + (vec ? 1 : 0) + (dev ? 2 : 0), modaTxt = S.modas.length ? S.modas.map(function (v) { return X.f(v, 4); }).join(', ') : 'no hay';
    var sum = (k === 'media' || dev) ? '<tr><td>Σ</td><td>' + X.f(S.sx, 4) + '</td>' + (vec ? '<td></td>' : '') + (dev ? '<td>0</td><td>' + X.r(S.ss) + '</td>' : '') + '</tr>' : '';
    var res = {
      todas: mb + ' = ' + X.r(S.m) + '\\quad \\text{Me} = ' + X.r(S.med) + '\\quad \\text{Mo} = ' + (S.modas.length ? modaTxt : '\\text{no hay}') + '\\quad ' + sv + ' = ' + X.r(S.s),
      media: mb + ' = \\frac{\\sum x}{' + nn + '} = \\frac{' + X.f(S.sx, 4) + '}{' + S.n + '} = ' + X.r(S.m),
      mediana: S.n % 2 ? '\\text{Me} = x_{(' + (S.n + 1) / 2 + ')} = ' + X.r(S.med) : '\\text{Me} = \\frac{' + X.f(S.o[S.n / 2 - 1], 4) + ' + ' + X.f(S.o[S.n / 2], 4) + '}{2} = ' + X.r(S.med),
      moda: '\\text{Mo} = ' + (S.modas.length ? modaTxt + '\\quad (\\text{aparece } ' + S.fm + '\\text{ veces})' : '\\text{no hay (ningún dato se repite)}'),
      rango: 'R = x_{máx} - x_{mín} = ' + X.f(S.o[S.n - 1], 4) + ' - ' + X.f(S.o[0], 4) + ' = ' + X.f(S.rg, 4),
      var: sv + '^2 = \\frac{\\sum (x - ' + mb + ')^2}{' + (CD.pob ? 'N' : 'n - 1') + '} = \\frac{' + X.r(S.ss) + '}{' + S.den + '} = ' + X.r(S.v),
      sd: sv + ' = \\sqrt{' + sv + '^2} = \\sqrt{' + X.r(S.v) + '} = ' + X.r(S.s),
      cv: 'CV = \\frac{' + sv + '}{' + mb + '} \\cdot 100 = \\frac{' + X.r(S.s) + '}{' + X.r(S.m) + '} \\cdot 100 = ' + X.f(S.cv, 2) + ' \\%'
    }[k];
    t.querySelector('tfoot').innerHTML = sum + '<tr class="cd-res"><td colspan="' + nc + '">' + X.fd(res) + '</td></tr>';
    t.style.setProperty('--mc', medC());
    X.math(t); X.replay(t, 'ola');
  }
  function cdPasos(d, S) {
    var k = medK(), sv = CD.pob ? 'σ' : 's', nn = CD.pob ? 'N' : 'n', mb = CD.pob ? '\\mu' : '\\bar{x}', mu = CD.pob ? 'μ' : 'x̄', i = 0, h = '';
    var modaTxt = S.modas.length ? S.modas.map(function (v) { return X.f(v, 4); }).join(', ') : 'no hay';
    var usa = function (lista) { return k === 'todas' || lista.indexOf(k) >= 0; };
    var st = function (tipo, tit, cuerpo) { return X.st(i++, tipo, tit, cuerpo); };
    h += st('d', 'Datos' + (usa(['mediana', 'moda', 'rango']) ? ' ordenados' : ''), '<div class="small mono" style="word-break:break-word">' + (usa(['mediana', 'moda', 'rango']) ? S.o : d).join(', ') + '</div><div class="small">' + nn + ' = ' + S.n + (usa(['media', 'var', 'sd', 'cv']) ? ', Σx = ' + X.f(S.sx, 4) : '') + '</div>');
    if (usa(['media', 'var', 'sd', 'cv'])) h += st('f', 'Media', X.fd(mb + ' = \\frac{\\sum x}{' + nn + '}')) + st('c', 'Sustituir', X.fd(mb + ' = \\frac{' + X.f(S.sx, 4) + '}{' + S.n + '} = ' + X.r(S.m)));
    if (usa(['mediana'])) h += st('c', 'Mediana', '<div class="small">' + (S.n % 2 ? nn + ' es impar: el dato central es el de la posición ' + (S.n + 1) / 2 + '.' : nn + ' es par: se promedian los datos de las posiciones ' + S.n / 2 + ' y ' + (S.n / 2 + 1) + '.') + '</div>'
      + (S.n % 2 ? X.fd('\\text{Me} = ' + X.r(S.med)) : X.fd('\\text{Me} = \\frac{' + X.f(S.o[S.n / 2 - 1], 4) + ' + ' + X.f(S.o[S.n / 2], 4) + '}{2} = ' + X.r(S.med))));
    if (usa(['moda'])) h += st('c', 'Moda', '<div class="small">Se cuenta cuántas veces aparece cada valor (columna «Veces que aparece»). ' + (S.modas.length ? 'El que más se repite (' + S.fm + ' veces) es la moda' + (S.modas.length > 1 ? '; hay ' + S.modas.length + ' valores empatados: la distribución es ' + (S.modas.length === 2 ? 'bimodal' : 'multimodal') : '') + '.' : 'Ningún valor se repite: no hay moda.') + '</div>' + X.fd('\\text{Mo} = ' + (S.modas.length ? modaTxt : '\\text{no hay}')));
    if (usa(['rango'])) h += st('c', 'Rango', '<div class="small">Dato mayor menos dato menor (primera y última fila de los datos ordenados).</div>' + X.fd('R = ' + X.f(S.o[S.n - 1], 4) + ' - ' + X.f(S.o[0], 4) + ' = ' + X.f(S.rg, 4)));
    if (usa(['var', 'sd', 'cv'])) h += st('f', 'Varianza ' + (CD.pob ? 'poblacional' : 'muestral'), X.fd(sv + '^2 = \\frac{\\sum (x - ' + mb + ')^2}{' + (CD.pob ? 'N' : 'n - 1') + '}'))
      + st('c', 'Sustituir', X.fd(sv + '^2 = \\frac{' + X.r(S.ss) + '}{' + S.den + '} = ' + X.r(S.v)));
    if (usa(['sd', 'cv'])) h += st('c', 'Desviación estándar', X.fd(sv + ' = \\sqrt{' + X.r(S.v) + '} = ' + X.r(S.s)));
    if (usa(['cv'])) h += st('c', 'Coeficiente de variación', X.fd('CV = \\frac{' + sv + '}{' + mb + '} \\cdot 100 = \\frac{' + X.r(S.s) + '}{' + X.r(S.m) + '} \\cdot 100 = ' + X.f(S.cv, 2) + ' \\%'));
    if (usa(['var', 'sd'])) h += st('v', 'Comprobar', '<div class="small">La suma de las desviaciones x − ' + mu + ' siempre es 0 (aquí ' + X.r(d.reduce(function (a, v) { return a + v - S.m; }, 0)) + '). Por eso se elevan al cuadrado.</div>');
    var ans = {
      todas: mu + ' = ' + X.r(S.m) + ' · Me = ' + X.r(S.med) + ' · Mo = ' + modaTxt + ' · R = ' + X.f(S.rg, 4) + ' · ' + sv + '² = ' + X.r(S.v) + ' · ' + sv + ' = ' + X.r(S.s) + ' · CV = ' + X.f(S.cv, 2) + ' %',
      media: mu + ' = ' + X.r(S.m), mediana: 'Me = ' + X.r(S.med), moda: 'Mo = ' + modaTxt, rango: 'R = ' + X.f(S.rg, 4),
      var: sv + '² = ' + X.r(S.v), sd: sv + ' = ' + X.r(S.s), cv: 'CV = ' + X.f(S.cv, 2) + ' %'
    }[k];
    $('#cd-pasos').innerHTML = h + '<div class="est-ans mt-2">' + ans + '</div>';
    X.math($('#cd-pasos'));
  }

  function cdPre() { $('#cd-pre').innerHTML = Object.keys(PRE).map(function (k) { return '<button type="button" class="btn btn-sm ' + (CD.pre === k ? 'btn-primary' : 'btn-outline-primary') + ' rounded-pill" data-cdp="' + k + '">' + PRE[k].n + '</button>'; }).join('') + '<span class="small text-muted align-self-center">Datos ilustrativos.</span>'; }
  function guarda() { X.guarda('EST1-U1-T04-EJ01', CD); }

  /* ---- Comparar con el coeficiente de variación ---- */
  var CV = [
    { n: 'Estaturas: alumnos vs. recién nacidos', u: 'cm', a: ['Alumnos de 5.º semestre', '158, 165, 170, 162, 175, 168, 160, 172'], b: ['Recién nacidos', '48, 50, 52, 49, 51, 47, 50, 53'] },
    { n: 'Precios: refresco vs. celular', u: 'pesos', a: ['Refresco de 600 ml en 6 tiendas', '18, 20, 22, 19, 21, 20'], b: ['Celular de gama media en 6 tiendas', '3500, 4200, 5000, 3800, 4500, 4100'] },
    { n: 'Tiempos: 100 m vs. maratón', u: 'min', a: ['100 m planos (min)', '0.22, 0.24, 0.21, 0.25, 0.23, 0.22'], b: ['Maratón (min)', '210, 245, 190, 260, 230, 225'] }
  ];
  var cvSel = 0;
  function cvR() {
    var c = CV[cvSel];
    $('#cv-pre').innerHTML = CV.map(function (x, i) { return '<button type="button" class="btn btn-sm ' + (i === cvSel ? 'btn-primary' : 'btn-outline-primary') + ' rounded-pill" data-cvp="' + i + '">' + x.n + '</button>'; }).join('') + '<span class="small text-muted align-self-center">Datos ilustrativos · s muestral.</span>';
    var R = [c.a, c.b].map(function (g) { return { t: g[0], d: X.nums(g[1]), S: stats(X.nums(g[1]), 0) }; }), may = R[0].S.cv > R[1].S.cv ? 0 : 1;
    $('#cv-out').innerHTML = R.map(function (r, i) {
      return '<div class="col-md-6"><div class="est-q" style="--c:' + (i ? '#7048e8' : '#1c7ed6') + '"><div class="fw-bold small mb-1">' + r.t + '</div><div class="small mono text-muted mb-2">' + r.d.join(', ') + ' ' + c.u + '</div>'
        + '<div class="d-flex flex-wrap gap-2">' + X.kpi('x̄', X.r(r.S.m), '#334155') + X.kpi('s', X.r(r.S.s), '#334155') + X.kpi('CV', X.f(r.S.cv, 2) + ' %', '#e03131') + '</div>'
        + '<div class="prog2 mt-2" style="height:10px;background:#eef2f7;border-radius:99px;overflow:hidden"><i style="display:block;height:100%;--w:' + Math.min(100, r.S.cv * 4) + '%;width:var(--w);background:' + (i ? '#7048e8' : '#1c7ed6') + ';transition:width .8s"></i></div></div></div>';
    }).join('') + '<div class="col-12"><div class="tip-box s-ok small"><b>Conclusión:</b> la desviación estándar de «' + R[R[0].S.s > R[1].S.s ? 0 : 1].t + '» es mayor en unidades (' + X.r(Math.max(R[0].S.s, R[1].S.s)) + ' contra ' + X.r(Math.min(R[0].S.s, R[1].S.s)) + '), pero en relación con su media la colección <b>más variable</b> es «' + R[may].t + '» (CV = <b style="color:#e03131">' + X.f(R[may].S.cv, 2) + ' %</b>).</div></div>';
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cdp]'); if (b) { CD.pre = b.dataset.cdp; CD.d = PRE[CD.pre].d; $('#cd-data').value = CD.d; guarda(); cdPre(); cdR(); return; }
    var p = e.target.closest('#cd-pop [data-p]'); if (p) { CD.pob = +p.dataset.p; guarda(); cdR(); return; }
    var m = e.target.closest('[data-cdm]'); if (m) { CD.m = m.dataset.cdm; guarda(); cdR(); return; }
    var v = e.target.closest('[data-cvp]'); if (v) { cvSel = +v.dataset.cvp; cvR(); }
  });
  document.addEventListener('input', function (e) { if (e.target.id === 'cd-data') { CD.d = e.target.value; CD.pre = null; guarda(); cdPre(); cdR(); } });
  document.addEventListener('change', function (e) { if (e.target.id === 'cd-atip') { CD.atip = e.target.checked; guarda(); cdR(); } });

  /* Sección 9 «Manual para la docencia»: inicia colapsada (solo el encabezado). Llegar por #s9 la abre. */
  function s9Abre() { var b = document.getElementById('s9-body'); if (b && window.bootstrap) bootstrap.Collapse.getOrCreateInstance(b, { toggle: false }).show(); }
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a[href="#s9"]')) s9Abre(); });
  window.addEventListener('hashchange', function () { if (location.hash === '#s9') s9Abre(); });

  function ini() { if (location.hash === '#s9') setTimeout(s9Abre, 300); $('#cd-data').value = CD.d; cdMed(); cdPre(); cdR(); cvR(); X.math(document.getElementById('sm')); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ini); else ini();
})();
