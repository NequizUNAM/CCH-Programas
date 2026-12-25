/* EST1-U1-T03 · Representación gráfica: secciones agregadas a la app «Frecuencias».
   sb  Gráfica de barras y gráfica circular (variables cualitativas) · EJ01 en localStorage
   sp  Gráfica de puntos (datos cuantitativos sin agrupar) · EJ02 en localStorage */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var X = window.EX;
  var NS = 'http://www.w3.org/2000/svg';

  /* ======================= sb · Barras y circular ======================= */
  var PRE_B = {
    tit: { n: 'Titanic: personas a bordo por clase', real: true, filas: [['1.ª clase', 325], ['2.ª clase', 285], ['3.ª clase', 706], ['Tripulación', 885]] },
    dep: { n: 'Deporte favorito del grupo', filas: [['Fútbol', 14], ['Básquetbol', 7], ['Voleibol', 5], ['Natación', 3], ['Ninguno', 6]] },
    mus: { n: 'Género musical preferido', filas: [['Pop', 9], ['Regional', 8], ['Rock', 6], ['Reguetón', 7], ['Otro', 2]] }
  };
  var GB = X.lee('EST1-U1-T03-EJ01') || { pre: 'tit', filas: PRE_B.tit.filas.map(function (r) { return r.slice(); }), modo: 'ambas' };
  function gbFilas() { return GB.filas.filter(function (r) { return String(r[0]).trim() && +r[1] > 0; }).map(function (r) { return [String(r[0]).trim(), Math.round(+r[1])]; }); }
  function gbEd() {
    $('#gb-ed').innerHTML = GB.filas.map(function (r, i) {
      return '<div class="input-group input-group-sm mb-1"><span class="input-group-text" style="background:' + X.pastel(i) + ';border-color:' + X.fuerte(i) + '"></span>'
        + '<input class="form-control" aria-label="Categoría ' + (i + 1) + '" data-gbn="' + i + '" value="' + X.esc(r[0]) + '">'
        + '<input class="form-control text-end" style="max-width:5.5rem" type="number" min="0" step="1" aria-label="Frecuencia de la categoría ' + (i + 1) + '" data-gbf="' + i + '" value="' + r[1] + '">'
        + '<button class="btn btn-outline-secondary" type="button" data-gbx="' + i + '" aria-label="Quitar categoría"' + (GB.filas.length < 3 ? ' disabled' : '') + '><i class="bi bi-x-lg"></i></button></div>';
    }).join('') + (GB.filas.length < 10 ? '<button class="btn btn-sm btn-link px-0" type="button" id="gb-add"><i class="bi bi-plus-circle me-1"></i>Agregar categoría</button>' : '');
  }
  function gbPre() {
    $('#gb-pre').innerHTML = Object.keys(PRE_B).map(function (k) { return '<button type="button" class="btn btn-sm ' + (GB.pre === k ? 'btn-primary' : 'btn-outline-primary') + ' rounded-pill" data-gbp="' + k + '">' + PRE_B[k].n + '</button>'; }).join('')
      + '<span class="small text-muted">' + (GB.pre === 'tit' ? 'Datos reales: Dawson (1995), <i>Journal of Statistics Education</i> 3(3).' : 'Datos ilustrativos.') + '</span>';
  }
  function barras(filas, n) {
    var W = 420, H = 270, L = 44, B = 52, T = 14, max = Math.max.apply(null, filas.map(function (r) { return r[1]; }));
    var paso = Math.pow(10, Math.floor(Math.log10(max))) / 2; while (max / paso > 6) paso *= 2; var top = Math.ceil(max / paso) * paso;
    var bw = (W - L - 10) / filas.length, s = '<svg class="est-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Gráfica de barras de las frecuencias">';
    for (var v = 0; v <= top + 1e-9; v += paso) { var y = H - B - (H - B - T) * v / top; s += '<line x1="' + L + '" x2="' + (W - 6) + '" y1="' + y + '" y2="' + y + '" stroke="#e2e8f0"/><text x="' + (L - 6) + '" y="' + (y + 4) + '" text-anchor="end" font-size="11" fill="#64748b">' + X.f(v, 2) + '</text>'; }
    filas.forEach(function (r, i) {
      var h = (H - B - T) * r[1] / top, x = L + i * bw + bw * .15, w = bw * .7;
      s += '<rect class="est-grow" style="--d:' + (i * .12) + 's" x="' + x + '" y="' + (H - B - h) + '" width="' + w + '" height="' + h + '" rx="4" fill="' + X.fuerte(i) + '"><title>' + X.esc(r[0]) + ': ' + r[1] + '</title></rect>'
        + '<text x="' + (x + w / 2) + '" y="' + (H - B - h - 5) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#c62828">' + r[1] + '</text>'
        + '<text x="' + (x + w / 2) + '" y="' + (H - B + 16) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">' + X.esc(r[0].length > 12 ? r[0].slice(0, 11) + '…' : r[0]) + '</text>';
    });
    s += '<line x1="' + L + '" x2="' + (W - 6) + '" y1="' + (H - B) + '" y2="' + (H - B) + '" stroke="#334155" stroke-width="1.5"/><text x="12" y="' + ((H - B) / 2) + '" transform="rotate(-90 12 ' + ((H - B) / 2) + ')" text-anchor="middle" font-size="11" fill="#64748b">Frecuencia f</text>';
    s += '<text x="' + ((W + L) / 2) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="11" fill="#64748b">Las barras están separadas: las categorías no son un intervalo numérico</text>';
    return s + '</svg>';
  }
  function circular(filas, n) {
    var R = 105, cx = 130, cy = 125, a0 = -Math.PI / 2, s = '<svg class="est-svg" viewBox="0 0 260 260" role="img" aria-label="Gráfica circular de las frecuencias relativas">';
    filas.forEach(function (r, i) {
      var ang = 2 * Math.PI * r[1] / n, a1 = a0 + ang, med = a0 + ang / 2;
      /* data-*: ángulos del sector para la rebanada 3D (js/3d/c3d-est1-t03.js, G33) */
      var dat = ' data-cx="' + cx + '" data-cy="' + cy + '" data-r="' + R + '" data-a0="' + a0 + '" data-a1="' + a1 + '"';
      var p = filas.length === 1 ? '<circle class="est-sector"' + dat + ' cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="' + X.fuerte(i) + '"/>'
        : '<path class="est-sector"' + dat + ' d="M' + cx + ' ' + cy + ' L' + (cx + R * Math.cos(a0)) + ' ' + (cy + R * Math.sin(a0)) + ' A' + R + ' ' + R + ' 0 ' + (ang > Math.PI ? 1 : 0) + ' 1 ' + (cx + R * Math.cos(a1)) + ' ' + (cy + R * Math.sin(a1)) + 'Z" fill="' + X.fuerte(i) + '" stroke="#fff" stroke-width="2"/>';
      s += '<g class="est-slice" style="--d:' + (i * .12) + 's"><title>' + X.esc(r[0]) + ': ' + X.f(100 * r[1] / n, 1) + ' %</title>' + p
        + (ang > .3 ? '<text x="' + (cx + R * .65 * Math.cos(med)) + '" y="' + (cy + R * .65 * Math.sin(med) + 4) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">' + X.f(100 * r[1] / n, 1) + '%</text>' : '') + '</g>';
      a0 = a1;
    });
    return s + '<text x="130" y="252" text-anchor="middle" font-size="11" fill="#64748b">Ángulo = f<tspan font-size="8" dy="3">r</tspan><tspan dy="-3"> · 360°</tspan></text></svg>';
  }
  function gbR() {
    var filas = gbFilas(), n = filas.reduce(function (a, r) { return a + r[1]; }, 0), t = $('#gb-tbl');
    $('#gb-wb').hidden = GB.modo === 'circ'; $('#gb-wc').hidden = GB.modo === 'barras';
    $('#gb-wb').className = GB.modo === 'barras' ? 'col-12' : 'col-md-7'; $('#gb-wc').className = GB.modo === 'circ' ? 'col-md-8 mx-auto' : 'col-md-5';
    document.querySelectorAll('#gb-modo [data-m]').forEach(function (b) { b.classList.toggle('active', b.dataset.m === GB.modo); });
    if (!filas.length || !n) { $('#gb-barras').innerHTML = $('#gb-circ').innerHTML = '<div class="small text-muted p-3">Escribe al menos una categoría con frecuencia mayor que 0.</div>'; t.querySelector('tbody').innerHTML = ''; $('#gb-paso').innerHTML = ''; return; }
    $('#gb-barras').innerHTML = barras(filas, n); $('#gb-circ').innerHTML = circular(filas, n);
    t.querySelector('thead').innerHTML = '<tr><th>Categoría</th><th class="hf">f</th><th class="hf">f<sub>r</sub></th><th class="hf">%</th><th>Ángulo</th></tr>';
    t.querySelector('tbody').innerHTML = filas.map(function (r, i) {
      return '<tr><td class="cv"><span class="d-inline-block rounded-circle me-1" style="width:.7em;height:.7em;background:' + X.fuerte(i) + '"></span>' + X.esc(r[0]) + '</td><td class="cf">' + r[1] + '</td><td class="cf">' + X.r(r[1] / n) + '</td><td class="cf">' + X.f(100 * r[1] / n, 2) + ' %</td><td>' + X.f(360 * r[1] / n, 1) + '°</td></tr>';
    }).join('');
    t.querySelector('tfoot').innerHTML = '<tr><td>Σ</td><td>' + n + '</td><td>1</td><td>100 %</td><td>360°</td></tr>';
    var m = filas.reduce(function (a, r) { return r[1] > a[1] ? r : a; });
    $('#gb-paso').innerHTML = X.st(0, 'd', 'Datos de la categoría más frecuente', '<div class="small">«' + X.esc(m[0]) + '»: f = ' + m[1] + ' de n = ' + n + '.</div>')
      + X.st(1, 'f', 'Ángulo del sector', X.fd('\\theta = \\frac{f}{n} \\cdot 360°'))
      + X.st(2, 'c', 'Sustituir', X.fd('\\theta = \\frac{' + m[1] + '}{' + n + '} \\cdot 360° = ' + X.f(360 * m[1] / n, 1) + '°'))
      + X.st(3, 'v', '¿Cuándo usar cada gráfica?', '<div class="small">La <b>circular</b> compara cada parte con el <b>total</b> (los porcentajes suman 100 %); la de <b>barras</b> compara mejor las categorías entre sí, sobre todo si las frecuencias son parecidas o hay muchas categorías.</div>');
    X.math($('#gb-paso'));
  }
  function gbSave() { X.guarda('EST1-U1-T03-EJ01', GB); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-gbp]'); if (b) { GB.pre = b.dataset.gbp; GB.filas = PRE_B[GB.pre].filas.map(function (r) { return r.slice(); }); gbSave(); gbEd(); gbPre(); gbR(); return; }
    var x = e.target.closest('[data-gbx]'); if (x) { GB.filas.splice(+x.dataset.gbx, 1); GB.pre = null; gbSave(); gbEd(); gbPre(); gbR(); return; }
    if (e.target.closest('#gb-add')) { GB.filas.push(['Nueva', 1]); GB.pre = null; gbSave(); gbEd(); gbPre(); gbR(); return; }
    var m = e.target.closest('#gb-modo [data-m]'); if (m) { GB.modo = m.dataset.m; gbSave(); gbR(); return; }
    if (e.target.closest('#gb-play')) gbR();
  });
  document.addEventListener('input', function (e) {
    var t = e.target; if (t.dataset.gbn === undefined && t.dataset.gbf === undefined) return;
    if (t.dataset.gbn !== undefined) GB.filas[+t.dataset.gbn][0] = t.value; else GB.filas[+t.dataset.gbf][1] = +t.value;
    if (GB.pre) { GB.pre = null; gbPre(); } gbSave(); gbR();
  });

  /* ======================= sp · Gráfica de puntos ======================= */
  var PRE_P = {
    her: { n: 'Hermanos (30 alumnos)', d: '1, 2, 0, 1, 3, 1, 2, 2, 1, 0, 4, 1, 2, 1, 1, 3, 0, 2, 1, 2, 1, 1, 0, 2, 3, 1, 2, 1, 1, 2' },
    cal: { n: 'Calificaciones de un examen', d: '7, 8, 6, 9, 8, 7, 10, 8, 5, 7, 8, 9, 6, 8, 7, 8, 9, 7, 8, 6, 8, 7, 9, 10, 8' },
    tra: { n: 'Minutos de traslado (con un dato atípico)', d: '35, 40, 45, 40, 50, 30, 45, 40, 35, 55, 40, 45, 50, 40, 35, 45, 40, 120, 45, 50, 40, 35' }
  };
  var GP = X.lee('EST1-U1-T03-EJ02') || { pre: 'her', d: PRE_P.her.d };
  /* cuartil por el método (n+1)p, el mismo de la app de cuartiles */
  function cuart(o, p) { var r = (o.length + 1) * p, k = Math.floor(r); if (k < 1) return o[0]; if (k >= o.length) return o[o.length - 1]; return o[k - 1] + (r - k) * (o[k] - o[k - 1]); }
  function gpR(anim) {
    var d = X.nums(GP.d), svg = $('#gp-svg');
    if (d.length < 2) { svg.innerHTML = '<div class="small text-muted p-3">Escribe al menos dos datos numéricos.</div>'; $('#gp-kpi').innerHTML = $('#gp-lect').innerHTML = ''; return; }
    var o = d.slice().sort(function (a, b) { return a - b; }), mn = o[0], mx = o[o.length - 1], c = {};
    o.forEach(function (v) { c[v] = (c[v] || 0) + 1; });
    var vals = Object.keys(c).map(Number).sort(function (a, b) { return a - b; }), fmax = Math.max.apply(null, vals.map(function (v) { return c[v]; }));
    var modas = vals.filter(function (v) { return c[v] === fmax; });
    var W = 560, L = 24, Rm = 24, base = 210, span = mx - mn || 1, sx = function (v) { return L + (W - L - Rm) * (v - mn) / span; };
    var r = Math.max(4, Math.min(10, Math.min((W - L - Rm) / (vals.length * 2.6), 170 / (fmax * 2.2)))), H = base + 46;
    var s = '<svg class="est-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Gráfica de puntos de ' + d.length + ' datos">';
    s += '<line x1="' + (L - 10) + '" x2="' + (W - Rm + 10) + '" y1="' + base + '" y2="' + base + '" stroke="#334155" stroke-width="1.6"/>';
    /* marcas del eje: todos los enteros si caben, si no un paso redondo */
    var paso = 1; while (span / paso > 14) paso *= (String(paso)[0] === '2' ? 2.5 : 2);
    if (o.some(function (v) { return v % 1; }) && span < 4) paso = .5;
    for (var t = Math.ceil(mn / paso) * paso; t <= mx + 1e-9; t += paso) s += '<line x1="' + sx(t) + '" x2="' + sx(t) + '" y1="' + base + '" y2="' + (base + 6) + '" stroke="#334155"/><text x="' + sx(t) + '" y="' + (base + 20) + '" text-anchor="middle" font-size="11.5" fill="#334155">' + X.f(t, 2) + '</text>';
    var q1 = cuart(o, .25), q3 = cuart(o, .75), ric = q3 - q1, li = q1 - 1.5 * ric, ls = q3 + 1.5 * ric, k = 0;
    vals.forEach(function (v) {
      for (var j = 0; j < c[v]; j++) {
        var at = v < li || v > ls, m = modas.indexOf(v) >= 0;
        s += '<circle class="est-dot' + (anim ? ' est-drop' : '') + '" style="--d:' + (k++ * .03) + 's" cx="' + sx(v) + '" cy="' + (base - r - 2 - j * (2 * r + 2)) + '" r="' + r + '" fill="' + (at ? '#e03131' : m ? '#1c7ed6' : '#74c0fc') + '" stroke="#fff" stroke-width="1.2"><title>' + X.f(v, 3) + '</title></circle>';
      }
      if (c[v] === fmax) s += '<text x="' + sx(v) + '" y="' + (base - r - 8 - (c[v] - 1) * (2 * r + 2) - r) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#1c7ed6">' + c[v] + '</text>';
    });
    s += '<text x="' + (W / 2) + '" y="' + (H - 4) + '" text-anchor="middle" font-size="11" fill="#64748b"><tspan fill="#1c7ed6" font-weight="800">●</tspan> moda  <tspan fill="#e03131" font-weight="800">●</tspan> posible atípico (fuera de Q₁ − 1.5·RIC a Q₃ + 1.5·RIC)</text>';
    svg.innerHTML = s + '</svg>';
    $('#gp-kpi').innerHTML = X.kpi('n', d.length, '#334155') + X.kpi('Mínimo', X.f(mn, 3), '#1c7ed6') + X.kpi('Máximo', X.f(mx, 3), '#1c7ed6') + X.kpi('Rango', X.f(mx - mn, 3), '#7048e8') + X.kpi('Moda', modas.map(function (v) { return X.f(v, 3); }).join(', '), '#2f9e44');
    var at = o.filter(function (v) { return v < li || v > ls; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
    var huecos = []; if (o.every(function (v) { return v % 1 === 0; }) && span <= 40) for (var h = mn + 1; h < mx; h++) if (!c[h]) huecos.push(h);
    var med = cuart(o, .5), cola = (mx - med) - (med - mn);
    $('#gp-lect').innerHTML = '<i class="bi bi-eye me-1"></i><b>Lectura de la gráfica.</b> Los datos van de ' + X.f(mn, 3) + ' a ' + X.f(mx, 3) + ' (rango ' + X.f(mx - mn, 3) + ') y el valor más repetido es <b>' + modas.map(function (v) { return X.f(v, 3); }).join(' y ') + '</b> (' + fmax + ' veces). '
      + (Math.abs(cola) <= .1 * span ? 'La forma es aproximadamente <b>simétrica</b>. ' : 'La cola es más larga hacia la <b>' + (cola > 0 ? 'derecha' : 'izquierda') + '</b> (asimetría ' + (cola > 0 ? 'positiva' : 'negativa') + '). ')
      + (huecos.length ? 'Hay <b>huecos</b> en ' + huecos.slice(0, 6).join(', ') + (huecos.length > 6 ? '…' : '') + '. ' : '')
      + (at.length ? 'El valor <b style="color:#e03131">' + at.map(function (v) { return X.f(v, 3); }).join(', ') + '</b> se aleja del resto: revisa si es un error de captura o un caso real distinto.' : 'No se ven valores atípicos.');
  }
  function gpPre() { $('#gp-pre').innerHTML = Object.keys(PRE_P).map(function (k) { return '<button type="button" class="btn btn-sm ' + (GP.pre === k ? 'btn-primary' : 'btn-outline-primary') + ' rounded-pill" data-gpp="' + k + '">' + PRE_P[k].n + '</button>'; }).join('') + '<span class="small text-muted">Datos ilustrativos.</span>'; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-gpp]'); if (b) { GP = { pre: b.dataset.gpp, d: PRE_P[b.dataset.gpp].d }; X.guarda('EST1-U1-T03-EJ02', GP); $('#gp-data').value = GP.d; gpPre(); gpR(true); return; }
    if (e.target.closest('#gp-play')) gpR(true);
  });
  document.addEventListener('input', function (e) { if (e.target.id === 'gp-data') { GP = { pre: null, d: e.target.value }; X.guarda('EST1-U1-T03-EJ02', GP); gpPre(); gpR(false); } });

  function ini() { gbEd(); gbPre(); gbR(); $('#gp-data').value = GP.d; gpPre(); gpR(true); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ini); else ini();
})();
