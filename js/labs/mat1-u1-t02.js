/* LABORATORIOS Y EJERCICIOS · MAT1-U1-T02 (1.2 Representaciones de un número racional y conversión entre sus equivalencias)
   Ejemplos interactivos: se guardan en localStorage (README §11.1).
   Ejercicios (#banco-ejercicios): NO se guardan (README §11.1). */
(function () {
  'use strict';
  var R = Util.reduceMotion;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, at, txt) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (txt != null) e.textContent = txt;
    return e;
  }

  var AZ = '#1565C0', VE = '#2E7D32', NAR = '#EF6C00', GUINDA = '#880E4F', ROJO = '#C62828', ORO = '#C9A227', AZU = '#002663';
  function aviso(msg, txt) { msg.className = 'lab-msg tarjeta tarjeta--alerta'; msg.textContent = txt; }
  function okMsg(msg, txt) { msg.className = 'lab-msg tarjeta tarjeta--ej'; msg.textContent = txt; }
  function sinAviso(msg) { msg.className = 'lab-msg'; msg.textContent = ''; }

  /* ---------- Utilidades aritméticas exactas ---------- */
  function mcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function simplificar(p, q) {
    if (q < 0) { p = -p; q = -q; }
    if (p === 0) return { p: 0, q: 1, g: q };
    var g = mcd(p, q);
    return { p: p / g, q: q / g, g: g };
  }
  function divLarga(p, q) {
    var neg = p < 0, a = Math.abs(p), ent = Math.floor(a / q), r = a % q, filas = [], vistos = {}, ini = -1;
    while (r !== 0 && filas.length < 18) {
      if (vistos[r] !== undefined) { ini = vistos[r]; break; }
      vistos[r] = filas.length;
      var d = r * 10, c = Math.floor(d / q), nr = d % q;
      filas.push({ r: r, d: d, c: c, nr: nr });
      r = nr;
    }
    var cif = filas.map(function (f) { return f.c; }).join('');
    return {
      neg: neg && p !== 0, ent: ent, r0: a % q, filas: filas, ini: ini,
      pre: ini < 0 ? cif : cif.slice(0, ini),
      per: ini < 0 ? '' : cif.slice(ini),
      finito: ini < 0 && r === 0
    };
  }
  function decTex(D) {
    var s = (D.neg ? '-' : '') + D.ent;
    if (!D.filas.length) return s;
    return s + '.' + D.pre + (D.per ? '\\overline{' + D.per + '}' : '');
  }
  function decTxt(D) {
    var s = (D.neg ? '−' : '') + D.ent;
    if (!D.filas.length) return s;
    return s + '.' + D.pre + (D.per ? D.per + '…' : '');
  }
  function fracTex(p, q) {
    if (q === 1) return String(p);
    return (p < 0 ? '-' : '') + '\\dfrac{' + Math.abs(p) + '}{' + q + '}';
  }
  function pctTex(p, q) {
    var D = divLarga(p * 100, q);
    return decTex(D) + '\\%';
  }
  function pctTxt(p, q) {
    var v = (p / q) * 100;
    return (+v.toFixed(2)) + ' %';
  }
  function parseDecStr(raw) {
    var s = String(raw || '').trim().replace(',', '.');
    if (!s) return { error: 'Escribe un número decimal (por ejemplo 0.35 o 0.(3)).' };
    var neg = false;
    if (s[0] === '-' || s[0] === '−') { neg = true; s = s.slice(1); }
    else if (s[0] === '+') { s = s.slice(1); }
    var m = s.match(/^(\d+)(?:\.(\d*)(?:\((\d+)\))?)?$/);
    if (!m || (m[2] === '' && !m[3])) {
      return { error: 'Formato no válido. Usa punto decimal (ej. 0.35) o paréntesis para el periodo (ej. 0.(3) o 0.1(6)).' };
    }
    var ent = parseInt(m[1], 10), pre = m[2] || '', per = m[3] || '';
    if (pre.length + per.length > 6) return { error: 'Usa como máximo 6 cifras decimales en total para mostrar los pasos con claridad.' };
    if (!per) {
      var den = Math.pow(10, pre.length);
      var num = ent * den + (pre ? parseInt(pre, 10) : 0);
      if (neg) num = -num;
      var sim = simplificar(num, den);
      return { p: sim.p, q: sim.q, rawP: num, rawQ: den, ent: ent, pre: pre, per: '', neg: neg && num !== 0 };
    }
    var k = pre.length, mLen = per.length;
    var powK = Math.pow(10, k), powKM = Math.pow(10, k + mLen);
    var A = parseInt(String(ent) + pre + per, 10);
    var B = parseInt(String(ent) + pre, 10) || 0;
    var numP = A - B, denP = powKM - powK;
    if (neg) numP = -numP;
    var simP = simplificar(numP, denP);
    return { p: simP.p, q: simP.q, rawP: numP, rawQ: denP, ent: ent, pre: pre, per: per, neg: neg && numP !== 0, A: A, B: B, powK: powK, powKM: powKM };
  }
  function parsePctStr(raw) {
    var s = String(raw || '').trim().replace('%', '').replace(',', '.');
    var v = Number(s);
    if (!s || isNaN(v) || v < 0 || v > 500) return { error: 'Escribe un porcentaje entre 0 y 500 (por ejemplo 35, 62.5 o 125).' };
    var parts = s.split('.');
    var decLen = parts[1] ? parts[1].length : 0;
    if (decLen > 3) return { error: 'Usa como máximo 3 decimales en el porcentaje.' };
    var factor = Math.pow(10, decLen);
    var num = Math.round(v * factor), den = 100 * factor;
    var sim = simplificar(num, den);
    return { v: v, p: sim.p, q: sim.q, rawP: num, rawQ: den };
  }

  /* Dibujo compartido de recta numérica [0, U] */
  function dibujarRecta(svgGrupo, x0, x1, y, U, q, p, etiquetas) {
    svgGrupo.innerHTML = '';
    var ancho = x1 - x0;
    svgGrupo.appendChild(el('line', { x1: x0, y1: y, x2: x1 + 14, y2: y, stroke: AZU, 'stroke-width': 2.5 }));
    svgGrupo.appendChild(el('polygon', { points: (x1 + 16) + ',' + y + ' ' + (x1 + 6) + ',' + (y - 5) + ' ' + (x1 + 6) + ',' + (y + 5), fill: AZU }));
    if (q <= 16) {
      for (var j = 0; j <= U * q; j++) {
        var xj = x0 + (j / (U * q)) * ancho, esEnt = j % q === 0;
        svgGrupo.appendChild(el('line', { x1: xj, y1: y - (esEnt ? 10 : 5), x2: xj, y2: y + (esEnt ? 10 : 5), stroke: AZU, 'stroke-width': esEnt ? 2.2 : 1 }));
        if (esEnt) svgGrupo.appendChild(el('text', { x: xj, y: y + 28, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: AZU }, j / q));
      }
    } else {
      for (var u = 0; u <= U; u++) {
        var xu = x0 + (u / U) * ancho;
        svgGrupo.appendChild(el('line', { x1: xu, y1: y - 10, x2: xu, y2: y + 10, stroke: AZU, 'stroke-width': 2.2 }));
        svgGrupo.appendChild(el('text', { x: xu, y: y + 28, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: AZU }, u));
      }
    }
    var xp = x0 + ((p / q) / U) * ancho;
    svgGrupo.appendChild(el('line', { x1: x0, y1: y, x2: xp, y2: y, stroke: VE, 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0.45 }));
    var pt = el('circle', { cx: xp, cy: y, r: 9, fill: ORO, stroke: AZU, 'stroke-width': 2.5 });
    if (!R) pt.classList.add('cl-punto');
    svgGrupo.appendChild(pt);
    if (etiquetas && etiquetas.length) {
      etiquetas.forEach(function (t, idx) {
        var yy = y - 18 - idx * 20;
        svgGrupo.appendChild(el('text', { x: Math.max(x0 + 28, Math.min(x1 - 28, xp)), y: yy, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 800, fill: t.col || GUINDA }, t.txt));
      });
    }
  }

  /* Cuadrícula 10x10 de porcentaje */
  function dibujarGrid100(svgGrupo, gx, gy, size, pctVal) {
    svgGrupo.innerHTML = '';
    var cell = size / 10, llenas = Math.min(100, Math.floor(pctVal + 1e-9)), frac = Math.max(0, Math.min(1, pctVal - llenas));
    svgGrupo.appendChild(el('rect', { x: gx - 2, y: gy - 2, width: size + 4, height: size + 4, rx: 4, fill: '#fff', stroke: AZU, 'stroke-width': 1.5 }));
    for (var row = 0; row < 10; row++) {
      for (var col = 0; col < 10; col++) {
        var idx = row * 10 + col;
        var x = gx + col * cell, y = gy + row * cell;
        var lleno = idx < llenas;
        svgGrupo.appendChild(el('rect', {
          x: x + 0.7, y: y + 0.7, width: cell - 1.4, height: cell - 1.4, rx: 1.5,
          fill: lleno ? '#90CAF9' : '#F8FAFC', stroke: '#CBD5E1', 'stroke-width': 0.8
        }));
        if (!lleno && idx === llenas && frac > 0.02) {
          svgGrupo.appendChild(el('rect', {
            x: x + 0.7, y: y + 0.7, width: (cell - 1.4) * frac, height: cell - 1.4, rx: 1, fill: NAR
          }));
        }
      }
    }
  }

  /* ---------- 1. Visor sincronizado de las 4 representaciones ---------- */
  function labVisor() {
    var raiz = $('#lab-visor'); if (!raiz) return;
    var ID = 'MAT1-U1-T02-EJ01', PROP = { p: 3, q: 4 };
    var fp = $('#vis-p', raiz), fq = $('#vis-q', raiz), msg = $('.lab-msg', raiz);
    var outFrac = $('[data-out="frac"]', raiz), outFracN = $('[data-out="frac-nota"]', raiz);
    var outDec = $('[data-out="dec"]', raiz), outDecN = $('[data-out="dec-nota"]', raiz);
    var outPct = $('[data-out="pct"]', raiz), outPctN = $('[data-out="pct-nota"]', raiz);
    var outRV = $('[data-out="recta-val"]', raiz);
    var svgArea = $('[data-svg="area"]', raiz), svgRecta = $('[data-svg="recta"]', raiz);
    var st = Util.ejemplo.leer(ID) || PROP;
    fp.value = st.p; fq.value = st.q;

    function pintar(p, q) {
      var sim = simplificar(p, q), D = divLarga(p, q), DP = divLarga(p * 100, q);
      var ent = Math.floor(p / q), res = p % q;
      var fracStr = fracTex(p, q) + (sim.g > 1 ? ' = ' + fracTex(sim.p, sim.q) : '');
      outFrac.setAttribute('data-tex', fracStr);
      outFracN.textContent = p === 0 ? 'Cero unidades' : p < q ? 'Fracción propia (< 1)' : (res === 0 ? 'Equivale a ' + ent + ' entero' + (ent > 1 ? 's' : '') : 'Impropia (' + ent + ' entero ' + res + '/' + q + ')');

      outDec.setAttribute('data-tex', decTex(D));
      outDecN.textContent = !D.filas.length ? 'Entero exacto' : D.finito ? 'Decimal sin periodo (finito)' : 'Decimal periódico (periodo ' + D.per + ')';

      outPct.setAttribute('data-tex', decTex(DP) + '\\%');
      outPctN.textContent = (p / q > 1) ? 'Mayor que 100 % (supera 1 unidad)' : 'De cada 100 partes iguales';

      outRV.setAttribute('data-tex', fracTex(sim.p, sim.q) + ' = ' + decTex(D));
      Util.tex(raiz);

      /* SVG 1: barra dividida en q + cuadrícula 100 */
      svgArea.innerHTML = '';
      var U = Math.max(1, Math.ceil((p || 1) / q));
      var bx0 = 20, bw = 370 / U;
      svgArea.appendChild(el('text', { x: bx0, y: 26, 'font-size': 15, 'font-weight': 700, fill: AZU }, 'Partes de la unidad (q = ' + q + ')'));
      for (var u = 0; u < U; u++) {
        var ux = bx0 + u * bw;
        for (var j = 0; j < q; j++) {
          var idx = u * q + j, llena = idx < p;
          svgArea.appendChild(el('rect', {
            x: ux + (j * (bw - 6) / q), y: 42, width: Math.max(4, (bw - 6) / q - 1.5), height: 48, rx: 3,
            fill: llena ? '#A5D6A7' : '#F8FAFC', stroke: llena ? VE : '#94A3B8', 'stroke-width': 1.5
          }));
        }
        svgArea.appendChild(el('rect', { x: ux, y: 42, width: bw - 6, height: 48, rx: 4, fill: 'none', stroke: AZU, 'stroke-width': 2 }));
        svgArea.appendChild(el('text', { x: ux + (bw - 6) / 2, y: 112, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: '#475569' }, 'Unidad ' + (u + 1)));
      }
      var pctNum = (p / q) * 100;
      svgArea.appendChild(el('text', { x: 430, y: 26, 'font-size': 15, 'font-weight': 700, fill: NAR }, pctNum > 100 ? '100 % + resto' : 'Cuadrícula 10×10 (%)'));
      var gGrid = el('g', {});
      svgArea.appendChild(gGrid);
      dibujarGrid100(gGrid, 430, 38, 150, pctNum);
      if (pctNum > 100) {
        svgArea.appendChild(el('text', { x: 505, y: 204, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: GUINDA }, 'Llena 100 % y sobra ' + (+(pctNum - 100).toFixed(2)) + ' %'));
      }

      /* SVG 2: recta numérica */
      svgRecta.innerHTML = '';
      var gR = el('g', {});
      svgRecta.appendChild(gR);
      dibujarRecta(gR, 35, 595, 135, U, q, p, [
        { txt: p + '/' + q, col: VE },
        { txt: decTxt(D), col: AZ },
        { txt: pctTxt(p, q), col: NAR }
      ]);
      svgRecta.appendChild(el('text', { x: 35, y: 30, 'font-size': 15, 'font-weight': 700, fill: AZU }, 'Mismo punto en la recta numérica [0, ' + U + ']'));
    }

    function aplicar(p, q) {
      if (!Number.isInteger(p) || !Number.isInteger(q) || q < 1 || q > 12 || p < 0 || p > 24) {
        aviso(msg, 'Usa enteros: numerador p de 0 a 24 y denominador q de 1 a 12.');
        return;
      }
      if (p / q > 3) {
        aviso(msg, 'Mantén p/q menor o igual a 3 enteros para verlo completo en el dibujo.');
        return;
      }
      sinAviso(msg);
      Util.ejemplo.guardar(ID, { p: p, q: q });
      pintar(p, q);
    }

    $('form', raiz).addEventListener('submit', function (e) { e.preventDefault(); aplicar(+fp.value, +fq.value); });
    raiz.querySelectorAll('[data-visor]').forEach(function (b) {
      b.addEventListener('click', function () {
        var pts = b.getAttribute('data-visor').split('/');
        fp.value = +pts[0]; fq.value = +pts[1];
        aplicar(+pts[0], +pts[1]);
      });
    });
    $('[data-accion="restablecer"]', raiz).addEventListener('click', function () {
      fp.value = PROP.p; fq.value = PROP.q; Util.ejemplo.borrar(ID); sinAviso(msg); pintar(PROP.p, PROP.q);
    });
    pintar(st.p, st.q);
  }

  /* ---------- 2. Aprendizaje 7: Explora parte de un todo interactivo ---------- */
  function labTodo() {
    var raiz = $('#lab-todo'); if (!raiz) return;
    var ID = 'MAT1-U1-T02-EJ02', PROP = { p: 5, q: 8, forma: 'barra' };
    var fp = $('#todo-p', raiz), fq = $('#todo-q', raiz), msg = $('.lab-msg', raiz), svg = $('svg', raiz), reps = $('.sub-reps', raiz);
    var gFig = $('[data-g="fig"]', svg), gRec = $('[data-g="recta"]', svg);
    var st = Util.ejemplo.leer(ID) || PROP;
    var estado = { p: st.p, q: st.q, forma: st.forma === 'circulo' ? 'circulo' : 'barra' };
    fp.value = estado.p; fq.value = estado.q;

    function syncBtns() {
      raiz.querySelectorAll('[data-forma]').forEach(function (b) {
        var on = b.getAttribute('data-forma') === estado.forma;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }

    function pintarPiezas() {
      gFig.innerHTML = '';
      var p = estado.p, q = estado.q, U = Math.max(1, Math.min(3, Math.ceil(Math.max(p, 1) / q)));
      if (estado.forma === 'barra') {
        var totalW = 580, gap = 14, uw = (totalW - gap * (U - 1)) / U, x0 = 30;
        for (var u = 0; u < U; u++) {
          var ux = x0 + u * (uw + gap), pw = uw / q;
          for (var j = 0; j < q; j++) {
            var idx = u * q + j + 1, on = idx <= p;
            var rect = el('rect', {
              x: ux + j * pw + 1, y: 24, width: Math.max(4, pw - 2), height: 64, rx: 4,
              fill: on ? '#82E0AA' : '#F8FAFC', stroke: on ? VE : '#94A3B8', 'stroke-width': 1.8,
              class: 'pieza-todo', 'data-idx': idx, tabindex: 0, role: 'button',
              'aria-label': 'Seleccionar ' + idx + ' de ' + q
            });
            gFig.appendChild(rect);
          }
          gFig.appendChild(el('text', { x: ux + uw / 2, y: 108, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: '#475569' }, 'Entero ' + (u + 1)));
        }
      } else {
        var r = 46, cy = 62, esp = 600 / U;
        for (var cu = 0; cu < U; cu++) {
          var cx = 20 + esp * cu + esp / 2;
          if (q === 1) {
            var on1 = (cu + 1) <= p;
            gFig.appendChild(el('circle', {
              cx: cx, cy: cy, r: r, fill: on1 ? '#82E0AA' : '#F8FAFC', stroke: on1 ? VE : '#94A3B8', 'stroke-width': 2,
              class: 'pieza-todo', 'data-idx': cu + 1, tabindex: 0, role: 'button', 'aria-label': 'Seleccionar ' + (cu + 1)
            }));
          } else {
            for (var s = 0; s < q; s++) {
              var idxS = cu * q + s + 1, onS = idxS <= p;
              var a0 = -Math.PI / 2 + (2 * Math.PI * s) / q;
              var a1 = -Math.PI / 2 + (2 * Math.PI * (s + 1)) / q;
              var xA = cx + r * Math.cos(a0), yA = cy + r * Math.sin(a0);
              var xB = cx + r * Math.cos(a1), yB = cy + r * Math.sin(a1);
              var large = (2 * Math.PI / q) > Math.PI ? 1 : 0;
              var dPath = 'M' + cx + ',' + cy + ' L' + xA.toFixed(2) + ',' + yA.toFixed(2) + ' A' + r + ',' + r + ' 0 ' + large + ',1 ' + xB.toFixed(2) + ',' + yB.toFixed(2) + ' Z';
              gFig.appendChild(el('path', {
                d: dPath, fill: onS ? '#82E0AA' : '#F8FAFC', stroke: onS ? VE : '#64748B', 'stroke-width': 1.5,
                class: 'pieza-todo', 'data-idx': idxS, tabindex: 0, role: 'button',
                'aria-label': 'Seleccionar ' + idxS + ' de ' + q
              }));
            }
          }
          gFig.appendChild(el('text', { x: cx, y: 122, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: '#475569' }, 'Entero ' + (cu + 1)));
        }
      }
      dibujarRecta(gRec, 30, 595, 200, U, q, p, [{ txt: p + '/' + q, col: GUINDA }]);

      var sim = simplificar(p, q), D = divLarga(p, q), DP = divLarga(p * 100, q);
      var cajas = [
        ['Fracción', fracTex(p, q)],
        ['Decimal', decTex(D)],
        ['Porcentaje', decTex(DP) + '\\%']
      ];
      if (sim.g > 1 && p > 0) cajas.splice(1, 0, ['Simplificada', fracTex(sim.p, sim.q)]);
      if (p > q && p % q !== 0) cajas.push(['Mixto', Math.floor(p / q) + '\\tfrac{' + (p % q) + '}{' + q + '}']);
      reps.innerHTML = '<div class="sub-reps__g">' + cajas.map(function (c, i) {
        return '<div class="sub-rep" style="--i:' + i + '"><span>' + c[0] + '</span><b data-tex="' + c[1] + '"></b></div>';
      }).join('') + '</div>';
      Util.tex(reps);
    }

    function actualizar(p, q) {
      if (!Number.isInteger(p) || !Number.isInteger(q) || q < 1 || q > 12 || p < 0 || p > 3 * q) {
        aviso(msg, 'Elige q entre 1 y 12, y p entre 0 y ' + (3 * (q >= 1 && q <= 12 ? q : 12)) + ' (hasta 3 enteros).');
        return;
      }
      sinAviso(msg);
      estado.p = p; estado.q = q;
      fp.value = p; fq.value = q;
      Util.ejemplo.guardar(ID, estado);
      pintarPiezas();
    }

    gFig.addEventListener('click', function (e) {
      var pieza = e.target.closest('.pieza-todo'); if (!pieza) return;
      var idx = +pieza.getAttribute('data-idx');
      actualizar(idx === estado.p ? idx - 1 : idx, estado.q);
    });
    gFig.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var pieza = e.target.closest('.pieza-todo'); if (!pieza) return;
      e.preventDefault();
      var idx = +pieza.getAttribute('data-idx');
      actualizar(idx === estado.p ? idx - 1 : idx, estado.q);
    });
    fp.addEventListener('change', function () { actualizar(+fp.value, +fq.value); });
    fq.addEventListener('change', function () {
      var qn = +fq.value;
      if (Number.isInteger(qn) && qn >= 1 && qn <= 12) actualizar(Math.min(+fp.value, 3 * qn), qn);
      else actualizar(+fp.value, qn);
    });
    raiz.querySelectorAll('[data-forma]').forEach(function (b) {
      b.addEventListener('click', function () {
        estado.forma = b.getAttribute('data-forma');
        syncBtns(); Util.ejemplo.guardar(ID, estado); pintarPiezas();
      });
    });
    $('[data-accion="restablecer"]', raiz).addEventListener('click', function () {
      estado = { p: PROP.p, q: PROP.q, forma: PROP.forma };
      fp.value = PROP.p; fq.value = PROP.q;
      Util.ejemplo.borrar(ID); sinAviso(msg); syncBtns(); pintarPiezas();
    });
    syncBtns(); pintarPiezas();
  }

  /* ---------- 3. Aprendizaje 7: Ejemplo paso a paso en contexto ---------- */
  function labEj7() {
    var raiz = $('#lab-ej7'); if (!raiz) return;
    var ID = 'MAT1-U1-T02-EJ03', PROP = { parte: 28, total: 40 };
    var fP = $('#ej7-parte', raiz), fT = $('#ej7-total', raiz), msg = $('.lab-msg', raiz), ol = $('.pasos ol', raiz), svg = $('svg', raiz);
    var gB = $('[data-g="barra"]', svg), gR = $('[data-g="recta"]', svg), datos = null;
    var st = Util.ejemplo.leer(ID) || PROP;
    fP.value = st.parte; fT.value = st.total;

    function dibujar(step) {
      gB.innerHTML = ''; gR.innerHTML = '';
      var x0 = 35, W = 560, frac = datos.parte / datos.total;
      gB.appendChild(el('rect', { x: x0, y: 26, width: W, height: 34, rx: 6, fill: '#F8FAFC', stroke: AZU, 'stroke-width': 2 }));
      gB.appendChild(el('text', { x: x0, y: 18, 'font-size': 14, 'font-weight': 700, fill: AZU }, 'Total encuestado: ' + datos.total + ' (100 %)'));
      if (step >= 1) {
        var r = el('rect', { x: x0, y: 26, width: W * frac, height: 34, rx: 6, fill: '#82E0AA', stroke: VE, 'stroke-width': 2 });
        if (!R && step === 1) r.classList.add('svg-in');
        gB.appendChild(r);
        gB.appendChild(el('text', { x: x0 + (W * frac) / 2, y: 49, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 800, fill: '#1B5E20' }, datos.parte + ' / ' + datos.total));
      }
      if (step >= 4) {
        gB.appendChild(el('text', { x: x0 + W, y: 18, 'text-anchor': 'end', 'font-size': 15, 'font-weight': 800, fill: GUINDA }, pctTxt(datos.sim.p, datos.sim.q)));
      }
      if (step >= 5) {
        dibujarRecta(gR, x0, x0 + W, 138, 1, datos.sim.q <= 12 ? datos.sim.q : 10, datos.sim.q <= 12 ? datos.sim.p : frac * 10, [
          { txt: datos.sim.p + '/' + datos.sim.q + ' = ' + decTxt(datos.D) + ' = ' + pctTxt(datos.sim.p, datos.sim.q), col: GUINDA }
        ]);
      }
    }

    var pasos = new Util.Pasos($('.pasos', raiz), {
      alPaso: function (i) { if (datos) dibujar(i); },
      pausa: function () { return 2000; }
    });

    function construirPasos() {
      var d = datos, s = d.sim, D = d.D, DP = d.DP;
      ol.innerHTML =
        '<li class="paso"><span class="paso__regla">Datos</span><div>Parte observada: <span class="c-x">' + d.parte + '</span> estudiantes. Total del grupo: <span class="c-par">' + d.total + '</span>.</div></li>' +
        '<li class="paso"><span class="paso__regla">Fracción parte / todo</span><div>Se escribe la parte en el numerador y el total en el denominador:<div data-tex="\\dfrac{\\color{#1565C0}{' + d.parte + '}}{\\color{#EF6C00}{' + d.total + '}}" data-display></div></div></li>' +
        '<li class="paso"><span class="paso__regla">Simplificar (MCD)</span><div>' + (s.g > 1 ? 'El máximo común divisor de ' + d.parte + ' y ' + d.total + ' es <b>' + s.g + '</b>. Se dividen ambos términos:<div data-tex="\\dfrac{' + d.parte + ' \\div ' + s.g + '}{' + d.total + ' \\div ' + s.g + '} = \\color{#2E7D32}{' + fracTex(s.p, s.q) + '}" data-display></div>' : 'No tienen divisores comunes mayores que 1; la fracción ya es irreducible:<div data-tex="\\color{#2E7D32}{' + fracTex(s.p, s.q) + '}" data-display></div>') + '</div></li>' +
        '<li class="paso"><span class="paso__regla">A decimal</span><div>Se divide el numerador entre el denominador (<span data-tex="' + s.p + ' \\div ' + s.q + '"></span>):<div data-tex="' + fracTex(s.p, s.q) + ' = \\color{#1565C0}{' + decTex(D) + '}" data-display></div></div></li>' +
        '<li class="paso"><span class="paso__regla">A porcentaje</span><div>Se multiplica el decimal por 100 para expresarlo por cada 100:<div data-tex="(' + decTex(D) + ') \\times 100\\% = \\color{#880E4F}{' + decTex(DP) + '\\%}" data-display></div></div></li>' +
        '<li class="paso"><span class="paso__regla">Recta y conclusión</span><div class="tarjeta tarjeta--ej">Las representaciones <span class="c-y" data-tex="' + fracTex(s.p, s.q) + '"></span>, <span class="c-x" data-tex="' + decTex(D) + '"></span> y <span class="c-sol" data-tex="' + decTex(DP) + '\\%"></span> señalan exactamente el mismo punto entre 0 y 1 en la recta numérica.</div></li>';
      Util.tex(ol);
    }

    function calcular() {
      var P = +fP.value, T = +fT.value;
      if (fP.value === '' || fT.value === '' || !Number.isInteger(P) || !Number.isInteger(T)) {
        aviso(msg, 'Escribe números enteros en la parte y en el total.'); return false;
      }
      if (T < 1 || T > 500 || P < 0 || P > T) {
        aviso(msg, 'El total debe ir de 1 a 500 y la parte entre 0 y el total (' + (T >= 1 ? T : 500) + ').'); return false;
      }
      sinAviso(msg);
      var sim = simplificar(P, T);
      datos = { parte: P, total: T, sim: sim, D: divLarga(sim.p, sim.q), DP: divLarga(sim.p * 100, sim.q) };
      Util.ejemplo.guardar(ID, { parte: P, total: T });
      construirPasos(); pasos.reiniciar(); dibujar(-1); return true;
    }
    $('form', raiz).addEventListener('submit', function (e) { e.preventDefault(); if (calcular()) pasos.reproducir(); });
    $('[data-accion="restablecer"]', raiz).addEventListener('click', function () {
      fP.value = PROP.parte; fT.value = PROP.total; Util.ejemplo.borrar(ID); calcular();
    });
    calcular();
  }

  /* ---------- 4. Aprendizaje 8: Conversor paso a paso ---------- */
  function labConv() {
    var raiz = $('#lab-conv'); if (!raiz) return;
    var ID = 'MAT1-U1-T02-EJ04', PROP = { modo: 'dec', val: '0.35' };
    var msg = $('.lab-msg', raiz), resumen = $('.conv-resumen', raiz), ol = $('.pasos ol', raiz), svg = $('svg', raiz);
    var gGrid = $('[data-g="grid"]', svg), gRec = $('[data-g="recta"]', svg);
    var fp = $('#conv-p', raiz), fq = $('#conv-q', raiz), fdec = $('#conv-dec', raiz), fpct = $('#conv-pct', raiz);
    var st = Util.ejemplo.leer(ID) || PROP;
    var modo = st.modo || 'dec', actual = null;

    function cambiarModo(m) {
      modo = m;
      raiz.querySelectorAll('[data-modo]').forEach(function (b) {
        var on = b.getAttribute('data-modo') === m;
        b.classList.toggle('on', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      raiz.querySelectorAll('.conv-in').forEach(function (g) {
        g.hidden = g.getAttribute('data-grupo') !== m;
      });
    }

    function pintarResumen(sim, D, DP) {
      resumen.innerHTML =
        '<div class="sub-reps__g">' +
        '<div class="sub-rep" style="--i:0"><span>Fracción irreducible</span><b data-tex="' + fracTex(sim.p, sim.q) + '"></b></div>' +
        '<div class="sub-rep" style="--i:1"><span>Decimal</span><b data-tex="' + decTex(D) + '"></b></div>' +
        '<div class="sub-rep" style="--i:2"><span>Porcentaje</span><b data-tex="' + decTex(DP) + '\\%"></b></div>' +
        '</div>';
      Util.tex(resumen);
    }

    function dibujarSVG(step) {
      if (!actual) return;
      gGrid.innerHTML = ''; gRec.innerHTML = '';
      var pctVal = Math.max(0, (actual.sim.p / actual.sim.q) * 100);
      dibujarGrid100(gGrid, 24, 20, 120, step >= 1 ? pctVal : 0);
      gGrid.appendChild(el('text', { x: 84, y: 154, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: '#475569' }, '100 partes = 1 unidad'));
      var U = Math.max(1, Math.ceil(Math.max(0.1, actual.sim.p / actual.sim.q)));
      dibujarRecta(gRec, 180, 610, 95, U, actual.sim.q <= 12 ? actual.sim.q : 10, actual.sim.q <= 12 ? actual.sim.p : (actual.sim.p / actual.sim.q) * 10, step >= 2 ? [
        { txt: actual.sim.p + '/' + actual.sim.q + ' = ' + decTxt(actual.D), col: GUINDA }
      ] : []);
    }

    var pasos = new Util.Pasos($('.pasos', raiz), {
      alPaso: function (i) { dibujarSVG(i); },
      pausa: function () { return 2100; }
    });

    function calcular(repro) {
      sinAviso(msg);
      var html = '', sim, D, DP, valGuardar;
      if (modo === 'frac') {
        var p = +fp.value, q = +fq.value;
        if (fp.value === '' || fq.value === '' || !Number.isInteger(p) || !Number.isInteger(q) || q < 1 || q > 100 || p < 0 || p > 500) {
          return aviso(msg, 'Usa enteros: numerador de 0 a 500 y denominador de 1 a 100.');
        }
        sim = simplificar(p, q); D = divLarga(sim.p, sim.q); DP = divLarga(sim.p * 100, sim.q);
        valGuardar = p + '/' + q;
        html =
          '<li class="paso"><span class="paso__regla">Datos</span><div>Fracción inicial: <span class="c-par" data-tex="' + fracTex(p, q) + '"></span>.</div></li>' +
          '<li class="paso"><span class="paso__regla">Simplificar</span><div>' + (sim.g > 1 ? 'Dividiendo entre ' + sim.g + ': <span data-tex="' + fracTex(p, q) + ' = ' + fracTex(sim.p, sim.q) + '"></span>.' : 'La fracción ya está simplificada.') + '</div></li>' +
          '<li class="paso"><span class="paso__regla">Dividir p ÷ q</span><div>Se divide <span data-tex="' + sim.p + ' \\div ' + sim.q + '"></span>:<div data-tex="' + fracTex(sim.p, sim.q) + ' = \\color{#1565C0}{' + decTex(D) + '}" data-display></div></div></li>' +
          '<li class="paso"><span class="paso__regla">A porcentaje</span><div>Se multiplica el decimal por 100:<div data-tex="(' + decTex(D) + ') \\times 100\\% = \\color{#880E4F}{' + decTex(DP) + '\\%}" data-display></div></div></li>' +
          '<li class="paso"><span class="paso__regla">Conclusión</span><div class="tarjeta tarjeta--ej">Equivalencia completa: <span data-tex="' + fracTex(sim.p, sim.q) + ' = ' + decTex(D) + ' = ' + decTex(DP) + '\\%"></span>.</div></li>';
      } else if (modo === 'dec') {
        var decRes = parseDecStr(fdec.value);
        if (decRes.error) return aviso(msg, decRes.error);
        if (decRes.neg) return aviso(msg, 'En este conversor prueba decimales mayores o iguales que 0 (ej. 0.35, 0.(3), 1.25).');
        sim = { p: decRes.p, q: decRes.q }; D = divLarga(sim.p, sim.q); DP = divLarga(sim.p * 100, sim.q);
        valGuardar = fdec.value.trim();
        if (!decRes.per) {
          var g0 = mcd(decRes.rawP, decRes.rawQ);
          html =
            '<li class="paso"><span class="paso__regla">Datos</span><div>Decimal finito: <span class="c-par" data-tex="' + decTex(D) + '"></span>.</div></li>' +
            '<li class="paso"><span class="paso__regla">Valor posicional</span><div>Tiene ' + decRes.pre.length + ' cifra(s) decimal(es), así que se escribe sobre ' + decRes.rawQ + ':<div data-tex="' + decTex(D) + ' = \\dfrac{' + decRes.rawP + '}{' + decRes.rawQ + '}" data-display></div></div></li>' +
            '<li class="paso"><span class="paso__regla">Simplificar</span><div>' + (g0 > 1 ? 'El MCD de ' + decRes.rawP + ' y ' + decRes.rawQ + ' es <b>' + g0 + '</b>:<div data-tex="\\dfrac{' + decRes.rawP + ' \\div ' + g0 + '}{' + decRes.rawQ + ' \\div ' + g0 + '} = \\color{#2E7D32}{' + fracTex(sim.p, sim.q) + '}" data-display></div>' : 'Ya es irreducible: <span data-tex="\\color{#2E7D32}{' + fracTex(sim.p, sim.q) + '}"></span>.') + '</div></li>' +
            '<li class="paso"><span class="paso__regla">A porcentaje</span><div>Se recorre el punto 2 lugares a la derecha (× 100):<div data-tex="' + decTex(D) + ' \\times 100\\% = \\color{#880E4F}{' + decTex(DP) + '\\%}" data-display></div></div></li>' +
            '<li class="paso"><span class="paso__regla">Conclusión</span><div class="tarjeta tarjeta--ej">Equivalencia: <span data-tex="' + decTex(D) + ' = ' + fracTex(sim.p, sim.q) + ' = ' + decTex(DP) + '\\%"></span>.</div></li>';
        } else {
          var g1 = mcd(decRes.rawP, decRes.rawQ);
          html =
            '<li class="paso"><span class="paso__regla">Datos</span><div>Decimal periódico: <span class="c-par" data-tex="x = ' + decTex(D) + '"></span>.</div></li>' +
            '<li class="paso"><span class="paso__regla">Alinear el periodo</span><div>Se multiplica por <span data-tex="' + decRes.powKM + '"></span> y por <span data-tex="' + decRes.powK + '"></span> para que la parte periódica quede alineada después del punto:<div data-tex="' + decRes.powKM + 'x = ' + decRes.A + '.\\overline{' + decRes.per + '} \\qquad ' + decRes.powK + 'x = ' + decRes.B + '.\\overline{' + decRes.per + '}" data-display></div></div></li>' +
            '<li class="paso"><span class="paso__regla">Restar</span><div>Al restar se cancela la parte infinita periódica:<div data-tex="(' + decRes.powKM + ' - ' + decRes.powK + ')x = ' + decRes.A + ' - ' + decRes.B + ' \\;\\Longrightarrow\\; ' + decRes.rawQ + 'x = ' + decRes.rawP + '" data-display></div></div></li>' +
            '<li class="paso"><span class="paso__regla">Despejar y simplificar</span><div><div data-tex="x = \\dfrac{' + decRes.rawP + '}{' + decRes.rawQ + '}' + (g1 > 1 ? ' = \\color{#2E7D32}{' + fracTex(sim.p, sim.q) + '}' : '') + '" data-display></div></div></li>' +
            '<li class="paso"><span class="paso__regla">A porcentaje</span><div><div data-tex="(' + decTex(D) + ') \\times 100\\% = \\color{#880E4F}{' + decTex(DP) + '\\%}" data-display></div></div></li>' +
            '<li class="paso"><span class="paso__regla">Conclusión</span><div class="tarjeta tarjeta--ej">Equivalencia: <span data-tex="' + decTex(D) + ' = ' + fracTex(sim.p, sim.q) + ' = ' + decTex(DP) + '\\%"></span>.</div></li>';
        }
      } else {
        var pctRes = parsePctStr(fpct.value);
        if (pctRes.error) return aviso(msg, pctRes.error);
        sim = { p: pctRes.p, q: pctRes.q }; D = divLarga(sim.p, sim.q); DP = divLarga(sim.p * 100, sim.q);
        valGuardar = fpct.value.trim();
        var gp = mcd(pctRes.rawP, pctRes.rawQ);
        html =
          '<li class="paso"><span class="paso__regla">Datos</span><div>Porcentaje inicial: <span class="c-par" data-tex="' + decTex(DP) + '\\%"></span>.</div></li>' +
          '<li class="paso"><span class="paso__regla">Sobre 100</span><div>Por definición, el símbolo % significa «entre 100»:<div data-tex="' + decTex(DP) + '\\% = \\dfrac{' + pctRes.v + '}{100}" data-display></div></div></li>' +
          '<li class="paso"><span class="paso__regla">A decimal</span><div>Dividir entre 100 recorre el punto 2 lugares a la izquierda:<div data-tex="\\dfrac{' + pctRes.v + '}{100} = \\color{#1565C0}{' + decTex(D) + '}" data-display></div></div></li>' +
          '<li class="paso"><span class="paso__regla">A fracción</span><div>' + (pctRes.rawQ !== 100 ? 'Multiplicamos numerador y denominador para quitar decimales (' + pctRes.rawP + '/' + pctRes.rawQ + ') y ' : '') + (gp > 1 ? 'simplificamos entre <b>' + gp + '</b>:<div data-tex="\\dfrac{' + pctRes.rawP + '}{' + pctRes.rawQ + '} = \\color{#2E7D32}{' + fracTex(sim.p, sim.q) + '}" data-display></div>' : 'la fracción ya es irreducible: <span data-tex="\\color{#2E7D32}{' + fracTex(sim.p, sim.q) + '}"></span>.') + '</div></li>' +
          '<li class="paso"><span class="paso__regla">Conclusión</span><div class="tarjeta tarjeta--ej">Equivalencia: <span data-tex="' + decTex(DP) + '\\% = ' + decTex(D) + ' = ' + fracTex(sim.p, sim.q) + '"></span>.</div></li>';
      }

      actual = { sim: sim, D: D, DP: DP };
      Util.ejemplo.guardar(ID, { modo: modo, val: valGuardar });
      pintarResumen(sim, D, DP);
      ol.innerHTML = html;
      Util.tex(ol);
      pasos.reiniciar();
      dibujarSVG(0);
      if (repro) pasos.reproducir();
    }

    raiz.querySelectorAll('[data-modo]').forEach(function (b) {
      b.addEventListener('click', function () { cambiarModo(b.getAttribute('data-modo')); sinAviso(msg); });
    });
    raiz.querySelectorAll('[data-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var parts = b.getAttribute('data-preset').split(':');
        cambiarModo(parts[0]);
        if (parts[0] === 'frac') { var pq = parts[1].split('/'); fp.value = pq[0]; fq.value = pq[1]; }
        if (parts[0] === 'dec') fdec.value = parts[1];
        if (parts[0] === 'pct') fpct.value = parts[1];
        calcular(true);
      });
    });
    $('form', raiz).addEventListener('submit', function (e) { e.preventDefault(); calcular(true); });
    $('[data-accion="restablecer"]', raiz).addEventListener('click', function () {
      cambiarModo(PROP.modo); fdec.value = PROP.val; Util.ejemplo.borrar(ID); calcular(false);
    });

    cambiarModo(modo);
    if (st.val) {
      if (modo === 'frac' && st.val.indexOf('/') > 0) { var pq0 = st.val.split('/'); fp.value = pq0[0]; fq.value = pq0[1]; }
      if (modo === 'dec') fdec.value = st.val;
      if (modo === 'pct') fpct.value = st.val;
    }
    calcular(false);
  }

  /* ---------- 5. Laboratorio: equivalencias en la recta numérica ---------- */
  function labRectaEq() {
    var raiz = $('#lab-recta-eq'); if (!raiz) return;
    var ID = 'MAT1-U1-T02-EJ05';
    var RETOS = [
      { tex: '\\dfrac{3}{4}', v: 0.75, eq: '3/4 = 0.75 = 75 %' },
      { tex: '40\\%', v: 0.40, eq: '2/5 = 0.40 = 40 %' },
      { tex: '0.25', v: 0.25, eq: '1/4 = 0.25 = 25 %' },
      { tex: '\\dfrac{3}{5}', v: 0.60, eq: '3/5 = 0.60 = 60 %' },
      { tex: '85\\%', v: 0.85, eq: '17/20 = 0.85 = 85 %' },
      { tex: '0.5', v: 0.50, eq: '1/2 = 0.50 = 50 %' }
    ];
    var st = Util.ejemplo.leer(ID) || { idx: 0, pos: 50 };
    var idx = Number.isInteger(st.idx) && RETOS[st.idx] ? st.idx : 0;
    var pos = Number.isInteger(st.pos) ? st.pos : 50;
    var outObj = $('[data-out="objetivo"]', raiz), rng = $('#req-rango', raiz), outVal = $('#req-val', raiz), svg = $('svg', raiz), msg = $('.lab-msg', raiz);
    rng.value = pos;

    function pintar() {
      var r = RETOS[idx], vActual = pos / 100;
      outObj.setAttribute('data-tex', r.tex);
      Util.tex(outObj.parentNode);
      var sim = simplificar(pos, 100);
      outVal.textContent = vActual.toFixed(2) + ' (' + pos + ' % · ' + sim.p + '/' + sim.q + ')';

      svg.innerHTML = '';
      var x0 = 35, x1 = 605, y = 100, W = x1 - x0;
      svg.appendChild(el('line', { x1: x0, y1: y, x2: x1, y2: y, stroke: AZU, 'stroke-width': 3 }));
      for (var t = 0; t <= 10; t++) {
        var xt = x0 + (t / 10) * W;
        svg.appendChild(el('line', { x1: xt, y1: y - 9, x2: xt, y2: y + 9, stroke: AZU, 'stroke-width': t % 5 === 0 ? 2.5 : 1.3 }));
        svg.appendChild(el('text', { x: xt, y: y + 28, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: AZU }, (t / 10).toFixed(1)));
        svg.appendChild(el('text', { x: xt, y: y + 46, 'text-anchor': 'middle', 'font-size': 11, fill: '#475569' }, (t * 10) + '%'));
      }
      var xPos = x0 + vActual * W;
      var acierto = Math.abs(vActual - r.v) < 0.005;
      svg.appendChild(el('line', { x1: x0, y1: y, x2: xPos, y2: y, stroke: acierto ? VE : AZ, 'stroke-width': 7, 'stroke-linecap': 'round', opacity: 0.45 }));
      svg.appendChild(el('circle', { cx: xPos, cy: y, r: 10, fill: acierto ? VE : ORO, stroke: AZU, 'stroke-width': 2.5 }));
      svg.appendChild(el('text', { x: xPos, y: y - 18, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 800, fill: acierto ? VE : GUINDA }, vActual.toFixed(2) + ' = ' + pos + ' %'));

      if (acierto) okMsg(msg, '¡Exacto! En la recta numérica coinciden: ' + r.eq + '.');
      else sinAviso(msg);
    }

    rng.addEventListener('input', function () {
      pos = +rng.value;
      Util.ejemplo.guardar(ID, { idx: idx, pos: pos });
      pintar();
    });
    $('[data-accion="nuevo"]', raiz).addEventListener('click', function () {
      idx = (idx + 1) % RETOS.length;
      pos = 50; rng.value = pos;
      Util.ejemplo.guardar(ID, { idx: idx, pos: pos });
      pintar();
    });
    $('[data-accion="restablecer"]', raiz).addEventListener('click', function () {
      idx = 0; pos = 50; rng.value = pos; Util.ejemplo.borrar(ID); pintar();
    });
    pintar();
  }

  /* ---------- 6. Banco de ejercicios (SIN guardar en localStorage) ---------- */
  function bancoEjercicios() {
    var raiz = $('#banco-ejercicios'); if (!raiz) return;
    function eqNum(val, esperado) {
      var v = parseFloat(String(val || '').replace(',', '.').replace('%', '').trim());
      return !isNaN(v) && Math.abs(v - esperado) < 1e-4;
    }

    var VERIF = {
      pr1: function (c) {
        var d = $('#pr1-dec', c).value, p = $('#pr1-pct', c).value;
        if (!d.trim() || !p.trim()) return { ok: false, txt: 'Completa el decimal y el porcentaje antes de comprobar.' };
        if (eqNum(d, 0.72) && eqNum(p, 72)) return { ok: true, txt: '¡Correcto! 18/25 = 72/100 = 0.72 = 72 %.' };
        return { ok: false, txt: 'Revisa la división 18 ÷ 25 (o amplifica multiplicando por 4 para llevar el denominador a 100).' };
      },
      pr2: function (c) {
        var p = +$('#pr2-p', c).value, q = +$('#pr2-q', c).value;
        if (!$('#pr2-p', c).value || !$('#pr2-q', c).value) return { ok: false, txt: 'Escribe el numerador p y el denominador q.' };
        if (p === 2 && q === 3) return { ok: true, txt: '¡Correcto! 0.666… equivale a la fracción irreducible 2/3.' };
        if (p * 3 === 2 * q && q > 0) return { ok: false, txt: 'Es equivalente, pero aún se puede simplificar: divide numerador y denominador entre ' + mcd(p, q) + '.' };
        return { ok: false, txt: 'Recuerda: como se repite 1 cifra, usa 10x − x = 6 y despeja x.' };
      },
      pr3: function (c) {
        var d = $('#pr3-dec', c).value, p = +$('#pr3-p', c).value, q = +$('#pr3-q', c).value;
        if (!d.trim() || !$('#pr3-p', c).value || !$('#pr3-q', c).value) return { ok: false, txt: 'Completa el decimal, el numerador y el denominador.' };
        if (eqNum(d, 0.125) && p === 1 && q === 8) return { ok: true, txt: '¡Correcto! 12.5 % = 0.125 = 1/8.' };
        if (eqNum(d, 0.125) && p * 8 === q && q > 0) return { ok: false, txt: 'El decimal es correcto, pero falta simplificar la fracción a su mínima expresión.' };
        return { ok: false, txt: 'Divide 12.5 entre 100 para el decimal y simplifica 125/1000 para la fracción.' };
      },
      pr4: function (c) {
        var v = $('#pr4-sel', c).value;
        if (!v) return { ok: false, txt: 'Elige una de las tres opciones.' };
        if (v === '65%') return { ok: true, txt: '¡Correcto! 3/5 = 0.60, 0.62 = 0.62 y 65 % = 0.65 (el mayor).' };
        return { ok: false, txt: 'Convierte los tres números a decimal para compararlos en la misma escala.' };
      },
      pr5: function (c) {
        var p = +$('#pr5-p', c).value, q = +$('#pr5-q', c).value, pct = $('#pr5-pct', c).value;
        if (!$('#pr5-p', c).value || !$('#pr5-q', c).value || !pct.trim()) return { ok: false, txt: 'Completa la fracción simplificada y el porcentaje.' };
        if (p === 3 && q === 4 && eqNum(pct, 75)) return { ok: true, txt: '¡Correcto! 6/8 se simplifica a 3/4 y equivale al 75 %.' };
        if (p * 4 === 3 * q && q > 0 && eqNum(pct, 75)) return { ok: false, txt: 'El porcentaje es correcto, pero simplifica 6/8 dividiendo entre 2.' };
        return { ok: false, txt: 'Cuenta 6 partes de 8 (6/8), simplifica entre 2 y multiplica por 100 %.' };
      }
    };

    raiz.querySelectorAll('.ej-card').forEach(function (card) {
      var id = card.getAttribute('data-ej'), msg = $('.lab-msg', card), btnResp = $('.btn-resp', card), resp = $('.ej-resp', card);
      btnResp.addEventListener('click', function () {
        var abierto = btnResp.getAttribute('aria-expanded') === 'true';
        var nuevo = !abierto;
        btnResp.setAttribute('aria-expanded', nuevo ? 'true' : 'false');
        btnResp.setAttribute('aria-label', (nuevo ? 'Ocultar' : 'Mostrar') + ' respuesta del ejercicio ' + id.replace('pr', ''));
        btnResp.setAttribute('title', nuevo ? 'Ocultar respuesta' : 'Mostrar respuesta');
        var ico = $('i', btnResp);
        if (ico) ico.className = nuevo ? 'bi bi-eye-slash' : 'bi bi-eye';
        resp.hidden = !nuevo;
        if (nuevo) Util.tex(resp);
      });
      $('[data-accion="comprobar"]', card).addEventListener('click', function () {
        var res = VERIF[id](card);
        if (res.ok) okMsg(msg, res.txt);
        else aviso(msg, res.txt);
      });
      $('[data-accion="reiniciar"]', card).addEventListener('click', function () {
        card.querySelectorAll('input').forEach(function (inp) { inp.value = ''; });
        card.querySelectorAll('select').forEach(function (sel) { sel.value = ''; });
        sinAviso(msg);
      });
    });
  }

  /* ---------- 1b. Elemento visual e interactivo del círculo y barra (estilo labFrac) ---------- */
  function labCirculo() {
    var raiz = $('#lab-circulo'); if (!raiz) return;
    var ID = 'MAT1-U1-T02-EJ06', PROP = { p: 3, q: 4 };
    var sp = $('#circ-p', raiz), sq = $('#circ-q', raiz), outP = $('#circ-p-out', raiz), outQ = $('#circ-q-out', raiz),
      svg = $('[data-svg="pie"]', raiz), grid = $('.mini-grid', raiz), porque = $('.tbl-porque', raiz);

    var st = Util.ejemplo.leer(ID);
    var curP = (st && Number.isInteger(st.p) && st.p >= 0 && st.p <= 24) ? st.p : PROP.p;
    var curQ = (st && Number.isInteger(st.q) && st.q >= 1 && st.q <= 12) ? st.q : PROP.q;

    function pfTex(n) {
      var f = [], x = n;
      for (var p = 2; p * p <= x; p++) while (x % p === 0) { f.push(p); x /= p; }
      if (x > 1) f.push(x);
      var c = {}; f.forEach(function (k) { c[k] = (c[k] || 0) + 1; });
      return Object.keys(c).map(function (k) { return c[k] > 1 ? k + '^{' + c[k] + '}' : k; }).join('\\cdot ') || '1';
    }

    function tipoDec(D) {
      if (!D.filas.length) return 'entero exacto';
      return D.finito ? 'finito' : 'periódico';
    }

    function guardar() { Util.ejemplo.guardar(ID, { p: curP, q: curQ }); }

    function pintarSVG(n, d) {
      svg.innerHTML = '';
      var wholes = Math.max(1, Math.ceil(n / d)), r = 68;
      for (var w = 0; w < Math.min(wholes, 3); w++) {
        var cx = 85 + w * 150, cy = 96;
        for (var k = 0; k < d; k++) {
          var idx = w * d + k + 1, a1 = -Math.PI / 2 + 2 * Math.PI * k / d, a2 = a1 + 2 * Math.PI / d, on = idx <= n;
          var path = d === 1
            ? 'M' + (cx - r) + ',' + cy + 'a' + r + ',' + r + ' 0 1 0 ' + (2 * r) + ',0a' + r + ',' + r + ' 0 1 0 ' + (-2 * r) + ',0'
            : 'M' + cx + ',' + cy + 'L' + (cx + r * Math.cos(a1)).toFixed(2) + ',' + (cy + r * Math.sin(a1)).toFixed(2) +
              'A' + r + ',' + r + ' 0 0 1 ' + (cx + r * Math.cos(a2)).toFixed(2) + ',' + (cy + r * Math.sin(a2)).toFixed(2) + 'Z';
          svg.appendChild(el('path', {
            d: path, fill: on ? '#2E7D32' : '#FFFFFF', 'fill-opacity': on ? 0.78 : 1,
            stroke: AZU, 'stroke-width': 1.5, class: 'pie-slice pieza-todo',
            'data-idx': idx, tabindex: 0, role: 'button', 'aria-label': 'Seleccionar ' + idx + ' de ' + d
          }));
        }
      }
      if (wholes > 3) svg.appendChild(el('text', { x: 472, y: 102, 'font-size': 28, fill: AZU }, '…'));
      var bx = 30, bw = 460, by = 186;
      svg.appendChild(el('rect', { x: bx, y: by, width: bw, height: 20, rx: 3, fill: '#FFFFFF', stroke: AZU, 'stroke-width': 1.5 }));
      svg.appendChild(el('rect', { x: bx, y: by, width: Math.min(1, n / d) * bw, height: 20, rx: 2, fill: '#2E7D32', 'fill-opacity': 0.78 }));
      for (var j = 1; j < d; j++) {
        var xj = bx + bw * j / d;
        svg.appendChild(el('line', { x1: xj, y1: by, x2: xj, y2: by + 20, stroke: AZU, 'stroke-width': 1.2 }));
      }
    }

    function pintar() {
      sp.value = curP; sq.value = curQ;
      outP.textContent = curP; outQ.textContent = curQ;
      pintarSVG(curP, curQ);

      var sim = simplificar(curP, curQ), D = divLarga(sim.p, sim.q), DP = divLarga(sim.p * 100, sim.q);
      var fracStr = fracTex(curP, curQ) + (sim.p !== curP ? ' = ' + fracTex(sim.p, sim.q) : '');
      grid.innerHTML =
        '<div class="cell cell--frac"><small>Fracción</small><span class="sym" data-tex="' + fracStr + '"></span></div>' +
        '<div class="cell cell--dec"><small>Decimal</small><span class="sym" data-tex="' + decTex(D) + '"></span><small>' + tipoDec(D) + '</small></div>' +
        '<div class="cell cell--pct"><small>Porcentaje</small><span class="sym" data-tex="' + decTex(DP) + '\\%"></span></div>';

      if (sim.q === 1) {
        porque.innerHTML = 'Al simplificar, el denominador queda en <b>1</b>: representa un entero exacto (' + sim.p + ').';
      } else if (!D.finito) {
        porque.innerHTML = 'El denominador reducido <b>' + sim.q + '</b> tiene factores primos distintos de 2 y 5 (<span data-tex="' + pfTex(sim.q) + '"></span>), por eso el decimal es <b>periódico</b>.';
      } else {
        porque.innerHTML = 'El denominador reducido <b>' + sim.q + '</b> solo tiene factores 2 y 5 (<span data-tex="' + pfTex(sim.q) + '"></span>), por eso el decimal es <b>finito</b>.';
      }
      Util.tex(raiz);
    }

    function elegirPorcion(idx) {
      curP = (idx === curP) ? idx - 1 : idx;
      guardar(); pintar();
    }

    svg.addEventListener('click', function (e) {
      var p = e.target.closest('.pie-slice[data-idx]'); if (!p) return;
      elegirPorcion(+p.getAttribute('data-idx'));
    });
    svg.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var p = e.target.closest('.pie-slice[data-idx]'); if (!p) return;
      e.preventDefault();
      elegirPorcion(+p.getAttribute('data-idx'));
    });

    sp.addEventListener('input', function () { curP = +sp.value; guardar(); pintar(); });
    sq.addEventListener('input', function () { curQ = +sq.value; guardar(); pintar(); });

    $('[data-accion="restablecer"]', raiz).addEventListener('click', function () {
      curP = PROP.p; curQ = PROP.q; Util.ejemplo.borrar(ID); pintar();
    });

    pintar();
  }

  document.addEventListener('tema:listo', function () {
    labVisor();
    labCirculo();
    labTodo();
    labEj7();
    labConv();
    labRectaEq();
    bancoEjercicios();
  });
})();
