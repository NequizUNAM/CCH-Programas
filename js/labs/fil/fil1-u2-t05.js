/* FIL1-U2-T05 · 2.5 Argumentación filosófica sobre problemáticas contemporáneas (verificación 121)
   HERO: Sor Juana Inés de la Cruz · J. S. Mill · Hardin y Ostrom · Brennan y Lomasky · Solove · van Eemeren y Grootendorst
   Fuentes comprobadas (sin inventar): Sor Juana Inés de la Cruz, «Respuesta de la poetisa a la muy ilustre Sor Filotea de la
   Cruz» (1691; texto de Ensayistas.org); J. S. Mill, The Subjection of Women (1869), cap. I (Proyecto Gutenberg, n.º 27083);
   G. Hardin, «The Tragedy of the Commons», Science 162 (1968) (texto de The Garrett Hardin Society); Stanford Encyclopedia of
   Philosophy: «The Ethics and Rationality of Voting» (J. Brennan; rev. 2025: §1 y §2), «Feminist Perspectives on
   Argumentation» (C. Hundleby, 2021: §1) y «Fallacies» (H. Hansen; rev. 2024: §4.2, la teoría pragmadialéctica);
   Wikipedia en inglés: «Pragma-dialectics», «Tragedy of the commons», «Elinor Ostrom», «Juana Inés de la Cruz»,
   «Nothing to hide argument» y «Collingridge dilemma»; Wikipedia en español: «Respuesta a Sor Filotea de la Cruz»,
   «Debate» y «Disertación». Programa: edición 2024 (temática 2.5, segundo aprendizaje y estrategias de la unidad 2; ejes
   transversales). Los ejemplos que no vienen de una fuente se marcan como ejemplos para practicar. Dos modelos son de esta
   página: el pastizal (caben 12 vacas; sus secuencias se comprobaron con PHP) y la tabla del voto para N grande; las 90
   distribuciones binomiales de la figura del voto también se comprobaron con PHP, y el encuadre de las dos escenas 3D se
   calculó con PHP para 1280, 768 y 390 px. Conserva saltos de línea LF. */
