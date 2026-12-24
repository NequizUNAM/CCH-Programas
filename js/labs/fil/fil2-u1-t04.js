/* FIL2-U1-T04 · 1.4 Ética y diversidad cultural (verificación 122)
   HERO: Montaigne · Sumner · Villoro · Taylor · Olivé · Lugones · UNESCO
   Fuentes comprobadas (sin inventar): programa 2024 de Filosofía II (unidad 1: presentación, aprendizaje 2, temática 1.4
   y bibliografía); UNESCO, Declaración Universal sobre la Diversidad Cultural (2001), arts. 1, 2, 4, 5 y 7 (Cátedra UNESCO
   de Derechos Humanos, UNAM); CPEUM, art. 2 (Cámara de Diputados; párrafos reformados DOF 30-09-2024, apartado C adicionado
   DOF 09-08-2019); INEGI, comunicado 24/21 (Censo 2020), y CONAPO (Lara Castañeda, 2024), que precisa que el 6.1 % es de la
   población de tres años y más (con el total de 126 014 024 habitantes daría 5.8 %; comprobado con PHP); INALI, mapa de la diversidad cultural de México; W. G. Sumner,
   Folkways (1906), §§ 13 y 15 (Gutenberg 24253); Montaigne, Essais I 31 (Wikisource, ejemplar de Burdeos); L. Villoro,
   «Aproximaciones a una ética de la cultura», en Estado plural, pluralidad de culturas (Paidós/UNAM), pp. 110, 115, 118,
   121, 125 y 128, citado por L. D. Reyes Sáenz (CIALC-UNAM) y por M. T. Ramírez (Saberes 1, 2008), y El poder y el valor,
   pp. 147-148 (Reyes Sáenz); I. A. Beltrán García (Ideas y Valores 69, 2020); G. J. Mañón Garibay, «Ética y pluralidad
   cultural: hacia una ética de la cultura» (vLex); L. Olivé, «Un modelo multiculturalista más allá de la tolerancia»
   (Diánoia XLVIII, 51, 2003, pp. 83-96) y recuadro «Multiculturalidad» (SIPIG-UNAM); S. Song, «Multiculturalism», SEP
   (rev. 2024), con las citas de C. Taylor (1994) y G. Coulthard (2007); M. Lugones, «Colonialidad y género» (Tabula Rasa 9,
   2008, pp. 73-101). Las cinco culturas A-E de la figura 1 y el techo con cuatro postes de la figura 2 son recursos de esta
   página; encuadre, rótulos y piezas 3D comprobados con PHP. Conserva saltos de línea LF. */
