/* EST1-U3-T01 · La probabilidad y su objeto de estudio: sección agregada a la app «Probabilidad».
   sD  Experimentos aleatorios y deterministas (simulador de repeticiones + clasificador). Los ejercicios no se guardan. */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var X = window.EX;

  function dado(v, c) {
    var P = { 1: [[50, 50]], 2: [[28, 28], [72, 72]], 3: [[26, 26], [50, 50], [74, 74]], 4: [[28, 28], [72, 28], [28, 72], [72, 72]], 5: [[27, 27], [73, 27], [50, 50], [27, 73], [73, 73]], 6: [[28, 25], [72, 25], [28, 50], [72, 50], [28, 75], [72, 75]] }[v];
    return '<svg viewBox="0 0 100 100" width="84" height="84" role="img" aria-label="Dado con ' + v + '" class="est-slice"><rect x="5" y="5" width="90" height="90" rx="18" fill="#fff" stroke="' + c + '" stroke-width="5"/>' + P.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8.5" fill="' + (v === 1 ? '#e03131' : '#1e293b') + '"/>'; }).join('') + '</svg>';
  }
  function moneda(v) { return '<svg viewBox="0 0 100 100" width="84" height="84" role="img" aria-label="Moneda: ' + (v === 'A' ? 'águila' : 'sol') + '" class="est-slice"><circle cx="50" cy="50" r="44" fill="' + (v === 'A' ? '#f59f00' : '#fcc419') + '" stroke="#e67700" stroke-width="5"/><text x="50" y="62" text-anchor="middle" font-size="36" font-weight="800" fill="#7c2d12">' + v + '</text></svg>'; }

  var EXP = [
    { id: 'dado', n: 'Lanzar un dado', c: '#1c7ed6', al: true, res: [1, 2, 3, 4, 5, 6], tira: function () { return 1 + Math.floor(Math.random() * 6); }, fig: function (v) { return dado(v, '#1c7ed6'); }, ev: 6, evt: 'sale 6', p: 1 / 6, pt: '\\frac{1}{6}' },
    { id: 'mon', n: 'Lanzar una moneda', c: '#f08c00', al: true, res: ['A', 'S'], tira: function () { return Math.random() < .5 ? 'A' : 'S'; }, fig: moneda, ev: 'A', evt: 'sale águila', p: .5, pt: '\\frac{1}{2}' },
    { id: 'caida', n: 'Soltar una piedra desde 1.25 m', c: '#2f9e44', al: false, res: ['0.50 s'], tira: function () { return '0.50 s'; },
      fig: function () { return '<div class="d-inline-flex align-items-center gap-2"><svg viewBox="0 0 60 100" width="50" height="84" aria-hidden="true"><line x1="10" y1="8" x2="10" y2="92" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/><circle class="est-drop" cx="34" cy="80" r="11" fill="#868e96"/><line x1="4" y1="94" x2="58" y2="94" stroke="#334155" stroke-width="3"/></svg><b class="fs-4" style="color:#e03131">t = 0.50 s</b></div>'; },
      nota: 'Sin resistencia del aire, t = √(2h/g) = √(2·1.25/9.81) ≈ 0.50 s cada vez: la física lo predice antes de soltarla.' },
    { id: 'ohm', n: 'Aplicar 12 V a una resistencia de 6 Ω', c: '#7048e8', al: false, res: ['2 A'], tira: function () { return '2 A'; },
      fig: function () { return '<b class="fs-4" style="color:#e03131"><i class="bi bi-lightning-charge-fill text-warning"></i> I = 2 A</b>'; },
      nota: 'Por la ley de Ohm, I = V/R = 12/6 = 2 A siempre que las condiciones sean las mismas.' }
  ];
  var cur = 0, hist = [];

  function tabs() { $('#ad-tabs').innerHTML = EXP.map(function (e, i) { return '<button type="button" style="--c:' + e.c + '" class="' + (i === cur ? 'on' : '') + '" data-adt="' + i + '">' + e.n + '</button>'; }).join(''); }
  function linea(e) {
    /* frecuencia relativa acumulada del evento contra el número de repeticiones */
    var W = 460, H = 200, L = 34, B = 22, n = hist.length, k = 0, pts = [];
    hist.forEach(function (v, i) { if (v === e.ev) k++; pts.push([L + (W - L - 8) * (n > 1 ? i / (n - 1) : 0), 8 + (H - B - 8) * (1 - k / (i + 1))]); });
    var yp = 8 + (H - B - 8) * (1 - e.p);
    return '<svg class="est-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Frecuencia relativa acumulada"><line x1="' + L + '" x2="' + (W - 6) + '" y1="' + (H - B) + '" y2="' + (H - B) + '" stroke="#334155"/><line x1="' + L + '" x2="' + L + '" y1="8" y2="' + (H - B) + '" stroke="#334155"/>'
      + [0, .5, 1].map(function (v) { var y = 8 + (H - B - 8) * (1 - v); return '<text x="' + (L - 5) + '" y="' + (y + 4) + '" text-anchor="end" font-size="10" fill="#64748b">' + v + '</text>'; }).join('')
      + '<line x1="' + L + '" x2="' + (W - 6) + '" y1="' + yp + '" y2="' + yp + '" stroke="#e03131" stroke-dasharray="5 4"/><text x="' + (W - 8) + '" y="' + (yp - 4) + '" text-anchor="end" font-size="10.5" font-weight="800" fill="#e03131">p = ' + X.f(e.p, 3) + '</text>'
      + (n ? '<polyline points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '" fill="none" stroke="' + e.c + '" stroke-width="2.4" stroke-linejoin="round"/>' : '')
      + '<text x="' + ((W + L) / 2) + '" y="' + (H - 4) + '" text-anchor="middle" font-size="10" fill="#64748b">repeticiones (n = ' + n + ')</text></svg>';
  }
  function render() {
    var e = EXP[cur], n = hist.length, last = hist[n - 1];
    $('#ad-run').innerHTML = '<div class="d-flex align-items-center gap-3 flex-wrap"><div>' + (n ? e.fig(last) : '<span class="text-muted small">Pulsa «Repetir» para hacer el experimento.</span>') + '</div>'
      + '<div class="small"><b>Resultados posibles:</b> ' + e.res.map(function (r) { return '<span class="badge rounded-pill text-bg-light border">' + r + '</span>'; }).join(' ') + '</div></div>'
      + '<div class="mt-2 d-flex flex-wrap gap-1" aria-label="Historial">' + hist.slice(-40).map(function (v) { return '<span class="badge rounded-pill" style="background:' + X.pastel(e.res.indexOf(v)) + ';color:#0f172a">' + v + '</span>'; }).join('') + (n > 40 ? '<span class="small text-muted">… (' + n + ' en total)</span>' : '') + '</div>';
    if (e.al) {
      var k = hist.filter(function (v) { return v === e.ev; }).length;
      $('#ad-exp').innerHTML = '<div class="viz-card">' + linea(e) + '</div><div class="small mt-2"><span class="badge text-bg-primary">Aleatorio</span> No se puede saber qué saldrá, pero la frecuencia relativa de «' + e.evt + '» = ' + k + '/' + n + (n ? ' = <b style="color:#e03131">' + X.f(k / n, 3) + '</b>' : '') + ' se acerca a ' + X.fi(e.pt) + ' cuando n crece (ley de los grandes números).</div>';
    } else {
      $('#ad-exp').innerHTML = '<div class="tip-box s-ok small"><span class="badge text-bg-success">Determinista</span> ' + (n ? 'Repetiste el experimento <b>' + n + '</b> ' + (n === 1 ? 'vez' : 'veces') + ' y el resultado fue <b>siempre el mismo</b>. ' : '') + e.nota + '</div>';
    }
    X.math($('#ad-exp'));
  }
  function repite(k) { var e = EXP[cur]; for (var i = 0; i < k; i++) hist.push(e.tira()); render(); }

  var QZ = [
    ['Lanzar dos dados y sumar los puntos', 'a', 'Se conocen las sumas posibles (2 a 12) pero no cuál saldrá.'],
    ['Calcular el área de un cuadrado de 3 cm de lado', 'd', 'Siempre da 9 cm².'],
    ['Sacar una carta de una baraja bien revuelta', 'a', 'Cualquiera de las cartas puede salir.'],
    ['Convertir 100 °C a grados Fahrenheit', 'd', 'F = 1.8·C + 32 = 212 °F, siempre.'],
    ['Contar cuántos alumnos faltarán mañana', 'a', 'Puede variar de un día a otro sin que podamos predecirlo con certeza.'],
    ['Multiplicar 7 × 8', 'd', 'El resultado es 56 cada vez.'],
    ['El número ganador de un sorteo de lotería', 'a', 'Es justamente el ejemplo clásico de azar.'],
    ['El tiempo que tarda la luz del Sol en llegar a la Tierra (≈ 8.3 min)', 'd', 'Depende de la distancia y la velocidad de la luz, que se conocen; no hay azar.']
  ];
  var qres = {};
  function quiz() {
    $('#ad-quiz').innerHTML = QZ.map(function (q, i) {
      return '<div class="col-md-6 col-xl-3"><div class="est-q" style="--c:' + X.fuerte(i) + '" id="adq-' + i + '"><div class="small fw-bold mb-2">' + q[0] + '</div><div class="d-flex flex-wrap gap-1"><button type="button" class="est-opt" style="--c:#1c7ed6" data-adq="' + i + '" data-v="a">Aleatorio</button><button type="button" class="est-opt" style="--c:#2f9e44" data-adq="' + i + '" data-v="d">Determinista</button></div><div class="fb"></div></div></div>';
    }).join('');
  }
  function califica(i, v) {
    var q = QZ[i], ok = v === q[1], card = $('#adq-' + i); qres[i] = ok;
    card.classList.toggle('ok', ok); card.classList.toggle('mal', !ok);
    card.querySelectorAll('[data-adq]').forEach(function (b) { b.classList.remove('ok', 'mal'); if (b.dataset.v === q[1]) b.classList.add('ok'); else if (b.dataset.v === v) b.classList.add('mal'); });
    card.querySelector('.fb').innerHTML = '<b>' + (ok ? '¡Bien!' : 'Es ' + (q[1] === 'a' ? 'aleatorio' : 'determinista') + '.') + '</b> ' + q[2];
    var n = Object.keys(qres).length, b = Object.keys(qres).filter(function (k) { return qres[k]; }).length;
    $('#ad-score').innerHTML = 'Aciertos: <span style="color:#e03131">' + b + ' de ' + n + '</span>' + (n === QZ.length ? ' · ' + (b === n ? '¡Perfecto!' : 'Revisa las tarjetas en rojo.') : '');
    if (n === QZ.length && b === n && typeof confetti === 'function' && !X.reduce) confetti({ particleCount: 90, spread: 70, origin: { y: .7 } });
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-adt]'); if (t) { cur = +t.dataset.adt; hist = []; tabs(); render(); return; }
    if (e.target.closest('#ad-1')) return repite(1);
    if (e.target.closest('#ad-10')) return repite(10);
    if (e.target.closest('#ad-0')) { hist = []; render(); return; }
    var q = e.target.closest('[data-adq]'); if (q) califica(+q.dataset.adq, q.dataset.v);
  });
  function ini() { tabs(); render(); quiz(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ini); else ini();
})();
