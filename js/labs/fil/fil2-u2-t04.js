/* FIL2-U2-T04 · 2.4 Experiencia estética y juicio estético (verificación 123)
   HERO: Shaftesbury · Hume · Kant · Bullough · Stolnitz · Dickie
   Fuentes comprobadas (sin inventar), leídas el 2026-12-30: programa 2024 de Filosofía II (unidad 2: aprendizajes y
   temática «Experiencia estética y juicio estético»; la unidad solo trae estrategia para «Categorías estéticas»);
   J. Shelley, «The Concept of the Aesthetic», Stanford Encyclopedia of Philosophy (desinterés en Shaftesbury, Hutcheson
   y Hume; Kant; Bullough; Stolnitz, 1960; Dickie, 1964); Kant, Crítica del juicio, §2, §5, §7, §8, §17, §20 y las
   definiciones de lo bello de los cuatro momentos (versión inglesa de eBooks@Adelaide); D. Hume, «Of the Standard of
   Taste», párrafos 7, 15 y 23 (Hume Texts Online, davidhume.org); E. Bullough, «"Psychical Distance" as a Factor in Art
   and an Aesthetic Principle», British Journal of Psychology 5 (1912), según la Wikipedia en inglés «Edward Bullough» y
   P. Guyer, «Bullough, Edward», Encyclopedia of Philosophy (2005) en Encyclopedia.com.
   Las traducciones al español de versiones en otras lenguas son de esta página. No se repite lo de 2.2 (lo bello según
   el §9 y lo sublime) ni de 2.3 (concepciones del arte). Conserva saltos de línea LF. */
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
     Figura: la distancia psíquica (Bullough, 1912). Un espectador frente al escenario donde se representa Otelo.
     Un deslizador acerca o aleja al espectador: muy cerca, la distancia desaparece (el marido celoso que ve Otelo
     «hará cualquier cosa menos apreciar la obra»); en medio, lo que Bullough pide: «la máxima disminución de la
     distancia sin que desaparezca»; muy lejos, la experiencia sufre por exceso de distancia (Guyer: underdistancing
     y overdistancing). Los límites 25 y 75 de la escala son de esta página, solo para dibujar las tres zonas.
     ====================================================================== */
  var ZONAS = [
    { id: 'cerca', nombre: 'Muy cerca', k: '#9F1239', tx: '#881337', pa: '#FFE4E6', de: 0, a: 25, c: 10,
      corto: 'La distancia desaparece: vive la obra como su propia vida.',
      info: '<p><b>Falta de distancia.</b> Bullough imagina a un marido celoso que ve <i>Otelo</i>: «hará cualquier cosa menos apreciar la obra». Siente los celos como suyos y la obra deja de ser obra.</p>' },
    { id: 'justa', nombre: 'Distancia justa', k: '#047857', tx: '#065F46', pa: '#D1FAE5', de: 25, a: 75, c: 40,
      corto: 'La máxima cercanía sin que la distancia desaparezca.',
      info: '<p><b>Lo que Bullough pide.</b> En el arte conviene «la máxima disminución de la distancia sin que desaparezca»: la obra nos toca de cerca, pero la miramos fuera de nuestros asuntos prácticos. Él lo llama la antinomia de la distancia.</p>' },
    { id: 'lejos', nombre: 'Muy lejos', k: '#475569', tx: '#334155', pa: '#E2E8F0', de: 75, a: 100, c: 88,
      corto: 'Exceso de distancia: la obra ya no le toca.',
      info: '<p><b>Exceso de distancia.</b> Según Paul Guyer, para Bullough la experiencia de un objeto puede sufrir por falta o por exceso de distancia. Muy lejos, la obra se mira como algo ajeno que no nos afecta.</p>' }
  ];
  var LAB = { d: 40 };
  function zonaDe(v) { return v < 25 ? ZONAS[0] : v <= 75 ? ZONAS[1] : ZONAS[2]; }
  /* yE: centro del escenario; yP: hombros del espectador; yB: franja de zonas; xA..xB: escala; xS, wS: escenario */
  function geoD(m) {
    return m ? { W: 400, fs: 15, yE: 100, hS: 90, yP: 286, yB: 336, xA: 20, xB: 380, xS: 296, wS: 84 }
      : { W: 720, fs: 16, yE: 130, hS: 110, yP: 170, yB: 270, xA: 60, xB: 540, xS: 570, wS: 110 };
  }
  function svgDist(api) {
    var m = !!(api && api.movil), G = geoD(m), W = G.W, Z = zonaDe(LAB.d), s = '';
    s += T(W / 2, 30, 'La distancia psíquica frente a Otelo', { s: 18, c: '#334155' });
    s += T(W / 2, 54, 'Distancia: ' + LAB.d + ' de 100 · ' + Z.nombre, { s: G.fs, w: 700, c: Z.tx });
    /* escenario a la derecha */
    var xS = G.xS, wS = G.wS, yS = G.yE - 30;
    s += '<rect x="' + xS + '" y="' + yS + '" width="' + wS + '" height="' + G.hS + '" rx="8" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/>';
    s += '<path d="M' + xS + ' ' + yS + ' q' + (wS / 4) + ' 30 0 60 M' + (xS + wS) + ' ' + yS + ' q' + (-wS / 4) + ' 30 0 60" fill="#FCA5A5" stroke="#9F1239" stroke-width="1.5"/>';
    s += T(xS + wS / 2, G.yE + 30, 'Otelo', { s: G.fs, w: 800, c: '#78350F' });
    s += T(xS + wS / 2, yS + G.hS + 20, 'Escenario', { s: 14, w: 600, c: '#475569' });
    /* escala de tres zonas */
    var xA = G.xA, xB = G.xB, yB = G.yB, L = xB - xA;
    ZONAS.forEach(function (z) {
      var a = xA + L * (1 - z.a / 100), b = xA + L * (1 - z.de / 100);
      s += '<g data-id="' + z.id + '"><rect x="' + a.toFixed(1) + '" y="' + yB + '" width="' + (b - a).toFixed(1) + '" height="30" fill="' + z.pa + '" stroke="' + z.k + '" stroke-width="' + (z === Z ? 3 : 1.5) + '"/>';
      s += T((a + b) / 2, yB + 21, m ? z.nombre.replace('Distancia justa', 'Justa') : z.nombre, { s: 14, w: 700, c: z.tx }) + '</g>';
    });
    s += T(xA, yB + 50, 'más lejos', { s: 13, w: 600, c: '#475569', a: 'start' });
    s += T(xB, yB + 50, 'más cerca', { s: 13, w: 600, c: '#475569', a: 'end' });
    /* espectador */
    var xP = Math.max(xA + 20, Math.min(xB - 20, xA + L * (1 - LAB.d / 100))), yP = G.yP;
    s += '<line x1="' + xP.toFixed(1) + '" y1="' + (yP + 10) + '" x2="' + xP.toFixed(1) + '" y2="' + yB + '" stroke="' + Z.k + '" stroke-width="2" stroke-dasharray="5 4"/>';
    s += '<circle cx="' + xP.toFixed(1) + '" cy="' + (yP - 58) + '" r="14" fill="' + Z.pa + '" stroke="' + Z.k + '" stroke-width="2.5"/>';
    s += '<path d="M' + (xP - 18).toFixed(1) + ' ' + (yP + 10) + ' q0 -44 18 -44 q18 0 18 44 Z" fill="' + Z.pa + '" stroke="' + Z.k + '" stroke-width="2.5"/>';
    var xF = xP + 16 > xS ? xS + 6 : xS - 4, yF = xP + 16 > xS ? yS + G.hS : G.yE + 20;
    s += '<line x1="' + (xP + 12).toFixed(1) + '" y1="' + (yP - 64) + '" x2="' + xF + '" y2="' + yF + '" stroke="' + Z.k + '" stroke-width="2" stroke-dasharray="' + (Z.id === 'lejos' ? '2 8' : Z.id === 'cerca' ? '0' : '8 5') + '"/>';
    /* lectura */
    var yV = yB + 76, ls = parte(Z.corto, m ? 40 : 70), hV = 30 + ls.length * 22;
    s += '<rect x="20" y="' + yV + '" width="' + (W - 40) + '" height="' + hV + '" rx="10" fill="#FFFFFF" stroke="' + Z.k + '" stroke-width="2.5"/>';
    ls.forEach(function (l, j) { s += T(W / 2, yV + 28 + j * 22, l, { s: G.fs, w: 700, c: Z.tx }); });
    var H = yV + hV + 14;
    var al = 'Espectador frente al escenario de Otelo, a una distancia de ' + LAB.d + ' de 100: ' + Z.nombre + '. ' + Z.corto;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: un escenario con telón y un espectador (cuerpo y cabeza) que se acerca o se aleja sobre una franja de tres colores */
  function escenaDist(esc, M, api) {
    var RGB = M.color.rgb, d = {};
    esc.agrega(M.caja(10, 0.04, 4.4, { color: '#F8FAFC', arista: '#CBD5E1', pos: [0, -0.02, 0], selec: false, capa: -2 }));
    esc.agrega(M.caja(1.8, 0.5, 2.6, { color: '#FEF3C7', arista: '#B45309', pos: [3.9, 0.25, 0], selec: false }));
    esc.agrega(M.caja(0.12, 2.2, 2.6, { color: '#FCA5A5', arista: '#9F1239', pos: [4.7, 1.6, 0], selec: false }));
    esc.agrega(M.etiqueta([3.9, 1.3, 0], 'Otelo', { selec: false, etqColor: RGB('#B45309'), etqTexto: '#78350F' }));
    var X0 = -4.6, X1 = 2.6, Lx = X1 - X0;
    ZONAS.forEach(function (z) {
      var a = X0 + Lx * (1 - z.a / 100), b = X0 + Lx * (1 - z.de / 100);
      esc.agrega(M.caja(b - a, 0.05, 0.9, { id: z.id, color: z.pa, arista: z.k, pos: [(a + b) / 2, 0.03, 1.6] }));
    });
    d.cuerpo = M.cilindro(0.28, 0.36, 1.0, 18, { color: '#E2E8F0', arista: '#334155', pos: [0, 0.5, 0], selec: false });
    d.cabeza = M.esfera(0.26, 12, 16, { color: '#E2E8F0', arista: '#334155', pos: [0, 1.3, 0], selec: false });
    d.etq = M.etiqueta([0, 2.0, 0], '', { selec: false, etqColor: RGB('#94A3B8'), etqTexto: '#334155' });
    esc.agrega(d.cuerpo); esc.agrega(d.cabeza); esc.agrega(d.etq);
    function xDe(v) { return X0 + Lx * (1 - v / 100); }
    d.pon = function (anima) {
      var Z = zonaDe(LAB.d), x = xDe(LAB.d);
      [d.cuerpo, d.cabeza].forEach(function (o) { o.color = RGB(Z.pa); o.arista = RGB(Z.k); });
      d.etq.texto = Z.nombre; d.etq.etqColor = RGB(Z.k); d.etq.etqTexto = Z.tx;
      if (anima && !RMQ && esc.anima) { esc.anima(d.cuerpo, { pos: [x, 0.5, 0] }, 350); esc.anima(d.cabeza, { pos: [x, 1.3, 0] }, 350); d.etq.pos = [x, 2.0, 0]; }
      else { d.cuerpo.pos = [x, 0.5, 0]; d.cabeza.pos = [x, 1.3, 0]; d.etq.pos = [x, 2.0, 0]; }
    };
    d.pon(false);
    esc.datos = d;
  }
  function fijaD(anima) {
    var api = FIL.figs.distancia; if (!api) return;
    if (api.redibuja2d) api.redibuja2d();
    if (api.esc && api.esc.datos) { api.esc.datos.pon(anima); api.esc.pide(); }
  }
  function selD(id, api, origen) {
    if (origen === 'lab') return;
    var z = ZONAS.filter(function (q) { return q.id === id; })[0];
    if (z) { LAB.d = z.c; var r = document.getElementById('dist-r'); if (r) { r.value = z.c; r.dispatchEvent(new Event('input')); } }
  }
  function modoD(m, api) { if (m === '3d' && api.esc && api.esc.datos) api.esc.datos.pon(false); }
  function labDist(el) {
    el.innerHTML = '<div class="fil-pi"><label for="dist-r"><b>Distancia del espectador al escenario:</b> <output id="dist-o">' + LAB.d + '</output> de 100 (0 = encima del escenario)</label>' +
      '<input type="range" id="dist-r" min="0" max="100" step="1" value="' + LAB.d + '" class="form-range" aria-describedby="dist-fb">' +
      '<div class="fil-pi__fb" id="dist-fb" aria-live="polite"></div></div>';
    var r = el.querySelector('#dist-r'), o = el.querySelector('#dist-o'), fb = el.querySelector('#dist-fb'), ult = null;
    function pinta() {
      LAB.d = +r.value; o.textContent = LAB.d;
      var Z = zonaDe(LAB.d);
      fb.innerHTML = '<b style="color:' + Z.k + '">' + Z.nombre + '.</b> ' + Z.info.replace(/<\/?p>/g, '');
      fijaD(true);
      if (Z.id !== ult && FIL.figs.distancia) { ult = Z.id; FIL.figs.distancia.selecciona(Z.id, 'lab'); }
    }
    r.addEventListener('input', pinta);
    FIL.labs = FIL.labs || {};
    FIL.labs.distancia = { estado: LAB, zonas: ZONAS, pon: function (v) { r.value = v; pinta(); } };
    pinta();
  }

  var GUSTO = [
    { id: 'agr', nombre: 'Lo agradable', color: '#C2410C' },
    { id: 'bel', nombre: 'Lo bello', color: '#A16207' },
    { id: 'bue', nombre: 'Lo bueno', color: '#1D4ED8' }
  ];

  FIL.pagina({
    area: 'FIL', color: '#BE185D',
    hero: { pregunta: '¿Por qué decimos «es bello» como si todos tuvieran que estar de acuerdo?', deco: ['αἴσθησις', '✦', 'gusto', '◇', '¿?', '∴', 'Otelo', '☼'] },
    secciones: [
      {
        id: 'experiencia', nav: '1. Experiencia', apr: 1, titulo: '¿Qué es una experiencia estética?', color: '#BE185D',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: recuerda una experiencia', h: ['Piensa en la última vez que algo te detuvo a mirarlo o a escucharlo: un atardecer, una canción, un mural, una escena de una película. Escribe en tu cuaderno qué era, qué sentiste y si en ese momento te importaba para qué servía.', 'Después escribe una frase con «es bello» o «es feo» sobre eso. ¿Crees que otra persona tendría que estar de acuerdo contigo?'] },
          { t: 'p', h: 'La temática 2.4 del programa es «Experiencia estética y juicio estético». La experiencia es lo que nos pasa ante algo; el juicio es lo que decimos de ello. Los dos se relacionan con los aprendizajes de la unidad:' },
          { t: 'cita', txt: '1. Valora sensiblemente lo natural, lo artístico y lo cultural, mediante el conocimiento de conceptos y problemas de la estética. 2. Elabora juicios estéticos a partir de la fundamentación de una postura crítica frente al ámbito sociocultural y artístico.', autor: 'Programa de Filosofía II (2024)', obra: 'Unidad 2. Introducción a la Estética', ref: 'aprendizajes' },
          { t: 'h', h: 'Una mirada sin interés' },
          { t: 'p', h: 'Según la <i>Stanford Encyclopedia of Philosophy</i> (SEP), en el siglo XVIII Shaftesbury, Hutcheson y Hume sostuvieron que el placer ante la virtud es <b>desinteresado</b>, es decir, que no es egoísta. Kant reinterpretó esa idea para separar lo estético de lo moral: el juicio de gusto es «meramente contemplativo».' },
          { t: 'p', h: 'En el siglo XX la idea tomó otra forma: una <b>actitud estética</b>. Para Jerome Stolnitz (1960), atender de manera desinteresada es atender «sin otro propósito que el de atender», y aceptar el objeto «en sus propios términos». George Dickie le respondió en 1964 con «El mito de la actitud estética»: según la SEP, muchos lo consideran el golpe decisivo contra esa teoría.' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '👁', tit: 'Contemplar', tag: 'Kant', color: '#A16207', h: 'Mirar algo sin querer usarlo, comprarlo ni comérselo: el juicio de gusto es contemplativo.' },
            { ico: '🎭', tit: 'Tomar distancia', tag: 'Bullough, 1912', color: '#047857', h: 'Poner lo que vemos fuera de nuestros asuntos prácticos, sin que deje de tocarnos (sección 2).' },
            { ico: '⚖', tit: 'Juzgar', tag: 'Kant y Hume', color: '#1D4ED8', h: 'Decir «es bello» con razones, y preguntar por qué esperamos que los demás estén de acuerdo (secciones 3 y 4).' }
          ] }
        ]
      },
      {
        id: 'distancia', nav: '2. Distancia', apr: 1, titulo: 'La distancia psíquica de Bullough', color: '#047857',
        bloques: [
          { t: 'p', h: 'En 1912, el psicólogo Edward Bullough (1880-1934) publicó en el <i>British Journal of Psychology</i> «La "distancia psíquica" como factor del arte y como principio estético». Según la SEP, prefería hablar de distancia psíquica y no de desinterés.' },
          { t: 'cita', txt: 'Lo que, en ciertas situaciones, parece estar entre nuestro propio yo y sus afecciones.', autor: 'Edward Bullough', obra: '«Psychical Distance» as a Factor in Art and an Aesthetic Principle', ref: '1912, citado en la Wikipedia en inglés', nota: 'Traducción de esta página. «Afecciones» en el sentido más amplio: todo lo que afecta a nuestro ser. Así define la distancia psíquica.' },
          { t: 'p', h: 'La SEP resume cómo se logra: se aprecia algo poniéndolo «fuera de engranaje con nuestro yo práctico», como una máquina que se desconecta. El ejemplo más conocido es el de un marido celoso que va a ver <i>Otelo</i>, la tragedia de Shakespeare sobre los celos: «hará cualquier cosa menos apreciar la obra».' },
          { t: 'cita', txt: 'La máxima disminución de la distancia sin que desaparezca.', autor: 'Edward Bullough', obra: '«Psychical Distance»', ref: '1912, citado en la Wikipedia en inglés', nota: 'Traducción de esta página. Es lo que Bullough considera deseable en el arte; lo llama la antinomia de la distancia.' },
          { t: 'nota', k: 'dato', h: '<b>Dos maneras de fallar.</b> Según Paul Guyer (<i>Encyclopedia of Philosophy</i>, 2005), para Bullough la experiencia de un objeto puede sufrir por <b>falta de distancia</b> o por <b>exceso de distancia</b>. La figura de la sección 5 te deja mover al espectador entre los dos extremos.' }
        ]
      },
      {
        id: 'juicio', nav: '3. Juicio de gusto', apr: 2, titulo: 'Kant: los cuatro momentos del juicio de gusto', color: '#A16207',
        bloques: [
          { t: 'p', h: 'La primera parte de la <i>Crítica del juicio</i> (1790) analiza qué decimos cuando decimos «esto es bello». Kant lo hace en cuatro «momentos» y cierra cada uno con una definición de lo bello. En la 2.2 viste la del segundo; aquí van las cuatro juntas.' },
          { t: 'tabla', cab: ['Momento', 'Qué pregunta', 'Definición de lo bello'], filas: [
            ['1. Cualidad (§1-§5)', '¿Me interesa que la cosa exista?', 'El gusto juzga por una satisfacción «sin ningún interés»; el objeto de esa satisfacción se llama bello.'],
            ['2. Cantidad (§6-§9)', '¿Vale para todos?', 'Lo que agrada universalmente, sin concepto (ya citado en la 2.2).'],
            ['3. Relación (§10-§17)', '¿Para qué sirve?', 'La forma de la finalidad de un objeto, en cuanto se percibe sin la representación de un fin.'],
            ['4. Modalidad (§18-§22)', '¿Es necesario?', 'Lo que, sin concepto, se conoce como objeto de una satisfacción necesaria.']
          ], pie: 'Kant, <i>Crítica del juicio</i>; traducción de esta página a partir de la versión inglesa de eBooks@Adelaide.' },
          { t: 'cita', txt: 'La satisfacción que determina el juicio de gusto es independiente de todo interés.', autor: 'Immanuel Kant', obra: 'Crítica del juicio', ref: '§2', nota: 'Traducción de esta página.' },
          { t: 'p', h: 'Kant da un ejemplo: si alguien me pregunta si un palacio me parece bello, puedo contestar que no me gustan las cosas hechas solo para que la gente se quede boquiabierta, o hacer como «aquel jefe iroqués que dijo que nada en París le gustaba más que los figones». «Todo esto puede admitirse y aprobarse; solo que no es lo que ahora está en cuestión»: esas respuestas dicen si me interesa el palacio, no si es bello.' },
          { t: 'h', h: 'Lo agradable, lo bello y lo bueno' },
          { t: 'cita', txt: 'Lo agradable es lo que deleita a un hombre; lo bello, lo que simplemente le place; lo bueno, lo que se estima.', autor: 'Immanuel Kant', obra: 'Crítica del juicio', ref: '§5, «Comparación de los tres tipos de satisfacción específicamente distintos»', nota: 'Traducción de esta página.' },
          { t: 'p', h: 'De las tres, la satisfacción del gusto en lo bello es «la única desinteresada y libre». Lo agradable, en cambio, es personal: quien dice que el vino de Canarias es agradable debe corregirse y decir «es agradable <b>para mí</b>» (§7). Para lo agradable vale el dicho «cada quien tiene su propio gusto (el de los sentidos)».' },
          { t: 'p', h: 'Con lo bello no pasa eso: al juzgar, hablamos con una «voz universal», aunque esa voz, aclara Kant en el §8, «es solo una idea». Y en el §20 explica por qué esperamos el acuerdo de los demás: el juicio de gusto «depende de que presupongamos la existencia de un sentido común».' },
          { t: 'nota', k: 'tip', h: '<b>Finalidad sin fin.</b> En una nota del tercer momento, Kant pone el ejemplo de una flor, como el tulipán: se ve como si estuviera hecha con un propósito, pero la juzgamos bella sin pensar en para qué sirve.' }
        ]
      },
      {
        id: 'hume', nav: '4. Hume', apr: 2, titulo: 'Hume: la norma del gusto', color: '#1D4ED8',
        bloques: [
          { t: 'p', h: 'Antes que Kant, en 1757, David Hume publicó «De la norma del gusto». Parte de una idea muy común: la belleza «no es una cualidad de las cosas mismas», y por eso el proverbio dice que es inútil discutir sobre gustos (párr. 7). Pero entonces, ¿todos los juicios valen lo mismo?' },
          { t: 'h', h: 'La llave y la correa de cuero' },
          { t: 'p', h: 'Hume toma una historia del <i>Quijote</i>. Dos parientes de Sancho prueban un vino. Uno dice que sería bueno «si no fuera por un ligero sabor a cuero»; el otro, que también, «salvo por un sabor a hierro». Todos se ríen de ellos. Pero al vaciar el tonel, «se encontró en el fondo una vieja llave con una correa de cuero atada» (párr. 15). Los dos tenían razón: tenían un gusto <b>delicado</b>.' },
          { t: 'cita', txt: 'Buen juicio, unido a un sentimiento delicado, mejorado por la práctica, perfeccionado por la comparación y libre de todo prejuicio […]; y el veredicto conjunto de estos, dondequiera que se encuentren, es la verdadera norma del gusto y de la belleza.', autor: 'David Hume', obra: 'Of the Standard of Taste', ref: 'párr. 23 (1757)', nota: 'Traducción de esta página a partir del texto de Hume Texts Online.' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '🧠', tit: 'Buen juicio', tag: 'Hume', color: '#1D4ED8', h: 'Entender lo que la obra se propone y razonar sobre ella.' },
            { ico: '🍷', tit: 'Delicadeza', tag: 'Hume', color: '#9F1239', h: 'Notar lo pequeño, como el cuero y el hierro en el vino.' },
            { ico: '🔁', tit: 'Práctica', tag: 'Hume', color: '#047857', h: 'Mirar, escuchar o leer muchas veces el mismo tipo de obra.' },
            { ico: '⚖', tit: 'Comparación', tag: 'Hume', color: '#A16207', h: 'Conocer muchas obras para saber cuál vale más.' },
            { ico: '🚫', tit: 'Sin prejuicio', tag: 'Hume', color: '#475569', h: 'Juzgar la obra y no a su autor, su época o a quien la recomienda.' }
          ] },
          { t: 'nota', k: 'ojo', h: '<b>Dos respuestas distintas.</b> Kant busca el acuerdo en algo que todos compartimos, el sentido común. Hume lo busca en ciertas personas: los críticos que reúnen las cinco cualidades.' }
        ]
      },
      {
        id: 'figura', nav: '5. Figura y laboratorio', apr: 1, titulo: 'La distancia, en una figura que puedes mover', color: '#047857',
        bloques: [
          { t: 'p', h: 'Mueve al espectador con el deslizador del laboratorio o elige una zona en la lista: la figura muestra qué pasa con la experiencia según la distancia. Con el interruptor <b>2D | 3D</b> cambias a un modelo que puedes girar. Las tres zonas y sus límites (25 y 75) son una ayuda de esta página para ver la idea de Bullough, no medidas suyas.' },
          { t: 'fig', cfg: { id: 'distancia', titulo: 'La distancia psíquica', desc: 'Un espectador frente al escenario de Otelo. Muy cerca, la distancia desaparece; en medio, la distancia justa; muy lejos, la obra ya no le toca.',
            items: ZONAS.map(function (z) { return { id: z.id, nombre: z.nombre, color: z.k, info: z.info }; }),
            svg: svgDist, escena: escenaDist, alSeleccionar: selD, alCambiarModo: modoD, inicial: 'justa',
            ayuda: 'Elige una zona o mueve el deslizador del laboratorio.',
            vista: { yaw: 0.25, pitch: 0.5, dist: 10.2, objetivo: [0, 0.8, 0.4], distMovil: 11.8, pitchMovil: 0.55, objetivoMovil: [0, 0.8, 0.4], autoGiro: 0, aspecto: 0.5, aspectoTableta: 0.6, aspectoMovil: 0.9 },
            pie: 'Ejemplo de Otelo y antinomia de la distancia: Bullough (1912), según la Wikipedia en inglés. Falta y exceso de distancia: Guyer (2005).' } },
          { t: 'lab', tit: 'Laboratorio: acerca y aleja al espectador', h: 'Mueve el deslizador. La figura y el texto cambian en cada zona.', init: labDist },
          { t: 'clasifica', tit: 'Laboratorio: ¿agradable, bello o bueno?', h: 'Kant distingue tres tipos de satisfacción (§5). Clasifica cada frase; las de los ejemplos de Kant dicen su parágrafo.', cats: GUSTO, items: [
            { txt: '«El vino de Canarias es agradable… para mí».', cat: 'agr', por: 'Es el ejemplo del §7: lo agradable vale para quien lo siente.' },
            { txt: '«Este tulipán es bello», sin pensar para qué sirve.', cat: 'bel', por: 'Kant usa el tulipán en una nota del tercer momento: belleza sin la representación de un fin.' },
            { txt: '«Nada en París me gusta más que los figones».', cat: 'agr', por: 'Es la respuesta del jefe iroqués del §2: habla de su interés y su placer, no de la belleza.' },
            { txt: '«Ayudar a quien lo necesita es digno de estima».', cat: 'bue', por: 'Lo bueno es lo que se estima (§5).' },
            { txt: '«Esta flor es bella, y espero que tú también lo veas».', cat: 'bel', por: 'El juicio de gusto habla con una voz universal y presupone un sentido común (§8 y §20).' },
            { txt: '«Me gusta esta pizza porque tengo hambre».', cat: 'agr', por: 'Hay interés: el placer depende de un deseo.' }
          ] }
        ]
      },
      {
        id: 'juzgar', nav: '6. Tu juicio', apr: 2, titulo: 'Elabora un juicio estético con razones', color: '#7C3AED',
        bloques: [
          { t: 'p', h: 'El segundo aprendizaje pide elaborar juicios estéticos con una postura crítica. Kant y Hume dan herramientas: separar lo que te agrada de lo que juzgas bello, tomar la distancia justa y revisar tu juicio con las cualidades del buen crítico.' },
          { t: 'acordeon', items: [
            { tit: '1. Describe la experiencia', h: 'Qué obra es, dónde la viste o escuchaste y qué te pasó. ¿Estabas demasiado cerca (te tocaba como asunto propio) o demasiado lejos (te era indiferente)?' },
            { tit: '2. Separa lo agradable de lo bello', h: '¿Te gusta por un interés tuyo (te recuerda algo, es de tu grupo favorito) o la juzgas bella aunque no te sirva de nada? Kant pediría decir «para mí» en el primer caso.' },
            { tit: '3. Revisa tu juicio con Hume', h: '¿Lo pensaste con buen juicio? ¿Notaste detalles? ¿Conoces obras parecidas para comparar? ¿Tienes algún prejuicio a favor o en contra?' },
            { tit: '4. Escribe tu juicio', h: '«Juzgo que … es bello (o feo, sublime, cómico…) porque …». Usa al menos una idea de esta página con su autor.' }
          ] },
          { t: 'intenta', tit: 'Actividad final: un juicio que otros puedan discutir', h: ['Con la guía de arriba, escribe media cuartilla sobre la experiencia que recordaste al inicio.', 'Intercambia tu texto con alguien del grupo. Cada quien anota si el otro separó lo agradable de lo bello y cuál de las cinco cualidades de Hume le hizo falta.'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Bullough', q: 'Según Bullough, ¿qué conviene en el arte?', ops: ['La máxima disminución de la distancia sin que desaparezca', 'La mayor distancia posible, para no sentir nada', 'Ninguna distancia: vivir la obra como si fuera la propia vida', 'Que la distancia dependa del precio de la entrada'], ok: 0,
          porOps: ['Exacto: es la antinomia de la distancia.', 'Con exceso de distancia la experiencia también sufre (Guyer).', 'Ese es el caso del marido celoso que ve Otelo: no aprecia la obra.', 'Bullough habla de una distancia psíquica, no de dinero.'],
          pasos: [['Cita:', '«the utmost decrease of Distance without its disappearance» (Bullough, 1912).']] },
        { t: 'opcion', tema: 'Kant', q: '¿Qué debe decir, según Kant, quien afirma que el vino de Canarias es agradable?', ops: ['«Es agradable para mí»', '«Es bello para todos»', '«Es bueno y digno de estima»', '«Es sublime»'], ok: 0,
          porOps: ['Exacto: lo agradable vale para quien lo siente (§7).', 'Eso sería un juicio de gusto, que habla con voz universal.', 'Lo bueno es lo que se estima; aquí se habla de un placer de los sentidos.', 'Lo sublime es otra categoría (2.2).'],
          pasos: [['§7:', 'para lo agradable vale «cada quien tiene su propio gusto (el de los sentidos)».']] },
        { t: 'vf', tema: 'Fuentes', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'Para Kant, la satisfacción en lo bello es la única desinteresada y libre.', v: true, por: 'Así lo dice en el §5.' },
          { txt: 'En la historia de Hume, los parientes de Sancho se equivocaban: el vino no tenía nada.', v: false, por: 'En el fondo del tonel había una llave con una correa de cuero.' },
          { txt: 'Dickie defendió la actitud estética en «El mito de la actitud estética».', v: false, por: 'La atacó; la SEP dice que muchos lo ven como el golpe decisivo contra esa teoría.' },
          { txt: 'Para Kant, el juicio de gusto presupone un sentido común.', v: true, por: '§20.' }
        ], pasos: [['Recuerda:', '§5 desinterés; la llave del tonel; Dickie contra la actitud estética; §20 sentido común.']] },
        { t: 'relaciona', tema: 'Autores', q: 'Relaciona cada autor con su idea.', pares: [['Kant', 'Finalidad sin la representación de un fin'], ['Hume', 'El veredicto conjunto de los buenos críticos'], ['Bullough', 'La distancia psíquica'], ['Stolnitz', 'Atender sin otro propósito que atender'], ['Dickie', 'El mito de la actitud estética']],
          pasos: [['Pista:', '<i>Crítica del juicio</i> (1790); «Of the Standard of Taste» (1757); <i>British Journal of Psychology</i> (1912); 1960; 1964.']] },
        { t: 'ordena', tema: 'Historia', q: 'Ordena del 1 al 4, del más antiguo al más reciente.', mostrar: ['Bullough, «Psychical Distance»', 'Kant, <i>Crítica del juicio</i>', 'Dickie, «El mito de la actitud estética»', 'Hume, «Of the Standard of Taste»'], orden: [3, 2, 4, 1],
          pasos: [['Fechas:', 'Hume, 1757 → Kant, 1790 → Bullough, 1912 → Dickie, 1964.']] },
        { t: 'completa', tema: 'Citas', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Kant: la satisfacción que determina el juicio de gusto es independiente de todo ______.', r: ['interes', 'interés'] },
          { l: 'Kant: el juicio de gusto presupone la existencia de un sentido ______.', r: ['comun', 'común'] },
          { l: 'Hume: los parientes de Sancho notaron un sabor a cuero y a ______.', r: ['hierro'] }
        ], pasos: [['Kant:', '§2 y §20.'], ['Hume:', '«Of the Standard of Taste», párr. 15.']] },
        { t: 'abierta', tema: 'Juicio', q: 'Una persona dice: «Esa canción es horrible, punto; de gustos no se discute». Respóndele con Kant o con Hume: ¿se puede discutir sobre gustos?', criterios: ['Tomé una postura clara.', 'Distinguí lo agradable de lo bello, o usé la norma del gusto de Hume.', 'Usé al menos una cita o ejemplo de esta página con su autor.', 'Escribí con orden: postura, razones y conclusión.'],
          por: 'Respuesta modelo: «Sí se puede discutir, aunque no se pueda demostrar. Kant diría que, si solo te desagrada, deberías decir "me desagrada a mí", como con el vino de Canarias. Pero si dices "es horrible", hablas con una voz universal y esperas que los demás estén de acuerdo: eso ya se puede discutir con razones. Hume agregaría que no todos los juicios valen igual: el de alguien con práctica, delicadeza y sin prejuicios pesa más, como el de los parientes de Sancho que notaron la llave en el vino.»' }
      ]
    },
    glosario: [
      ['Experiencia estética', 'Lo que nos pasa al contemplar algo por sí mismo, sin buscar un uso práctico.', 'Shelley, «The Concept of the Aesthetic», SEP'],
      ['Desinterés', 'Satisfacción que no depende de querer usar o poseer el objeto; para Kant, propia del juicio de gusto.', 'Kant, Crítica del juicio, §2 y §5'],
      ['Actitud estética', 'Para Stolnitz, atender sin otro propósito que atender y aceptar el objeto en sus propios términos.', 'Stolnitz (1960), según la SEP'],
      ['Distancia psíquica', 'Para Bullough, lo que parece estar entre nuestro yo y lo que nos afecta; permite apreciar algo fuera de nuestros asuntos prácticos.', 'Bullough (1912)'],
      ['Antinomia de la distancia', 'Lo deseable en el arte: la máxima disminución de la distancia sin que desaparezca.', 'Bullough (1912)'],
      ['Juicio de gusto', 'Juicio que dice que algo es bello por una satisfacción sin interés, con voz universal y sin concepto.', 'Kant, Crítica del juicio, §1-§22'],
      ['Lo agradable', 'Lo que deleita a alguien; vale solo para quien lo siente («es agradable para mí»).', 'Kant, Crítica del juicio, §5 y §7'],
      ['Lo bueno', 'Lo que se estima; tiene que ver con un interés de la razón.', 'Kant, Crítica del juicio, §5'],
      ['Finalidad sin fin', 'La forma de algo que parece hecho con un propósito, juzgada sin pensar en para qué sirve.', 'Kant, Crítica del juicio, §17'],
      ['Sentido común', 'Lo que el juicio de gusto presupone para esperar el acuerdo de los demás.', 'Kant, Crítica del juicio, §20'],
      ['Norma del gusto', 'Para Hume, el veredicto conjunto de los críticos con buen juicio, delicadeza, práctica, comparación y sin prejuicio.', 'Hume, «Of the Standard of Taste», párr. 23'],
      ['Delicadeza del gusto', 'La capacidad de notar detalles pequeños, como el cuero y el hierro en el vino de los parientes de Sancho.', 'Hume, «Of the Standard of Taste», párr. 15']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (2024). <a href="https://www.cch.unam.mx/sites/default/files/programas2024/Filosofia_I_y_II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio 2024. Área Histórico-Social. Filosofía I-II</i></a> (Filosofía II, unidad 2: aprendizajes y temática «Experiencia estética y juicio estético»).',
      'Shelley, J. <a href="https://plato.stanford.edu/entries/aesthetic-concept/" target="_blank" rel="noopener">«The Concept of the Aesthetic»</a>. <i>Stanford Encyclopedia of Philosophy</i>.',
      'Kant, I. <i>Critique of Judgement</i>, §2, §5, §7, §8, §17 y §20. Versión inglesa de eBooks@Adelaide: <a href="https://www.faculty.umb.edu/gary_zabel/Courses/Art%20and%20Philosophy%20in%20SL%20and%20Other%20Virtual%20Worlds/Texts/k16j/part2.html" target="_blank" rel="noopener">primer momento</a>, <a href="https://www.faculty.umb.edu/gary_zabel/Courses/Art%20and%20Philosophy%20in%20SL%20and%20Other%20Virtual%20Worlds/Texts/k16j/part3.html" target="_blank" rel="noopener">segundo</a>, <a href="https://www.faculty.umb.edu/gary_zabel/Courses/Art%20and%20Philosophy%20in%20SL%20and%20Other%20Virtual%20Worlds/Texts/k16j/part4.html" target="_blank" rel="noopener">tercero</a> y <a href="https://www.faculty.umb.edu/gary_zabel/Courses/Art%20and%20Philosophy%20in%20SL%20and%20Other%20Virtual%20Worlds/Texts/k16j/part5.html" target="_blank" rel="noopener">cuarto</a>. En el programa: Kant, I. (2014). <i>Crítica del juicio</i>. Gredos.',
      'Hume, D. (1757). <a href="https://davidhume.org/texts/empl1/st" target="_blank" rel="noopener">«Of the Standard of Taste»</a>, párrs. 7, 15 y 23. Hume Texts Online.',
      'Bullough, E. (1912). «"Psychical Distance" as a Factor in Art and an Aesthetic Principle». <i>British Journal of Psychology</i>, 5(2), 87-118. Citado en la Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Edward_Bullough" target="_blank" rel="noopener">«Edward Bullough»</a>.',
      'Guyer, P. (2005). <a href="https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/bullough-edward-1880-1934" target="_blank" rel="noopener">«Bullough, Edward (1880-1934)»</a>. <i>Encyclopedia of Philosophy</i>, en Encyclopedia.com.'
    ]
  });
})();
