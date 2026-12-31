/* TSF2-U2-T03 · 2.3 Valores de la democracia y cultura de la paz (verificación 127)
   HERO: Galtung · ONU 1999 · Manifiesto 2000
   Fuentes comprobadas (sin inventar), leídas el 2026-12-31: programa 2024 de Temas Selectos de Filosofía II (unidad 2:
   aprendizaje 1 y temática «Valores de la democracia y cultura de la paz»); Wikipedia en inglés «Johan Galtung» (Oslo,
   1930 - Bærum, 2024; Instituto de Investigación para la Paz de Oslo, 1959; Journal of Peace Research, 1964; paz negativa,
   «la ausencia de conflicto violento abierto»; paz positiva, «relaciones de colaboración y apoyo»; violencia estructural,
   formas indirectas que nacen de estructuras sociales, económicas y políticas; violencia cultural, artículo de 1990: ideas
   que legitiman la violencia directa o estructural; «Violence, Peace and Peace Research», 1969; la paz como ausencia de
   las tres violencias); Wikipedia en inglés «Culture of peace» (resolución 53/243 de la Asamblea General de la ONU, 13 de
   septiembre de 1999, redactada por la UNESCO; de una cultura de guerra y violencia a una cultura de paz y no violencia;
   ocho ámbitos de acción; Año Internacional 2000; Decenio 2001-2010; Manifiesto 2000 de premios Nobel de la Paz: respetar
   la vida y la dignidad, practicar la no violencia, defender la libertad de expresión; más de 74 millones de firmas).
   Las traducciones son de esta página. Conserva saltos de línea LF. */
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
     Figura: el triángulo de la violencia de Galtung. Arriba, la violencia directa (visible); abajo, la estructural y la
     cultural (invisibles), separadas por una línea de «lo que se ve». El laboratorio quita cada violencia y la figura
     dice qué tipo de paz se alcanza. La línea de lo visible es imagen de esta página.
     ====================================================================== */
  var VIO = [
    { id: 'dir', nombre: 'Directa', k: '#B91C1C', pa: '#FEE2E2', info: 'La violencia abierta: golpes, ataques, guerra. Es la que se ve.', ej: 'Una pelea a la salida de la escuela.' },
    { id: 'est', nombre: 'Estructural', k: '#B45309', pa: '#FEF3C7', info: 'Formas indirectas que nacen de estructuras sociales, económicas y políticas: opresión y explotación.', ej: 'Una colonia sin agua mientras otras sí la tienen.' },
    { id: 'cul', nombre: 'Cultural', k: '#7C3AED', pa: '#EDE9FE', info: 'Ideas y creencias que legitiman la violencia directa o la estructural, y la hacen parecer natural.', ej: 'Chistes y dichos que desprecian a un grupo.' }
  ];
  var LAB = { dir: true, est: true, cul: true, sel: 'est' };
  function estado() {
    if (LAB.dir) return { t: 'Hay violencia directa: no hay paz.', c: '#B91C1C', p: 'Sin paz' };
    if (LAB.est || LAB.cul) return { t: 'Paz negativa: no hay conflicto violento abierto, pero quedan violencias que no se ven.', c: '#B45309', p: 'Paz negativa' };
    return { t: 'Sin las tres violencias: más cerca de la paz positiva, con relaciones de colaboración y apoyo.', c: '#047857', p: 'Paz positiva' };
  }
  function svgTri(api) {
    var m = !!(api && api.movil), W = m ? 400 : 720, s = '', S = VIO.filter(function (v) { return v.id === LAB.sel; })[0] || VIO[1], E = estado();
    s += T(W / 2, 30, 'El triángulo de la violencia', { s: 18, c: '#334155' });
    s += T(W / 2, 54, 'Johan Galtung', { s: 14, w: 700, c: '#64748B' });
    var cx = W / 2, top = 76, base = m ? 300 : 300, half = m ? 150 : 210;
    var P = { dir: [cx, top + 30], est: [cx - half + 40, base - 26], cul: [cx + half - 40, base - 26] };
    s += '<polygon points="' + cx + ',' + top + ' ' + (cx + half) + ',' + base + ' ' + (cx - half) + ',' + base + '" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>';
    var yL = top + (base - top) * 0.42;
    s += '<line x1="' + (m ? 12 : 60) + '" y1="' + yL + '" x2="' + (W - (m ? 12 : 60)) + '" y2="' + yL + '" stroke="#1D4ED8" stroke-width="2" stroke-dasharray="8 6"/>';
    s += T(W - (m ? 14 : 62), yL - 8, 'lo que se ve', { s: 12, w: 700, c: '#1D4ED8', a: 'end' }) + T(W - (m ? 14 : 62), yL + 18, 'lo que no se ve', { s: 12, w: 700, c: '#1D4ED8', a: 'end' });
    VIO.forEach(function (v) {
      var p = P[v.id], on = LAB[v.id], act = v === S, w = m ? 104 : 140, h = 42;
      s += '<g data-id="' + v.id + '" style="cursor:pointer"><rect x="' + (p[0] - w / 2) + '" y="' + (p[1] - h / 2) + '" width="' + w + '" height="' + h + '" rx="10" fill="' + (on ? v.pa : '#FFFFFF') + '" stroke="' + (on ? v.k : '#CBD5E1') + '" stroke-width="' + (act ? 4 : 2) + '"' + (on ? '' : ' stroke-dasharray="6 4"') + '/>';
      s += T(p[0], p[1] + 6, on ? v.nombre : v.nombre + ' (quitada)', { s: m ? 13 : 15, w: 800, c: on ? v.k : '#94A3B8' }) + '</g>';
    });
    var yE = base + 22;
    s += '<rect x="' + (W / 2 - (m ? 90 : 110)) + '" y="' + yE + '" width="' + (m ? 180 : 220) + '" height="34" rx="17" fill="#FFFFFF" stroke="' + E.c + '" stroke-width="2.5"/>';
    s += T(W / 2, yE + 23, E.p, { s: 15, w: 800, c: E.c });
    var le = parte(E.t, m ? 42 : 76), yT = yE + 58;
    le.forEach(function (l, j) { s += T(W / 2, yT + j * 21, l, { s: m ? 13 : 14, w: 700, c: E.c }); });
    var yI = yT + le.length * 21 + 4, li = parte('Violencia ' + S.nombre.toLowerCase() + ': ' + S.info.charAt(0).toLowerCase() + S.info.slice(1) + ' Ejemplo de esta página: ' + S.ej, m ? 42 : 78), hI = 24 + li.length * 21;
    s += '<rect x="20" y="' + yI + '" width="' + (W - 40) + '" height="' + hI + '" rx="10" fill="#FFFFFF" stroke="' + S.k + '" stroke-width="2.5"/>';
    li.forEach(function (l, j) { s += T(W / 2, yI + 24 + j * 21, l, { s: m ? 13 : 14, w: 700, c: S.k }); });
    var H = yI + hI + 14;
    var al = 'Triángulo de la violencia: ' + VIO.map(function (v) { return v.nombre + (LAB[v.id] ? ' presente' : ' quitada'); }).join(', ') + '. ' + E.t;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: tres prismas en los vértices de un triángulo; la directa sobresale de un plano azul (lo que se ve) y las otras dos
     quedan debajo; al quitar una violencia, su prisma se hunde */
  function escenaTri(esc, M, api) {
    var RGB = M.color.rgb, d = { p: {} }, P = { dir: [0, -1.3], est: [-1.6, 1.1], cul: [1.6, 1.1] }, H = { dir: 2.4, est: 1.2, cul: 1.2 };
    esc.agrega(M.caja(6.5, 0.04, 5.5, { color: '#F8FAFC', arista: '#CBD5E1', pos: [0, -0.02, 0], selec: false, capa: -2 }));
    esc.agrega(M.caja(6.5, 0.02, 5.5, { color: '#DBEAFE', arista: '#1D4ED8', pos: [0, 1.5, 0], alfa: 0.25, selec: false }));
    esc.agrega(M.etiqueta([3.2, 1.6, -2.6], 'lo que se ve', { selec: false, etqColor: RGB('#1D4ED8'), etqTexto: '#1D4ED8' }));
    VIO.forEach(function (v) {
      var o = M.caja(1.2, 1, 1.2, { id: v.id, color: v.pa, arista: v.k, pos: [P[v.id][0], H[v.id] / 2, P[v.id][1]], esc: [1, H[v.id], 1] });
      esc.agrega(o); d.p[v.id] = o;
      esc.agrega(M.etiqueta([P[v.id][0], 0.2, P[v.id][1] + 0.9], v.nombre, { selec: false, etqColor: RGB(v.k), etqTexto: v.k }));
    });
    d.pon = function (anima) {
      VIO.forEach(function (v) {
        var h = LAB[v.id] ? H[v.id] : 0.05, o = d.p[v.id], obj = { pos: [o.pos[0], h / 2, o.pos[2]], esc: [1, h, 1] };
        if (anima && !RMQ && esc.anima) esc.anima(o, obj, 320); else { o.pos = obj.pos; o.esc = obj.esc; }
      });
    };
    d.pon(false);
    esc.datos = d;
  }
  function fijaV(anima) {
    var api = FIL.figs && FIL.figs.triangulo; if (!api) return;
    if (api.redibuja2d) api.redibuja2d();
    if (api.esc && api.esc.datos) { api.esc.datos.pon(anima); api.esc.pide(); }
  }
  function selV(id, api) { if (VIO.some(function (v) { return v.id === id; })) { LAB.sel = id; if (api && api.redibuja2d) api.redibuja2d(); } }
  function modoV(m, api) { if (m === '3d' && api.esc && api.esc.datos) api.esc.datos.pon(false); }
  function labTri(el) {
    el.innerHTML = '<div class="fil-pi"><p class="mb-2"><b>Piensa en tu comunidad. ¿Qué violencias hay?</b> Desmarca las que lograrían quitar.</p>' +
      VIO.map(function (v) { return '<div class="form-check"><input class="form-check-input" type="checkbox" id="vt-' + v.id + '" checked><label class="form-check-label" for="vt-' + v.id + '">Violencia ' + v.nombre.toLowerCase() + '</label></div>'; }).join('') +
      '<div class="fil-pi__fb" id="vt-fb" aria-live="polite"></div></div>';
    var fb = el.querySelector('#vt-fb');
    function pinta() {
      VIO.forEach(function (v) { LAB[v.id] = el.querySelector('#vt-' + v.id).checked; });
      var E = estado(); fb.innerHTML = '<b style="color:' + E.c + '">' + E.p + ':</b> ' + E.t;
      fijaV(true);
    }
    el.querySelectorAll('input').forEach(function (i) { i.addEventListener('change', pinta); });
    FIL.labs = FIL.labs || {};
    FIL.labs.triangulo = { estado: LAB, paz: estado, pon: function (o) { ['dir', 'est', 'cul'].forEach(function (k) { if (k in o) el.querySelector('#vt-' + k).checked = !!o[k]; }); pinta(); } };
    pinta();
  }

  var TIP = VIO.map(function (v) { return { id: v.id, nombre: 'Violencia ' + v.nombre.toLowerCase(), color: v.k }; });

  FIL.pagina({
    area: 'FIL', color: '#047857',
    hero: { pregunta: '¿La paz es solo que no haya guerra?', deco: ['εἰρήνη', '✦', 'pax', '◇', '1999', '∴', '☮', '☼'] },
    secciones: [
      {
        id: 'pregunta', nav: '1. La pregunta', apr: 1, titulo: '¿Qué es la paz?', color: '#047857',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: completa la frase', h: ['Completa: «Mi escuela estaría en paz si…».', 'Revisa tu respuesta: ¿solo hablaste de que no haya peleas, o también de otras cosas?'] },
          { t: 'p', h: 'La tercera temática de la unidad es «Valores de la democracia y cultura de la paz». Se relaciona con el primer aprendizaje, que propone la cultura de la paz como alternativa a la violencia:' },
          { t: 'cita', txt: '1. Analiza y argumenta las condiciones políticas e ideológicas, entre otras, para la construcción de la ciudadanía hacia y desde una cultura de la paz como una alternativa contra la violencia generalizada actual.', autor: 'Programa de Temas Selectos de Filosofía II (2024)', obra: 'Unidad 2. Repercusiones de la filosofía política en el mundo actual', ref: 'aprendizaje 1', nota: 'El propósito de la unidad habla de convivir en la diversidad cultural.' }
        ]
      },
      {
        id: 'galtung', nav: '2. Galtung', apr: 1, titulo: 'Galtung: paz negativa y paz positiva', color: '#B91C1C',
        bloques: [
          { t: 'p', h: 'El sociólogo noruego Johan Galtung (1930-2024) fue uno de los principales fundadores de los estudios sobre la paz. En 1959 fundó el Instituto de Investigación para la Paz de Oslo y en 1964 la primera revista académica del tema, el <i>Journal of Peace Research</i>.' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '🕊', tit: 'Paz negativa', tag: 'Galtung', color: '#B45309', h: '«La ausencia de conflicto violento abierto».' },
            { ico: '🤝', tit: 'Paz positiva', tag: 'Galtung', color: '#047857', h: 'Además, «relaciones de colaboración y apoyo» entre grupos que estaban en conflicto.' }
          ] },
          { t: 'p', h: 'En el artículo «Violencia, paz e investigación para la paz» (1969), Galtung habló de la <b>violencia estructural</b>: formas indirectas de violencia que nacen de estructuras sociales, económicas y políticas, como la opresión y la explotación. En 1990 desarrolló la idea de <b>violencia cultural</b>: ideas y creencias que hacen parecer natural o aceptable la violencia directa o la estructural. Según la Wikipedia en inglés, la paz se caracteriza por la ausencia de las tres.' }
        ]
      },
      {
        id: 'onu', nav: '3. Cultura de paz', apr: 2, titulo: 'La Declaración sobre una Cultura de Paz (1999)', color: '#1D4ED8',
        bloques: [
          { t: 'p', h: 'El 13 de septiembre de 1999, la Asamblea General de la ONU adoptó la resolución 53/243, redactada por la UNESCO: la Declaración y Programa de Acción sobre una Cultura de Paz. Propone pasar de una cultura de guerra y violencia a una cultura de paz y no violencia, en ocho ámbitos:' },
          { t: 'tabla', cab: ['Ámbito de acción', 'Valor de la democracia que pone en juego (de esta página)'], filas: [
            ['Educación para la paz', 'Diálogo'],
            ['Desarrollo económico y social sostenible', 'Justicia'],
            ['Respeto de todos los derechos humanos', 'Dignidad'],
            ['Igualdad entre mujeres y hombres', 'Igualdad'],
            ['Participación democrática', 'Participación'],
            ['Comprensión, tolerancia y solidaridad', 'Tolerancia y solidaridad'],
            ['Comunicación participativa y libre circulación de información', 'Libertad de expresión'],
            ['Paz y seguridad internacionales', 'Cooperación']
          ], pie: 'Los ocho ámbitos vienen de la Wikipedia en inglés; la segunda columna es una lectura de esta página.' },
          { t: 'p', h: 'La ONU declaró el año 2000 Año Internacional de la Cultura de la Paz, y 2001-2010 Decenio Internacional de una cultura de paz y no violencia para los niños del mundo. Premios Nobel de la Paz redactaron el <b>Manifiesto 2000</b> para decirlo en palabras de todos los días: respetar la vida y la dignidad, practicar la no violencia, defender la libertad de expresión. Al terminar el año lo habían firmado más de 74 millones de personas.' }
        ]
      },
      {
        id: 'valores', nav: '4. Valores', apr: 2, titulo: 'Los valores de la democracia en la vida diaria', color: '#7C3AED',
        bloques: [
          { t: 'acordeon', items: [
            { tit: 'Diálogo', h: 'Resolver los desacuerdos con palabras, escuchando antes de responder.' },
            { tit: 'Tolerancia', h: 'Aceptar que otros piensen y vivan distinto, mientras no dañen a nadie.' },
            { tit: 'Igualdad', h: 'Tratar a todos con la misma dignidad, sin importar su origen o su género.' },
            { tit: 'Participación', h: 'Tomar parte en las decisiones comunes, como en la asamblea de grupo.' },
            { tit: 'Solidaridad', h: 'Apoyar a quien lo necesita, también cuando no nos conviene.' }
          ] },
          { t: 'nota', k: 'tip', h: '<b>Une las ideas.</b> Cada valor ataca una de las violencias de Galtung: el diálogo, a la directa; la igualdad y la solidaridad, a la estructural; la tolerancia, a la cultural. Esta relación es una propuesta de esta página para discutir en clase.' }
        ]
      },
      {
        id: 'figura', nav: '5. Figura y laboratorio', apr: 1, titulo: 'El triángulo de la violencia', color: '#047857',
        bloques: [
          { t: 'p', h: 'Desmarca en el laboratorio las violencias que tu comunidad lograría quitar y mira qué tipo de paz se alcanza. Elige un recuadro para leer cada violencia. Con <b>2D | 3D</b>, la violencia directa sobresale del plano de lo que se ve y las otras quedan abajo.' },
          { t: 'fig', cfg: { id: 'triangulo', titulo: 'El triángulo de la violencia', desc: 'Triángulo con la violencia directa arriba (visible) y la estructural y la cultural abajo (invisibles).',
            items: VIO.map(function (v) { return { id: v.id, nombre: 'Violencia ' + v.nombre.toLowerCase(), color: v.k, info: '<p><b>Violencia ' + v.nombre.toLowerCase() + '.</b> ' + v.info + '</p>' }; }),
            svg: svgTri, escena: escenaTri, alSeleccionar: selV, alCambiarModo: modoV, inicial: 'est',
            ayuda: 'Elige una violencia o desmarca las casillas del laboratorio.',
            vista: { yaw: 0.3, pitch: 0.5, dist: 9, objetivo: [0, 1, 0], distMovil: 11, pitchMovil: 0.55, objetivoMovil: [0, 1, 0], autoGiro: 0, aspecto: 0.55, aspectoTableta: 0.65, aspectoMovil: 0.95 },
            pie: 'Wikipedia en inglés, «Johan Galtung». La línea de «lo que se ve» y los ejemplos son de esta página.' } },
          { t: 'lab', tit: 'Laboratorio: ¿qué paz alcanzamos?', h: 'Desmarca las violencias que se quitarían.', init: labTri },
          { t: 'clasifica', tit: 'Laboratorio: ¿qué violencia es?', h: 'Clasifica cada caso según Galtung.', cats: TIP, items: [
            { txt: 'Dos grupos se golpean en el parque.', cat: 'dir', por: 'Violencia abierta.' },
            { txt: 'Un barrio no tiene escuela porque nunca se presupuestó.', cat: 'est', por: 'Nace de una estructura económica y política.' },
            { txt: 'Un dicho popular que presenta a un grupo como inferior.', cat: 'cul', por: 'Legitima la violencia.' },
            { txt: 'Un salario que no alcanza para vivir, mientras otros acumulan.', cat: 'est', por: 'Explotación.' },
            { txt: 'Una amenaza con un arma.', cat: 'dir', por: 'Violencia directa.' },
            { txt: 'Creer que «siempre ha sido así» y no se puede cambiar.', cat: 'cul', por: 'Hace parecer natural la violencia.' }
          ] }
        ]
      },
      {
        id: 'aplica', nav: '6. Aplica', apr: 2, titulo: 'Un manifiesto del grupo', color: '#7C3AED',
        bloques: [
          { t: 'intenta', tit: 'Actividad final: su propio manifiesto', h: ['Como el Manifiesto 2000, redacten en grupo cinco compromisos para su plantel, uno contra cada violencia de Galtung y dos con valores de la democracia.', 'Revisen en un mes cuáles cumplieron.'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Galtung', q: 'Para Galtung, la paz negativa es…', ops: ['la ausencia de conflicto violento abierto', 'una paz mala', 'la guerra', 'la justicia social completa'], ok: 0,
          porOps: ['Exacto.', 'No: «negativa» significa ausencia.', 'No.', 'Eso se acerca a la paz positiva.'],
          pasos: [['Galtung:', 'negativa = sin violencia abierta; positiva = colaboración y apoyo.']] },
        { t: 'opcion', tema: 'Violencia', q: 'La violencia que nace de estructuras sociales, económicas y políticas es la…', ops: ['estructural', 'directa', 'cultural', 'deportiva'], ok: 0,
          porOps: ['Exacto.', 'La directa es abierta.', 'La cultural legitima a las otras.', 'No.'],
          pasos: [['Fuente:', 'Wikipedia en inglés, «Johan Galtung».']] },
        { t: 'vf', tema: 'Fuentes', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'La ONU adoptó la Declaración sobre una Cultura de Paz en 1999.', v: true, por: 'Resolución 53/243.' },
          { txt: 'La declaración tiene tres ámbitos de acción.', v: false, por: 'Tiene ocho.' },
          { txt: 'Más de 74 millones de personas firmaron el Manifiesto 2000.', v: true, por: 'Al terminar el año 2000.' },
          { txt: 'Galtung fundó el Journal of Peace Research en 1964.', v: true, por: 'La primera revista del tema.' }
        ], pasos: [['Recuerda:', '1999; ocho; 74 millones; 1964.']] },
        { t: 'relaciona', tema: 'Conceptos', q: 'Relaciona cada concepto con su descripción.', pares: [['Violencia directa', 'Se ve: golpes, ataques'], ['Violencia estructural', 'Opresión y explotación'], ['Violencia cultural', 'Ideas que la justifican'], ['Paz positiva', 'Colaboración y apoyo']],
          pasos: [['Galtung:', 'tres violencias y dos paces.']] },
        { t: 'ordena', tema: 'Historia', q: 'Ordena del 1 al 4, del más antiguo al más reciente.', mostrar: ['Declaración sobre una Cultura de Paz', 'Instituto de Oslo', 'Artículo sobre violencia cultural', 'Journal of Peace Research'], orden: [4, 1, 3, 2],
          pasos: [['Fechas:', '1959 → 1964 → 1990 → 1999.']] },
        { t: 'completa', tema: 'Conceptos', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'La paz ______ incluye relaciones de colaboración y apoyo.', r: ['positiva'] },
          { l: 'La violencia ______ hace parecer natural a las otras.', r: ['cultural'] },
          { l: 'La ONU propone pasar a una cultura de paz y no ______.', r: ['violencia'] }
        ], pasos: [['Fuentes:', 'Wikipedia en inglés.']] },
        { t: 'abierta', tema: 'Aplica', q: '¿Tu escuela vive en paz negativa o positiva? Argumenta con Galtung.', criterios: ['Distinguí paz negativa y positiva.', 'Identifiqué al menos dos tipos de violencia.', 'Di ejemplos de mi escuela.', 'Propuse un valor de la democracia para mejorar.'],
          por: 'Respuesta modelo: «Vive en paz negativa: casi no hay peleas, así que no hay mucha violencia directa. Pero hay violencia estructural, porque los del turno vespertino tienen menos servicios, y cultural, porque hay apodos que desprecian a algunos compañeros. Para acercarnos a la paz positiva propongo la igualdad en los servicios y la tolerancia en el trato.»' }
      ]
    },
    glosario: [
      ['Paz negativa', 'Ausencia de conflicto violento abierto.', 'Galtung, Wikipedia en inglés'],
      ['Paz positiva', 'Relaciones de colaboración y apoyo entre grupos antes en conflicto.', 'Galtung, Wikipedia en inglés'],
      ['Violencia directa', 'Violencia abierta y visible.', 'Galtung, Wikipedia en inglés'],
      ['Violencia estructural', 'Formas indirectas de violencia que nacen de estructuras sociales, económicas y políticas.', 'Galtung, Wikipedia en inglés'],
      ['Violencia cultural', 'Ideas y creencias que legitiman la violencia directa o estructural.', 'Galtung, 1990'],
      ['Triángulo de la violencia', 'Las tres violencias de Galtung: directa, estructural y cultural.', 'Wikipedia en inglés'],
      ['Cultura de paz', 'Paso de una cultura de guerra y violencia a una de paz y no violencia.', 'ONU, resolución 53/243 (1999)'],
      ['No violencia', 'Resolver los conflictos sin violencia; compromiso del Manifiesto 2000.', 'Wikipedia en inglés'],
      ['Manifiesto 2000', 'Texto de premios Nobel de la Paz con compromisos personales; más de 74 millones de firmas.', 'Wikipedia en inglés'],
      ['Tolerancia', 'Aceptar que otros piensen y vivan distinto; ámbito de la declaración de 1999.', 'ONU, 1999'],
      ['Solidaridad', 'Apoyo mutuo; ámbito de la declaración de 1999.', 'ONU, 1999'],
      ['Valores de la democracia', 'Diálogo, tolerancia, igualdad, participación y solidaridad, entre otros.', 'Esta página, a partir de la declaración de 1999']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (julio de 2024). <i>Programas de Estudio 2024</i>, primera edición: Temas Selectos de Filosofía II, unidad 2 (propósito, aprendizajes y temática).',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Johan_Galtung" target="_blank" rel="noopener">«Johan Galtung»</a>.',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Culture_of_peace" target="_blank" rel="noopener">«Culture of peace»</a>.'
    ]
  });
})();
