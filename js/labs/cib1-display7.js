/* LABORATORIO · Cibernética y Computación I · 2.14 Circuitos complejos a partir de circuitos simples (G75).
   Simulador 2D en protoboard: interruptores DIP (D C B A) → decodificador CD4511B → 7 resistencias → display SC56-11EWA.
   Estilo de referencia (circuitsimlab.com/es, solo ideas de interacción): rejilla, cables y nodos coloreados por nivel,
   brillo de los LED, lecturas en vivo y sondas al tocar una pata.
   Datos (sin inventar):
   · Texas Instruments, CD4511B, SCHS072B (rev. 2003): patas, tabla de verdad (6 y 9 sin colita, 10–15 en blanco),
     LT̅ = 0 enciende todo, BL̅ = 0 apaga, LE = 1 retiene; VOH a VDD = 5 V y 25 °C (típico y mínimo); salida hasta 25 mA;
     Fig. 15: R = (VOH − VF) / ISEG, una resistencia por segmento.
   · Kingbright SC56-11EWA (cátodo común): a=7 b=6 c=4 d=2 e=1 f=9 g=10 DP=5, cátodo común 3 y 8;
     VF típ. 1.9 V y máx. 2.3 V a 10 mA; corriente directa máx. 30 mA por segmento.
   La corriente se aproxima resolviendo I = (VOH(I) − VF) / R con la tabla VOH–I interpolada (bisección). */