(function () {
  'use strict';
  var T = FIL.svgTexto;
  var RMQ = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  /* parte un texto en renglones de a lo más n caracteres */
  function renglones(t, n) {
    var ws = String(t).split(' '), ls = [], l = '';
    ws.forEach(function (w) { if (l && (l + ' ' + w).length > n) { ls.push(l); l = w; } else l = l ? l + ' ' + w : w; });
    if (l) ls.push(l);
    return ls;
  }
  /* mismos renglones que renglones(t, n), pero parejos: el ancho más chico que no agrega renglones */
  function parejos(t, n) {
    var k = renglones(t, n).length;
    for (var m = Math.ceil(String(t).length / k); m < n; m++) if (renglones(t, m).length === k) return renglones(t, m);
    return renglones(t, n);
  }
  function esc1(t) { return String(t).replace(/"/g, '&quot;'); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function suma(a) { return a.reduce(function (s, x) { return s + x; }, 0); }
  function selFig(id, api) { if (api.esc) api.esc.pide(); }
  /* halo claro detrás de un texto del SVG (para leerlo sobre barras o pasto) */
  var HALO = ' stroke="#F8FAFC" stroke-width="4" stroke-linejoin="round" paint-order="stroke"';
  var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  function sup(n) { return String(n).split('').map(function (ch) { return ch === '-' ? '⁻' : SUP.charAt(+ch); }).join(''); }
  /* notación científica con d decimales: 5.905 × 10⁻⁶ */
  function sci(x, d) {
    var e = Math.floor(Math.log(x) / Math.LN10), mm = x / Math.pow(10, e);
    if (+mm.toFixed(d) >= 10) { mm /= 10; e += 1; }
    return mm.toFixed(d) + ' × 10' + sup(e);
  }
  /* valores intermedios: cuatro cifras significativas; notación científica si es menor que 0.001 */
  function num(x) { if (x === 0) return '0'; if (x < 0.001) return sci(x, 3); return String(+x.toPrecision(4)); }
  function igualA(x) { var s = num(x); return (s.indexOf('×') < 0 && Math.abs(parseFloat(s) - x) < 1e-12) ? '= ' + s : '≈ ' + s; }
  function miles(n) { return Number(n).toLocaleString('es-MX'); }
  function f3(x) { return x.toFixed(3); }
  /* potencia: base y exponente juntos (no se separan dentro de los renglones flexibles del cálculo) */
  function pot(b, e) { return '<span class="fil-pot">' + b + '<sup>' + e + '</sup></span>'; }
  /* grupo que no se parte entre renglones (en celular, los renglones del cálculo sí se parten) */
  function nw(s) { return '<span class="fil-nw">' + s + '</span>'; }
  /* «=» si el valor de tres decimales es exacto; «≈» si está redondeado */
  function aprox(x) { return Math.abs(x - Math.round(x * 1000) / 1000) < 1e-12 ? '= ' : '≈ '; }
  function pct1(x) { var p = Math.round(x * 1000) / 10; return (p % 1 === 0 ? p.toFixed(0) : p.toFixed(1)) + ' %'; }
  function fPct(p) { var r = Math.round(p * 10) / 10; return (r % 1 === 0 ? r.toFixed(0) : r.toFixed(1)) + ' %'; }
  /* fracción apilada en HTML (notación vertical) */
  function frac(n, d, cls) { return '<span class="fil-frac' + (cls ? ' ' + cls : '') + '"><span class="fil-frac__n">' + n + '</span><span class="fil-frac__d">' + d + '</span></span>'; }
  /* fracción apilada en SVG: y es la altura de la raya */
  function fracSvg(x, y, n, d, s, c) {
    var w = Math.max(String(n).length, String(d).length) * s * 0.62 + 8;
    return T(r1(x), r1(y - 5), String(n), { s: s, c: c }) + '<line x1="' + r1(x - w / 2) + '" y1="' + r1(y) + '" x2="' + r1(x + w / 2) + '" y2="' + r1(y) + '" stroke="' + c + '" stroke-width="2"/>' + T(r1(x), r1(y + s + 1), String(d), { s: s, c: c });
  }
  function anchoT(t, s) { return String(t).replace(/<[^>]+>/g, '').length * s * 0.56; }
  /* renglón de piezas de SVG (texto y fracciones apiladas) que empieza en x; devuelve [svg, x final] */
  function piezas(x, y, ps, s) {
    var o = '', xx = x;
    ps.forEach(function (p) {
      if (p.fr) { var w = Math.max(String(p.fr[0]).length, String(p.fr[1]).length) * s * 0.62 + 8; o += fracSvg(xx + w / 2 + 2, y - s * 0.32, p.fr[0], p.fr[1], s, p.c); xx += w + 8; }
      else { o += T(r1(xx), y, p.t, { s: s, c: p.c, a: 'start' }); xx += anchoT(p.t, s) + 6; }
    });
    return [o, xx];
  }
  function rgbH(h) { var n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function hexR(c) { return '#' + c.map(function (x) { var s = Math.round(Math.max(0, Math.min(255, x))).toString(16); return s.length < 2 ? '0' + s : s; }).join(''); }
  function mezclaH(a, b, t) { var A = rgbH(a), B = rgbH(b); return hexR([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t]); }

  /* ======================================================================
     Figura 1: ¿cuándo decide tu voto? Modelo binomial (Brennan, SEP, §1): quienes votan se modelan «como si fueran monedas
     cargadas»; tu voto decide si las otras N personas quedan empatadas. P(k) = C(N, k)·q^k·(1 − q)^(N − k).
     ====================================================================== */
  var CV = { D: '#1D4ED8', R: '#C2410C', E: '#C92A2A', M: '#475569' };
  var BV = { D: ['#93C5FD', '#1D4ED8'], R: ['#FDBA74', '#C2410C'], E: ['#F87171', '#B91C1C'] };
  var VO = { N: 10, q: 0.5 };
  var PRE_V = [{ n: 'Elección cerrada', N: 10, q: 0.5 }, { n: 'D lleva ventaja', N: 10, q: 0.6 }, { n: 'Más votantes', N: 20, q: 0.5 }];
  function binom(N, k) { var r = 1; for (var i = 1; i <= k; i++) r = r * (N - k + i) / i; return Math.round(r); }
  function modeloV(N, q) {
    var P = [], h = N / 2, gD = 0, gR = 0, s = 0, k;
    for (k = 0; k <= N; k++) { var p = binom(N, k) * Math.pow(q, k) * Math.pow(1 - q, N - k); P.push(p); s += p; if (k > h) gD += p; else if (k < h) gR += p; }
    return { N: N, q: q, P: P, h: h, C: binom(N, h), e: P[h], gD: gD, gR: gR, suma: s, qh: Math.pow(q, h), rh: Math.pow(1 - q, h) };
  }
  function lado(k, h) { return k > h ? 'D' : (k < h ? 'R' : 'E'); }
  function q2(q) { return q.toFixed(2); }
  /* tabla de N grande: calculada con logaritmos y comprobada con PHP (ln C(N, N/2) = ln N! − 2 ln (N/2)!) */
  var GRANDE = [
    [100, ['7.96 × 10⁻²', '7.80 × 10⁻²', '4.82 × 10⁻²']],
    [10000, ['7.98 × 10⁻³', '1.08 × 10⁻³', '1.20 × 10⁻²⁴']],
    [1000000, ['7.98 × 10⁻⁴', '1.06 × 10⁻⁹⁰', '3.16 × 10⁻²¹⁸⁶']]
  ];
  var ITEMS_V = [
    { id: 'empate', nombre: 'El empate: tu voto decide', color: CV.E, info: '<p>Tu voto solo cambia el resultado si las otras N personas quedan empatadas: N/2 votos para cada candidatura. En el modelo binomial, P(empate) = C(N, N/2) · q<sup>N/2</sup> · (1 − q)<sup>N/2</sup>.</p><p>Es la barra roja; en 3D, la moneda dorada gira sobre ella.</p>' },
    { id: 'ganaD', nombre: 'Gana D sin tu voto', color: CV.D, info: '<p>Más de la mitad de las otras personas vota por D: el resultado ya está decidido, votes o no.</p>' },
    { id: 'ganaR', nombre: 'Gana R sin tu voto', color: CV.R, info: '<p>Más de la mitad de las otras personas vota por R: tu voto tampoco cambia el resultado.</p>' },
    { id: 'modelo', nombre: 'El modelo binomial', color: CV.M, info: '<p>«Los modelos binomiales del voto estiman la probabilidad de que un voto sea decisivo modelando a quienes votan como si fueran monedas cargadas» (Brennan, SEP; traducción propia). Cada persona vota por D con probabilidad q, sin depender de las demás.</p><p>Es un modelo: las elecciones reales no se comportan exactamente así.</p>' }
  ];
  function svgVoto(api) {
    var m = !!(api && api.movil), W = m ? 360 : 720, V = modeloV(VO.N, VO.q), N = V.N, h = V.h, k;
    var tit = 'Otras ' + N + ' personas votan; cada una vota por D con ' + (m ? '' : 'probabilidad ') + 'q = ' + q2(V.q);
    var lt = m ? parejos(tit, 34) : [tit];
    var s = lt.map(function (l, j) { return T(W / 2, 24 + j * 20, l, { s: 15.5, c: '#334155' }); }).join('');
    var yT = 24 + (lt.length - 1) * 20 + (m ? 30 : 34), H0 = m ? 190 : 226, yB = yT + H0;
    var x0 = m ? 52 : 80, x1 = m ? 346 : 704, slot = (x1 - x0) / (N + 1), bw = slot * 0.66, YM = 0.5;
    var gM = '<g data-id="modelo">', gD = '<g data-id="ganaD">', gR = '<g data-id="ganaR">', gE = '<g data-id="empate">';
    for (var t = 0; t <= 5; t++) {
      var yy = yB - t / 5 * H0;
      gM += '<line x1="' + x0 + '" y1="' + r1(yy) + '" x2="' + x1 + '" y2="' + r1(yy) + '" stroke="' + (t ? '#E2E8F0' : '#64748B') + '" stroke-width="' + (t ? 1 : 2) + '"/>' + T(x0 - 8, r1(yy + 5), (t / 10).toFixed(1), { s: 13.5, c: '#475569', a: 'end' });
    }
    var xt = m ? 14 : 24, ym = r1((yT + yB) / 2);
    gM += T(xt, ym, 'Probabilidad', { s: 13.5, c: '#334155', extra: ' transform="rotate(-90 ' + xt + ' ' + ym + ')"' });
    var paso = Math.max(1, Math.ceil(26 / slot)), etE = '';
    for (k = 0; k <= N; k++) {
      var p = V.P[k], hh = p / YM * H0, xc = x0 + slot * (k + 0.5), L = lado(k, h), col = BV[L];
      var bar = '<rect data-k="' + k + '" x="' + r1(xc - bw / 2) + '" y="' + r1(yB - hh) + '" width="' + r1(bw) + '" height="' + r1(Math.max(hh, 0)) + '" rx="' + (bw > 10 ? 3 : 1.5) + '" fill="' + col[0] + '" stroke="' + col[1] + '" stroke-width="' + (L === 'E' ? 2.4 : 1.5) + '"/>';
      var lab = (k === h || (k % paso === 0 && Math.abs(k - h) >= paso)) ? T(r1(xc), yB + 19, String(k), { s: 13.5, c: L === 'E' ? CV.E : '#334155' }) : '';
      if (L === 'D') gD += bar + lab; else if (L === 'R') gR += bar + lab;
      else { gE += bar + lab; etE = T(r1(xc), r1(yB - hh - 8), f3(p), { s: 14.5, c: CV.E, extra: HALO }); }
    }
    var yX = yB + (m ? 40 : 42);
    gM += T(W / 2, yX, 'Votos por D entre las otras ' + N + ' personas', { s: 13.5, c: '#334155' });
    var leg = function (x, y, L2, txt) { return '<rect x="' + r1(x) + '" y="' + (y - 11) + '" width="14" height="14" rx="3" fill="' + BV[L2][0] + '" stroke="' + BV[L2][1] + '" stroke-width="1.5"/>' + T(r1(x + 20), y + 1, txt, { s: 14, c: CV[L2], a: 'start' }); };
    var Ls = [['D', 'Gana D: ' + f3(V.gD)], ['R', 'Gana R: ' + f3(V.gR)], ['E', 'Empate, tu voto decide: ' + f3(V.e)]], yL = yX + (m ? 26 : 28);
    var pon = function (L2, g) { if (L2 === 'D') gD += g; else if (L2 === 'R') gR += g; else gE += g; };
    if (m) Ls.forEach(function (q, i) { pon(q[0], leg(24, yL + i * 22, q[0], q[1])); });
    else {
      var ws = Ls.map(function (q) { return anchoT(q[1], 14) + 20; }), xx = (W - (suma(ws) + 60)) / 2;
      Ls.forEach(function (q, i) { pon(q[0], leg(xx, yL, q[0], q[1])); xx += ws[i] + 30; });
    }
    var fo = 'P(empate) = C(' + N + ', ' + h + ') · ' + q2(V.q) + sup(h) + ' · ' + q2(1 - V.q) + sup(h), res = aprox(V.e) + f3(V.e) + ' (' + pct1(V.e) + ')', yF, H;
    if (m) { yF = yL + 2 * 22 + 34; gE += T(W / 2, yF, fo, { s: 15, c: '#334155' }) + T(W / 2, yF + 22, res, { s: 15, c: CV.E }); H = yF + 22 + 16; }
    else { yF = yL + 34; gE += T(W / 2, yF, fo + '  <tspan fill="' + CV.E + '">' + res + '</tspan>', { s: 15, c: '#334155' }); H = yF + 18; }
    var al = 'Modelo binomial del voto. Otras ' + N + ' personas votan; cada una vota por D con probabilidad ' + q2(V.q) + '. Probabilidad de que gane D sin tu voto: ' + f3(V.gD) + '; de que gane R: ' + f3(V.gR) + '; de empate, cuando tu voto decide: ' + f3(V.e) + '.';
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s +
      gM + '<title>El modelo binomial</title></g>' + gR + '<title>Gana R sin tu voto</title></g>' + gD + '<title>Gana D sin tu voto</title></g>' + gE + etE + '<title>El empate: tu voto decide</title></g></svg>';
  }
  /* 3D: una barra por cada número posible de votos por D (alto = probabilidad); la del empate, en rojo, con una moneda
     dorada que gira encima: tu voto. Encuadre calculado con PHP. */
  function escenaVoto(esc, M, api) {
    var m = !!(api && api.movil), RGB = M.color.rgb, d = {};
    var WX = m ? 3.5 : 6.6, BD = m ? 0.62 : 0.8, HS = m ? 3.6 : 5.0, RC = m ? 0.17 : 0.24;
    d.WX = WX; d.HS = HS; d.BD = BD; d.RC = RC;
    esc.agrega(M.caja(WX + (m ? 0.7 : 1.0), 0.06, m ? 1.7 : 2.1, { color: '#F1F5F9', arista: '#CBD5E1', pos: [0, -0.03, m ? 0.25 : 0.3], selec: false, capa: -2 }));
    d.barras = [];
    for (var k = 0; k <= 20; k++) {
      var b = M.caja(1, 1, 1, { id: 'modelo', color: '#93C5FD', arista: '#1E3A8A', pos: [0, 0.0005, 0], esc: [0.2, 0.001, BD] });
      d.barras.push(b); esc.agrega(b);
    }
    var mon = M.cilindro(RC, RC, m ? 0.045 : 0.06, 28, { color: '#FBBF24', arista: '#B45309', rot: [Math.PI / 2, 0, 0] });
    d.moneda = M.grupo([mon], { id: 'empate', pos: [0, 1, 0] });
    esc.agrega(d.moneda);
    /* «Gana D» y «Gana R» van en el borde frontal del piso, un poco abajo: así no tapan la base de las barras */
    var zf = m ? 1.1 : 1.35, yl = m ? -0.35 : -0.3;
    d.etqE = M.etiqueta([0, 1, 0], '', { id: 'empate', etqColor: RGB(CV.E), etqTexto: CV.E });
    d.etqD = M.etiqueta([WX / 2 - (m ? 0.55 : 0.8), yl, zf], '', { id: 'ganaD', etqColor: RGB(CV.D) });
    d.etqR = M.etiqueta([-WX / 2 + (m ? 0.55 : 0.8), yl, zf], '', { id: 'ganaR', etqColor: RGB(CV.R) });
    esc.agrega(d.etqE, d.etqD, d.etqR);
    d.fija = function (anima) {
      var V = modeloV(VO.N, VO.q), N = V.N, h = V.h, slot = WX / (N + 1), bw = slot * 0.66, ms = anima && !RMQ ? 600 : 0;
      d.barras.forEach(function (b2, k2) {
        if (k2 > N) { b2.visible = false; return; }
        var L = lado(k2, h), hh = Math.max(0.001, V.P[k2] * HS), x = -WX / 2 + slot * (k2 + 0.5);
        b2.visible = true; b2.id = L === 'D' ? 'ganaD' : (L === 'R' ? 'ganaR' : 'empate');
        b2.color = RGB(L === 'D' ? '#3B82F6' : (L === 'R' ? '#F97316' : '#EF4444')); b2.arista = RGB(BV[L][1]);
        esc.anima(b2, { pos: [x, hh / 2, 0], esc: [bw, hh, BD] }, ms);
      });
      var yE = V.e * HS;
      esc.anima(d.moneda, { pos: [0, yE + RC + (m ? 0.2 : 0.28), 0] }, ms);
      esc.anima(d.etqE, { pos: [0, yE + 2 * RC + (m ? 0.45 : 0.55), 0] }, ms);
      d.etqE.texto = (m ? 'Empate: ' : 'Empate, tu voto decide: ') + f3(V.e);
      d.etqD.texto = 'Gana D: ' + f3(V.gD); d.etqR.texto = 'Gana R: ' + f3(V.gR);
      esc._registra(); esc.pide();
    };
    esc.cada(function (t) { if (RMQ) return; d.moneda.rot = [0, t * 2.2, 0]; });
    d.fija(false);
    esc.datos = d;
  }
  /* Laboratorio: dos deslizadores (N y q); el cálculo con cada elemento en su color y el resultado en rojo */
  function calculoVoto() {
    var V = modeloV(VO.N, VO.q), N = V.N, h = V.h, q = V.q, r = 1 - q, o = '<ol class="fil-pasos2">';
    o += '<li data-k="d"><b>Datos.</b> <span class="fil-ln__f">' + nw('N = <b class="kn">' + N + '</b>') + ' otras personas</span> <span class="fil-ln__f">' + nw('q = <b class="kq">' + q2(q) + '</b>') + ' (vota por D)</span> <span class="fil-ln__f">' + nw('1 − q = <b class="kr">' + q2(r) + '</b>') + ' (vota por R)</span> Tu voto decide solo si hay empate: <b class="kn">' + h + '</b> ' + (h === 1 ? 'voto' : 'votos') + ' para cada lado.</li>';
    o += '<li data-k="f"><b>Modelo binomial.</b> <span class="fil-ln__f">' + nw('P(empate) = <b class="kc">C(N, N/2)</b>') + ' · ' + pot('<b class="kq">q</b>', 'N/2') + ' · ' + pot('<b class="kr">(1 − q)</b>', 'N/2') + '</span> <span class="fil-ln__f">' + nw('C(N, k) = ' + frac('N!', 'k! · (N − k)!')) + '</span></li>';
    o += '<li data-k="c"><b>Sustituye.</b> <span class="fil-ln__f">' + nw('<b class="kc">C(' + N + ', ' + h + ')</b> = ' + frac(N + '!', h + '! · ' + h + '!')) + ' ' + nw('= <b class="kc">' + miles(V.C) + '</b>') + '</span> <span class="fil-ln__f">' + nw(pot('<b class="kq">' + q2(q) + '</b>', h) + ' ' + igualA(V.qh)) + '</span> <span class="fil-ln__f">' + nw(pot('<b class="kr">' + q2(r) + '</b>', h) + ' ' + igualA(V.rh)) + '</span></li>';
    o += '<li data-k="c"><b>Multiplica.</b> <span class="fil-ln__f">' + nw('P(empate) = <b class="kc">' + miles(V.C) + '</b>') + ' ' + nw('× <b class="kq">' + num(V.qh) + '</b>') + ' ' + nw('× <b class="kr">' + num(V.rh) + '</b>') + ' ' + nw(aprox(V.e) + '<b class="kres">' + f3(V.e) + '</b>') + '</span></li>';
    o += '<li data-k="v"><b>Comprueba.</b> <span class="fil-ln__f">Suma de las ' + (N + 1) + ' barras ' + nw('= ' + V.suma.toFixed(3) + ' ✓') + '</span> <span class="fil-ln__f">' + nw('Gana D: ' + f3(V.gD)) + '</span> <span class="fil-ln__f">' + nw('Gana R: ' + f3(V.gR)) + '</span>' + (Math.abs(q - 0.5) < 1e-9 ? ' Con q = 0.50 la figura es simétrica: gana D y gana R valen lo mismo.' : '') + '</li>';
    o += '<li data-k="r"><b>Resultado.</b> <span class="fil-fr__res">' + nw('P(empate) ' + aprox(V.e) + f3(V.e) + ':') + ' en este modelo, tu voto decide en ' + pct1(V.e) + ' de los casos.</span> Si una candidatura lleva ventaja y hay muchas personas, la probabilidad se vuelve extremadamente pequeña (tabla de abajo).</li>';
    return o + '</ol>';
  }
  function tablaGrande() {
    return '<table class="table table-sm align-middle"><caption>Probabilidad de empate con muchas otras personas</caption><thead><tr><th scope="col">Otras personas (N)</th><th scope="col">q = 0.50</th><th scope="col">q = 0.51</th><th scope="col">q = 0.55</th></tr></thead><tbody>' +
      GRANDE.map(function (f) { return '<tr><th scope="row">' + miles(f[0]) + '</th>' + f[1].map(function (v) { return '<td class="fil-vo__res">' + v + '</td>'; }).join('') + '</tr>'; }).join('') +
      '</tbody></table><p class="fil-tabla__pie">Calculada con logaritmos y comprobada con PHP. Con q = 0.50 la probabilidad baja despacio; con una ventaja pequeña (q = 0.51 o 0.55) se vuelve extremadamente pequeña, como dicen los modelos binomiales (G. Brennan y Lomasky, 1993, en la SEP).</p>';
  }
  function labVoto(el) {
    el.innerHTML = '<div class="fil-vo"><div class="fil-vo__ctl">' +
      '<label class="fil-vo__r" style="--k:#1D4ED8"><span class="fil-vo__d">Otras personas que votan (N)</span><output data-o="N"></output><input type="range" min="2" max="20" step="2" data-v="N" aria-label="Número de otras personas que votan"></label>' +
      '<label class="fil-vo__r" style="--k:#0E7490"><span class="fil-vo__d">Probabilidad de que cada una vote por D (q)</span><output data-o="q"></output><input type="range" min="30" max="70" step="5" data-v="q" aria-label="Probabilidad de que cada persona vote por D, en por ciento"></label></div>' +
      '<div class="fil-ln__rs" role="group" aria-label="Casos de ejemplo">' + PRE_V.map(function (p, j) { return '<button type="button" class="btn-lab btn-lab--sec" data-pre="' + j + '" aria-pressed="false">' + p.n + '</button>'; }).join('') + '</div>' +
      '<p class="fil-ln__nota">Modelo binomial (Brennan, SEP): cada persona es como una moneda cargada que cae del lado de D con probabilidad q.</p>' +
      '<div class="fil-vo__calc" aria-live="polite"></div><div class="table-responsive fil-tabla fil-vo__tab">' + tablaGrande() + '</div></div>';
    var calc = el.querySelector('.fil-vo__calc');
    function pinta() {
      var rN = el.querySelector('[data-v="N"]'), rq = el.querySelector('[data-v="q"]');
      rN.value = VO.N; rq.value = Math.round(VO.q * 100);
      el.querySelector('[data-o="N"]').textContent = VO.N; el.querySelector('[data-o="q"]').textContent = q2(VO.q);
      rN.setAttribute('aria-valuetext', VO.N + ' personas'); rq.setAttribute('aria-valuetext', q2(VO.q));
      [].forEach.call(el.querySelectorAll('[data-pre]'), function (b) { var p = PRE_V[+b.getAttribute('data-pre')]; b.setAttribute('aria-pressed', p.N === VO.N && Math.abs(p.q - VO.q) < 1e-9 ? 'true' : 'false'); });
      calc.innerHTML = calculoVoto();
    }
    function aplica() {
      var api = FIL.figs.voto;
      if (api) { if (api.redibuja2d) api.redibuja2d(); if (api.esc && api.esc.datos) api.esc.datos.fija(true); }
      pinta();
    }
    el.addEventListener('input', function (ev) {
      var r = ev.target.closest('input[data-v]'); if (!r) return;
      if (r.getAttribute('data-v') === 'N') VO.N = Math.max(2, Math.min(20, 2 * Math.round(+r.value / 2)));
      else VO.q = Math.max(30, Math.min(70, 5 * Math.round(+r.value / 5))) / 100;
      aplica();
    });
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-pre]'); if (!b || !el.contains(b)) return;
      var p = PRE_V[+b.getAttribute('data-pre')]; VO.N = p.N; VO.q = p.q; aplica();
    });
    FIL.labs = FIL.labs || {};
    FIL.labs.voto = { estado: VO, modelo: modeloV, binom: binom, pinta: pinta, aplica: aplica, calculo: calculoVoto, presets: PRE_V, grande: GRANDE, num: num, sci: sci };
    pinta();
  }

  /* ======================================================================
     Figura 2: el pastizal común (Hardin, 1968). Lo que calcula cada pastor es de Hardin: +1 por la vaca que agrega y solo
     una fracción de −1 por el sobrepastoreo, que comparten todos. El pastizal es un modelo de esta página: caben 12 vacas;
     con más, el pasto baja en línea recta hasta acabarse con 24. Con reglas acordadas (Ostrom), cuota de ⌊12/n⌋ vacas.
     ====================================================================== */
  var CAP = 12, KP = ['#1D4ED8', '#0F766E', '#7C3AED', '#B45309', '#BE185D', '#475569'], CF = '#1D4ED8', CC = '#C2410C';
  /* tonos de texto de cada persona: contraste de al menos 4.5:1 sobre los fondos de los pasos */
  var KPT = ['#1D4ED8', '#0F766E', '#6D28D9', '#92400E', '#BE185D', '#475569'];
  var VERDE = '#BBF7D0', SECO = '#E7D3A3';
  var PZ = { n: 4, v: [2, 2, 2, 2], regla: false, ronda: 0 };
  function pastoPct(T2) { return T2 <= CAP ? 100 : Math.max(0, 100 * (2 * CAP - T2) / CAP); }
  function estadoP() {
    var T2 = suma(PZ.v), L = Math.floor(CAP / PZ.n), pc = pastoPct(T2);
    return { n: PZ.n, v: PZ.v.slice(), T: T2, L: L, pc: pc, regla: PZ.regla, ronda: PZ.ronda, ruina: pc <= 0, tope: PZ.regla && PZ.v.every(function (x) { return x >= L; }) };
  }
  function rondaP() {
    var E = estadoP(); if (E.ruina) return false;
    var cambio = false;
    PZ.v = PZ.v.map(function (x) { if (!PZ.regla || x < E.L) { cambio = true; return x + 1; } return x; });
    if (cambio) PZ.ronda++;
    return cambio;
  }
  function reiniciaP(n) { PZ.n = n || PZ.n; PZ.v = []; for (var i = 0; i < PZ.n; i++) PZ.v.push(2); PZ.ronda = 0; }
  /* vacas en orden de llegada, intercaladas por persona (así se ven revueltas en el pastizal común) */
  function ordenVacas(v) { var o = [], mx = Math.max.apply(null, v); for (var j = 0; j < mx; j++) for (var h = 0; h < v.length; h++) if (j < v[h]) o.push(h); return o; }
  /* totales de vacas desde el inicio (2 por persona) hasta la ruina o hasta la cuota, sin tocar el estado */
  function secuenciaP() {
    var v = [], i; for (i = 0; i < PZ.n; i++) v.push(2);
    var L = Math.floor(CAP / PZ.n), seq = [suma(v)];
    for (var r = 0; r < 30; r++) {
      if (pastoPct(suma(v)) <= 0) break;
      var c = false; v = v.map(function (x) { if (!PZ.regla || x < L) { c = true; return x + 1; } return x; });
      if (!c) break; seq.push(suma(v));
    }
    return seq;
  }
  function resultadoP(E) {
    if (E.regla) return 'Pasto: ' + fPct(E.pc) + '. Con la regla acordada, cada persona tiene a lo más ' + E.L + ' vacas: el total no pasa de ' + (E.n * E.L) + ' y el pastizal se conserva.';
    if (E.ruina) return 'Pasto: 0 %. Con ' + E.T + ' vacas el pastizal ya no da pasto: «la libertad en los comunes arruina a todos» (Hardin).';
    if (E.T <= CAP) return 'Pasto: 100 %. Todavía caben vacas, pero a cada persona le seguirá conviniendo agregar otra.';
    return 'Pasto: ' + fPct(E.pc) + '. A cada persona le conviene agregar otra vaca, pero si todas lo hacen, el pastizal se acaba.';
  }
  var ITEMS_P = [
    { id: 'pastizal', nombre: 'El pastizal común', color: '#15803D', info: '<p>«Imagine un pastizal abierto a todos» (Hardin, 1968; traducción propia).</p><p>En el modelo de esta página caben 12 vacas: con 12 o menos hay pasto para todas (100 %); con más, el pasto baja hasta acabarse con 24. En 3D, cada cuadro seco es pasto que se perdió.</p>' },
    { id: 'calculo', nombre: 'El cálculo de cada persona', color: CF, info: '<p>Hardin: agregar un animal tiene un componente positivo de casi +1, porque la venta es toda de su dueño, y uno negativo que es solo una fracción de −1, porque el sobrepastoreo lo comparten todos.</p><p>Si el daño se reparte por igual entre n personas (supuesto de esta página), el balance es +1 − 1/n, que siempre es positivo.</p><p>Si la vaca nueva todavía cabe (en este modelo caben 12), no hay sobrepastoreo y la cuenta es +1.</p>' },
    { id: 'vacas', nombre: 'Las vacas de cada persona', color: '#7C3AED', info: '<p>Cada color es una persona. En libre acceso, en cada ronda todas agregan una vaca: es «la conclusión a la que llega cada uno de los pastores racionales que comparten unos comunes» (Hardin; traducción propia).</p>' },
    { id: 'regla', nombre: 'Reglas acordadas (Ostrom)', color: '#92400E', info: '<p>La cerca y la regla representan dos principios de Ostrom: límites claramente definidos y reglas que deciden quienes usan el recurso. En el modelo, la regla es una cuota de ⌊12/n⌋ vacas por persona.</p><p>Actívala con el botón «Reglas acordadas (Ostrom)» del laboratorio.</p>' }
  ];
  /* una vaca de perfil: patas, cuerpo, cabeza, ojo y una mancha */
  function vaca2d(cx, cy, col, k) {
    var bw = 34 * k, bh = 17 * k, s = '';
    s += [-1, -0.4, 0.4, 1].map(function (f) { var x = cx + f * bw * 0.36; return '<line x1="' + r1(x) + '" y1="' + r1(cy + bh * 0.3) + '" x2="' + r1(x) + '" y2="' + r1(cy + bh * 0.5 + 9 * k) + '" stroke="' + col + '" stroke-width="' + r1(3 * k) + '" stroke-linecap="round"/>'; }).join('');
    s += '<rect x="' + r1(cx - bw / 2) + '" y="' + r1(cy - bh / 2) + '" width="' + r1(bw) + '" height="' + r1(bh) + '" rx="' + r1(8 * k) + '" fill="' + col + '"/>';
    s += '<circle cx="' + r1(cx + bw / 2 + 4 * k) + '" cy="' + r1(cy - bh * 0.45) + '" r="' + r1(8 * k) + '" fill="' + col + '"/>';
    s += '<circle cx="' + r1(cx + bw / 2 + 7 * k) + '" cy="' + r1(cy - bh * 0.55) + '" r="' + r1(1.8 * k) + '" fill="#FFFFFF"/>';
    s += '<ellipse cx="' + r1(cx - bw * 0.12) + '" cy="' + r1(cy - bh * 0.05) + '" rx="' + r1(6 * k) + '" ry="' + r1(4 * k) + '" fill="#FFFFFF" opacity=".85"/>';
    return s;
  }
  function svgPastizal(api) {
    var m = !!(api && api.movil), W = m ? 360 : 720, E = estadoP(), n = E.n, ord = ordenVacas(E.v);
    var tit = n + ' personas llevan sus vacas a un pastizal común (caben ' + CAP + ')';
    var lt = m ? parejos(tit, 32) : [tit];
    var s = lt.map(function (l, j) { return T(W / 2, 24 + j * 20, l, { s: 15.5, c: '#334155' }); }).join('');
    var py = 24 + (lt.length - 1) * 20 + (m ? 24 : 18), px = m ? 16 : 20, pw = m ? 328 : 400, ph = m ? 236 : 292;
    var cols = m ? 6 : 7, rows = m ? 5 : 4, NS = cols * rows, cw = pw / cols, ch = ph / rows, kv = m ? 0.82 : 1;
    var gP = '<g data-id="pastizal"><rect x="' + px + '" y="' + py + '" width="' + pw + '" height="' + ph + '" rx="18" fill="' + mezclaH(VERDE, SECO, 1 - E.pc / 100) + '" stroke="#4D7C0F" stroke-width="2"/>';
    var gV = '<g data-id="vacas">';
    ord.forEach(function (hh, i) {
      var sl = (i * (m ? 7 : 11)) % NS, c = sl % cols, r = Math.floor(sl / cols);
      var jx = (((sl * 5) % 7) - 3) * 1.8 * kv, jy = (((sl * 3) % 5) - 2) * 4 * kv;
      var cx = Math.max(px + 19 * kv, Math.min(px + pw - 31 * kv, px + cw * (c + 0.5) - 6 * kv + jx)), cy = py + ch * (r + 0.5) + jy;
      gV += vaca2d(cx, cy, KP[hh], kv);
    });
    var gR = '';
    if (E.regla) {
      gR = '<g data-id="regla"><rect x="' + (px - 6) + '" y="' + (py - 6) + '" width="' + (pw + 12) + '" height="' + (ph + 12) + '" rx="22" fill="none" stroke="#92400E" stroke-width="3"/>';
      var per = [], nxp = Math.round((pw + 12) / 40), nyp = Math.round((ph + 12) / 40), i, j;
      for (i = 0; i <= nxp; i++) { var x = px - 6 + (pw + 12) * i / nxp; per.push([x, py - 6], [x, py + ph + 6]); }
      for (j = 1; j < nyp; j++) { var y = py - 6 + (ph + 12) * j / nyp; per.push([px - 6, y], [px + pw + 6, y]); }
      gR += per.map(function (p) { return '<rect x="' + r1(p[0] - 3) + '" y="' + r1(p[1] - 7) + '" width="6" height="14" rx="2" fill="#92400E"/>'; }).join('');
      gR += T(px + 14, py + 24, 'Regla acordada: ' + E.L + ' vacas por persona', { s: 13.5, c: '#7C2D12', a: 'start', extra: HALO }) + '<title>Reglas acordadas (Ostrom)</title></g>';
    }
    /* el cálculo de cada persona (Hardin) */
    var ax = m ? 20 : 440, ay = m ? py + ph + 36 : py + 22, gC = '<g data-id="calculo">';
    gC += T(ax, ay, 'El cálculo de cada persona', { s: 14.5, c: '#0F172A', a: 'start' }) + T(ax, ay + 19, 'según Hardin (1968)', { s: 13.5, c: '#475569', a: 'start', w: 600 });
    var y1 = ay + 54, y2 = y1 + 40, y3 = y2 + 50;
    gC += T(ax, y1, '+1', { s: 19, c: CF, a: 'start' }) + T(ax + 40, y1 - 1, 'la venta es toda suya', { s: 13.5, c: '#1E3A8A', a: 'start', w: 600 });
    gC += piezas(ax, y2, [{ t: '−', c: CC }, { fr: [1, n], c: CC }], 17)[0] + T(ax + 40, y2 - 8, 'el sobrepastoreo se reparte', { s: 13.5, c: '#9A3412', a: 'start', w: 600 }) + T(ax + 40, y2 + 10, 'entre las ' + n + ' personas', { s: 13.5, c: '#9A3412', a: 'start', w: 600 });
    gC += piezas(ax, y3, [{ t: 'Balance: +1 −', c: '#334155' }, { fr: [1, n], c: CC }, { t: '=', c: '#334155' }, { fr: [n - 1, n], c: CV.E }], 15)[0];
    gC += T(ax, y3 + 34, 'Positivo: le conviene otra vaca.', { s: 13.5, c: CV.E, a: 'start' });
    var y5 = y3 + 58;
    if (E.T < CAP) { renglones('(Mientras caben, no hay sobrepastoreo: la cuenta es +1.)', 36).forEach(function (l, j) { gC += T(ax, y3 + 54 + j * 18, l, { s: 13.5, c: '#475569', a: 'start', w: 600 }); }); y5 += 34; }
    gC += '<title>El cálculo de cada persona</title></g>';
    var mw = m ? 320 : 264;
    gP += T(ax, y5, 'Vacas: ' + E.T + ' · caben ' + CAP, { s: 14.5, c: '#334155', a: 'start' }) +
      '<rect x="' + ax + '" y="' + (y5 + 10) + '" width="' + mw + '" height="14" rx="7" fill="#E2E8F0" stroke="#94A3B8"/>' +
      (E.pc > 0 ? '<rect x="' + ax + '" y="' + (y5 + 10) + '" width="' + r1(mw * E.pc / 100) + '" height="14" rx="7" fill="#22C55E"/>' : '') +
      T(ax, y5 + 46, 'Pasto: ' + fPct(E.pc), { s: 15.5, c: CV.E, a: 'start' }) + '<title>El pastizal común</title></g>';
    /* leyenda: una persona por color */
    var yl0 = m ? y5 + 80 : Math.max(py + ph, y5 + 46) + 32, porF = m ? 2 : 3, anF = m ? 168 : 228;
    E.v.forEach(function (x, i) {
      var lx = (m ? 16 : 24) + (i % porF) * anF, ly = yl0 + Math.floor(i / porF) * 22;
      gV += '<rect x="' + lx + '" y="' + (ly - 11) + '" width="14" height="14" rx="3" fill="' + KP[i] + '"/>' + T(lx + 20, ly + 1, 'Persona ' + (i + 1) + ': ' + x + ' vacas', { s: 13.5, c: KPT[i], a: 'start' });
    });
    gV += '<title>Las vacas de cada persona</title></g>';
    var yr = yl0 + (Math.ceil(n / porF) - 1) * 22 + 34, lr = parejos(resultadoP(E), m ? 38 : 84);
    var pie = lr.map(function (l, q) { return T(W / 2, yr + q * 20, l, { s: 15, c: CV.E }); }).join('');
    var H = yr + (lr.length - 1) * 20 + 18;
    var al = 'Pastizal común. ' + n + ' personas; vacas: ' + E.v.join(', ') + '; total ' + E.T + '; caben ' + CAP + '. Pasto: ' + fPct(E.pc) + '. Balance de cada persona: más 1 menos 1/' + n + ', igual a ' + (n - 1) + '/' + n + (E.T < CAP ? '; mientras caben, no hay sobrepastoreo y la cuenta es más 1' : '') + '. ' + (E.regla ? 'Con regla acordada de ' + E.L + ' vacas por persona. ' : '') + resultadoP(E);
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + gP + gV + gR + gC + pie + '</svg>';
  }
  /* 3D: el pastizal en cuadros (se secan cuando hay más vacas de las que caben), las vacas de cada persona, las personas al
     frente y, con las reglas acordadas, una cerca. Encuadre calculado con PHP. */
  function escenaPastizal(esc, M, api) {
    var m = !!(api && api.movil), RGB = M.color.rgb, d = {}, i, j;
    var NX = m ? 5 : 8, NZ = 5, TS = m ? 0.76 : 0.8, FW = NX * TS, FD = NZ * TS, KV = m ? 0.82 : 1;
    var SP = m ? 0.62 : 0.95, ZP = FD / 2 + (m ? 0.55 : 0.7), z0 = -FD / 2 - 0.35, z1 = ZP + 0.4;
    d.FW = FW; d.FD = FD;
    esc.agrega(M.caja(FW + 0.7, 0.04, z1 - z0, { color: '#E2E8F0', arista: '#CBD5E1', pos: [0, -0.02, (z0 + z1) / 2], selec: false, capa: -3 }));
    d.cuadros = [];
    for (i = 0; i < NX; i++) for (j = 0; j < NZ; j++) {
      var c0 = M.caja(TS * 0.97, 0.08, TS * 0.97, { id: 'pastizal', color: '#22C55E', arista: '#15803D', pos: [-FW / 2 + TS * (i + 0.5), 0.04, -FD / 2 + TS * (j + 0.5)], capa: -2 });
      d.cuadros.push(c0); esc.agrega(c0);
    }
    /* orden fijo en que se secan los cuadros */
    var NT = d.cuadros.length, RANGO = [];
    for (i = 0; i < NT; i++) RANGO[(i * 17) % NT] = i;
    d.rango = RANGO;
    /* lugares de las vacas: rejilla con pequeñas variaciones */
    var CX = m ? 5 : 7, CZ = m ? 5 : 4, NS = CX * CZ, lug = [];
    for (i = 0; i < NS; i++) {
      var sl = (i * (m ? 7 : 11)) % NS, cc = sl % CX, rr = Math.floor(sl / CX);
      lug.push([-FW / 2 + FW / CX * (cc + 0.5) + (((sl * 5) % 7) - 3) * 0.035, -FD / 2 + FD / CZ * (rr + 0.5) + (((sl * 3) % 5) - 2) * 0.05, ((sl * 37) % 360) * Math.PI / 180]);
    }
    function oscuro(c) { return M.color.mezcla(RGB(c), [0, 0, 0], 0.3); }
    function claro(c) { return M.color.mezcla(RGB(c), [255, 255, 255], 0.55); }
    d.vacas = lug.slice(0, 25).map(function (L) {
      var cu = M.caja(0.5 * KV, 0.26 * KV, 0.26 * KV, { pos: [0, 0.36 * KV, 0], color: KP[0], arista: '#0F172A' });
      var ca = M.caja(0.18 * KV, 0.18 * KV, 0.2 * KV, { pos: [0.33 * KV, 0.45 * KV, 0], color: KP[0] });
      var pa = [[-0.17, -0.08], [-0.17, 0.08], [0.17, -0.08], [0.17, 0.08]].map(function (q) { return M.caja(0.07 * KV, 0.24 * KV, 0.07 * KV, { pos: [q[0] * KV, 0.12 * KV, q[1] * KV], color: '#334155' }); });
      var g = M.grupo([cu, ca].concat(pa), { id: 'vacas', pos: [L[0], 0.08, L[1]], rot: [0, L[2], 0], esc: 0.001, visible: false });
      g.partes = [cu, ca]; esc.agrega(g); return g;
    });
    d.personas = KP.map(function (c) {
      var g = M.grupo([
        M.cilindro(0.12 * KV, 0.16 * KV, 0.5 * KV, 14, { pos: [0, 0.25 * KV, 0], color: c, arista: '#0F172A' }),
        M.esfera(0.12 * KV, 8, 12, { pos: [0, 0.64 * KV, 0], color: claro(c) })
      ], { id: 'vacas', pos: [0, 0, ZP] });
      esc.agrega(g); return g;
    });
    /* la cerca de las reglas acordadas: postes y dos travesaños */
    var fx = FW / 2 + 0.14, fz = FD / 2 + 0.14, postes = [], nxp = Math.round(2 * fx / 0.8), nzp = Math.round(2 * fz / 0.8);
    for (i = 0; i <= nxp; i++) { var x = -fx + 2 * fx * i / nxp; postes.push([x, -fz], [x, fz]); }
    for (j = 1; j < nzp; j++) { var z = -fz + 2 * fz * j / nzp; postes.push([-fx, z], [fx, z]); }
    d.cerca = M.grupo(postes.map(function (p) { return M.caja(0.07, 0.5, 0.07, { pos: [p[0], 0.25, p[1]], color: '#B45309', arista: '#78350F' }); }).concat([0.22, 0.42].map(function (y) {
      return M.linea([[-fx, y, -fz], [fx, y, -fz], [fx, y, fz], [-fx, y, fz]], { cerrada: true, color: '#92400E', ancho: 2.4 });
    })), { id: 'regla', visible: false });
    esc.agrega(d.cerca);
    d.etqP = M.etiqueta([m ? -1.25 : -1.6, 0.75, -FD / 2], '', { id: 'pastizal', etqColor: RGB('#15803D'), etqTexto: CV.E });
    d.etqV = M.etiqueta([m ? 1.25 : 1.6, 0.75, -FD / 2], '', { id: 'vacas', etqColor: RGB('#7C3AED') });
    d.etqB = M.etiqueta([0, m ? 0.98 : 1.12, ZP], '', { id: 'calculo', etqColor: RGB(CF), etqTexto: CV.E });
    d.etqR = M.etiqueta([m ? -fx : fx, 0.85, 0], '', { id: 'regla', etqColor: RGB('#92400E'), visible: false });
    esc.agrega(d.etqP, d.etqV, d.etqB, d.etqR);
    d.fija = function (anima) {
      var E = estadoP(), ord = ordenVacas(E.v), ms = anima && !RMQ ? 520 : 0, secos = Math.round((100 - E.pc) / 100 * NT);
      d.cuadros.forEach(function (c1, k) { var se = RANGO[k] < secos; c1.color = RGB(se ? '#D6B36A' : '#22C55E'); c1.arista = RGB(se ? '#A16207' : '#15803D'); });
      d.vacas.forEach(function (g, k) {
        if (k < ord.length) {
          var h = ord[k]; g.partes[0].color = RGB(KP[h]); g.partes[1].color = oscuro(KP[h]);
          /* sin animación (ms = 0), la escala queda en 1 aunque hubiera una transición a medias */
          if (!g.visible) { g.visible = true; g.esc = ms ? 0.001 : 1; }
          esc.anima(g, { esc: 1 }, g.esc === 1 ? 0 : ms);
        } else { g.visible = false; esc.anima(g, { esc: 0.001 }, 0); }
      });
      d.personas.forEach(function (g, h) { g.visible = h < E.n; g.pos = [(h - (E.n - 1) / 2) * SP, 0, ZP]; });
      d.cerca.visible = E.regla; d.etqR.visible = E.regla;
      d.etqR.texto = m ? 'Regla: ' + E.L + ' por persona' : 'Regla: ' + E.L + ' vacas por persona';
      d.etqP.texto = 'Pasto: ' + fPct(E.pc);
      d.etqV.texto = m ? E.T + ' vacas / ' + CAP : E.T + ' vacas (caben ' + CAP + ')';
      d.etqB.texto = (m ? 'Cada persona: +' : 'Balance de cada persona: +') + (E.T < CAP ? '1 (aún caben)' : (E.n - 1) + '/' + E.n);
      esc._registra(); esc.pide();
    };
    d.fija(false);
    esc.datos = d;
  }
  /* Laboratorio: rondas de libre acceso o con reglas acordadas; pasos con su color y el resultado en rojo */
  function calculoPastizal() {
    var E = estadoP(), n = E.n, o = '<ol class="fil-pasos2">', seq = secuenciaP();
    var vs = E.v.map(function (x, i) { return (i ? '+ ' : '') + '<b style="color:' + KPT[i] + '">' + x + '</b>' + (i === E.v.length - 1 ? ' = <b>' + E.T + '</b>' : ''); }).map(nw).join(' ');
    o += '<li data-k="d"><b>Datos.</b> <span class="fil-ln__f">' + nw('n = <b class="kn2">' + n + '</b>') + ' personas</span> <span class="fil-ln__f">Vacas: ' + vs + '</span> <span class="fil-ln__f">Caben ' + nw('C = <b>' + CAP + '</b>') + ' (modelo)</span></li>';
    o += '<li data-k="f"><b>Lo que calcula cada pastor (Hardin).</b> Al agregar un animal, el componente positivo es de casi <b class="kf1">+1</b>, porque la venta es toda suya; el negativo es solo una fracción de <b class="kc1">−1</b>, porque el sobrepastoreo lo comparten todos. Supuesto de esta página: el daño se reparte por igual, <span class="fil-ln__f"><b class="kc1">−' + frac(1, 'n') + '</b></span> para cada persona.</li>';
    o += '<li data-k="c"><b>Balance de una persona.</b> <span class="fil-ln__f">' + nw('<b class="kf1">+1</b> − ' + frac(1, n, 'kc1') + ' = ' + frac(n - 1, n, 'fil-frac--r')) + '</span> Es positivo: le conviene agregar otra vaca. «Y otra; y otra…» (Hardin).' + (E.T < CAP ? ' Mientras el total sea menor que ' + CAP + ' no hay sobrepastoreo, y la cuenta es +1.' : '') + '</li>';
    o += '<li data-k="c"><b>El pastizal (modelo).</b> ' + (E.T <= CAP ? '<span class="fil-ln__f">' + nw('T = ' + E.T + ' ≤ ' + CAP) + ' ' + nw('→ pasto = <b>100 %</b>') + '</span>' : (E.T >= 2 * CAP ? '<span class="fil-ln__f">' + nw('T = ' + E.T + ' ≥ ' + (2 * CAP)) + ' ' + nw('→ pasto = <b>0 %</b>') + '</span> Con 24 vacas o más ya no queda pasto.' : '<span class="fil-ln__f">' + nw(CAP + ' < T = ' + E.T + ' < ' + (2 * CAP)) + ' ' + nw('→ pasto = ' + frac('24 − ' + E.T, CAP) + ' × 100') + ' ' + nw((E.pc % 1 === 0 ? '=' : '≈') + ' <b>' + fPct(E.pc) + '</b>') + '</span>')) + '</li>';
    o += '<li data-k="v"><b>Comprueba.</b> ' + (E.regla ? 'Con la cuota de ⌊12/' + n + '⌋ = ' + E.L + ' vacas por persona, el total no pasa de ' + (n * E.L) + ': ' : 'Cada ronda suma ' + n + ' vacas, una por persona: ') + '<span class="fil-ln__f">' + seq.join(' → ') + '</span>' + (E.regla ? '' : ' Con ' + seq[seq.length - 1] + ' vacas el pasto llega a 0 %.') + '</li>';
    o += '<li data-k="r"><b>Resultado.</b> <span class="fil-fr__res">' + resultadoP(E) + '</span></li>';
    return o + '</ol>';
  }
  function labPastizal(el) {
    el.innerHTML = '<div class="fil-pz"><div class="fil-vo__ctl"><label class="fil-vo__r" style="--k:#7C3AED"><span class="fil-vo__d">Personas que llevan sus vacas (n)</span><output data-o="n"></output><input type="range" min="2" max="6" step="1" data-v="n" aria-label="Número de personas que comparten el pastizal"></label></div>' +
      '<div class="fil-ln__rs" role="group" aria-label="Acciones del pastizal"><button type="button" class="btn-lab" data-a="ronda">Una ronda: cada quien agrega una vaca</button><button type="button" class="btn-lab btn-lab--sec" data-a="reinicia">Reiniciar</button><button type="button" class="btn-lab btn-lab--sec" data-a="regla" aria-pressed="false">Reglas acordadas (Ostrom)</button></div>' +
      '<p class="fil-pz__estado" aria-live="polite"></p>' +
      '<p class="fil-ln__nota">Modelo de esta página, no de Hardin ni de Ostrom: caben 12 vacas; con más, el pasto baja hasta acabarse con 24. Cada persona empieza con 2 vacas. «Reglas acordadas» vuelve a empezar con una cuota de ⌊12/n⌋ vacas por persona.</p>' +
      '<div class="fil-pz__calc" aria-live="polite"></div></div>';
    var calc = el.querySelector('.fil-pz__calc'), est = el.querySelector('.fil-pz__estado');
    function pinta() {
      var E = estadoP(), rn = el.querySelector('[data-v="n"]'), br = el.querySelector('[data-a="ronda"]');
      rn.value = E.n; el.querySelector('[data-o="n"]').textContent = E.n; rn.setAttribute('aria-valuetext', E.n + ' personas');
      el.querySelector('[data-a="regla"]').setAttribute('aria-pressed', E.regla ? 'true' : 'false');
      br.disabled = E.ruina || E.tope;
      est.className = 'fil-pz__estado' + (E.ruina ? ' no' : (E.regla ? ' ok' : ''));
      est.textContent = (E.ronda ? 'Ronda ' + E.ronda + ': ' : 'Inicio: ') + E.T + ' vacas · pasto ' + fPct(E.pc) + '.' + (E.ruina ? ' Ya no queda pasto: no hay más rondas.' : (E.tope ? ' La regla no deja agregar más: cada persona ya tiene su cuota.' : ''));
      calc.innerHTML = calculoPastizal();
    }
    function aplica() {
      var api = FIL.figs.pastizal;
      if (api) { if (api.redibuja2d) api.redibuja2d(); if (api.esc && api.esc.datos) api.esc.datos.fija(true); }
      pinta();
    }
    el.addEventListener('input', function (ev) {
      var r = ev.target.closest('input[data-v="n"]'); if (!r) return;
      reiniciaP(Math.max(2, Math.min(6, Math.round(+r.value)))); aplica();
    });
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-a]'); if (!b || !el.contains(b)) return;
      var a = b.getAttribute('data-a');
      if (a === 'ronda') rondaP(); else if (a === 'reinicia') reiniciaP(); else if (a === 'regla') { PZ.regla = !PZ.regla; reiniciaP(); }
      aplica();
    });
    FIL.labs = FIL.labs || {};
    FIL.labs.pastizal = { estado: PZ, estadoP: estadoP, ronda: rondaP, reinicia: reiniciaP, pasto: pastoPct, secuencia: secuenciaP, resultado: resultadoP, orden: ordenVacas, pinta: pinta, aplica: aplica, calculo: calculoPastizal, CAP: CAP };
    pinta();
  }

  /* ======================================================================
     Categorías de los clasificadores
     ====================================================================== */
  var CATS_RE = [{ id: 'lib', nombre: 'Libertad', color: '#1D4ED8' }, { id: 'car', nombre: 'Carga de la prueba', color: '#0F766E' }, { id: 'pun', nombre: 'Punto de vista', color: '#7C3AED' },
    { id: 'uso', nombre: 'Uso del lenguaje', color: '#B45309' }, { id: 'cie', nombre: 'Cierre', color: '#C92A2A' }];
  var CATS_SJ = [{ id: 'eje', nombre: 'Ejemplos que refutan', color: '#7C3AED' }, { id: 'igu', nombre: 'El mismo criterio', color: '#1D4ED8' }, { id: 'con', nombre: 'Las consecuencias', color: '#B45309' }, { id: 'aut', nombre: 'Autoridad compartida', color: '#0F766E' }];
  var CATS_HO = [{ id: 'har', nombre: 'Hardin (1968)', color: '#C2410C' }, { id: 'ost', nombre: 'Ostrom', color: '#15803D' }];

  FIL.pagina({
    area: 'FIL', color: '#9A4A00',
    hero: { pregunta: '¿Cómo se argumenta bien sobre los problemas que nos importan hoy?', deco: ['?', '∴', '⚖', '✓', '✗', '%', '∑', '→'] },
    secciones: [
      {
        id: 'formatos', nav: '1. Formatos', apr: 2, titulo: 'Deliberar, dialogar, debatir y disertar', color: '#1D4ED8',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: para abrir el tema', h: ['¿Qué problema de hoy te preocupa más: la desigualdad de género, la participación ciudadana, la crisis socioambiental o el uso de las tecnologías?', '¿Alguna vez cambiaste de opinión sobre algo después de discutirlo? ¿Qué te convenció?'] },
          { t: 'p', h: 'La temática 2.5 del programa es «Argumentación filosófica sobre problemáticas contemporáneas tales como desigualdad de género, participación ciudadana, crisis socioambiental o usos de las tecnologías». Corresponde al segundo aprendizaje de la unidad: «Elabora argumentos sobre problemas contemporáneos a través de la deliberación, el diálogo, el debate y la disertación». En este tema verás esas cuatro maneras de argumentar y las aplicarás a los cuatro problemas que nombra el programa.' },
          { t: 'nota', k: 'dato', h: 'El programa de Filosofía incorpora cuatro ejes «que forman parte de los problemas que aquejan a la sociedad contemporánea»: ciudadanía, sustentabilidad, perspectiva de género y uso de las tecnologías. No son temas de una sola unidad, sino ejes que atraviesan las áreas y las asignaturas.' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '⚖', tit: 'Deliberación', tag: 'decidir qué hacer', color: '#7C3AED', h: 'Parte de una elección práctica: quienes participan ajustan metas y acciones para decidir qué hacer (Walton y Krabbe, en Groarke, SEP). La estudiaste en el tema 2.4.' },
            { ico: '⇄', tit: 'Diálogo', tag: 'discusión crítica', color: '#1D4ED8', h: 'Las estrategias de la unidad incluyen el «diálogo argumentativo (con base en reglas de procedimiento)» y la «discusión crítica». Para la pragmadialéctica, una discusión crítica busca resolver razonablemente una diferencia de opinión siguiendo etapas y reglas (Wikipedia, «Pragma-dialectics»).' },
            { ico: '⚔', tit: 'Debate', tag: 'posturas que se defienden', color: '#C2410C', h: 'Discusión en la que dos o más personas opinan acerca de uno o varios temas: cada una expone sus ideas y defiende sus opiniones e intereses. Quien modera anuncia el tema, describe la actividad, interviene si alguien levanta la voz, dice las conclusiones y se mantiene neutral (Wikipedia en español, «Debate»).' },
            { ico: '✎', tit: 'Disertación', tag: 'introducción, desarrollo y conclusión', color: '#0F766E', h: 'Ejercicio de argumentación normalizado, organizado generalmente en tres partes (introducción, desarrollo y conclusión), que suele responder a una pregunta o a un planteamiento previo. Su origen está en la <i>disputatio</i> medieval, y en Francia la disertación filosófica se usa en los liceos desde 1864 (Wikipedia en español, «Disertación»).' }
          ] },
          { t: 'h', h: 'La discusión crítica: cuatro etapas' },
          { t: 'p', h: 'La <b>pragmadialéctica</b> es la teoría de la argumentación de Frans H. van Eemeren y Rob Grootendorst. Para esta teoría, la argumentación es, idealmente, parte de una <b>discusión crítica</b>: una discusión dirigida a resolver de manera razonable una diferencia de opinión. El modelo ideal sirve para reconstruir discusiones reales y también como norma para evaluarlas (Wikipedia, «Pragma-dialectics»; Hansen, SEP). Su libro <i>Una teoría sistemática de la argumentación</i> (2011) está en la bibliografía de la unidad.' },
          { t: 'tabla', cab: ['Etapa', 'Qué hacen las partes'], filas: [
            ['<b>1. Confrontación</b>', 'Establecen que tienen una diferencia de opinión.'],
            ['<b>2. Apertura</b>', 'Deciden resolverla y fijan sus puntos de partida: acuerdan las reglas de la discusión y qué proposiciones pueden usar.'],
            ['<b>3. Argumentación</b>', 'Quien protagoniza defiende su punto de vista con argumentos que responden a las objeciones o a la duda de quien antagoniza.'],
            ['<b>4. Conclusión</b>', 'Evalúan en qué medida se resolvió la diferencia inicial y a favor de quién.']
          ], pie: 'Fuente: Wikipedia, «Pragma-dialectics» (van Eemeren y Grootendorst, 1984, 1992 y 2004); traducción propia.' },
          { t: 'h', h: 'Diez reglas para discutir' },
          { t: 'tabla', cab: ['Regla', 'Qué pide'], filas: [
            ['<b>1. Libertad</b>', 'Las partes no deben impedirse presentar puntos de vista ni ponerlos en duda.'],
            ['<b>2. Carga de la prueba</b>', 'Quien presenta un punto de vista está obligado a defenderlo si la otra parte se lo pide.'],
            ['<b>3. Punto de vista</b>', 'El ataque a un punto de vista debe referirse al que la otra parte de verdad presentó.'],
            ['<b>4. Relevancia</b>', 'Un punto de vista solo puede defenderse con argumentos que se refieran a él.'],
            ['<b>5. Premisa no expresada</b>', 'No se puede negar una premisa que uno mismo dejó implícita, ni presentar falsamente como premisa algo que la otra parte dejó sin expresar.'],
            ['<b>6. Punto de partida</b>', 'No se puede presentar falsamente una premisa como punto de partida aceptado, ni negar una premisa que sí es un punto de partida aceptado.'],
            ['<b>7. Esquema argumentativo</b>', 'Un punto de vista no queda defendido de manera concluyente si la defensa no usa un esquema argumentativo apropiado y aplicado correctamente.'],
            ['<b>8. Validez</b>', 'Solo se usan argumentos lógicamente válidos o que puedan volverse válidos al hacer explícitas una o más premisas no expresadas.'],
            ['<b>9. Cierre</b>', 'Una defensa fallida debe llevar a retirar el punto de vista, y una defensa concluyente debe llevar a la otra parte a retirar su duda.'],
            ['<b>10. Uso del lenguaje</b>', 'No se usan formulaciones poco claras o confusamente ambiguas, y las de la otra parte se interpretan con el mayor cuidado y exactitud posibles.']
          ], pie: 'Fuente: Wikipedia, «Pragma-dialectics» (van Eemeren, Grootendorst y Snoeck Henkemans, 2002, pp. 182-183; van Eemeren y Snoeck Henkemans, 2017, pp. 163-167); traducción propia.' },
          { t: 'nota', k: 'ojo', h: 'Para esta teoría, toda violación de las reglas es una <b>falacia</b>, porque frustra la resolución razonable de la diferencia de opinión. Por ejemplo, el <i>ad baculum</i> es una forma de intimidación que viola la regla de la libertad; el equívoco viola la regla del uso del lenguaje; y el <i>post hoc ergo propter hoc</i> viola la del esquema argumentativo. Por eso la teoría admite «falacias nuevas», como declarar intocable un punto de vista o evadir la carga de la prueba (van Eemeren, 2010, en Hansen, SEP). Las falacias clásicas las viste en el tema 2.3.' },
          { t: 'clasifica', tit: 'Laboratorio: ¿qué regla se viola?', h: 'Ejemplos para practicar. Lee cada intervención y elige la regla de la discusión crítica que viola.', cats: CATS_RE, items: [
            { txt: '«Si sigues defendiendo esa propuesta, le diré a todo el grupo que no te inviten al proyecto.»', cat: 'lib', por: 'Es una amenaza (<i>ad baculum</i>): intimida para impedir que la otra parte sostenga su punto de vista.' },
            { txt: '«De eso no se discute: mi postura sobre el uso del celular en clase es intocable.»', cat: 'lib', por: 'Declarar intocable un punto de vista rompe la libertad de criticar los puntos de vista.' },
            { txt: '«No tengo por qué dar razones: si crees que me equivoco, demuéstralo tú.»', cat: 'car', por: 'Evade la carga de la prueba: quien presenta un punto de vista debe defenderlo si se lo piden.' },
            { txt: '«Propones que la cafetería use menos plástico; o sea, quieres prohibir todo lo que tenga plástico.»', cat: 'pun', por: 'Ataca un punto de vista que la otra parte no presentó.' },
            { txt: '«Prometí proteger tus datos y lo cumplí: solo publiqué tu foto, y una foto no es un dato.»', cat: 'uso', por: 'Juega con el sentido de «datos» para librarse de lo que prometió: es un equívoco.' },
            { txt: '«Aunque no pudiste responder ninguna de las objeciones, sigues diciendo que tu plan es el mejor.»', cat: 'cie', por: 'Una defensa fallida debe llevar a retirar el punto de vista.' },
            { txt: '«Ya respondiste todas mis dudas con buenas razones, pero no acepto tu punto, porque no.»', cat: 'cie', por: 'Una defensa concluyente debe llevar a la otra parte a retirar su duda.' }
          ] }
        ]
      },
      {
        id: 'genero', nav: '2. Género', apr: 2, titulo: 'Desigualdad de género: argumentar por el derecho a saber', color: '#7C3AED',
        bloques: [
          { t: 'p', h: 'La desigualdad de género también se discute con argumentos. A fines del siglo XVII, en la Nueva España, Sor Juana Inés de la Cruz escribió uno de los textos más conocidos en defensa del derecho de las mujeres a estudiar. La bibliografía de la unidad incluye <i>Leer con conciencia de género. Una postura crítica</i> (Vargas, 2022).' },
          { t: 'linea', items: [
            { a: '1648', tit: 'Nace Juana Inés de Asbaje', color: '#7C3AED', h: 'En San Miguel Nepantla, cerca de la Ciudad de México, el 12 de noviembre.' },
            { a: '1669', tit: 'Entra al convento de Santa Paula', color: '#7C3AED', h: 'De las jerónimas, en la Ciudad de México. Ahí estudió, escribió y reunió una gran biblioteca hasta su muerte.' },
            { a: '1690', tit: 'La <i>Carta atenagórica</i>', color: '#C2410C', h: 'En noviembre, el obispo de Puebla, Manuel Fernández de Santa Cruz, publica sin su permiso la crítica de Sor Juana a un sermón del jesuita portugués António Vieira, junto con una carta propia, firmada «Sor Filotea de la Cruz», que la urge a dejar los estudios «profanos».' },
            { a: '1691', tit: 'La <i>Respuesta a Sor Filotea</i>', color: '#C92A2A', h: 'Fechada el 1 de marzo, defiende el derecho de las mujeres a la educación formal.' },
            { a: '1695', tit: 'Muere en su convento', color: '#475569', h: 'El 17 de abril, después de atender a otras monjas enfermas durante una epidemia.' },
            { a: '1700', tit: 'Se publica la <i>Respuesta</i>', color: '#475569', h: 'En <i>Fama y obras póstumas del Fénix de México</i> (Madrid).' }
          ] },
          { t: 'p', h: 'Fuentes de la línea de tiempo: Wikipedia, «Juana Inés de la Cruz» y «Respuesta a Sor Filotea de la Cruz».' },
          { t: 'cita', txt: '¿qué podemos saber las mujeres sino filosofías de cocina? […] Si Aristóteles hubiera guisado, mucho más hubiera escrito.', autor: 'Sor Juana Inés de la Cruz', obra: 'Respuesta a Sor Filotea de la Cruz', ref: '1691', nota: 'Texto de Ensayistas.org. Antes cuenta los «secretos naturales» que descubrió guisando: que un huevo se une y fríe en la manteca o aceite y se despedaza en el almíbar.' },
          { t: 'p', h: 'Sor Juana también cuenta que, al ver a dos niñas jugar con un trompo, hizo traer harina y cernerla para ver si el trompo describía círculos perfectos, «y hallé que no eran sino unas líneas espirales». Wikipedia llama a esto su «empirismo cotidiano»: sin acceso a la universidad, observaba la vida diaria.' },
          { t: 'h', h: '¿Cómo argumenta Sor Juana?' },
          { t: 'p', h: 'Esta página reconstruye cuatro estrategias argumentativas de la <i>Respuesta</i>. Los nombres son de esta página; los fragmentos son del texto.' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '∃', tit: 'Ejemplos que refutan', tag: 'contraejemplos', color: '#7C3AED', h: 'Contra la idea de que las mujeres no son aptas para el saber, enumera mujeres doctas de la Biblia y de la Antigüedad: Débora «dando leyes», la reina de Sabá, Aspasia Milesia, «que enseñó filosofía y retórica», Hipasia (Hipatia), «que enseñó astrología y leyó mucho tiempo en Alejandría»… y concluye que «todas no fueron más que mujeres doctas». Un solo caso basta para refutar una afirmación universal.' },
            { ico: '=', tit: 'El mismo criterio', tag: 'igualdad de trato', color: '#1D4ED8', h: 'Propone que no solo a las mujeres, «sino a los hombres, que con sólo serlo piensan que son sabios», se les prohíba interpretar las Sagradas Letras si no son «muy doctos y virtuosos»: el criterio es el saber, no el sexo. Y pregunta: «¿Llevar una opinión contraria de Vieyra fue en mí atrevimiento, y no lo fue en su Paternidad llevarla contra los tres Santos Padres de la Iglesia?».' },
            { ico: '→', tit: 'Las consecuencias', tag: 'argumento práctico', color: '#B45309', h: '«¡Oh cuántos daños se excusaran en nuestra república si las ancianas fueran doctas…!». Como no las hay, quien quiere educar a sus hijas tiene que llevar maestros hombres, algo que en su época se veía como un peligro, o las deja sin educación: «luego es grande daño el no haberlas».' },
            { ico: '✝', tit: 'Autoridad compartida', tag: 'puntos de partida comunes', color: '#0F766E', h: 'Argumenta desde lo que aceptan quienes la critican. A quienes, «atados al <i>Mulieres in Ecclesia taceant</i>» («que las mujeres callen en la iglesia»), condenan que las mujeres sepan y enseñen, les recuerda que el mismo apóstol san Pablo dijo «<i>bene docentes</i>» y pidió que las ancianas enseñaran. En términos de la discusión crítica, usa puntos de partida que la otra parte ya acepta.' }
          ] },
          { t: 'clasifica', tit: 'Laboratorio: ¿qué estrategia usa Sor Juana?', h: 'Fragmentos de la <i>Respuesta a Sor Filotea de la Cruz</i> (1691). Elige la estrategia de cada uno, según la reconstrucción de esta página.', cats: CATS_SJ, items: [
            { txt: '«Porque veo a una Débora dando leyes, así en lo militar como en lo político, y gobernando el pueblo donde había tantos varones doctos.»', cat: 'eje', por: 'Es un caso de una mujer docta: un ejemplo contra la idea de que las mujeres no son aptas para el saber.' },
            { txt: '«A una Aspasia Milesia que enseñó filosofía y retórica y fue maestra del filósofo Pericles. A una Hipasia que enseñó astrología y leyó mucho tiempo en Alejandría.»', cat: 'eje', por: 'Más ejemplos de mujeres doctas de la Antigüedad.' },
            { txt: '«¿Llevar una opinión contraria de Vieyra fue en mí atrevimiento, y no lo fue en su Paternidad llevarla contra los tres Santos Padres de la Iglesia?»', cat: 'igu', por: 'Pide que dos casos iguales se juzguen igual: si a Vieira se le permite discrepar, a ella también.' },
            { txt: '«no sólo a las mujeres, que por tan ineptas están tenidas, sino a los hombres, que con sólo serlo piensan que son sabios, se había de prohibir la interpretación de las Sagradas Letras, en no siendo muy doctos y virtuosos»', cat: 'igu', por: 'Aplica el mismo criterio (saber y virtud) a mujeres y a hombres.' },
            { txt: '«¡Oh cuántos daños se excusaran en nuestra república si las ancianas fueran doctas como Leta, y que supieran enseñar como manda San Pablo y mi Padre San Jerónimo!»', cat: 'con', por: 'Argumenta por los daños que se evitarían: las consecuencias.' },
            { txt: '«Esto debían considerar los que atados al Mulieres in Ecclesia taceant, blasfeman de que las mujeres sepan y enseñen; como que no fuera el mismo Apóstol el que dijo: bene docentes.»', cat: 'aut', por: 'Usa la autoridad que aceptan quienes la critican: el mismo apóstol san Pablo.' }
          ] },
          { t: 'h', h: 'Mill: ¿qué es la «naturaleza» de las mujeres?' },
          { t: 'p', h: 'En <i>El sometimiento de las mujeres</i> (1869), John Stuart Mill responde a un argumento muy común: que la naturaleza de cada sexo lo adapta a las funciones y a la posición que ya tiene.' },
          { t: 'cita', txt: 'Desde el terreno del sentido común y de la constitución de la mente humana, niego que alguien sepa, o pueda saber, la naturaleza de los dos sexos, mientras solo se les haya visto en la relación que hoy tienen entre sí. […] Lo que hoy se llama la naturaleza de las mujeres es algo eminentemente artificial: el resultado de una represión forzada en algunas direcciones y de un estímulo antinatural en otras.', autor: 'John Stuart Mill', obra: 'The Subjection of Women', ref: 'cap. I', nota: 'Traducción propia del texto del Proyecto Gutenberg.' },
          { t: 'p', h: 'Es una objeción a una premisa: el argumento por la naturaleza supone que conocemos esa naturaleza, pero lo que se ha observado son personas que viven en una relación desigual. Si esa premisa no se puede conocer, el argumento no prueba lo que pretende.' },
          { t: 'h', h: '¿Argumentar es hacer la guerra?' },
          { t: 'p', h: 'Muchas personas describen la discusión con palabras militares: se «ataca» una tesis, se «defiende» una postura, se «gana» un debate. George Lakoff y Mark Johnson tomaron la metáfora de «la discusión es una guerra» como ejemplo central de su libro <i>Metáforas de la vida cotidiana</i> (1980):' },
          { t: 'cita', txt: 'Aunque no hay una batalla física, hay una batalla verbal, y la estructura de una discusión (ataque, defensa, contraataque, etc.) lo refleja.', autor: 'George Lakoff y Mark Johnson', obra: 'Metaphors We Live By', ref: 'p. 4', nota: 'Traducción propia del pasaje que cita C. Hundleby en la SEP, «Feminist Perspectives on Argumentation», §1.1.' },
          { t: 'p', h: 'Janice Moulton (1983) llama <b>método adversarial</b> al estilo que domina la filosofía: las posturas opuestas se usan como pruebas unas de otras, y la que sobrevive al enfrentamiento gana «objetividad». Moulton observa que dar prioridad a la agresión, y asociarla con ciertas formas de masculinidad, es problemático: si se supone que el éxito exige agresión, quien discute tiene que parecer agresivo para parecer competente; las aportaciones hechas en otros estilos, incluidos los que se leen como femeninos, pueden no tomarse en cuenta, y una mujer puede parecer agresiva con solo afirmar su punto de vista (Hundleby, SEP).' },
          { t: 'nota', k: 'tip', h: 'Argumentar bien no es lo mismo que ganar. La discusión crítica busca resolver una diferencia de opinión de manera razonable, y su primera regla, la de la libertad, protege a todas las personas para presentar y cuestionar puntos de vista.' }
        ]
      },
      {
        id: 'votar', nav: '3. Votar', apr: 2, titulo: 'Participación ciudadana: ¿hay un deber de votar?', color: '#0F766E',
        bloques: [
          { t: 'p', h: '¿Por qué votar, si un solo voto casi nunca decide una elección? La SEP resume el debate filosófico sobre la racionalidad y la ética del voto (Brennan, «The Ethics and Rationality of Voting»). Según varias encuestas, la mayoría de la ciudadanía de las democracias contemporáneas cree que hay algún tipo de obligación moral de votar (Mackie, 2010), y la mayoría de quienes se dedican a la filosofía moral y política coincide (Schwitzgebel y Rust, 2010).' },
          { t: 'cita', txt: 'Puesto que los costos esperados de votar (incluidos los costos de oportunidad) parecen superar los beneficios esperados, y puesto que quienes votan siempre podrían hacer, en su lugar, alguna acción con utilidad total positiva, sorprende que alguien vote.', autor: 'Jason Brennan', obra: '«The Ethics and Rationality of Voting», SEP', ref: '§1', nota: 'Traducción propia. Es la «paradoja del voto» (Downs, 1957).' },
          { t: 'p', h: 'Supón que la única meta de una persona al votar es cambiar el resultado de una elección entre dos candidaturas, D y R. Según la SEP, el valor esperado de su voto es:' },
          { t: 'p', h: '<p class="fil-fx" role="math" aria-label="U sub v igual a p por la diferencia entre V de D y V de R, menos C"><b class="k-u">U<sub>v</sub></b> = <b class="k-p">p</b> · [<b class="k-v">V(D) − V(R)</b>] − <b class="k-c">C</b></p>' },
          { t: 'p', h: '<b class="k-p">p</b> es la probabilidad de que su voto sea decisivo; <b class="k-v">V(D) − V(R)</b>, la diferencia (en dinero) entre el valor esperado de las dos candidaturas; y <b class="k-c">C</b>, el costo de oportunidad de votar. A menos que <b class="k-p">p</b> · [<b class="k-v">V(D) − V(R)</b>] sea mayor que <b class="k-c">C</b>, votar es irracional para quien solo quiere cambiar el resultado. La SEP lo compara con la lotería: aunque ganarla valga mucho, eso no hace racional comprar un billete (Brennan, SEP, §1).' },
          { t: 'h', h: '¿Qué tan probable es que tu voto decida?' },
          { t: 'cita', txt: 'Los modelos binomiales del voto estiman la probabilidad de que un voto sea decisivo modelando a quienes votan como si fueran monedas cargadas y preguntando cuál es la probabilidad de que una moneda cargada salga cara exactamente el 50 % de las veces.', autor: 'Jason Brennan', obra: '«The Ethics and Rationality of Voting», SEP', ref: '§1', nota: 'Traducción propia. Según la SEP, estos modelos suelen implicar que, si alguna candidatura lleva ventaja, la probabilidad de ser decisivo es extremadamente pequeña (G. Brennan y Lomasky, 1993, pp. 56-57 y 119).' },
          { t: 'p', h: 'Si otras N personas votan y cada una vota por D con probabilidad q, tu voto decide cuando quedan empatadas, N/2 y N/2. Con la distribución binomial:' },
          { t: 'p', h: '<p class="fil-fx" role="math" aria-label="P de empate igual a C de N, N medios, por q a la N medios, por 1 menos q a la N medios">P(empate) = <b class="kc">C(N, N/2)</b> · <b class="kq">q</b><sup>N/2</sup> · <b class="kr">(1 − q)</b><sup>N/2</sup></p>' },
          { t: 'fig', cfg: { id: 'voto', titulo: '¿Cuándo decide tu voto?', desc: 'Distribución binomial de los votos por D entre otras N personas; la barra roja es el empate, el único caso en que tu voto decide.', items: ITEMS_V, svg: svgVoto, escena: escenaVoto, alSeleccionar: selFig,
            vista: { yaw: 0.3, pitch: 0.26, dist: 8.4, objetivo: [0, 1.25, 0.2], distMovil: 6.0, pitchMovil: 0.3, objetivoMovil: [0, 0.9, 0.15], autoGiro: 0, aspecto: 0.5, aspectoTableta: 0.6, aspectoMovil: 0.9 },
            pie: 'Modelo binomial (Brennan, SEP, §1; G. Brennan y Lomasky, 1993). Las 90 distribuciones del laboratorio se comprobaron con PHP. En 3D, cada barra es un número posible de votos por D; la moneda dorada, sobre la barra roja del empate, es tu voto.' } },
          { t: 'lab', tit: 'Laboratorio: ¿cuándo decide tu voto?', h: 'Mueve N y q y mira cómo cambia la barra roja en 2D y en 3D. ¿Qué pasa con el empate cuando hay más votantes? ¿Y cuando D lleva ventaja?', init: labVoto },
          { t: 'nota', k: 'dato', h: 'La SEP menciona dos estimaciones más. Un modelo estadístico basado en elecciones pasadas sugiere que, en los estados muy reñidos de una elección presidencial de Estados Unidos, un voto puede tener una probabilidad del orden de 1 en 10 millones de romper un empate (Edlin, Gelman y Kaplan, 2007). Y Barnett (2020) sostiene que la probabilidad de emitir el voto decisivo es de al menos 1/N, donde N es el número de personas que votan.' },
          { t: 'h', h: '¿Hay un deber moral de votar?' },
          { t: 'p', h: 'Como un voto casi nunca decide, un argumento plausible a favor del deber de votar no debería depender de que cada voto cambie el resultado, sino dar otra razón para votar de todos modos (Brennan, SEP, §2). Uno de los más populares es el <b>argumento de la generalización</b>:' },
          { t: 'cita', par: true, txt: '¿Y si todos se quedaran en casa y no votaran? ¡Los resultados serían desastrosos! Por lo tanto, cada quien debe votar.', autor: 'Loren Lomasky y Geoffrey Brennan', obra: '(2000)', ref: 'p. 75', nota: 'Paráfrasis del argumento que cita J. Brennan en la SEP, §2.' },
          { t: 'cita', par: true, txt: '¿Y si todos se quedaran en casa y no cultivaran? ¡Moriríamos de hambre! Por lo tanto, cada quien debe dedicarse a la agricultura.', autor: 'Loren Lomasky y Geoffrey Brennan', obra: '(2000)', ref: 'p. 76', nota: 'Paráfrasis de la parodia que cita J. Brennan en la SEP, §2.' },
          { t: 'p', h: 'La parodia tiene la misma forma y una conclusión absurda, así que esa forma no es buena: aunque sería desastroso que nadie hiciera algo, no se sigue que todos deban hacerlo, sino que importa que lo haga suficiente gente. Aun así, el argumento quizá tenga algo. Si una universidad pone un letrero que dice «No pise el césped recién plantado», el pasto no morirá si una persona lo pisa una vez, pero sería injusto permitírselo solo a ella; y con los impuestos pasa algo parecido. Quien pisa el césped mientras los demás lo rodean, o recibe protección policiaca sin pagar impuestos, se aprovecha del esfuerzo de los demás (Brennan, SEP, §2). ¿Quien no vota se aprovecha de quienes sí votan?' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '∀', tit: 'Generalización o bienes públicos', tag: 'deuda con la sociedad', color: '#0F766E', h: 'Quien se abstiene se aprovecha del buen gobierno que proveen quienes votan, o no paga su «deuda con la sociedad».' },
            { ico: '★', tit: 'Virtud cívica', color: '#1D4ED8', h: 'La ciudadanía tiene el deber de ejercer la virtud cívica y, por lo tanto, de votar.' },
            { ico: '⚠', tit: 'Complicidad', tag: 'Beerbohm, 2012', color: '#C2410C', h: 'Los representantes actúan en nombre de la ciudadanía; quien no vota (por resultados justos) es cómplice de las injusticias que comete su gobierno.' },
            { ico: '◉', tit: 'Moral del papel', tag: 'Elliott, 2023', color: '#7C3AED', h: 'La ciudadanía tiene el deber de cumplir su papel como integrante de un orden democrático.' }
          ] },
          { t: 'p', h: 'Fuente de los cuatro argumentos: Brennan, SEP, §2 (traducción propia).' },
          { t: 'nota', k: 'ojo', h: '<b>El problema de la particularidad.</b> Para mostrar que hay un deber de votar no basta con apelar a una meta que la ciudadanía tenga el deber de apoyar y decir que votar es una manera de apoyarla: hay que mostrar que votar es la única manera, o la manera requerida (J. Brennan, 2011a). El deber de fondo quizá se cumpla también haciendo voluntariado, escribiendo cartas o libros, donando o protestando. Por eso Brown (2023) sostiene que no hay un deber de votar, sino de hacer la parte justa del trabajo cívico útil. Maskivker (2019) responde: «¿por qué no las dos cosas?»; para quien ya está bien informado, votar es un caso de <b>ayuda fácil</b>, y si uno puede ayudar a otros con muy poco costo, debe hacerlo (Brennan, SEP, §2).' },
          { t: 'dialogo', tit: 'Un debate para practicar: ¿hay un deber moral de votar?', lineas: [
            ['Quien modera', 'La pregunta es si hay un deber moral de votar. Recordemos dos reglas: cada quien puede proponer y cuestionar (libertad), y quien afirma algo lo defiende si se lo piden (carga de la prueba).'],
            ['Quien argumenta', 'Sí lo hay. ¿Qué pasaría si nadie votara? Sería un desastre. Por lo tanto, debo votar.'],
            ['Quien cuestiona', 'Con esa forma también se probaría que todos debemos dedicarnos a la agricultura: si nadie cultivara, moriríamos de hambre. Que algo sea necesario no muestra que todos deban hacerlo; basta con que lo haga suficiente gente.'],
            ['Quien argumenta', 'Entonces lo replanteo: quien no vota se beneficia del gobierno que eligen los demás sin poner su parte, como quien pisa el césped recién plantado mientras los demás lo rodean.'],
            ['Quien cuestiona', 'Ese argumento es mejor, pero falta mostrar que votar es la única manera, o la manera requerida, de poner tu parte. También se ayuda haciendo voluntariado, escribiendo o donando.'],
            ['Quien modera', 'Anotemos el acuerdo y el desacuerdo: las dos partes aceptan que la parodia debilita la primera versión; queda abierto si votar es especial o es una forma más de trabajo cívico.']
          ], ref: 'Debate para practicar (no viene de una fuente). Los argumentos son los que presenta J. Brennan en la SEP: el de la generalización y su parodia (Lomasky y G. Brennan, 2000, pp. 75-76), el del césped y los impuestos, y el problema de la particularidad (J. Brennan, 2011a). La última intervención aplica la etapa de conclusión.' }
        ]
      },
      {
        id: 'comunes', nav: '4. Comunes', apr: 2, titulo: 'Crisis socioambiental: la tragedia de los comunes', color: '#15803D',
        bloques: [
          { t: 'p', h: 'En 1968, el ecólogo Garrett Hardin publicó en la revista <i>Science</i> «La tragedia de los comunes». Tomó el escenario de un folleto poco conocido de William Forster Lloyd (1833), en el que varios pastores compartían un terreno donde cada uno tenía derecho a dejar pastar a sus vacas, y lo llamó «tragedia» en el sentido del filósofo Whitehead: su esencia no es la infelicidad, sino que «reside en la solemnidad del implacable funcionamiento de las cosas» (Hardin, 1968; Wikipedia, «Tragedy of the commons»; traducción propia). Hardin lo describe así:' },
          { t: 'cita', txt: 'Imagine un pastizal abierto a todos. Es de esperar que cada pastor intente mantener en los comunes tantas cabezas de ganado como pueda. […] Como ser racional, cada pastor busca maximizar su ganancia. […] se pregunta: «¿Qué utilidad tiene para mí agregar un animal más a mi rebaño?». Esta utilidad tiene un componente negativo y uno positivo.', autor: 'Garrett Hardin', obra: 'The Tragedy of the Commons', ref: 'Science, 1968', nota: 'Traducción propia. El componente positivo es de casi +1, porque el pastor recibe todo lo que deja la venta del animal adicional; el negativo es solo una fracción de −1, porque los efectos del sobrepastoreo los comparten todos los pastores.' },
          { t: 'cita', txt: 'Pero esa es la conclusión a la que llega cada uno de los pastores racionales que comparten unos comunes. Ahí está la tragedia. Cada uno está atrapado en un sistema que lo obliga a aumentar su rebaño sin límite, en un mundo que es limitado. […] La libertad en los comunes arruina a todos.', autor: 'Garrett Hardin', obra: 'The Tragedy of the Commons', ref: 'Science, 1968', nota: 'Traducción propia.' },
          { t: 'fig', cfg: { id: 'pastizal', titulo: 'El pastizal común', desc: 'Un pastizal compartido: cada persona agrega vacas porque su balance es positivo, y el pasto se acaba; con reglas acordadas, el pastizal se conserva.', items: ITEMS_P, svg: svgPastizal, escena: escenaPastizal, alSeleccionar: selFig,
            vista: { yaw: 0.26, pitch: 0.8, dist: 9.2, objetivo: [0.3, -0.15, 0.8], distMovil: 7.6, pitchMovil: 0.92, objetivoMovil: [-0.3, 0, 0.7], autoGiro: 0, aspecto: 0.56, aspectoTableta: 0.6, aspectoMovil: 1.0 },
            pie: 'El cálculo de cada pastor es de Hardin (1968); el pastizal (caben 12 vacas) y la cuota son un modelo de esta página, comprobado con PHP. En 3D, cada cuadro seco es pasto perdido y la cerca aparece con las reglas acordadas.' } },
          { t: 'lab', tit: 'Laboratorio: el pastizal común', h: 'Elige cuántas personas comparten el pastizal y juega rondas. Después activa «Reglas acordadas (Ostrom)» y compara.', init: labPastizal },
          { t: 'p', h: 'Para Hardin, la tragedia también aparece «de manera inversa» en la contaminación: no se trata de sacar algo de los comunes, sino de meter algo, como drenaje o humos. «La persona racional encuentra que su parte del costo de los desechos que descarga en los comunes es menor que el costo de purificarlos antes de soltarlos» (traducción propia). Hardin llama <b>solución técnica</b> a la que solo pide un cambio en las técnicas de las ciencias naturales y poco o ningún cambio en los valores humanos o en las ideas de moralidad. Su tesis es que hay problemas «sin solución técnica» y que el «problema de la población», tal como suele concebirse, es uno de ellos (Hardin, 1968; traducción propia). Su propuesta:' },
          { t: 'cita', txt: 'La única clase de coerción que recomiendo es la coerción mutua, acordada mutuamente por la mayoría de las personas afectadas.', autor: 'Garrett Hardin', obra: 'The Tragedy of the Commons', ref: 'Science, 1968', nota: 'Traducción propia. Pone como ejemplo los impuestos: nadie los disfruta, pero se aceptan porque los impuestos voluntarios favorecerían a quienes no tienen conciencia.' },
          { t: 'h', h: 'Las críticas: Ostrom y la historia de los comunes' },
          { t: 'p', h: 'Elinor Ostrom y su equipo revisaron el trabajo de Hardin en 1999 y encontraron que la tragedia no es tan frecuente ni tan difícil de resolver como él sostenía, porque las comunidades locales a menudo encuentran por sí mismas soluciones al problema de los comunes; por ejemplo, un grupo de agricultores maneja desde 1517 unos comunes en los Alpes suizos. Otras críticas son históricas: Susan Jane Buck Cox (1985) habla más bien de un «triunfo de los comunes», porque las tierras comunales se usaron con éxito durante siglos. Hardin dijo después que debió titular su trabajo «La tragedia de los comunes no regulados». Y sus ideas sobre la sobrepoblación se han criticado como simplistas, eugenistas y racistas (Wikipedia, «Tragedy of the commons»).' },
          { t: 'tabla', cab: ['Principio de diseño', 'Qué significa'], filas: [
            ['<b>1. Límites claramente definidos</b>', 'Están claramente definidos quiénes tienen derecho a extraer unidades del recurso y también los límites del propio recurso.'],
            ['<b>2. Reglas adecuadas a las condiciones locales</b>', 'Las reglas que restringen el tiempo, el lugar, la tecnología o la cantidad que se extrae se relacionan con el trabajo, los materiales o el dinero del lugar.'],
            ['<b>3. Elección colectiva</b>', 'La mayoría de las personas afectadas por las reglas puede participar en modificarlas.'],
            ['<b>4. Monitoreo</b>', 'Quienes vigilan el recurso y la conducta de quienes lo usan rinden cuentas a estas personas, o son ellas mismas.'],
            ['<b>5. Sanciones graduadas</b>', 'A quien viola las reglas se le aplican sanciones graduadas, según la gravedad y el contexto de la falta, por parte de otras personas usuarias, de autoridades que les rinden cuentas o de ambas.'],
            ['<b>6. Resolución de conflictos</b>', 'Quienes usan el recurso y sus autoridades tienen acceso rápido a espacios locales y de bajo costo para resolver sus conflictos.'],
            ['<b>7. Derecho a organizarse</b>', 'Las autoridades externas no cuestionan el derecho de quienes usan el recurso a crear sus propias instituciones.'],
            ['<b>8. Organización anidada</b>', 'En recursos que forman parte de sistemas mayores, el uso, la provisión, el monitoreo, la aplicación de reglas, la resolución de conflictos y el gobierno se organizan en varias capas.']
          ], pie: 'Fuente: E. Ostrom, <i>Governing the Commons</i> (1990), según Wikipedia, «Elinor Ostrom»; traducción propia. Ostrom los encontró en las instituciones duraderas que estudió.' },
          { t: 'nota', k: 'dato', h: 'En 2009, Elinor Ostrom fue la primera mujer en recibir el Premio Nobel de Economía, que compartió con Oliver E. Williamson. Advirtió contra buscar una «panacea» única y propuso un enfoque <b>policéntrico</b>: tomar las decisiones lo más cerca posible del lugar de los hechos y de quienes participan (Wikipedia, «Elinor Ostrom»).' },
          { t: 'clasifica', tit: 'Laboratorio: ¿Hardin u Ostrom?', h: 'Decide de quién es cada idea, según las fuentes de esta página.', cats: CATS_HO, items: [
            { txt: 'Cada pastor busca maximizar su ganancia y concluye que lo sensato es agregar otro animal a su rebaño.', cat: 'har', por: 'Es el razonamiento del pastor que describe Hardin (1968).' },
            { txt: 'La libertad en los comunes arruina a todos.', cat: 'har', por: 'Es la conclusión de Hardin.' },
            { txt: 'La única coerción que se recomienda es la mutua, acordada por la mayoría de las personas afectadas.', cat: 'har', por: 'Es la propuesta de Hardin: coerción mutua, mutuamente acordada.' },
            { txt: 'Hay problemas «sin solución técnica»: no se resuelven solo con un cambio en las técnicas de las ciencias naturales.', cat: 'har', por: 'Hardin define la solución técnica como la que pide poco o ningún cambio en los valores humanos o en las ideas de moralidad, y sostiene que hay problemas que no la tienen.' },
            { txt: 'Las comunidades locales a menudo encuentran por sí mismas soluciones al problema de los comunes.', cat: 'ost', por: 'Es lo que encontraron Ostrom y su equipo (1999).' },
            { txt: 'Quienes vigilan el recurso rinden cuentas a quienes lo usan, o son ellas mismas.', cat: 'ost', por: 'Es el principio de monitoreo de Ostrom.' },
            { txt: 'A quien viola las reglas se le aplican sanciones graduadas, según la gravedad de la falta.', cat: 'ost', por: 'Es el principio de sanciones graduadas.' },
            { txt: 'No hay una sola «panacea»: conviene decidir lo más cerca posible del lugar de los hechos.', cat: 'ost', por: 'Es el enfoque policéntrico de Ostrom.' }
          ] }
        ]
      },
      {
        id: 'tecnologias', nav: '5. Tecnologías', apr: 2, titulo: 'Usos de las tecnologías: privacidad y control', color: '#B45309',
        bloques: [
          { t: 'p', h: '«Si no tienes nada que ocultar, no tienes nada que temer». Con frases así se defiende que una persona no tiene razones para temer la vigilancia, a menos que tema que descubran algo malo que hizo (Wikipedia, «Nothing to hide argument»). El experto en seguridad informática Bruce Schneier la llamó la «réplica más común contra quienes defienden la privacidad».' },
          { t: 'p', h: 'Reconstrucción de esta página, con la premisa que el argumento deja sin decir:' },
          { t: 'p', h: '<ol class="fil-so__arg fil-ta__arg"><li><b>Premisa 1.</b> Si no haces nada malo, no tienes nada que ocultar.</li><li><b>Premisa 2 (no expresada).</b> La privacidad solo sirve para ocultar algo malo.</li><li class="c">Conclusión: si no haces nada malo, no tienes razones para oponerte a la vigilancia.</li></ol>' },
          { t: 'p', h: 'Hacer explícita la premisa no expresada es lo que pide la regla 5 de la discusión crítica: así se puede discutir lo que el argumento de verdad supone. Las críticas apuntan justo ahí:' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '◌', tit: 'Una idea estrecha de privacidad', tag: 'Daniel J. Solove', color: '#1D4ED8', h: 'El argumento obliga a discutir con su idea estrecha de la privacidad. Sin derechos de privacidad, un gobierno podría dañar a la ciudadanía filtrando información sensible, usándola para negarle servicios aunque no haya cometido ningún delito, o simplemente por error.' },
            { ico: '⊕', tit: 'Lo irrelevante también cuesta', tag: 'Ignacio Cofone', color: '#0F766E', h: 'El argumento falla en sus propios términos: cuando se revela información relevante, también se revela información irrelevante, que tiene costos de privacidad y puede llevar a la discriminación o a otros daños.' },
            { ico: '◐', tit: 'Un espacio íntimo', tag: 'Emilio Mordini', color: '#7C3AED', h: 'El argumento es paradójico: nadie necesita tener algo malo que esconder para estar escondiendo algo. Hace falta un espacio íntimo, oculto y de acceso restringido, porque las personas se vuelven individuos cuando descubren que pueden ocultar algo a los demás.' },
            { ico: '⇆', tit: 'Libertad contra control', tag: 'Bruce Schneier', color: '#C2410C', h: 'La elección no es entre «seguridad y privacidad», sino entre «libertad y control».' }
          ] },
          { t: 'p', h: 'Fuente de las cuatro críticas: Wikipedia, «Nothing to hide argument» (Solove, 2011; Cofone, 2020 y 2023; Mordini, 2008; Schneier, 2006); traducción propia.' },
          { t: 'h', h: 'El dilema de Collingridge' },
          { t: 'p', h: 'En <i>El control social de la tecnología</i> (1980), David Collingridge describió un doble aprieto para quien quiere orientar o controlar el desarrollo de una tecnología. Es un punto de referencia en los debates sobre evaluación de tecnologías (Wikipedia, «Collingridge dilemma»).' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '?', tit: 'Problema de información', color: '#1D4ED8', h: 'Los efectos de una tecnología no se pueden predecir con facilidad hasta que está muy desarrollada y se usa mucho.' },
            { ico: '⛓', tit: 'Problema de poder', color: '#C92A2A', h: 'Cuando la tecnología ya se arraigó, controlarla o cambiarla es difícil.' }
          ] },
          { t: 'cita', txt: 'Cuando el cambio es fácil, no se puede prever que haga falta; cuando la necesidad de cambiar es evidente, el cambio se ha vuelto caro, difícil y lento.', autor: 'David Collingridge', obra: 'citado por Evgeny Morozov', ref: '(Wikipedia, «Collingridge dilemma»)', nota: 'Traducción propia.' },
          { t: 'p', h: 'Su propuesta no era exactamente el principio de precaución, sino un <b>ensayo y error inteligente</b>: el poder de decisión se mantiene descentralizado, los cambios son manejables, las tecnologías y las infraestructuras se diseñan para ser flexibles, y todo el proceso se orienta a aprender rápido con el menor costo posible (Wikipedia, «Collingridge dilemma»).' },
          { t: 'intenta', tit: 'Actividad: una disertación en tres partes', h: ['1. Elige una pregunta sobre uno de los cuatro problemas. Por ejemplo: «¿Deben instalarse cámaras con reconocimiento facial en el plantel?» o «¿Hay un deber moral de votar?».', '2. Introducción: plantea la pregunta, explica por qué importa y anuncia tu respuesta.', '3. Desarrollo: da al menos dos argumentos con sus premisas, incluidas las que suelen quedar sin decir; presenta una objeción fuerte y respóndela.', '4. Conclusión: resume tus razones y responde la pregunta.', '5. Revisa tu texto con las diez reglas: ¿atacas lo que la otra postura de verdad dice? ¿Usas términos claros?'] },
          { t: 'nota', k: 'tip', h: 'Los cuatro problemas de este tema se parecen: en todos hay razones a favor y en contra, desacuerdos que no se resuelven solo con datos y decisiones que nos afectan a todas las personas. Por eso conviene discutirlos con reglas, como pide el programa: «posibilitar el diálogo y la construcción de acuerdos en la resolución razonada y pacífica de conflictos».' }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Etapas', q: 'En la discusión crítica, ¿en qué etapa las partes acuerdan las reglas de la discusión y qué proposiciones pueden usar?', ops: ['Confrontación', 'Apertura', 'Argumentación', 'Conclusión'], ok: 1,
          porOps: ['En la confrontación solo establecen que tienen una diferencia de opinión.', 'Correcto: en la apertura deciden resolverla y fijan sus puntos de partida.', 'En la argumentación se defiende el punto de vista ante las objeciones.', 'En la conclusión se evalúa si se resolvió la diferencia y a favor de quién.'],
          pasos: [['Confrontación:', 'hay una diferencia de opinión.'], ['Apertura:', 'reglas y puntos de partida.'], ['Argumentación:', 'defensa ante las objeciones.'], ['Conclusión:', '¿se resolvió?, ¿a favor de quién?']] },
        { t: 'ordena', tema: 'Discusión crítica', q: 'Ordena las cuatro etapas de la discusión crítica, de la primera a la última.', mostrar: ['Evalúan en qué medida se resolvió la diferencia de opinión y a favor de quién.', 'Establecen que tienen una diferencia de opinión.', 'Quien protagoniza defiende su punto de vista ante las objeciones o la duda de quien antagoniza.', 'Deciden resolver la diferencia y acuerdan las reglas y los puntos de partida.'], orden: [4, 1, 3, 2],
          pasos: [['1. Confrontación:', 'se establece la diferencia de opinión.'], ['2. Apertura:', 'reglas y puntos de partida.'], ['3. Argumentación:', 'defensa del punto de vista.'], ['4. Conclusión:', 'evaluación del resultado.']] },
        { t: 'relaciona', tema: 'Reglas', q: 'Relaciona cada regla de la discusión crítica con lo que pide.', pares: [
          ['Libertad', 'No impedir que la otra parte presente o ponga en duda un punto de vista'],
          ['Carga de la prueba', 'Defender el propio punto de vista si la otra parte lo pide'],
          ['Punto de vista', 'Atacar el punto de vista que la otra parte de verdad presentó'],
          ['Premisa no expresada', 'No negar lo que uno dejó implícito ni atribuir a la otra parte premisas que no dejó'],
          ['Uso del lenguaje', 'Evitar formulaciones poco claras o ambiguas e interpretar con cuidado a la otra parte']
        ], pasos: [['Confrontación:', 'libertad.'], ['Apertura y argumentación:', 'carga de la prueba, punto de vista y premisa no expresada.'], ['En todas las etapas:', 'uso claro del lenguaje.']] },
        { t: 'vf', tema: 'El voto', q: 'Según la SEP («The Ethics and Rationality of Voting»), indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'Según la paradoja del voto, sorprende que alguien vote, porque los costos esperados de votar parecen superar sus beneficios esperados.', v: true, por: 'Es la paradoja del voto (Downs, 1957).' },
          { txt: 'Los modelos binomiales tratan a quienes votan como si fueran monedas cargadas.', v: true, por: 'Así estiman la probabilidad de que un voto sea decisivo.' },
          { txt: 'Según la fórmula Uv = p · [V(D) − V(R)] − C, votar para cambiar el resultado es racional aunque p · [V(D) − V(R)] sea menor que C.', v: false, por: 'Solo es racional si p · [V(D) − V(R)] es mayor que C.' },
          { txt: 'La parodia del agricultor muestra que, si sería desastroso que nadie hiciera algo, todos deben hacerlo.', v: false, por: 'Muestra lo contrario: eso no se sigue; basta con que lo haga suficiente gente.' },
          { txt: 'El problema de la particularidad pide mostrar que votar es la única manera, o la manera requerida, de cumplir el deber de fondo.', v: true, por: 'No basta con que votar sea una manera entre muchas (J. Brennan, 2011a).' }
        ], pasos: [['Paradoja:', 'costos esperados mayores que beneficios esperados.'], ['Fórmula:', 'votar es racional si p · [V(D) − V(R)] > C.'], ['Particularidad:', '¿por qué votar y no otra forma de trabajo cívico?']] },
        { t: 'completa', tema: 'Modelo binomial', q: 'Otras N = 4 personas votan y cada una vota por D con q = 0.5. Calcula la probabilidad de empate (tu voto decide).', huecos: [
          { l: 'C(4, 2) = ______', r: ['6'] },
          { l: '0.5⁴ = q² · (1 − q)² = ______', r: ['0.0625', '.0625', '1/16'] },
          { l: 'P(empate) = 6 × 0.0625 = ______', r: ['0.375', '.375', '3/8'] },
          { l: 'En porcentaje: ______ %', r: ['37.5', '37.5%', '37.5 %'] }
        ], pasos: [['Combinaciones:', 'C(4, 2) = 4! / (2! · 2!) = 24 / 4 = 6.'], ['Potencias:', '0.5² · 0.5² = 0.25 × 0.25 = 0.0625.'], ['Resultado:', '6 × 0.0625 = 0.375, es decir, 37.5 %.']] },
        { t: 'completa', tema: 'El pastizal', q: 'Con el modelo del pastizal de esta página (caben 12 vacas), hay n = 5 personas. Escribe los resultados.', huecos: [
          { l: 'Balance de una persona: +1 − 1/5 = ______', r: ['4/5', '0.8', '.8', '+4/5', '+0.8'] },
          { l: 'Si hay 15 vacas y cada una de las 5 personas agrega una, quedan ______ vacas.', r: ['20'] },
          { l: 'Pasto = (24 − 20) / 12 × 100 = ______ % (redondea a una cifra decimal)', r: ['33.3', '33.3%', '33.3 %'] }
        ], pasos: [['Balance:', '1 − 1/5 = 4/5 = 0.8: es positivo, así que conviene agregar otra vaca.'], ['Vacas:', '15 + 5 = 20.'], ['Pasto:', '(24 − 20) / 12 = 4/12 = 0.333…; por 100, 33.3 %.']] },
        { t: 'opcion', tema: 'Nada que ocultar', q: 'En la reconstrucción de esta página del argumento de «nada que ocultar», ¿cuál es la premisa no expresada que discuten sus críticos?', ops: ['Que la vigilancia del gobierno siempre es ilegal', 'Que la privacidad solo sirve para ocultar algo malo', 'Que nadie hace nunca nada malo', 'Que la seguridad no importa'], ok: 1,
          porOps: ['El argumento no dice eso.', 'Correcto: es la idea estrecha de privacidad que critica Solove, y la que Mordini y Cofone ponen en duda.', 'El argumento no lo supone: solo dice que quien no hace nada malo no tiene nada que temer.', 'Nadie en el debate sostiene eso.'],
          pasos: [['Premisa 1:', 'si no haces nada malo, no tienes nada que ocultar.'], ['Premisa 2 (no expresada):', 'la privacidad solo sirve para ocultar algo malo.'], ['Regla 5:', 'hacer explícita la premisa permite discutirla.']] },
        { t: 'relaciona', tema: 'Ostrom', q: 'Relaciona cada principio de diseño de Ostrom con su descripción.', pares: [
          ['Límites definidos', 'Se sabe quién puede usar el recurso y hasta dónde llega'],
          ['Elección colectiva', 'Las personas afectadas por las reglas pueden participar en cambiarlas'],
          ['Monitoreo', 'Quien vigila rinde cuentas a quienes usan el recurso'],
          ['Sanciones graduadas', 'La sanción depende de la gravedad de la falta'],
          ['Resolución de conflictos', 'Hay espacios locales, rápidos y baratos para resolver disputas']
        ], pasos: [['Ostrom (1990):', 'principios presentes en las instituciones duraderas que manejan recursos de uso común.'], ['Idea central:', 'las reglas las hacen, vigilan y cambian quienes usan el recurso.']] },
        { t: 'abierta', tema: 'Tu disertación', q: 'Escribe una disertación breve (introducción, desarrollo y conclusión) sobre una de las cuatro problemáticas del tema. Incluye una objeción y tu respuesta, y revisa que no violes las reglas de la discusión crítica.', criterios: ['Planteé una pregunta clara y anuncié mi respuesta en la introducción.', 'Di al menos dos argumentos e hice explícitas sus premisas no expresadas.', 'Presenté una objeción fuerte, sin deformarla, y la respondí.', 'Usé términos claros y no ataqué a ninguna persona.', 'La conclusión resume mis razones y responde la pregunta.'],
          por: 'Respuesta modelo (ejemplo para practicar). Introducción: ¿hay un deber moral de votar? Sostengo que sí, aunque un voto casi nunca decide una elección. Desarrollo: primero, quien no vota se beneficia del gobierno que eligen los demás sin poner su parte, como quien pisa el césped que los demás cuidan. Segundo, para quien ya está bien informado votar es una ayuda fácil: cuesta poco y puede ayudar a otras personas. Objeción: el problema de la particularidad; mi parte también podría ponerla con voluntariado o escribiendo. Respuesta: esas acciones son valiosas, pero no se excluyen; puedo hacer las dos cosas, como propone Maskivker. Conclusión: hay buenas razones para votar, aunque el deber no dependa de que mi voto decida.' }
      ]
    },
    glosario: [
      ['Discusión crítica', 'Discusión dirigida a resolver de manera razonable una diferencia de opinión; modelo ideal de la pragmadialéctica.', 'Wikipedia, «Pragma-dialectics»'],
      ['Etapas de la discusión crítica', 'Confrontación, apertura, argumentación y conclusión.', 'van Eemeren y Grootendorst, en Wikipedia'],
      ['Regla de la libertad', 'Las partes no deben impedirse presentar puntos de vista ni ponerlos en duda.', 'Wikipedia, «Pragma-dialectics»'],
      ['Regla de la carga de la prueba', 'Quien presenta un punto de vista debe defenderlo si la otra parte se lo pide.', 'Wikipedia, «Pragma-dialectics»'],
      ['Regla de la premisa no expresada', 'No negar una premisa que uno dejó implícita ni atribuir falsamente a la otra parte una premisa que no dejó.', 'Wikipedia, «Pragma-dialectics»'],
      ['Falacia (pragmadialéctica)', 'Toda violación de las reglas de la discusión crítica.', 'van Eemeren y Grootendorst (2004), en Hansen, SEP'],
      ['Debate', 'Discusión en la que dos o más personas opinan acerca de uno o varios temas; cada una expone sus ideas y defiende sus opiniones.', 'Wikipedia en español, «Debate»'],
      ['Disertación', 'Ejercicio de argumentación normalizado, generalmente en tres partes (introducción, desarrollo y conclusión), que responde a una pregunta.', 'Wikipedia en español, «Disertación»'],
      ['Contraejemplo', 'Caso que muestra que una afirmación universal es falsa; Sor Juana usa ejemplos de mujeres doctas.', 'Reconstrucción de esta página'],
      ['Método adversarial', 'Estilo que usa las posturas opuestas como pruebas unas de otras; la que sobrevive gana «objetividad».', 'Moulton (1983), en Hundleby, SEP'],
      ['La discusión es una guerra', 'Metáfora estructural: ataque, defensa y contraataque organizan nuestra manera de ver la discusión.', 'Lakoff y Johnson (1980), en Hundleby, SEP'],
      ['Paradoja del voto', 'Como los costos esperados de votar parecen superar sus beneficios esperados, sorprende que alguien vote.', 'Downs (1957), en Brennan, SEP'],
      ['Valor esperado del voto', 'Uv = p · [V(D) − V(R)] − C, para quien solo quiere cambiar el resultado.', 'Brennan, SEP'],
      ['Modelo binomial del voto', 'Trata a quienes votan como monedas cargadas para estimar la probabilidad de que un voto sea decisivo.', 'Brennan, SEP'],
      ['Argumento de la generalización', 'Si todos se quedaran en casa sin votar, los resultados serían desastrosos; por lo tanto, cada quien debe votar.', 'Lomasky y G. Brennan (2000), en Brennan, SEP'],
      ['Aprovecharse («free riding»)', 'Recibir el beneficio del esfuerzo de los demás sin poner la parte propia.', 'Brennan, SEP'],
      ['Problema de la particularidad', 'Para probar un deber de votar hay que mostrar que votar es la única manera, o la requerida, de cumplir el deber de fondo.', 'J. Brennan (2011a), en Brennan, SEP'],
      ['Ayuda fácil', 'Si uno puede ayudar a otras personas con muy poco costo, debe hacerlo; para quien está bien informado, votar es un caso.', 'Maskivker (2019), en Brennan, SEP'],
      ['Tragedia de los comunes', 'Lo que conviene a cada quien en un recurso compartido (agregar otra vaca) lleva a todos a la ruina.', 'Hardin (1968)'],
      ['Coerción mutua', 'Coerción acordada mutuamente por la mayoría de las personas afectadas, como los impuestos.', 'Hardin (1968)'],
      ['Principios de diseño', 'Ocho rasgos de las instituciones duraderas que manejan recursos de uso común, como límites definidos, monitoreo y sanciones graduadas.', 'Ostrom (1990), en Wikipedia'],
      ['Enfoque policéntrico', 'Tomar las decisiones de manejo lo más cerca posible del lugar de los hechos y de quienes participan.', 'Ostrom, en Wikipedia'],
      ['Argumento de «nada que ocultar»', 'Sostiene que quien no hace nada malo no tiene razones para temer la vigilancia.', 'Wikipedia, «Nothing to hide argument»'],
      ['Dilema de Collingridge', 'Al principio no se pueden prever los efectos de una tecnología; cuando ya se conocen, cambiarla es caro y difícil.', 'Collingridge (1980), en Wikipedia'],
      ['Ensayo y error inteligente', 'Decisiones descentralizadas, cambios manejables, diseños flexibles y aprendizaje rápido con bajo costo.', 'Collingridge, en Wikipedia']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (2024). <a href="https://www.cch.unam.mx/sites/default/files/programas2024/Filosofia_I_y_II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio 2024. Área Histórico-Social. Filosofía I-II</i></a>, primera edición, julio de 2024 (temática 2.5; segundo aprendizaje de la unidad 2; estrategias: «diálogo argumentativo (con base en reglas de procedimiento)», «discusión crítica», debate y deliberación; los cuatro ejes del programa).',
      'Bibliografía de la unidad 2 del programa relacionada con este tema: Eemeren, F. H. van y Grootendorst, R. (2011). <i>Una teoría sistemática de la argumentación. La perspectiva pragmadialéctica</i>. Biblos; Eemeren, F. H. van (2019). <i>La teoría de la argumentación: una perspectiva pragmadialéctica</i>. Palestra; Vargas, M. (2022). <i>Leer con conciencia de género. Una postura crítica</i>. UNAM/CIEG; Butler, J. (2004). <i>Lenguaje, poder e identidad</i>. Síntesis.',
      'Sor Juana Inés de la Cruz (1691). <a href="https://www.ensayistas.org/antologia/XVII/sorjuana/sorjuana1.htm" target="_blank" rel="noopener">«Respuesta de la poetisa a la muy ilustre Sor Filotea de la Cruz»</a>. Texto en Ensayistas.org.',
      'Mill, J. S. (1869). <a href="https://www.gutenberg.org/ebooks/27083" target="_blank" rel="noopener"><i>The Subjection of Women</i></a>, cap. I. Proyecto Gutenberg. La cita es traducción propia.',
      'Hardin, G. (1968). <a href="https://www.garretthardinsociety.org/articles/art_tragedy_of_the_commons.html" target="_blank" rel="noopener">«The Tragedy of the Commons»</a>. <i>Science</i>, 162, 1243-1248. Texto en The Garrett Hardin Society. Las citas son traducción propia.',
      'Brennan, J. (2016; rev. 2025). <a href="https://plato.stanford.edu/entries/voting/" target="_blank" rel="noopener">«The Ethics and Rationality of Voting»</a>. <i>Stanford Encyclopedia of Philosophy</i> (§1, la paradoja del voto, el valor esperado y los modelos binomiales; §2, el deber moral de votar).',
      'Hundleby, C. (2021). <a href="https://plato.stanford.edu/entries/feminism-argumentation/" target="_blank" rel="noopener">«Feminist Perspectives on Argumentation»</a>. <i>Stanford Encyclopedia of Philosophy</i> (§1, el método adversarial de Moulton y la metáfora de Lakoff y Johnson).',
      'Hansen, H. (2015; rev. 2024). <a href="https://plato.stanford.edu/entries/fallacies/" target="_blank" rel="noopener">«Fallacies»</a>. <i>Stanford Encyclopedia of Philosophy</i> (la teoría pragmadialéctica de las falacias).',
      'Wikipedia en inglés: <a href="https://en.wikipedia.org/wiki/Pragma-dialectics" target="_blank" rel="noopener">«Pragma-dialectics»</a>, <a href="https://en.wikipedia.org/wiki/Tragedy_of_the_commons" target="_blank" rel="noopener">«Tragedy of the commons»</a>, <a href="https://en.wikipedia.org/wiki/Elinor_Ostrom" target="_blank" rel="noopener">«Elinor Ostrom»</a>, <a href="https://en.wikipedia.org/wiki/Juana_In%C3%A9s_de_la_Cruz" target="_blank" rel="noopener">«Juana Inés de la Cruz»</a>, <a href="https://en.wikipedia.org/wiki/Nothing_to_hide_argument" target="_blank" rel="noopener">«Nothing to hide argument»</a> y <a href="https://en.wikipedia.org/wiki/Collingridge_dilemma" target="_blank" rel="noopener">«Collingridge dilemma»</a>.',
      'Wikipedia en español: <a href="https://es.wikipedia.org/wiki/Respuesta_a_Sor_Filotea_de_la_Cruz" target="_blank" rel="noopener">«Respuesta a Sor Filotea de la Cruz»</a>, <a href="https://es.wikipedia.org/wiki/Debate" target="_blank" rel="noopener">«Debate»</a> y <a href="https://es.wikipedia.org/wiki/Disertaci%C3%B3n" target="_blank" rel="noopener">«Disertación»</a>.'
    ]
  });
})();
