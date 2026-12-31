/* TSF1-U2-T01 · 2.1 Ciencia, tecnología y humanidades (verificación 123)
   HERO: Aristóteles · Heidegger · Snow · Leavis
   Fuentes comprobadas (sin inventar), leídas el 2026-12-31: programa 2024 de Temas Selectos de Filosofía I (unidad 2:
   propósito, aprendizajes y temática «Diferencia entre ciencia, tecnología y humanidades»); SEP, «Episteme and Techne»
   (Ética nicomaquea VI, 1139b15-30 y 1140a1-20; matiz sobre la medicina); Wikipedia en inglés, «The Question
   Concerning Technology» (Heidegger: conferencia de Bremen de 1949, ensayo de 1954; poiesis, provocación, existencias,
   Gestell, el Rin, el guardabosques, el peligro y el arte); Wikipedia en inglés, «The Two Cultures» (Snow, conferencia
   Rede, 7 de mayo de 1959; segunda ley de la termodinámica y Shakespeare; respuesta de Leavis, 1962).
   Las traducciones al español de versiones en otras lenguas son de esta página. Los casos del laboratorio y sus
   preguntas son de esta página. No se repite lo de Filosofía I (Bacon, Marcuse) ni de Filosofía II U1 (Jonas, ética
   ambiental). Conserva saltos de línea LF. */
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
     Figura: tres preguntas ante un mismo caso. Un triángulo con ciencia (conocer por qué), tecnología (cómo hacer)
     y humanidades (qué sentido tiene y para quién). El laboratorio cambia el caso; las preguntas son de esta página.
     ====================================================================== */
  var VER = [
    { id: 'ciencia', nombre: 'Ciencia', k: '#1D4ED8', tx: '#1E40AF', pa: '#DBEAFE', lema: '¿Por qué ocurre?',
      info: '<p><b>Ciencia.</b> Busca conocer por qué las cosas son como son. Aristóteles llamaba <i>epistéme</i> al saber de lo que no puede ser de otro modo, que se demuestra a partir de primeros principios.</p>' },
    { id: 'tecnologia', nombre: 'Tecnología', k: '#B45309', tx: '#92400E', pa: '#FEF3C7', lema: '¿Cómo se hace?',
      info: '<p><b>Tecnología.</b> Produce algo. Aristóteles llamaba <i>téchne</i> a la disposición para hacer con razonamiento verdadero; su fin es un producto distinto de la actividad.</p>' },
    { id: 'humanidades', nombre: 'Humanidades', k: '#7C3AED', tx: '#5B21B6', pa: '#EDE9FE', lema: '¿Qué sentido tiene?',
      info: '<p><b>Humanidades.</b> Preguntan por el sentido, los valores y la historia de lo que hacemos. Snow advirtió en 1959 que la cultura científica y la de las humanidades se habían separado.</p>' }
  ];
  var CASOS = [
    { nombre: 'Una vacuna', q: { ciencia: '¿Cómo responde el sistema inmune a un virus?', tecnologia: '¿Cómo se fabrica, se conserva y se distribuye?', humanidades: '¿Quién la recibe primero y por qué?' } },
    { nombre: 'Una presa en un río', q: { ciencia: '¿Cuánta agua lleva el río y qué vive en él?', tecnologia: '¿Cómo se convierte la corriente en electricidad?', humanidades: '¿Qué pierden los pueblos de la ribera? ¿Es el río solo energía?' } },
    { nombre: 'Un teléfono celular', q: { ciencia: '¿Cómo viajan las ondas de radio?', tecnologia: '¿Cómo caben antena, batería y pantalla en la mano?', humanidades: '¿Cómo cambia nuestra manera de conversar y de estar juntos?' } },
    { nombre: 'Un traductor automático', q: { ciencia: '¿Qué regularidades tienen las lenguas?', tecnologia: '¿Cómo se entrena un programa con millones de textos?', humanidades: '¿Qué se pierde de un poema al traducirlo así?' } }
  ];
  var LAB = { c: 1, sel: 'humanidades' };
  function geoT(m) {
    return m ? { W: 400, P: { ciencia: [200, 144], tecnologia: [100, 324], humanidades: [300, 324] }, bw: 180, bh: 136, yV: 408 }
      : { W: 720, P: { ciencia: [360, 110], tecnologia: [170, 300], humanidades: [550, 300] }, bw: 250, bh: 96, yV: 370 };
  }
  function svgTri(api) {
    var m = !!(api && api.movil), G = geoT(m), W = G.W, s = '', C = CASOS[LAB.c], S = VER.filter(function (v) { return v.id === LAB.sel; })[0] || VER[2];
    s += T(W / 2, 30, 'Tres preguntas ante un caso', { s: 18, c: '#334155' });
    s += T(W / 2, 54, 'Caso: ' + C.nombre, { s: m ? 15 : 16, w: 800, c: '#334155' });
    var P = G.P;
    s += '<polygon points="' + [P.ciencia, P.tecnologia, P.humanidades].map(function (p) { return p.join(','); }).join(' ') + '" fill="none" stroke="#CBD5E1" stroke-width="3" stroke-dasharray="8 6"/>';
    VER.forEach(function (v) {
      var p = P[v.id], act = v === S, x = Math.max(8, Math.min(W - G.bw - 8, p[0] - G.bw / 2)), y = p[1] - G.bh / 2;
      s += '<g data-id="' + v.id + '" style="cursor:pointer"><rect x="' + x + '" y="' + y + '" width="' + G.bw + '" height="' + G.bh + '" rx="12" fill="' + v.pa + '" stroke="' + v.k + '" stroke-width="' + (act ? 3.5 : 1.5) + '"/>';
      if (m) { s += T(x + G.bw / 2, y + 22, v.nombre, { s: 14, w: 800, c: v.tx }) + T(x + G.bw / 2, y + 40, v.lema, { s: 12, w: 700, c: v.tx }); }
      else s += T(x + G.bw / 2, y + 22, v.nombre + ' · ' + v.lema, { s: 14, w: 800, c: v.tx });
      parte(C.q[v.id], m ? 20 : 32).forEach(function (l, j) { s += T(x + G.bw / 2, y + (m ? 64 : 46) + j * 18, l, { s: m ? 13 : 14, w: 600, c: '#334155' }); });
      s += '</g>';
    });
    var yV = G.yV, ls = parte(S.info.replace(/<[^>]+>/g, ''), m ? 40 : 76), hV = 30 + ls.length * 22;
    s += '<rect x="20" y="' + yV + '" width="' + (W - 40) + '" height="' + hV + '" rx="10" fill="#FFFFFF" stroke="' + S.k + '" stroke-width="2.5"/>';
    ls.forEach(function (l, j) { s += T(W / 2, yV + 28 + j * 22, l, { s: m ? 13 : 15, w: 700, c: S.tx }); });
    var H = yV + hV + 14;
    var al = 'Triángulo con ciencia, tecnología y humanidades ante el caso ' + C.nombre + '. ' + VER.map(function (v) { return v.nombre + ': ' + C.q[v.id]; }).join(' ');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: tres columnas en triángulo, unidas por barras; un objeto central representa el caso */
  function escenaTri(esc, M, api) {
    var RGB = M.color.rgb, d = {}, Pp = { ciencia: [0, -1.8], tecnologia: [-2, 1.4], humanidades: [2, 1.4] };
    esc.agrega(M.caja(7, 0.04, 6, { color: '#F8FAFC', arista: '#CBD5E1', pos: [0, -0.02, 0], selec: false, capa: -2 }));
    VER.forEach(function (v) {
      var p = Pp[v.id];
      esc.agrega(M.cilindro(0.55, 0.55, 1.6, 20, { id: v.id, color: v.pa, arista: v.k, pos: [p[0], 0.8, p[1]] }));
      esc.agrega(M.etiqueta([p[0], 1.8, p[1]], v.nombre, { selec: false, etqColor: RGB(v.k), etqTexto: v.tx }));
    });
    [['ciencia', 'tecnologia'], ['tecnologia', 'humanidades'], ['humanidades', 'ciencia']].forEach(function (par) {
      var a = Pp[par[0]], b = Pp[par[1]];
      esc.agrega(M.linea([[a[0], 0.3, a[1]], [b[0], 0.3, b[1]]], { color: '#94A3B8', selec: false }));
    });
    d.obj = M.caja(0.8, 0.8, 0.8, { color: '#F1F5F9', arista: '#334155', pos: [0, 0.4, 0.3], selec: false });
    d.etq = M.etiqueta([0, 1.1, 0.3], '', { selec: false, etqColor: RGB('#334155'), etqTexto: '#334155' });
    esc.agrega(d.obj); esc.agrega(d.etq);
    d.pon = function (anima) {
      d.etq.texto = CASOS[LAB.c].nombre;
      if (anima && !RMQ && esc.anima) { d.obj.rot = [0, 0, 0]; esc.anima(d.obj, { rot: [0, Math.PI / 2, 0] }, 400); }
    };
    d.pon(false);
    esc.datos = d;
  }
  function fijaT(anima) {
    var api = FIL.figs && FIL.figs.tri; if (!api) return;
    if (api.redibuja2d) api.redibuja2d();
    if (api.esc && api.esc.datos) { api.esc.datos.pon(anima); api.esc.pide(); }
  }
  function selT(id, api) { if (VER.some(function (v) { return v.id === id; })) { LAB.sel = id; if (api && api.redibuja2d) api.redibuja2d(); } }
  function modoT(m, api) { if (m === '3d' && api.esc && api.esc.datos) api.esc.datos.pon(false); }
  function labTri(el) {
    el.innerHTML = '<div class="fil-pi"><label for="tri-s"><b>Elige un caso:</b></label>' +
      '<select id="tri-s" class="form-select my-2">' + CASOS.map(function (c, i) { return '<option value="' + i + '"' + (i === LAB.c ? ' selected' : '') + '>' + c.nombre + '</option>'; }).join('') + '</select>' +
      '<div class="fil-pi__fb" id="tri-fb" aria-live="polite"></div></div>';
    var s = el.querySelector('#tri-s'), fb = el.querySelector('#tri-fb');
    function pinta() {
      LAB.c = +s.value; var C = CASOS[LAB.c];
      fb.innerHTML = VER.map(function (v) { return '<b style="color:' + v.k + '">' + v.nombre + ':</b> ' + C.q[v.id]; }).join('<br>');
      fijaT(true);
    }
    s.addEventListener('change', pinta);
    FIL.labs = FIL.labs || {};
    FIL.labs.tri = { estado: LAB, casos: CASOS, pon: function (i) { s.value = i; pinta(); } };
    pinta();
  }

  var CATS = [
    { id: 'cie', nombre: 'Ciencia', color: '#1D4ED8' },
    { id: 'tec', nombre: 'Tecnología', color: '#B45309' },
    { id: 'hum', nombre: 'Humanidades', color: '#7C3AED' }
  ];

  FIL.pagina({
    area: 'FIL', color: '#B45309',
    hero: { pregunta: '¿Saber por qué, saber hacer o saber para qué?', deco: ['ἐπιστήμη', '✦', 'τέχνη', '◇', '¿?', '∴', 'sentido', '☼'] },
    secciones: [
      {
        id: 'pregunta', nav: '1. La pregunta', apr: 1, titulo: '¿Son lo mismo la ciencia, la tecnología y las humanidades?', color: '#B45309',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: un objeto de tu mochila', h: ['Elige un objeto de tu mochila (un lápiz, una calculadora, un teléfono). Escribe una pregunta científica, una tecnológica y una humanística sobre él.', 'Al final de la página compararás tus preguntas con las del laboratorio.'] },
          { t: 'p', h: 'La temática 2.1 del programa es «Diferencia entre ciencia, tecnología y humanidades». La unidad pide valorar filosóficamente su relación, sus métodos, sus límites y su significado. Se relaciona con el primer aprendizaje:' },
          { t: 'cita', txt: '1. Problematiza y profundiza la relación entre ciencia, tecnología y humanidades, a través de la valoración de sus límites éticos, sus alcances y métodos para el bienestar humano y la calidad de vida', autor: 'Programa de Temas Selectos de Filosofía I (2024)', obra: 'Unidad 2. Humanidades, ciencias y tecnología', ref: 'aprendizaje 1', nota: 'Problematizar es convertir algo que damos por obvio en una pregunta.' },
          { t: 'nota', k: 'dato', h: '<b>Lo que ya viste.</b> En la unidad 1 de este curso estudiaste cómo se fundamenta el conocimiento en las ciencias (Dilthey, Hempel, Kuhn). Aquí la pregunta es otra: qué distingue al conocer del hacer y del dar sentido.' }
        ]
      },
      {
        id: 'aristoteles', nav: '2. Aristóteles', apr: 1, titulo: 'Aristóteles: epistéme y téchne', color: '#1D4ED8',
        bloques: [
          { t: 'p', h: 'Según la <i>Stanford Encyclopedia of Philosophy</i> (SEP), en el libro VI de la <i>Ética nicomaquea</i> Aristóteles distingue dos maneras de saber que hoy nos ayudan a pensar la ciencia y la técnica.' },
          { t: 'tabla', cab: ['', '<i>Epistéme</i> (saber científico)', '<i>Téchne</i> (arte, técnica)'], filas: [
            ['Sobre qué', 'Lo que no puede ser de otro modo', 'Lo que puede ser o no ser'],
            ['Cómo', 'Demostración a partir de primeros principios', 'Producir con razonamiento verdadero'],
            ['Fin', 'Conocer', 'Un producto distinto de la actividad'],
            ['Referencia', '1139b15-30', '1140a1-20']
          ], pie: 'Según la SEP, «Episteme and Techne». La SEP advierte que Aristóteles no mantiene rígida la frontera: llama <i>epistéme</i> a la medicina, aunque trata casos que pueden ser de otro modo.' },
          { t: 'cita', txt: 'Una disposición respecto del hacer, que produce algo por medio de un razonamiento verdadero.', autor: 'Aristóteles', obra: 'Ética nicomaquea', ref: 'VI, 1140a, según la SEP', nota: 'Traducción de esta página a partir de la paráfrasis inglesa de la SEP. Así se describe la <i>téchne</i>.' }
        ]
      },
      {
        id: 'heidegger', nav: '3. Heidegger', apr: 1, titulo: 'Heidegger: la esencia de la técnica no es técnica', color: '#B45309',
        bloques: [
          { t: 'p', h: 'Martin Heidegger presentó sus ideas en una conferencia de Bremen en 1949 y publicó en 1954 «La pregunta por la técnica». Según la Wikipedia en inglés, parte de la definición común (la técnica es un medio para un fin y una actividad humana) y pregunta qué es, en el fondo, lo instrumental.' },
          { t: 'tabla', cab: ['', 'Técnica artesanal', 'Técnica moderna'], filas: [
            ['Cómo revela', '<i>Poiesis</i>: saca algo a la luz, como un cáliz de plata', 'Provoca: exige a la naturaleza que entregue recursos, como el Rin'],
            ['Qué hace con las cosas', 'Las deja aparecer', 'Las vuelve <b>existencias</b>: algo disponible para usarse'],
            ['Ejemplo de Heidegger', 'El cáliz', 'El guardabosques que trabaja según lo que piden las industrias del papel y la imprenta']
          ], pie: 'Según la Wikipedia en inglés, «The Question Concerning Technology».' },
          { t: 'p', h: 'La esencia de la técnica moderna es el <b><i>Gestell</i></b> («estructura de emplazamiento» o «armazón»): una manera de mostrar el mundo como reserva disponible. Para Heidegger, el peligro no son las máquinas, sino que esa manera de ver tape otras. Y en el peligro está lo que salva: señala el arte, sobre todo la poesía.' },
          { t: 'nota', k: 'ojo', h: '<b>Para pensar.</b> ¿Ves un río como paisaje, como hogar de peces y pueblos, o solo como kilowatts? Esa es la pregunta de Heidegger.' }
        ]
      },
      {
        id: 'snow', nav: '4. Dos culturas', apr: 1, titulo: 'Snow: las dos culturas', color: '#7C3AED',
        bloques: [
          { t: 'p', h: 'El 7 de mayo de 1959, en Cambridge, C. P. Snow dio la conferencia Rede «Las dos culturas». Según la Wikipedia en inglés, sostuvo que la ciencia y las humanidades se habían separado en dos culturas, y que esa división estorbaba para resolver los problemas del mundo.' },
          { t: 'p', h: 'Para mostrarlo, contó que preguntaba a personas muy cultas si podían explicar la segunda ley de la termodinámica; la respuesta era negativa. Para Snow, eso equivalía a preguntarle a un científico si había leído a Shakespeare.' },
          { t: 'nota', k: 'dato', h: '<b>La respuesta.</b> En 1962, el crítico literario F. R. Leavis le respondió en <i>The Spectator</i> y lo llamó «relacionista público» de la ciencia. El debate sigue: ¿hay dos culturas, o una sola que se ha dividido?' }
        ]
      },
      {
        id: 'figura', nav: '5. Figura y laboratorio', apr: 1, titulo: 'Tres preguntas ante un mismo caso', color: '#B45309',
        bloques: [
          { t: 'p', h: 'Elige un caso en el laboratorio y mira qué pregunta cada saber. Elige un vértice para leer qué es. Con <b>2D | 3D</b> ves tres columnas unidas alrededor del caso. Los casos y sus preguntas son de esta página.' },
          { t: 'fig', cfg: { id: 'tri', titulo: 'Tres preguntas ante un caso', desc: 'Triángulo con ciencia, tecnología y humanidades; cada vértice hace su pregunta sobre el caso elegido.',
            items: VER.map(function (v) { return { id: v.id, nombre: v.nombre, color: v.k, info: v.info }; }),
            svg: svgTri, escena: escenaTri, alSeleccionar: selT, alCambiarModo: modoT, inicial: 'humanidades',
            ayuda: 'Elige un saber o cambia el caso en el laboratorio.',
            vista: { yaw: 0.3, pitch: 0.55, dist: 9.5, objetivo: [0, 0.7, 0], distMovil: 11.5, pitchMovil: 0.6, objetivoMovil: [0, 0.7, 0], autoGiro: 0, aspecto: 0.55, aspectoTableta: 0.65, aspectoMovil: 0.95 },
            pie: 'Epistéme y téchne: SEP, «Episteme and Techne»; dos culturas: Snow (1959), según la Wikipedia en inglés.' } },
          { t: 'lab', tit: 'Laboratorio: elige un caso', h: 'Cambia el caso. La presa recuerda el Rin de Heidegger.', init: labTri },
          { t: 'clasifica', tit: 'Laboratorio: ¿qué saber pregunta?', h: 'Clasifica cada pregunta según el saber que la hace.', cats: CATS, items: [
            { txt: '¿Por qué el hielo flota en el agua?', cat: 'cie', por: 'Busca por qué ocurre algo.' },
            { txt: '¿Cómo se construye un puente que aguante sismos?', cat: 'tec', por: 'Busca cómo producir algo.' },
            { txt: '¿Qué significa para una comunidad que se inunde su panteón?', cat: 'hum', por: 'Pregunta por el sentido y los valores.' },
            { txt: '¿De qué están hechas las estrellas?', cat: 'cie', por: 'Conocer la naturaleza.' },
            { txt: '¿Cómo se diseña una aplicación fácil de usar para personas mayores?', cat: 'tec', por: 'Producir con un fin.' },
            { txt: '¿Es justo que solo algunos tengan internet en su casa?', cat: 'hum', por: 'Pregunta ética y social.' }
          ] }
        ]
      },
      {
        id: 'aplica', nav: '6. Aplica', apr: 1, titulo: 'Une las tres culturas', color: '#7C3AED',
        bloques: [
          { t: 'p', h: 'Vuelve a las tres preguntas que escribiste sobre un objeto de tu mochila.' },
          { t: 'acordeon', items: [
            { tit: '1. Revisa cada pregunta', h: '¿Pregunta por qué ocurre algo (ciencia), cómo hacerlo (tecnología) o qué sentido tiene (humanidades)?' },
            { tit: '2. Busca lo que falta', h: '¿Te costó más alguna de las tres? Snow diría que ahí se nota la división de las culturas.' },
            { tit: '3. Mira el objeto como Heidegger', h: '¿Lo ves solo como algo disponible para usarse, o como algo con historia y sentido?' },
            { tit: '4. Escribe una conclusión', h: '«Para comprender … hace falta la ciencia porque…, la tecnología porque… y las humanidades porque…».' }
          ] },
          { t: 'intenta', tit: 'Actividad final: mesa de tres saberes', h: ['En equipos de tres, cada quien representa un saber (ciencia, tecnología, humanidades) ante un problema de su escuela, por ejemplo el agua.', 'Escriban juntos media cuartilla con una propuesta que use los tres saberes.'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Aristóteles', q: 'Según Aristóteles, ¿sobre qué trata la epistéme?', ops: ['Lo que no puede ser de otro modo', 'Lo que puede ser o no ser', 'Solo los productos de los artesanos', 'Las opiniones'], ok: 0,
          porOps: ['Exacto (1139b).', 'Eso es propio de la téchne.', 'Eso es la téchne.', 'No: se demuestra desde primeros principios.'],
          pasos: [['SEP:', '«Episteme and Techne».']] },
        { t: 'opcion', tema: 'Heidegger', q: 'Para Heidegger, ¿qué hace la técnica moderna con la naturaleza?', ops: ['La provoca para que entregue recursos y la vuelve existencias', 'La deja aparecer como un cáliz', 'La ignora', 'La convierte en poesía'], ok: 0,
          porOps: ['Exacto: el ejemplo es el Rin.', 'Eso es la poiesis artesanal.', 'No: la emplaza.', 'La poesía es, para él, lo que puede salvar.'],
          pasos: [['Gestell:', 'la esencia de la técnica moderna.']] },
        { t: 'vf', tema: 'Fuentes', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'Snow dio «Las dos culturas» en Cambridge en 1959.', v: true, por: '7 de mayo de 1959.' },
          { txt: 'Aristóteles nunca llama epistéme a la medicina.', v: false, por: 'La SEP dice que sí lo hace, aunque trate casos contingentes.' },
          { txt: 'Para Heidegger, el peligro de la técnica son solo las máquinas peligrosas.', v: false, por: 'El peligro es que el Gestell tape otras maneras de ver.' },
          { txt: 'Leavis respondió a Snow en 1962.', v: true, por: 'En The Spectator.' }
        ], pasos: [['Recuerda:', '1959; la medicina; el Gestell; Leavis.']] },
        { t: 'relaciona', tema: 'Conceptos', q: 'Relaciona cada concepto con su autor.', pares: [['Téchne', 'Aristóteles'], ['Gestell', 'Heidegger'], ['Las dos culturas', 'Snow'], ['«Relacionista público» de la ciencia', 'Leavis']],
          pasos: [['Fechas:', 'Aristóteles, s. IV a. C.; Heidegger, 1954; Snow, 1959; Leavis, 1962.']] },
        { t: 'ordena', tema: 'Historia', q: 'Ordena del 1 al 3, del más antiguo al más reciente.', mostrar: ['«Las dos culturas»', '<i>Ética nicomaquea</i>', '«La pregunta por la técnica»'], orden: [3, 1, 2],
          pasos: [['Fechas:', 'Aristóteles, s. IV a. C. → Heidegger, 1954 → Snow, 1959.']] },
        { t: 'completa', tema: 'Conceptos', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Para Aristóteles, la téchne tiene como fin un ______ distinto de la actividad.', r: ['producto'] },
          { l: 'Heidegger: la técnica moderna vuelve las cosas ______ disponibles.', r: ['existencias'] },
          { l: 'Snow preguntaba por la segunda ley de la ______.', r: ['termodinamica', 'termodinámica'] }
        ], pasos: [['Aristóteles:', '1139a-1140a.'], ['Heidegger:', '1954.'], ['Snow:', '1959.']] },
        { t: 'abierta', tema: 'Aplicación', q: '¿Debe un ingeniero estudiar humanidades? Responde con Snow o con Heidegger.', criterios: ['Tomé una postura clara.', 'Usé a Snow o a Heidegger.', 'Distinguí ciencia, tecnología y humanidades.', 'Di un ejemplo concreto.'],
          por: 'Respuesta modelo: «Sí. Snow mostró que la separación entre las dos culturas estorba para resolver problemas del mundo. Un ingeniero que diseña una presa sabe cómo hacerla, pero las humanidades le ayudan a preguntar qué pierden los pueblos del río. Heidegger diría que, sin esa pregunta, el río se vuelve solo existencias, kilowatts disponibles.»' }
      ]
    },
    glosario: [
      ['Epistéme', 'Para Aristóteles, saber de lo que no puede ser de otro modo, que se demuestra desde primeros principios.', 'Ética nicomaquea VI, según la SEP'],
      ['Téchne', 'Para Aristóteles, disposición para producir con razonamiento verdadero; su fin es un producto.', 'Ética nicomaquea VI, según la SEP'],
      ['Poiesis', 'Hacer, producir; para Heidegger, sacar algo a la luz, como el artesano con el cáliz.', 'Heidegger (1954), Wikipedia'],
      ['Definición instrumental', 'La técnica como medio para un fin y como actividad humana; Heidegger la cuestiona.', 'Heidegger (1954), Wikipedia'],
      ['Provocación', 'Manera en que la técnica moderna exige a la naturaleza entregar recursos.', 'Heidegger (1954), Wikipedia'],
      ['Existencias', 'Lo que la técnica moderna convierte en reserva disponible para usarse.', 'Heidegger (1954), Wikipedia'],
      ['Gestell', 'Esencia de la técnica moderna: mostrar el mundo como reserva disponible.', 'Heidegger (1954), Wikipedia'],
      ['Dos culturas', 'Separación entre la cultura científica y la de las humanidades, según Snow.', 'Snow (1959), Wikipedia'],
      ['Ciencia', 'Saber que busca conocer por qué las cosas son como son.', 'Esta página, a partir de la epistéme'],
      ['Tecnología', 'Saber hacer que produce objetos y procesos con un fin.', 'Esta página, a partir de la téchne'],
      ['Humanidades', 'Saberes que preguntan por el sentido, los valores y la historia de lo humano.', 'Esta página, a partir de Snow'],
      ['Problematizar', 'Convertir en pregunta algo que se daba por obvio.', 'Programa 2024, aprendizaje 1']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (julio de 2024). <i>Programas de Estudio 2024</i>, primera edición: Temas Selectos de Filosofía I, unidad 2 (propósito, aprendizajes y temática).',
      '<a href="https://plato.stanford.edu/entries/episteme-techne/" target="_blank" rel="noopener">«Episteme and Techne»</a>. <i>Stanford Encyclopedia of Philosophy</i>.',
      'Heidegger, M. (1954). «Die Frage nach der Technik». Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/The_Question_Concerning_Technology" target="_blank" rel="noopener">«The Question Concerning Technology»</a>.',
      'Snow, C. P. (1959). «The Two Cultures», conferencia Rede, Cambridge. Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/The_Two_Cultures" target="_blank" rel="noopener">«The Two Cultures»</a>.'
    ]
  });
})();
