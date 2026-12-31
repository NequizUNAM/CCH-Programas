/* TSF2-U2-T01 · 2.1 Poder, biopolítica, necropolítica y geopolítica (verificación 127)
   HERO: Foucault · Mbembe · Mackinder
   Fuentes comprobadas (sin inventar), leídas el 2026-12-31: programa 2024 de Temas Selectos de Filosofía II (unidad 2:
   propósito, aprendizaje 1 y temática «Poder, biopolítica, necropolítica y geopolítica»); Wikipedia en inglés «Biopower»
   (Foucault, cursos del Collège de France «Defender la sociedad» 1975-1976 y «Seguridad, territorio, población»
   1977-1978; La voluntad de saber, 1976, primera aparición impresa; «una tecnología de poder para administrar a los
   humanos en grandes grupos»; anatomopolítica del cuerpo y biopolítica de la población; el poder soberano: «hacer morir o
   dejar vivir», que el biopoder complementa; tasas de natalidad y mortalidad, higiene pública, estadísticas y censos);
   Wikipedia en inglés «Necropolitics» (Mbembe, Public Culture, 2003; libro de Duke University Press, 2019; cómo algunas
   personas pueden vivir y otras deben morir; exponer a la muerte; esclavitud, apartheid, colonización de Palestina;
   «mundos de muerte»); Wikipedia en inglés «Geopolitics» (efectos de la geografía en la política y las relaciones
   internacionales; Emil Reich, 1902-1904; Mackinder, «The Geographical Pivot of History», 1904; la frase que le atribuye
   la fuente; geopolítica crítica).
   Las traducciones del inglés son de esta página. No se repite el panóptico de Filosofía I 1.6. Conserva saltos de
   línea LF. */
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
     Figura: las escalas del poder, como círculos concéntricos que se alejan del cuerpo al planeta: el cuerpo
     (anatomopolítica), la población (biopolítica), quién vive y quién muere (necropolítica) y el territorio mundial
     (geopolítica). La imagen de escalas es de esta página; cada contenido, de su fuente.
     ====================================================================== */
  var ESC = [
    { id: 'cue', nombre: 'Cuerpo', k: '#1D4ED8', pa: '#DBEAFE', concepto: 'Anatomopolítica',
      info: 'Foucault: un polo del biopoder es la «anatomopolítica del cuerpo humano»: disciplinar a cada cuerpo, como viste con el panóptico.', ej: 'Horarios y filas en una escuela.' },
    { id: 'pob', nombre: 'Población', k: '#047857', pa: '#D1FAE5', concepto: 'Biopolítica',
      info: 'Foucault: el otro polo es la «biopolítica de la población»: natalidad, mortalidad, envejecimiento, higiene pública, censos y estadísticas.', ej: 'Una campaña nacional de vacunación.' },
    { id: 'mue', nombre: 'Vida y muerte', k: '#B91C1C', pa: '#FEE2E2', concepto: 'Necropolítica',
      info: 'Mbembe: el poder que decide cómo algunas personas pueden vivir y otras deben morir, o las expone a la muerte, en «mundos de muerte».', ej: 'La esclavitud o el apartheid, según la fuente.' },
    { id: 'geo', nombre: 'Planeta', k: '#7C3AED', pa: '#EDE9FE', concepto: 'Geopolítica',
      info: 'El estudio de cómo la geografía de la Tierra afecta a la política y las relaciones internacionales. Mackinder (1904) señaló una región pivote de Eurasia.', ej: 'Disputas por rutas marítimas o recursos.' }
  ];
  var LAB = { sel: 'pob' };
  function svgEscalas(api) {
    var m = !!(api && api.movil), W = m ? 400 : 720, s = '', S = ESC.filter(function (e) { return e.id === LAB.sel; })[0] || ESC[1];
    s += T(W / 2, 30, 'Las escalas del poder', { s: 18, c: '#334155' });
    var cx = m ? W / 2 : 230, cy = m ? 200 : 210, R = m ? [34, 70, 108, 146] : [36, 76, 118, 160];
    for (var i = ESC.length - 1; i >= 0; i--) {
      var e = ESC[i], act = e === S;
      s += '<g data-id="' + e.id + '" style="cursor:pointer"><circle cx="' + cx + '" cy="' + cy + '" r="' + R[i] + '" fill="' + (act ? e.pa : '#FFFFFF') + '" stroke="' + e.k + '" stroke-width="' + (act ? 4 : 2) + '"/></g>';
    }
    ESC.forEach(function (e, i) {
      var y = i === 0 ? cy + 5 : cy - (R[i] + R[i - 1]) / 2 + 5;
      s += '<g data-id="' + e.id + '" style="cursor:pointer">' + T(cx, y, e.nombre, { s: m ? 12 : 13, w: 800, c: e.k }) + '</g>';
    });
    var yI, xI, wI;
    if (!m) { xI = 410; wI = 290; yI = 70; } else { xI = 20; wI = 360; yI = cy + R[3] + 18; }
    var nl = m ? 42 : 34, li = parte(S.info, nl), le = parte('Ejemplo de esta página: ' + S.ej, nl);
    var hI = 50 + li.length * 20 + 12 + le.length * 20 + 10;
    s += '<rect x="' + xI + '" y="' + yI + '" width="' + wI + '" height="' + hI + '" rx="12" fill="#FFFFFF" stroke="' + S.k + '" stroke-width="2.5"/>';
    s += T(xI + 16, yI + 30, S.concepto, { s: 17, w: 800, c: S.k, a: 'start' });
    li.forEach(function (l, j) { s += T(xI + 16, yI + 56 + j * 20, l, { s: 13, w: 600, c: '#1E293B', a: 'start' }); });
    var yE = yI + 56 + li.length * 20 + 8;
    le.forEach(function (l, j) { s += T(xI + 16, yE + j * 20, l, { s: 13, w: 700, c: '#64748B', a: 'start' }); });
    var H = Math.max(cy + R[3] + 16, yI + hI + 14);
    var al = 'Círculos concéntricos: cuerpo, población, vida y muerte, planeta. Elegido: ' + S.concepto + '. ' + S.info;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: cuatro discos concéntricos escalonados (más altos hacia el centro); el elegido se resalta */
  function escenaEscalas(esc, M, api) {
    var RGB = M.color.rgb, d = { d: {} }, R = [0.8, 1.6, 2.4, 3.2];
    function alto(i) { return 0.3 + (3 - i) * 0.35; }
    for (var i = ESC.length - 1; i >= 0; i--) {
      var e = ESC[i], h = alto(i), o = M.cilindro(R[i], R[i], 1, 40, { id: e.id, color: e.pa, arista: e.k, pos: [0, h / 2, 0], esc: [1, h, 1] });
      esc.agrega(o); d.d[e.id] = o;
    }
    ESC.forEach(function (e, i) {
      var r = i === 0 ? 0 : (R[i] + R[i - 1]) / 2;
      esc.agrega(M.etiqueta([0, alto(i) + 0.15, r], e.nombre, { selec: false, etqColor: RGB(e.k), etqTexto: e.k }));
    });
    d.pon = function () {
      ESC.forEach(function (e) { d.d[e.id].alfa = e.id === LAB.sel ? 1 : 0.4; });
    };
    d.pon(false);
    esc.datos = d;
  }
  function fijaE(anima) {
    var api = FIL.figs && FIL.figs.escalas; if (!api) return;
    if (api.redibuja2d) api.redibuja2d();
    if (api.esc && api.esc.datos) { api.esc.datos.pon(anima); api.esc.pide(); }
  }
  function selE(id, api) {
    if (!ESC.some(function (e) { return e.id === id; })) return;
    LAB.sel = id; if (api && api.redibuja2d) api.redibuja2d();
    if (api && api.esc && api.esc.datos) { api.esc.datos.pon(true); api.esc.pide(); }
    var s = document.getElementById('ec-s'); if (s && s.value !== id) { s.value = id; }
  }
  function modoE(m, api) { if (m === '3d' && api.esc && api.esc.datos) api.esc.datos.pon(false); }
  function labEscalas(el) {
    el.innerHTML = '<div class="fil-pi"><label for="ec-s"><b>Elige una escala del poder:</b></label><select id="ec-s" class="form-select my-2">' +
      ESC.map(function (e) { return '<option value="' + e.id + '"' + (e.id === LAB.sel ? ' selected' : '') + '>' + e.nombre + ': ' + e.concepto + '</option>'; }).join('') + '</select>' +
      '<div class="fil-pi__fb" id="ec-fb" aria-live="polite"></div></div>';
    var sl = el.querySelector('#ec-s'), fb = el.querySelector('#ec-fb');
    function pinta() {
      LAB.sel = sl.value; var e = ESC.filter(function (x) { return x.id === LAB.sel; })[0];
      fb.innerHTML = '<b style="color:' + e.k + '">' + e.concepto + ':</b> ' + e.info;
      fijaE(true);
    }
    sl.addEventListener('change', pinta);
    FIL.labs = FIL.labs || {};
    FIL.labs.escalas = { estado: LAB, pon: function (id) { sl.value = id; pinta(); } };
    pinta();
  }

  var CON = [
    { id: 'b', nombre: 'Biopolítica', color: '#047857' },
    { id: 'n', nombre: 'Necropolítica', color: '#B91C1C' },
    { id: 'g', nombre: 'Geopolítica', color: '#7C3AED' }
  ];

  FIL.pagina({
    area: 'FIL', color: '#B91C1C',
    hero: { pregunta: '¿Dónde está el poder: en el gobierno, en los cuerpos, en el mapa?', deco: ['κράτος', '✦', 'βίος', '◇', 'νεκρός', '∴', 'γῆ', '☼'] },
    secciones: [
      {
        id: 'pregunta', nav: '1. La pregunta', apr: 1, titulo: 'El poder tiene muchas escalas', color: '#B91C1C',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: ¿quién tiene poder sobre ti?', h: ['Haz una lista de quiénes deciden algo sobre tu vida: tu horario, tu salud, tu país.', 'Ordénalos de lo más cercano (tu cuerpo) a lo más lejano (el mundo).'] },
          { t: 'p', h: 'La primera temática de la unidad 2 es «Poder, biopolítica, necropolítica y geopolítica». Las cuatro palabras nombran escalas distintas del poder: sobre cada cuerpo, sobre una población entera, sobre quién vive y quién muere, y sobre el territorio del planeta.' },
          { t: 'cita', txt: '1. Analiza y argumenta las condiciones políticas e ideológicas, entre otras, para la construcción de la ciudadanía hacia y desde una cultura de la paz como una alternativa contra la violencia generalizada actual.', autor: 'Programa de Temas Selectos de Filosofía II (2024)', obra: 'Unidad 2. Repercusiones de la filosofía política en el mundo actual', ref: 'aprendizaje 1', nota: 'Entender el poder es una condición para construir la paz.' },
          { t: 'nota', k: 'dato', h: '<b>Lo que ya viste.</b> En Filosofía I (1.6) estudiaste el panóptico de Foucault: el poder que disciplina a cada cuerpo. Aquí se amplía la escala.' }
        ]
      },
      {
        id: 'bio', nav: '2. Biopolítica', apr: 1, titulo: 'Foucault: administrar la vida', color: '#047857',
        bloques: [
          { t: 'p', h: 'Michel Foucault usó la palabra <b>biopoder</b> en sus cursos del Collège de France («Defender la sociedad», 1975-1976, y «Seguridad, territorio, población», 1977-1978), y por primera vez en un libro en <i>La voluntad de saber</i> (1976). Según la Wikipedia en inglés, es «una tecnología de poder para administrar a los humanos en grandes grupos».' },
          { t: 'tabla', cab: ['', 'Poder soberano', 'Biopoder'], filas: [
            ['Fórmula', 'Hacer morir o dejar vivir', 'Administrar la vida de la población'],
            ['Sobre qué', 'La vida de cada súbdito', 'Natalidad, mortalidad, envejecimiento'],
            ['Instrumentos', 'La espada, la ley', 'Higiene pública, censos, estadísticas']
          ], pie: 'Según la Wikipedia en inglés, el biopoder no sustituyó al poder soberano, sino que lo complementó. Síntesis de esta página.' },
          { t: 'acordeon', items: [
            { tit: 'Anatomopolítica del cuerpo humano', h: 'Un polo del biopoder: el poder que disciplina a cada cuerpo (el panóptico es un ejemplo).' },
            { tit: 'Biopolítica de la población', h: 'El otro polo: el poder que mide y regula a la población entera con estadísticas, censos y políticas de salud.' }
          ] }
        ]
      },
      {
        id: 'necro', nav: '3. Necropolítica', apr: 1, titulo: 'Mbembe: decidir quién muere', color: '#B91C1C',
        bloques: [
          { t: 'p', h: 'El filósofo camerunés Achille Mbembe publicó el artículo «Necropolítica» en la revista <i>Public Culture</i> en 2003, y en 2019 un libro con el mismo título (Duke University Press). Según la Wikipedia en inglés, la necropolítica estudia cómo el poder dicta cómo algunas personas pueden vivir y cómo otras deben morir.' },
          { t: 'p', h: 'Para Mbembe, el biopoder de Foucault no basta para explicar la muerte causada por los Estados. La necropolítica incluye también el derecho a <b>exponer</b> a las personas a un peligro mortal, no solo el de matarlas. Habla de «mundos de muerte»: formas de existencia en las que poblaciones enteras viven en condiciones que las vuelven «muertos vivientes». La fuente menciona como ejemplos la esclavitud, el apartheid y la colonización de Palestina.' },
          { t: 'nota', k: 'ojo', h: '<b>Piensa con cuidado.</b> Estos conceptos sirven para analizar la violencia, no para justificarla. Al usarlos, apóyate en hechos comprobables.' }
        ]
      },
      {
        id: 'geo', nav: '4. Geopolítica', apr: 1, titulo: 'La geopolítica: el poder y el mapa', color: '#7C3AED',
        bloques: [
          { t: 'p', h: 'La geopolítica es el estudio de los efectos de la geografía de la Tierra en la política y las relaciones internacionales. Según la Wikipedia en inglés, el historiador Emil Reich usó la palabra en inglés hacia 1902.' },
          { t: 'p', h: 'En 1904, Halford Mackinder publicó «El pivote geográfico de la historia». Dividió el mundo en una Isla Mundial (Eurasia y África) y las islas periféricas, y señaló una región central, el <b>Heartland</b> o corazón continental. La fuente le atribuye la frase «quien domina el Heartland domina la Isla Mundial».' },
          { t: 'p', h: 'La <b>geopolítica crítica</b> desmonta esas teorías clásicas y muestra cómo sirvieron a los propósitos políticos o ideológicos de las grandes potencias.' }
        ]
      },
      {
        id: 'figura', nav: '5. Figura y laboratorio', apr: 1, titulo: 'Las escalas del poder', color: '#047857',
        bloques: [
          { t: 'p', h: 'Elige un círculo, del cuerpo al planeta, y lee qué concepto lo estudia. Con <b>2D | 3D</b> ves los anillos como una pirámide escalonada, con el cuerpo en la cima; el anillo elegido se resalta.' },
          { t: 'fig', cfg: { id: 'escalas', titulo: 'Las escalas del poder', desc: 'Cuatro círculos concéntricos: cuerpo, población, vida y muerte, planeta.',
            items: ESC.map(function (e) { return { id: e.id, nombre: e.nombre, color: e.k, info: '<p><b>' + e.concepto + '.</b> ' + e.info + '</p>' }; }),
            svg: svgEscalas, escena: escenaEscalas, alSeleccionar: selE, alCambiarModo: modoE, inicial: 'pob',
            ayuda: 'Elige un círculo o una escala en el laboratorio.',
            vista: { yaw: 0.3, pitch: 0.75, dist: 9, objetivo: [0, 0.3, 0], distMovil: 11, pitchMovil: 0.8, objetivoMovil: [0, 0.3, 0], autoGiro: 0, aspecto: 0.55, aspectoTableta: 0.65, aspectoMovil: 0.95 },
            pie: 'Wikipedia en inglés: «Biopower», «Necropolitics» y «Geopolitics». La imagen de escalas y los ejemplos son de esta página.' } },
          { t: 'lab', tit: 'Laboratorio: cambia de escala', h: 'Elige una escala y lee el concepto.', init: labEscalas },
          { t: 'clasifica', tit: 'Laboratorio: ¿qué concepto analiza cada caso?', h: 'Clasifica cada caso.', cats: CON, items: [
            { txt: 'Un censo que mide la natalidad del país.', cat: 'b', por: 'Estadística de la población.' },
            { txt: 'Un régimen que decide qué grupos quedan expuestos a la muerte.', cat: 'n', por: 'Exponer a la muerte (Mbembe).' },
            { txt: 'Una disputa entre países por un estrecho marítimo.', cat: 'g', por: 'Geografía y relaciones internacionales.' },
            { txt: 'Una campaña nacional de higiene.', cat: 'b', por: 'Higiene pública.' },
            { txt: 'Una teoría que dice qué región conviene dominar.', cat: 'g', por: 'Como el Heartland de Mackinder.' },
            { txt: 'Condiciones que convierten a una población en «muertos vivientes».', cat: 'n', por: 'Mundos de muerte.' }
          ] }
        ]
      },
      {
        id: 'aplica', nav: '6. Aplica', apr: 1, titulo: 'El poder en tu vida', color: '#7C3AED',
        bloques: [
          { t: 'intenta', tit: 'Actividad final: tu mapa del poder', h: ['Vuelve a tu lista del inicio. Coloca cada decisión en una de las cuatro escalas.', 'Elige una y escribe cómo podrías participar para que esa decisión respete tu vida y la de los demás.'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Biopolítica', q: '¿Qué administra el biopoder según Foucault?', ops: ['A los humanos en grandes grupos', 'Solo a los presos', 'Los planetas', 'Los precios'], ok: 0,
          porOps: ['Exacto: la población.', 'No solo: eso es parte de la disciplina.', 'No.', 'No.'],
          pasos: [['Definición:', 'tecnología de poder para administrar a los humanos en grandes grupos.']] },
        { t: 'opcion', tema: 'Necropolítica', q: '¿Qué añade Mbembe al biopoder?', ops: ['El poder de exponer a la muerte', 'El poder de vacunar', 'El estudio de los mapas', 'El voto'], ok: 0,
          porOps: ['Exacto.', 'Eso es biopolítica.', 'Eso es geopolítica.', 'No.'],
          pasos: [['Mbembe:', 'no solo matar, también exponer a un peligro mortal.']] },
        { t: 'vf', tema: 'Fuentes', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'La voluntad de saber se publicó en 1976.', v: true, por: 'Primer libro con la palabra biopoder.' },
          { txt: 'Para la fuente, el biopoder sustituyó por completo al poder soberano.', v: false, por: 'Lo complementó.' },
          { txt: 'Mackinder publicó su artículo en 1904.', v: true, por: '«El pivote geográfico de la historia».' },
          { txt: 'Mbembe publicó «Necropolítica» en 1950.', v: false, por: 'En 2003.' }
        ], pasos: [['Recuerda:', '1976; complementó; 1904; 2003.']] },
        { t: 'relaciona', tema: 'Autores', q: 'Relaciona cada autor con su concepto.', pares: [['Foucault', 'Biopoder'], ['Mbembe', 'Necropolítica'], ['Mackinder', 'Heartland'], ['Emil Reich', 'La palabra geopolítica en inglés']],
          pasos: [['Fuentes:', 'Wikipedia en inglés.']] },
        { t: 'ordena', tema: 'Escalas', q: 'Ordena las escalas del 1 al 4, de la más cercana a la más lejana.', mostrar: ['Planeta', 'Población', 'Cuerpo', 'Vida y muerte'], orden: [4, 2, 1, 3],
          pasos: [['Escalas de esta página:', 'cuerpo → población → vida y muerte → planeta.']] },
        { t: 'completa', tema: 'Conceptos', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'El biopoder tiene dos polos: la anatomopolítica del cuerpo y la biopolítica de la ______.', r: ['poblacion', 'población'] },
          { l: 'Mbembe habla de «mundos de ______».', r: ['muerte'] },
          { l: 'Mackinder llamó Isla ______ a Eurasia y África.', r: ['mundial'] }
        ], pasos: [['Fuentes:', 'Wikipedia en inglés.']] },
        { t: 'abierta', tema: 'Argumenta', q: 'Elige un problema actual y analízalo con dos de los conceptos de la página.', criterios: ['Describí el problema con hechos.', 'Usé dos conceptos correctamente.', 'Expliqué la escala de cada uno.', 'Propuse una salida pacífica.'],
          por: 'Respuesta modelo: «Una pandemia se puede analizar con la biopolítica: el Estado mide contagios y muertes, y organiza vacunas para toda la población. También con la geopolítica: los países compiten por las vacunas según su poder. Una salida pacífica sería repartirlas según la necesidad, no según el poder.»' }
      ]
    },
    glosario: [
      ['Poder soberano', 'Para Foucault, el poder de hacer morir o dejar vivir.', 'Wikipedia en inglés, «Biopower»'],
      ['Biopoder', 'Tecnología de poder para administrar a los humanos en grandes grupos.', 'Wikipedia en inglés, «Biopower»'],
      ['Anatomopolítica', 'Polo del biopoder que disciplina a cada cuerpo humano.', 'Wikipedia en inglés, «Biopower»'],
      ['Biopolítica', 'Polo del biopoder que regula a la población: natalidad, mortalidad, salud.', 'Wikipedia en inglés, «Biopower»'],
      ['Población', 'Para la biopolítica, el conjunto que se mide con censos y estadísticas.', 'Wikipedia en inglés, «Biopower»'],
      ['Necropolítica', 'Poder que dicta cómo algunas personas pueden vivir y otras deben morir.', 'Wikipedia en inglés, «Necropolitics»'],
      ['Mundos de muerte', 'Para Mbembe, existencias en las que poblaciones viven como «muertos vivientes».', 'Wikipedia en inglés, «Necropolitics»'],
      ['Geopolítica', 'Estudio de los efectos de la geografía en la política y las relaciones internacionales.', 'Wikipedia en inglés, «Geopolitics»'],
      ['Heartland', 'Para Mackinder (1904), la región central de la Isla Mundial.', 'Wikipedia en inglés, «Geopolitics»'],
      ['Isla Mundial', 'Para Mackinder, Eurasia y África juntas.', 'Wikipedia en inglés, «Geopolitics»'],
      ['Geopolítica crítica', 'Corriente que muestra cómo las teorías clásicas sirvieron a las grandes potencias.', 'Wikipedia en inglés, «Geopolitics»'],
      ['Escala del poder', 'Nivel en el que actúa el poder: cuerpo, población, vida y muerte, planeta.', 'Esta página']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (julio de 2024). <i>Programas de Estudio 2024</i>, primera edición: Temas Selectos de Filosofía II, unidad 2 (propósito, aprendizajes y temática).',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Biopower" target="_blank" rel="noopener">«Biopower»</a>.',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Necropolitics" target="_blank" rel="noopener">«Necropolitics»</a>.',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Geopolitics" target="_blank" rel="noopener">«Geopolitics»</a>.'
    ]
  });
})();
