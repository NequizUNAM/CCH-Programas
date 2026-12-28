/* ==========================================================================
   DATASHEETS de circuitos integrados TTL 74LS (G49, G55) · Cibernética I
   · Modal «Datasheets» de 2.6, 2.8 y 2.12 (lo pide js/labs/cib1-u2.js) y sección del anexo A.1, junto a la protoboard
     (<section id="datasheets">, con el 74LS74, fuera del Programa 2024 como todo ese anexo).
   · Dibujo como en el manual del fabricante: encapsulado horizontal visto desde arriba, pines 14 a 8 arriba (de izquierda a
     derecha) y 1 a 7 abajo, número de cada pin en su recuadro y su nombre afuera, compuertas o flip-flops dentro con su
     cableado. Escala real del DIP-14 (1 paso = 2.54 mm = 70 unidades): js/3d/c3d-cib1.js pone encima un DIP-14 real en 3D.
   · Pines verificados en las hojas de datos de Texas Instruments (SN74LS00/02/04/08/32/86A y SN74LS74A).
   ========================================================================== */
(function () {
  'use strict';
  if (window.DATASHEETS) return;
  var SVGNS = 'http://www.w3.org/2000/svg';
  function $$(s) { return [].slice.call(document.querySelectorAll(s)); }
  function el(tag, at, par) { var e = document.createElementNS(SVGNS, tag); for (var k in at) { if (k === 'text') e.textContent = at[k]; else e.setAttribute(k, at[k]); } if (par) par.appendChild(e); return e; }
  var X = { clear: function (s) { while (s.firstChild) s.removeChild(s.firstChild); } };
  function M(s) { return '<span data-tex="' + s + '"></span>'; }
  /* paleta común (css/main.css, motor-cib.js): NAND, NOR y XNOR con el color de su operación y la burbuja de NOT */
  var OPCOL = { AND: '#0E7490', OR: '#A8327A', NOT: '#C0392B', XOR: '#8A5A00' }, FFCOL = '#3730A3';
  function opcol(t) { return OPCOL[t.replace(/^N(?=AND|OR)/, '').replace('XNOR', 'XOR')]; }
  /* compuerta con salida en (x, y); ancho 56, alto 40 (misma figura que CIB.compuerta) */
  function compuerta(g, tipo, x, y, on) {
    if (window.CIB && CIB.compuerta) return CIB.compuerta(g, tipo, x, y, on);
    var w = 56, h = 40, x0 = x - w, y0 = y - h / 2, stroke = opcol(tipo), fill = on ? '#E8F6EF' : '#FFFFFF', p;
    var base = tipo.replace(/^N(?=AND|OR)/, '').replace('XNOR', 'XOR'), neg = /^(NAND|NOR|XNOR|NOT)$/.test(tipo), xs = neg ? x - 8 : x;
    if (base === 'AND') p = 'M' + x0 + ' ' + y0 + ' H' + (xs - h / 2) + ' A' + h / 2 + ' ' + h / 2 + ' 0 0 1 ' + (xs - h / 2) + ' ' + (y0 + h) + ' H' + x0 + ' Z';
    else if (base === 'OR' || base === 'XOR') p = 'M' + x0 + ' ' + y0 + ' Q' + (x0 + 14) + ' ' + y + ' ' + x0 + ' ' + (y0 + h) + ' Q' + (xs - 18) + ' ' + (y0 + h) + ' ' + xs + ' ' + y + ' Q' + (xs - 18) + ' ' + y0 + ' ' + x0 + ' ' + y0 + ' Z';
    else p = 'M' + x0 + ' ' + y0 + ' L' + xs + ' ' + y + ' L' + x0 + ' ' + (y0 + h) + ' Z';
    el('path', { d: p, fill: fill, stroke: stroke, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, g);
    if (base === 'XOR') el('path', { d: 'M' + (x0 - 7) + ' ' + y0 + ' Q' + (x0 + 7) + ' ' + y + ' ' + (x0 - 7) + ' ' + (y0 + h), fill: 'none', stroke: stroke, 'stroke-width': 2.5 }, g);
    if (neg) el('circle', { cx: x - 4, cy: y, r: 4, fill: '#fff', stroke: OPCOL.NOT, 'stroke-width': 2.2 }, g);
  }
  /* rótulo; un «~» al final del nombre lo marca activo en bajo (raya encima, como en la hoja de datos) */
  function rotulo(g, x, y, n, tam, col, ancla) {
    var neg = /~$/.test(n), t = n.replace('~', ''), tx = el('text', { x: x, y: y, 'text-anchor': ancla || 'middle', 'font-size': tam, 'font-weight': 700, fill: col, text: t }, g);
    if (neg) { var w = t.length * tam * 0.62, x0 = ancla === 'start' ? x : ancla === 'end' ? x - w : x - w / 2, k = /^\d/.test(t) ? tam * 0.62 : 0; el('path', { d: 'M' + (x0 + k) + ' ' + (y - tam * 0.86) + ' H' + (x0 + w), stroke: col, 'stroke-width': 1.8 }, g); }
    return tx;
  }
  var DS = {
    '00': { f: 'NAND', n: 'cuatro compuertas NAND de 2 entradas', g: [[1, 2, 3], [4, 5, 6], [10, 9, 8], [13, 12, 11]] },
    '02': { f: 'NOR', n: 'cuatro compuertas NOR de 2 entradas', g: [[2, 3, 1], [5, 6, 4], [8, 9, 10], [11, 12, 13]] },
    '04': { f: 'NOT', n: 'seis inversores (NOT)', g: [[1, 2], [3, 4], [5, 6], [9, 8], [11, 10], [13, 12]] },
    '08': { f: 'AND', n: 'cuatro compuertas AND de 2 entradas', g: [[1, 2, 3], [4, 5, 6], [9, 10, 8], [12, 13, 11]] },
    '32': { f: 'OR', n: 'cuatro compuertas OR de 2 entradas', g: [[1, 2, 3], [4, 5, 6], [9, 10, 8], [12, 13, 11]] },
    '86': { f: 'XOR', n: 'cuatro compuertas XOR de 2 entradas', g: [[1, 2, 3], [4, 5, 6], [9, 10, 8], [12, 13, 11]] },
    /* SN74LS74A: dos flip-flops D disparados por flanco de subida, con PRESET y CLEAR activos en bajo */
    '74': { f: 'FF', ff: true, n: 'dos flip-flops D con preset y clear', u: [{ clr: 1, d: 2, clk: 3, pre: 4, q: 5, qn: 6 }, { clr: 13, d: 12, clk: 11, pre: 10, q: 9, qn: 8 }] }
  };
  var dsChip = '00', dsNiv = {}, dsIni = false, FF = [{ q: 0, qn: 1, clk: 0 }, { q: 0, qn: 1, clk: 0 }], FFMSG = '';
  /* niveles iniciales: en el 74LS74, CLR y PRE en 1 (inactivos) para que el reloj mande */
  function reinicia() { dsNiv = {}; FF = [{ q: 0, qn: 1, clk: 0 }, { q: 0, qn: 1, clk: 0 }]; if (DS[dsChip].ff) DS[dsChip].u.forEach(function (u) { dsNiv[u.clr] = 1; dsNiv[u.pre] = 1; }); }
  /* tabla de funciones del SN74LS74A: PRE=0 → Q=1; CLR=0 → Q=0; ambos en 0 → Q y Q′ en 1 (no estable); con los dos en 1, Q toma D en el flanco de subida de CLK */
  function ffEstado(c) {
    var m = [];
    c.u.forEach(function (u, i) {
      var f = FF[i], pr = dsNiv[u.pre] || 0, cl = dsNiv[u.clr] || 0, ck = dsNiv[u.clk] || 0, d = dsNiv[u.d] || 0;
      if (!pr && !cl) { f.q = 1; f.qn = 1; m.push('FF ' + (i + 1) + ': PRE′ y CLR′ en 0 a la vez es una combinación no estable (Q y Q′ quedan en 1).'); }
      else if (!pr) { f.q = 1; f.qn = 0; m.push('FF ' + (i + 1) + ': PRE′ = 0 fija Q = 1 sin esperar el reloj.'); }
      else if (!cl) { f.q = 0; f.qn = 1; m.push('FF ' + (i + 1) + ': CLR′ = 0 borra: Q = 0 sin esperar el reloj.'); }
      else { if (ck && !f.clk) { f.q = d; f.qn = 1 - d; m.push('FF ' + (i + 1) + ': flanco de subida del reloj, Q copia D = ' + d + '.'); } else if (f.qn === f.q) f.qn = 1 - f.q; }
      f.clk = ck;
    });
    FFMSG = m.length ? m.join(' ') : 'Con PRE′ y CLR′ en 1, sube CLK (de 0 a 1) para que Q copie el valor de D.';
  }
  /* cada flip-flop es un bloque que abarca sus seis pines: entran derecho desde su lado del encapsulado */
  function ffDibuja(c, gW, gG, sal, on, off) {
    c.u.forEach(function (u, i) {
      var arriba = i === 1, ed = arriba ? DSE[0] : DSE[1], s = arriba ? 1 : -1, ps = [u.clr, u.d, u.clk, u.pre, u.q, u.qn], xs = ps.map(dsX);
      var x0 = Math.min.apply(null, xs) - 30, x1 = Math.max.apply(null, xs) + 30, h = 60, yA = arriba ? ed + 16 : ed - 16 - h, yc = arriba ? yA : yA + h;
      el('rect', { x: x0, y: yA, width: x1 - x0, height: h, rx: 8, fill: (FF[i].q ? '#E8F6EF' : '#FFFFFF'), stroke: FFCOL, 'stroke-width': 2.6 }, gG);
      el('text', { x: (x0 + x1) / 2, y: arriba ? yA + h - 7 : yA + 17, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: FFCOL, text: 'Flip-flop D ' + (i + 1) }, gG);
      [['CLR~', u.clr, 1], ['D', u.d, 0], ['CLK', u.clk, 0], ['PRE~', u.pre, 1], ['Q', u.q, 0], ['Q~', u.qn, 0]].forEach(function (q) {
        var x = dsX(q[1]), lv = q[0] === 'Q' || q[0] === 'Q~' ? sal[q[1]] : dsNiv[q[1]] || 0, yIn = yc;
        el('path', { d: 'M' + x + ' ' + ed + ' V' + (q[2] ? yIn - s * 10 : yIn), fill: 'none', stroke: lv ? on : off, 'stroke-width': lv ? 3.4 : 2.6 }, gW);
        if (q[2]) el('circle', { cx: x, cy: yIn - s * 5, r: 5, fill: '#FFFFFF', stroke: OPCOL.NOT, 'stroke-width': 2.2 }, gG);
        if (q[0] === 'CLK') el('path', { d: 'M' + (x - 9) + ' ' + yIn + ' L' + x + ' ' + (yIn + s * 10) + ' L' + (x + 9) + ' ' + yIn, fill: 'none', stroke: FFCOL, 'stroke-width': 2.2 }, gG);
        rotulo(gG, x, yIn + s * 22 + (arriba ? 6 : 0), q[0], 16, q[0] === 'Q' || q[0] === 'Q~' ? '#334155' : '#1565C0');
      });
    });
  }
  var dsOp = function (f, a, b) { return f === 'NOT' ? 1 - a : f === 'AND' ? a & b : f === 'OR' ? a | b : f === 'NAND' ? 1 - (a & b) : f === 'NOR' ? 1 - (a | b) : a ^ b; };
  /* G55: hoja de datos como en el manual del fabricante: encapsulado horizontal visto desde arriba, pines 14 a 8 arriba (de izquierda
     a derecha) y 1 a 7 abajo, número de cada pin en su recuadro y su nombre afuera, compuertas dibujadas dentro con su cableado.
     Medidas en la escala real del DIP-14 (1 paso = 2.54 mm = 70 unidades): así el modelo 3D (js/3d/c3d-cib1.js) cae sobre el dibujo. */
  var DSP = 70, DSX0 = 150, DSC = 205, DSE = [117.5, 292.5];
  var dsX = function (p) { return p <= 7 ? DSX0 + (p - 1) * DSP : DSX0 + (14 - p) * DSP; };
  function dsNombres(c) { var nm = { 7: 'GND', 14: 'VCC' }; if (c.ff) { c.u.forEach(function (u, i) { var k = i + 1; nm[u.clr] = k + 'CLR~'; nm[u.d] = k + 'D'; nm[u.clk] = k + 'CLK'; nm[u.pre] = k + 'PRE~'; nm[u.q] = k + 'Q'; nm[u.qn] = k + 'Q~'; }); return nm; } c.g.forEach(function (g, i) { var k = i + 1; if (g.length === 2) { nm[g[0]] = k + 'A'; nm[g[1]] = k + 'Y'; } else { nm[g[0]] = k + 'A'; nm[g[1]] = k + 'B'; nm[g[2]] = k + 'Y'; } }); return nm; }
  function dsDibuja() {
    var svg = document.getElementById('ds-svg'); if (!svg) return;
    var c = DS[dsChip], nm = dsNombres(c), on = '#2E7D32', off = '#94A3B8', L = 105, Rx = 615;
    if (c.ff) ffEstado(c);
    X.clear(svg); svg.setAttribute('viewBox', '0 0 720 420'); svg.setAttribute('data-c3d-el', '50'); svg.setAttribute('data-c3d-az', '-14');
    $$('.ds-chip').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.ds === dsChip ? 'true' : 'false'); b.classList.toggle('activo', b.dataset.ds === dsChip); });
    var sal = {}; if (c.ff) c.u.forEach(function (u, i) { sal[u.q] = FF[i].q; sal[u.qn] = FF[i].qn; }); else c.g.forEach(function (g) { var ins = g.slice(0, g.length - 1); sal[g[g.length - 1]] = dsOp(c.f, dsNiv[ins[0]] || 0, dsNiv[ins[1]] || 0); });
    el('text', { x: L, y: 36, 'font-size': 28, 'font-weight': 800, fill: '#0F172A', 'letter-spacing': 1, text: 'SN74LS' + dsChip }, svg);
    el('text', { x: Rx, y: 36, 'text-anchor': 'end', 'font-size': 20, 'font-weight': 700, fill: c.ff ? FFCOL : opcol(c.f), text: c.ff ? 'Flip-flop D · 2 unidades' : c.f + ' · ' + (c.f === 'NOT' ? '6 inversores' : '4 compuertas') }, svg);
    /* cuerpo con la muesca de la pata 1 en el extremo izquierdo */
    el('path', { class: 'ds-cuerpo', d: 'M' + L + ' ' + DSE[0] + ' H' + Rx + ' V' + DSE[1] + ' H' + L + ' V' + (DSC + 20) + ' A20 20 0 0 0 ' + L + ' ' + (DSC - 20) + ' Z', fill: '#FFFFFF', stroke: '#0F172A', 'stroke-width': 3, 'stroke-linejoin': 'round' }, svg);
    el('circle', { cx: L + 18, cy: DSE[1] - 11, r: 6, fill: '#475569', 'data-c3d': 'no' }, svg);
    var gW = el('g', {}, svg), gG = el('g', {}, svg), gP = el('g', {}, svg);
    /* alimentación: VCC (pin 14) y GND (pin 7) entran al circuito */
    el('path', { d: 'M' + dsX(14) + ' ' + DSE[0] + ' v24', fill: 'none', stroke: '#C62828', 'stroke-width': 3, 'stroke-linecap': 'round' }, gW);
    el('path', { d: 'M' + dsX(7) + ' ' + DSE[1] + ' v-24', fill: 'none', stroke: '#0F172A', 'stroke-width': 3, 'stroke-linecap': 'round' }, gW);
    /* cada compuerta junto a sus pines: la entrada cercana baja y entra derecho; la lejana corre más adentro; la salida sube a su pin */
    if (c.ff) ffDibuja(c, gW, gG, sal, on, off);
    else c.g.forEach(function (g) {
      var ins = g.slice(0, g.length - 1), o = g[g.length - 1], arriba = o > 7, s = arriba ? 1 : -1, ed = arriba ? DSE[0] : DSE[1], yg = ed + s * 52;
      var xo = dsX(o), dir = xo > ins.reduce(function (t, p) { return t + dsX(p); }, 0) / ins.length ? 1 : -1, gxo = xo - dir * 4, xin = gxo - dir * 56, v = sal[o];
      var gg = el('g', dir > 0 ? {} : { transform: 'translate(' + 2 * gxo + ' 0) scale(-1 1)' }, gG);
      compuerta(gg, c.f, gxo, yg, !!v);
      var orden = ins.slice().sort(function (a, b) { return dir * (dsX(b) - dsX(a)); });
      orden.forEach(function (p, j) { var lv = dsNiv[p] || 0, yl = ins.length === 1 ? yg : yg + (j ? s * 10 : -s * 10); el('path', { d: 'M' + dsX(p) + ' ' + ed + ' V' + yl + ' H' + xin, fill: 'none', stroke: lv ? on : off, 'stroke-width': lv ? 3.4 : 2.6, 'stroke-linejoin': 'round' }, gW); });
      el('path', { d: 'M' + gxo + ' ' + yg + ' H' + xo + ' V' + ed, fill: 'none', stroke: v ? on : off, 'stroke-width': v ? 3.4 : 2.6, 'stroke-linejoin': 'round' }, gW);
    });
    for (var p = 1; p <= 14; p++) (function (p) {
      var arriba = p > 7, x = dsX(p), n = nm[p], ent = c.ff ? /^\dD$|CLR|PRE|CLK/.test(n) : /[AB]$/.test(n), sv = c.ff ? /Q/.test(n) : /Y$/.test(n), lv = ent ? (dsNiv[p] || 0) : sv ? sal[p] : null;
      var col = n === 'VCC' ? '#C62828' : n === 'GND' ? '#0F172A' : lv ? on : '#FFFFFF', yb = arriba ? DSE[0] - 34 : DSE[1] + 2;
      var g = el('g', ent ? { class: 'ds-pin', role: 'button', tabindex: 0, 'data-pin': p, 'aria-pressed': lv ? 'true' : 'false', 'aria-label': 'Pin ' + p + ', entrada ' + n + ', vale ' + lv + '. Activa para cambiar' } : { 'aria-hidden': 'true' }, gP);
      if (ent) el('rect', { class: 'ds-toque', x: x - 34, y: arriba ? 0 : DSE[1], width: 68, height: arriba ? DSE[0] : 420 - DSE[1], fill: '#FFFFFF', 'fill-opacity': 0, 'data-c3d': 'no' }, g);
      el('rect', { class: 'ds-pata', 'data-pata': p, x: x - 18, y: yb, width: 36, height: 32, fill: col, stroke: '#0F172A', 'stroke-width': 2.4 }, g);
      el('text', { x: x, y: yb + 23, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: lv || n === 'VCC' || n === 'GND' ? '#FFFFFF' : '#0F172A', text: String(p) }, g);
      rotulo(g, x, arriba ? yb - 12 : yb + 56, n, c.ff ? 17 : 20, n === 'VCC' ? '#C62828' : n === 'GND' ? '#0F172A' : ent ? '#1565C0' : sv ? (lv ? on : '#334155') : '#334155');
    })(p);
    el('text', { x: 360, y: 410, 'text-anchor': 'middle', 'font-size': 20, fill: '#334155', text: 'Vista superior · ' + c.n }, svg);
    var lista = c.ff ? c.u.map(function (u, i) { var k = i + 1; return '<span class="text-nowrap">Flip-flop ' + k + ': ' + M('Q_' + k + '=' + FF[i].q + ',\\ \\overline{Q}_' + k + '=' + FF[i].qn) + ' <small>(D pin ' + u.d + ', CLK pin ' + u.clk + ', Q pin ' + u.q + ')</small></span>'; }) : c.g.map(function (g, i) {
      var k = i + 1, ins = g.slice(0, g.length - 1), o = g[g.length - 1], A = '\\mathrm{' + k + 'A}', B = '\\mathrm{' + k + 'B}';
      var ex = c.f === 'NOT' ? '\\overline{' + A + '}' : { AND: A + '\\cdot ' + B, OR: A + '+' + B, NAND: '\\overline{' + A + '\\cdot ' + B + '}', NOR: '\\overline{' + A + '+' + B + '}', XOR: A + '\\oplus ' + B }[c.f];
      return '<span class="text-nowrap">' + M('\\mathrm{' + k + 'Y}=' + ex + '=' + sal[o]) + ' <small>(pines ' + ins.join(', ') + ' → ' + o + ')</small></span>';
    });
    var sw = document.getElementById('ds-sw');
    if (sw) sw.innerHTML = Object.keys(nm).filter(function (p) { return c.ff ? /^\dD$|CLR|PRE|CLK/.test(nm[p]) : /[AB]$/.test(nm[p]); }).sort(function (a, b) { return c.ff ? a - b : nm[a] < nm[b] ? -1 : 1; }).map(function (p) { var lv = dsNiv[p] || 0; return '<button type="button" class="sw' + (lv ? ' on' : '') + '" data-dspin="' + p + '" aria-pressed="' + (lv ? 'true' : 'false') + '">' + nm[p].replace('~', '') + (/~/.test(nm[p]) ? '′' : '') + ' (pin ' + p + ') = ' + lv + '</button>'; }).join('');
    var info = document.getElementById('ds-info'); if (info) { info.innerHTML = '<b>SN74LS' + dsChip + ':</b> ' + lista.join(' · ') + (c.ff ? '<br>' + FFMSG : '') + '<br>Alimentación: VCC en el pin 14 y GND en el pin 7.'; if (window.Util) Util.tex(info); }
  }
  /* interior del integrado en 3D: se carga solo al pedirlo (js/3d/despiece.js) */
  var ds3 = null;
  function dsDentro() {
    var caja = document.getElementById('ds-3d'), bt = document.getElementById('ds-dentro');
    if (ds3 && ds3.abierto) { ds3.abierto = false; caja.hidden = true; bt.innerHTML = '<i class="bi bi-boxes" aria-hidden="true"></i> Ver por dentro en 3D'; return; }
    var base = document.body.dataset.base || '../../';
    function listo() { if (!ds3) { ds3 = { p: DESPIECE.panel(caja) }; ds3.muestra = function () { ds3.p.pon(function () { return DESPIECE.integrado('SN74LS' + dsChip + ' · ' + (DS[dsChip].ff ? 'Flip-flop D' : DS[dsChip].f)); }, true); }; } ds3.abierto = true; caja.hidden = false; bt.innerHTML = '<i class="bi bi-box" aria-hidden="true"></i> Ocultar el interior'; ds3.muestra(); }
    if (window.DESPIECE) { listo(); return; }
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = base + 'css/protoboard.css'; l.onload = function () { var s = document.createElement('script'); s.src = base + 'js/3d/despiece.js'; s.onload = listo; document.head.appendChild(s); }; document.head.appendChild(l);
  }
  function dsPin(p) {
    var c = DS[dsChip]; dsNiv[p] = dsNiv[p] ? 0 : 1; dsDibuja();
    var b = document.querySelector('#ds-svg [data-pin="' + p + '"]'); if (b) b.focus();
  }
  function dibujaYa() { var s = document.getElementById('ds-svg'); if (!s) return; var c = document.querySelector('.ds-chips'); if (!dsIni) { dsIni = true; if (c && DS[c.dataset.ini]) dsChip = c.dataset.ini; reinicia(); } dsDibuja(); }
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var b = e.target.closest('.ds-chip'); if (b) { dsChip = b.dataset.ds; reinicia(); dsDibuja(); if (ds3 && ds3.abierto) ds3.muestra(); return; }
    if (e.target.closest('#ds-dentro')) { dsDentro(); return; }
    var p = e.target.closest('#ds-svg .ds-pin'); if (p) dsPin(+p.dataset.pin);
    var s = e.target.closest('#ds-sw [data-dspin]'); if (s) { var k = s.dataset.dspin; dsNiv[k] = dsNiv[k] ? 0 : 1; dsDibuja(); var n = document.querySelector('#ds-sw [data-dspin="' + k + '"]'); if (n) n.focus(); }
  });
  document.addEventListener('keydown', function (e) { var p = e.target.closest && e.target.closest('#ds-svg .ds-pin'); if (p && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); dsPin(+p.dataset.pin); } });
  /* modal de las temáticas: se dibuja al abrirse (y ya, si se abrió mientras este archivo cargaba) */
  document.addEventListener('shown.bs.modal', function (e) { if (e.target && e.target.id === 'cons-ds') dibujaYa(); });
  var m0 = document.getElementById('cons-ds'); if (m0 && m0.classList.contains('show')) dibujaYa();
  function alCargar(fn) { if (document.readyState === 'complete') fn(); else window.addEventListener('load', fn); }
  alCargar(function () { if (!/[?&]consulta=ds/.test(location.search)) return; var n = 0; (function abre() { var m = document.getElementById('cons-ds'); if (m && window.bootstrap) bootstrap.Modal.getOrCreateInstance(m).show(); else if (++n < 40) setTimeout(abre, 100); })(); });
  /* sección fija (anexo A.1): se dibuja en cuanto existe */
  function enLinea() { var s = document.getElementById('ds-svg'); if (s && !s.closest('template, .modal')) dibujaYa(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', enLinea); else enLinea();
  window.DATASHEETS = { DS: DS, dibuja: dsDibuja, chip: function (k) { if (DS[k]) { dsChip = k; reinicia(); dsDibuja(); } } };
})();
