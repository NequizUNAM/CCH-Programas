/* FIL2-U1-T01 · 1.1 Introducción a la ética: problemas éticos y morales (verificación 122)
   HERO: Heráclito · Sócrates · Confucio · Aristóteles · Cicerón · tlamatinime · Sartre · Sánchez Vázquez
   Fuentes comprobadas (sin inventar): programa 2024 de Filosofía II (presentación, propósito, aprendizajes, temática,
   estrategia sugerida y bibliografía de la unidad 1); Aristóteles, Ética nicomáquea II 1 (trad. inglesa de W. D. Ross,
   The Internet Classics Archive, MIT); Cicerón, De fato 1 (texto latino, The Latin Library); Heráclito B119 en
   D. W. Graham, «Heraclitus», SEP (rev. 2023); Platón, República I 331c y Eutifrón 4e-5a y 10a (trad. de B. Jowett,
   Project Gutenberg 1497 y 1642); Confucio, Analectas XV 23 (trad. de J. Legge, Gutenberg 4094); J.-P. Sartre,
   El existencialismo es un humanismo (1945; trad. inglesa de P. Mairet, marxists.org); A. Sánchez Vázquez, Ética
   (1969), con las citas que reproduce la reseña de la Revista de la Universidad de México (julio de 1969); SEP:
   «Moral Dilemmas» (T. McConnell; rev. 2022) y «The Definition of Morality» (J. Gert y B. Gert; rev. 2025); IEP: «Applied
   Ethics» (J. Dittmer), «Metaethics» (K. M. DeLapp) y «Aztec Philosophy» (J. Maffie); Wikipedia en inglés («Ethics», «Golden Rule»)
   y en español («Ética», «Moral»). Los pisos de la reflexión ética son un esquema de esta página; el laboratorio de
   dilemas sigue la definición de McConnell y sus 24 combinaciones de respuestas se comprobaron con PHP.
   Conserva saltos de línea LF. */
