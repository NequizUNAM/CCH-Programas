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
  /* ---- Popovers (definición breve) y globos (información ampliada) del diagrama ----
     Textos: definiciones del material de clase del autor (población, variable, muestra), con las correcciones de «Notas de revisión». */
  var POP = {
    pob: { t: 'Población', c: '#334155', i: 'bi-people-fill', d: 'La población o universo es un conjunto de elementos (personas, animales, plantas u objetos, etc.) a los cuales se les estudian algunas características comunes.', ej: ['Grupo X'] },
    mue: { t: 'Muestra', c: '#e8590c', i: 'bi-funnel-fill', d: 'Es un conjunto de elementos seleccionados adecuadamente que pertenecen a una población determinada; es decir, es una parte de la población o universo.' },
    'var': { t: 'Variable', c: '#0f172a', i: 'bi-tag-fill', d: 'Cualquier característica o propiedad general de una población que sea posible medir con distintos valores o describir con diferentes modalidades.' },
    clas: { t: 'Clasificación de las variables', c: '#0f172a', i: 'bi-diagram-3-fill', d: 'Si sus valores son categorías, la variable es <b>cualitativa</b> (nominal u ordinal); si son números que resultan de contar o medir, es <b>cuantitativa</b> (discreta o continua).' },
    cual: { t: 'Cualitativa', c: '#d6336c', i: 'bi-palette-fill', d: 'Toma valores como categorías o nombres que identifican distintas cualidades o atributos.' },
    cuan: { t: 'Cuantitativa', c: '#1c7ed6', i: 'bi-123', d: 'Toma valores numéricos como resultado de un proceso de conteo o medición.' },
    nom: { t: 'Nominal', c: '#d6336c', i: 'bi-tags-fill', d: 'Sus valores no tienen un orden natural.', ej: ['Signo zodiacal', 'Colonia', 'Tipo de sangre', 'Color'] },
    ord: { t: 'Ordinal', c: '#7048e8', i: 'bi-sort-down', d: 'Sus valores sí tienen un orden natural.', ej: ['Día de la semana', 'Mes', 'Estación del año'] },
    dis: { t: 'Discreta', c: '#1c7ed6', i: 'bi-dice-5-fill', d: 'Toma valores aislados, generalmente enteros porque resultan de contar; puede haber un número finito o infinito de valores posibles.', ej: ['Edad (años cumplidos)', 'Cumpleaños', 'Aciertos', 'Materias reprobadas'] },
    con: { t: 'Continua', c: '#2f9e44', i: 'bi-rulers', d: 'Toma cualquier valor real dentro de un intervalo.', ej: ['Peso', 'Estatura', 'Tiempo para llegar al CCH'] }
  };
  var chips = function (a) { return a.map(function (e) { return '<span class="tvp-chip">' + e + '</span>'; }).join(''); };
  var grid = function (sel, c) { var s = '<svg viewBox="0 0 132 76" role="img" aria-label="Población de 40 elementos">'; for (var i = 0; i < 40; i++) s += '<circle cx="' + (10 + (i % 10) * 12.5) + '" cy="' + (10 + Math.floor(i / 10) * 18.5) + '" r="5" fill="' + (sel.indexOf(i) >= 0 ? c : '#ced4da') + '"/>'; return s + '</svg>'; };
  var recta = function (cerrI, cerrD, c) {
    var pt = function (x, f) { return '<circle cx="' + x + '" cy="18" r="6" fill="' + (f ? c : '#fff') + '" stroke="' + c + '" stroke-width="2.5"/>'; };
    return '<svg viewBox="0 0 160 40" role="img" aria-label="Intervalo en la recta numérica"><line x1="6" x2="154" y1="18" y2="18" stroke="#334155" stroke-width="1.5"/><line x1="42" x2="118" y1="18" y2="18" stroke="' + c + '" stroke-width="5"/>'
      + pt(42, cerrI) + pt(118, cerrD) + '<text x="42" y="37" text-anchor="middle" font-size="11" font-weight="800">a</text><text x="118" y="37" text-anchor="middle" font-size="11" font-weight="800">b</text></svg>';
  };
  var tipoCard = function (k, sub) { var p = POP[k]; return '<div class="tvg-t" style="--c:' + p.c + '"><div class="fw-bold" style="color:' + p.c + '"><i class="bi ' + p.i + ' me-1"></i>' + p.t + '</div><div class="small">' + p.d + '</div>' + (sub || '') + '</div>'; };
  var subtipo = function (k) { var p = POP[k]; return '<div class="tvg-st" style="--c:' + p.c + '"><b style="color:' + p.c + '">' + p.t + ':</b> ' + p.d + '<div class="mt-1">' + chips(p.ej) + '</div></div>'; };
  var GLOBO = {
    pob: function () {
      return '<p class="mb-2">' + POP.pob.d + ' Algunos autores llaman <b>individuos</b> a esos elementos.</p>'
        + '<div class="tvg-row"><div class="tvg-fig">' + grid([], '#334155').replace(/#ced4da/g, '#868e96') + '</div><div class="small"><b>Ejemplo:</b> el <b>Grupo X</b>. Si lo que interesa estudiar son sus alumnos, todos ellos forman la población y cada alumno es un elemento (individuo).</div></div>'
        + '<a class="tvg-ln" href="u1-01-nociones-basicas.html#s1">Practica población y muestra en 1.1 Nociones básicas <i class="bi bi-arrow-right-short"></i></a>';
    },
    mue: function () {
      return '<p class="mb-1">' + POP.mue.d + '</p><p class="mb-2 small">En la práctica, este subconjunto es el que realmente se analiza para obtener información sobre la población.</p>'
        + '<div class="tvg-two"><div class="tvg-t" style="--c:#2f9e44"><div class="fw-bold" style="color:#2f9e44"><i class="bi bi-shuffle me-1"></i>Muestra aleatoria (representativa)</div><div class="tvg-fig">' + grid([2, 7, 11, 15, 19, 23, 26, 31, 34, 38], '#2f9e44') + '</div><div class="small">Refleja, en la medida de lo posible, las características de la población de la cual proviene.</div></div>'
        + '<div class="tvg-t" style="--c:#e03131"><div class="fw-bold" style="color:#e03131"><i class="bi bi-exclamation-octagon-fill me-1"></i>Muestra no aleatoria (sesgada)</div><div class="tvg-fig">' + grid([0, 1, 2, 10, 11, 12, 20, 21, 22, 30], '#e03131') + '</div><div class="small">Conjuntos importantes de la población no están representados.</div></div></div>'
        + '<div class="tvg-note"><i class="bi bi-rulers me-1"></i><b>El tamaño también cuenta.</b> Además de la aleatoriedad, la representatividad de la muestra depende de su tamaño: si la variabilidad de la población es grande, se necesita una muestra más grande para representarla.</div>'
        + '<a class="tvg-ln" href="u1-01-nociones-basicas.html#s4">Compara una muestra aleatoria con una a conveniencia en 1.1 <i class="bi bi-arrow-right-short"></i></a>';
    },
    'var': function () {
      return '<p class="mb-1">' + POP['var'].d + '</p><p class="mb-2 small">Dentro de las variables se puede establecer la siguiente clasificación:</p>'
        + '<div class="tvg-two">' + tipoCard('cual', subtipo('nom') + subtipo('ord')) + tipoCard('cuan', subtipo('dis') + subtipo('con')) + '</div>';
    },
    con: function () {
      var c = POP.con.c, fila = function (a, b, n, d) { return '<div class="tvg-iv"><div class="tvg-fig">' + recta(a, b, c) + '</div><div><b>' + n + '</b><div class="tvg-not">' + d + '</div></div></div>'; };
      return '<p class="mb-1">' + POP.con.d + '</p><div class="mb-2">' + chips(POP.con.ej) + '</div>'
        + '<div class="tvg-note mb-2"><b>Nota:</b> en la variable continua se manejan <b>intervalos</b>: abierto, semiabierto y cerrado. Círculo relleno = el extremo se incluye; círculo vacío = no se incluye.</div>'
        + fila(true, true, 'Cerrado [a, b]', 'a ≤ x ≤ b') + fila(false, false, 'Abierto (a, b)', 'a &lt; x &lt; b') + fila(true, false, 'Semiabierto [a, b)', 'a ≤ x &lt; b') + fila(false, true, 'Semiabierto (a, b]', 'a &lt; x ≤ b')
        + '<button type="button" class="btn btn-sm btn-outline-success rounded-pill fw-bold mt-1" data-iv-open><i class="bi bi-record-circle me-1"></i>Ver intervalos abiertos y cerrados</button>';
    }
  };
  GLOBO.clas = GLOBO['var'];
  function popHtml(k) {
    var p = POP[k];
    return '<div class="tvp-d">' + p.d + '</div>' + (p.ej ? '<div class="tvp-ej"><b>Ejemplos:</b> ' + chips(p.ej) + '</div>' : '')
      + (GLOBO[k] ? '<div class="tvp-more"><i class="bi bi-chat-square-text-fill me-1"></i>Haz clic para ver más</div>' : '');
  }
  function popKill(root) { if (!window.bootstrap || !bootstrap.Popover) return; root.querySelectorAll('[data-pop]').forEach(function (el) { var i = bootstrap.Popover.getInstance(el); if (i) i.dispose(); }); }
  function popInit(root) {
    if (!window.bootstrap || !bootstrap.Popover) return;
    root.querySelectorAll('[data-pop]').forEach(function (el) {
      var k = el.getAttribute('data-pop');
      new bootstrap.Popover(el, { trigger: 'hover focus', placement: 'top', fallbackPlacements: ['bottom', 'right', 'left'], html: true, sanitize: false, container: 'body',
        title: '<i class="bi ' + POP[k].i + ' me-1"></i>' + POP[k].t, content: popHtml(k), customClass: 'tv-pop tvp-' + k });
    });
  }
  var GL = { k: null };
  function globo(k, el) {
    var box = $('#tv-globo');
    if (GL.k === k) return globoX();
    GL.k = k;
    var p = POP[k], card = el.closest('.col-lg-6') || box.parentNode, r = el.getBoundingClientRect(), rc = card.getBoundingClientRect();
    var ax = Math.max(18, Math.min(rc.width - 18, r.left + r.width / 2 - rc.left));
    box.innerHTML = '<div class="tvg" style="--c:' + p.c + ';--ax:' + ax.toFixed(0) + 'px" role="region" aria-label="' + p.t + ': más información"><button type="button" class="btn-close tvg-x" data-globo-x aria-label="Cerrar"></button>'
      + '<div class="tvg-h"><i class="bi ' + p.i + ' me-1"></i>' + p.t + '</div>' + GLOBO[k]() + '</div>';
    box.classList.remove('open'); void box.offsetWidth; box.classList.add('open');
    document.querySelectorAll('#sv [data-pop]').forEach(function (n) { n.classList.toggle('tv-act', n.getAttribute('data-pop') === k); });
    var i = window.bootstrap && bootstrap.Popover.getInstance(el); if (i) i.hide();
    setTimeout(function () { var b = box.getBoundingClientRect(); if (b.bottom > innerHeight) box.scrollIntoView({ behavior: X.reduce ? 'auto' : 'smooth', block: 'nearest' }); }, 60);
  }
  function globoX() { GL.k = null; var box = $('#tv-globo'); box.classList.remove('open'); box.innerHTML = ''; document.querySelectorAll('#sv .tv-act').forEach(function (n) { n.classList.remove('tv-act'); }); }
  function ctxR() {
    var pill = function (k) { var p = POP[k]; return '<button type="button" class="tv-cp" style="--c:' + p.c + '" data-pop="' + k + '" aria-label="' + p.t + ': ver definición"><i class="bi ' + p.i + ' me-1"></i>' + p.t + '<span class="tv-plus" aria-hidden="true">+</span></button>'; };
    $('#tv-ctx').innerHTML = '<div class="tv-ctx">' + pill('pob') + '<span class="tv-sym" title="La población contiene a la muestra">⊃</span>' + pill('mue') + '<span class="tv-sym" title="En cada elemento se observa una variable"><i class="bi bi-arrow-right"></i></span>' + pill('var') + '</div>'
      + '<div class="tv-ctx-n">En cada elemento de la muestra se observa una <b>variable</b>; el árbol decide de qué tipo es <i class="bi bi-arrow-down"></i></div>';
    popInit($('#tv-ctx'));
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-globo-x]')) { globoX(); return; }
    var n = e.target.closest('#sv [data-pop]');
    if (n && GLOBO[n.getAttribute('data-pop')]) globo(n.getAttribute('data-pop'), n);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && GL.k) { globoX(); return; }
    var n = e.target.closest && e.target.closest('#sv g[data-pop]');
    if (n && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); if (GLOBO[n.getAttribute('data-pop')]) globo(n.getAttribute('data-pop'), n); }
  });

  var TV = { sel: null, res: {} };
  function arbol(tipo) {
    var on = function (t) { return !tipo ? '' : (t.indexOf(tipo) >= 0 ? ' on' : ' off'); };
    var acc = function (k) { return ' data-pop="' + k + '" tabindex="0" role="button" aria-label="' + POP[k].t + ': ver definición"'; };
    var mas = function (k, x, y, c) { return GLOBO[k] ? '<g class="tv-badge" aria-hidden="true"><circle cx="' + x + '" cy="' + y + '" r="9" fill="#fff" stroke="' + c + '" stroke-width="2"/><text x="' + x + '" y="' + (y + 4.5) + '" text-anchor="middle" font-size="13" font-weight="800" fill="' + c + '">+</text></g>' : ''; };
    var nodo = function (x, y, w, t, c, cls, k) { return '<g class="est-path tv-n' + cls + '"' + acc(k) + '><rect x="' + (x - w / 2) + '" y="' + (y - 17) + '" width="' + w + '" height="34" rx="12" fill="#fff" stroke="' + c + '" stroke-width="2.5"/><text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + t + '</text>' + mas(k, x + w / 2 - 6, y - 15, c) + '</g>'; };
    var hoja = function (x, y, t, c, cls, k) { return '<g class="est-path tv-n' + cls + '"' + acc(k) + '><rect x="' + (x - 62) + '" y="' + (y - 16) + '" width="124" height="32" rx="16" fill="' + c + '"/><text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fff">' + t + '</text>' + mas(k, x + 56, y - 14, c) + '</g>'; };
    var ar = function (x1, y1, x2, y2, et, cls) { return '<g class="est-path' + cls + '"><line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#475569" stroke-width="2.2"/><text x="' + ((x1 + x2) / 2 + (x2 > x1 ? 8 : -8)) + '" y="' + ((y1 + y2) / 2) + '" text-anchor="' + (x2 > x1 ? 'start' : 'end') + '" font-size="11.5" font-weight="800" fill="#334155">' + et + '</text></g>'; };
    var s = '<svg class="est-svg" viewBox="0 0 560 300" role="img" aria-label="Árbol de decisión para clasificar variables">';
    s += ar(280, 52, 140, 118, 'No', on('nom ord')) + ar(280, 52, 420, 118, 'Sí', on('dis con'));
    s += ar(140, 152, 76, 238, 'No', on('nom')) + ar(140, 152, 204, 238, 'Sí', on('ord')) + ar(420, 152, 356, 238, 'Se cuenta', on('dis')) + ar(420, 152, 484, 238, 'Se mide', on('con'));
    s += nodo(280, 35, 400, '¿Sus valores son números con los que tiene sentido operar?', '#0f172a', '', 'clas');
    s += nodo(140, 135, 200, 'Cualitativa: ¿hay orden?', '#d6336c', on('nom ord'), 'cual') + nodo(420, 135, 230, 'Cuantitativa: ¿se cuenta o se mide?', '#1c7ed6', on('dis con'), 'cuan');
    s += hoja(76, 255, 'Nominal', '#d6336c', on('nom'), 'nom') + hoja(204, 255, 'Ordinal', '#7048e8', on('ord'), 'ord') + hoja(356, 255, 'Discreta', '#1c7ed6', on('dis'), 'dis') + hoja(484, 255, 'Continua', '#2f9e44', on('con'), 'con');
    return s + '</svg>';
  }
  function tvR(tipo) {
    popKill($('#tv-arbol')); $('#tv-arbol').innerHTML = arbol(tipo); popInit($('#tv-arbol'));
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
  var HOJA = {
    estatura: { nombre: 'Estatura', tipo: 'con', dec: 0, valores: [152, 152, 152, 153, 154, 154, 154, 154, 155, 156, 156, 156, 156, 157, 158, 158, 158, 159, 160, 160, 160, 160, 161, 162, 163, 163, 163, 164, 164, 164, 164, 165, 167, 168, 168, 168, 169, 169, 170, 170, 171, 172, 172, 176, 177, 179, 180] },
    peso: { nombre: 'Peso', tipo: 'con', dec: 0, valores: [44, 46, 47, 47, 46, 46, 50, 50, 51, 52, 53, 53, 54, 54, 54, 54, 55, 55, 55, 55, 56, 56, 57, 57, 57, 58, 58, 59, 59, 60, 60, 61, 61, 62, 63, 63, 63, 54, 65, 67, 67, 66, 70, 70, 70, 73, 81] },
    tiempo: { nombre: 'Tiempo', tipo: 'con', dec: 0, valores: [10, 15, 15, 16, 20, 20, 20, 20, 23, 23, 24, 26, 28, 30, 35, 36, 40, 40, 41, 42, 42, 43, 45, 46, 47, 50, 53, 60, 70, 72, 73, 76, 80, 83, 90, 100, 100, 103, 104, 104, 120, 120, 132, 144, 153, 170] },
    noInt: { nombre: 'No. Int', tipo: 'dis', dec: 0, valores: [2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 7, 8, 8, 9, 10] },
    color: { nombre: 'Color', tipo: 'nom', valores: ['Azul', 'Azul', 'Azul', 'And', 'Azul', 'Azul', 'Blanco', 'Blanco', 'Blanco', 'Blanco', 'Café', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Negro', 'Rosa'] },
    ingreso: { nombre: 'Ingreso', tipo: 'con', dec: 0, valores: [58, 75, 92, 98, 100, 125, 150, 164, 167, 171, 188, 202, 208, 250, 250, 258, 267, 300, 300, 383, 400, 400, 400, 439, 500, 500, 509, 500, 500, 670, 700, 800, 858] },
    dinero: { nombre: 'Dinero', tipo: 'con', dec: 0, valores: [20, 20, 35, 40, 40, 40, 40, 50, 50, 50, 50, 50, 50, 50, 60, 70, 80, 80, 80, 85, 88, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 120, 130, 140, 150, 160, 170, 180, 190, 200, 200] },
    evaExt: { nombre: 'Eva Ext.', tipo: 'dis', dec: 0, valores: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 15] },
    novias: { nombre: 'Novi@s', tipo: 'dis', dec: 0, valores: [1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 4, 4, 5, 6, 6, 7, 8, 10, 12, 12, 13] },
    promedio: { nombre: 'Promedio', tipo: 'con', dec: 2, valores: [6, 7, 7.23, 7.29, 7.38, 7.38, 7.40, 7.40, 7.70, 7.72, 7.98, 8.00, 8.17, 8.17, 8.17, 8.18, 8.26, 8.30, 8.30, 8.31, 8.39, 8.40, 8.40, 8.47, 8.48, 8.50, 8.50, 8.55, 8.56, 8.60, 8.69, 8.69, 8.70, 8.74, 8.90, 8.90, 8.96, 9.04, 9.08, 9.08, 9.20, 9.34, 9.39, 9.4, 9.47, 9.69, 9.73, 9.82] },
    palabras: { nombre: 'Palabras', tipo: 'dis', dec: 0, valores: [54, 61, 68, 69, 70, 71, 80, 80, 81, 82, 86, 86, 87, 88, 89, 90, 91, 91, 92, 93, 94, 94, 98, 99, 99, 100, 100, 100, 102, 102, 106, 106, 107, 107, 109, 110, 111, 113, 115, 118, 120, 122, 123, 123, 125, 128, 134] },
    calf: { nombre: 'Calf.', tipo: 'dis', dec: 0, valores: [50, 53, 55, 56, 57, 59, 61, 62, 62, 63, 63, 64, 64, 66, 66, 67, 67, 68, 69, 69, 71, 72, 72, 73, 73, 74, 74, 75, 76, 76, 77, 77, 77, 77, 78, 78, 78, 80, 81, 81, 82, 82, 82, 83, 83, 84, 84, 86, 86, 87, 88, 88, 90, 91, 92, 92, 93, 94, 98, 100] }
  };
  var DATASET_KEY = 'EST1-U1-T02-HOJA';
  var DEFAULT_TQ = { pre: 'tra', datos: PRE.tra.datos, tipo: 'nom' };
  var TQ = X.lee('EST1-U1-T02-EJ01') || DEFAULT_TQ;
  if (TQ.pre === null && Object.keys(HOJA).some(function (id) {
    return TQ.tipo === HOJA[id].tipo && TQ.datos === HOJA[id].valores.join(', ');
  })) {
    TQ = DEFAULT_TQ;
    X.guarda('EST1-U1-T02-EJ01', TQ);
  }
  function tqR(anim) {
    var tipo = TQ.tipo, pre = PRE[TQ.pre], numerica = tipo === 'dis' || tipo === 'con';
    var datos = numerica ? X.nums(TQ.datos).map(String) : X.cats(TQ.datos);
    var orden = numerica ? datos.slice().sort(function (a, b) { return a - b; }).filter(function (v, i, a) { return a.indexOf(v) === i; }) : (pre && pre.tipo === tipo && pre.orden ? pre.orden : null);
    var filas = X.conteo(datos, orden), n = datos.length, acum = tipo !== 'nom';
    $('#tq-nota').innerHTML = tipo === 'nom' ? '<i class="bi bi-info-circle me-1"></i>En una variable <b>nominal</b> no hay orden, así que la frecuencia acumulada <b>no tiene sentido</b> y no se calcula.'
      : tipo === 'ord' ? '<i class="bi bi-info-circle me-1"></i>En una variable <b>ordinal</b> las filas van en su orden natural y sí se acumula: «cuántos opinan <i>regular o peor</i>».'
      : tipo === 'con' ? '<i class="bi bi-info-circle me-1"></i>Se muestra cada valor continuo observado; si hay muchos distintos, conviene agruparlos en clases.'
      : '<i class="bi bi-info-circle me-1"></i>En una variable <b>discreta</b> cada valor es una fila, ordenados de menor a mayor.';
    var t = $('#tq-tbl'); if (!n) { t.querySelector('tbody').innerHTML = '<tr><td colspan="6">Escribe al menos un dato.</td></tr>'; t.querySelector('thead').innerHTML = ''; t.querySelector('tfoot').innerHTML = ''; $('#tq-pasos').innerHTML = ''; return; }
    t.querySelector('thead').innerHTML = '<tr><th>' + (numerica ? 'Valor x' : 'Categoría') + '</th><th class="hf">f</th><th class="hf">f<sub>r</sub></th><th class="hf">%</th>' + (acum ? '<th class="hF">F</th><th class="hF">F<sub>r</sub></th>' : '') + '</tr>';
    var F = 0;
    t.querySelector('tbody').innerHTML = filas.map(function (r, i) {
      F += r[1]; var c = function (ci, cls, v) { return '<td class="' + cls + ' on" style="--ci:' + ci + ';--ri:' + i + '">' + v + '</td>'; };
      return '<tr><td class="cv">' + X.esc(r[0]) + '</td>' + c(0, 'cf', r[1]) + c(1, 'cf', X.r(r[1] / n)) + c(2, 'cf', X.f(100 * r[1] / n, 2) + ' %') + (acum ? c(3, 'cF', F) + c(4, 'cF', X.r(F / n)) : '') + '</tr>';
    }).join('');
    t.querySelector('tfoot').innerHTML = '<tr><td>Σ</td><td>' + n + '</td><td>1</td><td>100 %</td>' + (acum ? '<td>—</td><td>—</td>' : '') + '</tr>';
    t.classList.toggle('ola', !!anim); if (anim) X.replay(t, 'ola');
    var top = filas.slice().sort(function (a, b) { return b[1] - a[1]; })[0];
    $('#tq-pasos').innerHTML = X.st(0, 'd', 'Contar cuántas veces aparece cada valor', '<div class="small">Hay <b>n = ' + n + '</b> datos. Por ejemplo, «' + X.esc(top[0]) + '» aparece <b>' + top[1] + '</b> veces: f = ' + top[1] + '.</div>')
      + X.st(1, 'f', 'Frecuencia relativa', X.fd('f_r = \\frac{f}{n}'))
      + X.st(2, 'c', 'Sustituir', X.fd('f_r = \\frac{' + top[1] + '}{' + n + '} = ' + X.r(top[1] / n) + ' \\quad\\Rightarrow\\quad ' + X.f(100 * top[1] / n, 2) + '\\,\\%'))
      + X.st(3, 'v', 'Comprobar', '<div class="small">La suma de f debe ser n = ' + n + ' y la de f<sub>r</sub> debe ser 1 (100 %).</div>')
      + '<div class="tip-box s-amp small mt-2"><i class="bi bi-pc-display me-1"></i><b>Con la computadora:</b> en una hoja de cálculo, si los datos están en la columna A, la frecuencia de «' + X.esc(top[0]) + '» es <code>=CONTAR.SI(A:A;"' + X.esc(top[0]) + '")</code> y la frecuencia relativa se obtiene dividiendo entre <code>=CONTARA(A:A)</code>.</div>';
    X.math($('#tq-pasos'));
  }
  function tqPre() { $('#tq-pre').innerHTML = Object.keys(PRE).map(function (k) { return '<button type="button" class="btn btn-sm ' + (TQ.pre === k ? 'btn-primary' : 'btn-outline-primary') + ' rounded-pill" data-tq="' + k + '">' + PRE[k].n + '</button>'; }).join('') + '<span class="small text-muted align-self-center">Datos ilustrativos.</span>'; }
  function tqIni() { $('#tq-data').value = TQ.datos; $('#tq-tipo').value = TQ.tipo; tqPre(); tqR(true); }
  function setDatasetMode(data, message) {
    window.dispatchEvent(new CustomEvent('est1:grouped-data', { detail: { values: data ? data.valores : null, digits: data ? data.dec || 0 : 0 } }));
    $('#est1-dataset-status').textContent = message;
  }
  function renderDatasetModal(data) {
    var summary = $('#est1-data-summary'), values = $('#est1-data-values');
    values.innerHTML = '';
    if (!data) {
      summary.textContent = 'El ejemplo de práctica genera sus frecuencias directamente; selecciona una hoja para consultar sus observaciones.';
      return;
    }
    summary.textContent = data.nombre + ': ' + data.valores.length + ' observaciones. Las celdas vacías no se incluyen.';
    DV.vals = data.valores.slice(); DV.sel = {};
    /* Lista vertical (se lee de arriba abajo, columna por columna). La posición va en una etiqueta gris «n.º»
       separada del dato, para que no se confunda el número de orden con el valor observado.
       Cada dato es un botón: al tocarlo se ilumina para apoyar el conteo (no se guarda: es apoyo visual). */
    values.innerHTML = '<div class="dv-bar"><div class="dv-cnt" aria-live="polite"><i class="bi bi-hand-index-thumb me-1"></i>Toca los datos para marcarlos y contarlos.</div>'
      + '<div class="dv-tools"><label class="dv-same"><input type="checkbox" id="dv-same"> Marcar también los iguales</label>'
      + '<button type="button" class="btn btn-sm btn-outline-secondary rounded-pill" data-dv-clear disabled><i class="bi bi-eraser me-1"></i>Limpiar selección</button></div></div>'
      + '<div class="dv-leg" aria-hidden="true"><span class="dv-i">n.º</span> posición del dato · <span class="dv-v">valor</span> dato observado · <span class="dv-v dv-on-s">valor</span> marcado</div>'
      + '<ol class="dv-list">' + data.valores.map(function (value, index) {
        return '<li class="dv-it" style="--d:' + Math.min(index, 40) * 12 + 'ms"><button type="button" class="dv-b" data-dv="' + index + '" aria-pressed="false" aria-label="Dato ' + (index + 1) + ': ' + X.esc(value) + '"><span class="dv-i" aria-hidden="true">' + (index + 1) + '</span><span class="dv-v">' + X.esc(value) + '</span><i class="bi bi-check-circle-fill dv-ok" aria-hidden="true"></i></button></li>';
      }).join('') + '</ol>';
  }
  /* Selección para el conteo dentro del modal */
  var DV = { vals: [], sel: {} };
  function dvPaint() {
    var box = $('#est1-data-values'), idx = Object.keys(DV.sel).map(Number).sort(function (a, b) { return a - b; });
    box.querySelectorAll('.dv-b').forEach(function (b) { var on = !!DV.sel[b.dataset.dv]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    var cnt = box.querySelector('.dv-cnt'), clr = box.querySelector('[data-dv-clear]');
    if (clr) clr.disabled = !idx.length;
    if (!cnt) return;
    if (!idx.length) { cnt.innerHTML = '<i class="bi bi-hand-index-thumb me-1"></i>Toca los datos para marcarlos y contarlos.'; return; }
    var g = {}; idx.forEach(function (i) { var v = String(DV.vals[i]); g[v] = (g[v] || 0) + 1; });
    var keys = Object.keys(g).sort(function (a, b) { return parseFloat(a) - parseFloat(b); });
    cnt.innerHTML = '<span class="dv-n">' + idx.length + '</span> de ' + DV.vals.length + ' datos marcados'
      + '<div class="dv-chips">' + keys.map(function (v) { return '<span class="dv-chip"><b>' + X.esc(v) + '</b> × ' + g[v] + '</span>'; }).join('') + '</div>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('#est1-data-values .dv-b');
    if (b) {
      var i = +b.dataset.dv, on = !DV.sel[i], same = $('#dv-same') && $('#dv-same').checked;
      (same ? DV.vals.map(function (v, j) { return String(v) === String(DV.vals[i]) ? j : -1; }).filter(function (j) { return j >= 0; }) : [i])
        .forEach(function (j) { if (on) DV.sel[j] = 1; else delete DV.sel[j]; });
      dvPaint(); return;
    }
    if (e.target.closest && e.target.closest('#est1-data-values [data-dv-clear]')) { DV.sel = {}; dvPaint(); }
  });
  function loadDataset(id) {
    if (id === 'demo') {
      setDatasetMode(null, 'La hoja de datos no modifica la sección 2; se muestran frecuencias de práctica en las secciones 4–6.');
      renderDatasetModal(null);
    } else {
      var data = HOJA[id];
      if (!data || data.tipo === 'nom') throw new Error('Variable cuantitativa de la hoja de datos no reconocida: ' + id);
      var faltantes = 60 - data.valores.length;
      var tipo = data.tipo === 'con' ? 'cuantitativa continua' : 'cuantitativa discreta';
      var status = data.nombre + ': ' + tipo + ', ' + data.valores.length + ' datos válidos; ' + faltantes + ' celdas vacías omitidas.';
      status += ' Se aplica a las secciones 3–6; la sección 2 conserva sus propios datos.';
      setDatasetMode(data, status);
      renderDatasetModal(data);
    }
    X.guarda(DATASET_KEY, id);
  }
  /* Si se edita n, una frecuencia o se usa un generador con una hoja activa, la app pasa a frecuencias de práctica. */
  var QUE = { n: 'el tamaño de la muestra (<i>n</i>)', fi: 'una frecuencia', gen: 'el generador de frecuencias' };
  window.addEventListener('est1:grouped-detach', function (e) {
    var sel = $('#est1-dataset'), op = sel.options[sel.selectedIndex], hoja = op ? op.text.replace(/ \(.*$/, '') : 'la hoja';
    sel.value = 'demo'; X.guarda(DATASET_KEY, 'demo'); renderDatasetModal(null);
    $('#est1-dataset-status').innerHTML = '<i class="bi bi-pencil-square me-1"></i>Cambiaste ' + (QUE[e.detail && e.detail.why] || 'un dato')
      + ': ahora trabajas con <b>frecuencias de práctica</b>. Se conservaron los límites, las clases y las frecuencias que tenías; vuelve a elegir «' + X.esc(hoja) + '» para usar sus datos.';
  });
  function datasetIni() {
    var select = $('#est1-dataset');
    var sheets = Object.keys(HOJA).filter(function (id) { return HOJA[id].tipo !== 'nom'; });
    select.innerHTML += sheets.map(function (id) {
      var data = HOJA[id], tipo = data.tipo === 'con' ? 'continua' : 'discreta';
      return '<option value="' + id + '">' + X.esc(data.nombre) + ' (' + data.valores.length + ' datos, ' + tipo + ')</option>';
    }).join('');
    var saved = X.lee(DATASET_KEY), id = sheets.indexOf(saved) >= 0 ? saved : 'demo';
    select.value = id;
    loadDataset(id);
    select.addEventListener('change', function () { loadDataset(select.value); });
  }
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

  /* Sección «Ejercicios resueltos paso a paso» (#s7): inicia colapsada (README 9.3).
     Los botones «Otro de…» solo aparecen abierta; llegar por la barra de secciones o por #s7 la abre. */
  function exColIni() {
    var sec = document.getElementById('s7'), body = document.getElementById('ex-body');
    if (!sec || !body || !window.bootstrap) return;
    body.addEventListener('show.bs.collapse', function (e) { if (e.target === body) sec.classList.add('ex-open'); });
    body.addEventListener('hidden.bs.collapse', function (e) { if (e.target === body) sec.classList.remove('ex-open'); });
    var abre = function () { bootstrap.Collapse.getOrCreateInstance(body, { toggle: false }).show(); };
    document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href="#s7"]'); if (a) abre(); });
    if (location.hash === '#s7') abre();
    window.addEventListener('hashchange', function () { if (location.hash === '#s7') abre(); });
  }

  function ini() { ctxR(); tvR(); tqIni(); ciIni(); datasetIni(); exColIni(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ini); else ini();
})();
