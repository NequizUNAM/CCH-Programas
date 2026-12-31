/* TSF2-U1-T02 · 1.2 El ser humano como sujeto político (verificación 126)
   HERO: Hobbes · Locke · Pateman · Mills
   Fuentes comprobadas (sin inventar), leídas el 2026-12-31: programa 2024 de Temas Selectos de Filosofía II (unidad 1:
   aprendizajes y temática «El ser humano como sujeto político»); SEP, «Hobbes’s Moral and Political Philosophy»
   (Leviatán, 1651; condición de mera naturaleza sin autoridad común; guerra de todos contra todos; competencia, desconfianza
   y gloria; pacto entre los individuos y transferencia de derechos; soberanía por institución y por adquisición; derecho a
   defender la propia vida y fin de la obligación si el soberano no protege; la frase «solitary, poore, nasty, brutish, and
   short»); Wikipedia en inglés «Leviathan (Hobbes book)» (la frase está en la parte I; el frontispicio con un gigante
   coronado formado por más de trescientas personas); SEP, «Locke’s Political Philosophy» (Segundo tratado: 2.19 falta de un
   juez común; 2.135 preservar a la humanidad; 2.122 consentimiento expreso y tácito; 2.212-217 resistencia; 2.168
   «apelación al cielo»); Wikipedia en inglés «The Sexual Contract» (Pateman, Polity Press, 1988) y «The Racial Contract»
   (Mills, Cornell University Press, 1997); Wikipedia en inglés «Two Treatises of Government» (publicados sin firma en diciembre de 1689, portada de 1690).
   Las traducciones del inglés son de esta página. No se repite a Aristóteles (animal político: Filosofía I 1.3) ni a
   Rousseau (Filosofía I 1.6). Conserva saltos de línea LF. */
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
     Figura: del estado de naturaleza al poder político, según Hobbes o Locke. Tres etapas (naturaleza, pacto, poder) y,
     con la mirada crítica, una cuarta casilla: quiénes quedan fuera del pacto según Pateman y Mills.
     ====================================================================== */
  var AUT = {
    hobbes: { nombre: 'Hobbes', obra: 'Leviatán, 1651', k: '#B91C1C', tx: '#991B1B', pa: '#FEE2E2',
      nat: 'Sin autoridad común, cada quien juzga por sí mismo: guerra de todos contra todos.',
      pac: 'Los individuos pactan entre sí y transfieren su derecho a un soberano, por miedo.',
      pod: 'Soberano absoluto. Límite: cada quien conserva el derecho a defender su vida.', alto: 2.4 },
    locke: { nombre: 'Locke', obra: 'Segundo tratado, 1689', k: '#1D4ED8', tx: '#1E40AF', pa: '#DBEAFE',
      nat: 'Falta un juez común con autoridad, pero rige la ley natural: preservar a la humanidad.',
      pac: 'Cada persona se vuelve miembro de la sociedad por su consentimiento expreso.',
      pod: 'Gobierno limitado. Si viola los derechos, el pueblo puede resistir y reemplazarlo.', alto: 1.3 }
  };
  var ETA = [
    { id: 'nat', nombre: 'Estado de naturaleza', k: '#047857' },
    { id: 'pac', nombre: 'Pacto', k: '#7C3AED' },
    { id: 'pod', nombre: 'Poder político', k: '#B45309' },
    { id: 'fue', nombre: 'Fuera del pacto', k: '#64748B' }
  ];
  var FUERA = 'Pateman (1988): el contrato original da libertad a los hombres y sujeción a las mujeres. Mills (1997): las teorías del contrato no fueron neutrales sobre la raza.';
  var LAB = { aut: 'hobbes', critica: false, sel: 'pod' };
  function txtDe(id) { var A = AUT[LAB.aut]; return id === 'fue' ? FUERA : A[id]; }
  function svgContrato(api) {
    var m = !!(api && api.movil), W = m ? 400 : 720, s = '', A = AUT[LAB.aut];
    var S = ETA.filter(function (e) { return e.id === LAB.sel; })[0] || ETA[2];
    if (S.id === 'fue' && !LAB.critica) S = ETA[2];
    s += T(W / 2, 30, 'Del estado de naturaleza al poder político', { s: m ? 16 : 18, c: '#334155' });
    s += T(W / 2, 54, 'Según ' + A.nombre + ' (' + A.obra + ')', { s: m ? 14 : 15, w: 800, c: A.tx });
    var pu = function (x, y, dx, dy) { return '<polygon points="' + x + ',' + y + ' ' + (x - 10 * dx - 6 * dy) + ',' + (y - 10 * dy + 6 * dx) + ' ' + (x - 10 * dx + 6 * dy) + ',' + (y - 10 * dy - 6 * dx) + '" fill="#475569"/>'; };
    var yFin;
    if (!m) {
      var bw = 200, bh = 120, y = 76, xs = [20, 260, 500];
      ETA.slice(0, 3).forEach(function (e, i) {
        var x = xs[i], act = e === S, ls = parte(A[e.id], 26);
        s += '<g data-id="' + e.id + '" style="cursor:pointer"><rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="12" fill="' + (act ? A.pa : '#FFFFFF') + '" stroke="' + e.k + '" stroke-width="' + (act ? 4 : 2) + '"/>';
        s += T(x + bw / 2, y + 24, e.nombre, { s: 14, w: 800, c: e.k });
        ls.slice(0, 4).forEach(function (l, j) { s += T(x + bw / 2, y + 48 + j * 18, l, { s: 12.5, w: 600, c: '#1E293B' }); });
        s += '</g>';
        if (i < 2) s += '<line x1="' + (x + bw + 4) + '" y1="' + (y + bh / 2) + '" x2="' + (x + bw + 34) + '" y2="' + (y + bh / 2) + '" stroke="#475569" stroke-width="2.5"/>' + pu(x + bw + 36, y + bh / 2, 1, 0);
      });
      yFin = y + bh + 14;
      if (LAB.critica) {
        var e3 = ETA[3], act3 = S === e3, l3 = parte(FUERA, 84);
        s += '<g data-id="fue" style="cursor:pointer"><rect x="20" y="' + yFin + '" width="680" height="' + (36 + l3.length * 18) + '" rx="12" fill="' + (act3 ? '#F1F5F9' : '#FFFFFF') + '" stroke="#64748B" stroke-width="' + (act3 ? 4 : 2) + '" stroke-dasharray="7 5"/>';
        s += T(360, yFin + 22, 'Fuera del pacto: la mirada crítica', { s: 14, w: 800, c: '#475569' });
        l3.forEach(function (l, j) { s += T(360, yFin + 42 + j * 18, l, { s: 12.5, w: 600, c: '#334155' }); });
        s += '</g>';
        yFin += 36 + l3.length * 18 + 14;
      }
    } else {
      var yy = 72, bh2 = 84;
      ETA.slice(0, 3).forEach(function (e, i) {
        var act = e === S, ls = parte(A[e.id], 44);
        s += '<g data-id="' + e.id + '" style="cursor:pointer"><rect x="16" y="' + yy + '" width="368" height="' + bh2 + '" rx="12" fill="' + (act ? A.pa : '#FFFFFF') + '" stroke="' + e.k + '" stroke-width="' + (act ? 4 : 2) + '"/>';
        s += T(30, yy + 22, e.nombre, { s: 14, w: 800, c: e.k, a: 'start' });
        ls.slice(0, 3).forEach(function (l, j) { s += T(30, yy + 44 + j * 17, l, { s: 13, w: 600, c: '#1E293B', a: 'start' }); });
        s += '</g>';
        yy += bh2;
        if (i < 2) { s += '<line x1="200" y1="' + (yy + 2) + '" x2="200" y2="' + (yy + 14) + '" stroke="#475569" stroke-width="2.5"/>' + pu(200, yy + 18, 0, 1); yy += 22; }
      });
      yFin = yy + 14;
      if (LAB.critica) {
        var l4 = parte(FUERA, 44), act4 = S === ETA[3];
        s += '<g data-id="fue" style="cursor:pointer"><rect x="16" y="' + yFin + '" width="368" height="' + (34 + l4.length * 17) + '" rx="12" fill="' + (act4 ? '#F1F5F9' : '#FFFFFF') + '" stroke="#64748B" stroke-width="' + (act4 ? 4 : 2) + '" stroke-dasharray="7 5"/>';
        s += T(30, yFin + 22, 'Fuera del pacto', { s: 14, w: 800, c: '#475569', a: 'start' });
        l4.forEach(function (l, j) { s += T(30, yFin + 42 + j * 17, l, { s: 13, w: 600, c: '#334155', a: 'start' }); });
        s += '</g>';
        yFin += 34 + l4.length * 17 + 14;
      }
    }
    var H = yFin + 4;
    var al = 'Según ' + A.nombre + ': estado de naturaleza: ' + A.nat + ' Pacto: ' + A.pac + ' Poder político: ' + A.pod + (LAB.critica ? ' Fuera del pacto: ' + FUERA : '');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: tres plataformas en fila; la del poder político es una columna cuya altura depende del autor (absoluto o limitado);
     con la mirada crítica aparece un bloque fuera de la fila */
  function escenaContrato(esc, M, api) {
    var RGB = M.color.rgb, d = {};
    esc.agrega(M.caja(9, 0.04, 6, { color: '#F8FAFC', arista: '#CBD5E1', pos: [0, -0.02, 0], selec: false, capa: -2 }));
    d.nat = M.caja(1.8, 1, 1.8, { id: 'nat', color: '#D1FAE5', arista: '#047857', pos: [-3, 0.2, -0.6], esc: [1, 0.4, 1] });
    d.pac = M.caja(1.8, 1, 1.8, { id: 'pac', color: '#EDE9FE', arista: '#7C3AED', pos: [0, 0.35, -0.6], esc: [1, 0.7, 1] });
    d.pod = M.caja(1.4, 1, 1.4, { id: 'pod', color: '#FEF3C7', arista: '#B45309', pos: [3, 1.2, -0.6], esc: [1, 2.4, 1] });
    d.fue = M.caja(1.4, 1, 1.4, { id: 'fue', color: '#F1F5F9', arista: '#64748B', pos: [0, 0.25, 2.1], esc: [1, 0.5, 1], alfa: 0 });
    ['nat', 'pac', 'pod', 'fue'].forEach(function (k) { esc.agrega(d[k]); });
    esc.agrega(M.etiqueta([-3, 1.2, -0.6], 'Naturaleza', { selec: false, etqColor: RGB('#047857'), etqTexto: '#065F46' }));
    esc.agrega(M.etiqueta([0, 1.5, -0.6], 'Pacto', { selec: false, etqColor: RGB('#7C3AED'), etqTexto: '#5B21B6' }));
    d.et = M.etiqueta([3, 3.0, -0.6], 'Poder', { selec: false, etqColor: RGB('#B45309'), etqTexto: '#92400E' });
    esc.agrega(d.et);
    d.pon = function (anima) {
      var A = AUT[LAB.aut], h = A.alto, o = { pos: [3, h / 2, -0.6], esc: [1, h, 1] };
      if (anima && !RMQ && esc.anima) esc.anima(d.pod, o, 320); else { d.pod.pos = o.pos; d.pod.esc = o.esc; }
      d.et.pos = [3, h + 0.6, -0.6];
      d.fue.alfa = LAB.critica ? 0.85 : 0;
    };
    d.pon(false);
    esc.datos = d;
  }
  function fijaC(anima) {
    var api = FIL.figs && FIL.figs.contrato; if (!api) return;
    if (api.redibuja2d) api.redibuja2d();
    if (api.esc && api.esc.datos) { api.esc.datos.pon(anima); api.esc.pide(); }
  }
  function selC(id, api) {
    if (!ETA.some(function (e) { return e.id === id; })) return;
    if (id === 'fue' && !LAB.critica) return;
    LAB.sel = id; if (api && api.redibuja2d) api.redibuja2d();
    var fb = document.getElementById('ct-fb'); if (fb) pintaFb(fb);
  }
  function modoC(m, api) { if (m === '3d' && api.esc && api.esc.datos) api.esc.datos.pon(false); }
  function pintaFb(fb) {
    var e = ETA.filter(function (x) { return x.id === LAB.sel; })[0];
    fb.innerHTML = '<b style="color:' + e.k + '">' + e.nombre + ':</b> ' + txtDe(e.id);
  }
  function labContrato(el) {
    el.innerHTML = '<div class="fil-pi"><fieldset><legend class="fs-6"><b>Elige al autor:</b></legend>' +
      '<div class="form-check form-check-inline"><input class="form-check-input" type="radio" name="ct-a" id="ct-h" value="hobbes" checked><label class="form-check-label" for="ct-h">Hobbes</label></div>' +
      '<div class="form-check form-check-inline"><input class="form-check-input" type="radio" name="ct-a" id="ct-l" value="locke"><label class="form-check-label" for="ct-l">Locke</label></div></fieldset>' +
      '<div class="form-check mt-2"><input class="form-check-input" type="checkbox" id="ct-c"><label class="form-check-label" for="ct-c">Mirada crítica: ¿quién quedó fuera del pacto?</label></div>' +
      '<div class="fil-pi__fb" id="ct-fb" aria-live="polite"></div></div>';
    var fb = el.querySelector('#ct-fb'), cc = el.querySelector('#ct-c');
    function pinta() {
      LAB.aut = el.querySelector('input[name="ct-a"]:checked').value; LAB.critica = cc.checked;
      if (LAB.sel === 'fue' && !LAB.critica) LAB.sel = 'pod';
      pintaFb(fb); fijaC(true);
    }
    el.querySelectorAll('input').forEach(function (i) { i.addEventListener('change', pinta); });
    FIL.labs = FIL.labs || {};
    FIL.labs.contrato = { estado: LAB, pon: function (a, c) { el.querySelector('input[value="' + a + '"]').checked = true; cc.checked = !!c; pinta(); } };
    pinta();
  }

  var AUTS = [
    { id: 'h', nombre: 'Hobbes', color: '#B91C1C' },
    { id: 'l', nombre: 'Locke', color: '#1D4ED8' }
  ];

  FIL.pagina({
    area: 'FIL', color: '#B91C1C',
    hero: { pregunta: '¿Por qué aceptamos que alguien nos gobierne?', deco: ['πόλις', '✦', '1651', '◇', '1689', '∴', '⚖', '☼'] },
    secciones: [
      {
        id: 'pregunta', nav: '1. La pregunta', apr: 1, titulo: '¿Qué hace político a un ser humano?', color: '#B91C1C',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: un mundo sin gobierno', h: ['Imagina que mañana desaparecen el gobierno, la policía y los tribunales. ¿Qué pasaría en tu colonia la primera semana?', 'Escribe tu respuesta: ¿crees que las personas cooperarían o pelearían?'] },
          { t: 'p', h: 'La segunda temática de la unidad es «El ser humano como sujeto político». Ser sujeto político es participar en las decisiones comunes y estar sujeto a un poder. Los filósofos del contrato social preguntaron por qué aceptamos ese poder: imaginaron un <b>estado de naturaleza</b> sin gobierno y un <b>pacto</b> que lo funda.' },
          { t: 'cita', txt: '1. Explica las características de la filosofía política, de la ciencia política y de la dimensión política del ser humano a través de la exposición de textos, escenarios y situaciones cotidianas propias de la filosofía política occidental y/o iberoamericana.', autor: 'Programa de Temas Selectos de Filosofía II (2024)', obra: 'Unidad 1. Filosofía política', ref: 'aprendizaje 1', nota: 'Aquí, la dimensión política del ser humano.' },
          { t: 'nota', k: 'dato', h: '<b>Lo que ya viste.</b> En Filosofía I estudiaste a Aristóteles, para quien el ser humano es por naturaleza un animal político (1.3), y a Rousseau y la voluntad general (1.6). Aquí la pregunta es por qué obedecemos.' }
        ]
      },
      {
        id: 'hobbes', nav: '2. Hobbes', apr: 1, titulo: 'Hobbes: el miedo y el soberano', color: '#B91C1C',
        bloques: [
          { t: 'p', h: 'Thomas Hobbes publicó <i>Leviatán</i> en 1651. Según la SEP, imaginó una «condición de mera naturaleza» donde nadie tiene autoridad para resolver los conflictos: cada quien juzga por sí mismo. Sin un poder común, eso se vuelve una guerra de todos contra todos.' },
          { t: 'cita', txt: '[…] la vida del hombre, solitaria, pobre, desagradable, brutal y breve.', autor: 'Thomas Hobbes', obra: 'Leviatán', ref: 'parte I (1651), citado en la SEP', nota: 'Traducción de esta página del inglés de 1651: «solitary, poore, nasty, brutish, and short».' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '🥇', tit: 'Competencia', tag: 'SEP', color: '#B45309', h: 'Por bienes escasos.' },
            { ico: '🛡', tit: 'Desconfianza', tag: 'SEP', color: '#1D4ED8', h: 'Miedo a que el otro ataque primero.' },
            { ico: '👑', tit: 'Gloria', tag: 'SEP', color: '#7C3AED', h: 'Gusto por dominar a otros.' }
          ] },
          { t: 'p', h: 'La salida es un <b>pacto</b>: los individuos acuerdan entre sí someterse a una autoridad común y le transfieren su derecho. El soberano tiene autoridad absoluta, pero según la SEP los súbditos conservan el derecho a defender su vida, y si el soberano deja de protegerlos, termina su obligación de obedecer. El frontispicio del libro muestra a un gigante coronado formado por más de trescientas personas.' }
        ]
      },
      {
        id: 'locke', nav: '3. Locke', apr: 1, titulo: 'Locke: el consentimiento y los límites', color: '#1D4ED8',
        bloques: [
          { t: 'p', h: 'John Locke publicó, sin firmar, los <i>Dos tratados sobre el gobierno</i> en diciembre de 1689 (la portada dice 1690). En el segundo tratado sostiene que lo que pone a las personas en estado de naturaleza es la falta de un juez común con autoridad (§19). Pero ese estado no es un caos sin reglas: rige una ley natural cuyo principio fundamental es preservar, en lo posible, a la humanidad (§135).' },
          { t: 'acordeon', items: [
            { tit: 'Consentimiento (§122)', h: 'Según la SEP, para Locke alguien se vuelve miembro pleno de la sociedad solo por un acto de consentimiento expreso. El consentimiento tácito, como usar los caminos de un país, explica las obligaciones de quienes solo residen ahí.' },
            { tit: 'Resistencia (§212-217)', h: 'Un gobierno que no protege los derechos ni el bien público puede ser resistido y reemplazado: el pueblo recupera la autoridad.' },
            { tit: 'Apelación al cielo (§168)', h: 'Cuando no hay juez humano que resuelva un conflicto, lo que queda es la «apelación al cielo».' }
          ] },
          { t: 'tabla', cab: ['', 'Hobbes', 'Locke'], filas: [
            ['Estado de naturaleza', 'Guerra de todos contra todos', 'Falta un juez, pero rige la ley natural'],
            ['Fundamento del poder', 'Pacto por miedo', 'Consentimiento'],
            ['Límite del poder', 'Defender la propia vida', 'Derechos; resistencia']
          ], pie: 'Síntesis de esta página a partir de la SEP.' }
        ]
      },
      {
        id: 'critica', nav: '4. ¿Quién firmó?', apr: 2, titulo: '¿Quién quedó fuera del pacto?', color: '#64748B',
        bloques: [
          { t: 'p', h: 'Si el poder se funda en un pacto, cabe preguntar quiénes lo firmaron. Dos obras del siglo XX respondieron que no todos.' },
          { t: 'cita', txt: 'El contrato original constituye la libertad de los hombres y la sujeción de las mujeres.', autor: 'Carole Pateman', obra: 'El contrato sexual', ref: 'Polity Press, 1988, citada en la Wikipedia en inglés', nota: 'Traducción de esta página.' },
          { t: 'p', h: 'En <i>El contrato racial</i> (Cornell University Press, 1997), Charles W. Mills sostuvo que las teorías del contrato de Hobbes, Locke, Rousseau y Kant no fueron neutrales sobre la raza: formaron un «contrato racial» que permitió a los blancos dominar a las personas no blancas.' },
          { t: 'nota', k: 'ojo', h: '<b>Piensa.</b> Hoy, ¿quiénes participan menos en las decisiones de tu comunidad? ¿Qué haría falta para que todos fueran sujetos políticos plenos?' }
        ]
      },
      {
        id: 'figura', nav: '5. Figura y laboratorio', apr: 1, titulo: 'Del estado de naturaleza al poder', color: '#047857',
        bloques: [
          { t: 'p', h: 'Elige al autor y una etapa en la figura. Marca la mirada crítica para ver quién quedó fuera. Con <b>2D | 3D</b>, la columna del poder es alta con Hobbes (absoluto) y baja con Locke (limitado).' },
          { t: 'fig', cfg: { id: 'contrato', titulo: 'Del estado de naturaleza al poder político', desc: 'Tres etapas según Hobbes o Locke, y quién quedó fuera del pacto según Pateman y Mills.',
            items: ETA.map(function (e) { return { id: e.id, nombre: e.nombre, color: e.k, info: '<p><b>' + e.nombre + '.</b></p>' }; }),
            svg: svgContrato, escena: escenaContrato, alSeleccionar: selC, alCambiarModo: modoC, inicial: 'pod',
            ayuda: 'Elige una etapa o cambia de autor en el laboratorio.',
            vista: { yaw: 0.35, pitch: 0.55, dist: 10, objetivo: [0, 0.8, 0], distMovil: 12, pitchMovil: 0.6, objetivoMovil: [0, 0.8, 0], autoGiro: 0, aspecto: 0.55, aspectoTableta: 0.65, aspectoMovil: 0.95 },
            pie: 'SEP: «Hobbes’s Moral and Political Philosophy» y «Locke’s Political Philosophy»; Wikipedia en inglés: «The Sexual Contract» y «The Racial Contract».' } },
          { t: 'lab', tit: 'Laboratorio: compara a los autores', h: 'Cambia de autor y activa la mirada crítica.', init: labContrato },
          { t: 'clasifica', tit: 'Laboratorio: ¿Hobbes o Locke?', h: 'Clasifica cada idea según el autor.', cats: AUTS, items: [
            { txt: 'Sin poder común, la vida es solitaria, pobre y breve.', cat: 'h', por: 'Leviatán, parte I.' },
            { txt: 'En el estado de naturaleza rige la ley natural.', cat: 'l', por: 'Preservar a la humanidad (§135).' },
            { txt: 'La autoridad del soberano es absoluta.', cat: 'h', por: 'Con el límite de la autodefensa.' },
            { txt: 'El pueblo puede reemplazar a un gobierno que viola los derechos.', cat: 'l', por: 'Resistencia (§212-217).' },
            { txt: 'La competencia, la desconfianza y la gloria causan conflicto.', cat: 'h', por: 'Según la SEP.' },
            { txt: 'Se es miembro pleno de la sociedad por consentimiento expreso.', cat: 'l', por: '§122.' }
          ] }
        ]
      },
      {
        id: 'aplica', nav: '6. Aplica', apr: 2, titulo: 'Tú como sujeto político', color: '#7C3AED',
        bloques: [
          { t: 'intenta', tit: 'Actividad final: el pacto del salón', h: ['En equipo, redacten tres reglas para su grupo como si fuera un pacto: ¿qué ceden y qué ganan?', 'Revisen con la mirada crítica: ¿alguien quedó fuera? Corrijan el pacto para incluirlo.'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Hobbes', q: 'Para Hobbes, ¿por qué los individuos pactan?', ops: ['Por miedo a la guerra de todos contra todos', 'Porque son buenos por naturaleza', 'Por mandato divino', 'Para ganar dinero'], ok: 0,
          porOps: ['Exacto: el pacto nace del miedo.', 'No es su punto de partida.', 'No en este argumento.', 'No.'],
          pasos: [['Fuente:', 'SEP, Hobbes.']] },
        { t: 'opcion', tema: 'Locke', q: 'Para Locke, ¿qué pone a las personas en estado de naturaleza?', ops: ['La falta de un juez común con autoridad', 'La falta de comida', 'La guerra', 'La ignorancia'], ok: 0,
          porOps: ['Exacto (§19).', 'No.', 'No es lo que define Locke.', 'No.'],
          pasos: [['Fuente:', 'SEP, Locke, §19.']] },
        { t: 'vf', tema: 'Fuentes', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'Leviatán se publicó en 1651.', v: true, por: 'En inglés; en latín, 1668.' },
          { txt: 'Para Hobbes, los súbditos nunca pueden defender su vida.', v: false, por: 'Conservan ese derecho.' },
          { txt: 'Locke admite resistir a un gobierno que viola los derechos.', v: true, por: '§212-217.' },
          { txt: 'Mills sostuvo que el contrato fue neutral sobre la raza.', v: false, por: 'Sostuvo lo contrario.' }
        ], pasos: [['Recuerda:', '1651; autodefensa; resistencia; contrato racial.']] },
        { t: 'relaciona', tema: 'Obras', q: 'Relaciona cada autor con su obra.', pares: [['Hobbes', 'Leviatán'], ['Locke', 'Segundo tratado'], ['Pateman', 'El contrato sexual'], ['Mills', 'El contrato racial']],
          pasos: [['Años:', '1651; 1689; 1988; 1997.']] },
        { t: 'ordena', tema: 'Historia', q: 'Ordena del 1 al 4, del más antiguo al más reciente.', mostrar: ['El contrato racial', 'Segundo tratado', 'El contrato sexual', 'Leviatán'], orden: [4, 2, 3, 1],
          pasos: [['Fechas:', '1651 → 1689 → 1988 → 1997.']] },
        { t: 'completa', tema: 'Conceptos', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Para Hobbes, sin poder común hay una guerra de todos contra ______.', r: ['todos'] },
          { l: 'Para Locke, el poder político se funda en el ______.', r: ['consentimiento'] },
          { l: 'Hobbes llamó a su libro ______.', r: ['leviatan', 'leviatán'] }
        ], pasos: [['Fuentes:', 'SEP.']] },
        { t: 'abierta', tema: 'Argumenta', q: '¿Quién tiene razón sobre el estado de naturaleza, Hobbes o Locke? Usa tu respuesta del inicio.', criterios: ['Expliqué la postura de Hobbes.', 'Expliqué la de Locke.', 'Usé mi ejemplo del inicio.', 'Mencioné la crítica de Pateman o Mills.'],
          por: 'Respuesta modelo: «Creo que Locke está más cerca: aun sin gobierno, muchas personas cooperarían porque reconocen que no hay que dañar a otros. Pero Hobbes acierta en que, sin un juez, los conflictos crecen. Por eso necesitamos un poder, pero limitado. Además, Pateman y Mills nos recuerdan revisar quién firmó el pacto: un poder legítimo debe incluir a todos.»' }
      ]
    },
    glosario: [
      ['Sujeto político', 'Persona que participa en las decisiones comunes y está sujeta a un poder.', 'Esta página'],
      ['Estado de naturaleza', 'Situación imaginada sin autoridad política común.', 'SEP, Hobbes y Locke'],
      ['Contrato social', 'Pacto con el que, según estas teorías, se funda el poder político.', 'SEP'],
      ['Soberano', 'Para Hobbes, la autoridad común a la que los individuos transfieren su derecho.', 'SEP, Hobbes'],
      ['Guerra de todos contra todos', 'Para Hobbes, la condición humana sin poder común.', 'SEP, Hobbes'],
      ['Leviatán', 'Obra de Hobbes de 1651; su frontispicio muestra a un gigante formado por personas.', 'Wikipedia en inglés'],
      ['Ley natural', 'Para Locke, rige en el estado de naturaleza; su principio es preservar a la humanidad.', 'SEP, Locke, §135'],
      ['Consentimiento', 'Para Locke, acto por el que alguien se vuelve miembro pleno de la sociedad.', 'SEP, Locke, §122'],
      ['Consentimiento tácito', 'Aceptación implícita, como usar los caminos de un país.', 'SEP, Locke'],
      ['Derecho de resistencia', 'Para Locke, el pueblo puede reemplazar a un gobierno que viola los derechos.', 'SEP, Locke'],
      ['Contrato sexual', 'Para Pateman, el pacto que da libertad a los hombres y sujeción a las mujeres.', 'Wikipedia en inglés'],
      ['Contrato racial', 'Para Mills, el pacto que permitió a los blancos dominar a las personas no blancas.', 'Wikipedia en inglés']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (julio de 2024). <i>Programas de Estudio 2024</i>, primera edición: Temas Selectos de Filosofía II, unidad 1 (aprendizajes y temática).',
      'Stanford Encyclopedia of Philosophy, <a href="https://plato.stanford.edu/entries/hobbes-moral/" target="_blank" rel="noopener">«Hobbes’s Moral and Political Philosophy»</a>, y Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Leviathan_(Hobbes_book)" target="_blank" rel="noopener">«Leviathan (Hobbes book)»</a>.',
      'Stanford Encyclopedia of Philosophy, <a href="https://plato.stanford.edu/entries/locke-political/" target="_blank" rel="noopener">«Locke’s Political Philosophy»</a>, y Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/Two_Treatises_of_Government" target="_blank" rel="noopener">«Two Treatises of Government»</a>.',
      'Wikipedia en inglés, <a href="https://en.wikipedia.org/wiki/The_Sexual_Contract" target="_blank" rel="noopener">«The Sexual Contract»</a> y <a href="https://en.wikipedia.org/wiki/The_Racial_Contract" target="_blank" rel="noopener">«The Racial Contract»</a>.'
    ]
  });
})();
