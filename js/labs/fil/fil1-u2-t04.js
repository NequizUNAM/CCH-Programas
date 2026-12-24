/* FIL1-U2-T04 · 2.4 Argumentación filosófica y toma de decisiones razonables (verificación 121)
   HERO: Aristóteles · J. S. Mill y H. Taylor Mill · Walton y Krabbe · Johnson y Blair · Habermas · Fraser · Mouffe
   Fuentes comprobadas (sin inventar): Aristóteles, Ética nicomáquea III, 3 y Metafísica VII, 7 (trad. inglesa de W. D. Ross)
   y Retórica I, 3-4 (trad. de W. Rhys Roberts), en The Internet Classics Archive (MIT); Stanford Encyclopedia of Philosophy:
   «Practical Reason» (R. J. Wallace y B. Kiesewetter; rev. 2024: §1 y §5), «Aristotle's Ethics» (R. Kraut; rev. 2026: §4,
   §5.2 y §5.3), «Aristotle's Rhetoric» (C. Rapp; rev. 2022: §2), «Argument and Argumentation» (C. Dutilh Novaes y
   M. Lewiński; rev. 2026: §2, §3.2 y §3.3), «Informal Logic» (L. Groarke; rev. 2026: §3.2 y §4.1) y «Fallacies» (H. Hansen;
   rev. 2024: §1 y §3.6); Wikipedia en inglés: «Practical reason» (esquema de Walton, Reed y Macagno, 2008, pp. 94-95, y de
   Atkinson, Bench-Capon y McBurney, 2005) y «Argumentation scheme»; Wikipedia en español: «Frónesis». Programa: edición
   2024 (temática 2.4; propósito, presentación, aprendizajes y bibliografía de la unidad 2). Los ejemplos que no vienen de
   una fuente se marcan como ejemplos para practicar. La balanza de razones es un modelo de esta página, no de las fuentes:
   sus 4096 combinaciones de pesos se comprobaron con PHP, y el encuadre de las dos escenas 3D se calculó con PHP para 1280,
   768 y 390 px. Conserva saltos de línea LF. */
