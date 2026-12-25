/* FIL2-U1-T06 · 1.6 Problemas éticos de la sociedad contemporánea (verificación 122)
   HERO: Luciano · Beauvoir · Arendt · Lamas · Mies · Emcke · Dannoritzer
   Fuentes comprobadas (sin inventar): programa 2024 de Filosofía II (unidad 1: propósito de la estrategia «Consumo
   responsable, un ejercicio de la libertad», que abarca las temáticas 1.4 a 1.6, con sus preguntas, el documental
   «Comprar, tirar, comprar», las lecturas de Taylor, Mies y Luciano, el debate y la bibliografía); Wikipedia en
   español: «Comprar, tirar, comprar» (Dannoritzer; Article Z y Media 3.14; Arte, TVE y TV3; ejemplos), «Obsolescencia
   programada» (definición; bombilla de Livermore, encendida desde 1901), «Cártel Phoebus» (23-12-1924; 1000 horas;
   hasta 1939), «El segundo sexo» (1949; «No se nace mujer: llega una a serlo»), «Marta Lamas», «Maria Mies» y
   «Carolin Emcke» (Contra el odio, Taurus, 2017; cita sobre el odio «fabricado»); Wikipedia en inglés: «Phoebus
   cartel» (Ginebra, 15-01-1925; de 2500 a 1000 horas; multas desde 1929 por encima de 1500 horas; prohibido anunciar
   «larga vida»; fin en 1939) y «Crises of the Republic» (Arendt, «On Violence»: dos citas); Luciano, «Caronte o los
   contempladores», trad. inglesa de H. W. y F. G. Fowler (Project Gutenberg 6327), traducida aquí; INEGI, ENUT 2024,
   reporte de resultados (gráfica 1: 64.8 % y 30.9 %; sumas comprobadas con PHP) y ENDUTIH 2024, comunicado 57/25
   (83.1 %, 68.5 %, 9.5 %, 2.8 %, 1.8 %, 35.8 %), PDF oficiales extraídos con PHP. Los tres escenarios del
   laboratorio y los focos de la figura son recursos de esta página; las cuentas se comprobaron con PHP (1460, 10 950 y
   8760 horas: 2, 11 y 9 focos de 1000 h; 1, 5 y 4 de 2500 h). Conserva saltos de línea LF. */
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
  function f2(x) { return (Math.round(x * 100) / 100).toString(); }
  function cl01(u) { return u < 0 ? 0 : (u > 1 ? 1 : u); }
  function sube(u) { return u <= 0 ? 0 : (u >= 1 ? 1 : (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2)); }
  /* miles con espacio, como en los documentos del INEGI */
  function mil(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function nf(n) { return n + (n === 1 ? ' foco' : ' focos'); }
  function reloj(esc, ms, paso) {
    var t0 = performance.now(), px = {};
    Object.defineProperty(px, 'u', { get: function () { return 0; }, set: function (v) { paso(v >= 1 ? ms : Math.min(ms, performance.now() - t0)); } });
    esc.anima(px, { u: 1 }, RMQ ? 0 : ms);
  }
  function en3d(api) { return api.fig.getAttribute('data-modo') === '3d'; }

  /* ======================================================================
     Figura: ¿cuántos focos para la misma luz? Dos repisas: focos de 1000 h (el estándar del cártel Phoebus) y de
     2500 h (lo que duraban antes, según la Wikipedia en inglés). Cada escenario fija las horas de luz H; con vida L se
     necesitan n = ⌈H / L⌉ focos: ⌊H / L⌋ se funden (grises) y, si sobra tiempo, el último sigue encendido (amarillo).
     La fila aparece, foco por foco, cuando el laboratorio la resuelve.
     ====================================================================== */
  var VIDAS = [
    { L: 1000, id: 'v1000', nombre: 'Focos de 1000 h', tag: 'el estándar del cártel Phoebus', k: '#B45309', tx: '#78350F', pa: '#FFF4E0' },
    { L: 2500, id: 'v2500', nombre: 'Focos de 2500 h', tag: 'lo que duraban antes del cártel', k: '#0F766E', tx: '#115E59', pa: '#E6F6EA' }
  ];
  var ESC = [
    { hd: 4, d: 365, a: 1, txt: '4 horas de luz al día durante 1 año' },
    { hd: 6, d: 365, a: 5, txt: '6 horas de luz al día durante 5 años' },
    { hd: 8, d: 365, a: 3, txt: '8 horas de luz al día durante 3 años' }
  ];
  ESC.forEach(function (e) { e.H = e.hd * e.d * e.a; e.n = VIDAS.map(function (v) { return Math.ceil(e.H / v.L); }); });
  var NMAX = 11;
  var FO = { i: 0, vis: [false, false], anim: [false, false], t2: 1200, t3: 1200, raf: 0, corrida: 0, intentos: 0, hechos: {} };
  var TF = 1200;
  function cuentas(e, q) { var L = VIDAS[q].L, f = Math.floor(e.H / L), r = e.H - f * L; return { n: Math.ceil(e.H / L), fund: f, resto: r }; }
  /* aparición: el foco k de n aparece entre k/n y (k+1)/n del tiempo */
  function apar(q, k, n, t) { if (!FO.vis[q]) return 0; if (!FO.anim[q]) return 1; return sube(cl01((t / TF) * n - k)); }
  function geoF(m) { return m ? { W: 400, x0: 30, pas: 31, r: 11, filas: [150, 300], fs: 16 } : { W: 720, x0: 56, pas: 56, r: 17, filas: [140, 290], fs: 15 }; }
  function foco2d(G, cx, cy, est, op, k) {
    /* est: 0 fundido, 1 encendido */
    var r = G.r, col = est ? '#FDE047' : '#E2E8F0', bor = est ? '#A16207' : '#64748B', o = '<g data-fo="' + k + '" opacity="' + f2(op) + '">';
    if (est) o += '<circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="' + f1(r * 1.55) + '" fill="#FEF08A" opacity=".55"/>';
    o += '<circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="' + r + '" fill="' + col + '" stroke="' + bor + '" stroke-width="2"/>';
    o += '<rect x="' + f1(cx - r * 0.5) + '" y="' + f1(cy + r * 0.8) + '" width="' + f1(r) + '" height="' + f1(r * 0.75) + '" rx="2" fill="#94A3B8" stroke="#475569" stroke-width="1.5"/>';
    if (!est) o += '<path d="M' + f1(cx - r * 0.4) + ' ' + f1(cy - r * 0.4) + ' L' + f1(cx + r * 0.4) + ' ' + f1(cy + r * 0.4) + ' M' + f1(cx + r * 0.4) + ' ' + f1(cy - r * 0.4) + ' L' + f1(cx - r * 0.4) + ' ' + f1(cy + r * 0.4) + '" stroke="#64748B" stroke-width="1.8" stroke-linecap="round"/>';
    return o + '</g>';
  }
  function svgFocos(api) {
    var m = !!(api && api.movil), G = geoF(m), W = G.W, e = ESC[FO.i], s = '';
    s += T(W / 2, 28, 'Escenario ' + (FO.i + 1) + ': ' + mil(e.H) + ' horas de luz', { s: m ? 17 : 16, c: '#334155' });
    s += T(W / 2, 50, e.txt, { s: m ? 16 : 15, w: 600, c: '#475569' });
    VIDAS.forEach(function (v, q) {
      var y = G.filas[q], c = cuentas(e, q), ls = renglonesPx(v.nombre + ': ' + v.tag, W - 40, G.fs, 700), o = '<g data-id="' + v.id + '">';
      ls.forEach(function (l, j) { o += T(20, y - 62 + j * (G.fs + 4), l, { s: G.fs, c: v.tx, a: 'start' }); });
      /* repisa */
      o += '<rect x="16" y="' + (y + G.r * 1.6) + '" width="' + (W - 32) + '" height="8" rx="3" fill="' + v.pa + '" stroke="' + v.k + '" stroke-width="1.5"/>';
      for (var k = 0; k < NMAX; k++) {
        var cx = G.x0 + k * G.pas;
        if (k < c.n && FO.vis[q]) o += foco2d(G, cx, y, k < c.fund ? 0 : 1, apar(q, k, c.n, FO.t2), k);
        else if (!FO.vis[q] && k < 3) o += '<circle cx="' + cx + '" cy="' + y + '" r="' + G.r + '" fill="none" stroke="' + v.k + '" stroke-width="1.5" stroke-dasharray="4 3"/>';
      }
      var etq = FO.vis[q] ? c.n + (c.n === 1 ? ' foco' : ' focos') : '¿cuántos focos?';
      o += T(W - 20, y + G.r * 1.6 + 30, etq, { s: m ? 16 : 15, w: 800, c: FO.vis[q] ? '#C92A2A' : '#475569', a: 'end', extra: ' data-cu="' + q + '"' });
      if (FO.vis[q]) o += T(20, y + G.r * 1.6 + 30, c.fund + ' fundidos' + (c.resto ? ' + 1 encendido' : ''), { s: m ? 15 : 15, w: 600, c: '#334155', a: 'start' });
      s += o + '</g>';
    });
    var yS = G.filas[1] + G.r * 1.6 + 54, txt = FO.vis[0] && FO.vis[1] ? 'Para la misma luz, con focos de 1000 h se compran ' + nf(e.n[0] - e.n[1]) + ' más que con focos de 2500 h.' : 'Resuelve el escenario en el laboratorio: cada fila aparece cuando la calculas bien.';
    var sw = W - (m ? 28 : 40), fsS = m ? 16 : 15, fl = renglonesPx(txt, sw - 28, fsS, 600), nS = 2, hS = 18 + nS * (fsS + 5), rojo = FO.vis[0] && FO.vis[1];
    s += '<rect x="' + (m ? 14 : 20) + '" y="' + yS + '" width="' + sw + '" height="' + hS + '" rx="10" fill="' + (rojo ? '#FDEAEA' : '#FFFFFF') + '" stroke="' + (rojo ? '#C92A2A' : '#CBD5E1') + '" stroke-width="2"/>';
    var y0 = yS + 24 + Math.round((nS - fl.length) * (fsS + 5) / 2);
    fl.forEach(function (l, j) { s += T(W / 2, y0 + j * (fsS + 5), l, { s: fsS, w: 600, c: rojo ? '#991B1B' : '#334155' }); });
    var H = yS + hS + 12;
    var al = 'Dos repisas con focos para ' + mil(e.H) + ' horas de luz. ' + VIDAS.map(function (v, q) { var c = cuentas(e, q); return v.nombre + ': ' + (FO.vis[q] ? c.n + ' focos, ' + c.fund + ' fundidos' + (c.resto ? ' y uno encendido' : '') : 'sin calcular'); }).join('. ') + '. ' + txt;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  function pon2dF(api, t) {
    FO.t2 = t;
    var svg = api.fig.querySelector('.f23__2d svg'); if (!svg) return;
    var e = ESC[FO.i];
    VIDAS.forEach(function (v, q) {
      var n = cuentas(e, q).n;
      [].forEach.call(svg.querySelectorAll('[data-id="' + v.id + '"] [data-fo]'), function (g) { g.setAttribute('opacity', f2(apar(q, +g.getAttribute('data-fo'), n, t))); });
    });
  }
  function corre2dF(api) {
    if (FO.raf) cancelAnimationFrame(FO.raf);
    FO.raf = 0;
    if (RMQ || api.fig.getAttribute('data-modo') !== '2d') { pon2dF(api, TF); return; }
    pon2dF(api, 0);
    var t0 = performance.now();
    /* reloj con performance.now(): la marca de requestAnimationFrame puede quedar antes de t0 (LEC-076) */
    (function paso() {
      var t = Math.min(TF, Math.max(0, performance.now() - t0)); pon2dF(api, t);
      if (t < TF) FO.raf = requestAnimationFrame(paso); else FO.raf = 0;
    })();
  }
  /* 3D: dos repisas (cajas) y, en cada una, hasta 11 focos (esfera de vidrio y casquillo); los fundidos son grises y
     el encendido es amarillo y emite luz. Los focos aparecen escalándose de 0 a 1. */
  var G3 = { pas: 0.42, z: [0.55, -0.55], r: 0.15 };
  function x3(k) { return (k - (NMAX - 1) / 2) * G3.pas; }
  function escenaF(esc, M, api) {
    var RGB = M.color.rgb, d = {}, EM = api.movil;
    esc.agrega(M.caja(5.4, 0.04, 2.6, { color: '#F8FAFC', arista: '#CBD5E1', pos: [0, -0.02, 0], selec: false, capa: -2 }));
    d.focos = [[], []]; d.etq = []; d.vid = [];
    VIDAS.forEach(function (v, q) {
      esc.agrega(M.caja(NMAX * G3.pas + 0.3, 0.1, 0.5, { id: v.id, color: v.pa, arista: v.k, pos: [0, 0.05, G3.z[q]] }));
      for (var k = 0; k < NMAX; k++) {
        var vid = M.esfera(G3.r, 10, 14, { color: '#E2E8F0', arista: '#64748B', pos: [0, G3.r * 0.9 + 0.12, 0] });
        var cas = M.cilindro(G3.r * 0.5, G3.r * 0.5, 0.12, 10, { color: '#94A3B8', arista: '#475569', pos: [0, 0.06, 0] });
        var g = M.grupo([cas, vid], { id: v.id, pos: [x3(k), 0.1, G3.z[q]], esc: 0.001, visible: false });
        d.focos[q].push(g); d.vid.push(vid); vid._q = q; vid._k = k; esc.agrega(g);
      }
      var e = M.etiqueta([-(NMAX * G3.pas) / 2 - 0.1, 0.62, G3.z[q]], v.nombre, { id: v.id, etqColor: RGB(v.k), etqTexto: v.tx });
      d.etq.push(e); esc.agrega(e);
    });
    d.cuenta = VIDAS.map(function (v, q) { var e = M.etiqueta([(NMAX * G3.pas) / 2 + (EM ? -0.3 : 0.1), 0.2, G3.z[q] + 0.2], '', { id: v.id, etqColor: RGB('#C92A2A'), etqTexto: '#991B1B', visible: false }); esc.agrega(e); return e; });
    d.pon = function (t) {
      FO.t3 = t;
      var e = ESC[FO.i];
      VIDAS.forEach(function (v, q) {
        var c = cuentas(e, q);
        d.focos[q].forEach(function (g, k) {
          var a = k < c.n ? apar(q, k, c.n, t) : 0;
          g.visible = a > 0.01; g.esc = Math.max(a, 0.001);
          var vd = g.hijos[1], enc = k >= c.fund;
          vd.color = RGB(enc ? '#FDE047' : '#E2E8F0'); vd.arista = RGB(enc ? '#A16207' : '#64748B'); vd.emite = enc ? 0.6 : 0;
        });
        d.cuenta[q].visible = FO.vis[q] && apar(q, c.n - 1, c.n, t) > 0.5;
        d.cuenta[q].texto = c.n + (c.n === 1 ? ' foco' : ' focos');
      });
    };
    d.corre = function (anima) {
      var tok = ++FO.corrida;
      if (anima === false || !en3d(api)) { d.pon(TF); esc.pide(); return; }
      d.pon(0); esc.pide();
      reloj(esc, TF, function (t) { if (tok === FO.corrida) d.pon(t); });
    };
    d.corre(false);
    esc.datos = d;
  }
  function fijaF() {
    var api = FIL.figs.focos; if (!api) return;
    FO.t2 = 0; FO.t3 = 0;
    if (api.redibuja2d) api.redibuja2d();
    corre2dF(api);
    if (api.esc && api.esc.datos) api.esc.datos.corre();
  }
  function modoF(m, api) {
    if (!FO.anim[0] && !FO.anim[1]) { if (m === '3d' && api.esc && api.esc.datos) api.esc.datos.corre(false); return; }
    if (m === '2d') { if (api.redibuja2d) api.redibuja2d(); corre2dF(api); } else if (api.esc && api.esc.datos) api.esc.datos.corre();
  }
  function selF(id, api) { if (api.esc) api.esc.pide(); }
  var INFO_V = [
    '<p>El cártel Phoebus, que formaron fabricantes como Osram, Philips y Tungsram, fijó en 1 000 horas la vida de los focos; antes duraban 2 500 horas, y desde 1929 multaba a los fabricantes por los focos que pasaban de 1 500 horas (Wikipedia en inglés, «Phoebus cartel»). La Wikipedia en español dice que los focos «debían durar 1000 horas de media».</p>',
    '<p>Según la Wikipedia en inglés, antes del cártel los focos duraban 2 500 horas. A los miembros también se les prohibió anunciar focos de «larga vida».</p><p>Hay focos que duran mucho más: la bombilla de Livermore, en California, está encendida desde 1901 (Wikipedia en español, «Obsolescencia programada»).</p>'
  ];
  function calculoF() {
    var e = ESC[FO.i], o = '<ol class="fil-pasos2">';
    o += '<li data-k="d"><b>Datos.</b> ' + e.hd + ' horas al día × ' + e.d + ' días × ' + e.a + (e.a === 1 ? ' año' : ' años') + '.</li>';
    o += '<li data-k="f"><b>Fórmula.</b> Horas de luz: H = horas al día × días × años. Focos necesarios: n = H ÷ vida útil, redondeado hacia arriba (el último foco puede quedar a medio usar).</li>';
    o += '<li data-k="c"><b>Cálculo.</b> H = ' + e.hd + ' × ' + e.d + ' × ' + e.a + ' = <b>' + mil(e.H) + '</b> h. ' + VIDAS.map(function (v, q) { var c = cuentas(e, q); return FO.vis[q] ? mil(e.H) + ' ÷ ' + mil(v.L) + ' = ' + f2(e.H / v.L) + ' → <b>' + c.n + '</b>' : '<span class="fil-di__na">' + mil(e.H) + ' ÷ ' + mil(v.L) + ' = ?</span>'; }).join(' · ') + '</li>';
    o += '<li data-k="v"><b>Comprueba.</b> ' + VIDAS.map(function (v, q) { var c = cuentas(e, q); return FO.vis[q] ? c.fund + ' × ' + mil(v.L) + ' + ' + mil(c.resto) + ' = ' + mil(c.fund * v.L + c.resto) + ' h' : '<span class="fil-di__na">pendiente</span>'; }).join(' · ') + '</li>';
    o += '<li data-k="r"><b>Resultado.</b> ' + (FO.vis[0] && FO.vis[1] ? '<span class="fil-fr__res">' + nf(e.n[0]) + ' de 1000 h y ' + e.n[1] + ' de 2500 h: ' + nf(e.n[0] - e.n[1]) + ' más para la misma luz.</span>' : 'Calcula las dos filas.') + '</li>';
    return o + '</ol>';
  }
  function labFocos(el) {
    el.innerHTML = '<div class="fil-pi fil-ar fil-fo"><div class="fil-pi__ops fil-pi__ops--3" role="group" aria-label="Elige un escenario">' +
      ESC.map(function (e, i) { return '<button type="button" class="fil-pi__op" data-e="' + i + '" style="--k:#1D4ED8">Escenario ' + (i + 1) + '</button>'; }).join('') + '</div>' +
      '<p class="fil-ar__preg" aria-live="polite"></p>' +
      VIDAS.map(function (v, q) { return '<label class="fil-hueco"><span>¿Cuántos <b style="color:' + v.tx + '">focos de ' + mil(v.L) + ' h</b> se necesitan?</span><input type="number" inputmode="numeric" min="1" step="1" data-q="' + q + '" aria-label="Focos de ' + v.L + ' horas"></label>'; }).join('') +
      '<div class="fil-pi__acc"><button type="button" class="btn-lab" data-a="comp">Comprobar</button><button type="button" class="btn-lab btn-lab--sec" data-a="reset">Reiniciar</button></div>' +
      '<div class="fil-pi__fb" aria-live="polite"></div><div class="fil-ar__calc" aria-live="polite"></div></div>';
    var preg = el.querySelector('.fil-ar__preg'), fb = el.querySelector('.fil-pi__fb'), calc = el.querySelector('.fil-ar__calc'), ins = el.querySelectorAll('input[data-q]');
    function pinta() {
      var e = ESC[FO.i];
      [].forEach.call(el.querySelectorAll('[data-e]'), function (b) { var on = +b.getAttribute('data-e') === FO.i; b.classList.toggle('bien', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      preg.innerHTML = '<b>Escenario ' + (FO.i + 1) + ':</b> ' + e.txt + '. Primero calcula las horas de luz; después, cuántos focos hacen falta con cada vida útil.';
      [].forEach.call(ins, function (inp) { var q = +inp.getAttribute('data-q'); inp.disabled = FO.vis[q]; if (FO.vis[q]) inp.value = e.n[q]; });
      calc.innerHTML = calculoF();
    }
    function escenario(i) {
      FO.i = i; FO.vis = [false, false]; FO.anim = [false, false]; FO.intentos = 0;
      [].forEach.call(ins, function (inp) { inp.value = ''; inp.classList.remove('mal'); });
      fb.innerHTML = ''; fijaF(); pinta();
    }
    function comprueba() {
      var e = ESC[FO.i], nuevos = [], malos = [], vacios = 0;
      [].forEach.call(ins, function (inp) {
        var q = +inp.getAttribute('data-q'); if (FO.vis[q]) return;
        var v = inp.value.trim(); if (v === '') { vacios++; return; }
        if (+v === e.n[q]) { nuevos.push(q); inp.classList.remove('mal'); } else { malos.push(q); inp.classList.add('mal'); }
      });
      if (!nuevos.length && !malos.length) { fb.innerHTML = vacios ? '<b class="fil-no">Escribe tus respuestas.</b>' : ''; return; }
      FO.intentos += malos.length;
      FO.anim = [false, false]; nuevos.forEach(function (q) { FO.vis[q] = true; FO.anim[q] = true; });
      var msg = '';
      if (nuevos.length) msg += '<b class="fil-ok">✓ Correcto:</b> ' + nuevos.map(function (q) { return nf(e.n[q]) + ' de ' + mil(VIDAS[q].L) + ' h'; }).join(' y ') + '. ';
      if (malos.length) {
        var q0 = malos[0], c = cuentas(e, q0);
        msg += '<b class="fil-no">✗ Aún no' + (malos.length > 1 ? ' en las dos filas' : ' en la fila de ' + mil(VIDAS[q0].L) + ' h') + '.</b> Pista: calcula H = ' + e.hd + ' × ' + e.d + ' × ' + e.a + ' y divide entre la vida útil; si sobra algo, hace falta un foco más' + (c.resto ? '' : ' (aquí no sobra nada)') + '.';
      }
      if (FO.vis[0] && FO.vis[1]) { FO.hechos[FO.i] = FO.intentos === 0; msg += ' ' + nf(e.n[0] - e.n[1]) + ' más con la vida útil de 1000 h. ¿Quién decidió cuánto dura un foco: tú, al comprarlo, o el fabricante?'; }
      fb.innerHTML = msg;
      if (nuevos.length) fijaF();
      pinta();
    }
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-e')) escenario(+b.getAttribute('data-e'));
      else if (b.getAttribute('data-a') === 'comp') comprueba();
      else if (b.getAttribute('data-a') === 'reset') { FO.hechos = {}; escenario(0); }
    });
    el.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && ev.target.matches('input[data-q]')) { ev.preventDefault(); comprueba(); } });
    FIL.labs = FIL.labs || {};
    FIL.labs.focos = { estado: FO, escenarios: ESC, vidas: VIDAS, cuentas: cuentas, escenario: escenario, comprueba: comprueba, pinta: pinta, calculo: calculoF, geo: { g3: G3, g2d: geoF, nmax: NMAX } };
    pinta();
  }

  var CATS4 = [
    { id: 'gen', nombre: 'Desigualdad de género', color: '#BE185D' },
    { id: 'amb', nombre: 'Crisis socioambiental', color: '#15803D' },
    { id: 'par', nombre: 'Participación ciudadana', color: '#1D4ED8' },
    { id: 'tec', nombre: 'Uso de las tecnologías', color: '#6D28D9' }
  ];

  FIL.pagina({
    area: 'FIL', color: '#1D4ED8',
    hero: { pregunta: '¿Crees que ejerces tu libertad cuando compras?', deco: ['ἐλευθερία', '♻', '⚖', '¿?', '%', '∴', 'χρυσός', '≠'] },
    secciones: [
      {
        id: 'problemas', nav: '1. Problemas', apr: 2, titulo: 'Cuatro problemas éticos de nuestro tiempo', color: '#1D4ED8',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: tres preguntas del programa', h: 'Responde en dos o tres renglones cada una: ¿Qué entiendes por libertad? ¿Crees que ejerces tu libertad cuando compras? ¿Consumes más de lo que necesitas? Al terminar la página, vuelve a leer lo que escribiste.' },
          { t: 'p', h: ['La sexta temática del programa, «Problemas éticos de la sociedad contemporánea», cierra el segundo aprendizaje de la unidad: «Comprende los dilemas éticos, bioéticos y socioambientales mediante el análisis crítico de las prácticas sociales de nuestro tiempo».', 'El propósito de la estrategia que sugiere el programa para las temáticas 1.4 a 1.6 nombra cuatro problemas:'] },
          { t: 'cita', txt: 'Conocerá conceptos y principios provenientes de perspectivas éticas, mediante la investigación, discusión y análisis de problemáticas contemporáneas como lo son las desigualdades de género, la crisis socioambiental, la falta de participación ciudadana y el uso de las tecnologías, y los aplicará para construir posturas razonables, afectivas y empáticas en la búsqueda del bien individual y el común.', autor: 'CCH-UNAM', obra: 'Programas de Estudio 2024. Filosofía I-II', ref: 'Filosofía II, unidad 1, estrategia «Consumo responsable, un ejercicio de la libertad»', nota: 'Es el propósito de la estrategia: «Al finalizar la unidad, el alumnado…».' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '♻', tit: 'Crisis socioambiental', tag: 'Sección 2', color: '#15803D', h: 'Comprar, tirar y volver a comprar: la obsolescencia programada, el oro de Caronte y la crítica de María Mies.' },
            { ico: '⚥', tit: 'Desigualdades de género', tag: 'Sección 3', color: '#BE185D', h: 'Simone de Beauvoir, Marta Lamas y lo que dicen las cifras del INEGI sobre el trabajo que no se paga.' },
            { ico: '✋', tit: 'Falta de participación ciudadana', tag: 'Sección 4', color: '#1D4ED8', h: 'Hannah Arendt distingue el poder, que nace de actuar juntos, de la violencia.' },
            { ico: '⌨', tit: 'Uso de las tecnologías', tag: 'Sección 5', color: '#6D28D9', h: 'Quién usa internet en México, qué compra y cómo se fabrica el odio, según Carolin Emcke.' }
          ] },
          { t: 'clasifica', tit: '¿Qué problema es?', h: 'Clasifica cada situación (ejemplos de esta página) según el problema de la lista del programa con el que más se relaciona.', cats: CATS4, items: [
            { txt: 'Un teléfono deja de recibir actualizaciones a los pocos años y hay que comprar otro.', cat: 'amb', por: 'Es la obsolescencia programada: más compras y más residuos (sección 2).' },
            { txt: 'En una casa, una persona hace casi todo el trabajo doméstico y de cuidados sin recibir pago.', cat: 'gen', por: 'Según la ENUT 2024, las mujeres dedican al trabajo no remunerado una proporción mucho mayor de su tiempo de trabajo que los hombres (sección 3).' },
            { txt: 'En una colonia nadie asiste a la asamblea donde se decide qué hacer con el parque.', cat: 'par', por: 'Es falta de participación: para Arendt, el poder nace de actuar en concierto (sección 4).' },
            { txt: 'Un grupo difunde en redes sociales mensajes que presentan a otro grupo como una amenaza.', cat: 'tec', por: 'Emcke sostiene que el odio no es espontáneo: «es fabricado y requiere cierto marco ideológico» (sección 5).' },
            { txt: 'Los residuos electrónicos de un país terminan en los basureros de otro.', cat: 'amb', por: 'El documental <i>Comprar, tirar, comprar</i> muestra residuos electrónicos enviados a Ghana (sección 2).' },
            { txt: 'Una persona no usa internet porque no sabe utilizarlo.', cat: 'tec', por: 'Es la razón más frecuente para no usar internet en la ENDUTIH 2024: 9.5 % (sección 5).' }
          ] }
        ]
      },
      {
        id: 'consumo', nav: '2. Consumo', apr: 2, titulo: 'Comprar, tirar, comprar: libertad y consumo', color: '#15803D',
        bloques: [
          { t: 'p', h: 'La estrategia del programa empieza con el documental <i>Comprar, tirar, comprar</i>, de Cosima Dannoritzer. Según la Wikipedia en español, es una coproducción de Article Z (Francia) y Media 3.14 (Barcelona), cofinanciada por Arte, TVE y Televisió de Catalunya, y trata «sobre obsolescencia programada, es decir, la reducción deliberada de la vida de un producto para incrementar su consumo».' },
          { t: 'nota', k: 'dato', h: '<b>Obsolescencia programada.</b> La Wikipedia en español la define como la determinación o programación del fin de la vida útil de un producto, decidida desde su diseño, de modo que después de un tiempo calculado de antemano se vuelve obsoleto, no funcional o inútil (por ejemplo, porque ya no hay piezas de repuesto) y hay que comprar otro.' },
          { t: 'linea', items: [
            { a: '1901', tit: 'La bombilla de Livermore', color: '#0F766E', h: 'En California hay un foco encendido desde 1901, «la bombilla de luz más duradera del mundo».', tag: 'Wikipedia en español' },
            { a: '1924-25', tit: 'Nace el cártel Phoebus', color: '#B45309', h: 'Fabricantes de focos como Osram, Philips y Tungsram lo constituyen en Ginebra el 15 de enero de 1925 (la Wikipedia en español da como fecha de firma el 23 de diciembre de 1924).', tag: 'Acuerdo' },
            { a: '1 000 h', tit: 'Un estándar más corto', color: '#B45309', h: 'El cártel fija la vida de los focos en 1 000 horas; antes duraban 2 500 (Wikipedia en inglés). Prohíbe a sus miembros anunciar focos de «larga vida».', tag: 'Vida útil' },
            { a: '1929', tit: 'Multas', color: '#C92A2A', h: 'Desde 1929, multa a los fabricantes por los focos que duran más de 1 500 horas.', tag: 'Castigo' },
            { a: '1939', tit: 'Fin', color: '#475569', h: 'Deja de operar con el inicio de la Segunda Guerra Mundial.', tag: 'Wikipedia en inglés' }
          ] },
          { t: 'p', h: 'La figura compara dos repisas para la misma cantidad de luz: focos de 1 000 horas, el estándar del cártel, y de 2 500 horas, lo que duraban antes. Resuelve un escenario en el laboratorio y mira cuántos focos hacen falta; con el interruptor <b>2D | 3D</b> cambias a un modelo que puedes girar.' },
          { t: 'fig', cfg: { id: 'focos', titulo: '¿Cuántos focos para la misma luz?', desc: 'Dos repisas: focos de 1000 horas y de 2500 horas. Para las horas de luz del escenario, cada fila muestra los focos que hacen falta: grises los que ya se fundieron y amarillo el que sigue encendido.', items: VIDAS.map(function (v, q) { return { id: v.id, nombre: v.nombre, color: v.k, info: INFO_V[q] }; }), svg: svgFocos, escena: escenaF, alSeleccionar: selF, alCambiarModo: modoF,
            vista: { yaw: 0.35, pitch: 0.42, dist: 6.4, objetivo: [0, 0.2, 0], distMovil: 7.4, pitchMovil: 0.5, objetivoMovil: [0, 0.2, 0], autoGiro: 0, aspecto: 0.56, aspectoTableta: 0.6, aspectoMovil: 0.8 },
            pie: 'Los escenarios y los focos son recursos de esta página; las vidas útiles de 1000 y 2500 horas son las que da la Wikipedia en inglés para el cártel Phoebus. Cuentas comprobadas con PHP.' } },
          { t: 'lab', tit: 'Laboratorio: ¿cuántos focos?', h: 'Elige un escenario, calcula las horas de luz y escribe cuántos focos se necesitan con cada vida útil. Si aciertas, la fila aparece en la figura, en 2D y en 3D.', init: labFocos },
          { t: 'h', h: '¿Lo valioso realmente lo es? Caronte y el oro' },
          { t: 'p', h: 'El programa propone leer «Caronte o los contempladores», de Luciano de Samosata. Caronte, el barquero que lleva a los muertos, sube con Hermes a mirar desde lo alto la vida de los seres humanos, y se detiene ante una cosa que no entiende:' },
          { t: 'dialogo', tit: 'Caronte y Hermes miran el oro', lineas: [
            ['Caronte', '¡Ah! ¿Así que eso es el oro, esa cosa amarilla y brillante, con un tinte rojizo?'],
            ['Hermes', 'Sí, es la cosa por la que tanto se habla y se pelea.'],
            ['Caronte', 'Pues no le veo ninguna ventaja, salvo que sea una ventaja que pese tanto al cargarlo.'],
            ['Hermes', 'Ah, no sabes de cuántas cosas es responsable: las guerras y las conspiraciones y los robos, los perjurios y los asesinatos…'],
            ['Caronte', '¡Qué tontos deben de ser los hombres, para enamorarse de una cosa de color tan pálido, y de semejante peso!']
          ], ref: 'Luciano, «Caronte o los contempladores». Traducción de esta página a partir de la versión inglesa de H. W. y F. G. Fowler (<i>The Works of Lucian of Samosata</i>, vol. I, Project Gutenberg).' },
          { t: 'cita', txt: 'Todos los hombres son burbujas, grandes o pequeñas, infladas con el aliento de la vida.', autor: 'Luciano de Samosata', obra: 'Caronte o los contempladores', ref: 'Caronte habla', nota: 'Traducción de esta página de la versión inglesa de Fowler. Caronte compara la vida humana con las burbujas que se forman en una cascada.' },
          { t: 'intenta', tit: 'Actividad del programa: el oro de hoy', h: 'El programa pide interpretar la metáfora del oro, la búsqueda de lo que no se necesita, e ilustrar con cinco ejemplos actuales lo que significa el oro para Caronte. Escribe tus cinco ejemplos y, junto a cada uno, un efecto dañino que tenga en el entorno natural.' },
          { t: 'h', h: 'María Mies: el mercado y el consumo' },
          { t: 'p', h: 'El programa pide explicar «la relación entre el mercado y el consumo a partir de la crítica de María Mies» y leer el apartado «Simplicidad voluntaria y liberación del consumidor» del texto «Liberación de los consumidores y consumidoras». Maria Mies (1931-2023) fue una socióloga alemana del feminismo marxista y el ecofeminismo; con Vandana Shiva escribió <i>Ecofeminism</i> (Zed Books, 1993). El programa lo cita en la edición española <i>La praxis del ecofeminismo</i> (Icaria, 1998), cuyo subtítulo es «Biotecnología, consumo, reproducción».' },
          { t: 'nota', k: 'ojo', h: '<b>Lectura en clase.</b> No encontramos una copia accesible del capítulo de Mies, así que esta página no resume su argumento: léelo en el libro y anota con tus palabras qué entiende Mies por «simplicidad voluntaria» y por qué la relaciona con la libertad de quien consume.' },
          { t: 'nota', k: 'tip', h: '<b>Relación con la 1.5.</b> En la estrategia, la lectura de Paul Taylor, <i>La ética del respeto a la naturaleza</i>, sirve para distinguir una ética antropocéntrica de una no antropocéntrica. Su igualitarismo biocéntrico y sus cuatro reglas están en la sección 6 de la temática 1.5.' }
        ]
      },
      {
        id: 'genero', nav: '3. Género', apr: 2, titulo: 'Desigualdades de género', color: '#BE185D',
        bloques: [
          { t: 'p', h: 'La bibliografía del programa incluye <i>El segundo sexo</i>, de Simone de Beauvoir, escrito en 1949. La Wikipedia en español resume su teoría con una frase que llama «muy célebre»:' },
          { t: 'cita', txt: 'No se nace mujer: llega una a serlo.', autor: 'Simone de Beauvoir', obra: 'El segundo sexo', ref: '1949', nota: 'Así la cita la Wikipedia en español, con referencia a la edición de Siglo Veinte (Buenos Aires), p. 13.' },
          { t: 'p', h: 'Para el alumnado, el programa recomienda <i>El género: la construcción cultural de la diferencia sexual</i>, compilado por Marta Lamas (PUEG-UNAM, 1996), antropóloga mexicana nacida en la Ciudad de México en 1947 y catedrática de ciencia política del ITAM. El título dice la idea central: la diferencia sexual se construye culturalmente.' },
          { t: 'h', h: 'El trabajo que no se paga' },
          { t: 'p', h: 'La Encuesta Nacional sobre Uso del Tiempo (ENUT) 2024 del INEGI se levantó del 7 de octubre al 29 de noviembre de 2024 en 32 048 viviendas. Su reporte de resultados reparte el tiempo de trabajo de mujeres y hombres en tres tipos:' },
          { t: 'tabla', cab: ['Tipo de trabajo', 'Mujeres', 'Hombres', 'Nacional'], filas: [
            ['No remunerado doméstico, de cuidados, comunitario y voluntario', '<b style="color:#C92A2A">64.8 %</b>', '<b style="color:#C92A2A">30.9 %</b>', '49.5 %'],
            ['No remunerado de producción para el autoconsumo', '2.0 %', '2.3 %', '2.1 %'],
            ['Para el mercado (incluye buscar empleo y los traslados)', '33.3 %', '66.7 %', '48.4 %']
          ], pie: 'INEGI, ENUT 2024, reporte de resultados, gráfica 1 (porcentajes de 2024). El INEGI advierte que los parciales pueden no sumar 100 por el redondeo: 100.1 en mujeres y 99.9 en hombres (comprobado con PHP).' },
          { t: 'nota', k: 'dato', h: '<b>Lectura de la tabla.</b> De cada 100 horas de trabajo de las mujeres, casi 65 son trabajo no remunerado del hogar, de cuidados, comunitario o voluntario; en los hombres, unas 31. Con el trabajo para el mercado pasa al revés: 33 frente a 67.' },
          { t: 'dialogo', tit: '¿Es un problema ético? (modelo de esta página)', lineas: [
            ['Quien pregunta', 'Si en una familia cada quien elige qué trabajo hace, ¿dónde está el problema ético?'],
            ['Quien responde', 'En que la elección no sale de la nada. Beauvoir diría que «llega una a serlo»: lo que se espera de una mujer se aprende.'],
            ['Quien pregunta', '¿Y los números?'],
            ['Quien responde', 'Según la ENUT 2024, casi dos tercios del tiempo de trabajo de las mujeres no se paga; en los hombres, menos de un tercio. Si casi siempre le toca al mismo grupo, ya no parece una elección individual.']
          ], ref: 'Diálogo de práctica de esta página, a partir de Beauvoir (según la Wikipedia en español) y la ENUT 2024. Los papeles no tienen nombre a propósito.' }
        ]
      },
      {
        id: 'participacion', nav: '4. Participación', apr: 2, titulo: 'Participación ciudadana: poder y violencia', color: '#1D4ED8',
        bloques: [
          { t: 'p', h: 'La bibliografía del programa incluye <i>Sobre la violencia</i>, de Hannah Arendt. El ensayo se publicó primero en <i>The New York Review of Books</i> y luego en el libro <i>Crises of the Republic</i> (1972). Según la Wikipedia en inglés, Arendt rompe con la idea de que el poder viene de la violencia: son fenómenos distintos.' },
          { t: 'cita', txt: 'El poder corresponde a la capacidad humana no solo de actuar, sino de actuar concertadamente.', autor: 'Hannah Arendt', obra: 'Sobre la violencia', ref: 'citada en la Wikipedia en inglés', nota: 'Traducción de esta página del inglés: «Power corresponds to the human ability not just to act but to act in concert».' },
          { t: 'cita', txt: 'El poder y la violencia son opuestos; donde uno domina por completo, el otro está ausente.', autor: 'Hannah Arendt', obra: 'Sobre la violencia', ref: 'citada en la Wikipedia en inglés', nota: 'Traducción de esta página del inglés.' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '✋', tit: 'Poder', tag: 'Arendt', color: '#1D4ED8', h: 'Nace cuando las personas actúan juntas, de común acuerdo. Si nadie participa, no hay poder ciudadano.' },
            { ico: '✊', tit: 'Violencia', tag: 'Arendt', color: '#C92A2A', h: 'No es una forma de poder: donde la violencia domina por completo, el poder está ausente.' }
          ] },
          { t: 'nota', k: 'tip', h: '<b>Para el debate.</b> Si el poder nace de actuar en concierto, la falta de participación no es un asunto privado: deja el espacio común a quien decide solo o a quien usa la violencia. El programa recomienda también, para el alumnado, <i>Persona y democracia</i>, de María Zambrano.' }
        ]
      },
      {
        id: 'tecnologias', nav: '5. Tecnologías', apr: 2, titulo: 'Tecnologías: acceso, consumo y odio', color: '#6D28D9',
        bloques: [
          { t: 'p', h: 'La Encuesta Nacional sobre Disponibilidad y Uso de Tecnologías de la Información en los Hogares (ENDUTIH) 2024, del INEGI y el Instituto Federal de Telecomunicaciones, mide el uso de la tecnología en la población de 6 años y más (comunicado de prensa 57/25, 6 de mayo de 2025):' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '%', tit: '83.1 % usó internet', tag: 'ENDUTIH 2024', color: '#6D28D9', h: 'Entre las personas de zonas rurales, 68.5 %. Los estados con menos hogares conectados fueron Guerrero (58.9 %), Oaxaca (55.5 %) y Chiapas (50.7 %).' },
            { ico: '?', tit: '¿Por qué no?', tag: 'ENDUTIH 2024', color: '#1D4ED8', h: 'Las principales razones para no usar internet: no sabe utilizarlo (9.5 %), no le interesa o no lo necesita (2.8 %) y falta de recursos económicos (1.8 %).' },
            { ico: '🛒', tit: '35.8 % compró en línea', tag: 'ENDUTIH 2024', color: '#15803D', h: 'De las personas usuarias de internet. Lo más comprado: artículos de uso e higiene personal (77.9 %), para el hogar (45.8 %) y alimentos y bebidas (33.0 %).' }
          ] },
          { t: 'p', h: 'La tecnología abre otro problema: lo que circula por ella. Para el alumnado, el programa recomienda <i>Contra el odio</i>, de Carolin Emcke (Taurus, 2017; original alemán de 2016). Según la Wikipedia en español, el ensayo trata de cómo el odio:' },
          { t: 'cita', txt: '…no es la expresión de un sentimiento individual, no es espontáneo, es fabricado y requiere cierto marco ideológico.', autor: 'Carolin Emcke', obra: 'Contra el odio', ref: '2016', nota: 'Citado por la Wikipedia en español, que añade que ese marco «debe ser y es alimentado».' },
          { t: 'nota', k: 'tip', h: '<b>Relación con 1.3 y 1.5.</b> Hans Jonas pide una ética para la civilización tecnológica: que los efectos de nuestras acciones sean compatibles con la permanencia de una vida humana auténtica en la Tierra. Lo viste en las temáticas 1.3 y 1.5.' },
          { t: 'intenta', tit: 'Actividad final: un podcast o un video', h: ['El programa cierra la estrategia con un podcast o un video sobre los conflictos éticos de la libertad, el consumo y el cuidado del medio ambiente. Prepara un guion de un minuto con tres partes: un problema de esta página, un autor que te ayude a pensarlo y una propuesta tuya.', 'Por último, vuelve a leer tus respuestas del principio: ¿sigues pensando lo mismo sobre la libertad cuando compras?'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Consumo', q: '¿Qué es la obsolescencia programada, según la Wikipedia en español?', ops: ['Determinar desde el diseño el fin de la vida útil de un producto, para que haya que comprar otro', 'El desgaste natural de cualquier objeto con el uso', 'Reparar un producto para que dure más', 'Comprar solo lo que se necesita'], ok: 0,
          porOps: ['Exacto: el fin de la vida útil se programa desde el diseño.', 'No: el desgaste natural no se programa.', 'Es lo contrario.', 'Eso se parece más a la «simplicidad voluntaria» que estudia Mies.'],
          pasos: [['Definición:', 'la determinación o programación del fin de la vida útil de un producto, de modo que se vuelva obsoleto tras un tiempo calculado de antemano.']] },
        { t: 'opcion', tema: 'Cálculo', q: 'Un foco se usa 5 horas al día durante 1 año (365 días). Si dura 1000 horas, ¿cuántos focos se necesitan?', ops: ['2', '1', '3', '5'], ok: 0,
          porOps: ['Exacto: 5 × 365 = 1825 h; 1825 ÷ 1000 = 1.825, y hacia arriba son 2 focos.', 'Un foco solo da 1000 h y se necesitan 1825.', 'Con 2 focos ya hay 2000 h, más que 1825.', 'Confundiste las horas al día con los focos.'],
          pasos: [['Horas de luz:', '5 × 365 = 1825 h.'], ['Focos:', '1825 ÷ 1000 = 1.825 → redondeo hacia arriba: 2.'], ['Comprueba:', '1 × 1000 + 825 = 1825 h.']] },
        { t: 'vf', tema: 'Phoebus', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'El cártel Phoebus fijó en 1000 horas la vida de los focos.', v: true, por: 'Así lo dicen las Wikipedias en inglés y en español.' },
          { txt: 'El cártel premiaba a los fabricantes cuyos focos duraban más de 1500 horas.', v: false, por: 'Al contrario: desde 1929 los multaba.' },
          { txt: 'Los miembros del cártel podían anunciar sus focos como de «larga vida».', v: false, por: 'Se les prohibió (Wikipedia en inglés).' },
          { txt: 'Hay un foco en Livermore, California, encendido desde 1901.', v: true, por: 'Lo menciona la Wikipedia en español como «la bombilla de luz más duradera del mundo».' }
        ], pasos: [['Recuerda:', '1000 h, multas desde 1929 por encima de 1500 h, sin anuncios de «larga vida».']] },
        { t: 'opcion', tema: 'Luciano', q: 'En «Caronte o los contempladores», ¿qué ventaja le ve Caronte al oro?', ops: ['Ninguna, salvo que pesa mucho al cargarlo', 'Que es más útil que el cobre', 'Que hace felices a los hombres', 'Que evita las guerras'], ok: 0,
          porOps: ['Exacto: lo dice con ironía; Hermes le recuerda las guerras, robos y asesinatos que causa.', 'Caronte cobra en cobre y no le ve ventaja al oro.', 'Caronte piensa lo contrario: le parecen tontos quienes lo aman.', 'Hermes dice que el oro es responsable de las guerras.'],
          pasos: [['Fuente:', 'Luciano, trad. inglesa de Fowler (Project Gutenberg); traducción de esta página.']] },
        { t: 'completa', tema: 'Autores', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Beauvoir: «No se nace mujer: llega una a ______».', r: ['serlo'] },
          { l: 'Arendt: el poder corresponde a la capacidad humana no solo de actuar, sino de actuar ______.', r: ['concertadamente', 'juntos', 'en concierto'] },
          { l: 'Emcke: el odio no es espontáneo, es ______ y requiere cierto marco ideológico.', r: ['fabricado'] }
        ], pasos: [['Beauvoir:', '<i>El segundo sexo</i> (1949).'], ['Arendt:', '«to act in concert».'], ['Emcke:', '<i>Contra el odio</i> (2016).']] },
        { t: 'relaciona', tema: 'Autores', q: 'Relaciona cada autor o autora con su idea.', pares: [['Luciano', 'El oro no tiene ventaja alguna y causa guerras y asesinatos'], ['Beauvoir', 'No se nace mujer: llega una a serlo'], ['Arendt', 'El poder y la violencia son opuestos'], ['Emcke', 'El odio es fabricado']],
          pasos: [['Pista:', 'Caronte (Luciano), <i>El segundo sexo</i> (Beauvoir), <i>Sobre la violencia</i> (Arendt), <i>Contra el odio</i> (Emcke).']] },
        { t: 'opcion', tema: 'Datos', q: 'Según la ENUT 2024, ¿qué parte del tiempo de trabajo de las mujeres es trabajo no remunerado doméstico, de cuidados, comunitario y voluntario?', ops: ['64.8 %', '30.9 %', '33.3 %', '49.5 %'], ok: 0,
          porOps: ['Exacto (gráfica 1 del reporte de resultados).', 'Ese es el de los hombres.', 'Ese es el trabajo para el mercado de las mujeres.', 'Ese es el promedio nacional.'],
          pasos: [['Tabla:', 'mujeres 64.8 %, hombres 30.9 %, nacional 49.5 %.']] },
        { t: 'clasifica', tema: 'Problemas', q: 'Clasifica cada situación según el problema con el que más se relaciona.', cats: CATS4, items: [
          { txt: 'Un aparato se diseña para dejar de funcionar al poco tiempo.', cat: 'amb' },
          { txt: 'El cuidado de las personas enfermas de una familia recae casi siempre en las mujeres.', cat: 'gen' },
          { txt: 'Casi nadie vota en la elección de representantes de un grupo escolar.', cat: 'par' },
          { txt: 'Se comparten en redes noticias falsas que alimentan el odio contra un grupo.', cat: 'tec' }
        ], pasos: [['Pregunta clave:', '¿trata del consumo y la naturaleza, del género, de actuar juntos o de lo que hacemos con la tecnología?']] },
        { t: 'abierta', tema: 'Debate', q: 'Responde la pregunta del debate que propone el programa: ¿crees que ejerces tu libertad cuando compras? Usa al menos dos fuentes de esta página.', criterios: ['Tomé una postura clara (sí, no o en parte) y la expliqué.', 'Usé un dato o un caso verificable (el cártel Phoebus, la ENDUTIH 2024 o el cálculo de los focos).', 'Usé una idea filosófica (Luciano, Mies, Arendt o Jonas) con precisión.', 'Propuse una práctica concreta de consumo responsable.'],
          por: 'Respuesta modelo: «Solo en parte. Elijo entre lo que hay en la tienda, pero no decidí cuánto dura un foco: el cártel Phoebus fijó en 1000 horas lo que antes duraba 2500, y prohibió anunciar focos de larga vida. Con 6 horas diarias durante 5 años necesitaría 11 focos en vez de 5. Caronte se reiría de nosotros como de quienes aman el oro: buscamos lo que no necesitamos. Para ejercer más mi libertad, preguntaría antes de comprar cuánto dura y si se puede reparar, y compraría menos».' }
      ]
    },
    glosario: [
      ['Obsolescencia programada', 'Determinación o programación, desde el diseño, del fin de la vida útil de un producto, para que tras un tiempo calculado de antemano haya que comprar otro.', 'Wikipedia, «Obsolescencia programada»'],
      ['Cártel Phoebus', 'Acuerdo de fabricantes de focos (1924-1925 a 1939) que fijó su vida útil en 1000 horas y multaba los focos que duraban más.', 'Wikipedia, «Phoebus cartel»'],
      ['Vida útil', 'Tiempo que un producto funciona; en el laboratorio, las horas que dura un foco.', 'Esta página'],
      ['Consumo responsable', 'Título de la estrategia del programa para las temáticas 1.4 a 1.6: el consumo como «un ejercicio de la libertad».', 'Programa 2024'],
      ['Simplicidad voluntaria', 'Apartado del texto de María Mies que el programa pide leer, junto con la «liberación del consumidor».', 'Programa 2024'],
      ['Ecofeminismo', 'Campo de Maria Mies y Vandana Shiva, autoras de Ecofeminism (1993).', 'Wikipedia, «Maria Mies»'],
      ['Ética antropocéntrica y no antropocéntrica', 'Distinción que la estrategia del programa pide trabajar con la lectura de Paul Taylor.', 'Programa 2024'],
      ['Género', 'En el título del libro compilado por Marta Lamas: la construcción cultural de la diferencia sexual.', 'Lamas (comp.), 1996'],
      ['Trabajo no remunerado', 'Trabajo doméstico, de cuidados, comunitario y voluntario, o de producción para el autoconsumo, por el que no se recibe pago.', 'INEGI, ENUT 2024'],
      ['Poder (Arendt)', 'Capacidad humana no solo de actuar, sino de actuar concertadamente.', 'Arendt, Sobre la violencia'],
      ['Violencia (Arendt)', 'Lo opuesto al poder: donde una domina por completo, el otro está ausente.', 'Arendt, Sobre la violencia'],
      ['Participación ciudadana', 'Actuar con otras personas en los asuntos comunes; el programa nombra su falta como un problema contemporáneo.', 'Programa 2024'],
      ['Odio fabricado', 'Idea de Emcke: el odio no es espontáneo ni individual, sino fabricado, y requiere un marco ideológico.', 'Emcke, Contra el odio']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (2024). <a href="https://www.cch.unam.mx/sites/default/files/programas2024/Filosofia_I_y_II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio 2024. Área Histórico-Social. Filosofía I-II</i></a> (Filosofía II, unidad 1: aprendizaje 2, temática «Problemas éticos de la sociedad contemporánea», estrategia «Consumo responsable, un ejercicio de la libertad» y bibliografía).',
      'Wikipedia en español: <a href="https://es.wikipedia.org/wiki/Comprar,_tirar,_comprar" target="_blank" rel="noopener">«Comprar, tirar, comprar»</a>, <a href="https://es.wikipedia.org/wiki/Obsolescencia_programada" target="_blank" rel="noopener">«Obsolescencia programada»</a> y <a href="https://es.wikipedia.org/wiki/C%C3%A1rtel_Phoebus" target="_blank" rel="noopener">«Cártel Phoebus»</a>.',
      'Wikipedia en inglés: <a href="https://en.wikipedia.org/wiki/Phoebus_cartel" target="_blank" rel="noopener">«Phoebus cartel»</a>.',
      'Luciano de Samosata. «Charon, or the Inspectors», en <i>The Works of Lucian of Samosata</i>, vol. I, trad. de H. W. Fowler y F. G. Fowler. <a href="https://www.gutenberg.org/ebooks/6327" target="_blank" rel="noopener">Project Gutenberg, eBook 6327</a>. En el programa: «Caronte o los contempladores», en <i>Obras II</i>, Gredos.',
      'Wikipedia: <a href="https://es.wikipedia.org/wiki/Maria_Mies" target="_blank" rel="noopener">«Maria Mies»</a> (español) y <a href="https://en.wikipedia.org/wiki/Maria_Mies" target="_blank" rel="noopener">«Maria Mies»</a> (inglés). En el programa: Mies, M. y Shiva, V. (1998). <i>La praxis del ecofeminismo</i>. Icaria Antrazyt.',
      'Wikipedia en español: <a href="https://es.wikipedia.org/wiki/El_segundo_sexo" target="_blank" rel="noopener">«El segundo sexo»</a> y <a href="https://es.wikipedia.org/wiki/Marta_Lamas" target="_blank" rel="noopener">«Marta Lamas»</a>. En el programa: Lamas, M. (comp.) (1996). <i>El género: la construcción cultural de la diferencia sexual</i>. PUEG-UNAM.',
      'INEGI. <a href="https://www.inegi.org.mx/contenidos/saladeprensa/boletines/2025/enut/ENUT2024_RR.pdf" target="_blank" rel="noopener">Encuesta Nacional sobre Uso del Tiempo (ENUT) 2024. Reporte de resultados</a> (ficha metodológica y gráfica 1).',
      'INEGI. <a href="https://www.inegi.org.mx/contenidos/saladeprensa/boletines/2025/ENDUTIH/ENDUTIH_24.pdf" target="_blank" rel="noopener">Comunicado de prensa 57/25: ENDUTIH 2024</a>, 6 de mayo de 2025.',
      'Wikipedia en inglés: <a href="https://en.wikipedia.org/wiki/Crises_of_the_Republic" target="_blank" rel="noopener">«Crises of the Republic»</a> (Arendt, «On Violence»). En el programa: Arendt, H. (2010). <i>Sobre la violencia</i>. Alianza.',
      'Wikipedia en español: <a href="https://es.wikipedia.org/wiki/Carolin_Emcke" target="_blank" rel="noopener">«Carolin Emcke»</a>. En el programa: Emcke, C. (2017). <i>Contra el odio</i>. Taurus.'
    ]
  });
})();
