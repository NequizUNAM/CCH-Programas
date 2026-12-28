/* EST1-U1-T02 · Representación tabular: secciones agregadas a la app «Amplitudes de clase».
   sv  Tipos de variables (clasificador + árbol de decisión animado)
   sq  Datos y tabla de frecuencias (G32): una sola fuente de datos (hoja o ejercicios; por defecto «Calf.»), tabla sin agrupar,
       resaltado de cada dato con el color de su clase (límites reales) y PDF de los datos. Se une con «Límites y número de clases» (#s1).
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
  /* Fuente única de datos de la sección 2 (G32): hoja de datos (12 variables) o ejercicios (3).
     Por defecto, al abrir la página, siempre se cargan las calificaciones («Calf.»). */
  var SRC_DEF = 'calf';
  var TQ = { src: SRC_DEF, pre: null, datos: HOJA[SRC_DEF].valores.join(', '), tipo: HOJA[SRC_DEF].tipo };
  var CL = null;     /* clases que calcula amplitudes.js (evento est1:grouped-render) */
  var LIGA = false;  /* true si esas clases salen de los datos del cuadro */
  var FOCO = null;   /* clase resaltada al tocar su chip */
  function tqR(anim) {
    var tipo = TQ.tipo, pre = PRE[TQ.pre], numerica = tipo === 'dis' || tipo === 'con';
    var datos = numerica ? X.nums(TQ.datos).map(String) : X.cats(TQ.datos);
    var orden = numerica ? datos.slice().sort(function (a, b) { return a - b; }).filter(function (v, i, a) { return a.indexOf(v) === i; }) : (pre && pre.tipo === tipo && pre.orden ? pre.orden : null);
    var filas = X.conteo(datos, orden), n = datos.length, acum = tipo !== 'nom';
    $('#tq-nota').innerHTML = tipo === 'nom' ? '<i class="bi bi-info-circle me-1"></i>En una variable <b>nominal</b> no hay orden, así que la frecuencia acumulada <b>no tiene sentido</b> y no se calcula.'
      : tipo === 'ord' ? '<i class="bi bi-info-circle me-1"></i>En una variable <b>ordinal</b> las filas van en su orden natural y sí se acumula: «cuántos opinan <i>regular o peor</i>».'
      : tipo === 'con' ? '<i class="bi bi-info-circle me-1"></i>Se muestra cada valor continuo observado; si hay muchos distintos, conviene agruparlos en clases.'
      : '<i class="bi bi-info-circle me-1"></i>En una variable <b>discreta</b> cada valor es una fila, ordenados de menor a mayor.';
    var t = $('#tq-tbl'); if (!n) { t.querySelector('tbody').innerHTML = '<tr><td colspan="6">Escribe al menos un dato.</td></tr>'; t.querySelector('thead').innerHTML = ''; t.querySelector('tfoot').innerHTML = ''; $('#tq-pasos').innerHTML = ''; pintaHL(); return; }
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
    pintaHL();
  }
  /* ---------- Fuente de datos: hoja, ejercicio, datos propios o frecuencias de práctica ---------- */
  var TIPO_TXT = { nom: 'cualitativa nominal', ord: 'cualitativa ordinal', dis: 'cuantitativa discreta', con: 'cuantitativa continua' };
  /* Un color por clase: fondo pastel para el dato y tono oscuro para el borde (se repiten después de 12 clases). */
  var PAL = [['#FFD8A8', '#C2410C'], ['#B2F2BB', '#237A36'], ['#A5D8FF', '#1864AB'], ['#FCC2D7', '#A61E4D'], ['#D0BFFF', '#5F3DC4'], ['#FFEC99', '#A16207'],
    ['#99E9F2', '#0B7285'], ['#FFC9C9', '#C92A2A'], ['#C0EB75', '#4D7C0F'], ['#EEBEFA', '#862E9C'], ['#96F2D7', '#087F5B'], ['#BAC8FF', '#364FC7']];
  var colc = function (j) { return PAL[j % PAL.length]; };
  var numerica = function (t) { return t === 'dis' || t === 'con'; };
  var num = function (v) { return String(parseFloat((+v).toFixed(6))); };
  function fuente(id) {
    if (HOJA[id]) return { id: id, nombre: HOJA[id].nombre, tipo: HOJA[id].tipo, dec: HOJA[id].dec || 0, datos: HOJA[id].valores.join(', '), hoja: true, n: HOJA[id].valores.length };
    if (PRE[id]) return { id: id, nombre: PRE[id].n, tipo: PRE[id].tipo, dec: 0, datos: PRE[id].datos, pre: id };
    return null;
  }
  /* Números del cuadro con su posición (para el resaltado). Coincide con X.nums en datos separados por coma. */
  function tokens(t) { var out = [], re = /-?\d+(?:\.\d+)?/g, m; while ((m = re.exec(t))) out.push({ i: m.index, s: m[0], v: parseFloat(m[0]) }); return out; }
  function decimalesTxt(t) { return Math.min(2, tokens(t).reduce(function (m, k) { var i = k.s.indexOf('.'); return Math.max(m, i < 0 ? 0 : k.s.length - i - 1); }, 0)); }
  function datosModal() {
    if (TQ.src === 'demo') return null;
    var f = fuente(TQ.src), vals = numerica(TQ.tipo) ? X.nums(TQ.datos) : X.cats(TQ.datos);
    return { nombre: f && TQ.datos === f.datos ? f.nombre : 'Datos escritos por ti', valores: vals };
  }
  function setDatasetMode(data, message) {
    window.dispatchEvent(new CustomEvent('est1:grouped-data', { detail: { values: data ? data.valores : null, digits: data ? data.dec || 0 : 0 } }));
    $('#est1-dataset-status').textContent = message;
  }
  /* Envía los datos del cuadro al motor de clases (amplitudes.js) si la variable es cuantitativa. */
  function agrupa() {
    var f = fuente(TQ.src), propia = !f || TQ.datos !== f.datos, vals = numerica(TQ.tipo) ? X.nums(TQ.datos) : [];
    var quien = propia ? 'Datos escritos por ti' : f.hoja ? f.nombre : 'Ejercicio «' + f.nombre + '»';
    var cuenta = propia || !f.hoja ? vals.length || X.cats(TQ.datos).length : f.n;
    var msg = quien + ': ' + TIPO_TXT[TQ.tipo] + ', ' + cuenta + ' datos' + (!propia && f.hoja ? ' válidos' + (60 - f.n ? '; ' + (60 - f.n) + ' celdas vacías omitidas' : '') : !propia ? ' ilustrativos' : '') + '. ';
    var cual = $('#tq-cual');
    if (vals.length >= 2) {
      LIGA = true;
      cual.classList.add('d-none');
      setDatasetMode({ valores: vals, dec: !propia && f.hoja ? f.dec : decimalesTxt(TQ.datos) }, msg + 'La tabla sin agrupar y las clases (secciones 2 a 5) usan estos datos; cada dato se colorea según su clase.');
    } else {
      LIGA = false; CL = null;
      cual.classList.remove('d-none');
      cual.innerHTML = '<i class="bi bi-info-circle me-1"></i>' + (numerica(TQ.tipo) ? 'Escribe al menos dos números para agruparlos en clases.' : 'La variable es <b>' + TIPO_TXT[TQ.tipo] + '</b>: se resume con la tabla sin agrupar y <b>no se agrupa en clases</b>. Los controles de abajo trabajan con frecuencias de práctica; elige una variable cuantitativa para agrupar datos reales.');
      setDatasetMode(null, msg + (numerica(TQ.tipo) ? 'Faltan datos para agrupar en clases.' : 'Para agrupar en clases elige una variable cuantitativa; las secciones 3 a 5 muestran frecuencias de práctica.'));
    }
    pintaHL();
  }
  function carga(id) {
    var f = fuente(id);
    if (f) { TQ = { src: id, pre: f.pre || null, datos: f.datos, tipo: f.tipo }; $('#tq-data').value = TQ.datos; $('#tq-tipo').value = TQ.tipo; crece(); }
    else TQ.src = id;
    FOCO = null;
    $('#est1-dataset').value = id;
    tqR(!!f);
    if (id === 'demo') {
      LIGA = false; CL = null; $('#tq-cual').classList.add('d-none');
      setDatasetMode(null, 'Frecuencias de práctica: las secciones 3 a 5 usan frecuencias generadas, sin datos; la tabla sin agrupar conserva los datos del cuadro.');
      pintaHL();
    } else agrupa();
    renderDatasetModal(datosModal());
  }

  /* ---------- Resaltado: cada dato del cuadro con el color de su clase (límites reales) ---------- */
  /* Misma regla que binObservations de amplitudes.js: la clase j empieza en Li y termina antes del Li siguiente. */
  function claseDe(v) {
    if (!CL) return -1;
    for (var j = CL.rows.length - 1; j >= 0; j--) if (j === 0 || v >= CL.rows[j].Li - 1e-9) return j;
    return -1;
  }
  var activo = function () { return !!(CL && CL.source && LIGA && numerica(TQ.tipo)); };
  function pintaHL() {
    var bd = $('#tq-bd'), t = TQ.datos, h = '', p = 0, ok = activo(), cnt = ok ? CL.rows.map(function () { return 0; }) : [];
    if (ok) tokens(t).forEach(function (k) {
      var j = claseDe(k.v); if (j < 0) return; cnt[j]++;
      h += X.esc(t.slice(p, k.i)) + '<mark class="' + (FOCO !== null && FOCO !== j ? 'off' : '') + '" style="--hb:' + colc(j)[0] + '">' + X.esc(k.s) + '</mark>'; p = k.i + k.s.length;
    });
    bd.innerHTML = h + X.esc(t.slice(p)) + '\n ';
    bd.dataset.cuentas = cnt.join(',');
    var leg = $('#tq-leg');
    if (!ok) { leg.innerHTML = ''; pintaTabla(); return; }
    var u = CL.u, d = (String(u).split('.')[1] || '').length + 1;
    leg.innerHTML = '<div class="tq-leg__t"><i class="bi bi-palette me-1"></i>Cada color es una clase, con sus <b>límites reales</b> (fronteras). Toca una para resaltar sus datos:</div>'
      + '<div class="tq-leg__g">' + CL.rows.map(function (r, j) {
        var lb = num(r.Li - u / 2), ub = num(r.top + u / 2), c = colc(j);
        return '<button type="button" class="tq-chip' + (FOCO === j ? ' on' : '') + '" data-cl="' + j + '" aria-pressed="' + (FOCO === j) + '" style="--hb:' + c[0] + ';--hc:' + c[1] + '"><i aria-hidden="true"></i><span class="mono">' + lb + ' – ' + ub + '</span><b>f = ' + cnt[j] + '</b></button>';
      }).join('') + (FOCO !== null ? '<button type="button" class="tq-chip tq-chip--all" data-cl="all"><i class="bi bi-eye me-1" aria-hidden="true"></i>Ver todas</button>' : '') + '</div>';
    void d;
    pintaTabla();
  }
  /* Las filas de la tabla en clases (sección 3) llevan el mismo color que sus datos. */
  function pintaTabla() {
    var trs = document.querySelectorAll('#tbl tbody tr'), ok = activo() && trs.length === CL.rows.length;
    trs.forEach(function (tr, j) {
      var c = ok ? colc(j) : null;
      tr.classList.toggle('tq-cls', !!c); tr.classList.toggle('tq-off', !!c && FOCO !== null && FOCO !== j);
      if (c) { tr.style.setProperty('--hb', c[0]); tr.style.setProperty('--hc', c[1]); } else { tr.style.removeProperty('--hb'); tr.style.removeProperty('--hc'); }
    });
  }
  /* El cuadro crece con su contenido: así el resaltado de fondo queda alineado con el texto (sin barra de desplazamiento). */
  function crece() { var ta = $('#tq-data'); if (!ta) return; ta.style.height = 'auto'; ta.style.height = (ta.scrollHeight + 2) + 'px'; }

  /* ---------- Ventana «Ver datos» ---------- */
  function renderDatasetModal(data) {
    var summary = $('#est1-data-summary'), values = $('#est1-data-values');
    values.innerHTML = '';
    if (!data) {
      summary.textContent = 'Las frecuencias de práctica no tienen datos; elige una variable de la hoja o un ejercicio para consultar sus observaciones.';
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

  /* ---------- PDF de los datos (solo los datos, sin tablas ni cálculos) ---------- */
  /* Generador mínimo de PDF 1.4: texto con Helvetica (WinAnsi), sin bibliotecas. */
  var WIN = { 8211: 150, 8212: 151, 8216: 145, 8217: 146, 8220: 147, 8221: 148, 8226: 149, 8230: 133, 8364: 128 };
  function pdfTxt(s) { var o = ''; for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); c = c < 256 ? c : (WIN[c] || 63); var ch = String.fromCharCode(c); o += ch === '(' || ch === ')' || ch === '\\' ? '\\' + ch : ch; } return o; }
  /* Ancho aproximado de un texto en Helvetica (fracción del tamaño de letra). */
  function ancho(s, t) { var w = 0; for (var i = 0; i < s.length; i++) { var c = s[i]; w += /[0-9]/.test(c) ? 0.556 : /[ ,.;:]/.test(c) ? 0.278 : /[A-ZÁÉÍÓÚÑ@]/.test(c) ? 0.68 : 0.52; } return w * t; }
  /* paginas: [[x, y, tamaño, negrita, texto], …] por página. Devuelve el PDF como cadena binaria (un byte por carácter). */
  function pdfDoc(paginas, W, H) {
    var objs = ['<< /Type /Catalog /Pages 2 0 R >>', '', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'], kids = [];
    paginas.forEach(function (items) {
      var st = items.map(function (it) { if (typeof it === 'string') return it; /* G62: trazos (cuadrícula y rellenos) en operadores PDF */ return 'BT /' + (it[3] ? 'F2' : 'F1') + ' ' + it[2] + ' Tf ' + it[0].toFixed(2) + ' ' + it[1].toFixed(2) + ' Td (' + pdfTxt(it[4]) + ') Tj ET'; }).join('\n');
      objs.push('<< /Length ' + st.length + ' >>\nstream\n' + st + '\nendstream');
      objs.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + W + ' ' + H + '] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ' + (objs.length) + ' 0 R >>');
      kids.push(objs.length + ' 0 R');
    });
    objs[1] = '<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + kids.length + ' >>';
    var out = '%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n', off = [];
    objs.forEach(function (o, i) { off.push(out.length); out += (i + 1) + ' 0 obj\n' + o + '\nendobj\n'; });
    var xref = out.length;
    out += 'xref\n0 ' + (objs.length + 1) + '\n0000000000 65535 f \n' + off.map(function (o) { return ('000000000' + o).slice(-10) + ' 00000 n \n'; }).join('');
    out += 'trailer\n<< /Size ' + (objs.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n';
    return out;
  }
  /* PDF de los datos que están en el cuadro: título y los datos separados por coma. */
  function pdfVariable() {
    var d = datosModal(); if (!d) return null;
    var W = 612, H = 792, M = 72, T = 11, LH = 16, pags = [[]], y = H - M, linea = '', lineas = [];
    d.valores.map(String).forEach(function (v, i, a) { var pieza = v + (i < a.length - 1 ? ', ' : ''); if (linea && ancho(linea + pieza, T) > W - 2 * M) { lineas.push(linea.replace(/\s+$/, '')); linea = ''; } linea += pieza; });
    if (linea) lineas.push(linea);
    pags[0].push([M, y, 14, true, d.nombre + ' (' + d.valores.length + ' datos)']); y -= 28;
    lineas.forEach(function (l) { if (y < M) { pags.push([]); y = H - M; } pags[pags.length - 1].push([M, y, T, false, l]); y -= LH; });
    return { pdf: pdfDoc(pags, W, H), nombre: 'datos-' + (TQ.src === 'mio' ? 'propios' : TQ.src) + '.pdf' };
  }
  /* Anchos de Helvetica y Helvetica-Bold (métricas AFM estándar, en milésimas del tamaño de letra): miden y centran el texto de cada celda. */
  var AFM = (function () {
    var U = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', L = 'abcdefghijklmnopqrstuvwxyz', A = 'ÁÉÍÓÚÑáéíóúñ', D = '0123456789', S = ' ,.:;/()-@·', m = { r: {}, b: {} };
    var W = {
      r: [[U, [667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611]], [L, [556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500]], [A, [667, 667, 278, 778, 722, 722, 556, 556, 278, 556, 556, 556]], [S, [278, 278, 278, 278, 278, 278, 333, 333, 333, 1015, 278]]],
      b: [[U, [722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611]], [L, [556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500]], [A, [722, 667, 278, 778, 722, 722, 556, 556, 278, 611, 611, 611]], [S, [278, 278, 278, 333, 333, 278, 333, 333, 333, 975, 278]]]
    };
    ['r', 'b'].forEach(function (k) { W[k].forEach(function (g) { for (var i = 0; i < g[0].length; i++) m[k][g[0][i]] = g[1][i]; }); for (var i = 0; i < D.length; i++) m[k][D[i]] = 556; });
    return m;
  })();
  function anchoPt(s, t, neg) { var w = 0, m = neg ? AFM.b : AFM.r; for (var i = 0; i < s.length; i++) w += m[s[i]] || 556; return w * t / 1000; }
  /* PDF de toda la hoja (G62): una sola hoja carta vertical, todo el texto a 10 pt, cuadrícula y una primera columna «No.» numerada
     desde 1 para contar los datos. Cada columna mide lo que su texto más ancho y el sobrante se reparte; el alto de fila sale del espacio
     libre entre el número de filas (60 datos de Calf. → 11.7 pt por fila). Las celdas sin dato quedan vacías. */
  function pdfHoja() {
    var ids = Object.keys(HOJA), W = 612, H = 792, M = 22, T = 10, PAD = 3, CAP = 7.18;
    var filas = Math.max.apply(null, ids.map(function (id) { return HOJA[id].valores.length; }));
    var cols = [{ t: 'No.', s: '', v: function (r) { return String(r + 1); } }].concat(ids.map(function (id) {
      var h = HOJA[id]; return { t: h.nombre, s: '(' + h.valores.length + ')', v: function (r) { return h.valores[r] === undefined ? '' : String(h.valores[r]); } };
    }));
    cols.forEach(function (c) { var m = Math.max(anchoPt(c.t, T, true), anchoPt(c.s, T, false)); for (var r = 0; r < filas; r++) m = Math.max(m, anchoPt(c.v(r), T, false)); c.w = m + 2 * PAD; });
    var libre = W - 2 * M - cols.reduce(function (a, c) { return a + c.w; }, 0), x = M;
    cols.forEach(function (c) { c.w += Math.max(0, libre) / cols.length; c.x = x; x += c.w; });
    var yT = H - M - 16, HH = 2 * T + 7, LH = Math.min(14, (yT - HH - M) / filas), yB = yT - HH - filas * LH, xR = x;
    function f2(n) { return n.toFixed(2); }
    function rect(x0, y0, w, h, g) { return g + ' g ' + f2(x0) + ' ' + f2(y0) + ' ' + f2(w) + ' ' + f2(h) + ' re f'; }
    function centro(c, s, neg) { return c.x + (c.w - anchoPt(s, T, neg)) / 2; }
    var it = [rect(M, yT - HH, xR - M, HH, 0.86), rect(M, yB, cols[0].w, yT - HH - yB, 0.93)];
    for (var r = 5; r < filas; r += 10) it.push(rect(M + cols[0].w, yT - HH - Math.min(filas, r + 5) * LH, xR - M - cols[0].w, (Math.min(filas, r + 5) - r) * LH, 0.95));
    var g = ['0.4 w 0.55 G'];
    cols.forEach(function (c, i) { if (i) g.push(f2(c.x) + ' ' + f2(yT) + ' m ' + f2(c.x) + ' ' + f2(yB) + ' l S'); });
    for (r = 1; r < filas; r++) g.push(f2(M) + ' ' + f2(yT - HH - r * LH) + ' m ' + f2(xR) + ' ' + f2(yT - HH - r * LH) + ' l S');
    g.push('0.9 w 0 G ' + f2(M) + ' ' + f2(yB) + ' ' + f2(xR - M) + ' ' + f2(yT - yB) + ' re S', f2(M) + ' ' + f2(yT - HH) + ' m ' + f2(xR) + ' ' + f2(yT - HH) + ' l S', f2(M + cols[0].w) + ' ' + f2(yT) + ' m ' + f2(M + cols[0].w) + ' ' + f2(yB) + ' l S', '0 g');
    it.push(g.join('\n'));
    it.push([M, H - M - T, T, true, 'Hoja de datos']);
    var nota = ids.length + ' variables · No. = número de dato (1 a ' + filas + ')';
    it.push([xR - anchoPt(nota, T, false), H - M - T, T, false, nota]);
    cols.forEach(function (c) { it.push([centro(c, c.t, true), yT - 11, T, true, c.t]); if (c.s) it.push([centro(c, c.s, false), yT - 22, T, false, c.s]); });
    for (r = 0; r < filas; r++) cols.forEach(function (c, i) { var v = c.v(r); if (v) it.push([centro(c, v, !i), yT - HH - r * LH - (LH + CAP) / 2, T, !i, v]); });
    return { pdf: pdfDoc([it], W, H), nombre: 'hoja-de-datos.pdf', medidas: { paginas: 1, W: W, H: H, filas: filas, columnas: cols.length, libre: libre, alto: LH, base: yB, derecha: xR } };
  }
  function baja(o) {
    if (!o) return;
    var b = new Uint8Array(o.pdf.length); for (var i = 0; i < o.pdf.length; i++) b[i] = o.pdf.charCodeAt(i) & 255;
    var url = URL.createObjectURL(new Blob([b], { type: 'application/pdf' })), a = document.createElement('a');
    a.href = url; a.download = o.nombre; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1500);
  }
  window.EST12 = { pdfVariable: pdfVariable, pdfHoja: pdfHoja, carga: carga, estado: function () { return { src: TQ.src, tipo: TQ.tipo, liga: LIGA, cl: CL, foco: FOCO }; } };

  /* ---------- Eventos ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('#est1-data-values .dv-b');
    if (b) {
      var i = +b.dataset.dv, on = !DV.sel[i], same = $('#dv-same') && $('#dv-same').checked;
      (same ? DV.vals.map(function (v, j) { return String(v) === String(DV.vals[i]) ? j : -1; }).filter(function (j) { return j >= 0; }) : [i])
        .forEach(function (j) { if (on) DV.sel[j] = 1; else delete DV.sel[j]; });
      dvPaint(); return;
    }
    if (e.target.closest && e.target.closest('#est1-data-values [data-dv-clear]')) { DV.sel = {}; dvPaint(); return; }
    var ch = e.target.closest && e.target.closest('[data-cl]');
    if (ch) { FOCO = ch.dataset.cl === 'all' || FOCO === +ch.dataset.cl ? null : +ch.dataset.cl; pintaHL(); return; }
    var p = e.target.closest && e.target.closest('[data-pdf]');
    if (p) { baja(p.dataset.pdf === 'hoja' ? pdfHoja() : pdfVariable()); return; }
    if (e.target.closest && e.target.closest('#tq-anim')) tqR(true);
  });
  var tmA;
  document.addEventListener('input', function (e) {
    if (e.target.id !== 'tq-data') return;
    var primera = TQ.src !== 'mio';
    TQ.datos = e.target.value; TQ.src = 'mio'; TQ.pre = null; FOCO = null; $('#est1-dataset').value = 'mio';
    /* Al empezar a escribir sobre datos cualitativos, si todo lo escrito son números se propone el tipo cuantitativo (se puede cambiar). */
    var partes = X.cats(TQ.datos);
    if (primera && !numerica(TQ.tipo) && partes.length && partes.every(function (p) { return /^-?\d+(\.\d+)?$/.test(p); })) { TQ.tipo = partes.some(function (p) { return p.indexOf('.') >= 0; }) ? 'con' : 'dis'; $('#tq-tipo').value = TQ.tipo; }
    crece(); tqR(false);
    clearTimeout(tmA); tmA = setTimeout(function () { agrupa(); renderDatasetModal(datosModal()); }, 500);
  });
  document.addEventListener('change', function (e) { if (e.target.id === 'tq-tipo') { TQ.tipo = e.target.value; FOCO = null; tqR(true); agrupa(); renderDatasetModal(datosModal()); } });
  window.addEventListener('est1:grouped-render', function (e) { CL = e.detail; pintaHL(); });
  /* Si se edita n, una frecuencia o se usa un generador, amplitudes.js pasa a frecuencias de práctica. */
  var QUE = { n: 'el tamaño de la muestra (<i>n</i>)', fi: 'una frecuencia', gen: 'el generador de frecuencias' };
  window.addEventListener('est1:grouped-detach', function (e) {
    var sel = $('#est1-dataset'), op = sel.options[sel.selectedIndex], hoja = op ? op.text.replace(/ \(.*$/, '') : 'los datos';
    var antes = TQ.src;
    TQ.src = 'demo'; LIGA = false; CL = null; FOCO = null; sel.value = 'demo'; pintaHL();
    $('#est1-dataset-status').innerHTML = '<i class="bi bi-pencil-square me-1"></i>Cambiaste ' + (QUE[e.detail && e.detail.why] || 'un dato')
      + ': ahora trabajas con <b>frecuencias de práctica</b>. Se conservaron los límites, las clases y las frecuencias que tenías; vuelve a elegir «' + X.esc(hoja) + '» para usar sus datos.';
    void antes;
  });
  function selIni() {
    var sel = $('#est1-dataset');
    sel.innerHTML = '<optgroup label="Hoja de datos">' + Object.keys(HOJA).map(function (id) {
      var h = HOJA[id]; return '<option value="' + id + '">' + X.esc(h.nombre) + ' (' + h.valores.length + ' datos, ' + TIPO_TXT[h.tipo].split(' ')[1] + ')</option>';
    }).join('') + '</optgroup><optgroup label="Ejercicios">' + Object.keys(PRE).map(function (id) { return '<option value="' + id + '">' + X.esc(PRE[id].n) + '</option>'; }).join('')
      + '</optgroup><optgroup label="Otros"><option value="mio">Datos escritos por ti</option><option value="demo">Frecuencias de práctica (sin datos)</option></optgroup>';
    sel.addEventListener('change', function () { carga(sel.value); });
    var tb = $('#tbl tbody'); if (tb && window.MutationObserver) new MutationObserver(pintaTabla).observe(tb, { childList: true });
    var tw; window.addEventListener('resize', function () { clearTimeout(tw); tw = setTimeout(crece, 150); });
  }
  function tqIni() { selIni(); carga(SRC_DEF); }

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

  function ini() { ctxR(); tvR(); tqIni(); ciIni(); exColIni(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ini); else ini();
})();
