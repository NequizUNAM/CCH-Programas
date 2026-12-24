/* FIL1-U1-T05 · 1.5 Problemas del conocimiento y la verdad: pluralidad de criterios y métodos (verificación 120)
   HERO: Platón · Aristóteles · Descartes · Hume · Kant · Peirce · Tarski · Villoro
   Fuentes comprobadas (sin inventar): Platón, República VI 508b-511e (trad. P. Shorey y texto griego de Burnet, Perseus),
   Menón 97d-98a (trad. W. R. M. Lamb y texto griego, Perseus) y Teeteto 201b-d (trad. H. N. Fowler y texto griego, Perseus);
   Aristóteles, Metafísica Γ 7, 1011b26-27 (trad. H. Tredennick y texto griego, Perseus); Descartes, Discours de la méthode II
   (1637, Project Gutenberg); Hume, An Enquiry concerning Human Understanding IV.1 §20-21 y V.1 §36 (Project Gutenberg);
   Kant, Kritik der reinen Vernunft A51/B75 (Projekt Gutenberg-DE); Peirce, «How to Make Our Ideas Clear» y «Deduction,
   Induction, and Hypothesis» (Popular Science Monthly 12 y 13, 1878; Wikisource); James, Pragmatism, lección VI (1907,
   Project Gutenberg); SEP: «The Analysis of Knowledge» (Ichikawa y Steup), «Truth» (Glanzberg), «The Coherence Theory of
   Truth» (Young), «The Correspondence Theory of Truth» (David), «Tarski’s Truth Definitions» (Hodges), «Alfred Tarski»
   (Gómez-Torrente), «Karl Popper» (Thornton), «Feminist Epistemology and Philosophy of Science» (Anderson), «Plato on
   Knowledge in the Theaetetus» (Chappell y Verde), «Abduction» y su suplemento «Peirce on Abduction» (Douven), «Charles
   Sanders Peirce» (Burch), «William James» (Goodman); G. Hurtado, «Una relectura de Creer, saber, conocer», Diánoia 69 (93),
   2024-2025; Oxford Dictionaries, «Word of the Year 2016» (copia en Internet Archive). Programa: edición 2024 (temática 1.5; Villoro,
   Creer, saber y conocer); Tarski viene de la bibliografía del Tema 5 de la edición anterior del portal del CCH. Las cuentas del laboratorio de la línea y del de los frijoles se comprobaron con PHP. */
