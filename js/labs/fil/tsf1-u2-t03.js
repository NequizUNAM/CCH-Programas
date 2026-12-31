/* TSF1-U2-T03 · 2.3 Controversias éticas de la ciencia y la tecnología (verificación 123)
   HERO: Russell y Einstein · Berg y Singer · He Jiankui
   Fuentes comprobadas (sin inventar), leídas el 2026-12-31: programa 2024 de Temas Selectos de Filosofía I (unidad 2:
   aprendizajes y temática «Controversias éticas en la aplicación y desarrollo de la ciencia y la tecnología en la
   actualidad»); Wikipedia en inglés: «Russell–Einstein Manifesto» (9 de julio de 1955, once firmantes, frase final,
   Pugwash 1957, Rotblat 1995), «Asilomar Conference on Recombinant DNA» (febrero de 1975, unos 140 participantes,
   pausa previa, comité de 1974, cuatro niveles de contención, prohibiciones) y «He Jiankui affair» (25 y 26 de
   noviembre de 2018, CCR5, Lulu y Nana, tercera niña en 2019, condena de 122 científicos, cumbre de Hong Kong del 28 de
   noviembre, sentencia del 30 de diciembre de 2019 y objeciones: consentimiento, necesidad médica, seguridad,
   cambios heredables).
   Las traducciones al español de versiones en otras lenguas son de esta página. No se repite lo de Filosofía I 2.5
   (precaución, Collingridge, reconocimiento facial) ni de Filosofía II 1.5 (Núremberg, Tuskegee, Belmont).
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
     Figura: ¿quién puso el límite? Tres controversias (columnas) y tres actores (filas): los propios científicos,
     comunidades e instituciones científicas, y el Estado o los tribunales. Cada casilla dice qué hizo ese actor
     según la fuente; vacía si la fuente no registra nada. El laboratorio elige la controversia.
     ====================================================================== */
  var ACT = [
    { id: 'cien', nombre: 'Científicos', k: '#1D4ED8', tx: '#1E40AF', pa: '#DBEAFE',
      info: '<p><b>Los propios científicos.</b> Firman manifiestos, detienen sus experimentos o denuncian a colegas.</p>' },
    { id: 'inst', nombre: 'Comunidad científica', k: '#047857', tx: '#065F46', pa: '#D1FAE5',
      info: '<p><b>Comunidades e instituciones científicas.</b> Organizan conferencias y cumbres, escriben guías y condenan prácticas.</p>' },
    { id: 'est', nombre: 'Estado y tribunales', k: '#B91C1C', tx: '#991B1B', pa: '#FEE2E2',
      info: '<p><b>El Estado y los tribunales.</b> Suspenden investigaciones, juzgan y sancionan.</p>' }
  ];
  var CASOS = [
    { nombre: 'Armas nucleares', a: '1955', c: {
      cien: 'Russell publica un manifiesto con once firmantes, entre ellos Einstein (1955).',
      inst: 'Primera Conferencia Pugwash de científicos (1957).',
      est: '' } },
    { nombre: 'ADN recombinante', a: '1975', c: {
      cien: 'Se hace una pausa en los experimentos; Berg no completa su último paso.',
      inst: 'Conferencia de Asilomar: guías voluntarias y cuatro niveles de contención (1975).',
      est: '' } },
    { nombre: 'Bebés editados', a: '2018', c: {
      cien: '122 científicos chinos condenan el trabajo (26 de noviembre de 2018).',
      inst: 'La cumbre de Hong Kong lo llama irresponsable y poco ético (28 de noviembre de 2018).',
      est: 'Se suspende la investigación; tres años de prisión para He (30 de diciembre de 2019).' } }
  ];
  var LAB = { c: 2, sel: 'est' };
  function svgQuien(api) {
    var m = !!(api && api.movil), W = m ? 400 : 720, s = '', C = CASOS[LAB.c], S = ACT.filter(function (a) { return a.id === LAB.sel; })[0] || ACT[0];
    s += T(W / 2, 30, '¿Quién puso el límite?', { s: 18, c: '#334155' });
    s += T(W / 2, 54, C.nombre + ' (' + C.a + ')', { s: m ? 15 : 16, w: 800, c: '#334155' });
    var yFin;
    if (!m) {
      var x0 = 150, cw = 186, y0 = 74, rh = 78;
      CASOS.forEach(function (c, j) { s += T(x0 + j * cw + cw / 2, y0 + 16, c.nombre + ' · ' + c.a, { s: 13, w: j === LAB.c ? 800 : 600, c: j === LAB.c ? '#334155' : '#94A3B8' }); });
      ACT.forEach(function (a, i) {
        var y = y0 + 28 + i * (rh + 8);
        s += '<g data-id="' + a.id + '" style="cursor:pointer">' + T(x0 - 12, y + rh / 2 + 5, a.nombre, { s: 13, w: 800, c: a.tx, a: 'end' });
        CASOS.forEach(function (c, j) {
          var x = x0 + j * cw, txt = c.c[a.id], act = j === LAB.c, lleno = !!txt;
          s += '<rect x="' + (x + 4) + '" y="' + y + '" width="' + (cw - 8) + '" height="' + rh + '" rx="10" fill="' + (lleno ? a.pa : '#FFFFFF') + '" stroke="' + (lleno ? a.k : '#CBD5E1') + '" stroke-width="' + (act && a === S ? 3.5 : act ? 2 : 1) + '" opacity="' + (act ? 1 : 0.45) + '"' + (lleno ? '' : ' stroke-dasharray="5 4"') + '/>';
          var ls = lleno ? parte(txt, 24) : ['Sin registro en la fuente'];
          ls.slice(0, 4).forEach(function (l, k) { s += T(x + cw / 2, y + 20 + k * 16, l, { s: 12, w: lleno ? 600 : 500, c: lleno ? '#1E293B' : '#94A3B8' }); });
        });
        s += '</g>';
      });
      yFin = y0 + 28 + 3 * (rh + 8) + 8;
    } else {
      var y1 = 76, rh2 = 94;
      ACT.forEach(function (a, i) {
        var y = y1 + i * (rh2 + 10), txt = C.c[a.id], lleno = !!txt;
        s += '<g data-id="' + a.id + '" style="cursor:pointer"><rect x="16" y="' + y + '" width="368" height="' + rh2 + '" rx="10" fill="' + (lleno ? a.pa : '#FFFFFF') + '" stroke="' + (lleno ? a.k : '#CBD5E1') + '" stroke-width="' + (a === S ? 3.5 : 1.5) + '"' + (lleno ? '' : ' stroke-dasharray="5 4"') + '/>';
        s += T(30, y + 22, a.nombre, { s: 14, w: 800, c: a.tx, a: 'start' });
        (lleno ? parte(txt, 44) : ['Sin registro en la fuente']).slice(0, 3).forEach(function (l, k) { s += T(30, y + 44 + k * 17, l, { s: 13, w: 600, c: lleno ? '#1E293B' : '#94A3B8', a: 'start' }); });
        s += '</g>';
      });
      yFin = y1 + 3 * (rh2 + 10) + 4;
    }
    var yV = yFin, ls2 = parte(S.info.replace(/<[^>]+>/g, ''), m ? 40 : 76), hV = 30 + ls2.length * 22;
    s += '<rect x="20" y="' + yV + '" width="' + (W - 40) + '" height="' + hV + '" rx="10" fill="#FFFFFF" stroke="' + S.k + '" stroke-width="2.5"/>';
    ls2.forEach(function (l, j) { s += T(W / 2, yV + 28 + j * 22, l, { s: m ? 13 : 15, w: 700, c: S.tx }); });
    var H = yV + hV + 14;
    var al = 'Cuadro de actores y controversias. ' + C.nombre + ': ' + ACT.map(function (a) { return a.nombre + ': ' + (C.c[a.id] || 'sin registro en la fuente'); }).join('; ');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: cuadrícula de 3 × 3 losas; las casillas con registro se elevan y la columna del caso elegido se ilumina */
  function escenaQuien(esc, M, api) {
    var RGB = M.color.rgb, d = { t: [] };
    esc.agrega(M.caja(11, 0.04, 7.6, { color: '#F8FAFC', arista: '#CBD5E1', pos: [0, -0.02, 0], selec: false, capa: -2 }));
    ACT.forEach(function (a, i) {
      var z = -2 + i * 2;
      esc.agrega(M.etiqueta([-4.6, 0.1, z], a.nombre, { selec: false, etqColor: RGB(a.k), etqTexto: a.tx }));
      CASOS.forEach(function (c, j) {
        var x = (j - 1) * 2.2, h = c.c[a.id] ? 0.9 : 0.08;
        var o = M.caja(1.8, 1, 1.6, { id: a.id, color: c.c[a.id] ? a.pa : '#FFFFFF', arista: c.c[a.id] ? a.k : '#CBD5E1', pos: [x, h / 2, z], esc: [1, h, 1] });
        esc.agrega(o); d.t.push({ o: o, j: j, lleno: !!c.c[a.id] });
      });
    });
    CASOS.forEach(function (c, j) { esc.agrega(M.etiqueta([(j - 1) * 2.2, 1.2, -3.4], c.a, { selec: false, etqColor: RGB('#64748B'), etqTexto: '#334155' })); });
    d.pon = function (anima) {
      d.t.forEach(function (q) {
        var a = q.j === LAB.c ? 1 : 0.35;
        if (anima && !RMQ && esc.anima) esc.anima(q.o, { alfa: a }, 300); else q.o.alfa = a;
      });
    };
    d.pon(false);
    esc.datos = d;
  }
  function fijaQ(anima) {
    var api = FIL.figs && FIL.figs.quien; if (!api) return;
    if (api.redibuja2d) api.redibuja2d();
    if (api.esc && api.esc.datos) { api.esc.datos.pon(anima); api.esc.pide(); }
  }
  function selQ(id, api) { if (ACT.some(function (a) { return a.id === id; })) { LAB.sel = id; if (api && api.redibuja2d) api.redibuja2d(); } }
  function modoQ(m, api) { if (m === '3d' && api.esc && api.esc.datos) api.esc.datos.pon(false); }
  function labQuien(el) {
    el.innerHTML = '<div class="fil-pi"><label for="qn-s"><b>Elige una controversia:</b></label>' +
      '<select id="qn-s" class="form-select my-2">' + CASOS.map(function (c, i) { return '<option value="' + i + '"' + (i === LAB.c ? ' selected' : '') + '>' + c.nombre + ' (' + c.a + ')</option>'; }).join('') + '</select>' +
      '<div class="fil-pi__fb" id="qn-fb" aria-live="polite"></div></div>';
    var s = el.querySelector('#qn-s'), fb = el.querySelector('#qn-fb');
    function pinta() {
      LAB.c = +s.value; var C = CASOS[LAB.c];
      fb.innerHTML = ACT.map(function (a) { return '<b style="color:' + a.k + '">' + a.nombre + ':</b> ' + (C.c[a.id] || 'la fuente no registra una acción.'); }).join('<br>');
      fijaQ(true);
    }
    s.addEventListener('change', pinta);
    FIL.labs = FIL.labs || {};
    FIL.labs.quien = { estado: LAB, casos: CASOS, pon: function (i) { s.value = i; pinta(); } };
    pinta();
  }

  var OBJ = [
    { id: 'con', nombre: 'Consentimiento', color: '#1D4ED8' },
    { id: 'nec', nombre: 'Necesidad médica', color: '#047857' },
    { id: 'seg', nombre: 'Seguridad', color: '#B45309' },
    { id: 'her', nombre: 'Herencia', color: '#7C3AED' }
  ];

  FIL.pagina({
    area: 'FIL', color: '#B91C1C',
    hero: { pregunta: 'Si se puede hacer, ¿se debe hacer?', deco: ['ἦθος', '✦', 'ADN', '◇', '¿?', '∴', 'átomo', '☼'] },
    secciones: [
      {
        id: 'pregunta', nav: '1. La pregunta', apr: 1, titulo: '¿Qué es una controversia ética en la ciencia?', color: '#B91C1C',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: ¿quién decide?', h: ['Imagina que un laboratorio de tu ciudad descubre cómo hacer algo nuevo y poderoso. ¿Quién debería decidir si se usa: los científicos, el gobierno, la población, todos?', 'Escribe tu respuesta y guárdala para la sección 6.'] },
          { t: 'p', h: 'La temática 2.3 del programa es «Controversias éticas en la aplicación y desarrollo de la ciencia y la tecnología en la actualidad». Una controversia es una discusión pública donde hay razones de peso en más de un lado. Se relaciona con el primer aprendizaje:' },
          { t: 'cita', txt: '1. Problematiza y profundiza la relación entre ciencia, tecnología y humanidades, a través de la valoración de sus límites éticos, sus alcances y métodos para el bienestar humano y la calidad de vida', autor: 'Programa de Temas Selectos de Filosofía I (2024)', obra: 'Unidad 2. Humanidades, ciencias y tecnología', ref: 'aprendizaje 1', nota: 'Aquí se estudian tres controversias y quién les puso límite.' },
          { t: 'nota', k: 'dato', h: '<b>Lo que ya viste.</b> En Filosofía I (2.5) estudiaste el principio de precaución y el dilema de Collingridge; en Filosofía II (1.5), los códigos de Núremberg y Belmont. Aquí se estudian tres casos en que la comunidad científica tuvo que poner límites.' }
        ]
      },
      {
        id: 'armas', nav: '2. 1955', apr: 1, titulo: 'El manifiesto Russell-Einstein', color: '#1D4ED8',
        bloques: [
          { t: 'p', h: 'Según la Wikipedia en inglés, el 9 de julio de 1955 Bertrand Russell presentó en Londres un manifiesto sobre los peligros de las armas nucleares. Lo firmaron once intelectuales y científicos, entre ellos Albert Einstein, que firmó poco antes de morir en abril de ese año. Pedía a los líderes del mundo buscar soluciones pacíficas y proponía una conferencia de científicos, políticamente neutral, sobre las armas de destrucción masiva.' },
          { t: 'cita', txt: 'Recuerden su humanidad y olviden el resto.', autor: 'Manifiesto Russell-Einstein', obra: '', ref: '9 de julio de 1955, citado en la Wikipedia en inglés', nota: 'Traducción de esta página.' },
          { t: 'p', h: 'La conferencia se hizo en julio de 1957 en Pugwash, Nueva Escocia: fue la primera Conferencia Pugwash, y el manifiesto se volvió su documento fundador. En 1995, el físico Joseph Rotblat recibió el Premio Nobel de la Paz.' }
        ]
      },
      {
        id: 'asilomar', nav: '3. 1975', apr: 1, titulo: 'Asilomar: los científicos se ponen límites', color: '#047857',
        bloques: [
          { t: 'p', h: 'Con las técnicas de ADN recombinante se podían combinar genes de organismos distintos. Según la Wikipedia en inglés, por preocupaciones de seguridad los científicos hicieron una pausa en esos experimentos; un comité de la Academia Nacional de Ciencias de Estados Unidos recomendó en 1974 una conferencia internacional y una pausa hasta entonces.' },
          { t: 'p', h: 'En febrero de 1975, unas 140 personas (sobre todo biólogos, además de abogados y médicos), convocadas por Paul Berg, Maxine Singer y otros colegas, se reunieron en Asilomar, California.' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '📋', tit: 'Guías voluntarias', tag: 'Asilomar, 1975', color: '#047857', h: 'Contención según el riesgo estimado, en cuatro niveles: mínimo, bajo, moderado y alto.' },
            { ico: '🧫', tit: 'Barreras', tag: 'Asilomar, 1975', color: '#1D4ED8', h: 'Organismos que no sobreviven fuera del laboratorio, contención física y buenas prácticas.' },
            { ico: '⛔', tit: 'Prohibiciones', tag: 'Asilomar, 1975', color: '#B91C1C', h: 'Ciertos trabajos, como clonar genes de toxinas u organismos muy patógenos.' },
            { ico: '🗣', tit: 'Público', tag: 'Asilomar, 1975', color: '#7C3AED', h: 'Mayor participación pública en la ciencia.' }
          ] }
        ]
      },
      {
        id: 'crispr', nav: '4. 2018', apr: 2, titulo: 'Bebés editados: el caso He Jiankui', color: '#B91C1C',
        bloques: [
          { t: 'p', h: 'Según la Wikipedia en inglés, el 25 y 26 de noviembre de 2018 se supo que He Jiankui había editado embriones humanos con la técnica CRISPR/Cas9 para desactivar el gen CCR5 y buscar resistencia al VIH. Nacieron dos gemelas, Lulu y Nana; una tercera niña nació en 2019. Las ediciones fueron incompletas y en mosaico.' },
          { t: 'p', h: 'La reacción fue inmediata: 122 científicos chinos condenaron el trabajo, la segunda cumbre internacional sobre edición del genoma humano (Hong Kong, 28 de noviembre de 2018) lo llamó irresponsable y poco ético, y las autoridades suspendieron su investigación. El 30 de diciembre de 2019, un tribunal de Shenzhen lo condenó por práctica médica ilegal a tres años de prisión y una multa de 3 millones de yuanes.' },
          { t: 'acordeon', items: [
            { tit: 'Consentimiento', h: 'Los formularios eran incompletos y engañosos, y los participantes enfrentaban multas si se retiraban.' },
            { tit: 'Necesidad médica', h: 'El contagio del VIH de padre a hijo se puede prevenir con métodos que ya existen, como el lavado de esperma.' },
            { tit: 'Seguridad', h: 'Las mutaciones fuera del blanco y el mosaicismo implicaban riesgos desconocidos para las niñas.' },
            { tit: 'Herencia', h: 'Los cambios pasan a las generaciones futuras y sus efectos a largo plazo se desconocen.' }
          ] }
        ]
      },
      {
        id: 'figura', nav: '5. Figura y laboratorio', apr: 1, titulo: '¿Quién puso el límite?', color: '#047857',
        bloques: [
          { t: 'p', h: 'Elige una controversia en el laboratorio y mira qué hizo cada actor según las fuentes. Elige un actor para leer qué papel tiene. Con <b>2D | 3D</b> ves una cuadrícula: se elevan las casillas con registro. Una casilla vacía no quiere decir que no pasó nada, sino que la fuente consultada no lo registra.' },
          { t: 'fig', cfg: { id: 'quien', titulo: '¿Quién puso el límite?', desc: 'Cuadro de tres controversias (1955, 1975, 2018) y tres actores: científicos, comunidad científica, y Estado y tribunales.',
            items: ACT.map(function (a) { return { id: a.id, nombre: a.nombre, color: a.k, info: a.info }; }),
            svg: svgQuien, escena: escenaQuien, alSeleccionar: selQ, alCambiarModo: modoQ, inicial: 'est',
            ayuda: 'Elige un actor o cambia la controversia en el laboratorio.',
            vista: { yaw: 0.35, pitch: 0.6, dist: 10.5, objetivo: [0, 0.4, 0], distMovil: 12.5, pitchMovil: 0.65, objetivoMovil: [0, 0.4, 0], autoGiro: 0, aspecto: 0.55, aspectoTableta: 0.65, aspectoMovil: 0.95 },
            pie: 'Wikipedia en inglés: «Russell–Einstein Manifesto», «Asilomar Conference on Recombinant DNA» y «He Jiankui affair».' } },
          { t: 'lab', tit: 'Laboratorio: elige una controversia', h: 'Cambia el caso y compara quién actuó.', init: labQuien },
          { t: 'clasifica', tit: 'Laboratorio: las objeciones al caso de 2018', h: 'Clasifica cada crítica según la objeción que expresa.', cats: OBJ, items: [
            { txt: '«Los padres no entendieron bien a qué se comprometían».', cat: 'con', por: 'Formularios incompletos y engañosos.' },
            { txt: '«Ya había formas seguras de evitar el contagio».', cat: 'nec', por: 'El lavado de esperma y otros métodos.' },
            { txt: '«Pudo haber cambios en otras partes del genoma».', cat: 'seg', por: 'Mutaciones fuera del blanco.' },
            { txt: '«Los hijos de las niñas también llevarán el cambio».', cat: 'her', por: 'Cambio heredable.' },
            { txt: '«Retirarse del estudio costaba dinero».', cat: 'con', por: 'Multas por retirarse: consentimiento no libre.' },
            { txt: '«No todas las células de las niñas quedaron iguales».', cat: 'seg', por: 'Mosaicismo: riesgos desconocidos.' }
          ] }
        ]
      },
      {
        id: 'delibera', nav: '6. Delibera', apr: 2, titulo: 'Delibera sobre una controversia actual', color: '#7C3AED',
        bloques: [
          { t: 'p', h: 'Vuelve a tu respuesta del inicio sobre quién debe decidir. Elige una controversia actual que conozcas y sigue estos pasos.' },
          { t: 'acordeon', items: [
            { tit: '1. Describe el caso con datos', h: '¿Qué se puede hacer, quién lo hace y con qué fin? Busca fuentes que puedas comprobar.' },
            { tit: '2. Escribe las razones de cada lado', h: 'Una controversia tiene razones de peso en más de un lado: escribe la mejor de cada uno.' },
            { tit: '3. Revisa las cuatro objeciones', h: '¿Hay problemas de consentimiento, de necesidad, de seguridad o de efectos en otras generaciones?' },
            { tit: '4. Decide quién pone el límite', h: '¿Basta con que los científicos se autorregulen (Asilomar), o hace falta la sociedad y el Estado?' }
          ] },
          { t: 'intenta', tit: 'Actividad final: una cumbre en el salón', h: ['Organicen una «cumbre» como la de Hong Kong: un equipo representa a científicos, otro a autoridades y otro a ciudadanos.', 'Al final, redacten un comunicado de media cuartilla con lo que acordaron.'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Asilomar', q: '¿Qué acordaron en Asilomar (1975)?', ops: ['Guías voluntarias con niveles de contención según el riesgo', 'Prohibir toda la biología', 'Fabricar armas biológicas', 'Que no hubiera reglas'], ok: 0,
          porOps: ['Exacto: cuatro niveles.', 'No: solo ciertos trabajos.', 'No: prohibieron clonar genes de toxinas.', 'No: hubo guías.'],
          pasos: [['Asilomar:', 'guías voluntarias, barreras, prohibiciones y participación pública.']] },
        { t: 'opcion', tema: '2018', q: '¿Por qué condenaron a He Jiankui en 2019?', ops: ['Por práctica médica ilegal', 'Por plagio', 'Por evadir impuestos', 'Por publicar un artículo'], ok: 0,
          porOps: ['Exacto: tres años y una multa.', 'No es lo que registra la fuente.', 'No es lo que registra la fuente.', 'No es lo que registra la fuente.'],
          pasos: [['Fecha:', '30 de diciembre de 2019, Shenzhen.']] },
        { t: 'vf', tema: 'Fuentes', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'Einstein firmó el manifiesto poco antes de morir.', v: true, por: 'Murió en abril de 1955.' },
          { txt: 'La primera Conferencia Pugwash fue en 1957.', v: true, por: 'En Pugwash, Nueva Escocia.' },
          { txt: 'Las ediciones de He fueron completas y sin mosaicismo.', v: false, por: 'Fueron incompletas y en mosaico.' },
          { txt: 'En Asilomar solo participaron políticos.', v: false, por: 'Sobre todo biólogos, además de abogados y médicos.' }
        ], pasos: [['Recuerda:', '1955; 1957; mosaico; unos 140 participantes.']] },
        { t: 'relaciona', tema: 'Casos', q: 'Relaciona cada nombre con su caso.', pares: [['Russell', 'Manifiesto contra las armas nucleares'], ['Berg y Singer', 'Asilomar'], ['He Jiankui', 'Bebés editados'], ['Rotblat', 'Nobel de la Paz 1995']],
          pasos: [['Fechas:', '1955; 1975; 2018; 1995.']] },
        { t: 'ordena', tema: 'Historia', q: 'Ordena del 1 al 4, del más antiguo al más reciente.', mostrar: ['Cumbre de Hong Kong', 'Primera Conferencia Pugwash', 'Conferencia de Asilomar', 'Manifiesto Russell-Einstein'], orden: [4, 2, 3, 1],
          pasos: [['Fechas:', '1955 → 1957 → 1975 → 2018.']] },
        { t: 'completa', tema: 'Conceptos', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Manifiesto de 1955: «Recuerden su ______ y olviden el resto».', r: ['humanidad'] },
          { l: 'He Jiankui buscó desactivar el gen ______.', r: ['ccr5'] },
          { l: 'En Asilomar se acordaron cuatro niveles de ______.', r: ['contencion', 'contención'] }
        ], pasos: [['Fuentes:', 'Wikipedia en inglés.']] },
        { t: 'abierta', tema: 'Deliberación', q: '¿Basta con que los científicos se pongan límites a sí mismos? Compara Asilomar (1975) con el caso de 2018.', criterios: ['Describí qué hicieron los científicos en cada caso.', 'Mencioné el papel del Estado en 2018.', 'Usé al menos una de las cuatro objeciones.', 'Tomé una postura clara.'],
          por: 'Respuesta modelo: «No siempre. En Asilomar la autorregulación funcionó: los científicos hicieron una pausa y acordaron niveles de contención. Pero en 2018 un científico rompió las reglas: no hubo consentimiento libre ni necesidad médica, y los cambios serán heredables. Ahí hizo falta que la comunidad lo condenara y que un tribunal lo sancionara. La autorregulación sirve, pero necesita reglas públicas que la respalden.»' }
      ]
    },
    glosario: [
      ['Controversia ética', 'Discusión pública sobre lo que se debe hacer, con razones de peso en más de un lado.', 'Esta página'],
      ['Manifiesto Russell-Einstein', 'Texto de 1955 contra los peligros de las armas nucleares, con once firmantes.', 'Wikipedia en inglés'],
      ['Conferencias Pugwash', 'Reuniones de científicos sobre armas de destrucción masiva; la primera fue en 1957.', 'Wikipedia en inglés'],
      ['ADN recombinante', 'Técnica para combinar material genético de organismos distintos.', 'Wikipedia en inglés, Asilomar'],
      ['Moratoria', 'Pausa voluntaria o acordada en ciertas investigaciones, como antes de Asilomar.', 'Wikipedia en inglés, Asilomar'],
      ['Contención', 'Medidas para que un organismo modificado no salga del laboratorio; en Asilomar, cuatro niveles.', 'Wikipedia en inglés, Asilomar'],
      ['Autorregulación', 'Límites que la propia comunidad científica se impone.', 'Esta página, a partir de Asilomar'],
      ['CRISPR/Cas9', 'Técnica para editar genes con precisión; la usó He Jiankui en 2018.', 'Wikipedia en inglés'],
      ['Edición heredable', 'Cambio genético que pasa a las generaciones futuras.', 'Wikipedia en inglés, caso He'],
      ['Mosaicismo', 'Cuando no todas las células de un organismo tienen el mismo cambio genético.', 'Wikipedia en inglés, caso He'],
      ['Mutación fuera del blanco', 'Cambio no buscado en otra parte del genoma al editar.', 'Wikipedia en inglés, caso He'],
      ['Consentimiento libre e informado', 'Aceptar participar entendiendo los riesgos y pudiendo retirarse sin castigo.', 'Wikipedia en inglés, caso He']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (julio de 2024). <i>Programas de Estudio 2024</i>, primera edición: Temas Selectos de Filosofía I, unidad 2 (aprendizajes y temática).',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Russell%E2%80%93Einstein_Manifesto" target="_blank" rel="noopener">«Russell–Einstein Manifesto»</a>.',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Asilomar_Conference_on_Recombinant_DNA" target="_blank" rel="noopener">«Asilomar Conference on Recombinant DNA»</a>.',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/He_Jiankui_affair" target="_blank" rel="noopener">«He Jiankui affair»</a>.'
    ]
  });
})();
