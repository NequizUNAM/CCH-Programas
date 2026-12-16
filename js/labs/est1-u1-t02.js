/* EST1-U1-T02 · Representación tabular: secciones agregadas a la app «Amplitudes de clase».
   sv  Tipos de variables (clasificador + árbol de decisión animado)
   sq  Tabla de frecuencias para datos no agrupados (EJ01, se guarda en localStorage)
   sc  Conclusiones e inferencias informales con una tabla */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var X = window.EX;

  /* ======================= sv · Tipos de variables ======================= */
  var TIPOS = [['nom', 'Cualitativa nominal', '#d6336c'], ['ord', 'Cualitativa ordinal', '#7048e8'], ['dis', 'Cuantitativa discreta', '#1c7ed6'], ['con', 'Cuantitativa continua', '#2f9e44']];
  var VARS = [
    ['Medio de transporte a la escuela', 'nom', 'Son categorías (metro, camión, a pie…) sin un orden natural.'],
    ['Talla de playera (CH, M, G, EG)', 'ord', 'Son categorías, pero tienen un orden: CH < M < G < EG.'],
    ['Número de hermanos', 'dis', 'Se obtiene contando: solo toma valores enteros 0, 1, 2…'],
    ['Estatura (cm)', 'con', 'Se mide: entre dos estaturas siempre hay otra posible (165.3, 165.35…).'],
    ['Código postal', 'nom', 'Se escribe con números, pero es una etiqueta: no tiene sentido promediarlo.'],
    ['Grado de satisfacción con el comedor (mala, regular, buena)', 'ord', 'Categorías con orden: mala < regular < buena.'],
    ['Tiempo de traslado (min)', 'con', 'El tiempo se mide; puede tomar cualquier valor de un intervalo.'],
    ['Número de materias inscritas', 'dis', 'Se cuenta: 5, 6, 7… nunca 6.4 materias.'],
    ['Color favorito', 'nom', 'Categorías sin orden.'],
    ['Masa corporal (kg)', 'con', 'Se mide con una báscula: es continua aunque se redondee al registrarla.'],
    ['Mensajes enviados hoy', 'dis', 'Se cuenta: valores enteros.'],
    ['Nivel de inglés (A1, A2, B1, B2)', 'ord', 'Niveles ordenados del Marco Común Europeo.']
  ];
  var TV = { sel: null, res: {} };
  function arbol(tipo) {
    var on = function (t) { return !tipo ? '' : (t.indexOf(tipo) >= 0 ? ' on' : ' off'); };
    var nodo = function (x, y, w, t, c, cls) { return '<g class="est-path' + cls + '"><rect x="' + (x - w / 2) + '" y="' + (y - 17) + '" width="' + w + '" height="34" rx="12" fill="#fff" stroke="' + c + '" stroke-width="2.5"/><text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + t + '</text></g>'; };
    var hoja = function (x, y, t, c, cls) { return '<g class="est-path' + cls + '"><rect x="' + (x - 62) + '" y="' + (y - 16) + '" width="124" height="32" rx="16" fill="' + c + '"/><text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fff">' + t + '</text></g>'; };
    var ar = function (x1, y1, x2, y2, et, cls) { return '<g class="est-path' + cls + '"><line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#475569" stroke-width="2.2"/><text x="' + ((x1 + x2) / 2 + (x2 > x1 ? 8 : -8)) + '" y="' + ((y1 + y2) / 2) + '" text-anchor="' + (x2 > x1 ? 'start' : 'end') + '" font-size="11.5" font-weight="800" fill="#334155">' + et + '</text></g>'; };
    var s = '<svg class="est-svg" viewBox="0 0 560 300" role="img" aria-label="Árbol de decisión para clasificar variables">';
    s += ar(280, 52, 140, 118, 'No', on('nom ord')) + ar(280, 52, 420, 118, 'Sí', on('dis con'));
    s += ar(140, 152, 76, 238, 'No', on('nom')) + ar(140, 152, 204, 238, 'Sí', on('ord')) + ar(420, 152, 356, 238, 'Se cuenta', on('dis')) + ar(420, 152, 484, 238, 'Se mide', on('con'));
    s += nodo(280, 35, 400, '¿Sus valores son números con los que tiene sentido operar?', '#0f172a', '');
    s += nodo(140, 135, 200, 'Cualitativa: ¿hay orden?', '#d6336c', on('nom ord')) + nodo(420, 135, 230, 'Cuantitativa: ¿se cuenta o se mide?', '#1c7ed6', on('dis con'));
    s += hoja(76, 255, 'Nominal', '#d6336c', on('nom')) + hoja(204, 255, 'Ordinal', '#7048e8', on('ord')) + hoja(356, 255, 'Discreta', '#1c7ed6', on('dis')) + hoja(484, 255, 'Continua', '#2f9e44', on('con'));
    return s + '</svg>';
  }
  function tvR(tipo) {
    $('#tv-arbol').innerHTML = arbol(tipo);
    $('#tv-vars').innerHTML = VARS.map(function (v, i) {
      var r = TV.res[i]; return '<button type="button" class="est-opt' + (TV.sel === i ? ' on' : '') + (r ? ' hecho' : '') + '" style="--c:#334155" data-tv="' + i + '">' + (r ? (r.ok ? '✓ ' : '✗ ') : '') + X.esc(v[0]) + '</button>';
    }).join('');
    $('#tv-tipos').innerHTML = TIPOS.map(function (t) { return '<button type="button" class="est-opt" style="--c:' + t[2] + '" data-tt="' + t[0] + '"' + (TV.sel === null ? ' disabled' : '') + '>' + t[1] + '</button>'; }).join('');
    var n = Object.keys(TV.res).length, ok = Object.keys(TV.res).filter(function (k) { return TV.res[k].ok; }).length;
    $('#tv-score').innerHTML = n ? 'Aciertos: <b>' + ok + '</b> de ' + n : '';
    $('#tv-tablero').innerHTML = TIPOS.map(function (t) {
      var vs = VARS.map(function (v, i) { return [v, i]; }).filter(function (p) { return TV.res[p[1]] && p[0][1] === t[0]; });
      return '<div class="col-6 col-lg-3"><div class="est-box" style="--c:' + t[2] + '"><h6>' + t[1] + '</h6>' + vs.map(function (p) { return '<span class="chipv">' + X.esc(p[0][0]) + '</span>'; }).join('') + '</div></div>';
    }).join('');
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-tv]');
    if (b) { TV.sel = +b.dataset.tv; $('#tv-fb').innerHTML = '<div class="small text-muted">Elegiste: <b>' + X.esc(VARS[TV.sel][0]) + '</b>. ¿De qué tipo es?</div>'; tvR(); return; }
    var t = e.target.closest('[data-tt]');
    if (t && TV.sel !== null) {
      var v = VARS[TV.sel], ok = t.dataset.tt === v[1], tipo = TIPOS.filter(function (x) { return x[0] === v[1]; })[0];
      TV.res[TV.sel] = { ok: ok };
      $('#tv-fb').innerHTML = '<div class="tip-box ' + (ok ? 's-ok' : 's-res') + ' small" style="animation:estIn .4s both"><b>' + (ok ? '¡Correcto!' : 'Revisa:') + '</b> «' + X.esc(v[0]) + '» es <b>' + tipo[1].toLowerCase() + '</b>. ' + v[2] + '</div>';
      TV.sel = null; tvR(v[1]);
    }
  });

  /* ======================= sq · Tabla de frecuencias sin agrupar ======================= */
  var PRE = {
    tra: { n: 'Medio de transporte (nominal)', tipo: 'nom', datos: 'Metro, Camión, A pie, Metro, Auto, Camión, Metro, Bicicleta, Camión, A pie, Metro, Camión, Auto, Metro, A pie, Camión, Metro, Camión, Bicicleta, Auto, Metro, Camión, A pie, Metro, Camión, Auto, Metro, A pie, Camión, Metro' },
    sat: { n: 'Satisfacción con el comedor (ordinal)', tipo: 'ord', orden: ['Muy mala', 'Mala', 'Regular', 'Buena', 'Muy buena'], datos: 'Buena, Regular, Buena, Muy buena, Mala, Regular, Buena, Regular, Buena, Muy buena, Regular, Buena, Mala, Buena, Regular, Muy mala, Buena, Regular, Muy buena, Buena, Regular, Buena, Mala, Regular, Buena' },
    her: { n: 'Número de hermanos (discreta)', tipo: 'dis', datos: '1, 2, 0, 1, 3, 1, 2, 2, 1, 0, 4, 1, 2, 1, 1, 3, 0, 2, 1, 2, 1, 1, 0, 2, 3, 1, 2, 1, 1, 2' }
  };
  var TQ = X.lee('EST1-U1-T02-EJ01') || { pre: 'tra', datos: PRE.tra.datos, tipo: 'nom' };
  function tqR(anim) {
    var tipo = TQ.tipo, pre = PRE[TQ.pre], datos = tipo === 'dis' ? X.nums(TQ.datos).map(String) : X.cats(TQ.datos);
    var orden = tipo === 'dis' ? datos.slice().sort(function (a, b) { return a - b; }).filter(function (v, i, a) { return a.indexOf(v) === i; }) : (pre && pre.tipo === tipo && pre.orden ? pre.orden : null);
    var filas = X.conteo(datos, orden), n = datos.length, acum = tipo !== 'nom';
    $('#tq-nota').innerHTML = tipo === 'nom' ? '<i class="bi bi-info-circle me-1"></i>En una variable <b>nominal</b> no hay orden, así que la frecuencia acumulada <b>no tiene sentido</b> y no se calcula.'
      : tipo === 'ord' ? '<i class="bi bi-info-circle me-1"></i>En una variable <b>ordinal</b> las filas van en su orden natural y sí se acumula: «cuántos opinan <i>regular o peor</i>».'
      : '<i class="bi bi-info-circle me-1"></i>En una variable <b>discreta</b> cada valor es una fila, ordenados de menor a mayor.';
    var t = $('#tq-tbl'); if (!n) { t.querySelector('tbody').innerHTML = '<tr><td colspan="6">Escribe al menos un dato.</td></tr>'; t.querySelector('thead').innerHTML = ''; t.querySelector('tfoot').innerHTML = ''; $('#tq-pasos').innerHTML = ''; return; }
    t.querySelector('thead').innerHTML = '<tr><th>' + (tipo === 'dis' ? 'Valor x' : 'Categoría') + '</th><th class="hf">f</th><th class="hf">f<sub>r</sub></th><th class="hf">%</th>' + (acum ? '<th class="hF">F</th><th class="hF">F<sub>r</sub></th>' : '') + '</tr>';
    var F = 0;
    t.querySelector('tbody').innerHTML = filas.map(function (r, i) {
      F += r[1]; var c = function (ci, cls, v) { return '<td class="' + cls + ' on" style="--ci:' + ci + ';--ri:' + i + '">' + v + '</td>'; };
      return '<tr><td class="cv">' + X.esc(r[0]) + '</td>' + c(0, 'cf', r[1]) + c(1, 'cf', X.f(r[1] / n, 4)) + c(2, 'cf', X.f(100 * r[1] / n, 2) + ' %') + (acum ? c(3, 'cF', F) + c(4, 'cF', X.f(F / n, 4)) : '') + '</tr>';
    }).join('');
    t.querySelector('tfoot').innerHTML = '<tr><td>Σ</td><td>' + n + '</td><td>1</td><td>100 %</td>' + (acum ? '<td>—</td><td>—</td>' : '') + '</tr>';
    t.classList.toggle('ola', !!anim); if (anim) X.replay(t, 'ola');
    var top = filas.slice().sort(function (a, b) { return b[1] - a[1]; })[0];
    $('#tq-pasos').innerHTML = X.st(0, 'd', 'Contar cuántas veces aparece cada valor', '<div class="small">Hay <b>n = ' + n + '</b> datos. Por ejemplo, «' + X.esc(top[0]) + '» aparece <b>' + top[1] + '</b> veces: f = ' + top[1] + '.</div>')
      + X.st(1, 'f', 'Frecuencia relativa', X.fd('f_r = \\frac{f}{n}'))
      + X.st(2, 'c', 'Sustituir', X.fd('f_r = \\frac{' + top[1] + '}{' + n + '} = ' + X.f(top[1] / n, 4) + ' \\quad\\Rightarrow\\quad ' + X.f(100 * top[1] / n, 2) + '\\,\\%'))
      + X.st(3, 'v', 'Comprobar', '<div class="small">La suma de f debe ser n = ' + n + ' y la de f<sub>r</sub> debe ser 1 (100 %).</div>')
      + '<div class="tip-box s-amp small mt-2"><i class="bi bi-pc-display me-1"></i><b>Con la computadora:</b> en una hoja de cálculo, si los datos están en la columna A, la frecuencia de «' + X.esc(top[0]) + '» es <code>=CONTAR.SI(A:A;"' + X.esc(top[0]) + '")</code> y la frecuencia relativa se obtiene dividiendo entre <code>=CONTARA(A:A)</code>.</div>';
    X.math($('#tq-pasos'));
  }
  function tqPre() { $('#tq-pre').innerHTML = Object.keys(PRE).map(function (k) { return '<button type="button" class="btn btn-sm ' + (TQ.pre === k ? 'btn-primary' : 'btn-outline-primary') + ' rounded-pill" data-tq="' + k + '">' + PRE[k].n + '</button>'; }).join('') + '<span class="small text-muted align-self-center">Datos ilustrativos.</span>'; }
  function tqIni() { $('#tq-data').value = TQ.datos; $('#tq-tipo').value = TQ.tipo; tqPre(); tqR(true); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-tq]'); if (b) { var p = PRE[b.dataset.tq]; TQ = { pre: b.dataset.tq, datos: p.datos, tipo: p.tipo }; X.guarda('EST1-U1-T02-EJ01', TQ); tqIni(); return; }
    if (e.target.closest('#tq-anim')) tqR(true);
  });
  document.addEventListener('input', function (e) { if (e.target.id === 'tq-data') { TQ.datos = e.target.value; TQ.pre = null; X.guarda('EST1-U1-T02-EJ01', TQ); tqPre(); tqR(false); } });
  document.addEventListener('change', function (e) { if (e.target.id === 'tq-tipo') { TQ.tipo = e.target.value; X.guarda('EST1-U1-T02-EJ01', TQ); tqR(true); } });

  /* ======================= sc · Conclusiones e inferencias informales ======================= */
  function ciIni() {
    var d = X.cats(PRE.tra.datos), c = {}; d.forEach(function (v) { c[v] = (c[v] || 0) + 1; });
    var n = d.length, pub = (c.Metro || 0) + (c['Camión'] || 0), pm = X.f(100 * c.Metro / n, 1);
    $('#ci-sit').innerHTML = 'Se preguntó a los <b>' + n + '</b> estudiantes de <b>un grupo del turno matutino</b> cómo llegan al plantel (tabla «Medio de transporte» de la sección anterior): '
      + Object.keys(c).map(function (k) { return '<span class="badge rounded-pill text-bg-light border me-1">' + X.esc(k) + ': ' + c[k] + '</span>'; }).join('');
    var ITEMS = [
      ['En este grupo, el medio más usado es el metro (' + c.Metro + ' de ' + n + ', es decir ' + pm + ' %).', 'v', 'Es una <b>descripción</b> de los datos observados: se lee directamente en la tabla.'],
      ['En todo el CCH Oriente, el ' + pm + ' % del alumnado llega en metro.', 'n', 'Se generaliza a todo el plantel con <b>un solo grupo</b> que no se eligió al azar (sesgo de selección): otros turnos o colonias pueden ser muy distintos.'],
      ['Más de la mitad del grupo usa transporte público (metro o camión): ' + pub + ' de ' + n + '.', 'v', pub + ' / ' + n + ' = ' + X.f(100 * pub / n, 1) + ' %, que es mayor que 50 %. Es válida para el grupo encuestado.'],
      ['Nadie del plantel llega en motocicleta.', 'n', 'Que una categoría <b>no aparezca en la muestra</b> no prueba que no exista en la población.'],
      ['Si se encuesta a otro grupo, los porcentajes probablemente serán algo distintos.', 'v', 'Es la <b>variabilidad muestral</b>: muestras distintas dan resultados distintos, aunque se parezcan.'],
      ['El metro es el mejor medio de transporte para llegar al plantel.', 'r', 'La tabla dice cuántos lo <b>usan</b>, no si es <b>mejor</b>; para eso habría que medir otra variable (tiempo, costo, seguridad).']
    ];
    var EV = { v: ['Válida', '#2f9e44'], n: ['No válida', '#e03131'], r: ['Con reservas', '#f08c00'] };
    $('#ci-items').innerHTML = '<div class="row g-2">' + ITEMS.map(function (it, i) {
      return '<div class="col-md-6"><div class="est-q" style="--c:#2f9e44" id="ci-' + i + '"><div class="small fw-bold mb-2">' + (i + 1) + '. ' + it[0] + '</div><div class="d-flex flex-wrap gap-1">'
        + Object.keys(EV).map(function (k) { return '<button type="button" class="est-opt" style="--c:' + EV[k][1] + '" data-ci="' + i + '" data-v="' + k + '">' + EV[k][0] + '</button>'; }).join('') + '</div><div class="fb"></div></div></div>';
    }).join('') + '</div>';
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ci]'); if (!b) return;
      var i = +b.dataset.ci, it = ITEMS[i], ok = b.dataset.v === it[1], card = $('#ci-' + i);
      card.classList.toggle('ok', ok); card.classList.toggle('mal', !ok);
      card.querySelectorAll('[data-ci]').forEach(function (x) { x.classList.remove('ok', 'mal'); if (x.dataset.v === it[1]) x.classList.add('ok'); });
      if (!ok) b.classList.add('mal');
      card.querySelector('.fb').innerHTML = '<b>' + (ok ? '¡Bien!' : 'Respuesta: ' + EV[it[1]][0] + '.') + '</b> ' + it[2];
    });
  }

  function ini() { tvR(); tqIni(); ciIni(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ini); else ini();
})();