(function () {
  'use strict';
  var T = FIL.svgTexto;
  var RMQ = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var ROJO = '#C92A2A'; /* rojo de resultados con buen contraste sobre fondos claros */
  function n1(x) { return (Math.round(x * 10) / 10).toString(); }
  function mcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function frac(n, d, cls) { return '<span class="fil-frac' + (cls ? ' ' + cls : '') + '"><span class="fil-frac__n">' + n + '</span><span class="fil-frac__d">' + d + '</span></span>'; }
  /* fracción apilada en SVG: y es la altura de la raya */
  function fracSvg(x, y, n, d, s, c) {
    var w = Math.max(String(n).length, String(d).length) * s * 0.62 + 10;
    return T(x, n1(y - 6), n, { s: s, c: c }) + '<line x1="' + n1(x - w / 2) + '" y1="' + n1(y) + '" x2="' + n1(x + w / 2) + '" y2="' + n1(y) + '" stroke="' + c + '" stroke-width="2"/>' + T(x, n1(y + s + 2), d, { s: s, c: c });
  }

  /* ======================================================================
     Figura 1: la línea dividida (República VI 509d-511e)
     Una línea cortada en dos secciones desiguales (lo visible y lo inteligible) y cada sección cortada otra vez en la
     misma razón. Si visible : inteligible = p : q, las cuatro secciones miden A = p²/(p+q)², B = C = pq/(p+q)², D = q²/(p+q)².
     ====================================================================== */
  var LIN = { p: 1, q: 2, g: null }; /* g: longitudes que se dibujan (cambian poco a poco al elegir otra razón) */
  function partes(p, q) { var s = (p + q) * (p + q); return { A: p * p / s, B: p * q / s, C: p * q / s, D: q * q / s }; }
  function fracs(p, q) { var s = (p + q) * (p + q); return { A: [p * p, s], B: [p * q, s], C: [p * q, s], D: [q * q, s] }; }
  var SEG = [
    { id: 'eikasia', k: 'A', es: 'Conjetura', gr: 'eikasía', color: '#475569', claro: '#F1F5F9', obj: ['Sombras y reflejos en el agua y en', 'superficies lisas y brillantes (510a)'], objM: 'sombras y reflejos',
      info: '<p><b>Objetos:</b> las imágenes: «primero, las sombras; después, los reflejos en el agua y en las superficies densas, lisas y brillantes, y todo lo de esa clase» (509e-510a).</p><p><b>Estado del alma:</b> la <i>eikasía</i>, la última y la más oscura de las cuatro. Suele traducirse como <b>conjetura</b> o imaginación (Shorey: «picture-thinking or conjecture»).</p>' },
    { id: 'pistis', k: 'B', es: 'Creencia', gr: 'pístis', color: '#15803D', claro: '#DCFCE7', obj: ['Los animales, las plantas y todo lo que', 'fabrica el ser humano (510a)'], objM: 'animales, plantas, cosas',
      info: '<p><b>Objetos:</b> aquello de lo que las imágenes son imagen: «los animales que nos rodean, todas las plantas y toda la clase de objetos fabricados por el ser humano» (510a).</p><p><b>Estado del alma:</b> la <i>pístis</i>, <b>creencia</b> o confianza. Las secciones A y B forman lo visible, que Platón llama también <b>lo opinable</b> (<i>tò doxastón</i>).</p>' },
    { id: 'dianoia', k: 'C', es: 'Pensamiento discursivo', gr: 'diánoia', color: '#1565C0', claro: '#DBEAFE', obj: ['«El cuadrado en sí y la diagonal en sí»,', 'a partir de hipótesis (510b-511a)'], objM: 'objetos matemáticos',
      info: '<p><b>Objetos:</b> los de la geometría y las ciencias afines. Los geómetras parten de hipótesis —lo par y lo impar, las figuras, tres clases de ángulos— y usan figuras visibles, pero no piensan en ellas, sino «en el cuadrado en sí y en la diagonal en sí» (510c-d).</p><p><b>Estado del alma:</b> la <i>diánoia</i>, <b>pensamiento discursivo</b>, «intermedio entre la opinión y la inteligencia» (511d): baja de las hipótesis a las conclusiones sin subir hasta el principio.</p>' },
    { id: 'noesis', k: 'D', es: 'Inteligencia', gr: 'nóesis', color: '#B45309', claro: '#FEF3C7', obj: ['Las ideas: la dialéctica sube hasta un', 'principio que no es hipótesis (511b-c)'], objM: 'las ideas',
      info: '<p><b>Objetos:</b> las ideas mismas. Con la dialéctica, la razón usa las hipótesis como «trampolines» para subir hasta «lo que no requiere hipótesis y es el principio de todo»; después desciende sin servirse de nada sensible, solo de ideas (511b-c).</p><p><b>Estado del alma:</b> la <i>nóesis</i>, <b>inteligencia</b>, la más alta y la más clara de las cuatro.</p>' }
  ];
  SEG.forEach(function (s) { s.nombre = s.k + ' · ' + s.es + ' (' + s.gr + ')'; });
  var POR_K = {}; SEG.forEach(function (s) { POR_K[s.k] = s; });
  function geoLinea(m) {
    return m ? { W: 360, H: 466, LX: 54, y0: 42, L: 340, sw: 22, cx: 90, cw: 260, ch: 76 } : { W: 720, H: 458, LX: 226, y0: 34, L: 360, sw: 26, cx: 300, cw: 408, ch: 82 };
  }
  function extLinea(g, y0, L) {
    var e = {}, y = y0;
    ['D', 'C', 'B', 'A'].forEach(function (k) { var h = g[k] * L; e[k] = [y, y + h]; y += h; });
    return e;
  }
  function svgLinea(api) {
    var m = !!(api && api.movil), G = geoLinea(m), g = LIN.g || partes(LIN.p, LIN.q), F = fracs(LIN.p, LIN.q), e = extLinea(g, G.y0, G.L);
    var gap = (G.L - 4 * G.ch) / 3, yB = e.C[1], x0 = G.LX - G.sw / 2, x1 = G.LX + G.sw / 2, s;
    s = '<svg viewBox="0 0 ' + G.W + ' ' + G.H + '" role="group" aria-label="La línea dividida de Platón: una línea cortada en dos secciones desiguales, lo visible y lo inteligible, y cada una cortada otra vez en la misma razón. De abajo arriba: conjetura, creencia, pensamiento discursivo e inteligencia">';
    s += '<rect x="0" y="0" width="' + G.W + '" height="' + G.H + '" rx="14" fill="#F8FAFC"/>';
    var bx = m ? 22 : 132;
    [[G.y0, yB, '#9A4A00', 'Lo inteligible', '(lo cognoscible)', 'τὸ γνωστόν'], [yB, G.y0 + G.L, '#475569', 'Lo visible', '(lo opinable)', 'τὸ δοξαστόν']].forEach(function (b) {
      s += '<path d="M' + (bx + 8) + ' ' + n1(b[0] + 3) + ' H' + bx + ' V' + n1(b[1] - 3) + ' H' + (bx + 8) + '" fill="none" stroke="' + b[2] + '" stroke-width="2.5"/>';
      if (!m) { var ym = (b[0] + b[1]) / 2; s += T(64, n1(ym - 12), b[3], { s: 15, c: b[2] }) + T(64, n1(ym + 6), b[4], { s: 14, w: 600, c: '#334155' }) + T(64, n1(ym + 24), b[5], { s: 14, w: 600, c: '#475569', extra: ' font-style="italic"' }); }
    });
    if (m) s += T(12, 26, '▲ Lo inteligible · lo cognoscible', { s: 14, c: '#9A4A00', a: 'start' }) + T(12, n1(G.y0 + G.L + 24), '▼ Lo visible · lo opinable', { s: 14, c: '#475569', a: 'start' });
    /* las dos secciones de en medio (B y C) siempre miden lo mismo: se marcan en rojo */
    s += '<rect x="' + n1(x0 - 5) + '" y="' + n1(e.C[0] - 3) + '" width="' + n1(G.sw + 10) + '" height="' + n1(e.B[1] - e.C[0] + 6) + '" rx="8" fill="none" stroke="#E03131" stroke-width="2.5" stroke-dasharray="6 4"/>';
    if (!m) s += '<rect x="148" y="' + n1(yB - 13) + '" width="58" height="26" rx="13" fill="#FDEAEA" stroke="#E03131" stroke-width="2"/>' + T(177, n1(yB + 5), 'B = C', { s: 14, c: ROJO });
    ['D', 'C', 'B', 'A'].forEach(function (k, i) {
      var it = POR_K[k], ya = e[k][0], yz = e[k][1], ym = (ya + yz) / 2, cy = G.y0 + i * (G.ch + gap);
      s += '<g data-id="' + it.id + '">';
      s += '<rect x="' + n1(x0) + '" y="' + n1(ya) + '" width="' + G.sw + '" height="' + n1(Math.max(0.5, yz - ya)) + '" fill="' + it.color + '" stroke="#FFFFFF" stroke-width="2"/>';
      s += T(G.LX, n1(ym + 5), k, { s: 14, c: '#FFFFFF' });
      s += '<line x1="' + n1(x1 + 2) + '" y1="' + n1(ym) + '" x2="' + G.cx + '" y2="' + n1(cy + G.ch / 2) + '" stroke="' + it.color + '" stroke-width="2"/>';
      s += '<rect x="' + G.cx + '" y="' + n1(cy) + '" width="' + G.cw + '" height="' + G.ch + '" rx="12" fill="' + it.claro + '" stroke="' + it.color + '" stroke-width="2"/>';
      if (m) {
        s += T(G.cx + 12, n1(cy + 24), k + ' · ' + it.gr, { s: 16, c: it.color, a: 'start' }) + T(G.cx + 12, n1(cy + 45), it.es, { s: 14, w: 600, c: '#1E293B', a: 'start' }) + T(G.cx + 12, n1(cy + 64), it.objM, { s: 14, w: 600, c: '#475569', a: 'start' });
        s += fracSvg(G.cx + G.cw - 30, cy + 38, F[k][0], F[k][1], 16, ROJO);
      } else {
        s += T(G.cx + 14, n1(cy + 25), it.nombre, { s: 15, c: it.color, a: 'start' }) + T(G.cx + 14, n1(cy + 48), it.obj[0], { s: 14, w: 600, c: '#334155', a: 'start' }) + T(G.cx + 14, n1(cy + 68), it.obj[1], { s: 14, w: 600, c: '#334155', a: 'start' });
        s += fracSvg(G.cx + G.cw - 34, cy + 42, F[k][0], F[k][1], 17, ROJO);
      }
      s += '</g>';
    });
    var raz = '<tspan fill="' + ROJO + '">' + LIN.p + ' : ' + LIN.q + '</tspan>';
    if (m) s += T(180, 432, 'Razón de los cortes: ' + raz, { s: 14, c: '#334155' }) + T(180, 454, 'Secciones de en medio: <tspan fill="' + ROJO + '">B = C</tspan>', { s: 14, c: '#334155' });
    else s += T(360, 424, 'Cortes en la misma razón: visible : inteligible = A : B = C : D = ' + raz, { s: 14, c: '#334155' }) + T(360, 446, 'Las fracciones rojas son la longitud de cada sección (la línea entera mide 1).', { s: 14, w: 600, c: '#475569' });
    return s + '</svg>';
  }
  /* 3D: la línea es una columna de cuatro bloques; a la derecha, un emblema por sección */
  var SLOT = [0.5, 1.5, 2.5, 3.5], HT = 4;
  function emblema(M, k, g, d) {
    if (k === 'A') { /* una sombra sobre un muro y un charco que refleja */
      g.agrega(M.caja(0.72, 0.64, 0.04, { color: '#E2E8F0', pos: [0, 0.06, -0.18] }));
      g.agrega(M.cono(0.2, 0.34, 3, { color: '#334155', alfa: 0.75, pos: [0, 0.16, -0.155], esc: [1, 1, 0.08] }));
      g.agrega(M.caja(0.06, 0.14, 0.01, { color: '#334155', alfa: 0.75, pos: [0, -0.08, -0.155] }));
      g.agrega(M.cilindro(0.3, 0.3, 0.03, 28, { color: '#7DD3FC', alfa: 0.85, pos: [0, -0.27, 0.14] }));
    } else if (k === 'B') { /* un árbol y un objeto fabricado */
      g.agrega(M.cilindro(0.05, 0.05, 0.24, 10, { color: '#92400E', pos: [-0.13, -0.2, 0] }));
      g.agrega(M.cono(0.22, 0.44, 14, { color: '#15803D', pos: [-0.13, 0.13, 0] }));
      g.agrega(M.caja(0.22, 0.22, 0.22, { color: '#A16207', pos: [0.23, -0.2, 0.05], rot: [0, 0.5, 0] }));
    } else if (k === 'C') { /* un cuadrado con su diagonal, que gira */
      var sq = M.grupo([], {});
      sq.agrega(M.caja(0.56, 0.56, 0.03, { color: '#DBEAFE', arista: '#1565C0' }));
      sq.agrega(M.linea([[-0.28, -0.28, 0.03], [0.28, 0.28, 0.03]], { color: '#1565C0', ancho: 3 }));
      sq.agrega(M.linea([[-0.28, -0.28, -0.03], [0.28, 0.28, -0.03]], { color: '#1565C0', ancho: 3 }));
      g.agrega(sq); d.giro.push(sq);
    } else { /* una idea: un poliedro que brilla */
      var ic = M.poliedro('icosa', 0.26, { color: '#F59E0B', emite: 0.3 });
      d.halo = M.punto([0, 0, 0], 0.42, { color: '#FDE68A', alfa: 0.35 });
      g.agrega(d.halo, ic); d.giro.push(ic);
    }
  }
  function fijaLinea(d) {
    var y = 0;
    ['A', 'B', 'C', 'D'].forEach(function (k) { var h = Math.max(0.004, d.g[k] * HT); d.caja[k].esc[1] = h; d.caja[k].pos[1] = y + h / 2; d.lid[k].pts[0][1] = y + h / 2; y += h; });
    var yb = (d.g.A + d.g.B) * HT;
    d.brV.pts = [[-0.62, 0.05, 0], [-0.8, 0.05, 0], [-0.8, yb - 0.05, 0], [-0.62, yb - 0.05, 0]];
    d.brI.pts = [[-0.62, yb + 0.05, 0], [-0.8, yb + 0.05, 0], [-0.8, HT - 0.05, 0], [-0.62, HT - 0.05, 0]];
    d.eV.pos = [-1.42, yb / 2, 0]; d.eI.pos = [-1.42, (yb + HT) / 2, 0]; d.eBC.pos = [0, yb, 0.46];
  }
  function escenaLinea(esc, M) {
    esc.agrega(M.cilindro(2.7, 2.7, 0.06, 56, { color: '#E2E8F0', alfa: 0.85, pos: [0.35, -0.03, 0], selec: false, capa: -1 }));
    var g0 = LIN.g || partes(LIN.p, LIN.q), d = { g: {}, meta: {}, gr: {}, caja: {}, lid: {}, giro: [], halo: null };
    SEG.forEach(function (it, i) {
      d.g[it.k] = g0[it.k]; d.meta[it.k] = g0[it.k];
      var gr = M.grupo([], { id: it.id, etiqueta: it.k + ' · ' + it.gr, etqPos: [1.75, SLOT[i] - 0.3, 0.3], etqColor: it.color });
      d.caja[it.k] = M.caja(0.9, 1, 0.9, { color: it.color, esc: [1, 0.25, 1] });
      d.lid[it.k] = M.linea([[0.46, 0.5, 0], [1.3, SLOT[i] + 0.1, 0]], { color: it.color, ancho: 2, alfa: 0.9 });
      var em = M.grupo([], { pos: [1.75, SLOT[i] + 0.1, 0] }); emblema(M, it.k, em, d);
      gr.agrega(d.caja[it.k], d.lid[it.k], em);
      esc.agrega(gr); d.gr[it.k] = gr;
    });
    d.brV = M.linea([[0, 0, 0], [0, 0, 0]], { color: '#475569', ancho: 3 });
    d.brI = M.linea([[0, 0, 0], [0, 0, 0]], { color: '#9A4A00', ancho: 3 });
    d.eV = M.etiqueta([-1.3, 1, 0], 'Lo visible', { siempre: true, color: '#475569', selec: false });
    d.eI = M.etiqueta([-1.3, 3, 0], 'Lo inteligible', { siempre: true, color: '#9A4A00', selec: false });
    d.eBC = M.etiqueta([0, 2, 0.46], 'B = C', { siempre: true, color: '#E03131', fondo: '#FDEAEA', selec: false });
    esc.agrega(d.brV, d.brI, d.eV, d.eI, d.eBC);
    fijaLinea(d);
    esc.cada(function (t, dt) {
      ['A', 'B', 'C', 'D'].forEach(function (k) { var df = d.meta[k] - d.g[k]; d.g[k] = Math.abs(df) < 1e-4 ? d.meta[k] : d.g[k] + df * Math.min(1, dt * 6); });
      fijaLinea(d);
      d.giro.forEach(function (o, j) { o.rot[1] = t * (0.6 + 0.25 * j); });
      if (d.halo) d.halo.radio = 0.4 + 0.05 * Math.sin(t * 2);
    });
    esc.datos = d;
  }
  function selLinea(id, api) {
    var e = api.esc; if (!e || !e.datos) return;
    SEG.forEach(function (it) { e.anima(e.datos.gr[it.k], { pos: [0, 0, it.id === id ? 0.35 : 0] }, 380); });
  }
  /* Laboratorio: elegir la razón de los cortes y ver el cálculo (cada elemento con su color; resultados en rojo) */
  var RAZONES = [[1, 4], [1, 3], [1, 2], [2, 3], [3, 2], [2, 1], [3, 1], [4, 1]];
  function vp(x) { return '<span class="fil-cp">' + x + '</span>'; }
  function vq(x) { return '<span class="fil-cq">' + x + '</span>'; }
  function calculoLinea(p, q) {
    var F = fracs(p, q), s = (p + q) * (p + q), d1 = '(' + vp(p) + ' + ' + vq(q) + ')²';
    var r = function (k) { return frac(F[k][0], F[k][1], 'fil-frac--r'); };
    var h = '<ol class="fil-pasos2">';
    h += '<li data-k="d"><b>Datos.</b> La línea entera mide 1 y se corta en la razón visible : inteligible = ' + vp('p') + ' : ' + vq('q') + ' = ' + vp(p) + ' : ' + vq(q) + '.</li>';
    h += '<li data-k="f"><b>Fórmulas.</b> Lo visible mide ' + frac(vp('p'), vp('p') + ' + ' + vq('q')) + ' y lo inteligible ' + frac(vq('q'), vp('p') + ' + ' + vq('q')) + '. Cada parte se corta otra vez en la misma razón: ' +
      '<span class="fil-ln__f">A = ' + frac(vp('p') + '²', '(' + vp('p') + ' + ' + vq('q') + ')²') + '</span> <span class="fil-ln__f">B = ' + frac(vp('p') + vq('q'), '(' + vp('p') + ' + ' + vq('q') + ')²') + '</span> <span class="fil-ln__f">C = ' + frac(vq('q') + vp('p'), '(' + vp('p') + ' + ' + vq('q') + ')²') + '</span> <span class="fil-ln__f">D = ' + frac(vq('q') + '²', '(' + vp('p') + ' + ' + vq('q') + ')²') + '</span></li>';
    h += '<li data-k="c"><b>Sustitución.</b> ' +
      '<span class="fil-ln__f">A = ' + frac(vp(p) + '²', d1) + ' = ' + r('A') + '</span> <span class="fil-ln__f">B = ' + frac(vp(p) + ' · ' + vq(q), d1) + ' = ' + r('B') + '</span> <span class="fil-ln__f">C = ' + frac(vq(q) + ' · ' + vp(p), d1) + ' = ' + r('C') + '</span> <span class="fil-ln__f">D = ' + frac(vq(q) + '²', d1) + ' = ' + r('D') + '</span></li>';
    var tot = F.A[0] + F.B[0] + F.C[0] + F.D[0];
    h += '<li data-k="v"><b>Comprobación.</b> A + B + C + D = ' + frac(F.A[0], s) + ' + ' + frac(F.B[0], s) + ' + ' + frac(F.C[0], s) + ' + ' + frac(F.D[0], s) + ' = ' + frac(tot, s) + ' = ' + (tot === s ? '1 ✓' : '≠ 1') +
      '. Las razones: A : B = ' + (F.A[0] / mcd(F.A[0], F.B[0])) + ' : ' + (F.B[0] / mcd(F.A[0], F.B[0])) + ', C : D = ' + (F.C[0] / mcd(F.C[0], F.D[0])) + ' : ' + (F.D[0] / mcd(F.C[0], F.D[0])) + ' y (A + B) : (C + D) = ' + ((F.A[0] + F.B[0]) / mcd(F.A[0] + F.B[0], F.C[0] + F.D[0])) + ' : ' + ((F.C[0] + F.D[0]) / mcd(F.A[0] + F.B[0], F.C[0] + F.D[0])) + ': las tres son ' + vp(p) + ' : ' + vq(q) + ' ✓</li>';
    h += '<li data-k="r"><b>Resultado.</b> <span class="fil-ln__res">B = C = ' + r('B') + '</span> Las dos secciones de en medio miden lo mismo. No es casualidad de esta razón: B y C valen ' + frac(vp('p') + vq('q'), '(' + vp('p') + ' + ' + vq('q') + ')²') + ' para cualquier ' + vp('p') + ' y ' + vq('q') + '.</li>';
    return h + '</ol>';
  }
  function labLinea(el) {
    el.innerHTML = '<div class="fil-ln"><p class="fil-ln__t">Razón <b>visible : inteligible</b> con la que se corta la línea:</p><div class="fil-ln__rs" role="group" aria-label="Razón de los cortes">' +
      RAZONES.map(function (r, i) { return '<button type="button" class="btn-lab btn-lab--sec" data-r="' + i + '" aria-pressed="' + (r[0] === LIN.p && r[1] === LIN.q ? 'true' : 'false') + '">' + r[0] + ' : ' + r[1] + '</button>'; }).join('') +
      '</div><p class="fil-ln__nota">Platón pide secciones <b>desiguales</b>; por eso no aparece la razón 1 : 1.</p><div class="fil-ln__calc" aria-live="polite"></div></div>';
    var calc = el.querySelector('.fil-ln__calc'), tw = 0;
    function pinta() { calc.innerHTML = calculoLinea(LIN.p, LIN.q); }
    function aplica(p, q) {
      var api = FIL.figs.linea, meta = partes(p, q), ini = LIN.g || partes(LIN.p, LIN.q);
      LIN.p = p; LIN.q = q; pinta();
      [].forEach.call(el.querySelectorAll('[data-r]'), function (b) { var r = RAZONES[+b.getAttribute('data-r')]; b.setAttribute('aria-pressed', r[0] === p && r[1] === q ? 'true' : 'false'); });
      if (api && api.esc && api.esc.datos) {
        var d = api.esc.datos; ['A', 'B', 'C', 'D'].forEach(function (k) { d.meta[k] = meta[k]; if (RMQ) d.g[k] = meta[k]; });
        if (RMQ) fijaLinea(d); api.esc.pide();
      }
      cancelAnimationFrame(tw);
      if (RMQ || !api) { LIN.g = meta; if (api) api.redibuja2d(); return; }
      var t0 = performance.now(), ms = 700;
      (function paso(t) {
        var u = Math.min(1, (t - t0) / ms), ez = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2, g = {};
        ['A', 'B', 'C', 'D'].forEach(function (k) { g[k] = ini[k] + (meta[k] - ini[k]) * ez; });
        LIN.g = u < 1 ? g : meta; api.redibuja2d();
        if (u < 1) tw = requestAnimationFrame(paso);
      })(t0);
    }
    el.addEventListener('click', function (ev) { var b = ev.target.closest('[data-r]'); if (!b) return; var r = RAZONES[+b.getAttribute('data-r')]; aplica(r[0], r[1]); });
    pinta();
  }

  /* ======================================================================
     Figura 2: los frijoles de Peirce («Deduction, Induction, and Hypothesis», 1878)
     Regla, caso y resultado: según el modo de inferencia, dos son premisas (azul) y uno es la conclusión (rojo).
     ====================================================================== */
  var MODOS = {
    deduccion: { prem: ['regla', 'caso'], conc: 'resultado' },
    induccion: { prem: ['caso', 'resultado'], conc: 'regla' },
    hipotesis: { prem: ['regla', 'resultado'], conc: 'caso' }
  };
  var ROL = { regla: 'Regla', caso: 'Caso', resultado: 'Resultado' };
  var INF = [
    { id: 'deduccion', nombre: 'Deducción', color: '#0F766E', tipo: 'analítica', pat: ['regla', 'caso', 'resultado'], des: ['aplica una regla general', 'a un caso particular'], desM: 'aplica una regla general a un caso',
      info: '<p><b>Regla:</b> todos los frijoles de esta bolsa son blancos. <b>Caso:</b> estos frijoles son de esta bolsa. <b>Resultado:</b> estos frijoles son blancos.</p><p>Para Peirce, toda deducción es «la aplicación de reglas generales a casos particulares». La llama <b>analítica</b>. En este ejemplo, si la regla y el caso son verdaderos, el resultado no puede ser falso.</p>' },
    { id: 'induccion', nombre: 'Inducción', color: '#B45309', tipo: 'sintética', pat: ['caso', 'resultado', 'regla'], des: ['generaliza: de unos casos', 'a toda la clase'], desM: 'generaliza: de unos casos a toda la clase',
      info: '<p><b>Caso:</b> estos frijoles son de esta bolsa. <b>Resultado:</b> estos frijoles son blancos. Por lo tanto, <b>regla:</b> todos los frijoles de esta bolsa son blancos.</p><p>Es «la inferencia de la regla a partir del caso y el resultado»: generaliza de algunos casos a toda una clase. Peirce dice que así vamos «remando contra la corriente» de la deducción. Es <b>sintética</b>: es «algo más que la mera aplicación de una regla general a un caso particular», y su conclusión puede fallar.</p>' },
    { id: 'hipotesis', nombre: 'Hipótesis', color: '#7C3AED', tipo: 'sintética', pat: ['regla', 'resultado', 'caso'], des: ['supone un caso que', 'explica un hecho curioso'], desM: 'supone un caso que explica un hecho',
      info: '<p><b>Regla:</b> todos los frijoles de esta bolsa son blancos. <b>Resultado:</b> estos frijoles son blancos. Por lo tanto, <b>caso:</b> estos frijoles son de esta bolsa.</p><p>Es «la inferencia de un caso a partir de una regla y un resultado». Peirce imagina que entra en un cuarto con varias bolsas de frijoles, ve un puñado de frijoles blancos sobre la mesa y, al encontrar la bolsa que solo tiene blancos, infiere «como una probabilidad, o como una conjetura razonable» que el puñado salió de ahí.</p><p>Peirce acuñó también el término <b>abducción</b>, con el que describió «el proceso de formar hipótesis explicativas» (SEP, «Abduction»).</p>' }
  ];
  function colRol(rol, sel) {
    var mo = sel && MODOS[sel];
    if (!mo) return { c: '#475569', f: '#F1F5F9', t: '' };
    return mo.conc === rol ? { c: '#E03131', tc: ROJO, f: '#FDEAEA', t: 'conclusión' } : { c: '#1565C0', tc: '#1565C0', f: '#E7F1FB', t: 'premisa' };
  }
  function chipRol(rol, x, y, w, sel) {
    var c = colRol(rol, sel);
    return '<g data-rol="' + rol + '"><rect data-k="chip" x="' + n1(x - w / 2) + '" y="' + y + '" width="' + w + '" height="44" rx="14" fill="' + c.f + '" stroke="' + c.c + '" stroke-width="2"/>' +
      T(x, c.t ? y + 19 : y + 27, ROL[rol].toUpperCase(), { s: 14, c: c.t ? c.tc : '#334155', extra: ' data-k="t1" letter-spacing=".06em"' }) +
      T(x, y + 37, c.t, { s: 14, w: 600, c: c.t ? c.tc : '#334155', extra: ' data-k="t2"' }) + '</g>';
  }
  function haloRol(rol, cx, cy, rx, ry, sel) { var c = colRol(rol, sel); return '<ellipse data-rolh="' + rol + '" cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + c.c + '" fill-opacity="' + (c.t ? '.14' : '0') + '"/>'; }
  function bolsa(cx, by, k) {
    function P(x, y) { return n1(cx + x * k) + ' ' + n1(by + y * k); }
    var s = '<path d="M' + P(-50, 0) + ' Q' + P(-68, -46) + ' ' + P(-44, -82) + ' L' + P(-28, -102) + ' Q' + P(-34, -112) + ' ' + P(-26, -118) + ' L' + P(26, -118) + ' Q' + P(34, -112) + ' ' + P(28, -102) + ' L' + P(44, -82) + ' Q' + P(68, -46) + ' ' + P(50, 0) + ' Z" fill="#D6B98C" stroke="#92400E" stroke-width="2"/>';
    s += '<path d="M' + P(-30, -100) + ' Q' + P(0, -92) + ' ' + P(30, -100) + '" fill="none" stroke="#78350F" stroke-width="' + n1(4 * k) + '" stroke-linecap="round"/>';
    s += '<ellipse cx="' + n1(cx) + '" cy="' + n1(by - 116 * k) + '" rx="' + n1(27 * k) + '" ry="' + n1(7 * k) + '" fill="#7C5A2E"/>';
    [[-12, -118], [0, -121], [12, -117], [-6, -125], [7, -126]].forEach(function (q) { s += '<ellipse cx="' + n1(cx + q[0] * k) + '" cy="' + n1(by + q[1] * k) + '" rx="' + n1(6 * k) + '" ry="' + n1(4 * k) + '" fill="#FFFFFF" stroke="#94A3B8"/>'; });
    return s;
  }
  function mesa(cx, ty, k) {
    var s = '<rect x="' + n1(cx - 70 * k) + '" y="' + n1(ty) + '" width="' + n1(140 * k) + '" height="' + n1(10 * k) + '" rx="3" fill="#A16207"/>';
    s += '<rect x="' + n1(cx - 60 * k) + '" y="' + n1(ty + 10 * k) + '" width="' + n1(8 * k) + '" height="' + n1(26 * k) + '" fill="#854D0E"/><rect x="' + n1(cx + 52 * k) + '" y="' + n1(ty + 10 * k) + '" width="' + n1(8 * k) + '" height="' + n1(26 * k) + '" fill="#854D0E"/>';
    [[-18, -6], [-6, -9], [6, -5], [18, -8], [0, -15], [12, -16], [-12, -15]].forEach(function (q) { s += '<ellipse cx="' + n1(cx + q[0] * k) + '" cy="' + n1(ty + q[1] * k) + '" rx="' + n1(6 * k) + '" ry="' + n1(4 * k) + '" fill="#FFFFFF" stroke="#94A3B8"/>'; });
    return s;
  }
  function arcoSvg(a, c, b, sel) {
    var col = colRol('caso', sel), dx = b[0] - c[0], dy = b[1] - c[1], l = Math.sqrt(dx * dx + dy * dy), ux = dx / l, uy = dy / l, nx = -uy, ny = ux;
    var e = [b[0] - ux * 4, b[1] - uy * 4], pts = [[e[0] + ux * 6, e[1] + uy * 6], [e[0] - ux * 10 + nx * 8, e[1] - uy * 10 + ny * 8], [e[0] - ux * 10 - nx * 8, e[1] - uy * 10 - ny * 8]];
    var d = 'M' + a[0] + ' ' + a[1] + ' Q' + c[0] + ' ' + c[1] + ' ' + n1(e[0] - ux * 8) + ' ' + n1(e[1] - uy * 8);
    var s = '<path data-k="arco" d="' + d + '" fill="none" stroke="' + col.c + '" stroke-width="3.5" stroke-dasharray="9 6"/>';
    s += '<polygon data-k="punta" points="' + pts.map(function (q) { return n1(q[0]) + ',' + n1(q[1]); }).join(' ') + '" fill="' + col.c + '"/>';
    if (!RMQ) s += '<ellipse rx="6" ry="4" fill="#FFFFFF" stroke="#64748B"><animateMotion dur="3.2s" repeatCount="indefinite" path="' + d + '"/></ellipse>';
    return s;
  }
  function patSvg(it, x, y, s, linea2) {
    var c = function (r) { return MODOS[it.id].conc === r ? ROJO : '#1565C0'; };
    var a = '<tspan fill="' + c(it.pat[0]) + '">' + ROL[it.pat[0]] + '</tspan> + <tspan fill="' + c(it.pat[1]) + '">' + ROL[it.pat[1]] + '</tspan>';
    var b = '⇒ <tspan fill="' + c(it.pat[2]) + '">' + ROL[it.pat[2]] + '</tspan>';
    return linea2 ? T(x, y, a, { s: s, c: '#1E293B' }) + T(x, y + 20, b, { s: s, c: '#1E293B' }) : T(x, y, a + ' ' + b, { s: s, c: '#1E293B' });
  }
  function svgFrijoles(api) {
    var m = !!(api && api.movil), sel = api && api.sel, W = m ? 360 : 720, H = m ? 694 : 424, s;
    s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="Los frijoles de Peirce: una bolsa de frijoles blancos (la regla), un puñado de frijoles blancos sobre la mesa (el resultado) y una flecha que indica que el puñado salió de la bolsa (el caso). Abajo, los tres modos de inferencia: deducción, inducción e hipótesis">';
    s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>';
    if (m) {
      s += chipRol('caso', 180, 8, 150, sel) + T(180, 72, 'Estos frijoles son de esta bolsa', { s: 14, w: 600, c: '#334155' });
      s += haloRol('regla', 80, 170, 70, 66, sel) + haloRol('resultado', 280, 192, 74, 44, sel);
      s += bolsa(80, 226, 0.9) + mesa(280, 196, 0.95) + arcoSvg([112, 122], [185, 40], [262, 176], sel);
      s += chipRol('regla', 80, 238, 150, sel) + chipRol('resultado', 280, 238, 150, sel);
      s += T(80, 302, 'Todos los frijoles', { s: 14, w: 600, c: '#334155' }) + T(80, 320, 'de esta bolsa', { s: 14, w: 600, c: '#334155' }) + T(80, 338, 'son blancos', { s: 14, w: 600, c: '#334155' });
      s += T(280, 302, 'Estos frijoles', { s: 14, w: 600, c: '#334155' }) + T(280, 320, 'son blancos', { s: 14, w: 600, c: '#334155' });
      INF.forEach(function (it, i) {
        var y = 356 + i * 112;
        s += '<g data-id="' + it.id + '"><rect x="10" y="' + y + '" width="340" height="102" rx="14" fill="#FFFFFF" stroke="' + it.color + '" stroke-width="2"/>' +
          '<path d="M10 ' + (y + 32) + ' V' + (y + 14) + ' Q10 ' + y + ' 24 ' + y + ' H336 Q350 ' + y + ' 350 ' + (y + 14) + ' V' + (y + 32) + ' Z" fill="' + it.color + '"/>' +
          T(24, y + 22, it.nombre, { s: 16, c: '#FFFFFF', a: 'start' }) + T(336, y + 22, it.tipo, { s: 14, w: 600, c: '#FFFFFF', a: 'end', extra: ' font-style="italic"' }) +
          patSvg(it, 180, y + 58, 15, false) + T(180, y + 84, it.desM, { s: 14, w: 600, c: '#334155' }) + '</g>';
      });
    } else {
      s += haloRol('regla', 130, 140, 86, 78, sel) + haloRol('resultado', 590, 168, 96, 52, sel);
      s += bolsa(130, 200, 1) + mesa(590, 176, 1) + arcoSvg([160, 86], [362, -4], [572, 148], sel);
      s += chipRol('regla', 130, 6, 170, sel) + chipRol('caso', 362, 2, 170, sel) + chipRol('resultado', 590, 6, 170, sel);
      s += T(130, 226, 'Todos los frijoles de', { s: 14, w: 600, c: '#334155' }) + T(130, 244, 'esta bolsa son blancos', { s: 14, w: 600, c: '#334155' });
      s += T(362, 108, 'Estos frijoles son', { s: 14, w: 600, c: '#334155' }) + T(362, 126, 'de esta bolsa', { s: 14, w: 600, c: '#334155' });
      s += T(590, 226, 'Estos frijoles', { s: 14, w: 600, c: '#334155' }) + T(590, 244, 'son blancos', { s: 14, w: 600, c: '#334155' });
      INF.forEach(function (it, i) {
        var x = 12 + i * 236, y = 262;
        s += '<g data-id="' + it.id + '"><rect x="' + x + '" y="' + y + '" width="224" height="150" rx="14" fill="#FFFFFF" stroke="' + it.color + '" stroke-width="2"/>' +
          '<path d="M' + x + ' ' + (y + 36) + ' V' + (y + 14) + ' Q' + x + ' ' + y + ' ' + (x + 14) + ' ' + y + ' H' + (x + 210) + ' Q' + (x + 224) + ' ' + y + ' ' + (x + 224) + ' ' + (y + 14) + ' V' + (y + 36) + ' Z" fill="' + it.color + '"/>' +
          T(x + 112, y + 25, it.nombre, { s: 17, c: '#FFFFFF' }) + patSvg(it, x + 112, y + 62, 15, true) +
          T(x + 112, y + 106, it.tipo, { s: 14, w: 700, c: it.color, extra: ' font-style="italic"' }) + T(x + 112, y + 126, it.des[0], { s: 14, w: 600, c: '#334155' }) + T(x + 112, y + 144, it.des[1], { s: 14, w: 600, c: '#334155' }) + '</g>';
      });
    }
    return s + '</svg>';
  }
  /* al elegir un modo se recolorean, sin redibujar, la regla, el caso y el resultado (premisas en azul, conclusión en rojo) */
  function pintaRoles(svg, sel) {
    if (!svg) return;
    ['regla', 'caso', 'resultado'].forEach(function (r) {
      var c = colRol(r, sel), g = svg.querySelector('[data-rol="' + r + '"]'); if (!g) return;
      var ch = g.querySelector('[data-k="chip"]'), t1 = g.querySelector('[data-k="t1"]'), t2 = g.querySelector('[data-k="t2"]'), y = +ch.getAttribute('y');
      ch.setAttribute('fill', c.f); ch.setAttribute('stroke', c.c);
      t1.setAttribute('fill', c.t ? c.tc : '#334155'); t1.setAttribute('y', c.t ? y + 19 : y + 27);
      t2.textContent = c.t; t2.setAttribute('fill', c.t ? c.tc : '#334155');
      var h = svg.querySelector('[data-rolh="' + r + '"]'); if (h) { h.setAttribute('fill', c.c); h.setAttribute('fill-opacity', c.t ? '.14' : '0'); }
    });
    var cc = colRol('caso', sel).c, a = svg.querySelector('[data-k="arco"]'), p = svg.querySelector('[data-k="punta"]');
    if (a) a.setAttribute('stroke', cc); if (p) p.setAttribute('fill', cc);
  }
  function curvaArco(u) {
    var P0 = [-1.45, 1.42], P1 = [0, 3.0], P2 = [1.45, 1.05], a = (1 - u) * (1 - u), b = 2 * u * (1 - u), c = u * u;
    return [a * P0[0] + b * P1[0] + c * P2[0], a * P0[1] + b * P1[1] + c * P2[1], 0];
  }
  function pintaRoles3d(d, sel) {
    var rgb = window.M3D.color.rgb;
    ['regla', 'caso', 'resultado'].forEach(function (r) {
      var c = colRol(r, sel);
      d.etq[r].texto = ROL[r] + (c.t ? ' · ' + c.t : ''); d.etq[r].color = rgb(c.c); d.etq[r].fondo = c.f;
      if (d.halo[r]) { d.halo[r].color = rgb(c.c); d.halo[r].alfa = c.t ? 0.2 : 0.07; }
    });
    var cc = rgb(sel ? colRol('caso', sel).c : '#64748B'); d.tubo.color = cc; d.punta.color = cc;
  }
  function escenaFrijoles(esc, M, api) {
    esc.agrega(M.cilindro(3.3, 3.3, 0.06, 56, { color: '#E2E8F0', alfa: 0.85, pos: [0, -0.03, 0.4], selec: false, capa: -1 }));
    var d = { etq: {}, halo: {}, placas: {}, viaja: null }, i;
    /* la bolsa (regla) */
    var gb = M.grupo([], { pos: [-1.6, 0, 0] });
    gb.agrega(M.torno([[0, 0.02], [0.42, 0.04], [0.56, 0.3], [0.58, 0.7], [0.46, 1.05], [0.3, 1.22], [0.27, 1.3], [0.34, 1.4]], 26, { color: '#C8A27A', doble: true, selec: false }));
    gb.agrega(M.toro(0.29, 0.035, 26, 8, { color: '#78350F', pos: [0, 1.24, 0], selec: false }));
    gb.agrega(M.cilindro(0.31, 0.31, 0.02, 24, { color: '#5B3A1E', pos: [0, 1.36, 0], selec: false }));
    [[-0.1, 0.02], [0.08, -0.06], [0.02, 0.1], [-0.05, -0.1], [0.12, 0.08]].forEach(function (q) { gb.agrega(M.esfera(0.075, 6, 10, { color: '#F8FAFC', pos: [q[0], 1.41, q[1]], esc: [1.3, 0.8, 0.9], selec: false })); });
    /* la mesa con el puñado (resultado) */
    var gm = M.grupo([], { pos: [1.6, 0, 0] });
    gm.agrega(M.caja(1.3, 0.08, 0.85, { color: '#A16207', pos: [0, 0.74, 0], selec: false }));
    [[-0.55, -0.32], [0.55, -0.32], [-0.55, 0.32], [0.55, 0.32]].forEach(function (q) { gm.agrega(M.cilindro(0.04, 0.04, 0.7, 8, { color: '#854D0E', pos: [q[0], 0.35, q[1]], selec: false })); });
    [[-0.16, 0.05], [-0.04, -0.08], [0.09, 0.04], [0.2, -0.05], [0.02, 0.15], [-0.12, -0.16], [0.14, 0.17]].forEach(function (q) { gm.agrega(M.esfera(0.075, 6, 10, { color: '#F8FAFC', pos: [q[0], 0.83, q[1]], esc: [1.3, 0.8, 0.9], selec: false })); });
    /* el arco (caso): el puñado salió de esta bolsa */
    var pts = []; for (i = 0; i <= 18; i++) pts.push(curvaArco(i / 18 * 0.9));
    d.tubo = M.tubo(pts, 0.035, 8, { color: '#64748B', selec: false });
    var pe = curvaArco(0.9), pf = curvaArco(1), vx = pf[0] - pe[0], vy = pf[1] - pe[1], lv = Math.sqrt(vx * vx + vy * vy); vx /= lv; vy /= lv;
    d.punta = M.cono(0.1, 0.24, 12, { color: '#64748B', pos: [pe[0] + vx * 0.12, pe[1] + vy * 0.12, 0], rot: [0, 0, Math.atan2(-vx, vy)], selec: false });
    d.viaja = M.esfera(0.07, 6, 10, { color: '#FFFFFF', esc: [1.3, 0.8, 0.9], selec: false });
    d.halo.regla = M.punto([-1.6, 0.75, 0], 0.95, { color: '#475569', alfa: 0.07, selec: false });
    d.halo.resultado = M.punto([1.6, 0.85, 0], 0.85, { color: '#475569', alfa: 0.07, selec: false });
    d.etq.regla = M.etiqueta([-1.6, 1.9, 0], 'Regla', { siempre: true, color: '#475569', fondo: '#F1F5F9', selec: false });
    d.etq.caso = M.etiqueta([0, 2.42, 0], 'Caso', { siempre: true, color: '#475569', fondo: '#F1F5F9', selec: false });
    d.etq.resultado = M.etiqueta([1.95, 1.18, 0], 'Resultado', { siempre: true, color: '#475569', fondo: '#F1F5F9', selec: false });
    esc.agrega(d.halo.regla, d.halo.resultado, gb, gm, d.tubo, d.punta, d.viaja, d.etq.regla, d.etq.caso, d.etq.resultado);
    /* tres placas, una por modo de inferencia (son las piezas que se eligen) */
    INF.forEach(function (it, j) {
      var gp = M.grupo([], { id: it.id, pos: [-1.38 + j * 1.38, 0.28, 1.75] });
      gp.agrega(M.caja(1.14, 0.44, 0.08, { color: it.color, textos: [null, null, null, null, it.nombre, null], textoColor: '#FFFFFF' }));
      esc.agrega(gp); d.placas[it.id] = gp;
    });
    pintaRoles3d(d, api && api.sel);
    esc.cada(function (t) { var u = (t * 0.32) % 1, p = curvaArco(u * 0.97); d.viaja.pos = [p[0], p[1], 0]; });
    esc.datos = d;
  }
  function selFrijoles(id, api) {
    pintaRoles(api.fig.querySelector('.f23__2d svg'), id);
    var e = api.esc; if (!e || !e.datos) return;
    pintaRoles3d(e.datos, id);
    INF.forEach(function (it) { e.anima(e.datos.placas[it.id], { esc: it.id === id ? 1.12 : 1 }, 320); });
    e.pide();
  }

  /* ======================================================================
     Laboratorio: ¿todos los frijoles de esta bolsa son blancos? (inducción y falsación)
     Bolsa de 40 frijoles: con probabilidad 1/2 todos son blancos; si no, uno (escondido) es negro.
     Si hubiera un negro, la probabilidad de no haberlo visto tras n extracciones sin reemplazo es (40 − n)/40.
     ====================================================================== */
  var NB = 40;
  function labFrijoles(el) {
    el.innerHTML = '<div class="fil-fr"><p class="fil-fr__regla">Regla que pones a prueba: <b>«Todos los frijoles de esta bolsa son blancos»</b>.</p>' +
      '<div class="fil-hi__btns"><button type="button" class="btn-lab" data-n="1">Sacar un frijol</button><button type="button" class="btn-lab" data-n="5">Sacar 5</button><button type="button" class="btn-lab btn-lab--sec" data-n="0">Nueva bolsa</button></div>' +
      '<div class="fil-fr__bolsa" role="img" aria-label="Frijoles sacados de la bolsa"></div><p class="fil-fr__estado" aria-live="polite"></p><div class="fil-fr__calc"></div></div>';
    var bol = el.querySelector('.fil-fr__bolsa'), est = el.querySelector('.fil-fr__estado'), calc = el.querySelector('.fil-fr__calc');
    var E = { n: 0, k: -1, neg: false };
    function prepara(conNegro, k) {
      E.n = 0; E.neg = false; E.k = conNegro ? (k == null ? Math.floor(Math.random() * NB) : k) : -1;
      var h = ''; for (var i = 0; i < NB; i++) h += '<span class="fil-fr__b" data-i="' + i + '"></span>';
      bol.innerHTML = h; pinta();
    }
    function saca(c) {
      for (var j = 0; j < c && E.n < NB && !E.neg; j++) {
        var b = bol.children[E.n], negro = E.n === E.k;
        b.classList.add(negro ? 'neg' : 'bla'); if (negro) E.neg = true;
        E.n++;
      }
      pinta();
    }
    function pinta() {
      var n = E.n, fin = E.neg || n >= NB;
      [].forEach.call(el.querySelectorAll('[data-n="1"],[data-n="5"]'), function (b) { b.disabled = fin; });
      bol.setAttribute('aria-label', 'Frijoles sacados: ' + n + ' de ' + NB + (E.neg ? '; salió uno negro' : ''));
      if (E.neg) {
        est.className = 'fil-fr__estado no';
        est.innerHTML = '<b>¡Salió un frijol negro en la extracción ' + n + '!</b> La regla queda <b>refutada</b>: no importa cuántos blancos salieron antes; basta un solo contraejemplo.';
        calc.innerHTML = '<p class="fil-fr__p">Un caso que contradice la regla basta para saber que es falsa. Esta es la asimetría que señaló Popper: una regla universal no se puede verificar con la experiencia, pero sí se puede refutar.</p>';
        return;
      }
      if (n >= NB) {
        est.className = 'fil-fr__estado ok';
        est.innerHTML = '<b>Revisaste los ' + NB + ' frijoles y todos son blancos.</b> Para esta bolsa la regla quedó comprobada por <b>enumeración completa</b>. Una ley de la naturaleza, en cambio, habla de casos sin número: nunca se pueden revisar todos.';
      } else {
        est.className = 'fil-fr__estado';
        est.innerHTML = n ? '<b>Llevas ' + n + (n === 1 ? ' frijol blanco' : ' frijoles blancos') + '.</b> La regla sigue <b>sin refutar</b>, pero todavía no está demostrada: quedan ' + (NB - n) + ' en la bolsa.' :
          'La bolsa tiene ' + NB + ' frijoles. La computadora la preparó así: con probabilidad 1/2 todos son blancos; si no, uno de los ' + NB + ' es negro. Saca frijoles y decide.';
      }
      var r = NB - n, g = mcd(r, NB), dec = r / NB, c40 = '<span class="fil-cp">' + NB + '</span>';
      /* (40 − n)/40, simplificada; el resultado (fracción y decimal) va en rojo */
      var res = r === 0 ? frac(0, NB) + ' = <span class="fil-fr__res">0</span>' : r === NB ? frac(NB, NB) + ' = <span class="fil-fr__res">1 (100 %)</span>' :
        (g > 1 ? frac(r, NB) + ' = ' : '') + frac(r / g, NB / g, 'fil-frac--r') + ' = <span class="fil-fr__res">' + String(dec) + ' (' + String(Math.round(dec * 1000) / 10) + ' %)</span>';
      calc.innerHTML = '<p class="fil-fr__p">Si en la bolsa hubiera un frijol negro, ¿qué probabilidad hay de <b>no</b> haberlo visto todavía?</p>' +
        '<p class="fil-fr__f">P = ' + frac(c40 + ' − <span class="fil-cq">n</span>', c40) + ' = ' + frac(c40 + ' − <span class="fil-cq">' + n + '</span>', c40) + ' = ' + res + '</p>' +
        '<p class="fil-fr__p fil-fr__por">¿De dónde sale? Si el negro existe, puede estar en cualquiera de los ' + NB + ' lugares con la misma probabilidad; no lo has visto si está entre los ' + NB + ' − n que siguen en la bolsa. Mientras quede alguno, la regla no está demostrada.</p>';
    }
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-n]'); if (!b) return;
      var c = +b.getAttribute('data-n');
      if (c === 0) prepara(Math.random() < 0.5); else saca(c);
    });
    FIL.labs = FIL.labs || {}; FIL.labs.frijoles = { prepara: prepara, saca: saca, estado: E };
    prepara(Math.random() < 0.5);
  }

  /* ======================================================================
     Clasificador del desarrollo: ¿creer, saber o conocer? (Villoro)
     ====================================================================== */
  var CATS_V = [{ id: 'creer', nombre: 'Creer', color: '#64748B' }, { id: 'saber', nombre: 'Saber', color: '#1565C0' }, { id: 'conocer', nombre: 'Conocer', color: '#0F766E' }];
  var CATS_I = [{ id: 'deduccion', nombre: 'Deducción', color: '#0F766E' }, { id: 'induccion', nombre: 'Inducción', color: '#B45309' }, { id: 'hipotesis', nombre: 'Hipótesis', color: '#7C3AED' }];

  FIL.pagina({
    area: 'FIL', color: '#9A4A00',
    hero: { pregunta: '¿Cómo sabemos que algo es verdad?', deco: ['ἐπιστήμη', 'δόξα', 'ἀλήθεια', 'λόγος', 'νόησις', 'εἰκασία', '∴', '?'] },
    secciones: [
      {
        id: 'conocer', nav: '1. Creer, saber, conocer', apr: 2, titulo: '¿Qué es conocer? Creer, saber y conocer', color: '#9A4A00',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: ¿qué sabes y cómo lo sabes?', h: ['Responde por escrito, con tus palabras. Al final del tema vas a revisar tus respuestas.', '<b>1.</b> ¿Qué diferencia hay entre <i>creer</i> que algo es cierto y <i>saberlo</i>? <b>2.</b> ¿Puedes estar completamente seguro de algo y, aun así, estar equivocado? Da un ejemplo. <b>3.</b> Escribe algo que sabes y explica <b>cómo</b> lo sabes: ¿lo viste, te lo contaron, lo leíste, lo calculaste, lo comprobaste?'] },
          { t: 'p', h: ['La rama de la filosofía que estudia estos problemas se llama <b>teoría del conocimiento</b> o <b>epistemología</b> (del griego <i>epistḗmē</i>, conocimiento). Pregunta qué es conocer, qué diferencia hay entre conocer y solo opinar, qué es la verdad y con qué criterios y métodos podemos alcanzarla.', 'En el habla de todos los días usamos tres verbos distintos: «<b>creo</b> que mañana va a llover», «<b>sé</b> que 84 no es un número primo», «<b>conozco</b> a mi vecina». ¿Significan lo mismo?'] },
          { t: 'h', h: 'Platón: la opinión verdadera no basta' },
          { t: 'p', h: 'En el diálogo <i>Menón</i>, Sócrates se pregunta por qué el conocimiento vale más que la <b>opinión correcta</b>, si las dos nos guían igual de bien. Responde con una imagen: las estatuas de Dédalo, el legendario escultor que, según una vieja leyenda, hacía estatuas que podían moverse. Si no se las ata, se escapan; si se las ata, se quedan en su lugar (97d).' },
          { t: 'cita', txt: '[…] Me refiero a las opiniones verdaderas. Mientras permanecen con nosotros son una posesión hermosa y producen todo tipo de bienes; pero no quieren quedarse mucho tiempo, sino que se escapan del alma humana, de modo que no valen gran cosa hasta que uno las ata con un razonamiento de la causa. […] Y cuando ya están atadas, en primer lugar se vuelven conocimiento y, en segundo lugar, permanecen. Por eso el conocimiento vale más que la opinión correcta: se distingue de ella por su atadura.', autor: 'Platón', obra: 'Menón', ref: '97e-98a', nota: 'Traducción propia a partir de la versión inglesa de W. R. M. Lamb y del texto griego (Perseus Digital Library): «αἰτίας λογισμῷ», «con un razonamiento de la causa». En la parte omitida, Sócrates dice que ese proceso es la reminiscencia. En español: Platón, <i>Diálogos</i>, Gredos.' },
          { t: 'p', h: 'En el <i>Teeteto</i>, Sócrates pone un ejemplo: en un juicio por un robo del que no hubo testigos, quienes hablan ante el tribunal no pueden enseñar a los jueces la verdad de lo que pasó, pero sí pueden persuadirlos. Si los jueces quedan persuadidos de lo que es verdad, tienen una opinión verdadera sobre algo que solo puede saber quien lo vio, pero no conocimiento: juzgaron de oídas (201b-c). Teeteto recuerda entonces una definición:' },
          { t: 'cita', txt: '¡Ah, sí! Ahora recuerdo, Sócrates, que le oí a alguien hacer esa distinción; lo había olvidado. Decía que el conocimiento es la opinión verdadera acompañada de razón, y que la opinión verdadera sin razón queda fuera del conocimiento.', autor: 'Platón', obra: 'Teeteto', ref: '201c-d', nota: 'Habla Teeteto. Traducción propia a partir de la versión inglesa de H. N. Fowler (1921) y del texto griego (Perseus): «τὴν μὲν μετὰ λόγου ἀληθῆ δόξαν ἐπιστήμην εἶναι». En español: Gredos.' },
          { t: 'p', h: 'El diálogo termina sin una definición aceptada: Sócrates examina y rechaza tres propuestas —el conocimiento como percepción, como opinión verdadera y como opinión verdadera con una explicación (<i>lógos</i>)— (210a-b). Por eso se dice que es un diálogo <b>aporético</b>: termina en una aporía, una dificultad sin salida (SEP, «Plato on Knowledge in the Theaetetus»).' },
          { t: 'h', h: 'El análisis tradicional: creencia verdadera y justificada' },
          { t: 'p', h: 'En el siglo XX se volvió común resumir así lo que es saber: <b>S sabe que p si y solo si</b> p es verdadera, S cree que p y S está justificado al creer que p (SEP, «The Analysis of Knowledge»). La SEP advierte que este análisis «tradicional» lo formularon sobre todo quienes lo atacaron en el siglo XX.' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: 'V', tit: '1. Verdad', tag: 'p es verdadera', color: '#15803D', h: 'Lo falso no se puede saber. Por ejemplo, 84 no es primo (84 = 2 × 42), así que nadie puede saber que 84 es primo.' },
            { ico: 'C', tit: '2. Creencia', tag: 'S cree que p', color: '#1565C0', h: 'Solo se puede saber lo que se cree: si no crees algo, no lo sabes. Aquí «creer» significa creer de lleno, no solo considerarlo probable.' },
            { ico: 'J', tit: '3. Justificación', tag: 'S tiene buenas razones', color: '#9A4A00', h: 'Hace falta un apoyo suficiente. Se suele remontar al <i>Teeteto</i>: los jueces persuadidos por un orador no saben, aunque acierten.' }
          ] },
          { t: 'p', h: 'En 1963, Edmund Gettier publicó un artículo de tres páginas, «¿Es conocimiento la creencia verdadera justificada?», con dos casos en los que alguien tiene una creencia verdadera y justificada… y aun así no sabe. Casos parecidos ya se habían pensado antes. Ábrelos:' },
          { t: 'acordeon', items: [
            { tit: 'Dharmottara (India, hacia el año 770): el espejismo', h: '«Imagina que buscamos agua en un día caluroso. De pronto vemos agua, o eso creemos. En realidad no vemos agua, sino un espejismo; pero al llegar al lugar tenemos suerte y encontramos agua justo ahí, debajo de una roca. ¿Podemos decir que teníamos verdadero conocimiento del agua?» La respuesta parece ser que no: solo tuvimos suerte.' },
            { tit: 'Pedro de Mantua (Italia, siglo XIV): Platón corre', h: 'Platón está junto a ti y sabes que va corriendo, pero lo confundes con Sócrates, así que crees firmemente que Sócrates va corriendo. Y resulta que Sócrates sí va corriendo… en Roma, aunque tú no lo sabes.' },
            { tit: 'Bertrand Russell: el reloj parado', h: '«Si miras un reloj que crees que funciona, pero que en realidad está parado, y lo miras justo en un momento en que marca la hora correcta, adquirirás una creencia verdadera sobre la hora, pero no se puede decir con propiedad que tengas conocimiento.»' },
            { tit: 'Edmund Gettier (1963): el Ford y Barcelona', h: ['Smith tiene buenas razones para creer que Jones tiene un Ford. Elige al azar un lugar y deduce: «Jones tiene un Ford o Brown está en Barcelona». Como dedujo esto de algo que tenía buenas razones para creer, su creencia está justificada.', 'Pero Jones no tiene un Ford: maneja un auto rentado. Y, por pura casualidad, Brown sí está en Barcelona. La creencia de Smith es verdadera y justificada, pero intuitivamente <b>no es conocimiento</b> (Gettier, 1963, p. 123).'] }
          ] },
          { t: 'nota', k: 'tip', h: 'La lección que la SEP saca de estos casos: una creencia verdadera y justificada puede ser verdadera <b>por suerte</b>, y lo que es verdadero por suerte no parece conocimiento. Desde 1963 se han propuesto muchas maneras de corregir o sustituir el análisis tradicional.' },
          { t: 'h', h: 'Luis Villoro: creer, saber, conocer' },
          { t: 'p', h: 'El filósofo Luis Villoro (Barcelona, 1922 – Ciudad de México, 2014) escribió <i>Creer, saber, conocer</i> (Siglo XXI, 1982), uno de los libros que recomienda el programa. Villoro señala que el español distingue entre «saber» y «conocer», distinción que el inglés no tiene (G. Hurtado, «Una relectura de <i>Creer, saber, conocer</i>», 2024-2025).' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '≈', tit: 'Creer', tag: 'estar cierto o suponer', color: '#64748B', h: 'En sentido fuerte creemos algo cuando estamos ciertos de ello; en sentido débil, cuando lo conjeturamos o suponemos. Pero, vista desde fuera, alguien puede estar cierto de algo y no saberlo: <b>estar cierto no implica saber</b>.' },
            { ico: '✓', tit: 'Saber', tag: 'razones objetivamente suficientes', color: '#1565C0', h: '<b>S sabe que p si y solo si</b>: 1) S cree que p y 2) S tiene razones objetivamente suficientes para creer que p. Son las razones suficientes para cualquier miembro de la <b>comunidad epistémica</b> que las considere, accesibles a todos en ella y sin otras razones que las revoquen.' },
            { ico: '◉', tit: 'Conocer', tag: 'experiencia directa', color: '#0F766E', h: 'Conocemos objetos o personas. Conocer x exige 1) tener o haber tenido experiencias directas de x; 2) integrar esas experiencias en la unidad de un objeto; 3) poder responder adecuadamente ante x. Quien conoce París ha estado ahí, reconoce sus calles y sabe responder preguntas sobre ella.' }
          ] },
          { t: 'nota', k: 'ojo', h: 'Lo más polémico de Villoro: quita de la definición la cláusula «p es verdadera». Para él, el saber es comunitario e histórico: lo que hoy es un saber puede no serlo mañana, y alguien puede saber que p aunque p no sea verdadera. Así, piensa, nos salvamos del escéptico: salvo las verdades necesarias, nuestras creencias son falibles y, si el saber exigiera la verdad, nunca podríamos asegurar que alguien sabe algo (Hurtado, pp. 238-239).' },
          { t: 'clasifica', tit: 'Laboratorio: ¿creer, saber o conocer?', h: 'Aplica la distinción de Villoro. Elige una opción en cada tarjeta y lee la explicación.', cats: CATS_V, items: [
            { txt: '«Estoy seguro de que mañana no va a llover; lo presiento.»', cat: 'creer', por: 'Es una creencia, incluso firme; pero estar cierto no basta: no da razones que cualquiera pueda revisar.' },
            { txt: '«El agua hierve a unos 100 °C al nivel del mar: lo dicen los experimentos que cualquiera puede repetir.»', cat: 'saber', por: 'Hay razones objetivamente suficientes, accesibles a toda la comunidad epistémica.' },
            { txt: '«Conozco a mi abuela: he vivido con ella, sé cómo reacciona y qué le gusta.»', cat: 'conocer', por: 'Hay experiencia directa de una persona, integrada en la unidad de alguien y con respuestas adecuadas ante ella.' },
            { txt: '«Supongo que el examen será el lunes.»', cat: 'creer', por: 'Es una creencia en sentido débil: una conjetura.' },
            { txt: '«Sé que 84 no es primo: 84 = 2 × 42.»', cat: 'saber', por: 'Cualquiera puede comprobar la razón: es objetivamente suficiente.' },
            { txt: '«Conozco el centro de Oaxaca: he caminado sus calles y reconozco sus edificios.»', cat: 'conocer', por: 'Es como el ejemplo de París: haber estado ahí, reconocer sus partes y poder responder sobre el lugar.' }
          ] },
          { t: 'intenta', tit: 'Actividad: Inténtalo tú mismo', h: ['Escribe un caso al estilo de Gettier: alguien tiene una creencia verdadera y justificada, pero acierta por suerte. Explica por qué no es conocimiento.', 'Según Villoro, ¿qué tendría que pasar para que una creencia tuya se convirtiera en saber? ¿Quiénes forman tu comunidad epistémica cuando se trata de ciencias, de historia o de lo que pasa en tu colonia?'] }
        ]
      },
      {
        id: 'linea', nav: '2. La línea dividida', apr: 2, titulo: 'Grados del conocimiento: la línea dividida de Platón', color: '#0F766E',
        bloques: [
          { t: 'p', h: 'En el libro VI de la <i>República</i>, Sócrates compara la idea del bien con el Sol. Así como el Sol da a las cosas visibles la posibilidad de ser vistas —y también su generación, su crecimiento y su alimento—, el bien da a los objetos del conocimiento la posibilidad de ser conocidos y también su ser y su esencia, aunque el bien mismo está más allá de la esencia (509b).' },
          { t: 'cita', txt: 'Esto es, pues, lo que yo llamaba el hijo del bien, que el bien engendró a su semejanza: lo que el bien es en la región inteligible respecto de la inteligencia y de sus objetos, eso es el Sol en el mundo visible respecto de la vista y de sus objetos.', autor: 'Platón', obra: 'República', ref: 'VI, 508b-c', nota: 'Traducción propia a partir de la versión inglesa de P. Shorey (Perseus Digital Library). En español: Platón, <i>República</i>, Gredos.' },
          { t: 'p', h: 'Enseguida Sócrates propone otra imagen para ordenar los grados del conocimiento: una línea.' },
          { t: 'cita', txt: 'Toma una línea cortada en dos secciones desiguales y corta otra vez cada sección en la misma razón —la del género visible y la del inteligible—, y tendrás, según su claridad u oscuridad relativas, en la sección de lo visible, primero las imágenes. Llamo imágenes, en primer lugar, a las sombras; después, a los reflejos en el agua y en las superficies densas, lisas y brillantes, y a todo lo de esa clase.', autor: 'Platón', obra: 'República', ref: 'VI, 509d-510a', nota: 'Traducción propia a partir de la versión inglesa de P. Shorey y del texto griego de Burnet (Perseus): «γραμμὴν δίχα τετμημένην λαβὼν ἄνισα τμήματα, πάλιν τέμνε ἑκάτερον τὸ τμῆμα ἀνὰ τὸν αὐτὸν λόγον». Shorey anota que no es seguro cuál de las dos secciones es la más larga.' },
          { t: 'fig', cfg: { id: 'linea', titulo: 'La línea dividida (República VI, 509d-511e)', desc: 'Una línea cortada en lo visible y lo inteligible; cada sección, cortada otra vez en la misma razón. De abajo arriba: conjetura, creencia, pensamiento discursivo e inteligencia.', items: SEG, svg: svgLinea, escena: escenaLinea, alSeleccionar: selLinea,
            vista: { yaw: 0.38, pitch: 0.16, dist: 7.4, distMovil: 5.6, autoGiro: 0, objetivo: [0.3, 2.05, 0], aspecto: 0.62, aspectoMovil: 1.2 }, pie: 'Fuente: Platón, <i>República</i> VI, 509d-511e (trad. P. Shorey). Las fracciones dan la longitud de cada sección cuando la razón de los cortes es la que eliges en el laboratorio. En 3D, cada sección es un bloque y a su lado está su emblema.' } },
          { t: 'lab', tit: 'Laboratorio: corta tú la línea', h: 'Elige la razón de los cortes. La figura cambia en 2D y en 3D, y abajo ves el cálculo de cada sección. ¿Qué pasa siempre con las dos secciones de en medio?', init: labLinea },
          { t: 'tabla', cab: ['Sección', 'Objetos', 'Estado del alma', 'Pasaje'], filas: [
            ['D', 'Las ideas, hasta el principio que no es hipótesis (dialéctica)', 'Inteligencia (<i>nóesis</i>)', '511b-c'],
            ['C', 'Objetos matemáticos («el cuadrado en sí»), a partir de hipótesis', 'Pensamiento discursivo (<i>diánoia</i>)', '510b-511a'],
            ['B', 'Animales, plantas y objetos fabricados', 'Creencia (<i>pístis</i>)', '510a'],
            ['A', 'Sombras y reflejos', 'Conjetura (<i>eikasía</i>)', '509e-510a']
          ], pie: 'Platón pide ordenar los cuatro estados «en proporción»: participan de la claridad y la precisión en el mismo grado en que sus objetos participan de la verdad y la realidad (511d-e).' },
          { t: 'nota', k: 'dato', h: 'La proporción del texto: «lo que lo opinable es a lo cognoscible, eso es la imagen a aquello de lo que es imagen» (510a). En símbolos: (A + B) : (C + D) = A : B. Con el laboratorio puedes comprobar algo que el texto no menciona: si los cortes se hacen en la misma razón, <b>B y C siempre miden lo mismo</b>.' },
          { t: 'p', h: 'Justo después, al comenzar el libro VII (514a), Platón narra la alegoría de la caverna, otra imagen del camino que va de las sombras a la luz.' },
          { t: 'intenta', tit: 'Actividad: ¿en qué sección estás?', h: ['Ubica cada caso en una sección de la línea y justifica: <b>a)</b> tu reflejo en una ventana; <b>b)</b> el árbol que está frente a tu casa; <b>c)</b> la demostración del teorema de Pitágoras con un triángulo dibujado en el pizarrón; <b>d)</b> la pregunta «¿qué es la justicia?», discutida sin apoyarse en ejemplos.', 'Para pensar: ¿en qué sección pondrías una noticia que solo conoces por una captura de pantalla? ¿Por qué?'] }
        ]
      },
      {
        id: 'verdad', nav: '3. ¿Qué es la verdad?', apr: 2, titulo: '¿Qué es la verdad? Pluralidad de criterios', color: '#1565C0',
        bloques: [
          { t: 'p', h: 'Cuando decimos que una afirmación es verdadera, ¿qué queremos decir? ¿Y cómo lo comprobamos? La primera pregunta busca una <b>definición</b> de la verdad; la segunda, <b>criterios</b> para reconocerla. Los filósofos han dado respuestas distintas: hay una pluralidad de teorías y de criterios.' },
          { t: 'h', h: 'Correspondencia: decir lo que es' },
          { t: 'cita', txt: 'Decir de lo que es que no es, o de lo que no es que es, es falso; y decir de lo que es que es, y de lo que no es que no es, es verdadero.', autor: 'Aristóteles', obra: 'Metafísica', ref: 'Γ 7, 1011b26-27', nota: 'Traducción propia a partir del texto griego y de la versión inglesa de H. Tredennick (Perseus): «τὸ μὲν γὰρ λέγειν τὸ ὂν μὴ εἶναι ἢ τὸ μὴ ὂν εἶναι ψεῦδος, τὸ δὲ τὸ ὂν εἶναι καὶ τὸ μὴ ὂν μὴ εἶναι ἀληθές». En español: Gredos.' },
          { t: 'p', h: 'A esta definición se suele remontar la <b>teoría de la verdad como correspondencia</b>. En sentido amplio, es la idea de que la verdad consiste en una relación con la realidad; en sentido estricto, la de que la verdad es correspondencia con un hecho, que defendieron Bertrand Russell y G. E. Moore a comienzos del siglo XX (SEP, «The Correspondence Theory of Truth»). La fórmula de Aristóteles es una versión mínima de esa idea.' },
          { t: 'h', h: 'Coherencia: un sistema de creencias' },
          { t: 'p', h: 'Para la <b>teoría de la coherencia</b>, «una creencia es verdadera si y solo si forma parte de un sistema coherente de creencias» (SEP, «Truth», §1.2). La sostuvieron muchos idealistas británicos de comienzos del siglo XX, contra quienes reaccionaron Moore y Russell. Por ejemplo, Harold H. Joachim:' },
          { t: 'cita', txt: 'La verdad, en su naturaleza esencial, es esa coherencia sistemática que es el carácter de un todo significativo.', autor: 'Harold H. Joachim', obra: 'The Nature of Truth', ref: '1906, p. 76', nota: 'Traducción propia del inglés citado en SEP, «Truth», §1.2. Para Joachim, la coherencia es más exigente que la simple consistencia (no contradecirse).' },
          { t: 'p', h: 'Un argumento a favor de la coherencia dice que no podemos «salir» de nuestro conjunto de creencias para compararlas con hechos objetivos; lo propusieron, en una versión, positivistas lógicos como Carl Hempel (1935) y Otto Neurath (SEP, «The Coherence Theory of Truth»).' },
          { t: 'h', h: 'Pragmatismo: la verdad se pone a prueba' },
          { t: 'p', h: 'Los pragmatistas estadounidenses Charles S. Peirce (1839-1914) y William James (1842-1910) relacionaron la verdad con la investigación y la experiencia:' },
          { t: 'cita', txt: 'La opinión destinada a que finalmente la acepten todos los que investigan es lo que entendemos por verdad, y el objeto representado en esa opinión es lo real.', autor: 'Charles S. Peirce', obra: '«Cómo esclarecer nuestras ideas»', ref: '1878', nota: 'Traducción propia del inglés: «How to Make Our Ideas Clear», <i>Popular Science Monthly</i> 12 (enero de 1878), en Wikisource.' },
          { t: 'cita', txt: 'Las ideas verdaderas son las que podemos asimilar, validar, corroborar y verificar. Las ideas falsas son las que no podemos.', autor: 'William James', obra: 'Pragmatismo', ref: 'lección VI, 1907', nota: 'Traducción propia del inglés (<i>Pragmatism</i>, Project Gutenberg). James añade que esa es la diferencia práctica que nos hace tener ideas verdaderas.' },
          { t: 'p', h: 'La SEP resume dos lemas: para Peirce, «la verdad es el final de la investigación»; Peirce y James se asocian con el lema «la verdad es lo que resulta satisfactorio creer». Para James, las creencias verdaderas no entran en conflicto con la experiencia posterior (SEP, «Truth», §1.3).' },
          { t: 'h', h: 'Tarski: la concepción semántica de la verdad' },
          { t: 'p', h: 'Alfred Tarski nació en Varsovia el 14 de enero de 1901 y murió el 27 de octubre de 1983. Fue profesor en la Universidad de California en Berkeley, donde obtuvo la plaza definitiva en 1945 y donde trabajó hasta su muerte (SEP, «Alfred Tarski»). Publicó su definición de verdad en polaco (1933) y en alemán (1935), y la explicó para los filósofos en «La concepción semántica de la verdad» (1944), el texto que recomendaba la edición anterior del programa (Nueva Visión, 1972).' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: 'T', tit: 'La convención T', tag: 'condición de adecuación', color: '#1565C0', h: ['Una teoría adecuada de la verdad para un lenguaje debe implicar, para cada oración de ese lenguaje: <b>«p» es verdadera si y solo si p</b>. Por ejemplo:', '<b>«La nieve es blanca» es verdadera si y solo si la nieve es blanca.</b>', 'Es una condición que debe cumplir cualquier teoría, no una teoría por sí misma (SEP, «Truth», §2.2).'] },
            { ico: 'M', tit: 'Lenguaje objeto y metalenguaje', tag: 'dos niveles', color: '#0F766E', h: ['A la izquierda del «si y solo si», la oración se <b>menciona</b> (va entre comillas); a la derecha, se <b>usa</b>.', 'Si el lenguaje del que se habla es L (el lenguaje objeto), la definición de «verdadero» debe darse en otro lenguaje, el <b>metalenguaje</b> (SEP, «Tarski’s Truth Definitions», §1.1).'] }
          ] },
          { t: 'tabla', cab: ['Teoría', 'Idea central', 'Cómo se reconoce lo verdadero', 'Autores'], filas: [
            ['Correspondencia', 'La verdad es una relación con la realidad (con los hechos)', 'Comparar lo que se dice con lo que es', 'Aristóteles (antecedente); Russell y Moore'],
            ['Coherencia', 'Es verdadero lo que forma parte de un sistema coherente de creencias', 'Que encaje en el sistema (la coherencia exige más que no contradecirse)', 'Joachim y otros idealistas británicos'],
            ['Pragmatista', 'La verdad se relaciona con la investigación y con la experiencia', 'Que se pueda asimilar, validar, corroborar y verificar', 'Peirce, James'],
            ['Semántica', 'Una definición de «verdadero» para un lenguaje debe implicar todos los casos de la convención T', '«p» es verdadera si y solo si p', 'Tarski']
          ], pie: 'Resumen a partir de SEP, «Truth», §1-2, y de las citas de esta sección.' },
          { t: 'flip', intro: '<b>¿Qué teoría es?</b> Piensa la respuesta y gira la tarjeta.', items: [
            { f: '«Decir de lo que es que es, y de lo que no es que no es, es verdadero.»', r: '<b>Correspondencia</b>. Aristóteles, <i>Metafísica</i> Γ 7, 1011b26-27.', color: '#9A4A00' },
            { f: '«Una creencia es verdadera si forma parte de un sistema coherente de creencias.»', r: '<b>Coherencia</b>. Así la resume la SEP («Truth», §1.2).', color: '#0F766E' },
            { f: '«Las ideas verdaderas son las que podemos asimilar, validar, corroborar y verificar.»', r: '<b>Pragmatismo</b>. William James, <i>Pragmatismo</i> (1907).', color: '#B45309' },
            { f: '«“La nieve es blanca” es verdadera si y solo si la nieve es blanca.»', r: '<b>Concepción semántica</b>. Un caso de la convención T de Tarski.', color: '#1565C0' }
          ] },
          { t: 'intenta', tit: 'Actividad: ¿cómo lo comprobarías?', h: ['Para cada afirmación, explica qué criterio de verdad usarías y por qué: <b>a)</b> «Hoy llueve en mi colonia»; <b>b)</b> «2 + 2 = 4»; <b>c)</b> «Este medicamento funciona»; <b>d)</b> «Lo que dice este testigo concuerda con lo que dijeron los otros tres».', '¿Alguno de los criterios te sirve para todos los casos? ¿Qué limitaciones encuentras en cada uno?'] }
        ]
      },
      {
        id: 'metodos', nav: '4. Métodos', apr: 2, titulo: 'Pluralidad de métodos: razón, experiencia e inferencia', color: '#6D28D9',
        bloques: [
          { t: 'p', h: 'Además de preguntar qué es la verdad, los filósofos han propuesto <b>métodos</b> para alcanzarla: confiar en la razón, partir de la experiencia, combinar ambas o inferir con cuidado. Aquí verás algunos de ellos.' },
          { t: 'h', h: 'Descartes: las reglas del método' },
          { t: 'p', h: 'En la segunda parte del <i>Discurso del método</i> (1637), René Descartes (1596-1650) dice que en lugar de las muchas reglas de la lógica le bastaron cuatro, con tal de no dejar de observarlas ni una sola vez:' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '1', tit: 'Evidencia', tag: 'primera regla', color: '#1565C0', h: '«No admitir jamás como verdadera ninguna cosa que no conociera con evidencia que lo es; es decir, evitar cuidadosamente la precipitación y la prevención, y no comprender en mis juicios nada más que lo que se presentara a mi espíritu tan clara y distintamente que no tuviera ocasión alguna de ponerlo en duda.»' },
            { ico: '2', tit: 'Análisis', tag: 'segunda regla', color: '#0F766E', h: '«Dividir cada una de las dificultades que examinara en tantas partes como fuera posible y como se requiriera para resolverlas mejor.»' },
            { ico: '3', tit: 'Orden', tag: 'tercera regla', color: '#B45309', h: '«Conducir por orden mis pensamientos, empezando por los objetos más simples y más fáciles de conocer, para subir poco a poco, como por grados, hasta el conocimiento de los más compuestos.»' },
            { ico: '4', tit: 'Enumeración', tag: 'cuarta regla', color: '#6D28D9', h: '«Hacer en todo enumeraciones tan completas y revisiones tan generales que estuviera seguro de no omitir nada.»' }
          ] },
          { t: 'nota', k: 'dato', h: 'Traducción propia del francés (<i>Discours de la méthode</i>, parte II, Project Gutenberg). Los nombres «evidencia», «análisis», «orden» y «enumeración» no son de Descartes: son etiquetas habituales. En la edición digital, la cuarta regla dice por error «taire» en lugar de «faire» (hacer).' },
          { t: 'h', h: 'Hume: la experiencia y la costumbre' },
          { t: 'p', h: 'David Hume (1711-1776) divide en su <i>Investigación sobre el entendimiento humano</i> (1748) todos los objetos de la razón humana en dos clases: <b>relaciones de ideas</b>, como la geometría, el álgebra y la aritmética, y <b>cuestiones de hecho</b> (IV.1, §20). Lo contrario de una cuestión de hecho siempre es posible:' },
          { t: 'cita', txt: 'Que el sol no saldrá mañana no es una proposición menos inteligible, ni implica más contradicción, que la afirmación de que saldrá. En vano, pues, intentaríamos demostrar su falsedad.', autor: 'David Hume', obra: 'Investigación sobre el entendimiento humano', ref: 'IV.1, §21', nota: 'Traducción propia del inglés (Project Gutenberg). En español: Alianza Editorial.' },
          { t: 'p', h: 'Entonces, ¿por qué esperamos que el sol salga mañana? Hume responde que «todas las inferencias a partir de la experiencia son efectos de la costumbre, no del razonamiento» (V.1):' },
          { t: 'cita', txt: 'La costumbre es, pues, la gran guía de la vida humana. Es el único principio que hace útil para nosotros la experiencia y nos hace esperar, para el futuro, una serie de sucesos semejante a la que ha aparecido en el pasado.', autor: 'David Hume', obra: 'Investigación sobre el entendimiento humano', ref: 'V.1, §36', nota: 'Traducción propia del inglés (Project Gutenberg).' },
          { t: 'h', h: 'Kant: sensibilidad y entendimiento' },
          { t: 'p', h: 'Immanuel Kant (1724-1804) sostiene en la <i>Crítica de la razón pura</i> (1781; segunda edición, 1787) que el conocimiento necesita a la vez lo que nos da la sensibilidad (las intuiciones) y lo que piensa el entendimiento (los conceptos):' },
          { t: 'cita', txt: 'Sin sensibilidad no nos sería dado ningún objeto, y sin entendimiento ninguno sería pensado. Los pensamientos sin contenido son vacíos; las intuiciones sin conceptos son ciegas.', autor: 'Immanuel Kant', obra: 'Crítica de la razón pura', ref: 'A51/B75', nota: 'Traducción propia del alemán: «Ohne Sinnlichkeit würde uns kein Gegenstand gegeben, und ohne Verstand keiner gedacht werden. Gedanken ohne Inhalt sind leer, Anschauungen ohne Begriffe sind blind».' },
          { t: 'h', h: 'Peirce: deducción, inducción e hipótesis' },
          { t: 'p', h: ['En «Deducción, inducción e hipótesis» (1878), Peirce usa frijoles para mostrar tres maneras de inferir. Parte de un silogismo con tres proposiciones: una <b>regla</b> («todos los frijoles de esta bolsa son blancos»), un <b>caso</b> («estos frijoles son de esta bolsa») y un <b>resultado</b> («estos frijoles son blancos»).', 'Según qué dos proposiciones se usen como premisas, la tercera es la conclusión. Elige un modo en la figura: las premisas se pintan de <b style="color:#1565C0">azul</b> y la conclusión de <b style="color:#C92A2A">rojo</b>.'] },
          { t: 'fig', cfg: { id: 'frijoles', titulo: 'Los frijoles de Peirce: tres modos de inferir', desc: 'Una bolsa de frijoles blancos (la regla), un puñado de frijoles blancos sobre la mesa (el resultado) y una flecha del puñado a la bolsa (el caso). Según el modo de inferencia, dos son premisas y uno es la conclusión.', items: INF, svg: svgFrijoles, escena: escenaFrijoles, alSeleccionar: selFrijoles,
            vista: { yaw: 0.22, pitch: 0.3, dist: 6.8, distMovil: 6.6, autoGiro: 0, objetivo: [0, 1.0, 0.45], aspecto: 0.58, aspectoMovil: 1.0 }, pie: 'Fuente: C. S. Peirce, «Deduction, Induction, and Hypothesis», <i>Popular Science Monthly</i> 13 (agosto de 1878). En 3D, elige una de las tres placas; un frijol recorre el camino de la bolsa al puñado.' } },
          { t: 'tabla', cab: ['Modo', 'Premisas', 'Conclusión', 'Tipo', 'Otro ejemplo de Peirce'], filas: [
            ['Deducción', 'Regla + caso', 'Resultado', 'Analítica', 'Todos los hombres son mortales; Enoc era hombre; luego, Enoc es mortal.'],
            ['Inducción', 'Caso + resultado', 'Regla', 'Sintética', 'Sacamos al azar un puñado de una bolsa; cerca de dos tercios son blancos; luego, cerca de dos tercios de la bolsa son blancos.'],
            ['Hipótesis', 'Regla + resultado', 'Caso', 'Sintética', 'Se encuentran fósiles como de peces tierra adentro; para explicarlo, suponemos que el mar cubrió alguna vez esa tierra.']
          ], pie: 'Peirce: «la inducción es, claramente, una clase de inferencia mucho más fuerte que la hipótesis».' },
          { t: 'h', h: 'Popper: una sola excepción refuta la regla' },
          { t: 'p', h: 'Karl Popper (Viena, 1902 – 1994) publicó <i>Logik der Forschung</i> en 1935; él mismo lo tradujo al inglés como <i>The Logic of Scientific Discovery</i> (1959). Su idea central parte de una asimetría que ya había visto Hume:' },
          { t: 'cita', txt: 'Es lógicamente imposible verificar una proposición universal por medio de la experiencia (como vio claramente Hume), pero un solo contraejemplo genuino refuta la ley universal correspondiente. En una palabra: una excepción, lejos de «probar» una regla, la refuta de manera concluyente.', autor: 'Stephen Thornton', obra: '«Karl Popper», Stanford Encyclopedia of Philosophy', ref: '§3', nota: 'Traducción propia del inglés. Es la explicación de la SEP sobre la falsación en Popper, no una cita de Popper.' },
          { t: 'lab', tit: 'Laboratorio: ¿todos los frijoles son blancos?', h: 'Pon a prueba una regla universal sobre una bolsa de 40 frijoles. Saca frijoles uno por uno o de cinco en cinco. Fíjate en cuándo puedes decir que la regla es falsa y cuándo que es verdadera.', init: labFrijoles },
          { t: 'h', h: 'El conocimiento situado' },
          { t: 'p', h: ['La epistemología feminista pregunta quién conoce y desde dónde. Su concepto central es el <b>conocimiento situado</b>: un conocimiento que refleja las perspectivas particulares de quien conoce. Sus tres enfoques principales son la teoría del punto de vista, el posmodernismo feminista y el empirismo feminista (SEP, «Feminist Epistemology and Philosophy of Science», de Elizabeth Anderson).', 'Según la SEP, una postura que se apoya en Donna Haraway (1991) rechaza a la vez el objetivismo y el relativismo, porque los dos permiten a quien conoce evadir la responsabilidad por las representaciones que construye. Además, las personas no están atrapadas en su cultura, su género u otra identidad: pueden pensar desde otras perspectivas. María Lugones (1987) llamó «viajar entre mundos» a intentar ver las cosas desde muchas otras perspectivas.'] },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '⚖', tit: 'Injusticia testimonial', tag: 'Miranda Fricker, 2007', color: '#BE185D', h: 'Ocurre cuando se resta credibilidad a lo que alguien dice por un prejuicio contra su grupo social. Kristie Dotson (2011) distingue dos clases: el <b>silenciamiento</b>, que sigue el modelo de Fricker, y la <b>sofocación</b> (<i>smothering</i>), una autocensura para protegerse a uno mismo o a su grupo de malentendidos prejuiciosos. Davis (2021) añade que el prejuicio puede dirigirse contra el grupo del que trata lo que se dice: por ejemplo, descartar lo que dice un médico sobre la fibromialgia suponiendo que las mujeres que la padecen solo buscan atención.' },
            { ico: '?', tit: 'Injusticia hermenéutica', tag: 'Miranda Fricker, 2007', color: '#6D28D9', h: 'Ocurre cuando los recursos de interpretación de una comunidad vuelven incomprensible o malentendida la experiencia de una persona, porque a ella o a su grupo social se les ha marginado de las prácticas con que se crean significados. Ejemplo de la SEP: antes de que existiera el concepto de <b>acoso sexual</b>, a las mujeres que se molestaban por lo que se veía como simple galanteo torpe o una broma se les tachaba de hipersensibles o sin sentido del humor.' }
          ] },
          { t: 'h', h: '¿Vivimos en la posverdad?' },
          { t: 'p', h: ['En 2016, Oxford Dictionaries eligió <b>post-truth</b> (posverdad) como palabra del año y la definió así: adjetivo «relativo a circunstancias en las que los hechos objetivos influyen menos en la formación de la opinión pública que las apelaciones a la emoción y a las creencias personales». Su uso se disparó ese año con el referéndum sobre la Unión Europea en el Reino Unido y la elección presidencial en Estados Unidos.', 'Según el mismo diccionario, el primer uso con este sentido aparece en un ensayo de 1992 del dramaturgo serbio-estadounidense Steve Tesich en la revista <i>The Nation</i>, sobre el escándalo Irán-Contra y la guerra del Golfo: «nosotros, como pueblo libre, hemos decidido libremente que queremos vivir en algún mundo de la posverdad». Aquí el prefijo «post-» no significa «después de», sino «perteneciente a una época en que ese concepto se volvió poco importante o irrelevante».'] },
          { t: 'nota', k: 'ojo', h: 'Une el tema: ante una noticia, puedes preguntarte si <b>corresponde</b> con los hechos, si es <b>coherente</b> con lo que ya está bien establecido, si puede <b>verificarse</b>, quién la dice y desde dónde (conocimiento <b>situado</b>) y si hay algún caso que la <b>refute</b>.' },
          { t: 'intenta', tit: 'Actividad final: Inténtalo tú mismo', h: ['Vuelve a tus respuestas del inicio. ¿Cambiaste tu idea de la diferencia entre creer y saber? Explica qué autor te hizo pensar más y por qué.', 'En equipo, elijan una noticia que circule en redes sociales. Analícenla con al menos dos criterios de verdad y un método de esta sección (Descartes, Hume, Peirce o Popper), y presenten su conclusión al grupo.'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Platón', q: 'Según Sócrates en el <i>Menón</i>, ¿qué convierte una opinión verdadera en conocimiento?', ops: ['Que la diga una persona famosa', 'Que mucha gente la comparta', 'Atarla con un razonamiento de la causa', 'Sentirse completamente seguro de ella'], ok: 2,
          porOps: ['La fama de quien la dice no la ata: sigue siendo una opinión.', 'Que muchos la compartan no la convierte en conocimiento.', 'Correcto: las opiniones verdaderas valen poco «hasta que uno las ata con un razonamiento de la causa» (97e-98a).', 'Sentirse seguro no basta: Villoro diría que estar cierto no implica saber.'],
          pasos: [['Recuerda la imagen:', 'las estatuas de Dédalo se escapan si no se las ata.'], ['Aplica la imagen:', 'las opiniones verdaderas también «se escapan del alma».'], ['Concluye:', 'se vuelven conocimiento cuando se atan con un razonamiento de la causa.']] },
        { t: 'opcion', tema: 'Gettier', q: 'Smith tiene buenas razones para creer que Jones tiene un Ford, y de ahí deduce: «Jones tiene un Ford o Brown está en Barcelona». Jones no tiene un Ford, pero, por pura casualidad, Brown sí está en Barcelona. ¿Qué muestra el caso?', ops: ['Que Smith sabe que Jones tiene un Ford', 'Que una creencia verdadera y justificada puede no ser conocimiento', 'Que la creencia de Smith es falsa', 'Que Smith no tenía ninguna razón para creer lo que creyó'], ok: 1,
          porOps: ['Smith cree eso, pero es falso: Jones maneja un auto rentado.', 'Correcto: la creencia es verdadera y justificada, pero acierta por suerte; por eso no parece conocimiento.', 'La disyunción es verdadera, porque Brown está en Barcelona.', 'Sí tenía razones: dedujo la disyunción de algo que tenía buenas razones para creer.'],
          pasos: [['Revisa las tres condiciones:', 'la creencia es verdadera (Brown está en Barcelona), Smith la cree y está justificada.'], ['Pero:', 'acierta por casualidad, no por sus razones.'], ['Concluye:', 'creencia verdadera y justificada no basta para saber.']] },
        { t: 'relaciona', tema: 'Criterios de verdad', q: 'Relaciona cada idea con su autor y su teoría.', pares: [
          ['«Decir de lo que es que es, y de lo que no es que no es, es verdadero»', 'Aristóteles: correspondencia'],
          ['«La verdad […] es esa coherencia sistemática que es el carácter de un todo significativo»', 'Joachim: coherencia'],
          ['«Las ideas verdaderas son las que podemos asimilar, validar, corroborar y verificar»', 'James: pragmatismo'],
          ['«“La nieve es blanca” es verdadera si y solo si la nieve es blanca»', 'Tarski: convención T'],
          ['Saber que p es creer que p con razones objetivamente suficientes', 'Villoro: saber']
        ], pasos: [['Aristóteles:', '<i>Metafísica</i> Γ 7.'], ['Joachim:', '<i>The Nature of Truth</i> (1906).'], ['James:', '<i>Pragmatismo</i> (1907).'], ['Tarski:', 'la convención T.'], ['Villoro:', '<i>Creer, saber, conocer</i> (1982).']] },
        { t: 'vf', tema: 'Conceptos', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'En la línea dividida, los objetos matemáticos pertenecen a la sección del pensamiento discursivo (<i>diánoia</i>).', v: true, por: 'Los geómetras parten de hipótesis y piensan «en el cuadrado en sí y en la diagonal en sí» (510b-511a).' },
          { txt: 'Para Hume, podemos demostrar que el sol saldrá mañana porque lo contrario implica contradicción.', v: false, por: 'Es al revés: que el sol no salga mañana no implica contradicción, así que no puede demostrarse su falsedad (IV.1, §21).' },
          { txt: 'Para Kant, «los pensamientos sin contenido son vacíos; las intuiciones sin conceptos son ciegas».', v: true, por: '<i>Crítica de la razón pura</i>, A51/B75.' },
          { txt: 'Para Peirce, la inducción infiere el caso a partir de la regla y el resultado.', v: false, por: 'Eso es la hipótesis. La inducción infiere la regla a partir del caso y el resultado.' },
          { txt: 'Según Popper, un solo contraejemplo genuino basta para refutar una ley universal.', v: true, por: 'Es la asimetría entre verificar y refutar (SEP, «Karl Popper», §3).' }
        ], pasos: [['Compara cada enunciado con su fuente:', 'Platón, Hume, Kant, Peirce y Popper.'], ['Cuidado con las confusiones:', 'inducción e hipótesis; demostrar y esperar por costumbre.']] },
        { t: 'ordena', tema: 'Cronología', q: 'Ordena del más antiguo (1) al más reciente (6).', mostrar: ['Kant publica la <i>Crítica de la razón pura</i>', 'Gettier publica sus contraejemplos', 'Descartes publica el <i>Discurso del método</i>', 'Peirce publica «Deducción, inducción e hipótesis»', 'Platón escribe la <i>República</i>', 'Hume publica la <i>Investigación sobre el entendimiento humano</i>'], orden: [4, 6, 2, 5, 1, 3],
          pasos: [['Fechas:', 'Platón (siglo IV a. C.) → Descartes (1637) → Hume (1748) → Kant (1781) → Peirce (1878) → Gettier (1963).']] },
        { t: 'completa', tema: 'Conceptos', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Peirce: la inducción infiere la ______ a partir del caso y el resultado.', r: ['regla'] },
          { l: 'Hume: «la ______ es la gran guía de la vida humana».', r: ['costumbre'] },
          { l: 'En la línea dividida, la sección de las ideas corresponde a la ______ (inteligencia).', r: ['noesis', 'nóesis'] }
        ], pasos: [['Peirce:', 'inducción = caso + resultado ⇒ regla.'], ['Hume:', 'la costumbre, no un razonamiento, nos hace esperar el futuro como el pasado.'], ['Platón:', 'de arriba abajo: nóesis, diánoia, pístis, eikasía.']] },
        { t: 'clasifica', tema: 'Peirce', q: 'Clasifica cada inferencia según Peirce.', cats: CATS_I, items: [
          { txt: 'Todos los frijoles de esta bolsa son blancos; estos frijoles son de esta bolsa; luego, estos frijoles son blancos.', cat: 'deduccion' },
          { txt: 'Estos frijoles son de esta bolsa; estos frijoles son blancos; luego, todos los frijoles de esta bolsa son blancos.', cat: 'induccion' },
          { txt: 'Peirce desembarca en una provincia turca, ve a un hombre a caballo bajo un dosel que sostienen cuatro jinetes y supone que es el gobernador.', cat: 'hipotesis' },
          { txt: 'Todos los hombres son mortales; Enoc era hombre; luego, Enoc es mortal.', cat: 'deduccion' },
          { txt: 'Sacamos al azar un puñado de una bolsa; cerca de dos tercios son blancos; luego, cerca de dos tercios de la bolsa son blancos.', cat: 'induccion' },
          { txt: 'Se encuentran fósiles como de peces lejos del mar; suponemos que el mar cubrió alguna vez esa tierra.', cat: 'hipotesis' }
        ], pasos: [['Pregunta guía:', '¿se aplica una regla a un caso? Deducción. ¿Se generaliza a partir de casos? Inducción. ¿Se supone un caso que explica un hecho curioso? Hipótesis.']] },
        { t: 'abierta', tema: 'Disertación breve', q: '¿Basta estar completamente seguro de algo para saberlo? Responde en un párrafo con una tesis, dos razones y un ejemplo. Usa al menos a dos autores del tema.', criterios: ['Escribí una tesis clara.', 'Di al menos dos razones distintas.', 'Usé a dos autores del tema correctamente.', 'Incluí un ejemplo concreto.', 'Consideré una objeción a mi postura.'],
          por: 'Respuesta modelo: «No basta estar seguro. Platón muestra en el <i>Teeteto</i> que unos jueces pueden acertar sin saber, porque juzgaron de oídas; y en el <i>Menón</i> dice que una opinión verdadera se vuelve conocimiento solo cuando se ata con un razonamiento de la causa. Villoro lo explica así: estar cierto es una razón subjetiva; saber exige razones objetivamente suficientes, que cualquiera de la comunidad pueda revisar. Por ejemplo, alguien puede estar seguro de que un remedio casero cura una enfermedad porque “a su tía le funcionó”, pero eso no es una razón suficiente. Se podría objetar que nunca tenemos razones perfectas; sin embargo, Popper muestra que podemos poner a prueba nuestras creencias y descartar las que fallan.»' }
      ]
    },
    glosario: [
      ['Epistemología', 'Teoría del conocimiento: estudia qué es conocer, cómo se justifica el conocimiento y qué es la verdad.', ''],
      ['Opinión (<i>dóxa</i>) y conocimiento (<i>epistḗmē</i>)', 'Para Platón, la opinión verdadera puede acertar, pero no es conocimiento hasta que se ata con un razonamiento de la causa.', 'Menón 97e-98a'],
      ['Análisis tradicional', 'S sabe que p si y solo si p es verdadera, S cree que p y S está justificado al creer que p.', 'SEP, «The Analysis of Knowledge»'],
      ['Caso Gettier', 'Caso de una creencia verdadera y justificada que acierta por suerte y por eso no parece conocimiento.', 'Gettier, 1963'],
      ['Saber (Villoro)', 'Creer que p y tener razones objetivamente suficientes para creerlo, según una comunidad epistémica.', 'Creer, saber, conocer, 1982'],
      ['Conocer (Villoro)', 'Tener experiencias directas de algo o de alguien, integrarlas en la unidad de un objeto y poder responder adecuadamente ante él.', 'Creer, saber, conocer, 1982'],
      ['Línea dividida', 'Imagen de Platón: lo visible (conjetura y creencia) y lo inteligible (pensamiento discursivo e inteligencia), en proporción de claridad.', 'República VI, 509d-511e'],
      ['Dialéctica', 'Para Platón, el método que usa las hipótesis como trampolines para subir hasta un principio que no es hipótesis, solo con ideas.', 'República VI, 511b-c'],
      ['Correspondencia', 'Teoría según la cual la verdad consiste en una relación con la realidad; en sentido estricto, con los hechos.', 'Aristóteles; Russell y Moore'],
      ['Coherencia', 'Teoría según la cual una creencia es verdadera si forma parte de un sistema coherente de creencias.', 'Joachim, 1906'],
      ['Pragmatismo', 'Corriente que relaciona la verdad con la investigación y con lo que puede verificarse en la experiencia.', 'Peirce, 1878; James, 1907'],
      ['Convención T', 'Condición que debe cumplir una teoría de la verdad: «p» es verdadera si y solo si p.', 'Tarski'],
      ['Metalenguaje', 'Lenguaje en el que se da la definición de verdad para otro lenguaje (el lenguaje objeto).', 'SEP, «Tarski’s Truth Definitions»'],
      ['Deducción', 'Aplicación de una regla general a un caso: regla + caso ⇒ resultado. Peirce la llama analítica.', 'Peirce, 1878'],
      ['Inducción', 'Inferencia de la regla a partir del caso y el resultado: generaliza de algunos casos a toda una clase.', 'Peirce, 1878'],
      ['Hipótesis (abducción)', 'Inferencia de un caso a partir de una regla y un resultado: supone un caso que explica un hecho curioso.', 'Peirce, 1878; SEP, «Abduction»'],
      ['Falsación', 'Refutación de una regla universal por un contraejemplo; según Popper, una regla universal no se verifica con la experiencia, pero sí se refuta.', 'SEP, «Karl Popper»'],
      ['Conocimiento situado', 'Conocimiento que refleja las perspectivas particulares de quien conoce.', 'SEP, «Feminist Epistemology…»'],
      ['Injusticia epistémica', 'Daño a alguien como sujeto que conoce: testimonial (se le resta credibilidad por prejuicio) o hermenéutica (faltan conceptos para entender su experiencia, porque a su grupo se le marginó de la creación de significados).', 'Fricker, 2007'],
      ['Posverdad', 'Circunstancias en las que los hechos objetivos influyen menos en la opinión pública que las apelaciones a la emoción y a las creencias personales.', 'Oxford Dictionaries, 2016']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (2024). <a href="https://www.cch.unam.mx/sites/default/files/programas2024/Filosofia_I_y_II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio 2024. Área Histórico-Social. Filosofía I-II</i></a>, primera edición, julio de 2024 (temática «Problemas del conocimiento y la verdad: pluralidad de criterios y métodos»; en la bibliografía de la unidad: Villoro, L. (2008). <i>Creer, saber y conocer</i>. Siglo XXI).',
      'Edición anterior del programa, también en el portal del CCH: <a href="https://www.cch.unam.mx/sites/default/files/Filosof%C3%ADa%20I-II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio. Área Histórico-Social. Filosofía I–II</i></a> (en su portada: «Primera edición: 2018»): bibliografía del tema 5 (Tarski, A. (1972). <i>La concepción semántica de la verdad</i> (trad. Paloma García Abad). Nueva Visión; Villoro, L. (1992). <i>Creer, saber y conocer</i>. Siglo XXI), donde la temática se llama «Problemas del conocimiento y la verdad: distinción, pluralidad de criterios y métodos». El libro de Villoro se publicó en 1982 como <i>Creer, saber, conocer</i>; las dos ediciones del programa lo citan como <i>Creer, saber y conocer</i>.',
      'Platón. <i>República</i> VI, 508b-511e (trad. inglesa de P. Shorey y texto griego de Burnet); <i>Menón</i> 97d-98a (trad. de W. R. M. Lamb); <i>Teeteto</i> 201b-d (trad. de H. N. Fowler). <a href="https://www.perseus.tufts.edu/hopper/" target="_blank" rel="noopener">Perseus Digital Library</a>; en español: <i>Diálogos</i>, Gredos.',
      'Aristóteles. <i>Metafísica</i> Γ 7, 1011b26-27. Texto griego y trad. inglesa de H. Tredennick en Perseus Digital Library; en español: Gredos.',
      'Descartes, R. <i>Discours de la méthode</i> (1637), parte II. Texto francés en <a href="https://www.gutenberg.org/" target="_blank" rel="noopener">Project Gutenberg</a>.',
      'Hume, D. <i>An Enquiry concerning Human Understanding</i> (1748), IV.1 §20-21 y V.1 §36. Project Gutenberg; en español: <i>Investigación sobre el entendimiento humano</i>, Alianza Editorial.',
      'Kant, I. <i>Kritik der reinen Vernunft</i> (1781/1787), A51/B75. Texto alemán en Projekt Gutenberg-DE.',
      'Peirce, C. S. (1878). «How to Make Our Ideas Clear», <i>Popular Science Monthly</i> 12, y «Deduction, Induction, and Hypothesis», <i>Popular Science Monthly</i> 13. <a href="https://en.wikisource.org/wiki/Popular_Science_Monthly" target="_blank" rel="noopener">Wikisource</a>.',
      'James, W. (1907). <i>Pragmatism</i>, lección VI. Project Gutenberg.',
      'Hurtado, G. (2024-2025). «Una relectura de <i>Creer, saber, conocer</i>». <i>Diánoia</i>, 69(93), 233-246. <a href="https://doi.org/10.22201/iifs.18704913e.2024.93.2064" target="_blank" rel="noopener">doi.org/10.22201/iifs.18704913e.2024.93.2064</a>.',
      'Gettier, E. L. (1963). «Is Justified True Belief Knowledge?». <i>Analysis</i>, 23(6), 121-123.',
      'Stanford Encyclopedia of Philosophy: <a href="https://plato.stanford.edu/entries/knowledge-analysis/" target="_blank" rel="noopener">«The Analysis of Knowledge»</a> (J. Ichikawa y M. Steup), <a href="https://plato.stanford.edu/entries/truth/" target="_blank" rel="noopener">«Truth»</a> (M. Glanzberg), <a href="https://plato.stanford.edu/entries/truth-coherence/" target="_blank" rel="noopener">«The Coherence Theory of Truth»</a> (J. O. Young), <a href="https://plato.stanford.edu/entries/truth-correspondence/" target="_blank" rel="noopener">«The Correspondence Theory of Truth»</a> (M. David), <a href="https://plato.stanford.edu/entries/tarski-truth/" target="_blank" rel="noopener">«Tarski’s Truth Definitions»</a> (W. Hodges), <a href="https://plato.stanford.edu/entries/tarski/" target="_blank" rel="noopener">«Alfred Tarski»</a> (M. Gómez-Torrente), <a href="https://plato.stanford.edu/entries/popper/" target="_blank" rel="noopener">«Karl Popper»</a> (S. Thornton), <a href="https://plato.stanford.edu/entries/feminism-epistemology/" target="_blank" rel="noopener">«Feminist Epistemology and Philosophy of Science»</a> (E. Anderson), <a href="https://plato.stanford.edu/entries/plato-theaetetus/" target="_blank" rel="noopener">«Plato on Knowledge in the Theaetetus»</a> (S.-G. Chappell y F. Verde), <a href="https://plato.stanford.edu/entries/abduction/" target="_blank" rel="noopener">«Abduction»</a> (I. Douven), <a href="https://plato.stanford.edu/entries/peirce/" target="_blank" rel="noopener">«Charles Sanders Peirce»</a> (R. Burch), <a href="https://plato.stanford.edu/entries/james/" target="_blank" rel="noopener">«William James»</a> (R. Goodman).',
      'Oxford Dictionaries. «Word of the Year 2016». Copia en <a href="https://web.archive.org/web/20161118/https://en.oxforddictionaries.com/word-of-the-year/word-of-the-year-2016" target="_blank" rel="noopener">Internet Archive</a> (18 de noviembre de 2016).'
    ]
  });
})();
