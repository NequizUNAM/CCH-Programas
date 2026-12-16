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
      s += '<line class="est-draw" pathLength="1" style="--d:' + (i * .06) + 's" x1="' + sx(S.m) + '" x2="' + sx(v) + '" y1="' + y + '" y2="' + y + '" stroke="' + (v >= S.m ? '#2f9e44' : '#e03131') + '" stroke-width="3" stroke-linecap="round"><title>x − x̄ = ' + X.f(v - S.m, 3) + '</title></line>';
    });
    s += '<line x1="' + (L - 8) + '" x2="' + (W - R + 8) + '" y1="' + base + '" y2="' + base + '" stroke="#334155" stroke-width="1.6"/>';
    var paso = 1; while (sp / paso > 12) paso *= (String(paso)[0] === '2' ? 2.5 : 2); if (sp < 3) paso = .5;
    for (var t = Math.ceil(mn / paso) * paso; t <= mx + 1e-9; t += paso) s += '<line x1="' + sx(t) + '" x2="' + sx(t) + '" y1="' + base + '" y2="' + (base + 5) + '" stroke="#334155"/><text x="' + sx(t) + '" y="' + (base + 18) + '" text-anchor="middle" font-size="11" fill="#334155">' + X.f(t, 2) + '</text>';
    S.o.forEach(function (v, i) { c[v] = (c[v] || 0) + 1; s += '<circle class="est-drop" style="--d:' + (i * .05) + 's" cx="' + sx(v) + '" cy="' + (base - 7 - (c[v] - 1) * 12) + '" r="5.5" fill="' + (S.modas.indexOf(v) >= 0 ? '#2f9e44' : '#74c0fc') + '" stroke="#fff"/>'; });
    var mk = function (v, col, et, dy) { return '<line x1="' + sx(v) + '" x2="' + sx(v) + '" y1="10" y2="' + (base + 24) + '" stroke="' + col + '" stroke-width="2" stroke-dasharray="5 4"/><text x="' + sx(v) + '" y="' + (base + 38 + dy) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + col + '">' + et + '</text>'; };
    var cerca = Math.abs(sx(S.m) - sx(S.med)) < 60;
    s += mk(S.m, '#e03131', 'x̄ = ' + X.f(S.m, 3), 0) + mk(S.med, '#1c7ed6', 'Mediana = ' + X.f(S.med, 3), cerca ? 16 : 0);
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
    $('#cd-tiles').innerHTML = X.kpi('Media ' + (CD.pob ? 'μ' : 'x̄'), X.f(S.m, 4), '#e03131') + X.kpi('Mediana', X.f(S.med, 4), '#1c7ed6') + X.kpi('Moda', S.modas.length ? S.modas.map(function (v) { return X.f(v, 3); }).join(', ') : 'no hay', '#2f9e44')
      + X.kpi('Rango', X.f(S.rg, 4), '#f08c00') + X.kpi('Varianza ' + sv + '²', X.f(S.v, 4), '#7048e8') + X.kpi('Desv. est. ' + sv, X.f(S.s, 4), '#7048e8') + X.kpi('CV', X.f(S.cv, 2) + ' %', '#0c8599');
    /* tabla de desviaciones */
    t.querySelector('thead').innerHTML = '<tr><th>i</th><th class="hf">x</th><th>x − ' + (CD.pob ? 'μ' : 'x̄') + '</th><th>(x − ' + (CD.pob ? 'μ' : 'x̄') + ')²</th></tr>';
    t.querySelector('tbody').innerHTML = d.map(function (v, i) {
      var dv = v - S.m, col = dv > 1e-12 ? '#2f9e44' : dv < -1e-12 ? '#e03131' : '#334155', at = CD.atip && i === d.length - 1;
      return '<tr' + (at ? ' style="outline:2px dashed #e03131;outline-offset:-2px"' : '') + '><td>' + (i + 1) + '</td><td class="cf on" style="--ci:0;--ri:' + i + '">' + X.f(v, 4) + '</td><td class="on" style="--ci:1;--ri:' + i + ';color:' + col + ';font-weight:700">' + X.f(dv, 4) + '</td><td class="on" style="--ci:2;--ri:' + i + ';color:#e8590c;font-weight:700">' + X.f(dv * dv, 4) + '</td></tr>';
    }).join('');
    t.querySelector('tfoot').innerHTML = '<tr><td>Σ</td><td>' + X.f(S.sx, 4) + '</td><td>0</td><td>' + X.f(S.ss, 4) + '</td></tr>';
    X.replay(t, 'ola');
    var ls = S.o.join(', ');
    $('#cd-pasos').innerHTML = X.st(0, 'd', 'Datos ordenados', '<div class="small mono" style="word-break:break-word">' + ls + '</div><div class="small">' + nn + ' = ' + S.n + ', Σx = ' + X.f(S.sx, 4) + '</div>')
      + X.st(1, 'f', 'Media', X.fd(mb + ' = \\frac{\\sum x}{' + nn + '}'))
      + X.st(2, 'c', 'Sustituir', X.fd(mb + ' = \\frac{' + X.f(S.sx, 4) + '}{' + S.n + '} = ' + X.f(S.m, 4)))
      + X.st(3, 'c', 'Mediana', '<div class="small">' + (S.n % 2 ? 'n es impar: el dato central es el de la posición ' + (S.n + 1) / 2 + '.' : 'n es par: se promedian los datos de las posiciones ' + S.n / 2 + ' y ' + (S.n / 2 + 1) + '.') + '</div>'
        + (S.n % 2 ? X.fd('\\text{Me} = ' + X.f(S.med, 4)) : X.fd('\\text{Me} = \\frac{' + X.f(S.o[S.n / 2 - 1], 4) + ' + ' + X.f(S.o[S.n / 2], 4) + '}{2} = ' + X.f(S.med, 4))))
      + X.st(4, 'f', 'Varianza ' + (CD.pob ? 'poblacional' : 'muestral'), X.fd(sv + '^2 = \\frac{\\sum (x - ' + mb + ')^2}{' + (CD.pob ? 'N' : 'n - 1') + '}'))
      + X.st(5, 'c', 'Sustituir', X.fd(sv + '^2 = \\frac{' + X.f(S.ss, 4) + '}{' + S.den + '} = ' + X.f(S.v, 4) + ' \\qquad ' + sv + ' = \\sqrt{' + X.f(S.v, 4) + '} = ' + X.f(S.s, 4)))
      + X.st(6, 'c', 'Coeficiente de variación', X.fd('CV = \\frac{' + sv + '}{' + mb + '} \\cdot 100 = \\frac{' + X.f(S.s, 4) + '}{' + X.f(S.m, 4) + '} \\cdot 100 = ' + X.f(S.cv, 2) + ' \\%'))
      + X.st(7, 'v', 'Comprobar', '<div class="small">La suma de las desviaciones x − ' + (CD.pob ? 'μ' : 'x̄') + ' siempre es 0 (aquí ' + X.f(d.reduce(function (a, v) { return a + v - S.m; }, 0), 6) + '). Por eso se elevan al cuadrado.</div>')
      + '<div class="est-ans mt-2">' + (CD.pob ? 'μ' : 'x̄') + ' = ' + X.f(S.m, 4) + ' · Me = ' + X.f(S.med, 4) + ' · Mo = ' + (S.modas.length ? S.modas.map(function (v) { return X.f(v, 3); }).join(', ') : 'no hay') + ' · ' + sv + ' = ' + X.f(S.s, 4) + ' · CV = ' + X.f(S.cv, 2) + ' %</div>';
    X.math($('#cd-pasos'));
    /* ¿qué medida elegir? */
    var dif = S.m - S.med, base = stats(X.nums(CD.d), CD.pob);
    $('#cd-eleg').innerHTML = '<i class="bi bi-lightbulb me-1"></i><b>¿Qué medida representa mejor a los datos?</b> '
      + (CD.atip ? 'Con el valor atípico la media pasó de ' + X.f(base.m, 3) + ' a <b style="color:#e03131">' + X.f(S.m, 3) + '</b>, mientras que la mediana pasó de ' + X.f(base.med, 3) + ' a <b style="color:#1c7ed6">' + X.f(S.med, 3) + '</b>: la <b>mediana es resistente</b> a los valores extremos y aquí representa mejor al grupo. La desviación estándar también creció de ' + X.f(base.s, 3) + ' a ' + X.f(S.s, 3) + '.'
        : Math.abs(dif) <= .25 * (S.s || 1) ? 'La media y la mediana son parecidas (diferencia ' + X.f(Math.abs(dif), 3) + '): los datos son aproximadamente simétricos y la <b>media</b> es adecuada porque usa todos los datos.'
        : 'La media (' + X.f(S.m, 3) + ') está a la ' + (dif > 0 ? 'derecha' : 'izquierda') + ' de la mediana (' + X.f(S.med, 3) + '): hay asimetría y conviene reportar la <b>mediana</b>.')
      + ' La <b>moda</b> es útil sobre todo con variables cualitativas o cuando interesa el valor más frecuente.';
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
        + '<div class="d-flex flex-wrap gap-2">' + X.kpi('x̄', X.f(r.S.m, 3), '#334155') + X.kpi('s', X.f(r.S.s, 3), '#334155') + X.kpi('CV', X.f(r.S.cv, 2) + ' %', '#e03131') + '</div>'
        + '<div class="prog2 mt-2" style="height:10px;background:#eef2f7;border-radius:99px;overflow:hidden"><i style="display:block;height:100%;--w:' + Math.min(100, r.S.cv * 4) + '%;width:var(--w);background:' + (i ? '#7048e8' : '#1c7ed6') + ';transition:width .8s"></i></div></div></div>';
    }).join('') + '<div class="col-12"><div class="tip-box s-ok small"><b>Conclusión:</b> la desviación estándar de «' + R[R[0].S.s > R[1].S.s ? 0 : 1].t + '» es mayor en unidades (' + X.f(Math.max(R[0].S.s, R[1].S.s), 3) + ' contra ' + X.f(Math.min(R[0].S.s, R[1].S.s), 3) + '), pero en relación con su media la colección <b>más variable</b> es «' + R[may].t + '» (CV = <b style="color:#e03131">' + X.f(R[may].S.cv, 2) + ' %</b>).</div></div>';
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cdp]'); if (b) { CD.pre = b.dataset.cdp; CD.d = PRE[CD.pre].d; $('#cd-data').value = CD.d; guarda(); cdPre(); cdR(); return; }
    var p = e.target.closest('#cd-pop [data-p]'); if (p) { CD.pob = +p.dataset.p; guarda(); cdR(); return; }
    var v = e.target.closest('[data-cvp]'); if (v) { cvSel = +v.dataset.cvp; cvR(); }
  });
  document.addEventListener('input', function (e) { if (e.target.id === 'cd-data') { CD.d = e.target.value; CD.pre = null; guarda(); cdPre(); cdR(); } });
  document.addEventListener('change', function (e) { if (e.target.id === 'cd-atip') { CD.atip = e.target.checked; guarda(); cdR(); } });

  function ini() { $('#cd-data').value = CD.d; cdPre(); cdR(); cvR(); X.math(document.getElementById('sm')); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ini); else ini();
})();
