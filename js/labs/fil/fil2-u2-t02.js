/* FIL2-U2-T02 · 2.2 Categorías estéticas (verificación 123)
   HERO: Longino · Burke · Kant · Hugo · Rosenkranz · Bergson · Sánchez Vázquez
   Fuentes comprobadas (sin inventar): programa 2024 de Filosofía II (unidad 2: aprendizajes específicos, estrategia
   «Categorías estéticas» de 6 sesiones, lecturas, exposición de fotografía, evaluación y fuentes; PDF oficial extraído
   con PHP); A. Sánchez Vázquez, «II. El objeto de la Estética», Invitación a la estética (Grijalbo, 1992), tal como lo
   reproduce la Antología de Filosofía de la Olimpiada Universitaria del Conocimiento 2025 (UNAM), que también trae a
   Kant, Crítica del juicio (trad. M. García Morente) y a Cassirer, Antropología filosófica (FCE, 1968, pp. 124-127);
   Aristóteles, Poética II, V, VI y XIII (trad. inglesa de Butcher, Project Gutenberg 1974); Kant, Crítica del juicio
   §23, §25, §28 y §48 (trad. inglesa de Bernard, Project Gutenberg 48433); Bergson, La risa, cap. I (trad. inglesa de
   Brereton y Rothwell, Project Gutenberg 4352); V. Hugo, «Préface» de Cromwell (Wikisource en francés); Wikipedia en
   español: «Fealdad», «Grutesco», «Mijaíl Bajtín», «Coatlicue», «Saturno devorando a su hijo», «El buey desollado»,
   «Victoria alada de Samotracia» y «El grito»; Wikipedia en inglés: «Sublime (philosophy)», «Grotesque»,
   «Karl Rosenkranz», «Henri Bergson», «Observations on the Feeling of the Beautiful and Sublime», «A Survivor from
   Warsaw», «Cromwell (play)» y «A Philosophical Enquiry…». Las traducciones al español de versiones en otras lenguas
   son de esta página. Conserva saltos de línea LF. */
