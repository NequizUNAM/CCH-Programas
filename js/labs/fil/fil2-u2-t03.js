/* FIL2-U2-T03 · 2.3 El arte y la obra de arte (verificación 123)
   HERO: Platón · Kant · Tolstói · Bell · Duchamp · Weitz · Dickie · Danto
   Fuentes comprobadas (sin inventar), leídas el 2026-12-30: programa 2024 de Filosofía II (unidad 2: aprendizajes,
   temática «Concepciones sobre el arte y la obra de arte» y referencias de las pp. 53-54; la estrategia de la unidad
   es la de «Categorías estéticas», que ya sigue la 2.2); T. Adajian, «The Definition of Art», Stanford Encyclopedia of
   Philosophy (revisión del 30 de julio de 2024): definiciones miméticas, expresivas y formalistas, Weitz (1956),
   Dickie (1984), Levinson (1990), Beardsley (1982) y la Fuente de Duchamp; Platón, República, libro X (versión inglesa
   de Pressbooks de la Toronto Metropolitan University); Kant, Crítica del juicio, §46 (versión inglesa de eBooks@Adelaide);
   L. Tolstói, ¿Qué es el arte?, cap. V (trad. inglesa de A. Maude, Standard Ebooks) y Wikipedia en inglés «What Is Art?»;
   C. Bell, Art (1914), «The Aesthetic Hypothesis», párr. 4 (extracto de la Universidad Estatal de California en Long
   Beach) y Tate, «Significant form»; Wikipedia en inglés «Fountain (Duchamp)» y «Arthur Danto»; Wellesley Magazine,
   «Brilliant Brillo» (Davis Museum); L. Bordonaba, «Arthur C. Danto or the Duality of Worlds», Books & Ideas (2016).
   Las traducciones al español de versiones en otras lenguas son de esta página. Lo que ya se vio en 2.1 (la mímesis de
   Aristóteles, el aura de Benjamin y el «mundo del arte» de Danto) se recuerda sin repetirlo. Conserva saltos de línea LF. */
