/* FIL1-U2-T02 · 2.2 Elementos y estructura de los argumentos (verificación 121)
   HERO: Aristóteles · Bacon · Hume · Peirce · Whately · Wigmore · Toulmin · Hitchcock
   Fuentes comprobadas (sin inventar): Stanford Encyclopedia of Philosophy: «Informal Logic» (L. Groarke, rev. 2026: §2.1 y §3,
   forma estándar, premisas implícitas, entimemas, principio de caridad, tablas de componentes y diagramas; ejemplos 6, 7 y 11),
   «Argument and Argumentation» (C. Dutilh Novaes y M. Lewiński, rev. 2026: §1, §2.1-2.4 y §5.1) y «Propositions» (M. McGrath y
   D. Frank, rev. 2023); C. Plantin, «Layout of Argument (Toulmin)», Dictionnaire de l'argumentation (2021), con las páginas de
   S. Toulmin, The Uses of Argument (1958), cap. III; Wikipedia en inglés, «Stephen Toulmin».
   Programa: edición 2024, temática «Elementos y estructura de los argumentos» y su secuencia didáctica (preguntas detonadoras, video,
   qué es un argumento y sus elementos, organizador gráfico); Arnaz, Cornman y Toulmin vienen de la edición anterior del portal del CCH.
   Los ejemplos que no vienen de una fuente se marcan como ejemplos para practicar. La lógica del laboratorio de estructuras
   («o» para convergentes, «y» para enlazadas, cadena para la serie) se comprobó con PHP en todas las combinaciones, y el encuadre
   de las dos escenas 3D se calculó con PHP para 1280, 768 y 390 px. Conserva saltos de línea LF. */
