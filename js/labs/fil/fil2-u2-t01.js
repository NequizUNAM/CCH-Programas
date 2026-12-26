/* FIL2-U2-T01 · 2.1 Génesis e historicidad de la estética (verificación 123)
   HERO: Platón · Aristóteles · Tomás de Aquino · Baumgarten · Kant · Hegel · Benjamin
   Fuentes comprobadas (sin inventar): programa 2024 de Filosofía II (unidad 2: presentación, propósito, aprendizajes,
   temática y referencias; PDF oficial extraído con PHP); Wikipedia en español: «Estética» (etimología, filocalía,
   Baumgarten 1735 y 1750, Kant como sistematizador), «Alexander Gottlieb Baumgarten» (1714-1762; Meditaciones
   filosóficas sobre algunos asuntos relativos al poema, 1735; Estética inacabada, vol. 1 1750 y vol. 2 1758) y
   «Adolfo Sánchez Vázquez» (Algeciras 1915 - Ciudad de México 2011; exilio de 1939; Invitación a la estética, 1992);
   Wikipedia en inglés: «Alexander Gottlieb Baumgarten» («science of sensible knowledge»; «Aesthetices finis est
   perfectio cognitionis sensitivae»), «Four Dissertations» (Hume, 1757), «A Philosophical Enquiry into the Origin of
   Our Ideas of the Sublime and Beautiful» (Burke, 1757), «Lectures on Aesthetics» (Hegel: cursos de 1818 a 1829,
   compilación de Hotho de 1835, cita sobre el arte), «The Work of Art in the Age of Mechanical Reproduction»
   (Benjamin: escrito en 1935, publicado en 1936; aura) y «Arthur Danto» («The Artworld», 1964); Platón, Banquete
   (trad. inglesa de Jowett, Project Gutenberg 1600: los peldaños de Diotima); Aristóteles, Poética IV y VI (trad.
   inglesa de Butcher, Project Gutenberg 1974); Tomás de Aquino, Suma teológica I, q. 5, a. 4, ad 1 y q. 39, a. 8
   (New Advent); Kant, Crítica del juicio §5, §9, §17 y §22 (trad. inglesa de Bernard, Project Gutenberg 48433).
   Las traducciones al español de esas versiones inglesas son de esta página. Conserva saltos de línea LF. */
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
  function f1(x) { return (Math.round(x * 10) / 10).toString(); }
  function en3d(api) { return api.fig.getAttribute('data-modo') === '3d'; }

  /* ======================================================================
     Figura: la escalera de lo bello (Platón, Banquete 210a-212a). Diotima describe el ascenso en siete peldaños,
     de un cuerpo bello a lo bello en sí. Cada peldaño aparece cuando el laboratorio lo coloca en su lugar; los que
     faltan se ven grises, con «?», y no se pueden elegir (así la figura no revela el orden).
     Las citas son traducción de esta página de la versión inglesa de Jowett (Project Gutenberg 1600).
     ====================================================================== */
  var PEL = [
    { id: 'p1', nombre: 'Un cuerpo bello', k: '#B45309', tx: '#78350F', pa: '#FEF3C7', cita: 'amar primero una sola forma bella' },
    { id: 'p2', nombre: 'Todos los cuerpos bellos', k: '#C2410C', tx: '#7C2D12', pa: '#FFEDD5', cita: 'la belleza de cada forma es una y la misma' },
    { id: 'p3', nombre: 'La belleza de las almas', k: '#BE185D', tx: '#831843', pa: '#FCE7F3', cita: 'la belleza del alma es más digna de honra que la belleza de la forma exterior' },
    { id: 'p4', nombre: 'Instituciones y leyes', k: '#7C3AED', tx: '#5B21B6', pa: '#EDE9FE', cita: 'contemplar y ver la belleza de las instituciones y las leyes' },
    { id: 'p5', nombre: 'Las ciencias', k: '#1D4ED8', tx: '#1E3A8A', pa: '#DBEAFE', cita: 'después de las leyes y las instituciones pasará a las ciencias, para ver su belleza' },
    { id: 'p6', nombre: 'El vasto mar de lo bello', k: '#0F766E', tx: '#134E4A', pa: '#CCFBF1', cita: 'contemplar el vasto mar de la belleza, hasta que se le revela una sola ciencia: la ciencia de la belleza en todas partes' },
    { id: 'p7', nombre: 'Lo bello en sí', k: '#A16207', tx: '#713F12', pa: '#FEF08A', cita: 'la belleza absoluta, separada, simple y eterna, que sin disminuir ni aumentar se comunica a todas las demás cosas bellas' }
  ];
  var INFO_P = [
    '<p>Diotima empieza por la juventud: quien va bien guiado debe «amar primero una sola forma bella». Es el peldaño más bajo: la belleza de un solo cuerpo.</p>',
    '<p>Después advierte que la belleza de una forma es afín a la de otra, y que sería necio no reconocer que «la belleza de cada forma es una y la misma». Así pasa de un cuerpo a todos.</p>',
    '<p>En el siguiente grado considerará que «la belleza del alma es más digna de honra que la belleza de la forma exterior». Lo bello ya no es solo lo que se ve.</p>',
    '<p>Del alma pasa a lo común: se ve obligado a «contemplar y ver la belleza de las instituciones y las leyes».</p>',
    '<p>«Después de las leyes y las instituciones pasará a las ciencias, para ver su belleza»: el conocimiento también puede ser bello.</p>',
    '<p>Ya no ama la belleza de una sola cosa: mira «el vasto mar de la belleza», hasta que se le revela «una sola ciencia, que es la ciencia de la belleza en todas partes».</p>',
    '<p>En la cima percibe de pronto una naturaleza de belleza maravillosa: «eterna, que no nace ni perece, no crece ni mengua»; la belleza «absoluta, separada, simple y eterna», que se comunica a todas las cosas bellas sin cambiar.</p>'
  ];
  var LAB = { n: 0, nuevo: -1, orden: [3, 0, 5, 2, 6, 1, 4], errores: 0, todo: false };
  function geoP(m) { return m ? { W: 400, x0: 14, dx: 16, fila: 50, top: 66, fs: 16, mar: 14 } : { W: 720, x0: 40, dx: 44, fila: 46, top: 62, fs: 15, mar: 40 }; }
  function svgEscalera(api) {
    var m = !!(api && api.movil), G = geoP(m), W = G.W, s = '';
    s += T(W / 2, 28, 'La escalera de lo bello', { s: m ? 18 : 17, c: '#334155' });
    s += T(W / 2, 50, 'Platón, Banquete 210a-212a', { s: m ? 16 : 15, w: 600, c: '#475569' });
    PEL.forEach(function (p, i) {
      var y = G.top + (6 - i) * G.fila, x = G.x0 + i * G.dx, w = W - x - G.mar, h = G.fila - 8, ve = i < LAB.n;
      var o = '<g' + (ve ? ' data-id="' + p.id + '"' : '') + (ve && i === LAB.nuevo && !RMQ ? ' class="fil-pi__nueva"' : '') + '>';
      o += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + (ve ? p.pa : '#F1F5F9') + '" stroke="' + (ve ? p.k : '#94A3B8') + '" stroke-width="2"' + (ve ? '' : ' stroke-dasharray="6 4"') + '/>';
      if (ve && i === 6) o += '<rect x="' + (x - 3) + '" y="' + (y - 3) + '" width="' + (w + 6) + '" height="' + (h + 6) + '" rx="11" fill="none" stroke="#FACC15" stroke-width="2" opacity=".8"/>';
      o += '<circle cx="' + (x + 20) + '" cy="' + (y + h / 2) + '" r="13" fill="' + (ve ? p.k : '#CBD5E1') + '"/>';
      o += T(x + 20, y + h / 2 + 6, String(i + 1), { s: m ? 16 : 15, w: 800, c: ve ? '#FFFFFF' : '#334155' });
      var txt = ve ? p.nombre : '?', l = renglonesPx(txt, w - 56, G.fs, 700)[0];
      o += T(x + 42, y + h / 2 + 5, l, { s: G.fs, c: ve ? p.tx : '#475569', a: 'start' });
      s += o + '</g>';
    });
    var yS = G.top + 7 * G.fila + 6, txt = LAB.n === 7 ? 'De la belleza de un cuerpo a lo bello en sí: cada peldaño sirve para subir al siguiente.' : 'Ordena los peldaños en el laboratorio: cada uno aparece cuando lo colocas en su lugar (' + LAB.n + ' de 7).';
    var sw = W - 2 * (m ? 14 : 20), fsS = m ? 16 : 15, fl = renglonesPx(txt, sw - 28, fsS, 600), hS = 18 + 2 * (fsS + 5), lleno = LAB.n === 7;
    s += '<rect x="' + (m ? 14 : 20) + '" y="' + yS + '" width="' + sw + '" height="' + hS + '" rx="10" fill="' + (lleno ? '#FDEAEA' : '#FFFFFF') + '" stroke="' + (lleno ? '#C92A2A' : '#CBD5E1') + '" stroke-width="2"/>';
    var y0 = yS + 24 + Math.round((2 - fl.length) * (fsS + 5) / 2);
    fl.forEach(function (l, j) { s += T(W / 2, y0 + j * (fsS + 5), l, { s: fsS, w: 600, c: lleno ? '#991B1B' : '#334155' }); });
    var H = yS + hS + 12;
    var al = 'Escalera de siete peldaños del Banquete de Platón. ' + PEL.map(function (p, i) { return 'Peldaño ' + (i + 1) + ': ' + (i < LAB.n ? p.nombre : 'sin colocar'); }).join('. ') + '. ' + txt;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: siete cajas que suben como una escalera; en la cima, una esfera dorada que emite luz (lo bello en sí). Etiquetas con el número.
     Los peldaños sin colocar son grises, con «?», y no se pueden elegir; al colocarlos suben desde el piso. */
  var G3 = { paso: 0.95, alto: 0.24, fondo: 1.5 };
  function escenaP(esc, M, api) {
    var RGB = M.color.rgb, d = { cajas: [], etq: [] };
    esc.agrega(M.caja(8.2, 0.04, 2.6, { color: '#F8FAFC', arista: '#CBD5E1', pos: [0, -0.02, 0], selec: false, capa: -2 }));
    PEL.forEach(function (p, i) {
      var h = (i + 1) * G3.alto, x = (i - 3) * G3.paso;
      var c = M.caja(G3.paso * 0.96, h, G3.fondo, { id: p.id, color: '#E2E8F0', arista: '#94A3B8', pos: [x, h / 2, 0] });
      c._h = h; c._x = x; d.cajas.push(c); esc.agrega(c);
      var e = M.etiqueta([x, h + 0.28, G3.fondo / 2], '?', { id: p.id, etqColor: RGB('#94A3B8'), etqTexto: '#334155' });
      d.etq.push(e); esc.agrega(e);
    });
    d.sol = M.esfera(0.32, 14, 18, { id: 'p7', color: '#FDE047', arista: '#A16207', emite: 0.7, pos: [3 * G3.paso, 7 * G3.alto + 0.55, 0], visible: false });
    esc.agrega(d.sol);
    d.pon = function () {
      PEL.forEach(function (p, i) {
        var c = d.cajas[i], e = d.etq[i], ve = i < LAB.n;
        c.color = RGB(ve ? p.pa : '#E2E8F0'); c.arista = RGB(ve ? p.k : '#94A3B8'); c.selec = ve; e.selec = ve;
        e.texto = ve ? (api.sel === p.id ? (i + 1) + '. ' + p.nombre : String(i + 1)) : '?'; e.etqColor = RGB(ve ? p.k : '#94A3B8'); e.etqTexto = ve ? p.tx : '#334155';
      });
      d.sol.visible = LAB.n === 7; d.sol.selec = LAB.n === 7;
    };
    d.corre = function (anima) {
      d.pon();
      var i = LAB.nuevo;
      if (anima !== false && en3d(api) && !RMQ && i >= 0 && i < LAB.n) {
        var c = d.cajas[i]; c.pos = [c._x, -c._h / 2, 0];
        esc.anima(c, { pos: [c._x, c._h / 2, 0] }, 650);
      } else d.cajas.forEach(function (c) { c.pos = [c._x, c._h / 2, 0]; });
      esc.pide();
    };
    d.corre(false);
    esc.datos = d;
  }
  function fijaP(anima) {
    var api = FIL.figs.escalera; if (!api) return;
    if (api.redibuja2d) api.redibuja2d();
    if (api.esc && api.esc.datos) api.esc.datos.corre(anima);
  }
  function modoP(m, api) { if (m === '3d' && api.esc && api.esc.datos) api.esc.datos.corre(false); }
  /* en 3D cada peldaño lleva solo su número; el elegido muestra también su nombre (así las etiquetas no se enciman) */
  function selP(id, api) { if (api.esc) { if (api.esc.datos) api.esc.datos.pon(); api.esc.pide(); } }
  function citasP() {
    if (!LAB.n) return '<p class="fil-di__na">Aquí aparecerá, peldaño por peldaño, lo que dice Diotima.</p>';
    return '<ol class="fil-pasos2">' + PEL.slice(0, LAB.n).map(function (p) { return '<li style="--k:' + p.k + ';--kp:' + p.pa + '"><b>' + p.nombre + '.</b> «' + p.cita + '».</li>'; }).join('') + '</ol>';
  }
  function labEscalera(el) {
    el.innerHTML = '<div class="fil-pi fil-ar"><p class="fil-ar__preg" aria-live="polite"></p><div class="fil-pi__ops" role="group" aria-label="Peldaños por ordenar"></div>' +
      '<div class="fil-pi__acc"><button type="button" class="btn-lab btn-lab--sec" data-a="todo">Mostrar la escalera completa</button><button type="button" class="btn-lab btn-lab--sec" data-a="reset">Reiniciar</button></div>' +
      '<div class="fil-pi__fb" aria-live="polite"></div><div class="fil-ar__calc"></div></div>';
    var ops = el.querySelector('.fil-pi__ops'), preg = el.querySelector('.fil-ar__preg'), fb = el.querySelector('.fil-pi__fb'), calc = el.querySelector('.fil-ar__calc');
    function pinta() {
      ops.innerHTML = LAB.orden.map(function (i) { var p = PEL[i], ya = i < LAB.n; return '<button type="button" class="fil-pi__op' + (ya ? ' bien' : '') + '" data-p="' + i + '" style="--k:' + p.k + '"' + (ya ? ' disabled' : '') + '>' + (ya ? (i + 1) + '. ' : '') + p.nombre + '</button>'; }).join('');
      preg.innerHTML = LAB.n < 7 ? '<b>Peldaño ' + (LAB.n + 1) + ' de 7.</b> ¿Cuál sigue en el ascenso que describe Diotima? Elige un botón.' : '<b>¡Escalera completa!</b> ' + (LAB.todo ? 'La mostraste completa; pulsa «Reiniciar» para intentarlo tú.' : 'La ordenaste con ' + LAB.errores + (LAB.errores === 1 ? ' error.' : ' errores.'));
      calc.innerHTML = citasP();
    }
    function elige(i) {
      if (i === LAB.n) {
        LAB.nuevo = i; LAB.n++;
        fb.innerHTML = '<b class="fil-ok">✓ Correcto.</b> ' + INFO_P[i].replace(/<\/?p>/g, '');
        fijaP(true); pinta();
        if (FIL.figs.escalera) FIL.figs.escalera.selecciona(PEL[i].id);
      } else {
        LAB.errores++;
        var b = ops.querySelector('[data-p="' + i + '"]'); if (b) { b.classList.add('mal'); setTimeout(function () { b.classList.remove('mal'); }, 900); }
        fb.innerHTML = '<b class="fil-no">✗ Aún no.</b> ' + (i > LAB.n ? '«' + PEL[i].nombre + '» va más arriba. ' : '') + 'Pista: el ascenso va de lo que se ve a lo que se piensa, y de lo particular a lo general: un cuerpo, todos los cuerpos, el alma, lo común, el saber.';
      }
    }
    function reinicia() {
      var a = [0, 1, 2, 3, 4, 5, 6];
      for (var k = a.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)), t = a[k]; a[k] = a[j]; a[j] = t; }
      LAB.orden = a; LAB.n = 0; LAB.nuevo = -1; LAB.errores = 0; LAB.todo = false; fb.innerHTML = '';
      if (FIL.figs.escalera) FIL.figs.escalera.selecciona(null);
      fijaP(false); pinta();
    }
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-p')) { if (!b.disabled) elige(+b.getAttribute('data-p')); }
      else if (b.getAttribute('data-a') === 'todo') { LAB.n = 7; LAB.nuevo = -1; LAB.todo = true; fb.innerHTML = 'Esta es la escalera completa. Revisa las citas de Diotima, abajo.'; fijaP(false); pinta(); }
      else if (b.getAttribute('data-a') === 'reset') reinicia();
    });
    FIL.labs = FIL.labs || {};
    FIL.labs.escalera = { estado: LAB, peldanos: PEL, elige: elige, reinicia: reinicia, pinta: pinta, geo: { g3: G3, g2d: geoP } };
    pinta();
  }

  var EPOCAS = [
    { id: 'ant', nombre: 'Antigüedad', color: '#B45309' },
    { id: 'med', nombre: 'Edad Media', color: '#7C3AED' },
    { id: 'mod', nombre: 'Siglo XVIII', color: '#1D4ED8' },
    { id: 'con', nombre: 'Siglos XIX y XX', color: '#0F766E' }
  ];

  FIL.pagina({
    area: 'FIL', color: '#BE185D',
    hero: { pregunta: '¿La estética trata solo del arte, o de todo lo que sentimos?', deco: ['αἴσθησις', 'καλόν', '✦', '¿?', 'μίμησις', '∴', 'φιλοκαλία', '◇'] },
    secciones: [
      {
        id: 'palabra', nav: '1. La palabra', apr: 1, titulo: 'De la sensación a una disciplina filosófica', color: '#BE185D',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: tres preguntas', h: 'Responde en dos o tres renglones cada una: ¿Qué te viene a la mente con la palabra «estética»? ¿Puede ser bello algo que no es arte, como un paisaje, una demostración o una buena acción? ¿Lo bello está en las cosas o en quien las mira? Al terminar la página, vuelve a leer lo que escribiste.' },
          { t: 'p', h: 'La segunda unidad de Filosofía II es una introducción a la estética. Su presentación en el programa empieza por decir de qué se ocupa:' },
          { t: 'cita', txt: 'La Estética es una disciplina filosófica en la que se reflexiona sobre la sensibilidad, la imaginación, las emociones y la percepción.', autor: 'CCH-UNAM', obra: 'Programas de Estudio 2024. Filosofía I-II', ref: 'Filosofía II, unidad 2, presentación (p. 47)' },
          { t: 'h', h: 'Una palabra griega' },
          { t: 'p', h: 'Según la Wikipedia en español, «el término estética proviene del griego αἴσθησις (aísthêsis), “sensación”». El adjetivo <i>aisthetikós</i> significa «susceptible a ser percibido por los sentidos», y viene de <i>aisthánesthai</i>, «percibir». Por eso la estética no empieza con el arte, sino con la sensibilidad: con lo que vemos, oímos y sentimos.' },
          { t: 'nota', k: 'dato', h: '<b>Antes de la palabra, el amor a lo bello.</b> La misma fuente explica que los antiguos griegos tenían un vocablo equiparable al actual concepto de estética: φιλοκαλία (filocalía), «amor a la belleza».' },
          { t: 'h', h: 'Baumgarten pone el nombre' },
          { t: 'p', h: 'Alexander Gottlieb Baumgarten nació en Berlín el 17 de julio de 1714 y murió en Fráncfort del Óder el 27 de mayo de 1762. La Wikipedia en español cuenta que en sus <i>Meditaciones filosóficas sobre algunos asuntos relativos al poema</i> (1735) «introdujo por primera vez el término “estética”, con lo cual designó la ciencia que trata del conocimiento sensorial que llega a la aprehensión de lo bello». Después dedicó al conocimiento sensible su obra inacabada <i>Estética</i> (<i>Aesthetica</i>): el volumen 1 salió en 1750 y el 2 en 1758.' },
          { t: 'cita', txt: 'Aesthetices finis est perfectio cognitionis sensitivae.', autor: 'Alexander G. Baumgarten', obra: 'Aesthetica', ref: '1750', nota: 'Así la cita la Wikipedia en inglés: «el fin de la estética es la perfección del conocimiento sensible». La misma página resume su aporte como la estética entendida como «ciencia del conocimiento sensible».' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '👁', tit: 'Sensibilidad', tag: 'aísthesis', color: '#BE185D', h: 'La raíz griega habla de sensación y percepción: la estética estudia cómo conocemos y valoramos con los sentidos.' },
            { ico: '✦', tit: 'Belleza y arte', tag: 'Wikipedia', color: '#7C3AED', h: 'La estética es «la rama de la filosofía que estudia la esencia y la percepción de la belleza y el arte»; en sentido amplio, las experiencias y los juicios estéticos.' },
            { ico: '⚖', tit: 'Juicio', tag: 'Aprendizaje 2', color: '#1D4ED8', h: 'El programa pide elaborar juicios estéticos fundamentados en una postura crítica frente a lo sociocultural y lo artístico.' }
          ] },
          { t: 'cita', par: true, txt: 'Se podría decir que en Grecia nació la estética como concepto, mientras que con Baumgarten se convirtió en una rama de la filosofía.', autor: 'Wikipedia en español', obra: 'Estética', ref: 'sección «Historia»', nota: 'La misma sección añade que la historia de la estética, rigurosamente hablando, comenzaría con Baumgarten en el siglo XVIII, «sobre todo con la sistematización de esta disciplina realizada por Immanuel Kant».' }
        ]
      },
      {
        id: 'grecia', nav: '2. Grecia', apr: 1, titulo: 'Antes del nombre: Platón y Aristóteles', color: '#B45309',
        bloques: [
          { t: 'p', h: 'La palabra es del siglo XVIII, pero las preguntas son mucho más antiguas. La bibliografía del programa para el alumnado incluye los <i>Diálogos</i> de Platón y la <i>Poética</i> de Aristóteles.' },
          { t: 'h', h: 'Platón: subir por la escalera de lo bello' },
          { t: 'p', h: 'En el <i>Banquete</i>, Sócrates cuenta lo que le enseñó una sabia, Diotima: el amor a lo bello puede subir, peldaño por peldaño, desde la belleza de un cuerpo hasta lo bello en sí. Ella misma lo resume así:' },
          { t: 'cita', txt: 'Comenzar por las bellezas de la tierra y subir por causa de aquella otra belleza, usándolas solo como peldaños: de uno pasar a dos, y de dos a todas las formas bellas; de las formas bellas a las bellas prácticas, y de las bellas prácticas a las bellas nociones, hasta que de las bellas nociones llega a la noción de la belleza absoluta, y al fin conoce cuál es la esencia de lo bello.', autor: 'Platón', obra: 'Banquete', ref: 'discurso de Diotima (211c)', nota: 'Traducción de esta página a partir de la versión inglesa de B. Jowett (Project Gutenberg).' },
          { t: 'p', h: 'La figura muestra los siete peldaños que describe Diotima. Empiezan grises: colócalos en orden en el laboratorio y cada uno aparecerá en su lugar. Con el interruptor <b>2D | 3D</b> cambias a un modelo que puedes girar.' },
          { t: 'fig', cfg: { id: 'escalera', titulo: 'La escalera de lo bello', desc: 'Escalera de siete peldaños del Banquete de Platón: de un cuerpo bello a lo bello en sí. Los peldaños aparecen cuando el laboratorio los coloca en orden.', items: PEL.map(function (p, i) { return { id: p.id, nombre: p.nombre, color: p.k, info: INFO_P[i] }; }).sort(function (a, b) { return a.nombre < b.nombre ? -1 : 1; }), svg: svgEscalera, escena: escenaP, alSeleccionar: selP, alCambiarModo: modoP,
            ayuda: 'Los peldaños se pueden elegir cuando ya están en su lugar. La lista está en orden alfabético para no revelar el orden de la escalera.',
            vista: { yaw: 0.32, pitch: 0.34, dist: 8.4, objetivo: [0, 0.85, 0], distMovil: 9.4, pitchMovil: 0.36, objetivoMovil: [0.35, 0.85, 0], autoGiro: 0, aspecto: 0.56, aspectoTableta: 0.62, aspectoMovil: 0.85 },
            pie: 'Los nombres de los peldaños resumen el discurso de Diotima (Banquete 210a-212a); las citas son traducción de esta página de la versión inglesa de Jowett.' } },
          { t: 'lab', tit: 'Laboratorio: ordena la escalera', h: 'Los siete peldaños están revueltos. Elige el que sigue en el ascenso; si aciertas, aparece en la figura (en 2D y en 3D) y abajo se agrega lo que dice Diotima de él.', init: labEscalera },
          { t: 'h', h: 'Aristóteles: imitar y conmoverse' },
          { t: 'p', h: 'En la <i>Poética</i>, Aristóteles explica el origen de la poesía por la imitación (<i>mímesis</i>):' },
          { t: 'cita', txt: 'El instinto de imitación está implantado en el ser humano desde la infancia […] y no menos universal es el placer que se siente en las cosas imitadas.', autor: 'Aristóteles', obra: 'Poética', ref: 'cap. IV', nota: 'Traducción de esta página a partir de la versión inglesa de S. H. Butcher (Project Gutenberg).' },
          { t: 'cita', txt: 'La tragedia es, pues, la imitación de una acción seria, completa y de cierta magnitud […], en forma de acción y no de narración, que mediante la compasión y el temor logra la purgación propia de estas emociones.', autor: 'Aristóteles', obra: 'Poética', ref: 'cap. VI', nota: 'Traducción de esta página de la versión de Butcher. Esa «purgación» es la <i>catarsis</i>.' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '⇡', tit: 'Platón', tag: 'Banquete', color: '#B45309', h: 'Lo bello es una meta que se alcanza subiendo: de lo sensible a lo inteligible, de un cuerpo a lo bello en sí.' },
            { ico: '🎭', tit: 'Aristóteles', tag: 'Poética', color: '#C2410C', h: 'El arte imita, y imitar es natural al ser humano; la tragedia conmueve y purifica la compasión y el temor.' }
          ] }
        ]
      },
      {
        id: 'historia', nav: '3. Historia', apr: 2, titulo: 'Historicidad: cómo cambian las preguntas', color: '#1D4ED8',
        bloques: [
          { t: 'p', h: 'La estética tiene historia: cada época se pregunta de otra manera qué es lo bello, dónde está y para qué sirve el arte. La línea de tiempo reúne algunos momentos, con la fuente de cada dato.' },
          { t: 'linea', items: [
            { a: 's. IV a. C.', tit: 'Platón y Aristóteles', color: '#B45309', h: 'La escalera de lo bello en el <i>Banquete</i>; la imitación y la catarsis en la <i>Poética</i>.', tag: 'Grecia' },
            { a: 's. XIII', tit: 'Tomás de Aquino', color: '#7C3AED', h: 'La belleza se relaciona con la facultad de conocer: «bellas se llaman las cosas que agradan al ser vistas». Pide tres condiciones: integridad o perfección, proporción o armonía, y claridad o brillo.', tag: 'Suma teológica I, q. 5 y q. 39' },
            { a: '1735 y 1750', tit: 'Baumgarten', color: '#BE185D', h: 'Pone el nombre de «estética» a la ciencia del conocimiento sensible.', tag: 'Meditaciones; Aesthetica' },
            { a: '1757', tit: 'Hume y Burke', color: '#1D4ED8', h: 'Hume publica «Of the Standard of Taste» en sus <i>Cuatro disertaciones</i>: la diversidad del gusto viene del sentimiento y de una facultad crítica que se puede cultivar. Burke separa lo bello de lo sublime.', tag: 'Wikipedia en inglés' },
            { a: '1790', tit: 'Kant', color: '#1D4ED8', h: 'La <i>Crítica del juicio</i>: lo bello agrada sin interés y sin concepto. La Wikipedia en español lo presenta como quien sistematizó la disciplina.', tag: '§5, §9, §17 y §22' },
            { a: '1818-1829', tit: 'Hegel', color: '#0F766E', h: 'Imparte sus lecciones de estética en Heidelberg y Berlín; su alumno Heinrich Gustav Hotho las compila en 1835.', tag: 'Lecciones de estética' },
            { a: '1935-1936', tit: 'Walter Benjamin', color: '#0F766E', h: 'Escribe en 1935 «La obra de arte en la época de su reproductibilidad técnica», que se publica en 1936: la reproducción técnica devalúa el aura de la obra.', tag: 'Wikipedia en inglés' },
            { a: '1964', tit: 'Arthur Danto', color: '#0F766E', h: 'Publica «The Artworld» en <i>The Journal of Philosophy</i> y acuña el término «mundo del arte».', tag: 'Wikipedia en inglés' },
            { a: '1992', tit: 'Adolfo Sánchez Vázquez', color: '#C92A2A', h: 'Publica en México su <i>Invitación a la estética</i>, que el programa pide leer en la temática 2.2.', tag: 'Wikipedia en español' }
          ] },
          { t: 'h', h: 'Tres maneras de pensar lo bello en el siglo XVIII' },
          { t: 'tabla', cab: ['Autor', 'Obra', 'Idea central'], filas: [
            ['David Hume', '«Of the Standard of Taste» (1757)', 'Parte de la gran diversidad de los gustos, que tiene dos fuentes: el sentimiento, que varía naturalmente, y la facultad crítica, que se puede cultivar; describe las cualidades del buen crítico.'],
            ['Edmund Burke', '<i>Indagación filosófica sobre el origen de nuestras ideas de lo sublime y de lo bello</i> (1757)', 'Lo bello es lo bien formado y estéticamente agradable; lo sublime, lo que tiene el poder de someternos y destruirnos. La causa de lo sublime es el miedo, sobre todo a la muerte; la de lo bello, el amor.'],
            ['Immanuel Kant', '<i>Crítica del juicio</i> (1790)', 'El gusto juzga por una satisfacción enteramente desinteresada; lo bello agrada universalmente, sin concepto.']
          ], pie: 'Hume y Burke, según la Wikipedia en inglés («Four Dissertations» y «A Philosophical Enquiry…»); Kant, traducción de esta página de la versión inglesa de Bernard.' },
          { t: 'h', h: 'Los cuatro momentos de lo bello en Kant' },
          { t: 'acordeon', items: [
            { tit: '1. Según la cualidad (§5)', h: '«Gusto es la facultad de juzgar un objeto, o un modo de representarlo, mediante una satisfacción o un descontento enteramente desinteresados. El objeto de semejante satisfacción se llama bello.»' },
            { tit: '2. Según la cantidad (§9)', h: '«Lo bello es lo que agrada universalmente, sin concepto.»' },
            { tit: '3. Según la relación (§17)', h: '«La belleza es la forma de la finalidad de un objeto, en cuanto se percibe en él sin la representación de un fin.»' },
            { tit: '4. Según la modalidad (§22)', h: '«Lo bello es lo que, sin concepto, se conoce como objeto de una satisfacción necesaria.»' }
          ] },
          { t: 'nota', k: 'tip', h: '<b>Fuente.</b> Las cuatro definiciones son las «explicaciones de lo bello» con que Kant cierra cada momento; traducción de esta página de la versión inglesa de J. H. Bernard (1914). El programa recomienda la <i>Crítica del juicio</i> (Gredos) y las <i>Observaciones sobre el sentimiento de lo bello y lo sublime</i>.' },
          { t: 'h', h: 'Hegel, Benjamin y Danto: el arte cambia de lugar' },
          { t: 'cita', txt: 'Para nosotros, el arte ya no cuenta como el modo más alto en que la verdad se procura existencia.', autor: 'G. W. F. Hegel', obra: 'Lecciones de estética', ref: 'citado en la Wikipedia en inglés', nota: 'Traducción de esta página. La misma fuente aclara que Hegel no declara en ningún lugar que el arte esté «muerto»: habla de su «disolución».' },
          { t: 'cita', txt: 'Incluso la reproducción más perfecta de una obra de arte carece de un elemento.', autor: 'Walter Benjamin', obra: 'La obra de arte en la época de su reproductibilidad técnica', ref: '1935-1936, citado en la Wikipedia en inglés', nota: 'Traducción de esta página. Ese elemento es el aura, que según la misma fuente deriva de la autenticidad (unicidad) y del lugar (físico y cultural) de la obra.' },
          { t: 'clasifica', tit: '¿De qué época es esta idea?', h: 'Clasifica cada idea (todas aparecen en esta página) según la época en que se formuló.', cats: EPOCAS, items: [
            { txt: 'Subir de la belleza de un cuerpo a lo bello en sí.', cat: 'ant', por: 'Es la escalera de Diotima, en el <i>Banquete</i> de Platón (s. IV a. C.).' },
            { txt: 'Bellas se llaman las cosas que agradan al ser vistas.', cat: 'med', por: 'Tomás de Aquino, <i>Suma teológica</i> (s. XIII).' },
            { txt: 'La estética es la ciencia del conocimiento sensible.', cat: 'mod', por: 'Baumgarten, 1735 y 1750.' },
            { txt: 'Lo sublime tiene el poder de someternos y destruirnos.', cat: 'mod', por: 'Burke, 1757 (según la Wikipedia en inglés).' },
            { txt: 'La reproducción técnica devalúa el aura de la obra de arte.', cat: 'con', por: 'Benjamin, 1935-1936.' },
            { txt: 'La tragedia purga la compasión y el temor.', cat: 'ant', por: 'Aristóteles, <i>Poética</i>, cap. VI.' }
          ] }
        ]
      },
      {
        id: 'vinculos', nav: '4. Vínculos', apr: 2, titulo: 'La estética y otras disciplinas', color: '#0F766E',
        bloques: [
          { t: 'p', h: 'La temática pide estudiar la estética también en su «vinculación con otras disciplinas». La presentación de la unidad, en el programa, señala varios vínculos:' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '⚖', tit: 'Ética', tag: 'Programa 2024', color: '#1D4ED8', h: 'La unidad busca formar el goce y el juicio estético «desde una perspectiva filosófica que vincule la Ética y la Estética». Los valores estéticos pesan en los debates sobre estereotipos o prejuicios raciales, sexistas o religiosos.' },
            { ico: '🧠', tit: 'Conocimiento', tag: 'Programa 2024', color: '#7C3AED', h: 'Ante una obra se puede preguntar por su carácter «estético, moral e incluso epistémico»: qué tipo de conocimiento comparte. Baumgarten ya hablaba de un conocimiento sensible.' },
            { ico: '🤖', tit: 'Tecnología', tag: 'Programa 2024', color: '#0F766E', h: 'La unidad da herramientas para problemas emergentes como «la influencia de la inteligencia artificial en campos como la música, el diseño o la escritura». Benjamin pensó la técnica de su tiempo: la fotografía y el cine.' },
            { ico: '🏛', tit: 'Arte, cultura e historia', tag: 'Programa 2024', color: '#B45309', h: 'El estudio de la estética completa saberes para comprender «el arte, la cultura, la historia, la naturaleza y las humanidades».' }
          ] },
          { t: 'h', h: 'Una voz desde México' },
          { t: 'p', h: 'Adolfo Sánchez Vázquez nació en Algeciras (Cádiz) el 17 de septiembre de 1915. En 1939, tras la caída de la Segunda República Española, se exilió en México con otros intelectuales, científicos y artistas; el refugio lo otorgó el gobierno de Lázaro Cárdenas. Se doctoró en Filosofía en la UNAM, donde impartió clases y llegó a ser profesor emérito. Murió en la Ciudad de México el 8 de julio de 2011 (Wikipedia en español).' },
          { t: 'p', h: 'Entre sus libros de estética están <i>Las ideas estéticas de Marx</i> (1965) y la <i>Invitación a la estética</i> (1992). La estrategia del programa para la temática 2.2 pide leer este último, capítulo por capítulo, para estudiar las categorías estéticas.' },
          { t: 'nota', k: 'tip', h: '<b>Para leer más.</b> La bibliografía del programa para el alumnado incluye, entre otros, la <i>Poética</i> de Aristóteles, los <i>Diálogos</i> de Platón, las dos obras de Kant citadas aquí, <i>La obra de arte en la época de su reproductibilidad técnica</i> de Benjamin, <i>Prosaica I. Estética cotidiana y juegos de la cultura</i> de Katya Mandoki y <i>Filosofía y poesía</i> de María Zambrano.' },
          { t: 'intenta', tit: 'Actividad final: tu primera ficha de estética', h: ['Elige algo que te parezca bello y que no sea una obra de arte: un paisaje, un objeto de tu casa, un gesto de alguien. Escribe una ficha con tres partes: (1) qué percibes con los sentidos (la <i>aísthesis</i>); (2) en qué peldaño de la escalera de Diotima lo pondrías y por qué; (3) si cumple las condiciones de Tomás de Aquino o si tu satisfacción es desinteresada, como pide Kant.', 'Por último, vuelve a leer tus respuestas del principio: ¿la estética trata solo del arte?'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'La palabra', q: '¿De qué palabra griega viene «estética»?', ops: ['<i>Aísthesis</i>: sensación', '<i>Éthos</i>: costumbre o carácter', '<i>Lógos</i>: palabra o razón', '<i>Kalós</i>: bello'], ok: 0,
          porOps: ['Exacto: «el término estética proviene del griego αἴσθησις (aísthêsis), “sensación”».', 'De <i>éthos</i> viene «ética».', 'De <i>lógos</i> viene «lógica».', '<i>Kalós</i> significa bello, pero no es la raíz de «estética»; el vocablo griego del amor a lo bello era <i>filocalía</i>.'],
          pasos: [['Etimología:', 'αἴσθησις, «sensación»; <i>aisthetikós</i>, «susceptible a ser percibido por los sentidos».']] },
        { t: 'opcion', tema: 'Baumgarten', q: '¿Quién introdujo el término «estética», y en qué obra?', ops: ['Baumgarten, en sus <i>Meditaciones filosóficas sobre algunos asuntos relativos al poema</i> (1735)', 'Kant, en la <i>Crítica del juicio</i> (1790)', 'Platón, en el <i>Banquete</i>', 'Hegel, en sus <i>Lecciones de estética</i>'], ok: 0,
          porOps: ['Exacto: ahí lo introdujo por primera vez; después escribió la <i>Aesthetica</i> (1750 y 1758).', 'Kant sistematizó la disciplina, pero el nombre ya existía.', 'Platón pensó lo bello, pero la palabra «estética» como disciplina es del siglo XVIII.', 'Las lecciones de Hegel son de 1818 a 1829.'],
          pasos: [['Dato:', 'Baumgarten (1714-1762), <i>Meditaciones</i> de 1735; <i>Aesthetica</i>, vol. 1 de 1750 y vol. 2 de 1758, inacabada.']] },
        { t: 'ordena', tema: 'Platón', q: 'Ordena del 1 al 7 los peldaños de la escalera de Diotima, del más bajo al más alto.', mostrar: ['Las ciencias', 'Un cuerpo bello', 'Lo bello en sí', 'La belleza de las almas', 'Instituciones y leyes', 'Todos los cuerpos bellos', 'El vasto mar de lo bello'], orden: [5, 1, 7, 3, 4, 2, 6],
          pasos: [['Orden:', 'un cuerpo → todos los cuerpos → las almas → instituciones y leyes → las ciencias → el vasto mar de lo bello → lo bello en sí.'], ['Clave:', 'de lo que se ve a lo que se piensa, y de lo particular a lo general.']] },
        { t: 'relaciona', tema: 'Autores', q: 'Relaciona cada autor con su idea.', pares: [['Tomás de Aquino', 'Bellas son las cosas que agradan al ser vistas'], ['Kant', 'Lo bello agrada universalmente, sin concepto'], ['Burke', 'Lo sublime tiene el poder de someternos y destruirnos'], ['Benjamin', 'La reproducción técnica devalúa el aura de la obra']],
          pasos: [['Pista:', '<i>Suma teológica</i> (Aquino), <i>Crítica del juicio</i> §9 (Kant), <i>Indagación</i> de 1757 (Burke), ensayo de 1935-1936 (Benjamin).']] },
        { t: 'vf', tema: 'Historia', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'Baumgarten terminó su <i>Aesthetica</i> en un solo volumen.', v: false, por: 'Quedó inacabada, en dos volúmenes (1750 y 1758).' },
          { txt: 'Hegel declaró que el arte está «muerto».', v: false, por: 'Según la Wikipedia en inglés, no lo declara en ningún lugar: habla de su «disolución».' },
          { txt: 'Arthur Danto acuñó el término «mundo del arte» en 1964.', v: true, por: 'En «The Artworld», publicado en <i>The Journal of Philosophy</i>.' },
          { txt: 'Hume publicó «Of the Standard of Taste» en 1757, en sus <i>Cuatro disertaciones</i>.', v: true, por: 'Así lo dice la Wikipedia en inglés.' }
        ], pasos: [['Recuerda:', '<i>Aesthetica</i> inacabada; Hegel habla de «disolución»; Danto, 1964; Hume, 1757.']] },
        { t: 'completa', tema: 'Citas', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Kant: el gusto juzga por una satisfacción enteramente ______.', r: ['desinteresada', 'desinteresado', 'desinteresados'] },
          { l: 'Tomás de Aquino: la belleza pide integridad, proporción y ______.', r: ['claridad', 'brillo'] },
          { l: 'Aristóteles: la tragedia, mediante la compasión y el ______, logra la purgación de estas emociones.', r: ['temor', 'miedo'] }
        ], pasos: [['Kant:', '<i>Crítica del juicio</i>, §5.'], ['Aquino:', '<i>Suma teológica</i> I, q. 39, a. 8: integridad o perfección, proporción o armonía, claridad o brillo.'], ['Aristóteles:', '<i>Poética</i>, cap. VI: «pity and fear».']] },
        { t: 'clasifica', tema: 'Épocas', q: 'Clasifica cada autor según su época.', cats: EPOCAS, items: [
          { txt: 'Aristóteles', cat: 'ant' },
          { txt: 'Tomás de Aquino', cat: 'med' },
          { txt: 'Baumgarten', cat: 'mod' },
          { txt: 'Walter Benjamin', cat: 'con' }
        ], pasos: [['Fechas:', 'Aristóteles, s. IV a. C.; Aquino, s. XIII; Baumgarten, 1735 y 1750; Benjamin, 1935-1936.']] },
        { t: 'abierta', tema: 'Juicio', q: '¿La estética trata solo del arte? Responde con una postura y usa al menos dos fuentes de esta página.', criterios: ['Tomé una postura clara y la expliqué.', 'Usé la etimología (<i>aísthesis</i>) o la definición de Baumgarten con precisión.', 'Usé a otro autor de la página (Platón, Aquino, Kant, Burke o Benjamin) con precisión.', 'Di un ejemplo de algo bello que no sea una obra de arte, o expliqué por qué no lo hay.'],
          por: 'Respuesta modelo: «No. La palabra viene de <i>aísthesis</i>, sensación, y Baumgarten llamó estética a la ciencia del conocimiento sensible: no habla solo de cuadros o poemas. En la escalera de Diotima lo bello empieza en un cuerpo y sube hasta las leyes y las ciencias. Tomás de Aquino llama bellas a las cosas que agradan al ser vistas. Un atardecer o una demostración pueden ser bellos aunque nadie los haya hecho como arte. El arte es un campo central de la estética, pero no el único».' }
      ]
    },
    glosario: [
      ['Estética', 'Rama de la filosofía que estudia la esencia y la percepción de la belleza y el arte; en sentido amplio, las experiencias y los juicios estéticos.', 'Wikipedia, «Estética»'],
      ['<i>Aísthesis</i>', 'Palabra griega que significa «sensación»; de ella viene «estética».', 'Wikipedia, «Estética»'],
      ['Filocalía', 'Vocablo griego, «amor a la belleza», equiparable al actual concepto de estética.', 'Wikipedia, «Estética»'],
      ['Conocimiento sensible', 'Para Baumgarten, el que viene de los sentidos; la estética es su ciencia y su fin es perfeccionarlo.', 'Baumgarten, 1735 y 1750'],
      ['Escalera de Diotima', 'Ascenso del <i>Banquete</i>: de un cuerpo bello a todos, a las almas, a las instituciones y leyes, a las ciencias, al vasto mar de lo bello y a lo bello en sí.', 'Platón, Banquete 210a-212a'],
      ['Lo bello en sí', 'En el <i>Banquete</i>, la belleza absoluta, separada, simple y eterna, que se comunica a las cosas bellas sin cambiar.', 'Platón, Banquete'],
      ['Mímesis', 'Imitación; para Aristóteles, un instinto humano desde la infancia, y el placer en lo imitado es universal.', 'Aristóteles, Poética IV'],
      ['Catarsis', 'Purgación de la compasión y el temor que logra la tragedia.', 'Aristóteles, Poética VI'],
      ['Integridad, proporción y claridad', 'Las tres condiciones de la belleza según Tomás de Aquino.', 'Suma teológica I, q. 39, a. 8'],
      ['Gusto', 'Para Kant, la facultad de juzgar un objeto por una satisfacción o un descontento enteramente desinteresados.', 'Kant, Crítica del juicio, §5'],
      ['Lo sublime', 'Para Burke, lo que tiene el poder de someternos y destruirnos; su causa es el miedo, sobre todo a la muerte.', 'Wikipedia, «A Philosophical Enquiry…»'],
      ['Aura', 'En Benjamin, lo que la reproducción técnica devalúa: viene de la autenticidad (unicidad) y del lugar de la obra.', 'Wikipedia, «The Work of Art…»'],
      ['Mundo del arte', 'Término que acuñó Arthur Danto en «The Artworld» (1964).', 'Wikipedia, «Arthur Danto»']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (2024). <a href="https://www.cch.unam.mx/sites/default/files/programas2024/Filosofia_I_y_II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio 2024. Área Histórico-Social. Filosofía I-II</i></a> (Filosofía II, unidad 2: presentación, propósito, aprendizajes, temática «Introducción a la estética: génesis, historicidad y vinculación con otras disciplinas» y referencias).',
      'Wikipedia en español: <a href="https://es.wikipedia.org/wiki/Est%C3%A9tica" target="_blank" rel="noopener">«Estética»</a>, <a href="https://es.wikipedia.org/wiki/Alexander_Gottlieb_Baumgarten" target="_blank" rel="noopener">«Alexander Gottlieb Baumgarten»</a> y <a href="https://es.wikipedia.org/wiki/Adolfo_S%C3%A1nchez_V%C3%A1zquez" target="_blank" rel="noopener">«Adolfo Sánchez Vázquez»</a>.',
      'Wikipedia en inglés: <a href="https://en.wikipedia.org/wiki/Alexander_Gottlieb_Baumgarten" target="_blank" rel="noopener">«Alexander Gottlieb Baumgarten»</a>.',
      'Platón. <i>Symposium</i>, trad. de B. Jowett. <a href="https://www.gutenberg.org/ebooks/1600" target="_blank" rel="noopener">Project Gutenberg, eBook 1600</a>. En el programa: Platón (2006). <i>Diálogos</i>. Gredos.',
      'Aristóteles. <i>Poetics</i>, trad. de S. H. Butcher. <a href="https://www.gutenberg.org/ebooks/1974" target="_blank" rel="noopener">Project Gutenberg, eBook 1974</a>. En el programa: Aristóteles (2010). <i>Poética</i>. Gredos.',
      'Tomás de Aquino. <i>Summa Theologiae</i> I, <a href="https://www.newadvent.org/summa/1005.htm" target="_blank" rel="noopener">q. 5, a. 4, ad 1</a> y <a href="https://www.newadvent.org/summa/1039.htm" target="_blank" rel="noopener">q. 39, a. 8</a>. New Advent (trad. inglesa de los dominicos ingleses, 1920).',
      'Wikipedia en inglés: <a href="https://en.wikipedia.org/wiki/Four_Dissertations" target="_blank" rel="noopener">«Four Dissertations»</a> (Hume, 1757) y <a href="https://en.wikipedia.org/wiki/A_Philosophical_Enquiry_into_the_Origin_of_Our_Ideas_of_the_Sublime_and_Beautiful" target="_blank" rel="noopener">«A Philosophical Enquiry into the Origin of Our Ideas of the Sublime and Beautiful»</a> (Burke, 1757).',
      'Kant, I. <i>Critique of Judgement</i>, trad. de J. H. Bernard (1914), §5, §9, §17 y §22. <a href="https://www.gutenberg.org/ebooks/48433" target="_blank" rel="noopener">Project Gutenberg, eBook 48433</a>. En el programa: Kant, I. (2014). <i>Crítica del juicio</i>. Gredos.',
      'Wikipedia en inglés: <a href="https://en.wikipedia.org/wiki/Lectures_on_Aesthetics" target="_blank" rel="noopener">«Lectures on Aesthetics»</a> (Hegel), <a href="https://en.wikipedia.org/wiki/The_Work_of_Art_in_the_Age_of_Mechanical_Reproduction" target="_blank" rel="noopener">«The Work of Art in the Age of Mechanical Reproduction»</a> (Benjamin) y <a href="https://en.wikipedia.org/wiki/Arthur_Danto" target="_blank" rel="noopener">«Arthur Danto»</a>. En el programa: Benjamin, W. (2003). <i>La obra de arte en la época de su reproductibilidad técnica</i>. Ítaca.',
      'Sánchez Vázquez, A. (2007). <i>Invitación a la estética</i>. Grijalbo (en las referencias del programa para el alumnado).'
    ]
  });
})();
