/* FIL1-U1-T03 · 1.3 Naturaleza y/o condición humana: elementos constitutivos, relaciones e identidades (verificación 120)
   HERO: Aristóteles · Descartes · Locke · Sartre · Beauvoir · Arendt · Chomsky y Foucault · Nussbaum
   Fuentes comprobadas (sin inventar): Aristóteles, Política I 2, 1253a (texto griego y trad. inglesa de H. Rackham, Perseus);
   Descartes, Meditationes de prima philosophia II (texto latino, Project Gutenberg 23306); Locke, Essay II.xxvii (Gutenberg 10615;
   numeración estándar 2.27.9, 15 y 26 según SEP «Locke on Personal Identity»); Sartre, «Existentialism Is a Humanism» (trad. Mairet,
   marxists.org; fecha de la conferencia en fr.wikipedia); SEP «Hannah Arendt» §4.2-4.3 y «The Human Condition» (Wikipedia);
   SEP «Simone de Beauvoir»; SEP «Ernst Cassirer»; S. Gandler, «Producir y significar», polylog 4 (2003), reseña de B. Echeverría,
   Definición de la cultura (2001); «Chomsky–Foucault debate», «Capability approach» y «Martha Nussbaum» (Wikipedia);
   SEP «Aristotle’s Political Theory». Programa: edición 2024 (temática 1.3 y su secuencia didáctica: preguntas, películas, debate Chomsky-Foucault, textos de
   Arendt, Echeverría y Onfray, y podcast); la edición anterior del portal del CCH trae este tema como Tema 4. */