(function () {
  'use strict';
  var T = FIL.svgTexto;
  var RMQ = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  /* ancho real de un texto: los renglones de los letreros se parten según lo que mide (mayúsculas o letras anchas incluidas) */
  var CTX = null, FAM = 'system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif';
  function mide(t, fs, w) {
    try { if (!CTX) CTX = document.createElement('canvas').getContext('2d'); CTX.font = (w || 700) + ' ' + fs + 'px ' + FAM; return CTX.measureText(t).width; }
    catch (e) { return String(t).length * fs * 0.62; }
  }
  function renglonesPx(t, maxW, fs, w) {
    var ws = [], ls = [], l = '';
    String(t).split(' ').forEach(function (p) {
      while (p && mide(p, fs, w) > maxW) { var k = p.length; while (k > 1 && mide(p.slice(0, k), fs, w) > maxW) k--; ws.push(p.slice(0, k)); p = p.slice(k); }
      if (p) ws.push(p);
    });
    ws.forEach(function (p) { var c = l ? l + ' ' + p : p; if (l && mide(c, fs, w) > maxW) { ls.push(l); l = p; } else l = c; });
    if (l) ls.push(l);
    return ls.length ? ls : [''];
  }
  function esc1(t) { return String(t).replace(/"/g, '&quot;'); }
  function sinEtq(t) { return String(t).replace(/<[^>]+>/g, ''); }
  var ROJO = '#C92A2A';

  /* ======================================================================
     Figura 1: los pisos de la reflexión ética. Las tres ramas (metaética, ética normativa y ética aplicada) vienen de
     la IEP y de Wikipedia; la planta baja es la moral vivida (Sánchez Vázquez). Apilarlas de lo concreto a lo abstracto
     es un esquema de esta página. El laboratorio sube cada pregunta a su piso (fichas en 2D y en 3D).
     ====================================================================== */
  var PISOS = [
    { id: 'vivida', nombre: 'Moral vivida', k: '#B45309', tx: '#92400E', pa: '#FEF3C7', c3: '#FBBF24', ej: 'Aquí y ahora, ¿qué debo hacer?', ejM: ['Aquí y ahora,', '¿qué debo hacer?'],
      pista: '¿Es una decisión concreta que alguien tiene que tomar en una situación?',
      info: '<p>La planta baja: las normas, costumbres y actos que una comunidad o una persona vive. Aquí aparecen los <b>problemas morales</b>: alguien tiene que decidir qué hacer.</p><p>Sánchez Vázquez distingue en la moral un plano <b>normativo</b> (las normas que dicen lo que debe ser) y uno <b>fáctico</b> (los actos que efectivamente se realizan).</p>' },
    { id: 'aplicada', nombre: 'Ética aplicada', k: '#0F766E', tx: '#115E59', pa: '#CCFBF1', c3: '#2DD4BF', ej: '¿Hay obligación moral de votar?', ejM: ['¿Hay obligación', 'moral de votar?'],
      pista: '¿Pregunta si una práctica o acción específica es permisible u obligatoria?',
      info: '<p>Examina si son moralmente permisibles acciones y prácticas específicas (IEP, «Applied Ethics»): por ejemplo, el aborto, el trato a los animales o las prácticas de negocios (Wikipedia, «Ethics»), o si hay obligación moral de votar (IEP).</p>' },
    { id: 'normativa', nombre: 'Ética normativa', k: '#1D4ED8', tx: '#1E40AF', pa: '#DBEAFE', c3: '#60A5FA', ej: '¿Qué hace correcta una acción?', ejM: ['¿Qué hace correcta', 'una acción?'],
      pista: '¿Busca un principio general que valga para cualquier acción o para toda la vida?',
      info: '<p>Construye con razones los principios morales y, en su nivel más alto, busca cuál es el principio fundamental de la moralidad (IEP). Pregunta cómo se debe vivir y cómo se debe actuar (Wikipedia, «Ethics»).</p>' },
    { id: 'meta', nombre: 'Metaética', k: '#6D28D9', tx: '#5B21B6', pa: '#EDE9FE', c3: '#A78BFA', ej: '¿Hay hechos morales objetivos?', ejM: ['¿Hay hechos', 'morales objetivos?'],
      pista: '¿Pregunta qué es la moral misma, si existe o qué significan sus palabras?',
      info: '<p>Se ocupa de qué es la moralidad misma y de si existe (IEP). Pregunta si hay hechos morales objetivos y cómo es posible el conocimiento moral (Wikipedia, «Ethics»), y qué significan los conceptos éticos (Wikipedia, «Ética»). La IEP la llama reflexión «de segundo orden».</p>' }
  ];
  var IDX = {}; PISOS.forEach(function (p, k) { IDX[p.id] = k; });
  var PREG = [
    { q: 'Alguien me confió un secreto, pero creo que esa persona está en peligro: ¿se lo cuento a un adulto de confianza?', piso: 'vivida', por: 'Es un problema moral: una persona tiene que decidir qué hacer en una situación concreta de su vida.' },
    { q: '¿Tiene la ciudadanía la obligación moral de votar en una democracia?', piso: 'aplicada', por: 'Pregunta si una práctica específica es obligatoria: es uno de los ejemplos de ética aplicada que da la IEP.' },
    { q: '¿Qué hace correcta una acción: sus consecuencias o el deber que cumple?', piso: 'normativa', por: 'Busca un principio general para juzgar cualquier acción: es ética normativa. Las teorías consecuencialistas y las deontológicas responden distinto (Wikipedia, «Ethics»).' },
    { q: '¿Existen hechos morales objetivos, o los valores dependen de cada cultura?', piso: 'meta', por: 'Pregunta qué es la moralidad misma y si existe con independencia de nosotros: es metaética.' },
    { q: 'Encontré una cartera con dinero y una identificación: ¿la devuelvo completa?', piso: 'vivida', por: 'Es una decisión concreta de la vida diaria: un problema moral.' },
    { q: '¿Es moralmente permisible la eutanasia?', piso: 'aplicada', por: 'Examina una práctica específica: es ética aplicada; en particular, bioética (Wikipedia, «Ética»).' },
    { q: '¿Cómo se debe vivir?', piso: 'normativa', por: 'Es una de las preguntas generales que, según Wikipedia («Ethics»), busca responder la ética normativa.' },
    { q: '¿Qué significa la palabra «bueno» cuando decimos que una acción es buena?', piso: 'meta', por: 'Pregunta por el significado de los conceptos éticos: es metaética (Wikipedia, «Ética»).' }
  ];
  /* ultima: la ficha más reciente (lleva la etiqueta en 3D); nueva: la que se anima al aparecer en 2D */
  var PI = { i: 0, hechos: {}, colocadas: [], ultima: null, nueva: null, intentos: {} };
  function svgPisos(api) {
    var m = !!(api && api.movil), W = m ? 400 : 720, FH = m ? 84 : 70, cx = m ? 200 : 380, ws = m ? [380, 336, 292, 248] : [620, 520, 420, 320];
    var yT = m ? 58 : 50, base = yT + 4 * FH, s = '';
    s += T(W / 2, 30, m ? 'De la práctica a lo más abstracto' : 'De la práctica a la reflexión más abstracta', { s: m ? 18 : 16, c: '#334155' });
    PISOS.forEach(function (p, k) {
      var w = ws[k], yt = base - (k + 1) * FH, x0 = cx - w / 2, x1 = cx + w / 2, tx = (x0 + 12 + x1 - 68) / 2;
      var g = '<g data-id="' + p.id + '"><rect x="' + x0 + '" y="' + yt + '" width="' + w + '" height="' + FH + '" rx="6" fill="' + p.pa + '" stroke="' + p.k + '" stroke-width="2.5"/>';
      if (m) { g += T(x0 + 14, yt + 28, p.nombre, { s: 18, c: p.tx, a: 'start' }); p.ejM.forEach(function (l, j) { g += T(x0 + 14, yt + 51 + j * 20, l, { s: 15, w: 600, c: '#334155', a: 'start' }); }); }
      else g += T(tx, yt + 29, p.nombre, { s: 17, c: p.tx }) + T(tx, yt + 52, p.ej, { s: 14, w: 600, c: '#334155' });
      PI.colocadas.filter(function (j) { return PREG[j].piso === p.id; }).forEach(function (j, i) {
        var fx = x1 - (m ? 24 : 22) - i * (m ? 32 : 30), fy = yt + FH / 2;
        g += '<g class="fil-pi__f' + (PI.nueva === j ? ' fil-pi__nueva' : '') + '" data-f="' + j + '"><circle cx="' + fx + '" cy="' + fy + '" r="' + (m ? 14 : 13) + '" fill="' + p.k + '" stroke="#FFFFFF" stroke-width="2"/>' + T(fx, fy + (m ? 5.5 : 5), String(j + 1), { s: m ? 16 : 14, c: '#FFFFFF' }) + '</g>';
      });
      s += g + '</g>';
    });
    var H;
    if (m) { s += T(W / 2, base + 28, 'Abajo: los problemas morales.', { s: 15, w: 600, c: '#475569' }) + T(W / 2, base + 50, 'Arriba: los problemas éticos.', { s: 15, w: 600, c: '#475569' }); H = base + 64; }
    else {
      var x0b = cx - ws[0] / 2, yEt = yT, yMo = base - FH;
      s += '<g fill="none" stroke="#64748B" stroke-width="2"><path d="M' + (x0b - 10) + ' ' + (yEt + 4) + ' H' + (x0b - 16) + ' V' + (yMo - 4) + ' H' + (x0b - 10) + '"/><path d="M' + (x0b - 10) + ' ' + (yMo + 4) + ' H' + (x0b - 16) + ' V' + (base - 4) + ' H' + (x0b - 10) + '"/></g>';
      s += T(x0b - 22, (yEt + yMo) / 2 + 5, 'Ética', { s: 15, c: '#334155', a: 'end' }) + T(x0b - 22, (yMo + base) / 2 + 5, 'Moral', { s: 15, c: '#334155', a: 'end' });
      s += T(W / 2, base + 26, 'Abajo, los problemas morales; arriba, los problemas éticos.', { s: 14, w: 600, c: '#475569' }); H = base + 40;
    }
    var al = 'Cuatro pisos, de lo concreto a lo abstracto: moral vivida, ética aplicada, ética normativa y metaética.' + (PI.colocadas.length ? ' Preguntas colocadas: ' + PI.colocadas.map(function (j) { return (j + 1) + ' en ' + PISOS[IDX[PREG[j].piso]].nombre.toLowerCase(); }).join('; ') + '.' : '');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: cuatro losas apiladas como un zigurat; las fichas de las preguntas se colocan en la franja visible de su piso */
  function escenaPisos(esc, M, api) {
    var m = !!(api && api.movil), RGB = M.color.rgb, d = {};
    /* en celular las losas son más altas (0.5) para que los rótulos de pisos vecinos no se encimen (encuadre calculado con PHP) */
    var WS = m ? [3.4, 2.75, 2.1, 1.45] : [5.2, 4.2, 3.2, 2.2], DS = m ? [2.3, 1.8, 1.3, 0.8] : [3.0, 2.45, 1.9, 1.35], HH = m ? 0.5 : 0.42, RF = m ? 0.1 : 0.13;
    d.WS = WS; d.DS = DS; d.HH = HH; d.RF = RF; d.m = m;
    esc.agrega(M.caja(WS[0] + (m ? 0.8 : 1.1), 0.04, DS[0] + (m ? 0.8 : 1.1), { color: '#F1F5F9', arista: '#CBD5E1', pos: [0, -0.02, 0], selec: false, capa: -2 }));
    d.losas = PISOS.map(function (p, k) { var l = M.caja(WS[k], HH, DS[k], { id: p.id, color: p.c3, arista: p.k, pos: [0, HH * (k + 0.5), 0] }); esc.agrega(l); return l; });
    /* rótulos a la derecha de cada losa; las fichas, del lado izquierdo */
    d.ladoEtq = PISOS.map(function () { return 1; });
    d.etqs = PISOS.map(function (p, k) {
      var pos = [WS[k] / 2 + 0.05, HH * (k + 0.5), DS[k] / 2 - 0.15];
      var e = M.etiqueta(pos, p.nombre, { id: p.id, etqColor: RGB(p.k), etqTexto: p.tx }); esc.agrega(e); return e;
    });
    d.fichas = PREG.map(function (q) { var f = M.esfera(RF, 8, 12, { id: q.piso, color: PISOS[IDX[q.piso]].k, visible: false }); esc.agrega(f); return f; });
    d.etqF = M.etiqueta([0, 0, 0], '', { id: 'meta', etqColor: RGB('#334155'), visible: false });
    esc.agrega(d.etqF);
    /* lugar de la ficha j: franja frontal visible de su piso (en el último piso, su cara de arriba), del lado contrario al rótulo */
    d.lugar = function (j) {
      var k = IDX[PREG[j].piso], i = PI.colocadas.filter(function (x) { return PREG[x].piso === PREG[j].piso; }).indexOf(j), sx = -d.ladoEtq[k];
      var x = sx * (WS[k] / 2 - (m ? 0.3 : 0.32) - i * (m ? 0.32 : 0.38)), z = k < 3 ? (DS[k] / 2 + DS[k + 1] / 2) / 2 : 0;
      return [x, HH * (k + 1) + RF, z];
    };
    d.fija = function (anima) {
      var ms = anima && !RMQ ? 520 : 0;
      d.fichas.forEach(function (f, j) {
        var on = PI.colocadas.indexOf(j) >= 0;
        if (!on) { f.visible = false; return; }
        var p = d.lugar(j);
        if (!f.visible) { f.visible = true; f.pos = [p[0], p[1] + (ms ? 1.2 : 0), p[2]]; f.esc = ms ? 0.4 : 1; }
        esc.anima(f, { pos: p, esc: 1 }, f.esc === 1 && Math.abs(f.pos[1] - p[1]) < 1e-9 ? 0 : ms);
      });
      if (PI.ultima != null && PI.colocadas.indexOf(PI.ultima) >= 0) {
        var q = d.lugar(PI.ultima); d.etqF.visible = true; d.etqF.texto = 'P' + (PI.ultima + 1); d.etqF.id = PREG[PI.ultima].piso;
        esc.anima(d.etqF, { pos: [q[0], q[1] + RF + 0.05, q[2]] }, 0);
      } else d.etqF.visible = false;
      esc._registra(); esc.pide();
    };
    d.fija(false);
    esc.datos = d;
  }
  function selFig(id, api) { if (api.esc) api.esc.pide(); }
  function labPisos(el) {
    el.innerHTML = '<div class="fil-pi"><p class="fil-pi__marc" aria-live="polite"></p><div class="fil-pi__q"><span class="fil-pi__n"></span><p class="fil-pi__txt"></p></div>' +
      '<div class="fil-pi__ops" role="group" aria-label="Elige el piso de la pregunta">' + PISOS.map(function (p) { return '<button type="button" class="fil-pi__op" data-p="' + p.id + '" style="--k:' + p.k + '">' + p.nombre + '</button>'; }).join('') + '</div>' +
      '<div class="fil-pi__fb" aria-live="polite"></div><div class="fil-pi__acc"><button type="button" class="btn-lab" data-a="sig" disabled>Siguiente pregunta</button><button type="button" class="btn-lab btn-lab--sec" data-a="reset">Reiniciar</button></div></div>';
    var marc = el.querySelector('.fil-pi__marc'), num = el.querySelector('.fil-pi__n'), txt = el.querySelector('.fil-pi__txt'), fb = el.querySelector('.fil-pi__fb'), sig = el.querySelector('[data-a="sig"]');
    function ok1() { return Object.keys(PI.hechos).filter(function (k) { return PI.hechos[k]; }).length; }
    function pinta() {
      var n = Object.keys(PI.hechos).length, fin = PI.colocadas.length === PREG.length;
      marc.innerHTML = fin ? '<b>Terminaste.</b> Aciertos al primer intento: <b class="fil-fr__res">' + ok1() + ' de ' + PREG.length + '</b>.' : 'Aciertos al primer intento: <b>' + ok1() + ' de ' + n + '</b> · preguntas en su piso: ' + PI.colocadas.length + ' de ' + PREG.length + '.';
      num.textContent = 'Pregunta ' + (PI.i + 1) + ' de ' + PREG.length;
      txt.textContent = PREG[PI.i].q;
      var hecha = PI.colocadas.indexOf(PI.i) >= 0;
      [].forEach.call(el.querySelectorAll('.fil-pi__op'), function (b) {
        var pid = b.getAttribute('data-p'), mal = (PI.intentos[PI.i] || []).indexOf(pid) >= 0;
        b.classList.toggle('bien', hecha && pid === PREG[PI.i].piso); b.classList.toggle('mal', !hecha && mal);
        b.setAttribute('aria-pressed', (hecha && pid === PREG[PI.i].piso) || (!hecha && mal) ? 'true' : 'false'); b.disabled = hecha;
      });
      sig.disabled = !hecha || fin; sig.textContent = fin ? 'Todas en su piso' : 'Siguiente pregunta';
    }
    function aplica() {
      var api = FIL.figs.pisos;
      if (api) { if (api.redibuja2d) api.redibuja2d(); if (api.esc && api.esc.datos) api.esc.datos.fija(true); }
      pinta();
    }
    function responde(pid) {
      var j = PI.i, P = PREG[j], p = PISOS[IDX[P.piso]];
      if (PI.colocadas.indexOf(j) >= 0) return;
      if (pid === P.piso) {
        if (!(j in PI.hechos)) PI.hechos[j] = true;
        PI.colocadas.push(j); PI.ultima = j; PI.nueva = j;
        fb.innerHTML = '<b class="fil-ok">✓ Correcto:</b> va en <b style="color:' + p.tx + '">' + p.nombre + '</b>. ' + P.por;
        if (FIL.figs.pisos && FIL.figs.pisos.selecciona) FIL.figs.pisos.selecciona(P.piso);
      } else {
        PI.hechos[j] = false; PI.nueva = null; (PI.intentos[j] = PI.intentos[j] || []).push(pid);
        fb.innerHTML = '<b class="fil-no">✗ Aún no:</b> no va en <b>' + PISOS[IDX[pid]].nombre + '</b>. Prueba con estas preguntas: ' + PISOS.map(function (x) { return '<span style="color:' + x.tx + '">' + x.pista + '</span> (' + x.nombre.toLowerCase() + ')'; }).join(' · ');
      }
      aplica();
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-p')) responde(b.getAttribute('data-p'));
      else if (b.getAttribute('data-a') === 'sig') {
        for (var t = 1; t <= PREG.length; t++) { var j = (PI.i + t) % PREG.length; if (PI.colocadas.indexOf(j) < 0) { PI.i = j; break; } }
        fb.innerHTML = ''; PI.nueva = null; pinta();
      } else if (b.getAttribute('data-a') === 'reset') { PI.i = 0; PI.hechos = {}; PI.colocadas = []; PI.ultima = null; PI.nueva = null; PI.intentos = {}; fb.innerHTML = ''; aplica(); }
    });
    FIL.labs = FIL.labs || {};
    FIL.labs.pisos = { estado: PI, preguntas: PREG, pisos: PISOS, responde: responde, aplica: aplica, pinta: pinta };
    pinta();
  }

  /* ======================================================================
     Figura 2: la encrucijada del dilema. Rasgos de un dilema moral según T. McConnell («Moral Dilemmas», SEP):
     (1) se exige hacer cada una de dos acciones; (2) se puede hacer cada una; (3) no se pueden hacer las dos; y,
     para que sea genuino, (4) ninguna exigencia prevalece sobre la otra (Sinnott-Armstrong, 1988).
     ====================================================================== */
  /* ③ en naranja oscuro (#AD3A0B): con #C2410C el contraste sobre el violeta del paso «fórmula» era 4.40 */
  var KA = '#1D4ED8', KB = '#B45309', KQ = ['#6D28D9', '#0F766E', '#AD3A0B', '#BE185D'];
  var CASOS = [
    { id: 'platon', n: 'Platón: las armas', a: 'Devolver las armas a su dueño, que las pide', b: 'Proteger a otros de un daño (el dueño ya no está en su sano juicio)', ca: 'Devolver las armas', cb: 'Proteger de un daño', cm: ['Devolver armas', 'Proteger'], r: [true, true, false, 'b'],
      nota: 'Sócrates (<i>República</i> I 331c): nadie diría que se deben devolver. Para McConnell, proteger a otros de un daño grave prevalece, y además las armas pueden devolverse después: hay conflicto, pero no dilema genuino.' },
    { id: 'sartre', n: 'Sartre: el alumno', a: 'Irse a Inglaterra para unirse a las Fuerzas Francesas Libres', b: 'Quedarse con su madre y ayudarla a vivir', ca: 'Irse a combatir', cb: 'Quedarse con su madre', cm: ['Irse a combatir', 'Quedarse'], r: [true, true, false, 'no'],
      nota: 'McConnell: no es obvio que una exigencia prevalezca. Unos dicen que la duda viene de no saber qué consecuencias tendrá cada acción; otros, que las dos obligaciones pesan lo mismo. Cambia la respuesta ④ para ver las dos lecturas.' },
    { id: 'antigona', n: 'Antígona', a: 'Enterrar a su hermano Polinices', b: 'Obedecer los decretos de Creonte, el gobernante', ca: 'Enterrar a Polinices', cb: 'Obedecer a Creonte', cm: ['Enterrar', 'Obedecer'], r: [true, true, false, 'no'],
      nota: 'En la tragedia de Sófocles, Antígona puede hacer cada cosa, pero no las dos (McConnell, SEP). La SEP no dice si alguna exigencia prevalece: decídelo tú en ④.' },
    { id: 'agamenon', n: 'Agamenón', a: 'Salvar a su hija', b: 'Conducir a las tropas griegas a Troya', ca: 'Salvar a su hija', cb: 'Llevar tropas a Troya', cm: ['Salvar a su hija', 'Ir a Troya'], r: [true, true, false, 'no'],
      nota: 'En la tragedia de Esquilo, Agamenón debe hacer cada cosa, pero no puede hacer las dos (McConnell, SEP). ¿Alguna prevalece? Decídelo tú en ④.' },
    { id: 'propio', n: 'Tu caso', a: '', b: '', ca: '', cb: '', cm: ['', ''], r: [null, null, null, null], nota: 'Escribe las dos acciones (sin nombres de personas reales) y responde las cuatro preguntas.' }
  ];
  var PREGD = [
    '¿Hay una exigencia moral de hacer A y otra de hacer B?',
    '¿Puede quien decide hacer cada acción por separado?',
    '¿Puede hacer las dos?',
    '¿Una de las dos exigencias prevalece sobre la otra?'
  ];
  var DI = { caso: 0, r: CASOS[0].r.slice(), a: CASOS[0].a, b: CASOS[0].b };
  /* veredicto según los rasgos de McConnell, en orden: si falla un rasgo, ya no hacen falta los siguientes */
  function veredicto(r) {
    if (r[0] == null) return { k: 'falta', q: 0 };
    if (r[0] === false) return { k: 'nomoral', q: 0 };
    if (r[1] == null) return { k: 'falta', q: 1 };
    if (r[1] === false) return { k: 'nopuede', q: 1 };
    if (r[2] == null) return { k: 'falta', q: 2 };
    if (r[2] === true) return { k: 'ambas', q: 2 };
    if (r[3] == null) return { k: 'falta', q: 3 };
    if (r[3] === 'a' || r[3] === 'b') return { k: 'prevalece', q: 3, gana: r[3] };
    return { k: 'genuino', q: 3 };
  }
  function nomCorto(x) { var cs = CASOS[DI.caso]; return x === 'a' ? (cs.id === 'propio' ? 'A' : '«' + cs.ca + '»') : (cs.id === 'propio' ? 'B' : '«' + cs.cb + '»'); }
  function textoVer(v) {
    return {
      falta: 'Responde las preguntas para ver el veredicto.',
      nomoral: 'No es un dilema moral: para serlo, las dos acciones tienen que ser exigencias morales.',
      nopuede: 'No es un dilema: el segundo rasgo pide que quien decide pueda hacer cada una de las acciones.',
      ambas: 'No hay conflicto: si se pueden hacer las dos, basta con hacerlas. Falta el tercer rasgo.',
      prevalece: 'Hay conflicto, pero no es un dilema genuino: prevalece ' + (v.gana ? (v.gana === 'a' ? 'la exigencia A' : 'la exigencia B') : '') + '.',
      genuino: 'Dilema moral genuino: haga lo que haga, dejará de hacer algo que debía hacer.'
    }[v.k];
  }
  function cortoVer(v, m) {
    return {
      falta: m ? 'Responde ① a ④' : 'Responde las preguntas',
      nomoral: m ? 'No es dilema (①)' : 'No es dilema moral (falla ①)',
      nopuede: m ? 'No es dilema (②)' : 'No es dilema (falla ②)',
      ambas: m ? 'Puede hacer las dos' : 'Sin conflicto: puede hacer las dos',
      prevalece: (m ? 'Prevalece ' : 'Conflicto: prevalece ') + (v.gana === 'a' ? 'A' : 'B'),
      genuino: 'Dilema genuino'
    }[v.k];
  }
  function txtA() { return DI.caso === 4 ? (DI.a || '(escribe la acción A)') : CASOS[DI.caso].a; }
  function txtB() { return DI.caso === 4 ? (DI.b || '(escribe la acción B)') : CASOS[DI.caso].b; }
  function svgCruce(api) {
    var m = !!(api && api.movil), W = m ? 400 : 720, cs = CASOS[DI.caso], v = veredicto(DI.r), s = '';
    /* letreros de A y de B: su alto depende del texto (en «Tu caso» puede ser más largo) */
    function letrero(id, x0, x1, y0, col, pa, tit, txt, n, fs) {
      var ls = renglonesPx(txt, x1 - x0 - 24, fs, 600), h = 30 + ls.length * (fs + 3), g = '<g data-id="' + id + '"><rect x="' + x0 + '" y="' + y0 + '" width="' + (x1 - x0) + '" height="' + h + '" rx="10" fill="' + pa + '" stroke="' + col + '" stroke-width="2.5"/>';
      g += T(x0 + 12, y0 + 21, tit, { s: fs + 1, c: col, a: 'start' });
      ls.forEach(function (l, i) { g += T(x0 + 12, y0 + 40 + i * (fs + 3), FIL.esc(l), { s: fs, w: 600, c: '#1E293B', a: 'start' }); });
      return [g + '</g>', y0 + h];
    }
    var fs = m ? 15 : 14, nl = m ? 19 : 34;
    var la = letrero('a', m ? 8 : 24, m ? 196 : 300, 44, KA, '#DBEAFE', 'Exigencia A', txtA(), nl, fs);
    var lb = letrero('b', m ? 204 : 420, m ? 392 : 696, 44, KB, '#FEF3C7', 'Exigencia B', txtB(), nl, fs);
    var yLet = Math.max(la[1], lb[1]), cx = W / 2;
    /* en PC el letrero «Las dos» va entre A y B; en celular, debajo de los dos */
    var myS = m ? Math.max(152, yLet + 8) : 120, mw = m ? 96 : 108;
    var eA = [m ? 102 : 162, la[1] + 6], eB = [m ? 298 : 558, lb[1] + 6], eM = [cx, myS + 31];
    var F = [cx, m ? eM[1] + 118 : Math.max(262, yLet + 110)], yIni = F[1] + (m ? 84 : 122);
    var N0 = '#CBD5E1', colA = N0, colB = N0, colM = N0;
    if (v.k === 'genuino') { colA = '#FCA5A5'; colB = '#FCA5A5'; }
    else if (v.k === 'prevalece') { if (v.gana === 'a') { colA = '#86EFAC'; colB = '#E2E8F0'; } else { colB = '#86EFAC'; colA = '#E2E8F0'; } }
    else if (v.k === 'ambas') colM = '#86EFAC';
    function camino(p, q, col, id, an, c) {
      return '<g data-c="' + c + '"' + (id ? ' data-id="' + id + '"' : '') + '><line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="' + col + '" stroke-width="' + an + '" stroke-linecap="round"/>' +
        '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="8 8"/></g>';
    }
    s += T(cx, 30, cs.n, { s: m ? 18 : 16, c: '#334155' });
    /* el tronco y el camino del medio no se seleccionan: la parte «Hacer las dos» es su letrero con la barrera */
    s += camino([cx, yIni], F, N0, null, m ? 30 : 32, 't') + camino(F, eM, colM, null, m ? 20 : 22, 'm') + camino(F, eA, colA, 'a', m ? 28 : 30, 'a') + camino(F, eB, colB, 'b', m ? 28 : 30, 'b');
    s += la[0] + lb[0];
    var tM = DI.r[2] === false ? 'Las dos: no' : (DI.r[2] === true ? 'Las dos: sí' : 'Las dos: ¿?');
    s += '<g data-id="ambas"><rect x="' + (cx - mw / 2) + '" y="' + myS + '" width="' + mw + '" height="28" rx="8" fill="#F1F5F9" stroke="#475569" stroke-width="2"/>' + T(cx, myS + 19, tM, { s: m ? 15 : 14, c: '#334155' });
    if (DI.r[2] === false) {
      var by = Math.round((F[1] + eM[1]) / 2), bw = m ? 46 : 64;
      s += '<rect x="' + (cx - bw / 2) + '" y="' + (by - 8) + '" width="' + bw + '" height="16" rx="3" fill="#DC2626"/>';
      for (var i = 0; i < 4; i++) s += '<rect x="' + (cx - bw / 2 + 6 + i * (bw - 12) / 4) + '" y="' + (by - 8) + '" width="' + ((bw - 12) / 8) + '" height="16" fill="#FFFFFF"/>';
    }
    s += '</g>';
    /* quien decide: en el tronco, o avanzando por el camino que corresponde */
    var t = v.k === 'prevalece' ? 0.55 : (v.k === 'ambas' ? 0.6 : 0), dst = v.k === 'prevalece' ? (v.gana === 'a' ? eA : eB) : eM;
    var px = F[0] + t * (dst[0] - F[0]), py = t ? F[1] + t * (dst[1] - F[1]) : F[1] + (m ? 30 : 34);
    s += '<g data-id="decide"><circle cx="' + px + '" cy="' + (py - 19) + '" r="8" fill="#0F766E"/><path d="M' + (px - 11) + ' ' + (py + 6) + ' Q' + px + ' ' + (py - 26) + ' ' + (px + 11) + ' ' + (py + 6) + ' Z" fill="#0F766E"/></g>';
    /* veredicto (resultado en rojo) */
    var fsV = m ? 16 : 15, vt = textoVer(v), vl = renglonesPx(vt, W - (m ? 16 : 40) - 28, fsV, 700), yV = yIni + (m ? 16 : 20), hV = 18 + vl.length * (fsV + 4), rojo = v.k !== 'falta';
    s += '<rect x="' + (m ? 8 : 20) + '" y="' + yV + '" width="' + (W - (m ? 16 : 40)) + '" height="' + hV + '" rx="10" fill="' + (rojo ? '#FDEAEA' : '#F1F5F9') + '" stroke="' + (rojo ? '#E03131' : '#94A3B8') + '" stroke-width="2"/>';
    vl.forEach(function (l, i) { s += T(cx, yV + 22 + i * (fsV + 4), l, { s: fsV, c: rojo ? ROJO : '#334155' }); });
    var H = yV + hV + 10;
    var al = 'Encrucijada del caso ' + sinEtq(cs.n) + '. Exigencia A: ' + txtA() + '. Exigencia B: ' + txtB() + '. ' + (DI.r[2] === false ? 'El camino de hacer las dos está cerrado. ' : '') + vt;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + FIL.esc(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: camino que se bifurca hacia dos letreros (A y B) y un camino del medio («las dos») con barrera */
  function escenaCruce(esc, M, api) {
    var m = !!(api && api.movil), RGB = M.color.rgb, d = {};
    /* en celular la escena se angosta (SX) para caber en 328 px sin salirse (encuadre calculado con PHP) */
    var SX = m ? 0.6 : 1, SZ = m ? 0.8 : 1, GZ0 = m ? -2.7 : -2.75, GZ1 = m ? 2.2 : 2.45;
    var F = [0, 0, 0.3 * SZ], eA = [-2.4 * SX, 0, -1.7 * SZ], eB = [2.4 * SX, 0, -1.7 * SZ], eM = [0, 0, -2.0 * SZ];
    d.F = F; d.eA = eA; d.eB = eB; d.eM = eM; d.m = m;
    esc.agrega(M.caja(7.2 * SX, 0.04, (GZ1 - GZ0) * SZ, { color: '#F1F5F9', arista: '#CBD5E1', pos: [0, -0.02, (GZ0 + GZ1) / 2 * SZ], selec: false, capa: -2 }));
    function tramo(p, q, an, id) {
      var dx = q[0] - p[0], dz = q[2] - p[2], L = Math.sqrt(dx * dx + dz * dz);
      var c = M.caja(an, 0.03, L, { id: id, color: '#CBD5E1', arista: '#94A3B8', pos: [(p[0] + q[0]) / 2, 0.015, (p[2] + q[2]) / 2], rot: [0, Math.atan2(dx, dz), 0] });
      esc.agrega(c); return c;
    }
    d.tronco = tramo([0, 0, Math.min(2.3, GZ1 - 0.15) * SZ], F, 0.8 * SX, 'decide');
    d.cA = tramo(F, eA, 0.7 * SX, 'a'); d.cB = tramo(F, eB, 0.7 * SX, 'b'); d.cM = tramo(F, eM, 0.5 * SX, 'ambas');
    function letrero(p, col, borde, id, dx, letra, tc) {
      var x = p[0] + dx, z = p[2] - 0.2 * SZ;
      var g = M.grupo([M.cilindro(0.05, 0.05, 1.2, 10, { color: '#78716C', pos: [0, 0.6, 0] }), M.caja(m ? 0.8 : 1.1, 0.42, 0.06, { color: col, arista: borde, pos: [0, 1.15, 0], textos: [null, null, null, null, letra, null], textoColor: tc, textoAlto: 0.28 })], { id: id, pos: [x, 0, z] });
      esc.agrega(g); return g;
    }
    d.lA = letrero(eA, '#BFDBFE', KA, 'a', -0.25 * SX, 'A', '#1E3A8A'); d.lB = letrero(eB, '#FDE68A', KB, 'b', 0.25 * SX, 'B', '#78350F');
    d.lM = M.grupo([M.cilindro(0.04, 0.04, 1.0, 10, { color: '#78716C', pos: [0, 0.5, 0] }), M.caja(m ? 0.6 : 0.8, 0.34, 0.06, { color: '#E2E8F0', arista: '#475569', pos: [0, 0.95, 0], textos: [null, null, null, null, 'A y B', null], textoColor: '#1E293B', textoAlto: 0.2 })], { id: 'ambas', pos: [eM[0], 0, eM[2] - 0.2 * SZ] });
    esc.agrega(d.lM);
    d.barrera = M.grupo([
      M.caja(0.08, 0.5, 0.08, { color: '#7F1D1D', pos: [-0.36 * SX, 0.25, 0] }), M.caja(0.08, 0.5, 0.08, { color: '#7F1D1D', pos: [0.36 * SX, 0.25, 0] }),
      M.caja(0.9 * SX, 0.13, 0.08, { color: '#DC2626', arista: '#7F1D1D', pos: [0, 0.42, 0] }), M.caja(0.9 * SX, 0.1, 0.08, { color: '#F8FAFC', arista: '#B91C1C', pos: [0, 0.24, 0] })
    ], { id: 'ambas', pos: [0, 0, -0.55 * SZ] });
    esc.agrega(d.barrera);
    d.quien = M.grupo([M.cilindro(0.16, 0.13, 0.55, 14, { color: '#0F766E', pos: [0, 0.3, 0] }), M.esfera(0.13, 8, 12, { color: '#14B8A6', pos: [0, 0.72, 0] })], { id: 'decide', pos: [0, 0, F[2] + 0.4 * SZ] });
    esc.agrega(d.quien);
    var yL = 1.62;
    d.etqA = M.etiqueta([eA[0] - 0.25 * SX, yL, eA[2] - 0.2 * SZ], '', { id: 'a', etqColor: RGB(KA) });
    d.etqB = M.etiqueta([eB[0] + 0.25 * SX, yL, eB[2] - 0.2 * SZ], '', { id: 'b', etqColor: RGB(KB) });
    /* en celular, «Las dos» va sobre la barrera para no encimarse con A y B */
    d.etqM = M.etiqueta(m ? [0, 0.85, -0.55 * SZ] : [0, 1.32, eM[2] - 0.2 * SZ], '', { id: 'ambas', etqColor: RGB('#475569') });
    d.etqV = M.etiqueta([0, m ? 0.95 : 1.05, F[2] + (m ? 1.06 : 1.25)], '', { id: 'decide', etqColor: RGB('#E03131'), etqTexto: ROJO });
    esc.agrega(d.etqA, d.etqB, d.etqM, d.etqV);
    d.fija = function (anima) {
      var v = veredicto(DI.r), cs = CASOS[DI.caso], ms = anima && !RMQ ? 650 : 0;
      var N = { c: '#CBD5E1', a: '#94A3B8' }, V = { c: '#86EFAC', a: '#15803D' }, R = { c: '#FCA5A5', a: '#B91C1C' }, G = { c: '#E2E8F0', a: '#CBD5E1' };
      var pA = N, pB = N, pM = N;
      if (v.k === 'genuino') { pA = R; pB = R; } else if (v.k === 'prevalece') { if (v.gana === 'a') { pA = V; pB = G; } else { pB = V; pA = G; } } else if (v.k === 'ambas') pM = V;
      [[d.cA, pA], [d.cB, pB], [d.cM, pM]].forEach(function (x) { x[0].color = RGB(x[1].c); x[0].arista = RGB(x[1].a); });
      d.barrera.visible = DI.r[2] === false;
      var t = v.k === 'prevalece' ? 0.55 : (v.k === 'ambas' ? 0.6 : 0), dst = v.k === 'prevalece' ? (v.gana === 'a' ? eA : eB) : eM;
      var pq = t ? [F[0] + t * (dst[0] - F[0]), 0, F[2] + t * (dst[2] - F[2])] : [0, 0, F[2] + 0.4 * SZ];
      esc.anima(d.quien, { pos: pq }, ms);
      var ca = cs.id === 'propio' ? (DI.a || '') : (m ? cs.cm[0] : cs.ca), cb = cs.id === 'propio' ? (DI.b || '') : (m ? cs.cm[1] : cs.cb), lim = m ? 18 : 26;
      function corta(x) { x = String(x); return x.length > lim ? x.slice(0, lim - 1) + '…' : x; }
      d.etqA.texto = 'A: ' + (ca ? corta(ca) : '…'); d.etqB.texto = 'B: ' + (cb ? corta(cb) : '…');
      /* los mismos textos que el letrero 2D */
      d.etqM.texto = DI.r[2] === false ? 'Las dos: no' : (DI.r[2] === true ? 'Las dos: sí' : 'Las dos: ¿?');
      d.etqV.texto = cortoVer(v, m);
      /* etqTexto es un color CSS (lo usa el lienzo tal cual); etqColor, el del borde, va en RGB */
      d.etqV.etqTexto = v.k === 'falta' ? '#334155' : ROJO;
      d.etqV.etqColor = RGB(v.k === 'falta' ? '#94A3B8' : '#E03131');
      esc._registra(); esc.pide();
    };
    d.fija(false);
    esc.datos = d;
  }
  function calculoDi() {
    var r = DI.r, v = veredicto(r), o = '<ol class="fil-pasos2">';
    function marca(i) {
      var x = r[i], need = [true, true, false, 'no'][i], usada = i <= v.q || v.k === 'genuino';
      if (!usada) return '<span class="fil-di__na">' + (v.k === 'falta' ? 'pendiente' : 'no hace falta') + '</span>';
      if (x == null) return '<span class="fil-di__na">sin responder</span>';
      var tx = i === 3 ? (x === 'no' ? 'no' : 'sí, ' + (x === 'a' ? 'A' : 'B')) : (x ? 'sí' : 'no');
      return '<b>' + tx + '</b> ' + (x === need ? '<span class="fil-ok">✓</span>' : '<span class="fil-no">✗</span>');
    }
    var NUM = '①②③④', cN = function (i) { return '<span style="color:' + KQ[i] + ';font-weight:800">' + NUM.charAt(i) + '</span>'; };
    var hasta = function (a, b) { var o2 = []; for (var i = a; i <= b; i++) o2.push(cN(i)); return o2.join(''); };
    var comp = {
      falta: 'Falta responder ' + cN(v.q) + '.',
      nomoral: 'No se cumple ' + cN(0) + '; ya no hace falta revisar ' + hasta(1, 3) + '.',
      nopuede: 'Se cumple ' + cN(0) + ', pero no ' + cN(1) + '; ya no hace falta revisar ' + hasta(2, 3) + '.',
      ambas: 'Se cumplen ' + hasta(0, 1) + ', pero no ' + cN(2) + '; ya no hace falta revisar ' + cN(3) + '.',
      prevalece: 'Se cumplen ' + hasta(0, 2) + ', pero no ' + cN(3) + ': hay conflicto, aunque una exigencia prevalece.',
      genuino: 'Se cumplen los cuatro rasgos: ' + hasta(0, 3) + '.'
    }[v.k];
    o += '<li data-k="d"><b>Datos.</b> <span class="fil-di__ab" style="color:' + KA + '">A: ' + FIL.esc(txtA()) + '</span> · <span class="fil-di__ab" style="color:#92400E">B: ' + FIL.esc(txtB()) + '</span></li>';
    o += '<li data-k="f"><b>Rasgos de un dilema moral (McConnell, SEP).</b> ' + ['se exige hacer A y se exige hacer B', 'puede hacer cada una', 'no puede hacer las dos', 'ninguna exigencia prevalece (para que sea genuino)'].map(function (t, i) { return '<span class="fil-nw" style="color:' + KQ[i] + '">' + '①②③④'.charAt(i) + '</span> ' + t; }).join('; ') + '.</li>';
    o += '<li data-k="c"><b>Revisa.</b> ' + [0, 1, 2, 3].map(function (i) { return '<span class="fil-nw"><span style="color:' + KQ[i] + ';font-weight:800">' + '①②③④'.charAt(i) + '</span> ' + marca(i) + '</span>'; }).join(' · ') + '</li>';
    o += '<li data-k="v"><b>Comprueba.</b> ' + comp + '</li>';
    o += '<li data-k="r"><b>Resultado.</b> <span class="' + (v.k === 'falta' ? '' : 'fil-fr__res') + '">' + textoVer(v) + '</span>' + (v.k === 'genuino' ? ' Según el argumento del <b>residuo moral</b>, quien decide sentirá, con razón, remordimiento por la exigencia que no cumplió (Williams, 1965; Marcus, 1980).' : '') + '</li>';
    return o + '</ol>';
  }
  function labDilema(el) {
    el.innerHTML = '<div class="fil-di"><div class="fil-ln__rs" role="group" aria-label="Casos">' + CASOS.map(function (c, i) { return '<button type="button" class="btn-lab btn-lab--sec" data-caso="' + i + '" aria-pressed="false">' + c.n + '</button>'; }).join('') + '</div>' +
      '<div class="fil-di__req"><label class="fil-di__ex" style="--k:' + KA + '"><span>Exigencia A</span><textarea rows="2" maxlength="90" data-t="a" aria-label="Exigencia A"></textarea></label><label class="fil-di__ex" style="--k:' + KB + '"><span>Exigencia B</span><textarea rows="2" maxlength="90" data-t="b" aria-label="Exigencia B"></textarea></label></div>' +
      '<p class="fil-ln__nota fil-di__nota"></p><ol class="fil-di__qs">' + PREGD.map(function (q, i) {
        var ops = i === 3 ? [['no', 'No'], ['a', 'Sí, A'], ['b', 'Sí, B']] : [['1', 'Sí'], ['0', 'No']];
        return '<li style="--k:' + KQ[i] + '"><span class="fil-di__n" aria-hidden="true">' + '①②③④'.charAt(i) + '</span><span class="fil-di__txt">' + q + '</span><span class="fil-di__seg" role="group" aria-label="Respuesta a la pregunta ' + (i + 1) + '">' + ops.map(function (o) { return '<button type="button" data-q="' + i + '" data-v="' + o[0] + '" aria-pressed="false">' + o[1] + '</button>'; }).join('') + '</span></li>';
      }).join('') + '</ol><div class="fil-di__calc" aria-live="polite"></div></div>';
    var calc = el.querySelector('.fil-di__calc'), ta = el.querySelector('[data-t="a"]'), tb = el.querySelector('[data-t="b"]'), casoPintado = -1;
    function pinta() {
      var cs = CASOS[DI.caso], propio = cs.id === 'propio';
      [].forEach.call(el.querySelectorAll('[data-caso]'), function (b) { b.setAttribute('aria-pressed', +b.getAttribute('data-caso') === DI.caso ? 'true' : 'false'); });
      /* los textos se escriben solo al cambiar de caso: así, al teclear en «Tu caso», el cursor no salta al final */
      if (casoPintado !== DI.caso) { ta.value = propio ? DI.a : cs.a; tb.value = propio ? DI.b : cs.b; ta.readOnly = tb.readOnly = !propio; el.querySelector('.fil-di__nota').innerHTML = cs.nota; casoPintado = DI.caso; }
      [].forEach.call(el.querySelectorAll('[data-q]'), function (b) {
        var i = +b.getAttribute('data-q'), x = DI.r[i], val = b.getAttribute('data-v');
        var on = i === 3 ? x === val : (x === true && val === '1') || (x === false && val === '0');
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      calc.innerHTML = calculoDi();
      CRUCE[0].info = '<p><b>Exigencia A:</b> ' + FIL.esc(txtA()) + '.</p><p>En un dilema hay una exigencia moral de hacer A, y quien decide puede hacerla (rasgos ① y ②).</p>';
      CRUCE[1].info = '<p><b>Exigencia B:</b> ' + FIL.esc(txtB()) + '.</p><p>También hay una exigencia moral de hacer B, y quien decide puede hacerla. Si una de las dos exigencias prevalece (rasgo ④), hay conflicto, pero no dilema genuino.</p>';
      /* si la ficha de A o de B está abierta, se actualiza con el caso nuevo */
      var fg = FIL.figs.encrucijada;
      if (fg && (fg.sel === 'a' || fg.sel === 'b') && fg.selecciona) fg.selecciona(fg.sel);
    }
    function aplica() {
      var api = FIL.figs.encrucijada;
      if (api) { if (api.redibuja2d) api.redibuja2d(); if (api.esc && api.esc.datos) api.esc.datos.fija(true); }
      pinta();
    }
    function caso(i) { DI.caso = i; DI.r = CASOS[i].r.slice(); aplica(); }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-caso')) caso(+b.getAttribute('data-caso'));
      else if (b.hasAttribute('data-q')) {
        var i = +b.getAttribute('data-q'), val = b.getAttribute('data-v');
        DI.r[i] = i === 3 ? val : val === '1'; aplica();
      }
    });
    el.addEventListener('input', function (e) {
      var t = e.target.closest('textarea[data-t]'); if (!t || DI.caso !== 4) return;
      DI[t.getAttribute('data-t')] = t.value.slice(0, 90); aplica();
    });
    FIL.labs = FIL.labs || {};
    FIL.labs.dilema = { estado: DI, casos: CASOS, veredicto: veredicto, texto: textoVer, corto: cortoVer, caso: caso, aplica: aplica, pinta: pinta, calculo: calculoDi };
    pinta();
  }
  var CRUCE = [
    { id: 'a', nombre: 'Exigencia A', color: KA, info: '' },
    { id: 'b', nombre: 'Exigencia B', color: KB, info: '' },
    { id: 'ambas', nombre: 'Hacer las dos', color: '#475569', info: '<p>El tercer rasgo del dilema: quien decide <b>no puede hacer las dos</b> acciones. Si pudiera, no habría conflicto. En la figura, la barrera roja cierra este camino.</p>' },
    { id: 'decide', nombre: 'Quien decide', color: '#0F766E', info: '<p>Quien decide considera que tiene razones morales para hacer cada acción (McConnell). Si ninguna exigencia prevalece, haga lo que haga dejará de hacer algo que debía: por eso se dice que parece «condenado al fracaso moral».</p>' }
  ];

  /* ---------- Clasificador: ¿moral o ética? ---------- */
  var CATS = [{ id: 'mor', nombre: 'Problema moral', color: '#B45309' }, { id: 'eti', nombre: 'Problema ético', color: '#6D28D9' }];

  FIL.pagina({
    area: 'FIL', color: '#9A4A00',
    hero: { pregunta: '¿Qué hace que un problema sea moral, y qué hace la ética con él?', deco: ['ἦθος', 'ἔθος', 'mores', '¿?', '恕', 'λόγος', 'tlalticpac', '∴'] },
    secciones: [
      {
        id: 'palabras', nav: '1. Ética y moral', apr: 1, titulo: 'Ética y moral: las palabras y sus planos', color: '#9A4A00',
        bloques: [
          { t: 'p', h: ['La primera temática del programa es «Introducción a la ética: problemas éticos y morales», y su primer aprendizaje dice: «Examina problemas éticos y morales planteados desde diversas tradiciones filosóficas mediante el diálogo reflexivo». Para examinarlos hay que distinguir antes dos palabras que solemos usar casi como sinónimos.', 'Wikipedia lo resume así: ética y moral «a veces se usan como sinónimos», pero tradicionalmente se diferencian en que la ética es la disciplina que estudia la moral («Ética»). Empecemos por su origen.'] },
          { t: 'tarjetas', cols: 3, items: [
            { ico: 'ἦ', tit: '<i>Êthos</i>: carácter', tag: 'Heráclito, B119', color: '#9A4A00', h: ['En griego, <i>êthos</i> (ἦθος, con eta) significa «carácter, naturaleza moral» (Wikipedia, «Ética»). Heráclito lo dijo en tres palabras: <i>êthos anthrôpôi daimôn</i>, «el carácter es para el ser humano su espíritu guardián».', 'Según D. W. Graham (SEP), Heráclito convierte la «suerte» de cada quien en una función de su carácter, de su postura ética.'] },
            { ico: 'ἔ', tit: '<i>Éthos</i>: costumbre', tag: 'Aristóteles, EN II 1', color: '#0F766E', h: 'Con épsilon, <i>éthos</i> (ἔθος) es la costumbre o el hábito. Aristóteles explica que la virtud ética nace del hábito y que por eso su nombre se forma con una pequeña variación de <i>éthos</i> (cita abajo).' },
            { ico: 'M', tit: '<i>Mos, moris</i>: costumbre', tag: 'Cicerón, De fato 1', color: '#1D4ED8', h: 'Los romanos llamaban a esta parte de la filosofía «sobre las costumbres» (<i>de moribus</i>). Cicerón propuso, para enriquecer la lengua latina, llamarla <b>moral</b> (<i>moralis</i>): de ahí nuestra palabra.' }
          ] },
          { t: 'cita', txt: 'La virtud intelectual debe a la enseñanza, sobre todo, su nacimiento y su crecimiento (por eso requiere experiencia y tiempo), mientras que la virtud moral es resultado del hábito; de ahí también su nombre (<i>ēthikē</i>), que se forma con una pequeña variación de la palabra <i>éthos</i> (hábito).', autor: 'Aristóteles', obra: 'Ética nicomáquea', ref: 'II 1, 1103a14-18', nota: 'Versión en español a partir de la traducción inglesa de W. D. Ross (The Internet Classics Archive, MIT).' },
          { t: 'cita', txt: '…porque se refiere a las costumbres, que ellos [los griegos] llaman <i>ethos</i>, nosotros solemos llamar a esa parte de la filosofía «sobre las costumbres»; pero conviene, para enriquecer la lengua latina, llamarla <b>moral</b>.', autor: 'Cicerón', obra: 'Sobre el destino (De fato)', ref: '1 (44 a. C.)', nota: 'Traducción propia del latín: «quia pertinet ad mores, quod ethos illi vocant, nos eam partem philosophiae de moribus appellare solemus, sed decet augentem linguam Latinam nominare moralem» (The Latin Library).' },
          { t: 'h', h: 'La moral: lo que se vive' },
          { t: 'p', h: ['Adolfo Sánchez Vázquez (Algeciras, 1915-Ciudad de México, 2011), filósofo exiliado en México desde 1939, publicó en 1969 su <i>Ética</i>; la bibliografía complementaria del programa la incluye (Grijalbo, 1979). Ahí define la moral como un «conjunto de normas aceptadas libre y conscientemente, que regulan la conducta individual y social de los hombres».', 'En ella distingue dos planos: el <b>normativo</b>, formado por las reglas que enuncian algo que debe ser, y el <b>fáctico</b>, formado por «ciertos actos humanos que se dan efectivamente, es decir, que son, independientemente de como estimemos que debieron ser» (citas reproducidas en la reseña de la <i>Revista de la Universidad de México</i>, julio de 1969).'] },
          { t: 'p', h: 'La palabra «moralidad» también se usa en dos sentidos. En sentido <b>descriptivo</b>, nombra los códigos de conducta que respalda una sociedad o un grupo (como una religión), o que una persona acepta para su propia conducta; en sentido <b>normativo</b>, el código que, en ciertas condiciones, respaldarían todas las personas racionales (J. Gert y B. Gert, «The Definition of Morality», SEP; traducción propia).' },
          { t: 'h', h: 'La ética: lo que se piensa' },
          { t: 'cita', txt: 'La Ética como disciplina filosófica reflexiona sobre la realidad moral a la que se enfrenta la humanidad de manera cotidiana. Dicha reflexión no se restringe únicamente al ámbito teórico, sino que tiene una finalidad práctica…', autor: 'Programa de Filosofía II, CCH-UNAM', obra: 'Programas de Estudio 2024', ref: 'presentación de la unidad 1' },
          { t: 'p', h: 'Por eso suele decirse que la ética «no inventa los problemas morales, sino que reflexiona sobre ellos» (Wikipedia, «Ética»). En resumen:' },
          { t: 'tarjetas', cols: 2, items: [
            { tit: 'Moral', tag: 'Plano de la práctica', color: '#B45309', h: ['Normas, costumbres y valores que una comunidad o una persona acepta y vive; y los actos que efectivamente realiza.', 'Su pregunta típica: <b>aquí y ahora, ¿qué debo hacer?</b>'] },
            { tit: 'Ética', tag: 'Plano de la reflexión', color: '#6D28D9', h: ['Reflexión filosófica sobre la moral: examina, compara y fundamenta sus normas, y se pregunta qué es la moral misma.', 'Sus preguntas típicas: <b>¿por qué es correcto?, ¿qué significa «bueno»?</b>'] }
          ] }
        ]
      },
      {
        id: 'niveles', nav: '2. Problemas y niveles', apr: 1, titulo: 'Problemas morales, problemas éticos y los niveles de la reflexión', color: '#6D28D9',
        bloques: [
          { t: 'p', h: ['Un <b>problema moral</b> aparece en la vida: alguien tiene que decidir qué hacer, y las normas que acepta no alcanzan o tiran en direcciones distintas. Un <b>problema ético</b> aparece cuando la reflexión examina la moral: qué hace correcta una acción, cómo se justifica una norma, si existen los valores. (Es una síntesis de esta página a partir de las fuentes anteriores y de las que siguen.)', 'Dentro de la reflexión, la Internet Encyclopedia of Philosophy distingue tres ramas (J. Dittmer, «Applied Ethics»; traducción propia):'] },
          { t: 'tarjetas', cols: 3, items: [
            { tit: 'Metaética', tag: '¿Qué es la moral?', color: '#6D28D9', h: 'Se ocupa de si la moralidad existe y de qué es la moralidad misma; por eso la IEP la llama reflexión «de segundo orden» («Metaethics»). Pregunta, por ejemplo, si hay hechos morales objetivos y cómo es posible el conocimiento moral (Wikipedia, «Ethics»).' },
            { tit: 'Ética normativa', tag: '¿Qué principio seguir?', color: '#1D4ED8', h: 'Construye con razones los principios morales y, en su nivel más alto, determina cuál es el principio fundamental de la moralidad (IEP). Pregunta «¿cómo se debe vivir?» y «¿cómo se debe actuar?» (Wikipedia, «Ethics»).' },
            { tit: 'Ética aplicada', tag: '¿Es permisible esto?', color: '#0F766E', h: 'Examina si son moralmente permisibles acciones y prácticas específicas (IEP): el aborto, el trato a los animales, las prácticas de negocios (Wikipedia, «Ethics») o la obligación de votar (IEP). La bioética estudia, por ejemplo, la eutanasia y la donación de órganos (Wikipedia, «Ética»).' }
          ] },
          { t: 'p', h: 'En la figura, esas tres ramas son los pisos de arriba y la moral vivida es la planta baja. Elige un piso en el dibujo o en la lista; con el interruptor <b>2D | 3D</b> cambias a un modelo que puedes girar.' },
          { t: 'fig', cfg: { id: 'pisos', titulo: 'Los pisos de la reflexión ética', desc: 'Cuatro pisos apilados, de lo concreto a lo abstracto: moral vivida, ética aplicada, ética normativa y metaética; cada pregunta del laboratorio se coloca en su piso.', items: PISOS.map(function (p) { return { id: p.id, nombre: p.nombre, color: p.k, info: p.info }; }), svg: svgPisos, escena: escenaPisos, alSeleccionar: selFig,
            vista: { yaw: 0.42, pitch: 0.46, dist: 8.4, objetivo: [-0.25, 0.05, 0], distMovil: 6.8, pitchMovil: 0.52, objetivoMovil: [-0.1, 0.85, 0], autoGiro: 0, aspecto: 0.56, aspectoTableta: 0.6, aspectoMovil: 0.95 },
            pie: 'Esquema de esta página: las tres ramas vienen de la IEP («Applied Ethics», «Metaethics») y de Wikipedia («Ethics», «Ética»); la planta baja es la moral vivida (Sánchez Vázquez). Ponerlas en pisos, de lo concreto a lo abstracto, es una ayuda para estudiar. En 3D, cada esfera es una pregunta del laboratorio.' } },
          { t: 'lab', tit: 'Laboratorio: sube cada pregunta a su piso', h: 'Lee la pregunta y elige su piso. Si aciertas, su ficha aparece en el piso, en 2D y en 3D. Se cuentan los aciertos al primer intento.', init: labPisos },
          { t: 'clasifica', tit: 'Clasifica: ¿problema moral o problema ético?', h: 'Un problema moral pide decidir qué hacer en una situación; un problema ético pregunta por la moral misma o por sus razones.', cats: CATS, items: [
            { txt: 'Prometí guardar un dato, pero callarlo puede dañar a otra persona: ¿lo digo?', cat: 'mor', por: 'Es una decisión concreta: un problema moral (vivido).' },
            { txt: '¿Por qué cumplir las promesas obliga moralmente?', cat: 'eti', por: 'Pregunta por la razón de una norma: es un problema ético.' },
            { txt: 'Vi a alguien copiar en un examen: ¿aviso a la maestra o al maestro?', cat: 'mor', por: 'Alguien tiene que decidir qué hacer: problema moral.' },
            { txt: '¿Los valores morales son iguales para todas las culturas?', cat: 'eti', por: 'Pregunta por la naturaleza de los valores: problema ético (metaético).' },
            { txt: '¿Qué debe valer más en una decisión: las consecuencias o el deber?', cat: 'eti', por: 'Busca un criterio general: problema ético (de ética normativa).' },
            { txt: 'Me ofrecen comprar las respuestas de la tarea: ¿acepto?', cat: 'mor', por: 'Es una decisión de la vida diaria: problema moral.' }
          ] }
        ]
      },
      {
        id: 'dilemas', nav: '3. Dilemas', apr: 2, titulo: 'Los dilemas morales', color: '#BE185D',
        bloques: [
          { t: 'p', h: ['El segundo aprendizaje de la unidad pide comprender «los dilemas éticos, bioéticos y socioambientales». Algunos problemas morales son especialmente difíciles: los <b>dilemas</b>. Terrance McConnell, en la <i>Stanford Encyclopedia of Philosophy</i>, parte de dos casos célebres. El primero está en el libro I de la <i>República</i>: Céfalo define la justicia como decir la verdad y pagar las deudas, y Sócrates responde:'] },
          { t: 'cita', txt: 'Bien dicho, Céfalo, respondí; pero en cuanto a la justicia, ¿qué es?: ¿decir la verdad y pagar las deudas, y nada más? ¿Y no hay excepciones incluso en esto? Supón que un amigo, cuando estaba en su sano juicio, me dejó en depósito unas armas, y me las pide cuando ya no está en su sano juicio: ¿debo devolvérselas? Nadie diría que debo hacerlo ni que haría bien…', autor: 'Platón', obra: 'República', ref: 'I, 331c (hacia 375 a. C.)', nota: 'Habla Sócrates. Versión en español a partir de la traducción inglesa de B. Jowett (Project Gutenberg).' },
          { t: 'p', h: 'Para McConnell, aquí chocan dos normas morales: pagar las deudas y proteger a otros de un daño; Sócrates sostiene que proteger del daño tiene prioridad. El segundo caso es de Jean-Paul Sartre, quien cuenta la situación de un alumno suyo que fue a buscarlo:' },
          { t: 'cita', txt: 'A su hermano mayor lo habían matado en la ofensiva alemana de 1940, y este joven, con un sentimiento un tanto primitivo pero generoso, ardía por vengarlo. Su madre vivía sola con él, muy afligida por la semitraición del padre y por la muerte de su hijo mayor, y su único consuelo era este joven. Pero él, en ese momento, tenía que elegir entre irse a Inglaterra para unirse a las Fuerzas Francesas Libres o quedarse cerca de su madre y ayudarla a vivir.', autor: 'Jean-Paul Sartre', obra: 'El existencialismo es un humanismo', ref: '1945 (publicada en 1946)', nota: 'Versión en español a partir de la traducción inglesa de Philip Mairet (marxists.org).' },
          { t: 'p', h: 'Sartre describe al joven dudando entre dos clases de moral: de un lado, la de la simpatía y la devoción personal; del otro, una moral de alcance más amplio, pero de validez más discutible. Y le responde:' },
          { t: 'cita', txt: 'Eres libre, así que elige, es decir, inventa. Ninguna regla de moral general puede mostrarte lo que debes hacer.', autor: 'Jean-Paul Sartre', obra: 'El existencialismo es un humanismo', ref: '1945 (publicada en 1946)', nota: 'Versión en español a partir de la traducción inglesa de Philip Mairet (marxists.org).' },
          { t: 'h', h: '¿Qué es un dilema moral genuino?' },
          { t: 'p', h: 'Lo común a los dos casos es el conflicto: quien decide considera que tiene razones morales para hacer cada una de dos acciones, pero no puede hacer ambas. Según McConnell, los rasgos cruciales de un <b>dilema moral</b> son estos (traducción propia):' },
          { t: 'p', h: '<ol class="fil-di__rasgos"><li style="--k:' + KQ[0] + '">se le exige hacer cada una de dos (o más) acciones;</li><li style="--k:' + KQ[1] + '">puede hacer cada una de ellas;</li><li style="--k:' + KQ[2] + '">no puede hacer las dos (o todas);</li><li style="--k:' + KQ[3] + '">y, para que el dilema sea <b>genuino</b>, ninguna de las exigencias prevalece sobre la otra (Sinnott-Armstrong, 1988).</li></ol>' },
          { t: 'p', h: ['Por eso el caso de Platón le parece a muchos demasiado fácil para ser un dilema genuino: proteger a las personas de un daño grave prevalece sobre devolver un arma prestada, que además puede devolverse después. Hay conflicto, pero no dilema genuino. En el caso de Sartre no es tan claro: unos dicen que la duda viene de no saber qué consecuencias tendrá cada acción; otros, que las dos obligaciones pesan lo mismo.', 'La literatura está llena de casos así. En el <i>Agamenón</i> de Esquilo, el protagonista debe salvar a su hija y debe conducir a las tropas griegas a Troya. En la <i>Antígona</i> de Sófocles, Antígona debe enterrar a su hermano Polinices y debe obedecer los decretos de Creonte, el gobernante: puede hacer cada cosa, pero no las dos (McConnell, SEP).'] },
          { t: 'fig', cfg: { id: 'encrucijada', titulo: 'La encrucijada del dilema', desc: 'Un camino se divide hacia la exigencia A y la exigencia B; el camino del medio, hacer las dos, puede estar cerrado. El veredicto sigue los rasgos de McConnell.', items: CRUCE, svg: svgCruce, escena: escenaCruce, alSeleccionar: selFig,
            vista: { yaw: 0, pitch: 0.62, dist: 8.6, objetivo: [0, 0.35, -0.35], distMovil: 7.2, pitchMovil: 0.66, objetivoMovil: [0, 0.3, -0.25], autoGiro: 0, aspecto: 0.56, aspectoTableta: 0.6, aspectoMovil: 0.95 },
            pie: 'Rasgos del dilema según T. McConnell («Moral Dilemmas», SEP). El caso y el veredicto cambian con el laboratorio de abajo. En 3D, la barrera cierra el camino «las dos» cuando no se pueden hacer ambas acciones, y quien decide avanza por el camino de la exigencia que prevalece.' } },
          { t: 'lab', tit: 'Laboratorio: ¿es un dilema genuino?', h: 'Elige un caso (o escribe el tuyo) y responde las cuatro preguntas. El veredicto sigue los rasgos de McConnell en orden: si uno no se cumple, ya no hacen falta los siguientes.', init: labDilema },
          { t: 'h', h: '¿Existen los dilemas genuinos?' },
          { t: 'p', h: ['Filósofos tan distintos como Kant, Mill y Ross supusieron que una teoría moral adecuada no debería permitir dilemas genuinos; solo en los últimos sesenta años, más o menos, se ha cuestionado ese supuesto (McConnell, SEP).', 'Un argumento a favor de que existen apela a las emociones. Si el alumno de Sartre se une a las Fuerzas Francesas Libres, es probable que sienta remordimiento o culpa por abandonar a su madre, y es apropiado que lo sienta; si se queda, también lo sentiría por no haberse ido. Ese <b>residuo moral</b> sugiere que, haga lo que haga, deja de hacer algo que debía: estaría ante un dilema genuino (Williams, 1965; Marcus, 1980; en McConnell, SEP).'] }
        ]
      },
      {
        id: 'tradiciones', nav: '4. Tradiciones', apr: 1, titulo: 'Examinar problemas morales en diálogo y desde diversas tradiciones', color: '#0F766E',
        bloques: [
          { t: 'p', h: 'El primer aprendizaje pide examinar estos problemas «desde diversas tradiciones filosóficas mediante el diálogo reflexivo». Cuatro maneras de plantear la pregunta moral:' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '?', tit: 'Sócrates: examinar en diálogo', tag: 'Platón, Eutifrón', color: '#9A4A00', h: 'Eutifrón va a acusar a su propio padre de homicidio y asegura que lo distingue su «conocimiento exacto» de lo piadoso (4e-5a). Sócrates no le da una receta: le pregunta, y con cada respuesta examinan juntos lo que creían saber.' },
            { ico: '恕', tit: 'Confucio: la reciprocidad', tag: 'Analectas XV 23', color: '#B91C1C', h: 'Cuando le preguntan si hay una palabra que sirva como regla de conducta para toda la vida, Confucio responde: «¿No es la reciprocidad esa palabra? Lo que no quieras que te hagan a ti, no se lo hagas a los demás» (trad. de J. Legge). La palabra es <i>shu</i> (恕).' },
            { ico: '≈', tit: 'Los tlamatinime: el equilibrio', tag: 'Maffie, IEP', color: '#15803D', h: 'Para los nahuas, la pregunta que define la existencia humana era cómo mantener el equilibrio al caminar sobre la tierra resbaladiza (<i>tlalticpac</i>). El proverbio «<i>Tlaalahui, tlapetzcahui in tlalticpac</i>» («está resbaloso, está liso sobre la tierra») se decía de alguien que había vivido con rectitud y luego perdió el equilibrio y cayó en una falta moral. Su respuesta: seguir el camino equilibrado, el del medio, que evita el exceso.' },
            { ico: '!', tit: 'Sartre: elegir sin receta', tag: 'Existencialismo, 1945', color: '#6D28D9', h: 'Para Sartre, ninguna regla de moral general le dice al alumno qué hacer: tiene que elegir y, al elegir, inventa. Ni la doctrina cristiana ni la ética de Kant le resuelven el caso.' }
          ] },
          { t: 'cita', txt: 'Lo que quisiera entender primero es si lo piadoso o santo es amado por los dioses porque es santo, o si es santo porque es amado por los dioses.', autor: 'Platón', obra: 'Eutifrón', ref: '10a', nota: 'Habla Sócrates. Versión en español a partir de la traducción inglesa de B. Jowett (Project Gutenberg).' },
          { t: 'dialogo', tit: 'Un diálogo reflexivo para practicar (modelo de esta página)', lineas: [
            ['Quien pregunta', 'Si una persona amiga te prestó algo y te lo pide, ¿se lo devuelves?'],
            ['Quien responde', 'Claro: devolver lo que se debe es justo.'],
            ['Quien pregunta', '¿Siempre? ¿Y si te prestó unas armas y hoy no está en su sano juicio?'],
            ['Quien responde', 'Entonces no se las devuelvo: podría hacer daño.'],
            ['Quien pregunta', 'Entonces «devolver lo que se debe» no basta para definir la justicia. ¿Qué exigencia pesa más aquí?'],
            ['Quien responde', 'Proteger a otros de un daño. Y se las puedo devolver después.'],
            ['Quien pregunta', '¿Era, entonces, un dilema genuino?'],
            ['Quien responde', 'No: había conflicto, pero una exigencia prevalecía.']
          ], ref: 'Diálogo de práctica inspirado en la <i>República</i> I 331c y en el análisis de McConnell (SEP). Los papeles no tienen nombre a propósito.' },
          { t: 'nota', k: 'tip', h: ['<b>La estrategia que sugiere el programa para esta unidad</b> se llama «Consumo responsable, un ejercicio de la libertad». Empieza con preguntas como «¿Qué entiendes por libertad?, ¿crees que ejerces tu libertad cuando compras?, ¿consumes más de lo que necesitas?», sigue con el documental <i>Comprar, tirar, comprar</i>, lecturas de Paul Taylor, María Mies y Luciano de Samosata, un debate y un podcast o video. En el programa, esta estrategia acompaña al segundo aprendizaje de la unidad y a las temáticas «Ética y diversidad cultural», «Ética aplicada y bioética» y «Problemas éticos de la sociedad contemporánea» (temas 1.4 a 1.6).'] },
          { t: 'intenta', tit: 'Actividad: Inténtalo tú mismo', h: ['Escribe un problema moral que hayas vivido o visto (sin nombres). Plantéalo como lo haría cada tradición: ¿qué le preguntaría Sócrates a quien cree tener la respuesta?, ¿qué diría la regla de reciprocidad de Confucio?, ¿cuál sería el camino del medio de los tlamatinime?, ¿qué tendrías que elegir tú, según Sartre?', 'Después analízalo con los cuatro rasgos de McConnell en el laboratorio de los dilemas (opción «Tu caso»).'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Etimología', q: 'En griego, <i>êthos</i> (ἦθος, con eta) significa:', ops: ['La ley escrita de una ciudad', 'El carácter, la naturaleza moral', 'La ciencia de la naturaleza', 'La costumbre, en latín'], ok: 1,
          porOps: ['No: <i>êthos</i> no significa «ley».', 'Así lo registra Wikipedia («Ética»): <i>êthos</i>, «carácter, naturaleza moral». Con épsilon, <i>éthos</i> es la costumbre.', 'La ciencia de la naturaleza no es el <i>êthos</i>.', '«Costumbre» en latín es <i>mos, moris</i>: de ahí «moral».'],
          pasos: [['Distingue las dos palabras griegas:', '<i>êthos</i> (con eta) = carácter; <i>éthos</i> (con épsilon) = costumbre, hábito.'], ['Aristóteles las relaciona:', 'la virtud ética nace del hábito; por eso su nombre viene de <i>éthos</i> (<i>EN</i> II 1).'], ['Latín:', 'Cicerón propone llamar a esta parte de la filosofía <i>moralis</i>, de <i>mos, moris</i> (costumbre).']] },
        { t: 'completa', tema: 'Conceptos', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Cicerón propone llamar en latín a esta parte de la filosofía ______ (<i>Sobre el destino</i> 1).', r: ['moral', 'moralis', 'moralem'] },
          { l: 'Según Aristóteles, la virtud ética nace del ______.', r: ['habito', 'el habito', 'costumbre', 'la costumbre'] },
          { l: 'La rama de la ética que pregunta si existen hechos morales objetivos es la ______.', r: ['metaetica', 'meta-etica', 'meta etica'] }
        ], pasos: [['Cicerón:', '<i>nominare moralem</i>: «llamarla moral».'], ['Aristóteles:', '<i>EN</i> II 1: la virtud moral es resultado del hábito.'], ['Metaética:', 'pregunta qué es la moralidad misma y si existe (IEP).']] },
        { t: 'vf', tema: 'Moral y ética', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'Para Sánchez Vázquez, la moral tiene un plano normativo y uno fáctico.', v: true, por: 'Las normas que enuncian lo que debe ser y los actos que efectivamente se realizan.' },
          { txt: 'La ética inventa los problemas morales para después resolverlos.', v: false, por: 'La ética no inventa los problemas morales: reflexiona sobre ellos (Wikipedia, «Ética»).' },
          { txt: 'En sentido descriptivo, «moralidad» nombra los códigos de conducta que respalda una sociedad o un grupo.', v: true, por: 'Así lo explican J. Gert y B. Gert en la SEP.' },
          { txt: 'La metaética se ocupa de decidir qué hacer en un caso concreto, como devolver una cartera.', v: false, por: 'Eso es un problema moral; la metaética pregunta qué es la moralidad misma.' }
        ], pasos: [['Compara cada enunciado con su fuente:', 'Sánchez Vázquez (1969), Wikipedia («Ética»), J. y B. Gert (SEP) e IEP.'], ['Pista:', 'la ética reflexiona sobre la moral; no la inventa.']] },
        { t: 'relaciona', tema: 'Niveles', q: 'Relaciona cada nivel con una pregunta que le corresponde.', pares: [['Metaética', '¿Existen hechos morales objetivos?'], ['Ética normativa', '¿Qué hace correcta una acción?'], ['Ética aplicada', '¿Hay obligación moral de votar?'], ['Moral vivida', 'Encontré una cartera: ¿la devuelvo completa?']],
          pasos: [['Del más abstracto al más concreto:', 'qué es la moral (metaética) → qué principio seguir (normativa) → si una práctica es permisible (aplicada) → qué hago aquí y ahora (moral vivida).']] },
        { t: 'opcion', tema: 'Dilemas', q: 'Según McConnell (SEP), el caso de las armas de la <i>República</i> es:', ops: ['Un dilema genuino, porque chocan dos normas', 'Un conflicto, pero no un dilema genuino: proteger del daño prevalece', 'Un problema de metaética', 'Un caso sin ninguna norma moral'], ok: 1,
          porOps: ['Chocan dos normas, pero una prevalece; por eso no es genuino.', 'Exacto: proteger a otros de un daño grave prevalece, y además las armas pueden devolverse después.', 'Es una decisión concreta; no pregunta qué es la moral.', 'Hay dos normas: pagar las deudas y proteger del daño.'],
          pasos: [['Rasgos ①②③:', 'se exige devolver y proteger; se puede hacer cada cosa; no las dos a la vez.'], ['Rasgo ④:', 'una exigencia prevalece (proteger del daño).'], ['Conclusión:', 'conflicto, pero no dilema genuino.']] },
        { t: 'clasifica', tema: 'Dilemas', q: 'Clasifica cada situación según los rasgos de McConnell.', cats: [{ id: 'gen', nombre: 'Dilema genuino', color: '#C92A2A' }, { id: 'con', nombre: 'Conflicto: una exigencia prevalece', color: '#1D4ED8' }, { id: 'sin', nombre: 'Sin conflicto', color: '#0F766E' }], items: [
          { txt: 'Devolver unas armas a su dueño, que ya no está en su sano juicio, o proteger a otros de un daño (<i>República</i> I).', cat: 'con' },
          { txt: 'Alguien tiene dos exigencias morales, puede cumplir cada una, no puede cumplir las dos y ninguna prevalece.', cat: 'gen' },
          { txt: 'Para practicar: prometiste ayudar a alguien a estudiar a las 5 y acompañar a tu familia a las 7; puedes hacer las dos cosas.', cat: 'sin' },
          { txt: 'El alumno de Sartre, para quienes sus dos obligaciones pesan lo mismo.', cat: 'gen' }
        ], pasos: [['Revisa en orden:', '¿dos exigencias morales? → ¿puede cada una? → ¿puede las dos? → ¿alguna prevalece?'], ['Si puede hacer las dos:', 'no hay conflicto.'], ['Si una prevalece:', 'hay conflicto, pero no dilema genuino.']] },
        { t: 'ordena', tema: 'Cronología', q: 'Ordena del más antiguo (1) al más reciente (6).', mostrar: ['Sartre da su conferencia «El existencialismo es un humanismo»', 'Platón escribe la <i>República</i>', 'Cicerón escribe <i>Sobre el destino</i>', 'Bernard Williams publica «Ethical Consistency»', 'Aristóteles explica el nombre de la virtud ética', 'McConnell publica «Moral Dilemmas» en la SEP'], orden: [4, 1, 3, 5, 2, 6],
          pasos: [['Fechas:', 'Platón, <i>República</i> (hacia 375 a. C.) → Aristóteles, <i>Ética nicomáquea</i> (hacia 322 a. C.) → Cicerón, <i>Sobre el destino</i> (44 a. C.) → Sartre (1945) → Williams (1965) → McConnell en la SEP (2002; revisada en 2022).']] },
        { t: 'opcion', tema: 'Tradiciones', q: 'En las <i>Analectas</i> (XV 23), cuando le preguntan si hay una palabra que sirva como regla de conducta para toda la vida, Confucio propone:', ops: ['La obediencia', 'La reciprocidad', 'La valentía', 'La riqueza'], ok: 1,
          porOps: ['No es la palabra que propone.', '«¿No es la reciprocidad esa palabra? Lo que no quieras que te hagan a ti, no se lo hagas a los demás» (trad. de Legge).', 'No es la palabra que propone.', 'No es la palabra que propone.'],
          pasos: [['Fuente:', 'Confucio, <i>Analectas</i> XV 23 (en la numeración de Legge).'], ['La palabra:', '<i>shu</i> (恕), reciprocidad.']] },
        { t: 'opcion', tema: 'Tradiciones', q: 'Según J. Maffie (IEP), para los nahuas la pregunta que define la existencia humana es:', ops: ['¿Qué es la verdad?', '¿Cómo mantener el equilibrio al caminar sobre la tierra resbaladiza?', '¿Qué puedo saber?', '¿Cuál es el principio de todas las cosas?'], ok: 1,
          porOps: ['Maffie contrapone esa pregunta, propia de filosofías que «buscan la verdad», a la nahua, que «busca el camino».', 'Exacto: <i>tlalticpac</i>, la superficie de la tierra, es resbaladiza; la sabiduría enseña a caminar en equilibrio.', 'No es la pregunta que Maffie atribuye a los nahuas: la de ellos es práctica, sobre cómo vivir.', 'Es una pregunta por el principio (<i>arjé</i>) de todas las cosas; la de los nahuas es práctica, sobre cómo vivir.'],
          pasos: [['Fuente:', 'Maffie, «Aztec Philosophy» (IEP), sección sobre el equilibrio en la tierra resbaladiza.'], ['Respuesta de los tlamatinime:', 'conducirse con sabiduría y seguir el camino del medio, que evita el exceso.']] },
        { t: 'abierta', tema: 'Análisis de un dilema', q: 'Describe un dilema moral (real, de una película o de una tragedia) y analízalo con los cuatro rasgos de McConnell. ¿Es genuino o hay una exigencia que prevalece?', criterios: ['Nombré las dos exigencias morales (A y B).', 'Expliqué por qué quien decide no puede cumplir las dos.', 'Dije si alguna prevalece y por qué.', 'Mencioné el residuo moral o una objeción a mi análisis.'],
          por: 'Respuesta modelo: «Antígona debe enterrar a su hermano Polinices (A) y debe obedecer a Creonte, que lo prohíbe (B). Puede hacer cada cosa, pero no las dos. Si pienso que el deber con el hermano y el deber con la ley pesan lo mismo, ninguna prevalece y es un dilema genuino: haga lo que haga, falla una exigencia, y sentiría con razón remordimiento (residuo moral). Alguien podría objetar que una ley injusta no obliga; entonces A prevalecería y sería un conflicto, pero no un dilema genuino».' }
      ]
    },
    glosario: [
      ['Moral', 'Normas, costumbres y valores que una comunidad o una persona acepta y vive. Sánchez Vázquez: «conjunto de normas aceptadas libre y conscientemente, que regulan la conducta individual y social de los hombres».', 'Sánchez Vázquez, 1969'],
      ['Ética', 'Rama de la filosofía que estudia la moral: no inventa los problemas morales, sino que reflexiona sobre ellos.', 'Wikipedia, «Ética»'],
      ['<i>Êthos</i> (ἦθος)', 'En griego, carácter, naturaleza moral. Heráclito: «el carácter es para el ser humano su espíritu guardián».', 'Wikipedia, «Ética»; Heráclito B119'],
      ['<i>Éthos</i> (ἔθος)', 'En griego, costumbre o hábito; según Aristóteles, de ahí viene el nombre de la virtud ética.', 'EN II 1'],
      ['<i>Mos, moris</i>', 'En latín, costumbre. Cicerón propuso llamar <i>moralis</i> a esta parte de la filosofía.', 'De fato 1'],
      ['Plano normativo', 'En la moral, las normas que enuncian lo que debe ser.', 'Sánchez Vázquez'],
      ['Plano fáctico', 'En la moral, los actos que efectivamente se realizan, independientemente de cómo debieron ser.', 'Sánchez Vázquez'],
      ['Problema moral', 'Situación en la que alguien tiene que decidir qué hacer y sus normas no alcanzan o se oponen.', 'Síntesis de esta página'],
      ['Problema ético', 'Pregunta de la reflexión sobre la moral: qué hace correcta una acción, cómo se justifica una norma, si existen los valores.', 'Síntesis de esta página'],
      ['Metaética', 'Rama que se ocupa de qué es la moralidad y de si existe; reflexión «de segundo orden».', 'IEP'],
      ['Ética normativa', 'Rama que construye y justifica los principios de la conducta correcta.', 'IEP; Wikipedia'],
      ['Ética aplicada', 'Rama que examina si son permisibles acciones y prácticas específicas.', 'IEP'],
      ['Dilema moral', 'Situación en la que se exige hacer cada una de dos acciones, se puede hacer cada una, pero no ambas.', 'McConnell, SEP'],
      ['Dilema genuino', 'Dilema en el que, además, ninguna de las exigencias prevalece sobre la otra.', 'McConnell; Sinnott-Armstrong, 1988'],
      ['Residuo moral', 'Remordimiento o culpa apropiados que quedan después de un dilema, porque se dejó de cumplir una exigencia.', 'Williams, 1965; Marcus, 1980'],
      ['Reciprocidad (<i>shu</i>, 恕)', 'Regla de Confucio: lo que no quieras que te hagan a ti, no se lo hagas a los demás.', 'Analectas XV 23'],
      ['<i>Tlalticpac</i>', 'En náhuatl, la superficie de la tierra («sobre la punta o cumbre de la tierra»): un lugar resbaladizo donde es fácil perder el equilibrio.', 'Maffie, IEP']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (2024). <a href="https://www.cch.unam.mx/sites/default/files/programas2024/Filosofia_I_y_II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio 2024. Área Histórico-Social. Filosofía I-II</i></a>, primera edición, julio de 2024 (Filosofía II, unidad 1: presentación, propósito, aprendizajes, temática, estrategia «Consumo responsable, un ejercicio de la libertad» y bibliografía, en la que figuran Aristóteles, Platón, Sartre, J. González, <i>El Éthos, destino del hombre</i>, y A. Sánchez Vázquez, <i>Ética</i>).',
      'Aristóteles. <i>Ética nicomáquea</i>, II 1. Traducción inglesa de W. D. Ross en <a href="http://classics.mit.edu/Aristotle/nicomachaen.2.ii.html" target="_blank" rel="noopener">The Internet Classics Archive (MIT)</a>; en español: Gredos.',
      'Cicerón. <i>De fato</i> (44 a. C.), 1. Texto latino en <a href="https://www.thelatinlibrary.com/cicero/fato.shtml" target="_blank" rel="noopener">The Latin Library</a>.',
      'Graham, D. W. (2007; rev. 2023). <a href="https://plato.stanford.edu/entries/heraclitus/" target="_blank" rel="noopener">«Heraclitus»</a>. <i>Stanford Encyclopedia of Philosophy</i> (fragmento B119).',
      'Platón. <i>República</i> I, 331c, y <i>Eutifrón</i> 4e-5a y 10a. Traducción inglesa de B. Jowett en Project Gutenberg (<a href="https://www.gutenberg.org/ebooks/1497" target="_blank" rel="noopener">1497</a> y <a href="https://www.gutenberg.org/ebooks/1642" target="_blank" rel="noopener">1642</a>); la numeración de Stephanus del <i>Eutifrón</i> se comprobó en la traducción de H. N. Fowler (<a href="https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0170%3Atext%3DEuthyph.%3Asection%3D10a" target="_blank" rel="noopener">Perseus</a>); en español: Gredos.',
      'Confucio. <i>Analectas</i>, XV 23. Traducción inglesa de J. Legge, <i>The Chinese Classics</i>, vol. 1, en <a href="https://www.gutenberg.org/ebooks/4094" target="_blank" rel="noopener">Project Gutenberg</a>.',
      'Sartre, J.-P. <i>El existencialismo es un humanismo</i> (conferencia del 29 de octubre de 1945; publicada en 1946). En español: Época, 2017 (edición del programa). Traducción inglesa de Philip Mairet en <a href="https://www.marxists.org/reference/archive/sartre/works/exist/sartre.htm" target="_blank" rel="noopener">marxists.org</a>.',
      'Sánchez Vázquez, A. (1969). <i>Ética</i>. Grijalbo (el programa sugiere la edición de 1979). Citas tomadas de la reseña de la <a href="https://www.revistadelauniversidad.mx/downloads/b1939ab2-f25a-49da-9869-373ff038ff8d/rum-JUL.1969-rese%c3%b1as-la-etica-de-sanchez-vazquez.pdf" target="_blank" rel="noopener"><i>Revista de la Universidad de México</i></a> (julio de 1969).',
      'McConnell, T. (2002; rev. 2022). <a href="https://plato.stanford.edu/entries/moral-dilemmas/" target="_blank" rel="noopener">«Moral Dilemmas»</a>. <i>Stanford Encyclopedia of Philosophy</i> (§1-3 y el argumento del residuo moral). Gert, J. y Gert, B. (2002; rev. 2025). <a href="https://plato.stanford.edu/entries/morality-definition/" target="_blank" rel="noopener">«The Definition of Morality»</a>. SEP.',
      'Internet Encyclopedia of Philosophy: Dittmer, J. <a href="https://iep.utm.edu/ap-ethic/" target="_blank" rel="noopener">«Applied Ethics»</a>; DeLapp, K. M. <a href="https://iep.utm.edu/metaethi/" target="_blank" rel="noopener">«Metaethics»</a>; Maffie, J. <a href="https://iep.utm.edu/aztec-philosophy/" target="_blank" rel="noopener">«Aztec Philosophy»</a> (el equilibrio en la tierra resbaladiza).',
      'Wikipedia en inglés: <a href="https://en.wikipedia.org/wiki/Ethics" target="_blank" rel="noopener">«Ethics»</a> y <a href="https://en.wikipedia.org/wiki/Golden_Rule" target="_blank" rel="noopener">«Golden Rule»</a>. Wikipedia en español: <a href="https://es.wikipedia.org/wiki/%C3%89tica" target="_blank" rel="noopener">«Ética»</a>, <a href="https://es.wikipedia.org/wiki/Moral" target="_blank" rel="noopener">«Moral»</a> y <a href="https://es.wikipedia.org/wiki/Adolfo_S%C3%A1nchez_V%C3%A1zquez" target="_blank" rel="noopener">«Adolfo Sánchez Vázquez»</a>.'
    ]
  });
})();
