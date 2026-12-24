/* FIL1-U2-T03 · 2.3 Producción y evaluación de argumentos correctos y falaces (verificación 121)
   HERO: Aristóteles · Locke · Whately · Mill · Copi · Hamblin · Johnson y Blair · van Eemeren y Grootendorst · Walton
   Fuentes comprobadas (sin inventar): Stanford Encyclopedia of Philosophy: «Fallacies» (H. Hansen, 2015; rev. 2024: §1, las
   quince falacias centrales y sus ejemplos; §2.1 Aristóteles, §2.4 Locke, §2.7 Whately, §2.8 Mill, §2.10 Copi, §3.1 Hamblin,
   §3.2 Finocchiaro y Massey, §3.3 Johnson y Blair, §3.6 pragma-dialéctica y Walton) y «Argument and Argumentation»
   (C. Dutilh Novaes y M. Lewiński, 2021; rev. 2026: §2.1, §2.2 y §2.5); Wikipedia en español: «Falacia», «Pendiente
   resbaladiza» y «Tabla de verdad». Programa: edición 2024 (temática «Producción y evaluación de argumentos correctos y
   falaces», propósito y presentación de la unidad 2, aprendizajes y bibliografía de la unidad). Los ejemplos que no vienen
   de una fuente se marcan como ejemplos para practicar. Las tablas de verdad de las siete formas y los valores del modelo de
   la pendiente (las 1331 combinaciones) se comprobaron con PHP, y el encuadre de las dos escenas 3D se calculó con PHP para
   1280, 768 y 390 px (sin etiquetas encimadas ni etiquetas que tapen postes o columnas). Conserva saltos de línea LF. */