(function () {
  'use strict';
  var T = FIL.svgTexto;
  var RMQ = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function n1(x) { return (Math.round(x * 10) / 10).toString(); }

  /* ---------- Figura 1: la vida activa según Arendt (labor, trabajo, acción; natalidad) ---------- */
  var VITA = [
    { id: 'labor', nombre: 'Labor', cond: 'la vida', color: '#B45309', claro: '#FEF3C7', osc: '#92400E', pie: ['se consume', 'y se repite'],
      info: '<p><b>Condición: la vida misma.</b> Es la actividad que responde a las necesidades del cuerpo: alimentarse, conservarse, reproducir la especie. Sus frutos se consumen pronto y hay que volver a producirlos; por eso es un <b>ciclo</b> que nunca termina. Se juzga por su capacidad de sostener la vida.</p><p>En la labor mostramos lo que todos tenemos en común como especie (SEP, «Hannah Arendt», §4.2).</p>' },
    { id: 'trabajo', nombre: 'Trabajo', cond: 'la mundanidad', color: '#1565C0', claro: '#DBEAFE', osc: '#0D47A1', pie: ['deja objetos', 'que duran'],
      info: '<p><b>Condición: la mundanidad.</b> Es la fabricación de cosas durables —herramientas, casas, muebles— que forman un mundo artificial apto para el uso humano. Tiene un principio y un fin claros, y su producto suele durar más que quien lo hizo.</p><p>Para Arendt, las <b>obras de arte</b> son quizá el mejor ejemplo, porque son los objetos más durables.</p>' },
    { id: 'accion', nombre: 'Acción y discurso', corto: 'Acción', cond: 'la pluralidad', color: '#6D28D9', claro: '#EDE9FE', osc: '#4C1D95', pie: ['crea relaciones', 'e historias'],
      info: '<p><b>Condición: la pluralidad.</b> Es lo que hacemos y decimos ante otros y con otros. No deja un objeto: crea <b>relaciones</b> e historias. Con palabras y hechos cada quien revela <b>quién</b> es, y no solo <b>qué</b> es (sus talentos o sus defectos).</p><p>Arendt la considera lo propio del ser humano: lo que lo distingue tanto de la vida de los animales como de la de los dioses (SEP, §4.2).</p>' },
    { id: 'natalidad', nombre: 'Natalidad', color: '#BE185D',
      info: '<p>Cada nacimiento es <b>un nuevo comienzo</b>: con cada persona «algo singularmente nuevo entra en el mundo» (<i>La condición humana</i>, pp. 177-178).</p><p>Por eso, para Arendt, la libertad no es solo elegir entre opciones: es la capacidad de <b>comenzar algo nuevo</b>, de hacer lo inesperado. La acción tiene su raíz en la natalidad.</p>' }
  ];
  var PERS = ['#6D28D9', '#7C3AED', '#5B21B6', '#8B5CF6', '#4C1D95'];
  function flecha(x, y, tx, ty, c, k) {
    var l = Math.sqrt(tx * tx + ty * ty) || 1, ux = tx / l, uy = ty / l, nx = -uy, ny = ux;
    var p = [[x + ux * 9 * k, y + uy * 9 * k], [x - ux * 4 * k + nx * 6 * k, y - uy * 4 * k + ny * 6 * k], [x - ux * 4 * k - nx * 6 * k, y - uy * 4 * k - ny * 6 * k]];
    return '<polygon points="' + p.map(function (q) { return n1(q[0]) + ',' + n1(q[1]); }).join(' ') + '" fill="' + c + '"/>';
  }
  function iconoLabor(cx, cy, r, k, it) {
    var s = '';
    for (var i = 0; i < 3; i++) {
      var a0 = (-90 + i * 120 + 14) * Math.PI / 180, a1 = a0 + 92 * Math.PI / 180;
      var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      s += '<path d="M' + n1(x0) + ' ' + n1(y0) + ' A' + r + ' ' + r + ' 0 0 1 ' + n1(x1) + ' ' + n1(y1) + '" fill="none" stroke="' + it.color + '" stroke-width="' + n1(7 * k) + '" stroke-linecap="round"/>' +
        flecha(x1, y1, -Math.sin(a1), Math.cos(a1), it.color, k * 1.25);
    }
    return s + T(cx, n1(cy - 3 * k), 'producir', { s: 14, c: it.osc }) + T(cx, n1(cy + 15 * k), 'consumir', { s: 14, c: it.osc });
  }
  function iconoTrabajo(cx, cy, k, it) {
    function R(x, y, w, h, f, extra) { return '<rect x="' + n1(cx + x * k) + '" y="' + n1(cy + y * k) + '" width="' + n1(w * k) + '" height="' + n1(h * k) + '" fill="' + f + '"' + (extra || '') + '/>'; }
    var s = '<line x1="' + n1(cx - 84 * k) + '" y1="' + n1(cy + 46 * k) + '" x2="' + n1(cx + 84 * k) + '" y2="' + n1(cy + 46 * k) + '" stroke="#94A3B8" stroke-width="2"/>';
    s += R(-66, -12, 84, 58, it.color, ' rx="3"');
    s += '<polygon points="' + [[-78, -12], [-24, -58], [30, -12]].map(function (p) { return n1(cx + p[0] * k) + ',' + n1(cy + p[1] * k); }).join(' ') + '" fill="' + it.osc + '"/>';
    s += R(-34, 14, 18, 32, '#BFDBFE', ' rx="2"') + R(-60, 2, 18, 16, '#BFDBFE', ' rx="2"') + R(-4, 2, 16, 16, '#BFDBFE', ' rx="2"');
    var ln = ' rx="3" stroke="#FFFFFF" stroke-width="1.5"';
    s += R(36, 28, 44, 18, '#1E88E5', ln) + R(40, 10, 40, 18, '#1976D2', ln) + R(44, -8, 36, 18, '#42A5F5', ln);
    return s;
  }
  function persona(x, y, k, c) {
    return '<rect x="' + n1(x - 10 * k) + '" y="' + n1(y - 2 * k) + '" width="' + n1(20 * k) + '" height="' + n1(22 * k) + '" rx="' + n1(9 * k) + '" fill="' + c + '"/>' +
      '<circle cx="' + n1(x) + '" cy="' + n1(y - 12 * k) + '" r="' + n1(9 * k) + '" fill="' + c + '"/>';
  }
  function puntosAccion(cx, cy, r) {
    var P = [];
    for (var i = 0; i < 5; i++) { var a = (-90 + i * 72) * Math.PI / 180; P.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    return P;
  }
  function iconoAccion(cx, cy, r, k) {
    var P = puntosAccion(cx, cy, r), s = '', i, j;
    for (i = 0; i < 5; i++) for (j = i + 1; j < 5; j++) s += '<line x1="' + n1(P[i][0]) + '" y1="' + n1(P[i][1] - 4 * k) + '" x2="' + n1(P[j][0]) + '" y2="' + n1(P[j][1] - 4 * k) + '" stroke="#A78BFA" stroke-width="2" stroke-opacity=".85"/>';
    P.forEach(function (p, q) { s += persona(p[0], p[1], k, PERS[q]); });
    return s;
  }
  /* la persona nueva se coloca en el hueco entre dos personas del círculo (ángulo de 18°) y una flecha punteada apunta al centro */
  function iconoNatalidad(cx, cy, d, k) {
    var a = 18 * Math.PI / 180, x = cx + d * Math.cos(a), y = cy + d * Math.sin(a) + 5 * k, c = '#BE185D';
    var s = '<circle cx="' + n1(x) + '" cy="' + n1(y - 5 * k) + '" r="' + n1(22 * k) + '" fill="#FBCFE8"/>' + persona(x, y, k * 0.8, c);
    var dx = cx - x, dy = cy - (y - 5 * k), l = Math.sqrt(dx * dx + dy * dy), ux = dx / l, uy = dy / l;
    var x0 = x + ux * 25 * k, y0 = y - 5 * k + uy * 25 * k, x1 = x + ux * l * 0.5, y1 = y - 5 * k + uy * l * 0.5;
    return s + '<line x1="' + n1(x0) + '" y1="' + n1(y0) + '" x2="' + n1(x1) + '" y2="' + n1(y1) + '" stroke="' + c + '" stroke-width="2.5" stroke-dasharray="5 4"/>' + flecha(x1, y1, ux, uy, c, k);
  }
  function svgVita(api) {
    var m = !!(api && api.movil), W = m ? 360 : 720, H = m ? 668 : 400, s;
    s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="La vida activa según Hannah Arendt: la labor (condición: la vida), el trabajo (condición: la mundanidad) y la acción (condición: la pluralidad); la natalidad, raíz de la acción">';
    s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>';
    var acc = m ? [125, 490, 40, 0.85] : [590, 180, 58, 1];
    VITA.slice(0, 3).forEach(function (it, i) {
      var x = m ? 10 : 16 + i * 236, y = m ? 10 + i * 184 : 16, w = m ? 340 : 216, h = m ? 172 : 304, hb = m ? 40 : 62;
      s += '<g data-id="' + it.id + '">';
      s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + it.claro + '" stroke="' + it.color + '" stroke-width="2"/>';
      s += '<path d="M' + x + ' ' + (y + hb) + ' V' + (y + 14) + ' Q' + x + ' ' + y + ' ' + (x + 14) + ' ' + y + ' H' + (x + w - 14) + ' Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + 14) + ' V' + (y + hb) + ' Z" fill="' + it.color + '"/>';
      var nom = it.corto || it.nombre;
      if (m) s += T(x + 16, y + 27, nom, { s: 18, c: '#FFFFFF', a: 'start' }) + T(x + w - 14, y + 27, 'condición: ' + it.cond, { s: 14, w: 600, c: '#FFFFFF', a: 'end' });
      else s += T(x + w / 2, y + 28, nom, { s: 19, c: '#FFFFFF' }) + T(x + w / 2, y + 50, 'condición: ' + it.cond, { s: 14, w: 600, c: '#FFFFFF' });
      var cx = m ? 125 : x + w / 2;
      if (it.id === 'labor') s += iconoLabor(cx, m ? y + 108 : y + 175, m ? 44 : 56, m ? 0.85 : 1, it);
      else if (it.id === 'trabajo') s += iconoTrabajo(cx, m ? y + 104 : y + 175, m ? 0.78 : 1, it);
      else s += iconoAccion(acc[0], acc[1], acc[2], acc[3]);
      if (m) s += T(285, y + 98, it.pie[0], { s: 15, c: it.osc }) + T(285, y + 118, it.pie[1], { s: 15, c: it.osc });
      else s += T(cx, y + h - 32, it.pie[0], { s: 14, c: it.osc }) + T(cx, y + h - 14, it.pie[1], { s: 14, c: it.osc });
      s += '</g>';
    });
    var nat = VITA[3];
    s += '<g data-id="natalidad">' + iconoNatalidad(acc[0], acc[1], m ? 75 : 95, acc[3]) + '</g>';
    if (m) {
      s += T(180, 586, 'Cada actividad responde a una condición:', { s: 14, c: '#334155' }) + T(180, 606, 'vida · mundanidad · pluralidad', { s: 15, w: 800, c: '#334155' });
      s += '<g data-id="natalidad"><circle cx="24" cy="633" r="7" fill="' + nat.color + '"/>' + T(38, 638, 'Natalidad: cada nacimiento es', { s: 14, c: '#9D174D', a: 'start' }) + T(38, 657, 'un nuevo comienzo (raíz de la acción)', { s: 14, c: '#9D174D', a: 'start' }) + '</g>';
    } else {
      s += T(360, 352, 'Cada actividad responde a una condición: vida · mundanidad · pluralidad', { s: 15, c: '#334155' });
      s += '<g data-id="natalidad"><circle cx="150" cy="377" r="8" fill="' + nat.color + '"/>' + T(166, 382, 'Natalidad: cada nacimiento es un nuevo comienzo (raíz de la acción)', { s: 14, c: '#9D174D', a: 'start' }) + '</g>';
    }
    return s + '</svg>';
  }
  /* 3D: la labor es una rueda que no deja de girar; el trabajo, una casa y objetos que permanecen; la acción, personas
     unidas por una red de relaciones sobre un «espacio de aparición»; la natalidad, una persona nueva que llega al círculo */
  function escenaVita(esc, M) {
    esc.agrega(M.cilindro(4.3, 4.3, 0.06, 64, { color: '#E2E8F0', alfa: 0.85, pos: [0, -0.03, 0], selec: false, capa: -1 }));
    var P = { labor: [-2.25, 0, 1.0], trabajo: [2.25, 0, 1.0], accion: [0, 0, -1.75], natalidad: [-1.25, 0, -0.55] }; /* natalidad: el recién llegado que se acerca al círculo de la acción (con la vista inicial no tapa ni lo tapan) */
    var d = { piezas: {}, base: P, bolas: [], lineas: [], halo: null }, i, j;
    var gl = M.grupo([], { id: 'labor', pos: P.labor.slice(), etiqueta: 'Labor · la vida', etqPos: [0, 1.78, 0], etqColor: VITA[0].color });
    gl.agrega(M.cilindro(0.95, 0.95, 0.08, 40, { color: '#FDE68A', pos: [0, 0.04, 0] }));
    gl.agrega(M.cilindro(0.06, 0.06, 0.32, 10, { color: '#92400E', pos: [0, 0.24, 0] }));
    var rueda = M.grupo([], { pos: [0, 1.02, 0], rot: [0, 0.5, 0] });
    rueda.agrega(M.toro(0.62, 0.07, 36, 10, { color: '#B45309', rot: [Math.PI / 2, 0, 0] }));
    ['#F59E0B', '#D97706', '#FBBF24', '#B45309', '#F59E0B'].forEach(function (c) { var b = M.esfera(0.12, 8, 12, { color: c }); rueda.agrega(b); d.bolas.push(b); });
    gl.agrega(rueda);
    var gt = M.grupo([], { id: 'trabajo', pos: P.trabajo.slice(), etiqueta: 'Trabajo · la mundanidad', etqPos: [0, 1.34, 0], etqColor: VITA[1].color });
    gt.agrega(M.cilindro(0.95, 0.95, 0.08, 40, { color: '#BFDBFE', pos: [0, 0.04, 0] }));
    gt.agrega(M.caja(0.8, 0.6, 0.7, { color: '#1565C0', pos: [-0.18, 0.38, 0] }));
    gt.agrega(M.cono(0.6, 0.42, 4, { color: '#0D47A1', pos: [-0.18, 0.89, 0], rot: [0, Math.PI / 4, 0] }));
    gt.agrega(M.caja(0.18, 0.3, 0.02, { color: '#BFDBFE', pos: [-0.18, 0.23, 0.36] }));
    [[0.165, '#1E88E5', 0.05], [0.335, '#1976D2', -0.12], [0.505, '#42A5F5', 0.1]].forEach(function (b) { gt.agrega(M.caja(0.4, 0.17, 0.34, { color: b[1], pos: [0.5, b[0], 0.18], rot: [0, b[2], 0] })); });
    var ga = M.grupo([], { id: 'accion', pos: P.accion.slice(), etiqueta: 'Acción · la pluralidad', etqPos: [0, 1.45, 0], etqColor: VITA[2].color });
    ga.agrega(M.cilindro(1.15, 1.15, 0.08, 48, { color: '#DDD6FE', pos: [0, 0.04, 0] }));
    var cab = [];
    for (i = 0; i < 5; i++) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / 5, x = 0.72 * Math.cos(a), z = 0.72 * Math.sin(a);
      ga.agrega(M.cilindro(0.16, 0.11, 0.5, 16, { color: PERS[i], pos: [x, 0.33, z] }));
      ga.agrega(M.esfera(0.13, 10, 14, { color: PERS[i], pos: [x, 0.72, z] }));
      cab.push([x, 0.72, z]);
    }
    for (i = 0; i < 5; i++) for (j = i + 1; j < 5; j++) { var ln = M.linea([cab[i], cab[j]], { color: '#8B5CF6', alfa: 0.6, ancho: 1.8 }); ga.agrega(ln); d.lineas.push(ln); }
    var gn = M.grupo([], { id: 'natalidad', pos: P.natalidad.slice(), etiqueta: 'Natalidad', etqPos: [0, 0.92, 0], etqColor: VITA[3].color });
    gn.agrega(M.cilindro(0.3, 0.3, 0.05, 28, { color: '#FCE7F3', pos: [0, 0.025, 0] }));
    gn.agrega(M.cilindro(0.12, 0.08, 0.36, 14, { color: '#BE185D', pos: [0, 0.23, 0] }));
    gn.agrega(M.esfera(0.1, 8, 12, { color: '#BE185D', pos: [0, 0.52, 0] }));
    d.halo = M.punto([0, 0.52, 0], 0.26, { color: '#F472B6', alfa: 0.35 }); gn.agrega(d.halo);
    var vx = P.accion[0] - P.natalidad[0], vz = P.accion[2] - P.natalidad[2], lv = Math.sqrt(vx * vx + vz * vz); vx /= lv; vz /= lv;
    gn.agrega(M.linea([[vx * 0.25, 0.55, vz * 0.25], [vx * 0.8, 0.6, vz * 0.8]], { color: '#BE185D', ancho: 2.2, guion: [5, 4], flecha: true }));
    esc.agrega(gl, gt, ga, gn);
    d.piezas = { labor: gl, trabajo: gt, accion: ga, natalidad: gn };
    esc.cada(function (t) {
      d.bolas.forEach(function (b, k) { var th = t * 1.1 + k * 2 * Math.PI / 5; b.pos[0] = 0.62 * Math.cos(th); b.pos[1] = 0.62 * Math.sin(th); b.pos[2] = 0; });
      d.lineas.forEach(function (l, k) { l.alfa = 0.3 + 0.45 * (0.5 + 0.5 * Math.sin(t * 1.6 + k * 0.9)); });
      d.halo.radio = 0.24 + 0.06 * Math.sin(t * 2.2);
    });
    esc.datos = d;
  }
  function selVita(id, api) {
    var e = api.esc; if (!e || !e.datos) return;
    Object.keys(e.datos.piezas).forEach(function (k) { var p = e.datos.base[k]; e.anima(e.datos.piezas[k], { pos: [p[0], k === id ? 0.25 : 0, p[2]] }, 420); });
  }

  /* ---------- Clasificador: labor, trabajo o acción (Arendt) ---------- */
  var CATS_VA = [{ id: 'labor', nombre: 'Labor', color: '#B45309' }, { id: 'trabajo', nombre: 'Trabajo', color: '#1565C0' }, { id: 'accion', nombre: 'Acción', color: '#6D28D9' }];

  /* ---------- Figura 2: el príncipe y el zapatero (Locke, Ensayo II.27.15) ---------- */
  var EST2 = { f: 0, revela: false }; /* f: 0 = cada quien con su alma; 1 = el alma del príncipe, con su conciencia, ya está en el cuerpo del zapatero */
  var LOCKE = [
    { id: 'cuerpoP', nombre: 'Cuerpo del príncipe', color: '#6D28D9', info: '<p>En el ejemplo, el alma del príncipe —con la conciencia de su vida pasada— deja este cuerpo para entrar en el del zapatero. <b>Locke no dice qué pasa después con este cuerpo</b>: no lo necesita para su argumento.</p>' },
    { id: 'concP', nombre: 'Conciencia del príncipe', color: '#D97706', info: '<p>El alma del príncipe lleva consigo «la conciencia de la vida pasada del príncipe»: sus recuerdos y la capacidad de reconocerse en ellos. Para Locke, <b>la persona va a donde va la conciencia</b>: quien la tenga será «la misma persona que el príncipe, responsable solo de las acciones del príncipe» (<i>Ensayo</i> II.27.15).</p>' },
    { id: 'cuerpoZ', nombre: 'Cuerpo del zapatero', color: '#0F766E', info: '<p>Para Locke, «el cuerpo también entra en la formación del hombre». Por eso, aunque reciba la conciencia del príncipe, para todos, excepto para sí mismo, seguiría siendo <b>el mismo zapatero</b>: el mismo hombre (<i>Ensayo</i> II.27.15).</p>' },
    { id: 'concZ', nombre: 'Alma del zapatero', color: '#0284C7', info: '<p>Locke imagina que el cuerpo del zapatero queda «abandonado por su propia alma» justo cuando entra la del príncipe. No dice adónde va: el ejemplo solo sirve para separar la idea de <b>hombre</b> (un animal, es decir, un cuerpo vivo organizado, de cierta forma) de la idea de <b>persona</b> (un ser que piensa y se reconoce a sí mismo).</p>' }
  ];
  function g2p(m) { return m ? { xp: 95, xz: 265, yb: 300, k: 0.75, yo: 128, A: 58, B: 52 } : { xp: 200, xz: 520, yb: 332, k: 1, yo: 92, A: 70, B: 58 }; }
  function estado2(m, f) {
    var g = g2p(m);
    return { tp: 'translate(' + n1((g.xz - g.xp) * f) + ' ' + n1(-g.A * Math.sin(Math.PI * f)) + ')', tz: 'translate(0 ' + n1(-g.B * f) + ')', oz: (1 - 0.8 * f).toFixed(2), cp: (1 - 0.5 * f).toFixed(2), cap: Math.max(0, (f - 0.6) / 0.4).toFixed(2), ver: EST2.revela && f > 0.97 ? '1' : '0' };
  }
  function cuerpo(cx, g, col, piel) {
    var k = g.k, yb = g.yb, yh = yb - 150 * k;
    return '<ellipse cx="' + cx + '" cy="' + (yb + 4) + '" rx="' + n1(80 * k) + '" ry="' + n1(12 * k) + '" fill="#E2E8F0"/>' +
      '<path d="M' + n1(cx - 40 * k) + ' ' + yb + ' L' + n1(cx - 32 * k) + ' ' + n1(yb - 106 * k) + ' Q' + cx + ' ' + n1(yb - 128 * k) + ' ' + n1(cx + 32 * k) + ' ' + n1(yb - 106 * k) + ' L' + n1(cx + 40 * k) + ' ' + yb + ' Z" fill="' + col + '"/>' +
      '<circle cx="' + cx + '" cy="' + n1(yh) + '" r="' + n1(32 * k) + '" fill="' + piel + '" stroke="' + col + '" stroke-width="3"/>';
  }
  function orbe(cx, g, col, claro, txt) {
    var k = g.k, s = '<circle cx="' + cx + '" cy="' + g.yo + '" r="' + n1(24 * k) + '" fill="' + claro + '" fill-opacity=".6"/><circle cx="' + cx + '" cy="' + g.yo + '" r="' + n1(15 * k) + '" fill="' + col + '"/>';
    return s + (k < 1 ? T(cx, g.yo - 24, txt, { s: 14, c: '#334155' }) : T(cx + 30, g.yo + 5, txt, { s: 14, c: '#334155', a: 'start' }));
  }
  function svgPrincipe(api) {
    var m = !!(api && api.movil), g = g2p(m), k = g.k, W = m ? 360 : 720, H = m ? 474 : 446, e = estado2(m, EST2.f), s;
    s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="El príncipe y el zapatero de Locke: dos personas, cada una con su cuerpo y su alma; en el experimento, el alma del príncipe, con su conciencia, pasa al cuerpo del zapatero">';
    s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>';
    var xp = g.xp, xz = g.xz, yb = g.yb, yh = yb - 150 * k, top = yh - 32 * k;
    var corona = [[-26, 8], [-22, -22], [-11, -4], [0, -28], [11, -4], [22, -22], [26, 8]].map(function (p) { return n1(xp + p[0] * k) + ',' + n1(top + p[1] * k); }).join(' ');
    s += '<g data-id="cuerpoP"><g data-op="p" opacity="' + e.cp + '">' + cuerpo(xp, g, '#6D28D9', '#F1C27D') + '<polygon points="' + corona + '" fill="#D4A017" stroke="#92400E" stroke-width="1.5"/></g></g>';
    s += '<g data-id="cuerpoZ">' + cuerpo(xz, g, '#0F766E', '#E0AC69') +
      '<rect x="' + n1(xz - 20 * k) + '" y="' + n1(yb - 92 * k) + '" width="' + n1(40 * k) + '" height="' + n1(80 * k) + '" rx="' + n1(6 * k) + '" fill="#92400E"/>' +
      '<line x1="' + n1(xz + 44 * k) + '" y1="' + n1(yb - 32 * k) + '" x2="' + n1(xz + 62 * k) + '" y2="' + n1(yb - 80 * k) + '" stroke="#78350F" stroke-width="' + n1(6 * k) + '" stroke-linecap="round"/>' +
      '<rect x="' + n1(xz + 48 * k) + '" y="' + n1(yb - 90 * k) + '" width="' + n1(28 * k) + '" height="' + n1(12 * k) + '" rx="2" fill="#475569" transform="rotate(-20 ' + n1(xz + 62 * k) + ' ' + n1(yb - 84 * k) + ')"/></g>';
    var ly = m ? 330 : 362;
    s += T(xp, ly, 'El príncipe', { s: m ? 16 : 17, c: '#4C1D95' }) + T(xz, ly, 'El zapatero', { s: m ? 16 : 17, c: '#115E59' });
    if (m) s += T(xp, 352, '(Locke no dice qué', { s: 14, w: 600, c: '#64748B', extra: ' data-cap="1" opacity="' + e.cap + '"' }) + T(xp, 370, 'pasa con este cuerpo)', { s: 14, w: 600, c: '#64748B', extra: ' data-cap="1" opacity="' + e.cap + '"' });
    else s += T(xp, 386, '(Locke no dice qué pasa con este cuerpo)', { s: 14, w: 600, c: '#64748B', extra: ' data-cap="1" opacity="' + e.cap + '"' });
    s += '<g data-id="concZ"><g data-orbe="z" transform="' + e.tz + '"><g data-orbe-in="z" opacity="' + e.oz + '">' + orbe(xz, g, '#0284C7', '#BAE6FD', 'alma') + '</g></g></g>';
    s += '<g data-id="concP"><g data-orbe="p" transform="' + e.tp + '">' + orbe(xp, g, '#D97706', '#FDE68A', 'conciencia') + '</g></g>';
    s += '<g data-veredicto="1" opacity="' + e.ver + '">';
    if (m) s += '<rect x="10" y="396" width="340" height="66" rx="12" fill="#FDEAEA" stroke="#E03131" stroke-width="2"/>' + T(180, 422, 'Locke: misma PERSONA que el príncipe,', { s: 14, c: '#B91C1C' }) + T(180, 446, 'mismo HOMBRE que el zapatero', { s: 14, c: '#B91C1C' });
    else s += '<rect x="60" y="398" width="600" height="38" rx="12" fill="#FDEAEA" stroke="#E03131" stroke-width="2"/>' + T(360, 423, 'Locke: misma PERSONA que el príncipe, mismo HOMBRE que el zapatero', { s: 14, c: '#B91C1C' });
    return s + '</g></svg>';
  }
  function fija2d(svg, m, f) {
    var e = estado2(m, f), q = function (sel) { return svg.querySelector(sel); };
    if (q('[data-orbe="p"]')) q('[data-orbe="p"]').setAttribute('transform', e.tp);
    if (q('[data-orbe="z"]')) q('[data-orbe="z"]').setAttribute('transform', e.tz);
    if (q('[data-orbe-in="z"]')) q('[data-orbe-in="z"]').setAttribute('opacity', e.oz);
    if (q('[data-op="p"]')) q('[data-op="p"]').setAttribute('opacity', e.cp);
    [].forEach.call(svg.querySelectorAll('[data-cap]'), function (t) { t.setAttribute('opacity', e.cap); });
    if (q('[data-veredicto]')) q('[data-veredicto]').setAttribute('opacity', e.ver);
  }
  function alfaGrupo(gr, k) { gr.cada(function (x) { if (x === gr) return; if (x._a0 == null) x._a0 = x.alfa; x.alfa = x._a0 * k; }); }
  function fijaPrincipe(d, t) {
    var f = d.f, b = 0.05 * Math.sin((t || 0) * 2.2);
    d.oP.pos[0] = -1.5 + 3 * f; d.oP.pos[1] = 2.2 + 0.95 * Math.sin(Math.PI * f) + b; d.oP.pos[2] = 0;
    d.oZ.pos[0] = 1.5 + 1.0 * f; d.oZ.pos[1] = 2.2 + 1.0 * f - b; d.oZ.pos[2] = 0; /* el alma del zapatero se aleja hacia arriba y se desvanece */
    d.oZ.etiqueta = f > 0.5 ? null : 'Alma del zapatero';
    alfaGrupo(d.oZ, 1 - 0.8 * f); alfaGrupo(d.cP, 1 - 0.5 * f);
    var on = EST2.revela && f > 0.97; d.v1.visible = on; d.v2.visible = on;
  }
  function figura3d(M, id, x, col, piel, nombre) {
    var gr = M.grupo([], { id: id, pos: [x, 0, 0], etiqueta: nombre, etqPos: [0, 0.12, 0.95], etqColor: col });
    gr.agrega(M.cilindro(0.36, 0.25, 1.1, 24, { color: col, pos: [0, 0.63, 0] }));
    gr.agrega(M.esfera(0.27, 12, 18, { color: piel, pos: [0, 1.47, 0] }));
    return gr;
  }
  function orbe3d(M, id, x, col, claro, nombre) {
    var gr = M.grupo([], { id: id, pos: [x, 2.2, 0], etiqueta: nombre, etqPos: [0, 0.36, 0], etqColor: col });
    gr.agrega(M.esfera(0.16, 10, 14, { color: col, emite: 0.35 }));
    gr.agrega(M.punto([0, 0, 0], 0.3, { color: claro, alfa: 0.4 }));
    return gr;
  }
  function escenaPrincipe(esc, M) {
    esc.agrega(M.cilindro(3.4, 3.4, 0.06, 56, { color: '#E2E8F0', alfa: 0.85, pos: [0, -0.03, 0], selec: false, capa: -1 }));
    esc.agrega(M.cilindro(0.78, 0.78, 0.08, 40, { color: '#EDE9FE', pos: [-1.5, 0.04, 0], selec: false }));
    esc.agrega(M.cilindro(0.78, 0.78, 0.08, 40, { color: '#CCFBF1', pos: [1.5, 0.04, 0], selec: false }));
    var cP = figura3d(M, 'cuerpoP', -1.5, '#6D28D9', '#F1C27D', 'Cuerpo del príncipe');
    cP.agrega(M.anillo(0.16, 0.23, 0.08, 24, { color: '#D4A017', pos: [0, 1.7, 0] }));
    for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; cP.agrega(M.cono(0.055, 0.16, 8, { color: '#EAB308', pos: [0.195 * Math.cos(a), 1.82, 0.195 * Math.sin(a)] })); }
    var cZ = figura3d(M, 'cuerpoZ', 1.5, '#0F766E', '#E0AC69', 'Cuerpo del zapatero');
    cZ.agrega(M.caja(0.4, 0.62, 0.05, { color: '#92400E', pos: [0, 0.6, 0.35] }));
    cZ.agrega(M.cilindro(0.25, 0.25, 0.07, 20, { color: '#334155', pos: [0, 1.72, 0] }));
    cZ.agrega(M.caja(0.34, 0.13, 0.16, { color: '#78350F', pos: [0.62, 0.145, 0.3] }));
    var oP = orbe3d(M, 'concP', -1.5, '#D97706', '#FCD34D', 'Conciencia del príncipe');
    var oZ = orbe3d(M, 'concZ', 1.5, '#0284C7', '#BAE6FD', 'Alma del zapatero');
    var v1 = M.etiqueta([1.2, 2.92, 0], 'Misma persona que el príncipe', { siempre: true, color: '#E03131', fondo: '#FDEAEA', selec: false, visible: false });
    var v2 = M.etiqueta([1.5, -0.25, 1.3], 'Mismo hombre que el zapatero', { siempre: true, color: '#E03131', fondo: '#FDEAEA', selec: false, visible: false });
    esc.agrega(cP, cZ, oZ, oP, v1, v2);
    var d = { f: EST2.f, meta: EST2.f, oP: oP, oZ: oZ, cP: cP, v1: v1, v2: v2, piezas: { cuerpoP: cP, cuerpoZ: cZ, concP: oP, concZ: oZ } };
    fijaPrincipe(d, 0);
    esc.cada(function (t, dt) {
      if (Math.abs(d.meta - d.f) > 1e-3) { d.f += (d.meta - d.f) * Math.min(1, dt * 5); if (Math.abs(d.meta - d.f) < 2e-3) d.f = d.meta; }
      fijaPrincipe(d, t);
    });
    esc.datos = d;
  }
  function selPrincipe(id, api) {
    var e = api.esc; if (!e || !e.datos) return;
    Object.keys(e.datos.piezas).forEach(function (k) { var orb = k.indexOf('conc') === 0; e.anima(e.datos.piezas[k], { esc: k === id ? (orb ? 1.4 : 1.08) : 1 }, 380); });
  }
  /* Laboratorio: hacer el cambio de Locke y responder qué hombre y qué persona es (mueve la figura 2D y la 3D a la vez) */
  var PREG = [
    { t: 'Después del cambio, el que tiene la conciencia del príncipe, ¿qué <b>hombre</b> (qué ser humano) es?', ok: 'zapatero',
      si: '<b class="fil-ok">✓ Así lo ve Locke:</b> «el cuerpo también entra en la formación del hombre». Para todos, excepto para sí mismo, sería el mismo zapatero.',
      no: '<b class="fil-no">✗ Aún no.</b> Para Locke, el alma sola no basta para hacer al mismo hombre: el cuerpo también cuenta. Sería el mismo zapatero para todos, excepto para sí mismo.' },
    { t: '¿Y qué <b>persona</b> es?', ok: 'principe',
      si: '<b class="fil-ok">✓ Exacto:</b> sería «la misma persona que el príncipe, responsable solo de las acciones del príncipe», porque la conciencia de su vida pasada fue con él.',
      no: '<b class="fil-no">✗ Aún no.</b> Para Locke, la persona va con la conciencia: quien recuerda las acciones del príncipe y se reconoce en ellas es la misma persona que el príncipe.' }
  ];
  function labPrincipe(el) {
    el.innerHTML = '<div class="fil-lk"><div class="fil-hi__btns"><button type="button" class="btn-lab" data-a="1">Hacer el cambio</button><button type="button" class="btn-lab btn-lab--sec" data-a="0">Restablecer</button></div>' +
      '<p class="fil-hi__msg" aria-live="polite"></p><div class="fil-lk__qs" hidden>' + PREG.map(function (q, i) {
        return '<div class="fil-lk__q" data-q="' + i + '"><p class="fil-lk__t"><b>' + (i + 1) + '.</b> ' + q.t + '</p><div class="fil-clas__ops" role="group" aria-label="Elige una respuesta para la pregunta ' + (i + 1) + '">' +
          [['principe', 'El príncipe', '#6D28D9'], ['zapatero', 'El zapatero', '#0F766E']].map(function (o) { return '<button type="button" class="fil-clas__op" data-r="' + o[0] + '" aria-pressed="false" style="--k:' + o[2] + '">' + o[1] + '</button>'; }).join('') +
          '</div><p class="fil-lk__fb" aria-live="polite"></p></div>';
      }).join('') + '</div><p class="fil-lk__res" hidden></p></div>';
    var msg = el.querySelector('.fil-hi__msg'), qs = el.querySelector('.fil-lk__qs'), res = el.querySelector('.fil-lk__res'), tw = 0, bien = {};
    function aplica(f, suave) {
      EST2.f = f;
      var api = FIL.figs.principe;
      if (api) {
        var svg = api.fig.querySelector('.f23__2d svg'); if (svg) fija2d(svg, api.movil, f);
        var e = api.esc;
        if (e && e.datos) { e.datos.meta = f; if (!suave || RMQ) { e.datos.f = f; fijaPrincipe(e.datos, 0); } e.pide(); }
      }
    }
    function texto() {
      if (EST2.f <= 0) msg.innerHTML = 'Antes del cambio, cada quien tiene su cuerpo y su alma con su propia conciencia. Pulsa <b>Hacer el cambio</b>.';
      else if (EST2.f >= 1) msg.innerHTML = '<b>El alma del príncipe, con la conciencia de su vida pasada, entró en el cuerpo del zapatero</b>, que su propia alma había abandonado. Ahora responde según Locke:';
      else msg.innerHTML = 'Haciendo el cambio…';
      qs.hidden = EST2.f < 1;
    }
    function limpia() {
      bien = {}; EST2.revela = false; res.hidden = true; res.innerHTML = '';
      [].forEach.call(el.querySelectorAll('.fil-lk__q'), function (q) { q.querySelector('.fil-lk__fb').innerHTML = ''; [].forEach.call(q.querySelectorAll('.fil-clas__op'), function (b) { b.classList.remove('bien', 'mal'); b.setAttribute('aria-pressed', 'false'); }); });
    }
    function anima(meta) {
      cancelAnimationFrame(tw);
      if (meta === 0) limpia();
      var f0 = EST2.f;
      if (RMQ || f0 === meta) { aplica(meta, false); texto(); return; }
      var t0 = performance.now(), ms = 1300;
      (function paso(t) {
        var u = Math.min(1, (t - t0) / ms), ez = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
        aplica(f0 + (meta - f0) * ez, true); texto();
        if (u < 1) tw = requestAnimationFrame(paso); else { aplica(meta, true); texto(); }
      })(t0);
    }
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button[data-a]'); if (b) { anima(+b.getAttribute('data-a')); return; }
      var op = ev.target.closest('.fil-lk__q .fil-clas__op'); if (!op) return;
      var q = op.closest('.fil-lk__q'), i = +q.getAttribute('data-q'), p = PREG[i], ok = op.getAttribute('data-r') === p.ok;
      [].forEach.call(q.querySelectorAll('.fil-clas__op'), function (x) { x.classList.toggle('mal', x === op && !ok); x.classList.toggle('bien', x === op && ok); x.setAttribute('aria-pressed', x === op ? 'true' : 'false'); });
      q.querySelector('.fil-lk__fb').innerHTML = ok ? p.si : p.no;
      bien[i] = ok;
      var todo = !!(bien[0] && bien[1]);
      if (todo !== EST2.revela) {
        EST2.revela = todo; res.hidden = !todo;
        res.innerHTML = todo ? '<b>Conclusión de Locke</b> (<i>Ensayo</i> II.27.15): mismo <b>hombre</b> que el zapatero, misma <b>persona</b> que el príncipe. Por eso, aunque en el habla común «la misma persona» y «el mismo hombre» signifiquen lo mismo, para pensar la identidad hay que distinguir las dos ideas.' : '';
        aplica(EST2.f, false);
      }
    });
    texto();
  }

  FIL.pagina({
    area: 'FIL', color: '#9A4A00',
    hero: { pregunta: '¿Existe una naturaleza humana, o lo que compartimos es una condición?', deco: ['ζῷον πολιτικόν', 'res cogitans', 'vita activa', 'ἄνθρωπος', 'λόγος', 'persona', 'φύσις', '◎'] },
    secciones: [
      {
        id: 'naturaleza', nav: '1. ¿Naturaleza humana?', apr: 2, titulo: '¿Existe una naturaleza humana?', color: '#9A4A00',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: tu definición provisional', h: ['El programa propone empezar con estas preguntas. Respóndelas por escrito, con tus palabras, y guarda tus respuestas: al final del tema las vas a revisar.', '<b>1.</b> ¿Qué entiendes por ser humano? <b>2.</b> ¿Existe una naturaleza humana? <b>3.</b> ¿Qué distingue al ser humano de otros seres? <b>4.</b> ¿Cuáles son los elementos constitutivos del ser humano?', 'Con base en tus respuestas, escribe en una o dos líneas tu <b>definición provisional</b> de ser humano.'] },
          { t: 'p', h: ['Cuando se habla de <b>naturaleza humana</b> se supone que hay algo común y estable —una esencia— que todos los seres humanos comparten por el solo hecho de serlo y que define lo que son. Cuando se habla de <b>condición humana</b>, la atención se pone en las situaciones y los límites que nos toca vivir: nacer, vivir con otros, trabajar, morir.', '¿Hay una naturaleza humana, o solo una condición compartida? En este tema verás varias respuestas y los elementos que los filósofos han señalado como <b>constitutivos</b> del ser humano, sus <b>relaciones</b> y sus <b>identidades</b>.'] },
          { t: 'h', h: 'Descartes: «una cosa que piensa»' },
          { t: 'p', h: 'En sus <i>Meditaciones metafísicas</i> (1641), René Descartes (1596-1650) decide dudar de todo lo que pueda ponerse en duda. Descubre que hay algo de lo que no puede dudar: mientras piensa, existe; la frase «yo soy, yo existo» es necesariamente verdadera cada vez que la piensa. Entonces se pregunta qué es ese «yo»:' },
          { t: 'cita', txt: 'Soy, pues, en sentido estricto, solo una cosa que piensa, es decir, una mente, un alma, un entendimiento o una razón. […] Pero entonces, ¿qué soy? Una cosa que piensa. ¿Qué es esto? Una cosa que duda, entiende, afirma, niega, quiere, no quiere, y que también imagina y siente.', autor: 'René Descartes', obra: 'Meditaciones metafísicas', ref: 'Meditación II', nota: 'Traducción propia del latín: «sum igitur praecise tantum res cogitans, id est, mens, sive animus, sive intellectus, sive ratio […] Sed quid igitur sum? res cogitans; quid est hoc? nempe dubitans, intelligens, affirmans, negans, volens, nolens, imaginans quoque, et sentiens» (Project Gutenberg). En español: Gredos.' },
          { t: 'h', h: 'Sartre: la existencia precede a la esencia' },
          { t: 'p', h: 'El 29 de octubre de 1945, en París, Jean-Paul Sartre (1905-1980) dio la conferencia <i>El existencialismo es un humanismo</i>, publicada en 1946. Para explicarse, compara al ser humano con un objeto fabricado:' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '✂', tit: 'Un cortapapeles', tag: 'objeto fabricado', color: '#475569', h: 'El artesano tiene antes el concepto: sabe para qué sirve y cómo se hace. Por eso su <b>esencia precede a su existencia</b>.' },
            { ico: '◎', tit: 'Un ser humano', tag: 'según Sartre', color: '#9A4A00', h: 'Primero existe, se encuentra, surge en el mundo, y después se define. Su <b>existencia precede a su esencia</b>.' }
          ] },
          { t: 'cita', txt: 'Si Dios no existe, hay al menos un ser en el que la existencia precede a la esencia, un ser que existe antes de poder ser definido por ningún concepto: ese ser es el hombre o, como dice Heidegger, la realidad humana. ¿Qué significa aquí que la existencia precede a la esencia? Significa que el hombre primero existe, se encuentra, surge en el mundo, y después se define. […] Así pues, no hay naturaleza humana, porque no hay Dios para concebirla. […] El hombre no es otra cosa que lo que él se hace.', autor: 'Jean-Paul Sartre', obra: 'El existencialismo es un humanismo', ref: '1945 (publicada en 1946)', nota: 'Versión en español a partir de la traducción inglesa de Philip Mairet (marxists.org). En español: Edhasa.' },
          { t: 'p', h: 'En la misma conferencia, Sartre hace la distinción que da nombre a este tema:' },
          { t: 'cita', txt: 'Aunque es imposible encontrar en cada hombre una esencia universal que sería la naturaleza humana, existe sin embargo una universalidad humana de condición. No es casual que los pensadores de hoy hablen más de la condición del hombre que de su naturaleza. Por condición entienden, con mayor o menor claridad, el conjunto de los límites que definen a priori la situación fundamental del hombre en el universo. Sus situaciones históricas varían: puede nacer esclavo en una sociedad pagana, o señor feudal, o proletario. Lo que no varía es la necesidad de estar en el mundo, de trabajar en él y de morir en él.', autor: 'Jean-Paul Sartre', obra: 'El existencialismo es un humanismo', ref: '1945', nota: 'Versión en español a partir de la traducción de Philip Mairet.' },
          { t: 'nota', k: 'tip', h: '<b>«Condenado a ser libre».</b> Sartre explica en la conferencia que el ser humano está condenado porque no se creó a sí mismo y, sin embargo, es libre: desde que es arrojado al mundo es responsable de todo lo que hace. Y al elegirse, dice, elige por todos: «al formarme a mí mismo, formo al hombre».' },
          { t: 'h', h: 'Un debate en televisión: Chomsky y Foucault (1971)' },
          { t: 'p', h: 'El programa sugiere ver fragmentos de un debate famoso. El 22 de octubre de 1971, en la Universidad Tecnológica de Eindhoven (Países Bajos), el lingüista estadounidense Noam Chomsky y el filósofo e historiador francés Michel Foucault (1926-1984) discutieron, invitados por el filósofo Fons Elders, si existe una naturaleza humana innata, independiente de nuestras experiencias y de las influencias externas. La televisión neerlandesa lo transmitió el 28 de noviembre.' },
          { t: 'dialogo', tit: 'Fragmentos del debate (no consecutivos)', lineas: [
            ['Fons Elders (moderador)', '«Todos los saberes sobre el hombre, desde la historia hasta la lingüística y la psicología, se enfrentan a la pregunta de si, en última instancia, somos el producto de toda clase de factores externos, o si, a pesar de nuestras diferencias, tenemos algo que podríamos llamar una naturaleza humana común, por la que podemos reconocernos unos a otros como seres humanos.»'],
            ['Noam Chomsky', '«Nuestro concepto de naturaleza humana es, sin duda, limitado, parcial, socialmente condicionado […]; pero, al mismo tiempo, es de importancia crítica que tengamos alguna dirección, que sepamos qué metas imposibles intentamos alcanzar, si queremos alcanzar algunas de las metas posibles.»'],
            ['Michel Foucault', '«Me parece que la verdadera tarea política en una sociedad como la nuestra es criticar el funcionamiento de las instituciones que parecen neutrales e independientes; criticarlas y atacarlas de tal manera que quede desenmascarada la violencia política que siempre se ha ejercido oscuramente a través de ellas, para que se pueda luchar contra ellas.»']
          ], ref: 'Traducción propia de la transcripción inglesa citada en Wikipedia, «Chomsky–Foucault debate». El debate completo se publicó como <i>The Chomsky-Foucault Debate: On Human Nature</i> (The New Press, 2006).' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: 'C', tit: 'Chomsky: sí hay naturaleza humana', tag: 'estructuras innatas', color: '#1565C0', h: 'La identificó con estructuras innatas de la mente humana, de acuerdo con su teoría de la gramática universal. Aunque nuestro concepto de ella sea limitado, sostiene, lo necesitamos para orientar la búsqueda de una sociedad mejor.' },
            { ico: 'F', tit: 'Foucault: sospecha del concepto', tag: 'estructuras sociales', color: '#BE185D', h: 'Explicó los mismos fenómenos por las estructuras sociales. Nuestras ideas de naturaleza humana, dijo, las tomamos de nuestra propia sociedad y cultura; adoptar una de ellas puede reconstruir viejas relaciones de poder.' }
          ] },
          { t: 'intenta', tit: 'Actividad: debate en el salón', h: ['Formen dos equipos y debatan las preguntas que propone el programa: <b>¿Existe la naturaleza humana?</b> y <b>¿Qué elementos constituyen la naturaleza humana?</b> Cada equipo debe usar al menos a un autor de esta sección (Descartes, Sartre, Chomsky o Foucault).', 'Al terminar, vuelve a tu definición provisional: ¿la mantienes, la corriges o la cambias por completo? Explica por qué en tres líneas.'] }
        ]
      },
      {
        id: 'constitutivos', nav: '2. Elementos constitutivos', apr: 2, titulo: 'Elementos constitutivos: la condición humana según Arendt', color: '#0F766E',
        bloques: [
          { t: 'p', h: ['Hannah Arendt (1906-1975) nació en Hannover, en una familia judía alemana. Tuvo que salir de Alemania en 1933, cuando Hitler llegó al poder, y en 1941 emigró a Estados Unidos, donde enseñó en varias universidades. En <i>La condición humana</i> (1958) analiza la <b>vita activa</b>, la vida humana en cuanto activa, a partir de tres actividades fundamentales.', 'Cada actividad corresponde a una condición de la existencia humana: la <b>labor</b>, a la vida; el <b>trabajo</b>, a la mundanidad (el hecho de habitar un mundo de cosas hechas por nosotros); la <b>acción</b>, a la pluralidad. Explora la figura; con <b>2D | 3D</b> la ves como maqueta.'] },
          { t: 'fig', cfg: { id: 'vitaactiva', titulo: 'La vida activa según Arendt: labor, trabajo y acción', desc: 'Tres actividades y sus condiciones: la labor (la vida), el trabajo (la mundanidad) y la acción (la pluralidad); la natalidad es la raíz de la acción.', items: VITA, svg: svgVita, escena: escenaVita, alSeleccionar: selVita,
            vista: { yaw: 0.45, pitch: 0.5, dist: 10.6, distMovil: 8.8, autoGiro: 0.1, objetivo: [0, 0.55, -0.15], aspecto: 0.62, aspectoMovil: 1 }, pie: 'Fuentes: H. Arendt, <i>La condición humana</i> (1958), según SEP, «Hannah Arendt», §4.2-4.3, y el resumen de Wikipedia, «The Human Condition». En 3D, las esferas no dejan de recorrer la rueda de la labor: es el ciclo de producir y consumir.' } },
          { t: 'tabla', cab: ['Actividad', 'Condición', 'Qué deja', 'Cómo se juzga'], filas: [
            ['Labor', 'La vida', 'Lo que se consume pronto; hay que volver a producirlo', 'Por su capacidad de sostener la vida (consumo y reproducción)'],
            ['Trabajo', 'La mundanidad', 'Objetos durables: herramientas, casas, obras de arte', 'Por su capacidad de construir y mantener un mundo apto para el uso humano'],
            ['Acción (y discurso)', 'La pluralidad', 'Relaciones e historias; nuevos comienzos', 'Por su capacidad de revelar quién es cada uno, afirmar la realidad del mundo y realizar la libertad']
          ], pie: 'Según SEP, «Hannah Arendt», §4.2.' },
          { t: 'cita', txt: 'La pluralidad es el hecho de que los hombres, no el Hombre, viven en la Tierra y habitan el mundo. […] Es la condición de la acción humana porque todos somos lo mismo, es decir, humanos, de tal modo que nadie es nunca igual a ningún otro que haya vivido, viva o vaya a vivir.', autor: 'Hannah Arendt', obra: 'La condición humana', ref: 'pp. 7-8', nota: 'Versión en español a partir del texto inglés citado en SEP, «Hannah Arendt», §4.3. En español: Paidós, 2006. La pluralidad significa a la vez igualdad (somos de la misma especie y podemos entendernos) y distinción (nadie es intercambiable).' },
          { t: 'cita', txt: 'Es propio de la naturaleza del comienzo que se inicie algo nuevo que no puede esperarse a partir de lo que haya sucedido antes. […] El hecho de que el hombre sea capaz de acción significa que puede esperarse de él lo inesperado, que es capaz de realizar lo que es infinitamente improbable. Y esto, a su vez, es posible solo porque cada hombre es único, de modo que con cada nacimiento algo singularmente nuevo entra en el mundo.', autor: 'Hannah Arendt', obra: 'La condición humana', ref: 'pp. 177-178', nota: 'Versión en español a partir del texto inglés citado en SEP, «Hannah Arendt», §4.3. Es la idea de <b>natalidad</b>: la libertad como capacidad de comenzar.' },
          { t: 'clasifica', tit: 'Laboratorio: ¿labor, trabajo o acción?', h: 'Aplica la distinción de Arendt. Elige una opción en cada tarjeta y lee la explicación.', cats: CATS_VA, items: [
            { txt: 'Preparar la comida de hoy', cat: 'labor', por: 'Responde a una necesidad del cuerpo y se consume enseguida: mañana habrá que volver a cocinar. Es el ciclo de la labor.' },
            { txt: 'Construir una mesa de madera', cat: 'trabajo', por: 'Fabrica un objeto durable que seguirá ahí cuando termine el proceso: pasa a formar parte del mundo.' },
            { txt: 'Proponer en una asamblea del plantel una solución a un problema común y discutirla con otros', cat: 'accion', por: 'Es hablar y actuar ante otros y con otros: ahí cada quien muestra quién es. Su condición es la pluralidad.' },
            { txt: 'Lavar los trastes (y volver a lavarlos después de la cena)', cat: 'labor', por: 'Es repetitivo e interminable: atiende necesidades de la vida diaria y no deja un producto durable.' },
            { txt: 'Esculpir una estatua o pintar un mural', cat: 'trabajo', por: 'Para Arendt, las obras de arte son quizá el mejor ejemplo de trabajo: son los objetos más durables del mundo.' },
            { txt: 'Organizarse con los vecinos para fundar un comité que defienda un derecho', cat: 'accion', por: 'Es actuar en concierto con otros e iniciar algo nuevo: Arendt ve en esa capacidad de comenzar la libertad propia de la acción.' },
            { txt: 'Levantar una casa', cat: 'trabajo', por: 'Produce algo que dura y da estabilidad al mundo humano.' },
            { txt: 'Barrer la casa todos los días', cat: 'labor', por: 'Es una tarea que nunca termina: el polvo vuelve y hay que empezar de nuevo. Así describe Arendt la labor: cíclica y necesaria.' },
            { txt: 'Hacer una promesa a tus compañeros frente al grupo y cumplirla', cat: 'accion', por: 'Prometer es una forma de actuar entre personas. Arendt piensa que la capacidad de hacer y cumplir promesas ayuda a enfrentar lo impredecible de la acción.' }
          ] },
          { t: 'h', h: 'Otros elementos constitutivos: los símbolos y la cultura' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '✶', tit: 'Ernst Cassirer: animales simbólicos', tag: '1874-1945', color: '#0F766E', h: 'En su <i>Filosofía de las formas simbólicas</i> (tres volúmenes: el lenguaje, 1923; el pensamiento mítico, 1925; la fenomenología del conocimiento, 1929), Cassirer concibe a los seres humanos como «animales simbólicos» que interponen sistemas de signos entre ellos y el mundo. Del pensamiento mítico surgen la religión y el arte; del lenguaje, la ciencia (SEP, «Ernst Cassirer»).' },
            { ico: '⇄', tit: 'Bolívar Echeverría: producir y significar', tag: '1941-2010', color: '#9A4A00', h: 'Filósofo nacido en Riobamba (Ecuador), naturalizado mexicano y profesor emérito de la Facultad de Filosofía y Letras de la UNAM. En <i>Definición de la cultura</i> (curso de 1981-1982, publicado en 2001) sostiene que la reproducción de la vida social tiene una «consistencia doble»: «la primera puramente operativa o “material” y la segunda, coextensiva a ella, semiótica o “espiritual”» (p. 51). Producir es, al mismo tiempo, significar.' }
          ] },
          { t: 'p', h: 'Para Echeverría, la existencia social implica «un proceso constante de metabolismo o intercambio de materias entre la forma de lo humano y la forma de lo puramente natural» (p. 52). La cultura no flota sobre la vida material: nace en ella. (Citas tomadas de la reseña de Stefan Gandler, «Producir y significar», 2003.)' },
          { t: 'intenta', tit: 'Actividad: Inténtalo tú mismo', h: ['Anota todo lo que hiciste ayer y clasifícalo en labor, trabajo y acción. ¿A cuál dedicaste más tiempo? ¿Qué te dice eso sobre la sociedad en que vives?', 'El programa sugiere ver la película <i>Hannah Arendt</i>, de Margarethe von Trotta. Si la ven en grupo, identifiquen una escena en la que Arendt <b>actúe</b> en el sentido que ella misma da a la palabra: hablar y actuar ante otros.'] }
        ]
      },
      {
        id: 'relaciones', nav: '3. Relaciones', apr: 2, titulo: 'Relaciones: animal político, poder y capacidades', color: '#1565C0',
        bloques: [
          { t: 'p', h: 'Ningún ser humano vive solo. Aristóteles (384-322 a. C.) lo expresa en el libro I de la <i>Política</i>, con una de las definiciones más famosas del ser humano:' },
          { t: 'cita', txt: 'Es evidente que la ciudad es una de las cosas que existen por naturaleza, y que el ser humano es por naturaleza un animal político. […] Y por qué el ser humano es un animal político en mayor grado que cualquier abeja o que cualquier animal gregario, es claro: la naturaleza, como decimos, no hace nada en vano, y el ser humano es el único animal que tiene palabra. La voz es signo del dolor y del placer, y por eso la tienen también los demás animales; pero la palabra existe para manifestar lo conveniente y lo dañino, y por lo tanto también lo justo y lo injusto.', autor: 'Aristóteles', obra: 'Política', ref: 'I 2, 1253a', nota: 'Versión en español a partir del texto griego y de la traducción inglesa de H. Rackham (Perseus Digital Library). En griego: «ὁ ἄνθρωπος φύσει πολιτικὸν ζῷον» (el ser humano es por naturaleza un animal político) y «λόγον δὲ μόνον ἄνθρωπος ἔχει τῶν ζῴων» (solo el ser humano, entre los animales, tiene palabra). En español: Gredos.' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '♪', tit: 'Voz', tag: '<i>phōnḗ</i>', color: '#64748B', h: 'Indica el dolor y el placer. La tienen también otros animales, que así se comunican lo que sienten.' },
            { ico: 'Λ', tit: 'Palabra', tag: '<i>lógos</i>', color: '#1565C0', h: 'Manifiesta lo conveniente y lo dañino, lo justo y lo injusto. Compartir estas cosas es lo que forma la casa y la ciudad.' }
          ] },
          { t: 'p', h: 'Aristóteles añade que la ciudad es anterior por naturaleza al individuo, como el todo es anterior a la parte, y que quien no puede vivir en comunidad, o no lo necesita porque se basta a sí mismo, no es parte de la ciudad: es «una bestia o un dios» (<i>Política</i> I 2, 1253a29). La ciudad surge para que podamos vivir, pero existe para que vivamos bien (I 2, 1252b29-30, según SEP, «Aristotle’s Political Theory»).' },
          { t: 'h', h: 'Arendt: el poder nace entre las personas' },
          { t: 'p', h: 'Para Arendt, el poder no es algo que alguien posea: es la potencia que surge entre las personas cuando actúan «en concierto», es decir, juntas. Por eso depende de que palabras y hechos vayan unidos:' },
          { t: 'cita', txt: 'El poder solo se realiza donde palabra y acto no se han separado, donde las palabras no son vacías ni los hechos brutales, donde las palabras no se usan para velar intenciones sino para descubrir realidades, y los hechos no se usan para violar y destruir sino para establecer relaciones y crear nuevas realidades.', autor: 'Hannah Arendt', obra: 'La condición humana', ref: 'p. 200', nota: 'Versión en español a partir del texto inglés citado en SEP, «Hannah Arendt», §4.2.' },
          { t: 'h', h: 'Nussbaum: lo que una vida humana digna requiere' },
          { t: 'p', h: ['La filósofa estadounidense Martha C. Nussbaum (n. 1947) desarrolló, junto con Amartya Sen, el <b>enfoque de las capacidades</b>. Su pregunta central es: «¿Qué es capaz de hacer y de ser cada persona?» (<i>Crear capacidades</i>, 2011; en español, Paidós, 2012).', 'Para Nussbaum, la dignidad humana exige que un orden político asegure a <b>todas</b> las personas <b>al menos un nivel mínimo (umbral)</b> de diez capacidades centrales; solo así puede considerarse decente. Las capacidades pertenecen a cada persona, no a los grupos: aun dentro de una misma familia, las necesidades pueden ser muy distintas. Abre cada una:'] },
          { t: 'acordeon', items: [
            { tit: '1. Vida', h: 'Poder vivir hasta el final una vida humana de duración normal; no morir prematuramente, ni antes de que la propia vida se reduzca tanto que no valga la pena vivirla.' },
            { tit: '2. Salud corporal', h: 'Poder tener buena salud, incluida la salud reproductiva; estar adecuadamente alimentado; tener una vivienda adecuada.' },
            { tit: '3. Integridad corporal', h: 'Poder moverse libremente de un lugar a otro; estar a salvo de agresiones violentas, incluidas la agresión sexual y la violencia doméstica; tener oportunidades […] de elegir en materia de reproducción.' },
            { tit: '4. Sentidos, imaginación y pensamiento', h: 'Poder usar los sentidos, imaginar, pensar y razonar, y hacerlo de un modo «verdaderamente humano», cultivado por una educación adecuada (que incluye, sin limitarse a ello, la alfabetización y una formación básica en matemáticas y ciencias). Poder usar la mente con garantías de libertad de expresión, política y artística, y de libertad religiosa. Poder tener experiencias placenteras y evitar el dolor innecesario.' },
            { tit: '5. Emociones', h: 'Poder tener vínculos con cosas y personas fuera de nosotros; amar a quienes nos aman y nos cuidan, y sentir su ausencia; en general, amar, sentir pena, añoranza, gratitud e ira justificada. Que el desarrollo emocional no quede arruinado por el miedo y la ansiedad.' },
            { tit: '6. Razón práctica', h: 'Poder formarse una concepción del bien y reflexionar críticamente sobre la planificación de la propia vida (lo que implica proteger la libertad de conciencia y de culto).' },
            { tit: '7. Afiliación', h: ['Poder vivir con otros y para otros, reconocer a los demás seres humanos y mostrar interés por ellos, participar en diversas formas de interacción social; poder imaginar la situación de otro.', 'Tener las bases sociales del respeto a uno mismo y de la no humillación; ser tratado como un ser digno, de igual valor que los demás, lo que exige no discriminar por raza, sexo, orientación sexual, etnia, casta, religión u origen nacional.'] },
            { tit: '8. Otras especies', h: 'Poder vivir con interés por los animales, las plantas y el mundo de la naturaleza, y en relación con ellos.' },
            { tit: '9. Juego', h: 'Poder reír, jugar y disfrutar de actividades recreativas.' },
            { tit: '10. Control sobre el propio entorno', h: ['<b>Político:</b> poder participar efectivamente en las decisiones políticas que gobiernan la propia vida; tener derecho a la participación política y protección de la libertad de expresión y de asociación.', '<b>Material:</b> poder tener propiedades (tierras y bienes muebles) en igualdad de condiciones; tener derecho a buscar empleo en igualdad de condiciones; no sufrir registros ni detenciones injustificados. En el trabajo, poder trabajar como un ser humano, ejerciendo la razón práctica y entablando relaciones significativas de reconocimiento mutuo con otros trabajadores.'] }
          ] },
          { t: 'nota', k: 'dato', h: 'Nussbaum no presenta su lista como definitiva ni inmutable. Amartya Sen, en cambio, prefiere no fijar una lista: piensa que cada sociedad debe decidir, mediante la deliberación pública, qué capacidades pesan más (Wikipedia, «Capability approach»). Fíjate en cuántas capacidades son <b>relaciones</b>: con otros (afiliación, emociones), con la naturaleza (otras especies) y con la comunidad política (control sobre el entorno).' },
          { t: 'intenta', tit: 'Actividad: Inténtalo tú mismo', h: ['Elige una noticia reciente de tu comunidad o de tu país. ¿Qué capacidades de Nussbaum están en juego? ¿Alguna queda por debajo del umbral para algunas personas?', 'Aristóteles dice que quien no necesita de la comunidad es «una bestia o un dios». Escribe un ejemplo de algo que no podrías hacer, aprender o ser sin los demás.'] }
        ]
      },
      {
        id: 'identidades', nav: '4. Identidades', apr: 2, titulo: 'Identidades: persona, «quién» y género', color: '#6D28D9',
        bloques: [
          { t: 'p', h: ['¿Qué hace que tú seas la misma persona que eras a los cinco años, aunque tu cuerpo haya cambiado casi por completo? El filósofo inglés John Locke (1632-1704) planteó la pregunta en su <i>Ensayo sobre el entendimiento humano</i> (1689). En la segunda edición (1694) añadió un capítulo dedicado a la identidad (libro II, capítulo 27). Primero define qué es una persona:'] },
          { t: 'cita', txt: 'Un ser pensante e inteligente, que tiene razón y reflexión, y que puede considerarse a sí mismo como el mismo, la misma cosa pensante, en diferentes tiempos y lugares; lo cual hace solo por medio de la conciencia, que es inseparable del pensar.', autor: 'John Locke', obra: 'Ensayo sobre el entendimiento humano', ref: 'II.27.9', nota: 'Versión en español a partir del texto inglés (Project Gutenberg; numeración estándar de párrafos según SEP, «Locke on Personal Identity»). En español: FCE.' },
          { t: 'p', h: 'Para Locke, la identidad personal consiste en la conciencia: hasta donde la conciencia puede extenderse hacia atrás, hasta alguna acción o pensamiento pasado, hasta ahí llega la identidad de esa persona. Para probarlo, imagina un experimento mental. Haz tú el experimento en la figura y en el laboratorio.' },
          { t: 'fig', cfg: { id: 'principe', titulo: 'El príncipe y el zapatero (Locke, Ensayo II.27.15)', desc: 'Dos personas: un príncipe y un zapatero, cada una con su cuerpo y, sobre la cabeza, su alma con su conciencia. En el experimento, el alma del príncipe, con su conciencia, pasa al cuerpo del zapatero.', items: LOCKE, svg: svgPrincipe, escena: escenaPrincipe, alSeleccionar: selPrincipe,
            vista: { yaw: 0.28, pitch: 0.22, dist: 8.4, distMovil: 7.6, autoGiro: 0, objetivo: [0, 1.15, 0], aspecto: 0.56, aspectoMovil: 1.05 }, pie: 'Fuente: J. Locke, <i>Ensayo sobre el entendimiento humano</i>, II.27.15 (segunda edición, 1694). El alma y la conciencia se dibujan sobre la cabeza solo para poder verlas.' } },
          { t: 'lab', tit: 'Laboratorio: haz el cambio de Locke', h: 'Locke pregunta: si el alma de un príncipe, llevando consigo la conciencia de su vida pasada, entrara en el cuerpo de un zapatero, ¿quién sería quién? Haz el cambio y responde. La figura cambia en 2D y en 3D.', init: labPrincipe },
          { t: 'p', h: 'Locke añade que «persona» es un <b>término forense</b> (jurídico): sirve para atribuir acciones y su mérito, y por eso solo se aplica a agentes inteligentes, capaces de seguir una ley y de ser felices o desdichados (<i>Ensayo</i> II.27.26). La identidad personal importa porque de ella depende la <b>responsabilidad</b>: a quién culpar o premiar por lo que hizo.' },
          { t: 'h', h: 'Arendt: no solo «qué» somos, sino «quién»' },
          { t: 'cita', par: true, txt: 'Al actuar y hablar, las personas revelan quiénes son: muestran su identidad única. No se trata de «qué» son —talentos, capacidades, defectos, rasgos que muchos comparten—, sino de «quién» es cada una. Ni la labor ni el trabajo permiten esa revelación; la acción y el discurso responden a la pregunta que se le hace a cada recién llegado: «¿quién eres?».', autor: 'Maurizio Passerin d’Entrèves', obra: '«Hannah Arendt», Stanford Encyclopedia of Philosophy', ref: '§4.2, sobre <i>La condición humana</i>', nota: 'Paráfrasis de la explicación de la SEP.' },
          { t: 'h', h: 'Beauvoir: «no se nace mujer»' },
          { t: 'p', h: 'El programa pide pensar estos temas con perspectiva de género. Simone de Beauvoir (1908-1986), filósofa francesa, escribió en <i>El segundo sexo</i> (1949) la que quizá sea su frase más famosa:' },
          { t: 'cita', txt: 'No se nace mujer: se llega a serlo.', autor: 'Simone de Beauvoir', obra: 'El segundo sexo', ref: '1949', nota: 'Traducción del original francés, «On ne naît pas femme: on le devient», citado en SEP, «Simone de Beauvoir». Las traducciones inglesas de 1953 y de 2010 la vierten de manera distinta.' },
          { t: 'p', h: ['Beauvoir critica la idea esencialista de que «mujer» es un simple hecho biológico. Describe cómo algunos seres humanos llegan a ser mujeres al vivir un <b>destino social impuesto</b>, que tiene su raíz en condiciones históricas, económicas y políticas y en convenciones sociales y morales. Para ella, «la mujer» es una invención y, a la vez, una realidad vivida en el propio cuerpo.', 'Muchas personas ven en su frase el anuncio de la distinción entre <b>sexo</b> (lo biológico) y <b>género</b> (lo que se construye socialmente); si Beauvoir quiso o no inaugurar esa distinción todavía se discute en el feminismo (SEP, «Simone de Beauvoir»).'] },
          { t: 'flip', intro: '<b>¿Quién lo dijo?</b> Piensa la respuesta y gira la tarjeta.', items: [
            { f: '«La existencia precede a la esencia.»', r: '<b>Sartre</b>, <i>El existencialismo es un humanismo</i> (1945).', color: '#9A4A00' },
            { f: '«No se nace mujer: se llega a serlo.»', r: '<b>Beauvoir</b>, <i>El segundo sexo</i> (1949).', color: '#BE185D' },
            { f: '«Una cosa que duda, entiende, afirma, niega, quiere, no quiere, imagina y siente.»', r: '<b>Descartes</b>, <i>Meditaciones</i>, Meditación II (1641).', color: '#1565C0' },
            { f: '«Los hombres, no el Hombre, viven en la Tierra y habitan el mundo.»', r: '<b>Arendt</b>, <i>La condición humana</i> (1958), pp. 7-8.', color: '#0F766E' }
          ] },
          { t: 'linea', items: [
            { a: '384-322 a. C.', tit: 'Aristóteles', color: '#1565C0', h: 'El ser humano, animal político que tiene palabra (<i>Política</i> I 2).' },
            { a: '1641', tit: 'Descartes', color: '#0F766E', h: '<i>Meditaciones metafísicas</i>: «soy una cosa que piensa».' },
            { a: '1689 / 1694', tit: 'Locke', color: '#B45309', h: '<i>Ensayo sobre el entendimiento humano</i>; en la 2.ª edición, el capítulo sobre la identidad personal.' },
            { a: '1945', tit: 'Sartre', color: '#9A4A00', h: '<i>El existencialismo es un humanismo</i>: la existencia precede a la esencia.' },
            { a: '1949', tit: 'Beauvoir', color: '#BE185D', h: '<i>El segundo sexo</i>: «no se nace mujer: se llega a serlo».' },
            { a: '1958', tit: 'Arendt', color: '#6D28D9', h: '<i>La condición humana</i>: labor, trabajo y acción.' },
            { a: '1971', tit: 'Chomsky y Foucault', color: '#475569', h: 'Debate en Eindhoven sobre la naturaleza humana.' },
            { a: '2011', tit: 'Nussbaum', color: '#15803D', h: '<i>Crear capacidades</i>: diez capacidades centrales para una vida digna.' }
          ] },
          { t: 'intenta', tit: 'Actividad: Inténtalo tú mismo', h: ['Escribe dos «qué» de ti (un talento, un rasgo) y un «quién»: una acción o una historia tuya que muestre quién eres, en el sentido de Arendt.', 'Siguiendo a Locke: si perdieras todos tus recuerdos, ¿seguirías siendo la misma persona? ¿Y el mismo ser humano? Responde con argumentos.', 'Para cerrar el tema, el programa propone un <b>podcast</b> en equipo que contraste diversas concepciones de la condición humana, usando su definición provisional, un fragmento filosófico y lo discutido en clase.'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Sartre', q: 'En la conferencia de Sartre, ¿qué muestra el ejemplo del cortapapeles?', ops: ['Que los objetos y las personas se hacen de la misma manera', 'Que en el cortapapeles la esencia precede a la existencia, mientras que en el ser humano la existencia precede a la esencia', 'Que la técnica determina lo que somos', 'Que el ser humano tiene una naturaleza fija concebida por Dios'], ok: 1,
          porOps: ['Es lo contrario: Sartre contrapone el objeto fabricado y el ser humano.', 'Correcto: el artesano tiene antes el concepto del cortapapeles; el ser humano, en cambio, primero existe y después se define.', 'Sartre usa la técnica solo para explicar cómo se fabrica un objeto.', 'Para Sartre, si Dios no existe, no hay una naturaleza humana previa.'],
          pasos: [['Identifica los dos casos:', 'el cortapapeles (objeto fabricado) y el ser humano.'], ['En el cortapapeles:', 'el concepto (su esencia) existe antes que el objeto.'], ['En el ser humano:', 'primero existe y después se define: «la existencia precede a la esencia».']] },
        { t: 'opcion', tema: 'Arendt', q: 'Según Arendt, ¿qué actividad corresponde a la condición humana de la <b>pluralidad</b>?', ops: ['La labor', 'El trabajo', 'La acción', 'La contemplación'], ok: 2,
          porOps: ['La labor corresponde a la vida.', 'El trabajo corresponde a la mundanidad.', 'Correcto: la acción, con el discurso, necesita la presencia de otros.', 'La contemplación pertenece a la <i>vita contemplativa</i>, no a la <i>vita activa</i>.'],
          pasos: [['Recuerda las parejas:', 'labor → vida; trabajo → mundanidad; acción → pluralidad.'], ['Concluye:', 'la pluralidad es la condición de la acción.']] },
        { t: 'relaciona', tema: 'Autores', q: 'Relaciona cada idea con su autor.', pares: [['«El ser humano es por naturaleza un animal político»', 'Aristóteles'], ['«Una cosa que duda, entiende, afirma, niega, quiere…»', 'Descartes'], ['«Hasta donde llega la conciencia, llega la identidad de la persona»', 'Locke'], ['«La existencia precede a la esencia»', 'Sartre'], ['«No se nace mujer: se llega a serlo»', 'Beauvoir']],
          pasos: [['Aristóteles:', '<i>Política</i> I 2, 1253a.'], ['Descartes:', 'Meditación II.'], ['Locke:', '<i>Ensayo</i> II.27.9.'], ['Sartre:', '<i>El existencialismo es un humanismo</i>.'], ['Beauvoir:', '<i>El segundo sexo</i>.']] },
        { t: 'vf', tema: 'Conceptos', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'En el debate de 1971, Chomsky identificó la naturaleza humana con estructuras innatas de la mente.', v: true, por: 'Así lo hizo, de acuerdo con su teoría de la gramática universal.' },
          { txt: 'Para Arendt, la labor produce objetos durables, como casas y obras de arte.', v: false, por: 'Eso es el trabajo. La labor produce lo que se consume y hay que volver a producir.' },
          { txt: 'Según Locke, si el alma del príncipe con su conciencia entrara en el cuerpo del zapatero, sería la misma persona que el príncipe.', v: true, por: 'La persona va con la conciencia (<i>Ensayo</i> II.27.15).' },
          { txt: 'Aristóteles sostiene que la voz basta para manifestar lo justo y lo injusto.', v: false, por: 'La voz solo indica dolor y placer; lo justo y lo injusto se manifiestan con la palabra (<i>lógos</i>).' },
          { txt: 'Sartre afirma que, aunque no hay una naturaleza humana, sí hay una universalidad humana de condición.', v: true, por: 'Es su distinción entre naturaleza y condición: estar en el mundo, trabajar en él y morir en él.' }
        ], pasos: [['Compara cada enunciado con su fuente:', 'el debate de 1971, Arendt, Locke, Aristóteles y Sartre.'], ['Cuidado con las confusiones:', 'labor y trabajo; voz y palabra.']] },
        { t: 'ordena', tema: 'Cronología', q: 'Ordena del más antiguo (1) al más reciente (6).', mostrar: ['Sartre dicta «El existencialismo es un humanismo»', 'Aristóteles escribe la <i>Política</i>', 'Arendt publica <i>La condición humana</i>', 'Locke añade a su <i>Ensayo</i> el capítulo sobre la identidad', 'Beauvoir publica <i>El segundo sexo</i>', 'Descartes publica las <i>Meditaciones metafísicas</i>'], orden: [4, 1, 6, 3, 5, 2],
          pasos: [['Fechas:', 'Aristóteles (siglo IV a. C.) → Descartes (1641) → Locke (1694) → Sartre (1945) → Beauvoir (1949) → Arendt (1958).']] },
        { t: 'completa', tema: 'Conceptos', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Sartre: «la existencia precede a la ______».', r: ['esencia'] },
          { l: 'Para Arendt, la acción corresponde a la condición humana de la ______.', r: ['pluralidad'] },
          { l: 'Para Locke, la identidad personal consiste en la ______, que acompaña siempre al pensamiento.', r: ['conciencia', 'consciencia'] }
        ], pasos: [['Sartre:', 'existencia y esencia.'], ['Arendt:', 'acción → pluralidad.'], ['Locke:', 'la persona llega hasta donde llega la conciencia.']] },
        { t: 'clasifica', tema: '¿Labor, trabajo o acción?', q: 'Clasifica cada actividad según Arendt.', cats: CATS_VA, items: [
          { txt: 'Limpiar el salón después de clase (y mañana otra vez)', cat: 'labor' },
          { txt: 'Fabricar una guitarra', cat: 'trabajo' },
          { txt: 'Debatir en una asamblea y llegar a un acuerdo con otros', cat: 'accion' },
          { txt: 'Cocinar la cena', cat: 'labor' }
        ], pasos: [['Pregunta guía:', '¿se consume y hay que repetirlo? Labor. ¿Deja un objeto que dura? Trabajo. ¿Ocurre entre personas, con palabras y hechos? Acción.']] },
        { t: 'abierta', tema: 'Disertación breve', q: '¿Existe una naturaleza humana? Responde en un párrafo con una tesis, dos razones y un ejemplo. Usa al menos a dos autores del tema (Aristóteles, Descartes, Sartre, Arendt, Chomsky, Foucault, Locke, Beauvoir o Nussbaum).', criterios: ['Escribí una tesis clara.', 'Di al menos dos razones distintas.', 'Usé a dos autores del tema correctamente.', 'Incluí un ejemplo de la vida cotidiana.', 'Consideré una objeción a mi postura.'],
          por: 'Respuesta modelo: «Creo que compartimos rasgos comunes, pero no una esencia fija que decida todo lo que somos. Aristóteles señala algo que nos une: somos animales políticos que tienen palabra para discutir lo justo y lo injusto. Chomsky defendió en 1971 que hay estructuras innatas en la mente humana. Pero Sartre advierte que el ser humano “no es otra cosa que lo que él se hace”, y Beauvoir muestra que muchas ideas que pasan por “naturales”, como lo que debe ser una mujer, son un destino social impuesto. Por ejemplo, todos los niños aprenden a hablar, pero la lengua que hablan y lo que piensan con ella dependen de su cultura. Alguien objetaría, con Chomsky, que sin una idea de naturaleza humana no sabríamos hacia dónde mejorar la sociedad; por eso prefiero hablar, con Arendt, de una condición humana: vivir, construir un mundo y actuar entre otros».' }
      ]
    },
    glosario: [
      ['Naturaleza humana', 'Lo que todos los seres humanos compartirían por el solo hecho de serlo: una esencia común y estable que define lo que son.', ''],
      ['Condición humana', 'Las situaciones y los límites en que vive todo ser humano (estar en el mundo, trabajar, morir); Sartre y Arendt prefieren hablar de condición antes que de naturaleza.', 'Sartre, 1945; Arendt, 1958'],
      ['Esencia y existencia', 'En Sartre: lo que algo es (su definición) y el hecho de que es. En el ser humano, la existencia precede a la esencia.', 'El existencialismo es un humanismo'],
      ['Animal político (<i>zôon politikón</i>)', 'Para Aristóteles, el ser humano vive por naturaleza en una comunidad política (<i>pólis</i>).', 'Política I 2, 1253a'],
      ['Palabra (<i>lógos</i>)', 'Para Aristóteles, lo exclusivo del ser humano: manifestar lo conveniente y lo dañino, lo justo y lo injusto. La voz solo indica dolor y placer.', 'Política I 2, 1253a'],
      ['Cosa que piensa (<i>res cogitans</i>)', 'Lo que Descartes descubre que es con certeza: algo que duda, entiende, afirma, niega, quiere, no quiere, imagina y siente.', 'Meditación II'],
      ['<i>Vita activa</i>', 'En Arendt, la vida humana en cuanto activa: labor, trabajo y acción.', 'La condición humana, 1958'],
      ['Labor, trabajo y acción', 'Labor: actividad cíclica que sostiene la vida. Trabajo: fabricación de objetos durables que forman un mundo. Acción: lo que hacemos y decimos entre otros.', 'Arendt'],
      ['Pluralidad', 'El hecho de que los hombres, no el Hombre, habitan la Tierra: somos iguales y, a la vez, nadie es igual a otro.', 'La condición humana, pp. 7-8'],
      ['Natalidad', 'Cada nacimiento como nuevo comienzo; raíz de la libertad entendida como capacidad de comenzar.', 'La condición humana, pp. 177-178'],
      ['Persona', 'Para Locke, ser pensante e inteligente que puede considerarse a sí mismo como el mismo en distintos tiempos y lugares; término «forense», ligado a la responsabilidad.', 'Ensayo II.27.9 y 26'],
      ['Animal simbólico', 'Para Cassirer, el ser humano, que interpone sistemas de signos (lenguaje, mito, arte, ciencia) entre él y el mundo.', 'SEP, «Ernst Cassirer»'],
      ['Capacidades', 'Para Nussbaum, lo que cada persona es capaz de hacer y de ser; un orden político decente asegura a todos al menos un umbral de diez capacidades centrales.', 'Crear capacidades, 2011'],
      ['Sexo y género', 'Distinción entre lo biológico y lo que se construye socialmente; muchas personas la ven anunciada en la frase de Beauvoir.', 'SEP, «Simone de Beauvoir»']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (2024). <a href="https://www.cch.unam.mx/sites/default/files/programas2024/Filosofia_I_y_II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio 2024. Área Histórico-Social. Filosofía I-II</i></a>, primera edición, julio de 2024 (temática «Naturaleza y/o condición humana: elementos constitutivos, relaciones e identidades» y su secuencia didáctica: preguntas iniciales, películas, debate Chomsky-Foucault, exposición con Arendt, Echeverría u Onfray, y podcast).',
      'Aristóteles. <i>Política</i> I 2, 1252b-1253a. Texto griego y traducción inglesa de H. Rackham en <a href="https://www.perseus.tufts.edu/hopper/" target="_blank" rel="noopener">Perseus Digital Library</a>; en español: Gredos.',
      'Descartes, R. <i>Meditationes de prima philosophia</i> (1641), Meditación II. Texto latino en <a href="https://www.gutenberg.org/ebooks/23306" target="_blank" rel="noopener">Project Gutenberg</a>; en español: <i>Meditaciones metafísicas y otros textos</i>, Gredos.',
      'Locke, J. <i>An Essay Concerning Human Understanding</i>, II.27 (2.ª ed., 1694). Texto inglés en <a href="https://www.gutenberg.org/ebooks/10615" target="_blank" rel="noopener">Project Gutenberg</a>; en español: <i>Ensayo sobre el entendimiento humano</i>, FCE.',
      'Sartre, J.-P. <i>El existencialismo es un humanismo</i> (conferencia del 29 de octubre de 1945; publicada en 1946). Traducción inglesa de P. Mairet en <a href="https://www.marxists.org/reference/archive/sartre/works/exist/sartre.htm" target="_blank" rel="noopener">marxists.org</a>; en español: Edhasa.',
      'Arendt, H. (2006). <i>La condición humana</i>. Paidós (original: <i>The Human Condition</i>, University of Chicago Press, 1958).',
      'Beauvoir, S. de. <i>El segundo sexo</i> (original: <i>Le Deuxième Sexe</i>, 1949).',
      'Echeverría, B. <i>Definición de la cultura. Curso de filosofía y economía 1981-1982</i>. Itaca / UNAM, 2001 (el programa cita también una edición del FCE). Citas tomadas de S. Gandler, <a href="http://lit.polylog.org/4/rgs-es.htm" target="_blank" rel="noopener">«Producir y significar»</a>, <i>polylog</i> 4 (2003).',
      'Nussbaum, M. (2012). <i>Crear capacidades: propuesta para el desarrollo humano</i>. Paidós (original: <i>Creating Capabilities</i>, Harvard University Press, 2011).',
      '<i>The Chomsky-Foucault Debate: On Human Nature</i>. The New Press, 2006.',
      'Stanford Encyclopedia of Philosophy: <a href="https://plato.stanford.edu/entries/arendt/" target="_blank" rel="noopener">«Hannah Arendt»</a> (M. Passerin d’Entrèves), <a href="https://plato.stanford.edu/entries/locke-personal-identity/" target="_blank" rel="noopener">«Locke on Personal Identity»</a>, <a href="https://plato.stanford.edu/entries/beauvoir/" target="_blank" rel="noopener">«Simone de Beauvoir»</a>, <a href="https://plato.stanford.edu/entries/cassirer/" target="_blank" rel="noopener">«Ernst Cassirer»</a>, <a href="https://plato.stanford.edu/entries/sartre/" target="_blank" rel="noopener">«Jean-Paul Sartre»</a>, <a href="https://plato.stanford.edu/entries/descartes/" target="_blank" rel="noopener">«René Descartes»</a>, <a href="https://plato.stanford.edu/entries/aristotle-politics/" target="_blank" rel="noopener">«Aristotle’s Political Theory»</a>, <a href="https://plato.stanford.edu/entries/foucault/" target="_blank" rel="noopener">«Michel Foucault»</a>.',
      'Fuentes de consulta de la secuencia del programa: Arendt, H. (2006). <i>La condición humana</i>. Paidós; Echeverría, B. (2004). <i>Definición de la cultura</i>. FCE; Onfray, M. (2006). <i>La construcción de uno mismo. La moral estética</i>. Libros Perfil. En la bibliografía de la unidad para el alumnado están también Aristóteles, <i>Política</i>, y Nussbaum, <i>Crear capacidades</i>. La edición anterior del programa (<a href="https://www.cch.unam.mx/sites/default/files/Filosof%C3%ADa%20I-II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio. Área Histórico-Social. Filosofía I–II</i></a>) sugería además, para estudiantes, Descartes, <i>Meditaciones</i>; Locke, <i>Ensayo</i>, y Sartre, <i>El existencialismo es un humanismo</i>.',
      'Wikipedia: <a href="https://en.wikipedia.org/wiki/Chomsky%E2%80%93Foucault_debate" target="_blank" rel="noopener">«Chomsky–Foucault debate»</a>, <a href="https://en.wikipedia.org/wiki/Capability_approach" target="_blank" rel="noopener">«Capability approach»</a>, <a href="https://en.wikipedia.org/wiki/The_Human_Condition_(Arendt_book)" target="_blank" rel="noopener">«The Human Condition»</a>, <a href="https://fr.wikipedia.org/wiki/L%27existentialisme_est_un_humanisme" target="_blank" rel="noopener">«L’existentialisme est un humanisme»</a>, <a href="https://es.wikipedia.org/wiki/Bol%C3%ADvar_Echeverr%C3%ADa" target="_blank" rel="noopener">«Bolívar Echeverría»</a>.'
    ]
  });
})();