(function () {
  'use strict';
  var raiz = document.getElementById('d7');
  if (!raiz) return;

  /* ---------- modelo (verificable desde las pruebas: window.__d7) ---------- */
  var SEGS = 'abcdefg';
  var TABLA = ['1111110', '0110000', '1101101', '1111001', '0110011', '1011011', '0011111', '1110000', '1111111', '1110011'];
  var VOH_TIP = [[0, 4.55], [5, 4.25], [10, 4.10], [15, 3.95], [20, 3.75], [25, 3.55]];
  var VOH_MIN = [[0, 4.10], [10, 3.90], [20, 3.40], [25, 3.10]];
  var VF_TIP = 1.9, VF_MAX = 2.3, IMAX_CI = 25, IMAX_LED = 30;

  function interp(t, i) {
    for (var k = 1; k < t.length; k++) if (i <= t[k][0]) {
      var x0 = t[k - 1][0], y0 = t[k - 1][1], x1 = t[k][0], y1 = t[k][1];
      return y0 + (y1 - y0) * (i - x0) / (x1 - x0);
    }
    return t[t.length - 1][1];
  }
  /* corriente en mA, o null si rebasa los 25 mA de la tabla */
  function corriente(R, curva, vf) {
    if (!(R > 0)) return null;
    var f = function (I) { return interp(curva, I) - vf - I * R / 1000; };
    if (f(25) > 0) return null;
    var lo = 0, hi = 25;
    for (var k = 0; k < 80; k++) { var m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  function bcdDe(s) { return 8 * s.D + 4 * s.C + 2 * s.B + s.A; }
  /* salida a..g del CD4511B según su tabla de verdad */
  function decodifica(s) {
    if (!s.LT) return '1111111';
    if (!s.BL) return '0000000';
    var cod = s.LE ? s.mem : bcdDe(s);
    return cod <= 9 ? TABLA[cod] : '0000000';
  }

  var E = { on: true, D: 0, C: 1, B: 0, A: 1, LT: 1, BL: 1, LE: 0, mem: 5, R: 330, paso: 6, etiquetas: true };
  var PASOS = 6;

  /* ---------- geometría de la protoboard ---------- */
  var P = 18;
  function X(c) { return 70 + P * c; }
  var FILA = { a: 100, b: 118, c: 136, d: 154, e: 172, f: 226, g: 244, h: 262, i: 280, j: 298 };
  var RIEL = { tm: 40, tp: 58, bm: 340, bp: 358 };      /* superior: − afuera, + adentro · inferior: − adentro, + afuera */
  var HUECOS_RIEL = [8, 14, 20, 26, 32];                /* separación cada 5 huecos */
  var NC = 33;

  /* CD4511B en columnas 9–16 (muesca a la izquierda): abajo patas 1–8, arriba 16–9 */
  var CI_ABAJO = [['1', 'B'], ['2', 'C'], ['3', 'LT̅'], ['4', 'BL̅'], ['5', 'LE'], ['6', 'D'], ['7', 'A'], ['8', 'VSS']];
  var CI_ARRIBA = [['16', 'VDD'], ['15', 'f'], ['14', 'g'], ['13', 'a'], ['12', 'b'], ['11', 'c'], ['10', 'd'], ['9', 'e']];
  var C_CI = 9;
  /* resistencias de 330 Ω que cruzan el canal (fila e → fila f), una por segmento */
  var C_RES = { f: 19, g: 20, a: 21, b: 22, c: 23, d: 24, e: 25 };
  var C_SAL = { f: 10, g: 11, a: 12, b: 13, c: 14, d: 15, e: 16 };   /* columna de cada salida del CI (fila superior) */
  var FILA_SAL = { f: 'a', g: 'b', a: 'c', b: 'd', c: 'a', d: 'b', e: 'c' };
  /* display SC56-11EWA en columnas 28–32: arriba (fila c) patas 10 9 8 7 6, abajo (fila g) patas 1 2 3 4 5 */
  var D_ARRIBA = [['10', 'g'], ['9', 'f'], ['8', 'CC'], ['7', 'a'], ['6', 'b']];
  var D_ABAJO = [['1', 'e'], ['2', 'd'], ['3', 'CC'], ['4', 'c'], ['5', 'DP']];
  var C_DSP = 28;
  var A_DSP = { g: [28, 'b'], f: [29, 'a'], a: [31, 'a'], b: [32, 'b'], e: [28, 'i'], d: [29, 'h'], c: [31, 'h'] };
  var B_RES = { f: 'h', g: 'h', a: 'h', b: 'h', c: 'i', d: 'i', e: 'i' };
  /* interruptores DIP en columnas 2–5: D C B A */
  var C_SW = { D: 2, C: 3, B: 4, A: 5 };
  var IN_DEST = { D: [14, 'h', 'i'], C: [10, 'i', 'i'], B: [9, 'g', 'g'], A: [15, 'g', 'g'] };   /* [col CI, fila CI, fila interruptor] */
  var COLOR_IN = { D: '#f59f00', C: '#2f9e44', B: '#1c7ed6', A: '#ae3ec9' };
  /* un color por segmento: el mismo en CI → resistencia y en resistencia → display, para seguir cada ruta */
  var COLOR_SEG = { a: '#ffa94d', b: '#ffe066', c: '#c0eb75', d: '#66d9e8', e: '#91a7ff', f: '#e599f7', g: '#faa2c1' };

  var NS = 'http://www.w3.org/2000/svg';
  function h(t, a, hijos) {
    var e = document.createElementNS(NS, t);
    for (var k in a) if (a[k] != null) e.setAttribute(k, a[k]);
    (hijos || []).forEach(function (x) { if (x) e.appendChild(typeof x === 'string' ? document.createTextNode(x) : x); });
    return e;
  }
  function txt(x, y, s, a) { a = a || {}; a.x = x; a.y = y; return h('text', a, [s]); }

  /* ---------- dibujo de un dígito de 7 segmentos ---------- */
  function digito(cx, cy, alto, clase) {
    var w = alto * 0.5, t = alto * 0.11, hy = alto / 2, g = t * 0.35;
    function hor(y) {
      return [[cx - w / 2 + g + t / 2, y], [cx - w / 2 + g + t, y - t / 2], [cx + w / 2 - g - t, y - t / 2], [cx + w / 2 - g - t / 2, y], [cx + w / 2 - g - t, y + t / 2], [cx - w / 2 + g + t, y + t / 2]];
    }
    function ver(x, y0, y1) {
      return [[x, y0 + g + t / 2], [x + t / 2, y0 + g + t], [x + t / 2, y1 - g - t], [x, y1 - g - t / 2], [x - t / 2, y1 - g - t], [x - t / 2, y0 + g + t]];
    }
    var top = cy - hy, mid = cy, bot = cy + hy, l = cx - w / 2, r = cx + w / 2;
    var formas = { a: hor(top), g: hor(mid), d: hor(bot), f: ver(l, top, mid), b: ver(r, top, mid), e: ver(l, mid, bot), c: ver(r, mid, bot) };
    var gr = h('g', { 'class': clase, transform: 'skewX(-8)', 'transform-origin': cx + ' ' + cy });
    SEGS.split('').forEach(function (s) {
      gr.appendChild(h('polygon', { points: formas[s].map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '), 'class': 'd7-seg', 'data-s': s }));
    });
    gr.appendChild(h('circle', { cx: r + t * 1.6, cy: bot, r: t * 0.62, 'class': 'd7-seg d7-dp' }));
    return gr;
  }

  /* ---------- cable de puente: curva levantada con sombra ---------- */
  function puente(x1, y1, x2, y2, alto) {
    var mx = (x1 + x2) / 2, my = Math.min(y1, y2) - alto;
    if (alto < 0) my = Math.max(y1, y2) - alto;
    return 'M' + x1 + ',' + y1 + ' C' + x1 + ',' + my + ' ' + x2 + ',' + my + ' ' + x2 + ',' + y2;
  }
  function puenteY(x1, y1, x2, y2, my) { return 'M' + x1 + ',' + y1 + ' C' + x1 + ',' + my + ' ' + x2 + ',' + my + ' ' + x2 + ',' + y2; }
  function cable(d, color, net, grupo, extra) {
    var g = h('g', { 'class': 'd7-cable' + (extra ? ' ' + extra : ''), 'data-net': net });
    g.appendChild(h('path', { d: d, 'class': 'd7-cs' }));
    g.appendChild(h('path', { d: d, 'class': 'd7-ca', stroke: color }));
    g.appendChild(h('path', { d: d, 'class': 'd7-flujo' }));
    grupo.appendChild(g);
    return g;
  }
  function punta(x, y, g) { g.appendChild(h('rect', { x: x - 3, y: y - 3, width: 6, height: 6, rx: 1, 'class': 'd7-punta' })); }
  function resistencia(x1, y1, x2, y2, bandas, g, net, tip) {
    var vert = x1 === x2, L = vert ? y2 - y1 : x2 - x1, cuerpo = Math.min(28, L - 10);
    var gr = h('g', { 'class': 'd7-res', 'data-net': net, tabindex: '0', role: 'img', 'aria-label': tip });
    gr.appendChild(h('title', {}, [tip]));
    gr.appendChild(h('line', { x1: x1, y1: y1, x2: x2, y2: y2, 'class': 'd7-pata' }));
    var cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
    var w = vert ? 8 : cuerpo, hh = vert ? cuerpo : 8;
    gr.appendChild(h('rect', { x: cx - w / 2, y: cy - hh / 2, width: w, height: hh, rx: 3.5, 'class': 'd7-rcu' }));
    bandas.forEach(function (c, k) {
      var o = -cuerpo / 2 + 5 + k * (cuerpo - 9) / (bandas.length - 1);
      if (k === bandas.length - 1) o += 1.5;
      gr.appendChild(vert ? h('rect', { x: cx - 4, y: cy + o - 1.3, width: 8, height: 2.6, fill: c })
        : h('rect', { x: cx + o - 1.3, y: cy - 4, width: 2.6, height: 8, fill: c }));
    });
    punta(x1, y1, gr); punta(x2, y2, gr);
    g.appendChild(gr);
    return gr;
  }
  var B10K = ['#8b4513', '#111', '#f76707', '#c9a227'];      /* café-negro-naranja-dorado = 10 kΩ ±5 % */
  var BANDAS_R = {
    1000: ['#8b4513', '#111', '#e03131', '#c9a227'], 470: ['#fcc419', '#7048e8', '#8b4513', '#c9a227'],
    330: ['#f76707', '#f76707', '#8b4513', '#c9a227'], 220: ['#e03131', '#e03131', '#8b4513', '#c9a227'],
    150: ['#8b4513', '#2f9e44', '#8b4513', '#c9a227'], 100: ['#8b4513', '#111', '#8b4513', '#c9a227']
  };

  /* ---------- construcción de la interfaz ---------- */
  raiz.innerHTML =
    '<div class="d7-barra" role="toolbar" aria-label="Controles del simulador">' +
      '<button type="button" class="d7-btn d7-btn--on" id="d7-on" aria-pressed="true"><i class="bi bi-power" aria-hidden="true"></i> <span>Fuente encendida</span></button>' +
      '<button type="button" class="d7-btn" id="d7-cuenta" aria-pressed="false"><i class="bi bi-play-fill" aria-hidden="true"></i> <span>Contar 0 → 9</span></button>' +
      '<label class="d7-sel"><span>Resistencia por segmento</span><select id="d7-r">' +
        [1000, 470, 330, 220, 150, 100, 0].map(function (r) { return '<option value="' + r + '"' + (r === 330 ? ' selected' : '') + '>' + (r ? (r >= 1000 ? r / 1000 + ' kΩ' : r + ' Ω') : 'sin resistencia (0 Ω)') + '</option>'; }).join('') +
      '</select></label>' +
      '<button type="button" class="d7-btn" id="d7-etq" aria-pressed="true"><i class="bi bi-tags" aria-hidden="true"></i> <span>Nombres de patas</span></button>' +
    '</div>' +
    '<div class="d7-pasos" id="d7-pasos" aria-live="polite"></div>' +
    '<div class="d7-mesa">' +
      '<p class="d7-desliza"><i class="bi bi-arrow-left-right" aria-hidden="true"></i> Desliza la protoboard hacia los lados para ver todo el circuito.</p>' +
      '<div class="d7-lienzo" id="d7-lienzo" tabindex="0" aria-label="Protoboard; desliza para ver todo el circuito"></div>' +
      '<label class="d7-sel d7-sel--osc"><span><i class="bi bi-crosshair" aria-hidden="true"></i> Medir con la sonda</span><select id="d7-sonda-sel"><option value="">elige una pata o resistencia…</option></select></label>' +
      '<p class="d7-sonda" id="d7-sonda" aria-live="polite"><i class="bi bi-crosshair" aria-hidden="true"></i> Sonda: toca una pata del CI o del display, o una resistencia, para medirla.</p>' +
    '</div>' +
    '<div class="d7-panel">' +
      '<section class="d7-caja d7-ctl" aria-label="Entradas">' +
        '<h4>Entradas del CD4511B</h4>' +
        '<div class="d7-sws">' + ['D', 'C', 'B', 'A'].map(function (k) {
          return '<button type="button" class="d7-sw" data-k="' + k + '" aria-pressed="false" style="--k:' + COLOR_IN[k] + '"><b>' + k + '</b><span class="d7-sw__v">0</span><small>' + ({ D: 'peso 8', C: 'peso 4', B: 'peso 2', A: 'peso 1' })[k] + '</small></button>';
        }).join('') + '</div>' +
        '<div class="d7-sws d7-sws--ctl">' +
          '<button type="button" class="d7-sw d7-sw--c" data-k="LT" aria-pressed="true"><b>LT̅</b><span class="d7-sw__v">1</span><small>prueba (activa en 0)</small></button>' +
          '<button type="button" class="d7-sw d7-sw--c" data-k="BL" aria-pressed="true"><b>BL̅</b><span class="d7-sw__v">1</span><small>apagado (activo en 0)</small></button>' +
          '<button type="button" class="d7-sw d7-sw--c" data-k="LE" aria-pressed="false"><b>LE</b><span class="d7-sw__v">0</span><small>memoria (activa en 1)</small></button>' +
        '</div>' +
      '</section>' +
      '<section class="d7-caja d7-lec" aria-label="Lecturas">' +
        '<h4>Lecturas en vivo</h4>' +
        '<div class="d7-lec__g"><div class="d7-grande" id="d7-grande"></div>' +
        '<dl class="d7-dl">' +
          '<dt>Entrada D C B A</dt><dd><span id="d7-bcd" class="d7-mono"></span> = <b id="d7-dec" class="d7-r"></b></dd>' +
          '<dt>Modo</dt><dd id="d7-modo"></dd>' +
          '<dt>Segmentos a b c d e f g</dt><dd><span id="d7-segs" class="d7-chips"></span></dd>' +
          '<dt>Corriente por segmento encendido</dt><dd id="d7-iseg"></dd>' +
          '<dt>Corriente total del display</dt><dd id="d7-itot"></dd>' +
        '</dl></div>' +
        '<p class="d7-aviso" id="d7-aviso" role="status"></p>' +
      '</section>' +
    '</div>' +
    '<details class="d7-tv"><summary>Tabla de verdad del CD4511B (la fila activa se resalta)</summary><div class="d7-tvw"><table class="d7-tabla" id="d7-tabla"></table></div></details>';

  /* ----- SVG de la protoboard ----- */
  var svg = h('svg', { viewBox: '0 0 700 400', 'class': 'd7-svg', role: 'img', 'data-c3d': 'no', 'aria-labelledby': 'd7-svgt' });
  svg.appendChild(h('title', { id: 'd7-svgt' }, ['Protoboard con interruptores D C B A, decodificador CD4511B, siete resistencias y display de 7 segmentos de cátodo común']));
  var defs = h('defs', {});
  defs.innerHTML =
    '<pattern id="d7-hoyo" width="18" height="18" patternUnits="userSpaceOnUse" x="' + (X(1) - 9) + '" y="91"><rect x="5.5" y="5.5" width="7" height="7" rx="1.4" fill="#3b3f46"/><rect x="5.5" y="5.5" width="7" height="2" rx="1" fill="#1d2024"/></pattern>' +
    '<pattern id="d7-hoyo2" width="18" height="18" patternUnits="userSpaceOnUse" x="' + (X(1) - 9) + '" y="217"><rect x="5.5" y="5.5" width="7" height="7" rx="1.4" fill="#3b3f46"/><rect x="5.5" y="5.5" width="7" height="2" rx="1" fill="#1d2024"/></pattern>' +
    '<linearGradient id="d7-tabla-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfaf6"/><stop offset="1" stop-color="#ebe8df"/></linearGradient>' +
    '<linearGradient id="d7-ci-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3d42"/><stop offset=".5" stop-color="#202226"/><stop offset="1" stop-color="#141518"/></linearGradient>' +
    '<linearGradient id="d7-dsp-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2d31"/><stop offset="1" stop-color="#121316"/></linearGradient>' +
    '<filter id="d7-brillo" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
    '<filter id="d7-sombra" x="-10%" y="-10%" width="130%" height="140%"><feDropShadow dx="1.5" dy="2.5" stdDeviation="1.6" flood-color="#000" flood-opacity=".35"/></filter>';
  svg.appendChild(defs);

  var gTabla = h('g', { 'class': 'd7-tablero' });
  gTabla.appendChild(h('rect', { x: 50, y: 20, width: 636, height: 360, rx: 10, fill: 'url(#d7-tabla-g)', stroke: '#c9c4b5', filter: 'url(#d7-sombra)' }));
  gTabla.appendChild(h('rect', { x: 50, y: 186, width: 636, height: 26, fill: '#dcd7ca' }));    /* canal central */
  gTabla.appendChild(h('rect', { x: 50, y: 197, width: 636, height: 4, fill: '#c9c4b5' }));
  /* rieles */
  [['tm', '#1c64d1'], ['tp', '#d62828'], ['bm', '#1c64d1'], ['bp', '#d62828']].forEach(function (r) {
    var y = RIEL[r[0]], arriba = r[0][0] === 't', ext = (r[0] === 'tm' || r[0] === 'bp');
    var ly = ext ? (arriba ? y - 12 : y + 12) : (arriba ? y + 12 : y - 12);
    gTabla.appendChild(h('line', { x1: 62, y1: ly, x2: 674, y2: ly, stroke: r[1], 'stroke-width': 2 }));
    for (var c = 0; c <= NC; c++) if (HUECOS_RIEL.indexOf(c) < 0)
      gTabla.appendChild(h('rect', { x: X(c) - 3.5, y: y - 3.5, width: 7, height: 7, rx: 1.4, fill: '#3b3f46' }));
    gTabla.appendChild(txt(60, y + 4.5, r[1] === '#d62828' ? '+' : '−', { 'class': 'd7-signo', fill: r[1] }));
  });
  gTabla.appendChild(h('rect', { x: X(1) - 9, y: 91, width: NC * P, height: 90, fill: 'url(#d7-hoyo)' }));
  gTabla.appendChild(h('rect', { x: X(1) - 9, y: 217, width: NC * P, height: 90, fill: 'url(#d7-hoyo2)' }));
  'abcde'.split('').forEach(function (f) { gTabla.appendChild(txt(X(0) + 1, FILA[f] + 4, f, { 'class': 'd7-fila' })); });
  'fghij'.split('').forEach(function (f) { gTabla.appendChild(txt(X(0) + 1, FILA[f] + 4, f, { 'class': 'd7-fila' })); });
  [1, 5, 10, 15, 20, 25, 30].forEach(function (c) { gTabla.appendChild(txt(X(c), 84, String(c), { 'class': 'd7-col' })); });
  svg.appendChild(gTabla);

  /* grupos por paso de armado */
  var G = {};
  ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'].forEach(function (k) { G[k] = h('g', { 'class': 'd7-g d7-' + k }); });

  /* paso 1: fuente y rieles */
  var fuente = h('g', { 'class': 'd7-fuente', id: 'd7-fuente', tabindex: '0', role: 'button', 'aria-label': 'Interruptor de la fuente de 5 V' });
  fuente.appendChild(h('rect', { x: 6, y: 150, width: 40, height: 100, rx: 6, 'class': 'd7-fte' }));
  fuente.appendChild(txt(26, 170, '5 V', { 'class': 'd7-fte-t' }));
  fuente.appendChild(h('circle', { cx: 26, cy: 186, r: 5, 'class': 'd7-led-fte' }));
  fuente.appendChild(h('rect', { x: 16, y: 202, width: 20, height: 34, rx: 4, 'class': 'd7-fte-sw' }));
  fuente.appendChild(h('rect', { x: 19, y: 205, width: 14, height: 14, rx: 3, 'class': 'd7-fte-pal' }));
  G.p1.appendChild(fuente);
  cable('M30,150 V40 H' + X(0), '#222', 'gnd', G.p1, 'd7-recto');
  cable('M46,170 H60 V58 H' + X(0), '#d62828', 'vdd', G.p1, 'd7-recto');
  cable('M46,230 H60 V340 H' + X(0), '#222', 'gnd', G.p1, 'd7-recto');
  cable('M30,250 V358 H' + X(0), '#d62828', 'vdd', G.p1, 'd7-recto');
  [[X(0), 40], [X(0), 58], [X(0), 340], [X(0), 358]].forEach(function (p) { punta(p[0], p[1], G.p1); });

  /* paso 2: CD4511B y su alimentación */
  var ci = h('g', { 'class': 'd7-ci' });
  var x0 = X(C_CI) - 11, x1 = X(C_CI + 7) + 11;
  for (var k = 0; k < 8; k++) {
    ci.appendChild(h('rect', { x: X(C_CI + k) - 2.5, y: FILA.e - 2, width: 5, height: 9, rx: 1, 'class': 'd7-pin-m' }));
    ci.appendChild(h('rect', { x: X(C_CI + k) - 2.5, y: FILA.f - 7, width: 5, height: 9, rx: 1, 'class': 'd7-pin-m' }));
  }
  ci.appendChild(h('rect', { x: x0, y: 178, width: x1 - x0, height: 42, rx: 3, fill: 'url(#d7-ci-g)', filter: 'url(#d7-sombra)' }));
  ci.appendChild(h('path', { d: 'M' + x0 + ',192 a7,7 0 0 1 0,14', fill: '#0c0d0f' }));
  ci.appendChild(h('circle', { cx: x0 + 8, cy: 213, r: 2.4, fill: '#55595f' }));
  ci.appendChild(txt((x0 + x1) / 2, 203.5, 'CD4511BE', { 'class': 'd7-ci-t' }));
  G.p2.appendChild(ci);
  var gEtqCi = h('g', { 'class': 'd7-etq' });
  /* pastillas de nombre (opcionales): arriba del CI y abajo */
  CI_ARRIBA.forEach(function (p, k) { gEtqCi.appendChild(etiqueta(X(C_CI + k), k % 2 ? 145 : 163, p[1])); });
  CI_ABAJO.forEach(function (p, k) { gEtqCi.appendChild(etiqueta(X(C_CI + k), k % 2 ? 253 : 235, p[1])); });
  function etiqueta(x, y, s, oscura) {
    var g = h('g', { 'class': oscura ? 'd7-etq--d' : null });
    var w = Math.max(16, s.replace(/̅/g, '').length * 8.6 + 6);
    g.appendChild(h('rect', { x: x - w / 2, y: y - 9, width: w, height: 18, rx: 4, 'class': 'd7-etq-f' }));
    g.appendChild(txt(x, y + 4, s, { 'class': 'd7-etq-t' }));
    return g;
  }
  cable('M' + X(C_CI) + ',' + FILA.a + ' V' + RIEL.tp, '#d62828', 'vdd', G.p2, 'd7-recto');
  punta(X(C_CI), FILA.a, G.p2); punta(X(C_CI), RIEL.tp, G.p2);
  cable('M' + X(C_CI + 7) + ',' + FILA.j + ' V' + RIEL.bm, '#222', 'gnd', G.p2, 'd7-recto');
  punta(X(C_CI + 7), FILA.j, G.p2); punta(X(C_CI + 7), RIEL.bm, G.p2);

  /* paso 3: interruptores DIP con resistencias de 10 kΩ a tierra */
  var dip = h('g', { 'class': 'd7-dip' });
  dip.appendChild(h('rect', { x: X(2) - 11, y: 164, width: X(5) - X(2) + 22, height: 70, rx: 3, 'class': 'd7-dip-c', filter: 'url(#d7-sombra)' }));
  dip.appendChild(txt(X(2) - 7, 177, 'ON', { 'class': 'd7-dip-on' }));
  ['D', 'C', 'B', 'A'].forEach(function (k) {
    var x = X(C_SW[k]);
    var g = h('g', { 'class': 'd7-pal', 'data-k': k, tabindex: '0', role: 'switch', 'aria-checked': 'false', 'aria-label': 'Interruptor ' + k });
    g.appendChild(h('rect', { x: x - 5, y: 181, width: 10, height: 36, rx: 2, 'class': 'd7-pal-r' }));
    g.appendChild(h('rect', { x: x - 4, y: 200, width: 8, height: 15, rx: 1.5, 'class': 'd7-pal-p' }));
    g.appendChild(txt(x, 229, k, { 'class': 'd7-dip-t' }));
    dip.appendChild(g);
    cable('M' + x + ',' + FILA.a + ' V' + RIEL.tp, '#d62828', 'vdd', G.p3, 'd7-recto');
    punta(x, FILA.a, G.p3); punta(x, RIEL.tp, G.p3);
    resistencia(x, FILA.j, x, RIEL.bm, B10K, G.p3, 'in' + k, 'Resistencia de 10 kΩ (café-negro-naranja) que lleva la entrada ' + k + ' a 0 cuando el interruptor está abierto');
    var d = IN_DEST[k];
    cable(puente(x, FILA[d[2]], X(d[0]), FILA[d[1]], -(26 + 9 * 'DCBA'.indexOf(k))), COLOR_IN[k], 'in' + k, G.p3);
    punta(x, FILA[d[2]], G.p3); punta(X(d[0]), FILA[d[1]], G.p3);
  });
  G.p3.insertBefore(dip, G.p3.firstChild);

  /* paso 4: LT̅, BL̅ y LE (cables que cambian de riel) */
  var cLT = cable('', '#d62828', 'LT', G.p4, 'd7-recto d7-ctl-c');
  var cBL = cable('', '#d62828', 'BL', G.p4, 'd7-recto d7-ctl-c');
  var cLE = cable('', '#222', 'LE', G.p4, 'd7-recto d7-ctl-c');
  var pLT = h('g', {}), pBL = h('g', {}), pLE = h('g', {});
  G.p4.appendChild(pLT); G.p4.appendChild(pBL); G.p4.appendChild(pLE);

  /* paso 5: siete resistencias */
  var gRes = {};
  SEGS.split('').forEach(function (s) {
    var c = C_RES[s];
    gRes[s] = resistencia(X(c), FILA.e, X(c), FILA.f, BANDAS_R[330], G.p5, 'seg' + s, 'Resistencia del segmento ' + s);
    cable(puente(X(C_SAL[s]), FILA[FILA_SAL[s]], X(c), FILA[FILA_SAL[s]], 16 + 'fgabcde'.indexOf(s) * 5), COLOR_SEG[s], 'seg' + s, G.p5);
    punta(X(C_SAL[s]), FILA[FILA_SAL[s]], G.p5); punta(X(c), FILA[FILA_SAL[s]], G.p5);
  });

  /* paso 6: display de cátodo común */
  var dsp = h('g', { 'class': 'd7-dsp' });
  var dx0 = X(C_DSP) - 14, dx1 = X(C_DSP + 4) + 14;
  dsp.appendChild(h('rect', { x: dx0, y: 123, width: dx1 - dx0, height: 134, rx: 3, fill: 'url(#d7-dsp-g)', filter: 'url(#d7-sombra)' }));
  dsp.appendChild(h('rect', { x: dx0 + 4, y: 127, width: dx1 - dx0 - 8, height: 126, rx: 2, fill: '#0b0b0d' }));
  var dg = digito((dx0 + dx1) / 2 - 4, 190, 96, 'd7-dig');
  dsp.appendChild(dg);
  G.p6.appendChild(dsp);
  SEGS.split('').forEach(function (s) {
    var a = A_DSP[s], c = C_RES[s];
    cable(a[1] < 'f' ? puenteY(X(c), FILA[B_RES[s]], X(a[0]), FILA[a[1]], 40 + 'gfab'.indexOf(s) * 6) : puente(X(c), FILA[B_RES[s]], X(a[0]), FILA[a[1]], -(22 + 'edc'.indexOf(s) * 9)), COLOR_SEG[s], 'led' + s, G.p6);
    punta(X(c), FILA[B_RES[s]], G.p6); punta(X(a[0]), FILA[a[1]], G.p6);
  });
  cable('M' + X(30) + ',' + FILA.a + ' V' + RIEL.tm, '#222', 'gnd', G.p6, 'd7-recto');
  punta(X(30), FILA.a, G.p6); punta(X(30), RIEL.tm, G.p6);
  cable('M' + X(30) + ',' + FILA.j + ' V' + RIEL.bm, '#222', 'gnd', G.p6, 'd7-recto');
  punta(X(30), FILA.j, G.p6); punta(X(30), RIEL.bm, G.p6);
  var gEtqD = h('g', { 'class': 'd7-etq' });
  D_ARRIBA.forEach(function (p, k) { gEtqD.appendChild(etiqueta(X(C_DSP + k), 135, p[1], true)); });
  D_ABAJO.forEach(function (p, k) { gEtqD.appendChild(etiqueta(X(C_DSP + k), 245, p[1], true)); });

  ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'].forEach(function (k) { svg.appendChild(G[k]); });

  /* sondas: zonas táctiles sobre cada pata */
  var gSondas = h('g', { 'class': 'd7-sondas' });
  function zona(x, y, dato, grupo) {
    var r = h('rect', { x: x - 8, y: y - 8, width: 16, height: 16, rx: 3, 'class': 'd7-zona', tabindex: '0', role: 'button', 'aria-label': dato.nombre, 'data-g': grupo });
    r._dato = dato;
    gSondas.appendChild(r);
  }
  CI_ABAJO.forEach(function (p, k) { zona(X(C_CI + k), FILA.f, { tipo: 'ci', n: p[0], s: p[1], nombre: 'CD4511B pata ' + p[0] + ' (' + p[1] + ')' }, 'p2'); });
  CI_ARRIBA.forEach(function (p, k) { zona(X(C_CI + k), FILA.e, { tipo: 'ci', n: p[0], s: p[1], nombre: 'CD4511B pata ' + p[0] + ' (' + p[1] + ')' }, 'p2'); });
  D_ARRIBA.forEach(function (p, k) { zona(X(C_DSP + k), FILA.c, { tipo: 'dsp', n: p[0], s: p[1], nombre: 'Display pata ' + p[0] + ' (' + p[1] + ')' }, 'p6'); });
  D_ABAJO.forEach(function (p, k) { zona(X(C_DSP + k), FILA.g, { tipo: 'dsp', n: p[0], s: p[1], nombre: 'Display pata ' + p[0] + ' (' + p[1] + ')' }, 'p6'); });
  SEGS.split('').forEach(function (s) { zona(X(C_RES[s]), 199, { tipo: 'res', s: s, nombre: 'Resistencia del segmento ' + s }, 'p5'); });
  svg.appendChild(gEtqCi); svg.appendChild(gEtqD);
  svg.appendChild(gSondas);
  document.getElementById('d7-lienzo').appendChild(svg);
  /* alternativa accesible a las zonas táctiles (miden 16 px por la separación de 0.1" entre huecos) */
  var selSonda = document.getElementById('d7-sonda-sel');
  [].forEach.call(gSondas.children, function (z, i) { var o = document.createElement('option'); o.value = i; o.textContent = z._dato.nombre; selSonda.appendChild(o); });
  selSonda.addEventListener('change', function () { if (this.value !== '') sonda(gSondas.children[+this.value]._dato); });

  /* display grande del panel */
  var svgG = h('svg', { viewBox: '0 0 120 170', 'class': 'd7-svg-g', role: 'img', 'data-c3d': 'no', 'aria-label': 'Vista ampliada del display' });
  svgG.appendChild(h('rect', { x: 4, y: 4, width: 112, height: 162, rx: 8, fill: 'url(#d7-dsp-g)', 'class': 'd7-g-cu' }));
  svgG.appendChild(digito(56, 85, 120, 'd7-dig2'));
  document.getElementById('d7-grande').appendChild(svgG);

  /* tabla de verdad */
  var filasTV = [['x', 'x', '0', 'xxxx', '1111111', '8 (prueba)', 'LT']].concat(
    [['x', '0', '1', 'xxxx', '0000000', 'en blanco', 'BL']],
    TABLA.concat(['0000000', '0000000', '0000000', '0000000', '0000000', '0000000']).map(function (sg, n) {
      return ['0', '1', '1', ('000' + n.toString(2)).slice(-4), sg, n <= 9 ? String(n) : 'en blanco', 'n' + n];
    }),
    [['1', '1', '1', 'xxxx', '*', 'retiene el código que había cuando LE pasó a 1', 'LE']]);
  document.getElementById('d7-tabla').innerHTML =
    '<thead><tr><th>LE</th><th>BL̅</th><th>LT̅</th><th>D C B A</th><th>a b c d e f g</th><th>Display</th></tr></thead><tbody>' +
    filasTV.map(function (f) {
      return '<tr data-f="' + f[6] + '"><td>' + f[0] + '</td><td>' + f[1] + '</td><td>' + f[2] + '</td><td class="d7-mono">' + f[3].split('').join(' ') + '</td><td class="d7-mono">' + f[4].split('').join(' ') + '</td><td>' + f[5] + '</td></tr>';
    }).join('') + '</tbody>';

  /* ---------- pasos de armado ---------- */
  var TXT_PASOS = [
    ['Fuente y rieles', 'La fuente de 5 V alimenta los rieles: rojo (+5 V) y azul (0 V, tierra). Cada riel conecta todos sus huecos a lo largo; cada columna de 5 huecos (a–e o f–j) está unida por dentro.'],
    ['Decodificador CD4511B', 'El CI va sobre el canal central para que cada pata quede en su propia columna. La pata 16 (VDD) va a +5 V y la pata 8 (VSS) a tierra.'],
    ['Entradas D C B A', 'Cada interruptor lleva su entrada a +5 V (1). La resistencia de 10 kΩ la mantiene en 0 cuando el interruptor está abierto, para que la entrada no quede «flotando».'],
    ['Control: LT̅, BL̅ y LE', 'Para decodificar normalmente: LT̅ = 1 y BL̅ = 1 (a +5 V) y LE = 0 (a tierra). Con los botones de abajo puedes cambiarlos y ver qué hace cada uno.'],
    ['Resistencias de los segmentos', 'Cada salida a–g del CD4511B pasa por su propia resistencia: limita la corriente del LED. La hoja de datos usa R = (VOH − VF) / ISEG.'],
    ['Display de cátodo común', 'Las patas 3 y 8 (cátodo común) van a tierra; cada segmento enciende cuando su salida está en 1. ¡Listo: prueba los interruptores!']
  ];
  var cajaPasos = document.getElementById('d7-pasos');
  function pintaPasos() {
    var p = E.paso;
    cajaPasos.innerHTML =
      '<div class="d7-pasos__cab"><b>Arma el circuito paso a paso</b><span class="d7-pasos__n">Paso ' + p + ' de ' + PASOS + ' · ' + TXT_PASOS[p - 1][0] + '</span></div>' +
      '<p>' + TXT_PASOS[p - 1][1] + '</p>' +
      '<div class="d7-pasos__b"><button type="button" class="d7-btn" data-p="ini"' + (p === 1 ? ' disabled' : '') + '><i class="bi bi-skip-start-fill" aria-hidden="true"></i> Desde el inicio</button>' +
      '<button type="button" class="d7-btn" data-p="-1"' + (p === 1 ? ' disabled' : '') + '><i class="bi bi-chevron-left" aria-hidden="true"></i> Anterior</button>' +
      '<button type="button" class="d7-btn d7-btn--pri" data-p="1"' + (p === PASOS ? ' disabled' : '') + '>Siguiente paso <i class="bi bi-chevron-right" aria-hidden="true"></i></button>' +
      '<button type="button" class="d7-btn" data-p="fin"' + (p === PASOS ? ' disabled' : '') + '>Circuito completo</button></div>';
    for (var k = 1; k <= PASOS; k++) {
      G['p' + k].classList.toggle('d7-oculto', k > p);
      G['p' + k].classList.toggle('d7-nuevo', k === p && p < PASOS);
    }
    gEtqCi.classList.toggle('d7-oculto', p < 2 || !E.etiquetas);
    gEtqD.classList.toggle('d7-oculto', p < 6 || !E.etiquetas);
    [].forEach.call(gSondas.children, function (z) { z.classList.toggle('d7-oculto', +z.getAttribute('data-g').slice(1) > p); });
  }
  cajaPasos.addEventListener('click', function (ev) {
    var b = ev.target.closest('button[data-p]'); if (!b) return;
    var v = b.getAttribute('data-p');
    E.paso = v === 'ini' ? 1 : v === 'fin' ? PASOS : Math.max(1, Math.min(PASOS, E.paso + (+v)));
    pinta();
  });

  /* ---------- estado eléctrico ---------- */
  function niveles() {
    var completo = E.paso === PASOS && E.on;
    var segs = completo ? decodifica(E) : '0000000';
    return { completo: completo, segs: segs };
  }
  var ultimaSonda = null;

  function pinta() {
    pintaPasos();
    var nv = niveles(), segs = nv.segs, on = E.on;
    var Itip = corriente(E.R, VOH_TIP, VF_TIP), Imin = corriente(E.R, VOH_MIN, VF_MAX);
    var n = segs.split('').filter(function (b) { return b === '1'; }).length;
    var danado = nv.completo && n > 0 && Itip === null;

    /* cables por red */
    var nets = { vdd: on && E.paso >= 1, gnd: false, LT: on && E.LT === 1, BL: on && E.BL === 1, LE: on && E.LE === 1 };
    ['D', 'C', 'B', 'A'].forEach(function (k) { nets['in' + k] = on && E.paso >= 3 && E[k] === 1; });
    SEGS.split('').forEach(function (s, i) { nets['seg' + s] = nets['led' + s] = segs[i] === '1'; });
    [].forEach.call(svg.querySelectorAll('[data-net]'), function (el) {
      var net = el.getAttribute('data-net');
      el.classList.toggle('d7-alto', !!nets[net]);
      el.classList.toggle('d7-flu', !!nets[net] && /^(seg|led)/.test(net) && !danado);
    });
    /* cables de control: cambian de riel */
    function ctl(cab, grupoPunta, col, val, haciaMas) {
      var y = haciaMas ? RIEL.bp : RIEL.bm;
      var d = 'M' + X(col) + ',' + FILA.j + ' V' + y;
      [].forEach.call(cab.querySelectorAll('path'), function (p) { p.setAttribute('d', d); });
      cab.querySelector('.d7-ca').setAttribute('stroke', haciaMas ? '#d62828' : '#222');
      grupoPunta.innerHTML = '';
      punta(X(col), FILA.j, grupoPunta); punta(X(col), y, grupoPunta);
    }
    ctl(cLT, pLT, C_CI + 2, E.LT, E.LT === 1);
    ctl(cBL, pBL, C_CI + 3, E.BL, E.BL === 1);
    ctl(cLE, pLE, C_CI + 4, E.LE, E.LE === 1);
    /* interruptores DIP */
    [].forEach.call(svg.querySelectorAll('.d7-pal'), function (g) {
      var k = g.getAttribute('data-k'), v = E[k];
      g.setAttribute('aria-checked', v ? 'true' : 'false');
      g.querySelector('.d7-pal-p').setAttribute('y', v ? 183 : 200);
    });
    /* display */
    function pintaDig(gr) {
      [].forEach.call(gr.querySelectorAll('.d7-seg[data-s]'), function (p) {
        var i = SEGS.indexOf(p.getAttribute('data-s'));
        var vivo = segs[i] === '1' && !danado;
        p.classList.toggle('d7-vivo', vivo);
        if (vivo) p.setAttribute('filter', 'url(#d7-brillo)'); else p.removeAttribute('filter');
        var br = vivo && Itip ? Math.max(0.45, Math.min(1, 0.35 + Itip / 15)) : 1;
        p.style.opacity = vivo ? br.toFixed(2) : '';
      });
    }
    pintaDig(dg); pintaDig(svgG);
    document.getElementById('d7-fuente').classList.toggle('d7-fte--on', on);
    document.getElementById('d7-fuente').querySelector('.d7-fte-pal').setAttribute('y', on ? 205 : 219);

    /* botones */
    var bOn = document.getElementById('d7-on');
    bOn.setAttribute('aria-pressed', on ? 'true' : 'false');
    bOn.classList.toggle('d7-btn--on', on);
    bOn.querySelector('span').textContent = on ? 'Fuente encendida' : 'Fuente apagada';
    [].forEach.call(raiz.querySelectorAll('.d7-sw'), function (b) {
      var k = b.getAttribute('data-k');
      b.setAttribute('aria-pressed', E[k] ? 'true' : 'false');
      b.querySelector('.d7-sw__v').textContent = E[k];
    });

    /* lecturas */
    var bcd = bcdDe(E);
    document.getElementById('d7-bcd').textContent = '' + E.D + E.C + E.B + E.A + '₂';
    document.getElementById('d7-dec').textContent = bcd + '₁₀';
    var modo;
    if (!on) modo = 'Fuente apagada: no hay corriente.';
    else if (E.paso < PASOS) modo = 'Circuito incompleto (paso ' + E.paso + ' de ' + PASOS + ').';
    else if (!E.LT) modo = 'Prueba de lámpara (LT̅ = 0): se encienden los 7 segmentos.';
    else if (!E.BL) modo = 'Apagado (BL̅ = 0): todos los segmentos en 0.';
    else if (E.LE) modo = 'Memoria (LE = 1): muestra el código guardado ' + ('000' + E.mem.toString(2)).slice(-4) + '₂ = ' + E.mem + (E.mem > 9 ? ' (no válido: en blanco)' : '') + '.';
    else if (bcd > 9) modo = 'Código ' + bcd + ' no es BCD (mayor que 9): el CD4511B deja el display en blanco.';
    else modo = 'Decodifica: muestra el ' + bcd + '.';
    document.getElementById('d7-modo').textContent = modo;
    document.getElementById('d7-segs').innerHTML = SEGS.split('').map(function (s, i) {
      return '<span class="d7-chip' + (segs[i] === '1' ? ' d7-chip--on' : '') + '" title="segmento ' + s + '">' + s + '<i>' + segs[i] + '</i></span>';
    }).join('');
    var iseg = document.getElementById('d7-iseg'), itot = document.getElementById('d7-itot'), av = document.getElementById('d7-aviso');
    var rTxt = E.R ? (E.R >= 1000 ? E.R / 1000 + ' kΩ' : E.R + ' Ω') : '0 Ω';
    if (Itip === null) {
      iseg.innerHTML = '<b class="d7-r">más de 25 mA</b> <small>(fuera de la tabla de la hoja de datos)</small>';
      itot.innerHTML = n && nv.completo ? '<b class="d7-r">sin límite seguro</b>' : '<b class="d7-r">0 mA</b> <small>(ningún segmento encendido)</small>';
    } else {
      iseg.innerHTML = '<b class="d7-r">≈ ' + Itip.toFixed(1) + ' mA</b> <small>típico (VOH ≈ ' + interp(VOH_TIP, Itip).toFixed(2) + ' V, VF = 1.9 V, R = ' + rTxt + '); al menos ≈ ' + Imin.toFixed(1) + ' mA con VOH mínimo y VF máximo</small>';
      var tot = nv.completo ? n * Itip : 0;
      itot.innerHTML = '<b class="d7-r">≈ ' + tot.toFixed(1) + ' mA</b> <small>(' + (nv.completo ? n : 0) + ' segmento' + ((nv.completo ? n : 0) === 1 ? '' : 's') + ' × ' + Itip.toFixed(1) + ' mA)</small>';
    }
    if (Itip === null) {
      av.className = 'd7-aviso d7-aviso--mal';
      av.innerHTML = '<i class="bi bi-exclamation-octagon-fill" aria-hidden="true"></i> Sin resistencia la corriente solo la limita el CI: rebasa los 25 mA que puede entregar cada salida del CD4511B y los 30 mA que soporta cada segmento. En un circuito real el LED o el CI se dañan; por eso el display aparece apagado.';
    } else if (Itip > IMAX_CI || Itip > IMAX_LED) {
      av.className = 'd7-aviso d7-aviso--mal';
      av.textContent = 'La corriente rebasa un máximo de la hoja de datos.';
    } else {
      av.className = 'd7-aviso d7-aviso--ok';
      av.innerHTML = '<i class="bi bi-check-circle-fill" aria-hidden="true"></i> Dentro de los límites: máx. 25 mA por salida del CD4511B y 30 mA por segmento del display. Más resistencia = menos corriente = menos brillo.';
    }
    /* tabla de verdad */
    var act = !on || E.paso < PASOS ? '' : !E.LT ? 'LT' : !E.BL ? 'BL' : E.LE ? 'LE' : 'n' + bcd;
    [].forEach.call(document.querySelectorAll('#d7-tabla tbody tr'), function (tr) {
      var si = tr.getAttribute('data-f') === act;
      tr.classList.toggle('d7-act', si);
      if (si) tr.setAttribute('aria-current', 'true'); else tr.removeAttribute('aria-current');
    });
    if (ultimaSonda) sonda(ultimaSonda);
  }

  /* ---------- sonda (lectura al tocar una pata) ---------- */
  var cajaSonda = document.getElementById('d7-sonda');
  function sonda(d) {
    ultimaSonda = d;
    var nv = niveles(), on = E.on && E.paso >= 2, v, nivel;
    var Itip = corriente(E.R, VOH_TIP, VF_TIP);
    var vSeg = function (i) {
      if (!nv.completo || nv.segs[i] !== '1') return [0, '0'];
      return Itip === null ? [null, '1'] : [interp(VOH_TIP, Itip), '1'];
    };
    if (d.tipo === 'ci') {
      var s = d.s.replace(/̅/g, '');
      if (!on) { v = 0; nivel = '—'; }
      else if (s === 'VDD') { v = 5; nivel = 'alimentación'; }
      else if (s === 'VSS') { v = 0; nivel = 'tierra'; }
      else if (s.length === 1 && 'DCBA'.indexOf(s) >= 0) { v = E[s] && E.paso >= 3 ? 5 : 0; nivel = String(E[s] && E.paso >= 3 ? 1 : 0); }
      else if (s === 'LT' || s === 'BL' || s === 'LE') { v = E.paso >= 4 && E[s] ? 5 : 0; nivel = String(E.paso >= 4 ? E[s] : 0); }
      else { var r = vSeg(SEGS.indexOf(s)); v = r[0]; nivel = r[1]; }
    } else if (d.tipo === 'dsp') {
      if (d.s === 'CC') { v = 0; nivel = 'cátodo común a tierra'; }
      else if (d.s === 'DP') { v = 0; nivel = 'punto decimal sin conectar'; }
      else { var i = SEGS.indexOf(d.s), on2 = nv.completo && nv.segs[i] === '1'; v = on2 && Itip !== null ? 1.9 : 0; nivel = on2 ? 'segmento encendido (VF típico)' : 'segmento apagado'; }
    } else {
      var j = SEGS.indexOf(d.s), on3 = nv.completo && nv.segs[j] === '1';
      cajaSonda.innerHTML = '<i class="bi bi-crosshair" aria-hidden="true"></i> Sonda · resistencia del segmento <b>' + d.s + '</b> (' + (E.R ? E.R + ' Ω' : '0 Ω') + '): ' +
        (on3 ? (Itip === null ? '<b class="d7-r">corriente excesiva</b>' : 'I ≈ <b class="d7-r">' + Itip.toFixed(1) + ' mA</b>, caída ≈ <b class="d7-r">' + (Itip * E.R / 1000).toFixed(2) + ' V</b>') : 'sin corriente (segmento apagado)') + '.';
      return;
    }
    cajaSonda.innerHTML = '<i class="bi bi-crosshair" aria-hidden="true"></i> Sonda · ' + d.nombre + ': ' +
      (v === null ? '<b class="d7-r">corriente excesiva</b>' : '<b class="d7-r">' + v.toFixed(2) + ' V</b>') + (nivel ? ' <small>(' + nivel + ')</small>' : '');
  }
  gSondas.addEventListener('click', function (ev) { var z = ev.target.closest('.d7-zona'); if (z) sonda(z._dato); });
  gSondas.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { var z = ev.target.closest('.d7-zona'); if (z) { ev.preventDefault(); sonda(z._dato); } } });

  /* ---------- eventos ---------- */
  function cambia(k) {
    if (k === 'LE') { if (!E.LE) E.mem = bcdDe(E); E.LE = E.LE ? 0 : 1; if (!E.LE) E.mem = bcdDe(E); }
    else { E[k] = E[k] ? 0 : 1; if (!E.LE && 'DCBA'.indexOf(k) >= 0) E.mem = bcdDe(E); }
    pinta();
  }
  raiz.addEventListener('click', function (ev) {
    var sw = ev.target.closest('.d7-sw'); if (sw) { para(); cambia(sw.getAttribute('data-k')); return; }
  });
  svg.addEventListener('click', function (ev) {
    var p = ev.target.closest('.d7-pal'); if (p) { para(); cambia(p.getAttribute('data-k')); return; }
    if (ev.target.closest('#d7-fuente')) { E.on = !E.on; pinta(); }
  });
  svg.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Enter' && ev.key !== ' ') return;
    var p = ev.target.closest('.d7-pal'); if (p) { ev.preventDefault(); para(); cambia(p.getAttribute('data-k')); return; }
    if (ev.target.closest('#d7-fuente')) { ev.preventDefault(); E.on = !E.on; pinta(); }
  });
  document.getElementById('d7-on').addEventListener('click', function () { E.on = !E.on; pinta(); });
  document.getElementById('d7-r').addEventListener('change', function () {
    E.R = +this.value;
    SEGS.split('').forEach(function (s) {
      var bandas = BANDAS_R[E.R];
      var rects = gRes[s].querySelectorAll('rect[fill]');
      gRes[s].classList.toggle('d7-puente0', !bandas);
      if (bandas) [].forEach.call(rects, function (r, i) { r.setAttribute('fill', bandas[i]); });
    });
    pinta();
  });
  document.getElementById('d7-etq').addEventListener('click', function () {
    E.etiquetas = !E.etiquetas; this.setAttribute('aria-pressed', E.etiquetas ? 'true' : 'false'); pinta();
  });
  var reloj = null;
  function para() {
    if (!reloj) return;
    clearInterval(reloj); reloj = null;
    var b = document.getElementById('d7-cuenta');
    b.setAttribute('aria-pressed', 'false'); b.innerHTML = '<i class="bi bi-play-fill" aria-hidden="true"></i> <span>Contar 0 → 9</span>';
  }
  function ponCodigo(n) { E.D = n >> 3 & 1; E.C = n >> 2 & 1; E.B = n >> 1 & 1; E.A = n & 1; if (!E.LE) E.mem = n; }
  document.getElementById('d7-cuenta').addEventListener('click', function () {
    if (reloj) { para(); return; }
    var b = this, n = 0;
    E.on = true; E.paso = PASOS; E.LT = 1; E.BL = 1; E.LE = 0;
    ponCodigo(0); pinta();
    b.setAttribute('aria-pressed', 'true'); b.innerHTML = '<i class="bi bi-stop-fill" aria-hidden="true"></i> <span>Detener</span>';
    reloj = setInterval(function () { n = (n + 1) % 10; ponCodigo(n); pinta(); }, 1000);
  });

  pinta();
  window.__d7 = { decodifica: decodifica, corriente: corriente, VOH_TIP: VOH_TIP, VOH_MIN: VOH_MIN, E: E, pinta: pinta, cambia: cambia, ponCodigo: ponCodigo, sonda: sonda };
})();