(function () {
  'use strict';
  var T = FIL.svgTexto;
  var RMQ = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  /* parte un texto en renglones de a lo más n caracteres */
  function renglones(t, n) {
    var ws = String(t).split(' '), ls = [], l = '';
    ws.forEach(function (w) { if (l && (l + ' ' + w).length > n) { ls.push(l); l = w; } else l = l ? l + ' ' + w : w; });
    if (l) ls.push(l);
    return ls;
  }
  /* mismos renglones que renglones(t, n), pero parejos: el ancho más chico que no agrega renglones */
  function parejos(t, n) {
    var k = renglones(t, n).length;
    for (var m = Math.ceil(String(t).length / k); m < n; m++) if (renglones(t, m).length === k) return renglones(t, m);
    return renglones(t, n);
  }
  function esc1(t) { return String(t).replace(/"/g, '&quot;'); }
  /* el texto que escribe el alumnado se escapa antes de entrar al SVG o al HTML */
  function limpio(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  /* recorta a n caracteres sin partir palabras (si se puede) y agrega «…» */
  function corta(t, n) {
    t = String(t); if (t.length <= n) return t;
    var c = t.slice(0, n - 1), k = c.lastIndexOf(' ');
    if (k >= n * 0.45) c = c.slice(0, k);
    return c.replace(/[\s,.;:]+$/, '') + '…';
  }
  function minus(t) { t = String(t); return t.charAt(0).toLowerCase() + t.slice(1); }
  function selFig(id, api) { if (api.esc) api.esc.pide(); }

  /* ======================================================================
     Figura 1: el árbol de la deliberación (Aristóteles, Ética nicomáquea III, 3, y Metafísica VII, 7).
     Se da por supuesto el fin y se busca qué se necesita para lograrlo; luego, qué se necesita para eso, hasta llegar a algo
     que está en nuestro poder. «Lo último en el orden del análisis parece ser lo primero en el orden de la generación».
     ====================================================================== */
  var CA = { fin: '#B45309', medio: '#6D28D9', alcance: '#15803D', pensar: '#1D4ED8', hacer: '#C2410C', imp: '#C92A2A' };
  var FA = { fin: '#FEF3C7', medio: '#EDE9FE', alcance: '#DCFCE7', imp: '#FEE2E2' };
  /* tonos de texto sobre los fondos pastel (contraste de 4.5:1 o más, comprobado con PHP) */
  var CT = { fin: '#92400E', medio: '#6D28D9', alcance: '#166534', imp: '#B91C1C' };
  var KICK = { fin: 'Fin', medio: 'Medio', alcance: 'En nuestro poder ✓' };
  var HUECO = ['Tu fin', 'Lo que se necesita para lograrlo', 'Lo que se necesita para eso', 'Lo que puedes hacer tú'];
  /* rótulos 3D de los pasos que aún no se escriben: en PC y en celular */
  var HUECO3 = ['tu fin', 'Medio 1', 'Medio 2', 'Lo que puedes hacer'], HUECO3M = ['tu fin', 'Medio 1', 'Medio 2', 'En tu poder'];
  var ORDEN_A = ['medico', 'residuos', 'propio'];
  var CASOS = {
    medico: { nom: 'El médico (Aristóteles)', pasos: ['Que el paciente sane', 'Un estado uniforme del cuerpo', 'Calor en el cuerpo', 'Producir calor frotando'],
      c3: ['Que el paciente sane', 'Estado uniforme del cuerpo', 'Calor en el cuerpo', 'Producir calor frotando'], corto: ['Sanar', 'Cuerpo uniforme', 'Calor', 'Frotar'],
      src: 'Ejemplo de Aristóteles (<i>Metafísica</i> VII, 7): si el paciente ha de sanar, primero debe haber un estado uniforme del cuerpo; para eso, calor; y el médico «sigue pensando así hasta reducir el asunto a algo último que él mismo puede producir». El calor, dice, lo produce frotando. Traducción propia de la versión inglesa de W. D. Ross.' },
    residuos: { nom: 'La basura del salón (para practicar)', pasos: ['Que la basura del salón se pueda reciclar', 'Separar los residuos al tirarlos', 'Tener un bote para cada tipo de residuo', 'Rotular tres cajas que ya tenemos'],
      c3: ['Reciclar la basura', 'Separar los residuos', 'Un bote por tipo de residuo', 'Rotular tres cajas'], corto: ['Reciclar', 'Separar', 'Botes', 'Rotular cajas'],
      alt: { txt: 'Comprar contenedores nuevos', por: 'Pide dinero que no se puede conseguir', c3: 'Comprar contenedores', corto: 'Comprar' },
      src: 'Ejemplo para practicar. Para tener botes hay dos medios: se elige el más fácil y mejor, y el que pide dinero que no se puede conseguir se abandona, como en el ejemplo de Aristóteles (<i>Ética nicomáquea</i> III, 3).' },
    propio: { nom: 'Tu propio ejemplo', pasos: ['', '', '', ''], alt: { txt: '', por: '' },
      src: 'Tu propio ejemplo. Revisa el último paso: ¿de verdad está en tu poder? Para Aristóteles también cuenta como posible lo que se logra con el esfuerzo de nuestras amistades, porque el principio del movimiento está en nosotros (<i>Ética nicomáquea</i> III, 3). Si no está en tu poder, sigue preguntando qué se necesita.' }
  };
  var AR = { caso: 'medico' };
  /* an: orden del análisis (1 = el fin); ge: orden de la generación (1 = lo que está en nuestro poder) */
  function arbol(k) {
    var C = CASOS[k], N = C.pasos.length;
    var nodos = C.pasos.map(function (t, i) {
      var tt = String(t || '').trim(), vacio = !tt;
      return { t: vacio ? HUECO[i] : tt, vacio: vacio, corto: C.corto ? C.corto[i] : null, c3: C.c3 ? C.c3[i] : null, tipo: i === 0 ? 'fin' : (i === N - 1 ? 'alcance' : 'medio'), an: i + 1, ge: N - i };
    });
    var alt = null;
    if (C.alt && String(C.alt.txt || '').trim()) alt = { txt: String(C.alt.txt).trim(), por: String(C.alt.por || '').trim() || 'No está en nuestro poder', corto: C.alt.corto || null, c3: C.alt.c3 || null };
    return { key: k, C: C, N: N, nodos: nodos, alt: alt, primera: nodos[N - 1].t, completo: nodos.every(function (n) { return !n.vacio; }) };
  }
  /* etiqueta 3D de cada escalón: hasta 26 caracteres en PC y 14 en celular (para no tapar los escalones vecinos) */
  function etq3(A, i, m) {
    var nd = A.nodos[i], base = nd.vacio ? (m ? HUECO3M[i] : HUECO3[i]) : (m ? (nd.corto || corta(nd.t, 14)) : (nd.c3 || corta(nd.t, 26)));
    if (i === 0) return 'Fin: ' + minus(base);
    if (i === A.N - 1) return '✓ ' + base;
    return base;
  }
  var ITEMS_A = [
    { id: 'fin', nombre: 'El fin', color: CA.fin, info: '<p>El fin se da por supuesto: «el médico no delibera si curará, ni el orador si persuadirá» (<i>Ética nicomáquea</i> III, 3). La deliberación empieza en él.</p><p>En 3D es el escalón más alto, el de la bandera.</p>' },
    { id: 'medios', nombre: 'Los medios', color: CA.medio, info: '<p>En cada paso se pregunta qué se necesita para lograr el anterior. Si hay varios medios, se busca cuál lo logra de la manera más fácil y mejor; si hay uno solo, cómo se logra con él y con qué se logra este (III, 3).</p>' },
    { id: 'alcance', nombre: 'Lo que está en nuestro poder', color: CA.alcance, info: '<p>El análisis termina cuando se llega a algo que uno mismo puede hacer: «lo último en el orden del análisis parece ser lo primero en el orden de la generación» (III, 3).</p><p>En 3D es el escalón verde, el más bajo.</p>' },
    { id: 'pensar', nombre: 'Pensar (análisis)', color: CA.pensar, info: '<p>Aristóteles compara a quien delibera con quien analiza una construcción geométrica: va del fin hacia atrás (III, 3). Los números azules dan ese orden.</p><p>En 3D es la línea azul punteada que baja; la bolita la recorre en azul.</p>' },
    { id: 'hacer', nombre: 'Hacer (generación)', color: CA.hacer, info: '<p>Cuando se llega a lo que está en nuestro poder, empieza el hacer, en el orden inverso. En la <i>Metafísica</i> (VII, 7), Aristóteles llama «pensar» a la parte que va del fin hacia atrás y «hacer» a la que parte del último paso del pensamiento.</p><p>Los números naranjas dan ese orden; en 3D es la línea naranja que sube.</p>' },
    { id: 'imposible', nombre: 'Un camino imposible', color: CA.imp, info: '<p>«Si nos topamos con algo imposible, abandonamos la búsqueda; por ejemplo, si se necesita dinero y no se puede conseguir» (<i>Ética nicomáquea</i> III, 3).</p><p>En el ejemplo de la basura, comprar contenedores nuevos es ese camino; en 3D es el bloque rojo con una X.</p>' }
  ];
  function svgArbol(api) {
    var m = !!(api && api.movil), A = arbol(AR.caso), N = A.N, W = m ? 360 : 720, i;
    var x0 = m ? 30 : 150, w = m ? 300 : 330, cx = x0 + w / 2, nCar = m ? 27 : 31, gap = 34;
    var tit = A.C.nom, lt = m ? parejos(tit, 28) : [tit];
    var s = lt.map(function (l, j) { return T(W / 2, 24 + j * 20, l, { s: 15.5, c: '#334155' }); }).join('');
    var yl = 24 + lt.length * 20 + 6;
    var bol = function (x, y, n, col) { return '<circle cx="' + x + '" cy="' + y + '" r="12" fill="' + col + '"/>' + T(x, y + 5, String(n), { s: 13.5, c: '#FFFFFF' }); };
    var gP = '<g data-id="pensar">', gH = '<g data-id="hacer">', gF = '<g data-id="fin">', gM = '<g data-id="medios">', gA = '<g data-id="alcance">', gI = '', nota = '';
    if (m) {
      gP += bol(42, yl + 4, 1, CA.pensar) + T(60, yl + 9, 'orden del análisis (pensar)', { s: 13.5, c: CA.pensar, a: 'start' });
      gH += bol(42, yl + 32, 1, CA.hacer) + T(60, yl + 37, 'orden de la generación (hacer)', { s: 13.5, c: CA.hacer, a: 'start' });
    } else {
      gP += bol(166, yl + 4, 1, CA.pensar) + T(184, yl + 9, 'orden del análisis (pensar)', { s: 13.5, c: CA.pensar, a: 'start' });
      gH += bol(426, yl + 4, 1, CA.hacer) + T(444, yl + 9, 'orden de la generación (hacer)', { s: 13.5, c: CA.hacer, a: 'start' });
    }
    var y0 = yl + (m ? 58 : 32);
    var ls = A.nodos.map(function (nd) { return parejos(nd.t, nCar); });
    var hs = ls.map(function (l) { return Math.max(60, 52 + 17 * (l.length - 1)); });
    var ys = [], yy = y0;
    for (i = 0; i < N; i++) { ys.push(yy); yy += hs[i] + gap; }
    var defs = '<defs>' + [['p', CA.pensar], ['h', CA.hacer], ['x', CA.imp]].map(function (q) { return '<marker id="fil-ar-' + q[0] + '" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="' + q[1] + '"/></marker>'; }).join('') + '</defs>';
    A.nodos.forEach(function (nd, j) {
      var col = CA[nd.tipo], y = ys[j], h = hs[j];
      var g = '<rect x="' + x0 + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + FA[nd.tipo] + '" stroke="' + col + '" stroke-width="' + (nd.tipo === 'alcance' ? 2.6 : 2) + '"' + (nd.vacio ? ' stroke-dasharray="6 4"' : '') + '/>' +
        T(x0 + 42, y + 20, KICK[nd.tipo], { s: 13.5, c: CT[nd.tipo], a: 'start' }) +
        ls[j].map(function (l, q) { return T(x0 + 42, y + 40 + q * 17, limpio(l), { s: 14, c: nd.vacio ? '#475569' : '#0F172A', a: 'start', w: 600, extra: nd.vacio ? ' font-style="italic"' : '' }); }).join('');
      if (nd.tipo === 'fin') gF += g; else if (nd.tipo === 'alcance') gA += g; else gM += g;
      gP += bol(x0 + 20, y + h / 2, nd.an, CA.pensar);
      gH += bol(x0 + w - 20, y + h / 2, nd.ge, CA.hacer);
      if (j < N - 1) {
        var ya = y + h, yb = ys[j + 1];
        gP += '<line x1="' + (cx - 12) + '" y1="' + (ya + 3) + '" x2="' + (cx - 12) + '" y2="' + (yb - 3) + '" stroke="' + CA.pensar + '" stroke-width="2.4" stroke-dasharray="5 4" marker-end="url(#fil-ar-p)"/>';
        gH += '<line x1="' + (cx + 12) + '" y1="' + (yb - 3) + '" x2="' + (cx + 12) + '" y2="' + (ya + 3) + '" stroke="' + CA.hacer + '" stroke-width="2.4" marker-end="url(#fil-ar-h)"/>';
        if (!m) {
          gP += T(x0 - 12, ya + gap / 2 + 5, '¿qué se necesita?', { s: 13.5, c: CA.pensar, a: 'end' });
          /* con otro medio, el último «se hace» quedaría sobre su recuadro */
          if (!(A.alt && j === N - 2)) gH += T(x0 + w + 12, ya + gap / 2 + 5, 'se hace', { s: 13.5, c: CA.hacer, a: 'start' });
        }
      }
    });
    var yL3 = ys[N - 1], hL3 = hs[N - 1], yF0 = yL3 + hL3;
    if (A.alt) {
      var la = parejos(A.alt.txt, m ? 36 : 22), lp = parejos(A.alt.por, m ? 40 : 24), ha = 36 + 17 * la.length + 16 * lp.length, xa, wa, yaa;
      if (m) { xa = x0; wa = w; yaa = yF0 + 30; } else { xa = 510; wa = 200; yaa = Math.round(yL3 + hL3 / 2 - ha / 2); }
      var tx = xa + 12, yt = yaa + 20, yM = ys[N - 2] + hs[N - 2] / 2;
      gI = '<g data-id="imposible"><rect x="' + xa + '" y="' + yaa + '" width="' + wa + '" height="' + ha + '" rx="12" fill="' + FA.imp + '" stroke="' + CA.imp + '" stroke-width="2" stroke-dasharray="7 4"/>' +
        T(tx, yt, 'Otro medio ✗', { s: 13.5, c: CT.imp, a: 'start' }) +
        la.map(function (l, q) { return T(tx, yt + 20 + q * 17, limpio(l), { s: 14, c: '#0F172A', a: 'start', w: 600 }); }).join('') +
        lp.map(function (l, q) { return T(tx, yt + 22 + la.length * 17 + q * 16, limpio(l), { s: 13.5, c: '#991B1B', a: 'start', w: 600 }); }).join('');
      gI += m ? '<path d="M' + (x0 + w) + ' ' + yM + ' H' + (x0 + w + 16) + ' V' + (yaa + ha / 2) + ' H' + (x0 + w + 3) + '" fill="none" stroke="' + CA.imp + '" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#fil-ar-x)"/>'
        : '<path d="M' + (x0 + w) + ' ' + yM + ' H' + (xa + wa / 2) + ' V' + (yaa - 3) + '" fill="none" stroke="' + CA.imp + '" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#fil-ar-x)"/>';
      gI += '<title>' + limpio('Otro medio: ' + A.alt.txt + '. ' + A.alt.por + '.') + '</title></g>';
      yF0 = Math.max(yF0, yaa + ha);
    } else if (!m) {
      nota = T(x0 + w + 16, yL3 + hL3 / 2 - 4, 'Aquí termina el análisis', { s: 13.5, c: CA.alcance, a: 'start' }) + T(x0 + w + 16, yL3 + hL3 / 2 + 14, 'y empieza el hacer.', { s: 13.5, c: CA.alcance, a: 'start' });
    }
    var r1 = 'Primera acción: ' + A.primera, r2 = 'Lo último del análisis (paso ' + N + ') es lo primero que se hace (paso 1).';
    var yF = yF0 + 32, pie, H;
    if (m) {
      var l1 = parejos(r1, 34), l2 = parejos(r2, 40);
      pie = l1.map(function (l, q) { return T(W / 2, yF + q * 20, limpio(l), { s: 15, c: '#C92A2A' }); }).join('') + l2.map(function (l, q) { return T(W / 2, yF + l1.length * 20 + 4 + q * 19, l, { s: 14, c: '#334155', w: 600 }); }).join('');
      H = yF + l1.length * 20 + 4 + (l2.length - 1) * 19 + 16;
    } else {
      var l1p = parejos(r1, 70);
      pie = l1p.map(function (l, q) { return T(W / 2, yF + q * 21, limpio(l), { s: 15.5, c: '#C92A2A' }); }).join('') + T(W / 2, yF + l1p.length * 21 + 4, r2, { s: 14.5, c: '#334155', w: 600 });
      H = yF + l1p.length * 21 + 4 + 16;
    }
    var al = 'Árbol de la deliberación. ' + A.nodos.map(function (nd) { return nd.an + '. ' + KICK[nd.tipo].replace(' ✓', '') + ': ' + nd.t; }).join('; ') + '. ' + (A.alt ? 'Otro medio: ' + A.alt.txt + ' (' + A.alt.por + '); se abandona. ' : '') + r1 + '. ' + r2;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(limpio(al)) + '">' + defs +
      '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + nota +
      gF + '<title>Fin</title></g>' + gM + '<title>Medios</title></g>' + gA + '<title>En nuestro poder</title></g>' + gI +
      gP + '<title>Pensar (análisis)</title></g>' + gH + '<title>Hacer (generación)</title></g>' + pie + '</svg>';
  }
  /* 3D: una escalera de cuatro escalones (del fin, arriba, a lo que está en nuestro poder, abajo). La línea azul punteada
     baja (pensar) y la naranja sube (hacer); una bolita recorre las dos. Encuadre calculado con PHP. */
  function escenaArbol(esc, M, api) {
    var m = !!(api && api.movil), RGB = M.color.rgb, d = {};
    var X = m ? [-1.62, -0.54, 0.54, 1.62] : [-2.7, -0.9, 0.9, 2.7], BW = m ? 0.95 : 1.5, BD = m ? 1.2 : 1.6, HB = m ? [1.9, 1.35, 0.8, 0.25] : [2.0, 1.45, 0.9, 0.35];
    d.X = X; d.HB = HB; d.BW = BW; d.BD = BD;
    esc.agrega(M.caja(m ? 4.4 : 7.4, 0.06, m ? 3.3 : 4.3, { color: '#F1F5F9', arista: '#CBD5E1', pos: [0, -0.03, m ? 0.4 : 0.5], selec: false, capa: -2 }));
    var IDS = ['fin', 'medios', 'medios', 'alcance'], TI = ['fin', 'medio', 'medio', 'alcance'];
    d.pasos = X.map(function (x, i) {
      var b = M.caja(BW, HB[i], BD, { id: IDS[i], pos: [x, HB[i] / 2, 0], color: FA[TI[i]], arista: CA[TI[i]], capa: -1, textos: [null, null, null, null, String(i + 1), null], textoColor: CA.pensar, textoAlto: Math.min(m ? 0.2 : 0.28, HB[i] * 0.62) });
      esc.agrega(b); return b;
    });
    var fh = m ? 0.62 : 0.8, fw = m ? 0.4 : 0.5;
    d.bandera = M.grupo([
      M.cilindro(0.03, 0.03, fh, 10, { pos: [0, fh / 2, 0], color: '#94A3B8', arista: '#475569' }),
      M.caja(fw, fw * 0.6, 0.03, { pos: [fw / 2 + 0.03, fh - fw * 0.3, 0], color: '#FCD34D', arista: '#B45309' })
    ], { id: 'fin', pos: [X[0] - BW * 0.3, HB[0], -BD * 0.3] });
    esc.agrega(d.bandera);
    /* las dos rutas: saltos parabólicos de escalón en escalón (se libra cada borde) */
    var hop = m ? 0.3 : 0.34;
    function ruta(z) {
      var P = [[X[0] - BW * 0.18, HB[0] + 0.06, z]];
      for (var i = 0; i < 3; i++) {
        var ax = X[i] + BW * 0.1, ay = HB[i] + 0.06, bx = X[i + 1] - BW * 0.1, by = HB[i + 1] + 0.06;
        for (var k = 0; k <= 10; k++) { var t = k / 10; P.push([ax + (bx - ax) * t, ay + (by - ay) * t + 4 * hop * t * (1 - t), z]); }
      }
      P.push([X[3] + BW * 0.18, HB[3] + 0.06, z]);
      return P;
    }
    d.rP = ruta(-BD * 0.2); d.rH = ruta(BD * 0.2).reverse();
    d.lP = M.linea(d.rP, { id: 'pensar', color: CA.pensar, ancho: 2.6, guion: [7, 5], flecha: true });
    d.lH = M.linea(d.rH, { id: 'hacer', color: CA.hacer, ancho: 2.6, flecha: true });
    esc.agrega(d.lP, d.lH);
    /* el camino imposible (solo en el ejemplo de la basura o si se escribe uno propio) */
    var za = BD / 2 + (m ? 0.6 : 0.78), wa = BW * 0.9, ha = 0.22, da = m ? 0.62 : 0.8, lx = Math.min(wa, da) * 1.05;
    d.alt = M.grupo([
      M.caja(wa, ha, da, { pos: [0, ha / 2, 0], color: FA.imp, arista: CA.imp }),
      M.caja(lx, 0.05, 0.07, { pos: [0, ha + 0.03, 0], rot: [0, Math.PI / 4, 0], color: '#DC2626', arista: '#991B1B' }),
      M.caja(lx, 0.05, 0.07, { pos: [0, ha + 0.03, 0], rot: [0, -Math.PI / 4, 0], color: '#DC2626', arista: '#991B1B' })
    ], { id: 'imposible', pos: [X[3], 0, za] });
    d.altL = M.linea([[X[2] + BW * 0.3, HB[2] + 0.04, BD / 2 - 0.08], [X[3] - wa * 0.2, ha + 0.12, za - da / 2]], { id: 'imposible', color: CA.imp, ancho: 2.2, guion: [5, 5], flecha: true });
    esc.agrega(d.alt, d.altL);
    d.etq = X.map(function (x, i) { var e = M.etiqueta([x, HB[i] + (i ? 0.42 : (m ? 0.95 : 1.12)), 0], '', { id: IDS[i], etqColor: RGB(CA[TI[i]]) }); esc.agrega(e); return e; });
    /* el rótulo va en el piso, frente al bloque, para no tapar el número del escalón 4 (posición comprobada con PHP) */
    d.etqI = M.etiqueta([X[3], 0.02, za + da / 2 + 0.3], '', { id: 'imposible', etqColor: RGB(CA.imp) });
    esc.agrega(d.etqI);
    /* la bolita: baja en azul (2.8 s), se pasa a la ruta naranja en verde (0.4 s), sube en naranja (2.8 s) y vuelve a la azul en ámbar (0.4 s) */
    var rb = m ? 0.1 : 0.13;
    function largos(P) { var L = [0]; for (var i = 1; i < P.length; i++) L.push(L[i - 1] + Math.sqrt(Math.pow(P[i][0] - P[i - 1][0], 2) + Math.pow(P[i][1] - P[i - 1][1], 2) + Math.pow(P[i][2] - P[i - 1][2], 2))); return L; }
    d.LP = largos(d.rP); d.LH = largos(d.rH);
    function sobre(P, L, u) {
      var t = Math.max(0, Math.min(1, u)) * L[L.length - 1];
      for (var i = 1; i < P.length; i++) if (t <= L[i] || i === P.length - 1) { var f = L[i] > L[i - 1] ? Math.min(1, (t - L[i - 1]) / (L[i] - L[i - 1])) : 1; return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * f, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * f + rb, P[i - 1][2] + (P[i][2] - P[i - 1][2]) * f]; }
      return P[P.length - 1];
    }
    function mezcla(a, b, f) { return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; }
    d.bola = M.esfera(rb, 8, 14, { color: CA.pensar, pos: sobre(d.rP, d.LP, 0), selec: false, capa: 1 });
    esc.agrega(d.bola);
    d.lleva = function (u) {
      var c = u * 6.4, col, p;
      if (c < 2.8) { p = sobre(d.rP, d.LP, c / 2.8); col = CA.pensar; }
      else if (c < 3.2) { p = mezcla(sobre(d.rP, d.LP, 1), sobre(d.rH, d.LH, 0), (c - 2.8) / 0.4); col = CA.alcance; }
      else if (c < 6.0) { p = sobre(d.rH, d.LH, (c - 3.2) / 2.8); col = CA.hacer; }
      else { p = mezcla(sobre(d.rH, d.LH, 1), sobre(d.rP, d.LP, 0), (c - 6.0) / 0.4); col = '#F59E0B'; }
      d.bola.pos = p;
      if (d.colB !== col) { d.colB = col; d.bola.color = RGB(col); }
    };
    d.fija = function () {
      var A = arbol(AR.caso), hay = !!A.alt;
      d.etq.forEach(function (e, i) { e.texto = etq3(A, i, m); });
      d.alt.visible = hay; d.altL.visible = hay; d.etqI.visible = hay;
      d.etqI.texto = hay ? '✗ ' + (m ? (A.alt.corto || corta(A.alt.txt, 12)) : (A.alt.c3 || corta(A.alt.txt, 26))) : '';
      esc._registra(); esc.pide();
    };
    d.t0 = null;
    esc.cada(function (t) {
      if (RMQ) return;
      if (d.t0 === null) d.t0 = t;
      d.lleva(((t - d.t0) % 6.4) / 6.4);
    });
    d.lleva(RMQ ? 3.0 / 6.4 : 0);
    d.fija();
    esc.datos = d;
  }
  /* Laboratorio: tres ejemplos (uno de Aristóteles, uno para practicar y uno propio); pasos con su color y el resultado en rojo */
  function cadena(A, rev) {
    var ns = rev ? A.nodos.slice().reverse() : A.nodos;
    return ns.map(function (nd) { return '<span class="fil-ln__f"><b class="' + (rev ? 'k-hac' : 'k-pen') + '">' + (rev ? nd.ge : nd.an) + '.</b>&nbsp;<span class="k-' + nd.tipo + '">' + limpio(nd.t) + '</span></span>'; }).join(' → ');
  }
  function calculoArbol(A) {
    var N = A.N, h = '<ol class="fil-pasos2">', ult = A.nodos[N - 1];
    h += '<li data-k="d"><b>Datos.</b> El fin: <b class="k-fin">' + limpio(A.nodos[0].t) + '</b>. Sobre el fin no se delibera: se da por supuesto (<i>Ética nicomáquea</i> III, 3).</li>';
    h += '<li data-k="f"><b>Regla de Aristóteles.</b> Pregunta qué se necesita para lograr el fin; después, qué se necesita para eso, hasta llegar a algo que esté en tu poder. Si hay varios medios, elige el más fácil y mejor; si te topas con algo imposible, abandona ese camino.</li>';
    h += '<li data-k="c"><b>Pensar (análisis).</b> Cada flecha se lee «para eso se necesita»: ' + cadena(A, false) + '</li>';
    h += '<li data-k="v"><b>Comprueba.</b> ' + (A.completo ? '¿El último paso está en nuestro poder? <b class="k-alcance">Sí</b>: «' + limpio(ult.t) + '». Ahí termina el análisis.' : 'Escribe los cuatro pasos y pregúntate si el último de verdad está en tu poder.') +
      (A.alt ? ' El otro medio, <b class="k-x">' + limpio(A.alt.txt) + '</b>, se abandona: ' + limpio(minus(A.alt.por)) + '.' : '') + '</li>';
    h += '<li data-k="c"><b>Hacer (generación).</b> En el orden inverso; cada flecha se lee «y con eso se logra»: ' + cadena(A, true) + '</li>';
    h += '<li data-k="r"><b>Resultado.</b> <span class="fil-fr__res">' + (A.completo ? 'Primera acción: ' + limpio(ult.t) + '. Lo último del análisis (paso ' + N + ') es lo primero que se hace (paso 1).' : 'Cuando completes los cuatro pasos, tu primera acción será el último paso del análisis.') + '</span></li>';
    return h + '</ol>';
  }
  function labArbol(el) {
    var ETQ = ['Fin: ¿qué quieres lograr?', 'Medio 1: ¿qué se necesita para lograrlo?', 'Medio 2: ¿qué se necesita para eso?', 'En tu poder: ¿qué puedes hacer tú?'];
    var campos = ETQ.map(function (t, i) { return '<label class="fil-ar4__c"><span>' + t + '</span><input type="text" maxlength="70" data-p="' + i + '" placeholder="' + HUECO[i] + '" autocomplete="off"></label>'; }).join('') +
      '<label class="fil-ar4__c fil-ar4__c--x"><span>Otro medio imposible (opcional)</span><input type="text" maxlength="60" data-x="txt" placeholder="Por ejemplo: comprar algo muy caro" autocomplete="off"></label>' +
      '<label class="fil-ar4__c fil-ar4__c--x"><span>¿Por qué es imposible?</span><input type="text" maxlength="60" data-x="por" placeholder="Por ejemplo: pide dinero que no hay" autocomplete="off"></label>';
    el.innerHTML = '<div class="fil-ar4"><div class="fil-ln__rs" role="group" aria-label="Ejemplo de deliberación">' +
      ORDEN_A.map(function (k) { return '<button type="button" class="btn-lab btn-lab--sec" data-c="' + k + '" aria-pressed="false">' + CASOS[k].nom + '</button>'; }).join('') +
      '</div><div class="fil-ar4__propio" hidden>' + campos + '</div><div class="fil-ar4__caja"><p class="fil-ln__t fil-ar4__t"></p><ol class="fil-ar4__lista"></ol><p class="fil-ar4__src"></p></div><div class="fil-ar4__calc" aria-live="polite"></div></div>';
    var calc = el.querySelector('.fil-ar4__calc');
    function pinta() {
      var A = arbol(AR.caso);
      [].forEach.call(el.querySelectorAll('[data-c]'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-c') === AR.caso ? 'true' : 'false'); });
      el.querySelector('.fil-ar4__propio').hidden = AR.caso !== 'propio';
      el.querySelector('.fil-ar4__t').innerHTML = limpio(A.C.nom);
      el.querySelector('.fil-ar4__lista').innerHTML = A.nodos.map(function (nd) { return '<li' + (nd.vacio ? ' class="vacio"' : '') + '><b class="k-' + nd.tipo + '">' + KICK[nd.tipo] + '.</b> ' + limpio(nd.t) + '</li>'; }).join('') +
        (A.alt ? '<li class="x"><b class="k-x">Otro medio ✗.</b> ' + limpio(A.alt.txt) + ': ' + limpio(minus(A.alt.por)) + '.</li>' : '');
      el.querySelector('.fil-ar4__src').innerHTML = A.C.src;
      calc.innerHTML = calculoArbol(A);
    }
    function aplica() {
      var api = FIL.figs.arbol;
      if (api) { if (api.redibuja2d) api.redibuja2d(); if (api.esc && api.esc.datos) api.esc.datos.fija(); }
      pinta();
    }
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-c]'); if (!b || !el.contains(b)) return;
      AR.caso = b.getAttribute('data-c'); aplica();
      if (AR.caso === 'propio') { var p0 = el.querySelector('[data-p="0"]'); if (p0 && !p0.value) p0.focus(); }
    });
    el.addEventListener('input', function (ev) {
      var t = ev.target, C = CASOS.propio;
      if (t.hasAttribute('data-p')) C.pasos[+t.getAttribute('data-p')] = t.value;
      else if (t.hasAttribute('data-x')) C.alt[t.getAttribute('data-x')] = t.value;
      else return;
      if (AR.caso === 'propio') aplica();
    });
    FIL.labs = FIL.labs || {};
    FIL.labs.arbol = { estado: AR, arbol: arbol, casos: CASOS, orden: ORDEN_A, pinta: pinta, aplica: aplica, calculo: calculoArbol, etq3: etq3 };
    pinta();
  }

  /* ======================================================================
     Figura 2: la balanza de razones (razones a favor y en contra; «sopesar» razones, Wallace y Kiesewetter, SEP, §1).
     Modelo de esta página, no de las fuentes: cada razón pesa de 0 a 3; diferencia = suma a favor − suma en contra; la viga
     gira 4° por cada punto de diferencia, hasta 20°.
     ====================================================================== */
  var RAZ = {
    q: '¿Organizamos una jornada de limpieza en el plantel el sábado?',
    f: ['Mejora un espacio que usamos todos los días', 'Fomenta la convivencia del grupo', 'La asamblea del grupo la propuso'],
    c: ['Hay quien trabaja los sábados', 'Faltan guantes y bolsas', 'Puede llover'],
    fc: ['Espacio', 'Convivencia', 'Asamblea'], cc: ['Trabajo', 'Material', 'Lluvia']
  };
  var KF = ['#1D4ED8', '#0E7490', '#4338CA'], KC = ['#C2410C', '#B45309', '#A16207'], CF = '#1D4ED8', CC = '#C2410C';
  var BA = { f: [3, 2, 1], c: [2, 2, 1] };
  var PRE_B = [{ n: 'Pesos iniciales', f: [3, 2, 1], c: [2, 2, 1] }, { n: 'Todas pesan 1', f: [1, 1, 1], c: [1, 1, 1] }, { n: 'Las objeciones pesan 3', f: [3, 2, 1], c: [3, 3, 3] }];
  function suma(a) { return a.reduce(function (s, x) { return s + x; }, 0); }
  function pesa(f, c) {
    var sf = suma(f), sc = suma(c), dd = sf - sc;
    return { sf: sf, sc: sc, d: dd, ang: Math.max(-5, Math.min(5, dd)) * 4, lado: dd > 0 ? 'favor' : (dd < 0 ? 'contra' : 'equilibrio') };
  }
  function fD(x) { return x > 0 ? '+' + x : (x < 0 ? '−' + (-x) : '0'); }
  function veredictoB(P) { return P.lado === 'favor' ? 'La balanza se inclina a favor (' + fD(P.d) + ').' : (P.lado === 'contra' ? 'La balanza se inclina en contra (' + fD(P.d) + ').' : 'La balanza queda en equilibrio (0).'); }
  var ITEMS_B = [
    { id: 'favor', nombre: 'Razones a favor', color: CF, info: '<p>Las consideraciones que hablan a favor de la acción. En la razón práctica, quien delibera evalúa y sopesa sus razones para actuar: las que hablan a favor y en contra de las opciones que tiene (Wallace y Kiesewetter, SEP).</p><p>En el modelo, cada razón pesa de 0 a 3.</p>' },
    { id: 'contra', nombre: 'Razones en contra', color: CC, info: '<p>Las consideraciones que hablan en contra. Muchas son objeciones: responderlas es parte del «nivel dialéctico» de un argumento, que sopesa puntos de vista alternativos (Johnson, 2000, en Groarke, SEP).</p>' },
    { id: 'fiel', nombre: 'El fiel de la balanza', color: '#334155', info: '<p>El fiel es la aguja que marca hacia dónde se inclina la balanza. En el modelo, la viga gira 4° por cada punto de diferencia, hasta 20°.</p><p>Es un modelo de esta página: las fuentes hablan de «sopesar» razones, pero no dan una fórmula.</p>' },
    { id: 'diferencia', nombre: 'La diferencia', color: '#C92A2A', info: '<p>Diferencia = suma a favor − suma en contra. Si es positiva, la balanza se inclina a favor; si es negativa, en contra; si es cero, queda en equilibrio.</p><p>Aun así, la balanza no decide por ti: un argumento conductivo reúne razones que no son decisivas (Groarke, SEP).</p>' }
  ];
  function svgBalanza(api) {
    var m = !!(api && api.movil), W = m ? 360 : 720, P = pesa(BA.f, BA.c);
    var lt = m ? parejos(RAZ.q, 34) : [RAZ.q];
    var s = lt.map(function (l, j) { return T(W / 2, 24 + j * 20, l, { s: 15.5, c: '#334155' }); }).join('');
    var y1 = 24 + (lt.length - 1) * 20;
    var cx = W / 2, cy = y1 + (m ? 64 : 72), L = m ? 122 : 220, S = m ? 54 : 66, PW = m ? 52 : 74, BWd = m ? 24 : 34, DX = m ? 31 : 46, UH = m ? 12 : 15, R = m ? 46 : 58, base = cy + (m ? 124 : 168);
    var phi = P.ang * Math.PI / 180, co = Math.cos(phi), si = Math.sin(phi), ex = [cx - L * co, cx + L * co], ey = [cy + L * si, cy - L * si];
    var f1 = function (v) { return (Math.round(v * 10) / 10).toString(); };
    /* el fiel: soporte, escala, aguja y viga */
    var gFi = '<g data-id="fiel"><polygon points="' + (cx - 34) + ',' + base + ' ' + (cx + 34) + ',' + base + ' ' + cx + ',' + (cy + 8) + '" fill="#CBD5E1" stroke="#475569" stroke-width="2"/>' +
      '<rect x="' + (cx - (m ? 50 : 70)) + '" y="' + base + '" width="' + (m ? 100 : 140) + '" height="12" rx="6" fill="#94A3B8" stroke="#475569" stroke-width="1.5"/>';
    var a0 = -24 * Math.PI / 180, a1 = 24 * Math.PI / 180;
    gFi += '<path d="M' + f1(cx + R * Math.sin(a0)) + ' ' + f1(cy - R * Math.cos(a0)) + ' A' + R + ' ' + R + ' 0 0 1 ' + f1(cx + R * Math.sin(a1)) + ' ' + f1(cy - R * Math.cos(a1)) + '" fill="none" stroke="#94A3B8" stroke-width="2"/>';
    [-20, 0, 20].forEach(function (g) { var a = g * Math.PI / 180; gFi += '<line x1="' + f1(cx + (R - 6) * Math.sin(a)) + '" y1="' + f1(cy - (R - 6) * Math.cos(a)) + '" x2="' + f1(cx + (R + 6) * Math.sin(a)) + '" y2="' + f1(cy - (R + 6) * Math.cos(a)) + '" stroke="#64748B" stroke-width="' + (g ? 1.6 : 2.4) + '"/>'; });
    gFi += '<line x1="' + cx + '" y1="' + cy + '" x2="' + f1(cx - (R - 4) * si) + '" y2="' + f1(cy - (R - 4) * co) + '" stroke="#0F172A" stroke-width="3" stroke-linecap="round"/>';
    gFi += '<line x1="' + f1(ex[0]) + '" y1="' + f1(ey[0]) + '" x2="' + f1(ex[1]) + '" y2="' + f1(ey[1]) + '" stroke="#334155" stroke-width="7" stroke-linecap="round"/><circle cx="' + cx + '" cy="' + cy + '" r="7" fill="#475569"/><title>El fiel de la balanza</title></g>';
    /* los platos: hilos, plato, una barra por razón (alto = peso) y su suma */
    var plato = function (k) {
      var x = ex[k], y = ey[k], yp = y + S, w8 = k ? BA.c : BA.f, kol = k ? KC : KF, main = k ? CC : CF, g = '';
      g += '<line x1="' + f1(x) + '" y1="' + f1(y) + '" x2="' + f1(x - PW + 6) + '" y2="' + f1(yp) + '" stroke="#64748B" stroke-width="1.6"/><line x1="' + f1(x) + '" y1="' + f1(y) + '" x2="' + f1(x + PW - 6) + '" y2="' + f1(yp) + '" stroke="#64748B" stroke-width="1.6"/>';
      w8.forEach(function (wv, j) {
        var bx = x + (j - 1) * DX - BWd / 2, bh = wv * UH;
        if (wv > 0) g += '<rect x="' + f1(bx) + '" y="' + f1(yp - bh) + '" width="' + BWd + '" height="' + bh + '" rx="4" fill="' + kol[j] + '"/>';
        g += T(f1(bx + BWd / 2), f1(yp - bh - 4), String(wv), { s: 13.5, c: wv ? kol[j] : '#64748B' });
      });
      g += '<path d="M' + f1(x - PW) + ' ' + f1(yp) + ' L' + f1(x + PW) + ' ' + f1(yp) + ' L' + f1(x + PW - 16) + ' ' + f1(yp + 14) + ' L' + f1(x - PW + 16) + ' ' + f1(yp + 14) + ' Z" fill="' + (k ? '#FFEDD5' : '#DBEAFE') + '" stroke="' + main + '" stroke-width="2"/>';
      g += T(f1(x), f1(yp + 34), (k ? 'En contra: ' + P.sc : 'A favor: ' + P.sf), { s: 14.5, c: main });
      return g;
    };
    /* las listas de razones */
    var lista2d = function (k, x, y, wc) {
      var rs = k ? RAZ.c : RAZ.f, w8 = k ? BA.c : BA.f, kol = k ? KC : KF, g = T(x, y, k ? 'En contra' : 'A favor', { s: 15, c: k ? CC : CF, a: 'start' }), yy = y + 24;
      rs.forEach(function (r, j) {
        var ls2 = parejos(r, m ? 30 : 31);
        g += '<rect x="' + x + '" y="' + (yy - 11) + '" width="13" height="13" rx="3" fill="' + kol[j] + '"/>';
        g += ls2.map(function (l, q) { return T(x + 21, yy + q * 17, l, { s: 14, c: '#0F172A', a: 'start', w: 600 }); }).join('');
        g += T(x + wc, yy, 'peso ' + w8[j], { s: 14, c: kol[j], a: 'end' });
        yy += ls2.length * 17 + 8;
      });
      return [g, yy];
    };
    var gF = '<g data-id="favor">' + plato(0), gC = '<g data-id="contra">' + plato(1), yList = cy + (m ? 162 : 214), yEnd, rF, rC;
    if (m) { rF = lista2d(0, 20, yList, 320); rC = lista2d(1, 20, rF[1] + 14, 320); yEnd = rC[1]; }
    else { rF = lista2d(0, 26, yList, 320); rC = lista2d(1, 374, yList, 320); yEnd = Math.max(rF[1], rC[1]); }
    gF += rF[0]; gC += rC[0];
    var tf = BA.f.map(function (v, j) { return '<tspan fill="' + KF[j] + '">' + v + '</tspan>'; }).join(' + '), tc = BA.c.map(function (v, j) { return '<tspan fill="' + KC[j] + '">' + v + '</tspan>'; }).join(' + ');
    var linF = 'A favor: ' + tf + ' = <tspan fill="' + CF + '">' + P.sf + '</tspan>', linC = 'En contra: ' + tc + ' = <tspan fill="' + CC + '">' + P.sc + '</tspan>';
    var linD = 'Diferencia: ' + P.sf + ' − ' + P.sc + ' = <tspan fill="#C92A2A">' + fD(P.d) + '</tspan>', ver = veredictoB(P), yF = yEnd + 18, gD, H, neutro = '';
    if (m) {
      gF += T(W / 2, yF, linF, { s: 15, c: '#334155' }); gC += T(W / 2, yF + 22, linC, { s: 15, c: '#334155' });
      var lv = parejos(ver, 36);
      gD = '<g data-id="diferencia">' + T(W / 2, yF + 46, linD, { s: 15, c: '#334155' }) + lv.map(function (l, q) { return T(W / 2, yF + 70 + q * 20, l, { s: 15, c: '#C92A2A' }); }).join('');
      H = yF + 70 + (lv.length - 1) * 20 + 16;
    } else {
      gF += T(W / 2 - 14, yF, linF, { s: 15, c: '#334155', a: 'end' }); gC += T(W / 2 + 14, yF, linC, { s: 15, c: '#334155', a: 'start' });
      neutro = T(W / 2, yF, '·', { s: 15, c: '#94A3B8' });
      gD = '<g data-id="diferencia">' + T(W / 2, yF + 26, linD + '  →  <tspan fill="#C92A2A">' + ver + '</tspan>', { s: 15, c: '#334155' });
      H = yF + 26 + 18;
    }
    gF += '<title>Razones a favor</title></g>'; gC += '<title>Razones en contra</title></g>'; gD += '<title>La diferencia</title></g>';
    var al = 'Balanza de razones. ' + RAZ.q + ' A favor: ' + RAZ.f.map(function (r, j) { return r + ', peso ' + BA.f[j]; }).join('; ') + '. Suma a favor: ' + P.sf + '. En contra: ' + RAZ.c.map(function (r, j) { return r + ', peso ' + BA.c[j]; }).join('; ') + '. Suma en contra: ' + P.sc + '. Diferencia: ' + fD(P.d) + '. ' + ver;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + gFi + gF + gC + neutro + gD + '</svg>';
  }
  /* 3D: base, poste, viga que gira, dos platos que cuelgan y una barra por razón (alto = peso). Encuadre calculado con PHP. */
  function escenaBalanza(esc, M, api) {
    var m = !!(api && api.movil), RGB = M.color.rgb, d = {};
    var L = m ? 1.35 : 2.2, YP = m ? 2.0 : 2.35, S = m ? 0.8 : 1.0, RP = m ? 0.5 : 0.7, BX = m ? 0.2 : 0.26, DXb = m ? 0.27 : 0.36, UH3 = m ? 0.17 : 0.2, R = m ? 0.42 : 0.55;
    d.L = L; d.YP = YP; d.S = S; d.UH = UH3;
    esc.agrega(M.caja(m ? 3.9 : 7.0, 0.06, m ? 2.4 : 3.0, { color: '#F1F5F9', arista: '#CBD5E1', pos: [0, -0.03, 0], selec: false, capa: -2 }));
    d.base = M.grupo([
      M.cilindro(m ? 0.55 : 0.75, m ? 0.62 : 0.85, 0.14, 28, { pos: [0, 0.07, 0], color: '#E2E8F0', arista: '#64748B' }),
      M.cilindro(0.07, 0.09, YP - 0.14, 16, { pos: [0, 0.14 + (YP - 0.14) / 2, 0], color: '#CBD5E1', arista: '#475569' })
    ], { id: 'fiel' });
    var arco = [];
    for (var k = 0; k <= 16; k++) { var a = (-24 + 3 * k) * Math.PI / 180; arco.push([R * Math.sin(a), YP + R * Math.cos(a), -0.12]); }
    d.escala = M.linea(arco, { id: 'fiel', color: '#94A3B8', ancho: 2 });
    d.marca0 = M.linea([[0, YP + R - 0.06, -0.12], [0, YP + R + 0.08, -0.12]], { id: 'fiel', color: '#64748B', ancho: 2.4 });
    d.viga = M.grupo([
      M.caja(2 * L + 0.16, 0.09, 0.14, { color: '#94A3B8', arista: '#334155' }),
      M.caja(0.045, R - 0.05, 0.045, { pos: [0, (R - 0.05) / 2, 0.08], color: '#334155', arista: '#0F172A' }),
      M.esfera(0.085, 8, 12, { color: '#475569' })
    ], { id: 'fiel', pos: [0, YP, 0], rot: [0, 0, 0] });
    esc.agrega(d.base, d.escala, d.marca0, d.viga);
    function plato(k) {
      var main = k ? CC : CF, kol = k ? KC : KF, g = M.grupo([], { id: k ? 'contra' : 'favor', pos: [0, 0, 0] });
      g.agrega(M.cilindro(RP, RP * 0.82, 0.07, 26, { pos: [0, -0.035, 0], color: k ? '#FED7AA' : '#BFDBFE' }));
      [90, 210, 330].forEach(function (ang) { var aa = ang * Math.PI / 180; g.agrega(M.linea([[0, S, 0], [RP * 0.92 * Math.cos(aa), 0.01, RP * 0.92 * Math.sin(aa)]], { color: '#64748B', ancho: 1.4 })); });
      g.bloques = [0, 1, 2].map(function (j) {
        var bg = M.grupo([], { pos: [(j - 1) * DXb, 0, 0], esc: [1, 1, 1] });
        bg.agrega(M.caja(BX, 1, BX, { pos: [0, 0.5, 0], color: kol[j], arista: '#0F172A' }));
        g.agrega(bg); return bg;
      });
      esc.agrega(g); return g;
    }
    d.platos = [plato(0), plato(1)];
    d.etqF = M.etiqueta([0, 0, 0], '', { id: 'favor', etqColor: RGB(CF) });
    d.etqC = M.etiqueta([0, 0, 0], '', { id: 'contra', etqColor: RGB(CC) });
    d.etqD = M.etiqueta([0, YP + R + 0.42, 0], '', { id: 'diferencia', etqColor: RGB('#C92A2A'), etqTexto: '#C92A2A' });
    esc.agrega(d.etqF, d.etqC, d.etqD);
    d.extremo = function (k, psi) { var sg = k ? 1 : -1; return [sg * L * Math.cos(psi), YP + sg * L * Math.sin(psi), 0]; };
    d.fija = function (anima) {
      var P = pesa(BA.f, BA.c), ms = anima && !RMQ ? 650 : 0, psi = P.ang * Math.PI / 180;
      esc.anima(d.viga, { rot: [0, 0, psi] }, ms);
      [0, 1].forEach(function (k) {
        var e = d.extremo(k, psi), g = d.platos[k], w8 = k ? BA.c : BA.f, et = k ? d.etqC : d.etqF;
        esc.anima(g, { pos: [e[0], e[1] - S, 0] }, ms);
        g.bloques.forEach(function (bg, j) { bg.visible = w8[j] > 0; esc.anima(bg, { esc: [1, Math.max(0.001, w8[j] * UH3), 1] }, ms); });
        esc.anima(et, { pos: [e[0], e[1] - S - (m ? 0.42 : 0.5), 0] }, ms);
        et.texto = k ? 'En contra: ' + P.sc : 'A favor: ' + P.sf;
      });
      d.etqD.texto = 'Diferencia: ' + fD(P.d);
      esc._registra(); esc.pide();
    };
    d.fija(false);
    esc.datos = d;
  }
  /* Laboratorio: un deslizador por razón (0 a 3); el cálculo con cada peso en su color y la diferencia en rojo */
  function calculoBalanza() {
    var P = pesa(BA.f, BA.c), h = '<ol class="fil-pasos2">';
    var tf = BA.f.map(function (v, j) { return '<b class="f' + j + '">' + v + '</b>'; }).join(' + '), tc = BA.c.map(function (v, j) { return '<b class="c' + j + '">' + v + '</b>'; }).join(' + ');
    var giro = P.d === 0 ? '0°: la viga queda horizontal' : (Math.abs(P.d) <= 5 ? Math.abs(P.d) + ' × 4° = ' + Math.abs(P.ang) + '°' : Math.abs(P.d) + ' × 4° = ' + Math.abs(P.d) * 4 + '°, pero el modelo se detiene en 20°') + (P.d ? ', hacia el lado ' + (P.d > 0 ? 'a favor' : 'en contra') : '');
    h += '<li data-k="d"><b>Datos.</b> A favor: ' + [0, 1, 2].map(function (j) { return '<span class="fil-ln__f">' + RAZ.fc[j] + '&nbsp;<b class="f' + j + '">' + BA.f[j] + '</b></span>'; }).join(' ') + ' En contra: ' + [0, 1, 2].map(function (j) { return '<span class="fil-ln__f">' + RAZ.cc[j] + '&nbsp;<b class="c' + j + '">' + BA.c[j] + '</b></span>'; }).join(' ') + '</li>';
    h += '<li data-k="f"><b>Modelo de la página.</b> <span class="fil-ln__f">Diferencia = (suma a favor) − (suma en contra)</span> La viga gira 4° por cada punto de diferencia, hasta 20°.</li>';
    h += '<li data-k="c"><b>Suma.</b> <span class="fil-ln__f">A favor: ' + tf + ' = <b class="kf">' + P.sf + '</b></span> <span class="fil-ln__f">En contra: ' + tc + ' = <b class="kc">' + P.sc + '</b></span></li>';
    h += '<li data-k="c"><b>Resta.</b> <span class="fil-ln__f">Diferencia = <b class="kf">' + P.sf + '</b> − <b class="kc">' + P.sc + '</b> = <span class="fil-fr__res">' + fD(P.d) + '</span></span> <span class="fil-ln__f">Giro: ' + giro + '</span></li>';
    h += '<li data-k="v"><b>Comprueba.</b> <span class="fil-ln__f"><b class="kc">' + P.sc + '</b> + (' + fD(P.d) + ') = <b class="kf">' + P.sf + '</b> ✓</span></li>';
    h += '<li data-k="r"><b>Resultado.</b> <span class="fil-fr__res">' + veredictoB(P) + '</span> La balanza ordena tus razones, pero no decide por ti: antes de decidir, pasa la propuesta por las preguntas críticas.</li>';
    return h + '</ol>';
  }
  function labBalanza(el) {
    var fila = function (l, j) {
      var txt = (l === 'f' ? RAZ.f : RAZ.c)[j], col = (l === 'f' ? KF : KC)[j], v = BA[l][j];
      return '<label class="fil-ba__r" style="--k:' + col + '"><span class="fil-ba__d">' + txt + '</span><output>' + v + '</output><input type="range" min="0" max="3" step="1" value="' + v + '" data-l="' + l + '" data-i="' + j + '" aria-label="Peso de la razón ' + (l === 'f' ? 'a favor' : 'en contra') + ': ' + esc1(txt) + '"></label>';
    };
    el.innerHTML = '<div class="fil-ba"><p class="fil-ln__t">' + RAZ.q + ' <span class="fil-ba__tag">Ejemplo para practicar</span></p><div class="fil-ba__cols">' +
      '<fieldset class="fil-ba__col"><legend class="kf">A favor</legend>' + [0, 1, 2].map(function (j) { return fila('f', j); }).join('') + '</fieldset>' +
      '<fieldset class="fil-ba__col"><legend class="kc">En contra</legend>' + [0, 1, 2].map(function (j) { return fila('c', j); }).join('') + '</fieldset></div>' +
      '<div class="fil-ln__rs" role="group" aria-label="Pesos de ejemplo">' + PRE_B.map(function (p, j) { return '<button type="button" class="btn-lab btn-lab--sec" data-pre="' + j + '" aria-pressed="false">' + p.n + '</button>'; }).join('') + '</div>' +
      '<p class="fil-ln__nota">Los pesos (de 0 a 3) son supuestos para pensar: el modelo es de esta página, no de las fuentes.</p><div class="fil-ba__calc" aria-live="polite"></div></div>';
    var calc = el.querySelector('.fil-ba__calc');
    function pinta() {
      [].forEach.call(el.querySelectorAll('input[data-l]'), function (r) { var v = BA[r.getAttribute('data-l')][+r.getAttribute('data-i')]; r.value = v; r.parentNode.querySelector('output').textContent = v; r.setAttribute('aria-valuetext', 'peso ' + v); });
      [].forEach.call(el.querySelectorAll('[data-pre]'), function (b) { var p = PRE_B[+b.getAttribute('data-pre')]; b.setAttribute('aria-pressed', p.f.join() === BA.f.join() && p.c.join() === BA.c.join() ? 'true' : 'false'); });
      calc.innerHTML = calculoBalanza();
    }
    function aplica() {
      var api = FIL.figs.balanza;
      if (api) { if (api.redibuja2d) api.redibuja2d(); if (api.esc && api.esc.datos) api.esc.datos.fija(true); }
      pinta();
    }
    el.addEventListener('input', function (ev) {
      var r = ev.target.closest('input[data-l]'); if (!r) return;
      BA[r.getAttribute('data-l')][+r.getAttribute('data-i')] = Math.max(0, Math.min(3, Math.round(+r.value))); aplica();
    });
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-pre]'); if (!b || !el.contains(b)) return;
      var p = PRE_B[+b.getAttribute('data-pre')]; BA.f = p.f.slice(); BA.c = p.c.slice(); aplica();
    });
    FIL.labs = FIL.labs || {};
    FIL.labs.balanza = { estado: BA, pesa: pesa, suma: suma, fD: fD, veredicto: veredictoB, pinta: pinta, aplica: aplica, calculo: calculoBalanza, presets: PRE_B, razones: RAZ };
    pinta();
  }

  /* ======================================================================
     Categorías de los clasificadores
     ====================================================================== */
  var CATS_TP = [{ id: 'teo', nombre: 'Argumento teórico', color: '#0F766E' }, { id: 'pra', nombre: 'Argumento práctico', color: '#B45309' }];
  var CATS_DE = [{ id: 'si', nombre: 'Se delibera', color: '#15803D' }, { id: 'no', nombre: 'No se delibera', color: '#C92A2A' }];
  var CATS_DI = [{ id: 'per', nombre: 'Persuasión', color: '#1D4ED8' }, { id: 'ind', nombre: 'Indagación', color: '#0F766E' }, { id: 'des', nombre: 'Descubrimiento', color: '#0E7490' },
    { id: 'neg', nombre: 'Negociación', color: '#B45309' }, { id: 'inf', nombre: 'Información', color: '#475569' }, { id: 'del', nombre: 'Deliberación', color: '#7C3AED' }, { id: 'eri', nombre: 'Erística', color: '#C92A2A' }];

  FIL.pagina({
    area: 'FIL', color: '#9A4A00',
    hero: { pregunta: '¿Cómo se decide bien qué hacer, a solas y con otras personas?', deco: ['⚖', '?', '→', '✓', '✗', 'G', 'A', '∴'] },
    secciones: [
      {
        id: 'practicos', nav: '1. Prácticos', apr: 2, titulo: 'Argumentos teóricos y argumentos prácticos', color: '#1D4ED8',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: para abrir el tema', h: ['Piensa en la última decisión importante que tomaste. ¿La pensaste a solas, la platicaste con alguien o la dejaste a la suerte?', '¿Puede ser razonable una decisión que al final sale mal?'] },
          { t: 'p', h: 'La temática 2.4 del programa es «Argumentación filosófica y toma de decisiones razonables». El propósito de la unidad incluye fundamentar creencias y acciones, «la toma de decisiones razonables» y «la construcción de acuerdos en la resolución razonada y pacífica de conflictos», y su presentación recuerda que la argumentación tiene aplicaciones «en la educación moral, la deliberación práctica, y para ayudar a encontrar respuestas a dilemas y problemáticas contemporáneas». En este tema verás cómo se argumenta para decidir <b>qué hacer</b>.' },
          { t: 'cita', txt: 'Los argumentos teóricos (o epistémicos) apoyan la veracidad (o la probabilidad o la plausibilidad) de una afirmación verificable […]. Los argumentos prácticos (o pragmáticos) justifican el valor de un curso de acción que hay que tomar y, como tales, forman gran parte de la deliberación jurídica y política y de la toma de decisiones cotidiana.', autor: 'Catarina Dutilh Novaes y Marcin Lewiński', obra: '«Argument and Argumentation», SEP', ref: '§2', nota: 'Traducción propia.' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '?', tit: 'Razón teórica', tag: '¿qué debo creer?', color: '#0F766E', h: 'Se ocupa de preguntas de explicación y predicción: por qué pasó algo y qué va a pasar. Sus razones son, sobre todo, evidencias que hacen más probable una proposición, y su resultado es un cambio en lo que creemos (Wallace y Kiesewetter, SEP).' },
            { ico: '!', tit: 'Razón práctica', tag: '¿qué debo hacer?', color: '#B45309', h: 'Parte de una pregunta normativa: entre varias acciones que aún no se han hecho, cuál se debe hacer o cuál está mejor apoyada por razones. Se piensa en primera persona, a solas o en grupo («a veces las personas razonan en conjunto sobre lo que deben hacer juntas»), y su resultado son intenciones y acciones (Wallace y Kiesewetter, SEP).' }
          ] },
          { t: 'nota', k: 'dato', h: 'La SEP define la razón práctica como «la capacidad humana general de resolver, mediante la reflexión, la pregunta de qué se ha de hacer». También presenta otra manera de verla, que subraya los parecidos: la razón teórica también es normativa, porque pregunta qué se debe creer; la diferencia estaría en dos sistemas de normas, las prácticas, que regulan la acción, y las epistémicas, que regulan la creencia (Wallace y Kiesewetter, SEP).' },
          { t: 'h', h: 'Tres géneros de discurso según Aristóteles' },
          { t: 'p', h: 'Aristóteles distingue tres géneros de discurso según quien escucha. El que importa aquí es el <b>deliberativo</b>: el que se pronuncia ante la asamblea para aconsejar qué hacer.' },
          { t: 'tabla', cab: ['Género', 'Quién escucha', 'Tiempo', 'Qué hace', 'Fin principal'], filas: [
            ['<b>Deliberativo</b> (político)', 'Quien es miembro de la asamblea', 'Futuro', 'Exhorta a hacer o a no hacer algo', 'Lo conveniente o lo perjudicial'],
            ['<b>Judicial</b> (forense)', 'Quien forma parte del jurado', 'Pasado', 'Acusa o defiende', 'Lo justo o lo injusto'],
            ['<b>Epidíctico</b> (de exhibición)', 'Quien solo observa', 'Presente', 'Elogia o censura', 'Lo honroso o lo vergonzoso']
          ], pie: 'Fuentes: Aristóteles, <i>Retórica</i> I, 3 (traducción propia de la versión inglesa de W. Rhys Roberts); Rapp, «Aristotle\'s Rhetoric», SEP, §2 (nombres de los géneros). En el discurso deliberativo, lo justo y lo honroso entran como puntos subordinados a lo conveniente. La <i>Retórica</i> (UNAM, 2019) está en la bibliografía complementaria del programa.' },
          { t: 'cita', txt: 'Es claro que solo se puede aconsejar sobre los asuntos acerca de los cuales se delibera, es decir, los que en último término dependen de nosotros y que está en nuestro poder poner en marcha.', autor: 'Aristóteles', obra: 'Retórica', ref: 'I, 4', nota: 'Traducción propia de la versión inglesa de W. Rhys Roberts (The Internet Classics Archive, MIT). Aristóteles añade que los principales asuntos sobre los que se delibera en público son cinco: los recursos, la guerra y la paz, la defensa del territorio, las importaciones y exportaciones, y la legislación.' },
          { t: 'clasifica', tit: 'Laboratorio: ¿argumento teórico o práctico?', h: 'Ejemplos para practicar. Fíjate en la conclusión: ¿dice cómo son las cosas o qué conviene hacer?', cats: CATS_TP, items: [
            { txt: '«El agua hierve a menos de 100 °C en la Ciudad de México, porque a mayor altitud la presión del aire es menor.»', cat: 'teo', por: 'La conclusión dice cómo son las cosas, y la premisa la explica.' },
            { txt: '«Deberíamos salir media hora antes, porque hay obras en la avenida y el tráfico va lento.»', cat: 'pra', por: 'La conclusión dice qué conviene hacer.' },
            { txt: '«El metro tardó más esta semana, porque cerraron dos estaciones por obras.»', cat: 'teo', por: 'Explica por qué pasó algo; no recomienda ninguna acción.' },
            { txt: '«Conviene apagar los proyectores al salir del salón, porque así se gasta menos electricidad.»', cat: 'pra', por: 'Justifica el valor de una acción.' },
            { txt: '«Mañana probablemente lloverá, porque el pronóstico anuncia lluvias para toda la semana.»', cat: 'teo', por: 'Es una predicción: dice qué va a pasar, no qué hacer.' },
            { txt: '«Votemos por la propuesta B, porque resuelve el problema del agua y cuesta menos.»', cat: 'pra', por: 'Propone una acción y la apoya en razones.' }
          ] }
        ]
      },
      {
        id: 'deliberar', nav: '2. Deliberar', apr: 2, titulo: 'Deliberar según Aristóteles', color: '#0F766E',
        bloques: [
          { t: 'p', h: 'En el libro III de la <i>Ética nicomáquea</i>, Aristóteles se pregunta si deliberamos sobre todo. Su respuesta es que no:' },
          { t: 'cita', txt: 'Deliberamos sobre las cosas que están en nuestro poder y pueden hacerse.', autor: 'Aristóteles', obra: 'Ética nicomáquea', ref: 'III, 3', nota: 'Traducción propia de la versión inglesa de W. D. Ross (The Internet Classics Archive, MIT).' },
          { t: 'tabla', cab: ['No deliberamos sobre…', 'Ejemplos de Aristóteles'], filas: [
            ['Lo eterno', 'El universo material; que la diagonal y el lado del cuadrado son inconmensurables.'],
            ['Lo que se mueve, pero siempre de la misma manera', 'Los solsticios y la salida de los astros.'],
            ['Lo que pasa unas veces de un modo y otras de otro', 'Las sequías y las lluvias.'],
            ['Lo que ocurre por azar', 'Encontrar un tesoro.'],
            ['Los asuntos humanos que no dependen de nosotros', 'Ningún espartano delibera sobre la mejor constitución para los escitas.'],
            ['Las ciencias exactas y completas', 'Cómo se escriben las letras del alfabeto: no hay duda.']
          ], pie: 'Fuente: Aristóteles, <i>Ética nicomáquea</i> III, 3 (traducción propia de la versión de W. D. Ross).' },
          { t: 'p', h: 'Sí deliberamos sobre lo que se logra con nuestro esfuerzo, pero no siempre de la misma manera, como el tratamiento médico o la manera de ganar dinero; y más sobre la navegación que sobre la gimnasia, porque está menos precisada. La deliberación se ocupa de lo que sucede de cierto modo la mayoría de las veces, pero cuyo resultado es oscuro o indeterminado. Y en los asuntos importantes, dice Aristóteles, llamamos a otros para que nos ayuden a deliberar, porque desconfiamos de nosotros mismos y no nos creemos capaces de decidir (III, 3).' },
          { t: 'h', h: 'No sobre los fines, sino sobre los medios' },
          { t: 'cita', txt: 'No deliberamos sobre los fines, sino sobre los medios. Porque el médico no delibera si curará, ni el orador si persuadirá, ni el gobernante si establecerá leyes y orden, ni nadie delibera sobre su fin. Dan por supuesto el fin y examinan cómo y por qué medios lo alcanzarán.', autor: 'Aristóteles', obra: 'Ética nicomáquea', ref: 'III, 3', nota: 'Traducción propia de la versión inglesa de W. D. Ross.' },
          { t: 'p', h: 'Si parece que el fin se logra por varios medios, examinan cuál es el más fácil y el mejor; si se logra por uno solo, cómo se logra con él y por qué medio se logra este, hasta llegar a la primera causa, «que en el orden del descubrimiento es la última». Por eso compara a quien delibera con quien analiza una construcción geométrica: «lo último en el orden del análisis parece ser lo primero en el orden de la generación». Y si se topa con algo imposible, abandona la búsqueda, «por ejemplo, si se necesita dinero y no se puede conseguir» (III, 3).' },
          { t: 'p', h: 'En la <i>Metafísica</i> (VII, 7), Aristóteles describe el mismo recorrido con el arte del médico: si el paciente ha de sanar, primero debe haber un estado uniforme del cuerpo; para eso, calor; y el médico «sigue pensando así hasta reducir el asunto a algo último que él mismo puede producir». A la parte que va del fin hacia atrás la llama <b>pensar</b>, y a la que parte del último paso del pensamiento, <b>hacer</b>.' },
          { t: 'fig', cfg: { id: 'arbol', titulo: 'Pensar hacia atrás, hacer hacia adelante', desc: 'El árbol de la deliberación de Aristóteles: del fin a lo que está en nuestro poder (pensar) y de vuelta al fin (hacer), con los dos órdenes numerados.', items: ITEMS_A, svg: svgArbol, escena: escenaArbol, alSeleccionar: selFig,
            vista: { yaw: 0.32, pitch: 0.36, dist: 9.2, objetivo: [0, 0.83, 0.45], distMovil: 7.0, pitchMovil: 0.5, objetivoMovil: [0, 0.97, 0.45], autoGiro: 0, aspecto: 0.56, aspectoTableta: 0.6, aspectoMovil: 1.05 },
            pie: 'Fuentes: Aristóteles, <i>Ética nicomáquea</i> III, 3, y <i>Metafísica</i> VII, 7 (ejemplo del médico), en la traducción inglesa de W. D. Ross. En 3D, cada escalón es un paso: el número del frente es el orden del análisis; la línea azul punteada baja (pensar) y la naranja sube (hacer).' } },
          { t: 'lab', tit: 'Laboratorio: recorre y arma un árbol de deliberación', h: 'Elige un ejemplo y recórrelo en los dos sentidos. Con «Tu propio ejemplo» escribe un fin y lo que se necesita para lograrlo: la figura se dibuja con tus palabras (no se guarda al recargar).', init: labArbol },
          { t: 'p', h: 'Cuando la deliberación llega a lo que está en nuestro poder, elegimos. Aristóteles define la <b>elección</b> como «un deseo deliberado de cosas que están en nuestro poder», porque, cuando decidimos como resultado de deliberar, deseamos de acuerdo con lo que deliberamos (III, 3).' },
          { t: 'nota', k: 'ojo', h: '¿Solo medios? Ross traduce «means» («medios»), pero Kraut (SEP) advierte que el razonamiento práctico de Aristóteles no siempre es de medios y fines en el sentido usual: si la meta es resolver con justicia un conflicto, hay que determinar qué es lo justo en esas circunstancias, y eso ya es una indagación ética. Para Aristóteles, «la virtud hace recto el fin; la sabiduría práctica, lo que conduce a él» (<i>Ética nicomáquea</i> VI, 1144a7-8, citado en la SEP).' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: 'φ', tit: 'Sabiduría práctica', tag: 'frónesis', color: '#0F766E', h: 'Así se traduce normalmente <i>phrónesis</i>; a veces también como «prudencia» (Wikipedia, «Frónesis»). Para Aristóteles, la virtud ética solo está completa cuando se combina con la sabiduría práctica (1144b14-17), y la persona buena es alguien que delibera bien (Kraut, SEP).' },
            { ico: '∴', tit: 'Silogismo práctico', tag: 'del bien a la acción', color: '#B45309', h: 'Aristóteles habla a menudo de un silogismo práctico: una premisa mayor identifica un bien que hay que lograr y una premisa menor lo ubica en la situación presente (Kraut, SEP).' }
          ] },
          { t: 'clasifica', tit: 'Laboratorio: ¿se delibera o no, según Aristóteles?', h: 'Ejemplos para practicar. Compáralos con los ejemplos de la tabla.', cats: CATS_DE, items: [
            { txt: 'La fecha del próximo solsticio', cat: 'no', por: 'Se mueve, pero siempre de la misma manera, como los solsticios.' },
            { txt: 'Cómo repartir las tareas del equipo para entregar a tiempo', cat: 'si', por: 'Depende de nuestro esfuerzo y no sale siempre igual.' },
            { txt: 'Si mañana va a llover', cat: 'no', por: 'Las lluvias pasan unas veces de un modo y otras de otro, y no dependen de nosotros.' },
            { txt: 'Encontrar dinero tirado en la calle', cat: 'no', por: 'Es azar, como encontrar un tesoro.' },
            { txt: 'Qué tratamiento darle a una persona enferma', cat: 'si', por: 'Es uno de los ejemplos de Aristóteles: el tratamiento médico.' },
            { txt: 'Cómo se escribe la letra «a»', cat: 'no', por: 'No hay duda, como con las letras del alfabeto.' },
            { txt: 'La mejor constitución para un país lejano en el que no influimos', cat: 'no', por: 'Como el espartano y los escitas: no depende de nosotros.' },
            { txt: 'Cómo ahorrar para un viaje de fin de curso', cat: 'si', por: 'Es como ganar dinero: depende de nuestro esfuerzo y su resultado es incierto.' }
          ] }
        ]
      },
      {
        id: 'sopesar', nav: '3. Sopesar', apr: 2, titulo: 'Sopesar razones: el esquema del razonamiento práctico', color: '#B45309',
        bloques: [
          { t: 'p', h: 'La teoría de la argumentación estudia hoy el <b>razonamiento práctico</b>: el que va de la meta de un agente, y de una acción elegida como medio para lograrla, a la decisión razonada de realizar esa acción (Wikipedia, «Practical reason»). Se parece mucho a la deliberación de Aristóteles. Douglas Walton, Chris Reed y Fabrizio Macagno lo escriben como un esquema:' },
          { t: 'p', h: '<ol class="fil-so__arg fil-ba__arg"><li><b>Premisa mayor.</b> Tengo una meta G.</li><li><b>Premisa menor.</b> Realizar esta acción A es un medio para lograr G.</li><li class="c">Conclusión: por lo tanto, debo (en sentido práctico) realizar la acción A.</li></ol>' },
          { t: 'p', h: 'Fuente: Walton, Reed y Macagno (2008, pp. 94-95), según Wikipedia, «Practical reason» (traducción propia). El <i>Informal Logic</i> de Walton (2008) está en la bibliografía complementaria del programa.' },
          { t: 'h', h: 'Las cinco preguntas críticas' },
          { t: 'p', h: 'Un esquema no garantiza su conclusión: es un patrón de razonamiento <b>derrotable</b>, que crea una presunción a favor de la conclusión, y otra información puede anularla. Con cada esquema van <b>preguntas críticas</b> que ayudan a decidir si un uso concreto del argumento es correcto, débil o falaz (Hansen, SEP). Las del razonamiento práctico son:' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: 'PC1', tit: 'Otras metas', color: '#1D4ED8', h: '¿Qué otras metas tengo que deban tomarse en cuenta y que podrían chocar con G?' },
            { ico: 'PC2', tit: 'Otras acciones', color: '#0F766E', h: '¿Qué acciones distintas de A, que también lograrían G, deberían tomarse en cuenta?' },
            { ico: 'PC3', tit: 'La más eficiente', color: '#7C3AED', h: 'Entre A y esas alternativas, ¿cuál es, con buenas razones, la más eficiente?' },
            { ico: 'PC4', tit: '¿Es posible?', color: '#B45309', h: '¿Qué razones hay para sostener que, en la práctica, me es posible realizar A?' },
            { ico: 'PC5', tit: 'Consecuencias', color: '#C2410C', h: '¿Qué consecuencias de realizar A también deben tomarse en cuenta?' }
          ] },
          { t: 'p', h: 'Fuente de las preguntas: Walton, Reed y Macagno (2008), según Wikipedia, «Practical reason» (traducción propia).' },
          { t: 'nota', k: 'tip', h: 'La quinta pregunta muestra que el argumento por las consecuencias está muy relacionado con el razonamiento práctico. Y hay una versión que toma en cuenta los <b>valores</b> (Atkinson, Bench-Capon y McBurney, 2005): «en las circunstancias actuales R, debemos realizar la acción A para lograr nuevas circunstancias S, que realizarán una meta G, que promoverá un valor V» (Wikipedia, «Practical reason»; traducción propia).' },
          { t: 'h', h: 'Sopesar razones a favor y en contra' },
          { t: 'p', h: 'Muchas decisiones no dependen de una sola razón. Los argumentos <b>conductivos</b> apoyan su conclusión acumulando razones que no son decisivas: son buenos cuando reúnen razones suficientes para justificarla, aunque no la prueben de manera concluyente (Johnson y Blair, 2011; Possin, 2016, responde con escepticismo; en Groarke, SEP). Ralph Johnson (2000) añade que un argumento completo tiene un <b>nivel dialéctico</b>: sopesa puntos de vista alternativos y responde a las objeciones (Groarke, SEP).' },
          { t: 'fig', cfg: { id: 'balanza', titulo: 'La balanza de razones', desc: 'Una balanza con las razones a favor y en contra de una decisión: cada razón tiene un peso de 0 a 3 y la viga se inclina según la diferencia.', items: ITEMS_B, svg: svgBalanza, escena: escenaBalanza, alSeleccionar: selFig,
            vista: { yaw: 0, pitch: 0.2, dist: 7.6, objetivo: [0, 1.55, 0], distMovil: 5.8, pitchMovil: 0.26, objetivoMovil: [0, 1.36, 0], autoGiro: 0, aspecto: 0.5, aspectoTableta: 0.56, aspectoMovil: 0.9 },
            pie: 'La balanza y sus pesos son un modelo de esta página; las fuentes hablan de sopesar razones a favor y en contra, pero no dan una fórmula (Wallace y Kiesewetter, SEP; Dutilh Novaes y Lewiński, SEP). En 3D, cada barra es una razón y su altura es su peso.' } },
          { t: 'lab', tit: 'Laboratorio: pesa tus razones', h: 'Mueve el peso de cada razón (de 0 a 3) y mira cómo se inclina la balanza en 2D y en 3D. Prueba «Todas pesan 1»: ¿la balanza decide algo?', init: labBalanza },
          { t: 'nota', k: 'ojo', h: 'La balanza es un modelo de esta página: los números solo te ayudan a ordenar lo que piensas. Una razón puede pesar mucho para una persona y poco para otra, y por eso conviene discutir los pesos con los demás.' },
          { t: 'h', h: '¿Elegir lo mejor o lo suficientemente bueno?' },
          { t: 'p', h: 'La teoría de la decisión propone una concepción <b>maximizadora</b> de la racionalidad práctica: elegir la acción con la utilidad esperada más alta, que toma en cuenta tanto lo que se prefiere como lo probable que es cada resultado (Wallace y Kiesewetter, SEP). Pero se han planteado dudas:' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '≈', tit: 'Satisfacer', tag: '«satisficing»', color: '#0F766E', h: 'Personas perfectamente racionales a veces se conforman con lo que es «suficientemente bueno», aunque sepan que hay opciones que prometen más (Slote, 1989).' },
            { ico: '▤', tit: 'Respetar los planes', tag: 'intenciones previas', color: '#1D4ED8', h: 'Tratan sus intenciones y planes previos como restricciones fijas, aunque revisables, en lugar de volver a maximizar en cada situación (Bratman, 1987).' },
            { ico: '⚠', tit: 'Cuidar el riesgo', tag: 'evitar lo peor', color: '#C2410C', h: 'Pueden darle más importancia a evitar los malos resultados que a maximizar la utilidad esperada (Buchak, 2013).' }
          ] },
          { t: 'p', h: 'Fuente: Wallace y Kiesewetter, «Practical Reason», SEP, §5.' },
          { t: 'nota', k: 'dato', h: 'Decidir bien no es lo mismo que acertar. La SEP retoma un ejemplo de Judith Thomson (1990): si está oscuro y quieres leer, es racional encender la luz al entrar a tu oficina; pero si, por una serie de coincidencias que nadie podía prever, eso provocara un destello peligroso en la casa de al lado, objetivamente tenías una razón para no hacerlo, aunque fue racional hacerlo con la evidencia que tenías (Wallace y Kiesewetter, SEP).' },
          { t: 'nota', k: 'tip', h: 'Saber qué conviene no basta para hacerlo. La <b>acrasia</b>, o debilidad de la voluntad, es no formar la intención que uno mismo reconoce que piden sus razones; por ejemplo, seguir leyendo una novela de misterio otra hora aunque se juzgue que habría que volver a trabajar en la ponencia para un congreso próximo (Wallace y Kiesewetter, SEP).' }
        ]
      },
      {
        id: 'acuerdos', nav: '4. Acuerdos', apr: 2, titulo: 'Deliberar con otras personas: acuerdos y desacuerdos', color: '#7C3AED',
        bloques: [
          { t: 'p', h: 'Deliberar no siempre es un asunto solitario. Aristóteles ya decía que en los asuntos importantes llamamos a otros para que nos ayuden (III, 3). Según la SEP, John Stuart Mill y Harriet Taylor Mill sostuvieron en <i>Sobre la libertad</i> (1859) que las discusiones entre personas que de verdad están en desacuerdo son las que mejor sirven para mejorar nuestras creencias: al enfrentar a quienes no piensan como nosotros, revisamos lo que creemos con más cuidado, y las creencias que sobreviven a la crítica quedan mejor fundadas (Dutilh Novaes y Lewiński, SEP).' },
          { t: 'h', h: 'Siete tipos de diálogo' },
          { t: 'p', h: 'Douglas Walton y Erik Krabbe (1995) distinguen tipos de diálogo según su situación inicial y sus metas. El tipo de diálogo determina qué jugadas se permiten, qué preguntas y respuestas caben y qué normas deben seguir los argumentos (Groarke, SEP).' },
          { t: 'tabla', cab: ['Tipo', 'Situación inicial', 'Meta de cada participante', 'Meta del diálogo'], filas: [
            ['Persuasión', 'Conflicto de opiniones', 'Persuadir a la otra parte', 'Resolver la cuestión'],
            ['Indagación', 'Necesidad de una prueba', 'Verificar la evidencia', 'Probar una hipótesis'],
            ['Descubrimiento', 'Necesidad de una explicación', 'Encontrar una hipótesis', 'Apoyar la hipótesis'],
            ['Negociación', 'Conflicto de intereses', 'Asegurar los propios intereses', 'Llegar a un arreglo'],
            ['Información', 'Necesidad de información', 'Obtener información', 'Intercambiar información'],
            ['<b>Deliberación</b>', '<b>Elección práctica</b>', '<b>Ajustar metas y acciones</b>', '<b>Decidir qué hacer</b>'],
            ['Erística', 'Conflicto personal', 'Atacar al oponente', 'Revelar el conflicto profundo']
          ], pie: 'Fuente: Groarke, «Informal Logic», SEP, §3.2 (Walton y Krabbe, 1995; Walton, 2007); traducción propia. En la erística, discutir es combatir: se busca vencer al oponente, y las amenazas y los insultos se vuelven jugadas permitidas.' },
          { t: 'h', h: '¿El acuerdo es la meta?' },
          { t: 'p', h: 'Muchas teorías ven el <b>consenso</b> como la meta última de la argumentación: eliminar o resolver una diferencia de opinión (van Eemeren y Grootendorst, 2004). Las teorías de la <b>democracia deliberativa</b> sostienen que, para que una decisión sea legítima, debe precederla una deliberación pública auténtica: una amplia discusión de los pros y los contras de las opciones. Jürgen Habermas apoya su teoría en las prácticas de justificación y argumentación de lo que llama la «esfera pública» (Dutilh Novaes y Lewiński, SEP). Pero hay críticas y límites:' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '◎', tit: 'Un ideal poco realista', color: '#1D4ED8', h: 'Para sus críticos, la propuesta de Habermas supone una situación ideal en la que todas las personas se tratan como iguales y debaten de buena fe, algo que en la práctica casi nunca ocurre (Mouffe, 1999; Geuss, 2019).' },
            { ico: '⊘', tit: 'Quién queda fuera', color: '#7C3AED', h: 'Nancy Fraser (1990) sostiene que la esfera pública habermasiana es excluyente: quienes quedan fuera forman sus propios «contrapúblicos», con espacios de deliberación propios.' },
            { ico: '≠', tit: 'Hace falta un acuerdo de fondo', color: '#0F766E', h: 'La argumentación solo lleva al consenso en condiciones específicas: las partes ya deben coincidir en mucho, sobre todo en qué cuenta como argumento legítimo o evidencia convincente. En los desacuerdos profundos (Fogelin, 1985), su potencial es muy limitado.' },
            { ico: '⇄', tit: 'La polarización de grupo', color: '#B45309', h: 'A veces, después de argumentar, la gente está más en desacuerdo (Sunstein, 2002). En la polarización de grupo, la posición o tendencia inicial de cada integrante se vuelve más extrema después de discutir en grupo (Isenberg, 1986).' },
            { ico: '⚡', tit: 'Más conflicto', color: '#C2410C', h: 'Argumentar puede crear o agravar el conflicto: desacuerdos sin importancia se vuelven visibles, y personas que se llevaban bien empiezan a verse como oponentes (Talisse, 2019).' },
            { ico: '⚖', tit: 'Un consenso desigual', color: '#C92A2A', h: 'Centrarse en el consenso puede reforzar las relaciones de poder desiguales que ya existen (Goodwin, 2007; Young, 2000). Cuando hay grandes asimetrías de poder, el consenso puede no ser una meta deseable.' }
          ] },
          { t: 'p', h: 'Fuente: Dutilh Novaes y Lewiński, «Argument and Argumentation», SEP, §3.3.' },
          { t: 'cita', txt: 'El argumento es un sustituto pacifista de las soluciones verdaderamente violentas a los desacuerdos.', autor: 'Scott Aikin', obra: '(2011)', ref: 'p. 256', nota: 'Traducción propia del pasaje que citan C. Dutilh Novaes y M. Lewiński en la SEP, «Argument and Argumentation», §3.3.' },
          { t: 'p', h: 'Ante un conflicto, la gente puede huir, pelear o buscar algo intermedio, y argumentar es una de esas respuestas intermedias. Para las concepciones <b>agonistas</b> de la democracia, el conflicto no se puede eliminar, pero sí manejar: según Chantal Mouffe (2000), las prácticas democráticas, incluida la deliberación, pueden contener la hostilidad y transformarla en formas de disputa más constructivas. Aun así, argumentar no siempre basta: a menudo también hacen falta la narración y la retórica, como señala Iris Marion Young (2000), según la SEP. Por eso el programa no habla solo de llegar a acuerdos, sino de «posibilitar el diálogo y la construcción de acuerdos en la resolución razonada y pacífica de conflictos».' },
          { t: 'dialogo', tit: 'Una deliberación para practicar', lineas: [
            ['Quien propone', 'Propongo una jornada de limpieza el sábado: queremos un plantel más limpio (la meta) y la jornada es un medio para lograrlo (la acción).'],
            ['Quien cuestiona', '¿Choca con otras metas? (PC1) Hay quien trabaja los sábados, y también queremos que participe todo el grupo.'],
            ['Quien modera', 'Entonces busquemos otras acciones que también logren la meta (PC2). ¿Qué opciones tenemos?'],
            ['Quien propone', 'Podría ser el viernes al terminar las clases, si la coordinación lo autoriza. Hay que preguntar si es posible (PC4).'],
            ['Quien cuestiona', 'Y pensemos en las consecuencias (PC5): ¿quién se lleva la basura al terminar?'],
            ['Quien modera', 'Anotemos lo que ya acordamos y lo que no. Decidimos la próxima semana, con la respuesta de la coordinación.']
          ], ref: 'Diálogo para practicar (no viene de una fuente). Aplica las preguntas críticas del razonamiento práctico (Walton, Reed y Macagno, 2008); la PC3 (¿cuál es la más eficiente?) queda pendiente para la siguiente reunión.' },
          { t: 'intenta', tit: 'Actividad: deliberen en equipo', h: ['1. Escriban la pregunta práctica: «¿Qué debemos hacer sobre…?». La deliberación parte de una elección práctica (Walton y Krabbe).', '2. Propongan al menos dos opciones de acción (PC2).', '3. Para cada opción, anoten razones a favor y en contra, y denles un peso con la balanza de razones.', '4. Pasen la opción que va ganando por las cinco preguntas críticas.', '5. Decidan, y anoten también los desacuerdos que queden: el consenso no siempre se alcanza ni siempre es deseable.', '6. Revisen: ¿alguna posición se volvió más extrema al discutir? ¿Quedó fuera alguna persona o algún punto de vista?'] },
          { t: 'nota', k: 'tip', h: 'Algunas apelaciones cambian de valor según el tipo de argumento. La SEP señala que los argumentos ad misericordiam (a la compasión), como los ad baculum (a la amenaza), «tienen su hogar natural en el razonamiento práctico»: es más probable que sean falaces cuando se usan para que alguien crea algo (Hansen, SEP). Lo viste en el tema 2.3.' }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Argumento práctico', q: '¿Cuál de estos es un argumento práctico?', ops: ['«El agua hierve a menos de 100 °C en la Ciudad de México, porque a mayor altitud la presión del aire es menor.»', '«Conviene apagar los proyectores al salir, porque así se gasta menos electricidad.»', '«La Luna no tiene luz propia, porque refleja la del Sol.»', '«Mañana lloverá, porque el pronóstico lo anuncia.»'], ok: 1,
          porOps: ['Su conclusión dice cómo son las cosas: es teórico.', 'Correcto: justifica el valor de una acción.', 'Explica un hecho: es teórico.', 'Es una predicción: dice qué pasará, no qué hacer.'],
          pasos: [['Teórico:', 'apoya la verdad o la probabilidad de una afirmación.'], ['Práctico:', 'justifica el valor de un curso de acción.'], ['Pista:', 'busca «conviene», «debemos» o «hay que» en la conclusión.']] },
        { t: 'vf', tema: 'Aristóteles', q: 'Según Aristóteles (<i>Ética nicomáquea</i> III, 3), indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'Deliberamos sobre los fines.', v: false, por: 'Deliberamos sobre los medios: el médico no delibera si curará.' },
          { txt: 'No deliberamos sobre los solsticios ni sobre la salida de los astros.', v: true, por: 'Se mueven, pero siempre de la misma manera.' },
          { txt: 'Si en el análisis llegamos a algo imposible, abandonamos la búsqueda.', v: true, por: 'Por ejemplo, si se necesita dinero y no se puede conseguir.' },
          { txt: 'Lo último en el orden del análisis parece ser lo primero en el orden de la generación.', v: true, por: 'Es la comparación con el análisis geométrico.' },
          { txt: 'En los asuntos importantes, conviene deliberar a solas, sin pedir ayuda.', v: false, por: 'En los asuntos importantes llamamos a otros para que nos ayuden a deliberar.' }
        ], pasos: [['Sobre qué:', 'sobre lo que está en nuestro poder y puede hacerse.'], ['Qué se delibera:', 'los medios, no el fin.'], ['Cómo:', 'del fin hacia atrás, hasta lo que podemos hacer.']] },
        { t: 'ordena', tema: 'El médico', q: 'Ordena el razonamiento del médico que describe Aristóteles en la <i>Metafísica</i> (VII, 7), del primero al último.', mostrar: ['Para eso se necesita calor en el cuerpo.', 'Se propone el fin: que el paciente sane.', 'Frota, y empieza el proceso hacia la salud: el «hacer».', 'Para sanar se necesita un estado uniforme del cuerpo.', 'El médico puede producir calor frotando: ahí termina el pensar.'], orden: [3, 1, 5, 2, 4],
          pasos: [['1.', 'El fin: que el paciente sane.'], ['2 y 3.', 'Lo que se necesita: un estado uniforme del cuerpo y, para eso, calor.'], ['4.', 'Algo que el médico mismo puede producir: calor, frotando.'], ['5.', 'Empieza el hacer, en el orden inverso.']] },
        { t: 'relaciona', tema: 'Preguntas críticas', q: 'Relaciona cada pregunta crítica del razonamiento práctico con lo que revisa.', pares: [
          ['PC1', 'Otras metas que podrían chocar con la meta'],
          ['PC2', 'Acciones distintas que también lograrían la meta'],
          ['PC3', 'Cuál de las acciones es la más eficiente'],
          ['PC4', 'Si en la práctica es posible realizar la acción'],
          ['PC5', 'Consecuencias que también hay que tomar en cuenta']
        ], pasos: [['Esquema:', 'tengo una meta G; la acción A es un medio para lograr G; luego, debo realizar A.'], ['PC1 y PC2:', 'otras metas y otras acciones.'], ['PC3, PC4 y PC5:', 'eficiencia, posibilidad y consecuencias.']] },
        { t: 'clasifica', tema: 'Tipos de diálogo', q: '¿Qué tipo de diálogo es cada situación, según Walton y Krabbe?', cats: CATS_DI, items: [
          { txt: 'El grupo debe decidir a qué museo ir de excursión con el presupuesto que tiene.', cat: 'del', por: 'Parte de una elección práctica: decidir qué hacer.' },
          { txt: 'Dos equipos discuten cuántas horas de cancha le tocan a cada uno.', cat: 'neg', por: 'Hay un conflicto de intereses y se busca un arreglo.' },
          { txt: 'Quieres convencer a una amistad de que el ajolote no es un pez, sino un anfibio.', cat: 'per', por: 'Hay un conflicto de opiniones y buscas persuadir.' },
          { txt: 'Un laboratorio revisa la evidencia para probar si un medicamento funciona.', cat: 'ind', por: 'Se necesita una prueba y se verifica la evidencia.' },
          { txt: 'Un equipo de investigación busca una explicación de por qué se secó un lago.', cat: 'des', por: 'Se necesita una explicación: se busca una hipótesis.' },
          { txt: 'Preguntas en la ventanilla qué documentos necesitas para tu credencial.', cat: 'inf', por: 'Se necesita información y se obtiene.' },
          { txt: 'En una discusión, cada quien solo busca humillar a la otra persona frente al público.', cat: 'eri', por: 'Es un conflicto personal: se ataca al oponente.' }
        ], pasos: [['Deliberación:', 'elección práctica; decidir qué hacer.'], ['Negociación:', 'conflicto de intereses; llegar a un arreglo.'], ['Persuasión:', 'conflicto de opiniones; resolver la cuestión.'], ['Indagación y descubrimiento:', 'probar una hipótesis o encontrarla.'], ['Información y erística:', 'intercambiar información o atacar al oponente.']] },
        { t: 'completa', tema: 'Balanza de razones', q: 'Con el modelo de la balanza: las razones a favor pesan 3, 3 y 1; las razones en contra, 2, 2 y 0. Escribe los resultados.', huecos: [
          { l: 'Suma a favor = 3 + 3 + 1 = ______', r: ['7'] },
          { l: 'Suma en contra = 2 + 2 + 0 = ______', r: ['4'] },
          { l: 'Diferencia = 7 − 4 = ______', r: ['3', '+3'] },
          { l: 'La balanza se inclina ______ (escribe «a favor» o «en contra»).', r: ['a favor', 'favor'] }
        ], pasos: [['Suma a favor:', '3 + 3 + 1 = 7.'], ['Suma en contra:', '2 + 2 + 0 = 4.'], ['Diferencia:', '7 − 4 = +3: la balanza se inclina a favor, y la viga gira 3 × 4° = 12°.']] },
        { t: 'opcion', tema: 'Polarización de grupo', q: 'Según la SEP, ¿qué es la polarización de grupo?', ops: ['Que un grupo se divida en dos bandos del mismo tamaño', 'Que la posición o tendencia inicial de cada integrante se vuelva más extrema después de discutir en grupo', 'Que el grupo llegue siempre al consenso', 'Que una persona imponga su opinión con amenazas'], ok: 1,
          porOps: ['No se trata del tamaño de los bandos, sino de que las posiciones se vuelvan más extremas.', 'Correcto: es la definición que da la SEP (Isenberg, 1986).', 'Es lo contrario: la discusión puede dejar a la gente más en desacuerdo.', 'Eso se parece más a un ad baculum.'],
          pasos: [['Sunstein (2002):', 'después de argumentar, la gente puede quedar más en desacuerdo.'], ['Isenberg (1986):', 'la posición inicial se vuelve más extrema tras discutir en grupo.']] },
        { t: 'abierta', tema: 'Tu deliberación', q: 'Elige una decisión de tu grupo o de tu comunidad. Escribe el razonamiento práctico (meta, acción y conclusión), pásalo por las cinco preguntas críticas y di qué decidirías.', criterios: ['Escribí la meta G y la acción A.', 'Busqué al menos una acción alternativa (PC2).', 'Revisé si la acción es posible (PC4) y sus consecuencias (PC5).', 'Anoté razones a favor y en contra, con su peso.', 'Mi decisión toma en cuenta las objeciones, sin atacar a nadie.'],
          por: 'Respuesta modelo (ejemplo para practicar). Meta: que el grupo entregue a tiempo el proyecto final. Acción: repartir el trabajo por temas. Conclusión: conviene repartirlo. PC1: también queremos que todo el equipo aprenda todos los temas; para eso, cada quien explicará su parte a los demás. PC2: otra opción es trabajar todo juntos, pero el tiempo no alcanza. PC4: es posible, porque somos cuatro y hay cuatro temas. PC5: si alguien falta, su parte se atrasa; acordamos una revisión a la mitad del plazo. Decisión: repartir por temas, con explicaciones y una revisión.' }
      ]
    },
    glosario: [
      ['Argumento teórico', 'Apoya la verdad (o la probabilidad o plausibilidad) de una afirmación verificable.', 'Dutilh Novaes y Lewiński, SEP'],
      ['Argumento práctico', 'Justifica el valor de un curso de acción; forma gran parte de la deliberación jurídica y política y de las decisiones cotidianas.', 'Dutilh Novaes y Lewiński, SEP'],
      ['Razón práctica', 'Capacidad humana general de resolver, mediante la reflexión, la pregunta de qué se ha de hacer.', 'Wallace y Kiesewetter, SEP'],
      ['Deliberación (Aristóteles)', 'Investigación sobre lo que está en nuestro poder y puede hacerse; no versa sobre los fines, sino sobre los medios.', 'Aristóteles, Ética nicomáquea III, 3'],
      ['Elección', 'Deseo deliberado de cosas que están en nuestro poder.', 'Aristóteles, Ética nicomáquea III, 3'],
      ['Análisis y generación', 'Del fin hacia atrás hasta lo que podemos hacer (pensar) y, de ahí, de vuelta al fin (hacer): lo último del análisis es lo primero de la generación.', 'Aristóteles, Ética nicomáquea III, 3; Metafísica VII, 7'],
      ['Sabiduría práctica (frónesis)', 'Virtud de quien delibera bien; a veces se traduce como «prudencia». «La virtud hace recto el fin; la sabiduría práctica, lo que conduce a él».', 'Kraut, SEP; Wikipedia, «Frónesis»'],
      ['Silogismo práctico', 'Una premisa mayor identifica un bien que hay que lograr y una premisa menor lo ubica en la situación presente.', 'Kraut, SEP'],
      ['Género deliberativo', 'Discurso ante la asamblea que exhorta a hacer o a no hacer algo futuro, por ser conveniente o perjudicial.', 'Aristóteles, Retórica I, 3; Rapp, SEP'],
      ['Razonamiento práctico (esquema)', 'Tengo una meta G; realizar la acción A es un medio para lograr G; luego, debo realizar A.', 'Walton, Reed y Macagno (2008), en Wikipedia'],
      ['Preguntas críticas', 'Preguntas que acompañan a un esquema y ayudan a decidir si un uso concreto del argumento es correcto, débil o falaz.', 'Hansen, SEP'],
      ['Argumento conductivo', 'Apoya su conclusión acumulando razones que no son decisivas.', 'Groarke, SEP'],
      ['Nivel dialéctico', 'Parte de un argumento que sopesa puntos de vista alternativos y responde a las objeciones.', 'Johnson (2000), en Groarke, SEP'],
      ['Maximizar', 'Elegir la acción con la utilidad esperada más alta, según lo que se prefiere y lo probable que es cada resultado.', 'Wallace y Kiesewetter, SEP'],
      ['Satisfacer («satisficing»)', 'Conformarse con una opción suficientemente buena, aunque haya otras que prometan más.', 'Slote (1989), en Wallace y Kiesewetter, SEP'],
      ['Acrasia', 'Debilidad de la voluntad: no formar la intención que uno mismo reconoce que piden sus razones.', 'Wallace y Kiesewetter, SEP'],
      ['Diálogo de deliberación', 'Parte de una elección práctica; cada participante busca ajustar metas y acciones, y el diálogo busca decidir qué hacer.', 'Walton y Krabbe (1995), en Groarke, SEP'],
      ['Consenso', 'Eliminar o resolver una diferencia de opinión; muchas teorías lo ven como la meta última de la argumentación.', 'Dutilh Novaes y Lewiński, SEP'],
      ['Democracia deliberativa', 'Para que una decisión sea legítima, debe precederla una deliberación pública auténtica: una amplia discusión de pros y contras.', 'Dutilh Novaes y Lewiński, SEP'],
      ['Contrapúblicos', 'Espacios de deliberación propios que forman quienes quedan excluidos de la esfera pública.', 'Fraser (1990), en Dutilh Novaes y Lewiński, SEP'],
      ['Desacuerdo profundo', 'Desacuerdo en el que la argumentación tiene muy poco potencial para llevar al consenso; para acordar, las partes necesitan coincidir en qué cuenta como argumento legítimo o evidencia convincente.', 'Fogelin (1985), en Dutilh Novaes y Lewiński, SEP'],
      ['Polarización de grupo', 'La posición o tendencia inicial de cada integrante se vuelve más extrema después de discutir en grupo.', 'Isenberg (1986), en Dutilh Novaes y Lewiński, SEP'],
      ['Democracia agonista', 'El conflicto no se elimina, pero se maneja: la deliberación puede transformar la hostilidad en formas de disputa más constructivas.', 'Mouffe (2000), en Dutilh Novaes y Lewiński, SEP']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (2024). <a href="https://www.cch.unam.mx/sites/default/files/programas2024/Filosofia_I_y_II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio 2024. Área Histórico-Social. Filosofía I-II</i></a>, primera edición, julio de 2024 (temática «Argumentación filosófica y toma de decisiones razonables»; propósito de la unidad 2, «la toma de decisiones razonables» y «la construcción de acuerdos en la resolución razonada y pacífica de conflictos»; presentación, «la deliberación práctica»; segundo aprendizaje de la unidad).',
      'Bibliografía de la unidad 2 del programa relacionada con este tema: Aristóteles (2019). <i>Retórica</i>. UNAM; Camps, V. (1995). <i>Ética, retórica, política</i>. Alianza; Eemeren, F. H. van y Grootendorst, R. (2011). <i>Una teoría sistemática de la argumentación. La perspectiva pragmadialéctica</i>. Biblos; Vega, L. y Olmos, P. (2011). <i>Compendio de lógica, argumentación y retórica</i>. Trotta; Walton, D. (2008). <i>Informal Logic. A pragmatic approach</i>. Cambridge UP; Weston, A. (1994). <i>Las claves de la argumentación</i>. Ariel.',
      'Aristóteles. <a href="http://classics.mit.edu/Aristotle/nicomachaen.3.iii.html" target="_blank" rel="noopener"><i>Nicomachean Ethics</i>, libro III</a> (trad. de W. D. Ross); <a href="http://classics.mit.edu/Aristotle/metaphysics.7.vii.html" target="_blank" rel="noopener"><i>Metaphysics</i>, libro VII</a> (trad. de W. D. Ross); <a href="http://classics.mit.edu/Aristotle/rhetoric.1.i.html" target="_blank" rel="noopener"><i>Rhetoric</i>, libro I</a> (trad. de W. Rhys Roberts). The Internet Classics Archive, MIT. Las citas de esta página son traducción propia.',
      'Wallace, R. J. y Kiesewetter, B. (2003; rev. 2024). <a href="https://plato.stanford.edu/entries/practical-reason/" target="_blank" rel="noopener">«Practical Reason»</a>. <i>Stanford Encyclopedia of Philosophy</i> (§1, razón teórica y práctica, acrasia; §5, maximizar, satisfacer, planes, riesgo y el ejemplo de Thomson).',
      'Kraut, R. (2001; rev. 2026). <a href="https://plato.stanford.edu/entries/aristotle-ethics/" target="_blank" rel="noopener">«Aristotle\'s Ethics»</a>. <i>Stanford Encyclopedia of Philosophy</i> (§4, sabiduría práctica; §5.2, la persona buena delibera bien; §5.3, silogismo práctico y 1144a7-8).',
      'Rapp, C. (2002; rev. 2022). <a href="https://plato.stanford.edu/entries/aristotle-rhetoric/" target="_blank" rel="noopener">«Aristotle\'s Rhetoric»</a>. <i>Stanford Encyclopedia of Philosophy</i> (§2, los tres géneros del discurso).',
      'Dutilh Novaes, C. y Lewiński, M. (2021; rev. 2026). <a href="https://plato.stanford.edu/entries/argument/" target="_blank" rel="noopener">«Argument and Argumentation»</a>. <i>Stanford Encyclopedia of Philosophy</i> (§2, argumentos teóricos y prácticos; §3.2, Mill y Taylor Mill; §3.3, consenso, democracia deliberativa, críticas, polarización y agonismo).',
      'Groarke, L. (1996; rev. 2026). <a href="https://plato.stanford.edu/entries/logic-informal/" target="_blank" rel="noopener">«Informal Logic»</a>. <i>Stanford Encyclopedia of Philosophy</i> (§3.2, los siete tipos de diálogo de Walton y Krabbe y el nivel dialéctico de Johnson; §4.1, argumentos conductivos).',
      'Hansen, H. (2015; rev. 2024). <a href="https://plato.stanford.edu/entries/fallacies/" target="_blank" rel="noopener">«Fallacies»</a>. <i>Stanford Encyclopedia of Philosophy</i> (§1, ad misericordiam y ad baculum en el razonamiento práctico; §3.6, esquemas argumentativos y preguntas críticas).',
      'Wikipedia en inglés: <a href="https://en.wikipedia.org/wiki/Practical_reason" target="_blank" rel="noopener">«Practical reason»</a> (esquemas de Walton, Reed y Macagno, 2008, pp. 94-95, y de Atkinson, Bench-Capon y McBurney, 2005) y <a href="https://en.wikipedia.org/wiki/Argumentation_scheme" target="_blank" rel="noopener">«Argumentation scheme»</a>; Wikipedia en español: <a href="https://es.wikipedia.org/wiki/Fr%C3%B3nesis" target="_blank" rel="noopener">«Frónesis»</a>.'
    ]
  });
})();
