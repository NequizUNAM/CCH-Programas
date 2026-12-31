/* TSF2-U1-T03 · 1.3 Estado, Nación y ciudadanía (verificación 126)
   HERO: Convención de Montevideo · Renan · Anderson · Marshall
   Fuentes comprobadas (sin inventar), leídas el 2026-12-31: programa 2024 de Temas Selectos de Filosofía II (unidad 1:
   aprendizajes y temática «Estado, Nación y ciudadanía»); Wikipedia en inglés «Montevideo Convention» (26 de diciembre de
   1933, Montevideo, Séptima Conferencia Internacional Americana; art. 1: población permanente, territorio definido,
   gobierno y capacidad de entrar en relaciones con otros Estados; art. 3: la existencia política del Estado es
   independiente del reconocimiento); Wikipedia en inglés «What Is a Nation?» (Renan, 11 de marzo de 1882, Sorbona; no hay
   raza pura; la lengua invita pero no obliga; la religión es asunto individual; las montañas no recortan países; principio
   espiritual; «un plébiscite de tous les jours»; el olvido y el error histórico); Wikipedia en inglés «Imagined
   Communities» (Anderson, Verso, 1983; comunidad política imaginada, limitada y soberana; capitalismo impreso);
   Wikipedia en inglés «T. H. Marshall» (Citizenship and Social Class, 1950; derechos civiles, políticos y sociales;
   siglos XVIII, XIX y XX en Gran Bretaña).
   Las traducciones son de esta página. No se repite la cita de Weber ni los arts. 34-40 de la Constitución (Filosofía I
   1.6) ni el art. 2 (Filosofía II 1.4). Conserva saltos de línea LF. */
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
     Figura: el Estado como templo de cuatro columnas (art. 1 de la Convención de Montevideo). Si falta una columna, el
     techo no se sostiene. El reconocimiento de otros Estados se muestra aparte: según el art. 3, no es una columna.
     ====================================================================== */
  var COL = [
    { id: 'pob', nombre: 'Población', k: '#1D4ED8', info: 'Una población permanente.' },
    { id: 'ter', nombre: 'Territorio', k: '#047857', info: 'Un territorio definido.' },
    { id: 'gob', nombre: 'Gobierno', k: '#B45309', info: 'Un gobierno.' },
    { id: 'rel', nombre: 'Relaciones', k: '#7C3AED', info: 'Capacidad de entrar en relaciones con los demás Estados.' }
  ];
  var LAB = { pob: true, ter: true, gob: false, rel: true, rec: false, sel: 'gob' };
  function completos() { return COL.every(function (c) { return LAB[c.id]; }); }
  function veredicto() {
    var f = COL.filter(function (c) { return !LAB[c.id]; }).map(function (c) { return c.nombre.toLowerCase(); });
    if (!f.length) return { t: 'Cumple los cuatro requisitos del art. 1: es un Estado' + (LAB.rec ? '.' : ', aunque otros no lo reconozcan (art. 3).'), c: '#047857' };
    return { t: 'Falta ' + f.join(', ') + ': según el art. 1, no es un Estado' + (LAB.rec ? ', aunque otros lo reconozcan.' : '.'), c: '#B91C1C' };
  }
  function svgTemplo(api) {
    var m = !!(api && api.movil), W = m ? 400 : 720, s = '', ok = completos();
    var S = COL.filter(function (c) { return c.id === LAB.sel; })[0] || (LAB.sel === 'rec' ? { id: 'rec', nombre: 'Reconocimiento', k: '#64748B', info: 'Según el art. 3, la existencia política del Estado es independiente del reconocimiento de los demás.' } : COL[2]);
    s += T(W / 2, 30, 'Los cuatro requisitos del Estado', { s: m ? 16 : 18, c: '#334155' });
    s += T(W / 2, 54, 'Convención de Montevideo (1933), artículo 1', { s: m ? 13 : 14, w: 700, c: '#64748B' });
    var x0 = m ? 30 : 140, x1 = m ? 370 : 580, yT = 74, hT = 46, yB = m ? 300 : 290, cw = m ? 56 : 64;
    s += '<polygon points="' + ((x0 + x1) / 2) + ',' + yT + ' ' + (x1 + 10) + ',' + (yT + hT) + ' ' + (x0 - 10) + ',' + (yT + hT) + '" fill="' + (ok ? '#FEF3C7' : '#FFFFFF') + '" stroke="' + (ok ? '#B45309' : '#CBD5E1') + '" stroke-width="2.5"' + (ok ? '' : ' stroke-dasharray="7 5"') + '/>';
    s += T((x0 + x1) / 2, yT + hT - 10, 'Estado', { s: m ? 15 : 17, w: 800, c: ok ? '#92400E' : '#94A3B8' });
    s += '<rect x="' + (x0 - 10) + '" y="' + (yT + hT) + '" width="' + (x1 - x0 + 20) + '" height="12" fill="' + (ok ? '#FDE68A' : '#F1F5F9') + '" stroke="' + (ok ? '#B45309' : '#CBD5E1') + '" stroke-width="1.5"/>';
    var gap = (x1 - x0 - 4 * cw) / 3, yc = yT + hT + 12, hc = yB - yc;
    COL.forEach(function (c, i) {
      var x = x0 + i * (cw + gap), on = LAB[c.id], act = c === S, h = on ? hc : 26, y = on ? yc : yB - 26;
      s += '<g data-id="' + c.id + '" style="cursor:pointer"><rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + h + '" rx="6" fill="' + (on ? '#FFFFFF' : '#F8FAFC') + '" stroke="' + (on ? c.k : '#CBD5E1') + '" stroke-width="' + (act ? 4 : 2) + '"' + (on ? '' : ' stroke-dasharray="5 4"') + '/>';
      if (on) s += '<text x="' + (x + cw / 2) + '" y="' + (yc + hc / 2) + '" transform="rotate(-90 ' + (x + cw / 2) + ' ' + (yc + hc / 2) + ')" text-anchor="middle" dominant-baseline="middle" font-size="' + (m ? 14 : 15) + '" font-weight="800" fill="' + c.k + '">' + c.nombre + '</text></g>';
      else s += T(x + cw / 2, yB - 36, c.nombre, { s: m ? 12 : 13, w: 700, c: '#94A3B8' }) + T(x + cw / 2, yB - 54, 'falta', { s: m ? 12 : 13, w: 800, c: '#B91C1C' }) + '</g>';
    });
    s += '<rect x="' + (x0 - 16) + '" y="' + yB + '" width="' + (x1 - x0 + 32) + '" height="12" fill="#E2E8F0" stroke="#94A3B8"/>';
    var yR = yB + 26, rw = m ? 300 : 360;
    s += '<g data-id="rec" style="cursor:pointer"><rect x="' + (W / 2 - rw / 2) + '" y="' + yR + '" width="' + rw + '" height="34" rx="17" fill="' + (LAB.rec ? '#EDE9FE' : '#FFFFFF') + '" stroke="#64748B" stroke-width="' + (S.id === 'rec' ? 4 : 2) + '" stroke-dasharray="6 4"/>';
    s += T(W / 2, yR + 22, LAB.rec ? 'Otros Estados lo reconocen' : 'Otros Estados no lo reconocen', { s: m ? 13 : 14, w: 700, c: '#475569' }) + '</g>';
    var V = veredicto(), lv = parte(V.t, m ? 42 : 74), yV = yR + 56;
    lv.forEach(function (l, j) { s += T(W / 2, yV + j * 22, l, { s: m ? 14 : 15, w: 800, c: V.c }); });
    var yI = yV + lv.length * 22 + 6, li = parte(S.id === 'rec' ? S.info : S.nombre + '. Requisito del art. 1: ' + S.info.charAt(0).toLowerCase() + S.info.slice(1), m ? 42 : 78), hI = 24 + li.length * 21;
    s += '<rect x="20" y="' + yI + '" width="' + (W - 40) + '" height="' + hI + '" rx="10" fill="#FFFFFF" stroke="' + S.k + '" stroke-width="2.5"/>';
    li.forEach(function (l, j) { s += T(W / 2, yI + 24 + j * 21, l, { s: m ? 13 : 14, w: 700, c: S.k }); });
    var H = yI + hI + 14;
    var al = 'Templo de cuatro columnas: ' + COL.map(function (c) { return c.nombre + (LAB[c.id] ? ' presente' : ' ausente'); }).join(', ') + '. ' + V.t;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: cuatro columnas sobre una base; el techo solo se ve entero cuando las cuatro están de pie */
  function escenaTemplo(esc, M, api) {
    var RGB = M.color.rgb, d = { c: {} };
    esc.agrega(M.caja(7, 0.3, 3.4, { color: '#E2E8F0', arista: '#94A3B8', pos: [0, 0.15, 0], selec: false }));
    COL.forEach(function (c, i) {
      var x = -2.4 + i * 1.6, o = M.cilindro(0.35, 0.35, 1, 24, { id: c.id, color: '#FFFFFF', arista: c.k, pos: [x, 1.55, 0], esc: [1, 2.5, 1] });
      esc.agrega(o); d.c[c.id] = o;
      esc.agrega(M.etiqueta([x, 0.5, 1.4], c.nombre, { selec: false, etqColor: RGB(c.k), etqTexto: c.k }));
    });
    d.t = M.caja(6.4, 0.4, 2.6, { color: '#FEF3C7', arista: '#B45309', pos: [0, 3.0, 0], selec: false });
    esc.agrega(d.t);
    d.e = M.etiqueta([0, 3.7, 0], 'Estado', { selec: false, etqColor: RGB('#B45309'), etqTexto: '#92400E' });
    esc.agrega(d.e);
    d.pon = function (anima) {
      COL.forEach(function (c) {
        var o = d.c[c.id], h = LAB[c.id] ? 2.5 : 0.2, obj = { pos: [o.pos[0], 0.3 + h / 2, 0], esc: [1, h, 1] };
        if (anima && !RMQ && esc.anima) esc.anima(o, obj, 320); else { o.pos = obj.pos; o.esc = obj.esc; }
      });
      var ok = completos();
      d.t.alfa = ok ? 1 : 0.18;
      var tp = { pos: [0, ok ? 3.0 : 2.0, 0] };
      if (anima && !RMQ && esc.anima) esc.anima(d.t, tp, 320); else d.t.pos = tp.pos;
    };
    d.pon(false);
    esc.datos = d;
  }
  function fijaT(anima) {
    var api = FIL.figs && FIL.figs.templo; if (!api) return;
    if (api.redibuja2d) api.redibuja2d();
    if (api.esc && api.esc.datos) { api.esc.datos.pon(anima); api.esc.pide(); }
  }
  function selT(id, api) { if (id === 'rec' || COL.some(function (c) { return c.id === id; })) { LAB.sel = id; if (api && api.redibuja2d) api.redibuja2d(); } }
  function modoT(m, api) { if (m === '3d' && api.esc && api.esc.datos) api.esc.datos.pon(false); }
  function labTemplo(el) {
    el.innerHTML = '<div class="fil-pi"><p class="mb-2"><b>Imagina un territorio que dice ser un Estado. ¿Qué tiene?</b></p>' +
      COL.map(function (c) { return '<div class="form-check"><input class="form-check-input" type="checkbox" id="tm-' + c.id + '"' + (LAB[c.id] ? ' checked' : '') + '><label class="form-check-label" for="tm-' + c.id + '">' + c.info + '</label></div>'; }).join('') +
      '<div class="form-check mt-1"><input class="form-check-input" type="checkbox" id="tm-rec"><label class="form-check-label" for="tm-rec">Otros Estados lo reconocen.</label></div>' +
      '<div class="fil-pi__fb" id="tm-fb" aria-live="polite"></div></div>';
    var fb = el.querySelector('#tm-fb');
    function pinta() {
      COL.forEach(function (c) { LAB[c.id] = el.querySelector('#tm-' + c.id).checked; });
      LAB.rec = el.querySelector('#tm-rec').checked;
      var V = veredicto(); fb.innerHTML = '<b style="color:' + V.c + '">' + V.t + '</b>';
      fijaT(true);
    }
    el.querySelectorAll('input').forEach(function (i) { i.addEventListener('change', pinta); });
    FIL.labs = FIL.labs || {};
    FIL.labs.templo = { estado: LAB, veredicto: veredicto, pon: function (o) { ['pob', 'ter', 'gob', 'rel', 'rec'].forEach(function (k) { if (k in o) el.querySelector('#tm-' + k).checked = !!o[k]; }); pinta(); } };
    pinta();
  }

  var TRES = [
    { id: 'e', nombre: 'Estado', color: '#B45309' },
    { id: 'n', nombre: 'Nación', color: '#047857' },
    { id: 'c', nombre: 'Ciudadanía', color: '#1D4ED8' }
  ];

  FIL.pagina({
    area: 'FIL', color: '#B45309',
    hero: { pregunta: '¿Qué hace que un país sea un Estado, una nación y una comunidad de ciudadanos?', deco: ['πόλις', '✦', '1882', '◇', '1933', '∴', '⚖', '☼'] },
    secciones: [
      {
        id: 'pregunta', nav: '1. La pregunta', apr: 1, titulo: 'Tres palabras que solemos confundir', color: '#B45309',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: ¿qué es México?', h: ['Completa tres frases: «México es un Estado porque…», «México es una nación porque…» y «Soy ciudadana o ciudadano porque…».', '¿Usaste las mismas razones en las tres? Guárdalas para el final.'] },
          { t: 'p', h: 'La tercera temática de la unidad es «Estado, Nación y ciudadanía». Las tres palabras se usan como si fueran lo mismo, pero responden a preguntas distintas: ¿quién manda y sobre qué territorio?, ¿qué nos une como pueblo?, ¿qué derechos tenemos como miembros?' },
          { t: 'cita', txt: '1. Explica las características de la filosofía política, de la ciencia política y de la dimensión política del ser humano a través de la exposición de textos, escenarios y situaciones cotidianas propias de la filosofía política occidental y/o iberoamericana.', autor: 'Programa de Temas Selectos de Filosofía II (2024)', obra: 'Unidad 1. Filosofía política', ref: 'aprendizaje 1', nota: 'Aquí, tres conceptos centrales de la filosofía política.' },
          { t: 'nota', k: 'dato', h: '<b>Lo que ya viste.</b> En Filosofía I (1.6) leíste la definición de Estado de Max Weber (monopolio de la violencia física legítima) y los artículos de la Constitución sobre la ciudadanía. Aquí se suman otras tres miradas.' }
        ]
      },
      {
        id: 'estado', nav: '2. Estado', apr: 1, titulo: 'El Estado: la Convención de Montevideo', color: '#B45309',
        bloques: [
          { t: 'p', h: 'El 26 de diciembre de 1933, en la Séptima Conferencia Internacional Americana, se firmó en Montevideo una convención sobre los derechos y deberes de los Estados. Su artículo 1 dice que el Estado, como persona del derecho internacional, debe reunir cuatro requisitos:' },
          { t: 'tarjetas', cols: 4, items: [
            { ico: '👥', tit: 'Población', tag: 'art. 1', color: '#1D4ED8', h: 'Permanente.' },
            { ico: '🗺', tit: 'Territorio', tag: 'art. 1', color: '#047857', h: 'Definido.' },
            { ico: '🏛', tit: 'Gobierno', tag: 'art. 1', color: '#B45309', h: 'Que ejerza el poder.' },
            { ico: '🤝', tit: 'Relaciones', tag: 'art. 1', color: '#7C3AED', h: 'Capacidad de tratar con otros Estados.' }
          ] },
          { t: 'cita', txt: 'La existencia política del Estado es independiente de su reconocimiento por los demás Estados.', autor: 'Convención de Montevideo', obra: 'Convención sobre Derechos y Deberes de los Estados', ref: 'art. 3, 1933, citada en la Wikipedia en inglés', nota: 'Traducción de esta página.' }
        ]
      },
      {
        id: 'nacion', nav: '3. Nación', apr: 1, titulo: 'La nación: un plebiscito y una comunidad imaginada', color: '#047857',
        bloques: [
          { t: 'p', h: 'El 11 de marzo de 1882, en la Sorbona de París, Ernest Renan dictó la conferencia «¿Qué es una nación?». Según la Wikipedia en inglés, rechazó que la nación se funde en la raza («no hay raza pura»), en la lengua (Suiza tiene varias), en la religión (ya es asunto de cada quien) o en la geografía («las montañas no saben recortar países»). Para él, la nación es un principio espiritual: un pasado de recuerdos compartidos y una voluntad presente de vivir juntos.' },
          { t: 'cita', txt: 'un plebiscito de todos los días', autor: 'Ernest Renan', obra: '¿Qué es una nación?', ref: 'Sorbona, 11 de marzo de 1882 («un plébiscite de tous les jours»)', nota: 'La nación sigue existiendo mientras sus miembros siguen queriendo vivir juntos.' },
          { t: 'nota', k: 'ojo', h: '<b>El olvido.</b> Renan también dijo que el olvido, e incluso el error histórico, son esenciales para crear una nación: la unidad suele descansar en actos violentos que después se olvidan.' },
          { t: 'p', h: 'Un siglo después, Benedict Anderson (<i>Comunidades imaginadas</i>, Verso, 1983) definió la nación como «una comunidad política imaginada, inherentemente limitada y soberana». Es imaginada porque los miembros, aun de la nación más pequeña, nunca conocerán a la mayoría de los demás. Según Anderson, los libros y periódicos impresos (el capitalismo impreso) hicieron que mucha gente sintiera que compartía la misma experiencia al mismo tiempo.' }
        ]
      },
      {
        id: 'ciudadania', nav: '4. Ciudadanía', apr: 2, titulo: 'La ciudadanía: tres tipos de derechos', color: '#1D4ED8',
        bloques: [
          { t: 'p', h: 'En <i>Ciudadanía y clase social</i> (1950, a partir de una conferencia de 1949), el sociólogo británico T. H. Marshall distinguió tres elementos de la ciudadanía y los fechó en la historia de Gran Bretaña:' },
          { t: 'linea', items: [
            { a: 'Siglo XVIII', tit: 'Civil', color: '#1D4ED8', h: 'Libertad personal, de expresión, pensamiento y fe; propiedad, contratos y derecho a la justicia.', tag: 'Marshall' },
            { a: 'Siglo XIX', tit: 'Político', color: '#7C3AED', h: 'Derecho a participar en el ejercicio del poder político.', tag: 'Marshall' },
            { a: 'Siglo XX', tit: 'Social', color: '#047857', h: 'Derecho a un mínimo de bienestar y seguridad económica, y a vivir como un ser civilizado.', tag: 'Marshall' }
          ] },
          { t: 'nota', k: 'tip', h: '<b>Piensa.</b> La secuencia de Marshall describe a Gran Bretaña. ¿Siguieron los mismos pasos otros países, como México? ¿Qué derechos llegaron primero para quiénes?' }
        ]
      },
      {
        id: 'figura', nav: '5. Figura y laboratorio', apr: 1, titulo: 'Los cuatro requisitos del Estado', color: '#047857',
        bloques: [
          { t: 'p', h: 'Marca en el laboratorio qué tiene un territorio imaginario. Si falta una columna, el techo no se sostiene. Prueba también el reconocimiento: según el art. 3, no cambia el veredicto. Con <b>2D | 3D</b> las columnas se levantan o se caen.' },
          { t: 'fig', cfg: { id: 'templo', titulo: 'Los cuatro requisitos del Estado', desc: 'Templo de cuatro columnas: población, territorio, gobierno y relaciones; el reconocimiento aparte.',
            items: COL.map(function (c) { return { id: c.id, nombre: c.nombre, color: c.k, info: '<p><b>' + c.nombre + '.</b> ' + c.info + '</p>' }; }).concat([{ id: 'rec', nombre: 'Reconocimiento', color: '#64748B', info: '<p><b>Reconocimiento.</b> Según el art. 3, no es requisito.</p>' }]),
            svg: svgTemplo, escena: escenaTemplo, alSeleccionar: selT, alCambiarModo: modoT, inicial: 'gob',
            ayuda: 'Elige una columna o marca las casillas del laboratorio.',
            vista: { yaw: 0.3, pitch: 0.4, dist: 10, objetivo: [0, 1.5, 0], distMovil: 12, pitchMovil: 0.45, objetivoMovil: [0, 1.5, 0], autoGiro: 0, aspecto: 0.55, aspectoTableta: 0.65, aspectoMovil: 0.95 },
            pie: 'Convención de Montevideo (1933), arts. 1 y 3, según la Wikipedia en inglés. La imagen del templo es de esta página.' } },
          { t: 'lab', tit: 'Laboratorio: ¿es un Estado?', h: 'Marca los requisitos y mira el veredicto.', init: labTemplo },
          { t: 'clasifica', tit: 'Laboratorio: ¿Estado, nación o ciudadanía?', h: 'Clasifica cada enunciado.', cats: TRES, items: [
            { txt: 'Tiene un territorio definido y un gobierno.', cat: 'e', por: 'Montevideo, art. 1.' },
            { txt: 'Sus miembros quieren seguir viviendo juntos cada día.', cat: 'n', por: 'El plebiscito diario de Renan.' },
            { txt: 'Tengo derecho a votar y a ser votado.', cat: 'c', por: 'Derecho político (Marshall).' },
            { txt: 'Nunca conoceré a la mayoría de mis compatriotas, pero me siento unido a ellos.', cat: 'n', por: 'Comunidad imaginada (Anderson).' },
            { txt: 'Puede firmar tratados con otros países.', cat: 'e', por: 'Capacidad de relaciones.' },
            { txt: 'Tengo derecho a un mínimo de bienestar económico.', cat: 'c', por: 'Derecho social (Marshall).' }
          ] }
        ]
      },
      {
        id: 'aplica', nav: '6. Aplica', apr: 2, titulo: 'Vuelve a tus tres frases', color: '#7C3AED',
        bloques: [
          { t: 'intenta', tit: 'Actividad final: reescribe tus frases', h: ['Corrige tus tres frases del inicio con lo que aprendiste: Montevideo para el Estado, Renan o Anderson para la nación y Marshall para la ciudadanía.', 'Elige un derecho de los tres tipos y escribe cómo lo ejerces o podrías ejercerlo en tu comunidad.'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Estado', q: '¿Cuál NO es un requisito del art. 1 de la Convención de Montevideo?', ops: ['El reconocimiento de otros Estados', 'Población permanente', 'Territorio definido', 'Gobierno'], ok: 0,
          porOps: ['Exacto: el art. 3 dice que la existencia no depende del reconocimiento.', 'Sí es requisito.', 'Sí es requisito.', 'Sí es requisito.'],
          pasos: [['Art. 1:', 'población, territorio, gobierno, relaciones.'], ['Art. 3:', 'independiente del reconocimiento.']] },
        { t: 'opcion', tema: 'Nación', q: 'Para Renan, una nación se funda sobre todo en…', ops: ['la voluntad de vivir juntos', 'la raza', 'la lengua', 'las montañas'], ok: 0,
          porOps: ['Exacto: un plebiscito diario.', 'Dijo que no hay raza pura.', 'La lengua invita pero no obliga.', 'Las montañas no recortan países.'],
          pasos: [['Renan:', 'principio espiritual: recuerdos y voluntad.']] },
        { t: 'vf', tema: 'Fuentes', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'Anderson llamó a la nación «comunidad política imaginada».', v: true, por: 'Comunidades imaginadas, 1983.' },
          { txt: 'Renan dictó su conferencia en 1933.', v: false, por: 'Fue en 1882; 1933 es Montevideo.' },
          { txt: 'Para Marshall, los derechos sociales llegaron en el siglo XX en Gran Bretaña.', v: true, por: 'Civil XVIII, político XIX, social XX.' },
          { txt: 'Renan pensaba que recordar todo fortalece a la nación.', v: false, por: 'Dijo que el olvido es esencial.' }
        ], pasos: [['Recuerda:', '1983; 1882; siglo XX; el olvido.']] },
        { t: 'relaciona', tema: 'Autores', q: 'Relaciona cada autor o documento con su idea.', pares: [['Montevideo', 'Cuatro requisitos del Estado'], ['Renan', 'Plebiscito de todos los días'], ['Anderson', 'Comunidad imaginada'], ['Marshall', 'Derechos civiles, políticos y sociales']],
          pasos: [['Años:', '1933; 1882; 1983; 1950.']] },
        { t: 'ordena', tema: 'Marshall', q: 'Ordena del 1 al 3 los elementos de la ciudadanía según Marshall, del más antiguo al más reciente.', mostrar: ['Social', 'Civil', 'Político'], orden: [3, 1, 2],
          pasos: [['Siglos:', 'XVIII civil → XIX político → XX social.']] },
        { t: 'completa', tema: 'Conceptos', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Renan: la nación es un ______ de todos los días.', r: ['plebiscito'] },
          { l: 'Anderson: la nación es una comunidad política ______.', r: ['imaginada'] },
          { l: 'Montevideo: el Estado necesita una población ______.', r: ['permanente'] }
        ], pasos: [['Fuentes:', 'Wikipedia en inglés.']] },
        { t: 'abierta', tema: 'Aplica', q: '¿Puede haber una nación sin Estado o un Estado con varias naciones? Argumenta con dos autores de la página.', criterios: ['Distinguí Estado y nación.', 'Usé Montevideo para el Estado.', 'Usé a Renan o a Anderson para la nación.', 'Di un ejemplo o un caso razonado.'],
          por: 'Respuesta modelo: «Sí. Según Montevideo, un Estado es población, territorio, gobierno y relaciones; no dice nada de una sola cultura. Para Renan, una nación es la voluntad de vivir juntos, y para Anderson, una comunidad imaginada. Un pueblo puede imaginarse como nación sin tener gobierno ni territorio propio, y un Estado puede reunir a varios pueblos que se imaginan distintos. Por eso las tres palabras no significan lo mismo.»' }
      ]
    },
    glosario: [
      ['Estado', 'Para la Convención de Montevideo, población permanente, territorio definido, gobierno y capacidad de relaciones.', 'Montevideo, art. 1'],
      ['Reconocimiento', 'Aceptación de un Estado por otros; según Montevideo, no es requisito de su existencia.', 'Montevideo, art. 3'],
      ['Nación', 'Para Renan, principio espiritual: recuerdos compartidos y voluntad de vivir juntos.', 'Renan, 1882'],
      ['Plebiscito de todos los días', 'Metáfora de Renan: la nación existe mientras sus miembros siguen queriendo vivir juntos.', 'Renan, 1882'],
      ['Comunidad imaginada', 'Para Anderson, la nación: limitada, soberana e imaginada porque sus miembros no se conocen.', 'Anderson, 1983'],
      ['Capitalismo impreso', 'Libros y periódicos que, según Anderson, crearon la experiencia compartida de la nación.', 'Anderson, 1983'],
      ['Ciudadanía', 'Pertenencia a una comunidad política con derechos civiles, políticos y sociales.', 'Marshall, 1950'],
      ['Derechos civiles', 'Libertad personal, de expresión, pensamiento y fe; propiedad y justicia.', 'Marshall, 1950'],
      ['Derechos políticos', 'Derecho a participar en el ejercicio del poder político.', 'Marshall, 1950'],
      ['Derechos sociales', 'Derecho a un mínimo de bienestar y seguridad económica.', 'Marshall, 1950'],
      ['Persona de derecho internacional', 'Entidad con derechos y deberes ante otros Estados.', 'Montevideo, art. 1'],
      ['Soberanía', 'Para Anderson, rasgo de la nación moderna: ningún monarca dinástico manda sobre ella.', 'Anderson, 1983']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (julio de 2024). <i>Programas de Estudio 2024</i>, primera edición: Temas Selectos de Filosofía II, unidad 1 (aprendizajes y temática).',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Montevideo_Convention" target="_blank" rel="noopener">«Montevideo Convention»</a>.',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/What_Is_a_Nation%3F" target="_blank" rel="noopener">«What Is a Nation?»</a> e <a href="https://en.wikipedia.org/wiki/Imagined_Communities" target="_blank" rel="noopener">«Imagined Communities»</a>.',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/T._H._Marshall" target="_blank" rel="noopener">«T. H. Marshall»</a>.'
    ]
  });
})();
