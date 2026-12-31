/* TSF2-U2-T02 · 2.2 Democracia y gobernanza (verificación 127)
   HERO: Bobbio · Banco Mundial · Porto Alegre
   Fuentes comprobadas (sin inventar), leídas el 2026-12-31: programa 2024 de Temas Selectos de Filosofía II (unidad 2:
   aprendizaje 2 y temática «Democracia y gobernanza»); Wikipedia en inglés «Norberto Bobbio» (1909-2004; Il futuro della
   democrazia, 1984, en inglés «A Defense of the Rules of the Game»; democracia procedimental: un conjunto de reglas que
   establecen quién está autorizado a tomar las decisiones colectivas y con qué procedimientos); Wikipedia en inglés
   «Governance» (sistema de procesos, funciones, estructuras, reglas, leyes y normas; gobierno frente a gobernanza: el
   gobierno es el órgano formal, la gobernanza abarca procesos de gobierno, mercado o redes; «buena gobernanza», término
   indeterminado) y «Worldwide Governance Indicators» (Banco Mundial; Kaufmann, Kraay y Mastruzzi; datos desde 1996;
   seis dimensiones; más de 200 países); Wikipedia en inglés «Participatory budgeting» (personas comunes deciden cómo usar
   parte de un presupuesto; Porto Alegre, 1989, Partido de los Trabajadores; asambleas, delegados y voto; más de 11,500
   procesos en 2024; Ciudad de México con voto por internet anunciado por el IECM en 2020).
   Las traducciones son de esta página; los puntajes del laboratorio son inventados para practicar y así se dice. No se
   repite la democracia deliberativa de Filosofía I 2.4 (Habermas, Fraser, Mouffe) ni el poder de Dahl (Filosofía I 1.6).
   Conserva saltos de línea LF. */
