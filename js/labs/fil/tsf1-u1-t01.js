/* TSF1-U1-T01 · 1.1 Tipos de conocimiento (verificación 123)
   HERO: Russell · Ryle · Polanyi · Kant
   Fuentes comprobadas (sin inventar), leídas el 2026-12-31: programa 2024 de Temas Selectos de Filosofía I (unidad 1:
   propósito, aprendizajes y temática «Tipos de conocimiento»); Stanford Encyclopedia of Philosophy, «Knowledge How»
   (tres clases de conocimiento; Ryle, 1949, regreso p. 19; ejemplo de nadar; intelectualismo de Stanley y Williamson,
   2001, y antiintelectualismo); SEP, «A Priori Justification and Knowledge» (definiciones; solteros, 2 + 2 = 4; frase de
   Kant); B. Russell, The Problems of Philosophy (1912), cap. V (Project Gutenberg 5827); Wikipedia en inglés, «Gilbert
   Ryle» (artículo de 1945 y fechas) y «Tacit knowledge» (Polanyi, 1966).
   Las traducciones al español de versiones en otras lenguas son de esta página. No se repite lo de Filosofía I 1.5
   (creencia verdadera justificada, Villoro, línea dividida, teorías de la verdad, Popper, posverdad), que se recuerda
   sin copiar. Conserva saltos de línea LF. */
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
     Figura: el mapa de los tipos de conocimiento. Tres regiones (familiaridad, saber que, saber cómo); el saber que
     se divide en a priori y a posteriori. Un ejemplo elegido en el laboratorio se coloca en su región. Clasificación
     según la SEP («Knowledge How» y «A Priori Justification and Knowledge») y Russell (1912).
     ====================================================================== */
  var REG = [
    { id: 'fam', nombre: 'Conocimiento por familiaridad', corto: 'Familiaridad', k: '#7C3AED', tx: '#5B21B6', pa: '#EDE9FE', prueba: '«Conozco a…», «conozco el…»',
      info: '<p><b>Por familiaridad (Russell).</b> Conocer algo de lo que somos conscientes de manera directa, sin pasar por una descripción. Se dice con «conocer»: conozco a mi abuela, conozco ese sabor.</p>' },
    { id: 'qap', nombre: 'Saber que · a priori', corto: 'Saber que · a priori', k: '#1D4ED8', tx: '#1E40AF', pa: '#DBEAFE', prueba: '«Sé que…», solo pensando',
      info: '<p><b>Saber que, a priori.</b> Conocimiento de un hecho que se justifica con solo entender o pensar la proposición, sin observar: «todos los solteros son no casados», «2 + 2 = 4».</p>' },
    { id: 'qpo', nombre: 'Saber que · a posteriori', corto: 'Saber que · a posteriori', k: '#0E7490', tx: '#155E75', pa: '#CFFAFE', prueba: '«Sé que…», observando',
      info: '<p><b>Saber que, a posteriori.</b> Conocimiento de un hecho que se justifica con la experiencia: observar, medir, preguntar. Saber cuánto pagan de impuestos los solteros exige investigar.</p>' },
    { id: 'como', nombre: 'Saber cómo', corto: 'Saber cómo', k: '#B45309', tx: '#92400E', pa: '#FEF3C7', prueba: '«Sé (cómo)…» + verbo',
      info: '<p><b>Saber cómo (Ryle).</b> Saber hacer algo: tocar el piano, hacer un pastel, caminar, hablar. Se muestra haciendo; para Ryle no se reduce a saber que.</p>' }
  ];
  var EJ = [
    { txt: 'Conozco a mi abuela.', r: 'fam', por: 'La conozco de trato directo, no por una descripción.' },
    { txt: 'Conozco el sabor del mango.', r: 'fam', por: 'Es algo de lo que tengo conciencia directa al probarlo.' },
    { txt: 'Sé que 2 + 2 = 4.', r: 'qap', por: 'Basta con entender la suma (ejemplo de la SEP).' },
    { txt: 'Sé que todos los solteros son no casados.', r: 'qap', por: 'Se justifica con solo entender las palabras (SEP).' },
    { txt: 'Sé que hoy llovió en mi colonia.', r: 'qpo', por: 'Tuve que verlo o que alguien me lo dijera.' },
    { txt: 'Sé que el agua hierve a 100 °C al nivel del mar.', r: 'qpo', por: 'Se sabe por observación y medición.' },
    { txt: 'Sé andar en bicicleta.', r: 'como', por: 'Se muestra haciendo; Polanyi lo usa como ejemplo de conocimiento tácito.' },
    { txt: 'Sé nadar.', r: 'como', por: 'Quien solo sabe un dato sobre nadar puede hundirse en el agua (SEP).' }
  ];
  var LAB = { i: 6 };
  function regDe(id) { return REG.filter(function (r) { return r.id === id; })[0]; }
  /* cajas: x, y, w, h por región */
  function geo(m) {
    if (m) return { W: 400, cajas: { fam: [16, 76, 368, 92], qap: [16, 180, 178, 112], qpo: [206, 180, 178, 112], como: [16, 304, 368, 92] }, yL: 412 };
    return { W: 720, cajas: { fam: [20, 84, 200, 180], qap: [236, 114, 120, 150], qpo: [364, 114, 120, 150], como: [500, 84, 200, 180] }, yL: 292 };
  }
  function svgMapa(api) {
    var m = !!(api && api.movil), G = geo(m), W = G.W, s = '', E = EJ[LAB.i], R = regDe(E.r);
    s += T(W / 2, 30, 'Tipos de conocimiento', { s: 18, c: '#334155' });
    s += T(W / 2, 56, 'Ejemplo: «' + E.txt.replace(/\.$/, '') + '»', { s: m ? 14 : 16, w: 800, c: R.tx });
    if (!m) {
      s += '<rect x="228" y="78" width="264" height="194" rx="12" fill="none" stroke="#64748B" stroke-width="1.5" stroke-dasharray="5 4"/>';
      s += T(360, 100, 'Saber que (proposicional)', { s: 14, w: 700, c: '#334155' });
    }
    REG.forEach(function (r) {
      var b = G.cajas[r.id], act = r === R;
      s += '<g data-id="' + r.id + '" style="cursor:pointer"><rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" rx="10" fill="' + r.pa + '" stroke="' + r.k + '" stroke-width="' + (act ? 3.5 : 1.5) + '"/>';
      var ls = parte(r.id === 'qap' ? 'A priori' : r.id === 'qpo' ? 'A posteriori' : r.corto, m ? 20 : 14);
      ls.forEach(function (l, j) { s += T(b[0] + b[2] / 2, b[1] + 24 + j * 18, l, { s: 15, w: 800, c: r.tx }); });
      parte(r.prueba, m ? 24 : 16).forEach(function (l, j) { s += T(b[0] + b[2] / 2, b[1] + 26 + ls.length * 18 + j * 16, l, { s: 12, w: 600, c: '#475569' }); });
      if (act) {
        var cy = b[1] + b[3] - (m ? 22 : 40);
        s += '<circle cx="' + (b[0] + b[2] / 2) + '" cy="' + cy + '" r="' + (m ? 12 : 16) + '" fill="' + r.k + '" stroke="#FFFFFF" stroke-width="3"/>';
        s += T(b[0] + b[2] / 2, cy + 5, '★', { s: m ? 13 : 16, w: 800, c: '#FFFFFF' });
      }
      s += '</g>';
    });
    var yV = G.yL, ls2 = parte(R.nombre + ': ' + E.por.charAt(0).toLowerCase() + E.por.slice(1), m ? 40 : 76), hV = 30 + ls2.length * 22;
    s += '<rect x="20" y="' + yV + '" width="' + (W - 40) + '" height="' + hV + '" rx="10" fill="#FFFFFF" stroke="' + R.k + '" stroke-width="2.5"/>';
    ls2.forEach(function (l, j) { s += T(W / 2, yV + 28 + j * 22, l, { s: m ? 14 : 15, w: 700, c: R.tx }); });
    var H = yV + hV + 14;
    var al = 'Mapa de tipos de conocimiento con cuatro regiones. El ejemplo «' + E.txt + '» está en ' + R.nombre + '. ' + E.por;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: cuatro losas (el saber que, en dos losas juntas sobre una base) y una esfera que salta a la región del ejemplo */
  var POS3 = { fam: [-3.4, 0], qap: [-0.75, 0], qpo: [0.75, 0], como: [3.4, 0] };
  function escenaMapa(esc, M, api) {
    var RGB = M.color.rgb, d = {};
    esc.agrega(M.caja(10, 0.04, 4, { color: '#F8FAFC', arista: '#CBD5E1', pos: [0, -0.02, 0], selec: false, capa: -2 }));
    esc.agrega(M.caja(3.3, 0.1, 2.8, { color: '#F1F5F9', arista: '#64748B', pos: [0, 0.05, 0], selec: false }));
    REG.forEach(function (r) {
      var p = POS3[r.id], w = (r.id === 'qap' || r.id === 'qpo') ? 1.4 : 2.4, h = (r.id === 'qap' || r.id === 'qpo') ? 0.45 : 0.35;
      esc.agrega(M.caja(w, h, 2.4, { id: r.id, color: r.pa, arista: r.k, pos: [p[0], 0.1 + h / 2, p[1]] }));
      esc.agrega(M.etiqueta([p[0], 0.1 + h, 1.4], r.id === 'qap' ? 'A priori' : r.id === 'qpo' ? 'A posteriori' : r.corto, { selec: false, etqColor: RGB(r.k), etqTexto: r.tx }));
    });
    esc.agrega(M.etiqueta([0, 0.1, -1.75], 'Saber que', { selec: false, etqColor: RGB('#64748B'), etqTexto: '#334155' }));
    d.bola = M.esfera(0.32, 12, 16, { color: '#FFFFFF', arista: '#334155', pos: [0, 1.2, 0], selec: false });
    esc.agrega(d.bola);
    d.pon = function (anima) {
      var R = regDe(EJ[LAB.i].r), p = POS3[R.id], y = (R.id === 'qap' || R.id === 'qpo') ? 0.9 : 0.8;
      d.bola.color = RGB(R.k); d.bola.arista = RGB('#1E293B');
      if (anima && !RMQ && esc.anima) esc.anima(d.bola, { pos: [p[0], y, p[1]] }, 400); else d.bola.pos = [p[0], y, p[1]];
    };
    d.pon(false);
    esc.datos = d;
  }
  function fijaM(anima) {
    var api = FIL.figs && FIL.figs.mapa; if (!api) return;
    if (api.redibuja2d) api.redibuja2d();
    if (api.esc && api.esc.datos) { api.esc.datos.pon(anima); api.esc.pide(); }
  }
  function selM(id, api, origen) {
    if (origen === 'lab') return;
    if (EJ[LAB.i].r === id) return;
    for (var i = 0; i < EJ.length; i++) if (EJ[i].r === id) { if (FIL.labs && FIL.labs.mapa) FIL.labs.mapa.pon(i); break; }
  }
  function modoM(m, api) { if (m === '3d' && api.esc && api.esc.datos) api.esc.datos.pon(false); }
  function labMapa(el) {
    el.innerHTML = '<div class="fil-pi"><label for="tc-s"><b>Elige un ejemplo:</b></label>' +
      '<select id="tc-s" class="form-select my-2">' + EJ.map(function (e, i) { return '<option value="' + i + '"' + (i === LAB.i ? ' selected' : '') + '>' + e.txt + '</option>'; }).join('') + '</select>' +
      '<div class="fil-pi__fb" id="tc-fb" aria-live="polite"></div></div>';
    var s = el.querySelector('#tc-s'), fb = el.querySelector('#tc-fb');
    function pinta() {
      LAB.i = +s.value; var E = EJ[LAB.i], R = regDe(E.r);
      fb.innerHTML = '<b style="color:' + R.k + '">' + R.nombre + '.</b> ' + E.por + ' Prueba de lenguaje: ' + R.prueba + '.';
      fijaM(true);
      if (FIL.figs && FIL.figs.mapa) FIL.figs.mapa.selecciona(R.id, 'lab');
    }
    s.addEventListener('change', pinta);
    FIL.labs = FIL.labs || {};
    FIL.labs.mapa = { estado: LAB, ejemplos: EJ, pon: function (i) { s.value = i; pinta(); } };
    pinta();
  }

  var TIPOS = [
    { id: 'fam', nombre: 'Por familiaridad', color: '#7C3AED' },
    { id: 'que', nombre: 'Saber que', color: '#1D4ED8' },
    { id: 'como', nombre: 'Saber cómo', color: '#B45309' }
  ];

  FIL.pagina({
    area: 'FIL', color: '#1D4ED8',
    hero: { pregunta: '¿Saber andar en bicicleta es saber lo mismo que saber que 2 + 2 = 4?', deco: ['ἐπιστήμη', '✦', 'saber', '◇', '¿?', '∴', 'conocer', '☼'] },
    secciones: [
      {
        id: 'pregunta', nav: '1. La pregunta', apr: 1, titulo: '¿De cuántas maneras se puede saber algo?', color: '#1D4ED8',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: cinco cosas que sabes', h: ['Escribe en tu cuaderno cinco cosas que sabes o conoces, de cualquier tipo: un dato, una persona, un lugar, algo que sabes hacer, una regla de matemáticas.', 'Junto a cada una, escribe cómo la aprendiste. Al final de la página las vas a clasificar.'] },
          { t: 'p', h: 'La temática 1.1 del programa es «Tipos de conocimiento». La unidad pide justificar la diferencia entre los tipos de conocimiento y su relación con los supuestos que los sostienen. Se relaciona con el primer aprendizaje:' },
          { t: 'cita', txt: '1. Analiza las bases epistemológicas de los diversos tipos de conocimiento, su aplicación en los ámbitos personal y comunitario a través de la lectura de textos, análisis filosófico y el diálogo colaborativo.', autor: 'Programa de Temas Selectos de Filosofía I (2024)', obra: 'Unidad 1. Teoría del conocimiento', ref: 'aprendizaje 1', nota: 'Las bases epistemológicas son lo que sostiene un conocimiento: de dónde viene y cómo se justifica.' },
          { t: 'nota', k: 'dato', h: '<b>Lo que ya viste.</b> En Filosofía I (1.5) estudiaste el análisis del conocimiento como creencia verdadera y justificada, las distinciones de Villoro y las teorías de la verdad. Aquí no se repiten: se pregunta por las <b>clases</b> de conocimiento que hay.' }
        ]
      },
      {
        id: 'tres', nav: '2. Tres clases', apr: 1, titulo: 'Conocer, saber que y saber cómo', color: '#7C3AED',
        bloques: [
          { t: 'p', h: 'La <i>Stanford Encyclopedia of Philosophy</i> (SEP) distingue tres clases de conocimiento. El español ayuda a verlas, porque usa dos verbos: <b>conocer</b> y <b>saber</b>.' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '🤝', tit: 'Por familiaridad', tag: 'Conozco a…', color: '#7C3AED', h: 'Trato directo con algo o alguien: conozco a mi abuela, conozco Oaxaca, conozco el sabor del mango.' },
            { ico: '📘', tit: 'Saber que', tag: 'Sé que…', color: '#1D4ED8', h: 'Conocimiento de hechos, que se puede decir con una proposición verdadera o falsa: sé que Turín está en el norte de Italia.' },
            { ico: '🚲', tit: 'Saber cómo', tag: 'Sé (cómo)…', color: '#B45309', h: 'Saber hacer algo: tocar el piano, hacer un pastel, hablar una lengua.' }
          ] },
          { t: 'h', h: 'Russell: familiaridad y descripción' },
          { t: 'p', h: 'En el capítulo V de <i>Los problemas de la filosofía</i> (1912), Bertrand Russell distingue el conocimiento por familiaridad (<i>acquaintance</i>) del conocimiento por descripción.' },
          { t: 'cita', txt: 'Diremos que tenemos familiaridad con cualquier cosa de la que somos conscientes de manera directa.', autor: 'Bertrand Russell', obra: 'Los problemas de la filosofía', ref: '1912, cap. V', nota: 'Traducción de esta página a partir del texto inglés del Project Gutenberg. Para Russell, de lo que tenemos conciencia directa es de los datos de los sentidos: un color, una forma, una dureza.' },
          { t: 'p', h: 'La mesa, en cambio, la conocemos por descripción: «la mesa es "el objeto físico que causa tales y cuales datos de los sentidos"». Y Russell propone un principio:' },
          { t: 'cita', txt: 'Toda proposición que podemos entender debe estar compuesta enteramente de constituyentes con los que tenemos familiaridad.', autor: 'Bertrand Russell', obra: 'Los problemas de la filosofía', ref: '1912, cap. V', nota: 'Traducción de esta página. Así se explica cómo entendemos frases sobre cosas que nunca hemos visto.' }
        ]
      },
      {
        id: 'como', nav: '3. Saber cómo', apr: 1, titulo: 'Saber hacer: Ryle y Polanyi', color: '#B45309',
        bloques: [
          { t: 'p', h: 'Gilbert Ryle (1900-1976) presentó la distinción entre saber cómo y saber que en «Knowing How and Knowing That», su discurso como presidente de la Aristotelian Society (1945), y la desarrolló en <i>El concepto de lo mental</i> (1949).' },
          { t: 'p', h: 'Según la SEP, Ryle ataca la idea de que toda acción inteligente necesita antes una operación teórica, es decir, consultar una regla. Si así fuera, para aplicar la regla haría falta otra regla, y así sin fin:' },
          { t: 'cita', txt: 'Sería una imposibilidad lógica que alguien lograra alguna vez entrar en el círculo.', autor: 'Gilbert Ryle', obra: 'El concepto de lo mental', ref: '1949, p. 19, citado en la SEP', nota: 'Traducción de esta página. Ryle concluye que la inteligencia no se puede definir a partir de lo intelectual.' },
          { t: 'nota', k: 'ojo', h: '<b>El ejemplo de nadar.</b> La SEP cuenta el caso de alguien a quien le dicen «así podrías nadar tú también»: puede conocer esa proposición verdadera y aun así no saber nadar, reprobar la prueba de natación o hundirse.' },
          { t: 'tabla', cab: ['', 'Antiintelectualismo', 'Intelectualismo'], filas: [
            ['Tesis', 'Saber cómo y saber que son dos clases distintas', 'Saber cómo es una forma de saber que'],
            ['Quién', 'Ryle (1949)', 'Stanley y Williamson (2001)'],
            ['Argumento', 'El regreso: aplicar una regla exige otra regla', '«Saber cómo» se analiza como saber la respuesta a «¿cómo se hace?»']
          ], pie: 'Según la SEP, «Knowledge How».' },
          { t: 'h', h: 'Polanyi: lo que no sabemos decir' },
          { t: 'p', h: 'En <i>La dimensión tácita</i> (1966), Michael Polanyi llamó <b>conocimiento tácito</b> al que tenemos sin poder explicarlo del todo. Según la Wikipedia en inglés, sus ejemplos son reconocer una cara entre muchísimas sin saber decir cómo, y andar en bicicleta.' },
          { t: 'cita', txt: 'Podemos saber más de lo que podemos decir.', autor: 'Michael Polanyi', obra: 'La dimensión tácita', ref: '1966, citado en la Wikipedia en inglés', nota: 'Traducción de esta página.' }
        ]
      },
      {
        id: 'apriori', nav: '4. A priori', apr: 2, titulo: 'Dentro del saber que: a priori y a posteriori', color: '#0E7490',
        bloques: [
          { t: 'p', h: 'El saber que se divide según <b>cómo se justifica</b>, lo que conecta con el segundo aprendizaje (criterios de justificación). Según la SEP, la justificación <b>a priori</b> es, en algún sentido, independiente de la experiencia: viene de entender o pensar la proposición. La <b>a posteriori</b> (empírica) requiere observar con los sentidos o mirar hacia dentro de uno mismo.' },
          { t: 'tabla', cab: ['A priori', 'A posteriori'], filas: [
            ['Todos los solteros son hombres no casados', 'Cuánto pagan de impuestos los solteros y los casados'],
            ['2 + 2 = 4', 'Hoy llovió en mi colonia'],
            ['Se justifica pensando', 'Se justifica observando, midiendo o preguntando']
          ], pie: 'Los solteros y la suma son ejemplos de la SEP, «A Priori Justification and Knowledge»; la lluvia es un ejemplo de esta página.' },
          { t: 'cita', txt: 'Conocimiento absolutamente independiente de toda experiencia.', autor: 'Immanuel Kant', obra: 'Crítica de la razón pura', ref: 'citado en la SEP', nota: 'Traducción de esta página. La SEP opina que esa exigencia es demasiado estricta: a veces hace falta experiencia para adquirir los conceptos, aunque luego la justificación no dependa de ella.' },
          { t: 'nota', k: 'dato', h: '<b>¿Sintético a priori?</b> La SEP llama así a las proposiciones que no son verdaderas solo por el significado de sus palabras (no son analíticas) y que, aun así, se pueden conocer a priori. Si existen o no es una de las grandes discusiones de la teoría del conocimiento.' }
        ]
      },
      {
        id: 'figura', nav: '5. Figura y laboratorio', apr: 1, titulo: 'Un mapa de los tipos de conocimiento', color: '#1D4ED8',
        bloques: [
          { t: 'p', h: 'Elige un ejemplo en el laboratorio y mira en qué región del mapa cae. También puedes elegir una región en la lista. Con <b>2D | 3D</b> ves el mapa como losas y una esfera que salta de una a otra.' },
          { t: 'fig', cfg: { id: 'mapa', titulo: 'Tipos de conocimiento', desc: 'Mapa con cuatro regiones: familiaridad, saber que a priori, saber que a posteriori y saber cómo.',
            items: REG.map(function (r) { return { id: r.id, nombre: r.nombre, color: r.k, info: r.info }; }),
            svg: svgMapa, escena: escenaMapa, alSeleccionar: selM, alCambiarModo: modoM, inicial: 'como',
            ayuda: 'Elige una región o un ejemplo del laboratorio.',
            vista: { yaw: 0.3, pitch: 0.55, dist: 10, objetivo: [0, 0.4, 0], distMovil: 12, pitchMovil: 0.6, objetivoMovil: [0, 0.4, 0], autoGiro: 0, aspecto: 0.5, aspectoTableta: 0.6, aspectoMovil: 0.9 },
            pie: 'Clases de conocimiento: SEP, «Knowledge How»; a priori y a posteriori: SEP, «A Priori Justification and Knowledge»; familiaridad: Russell (1912).' } },
          { t: 'lab', tit: 'Laboratorio: ¿dónde cae cada ejemplo?', h: 'Elige un ejemplo de la lista. La figura y el texto muestran su tipo y la prueba de lenguaje.', init: labMapa },
          { t: 'clasifica', tit: 'Laboratorio: clasifica tú', h: 'Clasifica cada frase en una de las tres clases.', cats: TIPOS, items: [
            { txt: 'Sé hacer tortillas a mano.', cat: 'como', por: 'Saber hacer: se muestra haciendo.' },
            { txt: 'Conozco Oaxaca: viví ahí dos años.', cat: 'fam', por: 'Trato directo con el lugar.' },
            { txt: 'Sé que un triángulo tiene tres lados.', cat: 'que', por: 'Un hecho que se dice con una proposición (a priori).' },
            { txt: 'Conozco esa canción.', cat: 'fam', por: 'La he escuchado: familiaridad.' },
            { txt: 'Sé que mañana hay examen.', cat: 'que', por: 'Un hecho (a posteriori: me lo dijeron).' },
            { txt: 'Sé programar en Java.', cat: 'como', por: 'Una habilidad: saber hacer.' }
          ] }
        ]
      },
      {
        id: 'aplica', nav: '6. Aplica', apr: 2, titulo: 'Los tipos de conocimiento en tu vida y en tu comunidad', color: '#7C3AED',
        bloques: [
          { t: 'p', h: 'El aprendizaje pide aplicar estas distinciones en lo personal y lo comunitario. Vuelve a tus cinco cosas del inicio y sigue estos pasos.' },
          { t: 'acordeon', items: [
            { tit: '1. Haz la prueba de lenguaje', h: '¿Se dice mejor con «conozco», con «sé que» o con «sé» + verbo?' },
            { tit: '2. Pregunta cómo se justifica', h: 'Si es saber que: ¿basta con pensarlo (a priori) o hay que observar (a posteriori)?' },
            { tit: '3. Pregunta si lo puedes explicar', h: 'Si es saber cómo: ¿podrías enseñarlo con palabras o solo mostrándolo? Polanyi diría que parte de ese saber es tácito.' },
            { tit: '4. Piensa en tu comunidad', h: '¿Qué saberes de tu familia o tu colonia se transmiten haciendo y no en libros (cocinar, sembrar, reparar)? ¿Qué clase de conocimiento son?' }
          ] },
          { t: 'intenta', tit: 'Actividad final: inventario de saberes', h: ['En equipos, hagan una tabla con diez saberes de su comunidad y clasifíquenlos en las tres clases.', 'Discutan uno que sea difícil de clasificar y escriban por qué: ¿se parece más a la postura de Ryle o a la de Stanley y Williamson?'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Ryle', q: 'Según Ryle, ¿por qué saber cómo no se reduce a consultar reglas?', ops: ['Porque aplicar una regla exigiría otra regla, sin fin', 'Porque las reglas siempre son falsas', 'Porque saber cómo es conocer a una persona', 'Porque solo los animales saben cómo'], ok: 0,
          porOps: ['Exacto: es el argumento del regreso (1949, p. 19).', 'Ryle no dice eso.', 'Eso es conocimiento por familiaridad.', 'Ryle habla de la inteligencia humana.'],
          pasos: [['Recuerda:', '«sería una imposibilidad lógica que alguien lograra alguna vez entrar en el círculo».']] },
        { t: 'opcion', tema: 'A priori', q: '¿Cuál de estas proposiciones se justifica a priori?', ops: ['Todos los solteros son hombres no casados', 'Hoy llovió en mi colonia', 'El agua hierve a 100 °C al nivel del mar', 'Mi abuela nació en Puebla'], ok: 0,
          porOps: ['Exacto: basta entender las palabras.', 'Hay que observar o preguntar.', 'Se sabe por medición.', 'Hay que preguntar o ver un documento.'],
          pasos: [['Criterio:', '¿basta con pensar la proposición, o hay que observar?']] },
        { t: 'vf', tema: 'Fuentes', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'Para Russell, la mesa la conocemos por descripción.', v: true, por: 'Es «el objeto físico que causa tales y cuales datos de los sentidos».' },
          { txt: 'Stanley y Williamson sostienen que saber cómo es una clase de saber que.', v: true, por: 'Es el intelectualismo (2001).' },
          { txt: 'Polanyi decía que sabemos menos de lo que podemos decir.', v: false, por: 'Dijo lo contrario: sabemos más de lo que podemos decir.' },
          { txt: 'Saber que siempre se justifica con la experiencia.', v: false, por: 'Hay saber que a priori.' }
        ], pasos: [['Recuerda:', 'Russell 1912; Stanley y Williamson 2001; Polanyi 1966; a priori.']] },
        { t: 'relaciona', tema: 'Autores', q: 'Relaciona cada autor con su idea.', pares: [['Russell', 'Familiaridad y descripción'], ['Ryle', 'Saber cómo no es saber que'], ['Polanyi', 'Conocimiento tácito'], ['Stanley y Williamson', 'Intelectualismo'], ['Kant', 'Independiente de toda experiencia']],
          pasos: [['Fechas:', 'Russell, 1912; Ryle, 1945 y 1949; Polanyi, 1966; Stanley y Williamson, 2001.']] },
        { t: 'ordena', tema: 'Historia', q: 'Ordena del 1 al 4, del más antiguo al más reciente.', mostrar: ['Polanyi, <i>La dimensión tácita</i>', 'Russell, <i>Los problemas de la filosofía</i>', 'Stanley y Williamson, intelectualismo', 'Ryle, <i>El concepto de lo mental</i>'], orden: [3, 1, 4, 2],
          pasos: [['Fechas:', 'Russell, 1912 → Ryle, 1949 → Polanyi, 1966 → Stanley y Williamson, 2001.']] },
        { t: 'completa', tema: 'Conceptos', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Polanyi: podemos saber más de lo que podemos ______.', r: ['decir'] },
          { l: 'El conocimiento que tenemos sin poder explicarlo se llama ______.', r: ['tacito', 'tácito'] },
          { l: 'La justificación que requiere observar se llama a ______.', r: ['posteriori'] }
        ], pasos: [['Polanyi:', '1966.'], ['SEP:', '«A Priori Justification and Knowledge».']] },
        { t: 'abierta', tema: 'Aplicación', q: 'Tu abuela sabe hacer mole, pero no sabe explicar las cantidades exactas. ¿Qué clase de conocimiento tiene? ¿Es menos conocimiento que el de un libro de recetas?', criterios: ['Identifiqué la clase de conocimiento.', 'Usé a Ryle o a Polanyi.', 'Comparé con el saber que de un libro.', 'Di una postura clara.'],
          por: 'Respuesta modelo: «Tiene saber cómo, y en buena parte es conocimiento tácito: como dice Polanyi, sabe más de lo que puede decir. Para Ryle, ese saber no se reduce a conocer las proposiciones de una receta: alguien podría leer el libro y no saber hacer mole. No es menos conocimiento; es otra clase, que se aprende haciendo junto a quien sabe.»' }
      ]
    },
    glosario: [
      ['Conocimiento por familiaridad', 'Conocimiento directo de algo de lo que somos conscientes, sin pasar por una descripción.', 'Russell (1912), cap. V'],
      ['Conocimiento por descripción', 'Conocimiento de algo a través de una descripción, como «el objeto que causa estos datos de los sentidos».', 'Russell (1912), cap. V'],
      ['Saber que', 'Conocimiento proposicional: de hechos que se dicen con una oración verdadera o falsa.', 'SEP, «Knowledge How»'],
      ['Saber cómo', 'Saber hacer algo; se muestra en la acción.', 'Ryle (1949); SEP'],
      ['Regreso de Ryle', 'Si toda acción inteligente exigiera consultar una regla, aplicar la regla exigiría otra regla, sin fin.', 'Ryle (1949), p. 19'],
      ['Intelectualismo', 'Tesis de que saber cómo es una forma de saber que.', 'Stanley y Williamson (2001), según la SEP'],
      ['Antiintelectualismo', 'Tesis de que saber cómo y saber que son clases distintas de conocimiento.', 'Ryle, según la SEP'],
      ['Conocimiento tácito', 'El que tenemos sin poder decirlo del todo: «podemos saber más de lo que podemos decir».', 'Polanyi (1966)'],
      ['A priori', 'Justificación independiente, en algún sentido, de la experiencia; viene de entender o pensar.', 'SEP, «A Priori Justification and Knowledge»'],
      ['A posteriori', 'Justificación empírica: requiere observar con los sentidos o por introspección.', 'SEP, «A Priori Justification and Knowledge»'],
      ['Analítico', 'Verdadero en virtud del significado de sus palabras.', 'SEP, «A Priori Justification and Knowledge»'],
      ['Sintético a priori', 'Lo que no es analítico y aun así se conoce a priori; su existencia se discute.', 'SEP, «A Priori Justification and Knowledge»']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (julio de 2024). <i>Programas de Estudio 2024</i>, primera edición: Temas Selectos de Filosofía I, unidad 1 (propósito, aprendizajes y temática).',
      '<a href="https://plato.stanford.edu/entries/knowledge-how/" target="_blank" rel="noopener">«Knowledge How»</a>. <i>Stanford Encyclopedia of Philosophy</i>.',
      '<a href="https://plato.stanford.edu/entries/apriori/" target="_blank" rel="noopener">«A Priori Justification and Knowledge»</a>. <i>Stanford Encyclopedia of Philosophy</i>.',
      'Russell, B. (1912). <a href="https://gutenberg.org/cache/epub/5827/pg5827-images.html" target="_blank" rel="noopener"><i>The Problems of Philosophy</i></a>, cap. V. Project Gutenberg.',
      'Ryle, G. (1945). «Knowing How and Knowing That». <i>Proceedings of the Aristotelian Society</i>, 46, 1-16; Ryle, G. (1949). <i>The Concept of Mind</i>. Datos en la Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Gilbert_Ryle" target="_blank" rel="noopener">«Gilbert Ryle»</a>.',
      'Polanyi, M. (1966). <i>The Tacit Dimension</i>. Citado en la Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Tacit_knowledge" target="_blank" rel="noopener">«Tacit knowledge»</a>.'
    ]
  });
})();
