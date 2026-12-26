/* GLOSARIO COMÚN DE FILOSOFÍA, ESTADÍSTICA Y CIBERNÉTICA (G44, G45). Fuente única: el contenido vive aquí y cada página solo carga este archivo.
   - DATOS: conceptos; DONDE: en qué página se ve cada uno (decide qué conceptos trae el modal de esa página).
   - Animación con three.js: «tablero de casos». Se descarga solo al pedirla; sin ella queda la tabla de casos.
   - [data-pareja]: callout «torta y refresco» con nombres editables (Estadística I 3.3 y Cibernética I 2.6).
   Colores: css/main.css, «Paleta común». */
(function () {
  'use strict';
  var cod = document.body.getAttribute('data-codigo') || '', base = document.body.getAttribute('data-base') || '';
  var URL3 = location.protocol === 'file:' ? 'https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.module.min.js' : new URL('../vendor/three-0.188.0/three.module.min.js', document.currentScript.src).href, RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var COL = { and: '#0E7490', or: '#A8327A', not: '#C0392B', xor: '#8A5A00', si: '#3730A3' };
  function op(k, t) { return '<b class="op-' + k + '">' + t + '</b>'; }
  var P = {
    'FIL1-U1-T05': ['Filosofía I', 1, '1.5'], 'FIL1-U2-T01': ['Filosofía I', 2, '2.1'],
    'FIL1-U2-T02': ['Filosofía I', 2, '2.2'], 'FIL1-U2-T03': ['Filosofía I', 2, '2.3'],
    'EST1-U2-T01': ['Estadística I', 2, '2.1'], 'EST1-U2-T03': ['Estadística I', 2, '2.3'], 'EST1-U3-T01': ['Estadística I', 3, '3.1'], 'EST1-U3-T02': ['Estadística I', 3, '3.2'], 'EST1-U3-T03': ['Estadística I', 3, '3.3'], 'EST1-U3-T04': ['Estadística I', 3, '3.4'],
    'CIB1-U1-T04': ['Cibernética I', 1, '1.4'], 'CIB1-U2-T05': ['Cibernética I', 2, '2.5'], 'CIB1-U2-T06': ['Cibernética I', 2, '2.6'], 'CIB1-U2-T07': ['Cibernética I', 2, '2.7'], 'CIB1-U2-T12': ['Cibernética I', 2, '2.12'],
    'CIB1-U2-T15': ['Cibernética I', 2, '2.15'], 'CIB1-U3-T04': ['Cibernética I', 3, '3.4'], 'CIB1-U3-T05': ['Cibernética I', 3, '3.5'], 'CIB1-U3-T11': ['Cibernética I', 3, '3.11']
  };
  var FORM = ['FIL1-AX01', 'EST1-AX03', 'CIB1-AX04'];   /* anexos de formulario: traen todos los conceptos */
  /* casos: función del resultado de p y q; et: cómo se dice «sí» y «no» en cada materia */
  var DATOS = [
    { id: 'conectivos', t: 'AND, OR y NOT', en: ['FIL1-U2-T03', 'EST1-U3-T01', 'EST1-U3-T02', 'EST1-U3-T03', 'EST1-U3-T04', 'CIB1-U2-T05', 'CIB1-U2-T06', 'CIB1-U2-T07', 'CIB1-U2-T12', 'CIB1-U2-T15', 'CIB1-U3-T04', 'CIB1-U3-T05', 'CIB1-U3-T11'],
      def: 'Son las mismas tres operaciones con nombre distinto: unir dos condiciones con «y», unirlas con «o» y negar una con «no».',
      filas: [
        [op('and', 'AND · «y»'), op('and', 'Conjunción') + ' p ∧ q: es verdadera solo si las dos proposiciones lo son.', op('and', 'Intersección') + ' A ∩ B: ocurren los dos eventos a la vez.', op('and', 'Compuerta AND') + ' A · B: la salida vale 1 solo si las dos entradas valen 1.'],
        [op('or', 'OR · «o»'), op('or', 'Disyunción') + ' p ∨ q: es verdadera si al menos una lo es.', op('or', 'Unión') + ' A ∪ B: ocurre al menos uno de los dos eventos.', op('or', 'Compuerta OR') + ' A + B: la salida vale 1 si al menos una entrada vale 1.'],
        [op('not', 'NOT · «no»'), op('not', 'Negación') + ' ¬p: cambia verdadero por falso y falso por verdadero.', op('not', 'Complemento') + ' A′: ocurre cuando A no ocurre.', op('not', 'Compuerta NOT') + ' A̅: cambia 1 por 0 y 0 por 1.']],
      ej: 'p: «llueve» · q: «hace frío». Elige la operación y mira en qué casos se cumple.',
      vistas: [['and', '«llueve ' + 'y hace frío»', function (a, b) { return a && b; }], ['or', '«llueve o hace frío»', function (a, b) { return a || b; }], ['not', '«no llueve»', function (a) { return !a; }]] },
    { id: 'proposicion', t: 'Proposición, evento y variable booleana', en: ['FIL1-U2-T02', 'FIL1-U2-T03', 'EST1-U3-T01', 'EST1-U3-T03', 'CIB1-U2-T05', 'CIB1-U2-T15'],
      def: 'Algo que solo puede tener dos estados: se cumple o no se cumple.',
      filas: [['Nombre', '<b>Proposición</b>: enunciado que es verdadero (V) o falso (F).', '<b>Evento</b>: conjunto de resultados; al hacer el experimento, ocurre o no ocurre.', '<b>Variable booleana</b>: solo toma los valores 1 o 0.']],
      ej: '«Salió águila»: la proposición es V o F, el evento ocurre o no, la variable vale 1 o 0.',
      vistas: [['si', '«salió águila»', function (a) { return a; }, 1]] },
    { id: 'casos', t: 'Todos los casos posibles (2ⁿ)', en: ['FIL1-U2-T03', 'EST1-U3-T01', 'EST1-U3-T03', 'CIB1-U2-T07'],
      def: 'Con n elementos de dos estados hay 2ⁿ casos. Escribirlos todos permite revisar sin olvidar ninguno.',
      filas: [['Nombre', '<b>Mundos posibles</b>: los renglones de la tabla de verdad de un argumento.', '<b>Espacio muestral Ω</b>: todos los resultados de un experimento; con n monedas son 2ⁿ.', '<b>Tabla de verdad</b> de una función: 2ⁿ renglones con n entradas.']],
      ej: 'Tres proposiciones, tres monedas o tres entradas: 2 × 2 × 2 = 8 casos.', cubo: true },
    { id: 'condicional', t: 'Condicional: «si…, entonces…»', en: ['FIL1-U2-T01', 'FIL1-U2-T03', 'EST1-U3-T04', 'CIB1-U3-T05', 'CIB1-U3-T11'],
      def: 'Las tres materias parten de una condición, pero cada una pregunta algo distinto: son conceptos relacionados, no iguales.',
      filas: [['Nombre', op('si', 'Condicional') + ' p → q: solo es falso cuando p es verdadera y q es falsa.', op('si', 'Probabilidad condicional') + ' P(B | A): probabilidad de B cuando ya se sabe que ocurrió A.', op('si', 'Estructura condicional') + ' Si… Entonces…: ejecuta la instrucción cuando la condición es verdadera.']],
      ej: 'p: «llueve» · q: «llevo paraguas».',
      vistas: [['si', 'Filosofía: ¿p → q es verdadera?', function (a, b) { return !a || b; }], ['si', 'Estadística: casos que quedan al saber que llueve', function (a) { return a; }], ['si', 'Cibernética: casos en que se ejecuta «Entonces»', function (a) { return a; }]] },
    { id: 'exclusiva', t: '«O» incluyente y «o» exclusiva', en: ['FIL1-U2-T03', 'EST1-U3-T03', 'EST1-U3-T04', 'CIB1-U2-T06'],
      def: 'La «o» incluyente acepta que se cumplan las dos cosas; la exclusiva pide exactamente una.',
      filas: [[op('xor', '«O» exclusiva'), 'Falso ' + '<b>silogismo disyuntivo</b>: de «p o q» y «p» no se sigue «no q», porque la «o» es incluyente.', '<b>Eventos mutuamente excluyentes</b>: no pueden ocurrir juntos, A ∩ B = ∅. Entonces, si ocurre A ∪ B, ocurre exactamente uno.', op('xor', 'Compuerta XOR') + ' A ⊕ B: vale 1 cuando las entradas son distintas.']],
      ej: '«Agua o jugo»: ¿puedo pedir los dos?',
      vistas: [['or', 'Incluyente: agua, jugo o los dos', function (a, b) { return a || b; }], ['xor', 'Exclusiva: solo uno', function (a, b) { return a !== b; }]] },
    { id: 'causa', t: 'Causa y relación', en: ['FIL1-U2-T03', 'EST1-U2-T01', 'EST1-U2-T03', 'CIB1-U1-T04'],
      def: 'Que dos cosas vayan juntas no basta para decir que una produce la otra.',
      filas: [['Nombre', '<b>Pendiente resbaladiza</b>: cada eslabón «si pasa esto, pasará aquello» necesita su propio apoyo.', '<b>Correlación</b>: dos variables cambian juntas; eso no prueba causalidad.', '<b>Retroalimentación</b>: la salida de un sistema regresa e influye en su entrada; la causa forma un ciclo.']],
      ej: 'En días de calor se venden más helados y más ventiladores: están relacionados, pero uno no causa el otro.' }
  ];
  /* páginas sin ruta escrita: la da el catálogo por su código; mientras, se muestra solo el número */
  function donde(c) {
    var g = {}; c.en.forEach(function (k) { var p = P[k]; (g[p[0]] = g[p[0]] || {}); (g[p[0]][p[1]] = g[p[0]][p[1]] || []).push(k === cod ? '<b>' + p[2] + ' (esta página)</b>' : '<a data-gl-ir="' + k + '">' + p[2] + '</a>'); });
    return '<ul class="gl-donde">' + ['Filosofía I', 'Estadística I', 'Cibernética I'].map(function (m) { return g[m] ? '<li><b>' + m + ':</b> ' + Object.keys(g[m]).map(function (u) { return 'Unidad ' + u + ', ' + g[m][u].join(', '); }).join(' · ') + '</li>' : ''; }).join('') + '</ul>';
  }
  function casosHTML(v) {
    var L = v[3] ? [[1], [0]] : [[1, 1], [1, 0], [0, 1], [0, 0]], uno = v[3] || v[2].length < 2 && v[0] === 'not';
    if (uno) L = [[1], [0]];
    return '<ul class="gl-casos op-' + v[0] + '">' + L.map(function (c) { var r = !!v[2](c[0], c[1]); return '<li class="' + (r ? 'si' : '') + '"><span>' + (c.length > 1 ? 'p = ' + 'FV'[c[0]] + ' · q = ' + 'FV'[c[1]] : 'p = ' + 'FV'[c[0]]) + '</span><b>' + (r ? 'V · ocurre · 1' : 'F · no ocurre · 0') + '</b></li>'; }).join('') + '</ul>';
  }
  function cuboHTML() { var s = ''; for (var i = 0; i < 8; i++) s += '<li class="si"><span>caso ' + (i + 1) + '</span><b>' + (i + 8).toString(2).slice(1) + '</b></li>'; return '<ul class="gl-casos gl-casos--8 op-si">' + s + '</ul>'; }
  function concepto(c, abierto) {
    var f = c.filas.map(function (r) { return '<tr><th scope="row">' + r[0] + '</th><td data-m="Filosofía">' + r[1] + '</td><td data-m="Estadística">' + r[2] + '</td><td data-m="Cibernética">' + r[3] + '</td></tr>'; }).join('');
    var an = c.vistas || c.cubo;
    return '<details class="gl-c" id="gl-' + c.id + '" data-gl="' + c.id + '" name="glosario"' + (abierto ? ' open' : '') + '><summary>' + c.t + '</summary><div class="gl-cu"><p>' + c.def + '</p>' +
      '<table class="gl-t"><thead><tr><th scope="col"></th><th scope="col">Filosofía</th><th scope="col">Estadística</th><th scope="col">Cibernética</th></tr></thead><tbody>' + f + '</tbody></table>' +
      '<p class="gl-ej"><b>Ejemplo.</b> ' + c.ej + '</p>' +
      (c.vistas && c.vistas.length > 1 ? '<div class="gl-ops" role="group" aria-label="Elige qué ver">' + c.vistas.map(function (v, i) { return '<button type="button" class="op-' + v[0] + '" data-gl-v="' + i + '" aria-pressed="' + (!i) + '">' + v[1] + '</button>'; }).join('') + '</div>' : '') +
      (an ? '<div class="gl-3d" hidden></div><div class="gl-lista" aria-live="polite">' + (c.cubo ? cuboHTML() : casosHTML(c.vistas[0])) + '</div><button type="button" class="gl-anima">Ver la animación en 3D</button>' : '') +
      '<p class="gl-dt"><b>Dónde se ve</b></p>' + donde(c) + '</div></details>';
  }

  /* ---------- animación: tablero de casos ---------- */
  var T = null, esc3 = null;
  function rotulo(txt, col, h) {
    var cv = document.createElement('canvas'), x = cv.getContext('2d'), f = '700 64px "Segoe UI",Roboto,Arial,sans-serif'; x.font = f; cv.width = Math.ceil(x.measureText(txt).width) + 24; cv.height = 88;
    x.font = f; x.textBaseline = 'middle'; x.textAlign = 'center'; x.lineWidth = 12; x.strokeStyle = '#fff'; x.lineJoin = 'round'; x.strokeText(txt, cv.width / 2, 46); x.fillStyle = col; x.fillText(txt, cv.width / 2, 46);
    var t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; var s = new T.Sprite(new T.SpriteMaterial({ map: t, depthTest: false })); s.scale.set(h * cv.width / cv.height, h, 1); s.renderOrder = 5; return s;
  }
  function apaga() { if (!esc3) return; cancelAnimationFrame(esc3.raf); esc3.ro.disconnect(); esc3.e.traverse(function (o) { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); esc3.r.dispose(); esc3.caja.innerHTML = ''; esc3.caja.hidden = true; esc3 = null; }
  function enciende(caja, c, i) {
    apaga(); caja.hidden = false;
    var r = new T.WebGLRenderer({ antialias: true, alpha: true }), e = new T.Scene(), cam = new T.PerspectiveCamera(36, 2, 0.1, 100), g = new T.Group(), L = [], v = c.cubo ? ['si'] : c.vistas[i], col = new T.Color(COL[v[0]]);
    r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); caja.appendChild(r.domElement); r.domElement.setAttribute('role', 'img'); r.domElement.setAttribute('aria-label', 'Animación en 3D. ' + (c.cubo ? 'Ocho cubos: los ocho casos.' : 'Una columna por caso; suben las que se cumplen.'));
    e.add(new T.HemisphereLight(0xffffff, 0xcbd5e1, 2.2)); var sol = new T.DirectionalLight(0xffffff, 2); sol.position.set(4, 8, 6); e.add(sol); e.add(g);
    var uno = !c.cubo && (v[3] || v[0] === 'not'), n = c.cubo ? 8 : uno ? 2 : 4;
    for (var k = 0; k < n; k++) {
      var a = uno ? 1 - k : 1 - (k >> 1), b = 1 - (k & 1), si = c.cubo ? true : !!v[2](a, b), m;
      if (c.cubo) { m = new T.Mesh(new T.BoxGeometry(0.9, 0.9, 0.9), new T.MeshStandardMaterial({ color: col, roughness: 0.45 })); m.position.set((k >> 2 & 1) * 1.5 - 0.75, (k >> 1 & 1) * 1.5 + 0.1, (k & 1) * 1.5 - 0.75); var t = rotulo((k + 8).toString(2).slice(1), COL.si, 0.55); t.position.copy(m.position).y += 0.75; g.add(t); L.push({ m: m, t: t, cubo: 1, d: k * 0.16 }); }
      else {
        var x = uno ? k * 2 - 1 : (k & 1) * 2 - 1, z = uno ? 0 : (k >> 1) * 2 - 1, H = si ? 1.6 : 0.16;
        m = new T.Mesh(new T.BoxGeometry(1.4, 1, 1.4), new T.MeshStandardMaterial({ color: si ? col : 0xCBD5E1, roughness: 0.5 })); m.position.set(x, 0, z);
        var et = rotulo(uno ? 'p = ' + 'FV'[a] : 'FV'[a] + ' , ' + 'FV'[b], si ? COL[v[0]] : '#475569', 0.6); g.add(et); L.push({ m: m, t: et, H: H, x: x, z: z, d: k * 0.2 });
      }
      g.add(m);
    }
    function mide() { var w = caja.clientWidth || 600, h = Math.min(360, Math.max(240, w * 0.5)); r.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    var ro = new ResizeObserver(mide); ro.observe(caja); cam.position.set(0, 4.4, 7.2); cam.lookAt(0, 0.6, 0); mide();
    var t0 = performance.now(), yo = esc3 = { r: r, e: e, ro: ro, caja: caja, raf: 0 };
    (function cuadro(ah) {
      if (esc3 !== yo) return; var s = RM ? 99 : ((ah || t0) - t0) / 1000;
      L.forEach(function (o) { var q = Math.max(0, Math.min(1, (s - o.d) / 0.7)); q = 1 - Math.pow(1 - q, 3); if (o.cubo) { var kk = Math.max(0.001, q); o.m.scale.setScalar(kk); o.t.visible = q > 0.9; } else { var h = 0.05 + (o.H - 0.05) * q; o.m.scale.y = h; o.m.position.y = h / 2; o.t.position.set(o.x, h + 0.42, o.z); } });
      g.rotation.y = RM ? -0.4 : -0.4 + Math.sin(s * 0.45) * 0.3; r.render(e, cam); if (!RM) yo.raf = requestAnimationFrame(cuadro);
    })();
  }
  function anima(det) {
    var c = DATOS.filter(function (x) { return x.id === det.dataset.gl; })[0], caja = det.querySelector('.gl-3d'), bt = det.querySelector('.gl-anima'), p = det.querySelector('[data-gl-v][aria-pressed="true"]');
    bt.disabled = true; bt.textContent = 'Preparando…';
    (T ? Promise.resolve(T) : window.C3D ? C3D.carga() : import(URL3)).then(function (m) { T = m; enciende(caja, c, p ? +p.dataset.glV : 0); bt.textContent = 'Repetir la animación'; }).catch(function () { apaga(); bt.textContent = 'No se pudo abrir el 3D: usa la tabla de casos'; }).then(function () { bt.disabled = false; });
  }

  /* ---------- modal ---------- */
  var mios = FORM.indexOf(cod) >= 0 ? DATOS : DATOS.filter(function (c) { return c.en.indexOf(cod) >= 0; });
  function monta() {
    var m = document.createElement('div'); m.className = 'modal fade'; m.id = 'glosario'; m.tabIndex = -1; m.setAttribute('aria-labelledby', 'glosario-t'); m.setAttribute('aria-hidden', 'true'); m.setAttribute('data-c3d', 'no');
    m.innerHTML = '<div class="modal-dialog modal-xl modal-dialog-scrollable modal-fullscreen-md-down"><div class="modal-content"><div class="modal-header"><h2 class="modal-title" id="glosario-t">Glosario: un concepto, tres materias</h2><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button></div><div class="modal-body gl">' + mios.map(function (c, i) { return concepto(c, !i); }).join('') + '</div></div></div>';
    document.body.appendChild(m);
    function boton() {
      if (document.getElementById('gl-abrir')) return;
      var z = document.querySelector('.fml-barra') || document.querySelector('#sec-nav > .contenedor') || document.getElementById('sec-nav'); if (!z) return;
      var b = document.createElement('button'); b.type = 'button'; b.id = 'gl-abrir'; b.className = z.classList.contains('fml-barra') ? '' : 'sec-nav__btn'; b.setAttribute('data-bs-toggle', 'modal'); b.setAttribute('data-bs-target', '#glosario'); b.setAttribute('aria-haspopup', 'dialog');
      b.innerHTML = '<i class="bi bi-journal-bookmark" aria-hidden="true"></i> Glosario'; z.appendChild(b);
    }
    boton(); var nav = document.getElementById('sec-nav'); if (nav && window.MutationObserver) new MutationObserver(boton).observe(nav, { childList: true, subtree: true });
    m.addEventListener('click', function (e) {
      var v = e.target.closest('[data-gl-v]'), a = e.target.closest('.gl-anima'), d = e.target.closest('.gl-c'); if (!d) return;
      if (v) { [].forEach.call(d.querySelectorAll('[data-gl-v]'), function (b) { b.setAttribute('aria-pressed', b === v); }); var c = DATOS.filter(function (x) { return x.id === d.dataset.gl; })[0]; d.querySelector('.gl-lista').innerHTML = casosHTML(c.vistas[+v.dataset.glV]); if (esc3) anima(d); }
      if (a) anima(d);
    });
    m.addEventListener('toggle', function (e) { if (esc3 && !e.target.contains(esc3.caja) === false && !e.target.open) { var b = e.target.querySelector('.gl-anima'); apaga(); b.textContent = 'Ver la animación en 3D'; } }, true);
    m.addEventListener('hidden.bs.modal', function () { apaga(); [].forEach.call(m.querySelectorAll('.gl-anima'), function (b) { b.textContent = 'Ver la animación en 3D'; }); });
    /* botones de la temática que abren un concepto concreto */
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-gl-abre]'); if (!b) return; var d = document.getElementById('gl-' + b.dataset.glAbre); if (d) d.open = true; bootstrap.Modal.getOrCreateInstance(m).show(); });
    /* enlaces: la ruta de cada página sale del catálogo del sitio */
    fetch(base + 'data/catalogo.json').then(function (r) { return r.json(); }).then(function (j) {
      var R = {}; (j.asignaturas || []).forEach(function (a) { (a.unidades || []).forEach(function (u) { (u.temas || []).forEach(function (t) { R[t.codigo || t.id] = [t.pagina || t.archivo || t.ruta, t.titulo]; }); }); });
      [].forEach.call(m.querySelectorAll('[data-gl-ir]'), function (a) { var p = R[a.dataset.glIr]; if (p && p[0]) { a.href = base + p[0]; a.title = p[1]; } });
    }).catch(function () { /* sin catálogo quedan los números */ });
  }

  /* ---------- callout «torta y refresco» ---------- */
  var LARGO = 15;
  function pareja(caja) {
    var cib = caja.dataset.pareja === 'cib', n = ['torta', 'refresco'], id = 'pj-' + caja.dataset.pareja;
    caja.className = 'pareja callout';
    caja.innerHTML = '<p class="pareja__t">El mismo ejemplo con «y» y con «o»</p><div class="pareja__in">' + n.map(function (x, i) { return '<label for="' + id + i + '">' + (i ? 'Segundo' : 'Primer') + ' nombre<input id="' + id + i + '" data-pj="' + i + '" value="' + x + '" maxlength="' + LARGO + '" autocomplete="off" spellcheck="false"></label>'; }).join('') + '</div>' +
      '<p class="pareja__l op-and"><span data-pjn="0"></span> <b>y</b> <span data-pjn="1"></span>: ' + (cib ? 'la compuerta <b>AND</b> da 1 solo si tienes las dos cosas.' : 'solo cuentan los casos con las dos cosas: <b>intersección ∩</b>.') + '</p>' +
      '<p class="pareja__l op-or"><span data-pjn="0"></span> <b>o</b> <span data-pjn="1"></span>: ' + (cib ? 'la compuerta <b>OR</b> da 1 si tienes al menos una; también con las dos.' : 'cuentan los casos con al menos una de las dos, o con ambas: <b>unión ∪</b>.') + '</p>';
    function pinta() { [].forEach.call(caja.querySelectorAll('[data-pjn]'), function (s) { s.textContent = n[+s.dataset.pjn]; }); }
    caja.addEventListener('input', function (e) {
      var i = e.target.dataset.pj; if (i === undefined || e.isComposing) return;
      var lim = e.target.value.replace(/[^\p{L}\p{M} ]/gu, '').replace(/ {2,}/g, ' ').replace(/^ /, '').slice(0, LARGO); if (lim !== e.target.value) e.target.value = lim;
      n[i] = lim.trim() || ['torta', 'refresco'][i]; pinta();
    });
    caja.addEventListener('focusout', function (e) { var i = e.target.dataset.pj; if (i !== undefined) e.target.value = n[i]; });
    pinta();
  }
  function inicia() { [].forEach.call(document.querySelectorAll('[data-pareja]'), pareja); if (mios.length) monta(); }
  if (document.readyState === 'complete') inicia(); else window.addEventListener('load', inicia);
})();
