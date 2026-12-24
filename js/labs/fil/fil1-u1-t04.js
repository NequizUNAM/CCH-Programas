/* FIL1-U1-T04 · 1.4 Estética de la existencia: el cuidado de sí, la alteridad y el arte de vivir (verificación 120)
   HERO: Sócrates · Epicuro · Séneca · Epicteto · Marco Aurelio · Hierocles · Nietzsche · Foucault
   Fuentes comprobadas (sin inventar): Platón, Apología 29d-30b (trad. Fowler, Perseus) y Alcibíades I 127e y 129a (trad. Lamb, Perseus);
   Epicuro, Carta a Meneceo (Diógenes Laercio X 122, trad. Yonge, Gutenberg 57342); Epicteto, Manual 1, 5 y 8 (trad. Higginson, Gutenberg 45109);
   Marco Aurelio, Meditaciones IV 3, V 20 y VIII 48 (trad. Long, Gutenberg 15877); Séneca, De ira III 43, 5 (The Latin Library);
   Hierocles (fragmento conservado por Estobeo) en «Hierocles (Stoic)», Wikipedia; SEP «Stoicism» §4.5-4.6, «Cosmopolitanism» (Diógenes Laercio VI 63),
   «Epictetus», «Epicurus», «Socrates», «Seneca», «Marcus Aurelius», «Friedrich Nietzsche» y «Michel Foucault» (Gutting y Oksala);
   Nietzsche, La gaya ciencia §290 (trad. Common, Gutenberg 52881) y Así habló Zaratustra IV, «La ofrenda de la miel» (Gutenberg 1998);
   «The Hermeneutics of the Subject» y «Pierre Hadot» (Wikipedia); Nussbaum, Cultivating Humanity (Harvard University Press).
   Programa: edición 2024 (temática 1.4; Foucault, Hermenéutica del sujeto, y Nussbaum en la bibliografía de la unidad); bibliografía del tema en la edición anterior del portal del CCH, donde aparece como Tema 3 (Foucault, Hadot, Nietzsche y Nussbaum). */
