/* TSF1-U1-T03 · 1.3 La verdad y la posverdad (verificación 123)
   HERO: Arendt · Frankfurt · Vosoughi, Roy y Aral · Wineburg y McGrew
   Fuentes comprobadas (sin inventar), leídas el 2026-12-31: programa 2024 de Temas Selectos de Filosofía I (unidad 1:
   aprendizajes y temática «Construcción de la verdad y la posverdad»); M. Passerin d'Entrèves, «Hannah Arendt», SEP,
   §6.5 (verdad racional y verdad de hecho; citas de Between Past and Future, pp. 238 y 241) y resumen de «Truth and
   Politics» en Contemporary Thinkers (The New Yorker, 25 de febrero de 1967); Wikipedia en inglés, «On Bullshit»
   (Frankfurt, 1986 y 2005); MIT News, 8 de marzo de 2018, sobre Vosoughi, Roy y Aral, «The Spread of True and False
   News Online», Science; Stanford Report, 24 de octubre de 2017, sobre Wineburg y McGrew (lectura lateral).
   Las traducciones al español de versiones en otras lenguas son de esta página. No se repite lo de Filosofía I 1.5
   (teorías de la verdad y definición de posverdad de Oxford, 2016). Conserva saltos de línea LF. */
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
     Figura: la carrera hasta 1,500 personas. Según Vosoughi, Roy y Aral (2018), una historia verdadera tardó unas
     seis veces más que una falsa en llegar a 1,500 personas en Twitter. El deslizador avanza el tiempo en unidades
     de lo que tarda la falsa. Solo la proporción (unas seis veces) viene del estudio; el crecimiento parejo de las
     barras es un dibujo de esta página.
     ====================================================================== */
  var NOT = [
    { id: 'falsa', nombre: 'Noticia falsa', k: '#B91C1C', tx: '#991B1B', pa: '#FEE2E2', vel: 1,
      info: '<p><b>Noticia falsa.</b> En el estudio, las historias falsas tenían cerca de un 70 % más de probabilidad de ser retuiteadas que las verdaderas, y llegaban antes a 1,500 personas.</p>' },
    { id: 'verdadera', nombre: 'Noticia verdadera', k: '#047857', tx: '#065F46', pa: '#D1FAE5', vel: 1 / 6,
      info: '<p><b>Noticia verdadera.</b> Tardó, en promedio, unas seis veces más en llegar a 1,500 personas. Al quitar los bots la diferencia seguía: la difunden sobre todo las personas.</p>' }
  ];
  var LAB = { t: 1, sel: 'falsa' };
  function gente(n) { return Math.min(1500, Math.round(1500 * n.vel * LAB.t)); }
  function svgCarrera(api) {
    var m = !!(api && api.movil), W = m ? 400 : 720, s = '', S = NOT.filter(function (n) { return n.id === LAB.sel; })[0] || NOT[0];
    s += T(W / 2, 30, 'La carrera hasta 1,500 personas', { s: 18, c: '#334155' });
    s += T(W / 2, 54, 'Tiempo: ' + LAB.t.toFixed(1).replace('.0', '') + ' × lo que tarda la falsa', { s: m ? 14 : 15, w: 700, c: '#334155' });
    var x0 = m ? 20 : 170, x1 = W - (m ? 20 : 70), L = x1 - x0, y0 = m ? 80 : 84;
    NOT.forEach(function (n, i) {
      var y = y0 + i * (m ? 96 : 84), g = gente(n), w = L * g / 1500, sel = n === S;
      s += '<g data-id="' + n.id + '" style="cursor:pointer">';
      if (m) s += T(x0, y + 16, n.nombre, { s: 15, w: 800, c: n.tx, a: 'start' });
      else s += T(x0 - 14, y + 34, n.nombre, { s: 15, w: 800, c: n.tx, a: 'end' });
      var yb = m ? y + 26 : y + 10;
      s += '<rect x="' + x0 + '" y="' + yb + '" width="' + L + '" height="40" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>';
      s += '<rect x="' + x0 + '" y="' + yb + '" width="' + Math.max(0, w).toFixed(1) + '" height="40" rx="8" fill="' + n.pa + '" stroke="' + n.k + '" stroke-width="' + (sel ? 3 : 2) + '"/>';
      s += T(x0 + Math.max(w, 70) - 8, yb + 26, g.toLocaleString('en-US') + (g >= 1500 ? ' ✓' : ''), { s: 14, w: 800, c: n.tx, a: 'end' });
      s += '</g>';
    });
    var yM = y0 + 2 * (m ? 96 : 84) + (m ? 8 : 4);
    s += '<line x1="' + x1 + '" y1="' + (y0 + (m ? 20 : 4)) + '" x2="' + x1 + '" y2="' + (yM - 10) + '" stroke="#334155" stroke-width="2" stroke-dasharray="5 4"/>';
    s += T(x1, yM + 6, 'Meta: 1,500', { s: 13, w: 700, c: '#334155', a: 'end' });
    var yV = yM + 22, cu = S.info.replace(/<[^>]+>/g, '').replace(/^[^.]+\.\s*/, ''), txt = S.nombre + ': ' + cu.charAt(0).toLowerCase() + cu.slice(1), ls = parte(txt, m ? 40 : 76), hV = 30 + ls.length * 22;
    s += '<rect x="20" y="' + yV + '" width="' + (W - 40) + '" height="' + hV + '" rx="10" fill="#FFFFFF" stroke="' + S.k + '" stroke-width="2.5"/>';
    ls.forEach(function (l, j) { s += T(W / 2, yV + 28 + j * 22, l, { s: m ? 13 : 15, w: 700, c: S.tx }); });
    var H = yV + hV + 14;
    var al = 'Dos barras avanzan hacia 1,500 personas. Falsa: ' + gente(NOT[0]) + '; verdadera: ' + gente(NOT[1]) + '. La verdadera tarda unas seis veces más.';
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: dos columnas que crecen hacia una placa de meta (1,500 personas) */
  function escenaCarrera(esc, M, api) {
    var RGB = M.color.rgb, d = { col: [] }, HM = 3.6;
    esc.agrega(M.caja(6, 0.04, 4, { color: '#F8FAFC', arista: '#CBD5E1', pos: [0, -0.02, 0], selec: false, capa: -2 }));
    esc.agrega(M.caja(4.6, 0.04, 2.2, { color: '#E2E8F0', arista: '#334155', pos: [0, HM, 0], selec: false, alfa: 0.35 }));
    esc.agrega(M.etiqueta([2.5, HM, 0], 'Meta: 1,500', { selec: false, etqColor: RGB('#334155'), etqTexto: '#334155' }));
    NOT.forEach(function (n, i) {
      var x = i ? 1.1 : -1.1, h = Math.max(0.02, HM * gente(n) / 1500);
      var c = M.cilindro(0.55, 0.55, 1, 22, { id: n.id, color: n.pa, arista: n.k, pos: [x, h / 2, 0], esc: [1, h, 1] });
      esc.agrega(c); esc.agrega(M.etiqueta([x, 0, 1.1], n.nombre, { selec: false, etqColor: RGB(n.k), etqTexto: n.tx }));
      d.col.push({ n: n, c: c, x: x });
    });
    d.pon = function (anima) {
      d.col.forEach(function (o) {
        var h = Math.max(0.02, HM * gente(o.n) / 1500);
        if (anima && !RMQ && esc.anima) esc.anima(o.c, { pos: [o.x, h / 2, 0], esc: [1, h, 1] }, 300); else { o.c.pos = [o.x, h / 2, 0]; o.c.esc = [1, h, 1]; }
      });
    };
    d.pon(false);
    esc.datos = d;
  }
  function fijaC(anima) {
    var api = FIL.figs && FIL.figs.carrera; if (!api) return;
    if (api.redibuja2d) api.redibuja2d();
    if (api.esc && api.esc.datos) { api.esc.datos.pon(anima); api.esc.pide(); }
  }
  function selC(id, api) { if (NOT.some(function (n) { return n.id === id; })) { LAB.sel = id; if (api && api.redibuja2d) api.redibuja2d(); } }
  function modoC(m, api) { if (m === '3d' && api.esc && api.esc.datos) api.esc.datos.pon(false); }
  function labCarrera(el) {
    el.innerHTML = '<div class="fil-pi"><label for="car-r"><b>Tiempo transcurrido:</b> <output id="car-o">' + LAB.t + '</output> veces lo que tarda la noticia falsa</label>' +
      '<input type="range" id="car-r" min="0" max="6" step="0.5" value="' + LAB.t + '" class="form-range" aria-describedby="car-fb">' +
      '<div class="fil-pi__fb" id="car-fb" aria-live="polite"></div></div>';
    var r = el.querySelector('#car-r'), o = el.querySelector('#car-o'), fb = el.querySelector('#car-fb');
    function pinta() {
      LAB.t = +r.value; o.textContent = String(LAB.t);
      var f = gente(NOT[0]), v = gente(NOT[1]);
      fb.innerHTML = '<b>Falsa:</b> ' + f.toLocaleString('en-US') + ' personas · <b>Verdadera:</b> ' + v.toLocaleString('en-US') + ' personas. ' +
        (v >= 1500 ? 'Las dos llegaron; la verdadera tardó unas seis veces más.' : f >= 1500 ? 'La falsa ya llegó a la meta y la verdadera sigue en camino.' : 'Ninguna ha llegado todavía.');
      fijaC(true);
    }
    r.addEventListener('input', pinta);
    FIL.labs = FIL.labs || {};
    FIL.labs.carrera = { estado: LAB, gente: gente, pon: function (t) { r.value = t; pinta(); } };
    pinta();
  }

  var HABLA = [
    { id: 'hon', nombre: 'Honesto', color: '#047857' },
    { id: 'men', nombre: 'Mentiroso', color: '#B91C1C' },
    { id: 'cha', nombre: 'Charlatán', color: '#B45309' }
  ];

  FIL.pagina({
    area: 'FIL', color: '#B91C1C',
    hero: { pregunta: 'Si una mentira corre más rápido que la verdad, ¿qué podemos hacer?', deco: ['ἀλήθεια', '✦', 'hecho', '◇', '¿?', '∴', 'dato', '☼'] },
    secciones: [
      {
        id: 'pregunta', nav: '1. La pregunta', apr: 2, titulo: '¿Se construye la verdad?', color: '#B91C1C',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: la última noticia que compartiste', h: ['Piensa en la última noticia, imagen o video que compartiste o reenviaste. ¿Revisaste de dónde venía? ¿Por qué la compartiste?', 'Escríbelo en tu cuaderno. Al final de la página lo revisarás con un método de verificadores profesionales.'] },
          { t: 'p', h: 'La temática 1.3 del programa es «Construcción de la verdad y la posverdad». No pregunta solo qué es la verdad, sino cómo se establece entre muchas personas y qué pasa cuando deja de importar. Se relaciona con el segundo aprendizaje:' },
          { t: 'cita', txt: '2. Aplica criterios de justificación de las creencias en la construcción del conocimiento a través del diálogo, la reflexión, escritura y lectura de textos filosóficos.', autor: 'Programa de Temas Selectos de Filosofía I (2024)', obra: 'Unidad 1. Teoría del conocimiento', ref: 'aprendizaje 2', nota: 'La verdad de los hechos se construye en común: con testimonios, pruebas y verificación.' },
          { t: 'nota', k: 'dato', h: '<b>Lo que ya viste.</b> En Filosofía I (1.5) estudiaste las teorías de la verdad (correspondencia, coherencia, pragmatismo, Tarski) y la definición de posverdad de Oxford (2016). Aquí se estudia la verdad en la vida pública: la de los hechos, la de quien no le importa la verdad y la de las redes.' }
        ]
      },
      {
        id: 'arendt', nav: '2. Arendt', apr: 2, titulo: 'Arendt: verdad de razón y verdad de hecho', color: '#0F766E',
        bloques: [
          { t: 'p', h: 'Hannah Arendt publicó «Verdad y política» en <i>The New Yorker</i> el 25 de febrero de 1967; el ensayo está en su libro <i>Entre el pasado y el futuro</i>. Según la <i>Stanford Encyclopedia of Philosophy</i> (SEP), distingue dos clases de verdad.' },
          { t: 'tabla', cab: ['', 'Verdad de razón', 'Verdad de hecho'], filas: [
            ['Dónde', 'Lógica, matemáticas, ciencias estrictas', 'Acontecimientos en que participan muchas personas'],
            ['Cómo se establece', 'Obliga a asentir: no deja lugar al debate', 'Por testimonios'],
            ['Relación con la política', 'Antipolítica, según Arendt', '«Política por naturaleza»']
          ], pie: 'Según la SEP, «Hannah Arendt», §6.5.' },
          { t: 'cita', txt: 'La libertad de opinión es una farsa a menos que se garantice la información sobre los hechos y que los hechos mismos no estén en disputa.', autor: 'Hannah Arendt', obra: 'Verdad y política', ref: 'Entre el pasado y el futuro, p. 238, citado en la SEP', nota: 'Traducción de esta página. Para Arendt, la opinión no es una verdad defectuosa: se forma deliberando con otros, pero los hechos la informan.' },
          { t: 'p', h: 'Por eso la verdad de hecho es frágil: un resumen del ensayo advierte que las verdades de hecho incómodas se transforman, consciente o inconscientemente, en opiniones. Lo que fue un registro histórico pasa a ser «cuestión de opinión».' },
          { t: 'cita', txt: 'La verdad de hecho, como toda otra verdad, exige perentoriamente ser reconocida y excluye el debate.', autor: 'Hannah Arendt', obra: 'Verdad y política', ref: 'Entre el pasado y el futuro, p. 241, citado en la SEP', nota: 'Traducción de esta página.' }
        ]
      },
      {
        id: 'frankfurt', nav: '3. Frankfurt', apr: 1, titulo: 'Frankfurt: peor que la mentira', color: '#B45309',
        bloques: [
          { t: 'p', h: 'En 1986 el filósofo Harry Frankfurt publicó el ensayo «On Bullshit» en <i>Raritan Quarterly Review</i>; en 2005 Princeton University Press lo reeditó como libro. Aquí traducimos <i>bullshit</i> como <b>charlatanería</b>: hablar para convencer sin que importe si lo dicho es verdad.' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '✅', tit: 'Honesto', tag: 'Le importa la verdad', color: '#047857', h: 'Dice lo que cree verdadero.' },
            { ico: '🎭', tit: 'Mentiroso', tag: 'Le importa la verdad', color: '#B91C1C', h: 'Conoce o cree conocer la verdad y trabaja para ocultarla.' },
            { ico: '🗯', tit: 'Charlatán', tag: 'No le importa la verdad', color: '#B45309', h: 'Solo quiere convencer o impresionar; la verdad le es indiferente.' }
          ] },
          { t: 'cita', txt: 'La charlatanería es un enemigo de la verdad mayor que las mentiras.', autor: 'Harry Frankfurt', obra: 'On Bullshit', ref: 'citado en la Wikipedia en inglés', nota: 'Traducción de esta página. El mentiroso todavía depende de la verdad para ocultarla; al charlatán no le importa.' },
          { t: 'nota', k: 'ojo', h: '<b>Una crítica.</b> Según la Wikipedia en inglés, hay quien considera demasiado simple la definición de Frankfurt, y otros la han aplicado a los programas de chat que generan textos verosímiles sin comprobarlos.' }
        ]
      },
      {
        id: 'redes', nav: '4. Redes', apr: 1, titulo: '¿Corre más rápido lo falso?', color: '#B91C1C',
        bloques: [
          { t: 'p', h: 'El 8 de marzo de 2018, Soroush Vosoughi, Deb Roy y Sinan Aral, del MIT, publicaron en <i>Science</i> «La difusión de noticias verdaderas y falsas en internet». Estudiaron unas 126,000 cascadas de noticias en Twitter, de 2006 a 2017, retuiteadas más de 4.5 millones de veces por unos 3 millones de personas.' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '🔁', tit: '70 % más', tag: 'Retuits', color: '#B91C1C', h: 'Las historias falsas tenían cerca de un 70 % más de probabilidad de ser retuiteadas.' },
            { ico: '⏱', tit: 'Seis veces', tag: 'Hasta 1,500 personas', color: '#047857', h: 'Las verdaderas tardaron unas seis veces más en llegar a 1,500 personas.' },
            { ico: '🧑', tit: 'Personas, no bots', tag: 'Responsables', color: '#7C3AED', h: 'Al quitar los bots, la diferencia seguía: la difunden sobre todo las personas.' }
          ] },
          { t: 'p', h: 'La verdad de cada historia la decidieron seis organizaciones de verificación, que coincidían en más del 95 % de los casos. La política fue la categoría más grande y la de mayor diferencia. Los autores proponen la hipótesis de la novedad (lo falso sorprende más), pero advierten que no pueden afirmar que la novedad cause por sí sola los retuits.' }
        ]
      },
      {
        id: 'figura', nav: '5. Figura y laboratorio', apr: 1, titulo: 'La carrera de una noticia', color: '#0F766E',
        bloques: [
          { t: 'p', h: 'Mueve el tiempo en el laboratorio y mira cuántas personas alcanza cada noticia. Elige una barra para leer su dato. Con <b>2D | 3D</b> ves dos columnas que crecen hacia la meta. Solo la proporción (unas seis veces) viene del estudio; que las barras crezcan parejo es una simplificación de esta página.' },
          { t: 'fig', cfg: { id: 'carrera', titulo: 'La carrera hasta 1,500 personas', desc: 'Dos barras, noticia falsa y noticia verdadera, avanzan hacia 1,500 personas; la verdadera tarda unas seis veces más.',
            items: NOT.map(function (n) { return { id: n.id, nombre: n.nombre, color: n.k, info: n.info }; }),
            svg: svgCarrera, escena: escenaCarrera, alSeleccionar: selC, alCambiarModo: modoC, inicial: 'falsa',
            ayuda: 'Elige una noticia o mueve el tiempo del laboratorio.',
            vista: { yaw: 0.35, pitch: 0.35, dist: 9, objetivo: [0, 1.7, 0], distMovil: 11, pitchMovil: 0.4, objetivoMovil: [0, 1.7, 0], autoGiro: 0, aspecto: 0.55, aspectoTableta: 0.65, aspectoMovil: 0.95 },
            pie: 'Datos: Vosoughi, Roy y Aral, Science (2018), según MIT News (8 de marzo de 2018).' } },
          { t: 'lab', tit: 'Laboratorio: avanza el tiempo', h: 'Mueve el deslizador de 0 a 6. En 1 llega la falsa; en 6, la verdadera.', init: labCarrera },
          { t: 'clasifica', tit: 'Laboratorio: ¿honesto, mentiroso o charlatán?', h: 'Clasifica cada caso según la actitud ante la verdad que describe Frankfurt.', cats: HABLA, items: [
            { txt: 'Un vendedor sabe que el producto falla y jura que nunca falla.', cat: 'men', por: 'Conoce la verdad y la oculta.' },
            { txt: 'Un influencer opina de vacunas sin haber leído nada, solo para ganar seguidores.', cat: 'cha', por: 'La verdad le es indiferente: quiere impresionar.' },
            { txt: 'Una maestra corrige un dato que dio mal en clase.', cat: 'hon', por: 'Le importa decir lo verdadero.' },
            { txt: 'Un alumno inventa datos para que su exposición suene bien, sin saber si son ciertos.', cat: 'cha', por: 'No sabe ni le importa si son ciertos.' },
            { txt: 'Alguien niega haber roto el vidrio, aunque sabe que fue él.', cat: 'men', por: 'Oculta la verdad que conoce.' },
            { txt: 'Un periodista publica solo lo que pudo confirmar con dos fuentes.', cat: 'hon', por: 'Ajusta lo que dice a lo que comprobó.' }
          ] }
        ]
      },
      {
        id: 'verificar', nav: '6. Verifica', apr: 2, titulo: 'Leer como verificador: la lectura lateral', color: '#7C3AED',
        bloques: [
          { t: 'p', h: 'Según el Stanford Report (24 de octubre de 2017), Sam Wineburg y Sarah McGrew compararon a 10 historiadores con doctorado, 10 verificadores profesionales de medios y 25 estudiantes de Stanford al evaluar sitios de internet. Los verificadores fueron los más rápidos y certeros: leían <b>lateralmente</b>, es decir, salían pronto del sitio y abrían otras pestañas para saber quién estaba detrás. Historiadores y estudiantes leían verticalmente, dentro del mismo sitio, y se dejaban engañar por un diseño profesional o referencias de apariencia académica.' },
          { t: 'acordeon', items: [
            { tit: '1. Detente', h: 'Antes de compartir, pregúntate si la noticia te provoca sorpresa o enojo: lo falso suele sorprender más (Vosoughi y otros, 2018).' },
            { tit: '2. Sal del sitio', h: 'Abre otra pestaña y busca quién publica, quién lo financia y qué dicen otros de esa fuente (lectura lateral).' },
            { tit: '3. Distingue hecho y opinión', h: '¿Es un hecho que se puede comprobar con testimonios y pruebas, o una opinión? Arendt pediría no convertir hechos en opiniones.' },
            { tit: '4. Pregunta por la actitud', h: '¿Quien lo dice cuida la verdad, la oculta o le es indiferente (Frankfurt)?' }
          ] },
          { t: 'intenta', tit: 'Actividad final: verifica tu noticia', h: ['Aplica los cuatro pasos a la noticia que recordaste al inicio.', 'Escribe media cuartilla: ¿era un hecho o una opinión? ¿Quién estaba detrás? ¿La volverías a compartir?'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Frankfurt', q: 'Según Frankfurt, ¿en qué se distingue el charlatán del mentiroso?', ops: ['Al charlatán no le importa la verdad; el mentiroso la conoce y la oculta', 'El charlatán siempre dice cosas falsas', 'El mentiroso no sabe la verdad', 'No hay diferencia'], ok: 0,
          porOps: ['Exacto: por eso es un enemigo mayor de la verdad.', 'Puede decir cosas verdaderas por casualidad: no le importa.', 'El mentiroso sí cree conocerla.', 'Frankfurt los distingue.'],
          pasos: [['Clave:', 'indiferencia ante la verdad.']] },
        { t: 'opcion', tema: 'Arendt', q: 'Para Arendt, ¿cómo se establece la verdad de hecho?', ops: ['Por testimonios', 'Por demostración matemática', 'Por votación', 'Por la opinión de la mayoría'], ok: 0,
          porOps: ['Exacto: trata de acontecimientos con muchas personas.', 'Eso es la verdad de razón.', 'Los hechos no se votan.', 'La opinión se informa por los hechos, no al revés.'],
          pasos: [['SEP:', '§6.5.']] },
        { t: 'vf', tema: 'Fuentes', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'Según Vosoughi y otros, los bots son los principales responsables de difundir noticias falsas.', v: false, por: 'Al quitar los bots la diferencia seguía: son sobre todo las personas.' },
          { txt: 'Las noticias verdaderas tardaron unas seis veces más en llegar a 1,500 personas.', v: true, por: 'Science, 2018.' },
          { txt: 'En el estudio de Wineburg y McGrew, los historiadores fueron los más certeros.', v: false, por: 'Fueron los verificadores.' },
          { txt: '«Verdad y política» se publicó en The New Yorker en 1967.', v: true, por: '25 de febrero de 1967.' }
        ], pasos: [['Recuerda:', 'personas, no bots; seis veces; verificadores; 1967.']] },
        { t: 'relaciona', tema: 'Autores', q: 'Relaciona cada autor con su idea.', pares: [['Arendt', 'Verdad de hecho y opinión'], ['Frankfurt', 'Charlatanería'], ['Vosoughi, Roy y Aral', 'Lo falso se difunde más rápido'], ['Wineburg y McGrew', 'Lectura lateral']],
          pasos: [['Fechas:', 'Arendt, 1967; Frankfurt, 1986; Wineburg y McGrew, 2017; Vosoughi y otros, 2018.']] },
        { t: 'ordena', tema: 'Historia', q: 'Ordena del 1 al 4, del más antiguo al más reciente.', mostrar: ['Estudio de Science sobre noticias falsas', '«On Bullshit» en Raritan', '«Verdad y política» en The New Yorker', 'Estudio de la lectura lateral'], orden: [4, 2, 1, 3],
          pasos: [['Fechas:', '1967 → 1986 → 2017 → 2018.']] },
        { t: 'completa', tema: 'Conceptos', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Arendt: la libertad de opinión es una ______ si no se garantiza la información sobre los hechos.', r: ['farsa'] },
          { l: 'Leer saliendo del sitio para ver quién está detrás se llama lectura ______.', r: ['lateral'] },
          { l: 'Las noticias falsas tenían cerca de un ______ % más de probabilidad de ser retuiteadas.', r: ['70'] }
        ], pasos: [['Arendt:', 'p. 238.'], ['Wineburg y McGrew:', '2017.'], ['Science:', '2018.']] },
        { t: 'abierta', tema: 'Posverdad', q: 'Alguien dice: «Cada quien tiene su verdad». ¿Vale eso para los hechos? Responde con Arendt y con un ejemplo.', criterios: ['Distinguí verdad de hecho y opinión.', 'Usé la cita de Arendt sobre la libertad de opinión.', 'Di un ejemplo concreto.', 'Tomé una postura clara.'],
          por: 'Respuesta modelo: «No para los hechos. Cada quien puede tener su opinión sobre si una ley es buena, pero si la ley se aprobó o no es un hecho que se establece con testimonios y documentos. Arendt dice que la libertad de opinión es una farsa si los hechos están en disputa: si cada quien tiene "su verdad" sobre los hechos, ya no podemos discutir nuestras opiniones.»' }
      ]
    },
    glosario: [
      ['Verdad de razón', 'Para Arendt, la de la lógica, las matemáticas y las ciencias estrictas: obliga a asentir y no deja lugar al debate.', 'Arendt, según la SEP'],
      ['Verdad de hecho', 'Para Arendt, la de los acontecimientos en que participan muchas personas; se establece por testimonios.', 'Arendt, según la SEP'],
      ['Opinión (Arendt)', 'Forma de conocimiento que se forma deliberando con otros; los hechos la informan.', 'Arendt, según la SEP'],
      ['Mentira', 'Ocultar la verdad que uno conoce o cree conocer.', 'Frankfurt, según la Wikipedia'],
      ['Charlatanería', 'Traducción de esta página para «bullshit»: hablar para convencer sin que importe la verdad.', 'Frankfurt (1986)'],
      ['Posverdad', 'Situación en que los hechos pesan menos que las emociones y creencias en la opinión pública (ver Filosofía I 1.5).', 'Oxford Dictionaries (2016)'],
      ['Cascada', 'En el estudio de Science, la cadena de retuits que parte de una publicación.', 'Vosoughi, Roy y Aral (2018)'],
      ['Hipótesis de la novedad', 'Lo falso parece más nuevo y la gente comparte lo nuevo; los autores no afirman que sea la causa única.', 'Vosoughi, Roy y Aral (2018)'],
      ['Verificación', 'Comprobar la verdad de una afirmación; en el estudio, la hicieron seis organizaciones.', 'MIT News (2018)'],
      ['Lectura lateral', 'Salir del sitio y abrir otras pestañas para saber quién está detrás de una información.', 'Wineburg y McGrew (2017)'],
      ['Lectura vertical', 'Evaluar un sitio quedándose dentro de él; engaña con diseños y referencias.', 'Wineburg y McGrew (2017)'],
      ['Testimonio', 'Relato de quien presenció un hecho; base de la verdad de hecho.', 'Arendt, según la SEP']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (julio de 2024). <i>Programas de Estudio 2024</i>, primera edición: Temas Selectos de Filosofía I, unidad 1 (aprendizajes y temática).',
      'Passerin d\'Entrèves, M. <a href="https://plato.stanford.edu/entries/arendt/" target="_blank" rel="noopener">«Hannah Arendt»</a>, §6.5. <i>Stanford Encyclopedia of Philosophy</i>. Resumen de «Truth and Politics» (The New Yorker, 25 de febrero de 1967) en <a href="https://contemporarythinkers.org/hannah-arendt/essay/truth-politics/" target="_blank" rel="noopener">Contemporary Thinkers</a>.',
      'Frankfurt, H. (1986). «On Bullshit». <i>Raritan Quarterly Review</i>; libro: Princeton University Press, 2005. Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/On_Bullshit" target="_blank" rel="noopener">«On Bullshit»</a>.',
      'Vosoughi, S., Roy, D. y Aral, S. (2018). «The Spread of True and False News Online». <i>Science</i>. Resumen en <a href="https://news.mit.edu/2018/study-twitter-false-news-travels-faster-true-stories-0308" target="_blank" rel="noopener">MIT News (8 de marzo de 2018)</a>.',
      'Stanford Report (24 de octubre de 2017). <a href="https://news.stanford.edu/stories/2017/10/fact-checkers-outperform-historians-evaluating-online-information" target="_blank" rel="noopener">Nota sobre el estudio de Wineburg y McGrew</a>.'
    ]
  });
})();
