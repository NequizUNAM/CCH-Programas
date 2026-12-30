/* FIL2-U2-T06 · 2.6 Problemas contemporáneos del arte y la estética (verificación 123)
   HERO: Hepburn · Carlson · Young · Matthes · Kashtanova · Allen · Oficina de Derechos de Autor de EE. UU.
   Fuentes comprobadas (sin inventar), leídas el 2026-12-30: programa 2024 de Filosofía II (unidad 2: propósito,
   aprendizajes y temática «Problemas contemporáneos del arte y la estética»); Oficina de Derechos de Autor de los
   Estados Unidos: carta sobre Zarya of the Dawn (21 de febrero de 2023), decisión de la Junta de Revisión sobre
   Théâtre D'opéra Spatial (5 de septiembre de 2023) y aviso de la parte 2 del informe sobre IA (29 de enero de 2025);
   E. Hatala Matthes, «The Ethics of Cultural Heritage», Stanford Encyclopedia of Philosophy, sección 4 (apropiación
   cultural; definición de Young, 2005); Ley Federal de Protección del Patrimonio Cultural de los Pueblos y Comunidades
   Indígenas y Afromexicanas (DOF, 17 de enero de 2022), arts. 1, 3 y 8 (texto en paot.org.mx) y Wikipedia en inglés
   sobre esa ley (caso de huipiles oaxaqueños, 2022); A. Carlson, «Environmental Aesthetics», SEP (Hepburn, 1966;
   modelo ambiental natural, 1979; cognitivismo científico; estética positiva).
   Las traducciones al español de versiones en otras lenguas son de esta página. No se repite lo de 2.1 (tarjeta de
   IA del programa), 2.3 (Danto, Dickie, genio de Kant) ni 2.5 (valor moral de las obras). Las reglas de la Oficina
   de EE. UU. se presentan como un caso, no como ley mexicana. Conserva saltos de línea LF. */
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
     Figura: ¿de quién es la obra? Una obra hecha con ayuda de IA se dibuja como una pila de capas. Según la Oficina
     de Derechos de Autor de EE. UU. (Zarya of the Dawn, 2023; Théâtre D'opéra Spatial, 2023; informe de 2025),
     los prompts y la imagen generada no son de autoría humana; el texto propio, la selección y el arreglo, y las
     modificaciones humanas sustanciales sí pueden protegerse. Las casillas del laboratorio dicen qué hizo la persona.
     ====================================================================== */
  var CAPAS = [
    { id: 'texto', nombre: 'Texto propio', lab: 'texto',
      info: '<p><b>Texto propio.</b> En <i>Zarya of the Dawn</i> (2023), la Oficina registró el texto que escribió Kristina Kashtanova: es de autoría humana.</p>' },
    { id: 'seleccion', nombre: 'Selección y arreglo', lab: 'seleccion',
      info: '<p><b>Selección y arreglo.</b> En el mismo caso se registró la selección, coordinación y arreglo del texto y las imágenes. El informe de 2025 dice que los arreglos creativos de una persona pueden protegerse.</p>' },
    { id: 'retoque', nombre: 'Modificaciones a mano', lab: 'retoque',
      info: '<p><b>Modificaciones humanas.</b> Pueden protegerse si son sustanciales. En <i>Zarya</i>, el retoque de los labios se consideró demasiado pequeño; en el caso de Jason Allen, la Junta no decidió sobre sus retoques por falta de información.</p>' },
    { id: 'imagen', nombre: 'Imagen generada por la IA', lab: null,
      info: '<p><b>Imagen generada.</b> «Las imágenes de la obra generadas por la tecnología de Midjourney no son producto de autoría humana» (carta sobre <i>Zarya</i>, 2023). Para registrar la obra, esa parte se excluye.</p>' },
    { id: 'prompt', nombre: 'Prompts (instrucciones)', lab: null,
      info: '<p><b>Prompts.</b> El informe de 2025 concluye que dar prompts, por sí solo, no basta. Jason Allen dijo haber escrito o corregido sus instrucciones «al menos 624 veces»; aun así, la imagen no fue registrada.</p>' }
  ];
  var EST = {
    si: { k: '#047857', tx: '#065F46', pa: '#D1FAE5', et: 'Puede protegerse' },
    no: { k: '#B91C1C', tx: '#991B1B', pa: '#FEE2E2', et: 'No es de autoría humana' },
    nobasta: { k: '#B91C1C', tx: '#991B1B', pa: '#FEE2E2', et: 'Por sí solos no bastan' },
    fuera: { k: '#94A3B8', tx: '#475569', pa: '#F1F5F9', et: 'La persona no lo hizo' }
  };
  var LAB = { texto: true, seleccion: true, retoque: false, sel: 'imagen' };
  function estado(c) {
    if (!c.lab) return c.id === 'prompt' ? 'nobasta' : 'no';
    return LAB[c.lab] ? 'si' : 'fuera';
  }
  function resumen() {
    var si = CAPAS.filter(function (c) { return estado(c) === 'si'; }).map(function (c) { return c.nombre.toLowerCase(); });
    return si.length ? 'Se podría registrar: ' + si.join(', ') + '. Se excluye lo generado por la IA.'
      : 'Nada que registrar: todo lo expresivo lo determinó la máquina.';
  }
  function selC() { return CAPAS.filter(function (c) { return c.id === LAB.sel; })[0] || CAPAS[3]; }
  function svgCapas(api) {
    var m = !!(api && api.movil), W = m ? 400 : 720, s = '', S = selC();
    s += T(W / 2, 30, '¿De quién es la obra?', { s: 18, c: '#334155' });
    s += T(W / 2, 54, 'Una obra hecha con ayuda de IA, capa por capa', { s: m ? 14 : 15, w: 700, c: '#0E7490' });
    var y0 = 76, hC = m ? 58 : 48, gap = 8, x0 = m ? 16 : 40, wC = W - 2 * x0 - (m ? 0 : 40);
    CAPAS.forEach(function (c, i) {
      var e = EST[estado(c)], sel = c === S, y = y0 + i * (hC + gap), dx = m ? 0 : i * 10;
      s += '<g data-id="' + c.id + '" style="cursor:pointer">';
      s += '<rect x="' + (x0 + dx + 5) + '" y="' + (y + 5) + '" width="' + wC + '" height="' + hC + '" rx="8" fill="#CBD5E1" opacity="0.6"/>';
      s += '<rect x="' + (x0 + dx) + '" y="' + y + '" width="' + wC + '" height="' + hC + '" rx="8" fill="' + e.pa + '" stroke="' + e.k + '" stroke-width="' + (sel ? 3.5 : 1.8) + '"' + (estado(c) === 'fuera' ? ' stroke-dasharray="6 5"' : '') + '/>';
      if (m) {
        s += T(x0 + 14, y + 24, c.nombre, { s: 15, w: 800, c: e.tx, a: 'start' });
        s += T(x0 + 14, y + 45, (estado(c) === 'si' ? '✓ ' : estado(c) !== 'fuera' ? '✗ ' : '· ') + e.et, { s: 13, w: 700, c: e.tx, a: 'start' });
      } else {
        s += T(x0 + dx + 18, y + hC / 2 + 6, c.nombre, { s: 16, w: 800, c: e.tx, a: 'start' });
        s += T(x0 + dx + wC - 18, y + hC / 2 + 6, (estado(c) === 'si' ? '✓ ' : estado(c) !== 'fuera' ? '✗ ' : '· ') + e.et, { s: 14, w: 700, c: e.tx, a: 'end' });
      }
      s += '</g>';
    });
    var yR = y0 + CAPAS.length * (hC + gap) + 10, lr = parte(resumen(), m ? 44 : 80);
    lr.forEach(function (l, j) { s += T(W / 2, yR + 8 + j * 20, l, { s: m ? 13 : 14, w: 700, c: '#334155' }); });
    var yV = yR + 20 + lr.length * 20, e = EST[estado(S)], ls = parte(S.nombre + ': ' + e.et.toLowerCase() + '.', m ? 40 : 76), hV = 30 + ls.length * 22;
    s += '<rect x="20" y="' + yV + '" width="' + (W - 40) + '" height="' + hV + '" rx="10" fill="#FFFFFF" stroke="' + e.k + '" stroke-width="2.5"/>';
    ls.forEach(function (l, j) { s += T(W / 2, yV + 28 + j * 22, l, { s: m ? 14 : 15, w: 700, c: e.tx }); });
    var H = yV + hV + 14;
    var al = 'Pila de cinco capas de una obra hecha con IA. ' + CAPAS.map(function (c) { return c.nombre + ': ' + EST[estado(c)].et; }).join('; ') + '. ' + resumen();
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: cinco placas apiladas; las que la persona no hizo quedan casi transparentes */
  function escenaCapas(esc, M, api) {
    var RGB = M.color.rgb, d = { pl: [] };
    esc.agrega(M.caja(7, 0.04, 4.4, { color: '#F8FAFC', arista: '#CBD5E1', pos: [0, -0.02, 0], selec: false, capa: -2 }));
    CAPAS.slice().reverse().forEach(function (c, j) {
      var y = 0.25 + j * 0.62, e = EST[estado(c)];
      var p = M.caja(4.2, 0.16, 2.8, { id: c.id, color: e.pa, arista: e.k, pos: [-0.6, y, 0] });
      var t = M.etiqueta([2.0, y, 0], c.nombre, { selec: false, etqColor: RGB(e.k), etqTexto: e.tx, etqLado: 1 });
      esc.agrega(p); esc.agrega(t); d.pl.push({ c: c, p: p, t: t });
    });
    d.pon = function (anima) {
      d.pl.forEach(function (o) {
        var est = estado(o.c), e = EST[est], a = est === 'fuera' ? 0.25 : 1;
        o.p.color = RGB(e.pa); o.p.arista = RGB(e.k); o.t.etqColor = RGB(e.k); o.t.etqTexto = e.tx;
        if (anima && !RMQ && esc.anima) esc.anima(o.p, { alfa: a }, 300); else o.p.alfa = a;
      });
    };
    d.pon(false);
    esc.datos = d;
  }
  function fijaC(anima) {
    var api = FIL.figs && FIL.figs.capas; if (!api) return;
    if (api.redibuja2d) api.redibuja2d();
    if (api.esc && api.esc.datos) { api.esc.datos.pon(anima); api.esc.pide(); }
  }
  function selCapa(id, api) {
    if (CAPAS.some(function (c) { return c.id === id; })) { LAB.sel = id; if (api && api.redibuja2d) api.redibuja2d(); }
  }
  function modoC(m, api) { if (m === '3d' && api.esc && api.esc.datos) api.esc.datos.pon(false); }
  function labCapas(el) {
    var Q = [
      ['texto', 'Escribió el texto de la obra.'],
      ['seleccion', 'Eligió y ordenó las imágenes y el texto en páginas.'],
      ['retoque', 'Modificó a mano, de forma sustancial, las imágenes generadas.']
    ];
    el.innerHTML = '<div class="fil-pi"><p class="mb-2"><b>Caso:</b> una persona hace una historieta con imágenes generadas por IA a partir de sus prompts. Marca qué más hizo ella.</p>' +
      Q.map(function (q) { return '<div class="form-check"><input class="form-check-input" type="checkbox" id="cap-' + q[0] + '"' + (LAB[q[0]] ? ' checked' : '') + '><label class="form-check-label" for="cap-' + q[0] + '">' + q[1] + '</label></div>'; }).join('') +
      '<div class="fil-pi__fb" id="cap-fb" aria-live="polite"></div></div>';
    var cs = {}, fb = el.querySelector('#cap-fb');
    Q.forEach(function (q) { cs[q[0]] = el.querySelector('#cap-' + q[0]); });
    function pinta() {
      Q.forEach(function (q) { LAB[q[0]] = cs[q[0]].checked; });
      fb.innerHTML = '<b>' + resumen() + '</b> Así lo resolvería la Oficina de Derechos de Autor de los Estados Unidos según sus decisiones de 2023 y su informe de 2025.';
      fijaC(true);
    }
    Q.forEach(function (q) { cs[q[0]].addEventListener('change', pinta); });
    FIL.labs = FIL.labs || {};
    FIL.labs.capas = { estado: LAB, capas: CAPAS, est: estado, resumen: resumen, pon: function (o) { Object.keys(o).forEach(function (k) { cs[k].checked = !!o[k]; }); pinta(); } };
    pinta();
  }

  var DANO = [
    { id: 'ofe', nombre: 'Ofensa', color: '#B45309' },
    { id: 'exp', nombre: 'Explotación', color: '#B91C1C' },
    { id: 'ter', nombre: 'Tergiversación o silenciamiento', color: '#7C3AED' }
  ];

  FIL.pagina({
    area: 'FIL', color: '#0E7490',
    hero: { pregunta: 'Si una máquina hace la imagen, ¿quién es el artista?', deco: ['τέχνη', '✦', 'IA', '◇', '¿?', '∴', 'huipil', '☼'] },
    secciones: [
      {
        id: 'mapa', nav: '1. Problemas', apr: 1, titulo: '¿Qué problemas nuevos tiene hoy la estética?', color: '#0E7490',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: tres preguntas de hoy', h: ['Responde en tu cuaderno con una línea cada una: ¿una imagen hecha con inteligencia artificial puede ser arte? ¿Está bien que una marca venda ropa con bordados de una comunidad indígena? ¿Un paisaje puede ser feo?', 'Al final de la página volverás a tus respuestas para ver si cambiaron.'] },
          { t: 'p', h: 'La temática 2.6 del programa es «Problemas contemporáneos del arte y la estética». El propósito de la unidad pide reflexionar «desde diversos contextos socioambientales, experiencias artísticas, contemplativas, creativas». Esta página estudia tres problemas actuales con casos reales y fuentes que puedes revisar.' },
          { t: 'cita', txt: '1. Valora sensiblemente lo natural, lo artístico y lo cultural, mediante el conocimiento de conceptos y problemas de la estética. 2. Elabora juicios estéticos a partir de la fundamentación de una postura crítica frente al ámbito sociocultural y artístico.', autor: 'Programa de Filosofía II (2024)', obra: 'Unidad 2. Introducción a la Estética', ref: 'aprendizajes', nota: 'Aprendizajes de la unidad 2; la temática 2.6 la cierra.' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '🤖', tit: 'IA y autoría', tag: 'Sección 2', color: '#0E7490', h: '¿Quién es el autor de una imagen generada con inteligencia artificial?' },
            { ico: '🧵', tit: 'Apropiación cultural', tag: 'Sección 3', color: '#B91C1C', h: '¿Cuándo está mal usar los diseños, relatos o símbolos de otra cultura?' },
            { ico: '🌄', tit: 'Estética ambiental', tag: 'Sección 4', color: '#15803D', h: '¿Cómo se aprecia la naturaleza, que nadie diseñó para ser mirada?' }
          ] },
          { t: 'nota', k: 'dato', h: '<b>Lo que ya viste.</b> En la 2.1, el programa menciona la influencia de la inteligencia artificial; en la 2.3, que una obra puede depender de su contexto (Danto); en la 2.5, el valor moral de las obras. Aquí esos hilos llegan a casos de los últimos años.' }
        ]
      },
      {
        id: 'ia', nav: '2. IA y autoría', apr: 2, titulo: 'La inteligencia artificial y la pregunta por el autor', color: '#0E7490',
        bloques: [
          { t: 'p', h: 'En 2022, una imagen hecha con el programa Midjourney, <i>Théâtre D\'opéra Spatial</i>, ganó el concurso anual de bellas artes de la Feria Estatal de Colorado. Su autor, Jason M. Allen, pidió registrarla en la Oficina de Derechos de Autor de los Estados Unidos. Dijo que había escrito o corregido sus instrucciones «al menos 624 veces».' },
          { t: 'cita', txt: 'La autoría humana es un requisito fundamental del derecho de autor.', autor: 'Junta de Revisión de la Oficina de Derechos de Autor de EE. UU.', obra: 'Decisión sobre Théâtre D\'opéra Spatial', ref: '5 de septiembre de 2023', nota: 'Traducción de esta página. La Junta confirmó el rechazo: la imagen de Midjourney sigue presente en la obra final, no es de autoría humana y Allen no aceptó excluirla.' },
          { t: 'p', h: 'Unos meses antes, el 21 de febrero de 2023, la misma Oficina había resuelto otro caso: <i>Zarya of the Dawn</i>, una historieta de Kristina Kashtanova. Registró el texto y la selección, coordinación y arreglo de texto e imágenes, pero no las imágenes de Midjourney. Su razón: el resultado de Midjourney es impredecible, así que los prompts funcionan más como sugerencias que como órdenes, como cuando se encarga una obra a un artista con indicaciones generales.' },
          { t: 'tabla', cab: ['Lo que hizo la persona', 'Lo que dijo la Oficina'], filas: [
            ['Escribir prompts, aunque sean cientos', 'No basta (informe de 2025)'],
            ['Imagen generada por la IA', 'No es de autoría humana; se excluye'],
            ['Texto propio', 'Se protege (Zarya, 2023)'],
            ['Selección y arreglo de texto e imágenes', 'Se protege (Zarya, 2023)'],
            ['Modificaciones humanas sustanciales', 'Pueden protegerse (informe de 2025)']
          ], pie: 'Parte 2 del informe sobre IA de la Oficina, 29 de enero de 2025: usar IA como ayuda no impide el derecho de autor, pero los elementos expresivos deben ser obra de una persona. Son reglas de los Estados Unidos, que se estudian aquí como caso.' },
          { t: 'nota', k: 'tip', h: '<b>La pregunta filosófica.</b> La ley responde quién tiene derechos; la estética pregunta si hay obra de arte y quién la creó. ¿Basta con elegir entre cientos de imágenes? Recuerda a Duchamp (2.3): él tampoco fabricó el urinario y aun así lo llamamos su obra. ¿En qué se parecen y en qué no los dos casos?' }
        ]
      },
      {
        id: 'apropiacion', nav: '3. Apropiación', apr: 1, titulo: 'Apropiación cultural: ¿quién puede usar qué?', color: '#B91C1C',
        bloques: [
          { t: 'p', h: 'Según Erich Hatala Matthes, en la <i>Stanford Encyclopedia of Philosophy</i> (SEP), la apropiación cultural es que personas de fuera de una cultura tomen o usen sus productos culturales: relatos, estilos, motivos, objetos, obras, saberes tradicionales o representaciones de sus miembros (siguiendo a James O. Young, 2005).' },
          { t: 'nota', k: 'ojo', h: '<b>Dos sentidos.</b> Matthes distingue un sentido descriptivo (solo dice que hubo apropiación y deja abierto si estuvo mal) y uno normativo (nombra los casos que están mal). No toda influencia entre culturas es un daño; la pregunta es cuándo lo es.' },
          { t: 'acordeon', items: [
            { tit: 'Ofensa', h: 'Puede causar una ofensa profunda, pero según la SEP muchas veces la superan otros valores, como el valor social de la obra o la libertad de expresión.' },
            { tit: 'Explotación', h: 'Un grupo dominante gana dinero con la cultura de un grupo marginado sin reciprocidad ni consentimiento. La SEP lo relaciona con el colonialismo; un ejemplo que cita es la venta de ropa con patrones navajos por Urban Outfitters.' },
            { tit: 'Tergiversación y silenciamiento', h: 'Estereotipos, caricaturas, o que otros hablen por una comunidad sin que ella hable. La SEP recuerda el lema de los derechos de las personas con discapacidad: «nada sobre nosotros sin nosotros».' },
            { tit: 'Una objeción: el esencialismo', h: 'Hablar de apropiación exige decir quién está dentro y quién fuera de una cultura. La SEP advierte que esa frontera puede ser esencialista: las culturas cambian y se mezclan.' }
          ] },
          { t: 'h', h: 'México: una ley sobre el patrimonio de los pueblos' },
          { t: 'p', h: 'El 17 de enero de 2022 se publicó en el Diario Oficial la Ley Federal de Protección del Patrimonio Cultural de los Pueblos y Comunidades Indígenas y Afromexicanas. Según la Wikipedia en inglés, ese mismo año artistas oaxaqueños, entre ellos mixtecos, acusaron a dos empresas estadounidenses de apropiarse de diseños tradicionales de huipiles.' },
          { t: 'cita', txt: 'Estará prohibida su utilización y aprovechamiento, salvo que éstos otorguen su consentimiento libre, previo e informado.', autor: 'Ley Federal de Protección del Patrimonio Cultural de los Pueblos y Comunidades Indígenas y Afromexicanas', obra: 'Artículo 8', ref: 'DOF, 17 de enero de 2022', nota: '«Éstos» son los pueblos y comunidades dueños de los elementos de su patrimonio. El artículo 3, fracción I, define la apropiación indebida.' }
        ]
      },
      {
        id: 'ambiente', nav: '4. Naturaleza', apr: 1, titulo: 'Estética ambiental: apreciar lo que nadie diseñó', color: '#15803D',
        bloques: [
          { t: 'p', h: 'Según Allen Carlson, en la SEP, la estética ambiental es un campo que creció hacia finales del siglo XX, en parte como reacción a una estética que solo miraba el arte. Su agenda la marcó un ensayo de Ronald Hepburn de 1966: «La estética contemporánea y el descuido de la belleza natural».' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '🔬', tit: 'Modelo ambiental natural', tag: 'Carlson, 1979', color: '#15803D', h: 'Para apreciar bien un entorno natural hay que entenderlo como lo que es, con lo que dicen las ciencias naturales (geología, biología, ecología). Igual que para apreciar arte sirve la historia del arte. Más tarde se le llamó cognitivismo científico.' },
            { ico: '🌿', tit: 'Estética positiva', tag: 'SEP', color: '#0F766E', h: 'La idea de que toda la naturaleza, vista como se debe (a menudo, con conocimiento científico), es bella; o de que en la naturaleza no hay fealdad.' }
          ] },
          { t: 'nota', k: 'tip', h: '<b>Para pensar.</b> En la unidad 1 viste la crisis socioambiental desde la ética. ¿Cambia tu manera de mirar un humedal o un terreno baldío si sabes cómo funciona su ecosistema? Eso es lo que propone Carlson.' }
        ]
      },
      {
        id: 'figura', nav: '5. Figura y laboratorio', apr: 2, titulo: '¿De quién es la obra?, capa por capa', color: '#0E7490',
        bloques: [
          { t: 'p', h: 'Marca en el laboratorio qué hizo la persona además de escribir prompts. La figura muestra, capa por capa, qué podría registrarse según las decisiones de la Oficina de Derechos de Autor de EE. UU. Elige una capa para leer su caso. Con <b>2D | 3D</b> ves las capas como placas apiladas.' },
          { t: 'fig', cfg: { id: 'capas', titulo: '¿De quién es la obra?', desc: 'Una historieta hecha con imágenes generadas por IA, dividida en cinco capas: texto, selección y arreglo, modificaciones a mano, imagen generada y prompts.',
            items: CAPAS.map(function (c) { return { id: c.id, nombre: c.nombre, color: EST[estado(c)].k, info: c.info }; }),
            svg: svgCapas, escena: escenaCapas, alSeleccionar: selCapa, alCambiarModo: modoC, inicial: 'imagen',
            ayuda: 'Elige una capa o cambia el caso en el laboratorio.',
            vista: { yaw: 0.5, pitch: 0.5, dist: 9.5, objetivo: [0.3, 1.4, 0], distMovil: 11.5, pitchMovil: 0.5, objetivoMovil: [0.3, 1.4, 0], autoGiro: 0, aspecto: 0.55, aspectoTableta: 0.65, aspectoMovil: 0.95 },
            pie: 'Casos: Zarya of the Dawn (21 de febrero de 2023), Théâtre D\'opéra Spatial (5 de septiembre de 2023) e informe de la Oficina, parte 2 (29 de enero de 2025). La historieta del laboratorio es imaginaria.' } },
          { t: 'lab', tit: 'Laboratorio: ¿qué hizo la persona?', h: 'Marca o desmarca. Los prompts y la imagen generada siempre están: son el punto de partida.', init: labCapas },
          { t: 'clasifica', tit: 'Laboratorio: ¿qué daño señala cada crítica?', h: 'Clasifica cada crítica según el daño de la apropiación cultural que señala (sección 3). Los casos son generales.', cats: DANO, items: [
            { txt: 'Una marca vende ropa con diseños de una comunidad sin pedir permiso ni compartir lo que gana.', cat: 'exp', por: 'Ganancia sin reciprocidad ni consentimiento: explotación.' },
            { txt: 'Una película muestra a un pueblo indígena solo con estereotipos.', cat: 'ter', por: 'Estereotipo: tergiversación.' },
            { txt: 'Usar un objeto sagrado de otra cultura como adorno de fiesta hiere a sus miembros.', cat: 'ofe', por: 'Hiere sin quitar nada material: ofensa.' },
            { txt: 'Un foro sobre una comunidad invita a expertos de fuera, pero a nadie de la comunidad.', cat: 'ter', por: '«Nada sobre nosotros sin nosotros»: silenciamiento.' },
            { txt: 'Una empresa registra como suyo un bordado tradicional y cobra a quienes lo usan.', cat: 'exp', por: 'Se apropia del beneficio: explotación; en México choca con el artículo 8 de la ley de 2022.' },
            { txt: 'Un disfraz que se burla de la vestimenta tradicional de un pueblo molesta a quienes la usan.', cat: 'ofe', por: 'Burla que hiere: ofensa (también puede ser caricatura).' }
          ] }
        ]
      },
      {
        id: 'postura', nav: '6. Tu postura', apr: 2, titulo: 'Toma postura ante un problema actual', color: '#7C3AED',
        bloques: [
          { t: 'p', h: 'El segundo aprendizaje pide un juicio con postura crítica. Elige uno de los tres problemas y sigue estos pasos.' },
          { t: 'acordeon', items: [
            { tit: '1. Plantea el problema con un caso', h: 'Usa un caso de esta página (Allen, Kashtanova, los huipiles oaxaqueños) o uno que conozcas y que puedas comprobar.' },
            { tit: '2. Distingue lo legal de lo filosófico', h: 'Que la ley diga algo no cierra la pregunta: ¿qué es un autor? ¿Qué le debemos a una cultura? ¿Cómo se aprecia bien la naturaleza?' },
            { tit: '3. Da tu postura y una objeción', h: 'Usa al menos dos fuentes de esta página. Escribe la objeción más fuerte contra ti (por ejemplo, el esencialismo, o el caso de Duchamp) y respóndela.' },
            { tit: '4. Vuelve a tus respuestas del inicio', h: '¿Cambió alguna? Escribe qué te hizo cambiar o por qué mantienes tu respuesta.' }
          ] },
          { t: 'intenta', tit: 'Actividad final: mesa redonda', h: ['En equipos de tres, cada quien prepara dos minutos sobre uno de los problemas (IA y autoría, apropiación cultural, estética ambiental).', 'Después, el equipo escribe media cuartilla: ¿qué tienen en común los tres problemas? Pista: en los tres se pregunta quién decide qué vale.'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'IA', q: 'En Zarya of the Dawn (2023), ¿qué no registró la Oficina de Derechos de Autor de EE. UU.?', ops: ['Las imágenes generadas con Midjourney', 'El texto de Kashtanova', 'La selección y el arreglo de texto e imágenes', 'Nada: registró toda la obra'], ok: 0,
          porOps: ['Exacto: no son producto de autoría humana.', 'El texto sí se registró.', 'La selección y el arreglo sí se registraron.', 'Canceló el primer registro y emitió uno más limitado.'],
          pasos: [['Carta del 21 de febrero de 2023:', 'texto y arreglo, sí; imágenes de Midjourney, no.']] },
        { t: 'opcion', tema: 'Apropiación', q: 'Según la SEP, ¿qué problema tiene la idea misma de apropiación cultural?', ops: ['Exige separar a quienes están dentro y fuera de una cultura, lo que puede ser esencialista', 'Que no existe ningún daño posible', 'Que solo se aplica a la música', 'Que la ley mexicana la permite siempre'], ok: 0,
          porOps: ['Exacto: las culturas cambian y se mezclan.', 'La SEP describe ofensa, explotación y tergiversación.', 'Abarca relatos, estilos, motivos, objetos y más.', 'El artículo 8 pide consentimiento libre, previo e informado.'],
          pasos: [['Recuerda:', 'el problema del esencialismo (Matthes, SEP).']] },
        { t: 'vf', tema: 'Fuentes', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'Jason Allen escribió o corrigió sus instrucciones al menos 624 veces y aun así la imagen no se registró.', v: true, por: 'Decisión de la Junta de Revisión, 2023.' },
          { txt: 'Según el informe de 2025, dar prompts basta para ser autor.', v: false, por: 'Concluye que los prompts por sí solos no bastan.' },
          { txt: 'La ley mexicana de 2022 se publicó el 17 de enero.', v: true, por: 'DOF, 17 de enero de 2022.' },
          { txt: 'Para Carlson, apreciar la naturaleza no requiere ningún conocimiento.', v: false, por: 'Su modelo pide entenderla con las ciencias naturales.' }
        ], pasos: [['Recuerda:', '624 veces; los prompts no bastan; 17 de enero de 2022; cognitivismo científico.']] },
        { t: 'relaciona', tema: 'Conceptos', q: 'Relaciona cada nombre con su idea o caso.', pares: [['Hepburn', 'El descuido de la belleza natural'], ['Carlson', 'Modelo ambiental natural'], ['Kashtanova', 'Zarya of the Dawn'], ['Allen', 'Théâtre D\'opéra Spatial'], ['Young', 'Definición de apropiación cultural']],
          pasos: [['Fechas:', 'Hepburn, 1966; Carlson, 1979; Zarya, 2023; Allen, 2022-2023; Young, 2005.']] },
        { t: 'ordena', tema: 'Historia', q: 'Ordena del 1 al 4, del más antiguo al más reciente.', mostrar: ['Ley mexicana de patrimonio cultural indígena y afromexicano', 'Ensayo de Hepburn sobre la belleza natural', 'Informe de la Oficina de EE. UU. sobre IA, parte 2', 'Modelo ambiental natural de Carlson'], orden: [3, 1, 4, 2],
          pasos: [['Fechas:', 'Hepburn, 1966 → Carlson, 1979 → ley mexicana, 2022 → informe, 2025.']] },
        { t: 'completa', tema: 'Citas', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'La autoría ______ es un requisito fundamental del derecho de autor.', r: ['humana'] },
          { l: 'El artículo 8 pide el consentimiento libre, previo e ______.', r: ['informado'] },
          { l: 'La estética ______ sostiene que en la naturaleza no hay fealdad.', r: ['positiva'] }
        ], pasos: [['Junta de Revisión:', '2023.'], ['Ley de 2022:', 'artículo 8.'], ['Carlson:', 'SEP.']] },
        { t: 'abierta', tema: 'Postura', q: 'Un compañero dice: «Si yo escribí el prompt, la imagen es mía y es mi obra de arte». ¿Estás de acuerdo? Distingue la respuesta legal de la filosófica.', criterios: ['Tomé una postura clara.', 'Usé un caso de la Oficina de EE. UU. (Zarya o Allen).', 'Separé quién tiene derechos de si hay obra de arte.', 'Respondí una objeción (por ejemplo, Duchamp o el número de prompts).'],
          por: 'Respuesta modelo: «En parte. Según la Oficina de EE. UU., el prompt solo no basta: en Zarya of the Dawn no se registraron las imágenes de Midjourney, y Allen no logró registrar la suya pese a 624 intentos. Pero esa es la respuesta legal. Filosóficamente, Duchamp tampoco fabricó su urinario y es su obra porque la eligió y la presentó; quizá el compañero sea autor de la elección y del arreglo, no de la imagen. Por eso diría que su obra es lo que él hizo con la imagen, no la imagen sola.»' }
      ]
    },
    glosario: [
      ['Autoría humana', 'Requisito del derecho de autor en EE. UU.: los elementos expresivos de la obra deben venir de una persona.', 'Oficina de Derechos de Autor de EE. UU. (2023, 2025)'],
      ['Prompt', 'Instrucción escrita que se da a un programa de IA para generar un resultado; por sí sola no basta para ser autor.', 'Informe de la Oficina, parte 2 (2025)'],
      ['Selección y arreglo', 'Elegir y ordenar materiales en una obra; puede ser de autoría humana aunque los materiales no lo sean.', 'Zarya of the Dawn (2023)'],
      ['Apropiación cultural', 'Que personas de fuera de una cultura tomen o usen sus productos culturales.', 'Matthes, SEP, siguiendo a Young (2005)'],
      ['Sentido normativo', 'Uso de «apropiación» para nombrar solo los casos que están mal; el descriptivo deja abierta esa pregunta.', 'Matthes, SEP'],
      ['Explotación', 'Ganar con la cultura de un grupo marginado sin reciprocidad ni consentimiento.', 'Matthes, SEP'],
      ['Esencialismo', 'Suponer fronteras fijas entre quienes están dentro y fuera de una cultura.', 'Matthes, SEP'],
      ['Consentimiento libre, previo e informado', 'Lo que la ley mexicana de 2022 pide a los pueblos para que otros usen elementos de su patrimonio.', 'Ley de 2022, art. 8'],
      ['Patrimonio cultural', 'Conjunto de elementos culturales de los pueblos y comunidades que la ley de 2022 reconoce y protege.', 'Ley de 2022, art. 1'],
      ['Estética ambiental', 'Campo que estudia la apreciación estética de la naturaleza y de los entornos, naturales o hechos por personas.', 'Carlson, SEP'],
      ['Modelo ambiental natural', 'Apreciar un entorno natural como lo que es, con lo que dicen las ciencias naturales; luego, cognitivismo científico.', 'Carlson (1979), SEP'],
      ['Estética positiva', 'Idea de que toda la naturaleza, vista como se debe, es bella.', 'Carlson, SEP']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (2024). <a href="https://www.cch.unam.mx/sites/default/files/programas2024/Filosofia_I_y_II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio 2024. Área Histórico-Social. Filosofía I-II</i></a> (Filosofía II, unidad 2: propósito, aprendizajes y temática).',
      'U.S. Copyright Office (21 de febrero de 2023). <a href="https://www.copyright.gov/docs/zarya-of-the-dawn.pdf" target="_blank" rel="noopener">Carta sobre <i>Zarya of the Dawn</i></a>.',
      'U.S. Copyright Office Review Board (5 de septiembre de 2023). <a href="https://www.copyright.gov/rulings-filings/review-board/docs/Theatre-Dopera-Spatial.pdf" target="_blank" rel="noopener">Decisión sobre <i>Théâtre D\'opéra Spatial</i></a>.',
      'U.S. Copyright Office (29 de enero de 2025). <a href="https://copyright.gov/newsnet/2025/1060.html" target="_blank" rel="noopener">«Copyright Office Releases Part 2 of Artificial Intelligence Report»</a>.',
      'Hatala Matthes, E. <a href="https://plato.stanford.edu/entries/ethics-cultural-heritage/" target="_blank" rel="noopener">«The Ethics of Cultural Heritage»</a>, sección 4. <i>Stanford Encyclopedia of Philosophy</i>.',
      '<i>Ley Federal de Protección del Patrimonio Cultural de los Pueblos y Comunidades Indígenas y Afromexicanas</i> (DOF, 17 de enero de 2022), arts. 1, 3 y 8. <a href="https://paot.org.mx/centro/leyes-normas-htmls/ley-federal-de-2516.html" target="_blank" rel="noopener">Texto en paot.org.mx</a>. Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Federal_Law_for_the_Protection_of_Cultural_Heritage_of_Indigenous_and_Afro-Mexican_Peoples_and_Communities" target="_blank" rel="noopener">«Federal Law for the Protection of Cultural Heritage…»</a>.',
      'Carlson, A. <a href="https://plato.stanford.edu/entries/environmental-aesthetics/" target="_blank" rel="noopener">«Environmental Aesthetics»</a>. <i>Stanford Encyclopedia of Philosophy</i>.'
    ]
  });
})();
