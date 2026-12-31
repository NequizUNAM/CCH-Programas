/* TSF2-U1-T04 · 1.4 Filosofía iberoamericana y movimientos sociales (verificación 126)
   HERO: Dussel · Freire · EZLN
   Fuentes comprobadas (sin inventar), leídas el 2026-12-31: programa 2024 de Temas Selectos de Filosofía II (unidad 1:
   aprendizajes y temática «Filosofía iberoamericana y movimientos sociales en la construcción de nuevas realidades
   sociales»); Wikipedia en inglés «Enrique Dussel» (La Paz, Mendoza, 1934 - Ciudad de México, 2023; filosofía de la
   liberación, nacida en Argentina a principios de los setenta, con Kusch, Roig y Zea; crítica desde la periferia global;
   Filosofía de la liberación 1977, 20 tesis de política 2006, Política de la liberación 2007; transmodernidad; UAM
   Iztapalapa y UNAM) y en español «Enrique Dussel» (1492: El encubrimiento del Otro; «el otro que no es reconocido»);
   Wikipedia en inglés «Pedagogy of the Oppressed» (Freire; escrita en 1967-1968; primera edición en español, 1968; inglés,
   1970; modelo bancario; diálogo como acto de amor, humildad y fe; palabra que une acción y reflexión); Wikipedia en
   inglés «Zapatista Army of National Liberation» (1 de enero de 1994, mismo día que el TLCAN; Primera Declaración de la
   Selva Lacandona; unos 3,000 insurgentes y seis cabeceras; demandas; caracoles; «un mundo donde quepan muchos mundos»;
   letrero «aquí el pueblo manda y el gobierno obedece») y en español «Mandar obedeciendo» (discurso del Subcomandante
   Marcos, 1994; no hay registro de que Zapata la formulara).
   Las traducciones son de esta página. No se usan «potentia» ni «potestas» porque las fuentes leídas no los describen.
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
     Figura: arriba y abajo. En tres ámbitos (política, educación, filosofía) se comparan dos relaciones: la vertical
     (uno manda, deposita o habla; el otro obedece, recibe o calla) y la que proponen el zapatismo, Freire y Dussel.
     ====================================================================== */
  var AMB = {
    pol: { nombre: 'Política', quien: 'EZLN, 1994', forma: 'inv', k: '#B91C1C', pa: '#FEE2E2', a: 'Gobierno', b: 'Pueblo',
      ver: 'El gobierno manda y el pueblo obedece.',
      lib: '«Aquí el pueblo manda y el gobierno obedece»: mandar obedeciendo.' },
    edu: { nombre: 'Educación', quien: 'Freire, 1968', forma: 'hor', k: '#047857', pa: '#D1FAE5', a: 'Educador', b: 'Educando',
      ver: 'Modelo bancario: el educador deposita conocimiento en el alumno como en un recipiente vacío.',
      lib: 'Diálogo: educador y educandos crean juntos el conocimiento y examinan los problemas de su tiempo.' },
    fil: { nombre: 'Filosofía', quien: 'Dussel, 1977', forma: 'hor', k: '#7C3AED', pa: '#EDE9FE', a: 'Centro', b: 'Periferia',
      ver: 'La filosofía de Europa y Estados Unidos habla y la periferia solo escucha.',
      lib: 'Filosofía de la liberación: se piensa desde la periferia global y reconoce al otro que no era reconocido.' }
  };
  var LAB = { amb: 'pol', modo: 'ver', sel: 'b' };
  function svgArriba(api) {
    var m = !!(api && api.movil), W = m ? 400 : 720, s = '', A = AMB[LAB.amb], lib = LAB.modo === 'lib';
    s += T(W / 2, 30, 'Arriba y abajo: ' + A.nombre.toLowerCase(), { s: m ? 16 : 18, c: '#334155' });
    s += T(W / 2, 54, lib ? 'La relación que propone ' + A.quien.split(',')[0] : 'La relación vertical', { s: m ? 13 : 15, w: 800, c: lib ? A.k : '#64748B' });
    var cx = W / 2, bw = m ? 200 : 240, bh = 54, yA = 80, yB = m ? 250 : 240, hor = lib && A.forma === 'hor', yEnd = yB + bh + 22;
    function pu(x, y, dx, dy) { return '<polygon points="' + x + ',' + y + ' ' + (x - 11 * dx - 7 * dy) + ',' + (y - 11 * dy + 7 * dx) + ' ' + (x - 11 * dx + 7 * dy) + ',' + (y - 11 * dy - 7 * dx) + '" fill="#475569"/>'; }
    function caja(id, x, y, w, nom, fondo) {
      return '<g data-id="' + id + '" style="cursor:pointer"><rect x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="' + bh + '" rx="12" fill="' + fondo + '" stroke="' + A.k + '" stroke-width="' + (LAB.sel === id ? 4 : 2) + '"/>' + T(x, y + 33, nom, { s: m ? 16 : 18, w: 800, c: A.k }) + '</g>';
    }
    if (hor) {
      var w2 = m ? 150 : 220, xl = m ? 96 : 190, xr = W - xl, yH = yA + 30; yEnd = yH + bh + 60;
      s += caja('a', xl, yH, w2, A.a, A.pa) + caja('b', xr, yH, w2, A.b, A.pa);
      var x1 = xl + w2 / 2 + 6, x2 = xr - w2 / 2 - 6;
      s += '<line x1="' + x1 + '" y1="' + (yH + 16) + '" x2="' + (x2 - 10) + '" y2="' + (yH + 16) + '" stroke="#475569" stroke-width="3"/>' + pu(x2, yH + 16, 1, 0);
      s += '<line x1="' + (x1 + 10) + '" y1="' + (yH + bh - 16) + '" x2="' + x2 + '" y2="' + (yH + bh - 16) + '" stroke="#475569" stroke-width="3"/>' + pu(x1, yH + bh - 16, -1, 0);
      s += T(cx, yH + bh + 28, 'al mismo nivel, ida y vuelta', { s: 13, w: 700, c: '#64748B' });
    } else {
      var arr = lib ? [A.b, A.a] : [A.a, A.b], ids = lib ? ['b', 'a'] : ['a', 'b'];
      s += caja(ids[0], cx, yA, bw, arr[0], A.pa) + caja(ids[1], cx, yB, bw, arr[1], '#FFFFFF');
      var y1 = yA + bh + 6, y2 = yB - 6;
      if (!lib) {
        s += '<line x1="' + cx + '" y1="' + y1 + '" x2="' + cx + '" y2="' + (y2 - 10) + '" stroke="#475569" stroke-width="3"/>' + pu(cx, y2, 0, 1);
        s += T(cx + 14, (y1 + y2) / 2 + 5, 'una sola dirección', { s: 13, w: 700, c: '#64748B', a: 'start' });
      } else {
        s += '<line x1="' + (cx - 24) + '" y1="' + y1 + '" x2="' + (cx - 24) + '" y2="' + (y2 - 10) + '" stroke="#475569" stroke-width="3"/>' + pu(cx - 24, y2, 0, 1);
        s += '<line x1="' + (cx + 24) + '" y1="' + y2 + '" x2="' + (cx + 24) + '" y2="' + (y1 + 10) + '" stroke="#475569" stroke-width="3"/>' + pu(cx + 24, y1, 0, -1);
        s += T(cx + 38, (y1 + y2) / 2 + 5, 'el de abajo manda', { s: 13, w: 700, c: '#64748B', a: 'start' });
      }
    }
    var txt = lib ? A.lib : A.ver, li = parte(txt, m ? 42 : 74), yI = yEnd, hI = 26 + li.length * 22;
    s += '<rect x="20" y="' + yI + '" width="' + (W - 40) + '" height="' + hI + '" rx="10" fill="#FFFFFF" stroke="' + (lib ? A.k : '#94A3B8') + '" stroke-width="2.5"/>';
    li.forEach(function (l, j) { s += T(W / 2, yI + 26 + j * 22, l, { s: m ? 13 : 15, w: 700, c: lib ? A.k : '#475569' }); });
    var yQ = yI + hI + 22;
    s += T(W / 2, yQ, 'Fuente: ' + A.quien + (lib ? '' : ' (lo que critica)'), { s: 12, w: 600, c: '#64748B' });
    var H = yQ + 16;
    var al = A.nombre + ', ' + (hor ? 'relación propuesta: ' + A.a + ' y ' + A.b + ' al mismo nivel. ' : (lib ? 'relación propuesta: ' + A.b + ' arriba, ' + A.a + ' abajo. ' : 'relación vertical: ' + A.a + ' arriba, ' + A.b + ' abajo. ')) + txt;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: dos bloques; en la relación vertical uno está arriba de una columna; en la propuesta se intercambian o quedan a la
     misma altura (ida y vuelta) */
  function escenaArriba(esc, M, api) {
    var RGB = M.color.rgb, d = {};
    esc.agrega(M.caja(7, 0.04, 4, { color: '#F8FAFC', arista: '#CBD5E1', pos: [0, -0.02, 0], selec: false, capa: -2 }));
    d.a = M.caja(1.8, 0.8, 1.4, { id: 'a', color: '#FFFFFF', arista: '#475569', pos: [-1.2, 2.4, 0] });
    d.b = M.caja(1.8, 0.8, 1.4, { id: 'b', color: '#FFFFFF', arista: '#475569', pos: [1.2, 0.4, 0] });
    d.pa = M.cilindro(0.18, 0.18, 1, 12, { color: '#CBD5E1', arista: '#94A3B8', pos: [-1.2, 1, 0], esc: [1, 2, 1], selec: false });
    d.pb = M.cilindro(0.18, 0.18, 1, 12, { color: '#CBD5E1', arista: '#94A3B8', pos: [1.2, 0.01, 0], esc: [1, 0.02, 1], selec: false });
    ['pa', 'pb', 'a', 'b'].forEach(function (k) { esc.agrega(d[k]); });
    d.ea = M.etiqueta([-1.2, 3.3, 0], '', { selec: false, etqColor: RGB('#475569'), etqTexto: '#334155' });
    d.eb = M.etiqueta([1.2, 1.3, 0], '', { selec: false, etqColor: RGB('#475569'), etqTexto: '#334155' });
    esc.agrega(d.ea); esc.agrega(d.eb);
    d.pon = function (anima) {
      var A = AMB[LAB.amb], lib = LAB.modo === 'lib';
      var ha = lib ? (A.forma === 'hor' ? 1.2 : 0.4) : 2.4, hb = lib ? (A.forma === 'hor' ? 1.2 : 2.4) : 0.4;
      [[d.a, ha], [d.b, hb]].forEach(function (q) {
        var o = { pos: [q[0].pos[0], q[1], 0] };
        if (anima && !RMQ && esc.anima) esc.anima(q[0], o, 320); else q[0].pos = o.pos;
      });
      d.pa.esc = [1, Math.max(0.02, ha - 0.4), 1]; d.pa.pos = [-1.2, Math.max(0.01, ha - 0.4) / 2, 0];
      d.pb.esc = [1, Math.max(0.02, hb - 0.4), 1]; d.pb.pos = [1.2, Math.max(0.01, hb - 0.4) / 2, 0];
      var RGB = M.color.rgb;
      d.a.color = RGB(A.pa); d.b.color = RGB(A.pa); d.a.arista = RGB(A.k); d.b.arista = RGB(A.k);
      d.ea.texto = A.a; d.eb.texto = A.b;
      d.ea.pos = [-1.2, ha + 0.9, 0]; d.eb.pos = [1.2, hb + 0.9, 0];
    };
    d.pon(false);
    esc.datos = d;
  }
  function fijaA(anima) {
    var api = FIL.figs && FIL.figs.arriba; if (!api) return;
    if (api.redibuja2d) api.redibuja2d();
    if (api.esc && api.esc.datos) { api.esc.datos.pon(anima); api.esc.pide(); }
  }
  function selA(id, api) { if (id === 'a' || id === 'b') { LAB.sel = id; if (api && api.redibuja2d) api.redibuja2d(); } }
  function modoA(m, api) { if (m === '3d' && api.esc && api.esc.datos) api.esc.datos.pon(false); }
  function labArriba(el) {
    el.innerHTML = '<div class="fil-pi"><label for="ar-s"><b>Elige un ámbito:</b></label><select id="ar-s" class="form-select my-2">' +
      Object.keys(AMB).map(function (k) { return '<option value="' + k + '">' + AMB[k].nombre + ' (' + AMB[k].quien + ')</option>'; }).join('') + '</select>' +
      '<fieldset><legend class="fs-6"><b>Relación:</b></legend>' +
      '<div class="form-check form-check-inline"><input class="form-check-input" type="radio" name="ar-m" id="ar-v" value="ver" checked><label class="form-check-label" for="ar-v">Vertical</label></div>' +
      '<div class="form-check form-check-inline"><input class="form-check-input" type="radio" name="ar-m" id="ar-l" value="lib"><label class="form-check-label" for="ar-l">La que proponen</label></div></fieldset>' +
      '<div class="fil-pi__fb" id="ar-fb" aria-live="polite"></div></div>';
    var sl = el.querySelector('#ar-s'), fb = el.querySelector('#ar-fb');
    function pinta() {
      LAB.amb = sl.value; LAB.modo = el.querySelector('input[name="ar-m"]:checked').value;
      var A = AMB[LAB.amb];
      fb.innerHTML = '<b>Vertical:</b> ' + A.ver + '<br><b style="color:' + A.k + '">Propuesta (' + A.quien + '):</b> ' + A.lib;
      fijaA(true);
    }
    sl.addEventListener('change', pinta);
    el.querySelectorAll('input').forEach(function (i) { i.addEventListener('change', pinta); });
    FIL.labs = FIL.labs || {};
    FIL.labs.arriba = { estado: LAB, pon: function (a, mo) { sl.value = a; el.querySelector('input[value="' + mo + '"]').checked = true; pinta(); } };
    pinta();
  }

  var QUIEN = [
    { id: 'z', nombre: 'Zapatismo', color: '#B91C1C' },
    { id: 'f', nombre: 'Freire', color: '#047857' },
    { id: 'd', nombre: 'Dussel', color: '#7C3AED' }
  ];

  FIL.pagina({
    area: 'FIL', color: '#7C3AED',
    hero: { pregunta: '¿Se puede pensar la política desde abajo?', deco: ['πόλις', '✦', '1968', '◇', '1994', '∴', '⚖', '☼'] },
    secciones: [
      {
        id: 'pregunta', nav: '1. La pregunta', apr: 2, titulo: 'Pensar y actuar desde abajo', color: '#7C3AED',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: ¿quién decide en tu escuela?', h: ['Piensa en una decisión reciente de tu escuela o tu colonia. ¿Quién la tomó? ¿A quién le preguntaron?', 'Escribe cómo habría sido si se hubiera decidido «desde abajo».'] },
          { t: 'p', h: 'La cuarta temática de la unidad es «Filosofía iberoamericana y movimientos sociales en la construcción de nuevas realidades sociales». Aquí se estudian tres propuestas de América Latina que invierten la relación entre quien manda y quien obedece, entre quien enseña y quien aprende, entre el centro y la periferia.' },
          { t: 'cita', txt: '2. Participa activamente en la construcción de su realidad social, de su vida en comunidad y su práctica ciudadana mediante el diálogo y la aplicación de valores morales que favorecen la construcción de una cultura de la paz.', autor: 'Programa de Temas Selectos de Filosofía II (2024)', obra: 'Unidad 1. Filosofía política', ref: 'aprendizaje 2', nota: 'El primer aprendizaje pide también la filosofía política «occidental y/o iberoamericana».' }
        ]
      },
      {
        id: 'dussel', nav: '2. Dussel', apr: 1, titulo: 'Enrique Dussel y la filosofía de la liberación', color: '#7C3AED',
        bloques: [
          { t: 'p', h: 'Enrique Dussel nació en La Paz, Mendoza (Argentina), en 1934 y murió en la Ciudad de México en 2023. Fue profesor en la UAM Iztapalapa y en la UNAM. Según la Wikipedia en inglés, fue una de las figuras clave de la <b>filosofía de la liberación</b>, junto con Rodolfo Kusch, Arturo Roig y Leopoldo Zea. El movimiento nació en Argentina a principios de los años setenta y se extendió por América Latina con los exilios de la dictadura.' },
          { t: 'p', h: 'La filosofía de la liberación critica el colonialismo, el imperialismo, la globalización, el racismo y el sexismo desde el punto de vista de la <b>periferia global</b>, y cuestiona a la filosofía europea y estadounidense. Dussel propuso la idea de <b>transmodernidad</b> como alternativa a la posmodernidad.' },
          { t: 'tabla', cab: ['Obra', 'Año'], filas: [['<i>Filosofía de la liberación</i>', '1977'], ['<i>20 tesis de política</i>', '2006'], ['<i>Política de la liberación</i>', '2007']], pie: 'Años de la Wikipedia en inglés.' },
          { t: 'p', h: 'Otra de sus obras es <i>1492: El encubrimiento del Otro</i>. La Wikipedia en español resume su interés por «el otro que no es reconocido»: los pueblos y las personas a quienes la historia contada desde el centro no reconoce.' }
        ]
      },
      {
        id: 'freire', nav: '3. Freire', apr: 2, titulo: 'Paulo Freire: educar para la libertad', color: '#047857',
        bloques: [
          { t: 'p', h: 'El educador brasileño Paulo Freire escribió <i>Pedagogía del oprimido</i> entre 1967 y 1968. Según la Wikipedia en inglés, se publicó primero en español (1968) y en inglés en 1970. Freire criticó el <b>modelo bancario</b> de la educación, que trata al estudiante como un recipiente vacío que hay que llenar de conocimientos.' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '🏦', tit: 'Modelo bancario', tag: 'lo que critica', color: '#64748B', h: 'El maestro deposita y el alumno recibe.' },
            { ico: '💬', tit: 'Diálogo', tag: 'lo que propone', color: '#047857', h: 'Un acto de amor, humildad y fe entre personas.' },
            { ico: '🔁', tit: 'Acción y reflexión', tag: 'lo que propone', color: '#7C3AED', h: 'La palabra verdadera une las dos.' }
          ] },
          { t: 'p', h: 'Para Freire, la opresión deshumaniza: convierte a las personas en objetos. Su meta no es que los oprimidos tomen el lugar de los opresores, sino que todos recuperen su humanidad.' }
        ]
      },
      {
        id: 'ezln', nav: '4. Zapatismo', apr: 2, titulo: 'El zapatismo: mandar obedeciendo', color: '#B91C1C',
        bloques: [
          { t: 'p', h: 'El 1 de enero de 1994, el mismo día que entró en vigor el Tratado de Libre Comercio de América del Norte, el Ejército Zapatista de Liberación Nacional (EZLN) se dio a conocer en Chiapas con la Primera Declaración de la Selva Lacandona. Unos 3,000 insurgentes tomaron seis cabeceras de Los Altos. Pidieron trabajo, tierra, techo, alimentación, salud, educación, independencia, libertad, democracia, justicia y paz.' },
          { t: 'cita', txt: 'Aquí el pueblo manda y el gobierno obedece.', autor: 'Letrero en territorio zapatista', obra: '', ref: 'citado en la Wikipedia en inglés', nota: 'Traducción de esta página.' },
          { t: 'p', h: 'Según la Wikipedia en español, la consigna «mandar obedeciendo» surgió de un discurso del Subcomandante Marcos en 1994; se suele atribuir a Emiliano Zapata, pero no hay registro de que él la formulara. El EZLN también habla de construir «un mundo donde quepan muchos mundos» y organizó sus propios sistemas de salud, educación y agroecología en los caracoles.' },
          { t: 'nota', k: 'ojo', h: '<b>Piensa.</b> ¿Qué tiene en común «mandar obedeciendo» con el diálogo de Freire? ¿Qué dificultades tendría aplicarlo en una ciudad grande?' }
        ]
      },
      {
        id: 'figura', nav: '5. Figura y laboratorio', apr: 2, titulo: 'Arriba y abajo', color: '#047857',
        bloques: [
          { t: 'p', h: 'Elige un ámbito y cambia la relación en el laboratorio. En la vertical, la flecha va en una sola dirección. En la que proponen, el zapatismo invierte el orden (el pueblo manda) y Freire y Dussel ponen a los dos al mismo nivel. Con <b>2D | 3D</b>, los bloques suben o bajan de su columna.' },
          { t: 'fig', cfg: { id: 'arriba', titulo: 'Arriba y abajo', desc: 'Dos bloques, arriba y abajo, en política, educación y filosofía; relación vertical o la que proponen el zapatismo, Freire y Dussel.',
            items: [{ id: 'a', nombre: 'Quien manda o enseña', color: '#475569', info: '<p>El de arriba en la relación vertical.</p>' }, { id: 'b', nombre: 'Quien obedece o aprende', color: '#475569', info: '<p>El de abajo en la relación vertical.</p>' }],
            svg: svgArriba, escena: escenaArriba, alSeleccionar: selA, alCambiarModo: modoA, inicial: 'b',
            ayuda: 'Elige un bloque o cambia el ámbito y la relación en el laboratorio.',
            vista: { yaw: 0.3, pitch: 0.4, dist: 9, objetivo: [0, 1.2, 0], distMovil: 11, pitchMovil: 0.45, objetivoMovil: [0, 1.2, 0], autoGiro: 0, aspecto: 0.55, aspectoTableta: 0.65, aspectoMovil: 0.95 },
            pie: 'Wikipedia: «Enrique Dussel», «Pedagogy of the Oppressed», «Zapatista Army of National Liberation» y «Mandar obedeciendo». El esquema es de esta página.' } },
          { t: 'lab', tit: 'Laboratorio: invierte la relación', h: 'Elige un ámbito y compara.', init: labArriba },
          { t: 'clasifica', tit: 'Laboratorio: ¿de quién es la idea?', h: 'Clasifica cada idea.', cats: QUIEN, items: [
            { txt: 'La educación no es depositar conocimientos en un recipiente vacío.', cat: 'f', por: 'Crítica al modelo bancario.' },
            { txt: 'Aquí el pueblo manda y el gobierno obedece.', cat: 'z', por: 'Letrero zapatista.' },
            { txt: 'Hay que pensar desde la periferia global.', cat: 'd', por: 'Filosofía de la liberación.' },
            { txt: 'Un mundo donde quepan muchos mundos.', cat: 'z', por: 'EZLN.' },
            { txt: 'El diálogo es un acto de amor, humildad y fe.', cat: 'f', por: 'Pedagogía del oprimido.' },
            { txt: 'La transmodernidad es una alternativa a la posmodernidad.', cat: 'd', por: 'Dussel.' }
          ] }
        ]
      },
      {
        id: 'aplica', nav: '6. Aplica', apr: 2, titulo: 'Construye desde abajo', color: '#7C3AED',
        bloques: [
          { t: 'acordeon', items: [
            { tit: '1. Escucha', h: 'Pregunta a tus compañeros qué problema del plantel les importa más. No propongas todavía.' },
            { tit: '2. Dialoga', h: 'Discutan las respuestas como iguales, como pide Freire: nadie deposita la solución en los demás.' },
            { tit: '3. Decide obedeciendo', h: 'Quien coordine debe hacer lo que acordó el grupo, no lo que él prefiera.' }
          ] },
          { t: 'intenta', tit: 'Actividad final: una asamblea', h: ['Hagan una asamblea de 20 minutos con los tres pasos.', 'Escriban qué fue difícil y qué aprendieron sobre decidir desde abajo.'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Freire', q: '¿Qué critica Freire con el «modelo bancario»?', ops: ['Tratar al alumno como un recipiente vacío', 'Que los bancos presten dinero', 'El diálogo entre maestros y alumnos', 'Que los alumnos pregunten'], ok: 0,
          porOps: ['Exacto.', 'No: es una metáfora.', 'Al contrario: el diálogo es su propuesta.', 'No.'],
          pasos: [['Freire:', 'el maestro deposita y el alumno recibe.']] },
        { t: 'opcion', tema: 'EZLN', q: '¿Qué ocurrió el 1 de enero de 1994?', ops: ['El EZLN se dio a conocer en Chiapas', 'Se fundó la UNAM', 'Murió Dussel', 'Freire publicó su libro'], ok: 0,
          porOps: ['Exacto: el mismo día del TLCAN.', 'No.', 'Murió en 2023.', 'Fue en 1968.'],
          pasos: [['Fecha:', '1 de enero de 1994.']] },
        { t: 'vf', tema: 'Fuentes', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'La filosofía de la liberación nació en Argentina a principios de los setenta.', v: true, por: 'Según la Wikipedia en inglés.' },
          { txt: 'Está comprobado que Zapata dijo «mandar obedeciendo».', v: false, por: 'No hay registro; surgió de un discurso de 1994.' },
          { txt: 'Pedagogía del oprimido se publicó primero en español.', v: true, por: 'En 1968.' },
          { txt: 'Freire quería que los oprimidos se volvieran opresores.', v: false, por: 'Quería que todos recuperaran su humanidad.' }
        ], pasos: [['Recuerda:', 'Argentina; 1994; 1968; humanidad.']] },
        { t: 'relaciona', tema: 'Autores', q: 'Relaciona cada nombre con su idea.', pares: [['Dussel', 'Periferia global'], ['Freire', 'Diálogo'], ['EZLN', 'Mandar obedeciendo'], ['Marcos', 'Discurso de 1994']],
          pasos: [['Fuentes:', 'Wikipedia.']] },
        { t: 'ordena', tema: 'Historia', q: 'Ordena del 1 al 4, del más antiguo al más reciente.', mostrar: ['Levantamiento del EZLN', 'Pedagogía del oprimido (español)', '20 tesis de política', 'Filosofía de la liberación (libro)'], orden: [3, 1, 4, 2],
          pasos: [['Fechas:', '1968 → 1977 → 1994 → 2006.']] },
        { t: 'completa', tema: 'Conceptos', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Freire criticó el modelo ______ de la educación.', r: ['bancario'] },
          { l: 'El EZLN quiere un mundo donde quepan muchos ______.', r: ['mundos'] },
          { l: 'Dussel propuso la ______ como alternativa a la posmodernidad.', r: ['transmodernidad'] }
        ], pasos: [['Fuentes:', 'Wikipedia.']] },
        { t: 'abierta', tema: 'Aplica', q: '¿Puede «mandar obedeciendo» funcionar en tu escuela? Argumenta con Freire y el zapatismo.', criterios: ['Expliqué qué significa mandar obedeciendo.', 'Relacioné con el diálogo de Freire.', 'Di un ejemplo de mi escuela.', 'Reconocí una dificultad.'],
          por: 'Respuesta modelo: «Sí, en algunas cosas. Si el consejo de grupo hiciera lo que acordamos en asamblea, estaría mandando obedeciendo, como en el letrero zapatista. Para eso hace falta el diálogo de Freire: escucharnos como iguales y no que alguien deposite su decisión en los demás. La dificultad es el tiempo: no todo se puede decidir en asamblea, pero lo importante sí.»' }
      ]
    },
    glosario: [
      ['Filosofía de la liberación', 'Movimiento nacido en Argentina en los setenta que critica el colonialismo desde la periferia global.', 'Wikipedia en inglés, «Enrique Dussel»'],
      ['Periferia global', 'Los países y pueblos fuera del centro de poder económico y cultural.', 'Wikipedia en inglés, «Enrique Dussel»'],
      ['Transmodernidad', 'Propuesta de Dussel como alternativa a la posmodernidad.', 'Wikipedia en inglés'],
      ['El otro no reconocido', 'Persona o pueblo al que no se le reconoce su dignidad; tema de Dussel.', 'Wikipedia en español'],
      ['Modelo bancario', 'Para Freire, educación que trata al alumno como recipiente vacío.', 'Wikipedia en inglés, Freire'],
      ['Diálogo', 'Para Freire, acto de amor, humildad y fe entre personas.', 'Wikipedia en inglés, Freire'],
      ['Opresión', 'Para Freire, lo que deshumaniza al convertir a las personas en objetos.', 'Wikipedia en inglés, Freire'],
      ['Movimiento social', 'Acción colectiva organizada para cambiar una realidad social.', 'Esta página'],
      ['EZLN', 'Ejército Zapatista de Liberación Nacional; se dio a conocer el 1 de enero de 1994.', 'Wikipedia en inglés'],
      ['Mandar obedeciendo', 'Consigna zapatista: el pueblo manda y el gobierno obedece.', 'Wikipedia en español'],
      ['Caracoles', 'Centros zapatistas de organización con salud, educación y agroecología propias.', 'Wikipedia en inglés'],
      ['Un mundo donde quepan muchos mundos', 'Lema zapatista de convivencia en la diversidad.', 'Wikipedia en inglés']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (julio de 2024). <i>Programas de Estudio 2024</i>, primera edición: Temas Selectos de Filosofía II, unidad 1 (aprendizajes y temática).',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Enrique_Dussel" target="_blank" rel="noopener">«Enrique Dussel»</a>, y en español, <a href="https://es.wikipedia.org/wiki/Enrique_Dussel" target="_blank" rel="noopener">«Enrique Dussel»</a>.',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Pedagogy_of_the_Oppressed" target="_blank" rel="noopener">«Pedagogy of the Oppressed»</a>.',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Zapatista_Army_of_National_Liberation" target="_blank" rel="noopener">«Zapatista Army of National Liberation»</a>, y en español, <a href="https://es.wikipedia.org/wiki/Mandar_obedeciendo" target="_blank" rel="noopener">«Mandar obedeciendo»</a>.'
    ]
  });
})();
