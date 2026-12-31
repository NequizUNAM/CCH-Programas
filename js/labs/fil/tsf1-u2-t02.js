/* TSF1-U2-T02 · 2.2 Límites éticos de la racionalidad instrumental (verificación 123)
   HERO: Weber · Horkheimer · Adorno · Habermas
   Fuentes comprobadas (sin inventar), leídas el 2026-12-31: programa 2024 de Temas Selectos de Filosofía I (unidad 2:
   aprendizajes y temática «Fines, consecuencias y límites éticos de la racionalidad instrumental en la ciencia y la
   tecnología»); S. H. Kim, «Max Weber», SEP (racionalidad con arreglo a fines y con arreglo a valores,
   desencantamiento, jaula de hierro, La ética protestante, 1904-1905, p. 181 de la ed. de 1992); J. Flynn, «Critical
   Theory», SEP (Dialéctica de la Ilustración, 1944 y 1947: razón instrumental, la Ilustración vuelve al mito, «la
   Ilustración es totalitaria», p. 50; giro comunicativo de Habermas y colonización del mundo de la vida); Wikipedia en
   inglés, «Ford Pinto» (memorando Grush y Saunby de 1973 y sus cifras; NHTSA; retiro de 1978; Grimshaw; Schwartz, 1991).
   Las traducciones al español de versiones en otras lenguas son de esta página. La cuenta del laboratorio es de esta
   página a partir de las cifras del memorando. No se repite lo de Filosofía II U1 (Kant: tratar como fin; Jonas) ni lo
   de TSF I 2.1 (Heidegger). Conserva saltos de línea LF. */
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
  function mdd(x) { return '$' + (x / 1e6).toFixed(1) + ' millones'; }
  function pesos(x) { return '$' + Math.round(x).toLocaleString('en-US'); }

  /* ======================================================================
     Figura: la balanza del cálculo. Memorando de 1973 (Wikipedia, «Ford Pinto»): mejorar el sistema de combustible
     costaría unos $11 por vehículo en 12.5 millones de autos y camionetas ligeras, $137 millones; los beneficios
     calculados eran $49.5 millones, por 180 muertes y 180 lesiones graves al año, con $200,000 por vida. El laboratorio
     cambia el valor por vida: beneficio = 49.5 millones − 180 × 200,000 + 180 × valor. La balanza se inclina cuando el
     beneficio supera el costo (cerca de $686,000 por vida). La cuenta es de esta página.
     ====================================================================== */
  var COSTO = 137e6, BEN0 = 49.5e6, MUERTES = 180, V0 = 200000;
  var PL = [
    { id: 'costo', nombre: 'Costo de la mejora', k: '#B45309', tx: '#92400E', pa: '#FEF3C7',
      info: '<p><b>Costo.</b> Unos $11 por vehículo en 12.5 millones de autos y camionetas ligeras: $137 millones, según el memorando de 1973.</p>' },
    { id: 'beneficio', nombre: 'Beneficio calculado', k: '#047857', tx: '#065F46', pa: '#D1FAE5',
      info: '<p><b>Beneficio.</b> Lo que se evitaría: 180 muertes y 180 lesiones graves al año. Con $200,000 por vida, el memorando lo estimó en $49.5 millones.</p>' },
    { id: 'valor', nombre: 'Lo que no tiene precio', k: '#7C3AED', tx: '#5B21B6', pa: '#EDE9FE',
      info: '<p><b>Con arreglo a valores.</b> Para la racionalidad con arreglo a valores (Weber), hay deberes que no dependen del resultado de la cuenta. Poner precio a una vida ya es una decisión ética, no un dato técnico.</p>' }
  ];
  var LAB = { v: V0, valores: false, sel: 'beneficio' };
  function beneficio() { return BEN0 - MUERTES * V0 + MUERTES * LAB.v; }
  function svgBalanza(api) {
    var m = !!(api && api.movil), W = m ? 400 : 720, s = '', S = PL.filter(function (p) { return p.id === LAB.sel; })[0] || PL[1];
    var B = beneficio(), dif = (B - COSTO) / COSTO, ang = LAB.valores ? 0 : Math.max(-14, Math.min(14, dif * 18));
    s += T(W / 2, 30, 'La balanza del cálculo', { s: 18, c: '#334155' });
    s += T(W / 2, 54, 'Valor asignado a una vida: ' + pesos(LAB.v), { s: m ? 14 : 15, w: 700, c: '#334155' });
    var cx = W / 2, cy = m ? 120 : 112, L = m ? 110 : 230, ar = ang * Math.PI / 180;
    var xl = cx - L * Math.cos(ar), yl = cy - L * Math.sin(ar), xr = cx + L * Math.cos(ar), yr = cy + L * Math.sin(ar);
    s += '<polygon points="' + (cx - 30) + ',' + (cy + 150) + ' ' + (cx + 30) + ',' + (cy + 150) + ' ' + cx + ',' + (cy + 4) + '" fill="#E2E8F0" stroke="#64748B" stroke-width="2"/>';
    s += '<line x1="' + xl.toFixed(1) + '" y1="' + yl.toFixed(1) + '" x2="' + xr.toFixed(1) + '" y2="' + yr.toFixed(1) + '" stroke="#334155" stroke-width="5" stroke-linecap="round"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="7" fill="#334155"/>';
    function plato(x, y, p, val) {
      var w = m ? 150 : 200, h = m ? 74 : 64; x = Math.max(w / 2 + 6, Math.min(W - w / 2 - 6, x)); var act = p === S, op = LAB.valores ? 0.45 : 1;
      var r = '<line x1="' + x.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + x.toFixed(1) + '" y2="' + (y + 30).toFixed(1) + '" stroke="#64748B" stroke-width="2"/>';
      r += '<g data-id="' + p.id + '" style="cursor:pointer" opacity="' + op + '"><rect x="' + (x - w / 2).toFixed(1) + '" y="' + (y + 30).toFixed(1) + '" width="' + w + '" height="' + h + '" rx="10" fill="' + p.pa + '" stroke="' + p.k + '" stroke-width="' + (act ? 3.5 : 1.8) + '"/>';
      r += T(x, y + 54, p.nombre, { s: m ? 13 : 14, w: 800, c: p.tx }) + T(x, y + 54 + (m ? 22 : 22), mdd(val), { s: m ? 15 : 16, w: 800, c: p.tx }) + '</g>';
      return r;
    }
    s += plato(xl, yl, PL[0], COSTO) + plato(xr, yr, PL[1], B);
    var yD = cy + 170, dec, col;
    if (LAB.valores) { dec = 'La cuenta queda en suspenso: la pregunta ya no es cuánto cuesta, sino qué se debe.'; col = '#5B21B6'; }
    else if (B < COSTO) { dec = 'Con la pura cuenta, «no conviene» hacer la mejora.'; col = '#92400E'; }
    else { dec = 'Con este valor por vida, la cuenta dice que «conviene» hacer la mejora.'; col = '#065F46'; }
    var ld = parte(dec, m ? 40 : 80);
    ld.forEach(function (l, j) { s += T(W / 2, yD + j * 20, l, { s: m ? 14 : 15, w: 800, c: col }); });
    var yV2 = yD + ld.length * 20 + 8, SV = PL[2];
    s += '<g data-id="valor" style="cursor:pointer"><rect x="20" y="' + yV2 + '" width="' + (W - 40) + '" height="38" rx="10" fill="' + SV.pa + '" stroke="' + SV.k + '" stroke-width="' + (S === SV || LAB.valores ? 3 : 1.5) + '"/>';
    s += T(W / 2, yV2 + 25, SV.nombre + (LAB.valores ? ': en primer plano' : ': fuera de la cuenta'), { s: m ? 13 : 14, w: 800, c: SV.tx }) + '</g>';
    var yV = yV2 + 50, txt = S.info.replace(/<[^>]+>/g, ''), ls = parte(txt, m ? 40 : 76), hV = 30 + ls.length * 22;
    s += '<rect x="20" y="' + yV + '" width="' + (W - 40) + '" height="' + hV + '" rx="10" fill="#FFFFFF" stroke="' + S.k + '" stroke-width="2.5"/>';
    ls.forEach(function (l, j) { s += T(W / 2, yV + 28 + j * 22, l, { s: m ? 13 : 15, w: 700, c: S.tx }); });
    var H = yV + hV + 14;
    var al = 'Balanza: costo ' + mdd(COSTO) + ' contra beneficio ' + mdd(B) + ' con ' + pesos(LAB.v) + ' por vida. ' + dec;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: dos pilas de monedas (cilindros) que crecen con el costo y el beneficio, y una placa violeta para lo que no tiene precio */
  function escenaBalanza(esc, M, api) {
    var RGB = M.color.rgb, d = {}, K = 2.2 / COSTO;
    esc.agrega(M.caja(7, 0.04, 4, { color: '#F8FAFC', arista: '#CBD5E1', pos: [0, -0.02, 0], selec: false, capa: -2 }));
    d.c = M.cilindro(0.7, 0.7, 1, 24, { id: 'costo', color: PL[0].pa, arista: PL[0].k, pos: [-1.6, 1.1, 0], esc: [1, 2.2, 1] });
    d.b = M.cilindro(0.7, 0.7, 1, 24, { id: 'beneficio', color: PL[1].pa, arista: PL[1].k, pos: [1.6, 0.4, 0], esc: [1, 0.8, 1] });
    d.v = M.caja(5.2, 0.08, 0.6, { id: 'valor', color: PL[2].pa, arista: PL[2].k, pos: [0, 0.04, 1.6], alfa: 0.5 });
    esc.agrega(d.c); esc.agrega(d.b); esc.agrega(d.v);
    d.ec = M.etiqueta([-1.6, 2.5, 0], '', { selec: false, etqColor: RGB(PL[0].k), etqTexto: PL[0].tx });
    d.eb = M.etiqueta([1.6, 1, 0], '', { selec: false, etqColor: RGB(PL[1].k), etqTexto: PL[1].tx });
    esc.agrega(d.ec); esc.agrega(d.eb);
    esc.agrega(M.etiqueta([0, 0.1, 2.1], 'Lo que no tiene precio', { selec: false, etqColor: RGB(PL[2].k), etqTexto: PL[2].tx }));
    d.pon = function (anima) {
      var hb = Math.max(0.05, Math.min(4.5, beneficio() * K)), hc = COSTO * K;
      d.ec.texto = 'Costo ' + mdd(COSTO); d.eb.texto = 'Beneficio ' + mdd(beneficio()); d.eb.pos = [1.6, hb + 0.3, 0]; d.ec.pos = [-1.6, hc + 0.3, 0];
      var a = LAB.valores ? 1 : 0.5;
      if (anima && !RMQ && esc.anima) { esc.anima(d.b, { pos: [1.6, hb / 2, 0], esc: [1, hb, 1] }, 300); esc.anima(d.v, { alfa: a }, 300); }
      else { d.b.pos = [1.6, hb / 2, 0]; d.b.esc = [1, hb, 1]; d.v.alfa = a; }
    };
    d.pon(false);
    esc.datos = d;
  }
  function fijaB(anima) {
    var api = FIL.figs && FIL.figs.balanza; if (!api) return;
    if (api.redibuja2d) api.redibuja2d();
    if (api.esc && api.esc.datos) { api.esc.datos.pon(anima); api.esc.pide(); }
  }
  function selB(id, api) { if (PL.some(function (p) { return p.id === id; })) { LAB.sel = id; if (api && api.redibuja2d) api.redibuja2d(); } }
  function modoB(m, api) { if (m === '3d' && api.esc && api.esc.datos) api.esc.datos.pon(false); }
  function labBalanza(el) {
    el.innerHTML = '<div class="fil-pi"><label for="bal-r"><b>Valor que la cuenta asigna a una vida:</b> <output id="bal-o"></output></label>' +
      '<input type="range" id="bal-r" min="200000" max="1500000" step="25000" value="' + LAB.v + '" class="form-range" aria-describedby="bal-fb">' +
      '<div class="form-check"><input class="form-check-input" type="checkbox" id="bal-v"><label class="form-check-label" for="bal-v">Preguntar con arreglo a valores: ¿se debe hacer, cueste lo que cueste?</label></div>' +
      '<div class="fil-pi__fb" id="bal-fb" aria-live="polite"></div></div>';
    var r = el.querySelector('#bal-r'), o = el.querySelector('#bal-o'), cv = el.querySelector('#bal-v'), fb = el.querySelector('#bal-fb');
    function pinta() {
      LAB.v = +r.value; LAB.valores = cv.checked; o.textContent = pesos(LAB.v);
      var B = beneficio();
      fb.innerHTML = '<b>Beneficio calculado:</b> ' + mdd(B) + ' · <b>Costo:</b> ' + mdd(COSTO) + '. ' +
        (LAB.valores ? 'Con arreglo a valores, el precio de la vida deja de decidir.' : B < COSTO ? 'La cuenta sale en contra de la mejora.' : 'La cuenta sale a favor de la mejora.') +
        ' Fíjate: la decisión cambia solo porque alguien cambió el precio de una vida.';
      fijaB(true);
    }
    r.addEventListener('input', pinta); cv.addEventListener('change', pinta);
    FIL.labs = FIL.labs || {};
    FIL.labs.balanza = { estado: LAB, beneficio: beneficio, pon: function (v, val) { r.value = v; cv.checked = !!val; pinta(); } };
    pinta();
  }

  var RAC = [
    { id: 'fin', nombre: 'Con arreglo a fines', color: '#B45309' },
    { id: 'val', nombre: 'Con arreglo a valores', color: '#7C3AED' }
  ];

  FIL.pagina({
    area: 'FIL', color: '#7C3AED',
    hero: { pregunta: '¿Todo lo que es eficiente es bueno?', deco: ['λόγος', '✦', 'medio', '◇', '¿?', '∴', 'fin', '☼'] },
    secciones: [
      {
        id: 'pregunta', nav: '1. La pregunta', apr: 2, titulo: 'Medios eficaces, ¿fines buenos?', color: '#7C3AED',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: lo más eficiente', h: ['Piensa en algo que se hace «de la manera más eficiente posible» en tu escuela, tu casa o tu ciudad (filas, horarios, transporte, una aplicación).', 'Escribe quién gana con esa eficiencia y si alguien sale perdiendo.'] },
          { t: 'p', h: 'La temática 2.2 del programa es «Fines, consecuencias y límites éticos de la racionalidad instrumental en la ciencia y la tecnología». La racionalidad instrumental calcula los mejores medios para un fin. La pregunta es si eso basta. Se relaciona con el segundo aprendizaje:' },
          { t: 'cita', txt: '2. Crítica, participa e influye, desde un punto de vista ético, en los usos de la ciencia y la tecnología vinculados con los entornos ecológicos, económicos, sociales y culturales a través del análisis, reflexión, propuesta o aplicación en entornos políticos y cotidianos.', autor: 'Programa de Temas Selectos de Filosofía I (2024)', obra: 'Unidad 2. Humanidades, ciencias y tecnología', ref: 'aprendizaje 2', nota: 'Así viene escrito en el programa («Crítica, participa e influye»).' },
          { t: 'nota', k: 'dato', h: '<b>Lo que ya viste.</b> En Filosofía II (1.2) estudiaste a Kant: tratar a la humanidad siempre como fin y nunca solo como medio; en la 2.1 de este curso, la técnica según Heidegger. Aquí se estudia la razón que solo calcula medios.' }
        ]
      },
      {
        id: 'weber', nav: '2. Weber', apr: 1, titulo: 'Weber: fines, valores y la jaula de hierro', color: '#B45309',
        bloques: [
          { t: 'p', h: 'Según Sung Ho Kim en la <i>Stanford Encyclopedia of Philosophy</i> (SEP), Max Weber distinguió dos racionalidades que no necesariamente van juntas.' },
          { t: 'tabla', cab: ['', 'Con arreglo a fines (<i>Zweckrationalität</i>)', 'Con arreglo a valores (<i>Wertrationalität</i>)'], filas: [
            ['Qué hace', 'Calcula medios y fines según las consecuencias probables', 'Se orienta por valores últimos'],
            ['Pregunta', '¿Qué es lo más eficaz?', '¿Qué es lo debido?'],
            ['Riesgo según Weber', 'Puede erosionar la racionalidad de los valores y, con ella, la libertad', '']
          ], pie: 'Según la SEP, «Max Weber», §3.1. La SEP las llama también racionalidad formal-procedimental y sustantiva.' },
          { t: 'p', h: 'Weber describió un <b>desencantamiento</b> (<i>Entzauberung</i>) del mundo: la religión, la teología y la metafísica quedan empujadas hacia lo irracional. Y al final de <i>La ética protestante y el espíritu del capitalismo</i> (1904-1905) habló de una <b>jaula de hierro</b> (<i>stahlhartes Gehäuse</i>): la racionalización formal se extiende «con una eficiencia irresistible», a costa de los valores.' },
          { t: 'nota', k: 'ojo', h: '<b>«Petrificación mecanizada».</b> Con esa imagen cierra Weber <i>La ética protestante</i>, según la SEP. ¿Qué cosas de tu vida diaria funcionan como una jaula muy eficiente?' }
        ]
      },
      {
        id: 'frankfurt', nav: '3. Escuela de Fráncfort', apr: 1, titulo: 'Horkheimer y Adorno: la razón como instrumento', color: '#B91C1C',
        bloques: [
          { t: 'p', h: 'Max Horkheimer y Theodor W. Adorno escribieron <i>Dialéctica de la Ilustración</i> (1944; publicada en 1947). Según Jeffrey Flynn en la SEP, el libro hace una genealogía de la razón: en su forma dominante, la racionalidad instrumental, la razón se vuelve el instrumento principal de la dominación humana en lugar de un medio de liberación.' },
          { t: 'cita', txt: 'La Ilustración es totalitaria.', autor: 'Max Horkheimer y Theodor W. Adorno', obra: 'Dialéctica de la Ilustración', ref: 'p. 50, citado en la SEP', nota: 'Traducción de esta página. La tesis del libro: así, la Ilustración vuelve a caer en el mito.' },
          { t: 'p', h: 'La SEP explica que el pensamiento se orienta a la autoconservación y la reflexión crítica decae; el cálculo de medios y fines se une a la producción capitalista y a la burocracia eficiente. Más tarde, Jürgen Habermas propuso un giro comunicativo: frente a la razón instrumental, una razón que nace de la comunicación cotidiana, y advirtió una «colonización del mundo de la vida» por el dinero y el poder administrativo.' }
        ]
      },
      {
        id: 'pinto', nav: '4. Un caso', apr: 2, titulo: 'Un caso: el memorando del Pinto', color: '#B45309',
        bloques: [
          { t: 'p', h: 'Según la Wikipedia en inglés, en 1973 un memorando de Ford (de Grush y Saunby) calculó que mejorar los sistemas de combustible costaría unos $11 por vehículo en 12.5 millones de autos y camionetas ligeras: $137 millones. Los beneficios, por evitar 180 muertes por quemaduras y 180 lesiones graves al año, se calcularon en $49.5 millones, con un valor de $200,000 por vida.' },
          { t: 'p', h: 'En 1977, la revista <i>Mother Jones</i> publicó «Pinto Madness» y ligó el auto a ese cálculo. En 1978 la agencia de seguridad vial de Estados Unidos (NHTSA) declaró defectuoso el sistema de combustible del Pinto y Ford retiró 1.5 millones de vehículos. En el caso Grimshaw, el jurado dio 127.8 millones de dólares a las víctimas; el juez redujo la indemnización.' },
          { t: 'nota', k: 'ojo', h: '<b>Lee con cuidado.</b> La misma fuente aclara que el memorando abarcaba los vehículos de todos los fabricantes y se escribió para objetar una norma propuesta, aunque el público lo leyó como una decisión interna sobre el Pinto. Gary Schwartz (1991) concluyó que el riesgo general del Pinto era parecido al de otros subcompactos y llamó «mítico» parte del relato. El caso sirve para pensar la racionalidad instrumental, no para repetir una leyenda.' }
        ]
      },
      {
        id: 'figura', nav: '5. Figura y laboratorio', apr: 2, titulo: 'La balanza del cálculo', color: '#7C3AED',
        bloques: [
          { t: 'p', h: 'Mueve en el laboratorio el valor que la cuenta asigna a una vida y mira cómo se inclina la balanza. Después marca la pregunta con arreglo a valores. Con <b>2D | 3D</b> ves dos pilas que crecen. La cuenta es de esta página, con las cifras del memorando de 1973: cerca de $686,000 por vida, el beneficio calculado alcanza el costo.' },
          { t: 'fig', cfg: { id: 'balanza', titulo: 'La balanza del cálculo', desc: 'Una balanza compara el costo de una mejora de seguridad con el beneficio calculado, que depende del valor asignado a una vida.',
            items: PL.map(function (p) { return { id: p.id, nombre: p.nombre, color: p.k, info: p.info }; }),
            svg: svgBalanza, escena: escenaBalanza, alSeleccionar: selB, alCambiarModo: modoB, inicial: 'beneficio',
            ayuda: 'Elige un plato o mueve el deslizador del laboratorio.',
            vista: { yaw: 0.3, pitch: 0.4, dist: 9, objetivo: [0, 1.2, 0], distMovil: 11, pitchMovil: 0.45, objetivoMovil: [0, 1.2, 0], autoGiro: 0, aspecto: 0.55, aspectoTableta: 0.65, aspectoMovil: 0.95 },
            pie: 'Cifras del memorando de 1973 según la Wikipedia en inglés, «Ford Pinto». La fórmula del laboratorio es de esta página.' } },
          { t: 'lab', tit: 'Laboratorio: ¿cuánto vale una vida para la cuenta?', h: 'Mueve el deslizador y marca la casilla.', init: labBalanza },
          { t: 'clasifica', tit: 'Laboratorio: ¿fines o valores?', h: 'Clasifica cada razonamiento según la racionalidad que usa (Weber).', cats: RAC, items: [
            { txt: '«Conviene más pagar las demandas que corregir el defecto».', cat: 'fin', por: 'Calcula medios y consecuencias.' },
            { txt: '«No se debe vender un producto que sabemos peligroso, cueste lo que cueste».', cat: 'val', por: 'Se orienta por un valor, no por la cuenta.' },
            { txt: '«Usemos la ruta de reparto que gaste menos gasolina».', cat: 'fin', por: 'Busca el medio más eficaz.' },
            { txt: '«Aunque nadie se entere, devolveré el dinero que no es mío».', cat: 'val', por: 'Actúa por un valor.' },
            { txt: '«Despidamos al 10 % para subir las ganancias del trimestre».', cat: 'fin', por: 'Cálculo de medios para un fin económico.' },
            { txt: '«Los datos de los pacientes no se venden, aunque paguen bien».', cat: 'val', por: 'Un valor pone límite a la cuenta.' }
          ] }
        ]
      },
      {
        id: 'limites', nav: '6. Límites', apr: 2, titulo: 'Pon límites éticos a un cálculo', color: '#B91C1C',
        bloques: [
          { t: 'p', h: 'El aprendizaje pide criticar e influir en los usos de la ciencia y la tecnología. Vuelve al ejemplo de eficiencia que escribiste al inicio.' },
          { t: 'acordeon', items: [
            { tit: '1. Nombra el fin y los medios', h: '¿Qué se quiere lograr y qué medios se eligieron por ser los más eficaces?' },
            { tit: '2. Busca lo que la cuenta no mide', h: '¿Qué valores quedaron fuera (seguridad, dignidad, tiempo libre, el entorno)? ¿Se les puso precio?' },
            { tit: '3. Pregunta quién decide', h: '¿Participaron las personas afectadas, o decidió solo quien calcula? Piensa en la «colonización del mundo de la vida» de Habermas.' },
            { tit: '4. Propón un límite', h: 'Escribe una regla que la eficiencia no pueda saltarse, y explica por qué.' }
          ] },
          { t: 'intenta', tit: 'Actividad final: el memorando de tu escuela', h: ['En equipos, escriban un «memorando» que calcule costos y beneficios de una decisión de su escuela (por ejemplo, cerrar la biblioteca por las tardes).', 'Luego escriban la respuesta con arreglo a valores y discutan cuál debería pesar más.'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Weber', q: '¿Qué hace la racionalidad con arreglo a fines?', ops: ['Calcula medios y fines según las consecuencias probables', 'Se orienta por valores últimos sin importar el resultado', 'Rechaza todo cálculo', 'Obedece una tradición'], ok: 0,
          porOps: ['Exacto (SEP, «Max Weber»).', 'Eso es la racionalidad con arreglo a valores.', 'No: calcula.', 'No es lo que describe la SEP para esta racionalidad.'],
          pasos: [['Weber:', 'Zweckrationalität y Wertrationalität.']] },
        { t: 'opcion', tema: 'Frankfurt', q: 'Según Horkheimer y Adorno, ¿qué le pasa a la Ilustración?', ops: ['Vuelve a caer en el mito', 'Libera por completo a la humanidad', 'Desaparece en el siglo XVIII', 'Se vuelve poesía'], ok: 0,
          porOps: ['Exacto: «la Ilustración es totalitaria».', 'El libro dice que la razón instrumental se vuelve instrumento de dominación.', 'No es una tesis del libro.', 'No es una tesis del libro.'],
          pasos: [['SEP:', '«Critical Theory».']] },
        { t: 'vf', tema: 'Fuentes', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'El memorando de 1973 usó un valor de $200,000 por vida.', v: true, por: 'Según la Wikipedia en inglés.' },
          { txt: 'El memorando trataba solo del Pinto.', v: false, por: 'Abarcaba los vehículos de todos los fabricantes.' },
          { txt: 'La jaula de hierro aparece al final de La ética protestante.', v: true, por: 'Según la SEP.' },
          { txt: 'Para Weber, la racionalidad formal siempre refuerza la libertad individual.', v: false, por: 'Le preocupaba que la erosionara.' }
        ], pasos: [['Recuerda:', '$200,000; todos los fabricantes; jaula de hierro; libertad.']] },
        { t: 'relaciona', tema: 'Conceptos', q: 'Relaciona cada concepto con su autor.', pares: [['Jaula de hierro', 'Weber'], ['Dialéctica de la Ilustración', 'Horkheimer y Adorno'], ['Colonización del mundo de la vida', 'Habermas'], ['«Pinto Madness»', 'Mother Jones']],
          pasos: [['Fechas:', 'Weber, 1904-1905; Horkheimer y Adorno, 1944-1947; Mother Jones, 1977.']] },
        { t: 'ordena', tema: 'Historia', q: 'Ordena del 1 al 4, del más antiguo al más reciente.', mostrar: ['Retiro de 1.5 millones de Pintos', '<i>La ética protestante</i>', 'Memorando de Grush y Saunby', '<i>Dialéctica de la Ilustración</i> (publicación)'], orden: [4, 1, 3, 2],
          pasos: [['Fechas:', '1904-1905 → 1947 → 1973 → 1978.']] },
        { t: 'completa', tema: 'Cuenta', q: 'Completa con números (sin comas ni signo de pesos).', huecos: [
          { l: 'Costo de la mejora en el memorando: ______ millones de dólares.', r: ['137'] },
          { l: 'Muertes al año que se evitarían, según el memorando: ______.', r: ['180'] },
          { l: 'Costo por vehículo de la mejora: ______ dólares.', r: ['11'] }
        ], pasos: [['Memorando de 1973:', 'Wikipedia en inglés, «Ford Pinto».']] },
        { t: 'abierta', tema: 'Límites', q: '¿Está mal poner un precio a la vida humana para tomar decisiones de seguridad? Responde con Weber y con el caso del memorando.', criterios: ['Distinguí fines y valores.', 'Usé las cifras del memorando con cuidado (todos los fabricantes, 1973).', 'Reconocí la crítica de Schwartz o la de Horkheimer y Adorno.', 'Tomé una postura clara.'],
          por: 'Respuesta modelo: «La racionalidad con arreglo a fines necesita números para comparar, y por eso el memorando de 1973 puso $200,000 por vida. Pero el laboratorio muestra que la decisión cambia solo con cambiar ese precio: el número no es técnico, es una decisión ética escondida. Con Weber diría que la cuenta debe tener límites que vienen de valores, como no vender algo que sabemos peligroso. Sin esos límites, la eficiencia se vuelve una jaula de hierro.»' }
      ]
    },
    glosario: [
      ['Racionalidad instrumental', 'Razón que calcula los mejores medios para un fin dado, sin preguntar por el fin.', 'Flynn, «Critical Theory», SEP'],
      ['Con arreglo a fines', 'Racionalidad que calcula medios y fines según las consecuencias probables.', 'Weber, según la SEP'],
      ['Con arreglo a valores', 'Racionalidad orientada por valores últimos.', 'Weber, según la SEP'],
      ['Desencantamiento', 'Proceso por el que religión, teología y metafísica quedan empujadas hacia lo irracional.', 'Weber, según la SEP'],
      ['Jaula de hierro', 'Imagen de Weber para la racionalización formal que se extiende con eficiencia irresistible.', 'La ética protestante (1904-1905), según la SEP'],
      ['Dialéctica de la Ilustración', 'Tesis de que la Ilustración, como razón instrumental, se vuelve dominación y recae en el mito.', 'Horkheimer y Adorno (1944, 1947)'],
      ['Giro comunicativo', 'Propuesta de Habermas de una razón que nace de la comunicación cotidiana.', 'Flynn, SEP'],
      ['Colonización del mundo de la vida', 'Para Habermas, la invasión de la vida cotidiana por el dinero y el poder administrativo.', 'Flynn, SEP'],
      ['Análisis costo-beneficio', 'Comparación en dinero de lo que cuesta una medida y lo que se espera ganar con ella.', 'Caso del memorando de 1973'],
      ['Valor asignado a una vida', 'Cifra en dinero que un cálculo usa para una muerte evitada; en el memorando, $200,000.', 'Wikipedia, «Ford Pinto»'],
      ['Retiro (recall)', 'Llamado del fabricante para reparar un defecto; en 1978, 1.5 millones de Pintos y Bobcats.', 'Wikipedia, «Ford Pinto»'],
      ['Eficiencia', 'Lograr un fin con el menor gasto de medios; no dice si el fin es bueno.', 'Esta página']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (julio de 2024). <i>Programas de Estudio 2024</i>, primera edición: Temas Selectos de Filosofía I, unidad 2 (aprendizajes y temática).',
      'Kim, S. H. <a href="https://plato.stanford.edu/entries/weber/" target="_blank" rel="noopener">«Max Weber»</a>. <i>Stanford Encyclopedia of Philosophy</i>.',
      'Flynn, J. <a href="https://plato.stanford.edu/entries/critical-theory/" target="_blank" rel="noopener">«Critical Theory»</a>. <i>Stanford Encyclopedia of Philosophy</i>.',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Ford_Pinto" target="_blank" rel="noopener">«Ford Pinto»</a> (memorando de 1973, NHTSA, retiro de 1978, caso Grimshaw y Schwartz, 1991).'
    ]
  });
})();
