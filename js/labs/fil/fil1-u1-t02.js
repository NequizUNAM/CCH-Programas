/* FIL1-U1-T02 · 1.2 Origen e historicidad de la filosofía (verificación 120)
   HERO: Hesíodo · Tales · Anaximandro · Heráclito · Parménides · Empédocles · Platón
   Fuentes comprobadas (sin inventar):
   - Hesíodo, Teogonía 22-25, 116-120 (trad. inglesa de H. G. Evelyn-White, Gutenberg 348); activo c. 750-650 a. C.
   - Homero, Ilíada I (trad. inglesa de S. Butler, Gutenberg 2199): la peste que envía Apolo.
   - Aristóteles, Metafísica I 1 981b20-25; I 2 982b12-19; I 3 983b6-33; I 5 985b23-26 (trad. de W. D. Ross, MIT Classics).
   - Platón, Timeo 55c-56e (trad. de B. Jowett, Gutenberg 1572); D. Zeyl y B. Sattler, «Plato's Timaeus» (SEP).
   - Fragmentos DK citados en la SEP: Jenófanes B14-16 y B32 (Lesher; Curd); Heráclito B12, B30, B40, B91 (Graham; Curd);
     Parménides B3 (Curd); Empédocles B6, B17 (Kingsley); Anaxágoras B12 (Sisko); Demócrito B9 (Berryman).
   - Fechas: SEP (Curd, Graham, Palmer, Sisko, Berryman, Lesher, Huffman; Platón 429?-347 a. C.) e IEP (O'Grady «Thales»,
     Couprie «Anaximander», Graham «Anaximenes»).
   - Nestle, Vom Mythos zum Logos (1940); Cornford, From Religion to Philosophy (1912); Vernant, Les origines de la pensée
     grecque (1962), última frase; Jaspers, Vom Ursprung und Ziel der Geschichte (1949); Hegel, Filosofía del derecho (1821),
     Prefacio; Ménage, Historia mulierum philosopharum (1690); Marcuse, One-Dimensional Man (1964).
   - Redes de los cinco sólidos: calculadas y comprobadas con PHP (0 caras encimadas); V − A + C = 2 en los cinco;
     transformaciones del Timeo: 20 = 4 + 2·8, 8 = 2·4, 2.5·8 = 20.
   Programa: edición 2024 (aprendizajes y temática; Guthrie, Los filósofos griegos, y Villoro en la bibliografía de la unidad); bibliografía del Tema 2 de la edición anterior del portal del CCH (Kirk, Raven y Schofield; Guthrie; Ménage; Reale y Antiseri) y Zea, de su Tema 1. */
