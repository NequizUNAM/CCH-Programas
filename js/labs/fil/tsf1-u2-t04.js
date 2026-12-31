/* TSF1-U2-T04 · 2.4 Buenas prácticas para el desarrollo sostenible y la dignidad humana (verificación 123)
   HERO: Brundtland · Agenda 2030 · chinampas de Xochimilco
   Fuentes comprobadas (sin inventar), leídas el 2026-12-31: programa 2024 de Temas Selectos de Filosofía I (unidad 2:
   aprendizaje 2 y temática «Buenas prácticas para el desarrollo sostenible y la dignidad humana en el ámbito local y
   regional»); Wikipedia en inglés «Our Common Future» (1987, Oxford University Press, Comisión Mundial sobre el Medio
   Ambiente y el Desarrollo presidida por Gro Harlem Brundtland; factores económicos, ambientales y sociales ligados;
   pobreza y equidad); Wikipedia en español «Desarrollo sostenible» (traducción de la definición, tres pilares
   interdependientes, Agenda 2030 con 17 objetivos); Wikipedia en inglés «Sustainable Development Goals» (25 de
   septiembre de 2015, resolución «Transforming our world», 17 objetivos, 169 metas, «Leave No One Behind»);
   Wikipedia en español «Declaración Universal de los Derechos Humanos» (art. 1; 10 de diciembre de 1948, París,
   resolución 217 A (III)); Wikipedia en inglés «Chinampa» (construcción, hasta 7 cosechas al año, amenazas, 2018 GIAHS
   de la ONU) y UNESCO, Patrimonio Mundial n.º 412 «Historic Centre of Mexico City and Xochimilco» (1987).
   Las traducciones del inglés son de esta página. No se repite a Ostrom (Filosofía I 2.5) ni a Jonas (Filosofía II).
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
     Figura: los tres pilares (ambiental, social, económico) como tres círculos que se cruzan. El laboratorio marca
     qué pilares atiende una propuesta y si respeta la dignidad de todas las personas; la figura ilumina la región.
     La regla «sin dignidad no es buena práctica» es criterio de esta página, a partir del art. 1 de la Declaración.
     ====================================================================== */
  var PIL = [
    { id: 'amb', nombre: 'Ambiental', k: '#047857', tx: '#065F46', pa: '#D1FAE5',
      info: '<p><b>Pilar ambiental.</b> Cuidar el agua, el suelo, el aire y los seres vivos para que las generaciones futuras también puedan satisfacer sus necesidades.</p>' },
    { id: 'soc', nombre: 'Social', k: '#1D4ED8', tx: '#1E40AF', pa: '#DBEAFE',
      info: '<p><b>Pilar social.</b> Atender las necesidades de las personas, empezando por las más pobres, y no dejar a nadie atrás.</p>' },
    { id: 'eco', nombre: 'Económico', k: '#B45309', tx: '#92400E', pa: '#FEF3C7',
      info: '<p><b>Pilar económico.</b> Que la práctica se pueda sostener con recursos y trabajo a lo largo del tiempo.</p>' }
  ];
  var LAB = { amb: true, soc: false, eco: true, dig: true, sel: 'soc' };
  function cuantos() { return PIL.filter(function (p) { return LAB[p.id]; }).length; }
  function veredicto() {
    if (!LAB.dig) return { t: 'Atenta contra la dignidad de alguien: no es una buena práctica, aunque atienda los pilares.', c: '#B91C1C' };
    var n = cuantos();
    if (n === 3) return { t: 'Atiende los tres pilares y respeta la dignidad: es una buena práctica.', c: '#047857' };
    if (n === 0) return { t: 'No atiende ningún pilar todavía.', c: '#64748B' };
    var falta = PIL.filter(function (p) { return !LAB[p.id]; }).map(function (p) { return p.nombre.toLowerCase(); });
    return { t: 'Le falta el pilar ' + falta.join(' y el ') + ': todavía no es sostenible.', c: '#B45309' };
  }
  function svgPilares(api) {
    var m = !!(api && api.movil), W = m ? 400 : 720, s = '', S = PIL.filter(function (p) { return p.id === LAB.sel; })[0] || PIL[0];
    s += T(W / 2, 30, 'Los tres pilares', { s: 18, c: '#334155' });
    var cx = W / 2, cy = m ? 200 : 232, r = m ? 92 : 100, dx = m ? 58 : 64;
    var C = [{ p: PIL[0], x: cx, y: cy - dx * 0.95 }, { p: PIL[1], x: cx - dx, y: cy + dx * 0.6 }, { p: PIL[2], x: cx + dx, y: cy + dx * 0.6 }];
    C.forEach(function (c) {
      var on = LAB[c.p.id];
      s += '<g data-id="' + c.p.id + '" style="cursor:pointer"><circle cx="' + c.x.toFixed(1) + '" cy="' + c.y.toFixed(1) + '" r="' + r + '" fill="' + (on ? c.p.pa : '#FFFFFF') + '" fill-opacity="' + (on ? 0.75 : 0.4) + '" stroke="' + (on ? c.p.k : '#CBD5E1') + '" stroke-width="' + (c.p === S ? 4 : 2) + '"' + (on ? '' : ' stroke-dasharray="6 5"') + '/></g>';
    });
    C.forEach(function (c) {
      var ox = c.x === cx ? 0 : (c.x < cx ? -r * 0.45 : r * 0.45), oy = c.y < cy ? -r * 0.5 : r * 0.42;
      s += '<g data-id="' + c.p.id + '" style="cursor:pointer">' + T(c.x + ox, c.y + oy, c.p.nombre, { s: m ? 14 : 16, w: 800, c: LAB[c.p.id] ? c.p.tx : '#94A3B8' }) + '</g>';
    });
    var n = cuantos(), cen = LAB.dig && n === 3;
    s += '<circle cx="' + cx + '" cy="' + (cy + 4) + '" r="' + (m ? 26 : 30) + '" fill="' + (cen ? '#047857' : '#FFFFFF') + '" stroke="' + (cen ? '#065F46' : '#CBD5E1') + '" stroke-width="2"/>';
    s += T(cx, cy + 9, cen ? '✓' : '?', { s: m ? 18 : 20, w: 800, c: cen ? '#FFFFFF' : '#94A3B8' });
    var yD = cy + dx * 0.6 + r + 22;
    s += '<rect x="' + (W / 2 - (m ? 170 : 200)) + '" y="' + yD + '" width="' + (m ? 340 : 400) + '" height="34" rx="17" fill="' + (LAB.dig ? '#EDE9FE' : '#FEE2E2') + '" stroke="' + (LAB.dig ? '#7C3AED' : '#B91C1C') + '" stroke-width="2"/>';
    s += T(W / 2, yD + 23, LAB.dig ? 'Respeta la dignidad de todas las personas' : 'No respeta la dignidad de alguien', { s: m ? 13 : 14, w: 800, c: LAB.dig ? '#5B21B6' : '#991B1B' });
    var V = veredicto(), lv = parte(V.t, m ? 40 : 70), yV = yD + 50;
    lv.forEach(function (l, j) { s += T(W / 2, yV + 18 + j * 22, l, { s: m ? 14 : 15, w: 800, c: V.c }); });
    var yI = yV + 18 + lv.length * 22 + 8, li = parte(S.info.replace(/<[^>]+>/g, ''), m ? 42 : 78), hI = 26 + li.length * 21;
    s += '<rect x="20" y="' + yI + '" width="' + (W - 40) + '" height="' + hI + '" rx="10" fill="#FFFFFF" stroke="' + S.k + '" stroke-width="2.5"/>';
    li.forEach(function (l, j) { s += T(W / 2, yI + 25 + j * 21, l, { s: m ? 13 : 14, w: 700, c: S.tx }); });
    var H = yI + hI + 14;
    var al = 'Tres círculos: ' + PIL.map(function (p) { return p.nombre + (LAB[p.id] ? ' atendido' : ' sin atender'); }).join(', ') + '. ' + (LAB.dig ? 'Respeta la dignidad.' : 'No respeta la dignidad.') + ' ' + V.t;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: tres discos que se cruzan; un pilar atendido se eleva; una esfera central aparece cuando la práctica es buena */
  function escenaPilares(esc, M, api) {
    var RGB = M.color.rgb, d = { d: {} }, P = [[0, -1.1], [-1.15, 0.75], [1.15, 0.75]];
    esc.agrega(M.caja(7, 0.04, 6, { color: '#F8FAFC', arista: '#CBD5E1', pos: [0, -0.02, 0], selec: false, capa: -2 }));
    PIL.forEach(function (p, i) {
      var o = M.cilindro(1.7, 1.7, 1, 40, { id: p.id, color: p.pa, arista: p.k, pos: [P[i][0], 0.3, P[i][1]], esc: [1, 0.6, 1], alfa: 0.7 });
      esc.agrega(o); d.d[p.id] = o;
      esc.agrega(M.etiqueta([P[i][0] * 1.9, 0.9, P[i][1] * 1.9], p.nombre, { selec: false, etqColor: RGB(p.k), etqTexto: p.tx }));
    });
    d.c = M.esfera(0.35, 16, 12, { color: '#047857', arista: '#065F46', pos: [0, 1.4, 0.13], selec: false });
    esc.agrega(d.c);
    d.pon = function (anima) {
      PIL.forEach(function (p) {
        var h = LAB[p.id] ? 0.6 : 0.08, al = LAB[p.id] ? 0.75 : 0.25;
        var obj = { pos: [d.d[p.id].pos[0], h / 2, d.d[p.id].pos[2]], esc: [1, h, 1], alfa: al };
        if (anima && !RMQ && esc.anima) esc.anima(d.d[p.id], obj, 320); else { d.d[p.id].pos = obj.pos; d.d[p.id].esc = obj.esc; d.d[p.id].alfa = al; }
      });
      var ok = LAB.dig && cuantos() === 3;
      d.c.alfa = ok ? 1 : 0; d.c.esc = ok ? [1, 1, 1] : [0.01, 0.01, 0.01];
    };
    d.pon(false);
    esc.datos = d;
  }
  function fijaP(anima) {
    var api = FIL.figs && FIL.figs.pilares; if (!api) return;
    if (api.redibuja2d) api.redibuja2d();
    if (api.esc && api.esc.datos) { api.esc.datos.pon(anima); api.esc.pide(); }
  }
  function selP(id, api) { if (PIL.some(function (p) { return p.id === id; })) { LAB.sel = id; if (api && api.redibuja2d) api.redibuja2d(); } }
  function modoP(m, api) { if (m === '3d' && api.esc && api.esc.datos) api.esc.datos.pon(false); }
  function labPilares(el) {
    el.innerHTML = '<div class="fil-pi"><p class="mb-2"><b>Piensa en una propuesta para tu colonia o tu plantel. ¿Qué atiende?</b></p>' +
      PIL.map(function (p) { return '<div class="form-check"><input class="form-check-input" type="checkbox" id="pl-' + p.id + '"' + (LAB[p.id] ? ' checked' : '') + '><label class="form-check-label" for="pl-' + p.id + '">Pilar ' + p.nombre.toLowerCase() + '</label></div>'; }).join('') +
      '<div class="form-check"><input class="form-check-input" type="checkbox" id="pl-dig"' + (LAB.dig ? ' checked' : '') + '><label class="form-check-label" for="pl-dig">Respeta la dignidad de todas las personas a las que afecta</label></div>' +
      '<div class="fil-pi__fb" id="pl-fb" aria-live="polite"></div></div>';
    var fb = el.querySelector('#pl-fb');
    function pinta() {
      PIL.forEach(function (p) { LAB[p.id] = el.querySelector('#pl-' + p.id).checked; });
      LAB.dig = el.querySelector('#pl-dig').checked;
      var V = veredicto(); fb.innerHTML = '<b style="color:' + V.c + '">' + V.t + '</b>';
      fijaP(true);
    }
    el.querySelectorAll('input').forEach(function (i) { i.addEventListener('change', pinta); });
    FIL.labs = FIL.labs || {};
    FIL.labs.pilares = { estado: LAB, veredicto: veredicto, pon: function (o) { ['amb', 'soc', 'eco', 'dig'].forEach(function (k) { if (k in o) el.querySelector('#pl-' + k).checked = !!o[k]; }); pinta(); } };
    pinta();
  }

  var ODS = [
    { id: 'o2', nombre: 'ODS 2: hambre cero', color: '#B45309' },
    { id: 'o4', nombre: 'ODS 4: educación de calidad', color: '#B91C1C' },
    { id: 'o6', nombre: 'ODS 6: agua limpia', color: '#1D4ED8' },
    { id: 'o12', nombre: 'ODS 12: consumo responsable', color: '#7C3AED' }
  ];

  FIL.pagina({
    area: 'FIL', color: '#047857',
    hero: { pregunta: '¿Qué hace buena una práctica en mi comunidad?', deco: ['ἦθος', '✦', '2030', '◇', '17', '∴', '☘', '☼'] },
    secciones: [
      {
        id: 'pregunta', nav: '1. La pregunta', apr: 2, titulo: '¿Qué es una buena práctica?', color: '#047857',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: tu colonia', h: ['Piensa en un problema de tu colonia o de tu plantel: agua, basura, transporte, áreas verdes.', 'Escribe una acción que lo mejoraría. La revisarás en la sección 5.'] },
          { t: 'p', h: 'La temática 2.4 del programa es «Buenas prácticas para el desarrollo sostenible y la dignidad humana en el ámbito local y regional». Se relaciona con el segundo aprendizaje, que pide participar con propuestas:' },
          { t: 'cita', txt: '2. Crítica, participa e influye, desde un punto de vista ético, en los usos de la ciencia y la tecnología vinculados con los entornos ecológicos, económicos, sociales y culturales a través del análisis, reflexión, propuesta o aplicación en entornos políticos y cotidianos.', autor: 'Programa de Temas Selectos de Filosofía I (2024)', obra: 'Unidad 2. Humanidades, ciencias y tecnología', ref: 'aprendizaje 2', nota: 'Así viene escrito en el programa («Crítica, participa e influye»).' },
          { t: 'p', h: 'En esta página, una <b>buena práctica</b> es una acción concreta que atiende el desarrollo sostenible y respeta la dignidad humana. Las dos ideas vienen de documentos internacionales.' }
        ]
      },
      {
        id: 'brundtland', nav: '2. Desarrollo sostenible', apr: 1, titulo: 'El informe Brundtland (1987)', color: '#1D4ED8',
        bloques: [
          { t: 'p', h: 'En 1987, la Comisión Mundial sobre el Medio Ambiente y el Desarrollo, presidida por Gro Harlem Brundtland, publicó el informe <i>Nuestro futuro común</i>. Ahí está la definición más citada:' },
          { t: 'cita', txt: 'Satisfacer las necesidades de las generaciones presentes sin comprometer las posibilidades de las generaciones del futuro para atender sus propias necesidades.', autor: 'Comisión Mundial sobre el Medio Ambiente y el Desarrollo', obra: 'Nuestro futuro común', ref: '1987, según la traducción de la Wikipedia en español', nota: 'Fíjate en las dos generaciones: la de hoy y la que todavía no nace.' },
          { t: 'p', h: 'Según la Wikipedia en inglés, el informe sostiene que los factores económicos, ambientales y sociales están ligados, y que reducir la pobreza y buscar la equidad son centrales para cuidar el ambiente. Por eso se habla de <b>tres pilares</b> interdependientes: ambiental, social y económico.' }
        ]
      },
      {
        id: 'agenda', nav: '3. Agenda 2030 y dignidad', apr: 2, titulo: 'La Agenda 2030 y la dignidad humana', color: '#7C3AED',
        bloques: [
          { t: 'p', h: 'El 25 de septiembre de 2015, la Asamblea General de la ONU adoptó la resolución «Transformar nuestro mundo: la Agenda 2030 para el Desarrollo Sostenible», con <b>17 objetivos</b> y <b>169 metas</b>. Su lema es «no dejar a nadie atrás».' },
          { t: 'tabla', cab: ['Objetivo', 'Ejemplo local de esta página'], filas: [
            ['2. Hambre cero', 'Un huerto escolar que da alimento.'],
            ['4. Educación de calidad', 'Asesorías para que nadie abandone la escuela.'],
            ['6. Agua limpia y saneamiento', 'Captar agua de lluvia en el plantel.'],
            ['12. Producción y consumo responsables', 'Separar los residuos y reducir los desechables.']
          ], pie: 'Los nombres de los objetivos son de la Wikipedia en inglés; los ejemplos son de esta página.' },
          { t: 'cita', txt: 'Todos los seres humanos nacen libres e iguales en dignidad y derechos.', autor: 'Asamblea General de la ONU', obra: 'Declaración Universal de los Derechos Humanos', ref: 'art. 1, 10 de diciembre de 1948', nota: 'Primera frase del artículo 1.' },
          { t: 'nota', k: 'tip', h: '<b>Criterio de esta página.</b> Una práctica que atiende los tres pilares pero trata a alguien como si valiera menos no es una buena práctica. La dignidad no se cambia por beneficios.' }
        ]
      },
      {
        id: 'chinampas', nav: '4. Caso regional', apr: 2, titulo: 'Las chinampas de Xochimilco', color: '#B45309',
        bloques: [
          { t: 'p', h: 'Según la Wikipedia en inglés, la chinampa es una técnica agrícola mesoamericana: parcelas rectangulares sobre el fondo poco profundo de los lagos del Valle de México. No flotan: se construyen tejiendo carrizos con estacas bajo el agua y rellenando con lodo y vegetación del lago. El lodo de los canales sirve de abono, y una chinampa podía dar hasta siete cosechas al año.' },
          { t: 'linea', items: [
            { a: 'c. 1325', tit: 'Tenochtitlan', color: '#B45309', h: 'Las chinampas rodeaban la ciudad.', tag: 'Wikipedia' },
            { a: '1987', tit: 'Patrimonio Mundial', color: '#1D4ED8', h: 'La UNESCO inscribe el Centro Histórico de la Ciudad de México y Xochimilco.', tag: 'UNESCO' },
            { a: '2018', tit: 'Patrimonio agrícola', color: '#047857', h: 'La ONU las designa Sistema Importante del Patrimonio Agrícola Mundial.', tag: 'Wikipedia' }
          ] },
          { t: 'p', h: 'Hoy las amenazan la mancha urbana, la contaminación del agua por drenaje sin tratar, la falta de agua, los plaguicidas, el cambio climático y los canales que se secan. La misma fuente dice que se han propuesto como modelo de agricultura sostenible, aunque algunos autores discuten qué tanto se puede aplicar ese modelo.' },
          { t: 'nota', k: 'ojo', h: '<b>Piensa.</b> ¿Qué pilar se pierde cuando se rellena un canal para construir? ¿Y cuando una familia ya no puede vivir de su chinampa?' }
        ]
      },
      {
        id: 'figura', nav: '5. Figura y laboratorio', apr: 2, titulo: 'Los tres pilares', color: '#047857',
        bloques: [
          { t: 'p', h: 'Marca en el laboratorio qué atiende tu propuesta de la sección 1. Elige un círculo para leer qué pide ese pilar. Con <b>2D | 3D</b> los pilares atendidos se elevan, y en el centro aparece una esfera cuando la práctica es buena.' },
          { t: 'fig', cfg: { id: 'pilares', titulo: 'Los tres pilares', desc: 'Tres círculos que se cruzan: ambiental, social y económico, más el criterio de dignidad.',
            items: PIL.map(function (p) { return { id: p.id, nombre: p.nombre, color: p.k, info: p.info }; }),
            svg: svgPilares, escena: escenaPilares, alSeleccionar: selP, alCambiarModo: modoP, inicial: 'soc',
            ayuda: 'Elige un pilar o marca las casillas del laboratorio.',
            vista: { yaw: 0.3, pitch: 0.75, dist: 9, objetivo: [0, 0.3, 0], distMovil: 11, pitchMovil: 0.8, objetivoMovil: [0, 0.3, 0], autoGiro: 0, aspecto: 0.55, aspectoTableta: 0.65, aspectoMovil: 0.95 },
            pie: 'Tres pilares: Wikipedia en español, «Desarrollo sostenible». Dignidad: Declaración Universal, art. 1. El veredicto es criterio de esta página.' } },
          { t: 'lab', tit: 'Laboratorio: revisa tu propuesta', h: 'Marca lo que atiende y mira el veredicto.', init: labPilares },
          { t: 'clasifica', tit: 'Laboratorio: ¿a qué objetivo apunta?', h: 'Clasifica cada acción local según el objetivo de la Agenda 2030 que atiende más directamente.', cats: ODS, items: [
            { txt: 'Un huerto escolar que da verduras al comedor.', cat: 'o2', por: 'Producir alimento: hambre cero.' },
            { txt: 'Asesorías gratuitas para no reprobar.', cat: 'o4', por: 'Que nadie abandone la escuela.' },
            { txt: 'Captar agua de lluvia para los baños.', cat: 'o6', por: 'Agua limpia y saneamiento.' },
            { txt: 'Llevar tu propio vaso en lugar de desechables.', cat: 'o12', por: 'Consumo responsable.' },
            { txt: 'Un filtro para el agua de la escuela.', cat: 'o6', por: 'Agua limpia.' },
            { txt: 'Separar residuos para reciclarlos.', cat: 'o12', por: 'Producción y consumo responsables.' }
          ] }
        ]
      },
      {
        id: 'propuesta', nav: '6. Tu propuesta', apr: 2, titulo: 'Diseña una buena práctica local', color: '#7C3AED',
        bloques: [
          { t: 'acordeon', items: [
            { tit: '1. Diagnóstico', h: '¿Qué problema hay en tu colonia o plantel? Descríbelo con datos que puedas comprobar.' },
            { tit: '2. Los tres pilares', h: '¿Cómo cuida el ambiente? ¿A quién beneficia? ¿Cómo se sostiene con el tiempo?' },
            { tit: '3. La dignidad', h: '¿A quién afecta? ¿Alguien queda fuera o es tratado como si valiera menos?' },
            { tit: '4. El futuro', h: '¿Las generaciones que vienen podrán seguir satisfaciendo sus necesidades?' }
          ] },
          { t: 'intenta', tit: 'Actividad final: una ficha de buena práctica', h: ['Escribe en media cuartilla tu propuesta con los cuatro puntos.', 'Compártela con tu equipo y elijan una para presentarla a la comunidad del plantel.'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Brundtland', q: 'Según el informe Brundtland, el desarrollo sostenible…', ops: ['satisface las necesidades presentes sin comprometer las de las generaciones futuras', 'detiene todo crecimiento', 'solo cuida el ambiente', 'solo busca ganancias'], ok: 0,
          porOps: ['Exacto: dos generaciones.', 'No: habla de necesidades, no de detener todo.', 'No: los factores están ligados.', 'No: incluye lo social y lo ambiental.'],
          pasos: [['Definición:', '1987, Nuestro futuro común.']] },
        { t: 'opcion', tema: 'Agenda 2030', q: '¿Cuántos objetivos tiene la Agenda 2030?', ops: ['17', '10', '169', '30'], ok: 0,
          porOps: ['Exacto.', 'No.', 'Esas son las metas.', 'No.'],
          pasos: [['Datos:', '17 objetivos y 169 metas (2015).']] },
        { t: 'vf', tema: 'Fuentes', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'Las chinampas flotan sobre el agua.', v: false, por: 'Se construyen sobre el fondo poco profundo del lago.' },
          { txt: 'La UNESCO inscribió Xochimilco en 1987.', v: true, por: 'Junto con el Centro Histórico.' },
          { txt: 'La Declaración Universal se adoptó en 1948.', v: true, por: 'El 10 de diciembre, en París.' },
          { txt: 'El lema de la Agenda 2030 es «crecer a toda costa».', v: false, por: 'Es «no dejar a nadie atrás».' }
        ], pasos: [['Recuerda:', 'no flotan; 1987; 1948; nadie atrás.']] },
        { t: 'relaciona', tema: 'Documentos', q: 'Relaciona cada documento con su año.', pares: [['Declaración Universal', '1948'], ['Nuestro futuro común', '1987'], ['Agenda 2030', '2015'], ['Chinampas, patrimonio agrícola', '2018']],
          pasos: [['Orden:', '1948 → 1987 → 2015 → 2018.']] },
        { t: 'ordena', tema: 'Construcción', q: 'Ordena del 1 al 3 cómo se construye una chinampa.', mostrar: ['Rellenar con lodo y vegetación', 'Clavar estacas bajo el agua', 'Tejer carrizos entre las estacas'], orden: [3, 1, 2],
          pasos: [['Pasos:', 'estacas → carrizos → relleno.']] },
        { t: 'completa', tema: 'Conceptos', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Los tres pilares son ambiental, social y ______.', r: ['economico', 'económico'] },
          { l: 'Todos los seres humanos nacen libres e iguales en ______ y derechos.', r: ['dignidad'] },
          { l: 'El lema de la Agenda 2030 es «no dejar a nadie ______».', r: ['atras', 'atrás'] }
        ], pasos: [['Fuentes:', 'Wikipedia; Declaración Universal, art. 1.']] },
        { t: 'abierta', tema: 'Propuesta', q: 'Propón una buena práctica para tu plantel y justifica que atiende los tres pilares y la dignidad.', criterios: ['Describí un problema concreto.', 'Expliqué los tres pilares.', 'Revisé que nadie quede fuera.', 'Pensé en las generaciones futuras.'],
          por: 'Respuesta modelo: «Captar agua de lluvia para los baños del plantel. Ambiental: se usa menos agua de la red. Social: todos los grupos tienen baños con agua, también el turno vespertino. Económico: el plantel gasta menos y el sistema dura años con mantenimiento sencillo. Dignidad: nadie se queda sin baño limpio. Así no comprometemos el agua de quienes vengan después.»' }
      ]
    },
    glosario: [
      ['Desarrollo sostenible', 'Satisfacer las necesidades presentes sin comprometer las de las generaciones futuras.', 'Informe Brundtland, 1987'],
      ['Generaciones futuras', 'Personas que todavía no nacen y cuyas necesidades también cuentan.', 'Informe Brundtland, 1987'],
      ['Tres pilares', 'Dimensiones ambiental, social y económica, interdependientes.', 'Wikipedia en español'],
      ['Pilar ambiental', 'Cuidar agua, suelo, aire y seres vivos.', 'Esta página'],
      ['Pilar social', 'Atender las necesidades de las personas, empezando por las más pobres.', 'Esta página, a partir del informe Brundtland'],
      ['Pilar económico', 'Que una práctica se pueda sostener con recursos a lo largo del tiempo.', 'Esta página'],
      ['Agenda 2030', 'Resolución de la ONU de 2015 con 17 objetivos y 169 metas.', 'Wikipedia en inglés'],
      ['Objetivos de Desarrollo Sostenible', 'Los 17 objetivos de la Agenda 2030.', 'Wikipedia en inglés'],
      ['Dignidad humana', 'Valor que toda persona tiene por igual, según el art. 1 de la Declaración Universal.', 'Declaración Universal, 1948'],
      ['Buena práctica', 'Acción concreta que atiende el desarrollo sostenible y respeta la dignidad.', 'Esta página'],
      ['Chinampa', 'Parcela agrícola mesoamericana construida en el fondo poco profundo de un lago.', 'Wikipedia en inglés'],
      ['Ámbito local y regional', 'La colonia, el plantel, la alcaldía, la ciudad o la región donde se vive.', 'Esta página']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (julio de 2024). <i>Programas de Estudio 2024</i>, primera edición: Temas Selectos de Filosofía I, unidad 2 (aprendizajes y temática).',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Our_Common_Future" target="_blank" rel="noopener">«Our Common Future»</a>, y Wikipedia en español, <a href="https://es.wikipedia.org/wiki/Desarrollo_sostenible" target="_blank" rel="noopener">«Desarrollo sostenible»</a>.',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Sustainable_Development_Goals" target="_blank" rel="noopener">«Sustainable Development Goals»</a>, y Wikipedia en español, <a href="https://es.wikipedia.org/wiki/Declaraci%C3%B3n_Universal_de_los_Derechos_Humanos" target="_blank" rel="noopener">«Declaración Universal de los Derechos Humanos»</a>.',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Chinampa" target="_blank" rel="noopener">«Chinampa»</a>, y UNESCO, <a href="https://whc.unesco.org/en/list/412/" target="_blank" rel="noopener">«Historic Centre of Mexico City and Xochimilco»</a>.'
    ]
  });
})();