(function () {
  'use strict';
  var T = FIL.svgTexto;
  var RMQ = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  /* ancho real de un texto: los renglones se parten según lo que mide */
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
  function minus(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
  function f1(x) { return (Math.round(x * 10) / 10).toString(); }
  function f2(x) { return (Math.round(x * 100) / 100).toString(); }
  function cl01(u) { return u < 0 ? 0 : (u > 1 ? 1 : u); }
  function sube(u) { return u <= 0 ? 0 : (u >= 1 ? 1 : (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2)); }
  /* reloj: llama paso(t) en cada cuadro durante ms milisegundos con las transiciones del motor (así se pausa cuando
     la figura no se ve); al terminar llama paso(ms). Con movimiento reducido salta al final. */
  function reloj(esc, ms, paso) {
    var t0 = performance.now(), px = {};
    Object.defineProperty(px, 'u', { get: function () { return 0; }, set: function (v) { paso(v >= 1 ? ms : Math.min(ms, performance.now() - t0)); } });
    esc.anima(px, { u: 1 }, RMQ ? 0 : ms);
  }
  function cuerpo(M, r, h, col, cab, ari) {
    return [M.cilindro(r, r * 0.8, h, 16, { color: col, arista: ari, pos: [0, h / 2, 0] }), M.esfera(r * 0.8, 10, 14, { color: cab, arista: ari, pos: [0, h + r * 0.8 + 0.02, 0] })];
  }
  function en3d(api) { return api.fig.getAttribute('data-modo') === '3d'; }

  /* ======================================================================
     Figura 1: tres maneras de mirar la diversidad cultural. Cinco culturas (A a E, recurso de esta página), cada una
     con una persona sobre su plataforma. Etnocentrismo: la propia (C, «nosotros») queda arriba y las demás más abajo
     cuanto más se alejan de ella (Sumner: «todos los demás se miden y se califican con referencia a él»).
     Relativismo: todas a la misma altura, separadas por muros (ninguna comparación). Pluralismo cultural: un piso
     común, los derechos humanos (UNESCO, art. 4), sobre el que todas dialogan e intercambian (arts. 1 y 2).
     Un cambio entre dos actitudes pasa por el estado neutro: primero se deshace una y luego se arma la otra.
     ====================================================================== */
  var ACT = [
    { id: 'etno', nombre: 'Etnocentrismo', k: '#B45309', tx: '#92400E', pa: '#FEF3C7', c3: '#FBBF24', tag: 'Lo propio es la medida',
      franja: 'Etnocentrismo: el propio grupo es el centro y la medida de todo. Las otras culturas quedan más abajo cuanto más se alejan de «nosotros».',
      info: '<p>«Etnocentrismo es el nombre técnico de esta visión de las cosas en la que el propio grupo es el centro de todo, y todos los demás se miden y se califican con referencia a él» (W. G. Sumner, <i>Folkways</i>, 1906, § 15; traducción de esta página).</p><p>Marcelo Dascal llama «comparación denigrante» a la que considera inferiores a las otras culturas: sus valores tendrían «vigencia regional», y los europeos occidentales, «vigencia universal» (según G. J. Mañón Garibay).</p>' },
    { id: 'rel', nombre: 'Relativismo', k: '#475569', tx: '#334155', pa: '#F1F5F9', c3: '#CBD5E1', tag: 'Ninguna comparación',
      franja: 'Relativismo: todas las culturas quedan a la misma altura, pero separadas por muros: no se admite ninguna comparación ni un criterio común.',
      info: '<p>Como respuesta a la comparación denigrante, quienes defienden el relativismo «rechazan todo tipo de comparación»: comparar obliga a emplear las categorías de la propia cultura, y eso no permite una mirada «neutral» y «objetiva» (G. J. Mañón Garibay).</p><p>En la temática 1.2 viste las tesis del relativismo (Gowans) y las objeciones de Westacott: la más seria es que acepta males evidentes.</p>' },
    { id: 'plu', nombre: 'Pluralismo cultural', k: '#0F766E', tx: '#115E59', pa: '#CCFBF1', c3: '#5EEAD4', tag: 'Diálogo con un piso común',
      franja: 'Pluralismo cultural: las culturas dialogan e intercambian sobre un piso común, los derechos humanos, que ninguna puede invocar su cultura para romper.',
      info: '<p>«El pluralismo cultural constituye la respuesta política al hecho de la diversidad cultural. Inseparable de un contexto democrático, el pluralismo cultural es propicio a los intercambios culturales» (UNESCO, <i>Declaración Universal sobre la Diversidad Cultural</i>, 2001, art. 2).</p><p>Su piso es común: «Nadie puede invocar la diversidad cultural para vulnerar los derechos humanos garantizados por el derecho internacional, ni para limitar su alcance» (art. 4). No es lo mismo que el pluralismo de valores de la temática 1.2.</p>' }
  ];
  var IDA = {}; ACT.forEach(function (a, k) { IDA[a.id] = k; });
  /* t3: color de la letra en la cara de la plataforma 3D (la cara del frente queda sombreada; contraste ≥ 4.5 con PHP) */
  var CUL = [
    { l: 'A', f: '#BFDBFE', b: '#1D4ED8', tx: '#1E3A8A', t3: '#1E3A8A' },
    { l: 'B', f: '#FBCFE8', b: '#BE185D', tx: '#831843', t3: '#76163C' },
    { l: 'C', f: '#BBF7D0', b: '#15803D', tx: '#14532D', t3: '#124B29' },
    { l: 'D', f: '#DDD6FE', b: '#6D28D9', tx: '#4C1D95', t3: '#4C1D95' },
    { l: 'E', f: '#FED7AA', b: '#C2410C', tx: '#7C2D12', t3: '#702910' }
  ];
  /* geometría (unidades del 3D; la 2D usa k px por unidad): separación s, ancho de plataforma w, altura neutra h0,
     grosor del piso común SL, altura de los muros WH, radio r y alto hb del cuerpo; T: duración de un cambio (ms) */
  var G1 = { s: 1.3, w: 0.8, h0: 0.32, SL: 0.12, WH: 1.45, r: 0.16, hb: 0.5, T: 1000 };
  G1.HC = G1.hb + 0.8 * G1.r + 0.02;   /* centro de la cabeza sobre la plataforma: 0.648 */
  G1.PH = G1.HC + 0.8 * G1.r;          /* punta de la cabeza: 0.776 */
  var HETNO = [0.5, 0.85, 1.4, 0.85, 0.5];
  function X1(i) { return (i - 2) * G1.s; }
  var PARES = []; for (var i1 = 0; i1 < 5; i1++) for (var j1 = i1 + 1; j1 < 5; j1++) PARES.push([i1, j1]);
  /* altura del arco entre dos cabezas: más alto cuanto más lejos están */
  function apice(p) { return 0.16 + 0.19 * (p[1] - p[0]); }
  function estadoDe(a) {
    return { h: a === 'etno' ? HETNO.slice() : [G1.h0, G1.h0, G1.h0, G1.h0, G1.h0], muro: a === 'rel' ? 1 : 0, piso: a === 'plu' ? 1 : 0, nos: a === 'etno' ? 1 : 0 };
  }
  function mezclaE(A, B, u) {
    return { h: A.h.map(function (x, i) { return x + (B.h[i] - x) * u; }), muro: A.muro + (B.muro - A.muro) * u, piso: A.piso + (B.piso - A.piso) * u, nos: A.nos + (B.nos - A.nos) * u };
  }
  /* rasgo de un estado: la única actitud que se ve en él (las transiciones nunca mezclan dos) */
  function rasgo(E) { return E.piso > 0.001 ? 'plu' : (E.muro > 0.001 ? 'rel' : (E.nos > 0.001 ? 'etno' : null)); }
  function arcosDe(E) { return sube(cl01((E.piso - 0.35) / 0.65)); }
  /* DV: actitud elegida (act), estado de partida (E0, de) y tiempos de la transición en 2D y en 3D; lo demás es del laboratorio */
  var DV = { act: null, de: null, E0: null, t2: G1.T, t3: G1.T, raf: 0, corrida: 0, i: 0, hechos: {}, colocadas: [], nueva: null, intentos: {}, resp: null, intR: [] };
  function estadoEn(t) {
    var T2 = G1.T / 2, N = estadoDe(null), A = DV.E0 || estadoDe(DV.de), B = estadoDe(DV.act);
    if (DV.de && DV.act && DV.de !== DV.act) return t < T2 ? mezclaE(A, N, sube(t / T2)) : mezclaE(N, B, sube((t - T2) / T2));
    return mezclaE(A, B, sube(t / G1.T));
  }
  var DEF_DV = 'Elige una actitud en las tarjetas o en la lista: las cinco culturas se acomodan según lo que esa actitud dice de la diversidad.';
  var AFI1 = [
    { q: 'Nuestro grupo es el centro de todo, y a los demás hay que medirlos y calificarlos con referencia a nosotros.', p: 'etno', por: 'Es la definición de etnocentrismo de W. G. Sumner (<i>Folkways</i>, 1906, § 15).' },
    { q: 'No hay manera legítima de comparar una cultura con otra: toda comparación la distorsiona.', p: 'rel', por: 'Así describe Mañón Garibay la postura relativista: rechaza todo tipo de comparación, porque cualquier comparación distorsiona y denigra a la cultura ajena.' },
    { q: 'Ante la diversidad cultural, la respuesta política es el pluralismo cultural, inseparable de un contexto democrático.', p: 'plu', por: 'Es el artículo 2 de la Declaración Universal sobre la Diversidad Cultural (UNESCO, 2001).' },
    { q: 'Al comparar, siempre usamos las categorías de nuestra cultura; por eso no existe una mirada neutral ni objetiva entre culturas.', p: 'rel', por: 'Es la razón del relativismo que expone Mañón Garibay: para comparar hay que emplear las categorías de la propia cultura.' },
    { q: 'Cada grupo cree que sus costumbres son las únicas correctas, y las costumbres distintas de otros grupos le despiertan desdén.', p: 'etno', por: 'Es la descripción de Sumner: «Cada grupo piensa que sus propias costumbres son las únicas correctas» (§ 15).' },
    { q: 'Nadie puede invocar la diversidad cultural para vulnerar los derechos humanos ni para limitar su alcance.', p: 'plu', por: 'Es el piso común del pluralismo: artículo 4 de la Declaración de la UNESCO.' },
    { q: 'Los valores de los otros pueblos solo valen en su región; los nuestros valen en todo el mundo.', p: 'etno', por: 'Es la «comparación denigrante» que describe Marcelo Dascal: «vigencia regional» para los otros, «vigencia universal» para los propios (según Mañón Garibay).' },
    { q: 'Cada cultura tiene criterios internos para criticar sus propias creencias y formas de vida, sin abandonar su manera de ver el mundo.', p: 'plu', por: 'Es la idea de Villoro (<i>El poder y el valor</i>, pp. 147-148, según Reyes Sáenz): las culturas pueden criticarse sin imponer una sola medida. No es relativismo, porque sí hay crítica, ni etnocentrismo, porque los criterios no vienen de una sola cultura.' },
    { q: 'Cada sociedad solo puede juzgarse con sus propias normas.', p: 'rel', por: 'Es el relativismo normativo que critica Westacott (temática 1.2): juzga a cada sociedad solo con sus propias normas.' }
  ];
  var RESP1 = [
    { t: 'No: nadie puede invocar la diversidad cultural para vulnerar los derechos humanos.', ok: true, por: 'Es el artículo 4: «La defensa de la diversidad cultural es un imperativo ético, inseparable del respeto de la dignidad de la persona humana. […] Nadie puede invocar la diversidad cultural para vulnerar los derechos humanos garantizados por el derecho internacional, ni para limitar su alcance».' },
    { t: 'Sí, si la tradición es muy antigua.', ok: false, por: 'La antigüedad no cambia nada: el artículo 4 no hace excepciones.' },
    { t: 'Sí, si la mayoría del grupo la aprueba.', ok: false, por: 'Tampoco: el artículo 4 protege en particular los derechos de las personas que pertenecen a minorías y los de los pueblos autóctonos.' },
    { t: 'Sí, mientras otra cultura no la critique.', ok: false, por: 'No depende de lo que digan otras culturas: es un límite común para todas.' }
  ];
  /* geometría 2D: k px por unidad; Yf, línea del suelo */
  function g1(m) { var k = m ? 56 : 92; return { m: m, k: k, W: m ? 400 : 720, Yf: (m ? 66 : 50) + Math.round(2.6 * k) }; }
  function cx1(G, i) { return G.W / 2 + X1(i) * G.k; }
  /* posiciones 2D de un estado: base y cimas de las plataformas, alto de muros y piso, arcos */
  function geo1(G, E) {
    var k = G.k, Yf = G.Yf, b = G1.SL * E.piso, o = { base: Yf - b * k, top: [], ar: [], arc: arcosDe(E), muro: G1.WH * k * E.muro, piso: G1.SL * k * E.piso };
    for (var i = 0; i < 5; i++) o.top.push(Yf - (b + E.h[i]) * k);
    PARES.forEach(function (p) {
      var ya = o.top[p[0]] - (G1.HC + 0.07) * k, yb = o.top[p[1]] - (G1.HC + 0.07) * k, xa = cx1(G, p[0]), xb = cx1(G, p[1]);
      o.ar.push('M' + f1(xa) + ' ' + f1(ya) + ' Q' + f1((xa + xb) / 2) + ' ' + f1((ya + yb) / 2 - 2 * apice(p) * k) + ' ' + f1(xb) + ' ' + f1(yb));
    });
    o.yDia = Yf - (G1.SL + G1.h0 + G1.HC + 0.07 + apice([0, 4])) * k - 12;
    return o;
  }
  function persona2d(G, i) {
    var k = G.k, c = CUL[i], rb = G1.r * k, rt = 0.8 * G1.r * k, hb = G1.hb * k, sw = G.m ? 1.5 : 2;
    return '<path d="M' + f1(-rb) + ' 0 L' + f1(-rt) + ' ' + f1(-hb) + ' L' + f1(rt) + ' ' + f1(-hb) + ' L' + f1(rb) + ' 0 Z" fill="' + c.f + '" stroke="' + c.b + '" stroke-width="' + sw + '" stroke-linejoin="round"/>' +
      '<circle cx="0" cy="' + f1(-G1.HC * k) + '" r="' + f1(0.8 * G1.r * k) + '" fill="' + c.f + '" stroke="' + c.b + '" stroke-width="' + sw + '"/>';
  }
  /* huecos de una tarjeta: uno por cada afirmación de esa actitud (tres) */
  function huecos(a, cx0, cy, rT, m) {
    var o = '', puestas = DV.colocadas.filter(function (j) { return AFI1[j].p === a.id; });
    for (var j = 0; j < 3; j++) {
      var cx = cx0 + j * (2 * rT + 8), jj = puestas[j];
      if (jj == null) o += '<circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="' + (rT - 1) + '" fill="#FFFFFF" stroke="' + a.k + '" stroke-width="1.5" stroke-dasharray="4 3"/>';
      else o += '<g class="fil-pi__f' + (DV.nueva === jj ? ' fil-pi__nueva' : '') + '" data-f="' + jj + '"><circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="' + rT + '" fill="' + a.k + '" stroke="#FFFFFF" stroke-width="2"/>' + T(cx, f1(cy + (m ? 5.5 : 5)), String(jj + 1), { s: m ? 16 : 14, c: '#FFFFFF' }) + '</g>';
    }
    return o;
  }
  function svgDiv(api) {
    var m = !!(api && api.movil), G = g1(m), W = G.W, k = G.k, Yf = G.Yf, A = DV.act ? ACT[IDA[DV.act]] : null;
    var E = estadoEn(DV.t2), o = geo1(G, E), s = '', fs = m ? 16 : 14, Pl = ACT[2], Et = ACT[0];
    if (m) s += T(W / 2, 28, 'Tres maneras de mirar', { s: 17, c: '#334155' }) + T(W / 2, 50, 'la diversidad cultural', { s: 17, c: '#334155' });
    else s += T(W / 2, 30, 'Tres maneras de mirar la diversidad cultural', { s: 16, c: '#334155' });
    /* el suelo */
    s += '<rect x="' + f1(W / 2 - 3.35 * k) + '" y="' + Yf + '" width="' + f1(6.7 * k) + '" height="8" rx="4" fill="#E2E8F0" stroke="#CBD5E1"/>';
    /* pluralismo: el piso común, los arcos del diálogo (se dibujan con dashoffset) y sus rótulos */
    s += '<g' + (DV.act === 'plu' ? ' data-id="plu"' : '') + '><rect data-pi="1" x="' + f1(W / 2 - 3.25 * k) + '" y="' + f1(Yf - o.piso) + '" width="' + f1(6.5 * k) + '" height="' + f1(o.piso) + '" rx="3" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.5" opacity="' + (o.piso > 0.5 ? 1 : 0) + '"/>';
    PARES.forEach(function (p, n) { s += '<path data-ar="' + n + '" d="' + o.ar[n] + '" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="' + f2(1 - o.arc) + '" fill="none" stroke="#0F766E" stroke-width="' + (m ? 2 : 2.5) + '" stroke-linecap="round" opacity="' + (o.arc > 0.005 ? 0.85 : 0) + '"/>'; });
    s += T(W / 2, f1(o.yDia), 'Diálogo e intercambio', { s: fs, c: Pl.tx, extra: ' data-et="dia" opacity="' + f2(o.arc) + '"' });
    s += T(W / 2, Yf + 30, 'Derechos humanos: piso común', { s: fs, c: Pl.tx, extra: ' data-et="piso" opacity="' + f2(E.piso) + '"' }) + '</g>';
    /* relativismo: muros entre las culturas */
    s += '<g' + (DV.act === 'rel' ? ' data-id="rel"' : '') + '>';
    for (var q = 0; q < 4; q++) s += '<rect data-mu="' + q + '" x="' + f1(W / 2 + ((q - 1.5) * G1.s - 0.05) * k) + '" y="' + f1(Yf - o.muro) + '" width="' + f1(0.1 * k) + '" height="' + f1(o.muro) + '" rx="2" fill="#CBD5E1" stroke="#475569" stroke-width="1.5" opacity="' + (o.muro > 0.3 ? 1 : 0) + '"/>';
    s += T(W / 2, f1(Yf - G1.WH * k - 14), 'Sin comparación', { s: fs, c: '#334155', extra: ' data-et="sin" opacity="' + f2(E.muro) + '"' }) + '</g>';
    /* plataformas, personas y letras de las cinco culturas */
    CUL.forEach(function (c, i) {
      var x = cx1(G, i), wp = G1.w * k;
      s += '<rect data-pl="' + i + '" x="' + f1(x - wp / 2) + '" y="' + f1(o.top[i]) + '" width="' + f1(wp) + '" height="' + f1(o.base - o.top[i]) + '" rx="4" fill="' + c.f + '" stroke="' + c.b + '" stroke-width="2"/>';
      s += '<g data-pe="' + i + '" transform="translate(' + f1(x) + ' ' + f1(o.top[i]) + ')">' + persona2d(G, i) + '</g>';
      s += T(x, f1((o.top[i] + o.base) / 2 + 6), c.l, { s: 16, c: c.tx, extra: ' data-le="' + i + '"' });
    });
    /* etnocentrismo: «nosotros» y «los otros» */
    s += '<g' + (DV.act === 'etno' ? ' data-id="etno"' : '') + '>' + T(cx1(G, 2), f1(o.top[2] - G1.PH * k - 12), 'Nosotros', { s: fs + 1, c: Et.tx, extra: ' data-et="nos" opacity="' + f2(E.nos) + '"' });
    [1, 3].forEach(function (i) { s += T(cx1(G, i), f1(o.top[i] - G1.PH * k - 12), 'Los otros', { s: fs, w: 600, c: '#334155', extra: ' data-et="o' + i + '" opacity="' + f2(E.nos) + '"' }); });
    s += '</g>';
    /* franja: por omisión, una instrucción; con una actitud, lo que hace con las culturas */
    var sx = m ? 14 : 20, sw = W - 2 * sx, fsS = m ? 16 : 15, yS = Yf + 46, fl = renglonesPx(A ? A.franja : DEF_DV, sw - 28, fsS, 600);
    var nS = Math.max.apply(null, [DEF_DV].concat(ACT.map(function (x) { return x.franja; })).map(function (t) { return renglonesPx(t, sw - 28, fsS, 600).length; })), hS = 18 + nS * (fsS + 5);
    s += '<rect x="' + sx + '" y="' + yS + '" width="' + sw + '" height="' + hS + '" rx="10" fill="' + (A ? A.pa : '#FFFFFF') + '" stroke="' + (A ? A.k : '#CBD5E1') + '" stroke-width="2"/>';
    var y0 = yS + 24 + Math.round((nS - fl.length) * (fsS + 5) / 2);
    fl.forEach(function (l, j) { s += T(W / 2, y0 + j * (fsS + 5), l, { s: fsS, w: 600, c: A ? A.tx : '#334155' }); });
    /* tarjetas de las tres actitudes, con un hueco para cada una de sus tres afirmaciones */
    var yB = yS + hS + 12, rT = m ? 14 : 13, H;
    if (!m) {
      var bw = 220, gap = 10, fsT = 16, fsM = 14, lh = fsM + 4;
      var tg = ACT.map(function (a) { return renglonesPx(a.tag, bw - 24, fsM, 600); }), nlT = Math.max.apply(null, tg.map(function (x) { return x.length; })), hb = 44 + nlT * lh + 2 * rT;
      ACT.forEach(function (a, q) {
        var x = 20 + q * (bw + gap), o2 = '<g data-id="' + a.id + '"><rect x="' + x + '" y="' + yB + '" width="' + bw + '" height="' + hb + '" rx="10" fill="' + a.pa + '" stroke="' + a.k + '" stroke-width="' + (DV.act === a.id ? 3.5 : 2.5) + '"/>';
        o2 += T(x + 12, yB + 24, a.nombre, { s: fsT, c: a.tx, a: 'start' });
        tg[q].forEach(function (l, j) { o2 += T(x + 12, yB + 24 + (j + 1) * lh, l, { s: fsM, w: 600, c: '#334155', a: 'start' }); });
        s += o2 + huecos(a, x + 12 + rT, yB + 34 + nlT * lh + rT, rT, m) + '</g>';
      });
      H = yB + hb + 10;
    } else {
      var bwm = W - 28, fsMm = 16, lhm = fsMm + 4, anH = 3 * 2 * rT + 2 * 8, wTx = bwm - 24 - anH - 8, y = yB;
      ACT.forEach(function (a) {
        var tgm = renglonesPx(a.tag, wTx, fsMm, 600), hbm = Math.max(20 + 16 + tgm.length * lhm, 2 * rT + 24);
        var o3 = '<g data-id="' + a.id + '"><rect x="14" y="' + y + '" width="' + bwm + '" height="' + hbm + '" rx="10" fill="' + a.pa + '" stroke="' + a.k + '" stroke-width="' + (DV.act === a.id ? 3.5 : 2.5) + '"/>';
        o3 += T(26, y + 24, a.nombre, { s: 16, c: a.tx, a: 'start' });
        tgm.forEach(function (l, j) { o3 += T(26, y + 24 + (j + 1) * lhm, l, { s: fsMm, w: 600, c: '#334155', a: 'start' }); });
        s += o3 + huecos(a, 14 + bwm - 12 - anH + rT, y + hbm / 2, rT, m) + '</g>';
        y += hbm + 10;
      });
      H = y;
    }
    var al = 'Cinco culturas, de la A a la E, cada una con una persona sobre su plataforma. ' + (A ? A.franja : 'Ninguna actitud elegida: las cinco plataformas están a la misma altura.') +
      (DV.colocadas.length ? ' Afirmaciones colocadas: ' + DV.colocadas.map(function (j) { return (j + 1) + ' en ' + minus(ACT[IDA[AFI1[j].p]].nombre); }).join('; ') + '.' : '');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* animación 2D: mueve las piezas que ya están dibujadas (los mismos estados que el 3D) */
  function pon2dDiv(api, t) {
    DV.t2 = t;
    var svg = api.fig.querySelector('.f23__2d svg'); if (!svg) return;
    var G = g1(!!api.movil), k = G.k, E = estadoEn(t), o = geo1(G, E);
    function pon(sel, f) { [].forEach.call(svg.querySelectorAll(sel), f); }
    pon('[data-pi]', function (r) { r.setAttribute('y', f1(G.Yf - o.piso)); r.setAttribute('height', f1(o.piso)); r.setAttribute('opacity', o.piso > 0.5 ? 1 : 0); });
    pon('[data-ar]', function (p) { var n = +p.getAttribute('data-ar'); p.setAttribute('d', o.ar[n]); p.setAttribute('stroke-dashoffset', f2(1 - o.arc)); p.setAttribute('opacity', o.arc > 0.005 ? 0.85 : 0); });
    pon('[data-mu]', function (r) { r.setAttribute('y', f1(G.Yf - o.muro)); r.setAttribute('height', f1(o.muro)); r.setAttribute('opacity', o.muro > 0.3 ? 1 : 0); });
    pon('[data-pl]', function (r) { var i = +r.getAttribute('data-pl'); r.setAttribute('y', f1(o.top[i])); r.setAttribute('height', f1(o.base - o.top[i])); });
    pon('[data-pe]', function (g) { var i = +g.getAttribute('data-pe'); g.setAttribute('transform', 'translate(' + f1(cx1(G, i)) + ' ' + f1(o.top[i]) + ')'); });
    pon('[data-le]', function (x) { var i = +x.getAttribute('data-le'); x.setAttribute('y', f1((o.top[i] + o.base) / 2 + 6)); });
    pon('[data-et]', function (x) {
      var n = x.getAttribute('data-et');
      if (n === 'dia') { x.setAttribute('opacity', f2(o.arc)); return; }
      if (n === 'piso') { x.setAttribute('opacity', f2(E.piso)); return; }
      if (n === 'sin') { x.setAttribute('opacity', f2(E.muro)); return; }
      var i = n === 'nos' ? 2 : +n.slice(1);
      x.setAttribute('y', f1(o.top[i] - G1.PH * k - 12)); x.setAttribute('opacity', f2(E.nos));
    });
  }
  function corre2dDiv(api) {
    if (DV.raf) cancelAnimationFrame(DV.raf);
    DV.raf = 0;
    var fin = G1.T;
    if (RMQ || api.fig.getAttribute('data-modo') !== '2d') { pon2dDiv(api, fin); return; }
    pon2dDiv(api, 0);
    var t0 = performance.now();
    (function paso(ahora) {
      var t = Math.min(fin, ahora - t0); pon2dDiv(api, t);
      if (t < fin) DV.raf = requestAnimationFrame(paso); else DV.raf = 0;
    })(t0);
  }
  /* 3D: el suelo, el piso común, los muros, las plataformas (grupos que se escalan en y), las personas y los arcos del
     diálogo (tubos que se levantan con el piso). La letra de cada cultura va en el frente de su plataforma (el texto de
     una cara conserva su tamaño aunque el grupo se escale). Encuadre y rótulos comprobados con PHP. */
  function escenaDiv(esc, M, api) {
    var RGB = M.color.rgb, d = {}, EM = api.movil;
    /* marcadores invisibles: dan a la vista 3D las tres actitudes en orden (para recorrerlas con el teclado) */
    ACT.forEach(function (a) { esc.agrega(M.caja(0.01, 0.01, 0.01, { id: a.id, visible: false })); });
    esc.agrega(M.caja(7.4, 0.04, 2.4, { color: '#F1F5F9', arista: '#CBD5E1', pos: [0, -0.02, 0], selec: false, capa: -2 }));
    /* el piso común va en la capa -1: está debajo de todo (salvo el suelo), y así nunca tapa las plataformas que lo pisan */
    d.losa = M.grupo([M.caja(6.5, 1, 1.2, { color: '#CCFBF1', arista: '#0F766E', pos: [0, 0.5, 0], capa: -1 })], { esc: [1, 0.001, 1], visible: false });
    d.muros = M.grupo([0, 1, 2, 3].map(function (q) { return M.caja(0.08, 1, 1.0, { color: '#E2E8F0', arista: '#475569', pos: [(q - 1.5) * G1.s, 0.5, 0], alfa: 0.92 }); }), { esc: [1, 0.001, 1], visible: false });
    esc.agrega(d.losa, d.muros);
    d.plat = CUL.map(function (c, i) {
      var g = M.grupo([M.caja(G1.w, 1, G1.w, { color: c.f, arista: c.b, pos: [0, 0.5, 0], textos: [null, null, null, null, c.l, null], textoColor: c.t3, textoAlto: EM ? 0.28 : 0.2 })], { pos: [X1(i), 0, 0], esc: [1, G1.h0, 1] });
      esc.agrega(g); return g;
    });
    d.pers = CUL.map(function (c, i) { var g = M.grupo(cuerpo(M, G1.r, G1.hb, c.f, c.f, c.b), { pos: [X1(i), G1.h0, 0] }); esc.agrega(g); return g; });
    /* arcos: parábolas de altura apice(p) (la misma curva que la 2D); los que salen de una misma cultura van a la misma
       profundidad, y sus puntas quedan dentro de las cabezas */
    d.arcos = PARES.map(function (p) {
      var L = (p[1] - p[0]) * G1.s, a = apice(p), z = 0.07 * (p[0] - 1.5), pts = [];
      for (var n = 0; n <= 16; n++) { var u = n / 16; pts.push([X1(p[0]) + L * u, 4 * a * u * (1 - u), z]); }
      var g = M.grupo([M.tubo(pts, 0.022, 8, { color: '#14B8A6', arista: '#0F766E' })], { esc: [1, 0.001, 1], visible: false });
      esc.agrega(g); return g;
    });
    /* rótulos; en celular el lienzo es más angosto y las personas, pequeñas: «Los otros» se corre hacia fuera y «Nosotros»
       sube un poco, para no tapar a las vecinas, y el piso común va más al frente (anclas comprobadas con PHP) */
    var Ec = { etqColor: RGB('#B45309'), etqTexto: '#92400E' }, Eo = { etqColor: RGB('#64748B'), etqTexto: '#334155' }, Ep = { etqColor: RGB('#0F766E'), etqTexto: '#115E59' };
    d.eNos = M.etiqueta([0, 2.3, 0], 'Nosotros', { etqColor: Ec.etqColor, etqTexto: Ec.etqTexto, visible: false });
    d.eOt = [1, 3].map(function (i) { return M.etiqueta([X1(i), 1.7, 0], 'Los otros', { etqColor: Eo.etqColor, etqTexto: Eo.etqTexto, visible: false }); });
    d.eSin = M.etiqueta([0, G1.WH + 0.28, 0], 'Sin comparación', { etqColor: RGB('#475569'), etqTexto: '#334155', visible: false });
    d.eDia = M.etiqueta([0, 2.3, 0], 'Diálogo e intercambio', { etqColor: Ep.etqColor, etqTexto: Ep.etqTexto, visible: false });
    d.ePiso = M.etiqueta(EM ? [0, -0.5, 1.6] : [0, -0.3, 1.2], 'Derechos humanos: piso común', { etqColor: Ep.etqColor, etqTexto: Ep.etqTexto, visible: false });
    esc.agrega(d.eNos, d.eOt[0], d.eOt[1], d.eSin, d.eDia, d.ePiso);
    d.pon = function (t) {
      DV.t3 = t;
      var E = estadoEn(t), b = G1.SL * E.piso, A = DV.act, arc = arcosDe(E), yb = b + G1.h0 + G1.HC + 0.07;
      d.losa.visible = E.piso > 0.002; d.losa.esc = [1, Math.max(b, 0.001), 1]; d.losa.id = A === 'plu' ? 'plu' : null;
      d.muros.visible = E.muro > 0.002; d.muros.esc = [1, Math.max(G1.WH * E.muro, 0.001), 1]; d.muros.id = A === 'rel' ? 'rel' : null;
      d.plat.forEach(function (g, i) { g.pos = [X1(i), b, 0]; g.esc = [1, E.h[i], 1]; g.id = A === 'etno' && i === 2 ? 'etno' : null; });
      d.pers.forEach(function (g, i) { g.pos = [X1(i), b + E.h[i], 0]; });
      d.arcos.forEach(function (g) { g.visible = arc > 0.01; g.pos = [0, yb, 0]; g.esc = [1, Math.max(arc, 0.001), 1]; g.id = A === 'plu' ? 'plu' : null; });
      d.eNos.pos = [0, b + E.h[2] + G1.PH + (EM ? 0.24 : 0.14), 0]; d.eNos.visible = E.nos > 0.5; d.eNos.id = A === 'etno' ? 'etno' : null;
      [1, 3].forEach(function (i, q) { var e = d.eOt[q]; e.pos = [X1(i) + (EM ? (i < 2 ? -0.2 : 0.2) : 0), b + E.h[i] + G1.PH + (EM ? 0.04 : 0.14), 0]; e.visible = E.nos > 0.5; e.id = A === 'etno' ? 'etno' : null; });
      d.eSin.visible = E.muro > 0.5; d.eSin.id = A === 'rel' ? 'rel' : null;
      d.eDia.pos = [0, yb + apice([0, 4]) * arc + 0.16, 0]; d.eDia.visible = arc > 0.5; d.eDia.id = A === 'plu' ? 'plu' : null;
      d.ePiso.visible = E.piso > 0.5; d.ePiso.id = A === 'plu' ? 'plu' : null;
      esc._registra();
    };
    d.corre = function (anima) {
      var tok = ++DV.corrida;
      /* con la vista 3D oculta solo deja el estado final: al mostrarla, la figura vuelve a animarse (modoDiv) */
      if (anima === false || !en3d(api)) { d.pon(G1.T); esc.pide(); return; }
      d.pon(0);
      reloj(esc, G1.T, function (t) { if (tok === DV.corrida) d.pon(t); });
    };
    d.corre(false);
    esc.datos = d;
  }
  /* al cambiar de vista, la figura se arma de nuevo desde el estado neutro */
  function modoDiv(m, api) {
    DV.E0 = null; DV.de = null;
    if (m === '2d') corre2dDiv(api); else if (api.esc && api.esc.datos) api.esc.datos.corre();
  }
  /* elegir la misma actitud otra vez repite su animación desde el estado neutro */
  function selDiv(id, api) {
    if (id && id === DV.act) { DV.E0 = null; DV.de = null; }
    else { DV.E0 = estadoEn(en3d(api) ? DV.t3 : DV.t2); DV.de = rasgo(DV.E0); }
    DV.act = id; DV.t2 = 0; DV.t3 = 0;
    if (api.redibuja2d) api.redibuja2d();
    corre2dDiv(api);
    if (api.esc && api.esc.datos) api.esc.datos.corre();
  }
  function labDiv(el) {
    el.innerHTML = '<div class="fil-pi"><p class="fil-pi__marc" aria-live="polite"></p><div class="fil-pi__q"><span class="fil-pi__n"></span><p class="fil-pi__txt"></p></div>' +
      '<div class="fil-pi__ops fil-pi__ops--3" role="group" aria-label="Elige la actitud que expresa esta afirmación">' + ACT.map(function (a) { return '<button type="button" class="fil-pi__op" data-p="' + a.id + '" style="--k:' + a.k + '">' + a.nombre + '</button>'; }).join('') + '</div>' +
      '<div class="fil-pi__fb" aria-live="polite"></div><div class="fil-pi__acc"><button type="button" class="btn-lab" data-a="sig" disabled>Siguiente afirmación</button><button type="button" class="btn-lab btn-lab--sec" data-a="otra">Repetir la animación</button><button type="button" class="btn-lab btn-lab--sec" data-a="reset">Reiniciar</button></div>' +
      '<div class="fil-da__fin" hidden><p class="fil-da__ft"><b>Para terminar:</b> según la UNESCO (art. 4), ¿puede una tradición justificar que se vulneren los derechos humanos de alguien?</p><div class="fil-da__ops" role="group" aria-label="¿Puede una tradición justificar que se vulneren los derechos humanos?">' +
      RESP1.map(function (c, i) { return '<button type="button" class="fil-pi__op" data-c="' + i + '" style="--k:#0F766E">' + c.t + '</button>'; }).join('') + '</div><div class="fil-pi__fb fil-vi__fb2" aria-live="polite"></div></div></div>';
    var marc = el.querySelector('.fil-pi__marc'), num = el.querySelector('.fil-pi__n'), txt = el.querySelector('.fil-pi__txt'), fb = el.querySelector('.fil-pi__fb'), sig = el.querySelector('[data-a="sig"]');
    var fin = el.querySelector('.fil-da__fin'), fb2 = el.querySelector('.fil-vi__fb2');
    function ok1() { return Object.keys(DV.hechos).filter(function (k) { return DV.hechos[k]; }).length; }
    function pinta() {
      var n = Object.keys(DV.hechos).length, todo = DV.colocadas.length === AFI1.length;
      marc.innerHTML = todo ? '<b>Terminaste las afirmaciones.</b> Aciertos al primer intento: <b class="fil-fr__res">' + ok1() + ' de ' + AFI1.length + '</b>.' : 'Aciertos al primer intento: <b>' + ok1() + ' de ' + n + '</b> · afirmaciones en su actitud: ' + DV.colocadas.length + ' de ' + AFI1.length + '.';
      num.textContent = 'Afirmación ' + (DV.i + 1) + ' de ' + AFI1.length;
      txt.textContent = '«' + AFI1[DV.i].q + '»';
      var hecha = DV.colocadas.indexOf(DV.i) >= 0;
      [].forEach.call(el.querySelectorAll('.fil-pi__op[data-p]'), function (b) {
        var pid = b.getAttribute('data-p'), mal = (DV.intentos[DV.i] || []).indexOf(pid) >= 0;
        b.classList.toggle('bien', hecha && pid === AFI1[DV.i].p); b.classList.toggle('mal', !hecha && mal);
        b.setAttribute('aria-pressed', (hecha && pid === AFI1[DV.i].p) || (!hecha && mal) ? 'true' : 'false'); b.disabled = hecha;
      });
      sig.disabled = !hecha || todo; sig.textContent = todo ? 'Todas en su actitud' : 'Siguiente afirmación';
      fin.hidden = !todo;
      [].forEach.call(fin.querySelectorAll('[data-c]'), function (b) {
        var i = +b.getAttribute('data-c'), bien = DV.resp === i, mal = DV.intR.indexOf(i) >= 0;
        b.classList.toggle('bien', bien); b.classList.toggle('mal', mal); b.setAttribute('aria-pressed', bien || mal ? 'true' : 'false'); b.disabled = DV.resp != null;
      });
      if (!todo) fb2.innerHTML = '';
    }
    function aplica() { var api = FIL.figs.diversidad; if (api && api.redibuja2d) api.redibuja2d(); pinta(); }
    function responde(pid) {
      var j = DV.i, A = AFI1[j], a = ACT[IDA[A.p]];
      if (DV.colocadas.indexOf(j) >= 0) return;
      if (pid === A.p) {
        if (!(j in DV.hechos)) DV.hechos[j] = true;
        DV.colocadas.push(j); DV.nueva = j;
        fb.innerHTML = '<b class="fil-ok">✓ Correcto:</b> la afirmación expresa el <b style="color:' + a.tx + '">' + minus(a.nombre) + '</b>. ' + A.por;
        pinta();
        /* la figura muestra la actitud (si ya estaba elegida, repite su animación) */
        if (FIL.figs.diversidad && FIL.figs.diversidad.selecciona) FIL.figs.diversidad.selecciona(A.p); else aplica();
      } else {
        DV.hechos[j] = false; DV.nueva = null; (DV.intentos[j] = DV.intentos[j] || []).push(pid);
        fb.innerHTML = '<b class="fil-no">✗ Aún no:</b> no es el <b>' + minus(ACT[IDA[pid]].nombre) + '</b>. Pistas: ' + ACT.map(function (x) { return '<span style="color:' + x.tx + '">' + minus(x.tag) + '</span> (' + minus(x.nombre) + ')'; }).join(' · ') + '.';
        aplica();
      }
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-p')) responde(b.getAttribute('data-p'));
      else if (b.getAttribute('data-a') === 'sig') {
        for (var t = 1; t <= AFI1.length; t++) { var j = (DV.i + t) % AFI1.length; if (DV.colocadas.indexOf(j) < 0) { DV.i = j; break; } }
        fb.innerHTML = ''; DV.nueva = null; aplica();
      } else if (b.getAttribute('data-a') === 'otra') { var api = FIL.figs.diversidad; if (api) api.selecciona(DV.act || 'etno'); }
      else if (b.getAttribute('data-a') === 'reset') { DV.i = 0; DV.hechos = {}; DV.colocadas = []; DV.nueva = null; DV.intentos = {}; DV.resp = null; DV.intR = []; fb.innerHTML = ''; fb2.innerHTML = ''; aplica(); }
      else if (b.hasAttribute('data-c')) {
        var i = +b.getAttribute('data-c'), c = RESP1[i]; if (DV.resp != null) return;
        if (c.ok) { DV.resp = i; fb2.innerHTML = '<b class="fil-ok">✓ Correcto.</b> ' + c.por; }
        else { if (DV.intR.indexOf(i) < 0) DV.intR.push(i); fb2.innerHTML = '<b class="fil-no">✗ Aún no.</b> ' + c.por; }
        pinta();
      }
    });
    FIL.labs = FIL.labs || {};
    FIL.labs.diversidad = { estado: DV, afirmaciones: AFI1, actitudes: ACT, culturas: CUL, respuestas: RESP1, responde: responde, pinta: pinta, aplica: aplica,
      geo: { g1: G1, hetno: HETNO, pares: PARES, apice: apice, X1: X1, estadoDe: estadoDe, estadoEn: estadoEn, arcosDe: arcosDe, rasgo: rasgo, geo1: geo1, g2d: g1 } };
    pinta();
  }

  /* ======================================================================
     Figura 2: los cuatro principios de Villoro como cuatro postes que sostienen un techo, las funciones de una
     cultura (recurso de esta página). Si en un caso un principio no se cumple, su poste se encoge y se agrieta:
     el techo sigue en pie con los otros tres, pero ya no descansa sobre él.
     ====================================================================== */
  var PRIN = [
    { id: 'auto', nombre: 'Autonomía', k: '#1D4ED8', tx: '#1E40AF', pa: '#E7F1FB', c3: '#93C5FD',
      def: 'Una cultura determina por sí misma sus valores y preferencias, y decide los medios para alcanzar sus metas.',
      pista: '¿quién decide: la propia comunidad o alguien de fuera?',
      info: '<p>Una cultura es autónoma si puede determinar por sí misma sus valores y preferencias, y decidir los medios para alcanzar sus metas (así lo resume M. T. Ramírez). No es autarquía ni rechazo de toda influencia: una cultura es inauténtica, enajenada, no «por aceptar formas culturales oriundas de otra cultura, sino por imitarlas y seguirlas de modo heterónomo» (Villoro, p. 118).</p>' },
    { id: 'aut', nombre: 'Autenticidad', k: '#BE185D', tx: '#9D174D', pa: '#FCE7F3', c3: '#F9A8D4',
      def: 'La cultura expresa las disposiciones reales de sus miembros: sus deseos, propósitos, actitudes y necesidades.',
      pista: '¿la práctica expresa lo que de verdad sienten, desean y necesitan quienes la viven?',
      info: '<p>«Una cultura sólo puede cumplir con sus funciones si y sólo si es expresión de las disposiciones reales de los miembros de una comunidad, si es consistente con los deseos, propósitos y actitudes de sus creadores» (Villoro, p. 121). Y como esos deseos están en relación con sus necesidades, una cultura cumplirá mejor sus funciones si responde a ellas.</p>' },
    { id: 'fin', nombre: 'Finalidad', k: '#6D28D9', tx: '#5B21B6', pa: '#EDE9FE', c3: '#C4B5FD',
      def: 'La cultura señala fines y establece valores preferenciales que dan sentido a la vida personal y colectiva.',
      pista: '¿la cultura señala fines y valores que dan sentido a la vida personal y colectiva?',
      info: '<p>«Toda cultura proyecta un abanico de fines últimos que dan sentido a la vida personal y colectiva». Por eso, una cultura cumplirá su función específica «si y sólo si es capaz de señalar fines y establecer valores preferenciales» (Villoro, p. 125). Mañón Garibay lo llama principio de «sentido».</p>' },
    { id: 'efi', nombre: 'Eficacia', k: '#0F766E', tx: '#115E59', pa: '#CCFBF1', c3: '#5EEAD4',
      def: 'La cultura cuenta con los recursos y medios, materiales e institucionales, para realizar sus fines.',
      pista: '¿la comunidad tiene los medios y recursos para lograr lo que se propone?',
      info: '<p>No basta que una cultura se plantee los mejores ideales de vida para sus miembros: «debe además agenciarse los recursos y medios, materiales e institucionales, que garanticen su realización» (M. T. Ramírez, sobre Villoro). Villoro reconoce aquí el valor de la racionalidad instrumental (p. 128).</p>' }
  ];
  var IDP = {}; PRIN.forEach(function (p, k) { IDP[p.id] = k; });
  /* postes en x = PX, de pw de ancho y ph de alto; base y techo; sF: altura relativa del poste que falla (0.72 de 1.5) */
  var G2 = { PX: [-1.65, -0.55, 0.55, 1.65], pw: 0.3, ph: 1.5, bw: 4.7, bh: 0.16, bd: 1.3, tw: 4.3, th: 0.24, td: 1.0, sF: 0.48, T: 900 };
  /* grieta en zigzag (x en anchos de poste, u en altos de poste desde abajo) */
  var GRIETA = [[-0.1, 0.93], [0.25, 0.81], [-0.2, 0.68], [0.2, 0.55], [-0.13, 0.41]];
  var CASOS2 = [
    { q: 'Una autoridad de fuera de la comunidad decide qué fiestas se celebran y cuáles se prohíben.', p: 'auto', ok: false, por: 'Las fiestas ya no las decide la comunidad: alguien de fuera determina sus valores y preferencias. Falla la autonomía.' },
    { q: 'Una comunidad usa la radio y el teléfono celular para difundir en su propia lengua los acuerdos de su asamblea.', p: 'auto', ok: true, por: 'Usar técnicas que vienen de otra cultura no la vuelve heterónoma: lo que la enajenaría sería imitarlas «de modo heterónomo» (Villoro, p. 118). Aquí la comunidad las pone al servicio de sus propias decisiones.' },
    { q: 'Una ceremonia se conserva solo como espectáculo para visitantes, aunque ya no expresa lo que sienten ni lo que quieren quienes la realizan.', p: 'aut', ok: false, por: 'Una cultura cumple sus funciones solo si es expresión de las disposiciones reales de sus miembros (Villoro, p. 121). Esta ceremonia ya no lo es.' },
    { q: 'Los cantos de una comunidad cambian con el tiempo porque expresan las necesidades y los deseos actuales de quienes los cantan.', p: 'aut', ok: true, por: 'Cambiar no la vuelve inauténtica: una cultura cumple mejor sus funciones si responde a las necesidades de sus miembros (Villoro, p. 121).' },
    { q: 'Las fiestas y el trabajo colectivo de un pueblo dan sentido a la vida de sus integrantes y los unen a la comunidad.', p: 'fin', ok: true, por: 'La propuesta de fines y valores de una cultura «orienta la vida de cada individuo y lo integra en la comunidad» (Villoro, p. 125).' },
    { q: 'En una comunidad ya nadie sabe para qué se hacen las cosas en común: se perdieron los fines que daban sentido a la vida colectiva.', p: 'fin', ok: false, por: 'Una cultura cumple su función específica si y solo si es capaz de señalar fines y establecer valores preferenciales (Villoro, p. 125). Aquí ya no lo hace.' },
    { q: 'Una comunidad quiere que su lengua se enseñe en la escuela, pero no tiene personal docente que la hable ni libros en esa lengua.', p: 'efi', ok: false, por: 'No basta plantearse los mejores ideales: hay que agenciarse los recursos y medios que garanticen su realización (Ramírez, sobre Villoro). Para Olivé, en un caso así se justifica un trato diferencial en la asignación de recursos (sección 3).' },
    { q: 'Para proteger su bosque, una comunidad organiza turnos de vigilancia y acuerda reglas, y el bosque se conserva.', p: 'efi', ok: true, por: 'La comunidad se dio medios materiales e institucionales, los turnos y las reglas, para cumplir su propósito: eso pide la eficacia.' }
  ];
  /* PR: caso en curso (i) y su paso (0: el principio, 1: ¿se cumple?), fallos, casos terminados; foco y falla: lo que
     muestra la figura; s0: altura relativa de cada poste al empezar la transición; t2 y t3: tiempos en 2D y 3D */
  var PR = { i: 0, paso: 0, fallos: {}, hechos: {}, terminados: [], nueva: null, foco: null, falla: false, ult: null, s0: [1, 1, 1, 1], t2: G2.T, t3: G2.T, raf: 0, corrida: 0 };
  function sObj(i) { return PR.foco === PRIN[i].id && PR.falla ? G2.sF : 1; }
  function sPoste(i, t) { return PR.s0[i] + (sObj(i) - PR.s0[i]) * sube(t / G2.T); }
  function malo(i) { return PR.foco === PRIN[i].id && PR.falla; }
  function grietaEn(i, t) { return malo(i) ? cl01((t - 0.55 * G2.T) / (0.45 * G2.T)) : 0; }
  var DEF_PR = 'Los cuatro principios sostienen las funciones de una cultura. Resuelve un caso del laboratorio: si el principio no se cumple, su poste se agrieta.';
  function franjaPr(foco, falla, n) {
    if (!foco) return DEF_PR;
    var nm = minus(PRIN[IDP[foco]].nombre);
    return 'Caso ' + n + ': ' + (falla ? 'no se cumple la ' + nm + '. Su poste se agrieta y se encoge: el techo queda en pie solo por los otros tres.' : 'se cumple la ' + nm + '. Su poste sostiene el techo junto con los otros tres.');
  }
  function g2p(m) { var k = m ? 80 : 110; return { m: m, k: k, W: m ? 400 : 720, yT: m ? 70 : 56, hT: 26, hB: Math.max(14, Math.round(G2.bh * k)) }; }
  function svgPrin(api) {
    var m = !!(api && api.movil), G = g2p(m), W = G.W, k = G.k, s = '', fs = m ? 16 : 14, t = PR.t2;
    var yR = G.yT + G.hT, hP = G2.ph * k, yB = yR + hP, yb2 = yB + G.hB, wP = G2.pw * k;
    if (m) s += T(W / 2, 28, 'Cuatro principios para', { s: 17, c: '#334155' }) + T(W / 2, 50, 'juzgar una cultura', { s: 17, c: '#334155' });
    else s += T(W / 2, 30, 'Cuatro principios para juzgar una cultura', { s: 16, c: '#334155' });
    /* base y techo */
    s += '<rect x="' + f1(W / 2 - G2.bw / 2 * k) + '" y="' + f1(yB) + '" width="' + f1(G2.bw * k) + '" height="' + G.hB + '" rx="4" fill="#F1F5F9" stroke="#94A3B8" stroke-width="2"/>';
    s += '<rect x="' + f1(W / 2 - G2.tw / 2 * k) + '" y="' + G.yT + '" width="' + f1(G2.tw * k) + '" height="' + G.hT + '" rx="5" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/>' + T(W / 2, G.yT + 18, 'Las funciones de una cultura', { s: fs, c: '#92400E' });
    /* postes con su nombre y, debajo, una píldora por cada caso resuelto de ese principio (dos por principio) */
    var yN1 = yb2 + 22, yN2 = yN1 + 24, yP = (m ? yN2 : yN1) + 24, wPi = m ? 44 : 46;
    PRIN.forEach(function (p, i) {
      var cx = W / 2 + G2.PX[i] * k, sc = sPoste(i, t), mal = malo(i), o = '<g data-id="' + p.id + '">';
      o += '<rect data-po="' + i + '" x="' + f1(cx - wP / 2) + '" y="' + f1(yB - hP * sc) + '" width="' + f1(wP) + '" height="' + f1(hP * sc) + '" rx="3" fill="' + (mal ? '#FCA5A5' : p.c3) + '" stroke="' + (mal ? '#B91C1C' : p.k) + '" stroke-width="2"/>';
      o += '<path data-gr="' + i + '" d="' + grieta2d(cx, wP, yB, hP * sc) + '" fill="none" stroke="#7F1D1D" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" opacity="' + f2(grietaEn(i, t)) + '"/>';
      var yN = m && i % 2 ? yN2 : yN1;
      if (m && i % 2) o += '<path d="M' + f1(cx) + ' ' + f1(yb2 + 2) + ' V' + f1(yN - 16) + '" stroke="' + p.k + '" stroke-width="1.5"/>';
      o += T(cx, yN, (PR.foco === p.id ? (PR.falla ? '✗ ' : '✓ ') : '') + p.nombre, { s: fs + 1, c: p.tx });
      var hechos = PR.terminados.filter(function (j) { return CASOS2[j].p === p.id; });
      for (var j = 0; j < 2; j++) {
        var px = m ? cx : cx + (j ? 26 : -26), py = m ? yP + j * 26 : yP, jj = hechos[j];
        if (jj == null) o += '<rect x="' + f1(px - wPi / 2) + '" y="' + f1(py - 11) + '" width="' + wPi + '" height="22" rx="11" fill="#FFFFFF" stroke="' + p.k + '" stroke-width="1.5" stroke-dasharray="4 3"/>';
        else {
          var bien = CASOS2[jj].ok;
          o += '<g class="' + (PR.nueva === jj ? 'fil-pi__nueva' : '') + '"><rect x="' + f1(px - wPi / 2) + '" y="' + f1(py - 11) + '" width="' + wPi + '" height="22" rx="11" fill="' + (bien ? '#E6F6EA' : '#FDEAEA') + '" stroke="' + (bien ? '#15803D' : '#C92A2A') + '" stroke-width="2"/>' +
            T(px, f1(py + (m ? 6 : 5)), (jj + 1) + (bien ? ' ✓' : ' ✗'), { s: m ? 16 : 14, w: 800, c: bien ? '#166534' : '#991B1B' }) + '</g>';
        }
      }
      s += o + '</g>';
    });
    /* franja: qué muestra la figura */
    var sx = m ? 14 : 20, sw = W - 2 * sx, fsS = m ? 16 : 15, yS = yP + (m ? 26 : 0) + 24, fl = renglonesPx(franjaPr(PR.foco, PR.falla, PR.ult == null ? 1 : PR.ult + 1), sw - 28, fsS, 600);
    var vars = [DEF_PR]; PRIN.forEach(function (p) { vars.push(franjaPr(p.id, true, 8), franjaPr(p.id, false, 8)); });
    var nS = Math.max.apply(null, vars.map(function (x) { return renglonesPx(x, sw - 28, fsS, 600).length; })), hS = 18 + nS * (fsS + 5);
    var Pf = PR.foco ? PRIN[IDP[PR.foco]] : null;
    s += '<rect x="' + sx + '" y="' + yS + '" width="' + sw + '" height="' + hS + '" rx="10" fill="' + (Pf ? (PR.falla ? '#FDEAEA' : Pf.pa) : '#FFFFFF') + '" stroke="' + (Pf ? (PR.falla ? '#C92A2A' : Pf.k) : '#CBD5E1') + '" stroke-width="2"/>';
    var y0 = yS + 24 + Math.round((nS - fl.length) * (fsS + 5) / 2);
    fl.forEach(function (l, j) { s += T(W / 2, y0 + j * (fsS + 5), l, { s: fsS, w: 600, c: Pf ? (PR.falla ? '#991B1B' : Pf.tx) : '#334155' }); });
    var H = yS + hS + 12;
    var al = 'Cuatro postes, autonomía, autenticidad, finalidad y eficacia, sostienen un techo: las funciones de una cultura. ' + franjaPr(PR.foco, PR.falla, PR.ult == null ? 1 : PR.ult + 1) +
      (PR.terminados.length ? ' Casos resueltos: ' + PR.terminados.map(function (j) { return (j + 1) + ', ' + minus(PRIN[IDP[CASOS2[j].p]].nombre) + (CASOS2[j].ok ? ' se cumple' : ' no se cumple'); }).join('; ') + '.' : '');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  function grieta2d(cx, wP, yB, h) { return GRIETA.map(function (q, n) { return (n ? 'L' : 'M') + f1(cx + q[0] * wP) + ' ' + f1(yB - q[1] * h); }).join(' '); }
  function pon2dPr(api, t) {
    PR.t2 = t;
    var svg = api.fig.querySelector('.f23__2d svg'); if (!svg) return;
    var G = g2p(!!api.movil), k = G.k, hP = G2.ph * k, yB = G.yT + G.hT + hP, wP = G2.pw * k;
    [].forEach.call(svg.querySelectorAll('[data-po]'), function (r) { var i = +r.getAttribute('data-po'), h = hP * sPoste(i, t); r.setAttribute('y', f1(yB - h)); r.setAttribute('height', f1(h)); });
    [].forEach.call(svg.querySelectorAll('[data-gr]'), function (g) { var i = +g.getAttribute('data-gr'), cx = G.W / 2 + G2.PX[i] * k; g.setAttribute('d', grieta2d(cx, wP, yB, hP * sPoste(i, t))); g.setAttribute('opacity', f2(grietaEn(i, t))); });
  }
  function corre2dPr(api) {
    if (PR.raf) cancelAnimationFrame(PR.raf);
    PR.raf = 0;
    if (RMQ || api.fig.getAttribute('data-modo') !== '2d') { pon2dPr(api, G2.T); return; }
    pon2dPr(api, 0);
    var t0 = performance.now();
    (function paso(ahora) {
      var t = Math.min(G2.T, ahora - t0); pon2dPr(api, t);
      if (t < G2.T) PR.raf = requestAnimationFrame(paso); else PR.raf = 0;
    })(t0);
  }
  /* 3D: base, cuatro postes (grupos que se escalan en y, con la grieta como hija) y el techo con su texto al frente.
     El techo no se mueve: si un poste falla, queda un hueco entre su cima y el techo. Rótulos comprobados con PHP. */
  function escenaPrin(esc, M, api) {
    var RGB = M.color.rgb, d = {}, EM = api.movil;
    esc.agrega(M.caja(5.6, 0.04, 2.2, { color: '#F8FAFC', arista: '#CBD5E1', pos: [0, -0.02, 0], selec: false, capa: -2 }));
    esc.agrega(M.caja(G2.bw, G2.bh, G2.bd, { color: '#F1F5F9', arista: '#94A3B8', pos: [0, G2.bh / 2, 0], selec: false, capa: -1 }));
    /* el techo lleva su nombre al frente; en celular ese texto quedaría de unos 6 px, así que ahí va en un rótulo encima */
    esc.agrega(M.caja(G2.tw, G2.th, G2.td, { color: '#FEF3C7', arista: '#B45309', pos: [0, G2.bh + G2.ph + G2.th / 2, 0], selec: false, textos: EM ? null : [null, null, null, null, 'Las funciones de una cultura', null], textoColor: '#78350F', textoAlto: 0.15 }));
    if (EM) esc.agrega(M.etiqueta([0, G2.bh + G2.ph + G2.th + 0.1, 0], 'Las funciones de una cultura', { etqColor: RGB('#B45309'), etqTexto: '#92400E' }));
    d.cajas = []; d.grietas = []; d.postes = []; d.etqs = [];
    PRIN.forEach(function (p, i) {
      var bx = M.caja(G2.pw, G2.ph, G2.pw, { color: p.c3, arista: p.k, pos: [0, G2.ph / 2, 0] });
      var gr = M.linea(GRIETA.map(function (q) { return [q[0] * G2.pw, q[1] * G2.ph, G2.pw / 2 + 0.004]; }), { color: '#7F1D1D', ancho: 2.5, visible: false });
      var g = M.grupo([bx, gr], { id: p.id, pos: [G2.PX[i], G2.bh, 0] });
      d.cajas.push(bx); d.grietas.push(gr); d.postes.push(g); esc.agrega(g);
      /* nombres en dos renglones alternos frente a la base (en celular, más separados: ahí los rótulos ocupan más); la altura
         sube 0.15 por unidad de x para que, con la perspectiva de la vista inicial, cada renglón quede parejo (PHP) */
      var e = M.etiqueta(EM ? [G2.PX[i], -0.6 + 0.15 * G2.PX[i] - (i % 2 ? 0.6 : 0), 1.1] : [G2.PX[i], -0.3 + 0.15 * G2.PX[i] - (i % 2 ? 0.3 : 0), 1.0], p.nombre, { id: p.id, etqColor: RGB(p.k), etqTexto: p.tx });
      d.etqs.push(e); esc.agrega(e);
    });
    d.pon = function (t) {
      PR.t3 = t;
      PRIN.forEach(function (p, i) {
        var mal = malo(i);
        d.postes[i].esc = [1, sPoste(i, t), 1];
        d.cajas[i].color = RGB(mal ? '#FCA5A5' : p.c3); d.cajas[i].arista = RGB(mal ? '#B91C1C' : p.k);
        d.grietas[i].visible = grietaEn(i, t) > 0.5;
        d.etqs[i].texto = (PR.foco === p.id ? (PR.falla ? '✗ ' : '✓ ') : '') + p.nombre;
      });
    };
    d.corre = function (anima) {
      var tok = ++PR.corrida;
      if (anima === false || !en3d(api)) { d.pon(G2.T); esc.pide(); return; }
      d.pon(0); esc.pide();
      reloj(esc, G2.T, function (t) { if (tok === PR.corrida) d.pon(t); });
    };
    d.corre(false);
    esc.datos = d;
  }
  /* cambia lo que muestra la figura: parte de la altura actual de cada poste */
  function fijaPr(foco, falla) {
    var api = FIL.figs.principios, t = api && en3d(api) ? PR.t3 : PR.t2;
    PR.s0 = PRIN.map(function (p, i) { return sPoste(i, t); });
    PR.foco = foco; PR.falla = !!falla; PR.t2 = 0; PR.t3 = 0;
    if (!api) return;
    if (api.redibuja2d) api.redibuja2d();
    corre2dPr(api);
    if (api.esc && api.esc.datos) api.esc.datos.corre();
  }
  function modoPr(m, api) {
    if (!PR.foco) return;
    PR.s0 = [1, 1, 1, 1];
    if (m === '2d') corre2dPr(api); else if (api.esc && api.esc.datos) api.esc.datos.corre();
  }
  function selPrin(id, api) { if (api.esc) api.esc.pide(); }
  function calculoPr() {
    var c = CASOS2[PR.i], P = PRIN[IDP[c.p]], fin = PR.terminados.indexOf(PR.i) >= 0, fa = PR.fallos[PR.i] || [0, 0], o = '<ol class="fil-pasos2">';
    o += '<li data-k="d"><b>Datos.</b> Caso ' + (PR.i + 1) + ': ' + c.q + '</li>';
    o += '<li data-k="f"><b>Principio.</b> ' + (PR.paso >= 1 || fin ? '<b style="color:' + P.tx + '">' + P.nombre + '</b>: ' + minus(P.def) : '<span class="fil-di__na">elige el principio que está en juego</span>') + '</li>';
    o += '<li data-k="c"><b>Pregunta.</b> ' + (PR.paso >= 1 || fin ? 'Para la ' + minus(P.nombre) + ', ' + P.pista + (fin ? ' <span class="fil-nw">→ ' + (c.ok ? 'sí: se cumple' : 'no: no se cumple') + '</span>' : '') : '<span class="fil-di__na">primero, el principio</span>') + '</li>';
    o += '<li data-k="v"><b>Comprueba.</b> Pasos correctos: <b>' + (fin ? 2 : PR.paso) + ' de 2</b>' + (fa[0] + fa[1] ? ' · intentos fallidos en este caso: ' + (fa[0] + fa[1]) : '') + '.</li>';
    o += '<li data-k="r"><b>Resultado.</b> ' + (fin ? '<span class="fil-fr__res">' + P.nombre + ': ' + (c.ok ? 'se cumple' : 'no se cumple') + '.</span> ' + c.por : 'Completa los dos pasos.') + '</li>';
    return o + '</ol>';
  }
  function labPrin(el) {
    el.innerHTML = '<div class="fil-pi fil-ar fil-vi"><p class="fil-pi__marc" aria-live="polite"></p><div class="fil-pi__q"><span class="fil-pi__n"></span><p class="fil-pi__txt"></p></div>' +
      '<p class="fil-ar__preg" aria-live="polite"></p>' +
      '<div class="fil-pi__ops" data-g="p" role="group" aria-label="¿Qué principio está en juego?">' + PRIN.map(function (p) { return '<button type="button" class="fil-pi__op" data-p="' + p.id + '" style="--k:' + p.k + '">' + p.nombre + '</button>'; }).join('') + '</div>' +
      '<div class="fil-ar__si" data-g="c" role="group" aria-label="¿Se cumple o no se cumple?" hidden><button type="button" class="fil-pi__op" data-c="si" style="--k:#15803D">Se cumple</button><button type="button" class="fil-pi__op" data-c="no" style="--k:#C92A2A">No se cumple</button></div>' +
      '<div class="fil-pi__fb" aria-live="polite"></div><div class="fil-ar__calc" aria-live="polite"></div>' +
      '<div class="fil-pi__acc"><button type="button" class="btn-lab" data-a="sig" disabled>Siguiente caso</button><button type="button" class="btn-lab btn-lab--sec" data-a="reset">Reiniciar</button></div></div>';
    var marc = el.querySelector('.fil-pi__marc'), num = el.querySelector('.fil-pi__n'), txt = el.querySelector('.fil-pi__txt'), preg = el.querySelector('.fil-ar__preg'), fb = el.querySelector('.fil-pi__fb'), calc = el.querySelector('.fil-ar__calc'), sig = el.querySelector('[data-a="sig"]');
    var gP = el.querySelector('[data-g="p"]'), gC = el.querySelector('[data-g="c"]');
    function terminado(i) { return PR.terminados.indexOf(i) >= 0; }
    function sinError() { return Object.keys(PR.hechos).filter(function (k) { return PR.hechos[k]; }).length; }
    function pinta() {
      var c = CASOS2[PR.i], P = PRIN[IDP[c.p]], fin = terminado(PR.i), todo = PR.terminados.length === CASOS2.length;
      marc.innerHTML = todo ? '<b>Terminaste.</b> Casos resueltos sin ningún error: <b class="fil-fr__res">' + sinError() + ' de ' + CASOS2.length + '</b>.' : 'Casos resueltos: ' + PR.terminados.length + ' de ' + CASOS2.length + ' · sin ningún error: <b>' + sinError() + '</b>.';
      num.textContent = 'Caso ' + (PR.i + 1) + ' de ' + CASOS2.length;
      txt.textContent = '«' + c.q + '»';
      preg.innerHTML = fin ? '<b>Resultado:</b> <b style="color:' + P.tx + '">' + P.nombre + '</b>, ' + (c.ok ? 'se cumple' : 'no se cumple') + '.' : (PR.paso === 0 ? '<b>Paso 1.</b> ¿Qué principio de Villoro está en juego?' : '<b>Paso 2.</b> En este caso, ¿se cumple o no se cumple la <b style="color:' + P.tx + '">' + minus(P.nombre) + '</b>?');
      gC.hidden = PR.paso === 0 && !fin;
      [].forEach.call(gP.querySelectorAll('[data-p]'), function (b) {
        var bien = (PR.paso >= 1 || fin) && b.getAttribute('data-p') === c.p;
        b.classList.toggle('bien', bien); b.classList.remove('mal'); b.setAttribute('aria-pressed', bien ? 'true' : 'false'); b.disabled = PR.paso >= 1 || fin;
      });
      [].forEach.call(gC.querySelectorAll('[data-c]'), function (b) {
        var bien = fin && (b.getAttribute('data-c') === 'si') === c.ok;
        b.classList.toggle('bien', bien); b.classList.remove('mal'); b.setAttribute('aria-pressed', bien ? 'true' : 'false'); b.disabled = fin;
      });
      sig.disabled = !fin || todo; sig.textContent = todo ? 'Todos los casos resueltos' : 'Siguiente caso';
      calc.innerHTML = calculoPr();
    }
    function marca(b) { if (b) { b.classList.add('mal'); b.setAttribute('aria-pressed', 'true'); } }
    function falla(k) { var f = PR.fallos[PR.i] = PR.fallos[PR.i] || [0, 0]; f[k]++; }
    function principio(pid) {
      var c = CASOS2[PR.i]; if (PR.paso !== 0 || terminado(PR.i)) return;
      if (pid === c.p) { PR.paso = 1; fb.innerHTML = '<b class="fil-ok">✓ Correcto:</b> está en juego la <b style="color:' + PRIN[IDP[c.p]].tx + '">' + minus(PRIN[IDP[c.p]].nombre) + '</b>. Ahora decide si se cumple.'; pinta(); }
      else {
        falla(0);
        fb.innerHTML = '<b class="fil-no">✗ Aún no:</b> el caso no trata sobre todo de la <b>' + minus(PRIN[IDP[pid]].nombre) + '</b>. Hazte la pregunta de cada principio: ' + PRIN.map(function (x) { return '<span style="color:' + x.tx + '"><b>' + x.nombre + '</b>: ' + x.pista + '</span>'; }).join(' · ');
        pinta(); marca(gP.querySelector('[data-p="' + pid + '"]'));
      }
    }
    function cumple(si) {
      var c = CASOS2[PR.i], P = PRIN[IDP[c.p]]; if (PR.paso !== 1 || terminado(PR.i)) return;
      if (si === c.ok) {
        PR.terminados.push(PR.i); PR.nueva = PR.i; PR.ult = PR.i;
        if (!(PR.i in PR.hechos)) { var fa = PR.fallos[PR.i] || [0, 0]; PR.hechos[PR.i] = !(fa[0] + fa[1]); }
        fb.innerHTML = '<b class="fil-ok">✓ Correcto.</b> ' + c.por;
        fijaPr(c.p, !c.ok);
        if (FIL.figs.principios && FIL.figs.principios.selecciona) FIL.figs.principios.selecciona(c.p);
        pinta();
      } else {
        falla(1);
        fb.innerHTML = '<b class="fil-no">✗ Aún no.</b> Vuelve a leer el caso con la pregunta de la ' + minus(P.nombre) + ': ' + P.pista;
        pinta(); marca(gC.querySelector('[data-c="' + (si ? 'si' : 'no') + '"]'));
      }
    }
    /* al pasar a otro caso, los postes vuelven a su altura y la figura deja de resaltar el principio */
    function limpia() { var api = FIL.figs.principios; PR.nueva = null; PR.ult = null; fijaPr(null, false); if (api && api.sel != null && api.selecciona) api.selecciona(null); }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-p')) principio(b.getAttribute('data-p'));
      else if (b.hasAttribute('data-c')) cumple(b.getAttribute('data-c') === 'si');
      else if (b.getAttribute('data-a') === 'sig') {
        for (var t = 1; t <= CASOS2.length; t++) { var j = (PR.i + t) % CASOS2.length; if (!terminado(j)) { PR.i = j; break; } }
        PR.paso = 0; fb.innerHTML = ''; limpia(); pinta();
      } else if (b.getAttribute('data-a') === 'reset') { PR.i = 0; PR.paso = 0; PR.fallos = {}; PR.hechos = {}; PR.terminados = []; fb.innerHTML = ''; limpia(); pinta(); }
    });
    FIL.labs = FIL.labs || {};
    FIL.labs.principios = { estado: PR, casos: CASOS2, principios: PRIN, principio: principio, cumple: cumple, pinta: pinta, calculo: calculoPr, fija: fijaPr, geo: { g2: G2, grieta: GRIETA, sPoste: sPoste, g2d: g2p } };
    pinta();
  }

  /* ---------- Clasificador de Olivé: ¿aceptable socialmente? ---------- */
  var CATS_OLI = [{ id: 'acep', nombre: 'Aceptable socialmente', color: '#0F766E' }, { id: 'med', nombre: 'El Estado debe tomar medidas', color: '#9A3412' }];
  var CATS_ACT = ACT.map(function (a) { return { id: a.id, nombre: a.nombre, color: a.k }; });

  FIL.pagina({
    area: 'FIL', color: '#9A4A00',
    hero: { pregunta: '¿Cómo convivir entre culturas distintas sin imponer la propia y sin renunciar a la dignidad de todas las personas?', deco: ['ἔθνος', 'ἦθος', '⇄', '¿?', '∩', '∴', 'pluralis', '≠'] },
    secciones: [
      {
        id: 'diversidad', nav: '1. Diversidad', apr: 2, titulo: 'La diversidad cultural y el etnocentrismo', color: '#9A4A00',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: para abrir el tema', h: '¿Alguna vez una costumbre de otra persona te pareció «rara», como una comida, una fiesta o una manera de saludar? ¿Con qué la comparabas? Escribe dos o tres renglones; al terminar la página, vuelve a leerlos.' },
          { t: 'p', h: ['La cuarta temática del programa, «Ética y diversidad cultural», sirve al segundo aprendizaje de la unidad: «Comprende los dilemas éticos, bioéticos y socioambientales mediante el análisis crítico de las prácticas sociales de nuestro tiempo». La presentación de la unidad pide, además, que el alumnado «dimensione la necesidad de contar con referentes éticos comunes en un mundo multipolar».', 'La diversidad cultural es un hecho. La UNESCO lo dijo así en 2001:'] },
          { t: 'cita', txt: 'La cultura adquiere formas diversas a través del tiempo y del espacio. Esta diversidad se manifiesta en la originalidad y la pluralidad de las identidades que caracterizan los grupos y las sociedades que componen la humanidad. Fuente de intercambios, de innovación y de creatividad, la diversidad cultural es, para el género humano, tan necesaria como la diversidad biológica para los organismos vivos.', autor: 'UNESCO', obra: 'Declaración Universal sobre la Diversidad Cultural', ref: 'art. 1 (2001)', nota: 'Adoptada por la 31.ª Conferencia General de la UNESCO el 2 de noviembre de 2001. El mismo artículo la llama «patrimonio común de la humanidad».' },
          { t: 'p', h: 'México es un ejemplo. Su Constitución dice que «La Nación Mexicana es única e indivisible, basada en la grandeza de sus pueblos y culturas» y que tiene «una composición pluricultural y multiétnica sustentada originalmente en sus pueblos indígenas» (art. 2; párrafos reformados en 2024). Desde 2019 reconoce también a los pueblos y comunidades afromexicanas, «cualquiera que sea su autodenominación, como parte de la composición pluricultural de la Nación» (apartado C).' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '68', tit: '68 pueblos indígenas', tag: 'INALI', color: '#9A4A00', h: 'Las lenguas indígenas, «al igual que el español, son lenguas nacionales por su origen histórico, y tienen la misma validez». Se hablan en 68 pueblos indígenas y pertenecen a 11 familias y 364 variantes lingüísticas.' },
            { ico: '%', tit: '7 364 645 hablantes', tag: 'Censo 2020 (INEGI)', color: '#1D4ED8', h: 'Personas de 3 años o más que hablan alguna lengua indígena: el 6.1 % de la población de esa edad. En 2010 eran 6 913 362, el 6.6 %: hay unos 451 mil más, pero son una proporción menor.' },
            { ico: '2 %', tit: '2 576 213 personas', tag: 'Censo 2020 (INEGI)', color: '#0F766E', h: 'Se autorreconocen como afromexicanas o afrodescendientes: el 2 % de la población total. La Constitución reconoce a sus pueblos y comunidades desde 2019 (art. 2, apartado C).' }
          ] },
          { t: 'h', h: 'El centro de todo: el etnocentrismo' },
          { t: 'p', h: 'Ante la diversidad, una reacción muy extendida es medir a las demás culturas con la propia. William Graham Sumner le puso nombre en <i>Folkways</i> (1906). Primero distinguió entre «nosotros», el grupo propio (<i>we-group</i> o <i>in-group</i>), y todos los demás, los grupos de los otros (<i>others-groups</i> u <i>out-groups</i>) (§ 13). Luego escribió:' },
          { t: 'cita', txt: 'Etnocentrismo es el nombre técnico de esta visión de las cosas en la que el propio grupo es el centro de todo, y todos los demás se miden y se califican con referencia a él. […] Cada grupo alimenta su propio orgullo y vanidad, se jacta de ser superior, exalta a sus propias divinidades y mira con desprecio a quienes son de fuera. Cada grupo piensa que sus propias costumbres son las únicas correctas, y si observa que otros grupos tienen otras costumbres, estas despiertan su desdén.', autor: 'William Graham Sumner', obra: 'Folkways', ref: '§ 15 (1906)', nota: 'Traducción de esta página del original inglés (Project Gutenberg). Sumner llama <i>folkways</i> a las costumbres o usos populares de un grupo.' },
          { t: 'p', h: 'Mucho antes, Michel de Montaigne había hecho la misma observación. En el ensayo «De los caníbales» escribe sobre un pueblo de «ese otro mundo» descubierto en su siglo, el lugar donde desembarcó Villegaignon y al que llamó la «Francia Antártica», a partir de lo que le contó un hombre que vivió allí diez o doce años. Y advierte que hay que juzgar «por la vía de la razón, no por la voz común»:' },
          { t: 'cita', txt: '…encuentro, para volver a mi tema, que no hay nada de bárbaro ni de salvaje en esa nación, según lo que me han contado, salvo que cada quien llama barbarie a lo que no es de su costumbre; como en verdad parece que no tenemos otra medida de la verdad y de la razón que el ejemplo y la idea de las opiniones y los usos del país en que estamos. Ahí está siempre la religión perfecta, el gobierno perfecto, el uso perfecto y cumplido de todas las cosas.', autor: 'Michel de Montaigne', obra: 'Ensayos', ref: 'libro I, cap. 31, «De los caníbales»', nota: 'Traducción de esta página del texto francés de Wikisource (ejemplar de Burdeos). La ironía de la última frase es de Montaigne.' },
          { t: 'p', h: 'Marcelo Dascal llama «comparación denigrante» a la actitud que considera inferiores a las culturas distintas de la europea occidental: los valores de otros pueblos tendrían «vigencia regional», mientras que los europeos occidentales tendrían «vigencia universal». La respuesta ha sido el relativismo: quienes lo defienden «rechazan todo tipo de comparación», porque para comparar hay que emplear las categorías de la propia cultura, y eso no permite una mirada «neutral» y «objetiva» (G. J. Mañón Garibay, «Ética y pluralidad cultural»). En la temática 1.2 viste las tesis del relativismo y la objeción que Westacott considera más seria: así se aceptan males evidentes.' },
          { t: 'p', h: 'La UNESCO propone una tercera vía: «el pluralismo cultural constituye la respuesta política al hecho de la diversidad cultural. Inseparable de un contexto democrático, el pluralismo cultural es propicio a los intercambios culturales y al desarrollo de las capacidades creadoras que alimentan la vida pública» (art. 2). Y le pone un piso común a todas las culturas:' },
          { t: 'cita', txt: 'La defensa de la diversidad cultural es un imperativo ético, inseparable del respeto de la dignidad de la persona humana. Ella supone el compromiso de respetar los derechos humanos y las libertades fundamentales, en particular los derechos de las personas que pertenecen a minorías y los de los pueblos autóctonos. Nadie puede invocar la diversidad cultural para vulnerar los derechos humanos garantizados por el derecho internacional, ni para limitar su alcance.', autor: 'UNESCO', obra: 'Declaración Universal sobre la Diversidad Cultural', ref: 'art. 4 (2001)', nota: 'El artículo 5 añade que los derechos culturales «son parte integrante de los derechos humanos, que son universales, indisociables e interdependientes».' },
          { t: 'p', h: 'La figura compara las tres actitudes con cinco culturas, A, B, C, D y E (recurso de esta página). Elige una actitud en las tarjetas o en la lista y mira cómo se acomodan; con el interruptor <b>2D | 3D</b> cambias a un modelo que puedes girar.' },
          { t: 'fig', cfg: { id: 'diversidad', titulo: 'Tres maneras de mirar la diversidad cultural', desc: 'Cinco culturas, de la A a la E, cada una con una persona sobre su plataforma. Etnocentrismo: la cultura C, «nosotros», queda arriba y las demás más abajo cuanto más se alejan de ella. Relativismo: todas a la misma altura, separadas por muros. Pluralismo cultural: todas sobre un piso común, los derechos humanos, unidas por arcos de diálogo e intercambio.', items: ACT.map(function (a) { return { id: a.id, nombre: a.nombre, color: a.k, info: a.info }; }), svg: svgDiv, escena: escenaDiv, alSeleccionar: selDiv, alCambiarModo: modoDiv,
            vista: { yaw: 0.36, pitch: 0.3, dist: 8.2, objetivo: [0, 0.95, 0], distMovil: 10.6, pitchMovil: 0.34, objetivoMovil: [0, 0.95, 0], autoGiro: 0, aspecto: 0.56, aspectoTableta: 0.6, aspectoMovil: 0.8 },
            pie: 'Las cinco culturas son un recurso de esta página. Etnocentrismo según Sumner (<i>Folkways</i>, § 15); relativismo según Mañón Garibay; pluralismo cultural y piso común según la Declaración Universal sobre la Diversidad Cultural (UNESCO, 2001, arts. 2 y 4). Un cambio de actitud pasa por el estado neutro: primero se deshace una y luego se arma la otra.' } },
          { t: 'lab', tit: 'Laboratorio: ¿qué actitud expresa?', h: 'Lee la afirmación y elige la actitud que expresa. Si aciertas, su número aparece en la tarjeta de la actitud y las culturas se acomodan como esa actitud lo dice, en 2D y en 3D. Al final, una pregunta sobre el piso común.', init: labDiv }
        ]
      },
      {
        id: 'villoro', nav: '2. Villoro', apr: 2, titulo: 'Villoro: una ética de la cultura', color: '#1D4ED8',
        bloques: [
          { t: 'p', h: 'El programa recomienda al alumnado un ensayo de Luis Villoro, «Aproximaciones a una ética de la cultura», recogido en <i>Estado plural, pluralidad de culturas</i> (Paidós-UNAM, 1999). Según I. A. Beltrán García (<i>Ideas y Valores</i>, 2020), el ensayo se publicó primero en la compilación de León Olivé <i>Ética y diversidad cultural</i> (UNAM-FCE, 1993). Villoro parte de qué es una cultura:' },
          { t: 'cita', txt: 'Una cultura no es un objeto entre otros, sino un conjunto de relaciones posibles entre ciertos sujetos y su mundo circundante […] [las cuales] dan lugar a un mundo propio constituido por una red de objetos (artefactos, obras de consumo o de disfrute), de estructuras de relación conforme a reglas (instituciones, rituales, juegos) […] animado por un sistema significativo común (lengua, mito, formas artísticas).', autor: 'Luis Villoro', obra: 'Aproximaciones a una ética de la cultura', ref: 'p. 110', nota: 'Citado por L. D. Reyes Sáenz, «Villoro y su concepto de cultura» (CIALC-UNAM), que añade marcas propias entre corchetes; aquí se omiten.' },
          { t: 'p', h: 'Según la misma lectura, Villoro afirma que toda cultura cumple estas funciones (p. 115):' },
          { t: 'linea', items: [
            { a: '1', tit: 'Expresa', color: '#1D4ED8', h: 'Maneras de entender, sentir y ver el mundo.', tag: 'Una visión' },
            { a: '2', tit: 'Despliega', color: '#6D28D9', h: 'Un abanico de fines y valores.', tag: 'Fines' },
            { a: '3', tit: 'Da sentido', color: '#BE185D', h: 'A las actitudes y comportamientos de sus miembros.', tag: 'Sentido' },
            { a: '4', tit: 'Determina', color: '#0F766E', h: 'Criterios de elección de medios para perseguir los fines y valores que la cultura se propone.', tag: 'Medios' }
          ] },
          { t: 'p', h: 'Y añade que, mientras mejor realice estas funciones, una cultura será preferible. Para juzgar qué tan bien las realiza, Villoro propone principios. M. T. Ramírez (<i>Saberes</i>, 2008) los enumera así: autonomía, autenticidad, finalidad y eficacia; Mañón Garibay llama al tercero principio de «sentido».' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '1', tit: 'Autonomía', tag: '¿Quién decide?', color: '#1D4ED8', h: 'Según Ramírez, es la capacidad de una cultura para determinar por sí misma sus valores y preferencias, y para decidir los medios para alcanzar sus metas. No es autarquía: una cultura es inauténtica no «por aceptar formas culturales oriundas de otra cultura, sino por imitarlas y seguirlas de modo heterónomo» (p. 118).' },
            { ico: '2', tit: 'Autenticidad', tag: '¿Expresa a su gente?', color: '#BE185D', h: '«Una cultura sólo puede cumplir con sus funciones si y sólo si es expresión de las disposiciones reales de los miembros de una comunidad, si es consistente con los deseos, propósitos y actitudes de sus creadores» (p. 121).' },
            { ico: '3', tit: 'Finalidad', tag: '¿Da sentido?', color: '#6D28D9', h: '«Una cultura cumplirá su función específica si y sólo si es capaz de señalar fines y establecer valores preferenciales. Y la cumplirá mejor en la medida en que esos fines y valores aseguren la realización de formas de vida más perfectas» (p. 125).' },
            { ico: '4', tit: 'Eficacia', tag: '¿Tiene los medios?', color: '#0F766E', h: 'No basta plantearse los mejores ideales de vida: una cultura «debe además agenciarse los recursos y medios, materiales e institucionales, que garanticen su realización» (Ramírez, sobre Villoro). Villoro reconoce aquí el valor de la racionalidad instrumental (p. 128).' }
          ] },
          { t: 'nota', k: 'tip', h: '<b>Dos sentidos de «autenticidad».</b> Beltrán García (2020) señala que Villoro usa la palabra en dos sentidos. En uno, las creencias o actitudes de una persona no son auténticas «cuando no responden a motivaciones propias sino prestadas». En «Aproximaciones» usa solo el segundo: el de una cultura que expresa las disposiciones reales de quienes la viven.' },
          { t: 'p', h: 'En la figura, los cuatro principios son los postes que sostienen un techo: las funciones de una cultura (recurso de esta página). En el laboratorio, cada caso pone a prueba un principio. Si no se cumple, su poste se agrieta y se encoge: el techo sigue en pie gracias a los otros tres, pero ya no descansa sobre él.' },
          { t: 'fig', cfg: { id: 'principios', titulo: 'Cuatro principios para juzgar una cultura', desc: 'Cuatro postes, autonomía, autenticidad, finalidad y eficacia, sostienen un techo: las funciones de una cultura. Debajo de cada poste se anota el resultado de los casos del laboratorio: un caso en que el principio se cumple o no se cumple. Si no se cumple, el poste se agrieta y se encoge.', items: PRIN.map(function (p) { return { id: p.id, nombre: p.nombre, color: p.k, info: p.info }; }), svg: svgPrin, escena: escenaPrin, alSeleccionar: selPrin, alCambiarModo: modoPr,
            vista: { yaw: 0.3, pitch: 0.24, dist: 6.6, objetivo: [0, 0.85, 0], distMovil: 9.0, pitchMovil: 0.28, objetivoMovil: [0, 0.6, 0], autoGiro: 0, aspecto: 0.56, aspectoTableta: 0.6, aspectoMovil: 0.8 },
            pie: 'Los principios siguen a Villoro, «Aproximaciones a una ética de la cultura» (pp. 118, 121, 125 y 128), según Reyes Sáenz y Ramírez. El techo con cuatro postes es un recurso de esta página; los casos del laboratorio también, y se resuelven con las definiciones de Villoro.' } },
          { t: 'lab', tit: 'Laboratorio: ¿qué principio está en juego?', h: 'Lee el caso y resuélvelo en dos pasos: primero elige el principio que está en juego y después decide si se cumple. Si aciertas, el resultado queda anotado debajo de su poste; si el principio no se cumple, el poste se agrieta, en 2D y en 3D.', init: labPrin },
          { t: 'h', h: 'Criterios internos: criticar sin imponer' },
          { t: 'p', h: 'Si cada cultura tiene sus propios fines, ¿se puede criticar alguna? Villoro responde que sí, pero desde dentro. Reyes Sáenz cita este pasaje de <i>El poder y el valor</i>:' },
          { t: 'cita', txt: '[…] Cada cultura comprende criterios de racionalidad internos por los que, sin abandonar los presupuestos de una determinada figura del mundo, pueden someterse a crítica las creencias teóricas y valorativas vigentes y las formas de vida practicadas.', autor: 'Luis Villoro', obra: 'El poder y el valor', ref: 'pp. 147-148', nota: 'Citado por L. D. Reyes Sáenz, «Villoro y su concepto de cultura» (CIALC-UNAM).' },
          { t: 'nota', k: 'ok', h: '<b>Ni «cultura dominante» ni «cultura débil».</b> Según Mañón Garibay, Villoro considera una antinomia plantear el problema como una cultura dominante o universal contra otra minoritaria. ¿Cuál sería esa cultura dominante? Manejar un auto japonés no implica adoptar valores de vida japoneses, aceptar el dólar no obliga a renunciar a la cultura propia, y hablar inglés no significa pertenecer a la cultura inglesa, como muestran la India y Hong Kong.' }
        ]
      },
      {
        id: 'reconocimiento', nav: '3. Reconocimiento', apr: 2, titulo: 'Reconocimiento y justicia: Taylor y Olivé', color: '#0F766E',
        bloques: [
          { t: 'p', h: 'Charles Taylor, cuyo ensayo «El multiculturalismo y "la política del reconocimiento"» (FCE, 2009) figura en la bibliografía complementaria del programa, sostiene que nadie forma su identidad en aislamiento. Sarah Song lo resume en la <i>Stanford Encyclopedia of Philosophy</i> («Multiculturalism», rev. 2024):' },
          { t: 'cita', txt: '…definimos nuestra identidad siempre en diálogo con las cosas que nuestros otros significativos quieren ver en nosotros, y a veces en lucha contra ellas.', autor: 'Charles Taylor', obra: '«The Politics of Recognition»', ref: '1994, p. 33', nota: 'Citado por S. Song (SEP); traducción de esta página.' },
          { t: 'p', h: 'Como la identidad depende del reconocimiento de los demás, la falta de reconocimiento o el falso reconocimiento pueden causar un daño serio:' },
          { t: 'cita', txt: 'Una persona o un grupo de personas puede sufrir un daño real, una distorsión real, si la gente o la sociedad que la rodea le devuelve, como un espejo, una imagen de sí misma limitante, degradante o despreciable.', autor: 'Charles Taylor', obra: '«The Politics of Recognition»', ref: '1994, p. 25', nota: 'Citado por S. Song (SEP); traducción de esta página.' },
          { t: 'p', h: ['Para Taylor, la lucha por el reconocimiento solo se resuelve con «un régimen de reconocimiento recíproco entre iguales» (p. 50). Por eso critica la política liberal del igual respeto: sería «inhóspita a la diferencia», porque insiste en aplicar de manera uniforme, sin excepción, las reglas que definen los derechos, y desconfía de las metas colectivas (p. 60). Su ejemplo son las políticas de Québec para preservar el francés, que buscan que las generaciones futuras sigan identificándose como francófonas (p. 58).', 'Taylor propone, además, partir de la presunción de que todas las culturas tienen igual valor (p. 66).'] },
          { t: 'nota', k: 'ojo', h: '<b>Una crítica.</b> Glen Coulthard sostiene, desde las relaciones entre los Estados coloniales de asentamiento y las comunidades indígenas, que la política del reconocimiento en su forma actual «promete reproducir las mismas configuraciones del poder colonial que las demandas de reconocimiento de los pueblos indígenas han buscado históricamente trascender» (2007, pp. 438-439; citado por Song, SEP; traducción de esta página).' },
          { t: 'h', h: 'Olivé: más allá de la tolerancia' },
          { t: 'p', h: 'León Olivé, cuyo libro <i>Interculturalismo y justicia social</i> (UNAM, 2008) recomienda el programa al profesorado, propone «un modelo multiculturalista más allá de la tolerancia» (<i>Diánoia</i>, 2003). Llama «multicultural» a una sociedad en la que conviven pueblos diversos, y usa «pueblo» y «cultura» como sinónimos (p. 83). Su tesis: una política de compensación o de trato diferencial en la asignación de recursos a favor de los pueblos o culturas que tienen desventajas se justifica con un principio de justicia social.' },
          { t: 'p', h: 'La clave son las necesidades básicas, aquellas «cuya satisfacción es indispensable para la realización de un plan de vida» (p. 84). Un plan de vida lo forman «las metas, los valores y las actividades centrales en la forma de vida» de una persona (p. 87), y para muchas personas realizarlo depende de que su cultura se preserve. Esas necesidades son legítimas si su satisfacción no impide la de las necesidades básicas de otro miembro de la sociedad, en el presente o en el futuro. Por eso Olivé formula así el principio:' },
          { t: 'cita', txt: 'Una condición necesaria para que una sociedad sea justa es que establezca los mecanismos que garanticen las condiciones que permitan la satisfacción de las legítimas necesidades básicas de todos sus miembros.', autor: 'León Olivé', obra: 'Un modelo multiculturalista más allá de la tolerancia', ref: 'Diánoia, 2003, p. 91' },
          { t: 'p', h: 'Cuando las costumbres de un grupo ofenden a otro, Olivé propone una prueba: «determinadas acciones o costumbres de un grupo son aceptables socialmente (en el contexto de la sociedad democrática) si, aunque ofendan convicciones de los miembros de otro grupo, no les impiden la satisfacción de las legítimas necesidades básicas de los miembros de este otro grupo» (p. 93). Da dos ejemplos: que las niñas de familias musulmanas lleven pañoletas a la escuela no impide las necesidades básicas de nadie; en cambio, cuando un grupo realiza prácticas racistas o de discriminación étnica en salud o en educación, «el Estado debe tomar medidas».' },
          { t: 'clasifica', tit: 'Clasifica con la prueba de Olivé: ¿aceptable socialmente?', h: 'Pregúntate en cada caso si la costumbre o la acción impide a otras personas satisfacer sus legítimas necesidades básicas. Los dos primeros casos son de Olivé; los demás, de esta página.', cats: CATS_OLI, items: [
            { txt: 'Las niñas de familias musulmanas llevan pañoleta a la escuela.', cat: 'acep', por: 'Es el ejemplo de Olivé (p. 93): puede ofender convicciones de otros, pero no les impide satisfacer sus necesidades básicas legítimas.' },
            { txt: 'En un hospital se atiende peor a las personas de un grupo étnico.', cat: 'med', por: 'Son prácticas de discriminación étnica en cuestiones de salud: el Estado debe tomar medidas (Olivé, p. 93).' },
            { txt: 'Una escuela no admite a estudiantes que hablan una lengua indígena.', cat: 'med', por: 'Es discriminación étnica en la educación. Además, las lenguas indígenas son lenguas nacionales con la misma validez que el español (INALI).' },
            { txt: 'Una comunidad celebra una fiesta religiosa que a sus vecinos les parece extraña.', cat: 'acep', por: 'Que parezca extraña, o incluso que ofenda convicciones, no basta: no impide a nadie satisfacer sus necesidades básicas legítimas.' },
            { txt: 'Una familia habla en casa su lengua indígena.', cat: 'acep', por: 'No impide nada a nadie, y expresarse en la propia lengua es un derecho (INALI).' },
            { txt: 'Un grupo impide a otro el acceso al único pozo de agua de la zona.', cat: 'med', por: 'El agua es indispensable para cualquier plan de vida: aquí sí se impide satisfacer una necesidad básica, y el Estado debe tomar medidas.' }
          ] },
          { t: 'p', h: 'Olivé añade que «es un error categorial pensar que el Estado democrático en una sociedad multicultural debería ser tolerante frente a las diversas culturas», porque el Estado no debe comprometerse con ningún punto de vista cultural particular, con ninguna moral ni con ninguna religión (p. 94). Sus responsabilidades son otras: a) promover la tolerancia entre los miembros de los diferentes grupos culturales; b) combatir la intolerancia, y c) establecer y vigilar los mecanismos jurídicos e institucionales para dirimir las controversias, pactados con los representantes legítimos de los grupos. Su fórmula de justicia: «a cada quién según sus legítimas necesidades básicas» (p. 95).' },
          { t: 'dialogo', tit: '¿La tolerancia basta? (modelo de esta página)', lineas: [
            ['Quien pregunta', 'Si una costumbre de mis vecinos me ofende, ¿el Estado debería prohibirla?'],
            ['Quien responde', 'Olivé propone una prueba: ¿esa costumbre te impide satisfacer tus legítimas necesidades básicas?'],
            ['Quien pregunta', 'No me impide nada; solo me parece extraña.'],
            ['Quien responde', 'Entonces es socialmente aceptable, como las pañoletas en la escuela. Lo que te toca es tolerarla.'],
            ['Quien pregunta', '¿Y si un grupo discrimina a otro en un hospital o en una escuela?'],
            ['Quien responde', 'Ahí sí se impiden necesidades básicas, y el Estado debe tomar medidas. Su tarea no es ser tolerante con las culturas, sino promover la tolerancia y combatir la intolerancia.']
          ], ref: 'Diálogo de práctica de esta página, a partir de Olivé (<i>Diánoia</i>, 2003, pp. 93-94). Los papeles no tienen nombre a propósito.' }
        ]
      },
      {
        id: 'intercultural', nav: '4. Interculturalidad', apr: 2, titulo: 'Colonialidad y diálogo intercultural', color: '#6D28D9',
        bloques: [
          { t: 'p', h: 'El programa recomienda al profesorado leer a María Lugones, «Colonialidad y género» (<i>Tabula Rasa</i>, 9, 2008). Según el resumen del artículo, Lugones investiga la interseccionalidad entre raza, clase, género y sexualidad, retoma la «colonialidad del poder» de Aníbal Quijano y propone pensar el poder global desde lo que llama el «Sistema Moderno/Colonial de Género». Su punto de partida es lo que se pierde cuando las categorías se miran por separado:' },
          { t: 'cita', txt: 'En la intersección entre «mujer» y «negro» hay una ausencia donde debería estar la mujer negra precisamente porque ni «mujer» ni «negro» la incluyen. La intersección nos muestra un vacío. […] Solo al percibir género y raza como entretramados o fusionados indisolublemente, podemos realmente ver a las mujeres de color.', autor: 'María Lugones', obra: 'Colonialidad y género', ref: 'Tabula Rasa, 9 (2008), p. 82', nota: 'Traducción al español publicada por la revista.' },
          { t: 'flip', intro: 'Gira cada tarjeta para leer de dónde viene cada idea.', items: [
            { f: 'Colonialidad del poder', r: 'Concepto de Aníbal Quijano que Lugones retoma. Lugones cita a Quijano: «El eurocentrismo naturaliza la experiencia de la gente dentro de este patrón de poder» (p. 80).', color: '#6D28D9' },
            { f: '«Mujeres de color»', r: 'Lugones aclara que usa el término «como un término coalicional en contra de las opresiones múltiples»: no es solo un marcador racial, sino un movimiento solidario horizontal (p. 75, nota 3).', color: '#BE185D' },
            { f: 'Entretramados', r: 'La nota de la traducción explica que Lugones toma sus imágenes del arte del tejido: «entrelazar», «entrecruzar», «trama», «urdimbres» y «entretejer».', color: '#0F766E' }
          ] },
          { t: 'p', h: 'Olivé propone ir del hecho multicultural a una «cultura de la interculturalidad», «entendida como la conciencia de que la mayoría de las sociedades nacionales y la comunidad internacional son multiculturales, que todos los pueblos deben ser respetados y merecen tener las condiciones adecuadas para su desarrollo económico y cultural, y, por tanto, para el ejercicio de su autonomía» (recuadro «Multiculturalidad», SIPIG-UNAM). Pide «relaciones interculturales justas» y el «reconocimiento en pie de igualdad de todos los pueblos».' },
          { t: 'nota', k: 'dato', h: 'En México, reconocer la diversidad lingüística implica transitar del monolingüismo al multilingüismo, «entendido éste como la coexistencia armónica de todas las lenguas que se hablan en México», de modo que cada comunidad pueda expresarse en su propia lengua. Entre los derechos de quienes hablan una lengua indígena destaca «el derecho a ser atendida en su propia lengua, así como el de expresarse pública y libremente en ella, sin ser discriminada» (INALI).' },
          { t: 'p', h: 'El diálogo entre culturas no exige renunciar a la propia. La UNESCO lo dice así: «Toda creación tiene sus orígenes en las tradiciones culturales, pero se desarrolla plenamente en contacto con otras» (art. 7).' },
          { t: 'dialogo', tit: '¿Dialogar es ceder? (modelo de esta página)', lineas: [
            ['Quien pregunta', 'Si mi comunidad adopta algo de otra cultura, ¿deja de ser auténtica?'],
            ['Quien responde', 'Para Villoro, no: lo que la enajena es imitar de modo heterónomo, no adoptar. Manejar un auto japonés no te vuelve japonés.'],
            ['Quien pregunta', '¿Y quién decide qué se adopta?'],
            ['Quien responde', 'La propia comunidad: eso es la autonomía. Por eso Olivé pide que los mecanismos para resolver controversias se pacten con los representantes legítimos de cada grupo.'],
            ['Quien pregunta', '¿Y si en mi comunidad una práctica daña a alguien?'],
            ['Quien responde', 'Cada cultura tiene criterios internos para criticarse, dice Villoro. Y la UNESCO pone un piso común: nadie puede invocar la diversidad cultural para vulnerar los derechos humanos.']
          ], ref: 'Diálogo de práctica de esta página, a partir de Villoro (según Ramírez, Reyes Sáenz y Mañón Garibay), Olivé (2003) y la UNESCO (art. 4). Los papeles no tienen nombre a propósito.' },
          { t: 'intenta', tit: 'Actividad: una práctica de tu comunidad', h: ['Elige una práctica cultural de tu comunidad o de tu familia: una fiesta, una comida, una manera de hablar. Descríbela con las preguntas de Villoro: ¿quién decide sobre ella?, ¿expresa lo que de verdad sienten y necesitan quienes la viven?, ¿qué fines le da a la vida?, ¿con qué medios cuenta?', 'Después aplica la prueba de Olivé: si a otro grupo le parece extraña, ¿le impide satisfacer sus legítimas necesidades básicas? Por último, vuelve a leer lo que escribiste al principio de la página: ¿con qué comparabas aquella costumbre «rara»?'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Etnocentrismo', q: '¿Qué es el etnocentrismo según W. G. Sumner?', ops: ['Ver al propio grupo como el centro de todo, y medir y calificar a los demás con referencia a él', 'Estudiar las costumbres de otros pueblos sin juzgarlas', 'Sostener que todas las culturas tienen igual valor', 'Mezclar las costumbres de varios pueblos'], ok: 0,
          porOps: ['Exacto: es su definición (<i>Folkways</i>, § 15).', 'Eso no es etnocentrismo: el etnocentrismo sí juzga, con la medida propia.', 'Esa presunción la propone Taylor (p. 66); es lo contrario del etnocentrismo.', 'Eso no lo describe Sumner.'],
          pasos: [['Definición:', '«el propio grupo es el centro de todo, y todos los demás se miden y se califican con referencia a él» (§ 15).'], ['Rasgo:', 'cada grupo piensa que sus propias costumbres son las únicas correctas.']] },
        { t: 'vf', tema: 'UNESCO', q: 'Indica si cada enunciado es verdadero o falso según la Declaración Universal sobre la Diversidad Cultural (2001).', items: [
          { txt: 'La diversidad cultural es, para el género humano, tan necesaria como la diversidad biológica para los organismos vivos.', v: true, por: 'Lo dice el artículo 1.' },
          { txt: 'El pluralismo cultural es la respuesta política al hecho de la diversidad cultural.', v: true, por: 'Lo dice el artículo 2.' },
          { txt: 'Una tradición muy antigua puede invocarse para limitar el alcance de los derechos humanos.', v: false, por: 'El artículo 4 dice que nadie puede invocar la diversidad cultural para vulnerarlos ni para limitar su alcance.' },
          { txt: 'Según la Declaración, el pluralismo cultural puede darse sin un contexto democrático.', v: false, por: 'El artículo 2 dice que es «inseparable de un contexto democrático».' }
        ], pasos: [['Recuerda:', 'art. 1, la diversidad; art. 2, el pluralismo; art. 4, el piso de los derechos humanos.']] },
        { t: 'relaciona', tema: 'Villoro', q: 'Relaciona cada principio de Villoro con lo que pide a una cultura.', pares: [['Autonomía', 'Determinar por sí misma sus valores y los medios para sus metas'], ['Autenticidad', 'Expresar las disposiciones reales de sus miembros'], ['Finalidad', 'Señalar fines y valores que dan sentido a la vida'], ['Eficacia', 'Contar con los recursos y medios para realizar sus fines']],
          pasos: [['Fuentes:', 'Villoro, pp. 118, 121, 125 y 128, según Ramírez y Reyes Sáenz.']] },
        { t: 'completa', tema: 'Autores', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Villoro: una cultura es inauténtica no por aceptar formas de otra cultura, sino por imitarlas y seguirlas de modo ______.', r: ['heteronomo'] },
          { l: 'Villoro: una cultura cumple su función específica si es capaz de señalar fines y establecer valores ______.', r: ['preferenciales'] },
          { l: 'Taylor: la lucha por el reconocimiento se resuelve con un régimen de reconocimiento recíproco entre ______.', r: ['iguales'] }
        ], pasos: [['Villoro:', 'p. 118 (autonomía) y p. 125 (finalidad).'], ['Taylor:', '«a regime of reciprocal recognition among equals» (1994, p. 50).']] },
        { t: 'clasifica', tema: 'Actitudes', q: 'Clasifica cada afirmación según la actitud ante la diversidad que expresa.', cats: CATS_ACT, items: [
          { txt: 'Nuestras costumbres son las únicas correctas.', cat: 'etno' },
          { txt: 'No existe una mirada neutral para comparar culturas, así que no hay que compararlas.', cat: 'rel' },
          { txt: 'Las culturas dialogan e intercambian, pero nadie puede invocar la suya para vulnerar los derechos humanos.', cat: 'plu' },
          { txt: 'Los valores de los otros pueblos solo valen en su región.', cat: 'etno' }
        ], pasos: [['Pregunta clave:', '¿mide a los demás con lo propio (etnocentrismo), rechaza toda comparación (relativismo) o pide diálogo con un piso común (pluralismo)?']] },
        { t: 'opcion', tema: 'Taylor', q: 'Según Taylor, ¿por qué el falso reconocimiento puede dañar?', ops: ['Porque definimos nuestra identidad en diálogo con los demás, y una imagen degradante que nos devuelven puede distorsionarla', 'Porque impide votar en las elecciones', 'Porque obliga a hablar otra lengua', 'Porque toda diferencia cultural es dañina'], ok: 0,
          porOps: ['Exacto: la identidad se forma en diálogo, y una imagen limitante, degradante o despreciable causa un daño real (1994, pp. 25 y 33).', 'Taylor no habla del voto en este punto.', 'No es eso lo que dice; su ejemplo de Québec trata de preservar una lengua.', 'Al contrario: Taylor propone presumir que todas las culturas tienen igual valor.'],
          pasos: [['Fuente:', 'Taylor (1994), citado por Song en la SEP («Multiculturalism»).']] },
        { t: 'opcion', tema: 'Olivé', q: 'Según Olivé, ¿cuándo es socialmente aceptable una costumbre que ofende las convicciones de otro grupo?', ops: ['Cuando no impide a ese grupo satisfacer sus legítimas necesidades básicas', 'Nunca: si ofende, debe prohibirse', 'Cuando la practica la mayoría', 'Cuando el Estado la comparte'], ok: 0,
          porOps: ['Exacto: es su criterio de aceptabilidad social (<i>Diánoia</i>, 2003, p. 93).', 'Olivé dice lo contrario: puede ser aceptable aunque ofenda.', 'La mayoría no decide: lo que importa son las necesidades básicas legítimas de todos.', 'El Estado no debe comprometerse con ningún punto de vista cultural (p. 94).'],
          pasos: [['Prueba:', '¿la costumbre impide a otros satisfacer sus legítimas necesidades básicas? Si no, es aceptable; si sí, el Estado debe tomar medidas.']] },
        { t: 'opcion', tema: 'Olivé', q: '¿Por qué Olivé dice que es un «error categorial» pedir que el Estado sea tolerante frente a las culturas?', ops: ['Porque el Estado no debe comprometerse con ningún punto de vista cultural, moral ni religioso: su tarea es promover la tolerancia entre los grupos y combatir la intolerancia', 'Porque el Estado debe imponer una sola cultura', 'Porque la tolerancia no es un valor', 'Porque solo las personas tienen cultura'], ok: 0,
          porOps: ['Exacto: la tolerancia es una actitud entre grupos; el Estado tiene otras responsabilidades (p. 94).', 'Al contrario: no debe comprometerse con ninguna.', 'Olivé pide promover la tolerancia: sí es un valor.', 'Olivé no dice eso.'],
          pasos: [['Fuente:', 'Olivé, «Un modelo multiculturalista más allá de la tolerancia» (<i>Diánoia</i>, 2003, p. 94).']] },
        { t: 'opcion', tema: 'Lugones', q: 'Según Lugones, ¿qué muestra la intersección entre «mujer» y «negro»?', ops: ['Un vacío: ninguna de las dos categorías incluye a la mujer negra', 'Que basta sumar las dos categorías', 'Que el género no importa', 'Que la raza es lo único que importa'], ok: 0,
          porOps: ['Exacto: «La intersección nos muestra un vacío» (p. 82).', 'No: sumarlas deja fuera a quien está en el cruce; hay que verlas entretramadas.', 'Lugones pide ver género y raza juntos.', 'Lugones pide ver género y raza juntos.'],
          pasos: [['Fuente:', 'Lugones, «Colonialidad y género» (<i>Tabula Rasa</i>, 2008, p. 82).']] },
        { t: 'abierta', tema: 'Análisis', q: 'Analiza este caso con al menos dos autores de la página: en una escuela se prohíbe a un grupo de estudiantes hablar su lengua indígena durante el recreo. ¿Qué actitud ante la diversidad hay detrás? ¿Qué diría Olivé? ¿Qué principio de Villoro está en juego?', criterios: ['Identifiqué la actitud: medir a los demás con lo propio (etnocentrismo).', 'Apliqué la prueba de Olivé: hablar una lengua no impide a nadie satisfacer sus necesidades básicas; prohibirla es discriminación en la educación.', 'Usé un principio de Villoro (por ejemplo, la autonomía: ¿quién decide?) con su definición.', 'Llegué a una conclusión y di razones, con el piso común de los derechos humanos.'],
          por: 'Respuesta modelo: «Detrás hay etnocentrismo: se mide la lengua de otros con la propia, como si solo una fuera correcta. Con la prueba de Olivé, hablar una lengua indígena en el recreo no impide a nadie satisfacer sus necesidades básicas legítimas; en cambio, prohibirla es discriminación étnica en la educación, y ahí el Estado debe tomar medidas. Además, el INALI recuerda que las lenguas indígenas son lenguas nacionales con la misma validez que el español. Con Villoro, falla la autonomía: no es la comunidad la que decide cómo hablar. Concluyo que la prohibición es injusta».' }
      ]
    },
    glosario: [
      ['Diversidad cultural', 'Formas diversas que adquiere la cultura a través del tiempo y del espacio; se manifiesta en la originalidad y la pluralidad de las identidades.', 'UNESCO, art. 1'],
      ['Pluralismo cultural', 'Respuesta política al hecho de la diversidad cultural, inseparable de un contexto democrático.', 'UNESCO, art. 2'],
      ['Etnocentrismo', 'Visión en la que el propio grupo es el centro de todo, y todos los demás se miden y se califican con referencia a él.', 'Sumner, 1906'],
      ['Nosotros y los otros', 'El grupo propio (we-group o in-group) y todos los demás, los grupos de los otros (others-groups u out-groups).', 'Sumner, 1906'],
      ['Comparación denigrante', 'Actitud que considera inferiores a las culturas distintas de la europea occidental: sus valores tendrían «vigencia regional».', 'Dascal, según Mañón Garibay'],
      ['Cultura', 'Conjunto de relaciones posibles entre ciertos sujetos y su mundo circundante, que da lugar a un mundo propio.', 'Villoro, p. 110'],
      ['Autonomía (de una cultura)', 'Capacidad de determinar por sí misma sus valores y preferencias, y de decidir los medios para alcanzar sus metas.', 'Villoro, según Ramírez'],
      ['Autenticidad (de una cultura)', 'Ser expresión de las disposiciones reales de los miembros de una comunidad.', 'Villoro, p. 121'],
      ['Finalidad', 'Capacidad de una cultura para señalar fines y establecer valores preferenciales.', 'Villoro, p. 125'],
      ['Eficacia', 'Exigencia de que una cultura cuente con los recursos y medios, materiales e institucionales, para realizar sus fines.', 'Villoro, según Ramírez'],
      ['Reconocimiento', 'Respuesta de los demás de la que dependemos, porque formamos nuestra identidad en diálogo con ellos.', 'Taylor, según Song (SEP)'],
      ['Falso reconocimiento', 'Imagen limitante, degradante o despreciable que la sociedad devuelve a una persona o a un grupo, y que puede causarle un daño real.', 'Taylor, 1994'],
      ['Sociedad multicultural', 'Sociedad en la que conviven pueblos diversos o comunidades significativas que se identifican con algún pueblo.', 'Olivé, 2003'],
      ['Necesidades básicas legítimas', 'Las indispensables para realizar un plan de vida, siempre que su satisfacción no impida la de las necesidades básicas de otras personas.', 'Olivé, 2003'],
      ['Plan de vida', 'Las metas, los valores y las actividades centrales en la forma de vida de una persona.', 'Olivé, 2003'],
      ['Aceptabilidad social', 'Una costumbre es aceptable si, aunque ofenda convicciones de otro grupo, no le impide satisfacer sus legítimas necesidades básicas.', 'Olivé, 2003'],
      ['Cultura de la interculturalidad', 'Conciencia de que las sociedades son multiculturales y de que todos los pueblos merecen respeto y condiciones para su desarrollo y su autonomía.', 'Olivé, SIPIG-UNAM'],
      ['Colonialidad del poder', 'Concepto de Aníbal Quijano: un patrón de poder que, con el eurocentrismo, naturaliza la experiencia de la gente dentro de él.', 'Lugones, 2008'],
      ['Interseccionalidad', 'Análisis del cruce de categorías como raza, clase, género y sexualidad; Lugones muestra que vistas por separado dejan un vacío.', 'Lugones, 2008']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (2024). <a href="https://www.cch.unam.mx/sites/default/files/programas2024/Filosofia_I_y_II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio 2024. Área Histórico-Social. Filosofía I-II</i></a>, primera edición, julio de 2024 (Filosofía II, unidad 1: presentación, aprendizaje 2, temática «Ética y diversidad cultural» y bibliografía, en la que figuran Villoro, Taylor, Olivé y Lugones).',
      'UNESCO (2001). <a href="https://catedraunescodh.unam.mx/catedra/ocpi/documentos/docs/1/1/17.pdf" target="_blank" rel="noopener"><i>Declaración Universal sobre la Diversidad Cultural</i></a>, arts. 1, 2, 4, 5 y 7. Adoptada por la 31.ª Conferencia General el 2 de noviembre de 2001 (copia de la Cátedra UNESCO de Derechos Humanos, UNAM).',
      '<a href="https://www.diputados.gob.mx/LeyesBiblio/pdf/CPEUM.pdf" target="_blank" rel="noopener"><i>Constitución Política de los Estados Unidos Mexicanos</i></a>, art. 2 (Cámara de Diputados; texto vigente, consulta: 23 de diciembre de 2026).',
      'INEGI (2021). <a href="https://www.inegi.org.mx/contenidos/saladeprensa/boletines/2021/EstSociodemo/ResultCenso2020_Nal.pdf" target="_blank" rel="noopener">Comunicado de prensa 24/21: resultados del Censo de Población y Vivienda 2020</a>, 25 de enero de 2021.',
      'Lara Castañeda, E. (2024). <a href="https://www.gob.mx/cms/uploads/attachment/file/907689/Conapo.__2024_._Poblacion_indigena._Caracteristicas_sociodemograficas_2020..pdf" target="_blank" rel="noopener"><i>Población indígena en México. Características sociodemográficas 2020</i></a>. Secretaría General del Consejo Nacional de Población (CONAPO): el 6.1 % de hablantes es «de la población de tres años y más».',
      'INALI. <a href="https://www.gob.mx/cms/uploads/attachment/file/327855/mapa-de-la-diversidad-cultural-de-mexico-lenguas-nacionales.pdf" target="_blank" rel="noopener">Mapa de la diversidad cultural de México: lenguas nacionales</a>.',
      'Sumner, W. G. (1906). <i>Folkways</i>, §§ 13 y 15. Ginn and Company. <a href="https://www.gutenberg.org/ebooks/24253" target="_blank" rel="noopener">Project Gutenberg</a>.',
      'Montaigne, M. de. <i>Essais</i>, libro I, cap. 31, «Des Cannibales». Texto francés del ejemplar de Burdeos en <a href="https://fr.wikisource.org/wiki/Essais/Livre_I/Chapitre_31" target="_blank" rel="noopener">Wikisource</a>.',
      'Villoro, L. (1999). «Aproximaciones a una ética de la cultura», en <i>Estado plural, pluralidad de culturas</i>. Paidós-UNAM (edición del programa). Citas tomadas de L. D. Reyes Sáenz, <a href="https://rilzea.cialc.unam.mx/jspui/bitstream/CIALC-UNAM/CL304/1/LV_DC_3.pdf" target="_blank" rel="noopener">«Villoro y su concepto de cultura»</a> (CIALC-UNAM, pp. 45-55), y de M. T. Ramírez (2008), <a href="https://periodicos.ufrn.br/saberes/article/download/554/503/1766" target="_blank" rel="noopener">«Autenticidad y frónesis. De Ferrara a Villoro»</a>, <i>Saberes</i> (Natal), 1(1), 84-105.',
      'Beltrán García, I. A. (2020). <i>Ideas y Valores</i>, 69(173), 103-122. <a href="https://doi.org/10.15446/ideasyvalores.v69n173.67154" target="_blank" rel="noopener">doi:10.15446/ideasyvalores.v69n173.67154</a>.',
      'Mañón Garibay, G. J. <a href="https://vlex.com.mx/vid/etica-pluralidad-cultural-hacia-1051531313" target="_blank" rel="noopener">«Ética y pluralidad cultural: hacia una ética de la cultura»</a>, pp. 103-120 (vLex México).',
      'Olivé, L. (2003). <a href="http://www.redalyc.org/articulo.oa?id=58405104" target="_blank" rel="noopener">«Un modelo multiculturalista más allá de la tolerancia»</a>. <i>Diánoia</i>, XLVIII(51), 83-96. Y <a href="https://www.nacionmulticultural.unam.mx/edespig/diagnostico_y_perspectivas/RECUADROS/CAPITULO%201/4%20Multiculturalidad.pdf" target="_blank" rel="noopener">recuadro «Multiculturalidad»</a> (SIPIG-UNAM).',
      'Song, S. (2010; rev. 2024). <a href="https://plato.stanford.edu/entries/multiculturalism/" target="_blank" rel="noopener">«Multiculturalism»</a>. <i>Stanford Encyclopedia of Philosophy</i> (con las citas de C. Taylor, «The Politics of Recognition», 1994, y de G. Coulthard, 2007).',
      'Lugones, M. (2008). <a href="https://pueaa.unam.mx/uploads/materials/Lugones.pdf" target="_blank" rel="noopener">«Colonialidad y género»</a>. <i>Tabula Rasa</i>, 9, 73-101.'
    ]
  });
})();
