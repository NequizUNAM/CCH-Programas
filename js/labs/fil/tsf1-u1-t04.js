/* TSF1-U1-T04 · 1.4 Fundamentación del conocimiento en las ciencias (verificación 123)
   HERO: Dilthey · Hempel y Oppenheim · Kuhn
   Fuentes comprobadas (sin inventar), leídas el 2026-12-31: programa 2024 de Temas Selectos de Filosofía I (unidad 1:
   propósito, aprendizajes y temática «Fundamentación de los diversos tipos de conocimiento en las ciencias naturales y
   sociales»); SEP, «Wilhelm Dilthey» (ciencias de la naturaleza y ciencias del espíritu; explicar y comprender; cita
   de «Ideas para una psicología descriptiva y analítica», 1894); SEP, «20th Century Theories of Scientific
   Explanation» (modelo nomológico-deductivo de Hempel y Oppenheim, 1948; ejemplo de Marte; contraejemplo del asta);
   SEP, «Thomas Kuhn» (La estructura de las revoluciones científicas, 1962: ciencia normal, paradigma en dos sentidos,
   anomalía, crisis, revolución, inconmensurabilidad, pérdida de Kuhn).
   Las traducciones al español de versiones en otras lenguas son de esta página. No se repite lo de Filosofía I 1.5
   (Popper y la falsación, inducción y deducción de Peirce, conocimiento situado). Conserva saltos de línea LF. */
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
     Figura: el ciclo de Kuhn (SEP, «Thomas Kuhn»). Seis etapas en un círculo; el laboratorio avanza de una a otra.
     ====================================================================== */
  var ET = [
    { id: 'pre', nombre: 'Preparadigma', k: '#64748B', tx: '#475569', pa: '#F1F5F9',
      info: '<p><b>Etapa preparadigmática.</b> Escuelas rivales sin acuerdo sobre qué estudiar ni cómo.</p>' },
    { id: 'normal', nombre: 'Ciencia normal', k: '#047857', tx: '#065F46', pa: '#D1FAE5',
      info: '<p><b>Ciencia normal.</b> Un logro gana el acuerdo general y se convierte en paradigma. La comunidad resuelve «rompecabezas» dentro de él, sin poner a prueba la teoría que la guía.</p>' },
    { id: 'anomalia', nombre: 'Anomalías', k: '#B45309', tx: '#92400E', pa: '#FEF3C7',
      info: '<p><b>Anomalías.</b> Rompecabezas que se resisten. Casi siempre se ignoran o se explican de otro modo; solo una acumulación especialmente molesta amenaza la ciencia normal.</p>' },
    { id: 'crisis', nombre: 'Crisis', k: '#B91C1C', tx: '#991B1B', pa: '#FEE2E2',
      info: '<p><b>Crisis.</b> Se pierde la confianza en que el paradigma pueda con sus anomalías.</p>' },
    { id: 'revolucion', nombre: 'Revolución', k: '#7C3AED', tx: '#5B21B6', pa: '#EDE9FE',
      info: '<p><b>Revolución.</b> Se revisa el paradigma o lo reemplaza uno rival. No es acumulativa: puede perder algunos logros explicativos anteriores (la «pérdida de Kuhn»).</p>' },
    { id: 'nuevo', nombre: 'Nuevo paradigma', k: '#0E7490', tx: '#155E75', pa: '#CFFAFE',
      info: '<p><b>Nueva ciencia normal.</b> Comienza otra vez la resolución de rompecabezas, ahora con el nuevo paradigma. Puede haber inconmensurabilidad: falta una medida común para comparar las teorías, lo que no quiere decir que no se puedan comparar en absoluto.</p>' }
  ];
  var LAB = { i: 1 };
  function svgCiclo(api) {
    var m = !!(api && api.movil), W = m ? 400 : 720, s = '', A = ET[LAB.i];
    s += T(W / 2, 30, 'El ciclo de Kuhn', { s: 18, c: '#334155' });
    s += T(W / 2, 54, 'Etapa ' + (LAB.i + 1) + ' de 6: ' + A.nombre, { s: m ? 15 : 16, w: 800, c: A.tx });
    var yFin;
    if (!m) {
      var cx = 360, cy = 232, R = 130, rw = 132, rh = 44;
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#CBD5E1" stroke-width="3" stroke-dasharray="8 6"/>';
      ET.forEach(function (e, i) {
        var a = -Math.PI / 2 + i * Math.PI / 3, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a), act = i === LAB.i;
        s += '<g data-id="' + e.id + '" style="cursor:pointer"><rect x="' + (x - rw / 2).toFixed(1) + '" y="' + (y - rh / 2).toFixed(1) + '" width="' + rw + '" height="' + rh + '" rx="10" fill="' + e.pa + '" stroke="' + e.k + '" stroke-width="' + (act ? 3.5 : 1.5) + '"/>';
        s += T(x, y + 6, (i + 1) + '. ' + e.nombre, { s: 14, w: 800, c: e.tx }) + '</g>';
      });
      s += T(cx, cy - 4, 'Paradigma', { s: 15, w: 800, c: '#334155' }) + T(cx, cy + 16, 'y comunidad', { s: 13, w: 600, c: '#475569' });
      yFin = cy + R + 40;
    } else {
      var y0 = 74, rh2 = 42;
      ET.forEach(function (e, i) {
        var y = y0 + i * (rh2 + 14), act = i === LAB.i;
        s += '<g data-id="' + e.id + '" style="cursor:pointer"><rect x="60" y="' + y + '" width="280" height="' + rh2 + '" rx="10" fill="' + e.pa + '" stroke="' + e.k + '" stroke-width="' + (act ? 3.5 : 1.5) + '"/>';
        s += T(200, y + 27, (i + 1) + '. ' + e.nombre, { s: 15, w: 800, c: e.tx }) + '</g>';
        if (i < ET.length - 1) s += T(200, y + rh2 + 12, '↓', { s: 13, w: 800, c: '#64748B' });
      });
      var yb = y0 + 5 * (rh2 + 14) + rh2 / 2, yt = y0 + 1 * (rh2 + 14) + rh2 / 2;
      s += '<path d="M340 ' + yb + ' h24 V' + yt + ' h-24" fill="none" stroke="#64748B" stroke-width="2" stroke-dasharray="5 4"/>';
      yFin = y0 + 6 * (rh2 + 14) + 6;
    }
    var yV = yFin, ls = parte(A.info.replace(/<[^>]+>/g, ''), m ? 40 : 76), hV = 30 + ls.length * 22;
    s += '<rect x="20" y="' + yV + '" width="' + (W - 40) + '" height="' + hV + '" rx="10" fill="#FFFFFF" stroke="' + A.k + '" stroke-width="2.5"/>';
    ls.forEach(function (l, j) { s += T(W / 2, yV + 28 + j * 22, l, { s: m ? 13 : 15, w: 700, c: A.tx }); });
    var H = yV + hV + 14;
    var al = 'Ciclo de seis etapas según Kuhn. Etapa actual: ' + A.nombre + '. ' + A.info.replace(/<[^>]+>/g, '');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: seis pedestales en anillo alrededor de un disco (el paradigma); una esfera recorre el ciclo */
  function escenaCiclo(esc, M, api) {
    var RGB = M.color.rgb, d = {}, R = 2.6;
    esc.agrega(M.caja(7.4, 0.04, 7.4, { color: '#F8FAFC', arista: '#CBD5E1', pos: [0, -0.02, 0], selec: false, capa: -2 }));
    esc.agrega(M.cilindro(1.1, 1.1, 0.3, 28, { color: '#E2E8F0', arista: '#64748B', pos: [0, 0.15, 0], selec: false }));
    esc.agrega(M.etiqueta([0, 0.4, 0], 'Paradigma', { selec: false, etqColor: RGB('#64748B'), etqTexto: '#334155' }));
    d.p = ET.map(function (e, i) {
      var a = -Math.PI / 2 + i * Math.PI / 3, x = R * Math.cos(a), z = R * Math.sin(a);
      esc.agrega(M.caja(1.1, 0.4, 1.1, { id: e.id, color: e.pa, arista: e.k, pos: [x, 0.2, z] }));
      esc.agrega(M.etiqueta([x * 1.25, 0.45, z * 1.25], e.nombre, { selec: false, etqColor: RGB(e.k), etqTexto: e.tx }));
      return [x, z];
    });
    d.bola = M.esfera(0.28, 12, 16, { color: '#FFFFFF', arista: '#1E293B', pos: [0, 0.75, 0], selec: false });
    esc.agrega(d.bola);
    d.pon = function (anima) {
      var A = ET[LAB.i], p = d.p[LAB.i];
      d.bola.color = RGB(A.k);
      if (anima && !RMQ && esc.anima) esc.anima(d.bola, { pos: [p[0], 0.7, p[1]] }, 450); else d.bola.pos = [p[0], 0.7, p[1]];
    };
    d.pon(false);
    esc.datos = d;
  }
  function fijaC(anima) {
    var api = FIL.figs && FIL.figs.ciclo; if (!api) return;
    if (api.redibuja2d) api.redibuja2d();
    if (api.esc && api.esc.datos) { api.esc.datos.pon(anima); api.esc.pide(); }
  }
  function selC(id, api, origen) {
    if (origen === 'lab') return;
    for (var i = 0; i < ET.length; i++) if (ET[i].id === id && i !== LAB.i) { if (FIL.labs && FIL.labs.ciclo) FIL.labs.ciclo.pon(i); break; }
  }
  function modoC(m, api) { if (m === '3d' && api.esc && api.esc.datos) api.esc.datos.pon(false); }
  function labCiclo(el) {
    el.innerHTML = '<div class="fil-pi"><p class="mb-2">Recorre la historia de una disciplina imaginaria, etapa por etapa.</p>' +
      '<div class="d-flex gap-2 flex-wrap mb-2"><button type="button" class="btn btn-outline-secondary btn-sm fil-pi__op" id="kc-a">← Etapa anterior</button>' +
      '<button type="button" class="btn btn-primary btn-sm fil-pi__op" id="kc-s">Etapa siguiente →</button></div>' +
      '<div class="fil-pi__fb" id="kc-fb" aria-live="polite"></div></div>';
    var fb = el.querySelector('#kc-fb');
    function pinta() {
      var A = ET[LAB.i];
      fb.innerHTML = '<b style="color:' + A.k + '">' + (LAB.i + 1) + '. ' + A.nombre + '.</b> ' + A.info.replace(/<\/?p>/g, '').replace(/^<b>[^<]*<\/b>\s*/, '') +
        (LAB.i === ET.length - 1 ? ' Con «Etapa siguiente» vuelves a la ciencia normal: el ciclo puede repetirse.' : '');
      fijaC(true);
      if (FIL.figs && FIL.figs.ciclo) FIL.figs.ciclo.selecciona(A.id, 'lab');
    }
    el.querySelector('#kc-s').addEventListener('click', function () { LAB.i = LAB.i === ET.length - 1 ? 1 : LAB.i + 1; pinta(); });
    el.querySelector('#kc-a').addEventListener('click', function () { LAB.i = Math.max(0, LAB.i - 1); pinta(); });
    FIL.labs = FIL.labs || {};
    FIL.labs.ciclo = { estado: LAB, etapas: ET, pon: function (i) { LAB.i = i; pinta(); } };
    pinta();
  }

  var MODO = [
    { id: 'exp', nombre: 'Explicar', color: '#0E7490' },
    { id: 'com', nombre: 'Comprender', color: '#B45309' }
  ];

  FIL.pagina({
    area: 'FIL', color: '#0E7490',
    hero: { pregunta: '¿Se conoce igual un planeta que una revolución social?', deco: ['ἐπιστήμη', '✦', 'ley', '◇', '¿?', '∴', 'sentido', '☼'] },
    secciones: [
      {
        id: 'pregunta', nav: '1. La pregunta', apr: 1, titulo: '¿En qué se apoya el conocimiento científico?', color: '#0E7490',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: dos preguntas', h: ['Escribe en tu cuaderno cómo responderías estas dos preguntas: «¿Por qué hay eclipses?» y «¿Por qué hubo una revolución en México en 1910?».', '¿Usaste el mismo tipo de razones en las dos? Al final de la página lo revisarás.'] },
          { t: 'p', h: 'La temática 1.4 del programa es «Fundamentación de los diversos tipos de conocimiento en las ciencias naturales y sociales». Pregunta qué sostiene lo que dicen las ciencias y si las naturales y las sociales conocen de la misma manera. Se relaciona con el primer aprendizaje:' },
          { t: 'cita', txt: '1. Analiza las bases epistemológicas de los diversos tipos de conocimiento, su aplicación en los ámbitos personal y comunitario a través de la lectura de textos, análisis filosófico y el diálogo colaborativo.', autor: 'Programa de Temas Selectos de Filosofía I (2024)', obra: 'Unidad 1. Teoría del conocimiento', ref: 'aprendizaje 1', nota: 'El propósito de la unidad pide aplicar estas distinciones en la vida social e individual.' },
          { t: 'nota', k: 'dato', h: '<b>Lo que ya viste.</b> En Filosofía I (1.5) estudiaste la falsación de Popper, la deducción, la inducción y la hipótesis de Peirce, y el conocimiento situado. Aquí se estudian otras tres respuestas: explicar con leyes, comprender el sentido y el cambio de paradigmas.' }
        ]
      },
      {
        id: 'dilthey', nav: '2. Explicar y comprender', apr: 1, titulo: 'Dilthey: explicar la naturaleza, comprender la vida humana', color: '#B45309',
        bloques: [
          { t: 'p', h: 'Según la <i>Stanford Encyclopedia of Philosophy</i> (SEP), Wilhelm Dilthey distinguió las <b>ciencias de la naturaleza</b> (<i>Naturwissenschaften</i>) de las <b>ciencias del espíritu</b> o ciencias humanas (<i>Geisteswissenschaften</i>), que para él incluyen las humanidades y las ciencias sociales.' },
          { t: 'tabla', cab: ['', 'Ciencias de la naturaleza', 'Ciencias humanas'], filas: [
            ['Buscan sobre todo', 'Explicaciones causales con leyes', 'Comprender las estructuras y fuerzas de la vida humana e histórica'],
            ['Actitud', 'Explicar (<i>Erklären</i>)', 'Comprender (<i>Verstehen</i>)']
          ], pie: 'Según la SEP, «Wilhelm Dilthey». La SEP aclara que la frontera no es absoluta: en psicología, teoría política o economía también hay explicaciones causales.' },
          { t: 'cita', txt: 'Explicamos mediante procesos puramente intelectuales, pero comprendemos mediante la cooperación de todas las fuerzas del ánimo.', autor: 'Wilhelm Dilthey', obra: 'Ideas para una psicología descriptiva y analítica', ref: '1894, citado en la SEP', nota: 'Traducción de esta página a partir de la versión inglesa. Comprender no usa solo el intelecto: pone en juego a toda la persona.' }
        ]
      },
      {
        id: 'hempel', nav: '3. Explicar con leyes', apr: 1, titulo: 'Hempel y Oppenheim: explicar es deducir de leyes', color: '#0E7490',
        bloques: [
          { t: 'p', h: 'En 1948, Carl Hempel y Paul Oppenheim propusieron el <b>modelo nomológico-deductivo</b> (de <i>nómos</i>, ley). Según la SEP, una explicación tiene dos partes: el <b>explanandum</b>, la oración que describe lo que se explica, y el <b>explanans</b>, las oraciones que lo explican.' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '➗', tit: 'Parte deductiva', tag: 'Hempel y Oppenheim, 1948', color: '#0E7490', h: 'El explanandum debe seguirse lógicamente del explanans, y las oraciones del explanans deben ser verdaderas.' },
            { ico: '📏', tit: 'Parte nomológica', tag: 'Hempel y Oppenheim, 1948', color: '#1D4ED8', h: 'El explanans debe incluir al menos una ley de la naturaleza indispensable: sin ella, la deducción no funcionaría.' }
          ] },
          { t: 'p', h: 'El ejemplo de la SEP: la posición futura de Marte se deduce de las leyes del movimiento de Newton, la ley de la gravedad y las masas, posiciones y velocidades actuales del Sol y de Marte.' },
          { t: 'nota', k: 'ojo', h: '<b>El problema del asta.</b> De la altura de un asta y el ángulo del Sol se deduce el largo de su sombra, y eso explica. Pero de la sombra y el ángulo también se deduce la altura del asta, y eso no parece explicar nada. Según la SEP, el modelo no capta que la explicación tiene una dirección.' }
        ]
      },
      {
        id: 'kuhn', nav: '4. Kuhn', apr: 2, titulo: 'Kuhn: paradigmas y revoluciones', color: '#7C3AED',
        bloques: [
          { t: 'p', h: 'En <i>La estructura de las revoluciones científicas</i> (1962), Thomas Kuhn propuso que la ciencia no avanza solo sumando verdades. Según la SEP, la mayor parte del tiempo hay <b>ciencia normal</b>: la comunidad resuelve problemas dentro de un marco que no pone en duda.' },
          { t: 'tabla', cab: ['Sentido de «paradigma»', 'Qué es'], filas: [
            ['Matriz disciplinar', 'Todo lo que comparte una comunidad: teorías, valores, instrumentos, técnicas y supuestos'],
            ['Ejemplar', 'Un logro concreto aceptado (un libro de texto, una solución modelo) que sugiere problemas y cómo resolverlos']
          ], pie: 'Según la SEP, «Thomas Kuhn». Kuhn dijo que el ejemplar era «el aspecto más novedoso y menos comprendido» de su libro.' },
          { t: 'p', h: 'Cuando se acumulan problemas que no se resuelven, llega la crisis y puede haber una revolución. La figura de la sección siguiente recorre ese ciclo.' }
        ]
      },
      {
        id: 'figura', nav: '5. Figura y laboratorio', apr: 2, titulo: 'El ciclo de una ciencia', color: '#7C3AED',
        bloques: [
          { t: 'p', h: 'Avanza por las etapas con los botones del laboratorio o elige una en la lista. Con <b>2D | 3D</b> ves el ciclo como un anillo de pedestales alrededor del paradigma.' },
          { t: 'fig', cfg: { id: 'ciclo', titulo: 'El ciclo de Kuhn', desc: 'Seis etapas en círculo: preparadigma, ciencia normal, anomalías, crisis, revolución y nuevo paradigma.',
            items: ET.map(function (e) { return { id: e.id, nombre: e.nombre, color: e.k, info: e.info }; }),
            svg: svgCiclo, escena: escenaCiclo, alSeleccionar: selC, alCambiarModo: modoC, inicial: 'normal',
            ayuda: 'Elige una etapa o usa los botones del laboratorio.',
            vista: { yaw: 0.2, pitch: 0.75, dist: 10, objetivo: [0, 0.3, 0], distMovil: 12, pitchMovil: 0.8, objetivoMovil: [0, 0.3, 0], autoGiro: 0, aspecto: 0.6, aspectoTableta: 0.7, aspectoMovil: 1 },
            pie: 'Etapas según la SEP, «Thomas Kuhn» (La estructura de las revoluciones científicas, 1962).' } },
          { t: 'lab', tit: 'Laboratorio: recorre el ciclo', h: 'Usa los botones. Después de la etapa 6, el ciclo vuelve a la ciencia normal.', init: labCiclo },
          { t: 'clasifica', tit: 'Laboratorio: ¿explicar o comprender?', h: 'Clasifica cada pregunta según la actitud que pide, en el sentido de Dilthey.', cats: MODO, items: [
            { txt: '¿Por qué el agua hierve a menor temperatura en la montaña?', cat: 'exp', por: 'Se explica con leyes físicas.' },
            { txt: '¿Qué significaba la tierra para los campesinos zapatistas?', cat: 'com', por: 'Pide comprender un sentido vivido.' },
            { txt: '¿Dónde estará Marte dentro de un año?', cat: 'exp', por: 'Es el ejemplo de la SEP del modelo nomológico-deductivo.' },
            { txt: '¿Por qué una comunidad celebra el Día de Muertos con ofrendas?', cat: 'com', por: 'Pide comprender prácticas y creencias.' },
            { txt: '¿Cuánto mide la sombra de un asta de 10 m al mediodía?', cat: 'exp', por: 'Se deduce de leyes y condiciones.' },
            { txt: '¿Qué quiso decir un poeta con un verso?', cat: 'com', por: 'Interpretar exige comprender.' }
          ] }
        ]
      },
      {
        id: 'aplica', nav: '6. Aplica', apr: 1, titulo: 'Las ciencias naturales y sociales en tu vida', color: '#0E7490',
        bloques: [
          { t: 'p', h: 'Vuelve a tus dos preguntas del inicio (los eclipses y la Revolución de 1910) y sigue estos pasos.' },
          { t: 'acordeon', items: [
            { tit: '1. ¿Hay una ley?', h: '¿Tu respuesta se deduce de una ley y de unas condiciones, como en el modelo de Hempel y Oppenheim?' },
            { tit: '2. ¿Hay un sentido que comprender?', h: '¿Necesitas entender qué querían, temían o esperaban las personas (Dilthey)?' },
            { tit: '3. ¿Desde qué paradigma respondes?', h: '¿Qué supuestos compartes con tu comunidad (libros, maestros, ciencia de tu época) sin ponerlos en duda (Kuhn)?' },
            { tit: '4. Compara', h: 'Escribe qué tienen en común y en qué se distinguen las dos respuestas.' }
          ] },
          { t: 'intenta', tit: 'Actividad final: diálogo entre ciencias', h: ['En equipos, elijan un problema de su comunidad (por ejemplo, inundaciones en temporada de lluvias).', 'Escriban qué explicaría una ciencia natural y qué comprendería una ciencia social, y por qué hacen falta las dos.'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Hempel', q: 'Según el modelo nomológico-deductivo, ¿qué debe incluir siempre el explanans?', ops: ['Al menos una ley de la naturaleza indispensable', 'Una opinión del investigador', 'Una encuesta', 'Una metáfora'], ok: 0,
          porOps: ['Exacto: es la parte nomológica.', 'No: debe ser verdadero y deductivo.', 'No es un requisito del modelo.', 'No es un requisito del modelo.'],
          pasos: [['Dos partes:', 'deductiva y nomológica (Hempel y Oppenheim, 1948).']] },
        { t: 'opcion', tema: 'Kuhn', q: 'Según Kuhn, ¿qué hace la comunidad durante la ciencia normal?', ops: ['Resuelve rompecabezas dentro del paradigma', 'Pone a prueba la teoría que la guía todos los días', 'Abandona el paradigma', 'No investiga'], ok: 0,
          porOps: ['Exacto.', 'En la ciencia normal no se pone a prueba la teoría que guía.', 'Eso ocurre en una revolución.', 'Investiga, pero dentro del paradigma.'],
          pasos: [['SEP:', '«Thomas Kuhn».']] },
        { t: 'vf', tema: 'Fuentes', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'Para Dilthey, las ciencias humanas incluyen las humanidades y las ciencias sociales.', v: true, por: 'Según la SEP.' },
          { txt: 'El contraejemplo del asta muestra que el modelo de Hempel capta bien la dirección de la explicación.', v: false, por: 'Muestra lo contrario.' },
          { txt: 'Para Kuhn, las revoluciones científicas son acumulativas.', v: false, por: 'No lo son: puede haber «pérdida de Kuhn».' },
          { txt: 'Inconmensurabilidad significa que las teorías no se pueden comparar en absoluto.', v: false, por: 'Significa que falta una medida común, no que sean incomparables del todo.' }
        ], pasos: [['Recuerda:', 'Dilthey; el asta; pérdida de Kuhn; inconmensurabilidad.']] },
        { t: 'relaciona', tema: 'Conceptos', q: 'Relaciona cada concepto con su autor.', pares: [['Comprender (Verstehen)', 'Dilthey'], ['Modelo nomológico-deductivo', 'Hempel y Oppenheim'], ['Paradigma', 'Kuhn'], ['Pérdida de Kuhn', 'Revolución científica']],
          pasos: [['Fechas:', 'Dilthey, 1894; Hempel y Oppenheim, 1948; Kuhn, 1962.']] },
        { t: 'ordena', tema: 'Kuhn', q: 'Ordena las etapas del ciclo de Kuhn.', mostrar: ['Crisis', 'Ciencia normal', 'Revolución', 'Anomalías'], orden: [3, 1, 4, 2],
          pasos: [['Ciclo:', 'ciencia normal → anomalías → crisis → revolución.']] },
        { t: 'completa', tema: 'Conceptos', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'La oración que describe lo que se explica se llama ______.', r: ['explanandum'] },
          { l: 'Para Kuhn, un logro concreto que sirve de modelo es un ______.', r: ['ejemplar'] },
          { l: 'Dilthey: las ciencias de la naturaleza explican; las humanas ______.', r: ['comprenden'] }
        ], pasos: [['Hempel:', '1948.'], ['Kuhn:', '1962.'], ['Dilthey:', '1894.']] },
        { t: 'abierta', tema: 'Aplicación', q: '¿Puede estudiarse la pobreza solo con explicaciones causales y estadísticas? Responde con Dilthey y con un ejemplo.', criterios: ['Distinguí explicar y comprender.', 'Usé a Dilthey.', 'Reconocí que la frontera no es absoluta.', 'Di un ejemplo concreto.'],
          por: 'Respuesta modelo: «No solo con ellas. Las estadísticas pueden explicar causas, como la relación entre ingreso y escolaridad, y la SEP recuerda que en las ciencias sociales también hay explicación causal. Pero Dilthey diría que para conocer la pobreza hay que comprender cómo la viven las personas: sus esperanzas, su vergüenza, sus estrategias. Una entrevista a una familia muestra cosas que un promedio no muestra.»' }
      ]
    },
    glosario: [
      ['Ciencias de la naturaleza', 'En Dilthey, las que buscan sobre todo explicaciones causales con leyes.', 'SEP, «Wilhelm Dilthey»'],
      ['Ciencias del espíritu', 'En Dilthey, las ciencias humanas, que incluyen humanidades y ciencias sociales.', 'SEP, «Wilhelm Dilthey»'],
      ['Explicar (Erklären)', 'Dar razón de un fenómeno por causas y leyes, con procesos intelectuales.', 'Dilthey (1894)'],
      ['Comprender (Verstehen)', 'Captar el sentido de la vida humana con todas las fuerzas del ánimo.', 'Dilthey (1894)'],
      ['Modelo nomológico-deductivo', 'Explicar es deducir el fenómeno de leyes y condiciones verdaderas.', 'Hempel y Oppenheim (1948)'],
      ['Explanandum', 'La oración que describe lo que se explica.', 'SEP, «20th Century Theories of Scientific Explanation»'],
      ['Explanans', 'Las oraciones que explican: al menos una ley y las condiciones.', 'SEP, «20th Century Theories of Scientific Explanation»'],
      ['Ciencia normal', 'Investigación dentro de un paradigma que resuelve rompecabezas sin poner a prueba la teoría que guía.', 'Kuhn (1962), SEP'],
      ['Paradigma', 'Matriz disciplinar compartida o ejemplar concreto que sirve de modelo.', 'Kuhn (1962), SEP'],
      ['Anomalía', 'Rompecabezas que se resiste a resolverse dentro del paradigma.', 'Kuhn (1962), SEP'],
      ['Revolución científica', 'Revisión o reemplazo del paradigma; no es acumulativa.', 'Kuhn (1962), SEP'],
      ['Inconmensurabilidad', 'Falta de una medida común para comparar teorías de paradigmas distintos.', 'Kuhn, según la SEP']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (julio de 2024). <i>Programas de Estudio 2024</i>, primera edición: Temas Selectos de Filosofía I, unidad 1 (propósito, aprendizajes y temática).',
      '<a href="https://plato.stanford.edu/entries/dilthey/" target="_blank" rel="noopener">«Wilhelm Dilthey»</a>. <i>Stanford Encyclopedia of Philosophy</i>.',
      '<a href="https://plato.stanford.edu/entries/scientific-explanation-20th/" target="_blank" rel="noopener">«20th Century Theories of Scientific Explanation»</a>. <i>Stanford Encyclopedia of Philosophy</i> (Hempel y Oppenheim, 1948).',
      '<a href="https://plato.stanford.edu/entries/thomas-kuhn/" target="_blank" rel="noopener">«Thomas Kuhn»</a>. <i>Stanford Encyclopedia of Philosophy</i> (La estructura de las revoluciones científicas, 1962).'
    ]
  });
})();
