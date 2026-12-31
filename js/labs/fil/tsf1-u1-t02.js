/* TSF1-U1-T02 · 1.2 Conocimiento, creencia y opinión (verificación 123)
   HERO: Locke · Kant · Clifford · Peirce · James
   Fuentes comprobadas (sin inventar), leídas el 2026-12-31: programa 2024 de Temas Selectos de Filosofía I (unidad 1:
   aprendizajes y temática «Diferencia entre conocimiento, creencia y opinión»); Kant, Crítica de la razón pura,
   A822/B850, citado en T. Höwing, «Kant on Opinion, Belief, and Knowledge» (2016, PhilArchive); R. Hanna, suplemento
   «Judging, Believing, and Scientific Knowing» de «Kant's Theory of Judgment», SEP (términos Meinen, Wissen, Glauben y
   Fürwahrhalten, A820-831/B848-859); C. S. Peirce, «The Fixation of Belief», Popular Science Monthly, noviembre de 1877
   (texto reproducido por R. Hauptli, FIU); SEP, «The Ethics of Belief» (Clifford, 1877; James, 1896; Locke;
   evidencialismo y pragmatismo).
   Las traducciones al español de versiones en otras lenguas son de esta página. No se repite lo de Filosofía I 1.5
   (creencia verdadera justificada, Gettier, Villoro, línea dividida, «Deduction, Induction, and Hypothesis» de Peirce)
   ni de TSF I 1.1. Conserva saltos de línea LF. */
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
     Figura: las tres maneras de tener algo por verdadero según Kant (A822/B850). Dos preguntas: ¿me basta a mí?
     (suficiencia subjetiva) y ¿hay razones que valen para cualquiera? (suficiencia objetiva). Opinar: ninguna;
     creer: solo la subjetiva; saber: las dos. La cuarta casilla Kant no la nombra en ese pasaje.
     ====================================================================== */
  var CAS = [
    { id: 'opinar', nombre: 'Opinar', s: 0, o: 0, k: '#B45309', tx: '#92400E', pa: '#FEF3C7',
      info: '<p><b>Opinar.</b> Tener algo por verdadero sabiendo que no basta ni para uno mismo ni para los demás: «insuficiente tanto subjetiva como objetivamente» (Kant, A822/B850).</p>' },
    { id: 'creer', nombre: 'Creer', s: 1, o: 0, k: '#7C3AED', tx: '#5B21B6', pa: '#EDE9FE',
      info: '<p><b>Creer.</b> Tenerlo por verdadero con suficiencia para uno mismo, sabiendo que no hay razones que obliguen a todos: «solo subjetivamente suficiente» y a la vez objetivamente insuficiente.</p>' },
    { id: 'saber', nombre: 'Saber', s: 1, o: 1, k: '#047857', tx: '#065F46', pa: '#D1FAE5',
      info: '<p><b>Saber.</b> Tenerlo por verdadero con suficiencia subjetiva y objetiva: me basta a mí y hay razones que valen para cualquiera.</p>' },
    { id: 'nada', nombre: 'Sin nombre en el pasaje', s: 0, o: 1, k: '#64748B', tx: '#475569', pa: '#F1F5F9',
      info: '<p><b>Casilla vacía.</b> Hay razones para todos, pero tú no lo tienes por verdadero. Kant no nombra este caso en A822/B850; piensa en alguien que no acepta una prueba que no ha revisado.</p>' }
  ];
  var LAB = { s: true, o: false };
  function actual() { return CAS.filter(function (c) { return c.s === (LAB.s ? 1 : 0) && c.o === (LAB.o ? 1 : 0); })[0]; }
  function svgKant(api) {
    var m = !!(api && api.movil), W = m ? 400 : 720, s = '', A = actual();
    s += T(W / 2, 30, 'Opinar, creer y saber (Kant)', { s: 18, c: '#334155' });
    s += T(W / 2, 54, 'Ahora: ' + A.nombre, { s: m ? 15 : 16, w: 800, c: A.tx });
    var x0 = m ? 70 : 220, y0 = 80, cw = m ? 150 : 170, ch = m ? 120 : 110;
    /* ejes */
    s += T(x0 + cw, y0 + 2 * ch + 34, '¿Me basta a mí? (subjetiva)', { s: 13, w: 700, c: '#334155' });
    s += T(x0 + cw / 2, y0 + 2 * ch + 16, 'No', { s: 13, w: 600, c: '#475569' }) + T(x0 + 1.5 * cw, y0 + 2 * ch + 16, 'Sí', { s: 13, w: 600, c: '#475569' });
    s += '<text x="' + (x0 - 34) + '" y="' + (y0 + ch) + '" transform="rotate(-90 ' + (x0 - 34) + ' ' + (y0 + ch) + ')" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">¿Vale para todos? (objetiva)</text>';
    s += T(x0 - 12, y0 + ch / 2 + 5, 'Sí', { s: 13, w: 600, c: '#475569', a: 'end' }) + T(x0 - 12, y0 + 1.5 * ch + 5, 'No', { s: 13, w: 600, c: '#475569', a: 'end' });
    CAS.forEach(function (c) {
      var x = x0 + c.s * cw, y = y0 + (1 - c.o) * ch, act = c === A;
      s += '<g data-id="' + c.id + '" style="cursor:pointer"><rect x="' + (x + 3) + '" y="' + (y + 3) + '" width="' + (cw - 6) + '" height="' + (ch - 6) + '" rx="10" fill="' + c.pa + '" stroke="' + c.k + '" stroke-width="' + (act ? 3.5 : 1.5) + '"' + (c.id === 'nada' ? ' stroke-dasharray="6 5"' : '') + '/>';
      parte(c.nombre, 14).forEach(function (l, j) { s += T(x + cw / 2, y + 34 + j * 18, l, { s: c.id === 'nada' ? 13 : 17, w: 800, c: c.tx }); });
      if (act) s += '<circle cx="' + (x + cw / 2) + '" cy="' + (y + ch - 28) + '" r="11" fill="' + c.k + '" stroke="#FFFFFF" stroke-width="3"/>';
      s += '</g>';
    });
    var yV = y0 + 2 * ch + 52, ls = parte(A.info.replace(/<[^>]+>/g, ''), m ? 40 : 76), hV = 30 + ls.length * 22;
    s += '<rect x="20" y="' + yV + '" width="' + (W - 40) + '" height="' + hV + '" rx="10" fill="#FFFFFF" stroke="' + A.k + '" stroke-width="2.5"/>';
    ls.forEach(function (l, j) { s += T(W / 2, yV + 28 + j * 22, l, { s: m ? 13 : 15, w: 700, c: A.tx }); });
    var H = yV + hV + 14;
    var al = 'Cuadro de dos por dos: suficiencia subjetiva y objetiva. Casilla actual: ' + A.nombre + '. ' + A.info.replace(/<[^>]+>/g, '');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: cuatro losas; la altura de cada una suma un escalón por cada suficiencia; una esfera marca la actual */
  function escenaKant(esc, M, api) {
    var RGB = M.color.rgb, d = {};
    esc.agrega(M.caja(7, 0.04, 6, { color: '#F8FAFC', arista: '#CBD5E1', pos: [0, -0.02, 0], selec: false, capa: -2 }));
    CAS.forEach(function (c) {
      var x = c.s ? 1.4 : -1.4, z = c.o ? -1.4 : 1.4, h = 0.25 + 0.5 * (c.s + c.o);
      esc.agrega(M.caja(2.5, h, 2.5, { id: c.id, color: c.pa, arista: c.k, pos: [x, h / 2, z] }));
      esc.agrega(M.etiqueta([x, h + 0.1, z + 1.1], c.nombre, { selec: false, etqColor: RGB(c.k), etqTexto: c.tx }));
    });
    esc.agrega(M.etiqueta([3.2, 0, 2.9], 'Subjetiva →', { selec: false, etqColor: RGB('#64748B'), etqTexto: '#334155' }));
    esc.agrega(M.etiqueta([-3.2, 0, -2.9], '← Objetiva', { selec: false, etqColor: RGB('#64748B'), etqTexto: '#334155' }));
    d.bola = M.esfera(0.3, 12, 16, { color: '#FFFFFF', arista: '#1E293B', pos: [0, 2, 0], selec: false });
    esc.agrega(d.bola);
    d.pon = function (anima) {
      var A = actual(), x = A.s ? 1.4 : -1.4, z = A.o ? -1.4 : 1.4, y = 0.25 + 0.5 * (A.s + A.o) + 0.35;
      d.bola.color = RGB(A.k);
      if (anima && !RMQ && esc.anima) esc.anima(d.bola, { pos: [x, y, z] }, 400); else d.bola.pos = [x, y, z];
    };
    d.pon(false);
    esc.datos = d;
  }
  function fijaK(anima) {
    var api = FIL.figs && FIL.figs.kant; if (!api) return;
    if (api.redibuja2d) api.redibuja2d();
    if (api.esc && api.esc.datos) { api.esc.datos.pon(anima); api.esc.pide(); }
  }
  function selK(id, api, origen) {
    if (origen === 'lab') return;
    var c = CAS.filter(function (q) { return q.id === id; })[0];
    if (c && FIL.labs && FIL.labs.kant) FIL.labs.kant.pon({ s: !!c.s, o: !!c.o });
  }
  function modoK(m, api) { if (m === '3d' && api.esc && api.esc.datos) api.esc.datos.pon(false); }
  function labKant(el) {
    el.innerHTML = '<div class="fil-pi"><p class="mb-2"><b>Piensa en algo que tienes por verdadero</b> (que mañana lloverá, que tu equipo ganará, que la Tierra gira alrededor del Sol) y responde:</p>' +
      '<div class="form-check"><input class="form-check-input" type="checkbox" id="kt-s"' + (LAB.s ? ' checked' : '') + '><label class="form-check-label" for="kt-s">Me basta a mí: estoy convencido.</label></div>' +
      '<div class="form-check"><input class="form-check-input" type="checkbox" id="kt-o"' + (LAB.o ? ' checked' : '') + '><label class="form-check-label" for="kt-o">Tengo razones que valdrían para cualquiera que las revise.</label></div>' +
      '<div class="fil-pi__fb" id="kt-fb" aria-live="polite"></div></div>';
    var cs = el.querySelector('#kt-s'), co = el.querySelector('#kt-o'), fb = el.querySelector('#kt-fb');
    function pinta() {
      LAB.s = cs.checked; LAB.o = co.checked; var A = actual();
      fb.innerHTML = '<b style="color:' + A.k + '">' + A.nombre + '.</b> ' + A.info.replace(/<\/?p>/g, '');
      fijaK(true);
      if (FIL.figs && FIL.figs.kant) FIL.figs.kant.selecciona(A.id, 'lab');
    }
    cs.addEventListener('change', pinta); co.addEventListener('change', pinta);
    FIL.labs = FIL.labs || {};
    FIL.labs.kant = { estado: LAB, actual: actual, pon: function (o) { cs.checked = !!o.s; co.checked = !!o.o; pinta(); } };
    pinta();
  }

  var METODOS = [
    { id: 'ten', nombre: 'Tenacidad', color: '#B45309' },
    { id: 'aut', nombre: 'Autoridad', color: '#B91C1C' },
    { id: 'apr', nombre: 'A priori', color: '#7C3AED' },
    { id: 'cie', nombre: 'Ciencia', color: '#047857' }
  ];

  FIL.pagina({
    area: 'FIL', color: '#7C3AED',
    hero: { pregunta: '¿Qué diferencia hay entre opinar, creer y saber?', deco: ['δόξα', '✦', 'creo', '◇', '¿?', '∴', 'sé', '☼'] },
    secciones: [
      {
        id: 'pregunta', nav: '1. La pregunta', apr: 2, titulo: '«Yo opino», «yo creo», «yo sé»', color: '#7C3AED',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: tres frases', h: ['Completa en tu cuaderno: «Opino que…», «Creo que…», «Sé que…». Usa un tema distinto en cada una.', 'Para cada frase, anota qué razones tienes y si crees que convencerían a cualquiera.'] },
          { t: 'p', h: 'La temática 1.2 del programa es «Diferencia entre conocimiento, creencia y opinión». Se relaciona sobre todo con el segundo aprendizaje de la unidad:' },
          { t: 'cita', txt: '2. Aplica criterios de justificación de las creencias en la construcción del conocimiento a través del diálogo, la reflexión, escritura y lectura de textos filosóficos.', autor: 'Programa de Temas Selectos de Filosofía I (2024)', obra: 'Unidad 1. Teoría del conocimiento', ref: 'aprendizaje 2', nota: 'Justificar una creencia es dar las razones que la apoyan.' },
          { t: 'nota', k: 'dato', h: '<b>Lo que ya viste.</b> En Filosofía I (1.5) estudiaste el conocimiento como creencia verdadera y justificada, los casos de Gettier y las distinciones de Villoro; en la 1.1 de este curso, los tipos de conocimiento. Aquí se compara el saber con la opinión y la creencia, y se pregunta cuándo es correcto creer.' }
        ]
      },
      {
        id: 'kant', nav: '2. Kant', apr: 2, titulo: 'Kant: tres maneras de tener algo por verdadero', color: '#047857',
        bloques: [
          { t: 'p', h: 'En la <i>Crítica de la razón pura</i>, en la parte llamada «Canon de la razón pura», Kant habla del <i>Fürwahrhalten</i>, «tener por verdadero», y distingue tres clases: <b>opinar</b> (<i>Meinen</i>), <b>saber</b> (<i>Wissen</i>) y <b>creer</b> (<i>Glauben</i>), según el suplemento de Robert Hanna en la <i>Stanford Encyclopedia of Philosophy</i> (SEP).' },
          { t: 'cita', txt: 'Si el asentimiento es solo subjetivamente suficiente y al mismo tiempo se tiene por objetivamente insuficiente, se llama creer.', autor: 'Immanuel Kant', obra: 'Crítica de la razón pura', ref: 'A822/B850, citado en Höwing (2016)', nota: 'Traducción de esta página a partir de la versión inglesa. Opinar es tenerlo por verdadero con conciencia de que es «insuficiente tanto subjetiva como objetivamente»; saber, cuando es «suficiente tanto subjetiva como objetivamente».' },
          { t: 'tabla', cab: ['', '¿Me basta a mí? (subjetiva)', '¿Hay razones para todos? (objetiva)'], filas: [
            ['Opinar', 'No', 'No'],
            ['Creer', 'Sí', 'No'],
            ['Saber', 'Sí', 'Sí']
          ], pie: 'Kant, A822/B850. Suficiencia subjetiva: vale para quien juzga; objetiva: vale por razones que cualquiera puede revisar.' },
          { t: 'nota', k: 'ojo', h: '<b>Creer no es un saber de segunda.</b> En Kant, creer tiene su lugar propio: es tenerlo por verdadero con firmeza personal, sabiendo que no se puede demostrar a todos. Lo importante es no confundirlo con saber.' }
        ]
      },
      {
        id: 'peirce', nav: '3. Peirce', apr: 1, titulo: 'Peirce: de la duda a la creencia', color: '#B45309',
        bloques: [
          { t: 'p', h: 'En «La fijación de la creencia» (<i>Popular Science Monthly</i>, noviembre de 1877), Charles S. Peirce compara la duda con la creencia.' },
          { t: 'cita', txt: 'La duda es un estado inquieto e insatisfecho del que luchamos por librarnos y pasar a un estado de creencia.', autor: 'Charles S. Peirce', obra: 'The Fixation of Belief', ref: '1877', nota: 'Traducción de esta página a partir del texto inglés. Peirce añade: «la irritación de la duda provoca una lucha por alcanzar un estado de creencia. Llamaré a esta lucha <i>investigación</i>».' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '🧱', tit: 'Tenacidad', tag: 'Peirce, 1877', color: '#B45309', h: 'Repetirse la respuesta elegida y apartarse de todo lo que pueda perturbarla. Peirce nota que muchas personas la siguen.' },
            { ico: '🏛', tit: 'Autoridad', tag: 'Peirce, 1877', color: '#B91C1C', h: 'Una institución hace que todos sostengan la misma creencia y quita las alternativas.' },
            { ico: '💭', tit: 'A priori', tag: 'Peirce, 1877', color: '#7C3AED', h: 'Buscar lo que parece agradable a la razón; pero así la investigación se vuelve cuestión de gusto, que cambia con la moda.' },
            { ico: '🔬', tit: 'Ciencia', tag: 'Peirce, 1877', color: '#047857', h: 'Fijar la creencia por algo que no depende de nosotros: «hay cosas reales, cuyos caracteres son enteramente independientes de nuestras opiniones sobre ellas».' }
          ] }
        ]
      },
      {
        id: 'etica', nav: '4. Ética de la creencia', apr: 2, titulo: '¿Cuándo es correcto creer? Clifford y James', color: '#B91C1C',
        bloques: [
          { t: 'p', h: 'Según la SEP («The Ethics of Belief»), William K. Clifford, matemático de Cambridge, publicó en 1877 «La ética de la creencia». Cuenta la historia de un armador que sospecha que su barco no está en buen estado, calla sus dudas, vende los boletos y cobra el seguro cuando el barco se hunde. Para Clifford sería culpable aunque el barco hubiera llegado bien: no tenía derecho a creer con la evidencia que tenía.' },
          { t: 'cita', txt: 'Está mal siempre, en todas partes y para cualquiera, creer algo con evidencia insuficiente.', autor: 'William K. Clifford', obra: 'The Ethics of Belief', ref: '1877, citado en la SEP', nota: 'Traducción de esta página.' },
          { t: 'p', h: 'William James le respondió en «La voluntad de creer» (1896). Cuando la evidencia no decide y la opción es <b>genuina</b>, nuestra naturaleza pasional no solo puede legítimamente, sino que debe, decidir. Una opción es genuina si es:' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '🌱', tit: 'Viva', tag: 'James, 1896', color: '#047857', h: 'La hipótesis está entre las posibilidades reales de quien decide.' },
            { ico: '⛓', tit: 'Forzosa', tag: 'James, 1896', color: '#B91C1C', h: 'No decidir también es una forma de elegir.' },
            { ico: '⭐', tit: 'Trascendental', tag: 'James, 1896', color: '#7C3AED', h: 'Lo que está en juego es importante (en inglés, <i>momentous</i>).' }
          ] },
          { t: 'tabla', cab: ['', 'Evidencialismo', 'Pragmatismo'], filas: [
            ['Tesis', 'Creer solo con evidencia suficiente', 'Razones prácticas pueden permitir creer más allá de la evidencia'],
            ['Autores', 'Clifford; ya Locke pedía proporcionar el grado de creencia a la fuerza de la evidencia', 'James y sus seguidores'],
            ['Límite', 'Los moderados admiten excepciones', 'Solo sin evidencia concluyente y con una exigencia práctica real']
          ], pie: 'Según la SEP, «The Ethics of Belief».' }
        ]
      },
      {
        id: 'figura', nav: '5. Figura y laboratorio', apr: 2, titulo: 'Opinar, creer y saber en un cuadro', color: '#047857',
        bloques: [
          { t: 'p', h: 'Marca en el laboratorio qué tan suficiente es lo que tienes por verdadero y mira en qué casilla del cuadro de Kant cae. Puedes elegir una casilla en la lista. Con <b>2D | 3D</b> ves las casillas como escalones: cada suficiencia sube uno.' },
          { t: 'fig', cfg: { id: 'kant', titulo: 'Opinar, creer y saber', desc: 'Cuadro de dos por dos con la suficiencia subjetiva y la objetiva: opinar, creer, saber y una casilla sin nombre.',
            items: CAS.map(function (c) { return { id: c.id, nombre: c.nombre, color: c.k, info: c.info }; }),
            svg: svgKant, escena: escenaKant, alSeleccionar: selK, alCambiarModo: modoK, inicial: 'creer',
            ayuda: 'Elige una casilla o marca las preguntas del laboratorio.',
            vista: { yaw: 0.55, pitch: 0.6, dist: 9.5, objetivo: [0, 0.5, 0], distMovil: 11.5, pitchMovil: 0.65, objetivoMovil: [0, 0.5, 0], autoGiro: 0, aspecto: 0.55, aspectoTableta: 0.65, aspectoMovil: 0.95 },
            pie: 'Kant, Crítica de la razón pura, A822/B850, según Höwing (2016). La casilla vacía es una observación de esta página.' } },
          { t: 'lab', tit: 'Laboratorio: ¿opinas, crees o sabes?', h: 'Marca las casillas para algo que tienes por verdadero.', init: labKant },
          { t: 'clasifica', tit: 'Laboratorio: los métodos de Peirce', h: 'Clasifica cada frase según el método para fijar la creencia que usa (Peirce, 1877).', cats: METODOS, items: [
            { txt: '«No pienso leer nada que contradiga lo que ya pienso».', cat: 'ten', por: 'Apartarse de lo que perturba la creencia: tenacidad.' },
            { txt: '«Es verdad porque lo dice el reglamento y punto».', cat: 'aut', por: 'Una institución fija la creencia: autoridad.' },
            { txt: '«Me suena razonable, así que debe de ser cierto».', cat: 'apr', por: 'Lo agradable a la razón: método a priori.' },
            { txt: '«Hagamos el experimento y veamos qué pasa, aunque no nos guste».', cat: 'cie', por: 'Algo que no depende de nuestras opiniones: ciencia.' },
            { txt: '«Todos en mi grupo creen lo mismo; quien piense distinto se va».', cat: 'aut', por: 'Se quitan las alternativas: autoridad.' },
            { txt: '«Si otros repiten la medición con cuidado, deben llegar al mismo resultado».', cat: 'cie', por: 'Lo real no depende de quién investiga: ciencia.' }
          ] }
        ]
      },
      {
        id: 'justifica', nav: '6. Justifica', apr: 2, titulo: 'Aplica criterios de justificación', color: '#7C3AED',
        bloques: [
          { t: 'p', h: 'Vuelve a tus tres frases del inicio y revisa cada una con estos pasos.' },
          { t: 'acordeon', items: [
            { tit: '1. ¿Opinas, crees o sabes?', h: 'Usa las dos preguntas de Kant: ¿te basta a ti? ¿Hay razones que valgan para cualquiera?' },
            { tit: '2. ¿Cómo llegaste a esa creencia?', h: '¿Por tenacidad, por autoridad, porque te parece razonable o por un método que no depende de ti (Peirce)?' },
            { tit: '3. ¿Tienes derecho a creerlo?', h: '¿Tu evidencia es suficiente (Clifford)? Si no lo es, ¿se trata de una opción viva, forzosa y trascendental (James)?' },
            { tit: '4. Corrige la frase', h: 'Si dijiste «sé» y solo opinas, cámbiala. Si dijiste «opino» y tienes pruebas para todos, quizá puedes decir «sé».' }
          ] },
          { t: 'intenta', tit: 'Actividad final: el armador hoy', h: ['En equipos, escriban una versión actual de la historia del armador (por ejemplo, alguien que comparte en redes una noticia sin revisarla).', 'Discutan: ¿qué diría Clifford? ¿Y James? ¿Con quién están de acuerdo y por qué?'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Kant', q: 'Según Kant, ¿qué es creer?', ops: ['Tener algo por verdadero con suficiencia subjetiva, pero no objetiva', 'Tenerlo por verdadero sin ninguna suficiencia', 'Tenerlo por verdadero con suficiencia subjetiva y objetiva', 'Dudar de todo'], ok: 0,
          porOps: ['Exacto (A822/B850).', 'Eso es opinar.', 'Eso es saber.', 'Eso no es ninguna de las tres.'],
          pasos: [['Tabla:', 'opinar (no, no); creer (sí, no); saber (sí, sí).']] },
        { t: 'opcion', tema: 'Peirce', q: '¿Qué método de Peirce fija la creencia por algo que no depende de nuestras opiniones?', ops: ['La ciencia', 'La tenacidad', 'La autoridad', 'El método a priori'], ok: 0,
          porOps: ['Exacto: «hay cosas reales…».', 'La tenacidad se aparta de lo que perturba la creencia.', 'La autoridad depende de una institución.', 'El a priori depende del gusto.'],
          pasos: [['Peirce, 1877:', 'tenacidad, autoridad, a priori y ciencia.']] },
        { t: 'vf', tema: 'Fuentes', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'Para Clifford, el armador sería inocente si el barco llegaba bien.', v: false, por: 'Seguiría siendo culpable: no tenía derecho a creer con esa evidencia.' },
          { txt: 'Para James, una opción genuina es viva, forzosa y trascendental.', v: true, por: '«La voluntad de creer», 1896.' },
          { txt: 'Para Peirce, la duda es un estado tranquilo y satisfecho.', v: false, por: 'Es inquieto e insatisfecho.' },
          { txt: 'Locke pedía proporcionar el grado de creencia a la fuerza de la evidencia.', v: true, por: 'Según la SEP.' }
        ], pasos: [['Recuerda:', 'el armador; las tres condiciones; la irritación de la duda; Locke.']] },
        { t: 'relaciona', tema: 'Autores', q: 'Relaciona cada autor con su idea.', pares: [['Kant', 'Opinar, creer y saber'], ['Peirce', 'Cuatro métodos para fijar la creencia'], ['Clifford', 'Mal creer con evidencia insuficiente'], ['James', 'La voluntad de creer']],
          pasos: [['Fechas:', 'Kant, 1781-1787; Peirce y Clifford, 1877; James, 1896.']] },
        { t: 'ordena', tema: 'Historia', q: 'Ordena del 1 al 3, del más antiguo al más reciente.', mostrar: ['James, «La voluntad de creer»', 'Kant, <i>Crítica de la razón pura</i>', 'Clifford, «La ética de la creencia»'], orden: [3, 1, 2],
          pasos: [['Fechas:', 'Kant, 1781 (2.ª ed. 1787) → Clifford, 1877 → James, 1896.']] },
        { t: 'completa', tema: 'Conceptos', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Peirce llama ______ a la lucha por pasar de la duda a la creencia.', r: ['investigacion', 'investigación'] },
          { l: 'Clifford: está mal creer algo con evidencia ______.', r: ['insuficiente'] },
          { l: 'Para Kant, saber es suficiente subjetiva y ______.', r: ['objetivamente'] }
        ], pasos: [['Peirce:', '1877.'], ['Clifford:', '1877.'], ['Kant:', 'A822/B850.']] },
        { t: 'abierta', tema: 'Justificación', q: 'Alguien comparte un remedio casero en un grupo de mensajes y dice: «Yo sé que funciona». ¿Sabe, cree u opina? ¿Tiene derecho a creerlo? Usa a Kant y a Clifford o a James.', criterios: ['Clasifiqué su actitud con Kant.', 'Usé a Clifford o a James.', 'Distinguí lo que le basta a él de lo que vale para todos.', 'Di una postura clara.'],
          por: 'Respuesta modelo: «Dice "sé", pero según Kant solo cree: le basta a él, pero no tiene razones que valgan para cualquiera, como un estudio que otros puedan revisar. Clifford diría que está mal creer, y más compartir, con evidencia insuficiente, porque otros pueden dañarse como los pasajeros del armador. James no lo salvaría: aquí sí se puede buscar evidencia.»' }
      ]
    },
    glosario: [
      ['Tener por verdadero', 'En Kant, el acto de asentir a un juicio; incluye opinar, creer y saber.', 'Hanna, SEP (A820/B848)'],
      ['Opinar', 'Tener por verdadero con conciencia de que es insuficiente subjetiva y objetivamente.', 'Kant, A822/B850'],
      ['Creer', 'Tener por verdadero con suficiencia subjetiva, sabiendo que no es objetivamente suficiente.', 'Kant, A822/B850'],
      ['Saber', 'Tener por verdadero con suficiencia subjetiva y objetiva.', 'Kant, A822/B850'],
      ['Duda', 'Para Peirce, un estado inquieto e insatisfecho del que queremos pasar a la creencia.', 'Peirce (1877)'],
      ['Investigación', 'Para Peirce, la lucha por pasar de la irritación de la duda a la creencia.', 'Peirce (1877)'],
      ['Método de tenacidad', 'Repetirse la respuesta elegida y apartarse de lo que pueda perturbarla.', 'Peirce (1877)'],
      ['Método de la ciencia', 'Fijar la creencia por cosas reales que no dependen de nuestras opiniones.', 'Peirce (1877)'],
      ['Ética de la creencia', 'Pregunta por cuándo es correcto o incorrecto creer algo.', 'SEP, «The Ethics of Belief»'],
      ['Evidencialismo', 'Tesis de que solo se debe creer con evidencia suficiente.', 'SEP, «The Ethics of Belief»'],
      ['Pragmatismo (de la creencia)', 'Tesis de que razones prácticas pueden permitir creer más allá de la evidencia, bajo condiciones estrictas.', 'SEP, «The Ethics of Belief»'],
      ['Opción genuina', 'En James, una opción viva, forzosa y trascendental.', 'James (1896), según la SEP']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (julio de 2024). <i>Programas de Estudio 2024</i>, primera edición: Temas Selectos de Filosofía I, unidad 1 (aprendizajes y temática).',
      'Höwing, T. (2016). <a href="https://philarchive.org/archive/HWIKOO" target="_blank" rel="noopener">«Kant on Opinion, Belief, and Knowledge»</a>. En <i>The Highest Good in Kant\'s Philosophy</i>. De Gruyter (versión previa en PhilArchive). Cita Kant, <i>Crítica de la razón pura</i>, A822/B850.',
      'Hanna, R. <a href="https://plato.stanford.edu/entries/kant-judgment/supplement2.html" target="_blank" rel="noopener">«Judging, Believing, and Scientific Knowing»</a>, suplemento de «Kant\'s Theory of Judgment». <i>Stanford Encyclopedia of Philosophy</i>.',
      'Peirce, C. S. (1877). «The Fixation of Belief». <i>Popular Science Monthly</i>, noviembre. <a href="https://faculty.fiu.edu/~hauptli/Peirce\'sTheFixationOfBelief.htm" target="_blank" rel="noopener">Texto reproducido por R. Hauptli (FIU)</a>.',
      '<a href="https://plato.stanford.edu/entries/ethics-belief/" target="_blank" rel="noopener">«The Ethics of Belief»</a>. <i>Stanford Encyclopedia of Philosophy</i> (Clifford, 1877; James, 1896; Locke).'
    ]
  });
})();
