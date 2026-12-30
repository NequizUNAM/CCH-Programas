/* FIL2-U2-T05 · 2.5 Dimensiones morales y políticas del arte (verificación 123)
   HERO: Platón · Hume · Schiller · Wilde · Benjamin · Siqueiros · Rivera · Carroll · Gaut
   Fuentes comprobadas (sin inventar), leídas el 2026-12-30: programa 2024 de Filosofía II (unidad 2: aprendizajes y
   temática «Dimensiones morales y políticas del arte y la cultura»); N.-H. Stear, «Art and Ethical Value», Stanford
   Encyclopedia of Philosophy (autonomismo radical y moderado, moralismo moderado de Carroll, eticismo de Gaut,
   inmoralismo cognitivo de Kieran y robusto de Eaton; Platón y Hume como antecedentes); E. Peek, «Ethical Criticism of
   Art», Internet Encyclopedia of Philosophy (definiciones y bibliografía: Carroll 1996, Gaut 1998, Anderson y Dean
   1998); Platón, República, libro III (versión inglesa de Pressbooks, Toronto Metropolitan University); D. Hume, «Of the
   Standard of Taste», párr. 32 (davidhume.org); O. Wilde, prefacio de El retrato de Dorian Gray (Pressbooks; fechas en
   la Wikipedia en inglés); F. Schiller, Cartas sobre la educación estética del hombre (1795), carta II (Project
   Gutenberg 6798); W. Benjamin, epílogo de «La obra de arte en la época de su reproductibilidad técnica», según la
   Wikipedia en inglés «Aestheticization of politics»; R. Gutiérrez Alcalá, Gaceta UNAM (22 de agosto de 2022), sobre
   el manifiesto del Sindicato de Obreros Técnicos, Pintores y Escultores (1923); Wikipedia en inglés «Man at the
   Crossroads» (Rivera, 1933-1934); Constitución mexicana, artículo 4 (extracto en gob.mx, párrafo de 2009).
   Las traducciones al español de versiones en otras lenguas son de esta página. No se repite lo de 2.1 (aura de
   Benjamin, catarsis), 2.3 (tres camas del libro X) ni 2.4 (Hume, párrs. 7, 15 y 23). La conducta del artista fuera
   de la obra y la apropiación cultural quedan para 2.6. Conserva saltos de línea LF. */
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
     Figura: la balanza de la crítica. Una misma obra (una novela cuyo narrador pide admirar a un personaje cruel)
     juzgada desde cinco posturas del debate sobre arte y valor ético (SEP, IEP). Tres casillas del laboratorio
     cambian el caso; cada columna dice si el defecto moral resta, no cambia o suma valor estético. Las alturas
     (30, 60 y 85 de 100) son de esta página, solo para dibujar el sentido del cambio, no medidas de los autores.
     ====================================================================== */
  var POS = [
    { id: 'autr', nombre: 'Autonomismo radical', k: '#475569', tx: '#334155', pa: '#E2E8F0', quien: 'Wilde, 1891',
      info: '<p><b>Autonomismo radical.</b> Juzgar una obra en términos morales es inapropiado o incluso incoherente (así lo resume Carroll, 1996). Oscar Wilde: «No existe tal cosa como un libro moral o inmoral».</p>' },
    { id: 'autm', nombre: 'Autonomismo moderado', k: '#0369A1', tx: '#075985', pa: '#E0F2FE', quien: 'Anderson y Dean, 1998',
      info: '<p><b>Autonomismo moderado.</b> Una obra sí puede juzgarse moralmente, pero sus méritos o defectos morales nunca cambian su valor estético (Anderson y Dean, «Moderate Autonomism», 1998).</p>' },
    { id: 'mor', nombre: 'Moralismo moderado', k: '#B45309', tx: '#92400E', pa: '#FEF3C7', quien: 'Carroll, 1996',
      info: '<p><b>Moralismo moderado.</b> Para Noël Carroll, a veces un defecto moral es también un defecto estético: cuando impide que el público responda como la obra le pide. «No lograr esa respuesta es un defecto estético».</p>' },
    { id: 'eti', nombre: 'Eticismo', k: '#B91C1C', tx: '#991B1B', pa: '#FEE2E2', quien: 'Gaut, 1998',
      info: '<p><b>Eticismo.</b> Para Berys Gaut, una actitud moral reprobable de la obra siempre cuenta como defecto estético, <i>pro tanto</i>: pesa en contra, aunque otras virtudes de la obra pueden compensarla.</p>' },
    { id: 'inm', nombre: 'Inmoralismo', k: '#047857', tx: '#065F46', pa: '#D1FAE5', quien: 'Kieran, 2003; Eaton, 2012',
      info: '<p><b>Inmoralismo.</b> Un defecto moral puede sumar valor estético. Para Kieran, porque nos deja comprender desde dentro una perspectiva ajena; para Eaton, porque la obra logra que sintamos simpatía por quien a la vez reprobamos.</p>' }
  ];
  var LAB = { a: true, b: true, c: false, sel: 'mor' };
  function veredicto(p) {
    var a = LAB.a, b = LAB.b, c = LAB.c;
    if (p.id === 'autr') return { f: 0, txt: 'No cabe juzgarla moralmente: solo cuenta cómo está hecha.' };
    if (!a) return { f: 0, txt: 'La obra no pide aprobar nada reprobable: no hay defecto moral que pese.' };
    if (p.id === 'autm') return { f: 0, txt: 'Es moralmente reprobable, pero su valor estético no cambia.' };
    if (p.id === 'mor') return b ? { f: -1, txt: 'El defecto impide la respuesta que la obra busca: es también un defecto estético.' }
      : { f: 0, txt: 'Hay defecto moral, pero no impidió la respuesta que la obra busca: aquí no resta.' };
    if (p.id === 'eti') return { f: -1, txt: 'La actitud reprobable pesa en contra, pro tanto: otras virtudes pueden compensarla.' };
    return c ? { f: 1, txt: 'El defecto moral suma: da comprensión o una ambivalencia lograda.' }
      : { f: 0, txt: 'Para el inmoralismo un defecto puede sumar, no siempre: aquí no aporta nada.' };
  }
  var ALTO = { '-1': 0.3, '0': 0.6, '1': 0.85 };
  var SIG = { '-1': 'resta', '0': 'no cambia', '1': 'suma' };
  var FL = { '-1': '↓', '0': '=', '1': '↑' };
  function caso() {
    return !LAB.a ? 'La obra no pide aprobar la crueldad'
      : 'Pide admirar la crueldad' + (LAB.b ? ' · el público no logra la respuesta' : '') + (LAB.c ? ' · aporta comprensión' : '');
  }
  function selP() { return POS.filter(function (p) { return p.id === LAB.sel; })[0] || POS[2]; }
  function svgBal(api) {
    var m = !!(api && api.movil), W = m ? 400 : 720, s = '', S = selP(), V = veredicto(S);
    s += T(W / 2, 30, 'La balanza de la crítica', { s: 18, c: '#334155' });
    parte(caso(), m ? 44 : 80).forEach(function (l, j) { s += T(W / 2, 54 + j * 20, l, { s: m ? 14 : 15, w: 700, c: '#4338CA' }); });
    var y0 = m ? 96 : 84, yFin;
    if (!m) {
      var cw = 132, gx = 5.5, yT = y0 + 64, hB = 150, yBase = yT + hB;
      POS.forEach(function (p, i) {
        var v = veredicto(p), x = 18 + i * (cw + gx), sel = p === S, h = hB * ALTO[v.f];
        s += '<g data-id="' + p.id + '" style="cursor:pointer"><rect x="' + x + '" y="' + y0 + '" width="' + cw + '" height="' + (hB + 146) + '" rx="10" fill="#FFFFFF" stroke="' + p.k + '" stroke-width="' + (sel ? 3 : 1.2) + '"/>';
        parte(p.nombre, 13).forEach(function (l, j) { s += T(x + cw / 2, y0 + 24 + j * 19, l, { s: 14, w: 800, c: p.tx }); });
        s += '<rect x="' + (x + 30) + '" y="' + (yBase - h).toFixed(1) + '" width="' + (cw - 60) + '" height="' + h.toFixed(1) + '" rx="4" fill="' + p.pa + '" stroke="' + p.k + '" stroke-width="2"/>';
        s += '<line x1="' + (x + 18) + '" y1="' + (yBase - hB * 0.6) + '" x2="' + (x + cw - 18) + '" y2="' + (yBase - hB * 0.6) + '" stroke="#64748B" stroke-width="1.5" stroke-dasharray="4 4"/>';
        s += T(x + cw / 2, yBase + 34, FL[v.f] + ' ' + SIG[v.f], { s: 17, w: 800, c: v.f < 0 ? '#B91C1C' : v.f > 0 ? '#047857' : '#475569' });
        parte(p.quien, 17).forEach(function (l, j) { s += T(x + cw / 2, yBase + 58 + j * 16, l, { s: 12, w: 600, c: '#475569' }); });
        s += '</g>';
      });
      yFin = y0 + hB + 160;
    } else {
      var rh = 64, xb = 196, wb = 150;
      POS.forEach(function (p, i) {
        var v = veredicto(p), y = y0 + i * (rh + 6), sel = p === S, w = wb * ALTO[v.f];
        s += '<g data-id="' + p.id + '" style="cursor:pointer"><rect x="14" y="' + y + '" width="372" height="' + rh + '" rx="10" fill="#FFFFFF" stroke="' + p.k + '" stroke-width="' + (sel ? 3 : 1.2) + '"/>';
        parte(p.nombre, 13).forEach(function (l, j) { s += T(26, y + 24 + j * 18, l, { s: 14, w: 800, c: p.tx, a: 'start' }); });
        s += '<rect x="' + xb + '" y="' + (y + 14) + '" width="' + w.toFixed(1) + '" height="18" rx="4" fill="' + p.pa + '" stroke="' + p.k + '" stroke-width="2"/>';
        s += '<line x1="' + (xb + wb * 0.6) + '" y1="' + (y + 8) + '" x2="' + (xb + wb * 0.6) + '" y2="' + (y + 38) + '" stroke="#64748B" stroke-width="1.5" stroke-dasharray="4 4"/>';
        s += T(xb + wb / 2, y + 54, FL[v.f] + ' ' + SIG[v.f], { s: 14, w: 800, c: v.f < 0 ? '#B91C1C' : v.f > 0 ? '#047857' : '#475569' });
        s += '</g>';
      });
      yFin = y0 + 5 * (rh + 6) + 4;
    }
    s += T(W / 2, yFin + 4, 'Línea punteada: valor estético de la obra sin juicio moral', { s: 12, w: 600, c: '#475569' });
    var yV = yFin + 20, ls = parte(S.nombre + ': ' + V.txt, m ? 40 : 76), hV = 30 + ls.length * 22;
    s += '<rect x="20" y="' + yV + '" width="' + (W - 40) + '" height="' + hV + '" rx="10" fill="#FFFFFF" stroke="' + S.k + '" stroke-width="2.5"/>';
    ls.forEach(function (l, j) { s += T(W / 2, yV + 28 + j * 22, l, { s: m ? 14 : 15, w: 700, c: S.tx }); });
    var H = yV + hV + 14;
    var al = 'Cinco posturas juzgan la misma obra. Caso: ' + caso() + '. ' + POS.map(function (p) { return p.nombre + ': ' + SIG[veredicto(p).f]; }).join('; ') + '.';
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: cinco pedestales, uno por postura; su altura sube, baja o se queda según el veredicto */
  function escenaBal(esc, M, api) {
    var RGB = M.color.rgb, d = { ped: [], etq: [] };
    esc.agrega(M.caja(11, 0.04, 3.2, { color: '#F8FAFC', arista: '#CBD5E1', pos: [0, -0.02, 0], selec: false, capa: -2 }));
    POS.forEach(function (p, i) {
      var x = -4.4 + i * 2.2, h = 3 * ALTO[veredicto(p).f];
      var c = M.caja(1.3, 1, 1.3, { id: p.id, color: p.pa, arista: p.k, pos: [x, h / 2, 0], esc: [1, h, 1] });
      var e = M.etiqueta([x, h + 0.45, 0], '', { selec: false, etqColor: RGB(p.k), etqTexto: p.tx });
      esc.agrega(c); esc.agrega(e); d.ped.push(c); d.etq.push(e);
      esc.agrega(M.etiqueta([x, 0, 1.15], p.nombre.replace('Autonomismo ', 'Autonom. '), { selec: false, etqColor: RGB(p.k), etqTexto: p.tx }));
    });
    d.pon = function (anima) {
      POS.forEach(function (p, i) {
        var v = veredicto(p), h = 3 * ALTO[v.f], x = -4.4 + i * 2.2, c = d.ped[i];
        d.etq[i].texto = FL[v.f] + ' ' + SIG[v.f]; d.etq[i].pos = [x, h + 0.45, 0];
        if (anima && !RMQ && esc.anima) esc.anima(c, { pos: [x, h / 2, 0], esc: [1, h, 1] }, 350);
        else { c.pos = [x, h / 2, 0]; c.esc = [1, h, 1]; }
      });
    };
    d.pon(false);
    esc.datos = d;
  }
  function fijaB(anima) {
    var api = FIL.figs && FIL.figs.balanza; if (!api) return;
    if (api.redibuja2d) api.redibuja2d();
    if (api.esc && api.esc.datos) { api.esc.datos.pon(anima); api.esc.pide(); }
  }
  function selB(id, api) {
    if (POS.some(function (p) { return p.id === id; })) { LAB.sel = id; if (api && api.redibuja2d) api.redibuja2d(); }
  }
  function modoB(m, api) { if (m === '3d' && api.esc && api.esc.datos) api.esc.datos.pon(false); }
  function labBal(el) {
    var Q = [
      ['a', 'La obra pide admirar la crueldad de su protagonista (actitud reprobable).'],
      ['b', 'Por eso el público no logra sentir lo que la obra busca (Carroll).'],
      ['c', 'Esa perspectiva nos deja comprender algo desde dentro, o logra una ambivalencia (Kieran, Eaton).']
    ];
    el.innerHTML = '<div class="fil-pi"><p class="mb-2"><b>Caso:</b> una novela cuyo narrador nos pide admirar a un personaje cruel. Marca lo que vale para tu caso.</p>' +
      Q.map(function (q) { return '<div class="form-check"><input class="form-check-input" type="checkbox" id="bal-' + q[0] + '"' + (LAB[q[0]] ? ' checked' : '') + '><label class="form-check-label" for="bal-' + q[0] + '">' + q[1] + '</label></div>'; }).join('') +
      '<div class="fil-pi__fb" id="bal-fb" aria-live="polite"></div></div>';
    var cs = {}, fb = el.querySelector('#bal-fb');
    Q.forEach(function (q) { cs[q[0]] = el.querySelector('#bal-' + q[0]); });
    function pinta() {
      LAB.a = cs.a.checked; cs.b.disabled = cs.c.disabled = !LAB.a;
      LAB.b = LAB.a && cs.b.checked; LAB.c = LAB.a && cs.c.checked;
      var r = POS.map(function (p) { var v = veredicto(p); return '<b style="color:' + p.k + '">' + p.nombre + ':</b> ' + SIG[v.f]; });
      fb.innerHTML = r.join(' · ');
      fijaB(true);
    }
    Q.forEach(function (q) { cs[q[0]].addEventListener('change', pinta); });
    FIL.labs = FIL.labs || {};
    FIL.labs.balanza = { estado: LAB, posturas: POS, veredicto: veredicto, pon: function (o) { Object.keys(o).forEach(function (k) { cs[k].checked = !!o[k]; }); pinta(); } };
    pinta();
  }

  var CRIT = [
    { id: 'aut', nombre: 'Autonomismo', color: '#0369A1' },
    { id: 'mor', nombre: 'Moralismo moderado o eticismo', color: '#B91C1C' },
    { id: 'inm', nombre: 'Inmoralismo', color: '#047857' }
  ];

  FIL.pagina({
    area: 'FIL', color: '#4338CA',
    hero: { pregunta: '¿Puede una obra estar muy bien hecha y ser moralmente mala?', deco: ['πόλις', '⚖', 'ἦθος', '✦', '¿?', '∴', 'mural', '☼'] },
    secciones: [
      {
        id: 'pregunta', nav: '1. La pregunta', apr: 2, titulo: '¿El arte tiene que ser bueno además de bello?', color: '#4338CA',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: una obra que te incomodó', h: ['Piensa en una canción, serie, película o videojuego que disfrutaste, pero cuyo mensaje te pareció cruel, injusto o violento. Escribe en tu cuaderno qué era y qué te incomodó.', '¿La disfrutaste menos por eso? ¿O piensas que una cosa es que esté bien hecha y otra que su mensaje sea bueno? Guarda tu respuesta: la usarás en la sección 6.'] },
          { t: 'p', h: 'La temática 2.5 del programa es «Dimensiones morales y políticas del arte y la cultura». Pregunta qué relación hay entre el valor de una obra como arte y su valor moral, y qué papel tiene el arte en la vida pública. Se relaciona con los aprendizajes de la unidad:' },
          { t: 'cita', txt: '1. Valora sensiblemente lo natural, lo artístico y lo cultural, mediante el conocimiento de conceptos y problemas de la estética. 2. Elabora juicios estéticos a partir de la fundamentación de una postura crítica frente al ámbito sociocultural y artístico.', autor: 'Programa de Filosofía II (2024)', obra: 'Unidad 2. Introducción a la Estética', ref: 'aprendizajes', nota: 'Aprendizajes de la unidad 2; la temática 2.5 los comparte con las demás.' },
          { t: 'nota', k: 'dato', h: '<b>Lo que ya viste.</b> En la 2.3 estudiaste por qué, en el libro X de la <i>República</i>, el pintor está «tres veces alejado» de la verdad; en la 2.4, la norma del gusto de Hume. Aquí se leen otros pasajes de los mismos autores: los que hablan de moral.' },
          { t: 'h', h: 'Platón: vigilar a los poetas' },
          { t: 'p', h: 'Según la <i>Stanford Encyclopedia of Philosophy</i> (SEP), a Platón le preocupaba que, al sentir con lo que el arte representa, el público fortaleciera esas mismas emociones. Por eso, en el libro III de la <i>República</i>, Sócrates propone vigilar a quienes cuentan historias en la ciudad ideal.' },
          { t: 'cita', txt: 'Debemos asumir un control sobre los narradores de esta clase de relatos, como sobre los demás.', autor: 'Platón', obra: 'República', ref: 'libro III', nota: 'Traducción de esta página a partir de la versión inglesa (Pressbooks, Toronto Metropolitan University). Sócrates habla de los relatos sobre los dioses y los héroes.' },
          { t: 'p', h: 'Y si llegara a la ciudad un poeta capaz de imitarlo todo, Sócrates dice qué harían con él:' },
          { t: 'cita', txt: 'Y así, cuando lo hayamos ungido con mirra y le hayamos puesto en la cabeza una guirnalda de lana, lo enviaremos a otra ciudad.', autor: 'Platón', obra: 'República', ref: 'libro III', nota: 'Traducción de esta página. Lo honran, pero no lo dejan quedarse.' },
          { t: 'h', h: 'Hume: un defecto moral que desfigura el poema' },
          { t: 'p', h: 'Casi al final de «Of the Standard of Taste» (1757), Hume acepta que cambien las costumbres de una época a otra. Pero si una obra describe costumbres viciosas sin marcarlas con reproche, dice, eso «debe admitirse que desfigura el poema y es una verdadera deformidad». La SEP ve aquí un origen del moralismo de hoy.' },
          { t: 'cita', txt: 'No puedo, ni es correcto que pueda, entrar en tales sentimientos.', autor: 'David Hume', obra: 'Of the Standard of Taste', ref: '1757, párr. 32', nota: 'Traducción de esta página a partir del texto inglés de Hume Texts Online. Y añade: «nunca puedo disfrutar la composición».' }
        ]
      },
      {
        id: 'posturas', nav: '2. Posturas', apr: 2, titulo: 'Cinco respuestas: del «arte por el arte» al inmoralismo', color: '#B45309',
        bloques: [
          { t: 'p', h: 'La SEP y la <i>Internet Encyclopedia of Philosophy</i> (IEP) ordenan el debate actual según una pregunta: ¿un defecto moral de la obra (por ejemplo, que nos pida admirar la crueldad) cambia su valor estético? No se trata de la vida del artista, sino de las actitudes que la obra pide compartir.' },
          { t: 'cita', txt: 'No existe tal cosa como un libro moral o inmoral.', autor: 'Oscar Wilde', obra: 'El retrato de Dorian Gray', ref: 'prefacio, 1891', nota: 'Traducción de esta página. El prefacio salió en <i>The Fortnightly Review</i> y un mes después en la edición en libro (abril de 1891), en respuesta a las críticas a la versión de 1890. Ahí mismo: «el vicio y la virtud son para el artista materiales de un arte».' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '🎨', tit: 'Autonomismo radical', tag: 'Wilde; Bell, 1914', color: '#475569', h: 'Juzgar moralmente una obra es inapropiado o incoherente: solo importan sus cualidades estéticas.' },
            { ico: '🧱', tit: 'Autonomismo moderado', tag: 'Anderson y Dean, 1998', color: '#0369A1', h: 'Se puede juzgar moralmente una obra, pero eso nunca cambia su valor estético.' },
            { ico: '🎯', tit: 'Moralismo moderado', tag: 'Carroll, 1996', color: '#B45309', h: 'A veces un defecto moral es estético: cuando impide la respuesta que la obra busca.' },
            { ico: '⚖', tit: 'Eticismo', tag: 'Gaut, 1998', color: '#B91C1C', h: 'Una actitud moral reprobable siempre pesa en contra, <i>pro tanto</i>.' },
            { ico: '🔍', tit: 'Inmoralismo', tag: 'Kieran, 2003; Eaton, 2012', color: '#047857', h: 'Un defecto moral puede sumar valor: comprensión de otra perspectiva o una ambivalencia lograda.' }
          ] },
          { t: 'h', h: 'Carroll: la respuesta que la obra no logra' },
          { t: 'p', h: 'Noël Carroll publicó «Moderate Moralism» en el <i>British Journal of Aesthetics</i> (vol. 36, núm. 3, 1996). Una obra pide al público ciertas respuestas: compasión, miedo, admiración. Si la perspectiva moral que propone es defectuosa, el público no puede darlas. Su ejemplo, según la SEP: una tragedia cuyo héroe sea el Hitler histórico fracasa «en sus propios términos».' },
          { t: 'cita', txt: 'No lograr esa respuesta es, entonces, un defecto estético de una obra de arte.', autor: 'Noël Carroll', obra: 'texto de 2000', ref: 'p. 377, citado en la SEP', nota: 'Traducción de esta página. En inglés, «uptake»: que el público acoja la respuesta que la obra le pide.' },
          { t: 'h', h: 'Gaut: las respuestas que no merecemos dar' },
          { t: 'p', h: 'Berys Gaut defendió el eticismo en «The Ethical Criticism of Art», dentro del libro <i>Aesthetics and Ethics</i> editado por Jerrold Levinson (Cambridge, 1998). Su argumento principal, según la SEP, es el de la respuesta merecida: prescribir respuestas inmerecidas es un defecto estético, y pedir respuestas inmorales es una forma de pedirlas inmerecidas.' },
          { t: 'nota', k: 'ojo', h: '<b><i>Pro tanto</i> no quiere decir «del todo».</b> Para Gaut, el defecto moral pesa en contra en la medida en que existe, pero una obra con ese defecto puede ser, en conjunto, muy buena por otras razones.' },
          { t: 'h', h: 'El inmoralismo: cuando lo malo enseña' },
          { t: 'p', h: 'Según la SEP, Matthew Kieran parte de que una obra que aumenta nuestro conocimiento es estéticamente buena, y sostiene que una obra inmoral puede darnos a conocer desde dentro perspectivas opuestas a las nuestras. A. W. Eaton (2012) habla de obras de «héroe rudo»: piden reprobar a un personaje y, a la vez, sentir simpatía o admiración por él; lograr esa ambivalencia es un mérito artístico.' }
        ]
      },
      {
        id: 'politica', nav: '3. Arte y política', apr: 1, titulo: 'Del arte que educa al arte como propaganda', color: '#0F766E',
        bloques: [
          { t: 'p', h: 'La otra dimensión de la temática es la política: qué hace el arte en la vida común. Dos autores alemanes lo pensaron con 140 años de distancia y con respuestas muy distintas.' },
          { t: 'cita', txt: 'Es por la belleza por donde se llega a la libertad.', autor: 'Friedrich Schiller', obra: 'Cartas sobre la educación estética del hombre', ref: '1795, carta II', nota: 'Traducción de esta página a partir de la versión inglesa del Project Gutenberg. Schiller dice que, para resolver el problema político, hay que pasar por la estética; llama a la construcción de una verdadera libertad política «la más perfecta de las obras de arte».' },
          { t: 'p', h: 'En el epílogo de «La obra de arte en la época de su reproductibilidad técnica» (escrito en 1935), Walter Benjamin describe lo contrario: un régimen que convierte la política en espectáculo. Según la Wikipedia en inglés, para Benjamin el fascismo ofrece a las masas un espectáculo donde expresarse sin que obtengan sus derechos ni cambien las relaciones de propiedad; lo relaciona con los futuristas italianos y el régimen de Mussolini.' },
          { t: 'cita', txt: 'El resultado lógico del fascismo es la introducción de la estética en la vida política.', autor: 'Walter Benjamin', obra: 'La obra de arte en la época de su reproductibilidad técnica', ref: 'epílogo, citado en la Wikipedia en inglés', nota: 'Traducción de esta página. La frase siguiente: «El comunismo le responde politizando el arte». En la 2.1 viste el aura; aquí se lee el final del mismo ensayo.' },
          { t: 'tabla', cab: ['', 'Estetización de la política', 'Politización del arte'], filas: [
            ['Qué es', 'La política se vuelve espectáculo para las masas', 'El arte se reconoce como fuerza social y política'],
            ['Quién, según Benjamin', 'El fascismo', 'El comunismo, como respuesta'],
            ['Qué se pregunta hoy', '¿Un desfile, un video o una campaña nos emocionan en lugar de darnos razones?', '¿Un mural, una canción o un cartel nos ayudan a pensar en lo común?']
          ], pie: 'Según la Wikipedia en inglés, el historiador Emilio Gentile sostiene que las dos ideas no se excluyen y se mezclan mucho.' }
        ]
      },
      {
        id: 'mexico', nav: '4. México', apr: 1, titulo: 'El muralismo: arte público, arte político', color: '#B91C1C',
        bloques: [
          { t: 'p', h: 'En México la pregunta tuvo una respuesta pintada en los muros. Según la <i>Gaceta UNAM</i> (Roberto Gutiérrez Alcalá, 2022), el 9 de diciembre de 1923 el Sindicato de Obreros Técnicos, Pintores y Escultores emitió un manifiesto que redactó David Alfaro Siqueiros, su secretario general. Lo firmaron, entre otros, Diego Rivera, José Clemente Orozco, Xavier Guerrero, Fermín Revueltas y Carlos Mérida.' },
          { t: 'cita', txt: 'Socializar las manifestaciones artísticas.', autor: 'Sindicato de Obreros Técnicos, Pintores y Escultores', obra: 'Manifiesto', ref: '9 de diciembre de 1923; publicado en <i>El Machete</i>, núm. 7, segunda quincena de junio de 1924', nota: 'Según la <i>Gaceta UNAM</i>, el manifiesto rechaza la pintura de caballete por aristocrática y prefiere el arte monumental, de utilidad pública, al servicio de la educación y de las luchas del pueblo.' },
          { t: 'linea', items: [
            { a: '1795', tit: 'Schiller', color: '#0F766E', h: 'La belleza como camino a la libertad política.', tag: 'Carta II' },
            { a: '1891', tit: 'Wilde', color: '#475569', h: 'Prefacio de <i>Dorian Gray</i>: no hay libros morales o inmorales.', tag: 'Arte por el arte' },
            { a: '1923', tit: 'Manifiesto del Sindicato', color: '#B91C1C', h: 'Socializar el arte; arte monumental contra pintura de caballete.', tag: 'México' },
            { a: '1933-1934', tit: 'Rivera en Nueva York', color: '#B45309', h: 'Cubren y luego destruyen su mural del Rockefeller Center.', tag: 'Censura' },
            { a: '1935', tit: 'Benjamin', color: '#0F766E', h: 'Estetización de la política y politización del arte.', tag: 'Epílogo' },
            { a: '1996-1998', tit: 'Carroll y Gaut', color: '#B91C1C', h: 'Moralismo moderado y eticismo.', tag: 'Debate actual' }
          ] },
          { t: 'h', h: 'Un mural que no se quiso ver' },
          { t: 'p', h: 'Según la Wikipedia en inglés, en 1933 Diego Rivera pintaba <i>El hombre en la encrucijada</i> en el vestíbulo del edificio RCA del Rockefeller Center, en Nueva York. Un periódico lo atacó como propaganda anticapitalista y el mural incluyó un retrato de Lenin. Nelson Rockefeller le pidió quitarlo; Rivera se negó y ofreció añadir figuras como Abraham Lincoln.' },
          { t: 'p', h: 'El 10 de mayo de 1933 se detuvo el trabajo y el mural, sin terminar, se cubrió con una tela; en febrero de 1934 lo arrancaron de la pared. Rivera lo volvió a pintar en México, a menor escala, a partir de fotografías: <i>El hombre controlador del universo</i>, que hoy está en el Palacio de Bellas Artes.' },
          { t: 'h', h: 'La cultura como derecho' },
          { t: 'p', h: 'Desde 2009, el artículo 4 de la Constitución mexicana incluye un párrafo sobre la cultura. Dice que el Estado promoverá su difusión y desarrollo «atendiendo a la diversidad cultural en todas sus manifestaciones y expresiones con pleno respeto a la libertad creativa».' },
          { t: 'cita', txt: 'Toda persona tiene derecho al acceso a la cultura y al disfrute de los bienes y servicios que presta el Estado en la materia.', autor: 'Constitución Política de los Estados Unidos Mexicanos', obra: 'Artículo 4', ref: 'párrafo añadido el 30 de abril de 2009 (DOF)', nota: 'Comparado con Platón: aquí el Estado no vigila a los poetas, sino que se obliga a dar acceso a la cultura y a respetar la libertad creativa.' }
        ]
      },
      {
        id: 'figura', nav: '5. Figura y laboratorio', apr: 2, titulo: 'Una obra, cinco juicios', color: '#4338CA',
        bloques: [
          { t: 'p', h: 'Marca en el laboratorio cómo es la obra y mira qué dice cada postura. Elige una columna para leer su argumento. Con el interruptor <b>2D | 3D</b> cambias a cinco pedestales que suben o bajan. Las alturas solo muestran si el valor estético <b>resta, no cambia o suma</b>; no son medidas de los autores.' },
          { t: 'fig', cfg: { id: 'balanza', titulo: 'La balanza de la crítica', desc: 'Una novela cuyo narrador pide admirar a un personaje cruel, juzgada por cinco posturas: autonomismo radical y moderado, moralismo moderado, eticismo e inmoralismo.',
            items: POS.map(function (p) { return { id: p.id, nombre: p.nombre, color: p.k, info: p.info }; }),
            svg: svgBal, escena: escenaBal, alSeleccionar: selB, alCambiarModo: modoB, inicial: 'mor',
            ayuda: 'Elige una postura o cambia el caso en el laboratorio.',
            vista: { yaw: 0.2, pitch: 0.45, dist: 11.5, objetivo: [0, 1.2, 0], distMovil: 13.5, pitchMovil: 0.5, objetivoMovil: [0, 1.2, 0], autoGiro: 0, aspecto: 0.5, aspectoTableta: 0.6, aspectoMovil: 0.9 },
            pie: 'Posturas según N.-H. Stear, «Art and Ethical Value» (SEP), y E. Peek, «Ethical Criticism of Art» (IEP). La obra del caso es imaginaria.' } },
          { t: 'lab', tit: 'Laboratorio: cambia el caso', h: 'Marca o desmarca cada casilla. Las dos últimas solo cuentan si la obra pide aprobar algo reprobable.', init: labBal },
          { t: 'clasifica', tit: 'Laboratorio: ¿qué postura habla?', h: 'Clasifica cada frase según la postura que expresa.', cats: CRIT, items: [
            { txt: '«No existe tal cosa como un libro moral o inmoral».', cat: 'aut', por: 'Wilde, prefacio de 1891: autonomismo radical.' },
            { txt: '«Es moralmente reprobable, pero eso no cambia lo bien escrita que está».', cat: 'aut', por: 'Autonomismo moderado: se juzga moralmente, sin tocar el valor estético.' },
            { txt: '«No pude sentir compasión por ese héroe: la tragedia fracasa como tragedia».', cat: 'mor', por: 'Moralismo moderado: el defecto impide la respuesta que la obra pide (Carroll).' },
            { txt: '«Su actitud racista pesa en contra, aunque la música sea extraordinaria».', cat: 'mor', por: 'Eticismo: el defecto cuenta en contra pro tanto (Gaut).' },
            { txt: '«Odio al protagonista y aun así lo admiro: eso es lo que hace grande a la serie».', cat: 'inm', por: 'Inmoralismo robusto: la ambivalencia lograda es un mérito (Eaton).' },
            { txt: '«Gracias a esa novela entendí desde dentro cómo piensa alguien cruel».', cat: 'inm', por: 'Inmoralismo cognitivo: la perspectiva inmoral da comprensión (Kieran).' }
          ] }
        ]
      },
      {
        id: 'postura', nav: '6. Tu postura', apr: 2, titulo: 'Fundamenta tu postura crítica', color: '#7C3AED',
        bloques: [
          { t: 'p', h: 'El segundo aprendizaje pide una postura crítica frente al ámbito sociocultural y artístico. Usa la obra que recordaste al inicio y sigue estos pasos.' },
          { t: 'acordeon', items: [
            { tit: '1. Separa la obra de su tema', h: 'Representar algo malo no es lo mismo que pedir que lo aprobemos. ¿La obra muestra la crueldad o nos pide admirarla?' },
            { tit: '2. Elige una postura y di por qué', h: '¿Eres autonomista, moralista moderado, eticista o inmoralista? Usa la columna correspondiente de la figura y su autor.' },
            { tit: '3. Mira la dimensión política', h: '¿La obra nos da razones o solo nos emociona para que apoyemos algo (Benjamin)? ¿Quién decide si se muestra (Platón, el caso del mural de Rivera, el artículo 4)?' },
            { tit: '4. Escribe tu juicio', h: '«Juzgo que … porque …». Incluye una objeción de otra postura y respóndela.' }
          ] },
          { t: 'intenta', tit: 'Actividad final: debate en equipos', h: ['En equipos de cuatro, cada integrante defiende una postura distinta (autonomismo, moralismo moderado, eticismo, inmoralismo) sobre la misma obra.', 'Al final, el equipo escribe en media cuartilla qué argumento le pareció más fuerte y por qué, con al menos dos autores de esta página.'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Carroll', q: 'Según el moralismo moderado de Carroll, ¿cuándo un defecto moral es también estético?', ops: ['Cuando impide que el público dé la respuesta que la obra le pide', 'Siempre, en cualquier obra', 'Nunca: lo moral y lo estético no se tocan', 'Cuando el artista se portó mal en su vida'], ok: 0,
          porOps: ['Exacto: lo llama no lograr la respuesta («uptake»).', 'Eso se acerca al eticismo de Gaut, que dice «siempre, pro tanto».', 'Ese es el autonomismo moderado.', 'El debate de esta página trata de las actitudes de la obra, no de la vida del artista.'],
          pasos: [['Ejemplo de Carroll:', 'una tragedia cuyo héroe es el Hitler histórico fracasa en sus propios términos.']] },
        { t: 'opcion', tema: 'Benjamin', q: 'Según Benjamin, ¿qué responde el comunismo a la estetización de la política?', ops: ['La politización del arte', 'El arte por el arte', 'La expulsión de los poetas', 'La educación estética del hombre'], ok: 0,
          porOps: ['Exacto: «El comunismo le responde politizando el arte».', 'Esa es la idea de Wilde.', 'Eso lo propone Sócrates en la República.', 'Es el título de las cartas de Schiller (1795).'],
          pasos: [['Epílogo:', 'el fascismo introduce la estética en la vida política; el comunismo politiza el arte.']] },
        { t: 'vf', tema: 'Fuentes', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'En la República, Sócrates propone ungir con mirra al poeta que lo imita todo y enviarlo a otra ciudad.', v: true, por: 'Libro III.' },
          { txt: 'Hume pensaba que las costumbres viciosas descritas sin reproche no afectan al poema.', v: false, por: 'Dice que lo desfiguran y son una verdadera deformidad (párr. 32).' },
          { txt: 'El manifiesto del Sindicato de 1923 defendía la pintura de caballete.', v: false, por: 'La rechazaba por aristocrática y prefería el arte monumental.' },
          { txt: 'Para Gaut, una obra con un defecto moral puede ser buena en conjunto.', v: true, por: 'El defecto pesa pro tanto: puede compensarse.' }
        ], pasos: [['Recuerda:', 'mirra y lana (libro III); «real deformity» (Hume); socializar el arte (1923); pro tanto (Gaut).']] },
        { t: 'relaciona', tema: 'Autores', q: 'Relaciona cada autor con su idea.', pares: [['Wilde', 'No hay libros morales o inmorales'], ['Carroll', 'Moralismo moderado'], ['Gaut', 'Argumento de la respuesta merecida'], ['Eaton', 'Obras de héroe rudo'], ['Schiller', 'Por la belleza se llega a la libertad']],
          pasos: [['Pista:', 'prefacio de 1891; BJA 1996; Levinson (ed.), 1998; 2012; carta II de 1795.']] },
        { t: 'ordena', tema: 'Historia', q: 'Ordena del 1 al 5, del más antiguo al más reciente.', mostrar: ['Manifiesto del Sindicato de Obreros Técnicos, Pintores y Escultores', 'Carroll, «Moderate Moralism»', 'Schiller, carta II', 'Benjamin, epílogo del ensayo sobre la obra de arte', 'Wilde, prefacio de <i>Dorian Gray</i>'], orden: [3, 5, 1, 4, 2],
          pasos: [['Fechas:', 'Schiller, 1795 → Wilde, 1891 → Manifiesto, 1923 → Benjamin, 1935 → Carroll, 1996.']] },
        { t: 'completa', tema: 'Citas', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Platón: al poeta que lo imita todo le ponen una guirnalda de ______ y lo envían a otra ciudad.', r: ['lana'] },
          { l: 'El manifiesto de 1923 pide ______ las manifestaciones artísticas.', r: ['socializar'] },
          { l: 'Benjamin: el fascismo introduce la estética en la vida ______.', r: ['politica', 'política'] }
        ], pasos: [['Platón:', '<i>República</i>, libro III.'], ['Manifiesto:', 'según la <i>Gaceta UNAM</i>.'], ['Benjamin:', 'epílogo.']] },
        { t: 'abierta', tema: 'Postura', q: '¿Se debería retirar de un museo una obra cuyo mensaje te parece moralmente reprobable? Responde con una postura de esta página y con el caso de Rivera o con el artículo 4.', criterios: ['Tomé una postura clara.', 'Distinguí entre juzgar la obra y prohibirla.', 'Usé al menos una postura (autonomismo, moralismo, eticismo o inmoralismo) con su autor.', 'Usé el caso de Rivera o el artículo 4.'],
          por: 'Respuesta modelo: «No, aunque sí se puede criticar. Como eticista, diría con Gaut que su actitud reprobable pesa en contra de su valor, pro tanto; pero juzgarla no es lo mismo que esconderla. El mural de Rivera fue cubierto y destruido porque a sus dueños no les gustó su mensaje, y hoy lo valoramos en Bellas Artes. El artículo 4 pide respetar la libertad creativa y dar acceso a la cultura: es mejor mostrar la obra con información para discutirla.»' }
      ]
    },
    glosario: [
      ['Autonomismo radical', 'Postura según la cual juzgar moralmente una obra es inapropiado o incoherente; solo cuentan sus cualidades estéticas.', 'Stear, «Art and Ethical Value», SEP'],
      ['Autonomismo moderado', 'Una obra puede juzgarse moralmente, pero sus méritos o defectos morales nunca cambian su valor estético.', 'Anderson y Dean (1998); Peek, IEP'],
      ['Moralismo moderado', 'A veces un defecto moral es también estético: cuando impide la respuesta que la obra pide al público.', 'Carroll (1996)'],
      ['Eticismo', 'Las actitudes morales reprobables de una obra siempre cuentan como defectos estéticos, pro tanto.', 'Gaut (1998)'],
      ['Pro tanto', 'Que pesa en la medida en que existe, pero puede ser compensado por otras razones.', 'Gaut, según la SEP'],
      ['Respuesta merecida', 'Argumento de Gaut: prescribir respuestas inmerecidas, como las inmorales, es un defecto estético.', 'Gaut, según la SEP'],
      ['Inmoralismo cognitivo', 'Un defecto moral puede sumar valor si da comprensión de una perspectiva ajena.', 'Kieran (2003), según la SEP'],
      ['Inmoralismo robusto', 'Una obra puede ser estéticamente buena por lograr que sintamos simpatía por lo que reprobamos (héroe rudo).', 'Eaton (2012), según la SEP'],
      ['Arte por el arte', 'Idea de que el arte vale por sí mismo y no por su utilidad moral; Wilde es su ejemplo clásico.', 'Wilde (1891); SEP'],
      ['Estetización de la política', 'Para Benjamin, la política convertida en espectáculo para las masas, que atribuye al fascismo.', 'Benjamin (1935), Wikipedia'],
      ['Politización del arte', 'Reconocer el arte como fuerza social y política; Benjamin la presenta como respuesta del comunismo.', 'Benjamin (1935), Wikipedia'],
      ['Derecho a la cultura', 'Derecho de toda persona al acceso a la cultura, con respeto a la diversidad cultural y a la libertad creativa.', 'Constitución mexicana, art. 4 (2009)']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (2024). <a href="https://www.cch.unam.mx/sites/default/files/programas2024/Filosofia_I_y_II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio 2024. Área Histórico-Social. Filosofía I-II</i></a> (Filosofía II, unidad 2: aprendizajes y temática).',
      'Stear, N.-H. <a href="https://plato.stanford.edu/entries/art-ethical-value/" target="_blank" rel="noopener">«Art and Ethical Value»</a>. <i>Stanford Encyclopedia of Philosophy</i>. Peek, E. <a href="https://iep.utm.edu/ethical-criticism-of-art/" target="_blank" rel="noopener">«Ethical Criticism of Art»</a>. <i>Internet Encyclopedia of Philosophy</i>.',
      'Carroll, N. (1996). «Moderate Moralism». <i>British Journal of Aesthetics</i>, 36(3). Gaut, B. (1998). «The Ethical Criticism of Art». En J. Levinson (ed.), <i>Aesthetics and Ethics</i>. Cambridge University Press. Anderson, J. C. y Dean, J. T. (1998). «Moderate Autonomism». <i>British Journal of Aesthetics</i>, 38(2). Citados en la IEP.',
      'Platón. <i>República</i>, libro III. <a href="https://pressbooks.library.torontomu.ca/republic/chapter/book-3/" target="_blank" rel="noopener">Versión inglesa en Pressbooks, Toronto Metropolitan University</a>.',
      'Hume, D. (1757). <a href="https://davidhume.org/texts/empl1/st" target="_blank" rel="noopener">«Of the Standard of Taste»</a>, párr. 32. Hume Texts Online.',
      'Wilde, O. (1891). <a href="https://pressbooks.library.torontomu.ca/thepictureofdoriangray/chapter/preface/" target="_blank" rel="noopener">Prefacio de <i>The Picture of Dorian Gray</i></a>. Pressbooks. Fechas: Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/The_Picture_of_Dorian_Gray" target="_blank" rel="noopener">«The Picture of Dorian Gray»</a>.',
      'Schiller, F. (1795). <i>Letters upon the Aesthetical Education of Man</i>, carta II. En <a href="https://gutenberg.org/files/6798/6798-h/6798-h.htm" target="_blank" rel="noopener"><i>Aesthetical Essays</i>, Project Gutenberg</a>.',
      'Benjamin, W. (1935). Epílogo de «La obra de arte en la época de su reproductibilidad técnica», citado en la Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Aestheticization_of_politics" target="_blank" rel="noopener">«Aestheticization of politics»</a>.',
      'Gutiérrez Alcalá, R. (22 de agosto de 2022). <a href="https://www.gaceta.unam.mx/aquel-apoyo-de-pintores-y-escultores-en-1923/" target="_blank" rel="noopener">«Aquel apoyo de pintores y escultores, en 1923…»</a>. <i>Gaceta UNAM</i>. Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Man_at_the_Crossroads" target="_blank" rel="noopener">«Man at the Crossroads»</a>.',
      '<i>Constitución Política de los Estados Unidos Mexicanos</i>, artículo 4. <a href="https://www.gob.mx/cms/uploads/attachment/file/318423/CPEUM_extracto_Articulo_4o.pdf" target="_blank" rel="noopener">Extracto en gob.mx</a>.'
    ]
  });
})();
