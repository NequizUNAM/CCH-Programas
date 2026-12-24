/* FIL2-U1-T02 · 1.2 Posturas éticas y pluralidad de morales (verificación 122)
   HERO: Aristóteles · Kant · Mill · Gilligan · Noddings · Tronto · Heródoto · Sánchez Vázquez
   Fuentes comprobadas (sin inventar): programa 2024 de Filosofía II (unidad 1: aprendizaje 1, temática 1.2 y
   bibliografía); SEP: «Virtue Ethics» (R. Hursthouse y G. Pettigrove; rev. 2026), «Deontological Ethics» (L. Alexander
   y M. Moore; rev. 2024), «Consequentialism» (W. Sinnott-Armstrong; rev. 2023), «Kant's Moral Philosophy» (R. Johnson
   y A. Cureton; rev. 2025), «Moral Relativism» (C. Gowans; rev. 2026) y «Value Pluralism» (E. Mason; rev. 2023); IEP:
   «Care Ethics» (M. Sander-Staudt) y «Moral Relativism» (E. Westacott); Aristóteles, Ética nicomáquea I 7 y II 2, 6 y 7
   (trad. inglesa de W. D. Ross, MIT); Kant, Fundamentación II, 4:421, 4:422 y 4:429 (trad. de T. K. Abbott, Gutenberg
   5682); Mill, El utilitarismo, cap. 2 (Gutenberg 11224); Heródoto, Historia III 38 (trad. de G. C. Macaulay, Gutenberg
   2707, y de B. Pou, Gutenberg 72753); Nietzsche, La genealogía de la moral, prólogo §6 (trad. de H. B. Samuel,
   Gutenberg 52319); reseña de la Ética de A. Sánchez Vázquez (Revista de la Universidad de México, julio de 1969);
   fechas de Wikipedia en inglés. La coautora de Tronto es Berenice Fisher (la IEP escribe «Bernice Fischer»). Las
   cantidades de oro del laboratorio de Darío son un recurso de esta página: el relato dice «por ningún precio».
   Conserva saltos de línea LF. */