(function () {
  'use strict';
  var T = FIL.svgTexto;

  /* ---------- Figura 1: los cuatro elementos y los sólidos regulares (Timeo) ---------- */
  var SOLIDOS = [
    { id: 'fuego', tipo: 'tetra', nombre: 'Fuego · tetraedro', el: 'Fuego', sol: 'tetraedro', caras: 4, color: '#F97316', fuerte: '#C2410C', medio: '#FDBA8C', claro: '#FFE8D6',
      info: '<p><b>Tetraedro</b> (pirámide): 4 caras triangulares, 4 vértices y 6 aristas.</p><p>Platón da al fuego el sólido con menos caras: el más móvil, el más agudo y penetrante, el más pequeño y el más ligero. La pirámide es «el elemento y la semilla del fuego» (<i>Timeo</i> 55d-56c).</p>' },
    { id: 'aire', tipo: 'octa', nombre: 'Aire · octaedro', el: 'Aire', sol: 'octaedro', caras: 8, color: '#38BDF8', fuerte: '#0369A1', medio: '#7DD3FC', claro: '#E0F2FE',
      info: '<p><b>Octaedro</b>: 8 caras triangulares, 6 vértices y 12 aristas.</p><p>El aire es intermedio en movilidad, en tamaño y en agudeza; por eso le toca el segundo sólido (<i>Timeo</i> 55d-56c).</p>' },
    { id: 'agua', tipo: 'icosa', nombre: 'Agua · icosaedro', el: 'Agua', sol: 'icosaedro', caras: 20, color: '#3B82F6', fuerte: '#1D4ED8', medio: '#93C5FD', claro: '#DBEAFE',
      info: '<p><b>Icosaedro</b>: 20 caras triangulares, 12 vértices y 30 aristas.</p><p>Al agua le corresponde el menos móvil de los tres sólidos de caras triangulares y el de mayor tamaño (<i>Timeo</i> 55d-56c).</p>' },
    { id: 'tierra', tipo: 'cubo', nombre: 'Tierra · cubo', el: 'Tierra', sol: 'cubo', caras: 6, color: '#A16207', fuerte: '#7C4A1E', medio: '#D6B48C', claro: '#F3E7D7',
      info: '<p><b>Cubo</b>: 6 caras cuadradas, 8 vértices y 12 aristas.</p><p>La tierra es «la más inmóvil de las cuatro y la más plástica de todos los cuerpos», y el cuadrado tiene una base más estable que el triángulo (<i>Timeo</i> 55d-e). Como sus caras se forman con triángulos isósceles, la tierra no se transforma en los otros elementos: solo vuelve a ser tierra (56d).</p>' },
    { id: 'todo', tipo: 'dodeca', nombre: 'El universo · dodecaedro', el: 'El universo', sol: 'dodecaedro', caras: 12, color: '#8B5CF6', fuerte: '#6D28D9', medio: '#C4B5FD', claro: '#EDE9FE',
      info: '<p><b>Dodecaedro</b>: 12 caras pentagonales, 20 vértices y 30 aristas.</p><p>«Hubo aún una quinta combinación, que el dios usó para delinear el universo» (<i>Timeo</i> 55c). Zeyl y Sattler explican que es el sólido regular que más se acerca a la esfera.</p><p>Solo existen cinco sólidos regulares convexos; Euclides dedica a construirlos el último libro de los <i>Elementos</i> (XIII).</p>' }
  ];
  var porId = {}; SOLIDOS.forEach(function (s) { porId[s.id] = s; });

  /* Desarrollos planos (mismo algoritmo comprobado en PHP): se pega un polígono regular a una arista del anterior */
  function reg(a, b, n) {
    var p = [a, b], d = [b[0] - a[0], b[1] - a[1]], t = 2 * Math.PI / n, k, u, c, s;
    for (k = 1; k < n - 1; k++) { c = Math.cos(k * t); s = Math.sin(k * t); u = p[p.length - 1]; p.push([u[0] + c * d[0] - s * d[1], u[1] + s * d[0] + c * d[1]]); }
    return p;
  }
  function pega(P, i, n) { var m = P.length; return reg(P[(i + 1) % m], P[i], n); }
  function medio(P, i) { var m = P.length; return [(P[i][0] + P[(i + 1) % m][0]) / 2, (P[i][1] + P[(i + 1) % m][1]) / 2]; }
  function borde(P, libres, f) { var b = null, bv = null; libres.forEach(function (i) { var v = f(medio(P, i)); if (bv === null || v > bv + 1e-9) { bv = v; b = i; } }); return b; }
  function derecha(m) { return m[0]; } function arriba(m) { return m[1]; } function abajo(m) { return -m[1]; }
  function tira(N) { var Tr = [reg([0, 0], [1, 0], 3)], k; for (k = 1; k < N; k++) Tr.push(pega(Tr[k - 1], borde(Tr[k - 1], k === 1 ? [0, 1, 2] : [1, 2], derecha), 3)); return Tr; }
  function gira90(L) { return L.map(function (Q) { return Q.map(function (v) { return [v[1], -v[0]]; }); }); }
  var REDES = (function () {
    var R = {}, t0 = reg([0, 0], [1, 0], 3), s0 = reg([0, 0], [1, 0], 4), ab = pega(s0, 0, 4), Tr, k, p0, fl, M;
    R.fuego = [t0, pega(t0, 0, 3), pega(t0, 1, 3), pega(t0, 2, 3)];
    R.tierra = gira90([s0, ab, pega(s0, 1, 4), pega(s0, 2, 4), pega(s0, 3, 4), pega(ab, 2, 4)]);
    Tr = tira(6); R.aire = Tr.concat([pega(Tr[1], borde(Tr[1], [1, 2], arriba), 3), pega(Tr[4], borde(Tr[4], [1, 2], abajo), 3)]);
    Tr = tira(10); R.agua = Tr.slice(); for (k = 0; k < 10; k++) R.agua.push(pega(Tr[k], borde(Tr[k], k === 0 ? [0, 1, 2] : [1, 2], k % 2 ? arriba : abajo), 3));
    p0 = reg([0, 0], [1, 0], 5); fl = [p0]; for (k = 0; k < 5; k++) fl.push(pega(p0, k, 5));
    M = medio(fl[1], 2);
    R.todo = gira90(fl.concat(fl.map(function (P) { return P.map(function (v) { return [2 * M[0] - v[0], 2 * M[1] - v[1]]; }); })));
    return R;
  })();
  function red(id, caja) {
    var L = REDES[id], s = porId[id], xs = [], ys = [];
    L.forEach(function (P) { P.forEach(function (v) { xs.push(v[0]); ys.push(v[1]); }); });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var e = Math.min(caja[2] / (x1 - x0), caja[3] / (y1 - y0)), ox = caja[0] + (caja[2] - (x1 - x0) * e) / 2, oy = caja[1] + (caja[3] - (y1 - y0) * e) / 2;
    return L.map(function (P, i) {
      return '<polygon points="' + P.map(function (v) { return (ox + (v[0] - x0) * e).toFixed(1) + ',' + (oy + (y1 - v[1]) * e).toFixed(1); }).join(' ') +
        '" fill="' + (i % 2 ? s.claro : s.medio) + '" stroke="' + s.fuerte + '" stroke-width="1.5" stroke-linejoin="round"/>';
    }).join('');
  }
  /* En celular (api.movil) se redibuja en dos columnas con letra mayor (12 px reales como mínimo a 390 px) */
  function svgSolidos(api) {
    var m = !!(api && api.movil), s;
    var celdas = m ?
      { fuego: [10, 12, 160, 104], tierra: [190, 12, 160, 104], aire: [10, 196, 160, 104], agua: [190, 196, 160, 104], todo: [10, 380, 160, 104] } :
      { fuego: [22, 14, 210, 146], aire: [255, 14, 210, 146], tierra: [488, 14, 210, 146], agua: [30, 248, 320, 146], todo: [370, 248, 320, 146] };
    s = '<svg viewBox="0 0 ' + (m ? '360 540' : '720 454') + '" role="group" aria-label="Desarrollos planos de los cinco sólidos regulares: tetraedro (fuego), octaedro (aire), cubo (tierra), icosaedro (agua) y dodecaedro (el universo)">';
    SOLIDOS.forEach(function (it) {
      var c = celdas[it.id], cx = c[0] + c[2] / 2, y = c[1] + c[3];
      s += '<g data-id="' + it.id + '">' + '<rect x="' + (c[0] - 6) + '" y="' + (c[1] - 6) + '" width="' + (c[2] + 12) + '" height="' + (c[3] + (m ? 64 : 60)) + '" rx="12" fill="#FFFFFF" fill-opacity="0"/>' +
        red(it.id, c) + T(cx, y + (m ? 26 : 26), it.el, { s: m ? 16 : 18, c: it.fuerte }) + T(cx, y + (m ? 46 : 47), it.sol + ' · ' + it.caras + ' caras', { s: m ? 14 : 15, w: 600, c: '#475569' }) + '</g>';
    });
    if (m) s += T(270, 418, 'Solo existen', { s: 15, w: 600, c: '#334155' }) + T(270, 438, 'cinco sólidos', { s: 15, w: 600, c: '#334155' }) + T(270, 458, 'regulares', { s: 15, w: 600, c: '#334155' }) + T(270, 478, 'convexos.', { s: 15, w: 600, c: '#334155' });
    return s + '</svg>';
  }
  function escenaSolidos(esc, M) {
    esc.agrega(M.cilindro(3.5, 3.5, 0.08, 48, { color: '#E2E8F0', alfa: 0.75, pos: [0, -0.04, 0], selec: false }));
    var piezas = [], grupos = {};
    SOLIDOS.forEach(function (it, i) {
      var centro = it.id === 'todo', a = i * Math.PI / 2 + Math.PI / 4, R = centro ? 0 : 2.45, r = centro ? 0.9 : 0.74, h = centro ? 0.45 : 0.32;
      var x = R * Math.cos(a), z = R * Math.sin(a);
      esc.agrega(M.cilindro(centro ? 0.62 : 0.44, centro ? 0.74 : 0.52, h, 24, { color: '#CBD5E1', pos: [x, h / 2, z], selec: false }));
      var malla = M.poliedro(it.tipo, r, { id: it.id, color: it.color, arista: it.fuerte });
      var g = M.grupo([malla], { id: it.id, pos: [x, h + r + 0.06, z], etiqueta: it.el + ': ' + it.sol, etqPos: [0, r + 0.42, 0], etqColor: it.fuerte });
      esc.agrega(g); piezas.push(malla); grupos[it.id] = g;
    });
    esc.cada(function (t, dt) { piezas.forEach(function (p, i) { p.rot[1] += dt * (0.42 + 0.07 * i); p.rot[0] = 0.32 * Math.sin(t * 0.55 + i * 1.3); }); });
    esc.datos = { grupos: grupos };
  }
  function selSolidos(id, api) {
    var e = api.esc; if (!e || !e.datos) return;
    Object.keys(e.datos.grupos).forEach(function (k) { e.anima(e.datos.grupos[k], { esc: k === id ? 1.22 : 1 }, 420); });
  }

  /* ---------- Figura 2: las épocas de la filosofía occidental (altura proporcional a los años) ---------- */
  var EPOCAS = [
    { id: 'antigua', nombre: 'Antigua', color: '#9A4A00', de: -600, a: 500, info: '<p><b>Del siglo VI a. C. al siglo V d. C.</b> (fechas convencionales).</p><p>De los presocráticos a Sócrates, Platón (429?-347 a. C.) y Aristóteles; las escuelas helenísticas (estoicos, epicúreos y escépticos) y el neoplatonismo, con Hipatia de Alejandría (c. 355/370-415).</p>' },
    { id: 'medieval', nombre: 'Medieval', color: '#6D28D9', de: 500, a: 1450, info: '<p><b>Del siglo V al XV.</b></p><p>Se piensa la relación entre fe y razón: Agustín de Hipona (354-430), puente entre la Antigüedad y la Edad Media; Hildegarda de Bingen (1098-1179), Tomás de Aquino (1225-1274) y Cristina de Pizán (<i>La ciudad de las damas</i>, 1405), junto con pensadores árabes y judíos como Avicena, Averroes y Maimónides.</p>' },
    { id: 'moderna', nombre: 'Renacimiento y modernidad', corto: ['Renacimiento', 'y modernidad'], color: '#1565C0', de: 1450, a: 1800, info: '<p><b>Del siglo XV al XVIII.</b></p><p>El sujeto, el método y los límites de la razón: Descartes (<i>Meditaciones metafísicas</i>, 1641), Isabel de Bohemia (cartas a Descartes desde 1643), Sor Juana Inés de la Cruz (<i>Respuesta a sor Filotea</i>, 1691), Kant (<i>Crítica de la razón pura</i>, 1781) y Mary Wollstonecraft (<i>Vindicación de los derechos de la mujer</i>, 1792).</p>' },
    { id: 'contemporanea', nombre: 'Contemporánea', color: '#15803D', de: 1800, a: 2026, info: '<p><b>Del siglo XIX a hoy.</b></p><p>La historia, la sociedad, la existencia y el lenguaje: Hegel (1770-1831), Marx, Nietzsche, Hannah Arendt (1906-1975), Simone de Beauvoir (<i>El segundo sexo</i>, 1949) y Herbert Marcuse (<i>El hombre unidimensional</i>, 1964); en México, Leopoldo Zea y Luis Villoro. Villoro está en la bibliografía del programa, y Zea, en la de su edición anterior.</p>' }
  ];
  var ANIOS = 2026 - (-600);
  function svgEpocas(api) {
    var m = !!(api && api.movil), x0 = m ? 76 : 150, w = m ? 176 : 320, y0 = 22, H = 356, s;
    s = '<svg viewBox="0 0 ' + (m ? '360 400' : '640 400') + '" role="group" aria-label="Columna de las épocas de la filosofía occidental; la altura de cada franja es proporcional a los años que abarca">';
    s += '<defs><marker id="ep-fl" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#64748B"/></marker></defs>';
    var xa = m ? 40 : 108;
    s += '<line x1="' + xa + '" y1="' + (y0 + H) + '" x2="' + xa + '" y2="' + (y0 + 8) + '" stroke="#64748B" stroke-width="2.5" marker-end="url(#ep-fl)"/>';
    s += '<text x="' + (xa - 10) + '" y="' + (y0 + H / 2) + '" text-anchor="middle" font-size="' + (m ? 15 : 15) + '" font-weight="600" fill="#475569" transform="rotate(-90 ' + (xa - 10) + ' ' + (y0 + H / 2) + ')">tiempo</text>';
    var ticks = [];
    EPOCAS.forEach(function (ep) {
      var yA = y0 + (2026 - ep.a) / ANIOS * H, yB = y0 + (2026 - ep.de) / ANIOS * H, hh = yB - yA, cy = (yA + yB) / 2;
      var nom = '';
      if (ep.corto && (m || hh < 40)) nom = m ? T(x0 + w / 2, cy - 5, ep.corto[0], { s: 16, c: '#FFFFFF' }) + T(x0 + w / 2, cy + 13, ep.corto[1], { s: 16, c: '#FFFFFF' }) : T(x0 + w / 2, cy + 6, ep.nombre, { s: 17, c: '#FFFFFF' });
      else nom = T(x0 + w / 2, cy + (hh > 60 ? 7 : 6), ep.nombre, { s: hh > 60 ? (m ? 20 : 22) : (m ? 16 : 17), c: '#FFFFFF' });
      s += '<g data-id="' + ep.id + '"><rect x="' + x0 + '" y="' + yA.toFixed(1) + '" width="' + w + '" height="' + (hh - 1.5).toFixed(1) + '" rx="6" fill="' + ep.color + '"/>' + nom + '</g>';
      ticks.push([yA, ep.a === 2026 ? '2026 (hoy)' : String(ep.a)]);
      if (ep.id === 'antigua') ticks.push([yB, '600 a. C.']);
    });
    ticks.forEach(function (t) {
      var lab = t[1] === '500' ? '500 d. C.' : t[1];
      s += '<line x1="' + (x0 + w) + '" y1="' + t[0].toFixed(1) + '" x2="' + (x0 + w + 8) + '" y2="' + t[0].toFixed(1) + '" stroke="#64748B" stroke-width="1.5"/>' +
        T(x0 + w + 12, t[0] + 5, lab, { s: m ? 14 : 15, w: 600, c: '#475569', a: 'start' });
    });
    return s + '</svg>';
  }
  function escenaEpocas(esc, M) {
    var alto = 3.6, y = 0, cajas = {};
    esc.agrega(M.cilindro(2.6, 2.6, 0.06, 40, { color: '#E2E8F0', alfa: 0.7, pos: [0, -0.03, 0], selec: false }));
    EPOCAS.forEach(function (ep) {
      var h = (ep.a - ep.de) / ANIOS * alto;
      var c = M.caja(3.0, h - 0.04, 1.9, { id: ep.id, color: ep.color, pos: [0, y + h / 2, 0], etiqueta: ep.nombre, etqPos: [1.75, 0, 0], etqColor: ep.color });
      esc.agrega(c); cajas[ep.id] = c; y += h;
    });
    esc.datos = { cajas: cajas };
  }
  function selEpocas(id, api) {
    var e = api.esc; if (!e || !e.datos) return;
    Object.keys(e.datos.cajas).forEach(function (k) { var c = e.datos.cajas[k]; e.anima(c, { pos: [0, c.pos[1], k === id ? 0.9 : 0] }, 450); });
  }

  /* ---------- Laboratorio: transformaciones de los elementos (Timeo 56d-e) ---------- */
  function labTransforma(el) {
    var EL = [['fuego', 'Fuego', 4, '#C2410C', '#F97316'], ['aire', 'Aire', 8, '#0369A1', '#38BDF8'], ['agua', 'Agua', 20, '#1D4ED8', '#2563EB']];
    var CASOS = [
      { t: '1 agua → 1 fuego + 2 aire', a: [0, 0, 1], d: [1, 2, 0], cita: '«El agua, dividida por el fuego o por el aire, al rehacerse puede volverse una parte de fuego y dos de aire.»' },
      { t: '1 aire → 2 fuego', a: [0, 1, 0], d: [2, 0, 0], cita: '«Un volumen de aire dividido se vuelve dos de fuego.»' },
      { t: '2 fuego → 1 aire', a: [2, 0, 0], d: [0, 1, 0], cita: '«Dos volúmenes de fuego forman un volumen de aire.»' },
      { t: '2½ aire → 1 agua', a: [0, 2.5, 0], d: [0, 0, 1], cita: '«Dos partes y media de aire se condensan en una de agua.»' }
    ];
    var st = { a: CASOS[0].a.slice(), d: CASOS[0].d.slice() };
    function fmt(n) { var e = Math.floor(n); return n % 1 ? (e ? e : '') + '½' : String(n); }
    function caras(v) { return v[0] * 4 + v[1] * 8 + v[2] * 20; }
    var h = '<div class="fil-tr"><p class="fil-tr__t">Casos que da Platón:</p><div class="fil-tr__casos">' +
      CASOS.map(function (c, i) { return '<button type="button" class="btn-lab btn-lab--sec" data-c="' + i + '">' + c.t + '</button>'; }).join('') + '</div><div class="fil-tr__lados">';
    ['a', 'd'].forEach(function (lado) {
      h += '<div class="fil-tr__lado"><h5>' + (lado === 'a' ? 'Antes' : 'Después') + '</h5>';
      EL.forEach(function (e, j) {
        h += '<div class="fil-tr__fila" style="--k:' + e[3] + '"><b>' + e[1] + '</b><button type="button" data-l="' + lado + '" data-j="' + j + '" data-s="-1" aria-label="Quitar media partícula de ' + e[0] + ' (' + (lado === 'a' ? 'antes' : 'después') + ')">−</button>' +
          '<output data-o="' + lado + j + '">0</output><button type="button" data-l="' + lado + '" data-j="' + j + '" data-s="1" aria-label="Agregar media partícula de ' + e[0] + ' (' + (lado === 'a' ? 'antes' : 'después') + ')">+</button><small>' + e[2] + ' caras c/u</small></div>';
      });
      h += '<p class="fil-tr__caras" data-c="' + lado + '"></p><div class="fil-tr__tris" data-t="' + lado + '" aria-hidden="true"></div></div>';
    });
    h += '</div><p class="fil-tr__ver" aria-live="polite"></p><p class="fil-tr__cita"></p>' +
      '<p class="fil-tr__nota">La <b>tierra</b> no entra: sus caras son cuadrados formados por triángulos isósceles, así que «nunca puede tomar otra forma» y solo vuelve a ser tierra (56d).</p></div>';
    el.innerHTML = h;
    function pinta() {
      ['a', 'd'].forEach(function (lado) {
        var v = st[lado], tris = '';
        EL.forEach(function (e, j) {
          el.querySelector('[data-o="' + lado + j + '"]').textContent = fmt(v[j]);
          for (var q = 0; q < Math.min(v[j] * e[2], 80); q++) tris += '<i style="--k:' + e[4] + '"></i>';
        });
        var n = caras(v), partes = [];
        EL.forEach(function (e, j) { if (v[j]) partes.push('<span class="fil-tr__p" style="--k:' + e[3] + '">' + fmt(v[j]) + ' × ' + e[2] + '</span>'); });
        el.querySelector('[data-c="' + lado + '"]').innerHTML = 'Caras triangulares: ' + (partes.length ? partes.join(' + ') + ' = ' : '') + '<b>' + n + '</b>';
        el.querySelector('[data-t="' + lado + '"]').innerHTML = tris;
      });
      var A = caras(st.a), D = caras(st.d), ver = el.querySelector('.fil-tr__ver'), cita = el.querySelector('.fil-tr__cita');
      var caso = null; CASOS.forEach(function (c) { if (c.a.join() === st.a.join() && c.d.join() === st.d.join()) caso = c; });
      var igual = st.a.join() === st.d.join();
      ver.className = 'fil-tr__ver ' + (A === D && A > 0 && !igual ? 'ok' : 'no');
      if (!A && !D) ver.innerHTML = 'Agrega partículas antes y después.';
      else if (igual) ver.innerHTML = 'Es la misma combinación en los dos lados: no hay transformación.';
      else if (A === D) ver.innerHTML = '✓ Se conservan las caras: <span class="fil-tr__n">' + A + '</span> = <span class="fil-tr__n">' + D + '</span>.' + (caso ? ' Es uno de los casos del <i>Timeo</i>.' : ' Platón no menciona esta combinación, pero se deduce de contar caras.');
      else ver.innerHTML = '✗ No cuadra: antes hay <span class="fil-tr__n">' + A + '</span> caras y después <span class="fil-tr__n">' + D + '</span>.';
      cita.innerHTML = caso ? caso.cita + ' <span>(<i>Timeo</i> 56d-e, versión en español a partir de la traducción de Jowett)</span>' : '';
      [].forEach.call(el.querySelectorAll('.fil-tr__casos button'), function (b) { b.setAttribute('aria-pressed', CASOS[+b.getAttribute('data-c')] === caso ? 'true' : 'false'); });
    }
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-c')) { var c = CASOS[+b.getAttribute('data-c')]; st.a = c.a.slice(); st.d = c.d.slice(); }
      else if (b.hasAttribute('data-l')) { var v = st[b.getAttribute('data-l')], j = +b.getAttribute('data-j'); v[j] = Math.max(0, Math.min(10, v[j] + 0.5 * +b.getAttribute('data-s'))); }
      pinta();
    });
    pinta();
  }

  FIL.pagina({
    area: 'FIL', color: '#9A4A00',
    hero: { pregunta: '¿Dónde, cuándo y por qué empezó la filosofía, y por qué decimos que tiene historia?', deco: ['μῦθος', 'λόγος', 'ἀρχή', 'κόσμος', 'ἄπειρον', '△', '◇', 'πόλις'] },
    secciones: [
      {
        id: 'mito', nav: '1. Del mito al logos', apr: 1, titulo: 'Del mito al logos: cómo nace la filosofía', color: '#9A4A00',
        bloques: [
          { t: 'p', h: ['Antes de la filosofía, los griegos explicaban el origen del mundo y lo que ocurre en él con <b>mitos</b>: relatos tradicionales sobre dioses y héroes que cantaban poetas como Homero y Hesíodo (activo hacia 750-650 a. C.). Hesíodo cuenta que las Musas le enseñaron su canto mientras pastoreaba al pie del monte Helicón (<i>Teogonía</i> 22-25), y narra el origen del mundo como una genealogía de dioses:'] },
          { t: 'cita', txt: 'En verdad, primero de todo nació el Caos; después, la Tierra de amplio pecho, asiento siempre seguro de todos los inmortales […], y Eros, el más hermoso entre los dioses inmortales.', autor: 'Hesíodo', obra: 'Teogonía', ref: 'vv. 116-120', nota: 'Versión en español a partir de la traducción inglesa de H. G. Evelyn-White (Project Gutenberg). En español: Hesíodo, <i>Obras y fragmentos</i>, Gredos.' },
          { t: 'p', h: ['En el mundo de Homero y de Hesíodo, explica Patricia Curd, todo está «saturado de dioses»: intervienen en el clima y en la vida de cada persona, y los humanos deben aceptarlo aunque no puedan entenderlo. En la <i>Ilíada</i>, por ejemplo, una peste azota al ejército griego porque Agamenón ofendió a Crises, sacerdote de Apolo (canto I).', 'Los primeros filósofos, en cambio, ven el mundo como un <b><i>kósmos</i></b>: un orden natural que se puede comprender y que no depende de intervenciones sobrenaturales (Curd, «Presocratic Philosophy», SEP). Jenófanes lo muestra con el arcoíris, que el mito presentaba como Iris, la mensajera de los dioses:'] },
          { t: 'cita', txt: 'Y la que llaman Iris, también ella es por naturaleza nube: púrpura, roja y verde amarillenta a la vista.', autor: 'Jenófanes de Colofón', obra: 'Fragmento DK 21 B32', ref: 's. VI-V a. C.', nota: 'Versión en español a partir de la traducción inglesa citada por P. Curd (SEP).' },
          { t: 'h', h: 'Mito y logos: dos maneras de explicar' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '☾', tit: 'Mito (<i>mythos</i>: relato)', tag: 'Homero · Hesíodo', color: '#B45309', h: ['<b>Narra</b>: cuenta cómo nacieron y suceden las cosas por la voluntad, los amores o las luchas de los dioses (Urano es derrocado por Cronos, y Cronos por Zeus).', 'Se transmite por tradición y se acepta por la autoridad del poeta inspirado por las Musas.'] },
            { ico: '☀', tit: 'Logos (<i>lógos</i>: palabra, razón)', tag: 'los primeros filósofos', color: '#1565C0', h: ['<b>Explica</b>: busca un principio natural (<i>arjé</i>) y un orden (<i>kósmos</i>) que se puedan comprender.', 'Da razones que otros pueden discutir y corregir. Heráclito critica a Hesíodo, a Pitágoras, a Jenófanes y a Hecateo: «saber muchas cosas no enseña a comprender» (B40).'] }
          ] },
          { t: 'nota', k: 'ojo', h: ['<b>¿Fue un corte tajante?</b> La fórmula «del mito al logos» se popularizó con el libro de Wilhelm Nestle <i>Vom Mythos zum Logos</i> («Del mito al logos», 1940). Otros estudiosos subrayan la continuidad, como F. M. Cornford en <i>From Religion to Philosophy</i> («De la religión a la filosofía», 1912). Hay ejemplos en los propios filósofos: Empédocles nombra sus cuatro raíces con nombres de dioses (B6), y el poema de Parménides es la revelación de una diosa, aunque lo que ella dice debe aceptarse porque la razón puede ponerlo a prueba (Curd, SEP).', 'El mismo Aristóteles reconoce el parentesco: «quien ama los mitos es en cierto modo amante de la sabiduría, porque el mito se compone de cosas asombrosas» (<i>Metafísica</i> I 2, 982b18-19). Y recuerda que los antiguos que hablaron de los dioses hicieron de Océano y Tetis los padres de la generación, una idea parecida a la de Tales (I 3, 983b27-33).'] },
          { t: 'h', h: '¿Por qué en Grecia y en el siglo VI a. C.?' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '⚓', tit: 'Mileto, ciudad comercial de Jonia', color: '#9A4A00', h: 'Estaba en la costa occidental de la actual Turquía; su riqueza venía del comercio y tenía una concesión comercial en Náucratis, en Egipto (O\'Grady, IEP). De allí eran Tales, Anaximandro y Anaxímenes.' },
            { ico: '⌛', tit: 'El ocio', color: '#6D28D9', h: 'Aristóteles observa que los saberes que no buscan lo útil nacieron donde hubo tiempo libre: por eso las matemáticas surgieron en Egipto, donde la casta sacerdotal disponía de ocio (<i>Metafísica</i> I 1, 981b20-25).' },
            { ico: '⇄', tit: 'El contacto con otros pueblos', color: '#0F766E', h: 'La tradición atribuye a Tales haber llevado la geometría de Egipto a Grecia, y los estudiosos discuten cuánto influyeron los mitos, la astronomía y las cosmogonías de Babilonia, Persia y Egipto (Burkert, citado por Curd, SEP).' },
            { ico: '⚖', tit: 'La ciudad (<i>pólis</i>)', color: '#1565C0', h: 'Jean-Pierre Vernant relacionó el surgimiento del pensamiento racional con la nueva organización de la ciudad-Estado. Su libro <i>Los orígenes del pensamiento griego</i> (1962) termina así: «En sus límites como en sus innovaciones, la razón griega es hija de la ciudad».' }
          ] },
          { t: 'nota', k: 'dato', h: 'Según Heródoto, Tales predijo un eclipse de Sol, que se identifica con el del 28 de mayo de 585 a. C. (O\'Grady, IEP). Curd (SEP) advierte que esa predicción casi con seguridad no ocurrió así; aun como leyenda, muestra el interés de los milesios por medir y explicar el cielo.' },
          { t: 'clasifica', tit: 'Laboratorio: ¿mito o logos?', h: 'Decide si cada explicación es mítica (recurre a dioses y relatos) o racional (busca causas naturales y da razones). Al responder verás de dónde viene.', cats: [{ id: 'mito', nombre: 'Explicación mítica', color: '#B45309' }, { id: 'logos', nombre: 'Explicación racional (logos)', color: '#1565C0' }], items: [
            { txt: 'Primero de todo nació el Caos; después, la Tierra y Eros.', cat: 'mito', por: 'Hesíodo, <i>Teogonía</i> 116-120: el origen se cuenta como un nacimiento de dioses.' },
            { txt: 'El principio de todas las cosas es el agua; por eso la Tierra descansa sobre el agua.', cat: 'logos', por: 'Tales, según Aristóteles (<i>Metafísica</i> I 3, 983b20-22): propone un principio natural y saca una consecuencia.' },
            { txt: 'La que llaman Iris, el arcoíris, es por naturaleza una nube de colores.', cat: 'logos', por: 'Jenófanes, B32: convierte a la mensajera de los dioses en un fenómeno natural.' },
            { txt: 'Una peste azota al ejército griego porque Agamenón ofendió al sacerdote de Apolo.', cat: 'mito', por: '<i>Ilíada</i>, canto I: la enfermedad se explica por la cólera de un dios.' },
            { txt: 'Cronos derrocó a su padre Urano, y Zeus derrocó a Cronos.', cat: 'mito', por: 'Es la sucesión de los dioses en la <i>Teogonía</i> (Curd, SEP).' },
            { txt: 'Si los bueyes y los caballos tuvieran manos y pudieran dibujar, pintarían a sus dioses con forma de bueyes y de caballos.', cat: 'logos', por: 'Jenófanes, B15: critica que los humanos imaginen a los dioses a su imagen (y en B16: los etíopes los pintan chatos y negros; los tracios, de ojos azules y pelo rojo).' },
            { txt: 'Zeus se tragó a Metis (la prudencia) para que no naciera un rival y quedarse con su sabiduría.', cat: 'mito', por: '<i>Teogonía</i> 886-900 (Curd, SEP).' },
            { txt: 'El aire, al enrarecerse, se vuelve fuego; al condensarse, viento, nube, agua, tierra y piedra.', cat: 'logos', por: 'Anaxímenes explica los cambios con dos procesos naturales contrarios: rarefacción y condensación (Graham, IEP).' },
            { txt: 'Por convención lo dulce y por convención lo amargo; en realidad, átomos y vacío.', cat: 'logos', por: 'Demócrito, B9: distingue lo que percibimos de lo que realmente hay.' }
          ] }
        ]
      },
      {
        id: 'arje', nav: '2. El principio (arjé)', apr: 1, titulo: 'Los primeros filósofos y la búsqueda del principio (arjé)', color: '#1565C0',
        bloques: [
          { t: 'p', h: ['Aristóteles, al revisar a sus predecesores, dice que la mayoría de los primeros filósofos pensaron que los únicos principios de todas las cosas eran de tipo material: aquello de lo que todo está hecho, de donde todo nace y en lo que todo termina (<i>Metafísica</i> I 3, 983b6-11). A ese principio se le llama <b><i>arjé</i></b>. Tales, «el fundador de este tipo de filosofía», dijo que es el agua.', 'De estos pensadores no se conserva ninguna obra completa: los conocemos por <b>fragmentos</b> (citas textuales) y <b>testimonios</b> (lo que otros autores contaron de ellos). La edición de Diels y Kranz (DK) da un número a cada pensador —Heráclito es el 22— y separa los testimonios (A) de los fragmentos (B). El nombre «presocráticos» se acuñó en el siglo XVIII; no es del todo exacto, porque algunos fueron contemporáneos de Sócrates (Curd, SEP).'] },
          { t: 'tabla', cab: ['Pensador', 'Ciudad', 'Época (aprox.)', 'Principio o tesis central'], filas: [
            ['Tales', 'Mileto', 'c. 620-546 a. C.', 'El agua es el principio; la Tierra descansa sobre el agua (Aristóteles, <i>Met.</i> I 3).'],
            ['Anaximandro', 'Mileto', 'c. 610-546 a. C.', 'Lo ilimitado (<i>ápeiron</i>) es el origen de todo. Suyas son las primeras líneas conservadas de la filosofía occidental.'],
            ['Anaxímenes', 'Mileto', 'muere c. 528 a. C.', 'El aire, que por rarefacción y condensación se vuelve fuego, viento, nube, agua, tierra y piedra.'],
            ['Pitágoras', 'Samos; después Crotona (sur de Italia)', 'c. 570-490 a. C.', 'Una forma de vida rigurosa. Los pitagóricos pensaron que los principios de las matemáticas son los de todas las cosas (<i>Met.</i> I 5).'],
            ['Jenófanes', 'Colofón (Jonia)', 's. VI y principios del V a. C.', 'Critica a los dioses con forma humana (B14-16) y explica el arcoíris como nube (B32).'],
            ['Heráclito', 'Éfeso (Jonia)', 'activo hacia 500 a. C.', 'Todo cambia según medida; el mundo es «fuego siempre vivo» (B30).'],
            ['Parménides', 'Elea (sur de Italia)', 'nace hacia 515 a. C.', 'Lo que es, es, y no puede no ser: «lo mismo es pensar y ser» (B3).'],
            ['Empédocles', 'Acragas (Sicilia)', 'mediados del s. V a. C.', 'Cuatro raíces (fuego, aire, agua y tierra) movidas por el Amor y la Discordia (B6, B17).'],
            ['Anaxágoras', 'Clazómenas; vivió 20 o 30 años en Atenas', '500-428 a. C.', 'El intelecto (<i>noûs</i>), sin mezcla con nada, ordena la mezcla de todas las cosas (B12).'],
            ['Leucipo y Demócrito', 'Leucipo: Elea, Abdera o Mileto; Demócrito: Abdera', 's. V a. C. (Demócrito nace c. 460)', 'Todo es átomos y vacío (B9).']
          ], pie: 'Fechas aproximadas según la <i>Stanford Encyclopedia of Philosophy</i> y la <i>Internet Encyclopedia of Philosophy</i>. «B» indica un fragmento en la numeración de Diels y Kranz.' },
          { t: 'cita', txt: 'Sobre quienes se bañan en los mismos ríos fluyen aguas distintas y distintas.', autor: 'Heráclito de Éfeso', obra: 'Fragmento DK 22 B12', ref: 'activo hacia 500 a. C.', nota: 'La frase más conocida, «no es posible entrar dos veces en el mismo río», es una paráfrasis de Platón (<i>Crátilo</i> 402a) y de Plutarco (B91). Kirk (1954) y Marcovich (1967) consideran que B12 es la única cita auténtica (Graham, «Heraclitus», SEP).' },
          { t: 'cita', txt: 'Este orden del mundo, el mismo para todos, no lo hizo ningún dios ni ningún hombre, sino que siempre fue, es y será fuego siempre vivo, que se enciende según medida y se apaga según medida.', autor: 'Heráclito de Éfeso', obra: 'Fragmento DK 22 B30', ref: '', nota: 'Es el primer texto griego conservado en que <i>kósmos</i> («orden») significa algo así como «mundo» (Graham, SEP). Versión en español a partir de la traducción inglesa citada ahí.' },
          { t: 'cita', txt: 'Pues lo mismo es pensar y ser.', autor: 'Parménides de Elea', obra: 'Poema, fragmento DK 28 B3', ref: 'nace hacia 515 a. C.', nota: 'Versión en español a partir de la traducción inglesa citada por P. Curd (SEP).' },
          { t: 'p', h: ['<b>Empédocles</b> de Acragas (mediados del s. V a. C.) sostuvo que todo está compuesto de <b>cuatro raíces</b> —fuego, aire, agua y tierra— movidas por dos fuerzas opuestas: el <b>Amor</b>, que une, y la <b>Discordia</b>, que separa (Kingsley, SEP). Más tarde, en el <i>Timeo</i>, <b>Platón</b> (429?-347 a. C.) retomó los cuatro elementos y les dio forma geométrica: cada uno está hecho de partículas con forma de sólido regular, demasiado pequeñas para verse una por una; el quinto sólido lo usó el dios para el universo entero.', 'En 2D ves el <b>desarrollo plano</b> de cada sólido, como para recortarlo y armarlo; con el interruptor <b>2D | 3D</b> lo ves armado y girando. Elige un elemento en el dibujo o en la lista.'] },
          { t: 'fig', cfg: { id: 'solidos', titulo: 'Los elementos y los sólidos regulares (Platón, <i>Timeo</i> 55c-56c)', desc: 'Desarrollos planos de los cinco sólidos regulares: tetraedro para el fuego, octaedro para el aire, icosaedro para el agua, cubo para la tierra y dodecaedro para el universo.', desc3d: 'Los cinco sólidos regulares girando: el dodecaedro al centro y, alrededor, el tetraedro (fuego), el octaedro (aire), el icosaedro (agua) y el cubo (tierra).', items: SOLIDOS, svg: svgSolidos, escena: escenaSolidos, alSeleccionar: selSolidos,
            vista: { yaw: 0.55, pitch: 0.42, dist: 9.2, distMovil: 8.1, autoGiro: 0.14, objetivo: [0, 1.0, 0], aspecto: 0.56, aspectoMovil: 0.95 }, pie: 'Fuentes: Platón, <i>Timeo</i> 55c-56c (trad. de B. Jowett); D. Zeyl y B. Sattler, «Plato\'s Timaeus» (SEP). Los desarrollos planos se calcularon y comprobaron para que ninguna cara se encime.' } },
          { t: 'lab', tit: 'Laboratorio: ¿cómo se transforma un elemento en otro? (<i>Timeo</i> 56d-e)', h: ['Las partículas de fuego, aire y agua tienen caras de triángulos equiláteros. Cuando una partícula se rompe, sus caras pueden volver a juntarse en partículas de otra clase. Platón da cuatro casos: elige uno o arma tu propia combinación y comprueba si se conserva el número de caras.'], init: labTransforma },
          { t: 'intenta', tit: 'Actividad: Inténtalo tú mismo', h: ['Elige un fenómeno de tu vida diaria (la lluvia, un temblor, una enfermedad, el arcoíris). Escribe dos explicaciones: una al estilo del mito (con personajes y voluntades) y otra al estilo de los primeros filósofos (con un principio natural y una razón).', 'Compara: ¿cuál se puede discutir y corregir con observaciones? ¿Qué conserva el mito que la explicación racional deja fuera (sentido, valores, emociones)?'] }
        ]
      },
      {
        id: 'historia', nav: '3. Historicidad', apr: 1, titulo: 'La historicidad de la filosofía', color: '#15803D',
        bloques: [
          { t: 'p', h: ['Decir que la filosofía tiene <b>historicidad</b> significa que nace en contextos concretos, responde a los problemas de su época y se transforma en diálogo —y en discusión— con lo que pensaron otros. Por eso Aristóteles empieza su <i>Metafísica</i> revisando a sus predecesores, y Platón reinterpreta las cuatro raíces de Empédocles con la geometría de su tiempo.', 'Hegel lo resumió en el prefacio de sus <i>Principios de la filosofía del derecho</i> (1821):'] },
          { t: 'cita', txt: 'La filosofía es su propio tiempo aprehendido en pensamientos.', autor: 'G. W. F. Hegel', obra: 'Principios de la filosofía del derecho', ref: 'Prefacio (1821)', nota: 'Versión en español a partir de la traducción inglesa citada en la SEP («Hegel»).' },
          { t: 'p', h: 'La historia de la filosofía occidental suele dividirse en grandes épocas. Las fronteras entre ellas son convenciones de los historiadores; en la figura, la altura de cada franja es proporcional a los años que abarca. Elige una época para ver quiénes la pensaron.' },
          { t: 'fig', cfg: { id: 'epocas', titulo: 'Las épocas de la filosofía occidental', desc: 'Columna con cuatro franjas apiladas: Antigua (abajo), Medieval, Renacimiento y modernidad, y Contemporánea (arriba); la altura de cada franja es proporcional a su duración.', desc3d: 'Columna de cuatro bloques apilados, uno por época; el bloque elegido sale de la columna como un cajón.', items: EPOCAS, svg: svgEpocas, escena: escenaEpocas, alSeleccionar: selEpocas,
            vista: { yaw: 0.65, pitch: 0.32, dist: 8.6, distMovil: 6.9, autoGiro: 0.12, objetivo: [0, 1.8, 0], aspecto: 0.6, aspectoMovil: 1.0 }, pie: 'Las fechas de cada época son convencionales (antigua: 600 a. C. a 500 d. C.; medieval: 500 a 1450; Renacimiento y modernidad: 1450 a 1800; contemporánea: 1800 a hoy). Cada tradición tiene su propia cronología.' } },
          { t: 'h', h: '¿Solo en Grecia? Un origen plural' },
          { t: 'p', h: ['Karl Jaspers propuso en <i>Origen y meta de la historia</i> (1949) la idea de un <b>tiempo eje</b> (<i>Achsenzeit</i>): aproximadamente entre los siglos VIII y III a. C. aparecieron, casi al mismo tiempo, grandes pensadores en China (Confucio, Laozi), en la India (las <i>Upanishads</i>, Buda), en Irán (Zaratustra), en Israel (los profetas) y en Grecia. La idea es discutida: hay historiadores que la consideran demasiado general porque agrupa civilizaciones muy distintas.', 'En el tema 1.1 viste otras tradiciones, como el pensamiento de los <i>tlamatinime</i> nahuas que estudió Miguel León-Portilla.'] },
          { t: 'h', h: 'Una historia que también se reescribe' },
          { t: 'p', h: 'La historia de la filosofía no es una lista cerrada: cambia con las preguntas de cada época. En 1690 Gilles Ménage, editor de Diógenes Laercio, publicó en latín una <i>Historia de las mujeres filósofas</i> (<i>Historia mulierum philosopharum</i>); la edición anterior del programa recomendaba su traducción española (Herder, 2009). En el siglo XX, Herbert Marcuse escribió <i>El hombre unidimensional</i> (1964), con el subtítulo «Ensayo sobre la ideología de la sociedad industrial avanzada», para criticar la sociedad de su propio tiempo.' },
          { t: 'intenta', tit: 'Actividad: la historicidad de una pregunta', h: ['Elige un problema actual de los que menciona el programa: la desigualdad de género, la crisis socioambiental o el desarrollo de las tecnologías.', 'Busca en la figura de las épocas a una persona de cada época que te ayude a pensarlo (por ejemplo, Cristina de Pizán o Mary Wollstonecraft para la desigualdad de género). Escribe qué preguntaría cada una y qué cambió de una época a otra.'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Arjé', q: 'En los primeros filósofos, la palabra <i>arjé</i> designa:', ops: ['El principio u origen de todas las cosas', 'Un relato tradicional sobre los dioses', 'La ciudad-Estado griega', 'El amor a la sabiduría'], ok: 0,
          porOps: ['Correcto: aquello de lo que todo está hecho, de donde nace y en lo que termina (Aristóteles, <i>Metafísica</i> I 3).', 'Eso es un mito (<i>mythos</i>).', 'La ciudad-Estado es la <i>pólis</i>.', 'Eso significa <i>philosophía</i>.'],
          pasos: [['Recuerda a Aristóteles:', 'los primeros filósofos buscaron un principio material: de qué está hecho todo.'], ['Asocia:', '<i>arjé</i> = principio, origen.']] },
        { t: 'opcion', tema: 'Tales', q: 'Según Aristóteles (<i>Metafísica</i> I 3), ¿qué principio propuso Tales de Mileto?', ops: ['El aire', 'El agua', 'Lo ilimitado (<i>ápeiron</i>)', 'El fuego'], ok: 1,
          porOps: ['El aire es el principio de Anaxímenes.', 'Sí; por eso, dice Aristóteles, Tales afirmó que la Tierra descansa sobre el agua.', 'Lo ilimitado es el principio de Anaximandro.', 'Heráclito llama al mundo «fuego siempre vivo».'],
          pasos: [['Fuente:', 'Aristóteles, <i>Metafísica</i> I 3, 983b20-22.'], ['Razones que Aristóteles le atribuye:', 'el alimento de todas las cosas es húmedo y las semillas tienen naturaleza húmeda.']] },
        { t: 'relaciona', tema: 'Presocráticos', q: 'Relaciona a cada pensador con su principio o tesis.', pares: [['Tales', 'El agua'], ['Anaximandro', 'Lo ilimitado (ápeiron)'], ['Anaxímenes', 'El aire'], ['Empédocles', 'Cuatro raíces, Amor y Discordia'], ['Demócrito', 'Átomos y vacío']],
          pasos: [['Los tres de Mileto:', 'Tales (agua), Anaximandro (lo ilimitado), Anaxímenes (aire).'], ['Los que responden a Parménides:', 'Empédocles (cuatro raíces), Anaxágoras (<i>noûs</i>), Leucipo y Demócrito (átomos y vacío).']] },
        { t: 'vf', tema: 'Mito, logos y fuentes', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'La frase «no es posible entrar dos veces en el mismo río» es una cita literal de Heráclito.', v: false, por: 'Es una paráfrasis de Platón (<i>Crátilo</i> 402a) y de Plutarco (B91); la cita considerada auténtica es B12.' },
          { txt: 'Jenófanes criticó que los humanos imaginaran a los dioses con forma humana.', v: true, por: 'Fragmentos B14-16.' },
          { txt: 'En el <i>Timeo</i>, las partículas de tierra tienen forma de cubo.', v: true, por: '<i>Timeo</i> 55d-e: es la forma más estable.' },
          { txt: 'Aristóteles pensaba que el mito no tiene ninguna relación con la filosofía.', v: false, por: 'Dice que quien ama los mitos es en cierto modo amante de la sabiduría (<i>Metafísica</i> 982b18-19).' },
          { txt: 'Jaspers sostuvo que el pensamiento filosófico surgió solo en Grecia.', v: false, por: 'Su idea del tiempo eje incluye a China, la India, Irán, Israel y Grecia.' }
        ], pasos: [['Compara cada enunciado con su fuente:', 'Graham (SEP), Jenófanes, el <i>Timeo</i>, la <i>Metafísica</i> y Jaspers.'], ['Cuidado con las palabras absolutas:', '«ninguna relación» y «solo en Grecia» suelen indicar enunciados falsos.']] },
        { t: 'ordena', tema: 'Cronología', q: 'Ordena del más antiguo (1) al más reciente (6).', mostrar: ['Platón explica los elementos con sólidos regulares en el <i>Timeo</i>', 'Hesíodo canta la <i>Teogonía</i>', 'Ménage publica una historia de las mujeres filósofas', 'Tales propone el agua como principio', 'Jaspers propone la idea del tiempo eje', 'Heráclito escribe que el mundo es «fuego siempre vivo»'], orden: [4, 1, 5, 2, 6, 3],
          pasos: [['Fechas:', 'Hesíodo (c. 750-650 a. C.) → Tales (c. 620-546 a. C.) → Heráclito (activo hacia 500 a. C.) → Platón (429?-347 a. C.) → Ménage (1690) → Jaspers (1949).']] },
        { t: 'completa', tema: 'Conceptos', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Los primeros filósofos buscaron el ______ (en griego, <i>arjé</i>) de todas las cosas.', r: ['principio', 'origen', 'el principio', 'el origen'] },
          { l: 'Para Empédocles, el Amor une las cuatro raíces y la ______ las separa.', r: ['discordia', 'contienda', 'odio', 'lucha', 'la discordia', 'la contienda', 'el odio'] },
          { l: 'Hegel escribió que la filosofía es su propio ______ aprehendido en pensamientos.', r: ['tiempo'] }
        ], pasos: [['<i>Arjé</i>:', 'principio u origen (Aristóteles, <i>Metafísica</i> I 3).'], ['Empédocles:', 'cuatro raíces movidas por el Amor (une) y la Discordia (separa).'], ['Hegel:', '«la filosofía es su propio tiempo aprehendido en pensamientos» (1821).']] },
        { t: 'opcion', tema: 'Contar caras (<i>Timeo</i>)', q: '¿Cuántas partículas de fuego (tetraedros de 4 caras) se pueden formar con las caras de una partícula de aire (octaedro de 8 caras)?', ops: ['1', '2', '4', '8'], ok: 1,
          porOps: ['Una partícula de fuego usaría solo 4 de las 8 caras.', 'Sí: 8 ÷ 4 = 2. Platón: «un volumen de aire dividido se vuelve dos de fuego» (<i>Timeo</i> 56e).', 'Cuatro partículas de fuego necesitarían 16 caras.', 'No hay partículas de una sola cara.'],
          pasos: [['Caras del octaedro (aire):', '<b style="color:#0369A1">8</b> triángulos equiláteros.'], ['Caras del tetraedro (fuego):', '<b style="color:#C2410C">4</b> triángulos equiláteros.'], ['Divide:', '<b style="color:#0369A1">8</b> ÷ <b style="color:#C2410C">4</b> = <b style="color:#E03131">2</b> partículas de fuego.'], ['Comprueba con el texto:', '<i>Timeo</i> 56d-e: un volumen de aire se vuelve dos de fuego.']] },
        { t: 'abierta', tema: 'Disertación breve', q: '¿Por qué decimos que la filosofía tiene historia? Responde en un párrafo con una tesis, dos razones y un ejemplo de este tema.', criterios: ['Expliqué con mis palabras qué es la historicidad.', 'Di al menos dos razones (el contexto, el diálogo con otros pensadores, la historia que se reescribe…).', 'Usé un ejemplo del tema con su autor (Tales, Heráclito, Empédocles y Platón, Jaspers, Ménage…).', 'Reconocí que el paso del mito al logos no fue un corte tajante.'],
          por: 'Respuesta modelo: «La filosofía tiene historia porque nace y cambia con su contexto. Primero, surge en condiciones concretas: las ciudades griegas de Jonia en el siglo VI a. C., con comercio, contacto con otros pueblos y vida política (Vernant: “la razón griega es hija de la ciudad”). Segundo, cada filósofo dialoga con los anteriores: Platón retomó las cuatro raíces de Empédocles y las explicó con sólidos geométricos en el <i>Timeo</i>. Además, la propia historia de la filosofía se reescribe: en 1690 Ménage reunió a las mujeres filósofas. Alguien podría objetar que las verdades no tienen fecha; pero aun si así fuera, las preguntas y los conceptos con que las buscamos sí la tienen».' }
      ]
    },
    glosario: [
      ['Mito (<i>mythos</i>)', 'Relato tradicional que explica el origen del mundo y lo que sucede por la acción de dioses y héroes.', 'Hesíodo, Teogonía'],
      ['Logos (<i>lógos</i>)', 'Palabra, discurso, razón: explicación que da razones y busca un orden comprensible.', 'Curd (SEP)'],
      ['<i>Arjé</i>', 'Principio u origen: aquello de lo que todo está hecho, de donde todo nace y en lo que todo termina.', 'Aristóteles, Metafísica I 3'],
      ['<i>Kósmos</i>', 'Orden; el mundo entendido como un orden natural que se puede comprender.', 'Heráclito B30'],
      ['<i>Ápeiron</i>', 'Lo ilimitado: el principio de Anaximandro.', 'Couprie (IEP)'],
      ['<i>Pólis</i>', 'Ciudad-Estado griega; para Vernant, el marco del nacimiento del pensamiento racional.', 'Vernant, 1962'],
      ['Presocráticos', 'Nombre acuñado en el siglo XVIII para los primeros filósofos griegos; algunos fueron contemporáneos de Sócrates.', 'Curd (SEP)'],
      ['Fragmento y testimonio', 'Fragmento: cita textual de un autor cuya obra se perdió (B en Diels y Kranz). Testimonio: lo que otro autor cuenta de él (A).', 'Diels y Kranz'],
      ['Cuatro raíces', 'Fuego, aire, agua y tierra: los componentes de todo según Empédocles, movidos por el Amor y la Discordia.', 'Empédocles B6, B17'],
      ['Sólidos regulares', 'Poliedros convexos de caras regulares e iguales; solo existen cinco: tetraedro, cubo, octaedro, icosaedro y dodecaedro.', 'Platón, Timeo; Euclides XIII'],
      ['Historicidad', 'Carácter histórico de la filosofía: nace en contextos concretos y se transforma en diálogo con otras épocas.', 'Hegel, 1821'],
      ['Tiempo eje', 'Periodo (siglos VIII a III a. C., aprox.) en que, según Jaspers, surgieron grandes pensadores en varias civilizaciones.', 'Jaspers, 1949']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (2024). <a href="https://www.cch.unam.mx/sites/default/files/programas2024/Filosofia_I_y_II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio 2024. Área Histórico-Social. Filosofía I-II</i></a>, primera edición, julio de 2024 (aprendizajes y temática «Origen e historicidad»; en la bibliografía de la unidad: Guthrie, W. K. C. (2000). <i>Los filósofos griegos</i>. FCE, y Villoro, L. (2008). <i>Creer, saber y conocer</i>. Siglo XXI).',
      'Edición anterior del programa, también en el portal del CCH: <a href="https://www.cch.unam.mx/sites/default/files/Filosof%C3%ADa%20I-II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio. Área Histórico-Social. Filosofía I–II</i></a> (en su portada: «Primera edición: 2018»): bibliografía del tema 2 (Kirk, Raven y Schofield; Guthrie; Ménage, <i>Historia de las mujeres filósofas</i>, Herder, 2009; Reale y Antiseri) y del tema 1 (Zea).',
      'Hesíodo. <i>Teogonía</i>, vv. 22-25 y 116-120. Traducción inglesa de H. G. Evelyn-White en <a href="https://www.gutenberg.org/ebooks/348" target="_blank" rel="noopener">Project Gutenberg</a>; en español: Gredos.',
      'Homero. <i>Ilíada</i>, canto I. Traducción inglesa de S. Butler en <a href="https://www.gutenberg.org/ebooks/2199" target="_blank" rel="noopener">Project Gutenberg</a>; en español: Gredos.',
      'Aristóteles. <i>Metafísica</i>, I 1-5 (981b20-25; 982b12-19; 983b6-33; 985b23-26). Traducción inglesa de W. D. Ross en <a href="http://classics.mit.edu/Aristotle/metaphysics.1.i.html" target="_blank" rel="noopener">The Internet Classics Archive (MIT)</a>; en español: Gredos.',
      'Platón. <i>Timeo</i>, 55c-56e. Traducción inglesa de B. Jowett en <a href="https://www.gutenberg.org/ebooks/1572" target="_blank" rel="noopener">Project Gutenberg</a>; en español: <i>Diálogos</i>, Gredos.',
      'Kirk, G. S., Raven, J. E. y Schofield, M. (2009). <i>Los filósofos presocráticos</i>. Gredos. Guthrie, W. K. C. <i>Historia de la filosofía griega</i>. Gredos. Reale, G. y Antiseri, D. (2010). <i>Historia de la filosofía I</i>. Herder. Las tres obras están en la bibliografía del tema 2 de la edición anterior del programa.',
      'Ménage, G. (2009). <i>Historia de las mujeres filósofas</i>. Herder (original latino: <i>Historia mulierum philosopharum</i>, 1690).',
      'Nestle, W. (1940). <i>Vom Mythos zum Logos</i>. Cornford, F. M. (1912). <i>From Religion to Philosophy</i>. Vernant, J.-P. (1962). <i>Les origines de la pensée grecque</i> (en español: <i>Los orígenes del pensamiento griego</i>).',
      'Jaspers, K. (1949). <i>Vom Ursprung und Ziel der Geschichte</i> (en español: <i>Origen y meta de la historia</i>). Hegel, G. W. F. (1821). <i>Principios de la filosofía del derecho</i>, Prefacio. Marcuse, H. (1964). <i>El hombre unidimensional</i>.',
      'Stanford Encyclopedia of Philosophy: P. Curd, <a href="https://plato.stanford.edu/entries/presocratics/" target="_blank" rel="noopener">«Presocratic Philosophy»</a>; D. W. Graham, <a href="https://plato.stanford.edu/entries/heraclitus/" target="_blank" rel="noopener">«Heraclitus»</a>; J. Palmer, <a href="https://plato.stanford.edu/entries/parmenides/" target="_blank" rel="noopener">«Parmenides»</a>; K. S. Kingsley, <a href="https://plato.stanford.edu/entries/empedocles/" target="_blank" rel="noopener">«Empedocles»</a>; J. Sisko, <a href="https://plato.stanford.edu/entries/anaxagoras/" target="_blank" rel="noopener">«Anaxagoras»</a>; S. Berryman, <a href="https://plato.stanford.edu/entries/democritus/" target="_blank" rel="noopener">«Democritus»</a> y <a href="https://plato.stanford.edu/entries/leucippus/" target="_blank" rel="noopener">«Leucippus»</a>; J. Lesher, <a href="https://plato.stanford.edu/entries/xenophanes/" target="_blank" rel="noopener">«Xenophanes»</a>; C. Huffman, <a href="https://plato.stanford.edu/entries/pythagoras/" target="_blank" rel="noopener">«Pythagoras»</a>; D. Zeyl y B. Sattler, <a href="https://plato.stanford.edu/entries/plato-timaeus/" target="_blank" rel="noopener">«Plato\'s Timaeus»</a>; <a href="https://plato.stanford.edu/entries/hegel/" target="_blank" rel="noopener">«Hegel»</a>.',
      'Internet Encyclopedia of Philosophy: P. O\'Grady, <a href="https://iep.utm.edu/thales/" target="_blank" rel="noopener">«Thales of Miletus»</a>; D. L. Couprie, <a href="https://iep.utm.edu/anaximan/" target="_blank" rel="noopener">«Anaximander»</a>; D. W. Graham, <a href="https://iep.utm.edu/anaximen/" target="_blank" rel="noopener">«Anaximenes»</a>.'
    ]
  });
})();
