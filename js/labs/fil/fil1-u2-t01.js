/* FIL1-U2-T01 · 2.1 Lenguaje y argumentación (verificación 121)
   HERO: Eubúlides · Locke · Austin · Anscombe · Carnap · Pratt · Langton · Butler
   Fuentes comprobadas (sin inventar): Stanford Encyclopedia of Philosophy: «Argument and Argumentation» (C. Dutilh Novaes y M. Lewiński,
   rev. 2026), «Informal Logic» (L. Groarke, rev. 2026), «Speech Acts» (M. Green, rev. 2020), «John Langshaw Austin»
   (G. Longworth, rev. 2025; con las páginas de How to Do Things with Words, 2.ª ed., 1975), «Ambiguity» (A. Sennet, rev. 2021),
   «Sorites Paradox» (D. Raffman, rev. 2025) y «Definitions» (A. Gupta, rev. 2023); Wikipedia en inglés, «Judith Butler».
   Programa: edición 2024 (temática 2.1; las preguntas detonadoras y la actividad del periódico vienen de la secuencia que el programa
   propone para el tema 2.2, y se dice así en la página; Copi y Cohen, Weston y Butler en la bibliografía de la unidad); la bibliografía del Tema 1 de la edición anterior del portal del CCH se cita aparte. Los ejemplos que no vienen de una fuente se marcan como ejemplos para practicar.
   La cuenta del laboratorio del sorites (N − 1 premisas condicionales) se comprobó con PHP. */
