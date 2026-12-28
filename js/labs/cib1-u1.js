/* LABORATORIOS · Cibernética y Computación I · Unidad 1 (temáticas 1.1 a 1.7).
   Cada temática se registra con CIB.pagina(código, fn) y solo corre en su página. */
(function () {
  'use strict';
  var X = window.MX, C = window.CIB, $ = X.$, $$ = X.$$, el = X.el, esc = X.esc, R = X.R, M = X.M, MD = X.MD;
  var banco = function (gens) { X.banco('#banco-ejercicios', gens, { color: '#7B3FA0' }); };

  /* ================= 1.1 Cibernética ================= */
  var CASOS = {
    termostato: { n: 'Termostato de una casa', ctl: 'la temperatura de la habitación', sen: 'el sensor de temperatura del termostato', cmp: 'el termostato compara la temperatura medida con la deseada', act: 'enciende o apaga la calefacción', info: 'señal eléctrica del sensor', amb: 'la casa y el clima exterior', disc: ['Ingeniería', 'Física', 'Computación'] },
    cuerpo: { n: 'Temperatura del cuerpo humano', ctl: 'la temperatura corporal (cerca de 37 °C)', sen: 'los termorreceptores de la piel y del hipotálamo', cmp: 'el hipotálamo compara con su valor de referencia', act: 'sudoración o escalofríos; dilatación o contracción de vasos sanguíneos', info: 'impulsos nerviosos', amb: 'el aire que rodea a la persona', disc: ['Fisiología', 'Medicina', 'Biología'] },
    auto: { n: 'Persona que conduce un automóvil', ctl: 'la posición del auto dentro del carril', sen: 'los ojos de la persona', cmp: 'el cerebro compara la posición con el centro del carril', act: 'las manos giran el volante', info: 'señales visuales y nerviosas', amb: 'la calle, el tráfico y el clima', disc: ['Psicología', 'Fisiología', 'Ingeniería'] },
    piloto: { n: 'Piloto automático de un avión', ctl: 'el rumbo y la altitud', sen: 'giroscopios, GPS y altímetro', cmp: 'la computadora de vuelo compara con la ruta programada', act: 'mueve alerones, timón y elevadores', info: 'señales digitales', amb: 'la atmósfera y el viento', disc: ['Ingeniería', 'Computación', 'Matemáticas'] },
    glucosa: { n: 'Glucosa en la sangre', ctl: 'la concentración de glucosa en la sangre', sen: 'las células del páncreas', cmp: 'el páncreas detecta si la glucosa está alta o baja', act: 'libera insulina (la baja) o glucagón (la sube)', info: 'hormonas que viajan en la sangre', amb: 'la alimentación y la actividad física', disc: ['Medicina', 'Biología', 'Fisiología'] }
  };
  /* ---- 1.1 · Escenas ad hoc del ciclo medir → comunicar → comparar → corregir ---- */
  var CS_ROL = ['var', 'sen', 'com', 'cmp', 'act'], CS_COL = { sen: '#1565C0', com: '#00838F', cmp: '#7B3FA0', act: '#C62828', var: '#EF6C00' };
  function casoSVG(svg, k, c, i) {
    X.clear(svg);
    var E = function (t, a, p) { return el(t, a, p || svg); }, fix = i >= 4, act = function (r) { return i >= 5 || CS_ROL[i] === r; };
    var G = function (r) { return E('g', { class: 'cs-g' + (act(r) ? ' cs-on' : '') + (i >= 0 && !act(r) ? ' cs-off' : ''), style: '--cc:' + CS_COL[r] }); };
    var tag = function (g, n, x, y, r) { E('circle', { cx: x, cy: y, r: 11, fill: CS_COL[r], stroke: '#fff', 'stroke-width': 2 }, g); E('text', { x: x, y: y + 4.5, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 800, fill: '#fff', text: String(n) }, g); };
    var lbl = function (g, x, y, t, col, anc) { E('text', { x: x, y: y, 'text-anchor': anc || 'middle', 'font-size': 11.5, 'font-weight': 700, fill: col || '#0F172A', stroke: '#fff', 'stroke-width': 3, 'paint-order': 'stroke', text: t }, g); };
    var g;
    if (k === 'termostato') {
      E('rect', { x: 0, y: 0, width: 425, height: 300, fill: '#DCEEFF' });
      for (var s = 0; s < 9; s++) E('text', { x: 12 + (s * 47) % 410, y: 20 + (s * 29) % 40, 'font-size': 13, fill: '#90A4AE', text: '❄' });
      E('path', { d: 'M20 95 L212 30 L405 95 Z', fill: '#8D6E63' });
      E('rect', { x: 35, y: 95, width: 355, height: 190, fill: fix ? '#FFE9D6' : '#E3F0FB', stroke: '#5D4037', 'stroke-width': 4 });
      lbl(svg, 212, 296, 'exterior frío (ambiente)', '#37474F');
      g = G('var'); E('rect', { x: 150, y: 110, width: 130, height: 30, rx: 8, fill: '#fff', stroke: CS_COL.var, 'stroke-width': 2 }, g); lbl(g, 215, 130, 'Cuarto: ' + (fix ? '22 °C' : '18 °C'), CS_COL.var);
      g = G('sen'); E('rect', { x: 60, y: 150, width: 46, height: 58, rx: 8, fill: '#ECEFF1', stroke: '#455A64', 'stroke-width': 2 }, g); E('rect', { x: 66, y: 158, width: 34, height: 20, rx: 3, fill: '#0F172A' }, g); E('text', { x: 83, y: 173, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#A5D6A7', text: fix ? '22°' : '18°' }, g); E('circle', { cx: 83, cy: 194, r: 7, fill: '#B0BEC5' }, g); tag(g, 1, 58, 150, 'sen'); lbl(g, 83, 224, 'termostato');
      g = G('cmp'); E('rect', { x: 112, y: 152, width: 108, height: 44, rx: 10, fill: '#F3E8FA', stroke: CS_COL.cmp, 'stroke-width': 2 }, g); lbl(g, 166, 170, fix ? '22 = 22 → listo' : '18 < 22 deseado', CS_COL.cmp); lbl(g, 166, 188, fix ? 'error 0' : 'error = 4 °C', CS_COL.cmp); tag(g, 3, 220, 152, 'cmp');
      g = G('com'); E('path', { d: 'M83 208 V262 H270', fill: 'none', stroke: CS_COL.com, 'stroke-width': 3, 'stroke-dasharray': '7 5', class: act('com') ? 'cir-flujo' : '' }, g); tag(g, 2, 160, 262, 'com'); lbl(g, 200, 254, 'señal eléctrica', CS_COL.com);
      g = G('act'); E('rect', { x: 270, y: 215, width: 100, height: 56, rx: 6, fill: '#CFD8DC', stroke: '#546E7A', 'stroke-width': 2 }, g); for (var r = 0; r < 6; r++) E('rect', { x: 278 + r * 15, y: 221, width: 9, height: 44, rx: 3, fill: fix ? '#FF8A65' : '#ECEFF1' }, g);
      if (fix) for (var w = 0; w < 3; w++) E('path', { d: 'M' + (290 + w * 28) + ' 208 q-6 -10 0 -20 t0 -20', fill: 'none', stroke: '#E64A19', 'stroke-width': 2.5, class: 'tm-sube', style: 'animation-delay:' + w * .4 + 's' }, g);
      tag(g, 4, 372, 215, 'act'); lbl(g, 320, 285, 'calefacción');
    } else if (k === 'cuerpo') {
      E('rect', { x: 0, y: 0, width: 425, height: 300, fill: '#FFF8E1' });
      var sol = E('g', { transform: 'translate(380 40)' }); E('circle', { r: 20, fill: '#FDD835' }, sol); lbl(svg, 380, 82, 'día caluroso', '#E65100');
      E('path', { d: 'M180 115 q-50 10 -70 80 l20 6 q12 -40 40 -52 l-6 140 h28 l8 -80 l8 80 h28 l-6 -140 q28 12 40 52 l20 -6 q-20 -70 -70 -80 Z', fill: '#FFCC80', stroke: '#E65100', 'stroke-width': 2 });
      E('circle', { cx: 200, cy: 78, r: 32, fill: '#FFCC80', stroke: '#E65100', 'stroke-width': 2 });
      g = G('var'); E('rect', { x: 300, y: 120, width: 18, height: 110, rx: 9, fill: '#fff', stroke: '#90A4AE', 'stroke-width': 2 }, g); E('rect', { x: 304, y: fix ? 150 : 136, width: 10, height: fix ? 76 : 90, fill: '#E53935' }, g); E('circle', { cx: 309, cy: 236, r: 12, fill: '#E53935' }, g); lbl(g, 345, 140, fix ? '37 °C' : '37.8 °C', CS_COL.var, 'start'); lbl(g, 345, 158, 'temperatura', CS_COL.var, 'start'); lbl(g, 345, 172, 'corporal', CS_COL.var, 'start');
      g = G('sen'); [[120, 190], [128, 175], [272, 175], [282, 190]].forEach(function (p) { E('circle', { cx: p[0], cy: p[1], r: 5, fill: CS_COL.sen }, g); }); tag(g, 1, 96, 168, 'sen'); lbl(g, 70, 215, 'termorreceptores', CS_COL.sen); lbl(g, 70, 229, 'de la piel', CS_COL.sen);
      g = G('com'); E('path', { d: 'M128 175 Q150 120 196 84 M272 175 Q250 120 204 84', fill: 'none', stroke: CS_COL.com, 'stroke-width': 2.5, 'stroke-dasharray': '6 4', class: act('com') ? 'cir-flujo' : '' }, g); tag(g, 2, 150, 118, 'com'); lbl(g, 95, 128, 'nervios', CS_COL.com);
      g = G('cmp'); E('circle', { cx: 200, cy: 76, r: 11, fill: '#CE93D8', stroke: CS_COL.cmp, 'stroke-width': 2.5 }, g); tag(g, 3, 226, 50, 'cmp'); lbl(g, 200, 32, 'hipotálamo: ¿37 °C?', CS_COL.cmp);
      g = G('act'); if (fix) for (var d = 0; d < 5; d++) E('path', { d: 'M' + [178, 222, 118, 284, 200][d] + ' ' + [98, 98, 200, 200, 150][d] + ' q-4 8 0 10 q4 -2 0 -10', fill: '#29B6F6', class: 'tm-cae', style: 'animation-delay:' + d * .25 + 's' }, g);
      E('path', { d: 'M150 250 h100', stroke: fix ? '#E53935' : '#EF9A9A', 'stroke-width': fix ? 8 : 4, 'stroke-linecap': 'round' }, g); tag(g, 4, 262, 250, 'act'); lbl(g, 200, 275, fix ? 'sudor y vasos dilatados' : 'sudoración / vasos sanguíneos', CS_COL.act);
    } else if (k === 'auto') {
      E('rect', { x: 0, y: 0, width: 425, height: 300, fill: '#A5D6A7' });
      E('rect', { x: 0, y: 90, width: 425, height: 150, fill: '#546E7A' }); E('path', { d: 'M0 96 H425 M0 234 H425', stroke: '#fff', 'stroke-width': 3 });
      g = G('var'); E('path', { d: 'M0 165 H425', stroke: '#FDD835', 'stroke-width': 3, 'stroke-dasharray': '18 12' }, g); lbl(g, 400, 158, 'centro del carril', '#F57F17', 'end');
      var cy = fix ? 165 : 200; if (!fix) { E('path', { d: 'M240 165 V200', stroke: CS_COL.var, 'stroke-width': 2.5 }, g); lbl(g, 248, 188, 'desviación', CS_COL.var, 'start'); }
      E('polygon', { points: (210) + ',' + (cy - 8) + ' 330,' + (cy - 45) + ' 330,' + (cy + 45) + ' 210,' + (cy + 8), fill: '#FFF59D', opacity: act('sen') ? .7 : .3 });
      E('rect', { x: 140, y: cy - 18, width: 74, height: 36, rx: 9, fill: '#1565C0', stroke: '#0D47A1', 'stroke-width': 2, transform: fix ? '' : 'rotate(-8 177 ' + cy + ')' }); E('rect', { x: 180, y: cy - 14, width: 20, height: 28, rx: 4, fill: '#90CAF9' });
      var gh = E('g', { transform: 'translate(62 42)' }); E('circle', { r: 26, fill: '#FFCC80', stroke: '#E65100', 'stroke-width': 2 }, gh); lbl(svg, 62, 84, 'persona', '#4E342E');
      g = G('sen'); E('ellipse', { cx: 74, cy: 40, rx: 7, ry: 5, fill: '#fff', stroke: CS_COL.sen, 'stroke-width': 2 }, g); E('circle', { cx: 76, cy: 40, r: 2.5, fill: CS_COL.sen }, g); tag(g, 1, 100, 26, 'sen'); lbl(g, 140, 30, 'ojos', CS_COL.sen);
      g = G('cmp'); E('ellipse', { cx: 56, cy: 30, rx: 12, ry: 8, fill: '#CE93D8', stroke: CS_COL.cmp, 'stroke-width': 2 }, g); tag(g, 3, 30, 18, 'cmp'); lbl(g, 150, 60, '¿estoy en el centro?', CS_COL.cmp);
      g = G('com'); E('path', { d: 'M70 40 Q64 36 60 32', stroke: CS_COL.com, 'stroke-width': 3, fill: 'none' }, g); E('path', { d: 'M50 64 Q44 200 70 250', stroke: CS_COL.com, 'stroke-width': 2.5, 'stroke-dasharray': '6 4', fill: 'none', class: act('com') ? 'cir-flujo' : '' }, g); tag(g, 2, 30, 150, 'com'); lbl(g, 34, 132, 'nervios', CS_COL.com, 'start');
      g = G('act'); var vol = E('g', { transform: 'translate(100 262) rotate(' + (fix ? -25 : 0) + ')' }, g); E('circle', { r: 26, fill: 'none', stroke: '#263238', 'stroke-width': 6 }, vol); E('path', { d: 'M-26 0 H26 M0 0 V26', stroke: '#263238', 'stroke-width': 4 }, vol); tag(g, 4, 136, 248, 'act'); lbl(g, 190, 278, 'manos en el volante', CS_COL.act);
    } else if (k === 'piloto') {
      E('rect', { x: 0, y: 0, width: 425, height: 300, fill: '#BBDEFB' });
      for (var v = 0; v < 3; v++) E('path', { d: 'M' + (10 + v * 12) + ' ' + (190 + v * 22) + ' q20 -14 40 0 t40 0', fill: 'none', stroke: '#90A4AE', 'stroke-width': 2.5 }); lbl(svg, 60, 272, 'viento (perturbación)', '#455A64');
      g = G('var'); E('path', { d: 'M0 130 H425', stroke: CS_COL.var, 'stroke-width': 2.5, 'stroke-dasharray': '10 6' }, g); lbl(g, 415, fix ? 172 : 122, 'ruta programada (altitud)', CS_COL.var, 'end');
      var py = fix ? 130 : 168, pl = E('g', { transform: 'translate(0 ' + (py - 150) + ')' });
      E('path', { d: 'M110 150 Q120 135 150 135 H300 Q330 138 340 150 Q330 162 300 164 H150 Q120 164 110 150 Z', fill: '#ECEFF1', stroke: '#455A64', 'stroke-width': 2 }, pl);
      E('path', { d: 'M200 150 L240 196 H260 L238 150 Z', fill: '#B0BEC5', stroke: '#455A64' }, pl); E('path', { d: 'M120 140 L104 108 H120 L140 138 Z', fill: '#B0BEC5', stroke: '#455A64' }, pl);
      for (var wv = 0; wv < 5; wv++) E('circle', { cx: 170 + wv * 22, cy: 146, r: 4, fill: '#64B5F6' }, pl);
      var clase = function (r) { return 'cs-g' + (act(r) ? ' cs-on' : '') + (i >= 0 && !act(r) ? ' cs-off' : ''); };
      var gc = E('g', { class: clase('cmp'), style: '--cc:' + CS_COL.cmp }, pl); E('rect', { x: 268, y: 140, width: 44, height: 20, rx: 4, fill: '#F3E8FA', stroke: CS_COL.cmp, 'stroke-width': 2 }, gc); E('text', { x: 290, y: 154, 'text-anchor': 'middle', 'font-size': 9, 'font-weight': 700, fill: CS_COL.cmp, text: 'CPU' }, gc); tag(gc, 3, 318, 132, 'cmp');
      var ga = E('g', { class: clase('act'), style: '--cc:' + CS_COL.act }, pl); E('rect', { x: 96, y: 146, width: 22, height: 7, rx: 3, fill: CS_COL.act, transform: 'rotate(' + (fix ? 0 : -18) + ' 116 150)' }, ga); tag(ga, 4, 92, 172, 'act');
      g = G('sen'); E('rect', { x: 345, y: 18, width: 30, height: 18, fill: '#90A4AE', stroke: '#455A64' }, g); E('path', { d: 'M335 27 H345 M375 27 H385', stroke: '#1E88E5', 'stroke-width': 6 }, g); tag(g, 1, 395, 46, 'sen'); lbl(g, 360, 60, 'GPS', CS_COL.sen);
      g = G('com'); E('path', { d: 'M355 40 L300 ' + (py - 12), stroke: CS_COL.com, 'stroke-width': 2.5, 'stroke-dasharray': '6 4', class: act('com') ? 'cir-flujo' : '' }, g); E('path', { d: 'M270 ' + py + ' H120', stroke: CS_COL.com, 'stroke-width': 2, 'stroke-dasharray': '4 4', opacity: .8, class: act('com') ? 'cir-flujo' : '' }, g); tag(g, 2, 330, 80, 'com'); lbl(g, 300, 104, 'señales digitales', CS_COL.com);
      lbl(svg, 220, 250, fix ? 'el elevador regresó el avión a la ruta' : 'el viento bajó el avión: altímetro y giroscopio lo miden', '#263238');
    } else {
      E('rect', { x: 0, y: 0, width: 425, height: 300, fill: '#FFF5F5' });
      g = G('var'); E('rect', { x: 15, y: 175, width: 395, height: 80, rx: 40, fill: '#FFCDD2', stroke: '#C62828', 'stroke-width': 3 }, g);
      for (var e = 0; e < 7; e++) E('ellipse', { cx: 50 + e * 55, cy: 215 + (e % 2 ? 14 : -14), rx: 15, ry: 9, fill: '#E53935' }, g);
      var nG = fix ? 4 : 10; for (var h = 0; h < nG; h++) { var hx = 40 + (h * 37) % 360, hy = 200 + (h * 23) % 40; E('polygon', { points: [0, 1, 2, 3, 4, 5].map(function (q) { var a = Math.PI / 3 * q; return (hx + 7 * Math.cos(a)).toFixed(1) + ',' + (hy + 7 * Math.sin(a)).toFixed(1); }).join(' '), fill: '#FDD835', stroke: '#F57F17' }, g); }
      lbl(g, 212, 286, fix ? 'glucosa normal en la sangre' : 'glucosa alta (después de comer)', CS_COL.var);
      E('path', { d: 'M40 70 Q60 30 120 45 Q170 55 200 40 Q230 30 235 60 Q238 90 190 92 Q140 96 100 110 Q50 120 40 70 Z', fill: '#F8BBD0', stroke: '#AD1457', 'stroke-width': 2 }); lbl(svg, 135, 22, 'páncreas', '#AD1457');
      g = G('sen'); [[90, 72], [120, 66], [150, 70], [180, 64]].forEach(function (p) { E('circle', { cx: p[0], cy: p[1], r: 6, fill: CS_COL.sen }, g); }); tag(g, 1, 64, 58, 'sen'); lbl(g, 135, 92, 'células beta', CS_COL.sen);
      g = G('cmp'); E('rect', { x: 245, y: 20, width: 150, height: 40, rx: 10, fill: '#F3E8FA', stroke: CS_COL.cmp, 'stroke-width': 2 }, g); lbl(g, 320, 37, fix ? 'glucosa normal' : '¿glucosa alta? → sí', CS_COL.cmp); lbl(g, 320, 52, fix ? 'deja de liberar insulina' : 'liberar insulina', CS_COL.cmp); tag(g, 3, 398, 20, 'cmp');
      g = G('com'); E('path', { d: 'M150 100 C150 140 200 150 210 185', fill: 'none', stroke: CS_COL.com, 'stroke-width': 3, 'stroke-dasharray': '6 5', class: act('com') ? 'cir-flujo' : '' }, g); for (var n = 0; n < 3; n++) E('path', { d: 'M' + (158 + n * 18) + ' ' + (125 + n * 18) + ' l0 -8 m0 8 l-6 6 m6 -6 l6 6', stroke: '#1E88E5', 'stroke-width': 2.5, fill: 'none' }, g); tag(g, 2, 128, 140, 'com'); lbl(g, 80, 160, 'insulina (hormona)', CS_COL.com);
      g = G('act'); E('circle', { cx: 330, cy: 120, r: 36, fill: '#FFE0B2', stroke: '#E65100', 'stroke-width': 2 }, g); E('circle', { cx: 330, cy: 120, r: 9, fill: '#8D6E63' }, g);
      if (fix) for (var t = 0; t < 3; t++) E('path', { d: 'M' + (300 + t * 30) + ' 178 V160', stroke: '#F57F17', 'stroke-width': 3, 'marker-end': '', class: 'cir-flujo' }, g);
      tag(g, 4, 372, 92, 'act'); lbl(g, 330, 168, 'células del músculo e hígado', CS_COL.act); lbl(g, 330, 75, fix ? 'absorben glucosa' : '', CS_COL.act);
    }
    /* anillo de retroalimentación */
    var N = [['Medir', 530, 72, 'sen'], ['Comunicar', 596, 150, 'com'], ['Comparar', 530, 228, 'cmp'], ['Corregir', 464, 150, 'act']], cx = 530, cy0 = 150;
    E('circle', { cx: cx, cy: cy0, r: 70, fill: 'none', stroke: '#CBD5E1', 'stroke-width': 3, 'stroke-dasharray': '6 6', class: i >= 0 ? 'cs-anillo' : '' });
    N.forEach(function (n, j) { var on = act(n[3]); E('rect', { x: n[1] - 38, y: n[2] - 15, width: 76, height: 30, rx: 15, fill: on ? CS_COL[n[3]] : '#fff', stroke: CS_COL[n[3]], 'stroke-width': 2 }); E('text', { x: n[1], y: n[2] + 4.5, 'text-anchor': 'middle', 'font-size': 11.5, 'font-weight': 700, fill: on ? '#fff' : CS_COL[n[3]], text: (j + 1) + '. ' + n[0] }); });
    E('text', { x: cx, y: cy0 + 10, 'text-anchor': 'middle', 'font-size': 30, fill: '#94A3B8', text: '↻' }); E('text', { x: cx, y: 262, 'text-anchor': 'middle', 'font-size': 11, fill: '#475569', text: 'retroalimentación negativa' });
    E('text', { x: cx, y: 282, 'text-anchor': 'middle', 'font-size': 11.5, 'font-weight': i >= 5 ? 800 : 400, fill: i >= 5 ? '#7B3FA0' : '#64748B', text: c.disc.join(' · ') });
  }
  /* Línea de tiempo interactiva de antecedentes (1.1) */
  var ERAS = {
    ant: ['Antigüedad', '#00838F'], ind: ['Revolución industrial', '#EF6C00'],
    xix: ['Siglo XIX: teoría', '#1565C0'], xx: ['Siglo XX: nace la cibernética', '#7B3FA0']
  };
  var HITOS = [
    { a: 'c. 270 a. C.', e: 'ant', g: 'clepsidra', t: 'Ctesibio de Alejandría: la clepsidra con flotador',
      d: 'En los relojes de agua griegos, una <b>válvula de flotador</b> mantenía constante el nivel del depósito; así el agua salía con caudal uniforme y el nivel del vaso receptor marcaba las horas.',
      r: 'Es el primer dispositivo artificial de <b>retroalimentación</b> que se conoce: el flotador <i>mide</i> el nivel y él mismo <i>corrige</i> la entrada de agua.',
      f: ['https://en.wikipedia.org/wiki/Feedback', '«Feedback», Wikipedia (con base en O. Mayr, 1970)'] },
    { a: '1788', e: 'ind', g: 'watt', t: 'Regulador centrífugo de James Watt',
      d: 'Dos esferas giran con el eje de la máquina de vapor. Si la máquina se acelera, la fuerza centrífuga las separa, sube el collar y una palanca <b>cierra la válvula de vapor</b>; si se frena, la abre.',
      r: 'Primer regulador automático de uso industrial: la máquina corrige su propia velocidad sin intervención humana.',
      f: ['https://es.wikipedia.org/wiki/Regulador_centr%C3%ADfugo', '«Regulador centrífugo», Wikipedia'] },
    { a: '1834', e: 'xix', g: 'ampere', t: 'Ampère y la palabra <i>cybernétique</i>',
      d: 'André-Marie Ampère, en su <i>Essai sur la philosophie des sciences</i>, clasifica las ciencias y llama <i>cybernétique</i> al «arte de gobernar».',
      r: 'La palabra viene del griego κυβερνήτης, «timonel». Wiener retomaría la misma raíz en 1948.',
      f: ['https://es.wikipedia.org/wiki/Cibern%C3%A9tica', '«Cibernética», Wikipedia'] },
    { a: '1868', e: 'xix', g: 'maxwell', t: 'Maxwell publica «On Governors»',
      d: 'James Clerk Maxwell analiza con ecuaciones diferenciales cuándo un regulador es <b>estable</b> (las oscilaciones se apagan) y cuándo es inestable (crecen).',
      r: 'Primer análisis matemático de la estabilidad de un sistema con retroalimentación: nace la teoría del control.',
      f: ['https://royalsocietypublishing.org/doi/10.1098/rspl.1867.0055', 'Maxwell (1868), Proc. Royal Society'] },
    { a: '1943', e: 'xx', g: 'proposito', t: 'Rosenblueth, Wiener y Bigelow: «Behavior, Purpose and Teleology»',
      d: 'Clasifican la conducta de animales y máquinas. La <b>conducta con propósito</b> se dirige a una meta y se corrige con señales que vienen de esa meta.',
      r: 'Unen fisiología e ingeniería con una sola idea: la <b>retroalimentación negativa</b>.',
      f: ['https://www.jstor.org/stable/184878', 'Philosophy of Science, 10(1), 1943'] },
    { a: '1946–1953', e: 'xx', g: 'macy', t: 'Conferencias Macy (Nueva York)',
      d: 'Reuniones periódicas donde matemáticos, ingenieros, fisiólogos, psicólogos y antropólogos discuten la retroalimentación y la comunicación.',
      r: 'Son el primer espacio <b>transdisciplinario</b> de la cibernética: el mismo concepto sirve a todas las disciplinas.',
      f: ['https://es.wikipedia.org/wiki/Conferencias_Macy', '«Conferencias Macy», Wikipedia'] },
    { a: '1948', e: 'xx', g: 'wiener', t: 'Wiener publica <i>Cybernetics</i>; Shannon, la teoría de la comunicación',
      d: 'Norbert Wiener publica <i>Cybernetics: Or Control and Communication in the Animal and the Machine</i>. Claude Shannon publica «A Mathematical Theory of Communication» con el esquema fuente → canal → destino.',
      r: 'Nace la cibernética como disciplina y se formaliza la <b>medida de la información</b>.',
      f: ['https://es.wikipedia.org/wiki/Teor%C3%ADa_de_la_informaci%C3%B3n', '«Teoría de la información», Wikipedia'] }
  ];
  function ltaSVG(k, col) {
    var T = function (x, y, s, o) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + ((o && o.a) || 'middle') + '" font-size="' + ((o && o.s) || 12) + '" font-weight="' + ((o && o.w) || 600) + '" fill="' + ((o && o.c) || '#1e293b') + '">' + s + '</text>'; };
    var g = {
      clepsidra: '<rect x="20" y="22" width="70" height="10" rx="3" fill="#94a3b8"/><g class="lta-gota"><circle cx="84" cy="44" r="4" fill="#38bdf8"/><circle cx="84" cy="58" r="3" fill="#38bdf8"/></g>' +
        '<rect x="60" y="66" width="90" height="100" rx="6" fill="#e0f2fe" stroke="' + col + '" stroke-width="3"/><rect x="63" y="92" width="84" height="71" fill="#7dd3fc"/>' +
        '<g class="lta-flota"><rect x="88" y="84" width="34" height="14" rx="5" fill="#f59e0b" stroke="#b45309"/><line x1="105" y1="84" x2="105" y2="60" stroke="#b45309" stroke-width="3"/></g>' +
        '<path d="M150 150 H200 V168" fill="none" stroke="#94a3b8" stroke-width="5"/><g class="lta-gota lta-gota--2"><circle cx="200" cy="176" r="3.5" fill="#38bdf8"/></g>' +
        '<rect x="170" y="182" width="72" height="0" fill="none"/><rect x="172" y="110" width="70" height="98" rx="6" fill="#f8fafc" stroke="' + col + '" stroke-width="3"/>' +
        '<rect class="lta-sube" x="175" y="140" width="64" height="65" fill="#7dd3fc"/>' +
        [0, 1, 2, 3].map(function (i) { return '<line x1="242" y1="' + (196 - i * 22) + '" x2="252" y2="' + (196 - i * 22) + '" stroke="#475569" stroke-width="2"/>' + T(268, 200 - i * 22, (i + 1) + ' h', { s: 10, a: 'start' }); }).join('') +
        T(105, 186, 'nivel constante', { s: 11, c: col }) + T(290, 64, 'el flotador', { s: 11 }) + T(290, 78, 'abre o cierra', { s: 11 }) + T(290, 92, 'la entrada', { s: 11 }) + '<path d="M250 70 L126 90" stroke="#475569" stroke-dasharray="4 3" fill="none"/>',
      watt: '<line x1="180" y1="20" x2="180" y2="200" stroke="#475569" stroke-width="6"/><circle cx="180" cy="40" r="7" fill="#475569"/>' +
        '<g class="lta-gira"><line x1="180" y1="40" x2="128" y2="112" stroke="#334155" stroke-width="4"/><line x1="180" y1="40" x2="232" y2="112" stroke="#334155" stroke-width="4"/>' +
        '<circle cx="128" cy="112" r="17" fill="' + col + '"/><circle cx="232" cy="112" r="17" fill="' + col + '"/><line x1="150" y1="82" x2="180" y2="140" stroke="#64748b" stroke-width="3"/><line x1="210" y1="82" x2="180" y2="140" stroke="#64748b" stroke-width="3"/></g>' +
        '<rect class="lta-collar" x="166" y="134" width="28" height="14" rx="3" fill="#1e293b"/><path d="M194 141 H270 V176" fill="none" stroke="#1e293b" stroke-width="4"/>' +
        '<rect x="252" y="176" width="40" height="26" rx="4" fill="#fde68a" stroke="#b45309" stroke-width="2"/>' + T(272, 216, 'válvula de vapor', { s: 11 }) +
        T(70, 60, 'más rápido →', { s: 11 }) + T(70, 74, 'las esferas', { s: 11 }) + T(70, 88, 'se separan', { s: 11 }) + T(310, 120, 'cierra', { s: 11, c: col }) + T(310, 134, 'el vapor', { s: 11, c: col }),
      ampere: '<path d="M40 40 Q120 24 180 44 V196 Q120 176 40 192 Z" fill="#fff" stroke="' + col + '" stroke-width="3"/><path d="M320 40 Q240 24 180 44 V196 Q240 176 320 192 Z" fill="#fff" stroke="' + col + '" stroke-width="3"/>' +
        T(110, 70, 'Essai sur la', { s: 11, w: 400 }) + T(110, 85, 'philosophie', { s: 11, w: 400 }) + T(110, 100, 'des sciences', { s: 11, w: 400 }) + T(110, 126, '1834', { s: 16, c: col, w: 800 }) +
        '<g class="lta-escribe">' + T(250, 80, 'cybernétique', { s: 17, c: col, w: 800 }) + '</g>' + T(250, 102, '«arte de gobernar»', { s: 11 }) +
        '<g class="lta-timon" transform="translate(250 150)"><circle r="24" fill="none" stroke="#92400e" stroke-width="5"/><circle r="6" fill="#92400e"/>' +
        [0, 45, 90, 135].map(function (a) { return '<line x1="-32" y1="0" x2="32" y2="0" stroke="#92400e" stroke-width="4" transform="rotate(' + a + ')"/>'; }).join('') + '</g>' + T(110, 160, 'κυβερνήτης', { s: 14, c: '#92400e' }) + T(110, 176, '= timonel', { s: 11 }),
      maxwell: (function () {
        var p1 = '', p2 = '';
        for (var x = 0; x <= 260; x += 4) { p1 += (x ? 'L' : 'M') + (60 + x) + ' ' + (110 - 55 * Math.exp(-x / 70) * Math.cos(x / 11)).toFixed(1) + ' '; p2 += (x ? 'L' : 'M') + (60 + x) + ' ' + (110 - 12 * Math.exp(x / 120) * Math.cos(x / 11)).toFixed(1) + ' '; }
        return '<line x1="60" y1="110" x2="330" y2="110" stroke="#94a3b8" stroke-dasharray="4 3"/><line x1="60" y1="30" x2="60" y2="200" stroke="#475569" stroke-width="2"/>' +
          '<path class="lta-traza lta-traza--mal" d="' + p2 + '" fill="none" stroke="#e03131" stroke-width="2" opacity=".55"/><path class="lta-traza" d="' + p1 + '" fill="none" stroke="' + col + '" stroke-width="3.5"/>' +
          T(66, 26, 'velocidad', { s: 11, a: 'start' }) + T(330, 126, 'tiempo', { s: 11, a: 'end' }) + T(250, 60, 'estable: se apaga', { s: 12, c: col }) + T(250, 200, 'inestable: crece', { s: 12, c: '#e03131' }) + T(200, 218, '«On Governors», 1868', { s: 11, w: 700 });
      })(),
      proposito: '<rect x="20" y="20" width="80" height="34" rx="17" fill="#e6f6ea" stroke="#2f9e44" stroke-width="2"/>' + T(60, 42, 'Animal', { s: 12 }) + '<rect x="260" y="20" width="80" height="34" rx="17" fill="#e7f1fb" stroke="#1c7ed6" stroke-width="2"/>' + T(300, 42, 'Máquina', { s: 12 }) +
        '<path d="M100 37 H140 M260 37 H220" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<rect x="140" y="22" width="80" height="30" rx="8" fill="' + col + '"/>' + T(180, 42, 'Meta', { s: 13, c: '#fff' }) +
        '<rect x="250" y="100" width="90" height="34" rx="8" fill="#fff" stroke="' + col + '" stroke-width="2.5"/>' + T(295, 122, 'Acción', { s: 12 }) +
        '<rect x="140" y="170" width="80" height="34" rx="8" fill="#fff" stroke="' + col + '" stroke-width="2.5"/>' + T(180, 192, 'Efecto', { s: 12 }) +
        '<rect x="20" y="100" width="90" height="34" rx="8" fill="#fdeaea" stroke="#e03131" stroke-width="2.5"/>' + T(65, 122, 'Error', { s: 12, c: '#e03131' }) +
        '<path id="lta-lazo" class="lta-traza" d="M220 37 Q295 40 295 100 M295 134 Q295 187 220 187 M140 187 Q65 187 65 134 M65 100 Q65 40 140 37" fill="none" stroke="' + col + '" stroke-width="3" marker-end="url(#lta-fl)"/>' +
        '<circle class="lta-punto" r="6" fill="#f59e0b"/>' + T(180, 120, 'retroalimentación', { s: 12, c: col }) + T(180, 136, 'negativa', { s: 12, c: col }),
      macy: '<ellipse cx="180" cy="118" rx="96" ry="50" fill="#f1e9f7" stroke="' + col + '" stroke-width="3"/>' + T(180, 114, 'retroalimentación', { s: 12, c: col }) + T(180, 130, 'y comunicación', { s: 12, c: col }) +
        [['Matemática', '#1c7ed6'], ['Ingeniería', '#EF6C00'], ['Fisiología', '#2f9e44'], ['Psicología', '#e03131'], ['Antropología', '#7048e8']].map(function (d, i) {
          var an = -Math.PI / 2 + i * 2 * Math.PI / 5, x = 180 + 136 * Math.cos(an), y = 118 + 82 * Math.sin(an);
          return '<g class="lta-silla" style="animation-delay:' + (i * 120) + 'ms"><circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="15" fill="' + d[1] + '"/>' + T(x.toFixed(0), (y + (y > 118 ? 32 : -21)).toFixed(0), d[0], { s: 13 }) + '</g>';
        }).join(''),
      wiener: '<rect x="20" y="24" width="96" height="128" rx="6" fill="' + col + '"/><rect x="28" y="24" width="6" height="128" fill="#5B2C83"/>' + T(72, 70, 'CYBER-', { s: 12, c: '#fff', w: 800 }) + T(72, 86, 'NETICS', { s: 12, c: '#fff', w: 800 }) + T(72, 128, 'N. Wiener', { s: 10, c: '#f1e9f7' }) + T(72, 142, '1948', { s: 11, c: '#fff', w: 800 }) +
        [['Fuente', 140], ['Canal', 216], ['Destino', 292]].map(function (b) { return '<rect x="' + (b[1] - 32) + '" y="66" width="64" height="32" rx="7" fill="#fff" stroke="#1c7ed6" stroke-width="2"/>' + T(b[1], 87, b[0], { s: 11 }); }).join('') +
        '<path d="M172 82 H184 M248 82 H260" stroke="#1c7ed6" stroke-width="2.5" marker-end="url(#lta-fl2)"/><g class="lta-ruido">' + T(216, 124, 'ruido', { s: 11, c: '#e03131' }) + '<path d="M196 112 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6" fill="none" stroke="#e03131" stroke-width="2"/></g>' +
        '<g class="lta-msj"><rect x="114" y="74" width="16" height="16" rx="3" fill="#f59e0b"/></g>' + T(216, 40, 'Shannon (1948)', { s: 12, w: 700 }) + T(216, 176, 'información medida en bits', { s: 11 }) + T(216, 196, 'control + comunicación', { s: 12, c: col })
    };
    return '<svg class="mx-fig lta__fig" viewBox="0 0 360 225" role="img" aria-label="Ilustración: ' + esc(HITOS.filter(function (h) { return h.g === k; })[0].t.replace(/<[^>]+>/g, '')) + '">' +
      '<defs><marker id="lta-fl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="' + col + '"/></marker><marker id="lta-fl2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#1c7ed6"/></marker></defs>' + g[k] + '</svg>';
  }
  C.pagina('CIB1-U1-T01', function () {
    var pista = $('#lta-pista'); if (!pista) return;
    var det = $('#lta-det'), rango = $('#lta-rango'), bPlay = $('#lta-play'), eras = $('#lta-eras'), act = 0, timer = null;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    eras.innerHTML = Object.keys(ERAS).map(function (k) { return '<button type="button" class="lta__era" data-e="' + k + '" style="--ec:' + ERAS[k][1] + '"><i aria-hidden="true"></i>' + ERAS[k][0] + '</button>'; }).join('');
    pista.innerHTML = '<div class="lta__riel">' + HITOS.map(function (h, i) { return '<button type="button" class="lta__hito" data-i="' + i + '" style="--ec:' + ERAS[h.e][1] + '" aria-pressed="false" aria-label="' + h.a + ': ' + esc(h.t.replace(/<[^>]+>/g, '')) + '"><span class="lta__punto" aria-hidden="true"></span><span class="lta__anio">' + h.a + '</span><span class="lta__mini">' + h.t.replace(/<[^>]+>/g, '').split(':')[0] + '</span></button>'; }).join('') + '</div>';
    rango.max = HITOS.length - 1;
    function ir(i, foco) {
      act = (i + HITOS.length) % HITOS.length; var h = HITOS[act], col = ERAS[h.e][1];
      $$('.lta__hito', pista).forEach(function (b, j) { b.classList.toggle('on', j === act); b.classList.toggle('pasado', j < act); b.setAttribute('aria-pressed', j === act ? 'true' : 'false'); });
      $$('.lta__era', eras).forEach(function (b) { b.classList.toggle('on', b.dataset.e === h.e); });
      $('.lta__riel', pista).style.setProperty('--avance', HITOS.length > 1 ? act / (HITOS.length - 1) : 0);
      rango.value = act; rango.setAttribute('aria-valuetext', h.a);
      det.style.setProperty('--ec', col);
      det.innerHTML = '<article class="lta__card"><div class="lta__visual">' + ltaSVG(h.g, col) + '</div><div class="lta__texto"><p class="lta__epoca">' + ERAS[h.e][0] + ' · hito ' + (act + 1) + ' de ' + HITOS.length + '</p><h4><span>' + h.a + '</span> ' + h.t + '</h4><p>' + h.d + '</p><p class="lta__rel"><b>Relación con la cibernética:</b> ' + h.r + '</p><p class="cita mb-0">Fuente: <a href="' + h.f[0] + '" target="_blank" rel="noopener">' + h.f[1] + '</a></p></div></article>';
      var lazo = $('#lta-lazo', det), pto = $('.lta-punto', det);
      if (lazo && pto && !reduce) { pto.innerHTML = '<animateMotion dur="4s" repeatCount="indefinite"><mpath href="#lta-lazo"/></animateMotion>'; } else if (pto) { pto.setAttribute('cx', 220); pto.setAttribute('cy', 37); }
      var b = $$('.lta__hito', pista)[act]; if (b) { try { b.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest', inline: 'center' }); } catch (e) { /* navegadores antiguos */ } if (foco) b.focus(); }
    }
    function parar() { if (timer) { clearInterval(timer); timer = null; } bPlay.setAttribute('aria-pressed', 'false'); bPlay.innerHTML = '<i class="bi bi-play-fill" aria-hidden="true"></i> Recorrer'; }
    pista.addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b) { parar(); ir(+b.dataset.i); } });
    pista.addEventListener('keydown', function (e) {
      var m = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (m) { e.preventDefault(); parar(); ir(act + m, true); } else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); parar(); ir(e.key === 'Home' ? 0 : HITOS.length - 1, true); }
    });
    eras.addEventListener('click', function (e) { var b = e.target.closest('[data-e]'); if (!b) return; parar(); for (var i = 0; i < HITOS.length; i++) if (HITOS[i].e === b.dataset.e) { ir(i); break; } });
    $('#lta-ant').addEventListener('click', function () { parar(); ir(act - 1); });
    $('#lta-sig').addEventListener('click', function () { parar(); ir(act + 1); });
    rango.addEventListener('input', function () { parar(); ir(+rango.value); });
    bPlay.addEventListener('click', function () {
      if (timer) { parar(); return; }
      bPlay.setAttribute('aria-pressed', 'true'); bPlay.innerHTML = '<i class="bi bi-pause-fill" aria-hidden="true"></i> Pausa';
      if (act === HITOS.length - 1) ir(0);
      timer = setInterval(function () { if (act >= HITOS.length - 1) { parar(); return; } ir(act + 1); }, 4500);
    });
    ir(0);
  });
  C.pagina('CIB1-U1-T01', function () {
    X.ejemplo({
      raiz: '#ej-caso', id: 'CIB1-U1-T01-caso', propuesta: { caso: 'termostato' },
      preparar: function (d) { return CASOS[d.caso] || CASOS.termostato; },
      resumen: function (c) { return '<b>' + esc(c.n) + ':</b> se controla ' + esc(c.ctl) + '.'; },
      pasos: function (c) {
        return [
          ['¿Qué se controla?', 'La variable que debe mantenerse cerca de un valor deseado: <b>' + esc(c.ctl) + '</b>.'],
          ['Medir (sensor)', 'La información la obtiene ' + esc(c.sen) + '.'],
          ['Comunicar', 'La información viaja como <b>' + esc(c.info) + '</b>: sin comunicación no hay control.'],
          ['Comparar', esc(c.cmp) + '; la diferencia es el <b>error</b>.'],
          ['Corregir (actuar)', 'Para reducir el error ' + esc(c.act) + '. Después se vuelve a medir: es un ciclo de <b>retroalimentación negativa</b>.'],
          ['Transdisciplina', 'Lo estudian ' + c.disc.join(', ') + '… y el mismo ciclo «medir → comparar → corregir» sirve para todas: por eso la cibernética es <b>transdisciplinaria</b>.']
        ];
      },
      dibujar: function (c, i, raiz) { casoSVG($('svg', raiz), Object.keys(CASOS).filter(function (k) { return CASOS[k] === c; })[0], c, i); }
    });
    /* explorador de disciplinas */
    var DISC = ['Matemáticas', 'Ingeniería', 'Computación', 'Física', 'Biología', 'Medicina', 'Psicología', 'Sociología', 'Economía'];
    var APL = [['Termostato', ['Ingeniería', 'Física', 'Computación'], 'mide y corrige la temperatura'], ['Marcapasos', ['Medicina', 'Ingeniería', 'Biología'], 'detecta el ritmo del corazón y lo corrige con impulsos eléctricos'],
      ['Robot industrial', ['Ingeniería', 'Computación', 'Matemáticas', 'Física'], 'sensores de posición corrigen el movimiento del brazo'], ['Redes neuronales', ['Computación', 'Matemáticas', 'Psicología', 'Biología'], 'se inspiran en el modelo de neurona de McCulloch y Pitts (1943)'],
      ['Proyecto Cybersyn', ['Economía', 'Sociología', 'Computación', 'Matemáticas'], 'información de fábricas para decidir en la economía (Chile, 1971–1973)'], ['Homeostasis', ['Biología', 'Medicina', 'Física'], 'el cuerpo regula temperatura, glucosa y agua']];
    var box = $('#trans-chips'), svg = $('#trans-svg'), msg = $('#trans-msg'); if (!box) return;
    box.innerHTML = APL.map(function (a, i) { return '<button type="button" class="chipx" data-i="' + i + '">' + a[0] + '</button>'; }).join('');
    function dib(k) {
      X.clear(svg); var cx = 320, cy = 180, r = 135, a = k == null ? null : APL[k];
      DISC.forEach(function (d, i) {
        var t = -Math.PI / 2 + i * 2 * Math.PI / DISC.length, x = cx + r * Math.cos(t), y = cy + r * Math.sin(t) * 0.92, on = a && a[1].indexOf(d) >= 0;
        if (on) { var p = el('path', { d: 'M' + cx + ' ' + cy + ' L' + x + ' ' + y, stroke: '#7B3FA0', 'stroke-width': 3, class: 'flujo', fill: 'none' }, svg); X.animatePath(p, 600); }
        el('rect', { x: x - 58, y: y - 16, width: 116, height: 32, rx: 16, fill: on ? '#7B3FA0' : '#F3E8FF', stroke: '#C39BD3', 'stroke-width': 2 }, svg);
        el('text', { x: x, y: y + 5, 'text-anchor': 'middle', class: 'sis-txt', fill: on ? '#fff' : '#3B1A57', text: d }, svg);
      });
      el('circle', { cx: cx, cy: cy, r: 54, fill: '#fff', stroke: '#C9A227', 'stroke-width': 4 }, svg);
      el('text', { x: cx, y: cy + 5, 'text-anchor': 'middle', class: 'sis-tit', text: 'Cibernética' }, svg);
      if (a) msg.innerHTML = '<b>' + a[0] + ':</b> ' + a[2] + '. Disciplinas: ' + a[1].join(', ') + '.';
    }
    box.addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (!b) return; $$('.chipx', box).forEach(function (x) { x.classList.toggle('on', x === b); }); dib(+b.dataset.i); });
    dib(null); msg.textContent = 'Elige una aplicación.';

    var g1 = C.preg([
      { p: '¿De qué palabra griega se formó el término «cibernética»?', ok: 'κυβερνήτης (kybernētēs): timonel', no: ['κόσμος (kósmos): orden', 'λόγος (lógos): palabra', 'τέχνη (téchnē): arte'], r: 'Wiener explica en <i>Cybernetics</i> (1948) que el nombre viene de κυβερνήτης, «timonel»: quien corrige continuamente el rumbo.' },
      { p: 'El subtítulo del libro de Norbert Wiener (1948) define el campo como el estudio de…', ok: 'el control y la comunicación en el animal y la máquina', no: ['la construcción de computadoras electrónicas', 'la programación de robots industriales', 'la energía eléctrica en los circuitos'], r: 'El título completo es <i>Cybernetics: Or Control and Communication in the Animal and the Machine</i>.' },
      { p: 'En la cibernética, ¿qué es la retroalimentación?', ok: 'Usar información del resultado de una acción para corregir la siguiente acción', no: ['Repetir siempre la misma acción sin medir nada', 'Enviar un mensaje sin esperar respuesta', 'Guardar datos en la memoria de una computadora'], r: 'La retroalimentación cierra el ciclo medir → comparar → corregir.' }
    ], 'concepto');
    var g2 = C.preg([
      { p: '¿Quién usó en 1834 la palabra <i>cybernétique</i> para referirse al arte de gobernar?', ok: 'André-Marie Ampère', no: ['James Clerk Maxwell', 'James Watt', 'Norbert Wiener'], r: 'Ampère la incluyó en su clasificación de las ciencias (<i>Essai sur la philosophie des sciences</i>).' },
      { p: '¿Qué analizó James Clerk Maxwell en «On Governors» (1868)?', ok: 'La estabilidad de los reguladores automáticos', no: ['La velocidad de la luz', 'El primer lenguaje de programación', 'La estructura del ADN'], r: 'Fue el primer análisis matemático de por qué algunos reguladores oscilan.' },
      { p: '¿Qué artículo de 1943 se considera base de la cibernética?', ok: '«Behavior, Purpose and Teleology» de Rosenblueth, Wiener y Bigelow', no: ['«On Computable Numbers» de Turing', '«A Mathematical Theory of Communication» de Shannon', '«On Governors» de Maxwell'], r: 'En él se explica la conducta con propósito mediante retroalimentación negativa.' },
      { p: 'El regulador centrífugo de Watt (1788) es un ejemplo temprano de…', ok: 'control automático con retroalimentación', no: ['computadora programable', 'transmisión de información por radio', 'sistema cerrado sin entradas'], r: 'Si la máquina se acelera, las esferas se separan y cierran la válvula de vapor: mide y corrige.' }
    ], 'antecedentes');
    var g3 = C.preg([
      { p: 'Varias disciplinas estudian el mismo objeto, cada una con su método y sin integrarse. Esto es…', ok: 'multidisciplina', no: ['interdisciplina', 'transdisciplina', 'cibernética'], r: 'En la multidisciplina las disciplinas solo se suman.' },
      { p: 'Se transfieren métodos de una disciplina a otra (por ejemplo, ecuaciones a la biología). Esto es…', ok: 'interdisciplina', no: ['multidisciplina', 'transdisciplina', 'retroalimentación'], r: 'La interdisciplina transfiere métodos.' },
      { p: 'Lo que está entre, a través y más allá de las disciplinas, buscando una comprensión común. Esto es…', ok: 'transdisciplina', no: ['multidisciplina', 'interdisciplina', 'especialización'], r: 'Así la define la Carta de la Transdisciplinariedad (1994).' },
      { p: '¿Por qué se dice que la cibernética es transdisciplinaria?', ok: 'Porque sus conceptos (información, control, retroalimentación) sirven igual para máquinas, seres vivos y sociedades', no: ['Porque solo la estudian los ingenieros', 'Porque nació en una sola universidad', 'Porque no usa matemáticas'], r: 'El mismo esquema medir → comparar → corregir aparece en muchas disciplinas.' }
    ], 'transdisciplina');
    var g4 = function () {
      var k = R.pick(Object.keys(CASOS)), c = CASOS[k], q = R.pick([['sensor (mide)', c.sen], ['actuador (corrige)', c.act]]);
      var otros = Object.keys(CASOS).filter(function (x) { return x !== k; }).map(function (x) { return q[0][0] === 's' ? CASOS[x].sen : CASOS[x].act; });
      return X.opcion('En el caso «' + esc(c.n) + '», ¿qué cumple el papel de <b>' + q[0] + '</b>?', q[1], otros, [['Ciclo', 'Se controla ' + esc(c.ctl) + '. Mide: ' + esc(c.sen) + '. Corrige: ' + esc(c.act) + '.']], { tag: 'caso' });
    };
    banco([g1, g2, g3, g4]);
  });

  /* ================= 1.2 Autores y autoras ================= */
  var P = {
    babbage: { n: 'Charles Babbage', v: '1791–1871', pa: 'Inglaterra', a: 1834, o: 'Matemático e inventor. Diseñó la Máquina Diferencial (desde 1822) para calcular tablas y, desde 1834, la Máquina Analítica: una calculadora mecánica de propósito general con «almacén» (memoria) y «molino» (unidad de cálculo) que recibiría instrucciones y datos en tarjetas perforadas, tomadas del telar de Jacquard. No llegó a terminarla.', r: 'La Máquina Analítica anticipa la organización de la computadora: entrada, memoria, unidad de cálculo, control por programa y salida.', f: 'https://mathshistory.st-andrews.ac.uk/Biographies/Babbage/' },
    lovelace: { n: 'Ada Lovelace', v: '1815–1852', pa: 'Inglaterra', a: 1843, o: 'Tradujo al inglés un artículo de Luigi Menabrea sobre la Máquina Analítica de Charles Babbage y le añadió extensas «Notas». La Nota G describe paso a paso cómo la máquina calcularía los números de Bernoulli.', r: 'Se considera uno de los primeros algoritmos pensados para una máquina. Lovelace intuyó que la máquina podía manipular símbolos y no solo números.', f: 'https://mathshistory.st-andrews.ac.uk/Biographies/Lovelace/' },
    turing: { n: 'Alan Turing', v: '1912–1954', pa: 'Inglaterra', a: 1936, o: 'En «On Computable Numbers» (1936) definió la máquina de Turing, modelo matemático de cualquier cálculo mecánico. En la Segunda Guerra Mundial trabajó en Bletchley Park descifrando mensajes de Enigma; en 1950 propuso el «juego de imitación».', r: 'Su modelo es la base teórica de la computadora; participó en el Ratio Club, grupo británico de cibernética, y estudió máquinas que aprenden.', f: 'https://mathshistory.st-andrews.ac.uk/Biographies/Turing/' },
    shannon: { n: 'Claude Shannon', v: '1916–2001', pa: 'Estados Unidos', a: 1937, o: 'En su tesis de maestría del MIT (1937) mostró que el álgebra de Boole sirve para analizar y diseñar circuitos de relevadores. En 1948 publicó «A Mathematical Theory of Communication», donde mide la información en bits.', r: 'La comunicación y la información son pilares de la cibernética; participó en las conferencias Macy.', f: 'https://mathshistory.st-andrews.ac.uk/Biographies/Shannon/' },
    rosenblueth: { n: 'Arturo Rosenblueth', v: '1900–1970', pa: 'México', a: 1943, o: 'Fisiólogo nacido en Chihuahua. Trabajó en Harvard con Walter B. Cannon, estudioso de la homeostasis, y después en el Instituto Nacional de Cardiología. En 1943 publicó con Wiener y Bigelow «Behavior, Purpose and Teleology».', r: 'Coautor de las ideas fundadoras de la cibernética (Wiener le dedicó <i>Cybernetics</i>); fue el primer director del Cinvestav.', f: 'https://es.wikipedia.org/wiki/Arturo_Rosenblueth' },
    bartik: { n: 'Jean Jennings Bartik', v: '1924–2011', pa: 'Estados Unidos', a: 1945, o: 'Una de las seis programadoras originales de la ENIAC, presentada en 1946. El equipo aprendió a programarla sin manuales, a partir de diagramas y del cableado de la máquina. Después trabajó en BINAC y UNIVAC.', r: 'Su trabajo muestra el paso de la teoría a la programación real de máquinas que procesan información.', f: 'https://computerhistory.org/profile/jean-jennings-bartik/' },
    booth: { n: 'Kathleen Booth', v: '1922–2022', pa: 'Inglaterra', a: 1947, o: 'Con Andrew Booth construyó en el Birkbeck College las computadoras ARC, SEC y APE(X)C. En el informe «Coding for A.R.C.» (1947) describió el primer lenguaje ensamblador.', r: 'El ensamblador permite escribir instrucciones con abreviaturas en lugar de números binarios: acerca a las personas a la máquina.', f: 'https://mathshistory.st-andrews.ac.uk/Biographies/Booth_Kathleen/' },
    wiener: { n: 'Norbert Wiener', v: '1894–1964', pa: 'Estados Unidos', a: 1948, o: 'Matemático del MIT. En la Segunda Guerra Mundial trabajó con Julian Bigelow en un predictor para la artillería antiaérea, lo que lo llevó a estudiar la retroalimentación. En 1948 publicó <i>Cybernetics</i>.', r: 'Fundador de la disciplina y autor de su nombre.', f: 'https://mathshistory.st-andrews.ac.uk/Biographies/Wiener_Norbert/' }
  };
  var ORDEN = ['babbage', 'lovelace', 'turing', 'shannon', 'rosenblueth', 'bartik', 'booth', 'wiener'];
  /* Relaciones documentadas (punto 32). tipo: colab = trabajo conjunto o encuentro; cita = una obra cita o discute a la otra; par = trabajos paralelos.
     Fuentes: Rosenblueth, Wiener y Bigelow (1943); Wiener (1948), introducción de Cybernetics; Shannon (1948), nota 4; Turing (1950), sección 6.6;
     Wikipedia «Claude Shannon» (cita a Hodges, 1992). No se incluyen relaciones sin registro (p. ej., una visita de Wiener a Turing sin fecha verificable). */
  var REL = [
    { a: 'rosenblueth', b: 'wiener', tipo: 'colab', t: 'Fundadores de la cibernética', res: 'Coautores de «Behavior, Purpose and Teleology» (1943); en 1945 investigaron juntos en el Instituto Nacional de Cardiología y Wiener le dedicó <i>Cybernetics</i> (1948).',
      cuando: [['1942', 'Rosenblueth expuso en Nueva York, en una reunión de la Fundación Josiah Macy, las ideas del artículo que preparaba con Wiener y Bigelow.'], ['1943', 'Publicaron con Julian Bigelow «Behavior, Purpose and Teleology»: la conducta con propósito se explica con retroalimentación negativa.'], ['1945', 'Wiener pasó unas diez semanas en México, invitado por Rosenblueth, en el Instituto Nacional de Cardiología; presentaron resultados en la reunión de la Sociedad Matemática Mexicana en Guadalajara.'], ['1948', 'Wiener publicó <i>Cybernetics</i>, dedicado «a Arturo Rosenblueth, por muchos años mi compañero en la ciencia».']],
      qa: 'Aportó la fisiología: experimentos con músculo cardiaco y tejido nervioso, y la pregunta de cómo un organismo corrige su conducta.', qb: 'Aportó las matemáticas: modelos de conducción en medios y de redes aleatorias de fibras, que explicaban el aleteo y la fibrilación del corazón.',
      inf: 'De esta colaboración nace la cibernética como ciencia del control y la comunicación en el animal y en la máquina. Wiener cuenta que el método estadístico de sus redes cardiacas fue extendido después a redes de neuronas por Walter Pitts.', f: [['https://www.jstor.org/stable/184878', 'Rosenblueth, Wiener y Bigelow (1943)'], ['https://archive.org/details/norbert-wiener-cybernetics', 'Wiener (1948), introducción']] },
    { a: 'shannon', b: 'wiener', tipo: 'cita', t: 'Dos teorías de la información en 1948', res: 'En 1948 ambos publicaron una medida de la información y se reconocieron mutuamente: Shannon reconoció que la teoría de la comunicación debe mucho a Wiener; Wiener lo nombra en <i>Cybernetics</i>.',
      cuando: [['1937', 'Shannon aplicó el álgebra de Boole a circuitos de conmutación en su tesis del MIT; Wiener la menciona en <i>Cybernetics</i>.'], ['1948', 'Shannon publicó «A Mathematical Theory of Communication»; en la nota 4 reconoce que la teoría de la comunicación debe a Wiener buena parte de su filosofía y su teoría básicas.'], ['1948', 'Wiener escribió que la idea de medir la información surgió al mismo tiempo con R. A. Fisher, con Shannon y con él mismo.']],
      qa: 'Estudió cómo codificar y transmitir mensajes: midió la información en bits y la capacidad de un canal con ruido.', qb: 'Estudió el ruido y el filtrado de mensajes (predicción y filtrado de señales) desde la estadística.',
      inf: 'La información se volvió una magnitud medible y un pilar de la cibernética; ambos participaron en las conferencias Macy, donde se discutían estas ideas.', f: [['https://doi.org/10.1002/j.1538-7305.1948.tb01338.x', 'Shannon (1948), nota 4'], ['https://archive.org/details/norbert-wiener-cybernetics', 'Wiener (1948), introducción'], ['https://en.wikipedia.org/wiki/Macy_conferences', 'Conferencias Macy']] },
    { a: 'shannon', b: 'turing', tipo: 'colab', t: 'Un encuentro en los Laboratorios Bell', res: 'A principios de 1943 coincidieron durante unos dos meses en los Laboratorios Bell; Turing le mostró a Shannon su artículo de 1936 sobre la máquina universal.',
      cuando: [['1936', 'Turing publicó «On Computable Numbers», donde define la máquina de Turing.'], ['1943', 'Turing visitó los Laboratorios Bell, en Estados Unidos, por un proyecto de cifrado de voz de la guerra. A la hora del té conversaba con Shannon sobre máquinas que piensan.']],
      qa: 'Compartió su visión de la información y de los circuitos lógicos; las ideas de Turing complementaban las suyas.', qb: 'Explicó su modelo de máquina universal: una máquina que puede imitar a cualquier otra si recibe la descripción adecuada.',
      inf: 'Ambos siguieron pensando en máquinas que razonan: Shannon describió en 1950 cómo programar una computadora para jugar ajedrez y en 1956 coorganizó el taller de Dartmouth, origen de la inteligencia artificial.', f: [['https://en.wikipedia.org/wiki/Claude_Shannon', 'Wikipedia «Claude Shannon» (cita a Hodges, 1992)']] },
    { a: 'lovelace', b: 'turing', tipo: 'cita', t: 'Un diálogo a través de un siglo', res: 'En «Computing Machinery and Intelligence» (1950) Turing discute la «objeción de Lady Lovelace»: que una máquina solo hace lo que se le ordena.',
      cuando: [['1843', 'En sus Notas sobre la Máquina Analítica, Lovelace escribió que la máquina no pretende originar nada: solo hace lo que sabemos ordenarle.'], ['1950', 'Turing dedicó una sección de su artículo a esa «objeción de Lady Lovelace» y respondió que las máquinas pueden sorprendernos.']],
      qa: 'Describió un algoritmo para una máquina (la Nota G) y reflexionó sobre sus límites: la máquina sigue instrucciones.', qb: 'Propuso el «juego de imitación» y sostuvo que una máquina que aprende podría producir resultados que su programador no previó.',
      inf: 'No se conocieron: Lovelace murió en 1852. Su pregunta sobre la creatividad de las máquinas sigue presente en los debates actuales sobre inteligencia artificial.', f: [['https://doi.org/10.1093/mind/LIX.236.433', 'Turing (1950), sección 6.6'], ['https://en.wikipedia.org/wiki/Computing_Machinery_and_Intelligence', 'Wikipedia «Computing Machinery and Intelligence»']] },
    { a: 'turing', b: 'wiener', tipo: 'cita', t: 'La máquina de Turing en <i>Cybernetics</i>', res: 'En <i>Cybernetics</i> (1948) Wiener cita el artículo de Turing de 1936 y lo llama quizá el primero en estudiar las posibilidades lógicas de la máquina como experimento intelectual.',
      cuando: [['1936', 'Turing definió su máquina abstracta en «On Computable Numbers».'], ['1948', 'Wiener lo cita en la introducción de <i>Cybernetics</i> y menciona que Turing dirige el programa de computadoras del National Physical Laboratory, en Teddington.']],
      qa: 'Dio el modelo matemático de cualquier cálculo mecánico y diseñó computadoras reales después de la guerra.', qb: 'Conectó las máquinas de calcular con el estudio del sistema nervioso, que es uno de los temas de la cibernética.',
      inf: 'La obra de Turing quedó incorporada a la cibernética desde su libro fundador; en Gran Bretaña Turing participó en el Ratio Club, grupo dedicado a estas ideas.', f: [['https://archive.org/details/norbert-wiener-cybernetics', 'Wiener (1948), introducción'], ['https://doi.org/10.1112/plms/s2-42.1.230', 'Turing (1936)']] },
    { a: 'bartik', b: 'booth', tipo: 'par', t: 'Trabajos paralelos: programar las primeras máquinas', res: 'Trabajos paralelos; no hay registro de colaboración. Ambas programaron algunas de las primeras computadoras electrónicas (ENIAC en Estados Unidos y ARC en Inglaterra) en la década de 1940.',
      cuando: [['1945–1946', 'Bartik y otras cinco mujeres programaron la ENIAC, en Filadelfia, sin manuales.'], ['1947', 'Kathleen Booth describió en «Coding for A.R.C.», en Londres, el primer lenguaje ensamblador.']],
      qa: 'Programó la ENIAC conectando cables e interruptores a partir de diagramas; después trabajó en BINAC y UNIVAC.', qb: 'Escribió instrucciones con abreviaturas en lugar de números binarios: el ensamblador.',
      inf: 'Ninguna citó a la otra. Sus trabajos muestran que la programación nació a la vez en varios lugares y se convirtió en una profesión.', f: [['https://computerhistory.org/profile/jean-jennings-bartik/', 'Computer History Museum'], ['https://mathshistory.st-andrews.ac.uk/Biographies/Booth_Kathleen/', 'MacTutor «Kathleen Booth»']] },
    { a: 'babbage', b: 'lovelace', tipo: 'colab', t: 'La Máquina Analítica y sus Notas', res: 'Se conocieron en 1833. En 1843 Lovelace tradujo el artículo de Luigi Menabrea sobre la Máquina Analítica de Babbage y, en correspondencia con él, le añadió las Notas, entre ellas la Nota G.',
      cuando: [['1833', 'Lovelace, de 17 años, conoce a Babbage y ve funcionar una parte de la Máquina Diferencial.'], ['1842', 'Menabrea publica en francés un artículo sobre la Máquina Analítica, basado en las conferencias de Babbage en Turín (1840).'], ['1843', 'Lovelace publica la traducción con siete notas (A a G); mientras las escribe intercambia cartas con Babbage.']],
      qa: 'Diseñó la máquina: almacén, molino y lectura de tarjetas perforadas.', qb: 'Explicó cómo programarla y vio que podría manipular símbolos, no solo números.',
      inf: 'La pareja máquina y programa anticipa la distinción entre hardware y software; en 1950 Turing discutió la «objeción de Lady Lovelace».', f: [['https://mathshistory.st-andrews.ac.uk/Biographies/Babbage/', 'MacTutor «Charles Babbage»'], ['https://mathshistory.st-andrews.ac.uk/Biographies/Lovelace/', 'MacTutor «Ada Lovelace»']] }
  ];
  var CONEX = {}; REL.forEach(function (r) { CONEX[[r.a, r.b].sort().join('|')] = r.res; });
  var RED_N = { babbage: [225, 195], lovelace: [95, 95], turing: [330, 80], shannon: [600, 95], wiener: [455, 270], rosenblueth: [615, 340], bartik: [105, 300], booth: [300, 345] };
  var RED_C = { babbage: '#92400E', lovelace: '#7B3FA0', turing: '#1565C0', shannon: '#00838F', wiener: '#C62828', rosenblueth: '#2E7D32', bartik: '#C2410C', booth: '#AD1457' };
  var RED_I = { babbage: 'bi-postcard', lovelace: 'bi-gear-wide-connected', turing: 'bi-infinity', shannon: 'bi-broadcast', wiener: 'bi-arrow-repeat', rosenblueth: 'bi-heart-pulse', bartik: 'bi-plug', booth: 'bi-code-square' };
  var RED_K = { babbage: 'Máquina Analítica programada con tarjetas perforadas (1834).', lovelace: 'Primer algoritmo para una máquina (Nota G, 1843).', turing: 'Máquina de Turing (1936) y juego de imitación (1950).', shannon: 'Álgebra de Boole en circuitos (1937) e información en bits (1948).', wiener: 'Retroalimentación y <i>Cybernetics</i> (1948).', rosenblueth: 'Conducta con propósito (1943); primer director del Cinvestav.', bartik: 'Programadora original de la ENIAC (1945–1946).', booth: 'Primer lenguaje ensamblador (1947).' };
  var RED_T = { colab: ['Trabajo conjunto o encuentro', '#1565C0'], cita: ['Una obra cita o discute a la otra', '#7B3FA0'], par: ['Trabajos paralelos, sin colaboración', '#94A3B8'] };
  /* Conceptos y descripciones formales por persona (punto 64: antes eran tres tarjetas aparte; ahora se consultan desde la red) */
  var RED_D = {
    babbage: ['Máquina programable', 'Máquina que sigue una secuencia de instrucciones que recibe desde fuera. La Máquina Analítica separaba el almacén (memoria) del molino (unidad de cálculo) y leía operaciones y datos en tarjetas perforadas, como el telar de Jacquard.'],
    lovelace: ['Algoritmo', 'Secuencia finita de instrucciones precisas que una máquina sigue paso a paso para resolver un problema. En la Nota G (1843) Lovelace describió cómo la Máquina Analítica de Charles Babbage calcularía los números de Bernoulli.'],
    turing: ['Máquina de Turing', 'Modelo matemático que define qué significa «calcular»: una cinta dividida en casillas, un cabezal que lee y escribe símbolos y una tabla finita de reglas que indica, según el estado y el símbolo leído, qué escribir, hacia dónde moverse y a qué estado pasar (1936).'],
    shannon: ['Información y bit', 'En 1937 mostró que el álgebra de Boole describe los circuitos de relevadores (abierto/cerrado = 0/1). En 1948 midió la información en bits: un bit es la información que se obtiene al elegir entre dos opciones igualmente probables.'],
    rosenblueth: ['Conducta con propósito', 'Conducta dirigida a una meta que se corrige con retroalimentación negativa: el sistema compara lo que logra con lo que busca y reduce la diferencia. La explicó en 1943 con Norbert Wiener y Julian Bigelow, uniendo la fisiología y las matemáticas.'],
    wiener: ['Retroalimentación y cibernética', 'Retroalimentación: parte de la salida de un sistema regresa a su entrada para corregir su funcionamiento. Cibernética: ciencia del control y la comunicación en el animal y en la máquina, nombre del libro que Wiener publicó en 1948 y dedicó a Rosenblueth.'],
    bartik: ['Programación', 'Preparar la secuencia de operaciones que ejecutará una computadora. En la ENIAC (1945–1946) se programaba conectando cables y ajustando interruptores; las seis programadoras originales aprendieron a hacerlo sin manuales, a partir de diagramas.'],
    booth: ['Lenguaje ensamblador', 'Lenguaje en el que cada instrucción de máquina se escribe con una abreviatura (mnemónico) en lugar de números binarios; un traductor la convierte después en código de máquina. Kathleen Booth lo describió en «Coding for A.R.C.» (1947).']
  };
  function iniciales(n) { var w = n.split(' '); return w[0][0] + w[w.length - 1][0]; }
  /* G61 · ilustraciones de la obra de cada persona, con aspecto de archivo. Son dibujos simplificados de obras documentadas
     (no son las piezas originales ni retratos). Los datos de cada pie coinciden con P (arriba) y con sus fuentes. */
  var ARTE = {
    babbage: 'Máquina Analítica (desde 1834): columnas de ruedas con cifras, como las del «almacén» (memoria). Ilustración simplificada.',
    lovelace: 'Nota G (1843): tabla de operaciones para calcular los números de Bernoulli con la Máquina Analítica. Ilustración simplificada.',
    turing: 'Máquina de Turing (1936): una cinta dividida en casillas y un cabezal que lee, escribe y se mueve. Ilustración simplificada.',
    shannon: 'Circuito de relevadores (1937): dos contactos en serie; la lámpara enciende solo si A y B se cierran. Ilustración simplificada.',
    rosenblueth: '«Behavior, Purpose and Teleology» (1943), artículo de Rosenblueth, Wiener y Bigelow en Philosophy of Science. Ilustración simplificada.',
    bartik: 'ENIAC (1945–1946): paneles con interruptores, perillas y cables de conexión con los que se programaba. Ilustración simplificada.',
    booth: '«Coding for A.R.C.» (1947): informe en el que Kathleen Booth describió el lenguaje ensamblador. Ilustración simplificada.',
    wiener: 'Cybernetics (1948), libro de Norbert Wiener. Ilustración simplificada.'
  };
  function arte(k, mini) {
    var s = '', i, j;
    function t(x, y, txt, z, o) { if (mini) return ''; o = o || ''; return '<text x="' + x + '" y="' + y + '" font-size="' + (z || 13) + '" ' + o + (o.indexOf('fill=') >= 0 ? '' : ' fill="#3B2E20"') + '>' + txt + '</text>'; }
    var M = 'text-anchor="middle"', G = 'font-family="Georgia,\'Times New Roman\',serif"', CN = 'font-family="\'Courier New\',monospace"';
    function lineas(x, y, w, n, paso) { var r = ''; for (var q = 0; q < n; q++) r += '<rect x="' + x + '" y="' + (y + q * paso) + '" width="' + (w * (0.62 + ((q * 37) % 38) / 100)) + '" height="3.5" rx="1.5" fill="#8B7355" opacity=".55"/>'; return r; }
    if (k === 'babbage') {
      var D = [[3, 1, 4, 1, 5], [2, 7, 1, 8, 2], [1, 4, 1, 4, 2]];
      s += '<rect x="16" y="150" width="208" height="14" rx="2" fill="#6B4F2A"/><rect x="16" y="15" width="208" height="9" rx="2" fill="#8A6B3D"/>';
      [58, 118, 178].forEach(function (c, n) { s += '<line x1="' + c + '" y1="24" x2="' + c + '" y2="150" stroke="#5C4425" stroke-width="4"/>'; for (j = 0; j < 5; j++) { var y = 31 + j * 23; s += '<rect x="' + (c - 25) + '" y="' + y + '" width="50" height="16" rx="8" fill="#C8A464" stroke="#6B4F2A" stroke-width="1.5"/><line x1="' + (c - 25) + '" y1="' + (y + 8) + '" x2="' + (c + 25) + '" y2="' + (y + 8) + '" stroke="#A3824A" stroke-width=".8"/>' + t(c, y + 12.5, D[n][j], 13, M + ' ' + G + ' font-weight="700"'); } });
    } else if (k === 'lovelace') {
      s += '<rect x="20" y="10" width="200" height="160" fill="#FBF5E6" stroke="#C9B48A"/>' + t(120, 30, 'Nota G · números de Bernoulli', 13, M + ' ' + G + ' font-style="italic"');
      var X = [20, 48, 80, 142, 182, 220], OP = ['×', '−', '+', '÷', '÷', '−'], VA = ['V₂ × V₃', 'V₄ − V₁', 'V₅ + V₁', 'V₅ ÷ V₄', 'V₁₁ ÷ V₂', 'V₁₃ − V₁₁'];
      for (i = 0; i <= 6; i++) s += '<line x1="20" y1="' + (40 + i * 21) + '" x2="220" y2="' + (40 + i * 21) + '" stroke="#B79E72" stroke-width="' + (i ? 0.8 : 1.6) + '"/>';
      X.forEach(function (x) { s += '<line x1="' + x + '" y1="40" x2="' + x + '" y2="166" stroke="#B79E72" stroke-width=".8"/>'; });
      for (i = 0; i < 6; i++) { var y = 56 + i * 21; s += t(34, y, i + 1, 13, M + ' ' + G) + t(66, y, OP[i], 15, M + ' ' + G + ' font-weight="700"') + t(111, y, VA[i], 13, M + ' ' + G + ' font-style="italic"') + '<path d="M147 ' + (y - 4) + ' q5 -5 10 0 t10 0 t10 0" fill="none" stroke="#6B5640" stroke-width="1.2"/><path d="M186 ' + (y - 4) + ' q5 -5 10 0 t10 0 t10 0" fill="none" stroke="#6B5640" stroke-width="1.2"/>'; }
    } else if (k === 'turing') {
      var SY = ['1', '0', '1', '1', '0', '', '1', '0', ''];
      for (i = 0; i < 9; i++) s += '<rect x="' + (3 + i * 26) + '" y="98" width="26" height="34" fill="#FBF5E6" stroke="#6B4F2A" stroke-width="1.5"/>' + t(16 + i * 26, 121, SY[i], 18, M + ' ' + CN + ' font-weight="700"');
      s += '<rect x="90" y="24" width="66" height="44" rx="6" fill="#5C4425"/><path d="M113 68 L133 68 L123 92 Z" fill="#5C4425"/>' + t(123, 43, 'estado', 13, M + ' ' + G + ' fill="#F3E9D2"') + t(123, 60, 'q₁', 15, M + ' ' + G + ' font-weight="700" fill="#F3E9D2"');
      s += '<path d="M60 46 h20 M60 46 l7 -5 M60 46 l7 5 M186 46 h-20 M186 46 l-7 -5 M186 46 l-7 5" stroke="#5C4425" stroke-width="2.5" fill="none" stroke-linecap="round"/>' + t(120, 158, 'lee · escribe · se mueve', 13, M + ' ' + G + ' font-style="italic"');
    } else if (k === 'shannon') {
      s += '<path d="M28 74 V40 H212 V86 M212 114 V146 H28 V100" fill="none" stroke="#3B2E20" stroke-width="2.5"/><line x1="16" y1="74" x2="40" y2="74" stroke="#3B2E20" stroke-width="3"/><line x1="22" y1="82" x2="34" y2="82" stroke="#3B2E20" stroke-width="3"/><line x1="16" y1="92" x2="40" y2="92" stroke="#3B2E20" stroke-width="3"/><line x1="22" y1="100" x2="34" y2="100" stroke="#3B2E20" stroke-width="3"/>';
      s += '<circle cx="212" cy="100" r="14" fill="#FBF5E6" stroke="#3B2E20" stroke-width="2.5"/><path d="M202 90 L222 110 M222 90 L202 110" stroke="#3B2E20" stroke-width="2"/>';
      [[78, 1], [146, 0]].forEach(function (c, n) { var x = c[0]; s += '<rect x="' + (x - 6) + '" y="36" width="56" height="8" fill="#F3E9D2"/><circle cx="' + x + '" cy="40" r="3.5" fill="#3B2E20"/><circle cx="' + (x + 44) + '" cy="40" r="3.5" fill="#3B2E20"/><line x1="' + x + '" y1="40" x2="' + (x + (c[1] ? 44 : 40)) + '" y2="' + (c[1] ? 40 : 24) + '" stroke="#3B2E20" stroke-width="3" stroke-linecap="round"/>';
        s += '<rect x="' + (x + 8) + '" y="62" width="28" height="36" rx="3" fill="#B08D57" stroke="#5C4425" stroke-width="1.5"/>'; for (j = 0; j < 6; j++) s += '<line x1="' + (x + 8) + '" y1="' + (66 + j * 5.5) + '" x2="' + (x + 36) + '" y2="' + (68 + j * 5.5) + '" stroke="#5C4425" stroke-width="1"/>';
        s += '<line x1="' + (x + 22) + '" y1="62" x2="' + (x + 22) + '" y2="46" stroke="#5C4425" stroke-width="1.5" stroke-dasharray="3 2"/>' + t(x + 22, 118, n ? 'B' : 'A', 16, M + ' ' + G + ' font-weight="700"'); });
      s += t(120, 168, 'contactos en serie', 13, M + ' ' + G + ' font-style="italic"');
    } else if (k === 'rosenblueth') {
      s += '<rect x="10" y="8" width="220" height="166" fill="#FBF5E6" stroke="#C9B48A"/>' + t(120, 29, 'PHILOSOPHY OF SCIENCE', 13, M + ' ' + G + ' font-weight="700"') + '<line x1="24" y1="36" x2="216" y2="36" stroke="#6B5640"/>' + t(120, 52, 'Vol. 10 · núm. 1 · 1943', 13, M + ' ' + G + ' font-style="italic"');
      s += t(120, 80, 'BEHAVIOR, PURPOSE', 15, M + ' ' + G + ' font-weight="700"') + t(120, 98, 'AND TELEOLOGY', 15, M + ' ' + G + ' font-weight="700"') + t(120, 118, 'A. Rosenblueth, N. Wiener', 13, M + ' ' + G) + t(120, 134, 'y J. Bigelow', 13, M + ' ' + G) + lineas(46, 146, 148, 5, 6);
      if (mini) s += '<rect x="56" y="74" width="128" height="8" fill="#6B5640"/><rect x="66" y="90" width="108" height="8" fill="#6B5640"/>' + lineas(46, 112, 148, 9, 6);
    } else if (k === 'bartik') {
      var CAB = ['#8B5E3C', '#4A6A8A', '#9B3B2E'];
      [8, 84, 160].forEach(function (x, n) { s += '<rect x="' + x + '" y="12" width="72" height="146" rx="2" fill="#3A332B"/><rect x="' + (x + 4) + '" y="16" width="64" height="20" fill="#2B2620"/>'; for (i = 0; i < 6; i++) s += '<circle cx="' + (x + 12 + i * 10) + '" cy="26" r="3" fill="#E8A33A"/>';
        for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) s += '<circle cx="' + (x + 16 + j * 20) + '" cy="' + (52 + i * 22) + '" r="6.5" fill="#CFC3A8" stroke="#1E1A15"/><line x1="' + (x + 16 + j * 20) + '" y1="' + (52 + i * 22) + '" x2="' + (x + 16 + j * 20 + 4) + '" y2="' + (52 + i * 22 - 4) + '" stroke="#1E1A15" stroke-width="1.5"/>';
        for (i = 0; i < 6; i++) s += '<rect x="' + (x + 9 + i * 10) + '" y="122" width="5" height="12" rx="1" fill="#CFC3A8"/>'; });
      s += '<path d="M44 140 C60 160 110 160 120 140" fill="none" stroke="' + CAB[0] + '" stroke-width="3.5"/><path d="M124 140 C140 158 186 158 196 140" fill="none" stroke="' + CAB[1] + '" stroke-width="3.5"/><path d="M30 140 C70 164 170 164 210 140" fill="none" stroke="' + CAB[2] + '" stroke-width="3"/>' + t(120, 176, 'ENIAC', 13, M + ' ' + G + ' font-weight="700"');
    } else if (k === 'booth') {
      s += '<rect x="46" y="10" width="150" height="162" fill="#FBF5E6" stroke="#C9B48A"/><line x1="56" y1="18" x2="72" y2="18" stroke="#8C96A3" stroke-width="3"/>' + t(121, 50, 'CODING FOR', 16, M + ' ' + CN + ' font-weight="700"') + t(121, 72, 'A.R.C.', 20, M + ' ' + CN + ' font-weight="700"') + t(121, 94, '1947', 14, M + ' ' + CN) + '<line x1="70" y1="104" x2="172" y2="104" stroke="#6B5640"/>' + lineas(64, 114, 114, 8, 7);
      if (mini) s += '<rect x="76" y="40" width="90" height="10" fill="#3B2E20"/><rect x="90" y="60" width="62" height="12" fill="#3B2E20"/>';
    } else if (k === 'wiener') {
      s += '<rect x="26" y="12" width="14" height="158" fill="#431E18"/><rect x="40" y="12" width="168" height="158" fill="#5B2A22"/><rect x="48" y="20" width="152" height="142" fill="none" stroke="#C9A86A" stroke-width="1.2"/>';
      var C2 = ' fill="#EAD9B8"'; s += t(124, 52, 'CYBERNETICS', 17, M + ' ' + G + ' font-weight="700" letter-spacing="1"' + C2) + t(124, 76, 'or control and', 13, M + ' ' + G + ' font-style="italic"' + C2) + t(124, 92, 'communication in the', 13, M + ' ' + G + ' font-style="italic"' + C2) + t(124, 108, 'animal and the machine', 13, M + ' ' + G + ' font-style="italic"' + C2) + t(124, 138, 'NORBERT WIENER', 13, M + ' ' + G + ' font-weight="700"' + C2) + t(124, 155, '1948', 13, M + ' ' + G + C2);
      if (mini) s += '<rect x="70" y="42" width="108" height="10" fill="#EAD9B8"/><rect x="82" y="72" width="84" height="5" fill="#C9A86A"/><rect x="76" y="86" width="96" height="5" fill="#C9A86A"/><rect x="86" y="132" width="76" height="6" fill="#EAD9B8"/>';
    }
    return '<svg viewBox="0 0 240 180" ' + (mini ? 'aria-hidden="true" focusable="false"' : 'role="img" data-c3d="no" aria-label="' + ARTE[k] + '"') + '><rect width="240" height="180" fill="#F3E9D2"/>' + s + '</svg>';
  }
  function redLab(alElegir) {
    alElegir = alElegir || function (k) { verPersona(k); };
    var svg = $('#red-svg'), chips = $('#red-chips'), info = $('#red-info'); if (!svg) return;
    var gL = el('g', { class: 'red-lineas' }, svg), gN = el('g', { class: 'red-nodos' }, svg), lin = [], nod = {};
    REL.forEach(function (r, i) {
      var A = RED_N[r.a], B = RED_N[r.b], col = RED_T[r.tipo][1], mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2;
      var g = el('g', { class: 'red-l red-l--' + r.tipo, tabindex: 0, role: 'button', 'aria-label': 'Relación ' + P[r.a].n + ' y ' + P[r.b].n + ': ' + RED_T[r.tipo][0] }, gL);
      el('line', { x1: A[0], y1: A[1], x2: B[0], y2: B[1], class: 'red-l__hit' }, g);
      el('line', { x1: A[0], y1: A[1], x2: B[0], y2: B[1], stroke: col, class: 'red-l__v' }, g);
      el('circle', { cx: mx, cy: my, r: 13, fill: '#fff', stroke: col, 'stroke-width': 2 }, g);
      el('text', { x: mx, y: my + 5, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 800, fill: col, text: String(i + 1) }, g);
      g.addEventListener('click', function () { ver(i, true); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ver(i, true); } });
      lin.push(g);
    });
    ORDEN.forEach(function (k) {
      var p = RED_N[k], g = el('g', { class: 'red-n', tabindex: 0, role: 'button', 'aria-label': P[k].n + ', ' + P[k].a + '. Ver sus relaciones' }, gN);
      el('circle', { cx: p[0], cy: p[1], r: 34, fill: RED_C[k], class: 'red-n__c' }, g);
      el('text', { x: p[0], y: p[1] + 7, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 800, fill: '#fff', text: iniciales(P[k].n) }, g);
      el('text', { x: p[0], y: p[1] + 56, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 700, fill: '#0f172a', class: 'red-n__t', text: P[k].n }, g);
      el('text', { x: p[0], y: p[1] + 75, 'text-anchor': 'middle', 'font-size': 14, fill: '#475569', class: 'red-n__t', text: P[k].a + ' · ' + P[k].pa }, g);
      g.addEventListener('click', function () { alElegir(k); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); alElegir(k); } });
      nod[k] = g;
    });
    chips.innerHTML = REL.map(function (r, i) { return '<button type="button" class="chipx red-chip red-chip--' + r.tipo + '" data-r="' + i + '" aria-pressed="false"><b>' + (i + 1) + '</b> ' + P[r.a].n.split(' ').pop() + ' ↔ ' + P[r.b].n.split(' ').pop() + '</button>'; }).join('');
    chips.addEventListener('click', function (e) { var b = e.target.closest('[data-r]'); if (b) ver(+b.dataset.r, false); });
    /* Botones de persona: alternativa táctil de 44 px a los nodos del SVG (checklist.json, verificación 55) */
    var pers = $('#red-pers');
    if (pers) {
      pers.innerHTML = ORDEN.map(function (k) { return '<button type="button" class="chipx red-chip red-pchip" style="--pc:' + RED_C[k] + '" data-p="' + k + '" aria-pressed="false"><i aria-hidden="true">' + iniciales(P[k].n) + '</i>' + P[k].n + '</button>'; }).join('');
      pers.addEventListener('click', function (e) { var b = e.target.closest('[data-p]'); if (b) alElegir(b.dataset.p); });
    }
    function marca(rs, ks, kp) {
      if (pers) $$('[data-p]', pers).forEach(function (b) { var on = b.dataset.p === kp; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      lin.forEach(function (g, i) { var on = rs.indexOf(i) >= 0; g.classList.toggle('on', on); g.classList.toggle('tenue', rs.length > 0 && !on); });
      Object.keys(nod).forEach(function (k) { nod[k].classList.toggle('on', ks.indexOf(k) >= 0); nod[k].classList.toggle('tenue', ks.length > 0 && ks.indexOf(k) < 0); });
      $$('[data-r]', chips).forEach(function (b) { var on = rs.length === 1 && rs[0] === +b.dataset.r; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    }
    function ver(i) {
      var r = REL[i], ti = RED_T[r.tipo]; marca([i], [r.a, r.b]);
      info.innerHTML = '<article class="red-det red-det--' + r.tipo + '"><p class="red-det__tipo">' + ti[0] + '</p><h4>' + (i + 1) + '. ' + r.t + '</h4><p>' + r.res + '</p>' +
        '<h5>¿Cuándo?</h5><ol class="red-cuando">' + r.cuando.map(function (c) { return '<li><b>' + c[0] + '</b> ' + c[1] + '</li>'; }).join('') + '</ol>' +
        '<div class="red-quien"><div style="--pc:' + RED_C[r.a] + '"><h5>' + P[r.a].n + '</h5><p>' + r.qa + '</p></div><div style="--pc:' + RED_C[r.b] + '"><h5>' + P[r.b].n + '</h5><p>' + r.qb + '</p></div></div>' +
        '<h5>Influencia posterior</h5><p>' + r.inf + '</p><p class="cita mb-0">Fuentes: ' + r.f.map(function (s) { return '<a href="' + s[0] + '" target="_blank" rel="noopener">' + s[1] + '</a>'; }).join(' · ') + '</p></article>';
    }
    function verPersona(k) {
      var rs = []; REL.forEach(function (r, i) { if (r.a === k || r.b === k) rs.push(i); });
      var ks = [k]; rs.forEach(function (i) { ks.push(REL[i].a, REL[i].b); }); marca(rs, ks, k);
      info.innerHTML = '<article class="red-det"><p class="red-det__tipo">' + P[k].v + ' · ' + P[k].pa + '</p><h4>' + P[k].n + '</h4><p>' + RED_K[k] + '</p><div class="red-con" style="--pc:' + RED_C[k] + '"><p class="red-con__t">Concepto clave · descripción formal</p><h5><i class="bi ' + RED_I[k] + '" aria-hidden="true"></i> ' + RED_D[k][0] + '</h5><p>' + RED_D[k][1] + '</p></div><h5>Relaciones documentadas (' + rs.length + ')</h5><ul class="red-lista">' +
        rs.map(function (i) { var r = REL[i], o = r.a === k ? r.b : r.a; return '<li><button type="button" class="btn-lab btn-lab--sec" data-ir="' + i + '">' + (i + 1) + '. Con ' + P[o].n + ': ' + RED_T[r.tipo][0].toLowerCase() + '</button></li>'; }).join('') + '</ul></article>';
    }
    info.addEventListener('click', function (e) { var b = e.target.closest('[data-ir]'); if (b) { ver(+b.dataset.ir); var c = chips.querySelector('[data-r="' + b.dataset.ir + '"]'); if (c) c.focus(); } });
    return { verPersona: verPersona };
  }
  function ficha(k) { var p = P[k]; return '<article class="tarjeta tarjeta--def persona"><h4>' + p.n + ' <small class="text-muted">(' + p.v + ', ' + p.pa + ')</small></h4><p><b>' + p.a + '.</b> ' + p.o + '</p><p class="mb-1"><b>Relación con la cibernética:</b> ' + p.r + '</p><p class="cita mb-0"><a href="' + p.f + '" target="_blank" rel="noopener">Fuente biográfica</a></p></article>'; }
  C.pagina('CIB1-U1-T02', function () {
    /* Verificación 102: una sola ficha por persona con tres vistas (Ficha · Relaciones · Su obra e historia).
       elegir(k) sincroniza la línea de tiempo, la ficha, la red y el visual de su obra. */
    var lt = $('#ltiempo'), pe = $('#persona'), CLAVE = 'nequiz:cib1-u1-t02:persona', actual = null, paso = 0, obraPend = true;
    var red = redLab(function (k) { elegir(k); });
    /* G61: línea de tiempo como fotos de archivo colgadas; un corte marca el salto entre 1843 y 1936 */
    lt.innerHTML = ORDEN.map(function (k, i) {
      var c = '';
      if (i && P[k].a - P[ORDEN[i - 1]].a > 50) c = '<span class="lt-corte" aria-hidden="true"><b>' + (P[k].a - P[ORDEN[i - 1]].a) + ' años</b></span>';
      return c + '<button type="button" data-k="' + k + '" aria-pressed="false" style="--pc:' + RED_C[k] + '"><span class="lt-foto">' + arte(k, true) + '</span><span class="lt-a">' + P[k].a + '</span><span class="lt-n">' + P[k].n + '</span></button>';
    }).join('');
    lt.classList.add('ltiempo--arch');
    function pasosDe(k) {
      var p = P[k], d = RED_D[k];
      return [
        ['Contexto', 'Vivió entre ' + p.v.replace('–', ' y ') + ' (' + p.pa + ').'],
        ['Obra principal (' + p.a + ')', p.o],
        ['Concepto clave: ' + d[0], '<span class="pp-formal">Descripción formal.</span> ' + d[1]],
        ['Relación con la cibernética', p.r],
        ['Fuente', '<a href="' + p.f + '" target="_blank" rel="noopener">Consulta la biografía completa</a>.']
      ];
    }
    function pintaFicha() {
      var k = actual, p = P[k], L = pasosDe(k), n = ORDEN.indexOf(k) + 1;
      pe.innerHTML = '<article class="pp-ficha pp-arch" style="--pc:' + RED_C[k] + '"><header class="pp-ficha__h"><div><p class="pp-exp">Expediente ' + (n < 10 ? '0' : '') + n + ' de 0' + ORDEN.length + '<span class="pp-exp__a"> · Archivo de la cibernética</span></p><h4>' + p.n + '</h4><p>' + p.v + ' · ' + p.pa + '</p></div><span class="pp-sello" aria-hidden="true">' + p.a + '</span></header>' +
        '<div class="pp-arch__c"><figure class="pp-lamina">' + arte(k) + '<figcaption>' + ARTE[k] + '</figcaption></figure>' +
        '<dl class="pp-datos"><div><dt>Vida</dt><dd>' + p.v + '</dd></div><div><dt>País</dt><dd>' + p.pa + '</dd></div><div><dt>Año clave</dt><dd>' + p.a + '</dd></div><div><dt>Aporte</dt><dd>' + RED_K[k] + '</dd></div><div><dt>Concepto clave</dt><dd><i class="bi ' + RED_I[k] + '" aria-hidden="true"></i> ' + RED_D[k][0] + '</dd></div></dl></div>' +
        '<ol class="pp-pasos">' + L.slice(0, paso).map(function (s, i) { return '<li class="pp-paso"><b class="pp-paso__n">' + (i + 1) + '</b><div><h5>' + s[0] + '</h5><p>' + s[1] + '</p></div></li>'; }).join('') + '</ol>' +
        '<div class="pp-ctl">' + (paso < L.length ? '<button type="button" class="btn-lab" data-pp="sig"><i class="bi bi-hammer" aria-hidden="true"></i> ' + (paso ? 'Siguiente paso (' + (paso + 1) + ' de ' + L.length + ')' : 'Construir ficha') + '</button><button type="button" class="btn-lab btn-lab--sec" data-pp="todo"><i class="bi bi-list-check" aria-hidden="true"></i> Mostrar todo</button>' : '<button type="button" class="btn-lab btn-lab--sec" data-pp="rei"><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i> Construir de nuevo</button>') +
        '<button type="button" class="btn-lab btn-lab--sec" data-pp-ir="red"><i class="bi bi-diagram-3" aria-hidden="true"></i> Ver sus relaciones</button><button type="button" class="btn-lab btn-lab--sec" data-pp-ir="obra"><i class="bi bi-easel2" aria-hidden="true"></i> Ver su obra</button></div></article>';
    }
    function obraActiva() { var t = $('#pp-obra'); return t && t.classList.contains('active'); }
    function elegir(k) {
      if (!P[k]) k = ORDEN[0];
      var nueva = k !== actual; actual = k;
      $$('button', lt).forEach(function (x) { var on = x.dataset.k === k; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); if (on && lt.scrollWidth > lt.clientWidth) lt.scrollLeft = x.offsetLeft - (lt.clientWidth - x.offsetWidth) / 2; });
      if (nueva) paso = 0;
      pintaFicha();
      red.verPersona(k);
      obraPend = true; if (obraActiva() && window.FV_ABRE) { window.FV_ABRE(k, 0); obraPend = false; }
      try { localStorage.setItem(CLAVE, k); } catch (e) { /* sin almacenamiento: no se recuerda la elección */ }
    }
    lt.addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (b) elegir(b.dataset.k); });
    pe.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pp]'), L = actual ? pasosDe(actual).length : 0;
      if (b) { var a = b.dataset.pp; paso = a === 'sig' ? Math.min(L, paso + 1) : a === 'todo' ? L : 0; pintaFicha(); var s = pe.querySelector('[data-pp="sig"]'); if (s && a === 'sig') s.focus(); return; }
      var ir = e.target.closest('[data-pp-ir]'); if (ir && window.bootstrap) window.bootstrap.Tab.getOrCreateInstance($('#pp-t-' + ir.dataset.ppIr)).show();
    });
    /* el visual de la obra se arma al mostrar su pestaña (sus animaciones miden el espacio visible) */
    var tObra = $('#pp-t-obra');
    if (tObra) tObra.addEventListener('shown.bs.tab', function () { if (obraPend && window.FV_ABRE) { window.FV_ABRE(actual, 0); obraPend = false; } });
    var guardada = null; try { guardada = localStorage.getItem(CLAVE); } catch (e) { guardada = null; }
    elegir(guardada && P[guardada] ? guardada : ORDEN[0]);
    var cc = $('#conex-chips'), cm = $('#conex-msg'), sel = [];
    cc.innerHTML = ORDEN.map(function (k) { return '<button type="button" class="chipx" data-k="' + k + '">' + P[k].n + '</button>'; }).join('');
    cc.addEventListener('click', function (e) {
      var b = e.target.closest('[data-k]'); if (!b) return; var k = b.dataset.k;
      sel = sel.indexOf(k) >= 0 ? sel.filter(function (x) { return x !== k; }) : sel.concat([k]).slice(-2);
      $$('.chipx', cc).forEach(function (x) { x.classList.toggle('on', sel.indexOf(x.dataset.k) >= 0); });
      if (sel.length < 2) { cm.className = 'lab-msg'; cm.textContent = 'Elige otra persona.'; return; }
      var key = sel.slice().sort().join('|'), t = CONEX[key];
      if (t) X.okMsg(cm, '🔗 ' + t); else X.aviso(cm, 'No se documenta una colaboración directa entre ' + P[sel[0]].n + ' y ' + P[sel[1]].n + ', aunque ambas obras forman parte de la historia de la cibernética y la computación.');
    });
    var quien = function () { var k = R.pick(ORDEN), p = P[k]; return X.opcion('¿Quién realizó esta obra? <br><i>' + p.o.replace(p.n, '…') + '</i>', p.n, ORDEN.filter(function (x) { return x !== k; }).map(function (x) { return P[x].n; }), [['Respuesta', p.n + ' (' + p.v + '). ' + p.r]], { tag: 'obra' }); };
    var cuando = function () { var s = R.shuffle(ORDEN).slice(0, 2), a = P[s[0]], b = P[s[1]], pri = a.a < b.a ? a : b; return X.opcion('¿Qué ocurrió primero?', pri.n + ' (' + pri.a + ')', [(pri === a ? b : a).n + ' (' + (pri === a ? b : a).a + ')'], [['Cronología', a.n + ': ' + a.a + ' · ' + b.n + ': ' + b.a + '.']], { tag: 'cronología' }); };
    var g3 = C.preg([
      { p: '¿Qué persona mexicana es coautora de las ideas fundadoras de la cibernética?', ok: 'Arturo Rosenblueth', no: ['Jean Jennings Bartik', 'Kathleen Booth', 'Claude Shannon'], r: 'Rosenblueth, fisiólogo nacido en Chihuahua, publicó con Wiener y Bigelow en 1943.' },
      { p: '¿A quién se atribuye el primer lenguaje ensamblador?', ok: 'Kathleen Booth', no: ['Ada Lovelace', 'Jean Jennings Bartik', 'Alan Turing'], r: 'Lo describió en «Coding for A.R.C.» (1947).' },
      { p: '¿Qué mostró Claude Shannon en su tesis de 1937?', ok: 'Que el álgebra de Boole sirve para diseñar circuitos de relevadores', no: ['Cómo descifrar la máquina Enigma', 'Cómo programar la ENIAC', 'Cómo calcular los números de Bernoulli'], r: 'Su tesis «A Symbolic Analysis of Relay and Switching Circuits» unió lógica y electrónica.' },
      { p: '¿Qué computadora programó Jean Jennings Bartik con otras cinco mujeres?', ok: 'ENIAC', no: ['ARC', 'Máquina Analítica', 'Colossus'], r: 'Fueron las seis programadoras originales de la ENIAC (1945–1946).' },
      { p: 'La Nota G de Ada Lovelace describe un procedimiento para calcular…', ok: 'los números de Bernoulli', no: ['los números primos', 'las raíces cuadradas', 'el número π'], r: 'Se publicó en 1843 como parte de sus notas a la traducción del artículo de Menabrea.' }
    ], 'obras');
    banco([quien, cuando, g3]);
  });

  /* ---- 1.3 · Diagrama del sistema con íconos según lo que se escribe ---- */
  var SIS_IC = [
    [/sol|luz|solar/, 'sol'], [/agua|lluvia|riego/, 'agua'], [/co2|co₂|di[oó]xido|carbono/, 'co2'], [/ox[ií]geno|o2|o₂|aire/, 'o2'],
    [/energ|el[eé]ctric|corriente|bater/, 'rayo'], [/dato|teclado|mouse|rat[oó]n|informaci/, 'teclado'], [/pantalla|imagen|monitor|video/, 'monitor'],
    [/calor|temperatura|fr[ií]o/, 'calor'], [/glucosa|az[uú]car|alimento|comida|nutrient/, 'glucosa'], [/egresad|graduad|titulad/, 'birrete'],
    [/conocimiento|idea|aprendizaje/, 'foco'], [/libro|recurso|material|papel/, 'libro'], [/estudiante|alumn|docente|maestr|profesor|persona|usuari|famili|comunidad|gente|trabajador|cliente/, 'personas'],
    [/dinero|pago|peso|venta|costo/, 'dinero'], [/suelo|tierra/, 'suelo'], [/basura|residuo|desecho/, 'basura'], [/sonido|m[uú]sica|ruido|voz/, 'sonido']
  ];
  var sisNorm = function (t) { return String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  function sisIcono(t) { var s = sisNorm(t); for (var k = 0; k < SIS_IC.length; k++) if (SIS_IC[k][0].test(s) || SIS_IC[k][0].test(String(t).toLowerCase())) return SIS_IC[k][1]; return null; }
  function sisDibIcono(E, g, tipo, x, y, letra) {
    var p = function (d, f, s, w) { return E('path', { d: d, fill: f || 'none', stroke: s || 'none', 'stroke-width': w || 2 }, g); };
    switch (tipo) {
      case 'sol': E('circle', { cx: x, cy: y, r: 9, fill: '#FDD835' }, g); for (var a = 0; a < 8; a++) { var an = a * Math.PI / 4; p('M' + (x + 12 * Math.cos(an)) + ' ' + (y + 12 * Math.sin(an)) + ' L' + (x + 17 * Math.cos(an)) + ' ' + (y + 17 * Math.sin(an)), null, '#F9A825', 2.5); } break;
      case 'agua': p('M' + x + ' ' + (y - 14) + ' Q' + (x + 13) + ' ' + (y + 2) + ' ' + x + ' ' + (y + 12) + ' Q' + (x - 13) + ' ' + (y + 2) + ' ' + x + ' ' + (y - 14) + ' Z', '#29B6F6', '#0277BD', 1.5); break;
      case 'co2': case 'o2': [[-8, 2, 9], [4, -4, 10], [10, 5, 8]].forEach(function (c) { E('circle', { cx: x + c[0], cy: y + c[1], r: c[2], fill: tipo === 'co2' ? '#CFD8DC' : '#E1F5FE', stroke: tipo === 'co2' ? '#607D8B' : '#4FC3F7' }, g); }); E('text', { x: x + 1, y: y + 6, 'text-anchor': 'middle', 'font-size': 9, 'font-weight': 800, fill: '#263238', text: tipo === 'co2' ? 'CO₂' : 'O₂' }, g); break;
      case 'rayo': p('M' + (x + 3) + ' ' + (y - 15) + ' L' + (x - 8) + ' ' + (y + 2) + ' H' + x + ' L' + (x - 4) + ' ' + (y + 15) + ' L' + (x + 9) + ' ' + (y - 3) + ' H' + (x + 1) + ' Z', '#FDD835', '#F57F17', 1.5); break;
      case 'teclado': E('rect', { x: x - 16, y: y - 9, width: 32, height: 18, rx: 3, fill: '#ECEFF1', stroke: '#455A64' }, g); for (var r = 0; r < 2; r++) for (var c = 0; c < 4; c++) E('rect', { x: x - 13 + c * 7, y: y - 6 + r * 7, width: 5, height: 4, fill: '#90A4AE' }, g); break;
      case 'monitor': E('rect', { x: x - 16, y: y - 13, width: 32, height: 21, rx: 2, fill: '#1E293B' }, g); E('rect', { x: x - 13, y: y - 10, width: 26, height: 15, fill: '#64B5F6' }, g); p('M' + (x - 7) + ' ' + (y + 14) + ' H' + (x + 7) + ' M' + x + ' ' + (y + 8) + ' V' + (y + 14), null, '#455A64', 2.5); break;
      case 'calor': for (var w = -1; w <= 1; w++) p('M' + (x + w * 8) + ' ' + (y + 12) + ' q-4 -6 0 -12 t0 -12', null, '#E64A19', 2.5); break;
      case 'glucosa': E('polygon', { points: [0, 1, 2, 3, 4, 5].map(function (q) { var a = Math.PI / 3 * q; return (x + 12 * Math.cos(a)).toFixed(1) + ',' + (y + 12 * Math.sin(a)).toFixed(1); }).join(' '), fill: '#FFF59D', stroke: '#F57F17', 'stroke-width': 2 }, g); break;
      case 'birrete': p('M' + (x - 16) + ' ' + (y - 3) + ' L' + x + ' ' + (y - 11) + ' L' + (x + 16) + ' ' + (y - 3) + ' L' + x + ' ' + (y + 5) + ' Z', '#263238'); p('M' + (x - 9) + ' ' + (y + 1) + ' V' + (y + 9) + ' Q' + x + ' ' + (y + 14) + ' ' + (x + 9) + ' ' + (y + 9) + ' V' + (y + 1), '#37474F'); p('M' + (x + 14) + ' ' + (y - 2) + ' V' + (y + 9), null, '#F9A825', 2); break;
      case 'foco': E('circle', { cx: x, cy: y - 4, r: 10, fill: '#FFF59D', stroke: '#F9A825', 'stroke-width': 2 }, g); E('rect', { x: x - 5, y: y + 6, width: 10, height: 7, rx: 2, fill: '#90A4AE' }, g); break;
      case 'libro': E('rect', { x: x - 15, y: y - 11, width: 14, height: 22, fill: '#5C6BC0' }, g); E('rect', { x: x + 1, y: y - 11, width: 14, height: 22, fill: '#7986CB' }, g); break;
      case 'personas': [[-7, '#7B3FA0'], [7, '#1565C0']].forEach(function (q) { E('circle', { cx: x + q[0], cy: y - 7, r: 5, fill: q[1] }, g); p('M' + (x + q[0] - 8) + ' ' + (y + 12) + ' Q' + (x + q[0]) + ' ' + (y - 6) + ' ' + (x + q[0] + 8) + ' ' + (y + 12) + ' Z', q[1]); }); break;
      case 'dinero': E('rect', { x: x - 16, y: y - 9, width: 32, height: 18, rx: 3, fill: '#A5D6A7', stroke: '#2E7D32' }, g); E('circle', { cx: x, cy: y, r: 5, fill: 'none', stroke: '#2E7D32', 'stroke-width': 2 }, g); break;
      case 'suelo': E('rect', { x: x - 16, y: y - 4, width: 32, height: 14, fill: '#8D6E63' }, g); p('M' + (x - 16) + ' ' + (y - 4) + ' H' + (x + 16), null, '#66BB6A', 4); break;
      case 'basura': E('rect', { x: x - 10, y: y - 8, width: 20, height: 20, rx: 2, fill: '#78909C' }, g); E('rect', { x: x - 13, y: y - 12, width: 26, height: 4, fill: '#546E7A' }, g); break;
      case 'sonido': p('M' + (x - 12) + ' ' + (y - 5) + ' H' + (x - 6) + ' L' + x + ' ' + (y - 11) + ' V' + (y + 11) + ' L' + (x - 6) + ' ' + (y + 5) + ' H' + (x - 12) + ' Z', '#546E7A'); p('M' + (x + 5) + ' ' + (y - 6) + ' Q' + (x + 10) + ' ' + y + ' ' + (x + 5) + ' ' + (y + 6), null, '#546E7A', 2); break;
      default: E('rect', { x: x - 14, y: y - 14, width: 28, height: 28, rx: 8, fill: '#E2E8F0', stroke: '#64748B' }, g); E('text', { x: x, y: y + 5, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 800, fill: '#334155', text: (letra || '?').charAt(0).toUpperCase() }, g);
    }
  }
  function sisProcIcono(E, g, t, x, y, gira) {
    var s = sisNorm(t);
    if (/fotosintesis|hoja|planta|crec/.test(s)) { E('path', { d: 'M' + (x - 26) + ' ' + (y + 20) + ' Q' + (x - 30) + ' ' + (y - 28) + ' ' + (x + 24) + ' ' + (y - 24) + ' Q' + (x + 26) + ' ' + (y + 26) + ' ' + (x - 26) + ' ' + (y + 20) + ' Z', fill: '#66BB6A', stroke: '#2E7D32', 'stroke-width': 2 }, g); E('path', { d: 'M' + (x - 24) + ' ' + (y + 18) + ' L' + (x + 18) + ' ' + (y - 18), stroke: '#1B5E20', 'stroke-width': 2 }, g); return; }
    if (/cpu|procesa|comput|calcul|program/.test(s)) { E('rect', { x: x - 22, y: y - 22, width: 44, height: 44, rx: 4, fill: '#37474F' }, g); E('rect', { x: x - 12, y: y - 12, width: 24, height: 24, fill: '#90A4AE' }, g); for (var k = -1; k <= 1; k++) ['M' + (x - 30) + ' ' + (y + k * 12) + ' h8', 'M' + (x + 22) + ' ' + (y + k * 12) + ' h8', 'M' + (x + k * 12) + ' ' + (y - 30) + ' v8', 'M' + (x + k * 12) + ' ' + (y + 22) + ' v8'].forEach(function (d) { E('path', { d: d, stroke: '#B0BEC5', 'stroke-width': 3 }, g); }); return; }
    if (/ensenanza|aprendiz|clase|educa/.test(s)) { E('rect', { x: x - 30, y: y - 22, width: 60, height: 38, rx: 3, fill: '#2E7D32', stroke: '#6D4C41', 'stroke-width': 4 }, g); E('text', { x: x, y: y + 2, 'text-anchor': 'middle', 'font-size': 12, fill: '#fff', 'font-family': 'Comic Sans MS,cursive', text: 'a+b' }, g); return; }
    var en = E('g', { class: gira ? 'tm-gira' : '', transform: 'translate(' + x + ' ' + y + ')' }, g);
    for (var a = 0; a < 8; a++) E('rect', { x: -5, y: -28, width: 10, height: 12, rx: 2, fill: '#78909C', transform: 'rotate(' + a * 45 + ')' }, en);
    E('circle', { r: 19, fill: '#90A4AE' }, en); E('circle', { r: 7, fill: '#ECEFF1' }, en);
  }
  function sisSVG(svg, d, i, partes) {
    X.clear(svg);
    var E = function (t, a, p) { return el(t, a, p || svg); }, ent = partes(d.ent).slice(0, 4), sal = partes(d.sal).slice(0, 4);
    var paso = ['lim', 'ent', 'pro', 'sal', 'amb', 'ret', 'cla'][i] || 'todo', on = function (k) { return paso === 'todo' || paso === k || paso === 'cla'; }, cls = function (k) { return i >= 0 && !on(k) ? 'cs-off' : (i >= 0 && paso === k ? 'cs-on' : ''); };
    var defs = E('defs', {}), mk = el('marker', { id: 'sis2-ar', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto' }, defs); el('path', { d: 'M0 0 L10 5 L0 10 z', fill: '#475569' }, mk);
    var gA = E('g', { class: cls('amb'), style: '--cc:#00838F' }); E('rect', { x: 4, y: 4, width: 632, height: 292, rx: 18, fill: '#E0F2F1', stroke: '#00838F', 'stroke-width': paso === 'amb' ? 3 : 1.5, 'stroke-dasharray': '2 0' }, gA);
    var ia = sisIcono(d.amb || ''); if (ia) sisDibIcono(E, gA, ia, 30, 28);
    E('text', { x: ia ? 52 : 20, y: 32, 'font-size': 12.5, 'font-weight': 700, fill: '#00695C', text: 'Ambiente: ' + (d.amb || '—') }, gA);
    var gL = E('g', { class: cls('lim'), style: '--cc:#7B3FA0' }); E('rect', { x: 200, y: 48, width: 240, height: 188, rx: 22, fill: '#fff', stroke: '#7B3FA0', 'stroke-width': paso === 'lim' ? 4 : 2.5, 'stroke-dasharray': '10 6', class: paso === 'lim' ? 'cir-flujo' : '' }, gL);
    E('text', { x: 320, y: 70, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 800, fill: '#4A148C', text: 'Sistema: ' + d.nombre }, gL);
    var gP = E('g', { class: cls('pro'), style: '--cc:#7B3FA0' }); sisProcIcono(E, gP, d.pro, 320, 138, paso === 'pro' || paso === 'todo'); C.wrap(gP, 'Proceso: ' + d.pro, 320, 186, 30, 'sis-txt');
    function lado(L, izq, k, col) {
      var g = E('g', { class: cls(k), style: '--cc:' + col }), n = L.length || 1;
      L.forEach(function (t, j) {
        var y = 150 + (j - (n - 1) / 2) * 52, x = izq ? 40 : 600, tipo = sisIcono(t);
        E('rect', { x: izq ? 12 : 456, y: y - 22, width: 172, height: 44, rx: 12, fill: '#fff', stroke: col, 'stroke-width': 2 }, g);
        sisDibIcono(E, g, tipo, izq ? 36 : 480, y, t);
        C.wrap(g, t, izq ? 112 : 556, y + (t.length > 16 ? -3 : 4), 16, 'sis-txt');
        E('path', { d: izq ? 'M184 ' + y + ' C200 ' + y + ' 210 ' + 138 + ' 280 138' : 'M360 138 C430 138 440 ' + y + ' 456 ' + y, fill: 'none', stroke: col, 'stroke-width': 2.5, 'marker-end': 'url(#sis2-ar)', class: (paso === k || paso === 'todo') ? 'cir-flujo' : '' }, g);
      });
      E('text', { x: izq ? 98 : 542, y: 284, 'text-anchor': 'middle', 'font-size': 12.5, 'font-weight': 800, fill: col, text: izq ? 'Entradas' : 'Salidas' }, g);
    }
    lado(ent, true, 'ent', '#1565C0'); lado(sal, false, 'sal', '#EF6C00');
    if (d.ret) { var gR = E('g', { class: cls('ret'), style: '--cc:#C62828' }); E('path', { d: 'M440 214 C430 305 220 305 210 217', fill: 'none', stroke: '#C62828', 'stroke-width': 2.5, 'stroke-dasharray': '7 5', 'marker-end': 'url(#sis2-ar)', class: paso === 'ret' || paso === 'todo' ? 'cir-flujo' : '' }, gR); var tr = 'Retroalimentación: ' + d.ret; E('text', { x: 320, y: 274, 'text-anchor': 'middle', 'font-size': 12.5, 'font-weight': 700, fill: '#B71C1C', stroke: '#fff', 'stroke-width': 5, 'paint-order': 'stroke', text: tr.length > 72 ? tr.slice(0, 71) + '…' : tr }, gR); }
    if (paso === 'cla' || paso === 'todo') { E('rect', { x: 452, y: 14, width: 176, height: 26, rx: 13, fill: d.ori === 'natural' ? '#2E7D32' : '#455A64' }); E('text', { x: 540, y: 31, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#fff', text: (d.ori === 'natural' ? 'Natural' : 'Artificial') + ' · ' + (d.rel === 'cerrado' ? 'cerrado' : 'abierto') }); }
  }
  /* ================= 1.3 Sistemas ================= */
  C.pagina('CIB1-U1-T03', function () {
    var partes = function (s) { return String(s || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean); };
    X.ejemplo({
      raiz: '#ej-sis', id: 'CIB1-U1-T03-sis', propuesta: { nombre: 'Planta', ent: 'luz solar, agua, CO₂', pro: 'fotosíntesis', sal: 'oxígeno, glucosa', amb: 'suelo, aire y Sol', ret: 'los estomas se cierran si falta agua', ori: 'natural', rel: 'abierto' },
      validar: function (d) { if (!d.nombre.trim() || !d.pro.trim()) return 'Escribe al menos el nombre del sistema y su proceso.'; return null; },
      resumen: function (d) { return '<b>' + esc(d.nombre) + '</b>: sistema ' + d.ori + ' y ' + d.rel + '.'; },
      pasos: function (d) {
        var e = partes(d.ent), s = partes(d.sal);
        return [['Límite', 'Se decide qué queda dentro del sistema «' + esc(d.nombre) + '» y qué queda fuera.'], ['Entradas', e.length ? esc(e.join(', ')) : 'Sin entradas declaradas.'], ['Proceso', 'Transforma las entradas: ' + esc(d.pro) + '.'], ['Salidas', s.length ? esc(s.join(', ')) : 'Sin salidas declaradas.'],
          ['Ambiente', esc(d.amb || '—') + '.'], ['Retroalimentación', d.ret ? esc(d.ret) + '.' : 'No se declaró retroalimentación.'],
          ['Clasificación', 'Por su origen es <b>' + d.ori + '</b>; por su relación con el ambiente es <b>' + d.rel + '</b>' + (d.rel === 'cerrado' && e.length > 1 ? '. Revisa: declaraste varias entradas, lo que indica un sistema abierto.' : '.')]];
      },
      dibujar: function (d, i, raiz) { sisSVG($('svg', raiz), d, i, partes); }
    });
    var LS = [['Un bosque', 'natural', 'abierto'], ['Una célula', 'natural', 'abierto'], ['Un refrigerador', 'artificial', 'abierto'], ['Una computadora', 'artificial', 'abierto'], ['Un termo bien sellado (aproximación)', 'artificial', 'cerrado'], ['Un lago', 'natural', 'abierto'], ['Una escuela', 'artificial', 'abierto'], ['El universo (no tiene ambiente exterior)', 'natural', 'cerrado']];
    var box = $('#clasif');
    box.innerHTML = X.htable(['Sistema', 'Origen', 'Relación con el ambiente'], LS.map(function (s, i) { return [s[0], '<div class="mx-opciones" data-i="' + i + '" data-c="o"><button type="button" class="chipx mx-op" data-v="natural">Natural</button><button type="button" class="chipx mx-op" data-v="artificial">Artificial</button></div>', '<div class="mx-opciones" data-i="' + i + '" data-c="r"><button type="button" class="chipx mx-op" data-v="abierto">Abierto</button><button type="button" class="chipx mx-op" data-v="cerrado">Cerrado</button></div>']; })) + '<p class="lab-msg" id="clasif-msg"></p>';
    box.addEventListener('click', function (e) {
      var b = e.target.closest('.mx-op'); if (!b) return; var g = b.parentNode, s = LS[+g.dataset.i], ok = b.dataset.v === (g.dataset.c === 'o' ? s[1] : s[2]);
      $$('.mx-op', g).forEach(function (x) { x.classList.remove('ok', 'mal'); }); b.classList.add(ok ? 'ok' : 'mal');
      var bien = $$('.mx-op.ok', box).length; $('#clasif-msg').innerHTML = 'Aciertos: <b>' + bien + '</b> de ' + (LS.length * 2) + '.';
    });
    var SIS = [{ n: 'una planta', e: 'luz solar y agua', p: 'fotosíntesis', s: 'oxígeno', a: 'el suelo y el aire' }, { n: 'una computadora', e: 'datos del teclado', p: 'procesamiento en el CPU', s: 'imagen en la pantalla', a: 'el usuario y la red eléctrica' }, { n: 'un automóvil', e: 'gasolina', p: 'combustión en el motor', s: 'movimiento y gases', a: 'la calle y el aire' }, { n: 'el sistema digestivo', e: 'alimentos', p: 'digestión', s: 'nutrientes y desechos', a: 'el resto del cuerpo' }, { n: 'una fábrica de pan', e: 'harina y energía', p: 'amasado y horneado', s: 'pan', a: 'el mercado y los proveedores' }];
    var gEl = function () { var s = R.pick(SIS), k = R.pick([['entrada', s.e], ['proceso', s.p], ['salida', s.s], ['ambiente', s.a]]); return X.opcion('En el sistema «' + s.n + '», ¿qué elemento es <b>' + esc(k[1]) + '</b>?', k[0], ['entrada', 'proceso', 'salida', 'ambiente'], [['Elementos', 'Entrada: ' + esc(s.e) + ' · Proceso: ' + esc(s.p) + ' · Salida: ' + esc(s.s) + ' · Ambiente: ' + esc(s.a) + '.']], { tag: 'elementos' }); };
    var gCl = function () { var s = R.pick(LS), q = R.pick([['origen', s[1], ['natural', 'artificial']], ['relación con el ambiente', s[2], ['abierto', 'cerrado']]]); return X.opcion('Clasifica por su ' + q[0] + ': <b>' + s[0] + '</b>', q[1], q[2], [['Clasificación', s[0] + ': ' + s[1] + ' y ' + s[2] + '.']], { tag: 'clasificación' }); };
    var gCo = C.preg([
      { p: '¿Qué es el ambiente de un sistema?', ok: 'Todo lo que está fuera de su límite pero lo afecta o es afectado por él', no: ['Las partes internas del sistema', 'Solo la naturaleza que lo rodea', 'La salida del sistema'], r: 'El ambiente está fuera del límite y se relaciona con el sistema mediante entradas y salidas.' },
      { p: 'Para Bertalanffy, un sistema es…', ok: 'un complejo de elementos en interacción', no: ['una máquina con motor', 'un conjunto de elementos aislados', 'un programa de computadora'], r: 'Lo esencial son las relaciones entre los elementos.' },
      { p: 'Un sistema que intercambia materia, energía o información con su ambiente es…', ok: 'abierto', no: ['cerrado', 'natural', 'artificial'], r: 'Los seres vivos y las organizaciones son sistemas abiertos.' },
      { p: '¿Qué elemento permite que un sistema se regule a sí mismo?', ok: 'La retroalimentación', no: ['El límite', 'El ambiente', 'La entrada'], r: 'La retroalimentación lleva información de la salida al proceso.' }
    ], 'conceptos');
    banco([gEl, gCl, gCo]);
  });

  /* ================= 1.4 Control ================= */
  function simTermo(d) {
    var r = +d.r, Te = +d.text, a = 0.1, b = 3, A = [[0, +d.t0]], Cc = [[0, +d.t0]], ta = +d.t0, tc = +d.t0, u = 1, filas = [], UA = [], UC = [], EX = [];
    for (var t = 0; t < 60; t++) {
      var ext = d.vent === 'si' && t >= 30 ? Te - 4 : Te, aa = d.vent === "si" && t >= 30 ? 0.14 : a;
      var ua = t < +d.ton ? 1 : 0; ta = ta + aa * (ext - ta) + b * ua;
      if (tc < r - 0.5) u = 1; else if (tc > r + 0.5) u = 0;
      if (t < 12) filas.push([t, X.fmt(tc, 2), X.fmt(r - tc, 2), u ? 'encender' : 'apagar']);
      UA.push(ua); UC.push(u); EX.push(ext);
      tc = tc + aa * (ext - tc) + b * u;
      A.push([t + 1, ta]); Cc.push([t + 1, tc]);
    }
    return { A: A, C: Cc, filas: filas, r: r, UA: UA, UC: UC, EX: EX };
  }
  /* ---- 1.4 · Habitación con calefactor sincronizada con la simulación (checklist.json, verificación 69) ---- */
  var CAL = { s: null, m: 0, t: null };
  function calVis(s, lo, hi) {
    var caja = $('#cal-vis'); if (!caja) return;
    if (CAL.s !== s) { CAL.s = s; CAL.lo = lo; CAL.hi = hi; CAL.m = 0; calPara(); }
    calPinta();
  }
  function calPara() { if (CAL.t) { clearInterval(CAL.t); CAL.t = null; } var b = $('#cal-vis [data-cal="play"]'); if (b) { b.innerHTML = '<i class="bi bi-play-fill" aria-hidden="true"></i>'; b.setAttribute('aria-label', 'Reproducir minuto a minuto'); } }
  function calMezcla(T, r) { var k = Math.max(0, Math.min(1, (T - (r - 10)) / 12)), c1 = [191, 219, 254], c2 = [254, 215, 170]; return 'rgb(' + c1.map(function (v, i) { return Math.round(v + (c2[i] - v) * k); }).join(',') + ')'; }
  function calCuarto(x, tit, T, on, s, m, cerrado) {
    var r = s.r, vent = s.d.vent === 'si' && m >= 30, h = '';
    h += '<text x="' + (x + 150) + '" y="18" text-anchor="middle" font-size="15" font-weight="800" fill="' + (cerrado ? '#2E7D32' : '#EF6C00') + '">' + tit + '</text>';
    h += '<rect x="' + (x + 10) + '" y="28" width="280" height="200" rx="6" fill="' + calMezcla(T, r) + '" stroke="#334155" stroke-width="5"/>';
    /* ventana */
    h += '<rect x="' + (x + 30) + '" y="50" width="70" height="60" fill="#e0f2fe" stroke="#334155" stroke-width="3"/>';
    if (vent) h += '<path d="M' + (x + 30) + ' 50 L' + (x + 58) + ' 62 L' + (x + 58) + ' 122 L' + (x + 30) + ' 110 Z" fill="#bae6fd" stroke="#334155" stroke-width="2"/><g class="cal-viento" stroke="#0284c7" stroke-width="3" fill="none" stroke-linecap="round"><path d="M' + (x + 66) + ' 72 q14 -6 28 0 t26 0"/><path d="M' + (x + 66) + ' 90 q14 -6 28 0 t26 0"/></g><text x="' + (x + 65) + '" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">ventana abierta</text>';
    else h += '<line x1="' + (x + 65) + '" y1="50" x2="' + (x + 65) + '" y2="110" stroke="#334155" stroke-width="2"/>';
    /* calefactor */
    var hx = x + 120, col = on ? '#ef4444' : '#94a3b8';
    h += '<rect x="' + hx + '" y="156" width="90" height="44" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>';
    for (var i = 0; i < 5; i++) h += '<rect x="' + (hx + 8 + i * 16) + '" y="163" width="10" height="30" rx="3" fill="' + col + '"' + (on ? ' class="cal-on"' : '') + '/>';
    if (on) h += '<g class="cal-calor" stroke="#f97316" stroke-width="3" fill="none" stroke-linecap="round"><path d="M' + (hx + 20) + ' 148 q-6 -10 0 -20 t0 -20"/><path d="M' + (hx + 45) + ' 148 q-6 -10 0 -20 t0 -20"/><path d="M' + (hx + 70) + ' 148 q-6 -10 0 -20 t0 -20"/></g>';
    h += '<text x="' + (hx + 45) + '" y="215" text-anchor="middle" font-size="11" font-weight="700" fill="' + (on ? '#b91c1c' : '#475569') + '">' + (on ? 'ENCENDIDO' : 'apagado') + '</text>';
    /* termómetro */
    var tx = x + 250, fr = Math.max(0, Math.min(1, (T - CAL.lo) / (CAL.hi - CAL.lo))), yR = 190 - 130 * Math.max(0, Math.min(1, (r - CAL.lo) / (CAL.hi - CAL.lo)));
    h += '<rect x="' + (tx - 7) + '" y="55" width="14" height="140" rx="7" fill="#fff" stroke="#334155" stroke-width="2"/><rect x="' + (tx - 4) + '" y="' + (190 - 130 * fr) + '" width="8" height="' + (130 * fr + 5) + '" fill="#dc2626"/><circle cx="' + tx + '" cy="200" r="11" fill="#dc2626" stroke="#334155" stroke-width="2"/>';
    h += '<line x1="' + (tx - 14) + '" y1="' + yR + '" x2="' + (tx + 14) + '" y2="' + yR + '" stroke="#7B3FA0" stroke-width="3"/><text x="' + (tx - 16) + '" y="' + (yR + 4) + '" text-anchor="end" font-size="10" font-weight="700" fill="#7B3FA0">r</text>';
    h += '<text x="' + (x + 180) + '" y="70" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a">' + X.fmt(T, 1) + ' °C</text>';
    /* control */
    if (cerrado) h += '<rect x="' + (x + 128) + '" y="84" width="104" height="44" rx="8" fill="#E8F6EF" stroke="#2E7D32" stroke-width="2"/><text x="' + (x + 180) + '" y="101" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">termostato</text><text x="' + (x + 180) + '" y="118" text-anchor="middle" font-size="11" fill="#14532d">e = ' + X.fmt(r - T, 1) + ' °C</text>';
    else h += '<rect x="' + (x + 128) + '" y="84" width="104" height="44" rx="8" fill="#FFF3E0" stroke="#EF6C00" stroke-width="2"/><text x="' + (x + 180) + '" y="101" text-anchor="middle" font-size="11" font-weight="700" fill="#7c2d12">temporizador</text><text x="' + (x + 180) + '" y="118" text-anchor="middle" font-size="11" fill="#7c2d12">' + (m < +s.d.ton ? 'quedan ' + (+s.d.ton - m) + ' min' : 'terminó') + '</text>';
    return h;
  }
  function calPinta() {
    var s = CAL.s, caja = $('#cal-vis'); if (!s || !caja) return;
    var m = CAL.m, k = Math.min(m, 59), Ta = s.A[m][1], Tc = s.C[m][1], ua = s.UA[k], uc = s.UC[k], ext = s.EX[k];
    $('svg', caja).innerHTML = calCuarto(10, 'Lazo abierto', Ta, ua, s, m, false) + calCuarto(330, 'Lazo cerrado', Tc, uc, s, m, true) +
      '<text x="320" y="252" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">Minuto ' + m + ' de 60 · exterior ' + X.fmt(ext, 1) + ' °C · referencia r = ' + s.r + ' °C</text>';
    $('#cal-m').value = m; $('#cal-mv').textContent = m;
    var t = '<b>Minuto ' + m + '.</b> ';
    t += 'Lazo abierto: ' + (ua ? 'el temporizador mantiene el calefactor encendido (' + (+s.d.ton - m) + ' min restantes), sin medir la temperatura.' : 'el calefactor está apagado porque terminó su tiempo; nadie mide, así que la habitación se enfría hacia ' + X.fmt(ext, 1) + ' °C.') + ' ';
    t += 'Lazo cerrado: el termostato mide ' + X.fmt(Tc, 1) + ' °C; ' + (Tc < s.r - 0.5 ? 'está por debajo de r − 0.5 = ' + X.fmt(s.r - 0.5, 1) + ' °C, así que <b>enciende</b>.' : Tc > s.r + 0.5 ? 'está por encima de r + 0.5 = ' + X.fmt(s.r + 0.5, 1) + ' °C, así que <b>apaga</b>.' : 'está dentro de la banda r ± 0.5 °C, así que <b>conserva</b> el estado anterior (' + (uc ? 'encendido' : 'apagado') + ').');
    if (s.d.vent === 'si' && m === 30) t += ' <b>Se abre la ventana:</b> entra aire más frío y la habitación pierde calor más rápido.';
    $('.cal-txt', caja).innerHTML = t;
    /* cursor en la gráfica (mismas escalas que CIB.grafica: L = 52, ancho útil 574, T = 14, B = 40, alto 320) */
    var g = $('svg', $('#ej-termo')), cx = 52 + m / 60 * 574, old = $('.cal-cur', g); if (old) old.remove();
    var sy = function (y) { return 320 - 40 - (y - CAL.lo) / (CAL.hi - CAL.lo) * (320 - 14 - 40); }, cur = el('g', { class: 'cal-cur' }, g);
    el('line', { x1: cx, x2: cx, y1: 14, y2: 280, stroke: '#0f172a', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, cur);
    el('circle', { cx: cx, cy: sy(Ta), r: 5, fill: '#EF6C00', stroke: '#fff', 'stroke-width': 2 }, cur); el('circle', { cx: cx, cy: sy(Tc), r: 5, fill: '#2E7D32', stroke: '#fff', 'stroke-width': 2 }, cur);
  }
  function calIni() {
    var caja = $('#cal-vis'); if (!caja) return;
    var RMc = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    caja.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cal]'); if (!b || !CAL.s) return; var a = b.dataset.cal;
      if (a === 'ini') { calPara(); CAL.m = 0; } else if (a === 'fin') { calPara(); CAL.m = 60; }
      else if (a === 'ant') { calPara(); CAL.m = Math.max(0, CAL.m - 1); } else if (a === 'sig') { calPara(); CAL.m = Math.min(60, CAL.m + 1); }
      else if (CAL.t) { calPara(); return; }
      else { if (CAL.m >= 60) CAL.m = 0; b.innerHTML = '<i class="bi bi-pause-fill" aria-hidden="true"></i>'; b.setAttribute('aria-label', 'Pausar'); CAL.t = setInterval(function () { CAL.m++; calPinta(); if (CAL.m >= 60) calPara(); }, RMc ? 600 : 350); }
      calPinta();
    });
    $('#cal-m').addEventListener('input', function () { calPara(); CAL.m = +this.value; calPinta(); });
  }
  /* ---- 1.4 · Máquinas y luz eléctrica: lazo abierto y cerrado ---- */
  function maqLab() {
    if (!$('#lab-maq')) return;
    var T = Util.reduceMotion ? 250 : 750;
    $$('[data-maq]').forEach(function (b) { b.addEventListener('click', function () { $$('[data-maq]').forEach(function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); $('#maq-' + x.dataset.maq).hidden = !on; }); }); });
    var fila = function (tabla, k) { $$('tr[data-fila]', tabla).forEach(function (r) { r.classList.toggle('on', r.dataset.fila === k); }); };
    /* ===== Máquina expendedora ===== */
    var sv = $('#vend-svg'), modo = 'abierto', ocupado = false, E = function (t, a, p) { return el(t, a, p || sv); };
    X.clear(sv);
    E('rect', { x: 110, y: 12, width: 420, height: 376, rx: 16, fill: '#5D4037', stroke: '#3E2723', 'stroke-width': 3 });
    E('rect', { x: 130, y: 32, width: 285, height: 250, rx: 8, fill: '#E3F2FD', stroke: '#90A4AE', 'stroke-width': 2 });
    var filas = ['A', 'B', 'C'], cols = [1, 2], prodCol = { A: ['#8D6E63', '#D84315'], B: ['#6D4C41', '#4E342E'], C: ['#AD1457', '#F9A825'] }, prod = null, motor = null, espiral = null;
    filas.forEach(function (fr, i) {
      var y = 100 + i * 75;
      E('rect', { x: 132, y: y, width: 281, height: 6, fill: '#B0BEC5' });
      cols.forEach(function (c, j) {
        var x0 = 145 + j * 138, g = E('g', {});
        var es = E('g', { class: 'vend-espiral' }, g);
        for (var k = 0; k < 5; k++) E('ellipse', { cx: x0 + 12 + k * 24, cy: y - 22, rx: 9, ry: 20, fill: 'none', stroke: '#78909C', 'stroke-width': 2.2 }, es);
        var p = E('g', { class: 'vend-prod' }, g);
        E('rect', { x: x0 + 34, y: y - 36, width: 58, height: 32, rx: 4, fill: prodCol[fr][j], stroke: '#3E2723' }, p);
        E('text', { x: x0 + 63, y: y - 15, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 800, fill: '#fff', text: 'choco' }, p);
        E('text', { x: x0 + 63, y: y + 20, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#37474F', text: fr + c }, g);
        if (fr === 'B' && c === 2) { prod = p; espiral = es; motor = E('g', { class: 'vend-motor', transform: 'translate(' + (x0 + 128) + ' ' + (y - 22) + ')' }); E('circle', { r: 9, fill: '#546E7A' }, motor); for (var d = 0; d < 6; d++) E('rect', { x: -2, y: -13, width: 4, height: 6, fill: '#546E7A', transform: 'rotate(' + d * 60 + ')' }, motor); E('circle', { r: 3, fill: '#CFD8DC' }, motor); }
      });
    });
    /* bandeja de entrega y sensor infrarrojo */
    E('rect', { x: 130, y: 300, width: 285, height: 72, rx: 8, fill: '#263238' });
    E('text', { x: 272, y: 366, 'text-anchor': 'middle', 'font-size': 12, fill: '#B0BEC5', text: 'bandeja de entrega' });
    var emisor = E('rect', { x: 132, y: 284, width: 14, height: 12, rx: 2, fill: '#C62828' }), recep = E('rect', { x: 399, y: 284, width: 14, height: 12, rx: 2, fill: '#C62828' });
    var haz = E('path', { d: 'M146 290 H399', stroke: '#EF5350', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' });
    var hazT = E('text', { x: 272, y: 318, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, fill: '#C62828', text: '' });
    /* panel: pantalla, teclado, ranura y devolución */
    E('rect', { x: 428, y: 32, width: 88, height: 46, rx: 6, fill: '#0F172A' });
    var pant = E('text', { x: 472, y: 60, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, fill: '#A5D6A7', 'font-family': 'Consolas,monospace', text: 'Elige' });
    for (var r = 0; r < 4; r++) for (var c2 = 0; c2 < 3; c2++) E('rect', { x: 436 + c2 * 26, y: 92 + r * 22, width: 20, height: 16, rx: 3, fill: '#CFD8DC' });
    E('rect', { x: 452, y: 196, width: 40, height: 8, rx: 4, fill: '#212121' }); E('text', { x: 472, y: 220, 'text-anchor': 'middle', 'font-size': 10, fill: '#D7CCC8', text: 'monedas' });
    E('rect', { x: 440, y: 318, width: 64, height: 34, rx: 6, fill: '#212121' }); E('text', { x: 472, y: 368, 'text-anchor': 'middle', 'font-size': 10, fill: '#D7CCC8', text: 'devolución' });
    var moneda = E('circle', { cx: 472, cy: 200, r: 9, fill: '#FFD54F', stroke: '#F57F17', 'stroke-width': 2, class: 'vend-moneda', opacity: 0 });
    var msgV = $('#vend-msg');
    function ponModo(m) { modo = m; $$('[data-modo]').forEach(function (b) { var on = b.dataset.modo === m; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); var cs = m === 'cerrado'; [emisor, recep].forEach(function (x) { x.setAttribute('fill', cs ? '#C62828' : '#90A4AE'); }); haz.style.display = cs ? '' : 'none'; hazT.textContent = cs ? 'sensor infrarrojo de caída' : 'sin sensor'; hazT.setAttribute('fill', cs ? '#FF8A80' : '#90A4AE'); fila($('#maq-vend'), m); reinicia(); }
    function reinicia() { prod.style.transform = ''; prod.style.opacity = 1; moneda.setAttribute('opacity', 0); moneda.style.transform = ''; pant.textContent = 'Elige'; sv.classList.remove('vend-gira'); haz.setAttribute('stroke', '#EF5350'); }
    $$('[data-modo]').forEach(function (b) { b.addEventListener('click', function () { if (!ocupado) ponModo(b.dataset.modo); }); });
    var espera = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
    $('#vend-comprar').addEventListener('click', function () {
      if (ocupado) return; ocupado = true; reinicia(); var pert = +$('#vend-pert').value, cerr = modo === 'cerrado', intento = 0, cae = false, log = [];
      var btn = $('#vend-comprar'); btn.disabled = true;
      moneda.setAttribute('opacity', 1); moneda.style.transform = 'translateY(-30px)';
      espera(10).then(function () { moneda.style.transform = 'translateY(0)'; pant.textContent = '15 ✓ B2'; return espera(T); })
        .then(function vuelta() {
          intento++; moneda.setAttribute('opacity', 0); pant.textContent = 'Girando ' + intento; sv.classList.add('vend-gira');
          cae = pert === 0 || (pert === 1 && intento >= 2);
          prod.style.transform = 'translate(0px, 0px) rotate(' + (cae ? 0 : 0) + 'deg)';
          return espera(T).then(function () {
            sv.classList.remove('vend-gira');
            if (cae) { prod.style.transform = 'translate(-10px, 170px) rotate(-8deg)'; return espera(T * 0.6).then(function () { if (cerr) { haz.setAttribute('stroke', '#FFEB3B'); pant.textContent = 'Entregado ✓'; log.push('El haz infrarrojo se interrumpió: <b>caída detectada</b>.'); } else pant.textContent = 'Gracias'; }); }
            prod.style.transform = 'translate(6px, 6px) rotate(16deg)';
            if (!cerr) { pant.textContent = 'Gracias'; return; }
            log.push('Vuelta ' + intento + ': el sensor <b>no</b> detectó caída (error = se esperaba un producto y no cayó).');
            if (intento < 3) { pant.textContent = 'Reintento…'; return espera(T).then(vuelta); }
            pant.textContent = 'Devolviendo'; moneda.setAttribute('opacity', 1); moneda.style.transform = 'translateY(128px)'; log.push('Tras 3 vueltas sin caída, <b>corrige</b> devolviendo los 15 pesos.');
          });
        })
        .then(function () {
          var t;
          if (!cerr) t = cae ? '<b>Lazo abierto:</b> el chocolate cayó, pero la máquina no lo comprobó; solo dio la vuelta programada.' : '<b>Lazo abierto:</b> el chocolate se atoró y la máquina dice «Gracias». No mide la salida, así que no se entera del error ni lo corrige: perdiste 15 pesos.';
          else t = '<b>Lazo cerrado:</b> ' + log.join(' ') + (cae && intento > 1 ? ' La vuelta extra corrigió la perturbación.' : '');
          msgV.innerHTML = t; ocupado = false; btn.disabled = false;
        });
    });
    ponModo('abierto'); msgV.innerHTML = 'Elige el tipo de máquina y una perturbación; luego paga y pide el chocolate B2.';
    /* ===== Red eléctrica de la casa ===== */
    var cs = $('#casa-svg'), F = function (t, a, p) { return el(t, a, p || cs); }, V = 127, IN = 15;
    var AP = [['refri', 'Refrigerador', 200, 1], ['micro', 'Microondas', 1200, 0], ['licua', 'Licuadora', 400, 0], ['plancha', 'Plancha', 1000, 0], ['horno', 'Horno eléctrico', 1500, 0]];
    var on = {}, disparado = false, apag = false, luz = 70, tSob = null;
    AP.forEach(function (a) { on[a[0]] = !!a[3]; });
    $('#casa-ap').innerHTML = AP.map(function (a) { return '<button type="button" class="sw' + (on[a[0]] ? ' on' : '') + '" data-ap="' + a[0] + '" aria-pressed="' + (on[a[0]] ? 'true' : 'false') + '">' + a[1] + ' ' + a[2] + ' W</button>'; }).join('');
    X.clear(cs);
    var cielo = F('rect', { x: 0, y: 0, width: 640, height: 400, fill: '#BBDEFB' });
    var astro = F('circle', { cx: 85, cy: 40, r: 18, fill: '#FDD835' });
    F('rect', { x: 0, y: 380, width: 640, height: 20, fill: '#8D6E63' });
    F('path', { d: 'M100 130 L330 30 L560 130 Z', fill: '#B71C1C', stroke: '#7F0000', 'stroke-width': 2 });
    F('rect', { x: 110, y: 130, width: 440, height: 250, fill: '#FFF8E1', stroke: '#6D4C41', 'stroke-width': 3 });
    F('path', { d: 'M290 130 V380 M110 250 H290', stroke: '#BCAAA4', 'stroke-width': 3 });
    F('text', { x: 200, y: 150, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#6D4C41', text: 'Sala' });
    F('text', { x: 420, y: 150, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#6D4C41', text: 'Cocina (circuito de 15 A)' });
    /* acometida, medidor y centro de carga */
    F('path', { d: 'M20 60 L60 200', stroke: '#212121', 'stroke-width': 2 }); F('rect', { x: 44, y: 196, width: 40, height: 50, rx: 18, fill: '#ECEFF1', stroke: '#455A64', 'stroke-width': 2 }); F('text', { x: 64, y: 226, 'text-anchor': 'middle', 'font-size': 10, fill: '#263238', text: 'kWh' }); var medT = F('text', { x: 64, y: 262, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, text: 'medidor' });
    F('path', { d: 'M84 221 H122', stroke: '#424242', 'stroke-width': 3 });
    F('rect', { x: 122, y: 262, width: 86, height: 108, rx: 6, fill: '#CFD8DC', stroke: '#455A64', 'stroke-width': 2 });
    F('text', { x: 165, y: 278, 'text-anchor': 'middle', 'font-size': 10, 'font-weight': 700, fill: '#263238', text: 'centro de carga' });
    F('rect', { x: 132, y: 286, width: 30, height: 44, rx: 4, fill: '#fff', stroke: '#455A64' }); F('text', { x: 147, y: 344, 'text-anchor': 'middle', 'font-size': 9, fill: '#263238', text: 'sala' });
    F('rect', { x: 142, y: 290, width: 10, height: 16, fill: '#2E7D32' });
    F('rect', { x: 168, y: 286, width: 30, height: 44, rx: 4, fill: '#fff', stroke: '#455A64' }); F('text', { x: 183, y: 344, 'text-anchor': 'middle', 'font-size': 9, fill: '#263238', text: 'cocina 15 A' });
    var palanca = F('rect', { x: 178, y: 290, width: 10, height: 16, fill: '#2E7D32' });
    F('path', { d: 'M122 221 V262', stroke: '#424242', 'stroke-width': 3 });
    var barra = F('rect', { x: 132, y: 352, width: 0, height: 9, fill: '#2E7D32' }); F('rect', { x: 132, y: 352, width: 66, height: 9, fill: 'none', stroke: '#455A64' });
    var lecI = F('text', { x: 165, y: 392, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 800, fill: '#0F172A', text: '' });
    /* cables */
    var wCoc = F('path', { d: 'M198 296 H300 V360 H540', stroke: '#90A4AE', 'stroke-width': 3, fill: 'none' });
    var wSala = F('path', { d: 'M162 296 V240 H200 V170', stroke: '#90A4AE', 'stroke-width': 3, fill: 'none' });
    var wPat = F('path', { d: 'M150 286 V136 H600 V146', stroke: '#90A4AE', 'stroke-width': 3, fill: 'none' });
    /* sala: foco y apagador */
    var halo = F('circle', { cx: 200, cy: 185, r: 36, fill: '#FFF59D', opacity: 0 }), foco = F('circle', { cx: 200, cy: 185, r: 11, fill: '#ECEFF1', stroke: '#616161', 'stroke-width': 1.5 });
    F('rect', { x: 236, y: 196, width: 18, height: 28, rx: 3, fill: '#fff', stroke: '#616161' }); var tecla = F('rect', { x: 241, y: 200, width: 8, height: 10, fill: '#616161' });
    F('text', { x: 245, y: 238, 'text-anchor': 'middle', 'font-size': 10, fill: '#37474F', text: 'apagador' });
    /* patio: lámpara con fotocelda */
    F('rect', { x: 597, y: 146, width: 6, height: 234, fill: '#455A64' }); var haloP = F('path', { d: 'M600 156 L570 300 H630 Z', fill: '#FFF59D', opacity: 0 }); var lamp = F('rect', { x: 588, y: 140, width: 24, height: 14, rx: 4, fill: '#ECEFF1', stroke: '#455A64' });
    F('circle', { cx: 600, cy: 134, r: 5, fill: '#7E57C2' });
    var exts = [F('text', { x: 600, y: 120, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, text: 'fotocelda' }), F('text', { x: 600, y: 330, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, text: 'patio' })];
    /* cocina: aparatos */
    var cajas = {};
    AP.forEach(function (a, i) { var x = 305 + (i % 3) * 82, y = 170 + Math.floor(i / 3) * 84; F('path', { d: 'M' + (x + 36) + ' ' + (y + 62) + ' V360', stroke: '#B0BEC5', 'stroke-width': 2 }); cajas[a[0]] = F('rect', { x: x, y: y, width: 72, height: 62, rx: 8, fill: '#ECEFF1', stroke: '#607D8B', 'stroke-width': 2 }); F('text', { x: x + 36, y: y + 26, 'text-anchor': 'middle', 'font-size': 10.5, 'font-weight': 700, fill: '#263238', text: a[1].replace(' eléctrico', '') }); F('text', { x: x + 36, y: y + 44, 'text-anchor': 'middle', 'font-size': 10.5, fill: '#455A64', text: a[2] + ' W' }); });
    var msgC = $('#casa-msg');
    function corriente() { return AP.reduce(function (s, a) { return s + (on[a[0]] ? a[2] : 0); }, 0) / V; }
    function pinta() {
      var I = disparado ? 0 : corriente(), Ireal = corriente(), noche = luz < 30, enc = function (p, c) { p.setAttribute('stroke', c ? '#F9A825' : '#90A4AE'); p.classList.toggle('cir-flujo', !!c); };
      cielo.setAttribute('fill', 'hsl(210,' + (40 + luz * 0.4) + '%,' + (18 + luz * 0.62) + '%)'); astro.setAttribute('fill', luz < 30 ? '#ECEFF1' : '#FDD835'); astro.setAttribute('cy', 40 + (100 - luz) * 0.5);
      exts.concat([medT]).forEach(function (t) { t.setAttribute('fill', luz < 50 ? '#FFFFFF' : '#1E293B'); });
      AP.forEach(function (a) { cajas[a[0]].setAttribute('fill', on[a[0]] && !disparado ? '#FFF59D' : '#ECEFF1'); cajas[a[0]].setAttribute('stroke', on[a[0]] ? (disparado ? '#C62828' : '#F9A825') : '#607D8B'); });
      enc(wCoc, I > 0); enc(wSala, apag); enc(wPat, noche);
      halo.setAttribute('opacity', apag ? .8 : 0); foco.setAttribute('fill', apag ? '#FFEB3B' : '#ECEFF1'); tecla.setAttribute('y', apag ? 200 : 210);
      haloP.setAttribute('opacity', noche ? .75 : 0); lamp.setAttribute('fill', noche ? '#FFEB3B' : '#ECEFF1');
      palanca.setAttribute('y', disparado ? 310 : 290); palanca.setAttribute('fill', disparado ? '#C62828' : '#2E7D32');
      barra.setAttribute('width', Math.min(66, 66 * Ireal / IN / 1.5)); barra.setAttribute('fill', Ireal > IN ? '#C62828' : Ireal > 0.8 * IN ? '#F9A825' : '#2E7D32');
      lecI.textContent = disparado ? 'cocina: 0 A (disparado)' : 'I = ' + Ireal.toFixed(1) + ' A / 15 A';
      $$('[data-ap]').forEach(function (b) { var o = on[b.dataset.ap]; b.classList.toggle('on', o); b.setAttribute('aria-pressed', o ? 'true' : 'false'); });
      $('#casa-apag').classList.toggle('on', apag); $('#casa-apag').setAttribute('aria-pressed', apag ? 'true' : 'false');
    }
    function revisa() {
      clearTimeout(tSob); var I = corriente();
      if (disparado) return;
      if (I > IN) { msgC.innerHTML = '<b>Sobrecarga:</b> ' + I.toFixed(1) + ' A &gt; 15 A. El interruptor termomagnético <b>mide</b> la corriente y la <b>compara</b> con 15 A; su bimetal se calienta…'; fila($('#maq-casa'), 'term');
        tSob = setTimeout(function () { disparado = true; pinta(); msgC.innerHTML = '<b>¡Se botó el interruptor!</b> Midió ' + I.toFixed(1) + ' A, mayor que 15 A, y <b>corrigió</b> abriendo el circuito de la cocina: protege los cables de sobrecalentarse. Apaga aparatos y súbelo de nuevo.'; }, Util.reduceMotion ? 300 : 1500); }
    }
    $('#casa-ap').addEventListener('click', function (e) { var b = e.target.closest('[data-ap]'); if (!b) return; on[b.dataset.ap] = !on[b.dataset.ap]; var I = corriente(); msgC.innerHTML = 'Corriente del circuito de la cocina: ' + M('I=\\dfrac{P}{V}=\\dfrac{' + Math.round(I * V) + '\\text{ W}}{127\\text{ V}}\\approx ' + I.toFixed(1) + '\\text{ A}') + (disparado ? ' (el interruptor está abajo: no llega corriente).' : '.'); Util.tex(msgC); fila($('#maq-casa'), 'term'); pinta(); revisa(); });
    $('#casa-reset').addEventListener('click', function () { disparado = false; pinta(); msgC.innerHTML = 'Subiste el interruptor. ' + (corriente() > IN ? 'Pero la carga sigue siendo mayor que 15 A…' : 'La carga es de ' + corriente().toFixed(1) + ' A: dentro del límite.'); revisa(); });
    $('#casa-apag').addEventListener('click', function () { apag = !apag; pinta(); fila($('#maq-casa'), 'apag'); msgC.innerHTML = '<b>Lazo abierto:</b> el foco ' + (apag ? 'enciende' : 'se apaga') + ' porque tú lo ordenaste. El apagador no mide si ya hay luz' + (luz >= 30 && apag ? ': ahora mismo es de día y el foco gasta energía sin necesidad.' : '.'); });
    $('#casa-luz').addEventListener('input', function (e) { var ant = luz < 30; luz = +e.target.value; $('#casa-luz-v').textContent = luz; pinta(); fila($('#maq-casa'), 'foto'); msgC.innerHTML = '<b>Lazo cerrado:</b> la fotocelda mide ' + luz + ' % de luz y lo compara con el umbral de 30 %: la lámpara del patio está ' + (luz < 30 ? '<b>encendida</b>' : '<b>apagada</b>') + '.' + ((luz < 30) !== ant ? ' ¡Cambió sola, sin que nadie la tocara!' : ''); });
    pinta(); msgC.innerHTML = 'Enciende aparatos de la cocina, usa el apagador de la sala o mueve la luz del día.';
  }
  C.pagina('CIB1-U1-T04', function () {
    maqLab(); calIni();
    var svg = $('#lazo-svg'), msg = $('#lazo-msg');
    function lazo(tipo) {
      X.clear(svg); var defs = el('defs', {}, svg), mk = el('marker', { id: 'lz', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto' }, defs); el('path', { d: 'M0 0 L10 5 L0 10 z', fill: '#475569' }, mk);
      var B = [['Referencia r', 10], ['Controlador', 160], ['Actuador', 300], ['Proceso', 440]], y = 80;
      if (tipo === 'cerrado') el('circle', { cx: 140, cy: y + 20, r: 13, fill: '#fff', stroke: '#334155', 'stroke-width': 2 }, svg), el('text', { x: 140, y: y + 25, 'text-anchor': 'middle', class: 'sis-tit', text: 'Σ' }, svg);
      B.forEach(function (b, i) { var w = i === 0 ? 100 : 110, x = i === 0 ? b[1] : b[1] + (tipo === 'cerrado' && i === 1 ? 20 : 0); el('rect', { x: x, y: y, width: w, height: 40, rx: 8, fill: i === 0 ? '#F3E8FF' : '#fff', stroke: '#7B3FA0', 'stroke-width': 2 }, svg); el('text', { x: x + w / 2, y: y + 25, 'text-anchor': 'middle', class: 'sis-txt', text: b[0] }, svg); });
      var ln = function (d, rojo) { el('path', { d: d, fill: 'none', stroke: rojo ? '#C62828' : '#475569', 'stroke-width': 2.5, 'marker-end': 'url(#lz)', class: 'flujo' + (rojo ? ' flujo--retro' : '') }, svg); };
      if (tipo === 'cerrado') { ln('M110 ' + (y + 20) + ' H126'); ln('M153 ' + (y + 20) + ' H178'); } else ln('M110 ' + (y + 20) + ' H158');
      ln('M' + (tipo === 'cerrado' ? 290 : 270) + ' ' + (y + 20) + ' H298'); ln('M410 ' + (y + 20) + ' H438'); ln('M550 ' + (y + 20) + ' H630');
      el('text', { x: 590, y: y + 10, 'text-anchor': 'middle', class: 'sis-txt', text: 'Salida y' }, svg);
      if (tipo === 'cerrado') {
        el('rect', { x: 300, y: 165, width: 110, height: 40, rx: 8, fill: '#E8F6EF', stroke: '#2E7D32', 'stroke-width': 2 }, svg); el('text', { x: 355, y: 190, 'text-anchor': 'middle', class: 'sis-txt', text: 'Sensor' }, svg);
        ln('M590 ' + (y + 20) + ' V185 H412', true); ln('M300 185 H140 V' + (y + 35), true);
        el('text', { x: 150, y: y + 58, class: 'sis-retro', text: '−' }, svg); el('text', { x: 220, y: 158, class: 'sis-retro', text: 'medición (retroalimentación)' }, svg);
        msg.innerHTML = '<b>Lazo cerrado:</b> el sensor mide la salida y el comparador Σ calcula el error ' + M('e=r-y') + '; el controlador actúa según ese error.';
      } else msg.innerHTML = '<b>Lazo abierto:</b> el controlador actúa según un plan (por ejemplo, un tiempo fijo) y nunca mide la salida. Si algo cambia, no se entera.';
      Util.tex(msg);
    }
    $$('[data-lazo]').forEach(function (b) { b.addEventListener('click', function () { $$('[data-lazo]').forEach(function (x) { x.classList.toggle('on', x === b); }); lazo(b.dataset.lazo); }); });
    lazo('abierto');
    X.ejemplo({
      raiz: '#ej-termo', id: 'CIB1-U1-T04-termo', propuesta: { r: '22', t0: '15', text: '8', ton: '4', vent: 'si' },
      validar: function (d) { var n = ['r', 't0', 'text', 'ton'].every(function (k) { return d[k] !== '' && isFinite(+d[k]); }); if (!n) return 'Escribe números en todas las casillas.'; if (+d.ton < 0 || +d.ton > 60) return 'Los minutos encendido deben estar entre 0 y 60.'; if (+d.r < 5 || +d.r > 35) return 'Usa una temperatura deseada entre 5 y 35 °C.'; return null; },
      preparar: function (d) { var s = simTermo(d); s.d = d; return s; },
      resumen: function (s) { var fa = s.A[60][1], fc = s.C[60][1]; return 'A los 60 min: lazo abierto ' + X.fmt(fa, 1) + ' °C (error ' + X.fmt(s.r - fa, 1) + ' °C) · lazo cerrado ' + X.fmt(fc, 1) + ' °C (error ' + X.fmt(s.r - fc, 1) + ' °C).'; },
      pasos: function (s) {
        return [['Modelo', 'Cada minuto: ' + M('T_{n+1}=T_n+0.1\\,(T_{ext}-T_n)+3\\,u_n') + ', donde ' + M('u_n=1') + ' si el calefactor está encendido y ' + M('u_n=0') + ' si está apagado.'],
          ['Lazo abierto', 'El calefactor se enciende ' + s.d.ton + ' minutos y se apaga, <b>sin medir</b>. A los 30 min la temperatura es ' + X.fmt(s.A[30][1], 1) + ' °C.'],
          ['Lazo cerrado: regla', 'El termostato mide ' + M('y') + ' y calcula ' + M('e=r-y') + '. Enciende si ' + M('y<r-0.5') + ' y apaga si ' + M('y>r+0.5') + ' (banda para no encender y apagar a cada momento).'],
          ['Primeros minutos (lazo cerrado)', X.htable(['min', 'y (°C)', 'e = r − y', 'acción'], s.filas)],
          ['Perturbación', s.d.vent === 'si' ? 'A los 30 min se abre la ventana: entra aire más frío. El lazo cerrado lo detecta y enciende más seguido; el abierto no reacciona.' : 'Sin perturbación, el lazo abierto solo acierta si el tiempo de encendido se calculó muy bien.'],
          ['Conclusión', 'Error final — abierto: ' + X.fmt(s.r - s.A[60][1], 1) + ' °C; cerrado: ' + X.fmt(s.r - s.C[60][1], 1) + ' °C. La <b>retroalimentación negativa</b> mantiene la salida cerca de la referencia.']];
      },
      dibujar: function (s, i, raiz) {
        var ys = s.A.concat(s.C).map(function (p) { return p[1]; }).concat([s.r]), lo = Math.floor(Math.min.apply(null, ys) - 1), hi = Math.ceil(Math.max.apply(null, ys) + 1);
        C.grafica($('svg', raiz), [{ pts: s.A, color: '#EF6C00' }, { pts: s.C, color: '#2E7D32' }], { x0: 0, x1: 60, y0: lo, y1: hi, xl: 't (min)', yl: 'T (°C)', ref: { y: s.r, et: 'r = ' + s.r + ' °C' }, marcas: s.d.vent === 'si' ? [{ x: 30, et: 'ventana' }] : [] });
        calVis(s, lo, hi);
      }
    });
    var DEV = [['Tostador que funciona por tiempo', 'abierto'], ['Termostato de un calentador', 'cerrado'], ['Foco con interruptor', 'abierto'], ['Plancha con regulador de temperatura', 'cerrado'], ['Lavadora con programa de tiempo fijo', 'abierto'], ['Tinaco con flotador', 'cerrado'], ['Riego programado a las 7:00 aunque llueva', 'abierto'], ['Control de crucero de un auto', 'cerrado'], ['Regulación de la temperatura del cuerpo', 'cerrado'], ['Semáforo con tiempos fijos', 'abierto']];
    var gTipo = function () { var d = R.pick(DEV); return X.opcion('¿Qué tipo de control tiene: <b>' + d[0] + '</b>?', 'Lazo ' + d[1], ['Lazo abierto', 'Lazo cerrado'], [['Criterio', d[1] === 'cerrado' ? 'Mide la salida y la compara con un valor deseado: lazo cerrado.' : 'Actúa según un plan sin medir el resultado: lazo abierto.']], { tag: 'tipo de control' }); };
    var gErr = function () { var r = R.int(18, 26), y = r + R.pick([-4, -3, -2, -1, 1, 2, 3]), e = r - y; return { enun: 'Un termostato tiene referencia ' + M("r=" + r + "\\text{ °C}") + ' y mide ' + M("y=" + y + "\\text{ °C}") + '. Calcula el error ' + M('e=r-y') + '.', campos: [{ et: 'e (°C) =', v: e }], resp: [['Fórmula', MD('e=r-y')], ['Sustitución', MD('e=' + r + '-' + (y < 0 ? '(' + y + ')' : y) + '=' + e)], ['Acción', e > 0 ? 'El error es positivo: hace falta calor, el calefactor se enciende.' : 'El error es negativo: sobra calor, el calefactor se apaga.']], tag: 'error' }; };
    var gRet = C.preg([
      { p: 'El chillido que se produce cuando un micrófono capta el sonido de su propia bocina es un ejemplo de…', ok: 'retroalimentación positiva', no: ['retroalimentación negativa', 'control de lazo abierto', 'sistema cerrado'], r: 'La salida refuerza la entrada y el sonido se amplifica.' },
      { p: 'El cuerpo suda cuando su temperatura sube y así la baja. Es un ejemplo de…', ok: 'retroalimentación negativa', no: ['retroalimentación positiva', 'control de lazo abierto', 'perturbación'], r: 'La corrección se opone al cambio: estabiliza.' },
      { p: 'En un control de lazo cerrado, ¿qué elemento mide la salida?', ok: 'El sensor', no: ['El actuador', 'La referencia', 'El proceso'], r: 'El sensor envía la medición al comparador.' },
      { p: 'Una ventaja del lazo cerrado sobre el abierto es que…', ok: 'corrige perturbaciones que no se planearon', no: ['no necesita sensores', 'siempre es más barato', 'no usa energía'], r: 'Al medir la salida, detecta y corrige los cambios.' }
    ], 'retroalimentación');
    banco([gTipo, gErr, gRet]);
  });

  /* ================= 1.5 Sustentabilidad ================= */
  /* Diagrama de ciclos causales (Sterman, 2000, cap. 5): polaridad +/−, ciclos R y B, retraso || */
  var CLD = {
    N: { T: [380, 52, 'Temperatura'], AC: [615, 150, 'Uso de aire acondicionado'], P: [660, 285, 'Gasto en el recibo de luz'], E: [500, 385, 'Consumo de electricidad'], G: [250, 385, 'Emisiones de gases de efecto invernadero'], C: [115, 200, 'Conciencia del riesgo climático'], M: [340, 250, 'Medidas de mitigación (ahorro, energía limpia)'] },
    A: { 'T-AC': ['+', 540, 70], 'AC-E': ['+', 590, 300], 'E-G': ['+', 375, 432], 'G-T': ['+', 228, 170, 1], 'T-C': ['+', 160, 70], 'C-M': ['+', 220, 268], 'M-G': ['−', 330, 330], 'E-P': ['+', 640, 385], 'P-AC': ['−', 700, 210] },
    L: { R: { n: ['T', 'AC', 'E', 'G'], c: '#C62828', x: 470, y: 262, t: 'refuerzo' }, B1: { n: ['T', 'C', 'M', 'G'], c: '#2E7D32', x: 205, y: 300, t: 'balance' }, B2: { n: ['AC', 'E', 'P'], c: '#1565C0', x: 588, y: 262, t: 'balance' } },
    V: { T: ['la temperatura', 'sube', 'baja'], AC: ['el uso de aire acondicionado', 'aumenta', 'disminuye'], P: ['el gasto en el recibo de luz', 'aumenta', 'disminuye'], E: ['el consumo de electricidad', 'aumenta', 'disminuye'], G: ['las emisiones de gases de efecto invernadero', 'aumentan', 'disminuyen'], C: ['la conciencia del riesgo climático', 'aumenta', 'disminuye'], M: ['las medidas de mitigación', 'aumentan', 'disminuyen'] },
    POR: { 'T-AC': 'con más calor se enciende más el aire acondicionado', 'AC-E': 'los equipos consumen energía eléctrica', 'E-G': 'si la electricidad se genera con combustibles fósiles, se emite más CO₂', 'G-T': 'más gases de efecto invernadero retienen más calor; el efecto tarda años (retraso ||)', 'T-C': 'las olas de calor hacen visible el problema', 'C-M': 'la población y los gobiernos adoptan ahorro y energía limpia', 'M-G': 'las medidas reducen las emisiones: sentido opuesto', 'E-P': 'se paga por la energía consumida', 'P-AC': 'un recibo alto lleva a las familias a usar menos el aire acondicionado: sentido opuesto' }
  };
  function cldBez(a, c, b, t) { var u = 1 - t; return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]; }
  function cldDentro(p, n) { return Math.abs(p[0] - n[0]) < 92 && Math.abs(p[1] - n[1]) < 30; }
  function cldDibuja(svg, k, paso) {
    X.clear(svg);
    var lp = CLD.L[k], defs = el('defs', {}, svg), sid = svg.id || 'cld';
    [['g', '#94A3B8'], ['on', lp.c]].forEach(function (m) { var mk = el('marker', { id: sid + '-ar-' + m[0], viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto' }, defs); el('path', { d: 'M0 0 L10 5 L0 10 z', fill: m[1] }, mk); });
    var aristas = lp.n.map(function (n, i) { return n + '-' + lp.n[(i + 1) % lp.n.length]; });
    var dir = {}; dir[lp.n[0]] = 1;
    for (var j = 0; j < Math.min(paso, aristas.length); j++) { var ar = aristas[j].split('-'), sg = CLD.A[aristas[j]][0] === '+' ? 1 : -1, nd = dir[ar[0]] * sg; if (j === aristas.length - 1) dir.__fin = nd; else dir[ar[1]] = nd; }
    var gA = el('g', {}, svg), gN = el('g', {}, svg), gP = el('g', {}, svg);
    Object.keys(CLD.A).forEach(function (key) {
      var a = CLD.A[key], ns = key.split('-'), A = CLD.N[ns[0]], B = CLD.N[ns[1]], c = [a[1], a[2]], pts = [];
      for (var i = 0; i <= 80; i++) { var p = cldBez(A, c, B, i / 80); if (!cldDentro(p, A) && !cldDentro(p, B)) pts.push(p); }
      var d = 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L'), idx = aristas.indexOf(key), en = idx >= 0, hecho = en && idx < paso, act = en && idx === paso - 1;
      el('path', { d: d, fill: 'none', stroke: en ? lp.c : '#CBD5E1', 'stroke-width': act ? 4.5 : en ? 3 : 2, opacity: en ? (hecho || paso === 0 ? 1 : .55) : 1, 'marker-end': 'url(#' + sid + '-ar-' + (en ? 'on' : 'g') + ')' }, gA);
      var iq = Math.floor(pts.length * 0.78), q = pts[iq], q2 = pts[iq - 2] || q, dx = q[0] - q2[0], dy = q[1] - q2[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
      el('circle', { cx: q[0] + nx * 14, cy: q[1] + ny * 14, r: 11, fill: '#fff', stroke: a[0] === '+' ? '#1565C0' : '#C62828', 'stroke-width': 1.5 }, gA);
      el('text', { x: q[0] + nx * 14, y: q[1] + ny * 14 + 5.5, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 800, fill: a[0] === '+' ? '#1565C0' : '#C62828', text: a[0] }, gA);
      if (a[3]) { var im = Math.floor(pts.length / 2), m = pts[im], m2 = pts[im + 1], ex = m2[0] - m[0], ey = m2[1] - m[1], LL = Math.hypot(ex, ey) || 1; ex /= LL; ey /= LL; [-4, 4].forEach(function (o) { el('path', { d: 'M' + (m[0] + ex * o - ey * 9) + ' ' + (m[1] + ey * o + ex * 9) + ' L' + (m[0] + ex * o + ey * 9) + ' ' + (m[1] + ey * o - ex * 9), stroke: '#0F172A', 'stroke-width': 2.5 }, gA); }); }
      if (en && !Util.reduceMotion) { var bola = el('circle', { r: 5, fill: lp.c }, gP); el('animateMotion', { dur: '1.6s', repeatCount: 'indefinite', begin: (idx * 0.4) + 's', path: d }, bola); }
    });
    Object.keys(CLD.N).forEach(function (k2) {
      var n = CLD.N[k2], en = lp.n.indexOf(k2) >= 0, dv = dir[k2];
      el('rect', { x: n[0] - 86, y: n[1] - 25, width: 172, height: 50, rx: 12, fill: en ? '#fff' : '#F8FAFC', stroke: en ? lp.c : '#CBD5E1', 'stroke-width': en ? 2.5 : 1.5 }, gN);
      C.wrap(gN, n[2], n[0], n[1] - (n[2].length > 24 ? 4 : -5), 24, 'sis-txt');
      if (dv && paso > 0) { el('rect', { x: n[0] + 62, y: n[1] - 38, width: 30, height: 26, rx: 13, fill: dv > 0 ? '#FDEAEA' : '#E3F0FB', stroke: dv > 0 ? '#C62828' : '#1565C0' }, gN); el('text', { x: n[0] + 77, y: n[1] - 19, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 800, fill: dv > 0 ? '#C62828' : '#1565C0', text: dv > 0 ? '↑' : '↓' }, gN); }
      if (k2 === lp.n[0] && dir.__fin) { var f = dir.__fin; el('rect', { x: n[0] - 12, y: n[1] - 40, width: 70, height: 28, rx: 14, fill: f > 0 ? '#C62828' : '#1565C0' }, gN); el('text', { x: n[0] + 23, y: n[1] - 21, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 800, fill: '#fff', text: 'vuelta ' + (f > 0 ? '↑' : '↓') }, gN); }
    });
    var x = lp.x, y = lp.y, r = 22;
    el('path', { d: 'M' + (x + r) + ' ' + y + ' A' + r + ' ' + r + ' 0 1 1 ' + (x + r * Math.cos(-0.9)).toFixed(1) + ' ' + (y + r * Math.sin(-0.9)).toFixed(1), fill: 'none', stroke: lp.c, 'stroke-width': 2.5, 'marker-end': 'url(#' + sid + '-ar-on)' }, svg);
    el('text', { x: x, y: y + 6, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 800, fill: lp.c, text: k }, svg);
    return { dir: dir, aristas: aristas };
  }
  var PRACT = {
    transporte: { e: 'personas que necesitan moverse', p: 'traslado en transporte colectivo o bicicleta', s: 'menos emisiones por persona', c: 'el ciclo de refuerzo de emisiones y calentamiento', d: { Ambiental: 'reduce emisiones y contaminación del aire', Social: 'mejora la salud y el acceso a la ciudad', Económica: 'ahorra en combustible y mantenimiento' } },
    agua: { e: 'lluvia', p: 'captación, filtrado y almacenamiento', s: 'agua para usos domésticos', c: 'la sobreexplotación de acuíferos', d: { Ambiental: 'disminuye la extracción de agua subterránea', Social: 'mejora el acceso al agua', Económica: 'reduce el pago por agua' } },
    residuos: { e: 'residuos del hogar', p: 'separación y compostaje', s: 'composta y materiales reciclables', c: 'la acumulación de basura en rellenos sanitarios', d: { Ambiental: 'menos residuos y emisiones de metano', Social: 'calles más limpias', Económica: 'materiales que vuelven a usarse' } },
    local: { e: 'demanda de alimentos', p: 'compra a productores cercanos', s: 'menos transporte de mercancías', c: 'las emisiones por transporte de larga distancia', d: { Ambiental: 'menos transporte y empaques', Social: 'fortalece a la comunidad local', Económica: 'el dinero se queda en la región' } },
    sombra: { e: 'radiación solar', p: 'sombra y evapotranspiración de las plantas', s: 'calles más frescas', c: 'el ciclo calor → aire acondicionado → emisiones', d: { Ambiental: 'reduce el efecto de isla de calor', Social: 'espacios públicos más sanos', Económica: 'menos gasto en enfriamiento' } }
  };
  /* ---- 1.5 · Escena animada de cada elemento de la práctica (checklist.json, verificación 70) ---- */
  var PR_RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function prWrap(t, n) { var w = String(t).split(' '), l = [], c = ''; w.forEach(function (p) { if ((c + ' ' + p).trim().length > n) { l.push(c.trim()); c = p; } else c += ' ' + p; }); if (c.trim()) l.push(c.trim()); return l; }
  function prTxt(x, y, t, n, op) { op = op || {}; return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (op.fs || 11.5) + '" fill="' + (op.c || '#1e293b') + '"' + (op.b ? ' font-weight="700"' : '') + '>' + prWrap(t, n).map(function (l, i) { return '<tspan x="' + x + '" dy="' + (i ? 13 : 0) + '">' + l + '</tspan>'; }).join('') + '</text>'; }
  function prMov(path, col, dur, n) { if (PR_RM) return ''; var h = ''; for (var i = 0; i < (n || 1); i++) h += '<circle r="4" fill="' + col + '"><animateMotion dur="' + dur + 's" begin="' + (i * dur / (n || 1)).toFixed(2) + 's" repeatCount="indefinite" path="' + path + '"/></circle>'; return h; }
  function prAnim(attr, vals, dur) { return PR_RM ? '' : '<animate attributeName="' + attr + '" values="' + vals + '" dur="' + dur + 's" repeatCount="indefinite"/>'; }
  var PR_ESC = {
    transporte: [
      function (x, y) { var h = ''; for (var i = 0; i < 6; i++) { var px = x + 30 + (i % 3) * 45, py = y + 18 + Math.floor(i / 3) * 42; h += '<circle cx="' + px + '" cy="' + py + '" r="8" fill="#fcd34d"/><rect x="' + (px - 9) + '" y="' + (py + 9) + '" width="18" height="20" rx="6" fill="#60a5fa"/>'; } return h; },
      function (x, y) { return '<rect x="' + x + '" y="' + (y + 70) + '" width="170" height="14" fill="#94a3b8"/><g>' + prAnim('transform', '0 0;0 0', 1) + '<g transform="translate(' + (x + 10) + ',' + (y + 22) + ')"><g>' + (PR_RM ? '' : '<animateTransform attributeName="transform" type="translate" values="0 0;60 0;0 0" dur="4s" repeatCount="indefinite"/>') + '<rect width="96" height="44" rx="8" fill="#16a34a"/><rect x="8" y="8" width="18" height="14" fill="#dcfce7"/><rect x="32" y="8" width="18" height="14" fill="#dcfce7"/><rect x="56" y="8" width="18" height="14" fill="#dcfce7"/><circle cx="20" cy="46" r="7" fill="#1e293b"/><circle cx="76" cy="46" r="7" fill="#1e293b"/><text x="48" y="38" text-anchor="middle" font-size="10" fill="#fff" font-weight="700">BUS</text></g></g></g>' +
        '<g transform="translate(' + (x + 120) + ',' + (y + 40) + ')"><circle cx="0" cy="22" r="10" fill="none" stroke="#0f172a" stroke-width="3"/><circle cx="32" cy="22" r="10" fill="none" stroke="#0f172a" stroke-width="3"/><path d="M0 22 L12 4 L28 4 L32 22 M12 4 L16 22" fill="none" stroke="#dc2626" stroke-width="3"/></g>'; },
      function (x, y) { var h = '<text x="' + (x + 45) + '" y="' + (y + 12) + '" text-anchor="middle" font-size="10" fill="#475569">6 autos</text><text x="' + (x + 135) + '" y="' + (y + 12) + '" text-anchor="middle" font-size="10" fill="#475569">1 autobús</text>'; for (var i = 0; i < 6; i++) h += '<circle cx="' + (x + 20 + (i % 3) * 25) + '" cy="' + (y + 35 + Math.floor(i / 3) * 28) + '" r="12" fill="#9ca3af" opacity=".85">' + prAnim('r', '11;14;11', 2.4) + '</circle>'; h += '<circle cx="' + (x + 135) + '" cy="' + (y + 48) + '" r="15" fill="#9ca3af" opacity=".85">' + prAnim('r', '14;16;14', 2.4) + '</circle><text x="' + (x + 90) + '" y="' + (y + 100) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">CO₂ por persona ↓</text>'; return h; }
    ],
    agua: [
      function (x, y) { var h = '<ellipse cx="' + (x + 90) + '" cy="' + (y + 16) + '" rx="60" ry="16" fill="#94a3b8"/>'; for (var i = 0; i < 6; i++) { var dx = x + 45 + i * 18; h += '<path d="M' + dx + ' ' + (y + 38) + ' q-4 8 0 12 q4 -4 0 -12z" fill="#3b82f6">' + (PR_RM ? '' : '<animateTransform attributeName="transform" type="translate" values="0 0;0 50" dur="1.2s" begin="' + (i * 0.2) + 's" repeatCount="indefinite"/>') + '</path>'; } return h + '<path d="M' + (x + 20) + ' ' + (y + 100) + ' L' + (x + 90) + ' ' + (y + 75) + ' L' + (x + 160) + ' ' + (y + 100) + 'z" fill="#b45309"/>'; },
      function (x, y) { return '<path d="M' + (x + 10) + ' ' + (y + 20) + ' H' + (x + 60) + ' V' + (y + 40) + '" fill="none" stroke="#64748b" stroke-width="6"/><rect x="' + (x + 45) + '" y="' + (y + 40) + '" width="30" height="24" fill="#fde68a" stroke="#92400e"/><text x="' + (x + 60) + '" y="' + (y + 56) + '" text-anchor="middle" font-size="9">filtro</text><path d="M' + (x + 60) + ' ' + (y + 64) + ' V' + (y + 74) + ' H' + (x + 95) + '" fill="none" stroke="#64748b" stroke-width="6"/>' +
        '<rect x="' + (x + 95) + '" y="' + (y + 30) + '" width="70" height="75" rx="6" fill="#fff" stroke="#0f172a" stroke-width="2"/><rect x="' + (x + 98) + '" y="' + (y + 70) + '" width="64" height="32" fill="#3b82f6" opacity=".7">' + prAnim('y', (y + 95) + ';' + (y + 45) + ';' + (y + 95), 5) + prAnim('height', '7;57;7', 5) + '</rect><text x="' + (x + 130) + '" y="' + (y + 24) + '" text-anchor="middle" font-size="10">cisterna</text>' + prMov('M' + (x + 10) + ' ' + (y + 20) + ' H' + (x + 60) + ' V' + (y + 74) + ' H' + (x + 95), '#2563eb', 2.5, 3); },
      function (x, y) { return '<path d="M' + (x + 40) + ' ' + (y + 20) + ' h50 v14 h-30 v10" fill="none" stroke="#475569" stroke-width="8"/>' + '<path d="M' + (x + 60) + ' ' + (y + 52) + ' q-5 9 0 13 q5 -4 0 -13z" fill="#3b82f6">' + (PR_RM ? '' : '<animateTransform attributeName="transform" type="translate" values="0 0;0 30" dur="1s" repeatCount="indefinite"/>') + '</path><path d="M' + (x + 40) + ' ' + (y + 85) + ' h40 l-6 25 h-28z" fill="#93c5fd" stroke="#1e3a8a"/><path d="M' + (x + 105) + ' ' + (y + 70) + ' q15 -20 30 0 q-15 25 -30 0z" fill="#22c55e"/><text x="' + (x + 120) + '" y="' + (y + 100) + '" text-anchor="middle" font-size="10">riego, limpieza</text>'; }
    ],
    residuos: [
      function (x, y) { return '<path d="M' + (x + 60) + ' ' + (y + 30) + ' q30 -25 60 0 l10 70 h-80z" fill="#334155"/><path d="M' + (x + 80) + ' ' + (y + 14) + ' l10 -8 l10 8" fill="none" stroke="#334155" stroke-width="4"/><circle cx="' + (x + 40) + '" cy="' + (y + 95) + '" r="9" fill="#a16207"/><rect x="' + (x + 140) + '" y="' + (y + 82) + '" width="14" height="20" fill="#60a5fa"/><rect x="' + (x + 20) + '" y="' + (y + 70) + '" width="16" height="10" fill="#e5e7eb" stroke="#64748b"/>'; },
      function (x, y) { var B = [['#16a34a', 'orgánico'], ['#2563eb', 'reciclable'], ['#6b7280', 'otros']], h = ''; B.forEach(function (b, i) { var bx = x + 8 + i * 58; h += '<path d="M' + bx + ' ' + (y + 55) + ' h48 l-5 50 h-38z" fill="' + b[0] + '"/><text x="' + (bx + 24) + '" y="' + (y + 120) + '" text-anchor="middle" font-size="9.5">' + b[1] + '</text>'; if (!PR_RM) h += '<rect x="' + (bx + 18) + '" width="12" height="12" rx="2" fill="' + b[0] + '" opacity=".75"><animate attributeName="y" values="' + (y + 5) + ';' + (y + 60) + '" dur="1.6s" begin="' + (i * 0.5) + 's" repeatCount="indefinite"/></rect>'; }); return h; },
      function (x, y) { return '<path d="M' + (x + 20) + ' ' + (y + 105) + ' q50 -60 100 0z" fill="#78350f"/><path d="M' + (x + 70) + ' ' + (y + 62) + ' v-20" stroke="#16a34a" stroke-width="4"/><path d="M' + (x + 70) + ' ' + (y + 48) + ' q-14 -10 -18 -2 q8 8 18 2z M' + (x + 70) + ' ' + (y + 48) + ' q14 -10 18 -2 q-8 8 -18 2z" fill="#22c55e">' + prAnim('opacity', '.5;1;.5', 2) + '</path><g transform="translate(' + (x + 145) + ',' + (y + 60) + ')"><g>' + (PR_RM ? '' : '<animateTransform attributeName="transform" type="rotate" values="0;360" dur="6s" repeatCount="indefinite"/>') + '<text text-anchor="middle" y="12" font-size="34" fill="#2563eb">♻</text></g></g>'; }
    ],
    local: [
      function (x, y) { return '<path d="M' + (x + 50) + ' ' + (y + 50) + ' h90 l-12 50 h-66z" fill="#d97706"/><path d="M' + (x + 65) + ' ' + (y + 50) + ' q30 -40 60 0" fill="none" stroke="#92400e" stroke-width="4"/><circle cx="' + (x + 75) + '" cy="' + (y + 45) + '" r="9" fill="#ef4444"/><circle cx="' + (x + 95) + '" cy="' + (y + 42) + '" r="9" fill="#f97316"/><path d="M' + (x + 112) + ' ' + (y + 46) + ' q6 -14 12 0z" fill="#16a34a"/>'; },
      function (x, y) { var near = 'M' + (x + 20) + ' ' + (y + 90) + ' Q' + (x + 70) + ' ' + (y + 60) + ' ' + (x + 150) + ' ' + (y + 90); return '<path d="M' + (x + 20) + ' ' + (y + 90) + ' C' + (x + 20) + ' ' + (y - 20) + ' ' + (x + 160) + ' ' + (y - 20) + ' ' + (x + 150) + ' ' + (y + 90) + '" fill="none" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="6 5"/><text x="' + (x + 85) + '" y="' + (y + 22) + '" text-anchor="middle" font-size="9.5" fill="#64748b">ruta lejana</text><path d="' + near + '" fill="none" stroke="#16a34a" stroke-width="4"/>' +
        '<rect x="' + (x + 4) + '" y="' + (y + 92) + '" width="30" height="20" fill="#86efac" stroke="#166534"/><text x="' + (x + 19) + '" y="' + (y + 124) + '" text-anchor="middle" font-size="9">granja</text><rect x="' + (x + 136) + '" y="' + (y + 92) + '" width="30" height="20" fill="#fde68a" stroke="#92400e"/><text x="' + (x + 151) + '" y="' + (y + 124) + '" text-anchor="middle" font-size="9">mercado</text>' +
        (PR_RM ? '' : '<g><rect x="-10" y="-7" width="20" height="12" rx="2" fill="#16a34a"/><animateMotion dur="3s" repeatCount="indefinite" path="' + near + '"/></g>'); },
      function (x, y) { return '<text x="' + (x + 6) + '" y="' + (y + 30) + '" font-size="10">lejano</text><rect x="' + (x + 50) + '" y="' + (y + 20) + '" width="120" height="14" fill="#cbd5e1"/><text x="' + (x + 6) + '" y="' + (y + 62) + '" font-size="10">local</text><rect x="' + (x + 50) + '" y="' + (y + 52) + '" width="25" height="14" fill="#16a34a">' + prAnim('width', '0;25;25', 3) + '</rect><text x="' + (x + 90) + '" y="' + (y + 95) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">km recorridos ↓</text>'; }
    ],
    sombra: [
      function (x, y) { var h = '<circle cx="' + (x + 90) + '" cy="' + (y + 45) + '" r="22" fill="#facc15">' + prAnim('r', '20;24;20', 2.5) + '</circle>'; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; h += '<line x1="' + (x + 90 + 30 * Math.cos(a)) + '" y1="' + (y + 45 + 30 * Math.sin(a)) + '" x2="' + (x + 90 + 44 * Math.cos(a)) + '" y2="' + (y + 45 + 44 * Math.sin(a)) + '" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>'; } return h; },
      function (x, y) { var h = '<rect x="' + (x + 82) + '" y="' + (y + 70) + '" width="14" height="40" fill="#92400e"/><circle cx="' + (x + 89) + '" cy="' + (y + 50) + '" r="40" fill="#16a34a"/><circle cx="' + (x + 62) + '" cy="' + (y + 62) + '" r="22" fill="#22c55e"/><circle cx="' + (x + 118) + '" cy="' + (y + 60) + '" r="22" fill="#22c55e"/><ellipse cx="' + (x + 89) + '" cy="' + (y + 114) + '" rx="60" ry="6" fill="#0f172a" opacity=".25"/>';
        for (var i = 0; i < 3; i++) h += '<circle cx="' + (x + 60 + i * 28) + '" cy="' + (y + 20) + '" r="3" fill="#60a5fa">' + prAnim('cy', (y + 25) + ';' + (y - 5), 2) + prAnim('opacity', '1;0', 2) + '</circle>'; return h + '<text x="' + (x + 150) + '" y="' + (y + 12) + '" text-anchor="end" font-size="9" fill="#2563eb">vapor de agua</text>'; },
      function (x, y) { function term(tx, v, col, t) { return '<rect x="' + (tx - 6) + '" y="' + (y + 10) + '" width="12" height="80" rx="6" fill="#fff" stroke="#334155"/><rect x="' + (tx - 3) + '" y="' + (y + 90 - v) + '" width="6" height="' + v + '" fill="' + col + '"/><circle cx="' + tx + '" cy="' + (y + 95) + '" r="9" fill="' + col + '"/><text x="' + tx + '" y="' + (y + 120) + '" text-anchor="middle" font-size="10">' + t + '</text>'; } return term(x + 50, 70, '#dc2626', 'sin árboles') + term(x + 130, 40, '#2563eb', 'con árboles'); }
    ]
  };
  function prEscena(p, i, raiz) {
    var svg = $('svg', raiz); if (!svg) return;
    var dims = Object.keys(p.d), act = i < 0 ? -1 : i, ult = act >= 3 + dims.length, op = function (k) { return act < 0 || ult || act === k ? 1 : 0.3; }, ESC = PR_ESC[p.k] || PR_ESC.transporte;
    var h = '<defs><marker id="pr-fl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5 0 10z" fill="#475569"/></marker></defs>';
    var T = [['Entrada', p.e, '#1c7ed6', '#e7f1fb'], ['Proceso', p.p, '#7048e8', '#efeafc'], ['Salida', p.s, '#2f9e44', '#e6f6ea']];
    T.forEach(function (t, k) {
      var x = 10 + k * 215;
      h += '<g opacity="' + op(k) + '"' + (act === k ? ' class="pr-act"' : '') + '><rect x="' + x + '" y="8" width="190" height="200" rx="14" fill="' + t[3] + '" stroke="' + t[2] + '" stroke-width="' + (act === k ? 4 : 2) + '"/><text x="' + (x + 95) + '" y="28" text-anchor="middle" font-size="14" font-weight="800" fill="' + t[2] + '">' + t[0] + '</text>' +
        ESC[k](x + 10, 38) + prTxt(x + 95, 176, t[1], 30, { fs: 11 }) + '</g>';
      if (k < 2) h += '<line x1="' + (x + 192) + '" y1="108" x2="' + (x + 213) + '" y2="108" stroke="#475569" stroke-width="3" marker-end="url(#pr-fl)"/>' + (act < 0 || act === k + 1 ? prMov('M' + (x + 190) + ' 108 H' + (x + 214), t[2], 1.2, 1) : '');
    });
    /* ciclo que interrumpe */
    var cx = 95, cy = 280;
    h += '<g opacity="' + op(3) + '"><rect x="10" y="222" width="250" height="112" rx="14" fill="#fff4e0" stroke="#f08c00" stroke-width="' + (act === 3 ? 4 : 2) + '"/><text x="135" y="240" text-anchor="middle" font-size="13" font-weight="800" fill="#c2410c">Ciclo que interrumpe</text>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="30" fill="none" stroke="#dc2626" stroke-width="4" stroke-dasharray="150 40"' + (PR_RM ? '' : ' class="pr-giro" style="transform-origin:' + cx + 'px ' + cy + 'px"') + '/><text x="' + cx + '" y="' + (cy + 5) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#dc2626">R</text>' +
      '<g transform="translate(' + (cx + 22) + ',' + (cy - 30) + ')"><text font-size="20" fill="#0f172a">✂</text></g>' + prTxt(195, 262, 'Debilita ' + p.c, 20, { fs: 10.5 }) + '</g>';
    /* dimensiones */
    var DI = { Ambiental: ['#2f9e44', '#e6f6ea', '🌿'], Social: ['#1c7ed6', '#e7f1fb', '👥'], 'Económica': ['#f08c00', '#fff4e0', '💰'] };
    dims.forEach(function (k, j) {
      var x = 272 + j * 120, d = DI[k] || ['#475569', '#f1f5f9', '•'], on = act === 4 + j;
      h += '<g opacity="' + op(4 + j) + '"><rect x="' + x + '" y="222" width="112" height="112" rx="14" fill="' + d[1] + '" stroke="' + d[0] + '" stroke-width="' + (on ? 4 : 2) + '"/><text x="' + (x + 56) + '" y="252" text-anchor="middle" font-size="22">' + d[2] + (on && !PR_RM ? '<animate attributeName="font-size" values="20;26;20" dur="1.2s" repeatCount="indefinite"/>' : '') + '</text><text x="' + (x + 56) + '" y="272" text-anchor="middle" font-size="12" font-weight="800" fill="' + d[0] + '">' + k + '</text>' + prTxt(x + 56, 290, p.d[k], 19, { fs: 10 }) + '</g>';
    });
    svg.innerHTML = h;
  }
  C.pagina('CIB1-U1-T05', function () {
    var svg = $('#ciclo-svg'), msg = $('#ciclo-msg'), actual = 'R', paso = 0;
    var N = function (k) { return CLD.V[k][0]; }, mueve = function (k, d) { return CLD.V[k][d > 0 ? 1 : 2]; };
    function ciclo() {
      var r = cldDibuja(svg, actual, paso), lp = CLD.L[actual], ar = r.aristas, k0 = lp.n[0];
      if (paso === 0) msg.innerHTML = '<b>Ciclo ' + actual + ' (' + lp.t + ').</b> Supón que ' + N(k0) + ' ' + mueve(k0, 1) + '. Pulsa «Siguiente eslabón» para seguir el efecto por cada flecha.';
      else {
        var key = ar[paso - 1], ps = key.split('-'), sg = CLD.A[key][0], d1 = paso === ar.length ? r.dir.__fin : r.dir[ps[1]], d0 = r.dir[ps[0]];
        var t = 'Paso ' + paso + ' de ' + ar.length + ': como ' + N(ps[0]) + ' ' + mueve(ps[0], d0) + ', ' + N(ps[1]) + ' ' + mueve(ps[1], d1) + ' (signo <b>' + sg + '</b>: ' + CLD.POR[key] + ').';
        if (paso === ar.length) { var neg = ar.filter(function (q) { return CLD.A[q][0] === '−'; }).length; t += '<br><b>El ciclo se cierra:</b> el cambio inicial ' + (d1 > 0 ? 'se <b>refuerza</b>' : 'se <b>contrarresta</b>') + '. Tiene ' + neg + ' signo' + (neg === 1 ? '' : 's') + ' −: número ' + (neg % 2 ? 'impar → ciclo de <b>balance (B)</b>' : 'par → ciclo de <b>refuerzo (R)</b>') + '.'; }
        msg.innerHTML = t;
      }
      $('#ciclo-sig').disabled = paso >= ar.length;
    }
    $$('[data-ciclo]').forEach(function (b) { b.setAttribute('aria-pressed', b.classList.contains('on') ? 'true' : 'false'); b.addEventListener('click', function () { $$('[data-ciclo]').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); actual = b.dataset.ciclo; paso = 0; ciclo(); }); });
    $('#ciclo-sig').addEventListener('click', function () { paso++; ciclo(); });
    $('#ciclo-rein').addEventListener('click', function () { paso = 0; ciclo(); });
    ciclo();
    X.ejemplo({
      raiz: '#ej-practica', id: 'CIB1-U1-T05-practica', propuesta: { pr: 'transporte' },
      preparar: function (d) { var p = PRACT[d.pr] || PRACT.transporte; p.k = d.pr; return p; },
      pasos: function (p) { return [['Entrada', esc(p.e) + '.'], ['Proceso', esc(p.p) + '.'], ['Salida', esc(p.s) + '.'], ['Ciclo que interrumpe', 'Debilita ' + esc(p.c) + '.']].concat(Object.keys(p.d).map(function (k) { return ['Dimensión ' + k.toLowerCase(), esc(p.d[k]) + '.']; })); },
      dibujar: function (p, i, raiz) { prEscena(p, i, raiz); }
    });
    var gDim = function () { var k = R.pick(Object.keys(PRACT)), p = PRACT[k], dim = R.pick(Object.keys(p.d)); return X.opcion('La práctica «' + esc(p.p) + '» ' + esc(p.d[dim]) + '. ¿Qué dimensión de la sustentabilidad atiende esa consecuencia?', dim, ['Ambiental', 'Social', 'Económica'], [['Dimensiones', 'Ambiental: medio ambiente · Social: bienestar de las personas · Económica: sistemas de producción y costos.']], { tag: 'dimensiones' }); };
    var gCic = C.preg([
      { p: 'Más autos → más tráfico → más tiempo en el auto → más emisiones → más calor → más aire acondicionado en los autos… Este ciclo es de…', ok: 'refuerzo (R)', no: ['balance (B)', 'lazo abierto', 'sistema cerrado'], r: 'Todos los efectos empujan en el mismo sentido y amplifican el problema.' },
      { p: 'Si sube el precio del agua, las personas la ahorran y baja la demanda. Este ciclo es de…', ok: 'balance (B)', no: ['refuerzo (R)', 'retroalimentación positiva', 'lazo abierto'], r: 'La respuesta se opone al cambio: es un ciclo de balance.' },
      { p: 'Un ciclo de refuerzo en un sistema socioambiental corresponde a una…', ok: 'retroalimentación positiva', no: ['retroalimentación negativa', 'entrada', 'perturbación externa'], r: 'Refuerzo = la salida amplifica el cambio.' }
    ], 'ciclos');
    var gCon = C.preg([
      { p: 'Según el Informe Brundtland (1987), el desarrollo sostenible es el que…', ok: 'satisface las necesidades del presente sin comprometer las de las generaciones futuras', no: ['maximiza la producción sin importar los recursos', 'protege el ambiente aunque se detenga la economía', 'solo considera a los países desarrollados'], r: 'Así lo define <i>Nuestro futuro común</i>, documento A/42/427 de la ONU.' },
      { p: '¿Qué Objetivo de Desarrollo Sostenible trata la producción y el consumo responsables?', ok: 'ODS 12', no: ['ODS 1', 'ODS 6', 'ODS 13'], r: 'El ODS 12 busca modalidades de consumo y producción sostenibles.' },
      { p: 'La ola de calor de Europa en 2022 es una crisis socioambiental porque…', ok: 'un fenómeno del ambiente afectó la salud y la economía, y las respuestas sociales vuelven a afectar al ambiente', no: ['solo afectó a los bosques', 'no tuvo relación con la sociedad', 'fue un sistema cerrado'], r: 'Sociedad y ambiente están acoplados por retroalimentación.' }
    ], 'concepto');
    banco([gCon, gDim, gCic]);
  });

  /* ================= 1.6 Modelos ================= */
  function tanque(svg, V, cap, t) {
    X.clear(svg); var h = 220, y0 = 40, w = 150, x0 = 75, f = Math.max(0, Math.min(1, V / cap));
    el('rect', { x: x0, y: y0, width: w, height: h, rx: 10, fill: '#F8FAFC', stroke: '#334155', 'stroke-width': 3 }, svg);
    var agua = el('rect', { x: x0 + 3, y: y0 + h - 3, width: w - 6, height: 0, rx: 6, fill: '#64B5F6', class: 'tanque-agua' }, svg);
    requestAnimationFrame(function () { agua.style.transition = Util.reduceMotion ? 'none' : 'all 1s ease'; agua.setAttribute('y', y0 + h - 3 - (h - 6) * f); agua.setAttribute('height', (h - 6) * f); });
    el('path', { d: 'M150 10 V' + y0, stroke: '#1565C0', 'stroke-width': 6, class: 'flujo' }, svg);
    el('text', { x: 150, y: y0 + h + 24, 'text-anchor': 'middle', class: 'sis-txt', text: 't = ' + X.fmt(t, 2) + ' min · V = ' + X.fmt(V, 1) + ' L' }, svg);
  }
  /* ---- 1.6 · Galería animada de tipos de modelos ---- */
  function tiposLab() {
    if (!$('#lab-tipos')) return;
    var S = function (k) { return $('#tm-' + k); }, nota = function (k, h) { $('#tm-' + k + '-n').innerHTML = h; };
    function rango(k, et, min, max, step, val, uni, fn) {
      var c = $('#tm-' + k + '-c'), id = 'tm-' + k + '-r';
      c.innerHTML = '<label for="' + id + '">' + et + ': <b id="' + id + '-v">' + val + '</b> ' + uni + '<input id="' + id + '" type="range" class="form-range" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></label>';
      var r = $('#' + id); r.addEventListener('input', function () { $('#' + id + '-v').textContent = r.value; fn(+r.value); }); fn(val);
    }
    /* 1. Natural: ciclo del agua */
    (function () {
      var sv = S('nat');
      rango('nat', 'Calor del Sol', 1, 5, 1, 3, '', function (q) {
        X.clear(sv); var E = function (t, a, p) { return el(t, a, p || sv); };
        E('rect', { x: 0, y: 0, width: 300, height: 200, fill: '#E1F5FE' });
        var sol = E('g', { class: 'tm-gira', transform: 'translate(40 38)' }); for (var i = 0; i < 8; i++) E('rect', { x: -2, y: -30, width: 4, height: 9, rx: 2, fill: '#F9A825', transform: 'rotate(' + i * 45 + ')' }, sol); E('circle', { r: 15 + q, fill: '#FDD835' }, sol);
        E('path', { d: 'M150 200 L225 85 L300 160 V200 Z', fill: '#81C784', stroke: '#388E3C' });
        E('path', { d: 'M226 100 C215 135 190 150 160 176', fill: 'none', stroke: '#29B6F6', 'stroke-width': 4, class: 'cir-flujo' });
        E('rect', { x: 0, y: 160, width: 170, height: 40, fill: '#0288D1' });
        for (var w = 0; w <= q; w++) E('path', { d: 'M' + (20 + w * 26) + ' 155 q-6 -12 0 -24 t0 -24', fill: 'none', stroke: '#90A4AE', 'stroke-width': 2, 'stroke-linecap': 'round', class: 'tm-sube', style: 'animation-delay:' + (w * 0.35) + 's;animation-duration:' + (3.2 - q * 0.4) + 's' });
        var nube = E('g', { transform: 'translate(185 42) scale(' + (0.7 + q * 0.1) + ')' }); [[-22, 4, 16], [0, -6, 20], [22, 4, 16], [0, 8, 18]].forEach(function (c) { E('circle', { cx: c[0], cy: c[1], r: c[2], fill: '#ECEFF1', stroke: '#B0BEC5' }, nube); });
        for (var d = 0; d < q * 3; d++) E('path', { d: 'M' + (160 + (d * 11) % 60) + ' 70 v8', stroke: '#0277BD', 'stroke-width': 2, 'stroke-linecap': 'round', class: 'tm-cae', style: 'animation-delay:' + ((d * 0.23) % 1) + 's' });
        [['evaporación', 30, 100], ['condensación', 190, 22], ['precipitación', 228, 100], ['escurrimiento', 205, 190]].forEach(function (t) { E('text', { x: t[1], y: t[2], 'font-size': 10, 'font-weight': 700, fill: '#01579B', stroke: '#fff', 'stroke-width': 3, 'paint-order': 'stroke', text: t[0] }); });
        nota('nat', 'Más calor → más evaporación → nubes más grandes → más lluvia. El modelo <b>simplifica</b>: omite la infiltración, la transpiración de las plantas y el hielo.');
      });
    })();
    /* 2. Artificial: maqueta de puente */
    (function () {
      var sv = S('art');
      rango('art', 'Carga sobre el puente', 0, 40, 5, 10, 't', function (c) {
        X.clear(sv); var E = function (t, a, p) { return el(t, a, p || sv); }, dl = c * 0.75, mal = c > 30;
        E('rect', { x: 0, y: 0, width: 300, height: 200, fill: '#FFF8E1' });
        E('path', { d: 'M0 200 V130 H55 L95 190 H205 L245 130 H300 V200 Z', fill: '#A1887F' }); E('rect', { x: 95, y: 178, width: 110, height: 22, fill: '#4FC3F7' });
        E('path', { d: 'M30 110 Q150 ' + (110 + 2 * dl) + ' 270 110', fill: 'none', stroke: mal ? '#C62828' : c > 20 ? '#F9A825' : '#455A64', 'stroke-width': 9, 'stroke-linecap': 'round' });
        E('rect', { x: 52, y: 114, width: 10, height: 18, fill: '#6D4C41' }); E('rect', { x: 238, y: 114, width: 10, height: 18, fill: '#6D4C41' });
        var y = 110 + dl - 6; E('rect', { x: 128, y: y - 22, width: 44, height: 22, rx: 3, fill: '#1565C0' }); E('rect', { x: 160, y: y - 30, width: 14, height: 14, rx: 2, fill: '#0D47A1' });
        [136, 164].forEach(function (x) { E('circle', { cx: x, cy: y + 1, r: 5, fill: '#212121' }); });
        E('text', { x: 150, y: y - 36, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, fill: '#0F172A', text: c + ' t' });
        E('text', { x: 150, y: 24, 'text-anchor': 'middle', 'font-size': 11, fill: '#5D4037', text: 'maqueta a escala 1:100 (deformación exagerada)' });
        if (mal) E('text', { x: 150, y: 165, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 800, fill: '#C62828', text: '¡supera la carga de diseño!' });
        nota('art', 'Con la maqueta se prueba el diseño <b>antes</b> de construir: se ve cómo se deforma con la carga. Carga de diseño de este ejemplo: 30 t.');
      });
    })();
    /* 3. Analógico: termómetro */
    (function () {
      var sv = S('ana'), E = function (t, a, p) { return el(t, a, p || sv); }; X.clear(sv);
      E('rect', { x: 0, y: 0, width: 300, height: 200, fill: '#FFF5F5' });
      E('rect', { x: 140, y: 14, width: 20, height: 160, rx: 10, fill: '#fff', stroke: '#90A4AE', 'stroke-width': 2 });
      var col = E('rect', { x: 145, y: 20, width: 10, height: 156, fill: '#E53935', class: 'tm-col' }); E('circle', { cx: 150, cy: 178, r: 15, fill: '#E53935', stroke: '#90A4AE', 'stroke-width': 2 });
      for (var t = -10; t <= 50; t += 10) { var y = 160 - (t + 10) * 2.3; E('path', { d: 'M162 ' + y + ' h10', stroke: '#455A64', 'stroke-width': 1.5 }); E('text', { x: 178, y: y + 4, 'font-size': 11, fill: '#37474F', text: t + ' °C' }); }
      var lec = E('text', { x: 70, y: 100, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 800, fill: '#C62828', text: '' });
      rango('ana', 'Temperatura del aire', -10, 50, 0.5, 22, '°C', function (v) { var y = 160 - (v + 10) * 2.3; col.style.transform = 'scaleY(' + ((176 - y) / 156).toFixed(3) + ')'; lec.textContent = v.toFixed(1) + ' °C'; nota('ana', 'La <b>altura</b> del líquido es <b>análoga</b> a la temperatura: cambia de forma <b>continua</b> y puede tomar cualquier valor intermedio.'); });
    })();
    /* 4. Digital: muestreo y valores discretos */
    (function () {
      var sv = S('dig');
      rango('dig', 'Muestras por segundo', 2, 16, 2, 4, '', function (m) {
        X.clear(sv); var E = function (t, a, p) { return el(t, a, p || sv); }, f = function (x) { return 4 + 3.6 * Math.sin(2 * Math.PI * x / 2); }, Y = function (v) { return 170 - v * 17; }, X0 = 30, W = 250;
        E('rect', { x: 0, y: 0, width: 300, height: 200, fill: '#F3F8FE' });
        E('path', { d: 'M' + X0 + ' 170 H285 M' + X0 + ' 170 V18', stroke: '#455A64', 'stroke-width': 1.5 });
        for (var k = 0; k <= 8; k += 2) E('text', { x: X0 - 6, y: Y(k) + 4, 'text-anchor': 'end', 'font-size': 10, fill: '#455A64', text: String(k) });
        var dC = ''; for (var i = 0; i <= 100; i++) { var x = i / 100 * 2; dC += (i ? ' L' : 'M') + (X0 + x / 2 * W).toFixed(1) + ' ' + Y(f(x)).toFixed(1); }
        E('path', { d: dC, fill: 'none', stroke: '#B0BEC5', 'stroke-width': 2.5 });
        var n = m * 2, esc = '', prev = null;
        for (var j = 0; j <= n; j++) { var xs = j / m, v = Math.round(f(xs)), px = X0 + xs / 2 * W; esc += (prev === null ? 'M' + px + ' ' + Y(v) : ' H' + px + ' V' + Y(v)); prev = v;
          E('path', { d: 'M' + px + ' 170 V' + Y(v), stroke: '#90CAF9', 'stroke-width': 1.5 }); E('circle', { cx: px, cy: Y(v), r: 3.5, fill: '#1565C0' });
          if (m <= 4) E('text', { x: px, y: Y(v) - 7, 'text-anchor': 'middle', 'font-size': 9, 'font-weight': 700, fill: '#0D47A1', text: String(v) }); }
        E('path', { d: esc + ' H' + (X0 + W), fill: 'none', stroke: '#1565C0', 'stroke-width': 2 });
        E('rect', { x: X0, y: 18, width: 2, height: 152, fill: '#F9A825', class: 'tm-barre' });
        E('text', { x: 285, y: 186, 'text-anchor': 'end', 'font-size': 10, fill: '#455A64', text: 'tiempo (2 s)' });
        nota('dig', 'La computadora guarda solo <b>números enteros</b> tomados ' + m + ' veces por segundo (puntos azules). Con más muestras, la escalera se parece más a la señal continua (gris).');
      });
    })();
    /* 5. Matemático: V(t) = V0 + Q t */
    (function () {
      var sv = S('mat'), V0 = 40, Q = 15, t = 0, pt, lin, txt;
      var Xp = function (tt) { return 36 + tt * 25; }, Yp = function (v) { return 170 - v * 0.75; };
      function base() {
        X.clear(sv); var E = function (a, b, p) { return el(a, b, p || sv); };
        E('rect', { x: 0, y: 0, width: 300, height: 200, fill: '#F8F5FC' });
        E('path', { d: 'M36 170 H290 M36 170 V14', stroke: '#455A64', 'stroke-width': 1.5 });
        for (var k = 0; k <= 10; k += 2) E('text', { x: Xp(k), y: 184, 'text-anchor': 'middle', 'font-size': 10, fill: '#455A64', text: String(k) });
        for (var v = 0; v <= 200; v += 50) E('text', { x: 30, y: Yp(v) + 4, 'text-anchor': 'end', 'font-size': 10, fill: '#455A64', text: String(v) });
        E('text', { x: 290, y: 196, 'text-anchor': 'end', 'font-size': 10, fill: '#455A64', text: 't (min)' }); E('text', { x: 40, y: 12, 'font-size': 10, fill: '#455A64', text: 'V (L)' });
        var tf = Math.min(10, (200 - V0) / Q); lin = E('path', { d: 'M' + Xp(0) + ' ' + Yp(V0) + ' L' + Xp(tf) + ' ' + Yp(V0 + Q * tf), stroke: '#7B3FA0', 'stroke-width': 3 });
        pt = E('circle', { r: 6, fill: '#C62828', stroke: '#fff', 'stroke-width': 2 }); txt = E('text', { x: 160, y: 30, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#4A148C', text: '' });
        mueve();
      }
      function mueve() { var tf = Math.min(10, (200 - V0) / Q), tt = Math.min(t, tf), v = V0 + Q * tt; pt.setAttribute('cx', Xp(tt)); pt.setAttribute('cy', Yp(v)); txt.textContent = 't = ' + tt.toFixed(1) + ' min → V = ' + V0 + ' + ' + Q + '·' + tt.toFixed(1) + ' = ' + v.toFixed(1) + ' L'; }
      rango('mat', 'Caudal Q', 5, 20, 1, 15, 'L/min', function (q) { Q = q; base(); nota('mat', 'La ecuación ' + M('V(t)=V_0+Q\\,t') + ' predice el volumen en cualquier instante. Con ' + M('V_0=40') + ' L, la pendiente de la recta es el caudal Q.'); Util.tex($('#tm-mat-n')); });
      if (Util.reduceMotion) { t = 4; mueve(); } else setInterval(function () { if (!document.hidden) { t = t >= 10.5 ? 0 : t + 0.1; mueve(); } }, 120);
    })();
    /* 6. Conceptual: fotosíntesis como sistema E-P-S */
    (function () {
      var sv = S('con'), fase = -1, NOM = ['Entradas', 'Proceso', 'Salidas'], TX = ['La planta recibe <b>luz solar</b>, <b>agua</b> (por la raíz) y <b>dióxido de carbono</b> (por las hojas).', 'En los <b>cloroplastos</b>, la energía de la luz transforma el agua y el CO₂ (fotosíntesis).', 'Se producen <b>glucosa</b> (alimento de la planta) y <b>oxígeno</b>, que se libera al aire.'];
      function dib() {
        X.clear(sv); var E = function (t, a, p) { return el(t, a, p || sv); }, col = ['#1565C0', '#2E7D32', '#EF6C00'], on = function (i) { return fase === -1 || fase === i; };
        E('rect', { x: 0, y: 0, width: 300, height: 200, fill: '#F1F8E9' });
        var ent = [['Luz solar', 40], ['Agua (H₂O)', 100], ['CO₂', 160]], sal = [['Glucosa', 70], ['Oxígeno (O₂)', 130]];
        ent.forEach(function (e) { E('rect', { x: 6, y: e[1] - 16, width: 80, height: 32, rx: 8, fill: on(0) ? '#E3F0FB' : '#fff', stroke: col[0], 'stroke-width': on(0) ? 2.5 : 1 }); E('text', { x: 46, y: e[1] + 4, 'text-anchor': 'middle', 'font-size': 10.5, 'font-weight': 700, fill: '#0D47A1', text: e[0] }); E('path', { d: 'M86 ' + e[1] + ' L112 100', stroke: col[0], 'stroke-width': 2, fill: 'none', class: on(0) ? 'cir-flujo' : '' }); });
        E('rect', { x: 112, y: 64, width: 78, height: 72, rx: 10, fill: on(1) ? '#E8F5E9' : '#fff', stroke: col[1], 'stroke-width': on(1) ? 3 : 1 });
        E('text', { x: 151, y: 96, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 800, fill: '#1B5E20', text: 'Fotosíntesis' }); E('text', { x: 151, y: 112, 'text-anchor': 'middle', 'font-size': 9.5, fill: '#2E7D32', text: '(cloroplastos)' });
        sal.forEach(function (s) { E('path', { d: 'M190 100 L214 ' + s[1], stroke: col[2], 'stroke-width': 2, fill: 'none', class: on(2) ? 'cir-flujo' : '' }); E('rect', { x: 214, y: s[1] - 16, width: 80, height: 32, rx: 8, fill: on(2) ? '#FFF3E0' : '#fff', stroke: col[2], 'stroke-width': on(2) ? 2.5 : 1 }); E('text', { x: 254, y: s[1] + 4, 'text-anchor': 'middle', 'font-size': 10.5, 'font-weight': 700, fill: '#E65100', text: s[0] }); });
        ['E', 'P', 'S'].forEach(function (l, i) { E('text', { x: [46, 151, 254][i], y: 192, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 800, fill: col[i], text: l + ' · ' + NOM[i] }); });
        nota('con', fase < 0 ? 'Un modelo <b>conceptual</b> muestra ideas y relaciones, sin números. Pulsa el botón para recorrerlo.' : '<b>' + NOM[fase] + ':</b> ' + TX[fase]);
      }
      $('#tm-con-c').innerHTML = '<button type="button" class="btn-lab" id="tm-con-b">Recorrer: entradas</button>';
      $('#tm-con-b').addEventListener('click', function () { fase = fase >= 2 ? -1 : fase + 1; this.textContent = fase === 2 ? 'Ver todo' : 'Recorrer: ' + NOM[fase + 1].toLowerCase(); dib(); });
      dib();
    })();
  }
  C.pagina('CIB1-U1-T06', function () {
    tiposLab();
    X.ejemplo({
      raiz: '#ej-tanque', id: 'CIB1-U1-T06-tanque', propuesta: { q: '15', v0: '40', cap: '200' },
      validar: function (d) { var q = +d.q, v0 = +d.v0, c = +d.cap; if (!(q > 0) || !(c > 0) || !(v0 >= 0)) return 'Escribe un caudal positivo, una capacidad positiva y un volumen inicial no negativo.'; if (v0 >= c) return 'El volumen inicial debe ser menor que la capacidad.'; return null; },
      preparar: function (d) { var q = +d.q, v0 = +d.v0, c = +d.cap; return { q: q, v0: v0, c: c, t: (c - v0) / q }; },
      resumen: function (v) { return 'El tanque se llena en ' + M('t=' + X.fmt(v.t, 2) + '\\text{ min}') + '.'; },
      pasos: function (v) {
        var filas = [], tf = Math.ceil(v.t); for (var k = 0; k <= Math.min(tf, 12); k++) filas.push([k, X.fmt(Math.min(v.c, v.v0 + v.q * k), 1)]);
        var fr = X.toFrac((v.c - v.v0) / v.q, 1000);
        return [['Conceptual', 'Entrada: caudal ' + M('Q') + ' · Proceso: el tanque acumula agua · Salida: volumen ' + M('V') + '.'],
          ['Matemático', MD('V(t)=V_0+Q\\,t=' + v.v0 + '+' + v.q + 't')],
          ['Tiempo de llenado', MD('t=\\dfrac{C-V_0}{Q}=\\dfrac{' + v.c + '-' + v.v0 + '}{' + v.q + '}=' + (fr && fr[1] !== 1 ? '\\dfrac{' + fr[0] + '}{' + fr[1] + '}\\approx ' : '') + X.fmt(v.t, 2) + '\\text{ min}')],
          ['Digital (simulación)', 'La computadora calcula minuto a minuto:' + X.htable(['t (min)', 'V (L)'], filas) + (tf > 12 ? '<p class="mx-nota">… y así hasta el minuto ' + tf + '.</p>' : '')],
          ['Analógico', 'El nivel del agua representa el volumen: su altura es proporcional a ' + M('V') + '. Observa la figura.']];
      },
      dibujar: function (v, i, raiz) { var t = i < 4 ? 0 : v.t; tanque($('#tanque-svg', raiz), v.v0 + v.q * t, v.c, t); }
    });
    var TIPOS = [['La fórmula d = v·t', 'Matemático'], ['Un mapa conceptual del ciclo del agua', 'Conceptual'], ['Una simulación del clima en computadora', 'Digital'], ['Un termómetro de mercurio: la altura de la columna representa la temperatura', 'Analógico'], ['Un diagrama de bloques de un termostato', 'Conceptual'], ['Una hoja de cálculo que calcula una población año por año', 'Digital'], ['La ley de Ohm V = I·R', 'Matemático'], ['Un reloj de manecillas: el ángulo representa la hora', 'Analógico']];
    var box = $('#tipo-modelo');
    box.innerHTML = TIPOS.map(function (t, i) { return '<div class="mb-2"><p class="mb-1">' + esc(t[0]) + '</p><div class="mx-opciones" data-i="' + i + '">' + ['Analógico', 'Digital', 'Matemático', 'Conceptual'].map(function (o) { return '<button type="button" class="chipx mx-op" data-v="' + o + '">' + o + '</button>'; }).join('') + '</div></div>'; }).join('');
    box.addEventListener('click', function (e) { var b = e.target.closest('.mx-op'); if (!b) return; var g = b.parentNode, ok = b.dataset.v === TIPOS[+g.dataset.i][1]; $$('.mx-op', g).forEach(function (x) { x.classList.remove('ok', 'mal'); }); b.classList.add(ok ? 'ok' : 'mal'); });
    var gT = function () { var t = R.pick(TIPOS); return X.opcion('¿Qué tipo de modelo es: <b>' + esc(t[0]) + '</b>?', t[1], ['Analógico', 'Digital', 'Matemático', 'Conceptual'], [['Tipo', t[1] + '.']], { tag: 'tipos' }); };
    var gLl = function () { var q = R.pick([5, 8, 10, 12, 15, 20, 25]), v0 = R.int(0, 8) * 10, c = v0 + q * R.int(4, 15); return { enun: 'Un tanque de ' + c + ' L tiene ' + v0 + ' L y se llena con ' + q + ' L/min. Usa el modelo ' + M('V(t)=V_0+Q\\,t') + ' para calcular el tiempo de llenado.', campos: [{ et: 't (min) =', v: (c - v0) / q }], resp: [['Despeje', MD('t=\\dfrac{C-V_0}{Q}')], ['Sustitución', MD('t=\\dfrac{' + c + '-' + v0 + '}{' + q + '}=' + X.fmt((c - v0) / q, 4) + '\\text{ min}')]], tag: 'matemático' }; };
    var gV = function () { var q = R.pick([4, 6, 9, 12]), v0 = R.int(1, 9) * 5, t = R.int(3, 12); return { enun: 'Con ' + M('V_0=' + v0 + '\\text{ L}') + ' y ' + M('Q=' + q + '\\text{ L/min}') + ', ¿cuántos litros hay a los ' + t + ' minutos?', campos: [{ et: 'V (L) =', v: v0 + q * t }], resp: [['Modelo', MD('V(' + t + ')=' + v0 + '+' + q + '\\cdot ' + t + '=' + (v0 + q * t))]], tag: 'salida' }; };
    var gC = C.preg([
      { p: 'Un modelo es…', ok: 'una representación simplificada de un sistema que conserva lo importante para estudiarlo', no: ['una copia exacta de la realidad', 'un sistema sin entradas ni salidas', 'únicamente una ecuación'], r: 'Todo modelo útil simplifica: conserva lo relevante para su objetivo.' },
      { p: 'Rosenblueth y Wiener (1945) distinguieron dos grandes clases de modelos:', ok: 'materiales y formales', no: ['digitales y binarios', 'naturales y sociales', 'abiertos y cerrados'], r: 'Material: un objeto representa a otro. Formal: una representación lógica o matemática.' },
      { p: 'En el modelo V(t) = V₀ + Q·t del tanque, ¿cuál es la salida?', ok: 'El volumen V', no: ['El caudal Q', 'El tiempo t', 'El volumen inicial V₀'], r: 'Q, V₀ y t son entradas; el modelo calcula V.' }
    ], 'concepto');
    banco([gC, gT, gLl, gV]);
  });

  /* ================= 1.7 Desarrollo de un modelo ================= */
  function simTinaco(d) {
    var cap = +d.cap, n = +d.ini, ent = +d.ent, con = +d.con, lim = cap * (+d.corte) / 100, pts = [[0, n]], abiertos = 0, tCorte = null;
    for (var t = 1; t <= 120; t++) { var ab = n < lim; if (ab) abiertos++; n = Math.max(0, Math.min(cap, n + (ab ? ent : 0) - con)); if (!ab && tCorte === null) tCorte = t - 1; pts.push([t, n]); }
    return { pts: pts, lim: lim, cap: cap, tCorte: tCorte, abiertos: abiertos, d: d };
  }
  /* Tinaco en corte con flotador: simulación continua (nivel, válvula proporcional, consumo, falla, rebosadero) */
  function tinacoLab() {
    var svg = $('#tq-svg'); if (!svg) return;
    var CAP = 1100, QMAX = 20, HC = 0.9, BANDA = 0.08, HREB = 0.96, Y0 = 362, HT = 278, XI = 214, XD = 506, PX = 282, PY = 104, BR = 150;
    var st = { h: 300 / CAP, con: 8, falla: false, corre: !Util.reduceMotion, t: 0 }, ns = 'http://www.w3.org/2000/svg';
    var E = function (tag, a, p) { return el(tag, a, p || svg); };
    X.clear(svg);
    var defs = E('defs', {});
    defs.innerHTML = '<linearGradient id="tq-agua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4FC3F7"/><stop offset="1" stop-color="#0277BD"/></linearGradient>' +
      '<linearGradient id="tq-pared" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#37474F"/><stop offset=".5" stop-color="#607D8B"/><stop offset="1" stop-color="#37474F"/></linearGradient>' +
      '<radialGradient id="tq-bola" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#FFF59D"/><stop offset="1" stop-color="#F9A825"/></radialGradient>' +
      '<clipPath id="tq-clip"><rect id="tq-clip-r" x="' + XI + '" y="0" width="' + (XD - XI) + '" height="' + Y0 + '"/></clipPath>';
    /* tuberías (fondo) */
    E('path', { d: 'M20 ' + PY + ' H' + (XI - 4), stroke: '#78909C', 'stroke-width': 16, fill: 'none' });
    var fIn = E('path', { d: 'M20 ' + PY + ' H' + (XI + 30), stroke: '#81D4FA', 'stroke-width': 7, fill: 'none', class: 'tq-flujo' });
    E('path', { d: 'M' + (XD + 4) + ' 346 H640 V392', stroke: '#78909C', 'stroke-width': 16, fill: 'none', 'stroke-linejoin': 'round' });
    var fOut = E('path', { d: 'M' + XD + ' 346 H640 V392', stroke: '#81D4FA', 'stroke-width': 7, fill: 'none', class: 'tq-flujo', 'stroke-linejoin': 'round' });
    E('path', { d: 'M' + (XD + 4) + ' ' + (Y0 - HREB * HT) + ' H600', stroke: '#90A4AE', 'stroke-width': 12, fill: 'none' });
    var fReb = E('path', { d: 'M' + XD + ' ' + (Y0 - HREB * HT) + ' H600 V' + (Y0 - HREB * HT + 40), stroke: '#81D4FA', 'stroke-width': 5, fill: 'none', class: 'tq-flujo' });
    /* llave de la casa y gotas */
    E('rect', { x: 624, y: 388, width: 32, height: 14, rx: 3, fill: '#546E7A' }); E('rect', { x: 634, y: 376, width: 12, height: 12, fill: '#546E7A' }); E('rect', { x: 626, y: 370, width: 28, height: 7, rx: 3, fill: '#D32F2F' });
    var gotas = E('g', {}); [0, 1, 2].forEach(function (k) { E('circle', { cx: 640, cy: 408, r: 3.2, fill: '#29B6F6', class: 'tq-gota', style: 'animation-delay:' + (k * 0.27) + 's' }, gotas); });
    /* cuerpo del tinaco: paredes, interior, marcas */
    E('rect', { x: XI - 14, y: 70, width: XD - XI + 28, height: Y0 - 70 + 14, rx: 24, fill: 'url(#tq-pared)' });
    E('rect', { x: XI, y: 82, width: XD - XI, height: Y0 - 82, rx: 12, fill: '#ECEFF1' });
    E('path', { d: 'M' + (XI - 20) + ' 72 Q360 40 ' + (XD + 20) + ' 72 Z', fill: '#263238' });
    E('rect', { x: 340, y: 46, width: 40, height: 10, rx: 4, fill: '#455A64' });
    /* agua */
    var gA = E('g', { 'clip-path': 'url(#tq-clip)' });
    var agua = E('rect', { x: XI, y: 200, width: XD - XI, height: 200, fill: 'url(#tq-agua)' }, gA);
    var gOla = E('g', {}, gA), ola = '';
    for (var x = XI - 120; x <= XD + 120; x += 60) ola += (x === XI - 120 ? 'M' + x + ' 0' : '') + ' q15 -7 30 0 t30 0';
    E('path', { d: ola + ' V14 H' + (XI - 120) + ' Z', fill: '#4FC3F7', class: 'tq-ola' }, gOla);
    E('path', { d: ola.replace(/q15 -7/g, 'q15 -4'), fill: 'none', stroke: '#E1F5FE', 'stroke-width': 2, opacity: .8, class: 'tq-ola tq-ola--2' }, gOla);
    var gB = E('g', {}, gA);
    [[250, 0], [300, 1.1], [345, .5], [395, 1.8], [440, .8], [470, 2.3], [325, 2.7], [420, 1.4]].forEach(function (b) { E('circle', { cx: b[0], cy: Y0 - 8, r: 2.5 + (b[0] % 3), fill: 'none', stroke: '#E1F5FE', 'stroke-width': 1.5, class: 'tq-burb', style: 'animation-delay:' + b[1] + 's' }, gB); });
    /* marcas de nivel */
    [0.25, 0.5, 0.75, HC].forEach(function (f) { var y = Y0 - f * HT; E('path', { d: 'M' + (XD - 26) + ' ' + y + ' H' + XD, stroke: f === HC ? '#C62828' : '#90A4AE', 'stroke-width': 2, 'stroke-dasharray': f === HC ? '4 3' : '' }); E('text', { x: XD - 30, y: y + 4, 'text-anchor': 'end', 'font-size': 12, 'font-weight': 700, fill: f === HC ? '#C62828' : '#0F172A', stroke: '#fff', 'stroke-width': 3, 'paint-order': 'stroke', text: f === HC ? 'cierre 90 %' : (f * 100) + ' %' }); });
    /* chorro, válvula, brazo y flotador */
    var chorro = E('path', { d: '', stroke: '#4FC3F7', fill: 'none', 'stroke-linecap': 'round', class: 'tq-chorro' });
    var salp = E('g', {});
    E('rect', { x: XI - 2, y: PY - 10, width: 52, height: 20, rx: 4, fill: '#B0BEC5', stroke: '#455A64', 'stroke-width': 1.5 });
    var vast = E('rect', { x: XI + 34, y: PY - 14, width: 8, height: 12, fill: '#455A64' });
    E('rect', { x: XI + 46, y: PY - 7, width: 18, height: 14, rx: 2, fill: '#90A4AE', stroke: '#455A64' });
    var brazo = E('line', { x1: PX, y1: PY, x2: PX + BR, y2: PY, stroke: '#37474F', 'stroke-width': 5, 'stroke-linecap': 'round' });
    E('circle', { cx: PX, cy: PY, r: 6, fill: '#263238' });
    var bola = E('circle', { cx: PX + BR, cy: PY, r: 20, fill: 'url(#tq-bola)', stroke: '#E65100', 'stroke-width': 1.5 });
    /* etiquetas con líneas guía */
    var gL = E('g', {}), lineas = {};
    function etq(k, tx, ty, ax, ay, t, der) { lineas[k] = E('path', { d: '', stroke: '#334155', 'stroke-width': 1.2, fill: 'none', 'stroke-dasharray': '3 2' }, gL); E('text', { x: tx, y: ty, 'text-anchor': der ? 'start' : 'end', 'font-size': 13, 'font-weight': 700, fill: '#0F172A', text: t }, gL); lineas[k].tx = tx + (der ? -4 : 4); lineas[k].ty = ty - 4; lineas[k].fija = [ax, ay]; }
    etq('red', 150, 84, 80, PY - 8, 'Entrada: red de agua');
    etq('val', 150, 150, XI + 30, PY + 10, 'Válvula');
    etq('cho', 150, 220, 0, 0, 'Chorro de llenado');
    etq('tap', 560, 40, 380, 52, 'Tapa', true);
    etq('reb', 610, 84, 600, Y0 - HREB * HT - 6, 'Rebosadero', true);
    etq('bra', 560, 140, 0, 0, 'Brazo (palanca)', true);
    etq('flo', 560, 180, 0, 0, 'Flotador', true);
    etq('niv', 560, 240, 0, 0, 'Nivel del agua', true);
    etq('sal', 560, 330, 600, 346, 'Salida a la casa', true);
    function guia(k, x, y) { var l = lineas[k]; l.setAttribute('d', 'M' + l.tx + ' ' + l.ty + ' L' + x + ' ' + y); }
    Object.keys(lineas).forEach(function (k) { if (lineas[k].fija[0]) guia(k, lineas[k].fija[0], lineas[k].fija[1]); });
    var datos = $('#tq-datos'), conI = $('#tq-con'), play = $('#tq-play');
    function pinta() {
      var yw = Y0 - st.h * HT, yb = Math.min(yw, PY + BR * Math.sin(Math.PI / 3)), sin = Math.max(-0.6, Math.min(Math.sin(Math.PI / 3), (yb - PY) / BR));
      if (st.falla) sin = Math.sin(Math.PI / 3);
      var bx = PX + BR * Math.cos(Math.asin(sin)), by = PY + BR * sin, u = st.u;
      agua.setAttribute('y', yw); agua.setAttribute('height', Y0 - yw + 20); gOla.setAttribute('transform', 'translate(0 ' + (yw - 4) + ')'); $('#tq-clip-r', svg).setAttribute('height', Y0 - 0);
      gB.style.display = st.h > 0.08 ? '' : 'none'; gB.style.setProperty('--sube', -Math.max(10, Y0 - yw - 16) + 'px');
      brazo.setAttribute('x2', bx); brazo.setAttribute('y2', by); bola.setAttribute('cx', bx); bola.setAttribute('cy', by - (st.falla ? 0 : 6));
      vast.setAttribute('y', PY - 14 - 8 * u);
      chorro.setAttribute('d', u > 0.02 ? 'M' + (XI + 55) + ' ' + (PY + 7) + ' Q' + (XI + 62) + ' ' + ((PY + yw) / 2) + ' ' + (XI + 64) + ' ' + (yw - 2) : '');
      chorro.setAttribute('stroke-width', 2 + 8 * u);
      fIn.style.opacity = u > 0.02 ? 1 : 0; fOut.style.opacity = st.con > 0 && st.h > 0 ? 1 : 0; gotas.style.display = st.con > 0 && st.h > 0 ? '' : 'none';
      fReb.style.opacity = st.reb > 0 ? 1 : 0;
      guia('cho', XI + 60, Math.min(yw - 10, PY + 60)); guia('bra', (PX + bx) / 2, (PY + by) / 2); guia('flo', bx + 18, by - 6); guia('niv', XD - 40, yw + 3);
      var L = st.h * CAP;
      datos.innerHTML = '<span class="grupo-chip">Nivel: <b>' + Math.round(st.h * 100) + ' %</b> (' + Math.round(L) + ' L)</span> <span class="grupo-chip">Válvula: <b>' + (u > 0.98 ? 'abierta' : u < 0.02 ? 'cerrada' : 'abierta ' + Math.round(u * 100) + ' %') + '</b></span> <span class="grupo-chip">Entra: <b>' + (QMAX * u).toFixed(1) + '</b> L/min</span> <span class="grupo-chip">Sale a la casa: <b>' + (st.h > 0 ? st.con : 0) + '</b> L/min</span>' + (st.reb > 0 ? ' <span class="grupo-chip" style="background:#FDEAEA;color:#C62828">Se tira por el rebosadero: <b>' + st.reb.toFixed(1) + '</b> L/min</span>' : '') + (st.falla ? ' <span class="grupo-chip" style="background:#FDEAEA;color:#C62828">Sin retroalimentación: el flotador no puede cerrar</span>' : '');
    }
    function paso(min) {
      st.u = st.falla ? 1 : Math.max(0, Math.min(1, (HC - st.h) / BANDA));
      var q = QMAX * st.u - (st.h > 0 ? st.con : 0), h = st.h + q * min / CAP; st.reb = 0;
      if (h > HREB) { st.reb = (h - HREB) * CAP / min; h = HREB; }
      st.h = Math.max(0, h);
    }
    var visible = true;
    function bucle() { if (st.corre && visible) { for (var k = 0; k < 4; k++) paso(0.05); pinta(); } }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[es.length - 1].isIntersecting; }).observe(svg);
    conI.addEventListener('input', function () { st.con = +conI.value; $('#tq-con-v').textContent = conI.value; paso(0); pinta(); });
    function ponPlay() { play.innerHTML = st.corre ? '<i class="bi bi-pause-fill" aria-hidden="true"></i> Pausa' : '<i class="bi bi-play-fill" aria-hidden="true"></i> Continuar'; svg.classList.toggle('tq-quieto', !st.corre); }
    play.addEventListener('click', function () { st.corre = !st.corre; ponPlay(); });
    $('#tq-vaciar').addEventListener('click', function () { st.h = 0.15; paso(0); pinta(); });
    $('#tq-falla').addEventListener('change', function (e) { st.falla = e.target.checked; paso(0); pinta(); });
    paso(0); pinta(); ponPlay(); setInterval(bucle, 100);
  }
  C.pagina('CIB1-U1-T07', function () {
    tinacoLab();
    X.ejemplo({
      raiz: '#ej-tinaco', id: 'CIB1-U1-T07-tinaco', propuesta: { cap: '1100', ini: '300', ent: '20', con: '8', corte: '90' },
      validar: function (d) { if (!['cap', 'ini', 'ent', 'con', 'corte'].every(function (k) { return d[k] !== '' && isFinite(+d[k]) && +d[k] >= 0; })) return 'Escribe números no negativos en todas las casillas.'; if (+d.ini > +d.cap) return 'El nivel inicial no puede superar la capacidad.'; if (+d.ent <= 0) return 'La entrada debe ser positiva.'; if (+d.corte < 10 || +d.corte > 100) return 'El corte debe estar entre 10 y 100 %.'; return null; },
      preparar: simTinaco,
      resumen: function (s) { return 'Nivel de corte: ' + X.fmt(s.lim, 1) + ' L. ' + (s.tCorte !== null ? 'El flotador cierra por primera vez en el minuto ' + s.tCorte + '.' : 'En 120 minutos el flotador no llega a cerrar.'); },
      pasos: function (s) {
        var d = s.d, neto = +d.ent - +d.con, tt = neto > 0 ? (s.lim - +d.ini) / neto : null;
        return [['1. Definir', 'Sistema: tinaco de una casa. Objetivo: predecir el nivel de agua y cuándo actúa el flotador.'],
          ['2. Identificar', 'Entradas: agua de la red (' + d.ent + ' L/min). Salida: consumo (' + d.con + ' L/min). Control: flotador. Ambiente: la red y la casa.'],
          ['3. Relacionar', 'Si el nivel es menor que el corte, la válvula está abierta: el nivel cambia ' + M('(' + d.ent + '-' + d.con + ')') + ' L/min; si no, solo baja ' + d.con + ' L/min.'],
          ['4. Representar', MD('N_{t+1}=N_t+' + d.ent + '\\,u_t-' + d.con + ',\\quad u_t=\\begin{cases}1 & N_t<' + X.fmt(s.lim, 1) + '\\\\0 & N_t\\ge ' + X.fmt(s.lim, 1) + '\\end{cases}')],
          ['5. Simular', tt !== null && tt >= 0 ? 'Tiempo hasta el corte: ' + MD('t=\\dfrac{' + X.fmt(s.lim, 1) + '-' + d.ini + '}{' + neto + '}\\approx ' + X.fmt(tt, 2) + '\\text{ min}') + ' Después el nivel oscila cerca del corte: el flotador abre y cierra.' : 'La entrada no supera al consumo: el nivel no sube y el tinaco se vacía.'],
          ['6. Validar y ajustar', 'Se compara con mediciones reales (por ejemplo, marcar el nivel cada 10 min). Si no coinciden, se revisan los supuestos: caudal constante, consumo constante, flotador ideal.']];
      },
      dibujar: function (s, i, raiz) { C.grafica($('svg', raiz), [{ pts: s.pts, color: '#1565C0' }], { x0: 0, x1: 120, y0: 0, y1: s.cap, xl: 't (min)', yl: 'Nivel (L)', ref: { y: s.lim, et: 'corte del flotador' } }); }
    });
    var f = $('#mi-modelo'), sv = $('#mm-svg');
    function dib() { var v = function (n) { return $('[name="' + n + '"]', f).value; }; C.sistemaSVG(sv, { id: 'mm', ambiente: v('s'), entradas: v('e').split(',').map(function (x) { return x.trim(); }).filter(Boolean), proceso: v('p'), salidas: v('o').split(',').map(function (x) { return x.trim(); }).filter(Boolean), retro: v('r') }); }
    f.addEventListener('submit', function (e) { e.preventDefault(); dib(); }); dib();
    var ET = ['Definir el sistema y el objetivo', 'Identificar entradas, salidas, proceso y ambiente', 'Relacionar las variables', 'Representar con diagramas o ecuaciones', 'Simular', 'Validar y ajustar'];
    var gOrd = function () { var k = R.int(0, ET.length - 2); return X.opcion('En el desarrollo de un modelo, ¿qué etapa sigue después de «' + ET[k] + '»?', ET[k + 1], ET.filter(function (x, j) { return j !== k + 1 && j !== k; }), [['Etapas', '<ol class="mb-0">' + ET.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>']], { tag: 'etapas' }); };
    var gTi = function () { var e = R.pick([15, 20, 25, 30]), c = R.pick([5, 8, 10]), ini = R.int(1, 5) * 100, lim = ini + (e - c) * R.int(10, 40); return { enun: 'Un tinaco tiene ' + ini + ' L. Entran ' + e + ' L/min y se consumen ' + c + ' L/min. ¿En cuántos minutos llega a ' + lim + ' L, donde el flotador cierra?', campos: [{ et: 't (min) =', v: (lim - ini) / (e - c) }], resp: [['Cambio neto', MD(e + '-' + c + '=' + (e - c) + '\\text{ L/min}')], ['Tiempo', MD('t=\\dfrac{' + lim + '-' + ini + '}{' + (e - c) + '}=' + ((lim - ini) / (e - c)) + '\\text{ min}')]], tag: 'simulación' }; };
    var gSu = C.preg([
      { p: 'En el modelo del tinaco, «el caudal de entrada es constante» es…', ok: 'un supuesto del modelo', no: ['una salida', 'el objetivo', 'una perturbación'], r: 'Los supuestos simplifican la realidad y deben declararse.' },
      { p: 'Si las predicciones del modelo no coinciden con las mediciones reales, se debe…', ok: 'revisar los supuestos y ajustar el modelo', no: ['cambiar los datos medidos', 'eliminar el modelo sin revisarlo', 'ignorar las mediciones'], r: 'La validación compara el modelo con la realidad.' },
      { p: 'El flotador de un tinaco funciona como un control de…', ok: 'lazo cerrado', no: ['lazo abierto', 'retroalimentación positiva', 'sistema aislado'], r: 'Mide el nivel (salida) y cierra la válvula al llegar a la marca.' }
    ], 'características');
    banco([gOrd, gTi, gSu]);
  });
})();