(function () {
  'use strict';
  var T = FIL.svgTexto;
  var RMQ = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ---------- Figura 1: la ciudadela interior (Epicteto, Manual 1; Marco Aurelio VIII 48) ---------- */
  var DENTRO = '#0F766E', FUERA = '#C2410C';
  var CIUDADELA = [
    { id: 'opinion', nombre: 'Opinión', lado: 'd', color: '#0F766E', info: '<p><b>Depende de nosotros.</b> Es el juicio con el que interpretamos lo que pasa. Epicteto insiste en ella: «no nos perturban las cosas, sino las opiniones que tenemos sobre las cosas» (<i>Manual</i> 5).</p>' },
    { id: 'proposito', nombre: 'Propósito', lado: 'd', color: '#0E7490', info: '<p><b>Depende de nosotros.</b> Es aquello que nos proponemos hacer: el impulso a actuar que nace de nuestra decisión.</p>' },
    { id: 'deseo', nombre: 'Deseo', lado: 'd', color: '#047857', info: '<p><b>Depende de nosotros.</b> Lo que buscamos. Epicteto pide aprender a desear bien: «no pidas que las cosas sucedan como quieres; quiere que sucedan como suceden, y te irá bien» (<i>Manual</i> 8).</p>' },
    { id: 'aversion', nombre: 'Aversión', lado: 'd', color: '#115E59', info: '<p><b>Depende de nosotros.</b> Lo que rechazamos o evitamos. Junto con la opinión, el propósito y el deseo, forma lo que Epicteto llama, «en una palabra», todo lo que es obra nuestra.</p>' },
    { id: 'cuerpo', nombre: 'Cuerpo', lado: 'f', color: '#C2410C', info: '<p><b>No depende de nosotros</b>, según el <i>Manual</i> 1. Podemos cuidarlo, pero no controlar por completo lo que le ocurra.</p>' },
    { id: 'bienes', nombre: 'Bienes', lado: 'f', color: '#B45309', info: '<p><b>No depende de nosotros.</b> Las posesiones pueden perderse o ser robadas: Epicteto las cuenta entre lo que es «débil, dependiente, sujeto a estorbo y ajeno».</p>' },
    { id: 'reputacion', nombre: 'Reputación', lado: 'f', color: '#BE123C', info: '<p><b>No depende de nosotros.</b> Lo que los demás piensan de nosotros es obra de ellos, no nuestra.</p>' },
    { id: 'cargos', nombre: 'Cargos', lado: 'f', color: '#9A3412', info: '<p><b>No depende de nosotros.</b> Los puestos y los honores públicos los dan o los quitan otros.</p>' }
  ];
  function svgCiudadela(api) {
    var m = !!(api && api.movil), s;
    var cx = m ? 180 : 360, cy = m ? 262 : 210, R = m ? 118 : 136, gw = m ? 14 : 18;
    var dIn = m ? [[-48, -26], [48, -26], [-48, 26], [48, 26]] : [[-60, -28], [60, -28], [-60, 28], [60, 28]], wIn = m ? 88 : 106, hIn = m ? 38 : 42;
    var fuera = m ? [[95, 64], [265, 64], [95, 458], [265, 458]] : [[96, 82], [624, 82], [96, 338], [624, 338]], wF = m ? 150 : 160, hF = m ? 46 : 54;
    s = '<svg viewBox="0 0 ' + (m ? '360 528' : '720 420') + '" role="group" aria-label="La ciudadela interior: dentro de la muralla, lo que depende de nosotros (opinión, propósito, deseo y aversión); fuera, lo que no depende (cuerpo, bienes, reputación y cargos)">';
    s += '<rect x="0" y="0" width="' + (m ? 360 : 720) + '" height="' + (m ? 528 : 420) + '" rx="14" fill="#F5F5F4"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R - gw / 2) + '" fill="#ECFDF5"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#78716C" stroke-width="' + gw + '"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R + gw / 2 - 3) + '" fill="none" stroke="#A8A29E" stroke-width="6" stroke-dasharray="12 9"/>';
    s += T(cx, cy - (m ? 72 : 84), 'Depende de mí', { s: m ? 15 : 16, c: '#115E59' });
    s += T(cx, m ? 512 : 404, 'No depende de mí', { s: m ? 15 : 16, c: '#9A3412' });
    CIUDADELA.forEach(function (it, i) {
      var x, y, w, h;
      if (it.lado === 'd') { x = cx + dIn[i][0]; y = cy + dIn[i][1]; w = wIn; h = hIn; }
      else { x = fuera[i - 4][0]; y = fuera[i - 4][1]; w = wF; h = hF; }
      s += '<g data-id="' + it.id + '"><rect x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="' + (it.lado === 'd' ? 19 : 12) + '" fill="' + it.color + '"/>' +
        T(x, y + (m ? 5 : 6), it.nombre, { s: m ? 14 : 16, c: '#FFFFFF' }) + '</g>';
    });
    return s + '</svg>';
  }
  function escenaCiudadela(esc, M) {
    esc.agrega(M.cilindro(4.1, 4.1, 0.06, 56, { color: '#E7E5E4', alfa: 0.85, pos: [0, -0.03, 0], selec: false, capa: -1 }));
    esc.agrega(M.cilindro(1.52, 1.52, 0.06, 48, { color: '#CCFBF1', pos: [0, 0.03, 0], selec: false, capa: -1 }));
    esc.agrega(M.anillo(1.55, 1.85, 0.72, 64, { color: '#A8A29E', pos: [0, 0.36, 0], selec: false }));
    for (var k = 0; k < 18; k++) {
      var a = k * 2 * Math.PI / 18;
      esc.agrega(M.caja(0.2, 0.22, 0.24, { color: '#8A817C', pos: [1.7 * Math.cos(a), 0.83, 1.7 * Math.sin(a)], rot: [0, -a, 0], selec: false }));
    }
    var piezas = {}, gemas = [];
    CIUDADELA.forEach(function (it, i) {
      var o;
      if (it.lado === 'd') {
        var ad = Math.PI / 4 + i * Math.PI / 2, rd = 0.78;
        var gm = M.poliedro('octa', 0.3, { id: it.id, color: it.color, arista: '#134E4A' });
        o = M.grupo([gm], { id: it.id, pos: [rd * Math.cos(ad), 0.55, rd * Math.sin(ad)], etiqueta: it.nombre, etqPos: [0, 0.5, 0], etqColor: it.color });
        gemas.push(gm);
      } else {
        var af = (i - 4) * Math.PI / 2, rf = 3.0;
        o = M.caja(0.62, 0.62, 0.62, { id: it.id, color: it.color, pos: [rf * Math.cos(af), 0.31, rf * Math.sin(af)], rot: [0, af, 0], etiqueta: it.nombre, etqPos: [0, 0.62, 0], etqColor: it.color });
      }
      esc.agrega(o); piezas[it.id] = o;
    });
    esc.cada(function (t, dt) { gemas.forEach(function (g, i) { g.rot[1] += dt * (0.5 + 0.08 * i); }); });
    esc.datos = { piezas: piezas };
  }
  function selCiudadela(id, api) {
    var e = api.esc; if (!e || !e.datos) return;
    Object.keys(e.datos.piezas).forEach(function (k) { e.anima(e.datos.piezas[k], { esc: k === id ? 1.3 : 1 }, 420); });
  }

  /* ---------- Figura 2: los círculos de Hierocles (Estobeo) y el ejercicio de atraerlos al centro ---------- */
  var CIRCULOS = [
    { id: 'mente', nombre: 'Mente', color: '#9A4A00', info: '<p>El <b>primer círculo</b> es la propia mente: el centro desde el que cada quien se relaciona con todo lo demás. Para los estoicos, el cuidado de sí comienza aquí, con nuestros juicios y decisiones.</p>' },
    { id: 'familia', nombre: 'Familia inmediata', color: '#C2410C', info: '<p>El círculo que rodea a la mente. <b>Para pensar:</b> ¿quiénes forman este círculo en tu vida?</p>' },
    { id: 'extendida', nombre: 'Familia extendida', color: '#B45309', info: '<p>El tercer círculo: la familia extendida. <b>Para pensar:</b> ¿a quiénes de este círculo ves como si fueran de tu familia inmediata?</p>' },
    { id: 'local', nombre: 'Comunidad local', color: '#15803D', info: '<p>El cuarto círculo: la comunidad local (en tu caso, por ejemplo, tu colonia o tu plantel).</p>' },
    { id: 'vecinos', nombre: 'Pueblos vecinos', color: '#0F766E', info: '<p>El quinto círculo: la comunidad de los pueblos y ciudades vecinos.</p>' },
    { id: 'pais', nombre: 'País', color: '#1565C0', info: '<p>El sexto círculo: el propio país, es decir, quienes comparten con nosotros la ciudadanía.</p>' },
    { id: 'humanidad', nombre: 'Humanidad', color: '#6D28D9', info: '<p>El círculo más amplio para Hierocles: <b>todo el género humano</b>. Es la idea estoica de la <i>cosmópolis</i>: por compartir la razón, todos los seres humanos forman una sola ciudad universal (Marco Aurelio, <i>Meditaciones</i> IV 4; SEP, «Stoicism», §4.5).</p>' },
    { id: 'ambiente', nombre: 'Medio ambiente*', color: '#4D7C0F', info: '<p><b>No aparece en Hierocles.</b> Los estoicos contemporáneos Kai Whiting y Leonidas Konstantakos proponen añadir este círculo para expresar el deber de cuidado hacia el ambiente (<i>Being Better: Stoicism for a World Worth Living In</i>). Por eso se dibuja punteado.</p>' }
  ];
  var CC = 0.45, EST = { f: 0 }; /* f: 0 = los círculos como los describe Hierocles; 1 = atraídos hacia el centro (separación al 55 %) */
  function g2(m) { return m ? { cx: 180, cy: 186, r0: 26, paso: 22, ancho: 20 } : { cx: 232, cy: 222, r0: 30, paso: 26, ancho: 24 }; }
  function anillo2(g, k, f) { var r1 = g.r0 + 2 + g.ancho / 2, s = 1 - CC * f; return { r: r1 + (k - 1) * g.paso * s, w: g.ancho * s }; }
  function num2(g, k, f) { var a = anillo2(g, k, f), th = -62 * Math.PI / 180; return { x: g.cx + a.r * Math.cos(th), y: g.cy + a.r * Math.sin(th) + 4.5, op: Math.max(0, 1 - 2.2 * f) }; }
  function svgCirculos(api) {
    var m = !!(api && api.movil), g = g2(m), f = EST.f, s;
    s = '<svg viewBox="0 0 ' + (m ? '360 548' : '720 444') + '" role="group" aria-label="Los círculos de Hierocles: la mente al centro y, alrededor, la familia inmediata, la familia extendida, la comunidad local, los pueblos vecinos, el país y la humanidad; un octavo círculo punteado, el medio ambiente, es una propuesta actual">';
    CIRCULOS.forEach(function (it, i) {
      var x, y, amb = it.id === 'ambiente';
      s += '<g data-id="' + it.id + '">';
      if (i === 0) s += '<circle cx="' + g.cx + '" cy="' + g.cy + '" r="' + g.r0 + '" fill="' + it.color + '"/>' + T(g.cx, g.cy + 5, 'Mente', { s: 15, c: '#FFFFFF' });
      else {
        var a = anillo2(g, i, f), n = num2(g, i, f);
        s += '<circle data-k="' + i + '" cx="' + g.cx + '" cy="' + g.cy + '" r="' + a.r.toFixed(1) + '" fill="none" stroke="' + it.color + '" stroke-width="' + a.w.toFixed(1) + '"' + (amb ? ' stroke-dasharray="10 5" stroke-opacity=".85"' : '') + '/>' +
          T(n.x.toFixed(1), n.y.toFixed(1), String(i + 1), { s: 14, c: '#FFFFFF', extra: ' data-n="' + i + '" opacity="' + n.op.toFixed(2) + '"' });
      }
      if (m) { x = i < 4 ? 6 : 182; y = 394 + (i % 4) * 36; } else { x = 466; y = 50 + i * 46; }
      var xs = x + (m ? 11 : 12), xt = x + (m ? 27 : 32);
      s += '<rect x="' + (x - 3) + '" y="' + (y - 21) + '" width="' + (m ? 172 : 250) + '" height="' + (m ? 32 : (amb ? 62 : 40)) + '" rx="8" fill="#FFFFFF" fill-opacity="0"/>' +
        '<circle cx="' + xs + '" cy="' + (y - 5) + '" r="' + (m ? 11 : 12) + '" fill="' + it.color + '"' + (amb ? ' stroke="#365314" stroke-width="2" stroke-dasharray="4 3"' : '') + '/>' +
        T(xs, y, String(i + 1), { s: 14, c: '#FFFFFF' }) + T(xt, y, m ? it.nombre : it.nombre.replace('*', ''), { s: m ? 15 : 17, c: it.color, a: 'start' });
      if (amb && !m) s += T(xt, y + 19, 'propuesta actual;', { s: 14, w: 600, c: '#475569', a: 'start' }) + T(xt, y + 36, 'no es de Hierocles', { s: 14, w: 600, c: '#475569', a: 'start' });
      s += '</g>';
    });
    if (m) s += T(6, 536, '* Propuesta actual; no es de Hierocles.', { s: 14, w: 600, c: '#475569', a: 'start' });
    return s + '</svg>';
  }
  /* En 3D los anillos son terrazas: más altas cuanto más cerca del centro. Atraerlos los acerca (separación × (1 − 0.45 f)) y empareja sus alturas */
  function fijaAnillos(d, f) {
    var s = 1 - CC * f;
    d.anillos.forEach(function (A) {
      var h = A.h + (d.hMax - A.h) * 0.75 * f;
      A.m.verts.forEach(function (v, i) {
        var b = A.base[i], rho = d.r1 + (b.rho - d.r1) * s;
        v[0] = b.ux * rho; v[2] = b.uz * rho; v[1] = b.top ? h : 0;
      });
      var rl = d.r1 + (A.rl - d.r1) * s;
      A.m.etqPos[0] = Math.cos(A.ang) * rl; A.m.etqPos[1] = h + 0.06; A.m.etqPos[2] = Math.sin(A.ang) * rl;
    });
  }
  function escenaCirculos(esc, M) {
    var r1 = 0.5, paso = 0.47, ancho = 0.38, hs = [0.9, 0.77, 0.64, 0.51, 0.38, 0.25, 0.12];
    esc.agrega(M.cilindro(3.95, 3.95, 0.06, 64, { color: '#E2E8F0', alfa: 0.8, pos: [0, -0.03, 0], selec: false, capa: -1 }));
    var d = { r1: r1, hMax: hs[0], anillos: [], piezas: {}, f: EST.f, meta: EST.f };
    var mente = M.cilindro(0.42, 0.42, 1.05, 36, { id: 'mente', color: CIRCULOS[0].color, pos: [0, 0.525, 0], etiqueta: 'Mente', etqPos: [0, 0.66, 0], etqColor: CIRCULOS[0].color });
    esc.agrega(mente); d.piezas.mente = { ob: mente, y: 0.525 };
    CIRCULOS.slice(1).forEach(function (it, j) {
      var a = r1 + j * paso, b = a + ancho;
      var ma = M.anillo(a, b, hs[j], 72, { id: it.id, color: it.color, alfa: it.id === 'ambiente' ? 0.62 : 1, etiqueta: it.nombre.replace('*', ''), etqColor: it.color });
      var base = ma.verts.map(function (v) { var rho = Math.sqrt(v[0] * v[0] + v[2] * v[2]) || 1; return { rho: rho, ux: v[0] / rho, uz: v[2] / rho, top: v[1] > 0 }; });
      ma.etqPos = [0, 0, 0];
      d.anillos.push({ m: ma, base: base, h: hs[j], rl: (a + b) / 2, ang: 0.35 + j * 0.9 });
      d.piezas[it.id] = { ob: ma, y: 0 };
      esc.agrega(ma);
    });
    fijaAnillos(d, d.f);
    esc.cada(function (t, dt) {
      if (Math.abs(d.meta - d.f) < 1e-3) return;
      d.f += (d.meta - d.f) * Math.min(1, dt * 5);
      if (Math.abs(d.meta - d.f) < 2e-3) d.f = d.meta;
      fijaAnillos(d, d.f);
    });
    esc.datos = d;
  }
  function selCirculos(id, api) {
    var e = api.esc; if (!e || !e.datos) return;
    var P = e.datos.piezas;
    Object.keys(P).forEach(function (k) { e.anima(P[k].ob, { pos: [0, P[k].y + (k === id ? 0.22 : 0), 0] }, 420); });
  }
  /* Laboratorio: atraer los círculos hacia el centro (mueve la figura 2D y la 3D a la vez) */
  function labCirculos(el) {
    el.innerHTML = '<div class="fil-hi"><div class="fil-hi__fila"><label for="fil-hi-r">Atraer los círculos hacia el centro</label><output id="fil-hi-o" for="fil-hi-r">0 %</output></div>' +
      '<input type="range" id="fil-hi-r" class="fil-hi__r" min="0" max="100" step="5" value="0">' +
      '<div class="fil-hi__btns"><button type="button" class="btn-lab" data-a="1">Atraer hacia el centro</button><button type="button" class="btn-lab btn-lab--sec" data-a="0">Restablecer</button></div>' +
      '<p class="fil-hi__msg" aria-live="polite"></p></div>';
    var r = el.querySelector('.fil-hi__r'), o = el.querySelector('output'), msg = el.querySelector('.fil-hi__msg'), tw = 0;
    function aplica(f, suave) {
      EST.f = f; r.value = Math.round(f * 100); o.textContent = Math.round(f * 100) + ' %';
      var api = FIL.figs.circulos;
      if (api) {
        var svg = api.fig.querySelector('.f23__2d svg'), g = g2(api.movil);
        if (svg) {
          [].forEach.call(svg.querySelectorAll('circle[data-k]'), function (c) { var a = anillo2(g, +c.getAttribute('data-k'), f); c.setAttribute('r', a.r.toFixed(1)); c.setAttribute('stroke-width', a.w.toFixed(1)); });
          [].forEach.call(svg.querySelectorAll('text[data-n]'), function (t) { var n = num2(g, +t.getAttribute('data-n'), f); t.setAttribute('x', n.x.toFixed(1)); t.setAttribute('y', n.y.toFixed(1)); t.setAttribute('opacity', n.op.toFixed(2)); });
        }
        var e = api.esc;
        if (e && e.datos) { e.datos.meta = f; if (!suave || RMQ) { e.datos.f = f; fijaAnillos(e.datos, f); } e.pide(); }
      }
      var p = Math.round(100 * (1 - CC * f));
      msg.className = 'fil-hi__msg' + (f >= 1 ? ' ok' : '');
      msg.innerHTML = (f <= 0 ? 'Así describe Hierocles a cada persona: la mente al centro y, alrededor, círculos cada vez más amplios. Sin ejercicio, los de afuera quedan lejos de nuestra preocupación.' :
        f >= 1 ? '✓ Círculos atraídos. La tarea que propone Hierocles es llevar a las personas de los círculos exteriores a los interiores, hasta que todos los seres humanos formen parte de nuestra preocupación.' :
          'Vas atrayendo los círculos: los de afuera se acercan al centro.') +
        ' <span class="fil-hi__dato">Separación entre los círculos: <b class="fil-hi__n">' + p + ' %</b> de la original.</span>';
    }
    function anima(meta) {
      cancelAnimationFrame(tw);
      var f0 = EST.f; if (RMQ || f0 === meta) { aplica(meta, false); return; }
      var t0 = performance.now(), ms = 900;
      (function paso(t) { var u = Math.min(1, (t - t0) / ms), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; aplica(f0 + (meta - f0) * e, true); if (u < 1) tw = requestAnimationFrame(paso); })(t0);
    }
    r.addEventListener('input', function () { cancelAnimationFrame(tw); aplica(+r.value / 100, true); });
    el.addEventListener('click', function (ev) { var b = ev.target.closest('button[data-a]'); if (b) anima(+b.getAttribute('data-a')); });
    aplica(EST.f, false);
  }

  /* ---------- Clasificador: ¿depende de mí? (Epicteto, Manual 1) ---------- */
  var CATS = [{ id: 'mio', nombre: 'Depende de mí', color: DENTRO }, { id: 'nomio', nombre: 'No depende de mí', color: FUERA }];

  FIL.pagina({
    area: 'FIL', color: '#9A4A00',
    hero: { pregunta: '¿Qué significa cuidar de uno mismo, y por qué ese cuidado incluye a los demás?', deco: ['ἐπιμέλεια', 'γνῶθι σεαυτόν', 'ἄσκησις', 'βίος', 'παρρησία', 'κοσμοπολίτης', '◎', 'ἦθος'] },
    secciones: [
      {
        id: 'cuidado', nav: '1. El cuidado de sí', apr: 2, titulo: 'Sócrates y el cuidado de sí', color: '#9A4A00',
        bloques: [
          { t: 'p', h: ['Este tema reúne tres ideas: <b>cuidar de uno mismo</b>, la relación con <b>los otros</b> (la alteridad) y la filosofía como <b>arte de vivir</b>. La expresión «estética de la existencia» es de Michel Foucault; la verás en la sección 3. Todo empieza con Sócrates (469-399 a. C.).', 'En su defensa ante el tribunal de Atenas, Sócrates explica a qué dedicó su vida. Pase lo que pase, dice, no dejará de exhortar a cada ciudadano que encuentre con estas palabras:'] },
          { t: 'cita', txt: 'Excelente hombre, tú que eres ateniense, de la ciudad más grande y más famosa por su sabiduría y su poder, ¿no te avergüenzas de preocuparte por adquirir riquezas, fama y honores, y de no preocuparte ni pensar en la sabiduría, la verdad y la perfección de tu alma?', autor: 'Platón', obra: 'Apología de Sócrates', ref: '29d-e', nota: 'Versión en español a partir de la traducción inglesa de H. N. Fowler (Perseus Digital Library). En español: Platón, <i>Diálogos</i> I, Gredos.' },
          { t: 'p', h: ['Y aclara su tarea: andar por la ciudad pidiendo a jóvenes y viejos que no se ocupen de sus cuerpos ni de sus bienes antes, ni tanto, como de la perfección de su alma (<i>Apología</i> 30a-b). En el mismo juicio afirma que una vida sin examen no merece ser vivida (38a).', 'En el <i>Alcibíades I</i> (diálogo atribuido a Platón, aunque su autoría se discute), Sócrates conversa con un joven ambicioso que quiere gobernar Atenas. Le pregunta qué es «ocuparse de uno mismo» (127e) y lo relaciona con la inscripción del templo de Apolo en Delfos:'] },
          { t: 'cita', txt: '¿Es fácil conocerse a sí mismo, y fue cualquiera el que inscribió esas palabras en el templo de Delfos, o es algo difícil y no está al alcance de todos? […] Sea fácil o no, para nosotros el asunto es este: si tenemos ese conocimiento, sabremos qué cuidado debemos tener de nosotros mismos; si no lo tenemos, nunca lo sabremos.', autor: 'Platón (atribuido)', obra: 'Alcibíades I', ref: '129a', nota: 'Versión en español a partir de la traducción inglesa de W. R. M. Lamb (Perseus Digital Library).' },
          { t: 'h', h: 'Conocerse y cuidarse' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '◎', tit: 'Cuidado de sí', tag: '<i>epiméleia heautoû</i>', color: '#9A4A00', h: 'Ocuparse de uno mismo, de la propia alma, antes que de la riqueza, la fama o los honores. Sócrates lo presenta como su misión ante Atenas (<i>Apología</i> 29d-30b).' },
            { ico: 'Δ', tit: 'Conócete a ti mismo', tag: '<i>gnôthi seautón</i>', color: '#1565C0', h: 'La inscripción de Delfos. En el <i>Alcibíades I</i> (129a), conocerse es la condición para saber cómo cuidarse.' },
            { ico: '?', tit: 'La vida examinada', tag: '<i>Apología</i> 38a', color: '#0F766E', h: 'Examinar con otros, mediante preguntas, lo que creemos y cómo vivimos. Para Sócrates, sin ese examen la vida no vale la pena.' }
          ] },
          { t: 'p', h: ['Michel Foucault (1926-1984) dedicó a este tema su curso del Collège de France de 1981-1982, publicado como <i>La hermenéutica del sujeto</i>. Ahí sostiene que en la época helenística y en los primeros siglos de Roma se puso mucho más énfasis en <b>cuidar de uno mismo</b> que en conocerse a uno mismo, mientras que hoy ocurre lo contrario.', 'La idea de que la filosofía es un cuidado del alma no es solo socrática. Epicuro (341-270 a. C.), que fundó su escuela en una propiedad de Atenas llamada «el Jardín», la expresa así:'] },
          { t: 'cita', txt: 'Que nadie, mientras sea joven, se demore en filosofar, ni, cuando sea viejo, se canse de hacerlo; porque nunca es demasiado pronto ni demasiado tarde para atender la salud del alma.', autor: 'Epicuro', obra: 'Carta a Meneceo', ref: 'en Diógenes Laercio, <i>Vidas</i> X 122', nota: 'Versión en español a partir de la traducción inglesa de C. D. Yonge (Project Gutenberg).' },
          { t: 'intenta', tit: 'Actividad: Inténtalo tú mismo', h: ['Haz una lista de cinco cosas a las que dedicas tiempo y esfuerzo en una semana normal. Marca cuáles tienen que ver con lo que Sócrates llama «el alma» (lo que piensas, valoras y decides) y cuáles con riqueza, fama u honores (likes, ropa, calificaciones como premio).', 'Escribe una pregunta socrática para ti: «¿Me preocupa más ______ que ______?». Compártela con un compañero y respóndanse con razones.'] }
        ]
      },
      {
        id: 'arte', nav: '2. El arte de vivir', apr: 2, titulo: 'La filosofía como forma de vida: los ejercicios espirituales', color: '#0F766E',
        bloques: [
          { t: 'p', h: ['El historiador de la filosofía Pierre Hadot (1922-2010) mostró que, en la Antigüedad, la filosofía no era solo una teoría: era una <b>forma de vida</b>. Lo explicó en <i>Ejercicios espirituales y filosofía antigua</i> (1981) y en <i>¿Qué es la filosofía antigua?</i> (1995), dos libros que influyeron en los últimos trabajos de Foucault.', 'Hadot llama <b>ejercicios espirituales</b> a las prácticas destinadas a producir una modificación y una transformación en quienes las practican. El ejemplo más famoso es de Epicteto, un filósofo estoico que nació en los años 50 d. C. en Hierápolis (Asia Menor) y fue esclavo de Epafrodito, un funcionario de la corte de Nerón. Ya libre, enseñó en Roma y, tras un edicto de Domiciano contra los filósofos, en Nicópolis (Grecia), hasta su muerte, hacia el año 135. Su alumno Arriano recogió sus enseñanzas en el <i>Manual</i>, que comienza así:'] },
          { t: 'cita', txt: 'Hay cosas que dependen de nosotros y cosas que no dependen de nosotros. Dependen de nosotros la opinión, el propósito, el deseo, la aversión y, en una palabra, todo lo que es obra nuestra. No dependen de nosotros el cuerpo, los bienes, la reputación, los cargos y, en una palabra, todo lo que no es obra nuestra.', autor: 'Epicteto', obra: 'Manual', ref: '1 (recopilado por Arriano, c. 125 d. C.)', nota: 'Versión en español a partir de la traducción inglesa de T. W. Higginson (Project Gutenberg). Epicteto añade que lo que depende de nosotros es por naturaleza libre y sin estorbo, y lo que no depende es débil, dependiente, sujeto a estorbo y ajeno.' },
          { t: 'p', h: 'Marco Aurelio, emperador romano de 161 a 180, conoció las lecciones de Epicteto gracias a su maestro Rústico (<i>Meditaciones</i> I 7). Usa una imagen para esa parte libre: la mente libre de pasiones es <b>una ciudadela</b>, el refugio más seguro que tiene el ser humano (<i>Meditaciones</i> VIII 48). Hadot tituló así su libro sobre él: <i>La ciudadela interior</i>. Explora la ciudadela; con <b>2D | 3D</b> la ves como maqueta.' },
          { t: 'fig', cfg: { id: 'ciudadela', titulo: 'La ciudadela interior: lo que depende de mí y lo que no (Epicteto, Manual 1)', desc: 'Una fortaleza circular: dentro de la muralla están la opinión, el propósito, el deseo y la aversión; fuera, el cuerpo, los bienes, la reputación y los cargos.', items: CIUDADELA, svg: svgCiudadela, escena: escenaCiudadela, alSeleccionar: selCiudadela,
            vista: { yaw: 0.6, pitch: 0.55, dist: 9.4, distMovil: 8.6, autoGiro: 0.14, objetivo: [0, 0.35, 0], aspecto: 0.6, aspectoMovil: 0.95 }, pie: 'Fuentes: Epicteto, <i>Manual</i> 1 (la lista de lo que depende y lo que no depende de nosotros); Marco Aurelio, <i>Meditaciones</i> VIII 48 (la mente libre de pasiones es una ciudadela).' } },
          { t: 'clasifica', tit: 'Laboratorio: ¿depende de mí?', h: 'Aplica la distinción de Epicteto. Elige una opción en cada tarjeta y lee la explicación.', cats: CATS, items: [
            { txt: 'Lo que pienso sobre un comentario que me molestó', cat: 'mio', por: 'Es una opinión: depende de ti. Epicteto diría que no te molesta el comentario, sino tu juicio sobre él (<i>Manual</i> 5).' },
            { txt: 'Que llueva el día del partido', cat: 'nomio', por: 'Es un suceso externo: no depende de ti. Lo que sí depende es cómo lo tomas.' },
            { txt: 'Lo que me propongo hacer hoy', cat: 'mio', por: 'Es un propósito: depende de ti.' },
            { txt: 'Que mi cuerpo no se enferme', cat: 'nomio', por: 'Puede sorprender, pero Epicteto pone el cuerpo entre lo que no depende de nosotros: lo cuidamos, pero no controlamos todo lo que le pasa.' },
            { txt: 'Lo que otras personas piensan de mí', cat: 'nomio', por: 'Es la reputación: depende de los juicios de otros.' },
            { txt: 'Lo que deseo y lo que rechazo', cat: 'mio', por: 'Deseo y aversión dependen de nosotros, según el <i>Manual</i> 1.' },
            { txt: 'Que no me roben el celular', cat: 'nomio', por: 'Son bienes: pueden perderse por causas externas.' },
            { txt: 'Ser elegido jefe de grupo', cat: 'nomio', por: 'Es un cargo: lo deciden otros. Depende de ti, en cambio, proponerte hacerlo bien.' },
            { txt: 'Cómo interpreto una mala calificación', cat: 'mio', por: 'Es tu opinión sobre lo que pasó: puedes verla como fracaso o como información para mejorar.' },
            { txt: 'La calificación que me ponga el profesor', cat: 'nomio', por: 'La decide otra persona. Depende de ti tu propósito de estudiar y cómo interpretas el resultado.' }
          ] },
          { t: 'cita', txt: 'No nos perturban las cosas, sino las opiniones que tenemos sobre las cosas. Así, la muerte no es nada terrible, porque si lo fuera, también se lo habría parecido a Sócrates.', autor: 'Epicteto', obra: 'Manual', ref: '5', nota: 'Versión en español a partir de la traducción de T. W. Higginson. Es un ejemplo clásico de ejercicio espiritual: los estoicos repetían y memorizaban estas frases para usarlas en el momento en que algo los perturbaba.' },
          { t: 'h', h: 'Algunos ejercicios espirituales' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '½', tit: 'Distinguir', tag: 'Epicteto, Manual 1', color: '#0F766E', h: 'Antes de reaccionar, preguntarse: ¿esto depende de mí o no? Ocuparse de lo primero y no angustiarse por lo segundo.' },
            { ico: '⚖', tit: 'Examinar los juicios', tag: 'Epicteto, Manual 5', color: '#1565C0', h: 'Separar lo que pasó de la opinión que nos formamos sobre ello: lo que nos perturba es, sobre todo, el juicio.' },
            { ico: '↺', tit: 'Querer lo que sucede', tag: 'Epicteto, Manual 8', color: '#6D28D9', h: '«No pidas que las cosas sucedan como quieres; quiere que sucedan como suceden, y te irá bien.»' },
            { ico: '⌂', tit: 'Retirarse en uno mismo', tag: 'Marco Aurelio, IV 3', color: '#9A4A00', h: 'Muchos buscan retiros en el campo, la playa o la montaña; pero en cualquier momento uno puede retirarse en sí mismo, y no hay retiro más tranquilo que la propia alma.' },
            { ico: '→', tit: 'El obstáculo como camino', tag: 'Marco Aurelio, V 20', color: '#C2410C', h: 'La mente convierte lo que estorba su acción en una ayuda: lo que era un obstáculo en el camino nos ayuda a avanzar por ese camino.' },
            { ico: '⇄', tit: 'Dialogar', tag: 'Sócrates, según Hadot', color: '#15803D', h: 'Para Hadot, la clave de la terapia socrática es el contacto vivo entre las personas: la filosofía se practica mejor en la conversación real.' }
          ] },
          { t: 'linea', items: [
            { a: '469-399 a. C.', tit: 'Sócrates', color: '#9A4A00', h: 'Atenas. El cuidado del alma y la vida examinada (<i>Apología</i>).' },
            { a: '341-270 a. C.', tit: 'Epicuro', color: '#B45309', h: 'Desde 307/306 a. C. enseña en el Jardín, en Atenas: la filosofía como salud del alma.' },
            { a: 'c. 300 a. C.', tit: 'Zenón de Citio', color: '#0F766E', h: 'Funda en Atenas la escuela estoica.' },
            { a: 'c. 1 a. C.-65 d. C.', tit: 'Séneca', color: '#1565C0', h: 'Nacido en Córdoba (Hispania); estoico romano. En <i>Sobre la ira</i> pide «cultivar la humanidad».' },
            { a: 'años 50-c. 135', tit: 'Epicteto', color: '#15803D', h: 'De esclavo a maestro en Nicópolis. Sus lecciones se conservan en las <i>Disertaciones</i> y el <i>Manual</i>, recogidos por Arriano.' },
            { a: '121-180', tit: 'Marco Aurelio', color: '#6D28D9', h: 'Emperador desde 161. Escribió las <i>Meditaciones</i> para sí mismo; Hadot las lee como ejercicios espirituales.' },
            { a: 's. II d. C.', tit: 'Hierocles', color: '#BE185D', h: 'Estoico; un fragmento suyo describe los círculos concéntricos (sección 4).' }
          ] }
        ]
      },
      {
        id: 'estetica', nav: '3. Estética de la existencia', apr: 2, titulo: 'Hacer de la propia vida una obra: Nietzsche y Foucault', color: '#BE185D',
        bloques: [
          { t: 'p', h: ['En el siglo XIX, Friedrich Nietzsche (1844-1900) retomó la idea de que la propia vida se puede formar como se forma una obra. En <i>La gaya ciencia</i> (1882; segunda edición ampliada, 1887) escribe:'] },
          { t: 'cita', txt: '¡Dar «estilo» al propio carácter: he ahí un arte grande y raro! Lo practica quien abarca con la mirada todo lo que su naturaleza ofrece de fuerza y de debilidad, y luego lo ordena en un plan artístico, hasta que todo aparece como arte y razón, y hasta la debilidad encanta la vista. […] En ambos casos, con un largo ejercicio y un trabajo diario.', autor: 'Friedrich Nietzsche', obra: 'La gaya ciencia', ref: '§290', nota: 'Versión en español a partir de la traducción inglesa de Thomas Common (Project Gutenberg). En los puntos suspensivos, Nietzsche explica que se añade «segunda naturaleza» y se quita parte de la primera.' },
          { t: 'cita', txt: '¡Llega a ser el que eres!', autor: 'Friedrich Nietzsche', obra: 'Así habló Zaratustra', ref: 'IV, «La ofrenda de la miel» (1883-1885)', nota: 'Zaratustra dice que alguna vez se dio a sí mismo este consejo. Versión a partir de la traducción de Thomas Common.' },
          { t: 'p', h: ['Un siglo después, Michel Foucault estudió la ética de los griegos y los romanos en sus dos últimos libros, publicados en 1984: <i>El uso de los placeres</i> y <i>La inquietud de sí</i> (volúmenes 2 y 3 de su <i>Historia de la sexualidad</i>).', 'Encontró que en la moral antigua había pocas reglas detalladas: importaba más la <b>relación de cada quien consigo mismo</b> y el «estilo de existencia» que elegía. A eso lo llamó <b>estética de la existencia</b>.'] },
          { t: 'cita', par: true, txt: 'Una «estética de la existencia» es la creación, por uno mismo, de una existencia bella y gozosa. Para Foucault no hay un yo verdadero escondido que haya que descifrar: el yo es algo que se ha creado y que hay que crear.', autor: 'Gary Gutting y Johanna Oksala', obra: '«Michel Foucault», Stanford Encyclopedia of Philosophy', ref: '§3.6, sobre <i>El uso de los placeres</i> (trad. inglesa 1985, p. 12)', nota: 'Paráfrasis de la explicación de la SEP.' },
          { t: 'tarjetas', cols: 2, items: [
            { tit: 'Moral como código', tag: 'énfasis cristiano, según Foucault', color: '#475569', h: 'Lo central es un sistema de reglas detallado, que busca prever cada caso y abarcar toda conducta.' },
            { tit: 'Ética como relación consigo', tag: 'énfasis antiguo, según Foucault', color: '#BE185D', h: 'Las reglas son pocas; lo central es cómo cada quien se forma a sí mismo como sujeto ético y elige vivir una vida bella.' }
          ] },
          { t: 'nota', k: 'tip', h: ['<b>Ojo con la palabra «estética».</b> Aquí no se refiere solo al arte o a la apariencia: habla de dar <b>forma y estilo</b> a la propia vida, como un artista da forma a su obra. Foucault ve en ello una manera de resistir al poder que nos quiere «normalizar»: explorar nuevas formas de ser, de relacionarse, de vivir y de pensar (SEP, «Michel Foucault»).', 'Foucault también estudió la <b>parresía</b> (<i>parrhesía</i>), el «hablar con franqueza», que los antiguos consideraban una virtud moral y política central.'] },
          { t: 'flip', intro: '<b>¿Quién lo dijo?</b> Piensa la respuesta y gira la tarjeta.', items: [
            { f: '«¿No te avergüenzas de preocuparte por las riquezas y no por tu alma?»', r: '<b>Sócrates</b>, en la <i>Apología</i> de Platón (29d-e).', color: '#9A4A00' },
            { f: '«No nos perturban las cosas, sino nuestras opiniones sobre ellas.»', r: '<b>Epicteto</b>, <i>Manual</i> 5.', color: '#0F766E' },
            { f: '«Dar estilo al propio carácter es un arte grande y raro.»', r: '<b>Nietzsche</b>, <i>La gaya ciencia</i> §290.', color: '#BE185D' },
            { f: '«Nunca es demasiado pronto ni demasiado tarde para atender la salud del alma.»', r: '<b>Epicuro</b>, <i>Carta a Meneceo</i>.', color: '#B45309' }
          ] },
          { t: 'intenta', tit: 'Actividad: Inténtalo tú mismo', h: ['Siguiendo a Nietzsche, haz el «inventario» de tu carácter: anota dos fortalezas y una debilidad. ¿Cómo podrías integrar esa debilidad en tu «estilo» en lugar de esconderla?', 'Piensa en un hábito diario (leer, entrenar, dibujar, tocar un instrumento) que te esté dando forma. ¿Lo elegiste tú o te lo impusieron? ¿Qué cambia en cada caso?'] }
        ]
      },
      {
        id: 'alteridad', nav: '4. La alteridad', apr: 2, titulo: 'El cuidado de sí incluye a los otros: los círculos de Hierocles', color: '#1565C0',
        bloques: [
          { t: 'p', h: ['La <b>alteridad</b> (del latín <i>alter</i>, «otro») es la condición de ser otro: la relación con quien es distinto de mí. ¿Cuidar de uno mismo nos encierra en nosotros? Los estoicos responden que no.', 'Su doctrina de la <b><i>oikeíosis</i></b> («apropiación» o «afiliación») parte de una observación: desde que nace, cada ser vivo busca conservar su propia constitución. Séneca da un ejemplo: una tortuga caída de espaldas percibe que esa posición no le conviene e intenta enderezarse. Pero los seres humanos, como las abejas o las hormigas, también cooperamos por naturaleza; así, el aprecio por uno mismo se extiende a los demás. Cómo se pasa de lo uno a lo otro todavía se discute (SEP, «Stoicism», §4.6).', 'En el siglo II d. C., el estoico <b>Hierocles</b> lo expresó con una imagen que conservó Estobeo: cada persona puede pensarse como una serie de círculos concéntricos.'] },
          { t: 'fig', cfg: { id: 'circulos', titulo: 'Los círculos de Hierocles (fragmento conservado por Estobeo)', desc: 'Círculos concéntricos: la mente al centro; después la familia inmediata, la familia extendida, la comunidad local, los pueblos vecinos, el país y la humanidad; un octavo círculo punteado, el medio ambiente, es una propuesta actual.', items: CIRCULOS, svg: svgCirculos, escena: escenaCirculos, alSeleccionar: selCirculos,
            vista: { yaw: 0.55, pitch: 0.62, dist: 9.8, distMovil: 9.2, autoGiro: 0.12, objetivo: [0, 0.3, 0], aspecto: 0.62, aspectoMovil: 0.95 }, pie: 'Fuente: Hierocles, en Estobeo (resumen de «Hierocles (Stoic)», Wikipedia; SEP, «Stoicism», §4.5). El octavo círculo es de Kai Whiting y Leonidas Konstantakos, no de Hierocles.' } },
          { t: 'lab', tit: 'Laboratorio: atrae los círculos hacia el centro', h: 'Según Hierocles, nuestra tarea es atraer los círculos hacia el centro, llevando a las personas a los círculos interiores. Mueve el control o usa los botones: la figura cambia en 2D y en 3D.', init: labCirculos },
          { t: 'p', h: ['El primero en Occidente en expresar con claridad esta idea fue el cínico Diógenes de Sinope (siglo IV a. C.), inspirado en Sócrates: cuando le preguntaban de dónde era, respondía «Soy <b>ciudadano del mundo</b>» (<i>kosmopolítēs</i>; Diógenes Laercio VI 63, según SEP, «Cosmopolitanism»). Para los estoicos, la justicia alcanza a todos los seres humanos: por compartir la razón, todos forman una sola ciudad universal, la <i>cosmópolis</i>, y la persona justa toma en cuenta los intereses de todos, aun de los más lejanos (SEP, «Stoicism», §4.5).', 'Séneca lo dice al final de su tratado <i>Sobre la ira</i>:'] },
          { t: 'cita', txt: 'Pronto exhalaremos este aliento. Mientras tanto, mientras respiramos, mientras estamos entre los seres humanos, cultivemos la humanidad; no seamos para nadie motivo de miedo ni de peligro.', autor: 'Séneca', obra: 'Sobre la ira', ref: 'III 43, 5', nota: 'Traducción propia del latín: «Iam istum spiritum expuemus. Interim, dum trahimus, dum inter homines sumus, colamus humanitatem; non timori cuiquam, non periculo simus» (texto de The Latin Library).' },
          { t: 'h', h: 'Cultivar la humanidad hoy: Martha Nussbaum' },
          { t: 'p', h: 'La filósofa estadounidense Martha C. Nussbaum (n. 1947) defiende en <i>El cultivo de la humanidad</i> (1997) una educación basada en el ideal de Séneca: la ciudadanía que examina críticamente la tradición y respeta la capacidad de razonar dondequiera que se encuentre, en ricos o pobres, nativos o extranjeros, mujeres u hombres. Apoyándose en Sócrates y en los estoicos, propone tres capacidades:' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '1', tit: 'El examen crítico de uno mismo', tag: 'herencia de Sócrates', color: '#9A4A00', h: 'Revisar con argumentos las propias creencias y tradiciones: la vida examinada de la <i>Apología</i>.' },
            { ico: '2', tit: 'El ideal del ciudadano del mundo', tag: 'herencia de Diógenes y los estoicos', color: '#1565C0', h: 'Verse unido a todos los seres humanos y no solo al propio grupo: el último círculo de Hierocles.' },
            { ico: '3', tit: 'La imaginación narrativa', tag: 'el papel de la literatura', color: '#BE185D', h: 'Nussbaum desarrolla el papel de la literatura, como imaginación narrativa, para pensar las cuestiones éticas.' }
          ] },
          { t: 'intenta', tit: 'Actividad: Inténtalo tú mismo', h: ['Dibuja tus propios círculos de Hierocles y escribe en cada uno a personas o grupos concretos.', 'Elige a alguien de un círculo exterior (por ejemplo, una persona de otro país o de otra comunidad) y escribe tres acciones con las que podrías «atraerlo» hacia un círculo interior: informarte sobre su vida, escuchar su historia, actuar con justicia hacia él o ella.'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Sócrates', q: 'En la <i>Apología</i> (29d-e), ¿qué reprocha Sócrates a los atenienses?', ops: ['Que no obedezcan las leyes de la ciudad', 'Que se preocupen por la riqueza, la fama y los honores, y no por la sabiduría, la verdad y su alma', 'Que no crean en los dioses de la ciudad', 'Que no quieran ir a la guerra'], ok: 1,
          porOps: ['Sócrates no habla aquí de las leyes.', 'Exacto: es el núcleo del cuidado de sí socrático.', 'Esa era una acusación contra Sócrates, no su reproche a los atenienses.', 'El pasaje no trata de la guerra.'],
          pasos: [['Ubica el pasaje:', '<i>Apología</i> 29d-e, cuando Sócrates explica que no dejará de filosofar.'], ['Identifica lo que se contrapone:', 'riqueza, fama y honores frente a sabiduría, verdad y alma.'], ['Concluye:', 'el reproche es descuidar el alma por ocuparse de lo exterior.']] },
        { t: 'opcion', tema: 'Epicteto', q: 'Según el <i>Manual</i> de Epicteto (cap. 1), ¿cuál de estas cosas <b>depende de nosotros</b>?', ops: ['El cuerpo', 'La reputación', 'La opinión', 'Los bienes'], ok: 2,
          porOps: ['El cuerpo aparece en la lista de lo que no depende de nosotros.', 'La reputación depende de los juicios de otros.', 'Correcto: la opinión, el propósito, el deseo y la aversión dependen de nosotros.', 'Los bienes pueden perderse por causas externas.'],
          pasos: [['Recuerda las dos listas:', 'dependen de nosotros la opinión, el propósito, el deseo y la aversión; no dependen el cuerpo, los bienes, la reputación y los cargos.'], ['Compara cada opción:', 'solo «la opinión» está en la primera lista.']] },
        { t: 'relaciona', tema: 'Autores', q: 'Relaciona cada idea con su autor.', pares: [['«Atraer los círculos hacia el centro»', 'Hierocles'], ['«No nos perturban las cosas, sino nuestras opiniones sobre ellas»', 'Epicteto'], ['«No hay retiro más tranquilo que la propia alma»', 'Marco Aurelio'], ['«Dar estilo al propio carácter»', 'Nietzsche'], ['«Estética de la existencia»', 'Foucault']],
          pasos: [['Hierocles:', 'círculos concéntricos (Estobeo).'], ['Epicteto:', '<i>Manual</i> 5.'], ['Marco Aurelio:', '<i>Meditaciones</i> IV 3.'], ['Nietzsche:', '<i>La gaya ciencia</i> §290.'], ['Foucault:', '<i>El uso de los placeres</i> (1984).']] },
        { t: 'vf', tema: 'Conceptos', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'Según Foucault, en la época helenística y romana se ponía más énfasis en cuidar de sí que en conocerse a sí mismo.', v: true, por: 'Es la tesis de <i>La hermenéutica del sujeto</i> (1981-1982).' },
          { txt: 'Epicteto sostiene que nuestro cuerpo depende por completo de nosotros.', v: false, por: 'El cuerpo está en la lista de lo que no depende de nosotros (<i>Manual</i> 1).' },
          { txt: 'Hadot llama «ejercicios espirituales» a prácticas que buscan transformar a quienes las practican.', v: true, por: 'Así los define en <i>Ejercicios espirituales y filosofía antigua</i> (1981).' },
          { txt: 'Para Epicuro, cuando uno es viejo ya es demasiado tarde para filosofar.', v: false, por: 'Dice lo contrario: nunca es demasiado tarde para atender la salud del alma (<i>Carta a Meneceo</i>).' },
          { txt: 'El círculo del medio ambiente forma parte del fragmento original de Hierocles.', v: false, por: 'Es una propuesta actual de Whiting y Konstantakos.' }
        ], pasos: [['Compara cada enunciado con su fuente:', 'Foucault, Epicteto, Hadot, Epicuro y Hierocles.'], ['Cuidado con las palabras absolutas:', '«por completo» o «ya es demasiado tarde» suelen indicar un enunciado falso.']] },
        { t: 'ordena', tema: 'Cronología', q: 'Ordena del más antiguo (1) al más reciente (6).', mostrar: ['Nietzsche publica <i>La gaya ciencia</i>', 'Muere Sócrates', 'Foucault publica <i>La inquietud de sí</i>', 'Muere Séneca', 'Epicuro enseña en el Jardín de Atenas', 'Marco Aurelio llega a ser emperador'], orden: [5, 1, 6, 3, 2, 4],
          pasos: [['Fechas:', 'Sócrates (399 a. C.) → Epicuro en el Jardín (desde 307/306 a. C.) → Séneca (65 d. C.) → Marco Aurelio emperador (161) → Nietzsche (1882) → Foucault (1984).']] },
        { t: 'completa', tema: 'Conceptos', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'La inscripción de Delfos que Sócrates recuerda en el <i>Alcibíades I</i> dice: «Conócete a ti ______».', r: ['mismo', 'misma'] },
          { l: 'Foucault llama «estética de la ______» a la creación, por uno mismo, de una vida bella.', r: ['existencia'] },
          { l: 'Diógenes de Sinope respondía que era «ciudadano del ______».', r: ['mundo'] }
        ], pasos: [['Delfos:', '«Conócete a ti mismo» (<i>gnôthi seautón</i>).'], ['Foucault:', 'estética de la existencia.'], ['Diógenes:', '<i>kosmopolítēs</i>, ciudadano del mundo (Diógenes Laercio VI 63).']] },
        { t: 'clasifica', tema: '¿Depende de mí?', q: 'Clasifica cada situación según Epicteto.', cats: CATS, items: [
          { txt: 'Que el camión llegue a tiempo', cat: 'nomio' },
          { txt: 'Mi juicio sobre si una broma fue grave', cat: 'mio' },
          { txt: 'La opinión que mis compañeros tienen de mí', cat: 'nomio' },
          { txt: 'Lo que decido evitar hacer', cat: 'mio' }
        ], pasos: [['Pregunta guía:', '¿es una opinión, un propósito, un deseo o una aversión? Entonces depende de mí.'], ['Si es un suceso externo, el cuerpo, los bienes, la reputación o un cargo:', 'no depende de mí.']] },
        { t: 'abierta', tema: 'Disertación breve', q: '¿Cuidar de uno mismo es egoísmo? Responde en un párrafo con una tesis, dos razones y un ejemplo. Usa al menos a dos autores del tema (Sócrates, Epicteto, Hierocles, Foucault o Nussbaum).', criterios: ['Escribí una tesis clara.', 'Di al menos dos razones distintas.', 'Usé a dos autores del tema correctamente.', 'Incluí un ejemplo de la vida cotidiana.', 'Consideré una objeción a mi postura.'],
          por: 'Respuesta modelo: «No necesariamente. Para Sócrates, cuidar de sí es cuidar el alma, y él lo practicaba examinando a los demás para que también se cuidaran (<i>Apología</i> 30a). Para los estoicos, el aprecio por uno mismo se extiende a los otros, como muestran los círculos de Hierocles, cuya tarea es atraer a todos hacia el centro. Por ejemplo, quien aprende a no reaccionar con ira ante una burla (Epicteto: lo que perturba es el juicio) también cuida a quienes lo rodean. Alguien objetaría que muchas personas usan el “amor propio” para justificar su egoísmo; pero ese no es el cuidado de sí de los filósofos antiguos, que incluía la justicia hacia los demás».' }
      ]
    },
    glosario: [
      ['Cuidado de sí (<i>epiméleia heautoû</i>)', 'Ocuparse de uno mismo —del alma, los juicios y la forma de vivir— antes que de la riqueza o la fama.', 'Platón, Apología 29d-30b; Alcibíades I 127e'],
      ['Conócete a ti mismo (<i>gnôthi seautón</i>)', 'Inscripción del templo de Apolo en Delfos; en el Alcibíades I, condición para saber cómo cuidarse.', 'Alcibíades I 129a'],
      ['Estética de la existencia', 'En Foucault, la creación, por uno mismo, de una existencia bella; dar estilo a la propia vida.', 'El uso de los placeres (1984)'],
      ['Arte de vivir', 'La filosofía entendida como práctica que da forma a la propia vida, y no solo como teoría.', 'Hadot'],
      ['Ejercicio espiritual', 'Práctica destinada a producir una modificación y una transformación en quien la practica.', 'Hadot, 1981'],
      ['Lo que depende de nosotros', 'Para Epicteto: la opinión, el propósito, el deseo y la aversión; lo demás (cuerpo, bienes, reputación, cargos) no depende de nosotros.', 'Manual 1'],
      ['<i>Prohaíresis</i> (volición)', 'En Epicteto, la capacidad de elegir: lo que verdaderamente es nuestro.', 'SEP, «Epictetus»'],
      ['<i>Oikeíosis</i>', '«Apropiación» o «afiliación»: proceso por el que un ser reconoce algo como propio y digno de cuidado, empezando por sí mismo y extendiéndose a los demás.', 'SEP, «Stoicism» §4.6'],
      ['Alteridad', 'Condición de ser otro (del latín <i>alter</i>); la relación con quien es distinto de mí.', ''],
      ['Cosmopolitismo (<i>kosmopolítēs</i>)', 'Ser «ciudadano del mundo»: considerarse parte de una comunidad que incluye a todos los seres humanos.', 'Diógenes Laercio VI 63'],
      ['Parresía (<i>parrhesía</i>)', '«Hablar con franqueza»; para los antiguos, una virtud moral y política central, estudiada por Foucault.', 'SEP, «Michel Foucault»'],
      ['Imaginación narrativa', 'Una de las tres capacidades que Nussbaum propone cultivar en la educación; en ella la literatura tiene un papel central.', 'Nussbaum, 1997']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (2024). <a href="https://www.cch.unam.mx/sites/default/files/programas2024/Filosofia_I_y_II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio 2024. Área Histórico-Social. Filosofía I-II</i></a>, primera edición, julio de 2024 (temática «Estética de la existencia: el cuidado de sí, la alteridad y el arte de vivir»; en la bibliografía de la unidad para el profesorado: Foucault, M. (2009). <i>Hermenéutica del sujeto</i>. FCE, y Nussbaum, M. (2005). <i>El cultivo de la humanidad</i>. Paidós).',
      'Platón. <i>Apología de Sócrates</i> 29d-30b y 38a; <i>Alcibíades I</i> 127e y 129a. Traducciones inglesas de H. N. Fowler y W. R. M. Lamb en <a href="https://www.perseus.tufts.edu/hopper/" target="_blank" rel="noopener">Perseus Digital Library</a>; en español: <i>Diálogos</i>, Gredos.',
      'Epicteto. <i>Manual</i> 1, 5 y 8. Traducción inglesa de T. W. Higginson en <a href="https://www.gutenberg.org/ebooks/45109" target="_blank" rel="noopener">Project Gutenberg</a>.',
      'Marco Aurelio. <i>Meditaciones</i> IV 3, IV 4, V 20 y VIII 48. Traducción inglesa de G. Long en <a href="https://www.gutenberg.org/ebooks/15877" target="_blank" rel="noopener">Project Gutenberg</a>.',
      'Séneca. <i>De ira</i> III 43, 5. Texto latino en <a href="https://www.thelatinlibrary.com/sen/sen.ira3.shtml" target="_blank" rel="noopener">The Latin Library</a>.',
      'Diógenes Laercio. <i>Vidas y opiniones de los filósofos ilustres</i>, VI 63 y X 122 (<i>Carta a Meneceo</i>). Traducción inglesa de C. D. Yonge en <a href="https://www.gutenberg.org/ebooks/57342" target="_blank" rel="noopener">Project Gutenberg</a>.',
      'Nietzsche, F. <i>La gaya ciencia</i> (1882/1887), §290, trad. inglesa de T. Common en <a href="https://www.gutenberg.org/ebooks/52881" target="_blank" rel="noopener">Project Gutenberg</a>; <i>Así habló Zaratustra</i> (1883-1885), IV, «La ofrenda de la miel», en <a href="https://www.gutenberg.org/ebooks/1998" target="_blank" rel="noopener">Project Gutenberg</a>. En español: Alianza.',
      'Foucault, M. (1998). <i>Historia de la sexualidad 3: La inquietud de sí</i>. Siglo XXI · Foucault, M. (2009). <i>La hermenéutica del sujeto</i>. FCE (curso de 1981-1982).',
      'Hadot, P. (2003). <i>Ejercicios espirituales y filosofía antigua</i>. Siruela (original de 1981) · Hadot, P. (1998). <i>¿Qué es la filosofía antigua?</i> (trad. E. Cazenave-Tapie Isoard). FCE (original de 1995).',
      'Nussbaum, M. C. (2017). <i>El cultivo de la humanidad</i>. Paidós (original: <i>Cultivating Humanity</i>, <a href="https://www.hup.harvard.edu/books/9780674179493" target="_blank" rel="noopener">Harvard University Press</a>, 1997).',
      'Stanford Encyclopedia of Philosophy: <a href="https://plato.stanford.edu/entries/foucault/" target="_blank" rel="noopener">«Michel Foucault»</a> (G. Gutting y J. Oksala), <a href="https://plato.stanford.edu/entries/stoicism/" target="_blank" rel="noopener">«Stoicism»</a>, <a href="https://plato.stanford.edu/entries/epictetus/" target="_blank" rel="noopener">«Epictetus»</a>, <a href="https://plato.stanford.edu/entries/cosmopolitanism/" target="_blank" rel="noopener">«Cosmopolitanism»</a>, <a href="https://plato.stanford.edu/entries/epicurus/" target="_blank" rel="noopener">«Epicurus»</a>, <a href="https://plato.stanford.edu/entries/socrates/" target="_blank" rel="noopener">«Socrates»</a>, <a href="https://plato.stanford.edu/entries/seneca/" target="_blank" rel="noopener">«Seneca»</a>, <a href="https://plato.stanford.edu/entries/marcus-aurelius/" target="_blank" rel="noopener">«Marcus Aurelius»</a>, <a href="https://plato.stanford.edu/entries/nietzsche/" target="_blank" rel="noopener">«Friedrich Nietzsche»</a>.',
      'Edición anterior del programa, también en el portal del CCH: <a href="https://www.cch.unam.mx/sites/default/files/Filosof%C3%ADa%20I-II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio. Área Histórico-Social. Filosofía I–II</i></a> (en su portada: «Primera edición: 2018»): bibliografía del tema 3, «Estética de la existencia» (Foucault, 1998 y 2009; Hadot, 2003; Nietzsche, F. (2002). <i>Así habló Zaratustra</i>. Alianza; Nussbaum, 2017) y, para profesores, Hadot (1998) y Nussbaum, M. (2003). <i>La terapia del deseo</i>. Paidós.',
      'Wikipedia: <a href="https://en.wikipedia.org/wiki/Hierocles_(Stoic)" target="_blank" rel="noopener">«Hierocles (Stoic)»</a>, <a href="https://en.wikipedia.org/wiki/The_Hermeneutics_of_the_Subject" target="_blank" rel="noopener">«The Hermeneutics of the Subject»</a>, <a href="https://en.wikipedia.org/wiki/Pierre_Hadot" target="_blank" rel="noopener">«Pierre Hadot»</a>, <a href="https://en.wikipedia.org/wiki/Martha_Nussbaum" target="_blank" rel="noopener">«Martha Nussbaum»</a>.'
    ]
  });
})();
