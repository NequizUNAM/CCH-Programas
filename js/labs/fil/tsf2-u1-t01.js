/* TSF2-U1-T01 · 1.1 Ciencia política y filosofía política (verificación 124)
   HERO: Easton · Strauss
   Fuentes comprobadas (sin inventar), leídas el 2026-12-31: programa 2024 de Temas Selectos de Filosofía II (unidad 1:
   propósito, aprendizaje 1 y temática «Diferencia entre Ciencia y Filosofía política»); Wikipedia en inglés «Political
   philosophy» (definición, normativa frente a empírica, conceptos básicos: Estado, gobierno, poder, legitimidad,
   obligación política, justicia, igualdad y libertad); Wikipedia en español «Filosofía política» (definición; la ciencia
   política estudia cómo fueron, son y serán los fenómenos y la filosofía política cómo deberían ser); Wikipedia en inglés
   «Political science» (prefiere la evidencia empírica a los juicios éticos; métodos; subcampos; revolución conductista de
   los años cincuenta); Wikipedia en inglés «David Easton» («authoritative allocation of value», esquema de entrada,
   conversión, salida, retroalimentación y entorno; obras de 1953 y 1965; giro pospositivista como presidente de la APSA,
   1968-1969); Wikipedia en inglés «Leo Strauss» (la distinción entre hechos y valores le parecía dudosa; un politólogo que
   mira sin valores se engaña a sí mismo; What Is Political Philosophy?, 1959).
   Las traducciones del inglés son de esta página. No se repite lo de Filosofía I 1.6 (Aristóteles, Rousseau, Weber,
   Arendt, Foucault, Echeverría, Villoro). Conserva saltos de línea LF. */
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
     Figura: el esquema de Easton (entrada, conversión, salida, retroalimentación, entorno) mirado con dos lentes.
     Con la lente de la ciencia política cada parte se describe; con la de la filosofía política se pregunta qué debería ser.
     Las preguntas y descripciones son explicación de esta página; los conceptos (legitimidad, justicia, igualdad,
     libertad, obligación política) vienen de la Wikipedia en inglés.
     ====================================================================== */
  var CAJ = [
    { id: 'ent', nombre: 'Entrada', k: '#1D4ED8',
      cien: 'Lo que llega de la sociedad al sistema político: peticiones, votos, protestas. Se mide con encuestas y datos.',
      filo: '¿Tienen todas las voces la misma oportunidad de llegar? Es una pregunta de igualdad.' },
    { id: 'con', nombre: 'Conversión', k: '#7C3AED',
      cien: 'Cómo las instituciones procesan lo que llega: congresos, gobiernos, tribunales.',
      filo: '¿Con qué derecho deciden quienes deciden? Es una pregunta de legitimidad.' },
    { id: 'sal', nombre: 'Salida', k: '#047857',
      cien: 'Las decisiones y políticas que resultan: leyes, presupuestos, programas.',
      filo: '¿Es justa la decisión? ¿Estamos obligados a obedecerla? Justicia y obligación política.' },
    { id: 'ret', nombre: 'Retroalimentación', k: '#B45309',
      cien: 'Los efectos de las decisiones vuelven a la sociedad y cambian lo que llega después.',
      filo: '¿Respetan los efectos la libertad de las personas? Es una pregunta de libertad.' },
    { id: 'amb', nombre: 'Entorno', k: '#64748B',
      cien: 'Todo lo que rodea al sistema: economía, cultura, otros países.',
      filo: '¿Qué orden político sería el mejor en este entorno? Es la pregunta clásica de la filosofía política.' }
  ];
  var LAB = { lente: 'cien', sel: 'con' };
  function svgEaston(api) {
    var m = !!(api && api.movil), W = m ? 400 : 720, s = '', S = CAJ.filter(function (c) { return c.id === LAB.sel; })[0] || CAJ[1];
    var fi = LAB.lente === 'filo', lk = fi ? '#7C3AED' : '#1D4ED8';
    s += T(W / 2, 30, 'El sistema político de Easton', { s: 18, c: '#334155' });
    s += T(W / 2, 54, fi ? 'Lente de la filosofía política: ¿cómo debería ser?' : 'Lente de la ciencia política: ¿cómo es?', { s: m ? 13 : 15, w: 800, c: lk });
    var x0 = 20, y0 = 70, w0 = W - 40, h0 = m ? 300 : 210;
    s += '<g data-id="amb" style="cursor:pointer"><rect x="' + x0 + '" y="' + y0 + '" width="' + w0 + '" height="' + h0 + '" rx="16" fill="#F1F5F9" stroke="#64748B" stroke-width="' + (S.id === 'amb' ? 3.5 : 1.5) + '" stroke-dasharray="7 5"/>' + T(x0 + 14, y0 + 22, 'Entorno', { s: 13, w: 800, c: '#475569', a: 'start' }) + '</g>';
    var P;
    if (!m) P = { ent: [110, 130], con: [360, 130], sal: [610, 130], ret: [360, 230] };
    else P = { ent: [200, 120], con: [200, 196], sal: [200, 272], ret: [200, 334] };
    var bw = m ? 200 : 170, bh = m ? 44 : 52;
    function caja(c) {
      var p = P[c.id], act = c === S;
      return '<g data-id="' + c.id + '" style="cursor:pointer"><rect x="' + (p[0] - bw / 2) + '" y="' + (p[1] - bh / 2) + '" width="' + bw + '" height="' + bh + '" rx="10" fill="#FFFFFF" stroke="' + c.k + '" stroke-width="' + (act ? 4 : 2) + '"/>' + T(p[0], p[1] + 5, c.nombre, { s: m ? 14 : 15, w: 800, c: c.k }) + '</g>';
    }
    function pu(x, y, dx, dy) { /* punta de flecha dibujada a mano (dx, dy: dirección unitaria) */
      var a = 10, b = 6;
      return '<polygon points="' + x + ',' + y + ' ' + (x - a * dx - b * dy) + ',' + (y - a * dy + b * dx) + ' ' + (x - a * dx + b * dy) + ',' + (y - a * dy - b * dx) + '" fill="#475569"/>';
    }
    function ln(pts) { return '<polyline points="' + pts.map(function (q) { return q.join(','); }).join(' ') + '" fill="none" stroke="#475569" stroke-width="2.5"/>'; }
    if (!m) {
      s += ln([[195, 130], [275, 130]]) + pu(275, 130, 1, 0) + ln([[445, 130], [525, 130]]) + pu(525, 130, 1, 0);
      s += ln([[610, 156], [610, 230], [445, 230]]) + pu(445, 230, -1, 0);
      s += ln([[275, 230], [110, 230], [110, 156]]) + pu(110, 156, 0, -1);
    } else {
      s += ln([[200, 142], [200, 174]]) + pu(200, 174, 0, 1) + ln([[200, 218], [200, 250]]) + pu(200, 250, 0, 1);
      s += ln([[300, 272], [330, 272], [330, 334], [300, 334]]) + pu(300, 334, -1, 0);
      s += ln([[100, 334], [70, 334], [70, 120], [100, 120]]) + pu(100, 120, 1, 0);
    }
    ['ent', 'con', 'sal', 'ret'].forEach(function (id) { s += caja(CAJ.filter(function (c) { return c.id === id; })[0]); });
    var yI = y0 + h0 + 16, txt = S.nombre + '. ' + (fi ? S.filo : S.cien), li = parte(txt, m ? 42 : 76), hI = 26 + li.length * 22;
    s += '<rect x="20" y="' + yI + '" width="' + (W - 40) + '" height="' + hI + '" rx="10" fill="#FFFFFF" stroke="' + lk + '" stroke-width="2.5"/>';
    li.forEach(function (l, j) { s += T(W / 2, yI + 26 + j * 22, l, { s: m ? 13 : 15, w: 700, c: fi ? '#5B21B6' : '#1E40AF' }); });
    var H = yI + hI + 14;
    var al = 'Esquema de Easton con la ' + (fi ? 'lente de la filosofía política' : 'lente de la ciencia política') + '. ' + txt;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: cuatro bloques en anillo sobre una losa (el entorno); la lente cambia la altura: la ciencia mide (bloques bajos y
     anchos), la filosofía pregunta (columnas altas) */
  function escenaEaston(esc, M, api) {
    var RGB = M.color.rgb, d = { b: {} }, P = { ent: [-2.6, 0], con: [0, -1.4], sal: [2.6, 0], ret: [0, 1.4] };
    esc.agrega(M.caja(8, 0.08, 5.2, { id: 'amb', color: '#F1F5F9', arista: '#64748B', pos: [0, -0.04, 0] }));
    ['ent', 'con', 'sal', 'ret'].forEach(function (id) {
      var c = CAJ.filter(function (x) { return x.id === id; })[0];
      var o = M.caja(1.4, 1, 1, { id: id, color: '#FFFFFF', arista: c.k, pos: [P[id][0], 0.4, P[id][1]], esc: [1, 0.8, 1] });
      esc.agrega(o); d.b[id] = o;
      esc.agrega(M.etiqueta([P[id][0], 2.2, P[id][1]], c.nombre, { selec: false, etqColor: RGB(c.k), etqTexto: c.k }));
    });
    esc.agrega(M.linea([[-1.9, 0.4, 0], [-0.7, 0.4, -1.1]], { color: '#475569', selec: false }));
    esc.agrega(M.linea([[0.7, 0.4, -1.1], [1.9, 0.4, 0]], { color: '#475569', selec: false }));
    esc.agrega(M.linea([[1.9, 0.4, 0.3], [0.7, 0.4, 1.3]], { color: '#475569', selec: false }));
    esc.agrega(M.linea([[-0.7, 0.4, 1.3], [-1.9, 0.4, 0.3]], { color: '#475569', selec: false }));
    d.pon = function (anima) {
      var fi = LAB.lente === 'filo';
      Object.keys(d.b).forEach(function (id) {
        var o = d.b[id], h = fi ? 1.8 : 0.8, obj = { pos: [o.pos[0], h / 2, o.pos[2]], esc: [fi ? 0.7 : 1, h, fi ? 0.7 : 1] };
        if (anima && !RMQ && esc.anima) esc.anima(o, obj, 320); else { o.pos = obj.pos; o.esc = obj.esc; }
      });
    };
    d.pon(false);
    esc.datos = d;
  }
  function fijaE(anima) {
    var api = FIL.figs && FIL.figs.easton; if (!api) return;
    if (api.redibuja2d) api.redibuja2d();
    if (api.esc && api.esc.datos) { api.esc.datos.pon(anima); api.esc.pide(); }
  }
  function selE(id, api) {
    if (CAJ.some(function (c) { return c.id === id; })) {
      LAB.sel = id; if (api && api.redibuja2d) api.redibuja2d();
      var fb = document.getElementById('es-fb'); if (fb) pintaFb(fb);
    }
  }
  function modoE(m, api) { if (m === '3d' && api.esc && api.esc.datos) api.esc.datos.pon(false); }
  function pintaFb(fb) {
    var S = CAJ.filter(function (c) { return c.id === LAB.sel; })[0];
    fb.innerHTML = '<b>' + S.nombre + '</b><br><b style="color:#1D4ED8">Ciencia política:</b> ' + S.cien + '<br><b style="color:#7C3AED">Filosofía política:</b> ' + S.filo;
  }
  function labEaston(el) {
    el.innerHTML = '<div class="fil-pi"><fieldset><legend class="fs-6"><b>Elige la lente:</b></legend>' +
      '<div class="form-check"><input class="form-check-input" type="radio" name="es-l" id="es-c" value="cien" checked><label class="form-check-label" for="es-c">Ciencia política: ¿cómo es?</label></div>' +
      '<div class="form-check"><input class="form-check-input" type="radio" name="es-l" id="es-f2" value="filo"><label class="form-check-label" for="es-f2">Filosofía política: ¿cómo debería ser?</label></div></fieldset>' +
      '<p class="small mb-1 mt-2">Elige una parte del esquema en la figura; aquí ves las dos miradas juntas.</p>' +
      '<div class="fil-pi__fb" id="es-fb" aria-live="polite"></div></div>';
    var fb = el.querySelector('#es-fb');
    function pinta() { LAB.lente = el.querySelector('input[name="es-l"]:checked').value; pintaFb(fb); fijaE(true); }
    el.querySelectorAll('input[name="es-l"]').forEach(function (i) { i.addEventListener('change', pinta); });
    FIL.labs = FIL.labs || {};
    FIL.labs.easton = { estado: LAB, pon: function (l) { el.querySelector('input[value="' + l + '"]').checked = true; pinta(); } };
    pinta();
  }

  var TIPO = [
    { id: 'des', nombre: 'Descriptiva (ciencia política)', color: '#1D4ED8' },
    { id: 'nor', nombre: 'Normativa (filosofía política)', color: '#7C3AED' }
  ];

  FIL.pagina({
    area: 'FIL', color: '#1D4ED8',
    hero: { pregunta: '¿Estudiar cómo es la política o pensar cómo debería ser?', deco: ['πόλις', '✦', '¿es?', '◇', '¿debe?', '∴', '⚖', '☼'] },
    secciones: [
      {
        id: 'pregunta', nav: '1. La pregunta', apr: 1, titulo: 'Dos maneras de estudiar la política', color: '#1D4ED8',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: dos preguntas', h: ['Lee estas dos preguntas: «¿Cuántos jóvenes votaron en la última elección?» y «¿Deberían votar los jóvenes desde los 16 años?».', '¿En qué se parecen y en qué se distinguen? ¿Cómo responderías cada una?'] },
          { t: 'p', h: 'La primera temática de la unidad es «Diferencia entre Ciencia y Filosofía política». Se relaciona con el primer aprendizaje:' },
          { t: 'cita', txt: '1. Explica las características de la filosofía política, de la ciencia política y de la dimensión política del ser humano a través de la exposición de textos, escenarios y situaciones cotidianas propias de la filosofía política occidental y/o iberoamericana.', autor: 'Programa de Temas Selectos de Filosofía II (2024)', obra: 'Unidad 1. Filosofía política', ref: 'aprendizaje 1', nota: 'El propósito de la unidad pide justificar las diferencias entre las dos.' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '🔬', tit: 'Ciencia política', tag: 'Wikipedia', color: '#1D4ED8', h: 'Estudia cómo fueron, son y serán los fenómenos políticos. Prefiere la evidencia empírica a los juicios éticos.' },
            { ico: '⚖', tit: 'Filosofía política', tag: 'Wikipedia', color: '#7C3AED', h: 'Teoriza cómo deberían ser esos fenómenos: estudia los fundamentos teóricos y conceptuales de la política.' }
          ] }
        ]
      },
      {
        id: 'ciencia', nav: '2. Ciencia política', apr: 1, titulo: 'La ciencia política: medir y explicar', color: '#1D4ED8',
        bloques: [
          { t: 'p', h: 'Según la Wikipedia en inglés, la ciencia política busca estudiar el aspecto científico de la política. Usa encuestas, experimentos de campo, estudios de caso, análisis histórico e institucional, entrevistas y comparación entre países, además de modelos como la teoría de juegos.' },
          { t: 'p', h: 'En los años cincuenta, la <b>revolución conductista</b> quiso explicar científicamente el comportamiento político desde un punto de vista neutral, con métodos cuantitativos. Uno de sus primeros protagonistas fue David Easton (<i>The Political System</i>, 1953), que definió la política como «la asignación autoritativa de valores» para una sociedad.' },
          { t: 'tabla', cab: ['Subcampo', 'Ejemplo de pregunta (de esta página)'], filas: [
            ['Política comparada', '¿Qué instituciones producen ciertas políticas en distintos países?'],
            ['Relaciones internacionales', '¿Por qué cooperan o compiten los Estados?'],
            ['Políticas públicas', '¿Qué efecto tuvo un programa social?'],
            ['Metodología política', '¿Cómo medir la participación sin sesgos?']
          ], pie: 'Los subcampos vienen de la Wikipedia en inglés; también lista política nacional, teoría política, economía política y administración pública.' }
        ]
      },
      {
        id: 'filosofia', nav: '3. Filosofía política', apr: 1, titulo: 'La filosofía política: preguntar qué debería ser', color: '#7C3AED',
        bloques: [
          { t: 'p', h: 'La filosofía política, también llamada teoría política, es normativa: se pregunta por las formas ideales de gobierno y por los valores que deberían guiar las decisiones. La Wikipedia en inglés lista sus conceptos básicos:' },
          { t: 'tarjetas', cols: 4, items: [
            { ico: '🏛', tit: 'Estado y gobierno', tag: '', color: '#7C3AED', h: '¿Qué son y para qué existen?' },
            { ico: '✋', tit: 'Poder y legitimidad', tag: '', color: '#1D4ED8', h: '¿Cuándo es justo que alguien mande?' },
            { ico: '📜', tit: 'Obligación política', tag: '', color: '#B45309', h: '¿Por qué debo obedecer la ley?' },
            { ico: '⚖', tit: 'Justicia, igualdad y libertad', tag: '', color: '#047857', h: '¿Qué nos debemos unos a otros?' }
          ] },
          { t: 'nota', k: 'dato', h: '<b>Lo que ya viste.</b> En Filosofía I (1.6) estudiaste la praxis, la ciudadanía y el poder con Aristóteles, Rousseau, Weber y Arendt. Aquí la pregunta es otra: ¿qué distingue esa reflexión de la ciencia política?' }
        ]
      },
      {
        id: 'debate', nav: '4. El debate', apr: 1, titulo: '¿Se puede estudiar la política sin valores?', color: '#B45309',
        bloques: [
          { t: 'p', h: 'Leo Strauss, autor de <i>What Is Political Philosophy?</i> (1959), criticó a la ciencia social de su tiempo. Según la Wikipedia en inglés, le parecía dudosa la distinción entre hechos y valores: para él, la política no podía estudiarse desde lejos, y el politólogo que cree mirarla sin valores se engaña a sí mismo.' },
          { t: 'p', h: 'El propio Easton cambió de rumbo: como presidente de la Asociación Estadounidense de Ciencia Política (1968-1969), impulsó una investigación relevante y orientada a la acción sobre los problemas sociales. Según la misma fuente, cambió la orientación, no los métodos.' },
          { t: 'acordeon', items: [
            { tit: 'A favor de separar', h: 'Si mezclamos lo que es con lo que queremos, medimos mal. La ciencia política necesita datos que cualquiera pueda comprobar.' },
            { tit: 'En contra de separar', h: 'Elegir qué medir ya supone valores. Strauss diría que no hay mirada neutral sobre la política.' },
            { tit: 'Una salida', h: 'Distinguir las preguntas sin separarlas del todo: la ciencia dice cómo es; la filosofía pregunta si así debe ser; cada una necesita a la otra.' }
          ] }
        ]
      },
      {
        id: 'figura', nav: '5. Figura y laboratorio', apr: 1, titulo: 'El mismo sistema, dos lentes', color: '#047857',
        bloques: [
          { t: 'p', h: 'Easton describió la política como un sistema con cinco partes: entrada, conversión, salida, retroalimentación y entorno. Elige una parte en la figura y cambia de lente en el laboratorio. Con <b>2D | 3D</b>, la lente de la filosofía convierte los bloques en columnas altas: preguntar es levantar la mirada.' },
          { t: 'fig', cfg: { id: 'easton', titulo: 'El sistema político de Easton', desc: 'Esquema de entrada, conversión, salida y retroalimentación dentro de un entorno, mirado con la lente de la ciencia o de la filosofía política.',
            items: CAJ.map(function (c) { return { id: c.id, nombre: c.nombre, color: c.k, info: '<p><b>' + c.nombre + '.</b> ' + c.cien + '</p>' }; }),
            svg: svgEaston, escena: escenaEaston, alSeleccionar: selE, alCambiarModo: modoE, inicial: 'con',
            ayuda: 'Elige una parte del esquema o cambia la lente en el laboratorio.',
            vista: { yaw: 0.2, pitch: 0.7, dist: 9, objetivo: [0, 0.6, 0], distMovil: 11, pitchMovil: 0.75, objetivoMovil: [0, 0.6, 0], autoGiro: 0, aspecto: 0.55, aspectoTableta: 0.65, aspectoMovil: 0.95 },
            pie: 'Esquema: Wikipedia en inglés, «David Easton». Descripciones y preguntas de esta página; los conceptos, de «Political philosophy».' } },
          { t: 'lab', tit: 'Laboratorio: cambia de lente', h: 'Compara las dos miradas sobre cada parte.', init: labEaston },
          { t: 'clasifica', tit: 'Laboratorio: ¿describe o prescribe?', h: 'Clasifica cada pregunta.', cats: TIPO, items: [
            { txt: '¿Cuántos jóvenes votaron en la última elección?', cat: 'des', por: 'Se responde con datos.' },
            { txt: '¿Deberían votar los jóvenes desde los 16 años?', cat: 'nor', por: 'Pregunta qué debería ser.' },
            { txt: '¿Qué países tienen voto obligatorio?', cat: 'des', por: 'Se responde comparando.' },
            { txt: '¿Es justo obligar a votar?', cat: 'nor', por: 'Pregunta por la justicia.' },
            { txt: '¿Por qué obedecemos las leyes aunque no nos gusten?', cat: 'nor', por: 'Obligación política.' },
            { txt: '¿Qué efecto tuvo un programa social en la pobreza?', cat: 'des', por: 'Se mide con evidencia.' }
          ] }
        ]
      },
      {
        id: 'aplica', nav: '6. Aplica', apr: 1, titulo: 'Un problema, dos estudios', color: '#7C3AED',
        bloques: [
          { t: 'intenta', tit: 'Actividad final: diseña dos estudios', h: ['Elige un problema político de tu comunidad (transporte, seguridad, participación).', 'Escribe una pregunta de ciencia política (qué datos buscarías) y una de filosofía política (qué concepto discutirías). Explica por qué se necesitan las dos.'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Diferencia', q: '¿Qué distingue a la filosofía política de la ciencia política?', ops: ['Pregunta cómo deberían ser los fenómenos políticos', 'Solo hace encuestas', 'No usa conceptos', 'Estudia solo el pasado'], ok: 0,
          porOps: ['Exacto: es normativa.', 'Eso es un método de la ciencia política.', 'Al contrario: estudia los conceptos.', 'No.'],
          pasos: [['Ciencia:', 'cómo fueron, son y serán.'], ['Filosofía:', 'cómo deberían ser.']] },
        { t: 'opcion', tema: 'Easton', q: 'Para Easton, la política es…', ops: ['la asignación autoritativa de valores', 'el arte de engañar', 'la ciencia de los números', 'la religión del Estado'], ok: 0,
          porOps: ['Exacto.', 'No.', 'No.', 'No.'],
          pasos: [['Fuente:', 'Wikipedia en inglés, «David Easton».']] },
        { t: 'vf', tema: 'Fuentes', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'La revolución conductista ocurrió en los años cincuenta.', v: true, por: 'Según la Wikipedia en inglés.' },
          { txt: 'Strauss pensaba que la distinción entre hechos y valores era segura.', v: false, por: 'Le parecía dudosa.' },
          { txt: 'La legitimidad es un concepto de la filosofía política.', v: true, por: 'Está en la lista de conceptos básicos.' },
          { txt: 'Easton nunca cambió de orientación.', v: false, por: 'Impulsó una investigación orientada a la acción.' }
        ], pasos: [['Recuerda:', 'años cincuenta; dudosa; legitimidad; 1968-1969.']] },
        { t: 'relaciona', tema: 'Esquema', q: 'Relaciona cada parte del esquema con su descripción.', pares: [['Entrada', 'Lo que llega de la sociedad'], ['Conversión', 'Lo que procesan las instituciones'], ['Salida', 'Las decisiones y políticas'], ['Retroalimentación', 'Los efectos que vuelven']],
          pasos: [['Esquema:', 'entrada → conversión → salida → retroalimentación.']] },
        { t: 'ordena', tema: 'Historia', q: 'Ordena del 1 al 3, del más antiguo al más reciente.', mostrar: ['What Is Political Philosophy?', 'The Political System', 'Easton preside la asociación'], orden: [2, 1, 3],
          pasos: [['Fechas:', '1953 → 1959 → 1968-1969.']] },
        { t: 'completa', tema: 'Conceptos', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'La ciencia política prefiere la evidencia ______ a los juicios éticos.', r: ['empirica', 'empírica'] },
          { l: 'La filosofía política es ______: pregunta qué debería ser.', r: ['normativa'] },
          { l: 'El esquema de Easton incluye entrada, conversión, salida, retroalimentación y ______.', r: ['entorno', 'ambiente'] }
        ], pasos: [['Fuentes:', 'Wikipedia.']] },
        { t: 'abierta', tema: 'Debate', q: '¿Puede la ciencia política ser neutral? Responde con Strauss y con un ejemplo.', criterios: ['Expliqué la distinción entre hechos y valores.', 'Presenté la crítica de Strauss.', 'Di un ejemplo propio.', 'Tomé una postura clara.'],
          por: 'Respuesta modelo: «Solo en parte. Contar cuántos jóvenes votaron es un hecho que cualquiera puede comprobar. Pero elegir estudiar a los jóvenes y no a otro grupo ya supone que su participación importa. Strauss diría que no hay mirada sin valores. Por eso la ciencia política puede ser rigurosa, pero necesita a la filosofía para discutir qué vale la pena medir.»' }
      ]
    },
    glosario: [
      ['Ciencia política', 'Estudio empírico de la política: cómo fueron, son y serán los fenómenos políticos.', 'Wikipedia'],
      ['Filosofía política', 'Estudio de los fundamentos teóricos y conceptuales de la política; pregunta cómo deberían ser.', 'Wikipedia'],
      ['Enunciado descriptivo', 'Dice cómo es algo; se comprueba con datos.', 'Esta página'],
      ['Enunciado normativo', 'Dice cómo debería ser algo; se discute con razones y valores.', 'Esta página'],
      ['Revolución conductista', 'Giro de los años cincuenta para explicar científicamente el comportamiento político.', 'Wikipedia en inglés'],
      ['Sistema político', 'Para Easton, entrada, conversión, salida, retroalimentación y entorno.', 'Wikipedia en inglés, «David Easton»'],
      ['Asignación autoritativa de valores', 'Definición de política de Easton.', 'Wikipedia en inglés, «David Easton»'],
      ['Distinción entre hechos y valores', 'Separar lo que es de lo que debería ser; Strauss la consideraba dudosa.', 'Wikipedia en inglés, «Leo Strauss»'],
      ['Legitimidad', 'Derecho reconocido para mandar; concepto básico de la filosofía política.', 'Wikipedia en inglés'],
      ['Obligación política', 'Razón por la que debemos obedecer la ley.', 'Wikipedia en inglés'],
      ['Política comparada', 'Subcampo que compara instituciones y políticas entre países.', 'Wikipedia en inglés'],
      ['Dimensión política', 'Parte de la vida humana que se juega en la comunidad y sus decisiones comunes.', 'Programa 2024, propósito de la unidad']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (julio de 2024). <i>Programas de Estudio 2024</i>, primera edición: Temas Selectos de Filosofía II, unidad 1 (propósito, aprendizajes y temática).',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Political_philosophy" target="_blank" rel="noopener">«Political philosophy»</a>, y Wikipedia en español, <a href="https://es.wikipedia.org/wiki/Filosof%C3%ADa_pol%C3%ADtica" target="_blank" rel="noopener">«Filosofía política»</a>.',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Political_science" target="_blank" rel="noopener">«Political science»</a> y <a href="https://en.wikipedia.org/wiki/David_Easton" target="_blank" rel="noopener">«David Easton»</a>.',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Leo_Strauss" target="_blank" rel="noopener">«Leo Strauss»</a>.'
    ]
  });
})();