(function () {
  'use strict';
  var T = FIL.svgTexto;
  var RMQ = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  /* ancho real de un texto: los renglones se parten según lo que mide (mayúsculas o letras anchas incluidas) */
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
  function esc1(t) { return String(t).replace(/"/g, '&quot;'); }
  function minus(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
  function mayus(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  var ROJO = '#C92A2A';

  /* ---------- piezas de dibujo 2D ---------- */
  /* persona: cabeza en (x, yc) y cuerpo de «alto» px debajo */
  function persona(x, yc, r, fill, borde, alto) {
    var y0 = yc + r + 3, y1 = y0 + alto, a = Math.round(r * 1.1), q = Math.round(r * 0.9);
    return '<circle cx="' + x + '" cy="' + yc + '" r="' + r + '" fill="' + fill + '" stroke="' + borde + '" stroke-width="2"/>' +
      '<path d="M' + (x - a) + ' ' + y1 + ' V' + (y0 + q) + ' Q' + (x - a) + ' ' + y0 + ' ' + x + ' ' + y0 + ' Q' + (x + a) + ' ' + y0 + ' ' + (x + a) + ' ' + (y0 + q) + ' V' + y1 + ' Z" fill="' + fill + '" stroke="' + borde + '" stroke-width="2"/>';
  }
  /* insignia «+» del bienestar */
  function mas(x, y, r, col) {
    var b = Math.round(r * 0.55);
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + col + '"/><path d="M' + (x - b) + ' ' + y + ' H' + (x + b) + ' M' + x + ' ' + (y - b) + ' V' + (y + b) + '" stroke="#FFFFFF" stroke-width="' + Math.max(2.5, r * 0.36).toFixed(1) + '" stroke-linecap="round"/>';
  }
  function corazon(x, y, s, col) {
    return '<path d="M' + x + ' ' + (y + 0.6 * s).toFixed(1) + ' C' + (x - 1.1 * s).toFixed(1) + ' ' + (y - 0.1 * s).toFixed(1) + ' ' + (x - 0.55 * s).toFixed(1) + ' ' + (y - 0.95 * s).toFixed(1) + ' ' + x + ' ' + (y - 0.35 * s).toFixed(1) +
      ' C' + (x + 0.55 * s).toFixed(1) + ' ' + (y - 0.95 * s).toFixed(1) + ' ' + (x + 1.1 * s).toFixed(1) + ' ' + (y - 0.1 * s).toFixed(1) + ' ' + x + ' ' + (y + 0.6 * s).toFixed(1) + ' Z" fill="' + col + '"/>';
  }
  function estrella(x, y, r, col) {
    var p = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; p.push((x + rr * Math.cos(a)).toFixed(1) + ',' + (y + rr * Math.sin(a)).toFixed(1)); }
    return '<polygon points="' + p.join(' ') + '" fill="' + col + '" stroke="#FFFFFF" stroke-width="1.5"/>';
  }
  /* rollo de la regla: hoja con un rodillo en cada extremo */
  function rollo(x0, y0, x1, y1, fill, borde) {
    var r = '<rect x="' + (x0 + 6) + '" y="' + y0 + '" width="' + (x1 - x0 - 12) + '" height="' + (y1 - y0) + '" fill="' + fill + '" stroke="' + borde + '" stroke-width="2"/>';
    [x0, x1 - 12].forEach(function (x) { r += '<rect x="' + x + '" y="' + (y0 - 4) + '" width="12" height="' + (y1 - y0 + 8) + '" rx="6" fill="' + fill + '" stroke="' + borde + '" stroke-width="2"/>'; });
    return r;
  }
  function icono(id, x, y, col) {
    if (id === 'virtud') return estrella(x, y, 10, col);
    if (id === 'deber') return rollo(x - 11, y - 6, x + 11, y + 6, '#FFFFFF', col);
    if (id === 'cuidado') return corazon(x, y + 1, 10, col);
    return mas(x, y, 10, col);
  }

  /* ======================================================================
     Figura 1: ¿hacia dónde mira cada postura? Ejemplo de Hursthouse y Pettigrove (SEP, «Virtue Ethics»): ante la
     misma acción (ayudar a alguien que lo necesita), el utilitarismo mira las consecuencias, la deontología la regla
     y la ética de la virtud el carácter. La mirada del cuidado (la relación y la dependencia) viene de la IEP.
     El laboratorio lleva cada razón a su postura (fichas en 2D y en 3D).
     ====================================================================== */
  var POST = [
    { id: 'virtud', nombre: 'Ética de la virtud', corto: 'Virtud', k: '#B45309', tx: '#92400E', pa: '#FEF3C7', c3: '#FBBF24', mira: 'mira el carácter',
      lente: 'Ética de la virtud: ayudar a esa persona sería caritativo o benevolente. Mira el carácter de quien actúa.',
      pista: '¿Habla del carácter de quien actúa o de una virtud?',
      info: '<p>Destaca las virtudes o el carácter moral (SEP). «Una virtud es un rasgo de carácter excelente»: ayudar sería lo que hace una persona caritativa o benevolente.</p><p>Sus tres conceptos vienen de la filosofía griega: <i>areté</i> (excelencia o virtud), <i>phrónesis</i> (sabiduría práctica o moral) y <i>eudaimonía</i> (felicidad o florecimiento).</p>' },
    { id: 'deber', nombre: 'Deontología', corto: 'Deber', k: '#1D4ED8', tx: '#1E40AF', pa: '#DBEAFE', c3: '#60A5FA', mira: 'mira la regla',
      lente: 'Deontología: al ayudar, quien actúa obra conforme a una regla moral, como «Haz a los demás lo que quieras que te hagan».',
      pista: '¿Apela a una regla o a un deber que vale aunque convenga otra cosa?',
      info: '<p>Destaca los deberes o las reglas (SEP). Su nombre viene del griego <i>déon</i>, deber: para la deontología, algunas elecciones no pueden justificarse por sus efectos, y lo correcto tiene prioridad sobre lo bueno (Alexander y Moore, SEP).</p>' },
    { id: 'cuidado', nombre: 'Ética del cuidado', corto: 'Cuidado', k: '#BE185D', tx: '#9D174D', pa: '#FCE7F3', c3: '#F472B6', mira: 'mira la relación',
      lente: 'Ética del cuidado: ayudar es atender la necesidad de alguien con quien hay una relación. Mira la relación y la dependencia.',
      pista: '¿Atiende una relación concreta y la necesidad de alguien?',
      info: '<p>Destaca el valor moral de las relaciones y de la dependencia en la vida humana; cuidar implica mantener nuestro mundo y atender las necesidades propias y de los demás (Sander-Staudt, IEP). No está en el ejemplo de la SEP: esta página la agrega como una cuarta mirada.</p>' },
    { id: 'consec', nombre: 'Consecuencialismo', corto: 'Consecuencias', k: '#0F766E', tx: '#115E59', pa: '#CCFBF1', c3: '#2DD4BF', mira: 'mira las consecuencias',
      lente: 'Consecuencialismo: las consecuencias de ayudar maximizarán el bienestar; para Mill, cuenta la felicidad de todas las personas afectadas.',
      pista: '¿Juzga por los resultados para todas las personas afectadas?',
      info: '<p>Destaca las consecuencias de las acciones (SEP): las propiedades morales dependen solo de las consecuencias (Sinnott-Armstrong, SEP). En el utilitarismo de Mill, una acción es correcta en la medida en que tiende a promover la felicidad, y la que cuenta es la de todos los afectados.</p>' }
  ];
  var IDP = {}; POST.forEach(function (p, k) { IDP[p.id] = k; });
  var RAZ = [
    { q: 'Comparto mis apuntes con quien faltó a clase porque eso es lo que haría una persona generosa.', p: 'virtud', por: 'Mira el carácter: la generosidad es una virtud, y la ética de la virtud pregunta qué haría una persona virtuosa.' },
    { q: 'No pido dinero prestado con una promesa que sé que no cumpliré: si todos lo hicieran, nadie creería en las promesas.', p: 'deber', por: 'Es la prueba de Kant: la máxima de la promesa falsa no puede volverse ley universal (<i>Fundamentación</i>, 4:422).' },
    { q: 'Elijo el plan que produce más bienestar en total, contando por igual a cada persona afectada.', p: 'consec', por: 'Juzga por las consecuencias para todos los afectados, con imparcialidad, como pide Mill (<i>El utilitarismo</i>, cap. 2).' },
    { q: 'Me quedo esta semana con un familiar mayor que depende de mí para comer y tomar sus medicinas.', p: 'cuidado', por: 'Atiende una relación concreta y la necesidad de alguien que depende de nosotros: es la ética del cuidado (IEP).' },
    { q: 'Si veo que acosan a alguien, intervengo con valentía: ni con la temeridad de exponerme sin pensar ni con la cobardía de no hacer nada.', p: 'virtud', por: 'La valentía es el término medio entre la temeridad y la cobardía (Aristóteles, <i>Ética nicomáquea</i> II 7).' },
    { q: 'Trato a cada persona como un fin, nunca solo como un medio para conseguir lo que yo quiero.', p: 'deber', por: 'Es la fórmula de la humanidad de Kant (<i>Fundamentación</i>, 4:429).' },
    { q: 'Una acción es correcta en la medida en que tiende a promover la felicidad, e incorrecta si produce lo contrario.', p: 'consec', por: 'Es el principio de la mayor felicidad de Mill (<i>El utilitarismo</i>, cap. 2).' },
    { q: 'Antes de decidir, me doy cuenta de lo que la otra persona necesita y me hago cargo de atenderlo.', p: 'cuidado', por: 'Atención y responsabilidad: dos de los cuatro elementos del cuidado según Tronto (IEP).' }
  ];
  /* ultima: la ficha más reciente (lleva la etiqueta en 3D); nueva: la que se anima al aparecer en 2D */
  var PO = { i: 0, hechos: {}, colocadas: [], ultima: null, nueva: null, intentos: {} };
  var DEF_PO = 'Elige una postura en el dibujo o en la lista para ver hacia dónde mira.';
  var REGLA = '«Haz a los demás lo que quieras que te hagan»';
  function svgPosturas(api) {
    var m = !!(api && api.movil), W = m ? 400 : 720, s = '', V = POST[0], D = POST[1], C = POST[2], Q = POST[3];
    var GR = '#E2E8F0', GB = '#64748B', fR = m ? 15 : 14;
    if (m) s += T(W / 2, 28, 'Una misma acción:', { s: 17, c: '#334155' }) + T(W / 2, 50, 'ayudar a alguien que lo necesita', { s: 17, c: '#334155' });
    else s += T(W / 2, 30, 'Una misma acción: ayudar a alguien que lo necesita', { s: 16, c: '#334155' });
    /* la regla (deontología): un rollo con la regla del ejemplo de la SEP */
    var rx0 = m ? 16 : 158, rx1 = m ? 384 : 382, ry0 = m ? 66 : 46, rl = renglonesPx(REGLA, rx1 - rx0 - 40, fR, 600), ry1 = ry0 + 8 + (rl.length + 1) * (fR + 4) + 6;
    var ax = m ? 46 : 90, nx = m ? 170 : 420, yc = m ? ry1 + 52 : 140, OX = m ? [262, 314, 366] : [540, 600, 660], rO = m ? 12 : 14;
    var g = '<g data-id="deber">' + rollo(rx0, ry0, rx1, ry1, D.pa, D.k) + T((rx0 + rx1) / 2, ry0 + 4 + (fR + 4), 'Regla', { s: fR, c: D.tx });
    rl.forEach(function (l, i) { g += T((rx0 + rx1) / 2, ry0 + 4 + (i + 2) * (fR + 4), l, { s: fR, w: 600, c: '#1E293B' }); });
    /* la acción: una flecha de quien actúa a quien necesita ayuda */
    var ay = yc + 36, ax0 = ax + 30, ax1 = nx - 28;
    g += '<line x1="' + ax0 + '" y1="' + ay + '" x2="' + (ax1 - 12) + '" y2="' + ay + '" stroke="' + D.k + '" stroke-width="5" stroke-linecap="round"/><path d="M' + ax1 + ' ' + ay + ' L' + (ax1 - 16) + ' ' + (ay - 9) + ' L' + (ax1 - 16) + ' ' + (ay + 9) + ' Z" fill="' + D.k + '"/>';
    g += T((ax0 + ax1) / 2, ay - 10, 'Ayudar', { s: fR, c: D.tx });
    s += g + '</g>';
    /* la relación (cuidado): un hilo con un corazón entre quien actúa y quien necesita ayuda */
    var hy = yc + 64, hx = Math.round((ax + nx) / 2);
    s += '<g data-id="cuidado"><path d="M' + (ax + 20) + ' ' + hy + ' Q' + hx + ' ' + (hy + 54) + ' ' + (nx - 20) + ' ' + hy + '" fill="none" stroke="' + C.k + '" stroke-width="3" stroke-dasharray="7 5"/>' + corazon(hx, hy + 27, 11, C.k) + '</g>';
    /* quien actúa (virtud), con una estrella en el pecho */
    s += '<g data-id="virtud">' + persona(ax, yc, 17, V.pa, V.k, 58) + estrella(ax, yc + 44, 9, V.k) + '</g>';
    /* quien necesita ayuda y otras personas afectadas: no son una postura (sin data-id) */
    s += persona(nx, yc, 17, GR, GB, 58);
    var yo = yc + 17 - rO;
    /* cabezas más chicas, pero los pies a la misma altura: el cuello empieza donde el de quien necesita ayuda */
    OX.forEach(function (x) { s += persona(x, yo, rO, GR, GB, 58); });
    /* consecuencias: el bienestar de cada persona afectada */
    var cg = '<g data-id="consec">' + mas(nx, yc - 31, 10, Q.k);
    OX.forEach(function (x) { cg += mas(x, yo - rO - 13, m ? 8 : 9, Q.k); });
    s += cg + '</g>';
    /* rótulos (no son parte de una postura) */
    var yl = m ? yc + 111 : 250, fl = m ? 15 : 14;
    if (m) {
      [[ax, ['Quien', 'actúa']], [nx, ['Quien necesita', 'ayuda']], [OX[1], ['Otras personas', 'afectadas']]].forEach(function (r) { r[1].forEach(function (l, i) { s += T(r[0], yl + i * 19, l, { s: fl, w: 600, c: '#334155' }); }); });
    } else {
      s += T(ax, yl, 'Quien actúa', { s: fl, w: 600, c: '#334155' }) + T(nx, yl, 'Quien necesita ayuda', { s: fl, w: 600, c: '#334155' }) + T(OX[1], yl, 'Otras personas afectadas', { s: fl, w: 600, c: '#334155' });
    }
    /* cajas de las cuatro posturas, con un hueco para cada una de sus dos razones */
    var bw = m ? 180 : 164, gap = m ? 12 : 8, fsT = m ? 16 : 15, fsM = m ? 15 : 14, rT = m ? 14 : 13, lh = fsM + 4;
    var mir = POST.map(function (p) { return renglonesPx(p.mira, bw - 24, fsM, 600); }), nlM = Math.max.apply(null, mir.map(function (x) { return x.length; }));
    var hb = 44 + nlM * lh + 2 * rT, yB = m ? yl + 19 + 18 : yl + 14;
    POST.forEach(function (p, k) {
      var x = m ? 14 + (k % 2) * (bw + gap) : 20 + k * (bw + gap), y = m ? yB + Math.floor(k / 2) * (hb + 10) : yB;
      var b = '<g data-id="' + p.id + '"><rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + hb + '" rx="10" fill="' + p.pa + '" stroke="' + p.k + '" stroke-width="2.5"/>';
      b += T(x + 12, y + 24, p.corto, { s: fsT, c: p.tx, a: 'start' }) + icono(p.id, x + bw - 22, y + 19, p.k);
      mir[k].forEach(function (l, i) { b += T(x + 12, y + 24 + (i + 1) * lh, l, { s: fsM, w: 600, c: '#334155', a: 'start' }); });
      var cy = y + 34 + nlM * lh + rT, puestas = PO.colocadas.filter(function (j) { return RAZ[j].p === p.id; });
      for (var j = 0; j < 2; j++) {
        var cx = x + 12 + rT + j * (2 * rT + 8), jj = puestas[j];
        if (jj == null) b += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (rT - 1) + '" fill="#FFFFFF" stroke="' + p.k + '" stroke-width="1.5" stroke-dasharray="4 3"/>';
        else b += '<g class="fil-pi__f' + (PO.nueva === jj ? ' fil-pi__nueva' : '') + '" data-f="' + jj + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + rT + '" fill="' + p.k + '" stroke="#FFFFFF" stroke-width="2"/>' + T(cx, cy + (m ? 5.5 : 5), String(jj + 1), { s: m ? 16 : 14, c: '#FFFFFF' }) + '</g>';
      }
      s += b + '</g>';
    });
    /* franja: por omisión, una instrucción; al elegir una postura, hacia dónde mira (su texto va en su grupo) */
    var yS = m ? yB + 2 * hb + 10 + 12 : yB + hb + 12, sx = m ? 14 : 20, sw = W - 2 * sx, fsS = 15;
    var lns = [DEF_PO].concat(POST.map(function (p) { return p.lente; })).map(function (t) { return renglonesPx(t, sw - 28, fsS, 600); });
    var nS = Math.max.apply(null, lns.map(function (x) { return x.length; })), hS = 18 + nS * (fsS + 5);
    function franja(attr, ls, fill, borde, col) {
      var o = '<g ' + attr + '><rect x="' + sx + '" y="' + yS + '" width="' + sw + '" height="' + hS + '" rx="10" fill="' + fill + '" stroke="' + borde + '" stroke-width="2"/>';
      var y0 = yS + 24 + Math.round((nS - ls.length) * (fsS + 5) / 2);
      ls.forEach(function (l, i) { o += T(W / 2, y0 + i * (fsS + 5), l, { s: fsS, w: 600, c: col }); });
      return o + '</g>';
    }
    s += franja('class="fil-po__def"', lns[0], '#FFFFFF', '#CBD5E1', '#334155');
    POST.forEach(function (p, k) { s += franja('class="fil-po__lente" data-id="' + p.id + '"', lns[k + 1], p.pa, p.k, p.tx); });
    var H = yS + hS + 10;
    var al = 'Una misma acción, ayudar a alguien que lo necesita, vista por cuatro posturas: la virtud mira el carácter de quien actúa; la deontología, la regla; el cuidado, la relación; el consecuencialismo, las consecuencias para las personas afectadas.' +
      (PO.colocadas.length ? ' Razones colocadas: ' + PO.colocadas.map(function (j) { return (j + 1) + ' en ' + POST[IDP[RAZ[j].p]].nombre.toLowerCase(); }).join('; ') + '.' : '');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: quien actúa (virtud), la flecha y el rollo de la regla (deber), el hilo con el corazón (cuidado) y las
     cruces del bienestar sobre cada persona afectada (consecuencias); las fichas de las razones, frente a cada postura */
  function escenaPosturas(esc, M, api) {
    var m = !!(api && api.movil), RGB = M.color.rgb, d = {}, V = POST[0], D = POST[1], C = POST[2], Q = POST[3];
    /* en celular la escena se angosta para caber en 328 px (encuadre calculado con PHP) */
    var xA = m ? -1.75 : -2.4, xN = m ? 0.35 : 0.9, xO = m ? [1.25, 1.72, 2.19] : [1.95, 2.55, 3.15], zO = m ? -0.4 : -0.45, rO = m ? 0.17 : 0.2, RF = m ? 0.1 : 0.11;
    var gx0 = xA - (m ? 0.6 : 0.95), gx1 = xO[2] + (m ? 0.55 : 0.9), gz0 = m ? -1.05 : -1.3, gz1 = m ? 1.75 : 2.0;
    d.m = m; d.RF = RF;
    esc.agrega(M.caja(gx1 - gx0, 0.04, gz1 - gz0, { color: '#F1F5F9', arista: '#CBD5E1', pos: [(gx0 + gx1) / 2, -0.02, (gz0 + gz1) / 2], selec: false, capa: -2 }));
    function cuerpo(r, h, col, cab, ari) {
      return [M.cilindro(r, r * 0.8, h, 16, { color: col, arista: ari, pos: [0, h / 2, 0] }), M.esfera(r * 0.8, 10, 14, { color: cab, arista: ari, pos: [0, h + r * 0.8 + 0.02, 0] })];
    }
    /* quien actúa, con una medalla (la virtud) */
    d.quien = M.grupo(cuerpo(0.25, 0.95, V.c3, '#FDE68A', V.k).concat([M.esfera(0.08, 8, 10, { color: V.k, pos: [0, 0.66, 0.235] })]), { id: 'virtud', pos: [xA, 0, 0] });
    /* quien necesita ayuda y otras personas afectadas, en gris y sin postura */
    esc.agrega(d.quien, M.grupo(cuerpo(0.25, 0.95, '#CBD5E1', '#E2E8F0', '#64748B'), { pos: [xN, 0, 0] }));
    xO.forEach(function (x) { esc.agrega(M.grupo(cuerpo(rO, 0.8, '#CBD5E1', '#E2E8F0', '#64748B'), { pos: [x, 0, zO] })); });
    /* la acción (flecha) y la regla (rollo con «REGLA» al frente) */
    var yF = 0.62, xF0 = xA + 0.36, xF1 = xN - 0.42, xR = (xF0 + xF1) / 2, yR = 1.5, wR = m ? 1.25 : 1.6;
    d.deber = M.grupo([
      M.tubo([[xF0, yF, 0], [xF1 - 0.2, yF, 0]], 0.045, 10, { color: D.c3, arista: D.k }),
      M.cono(0.12, 0.26, 14, { color: D.k, pos: [xF1 - 0.13, yF, 0], rot: [0, 0, -Math.PI / 2] }),
      M.caja(wR, 0.46, 0.06, { color: D.pa, arista: D.k, pos: [xR, yR, 0], textos: [null, null, null, null, 'REGLA', null], textoColor: '#1E3A8A', textoAlto: 0.24 }),
      M.cilindro(0.07, 0.07, 0.58, 12, { color: D.c3, arista: D.k, pos: [xR - wR / 2, yR, 0] }),
      M.cilindro(0.07, 0.07, 0.58, 12, { color: D.c3, arista: D.k, pos: [xR + wR / 2, yR, 0] }),
      M.linea([[xR, yR - 0.24, 0], [xR, yF + 0.07, 0]], { color: D.k, ancho: 1.5, guion: [4, 4] })
    ], { id: 'deber' });
    /* el hilo de la relación y su corazón */
    var xH = xR, yH = 0.34, zH = m ? 0.8 : 0.95;
    d.cuidado = M.grupo([
      M.tubo([[xA + 0.2, 0.5, 0.15], [xA + (m ? 0.5 : 0.75), 0.38, zH * 0.72], [xH, yH, zH], [xN - (m ? 0.5 : 0.75), 0.38, zH * 0.72], [xN - 0.2, 0.5, 0.15]], 0.03, 8, { color: C.k }),
      M.esfera(0.09, 8, 12, { color: C.k, pos: [xH - 0.075, yH + 0.16, zH] }), M.esfera(0.09, 8, 12, { color: C.k, pos: [xH + 0.075, yH + 0.16, zH] }),
      M.cono(0.155, 0.2, 14, { color: C.k, pos: [xH, yH + 0.05, zH], rot: [Math.PI, 0, 0] })
    ], { id: 'cuidado' });
    /* las cruces del bienestar, sobre la cabeza de cada persona afectada */
    function cruz(x, y, z) { return [M.caja(0.26, 0.075, 0.075, { color: Q.c3, arista: Q.k, pos: [x, y, z] }), M.caja(0.075, 0.26, 0.075, { color: Q.c3, arista: Q.k, pos: [x, y, z] })]; }
    var cz = cruz(xN, 1.62, 0); xO.forEach(function (x) { cz = cz.concat(cruz(x, 1.42, zO)); });
    d.consec = M.grupo(cz, { id: 'consec' });
    esc.agrega(d.deber, d.cuidado, d.consec);
    d.etqs = [
      /* en celular, Virtud y Deber se separan un poco; Cuidado va justo sobre el corazón (encuadre y rótulos comprobados con
         PHP en PC, tableta, celular y pantalla completa, con todas las fichas y cada aro) */
      M.etiqueta([xA - (m ? 0.22 : 0), 1.62, 0], V.corto, { id: 'virtud', etqColor: RGB(V.k), etqTexto: V.tx }),
      M.etiqueta([xR + (m ? 0.22 : 0), 1.9, 0], D.corto, { id: 'deber', etqColor: RGB(D.k), etqTexto: D.tx }),
      M.etiqueta([xH, 0.6, zH + 0.1], C.corto, { id: 'cuidado', etqColor: RGB(C.k), etqTexto: C.tx }),
      M.etiqueta([xO[1], 1.72, zO], Q.corto, { id: 'consec', etqColor: RGB(Q.k), etqTexto: Q.tx })
    ];
    d.etqs.forEach(function (e) { esc.agrega(e); });
    /* aro dorado: marca en el piso la parte de la postura elegida (no se selecciona) */
    var FOCO = { virtud: [xA, 0.015, 0], deber: [xR, 0.015, 0], cuidado: [xH, 0.015, zH], consec: [xO[1], 0.015, zO] };
    d.FOCO = FOCO;
    d.ARO = [0.38, 0.48, 0.025];
    d.aro = M.anillo(d.ARO[0], d.ARO[1], d.ARO[2], 32, { color: '#F59E0B', arista: '#B45309', pos: FOCO.virtud, visible: false, selec: false });
    esc.agrega(d.aro);
    d.marca = function (id) {
      var f = FOCO[id]; d.aro.visible = !!f;
      if (f) esc.anima(d.aro, { pos: f }, 0);
      esc._registra(); esc.pide();
    };
    /* fichas: en el piso, junto a la parte de su postura (las del deber, detrás de la flecha y a la derecha de la línea de
       la regla, donde ningún aro las toca y ni el corazón ni el rótulo «Cuidado» las tapan; las del cuidado, a un lado del
       corazón). Ninguna toca el aro dorado ni otra pieza (distancias
       comprobadas con PHP). En celular la ficha más reciente no lleva el rótulo R#: no cabe sin encimarse con «Cuidado»
       (la vista 2D numera todas las fichas) */
    d.BASE = { virtud: [xA, 0.62], deber: [xR + 0.45, -0.7], cuidado: [xH + (m ? 0.72 : 0.8), zH + 0.12], consec: [xO[1], 0.2] };
    d.fichas = RAZ.map(function (r) { var f = M.esfera(RF, 8, 12, { id: r.p, color: POST[IDP[r.p]].k, visible: false }); esc.agrega(f); return f; });
    d.etqF = M.etiqueta([0, 0, 0], '', { id: 'virtud', etqColor: RGB('#334155'), visible: false });
    esc.agrega(d.etqF);
    d.lugar = function (j) {
      var p = RAZ[j].p, i = PO.colocadas.filter(function (x) { return RAZ[x].p === p; }).indexOf(j), b = d.BASE[p], sep = m ? 0.26 : 0.3;
      return [b[0] + (i - 0.5) * sep, RF, b[1]];
    };
    d.fija = function (anima) {
      var ms = anima && !RMQ ? 520 : 0;
      d.fichas.forEach(function (f, j) {
        var on = PO.colocadas.indexOf(j) >= 0;
        if (!on) { f.visible = false; return; }
        var p = d.lugar(j);
        if (!f.visible) { f.visible = true; f.pos = [p[0], p[1] + (ms ? 1.2 : 0), p[2]]; f.esc = ms ? 0.4 : 1; }
        esc.anima(f, { pos: p, esc: 1 }, f.esc === 1 && Math.abs(f.pos[1] - p[1]) < 1e-9 ? 0 : ms);
      });
      if (!m && PO.ultima != null && PO.colocadas.indexOf(PO.ultima) >= 0) {
        var q = d.lugar(PO.ultima); d.etqF.visible = true; d.etqF.texto = 'R' + (PO.ultima + 1); d.etqF.id = RAZ[PO.ultima].p;
        esc.anima(d.etqF, { pos: [q[0], q[1] + RF + 0.06, q[2]] }, 0);
      } else d.etqF.visible = false;
      esc._registra(); esc.pide();
    };
    d.fija(false);
    d.marca(api && api.sel);
    esc.datos = d;
  }
  function selPost(id, api) { if (api.esc && api.esc.datos && api.esc.datos.marca) api.esc.datos.marca(id); else if (api.esc) api.esc.pide(); }
  function labPosturas(el) {
    el.innerHTML = '<div class="fil-pi"><p class="fil-pi__marc" aria-live="polite"></p><div class="fil-pi__q"><span class="fil-pi__n"></span><p class="fil-pi__txt"></p></div>' +
      '<div class="fil-pi__ops" role="group" aria-label="Elige la postura que daría esta razón">' + POST.map(function (p) { return '<button type="button" class="fil-pi__op" data-p="' + p.id + '" style="--k:' + p.k + '">' + p.nombre + '</button>'; }).join('') + '</div>' +
      '<div class="fil-pi__fb" aria-live="polite"></div><div class="fil-pi__acc"><button type="button" class="btn-lab" data-a="sig" disabled>Siguiente razón</button><button type="button" class="btn-lab btn-lab--sec" data-a="reset">Reiniciar</button></div></div>';
    var marc = el.querySelector('.fil-pi__marc'), num = el.querySelector('.fil-pi__n'), txt = el.querySelector('.fil-pi__txt'), fb = el.querySelector('.fil-pi__fb'), sig = el.querySelector('[data-a="sig"]');
    function ok1() { return Object.keys(PO.hechos).filter(function (k) { return PO.hechos[k]; }).length; }
    function pinta() {
      var n = Object.keys(PO.hechos).length, fin = PO.colocadas.length === RAZ.length;
      marc.innerHTML = fin ? '<b>Terminaste.</b> Aciertos al primer intento: <b class="fil-fr__res">' + ok1() + ' de ' + RAZ.length + '</b>.' : 'Aciertos al primer intento: <b>' + ok1() + ' de ' + n + '</b> · razones en su postura: ' + PO.colocadas.length + ' de ' + RAZ.length + '.';
      num.textContent = 'Razón ' + (PO.i + 1) + ' de ' + RAZ.length;
      txt.textContent = '«' + RAZ[PO.i].q + '»';
      var hecha = PO.colocadas.indexOf(PO.i) >= 0;
      [].forEach.call(el.querySelectorAll('.fil-pi__op'), function (b) {
        var pid = b.getAttribute('data-p'), mal = (PO.intentos[PO.i] || []).indexOf(pid) >= 0;
        b.classList.toggle('bien', hecha && pid === RAZ[PO.i].p); b.classList.toggle('mal', !hecha && mal);
        b.setAttribute('aria-pressed', (hecha && pid === RAZ[PO.i].p) || (!hecha && mal) ? 'true' : 'false'); b.disabled = hecha;
      });
      sig.disabled = !hecha || fin; sig.textContent = fin ? 'Todas en su postura' : 'Siguiente razón';
    }
    function aplica() {
      var api = FIL.figs.posturas;
      if (api) { if (api.redibuja2d) api.redibuja2d(); if (api.esc && api.esc.datos) api.esc.datos.fija(true); }
      pinta();
    }
    function responde(pid) {
      var j = PO.i, R = RAZ[j], p = POST[IDP[R.p]];
      if (PO.colocadas.indexOf(j) >= 0) return;
      if (pid === R.p) {
        if (!(j in PO.hechos)) PO.hechos[j] = true;
        PO.colocadas.push(j); PO.ultima = j; PO.nueva = j;
        fb.innerHTML = '<b class="fil-ok">✓ Correcto:</b> es una razón de la <b style="color:' + p.tx + '">' + minus(p.nombre) + '</b>. ' + R.por;
        if (FIL.figs.posturas && FIL.figs.posturas.selecciona) FIL.figs.posturas.selecciona(R.p);
      } else {
        PO.hechos[j] = false; PO.nueva = null; (PO.intentos[j] = PO.intentos[j] || []).push(pid);
        fb.innerHTML = '<b class="fil-no">✗ Aún no:</b> no es una razón de la <b>' + minus(POST[IDP[pid]].nombre) + '</b>. Prueba con estas preguntas: ' + POST.map(function (x) { return '<span style="color:' + x.tx + '">' + x.pista + '</span> (' + minus(x.nombre) + ')'; }).join(' · ');
      }
      aplica();
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-p')) responde(b.getAttribute('data-p'));
      else if (b.getAttribute('data-a') === 'sig') {
        for (var t = 1; t <= RAZ.length; t++) { var j = (PO.i + t) % RAZ.length; if (PO.colocadas.indexOf(j) < 0) { PO.i = j; break; } }
        fb.innerHTML = ''; PO.nueva = null; pinta();
      } else if (b.getAttribute('data-a') === 'reset') { PO.i = 0; PO.hechos = {}; PO.colocadas = []; PO.ultima = null; PO.nueva = null; PO.intentos = {}; fb.innerHTML = ''; aplica(); }
    });
    FIL.labs = FIL.labs || {};
    FIL.labs.posturas = { estado: PO, razones: RAZ, posturas: POST, responde: responde, aplica: aplica, pinta: pinta };
    pinta();
  }

  /* ======================================================================
     Figura 2: la pregunta de Darío (Heródoto, Historia III 38). Los griegos queman los cuerpos de sus padres
     muertos; los calatias, un pueblo de la India, los comen. Darío pregunta a cada pueblo por cuánto seguiría la
     costumbre del otro. El relato dice «por ningún precio»: las cantidades de oro son un recurso de esta página.
     ====================================================================== */
  var KG = '#1D4ED8', KC = '#B45309', KD = '#6D28D9', KP = '#A16207';
  var OROS = ['una moneda de oro', 'un saco de oro', 'un cofre de oro', 'diez cofres de oro', 'cien cofres de oro', 'todo el oro del mundo'];
  var MON = [1, 2, 4, 6, 8, 10];
  var PUEB = {
    griegos: { id: 'griegos', nombre: 'los griegos', Nombre: 'Los griegos', k: KG, tx: '#1E40AF', pa: '#E7F1FB', cu: '#93C5FD', cab: '#BFDBFE', costumbre: 'Queman los cuerpos de sus padres muertos.',
      pide: 'comerían a sus padres al morir, como los calatias', ofrece: 'para que los coman, como los calatias', resp: 'Por ningún precio lo harían.', otro: 'calatias' },
    calatias: { id: 'calatias', nombre: 'los calatias', Nombre: 'Los calatias', k: KC, tx: '#92400E', pa: '#FEF3C7', cu: '#FCD34D', cab: '#FDE68A', costumbre: 'Comen los cuerpos de sus padres muertos.',
      pide: 'dejarían quemar a sus padres al morir, como los griegos', ofrece: 'para que los dejen quemar, como los griegos', resp: 'Gritan y le piden que no diga tal cosa.', otro: 'griegos' }
  };
  /* ultima: la pregunta más reciente; concl: la conclusión correcta elegida; intC: conclusiones incorrectas probadas */
  var DA = { pueblo: 'griegos', oro: 2, reg: { griegos: [], calatias: [] }, ultima: null, concl: null, intC: [] };
  function respondida() { return !!DA.ultima && DA.ultima.pueblo === DA.pueblo && DA.ultima.oro === DA.oro; }
  function ambos() { return DA.reg.griegos.length > 0 && DA.reg.calatias.length > 0; }
  function preguntaDa() { return '¿Por ' + OROS[DA.oro] + ' ' + PUEB[DA.pueblo].pide + '?'; }
  function franjaDa() {
    if (ambos()) return { t: 'Ningún precio cambió la respuesta: cada pueblo prefiere su propia costumbre. «La costumbre es reina de todo».', rojo: true };
    var n = DA.reg.griegos.length + DA.reg.calatias.length;
    if (!n) return { t: 'Elige a quién pregunta Darío y cuánto oro ofrece; después, pulsa «Preguntar».', rojo: false };
    var p = DA.reg.griegos.length ? PUEB.griegos : PUEB.calatias;
    return { t: p.Nombre + ' no cambian su costumbre por ningún precio. Pregunta también a ' + PUEB[p.otro].nombre + '.', rojo: false };
  }
  function txtResp(k) { return DA.reg[k].length ? 'Respuesta: ' + minus(PUEB[k].resp) : 'Respuesta: (Darío aún no les pregunta)'; }
  function svgDario(api) {
    var m = !!(api && api.movil), W = m ? 400 : 720, s = '', fs = m ? 15 : 14, lh = fs + 4, n = MON[DA.oro];
    if (m) s += T(W / 2, 28, 'Heródoto, Historia III 38:', { s: 17, c: '#334155' }) + T(W / 2, 50, 'la pregunta de Darío', { s: 17, c: '#334155' });
    else s += T(W / 2, 30, 'Heródoto, Historia III 38: la pregunta de Darío', { s: 16, c: '#334155' });
    /* Darío, su estrado y su pregunta */
    var dx = m ? 52 : 360, dyc = m ? 94 : 144, alto = m ? 38 : 41, bx0 = m ? 104 : 170, bx1 = m ? 392 : 550, by0 = m ? 62 : 42, nq = m ? 3 : 2;
    var ql = renglonesPx(preguntaDa(), bx1 - bx0 - 24, fs, 600), by1 = by0 + 8 + nq * lh + 10, yd = dyc + 19 + alto;
    var g = '<g data-id="dario"><path d="M' + (dx - 16) + ' ' + (dyc - 13) + ' L' + (dx - 16) + ' ' + (dyc - 30) + ' L' + (dx - 8) + ' ' + (dyc - 22) + ' L' + dx + ' ' + (dyc - 32) + ' L' + (dx + 8) + ' ' + (dyc - 22) + ' L' + (dx + 16) + ' ' + (dyc - 30) + ' L' + (dx + 16) + ' ' + (dyc - 13) + ' Z" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>';
    g += persona(dx, dyc, 16, '#DDD6FE', KD, alto) + '<rect x="' + (dx - 42) + '" y="' + yd + '" width="84" height="16" rx="4" fill="#EDE9FE" stroke="' + KD + '" stroke-width="2"/>';
    g += '<rect x="' + bx0 + '" y="' + by0 + '" width="' + (bx1 - bx0) + '" height="' + (by1 - by0) + '" rx="12" fill="#FFFFFF" stroke="' + KD + '" stroke-width="2"/>';
    if (m) g += '<polygon points="' + (bx0 + 1.5) + ',' + (by0 + 16) + ' ' + (bx0 - 14) + ',' + (by0 + 32) + ' ' + (bx0 + 1.5) + ',' + (by0 + 36) + '" fill="#FFFFFF"/><path d="M' + bx0 + ' ' + (by0 + 16) + ' L' + (bx0 - 14) + ' ' + (by0 + 32) + ' L' + bx0 + ' ' + (by0 + 36) + '" fill="none" stroke="' + KD + '" stroke-width="2"/>';
    else g += '<polygon points="' + (dx - 11) + ',' + (by1 - 1.5) + ' ' + dx + ',' + (by1 + 14) + ' ' + (dx + 11) + ',' + (by1 - 1.5) + '" fill="#FFFFFF"/><path d="M' + (dx - 11) + ' ' + by1 + ' L' + dx + ' ' + (by1 + 14) + ' L' + (dx + 11) + ' ' + by1 + '" fill="none" stroke="' + KD + '" stroke-width="2"/>';
    var yq = by0 + 4 + Math.round((nq - ql.length) * lh / 2);
    ql.forEach(function (l, i) { g += T((bx0 + bx1) / 2, yq + (i + 1) * lh, l, { s: fs, w: 600, c: '#1E293B' }); });
    g += T(dx, m ? yd + 34 : yd + 34, 'Darío', { s: m ? 15 : 14, c: '#5B21B6' });
    s += g + '</g>';
    /* el precio: monedas junto al pueblo al que pregunta (en celular, en fila bajo la pregunta) */
    var pg = '<g data-id="precio">';
    for (var k = 0; k < n; k++) {
      if (m) pg += '<circle cx="' + (118 + k * 21) + '" cy="' + (by1 + 18) + '" r="8.5" fill="#FBBF24" stroke="#B45309" stroke-width="1.5"/>';
      else { var px = (DA.pueblo === 'griegos' ? [280, 302] : [418, 440])[Math.floor(k / 5)], py = 235 - (k % 5) * 7; pg += '<ellipse cx="' + px + '" cy="' + py + '" rx="11" ry="4.5" fill="#FBBF24" stroke="#B45309" stroke-width="1.5"/>'; }
    }
    s += pg + '</g>';
    /* los dos pueblos: personas y tarjeta con su costumbre y su respuesta */
    var cw = m ? 242 : 252, LC = {}, LA = {}, nC = 0, nA = 0;
    ['griegos', 'calatias'].forEach(function (q) {
      LC[q] = renglonesPx('Su costumbre: ' + minus(PUEB[q].costumbre), cw - 24, fs, 600); nC = Math.max(nC, LC[q].length);
      LA[q] = renglonesPx(txtResp(q), cw - 24, fs, 700);
      nA = Math.max(nA, LA[q].length, renglonesPx('Respuesta: ' + minus(PUEB[q].resp), cw - 24, fs, 700).length, renglonesPx('Respuesta: (Darío aún no les pregunta)', cw - 24, fs, 700).length);
    });
    var hc = 22 + (nC + nA) * lh + 16, yR = m ? [by1 + 42, by1 + 42 + hc + 12] : [252, 252];
    ['griegos', 'calatias'].forEach(function (q, i) {
      var p = PUEB[q], o = '<g data-id="' + q + '">', r = m ? 12 : 13, yh = m ? yR[i] + Math.round(hc / 2) - 20 : 188, al = m ? 30 : 34;
      (m ? [34, 74, 114] : (i ? [510, 570, 630] : [90, 150, 210])).forEach(function (x) { o += persona(x, yh, r, p.cab, p.k, al); });
      var x0 = m ? 144 : (i ? 444 : 24), y0 = yR[i];
      o += '<rect x="' + x0 + '" y="' + y0 + '" width="' + cw + '" height="' + hc + '" rx="10" fill="' + p.pa + '" stroke="' + p.k + '" stroke-width="' + (q === DA.pueblo ? 3.5 : 2) + '"/>';
      o += T(x0 + 12, y0 + 22, p.Nombre, { s: m ? 16 : 15, c: p.tx, a: 'start' });
      LC[q].forEach(function (l, j) { o += T(x0 + 12, y0 + 22 + (j + 1) * lh, l, { s: fs, w: 600, c: '#1E293B', a: 'start' }); });
      LA[q].forEach(function (l, j) { o += T(x0 + 12, y0 + 26 + (nC + j + 1) * lh, l, { s: fs, w: 700, c: DA.reg[q].length ? ROJO : '#475569', a: 'start' }); });
      s += o + '</g>';
    });
    /* franja del resultado (en rojo cuando ya se preguntó a los dos pueblos) */
    var F = franjaDa(), sx = m ? 14 : 20, sw = W - 2 * sx, fl = renglonesPx(F.t, sw - 28, 15, F.rojo ? 700 : 600), ys = (m ? yR[1] : yR[0]) + hc + 14, hs = 18 + fl.length * 20;
    s += '<rect x="' + sx + '" y="' + ys + '" width="' + sw + '" height="' + hs + '" rx="10" fill="' + (F.rojo ? '#FDEAEA' : '#F1F5F9') + '" stroke="' + (F.rojo ? '#E03131' : '#94A3B8') + '" stroke-width="2"/>';
    fl.forEach(function (l, i) { s += T(W / 2, ys + 24 + i * 20, l, { s: 15, w: F.rojo ? 700 : 600, c: F.rojo ? ROJO : '#334155' }); });
    var H = ys + hs + 10;
    var al = 'Darío pregunta a ' + PUEB[DA.pueblo].nombre + ': ' + preguntaDa() + ' Los griegos queman los cuerpos de sus padres muertos; ' + txtResp('griegos') + '. Los calatias los comen; ' + txtResp('calatias') + '. ' + F.t;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: una plaza con Darío en su estrado y los dos pueblos en sus tarimas; las monedas del precio se apilan junto
     al pueblo al que pregunta, y un letrero «NO» aparece frente a él cuando responde */
  function escenaDario(esc, M, api) {
    var m = !!(api && api.movil), RGB = M.color.rgb, d = {};
    var xG = m ? -1.55 : -2.3, xC = -xG, zP = 0.45, zD = -1.2, wT = m ? 1.6 : 2.0, dP = m ? 0.45 : 0.6;
    d.m = m; d.xG = xG; d.xC = xC; d.zP = zP;
    esc.agrega(M.caja(m ? 5.0 : 7.4, 0.04, 4.0, { color: '#F5F5F4', arista: '#D6D3D1', pos: [0, -0.02, -0.2], selec: false, capa: -2 }));
    d.dario = M.grupo([
      M.caja(1.5, 0.3, 1.0, { color: '#EDE9FE', arista: KD, pos: [0, 0.15, 0] }),
      M.cilindro(0.27, 0.22, 0.9, 16, { color: '#A78BFA', arista: '#5B21B6', pos: [0, 0.75, 0] }),
      M.esfera(0.2, 10, 14, { color: '#DDD6FE', arista: '#5B21B6', pos: [0, 1.42, 0] }),
      M.cilindro(0.17, 0.21, 0.16, 12, { color: '#FBBF24', arista: '#B45309', pos: [0, 1.62, 0] })
    ], { id: 'dario', pos: [0, 0, zD] });
    function pueblo(q, x) {
      var p = PUEB[q], hijos = [M.caja(wT, 0.12, 1.1, { color: p.pa, arista: p.k, pos: [0, 0.06, 0] })];
      [-dP, 0, dP].forEach(function (dx, i) {
        var h = 0.72, z = i === 1 ? -0.18 : 0.1;
        hijos.push(M.cilindro(0.2, 0.16, h, 14, { color: p.cu, arista: p.k, pos: [dx, 0.12 + h / 2, z] }), M.esfera(0.16, 10, 12, { color: p.cab, arista: p.k, pos: [dx, 0.12 + h + 0.18, z] }));
      });
      return M.grupo(hijos, { id: q, pos: [x, 0, zP] });
    }
    d.griegos = pueblo('griegos', xG); d.calatias = pueblo('calatias', xC);
    esc.agrega(d.dario, d.griegos, d.calatias);
    /* monedas: dos pilas de cinco del lado de Darío, junto al pueblo al que pregunta */
    d.monedas = [];
    for (var k = 0; k < 10; k++) { var mo = M.cilindro(0.17, 0.17, 0.055, 18, { id: 'precio', color: '#FBBF24', arista: '#B45309', visible: false }); esc.agrega(mo); d.monedas.push(mo); }
    d.lugarMoneda = function (k, q) {
      var sx = q === 'griegos' ? 1 : -1, x0 = (q === 'griegos' ? xG : xC) + sx * (wT / 2 + 0.32);
      return [x0 + sx * Math.floor(k / 5) * 0.4, 0.0275 + (k % 5) * 0.06, zP - 0.3];
    };
    /* letrero «NO», en el piso frente al pueblo que responde (el poste arranca del suelo) */
    d.no = M.grupo([
      M.cilindro(0.03, 0.03, 0.62, 8, { color: '#78716C', pos: [0, 0.31, 0] }),
      M.caja(0.64, 0.34, 0.05, { color: '#DC2626', arista: '#7F1D1D', pos: [0, 0.74, 0], textos: [null, null, null, null, 'NO', null], textoColor: '#FFFFFF', textoAlto: 0.22 })
    ], { id: 'griegos', pos: [xG, 0, zP + 0.72], visible: false });
    esc.agrega(d.no);
    d.etqD = M.etiqueta([0, 1.98, zD], 'Darío', { id: 'dario', etqColor: RGB(KD), etqTexto: '#5B21B6' });
    d.etqG = M.etiqueta([xG, 1.5, zP], 'Los griegos', { id: 'griegos', etqColor: RGB(KG), etqTexto: '#1E40AF' });
    d.etqC = M.etiqueta([xC, 1.5, zP], 'Los calatias', { id: 'calatias', etqColor: RGB(KC), etqTexto: '#92400E' });
    d.etqP = M.etiqueta([0, 0, 0], '', { id: 'precio', etqColor: RGB(KP), etqTexto: '#854D0E' });
    esc.agrega(d.etqD, d.etqG, d.etqC, d.etqP);
    d.fija = function (anima) {
      var ms = anima && !RMQ ? 450 : 0, q = DA.pueblo, n = MON[DA.oro];
      d.monedas.forEach(function (mo, k) {
        if (k >= n) { mo.visible = false; return; }
        var p = d.lugarMoneda(k, q);
        if (!mo.visible || mo._pu !== q) { mo.visible = true; mo._pu = q; mo.pos = [p[0], p[1] + (ms ? 0.9 : 0), p[2]]; }
        esc.anima(mo, { pos: p }, Math.abs(mo.pos[1] - p[1]) < 1e-9 ? 0 : ms);
      });
      var tope = d.lugarMoneda(Math.min(n, 5) - 1, q), sx = q === 'griegos' ? 1 : -1;
      d.etqP.texto = mayus(OROS[DA.oro]);
      esc.anima(d.etqP, { pos: [tope[0] + (n > 5 ? sx * 0.2 : 0), tope[1] + 0.09, tope[2]] }, 0);
      d.no.visible = respondida(); d.no.id = q;
      esc.anima(d.no, { pos: [q === 'griegos' ? xG : xC, 0, zP + 0.72] }, 0);
      esc._registra(); esc.pide();
    };
    d.fija(false);
    esc.datos = d;
  }
  function selFig(id, api) { if (api.esc) api.esc.pide(); }
  var CONCL = [
    { t: 'Que las costumbres difieren entre pueblos y que cada uno prefiere la suya.', ok: true, por: 'Es lo que el relato muestra: un hecho. Gowans (SEP) llama <b>relativismo descriptivo</b> a esta tesis empírica sobre la diversidad y el desacuerdo morales.' },
    { t: 'Que ninguna costumbre puede ser mejor que otra.', ok: false, por: 'Eso ya es una tesis sobre la verdad de los juicios morales (relativismo metaético). Según Gowans, el relativismo descriptivo no basta para establecerla.' },
    { t: 'Que debemos tolerar todas las costumbres.', ok: false, por: 'Es una tesis normativa sobre lo que debemos hacer. Gowans: el hecho del desacuerdo, por sí solo, no implica nada sobre cómo actuar.' },
    { t: 'Que los griegos tenían razón y los calatias no.', ok: false, por: 'El relato no lo dice: cada pueblo piensa que sus propias costumbres son, con mucho, las mejores (III 38).' }
  ];
  function calculoDa() {
    var P = PUEB[DA.pueblo], o = '<ol class="fil-pasos2">', n = DA.reg.griegos.length + DA.reg.calatias.length;
    o += '<li data-k="d"><b>Datos.</b> <span style="color:' + P.tx + ';font-weight:700">' + P.Nombre + '</span> ' + minus(P.costumbre) + ' Darío ofrece <b style="color:#854D0E">' + OROS[DA.oro] + '</b> ' + P.ofrece + '.</li>';
    o += '<li data-k="f"><b>Lo que quiere mostrar Heródoto.</b> «Todos piensan que sus propias costumbres son, con mucho, las mejores» (III 38).</li>';
    o += '<li data-k="c"><b>Registro de preguntas.</b> ' + ['griegos', 'calatias'].map(function (q) {
      var p = PUEB[q], r = DA.reg[q];
      return '<span class="fil-nw" style="color:' + p.tx + ';font-weight:700">' + p.Nombre + ':</span> ' + (r.length ? r.map(function (x) { return '<span class="fil-nw">' + OROS[x] + ' → <b>no</b></span>'; }).join(', ') : '<span class="fil-di__na">sin preguntar</span>');
    }).join(' · ') + '</li>';
    o += '<li data-k="v"><b>Comprueba.</b> ' + (n ? 'Respuestas «sí»: <b>0 de ' + n + '</b>; ningún precio cambió la respuesta.' : 'Aún no hay respuestas.') + '</li>';
    o += '<li data-k="r"><b>Resultado.</b> ' + (ambos() ? '<span class="fil-fr__res">Ningún precio cambia la respuesta: cada pueblo prefiere su propia costumbre. «La costumbre es reina de todo» (Píndaro, citado por Heródoto).</span>' : (n ? 'Pregunta también a ' + PUEB[DA.reg.griegos.length ? 'calatias' : 'griegos'].nombre + ' para comparar.' : 'Haz la primera pregunta.')) + '</li>';
    return o + '</ol>';
  }
  function labDario(el) {
    el.innerHTML = '<div class="fil-da"><div class="fil-ln__rs" role="group" aria-label="¿A quién pregunta Darío?">' +
      ['griegos', 'calatias'].map(function (q) { return '<button type="button" class="btn-lab btn-lab--sec" data-pu="' + q + '" aria-pressed="false" style="--c:' + PUEB[q].k + '">Preguntar a ' + PUEB[q].nombre + '</button>'; }).join('') + '</div>' +
      '<label class="fil-vo__r" style="--k:' + KP + '"><span class="fil-vo__d">Oro que ofrece Darío</span><output data-o="oro"></output><input type="range" min="0" max="5" step="1" data-v="oro" aria-label="Oro que ofrece Darío"></label>' +
      '<p class="fil-da__q" aria-live="polite"></p>' +
      '<div class="fil-pi__acc"><button type="button" class="btn-lab" data-a="preg">Preguntar</button><button type="button" class="btn-lab btn-lab--sec" data-a="reset">Reiniciar</button></div>' +
      '<div class="fil-da__calc" aria-live="polite"></div>' +
      '<div class="fil-da__fin" hidden><p class="fil-da__ft"><b>¿Qué se sigue del relato?</b> Elige la conclusión que de verdad se sigue de él.</p><div class="fil-da__ops" role="group" aria-label="¿Qué se sigue del relato?">' +
      CONCL.map(function (c, i) { return '<button type="button" class="fil-pi__op" data-c="' + i + '" style="--k:' + KD + '">' + c.t + '</button>'; }).join('') + '</div><div class="fil-pi__fb" aria-live="polite"></div></div></div>';
    var out = el.querySelector('[data-o="oro"]'), rng = el.querySelector('[data-v="oro"]'), q = el.querySelector('.fil-da__q'), calc = el.querySelector('.fil-da__calc'), fin = el.querySelector('.fil-da__fin'), fb = fin.querySelector('.fil-pi__fb');
    function pinta() {
      [].forEach.call(el.querySelectorAll('[data-pu]'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-pu') === DA.pueblo ? 'true' : 'false'); });
      rng.value = String(DA.oro); out.textContent = OROS[DA.oro];
      q.innerHTML = '<b style="color:#5B21B6">Darío</b> pregunta a <b style="color:' + PUEB[DA.pueblo].tx + '">' + PUEB[DA.pueblo].nombre + '</b>: «' + preguntaDa() + '»' +
        (respondida() ? ' <b class="fil-fr__res">' + PUEB[DA.pueblo].resp + '</b>' : '');
      calc.innerHTML = calculoDa();
      var hay = ambos(); fin.hidden = !hay;
      [].forEach.call(fin.querySelectorAll('[data-c]'), function (b) {
        var i = +b.getAttribute('data-c'), bien = DA.concl === i, mal = DA.intC.indexOf(i) >= 0;
        b.classList.toggle('bien', bien); b.classList.toggle('mal', mal); b.setAttribute('aria-pressed', bien || mal ? 'true' : 'false'); b.disabled = DA.concl != null;
      });
      if (!hay) fb.innerHTML = '';
    }
    function aplica(anima) {
      var api = FIL.figs.dario;
      if (api) { if (api.redibuja2d) api.redibuja2d(); if (api.esc && api.esc.datos) api.esc.datos.fija(anima !== false); }
      pinta();
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-pu')) { DA.pueblo = b.getAttribute('data-pu'); aplica(); }
      else if (b.getAttribute('data-a') === 'preg') {
        var r = DA.reg[DA.pueblo]; if (r.indexOf(DA.oro) < 0) r.push(DA.oro);
        DA.ultima = { pueblo: DA.pueblo, oro: DA.oro }; aplica();
        if (FIL.figs.dario && FIL.figs.dario.selecciona) FIL.figs.dario.selecciona(DA.pueblo);
      } else if (b.getAttribute('data-a') === 'reset') { DA.pueblo = 'griegos'; DA.oro = 2; DA.reg = { griegos: [], calatias: [] }; DA.ultima = null; DA.concl = null; DA.intC = []; fb.innerHTML = ''; aplica(); }
      else if (b.hasAttribute('data-c')) {
        var i = +b.getAttribute('data-c'), c = CONCL[i]; if (DA.concl != null) return;
        if (c.ok) { DA.concl = i; fb.innerHTML = '<b class="fil-ok">✓ Correcto.</b> ' + c.por; }
        else { if (DA.intC.indexOf(i) < 0) DA.intC.push(i); fb.innerHTML = '<b class="fil-no">✗ Aún no.</b> ' + c.por; }
        pinta();
      }
    });
    rng.addEventListener('input', function () { DA.oro = +rng.value; aplica(); });
    FIL.labs = FIL.labs || {};
    FIL.labs.dario = { estado: DA, oros: OROS, monedas: MON, pueblos: PUEB, conclusiones: CONCL, pregunta: preguntaDa, franja: franjaDa, respondida: respondida, ambos: ambos, aplica: aplica, pinta: pinta, calculo: calculoDa };
    pinta();
  }
  var DAR = [
    { id: 'griegos', nombre: 'Los griegos', color: KG, info: '<p>Su costumbre: quemar los cuerpos de sus padres muertos («como era costumbre entre los griegos», IEP). Darío les preguntó por cuánto dinero comerían a sus padres al morir: respondieron que por ningún precio lo harían (III 38).</p>' },
    { id: 'calatias', nombre: 'Los calatias', color: KC, info: '<p>Un pueblo de la India («indios titulados calatias», en la traducción de Pou) cuya costumbre era comer los cuerpos de sus padres muertos. Cuando Darío les preguntó por cuánto permitirían que los quemaran, gritaron y le pidieron que no dijera tal cosa.</p>' },
    { id: 'dario', nombre: 'Darío', color: KD, info: '<p>Rey de los persas. Según Heródoto, llamó primero a unos griegos de su corte y después a unos calatias, en presencia de los griegos y con un intérprete, para preguntar a cada pueblo por la costumbre del otro.</p>' },
    { id: 'precio', nombre: 'El precio', color: KP, info: '<p>El oro que ofrece Darío. En el relato, ningún precio cambia la respuesta: «por ningún precio» (Macaulay), «por todo el oro del mundo» (Pou). Las cantidades del laboratorio son un recurso de esta página.</p>' }
  ];

  /* ---------- Clasificador: ¿qué tesis es? ---------- */
  var CATS_REL = [{ id: 'desc', nombre: 'Relativismo descriptivo', color: '#0F766E' }, { id: 'meta', nombre: 'Relativismo metaético', color: '#6D28D9' }, { id: 'tol', nombre: 'Tolerancia (normativa)', color: '#B45309' }, { id: 'plu', nombre: 'Pluralismo de valores', color: '#1D4ED8' }];

  FIL.pagina({
    area: 'FIL', color: '#9A4A00',
    hero: { pregunta: '¿Por qué hay varias respuestas a «qué debo hacer», y qué se sigue de que haya muchas morales?', deco: ['ἀρετή', 'δέον', 'utilidad', '♡', 'νόμος', '¿?', '≠', '∴'] },
    secciones: [
      {
        id: 'posturas', nav: '1. Cuatro posturas', apr: 1, titulo: 'Cuatro posturas ante la misma acción', color: '#9A4A00',
        bloques: [
          { t: 'p', h: ['La segunda temática del programa es «Posturas éticas y pluralidad de morales», y sirve al mismo aprendizaje que la primera: «Examina problemas éticos y morales planteados desde diversas tradiciones filosóficas mediante el diálogo reflexivo».', 'La ética normativa pregunta qué hace correcta una acción, y no hay una sola respuesta. Según la <i>Stanford Encyclopedia of Philosophy</i>, hay tres grandes enfoques: el que destaca las virtudes o el carácter moral (<b>ética de la virtud</b>), el que destaca los deberes o las reglas (<b>deontología</b>) y el que destaca las consecuencias de las acciones (<b>consecuencialismo</b>). Para distinguirlos, la SEP los pone frente a una misma acción:'] },
          { t: 'cita', txt: 'Supongamos que es obvio que hay que ayudar a alguien que lo necesita. Quien es utilitarista señalará que las consecuencias de hacerlo maximizarán el bienestar; quien es deontologista, que al hacerlo quien actúa obrará conforme a una regla moral como «Haz a los demás lo que quieras que te hagan»; y quien defiende la ética de la virtud, que ayudar a esa persona sería caritativo o benevolente.', autor: 'R. Hursthouse y G. Pettigrove', obra: 'Stanford Encyclopedia of Philosophy', ref: '«Virtue Ethics» (2003; rev. 2026)', nota: 'Traducción propia del inglés. El original dice «a utilitarian», «a deontologist» y «a virtue ethicist»; aquí se dice «quien es…».' },
          { t: 'p', h: ['Las tres posturas pueden estar de acuerdo en <b>qué</b> hacer (ayudar) y diferir en <b>por qué</b>. Además, la SEP aclara que no es que solo la ética de la virtud atienda a las virtudes, ni solo el consecuencialismo a las consecuencias o la deontología a las reglas: «cualquier teoría normativa plausible tendrá algo que decir sobre las tres» (traducción propia). Lo que cambia es qué ponen en el centro.', 'A esas tres miradas, esta página agrega una cuarta que la <i>Internet Encyclopedia of Philosophy</i> presenta como una teoría ética normativa: la <b>ética del cuidado</b> (M. Sander-Staudt, «Care Ethics»).'] },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '★', tit: 'Ética de la virtud', tag: 'Mira el carácter', color: '#B45309', h: '«Una virtud es un rasgo de carácter excelente» (SEP). La pregunta es qué haría una persona virtuosa: ayudar sería caritativo o benevolente.' },
            { ico: '§', tit: 'Deontología', tag: 'Mira la regla', color: '#1D4ED8', h: 'Del griego <i>déon</i>, deber. Algunas elecciones no pueden justificarse por sus efectos: lo correcto tiene prioridad sobre lo bueno (L. Alexander y M. Moore, SEP).' },
            { ico: '♡', tit: 'Ética del cuidado', tag: 'Mira la relación', color: '#BE185D', h: 'Destaca el valor moral de las relaciones y de la dependencia en la vida humana (IEP). Ayudar es atender la necesidad de alguien con quien tenemos un vínculo.' },
            { ico: '+', tit: 'Consecuencialismo', tag: 'Mira las consecuencias', color: '#0F766E', h: 'Las propiedades morales dependen solo de las consecuencias (W. Sinnott-Armstrong, SEP). Ayudar es correcto porque produce el mayor bienestar.' }
          ] },
          { t: 'p', h: 'En la figura, cada postura mira una parte distinta de la escena: la estrella de quien actúa, el rollo de la regla, el hilo de la relación o el bienestar («+») de cada persona afectada. Elige una postura en el dibujo o en la lista; con el interruptor <b>2D | 3D</b> cambias a un modelo que puedes girar.' },
          { t: 'fig', cfg: { id: 'posturas', titulo: '¿Hacia dónde mira cada postura?', desc: 'Una misma acción, ayudar a alguien que lo necesita: la ética de la virtud mira el carácter de quien actúa, la deontología la regla, la ética del cuidado la relación y el consecuencialismo las consecuencias para las personas afectadas.', items: POST.map(function (p) { return { id: p.id, nombre: p.nombre, color: p.k, info: p.info }; }), svg: svgPosturas, escena: escenaPosturas, alSeleccionar: selPost,
            vista: { yaw: 0.3, pitch: 0.42, dist: 9.6, objetivo: [0.2, 0.75, 0.25], distMovil: 7.6, pitchMovil: 0.48, objetivoMovil: [0.2, 0.75, 0.2], autoGiro: 0, aspecto: 0.56, aspectoTableta: 0.6, aspectoMovil: 0.95 },
            pie: 'Las tres primeras miradas siguen el ejemplo de R. Hursthouse y G. Pettigrove («Virtue Ethics», SEP); la del cuidado se agrega a partir de M. Sander-Staudt («Care Ethics», IEP). En 3D, el aro dorado marca la parte de la escena que mira la postura elegida, y cada esfera es una razón del laboratorio.' } },
          { t: 'lab', tit: 'Laboratorio: ¿qué postura da esta razón?', h: 'Lee la razón y elige la postura que la daría. Si aciertas, su ficha aparece en la caja de la postura, en 2D y en 3D. Se cuentan los aciertos al primer intento.', init: labPosturas }
        ]
      },
      {
        id: 'razones', nav: '2. Las razones', apr: 1, titulo: 'Las razones de cada postura', color: '#1D4ED8',
        bloques: [
          { t: 'h', h: 'La virtud: Aristóteles' },
          { t: 'p', h: 'La ética de la virtud usa tres conceptos que vienen de la filosofía griega: <i>areté</i> (excelencia o virtud), <i>phrónesis</i> (sabiduría práctica o moral) y <i>eudaimonía</i> (que suele traducirse como felicidad o florecimiento) (SEP). Para Aristóteles, el bien humano es una actividad, y no se logra en un momento:' },
          { t: 'cita', txt: '…el bien humano resulta ser una actividad del alma conforme a la virtud y, si las virtudes son varias, conforme a la mejor y más completa. Pero hay que añadir: «en una vida completa». Porque una golondrina no hace verano, ni tampoco un solo día; y así, un solo día o un tiempo breve no hacen a nadie dichoso ni feliz.', autor: 'Aristóteles', obra: 'Ética nicomáquea', ref: 'I 7, 1098a16-20', nota: 'Versión en español a partir de la traducción inglesa de W. D. Ross (The Internet Classics Archive, MIT); en español: Gredos, 2014 (edición del programa).' },
          { t: 'cita', txt: 'La virtud es, entonces, un estado del carácter relacionado con la elección, que consiste en un término medio relativo a nosotros, determinado por un principio racional: el principio con el que lo determinaría quien tiene sabiduría práctica. Es un medio entre dos vicios, uno por exceso y otro por defecto.', autor: 'Aristóteles', obra: 'Ética nicomáquea', ref: 'II 6, 1106b36-1107a3', nota: 'Versión en español a partir de la traducción inglesa de W. D. Ross (MIT).' },
          { t: 'tabla', cab: ['Ámbito', 'Vicio por defecto', 'Término medio (virtud)', 'Vicio por exceso'], filas: [
            ['Temor y confianza', 'Cobardía (le falta confianza)', '<b>Valentía</b>', 'Temeridad (le sobra confianza)'],
            ['Placeres', 'Insensibilidad', '<b>Templanza</b>', 'Desenfreno'],
            ['Dar y recibir dinero', 'Tacañería', '<b>Liberalidad</b>', 'Prodigalidad']
          ], pie: 'Ejemplos del propio Aristóteles (<i>Ética nicomáquea</i> II 7; trad. de Ross). Él mismo advierte que a quien le faltan placeres casi no se le encuentra, y que por eso «insensible» es un nombre que propone.' },
          { t: 'h', h: 'El deber: Kant' },
          { t: 'p', h: 'Immanuel Kant (1724-1804) publicó en 1785 la <i>Fundamentación de la metafísica de las costumbres</i>; el programa la recomienda en la edición de Ariel (1996). Una <b>máxima</b> es «el principio subjetivo del querer»: la regla que alguien se da para actuar. El <b>imperativo categórico</b> pide examinarla así:' },
          { t: 'cita', txt: 'Obra solo según aquella máxima por la cual puedas querer, al mismo tiempo, que se convierta en ley universal.', autor: 'Immanuel Kant', obra: 'Fundamentación de la metafísica de las costumbres', ref: 'II, 4:421 (1785)', nota: 'Versión en español a partir de la traducción inglesa de T. K. Abbott (Project Gutenberg).' },
          { t: 'p', h: ['Kant pone el ejemplo de alguien que necesita dinero y sabe que no podrá pagar, pero también que nadie le prestará si no promete pagar en un plazo fijo (4:422). Su prueba tiene cuatro pasos:', '<ol class="fil-di__rasgos"><li style="--k:#1D4ED8">La máxima: «cuando crea que necesito dinero, lo pediré prestado y prometeré pagarlo, aunque sepa que nunca podré hacerlo».</li><li style="--k:#6D28D9">Universalízala: ¿qué pasaría si todos, al verse en apuros, pudieran prometer lo que quisieran con la intención de no cumplir?</li><li style="--k:#AD3A0B">La máxima se contradice: la promesa misma se volvería imposible, porque nadie creería que se le promete algo y todos se reirían de esas palabras como de vanos pretextos.</li><li style="--k:#C92A2A">Conclusión: no se puede querer esa máxima como ley universal; hacer una promesa falsa es contrario al deber.</li></ol>'] },
          { t: 'cita', txt: 'Obra de tal modo que trates a la humanidad, tanto en tu persona como en la de cualquier otro, siempre al mismo tiempo como un fin y nunca solamente como un medio.', autor: 'Immanuel Kant', obra: 'Fundamentación de la metafísica de las costumbres', ref: 'II, 4:429 (1785)', nota: 'Versión en español a partir de la traducción inglesa de T. K. Abbott (Project Gutenberg).' },
          { t: 'h', h: 'Las consecuencias: Mill' },
          { t: 'p', h: 'Para el consecuencialismo, lo correcto depende de las consecuencias. Su forma clásica es el utilitarismo; John Stuart Mill lo expuso en <i>El utilitarismo</i>, publicado como artículos en 1861 y como libro en 1863:' },
          { t: 'cita', txt: 'El credo que acepta como fundamento de la moral la Utilidad, o Principio de la Mayor Felicidad, sostiene que las acciones son correctas en la medida en que tienden a promover la felicidad, e incorrectas en la medida en que tienden a producir lo contrario de la felicidad. Por felicidad se entiende el placer y la ausencia de dolor; por infelicidad, el dolor y la privación del placer.', autor: 'John Stuart Mill', obra: 'El utilitarismo', ref: 'cap. 2 (1861)', nota: 'Traducción propia del inglés (Project Gutenberg).' },
          { t: 'p', h: ['Mill distingue placeres de distinta calidad: «Es mejor ser un ser humano insatisfecho que un cerdo satisfecho; mejor ser Sócrates insatisfecho que un necio satisfecho». Y aclara que la felicidad que cuenta «no es la felicidad propia de quien actúa, sino la de todos los afectados»: entre la suya y la de los demás, quien actúa debe ser tan estrictamente imparcial como «un espectador desinteresado y benevolente».', 'Por eso afirma que en la regla de oro, «hacer como querrías que te hicieran», se lee «el espíritu completo de la ética de la utilidad» (cap. 2; traducción propia). La misma regla que la SEP usa como ejemplo de deontología la reclama Mill para el utilitarismo: lo que cambia no es la regla, sino la razón para seguirla.'] },
          { t: 'h', h: 'El cuidado: Gilligan, Noddings y Tronto' },
          { t: 'p', h: ['La ética del cuidado destaca el valor moral de las relaciones y de la dependencia en la vida humana; «cuidar» implica mantener nuestro mundo y atender las necesidades propias y de los demás (M. Sander-Staudt, IEP). Su surgimiento como teoría se atribuye sobre todo a Carol Gilligan, desde la psicología (<i>In a Different Voice</i>, 1982), y a Nel Noddings (1929-2022), desde la filosofía (<i>Caring</i>, 1984).', 'Gilligan criticó el modelo de desarrollo moral de Lawrence Kohlberg, su mentor, por su sesgo de género, y escuchó, además de la voz de la justicia, una «voz diferente»: la del cuidado. Noddings distinguió en la relación de cuidado a quien cuida y a quien recibe el cuidado, y sostuvo que las dos partes tienen alguna obligación recíproca, aunque no de la misma manera (IEP).'] },
          { t: 'cita', txt: '[El cuidado es] una especie de actividad que incluye todo lo que hacemos para mantener, contener y reparar nuestro «mundo», de modo que podamos vivir en él lo mejor posible. Ese mundo incluye nuestros cuerpos, a nosotros mismos y nuestro entorno.', autor: 'Berenice Fisher y Joan Tronto', obra: 'Circles of Care', ref: '«Toward a Feminist Theory of Caring» (1990)', nota: 'Citada por M. Sander-Staudt en la IEP («Care Ethics»); traducción propia. La IEP escribe «Bernice Fischer»; el nombre de la coautora es Berenice Fisher (SUNY Press, 1990, pp. 36-54).' },
          { t: 'p', h: 'Tronto distingue en el cuidado cuatro elementos, que pueden entenderse a la vez como etapas, disposiciones virtuosas o metas (IEP; traducción propia):' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '1', tit: 'Atención', tag: 'Tronto, 1994', color: '#BE185D', h: 'La disposición a darse cuenta de una necesidad.' },
            { ico: '2', tit: 'Responsabilidad', tag: 'Tronto, 1994', color: '#9D174D', h: 'La disposición a responder y a hacerse cargo de la necesidad.' },
            { ico: '3', tit: 'Competencia', tag: 'Tronto, 1994', color: '#7E22CE', h: 'La habilidad de dar un cuidado bueno y exitoso.' },
            { ico: '4', tit: 'Capacidad de respuesta', tag: 'Tronto, 1994', color: '#6D28D9', h: 'Considerar la posición de los demás como ellos la ven, y reconocer que en el cuidado puede haber abusos.' }
          ] },
          { t: 'dialogo', tit: 'Cuatro voces ante una promesa (modelo de esta página)', lineas: [
            ['Quien modera', 'Prometiste ayudar a alguien a estudiar el sábado para un examen. Ese día, un familiar que depende de ti se enferma. ¿Qué haces?'],
            ['Deber', 'Una promesa obliga. ¿Podría querer como ley universal «rompo mis promesas cuando surge algo»? No. Pero sí puedo avisar y proponer cómo cumplir.'],
            ['Consecuencias', 'Comparemos los resultados para todas las personas afectadas, contando a cada una por igual. Si avisas a tiempo, la otra persona puede buscar otra ayuda y el daño total es menor.'],
            ['Virtud', '¿Qué haría una persona generosa y con sabiduría práctica? Avisar a tiempo y ofrecer otro día: ni descuidar la promesa ni descuidar a su familiar.'],
            ['Cuidado', 'Mira las relaciones: tu familiar depende de ti ahora, y la otra persona confía en ti. Atiende la necesidad más urgente sin romper el vínculo: avisa y explica.'],
            ['Quien modera', 'Las cuatro voces llegan a «avisar a tiempo», pero por razones distintas. Eso es examinar un problema moral desde varias posturas.']
          ], ref: 'Diálogo de práctica de esta página: cada voz resume una postura a partir de las fuentes de la sección. Los papeles no tienen nombre a propósito.' }
        ]
      },
      {
        id: 'pluralidad', nav: '3. Muchas morales', apr: 1, titulo: 'La pluralidad de morales', color: '#0F766E',
        bloques: [
          { t: 'p', h: 'Además de varias posturas éticas, hay muchas morales: cada sociedad y cada época tienen sus propias costumbres y normas. En el siglo V a. C., el historiador Heródoto (hacia 484-425 a. C.) contó esta escena en su <i>Historia</i>:' },
          { t: 'cita', txt: 'En cierta ocasión hizo llamar Darío a unos griegos, sus vasallos, que cerca de sí tenía, y habiendo comparecido luego, les hace esta pregunta: «¿Cuánto dinero querían por comerse a sus padres al acabar de morir?». Respondiéronle luego que por todo el oro del mundo no lo harían. Llama inmediatamente después a unos indios titulados calatias, entre los cuales es uso común comer el cadáver de sus propios padres: estaban allí presentes los griegos, a quienes un intérprete declaraba lo que se decía: venidos los indios, les pregunta Darío cuánto querían por permitir que se quemaran los cadáveres de sus padres; y ellos luego le suplicaron a gritos que no dijera por los dioses tal blasfemia.', autor: 'Heródoto', obra: 'Historia', ref: 'III 38 (hacia 440 a. C.)', nota: 'Traducción de Bartolomé Pou (Madrid, 1878; Project Gutenberg). En la traducción inglesa de G. C. Macaulay, los griegos responden que «por ningún precio» lo harían.' },
          { t: 'p', h: 'Antes del relato, Heródoto explica su sentido: si se pidiera a todos los seres humanos elegir las mejores costumbres de entre todas las que hay, cada pueblo, después de examinarlas, elegiría las suyas; «así, todos piensan que sus propias costumbres son, con mucho, las mejores» (trad. de Macaulay; traducción propia). Y termina citando al poeta Píndaro: «la costumbre es reina de todo».' },
          { t: 'nota', k: 'tip', h: '<b><i>Nómos</i> (νόμος)</b> significa a la vez ley y costumbre. Macaulay traduce el verso de Píndaro como «of all things law is king» (la ley es reina de todo), y la IEP, como «custom is lord of all» (la costumbre es señora de todo); Pou dice que Píndaro hizo «a la costumbre árbitra y déspota de la vida». En una nota, Macaulay advierte que en el fragmento de Píndaro <i>nómos</i> es más bien la ley natural por la que los fuertes se imponen a los débiles.' },
          { t: 'p', h: 'En la figura, Darío hace su pregunta. El laboratorio te deja elegir a qué pueblo pregunta y cuánto oro ofrece; las cantidades son un recurso de esta página, porque el relato dice «por ningún precio».' },
          { t: 'fig', cfg: { id: 'dario', titulo: 'La pregunta de Darío', desc: 'Darío, rey de los persas, pregunta a los griegos, que queman los cuerpos de sus padres muertos, y a los calatias, que los comen, por cuánto oro seguirían la costumbre del otro pueblo. Ningún precio cambia su respuesta (Heródoto, Historia III 38).', items: DAR, svg: svgDario, escena: escenaDario, alSeleccionar: selFig,
            vista: { yaw: 0, pitch: 0.5, dist: 9.2, objetivo: [0, 0.65, -0.15], distMovil: 7.4, pitchMovil: 0.55, objetivoMovil: [0, 0.6, -0.1], autoGiro: 0, aspecto: 0.56, aspectoTableta: 0.6, aspectoMovil: 0.95 },
            pie: 'Heródoto, <i>Historia</i> III 38 (trad. de B. Pou y de G. C. Macaulay). La costumbre griega de quemar los cuerpos la explicita la IEP (E. Westacott). En 3D, las monedas se apilan junto al pueblo al que pregunta Darío, y el letrero «NO» aparece frente a él cuando responde.' } },
          { t: 'lab', tit: 'Laboratorio: ¿cambia la respuesta con el precio?', h: 'Elige a quién pregunta Darío y cuánto oro ofrece, y pulsa «Preguntar». Cuando hayas preguntado a los dos pueblos, decide qué se sigue del relato.', init: labDario },
          { t: 'h', h: 'Las morales cambian con la historia' },
          { t: 'p', h: ['Adolfo Sánchez Vázquez publicó su <i>Ética</i> en 1969. La reseña de la <i>Revista de la Universidad de México</i> (julio de 1969) resume así su idea: la moral «es una forma de la práctica humana, un producto histórico que varía entre época y época, desde la comunidad primitiva hasta la sociedad burguesa».', 'Según la misma reseña, para Sánchez Vázquez el sentimiento moral se encuentra ya en la comunidad primitiva, y la moral individual solo aparece con la división de la sociedad en clases.'] },
          { t: 'p', h: 'Friedrich Nietzsche fue más lejos: antes de aceptar una moral, hay que preguntar de dónde vienen sus valores. En el prólogo de <i>La genealogía de la moral</i> (1887) escribe:' },
          { t: 'cita', txt: '…necesitamos una crítica de los valores morales; hay que poner en duda, por primera vez, el valor de estos valores, y para eso es necesario conocer las condiciones y circunstancias de las que nacieron y en las que se desarrollaron y se deformaron…', autor: 'Friedrich Nietzsche', obra: 'La genealogía de la moral', ref: 'prólogo, §6 (1887)', nota: 'Versión en español a partir de la traducción inglesa de H. B. Samuel (Project Gutenberg); en español: Tecnos, 2003 (edición del programa).' }
        ]
      },
      {
        id: 'relativismo', nav: '4. Relativismo', apr: 1, titulo: '¿Qué se sigue de la diversidad? Relativismo y pluralismo', color: '#6D28D9',
        bloques: [
          { t: 'p', h: 'Que haya muchas morales es un hecho. ¿Qué se sigue de él? Chris Gowans («Moral Relativism», SEP) distingue tres tesis que suelen confundirse (traducción propia):' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '1', tit: 'Relativismo descriptivo', tag: 'Un hecho empírico', color: '#0F766E', h: '«Como cuestión de hecho empírico, hay desacuerdos morales profundos y extendidos entre distintas sociedades», y pesan mucho más que los acuerdos que pueda haber.' },
            { ico: '2', tit: 'Relativismo metaético', tag: 'Una tesis sobre la verdad', color: '#6D28D9', h: 'La verdad o falsedad de los juicios morales, o su justificación, «no es absoluta ni universal, sino relativa a las tradiciones, convicciones o prácticas de un grupo de personas». Así, «la poligamia es moralmente incorrecta» podría ser verdadero para una sociedad y falso para otra.' },
            { ico: '3', tit: 'Tolerancia', tag: 'Una tesis normativa', color: '#B45309', h: '«No debemos interferir con las acciones de personas que se basan en juicios morales que rechazamos, cuando el desacuerdo no se resuelve o no puede resolverse racionalmente». Gowans aclara que no es una forma de relativismo, sino una tesis que a menudo se cree implicada por él.' }
          ] },
          { t: 'p', h: 'Del hecho no se siguen las otras dos. Según Gowans, el relativismo descriptivo «no basta» para establecer el metaético; y el hecho del desacuerdo, «por sí solo, no implica nada» sobre cómo debemos tratar a quienes no están de acuerdo con nosotros. Aunque la idea es popular, «la mayoría de los filósofos cree que es un error» pensar que el relativismo implica la tolerancia (traducción propia).' },
          { t: 'p', h: 'Emrys Westacott («Moral Relativism», IEP) reúne las principales críticas al relativismo moral. Tres de ellas (traducción propia):' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '≈', tit: 'Exagera la diversidad', tag: 'Contra el relativismo descriptivo', color: '#0F766E', h: 'Hay un núcleo de valores compartidos, como la confiabilidad, la amistad y la valentía, y prohibiciones como las del asesinato o el incesto; alguna versión de la regla de oro aparece en casi todas las sociedades. Y algunas diferencias aparentes se explican por las distintas circunstancias de cada sociedad.' },
            { ico: '!', tit: 'Acepta males evidentes', tag: '«La objeción más seria»', color: '#C92A2A', h: 'Si una acción solo es correcta o incorrecta en relación con un punto de vista, se puede justificar casi cualquier cosa: las prácticas de una sociedad esclavista serían correctas según sus propias normas. La objeción pega sobre todo al relativismo normativo, que juzga a cada sociedad solo con sus propias normas.' },
            { ico: '↻', tit: 'Impide la autocrítica', tag: 'Y el progreso moral', color: '#1D4ED8', h: 'Si las normas de una cultura solo pueden juzgarse con esas mismas normas, ¿cómo podrían sus miembros criticarlas y pedir que cambien? Muy relacionada está la objeción de que el relativismo implica que no existe el progreso moral.' }
          ] },
          { t: 'h', h: 'Pluralismo no es relativismo' },
          { t: 'p', h: ['El <b>pluralismo de valores</b> sostiene que hay muchos valores morales distintos, como la felicidad, la libertad o la amistad, que no se reducen a uno solo (E. Mason, «Value Pluralism», SEP). Mason subraya que el pluralismo «no implica relativismo»: la idea no es que todos los valores o sistemas de valores sean igualmente verdaderos. Isaiah Berlin sostuvo que bienes como la libertad y la igualdad entran en conflicto en el nivel fundamental.', 'Sánchez Vázquez también busca superar el relativismo. Según la reseña de 1969, sostiene que solo es posible superarlo si se resuelve el problema de la variedad de los juicios morales y de su diversidad de época en época, y propone cinco criterios de justificación moral: el social, el de la práctica, el lógico, el de la ciencia y el dialéctico.'] },
          { t: 'clasifica', tit: 'Clasifica: ¿qué tesis es?', h: 'Un hecho sobre la diversidad, una tesis sobre la verdad, una tesis sobre lo que debemos hacer o una tesis sobre cuántos valores hay.', cats: CATS_REL, items: [
            { txt: 'Hay desacuerdos morales profundos entre distintas sociedades.', cat: 'desc', por: 'Es un hecho empírico: relativismo descriptivo (Gowans).' },
            { txt: 'Un juicio moral es verdadero o falso solo en relación con las tradiciones de un grupo.', cat: 'meta', por: 'Es una tesis sobre la verdad de los juicios morales: relativismo metaético.' },
            { txt: 'No debemos interferir con prácticas basadas en juicios que rechazamos si el desacuerdo no puede resolverse racionalmente.', cat: 'tol', por: 'Dice lo que debemos hacer: es la tesis normativa de la tolerancia.' },
            { txt: 'La libertad y la igualdad son valores distintos que pueden chocar entre sí.', cat: 'plu', por: 'Hay varios valores que no se reducen a uno: pluralismo de valores (Mason; Berlin).' },
            { txt: 'Los griegos y los calatias tenían costumbres funerarias opuestas.', cat: 'desc', por: 'Describe una diferencia entre pueblos: relativismo descriptivo.' },
            { txt: '«La poligamia es incorrecta» puede ser verdadero para una sociedad y falso para otra.', cat: 'meta', por: 'Es el ejemplo de Gowans para el relativismo metaético.' }
          ] },
          { t: 'dialogo', tit: '¿Todo vale? Un diálogo para practicar (modelo de esta página)', lineas: [
            ['Quien afirma', 'Cada pueblo tiene su moral, como los griegos y los calatias. Entonces ninguna moral es mejor que otra.'],
            ['Quien pregunta', '¿Eso lo muestra el relato de Heródoto, o lo agregas tú? El relato muestra que las costumbres difieren.'],
            ['Quien afirma', 'Muestra que difieren. Pero si difieren, ¿quién decide cuál es mejor?'],
            ['Quien pregunta', 'Que dos pueblos no estén de acuerdo no prueba que ninguno pueda tener mejores razones. ¿Dirías que la esclavitud era correcta en una sociedad esclavista porque sus normas la aprobaban?'],
            ['Quien afirma', 'No. Ahí creo que estaba mal, aunque esa sociedad la aprobara.'],
            ['Quien pregunta', 'Entonces aceptas al menos un criterio que va más allá de cada sociedad. ¿Y el respeto a otras costumbres se sigue del hecho, o es otra tesis?'],
            ['Quien afirma', 'Es otra tesis, la de la tolerancia: hay que defenderla con sus propias razones.']
          ], ref: 'Diálogo de práctica de esta página, a partir de Gowans (SEP) y Westacott (IEP). Los papeles no tienen nombre a propósito.' },
          { t: 'intenta', tit: 'Actividad: Inténtalo tú mismo', h: ['Elige una costumbre que cambie de una sociedad a otra o de una época a otra (por ejemplo, cómo se despide a los muertos o cómo se celebra un compromiso). Descríbela sin juzgarla: eso es relativismo descriptivo.', 'Después pregúntate: ¿se sigue que ninguna es mejor?, ¿se sigue que debemos tolerarlas todas? Da una razón para cada respuesta y revísala con uno de los cinco criterios de Sánchez Vázquez o con una objeción de Westacott.'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Posturas', q: 'En el ejemplo de la SEP (ayudar a alguien que lo necesita), ¿qué razón daría quien es utilitarista?', ops: ['Que ayudar sería caritativo o benevolente', 'Que las consecuencias de ayudar maximizarán el bienestar', 'Que ayudar es obrar conforme a una regla moral', 'Que es un familiar y depende de su cuidado'], ok: 1,
          porOps: ['Esa es la razón de la ética de la virtud: mira el carácter.', 'Exacto: el utilitarismo, una forma de consecuencialismo, mira las consecuencias.', 'Esa es la razón de la deontología: mira la regla.', 'Esa razón mira la relación y la dependencia: ética del cuidado.'],
          pasos: [['Ubica qué pone en el centro cada postura:', 'virtud → carácter; deontología → regla; consecuencialismo → consecuencias; cuidado → relación.'], ['El utilitarismo es consecuencialista:', 'ayudar es correcto porque sus consecuencias maximizan el bienestar (Hursthouse y Pettigrove, SEP).']] },
        { t: 'completa', tema: 'Aristóteles', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'La valentía es el término medio entre la temeridad y la ______.', r: ['cobardia', 'la cobardia'] },
          { l: 'En el dar y recibir dinero, el exceso es la ______ y el defecto, la tacañería.', r: ['prodigalidad', 'la prodigalidad'] },
          { l: '«Una ______ no hace verano» (<i>Ética nicomáquea</i> I 7).', r: ['golondrina'] }
        ], pasos: [['II 7:', 'valentía entre temeridad (exceso de confianza) y cobardía; liberalidad entre prodigalidad (exceso) y tacañería (defecto).'], ['I 7:', 'la felicidad pide una vida completa: «una golondrina no hace verano».']] },
        { t: 'ordena', tema: 'Kant', q: 'Ordena los pasos de la prueba de Kant con la promesa falsa (1 = primero).', mostrar: ['La promesa misma se volvería imposible: nadie creería que se le promete algo', 'Formula la máxima: «pediré prestado y prometeré pagar, aunque sepa que no podré»', 'Concluye: no puedes querer esa máxima como ley universal', 'Imagina que todos, al verse en apuros, prometieran sin intención de cumplir'], orden: [3, 1, 4, 2],
          pasos: [['Orden:', 'máxima → universalízala → la promesa se vuelve imposible → no se puede querer como ley universal (<i>Fundamentación</i>, 4:422).']] },
        { t: 'vf', tema: 'Mill', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'Para Mill, las acciones son correctas en la medida en que tienden a promover la felicidad.', v: true, por: 'Es el Principio de la Mayor Felicidad (cap. 2).' },
          { txt: 'Para Mill, la felicidad que cuenta es solo la de quien actúa.', v: false, por: 'Cuenta la de todos los afectados, con imparcialidad.' },
          { txt: 'Mill sostiene que es mejor ser Sócrates insatisfecho que un necio satisfecho.', v: true, por: 'Así distingue placeres de distinta calidad.' },
          { txt: 'Para Mill, la regla de oro no tiene nada que ver con el utilitarismo.', v: false, por: 'Dice que en ella se lee «el espíritu completo de la ética de la utilidad».' }
        ], pasos: [['Compara con el cap. 2 de <i>El utilitarismo</i>:', 'principio de la mayor felicidad, imparcialidad y calidad de los placeres.']] },
        { t: 'relaciona', tema: 'Cuidado', q: 'Relaciona cada elemento del cuidado (Tronto) con su descripción.', pares: [['Atención', 'Darse cuenta de una necesidad'], ['Responsabilidad', 'Hacerse cargo de atender la necesidad'], ['Competencia', 'Dar un cuidado bueno y exitoso'], ['Capacidad de respuesta', 'Considerar la posición de los demás como ellos la ven']],
          pasos: [['Los cuatro elementos según Tronto (IEP):', 'atención → responsabilidad → competencia → capacidad de respuesta.']] },
        { t: 'opcion', tema: 'Kant', q: 'La fórmula de la humanidad de Kant pide tratar a la humanidad, en tu persona y en la de cualquier otro:', ops: ['Siempre como un medio para la felicidad general', 'Siempre al mismo tiempo como un fin y nunca solamente como un medio', 'Según las costumbres de cada pueblo', 'Según lo que haría una persona generosa'], ok: 1,
          porOps: ['No: usar a alguien solo como medio es justo lo que prohíbe.', 'Exacto (<i>Fundamentación</i>, 4:429).', 'Kant busca un principio que valga para todo ser racional, no una costumbre.', 'Eso sería una razón de la ética de la virtud.'],
          pasos: [['Fuente:', 'Kant, <i>Fundamentación</i> II, 4:429 (trad. de Abbott).'], ['Clave:', '«nunca solamente como un medio»: se puede recibir ayuda de alguien, pero no tratarlo como mero instrumento.']] },
        { t: 'opcion', tema: 'Heródoto', q: 'En el relato de Heródoto, ¿qué respondieron los griegos cuando Darío les preguntó por cuánto comerían a sus padres al morir?', ops: ['Que lo harían por un precio alto', 'Que por ningún precio lo harían', 'Que lo pensarían', 'Que seguirían la costumbre de los calatias'], ok: 1,
          porOps: ['No aceptaron ningún precio.', 'Así lo cuenta Heródoto: «por todo el oro del mundo no lo harían» (trad. de Pou).', 'Respondieron sin dudar.', 'Al contrario: prefirieron su propia costumbre.'],
          pasos: [['Fuente:', 'Heródoto, <i>Historia</i> III 38.'], ['Lo que quiere mostrar:', 'todos piensan que sus propias costumbres son las mejores.']] },
        { t: 'clasifica', tema: 'Relativismo', q: 'Clasifica cada enunciado según la tesis que expresa.', cats: CATS_REL, items: [
          { txt: 'Hay desacuerdos morales profundos y extendidos entre distintas sociedades.', cat: 'desc' },
          { txt: 'La verdad de un juicio moral es relativa a las prácticas de un grupo.', cat: 'meta' },
          { txt: 'No debemos interferir con prácticas que rechazamos si el desacuerdo no puede resolverse racionalmente.', cat: 'tol' },
          { txt: 'Hay muchos valores morales distintos que no se reducen a uno solo.', cat: 'plu' }
        ], pasos: [['Pregunta clave:', '¿describe un hecho (descriptivo), habla de la verdad (metaético), dice qué debemos hacer (tolerancia) o cuántos valores hay (pluralismo)?'], ['Recuerda:', 'el pluralismo no implica relativismo (Mason).']] },
        { t: 'opcion', tema: 'Objeciones', q: 'Según E. Westacott (IEP), ¿cuál es la objeción más seria al relativismo moral?', ops: ['Que exagera la diversidad cultural', 'Que implica que males evidentes son aceptables', 'Que se refuta a sí mismo en la práctica', 'Que ignora la diversidad dentro de cada cultura'], ok: 1,
          porOps: ['Es una objeción, pero va sobre todo contra el relativismo descriptivo.', 'Exacto: si todo es correcto solo según cada punto de vista, se puede justificar casi cualquier cosa.', 'Es otra de las objeciones que reúne Westacott, pero no la que llama más seria.', 'Es otra de las objeciones que reúne Westacott, pero no la que llama más seria.'],
          pasos: [['Fuente:', 'Westacott, «Moral Relativism» (IEP), §4c: «la objeción más seria».'], ['A quién golpea:', 'sobre todo al relativismo normativo.']] },
        { t: 'abierta', tema: 'Análisis', q: 'Elige una decisión moral (por ejemplo, decir una verdad incómoda a alguien) y analízala desde las cuatro posturas. Después explica si la diversidad de respuestas prueba que «todo vale».', criterios: ['Di la razón de cada postura: virtud, deber, consecuencias y cuidado.', 'Señalé en qué coinciden y en qué difieren.', 'Distinguí el hecho de la diversidad de las tesis metaética y de la tolerancia.', 'Usé al menos una objeción de Westacott o la idea del pluralismo de Mason.'],
          por: 'Respuesta modelo: «Decirle a alguien que su trabajo tiene errores antes de entregarlo. Virtud: alguien honesto y amable lo diría con tacto. Deber: no podría querer como ley universal mentir para quedar bien. Consecuencias: si lo digo, se evita un daño mayor al entregar. Cuidado: lo digo porque me importa esa persona y la relación. Las cuatro coinciden en decirlo y difieren en la razón. Que haya varias posturas no prueba que todo vale: del hecho de la diversidad no se sigue el relativismo metaético (Gowans), y el pluralismo de valores no implica relativismo (Mason)».' }
      ]
    },
    glosario: [
      ['Postura ética', 'Manera de responder qué hace correcta una acción; la SEP distingue tres grandes enfoques: ética de la virtud, deontología y consecuencialismo.', 'Hursthouse y Pettigrove, SEP'],
      ['Ética de la virtud', 'Postura que destaca las virtudes o el carácter moral.', 'SEP'],
      ['<i>Areté</i> (ἀρετή)', 'Excelencia o virtud.', 'SEP'],
      ['<i>Phrónesis</i> (φρόνησις)', 'Sabiduría práctica o moral.', 'SEP'],
      ['<i>Eudaimonía</i> (εὐδαιμονία)', 'Suele traducirse como felicidad o florecimiento.', 'SEP'],
      ['Término medio', 'Para Aristóteles, la virtud: un medio relativo a nosotros entre dos vicios, uno por exceso y otro por defecto.', 'EN II 6'],
      ['Deontología', 'Del griego <i>déon</i>, deber: algunas elecciones no se justifican por sus efectos; lo correcto tiene prioridad sobre lo bueno.', 'Alexander y Moore, SEP'],
      ['Máxima', 'El principio subjetivo del querer: la regla que alguien se da para actuar.', 'Kant, 1785'],
      ['Imperativo categórico', 'Obra solo según aquella máxima por la cual puedas querer, al mismo tiempo, que se convierta en ley universal.', 'Kant, 4:421'],
      ['Consecuencialismo', 'Las propiedades morales dependen solo de las consecuencias.', 'Sinnott-Armstrong, SEP'],
      ['Utilitarismo', 'Las acciones son correctas en la medida en que tienden a promover la felicidad; cuenta la de todos los afectados.', 'Mill, 1861'],
      ['Ética del cuidado', 'Destaca el valor moral de las relaciones y de la dependencia; cuidar es mantener nuestro mundo y atender las necesidades propias y de los demás.', 'Sander-Staudt, IEP'],
      ['Relativismo descriptivo', 'Tesis empírica: hay desacuerdos morales profundos y extendidos entre distintas sociedades.', 'Gowans, SEP'],
      ['Relativismo metaético', 'La verdad o la justificación de los juicios morales es relativa a las tradiciones, convicciones o prácticas de un grupo.', 'Gowans, SEP'],
      ['Tolerancia (tesis normativa)', 'No interferir con acciones basadas en juicios morales que rechazamos cuando el desacuerdo no puede resolverse racionalmente.', 'Gowans, SEP'],
      ['Pluralismo de valores', 'Hay muchos valores morales distintos que no se reducen a uno; no implica relativismo.', 'Mason, SEP'],
      ['<i>Nómos</i> (νόμος)', 'En griego, ley y costumbre. Píndaro, citado por Heródoto: «la costumbre es reina de todo».', 'Heródoto III 38']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (2024). <a href="https://www.cch.unam.mx/sites/default/files/programas2024/Filosofia_I_y_II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio 2024. Área Histórico-Social. Filosofía I-II</i></a>, primera edición, julio de 2024 (Filosofía II, unidad 1: aprendizaje 1, temática «Posturas éticas y pluralidad de morales» y bibliografía, en la que figuran Aristóteles, <i>Ética nicomáquea</i>, Gredos, 2014; Kant, <i>Fundamentación de la metafísica de las costumbres</i>, Ariel, 1996, y Nietzsche, <i>La genealogía de la moral</i>, Tecnos, 2003).',
      'Aristóteles. <i>Ética nicomáquea</i>, I 7 y II 2, 6 y 7. Traducción inglesa de W. D. Ross en The Internet Classics Archive (MIT): <a href="http://classics.mit.edu/Aristotle/nicomachaen.1.i.html" target="_blank" rel="noopener">libro I</a> y <a href="http://classics.mit.edu/Aristotle/nicomachaen.2.ii.html" target="_blank" rel="noopener">libro II</a>.',
      'Kant, I. (1785). <i>Fundamentación de la metafísica de las costumbres</i>, sección II (4:421, 4:422 y 4:429). Traducción inglesa de T. K. Abbott en <a href="https://www.gutenberg.org/ebooks/5682" target="_blank" rel="noopener">Project Gutenberg</a>.',
      'Mill, J. S. (1861; libro, 1863). <i>El utilitarismo</i>, cap. 2. Texto inglés en <a href="https://www.gutenberg.org/ebooks/11224" target="_blank" rel="noopener">Project Gutenberg</a>.',
      'Heródoto (hacia 440 a. C.). <i>Historia</i>, III 38. Traducción de Bartolomé Pou, <i>Los nueve libros de la Historia</i> (Madrid, 1878), en <a href="https://www.gutenberg.org/ebooks/72753" target="_blank" rel="noopener">Project Gutenberg</a>; traducción inglesa de G. C. Macaulay, con su nota 28 sobre <i>nómos</i>, en <a href="https://www.gutenberg.org/ebooks/2707" target="_blank" rel="noopener">Project Gutenberg</a>.',
      'Nietzsche, F. (1887). <i>La genealogía de la moral</i>, prólogo, §6. Traducción inglesa de H. B. Samuel en <a href="https://www.gutenberg.org/ebooks/52319" target="_blank" rel="noopener">Project Gutenberg</a>.',
      'Sánchez Vázquez, A. (1969). <i>Ética</i>. Grijalbo. Ideas tomadas de la reseña de la <a href="https://www.revistadelauniversidad.mx/downloads/b1939ab2-f25a-49da-9869-373ff038ff8d/rum-JUL.1969-rese%c3%b1as-la-etica-de-sanchez-vazquez.pdf" target="_blank" rel="noopener"><i>Revista de la Universidad de México</i></a> (julio de 1969).',
      '<i>Stanford Encyclopedia of Philosophy</i>: Hursthouse, R. y Pettigrove, G. (2003; rev. 2026). <a href="https://plato.stanford.edu/entries/ethics-virtue/" target="_blank" rel="noopener">«Virtue Ethics»</a>. Alexander, L. y Moore, M. (2007; rev. 2024). <a href="https://plato.stanford.edu/entries/ethics-deontological/" target="_blank" rel="noopener">«Deontological Ethics»</a>. Sinnott-Armstrong, W. (2003; rev. 2023). <a href="https://plato.stanford.edu/entries/consequentialism/" target="_blank" rel="noopener">«Consequentialism»</a>. Johnson, R. y Cureton, A. (2004; rev. 2025). <a href="https://plato.stanford.edu/entries/kant-moral/" target="_blank" rel="noopener">«Kant\'s Moral Philosophy»</a>.',
      '<i>Stanford Encyclopedia of Philosophy</i>: Gowans, C. (2004; rev. 2026). <a href="https://plato.stanford.edu/entries/moral-relativism/" target="_blank" rel="noopener">«Moral Relativism»</a>. Mason, E. (2006; rev. 2023). <a href="https://plato.stanford.edu/entries/value-pluralism/" target="_blank" rel="noopener">«Value Pluralism»</a>.',
      'Internet Encyclopedia of Philosophy: Sander-Staudt, M. <a href="https://iep.utm.edu/care-ethics/" target="_blank" rel="noopener">«Care Ethics»</a> (Gilligan, Noddings, Tronto y la definición de Fisher y Tronto); Westacott, E. <a href="https://iep.utm.edu/moral-re/" target="_blank" rel="noopener">«Moral Relativism»</a> (el relato de Darío y las objeciones al relativismo).',
      'Fisher, B. y Tronto, J. (1990). «Toward a Feminist Theory of Caring». En E. K. Abel y M. K. Nelson (eds.), <i>Circles of Care</i> (pp. 36-54). SUNY Press. Ficha en <a href="https://experts.umn.edu/en/publications/toward-a-feminist-theory-of-caring/" target="_blank" rel="noopener">University of Minnesota Experts</a>.',
      'Wikipedia en inglés (fechas): <a href="https://en.wikipedia.org/wiki/Utilitarianism_(book)" target="_blank" rel="noopener">«Utilitarianism (book)»</a>, <a href="https://en.wikipedia.org/wiki/Groundwork_of_the_Metaphysics_of_Morals" target="_blank" rel="noopener">«Groundwork of the Metaphysics of Morals»</a>, <a href="https://en.wikipedia.org/wiki/Histories_(Herodotus)" target="_blank" rel="noopener">«Histories (Herodotus)»</a>, <a href="https://en.wikipedia.org/wiki/On_the_Genealogy_of_Morality" target="_blank" rel="noopener">«On the Genealogy of Morality»</a>, <a href="https://en.wikipedia.org/wiki/In_a_Different_Voice" target="_blank" rel="noopener">«In a Different Voice»</a> y <a href="https://en.wikipedia.org/wiki/Nel_Noddings" target="_blank" rel="noopener">«Nel Noddings»</a>.'
    ]
  });
})();