(function () {
  'use strict';
  var T = FIL.svgTexto;
  var RMQ = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function n1(x) { return (Math.round(x * 10) / 10).toString(); }
  var HALO = ' paint-order="stroke" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round"';
  var SUB = ['₁', '₂', '₃'];
  /* parte un texto en renglones de a lo más n caracteres */
  function renglones(t, n) {
    var ws = String(t).split(' '), ls = [], l = '';
    ws.forEach(function (w) { if (l && (l + ' ' + w).length > n) { ls.push(l); l = w; } else l = l ? l + ' ' + w : w; });
    if (l) ls.push(l);
    return ls;
  }
  function peon(M, color, k) {
    var g = M.grupo([], { esc: k, selec: false });
    g.agrega(M.torno([[0, 0], [0.1, 0], [0.1, 0.025], [0.072, 0.05], [0.05, 0.19], [0.08, 0.22], [0.05, 0.25], [0, 0.25]], 10, { color: color }));
    g.agrega(M.esfera(0.065, 4, 8, { color: color, pos: [0, 0.31, 0] }));
    return g;
  }
  /* «fantasma»: la pieza se ve transparente, sin texto en sus caras ni etiqueta (todavía no aparece en el diálogo) */
  function fantasma(g, si) {
    g.cada(function (o) {
      if (o._a0 == null) o._a0 = o.alfa;
      o.alfa = si ? Math.min(o._a0, 0.16) : o._a0;
      if (o.ctexto && !o._tx0) o._tx0 = o.ctexto;
      if (o._tx0) o.ctexto = si ? null : o._tx0;
    });
    if (g._etq == null) g._etq = g.etiqueta || '';
    g.etiqueta = si ? '' : g._etq;
  }
  function opc(base, extra) { var o = {}, k; for (k in base) o[k] = base[k]; for (k in extra) o[k] = extra[k]; return o; }
  function cara4(t, c, alto) { return { textos: [null, null, null, null, t, null], textoColor: c, textoAlto: alto }; }

  /* ======================================================================
     Figura 1: tres maneras de sostener una conclusión (Groarke, «Informal Logic», SEP, §3.2).
     Convergentes: razones independientes. Enlazadas: solo apoyan juntas (signo +). En serie: conclusiones intermedias.
     ====================================================================== */
  var PL = { conv: [true, true, true], enl: [true, true], ser: [true, true], ult: 'conv' };
  var EJ_P = {
    conv: { nom: 'Convergentes', col: '#1D4ED8', c: 'Conviene llevar paraguas hoy.', p: ['El pronóstico anuncia lluvia.', 'El cielo está muy nublado.', 'Mucha gente salió con paraguas.'], src: 'Ejemplo para practicar.' },
    enl: { nom: 'Enlazadas', col: '#C2410C', c: 'George no puede ser el asesino.', p: ['El asesino era muy fuerte.', '[George no es muy fuerte.]'], src: 'Ejemplo 11 de la SEP («Informal Logic»); la premisa entre corchetes es implícita.' },
    ser: { nom: 'En serie', col: '#6D28D9', c: 'No puedo ir al cine esta noche.', p: ['Mañana hay examen de historia.', 'Esta noche debo estudiar.'], src: 'Ejemplo para practicar; la segunda es una conclusión intermedia.' }
  };
  function estado(k) {
    if (k === 'conv') { var n = PL.conv.filter(Boolean).length; return { ok: n > 0, n: n, de: 3 }; }
    if (k === 'enl') { var e = PL.enl.filter(Boolean).length; return { ok: e === 2, n: e, de: 2 }; }
    var c1 = PL.ser[0] && PL.ser[1];
    return { ok: c1, c1: c1, n: (PL.ser[0] ? 1 : 0) + (PL.ser[1] ? 1 : 0), de: 2 };
  }
  function textoEstado(k) {
    var e = estado(k);
    if (k === 'conv') return e.ok ? 'Apoyada por ' + e.n + ' de 3 razones' : 'Sin apoyo';
    if (k === 'enl') return e.ok ? 'Apoyada: las dos juntas' : (e.n ? 'Sin apoyo: falta una' : 'Sin apoyo: faltan las dos');
    if (!PL.ser[0]) return 'Sin apoyo: cayó P₁';
    return e.ok ? 'Apoyada a través de C₁' : 'Sin apoyo: cayó C₁';
  }
  var ITEMS_P = [
    { id: 'convergente', nombre: 'Convergentes', color: '#1D4ED8', info: '<p>Premisas <b>convergentes</b>: cada una es una razón independiente para aceptar la conclusión. Groarke (SEP) analiza así un argumento de Kretzmann sobre el filósofo medieval Guillermo de Sherwood: tres razones separadas para pensar que probablemente fue maestro en la Universidad de París.</p><p>Si se rechaza una, las demás siguen apoyando la conclusión.</p>' },
    { id: 'enlazada', nombre: 'Enlazadas', color: '#C2410C', info: '<p>Premisas <b>enlazadas</b>: se combinan para apoyar la conclusión con una sola inferencia; la apoyan <b>solo juntas</b>. En el diagrama se unen con un signo «+» (Groarke, SEP).</p><p>Ejemplo de la SEP: «El asesino era muy fuerte, así que George no puede ser el asesino», que supone [George no es muy fuerte].</p>' },
    { id: 'serie', nombre: 'En serie', color: '#6D28D9', info: '<p>Argumento <b>en serie</b>: una conclusión intermedia sirve de premisa para la siguiente. Según Groarke (SEP), los argumentos complejos suelen tener capas de inferencias que van de las premisas iniciales a conclusiones intermedias, hasta la conclusión «principal».</p><p>Basta un eslabón roto para que lo que está arriba se quede sin apoyo.</p>' },
    { id: 'conclusion', nombre: 'La conclusión', color: '#C92A2A', info: '<p>La <b>conclusión</b> es lo que las premisas apoyan; en los diagramas, las flechas van de las premisas a la conclusión (Groarke, SEP).</p><p>Si se queda sin apoyo no se vuelve falsa: solo significa que estas razones ya no la sostienen.</p>' }
  ];
  function circulo(x, y, r, txt, o) {
    return '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + r + '" fill="' + o.f + '" stroke="' + o.s + '" stroke-width="' + (o.sw || 2.2) + '"' + (o.dash ? ' stroke-dasharray="5 4"' : '') + '/>' +
      T(n1(x), n1(y + 6), txt, { s: o.ts || 17, c: o.tc });
  }
  function flecha2(x1, y1, x2, y2, on) {
    return '<line x1="' + n1(x1) + '" y1="' + n1(y1) + '" x2="' + n1(x2) + '" y2="' + n1(y2) + '" stroke="' + (on ? '#334155' : '#CBD5E1') + '" stroke-width="2.4"' + (on ? '' : ' stroke-dasharray="6 5"') + ' marker-end="url(#' + (on ? 'fil-pl-fl' : 'fil-pl-fg') + ')"/>';
  }
  function premisa2d(x, y, r, j, ok) {
    var s = circulo(x, y, r, String(j + 1), ok ? { f: '#DBEAFE', s: '#1D4ED8', tc: '#1E3A8A' } : { f: '#F8FAFC', s: '#94A3B8', tc: '#64748B', dash: true });
    if (!ok) s += T(n1(x + r * 0.72), n1(y - r * 0.62), '✗', { s: 15, c: '#C92A2A', extra: HALO });
    return s;
  }
  function conclusion2d(x, y, r, ok, k) {
    return '<g data-id="conclusion">' + circulo(x, y, r, 'C', ok ? { f: '#FDEAEA', s: '#C92A2A', tc: '#7F1D1D', sw: 2.8 } : { f: '#FFFFFF', s: '#94A3B8', tc: '#64748B', dash: true }) +
      '<title>Conclusión: ' + EJ_P[k].nom.toLowerCase() + '</title></g>';
  }
  /* una estructura: en PC va en columna (cx, y0 = 0); en celular, en renglón (y0 = 0, 228, 452) */
  function estructura2d(k, cx, y0, m) {
    var e = estado(k), ids = { conv: 'convergente', enl: 'enlazada', ser: 'serie' }, s = '', r = m ? 22 : 24, yC = y0 + (m ? 86 : 104), yP = y0 + (m ? 186 : 282);
    s += '<g data-id="' + ids[k] + '">';
    s += T(cx, y0 + (m ? 22 : 30), EJ_P[k].nom, { s: 16, c: EJ_P[k].col });
    if (!m) s += T(cx, y0 + 50, { conv: 'cada razón basta sola', enl: 'solo apoyan juntas', ser: 'eslabón por eslabón' }[k], { s: 14, c: '#475569', w: 600 });
    s += T(cx, y0 + (m ? 44 : 372), (e.ok ? '✓ ' : '✗ ') + textoEstado(k), { s: 14, c: '#C92A2A' });
    if (k === 'conv') {
      [-72, 0, 72].forEach(function (dx, j) {
        var px = cx + dx * (m ? 1.05 : 1);
        s += flecha2(px, yP - r - 2, cx + dx * 0.32, yC + r + 6, PL.conv[j]) + premisa2d(px, yP, r, j, PL.conv[j]);
      });
    } else if (k === 'enl') {
      var yb = yP - r - 14;
      s += '<path d="M' + (cx - 50) + ' ' + (yP - r - 2) + ' V' + yb + ' H' + (cx + 50) + ' V' + (yP - r - 2) + '" fill="none" stroke="' + (e.ok ? '#C2410C' : '#CBD5E1') + '" stroke-width="2.4"' + (e.ok ? '' : ' stroke-dasharray="6 5"') + '/>';
      s += flecha2(cx, yb, cx, yC + r + 6, e.ok);
      s += premisa2d(cx - 50, yP, r, 0, PL.enl[0]) + premisa2d(cx + 50, yP, r, 1, PL.enl[1]) + T(cx, yP + 7, '+', { s: 22, c: '#C2410C' });
    } else {
      var y1 = y0 + (m ? 244 : 318), yc1 = y0 + (m ? 166 : 212), c1ok = PL.ser[0] && PL.ser[1];
      s += flecha2(cx, y1 - r - 2, cx, yc1 + r + 6, PL.ser[0]) + flecha2(cx, yc1 - r - 2, cx, yC + r + 6, c1ok);
      s += premisa2d(cx, y1, r, 0, PL.ser[0]);
      s += circulo(cx, yc1, r, 'C₁', c1ok ? { f: '#EDE9FE', s: '#6D28D9', tc: '#4C1D95', ts: 15 } : { f: '#F8FAFC', s: '#94A3B8', tc: '#64748B', ts: 15, dash: true });
      if (!PL.ser[1]) s += T(n1(cx + r * 0.72), n1(yc1 - r * 0.62), '✗', { s: 15, c: '#C92A2A', extra: HALO });
      s += T(cx + r + 8, yc1 + 5, 'intermedia', { s: 14, c: '#6D28D9', a: 'start', w: 600 });
    }
    s += '</g>' + conclusion2d(cx, yC, r + 4, e.ok, k);
    return s;
  }
  function svgPilares(api) {
    var m = !!(api && api.movil), W = m ? 360 : 720, H = m ? 730 : 400, s;
    /* en celular las tres estructuras van apiladas: sin el tope de 72vh para que la letra no se encoja */
    s = '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="Tres diagramas de argumento. Convergentes: ' + textoEstado('conv') + '. Enlazadas: ' + textoEstado('enl') + '. En serie: ' + textoEstado('ser') + '.">';
    s += '<defs><marker id="fil-pl-fl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#334155"/></marker>' +
      '<marker id="fil-pl-fg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#CBD5E1"/></marker></defs>';
    s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>';
    if (m) {
      s += '<line x1="16" y1="228" x2="344" y2="228" stroke="#E2E8F0" stroke-width="2"/><line x1="16" y1="452" x2="344" y2="452" stroke="#E2E8F0" stroke-width="2"/>';
      s += estructura2d('conv', 180, 0, true) + estructura2d('enl', 180, 228, true) + estructura2d('ser', 180, 452, true);
    } else {
      s += '<line x1="240" y1="20" x2="240" y2="384" stroke="#E2E8F0" stroke-width="2"/><line x1="480" y1="20" x2="480" y2="384" stroke="#E2E8F0" stroke-width="2"/>';
      s += estructura2d('conv', 120, 0, false) + estructura2d('enl', 360, 0, false) + estructura2d('ser', 600, 0, false);
    }
    return s + '</svg>';
  }
  /* 3D: losas (conclusiones) sostenidas por pilares (premisas); lo rechazado se cae. Encuadre calculado con PHP. */
  function escenaPilares(esc, M, api) {
    var m = !!(api && api.movil), d = { conv: [], enl: [] }, X = m ? [-2.0, 0, 2.0] : [-2.7, 0, 2.7];
    d.X = X;
    /* la base llega más atrás para que la losa de la serie, al caer, no se encime con P₁ (comprobado con PHP) */
    esc.agrega(M.caja(m ? 6.8 : 8.4, 0.1, 3.3, { color: '#F1F5F9', arista: '#CBD5E1', pos: [0, -0.05, -0.15], selec: false, capa: -1 }));
    function losa(x) {
      var g = M.grupo([], { id: 'conclusion', pos: [x, 1.45, 0] });
      g.agrega(M.caja(1.7, 0.2, 0.9, opc({ color: '#FCA5A5', arista: '#B91C1C' }, cara4('C', '#7F1D1D', 0.16))));
      esc.agrega(g); return g;
    }
    var azul = { color: '#BFDBFE', arista: '#1D4ED8' };
    /* convergentes: tres pilares; cada uno llega a la losa */
    var gc = M.grupo([], { id: 'convergente', etiqueta: 'Convergentes', etqPos: [X[0], 0.02, 1.5], etqColor: '#1D4ED8' });
    [-0.6, 0, 0.6].forEach(function (dx, j) {
      var pg = M.grupo([], { pos: [X[0] + dx, 0, 0] });
      pg.agrega(M.caja(0.32, 1.35, 0.32, opc(azul, opc(cara4('P' + SUB[j], '#1E3A8A', 0.22), { pos: [0, 0.675, 0] }))));
      gc.agrega(pg); d.conv.push(pg);
    });
    esc.agrega(gc); d.cConv = losa(X[0]);
    /* enlazadas: dos patas que se apoyan una en otra, unidas por un travesaño con el signo + */
    var ge = M.grupo([], { id: 'enlazada', etiqueta: 'Enlazadas', etqPos: [X[1], 0.02, 1.5], etqColor: '#C2410C' });
    [-1, 1].forEach(function (sg, j) {
      var pg = M.grupo([], { pos: [X[1] + sg * 0.56, 0, 0], rot: [0, 0, sg * 0.38] });
      pg.agrega(M.caja(0.26, 1.4, 0.32, opc(azul, opc(cara4('P' + SUB[j], '#1E3A8A', 0.2), { pos: [0, 0.7, 0] }))));
      ge.agrega(pg); d.enl.push(pg);
    });
    var tr = M.grupo([], { pos: [X[1], 0.66, 0] });
    tr.agrega(M.caja(0.62, 0.08, 0.14, { color: '#FDBA74', arista: '#C2410C' }),
      M.caja(0.3, 0.3, 0.06, opc({ color: '#FFEDD5', arista: '#C2410C', pos: [0, 0, 0.12] }, cara4('+', '#9A3412', 0.24))));
    ge.agrega(tr); d.trav = tr;
    esc.agrega(ge); d.cEnl = losa(X[1]);
    /* en serie: una torre; P₁ sostiene a C₁ y C₁ sostiene la conclusión. P₁ gira sobre su arista frontal inferior. */
    var gs = M.grupo([], { id: 'serie', etiqueta: 'En serie', etqPos: [X[2], 0.02, 1.5], etqColor: '#6D28D9' });
    var p1 = M.grupo([], { pos: [X[2], 0, 0.4] });
    p1.agrega(M.caja(0.95, 0.675, 0.8, opc(azul, opc(cara4('P₁', '#1E3A8A', 0.22), { pos: [0, 0.3375, -0.4] }))));
    var c1 = M.grupo([], { pos: [X[2], 1.0125, 0] });
    c1.agrega(M.caja(0.85, 0.675, 0.74, opc({ color: '#DDD6FE', arista: '#6D28D9' }, cara4('C₁', '#4C1D95', 0.22))));
    gs.agrega(p1, c1); esc.agrega(gs); d.p1 = p1; d.c1 = c1; d.cSer = losa(X[2]);
    /* Al caer, nada se encima: las posiciones se comprobaron con PHP (prueba de separación entre cajas) en las
       8 × 4 × 4 = 128 combinaciones, en PC y en celular. Lo rechazado cae y se vuelve tenue; lo que se queda sin apoyo cae. */
    d.fija = function (anima) {
      var ms = anima && !RMQ ? 650 : 0;
      function A(o, f) { esc.anima(o, f, ms); }
      function tenue(g, si) { g.cada(function (o) { if (o.tipo === 'malla') esc.anima(o, { alfa: si ? 0.42 : 1 }, ms); }); }
      /* un pilar rechazado cae hacia el frente y un poco hacia afuera */
      PL.conv.forEach(function (ok, j) { A(d.conv[j], { rot: ok ? [0, 0, 0] : [1.45, (j - 1) * 0.35, 0] }); tenue(d.conv[j], !ok); });
      var ec = estado('conv');
      A(d.cConv, { pos: ec.ok ? [X[0], 1.45, 0] : [X[0], 0.11, -0.75], rot: ec.ok ? [0, 0, 0] : [0, 0.25, 0] });
      /* enlazadas: la pata rechazada cae al frente; la aceptada se queda en pie, pero sola no sostiene la losa;
         el travesaño (+) queda plano en el piso */
      var en = estado('enl');
      d.enl.forEach(function (g, j) {
        var sg = j ? 1 : -1, ok = PL.enl[j];
        A(g, { rot: en.ok ? [0, 0, sg * 0.38] : (ok ? [0, 0, 0] : [1.4, 0, 0]) }); tenue(g, !ok);
      });
      A(d.trav, { pos: en.ok ? [X[1], 0.66, 0] : [X[1], 0.07, 0.75], rot: en.ok ? [0, 0, 0] : [-Math.PI / 2, 0, 0] });
      A(d.cEnl, { pos: en.ok ? [X[1], 1.45, 0] : [X[1], 0.11, -0.85], rot: en.ok ? [0, 0, 0] : [0, -0.12, 0] });
      /* en serie: P₁ rechazada cae al frente; C₁ sin apoyo (o rechazada) se vuelca a la derecha */
      var es = estado('ser');
      A(d.p1, { rot: PL.ser[0] ? [0, 0, 0] : [1.45, 0, 0] }); tenue(d.p1, !PL.ser[0]);
      A(d.c1, { pos: es.ok ? [X[2], 1.0125, 0] : [X[2] + 0.87, 0.425, 0.1], rot: es.ok ? [0, 0, 0] : [0, 0, -Math.PI / 2] }); tenue(d.c1, !PL.ser[1]);
      A(d.cSer, { pos: es.ok ? [X[2], 1.45, 0] : [X[2] - 0.15, 0.11, -1.0], rot: es.ok ? [0, 0, 0] : [0, 0.2, 0] });
      esc.pide();
    };
    d.fija(false);
    esc.datos = d;
  }
  function selPilares(id, api) { if (api.esc) api.esc.pide(); }
  /* Laboratorio: rechaza premisas y mira qué le pasa a cada conclusión (lógica comprobada con PHP) */
  function siNo(v) { return v ? '<span class="fil-cp">sí</span>' : '<span class="fil-cq">no</span>'; }
  function calculoPilares(k) {
    var e = estado(k), r = '<span class="fil-fr__res">' + (e.ok ? 'sí' : 'no') + '</span>', h = '<ol class="fil-pasos2">';
    if (k === 'conv') {
      h += '<li data-k="d"><b>Datos.</b> ' + PL.conv.map(function (v, j) { return 'P' + SUB[j] + ': ' + siNo(v); }).join(' · ') + ' (sí = la aceptas; no = la rechazas).</li>';
      h += '<li data-k="f"><b>Regla.</b> Son razones independientes: la conclusión queda apoyada si <b>al menos una</b> sigue en pie, como un «o»: <span class="fil-ln__f">¿C apoyada? = P₁ o P₂ o P₃</span></li>';
      h += '<li data-k="c"><b>Sustituye.</b> <span class="fil-ln__f">' + PL.conv.map(siNo).join(' o ') + ' = ' + r + '</span></li>';
      h += '<li data-k="r"><b>Resultado.</b> <span class="fil-fr__res">' + (e.ok ? 'La conclusión sigue apoyada por ' + e.n + ' de 3 razones.' : 'La conclusión se queda sin apoyo: rechazaste las tres razones.') + '</span></li>';
      h += '<li data-k="v"><b>Compara.</b> Si estas tres premisas estuvieran enlazadas, bastaría rechazar una para dejar la conclusión sin apoyo.</li>';
    } else if (k === 'enl') {
      h += '<li data-k="d"><b>Datos.</b> P₁: ' + siNo(PL.enl[0]) + ' · P₂: ' + siNo(PL.enl[1]) + '.</li>';
      h += '<li data-k="f"><b>Regla.</b> Las premisas enlazadas apoyan <b>solo juntas</b>, como un «y»: <span class="fil-ln__f">¿C apoyada? = P₁ y P₂</span></li>';
      h += '<li data-k="c"><b>Sustituye.</b> <span class="fil-ln__f">' + siNo(PL.enl[0]) + ' y ' + siNo(PL.enl[1]) + ' = ' + r + '</span></li>';
      h += '<li data-k="r"><b>Resultado.</b> <span class="fil-fr__res">' + (e.ok ? 'La conclusión queda apoyada: las dos premisas están en pie.' : 'La conclusión se queda sin apoyo: ' + (e.n ? 'una premisa sola no basta.' : 'rechazaste las dos premisas.')) + '</span></li>';
      h += '<li data-k="v"><b>Compara.</b> Con premisas convergentes, rechazar una no basta para dejar sin apoyo la conclusión.</li>';
    } else {
      var c1 = PL.ser[0] && PL.ser[1];
      h += '<li data-k="d"><b>Datos.</b> P₁: ' + siNo(PL.ser[0]) + ' · C₁ aceptada: ' + siNo(PL.ser[1]) + '.</li>';
      h += '<li data-k="f"><b>Regla.</b> Cada eslabón necesita al anterior: <span class="fil-ln__f">¿C₁ en pie? = P₁ y (aceptas C₁)</span> <span class="fil-ln__f">¿C apoyada? = ¿C₁ en pie?</span></li>';
      h += '<li data-k="c"><b>Sustituye.</b> <span class="fil-ln__f">¿C₁ en pie? = ' + siNo(PL.ser[0]) + ' y ' + siNo(PL.ser[1]) + ' = ' + siNo(c1) + '</span> <span class="fil-ln__f">¿C apoyada? = ' + r + '</span></li>';
      h += '<li data-k="r"><b>Resultado.</b> <span class="fil-fr__res">' + (c1 ? 'La conclusión queda apoyada a través de la conclusión intermedia.' : (PL.ser[0] ? 'Rechazaste C₁: la conclusión final se queda sin apoyo.' : 'Sin P₁, C₁ se cae y la conclusión final se queda sin apoyo.')) + '</span></li>';
      h += '<li data-k="v"><b>Compara.</b> En una cadena basta un eslabón roto para que todo lo de arriba se quede sin apoyo.</li>';
    }
    return h + '</ol>';
  }
  function labPilares(el) {
    var h = '<div class="fil-pl"><div class="fil-pl__grid">';
    ['conv', 'enl', 'ser'].forEach(function (k) {
      var ej = EJ_P[k];
      h += '<div class="fil-pl__e" style="--k:' + ej.col + '"><p class="fil-pl__t">' + ej.nom + '</p><p class="fil-pl__c"><b>C:</b> ' + ej.c + '</p><ul class="fil-pl__ps">' +
        ej.p.map(function (t, j) {
          var et = k === 'ser' && j === 1 ? 'C₁' : 'P' + SUB[j];
          return '<li><button type="button" class="fil-pl__p" data-k="' + k + '" data-j="' + j + '" aria-pressed="true"><b>' + et + '</b> ' + t + '<span class="visually-hidden"> (aceptada; pulsa para rechazarla)</span></button></li>';
        }).join('') + '</ul><p class="fil-pl__st" data-st="' + k + '" aria-live="polite"></p><p class="fil-pl__src">' + ej.src + '</p></div>';
    });
    h += '</div><div class="fil-ln__rs"><button type="button" class="btn-lab btn-lab--sec" data-pl="todo">Volver a aceptar todas</button></div><div class="fil-pl__calc" aria-live="polite"></div></div>';
    el.innerHTML = h;
    var calc = el.querySelector('.fil-pl__calc');
    function pinta() {
      [].forEach.call(el.querySelectorAll('.fil-pl__p'), function (b) {
        var v = PL[b.getAttribute('data-k')][+b.getAttribute('data-j')];
        b.setAttribute('aria-pressed', v ? 'true' : 'false'); b.classList.toggle('no', !v);
        b.querySelector('.visually-hidden').textContent = v ? ' (aceptada; pulsa para rechazarla)' : ' (rechazada; pulsa para aceptarla)';
      });
      [].forEach.call(el.querySelectorAll('[data-st]'), function (p) { var k = p.getAttribute('data-st'); p.textContent = textoEstado(k); p.classList.toggle('no', !estado(k).ok); });
      calc.innerHTML = '<p class="fil-ln__t">Cálculo para «' + EJ_P[PL.ult].nom + '»:</p>' + calculoPilares(PL.ult);
    }
    function aplica() {
      var api = FIL.figs.pilares;
      if (api) { if (api.redibuja2d) api.redibuja2d(); if (api.esc && api.esc.datos) api.esc.datos.fija(true); }
      pinta();
    }
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-pl')) { PL.conv = [true, true, true]; PL.enl = [true, true]; PL.ser = [true, true]; aplica(); return; }
      var k = b.getAttribute('data-k'), j = +b.getAttribute('data-j');
      PL[k][j] = !PL[k][j]; PL.ult = k; aplica();
    });
    FIL.labs = FIL.labs || {};
    FIL.labs.pilares = { estado: PL, estadoDe: estado, texto: textoEstado, pinta: pinta, aplica: aplica, calculo: calculoPilares };
    pinta();
  }

  /* ======================================================================
     Figura 2: el modelo de Toulmin como un puente (The Uses of Argument, 1958, cap. III, según C. Plantin).
     D y C son las orillas; la garantía W es el puente, el respaldo B su pilar, el calificador Q un letrero
     y la refutación R una pluma que se baja si se cumple la excepción. Harry cruza si la inferencia se sostiene.
     ====================================================================== */
  var TO = { paso: 5, gar: 'ley', exc: false };
  var TX = {
    pregunta: '¿De qué nacionalidad es Harry?',
    D: 'Harry nació en Bermudas.',
    C: 'Harry es súbdito británico.',
    W: 'Un hombre nacido en Bermudas generalmente será súbdito británico.',
    B: 'Las siguientes leyes y otras disposiciones legales…',
    Q: 'presumiblemente',
    R: 'Sus dos padres eran extranjeros, o Harry se naturalizó estadounidense.',
    W2: 'En Bermudas el clima puede ser incómodamente caluroso de fines de mayo a octubre, con una humedad especialmente alta.',
    C2: 'Harry sin duda sabe cómo comportarse en un clima subtropical húmedo.'
  };
  var ITEMS_T = [
    { id: 'datos', nombre: 'D · Datos', color: '#1D4ED8', info: '<p>Los <b>datos</b> son los hechos a los que se apela para apoyar la afirmación: «Harry nació en Bermudas». Responden a la pregunta «¿En qué te basas?» (Toulmin, p. 98, según Plantin).</p>' },
    { id: 'afirmacion', nombre: 'C · Afirmación', color: '#C92A2A', info: '<p>La <b>afirmación</b> (<i>claim</i>) es lo que se quiere establecer: «Harry es súbdito británico» (p. 99). Quien afirma algo queda comprometido a justificarlo si se le pide.</p>' },
    { id: 'garantia', nombre: 'W · Garantía', color: '#7C3AED', info: '<p>La <b>garantía</b> (<i>warrant</i>) es «alguna regla, principio o licencia de inferencia» que autoriza el paso de los datos a la afirmación: «Un hombre nacido en Bermudas será súbdito británico» (pp. 98-99). Responde a «¿Cómo llegas de ahí a eso?».</p><p>Plantin la compara con el <i>topos</i> de la retórica clásica: con otra garantía, los mismos datos llevan a otra afirmación.</p>' },
    { id: 'respaldo', nombre: 'B · Respaldo', color: '#C2410C', info: '<p>El <b>respaldo</b> (<i>backing</i>) hace aceptable la garantía cuando alguien duda de ella: «en virtud de las siguientes leyes y otras disposiciones legales…» (p. 105).</p>' },
    { id: 'calificador', nombre: 'Q · Calificador', color: '#BE185D', info: '<p>El <b>calificador modal</b> dice con qué fuerza se afirma: la afirmación es una presunción, verdadera solo «presumiblemente», no «necesariamente».</p><p>Según Plantin, no es un atenuante para quedar bien: es la huella de refutaciones reales.</p>' },
    { id: 'refutacion', nombre: 'R · Refutación', color: '#15803D', info: '<p>La <b>refutación</b> (<i>rebuttal</i>) dice las «circunstancias en que habría que dejar de lado la autoridad general de la garantía» (p. 101): a menos que sus dos padres fueran extranjeros o se haya naturalizado estadounidense (pp. 102-103).</p><p>Actívala en el laboratorio y mira cómo se baja la pluma.</p>' }
  ];
  /* caja del diagrama: su alto depende del número de renglones (así el texto nunca se sale) */
  function cajaT(id, x, y, w, n, letra, tit, txt, col, fondo, o) {
    o = o || {};
    var ls = renglones(txt, n), h = 58 + (ls.length - 1) * 18, s = '<g data-id="' + id + '">';
    if (o.fant) {
      s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="6 5"/>' +
        T(x + 14, y + 22, letra + ' · ' + tit, { s: 13.5, c: '#64748B', a: 'start' }) + T(x + w / 2, y + 46 + (ls.length - 1) * 9, '?', { s: 18, c: '#64748B' });
    } else {
      var g = !!o.gris;
      s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + (g ? '#F8FAFC' : fondo) + '" stroke="' + (g ? '#94A3B8' : col) + '" stroke-width="' + (o.grueso ? 3.4 : 2.2) + '"' + (g ? ' stroke-dasharray="6 5"' : '') + '/>';
      s += T(x + 14, y + 22, letra + ' · ' + tit, { s: 13.5, c: g ? '#64748B' : col, a: 'start' });
      s += ls.map(function (l, i) { return T(x + 14, y + 44 + i * 18, l, { s: 14, c: g ? '#64748B' : '#0F172A', a: 'start', w: 600 }); }).join('');
    }
    return { s: s + '</g>', h: h };
  }
  function pildoraQ(x, y, w, p) {
    return '<g data-id="calificador">' + (p >= 5 ? '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="26" rx="13" fill="#FCE7F3" stroke="#BE185D" stroke-width="2"/>' + T(x + w / 2, y + 18, 'Q · ' + TX.Q, { s: 14, c: '#9D174D' }) :
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="26" rx="13" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="6 5"/>' + T(x + w / 2, y + 18, 'Q · ?', { s: 14, c: '#64748B' })) + '</g>';
  }
  function layT(m, cl, p, ex) {
    var s = '', cOk = p >= 3 && !ex, W = m ? 360 : 720, y, H;
    var flecha = function (x1, y1, x2, y2) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (cOk ? '#334155' : '#CBD5E1') + '" stroke-width="2.6"' + (cOk ? '' : ' stroke-dasharray="6 5"') + ' marker-end="url(#' + (cOk ? 'fil-tu-fl' : 'fil-tu-fg') + ')"/>'; };
    var lin = function (x1, y1, x2, y2) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#94A3B8" stroke-width="2"/>'; };
    var con = function (x, yy, t, a) { return T(x, yy, t, { s: 14, c: '#475569', a: a || 'start', w: 600 }); };
    var tit = cl ? 'Los mismos datos, otra garantía' : (ex ? 'Se cumple la refutación: ya no se sigue C' : TX.pregunta);
    s += T(W / 2, 28, tit, { s: m ? 15 : 16, c: ex ? '#C92A2A' : '#334155' });
    var oC = { fant: p < 1, gris: ex }, oD = { fant: p < 2 }, oW = { fant: p < 3 }, oB = { fant: p < 4 }, oR = { fant: p < 5, grueso: ex };
    var lC = cl ? 'C′' : 'C', tC = cl ? 'Otra afirmación' : 'Afirmación', xC = cl ? TX.C2 : TX.C, xW = cl ? TX.W2 : TX.W, tR = ex ? 'Refutación: se cumple' : 'Refutación';
    if (!m) {
      var y1 = 50, bD = cajaT('datos', 16, y1, 206, 23, 'D', 'Datos', TX.D, '#1D4ED8', '#E7F1FB', oD), bC = cajaT('afirmacion', 498, y1, 206, 23, lC, tC, xC, '#C92A2A', '#FDEAEA', oC);
      var yA = y1 + 29, yW = yA + 44, bW = cajaT('garantia', 240, yW, 240, 27, 'W', 'Garantía', xW, '#7C3AED', '#EFEAFC', oW);
      s += flecha(222, yA, 496, yA) + con(254, yA - 9, 'así que', 'middle');
      s += lin(360, cl ? yA : yA + 13, 360, yW) + con(368, yA + 34, 'ya que');
      if (!cl) s += pildoraQ(290, yA - 13, 170, p);
      s += bD.s + bC.s + bW.s;
      H = Math.max(y1 + bC.h, yW + bW.h);
      if (!cl) {
        var yB = yW + bW.h + 26, bB = cajaT('respaldo', 240, yB, 240, 27, 'B', 'Respaldo', TX.B, '#C2410C', '#FFF4E0', oB);
        var yR = y1 + bC.h + 26, bR = cajaT('refutacion', 498, yR, 206, 23, 'R', tR, TX.R, '#15803D', '#E6F6EA', oR);
        s += lin(360, yW + bW.h, 360, yB) + con(368, yW + bW.h + 18, 'en virtud de') + lin(601, y1 + bC.h, 601, yR) + con(609, y1 + bC.h + 18, 'a menos que');
        s += bB.s + bR.s;
        H = Math.max(yB + bB.h, yR + bR.h);
      } else {
        s += T(360, yW + bW.h + 30, 'Plantin: otra garantía orienta los mismos datos hacia otra afirmación.', { s: 14, c: '#475569', w: 600 });
        H = yW + bW.h + 30;
      }
    } else {
      y = 44;
      var b1 = cajaT('datos', 20, y, 320, 38, 'D', 'Datos', TX.D, '#1D4ED8', '#E7F1FB', oD); s += b1.s; y += b1.h;
      s += flecha(60, y + 2, 60, y + 40) + con(72, y + 27, 'así que');
      if (!cl) s += pildoraQ(150, y + 9, 190, p);
      y += 44;
      var b2 = cajaT('afirmacion', 20, y, 320, 38, lC, tC, xC, '#C92A2A', '#FDEAEA', oC); s += b2.s; y += b2.h;
      s += lin(60, y, 60, y + 34) + con(72, y + 22, 'ya que'); y += 34;
      var b3 = cajaT('garantia', 20, y, 320, 38, 'W', 'Garantía', xW, '#7C3AED', '#EFEAFC', oW); s += b3.s; y += b3.h;
      if (!cl) {
        s += lin(60, y, 60, y + 34) + con(72, y + 22, 'en virtud de'); y += 34;
        var b4 = cajaT('respaldo', 20, y, 320, 38, 'B', 'Respaldo', TX.B, '#C2410C', '#FFF4E0', oB); s += b4.s; y += b4.h;
        s += lin(60, y, 60, y + 34) + con(72, y + 22, 'a menos que'); y += 34;
        var b5 = cajaT('refutacion', 20, y, 320, 38, 'R', tR, TX.R, '#15803D', '#E6F6EA', oR); s += b5.s; y += b5.h;
      } else {
        s += renglones('Plantin: otra garantía orienta los mismos datos hacia otra afirmación.', 42).map(function (l, i) { return T(180, y + 30 + i * 18, l, { s: 14, c: '#475569', w: 600 }); }).join('');
        y += 48;
      }
      H = y;
    }
    return { s: s, H: H + 16, W: W };
  }
  function svgToulmin(api) {
    var m = !!(api && api.movil), p = TO.paso, cl = TO.gar === 'clima', ex = TO.exc && !cl && p >= 5;
    var L = layT(m, cl, p, ex), H = Math.max(layT(m, false, 5, false).H, layT(m, true, 5, false).H);
    var al = cl ? 'Datos: ' + TX.D + ' Otra garantía: ' + TX.W2 + ' Otra afirmación: ' + TX.C2 :
      'Paso ' + p + ' de 5. ' + (p >= 2 ? 'Datos: ' + TX.D + ' ' : '') + (p >= 1 ? 'Afirmación: ' + TX.C + ' ' : '') + (p >= 3 ? 'Garantía: ' + TX.W + ' ' : '') + (p >= 4 ? 'Respaldo: ' + TX.B + ' ' : '') + (p >= 5 ? 'Calificador: presumiblemente. Refutación: ' + TX.R : '') + (ex ? ' Se cumple la refutación: ya no se sigue la afirmación.' : '');
    return '<svg viewBox="0 0 ' + L.W + ' ' + H + '" role="group" aria-label="Modelo de Toulmin. ' + al + '">' +
      '<defs><marker id="fil-tu-fl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#334155"/></marker>' +
      '<marker id="fil-tu-fg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#CBD5E1"/></marker></defs>' +
      '<rect x="0" y="0" width="' + L.W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + L.s + '</svg>';
  }
  /* 3D: dos orillas, un río, el puente de la garantía y Harry, que cruza si la inferencia se sostiene. Encuadre calculado con PHP. */
  function escenaToulmin(esc, M, api) {
    var m = !!(api && api.movil), a = m ? 1.3 : 1.65, L = a + 0.5, C2 = m ? [L - 0.15, -1.6] : [2.0, -1.75], d = { t0: null, a: a, L: L, C2: C2 };
    /* el puente gira sobre la orilla de los datos: Ry(+θ) lleva +x hacia −z; se alarga para llegar a la cara de C′ */
    var dx = (C2[0] - 0.5) + a, dz = C2[1];
    d.theta = Math.atan2(-dz, dx); d.largo = Math.sqrt(dx * dx + dz * dz); d.k = d.largo / (2 * a);
    d.fin = [-a + d.largo * Math.cos(d.theta), 0.8, -d.largo * Math.sin(d.theta)];
    esc.agrega(M.caja(2 * (L + 0.5) + 0.4, 0.2, 4.0, { color: '#DCFCE7', arista: '#86EFAC', pos: [0, -0.1, -0.6], selec: false, capa: -1 }));
    esc.agrega(M.caja(m ? 1.5 : 1.9, 0.03, 4.0, { color: '#7DD3FC', arista: '#38BDF8', pos: [0, 0.015, -0.6], selec: false, capa: -0.6 }));
    function pedestal(id, x, z, col, ar, letra, tc, etq, etqPos) {
      var g = M.grupo([], { id: id, etiqueta: etq, etqPos: etqPos, etqColor: ar });
      g.agrega(M.caja(1.0, 0.8, 0.9, opc({ color: col, arista: ar, pos: [x, 0.4, z] }, cara4(letra, tc, 0.34))));
      esc.agrega(g); return g;
    }
    /* en celular la etiqueta va más al frente para no tapar la letra de la cara (comprobado con PHP) */
    d.gD = pedestal('datos', -L, 0, '#BFDBFE', '#1D4ED8', 'D', '#1E3A8A', m ? 'D' : 'D · Datos', [-L, 0.05, m ? 1.2 : 0.75]);
    d.gC = pedestal('afirmacion', L, 0, '#FCA5A5', '#B91C1C', 'C', '#7F1D1D', m ? 'C' : 'C · Afirmación', [L, 0.05, m ? 1.2 : 0.75]);
    d.gC2 = pedestal('afirmacion', C2[0], C2[1], '#99F6E4', '#0F766E', 'C′', '#134E4A', m ? 'C′' : 'C′ · Otra afirmación', [C2[0], 0.05, C2[1] + 0.75]);
    /* la garantía: la cubierta y los barandales; el último poste de cada lado queda dentro del poste de la pluma */
    var gw = M.grupo([], { id: 'garantia', pos: [-a, 0.8, 0], esc: [1, 1, 1], etiqueta: m ? 'W' : 'W · Garantía', etqPos: [1.5 * a, 0.5, 0], etqColor: '#6D28D9' });
    gw.agrega(M.caja(2 * a, 0.1, 0.72, { color: '#C4B5FD', arista: '#6D28D9', pos: [a, -0.05, 0] }));
    [-0.34, 0.34].forEach(function (z) {
      gw.agrega(M.caja(2 * a, 0.04, 0.04, { color: '#A78BFA', pos: [a, 0.28, z] }));
      [0.1, 0.55 * a, a, 1.45 * a, 2 * a - 0.1].forEach(function (x) { gw.agrega(M.caja(0.04, 0.28, 0.04, { color: '#A78BFA', pos: [x, 0.14, z] })); });
    });
    esc.agrega(gw); d.gW = gw;
    /* el respaldo: el pilar bajo el centro del puente (llega justo a la cubierta, y = 0.7) */
    d.gB = M.grupo([], { id: 'respaldo', etiqueta: m ? 'B' : 'B · Respaldo', etqPos: [0, -0.02, 0.95], etqColor: '#C2410C' });
    d.gB.agrega(M.cilindro(0.22, 0.17, 0.7, 16, { color: '#FDBA74', arista: '#C2410C', pos: [0, 0.35, 0] }));
    esc.agrega(d.gB);
    /* el calificador: un letrero sobre un poste del barandal del frente */
    var xq = -0.45 * a;
    d.gQ = M.grupo([], { id: 'calificador', etiqueta: m ? 'Q' : 'Q · Calificador', etqPos: [xq, 1.8, 0.34], etqColor: '#BE185D' });
    d.gQ.agrega(M.cilindro(0.03, 0.03, 0.56, 8, { color: '#64748B', pos: [xq, 1.08, 0.34] }),
      M.caja(m ? 1.2 : 1.3, 0.3, 0.04, opc({ color: '#FFFFFF', arista: '#BE185D', plano: true, pos: [xq, 1.5, 0.34] }, cara4(TX.Q, '#9D174D', m ? 0.12 : 0.13))));
    esc.agrega(d.gQ);
    /* la refutación: una pluma entre los dos postes del final del puente; abierta apunta hacia arriba */
    var xr = a - 0.1;
    d.gR = M.grupo([], { id: 'refutacion', etiqueta: m ? 'R' : 'R · Refutación', etqPos: [xr, 2.15, 0], etqColor: '#15803D' });
    [-0.34, 0.34].forEach(function (z) { d.gR.agrega(M.cilindro(0.035, 0.035, 0.5, 8, { color: '#15803D', pos: [xr, 1.05, z] })); });
    d.brazo = M.grupo([], { pos: [xr, 1.22, 0.34], rot: [Math.PI / 2, 0, 0] });
    d.brazo.agrega(M.caja(0.06, 0.06, 0.68, { color: '#86EFAC', arista: '#15803D', pos: [0, 0, -0.34] }));
    d.gR.agrega(d.brazo); esc.agrega(d.gR);
    d.x0 = -L - 0.15;
    d.harry = M.grupo([peon(M, '#334155', 1.5)], { pos: [d.x0, 0.8, 0], etiqueta: 'Harry', etqPos: [0, 0.72, 0], etqColor: '#334155', selec: false });
    esc.agrega(d.harry);
    d.ruta = function () {
      var p = TO.paso, cl = TO.gar === 'clima', ini = [[d.x0, 0.8, 0]];
      if (p < 3) return ini;
      if (cl) return ini.concat([[-a, 0.8, 0], d.fin.slice(), [C2[0], 0.8, C2[1]]]);
      if (TO.exc && p >= 5) return ini.concat([[-a, 0.8, 0], [a - 0.4, 0.8, 0]]);
      return ini.concat([[-a, 0.8, 0], [a, 0.8, 0], [L, 0.8, 0]]);
    };
    d.camina = function (u) {
      var R = d.ruta(), tot = 0, i, ls = [];
      for (i = 1; i < R.length; i++) { var l = Math.sqrt(Math.pow(R[i][0] - R[i - 1][0], 2) + Math.pow(R[i][2] - R[i - 1][2], 2)); ls.push(l); tot += l; }
      var t = u * tot, q = R[0].slice();
      for (i = 1; i < R.length; i++) {
        if (t <= ls[i - 1] || i === R.length - 1) { var f = ls[i - 1] ? Math.min(1, t / ls[i - 1]) : 1; q = [R[i - 1][0] + (R[i][0] - R[i - 1][0]) * f, 0.8, R[i - 1][2] + (R[i][2] - R[i - 1][2]) * f]; break; }
        t -= ls[i - 1];
      }
      d.harry.pos = q;
    };
    d.fija = function () {
      var p = TO.paso, cl = TO.gar === 'clima', ex = TO.exc && !cl && p >= 5, ms = RMQ ? 0 : 600;
      fantasma(d.gC, cl || p < 1);
      d.gC2.visible = cl; fantasma(d.gC2, p < 1);
      fantasma(d.gD, p < 2); d.harry.visible = p >= 2;
      fantasma(d.gW, p < 3);
      d.gB.visible = !cl; fantasma(d.gB, p < 4);
      d.gQ.visible = !cl; fantasma(d.gQ, p < 5);
      d.gR.visible = !cl; fantasma(d.gR, p < 5);
      if (p >= 5) d.gR.etiqueta = ex ? (m ? 'R: ¡alto!' : 'R · Se cumple: ¡alto!') : (m ? 'R' : 'R · Refutación');
      esc.anima(d.gW, { rot: cl ? [0, d.theta, 0] : [0, 0, 0], esc: cl ? [d.k, 1, 1] : [1, 1, 1] }, ms);
      esc.anima(d.brazo, { rot: ex ? [0, 0, 0] : [Math.PI / 2, 0, 0] }, ms);
      d.t0 = null; d.camina(RMQ ? 1 : 0); esc.pide();
    };
    /* Harry camina 3.8 s, espera 1.4 s al final y vuelve a empezar */
    esc.cada(function (t) {
      if (RMQ) return;
      if (d.t0 === null) d.t0 = t;
      var u = Math.min(1, ((t - d.t0) % 5.2) / 3.8);
      d.camina(u * u * (3 - 2 * u));
    });
    d.fija();
    esc.datos = d;
  }
  function selToulmin(id, api) { if (api.esc) api.esc.pide(); }
  /* Laboratorio: el diálogo con quien cuestiona (Plantin, §1.2; traducción propia) */
  var DLG = [
    ['Un tercero', TX.pregunta],
    ['Quien argumenta', 'Harry es súbdito británico.'], ['Quien cuestiona', '¿En qué te basas?'],
    ['Quien argumenta', 'Harry nació en Bermudas.'], ['Quien cuestiona', '¿Cómo llegas de ahí a eso?'],
    ['Quien argumenta', 'Un hombre nacido en Bermudas será súbdito británico.'], ['Quien cuestiona', 'Supones que un hombre nacido en Bermudas puede considerarse súbdito británico; […] ¿por qué lo crees?'],
    ['Quien argumenta', 'Lo digo en virtud de las siguientes leyes y otras disposiciones legales: …'], ['Quien cuestiona', 'Pero hechos especiales pueden hacer de este caso una excepción a la regla, o uno en el que la ley solo puede aplicarse con ciertas salvedades.'],
    ['Quien argumenta', 'Mi afirmación es probablemente verdadera, en tanto no sepamos si sus dos padres eran extranjeros o si se naturalizó estadounidense.']
  ];
  var DLG2 = [['Datos', TX.D], ['Otra garantía', TX.W2], ['Otra afirmación', TX.C2]];
  var DLG3 = [['Quien cuestiona', 'Resulta que sus dos padres eran extranjeros.'], ['Quien argumenta', 'Entonces la garantía no se aplica a este caso: con estos datos ya no puedo concluir que Harry es súbdito británico.']];
  function calculoToulmin() {
    var p = TO.paso, cl = TO.gar === 'clima', ex = TO.exc && !cl && p >= 5, falta = '<i>(todavía no aparece)</i>';
    var h = '<ol class="fil-pasos2">';
    h += '<li data-k="d"><b>D · Datos.</b> ' + (p >= 2 || cl ? TX.D : falta) + '</li>';
    h += '<li data-k="f"><b>W · Garantía.</b> ' + (p >= 3 || cl ? (cl ? TX.W2 : TX.W) : falta) + '</li>';
    if (!cl) h += '<li data-k="c"><b>B · Respaldo.</b> ' + (p >= 4 ? 'En virtud de las siguientes leyes y otras disposiciones legales…' : falta) + '</li>';
    h += '<li data-k="r"><b>' + (cl ? 'C′ · Otra afirmación.' : 'Q y C · Afirmación.') + '</b> ' + (p < 1 && !cl ? falta : '<span class="fil-fr__res">' + (cl ? TX.C2 : (ex ? 'Ya no se sigue que Harry sea súbdito británico.' : (p >= 5 ? 'Presumiblemente, Harry es súbdito británico.' : TX.C))) + '</span>') + '</li>';
    if (!cl) h += '<li data-k="v"><b>R · Refutación.</b> ' + (p >= 5 ? (ex ? 'Se cumple: sus dos padres eran extranjeros. La autoridad de la garantía queda de lado (Toulmin, p. 101); por eso el calificador decía «presumiblemente».' : 'A menos que sus dos padres fueran extranjeros o se haya naturalizado estadounidense.') : falta) + '</li>';
    h += '</ol>';
    if (p >= 5 && !cl && !ex) h += '<p class="fil-tu__una"><b>En una sola oración (Toulmin, p. 103):</b> Harry nació en Bermudas; así que, <b>presumiblemente</b>, <span class="fil-fr__res">Harry es súbdito británico</span>, ya que un hombre nacido en Bermudas generalmente será súbdito británico, en virtud de las siguientes leyes y otras disposiciones legales…, a menos que sus dos padres fueran extranjeros o se haya naturalizado ciudadano estadounidense.</p>';
    if (cl) h += '<p class="fil-tu__una">Los datos son los mismos; cambió la garantía y, con ella, la afirmación. Plantin no da respaldo, calificador ni refutación para este ejemplo.</p>';
    return h;
  }
  function labToulmin(el) {
    el.innerHTML = '<div class="fil-tu"><div class="fil-ln__rs" role="group" aria-label="Diálogo"><button type="button" class="btn-lab" data-tu="sig">Siguiente pregunta</button><button type="button" class="btn-lab btn-lab--sec" data-tu="ini">Empezar de cero</button><button type="button" class="btn-lab btn-lab--sec" data-tu="todo">Ver todo</button></div>' +
      '<figure class="fil-dialogo fil-tu__dlg"><figcaption class="fil-dialogo__t"></figcaption><ol aria-live="polite"></ol><p class="fil-dialogo__ref">Diálogo según Plantin, §1.2 (traducción propia, con las páginas de Toulmin, 1958). La excepción que se activa abajo es una variante para practicar.</p></figure>' +
      '<p class="fil-ln__t">¿Y si…?</p><div class="fil-ln__rs" role="group" aria-label="Variantes"><button type="button" class="btn-lab btn-lab--sec" data-tg="clima" aria-pressed="false">Otra garantía: el clima de Bermudas</button><button type="button" class="btn-lab btn-lab--sec" data-tg="exc" aria-pressed="false">Sus dos padres eran extranjeros</button></div>' +
      '<p class="fil-ln__nota fil-tu__pista"></p><div class="fil-tu__calc" aria-live="polite"></div></div>';
    var ol = el.querySelector('.fil-tu__dlg ol'), cap = el.querySelector('.fil-dialogo__t'), calc = el.querySelector('.fil-tu__calc'), pista = el.querySelector('.fil-tu__pista');
    function pinta() {
      var p = TO.paso, cl = TO.gar === 'clima', ls;
      if (cl) { ls = DLG2; cap.textContent = 'Otra garantía (ejemplo de Plantin)'; }
      else { ls = DLG.slice(0, Math.min(DLG.length, 1 + 2 * p)); if (TO.exc && p >= 5) ls = ls.concat(DLG3); cap.textContent = 'Paso ' + p + ' de 5'; }
      ol.innerHTML = ls.map(function (l) { return '<li class="fil-dialogo__l' + (l[0] === 'Quien argumenta' ? ' fil-dialogo__l--b' : '') + '"><b>' + l[0] + '</b><span>' + l[1] + '</span></li>'; }).join('');
      el.querySelector('[data-tu="sig"]').disabled = cl || p >= 5;
      el.querySelector('[data-tu="todo"]').disabled = cl || p >= 5;
      el.querySelector('[data-tu="ini"]').disabled = cl;
      var bc = el.querySelector('[data-tg="clima"]'), be = el.querySelector('[data-tg="exc"]');
      bc.setAttribute('aria-pressed', cl ? 'true' : 'false');
      be.setAttribute('aria-pressed', TO.exc && !cl ? 'true' : 'false'); be.disabled = cl || p < 5;
      pista.textContent = cl ? 'Vuelve a tocar «Otra garantía» para regresar al ejemplo de Toulmin.' : (p < 5 ? 'Completa el diálogo para poder activar la excepción.' : '');
      calc.innerHTML = calculoToulmin();
    }
    function aplica() {
      var api = FIL.figs.puente;
      if (api) { if (api.redibuja2d) api.redibuja2d(); if (api.esc && api.esc.datos) api.esc.datos.fija(); }
      pinta();
    }
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !el.contains(b) || b.disabled) return;
      var a = b.getAttribute('data-tu'), g = b.getAttribute('data-tg');
      if (a === 'sig') TO.paso = Math.min(5, TO.paso + 1);
      else if (a === 'ini') { TO.paso = 0; TO.exc = false; }
      else if (a === 'todo') TO.paso = 5;
      else if (g === 'clima') { TO.gar = TO.gar === 'clima' ? 'ley' : 'clima'; TO.exc = false; if (TO.gar === 'clima') TO.paso = 5; }
      else if (g === 'exc') TO.exc = !TO.exc;
      else return;
      aplica();
    });
    FIL.labs = FIL.labs || {};
    FIL.labs.toulmin = { estado: TO, pinta: pinta, aplica: aplica, calculo: calculoToulmin, textos: TX, renglones: renglones, lay: layT };
    pinta();
  }

  /* ======================================================================
     Laboratorio: la premisa implícita (principio de caridad y premisa «lógicamente mínima», Groarke, SEP, §3.1)
     ====================================================================== */
  var ENTI = [
    { txt: 'El asesino era muy fuerte, así que George no puede ser el asesino.', src: 'Ejemplo 11 de la SEP («Informal Logic»).', p: 'El asesino era muy fuerte.', c: 'George no puede ser el asesino.', ops: [
      { t: 'George no es muy fuerte.', k: 'min', por: 'Es la premisa que propone la SEP: une la premisa con la conclusión y no afirma nada de más.' },
      { t: 'George nunca ha cometido un delito.', k: 'nada', por: 'La premisa habla de fuerza, y esta oración no dice nada sobre la fuerza de George.' },
      { t: 'George es la persona más débil de la ciudad.', k: 'fuerte', por: 'Sí conecta, pero afirma mucho más de lo necesario. En muchos casos, lo más caritativo es la premisa más débil que baste: la «lógicamente mínima».' }] },
    { txt: 'Las ballenas respiran aire, porque son mamíferos.', src: 'Ejemplo para practicar.', p: 'Las ballenas son mamíferos.', c: 'Las ballenas respiran aire.', ops: [
      { t: 'Todos los animales respiran aire.', k: 'fuerte', por: 'Dice más de lo necesario, y además es falsa: los peces toman el oxígeno disuelto en el agua.' },
      { t: 'Todos los mamíferos respiran aire.', k: 'min', por: 'Es justo lo que falta para pasar de «son mamíferos» a «respiran aire».' },
      { t: 'Las ballenas viven en el mar.', k: 'nada', por: 'Es verdadera, pero no tiene que ver con respirar aire.' }] },
    { txt: 'No puedes entrar al concierto, porque no tienes boleto.', src: 'Ejemplo para practicar.', p: 'No tienes boleto.', c: 'No puedes entrar al concierto.', ops: [
      { t: 'El concierto empieza a las nueve.', k: 'nada', por: 'Habla del horario, no del boleto.' },
      { t: 'Sin boleto no se puede entrar a ningún lugar.', k: 'fuerte', por: 'Conecta, pero exagera: a muchos lugares se entra sin boleto.' },
      { t: 'Sin boleto no se puede entrar al concierto.', k: 'min', por: 'Es lo mínimo que hace falta para llegar a la conclusión.' }] }
  ];
  function labImplicita(el) {
    var h = '<div class="fil-im">';
    ENTI.forEach(function (e, i) {
      h += '<div class="fil-im__e" data-i="' + i + '"><p class="fil-im__a"><b>' + (i + 1) + '.</b> «' + e.txt + '»</p><p class="fil-im__src">' + e.src + '</p><div class="fil-im__ops" role="group" aria-label="Premisa implícita del argumento ' + (i + 1) + '">' +
        e.ops.map(function (o, j) { return '<button type="button" class="fil-im__op" data-i="' + i + '" data-o="' + j + '" aria-pressed="false">[' + o.t + ']</button>'; }).join('') +
        '</div><div class="fil-im__fb" aria-live="polite"></div></div>';
    });
    el.innerHTML = h + '<p class="fil-im__tot" aria-live="polite">Premisas implícitas encontradas: <b>0 de ' + ENTI.length + '</b>.</p></div>';
    var hechos = {};
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('.fil-im__op'); if (!b || !el.contains(b)) return;
      var i = +b.getAttribute('data-i'), j = +b.getAttribute('data-o'), e = ENTI[i], o = e.ops[j], caja = b.closest('.fil-im__e');
      [].forEach.call(caja.querySelectorAll('.fil-im__op'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); x.classList.remove('ok', 'mal'); });
      b.classList.add(o.k === 'min' ? 'ok' : 'mal');
      hechos[i] = o.k === 'min';
      caja.querySelector('.fil-im__fb').innerHTML = o.k === 'min' ?
        '<p><b class="fil-ok">✓ Correcto.</b> ' + o.por + '</p><ul class="fil-ar__std"><li><b>Premisa:</b> ' + e.p + '</li><li><b>Premisa implícita:</b> [' + o.t + ']</li><li class="c"><b>Conclusión:</b> ' + e.c + '</li></ul>' :
        '<p><b class="fil-no">' + (o.k === 'fuerte' ? '✗ Demasiado fuerte.' : '✗ No conecta.') + '</b> ' + o.por + '</p>';
      var n = Object.keys(hechos).filter(function (k) { return hechos[k]; }).length;
      el.querySelector('.fil-im__tot').innerHTML = 'Premisas implícitas encontradas: <b>' + n + ' de ' + ENTI.length + '</b>.';
    });
    FIL.labs = FIL.labs || {};
    FIL.labs.implicita = { datos: ENTI };
  }

  /* ======================================================================
     Categorías de los clasificadores
     ====================================================================== */
  var CATS_TI = [{ id: 'ded', nombre: 'Deductivo', color: '#1D4ED8' }, { id: 'ind', nombre: 'Inductivo', color: '#0F766E' }, { id: 'abd', nombre: 'Abductivo', color: '#B45309' }, { id: 'ana', nombre: 'Analógico', color: '#7C3AED' }];
  var CATS_ES = [{ id: 'conv', nombre: 'Convergentes', color: '#1D4ED8' }, { id: 'enl', nombre: 'Enlazadas', color: '#C2410C' }, { id: 'ser', nombre: 'En serie', color: '#6D28D9' }];

  FIL.pagina({
    area: 'FIL', color: '#9A4A00',
    hero: { pregunta: '¿Cómo se sostiene un argumento?', deco: ['P₁', 'P₂', '+', '∴', 'D', 'W', 'C', '?'] },
    secciones: [
      {
        id: 'elementos', nav: '1. Elementos', apr: 1, titulo: 'Proposición, premisa y conclusión', color: '#1D4ED8',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: para abrir el tema', h: ['El programa propone empezar con dos preguntas: ¿Qué es la argumentación? ¿Por qué es importante dar argumentos?', 'También sugiere ver el video «Mars Aguirre deja la escuela» y preguntarse: ¿Te convenció el argumento? ¿Por qué?'] },
          { t: 'p', h: 'En el tema 2.1 viste que un argumento puede verse como una estructura en la que unas partes, las <b>premisas</b>, apoyan a otra, la <b>conclusión</b>, o como un acto de habla complejo: uno o más actos de proponer premisas, un acto de concluir y un indicador, dicho o implícito (Hitchcock 2007; Dutilh Novaes y Lewiński, SEP). Ahora toca ver de qué están hechas esas partes y cómo se acomodan.' },
          { t: 'h', h: 'Los cuatro conceptos básicos' },
          { t: 'p', h: 'El programa pide identificar qué es un argumento y los elementos que lo componen, y elaborar un organizador gráfico. Este es uno posible, con cuatro conceptos básicos:' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '◇', tit: 'Proposición', tag: 'lo que puede ser verdadero o falso', color: '#0F766E', h: 'La SEP la define como el <b>objeto compartible</b> de actitudes como creer o dudar, y el <b>portador primario de la verdad y la falsedad</b> (McGrath y Frank, «Propositions»). Si tú y yo creemos que Homero escribió la <i>Ilíada</i>, creemos lo mismo: esa proposición, que también puede afirmarse o ponerse en duda.' },
            { ico: 'P', tit: 'Premisa', tag: 'la razón', color: '#1D4ED8', h: 'Una proposición que se ofrece como razón para aceptar otra. Quien argumenta la afirma a favor de la conclusión (Dutilh Novaes y Lewiński, SEP).' },
            { ico: 'C', tit: 'Conclusión', tag: 'lo que se apoya', color: '#C92A2A', h: 'La proposición que las premisas apoyan. Puede venir al principio, en medio o al final del texto.' },
            { ico: '∴', tit: 'Argumento', tag: 'premisas + conclusión + inferencia', color: '#7C3AED', h: 'Para Hitchcock, un «complejo de afirmación y razones»: premisas, una conclusión y una <b>inferencia</b>, el paso de las premisas a la conclusión (Groarke, SEP).' }
          ] },
          { t: 'nota', k: 'ojo', h: 'Las preguntas y las órdenes no son verdaderas ni falsas, así que, tal como están, no pueden ser premisas. Por eso, al analizar un argumento, una pregunta retórica como «¿Alguien puede creer en serio…?» se reformula como afirmación (Groarke, SEP).' },
          { t: 'h', h: 'La forma estándar' },
          { t: 'p', h: 'Los argumentos de la vida diaria casi nunca vienen ordenados. Por eso, el primer paso para analizarlos es ponerlos en <b>forma estándar</b>: en su forma más simple, una lista de premisas y una conclusión. Groarke (SEP) explica que para lograrlo hay que:' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '✂', tit: 'Quitar el ruido', color: '#64748B', h: 'Digresiones, repeticiones y comentarios que no forman parte del razonamiento.' },
            { ico: '?', tit: 'Reformular', color: '#0F766E', h: 'Las preguntas retóricas y otros recursos de estilo que ocultan lo que se afirma.' },
            { ico: '≈', tit: 'Aclarar', color: '#B45309', h: 'Las afirmaciones incompletas, vagas o ambiguas.' },
            { ico: '[ ]', tit: 'Reconocer lo implícito', color: '#7C3AED', h: 'Las premisas o conclusiones que no se dicen, pero de las que depende el argumento.' }
          ] },
          { t: 'p', h: 'Un ejemplo de la SEP. El <i>Rockingham News</i> de New Hampshire (30/8/2002) comentó un juicio que mandó a la cárcel, por crueldad animal, a quien organizaba peleas de perros. Una persona coordinadora de la Humane Society apoyó la pena de prisión: dijo que las penas menores que suelen acompañar a las condenas por faltas menores no son un disuasivo suficiente en este caso. En forma estándar:' },
          { t: 'tabla', cab: ['Papel', 'Enunciado'], filas: [
            ['Premisa', 'Las penas menores que suelen acompañar a las condenas por faltas menores no son un disuasivo suficiente en este caso.'],
            ['Premisa implícita 1', '[Las penas por los delitos deben tener un efecto disuasivo.]'],
            ['Premisa implícita 2', '[La prisión tendrá un efecto disuasivo más suficiente.]'],
            ['Conclusión', 'Lo apropiado es una pena de prisión, y no las penas menores que suelen acompañar a las condenas por faltas menores.']
          ], pie: 'Traducción propia del ejemplo 7 de la SEP («Informal Logic»). Groarke señala que las dos premisas implícitas dan una «garantía» a la inferencia: si se rechazan, por ejemplo argumentando que el fin de las penas debe ser la reparación y no la disuasión, el argumento ya no da pruebas convincentes de su conclusión.' },
          { t: 'h', h: 'Lo que no se dice: entimemas' },
          { t: 'p', h: 'Los argumentos con premisas o conclusiones implícitas se estudian tradicionalmente como <b>entimemas</b>: silogismos con premisas que no se dicen (Groarke, SEP). A veces lo que falta es la conclusión: si en un debate sobre unos testigos alguien dice «Son amigos del acusado, y ningún amigo del acusado es confiable», la conclusión implícita es que esos testigos no son confiables.' },
          { t: 'p', h: '¿Cómo elegir la premisa que falta? El <b>principio de caridad</b> favorece la interpretación que haga el argumento lo más creíble posible; en muchas situaciones, la mejor manera de lograrlo es asignarle la premisa implícita <b>lógicamente mínima</b>: la más débil que baste para conectar las premisas con la conclusión (Groarke, SEP).' },
          { t: 'lab', tit: 'Laboratorio: encuentra la premisa implícita', h: 'Elige la premisa que falta en cada argumento. Una conecta y basta; otra exagera; otra no conecta.', init: labImplicita },
          { t: 'intenta', tit: 'Actividad del programa: organizador gráfico', h: ['El programa propone leer el capítulo I de la <i>Introducción a la lógica</i> de Copi y, en equipos de cuatro integrantes, identificar qué es un argumento y los elementos que lo componen (proposiciones que hacen de premisas y de conclusión).', 'Con ellos, elabora un organizador gráfico y preséntalo al grupo con tu equipo.', 'Incluye un ejemplo de cada concepto. Puedes usar los argumentos de esta página.'] }
        ]
      },
      {
        id: 'estructura', nav: '2. Estructura', apr: 1, titulo: 'Cómo se conectan las premisas', color: '#0F766E',
        bloques: [
          { t: 'p', h: 'Para evaluar un argumento no basta con saber cuáles son sus premisas: hay que ver <b>cómo</b> apoyan a la conclusión. Groarke (SEP) propone una tabla de componentes clave (cada premisa y conclusión, su papel y de dónde sale) junto con un diagrama cuyas flechas indican las inferencias.' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '⋔', tit: 'Convergentes', tag: 'cada razón basta sola', color: '#1D4ED8', h: 'Razones independientes. Groarke analiza así un argumento de Kretzmann: tres razones separadas para pensar que el filósofo medieval Guillermo de Sherwood probablemente fue maestro en la Universidad de París.' },
            { ico: '+', tit: 'Enlazadas', tag: 'solo apoyan juntas', color: '#C2410C', h: 'Se combinan en una sola inferencia y en el diagrama se unen con «+». «El asesino era muy fuerte, así que George no puede ser el asesino» solo funciona junto con [George no es muy fuerte].' },
            { ico: '⇡', tit: 'En serie', tag: 'eslabón por eslabón', color: '#6D28D9', h: 'Una conclusión intermedia sirve de premisa para la siguiente. Los argumentos complejos pueden tener decenas (o cientos) de premisas en varias capas, hasta la conclusión principal (Groarke, SEP).' }
          ] },
          { t: 'fig', cfg: { id: 'pilares', titulo: '¿Qué sostiene a la conclusión?', desc: 'Tres estructuras de argumento: premisas convergentes, premisas enlazadas y un argumento en serie con una conclusión intermedia.', items: ITEMS_P, svg: svgPilares, escena: escenaPilares, alSeleccionar: selPilares,
            vista: { yaw: -0.22, pitch: 0.42, dist: 8.4, objetivo: [0, 0.35, 0.2], distMovil: 8.4, pitchMovil: 0.7, objetivoMovil: [0.15, 0.35, -0.1], autoGiro: 0, aspecto: 0.56, aspectoTableta: 0.56, aspectoMovil: 0.7 }, pie: 'Fuente: L. Groarke, «Informal Logic», SEP, §3.2 (premisas convergentes y enlazadas, conclusiones intermedias). En 3D, cada losa es una conclusión y cada pilar una premisa: lo que rechazas en el laboratorio cae y se vuelve tenue, y una conclusión sin apoyo también cae.' } },
          { t: 'lab', tit: 'Laboratorio: quita una premisa', h: 'Toca una premisa para rechazarla (o para volver a aceptarla). Mira qué le pasa a cada conclusión, en 2D y en 3D.', init: labPilares },
          { t: 'nota', k: 'tip', h: 'El «o» y el «y» del laboratorio son una simplificación para ver la estructura. En la vida real una razón convergente puede ser más fuerte o más débil que otra, y rechazar una premisa no vuelve falsa la conclusión: solo le quita ese apoyo.' },
          { t: 'clasifica', tit: 'Laboratorio: ¿qué estructura tiene?', h: 'Elige la estructura de cada argumento. Los ejemplos son para practicar.', cats: CATS_ES, items: [
            { txt: '«Debo llevar suéter: hace frío y además va a llover.»', cat: 'conv', por: 'Cada razón, por sí sola, ya apoya llevar suéter.' },
            { txt: '«Todos los metales conducen electricidad y el cobre es un metal; luego, el cobre conduce electricidad.»', cat: 'enl', por: 'Ninguna premisa sola basta: se necesitan las dos.' },
            { txt: '«Perdí el camión, así que llegaré tarde; por lo tanto, no alcanzaré a entregar la tarea al inicio de la clase.»', cat: 'ser', por: '«Llegaré tarde» es una conclusión intermedia que sirve de premisa.' },
            { txt: '«Si el foco sirve y hay corriente, la lámpara prende; el foco sirve y hay corriente; luego, la lámpara prende.»', cat: 'enl', por: 'La condición y el dato solo apoyan juntos la conclusión.' },
            { txt: '«Es buen restaurante: la comida es rica, es barato y atienden rápido.»', cat: 'conv', por: 'Son tres razones independientes.' },
            { txt: '«Llovió toda la noche, así que la cancha está inundada; entonces, se cancela el partido.»', cat: 'ser', por: 'Primero se concluye que la cancha está inundada, y eso sirve para la conclusión final.' }
          ] },
          { t: 'nota', k: 'dato', h: 'Hacer diagramas de argumentos no es nuevo: su utilidad ya se reconoce en Whately (1826), y en 1913 Wigmore desarrolló «cartas de evidencia» para representar y analizar cadenas complejas de razonamiento judicial. Hoy hay programas para mapear argumentos, como Araucaria o Rationale (Groarke, SEP).' }
        ]
      },
      {
        id: 'tipos', nav: '3. Tipos', apr: 1, titulo: 'Deducción, inducción, abducción y analogía', color: '#7C3AED',
        bloques: [
          { t: 'p', h: 'Los argumentos también se distinguen por la <b>fuerza</b> con la que las premisas apoyan la conclusión. En unos, la verdad de las premisas debe garantizar la de la conclusión; en otros, solo hacerla más probable (Dutilh Novaes y Lewiński, SEP).' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '⊨', tit: 'Deductivo', tag: 'la conclusión no puede fallar', color: '#1D4ED8', h: 'En un argumento <b>válido</b>, si las premisas son verdaderas, la conclusión no puede ser falsa. Si además sus premisas son verdaderas, el argumento es <b>sólido</b>. Aristóteles presentó la primera teoría completa de la deducción en los <i>Primeros analíticos</i>.' },
            { ico: '↗', tit: 'Inductivo', tag: 'de lo observado a lo no observado', color: '#0F766E', h: 'Generaliza a partir de casos observados; aun si es bueno, la conclusión podría ser falsa. Aristóteles entendía la inducción (<i>epagogé</i>) como el paso de lo particular a lo universal, y con Francis Bacon (1561-1626) la observación de casos se volvió un pilar del método científico.' },
            { ico: '⌕', tit: 'Abductivo', tag: 'la mejor explicación', color: '#B45309', h: 'De unos hechos se concluye lo que podría explicarlos. El término lo introdujo Charles S. Peirce; hoy suele entenderse como inferencia a la mejor explicación. A menudo mira hacia atrás: busca explicar algo que ya pasó.' },
            { ico: '≈', tit: 'Analógico', tag: 'casos semejantes', color: '#7C3AED', h: 'Si dos cosas se parecen en lo relevante, lo que vale para una probablemente vale para la otra. Los casos discutibles suelen estar en la primera premisa: si de verdad se parecen lo suficiente.' }
          ] },
          { t: 'tabla', cab: ['Tipo', 'Ejemplo de la SEP', '¿Puede fallar con premisas verdaderas?'], filas: [
            ['Deductivo', 'Todos los humanos son seres vivos. Todos los seres vivos son mortales. Por lo tanto, todos los humanos son mortales.', 'No, si es válido'],
            ['Inductivo', 'El sol ha salido por el este todos los días hasta hoy; por lo tanto, mañana saldrá por el este.', 'Sí'],
            ['Abductivo', 'Tras resumir las pruebas, la fiscalía concluye que la explicación más plausible es que el acusado cometió el delito.', 'Sí: podría ser inocente'],
            ['Analógico', 'Si una especie extraterrestre criara humanos para comérselos, estaría mal; así que también está mal que los humanos criemos animales para comérnoslos.', 'Sí: depende de que los casos se parezcan en lo relevante']
          ], pie: 'Ejemplos traducidos de Dutilh Novaes y Lewiński, «Argument and Argumentation», SEP, §2.1-2.4.' },
          { t: 'nota', k: 'ojo', h: 'Validez y verdad no son lo mismo. «Todos los peces vuelan; el atún es un pez; luego, el atún vuela» es <b>válido</b>, porque si las premisas fueran verdaderas la conclusión también lo sería; pero no es <b>sólido</b>, porque la primera premisa es falsa. (Ejemplo para practicar).' },
          { t: 'nota', k: 'tip', h: 'La deducción es <b>monótona</b>: si A y B implican C, agregar cualquier otra premisa D no invalida el argumento. Esa propiedad la distingue de la inducción y la abducción, que además son <b>ampliativas</b>: su conclusión va más allá de lo que contienen las premisas (Dutilh Novaes y Lewiński, SEP). Toulmin da lugar a esa posibilidad con la refutación: las condiciones que, si se cumplen, derrotan la inferencia (Plantin).' },
          { t: 'p', h: 'La inducción tiene un problema famoso. En su <i>Tratado de la naturaleza humana</i>, David Hume preguntó qué justifica las inferencias inductivas: haría falta un argumento a favor del «principio de uniformidad» (que la naturaleza sigue igual). No puede ser deductivo, porque no es inconcebible que la naturaleza cambie; tampoco probable, porque los argumentos probables ya suponen ese principio y se caería en un círculo. Por eso Hume concluye que la inducción no puede justificarse con argumentos racionales (Dutilh Novaes y Lewiński, SEP).' },
          { t: 'clasifica', tit: 'Laboratorio: ¿qué tipo de argumento es?', h: 'Elige un tipo para cada argumento. Los cuatro primeros son de la SEP; los otros dos, para practicar.', cats: CATS_TI, items: [
            { txt: '«Todos los humanos son seres vivos; todos los seres vivos son mortales; por lo tanto, todos los humanos son mortales.»', cat: 'ded', por: 'Si las premisas son verdaderas, la conclusión no puede ser falsa.' },
            { txt: '«El sol ha salido por el este todos los días; mañana saldrá por el este.»', cat: 'ind', por: 'Pasa de lo observado a lo no observado.' },
            { txt: '«La explicación más plausible de las pruebas es que el acusado cometió el delito.»', cat: 'abd', por: 'Busca la mejor explicación de los hechos.' },
            { txt: '«Si unos extraterrestres criaran humanos para comérselos, estaría mal; así que criar animales para comérnoslos también está mal.»', cat: 'ana', por: 'Pasa de un caso a otro que considera semejante.' },
            { txt: '«El piso está mojado debajo del fregadero y la llave gotea: lo más probable es que el agua venga de la llave.»', cat: 'abd', por: 'Infiere la causa que mejor explica lo que se ve.' },
            { txt: '«En las últimas 30 visitas, la sopa del martes fue de verduras; el próximo martes también lo será.»', cat: 'ind', por: 'Generaliza a partir de casos observados.' }
          ] }
        ]
      },
      {
        id: 'toulmin', nav: '4. Toulmin', apr: 1, titulo: 'El modelo de Toulmin', color: '#B45309',
        bloques: [
          { t: 'p', h: 'Stephen Toulmin (Londres, 1922 – Los Ángeles, 2009) publicó en 1958 <i>The Uses of Argument</i>. Su objetivo era criticar el supuesto, muy extendido entonces entre los filósofos angloamericanos, de que todo argumento importante puede formularse en términos puramente formales y deductivos. Con el tiempo, esa crítica dio lugar a otra manera de estudiar la argumentación, a menudo llamada <b>lógica informal</b>, que analiza los argumentos de la vida diaria (Dutilh Novaes y Lewiński, SEP; Wikipedia). La edición anterior del programa recomendaba su traducción, <i>Los usos de la argumentación</i>.' },
          { t: 'p', h: 'Toulmin propuso describir un argumento con <b>seis elementos</b> relacionados. Su ejemplo, tomado del derecho, es el de Harry:' },
          { t: 'cita', txt: 'Harry nació en Bermudas; así que, presumiblemente, Harry es súbdito británico, ya que un hombre nacido en Bermudas generalmente será súbdito británico, en virtud de las siguientes leyes y otras disposiciones legales…, a menos que sus dos padres fueran extranjeros o se haya naturalizado ciudadano estadounidense.', autor: 'Stephen Toulmin', obra: 'The Uses of Argument (1958)', ref: 'p. 103', nota: 'Traducción propia del pasaje que cita C. Plantin en su Dictionnaire de l\'argumentation, s. v. «Layout of Argument (Toulmin)».' },
          { t: 'fig', cfg: { id: 'puente', titulo: 'El puente de Toulmin', desc: 'Los seis elementos del modelo de Toulmin: los datos y la afirmación como dos orillas, la garantía como puente, el respaldo como pilar, el calificador como letrero y la refutación como una pluma que puede cerrar el paso.', items: ITEMS_T, svg: svgToulmin, escena: escenaToulmin, alSeleccionar: selToulmin,
            vista: { yaw: -0.25, pitch: 0.44, dist: 7.0, objetivo: [0, 0.3, -0.5], distMovil: 7.4, pitchMovil: 0.85, objetivoMovil: [0.3, 0, -0.4], autoGiro: 0, aspecto: 0.62, aspectoTableta: 0.62, aspectoMovil: 0.85 }, pie: 'Fuente: S. Toulmin, <i>The Uses of Argument</i> (1958), cap. III, según C. Plantin, «Layout of Argument (Toulmin)». El puente es una metáfora de esta página para ver el modelo; en 3D, Harry cruza solo si la inferencia se sostiene.' } },
          { t: 'lab', tit: 'Laboratorio: responde a quien cuestiona', h: 'Plantin muestra que el modelo puede leerse como un diálogo: empieza con una pregunta y cada objeción de quien cuestiona obliga a agregar un elemento. Empieza de cero y avanza pregunta por pregunta; después prueba las dos variantes.', init: labToulmin },
          { t: 'nota', k: 'dato', h: 'Los tres primeros elementos (afirmación, datos y garantía) se consideran esenciales; el calificador, el respaldo y la refutación pueden no ser necesarios en algunos argumentos (Wikipedia, «Stephen Toulmin»). Plantin agrupa la cadena datos-garantía-respaldo-afirmación como la parte positiva del modelo, y el calificador con la refutación como la parte negativa, la que admite excepciones.' },
          { t: 'p', h: 'Toulmin pensó su esquema a partir de los argumentos de los tribunales. Wayne Brockriede y Douglas Ehninger lo dieron a conocer en los estudios de comunicación, y su libro <i>Decision by Debate</i> (1963) lo llevó al debate. Una crítica frecuente es que el modelo no toma en cuenta las preguntas de las que parte un argumento, como «¿Harry es súbdito británico?» (Wikipedia, «Stephen Toulmin»).' },
          { t: 'intenta', tit: 'Actividad: arma tu propio puente', h: ['Elige un problema actual que te importe: el uso del celular en clase, el cuidado del agua, la igualdad de género en tu escuela…', 'Escribe un argumento con los seis elementos: datos, afirmación, garantía, respaldo, calificador y refutación.', 'Intercambia tu argumento con otra persona: que te pregunte «¿En qué te basas?», «¿Cómo llegas de ahí a eso?» y «¿Hay excepciones?».'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Proposición', q: 'Según la SEP («Propositions»), ¿qué es una proposición?', ops: ['Cualquier oración, incluso una pregunta', 'Lo que puede ser verdadero o falso y se puede creer o dudar', 'Solo la conclusión de un argumento', 'Una palabra que anuncia una premisa'], ok: 1,
          porOps: ['Una pregunta no es verdadera ni falsa: tal como está, no puede ser premisa.', 'Correcto: es el portador primario de la verdad y la falsedad, y lo que se cree o se duda.', 'Tanto las premisas como la conclusión son proposiciones.', 'Eso es un indicador, como «porque» o «por lo tanto».'],
          pasos: [['Proposición:', 'lo que puede ser verdadero o falso.'], ['Premisa y conclusión:', 'son proposiciones con distinto papel en el argumento.'], ['Indicador:', 'palabra que anuncia una premisa o una conclusión.']] },
        { t: 'opcion', tema: 'Entimema', q: '«Son amigos del acusado, y ningún amigo del acusado es confiable.» ¿Qué parte del argumento no se dice?', ops: ['Una premisa: «los testigos mienten»', 'La conclusión: «esos testigos no son confiables»', 'El indicador de premisa', 'Nada: el argumento está completo'], ok: 1,
          porOps: ['No hace falta: las dos premisas ya están dichas.', 'Correcto: es el ejemplo de conclusión implícita de la SEP.', 'Los indicadores no son necesarios; además, aquí lo que falta es otra cosa.', 'Falta la conclusión, aunque el contexto la deja clara.'],
          pasos: [['Premisa 1:', 'son amigos del acusado.'], ['Premisa 2:', 'ningún amigo del acusado es confiable.'], ['Conclusión implícita:', 'esos testigos no son confiables.']] },
        { t: 'vf', tema: 'Estructura y validez', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'Si las premisas son convergentes, rechazar una no deja a la conclusión sin apoyo.', v: true, por: 'Las demás siguen siendo razones independientes.' },
          { txt: 'Las premisas enlazadas apoyan la conclusión cada una por separado.', v: false, por: 'Al contrario: solo la apoyan juntas.' },
          { txt: 'Una conclusión intermedia puede servir de premisa para otra conclusión.', v: true, por: 'Así son los argumentos en serie (Groarke, SEP).' },
          { txt: 'Un argumento deductivo válido puede tener premisas verdaderas y conclusión falsa.', v: false, por: 'Eso es justo lo que la validez impide.' },
          { txt: 'Un argumento válido con premisas verdaderas se llama sólido.', v: true, por: 'Es la definición de la SEP.' }
        ], pasos: [['Convergentes:', 'basta una.'], ['Enlazadas:', 'se necesitan todas.'], ['Validez:', 'premisas verdaderas, conclusión verdadera, sin excepción.'], ['Solidez:', 'validez más premisas verdaderas.']] },
        { t: 'relaciona', tema: 'Toulmin', q: 'Relaciona cada parte del ejemplo de Harry con su elemento del modelo de Toulmin.', pares: [
          ['«Harry nació en Bermudas.»', 'Datos (D)'],
          ['«Harry es súbdito británico.»', 'Afirmación (C)'],
          ['«Un hombre nacido en Bermudas generalmente será súbdito británico.»', 'Garantía (W)'],
          ['«En virtud de las siguientes leyes y otras disposiciones legales…»', 'Respaldo (B)'],
          ['«presumiblemente»', 'Calificador (Q)'],
          ['«A menos que sus dos padres fueran extranjeros…»', 'Refutación (R)']
        ], pasos: [['D:', 'el hecho en que te basas.'], ['C:', 'lo que quieres establecer.'], ['W:', 'la regla que autoriza el paso.'], ['B:', 'lo que hace aceptable la regla.'], ['Q:', 'la fuerza de la afirmación.'], ['R:', 'las excepciones.']] },
        { t: 'clasifica', tema: 'Tipos de argumento', q: '¿Qué tipo de argumento es cada uno? (Ejemplos para practicar.)', cats: CATS_TI, items: [
          { txt: '«Si llueve, se suspende el partido. Está lloviendo. Luego, se suspende el partido.»', cat: 'ded', por: 'Si las premisas son verdaderas, la conclusión no puede fallar.' },
          { txt: '«Las 200 semillas que sembré de este paquete germinaron; las que quedan también germinarán.»', cat: 'ind', por: 'Generaliza de lo observado a lo no observado.' },
          { txt: '«No prenden ni los focos ni el refrigerador: lo más probable es que se haya ido la luz en toda la casa.»', cat: 'abd', por: 'Busca la mejor explicación de lo que pasa.' },
          { txt: '«Tu bicicleta es del mismo modelo que la mía, y la mía frena mal en bajada; probablemente la tuya también.»', cat: 'ana', por: 'Pasa de un caso a otro semejante.' },
          { txt: '«Todo número par es divisible entre 2; 14 es par; luego, 14 es divisible entre 2.»', cat: 'ded', por: 'La conclusión se sigue necesariamente.' },
          { txt: '«En las tres pruebas que hice, el pan se esponjó más con levadura fresca; siempre pasará así.»', cat: 'ind', por: 'Generaliza a partir de pocos casos (es una inducción débil).' }
        ], pasos: [['Deductivo:', 'si las premisas son verdaderas, la conclusión no puede fallar.'], ['Inductivo:', 'generaliza a partir de casos.'], ['Abductivo:', 'busca la mejor explicación.'], ['Analógico:', 'pasa de un caso a otro semejante.']] },
        { t: 'ordena', tema: 'El diálogo de Toulmin', q: 'Ordena el diálogo que reconstruye Plantin, del primer paso (1) al último (6).', mostrar: ['Datos: «Harry nació en Bermudas»', 'Respaldo: «en virtud de las siguientes leyes…»', 'Pregunta: «¿De qué nacionalidad es Harry?»', 'Calificador y refutación: «probablemente…, en tanto no sepamos si…»', 'Afirmación: «Harry es súbdito británico»', 'Garantía: «un hombre nacido en Bermudas será súbdito británico»'], orden: [3, 5, 1, 6, 2, 4],
          pasos: [['1. Pregunta:', '¿de qué nacionalidad es Harry?'], ['2. Afirmación:', 'es súbdito británico.'], ['3. «¿En qué te basas?»', 'Datos: nació en Bermudas.'], ['4. «¿Cómo llegas de ahí a eso?»', 'Garantía.'], ['5. «¿Por qué lo crees?»', 'Respaldo: las leyes.'], ['6. «Puede haber excepciones»:', 'calificador y refutación.']] },
        { t: 'completa', tema: 'Conceptos', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Un argumento deductivo válido con premisas verdaderas es ______.', r: ['solido', 'sólido'] },
          { l: 'Las premisas ______ solo apoyan la conclusión cuando se combinan.', r: ['enlazadas', 'ligadas', 'vinculadas', 'unidas'] },
          { l: 'Peirce introdujo el término ______ para la inferencia que busca una explicación.', r: ['abduccion', 'abducción'] }
        ], pasos: [['Sólido:', 'válido y con premisas verdaderas.'], ['Enlazadas:', 'se unen con «+» en el diagrama.'], ['Abducción:', 'inferencia a la mejor explicación.']] },
        { t: 'abierta', tema: 'Tu propio puente', q: 'Elige un problema actual y escribe un argumento con los seis elementos de Toulmin: datos, afirmación, garantía, respaldo, calificador y refutación. Señala cuál es cuál.', criterios: ['Los datos son hechos que se pueden comprobar.', 'La garantía es una regla general que conecta los datos con la afirmación.', 'El respaldo explica por qué aceptar la garantía.', 'El calificador indica con qué fuerza afirmo («probablemente», «seguramente»…).', 'La refutación dice en qué caso no valdría mi conclusión.'],
          por: 'Respuesta modelo (ejemplo para practicar, a partir del ejemplo 6 de la SEP, «Informal Logic»). Datos: el pronóstico indica lluvia intensa esta tarde. Afirmación: debes llevar paraguas al trabajo. Garantía: cuando el pronóstico indica lluvia intensa, conviene llevar paraguas. Respaldo: los pronósticos del servicio meteorológico se basan en mediciones y modelos del clima. Calificador: probablemente. Refutación: a menos que vayas a estar bajo techo todo el día.' }
      ]
    },
    glosario: [
      ['Proposición', 'Objeto compartible de las actitudes (lo que se cree o se duda) y portador primario de la verdad y la falsedad.', 'McGrath y Frank, SEP'],
      ['Premisa', 'Proposición que se ofrece como razón para aceptar la conclusión.', 'Groarke, SEP'],
      ['Conclusión', 'Proposición que las premisas apoyan.', 'Groarke, SEP'],
      ['Inferencia', 'El paso de las premisas a la conclusión.', 'Groarke, SEP'],
      ['Forma estándar', 'En su forma más simple, la lista de las premisas y la conclusión de un argumento.', 'Groarke, SEP'],
      ['Entimema', 'Silogismo con premisas que no se dicen; también se habla de conclusiones implícitas.', 'Groarke, SEP'],
      ['Principio de caridad', 'Favorecer la interpretación que haga el argumento lo más creíble posible.', 'Groarke, SEP'],
      ['Premisa lógicamente mínima', 'La premisa implícita más débil que basta para conectar las premisas con la conclusión.', 'Groarke, SEP'],
      ['Premisas convergentes', 'Razones independientes; cada una apoya por sí sola la conclusión.', 'Groarke, SEP'],
      ['Premisas enlazadas', 'Premisas que solo apoyan la conclusión cuando se combinan; se unen con «+».', 'Groarke, SEP'],
      ['Conclusión intermedia', 'Conclusión que sirve de premisa para otra.', 'Groarke, SEP'],
      ['Validez deductiva', 'Si las premisas son verdaderas, la conclusión no puede ser falsa.', 'Dutilh Novaes y Lewiński, SEP'],
      ['Solidez', 'Validez más premisas verdaderas.', 'Dutilh Novaes y Lewiński, SEP'],
      ['Monotonía', 'Propiedad de la deducción: agregar premisas no invalida un argumento válido.', 'Dutilh Novaes y Lewiński, SEP'],
      ['Inducción', 'Argumento que generaliza de lo observado a lo no observado.', 'Dutilh Novaes y Lewiński, SEP'],
      ['Abducción', 'Inferencia que busca lo que podría explicar unos hechos; hoy, inferencia a la mejor explicación. El término es de Peirce.', 'Dutilh Novaes y Lewiński, SEP'],
      ['Analogía', 'Argumento que pasa de un caso a otro relevantemente semejante.', 'Dutilh Novaes y Lewiński, SEP'],
      ['Datos (D)', 'Hechos en los que se apoya la afirmación, en el modelo de Toulmin.', 'Plantin'],
      ['Garantía (W)', 'Regla, principio o licencia de inferencia que autoriza el paso de los datos a la afirmación.', 'Plantin'],
      ['Respaldo (B)', 'Lo que hace aceptable la garantía.', 'Plantin'],
      ['Calificador modal (Q)', 'Indica la fuerza con que se afirma: «presumiblemente», no «necesariamente».', 'Plantin'],
      ['Refutación (R)', 'Circunstancias en que habría que dejar de lado la autoridad general de la garantía.', 'Plantin']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (2024). <a href="https://www.cch.unam.mx/sites/default/files/programas2024/Filosofia_I_y_II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio 2024. Área Histórico-Social. Filosofía I-II</i></a>, primera edición, julio de 2024 (temática «Elementos y estructura de los argumentos» y su secuencia didáctica: preguntas detonadoras, video «Mars Aguirre deja la escuela», qué es un argumento y sus elementos, organizador gráfico; en la sesión 2, indicadores y cinco argumentos en noticias de periódico).',
      'Fuentes de consulta de la secuencia: Copi, I. M. y Cohen, C. (2013). <i>Introducción a la lógica</i>. Limusa; Barwise, J. y Etchemendy, J. (1999). <i>Language, proof and logic</i>. CSLI; Goldfarb, W. (2003). <i>Deductive logic</i>. Hackett; Von Plato, J. (2013). <i>Elements of logical reasoning</i>. CUP.',
      'Edición anterior del programa, también en el portal del CCH: <a href="https://www.cch.unam.mx/sites/default/files/Filosof%C3%ADa%20I-II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio. Área Histórico-Social. Filosofía I–II</i></a> (en su portada: «Primera edición: 2018»): bibliografía del tema 2 de la unidad 2 (Arnaz, J. A. (2007). <i>Iniciación a la lógica simbólica</i>. México: Trillas; Cornman, Lehrer y Pappas, <i>Introducción a los problemas y argumentos filosóficos</i>. UNAM) y, en la complementaria, Toulmin, S. E. (2007). <i>Los usos de la argumentación</i> (trad. M. Morrás y V. Pineda). Península.',
      'Groarke, L. (1996; rev. 2026). <a href="https://plato.stanford.edu/entries/logic-informal/" target="_blank" rel="noopener">«Informal Logic»</a>. <i>Stanford Encyclopedia of Philosophy</i> (§2.1: Hitchcock y el argumento como complejo de afirmación y razones; §3: forma estándar, premisas implícitas, entimemas, principio de caridad, tablas de componentes y diagramas; ejemplos 6, 7 y 11).',
      'Dutilh Novaes, C. y Lewiński, M. (2021; rev. 2026). <a href="https://plato.stanford.edu/entries/argument/" target="_blank" rel="noopener">«Argument and Argumentation»</a>. <i>Stanford Encyclopedia of Philosophy</i> (§1; §2.1-2.4: deducción, inducción, abducción y analogía; §5.1: Toulmin).',
      'McGrath, M. y Frank, D. (2005; rev. 2023). <a href="https://plato.stanford.edu/entries/propositions/" target="_blank" rel="noopener">«Propositions»</a>. <i>Stanford Encyclopedia of Philosophy</i> (introducción y §4).',
      'Plantin, C. (2021). <a href="https://icar.cnrs.fr/dicoplantin/layout-of-argument-toulmin-e/" target="_blank" rel="noopener">«Layout of Argument (Toulmin)»</a>. <i>Dictionnaire de l\'argumentation</i>. ICAR, CNRS (el ejemplo de Harry, el diálogo con quien cuestiona y la otra garantía, con las páginas de Toulmin, 1958, cap. III, pp. 94-145).',
      'Toulmin, S. E. (1958; 2.ª ed. 2003). <i>The Uses of Argument</i>. Cambridge: Cambridge University Press (citado a través de Plantin).',
      'Wikipedia en inglés: <a href="https://en.wikipedia.org/wiki/Stephen_Toulmin" target="_blank" rel="noopener">«Stephen Toulmin»</a> (fechas, los seis elementos, su origen jurídico, Brockriede y Ehninger, <i>Decision by Debate</i>, 1963, y la crítica sobre las preguntas).'
    ]
  });
})();