(function () {
  'use strict';
  var T = FIL.svgTexto;
  var RMQ = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function n1(x) { return (Math.round(x * 10) / 10).toString(); }
  function miles(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  var HALO = ' paint-order="stroke" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round"';
  function persona(x, y, c, k) {
    return '<circle cx="' + n1(x) + '" cy="' + n1(y - 6 * k) + '" r="' + n1(5.2 * k) + '" fill="' + c + '" stroke="#FFFFFF" stroke-width="1.2"/>' +
      '<path d="M' + n1(x - 8 * k) + ' ' + n1(y + 9 * k) + ' Q' + n1(x - 8 * k) + ' ' + n1(y) + ' ' + n1(x) + ' ' + n1(y) + ' Q' + n1(x + 8 * k) + ' ' + n1(y) + ' ' + n1(x + 8 * k) + ' ' + n1(y + 9 * k) + ' Z" fill="' + c + '" stroke="#FFFFFF" stroke-width="1.2"/>';
  }
  function peon(M, color, k) {
    var g = M.grupo([], { esc: k });
    g.agrega(M.torno([[0, 0], [0.1, 0], [0.1, 0.025], [0.072, 0.05], [0.05, 0.19], [0.08, 0.22], [0.05, 0.25], [0, 0.25]], 10, { color: color }));
    g.agrega(M.esfera(0.065, 4, 8, { color: color, pos: [0, 0.31, 0] }));
    return g;
  }
  function bez(a, b, c, u) { var v = 1 - u; return [v * v * a[0] + 2 * v * u * b[0] + u * u * c[0], v * v * a[1] + 2 * v * u * b[1] + u * u * c[1]]; }

  /* ======================================================================
     Figura 1: «El hielo está delgado». Los tres actos de Austin (How to Do Things with Words, pp. 94-101).
     El ejemplo del hielo es el de Longworth (SEP), que remite a la p. 101; el caso de la científica es nuestro, para comparar.
     ====================================================================== */
  var HI = { caso: 'prudente' };
  var CASOS_H = {
    prudente: { quien: 'Guardabosques', col: '#15803D', a: 'a un patinador prudente', dice: '¡El hielo está delgado!', fuerza: 'Advertir', ico: '⚠', efecto: 'lo <b>persuade</b> de no pisar el hielo: se aleja.', efC: 'Se aleja del hielo' },
    temerario: { quien: 'Guardabosques', col: '#15803D', a: 'a un patinador temerario', dice: '¡El hielo está delgado!', fuerza: 'Advertir', ico: '⚠', efecto: 'lo <b>alienta a arriesgarse</b>: pisa el hielo.', efC: 'Pisa el hielo' },
    reporte: { quien: 'Científica', col: '#0F766E', a: 'a quienes leen su reporte de mediciones', dice: 'El hielo está delgado.', fuerza: 'Afirmar', ico: 'ℹ', efecto: 'quienes leen el reporte <b>creen</b> que el hielo está delgado.', efC: 'Creen que está delgado' }
  };
  var ITEMS_H = [
    { id: 'locucion', nombre: '① Locución', color: '#1D4ED8', info: '<p>El <b>acto locucionario</b>: decir algo con sentido, con ciertos sonidos, palabras y contenido (Austin, pp. 94-98). Aquí, la oración «El hielo está delgado».</p><p>La misma locución puede usarse para hacer cosas distintas: avisar, informar, desafiar…</p>' },
    { id: 'ilocucion', nombre: '② Ilocución', color: '#7C3AED', info: '<p>El <b>acto ilocucionario</b>: lo que se hace <i>al</i> decir algo, su <b>fuerza</b>: afirmar, advertir, prometer (pp. 98-101). La guardabosques <b>advierte</b>; la científica <b>afirma</b>.</p><p>A Austin le interesaba sobre todo este acto, para distinguirlo de los otros dos (p. 103).</p>' },
    { id: 'perlocucion', nombre: '③ Perlocución', color: '#C2410C', info: '<p>El <b>acto perlocucionario</b>: lo que se consigue <i>por</i> decir algo, sus efectos «en los sentimientos, pensamientos o acciones» de quien escucha (p. 101).</p><p>La misma advertencia puede persuadir a alguien de evitar el hielo o alentarlo a arriesgarse (Longworth, SEP).</p>' },
    { id: 'hielo', nombre: 'El hielo delgado', color: '#0E7490', info: '<p>Es el hecho del que se habla. Una afirmación sobre el hielo se evalúa como verdadera o falsa según cómo esté el hielo.</p><p>Austin advierte que también una advertencia puede criticarse como equivocada si los hechos no son como se dice: «Te advierto que el toro va a embestir», si el toro no va a embestir (p. 55).</p>' }
  ];
  function grietas(cx, cy, k) {
    var g = [[[-0.55, -0.35], [-0.2, -0.1], [-0.3, 0.25], [0.05, 0.45]], [[-0.2, -0.1], [0.25, -0.3], [0.6, -0.15]], [[0.25, -0.3], [0.35, 0.1], [0.7, 0.3]]];
    return g.map(function (l) { return '<polyline points="' + l.map(function (p) { return n1(cx + p[0] * k) + ',' + n1(cy + p[1] * k * 0.55); }).join(' ') + '" fill="none" stroke="#64748B" stroke-width="1.6" stroke-linecap="round"/>'; }).join('');
  }
  function flecha(d, col) {
    return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="3" stroke-dasharray="7 5" stroke-linecap="round" marker-end="url(#fil-hi-fl)"/>';
  }
  function svgHielo(api) {
    var m = !!(api && api.movil), c = CASOS_H[HI.caso], W = m ? 360 : 720, H = m ? 560 : 400, s, L;
    L = m ? { lx: 200, ly: 362, lrx: 150, lry: 90, ix: 230, iy: 356, irx: 80, iry: 46, sx: 64, sy: 198, bx: 14, by: 50, bw: 332, bh: 78, fx: 196, fy: 16, tx: 84, px: 84, py: 492 } :
      { lx: 452, ly: 232, lrx: 236, lry: 128, ix: 492, iy: 226, irx: 124, iry: 64, sx: 96, sy: 266, bx: 26, by: 78, bw: 300, bh: 80, fx: 176, fy: 42, tx: 104, px: 262, py: 342 };
    s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="Un lago congelado con una zona de hielo delgado. ' + c.quien + ' dice «' + c.dice + '». La fuerza de lo dicho es: ' + c.fuerza + '. Efecto: ' + c.efC + '.">';
    s += '<defs><marker id="fil-hi-fl" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#C2410C"/></marker></defs>';
    s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>';
    /* el lago y el hielo delgado */
    s += '<ellipse cx="' + L.lx + '" cy="' + L.ly + '" rx="' + L.lrx + '" ry="' + L.lry + '" fill="#BAE6FD" stroke="#38BDF8" stroke-width="2"/>';
    s += T(L.lx + L.lrx * 0.55, L.ly + L.lry * 0.78, 'Lago congelado', { s: 13, c: '#0369A1', w: 600 });
    s += '<g data-id="hielo"><ellipse cx="' + L.ix + '" cy="' + L.iy + '" rx="' + L.irx + '" ry="' + L.iry + '" fill="#F0F9FF" stroke="#0E7490" stroke-width="2" stroke-dasharray="6 4"/>' + grietas(L.ix, L.iy, L.irx) +
      T(L.ix, L.iy - L.iry * 0.45, 'Hielo delgado', { s: m ? 13 : 14, c: '#0E7490', extra: HALO }) + '</g>';
    /* quien habla */
    s += persona(L.sx, L.sy, c.col, 2.2) + T(L.sx, L.sy + 36, c.quien, { s: 13, c: c.col });
    /* ① locución: el globo */
    var tx = L.tx, ty = L.by + L.bh;
    s += '<g data-id="locucion"><path d="M' + (tx - 10) + ' ' + (ty - 1) + ' L' + (L.sx + 4) + ' ' + n1(L.sy - 20) + ' L' + (tx + 14) + ' ' + (ty - 1) + ' Z" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<rect x="' + L.bx + '" y="' + L.by + '" width="' + L.bw + '" height="' + L.bh + '" rx="16" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="2.5"/>' +
      '<rect x="' + (tx - 8) + '" y="' + (ty - 4) + '" width="20" height="6" fill="#FFFFFF"/>' +
      T(L.bx + L.bw / 2, L.by + 36, '«' + c.dice + '»', { s: m ? 18 : 19, c: '#0F172A' }) + T(L.bx + L.bw / 2, L.by + 60, '① Locución: lo que se dice', { s: 13.5, c: '#1D4ED8', w: 600 }) + '</g>';
    /* ② ilocución: la fuerza */
    s += '<g data-id="ilocucion"><rect x="' + L.fx + '" y="' + L.fy + '" width="150" height="30" rx="15" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2"/>' +
      T(L.fx + 75, L.fy + 20, '② ' + c.ico + ' ' + c.fuerza, { s: 14, c: '#6D28D9' }) + '</g>';
    /* ③ perlocución: el efecto en quien escucha */
    var p = '<g data-id="perlocucion">' + persona(L.px, L.py, '#1D4ED8', 2);
    if (HI.caso === 'prudente') {
      p += m ? flecha('M' + (L.px + 18) + ' ' + (L.py + 12) + ' Q' + (L.px + 70) + ' ' + (L.py + 46) + ' ' + (L.px + 130) + ' ' + (L.py + 40), '#C2410C') + T(L.px + 40, L.py + 54, '③ ' + c.efC, { s: 13, c: '#C2410C', a: 'start', extra: HALO }) :
        flecha('M' + (L.px - 18) + ' ' + (L.py + 12) + ' Q' + (L.px - 70) + ' ' + (L.py + 46) + ' ' + (L.px - 130) + ' ' + (L.py + 38), '#C2410C') + T(L.px - 100, L.py - 4, '③ ' + c.efC, { s: 13, c: '#C2410C', extra: HALO });
    } else if (HI.caso === 'temerario') {
      p += flecha('M' + (L.px + 16) + ' ' + (L.py - 18) + ' Q' + n1((L.px + L.ix) / 2 - 10) + ' ' + n1(L.py - 30) + ' ' + n1(L.ix - L.irx * 0.25) + ' ' + n1(L.iy + L.iry * 0.35), '#C2410C') +
        T(m ? L.px + 26 : L.px + 92, m ? L.py + 44 : L.py + 4, '③ ' + c.efC, { s: 13, c: '#C2410C', a: 'start', extra: HALO });
    } else {
      p += '<rect x="' + (L.px + 14) + '" y="' + (L.py - 10) + '" width="18" height="24" rx="2" fill="#FFFFFF" stroke="#64748B" stroke-width="1.5"/><path d="M' + (L.px + 18) + ' ' + (L.py - 3) + ' h10 M' + (L.px + 18) + ' ' + (L.py + 3) + ' h10 M' + (L.px + 18) + ' ' + (L.py + 9) + ' h7" stroke="#94A3B8" stroke-width="1.5"/>' +
        '<rect x="' + (L.px + 42) + '" y="' + (L.py - 40) + '" width="' + (m ? 196 : 206) + '" height="30" rx="15" fill="#FFF7ED" stroke="#C2410C" stroke-width="1.8"/>' +
        T(L.px + 42 + (m ? 98 : 103), L.py - 20, '③ ' + c.efC, { s: 13, c: '#C2410C' });
    }
    s += p + '</g>';
    return s + '</svg>';
  }
  /* 3D: el lago, el hielo delgado con grietas, quien habla con su globo y su letrero, y quien escucha caminando según el efecto */
  var SENDAS = { prudente: [[-1.35, 2.15], [-1.6, 2.75], [-2.2, 2.85]], temerario: [[-1.35, 2.15], [-0.3, 1.9], [0.72, 0.02]] };
  function escenaHielo(esc, M, api) {
    /* en celular las etiquetas del letrero y del efecto van debajo de su objeto, para que no se encimen con el globo */
    var m = !!(api && api.movil), d = { t0: 0, efY: m ? -0.5 : 1.02 }, i;
    esc.agrega(M.cilindro(4.2, 4.2, 0.06, 64, { color: '#F1F5F9', pos: [0, -0.03, 0], selec: false, capa: -1 }));
    esc.agrega(M.cilindro(2.15, 2.15, 0.04, 56, { color: '#7DD3FC', pos: [0.5, 0.01, 0], selec: false, capa: -0.9 }));
    [[-2.9, -1.9], [-1.6, -2.9], [2.6, -2.6], [3.3, -0.9], [3.1, 1.7], [-3.4, 0.2]].forEach(function (q, k) {
      var h = 0.75 + (k % 3) * 0.12;
      esc.agrega(M.cilindro(0.06, 0.07, 0.22, 8, { color: '#78350F', pos: [q[0], 0.11, q[1]], selec: false }), M.cono(0.32, h, 10, { color: k % 2 ? '#166534' : '#15803D', pos: [q[0], 0.22 + h / 2, q[1]], selec: false }));
    });
    var gh = M.grupo([], { id: 'hielo', etiqueta: 'Hielo delgado', etqPos: [0.9, 0.32, -0.6], etqColor: '#0E7490' });
    gh.agrega(M.cilindro(0.95, 0.95, 0.03, 40, { color: '#F0F9FF', alfa: 0.92, pos: [0.9, 0.035, -0.1], capa: -0.7 }));
    [[[0.35, -0.45], [0.7, -0.15], [0.6, 0.2], [0.95, 0.5]], [[0.7, -0.15], [1.15, -0.4], [1.5, -0.25]], [[1.15, -0.4], [1.25, 0.05], [1.6, 0.25]]].forEach(function (l) {
      gh.agrega(M.linea(l.map(function (p) { return [p[0], 0.056, p[1]]; }), { color: '#475569', ancho: 1.8 }));
    });
    d.peligro = M.toro(0.6, 0.05, 28, 6, { color: '#E03131', alfa: 0.6, pos: [0.72, 0.07, 0.02] }); d.peligro.visible = false; gh.agrega(d.peligro);
    esc.agrega(gh);
    /* quien habla: guardabosques (verde) o científica (verde azulado) */
    d.guarda = peon(M, '#15803D', 2.2); d.guarda.pos = [-2.55, 0, 0.75];
    d.cient = peon(M, '#0F766E', 2.2); d.cient.pos = [-2.55, 0, 0.75];
    esc.agrega(d.guarda, d.cient);
    var gl = M.grupo([], { id: 'locucion', etiqueta: '', etqPos: [-2.25, m ? 1.85 : 1.62, 0.78], etqColor: '#1D4ED8' }); gl.siempre = true;
    gl.agrega(M.caja(1.75, 0.46, 0.06, { color: '#FFFFFF', arista: '#1D4ED8', plano: true, pos: [-2.25, 1.55, 0.75] }), M.cono(0.09, 0.32, 8, { color: '#FFFFFF', arista: '#1D4ED8', plano: true, pos: [-2.5, 1.18, 0.75], rot: [Math.PI, 0, 0] }));
    esc.agrega(gl); d.globo = gl;
    var gi = M.grupo([], { id: 'ilocucion', etiqueta: '', etqPos: [-1.7, m ? 0.62 : 1.42, 1.3], etqColor: '#6D28D9' }); gi.siempre = true;
    gi.agrega(M.cilindro(0.03, 0.03, 0.95, 8, { color: '#64748B', pos: [-1.7, 0.47, 1.3] }));
    d.tri = M.prisma([[-0.26, 0.23], [0.26, 0.23], [0, -0.23]], 0.04, { color: '#FACC15', arista: '#7C3AED', pos: [-1.7, 1.04, 1.3], rot: [Math.PI / 2, 0, 0] });
    d.inf = M.cilindro(0.22, 0.22, 0.04, 20, { color: '#38BDF8', arista: '#7C3AED', pos: [-1.7, 1.06, 1.3], rot: [Math.PI / 2, 0, 0] });
    gi.agrega(d.tri, d.inf); esc.agrega(gi); d.letrero = gi;
    /* quien escucha y su camino */
    var gp = M.grupo([], { id: 'perlocucion', etiqueta: '', etqPos: [-1.35, d.efY, 2.15], etqColor: '#C2410C' }); gp.siempre = true;
    d.oye = peon(M, '#1D4ED8', 2.0); d.oye.pos = [-1.35, 0, 2.15]; gp.agrega(d.oye);
    d.sendas = {};
    Object.keys(SENDAS).forEach(function (k) {
      var S = SENDAS[k], pts = [];
      for (i = 0; i <= 16; i++) { var q = bez(S[0], S[1], S[2], i / 16); pts.push([q[0], 0.06, q[1]]); }
      var tb = M.tubo(pts, 0.025, 6, { color: '#C2410C', alfa: 0.75 }); gp.agrega(tb); d.sendas[k] = tb;
    });
    d.hoja = M.caja(0.3, 0.38, 0.02, { color: '#FFFFFF', arista: '#94A3B8', pos: [-1.12, 0.52, 2.32], rot: [-0.3, 0, 0] }); gp.agrega(d.hoja);
    esc.agrega(gp); d.efecto = gp;
    d.fija = function () {
      var c = CASOS_H[HI.caso];
      d.guarda.visible = HI.caso !== 'reporte'; d.cient.visible = HI.caso === 'reporte';
      d.globo.etiqueta = '«' + c.dice + '»';
      d.letrero.etiqueta = c.ico + ' ' + c.fuerza; d.tri.visible = c.fuerza === 'Advertir'; d.inf.visible = !d.tri.visible;
      d.efecto.etiqueta = c.efC;
      Object.keys(d.sendas).forEach(function (k) { d.sendas[k].visible = k === HI.caso; });
      d.hoja.visible = HI.caso === 'reporte';
      d.t0 = null; d.mueve(RMQ ? 1 : 0); esc.pide();
    };
    d.mueve = function (u) {
      var S = SENDAS[HI.caso], q = S ? bez(S[0], S[1], S[2], u) : [-1.35, 2.15];
      d.oye.pos = [q[0], 0, q[1]]; d.efecto.etqPos = [q[0], d.efY, q[1]];
      d.peligro.visible = HI.caso === 'temerario' && u > 0.85;
    };
    esc.cada(function (t) {
      if (RMQ) return;
      if (d.t0 === null) d.t0 = t;
      var x = ((t - d.t0) % 4.2) / 3.2, u = Math.min(1, x);
      d.mueve(u * u * (3 - 2 * u));
    });
    d.fija();
    esc.datos = d;
  }
  function selHielo(id, api) { if (api.esc) api.esc.pide(); }
  /* Laboratorio: mismas palabras, distintos actos */
  function labHielo(el) {
    var ops = [['prudente', 'Guardabosques → patinador prudente'], ['temerario', 'Guardabosques → patinador temerario'], ['reporte', 'Científica → lectores de su reporte']];
    el.innerHTML = '<div class="fil-ha"><p class="fil-ln__t">¿Quién lo dice y a quién?</p><div class="fil-ln__rs" role="group" aria-label="Situación">' +
      ops.map(function (o) { return '<button type="button" class="btn-lab btn-lab--sec" data-caso="' + o[0] + '" aria-pressed="false">' + o[1] + '</button>'; }).join('') +
      '</div><div class="fil-ha__calc" aria-live="polite"></div><p class="fil-ln__nota">El ejemplo del hielo delgado es de la entrada de la SEP sobre Austin (G. Longworth), que remite a <i>How to Do Things with Words</i>, p. 101. El caso de la científica es nuestro, para comparar.</p></div>';
    var calc = el.querySelector('.fil-ha__calc');
    var COMPARA = {
      prudente: 'Con el patinador temerario, las palabras y la advertencia son las mismas, pero el efecto cambia: lo alienta a arriesgarse. El efecto depende de quien escucha.',
      temerario: 'Es la misma locución y la misma ilocución que con el patinador prudente; solo cambió el efecto. Por eso Austin separa lo que se hace <i>al</i> decir algo (advertir) de lo que se consigue <i>por</i> decirlo (persuadir o alentar).',
      reporte: 'Las palabras son casi las mismas, pero aquí no se advierte: se afirma. Una misma locución puede tener otra fuerza según quién habla, a quién y en qué circunstancias.'
    };
    function pinta() {
      var c = CASOS_H[HI.caso];
      [].forEach.call(el.querySelectorAll('[data-caso]'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-caso') === HI.caso ? 'true' : 'false'); });
      calc.innerHTML = '<p class="fil-ha__sit"><b>Situación.</b> ' + (HI.caso === 'reporte' ? 'Una científica lo escribe' : 'La guardabosques se lo dice') + ' ' + c.a + '.</p><ol class="fil-pasos2">' +
        '<li data-k="d"><b>Locución.</b> ' + (HI.caso === 'reporte' ? 'Escribe' : 'Dice') + ' «' + c.dice + '»: palabras con sentido, cuyo contenido es que el hielo está delgado.</li>' +
        '<li data-k="f"><b>Ilocución.</b> Al decirlo, <b>' + c.fuerza.toLowerCase() + '</b>: esa es la fuerza de lo dicho' + (c.fuerza === 'Advertir' ? ', una advertencia.' : ', una afirmación que puede ser verdadera o falsa.') + '</li>' +
        '<li data-k="c"><b>Perlocución.</b> Por decirlo, ' + c.efecto + '</li>' +
        '<li data-k="v"><b>Compara.</b> ' + COMPARA[HI.caso] + '</li></ol>';
    }
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-caso]'); if (!b || !el.contains(b)) return;
      HI.caso = b.getAttribute('data-caso'); pinta();
      var api = FIL.figs.hielo; if (api) { if (api.redibuja2d) api.redibuja2d(); if (api.esc && api.esc.datos) api.esc.datos.fija(); }
    });
    FIL.labs = FIL.labs || {};
    FIL.labs.hielo = { estado: HI, pinta: pinta };
    pinta();
  }

  /* ======================================================================
     Figura 2: el montón de Eubúlides (sorites). Raffman, «Sorites Paradox», SEP. La franja de casos dudosos es ilustrativa.
     ====================================================================== */
  var NMAX = 100, SO = { n: NMAX, resp: {}, N: 1000000, vuela: 0 };
  var ITEMS_M = [
    { id: 'grano', nombre: 'Un grano', color: '#C2410C', info: '<p>La <b>premisa de tolerancia</b> dice que un solo grano no hace la diferencia: si <i>n</i> granos son un montón, <i>n</i> − 1 también. Cada vez que quitas el grano naranja, la vuelves a usar.</p><p>Si un grano nunca importa, al final un solo grano sería un montón.</p>' },
    { id: 'monton', nombre: 'El montón', color: '#A16207', info: '<p>«Montón» es un término <b>vago</b>: no hay una línea clara que separe los montones de lo que no lo es, como pasa con «calvo», «alto», «viejo» o «azul» (Raffman, SEP).</p><p>Por eso nadie puede decir con seguridad en qué grano deja de serlo.</p>' },
    { id: 'dudosos', nombre: 'Casos dudosos', color: '#7C3AED', info: '<p><b>Casos dudosos</b> o limítrofes: ni claramente montón ni claramente no-montón. Son la marca de la vaguedad (Sennet, SEP).</p><p>La franja violeta es ilustrativa: no tiene bordes precisos, y nadie sabe dónde empieza ni dónde termina.</p>' },
    { id: 'serie', nombre: 'La serie sorites', color: '#0F766E', info: '<p>La <b>serie sorites</b>: de 100 granos a 1, de uno en uno. Entre un paso y el siguiente casi no hay diferencia; entre el principio y el final, toda.</p><p>La marca roja indica cuántos granos hay ahora.</p>' }
  ];
  /* 2D: pila triangular; la base b es el menor entero con b(b+1)/2 ≥ n; se llena de abajo hacia arriba */
  function filasMonton(n) {
    var b = 1, pos = [], f = 0, quedan = n;
    while (b * (b + 1) / 2 < n) b++;
    while (quedan > 0) { var k = Math.min(b - f, quedan), i; for (i = 0; i < k; i++) pos.push({ f: f, i: i, k: k }); quedan -= k; f++; }
    return pos;
  }
  function svgMonton(api) {
    var m = !!(api && api.movil), n = SO.n, W = m ? 360 : 720, H = m ? 510 : 380, s, dg = m ? 17 : 18;
    var cx = m ? 180 : 230, by = m ? 300 : 236, x0 = m ? 30 : 70, x1 = m ? 330 : 650, ly = m ? 400 : 320;
    function X(v) { return x0 + (v - 1) * (x1 - x0) / (NMAX - 1); }
    s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="Un montón de ' + n + ' granos y la serie de 1 a 100 granos; el grano naranja es el siguiente que se quita.">';
    s += '<defs><linearGradient id="fil-so-g" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#CBD5E1"/><stop offset="1" stop-color="#F59E0B"/></linearGradient>' +
      '<linearGradient id="fil-so-d" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#7C3AED" stop-opacity="0"/><stop offset=".5" stop-color="#7C3AED" stop-opacity=".5"/><stop offset="1" stop-color="#7C3AED" stop-opacity="0"/></linearGradient></defs>';
    s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>';
    s += T(m ? 180 : 470, m ? 28 : 64, n === 1 ? '1 grano' : n + ' granos', { s: 18, c: '#0F172A', a: m ? 'middle' : 'start' }) + T(m ? 180 : 470, m ? 48 : 86, n > 1 ? '¿Todavía es un montón?' : '¿Un grano es un montón?', { s: 13, c: '#475569', w: 600, a: m ? 'middle' : 'start' });
    /* la pila */
    var P = filasMonton(n), cols = ['#D97706', '#F59E0B', '#FBBF24', '#B45309'], g = '';
    s += '<ellipse cx="' + cx + '" cy="' + (by + 4) + '" rx="' + (dg * 8.6) + '" ry="' + (dg * 0.7) + '" fill="#E7E5E4"/>';
    P.forEach(function (q, j) {
      var x = cx + (q.i - (q.k - 1) / 2) * dg, y = by - dg / 2 - q.f * dg * 0.866;
      var c = '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + n1(dg / 2 - 0.8) + '" fill="' + cols[j % 4] + '" stroke="#92400E" stroke-width="1"/>';
      if (j === P.length - 1) s += '<g data-id="monton">' + g + '</g><g data-id="grano">' + c.replace('fill="' + cols[j % 4] + '"', 'fill="#C2410C"').replace('stroke="#92400E" stroke-width="1"', 'stroke="#7C2D12" stroke-width="2"') + '</g>';
      else g += c;
    });
    /* rótulos al lado de la pila (PC) */
    if (!m) {
      s += T(470, 132, 'Premisa de tolerancia:', { s: 14, c: '#C2410C', a: 'start' }) + T(470, 154, 'si n granos son un montón,', { s: 14, c: '#334155', a: 'start', w: 600 }) + T(470, 174, 'n − 1 granos también.', { s: 14, c: '#334155', a: 'start', w: 600 });
      s += T(470, 212, 'Si un grano nunca importa…', { s: 14, c: '#334155', a: 'start', w: 600 }) + T(470, 234, '¿un grano es un montón?', { s: 14, c: '#C92A2A', a: 'start' });
    }
    /* la serie sorites */
    s += '<g data-id="serie"><rect x="' + x0 + '" y="' + (ly - 8) + '" width="' + (x1 - x0) + '" height="16" rx="8" fill="url(#fil-so-g)" stroke="#94A3B8"/>';
    [1, 25, 50, 75, 100].forEach(function (v) { s += '<line x1="' + n1(X(v)) + '" y1="' + (ly + 8) + '" x2="' + n1(X(v)) + '" y2="' + (ly + 14) + '" stroke="#64748B" stroke-width="1.5"/>' + T(n1(X(v)), ly + 28, String(v), { s: 13, c: '#475569', w: 600 }); });
    s += T(x0, ly + 50, 'No es montón', { s: 13, c: '#475569', a: 'start' }) + T(x1, ly + 50, 'Montón', { s: 13, c: '#B45309', a: 'end' }) + '</g>';
    s += '<g data-id="dudosos"><rect x="' + n1(X(6)) + '" y="' + (ly - 15) + '" width="' + n1(X(46) - X(6)) + '" height="30" rx="10" fill="url(#fil-so-d)"/>' + T(n1(X(26)), ly - 46, 'Casos dudosos', { s: 13, c: '#6D28D9', extra: HALO }) + '</g>';
    /* marca del número actual */
    var xm = X(n);
    s += '<path d="M' + n1(xm - 8) + ' ' + (ly - 26) + ' L' + n1(xm + 8) + ' ' + (ly - 26) + ' L' + n1(xm) + ' ' + (ly - 11) + ' Z" fill="#C92A2A"/>' + T(n1(Math.min(Math.max(xm, x0 + 20), x1 - 20)), ly - 30, 'n = ' + n, { s: 13, c: '#C92A2A', extra: HALO });
    if (m) s += T(180, H - 30, 'Premisa de tolerancia:', { s: 13, c: '#C2410C' }) + T(180, H - 12, 'si n granos son un montón, n − 1 también.', { s: 13, c: '#334155', w: 600 });
    return s + '</svg>';
  }
  /* 3D: 100 granos en capas que se estrechan (como un cono); el grano de arriba es el siguiente que se quita */
  var GRANOS3D = (function () {
    /* cono de 5 capas en empaquetamiento compacto: 43, 30, 18, 7 y 3 granos (radio de la base 0.54, cada capa 0.1 más angosta).
       Sobra 1 grano y se quita de la capa de arriba; así cada grano de una capa se apoya en 3 de la capa de abajo (comprobado con PHP).
       En cada capa se ordenan de afuera hacia el centro: el último (el que se resalta) queda en medio y en lo más alto. */
    var d = 0.15, R0 = 0.54, capas = [], K = 4 / 3;
    for (var L = 0; L < 14; L++) {
      var R = R0 - L * 0.1, y = 0.075 + L * d * 0.816, ox = (L % 3) * d / 2, oz = (L % 3) * d * 0.2887, cap = [];
      if (R < 0.04) break;
      for (var i = -9; i <= 9; i++) for (var j = -9; j <= 9; j++) { var x = (i + j / 2) * d + ox, z = j * d * 0.866 + oz; if (x * x + z * z <= R * R + 1e-9) cap.push([x, y, z]); }
      if (!cap.length) break;
      cap.sort(function (a, b) { return (b[0] * b[0] + b[2] * b[2]) - (a[0] * a[0] + a[2] * a[2]); });
      capas.push(cap);
    }
    var todo = [].concat.apply([], capas).slice(0, NMAX);
    return todo.map(function (p) { return [p[0] * K, p[1] * K, p[2] * K]; });
  })();
  var SER = { x: 1.5, z: 1.5 };
  function xSerie(v) { return -SER.x + (v - 1) / (NMAX - 1) * 2 * SER.x; }
  function escenaMonton(esc, M, api) {
    var m = !!(api && api.movil), d = {}, i, cols = ['#D97706', '#F59E0B', '#FBBF24', '#B45309'];
    SER.x = m ? 1.2 : 1.5; SER.z = m ? 1.35 : 1.5;
    /* mesa y plato */
    esc.agrega(M.caja(m ? 3.4 : 4.4, 0.06, m ? 3.3 : 3.0, { color: '#F1F5F9', arista: '#CBD5E1', pos: [m ? 0.2 : 0.25, -0.09, m ? 0.2 : 0.5], selec: false, capa: -1 }));
    esc.agrega(M.cilindro(0.95, 0.95, 0.05, 40, { color: '#E7E5E4', pos: [0, -0.035, 0], selec: false, capa: -0.8 }));
    var gm = M.grupo([], { id: 'monton', etiqueta: 'El montón', etqPos: [-0.95, 0.95, 0], etqColor: '#A16207' });
    d.granos = GRANOS3D.map(function (p, k) { var e = M.esfera(0.1, 5, 8, { color: cols[k % 4], pos: p.slice() }); gm.agrega(e); return e; });
    esc.agrega(gm);
    var gg = M.grupo([], { id: 'grano', etiqueta: 'Un grano', etqColor: '#C2410C' });
    d.uno = M.esfera(0.108, 6, 10, { color: '#C2410C', emite: 0.15, pos: [0, 0, 0] }); gg.agrega(d.uno); esc.agrega(gg); d.gUno = gg;
    /* granos ya quitados, a un lado del plato (en celular, atrás a la derecha) */
    var gf = M.grupo([], { selec: false }); d.fuera = [];
    for (i = 0; i < 12; i++) {
      var pf = m ? [0.95 + (i % 4) * 0.21, 0.1, -0.95 + Math.floor(i / 4) * 0.21] : [1.25 + (i % 4) * 0.21, 0.1, -0.35 + Math.floor(i / 4) * 0.21];
      var e2 = M.esfera(0.1, 5, 8, { color: cols[i % 4], pos: pf }); gf.agrega(e2); d.fuera.push(e2);
    }
    esc.agrega(gf);
    d.vuela = M.esfera(0.108, 6, 10, { color: '#C2410C', pos: [0, 0, 0] }); d.vuela.visible = false; esc.agrega(d.vuela);
    /* la serie: 20 bloques de gris a ámbar, la franja de casos dudosos y la marca roja */
    var gs = M.grupo([], { id: 'serie', etiqueta: 'La serie sorites', etqPos: [0.3, 0.04, SER.z + 0.38], etqColor: '#0F766E' }), bw = SER.x / 10;
    for (i = 0; i < 20; i++) {
      var u = i / 19, r = Math.round(203 + (245 - 203) * u), g = Math.round(213 + (158 - 213) * u), b = Math.round(225 + (11 - 225) * u);
      gs.agrega(M.caja(bw, 0.06, 0.22, { color: 'rgb(' + r + ',' + g + ',' + b + ')', pos: [-SER.x + bw / 2 + i * bw, 0.03, SER.z] }));
    }
    d.marca = M.cono(0.08, 0.18, 12, { color: '#C92A2A', pos: [0, 0.25, SER.z], rot: [Math.PI, 0, 0] }); gs.agrega(d.marca);
    gs.agrega(M.etiqueta([xSerie(1), 0.05, SER.z + 0.3], '1', { siempre: true, color: '#475569', selec: false }), M.etiqueta([xSerie(NMAX), 0.05, SER.z + 0.3], '100', { siempre: true, color: '#475569', selec: false }));
    esc.agrega(gs);
    d.etqN = M.etiqueta([0, 0.5, SER.z], '', { siempre: true, color: '#C92A2A', fondo: '#FFFFFF', selec: false }); esc.agrega(d.etqN);
    var gd = M.grupo([], { id: 'dudosos', etiqueta: 'Casos dudosos', etqPos: [xSerie(26), 0.3, SER.z], etqColor: '#6D28D9' });
    gd.agrega(M.caja(xSerie(46) - xSerie(6), 0.08, 0.28, { color: '#7C3AED', alfa: 0.32, pos: [(xSerie(6) + xSerie(46)) / 2, 0.06, SER.z] }));
    esc.agrega(gd);
    d.fija = function (antes) {
      var n = SO.n, top = GRANOS3D[n - 1];
      d.granos.forEach(function (e, k) { e.visible = k < n - 1; });
      d.uno.pos = top.slice(); d.gUno.etqPos = [top[0], top[1] + 0.32, top[2]];
      d.fuera.forEach(function (e, k) { e.visible = k < Math.min(12, NMAX - n); });
      d.marca.pos = [xSerie(n), 0.25, SER.z]; d.etqN.pos = [xSerie(n), 0.5, SER.z]; d.etqN.texto = 'n = ' + n;
      if (antes && antes > n && !RMQ) {
        var de = GRANOS3D[antes - 1], k2 = Math.min(11, NMAX - n - 1), a = d.fuera[k2].pos;
        d.vuela.pos = de.slice(); d.vuela.visible = true; d.fuera[k2].visible = false;
        esc.anima(d.vuela, { pos: [a[0], a[1], a[2]] }, 520);
        SO.vuela++; var yo = SO.vuela;
        setTimeout(function () { if (yo !== SO.vuela) return; d.vuela.visible = false; d.fuera.forEach(function (e, k) { e.visible = k < Math.min(12, NMAX - SO.n); }); esc.pide(); }, 560);
      }
      esc.pide();
    };
    d.fija();
    esc.datos = d;
  }
  function selMonton(id, api) { if (api.esc) api.esc.pide(); }
  /* Laboratorio: ¿cuándo deja de ser montón? y ¿cuántas premisas necesita el sorites? (cuentas comprobadas con PHP) */
  function calculoSorites(N) {
    var nN = '<span class="fil-cp">' + miles(N) + '</span>', c1 = '<span class="fil-cq">' + miles(N - 1) + '</span>';
    return '<ol class="fil-pasos2">' +
      '<li data-k="d"><b>Datos.</b> Empiezas con ' + nN + ' granos. Premisa 1: «' + miles(N) + ' granos son un montón».</li>' +
      '<li data-k="f"><b>Premisa de tolerancia.</b> «Si <i>k</i> granos son un montón, <i>k</i> − 1 granos también». Hay que escribirla una vez para cada <i>k</i>, desde <i>k</i> = ' + nN + ' hasta <i>k</i> = 2.</li>' +
      '<li data-k="c"><b>Cuenta.</b> De ' + nN + ' a 2 hay <span class="fil-ln__f">' + nN + ' − 1 = ' + c1 + '</span> valores de <i>k</i>: ' + c1 + ' premisas condicionales, y el mismo número de pasos de <i>modus ponens</i>.</li>' +
      '<li data-k="r"><b>Resultado.</b> En total hay <span class="fil-ln__f">1 + ' + c1 + ' = <span class="fil-fr__res">' + miles(N) + ' premisas</span></span>, y la conclusión es <span class="fil-fr__res">«1 grano es un montón»</span>, que es falsa.</li>' +
      '<li data-k="v"><b>Comprobación.</b> La SEP escribe la versión de un millón de granos en la otra dirección: sus condicionales van de «si 1 grano no es un montón…» a «si 999,999 granos no son un montón…», es decir, 999,999 premisas condicionales, una menos que el número de granos.</li></ol>';
  }
  function labMonton(el) {
    el.innerHTML = '<div class="fil-so"><p class="fil-ln__t"><b>1.</b> Quita granos y responde cada vez.</p>' +
      '<div class="fil-ln__rs" role="group" aria-label="Quitar granos"><button type="button" class="btn-lab" data-q="1">Quitar 1 grano</button><button type="button" class="btn-lab btn-lab--sec" data-q="10">Quitar 10</button><button type="button" class="btn-lab btn-lab--sec" data-q="0">Empezar de nuevo</button></div>' +
      '<p class="fil-ln__t fil-so__p"></p><div class="fil-ln__rs" role="group" aria-label="Tu respuesta"><button type="button" class="btn-lab btn-lab--sec" data-r="si" aria-pressed="false">Sí, es un montón</button><button type="button" class="btn-lab btn-lab--sec" data-r="no" aria-pressed="false">No, ya no</button></div>' +
      '<ul class="fil-so__tira" aria-label="Tus respuestas"></ul><div class="fil-so__est" aria-live="polite"></div>' +
      '<h5 class="fil-co__h">2. ¿Cuántas premisas necesita el sorites?</h5><div class="fil-ln__rs" role="group" aria-label="Granos al inicio">' +
      [100, 10000, 1000000].map(function (N) { return '<button type="button" class="btn-lab btn-lab--sec" data-N="' + N + '" aria-pressed="false">' + miles(N) + ' granos</button>'; }).join('') +
      '</div><div class="fil-so__calc" aria-live="polite"></div></div>';
    var pr = el.querySelector('.fil-so__p'), tira = el.querySelector('.fil-so__tira'), est = el.querySelector('.fil-so__est'), calc = el.querySelector('.fil-so__calc');
    function analiza() {
      var n = SO.n, r = SO.resp[n];
      if (r !== 'no') return r === 'si' ? (n === 1 ? '<p class="fil-fr__estado">Dijiste que <b>un solo grano</b> es un montón: es justo la conclusión absurda del sorites. ¿Qué premisa rechazarías?</p>' : '<p class="fil-fr__estado">Sigue quitando granos. ¿En qué momento dirás que ya no es un montón?</p>') : '<p class="fil-fr__estado">Responde: con ' + n + (n === 1 ? ' grano' : ' granos') + ', ¿todavía es un montón?</p>';
      var m = null, k;
      for (k = n + 1; k <= NMAX; k++) if (SO.resp[k] === 'si') { m = k; break; }
      if (m === null) return '<p class="fil-fr__estado">Dijiste que con ' + n + ' granos no es un montón. ¿Y con uno más? Empieza de nuevo y prueba desde más arriba.</p>';
      if (m === n + 1) return '<div class="fil-so__v"><p><b>Con ' + m + ' granos dijiste que sí y con ' + n + ' que no:</b> según tú, un solo grano hizo la diferencia.</p><p>Pero la premisa de tolerancia dice que un grano nunca la hace. Tienes que elegir: o rechazas esa premisa y aceptas que hay un límite exacto (aunque nadie sepa cuál; así piensa la teoría epistémica), o revisas tu respuesta.</p></div>';
      return '<div class="fil-so__v"><p><b>Entre ' + m + ' y ' + n + ' granos cambiaste de respuesta.</b> Si vuelves a quitar de uno en uno desde ' + m + ', ¿en qué grano exacto cambiarías?</p><p>La premisa de tolerancia dice que en ninguno: ese es el problema.</p></div>';
    }
    function pinta() {
      var n = SO.n;
      pr.innerHTML = 'Con <b>' + n + '</b> ' + (n === 1 ? 'grano' : 'granos') + ', ¿todavía es un montón?';
      [].forEach.call(el.querySelectorAll('[data-r]'), function (b) { b.setAttribute('aria-pressed', SO.resp[n] === b.getAttribute('data-r') ? 'true' : 'false'); });
      [].forEach.call(el.querySelectorAll('[data-N]'), function (b) { b.setAttribute('aria-pressed', +b.getAttribute('data-N') === SO.N ? 'true' : 'false'); });
      [].forEach.call(el.querySelectorAll('[data-q]'), function (b) { var q = +b.getAttribute('data-q'); b.disabled = q > 0 && n - q < 1; });
      var ks = Object.keys(SO.resp).map(Number).sort(function (a, b) { return b - a; });
      tira.innerHTML = ks.map(function (k) { return '<li class="' + (SO.resp[k] === 'si' ? 'si' : 'no') + '">' + k + ' ' + (SO.resp[k] === 'si' ? '✓' : '✗') + '</li>'; }).join('');
      est.innerHTML = analiza();
      calc.innerHTML = calculoSorites(SO.N);
    }
    function aplica(antes) {
      var api = FIL.figs.monton;
      if (api) { if (api.redibuja2d) api.redibuja2d(); if (api.esc && api.esc.datos) api.esc.datos.fija(antes); }
      pinta();
    }
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !el.contains(b) || b.disabled) return;
      if (b.hasAttribute('data-q')) {
        var q = +b.getAttribute('data-q'), antes = SO.n;
        if (q === 0) { SO.n = NMAX; SO.resp = {}; } else SO.n = Math.max(1, SO.n - q);
        aplica(q === 1 ? antes : null);
      } else if (b.hasAttribute('data-r')) { SO.resp[SO.n] = b.getAttribute('data-r'); pinta(); }
      else if (b.hasAttribute('data-N')) { SO.N = +b.getAttribute('data-N'); pinta(); }
    });
    FIL.labs = FIL.labs || {};
    FIL.labs.monton = { estado: SO, pinta: pinta, aplica: aplica, calculo: calculoSorites, granos3d: GRANOS3D.length };
    pinta();
  }

  /* ======================================================================
     Laboratorio: premisa, conclusión e indicador (ejemplos 6 y 1 de la SEP, «Informal Logic»; los otros dos, para practicar)
     ====================================================================== */
  var ARGS = [
    { src: 'Ejemplo de la SEP («Informal Logic», L. Groarke).', seg: [['El pronóstico del tiempo indica lluvia intensa esta tarde', 'p'], [', '], ['así que', 'i'], [' '], ['deberías llevar paraguas al trabajo', 'c'], ['.']] },
    { src: 'Ejemplo de la SEP («Informal Logic»), tomado de un artículo de Devra Gartenstein en el <i>Houston Chronicle</i> (28 de enero de 2019).', seg: [['Las pequeñas empresas son importantes', 'c'], [' '], ['porque', 'i'], [' '], ['dan oportunidades a los emprendedores y crean empleos significativos, con mayor satisfacción laboral que los puestos en empresas grandes y tradicionales', 'p'], ['.']] },
    { src: 'Ejemplo clásico para practicar.', seg: [['Todos los seres humanos son mortales', 'p'], ['. '], ['Sócrates es un ser humano', 'p'], ['. '], ['Por lo tanto', 'i'], [', '], ['Sócrates es mortal', 'c'], ['.']] },
    { src: 'Ejemplo para practicar.', seg: [['Como', 'i'], [' '], ['mañana hay examen', 'p'], [' y '], ['no he repasado', 'p'], [', '], ['esta noche debo estudiar', 'c'], ['.']] }
  ];
  var ROL = { '': 'sin marcar', p: 'premisa', c: 'conclusión' };
  function labPartes(el) {
    var h = '<div class="fil-ar"><p class="fil-ar__ley"><span class="fil-ar__s p">premisa</span> <span class="fil-ar__s c">conclusión</span> <span class="fil-ar__s i">indicador</span></p>';
    ARGS.forEach(function (a, k) {
      h += '<div class="fil-ar__arg" data-a="' + k + '"><p class="fil-ar__txt"><b>' + (k + 1) + '.</b> ' + a.seg.map(function (s, j) {
        if (s[1] === 'i') return '<span class="fil-ar__s i">' + s[0] + '</span>';
        if (s[1]) return '<span class="fil-ar__s" role="button" tabindex="0" data-j="' + j + '" data-m="" aria-label="' + s[0] + ': sin marcar">' + s[0] + '</span>';
        return s[0];
      }).join('') + '</p><p class="fil-ar__src">' + a.src + '</p><div class="fil-ar__acc"><button type="button" class="btn-lab fil-ar__comp">Comprobar</button></div><div class="fil-ar__fb" aria-live="polite"></div></div>';
    });
    el.innerHTML = h + '<p class="fil-ar__tot" aria-live="polite"></p></div>';
    var hechos = {};
    function total() { var n = Object.keys(hechos).filter(function (k) { return hechos[k]; }).length; el.querySelector('.fil-ar__tot').innerHTML = n ? 'Argumentos analizados correctamente: <b>' + n + ' de ' + ARGS.length + '</b>.' : ''; }
    /* los fragmentos son <span role="button">: así el resaltado sigue el renglón como un marcador, sin dejar comas sueltas */
    el.addEventListener('keydown', function (ev) {
      var t = ev.target; if (!t.hasAttribute || !t.hasAttribute('data-j')) return;
      if (ev.key === 'Enter' || ev.key === ' ' || ev.key === 'Spacebar') { ev.preventDefault(); t.click(); }
    });
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button,[data-j]'); if (!b || !el.contains(b)) return;
      var caja = b.closest('.fil-ar__arg'), a = ARGS[+caja.getAttribute('data-a')];
      if (b.hasAttribute('data-j')) {
        var sig = { '': 'p', p: 'c', c: '' }[b.getAttribute('data-m')];
        b.setAttribute('data-m', sig); b.className = 'fil-ar__s' + (sig ? ' ' + sig : '');
        b.setAttribute('aria-label', b.textContent + ': ' + ROL[sig]);
        caja.querySelector('.fil-ar__fb').innerHTML = ''; caja.classList.remove('bien', 'mal');
        return;
      }
      if (b.classList.contains('fil-ar__comp')) {
        var ok = 0, tot = 0, vacio = false;
        [].forEach.call(caja.querySelectorAll('[data-j]'), function (x) { tot++; var esp = a.seg[+x.getAttribute('data-j')][1], v = x.getAttribute('data-m'); if (v === esp) ok++; if (!v) vacio = true; });
        var bien = ok === tot;
        hechos[caja.getAttribute('data-a')] = bien;
        caja.classList.toggle('bien', bien); caja.classList.toggle('mal', !bien);
        var ps = a.seg.filter(function (s) { return s[1] === 'p'; }).map(function (s) { return s[0]; }), cs = a.seg.filter(function (s) { return s[1] === 'c'; })[0][0];
        caja.querySelector('.fil-ar__fb').innerHTML = bien ? '<p><b class="fil-ok">✓ Correcto.</b> Forma estándar:</p><ul class="fil-ar__std">' + ps.map(function (p) { return '<li><b>Premisa:</b> ' + p + '.</li>'; }).join('') + '<li class="c"><b>Conclusión:</b> ' + cs + '.</li></ul>' :
          '<p><b class="fil-no">' + (vacio ? 'Te falta marcar alguna parte.' : 'Llevas ' + ok + ' de ' + tot + '.') + '</b> Pista: la conclusión es lo que se quiere probar; mira hacia dónde apunta el indicador.</p>';
        total();
      }
    });
    FIL.labs = FIL.labs || {};
    FIL.labs.partes = { args: ARGS };
  }

  /* ======================================================================
     Clasificadores
     ====================================================================== */
  var CATS_AE = [{ id: 'arg', nombre: 'Argumento', color: '#1D4ED8' }, { id: 'exp', nombre: 'Explicación', color: '#0F766E' }, { id: 'nada', nombre: 'Ninguno', color: '#64748B' }];
  var CATS_AU = [{ id: 'ver', nombre: 'Veredicto', color: '#1D4ED8' }, { id: 'eje', nombre: 'Ejercicio de poder', color: '#B91C1C' }, { id: 'com', nombre: 'Compromiso', color: '#15803D' }, { id: 'cpt', nombre: 'Comportamiento', color: '#B45309' }, { id: 'exp', nombre: 'Expositivo', color: '#7C3AED' }];
  var CATS_AV = [{ id: 'amb', nombre: 'Ambigüedad', color: '#1D4ED8' }, { id: 'vag', nombre: 'Vaguedad', color: '#B45309' }];

  FIL.pagina({
    area: 'FIL', color: '#9A4A00',
    hero: { pregunta: '¿Qué hacemos con las palabras cuando argumentamos?', deco: ['λόγος', 'σωρός', '∴', '∵', '«…»', 'P₁', 'P₂', '?'] },
    secciones: [
      {
        id: 'argumentar', nav: '1. Argumentar', apr: 1, titulo: 'Argumentar: dar y pedir razones', color: '#1D4ED8',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: ¿qué es argumentar?', h: ['¿Qué es la argumentación? ¿Por qué es importante dar argumentos? (El programa propone estas preguntas para abrir la secuencia sobre los elementos de los argumentos, que verás en el tema 2.2).', 'Piensa en la última vez que alguien te convenció de algo. ¿Te dio razones o solo insistió?'] },
          { t: 'p', h: 'En la vida diaria, «discutir» o «argumentar» suele significar pelear, a veces con enojo. La lógica informal usa un sentido más estrecho: un argumento es un intento de resolver un desacuerdo, real o posible, <b>dando razones</b> a favor de un punto de vista (Groarke, SEP).' },
          { t: 'p', h: 'La entrada «Argument and Argumentation» de la SEP, de Catarina Dutilh Novaes y Marcin Lewiński, distingue dos sentidos de la palabra, como pasa con «construcción», que nombra una actividad y también su resultado:' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '∴', tit: 'Argumento', tag: 'el producto', color: '#1D4ED8', h: 'Una estructura en la que unas partes, las <b>premisas</b>, apoyan a otra, la <b>conclusión</b>. De un argumento decimos que es válido, sólido, inductivo…' },
            { ico: '⇄', tit: 'Argumentación', tag: 'la actividad', color: '#0F766E', h: 'El intercambio de razones entre personas. De una argumentación decimos que fue persuasiva, acalorada o entre muchas personas.' }
          ] },
          { t: 'cita', txt: 'La argumentación puede definirse como la actividad comunicativa de producir e intercambiar razones para apoyar afirmaciones o defender o cuestionar posiciones, sobre todo en situaciones de duda o desacuerdo.', autor: 'Catarina Dutilh Novaes y Marcin Lewiński', obra: 'Argument and Argumentation (SEP)', ref: '§1', nota: 'Traducción propia. La entrada remite a Lewiński y Mohammed (2016).' },
          { t: 'p', h: 'No toda conversación es argumentación: preguntar la hora o contar las vacaciones no lo es. La argumentación empieza cuando alguien afirma algo y otra persona le pide razones, o cuando uno mismo cree que debe justificarlo. Entonces comienza un diálogo de «dar y pedir razones», expresión de Robert Brandom (Dutilh Novaes y Lewiński, SEP).' },
          { t: 'h', h: 'Premisas, conclusión e indicadores' },
          { t: 'p', h: 'Según David Hitchcock (2007), un argumento es un «complejo de afirmación y razones» con tres partes: las <b>premisas</b>, la <b>conclusión</b> y la <b>inferencia</b>, que es el paso de las premisas a la conclusión (Groarke, SEP). Para encontrarlas ayudan los <b>indicadores</b>: palabras que anuncian una premisa o una conclusión.' },
          { t: 'tabla', cab: ['Indican una premisa', 'Indican una conclusión'], filas: [['porque', 'por lo tanto'], ['ya que', 'así que'], ['puesto que', 'en consecuencia'], ['dado que', 'por consiguiente'], ['pues', 'luego']], pie: 'Equivalentes en español de los que menciona Groarke (SEP): <i>for, given that, since</i> para las premisas y <i>so, hence, thus, therefore</i> para las conclusiones.' },
          { t: 'nota', k: 'ojo', h: 'Los indicadores ayudan, pero no son necesarios ni suficientes: muchas veces se omiten cuando el contexto deja claro que se dan razones, y «porque» también puede introducir una explicación, una causa o un orden en el tiempo (Groarke, SEP).' },
          { t: 'lab', tit: 'Laboratorio: premisa, conclusión e indicador', h: 'Toca cada parte subrayada para marcarla: un toque, premisa; dos, conclusión; tres, sin marcar. Los indicadores ya están en naranja. Después usa «Comprobar».', init: labPartes },
          { t: 'h', h: '¿Argumento o explicación?' },
          { t: 'p', h: 'Un argumento quiere mostrar <b>que</b> algo es verdadero: da razones para creerlo. Una explicación parte de algo que ya se acepta y dice <b>por qué</b> ocurre. En «Debe haber llovido, porque el suelo está mojado y nadie regó», el suelo mojado es una razón para creer que llovió. En «El suelo está mojado porque llovió toda la noche», nadie duda de que esté mojado: se da la causa.' },
          { t: 'clasifica', tit: 'Laboratorio: ¿argumento, explicación o ninguno?', h: 'Elige una opción en cada tarjeta y lee la explicación. Los ejemplos son para practicar.', cats: CATS_AE, items: [
            { txt: '«Debe haber llovido, porque el suelo está mojado y nadie regó.»', cat: 'arg', por: 'Se quiere probar que llovió; el suelo mojado es la razón.' },
            { txt: '«El suelo está mojado porque llovió toda la noche.»', cat: 'exp', por: 'Nadie discute que el suelo está mojado; «porque» da la causa.' },
            { txt: '«Las pequeñas empresas son importantes porque crean empleos significativos.»', cat: 'arg', por: 'Se quiere convencer de que son importantes (ejemplo de la SEP).' },
            { txt: '«La planta se secó porque nadie la regó en dos semanas.»', cat: 'exp', por: 'Se acepta que la planta se secó y se dice por qué.' },
            { txt: '«Cierra la puerta al salir.»', cat: 'nada', por: 'Es una petición: no da razones ni explica nada.' },
            { txt: '«Mañana va a llover.»', cat: 'nada', por: 'Solo afirma; no ofrece ninguna razón.' }
          ] },
          { t: 'nota', k: 'dato', h: 'Como casi todo lo que sabemos lo aprendemos de otros, la argumentación sirve para <b>filtrar la información</b> que recibimos en lugar de aceptarla sin crítica (Dutilh Novaes y Lewiński, SEP, a partir de Sperber y otros, 2010).' }
        ]
      },
      {
        id: 'actos', nav: '2. Actos de habla', apr: 1, titulo: 'Hacer cosas con palabras', color: '#7C3AED',
        bloques: [
          { t: 'p', h: 'John L. Austin (Lancaster, 1911 – Oxford, 1960), filósofo de Oxford, dio en 1955 las conferencias William James en Harvard. Una versión se publicó en 1962 como <i>How to Do Things with Words</i> («Cómo hacer cosas con palabras»). Su punto de partida: no todo lo que decimos sirve para describir el mundo.' },
          { t: 'p', h: 'Austin comienza con cuatro ejemplos (p. 5):' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '💍', tit: '«Yo te tomo a ti… como mi legítima…»', tag: 'en la ceremonia de boda', color: '#7C3AED', h: 'Al decirlo, en las circunstancias apropiadas, uno se casa.' },
            { ico: '🚢', tit: '«Bautizo este barco <i>Queen Elizabeth</i>»', tag: 'al romper la botella contra la popa', color: '#1D4ED8', h: 'Decirlo es ponerle nombre al barco.' },
            { ico: '📜', tit: '«Lego mi reloj a mi hermano»', tag: 'en un testamento', color: '#0F766E', h: 'La frase no informa de una herencia: la hace.' },
            { ico: '🌧', tit: '«Te apuesto seis peniques a que mañana llueve»', tag: 'una apuesta', color: '#B45309', h: 'Decirlo es apostar, siempre que la otra persona acepte.' }
          ] },
          { t: 'cita', txt: 'En estos ejemplos parece claro que expresar la oración (en las circunstancias apropiadas, por supuesto) no es describir que hago lo que se diría que hago al expresarla […] ni enunciar que lo hago. Ninguna de las expresiones citadas es verdadera o falsa: lo afirmo como algo obvio y no lo argumento.', autor: 'J. L. Austin', obra: 'How to Do Things with Words', ref: 'p. 6', nota: 'Traducción propia del pasaje que cita G. Longworth en la SEP («John Langshaw Austin», §2.3).' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '✓✗', tit: 'Constatativos', tag: 'verdaderos o falsos', color: '#0E7490', h: 'Sirven para enunciar cómo son las cosas y se evalúan como <b>verdaderos o falsos</b>: «El hielo está delgado».' },
            { ico: '⚡', tit: 'Realizativos (performativos)', tag: 'afortunados o desafortunados', color: '#7C3AED', h: 'Con ellos se hace algo al decirlos, y se evalúan como <b>afortunados o desafortunados</b>: «Te apuesto seis peniques…».' }
          ] },
          { t: 'p', h: 'Un realizativo puede fallar de dos maneras (pp. 15-16). En un <b>desacierto</b> (<i>misfire</i>) el acto no llega a realizarse: por ejemplo, si quien dice «sí, acepto» ya está casado, o si oficia la boda el sobrecargo y no el capitán del barco. En un <b>abuso</b> el acto se realiza, pero sin sinceridad, como en un matrimonio por conveniencia (Longworth, SEP).' },
          { t: 'nota', k: 'ok', h: 'Al final, Austin muestra que la distinción no es tajante: también una afirmación puede fallar, y una advertencia como «Te advierto que el toro va a embestir» puede criticarse como equivocada si el toro no va a embestir (pp. 55 y 91).' },
          { t: 'h', h: 'Tres actos en uno' },
          { t: 'p', h: 'Austin propone entonces que, al hablar, hacemos varias cosas a la vez: un acto <b>locucionario</b>, decir algo con sentido (pp. 94-98); un acto <b>ilocucionario</b>, hacerlo con cierta fuerza, como afirmar, advertir o prometer (pp. 98-101); y un acto <b>perlocucionario</b>, producir efectos «en los sentimientos, pensamientos o acciones» de quien escucha, de quien habla o de otras personas (p. 101).' },
          { t: 'fig', cfg: { id: 'hielo', titulo: '«El hielo está delgado»: tres actos en uno', desc: 'Quien habla dice algo (locución), con cierta fuerza (ilocución), y eso produce un efecto en quien escucha (perlocución).', items: ITEMS_H, svg: svgHielo, escena: escenaHielo, alSeleccionar: selHielo,
            vista: { yaw: -0.25, pitch: 0.62, dist: 8.4, distMovil: 7.0, pitchMovil: 0.85, objetivoMovil: [-1.1, 0.45, 0.9], autoGiro: 0, objetivo: [-0.35, 0.45, 0.65], aspecto: 0.56, aspectoMovil: 1.0 }, pie: 'Fuente: J. L. Austin, <i>How to Do Things with Words</i>, pp. 94-103, según G. Longworth (SEP), que da el ejemplo del hielo delgado. Cambia la situación en el laboratorio: en 2D y en 3D cambian el globo, el letrero y el efecto.' } },
          { t: 'lab', tit: 'Laboratorio: mismas palabras, distintos actos', h: 'Elige quién dice «el hielo está delgado» y a quién. Observa qué cambia: la locución, la ilocución o la perlocución.', init: labHielo },
          { t: 'h', h: 'Cinco clases de actos' },
          { t: 'p', h: 'Austin agrupó los actos ilocucionarios en cinco clases (Green, SEP): de <b>veredicto</b>, como absolver o diagnosticar; de <b>ejercicio de poder</b>, como excomulgar o renunciar; de <b>compromiso</b>, como prometer o apostar; de <b>comportamiento</b> social, como disculparse o brindar; y <b>expositivos</b>, que muestran cómo encaja lo que decimos en un razonamiento, como postular o definir. John Searle criticó esta clasificación porque sus criterios no son claros.' },
          { t: 'clasifica', tit: 'Laboratorio: ¿qué clase de acto?', h: 'Clasifica cada expresión con las cinco clases de Austin. Los ejemplos son para practicar.', cats: CATS_AU, items: [
            { txt: '«El jurado declara inocente al acusado.»', cat: 'ver', por: 'Absolver es dar un veredicto.' },
            { txt: '«La doctora diagnostica una gripe.»', cat: 'ver', por: 'Diagnosticar es otro ejemplo de veredicto que da Austin.' },
            { txt: '«Renuncio a mi cargo de jefe de grupo.»', cat: 'eje', por: 'Renunciar es ejercer un poder o un derecho.' },
            { txt: '«Te prometo devolverte el libro el lunes.»', cat: 'com', por: 'Quien promete se compromete a hacer algo.' },
            { txt: '«Te apuesto un refresco a que gana mi equipo.»', cat: 'com', por: 'Apostar también es comprometerse.' },
            { txt: '«Te pido una disculpa por llegar tarde.»', cat: 'cpt', por: 'Disculparse tiene que ver con las actitudes y el trato social.' },
            { txt: '«¡Salud por los novios!»', cat: 'cpt', por: 'Brindar es un acto de comportamiento social.' },
            { txt: '«Defino “montón” como más de cien granos juntos.»', cat: 'exp', por: 'Definir es un acto expositivo: aclara cómo usaremos una palabra en el razonamiento.' }
          ] },
          { t: 'nota', k: 'dato', h: 'Argumentar también es hacer algo con palabras. Según Hitchcock, un argumento puede verse como un acto de habla complejo: uno o más actos de proponer premisas, un acto de concluir y un indicador, dicho o implícito, como «por lo tanto» (Dutilh Novaes y Lewiński, SEP).' },
          { t: 'h', h: '¿Las palabras se ajustan al mundo o el mundo a las palabras?' },
          { t: 'p', h: 'Un ejemplo de Elizabeth Anscombe (1963): un hombre va al supermercado con la lista que le dio su esposa, y sin que él lo sepa lo sigue un detective que anota todo lo que compra. Al final, las dos listas son idénticas, pero cumplen funciones opuestas (Green, SEP).' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '🕵', tit: 'De la palabra al mundo', tag: 'la lista del detective', color: '#0E7490', h: 'Las palabras deben ajustarse a cómo es el mundo, a lo que hay en el carrito. Así funcionan <b>afirmar</b> y <b>predecir</b>.' },
            { ico: '🛒', tit: 'Del mundo a la palabra', tag: 'la lista del esposo', color: '#B45309', h: 'El mundo, lo que se mete al carrito, debe ajustarse a las palabras. Así funcionan <b>ordenar</b> y pedir.' }
          ] },
          { t: 'nota', k: 'tip', h: 'Algunos actos no tienen ninguna de las dos direcciones: al decir «gracias» no describimos el mundo ni pedimos que cambie (Green, SEP).' }
        ]
      },
      {
        id: 'claridad', nav: '3. Ambigüedad y vaguedad', apr: 1, titulo: 'Ambigüedad, vaguedad y definición', color: '#B45309',
        bloques: [
          { t: 'p', h: 'Un argumento puede fallar sin que sus premisas sean falsas: basta con que una palabra cambie de sentido a mitad del camino, o con que no sepamos bien a qué se aplica.' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '⇉', tit: 'Ambigüedad', tag: 'varios significados', color: '#1D4ED8', h: 'Una expresión tiene <b>varios significados</b>. Puede ser <b>léxica</b>, de una palabra («banco»: asiento o institución), o <b>sintáctica</b>, de la construcción («Vi a tu hermana con los binoculares»: ¿quién tenía los binoculares?) (Sennet, SEP).' },
            { ico: '≈', tit: 'Vaguedad', tag: 'límites borrosos', color: '#B45309', h: 'Una expresión <b>no tiene límites precisos</b> y admite <b>casos dudosos</b>: ni claramente sí ni claramente no. Ejemplos: «calvo», «montón», «alto», «viejo», «azul» (Raffman, SEP).' }
          ] },
          { t: 'nota', k: 'dato', h: 'Una palabra puede ser ambigua sin ser vaga, y al revés: en inglés, <i>bat</i> (murciélago o bate) es ambigua pero no vaga; <i>bald</i> («calvo») es vaga pero no ambigua (Sennet, SEP).' },
          { t: 'p', h: 'Cuando una palabra cambia de sentido dentro de un argumento, el argumento engaña aunque cada oración, por separado, parezca verdadera. Un ejemplo para practicar: «Los bancos son para sentarse; el Banco de México es un banco; luego, el Banco de México es para sentarse». La palabra «banco» no significa lo mismo en las dos premisas.' },
          { t: 'h', h: 'El montón de Eubúlides' },
          { t: 'p', h: 'El filósofo megárico Eubúlides (siglo IV a. C.) suele considerarse el primero en plantear este rompecabezas; «sorites» viene del griego <i>sōrós</i>, «montón» (Raffman, SEP). Se puede escribir así, empezando con un millón de granos de trigo:' },
          { t: 'tarjetas', cols: 1, items: [
            { ico: '∴', tit: 'La paradoja del montón', tag: 'cada paso es un modus ponens', color: '#B45309', h: '<ol class="fil-so__arg"><li>Un millón de granos son un montón.</li><li>Si un millón de granos son un montón, un millón menos uno también.</li><li>Si un millón menos uno son un montón, un millón menos dos también.</li><li>… (y así, grano por grano)</li><li class="c">Conclusión: un grano es un montón.</li></ol>' }
          ] },
          { t: 'p', h: 'Es una paradoja porque, de premisas que parecen impecables y con un razonamiento que parece impecable, se llega a algo falso. La misma forma de razonar aparece en la vida diaria; Dorothy Edgington da dos ejemplos: la «paradoja del mañana», con la tarea pendiente que da igual hacer hoy o mañana, y la de quien está a dieta, a quien un chocolate más no le cambia el peso (Raffman, SEP).' },
          { t: 'fig', cfg: { id: 'monton', titulo: 'El montón de Eubúlides', desc: 'Un montón de granos, el grano que se quita en cada paso y la serie de 100 granos a 1, con una franja ilustrativa de casos dudosos.', items: ITEMS_M, svg: svgMonton, escena: escenaMonton, alSeleccionar: selMonton,
            vista: { yaw: 0, pitch: 0.6, dist: 5.0, distMovil: 4.4, pitchMovil: 0.8, objetivoMovil: [0.15, 0.2, 0.4], autoGiro: 0, objetivo: [0.03, 0.25, 0.5], aspecto: 0.56, aspectoMovil: 1.0 }, pie: 'Fuente: D. Raffman, «Sorites Paradox», SEP. El montón tiene 100 granos para que se puedan contar; la franja de casos dudosos es ilustrativa, porque nadie sabe dónde empieza ni dónde termina. Quita granos con el laboratorio.' } },
          { t: 'lab', tit: 'Laboratorio: ¿cuándo deja de ser montón?', h: 'Quita granos de uno en uno (o de diez en diez) y responde cada vez si todavía es un montón. Después cuenta cuántas premisas necesita el argumento del sorites.', init: labMonton },
          { t: 'nota', k: 'tip', h: 'Hay varias respuestas a la paradoja (Raffman, SEP). La <b>teoría epistémica</b> (Williamson, Sorensen; ya el estoico Crisipo, siglo III a. C.) dice que los términos vagos sí tienen límites precisos, pero ocultos para nosotros: alguna premisa condicional es falsa, aunque no sepamos cuál. Otras teorías cambian la lógica y admiten <b>grados de verdad</b>. El <b>contextualismo</b> de Hans Kamp (1981) dice que cada premisa es verdadera en su propio contexto.' },
          { t: 'h', h: '¿Qué quiere decir esa palabra? Las definiciones' },
          { t: 'p', h: 'Para evitar la ambigüedad y la vaguedad, a veces hay que definir. John Locke distinguió la <b>esencia nominal</b>, la idea a la que va unido un nombre (para «oro»: un cuerpo amarillo, de cierto peso, maleable y fusible), de la <b>esencia real</b>, la constitución de las partes insensibles de la cosa (<i>Ensayo</i> III.vi.2). El lexicógrafo busca la definición nominal; el químico, la real (Gupta, SEP).' },
          { t: 'tabla', cab: ['Tipo de definición', 'Qué hace', 'Ejemplo'], filas: [
            ['De diccionario', 'Da información suficiente para entender una palabra tal como ya se usa.', 'Una entrada de diccionario.'],
            ['Estipulativa', 'Da un significado nuevo, sin comprometerse con usos anteriores.', '«Llamemos <i>raimex</i> a todo ser racional, imaginativo y con experiencias.»'],
            ['Descriptiva', 'Explica el significado y además busca ajustarse al uso existente.', 'Las definiciones filosóficas de «saber» o «libre».'],
            ['Elucidación (<i>explication</i>, Carnap)', 'Respeta los usos centrales de un término y estipula en los demás, según un propósito.', 'El par ordenado ⟨x, y⟩ definido como el conjunto {{x}, {x, y}}.'],
            ['Ostensiva', 'Depende del contexto y de la experiencia: se señala la cosa.', '«Que este perro se llame Freddie.»']
          ], pie: 'Fuente: A. Gupta, «Definitions», SEP, §1.1-1.6; los ejemplos son los de la entrada.' },
          { t: 'intenta', tit: 'Actividad: define tú', h: ['Escribe una definición estipulativa de «montón» para un experimento de tu clase. ¿Desaparece así la vaguedad de la palabra en la vida diaria?', 'Busca en una noticia una palabra vaga (por ejemplo «muchos», «joven», «pobre») y explica cómo cambiaría la noticia si se definiera con precisión.'] }
        ]
      },
      {
        id: 'poder', nav: '4. Lenguaje y poder', apr: 2, titulo: 'Lenguaje, poder y argumentación', color: '#BE185D',
        bloques: [
          { t: 'p', h: 'La teoría de los actos de habla suele imaginar a dos personas que hablan como iguales: cada una elige qué decir y la otra hace lo posible por entenderla. Mary Louise Pratt lo puso en duda en un artículo de 1986:' },
          { t: 'cita', txt: 'Una explicación de la interacción lingüística basada en la idea de intercambio pasa por alto hechos muy básicos: dicho crudamente, que algunas personas hablan más que otras, que de algunas se espera que escuchen más, y que no todas las palabras valen lo mismo.', autor: 'Mary Louise Pratt', obra: 'Ideology and Speech-Act Theory', ref: 'Poetics Today 7 (1986), p. 68', nota: 'Traducción propia del pasaje que cita M. Green en la SEP («Speech Acts», §9).' },
          { t: 'p', h: 'Algunos actos necesitan que quien escucha los <b>reconozca</b>: una apuesta que nadie acepta no llega a ser apuesta. Si muchas personas se niegan a reconocer los actos de alguien, esa persona puede quedar sin poder realizarlos. Rae Langton (1993) y Jennifer Hornsby con Langton (1998) sostienen que la pornografía puede privar a las mujeres de un acto de habla, rechazar un avance sexual: si muchos hombres piensan que «cuando dice que no, en realidad quiere decir que sí», ese «no» pierde su fuerza. A esto se le llama <b>silenciamiento ilocutivo</b>. La SEP añade que la discriminación racial, religiosa o étnica puede producir el mismo efecto, incluso cuando quienes discriminan no se dan cuenta (Green, SEP).' },
          { t: 'nota', k: 'ojo', h: 'Por eso argumentar bien no es solo una cuestión de lógica: también importa <b>quién puede hablar y quién es escuchado</b>. En el tema 2.5 volverás a esto al argumentar sobre problemáticas como la desigualdad de género.' },
          { t: 'p', h: 'Judith Butler (Cleveland, 1956) retomó la idea de lo performativo para estudiar el discurso de odio y la censura en <i>Excitable Speech</i> (1997), que el programa recomienda en su traducción, <i>Lenguaje, poder e identidad</i> (2004). Butler sostiene que la censura es difícil de evaluar: en algunos casos puede ser útil o incluso necesaria, y en otros, peor que la tolerancia (Wikipedia, «Judith Butler»).' },
          { t: 'intenta', tit: 'Actividad: argumentos en el periódico', h: ['El programa propone esta actividad en la segunda sesión de su secuencia para el tema 2.2; aquí ya puedes hacerla con lo que aprendiste sobre los indicadores.', 'Consigue noticias recientes de un periódico, impreso o digital. Localiza cinco argumentos e ilumina con colores distintos sus indicadores de premisa y de conclusión.', 'Recorta o copia los argumentos y pégalos en tu cuaderno; escribe aparte las premisas y la conclusión de cada uno.', 'Elige uno y explícalo al grupo: ¿cuál es el indicador?, ¿hay palabras ambiguas o vagas?, ¿quién habla en la noticia y quién no tiene voz?'] },
          { t: 'nota', k: 'ok', h: 'En el siguiente tema (2.2) verás con más detalle los elementos de un argumento y cómo se representa su estructura.' }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Argumento', q: 'Según Hitchcock (citado en la SEP), ¿qué partes tiene un argumento?', ops: ['Una opinión y un ejemplo', 'Premisas, conclusión e inferencia', 'Una pregunta y su respuesta', 'Palabras persuasivas y emociones'], ok: 1,
          porOps: ['Una opinión con un ejemplo no siempre da razones para una conclusión.', 'Correcto: es un «complejo de afirmación y razones»: premisas, conclusión y el paso de unas a otra.', 'Preguntar y responder no es necesariamente argumentar.', 'La persuasión puede acompañar a un argumento, pero no son sus partes.'],
          pasos: [['Recuerda:', 'las premisas dan las razones.'], ['La conclusión:', 'es lo que se quiere apoyar.'], ['La inferencia:', 'es el paso de las premisas a la conclusión.']] },
        { t: 'opcion', tema: 'Indicadores', q: '«Ya que el museo cierra los lunes, iremos el martes.» ¿Cuál es la conclusión?', ops: ['«el museo cierra los lunes»', '«iremos el martes»', '«ya que»', 'No hay conclusión'], ok: 1,
          porOps: ['Esa es la premisa: la introduce «ya que».', 'Correcto: es lo que se apoya con la razón de que el museo cierra los lunes.', '«Ya que» es el indicador de premisa.', 'Sí la hay: se da una razón para decidir algo.'],
          pasos: [['Busca el indicador:', '«ya que» anuncia una premisa.'], ['La premisa es:', '«el museo cierra los lunes».'], ['Lo demás es la conclusión:', '«iremos el martes».']] },
        { t: 'vf', tema: 'Austin', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'Para Austin, decir «Te apuesto seis peniques a que mañana llueve» no es describir una apuesta, sino hacerla.', v: true, por: 'Es uno de sus cuatro ejemplos iniciales (pp. 5-6).' },
          { txt: 'Un desacierto (<i>misfire</i>) es un acto que se realiza, pero sin sinceridad.', v: false, por: 'Eso es un abuso. En un desacierto el acto ni siquiera llega a realizarse.' },
          { txt: 'El acto perlocucionario es el efecto de lo dicho en los sentimientos, pensamientos o acciones de quien escucha.', v: true, por: 'Austin, p. 101.' },
          { txt: 'Prometer y apostar son actos de compromiso.', v: true, por: 'Son los ejemplos de esa clase (Green, SEP).' },
          { txt: 'Al final de sus conferencias, Austin defiende una separación tajante entre realizativos y constatativos.', v: false, por: 'Al contrario: muestra que no hay una distinción tan simple (p. 91).' }
        ], pasos: [['Realizativos:', 'al decirlos se hace algo: casarse, bautizar, legar, apostar.'], ['Infortunios:', 'desacierto (no se realiza) y abuso (se realiza sin sinceridad).'], ['Tres actos:', 'locución, ilocución y perlocución.']] },
        { t: 'relaciona', tema: 'Definiciones', q: 'Relaciona cada ejemplo con su tipo de definición (Gupta, SEP).', pares: [
          ['«Llamemos <i>raimex</i> a todo ser racional, imaginativo y con experiencias.»', 'Estipulativa'],
          ['«Que este perro se llame Freddie.»', 'Ostensiva'],
          ['El par ordenado ⟨x, y⟩ como el conjunto {{x}, {x, y}}.', 'Elucidación'],
          ['Una definición de «saber» que quiere ajustarse al uso de la palabra.', 'Descriptiva'],
          ['La constitución de las partes insensibles del oro (Locke).', 'Real']
        ], pasos: [['Estipulativa:', 'da un significado nuevo.'], ['Ostensiva:', 'se señala la cosa.'], ['Elucidación:', 'conserva los usos centrales y estipula los demás (Carnap).'], ['Descriptiva:', 'busca ajustarse al uso.'], ['Real:', 'dice lo que la cosa es, su esencia real.']] },
        { t: 'completa', tema: 'Conceptos', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: '«Sorites» viene del griego <i>sōrós</i>, que significa ______.', r: ['monton', 'montón'] },
          { l: 'Austin llama acto ______ a lo que se hace al decir algo: afirmar, advertir, prometer.', r: ['ilocucionario', 'ilocutivo'] },
          { l: 'Un término es ______ si admite casos dudosos, como «calvo» o «alto».', r: ['vago'] }
        ], pasos: [['Sorites:', 'la paradoja del montón (Eubúlides).'], ['Austin:', 'locucionario (decir), ilocucionario (lo que se hace al decir), perlocucionario (lo que se consigue por decir).'], ['Vaguedad:', 'límites borrosos y casos dudosos.']] },
        { t: 'clasifica', tema: 'Ambigüedad y vaguedad', q: '¿Cuál es el problema de cada expresión: ambigüedad o vaguedad? (Ejemplos para practicar.)', cats: CATS_AV, items: [
          { txt: '«Me senté en el banco.» (¿asiento o institución?)', cat: 'amb' },
          { txt: '«Juan es alto.»', cat: 'vag' },
          { txt: '«Vi a tu hermana con los binoculares.»', cat: 'amb' },
          { txt: '«Llegaré temprano.»', cat: 'vag' },
          { txt: '«Compré una vela.» (¿de barco o de cera?)', cat: 'amb' },
          { txt: '«Ese montón de arena.»', cat: 'vag' }
        ], pasos: [['Ambigüedad:', 'hay dos o más significados distintos; el contexto elige uno.'], ['Vaguedad:', 'hay un solo significado, pero sin límites precisos: ¿desde qué estatura se es alto?']] },
        { t: 'ordena', tema: 'Sorites', q: 'Ordena los pasos del argumento del montón, del primero (1) al último (6).', mostrar: ['Luego, 999,999 granos son un montón.', 'Si 999,999 granos son un montón, 999,998 también.', 'Un millón de granos son un montón.', 'Luego, un grano es un montón.', 'Si un millón de granos son un montón, 999,999 también.', '… (se repite el paso, grano por grano)'], orden: [3, 4, 1, 6, 2, 5],
          pasos: [['Premisa 1:', 'un millón de granos son un montón.'], ['Condicional:', 'si un millón lo son, 999,999 también.'], ['Modus ponens:', 'luego, 999,999 lo son.'], ['Se repite:', 'con 999,998, 999,997…'], ['Conclusión:', 'un grano es un montón.']] },
        { t: 'abierta', tema: 'Análisis de un argumento', q: 'Busca en una noticia reciente un argumento sobre un problema actual. Cópialo, subraya los indicadores, escribe aparte las premisas y la conclusión, y señala si alguna palabra ambigua o vaga afecta al argumento.', criterios: ['Copié el argumento y dije de dónde lo tomé.', 'Subrayé los indicadores, o dije que no los hay.', 'Escribí por separado las premisas y la conclusión.', 'Señalé una palabra ambigua o vaga y expliqué cómo afecta.', 'Dije si el argumento me convence y por qué.'],
          por: 'Respuesta modelo (con el ejemplo de la SEP): «Las pequeñas empresas son importantes porque dan oportunidades a los emprendedores y crean empleos significativos». Indicador: «porque». Premisa: las pequeñas empresas dan oportunidades y crean empleos significativos. Conclusión: las pequeñas empresas son importantes. Palabra vaga: «significativos» (¿qué empleo cuenta como significativo?); también «pequeñas». Para evaluarlo habría que precisar esos términos y buscar datos.' }
      ]
    },
    glosario: [
      ['Argumento', 'Estructura en la que unas partes, las premisas, apoyan a otra, la conclusión.', 'Dutilh Novaes y Lewiński, SEP'],
      ['Argumentación', 'Actividad comunicativa de producir e intercambiar razones, sobre todo en situaciones de duda o desacuerdo.', 'Dutilh Novaes y Lewiński, SEP'],
      ['Premisa', 'Enunciado que se ofrece como razón para aceptar la conclusión.', 'Groarke, SEP'],
      ['Conclusión', 'Enunciado que las premisas buscan apoyar.', 'Groarke, SEP'],
      ['Inferencia', 'Paso de las premisas a la conclusión.', 'Hitchcock, según Groarke, SEP'],
      ['Indicador', 'Palabra que anuncia una premisa («porque») o una conclusión («por lo tanto»); ayuda, pero no es necesaria ni suficiente.', 'Groarke, SEP'],
      ['Acto de habla', 'Acto que se puede realizar al dar a entender que uno lo realiza: prometer, afirmar, preguntar, renunciar.', 'Green, SEP'],
      ['Realizativo (performativo)', 'Expresión con la que se hace algo al decirla: casarse, bautizar, legar, apostar.', 'Austin, pp. 5-6'],
      ['Constatativo', 'Expresión que sirve para enunciar hechos y se evalúa como verdadera o falsa.', 'Longworth, SEP'],
      ['Infortunio', 'Falla de un realizativo: desacierto, si el acto no se realiza, o abuso, si se realiza sin sinceridad.', 'Austin, pp. 15-16'],
      ['Acto locucionario', 'Decir algo con sentido: sonidos, palabras y contenido.', 'Austin, pp. 94-98'],
      ['Acto ilocucionario', 'Lo que se hace al decir algo, su fuerza: afirmar, advertir, prometer.', 'Austin, pp. 98-101'],
      ['Acto perlocucionario', 'Lo que se consigue por decir algo: sus efectos en sentimientos, pensamientos o acciones.', 'Austin, p. 101'],
      ['Dirección de ajuste', 'Si las palabras deben ajustarse al mundo (afirmar) o el mundo a las palabras (ordenar).', 'Green, SEP; Anscombe'],
      ['Silenciamiento ilocutivo', 'Cuando alguien no puede realizar un acto de habla porque los demás no lo reconocen.', 'Green, SEP; Langton'],
      ['Ambigüedad', 'Una expresión tiene varios significados; puede ser léxica o sintáctica.', 'Sennet, SEP'],
      ['Vaguedad', 'Falta de límites precisos de aplicación; produce casos dudosos.', 'Sennet y Raffman, SEP'],
      ['Sorites', 'Paradoja del montón: de premisas aceptables y pasos válidos se llega a que un grano es un montón.', 'Raffman, SEP'],
      ['Definición estipulativa', 'La que da un significado nuevo a un término, sin comprometerse con usos anteriores.', 'Gupta, SEP'],
      ['Definición ostensiva', 'La que se da señalando, en un contexto: «que este perro se llame Freddie».', 'Gupta, SEP']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (2024). <a href="https://www.cch.unam.mx/sites/default/files/programas2024/Filosofia_I_y_II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio 2024. Área Histórico-Social. Filosofía I-II</i></a>, primera edición, julio de 2024 (temática «Lenguaje y argumentación» y la secuencia didáctica de la unidad, que el programa propone para «Elementos y estructura de los argumentos»: preguntas detonadoras y cinco argumentos en noticias de periódico).',
      'Bibliografía de la unidad 2 del programa: para el alumnado, Copi, I. M. y Cohen, C. (2013). <i>Introducción a la lógica</i>. Limusa, y Weston, A. (1994). <i>Las claves de la argumentación</i>. Ariel; para el profesorado (complementaria), Butler, J. (2004). <i>Lenguaje, poder e identidad</i>. Síntesis.',
      'Edición anterior del programa, también en el portal del CCH: <a href="https://www.cch.unam.mx/sites/default/files/Filosof%C3%ADa%20I-II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio. Área Histórico-Social. Filosofía I–II</i></a> (en su portada: «Primera edición: 2018»): bibliografía del tema 1 de la unidad 2: Butler, J. (2004). <i>Lenguaje, poder e identidad</i>. Madrid: Síntesis; «Copi y Lohan» (así aparece); Hernández, D. y Rodríguez, G. (2009). <i>Lógica para qué, debate y decide racionalmente</i> (así lo escribe). México: Pearson Educación; Deleuze, G. <i>La lógica del sentido</i>. Paidós.',
      'Dutilh Novaes, C. y Lewiński, M. (2021; rev. 2026). <a href="https://plato.stanford.edu/entries/argument/" target="_blank" rel="noopener">«Argument and Argumentation»</a>. <i>Stanford Encyclopedia of Philosophy</i>.',
      'Groarke, L. (rev. 2026). <a href="https://plato.stanford.edu/entries/logic-informal/" target="_blank" rel="noopener">«Informal Logic»</a>. <i>Stanford Encyclopedia of Philosophy</i>.',
      'Green, M. (rev. 2020). <a href="https://plato.stanford.edu/entries/speech-acts/" target="_blank" rel="noopener">«Speech Acts»</a>. <i>Stanford Encyclopedia of Philosophy</i>.',
      'Longworth, G. (rev. 2025). <a href="https://plato.stanford.edu/entries/austin-jl/" target="_blank" rel="noopener">«John Langshaw Austin»</a>. <i>Stanford Encyclopedia of Philosophy</i>. Cita las páginas de J. L. Austin, <i>How to Do Things with Words</i>, 2.ª ed. (M. Sbisà y J. O. Urmson, eds.). Oxford University Press, 1975.',
      'Sennet, A. (rev. 2021). <a href="https://plato.stanford.edu/entries/ambiguity/" target="_blank" rel="noopener">«Ambiguity»</a>. <i>Stanford Encyclopedia of Philosophy</i>.',
      'Raffman, D. (rev. 2025). <a href="https://plato.stanford.edu/entries/sorites-paradox/" target="_blank" rel="noopener">«Sorites Paradox»</a>. <i>Stanford Encyclopedia of Philosophy</i>.',
      'Gupta, A. (rev. 2023). <a href="https://plato.stanford.edu/entries/definitions/" target="_blank" rel="noopener">«Definitions»</a>. <i>Stanford Encyclopedia of Philosophy</i>.',
      'Citados por Green (SEP): Pratt, M. L. (1986). «Ideology and Speech-Act Theory». <i>Poetics Today</i>, 7, 59-72; Langton, R. (1993). «Speech Acts and Unspeakable Acts». <i>Philosophy and Public Affairs</i>, 22, 293-330; Hornsby, J. y Langton, R. (1998). «Free Speech and Illocution». <i>Legal Theory</i>, 4, 21-37; Anscombe, G. E. M. (1963). <i>Intention</i>, 2.ª ed. Cornell University Press.',
      'Wikipedia en inglés: <a href="https://en.wikipedia.org/wiki/Judith_Butler" target="_blank" rel="noopener">«Judith Butler»</a> (fecha y lugar de nacimiento; <i>Excitable Speech</i>, 1997).'
    ]
  });
})();
