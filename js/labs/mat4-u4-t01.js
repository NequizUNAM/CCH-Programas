/* LABORATORIOS · MAT4-U4-T01 (4.1 Situaciones o fenómenos de variación periódica) · Aprendizaje 1.
   Galería de fenómenos (lab, animación), desplazamiento f(x + T) (lab), ¿los datos son periódicos? (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, $$ = X.$$, R = X.R, f = X.fmt, el = X.el, COL = X.COL;
  var MOR = '#6A1B9A', TAU = 2 * Math.PI, LUZ = '10.98, 11.28, 11.75, 12.32, 12.84, 13.22, 13.29, 13.01, 12.53, 11.98, 11.44, 11.05';

  /* horas de luz con las ecuaciones de NOAA («General Solar Position Calculations»): d día del año, lat en grados */
  function decl(d) { var g = TAU / 365 * (d - 1); return 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g); }
  function luz(d, lat) { var L = lat * Math.PI / 180, de = decl(d), c = Math.cos(90.833 * Math.PI / 180) / (Math.cos(L) * Math.cos(de)) - Math.tan(L) * Math.tan(de); if (c <= -1) return 24; if (c >= 1) return 0; return 2 * Math.acos(c) * 180 / Math.PI / 15; }
  var fecha = function (d) { var D = new Date(2025, 0, Math.floor(d)); return D.getDate() + ' de ' + ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'][D.getMonth()]; };

  /* ---------- Dibujos de cada fenómeno (panel izquierdo, 0–220) ---------- */
  function dibLuna(svg, t) {
    var cx = 110, cy = 128, Rr = 68, ph = TAU * t / 29.53, c = Math.cos(ph), rx = Math.abs(c) * Rr, crece = (ph % TAU) < Math.PI;
    el('rect', { x: 14, y: 22, width: 192, height: 214, rx: 14, fill: '#0f172a' }, svg);
    el('circle', { cx: cx, cy: cy, r: Rr, fill: '#334155' }, svg);
    var d = crece ? 'M' + cx + ',' + (cy - Rr) + ' A' + Rr + ',' + Rr + ' 0 0 1 ' + cx + ',' + (cy + Rr) + ' A' + rx + ',' + Rr + ' 0 0 ' + (c > 0 ? 0 : 1) + ' ' + cx + ',' + (cy - Rr)
                  : 'M' + cx + ',' + (cy - Rr) + ' A' + Rr + ',' + Rr + ' 0 0 0 ' + cx + ',' + (cy + Rr) + ' A' + rx + ',' + Rr + ' 0 0 ' + (c > 0 ? 1 : 0) + ' ' + cx + ',' + (cy - Rr);
    el('path', { d: d, fill: '#FDE68A' }, svg);
    var u = ((t / 29.53) % 1 + 1) % 1, nom = u < 0.06 || u > 0.94 ? 'Luna nueva' : Math.abs(u - 0.25) < 0.06 ? 'Cuarto creciente' : Math.abs(u - 0.5) < 0.06 ? 'Luna llena' : Math.abs(u - 0.75) < 0.06 ? 'Cuarto menguante' : (u < 0.5 ? 'Creciente' : 'Menguante');
    el('text', { x: cx, y: 218, 'text-anchor': 'middle', class: 'mx-tick', 'font-weight': 700, fill: '#f8fafc', text: nom }, svg);
    el('text', { x: cx, y: 262, 'text-anchor': 'middle', class: 'mx-lbl', text: 'Día ' + f(t, 1) + ' (desde luna nueva)' }, svg);
  }
  function dibLuz(svg, t) {
    var d = Math.floor(t % 365) + 1, H = luz(d, 19.43), x0 = 20, w = 180, y = 110, k = w / 24, a = 12 - H / 2;
    el('rect', { x: x0, y: y, width: w, height: 34, rx: 6, fill: '#1e3a8a' }, svg);
    el('rect', { x: x0 + a * k, y: y, width: H * k, height: 34, fill: '#FDE68A' }, svg);
    [0, 6, 12, 18, 24].forEach(function (h) { el('text', { x: x0 + h * k, y: y + 52, 'text-anchor': 'middle', class: 'mx-tick', text: h + ' h' }, svg); });
    el('circle', { cx: x0 + 12 * k, cy: y - 34, r: 18, fill: '#F59E0B' }, svg);
    el('text', { x: 110, y: 40, 'text-anchor': 'middle', class: 'mx-lbl', text: fecha(d) }, svg);
    el('text', { x: 110, y: 200, 'text-anchor': 'middle', class: 'mx-lbl', fill: '#B45309', text: f(H, 2) + ' h de luz' }, svg);
    el('text', { x: 110, y: 222, 'text-anchor': 'middle', class: 'mx-tick', text: 'Ciudad de México (≈ 19.4° N)' }, svg);
  }
  function dibRueda(svg, t) {
    var cx = 110, cy = 112, Rr = 80, a = TAU * t / 12, s = 20;
    el('line', { x1: 10, x2: 210, y1: cy + 5 * s, y2: cy + 5 * s, stroke: '#64748b', 'stroke-width': 3 }, svg);
    el('polygon', { points: (cx - 30) + ',' + (cy + 5 * s) + ' ' + cx + ',' + cy + ' ' + (cx + 30) + ',' + (cy + 5 * s), fill: 'none', stroke: '#94a3b8', 'stroke-width': 3 }, svg);
    el('circle', { cx: cx, cy: cy, r: Rr, fill: 'none', stroke: '#475569', 'stroke-width': 3 }, svg);
    for (var i = 0; i < 8; i++) { var b = a + i * Math.PI / 4; el('line', { x1: cx, y1: cy, x2: cx + Rr * Math.sin(b), y2: cy + Rr * Math.cos(b), stroke: '#cbd5e1', 'stroke-width': 2 }, svg); }
    var px = cx + Rr * Math.sin(a), py = cy + Rr * Math.cos(a);
    el('line', { x1: px, y1: py, x2: px, y2: cy + 5 * s, stroke: COL.y, 'stroke-width': 2, 'stroke-dasharray': '4 4' }, svg);
    el('circle', { cx: px, cy: py, r: 9, fill: COL.par, stroke: '#fff', 'stroke-width': 2 }, svg);
    el('text', { x: 110, y: 262, 'text-anchor': 'middle', class: 'mx-lbl', text: 't = ' + f(t, 1) + ' s,  h = ' + f(5 - 4 * Math.cos(a), 2) + ' m' }, svg);
  }
  function dibResorte(svg, t) {
    var x = 3 * Math.cos(Math.PI * t), yEq = 150, ym = yEq - 18 * x, top = 24, n = 12, d = 'M110,' + top;
    el('rect', { x: 50, y: top - 8, width: 120, height: 8, fill: '#64748b' }, svg);
    for (var i = 1; i <= n; i++) d += ' L' + (110 + (i === n ? 0 : (i % 2 ? 16 : -16))) + ',' + (top + (ym - 18 - top) * i / n);
    el('path', { d: d, fill: 'none', stroke: '#475569', 'stroke-width': 2.5 }, svg);
    el('line', { x1: 40, x2: 180, y1: yEq, y2: yEq, stroke: MOR, 'stroke-width': 1.6, 'stroke-dasharray': '6 5' }, svg);
    el('rect', { x: 85, y: ym - 18, width: 50, height: 36, rx: 6, fill: COL.par }, svg);
    el('text', { x: 110, y: 262, 'text-anchor': 'middle', class: 'mx-lbl', text: 't = ' + f(t, 2) + ' s,  x = ' + f(x, 2) + ' cm' }, svg);
  }
  var FEN = {
    luna: { T: 29.53, t1: 66, y0: -0.15, y1: 1.35, st: 5, ls: 10, ys: 0.25, xn: 'días', yn: 'fracción', u: 'días', fn: function (t) { return (1 - Math.cos(TAU * t / 29.53)) / 2; }, dib: dibLuna,
      txt: 'Fracción iluminada del disco lunar vista desde la Tierra (modelo simplificado de órbita circular). El ciclo dura un mes sinódico: 29.53 días en promedio (NASA).' },
    luz: { T: 365, t1: 760, y0: 10, y1: 14, st: 50, ls: 100, ys: 0.5, xn: 'día', yn: 'horas', u: 'días', fn: function (t) { return luz(Math.floor(((t % 365) + 365) % 365) + 1, 19.43); }, dib: dibLuz,
      txt: 'Horas entre el amanecer y el ocaso en la Ciudad de México durante dos años, calculadas con las ecuaciones solares de NOAA. Se repite cada año (365 días).' },
    rueda: { T: 12, t1: 30, y0: -0.5, y1: 10.5, st: 2, ls: 6, ys: 1, xn: 't (s)', yn: 'h (m)', u: 's', fn: function (t) { return 5 - 4 * Math.cos(TAU * t / 12); }, dib: dibRueda,
      txt: 'Altura de un punto de una rueda de 4 m de radio, con centro a 5 m del suelo, que da una vuelta cada 12 s (datos <i>ilustrativos</i>).' },
    resorte: { T: 2, t1: 5, y0: -4.5, y1: 4.5, st: 0.5, ls: 1, ys: 1, xn: 't (s)', yn: 'x (cm)', u: 's', fn: function (t) { return 3 * Math.cos(Math.PI * t); }, dib: dibResorte,
      txt: 'Posición de una masa que oscila en un resorte ideal: ' + M('x(t) = A\\cos(\\omega t)') + ' (OpenStax). Valores <i>ilustrativos</i>: ' + M('A = 3') + ' cm y periodo 2 s.' }
  };
  function extremos(F) { var mx = -Infinity, mn = Infinity, tm = 0; for (var i = 0; i <= 2000; i++) { var t = F.T * i / 2000, y = F.fn(t); if (y > mx + 1e-12) { mx = y; tm = t; } mn = Math.min(mn, y); } return { mx: mx, mn: mn, tm: tm }; }

  /* ---------- Lab: galería ---------- */
  function labGal() {
    var raiz = $('#lab-gal'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), cual = 'luna', an = null;
    function dibuja(t) {
      var F = FEN[cual], E = extremos(F), Dm = (E.mx + E.mn) / 2, Am = (E.mx - E.mn) / 2; X.clear(svg); svg.setAttribute('viewBox', '0 0 640 300');
      F.dib(svg, t);
      var Cc = X.cart(X.anida(svg, 220, 0, 420, 300), { W: 420, H: 300, x0: 0, x1: F.t1, y0: F.y0, y1: F.y1, step: F.st, lstep: F.ls, ystep: F.ys, lystep: F.ys * 2, xn: F.xn, yn: F.yn }); X.recorta(Cc);
      Cc.hline(Dm, { col: MOR, w: 2 });
      Cc.plot(F.fn, { from: 0, to: F.t1, col: '#e2e8f0', w: 2, n: 800 });
      if (t > 0) Cc.plot(F.fn, { from: 0, to: t, col: COL.x, n: 800 });
      var tm = E.tm; if (t >= tm + F.T || t >= F.t1 - 1e-9) {
        var yb = E.mx + (F.y1 - E.mx) * 0.45;
        Cc.seg(tm, yb, tm + F.T, yb, { col: COL.par, w: 3.5, top: true }); Cc.seg(tm, E.mx, tm, yb, { col: COL.par, w: 1.5, dash: '3 3', top: true }); Cc.seg(tm + F.T, E.mx, tm + F.T, yb, { col: COL.par, w: 1.5, dash: '3 3', top: true });
        Cc.txt(tm + F.T / 2, yb, 'T = ' + f(F.T, 2) + ' ' + F.u, { dy: -8, col: COL.par });
        Cc.seg(tm, Dm, tm, E.mx, { col: COL.res, w: 3.5, top: true }); Cc.txt(tm, (Dm + E.mx) / 2, 'A', { dx: -10, dy: 4, col: COL.res });
      }
      Cc.pt(t, F.fn(t), { col: COL.par, r: 6.5 });
    }
    function resumen() {
      var F = FEN[cual], E = extremos(F), Dm = (E.mx + E.mn) / 2, Am = (E.mx - E.mn) / 2, d = F.u === 's' ? 2 : 2;
      res.innerHTML = '<p class="mb-1">' + F.txt + '</p><ul class="mb-0"><li>Periodo: ' + M('T = ' + f(F.T, 2)) + ' ' + F.u + '; frecuencia ' + M('\\tfrac{1}{T} \\approx ' + f(1 / F.T, 4)) + ' ciclos por ' + (F.u === 's' ? 'segundo' : 'día') + '.</li>' +
        '<li>Máximo ' + M(f(E.mx, d)) + ' y mínimo ' + M(f(E.mn, d)) + ': línea media ' + M('y = ' + f(Dm, 3)) + ' y amplitud ' + M(f(Am, 3)) + '.</li></ul>';
      Util.tex(res);
    }
    $$('.sel-fen [data-e]', raiz).forEach(function (b) { b.addEventListener('click', function () { cual = b.getAttribute('data-e'); $$('.sel-fen [data-e]', raiz).forEach(function (o) { o.classList.toggle('btn-lab--sec', o !== b); o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); }); if (an) { an.stop(); an = null; } dibuja(FEN[cual].t1); resumen(); }); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); var F = FEN[cual]; an = X.anima(8000, function (t) { dibuja(F.t1 * t); }, function () { an = null; }); });
    dibuja(FEN[cual].t1); resumen();
  }

  /* ---------- Lab: f(x + T) ---------- */
  var FORMAS = {
    ola: { P: 4, y0: -2.4, y1: 2.4, fn: function (x) { return 1.2 * Math.sin(Math.PI * x / 2) + 0.6 * Math.sin(Math.PI * x); } },
    sierra: { P: 3, y0: -1.6, y1: 1.6, fn: function (x) { var u = x / 3 - Math.floor(x / 3 + 1e-9); return 2 * u - 1; } },
    pulso: { P: 2.5, y0: -0.6, y1: 2.6, fn: function (x) { var u = x / 2.5 - Math.floor(x / 2.5 + 1e-9); return u < 0.2 ? 2 * Math.sin(Math.PI * u / 0.2) : 0; } },
    exp: { P: null, y0: -1.5, y1: 4, fn: function (x) { return 0.08 * Math.pow(1.35, x) - 1; } }
  };
  function labCorre() {
    var raiz = $('#lab-corre'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), sel = $('#corre-forma', raiz), S;
    function dibuja(v) {
      var F = FORMAS[sel.value], T = v.T, P = F.P, ok = P && T > 1e-9 && Math.abs(T / P - Math.round(T / P)) < 1e-9;
      var Cc = X.cart(svg, { W: 640, H: 280, x0: 0, x1: 12, y0: F.y0, y1: F.y1, step: 0.5, lstep: 1, ystep: 0.5, lystep: 1 }); X.recorta(Cc);
      if (ok) for (var k = 0; k * P < 12; k++) if (k % 2 === 0) Cc.rect(k * P, F.y0, Math.min(P, 12 - k * P), F.y1 - F.y0, { fill: 'rgba(239,108,0,.08)' });
      Cc.plot(F.fn, { col: COL.x, n: 900 });
      Cc.plot(function (x) { return F.fn(x + T); }, { col: COL.par, dash: '8 6', w: 3, n: 900, top: true });
      Cc.txt(11.6, F.y1, 'f(x)', { dy: 16, col: COL.x, anchor: 'end' }); Cc.txt(11.6, F.y1, 'f(x + T)', { dy: 34, col: COL.par, anchor: 'end' });
      var msg;
      if (T < 1e-9) msg = 'Con ' + M('T = 0') + ' no hay desplazamiento: el periodo debe ser <b>positivo</b>.';
      else if (!P) msg = 'Esta curva siempre crece: ningún desplazamiento ' + M('T > 0') + ' la deja igual. <b>No es periódica.</b>';
      else if (ok && Math.abs(T - P) < 1e-9) msg = '<b>¡Coinciden!</b> ' + M('f(x + ' + f(T) + ') = f(x)') + ' para toda ' + M('x') + ' y no hay un desplazamiento positivo menor que lo logre: el periodo es ' + M('T = ' + f(P)) + '. Las franjas marcan cada ciclo.';
      else if (ok) msg = 'También coinciden con ' + M('T = ' + f(T)) + ' (' + Math.round(T / P) + ' ciclos), pero el periodo es el <b>menor</b> desplazamiento: ' + M(f(P)) + '.';
      else msg = 'No coinciden: ' + M('f(x + ' + f(T) + ') \\ne f(x)') + '. Sigue moviendo ' + M('T') + '.';
      res.innerHTML = '<p class="mb-0">' + msg + '</p>'; Util.tex(res);
    }
    S = X.sliders($('.ctl', raiz), [['T', 'Desplazamiento T', 0, 8, 0.25, 1]], dibuja);
    sel.addEventListener('change', function () { dibuja(S.read()); });
  }

  /* ---------- EJ: ¿periódico? ---------- */
  function lee(s) { var p = String(s || '').split(/[,;\s]+/).filter(Boolean).map(function (x) { return X.parseNum(x); }); return p.some(function (x) { return x == null || !isFinite(x); }) ? null : p; }
  function buscaP(y) { for (var p = 1; 2 * p <= y.length; p++) { var ok = true; for (var i = 0; i + p < y.length; i++) if (Math.abs(y[i + p] - y[i]) > 1e-9) { ok = false; break; } if (ok) return p; } return 0; }
  function ejPer() {
    X.ejemplo({
      raiz: '#ej-per', id: 'MAT4-U4-T01-EJ01', propuesta: { ys: LUZ + ', ' + LUZ, dx: '1' },
      validar: function (v) { var y = lee(v.ys), d = X.parseNum(v.dx); if (!y || y.length < 4) return 'Escribe al menos 4 números separados por comas (usa punto decimal).'; if (y.length > 40) return 'Usa a lo más 40 datos.'; if (d == null || d <= 0) return 'La separación debe ser un número positivo.'; return null; },
      preparar: function (v) { var y = lee(v.ys), d = X.parseNum(v.dx), p = buscaP(y), mx = Math.max.apply(null, y), mn = Math.min.apply(null, y); return { y: y, d: d, p: p, mx: mx, mn: mn }; },
      resumen: function (o) { return o.p ? MD('T = ' + o.p + '\\cdot ' + f(o.d) + ' = ' + f(o.p * o.d, 4) + ',\\quad \\text{amplitud} = ' + f((o.mx - o.mn) / 2, 4) + ',\\quad y = ' + f((o.mx + o.mn) / 2, 4)) : '<p class="mb-0">Con estos datos no se observa un ciclo que se repita.</p>'; },
      pasos: function (o) {
        var st = [], n = o.y.length;
        st.push(['1. Los datos', n + ' valores tomados cada ' + M(f(o.d)) + ' unidades. Se busca un bloque que se repita igual.']);
        var pr = []; for (var p = 1; p <= (o.p || Math.floor(n / 2)) && p <= 6; p++) { var j = -1; for (var i = 0; i + p < n; i++) if (Math.abs(o.y[i + p] - o.y[i]) > 1e-9) { j = i; break; }
          pr.push('<li>Recorriendo ' + p + ' lugar' + (p > 1 ? 'es' : '') + ': ' + (j < 0 ? '<b>todos coinciden</b>.' : 'falla en el dato ' + (j + 1) + ' (' + M(f(o.y[j], 4)) + ' contra ' + M(f(o.y[j + p], 4)) + ').') + '</li>'); }
        st.push(['2. Comparar desplazamientos', '<ul class="mb-0">' + pr.join('') + '</ul>']);
        if (!o.p) {
          var dif = [], coc = []; for (var k = 1; k < n; k++) { dif.push(o.y[k] - o.y[k - 1]); coc.push(o.y[k - 1] ? o.y[k] / o.y[k - 1] : NaN); }
          var cte = function (a) { return a.every(function (x) { return isFinite(x) && Math.abs(x - a[0]) < 1e-9; }); };
          st.push(['3. Conclusión', 'Ningún bloque se repite al menos dos veces: <b>con estos datos no es periódica</b>.' + (cte(coc) ? ' Los cocientes son constantes (' + M(f(coc[0], 4)) + '): la variación es exponencial.' : cte(dif) ? ' Las diferencias son constantes: la variación es lineal.' : '')]);
          return st;
        }
        var T = o.p * o.d;
        st.push(['3. Periodo', 'El bloque de ' + o.p + ' dato' + (o.p > 1 ? 's' : '') + ' se repite: ' + M('T = ' + o.p + '\\cdot ' + f(o.d) + ' = ' + f(T, 4)) + '.']);
        st.push(['4. Línea media y amplitud', MD('y = \\frac{' + f(o.mx, 4) + ' + ' + X.par(f(o.mn, 4)) + '}{2} = ' + f((o.mx + o.mn) / 2, 4) + ',\\qquad \\text{amplitud} = \\frac{' + f(o.mx, 4) + ' - ' + X.par(f(o.mn, 4)) + '}{2} = ' + f((o.mx - o.mn) / 2, 4))]);
        st.push(['5. Frecuencia', M('\\dfrac{1}{T} = \\dfrac{1}{' + f(T, 4) + '} \\approx ' + f(1 / T, 4)) + ' ciclos por unidad.']);
        return st;
      },
      dibujar: function (o, i, rz) {
        var n = o.y.length, xs = o.y.map(function (_, k) { return k * o.d; }), lo = o.mn, hi = o.mx, pad = (hi - lo || 1) * 0.25;
        var Cc = X.cart($('svg.mx-fig', rz), { W: 640, H: 280, x0: -o.d * 0.4, x1: xs[n - 1] + o.d * 0.6, y0: lo - pad, y1: hi + pad });
        var paso = i < 0 ? 9 : i;
        if (o.p && paso >= 2) { var T = o.p * o.d; for (var k = 0; k * T < xs[n - 1]; k++) Cc.rect(k * T, Cc.o.y0, Math.min(T, xs[n - 1] - k * T), Cc.o.y1 - Cc.o.y0, { fill: k % 2 ? 'rgba(239,108,0,.12)' : 'rgba(21,101,192,.08)' }); }
        for (var j = 1; j < n; j++) Cc.seg(xs[j - 1], o.y[j - 1], xs[j], o.y[j], { col: '#94a3b8', w: 2 });
        o.y.forEach(function (y, k) { Cc.pt(xs[k], y, { col: COL.x, r: 5 }); });
        if (o.p && paso >= 3) { var D = (o.mx + o.mn) / 2; Cc.hline(D, { col: MOR, w: 2 }); var km = o.y.indexOf(o.mx); Cc.seg(xs[km], D, xs[km], o.mx, { col: COL.res, w: 3.5, top: true }); }
      }
    });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var p = R.pick([3, 4]), d = R.pick([1, 2, 0.5]), b = []; for (var i = 0; i < p; i++) b.push(R.int(-3, 6)); if (b.every(function (x) { return x === b[0]; })) b[0]++; if (p === 4 && b[0] === b[2] && b[1] === b[3]) b[1]++; var y = b.concat(b, b);
      return { enun: 'Los datos se tomaron cada ' + f(d) + ' segundos: ' + M(y.join(',\\ ')) + '. ¿Cuál es el periodo?', campos: [{ et: 'T (s)', v: p * d }], resp: [['Bloque que se repite', 'El bloque ' + M(b.join(',\\ ')) + ' tiene ' + p + ' datos: ' + M('T = ' + p + '\\cdot ' + f(d) + ' = ' + f(p * d))]] }; },
    function () { var mn = R.int(-4, 3), mx = mn + 2 * R.int(1, 5); return { enun: 'Una función periódica tiene máximo ' + M(mx) + ' y mínimo ' + M(mn) + '. Encuentra la amplitud y la línea media.', campos: [{ et: 'Amplitud', v: (mx - mn) / 2 }, { et: 'Línea media y =', v: (mx + mn) / 2 }], resp: [['Fórmulas', M('\\tfrac{' + mx + ' - ' + X.par(mn) + '}{2} = ' + (mx - mn) / 2) + ' y ' + M('\\tfrac{' + mx + ' + ' + X.par(mn) + '}{2} = ' + (mx + mn) / 2)]] }; },
    function () { var T = R.pick([0.5, 0.25, 2, 4, 0.2]); return { enun: 'Un péndulo tarda ' + f(T) + ' s en completar una oscilación. ¿Cuál es su frecuencia (oscilaciones por segundo)?', campos: [{ et: 'f', v: 1 / T }], resp: [['f = 1/T', M('f = \\tfrac{1}{' + f(T) + '} = ' + f(1 / T))]] }; },
    function () { return X.opcion('¿Cuál de estos fenómenos es periódico?', 'Las fases de la Luna', ['La masa de una muestra de carbono 14', 'El ahorro con interés compuesto', 'La temperatura de un café que se enfría', 'La población de bacterias que se duplica'], [['Se repite', 'Las fases se repiten cada mes sinódico (29.53 días en promedio). Los otros fenómenos crecen o decrecen sin repetirse.']]); },
    function () { var T = R.pick([4, 5, 6]), a = R.int(1, 3), k = R.int(2, 4), v = R.int(-5, 9); return { enun: 'Una función periódica tiene periodo ' + M('T = ' + T) + ' y ' + M('f(' + a + ') = ' + v) + '. ¿Cuánto vale ' + M('f(' + (a + k * T) + ')') + '?', campos: [{ et: 'Valor', v: v }], resp: [['f(x + kT) = f(x)', M(a + k * T + ' = ' + a + ' + ' + k + '\\cdot ' + T) + ', así que ' + M('f(' + (a + k * T) + ') = f(' + a + ') = ' + v)]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labGal, labCorre, ejPer, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
