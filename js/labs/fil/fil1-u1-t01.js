/* FIL1-U1-T01 · 1.1 La filosofía: especificidad, áreas y problemas (verificación 120)
   HERO: Pitágoras · Platón · Aristóteles · Zenón · Descartes · Kant · Jaspers
   Fuentes comprobadas (sin inventar): Cicerón, Tusculanas V 3, 8-9 (texto revisado en la trad. de Yonge, Gutenberg 14988);
   Diógenes Laercio I 12 y VII 39-40 (trad. de Yonge, Gutenberg 57342); Platón, Teeteto 155d; Aristóteles, Metafísica I 1 980a21
   y I 2 982b12-13; Descartes, carta-prefacio de Los principios de la filosofía (1647); Kant, Lógica (Jäsche, 1800), Introducción III;
   Jaspers, Einführung in die Philosophie (1950; trad. Gaos 1953); Deleuze y Guattari, ¿Qué es la filosofía? (1991; Anagrama 1993, p. 8);
   León-Portilla (1956) y Maffie, «Aztec Philosophy» (IEP). Programa: edición 2024 (aprendizajes, temática y bibliografía de la unidad 1); la bibliografía del Tema 1 y Hildegarda vienen de la edición anterior del portal del CCH. */
(function () {
  'use strict';
  var T = FIL.svgTexto;
  var C = { met: '#6D28D9', epi: '#1565C0', log: '#0F766E', eti: '#C2410C', est: '#BE185D', pol: '#15803D', ant: '#9A4A00' };

  /* ---------- Figura 1: el árbol de Descartes (2D y 3D acoplados) ---------- */
  var ARBOL = [
    { id: 'met', nombre: 'Raíces · Metafísica', color: '#6D28D9', info: '<p>Las <b>raíces</b> son la metafísica: los primeros principios del conocimiento (en Descartes, la existencia del yo que piensa, la de Dios y la distinción entre alma y cuerpo, que expone en las <i>Meditaciones</i>).</p>' },
    { id: 'fis', nombre: 'Tronco · Física', color: '#8B5A33', info: '<p>El <b>tronco</b> es la física: explica cómo está compuesto el universo y la naturaleza de los cuerpos a partir de esos principios.</p>' },
    { id: 'med', nombre: 'Rama · Medicina', color: '#15803D', info: '<p>Una de las tres ramas principales. Las ramas son «todas las demás ciencias», que Descartes reduce a tres: medicina, mecánica y moral.</p>' },
    { id: 'mec', nombre: 'Rama · Mecánica', color: '#1565C0', info: '<p>La mecánica es la segunda de las tres ramas principales. Como la medicina, crece del tronco: aplica lo que la física enseña sobre los cuerpos.</p>' },
    { id: 'mor', nombre: 'Rama · Moral', color: '#C2410C', info: '<p>La <b>moral</b> es la rama más alta: Descartes la concibe como la última y más perfecta, porque supone el conocimiento de las demás ciencias. Advierte que los frutos no se recogen de las raíces ni del tronco, sino de los extremos de las ramas: la mayor utilidad de la filosofía está en las partes que se aprenden al final.</p>' }
  ];
  /* En celular (api.movil) la figura se redibuja recortada y con letra mayor: 12 px reales como mínimo a 390 px */
  function svgArbol(api) {
    var m = !!(api && api.movil);
    var s = '<svg viewBox="' + (m ? '40 -10 560 490' : '0 0 640 460') + '" role="group" aria-label="Árbol de la filosofía según Descartes: raíces, tronco y tres ramas">' +
      '<defs><linearGradient id="a1cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EEF5FF"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient>' +
      '<linearGradient id="a1tierra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E7D3AE"/><stop offset="1" stop-color="#C9A86F"/></linearGradient></defs>' +
      '<rect x="0" y="-20" width="640" height="320" fill="url(#a1cielo)"/><rect x="0" y="300" width="640" height="' + (m ? 180 : 160) + '" fill="url(#a1tierra)"/>' +
      '<line x1="0" y1="300" x2="640" y2="300" stroke="#A47A48" stroke-width="3"/>';
    s += '<g data-id="met"><g fill="none" stroke="#6D28D9" stroke-linecap="round">' +
      '<path d="M318 300 C 296 334 252 352 196 402" stroke-width="10"/><path d="M318 300 C 312 344 300 380 288 438" stroke-width="9"/>' +
      '<path d="M322 300 C 344 338 384 362 446 402" stroke-width="10"/><path d="M322 300 C 332 346 346 388 356 440" stroke-width="8"/>' +
      '<path d="M250 362 C 236 384 224 404 220 430" stroke-width="5"/><path d="M392 368 C 410 388 420 410 424 436" stroke-width="5"/></g>' +
      (m ? T(320, 470, 'Raíces: Metafísica', { s: 26, c: '#4C1D95' }) : T(520, 432, 'Raíces: Metafísica', { s: 20, c: '#4C1D95' })) + '</g>';
    s += '<g data-id="fis"><path d="M298 302 L306 178 Q320 160 334 178 L342 302 Z" fill="#8B5A33" stroke="#5C3A1E" stroke-width="2"/>' +
      '<path d="M312 290 L316 190" stroke="#A97448" stroke-width="3" opacity=".6"/>' + T(m ? 186 : 196, 262, 'Tronco: Física', { s: m ? 26 : 20, c: '#5C3A1E' }) + '</g>';
    function rama(id, d, cx, cy, col, lx, ly, txt) {
      return '<g data-id="' + id + '"><path d="' + d + '" fill="none" stroke="#7A4E2D" stroke-width="11" stroke-linecap="round"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="54" fill="' + col + '" opacity=".92"/><circle cx="' + (cx - 18) + '" cy="' + (cy - 14) + '" r="22" fill="#FFFFFF" opacity=".16"/>' +
        '<circle cx="' + (cx - 22) + '" cy="' + (cy + 16) + '" r="8" fill="#E8590C"/><circle cx="' + (cx + 14) + '" cy="' + (cy - 22) + '" r="8" fill="#E8590C"/><circle cx="' + (cx + 24) + '" cy="' + (cy + 18) + '" r="8" fill="#E8590C"/>' +
        T(lx, ly, txt, { s: m ? 28 : 21, c: '#0F172A' }) + '</g>';
    }
    s += rama('med', 'M312 192 C 282 168 244 146 196 128', 176, 112, '#3F8F2A', m ? 122 : 112, 34, 'Medicina');
    s += rama('mec', 'M320 180 C 321 146 321 116 320 84', 320, 76, '#4C9A2A', 320, m ? 14 : 20, 'Mecánica');
    s += rama('mor', 'M328 192 C 358 168 396 146 444 128', 464, 112, '#3F8F2A', m ? 526 : 528, 34, 'Moral');
    s += '<text x="590" y="300" text-anchor="end" font-size="' + (m ? 22 : 15) + '" fill="#5C3A1E" dy="-8">suelo</text>';
    return s + '</svg>';
  }
  function escenaArbol(esc, M) {
    esc.agrega(M.cilindro(2.7, 2.7, 0.06, 40, { color: '#D8C29A', alfa: 0.5, pos: [0, -0.03, 0], selec: false }));
    var raices = M.grupo(null, { id: 'met', etiqueta: 'Raíces: Metafísica', etqPos: [1.35, -0.85, 0], etqColor: C.met });
    [0, 1.25, 2.5, 3.7, 5.0].forEach(function (az, i) {
      var a = 0.95 + (i % 2) * 0.25, h = 1.25 - (i % 2) * 0.25, dir = [Math.sin(a), -Math.cos(a), 0];
      raices.agrega(M.grupo([M.cilindro(0.025, 0.12, h, 8, { color: '#7C3AED', pos: [dir[0] * h / 2, dir[1] * h / 2, 0], rot: [0, 0, a] })], { rot: [0, az, 0], pos: [0, 0.05, 0] }));
    });
    esc.agrega(raices);
    esc.agrega(M.cilindro(0.27, 0.19, 2.0, 16, { id: 'fis', color: '#8B5A33', pos: [0, 1.0, 0], etiqueta: 'Tronco: Física', etqPos: [0, -0.2, 0.3], etqColor: '#8B5A33' }));
    [['med', 0, 'Medicina'], ['mec', 2.094, 'Mecánica'], ['mor', 4.189, 'Moral']].forEach(function (r) {
      var b = 0.72, h = 1.25, dir = [Math.sin(b), Math.cos(b), 0], fin = [dir[0] * h, dir[1] * h, 0];
      var g = M.grupo([
        M.cilindro(0.12, 0.05, h, 10, { color: '#7A4E2D', pos: [dir[0] * h / 2, dir[1] * h / 2, 0], rot: [0, 0, -b] }),
        M.esfera(0.55, 8, 12, { color: r[0] === 'mor' ? '#3F8F2A' : r[0] === 'mec' ? '#4C9A2A' : '#3B7F26', pos: [fin[0] + 0.22, fin[1] + 0.18, 0] }),
        M.punto([fin[0] + 0.25, fin[1] - 0.25, 0.42], 0.09, { color: '#E8590C' }),
        M.punto([fin[0] + 0.62, fin[1] + 0.25, -0.2], 0.09, { color: '#E8590C' }),
        M.punto([fin[0] - 0.05, fin[1] + 0.55, 0.3], 0.09, { color: '#E8590C' })
      ], { id: r[0], rot: [0, r[1], 0], pos: [0, 1.85, 0], etiqueta: r[2], etqPos: [fin[0] + 0.25, fin[1] + 0.85, 0] });
      esc.agrega(g);
    });
  }

  /* ---------- Figura 2: imágenes estoicas (huevo y campo) ---------- */
  var ESTOICOS = [
    { id: 'logica', nombre: 'Lógica', color: C.log, info: '<p>En el <b>huevo</b> es la cáscara y en el <b>campo</b> es la cerca: protege y delimita a las otras partes. Para los estoicos la lógica incluía la teoría del razonamiento y la del lenguaje.</p>' },
    { id: 'etica', nombre: 'Ética', color: C.eti, info: '<p>En el huevo es la clara y en el campo son los <b>frutos</b>: lo que la filosofía produce para la vida, porque para los estoicos filosofar era aprender a vivir bien.</p>' },
    { id: 'fisica', nombre: 'Física', color: '#B7791F', info: '<p>En el huevo es la yema y en el campo es la tierra o los árboles. La «física» estoica estudiaba la naturaleza en su conjunto, incluidos los dioses y el alma.</p>' }
  ];
  function svgEstoicos(api) {
    var m = !!(api && api.movil);
    var s = '<svg viewBox="' + (m ? '52 0 562 456' : '0 0 640 400') + '" role="group" aria-label="El huevo y el campo: imágenes estoicas de las tres partes de la filosofía">';
    s += T(170, 34, 'El huevo', { s: m ? 26 : 21, c: '#334155' }) + T(485, 34, 'El campo', { s: m ? 26 : 21, c: '#334155' });
    /* pie de cada imagen: en PC una línea; en celular tres líneas con el color de su parte (lógica, ética, física) */
    function pie(x, p) {
      if (!m) return T(x, 382, p.join(' · '), { s: 17, w: 600, c: '#475569' });
      return ['#0F766E', '#C2410C', '#92400E'].map(function (c, i) { return T(x, 384 + 26 * i, p[i], { s: 22, c: c }); }).join('');
    }
    s += '<g data-id="logica"><path d="M170 60 C 242 60 272 172 272 232 C 272 302 226 346 170 346 C 114 346 68 302 68 232 C 68 172 98 60 170 60 Z" fill="#F6EBD3" stroke="#0F766E" stroke-width="7"/></g>';
    s += '<g data-id="etica"><path d="M170 84 C 228 84 252 178 252 234 C 252 292 214 326 170 326 C 126 326 88 292 88 234 C 88 178 112 84 170 84 Z" fill="#FFFFFF" stroke="#C2410C" stroke-width="3" stroke-dasharray="6 5"/></g>';
    s += '<g data-id="fisica"><circle cx="170" cy="246" r="56" fill="#F2B705" stroke="#B7791F" stroke-width="3"/><circle cx="152" cy="228" r="14" fill="#FFF" opacity=".35"/></g>';
    s += pie(170, ['cáscara', 'clara', 'yema']);
    s += '<g data-id="fisica"><rect x="380" y="150" width="210" height="170" rx="8" fill="#A47A48"/>';
    [[430, 230], [485, 196], [545, 238], [470, 280]].forEach(function (p) { s += '<rect x="' + (p[0] - 4) + '" y="' + (p[1] + 4) + '" width="8" height="22" fill="#6B4423"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="24" fill="#3F8F2A"/>'; });
    s += '</g><g data-id="etica">';
    [[422, 222], [440, 238], [478, 190], [494, 204], [538, 232], [552, 246], [462, 274], [478, 288]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#E8590C" stroke="#fff" stroke-width="1.5"/>'; });
    s += '</g><g data-id="logica"><rect x="372" y="142" width="226" height="186" rx="10" fill="none" stroke="#0F766E" stroke-width="6" stroke-dasharray="14 8"/>';
    for (var x = 372; x <= 598; x += 56.5) s += '<rect x="' + (x - 4) + '" y="134" width="8" height="18" fill="#0F766E"/><rect x="' + (x - 4) + '" y="320" width="8" height="18" fill="#0F766E"/>';
    s += '</g>' + pie(485, ['cerca', 'frutos', 'tierra y árboles']);
    return s + '</svg>';
  }
  function perfilHuevo(a, b) { var pf = []; for (var i = 0; i <= 18; i++) { var t = Math.PI * i / 18, y = -Math.cos(t) * a; pf.push([i === 0 || i === 18 ? 0 : Math.sin(t) * b * (1 - 0.13 * y / a), y]); } return pf; }
  function escenaEstoicos(esc, M) {
    esc.agrega(M.plano(7.2, 3.6, { color: '#EFE7D6', capa: -1, nx: 6, nz: 3, selec: false, pos: [0, 0, 0] }));
    var huevo = M.grupo([
      M.cilindro(0.42, 0.55, 0.36, 24, { color: '#CBD5E1', pos: [0, -1.06, 0], selec: false }),
      M.esfera(0.46, 12, 18, { id: 'fisica', color: '#F2B705', pos: [0, -0.1, 0], etiqueta: 'Física: yema', etqPos: [0, -0.5, 0.4] }),
      M.torno(perfilHuevo(1.05, 0.74), 24, { id: 'etica', color: '#FFFFFF', alfa: 0.5, etiqueta: 'Ética: clara', etqPos: [0.75, 0.35, 0] }),
      M.torno(perfilHuevo(1.25, 0.9), 30, { id: 'logica', color: '#E9D8B4', alfa: 0.33, etiqueta: 'Lógica: cáscara', etqPos: [0, 1.32, 0] })
    ], { pos: [-1.8, 1.25, 0] });
    esc.agrega(huevo);
    var campo = M.grupo(null, { pos: [1.8, 0, 0] });
    campo.agrega(M.caja(2.4, 0.16, 1.8, { id: 'fisica', color: '#9C7346', pos: [0, 0.08, 0] }));
    [[-0.6, -0.3], [0.1, 0.35], [0.65, -0.25], [-0.1, -0.55]].forEach(function (p, i) {
      campo.agrega(M.grupo([
        M.cilindro(0.06, 0.05, 0.45, 8, { color: '#6B4423', pos: [0, 0.38, 0] }),
        M.esfera(0.3, 7, 10, { color: i % 2 ? '#3F8F2A' : '#4C9A2A', pos: [0, 0.82, 0] })
      ], { id: 'fisica', pos: [p[0], 0, p[1]] }));
      campo.agrega(M.punto([p[0] + 0.2, 0.86, p[1] + 0.18], 0.06, { id: 'etica', color: '#E8590C' }));
      campo.agrega(M.punto([p[0] - 0.18, 0.95, p[1] + 0.12], 0.06, { id: 'etica', color: '#E8590C' }));
    });
    var cerca = M.grupo(null, { id: 'logica', etiqueta: 'Lógica: cerca', etqPos: [-1.3, 0.75, 1.0] }), pts = [];
    for (var i = 0; i < 16; i++) {
      var u = i / 16, x, z;
      if (u < 0.25) { x = -1.3 + u * 4 * 2.6; z = 1.0; } else if (u < 0.5) { x = 1.3; z = 1.0 - (u - 0.25) * 4 * 2.0; }
      else if (u < 0.75) { x = 1.3 - (u - 0.5) * 4 * 2.6; z = -1.0; } else { x = -1.3; z = -1.0 + (u - 0.75) * 4 * 2.0; }
      cerca.agrega(M.caja(0.07, 0.5, 0.07, { color: '#0F766E', pos: [x, 0.4, z] })); pts.push([x, 0.52, z]);
    }
    cerca.agrega(M.linea(pts, { color: '#0F766E', ancho: 3, cerrada: true }), M.linea(pts.map(function (p) { return [p[0], 0.32, p[2]]; }), { color: '#0F766E', ancho: 3, cerrada: true }));
    campo.agrega(cerca);
    campo.agrega(M.etiqueta([0.75, 1.35, 0.1], 'Ética: frutos', { id: 'etica', color: C.eti }), M.etiqueta([0, 0.2, 1.15], 'Física: tierra y árboles', { id: 'fisica', color: '#B7791F' }));
    esc.agrega(campo);
  }
  function selEstoicos(id, api) {
    var e = api.esc; if (!e) return;
    var sh = e.objeto('logica'), cl = e.objeto('etica');
    var huevoSh = null, huevoCl = null;
    e.raiz.cada(function (o) { if (o.tipo === 'malla' && o.id === 'logica' && o.verts.length > 100) huevoSh = o; if (o.tipo === 'malla' && o.id === 'etica' && o.verts.length > 100) huevoCl = o; });
    if (huevoSh) e.anima(huevoSh, { alfa: id === 'fisica' ? 0.14 : id === 'etica' ? 0.18 : 0.33 }, 450);
    if (huevoCl) e.anima(huevoCl, { alfa: id === 'fisica' ? 0.22 : 0.5 }, 450);
    return sh && cl;
  }

  /* ---------- Clasificador: ¿a qué área pertenece la pregunta? ---------- */
  var CATS = [
    { id: 'met', nombre: 'Metafísica', color: C.met }, { id: 'epi', nombre: 'Epistemología', color: C.epi }, { id: 'log', nombre: 'Lógica', color: C.log },
    { id: 'eti', nombre: 'Ética', color: C.eti }, { id: 'est', nombre: 'Estética', color: C.est }, { id: 'pol', nombre: 'Filosofía política', color: C.pol }, { id: 'ant', nombre: 'Antropología filosófica', color: C.ant }
  ];

  FIL.pagina({
    area: 'FIL', color: '#9A4A00',
    hero: { pregunta: '¿Qué hace que una pregunta sea filosófica, y para qué sirve hacérsela?', deco: ['φιλοσοφία', '¿?', 'θαυμάζειν', 'λόγος', '∴', 'ἀρχή', 'σοφία', 'ἦθος'] },
    secciones: [
      {
        id: 'filosofar', nav: '1. ¿Qué es filosofar?', apr: 1, titulo: '¿Qué es filosofar? Origen de la palabra y actitud filosófica', color: '#9A4A00',
        bloques: [
          { t: 'p', h: ['La palabra <b>filosofía</b> viene del griego <i>philosophía</i>: <i>philo-</i> (amor, amistad) y <i>sophía</i> (sabiduría). No nombra la posesión de la sabiduría, sino el <b>deseo y la búsqueda</b> de ella.', 'Diógenes Laercio (s. III d. C.), siguiendo a Heráclides Póntico, cuenta que <b>Pitágoras</b> fue el primero en llamarse «filósofo» y no «sabio», porque —decía— solo la divinidad es sabia (<i>Vidas</i> I 12). Cicerón narra la misma escena y añade una comparación con los grandes juegos de Grecia:'] },
          { t: 'cita', par: true, txt: 'A los juegos públicos unos acuden a competir por la gloria de la corona y otros a comprar y vender por la ganancia; pero hay quienes, los mejores, no buscan aplausos ni lucro: van solo a mirar qué se hace y cómo se hace. Así llegamos a esta vida: unos sirven a la gloria, otros al dinero, y unos pocos, sin hacer caso de lo demás, examinan con empeño la naturaleza de las cosas. A estos se les llama amantes de la sabiduría, es decir, filósofos.', autor: 'Cicerón', obra: 'Disputaciones tusculanas', ref: 'V 3, 8-9 (45 a. C.)', nota: 'Paráfrasis cotejada con la traducción de C. D. Yonge (Project Gutenberg). Cicerón atribuye el relato a Heráclides Póntico, discípulo de Platón.' },
          { t: 'h', h: 'Cómo empieza la filosofía: tres experiencias' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '!', tit: 'El asombro', tag: 'Platón · Aristóteles', color: '#9A4A00', h: ['En el <i>Teeteto</i> (155d), Sócrates dice que admirarse (<i>thaumázein</i>) es la experiencia propia del filósofo y el principio de la filosofía.', 'Aristóteles coincide: los seres humanos comenzaron y comienzan a filosofar movidos por la admiración (<i>Metafísica</i> I 2, 982b12-13).'] },
            { ico: '?', tit: 'La duda', tag: 'Descartes, 1641', color: '#1565C0', h: ['En la primera de sus <i>Meditaciones metafísicas</i>, Descartes decide poner en duda todo aquello de lo que pueda dudar —los sentidos, incluso la vigilia— para encontrar algo absolutamente cierto.'] },
            { ico: '∞', tit: 'Las situaciones límite', tag: 'Jaspers, 1950', color: '#6D28D9', h: ['Karl Jaspers añade a los dos anteriores la conmoción ante situaciones que no podemos evitar ni cambiar: la muerte, el sufrimiento, el azar o la culpa. Y señala un cuarto impulso: la voluntad de una comunicación auténtica con los demás.'] }
          ] },
          { t: 'cita', txt: 'Todos los hombres desean por naturaleza saber.', autor: 'Aristóteles', obra: 'Metafísica', ref: 'I 1, 980a21', nota: 'Primera línea del libro I. Aristóteles lo muestra con el aprecio que tenemos por las sensaciones, sobre todo por la vista, aun cuando no nos sirvan para nada práctico.' },
          { t: 'h', h: 'Qué hace distinto al saber filosófico' },
          { t: 'p', h: 'Los manuales de introducción (por ejemplo, la <i>Historia de la filosofía</i> de Copleston, que sugiere el programa, o los de García Morente y Zea, que sugería su edición anterior) coinciden en algunos rasgos. Se resumen aquí con un autor que los ilustra:' },
          { t: 'tarjetas', cols: 3, items: [
            { tit: 'Radical', color: '#6D28D9', h: 'Pregunta por los fundamentos y los primeros principios: Aristóteles llama a ese saber «filosofía primera» (<i>Metafísica</i> I 2).' },
            { tit: 'Crítico', color: '#C2410C', h: 'Examina lo que damos por supuesto. Sócrates sostiene ante sus jueces que una vida sin examen no merece ser vivida (Platón, <i>Apología</i> 38a).' },
            { tit: 'Racional y argumentativo', color: '#0F766E', h: 'No se apoya en la autoridad: da razones y las somete a discusión pública. Por eso la segunda unidad del curso trata la argumentación.' },
            { tit: 'Conceptual', color: '#1565C0', h: 'Trabaja con conceptos: los aclara, los distingue y los crea. Deleuze y Guattari la definen justamente por esa tarea (cita abajo).' },
            { tit: 'De conjunto', color: '#15803D', h: 'Busca una visión de la totalidad: relaciona lo que saben las ciencias, las artes y la vida práctica.' },
            { tit: 'Una actividad, no un recetario', color: '#9A4A00', h: 'Kant advierte que, salvo de manera histórica, no se puede aprender filosofía: solo se puede aprender a filosofar (<i>Crítica de la razón pura</i>, A837/B865).' }
          ] },
          { t: 'cita', txt: 'La filosofía es el arte de formar, de inventar, de fabricar conceptos.', autor: 'Gilles Deleuze y Félix Guattari', obra: '¿Qué es la filosofía?', ref: 'Introducción (1991; trad. esp. Anagrama, 1993, p. 8)' },
          { t: 'intenta', tit: 'Actividad: Inténtalo tú mismo', h: ['Piensa en algo que te haya <b>asombrado</b>, algo que te haga <b>dudar</b> y una <b>situación límite</b> que hayas visto en tu vida o en una película. Escribe una pregunta que nazca de cada experiencia.', 'Revisa si tus preguntas se pueden contestar solo midiendo o consultando un dato. Si no, probablemente sean filosóficas: piden aclarar conceptos, dar razones o valorar.'] }
        ]
      },
      {
        id: 'areas', nav: '2. Áreas', apr: 1, titulo: 'Las áreas de la filosofía y sus preguntas', color: '#6D28D9',
        bloques: [
          { t: 'p', h: ['Desde la Antigüedad se ha intentado ordenar los problemas filosóficos. Diógenes Laercio informa que <b>Zenón de Citio</b>, fundador del estoicismo (hacia 300 a. C.), fue el primero en dividir la filosofía en tres partes: <b>lógica, física y ética</b> (<i>Vidas</i> VII 39). Para explicar cómo se relacionan, los estoicos usaban imágenes: un huevo, un campo cultivado, una ciudad amurallada (VII 40).', 'Elige una parte en el dibujo o en la lista; con el interruptor <b>2D | 3D</b> cambias a un modelo que puedes girar.'] },
          { t: 'fig', cfg: { id: 'estoicos', titulo: 'Las imágenes estoicas: el huevo y el campo (Diógenes Laercio VII 40)', desc: 'Huevo con cáscara, clara y yema, y un campo con cerca, tierra, árboles y frutos; cada parte representa la lógica, la ética o la física.', items: ESTOICOS, svg: svgEstoicos, escena: escenaEstoicos, alSeleccionar: selEstoicos,
            vista: { yaw: 0.35, pitch: 0.42, dist: 9.5, autoGiro: 0.18, objetivo: [0, 0.7, 0], aspecto: 0.56 }, pie: 'Fuente: Diógenes Laercio, <i>Vidas</i> VII 40 (en la traducción de Yonge, la cáscara es la lógica, la clara la ética y la yema la física; en el campo, la cerca es la lógica, los frutos la ética y la tierra o los árboles la física).' } },
          { t: 'p', h: 'Casi dos mil años después, <b>René Descartes</b> usó otra imagen en la carta-prefacio de la edición francesa de <i>Los principios de la filosofía</i> (1647): toda la filosofía es como un árbol.' },
          { t: 'fig', cfg: { id: 'arbol', titulo: 'El árbol de la filosofía de Descartes (1647)', desc: 'Árbol con raíces (metafísica), tronco (física) y tres ramas (medicina, mecánica y moral) con frutos.', items: ARBOL, svg: svgArbol, escena: escenaArbol,
            vista: { yaw: 0.5, pitch: 0.2, dist: 8.8, distMovil: 7.4, autoGiro: 0.2, objetivo: [0, 1.25, 0], aspecto: 0.62, aspectoMovil: 1.05 }, pie: 'Fuente: Descartes, carta-prefacio a <i>Los principios de la filosofía</i> (1647). Las ramas son «todas las demás ciencias», reducidas a tres principales.' } },
          { t: 'p', h: 'En la <i>Lógica</i> publicada en 1800 por su alumno G. B. Jäsche, <b>Kant</b> resume el campo de la filosofía en cuatro preguntas. Gira cada tarjeta para ver qué disciplina responde a cada una:' },
          { t: 'flip', items: [
            { f: '<b>¿Qué puedo saber?</b>', r: 'La responde la <b>metafísica</b> (en Kant, el examen de los alcances y límites de la razón).', color: C.met },
            { f: '<b>¿Qué debo hacer?</b>', r: 'La responde la <b>moral</b> (la ética).', color: C.eti },
            { f: '<b>¿Qué me cabe esperar?</b>', r: 'La responde la <b>religión</b>.', color: C.epi },
            { f: '<b>¿Qué es el hombre?</b>', r: 'La responde la <b>antropología</b>. Kant añade que, en el fondo, todo podría contarse como antropología, porque las tres primeras preguntas se refieren a la última.', color: C.ant }
          ] },
          { t: 'h', h: 'Las áreas que estudiarás en el bachillerato' },
          { t: 'tarjetas', cols: 4, items: [
            { tit: 'Metafísica u ontología', color: C.met, tag: '¿Qué es lo que es?', h: 'Estudia el ser, la realidad, el tiempo, la causa. El nombre viene de los libros de Aristóteles ordenados «después de los de física» (<i>tà metà tà physiká</i>).' },
            { tit: 'Epistemología', color: C.epi, tag: '¿Qué puedo conocer?', h: 'Teoría del conocimiento: qué es saber, cómo se justifica una creencia, qué es la verdad. El <i>Teeteto</i> de Platón pregunta «¿qué es el conocimiento?».' },
            { tit: 'Lógica', color: C.log, tag: '¿Cómo razonar bien?', h: 'Estudia la validez de los razonamientos. Aristóteles la sistematizó en los tratados que después se llamaron <i>Órganon</i>.' },
            { tit: 'Ética', color: C.eti, tag: '¿Qué debo hacer?', h: 'Reflexiona sobre el bien, el deber, la justicia y la vida buena. La estudiarás en Filosofía II.' },
            { tit: 'Estética', color: C.est, tag: '¿Qué es lo bello?', h: 'Piensa la belleza, el arte y la experiencia sensible. A. G. Baumgarten acuñó el nombre (del griego <i>aísthesis</i>, sensación) en el siglo XVIII.' },
            { tit: 'Filosofía política', color: C.pol, tag: '¿Cómo vivir juntos?', h: 'Pregunta por el poder legítimo, la ciudadanía, la justicia y el bien común. Lo verás en el tema 1.6.' },
            { tit: 'Antropología filosófica', color: C.ant, tag: '¿Qué es el ser humano?', h: 'Indaga qué nos constituye: razón, cuerpo, cultura, lenguaje, relaciones. Lo verás en el tema 1.3.' },
            { tit: 'Otras', color: '#475569', tag: 'Filosofías «de»', h: 'Filosofía de la ciencia, del lenguaje, de la mente, de la tecnología, de la educación… examinan los supuestos de cada práctica.' }
          ] }
        ]
      },
      {
        id: 'problemas', nav: '3. Problemas y tradiciones', apr: 1, titulo: 'Problemas filosóficos y diversas tradiciones', color: '#15803D',
        bloques: [
          { t: 'p', h: ['Un <b>problema filosófico</b> no se resuelve solo con un dato o una medición: exige aclarar conceptos, dar razones y valorar. Algunos ejemplos clásicos:'] },
          { t: 'acordeon', items: [
            { tit: '¿Qué es el tiempo? (Agustín de Hipona)', h: 'En las <i>Confesiones</i> (libro XI, 14, 17) Agustín escribe que, si nadie se lo pregunta, sabe lo que es el tiempo; pero si quiere explicárselo a quien se lo pregunta, ya no lo sabe. Lo que usamos todos los días resulta difícil de pensar.' },
            { tit: '¿Algo es bueno porque los dioses lo aman? (Platón)', h: 'En el <i>Eutifrón</i> (10a) Sócrates pregunta si lo piadoso es amado por los dioses porque es piadoso, o si es piadoso porque los dioses lo aman. El dilema sigue vigente: ¿el bien depende de una autoridad o tiene razones propias?' },
            { tit: '¿Cómo puede el alma mover al cuerpo? (Isabel de Bohemia)', h: 'En una carta de mayo de 1643, la princesa Isabel de Bohemia preguntó a Descartes cómo un alma que solo piensa puede mover un cuerpo que es solo extensión. Su objeción inauguró uno de los debates más importantes sobre la relación mente-cuerpo.' },
            { tit: '¿Qué distingue al ser humano de otros seres? (Kant y el programa)', h: 'Es la cuarta pregunta de Kant y el tema 1.3 de este curso: ¿existe una naturaleza humana o somos lo que la historia y la cultura hacen de nosotros?' }
          ] },
          { t: 'h', h: 'Filosofar desde diversas tradiciones y voces' },
          { t: 'p', h: 'El programa pide conocer el quehacer filosófico «desde sus diferentes tradiciones» y con perspectiva de género. La filosofía griega no es la única forma de pensamiento reflexivo ni la hicieron solo hombres:' },
          { t: 'linea', items: [
            { a: 's. VI a. C.', tit: 'Mileto y Pitágoras', color: '#9A4A00', h: 'En las ciudades griegas de Jonia y del sur de Italia surgen las primeras preguntas por el principio (<i>arjé</i>) de todas las cosas. Lo verás en el tema 1.2.' },
            { a: '551-479 a. C.', tit: 'Confucio', color: '#B45309', h: 'En China, sus enseñanzas sobre la virtud, el ritual y el buen gobierno se recogieron en las <i>Analectas</i>.' },
            { a: 'c. 355/370-415', tit: 'Hipatia de Alejandría', color: '#BE185D', h: 'Filósofa neoplatónica, matemática y astrónoma que enseñó en Alejandría.' },
            { a: '1098-1179', tit: 'Hildegarda de Bingen', color: '#7C3AED', h: 'Abadesa, escritora y compositora; la edición anterior del programa sugería su <i>Libro de las obras divinas</i>.' },
            { a: '1402-1472', tit: 'Nezahualcóyotl y los tlamatinime', color: '#15803D', h: 'En el mundo nahua, los <i>tlamatinime</i> («los que saben cosas») reflexionaban en cantos sobre lo verdadero y lo pasajero de la vida. Miguel León-Portilla estudió este pensamiento en <i>La filosofía náhuatl estudiada en sus fuentes</i> (1956).' },
            { a: '1405', tit: 'Cristina de Pizán', color: '#C2410C', h: 'En <i>La ciudad de las damas</i> discute los argumentos de los autores que despreciaban a las mujeres.' },
            { a: '1691', tit: 'Sor Juana Inés de la Cruz', color: '#1565C0', h: 'En la <i>Respuesta a sor Filotea de la Cruz</i> defiende el derecho de las mujeres al estudio y escribe que, si Aristóteles hubiera guisado, mucho más hubiera escrito.' }
          ] },
          { t: 'clasifica', tit: 'Laboratorio: ¿a qué área pertenece cada pregunta?', h: 'Elige el área en cada tarjeta. Al responder verás por qué. Algunas preguntas tocan varias áreas; aquí se pide la principal.', cats: CATS, items: [
            { txt: '¿Qué es el tiempo? ¿Existe el pasado si ya no está?', cat: 'met', por: 'Pregunta por la naturaleza de algo real (el tiempo): es metafísica u ontología.' },
            { txt: '¿Cómo puedo estar seguro de que ahora no estoy soñando?', cat: 'epi', por: 'Pregunta por la certeza del conocimiento: es el problema de la primera meditación de Descartes (epistemología).' },
            { txt: 'Si todos los mamíferos respiran y las ballenas son mamíferos, ¿se sigue necesariamente que las ballenas respiran?', cat: 'log', por: 'Pregunta si una conclusión se sigue de sus premisas: es lógica (sí se sigue; es un argumento válido).' },
            { txt: '¿Es correcto mentir para salvar la vida de alguien?', cat: 'eti', por: 'Pregunta qué se debe hacer: es ética.' },
            { txt: '¿Por qué una puesta de sol nos parece bella? ¿La belleza está en las cosas o en quien las mira?', cat: 'est', por: 'Pregunta por la belleza y la experiencia sensible: es estética.' },
            { txt: '¿Qué hace legítimo a un gobierno: la fuerza, la tradición o el consentimiento de la ciudadanía?', cat: 'pol', por: 'Pregunta por el poder y su legitimidad: es filosofía política.' },
            { txt: '¿Qué distingue al ser humano de los demás animales?', cat: 'ant', por: 'Es la pregunta de Kant «¿qué es el hombre?»: antropología filosófica.' },
            { txt: '¿Puede una teoría científica quedar demostrada de una vez para siempre?', cat: 'epi', por: 'Pregunta por la justificación del conocimiento científico: es epistemología (filosofía de la ciencia).' },
            { txt: '¿Tenemos deberes con las generaciones futuras y con otras especies?', cat: 'eti', por: 'Pregunta por deberes y responsabilidades: es ética (ética ambiental).' },
            { txt: '¿Un objeto de fábrica puede ser una obra de arte si un artista lo expone en un museo?', cat: 'est', por: 'Pregunta qué es el arte: estética (filosofía del arte).' }
          ] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Etimología', q: 'La palabra «filosofía» viene del griego y significa:', ops: ['Ciencia de las primeras causas', 'Amor o amistad a la sabiduría', 'Estudio de la naturaleza', 'Arte de discutir'], ok: 1,
          porOps: ['Esa es una definición de Aristóteles para la «filosofía primera», no el significado de la palabra.', '<i>Philo-</i> = amor, amistad; <i>sophía</i> = sabiduría.', '«Estudio de la naturaleza» sería, más bien, <i>physiología</i>.', 'El arte de discutir es la dialéctica o la erística.'],
          pasos: [['Separa la palabra:', '<i>philo-</i> + <i>sophía</i>.'], ['Traduce cada parte:', 'amor o amistad + sabiduría.'], ['Interpreta:', 'el filósofo no posee la sabiduría; la busca (Pitágoras: solo la divinidad es sabia).']] },
        { t: 'opcion', tema: 'Pitágoras', q: 'Según el relato que Cicerón recoge en las <i>Tusculanas</i> (V 3, 8-9), Pitágoras comparó la vida con los juegos públicos de Grecia. ¿Quiénes son como los filósofos?', ops: ['Los atletas que compiten por la corona', 'Los comerciantes que van a ganar dinero', 'Quienes van solo a mirar qué se hace y cómo se hace', 'Los jueces que deciden quién gana'], ok: 2,
          porOps: ['Ellos buscan la gloria.', 'Ellos buscan la ganancia.', 'Exacto: los mejores no buscan aplausos ni lucro, sino contemplar y entender la naturaleza de las cosas.', 'En el relato no aparecen los jueces.'],
          pasos: [['Recuerda los tres grupos:', 'gloria (atletas), ganancia (comerciantes) y contemplación (espectadores).'], ['Compáralo con la vida:', 'unos sirven a la gloria, otros al dinero y unos pocos examinan la naturaleza de las cosas.'], ['Concluye:', 'los filósofos son los que observan para entender.']] },
        { t: 'relaciona', tema: 'Kant', q: 'Relaciona cada pregunta de Kant (<i>Lógica</i>, 1800) con la disciplina que, según él, la responde.', pares: [['¿Qué puedo saber?', 'Metafísica'], ['¿Qué debo hacer?', 'Moral'], ['¿Qué me cabe esperar?', 'Religión'], ['¿Qué es el hombre?', 'Antropología']],
          pasos: [['Fuente:', 'Kant, <i>Lógica</i> (ed. Jäsche), Introducción, III.'], ['Correspondencias:', 'saber → metafísica; hacer → moral; esperar → religión; el hombre → antropología.'], ['Idea clave:', 'las tres primeras preguntas se refieren a la cuarta.']] },
        { t: 'vf', tema: 'Imágenes de la filosofía', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'En la imagen estoica del huevo, la cáscara representa la lógica.', v: true, por: 'Así lo registra Diógenes Laercio (VII 40).' },
          { txt: 'En el árbol de Descartes, la moral está en las raíces.', v: false, por: 'Las raíces son la metafísica; la moral es una de las tres ramas.' },
          { txt: 'Aristóteles sostiene que los seres humanos comenzaron a filosofar movidos por la admiración.', v: true, por: '<i>Metafísica</i> I 2, 982b12-13.' },
          { txt: 'Para Jaspers, la única fuente de la filosofía es la duda.', v: false, por: 'Jaspers habla del asombro, la duda, las situaciones límite y la voluntad de comunicación.' },
          { txt: 'Kant afirma que, salvo de modo histórico, no se aprende filosofía: se aprende a filosofar.', v: true, por: '<i>Crítica de la razón pura</i>, A837/B865.' }
        ], pasos: [['Compara cada enunciado con su fuente:', 'Diógenes Laercio, Descartes, Aristóteles, Jaspers y Kant.'], ['Cuidado con las palabras absolutas:', '«la única fuente» suele indicar un enunciado falso.']] },
        { t: 'ordena', tema: 'Cronología', q: 'Ordena del más antiguo (1) al más reciente (6).', mostrar: ['Descartes compara la filosofía con un árbol', 'Pitágoras se llama a sí mismo «filósofo»', 'Kant resume la filosofía en cuatro preguntas', 'Cicerón escribe las <i>Tusculanas</i>', 'Zenón de Citio divide la filosofía en lógica, física y ética', 'Jaspers publica su <i>Introducción a la filosofía</i>'], orden: [4, 1, 5, 3, 2, 6],
          pasos: [['Fechas:', 'Pitágoras (s. VI a. C.) → Zenón (c. 300 a. C.) → Cicerón (45 a. C.) → Descartes (1647) → Kant (1800) → Jaspers (1950).']] },
        { t: 'completa', tema: 'Conceptos', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Platón y Aristóteles dicen que la filosofía comienza con la ______ (en griego, <i>thaumázein</i>).', r: ['admiracion', 'asombro', 'la admiracion', 'el asombro'] },
          { l: 'La cuarta pregunta de Kant es: «¿Qué es el ______?»', r: ['hombre', 'ser humano'] },
          { l: 'En el árbol de Descartes, el tronco es la ______.', r: ['fisica', 'la fisica'] }
        ], pasos: [['Asombro:', '<i>Teeteto</i> 155d; <i>Metafísica</i> 982b12.'], ['Kant:', 'saber, hacer, esperar… y ¿qué es el hombre?'], ['Descartes:', 'raíces = metafísica; tronco = física; ramas = medicina, mecánica y moral.']] },
        { t: 'clasifica', tema: 'Áreas', q: 'Clasifica cada problema en su área principal.', cats: CATS.slice(0, 7), items: [
          { txt: '¿El bien depende de lo que mande una autoridad? (dilema del <i>Eutifrón</i>)', cat: 'eti' },
          { txt: '¿Cómo puede el alma mover al cuerpo? (Isabel de Bohemia)', cat: 'met' },
          { txt: '¿Es válido concluir «algunos jóvenes son estudiantes» de «todos los estudiantes son jóvenes»?', cat: 'log' },
          { txt: '¿Cuándo es legítimo desobedecer una ley?', cat: 'pol' }
        ], pasos: [['Pregunta guía:', '¿se pregunta qué es, qué conocemos, si se sigue, qué debemos, qué es bello, cómo convivir o qué es el ser humano?'], ['Isabel de Bohemia:', 'la relación mente-cuerpo es un problema metafísico (y también de filosofía de la mente).'], ['La inferencia:', 'es válida si se entiende que existen estudiantes; se examina con la lógica.']] },
        { t: 'abierta', tema: 'Disertación breve', q: '¿Una pregunta filosófica tiene que tener una respuesta definitiva para valer la pena? Responde en un párrafo con una tesis, dos razones y un ejemplo.', criterios: ['Escribí una tesis clara (sí, no o depende, y por qué).', 'Di al menos dos razones distintas.', 'Usé un ejemplo de este tema (el asombro, la duda, una pregunta de Kant…).', 'Consideré una objeción a mi postura.'],
          por: 'Respuesta modelo: «No. Una pregunta filosófica vale aunque no tenga respuesta definitiva, porque al examinarla aclaramos conceptos y descubrimos supuestos (Sócrates: la vida sin examen no merece vivirse) y porque orienta decisiones: preguntar “¿qué debo hacer?” cambia cómo actúo. Por ejemplo, la pregunta de Agustín sobre el tiempo sigue abierta y aun así nos hace pensar mejor. Alguien objetaría que una pregunta sin respuesta es inútil; pero también las ciencias avanzan con preguntas abiertas».' }
      ]
    },
    glosario: [
      ['Filosofía', 'Del griego <i>philosophía</i>: amor o amistad a la sabiduría. Búsqueda racional y crítica de los fundamentos del conocer, del actuar y de la realidad.', 'Diógenes Laercio I 12'],
      ['Asombro (<i>thaumázein</i>)', 'Admiración ante lo que no comprendemos; para Platón y Aristóteles, principio de la filosofía.', 'Teeteto 155d; Metafísica 982b12'],
      ['Duda metódica', 'Procedimiento de Descartes: poner en duda todo lo dudable para hallar una verdad indudable.', 'Meditaciones metafísicas, I'],
      ['Situación límite', 'En Jaspers, situación que no podemos evitar ni cambiar (muerte, sufrimiento, azar, culpa) y que nos lleva a preguntarnos por nosotros mismos.', 'Jaspers, 1950'],
      ['Metafísica', 'Área que estudia el ser y los primeros principios de la realidad.', ''],
      ['Epistemología', 'Teoría del conocimiento: qué es conocer, cómo se justifica y qué es la verdad.', ''],
      ['Lógica', 'Estudio de los razonamientos correctos (válidos).', ''],
      ['Ética', 'Reflexión filosófica sobre el bien, el deber y la vida buena.', ''],
      ['Estética', 'Reflexión sobre la belleza, el arte y la experiencia sensible.', ''],
      ['Antropología filosófica', 'Reflexión sobre qué es el ser humano.', 'Kant, Lógica, Introducción III'],
      ['Concepto', 'Idea general con la que pensamos algo; la filosofía los aclara, los distingue y los crea.', 'Deleuze y Guattari'],
      ['<i>Tlamatini</i> (pl. <i>tlamatinime</i>)', 'En náhuatl, «el que sabe cosas»: sabio o filósofo del mundo nahua.', 'León-Portilla, 1956; Maffie (IEP)']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (2024). <a href="https://www.cch.unam.mx/sites/default/files/programas2024/Filosofia_I_y_II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio 2024. Área Histórico-Social. Filosofía I-II</i></a>, primera edición, julio de 2024 (aprendizajes y temática; en la bibliografía de la unidad: Bruzzese, M. (1994). <i>Las filósofas. Las mujeres protagonistas en la historia del pensamiento</i>. Cátedra, y Copleston, F. (2011). <i>Historia de la Filosofía</i>, tomo I. Ariel).',
      'Cicerón. <i>Disputaciones tusculanas</i> (45 a. C.), V 3, 8-9. Traducción inglesa de C. D. Yonge en <a href="https://www.gutenberg.org/ebooks/14988" target="_blank" rel="noopener">Project Gutenberg</a>; en español: Gredos.',
      'Diógenes Laercio. <i>Vidas y opiniones de los filósofos ilustres</i>, I 12 y VII 39-40. Traducción inglesa de C. D. Yonge en <a href="https://www.gutenberg.org/ebooks/57342" target="_blank" rel="noopener">Project Gutenberg</a>; en español: trad. de Carlos García Gual, Alianza.',
      'Platón. <i>Teeteto</i> 155d; <i>Eutifrón</i> 10a; <i>Apología</i> 38a. En <i>Diálogos</i>, Gredos.',
      'Aristóteles. <i>Metafísica</i>, I 1, 980a21 y I 2, 982b12-13. Gredos.',
      'Agustín de Hipona. <i>Confesiones</i>, XI 14, 17.',
      'Descartes, R. <i>Meditaciones metafísicas</i> (1641), Primera meditación; y carta-prefacio a <i>Los principios de la filosofía</i> (1647).',
      'Kant, I. <i>Crítica de la razón pura</i> (1781/1787), A837/B865; <i>Lógica</i> (ed. G. B. Jäsche, 1800), Introducción, III.',
      'Jaspers, K. (1953). <i>La filosofía desde el punto de vista de la existencia</i> (trad. José Gaos). FCE. Original: <i>Einführung in die Philosophie</i> (1950).',
      'Deleuze, G. y Guattari, F. (1993). <i>¿Qué es la filosofía?</i> Anagrama (original de 1991).',
      'León-Portilla, M. (1956). <i>La filosofía náhuatl estudiada en sus fuentes</i>. UNAM.',
      'Maffie, J. <a href="https://iep.utm.edu/aztec-philosophy/" target="_blank" rel="noopener">«Aztec Philosophy»</a>. <i>Internet Encyclopedia of Philosophy</i>.',
      'Stanford Encyclopedia of Philosophy: <a href="https://plato.stanford.edu/entries/pythagoras/" target="_blank" rel="noopener">«Pythagoras»</a>, <a href="https://plato.stanford.edu/entries/stoicism/" target="_blank" rel="noopener">«Stoicism»</a>, <a href="https://plato.stanford.edu/entries/descartes/" target="_blank" rel="noopener">«René Descartes»</a>, <a href="https://plato.stanford.edu/entries/kant/" target="_blank" rel="noopener">«Immanuel Kant»</a>, <a href="https://plato.stanford.edu/entries/jaspers/" target="_blank" rel="noopener">«Karl Jaspers»</a>, <a href="https://plato.stanford.edu/entries/elisabeth-bohemia/" target="_blank" rel="noopener">«Elisabeth of Bohemia»</a>.',
      'Sor Juana Inés de la Cruz. <i>Respuesta a sor Filotea de la Cruz</i> (1691). Cristina de Pizán. <i>La ciudad de las damas</i> (1405).',
      'Edición anterior del programa, también en el portal del CCH: <a href="https://www.cch.unam.mx/sites/default/files/Filosof%C3%ADa%20I-II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio. Área Histórico-Social. Filosofía I–II</i></a> (en su portada: «Primera edición: 2018»): bibliografía del tema 1 (Bruzzese, M. y Martino, G. (2000). <i>Las filósofas</i>. Cátedra · Copleston, F. (2004). <i>Historia de la Filosofía</i>, vol. 1. Ariel · García Morente, M. (1967). <i>Lecciones preliminares de filosofía</i>. Espasa Calpe · Zea, L. (1988). <i>Introducción a la filosofía</i>. UNAM) y, en la complementaria, Hildegarda de Bingen, <i>Libro de las obras divinas</i>.'
    ]
  });
})();