(function () {
  'use strict';
  var T = FIL.svgTexto;
  var RMQ = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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
  function esc1(t) { return String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }
  function en3d(api) { return api.fig.getAttribute('data-modo') === '3d'; }

  /* ======================================================================
     Figura: el mapa de las categorías. Lo estético va al centro: abarca a las demás (Sánchez Vázquez). Alrededor,
     seis categorías en tres ejes de opuestos, cada uno con su fuente:
       lo bello ↔ lo feo («su antítesis», Sánchez Vázquez), lo sublime ↔ lo grotesco («le grotesque au revers du
       sublime», Hugo, 1827) y lo trágico ↔ lo cómico (la tragedia imita a los hombres mejores, la comedia peores que en
       la vida real: Aristóteles, Poética II).
     Cada categoría se colorea cuando el laboratorio le asigna su definición; las que faltan se ven grises y no se
     pueden elegir (así la figura no adelanta las respuestas).
     ====================================================================== */
  var CATS = [
    { id: 'estetico', nombre: 'Lo estético', k: '#0F766E', tx: '#134E4A', pa: '#CCFBF1', ang: null, op: -1 },
    { id: 'bello', nombre: 'Lo bello', k: '#A16207', tx: '#713F12', pa: '#FEF9C3', ang: -90, op: 2 },
    { id: 'feo', nombre: 'Lo feo', k: '#4D7C0F', tx: '#365314', pa: '#ECFCCB', ang: 90, op: 1 },
    { id: 'sublime', nombre: 'Lo sublime', k: '#1D4ED8', tx: '#1E3A8A', pa: '#DBEAFE', ang: -30, op: 6 },
    { id: 'tragico', nombre: 'Lo trágico', k: '#9F1239', tx: '#881337', pa: '#FFE4E6', ang: -150, op: 5 },
    { id: 'comico', nombre: 'Lo cómico', k: '#C2410C', tx: '#7C2D12', pa: '#FFEDD5', ang: 30, op: 4 },
    { id: 'grotesco', nombre: 'Lo grotesco', k: '#7C3AED', tx: '#5B21B6', pa: '#EDE9FE', ang: 150, op: 3 }
  ];
  var EJES = [
    { a: 1, b: 2, txt: 'Lo bello ↔ lo feo: «su antítesis» (Sánchez Vázquez).' },
    { a: 3, b: 6, txt: 'Lo sublime ↔ lo grotesco: «al revés de lo sublime» (Hugo, 1827).' },
    { a: 4, b: 5, txt: 'Lo trágico ↔ lo cómico: mejores o peores que en la vida real (Aristóteles, Poética II).' }
  ];
  var FICHAS = [
    { txt: '«Un universo con múltiples regiones al que pertenece el arte», pero que «no se agota en el arte»: también se da en la naturaleza, en los objetos técnicos y en los productos utilitarios.', fte: 'Sánchez Vázquez, Invitación a la estética, cap. II', pista: 'Es la categoría más amplia: abarca a todas las demás.' },
    { txt: '«Lo que agrada universalmente, sin concepto».', fte: 'Kant, Crítica del juicio, §9', pista: 'Kant la explica en el segundo de sus cuatro momentos.' },
    { txt: '«El alejamiento del canon de belleza», es decir, de lo que una sociedad considera lindo, atractivo o deseable.', fte: 'Wikipedia en español, «Fealdad»', pista: 'Se define por su distancia de otra categoría.' },
    { txt: '«Lo que es absolutamente grande».', fte: 'Kant, Crítica del juicio, §25', pista: 'Kant distingue una versión matemática (la grandeza) y otra dinámica (la fuerza).' },
    { txt: 'La desgracia de alguien «no eminentemente bueno y justo», que cae «no por vicio o maldad, sino por algún error».', fte: 'Aristóteles, Poética, cap. XIII', pista: 'Así describe Aristóteles al héroe que inspira compasión y temor.' },
    { txt: '«Algo mecánico incrustado en lo vivo».', fte: 'Bergson, La risa, cap. I', pista: 'Bergson piensa en la rigidez de una máquina dentro de una persona.' },
    { txt: '«Formas extrañas y deformadas», que provocan a la vez una extrañeza incómoda y compasión.', fte: 'Wikipedia en inglés, «Grotesque»', pista: 'Su nombre viene de las «grutas» de Roma.' }
  ];
  var INFO_C = [
    '<p>Para Sánchez Vázquez, «todo lo bello es estético, no todo lo estético es bello». Fuera de lo bello queda «no sólo su antítesis —lo feo—, sino también lo trágico, lo cómico, lo grotesco, lo monstruoso, lo gracioso, etcétera; es decir, todo lo que, sin ser bello, no deja de ser estético».</p>',
    '<p>Kant: «lo bello es lo que agrada universalmente, sin concepto» (§9). Según el §23, lo bello de la naturaleza se liga a la forma del objeto, que tiene límites. Su opuesto en el mapa es <b>lo feo</b>, «su antítesis».</p>',
    '<p>Para Umberto Eco, «la fealdad debe ser definida a través de la belleza» (citado en Wikipedia). Kant admite que el arte puede describir como bellas cosas que en la naturaleza son feas, salvo lo que provoca asco (§48). Su opuesto es <b>lo bello</b>.</p>',
    '<p>«Llamamos sublime a lo que es absolutamente grande» (§25). Kant ve lo sublime en lo informe, cuando se representa lo ilimitado (§23), y en la naturaleza vista como un poder que no tiene dominio sobre nosotros (§28). Su opuesto, según Hugo, es <b>lo grotesco</b>.</p>',
    '<p>Para Aristóteles, la tragedia imita a los hombres «mejores» que en la vida real (cap. II) y, mediante la compasión y el temor, purga esas emociones (cap. VI). Su héroe cae por un error, no por maldad (cap. XIII). Su opuesto es <b>lo cómico</b>.</p>',
    '<p>La comedia imita a hombres «peores», aunque no del todo malos; lo risible es una parte de lo feo: un defecto que no causa dolor ni destrucción (Poética V). Bergson añade que lo cómico es estrictamente humano. Su opuesto es <b>lo trágico</b>.</p>',
    '<p>El grutesco nació de las pinturas halladas en 1480 en la <i>Domus Aurea</i> de Nerón, en Roma. Con el tiempo, lo grotesco se volvió una categoría estética «en oposición a la categoría de lo sublime» (Wikipedia, «Grutesco»). Hugo: «le grotesque au revers du sublime».</p>'
  ];
  var LAB = { orden: [3, 0, 5, 1, 6, 2, 4], k: 0, hecho: [false, false, false, false, false, false, false], nuevo: -1, errores: 0, todo: false };
  function nHechas() { return LAB.hecho.filter(function (x) { return x; }).length; }
  function geoC(m) {
    return m ? { W: 400, cx: 200, cy: 268, rx: 128, ry: 176, nw: 138, nh: 52, fs: 16, r: 54, mar: 14, fsT: 18, fsS: 16, fsL: 16 }
      : { W: 720, cx: 360, cy: 252, rx: 250, ry: 150, nw: 180, nh: 54, fs: 16, r: 64, mar: 20, fsT: 17, fsS: 15, fsL: 15 };
  }
  function posC(i, G) {
    if (!i) return [G.cx, G.cy];
    var a = CATS[i].ang * Math.PI / 180;
    return [G.cx + G.rx * Math.cos(a), G.cy + G.ry * Math.sin(a)];
  }
  function svgMapa(api) {
    var m = !!(api && api.movil), G = geoC(m), W = G.W, s = '';
    s += T(W / 2, 28, 'El mapa de las categorías estéticas', { s: G.fsT, c: '#334155' });
    s += T(W / 2, 50, 'Lo estético al centro; tres ejes de opuestos', { s: G.fsS, w: 600, c: '#475569' });
    /* ejes (debajo de las categorías): punteados hasta que sus dos extremos están colocados */
    EJES.forEach(function (e, j) {
      var A = posC(e.a, G), B = posC(e.b, G), ok = LAB.hecho[e.a] && LAB.hecho[e.b];
      s += '<line x1="' + A[0].toFixed(1) + '" y1="' + A[1].toFixed(1) + '" x2="' + B[0].toFixed(1) + '" y2="' + B[1].toFixed(1) + '" stroke="' + (ok ? '#475569' : '#94A3B8') + '" stroke-width="' + (ok ? 3 : 2) + '"' + (ok ? '' : ' stroke-dasharray="7 6"') + '/>';
      /* número del eje, a medio camino entre el círculo central y la caja de la categoría */
      var dx = A[0] - G.cx, dy = A[1] - G.cy, L = Math.sqrt(dx * dx + dy * dy);
      var tC = G.r / L, tR = 1 - Math.min(dx ? (G.nw / 2) / Math.abs(dx) : 9, dy ? (G.nh / 2) / Math.abs(dy) : 9), t = (tC + tR) / 2;
      var px = G.cx + dx * t, py = G.cy + dy * t;
      s += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="12" fill="#FFFFFF" stroke="#475569" stroke-width="2"/>';
      s += T(px, py + 5.5, String(j + 1), { s: G.fsL, w: 800, c: '#334155' });
    });
    CATS.forEach(function (c, i) {
      var P = posC(i, G), ve = LAB.hecho[i];
      var o = '<g' + (ve ? ' data-id="' + c.id + '"' : '') + (ve && i === LAB.nuevo && !RMQ ? ' class="fil-pi__nueva"' : '') + '>';
      var fill = ve ? c.pa : '#F1F5F9', st = ve ? c.k : '#94A3B8', dash = ve ? '' : ' stroke-dasharray="6 4"';
      if (!i) {
        o += '<circle cx="' + P[0] + '" cy="' + P[1] + '" r="' + G.r + '" fill="' + fill + '" stroke="' + st + '" stroke-width="2.5"' + dash + '/>';
        o += T(P[0], P[1] + 6, c.nombre, { s: G.fs, c: ve ? c.tx : '#475569' });
      } else {
        var x = P[0] - G.nw / 2, y = P[1] - G.nh / 2;
        o += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + G.nw + '" height="' + G.nh + '" rx="12" fill="' + fill + '" stroke="' + st + '" stroke-width="2"' + dash + '/>';
        o += T(P[0], P[1] + 6, c.nombre, { s: G.fs, c: ve ? c.tx : '#475569' });
      }
      s += o + '</g>';
    });
    /* leyenda de los ejes */
    var y = G.cy + G.ry + G.nh / 2 + 30, xL = G.mar + 30, wL = W - xL - G.mar, lh = G.fsL + 6;
    EJES.forEach(function (e, j) {
      var ls = renglonesPx(e.txt, wL, G.fsL, 600);
      s += '<circle cx="' + (G.mar + 12) + '" cy="' + (y - 5) + '" r="12" fill="#FFFFFF" stroke="#475569" stroke-width="2"/>';
      s += T(G.mar + 12, y + 0.5, String(j + 1), { s: G.fsL, w: 800, c: '#334155' });
      ls.forEach(function (l, q) { s += T(xL, y + q * lh, l, { s: G.fsL, w: 600, c: '#334155', a: 'start' }); });
      y += ls.length * lh + 10;
    });
    var n = nHechas(), lleno = n === 7;
    var txt = lleno ? 'Mapa completo: lo estético abarca a todas; cada categoría tiene enfrente su opuesta.' : 'Asigna las definiciones en el laboratorio: cada categoría se colorea al acertar (' + n + ' de 7).';
    var sw = W - 2 * G.mar, fsS = G.fsL, fl = renglonesPx(txt, sw - 28, fsS, 600), hS = 18 + 2 * (fsS + 5), yS = y + 2;
    s += '<rect x="' + G.mar + '" y="' + yS + '" width="' + sw + '" height="' + hS + '" rx="10" fill="' + (lleno ? '#FDEAEA' : '#FFFFFF') + '" stroke="' + (lleno ? '#C92A2A' : '#CBD5E1') + '" stroke-width="2"/>';
    var y0 = yS + 24 + Math.round((2 - fl.length) * (fsS + 5) / 2);
    fl.forEach(function (l, j) { s += T(W / 2, y0 + j * (fsS + 5), l, { s: fsS, w: 600, c: lleno ? '#991B1B' : '#334155' }); });
    var H = yS + hS + 12;
    var al = 'Mapa de las siete categorías estéticas. Al centro, lo estético. Ejes de opuestos: ' + EJES.map(function (e) { return e.txt; }).join(' ') + ' Categorías con su definición asignada: ' + (n ? CATS.filter(function (c, i) { return LAB.hecho[i]; }).map(function (c) { return c.nombre; }).join(', ') : 'ninguna') + '. ' + txt;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: un disco al centro (lo estético) y seis columnas en hexágono; sobre cada columna se posa una esfera cuando la
     categoría recibe su definición. Los ejes de opuestos son líneas en el piso (punteadas hasta que se completan).
     La etiqueta de la categoría elegida muestra también su opuesta. */
  var G3 = { R: 2.5, alto: 0.9, rc: 0.3, re: 0.3 };
  function p3(i) { if (!i) return [0, 0]; var a = CATS[i].ang * Math.PI / 180; return [G3.R * Math.cos(a), G3.R * Math.sin(a)]; }
  function escenaC(esc, M, api) {
    var RGB = M.color.rgb, d = { cols: [], esf: [], etq: [], ejes: [] };
    esc.agrega(M.caja(7.4, 0.04, 6.4, { color: '#F8FAFC', arista: '#CBD5E1', pos: [0, -0.02, 0], selec: false, capa: -2 }));
    EJES.forEach(function (e) {
      var A = p3(e.a), B = p3(e.b), l = M.linea([[A[0], 0.03, A[1]], [B[0], 0.03, B[1]]], { color: '#94A3B8', ancho: 3, guion: [7, 6], selec: false, capa: -1 });
      d.ejes.push(l); esc.agrega(l);
    });
    CATS.forEach(function (c, i) {
      var P = p3(i), col, esf, e;
      if (!i) {
        col = M.cilindro(1.0, 1.0, 0.36, 32, { id: c.id, color: '#E2E8F0', arista: '#94A3B8', pos: [0, 0.18, 0] });
        esf = null;
        e = M.etiqueta([0, 0.75, 0], c.nombre, { id: c.id, etqColor: RGB('#94A3B8'), etqTexto: '#334155' });
      } else {
        col = M.cilindro(G3.rc, G3.rc, G3.alto, 20, { id: c.id, color: '#E2E8F0', arista: '#94A3B8', pos: [P[0], G3.alto / 2, P[1]] });
        esf = M.esfera(G3.re, 12, 18, { id: c.id, color: c.pa, arista: c.k, pos: [P[0], G3.alto + G3.re, P[1]], visible: false });
        e = M.etiqueta([P[0], G3.alto + 2 * G3.re + 0.25, P[1]], c.nombre, { id: c.id, etqColor: RGB('#94A3B8'), etqTexto: '#334155', guia: [P[0], G3.alto + G3.re, P[1]], guiaR: G3.re });
      }
      d.cols.push(col); d.esf.push(esf); d.etq.push(e);
      esc.agrega(col); if (esf) esc.agrega(esf); esc.agrega(e);
    });
    d.pon = function () {
      CATS.forEach(function (c, i) {
        var ve = LAB.hecho[i], col = d.cols[i], e = d.etq[i], f = d.esf[i];
        col.color = RGB(ve ? (i ? c.pa : c.pa) : '#E2E8F0'); col.arista = RGB(ve ? c.k : '#94A3B8'); col.selec = ve; e.selec = ve;
        if (f) { f.visible = ve; f.selec = ve; f.color = RGB(c.pa); f.arista = RGB(c.k); }
        e.texto = ve && api.sel === c.id && c.op >= 0 ? c.nombre + ' ↔ ' + CATS[c.op].nombre.toLowerCase() : c.nombre;
        e.etqColor = RGB(ve ? c.k : '#94A3B8'); e.etqTexto = ve ? c.tx : '#334155';
      });
      EJES.forEach(function (x, j) { var ok = LAB.hecho[x.a] && LAB.hecho[x.b], l = d.ejes[j]; l.color = RGB(ok ? '#475569' : '#94A3B8'); l.guion = ok ? null : [7, 6]; l.ancho = ok ? 4 : 3; });
    };
    d.corre = function (anima) {
      d.pon();
      var i = LAB.nuevo, y = G3.alto + G3.re;
      if (anima !== false && en3d(api) && !RMQ && i > 0 && LAB.hecho[i]) {
        var f = d.esf[i], P = p3(i); f.pos = [P[0], y + 1.6, P[1]];
        esc.anima(f, { pos: [P[0], y, P[1]] }, 650);
      } else d.esf.forEach(function (f, j) { if (f) { var P = p3(j); f.pos = [P[0], y, P[1]]; } });
      esc.pide();
    };
    d.corre(false);
    esc.datos = d;
  }
  function fijaC(anima) {
    var api = FIL.figs.categorias; if (!api) return;
    if (api.redibuja2d) api.redibuja2d();
    if (api.esc && api.esc.datos) api.esc.datos.corre(anima);
  }
  function modoC(m, api) { if (m === '3d' && api.esc && api.esc.datos) api.esc.datos.corre(false); }
  function selC(id, api) { if (api.esc) { if (api.esc.datos) api.esc.datos.pon(); api.esc.pide(); } }
  function listaC() {
    var hechas = LAB.todo ? [0, 1, 2, 3, 4, 5, 6] : LAB.orden.slice(0, LAB.k);
    if (!hechas.length) return '<p class="fil-di__na">Aquí aparecerá cada categoría con la definición que le asignaste.</p>';
    return '<ol class="fil-pasos2">' + hechas.map(function (i) { var c = CATS[i]; return '<li style="--k:' + c.k + ';--kp:' + c.pa + '"><b>' + c.nombre + '.</b> ' + FICHAS[i].txt + ' <i>(' + FICHAS[i].fte + ')</i></li>'; }).join('') + '</ol>';
  }
  function labMapa(el) {
    el.innerHTML = '<div class="fil-pi fil-ar"><p class="fil-ar__preg" aria-live="polite"></p><div class="fil-pi__ops" role="group" aria-label="Categorías estéticas"></div>' +
      '<div class="fil-pi__acc"><button type="button" class="btn-lab btn-lab--sec" data-a="todo">Mostrar el mapa completo</button><button type="button" class="btn-lab btn-lab--sec" data-a="reset">Reiniciar</button></div>' +
      '<div class="fil-pi__fb" aria-live="polite"></div><div class="fil-ar__calc"></div></div>';
    var ops = el.querySelector('.fil-pi__ops'), preg = el.querySelector('.fil-ar__preg'), fb = el.querySelector('.fil-pi__fb'), calc = el.querySelector('.fil-ar__calc');
    function pinta() {
      ops.innerHTML = CATS.map(function (c, i) { var ya = LAB.hecho[i]; return '<button type="button" class="fil-pi__op' + (ya ? ' bien' : '') + '" data-c="' + i + '" style="--k:' + c.k + '"' + (ya ? ' disabled' : '') + '>' + (ya ? '✓ ' : '') + c.nombre + '</button>'; }).join('');
      if (LAB.k < 7 && !LAB.todo) { var f = FICHAS[LAB.orden[LAB.k]]; preg.innerHTML = '<b>Definición ' + (LAB.k + 1) + ' de 7.</b> ' + f.txt + ' <i>(' + f.fte + ')</i> ¿A qué categoría corresponde?'; }
      else preg.innerHTML = '<b>¡Mapa completo!</b> ' + (LAB.todo ? 'Lo mostraste completo; pulsa «Reiniciar» para intentarlo tú.' : 'Lo completaste con ' + LAB.errores + (LAB.errores === 1 ? ' error.' : ' errores.'));
      calc.innerHTML = listaC();
    }
    function elige(i) {
      if (LAB.k >= 7 || LAB.todo) return;
      var meta = LAB.orden[LAB.k];
      if (i === meta) {
        LAB.hecho[i] = true; LAB.nuevo = i; LAB.k++;
        fb.innerHTML = '<b class="fil-ok">✓ Correcto.</b> ' + INFO_C[i].replace(/<\/?p>/g, '');
        fijaC(true); pinta();
        if (FIL.figs.categorias) FIL.figs.categorias.selecciona(CATS[i].id);
      } else {
        LAB.errores++;
        var b = ops.querySelector('[data-c="' + i + '"]'); if (b) { b.classList.add('mal'); setTimeout(function () { b.classList.remove('mal'); }, 900); }
        fb.innerHTML = '<b class="fil-no">✗ Aún no.</b> Pista: ' + FICHAS[meta].pista;
      }
    }
    function reinicia() {
      var a = [0, 1, 2, 3, 4, 5, 6];
      for (var q = a.length - 1; q > 0; q--) { var j = Math.floor(Math.random() * (q + 1)), t = a[q]; a[q] = a[j]; a[j] = t; }
      LAB.orden = a; LAB.k = 0; LAB.hecho = [false, false, false, false, false, false, false]; LAB.nuevo = -1; LAB.errores = 0; LAB.todo = false; fb.innerHTML = '';
      if (FIL.figs.categorias) FIL.figs.categorias.selecciona(null);
      fijaC(false); pinta();
    }
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-c')) { if (!b.disabled) elige(+b.getAttribute('data-c')); }
      else if (b.getAttribute('data-a') === 'todo') { LAB.hecho = [true, true, true, true, true, true, true]; LAB.k = 7; LAB.nuevo = -1; LAB.todo = true; fb.innerHTML = 'Este es el mapa completo. Revisa abajo la definición de cada categoría.'; fijaC(false); pinta(); }
      else if (b.getAttribute('data-a') === 'reset') reinicia();
    });
    FIL.labs = FIL.labs || {};
    FIL.labs.categorias = { estado: LAB, cats: CATS, fichas: FICHAS, elige: elige, reinicia: reinicia, pinta: pinta, geo: { g3: G3, g2d: geoC } };
    pinta();
  }

  var BS = [{ id: 'bello', nombre: 'Lo bello', color: '#A16207' }, { id: 'sub', nombre: 'Lo sublime', color: '#1D4ED8' }];
  var TC = [{ id: 'tra', nombre: 'Lo trágico', color: '#9F1239' }, { id: 'com', nombre: 'Lo cómico', color: '#C2410C' }];

  FIL.pagina({
    area: 'FIL', color: '#BE185D',
    hero: { pregunta: '¿Lo feo, lo terrible o lo ridículo también pueden ser estéticos?', deco: ['καλόν', 'κάθαρσις', '✦', '¿?', 'grotta', '◇', '∴', '☼'] },
    secciones: [
      {
        id: 'categorias', nav: '1. Categorías', apr: 1, titulo: '¿Qué es una categoría estética?', color: '#0F766E',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: las preguntas del programa', h: 'La estrategia del programa empieza con tres preguntas. Contéstalas en tu cuaderno: ¿Sabes qué es una categoría estética? ¿Qué es lo bello? ¿Puedes identificar cinco objetos estéticos? Guarda tus respuestas: al final de la página las vas a revisar.' },
          { t: 'p', h: 'En la temática 2.2 el programa pide estudiar las «categorías estéticas en torno a lo artístico, lo cultural y lo natural». Sus aprendizajes específicos dicen qué se espera:' },
          { t: 'cita', txt: 'Que el alumnado identifique las categorías estéticas: lo bello, lo feo, lo sublime, lo trágico, lo cómico, lo grotesco, lo estético, entre otros. Que el alumnado aplique las categorías estéticas a ejemplos concretos de obras de arte.', autor: 'CCH-UNAM', obra: 'Programas de Estudio 2024. Filosofía I-II', ref: 'Filosofía II, unidad 2, aprendizajes específicos (p. 48)' },
          { t: 'p', h: 'Una categoría estética es una de esas modalidades de lo estético: una manera distinta de relacionarnos con lo que percibimos. Adolfo Sánchez Vázquez lo explica al preguntarse si la estética puede definirse solo como «ciencia de lo bello». Su respuesta es que no, porque lo bello deja fuera muchas cosas:' },
          { t: 'cita', txt: 'Fuera de él queda lo que no se encuentra en las cosas bellas: no sólo su antítesis —lo feo—, sino también lo trágico, lo cómico, lo grotesco, lo monstruoso, lo gracioso, etcétera; es decir, todo lo que, sin ser bello, no deja de ser estético.', autor: 'Adolfo Sánchez Vázquez', obra: 'Invitación a la estética', ref: 'cap. II, «El objeto de la Estética»', nota: 'Texto reproducido en la Antología de Filosofía de la Olimpiada Universitaria del Conocimiento 2025 (UNAM).' },
          { t: 'nota', k: 'dato', h: '<b>La idea clave.</b> El mismo capítulo lo resume en una frase: «todo lo bello es estético, no todo lo estético es bello». La esfera de lo estético es más amplia que la de lo bello.' },
          { t: 'h', h: 'Lo bello clásico y lo que no cabe en él' },
          { t: 'p', h: 'Sánchez Vázquez da ejemplos. Unas obras son bellas «en sentido clásico o clasicista», como el Partenón, la <i>Victoria de Samotracia</i>, la <i>Gioconda</i> o una sinfonía de Mozart. Otras no caben en ese concepto, y sin embargo nos relacionamos con ellas estéticamente. La tabla reúne algunas, con sus datos:' },
          { t: 'tabla', cab: ['Obra', 'Datos', '¿Lo bello clásico?'], filas: [
            ['<i>Victoria alada de Samotracia</i>', 'Escultura en mármol del siglo II a. C.; está en el Museo del Louvre, en París.', 'Sí: es uno de sus ejemplos de lo bello clásico.'],
            ['<i>Coatlicue</i>', 'Escultura prehispánica hallada el 13 de agosto de 1790 al nivelar la plaza mayor de la Ciudad de México; mide 252 cm y está en el Museo Nacional de Antropología.', 'No cabe en ese concepto, según Sánchez Vázquez.'],
            ['<i>Saturno devorando a su hijo</i>', 'Francisco de Goya, entre 1819 y los años 1820; una de las Pinturas negras de la Quinta del Sordo, hoy en el Museo del Prado.', 'No cabe en ese concepto.'],
            ['<i>El buey desollado</i>', 'Rembrandt, 1655, óleo sobre madera; Museo del Louvre.', 'No cabe en ese concepto.'],
            ['<i>Un superviviente de Varsovia</i>', 'Arnold Schoenberg, 1947: narra la historia de un sobreviviente del gueto de Varsovia, en homenaje a las víctimas del Holocausto.', 'No cabe en ese concepto.']
          ], pie: 'Ejemplos de Sánchez Vázquez, <i>Invitación a la estética</i>, cap. II. Datos de las obras: Wikipedia en español («Victoria alada de Samotracia», «Coatlicue», «Saturno devorando a su hijo», «El buey desollado») y en inglés («A Survivor from Warsaw»).' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '🎨', tit: 'Lo artístico', tag: 'Temática 2.2', color: '#BE185D', h: 'Pintura, escultura, arquitectura, música, literatura: el arte ocupa «un lugar prominente y privilegiado» en el universo estético, pero no es todo.' },
            { ico: '🏺', tit: 'Lo cultural', tag: 'Temática 2.2', color: '#B45309', h: 'Sánchez Vázquez extiende lo estético a la artesanía, la técnica y la industria: a los objetos que «en condiciones determinadas muestran cualidades estéticas».' },
            { ico: '🌋', tit: 'Lo natural', tag: 'Temática 2.2', color: '#0F766E', h: 'También hay cualidades estéticas en lo que existe «en la naturaleza al margen de la praxis humana»: un paisaje, una tormenta, una flor.' }
          ] },
          { t: 'p', h: 'La estrategia del programa dura 12 horas en seis sesiones de dos horas. Esta página sigue el mismo orden: una sección por sesión, con las lecturas de la <i>Invitación a la estética</i> que indica el programa.' },
          { t: 'linea', items: [
            { a: 'Sesión 1', tit: 'Diagnóstico', color: '#0F766E', h: 'Preguntas detonadoras, lluvia de ideas y organización de siete equipos de cinco integrantes. Tarea: tomar fotografías de obras de arte y paisajes.', tag: 'Sección 1' },
            { a: 'Sesión 2', tit: 'Lo estético y lo bello', color: '#A16207', h: 'Lectura: pp. 143-182. Exponen los equipos uno y dos; análisis comparativo.', tag: 'Secciones 1 y 2' },
            { a: 'Sesión 3', tit: 'Lo feo y lo sublime', color: '#1D4ED8', h: 'Lectura: pp. 183-210. Exponen los equipos tres y cuatro.', tag: 'Sección 3' },
            { a: 'Sesión 4', tit: 'Lo trágico y lo cómico', color: '#9F1239', h: 'Lectura: pp. 211-241. Exponen los equipos cinco y seis.', tag: 'Sección 4' },
            { a: 'Sesión 5', tit: 'Lo grotesco', color: '#7C3AED', h: 'Lectura: pp. 243-249. Expone el equipo siete; diálogo de retroalimentación.', tag: 'Sección 5' },
            { a: 'Sesión 6', tit: 'Exposición de fotografía', color: '#BE185D', h: 'El salón se vuelve galería: cada quien aplica una categoría a una fotografía. Tarea: un texto con las siete categorías.', tag: 'Sección 6' }
          ] }
        ]
      },
      {
        id: 'bello', nav: '2. Lo bello', apr: 1, titulo: 'Lo estético y lo bello', color: '#A16207',
        bloques: [
          { t: 'p', h: 'Lo bello es la categoría más antigua. Sánchez Vázquez recuerda que para Platón «lo bello es difícil», y que la pregunta no es «qué cosa es bella, sino qué es lo bello». Resume así la teoría clásica que va de Platón y Aristóteles hasta el siglo XVIII:' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '◇', tit: 'Proporción', tag: 'Platón, El sofista', color: '#A16207', h: '«Nada que sea bello lo es sin proporción», dice Platón, siguiendo a los pitagóricos. Aristóteles agrega la simetría y la extensión, el orden y el límite.' },
            { ico: '⚖', tit: 'Medida y forma', tag: 'Edad Media y Renacimiento', color: '#7C3AED', h: 'La estética medieval insiste en que la belleza es «medida y forma, orden y proporción»; el Renacimiento la define como «consonancia e integración mutua de las partes».' },
            { ico: '🏛', tit: 'En las cosas', tag: 'Objetivismo', color: '#B45309', h: 'Hasta el siglo XVIII, lo bello se piensa como «cualidad de las cosas», independiente de la relación que los hombres mantengan con ellas.' },
            { ico: '👁', tit: 'En quien mira', tag: 'Subjetivismo', color: '#1D4ED8', h: 'Desde el siglo XVIII se desplaza «del objeto al sujeto»: Hume sostiene que la belleza «sólo existe en la mente del que la contempla».' }
          ] },
          { t: 'p', h: 'Sánchez Vázquez no se queda con ninguno de los dos extremos: entiende lo estético «como una relación peculiar entre sujeto y objeto», y no solo lo bello, «sino todo lo estético».' },
          { t: 'cita', txt: 'Lo bello es lo que agrada universalmente, sin concepto.', autor: 'Immanuel Kant', obra: 'Crítica del juicio', ref: '§9 (1790)', nota: 'Traducción de esta página a partir de la versión inglesa de J. H. Bernard. En la página 2.1 están los cuatro momentos de lo bello.' },
          { t: 'h', h: 'Cuando el arte deja la belleza' },
          { t: 'p', h: 'El mismo capítulo muestra que la belleza no siempre ha presidido el arte, y menos en la época contemporánea. Pregunta dónde está la belleza en el cuadro de Edvard Munch en que la figura humana «se deforma hasta hacerse expresión insospechada de un terror sin límites». Esa obra es <i>El grito</i> (1893), que está en la Galería Nacional de Oslo.' },
          { t: 'cita', txt: '«La belleza ha muerto», proclama el dadaísta Tristan Tzara en 1918, reafirmando la sentencia que el poeta Apollinaire había dictado en 1913: «La belleza, ese monstruo, no es eterno.»', autor: 'Adolfo Sánchez Vázquez', obra: 'Invitación a la estética', ref: 'cap. II' },
          { t: 'nota', k: 'ojo', h: '<b>Conclusión del capítulo.</b> Si otros valores estéticos desplazan a lo bello, la estética «no puede definirse como la ciencia de lo bello». Por eso hacen falta las demás categorías.' },
          { t: 'intenta', tit: 'Análisis comparativo: lo estético y lo bello', h: 'La sesión 2 pide un texto comparativo entre ambas categorías. Escribe un párrafo que responda: ¿qué tienen en común?, ¿cuál es más amplia y por qué?, y da un ejemplo de algo estético que no sea bello (puedes usar la tabla de la sección 1).' }
        ]
      },
      {
        id: 'feo-sublime', nav: '3. Lo feo y lo sublime', apr: 1, titulo: 'Lo feo y lo sublime', color: '#1D4ED8',
        bloques: [
          { t: 'h', h: 'Lo feo: definido desde la belleza' },
          { t: 'p', h: 'La Wikipedia en español define la fealdad como «el alejamiento del canon de belleza que es el conjunto de aquellas características que una sociedad considera convencionalmente como lindo, atractivo o deseable, sea en una persona u objeto». Añade que «usualmente indica hacia algo que provoca repulsión o terror», y cita a Umberto Eco: «la fealdad debe ser definida a través de la belleza» (<i>Historia de la fealdad</i>, 2007).' },
          { t: 'p', h: 'Lo feo también tiene filosofía propia. Karl Rosenkranz, un filósofo de tradición hegeliana, publicó en Königsberg, en 1853, la <i>Estética de lo feo</i> (<i>Ästhetik des Häßlichen</i>).' },
          { t: 'cita', txt: 'El arte bello muestra su superioridad en esto: describe como bellas cosas que en la naturaleza pueden ser feas o desagradables. Las Furias, las enfermedades, las devastaciones de la guerra, etc., pueden describirse como muy bellas […]. Solo hay una clase de fealdad que no puede representarse conforme a la naturaleza sin destruir toda satisfacción estética: la que provoca asco.', autor: 'Immanuel Kant', obra: 'Crítica del juicio', ref: '§48', nota: 'Traducción de esta página de la versión inglesa de Bernard.' },
          { t: 'h', h: 'Lo sublime: lo que nos rebasa' },
          { t: 'p', h: 'La Wikipedia en inglés define lo sublime como «la cualidad de una grandeza más allá de toda posibilidad de cálculo, medida o imitación». El primer estudio conocido es el tratado <i>De lo sublime</i>, atribuido a Longino y escrito probablemente en el siglo I d. C., aunque su origen y su autoría son inciertos.' },
          { t: 'p', h: 'En el siglo XVIII, Edmund Burke fue el primer filósofo en sostener que lo sublime y lo bello se excluyen mutuamente (Wikipedia en inglés). En su <i>Indagación</i> de 1757, lo bello es lo bien formado y agradable, y lo sublime lo que tiene el poder de someternos y destruirnos.' },
          { t: 'p', h: 'Kant escribió dos veces sobre el tema. En las <i>Observaciones sobre el sentimiento de lo bello y lo sublime</i> (1764), libro que el programa recomienda, distingue tres clases de sublime: el terrible, el noble y el magnífico. Según la Wikipedia en inglés, ahí el sentimiento de lo sublime nace al ver cumbres de montañas, tormentas furiosas y la noche; el de lo bello, al ver macizos de flores, rebaños que pastan y la luz del día.' },
          { t: 'p', h: 'En la <i>Crítica del juicio</i> (1790) distingue dos formas. El sublime <b>matemático</b> es lo absolutamente grande (§25); el <b>dinámico</b> es la naturaleza vista como un poder que no tiene dominio sobre nosotros (§28):' },
          { t: 'cita', txt: 'Rocas audaces, colgantes y como amenazadoras; nubes de tormenta que se amontonan en el cielo entre relámpagos y truenos; volcanes con toda su violencia destructora; huracanes con su rastro de devastación; el océano sin límites en tempestad; la alta cascada de un río poderoso…', autor: 'Immanuel Kant', obra: 'Crítica del juicio', ref: '§28', nota: 'Traducción de esta página de la versión de Bernard. Kant añade que su vista es tanto más atractiva cuanto más temible, siempre que estemos a salvo.' },
          { t: 'cita', par: true, txt: 'La sublimidad no reside en ningún objeto de la naturaleza, sino solamente en nuestro espíritu, en tanto que podemos tener conciencia de ser superiores a la naturaleza que hay en nosotros, y por esto también a la que hay fuera de nosotros.', autor: 'Immanuel Kant', obra: 'Crítica del juicio', ref: '§28, trad. de Manuel García Morente', nota: 'Así la reproduce la Antología de Filosofía de la Olimpiada Universitaria del Conocimiento 2025 (UNAM).' },
          { t: 'tabla', cab: ['', 'Lo bello', 'Lo sublime'], filas: [
            ['Se encuentra en', 'La forma del objeto, que tiene límites.', 'Un objeto sin forma, en el que se representa lo ilimitado.'],
            ['Satisfacción ligada a', 'La cualidad.', 'La cantidad.'],
            ['Cómo se siente', 'Un sentimiento que impulsa la vida; es compatible con los encantos y el juego de la imaginación.', 'Un placer indirecto: las fuerzas vitales se detienen un momento y luego se desbordan con más fuerza. Más que placer positivo, es admiración o respeto: un «placer negativo».']
          ], pie: 'Kant, <i>Crítica del juicio</i>, §23; traducción de esta página de la versión inglesa de Bernard.' },
          { t: 'clasifica', tit: '¿Bello o sublime?', h: 'Clasifica cada ejemplo según Kant: los de las <i>Observaciones</i> (1764) y los del §28 de la <i>Crítica del juicio</i> (1790).', cats: BS, items: [
            { txt: 'Macizos de flores', cat: 'bello', por: 'Ejemplo de lo bello en las <i>Observaciones</i> (1764).' },
            { txt: 'La noche', cat: 'sub', por: 'Ejemplo de lo sublime en las <i>Observaciones</i>; la luz del día, en cambio, es bella.' },
            { txt: 'Rebaños que pastan', cat: 'bello', por: 'Ejemplo de lo bello en las <i>Observaciones</i>.' },
            { txt: 'Un volcán en erupción', cat: 'sub', por: 'Sublime dinámico (§28): fuerza que, vista a salvo, no tiene dominio sobre nosotros.' },
            { txt: 'La luz del día', cat: 'bello', por: 'Ejemplo de lo bello en las <i>Observaciones</i>.' },
            { txt: 'El océano en tempestad', cat: 'sub', por: 'Sublime dinámico, §28.' }
          ] },
          { t: 'intenta', tit: 'Análisis comparativo: lo feo y lo sublime', h: 'La sesión 3 pide comparar estas dos categorías. Las dos se alejan de lo bello, pero ¿de la misma manera? Escribe un párrafo con un ejemplo de cada una tomado de tus fotografías.' }
        ]
      },
      {
        id: 'tragico-comico', nav: '4. Trágico y cómico', apr: 1, titulo: 'Lo trágico y lo cómico', color: '#9F1239',
        bloques: [
          { t: 'p', h: 'Las dos categorías nacen en el teatro griego, y Aristóteles las define en la <i>Poética</i> comparándolas:' },
          { t: 'cita', txt: 'La comedia busca representar a los hombres peores, y la tragedia mejores que en la vida real.', autor: 'Aristóteles', obra: 'Poética', ref: 'cap. II', nota: 'Traducción de esta página a partir de la versión inglesa de S. H. Butcher (Project Gutenberg).' },
          { t: 'h', h: 'Lo trágico' },
          { t: 'p', h: 'En la página 2.1 viste la definición de tragedia del capítulo VI: imita una acción seria y, mediante la compasión y el temor, purga esas emociones. En el capítulo XIII Aristóteles explica qué héroe la produce. La compasión nace de una desgracia inmerecida; el temor, de la desgracia de alguien como nosotros:' },
          { t: 'cita', txt: 'Queda el personaje intermedio: un hombre que no es eminentemente bueno y justo, y cuya desgracia no se debe al vicio o a la maldad, sino a algún error o flaqueza. Debe ser alguien de gran fama y prosperidad, como Edipo, Tiestes u otros hombres ilustres de esas familias.', autor: 'Aristóteles', obra: 'Poética', ref: 'cap. XIII', nota: 'Traducción de esta página de la versión de Butcher.' },
          { t: 'h', h: 'Lo cómico' },
          { t: 'cita', txt: 'La comedia es, como hemos dicho, imitación de caracteres de tipo inferior, aunque no malos en todo el sentido de la palabra: lo risible es solo una parte de lo feo. Consiste en algún defecto o fealdad que no es doloroso ni destructivo. Por ejemplo, la máscara cómica es fea y deforme, pero no implica dolor.', autor: 'Aristóteles', obra: 'Poética', ref: 'cap. V', nota: 'Traducción de esta página de la versión de Butcher. Observa el vínculo entre lo cómico y lo feo.' },
          { t: 'p', h: 'Henri Bergson publicó en 1900 <i>La risa</i> (<i>Le rire</i>), un trabajo que antes había aparecido en la <i>Revue de Paris</i>. Su tesis principal, según la Wikipedia en inglés, es que la risa es un correctivo que hace posible la vida social: reímos de quien no se adapta a lo que la sociedad exige. Tres ideas del capítulo I:' },
          { t: 'acordeon', items: [
            { tit: '1. Lo cómico es humano', h: '«Lo cómico no existe fuera de lo que es estrictamente humano. Un paisaje puede ser bello, encantador y sublime, o insignificante y feo; nunca será risible.»' },
            { tit: '2. Sin emoción', h: 'Bergson señala la «ausencia de sentimiento» que suele acompañar a la risa: «la indiferencia es su medio natural, pues la risa no tiene mayor enemigo que la emoción».' },
            { tit: '3. Lo mecánico en lo vivo', h: 'Lo cómico es «algo mecánico incrustado en lo vivo»: reímos cuando una persona actúa con la rigidez de un mecanismo.' }
          ] },
          { t: 'nota', k: 'tip', h: '<b>Fuente.</b> Las citas de Bergson son traducción de esta página de la versión inglesa de C. Brereton y F. Rothwell (Project Gutenberg). Kant, en las <i>Observaciones</i> de 1764, relaciona la tragedia con el sentimiento de lo sublime y la comedia con el de lo bello (Wikipedia en inglés).' },
          { t: 'tabla', cab: ['', 'Lo trágico', 'Lo cómico'], filas: [
            ['Imita a', 'Hombres mejores que en la vida real (cap. II).', 'Hombres peores, aunque no del todo malos (caps. II y V).'],
            ['Qué provoca', 'Compasión y temor, que la tragedia purga (cap. VI).', 'Risa ante un defecto que no causa dolor ni destrucción (cap. V).'],
            ['Su personaje', 'Alguien famoso y próspero, como Edipo, que cae por un error (cap. XIII).', 'Alguien con un defecto; la máscara cómica es fea y deforme (cap. V).'],
            ['Con la emoción', 'La busca: por eso el héroe no puede ser un malvado, cuya caída no inspiraría compasión ni temor (cap. XIII).', 'La estorba: «la risa no tiene mayor enemigo que la emoción» (Bergson).']
          ], pie: 'Aristóteles, <i>Poética</i> (trad. de Butcher) y Bergson, <i>La risa</i>, cap. I; traducciones de esta página.' },
          { t: 'cita', par: true, txt: 'A través de sus caracteres y de sus acciones el poeta cómico y el trágico nos revelan su visión de la vida humana en conjunto, su grandeza y flaqueza, su sublimidad y lo que tiene de grotesco.', autor: 'Ernst Cassirer', obra: 'Antropología filosófica', ref: 'FCE, 1968, pp. 124-127', nota: 'Así lo reproduce la Antología de Filosofía de la Olimpiada Universitaria del Conocimiento 2025 (UNAM). Cassirer habla de Eurípides y Shakespeare, de Cervantes y Molière.' },
          { t: 'clasifica', tit: '¿Trágico o cómico?', h: 'Clasifica cada rasgo según la <i>Poética</i> de Aristóteles y <i>La risa</i> de Bergson.', cats: TC, items: [
            { txt: 'Imita a hombres mejores que en la vida real.', cat: 'tra', por: 'Poética, cap. II.' },
            { txt: 'Un defecto o fealdad que no causa dolor.', cat: 'com', por: 'Poética, cap. V.' },
            { txt: 'Un héroe que cae por un error, no por maldad.', cat: 'tra', por: 'Poética, cap. XIII.' },
            { txt: 'Algo mecánico incrustado en lo vivo.', cat: 'com', por: 'Bergson, <i>La risa</i>.' },
            { txt: 'Purga la compasión y el temor.', cat: 'tra', por: 'Poética, cap. VI.' },
            { txt: 'Su mayor enemigo es la emoción.', cat: 'com', por: 'Bergson: la risa no tiene mayor enemigo que la emoción.' }
          ] },
          { t: 'intenta', tit: 'Análisis comparativo: lo trágico y lo cómico', h: 'La sesión 4 pide comparar estas dos categorías. Piensa en una misma situación (por ejemplo, alguien que se cae): ¿qué tendría que pasar para que fuera trágica y qué para que fuera cómica? Usa la tabla para justificar tu respuesta.' }
        ]
      },
      {
        id: 'grotesco', nav: '5. Lo grotesco', apr: 1, titulo: 'Lo grotesco', color: '#7C3AED',
        bloques: [
          { t: 'h', h: 'Una palabra que salió de una gruta' },
          { t: 'p', h: 'Según la Wikipedia en español, el grutesco (del italiano <i>grottesco</i>, y este de <i>grotta</i>, «gruta») es un motivo decorativo derivado de las «cuevas» descubiertas en la Roma del siglo XV. El término se comenzó a usar «a partir del hallazgo, en 1480, de unas salas abovedadas de la <i>Domus Aurea</i> que habían permanecido sepultadas unos diez siglos». La <i>Domus Aurea</i> es el palacio que Nerón hizo construir tras el gran incendio del año 64.' },
          { t: 'p', h: 'Al principio el término era peyorativo: Giorgio Vasari las llamó <i>pitture licenziose e ridicole molto</i>, «pinturas licenciosas y muy ridículas». Con el tiempo, dice la misma fuente, «lo grotesco terminó por definir una categoría estética diferenciada de la idea clásica de belleza, en oposición a la categoría de lo sublime». Un ejemplo es el «Parque de los monstruos» de Bomarzo, en Italia.' },
          { t: 'nota', k: 'dato', h: '<b>Definición.</b> La Wikipedia en inglés llama grotesco a lo que tiene «formas extrañas y deformadas», y a lo que provoca a la vez en el público «una extrañeza incómoda» y «una compasión solidaria».' },
          { t: 'h', h: 'Victor Hugo: lo grotesco junto a lo sublime' },
          { t: 'p', h: 'En 1827 Victor Hugo escribió el drama <i>Cromwell</i>. Su prefacio se considera hoy el manifiesto del movimiento romántico (Wikipedia en inglés). Ahí defiende que el arte moderno debe mezclar lo grotesco con lo sublime:' },
          { t: 'cita', txt: 'Le laid existe à côté du beau, le difforme près du gracieux, le grotesque au revers du sublime.', autor: 'Victor Hugo', obra: 'Prefacio de Cromwell', ref: '1827', nota: '«Lo feo existe junto a lo bello, lo deforme cerca de lo gracioso, lo grotesco al revés de lo sublime.» Traducción de esta página del texto francés de Wikisource.' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '⇄', tit: 'Contraste', tag: 'Hugo, 1827', color: '#7C3AED', h: '«Como medio de contraste, lo grotesco es, a nuestro juicio, la fuente más rica».' },
            { ico: '✧', tit: 'Lo sublime moderno', tag: 'Hugo, 1827', color: '#1D4ED8', h: '«El contacto con lo deforme dio a lo sublime moderno algo más puro»: el contraste hace resaltar lo sublime.' }
          ] },
          { t: 'nota', k: 'tip', h: '<b>Fuente.</b> Las frases de Hugo son traducción de esta página del texto francés del prefacio (Wikisource, edición Ollendorff de 1912).' },
          { t: 'h', h: 'Bajtín: el carnaval' },
          { t: 'p', h: 'Mijaíl Bajtín (1895-1975) estudió lo grotesco en la cultura popular. Su libro <i>La cultura popular en la Edad Media y en el Renacimiento: el contexto de François Rabelais</i> (1941) es, según la Wikipedia en español, «su obra más influyente». En él estudia «la cultura popular carnavalesca y bufa».' },
          { t: 'nota', k: 'ojo', h: '<b>Grotesco y sublime en Kant.</b> En las <i>Observaciones</i> de 1764, Kant cuenta lo aventurero y lo grotesco como variantes del sublime terrible (Wikipedia en inglés). Lo grotesco, entonces, no siempre se ha visto como el simple opuesto de lo sublime.' },
          { t: 'intenta', tit: 'Lo grotesco a tu alrededor', h: 'La sesión 5 cierra la exposición de categorías con lo grotesco y un diálogo de retroalimentación. Busca un ejemplo de lo grotesco en una caricatura, una máscara, un disfraz de carnaval o una película. ¿Qué tiene de extraño o deforme? ¿Provoca risa, miedo o compasión? Escríbelo en tres renglones.' }
        ]
      },
      {
        id: 'galeria', nav: '6. Mapa y galería', apr: 2, titulo: 'El mapa de las categorías y la exposición de fotografía', color: '#BE185D',
        bloques: [
          { t: 'p', h: 'La figura reúne las siete categorías. Lo estético va al centro porque abarca a las demás; alrededor, tres ejes de opuestos, cada uno con su fuente. Empiezan grises: asígnales su definición en el laboratorio y se colorearán. Con el interruptor <b>2D | 3D</b> cambias a un modelo que puedes girar.' },
          { t: 'fig', cfg: { id: 'categorias', titulo: 'El mapa de las categorías estéticas', desc: 'Lo estético al centro y seis categorías en tres ejes de opuestos: lo bello y lo feo, lo sublime y lo grotesco, lo trágico y lo cómico. Cada categoría se colorea cuando el laboratorio le asigna su definición.', items: CATS.map(function (c, i) { return { id: c.id, nombre: c.nombre, color: c.k, info: INFO_C[i] }; }).sort(function (a, b) { return a.nombre < b.nombre ? -1 : 1; }), svg: svgMapa, escena: escenaC, alSeleccionar: selC, alCambiarModo: modoC,
            ayuda: 'Cada categoría se puede elegir cuando ya tiene su definición. En 3D, la elegida muestra también su opuesta.',
            vista: { yaw: 0.5, pitch: 0.48, dist: 9.0, objetivo: [0, 0.6, 0], distMovil: 9.4, pitchMovil: 0.52, objetivoMovil: [0, 0.6, 0], autoGiro: 0, aspecto: 0.6, aspectoTableta: 0.68, aspectoMovil: 0.95 },
            pie: 'Los ejes siguen a Sánchez Vázquez (lo feo como antítesis de lo bello), a Hugo (lo grotesco al revés de lo sublime) y a Aristóteles (tragedia y comedia, <i>Poética</i> II).' } },
          { t: 'lab', tit: 'Laboratorio: asigna cada definición', h: 'Aparecen, una por una, siete definiciones tomadas de las fuentes de esta página. Elige la categoría que corresponde; si aciertas, se colorea en la figura (en 2D y en 3D) y la definición se agrega a la lista.', init: labMapa },
          { t: 'h', h: 'La sexta sesión: el salón se vuelve galería' },
          { t: 'p', h: 'La estrategia cierra con una exposición de fotografía. Desde la primera sesión, cada estudiante toma con su celular fotografías de obras de arte (pintura, escultura, arquitectura) y de paisajes naturales y urbanos, y enmarca cuatro de tamaño carta.' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '🖼', tit: 'Montaje', tag: 'Sesión 6', color: '#BE185D', h: 'Las mesas forman un rectángulo al centro del salón y las sillas van junto a los muros. Las fotografías se colocan sobre las mesas para hacer la museografía.' },
            { ico: '🎤', tit: 'Aplicar una categoría', tag: 'Sesión 6', color: '#1D4ED8', h: 'Cada integrante elige una fotografía de la exposición y, de manera oral frente al grupo, le aplica una categoría estética, en uno a tres minutos.' },
            { ico: '✍', tit: 'Texto final', tag: 'Evaluación', color: '#0F766E', h: 'De tarea, cada quien redacta un texto en el que aplica las siete categorías a obras de la exposición.' }
          ] },
          { t: 'nota', k: 'tip', h: '<b>Cómo se evalúa.</b> El programa evalúa un texto, las fotografías y el video de la sesión. Las exposiciones en equipo se califican con una lista de cotejo y el texto final con una rúbrica (p. 52).' },
          { t: 'intenta', tit: 'Actividad final: la ficha de tu fotografía', h: ['Elige una de tus fotografías y escribe una ficha con cuatro partes: (1) qué se ve y dónde la tomaste; (2) qué categoría le aplicas y con qué definición de esta página; (3) por qué no le aplicas la categoría opuesta del mapa; (4) qué sentiste al mirarla: agrado, admiración, risa, compasión, temor o extrañeza.', 'Por último, vuelve a tus respuestas del principio: ¿puedes nombrar ahora cinco objetos estéticos, y alguno que sea estético sin ser bello?'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Lo estético', q: 'Según Sánchez Vázquez, ¿qué relación hay entre lo bello y lo estético?', ops: ['Todo lo bello es estético, pero no todo lo estético es bello', 'Todo lo estético es bello, pero no todo lo bello es estético', 'Son lo mismo: la estética es la ciencia de lo bello', 'No tienen relación'], ok: 0,
          porOps: ['Exacto: la esfera de lo estético es más amplia que la de lo bello; incluye lo feo, lo trágico, lo cómico, lo grotesco…', 'Es al revés: lo feo es estético y no es bello.', 'Esa es la definición que él critica: deja fuera todo lo estético que no es bello.', 'Lo bello es una de las categorías de lo estético.'],
          pasos: [['Cita:', '«todo lo bello es estético, no todo lo estético es bello» (<i>Invitación a la estética</i>, cap. II).']] },
        { t: 'opcion', tema: 'Lo sublime', q: 'Según el §23 de la <i>Crítica del juicio</i>, ¿en qué se distingue lo sublime de lo bello?', ops: ['Lo bello se liga a la forma con límites; lo sublime se encuentra en lo informe, donde se representa lo ilimitado', 'Lo sublime es siempre una obra de arte; lo bello, siempre natural', 'Lo bello produce miedo; lo sublime, solo alegría', 'No hay diferencia: son dos nombres de lo mismo'], ok: 0,
          porOps: ['Exacto. Por eso la satisfacción en lo bello va ligada a la cualidad, y en lo sublime a la cantidad.', 'Los ejemplos de Kant son sobre todo naturales: volcanes, huracanes, el océano.', 'Es casi al revés: lo sublime implica un «placer negativo», admiración o respeto.', 'Kant señala diferencias notables entre ambos.'],
          pasos: [['§23:', 'bello → forma con límites, cualidad; sublime → lo informe e ilimitado, cantidad.']] },
        { t: 'vf', tema: 'Fuentes', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'Para Bergson, un paisaje puede ser bello o sublime, pero nunca risible.', v: true, por: 'Lo cómico no existe fuera de lo estrictamente humano (<i>La risa</i>, cap. I).' },
          { txt: 'Para Aristóteles, la máscara cómica es fea y deforme, y por eso causa dolor.', v: false, por: 'Es fea y deforme, «pero no implica dolor» (Poética V).' },
          { txt: 'Kant dice que el arte puede representar como bella cualquier fealdad, sin excepción.', v: false, por: 'La excepción es la fealdad que provoca asco (§48).' },
          { txt: 'La palabra «grutesco» viene del italiano <i>grotta</i>, «gruta».', v: true, por: 'Por las salas de la <i>Domus Aurea</i> halladas en Roma en 1480.' }
        ], pasos: [['Recuerda:', 'lo cómico es humano; la máscara no implica dolor; el asco es la excepción; <i>grotta</i> = gruta.']] },
        { t: 'relaciona', tema: 'Autores', q: 'Relaciona cada autor con su idea.', pares: [['Longino', 'El primer estudio conocido de lo sublime'], ['Rosenkranz', 'Estética de lo feo (1853)'], ['Bergson', 'Lo cómico: algo mecánico incrustado en lo vivo'], ['Victor Hugo', 'Lo grotesco al revés de lo sublime'], ['Bajtín', 'La cultura popular carnavalesca en Rabelais']],
          pasos: [['Pista:', '<i>De lo sublime</i> (s. I d. C.); <i>Ästhetik des Häßlichen</i> (1853); <i>La risa</i> (1900); prefacio de <i>Cromwell</i> (1827); libro sobre Rabelais (1941).']] },
        { t: 'ordena', tema: 'Historia', q: 'Ordena del 1 al 7 estas obras, de la más antigua a la más reciente.', mostrar: ['Bergson, <i>La risa</i>', 'Longino, <i>De lo sublime</i>', 'Hugo, prefacio de <i>Cromwell</i>', 'Kant, <i>Crítica del juicio</i>', 'Burke, <i>Indagación</i> sobre lo sublime y lo bello', 'Rosenkranz, <i>Estética de lo feo</i>', 'Kant, <i>Observaciones sobre el sentimiento de lo bello y lo sublime</i>'], orden: [7, 1, 5, 4, 2, 6, 3],
          pasos: [['Fechas:', 'Longino, s. I d. C. → Burke, 1757 → Kant, <i>Observaciones</i>, 1764 → Kant, <i>Crítica del juicio</i>, 1790 → Hugo, 1827 → Rosenkranz, 1853 → Bergson, 1900.']] },
        { t: 'completa', tema: 'Citas', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Kant: llamamos sublime a lo que es absolutamente ______.', r: ['grande'] },
          { l: 'Bergson: lo cómico es algo ______ incrustado en lo vivo.', r: ['mecanico', 'mecánico'] },
          { l: 'Aristóteles: lo risible es una parte de lo ______.', r: ['feo'] }
        ], pasos: [['Kant:', '<i>Crítica del juicio</i>, §25.'], ['Bergson:', '<i>La risa</i>, cap. I: «something mechanical encrusted upon the living».'], ['Aristóteles:', '<i>Poética</i>, cap. V: «the Ludicrous being merely a subdivision of the ugly».']] },
        { t: 'clasifica', tema: 'Bello o sublime', q: 'Clasifica cada ejemplo de Kant.', cats: BS, items: [
          { txt: 'Cumbres de montañas', cat: 'sub' },
          { txt: 'Macizos de flores', cat: 'bello' },
          { txt: 'Huracanes', cat: 'sub' },
          { txt: 'La luz del día', cat: 'bello' }
        ], pasos: [['Fuentes:', 'cumbres y luz del día: <i>Observaciones</i> (1764), según la Wikipedia en inglés; huracanes: <i>Crítica del juicio</i>, §28; macizos de flores: <i>Observaciones</i>.']] },
        { t: 'abierta', tema: 'Juicio', q: 'Elige una fotografía (tuya o de una obra de esta página) y aplícale una categoría estética. Justifica con una fuente y explica por qué no le aplicas su opuesta.', criterios: ['Describí con precisión lo que se ve en la imagen.', 'Nombré una categoría y usé una definición de esta página, con su autor.', 'Expliqué por qué no le aplico la categoría opuesta del mapa.', 'Distinguí lo que siento ante la imagen de lo que la imagen es.'],
          por: 'Respuesta modelo: «Apliqué la categoría de lo sublime a mi foto de una tormenta sobre la ciudad: nubes oscuras y un relámpago encima de los edificios. Kant pone las nubes de tormenta entre los ejemplos del sublime dinámico (§28): una fuerza enorme que, vista a salvo, no tiene dominio sobre nosotros. No le aplico lo grotesco, su opuesto según Hugo, porque no hay formas deformadas ni nada ridículo: hay grandeza. Lo que sentí fue más admiración que agrado: el “placer negativo” del §23».' }
      ]
    },
    glosario: [
      ['Categoría estética', 'Cada una de las modalidades de lo estético: lo bello, lo feo, lo sublime, lo trágico, lo cómico, lo grotesco, entre otras.', 'Programa 2024; Sánchez Vázquez, Invitación a la estética'],
      ['Lo estético', 'Universo con múltiples regiones al que pertenece el arte, pero que no se agota en él: también se da en la naturaleza, la técnica y los objetos de uso. Es más amplio que lo bello.', 'Sánchez Vázquez, Invitación a la estética, cap. II'],
      ['Lo bello', 'Para Kant, lo que agrada universalmente, sin concepto; se liga a la forma del objeto, que tiene límites.', 'Kant, Crítica del juicio, §9 y §23'],
      ['Lo feo', 'El alejamiento del canon de belleza de una sociedad; para Eco, se define a través de la belleza.', 'Wikipedia, «Fealdad»'],
      ['Asco', 'Para Kant, la única fealdad que el arte no puede representar sin destruir toda satisfacción estética.', 'Kant, Crítica del juicio, §48'],
      ['Sublime matemático', 'Lo que es absolutamente grande.', 'Kant, Crítica del juicio, §25'],
      ['Sublime dinámico', 'La naturaleza vista como un poder que no tiene dominio sobre nosotros: volcanes, huracanes, el océano en tempestad.', 'Kant, Crítica del juicio, §28'],
      ['Placer negativo', 'La satisfacción en lo sublime: más que placer positivo, admiración o respeto.', 'Kant, Crítica del juicio, §23'],
      ['Lo trágico', 'Lo propio de la tragedia: imita a hombres mejores que en la vida real y purga la compasión y el temor.', 'Aristóteles, Poética II y VI'],
      ['Héroe trágico', 'Hombre famoso y próspero, no eminentemente bueno y justo, que cae por un error y no por maldad, como Edipo.', 'Aristóteles, Poética XIII'],
      ['Lo cómico', 'Para Aristóteles, la imitación de caracteres inferiores; para Bergson, algo mecánico incrustado en lo vivo, siempre humano.', 'Aristóteles, Poética V; Bergson, La risa'],
      ['Lo risible', 'Una parte de lo feo: un defecto o fealdad que no causa dolor ni destrucción.', 'Aristóteles, Poética V'],
      ['Lo grotesco', 'Lo de formas extrañas y deformadas, que provoca extrañeza incómoda y compasión; para Hugo, está «al revés de lo sublime».', 'Wikipedia, «Grotesque»; Hugo, Prefacio de Cromwell'],
      ['Grutesco', 'Motivo decorativo nombrado por las «grutas»: las salas de la Domus Aurea de Nerón halladas en Roma en 1480.', 'Wikipedia, «Grutesco»'],
      ['Lo carnavalesco', 'En Bajtín, la cultura popular de la risa y el carnaval, que estudió en la obra de Rabelais.', 'Wikipedia, «Mijaíl Bajtín»']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (2024). <a href="https://www.cch.unam.mx/sites/default/files/programas2024/Filosofia_I_y_II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio 2024. Área Histórico-Social. Filosofía I-II</i></a> (Filosofía II, unidad 2: aprendizajes específicos y estrategia «Categorías estéticas», pp. 48-52).',
      'Sánchez Vázquez, A. (1992). «II. El objeto de la Estética», en <i>Invitación a la estética</i>. Grijalbo. Reproducido en UNAM, <a href="https://www.olimpiadas.unam.mx/anteriores/2025/OUC14_AntologiaFIL.pdf" target="_blank" rel="noopener"><i>Antología de Filosofía</i>, Olimpiada Universitaria del Conocimiento 2025</a>, que también reproduce a Kant (<i>Crítica del juicio</i>, trad. de M. García Morente) y a Cassirer (<i>Antropología filosófica</i>, FCE, 1968, pp. 124-127).',
      'Aristóteles. <i>Poetics</i>, trad. de S. H. Butcher, caps. II, V, VI y XIII. <a href="https://www.gutenberg.org/ebooks/1974" target="_blank" rel="noopener">Project Gutenberg, eBook 1974</a>.',
      'Kant, I. <i>Critique of Judgement</i>, trad. de J. H. Bernard (1914), §23, §25, §28 y §48. <a href="https://www.gutenberg.org/ebooks/48433" target="_blank" rel="noopener">Project Gutenberg, eBook 48433</a>. En el programa: Kant, I. (2014). <i>Crítica del juicio</i>. Gredos; y (2008). <i>Observaciones sobre el sentimiento de lo bello y lo sublime</i>. UAM-FCE.',
      'Bergson, H. <i>Laughter: An Essay on the Meaning of the Comic</i>, trad. de C. Brereton y F. Rothwell, cap. I. <a href="https://www.gutenberg.org/ebooks/4352" target="_blank" rel="noopener">Project Gutenberg, eBook 4352</a>.',
      'Hugo, V. (1827). <a href="https://fr.wikisource.org/wiki/Cromwell_-_Pr%C3%A9face" target="_blank" rel="noopener">«Préface» de <i>Cromwell</i></a>. Wikisource (edición Ollendorff, 1912).',
      'Wikipedia en español: <a href="https://es.wikipedia.org/wiki/Fealdad" target="_blank" rel="noopener">«Fealdad»</a>, <a href="https://es.wikipedia.org/wiki/Grutesco" target="_blank" rel="noopener">«Grutesco»</a> y <a href="https://es.wikipedia.org/wiki/Mija%C3%ADl_Bajt%C3%ADn" target="_blank" rel="noopener">«Mijaíl Bajtín»</a>.',
      'Wikipedia en inglés: <a href="https://en.wikipedia.org/wiki/Sublime_(philosophy)" target="_blank" rel="noopener">«Sublime (philosophy)»</a>, <a href="https://en.wikipedia.org/wiki/Observations_on_the_Feeling_of_the_Beautiful_and_Sublime" target="_blank" rel="noopener">«Observations on the Feeling of the Beautiful and Sublime»</a>, <a href="https://en.wikipedia.org/wiki/Grotesque" target="_blank" rel="noopener">«Grotesque»</a>, <a href="https://en.wikipedia.org/wiki/Karl_Rosenkranz" target="_blank" rel="noopener">«Karl Rosenkranz»</a>, <a href="https://en.wikipedia.org/wiki/Henri_Bergson" target="_blank" rel="noopener">«Henri Bergson»</a> y <a href="https://en.wikipedia.org/wiki/Cromwell_(play)" target="_blank" rel="noopener">«Cromwell (play)»</a>.',
      'Datos de las obras: Wikipedia en español, <a href="https://es.wikipedia.org/wiki/Victoria_alada_de_Samotracia" target="_blank" rel="noopener">«Victoria alada de Samotracia»</a>, <a href="https://es.wikipedia.org/wiki/Coatlicue" target="_blank" rel="noopener">«Coatlicue»</a>, <a href="https://es.wikipedia.org/wiki/Saturno_devorando_a_su_hijo" target="_blank" rel="noopener">«Saturno devorando a su hijo»</a>, <a href="https://es.wikipedia.org/wiki/El_buey_desollado" target="_blank" rel="noopener">«El buey desollado»</a> y <a href="https://es.wikipedia.org/wiki/El_grito" target="_blank" rel="noopener">«El grito»</a>; Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/A_Survivor_from_Warsaw" target="_blank" rel="noopener">«A Survivor from Warsaw»</a>.'
    ]
  });
})();