(function () {
  'use strict';
  var T = FIL.svgTexto;
  var RMQ = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function esc1(t) { return String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }
  function parte(t, n) {
    var ls = [], l = '';
    String(t).split(' ').forEach(function (p) { var c = l ? l + ' ' + p : p; if (l && c.length > n) { ls.push(l); l = p; } else l = c; });
    if (l) ls.push(l);
    return ls;
  }

  /* ======================================================================
     Figura: el hexágono de la gobernanza con las seis dimensiones del Banco Mundial. El laboratorio da un puntaje de
     0 a 100 a cada dimensión de un municipio imaginario; el polígono muestra el perfil. Los puntajes no son datos.
     ====================================================================== */
  var DIM = [
    { id: 'voz', nombre: 'Voz y rendición de cuentas', corto: 'Voz', k: '#1D4ED8' },
    { id: 'est', nombre: 'Estabilidad política y ausencia de violencia', corto: 'Estabilidad', k: '#047857' },
    { id: 'efe', nombre: 'Efectividad del gobierno', corto: 'Efectividad', k: '#B45309' },
    { id: 'reg', nombre: 'Calidad regulatoria', corto: 'Regulación', k: '#7C3AED' },
    { id: 'ley', nombre: 'Estado de derecho', corto: 'Estado de derecho', k: '#B91C1C' },
    { id: 'cor', nombre: 'Control de la corrupción', corto: 'Corrupción', k: '#0E7490' }
  ];
  var LAB = { v: { voz: 70, est: 55, efe: 60, reg: 50, ley: 40, cor: 30 }, sel: 'cor' };
  function promedio() { var s = 0; DIM.forEach(function (d) { s += LAB.v[d.id]; }); return Math.round(s / DIM.length); }
  function masBaja() { return DIM.slice().sort(function (a, b) { return LAB.v[a.id] - LAB.v[b.id]; })[0]; }
  function svgHex(api) {
    var m = !!(api && api.movil), W = m ? 400 : 720, s = '', S = DIM.filter(function (d) { return d.id === LAB.sel; })[0] || DIM[5];
    s += T(W / 2, 30, 'El hexágono de la gobernanza', { s: 18, c: '#334155' });
    s += T(W / 2, 52, 'Municipio imaginario · promedio ' + promedio() + ' de 100', { s: m ? 13 : 14, w: 700, c: '#64748B' });
    var cx = W / 2, cy = m ? 214 : 240, R = m ? 100 : 130;
    function pt(i, r) { var a = -Math.PI / 2 + i * Math.PI / 3; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
    [25, 50, 75, 100].forEach(function (q) {
      s += '<polygon points="' + DIM.map(function (d, i) { return pt(i, R * q / 100).map(function (x) { return x.toFixed(1); }).join(','); }).join(' ') + '" fill="none" stroke="#CBD5E1" stroke-width="1"/>';
    });
    DIM.forEach(function (d, i) { var p = pt(i, R); s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) + '" stroke="#E2E8F0" stroke-width="1"/>'; });
    s += '<polygon points="' + DIM.map(function (d, i) { return pt(i, R * LAB.v[d.id] / 100).map(function (x) { return x.toFixed(1); }).join(','); }).join(' ') + '" fill="#DBEAFE" fill-opacity="0.7" stroke="#1D4ED8" stroke-width="2.5"/>';
    DIM.forEach(function (d, i) {
      var p = pt(i, R * LAB.v[d.id] / 100), q = pt(i, R + (m ? 18 : 28)), act = d === S;
      var anc = Math.abs(q[0] - cx) < 5 ? 'middle' : (q[0] > cx ? 'start' : 'end');
      s += '<g data-id="' + d.id + '" style="cursor:pointer"><circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (act ? 8 : 6) + '" fill="' + d.k + '" stroke="#FFFFFF" stroke-width="2"/>';
      var lt = m ? parte(d.corto + ' ' + LAB.v[d.id], 11) : [d.corto + ' ' + LAB.v[d.id]], y0 = q[1] + 5 - (i === 0 ? (lt.length - 1) * 16 : i === 3 ? 0 : (lt.length - 1) * 8);
      lt.forEach(function (l, j) { s += T(q[0].toFixed(1), (y0 + j * 16).toFixed(1), l, { s: m ? 12 : 13, w: act ? 800 : 700, c: d.k, a: anc }); });
      s += '</g>';
    });
    var B = masBaja(), yI = cy + R + (m ? 58 : 46), txt = S.nombre + ': ' + LAB.v[S.id] + ' de 100. La dimensión más baja es ' + B.nombre.toLowerCase() + '.';
    var li = parte(txt, m ? 42 : 76), hI = 24 + li.length * 21;
    s += '<rect x="20" y="' + yI + '" width="' + (W - 40) + '" height="' + hI + '" rx="10" fill="#FFFFFF" stroke="' + S.k + '" stroke-width="2.5"/>';
    li.forEach(function (l, j) { s += T(W / 2, yI + 24 + j * 21, l, { s: m ? 13 : 14, w: 700, c: S.k }); });
    var H = yI + hI + 14;
    var al = 'Hexágono con seis dimensiones: ' + DIM.map(function (d) { return d.nombre + ' ' + LAB.v[d.id]; }).join(', ') + '. ' + txt;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: seis columnas en hexágono; la altura es el puntaje */
  function escenaHex(esc, M, api) {
    var RGB = M.color.rgb, d = { c: {} };
    esc.agrega(M.cilindro(3.2, 3.2, 0.06, 6, { color: '#F8FAFC', arista: '#CBD5E1', pos: [0, -0.03, 0], selec: false, capa: -2 }));
    DIM.forEach(function (x, i) {
      var a = -Math.PI / 2 + i * Math.PI / 3, px = 2.2 * Math.cos(a), pz = 2.2 * Math.sin(a);
      var o = M.cilindro(0.38, 0.38, 1, 18, { id: x.id, color: '#FFFFFF', arista: x.k, pos: [px, 0.5, pz] });
      esc.agrega(o); d.c[x.id] = o;
      x.et = M.etiqueta([px * 1.35, 0.2, pz * 1.35], x.corto, { selec: false, etqColor: RGB(x.k), etqTexto: x.k });
      esc.agrega(x.et);
    });
    d.pon = function (anima) {
      DIM.forEach(function (x) {
        var o = d.c[x.id], h = Math.max(0.05, LAB.v[x.id] / 25), obj = { pos: [o.pos[0], h / 2, o.pos[2]], esc: [1, h, 1] };
        if (anima && !RMQ && esc.anima) esc.anima(o, obj, 300); else { o.pos = obj.pos; o.esc = obj.esc; }
      });
    };
    d.pon(false);
    esc.datos = d;
  }
  function fijaH(anima) {
    var api = FIL.figs && FIL.figs.hexagono; if (!api) return;
    if (api.redibuja2d) api.redibuja2d();
    if (api.esc && api.esc.datos) { api.esc.datos.pon(anima); api.esc.pide(); }
  }
  function selH(id, api) { if (DIM.some(function (d) { return d.id === id; })) { LAB.sel = id; if (api && api.redibuja2d) api.redibuja2d(); } }
  function modoH(m, api) { if (m === '3d' && api.esc && api.esc.datos) api.esc.datos.pon(false); }
  function labHex(el) {
    el.innerHTML = '<div class="fil-pi"><p class="mb-2"><b>Da un puntaje de 0 a 100 a cada dimensión de un municipio imaginario.</b> Los valores iniciales no son datos reales.</p>' +
      DIM.map(function (d) { return '<label class="d-block mt-1" for="hx-' + d.id + '">' + d.nombre + ': <output id="hx-o-' + d.id + '">' + LAB.v[d.id] + '</output></label><input type="range" class="form-range" id="hx-' + d.id + '" min="0" max="100" step="5" value="' + LAB.v[d.id] + '">'; }).join('') +
      '<div class="fil-pi__fb" id="hx-fb" aria-live="polite"></div></div>';
    var fb = el.querySelector('#hx-fb');
    function pinta() {
      DIM.forEach(function (d) { LAB.v[d.id] = +el.querySelector('#hx-' + d.id).value; el.querySelector('#hx-o-' + d.id).textContent = LAB.v[d.id]; });
      var B = masBaja();
      fb.innerHTML = '<b>Promedio:</b> ' + promedio() + ' de 100. <b>Lo más urgente:</b> ' + B.nombre.toLowerCase() + ' (' + LAB.v[B.id] + '). Un hexágono parejo indica que ninguna dimensión se descuida.';
      fijaH(true);
    }
    el.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', pinta); });
    FIL.labs = FIL.labs || {};
    FIL.labs.hexagono = { estado: LAB, promedio: promedio, masBaja: masBaja, pon: function (o) { Object.keys(o).forEach(function (k) { el.querySelector('#hx-' + k).value = o[k]; }); pinta(); } };
    pinta();
  }

  var DOG = [
    { id: 'dem', nombre: 'Democracia (reglas de Bobbio)', color: '#1D4ED8' },
    { id: 'gob', nombre: 'Gobernanza', color: '#047857' }
  ];

  FIL.pagina({
    area: 'FIL', color: '#1D4ED8',
    hero: { pregunta: '¿Basta con votar para vivir en democracia?', deco: ['δῆμος', '✦', 'κράτος', '◇', '1984', '∴', '1989', '☼'] },
    secciones: [
      {
        id: 'pregunta', nav: '1. La pregunta', apr: 2, titulo: 'Democracia y gobernanza: dos preguntas', color: '#1D4ED8',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: tu alcaldía', h: ['Piensa en tu alcaldía o municipio. ¿Elegiste (o elegirás) a quien gobierna? ¿Funcionan bien los servicios?', 'Escribe si crees que son la misma pregunta o dos distintas.'] },
          { t: 'p', h: 'La segunda temática de la unidad es «Democracia y gobernanza». La democracia responde quién decide y cómo; la gobernanza, qué tan bien se gobierna y con quién. Se relaciona con el segundo aprendizaje:' },
          { t: 'cita', txt: '2. Practica los valores de la democracia para una participación crítica y responsable en su contexto local, regional y global a través de la reflexión, el análisis y la discusión de proyectos de carácter político, comunitario y de expresión de la ciudadanía presentes en su vida cotidiana.', autor: 'Programa de Temas Selectos de Filosofía II (2024)', obra: 'Unidad 2. Repercusiones de la filosofía política en el mundo actual', ref: 'aprendizaje 2', nota: 'Aquí se habla de la participación en lo local.' },
          { t: 'nota', k: 'dato', h: '<b>Lo que ya viste.</b> En Filosofía I (2.4) estudiaste la democracia deliberativa con Habermas, Fraser y Mouffe. Aquí se suman las reglas del juego y la gobernanza.' }
        ]
      },
      {
        id: 'bobbio', nav: '2. Bobbio', apr: 2, titulo: 'Bobbio: la democracia como reglas del juego', color: '#1D4ED8',
        bloques: [
          { t: 'p', h: 'El filósofo italiano Norberto Bobbio (1909-2004) publicó <i>El futuro de la democracia</i> en 1984; en inglés se subtituló «Una defensa de las reglas del juego». Según la Wikipedia en inglés, Bobbio defendió una concepción <b>procedimental</b> de la democracia:' },
          { t: 'cita', txt: '[…] un conjunto de reglas (primarias o fundamentales) que establecen quién está autorizado a tomar las decisiones colectivas […]', autor: 'Norberto Bobbio', obra: 'El futuro de la democracia', ref: '1984, citado en la Wikipedia en inglés', nota: 'La cita sigue: y con qué procedimientos. Traducción de esta página.' },
          { t: 'p', h: 'Para esta concepción, lo que distingue a una democracia no es que tome buenas decisiones, sino <b>cómo</b> se toman: quién puede decidir y con qué reglas. Por eso votar es necesario, pero las reglas también protegen a quienes pierden la votación.' }
        ]
      },
      {
        id: 'gobernanza', nav: '3. Gobernanza', apr: 2, titulo: 'La gobernanza: gobernar con otros', color: '#047857',
        bloques: [
          { t: 'p', h: 'Según la Wikipedia en inglés, la gobernanza es el sistema de procesos, funciones, estructuras, reglas, leyes y normas con que se gobierna. El <b>gobierno</b> es el órgano formal que toma decisiones obligatorias; la <b>gobernanza</b> es más amplia: incluye procesos en los que también intervienen el mercado y las redes de la sociedad.' },
          { t: 'p', h: 'La «buena gobernanza» es, según la misma fuente, un término indeterminado. El Banco Mundial la mide desde 1996 en más de 200 países con seis dimensiones (los indicadores de Kaufmann, Kraay y Mastruzzi):' },
          { t: 'tarjetas', cols: 3, items: DIM.map(function (d) { return { ico: '◆', tit: d.nombre, tag: 'Banco Mundial', color: d.k, h: '' }; }) }
        ]
      },
      {
        id: 'local', nav: '4. Lo local', apr: 2, titulo: 'Presupuesto participativo: decidir el gasto', color: '#B45309',
        bloques: [
          { t: 'p', h: 'En el presupuesto participativo, personas comunes deciden cómo se usa una parte del presupuesto público. Según la Wikipedia en inglés, el primer proceso completo fue en Porto Alegre (Brasil) en 1989, impulsado por el Partido de los Trabajadores.' },
          { t: 'linea', items: [
            { a: 'Paso 1', tit: 'Asambleas', color: '#B45309', h: 'Los vecinos proponen y discuten proyectos.', tag: 'Wikipedia' },
            { a: 'Paso 2', tit: 'Comité', color: '#1D4ED8', h: 'Representantes de cada zona afinan las propuestas con funcionarios.', tag: 'Wikipedia' },
            { a: 'Paso 3', tit: 'Votación', color: '#047857', h: 'Una lista corta se somete a voto público; se realizan los ganadores.', tag: 'Wikipedia' }
          ] },
          { t: 'p', h: 'En 2024 había más de 11,500 procesos en el mundo. La fuente menciona a la Ciudad de México entre las ciudades que usan voto por internet: en 2020, el Instituto Electoral de la Ciudad de México anunció un sistema electrónico para su consulta de presupuesto participativo.' },
          { t: 'nota', k: 'tip', h: '<b>Une las dos ideas.</b> El presupuesto participativo es democrático (reglas sobre quién decide) y es gobernanza (gobierno y vecinos deciden juntos).' }
        ]
      },
      {
        id: 'figura', nav: '5. Figura y laboratorio', apr: 2, titulo: 'El hexágono de la gobernanza', color: '#047857',
        bloques: [
          { t: 'p', h: 'Mueve los deslizadores para dar puntajes a un municipio imaginario y mira su perfil. Elige un punto para leer la dimensión. Con <b>2D | 3D</b>, cada dimensión es una columna. Los puntajes son para practicar, no son datos del Banco Mundial.' },
          { t: 'fig', cfg: { id: 'hexagono', titulo: 'El hexágono de la gobernanza', desc: 'Polígono con las seis dimensiones de gobernanza del Banco Mundial, con puntajes de práctica.',
            items: DIM.map(function (d) { return { id: d.id, nombre: d.nombre, color: d.k, info: '<p><b>' + d.nombre + '.</b> Dimensión del Banco Mundial.</p>' }; }),
            svg: svgHex, escena: escenaHex, alSeleccionar: selH, alCambiarModo: modoH, inicial: 'cor',
            ayuda: 'Elige un punto o mueve los deslizadores del laboratorio.',
            vista: { yaw: 0.3, pitch: 0.55, dist: 9, objetivo: [0, 1.2, 0], distMovil: 11, pitchMovil: 0.6, objetivoMovil: [0, 1.2, 0], autoGiro: 0, aspecto: 0.55, aspectoTableta: 0.65, aspectoMovil: 0.95 },
            pie: 'Dimensiones: Wikipedia en inglés, «Worldwide Governance Indicators». Los puntajes son inventados para practicar.' } },
          { t: 'lab', tit: 'Laboratorio: el perfil de un municipio', h: 'Mueve los deslizadores.', init: labHex },
          { t: 'clasifica', tit: 'Laboratorio: ¿democracia o gobernanza?', h: 'Clasifica cada pregunta según lo que examina.', cats: DOG, items: [
            { txt: '¿Quién está autorizado a tomar la decisión?', cat: 'dem', por: 'Regla de Bobbio.' },
            { txt: '¿Con qué procedimiento se vota?', cat: 'dem', por: 'Procedimiento.' },
            { txt: '¿Los servicios públicos funcionan bien?', cat: 'gob', por: 'Efectividad del gobierno.' },
            { txt: '¿Se controla la corrupción?', cat: 'gob', por: 'Dimensión del Banco Mundial.' },
            { txt: '¿Participan los vecinos y el mercado en la solución?', cat: 'gob', por: 'La gobernanza incluye redes y mercado.' },
            { txt: '¿Las reglas protegen a quien pierde la votación?', cat: 'dem', por: 'Reglas del juego.' }
          ] }
        ]
      },
      {
        id: 'aplica', nav: '6. Aplica', apr: 2, titulo: 'Un presupuesto participativo en tu plantel', color: '#7C3AED',
        bloques: [
          { t: 'intenta', tit: 'Actividad final: simula un presupuesto participativo', h: ['Imaginen que su grupo tiene una cantidad para mejorar el salón. Sigan los tres pasos: asamblea, comité y votación.', 'Antes de votar, escriban las reglas: quién vota, cuántas opciones, cómo se cuenta. Al final, evalúen la transparencia del proceso.'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Bobbio', q: 'Para Bobbio, la democracia se define sobre todo por…', ops: ['reglas que dicen quién decide y con qué procedimientos', 'tomar siempre buenas decisiones', 'tener un líder fuerte', 'no tener leyes'], ok: 0,
          porOps: ['Exacto: concepción procedimental.', 'No: lo central es cómo se decide.', 'No.', 'Al contrario.'],
          pasos: [['Bobbio:', 'un conjunto de reglas.']] },
        { t: 'opcion', tema: 'Gobernanza', q: '¿En qué se distingue la gobernanza del gobierno?', ops: ['Incluye procesos con mercado y redes, no solo el Estado', 'Es lo mismo', 'Solo existe en empresas', 'Es la oposición'], ok: 0,
          porOps: ['Exacto.', 'No.', 'No.', 'No.'],
          pasos: [['Fuente:', 'Wikipedia en inglés, «Governance».']] },
        { t: 'vf', tema: 'Fuentes', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'El primer presupuesto participativo completo fue en Porto Alegre en 1989.', v: true, por: 'Según la fuente.' },
          { txt: 'El Banco Mundial mide la gobernanza con seis dimensiones.', v: true, por: 'Desde 1996.' },
          { txt: 'Los puntajes del laboratorio son datos oficiales.', v: false, por: 'Son inventados para practicar.' },
          { txt: 'Bobbio publicó El futuro de la democracia en 1984.', v: true, por: 'Con el subtítulo inglés «A Defense of the Rules of the Game».' }
        ], pasos: [['Recuerda:', '1989; seis; práctica; 1984.']] },
        { t: 'relaciona', tema: 'Conceptos', q: 'Relaciona cada nombre con su idea.', pares: [['Bobbio', 'Reglas del juego'], ['Banco Mundial', 'Seis dimensiones'], ['Porto Alegre', 'Presupuesto participativo'], ['Gobernanza', 'Gobierno, mercado y redes']],
          pasos: [['Fuentes:', 'Wikipedia en inglés.']] },
        { t: 'ordena', tema: 'Presupuesto', q: 'Ordena del 1 al 3 los pasos del presupuesto participativo.', mostrar: ['Votación pública', 'Asambleas vecinales', 'Comité de representantes'], orden: [3, 1, 2],
          pasos: [['Pasos:', 'asambleas → comité → votación.']] },
        { t: 'completa', tema: 'Conceptos', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Bobbio defendió una democracia ______: importa cómo se decide.', r: ['procedimental'] },
          { l: 'Una dimensión del Banco Mundial es el control de la ______.', r: ['corrupcion', 'corrupción'] },
          { l: 'En el presupuesto ______, los vecinos deciden parte del gasto.', r: ['participativo'] }
        ], pasos: [['Fuentes:', 'Wikipedia en inglés.']] },
        { t: 'abierta', tema: 'Argumenta', q: '¿Puede haber democracia con mala gobernanza? Argumenta con Bobbio y el Banco Mundial.', criterios: ['Expliqué la democracia como reglas.', 'Expliqué la gobernanza con sus dimensiones.', 'Di un ejemplo.', 'Propuse una mejora.'],
          por: 'Respuesta modelo: «Sí. Un municipio puede elegir a sus autoridades con reglas limpias, como pide Bobbio, y aun así tener servicios malos y mucha corrupción, que son dimensiones del Banco Mundial. Votar no basta: hace falta rendición de cuentas y participación, como el presupuesto participativo.»' }
      ]
    },
    glosario: [
      ['Democracia procedimental', 'Para Bobbio, reglas que establecen quién decide y con qué procedimientos.', 'Wikipedia en inglés, «Norberto Bobbio»'],
      ['Reglas del juego', 'Expresión del subtítulo inglés de El futuro de la democracia (1984).', 'Wikipedia en inglés, «Norberto Bobbio»'],
      ['Decisión colectiva', 'Decisión que obliga a todo un grupo.', 'Esta página, a partir de Bobbio'],
      ['Gobierno', 'Órgano formal que toma decisiones obligatorias para un país.', 'Wikipedia en inglés, «Governance»'],
      ['Gobernanza', 'Sistema de procesos, reglas y normas con que se gobierna, también con mercado y redes.', 'Wikipedia en inglés, «Governance»'],
      ['Buena gobernanza', 'Término indeterminado sobre cómo deberían manejarse los asuntos públicos.', 'Wikipedia en inglés, «Governance»'],
      ['Rendición de cuentas', 'Parte de la dimensión «voz y rendición de cuentas» del Banco Mundial.', 'Wikipedia en inglés, WGI'],
      ['Estado de derecho', 'Dimensión de la gobernanza del Banco Mundial.', 'Wikipedia en inglés, WGI'],
      ['Control de la corrupción', 'Dimensión de la gobernanza del Banco Mundial.', 'Wikipedia en inglés, WGI'],
      ['Indicadores de gobernanza', 'Seis dimensiones del Banco Mundial, con datos desde 1996.', 'Wikipedia en inglés, WGI'],
      ['Presupuesto participativo', 'Proceso en que personas comunes deciden parte del gasto público.', 'Wikipedia en inglés'],
      ['Asamblea vecinal', 'Reunión en la que los vecinos proponen y discuten proyectos.', 'Wikipedia en inglés, «Participatory budgeting»']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (julio de 2024). <i>Programas de Estudio 2024</i>, primera edición: Temas Selectos de Filosofía II, unidad 2 (aprendizajes y temática).',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Norberto_Bobbio" target="_blank" rel="noopener">«Norberto Bobbio»</a>.',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Governance" target="_blank" rel="noopener">«Governance»</a> y <a href="https://en.wikipedia.org/wiki/Worldwide_Governance_Indicators" target="_blank" rel="noopener">«Worldwide Governance Indicators»</a>.',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Participatory_budgeting" target="_blank" rel="noopener">«Participatory budgeting»</a>.'
    ]
  });
})();