(function () {
  'use strict';
  var T = FIL.svgTexto;
  function esc1(t) { return String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }

  /* ======================================================================
     Figura: los indiscernibles. Dos cajas iguales: una en el anaquel de una tienda y otra sobre el pedestal de una
     galería, como las Brillo Box de Warhol (1964) frente a las cajas comerciales que copian. Cada concepción del arte
     es una «lente»: al elegirla, la figura muestra si con ella se puede decir cuál de las dos es arte.
     Los veredictos siguen a las fuentes: la imitación y la forma miran lo que se ve, y lo que se ve es igual; Tolstói
     pide algo que no está en la caja (un sentimiento vivido que contagia); Dickie y Danto sí las separan: una se
     presenta a un público del mundo del arte (Dickie) y es «acerca de» algo (Danto).
     Las cajas son genéricas a propósito: no reproducen el diseño comercial ni la obra de Warhol.
     ====================================================================== */
  var LENTES = [
    { id: 'imita', nombre: 'Imitación', quien: 'Platón', corto2: 'Imitación', k: '#B45309', tx: '#78350F', pa: '#FEF3C7', v: 'no',
      corto: 'Mira la apariencia: las dos se ven iguales.',
      info: '<p><b>Imitación (Platón, <i>República</i> X).</b> El arte copia la apariencia de las cosas. Si lo único que cuenta es cómo se ve, las dos cajas son iguales: con esta lente <b>no se puede decir</b> cuál es arte.</p>' },
    { id: 'forma', nombre: 'Forma', quien: 'Bell', corto2: 'Forma', k: '#1D4ED8', tx: '#1E3A8A', pa: '#DBEAFE', v: 'no',
      corto: 'Mira líneas y colores: son los mismos.',
      info: '<p><b>Forma significante (Clive Bell, 1914).</b> Lo que importa son las relaciones de líneas y colores. Las dos cajas tienen las mismas: con esta lente <b>no se puede decir</b> cuál es arte.</p>' },
    { id: 'expresa', nombre: 'Expresión', quien: 'Tolstói', corto2: 'Expresión', k: '#9F1239', tx: '#881337', pa: '#FFE4E6', v: 'fuera',
      corto: 'pide un sentimiento vivido que contagie.',
      info: '<p><b>Expresión (Tolstói, 1897).</b> Hay arte si el autor transmite un sentimiento que vivió y los demás se contagian de él. Eso <b>no se ve en la caja</b>: habría que preguntar qué sintió quien la hizo y qué sienten quienes la miran.</p>' },
    { id: 'mundo', nombre: 'Mundo del arte', quien: 'Dickie', corto2: 'Institución', k: '#0F766E', tx: '#134E4A', pa: '#CCFBF1', v: 'si',
      corto: 'Una se presenta a un público del mundo del arte.',
      info: '<p><b>Teoría institucional (George Dickie, 1984).</b> Una obra de arte es un artefacto hecho para presentarse a un público del mundo del arte. La caja de la galería lo es y la del anaquel no: con esta lente <b>sí se distinguen</b>.</p>' },
    { id: 'sentido', nombre: 'Significado', quien: 'Danto', corto2: 'Significado', k: '#7C3AED', tx: '#5B21B6', pa: '#EDE9FE', v: 'si',
      corto: 'Una es «acerca de» algo: tiene un significado encarnado.',
      info: '<p><b>Significado encarnado (Arthur Danto, 1981).</b> La obra es «acerca de» algo y encarna un significado; el objeto común no. Por eso dos objetos que se ven iguales pueden ser uno arte y el otro no: con esta lente <b>sí se distinguen</b>.</p>' }
  ];
  var VER = {
    no: { txt: 'No las distingue', k: '#64748B' },
    fuera: { txt: 'No se ve en la caja', k: '#B45309' },
    si: { txt: 'Sí las distingue', k: '#047857' }
  };
  function parte(t, n) {
    var ls = [], l = '';
    String(t).split(' ').forEach(function (p) { var c = l ? l + ' ' + p : p; if (l && c.length > n) { ls.push(l); l = p; } else l = c; });
    if (l) ls.push(l);
    return ls;
  }
  function lente(id) { for (var i = 0; i < LENTES.length; i++) if (LENTES[i].id === id) return LENTES[i]; return null; }

  function cajaSvg(x, y, w, h, col, rot) {
    /* caja genérica en perspectiva caballera: frente, tapa y costado */
    var d = w * 0.28, s = '';
    s += '<path d="M' + x + ' ' + y + ' l' + d + ' ' + (-d * 0.6) + ' h' + w + ' l' + (-d) + ' ' + (d * 0.6) + ' Z" fill="' + col.t + '" stroke="#334155" stroke-width="1.6"/>';
    s += '<path d="M' + (x + w) + ' ' + y + ' l' + d + ' ' + (-d * 0.6) + ' v' + h + ' l' + (-d) + ' ' + (d * 0.6) + ' Z" fill="' + col.l + '" stroke="#334155" stroke-width="1.6"/>';
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + col.f + '" stroke="#334155" stroke-width="1.6"/>';
    s += '<rect x="' + (x + w * 0.12) + '" y="' + (y + h * 0.34) + '" width="' + (w * 0.76) + '" height="' + (h * 0.32) + '" rx="4" fill="#FFFFFF" stroke="#334155" stroke-width="1.2"/>';
    s += T(x + w / 2, y + h * 0.56, rot, { s: 14, w: 800, c: '#334155' });
    return s;
  }
  function geo(m) {
    return m ? { W: 400, fs: 16, fsS: 15, esc: [{ x: 30, y: 144 }, { x: 30, y: 374 }], wE: 340, hE: 200 }
      : { W: 720, fs: 16, fsS: 15, esc: [{ x: 30, y: 100 }, { x: 380, y: 100 }], wE: 310, hE: 220 };
  }
  function svgIndisc(api) {
    var m = !!(api && api.movil), G = geo(m), W = G.W, L = api && api.sel ? lente(api.sel) : null, s = '';
    s += T(W / 2, 30, 'Los indiscernibles: dos cajas iguales', { s: 18, c: '#334155' });
    /* fila de lentes: también se eligen tocándolas en la figura */
    var porFila = m ? 3 : LENTES.length, gap = 8, wL = (W - 40 - gap * (porFila - 1)) / porFila;
    LENTES.forEach(function (q, i) {
      var f = Math.floor(i / porFila), c = i % porFila, enF = Math.min(porFila, LENTES.length - f * porFila);
      var x0 = 20 + (porFila - enF) * (wL + gap) / 2, x = x0 + c * (wL + gap), y = 46 + f * 44, on = L && L.id === q.id;
      s += '<g data-id="' + q.id + '"><rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + wL.toFixed(1) + '" height="38" rx="9" fill="' + (on ? q.pa : '#FFFFFF') + '" stroke="' + q.k + '" stroke-width="' + (on ? 3 : 1.8) + '"/>';
      s += T(x + wL / 2, y + 25, m ? q.corto2 : q.nombre, { s: 15, w: 700, c: q.tx }) + '</g>';
    });
    var gris = { f: '#E2E8F0', t: '#F1F5F9', l: '#CBD5E1' };
    var tono = L ? { f: L.pa, t: '#FFFFFF', l: L.k } : gris;
    [['Tienda', 'En el anaquel de una tienda', 'B'], ['Galería', 'Sobre el pedestal de una galería', 'A']].forEach(function (e, i) {
      var P = G.esc[i], x = P.x, y = P.y, w = G.wE, h = G.hE, arte = i === 1;
      s += '<g>';
      s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>';
      s += T(x + w / 2, y + 26, e[1], { s: G.fsS, w: 700, c: '#334155' });
      var cw = 96, ch = 84, cx = x + w / 2 - cw / 2 - 12, cy = y + h - 64 - ch;
      if (arte) {
        s += '<rect x="' + (x + w / 2 - 70) + '" y="' + (y + h - 64) + '" width="140" height="44" fill="#F8FAFC" stroke="#475569" stroke-width="2"/>';
        s += '<rect x="' + (x + 8) + '" y="' + (y + h - 108) + '" width="68" height="44" rx="4" fill="#FFFFFF" stroke="#64748B" stroke-width="1.5"/>';
        s += T(x + 42, y + h - 86, 'Cédula', { s: 14, w: 700, c: '#475569' });
        s += T(x + 42, y + h - 68, 'de sala', { s: 14, w: 600, c: '#475569' });
      } else {
        /* anaquel: dos postes, un entrepaño arriba y otro bajo la caja */
        s += '<rect x="' + (x + 40) + '" y="' + (y + 48) + '" width="8" height="' + (h - 68) + '" fill="#94A3B8"/>';
        s += '<rect x="' + (x + w - 48) + '" y="' + (y + 48) + '" width="8" height="' + (h - 68) + '" fill="#94A3B8"/>';
        s += '<rect x="' + (x + 40) + '" y="' + (y + 48) + '" width="' + (w - 80) + '" height="6" fill="#94A3B8"/>';
        s += '<rect x="' + (x + 40) + '" y="' + (y + h - 64) + '" width="' + (w - 80) + '" height="8" fill="#94A3B8"/>';
      }
      var col = !L ? gris : (L.v === 'si' ? (arte ? tono : gris) : tono);
      s += cajaSvg(cx, cy, cw, ch, col, e[2]);
      s += '</g>';
    });
    /* veredicto */
    var yV = m ? 604 : 352, hV = 64, txt = L ? VER[L.v].txt + ': ' + L.corto.charAt(0).toLowerCase() + L.corto.slice(1) : 'Con la imitación o la forma las cajas se ven iguales; elige una lente para comprobarlo.';
    var ls = parte(txt, m ? 40 : 76);
    s += '<rect x="20" y="' + yV + '" width="' + (W - 40) + '" height="' + (hV + (ls.length - 1) * 20) + '" rx="10" fill="#FFFFFF" stroke="' + (L ? VER[L.v].k : '#CBD5E1') + '" stroke-width="2.5"/>';
    ls.forEach(function (l, j) { s += T(W / 2, yV + 38 + j * 20 - (ls.length - 1) * 4, l, { s: G.fs, w: 700, c: L ? VER[L.v].k : '#334155' }); });
    var H = yV + hV + (ls.length - 1) * 20 + 16;
    var al = 'Dos cajas iguales: una en el anaquel de una tienda y otra sobre el pedestal de una galería. ' + (L ? 'Con la lente ' + L.nombre + ' de ' + L.quien + ': ' + VER[L.v].txt + '. ' + L.corto : 'Ninguna lente elegida.');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: piso de sala, un anaquel con tres cajas a la izquierda y un pedestal con una caja a la derecha.
     La lente elegida colorea las cajas como en 2D y una etiqueta flota sobre cada escena. */
  function escenaIndisc(esc, M, api) {
    var RGB = M.color.rgb, d = {};
    esc.agrega(M.caja(8.6, 0.04, 5.0, { color: '#F8FAFC', arista: '#CBD5E1', pos: [0, -0.02, 0], selec: false, capa: -2 }));
    /* anaquel (tienda) */
    esc.agrega(M.caja(3.0, 0.08, 1.0, { color: '#CBD5E1', arista: '#94A3B8', pos: [-2.4, 0.9, 0], selec: false }));
    esc.agrega(M.caja(3.0, 0.08, 1.0, { color: '#CBD5E1', arista: '#94A3B8', pos: [-2.4, 0.04, 0], selec: false }));
    [-3.75, -1.05].forEach(function (x) { esc.agrega(M.caja(0.08, 1.8, 1.0, { color: '#94A3B8', arista: '#64748B', pos: [x, 0.9, 0], selec: false })); });
    d.extra = [];
    d.b = M.caja(0.7, 0.62, 0.62, { color: '#E2E8F0', arista: '#334155', pos: [-2.4, 1.25, 0], selec: false });
    /* pedestal (galería) */
    esc.agrega(M.caja(1.3, 1.0, 1.3, { color: '#F8FAFC', arista: '#475569', pos: [2.4, 0.5, 0], selec: false }));
    d.a = M.caja(0.7, 0.62, 0.62, { color: '#E2E8F0', arista: '#334155', pos: [2.4, 1.31, 0], selec: false });
    esc.agrega(d.b); esc.agrega(d.a);
    d.eB = M.etiqueta([-2.4, 2.35, 0], 'Tienda: caja B', { selec: false, etqColor: RGB('#94A3B8'), etqTexto: '#334155' });
    d.eA = M.etiqueta([2.4, 2.35, 0], 'Galería: caja A', { selec: false, etqColor: RGB('#94A3B8'), etqTexto: '#334155' });
    esc.agrega(d.eB); esc.agrega(d.eA);
    d.pon = function () {
      var L = api.sel ? lente(api.sel) : null, g = '#E2E8F0';
      var cA = L ? L.pa : g, cB = L ? (L.v === 'si' ? g : L.pa) : g, kA = L ? L.k : '#334155', kB = L && L.v !== 'si' ? L.k : '#334155';
      d.a.color = RGB(cA); d.a.arista = RGB(kA); d.b.color = RGB(cB); d.b.arista = RGB(kB);
      d.extra.forEach(function (c) { c.color = RGB(cB); });
      d.eA.texto = L ? 'Galería: ' + (L.v === 'si' ? 'arte' : L.v === 'no' ? 'igual a B' : '¿?') : 'Galería: caja A';
      d.eB.texto = L ? 'Tienda: ' + (L.v === 'si' ? 'objeto común' : L.v === 'no' ? 'igual a A' : '¿?') : 'Tienda: caja B';
      d.eA.etqColor = RGB(L ? L.k : '#94A3B8'); d.eB.etqColor = RGB(L && L.v !== 'si' ? L.k : '#94A3B8');
    };
    d.pon();
    esc.datos = d;
  }
  function selI(id, api) { if (api.esc && api.esc.datos) { api.esc.datos.pon(); api.esc.pide(); } if (api.redibuja2d) api.redibuja2d(); }
  function modoI(m, api) { if (m === '3d' && api.esc && api.esc.datos) api.esc.datos.pon(); }

  var CONC = [
    { id: 'imi', nombre: 'Imitación', color: '#B45309' },
    { id: 'exp', nombre: 'Expresión', color: '#9F1239' },
    { id: 'for', nombre: 'Forma', color: '#1D4ED8' },
    { id: 'ins', nombre: 'Mundo del arte', color: '#0F766E' }
  ];

  FIL.pagina({
    area: 'FIL', color: '#BE185D',
    hero: { pregunta: '¿Qué hace que algo sea una obra de arte?', deco: ['μίμησις', '✦', 'R. Mutt', '◇', '¿?', 'A = B', '∴', '☼'] },
    secciones: [
      {
        id: 'concepciones', nav: '1. Concepciones', apr: 1, titulo: '¿Qué es el arte? Varias respuestas', color: '#BE185D',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: ¿es arte?', h: ['Escribe en tu cuaderno «sí», «no» o «depende» para cada caso, y una razón: un retrato pintado a mano; una canción que te hace llorar; un mural en la pared de una escuela; un urinario puesto sobre un pedestal en una exposición; una caja de jabón idéntica a la del supermercado, pero firmada por un artista.', 'Al final de la página vuelve a tus respuestas: ¿cuál de las concepciones que vas a estudiar usaste sin darte cuenta?'] },
          { t: 'p', h: 'La temática 2.3 del programa pide estudiar las «concepciones sobre el arte y la obra de arte». Sus aprendizajes son los mismos de toda la unidad:' },
          { t: 'cita', txt: '1. Valora sensiblemente lo natural, lo artístico y lo cultural, mediante el conocimiento de conceptos y problemas de la estética. 2. Elabora juicios estéticos a partir de la fundamentación de una postura crítica frente al ámbito sociocultural y artístico.', autor: 'Programa de Filosofía II (2024)', obra: 'Unidad 2. Introducción a la Estética', ref: 'aprendizajes' },
          { t: 'p', h: 'Una concepción del arte es una respuesta a la pregunta «¿qué es el arte?». La <i>Stanford Encyclopedia of Philosophy</i> (SEP) agrupa las definiciones clásicas en tres familias: las que dicen que el arte <b>imita</b> o representa, las que dicen que <b>expresa</b> y las que se fijan en su <b>forma</b>. En el siglo XX aparecieron otras que ya no miran el objeto, sino el lugar que ocupa entre personas e instituciones: el <b>mundo del arte</b>.' },
          { t: 'tabla', cab: ['Concepción', 'Pregunta que hace', 'Autor de esta página'], filas: [
            ['Imitación (mímesis)', '¿Copia o representa algo?', 'Platón, <i>República</i>, libro X'],
            ['Expresión', '¿Transmite un sentimiento que alguien vivió?', 'Lev Tolstói, <i>¿Qué es el arte?</i> (1897); y el genio de Kant (1790)'],
            ['Forma', '¿Sus líneas y colores conmueven por sí mismos?', 'Clive Bell, <i>Art</i> (1914)'],
            ['Mundo del arte', '¿Se presenta a un público del arte? ¿De qué trata?', 'Weitz (1956), Dickie (1984) y Danto (1981)']
          ], pie: 'Clasificación de T. Adajian, «The Definition of Art», SEP (revisión de 2024). Las fechas son de las obras citadas en esta página.' },
          { t: 'nota', k: 'dato', h: '<b>Lo que ya viste.</b> En la 2.1 estudiaste que para Aristóteles imitar es algo natural en las personas, el aura de Benjamin y el «mundo del arte» de Danto. Aquí no se repiten: se usan para comparar concepciones. En la 2.2 viste las categorías; aquí la pregunta es otra: no si algo es bello o sublime, sino si es arte.' }
        ]
      },
      {
        id: 'imitacion', nav: '2. Imitación', apr: 1, titulo: 'El arte como imitación: las tres camas de Platón', color: '#B45309',
        bloques: [
          { t: 'p', h: 'En el libro X de la <i>República</i>, Sócrates explica la imitación con un ejemplo sencillo: una cama. Hay tres, y cada una tiene un artífice distinto.' },
          { t: 'cita', txt: 'Bien, entonces aquí hay tres camas: una que existe en la naturaleza, que es hecha por Dios…', autor: 'Platón', obra: 'República', ref: 'libro X', nota: 'Traducción de esta página a partir de la versión inglesa (edición de Pressbooks de la Toronto Metropolitan University).' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '☼', tit: 'Dios', tag: 'La idea', color: '#A16207', h: 'Hace la cama que «existe en la naturaleza»: la forma o idea de cama, una sola.' },
            { ico: '🪚', tit: 'El carpintero', tag: 'El objeto', color: '#B45309', h: 'Mira la idea y fabrica una cama en la que se puede dormir.' },
            { ico: '🖌', tit: 'El pintor', tag: 'La imagen', color: '#9F1239', h: 'Copia la cama del carpintero tal como se ve desde un lado: es «el imitador de lo que los otros hacen».' }
          ] },
          { t: 'cita', txt: 'Como todos los demás imitadores, está tres veces alejado del rey y de la verdad.', autor: 'Platón', obra: 'República', ref: 'libro X', nota: 'Traducción de esta página. Sócrates lo dice del poeta trágico, que imita como el pintor.' },
          { t: 'p', h: 'Por eso Platón desconfía del arte imitativo: el pintor puede pintar todo porque «solo toca ligeramente una pequeña parte» de cada cosa, su apariencia, y queda «muy lejos de la verdad». Para la SEP, esta es la primera definición del arte de la tradición occidental: las artes son representativas, o miméticas.' },
          { t: 'nota', k: 'ojo', h: '<b>Dos lecturas de la misma idea.</b> Platón y Aristóteles dicen que el arte imita, pero lo juzgan distinto: para Platón la imitación aleja de la verdad; para Aristóteles (2.1) imitar es natural en las personas desde la infancia y se aprende imitando.' },
          { t: 'intenta', tit: 'Actividad: la cama de tu celular', h: 'Toma una fotografía de una silla, una mesa o una cama. ¿Tu foto es como la del pintor de Platón? ¿Qué parte de la cosa «toca» y cuál deja fuera (el peso, el uso, el material)? Escribe tres renglones con tu respuesta.' }
        ]
      },
      {
        id: 'expresion', nav: '3. Expresión', apr: 1, titulo: 'El arte como expresión: contagiar un sentimiento', color: '#9F1239',
        bloques: [
          { t: 'p', h: 'Lev Tolstói terminó en 1897 un libro con una pregunta por título: <i>¿Qué es el arte?</i> (en inglés se publicó en 1898). En el capítulo V da su definición:' },
          { t: 'cita', txt: 'El arte es una actividad humana que consiste en esto: que un hombre, conscientemente y por medio de ciertos signos externos, transmite a otros sentimientos que ha vivido, y que otras personas se contagian de esos sentimientos y también los experimentan.', autor: 'Lev Tolstói', obra: '¿Qué es el arte?', ref: 'cap. V', nota: 'Traducción de esta página a partir de la versión inglesa de Aylmer Maude (Standard Ebooks).' },
          { t: 'p', h: 'El mismo capítulo dice cómo se hace: evocar en uno mismo un sentimiento que se vivió y transmitirlo «por medio de movimientos, líneas, colores, sonidos o formas expresadas en palabras». Y da la prueba: «si los espectadores u oyentes se contagian de los sentimientos que sintió el autor, es arte».' },
          { t: 'h', h: 'El genio: la regla que nadie enseña' },
          { t: 'p', h: 'Un siglo antes, Kant había puesto en el centro a quien crea. El §46 de la <i>Crítica del juicio</i> (1790) se titula «Las bellas artes son artes del genio».' },
          { t: 'cita', txt: 'El genio es el talento (dote natural) que da la regla al arte.', autor: 'Immanuel Kant', obra: 'Crítica del juicio', ref: '§46', nota: 'Traducción de esta página a partir de la versión inglesa de eBooks@Adelaide.' },
          { t: 'p', h: 'De ahí saca dos rasgos: la originalidad «debe ser su primera propiedad», y el genio «no puede indicar científicamente cómo produce su obra», sino que da la regla «como naturaleza». Nadie puede aprender a ser genio copiando una receta.' },
          { t: 'flip', intro: 'Gira cada tarjeta para comparar.', items: [
            { color: '#9F1239', f: '<b>Tolstói:</b> ¿dónde está el arte?', r: 'En el contagio: el sentimiento que vivió el autor pasa a quien mira, escucha o lee.' },
            { color: '#7C3AED', f: '<b>Kant:</b> ¿quién da la regla del arte?', r: 'El genio, un talento natural; su primera propiedad es la originalidad.' },
            { color: '#B45309', f: '<b>Platón:</b> ¿qué hace el pintor?', r: 'Imita la apariencia de lo que hacen otros; queda tres veces alejado de la verdad.' }
          ] }
        ]
      },
      {
        id: 'forma', nav: '4. Forma', apr: 1, titulo: 'El arte como forma: líneas y colores que conmueven', color: '#1D4ED8',
        bloques: [
          { t: 'p', h: 'En 1914, el crítico inglés Clive Bell publicó <i>Art</i>. Empieza buscando lo que tienen en común obras muy distintas:' },
          { t: 'cita', txt: '¿Qué cualidad comparten todos los objetos que provocan nuestras emociones estéticas?', autor: 'Clive Bell', obra: 'Art', ref: '1914', nota: 'Traducción de esta página a partir del original inglés citado por la Tate.' },
          { t: 'p', h: 'Su lista mezcla épocas y lugares: Santa Sofía y los vitrales de Chartres, <b>la escultura mexicana</b>, un tazón persa, las alfombras chinas, los frescos de Giotto en Padua y las obras maestras de Poussin, Piero della Francesca y Cézanne. ¿Qué tienen en común?' },
          { t: 'cita', txt: 'Solo una respuesta parece posible: la forma significante. […] A estas relaciones y combinaciones de líneas y colores, a estas formas que conmueven estéticamente, las llamo «forma significante».', autor: 'Clive Bell', obra: 'Art', ref: '«The Aesthetic Hypothesis», párr. 4', nota: 'Traducción de esta página.' },
          { t: 'p', h: 'Para Bell no importa lo que la obra representa ni lo que su autor sintió: importan las formas, aunque estén lejos de una realidad reconocible. Por eso su idea sirvió para defender la pintura abstracta.' },
          { t: 'nota', k: 'ojo', h: '<b>El problema de las tres respuestas.</b> Cada una deja fuera algo que mucha gente llama arte: una pintura abstracta no imita; una obra hecha por encargo quizá no expresa un sentimiento vivido; y una obra puede no tener formas que conmuevan. Eso abrió las preguntas del siglo XX.' }
        ]
      },
      {
        id: 'mundo', nav: '5. Mundo del arte', apr: 2, titulo: 'Un urinario, una caja y el mundo del arte', color: '#0F766E',
        bloques: [
          { t: 'h', h: '1917: la Fuente' },
          { t: 'tabla', cab: ['Dato', 'Qué pasó'], filas: [
            ['El objeto', 'Un urinario de porcelana, girado 90 grados de su posición normal y firmado «R. Mutt 1917». Se atribuye a Marcel Duchamp.'],
            ['La exposición', 'Se presentó en abril de 1917 a la primera exposición de la Sociedad de Artistas Independientes, en el Grand Central Palace de Nueva York. Las reglas aceptaban la obra de quien pagara la cuota, así que no se rechazó, pero quedó oculta durante la muestra.'],
            ['La foto', 'Alfred Stieglitz la fotografió en su estudio y la imagen salió en la revista dadaísta <i>The Blind Man</i>. Es la única imagen del original.'],
            ['El original', 'Se perdió. En los años cincuenta y sesenta se encargaron dieciséis réplicas, hechas con la aprobación de Duchamp.'],
            ['Su fama', 'En diciembre de 2004, 500 profesionales del mundo del arte británico la eligieron la obra más influyente del siglo XX.']
          ], pie: 'Wikipedia en inglés, «Fountain (Duchamp)».' },
          { t: 'cita', txt: 'Objetos cotidianos elevados a la dignidad de obra de arte por el acto de elección del artista.', autor: 'Marcel Duchamp', obra: 'definición de «ready-made»', ref: 'citada en la Wikipedia en inglés', nota: 'Traducción de esta página.' },
          { t: 'p', h: 'La SEP observa que el urinario se eligió precisamente por su <b>falta de rasgos estéticos</b>. No imita nada, no conmueve por sus formas y no transmite un sentimiento vivido; aun así, el mundo del arte lo trata como obra. ¿Qué concepción puede explicarlo?' },
          { t: 'h', h: 'Weitz: un concepto abierto' },
          { t: 'p', h: 'En 1956, Morris Weitz publicó «The Role of Theory in Aesthetics». Su argumento, según la SEP: «arte» es un <b>concepto abierto</b>, porque los artistas inventan siempre casos nuevos, y los conceptos abiertos no se pueden definir con condiciones fijas. Buscar la esencia del arte sería un error.' },
          { t: 'h', h: 'Dickie: la teoría institucional' },
          { t: 'cita', txt: 'Una obra de arte es un artefacto de un tipo creado para ser presentado a un público del mundo del arte.', autor: 'George Dickie', obra: 'The Art Circle', ref: '1984, citado en la SEP', nota: 'Traducción de esta página.' },
          { t: 'p', h: 'La definición no pregunta cómo se ve el objeto, sino qué lugar ocupa: quién lo hace, para quién y dentro de qué prácticas (museos, críticos, curadores, público). Por eso puede incluir la <i>Fuente</i>.' },
          { t: 'h', h: '1964: la caja de la galería' },
          { t: 'p', h: 'En 1964, Andy Warhol expuso en la Stable Gallery de Nueva York sus <i>Brillo Box</i>: cajas de madera pintadas y serigrafiadas, réplicas de las cajas de un jabón que se vendía en el supermercado. La caja comercial la había diseñado Jim Harvey (1929-1965), un pintor que se ganaba la vida como artista comercial y que asistió a la inauguración (Davis Museum, <i>Wellesley Magazine</i>).' },
          { t: 'p', h: 'El filósofo Arthur Danto visitó esa exposición en la primavera de 1964. Desde entonces le ocupó el problema de los <b>indiscernibles</b>: dos objetos que se ven iguales, uno obra de arte y el otro no. Lo llamó, según Laure Bordonaba, «la pregunta filosófica por excelencia». En <i>La transfiguración del lugar común</i> (1981) respondió que la obra es «acerca de» algo: encarna un significado que el objeto común no tiene. Dickie se apoyó en el ensayo de Danto de 1964 para su teoría institucional, pero Danto no la aceptó.' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '⏳', tit: 'Definición histórica', tag: 'Jerrold Levinson, 1990', color: '#0F766E', h: 'Algo es arte si quien lo hace se propone en serio que se mire como se han mirado las obras de arte anteriores. El arte se define por su relación con el arte de antes.' },
            { ico: '👁', tit: 'Definición estética', tag: 'Monroe Beardsley, 1982', color: '#1D4ED8', h: 'Una obra es un arreglo de condiciones pensado para ofrecer una experiencia estética. Vuelve a mirar el efecto en quien la recibe.' }
          ] },
          { t: 'nota', k: 'tip', h: '<b>Para leer más.</b> Las referencias del programa incluyen, para el alumnado, la <i>Poética</i> de Aristóteles, los <i>Diálogos</i> de Platón y <i>El fin del arte</i> de Carlos Oliva (Ítaca, UNAM, 2010); y para el profesorado, <i>El fin del arte y otros textos</i> de Danto (Paidós, 2010), <i>La definición del arte</i> de Umberto Eco y la <i>Historia de la estética</i> de Tatarkiewicz (Akal, 1991).' }
        ]
      },
      {
        id: 'indiscernibles', nav: '6. Figura y laboratorio', apr: 2, titulo: 'Las lentes del arte frente a dos cajas iguales', color: '#7C3AED',
        bloques: [
          { t: 'p', h: 'La figura pone a prueba las concepciones con el problema de Danto: dos cajas iguales, una en el anaquel de una tienda y otra sobre el pedestal de una galería. Cada concepción es una <b>lente</b>: elígela y verás si con ella se puede decir cuál de las dos es arte. Con el interruptor <b>2D | 3D</b> cambias a un modelo que puedes girar.' },
          { t: 'fig', cfg: { id: 'indisc', titulo: 'Los indiscernibles', desc: 'Dos cajas iguales: una en una tienda y otra en una galería. Cada lente (imitación, forma, expresión, mundo del arte y significado) dice si se pueden distinguir.',
            items: LENTES.map(function (L) { return { id: L.id, nombre: L.nombre + ' · ' + L.quien, color: L.k, info: L.info }; }),
            svg: svgIndisc, escena: escenaIndisc, alSeleccionar: selI, alCambiarModo: modoI,
            ayuda: 'Elige una lente en la lista. La caja que la lente reconoce como arte se colorea; si la lente no las distingue, las dos se colorean igual.',
            vista: { yaw: 0.35, pitch: 0.42, dist: 9.2, objetivo: [0, 0.9, 0], distMovil: 10.4, pitchMovil: 0.46, objetivoMovil: [0, 0.9, 0], autoGiro: 0, aspecto: 0.56, aspectoTableta: 0.64, aspectoMovil: 0.95 },
            pie: 'Las cajas son genéricas: no copian el diseño comercial ni la obra de Warhol. Veredictos según Platón (<i>República</i> X), Bell (1914), Tolstói (1897), Dickie (1984) y Danto (1981).' } },
          { t: 'clasifica', tit: 'Laboratorio: ¿qué concepción habla?', h: 'Cada tarjeta trae una idea de las fuentes de esta página. Elige la concepción del arte a la que pertenece.', cats: CONC, items: [
            { txt: 'El pintor es «el imitador de lo que los otros hacen».', cat: 'imi', por: 'Platón, <i>República</i> X: el pintor copia la cama del carpintero.' },
            { txt: 'Hay arte si quienes miran o escuchan se contagian del sentimiento que vivió el autor.', cat: 'exp', por: 'Tolstói, <i>¿Qué es el arte?</i>, cap. V.' },
            { txt: 'Las relaciones y combinaciones de líneas y colores que conmueven estéticamente.', cat: 'for', por: 'Clive Bell, <i>Art</i> (1914): la «forma significante».' },
            { txt: 'Un artefacto creado para ser presentado a un público del mundo del arte.', cat: 'ins', por: 'George Dickie, <i>The Art Circle</i> (1984).' },
            { txt: 'El genio da la regla al arte y su primera propiedad es la originalidad.', cat: 'exp', por: 'Kant, <i>Crítica del juicio</i>, §46: el arte nace del talento de quien crea, no de una receta.' },
            { txt: 'El artista solo toca ligeramente una pequeña parte de cada cosa: su apariencia.', cat: 'imi', por: 'Platón, <i>República</i> X.' },
            { txt: 'Un urinario se vuelve obra porque se presenta en una exposición, aunque no tenga rasgos estéticos.', cat: 'ins', por: 'La <i>Fuente</i> de 1917; la SEP señala su falta de rasgos estéticos.' },
            { txt: 'La escultura mexicana, un tazón persa y los frescos de Giotto comparten una misma cualidad formal.', cat: 'for', por: 'La lista de ejemplos de Bell en <i>Art</i>.' }
          ] },
          { t: 'intenta', tit: 'Actividad final: tu juicio sobre una obra', h: ['Elige una obra que conozcas (un mural, una canción, un videojuego, una fotografía, un objeto de una exposición). Escribe un texto de media cuartilla con tres partes: (1) qué es y dónde la viste; (2) si es arte según dos concepciones de esta página, con su autor; (3) cuál de las dos te convence más y por qué.', 'Vuelve a tus respuestas de «Antes de leer»: ¿cambiaste alguna?'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Platón', q: 'En el ejemplo de las tres camas, ¿qué hace el pintor?', ops: ['Copia la apariencia de la cama que hizo el carpintero', 'Hace la idea de cama, la que existe en la naturaleza', 'Fabrica una cama en la que se puede dormir', 'Corrige la cama del carpintero para hacerla más verdadera'], ok: 0,
          porOps: ['Exacto: es «el imitador de lo que los otros hacen» y queda tres veces alejado de la verdad.', 'Esa la hace Dios, según Sócrates.', 'Ese es el carpintero.', 'Para Platón, el pintor se aleja de la verdad; no la mejora.'],
          pasos: [['Recuerda:', 'Dios → idea; carpintero → cama; pintor → imagen de la cama (<i>República</i> X).']] },
        { t: 'opcion', tema: 'Dickie', q: '¿Por qué la teoría institucional puede incluir la <i>Fuente</i> de 1917?', ops: ['Porque no pregunta cómo se ve el objeto, sino si es un artefacto creado para presentarse a un público del mundo del arte', 'Porque el urinario imita muy bien un objeto real', 'Porque el urinario tiene forma significante', 'Porque Duchamp transmitió un sentimiento que vivió'], ok: 0,
          porOps: ['Exacto: la definición de Dickie (1984) mira el lugar del objeto en el mundo del arte.', 'No imita nada: es un objeto real.', 'La SEP dice que se eligió por su falta de rasgos estéticos.', 'Esa sería la lente de Tolstói, y no se ve en el objeto.'],
          pasos: [['Definición:', '«un artefacto de un tipo creado para ser presentado a un público del mundo del arte» (Dickie, 1984).']] },
        { t: 'vf', tema: 'Fuentes', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'La Sociedad de Artistas Independientes rechazó la <i>Fuente</i> en 1917.', v: false, por: 'Sus reglas aceptaban a quien pagara la cuota; no se rechazó, pero quedó oculta durante la muestra.' },
          { txt: 'Clive Bell incluye la escultura mexicana entre sus ejemplos de forma significante.', v: true, por: 'Está en su lista, junto a Santa Sofía, Chartres, Giotto, Poussin, Piero della Francesca y Cézanne.' },
          { txt: 'Para Kant, el genio puede explicar científicamente cómo produce su obra.', v: false, por: 'No puede indicarlo científicamente: da la regla «como naturaleza» (§46).' },
          { txt: 'Danto visitó la exposición de Warhol en la Stable Gallery en 1964.', v: true, por: 'En la primavera de 1964, según Bordonaba (2016).' }
        ], pasos: [['Recuerda:', 'Fuente oculta, no rechazada; Bell y la escultura mexicana; el genio no da recetas; Danto en 1964.']] },
        { t: 'relaciona', tema: 'Autores', q: 'Relaciona cada autor con su idea.', pares: [['Platón', 'El pintor imita lo que hacen otros'], ['Tolstói', 'El arte contagia sentimientos vividos'], ['Clive Bell', 'La forma significante'], ['Morris Weitz', 'El arte es un concepto abierto'], ['Arthur Danto', 'Los indiscernibles']],
          pasos: [['Pista:', '<i>República</i> X; <i>¿Qué es el arte?</i> (1897); <i>Art</i> (1914); «The Role of Theory in Aesthetics» (1956); la Stable Gallery (1964).']] },
        { t: 'ordena', tema: 'Historia', q: 'Ordena del 1 al 5, del más antiguo al más reciente.', mostrar: ['Danto, <i>La transfiguración del lugar común</i>', 'Kant, <i>Crítica del juicio</i>', 'La <i>Fuente</i> en Nueva York', 'Tolstói termina <i>¿Qué es el arte?</i>', 'Bell, <i>Art</i>'], orden: [5, 1, 4, 2, 3],
          pasos: [['Fechas:', 'Kant, 1790 → Tolstói, 1897 → Bell, 1914 → <i>Fuente</i>, 1917 → Danto, 1981.']] },
        { t: 'completa', tema: 'Citas', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Kant: el genio es el talento que da la ______ al arte.', r: ['regla'] },
          { l: 'Bell: a esas formas que conmueven las llama forma ______.', r: ['significante'] },
          { l: 'Platón: el imitador está tres veces alejado del rey y de la ______.', r: ['verdad'] }
        ], pasos: [['Kant:', '<i>Crítica del juicio</i>, §46.'], ['Bell:', '<i>Art</i> (1914), «The Aesthetic Hypothesis».'], ['Platón:', '<i>República</i>, libro X.']] },
        { t: 'abierta', tema: 'Juicio', q: '¿Las <i>Brillo Box</i> de Warhol son arte y las cajas del supermercado no? Responde con una postura y usa dos concepciones de esta página.', criterios: ['Tomé una postura clara.', 'Usé dos concepciones con su autor y expliqué qué pregunta hace cada una.', 'Expliqué por qué una lente distingue las cajas y otra no.', 'Escribí con orden: postura, razones y conclusión.'],
          por: 'Respuesta modelo: «Sí son arte, aunque se vean iguales a las del supermercado. Si solo miro su apariencia, como Platón, o sus líneas y colores, como Bell, no puedo distinguirlas, porque son iguales. Pero Dickie dice que una obra es un artefacto creado para presentarse a un público del mundo del arte, y Warhol las hizo para exponerlas en una galería. Danto agrega que la obra es acerca de algo: la caja de Warhol nos hace preguntar qué es el arte, y la del supermercado solo guarda jabón. Por eso me convence más Danto: explica por qué dos cosas iguales pueden no ser lo mismo.»' }
      ]
    },
    glosario: [
      ['Concepción del arte', 'Una respuesta a la pregunta «¿qué es el arte?»: por ejemplo, imitación, expresión, forma o institución.', 'Adajian, «The Definition of Art», SEP'],
      ['Mímesis', 'Imitación o representación. Para Platón, el arte imitativo copia la apariencia y queda lejos de la verdad.', 'Platón, República X'],
      ['Imitador', 'En el ejemplo de las tres camas, el pintor: copia lo que hacen otros y está tres veces alejado de la verdad.', 'Platón, República X'],
      ['Expresión', 'Para Tolstói, transmitir a otros un sentimiento vivido por medio de signos externos, de modo que se contagien de él.', 'Tolstói, ¿Qué es el arte?, cap. V'],
      ['Contagio', 'La prueba de Tolstói: si el público se contagia del sentimiento del autor, es arte.', 'Tolstói, ¿Qué es el arte?, cap. V'],
      ['Genio', 'Para Kant, el talento natural que da la regla al arte; su primera propiedad es la originalidad.', 'Kant, Crítica del juicio, §46'],
      ['Forma significante', 'Para Clive Bell, las relaciones y combinaciones de líneas y colores que conmueven estéticamente.', 'Bell, Art (1914)'],
      ['Ready-made', 'Objeto cotidiano elevado a la dignidad de obra de arte por el acto de elección del artista, como la Fuente de 1917.', 'Duchamp, citado en Wikipedia, «Fountain»'],
      ['Concepto abierto', 'Para Weitz, un concepto que no se puede definir con condiciones fijas porque siempre admite casos nuevos; así entiende el arte.', 'Weitz (1956), según la SEP'],
      ['Teoría institucional', 'Para Dickie, una obra de arte es un artefacto creado para ser presentado a un público del mundo del arte.', 'Dickie, The Art Circle (1984)'],
      ['Indiscernibles', 'Dos objetos que se ven iguales, uno obra de arte y el otro no, como las Brillo Box de Warhol y las cajas del supermercado.', 'Bordonaba sobre Danto (2016)'],
      ['Significado encarnado', 'Para Danto, lo que hace obra a un objeto: es «acerca de» algo y encarna un significado.', 'Danto, La transfiguración del lugar común (1981)']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (2024). <a href="https://www.cch.unam.mx/sites/default/files/programas2024/Filosofia_I_y_II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio 2024. Área Histórico-Social. Filosofía I-II</i></a> (Filosofía II, unidad 2: aprendizajes, temática «Concepciones sobre el arte y la obra de arte» y referencias, pp. 53-54).',
      'Adajian, T. (2024). <a href="https://plato.stanford.edu/entries/art-definition/" target="_blank" rel="noopener">«The Definition of Art»</a>. <i>Stanford Encyclopedia of Philosophy</i> (revisión del 30 de julio de 2024).',
      'Platón. <i>República</i>, libro X. <a href="https://pressbooks.library.torontomu.ca/republic/chapter/book-10/" target="_blank" rel="noopener">Versión inglesa en Pressbooks, Toronto Metropolitan University</a>. En el programa: Platón (2006). <i>Diálogos</i>. Gredos.',
      'Kant, I. <i>Critique of Judgement</i>, §46. <a href="https://www.faculty.umb.edu/gary_zabel/Courses/Art%20and%20Philosophy%20in%20SL%20and%20Other%20Virtual%20Worlds/Texts/k16j/part8b.html" target="_blank" rel="noopener">Versión inglesa de eBooks@Adelaide</a>. En el programa: Kant, I. (2014). <i>Crítica del juicio</i>. Gredos.',
      'Tolstói, L. <i>What Is Art?</i>, trad. de A. Maude, cap. V. <a href="https://standardebooks.org/ebooks/leo-tolstoy/what-is-art/aylmer-maude/text/chapter-5" target="_blank" rel="noopener">Standard Ebooks</a>. Fechas: Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/What_Is_Art%3F" target="_blank" rel="noopener">«What Is Art?»</a>.',
      'Bell, C. (1914). <i>Art</i>, «The Aesthetic Hypothesis». <a href="https://home.csulb.edu/~jvancamp/361r13.html" target="_blank" rel="noopener">Extracto de la Universidad Estatal de California en Long Beach</a>; Tate, <a href="https://www.tate.org.uk/art/art-terms/significant-form" target="_blank" rel="noopener">«Significant form»</a>.',
      'Wikipedia en inglés: <a href="https://en.wikipedia.org/wiki/Fountain_(Duchamp)" target="_blank" rel="noopener">«Fountain (Duchamp)»</a> y <a href="https://en.wikipedia.org/wiki/Arthur_Danto" target="_blank" rel="noopener">«Arthur Danto»</a>.',
      '«Brilliant Brillo». <a href="https://magazine.wellesley.edu/node/7476" target="_blank" rel="noopener"><i>Wellesley Magazine</i></a> (sobre la <i>Brillo Box</i> de 1964 del Davis Museum).',
      'Bordonaba, L. (2016, 5 de septiembre). <a href="https://laviedesidees.fr/Arthur-C-Danto-or-the-Duality-of-Worlds" target="_blank" rel="noopener">«Arthur C. Danto or the Duality of Worlds»</a>. <i>Books &amp; Ideas</i>. En el programa: Danto, A. (2010). <i>El fin del arte y otros textos</i>. Paidós.'
    ]
  });
})();
