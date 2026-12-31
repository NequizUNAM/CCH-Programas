/* TSF2-U2-T04 · 2.4 Género y política (verificación 127)
   HERO: Crenshaw · Argentina 1991 · México 2019
   Fuentes comprobadas (sin inventar), leídas el 2026-12-31: programa 2024 de Temas Selectos de Filosofía II (unidad 2:
   aprendizaje 2 y temática «Género y política»); Wikipedia en inglés «Intersectionality» (Kimberlé Crenshaw, 1989,
   «Demarginalizing the Intersection of Race and Sex», University of Chicago Legal Forum; marco para entender cómo se
   combinan las identidades sociales y políticas y producen formas únicas de discriminación y privilegio; DeGraffenreid
   contra General Motors, 1976; Colectiva del Río Combahee, Boston, 1974, «simultaneidad»); Wikipedia en inglés «Gender
   quota» (132 países en noviembre de 2021; escaños reservados, cuotas legales de candidaturas, cuotas voluntarias de los
   partidos; Argentina, Ley 24.012 de 1991, la primera ley nacional: al menos 30% de mujeres en las listas, en lugares con
   posibilidad de ganar; argumentos a favor y en contra); síntesis del DOF de la SCJN, edición vespertina del 6 de junio de
   2019 (decreto «en materia de Paridad entre Géneros»: arts. 2, 4, 35, 41, 52, 53, 56, 94 y 115; vigente al día
   siguiente); CNDH, comunicado DGC/218/19 del 8 de junio de 2019 (paridad en los tres Poderes de la Unión, los tres
   niveles de gobierno, los organismos autónomos, las secretarías y las candidaturas de los partidos; en 2017, menos de 25%
   de mujeres en los puestos de mayor jerarquía de la Administración Pública Federal).
   Las traducciones son de esta página. El congreso del laboratorio es imaginario. No se repite a Olympe de Gouges ni el
   sufragio femenino de 1953 (Filosofía I 1.6), ni a Beauvoir (Filosofía I 1.2 y 1.3) ni a Lugones (Filosofía II 1.4).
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
     Figura: un congreso imaginario de 100 escaños (cuadrícula de 10 × 10). El laboratorio fija cuántos ocupan mujeres y
     qué regla rige: sin cuota, cuota de 30% como la ley argentina de 1991, o paridad (50%) como la reforma mexicana de 2019.
     La figura marca si se cumple la regla. Los números son de práctica.
     ====================================================================== */
  var REG = {
    sin: { nombre: 'Sin regla', min: 0, k: '#64748B', info: 'No hay mínimo: la composición depende solo de las candidaturas y los votos.' },
    cuo: { nombre: 'Cuota de 30%', min: 30, k: '#B45309', info: 'Como la Ley 24.012 de Argentina (1991): al menos 30% de mujeres en las listas, en lugares con posibilidad de ganar.' },
    par: { nombre: 'Paridad', min: 50, k: '#7C3AED', info: 'Como la reforma mexicana de 2019: paridad en los tres poderes, los tres niveles de gobierno y los organismos autónomos.' }
  };
  var LAB = { muj: 25, reg: 'cuo', sel: 'muj' };
  function cumple() { var R = REG[LAB.reg]; return LAB.muj >= R.min; }
  function svgCongreso(api) {
    var m = !!(api && api.movil), W = m ? 400 : 720, s = '', R = REG[LAB.reg], ok = cumple();
    s += T(W / 2, 30, 'Un congreso imaginario de 100 escaños', { s: m ? 16 : 18, c: '#334155' });
    s += T(W / 2, 54, 'Regla: ' + R.nombre, { s: m ? 14 : 15, w: 800, c: R.k });
    var cs = m ? 26 : 26, g = m ? 6 : 6, x0 = m ? (W - (10 * cs + 9 * g)) / 2 : 40, y0 = 74;
    for (var i = 0; i < 100; i++) {
      var r = Math.floor(i / 10), c = i % 10, mj = i < LAB.muj, x = x0 + c * (cs + g), y = y0 + r * (cs + g);
      s += '<g data-id="' + (mj ? 'muj' : 'hom') + '" style="cursor:pointer"><rect x="' + x + '" y="' + y + '" width="' + cs + '" height="' + cs + '" rx="6" fill="' + (mj ? '#EDE9FE' : '#E0F2FE') + '" stroke="' + (mj ? '#7C3AED' : '#0E7490') + '" stroke-width="' + ((LAB.sel === 'muj') === mj ? 2.5 : 1.2) + '"/></g>';
    }
    var hG = 10 * cs + 9 * g;
    if (R.min > 0) {
      var rr = Math.floor(R.min / 10), yM = y0 + rr * (cs + g) - g / 2;
      s += '<line x1="' + (x0 - 8) + '" y1="' + yM + '" x2="' + (x0 + hG + 8) + '" y2="' + yM + '" stroke="' + R.k + '" stroke-width="3" stroke-dasharray="8 5"/>';
      if (m) s += '<rect x="' + (x0 + hG - 78) + '" y="' + (yM - 11) + '" width="82" height="22" rx="11" fill="#FFFFFF" stroke="' + R.k + '" stroke-width="1.5"/>';
      s += T(m ? x0 + hG - 37 : x0 + hG + 14, yM + 5, 'mínimo ' + R.min, { s: 12, w: 800, c: R.k, a: m ? 'middle' : 'start' });
    }
    var yF = y0 + hG, xI, yI, wI;
    if (!m) { xI = x0 + hG + 90; wI = W - xI - 20; yI = 90; } else { xI = 20; wI = 360; yI = yF + 20; }
    var nl = m ? 42 : 30, l1 = parte('Mujeres: ' + LAB.muj + ' · Hombres: ' + (100 - LAB.muj), nl), l2 = parte(ok ? 'Cumple la regla.' : 'No cumple: faltan ' + (R.min - LAB.muj) + ' mujeres.', nl), l3 = parte(R.info, nl);
    var hI = 24 + (l1.length + l2.length) * 22 + 10 + l3.length * 19 + 12;
    s += '<rect x="' + xI + '" y="' + yI + '" width="' + wI + '" height="' + hI + '" rx="12" fill="#FFFFFF" stroke="' + (ok ? '#047857' : '#B91C1C') + '" stroke-width="2.5"/>';
    var yy = yI + 26;
    l1.forEach(function (l) { s += T(xI + 14, yy, l, { s: 15, w: 800, c: '#334155', a: 'start' }); yy += 22; });
    l2.forEach(function (l) { s += T(xI + 14, yy, l, { s: 15, w: 800, c: ok ? '#047857' : '#B91C1C', a: 'start' }); yy += 22; });
    yy += 6;
    l3.forEach(function (l) { s += T(xI + 14, yy, l, { s: 12.5, w: 600, c: '#475569', a: 'start' }); yy += 19; });
    var yL = m ? yI + hI + 22 : Math.max(yF + 24, yI + hI + 22);
    s += '<rect x="' + (W / 2 - 150) + '" y="' + (yL - 13) + '" width="16" height="16" rx="4" fill="#EDE9FE" stroke="#7C3AED"/>' + T(W / 2 - 128, yL, 'Mujeres', { s: 13, w: 700, c: '#5B21B6', a: 'start' });
    s += '<rect x="' + (W / 2 + 20) + '" y="' + (yL - 13) + '" width="16" height="16" rx="4" fill="#E0F2FE" stroke="#0E7490"/>' + T(W / 2 + 42, yL, 'Hombres', { s: 13, w: 700, c: '#155E75', a: 'start' });
    var H = yL + 18;
    var al = 'Congreso imaginario: ' + LAB.muj + ' mujeres y ' + (100 - LAB.muj) + ' hombres. Regla: ' + R.nombre + '. ' + (ok ? 'Cumple.' : 'No cumple.');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: 100 bloques; los de mujeres más altos y morados; un plano translúcido marca el mínimo */
  function escenaCongreso(esc, M, api) {
    var RGB = M.color.rgb, d = { b: [] };
    esc.agrega(M.caja(6.4, 0.04, 6.4, { color: '#F8FAFC', arista: '#CBD5E1', pos: [0, -0.02, 0], selec: false, capa: -2 }));
    for (var i = 0; i < 100; i++) {
      var r = Math.floor(i / 10), c = i % 10;
      var o = M.caja(0.44, 1, 0.44, { id: 'hom', color: '#E0F2FE', arista: '#0E7490', pos: [-2.7 + c * 0.6, 0.15, -2.7 + r * 0.6], esc: [1, 0.3, 1] });
      esc.agrega(o); d.b.push(o);
    }
    d.lin = M.caja(6.2, 0.02, 0.05, { color: '#B45309', arista: '#B45309', pos: [0, 0.02, 0], selec: false });
    esc.agrega(d.lin);
    d.pon = function () {
      d.b.forEach(function (o, i) {
        var mj = i < LAB.muj;
        o.id = mj ? 'muj' : 'hom'; o.color = RGB(mj ? '#EDE9FE' : '#E0F2FE'); o.arista = RGB(mj ? '#7C3AED' : '#0E7490');
        var h = mj ? 0.6 : 0.3; o.esc = [1, h, 1]; o.pos = [o.pos[0], h / 2, o.pos[2]];
      });
      var R = REG[LAB.reg];
      d.lin.alfa = R.min ? 1 : 0;
      d.lin.color = RGB(R.k); d.lin.arista = RGB(R.k);
      d.lin.pos = [0, 0.02, -2.7 + Math.floor(R.min / 10) * 0.6 - 0.3];
    };
    d.pon(false);
    esc.datos = d;
  }
  function fijaC(anima) {
    var api = FIL.figs && FIL.figs.congreso; if (!api) return;
    if (api.redibuja2d) api.redibuja2d();
    if (api.esc && api.esc.datos) { api.esc.datos.pon(anima); api.esc.pide(); }
  }
  function selC(id, api) { if (id === 'muj' || id === 'hom') { LAB.sel = id; if (api && api.redibuja2d) api.redibuja2d(); } }
  function modoC(m, api) { if (m === '3d' && api.esc && api.esc.datos) api.esc.datos.pon(false); }
  function labCongreso(el) {
    el.innerHTML = '<div class="fil-pi"><label for="cg-r"><b>Escaños ocupados por mujeres:</b> <output id="cg-o"></output> de 100</label>' +
      '<input type="range" class="form-range" id="cg-r" min="0" max="100" step="1" value="' + LAB.muj + '">' +
      '<label for="cg-s" class="mt-2"><b>Regla:</b></label><select id="cg-s" class="form-select my-2">' +
      Object.keys(REG).map(function (k) { return '<option value="' + k + '"' + (k === LAB.reg ? ' selected' : '') + '>' + REG[k].nombre + '</option>'; }).join('') + '</select>' +
      '<div class="fil-pi__fb" id="cg-fb" aria-live="polite"></div></div>';
    var r = el.querySelector('#cg-r'), o = el.querySelector('#cg-o'), sl = el.querySelector('#cg-s'), fb = el.querySelector('#cg-fb');
    function pinta() {
      LAB.muj = +r.value; LAB.reg = sl.value; o.textContent = LAB.muj;
      var R = REG[LAB.reg];
      fb.innerHTML = cumple() ? '<b style="color:#047857">Cumple la regla «' + R.nombre + '».</b>' : '<b style="color:#B91C1C">No cumple la regla «' + R.nombre + '»: faltan ' + (R.min - LAB.muj) + ' mujeres.</b>';
      fb.innerHTML += ' Recuerda: este congreso es imaginario.';
      fijaC(true);
    }
    r.addEventListener('input', pinta); sl.addEventListener('change', pinta);
    FIL.labs = FIL.labs || {};
    FIL.labs.congreso = { estado: LAB, cumple: cumple, pon: function (n, rg) { r.value = n; sl.value = rg; pinta(); } };
    pinta();
  }

  var ARG = [
    { id: 'fav', nombre: 'A favor de las cuotas', color: '#047857' },
    { id: 'con', nombre: 'En contra de las cuotas', color: '#B91C1C' }
  ];

  FIL.pagina({
    area: 'FIL', color: '#7C3AED',
    hero: { pregunta: '¿Quién se sienta en los lugares donde se decide?', deco: ['πόλις', '✦', '1989', '◇', '1991', '∴', '2019', '☼'] },
    secciones: [
      {
        id: 'pregunta', nav: '1. La pregunta', apr: 2, titulo: 'Género y política', color: '#7C3AED',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: cuenta', h: ['Piensa en el consejo de tu grupo, en la dirección de tu plantel o en el cabildo de tu alcaldía. ¿Cuántas mujeres y cuántos hombres hay?', '¿Crees que la composición cambia lo que se decide?'] },
          { t: 'p', h: 'La última temática del programa es «Género y política». La pregunta no es solo si las mujeres pueden votar (eso lo viste en Filosofía I 1.6), sino si llegan a los lugares donde se decide, y qué pasa con quienes enfrentan más de una discriminación a la vez.' },
          { t: 'cita', txt: '2. Practica los valores de la democracia para una participación crítica y responsable en su contexto local, regional y global a través de la reflexión, el análisis y la discusión de proyectos de carácter político, comunitario y de expresión de la ciudadanía presentes en su vida cotidiana.', autor: 'Programa de Temas Selectos de Filosofía II (2024)', obra: 'Unidad 2. Repercusiones de la filosofía política en el mundo actual', ref: 'aprendizaje 2', nota: 'La igualdad entre mujeres y hombres también es un ámbito de la cultura de paz de la ONU (2.3).' }
        ]
      },
      {
        id: 'inter', nav: '2. Interseccionalidad', apr: 1, titulo: 'Crenshaw: cuando las discriminaciones se cruzan', color: '#B91C1C',
        bloques: [
          { t: 'p', h: 'En 1976, Emma DeGraffenreid y otras cuatro trabajadoras negras demandaron a General Motors por una discriminación que sumaba raza y género. Según la Wikipedia en inglés, los tribunales examinaron la raza y el género por separado y desecharon el caso sin considerar la discriminación combinada.' },
          { t: 'p', h: 'En 1989, la jurista Kimberlé Crenshaw publicó «Demarginalizing the Intersection of Race and Sex» y acuñó la palabra <b>interseccionalidad</b>: un marco para entender cómo se combinan las identidades sociales y políticas y producen formas únicas de discriminación y de privilegio. Antes, la Colectiva del Río Combahee (Boston, 1974) había hablado de la «simultaneidad» de raza, clase, género y sexualidad.' },
          { t: 'nota', k: 'dato', h: '<b>Lo que ya viste.</b> En Filosofía II (1.4), María Lugones usó la interseccionalidad para pensar el colonialismo. Aquí la usamos para la representación política.' }
        ]
      },
      {
        id: 'cuotas', nav: '3. Cuotas', apr: 2, titulo: 'Las cuotas de género', color: '#B45309',
        bloques: [
          { t: 'p', h: 'Una cuota de género es una medida para aumentar el número de mujeres en los órganos legislativos. Según la Wikipedia en inglés, en noviembre de 2021 la habían adoptado 132 países. La primera ley nacional fue la argentina: la Ley 24.012 de 1991 exigió al menos 30% de mujeres en las listas, en lugares con posibilidad de ganar.' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '🪑', tit: 'Escaños reservados', tag: 'tipo', color: '#7C3AED', h: 'Un porcentaje de lugares garantizado para mujeres.' },
            { ico: '📋', tit: 'Cuotas legales', tag: 'tipo', color: '#B45309', h: 'La ley obliga a los partidos a postular un mínimo de mujeres.' },
            { ico: '🗳', tit: 'Cuotas voluntarias', tag: 'tipo', color: '#047857', h: 'Cada partido decide si las adopta.' }
          ] },
          { t: 'acordeon', items: [
            { tit: 'Argumentos a favor (según la fuente)', h: 'Contrarrestan las barreras que enfrentan las mujeres en las elecciones; hacen más transparente la selección de candidaturas; ayudan a que mujeres preparadas lleguen al cargo.' },
            { tit: 'Argumentos en contra (según la fuente)', h: 'Limitan la elección de los votantes; sugieren que el género importa más que el mérito; algunas mujeres no quieren ser electas por su género; funcionan peor en distritos de un solo escaño.' }
          ] }
        ]
      },
      {
        id: 'paridad', nav: '4. México 2019', apr: 2, titulo: 'De la cuota a la paridad: México, 2019', color: '#7C3AED',
        bloques: [
          { t: 'p', h: 'El 6 de junio de 2019 se publicó en el <i>Diario Oficial de la Federación</i> la reforma constitucional «en materia de paridad entre géneros». Modificó los artículos 2, 4, 35, 41, 52, 53, 56, 94 y 115, y entró en vigor al día siguiente.' },
          { t: 'tabla', cab: ['Dónde se exige paridad', 'Según la CNDH (8 de junio de 2019)'], filas: [
            ['Poderes', 'Los tres Poderes de la Unión'],
            ['Gobierno', 'Los tres niveles de gobierno'],
            ['Organismos', 'Los organismos autónomos'],
            ['Gabinetes', 'Los nombramientos de titulares de las secretarías'],
            ['Partidos', 'Las candidaturas a cargos de elección popular']
          ], pie: 'La CNDH recordó que en 2017 las mujeres ocupaban menos de 25% de los puestos de mayor jerarquía de la Administración Pública Federal.' },
          { t: 'nota', k: 'ojo', h: '<b>Piensa.</b> La paridad asegura la mitad de los lugares. ¿Asegura también que lleguen mujeres indígenas, afromexicanas o con discapacidad? Usa la idea de Crenshaw para responder.' }
        ]
      },
      {
        id: 'figura', nav: '5. Figura y laboratorio', apr: 2, titulo: 'Un congreso imaginario', color: '#047857',
        bloques: [
          { t: 'p', h: 'Mueve el deslizador para cambiar cuántos escaños ocupan mujeres y elige una regla. La línea punteada marca el mínimo. Con <b>2D | 3D</b>, los escaños de mujeres se elevan. El congreso es imaginario: los números no son datos reales.' },
          { t: 'fig', cfg: { id: 'congreso', titulo: 'Un congreso imaginario de 100 escaños', desc: 'Cuadrícula de 100 escaños con la regla elegida: sin regla, cuota de 30% o paridad.',
            items: [{ id: 'muj', nombre: 'Escaños de mujeres', color: '#7C3AED', info: '<p>Escaños ocupados por mujeres.</p>' }, { id: 'hom', nombre: 'Escaños de hombres', color: '#0E7490', info: '<p>Escaños ocupados por hombres.</p>' }],
            svg: svgCongreso, escena: escenaCongreso, alSeleccionar: selC, alCambiarModo: modoC, inicial: 'muj',
            ayuda: 'Mueve el deslizador o cambia la regla en el laboratorio.',
            vista: { yaw: 0.3, pitch: 0.75, dist: 9, objetivo: [0, 0.2, 0], distMovil: 11, pitchMovil: 0.8, objetivoMovil: [0, 0.2, 0], autoGiro: 0, aspecto: 0.55, aspectoTableta: 0.65, aspectoMovil: 0.95 },
            pie: 'Reglas: Ley 24.012 de Argentina (1991, Wikipedia en inglés) y reforma de paridad de México (DOF, 6 de junio de 2019). Congreso imaginario de esta página.' } },
          { t: 'lab', tit: 'Laboratorio: ¿cumple la regla?', h: 'Mueve el deslizador y cambia la regla.', init: labCongreso },
          { t: 'clasifica', tit: 'Laboratorio: el debate sobre las cuotas', h: 'Clasifica cada argumento.', cats: ARG, items: [
            { txt: 'Las mujeres enfrentan barreras para ser candidatas.', cat: 'fav', por: 'Argumento a favor según la fuente.' },
            { txt: 'Los votantes deberían poder elegir sin restricciones.', cat: 'con', por: 'Limitan la elección.' },
            { txt: 'La selección de candidaturas se vuelve más transparente.', cat: 'fav', por: 'A favor.' },
            { txt: 'Parece que el género importa más que el mérito.', cat: 'con', por: 'En contra.' },
            { txt: 'Ayudan a que mujeres preparadas lleguen al cargo.', cat: 'fav', por: 'A favor.' },
            { txt: 'Funcionan peor en distritos de un solo escaño.', cat: 'con', por: 'En contra.' }
          ] }
        ]
      },
      {
        id: 'aplica', nav: '6. Aplica', apr: 2, titulo: 'Un debate en el salón', color: '#7C3AED',
        bloques: [
          { t: 'intenta', tit: 'Actividad final: debate argumentado', h: ['Dividan el grupo: un equipo defiende las cuotas y la paridad, otro las critica, con los argumentos de la sección 3.', 'Al final, todos escriben qué cambiaría si aplicaran la idea de interseccionalidad de Crenshaw.'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Interseccionalidad', q: '¿Qué muestra el caso DeGraffenreid contra General Motors?', ops: ['Que mirar raza y género por separado deja fuera la discriminación combinada', 'Que no había discriminación', 'Que las cuotas funcionan', 'Que el voto era obligatorio'], ok: 0,
          porOps: ['Exacto: así lo explica la fuente.', 'No: el tribunal no la consideró.', 'No trata de cuotas.', 'No.'],
          pasos: [['Caso:', '1976; Crenshaw acuñó el término en 1989.']] },
        { t: 'opcion', tema: 'Cuotas', q: '¿Cuál fue la primera ley nacional de cuotas de género?', ops: ['La Ley 24.012 de Argentina (1991)', 'La reforma mexicana de 2019', 'La Constitución de 1917', 'Una ley de 2021'], ok: 0,
          porOps: ['Exacto: al menos 30%.', 'Esa es de paridad, posterior.', 'No.', 'No.'],
          pasos: [['Fuente:', 'Wikipedia en inglés, «Gender quota».']] },
        { t: 'vf', tema: 'Fuentes', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'La reforma de paridad se publicó en el DOF el 6 de junio de 2019.', v: true, por: 'Entró en vigor al día siguiente.' },
          { txt: 'La reforma solo abarca al Congreso.', v: false, por: 'Abarca los tres poderes, los tres niveles y los organismos autónomos.' },
          { txt: 'Crenshaw acuñó la palabra interseccionalidad en 1989.', v: true, por: 'En el University of Chicago Legal Forum.' },
          { txt: 'Los números del congreso del laboratorio son datos reales.', v: false, por: 'Es un congreso imaginario.' }
        ], pasos: [['Recuerda:', '6 de junio de 2019; todo el Estado; 1989; imaginario.']] },
        { t: 'relaciona', tema: 'Conceptos', q: 'Relaciona cada concepto con su ejemplo.', pares: [['Escaños reservados', 'Lugares garantizados'], ['Cuota legal', 'Mínimo de candidatas por ley'], ['Cuota voluntaria', 'La decide cada partido'], ['Paridad', 'La mitad de los lugares']],
          pasos: [['Tipos:', 'Wikipedia en inglés; paridad: reforma de 2019.']] },
        { t: 'ordena', tema: 'Historia', q: 'Ordena del 1 al 4, del más antiguo al más reciente.', mostrar: ['Ley 24.012 de Argentina', 'Reforma de paridad en México', 'Caso DeGraffenreid', 'Artículo de Crenshaw'], orden: [3, 4, 1, 2],
          pasos: [['Fechas:', '1976 → 1989 → 1991 → 2019.']] },
        { t: 'completa', tema: 'Conceptos', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Crenshaw llamó ______ al cruce de discriminaciones.', r: ['interseccionalidad'] },
          { l: 'La ley argentina exigió al menos ______% de mujeres en las listas.', r: ['30', 'treinta'] },
          { l: 'La reforma mexicana de 2019 estableció la ______ de género.', r: ['paridad'] }
        ], pasos: [['Fuentes:', 'Wikipedia en inglés; DOF; CNDH.']] },
        { t: 'abierta', tema: 'Argumenta', q: '¿Basta la paridad para que la política sea igualitaria? Argumenta con Crenshaw.', criterios: ['Expliqué qué exige la paridad.', 'Expliqué la interseccionalidad.', 'Di un ejemplo.', 'Tomé una postura clara.'],
          por: 'Respuesta modelo: «La paridad es un gran paso: asegura la mitad de los lugares para las mujeres en todo el Estado. Pero, como muestra Crenshaw, las discriminaciones se cruzan: una mujer indígena puede seguir sin llegar aunque haya paridad. Por eso la paridad es necesaria, pero conviene mirar también quiénes de entre las mujeres llegan.»' }
      ]
    },
    glosario: [
      ['Interseccionalidad', 'Marco para entender cómo se combinan identidades y producen formas únicas de discriminación y privilegio.', 'Crenshaw, 1989'],
      ['Discriminación combinada', 'La que resulta de sumar, por ejemplo, raza y género.', 'Wikipedia en inglés, caso DeGraffenreid'],
      ['Simultaneidad', 'Idea de la Colectiva del Río Combahee: raza, clase, género y sexualidad actúan a la vez.', 'Wikipedia en inglés'],
      ['Cuota de género', 'Medida para aumentar el número de mujeres en los órganos legislativos.', 'Wikipedia en inglés'],
      ['Escaños reservados', 'Porcentaje de lugares garantizado para mujeres.', 'Wikipedia en inglés'],
      ['Cuota legal de candidaturas', 'Ley que obliga a los partidos a postular un mínimo de mujeres.', 'Wikipedia en inglés'],
      ['Cuota voluntaria', 'Cuota que cada partido decide adoptar.', 'Wikipedia en inglés'],
      ['Ley 24.012', 'Ley argentina de 1991, la primera ley nacional de cuotas: al menos 30%.', 'Wikipedia en inglés'],
      ['Paridad de género', 'Igual número de mujeres y hombres en los cargos.', 'Reforma constitucional de 2019'],
      ['Alcance de la paridad', 'La reforma de 2019 la exige en los tres poderes, los tres niveles y los organismos autónomos.', 'CNDH, 2019'],
      ['Representación política', 'Quiénes ocupan los lugares donde se decide en nombre de todos.', 'Esta página'],
      ['Género', 'Roles y expectativas sociales asignados a mujeres y hombres.', 'Esta página']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (julio de 2024). <i>Programas de Estudio 2024</i>, primera edición: Temas Selectos de Filosofía II, unidad 2 (aprendizajes y temática).',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Intersectionality" target="_blank" rel="noopener">«Intersectionality»</a> y <a href="https://en.wikipedia.org/wiki/Gender_quota" target="_blank" rel="noopener">«Gender quota»</a>.',
      'Suprema Corte de Justicia de la Nación, <a href="https://www.scjn.gob.mx/sites/default/files/sintesis_dof_gocdmx/documento/2019-07/DOF190606%20VESP%20S%C3%8DNTESIS.pdf" target="_blank" rel="noopener">síntesis del DOF, edición vespertina del 6 de junio de 2019</a>.',
      'Comisión Nacional de los Derechos Humanos, <a href="https://www.cndh.org.mx/sites/default/files/documentos/2019-06/Com_2019_218.pdf" target="_blank" rel="noopener">comunicado DGC/218/19 (8 de junio de 2019)</a>.'
    ]
  });
})();