(function () {
  'use strict';
  var T = FIL.svgTexto;
  var RMQ = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var SUB = ['₁', '₂', '₃'];
  /* parte un texto en renglones de a lo más n caracteres */
  function renglones(t, n) {
    var ws = String(t).split(' '), ls = [], l = '';
    ws.forEach(function (w) { if (l && (l + ' ' + w).length > n) { ls.push(l); l = w; } else l = l ? l + ' ' + w : w; });
    if (l) ls.push(l);
    return ls;
  }
  /* mismos renglones que renglones(t, n), pero parejos: el ancho más chico que no agrega renglones (sin palabras solas al final) */
  function parejos(t, n) {
    var k = renglones(t, n).length;
    for (var m = Math.ceil(String(t).length / k); m < n; m++) if (renglones(t, m).length === k) return renglones(t, m);
    return renglones(t, n);
  }
  function VF(b) { return b ? 'V' : 'F'; }
  function lista(a) { return a.length < 2 ? String(a[0]) : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1]; }
  function esc1(t) { return String(t).replace(/"/g, '&quot;'); }

  /* ======================================================================
     Figura 1: los mundos posibles de una forma de argumento (tabla de verdad).
     Válida = en todo mundo donde las premisas son verdaderas, la conclusión también lo es (Dutilh Novaes y Lewiński, SEP, §2.1).
     Un mundo con premisas verdaderas y conclusión falsa es un contraejemplo (Massey; Finocchiaro, en Hansen, SEP, §3.2).
     ====================================================================== */
  function IMP(a, b) { return !a || b; }
  var ORDEN = ['mp', 'mt', 'ac', 'na', 'sd', 'fsd', 'sh'];
  var FORMAS = {
    mp: { nom: 'Modus ponens', vars: ['p', 'q'], P1: 'p → q', P2: 'p', C: 'q', ev: function (v) { return [IMP(v.p, v.q), v.p, v.q]; },
      ej: ['Si llueve, el patio se moja.', 'Llueve.', 'El patio se moja.'], src: 'Ejemplo para practicar. Su nombre completo en latín es <i>modus ponendo ponens</i>.' },
    mt: { nom: 'Modus tollens', vars: ['p', 'q'], P1: 'p → q', P2: '¬q', C: '¬p', ev: function (v) { return [IMP(v.p, v.q), !v.q, !v.p]; },
      ej: ['Si llueve, el patio se moja.', 'El patio no está mojado.', 'No llueve.'], src: 'Ejemplo para practicar. Su nombre completo en latín es <i>modus tollendo tollens</i>.' },
    ac: { nom: 'Afirmación del consecuente', falacia: true, vars: ['p', 'q'], P1: 'p → q', P2: 'q', C: 'p', ev: function (v) { return [IMP(v.p, v.q), v.q, v.p]; },
      ej: ['Si alguien tiene fiebre, tiene calor.', 'Esta persona tiene calor.', 'Esta persona tiene fiebre.'], src: 'Adaptado de un ejemplo de Aristóteles (<i>Refutaciones sofísticas</i> 5, 169b19), según la SEP.',
      contra: 'Esta persona tiene calor porque acaba de correr, pero no tiene fiebre: p es falsa y q es verdadera. Las dos premisas se cumplen y la conclusión no.' },
    na: { nom: 'Negación del antecedente', falacia: true, vars: ['p', 'q'], P1: 'p → q', P2: '¬p', C: '¬q', ev: function (v) { return [IMP(v.p, v.q), !v.p, !v.q]; },
      ej: ['Si llueve, el patio se moja.', 'No llueve.', 'El patio no se moja.'], src: 'Ejemplo para practicar.',
      contra: 'No llueve, pero alguien riega el patio y el patio se moja: p es falsa y q es verdadera. Las dos premisas se cumplen y la conclusión no.' },
    sd: { nom: 'Silogismo disyuntivo', vars: ['p', 'q'], P1: 'p ∨ q', P2: '¬p', C: 'q', ev: function (v) { return [v.p || v.q, !v.p, v.q]; },
      ej: ['Hoy hay examen o hay exposición.', 'Hoy no hay examen.', 'Hoy hay exposición.'], src: 'Ejemplo para practicar.' },
    fsd: { nom: 'Falso silogismo disyuntivo', falacia: true, vars: ['p', 'q'], P1: 'p ∨ q', P2: 'p', C: '¬q', ev: function (v) { return [v.p || v.q, v.p, !v.q]; },
      ej: ['Esa persona trae credencial o trae boleta.', 'Trae credencial.', 'No trae boleta.'], src: 'Ejemplo para practicar; la forma es la que da Wikipedia en «Falacia».',
      contra: 'Trae las dos: la «o» incluyente permite que p y q sean verdaderas a la vez. Las dos premisas se cumplen y la conclusión no.' },
    sh: { nom: 'Silogismo hipotético', vars: ['p', 'q', 'r'], P1: 'p → q', P2: 'q → r', C: 'p → r', ev: function (v) { return [IMP(v.p, v.q), IMP(v.q, v.r), IMP(v.p, v.r)]; },
      ej: ['Si sube el precio del maíz, sube el precio de la tortilla.', 'Si sube el precio de la tortilla, aumenta el gasto en comida de muchas familias.', 'Si sube el precio del maíz, aumenta el gasto en comida de muchas familias.'], src: 'Ejemplo para practicar.' }
  };
  var MU = { forma: 'ac' };
  /* todos los mundos de una forma: V primero (VV, VF, FV, FF; con tres variables, VVV … FFF) */
  function analiza(k) {
    var f = FORMAS[k], n = f.vars.length, N = 1 << n, ms = [], cands = [], contras = [];
    for (var i = 0; i < N; i++) {
      var v = {};
      f.vars.forEach(function (x, j) { v[x] = !((i >> (n - 1 - j)) & 1); });
      var r = f.ev(v), cand = r[0] && r[1], contra = cand && !r[2];
      ms.push({ k: i + 1, v: v, P1: r[0], P2: r[1], C: r[2], cand: cand, contra: contra });
      if (cand) cands.push(i + 1);
      if (contra) contras.push(i + 1);
    }
    return { key: k, f: f, n: n, N: N, mundos: ms, cands: cands, contras: contras, valida: !contras.length };
  }
  function valores(mu, f) { return f.vars.map(function (x) { return x + ' ' + VF(mu.v[x]); }).join(', '); }
  function veredicto(A) {
    if (A.valida) return 'Válida: en ' + (A.cands.length === 1 ? 'el único mundo' : 'todos los mundos') + ' donde P₁ y P₂ son verdaderas (' + lista(A.cands) + '), C también lo es.';
    var c = A.mundos[A.contras[0] - 1];
    return 'No válida: en el mundo ' + c.k + ' (' + valores(c, A.f) + ') las premisas son verdaderas y la conclusión es falsa: es un contraejemplo.';
  }
  var CM = { v: '#0F766E', p: '#1D4ED8', c: '#15803D', x: '#C92A2A' };
  var ITEMS_M = [
    { id: 'variables', nombre: 'Variables (p, q, r)', color: CM.v, info: '<p>Las letras <b>p</b>, <b>q</b> y <b>r</b> representan proposiciones. Cada combinación de valores (V verdadera, F falsa) es un <b>mundo posible</b>: un renglón de la tabla de verdad.</p><p>Con dos variables hay 2 × 2 = 4 mundos; con tres, 2 × 2 × 2 = 8.</p>' },
    { id: 'premisas', nombre: 'Premisas P₁ y P₂', color: CM.p, info: '<p>Su valor en cada mundo sale de la tabla de los conectivos: <b>¬</b> («no») invierte el valor; <b>∨</b> («o», incluyente) es falsa solo si las dos partes son falsas; <b>→</b> («si…, entonces…») es falsa solo cuando el antecedente es verdadero y el consecuente falso (Wikipedia, «Tabla de verdad»).</p><p>En 3D, un poste azul alto es una premisa verdadera; uno gris y bajo, una falsa.</p>' },
    { id: 'conclusion', nombre: 'Conclusión C', color: CM.c, info: '<p>En los mundos candidatos, lo que importa es la conclusión: si es verdadera (verde), ese mundo no refuta la forma; si es falsa (roja), lo refuta.</p><p>En 3D, la conclusión es el cilindro de la derecha de cada plataforma.</p>' },
    { id: 'candidatos', nombre: 'Mundos candidatos', color: '#B45309', info: '<p>Son los mundos donde <b>las dos premisas son verdaderas</b>. Solo ahí puede aparecer un contraejemplo; en los demás, alguna premisa es falsa y el mundo no pone a prueba la forma.</p><p>En 3D son las plataformas de color ámbar (o roja, si es contraejemplo); las demás se ven tenues.</p>' },
    { id: 'contraejemplo', nombre: 'Contraejemplo', color: CM.x, info: '<p>Un <b>contraejemplo</b> es un mundo con premisas verdaderas y conclusión falsa. Basta uno para mostrar que la forma no es válida; si la forma es válida, no hay ninguno.</p><p>Gerald Massey (1981) señala que esta es la única manera sistemática de mostrar invalidez (Hansen, SEP). En 3D, el contraejemplo tiene la plataforma roja y un aro rojo alrededor de la conclusión.</p>' }
  ];
  function celda(x, y, val, tipo, cand) {
    if (tipo === 'v') return T(x, y, VF(val), { s: 15, c: CM.v });
    if (!val) {
      if (tipo === 'c' && cand) return '<rect x="' + (x - 16) + '" y="' + (y - 17) + '" width="32" height="24" rx="12" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.8"/>' + T(x, y, 'F', { s: 15, c: '#991B1B' });
      return T(x, y, 'F', { s: 15, c: '#94A3B8' });
    }
    var f = tipo === 'p' ? ['#DBEAFE', '#1D4ED8', '#1E3A8A'] : ['#DCFCE7', '#15803D', '#14532D'];
    return '<rect x="' + (x - 16) + '" y="' + (y - 17) + '" width="32" height="24" rx="12" fill="' + f[0] + '" stroke="' + f[1] + '" stroke-width="1.6"/>' + T(x, y, 'V', { s: 15, c: f[2] });
  }
  function porQue(mu) { return !mu.P1 && !mu.P2 ? 'P₁ y P₂ son F' : (!mu.P1 ? 'P₁ es F' : 'P₂ es F'); }
  function svgMundos(api) {
    var m = !!(api && api.movil), A = analiza(MU.forma), f = A.f, n = A.n, W = m ? 360 : 720, s = '';
    var RH = m ? (n === 3 ? 32 : 44) : (n === 3 ? 30 : 46), y0 = m ? 86 : 84, yh = m ? 74 : 56;
    var X = m ? (n === 3 ? { k: 22, v: [58, 92, 126], P1: 182, P2: 236, C: 290, r: 336 } : { k: 24, v: [72, 116], P1: 178, P2: 234, C: 290, r: 336 })
      : (n === 3 ? { k: 50, v: [118, 163, 208], P1: 298, P2: 398, C: 494, r: 618 } : { k: 50, v: [128, 183], P1: 288, P2: 398, C: 498, r: 618 });
    var ver = veredicto(A), ls = parejos(ver, m ? 42 : 88), yv = y0 + A.N * RH + 24, H = yv + (ls.length - 1) * 20 + 16;
    var al = 'Tabla de verdad de ' + f.nom + ' con ' + A.N + ' mundos. ' + A.mundos.map(function (mu) { return 'Mundo ' + mu.k + ': ' + valores(mu, f) + '; P1 ' + VF(mu.P1) + ', P2 ' + VF(mu.P2) + ', C ' + VF(mu.C) + (mu.contra ? ', contraejemplo' : (mu.cand ? ', candidato' : '')); }).join('. ') + '. ' + ver;
    s += '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '">';
    s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>';
    if (m) s += T(W / 2, 24, f.nom, { s: 15.5, c: '#334155' }) + T(W / 2, 46, 'P₁: ' + f.P1 + ' · P₂: ' + f.P2 + ' · C: ' + f.C, { s: 14, c: '#475569', w: 600 });
    else s += T(W / 2, 26, f.nom + ' · P₁: ' + f.P1 + ' · P₂: ' + f.P2 + ' · ∴ C: ' + f.C, { s: 15.5, c: '#334155' });
    var rr = function (i, extra) { return '<rect x="8" y="' + (y0 + i * RH) + '" width="' + (W - 16) + '" height="' + (RH - 4) + '" rx="8" ' + extra + '/>'; };
    var yc = function (i) { return y0 + i * RH + (RH - 4) / 2 + 5; };
    A.mundos.forEach(function (mu, i) { s += rr(i, 'fill="#FFFFFF" stroke="#E2E8F0"'); });
    /* candidatos (ámbar) y, encima, el contraejemplo (rojo) */
    s += '<g data-id="candidatos">' + A.mundos.filter(function (mu) { return mu.cand; }).map(function (mu) {
      var i = mu.k - 1;
      return rr(i, 'fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"') + (mu.contra ? '' : (m ? T(X.r, yc(i), '✓', { s: 16, c: '#15803D' }) : T(X.r, yc(i), '✓ C verdadera', { s: 14, c: '#15803D' })));
    }).join('') + '<title>Mundos candidatos: ' + lista(A.cands) + '</title></g>';
    if (A.contras.length) {
      s += '<g data-id="contraejemplo">' + A.contras.map(function (k) {
        var i = k - 1;
        return rr(i, 'fill="#FECACA" fill-opacity=".9" stroke="#DC2626" stroke-width="2.6"') + (m ? T(X.r, yc(i), '✗', { s: 16, c: '#C92A2A' }) : T(X.r, yc(i), '✗ contraejemplo', { s: 14.5, c: '#C92A2A' }));
      }).join('') + '<title>Contraejemplo: mundo ' + lista(A.contras) + '</title></g>';
    }
    s += T(X.k, yh, m ? '#' : 'Mundo', { s: 14, c: '#334155' });
    if (!m) s += T(X.r, yh, '¿Qué pasa?', { s: 14, c: '#334155' });
    var gv = '<g data-id="variables">' + f.vars.map(function (x, j) { return T(X.v[j], yh, x, { s: 15.5, c: CM.v }); }).join('');
    var gp = '<g data-id="premisas">' + T(X.P1, yh, 'P₁', { s: 15, c: CM.p }) + T(X.P2, yh, 'P₂', { s: 15, c: CM.p });
    var gc = '<g data-id="conclusion">' + T(X.C, yh, 'C', { s: 15, c: CM.c });
    if (!m) { gp += T(X.P1, 74, f.P1, { s: 14, c: '#475569', w: 600 }) + T(X.P2, 74, f.P2, { s: 14, c: '#475569', w: 600 }); gc += T(X.C, 74, f.C, { s: 14, c: '#475569', w: 600 }); }
    A.mundos.forEach(function (mu, i) {
      var y = yc(i);
      s += T(X.k, y, String(mu.k), { s: 14, c: '#334155' });
      gv += f.vars.map(function (x, j) { return celda(X.v[j], y, mu.v[x], 'v'); }).join('');
      gp += celda(X.P1, y, mu.P1, 'p') + celda(X.P2, y, mu.P2, 'p');
      gc += celda(X.C, y, mu.C, 'c', mu.cand);
      if (!mu.cand) s += m ? T(X.r, y, '–', { s: 15, c: '#94A3B8' }) : T(X.r, y, porQue(mu), { s: 14, c: '#94A3B8', w: 600 });
    });
    s += gv + '<title>Variables</title></g>' + gp + '<title>Premisas</title></g>' + gc + '<title>Conclusión</title></g>';
    s += ls.map(function (l, i) { return T(W / 2, yv + i * 20, l, { s: m ? 14.5 : 15, c: '#C92A2A' }); }).join('');
    return s + '</svg>';
  }
  /* 3D: cada mundo es una plataforma con tres postes (P₁, P₂ y C). Encuadre y etiquetas calculados con PHP. */
  function posMundos(N, m) {
    var o = [], xs = m ? [-0.95, 0.95] : [-3.15, -1.05, 1.05, 3.15], zs = m ? (N === 4 ? [-0.95, 0.95] : [-2.85, -0.95, 0.95, 2.85]) : (N === 4 ? [0] : [-1.1, 1.1]);
    zs.forEach(function (z) { xs.forEach(function (x) { o.push([x, z]); }); });
    return o;
  }
  function etqMundo(mu, A, m) {
    var marca = mu.contra ? ' ✗' : (mu.cand ? ' ✓' : '');
    if (m) return String(mu.k) + marca;
    if (A.n === 2) return mu.k + ' · ' + A.f.vars.map(function (x) { return x + ' ' + VF(mu.v[x]); }).join('  ') + marca;
    return mu.k + ' · ' + A.f.vars.map(function (x) { return VF(mu.v[x]); }).join('') + marca;
  }
  function escenaMundos(esc, M, api) {
    var m = !!(api && api.movil), RGB = M.color.rgb, d = { mundos: [], nCam: 0 };
    var PW = m ? 1.5 : 1.7, PD = m ? 1.0 : 1.1, PH = 0.16, SX = m ? 0.45 : 0.5, PS = m ? 0.32 : 0.36, DZP = m ? -0.2 : -0.12, DZE = m ? 0.15 : 0.12;
    d.HV = 0.85; d.HF = 0.22;
    d.piso = M.caja(m ? 4.0 : 8.4, 0.06, m ? 7.3 : 3.9, { color: '#F1F5F9', arista: '#CBD5E1', pos: [0, -0.03, 0], esc: [1, 1, 1], selec: false, capa: -2 });
    esc.agrega(d.piso);
    for (var k = 0; k < 8; k++) {
      var g = M.grupo([], { pos: [0, 0, 0], selec: false });
      var plat = M.caja(PW, PH, PD, { pos: [0, PH / 2, 0], color: '#F1F5F9', arista: '#CBD5E1', capa: -1 });
      var postes = [0, 1, 2].map(function (j) {
        var pg = M.grupo([], { id: j < 2 ? 'premisas' : 'conclusion', pos: [(j - 1) * SX, PH, DZP], esc: [1, d.HV, 1] });
        var malla = j < 2 ? M.caja(PS, 1, PS, { pos: [0, 0.5, 0], color: '#93C5FD', arista: '#1D4ED8' }) : M.cilindro(PS * 0.55, PS * 0.55, 1, 18, { pos: [0, 0.5, 0], color: '#86EFAC', arista: '#15803D' });
        pg.agrega(malla); pg.malla = malla;
        return pg;
      });
      var aro = M.anillo(PS * 0.62, PS * 0.85, 0.05, 28, { id: 'contraejemplo', pos: [SX, PH + 0.03, DZP], color: '#DC2626', visible: false });
      var etq = M.etiqueta([0, 0, PD / 2 + DZE], String(k + 1), { id: 'variables', etqColor: RGB(CM.v) });
      g.agrega(plat, postes[0], postes[1], postes[2], aro, etq);
      esc.agrega(g);
      d.mundos.push({ g: g, plat: plat, postes: postes, aro: aro, etq: etq });
    }
    /* cámaras (yaw, pitch, dist, objetivo) comprobadas con PHP: 4 mundos en una fila (PC) o 2 × 2 (celular); 8 mundos en 2 × 4 (PC) o 4 × 2 (celular) */
    var CAM = m ? { 4: [0, 0.85, 5.4, [0, 0.3, 0.05]], 8: [0, 1.05, 6.8, [0, 0.3, 0.45]] } : { 4: [-0.08, 0.6, 7.4, [-0.12, 0.4, 0]], 8: [-0.1, 0.85, 8.2, [-0.06, 0.2, 0.05]] };
    d.camara = function (N, ms) {
      if (d.nCam === N) return;
      d.nCam = N;
      var c = CAM[N];
      esc.vel = [0, 0];
      esc.camara({ yaw: c[0], pitch: c[1], dist: c[2], obj: c[3].slice(), zoom: 1 }, ms);
      esc.ini = { yaw: c[0], pitch: c[1], zoom: 1, dist: c[2], obj: c[3].slice(), fov: esc.cam.fov, dy: esc.cam.dy };
    };
    d.fija = function (anima) {
      var A = analiza(MU.forma), N = A.N, ms = anima && !RMQ ? 650 : 0, P = posMundos(N, m);
      d.mundos.forEach(function (w, k) {
        var mu = A.mundos[k];
        w.g.visible = k < N;
        if (!mu) return;
        esc.anima(w.g, { pos: [P[k][0], 0, P[k][1]] }, ms);
        w.plat.id = mu.cand ? 'candidatos' : null;
        w.plat.color = RGB(mu.contra ? '#FECACA' : (mu.cand ? '#FDE68A' : '#F1F5F9'));
        w.plat.arista = RGB(mu.contra ? '#B91C1C' : (mu.cand ? '#B45309' : '#CBD5E1'));
        esc.anima(w.plat, { alfa: mu.cand ? 1 : 0.6 }, ms);
        [mu.P1, mu.P2, mu.C].forEach(function (val, j) {
          var pg = w.postes[j], col = j < 2 ? (val ? ['#93C5FD', '#1D4ED8'] : ['#E2E8F0', '#94A3B8']) : (val ? ['#86EFAC', '#15803D'] : (mu.cand ? ['#FCA5A5', '#B91C1C'] : ['#E2E8F0', '#94A3B8']));
          esc.anima(pg, { esc: [1, val ? d.HV : d.HF, 1] }, ms);
          pg.malla.color = RGB(col[0]); pg.malla.arista = RGB(col[1]);
          esc.anima(pg.malla, { alfa: mu.cand ? 1 : 0.55 }, ms);
        });
        w.aro.visible = mu.contra;
        w.etq.texto = etqMundo(mu, A, m);
        w.etq.etqColor = RGB(mu.contra ? CM.x : (mu.cand ? '#B45309' : CM.v));
      });
      esc.anima(d.piso, { esc: [1, 1, N === 8 ? 1 : (m ? 0.48 : 0.46)] }, ms);
      d.camara(N, ms ? 700 : 0);
      esc._registra(); esc.pide();
    };
    d.fija(false);
    esc.datos = d;
  }
  function selFig(id, api) { if (api.esc) api.esc.pide(); }
  /* Laboratorio: elige una forma, mira el argumento en palabras y busca el contraejemplo (comprobado con PHP) */
  function muestra(fml, v, val) {
    var s = fml.replace(/[pqr]/g, function (x) { return VF(v[x]); });
    return /[→∨¬]/.test(fml) ? s + ' = ' + VF(val) : s;
  }
  function calculoMundos(A) {
    var f = A.f, h = '<ol class="fil-pasos2">';
    h += '<li data-k="d"><b>Datos.</b> <span class="fil-ln__f">P₁: <span class="k-p">' + f.P1 + '</span></span> <span class="fil-ln__f">P₂: <span class="k-p">' + f.P2 + '</span></span> <span class="fil-ln__f">C: <span class="k-c">' + f.C + '</span></span> Con ' + A.n + ' variables (<span class="k-v">' + f.vars.join(', ') + '</span>) hay ' + f.vars.map(function () { return '2'; }).join(' × ') + ' = ' + A.N + ' mundos.</li>';
    h += '<li data-k="f"><b>Regla.</b> Una forma es <b>válida</b> si en todo mundo donde las premisas son verdaderas la conclusión también lo es. Un mundo con premisas verdaderas y conclusión falsa es un <b>contraejemplo</b>.</li>';
    h += '<li data-k="c"><b>Busca los candidatos.</b> Mundos con P₁ = V y P₂ = V: <b>' + lista(A.cands) + '</b>. ' + A.cands.map(function (k) {
      var mu = A.mundos[k - 1];
      return '<span class="fil-ln__f">Mundo ' + k + ' (<span class="k-v">' + valores(mu, f) + '</span>): C = ' + (mu.C ? '<span class="k-c">V</span> ✓' : '<span class="k-x">F</span> ✗') + '</span>';
    }).join(' ') + '</li>';
    if (A.valida) h += '<li data-k="v"><b>Comprueba.</b> En ' + (A.cands.length === 1 ? 'el único candidato' : 'los ' + A.cands.length + ' candidatos') + ', C es verdadera: no hay ningún mundo con premisas verdaderas y conclusión falsa.</li>';
    else {
      var c = A.mundos[A.contras[0] - 1];
      h += '<li data-k="v"><b>Comprueba el contraejemplo.</b> Mundo ' + c.k + ', con <span class="k-v">' + f.vars.map(function (x) { return x + ' = ' + VF(c.v[x]); }).join(', ') + '</span>: <span class="fil-ln__f">P₁ = <span class="k-p">' + muestra(f.P1, c.v, c.P1) + '</span></span> <span class="fil-ln__f">P₂ = <span class="k-p">' + muestra(f.P2, c.v, c.P2) + '</span></span> <span class="fil-ln__f">C = <span class="k-x">' + muestra(f.C, c.v, c.C) + '</span></span></li>';
    }
    h += '<li data-k="r"><b>Resultado.</b> <span class="fil-fr__res">' + (A.valida ? 'Forma válida: no hay contraejemplo.' : 'No válida: el mundo ' + lista(A.contras) + ' es un contraejemplo. Es una falacia formal.') + '</span></li>';
    return h + '</ol>';
  }
  function labMundos(el) {
    el.innerHTML = '<div class="fil-mu"><div class="fil-ln__rs" role="group" aria-label="Forma del argumento">' +
      ORDEN.map(function (k) { return '<button type="button" class="btn-lab btn-lab--sec" data-f="' + k + '" aria-pressed="false">' + FORMAS[k].nom + '</button>'; }).join('') +
      '</div><div class="fil-mu__caja"><p class="fil-ln__t fil-mu__t"></p><ol class="fil-so__arg fil-mu__arg"></ol><p class="fil-mu__src"></p><p class="fil-mu__contra"></p></div><div class="fil-mu__calc" aria-live="polite"></div></div>';
    var arg = el.querySelector('.fil-mu__arg'), calc = el.querySelector('.fil-mu__calc');
    function pinta() {
      var A = analiza(MU.forma), f = A.f;
      [].forEach.call(el.querySelectorAll('[data-f]'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-f') === MU.forma ? 'true' : 'false'); });
      el.querySelector('.fil-mu__t').innerHTML = f.nom + ' · <span class="' + (A.valida ? 'k-c' : 'k-x') + '">' + (A.valida ? 'forma válida' : 'falacia formal') + '</span>';
      arg.innerHTML = '<li><b class="k-p">P₁</b> (' + f.P1 + '): ' + f.ej[0] + '</li><li><b class="k-p">P₂</b> (' + f.P2 + '): ' + f.ej[1] + '</li><li class="c"><b>C</b> (' + f.C + '): ' + f.ej[2] + '</li>';
      el.querySelector('.fil-mu__src').innerHTML = f.src;
      el.querySelector('.fil-mu__contra').innerHTML = f.contra ? '<b>Contraejemplo en palabras:</b> ' + f.contra : '';
      calc.innerHTML = calculoMundos(A);
    }
    function aplica() {
      var api = FIL.figs.mundos;
      if (api) { if (api.redibuja2d) api.redibuja2d(); if (api.esc && api.esc.datos) api.esc.datos.fija(true); }
      pinta();
    }
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-f]'); if (!b || !el.contains(b)) return;
      MU.forma = b.getAttribute('data-f'); aplica();
    });
    FIL.labs = FIL.labs || {};
    FIL.labs.mundos = { estado: MU, analiza: analiza, formas: FORMAS, orden: ORDEN, pinta: pinta, aplica: aplica, calculo: calculoMundos, veredicto: veredicto };
    pinta();
  }

  /* ======================================================================
     Figura 2: la pendiente resbaladiza (ejemplo de la SEP, «Fallacies», §1, núm. 15).
     Modelo para pensar (de esta página, no de la SEP): cada eslabón ocurre con una probabilidad si ya ocurrió el anterior;
     la probabilidad de toda la cadena es el producto (regla de la multiplicación).
     ====================================================================== */
  var PE = { p: [100, 60, 50] };
  var PASOS = ['No vas a la universidad', 'No obtienes un título', 'No consigues un buen empleo', 'No puedes disfrutar la vida'];
  var ESLABON = ['Si no vas a la universidad, no obtienes un título.', 'Si no obtienes un título, no consigues un buen empleo.', 'Si no consigues un buen empleo, no puedes disfrutar la vida.'];
  var PCOL = ['#475569', '#1D4ED8', '#7C3AED', '#C92A2A'], PFON = ['#E2E8F0', '#DBEAFE', '#EDE9FE', '#FDEAEA'];
  var LCOL = ['#1D4ED8', '#7C3AED', '#C2410C'], LFON = ['#BFDBFE', '#DDD6FE', '#FED7AA'];
  function cuentas() { var c = [100]; for (var i = 0; i < 3; i++) c.push(c[i] * PE.p[i] / 100); return c; }
  function prob() { return PE.p[0] * PE.p[1] * PE.p[2] / 1e6; }
  function fP(x) { return (Math.round(x * 1000) / 1000).toFixed(3).replace(/0$/, ''); }
  function fC(x) { return String(Math.round(x * 10) / 10); }
  function fL(p) { return (p / 100).toFixed(2); }
  var ITEMS_PE = [
    { id: 'inicio', nombre: 'El punto de partida', color: '#475569', info: '<p>La pendiente resbaladiza parte de un punto inicial aceptable y, por una serie de pasos, llega a un resultado indeseable; por ese resultado, pide rechazar el punto de partida (Hansen, SEP).</p><p>Aquí, el punto de partida es «Decidiste no ir a la universidad».</p>' },
    { id: 'eslabones', nombre: 'Los eslabones', color: '#7C3AED', info: '<p>Cada eslabón es una afirmación causal: «si pasa esto, pasará aquello». Según la SEP, la debilidad de este argumento está en la <b>segunda y la tercera</b>.</p><p>En el modelo, cada eslabón tiene una probabilidad: en 3D, una rampa ancha y sólida es un eslabón fuerte; una delgada y tenue, uno débil.</p>' },
    { id: 'personas', nombre: 'Personas que siguen', color: '#B45309', info: '<p>Si 100 personas empiezan, en cada paso sigue solo una parte: 100 × p₁, luego × p₂ y luego × p₃.</p><p>Las columnas 3D y las barras 2D muestran cuántas de cada 100 llegan a cada paso.</p>' },
    { id: 'final', nombre: 'La conclusión temida', color: '#C92A2A', info: '<p>El último paso, «no podrás disfrutar la vida», es el resultado indeseable con el que la pendiente quiere asustar.</p><p>La probabilidad de que ocurra toda la cadena es el producto de los eslabones, y nunca es mayor que el eslabón más débil.</p>' }
  ];
  function svgPendiente(api) {
    var m = !!(api && api.movil), W = m ? 360 : 720, c = cuentas(), P = prob(), s = '', H, i;
    var tit = 'Si cada paso ocurre con estas probabilidades, ¿qué tan probable es toda la cadena?';
    var fr0 = '<tspan fill="' + LCOL[0] + '">' + fL(PE.p[0]) + '</tspan> × <tspan fill="' + LCOL[1] + '">' + fL(PE.p[1]) + '</tspan> × <tspan fill="' + LCOL[2] + '">' + fL(PE.p[2]) + '</tspan> = <tspan fill="#C92A2A">' + fP(P) + '</tspan>', fr = 'P = ' + fr0;
    var cajas = '', gEs = '<g data-id="eslabones">', gPe = '<g data-id="personas">', yF, tl;
    var flecha = function (pts, i2) { return '<polyline points="' + pts + '" fill="none" stroke="' + LCOL[i2] + '" stroke-width="' + (1.6 + 3 * PE.p[i2] / 100).toFixed(2) + '"' + (PE.p[i2] ? '' : ' stroke-dasharray="5 5"') + ' marker-end="url(#fil-pe-f' + i2 + ')"/>'; };
    var defs = '<defs>' + LCOL.map(function (col, j) { return '<marker id="fil-pe-f' + j + '" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="' + col + '"/></marker>'; }).join('') + '</defs>';
    var caja = function (k, x, y, w, h, n) {
      var ls = renglones(PASOS[k], n), ids = ['inicio', '', '', 'final'];
      var g = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + PFON[k] + '" stroke="' + PCOL[k] + '" stroke-width="' + (k === 3 ? 2.6 : 2) + '"/>' +
        T(x + 10, y + 20, 'Paso ' + k, { s: 13.5, c: '#475569', a: 'start' }) + ls.map(function (l, j) { return T(x + 10, y + 40 + j * 17, l, { s: 14, c: '#0F172A', a: 'start', w: 600 }); }).join('');
      gPe += T(x + w - 10, y + 20, fC(c[k]) + ' de 100', { s: 13.5, c: k === 3 ? '#C92A2A' : '#B45309', a: 'end' }) +
        '<rect x="' + (x + 10) + '" y="' + (y + h - 16) + '" width="' + (w - 20) + '" height="8" rx="4" fill="#FFFFFF" stroke="#CBD5E1"/>' +
        (c[k] > 0 ? '<rect x="' + (x + 10) + '" y="' + (y + h - 16) + '" width="' + ((w - 20) * c[k] / 100).toFixed(1) + '" height="8" rx="4" fill="' + (k === 3 ? '#C92A2A' : '#F59E0B') + '"/>' : '');
      return ids[k] ? '<g data-id="' + ids[k] + '">' + g + '<title>' + PASOS[k] + '</title></g>' : g;
    };
    if (!m) {
      s += T(W / 2, 26, tit, { s: 15, c: '#334155' });
      for (i = 0; i < 4; i++) {
        var x = 12 + i * 172, y = 46 + i * 64;
        cajas += caja(i, x, y, 150, 82, 17);
        if (i < 3) {
          gEs += flecha((x + 118) + ',' + (y + 82) + ' ' + (x + 118) + ',' + (y + 105) + ' ' + (x + 168) + ',' + (y + 105), i);
          gEs += T(x + 58, y + 106, 'p' + SUB[i] + ' = ' + PE.p[i] + ' %', { s: 14, c: LCOL[i] });
        }
      }
      yF = 354;
      tl = T(W / 2, yF, 'P(toda la cadena) = ' + fr0, { s: 16, c: '#334155' }) + T(W / 2, yF + 26, 'De cada 100 personas que empiezan, <tspan fill="#C92A2A">' + fC(c[3]) + '</tspan> recorren toda la cadena.', { s: 15, c: '#334155' });
      H = yF + 44;
    } else {
      var lt = parejos(tit, 40), y1 = 22 + lt.length * 20;
      s += lt.map(function (l, j) { return T(W / 2, 24 + j * 20, l, { s: 15, c: '#334155' }); }).join('');
      for (i = 0; i < 4; i++) {
        var yy = y1 + i * 106;
        cajas += caja(i, 14, yy, 332, 66, 36);
        if (i < 3) {
          gEs += flecha('60,' + (yy + 66) + ' 60,' + (yy + 103), i);
          gEs += T(76, yy + 92, 'p' + SUB[i] + ' = ' + PE.p[i] + ' %', { s: 14, c: LCOL[i], a: 'start' });
        }
      }
      yF = y1 + 3 * 106 + 66 + 32;
      tl = T(W / 2, yF, fr, { s: 16, c: '#334155' }) + T(W / 2, yF + 24, 'De cada 100 personas que empiezan,', { s: 14.5, c: '#334155' }) + T(W / 2, yF + 44, '<tspan fill="#C92A2A">' + fC(c[3]) + '</tspan> recorren toda la cadena.', { s: 14.5, c: '#334155' });
      H = yF + 62;
    }
    var al = 'Pendiente resbaladiza en cuatro pasos: ' + PASOS.join('; ') + '. Probabilidades de los eslabones: ' + PE.p.join(', ') + ' por ciento. Probabilidad de toda la cadena: ' + fP(P) + '. De cada 100 personas, ' + fC(c[3]) + ' recorren toda la cadena.';
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '">' + defs +
      '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + cajas + gEs + '<title>Eslabones</title></g>' + gPe + '<title>Personas que siguen</title></g>' + tl + '</svg>';
  }
  /* 3D: una escalera de cuatro bloques; las rampas son los eslabones (ancho y opacidad según su probabilidad), las columnas son
     las personas que siguen en cada paso y una bolita baja por la pendiente. Encuadre calculado con PHP. */
  function escenaPendiente(esc, M, api) {
    var m = !!(api && api.movil), RGB = M.color.rgb, d = {};
    var X = m ? [-2.1, -0.7, 0.7, 2.1] : [-3.15, -1.05, 1.05, 3.15], BW = m ? 1.0 : 1.3, BD = m ? 1.3 : 1.5, HB = m ? [1.55, 1.1, 0.65, 0.2] : [1.7, 1.25, 0.8, 0.35], ZC = m ? -0.3 : -0.35, R = m ? 0.24 : 0.28;
    d.X = X; d.HB = HB; d.ZC = ZC; d.wMax = BD - 0.2;
    if (m) { esc.cam.yaw = -0.3; esc.ini.yaw = -0.3; }
    esc.agrega(M.caja(X[3] - X[0] + BW + 0.5, 0.06, 2.4, { color: '#F1F5F9', arista: '#CBD5E1', pos: [0, -0.03, 0], selec: false, capa: -2 }));
    var IDS = ['inicio', null, null, 'final'];
    d.bloques = X.map(function (x, i) {
      var o = { pos: [x, HB[i] / 2, 0], color: PFON[i], arista: PCOL[i], capa: -1 };
      if (!m) { o.textos = [null, null, null, null, String(i), null]; o.textoColor = PCOL[i]; o.textoAlto = Math.min(0.3, HB[i] * 0.7); }
      if (IDS[i]) o.id = IDS[i]; else o.selec = false;
      var b = M.caja(BW, HB[i], BD, o); esc.agrega(b); return b;
    });
    d.rampas = [0, 1, 2].map(function (i) {
      var x0 = X[i] + BW / 2, y0 = HB[i], x1 = X[i + 1] - BW / 2, y1 = HB[i + 1], dx = x1 - x0, dy = y1 - y0;
      var g = M.grupo([], { id: 'eslabones', pos: [(x0 + x1) / 2, (y0 + y1) / 2, 0], rot: [0, 0, Math.atan2(dy, dx)], esc: [1, 1, d.wMax] });
      g.malla = M.caja(Math.sqrt(dx * dx + dy * dy) + 0.06, 0.07, 1, { color: LFON[i], arista: LCOL[i] });
      g.agrega(g.malla); esc.agrega(g); return g;
    });
    d.columnas = X.map(function (x, i) {
      var g = M.grupo([], { id: 'personas', pos: [x, HB[i], ZC], esc: [1, 1.04, 1] });
      g.agrega(M.cilindro(R, R, 1, 18, { pos: [0, 0.5, 0], color: i === 3 ? '#FCA5A5' : '#FCD34D', arista: i === 3 ? '#B91C1C' : '#B45309' }));
      esc.agrega(g); return g;
    });
    d.etqC = X.map(function (x, i) { var e = M.etiqueta([x, HB[i] + 1.12, ZC], '', { id: 'personas', etqColor: RGB(i === 3 ? '#C92A2A' : '#B45309') }); esc.agrega(e); return e; });
    d.etqL = [0, 1, 2].map(function (i) { var e = M.etiqueta([(X[i] + X[i + 1]) / 2, 0, BD / 2 + 0.25], '', { id: 'eslabones', etqColor: RGB(LCOL[i]) }); esc.agrega(e); return e; });
    /* la bolita: recorre la parte de arriba de cada bloque y baja por las rampas (z fija, frente a las columnas) */
    var rb = m ? 0.13 : 0.16, zb = m ? 0.1 : 0.12, ruta = [], i;
    for (i = 0; i < 4; i++) { ruta.push([X[i] - BW / 2 + (i ? 0 : rb), HB[i] + rb]); ruta.push([X[i] + BW / 2 - (i === 3 ? rb : 0), HB[i] + rb]); }
    var largos = [], tot = 0;
    for (i = 1; i < ruta.length; i++) { var l = Math.sqrt(Math.pow(ruta[i][0] - ruta[i - 1][0], 2) + Math.pow(ruta[i][1] - ruta[i - 1][1], 2)); largos.push(l); tot += l; }
    d.bola = M.esfera(rb, 8, 14, { color: '#F59E0B', pos: [ruta[0][0], ruta[0][1], zb], selec: false, capa: 1 });
    esc.agrega(d.bola);
    d.ruta = ruta; d.tot = tot;
    d.lleva = function (u) {
      var t = u * tot, q = ruta[0];
      for (var j = 1; j < ruta.length; j++) {
        if (t <= largos[j - 1] || j === ruta.length - 1) { var f = largos[j - 1] ? Math.min(1, t / largos[j - 1]) : 1; q = [ruta[j - 1][0] + (ruta[j][0] - ruta[j - 1][0]) * f, ruta[j - 1][1] + (ruta[j][1] - ruta[j - 1][1]) * f]; break; }
        t -= largos[j - 1];
      }
      d.bola.pos = [q[0], q[1], zb];
    };
    d.fija = function (anima) {
      var ms = anima && !RMQ ? 600 : 0, c = cuentas();
      d.rampas.forEach(function (g, j) {
        var p = PE.p[j] / 100;
        esc.anima(g, { esc: [1, 1, 0.15 + (d.wMax - 0.15) * p] }, ms);
        esc.anima(g.malla, { alfa: 0.4 + 0.6 * p }, ms);
        d.etqL[j].texto = m ? PE.p[j] + ' %' : 'p' + SUB[j] + ' ' + PE.p[j] + ' %';
      });
      d.columnas.forEach(function (g, j) {
        var hc = 0.04 + c[j] / 100;
        esc.anima(g, { esc: [1, hc, 1] }, ms);
        esc.anima(d.etqC[j], { pos: [X[j], HB[j] + hc + 0.08, ZC] }, ms);
        d.etqC[j].texto = m ? fC(c[j]) : fC(c[j]) + ' de 100';
      });
      esc.pide();
    };
    /* la bolita baja en 3.6 s, espera 1.2 s y vuelve a empezar */
    d.t0 = null;
    esc.cada(function (t) {
      if (RMQ) return;
      if (d.t0 === null) d.t0 = t;
      d.lleva(Math.min(1, ((t - d.t0) % 4.8) / 3.6));
    });
    d.lleva(RMQ ? 1 : 0);
    d.fija(false);
    esc.datos = d;
  }
  /* Laboratorio: tres eslabones; el cálculo de la regla de la multiplicación, cada factor con su color y el resultado en rojo */
  function calculoPendiente() {
    var c = cuentas(), P = prob(), k = function (j, t) { return '<b class="k' + (j + 1) + '">' + t + '</b>'; }, h = '<ol class="fil-pasos2">';
    var mn = Math.min.apply(null, PE.p);
    h += '<li data-k="d"><b>Datos.</b> ' + [0, 1, 2].map(function (j) { return '<span class="fil-ln__f">p' + SUB[j] + ' = ' + k(j, fL(PE.p[j])) + '</span>'; }).join(' ') + ' Cada una es la probabilidad de un paso, si ya ocurrió el anterior.</li>';
    h += '<li data-k="f"><b>Regla de la multiplicación.</b> <span class="fil-ln__f">P(toda la cadena) = ' + k(0, 'p₁') + ' × ' + k(1, 'p₂') + ' × ' + k(2, 'p₃') + '</span></li>';
    h += '<li data-k="c"><b>Sustituye.</b> <span class="fil-ln__f">P = ' + k(0, fL(PE.p[0])) + ' × ' + k(1, fL(PE.p[1])) + ' × ' + k(2, fL(PE.p[2])) + ' = <span class="fil-fr__res">' + fP(P) + '</span></span></li>';
    h += '<li data-k="c"><b>Con 100 personas.</b> ' + [0, 1, 2].map(function (j) { return '<span class="fil-ln__f">' + fC(c[j]) + ' × ' + k(j, fL(PE.p[j])) + ' = ' + (j === 2 ? '<span class="fil-fr__res">' + fC(c[3]) + '</span>' : fC(c[j + 1])) + '</span>'; }).join(' ') + '</li>';
    h += '<li data-k="v"><b>Comprueba.</b> ' + fC(c[3]) + ' de 100 = ' + fP(P) + ', y no es mayor que el eslabón más débil (' + fL(mn) + '): al multiplicar números entre 0 y 1, el producto nunca supera al menor.</li>';
    h += '<li data-k="r"><b>Resultado.</b> <span class="fil-fr__res">En este modelo, toda la cadena ocurre con probabilidad ' + fP(P) + ': de cada 100 personas que no van a la universidad, ' + fC(c[3]) + ' llegan al último paso por esta vía.</span></li>';
    return h + '</ol>';
  }
  var PRESETS = [[100, 60, 50], [90, 90, 90], [70, 70, 70]];
  function labPendiente(el) {
    el.innerHTML = '<div class="fil-pe">' + [0, 1, 2].map(function (j) {
      return '<label class="fil-pe__r" style="--k:' + LCOL[j] + '"><span class="fil-pe__n">p' + SUB[j] + '</span><span class="fil-pe__d">' + ESLABON[j] + '</span>' +
        '<output>' + PE.p[j] + ' %</output><input type="range" min="0" max="100" step="10" value="' + PE.p[j] + '" data-i="' + j + '" aria-label="Probabilidad del eslabón ' + (j + 1) + ': ' + ESLABON[j] + '"></label>';
    }).join('') + '<div class="fil-ln__rs" role="group" aria-label="Valores de ejemplo">' + PRESETS.map(function (p, j) { return '<button type="button" class="btn-lab btn-lab--sec" data-pre="' + j + '" aria-pressed="false">' + p.join(' · ') + ' %</button>'; }).join('') + '</div>' +
      '<p class="fil-ln__nota">Los porcentajes son supuestos para pensar, no datos: la SEP no da números. Muévelos y mira qué pasa con toda la cadena.</p><div class="fil-pe__calc" aria-live="polite"></div></div>';
    var calc = el.querySelector('.fil-pe__calc');
    function pinta() {
      [].forEach.call(el.querySelectorAll('input[data-i]'), function (r) { var j = +r.getAttribute('data-i'); r.value = PE.p[j]; r.parentNode.querySelector('output').textContent = PE.p[j] + ' %'; r.setAttribute('aria-valuetext', PE.p[j] + ' por ciento'); });
      [].forEach.call(el.querySelectorAll('[data-pre]'), function (b) { var p = PRESETS[+b.getAttribute('data-pre')]; b.setAttribute('aria-pressed', p[0] === PE.p[0] && p[1] === PE.p[1] && p[2] === PE.p[2] ? 'true' : 'false'); });
      calc.innerHTML = calculoPendiente();
    }
    function aplica() {
      var api = FIL.figs.pendiente;
      if (api) { if (api.redibuja2d) api.redibuja2d(); if (api.esc && api.esc.datos) api.esc.datos.fija(true); }
      pinta();
    }
    el.addEventListener('input', function (ev) {
      var r = ev.target.closest('input[data-i]'); if (!r) return;
      PE.p[+r.getAttribute('data-i')] = Math.max(0, Math.min(100, Math.round(+r.value / 10) * 10)); aplica();
    });
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-pre]'); if (!b || !el.contains(b)) return;
      PE.p = PRESETS[+b.getAttribute('data-pre')].slice(); aplica();
    });
    FIL.labs = FIL.labs || {};
    FIL.labs.pendiente = { estado: PE, cuentas: cuentas, prob: prob, fP: fP, fC: fC, pinta: pinta, aplica: aplica, calculo: calculoPendiente };
    pinta();
  }

  /* ======================================================================
     Categorías de los clasificadores
     ====================================================================== */
  var CATS_FO = [{ id: 'val', nombre: 'Forma válida', color: '#15803D' }, { id: 'fal', nombre: 'Falacia formal', color: '#C92A2A' }];
  var CATS_IN = [{ id: 'hom', nombre: 'Ad hominem', color: '#C2410C' }, { id: 'pop', nombre: 'Ad populum', color: '#1D4ED8' }, { id: 'ver', nombre: 'Ad verecundiam', color: '#7C3AED' },
    { id: 'pos', nombre: 'Post hoc', color: '#0F766E' }, { id: 'paj', nombre: 'Hombre de paja', color: '#B45309' }, { id: 'pet', nombre: 'Petición de principio', color: '#BE185D' }];
  var CATS_CO = [{ id: 'for', nombre: 'Formal', color: '#C92A2A' }, { id: 'rel', nombre: 'De relevancia', color: '#B45309' }, { id: 'amb', nombre: 'De ambigüedad', color: '#7C3AED' }];

  FIL.pagina({
    area: 'FIL', color: '#9A4A00',
    hero: { pregunta: '¿Cuándo un argumento es correcto y cuándo solo lo parece?', deco: ['p→q', '∴', '¬q', '✓', '✗', 'ad', '?', '⊨'] },
    secciones: [
      {
        id: 'correcto', nav: '1. Correcto', apr: 1, titulo: 'Argumentos correctos y argumentos que solo lo parecen', color: '#1D4ED8',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: para abrir el tema', h: ['¿Alguna vez te convenció un argumento que después resultó tramposo? ¿Qué lo hacía parecer bueno?', '¿Basta con que la conclusión sea verdadera para que un argumento sea bueno?'] },
          { t: 'p', h: 'El programa de la unidad 2 propone examinar «los elementos técnicos (validez y corrección)» de los argumentos, y su propósito es que puedas «examinar la validez de argumentos» para fundamentar tus creencias y acciones y tomar decisiones razonables. En este tema aprenderás a distinguir un argumento correcto de uno que solo lo parece: una <b>falacia</b>.' },
          { t: 'cita', txt: 'Una forma de argumento que parece correcta pero que, examinada, resulta no serlo.', autor: 'Irving M. Copi', obra: 'Introduction to Logic (1961)', ref: 'p. 52', nota: 'Así define Copi la falacia. Traducción propia del pasaje que cita H. Hansen en la SEP, «Fallacies», §2.10.' },
          { t: 'p', h: 'Para Copi, «correcto» es una palabra amplia: un argumento puede fallar por ser deductivamente inválido, por ser inductivamente débil o por otros defectos (Hansen, SEP). Para empezar, la SEP propone una definición de trabajo más sencilla: una falacia es <b>un argumento que parece mejor de lo que realmente es</b>.' },
          { t: 'h', h: 'Tres maneras de ser un buen argumento' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '⊨', tit: 'Válido', tag: 'deducción', color: '#1D4ED8', h: 'La verdad de las premisas garantiza la de la conclusión: en <b>todos</b> los mundos posibles donde se cumplen las premisas, también se cumple la conclusión (Dutilh Novaes y Lewiński, SEP).' },
            { ico: '✓', tit: 'Sólido', tag: 'válido + premisas verdaderas', color: '#15803D', h: 'Un argumento válido cuyas premisas, además, son verdaderas. Por eso su conclusión tiene que ser verdadera.' },
            { ico: '↗', tit: 'Inductivamente fuerte', tag: 'inducción', color: '#0F766E', h: 'La conclusión se cumple en una <b>proporción significativa</b> de los mundos posibles donde se cumplen las premisas; esa proporción puede medir la fuerza del apoyo (Dutilh Novaes y Lewiński, SEP).' }
          ] },
          { t: 'nota', k: 'ojo', h: 'Validez no es verdad. Un argumento inválido puede tener conclusión verdadera, y uno válido puede tener premisas falsas. Lo único que la validez prohíbe es una combinación: premisas verdaderas y conclusión falsa.' },
          { t: 'h', h: 'Aceptables, relevantes y suficientes' },
          { t: 'p', h: 'En 1977, Ralph H. Johnson y J. Anthony Blair publicaron <i>Logical Self-Defense</i>, un libro de texto para defenderse de las falacias del discurso cotidiano. En lugar del argumento sólido propusieron el ideal del argumento <b>cogente</b>: el que tiene premisas aceptables, relevantes y suficientes para su conclusión (Hansen, SEP).' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: 'A', tit: 'Aceptables', tag: 'en lugar de «verdaderas»', color: '#1D4ED8', h: 'La aceptabilidad sustituye a la verdad como requisito de las premisas, y se define en relación con el público al que se dirige el argumento.' },
            { ico: 'R', tit: 'Relevantes', tag: 'tienen que ver', color: '#B45309', h: 'Cada premisa debe tener que ver con la conclusión. Johnson y Blair la ilustran con ejemplos, sin definirla.' },
            { ico: 'S', tit: 'Suficientes', tag: 'apoyan bastante', color: '#15803D', h: 'Juntas, las premisas deben dar apoyo bastante. Como la probabilidad, la suficiencia es cuestión de grado.' }
          ] },
          { t: 'p', h: 'Así, para Johnson y Blair una falacia es «cualquier argumento que viola uno de los criterios del buen argumento […] y que se comete con frecuencia en el discurso argumentativo» (1993, pp. 317-318, citado en la SEP). Johnson cambió la condición de la apariencia por una de frecuencia, porque lo que parece bueno depende de quien mira.' },
          { t: 'nota', k: 'dato', h: 'En 1970, Charles Hamblin publicó <i>Fallacies</i>, el primer libro moderno dedicado por completo a las falacias. Criticó con dureza el «tratamiento estándar» de las falacias en los libros de texto de su tiempo, y presentó como casi universalmente aceptada la definición de falacia como un argumento «que parece válido pero no lo es» (1970, p. 12). Según la SEP, esa definición no era tan aceptada como Hamblin dio a entender, pero hoy se le llama «definición estándar». Tiene tres condiciones (es un argumento, es inválido y parece válido), las tres se han puesto en duda y casi todos los enfoques posteriores la rechazan (Hansen, SEP). Su traducción, <i>Falacias</i> (Palestra, 2016), está en la bibliografía del programa.' }
        ]
      },
      {
        id: 'formas', nav: '2. Formas', apr: 1, titulo: 'Formas válidas y falacias formales', color: '#0F766E',
        bloques: [
          { t: 'p', h: 'Algunas falacias se reconocen por su <b>forma</b>. Copi las llamó <b>falacias formales</b>: inferencias inválidas que «guardan un parecido superficial» con formas válidas (Hansen, SEP). Para verlas, la forma se escribe con letras: p, q y r representan proposiciones.' },
          { t: 'tabla', cab: ['p', 'q', '¬p («no p»)', 'p ∨ q («p o q»)', 'p → q («si p, entonces q»)'], filas: [['V', 'V', 'F', 'V', 'V'], ['V', 'F', 'F', 'V', 'F'], ['F', 'V', 'V', 'V', 'V'], ['F', 'F', 'V', 'F', 'V']],
            pie: 'Tabla de los conectivos. La «o» es incluyente: p ∨ q es verdadera si al menos una de las dos lo es. El condicional p → q solo es falso cuando p es verdadera y q falsa (Wikipedia, «Tabla de verdad»).' },
          { t: 'p', h: 'Cada renglón de una tabla de verdad es un <b>mundo posible</b>: una manera en que podrían ser las cosas. Una forma es válida si en todos los mundos donde las premisas son verdaderas la conclusión también lo es (Dutilh Novaes y Lewiński, SEP). Un mundo con premisas verdaderas y conclusión falsa es un <b>contraejemplo</b>, y basta uno para mostrar que la forma no es válida.' },
          { t: 'fig', cfg: { id: 'mundos', titulo: 'Busca el contraejemplo', desc: 'La tabla de verdad de una forma de argumento: cada renglón es un mundo posible; se marcan los mundos con premisas verdaderas y, si lo hay, el contraejemplo.', items: ITEMS_M, svg: svgMundos, escena: escenaMundos, alSeleccionar: selFig,
            vista: { yaw: -0.08, pitch: 0.6, dist: 7.4, objetivo: [-0.12, 0.4, 0], distMovil: 5.4, pitchMovil: 0.85, objetivoMovil: [0, 0.3, 0.05], autoGiro: 0, aspecto: 0.56, aspectoTableta: 0.56, aspectoMovil: 1.3 },
            pie: 'Fuentes: Dutilh Novaes y Lewiński, «Argument and Argumentation», SEP, §2.1 (validez como verdad en todos los mundos posibles donde se cumplen las premisas); Wikipedia, «Tabla de verdad». En 3D, cada plataforma es un mundo: los postes azules son las premisas y el cilindro, la conclusión; un poste alto es verdadero y uno bajo, falso. Las plataformas ámbar son los candidatos; la roja, el contraejemplo.' } },
          { t: 'lab', tit: 'Laboratorio: siete formas, una pregunta', h: 'Elige una forma. Lee el argumento en palabras y busca en la tabla (o en 3D) si hay un mundo con premisas verdaderas y conclusión falsa. Empieza por la afirmación del consecuente: es la que Aristóteles ya describía.', init: labMundos },
          { t: 'p', h: 'La afirmación del consecuente tiene una historia larga. En las <i>Refutaciones sofísticas</i>, Aristóteles explica la falacia del consecuente: la consecuencia no es convertible, pues si «A es, B necesariamente es», la gente cree que también «si B es, A necesariamente es» (5, 169b3). Su ejemplo: no se sigue que quien tiene calor deba tener fiebre porque quien tiene fiebre tiene calor (5, 169b19). Hansen (SEP) señala que a veces se le considera una primera formulación de la falacia formal de afirmar el consecuente.' },
          { t: 'nota', k: 'tip', h: 'Gerald Massey (1981) advirtió una asimetría: para probar que un argumento es válido basta mostrar que es un caso de una forma válida; pero no se prueba que es inválido mostrando que es un caso de una forma inválida, porque los argumentos válidos también son casos de formas inválidas. La única manera sistemática es mostrar que puede tener premisas verdaderas y conclusión falsa. Maurice Finocchiaro también propone mostrar la falacia formal con un contraejemplo análogo (Hansen, SEP).' },
          { t: 'clasifica', tit: 'Laboratorio: ¿forma válida o falacia formal?', h: 'Ejemplos para practicar. Escribe la forma con p y q, y busca un contraejemplo.', cats: CATS_FO, items: [
            { txt: '«Si estudias, apruebas. Aprobaste. Luego, estudiaste.»', cat: 'fal', por: 'Es una afirmación del consecuente: pudiste aprobar por otra razón.' },
            { txt: '«Si hay humo, hay fuego. No hay fuego. Luego, no hay humo.»', cat: 'val', por: 'Es un modus tollens: p → q, ¬q; luego, ¬p.' },
            { txt: '«Si es un mamífero, respira aire. Este animal no es mamífero. Luego, no respira aire.»', cat: 'fal', por: 'Es una negación del antecedente: un ave no es mamífero y respira aire.' },
            { txt: '«Iremos al museo o al zoológico. No iremos al museo. Luego, iremos al zoológico.»', cat: 'val', por: 'Es un silogismo disyuntivo: p ∨ q, ¬p; luego, q.' },
            { txt: '«La tarea se entrega en línea o en papel. Se entregó en línea. Luego, no se entregó en papel.»', cat: 'fal', por: 'Es un falso silogismo disyuntivo: con la «o» incluyente, pudo entregarse de las dos maneras.' },
            { txt: '«Si se va la luz, se apaga el refrigerador. Si se apaga el refrigerador, se descongela la comida. Luego, si se va la luz, se descongela la comida.»', cat: 'val', por: 'Es un silogismo hipotético: p → q, q → r; luego, p → r.' }
          ] }
        ]
      },
      {
        id: 'informales', nav: '3. Informales', apr: 1, titulo: 'Falacias informales', color: '#B45309',
        bloques: [
          { t: 'p', h: 'La mayoría de las falacias no se reconocen solo por la forma: su invalidez depende del contenido de los argumentos o de la intención de quien argumenta, como en el hombre de paja o el ad hominem (Wikipedia, «Falacia»). Son las <b>falacias informales</b>. Ya Aristóteles explicaba por qué engañan:' },
          { t: 'cita', txt: 'El razonamiento y la refutación a veces son reales y a veces no, pero parecen reales por la inexperiencia; pues quienes no tienen experiencia son como quienes miran las cosas desde lejos.', autor: 'Aristóteles', obra: 'Refutaciones sofísticas', ref: '1, 164b25', nota: 'Traducción propia del pasaje en inglés que cita H. Hansen en la SEP, «Fallacies», §2.1.3.' },
          { t: 'linea', items: [
            { a: 'Siglo IV a. n. e.', tit: 'Aristóteles', color: '#7C3AED', h: 'En las <i>Refutaciones sofísticas</i> distingue trece maneras en que una refutación puede ser sofística: seis dependen del lenguaje (como el equívoco y la anfibología) y siete no (como la petición de principio, el consecuente y las muchas preguntas).' },
            { a: '1690', tit: 'Locke', color: '#1D4ED8', h: 'En el <i>Ensayo sobre el entendimiento humano</i> describe los argumentos ad verecundiam, ad ignorantiam y ad hominem, y los contrasta con el ad judicium, basado en «los fundamentos del conocimiento y la probabilidad». No los llamó falacias: eso lo hicieron otros después.' },
            { a: '1826', tit: 'Whately', color: '#0F766E', h: 'En sus <i>Elementos de lógica</i> se propone discutir las falacias «sobre principios lógicos».' },
            { a: '1843', tit: 'Mill', color: '#B45309', h: 'En <i>Un sistema de lógica</i> sitúa las falacias dentro del razonamiento inductivo: «un catálogo de las variedades de pruebas que no son pruebas reales es una enumeración de falacias».' },
            { a: '1961', tit: 'Copi', color: '#C2410C', h: 'Su <i>Introducción a la lógica</i> explica dieciocho falacias informales: once vienen de la tradición aristotélica y siete de la tradición de los argumentos «ad» posterior a Locke.' },
            { a: '1970', tit: 'Hamblin', color: '#BE185D', h: '<i>Fallacies</i> critica el «tratamiento estándar» de los libros de texto y marca el paso a los enfoques contemporáneos.' },
            { a: '1977', tit: 'Johnson y Blair', color: '#15803D', h: '<i>Logical Self-Defense</i> propone el argumento cogente: premisas aceptables, relevantes y suficientes.' },
            { a: '1984', tit: 'van Eemeren y Grootendorst', color: '#6D28D9', h: 'La pragma-dialéctica: toda violación de las reglas de una discusión crítica es una falacia.' }
          ] },
          { t: 'p', h: 'Fuente de la línea de tiempo: Hansen, «Fallacies», SEP, §1-§3 (traducción propia de las citas).' },
          { t: 'h', h: 'Las tres familias de Copi' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: 'F', tit: 'Formales', tag: 'parecen formas válidas', color: '#C92A2A', h: 'Afirmación del consecuente, negación del antecedente, cuatro términos, término medio no distribuido e ilícita mayor.' },
            { ico: 'R', tit: 'De relevancia', tag: 'descuido del tema', color: '#B45309', h: '«Errores de razonamiento en que podemos caer por descuido y falta de atención a nuestro tema» (Copi, 1961, p. 53): accidente, accidente inverso, falsa causa, petición de principio, pregunta compleja, <i>ignoratio elenchi</i> y los argumentos ad baculum, ad hominem (ofensivo y circunstancial), ad ignorantiam, ad misericordiam, ad populum y ad verecundiam.' },
            { ico: '≈', tit: 'De ambigüedad', tag: 'el lenguaje engaña', color: '#7C3AED', h: 'Equívoco, anfibología, acento, composición y división.' }
          ] },
          { t: 'p', h: 'Fuente: Hansen, «Fallacies», SEP, §2.10.' },
          { t: 'h', h: 'Algunas falacias célebres' },
          { t: 'flip', intro: 'Gira cada tarjeta. Los ejemplos son los de la SEP («Fallacies», §1), en traducción propia.', items: [
            { f: '«El fin de la vida es la muerte. La felicidad es el fin de la vida. Luego, la muerte es la felicidad.»', r: '<b>Equívoco.</b> «Fin» significa primero «término» y luego «propósito»: dos sentidos de la misma palabra rompen el razonamiento.', color: '#7C3AED' },
            { f: '«Cada integrante del equipo de investigación investigaba de forma excelente; luego, era un equipo de investigación excelente.»', r: '<b>Composición.</b> Lo que vale para cada parte no siempre vale para el todo: quizá no sabían trabajar juntos. La inferencia inversa es la división.', color: '#6D28D9' },
            { f: '«El desempleo bajó en el cuarto trimestre porque el gobierno eliminó el impuesto a la gasolina en el segundo.»', r: '<b>Post hoc ergo propter hoc.</b> Que algo pase después no prueba que sea su efecto: pudo deberse a nueva maquinaria o a más demanda internacional.', color: '#0F766E' },
            { f: '«Hoy todo el mundo (menos tú) tiene auto y sabe manejar; así que tú también deberías tener auto y saber manejar.»', r: '<b>Ad populum.</b> Que algo se practique o se crea mucho no es una prueba convincente de que sea verdadero ni de que deba hacerse.', color: '#1D4ED8' },
            { f: '«Si no te unes a nuestra manifestación contra la ampliación del parque, te sacaremos de tu departamento; así que deberías unirte.»', r: '<b>Ad baculum</b> («al bastón»): una amenaza. La SEP advierte que es polémica: las amenazas sí dan razones para actuar; la falacia es clara si se usan para que creas algo.', color: '#C92A2A' },
            { f: '«Podemos rechazar la propuesta de Thompson para los humedales: el año pasado hubo un arresto en su contra por cazar sin licencia.»', r: '<b>Ad hominem ofensivo.</b> Aunque haya violado la ley, su plan para los humedales puede ser muy bueno.', color: '#C2410C' },
            { f: '«Si un niño o una niña recibe un juguete nuevo, querrá jugar con él; así que, si una nación obtiene armas nuevas, querrá usarlas.»', r: '<b>Analogía defectuosa.</b> Jugar con juguetes y usar armas contra otras naciones son muy distintos (ejemplo de Churchill, 1986, en la SEP).', color: '#B45309' },
            { f: '«Permitir a cada persona una libertad de expresión ilimitada siempre será ventajoso para el Estado, porque conviene mucho a la comunidad que cada individuo goce de una libertad perfectamente ilimitada de expresar sus opiniones.»', r: '<b>Petición de principio.</b> La premisa y la conclusión son la misma proposición dicha con otras palabras (Whately, 1875).', color: '#BE185D' }
          ] },
          { t: 'clasifica', tit: 'Laboratorio: ¿qué falacia es?', h: 'Ejemplos para practicar. Elige el nombre de la falacia en cada caso.', cats: CATS_IN, items: [
            { txt: '«No hagas caso de lo que propone esa persona sobre el reciclaje: la semana pasada le pusieron una multa por estacionarse mal.»', cat: 'hom', por: 'Ataca a quien argumenta, no su propuesta.' },
            { txt: '«Todo el grupo ya descargó esa aplicación; así que tú también deberías descargarla.»', cat: 'pop', por: 'Que algo sea popular no prueba que convenga.' },
            { txt: '«Una estrella del fútbol dice que este suplemento cura la gripe; por lo tanto, la cura.»', cat: 'ver', por: 'Se apela a alguien que no es autoridad en medicina.' },
            { txt: '«Desde que pinté mi cuarto de azul saco mejores calificaciones: el azul me hace más inteligente.»', cat: 'pos', por: 'Que algo ocurra después no prueba que sea su causa.' },
            { txt: '«—Propongo cerrar el centro a los autos los domingos. —¿O sea que quieres prohibir los autos para siempre? Eso es absurdo.»', cat: 'paj', por: 'Se deforma la propuesta para refutarla más fácilmente.' },
            { txt: '«Este libro dice la verdad, porque en el libro está escrito que todo lo que dice es verdad.»', cat: 'pet', por: 'La premisa ya supone lo que se quiere probar: es un razonamiento circular.' },
            { txt: '«¿Cómo me dices que coma menos azúcar, si tú comes dulces todos los días?»', cat: 'hom', por: 'Es un tu quoque, una forma de ad hominem: rechaza el consejo porque quien lo da no lo sigue.' },
            { txt: '«Cada vez que uso esta playera, mi equipo gana; si la uso mañana, ganará.»', cat: 'pos', por: 'Supone una causa solo porque una cosa vino después de la otra.' }
          ] },
          { t: 'h', h: 'La pendiente resbaladiza' },
          { t: 'p', h: 'La pendiente resbaladiza parte de un punto inicial y, por una serie de pasos, llega a un resultado indeseable; por ese resultado, pide rechazar el punto de partida (Hansen, SEP). Wikipedia añade que lo hace «sin establecer o cuantificar las contingencias relevantes». El ejemplo de la SEP:' },
          { t: 'p', h: '<ol class="fil-so__arg fil-pe__arg"><li>Decidiste no ir a la universidad.</li><li>Si no vas a la universidad, no obtendrás un título.</li><li>Si no obtienes un título, no conseguirás un buen empleo.</li><li>Si no consigues un buen empleo, no podrás disfrutar la vida.</li><li>Pero deberías poder disfrutar la vida.</li><li class="c">Así que deberías ir a la universidad.</li></ol>' },
          { t: 'p', h: 'Según la SEP, la debilidad de este argumento está en la <b>segunda y la tercera</b> afirmaciones causales. El modelo de abajo es una herramienta de esta página para pensarlo: a cada eslabón se le da una probabilidad y se calcula qué tan probable es toda la cadena.' },
          { t: 'fig', cfg: { id: 'pendiente', titulo: '¿Qué tan resbaladiza es la pendiente?', desc: 'La pendiente resbaladiza de la SEP en cuatro pasos, con la probabilidad de cada eslabón y las personas que siguen en la cadena de cada 100 que empiezan.', items: ITEMS_PE, svg: svgPendiente, escena: escenaPendiente, alSeleccionar: selFig,
            vista: { yaw: -0.2, pitch: 0.42, dist: 7.9, objetivo: [-0.2, 0.9, 0], distMovil: 7.8, pitchMovil: 0.6, objetivoMovil: [0, 0.8, 0], autoGiro: 0, aspecto: 0.56, aspectoTableta: 0.56, aspectoMovil: 0.95 },
            pie: 'Fuente del ejemplo: Hansen, «Fallacies», SEP, §1, núm. 15. Las probabilidades y la regla de la multiplicación son un modelo de esta página, no de la SEP. En 3D, cada rampa es un eslabón (más ancha y sólida si es más probable) y cada columna, las personas que siguen en ese paso.' } },
          { t: 'lab', tit: 'Laboratorio: mueve los eslabones', h: 'Cambia la probabilidad de cada eslabón (de 10 en 10). Mira cómo cambian la figura y el cálculo. Prueba con 90&nbsp;% en los tres: ¿la cadena completa también es de 90&nbsp;%?', init: labPendiente },
          { t: 'nota', k: 'dato', h: 'La serie de pasos también puede depender de palabras vagas y no de relaciones causales. La SEP menciona «la barba» (si quitas los pelos uno por uno, ¿en qué momento deja de haber barba?) y «el montón» (si juntas piedras una por una, ¿en qué momento son un montón?): en los dos, un razonamiento que parece bueno llega a una conclusión falsa (Hansen, SEP). Es la paradoja sorites que viste en el tema 2.1 con el montón de granos.' },
          { t: 'nota', k: 'ojo', h: 'No toda apelación es falaz. La SEP advierte que el ad baculum es polémico: en una huelga, una amenaza da razones para actuar y no suele considerarse falacia; lo es con más claridad si te amenazan para que <b>creas</b> algo. Y el ad hominem como lo definió Locke (presionar a alguien con las consecuencias de sus propios principios o concesiones) no era una falacia, sino una forma aceptable de argumentar.' }
        ]
      },
      {
        id: 'producir', nav: '4. Producir', apr: 2, titulo: 'Producir y evaluar argumentos en una discusión crítica', color: '#7C3AED',
        bloques: [
          { t: 'p', h: 'El segundo aprendizaje de la unidad pide elaborar argumentos sobre problemas contemporáneos «a través de la deliberación, el diálogo, el debate y la disertación». Para eso sirve mirar las falacias como fallas de una discusión entre dos partes.' },
          { t: 'p', h: 'Frans van Eemeren y Rob Grootendorst (1984) propusieron la <b>pragma-dialéctica</b>. En lugar de partir de la lógica o de la epistemología, parten del papel de la argumentación para superar desacuerdos entre personas, y la analizan como una discusión entre dos partes con cuatro etapas (Hansen, SEP):' },
          { t: 'tarjetas', cols: 4, items: [
            { ico: '1', tit: 'Confrontación', color: '#1D4ED8', h: 'Las partes se dan cuenta del contenido de su desacuerdo.' },
            { ico: '2', tit: 'Apertura', color: '#0F766E', h: 'Acuerdan, casi siempre de manera implícita, puntos de partida y reglas para la discusión.' },
            { ico: '3', tit: 'Argumentación', color: '#B45309', h: 'Se expresan y reconocen los argumentos y las dudas sobre ellos.' },
            { ico: '4', tit: 'Conclusión', color: '#7C3AED', h: 'Si es posible, se decide sobre el desacuerdo inicial con base en lo que pasó en la etapa de argumentación.' }
          ] },
          { t: 'p', h: 'Para esa <b>discusión crítica</b> proponen diez reglas. Si ambas partes las siguen, la resolución será razonable, y «toda violación de cualquiera de las reglas» del procedimiento es una falacia (2004, p. 175, citado en la SEP). La SEP menciona algunas:' },
          { t: 'tabla', cab: ['Regla (según la SEP)', 'Falacia que la viola'], filas: [
            ['No impedir que la otra parte exprese su punto de vista (etapa de confrontación).', 'Ad baculum: una forma de intimidación.'],
            ['Libertad de criticar los puntos de vista.', 'Declarar «intocable» un punto de vista.'],
            ['Defender tu punto de vista si se te pide.', 'Evadir la carga de la prueba.'],
            ['Formular los argumentos con claridad y sin ambigüedad.', 'Equívoco.'],
            ['Los argumentos deben ser casos de esquemas bien aplicados (etapa de argumentación).', 'Post hoc ergo propter hoc.'],
            ['Las partes deciden quién tuvo éxito según la calidad de su argumentación, y la otra parte lo reconoce (etapa de conclusión).', 'La SEP no da un ejemplo.']
          ], pie: 'Fuente: Hansen, «Fallacies», SEP, §3.6 (van Eemeren y Grootendorst, 2004; van Eemeren, 2010, p. 194). La SEP no enumera las diez reglas: aquí solo están las que menciona.' },
          { t: 'p', h: 'Douglas Walton prefirió distinguir varios <b>tipos de diálogo</b> (persuasión, indagación y negociación, entre otros), cada uno con sus propios puntos de partida y metas. En algún momento propuso que una falacia ocurre cuando se pasa de manera ilícita de un tipo de diálogo a otro; por ejemplo, usar en una persuasión argumentos propios de una negociación (1995, pp. 118-123, según la SEP); más tarde buscó otras maneras de explicarlas. Su <i>Informal Logic. A pragmatic approach</i> (2008) está en la bibliografía complementaria del programa.' },
          { t: 'dialogo', tit: 'Un diálogo para practicar', lineas: [
            ['Quien argumenta', 'Propongo que en clase el celular se use solo para actividades del curso.'],
            ['Quien cuestiona', '¿O sea que quieres prohibir los celulares en toda la escuela? Eso es exagerado.'],
            ['Quien argumenta', 'No dije eso: hablo solo del tiempo de clase. Lo que refutas es otra propuesta.'],
            ['Quien cuestiona', 'Tienes razón. Entonces, ¿en qué te basas para decir que ayuda?'],
            ['Quien argumenta', 'En las semanas en que lo usamos solo para el curso terminamos las actividades a tiempo. Si me muestras que no es así, reviso mi propuesta.']
          ], ref: 'Diálogo para practicar (no viene de una fuente). La segunda intervención es un hombre de paja; la tercera lo señala; la cuarta pide razones y la quinta asume la carga de la prueba.' },
          { t: 'intenta', tit: 'Actividad: argumenta sobre una problemática contemporánea', h: ['Elige una de las problemáticas que menciona el programa: desigualdad de género, participación ciudadana, crisis socioambiental o usos de las tecnologías.', 'Escribe un argumento breve en forma estándar: premisas y conclusión.', 'Revisa tus premisas con los criterios de Johnson y Blair: ¿son aceptables para tu público, relevantes y suficientes?', 'Intercambia tu argumento con otra persona: que busque falacias, formales o informales, y te diga qué regla de la discusión crítica podría violarse. Responde sin atacar a la persona.'] },
          { t: 'nota', k: 'tip', h: 'Señalar una falacia también es una afirmación que hay que argumentar. Massey advierte que no basta con que un argumento tenga la forma de una falacia para declararlo inválido, y la petición de principio es incluso formalmente válida («p implica p»): su defecto es otro (Dutilh Novaes y Lewiński, SEP).' }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Falacia', q: 'Según Copi (1961), ¿qué es una falacia?', ops: ['Cualquier argumento con conclusión falsa', 'Una forma de argumento que parece correcta pero que, examinada, resulta no serlo', 'Un argumento con premisas falsas', 'Una mentira dicha a propósito'], ok: 1,
          porOps: ['Un argumento puede tener conclusión falsa y no parecer correcto; además, la conclusión de una falacia puede ser verdadera.', 'Correcto: es la definición que cita la SEP (1961, p. 52).', 'Un argumento válido puede tener premisas falsas sin ser falaz.', 'Una falacia no exige intención de engañar: puede cometerse sin querer.'],
          pasos: [['Copi:', 'parece correcta, pero no lo es.'], ['SEP:', 'un argumento que parece mejor de lo que realmente es.'], ['Hamblin:', 'la definición estándar, «parece válido pero no lo es».']] },
        { t: 'vf', tema: 'Validez', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'Un argumento válido puede tener premisas falsas.', v: true, por: 'La validez solo exige que, si las premisas fueran verdaderas, la conclusión también lo fuera.' },
          { txt: 'Si un argumento es válido y sus premisas son verdaderas, su conclusión es verdadera.', v: true, por: 'Es un argumento sólido.' },
          { txt: 'Si la conclusión es verdadera, el argumento es válido.', v: false, por: '«Si llueve, el patio se moja; el patio está mojado; luego, llueve» es inválido aunque hoy llueva.' },
          { txt: 'La petición de principio es inválida por su forma.', v: false, por: 'Es incluso formalmente válida («p implica p»): su defecto es otro.' },
          { txt: 'Para mostrar que una forma es inválida basta un mundo con premisas verdaderas y conclusión falsa.', v: true, por: 'Ese mundo es un contraejemplo.' }
        ], pasos: [['Validez:', 'nunca premisas verdaderas con conclusión falsa.'], ['Solidez:', 'validez más premisas verdaderas.'], ['Contraejemplo:', 'basta uno para mostrar invalidez.']] },
        { t: 'opcion', tema: 'Contraejemplo', q: 'En la afirmación del consecuente (p → q; q; luego, p), ¿en qué mundo está el contraejemplo?', ops: ['p V, q V', 'p V, q F', 'p F, q V', 'p F, q F'], ok: 2,
          porOps: ['Ahí la conclusión p es verdadera: no refuta la forma.', 'Ahí P₁ (p → q) es falsa: no es candidato.', 'Correcto: P₁ = (F → V) = V, P₂ = q = V y C = p = F.', 'Ahí P₂ (q) es falsa: no es candidato.'],
          pasos: [['Candidatos:', 'mundos con p → q y q verdaderas: VV y FV.'], ['En VV:', 'C = p = V.'], ['En FV:', 'C = p = F: contraejemplo.']] },
        { t: 'opcion', tema: 'Formas', q: '«Si el equipo entrena, gana. El equipo no ganó. Luego, no entrenó.» ¿Qué forma tiene?', ops: ['Modus ponens', 'Modus tollens', 'Afirmación del consecuente', 'Negación del antecedente'], ok: 1,
          porOps: ['El modus ponens afirma el antecedente; aquí se niega el consecuente.', 'Correcto: p → q, ¬q; luego, ¬p. Es una forma válida.', 'Aquí no se afirma el consecuente: se niega.', 'Aquí no se niega el antecedente, sino el consecuente.'],
          pasos: [['p:', 'el equipo entrena; q: el equipo gana.'], ['Premisas:', 'p → q y ¬q.'], ['Conclusión:', '¬p: modus tollens.']] },
        { t: 'relaciona', tema: 'Falacias informales', q: 'Relaciona cada falacia con su descripción.', pares: [
          ['Ad hominem', 'Ataca a quien argumenta en lugar de su argumento'],
          ['Ad populum', 'Apela a lo que piensa o hace la mayoría'],
          ['Ad verecundiam', 'Apela a alguien que no es autoridad en el tema'],
          ['Post hoc', 'Supone una causa solo porque algo pasó antes'],
          ['Hombre de paja', 'Deforma el punto de vista contrario para refutarlo'],
          ['Petición de principio', 'Supone en las premisas lo que quiere probar']
        ], pasos: [['Ad hominem:', 'la persona en lugar del argumento.'], ['Ad populum:', 'la mayoría.'], ['Ad verecundiam:', 'una falsa autoridad.'], ['Post hoc:', '«después de esto, luego por esto».'], ['Hombre de paja:', 'una versión deformada.'], ['Petición de principio:', 'un círculo.']] },
        { t: 'clasifica', tema: 'Las familias de Copi', q: '¿A qué familia de la clasificación de Copi pertenece cada falacia?', cats: CATS_CO, items: [
          { txt: 'Afirmación del consecuente', cat: 'for' },
          { txt: 'Negación del antecedente', cat: 'for' },
          { txt: 'Ad hominem', cat: 'rel' },
          { txt: 'Ad populum', cat: 'rel' },
          { txt: 'Falsa causa', cat: 'rel' },
          { txt: 'Petición de principio', cat: 'rel' },
          { txt: 'Equívoco', cat: 'amb' },
          { txt: 'Composición', cat: 'amb' }
        ], pasos: [['Formales:', 'parecen formas válidas.'], ['De relevancia:', 'descuido del tema; incluyen los argumentos «ad».'], ['De ambigüedad:', 'equívoco, anfibología, acento, composición y división.']] },
        { t: 'completa', tema: 'Pendiente resbaladiza', q: 'Con el modelo de la pendiente: los eslabones valen 0.9, 0.8 y 0.5. Escribe el resultado (no importan los espacios).', huecos: [
          { l: 'P(toda la cadena) = 0.9 × 0.8 × 0.5 = ______', r: ['0.36', '.36', '0,36', '36%', '36 %', '0.360'] },
          { l: 'De cada 100 personas que empiezan, ______ recorren toda la cadena.', r: ['36'] }
        ], pasos: [['Multiplica:', '0.9 × 0.8 = 0.72.'], ['Después:', '0.72 × 0.5 = 0.36.'], ['Con 100 personas:', '100 × 0.36 = 36.']] },
        { t: 'abierta', tema: 'Tu argumento', q: 'Elige una problemática contemporánea (desigualdad de género, participación ciudadana, crisis socioambiental o usos de las tecnologías) y escribe un argumento breve. Después, revísalo como lo haría alguien que busca falacias.', criterios: ['Mis premisas son aceptables para mi público.', 'Cada premisa es relevante para la conclusión.', 'Juntas, las premisas son suficientes.', 'Revisé que no hubiera ad hominem, hombre de paja ni pendiente resbaladiza.', 'Respondí a una objeción sin atacar a la persona.'],
          por: 'Respuesta modelo (ejemplo para practicar). Premisas: en mi escuela, muchas personas dejan encendidas luces y proyectores en salones vacíos; apagarlos no cuesta nada y reduce el consumo de electricidad. Conclusión: conviene que cada grupo nombre a alguien que apague los aparatos al salir. Objeción: «eso no resolverá la crisis climática». Respuesta: no pretende resolverla toda; atribuirle eso sería un hombre de paja. Es una medida pequeña que sí reduce el consumo.' }
      ]
    },
    glosario: [
      ['Falacia', 'Definición de trabajo: un argumento que parece mejor de lo que realmente es.', 'Hansen, SEP'],
      ['Falacia (Copi)', 'Forma de argumento que parece correcta pero que, examinada, resulta no serlo.', 'Copi (1961), en la SEP'],
      ['Definición estándar', 'Argumento que parece válido pero no lo es. Tiene tres condiciones: es un argumento, es inválido y parece válido.', 'Hamblin (1970), en la SEP'],
      ['Validez deductiva', 'La conclusión se cumple en todos los mundos posibles donde se cumplen las premisas.', 'Dutilh Novaes y Lewiński, SEP'],
      ['Solidez', 'Validez más premisas verdaderas.', 'Dutilh Novaes y Lewiński, SEP'],
      ['Fuerza inductiva', 'La conclusión se cumple en una proporción significativa de los mundos donde se cumplen las premisas.', 'Dutilh Novaes y Lewiński, SEP'],
      ['Argumento cogente', 'El que tiene premisas aceptables, relevantes y suficientes para su conclusión.', 'Johnson y Blair, en la SEP'],
      ['Contraejemplo', 'Mundo o caso con premisas verdaderas y conclusión falsa; basta uno para mostrar que una forma no es válida.', 'Massey; Finocchiaro, en la SEP'],
      ['Modus ponens', 'p → q; p; luego, q. Forma válida.', 'Wikipedia, «Modus ponendo ponens»'],
      ['Modus tollens', 'p → q; ¬q; luego, ¬p. Forma válida.', 'Wikipedia, «Modus tollendo tollens»'],
      ['Silogismo disyuntivo', 'p ∨ q; ¬p; luego, q. Forma válida.', 'Wikipedia, «Silogismo disyuntivo»'],
      ['Silogismo hipotético', 'p → q; q → r; luego, p → r. Forma válida.', 'Wikipedia, «Silogismo hipotético»'],
      ['Afirmación del consecuente', 'p → q; q; luego, p. Falacia formal.', 'Hansen, SEP; Wikipedia, «Afirmación del consecuente»'],
      ['Negación del antecedente', 'p → q; ¬p; luego, ¬q. Falacia formal.', 'Hansen, SEP; Wikipedia, «Negación del antecedente»'],
      ['Falso silogismo disyuntivo', 'p ∨ q; p; luego, ¬q. Falacia formal: la «o» incluyente permite que las dos sean verdaderas.', 'Wikipedia, «Falacia»'],
      ['Ad hominem', 'Rechazar un punto de vista por algún rasgo negativo de quien lo sostiene (ofensivo), por su interés (circunstancial) o porque no lo practica (tu quoque).', 'Hansen, SEP'],
      ['Ad populum', 'Apelar a la opinión popular o a lo que todos hacen como si fuera una prueba.', 'Hansen, SEP'],
      ['Ad verecundiam', 'Aceptar algo por lo que dice alguien que no es una autoridad, o no lo es en ese tema.', 'Hansen, SEP'],
      ['Ad baculum', 'Apelar a una amenaza («al bastón»).', 'Hansen, SEP'],
      ['Post hoc ergo propter hoc', '«Después de esto, luego por esto»: suponer una causa solo porque algo pasó antes.', 'Hansen, SEP'],
      ['Hombre de paja', 'Deformar el punto de vista contrario para refutarlo con facilidad; es una variante de la ignoratio elenchi.', 'Hansen, SEP'],
      ['Petición de principio', 'Suponer en las premisas lo que se quiere probar; con varias inferencias, razonamiento circular.', 'Hansen, SEP'],
      ['Equívoco', 'Aprovechar que una palabra tiene dos significados en el mismo argumento.', 'Hansen, SEP'],
      ['Pendiente resbaladiza', 'Llegar por pasos pequeños a un resultado indeseable y, por él, rechazar el punto de partida.', 'Hansen, SEP'],
      ['Pragma-dialéctica', 'Teoría de van Eemeren y Grootendorst: toda violación de las reglas de una discusión crítica es una falacia.', 'Hansen, SEP']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (2024). <a href="https://www.cch.unam.mx/sites/default/files/programas2024/Filosofia_I_y_II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio 2024. Área Histórico-Social. Filosofía I-II</i></a>, primera edición, julio de 2024 (temática «Producción y evaluación de argumentos correctos y falaces»; propósito de la unidad 2, «examinar la validez de argumentos»; presentación, «los elementos técnicos (validez y corrección)»; aprendizajes de la unidad; problemáticas del tema 2.5).',
      'Bibliografía de la unidad 2 del programa sobre falacias y evaluación de argumentos: Bermejo-Luque, L. (2014). <i>Falacias y argumentación</i>. Plaza y Valdés; Bordes, M. (2011). <i>Las trampas de Circe: falacias lógicas y argumentación informal</i>. Cátedra; Copi, I. M. y Cohen, C. (2013). <i>Introducción a la lógica</i>. Limusa; Marraud, H. (2013). <i>¿Es lógic@? Análisis y evaluación de argumentos</i>. Cátedra; Weston, A. (1994). <i>Las claves de la argumentación</i>. Ariel; Hamblin, C. L. (2016). <i>Falacias</i>. Palestra; Eemeren, F. H. van y Grootendorst, R. (2011). <i>Una teoría sistemática de la argumentación. La perspectiva pragmadialéctica</i>. Biblos; Vega, L. (2021). <i>La naturaleza de las falacias</i>. Palestra; Walton, D. (2008). <i>Informal Logic. A pragmatic approach</i>. Cambridge UP.',
      'Hansen, H. (2015; rev. 2024). <a href="https://plato.stanford.edu/entries/fallacies/" target="_blank" rel="noopener">«Fallacies»</a>. <i>Stanford Encyclopedia of Philosophy</i> (§1, las quince falacias centrales y sus ejemplos; §2.1 Aristóteles; §2.4 Locke; §2.7 Whately; §2.8 Mill; §2.10 Copi; §3.1 Hamblin; §3.2 Finocchiaro y Massey; §3.3 Johnson y Blair; §3.6 pragma-dialéctica y Walton).',
      'Dutilh Novaes, C. y Lewiński, M. (2021; rev. 2026). <a href="https://plato.stanford.edu/entries/argument/" target="_blank" rel="noopener">«Argument and Argumentation»</a>. <i>Stanford Encyclopedia of Philosophy</i> (§2.1 deducción y mundos posibles; §2.2 inducción; §2.5 falacias).',
      'Wikipedia en español: <a href="https://es.wikipedia.org/wiki/Falacia" target="_blank" rel="noopener">«Falacia»</a> (falacias formales e informales; falso silogismo disyuntivo), <a href="https://es.wikipedia.org/wiki/Pendiente_resbaladiza" target="_blank" rel="noopener">«Pendiente resbaladiza»</a> y <a href="https://es.wikipedia.org/wiki/Tabla_de_verdad" target="_blank" rel="noopener">«Tabla de verdad»</a> (negación, disyunción y condicional material); sobre las formas: <a href="https://es.wikipedia.org/wiki/Modus_ponendo_ponens" target="_blank" rel="noopener">«Modus ponendo ponens»</a>, <a href="https://es.wikipedia.org/wiki/Modus_tollendo_tollens" target="_blank" rel="noopener">«Modus tollendo tollens»</a>, <a href="https://es.wikipedia.org/wiki/Silogismo_disyuntivo" target="_blank" rel="noopener">«Silogismo disyuntivo»</a>, <a href="https://es.wikipedia.org/wiki/Silogismo_hipot%C3%A9tico" target="_blank" rel="noopener">«Silogismo hipotético»</a>, <a href="https://es.wikipedia.org/wiki/Afirmaci%C3%B3n_del_consecuente" target="_blank" rel="noopener">«Afirmación del consecuente»</a> y <a href="https://es.wikipedia.org/wiki/Negaci%C3%B3n_del_antecedente" target="_blank" rel="noopener">«Negación del antecedente»</a>.'
    ]
  });
})();
