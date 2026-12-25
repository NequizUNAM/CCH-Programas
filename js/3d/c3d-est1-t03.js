/* ==========================================================================
   C3D · Est I 1.3 «Representación gráfica» en 3D (G33 · verificación 135)
   Petición del autor (2026-12-24): «para la página u1-03-representacion-grafica.html
   agrega elementos 3D con three.js, créalos desde cero».
   Se carga después de js/3d/c3d.js. Regla de Estadística: cada figura se ve en
   2D por defecto y el interruptor «2D | 3D» la cambia.
   · Gráficas SVG de la página (barras, circular y de puntos de js/labs/est1-u1-t03.js):
     piezas propias. La barra es un prisma, el sector una rebanada de cilindro y cada
     punto una esfera; posición, tamaño y color salen del SVG, así que las cifras del
     3D son las mismas que las del 2D.
   · Histograma, polígono y ojiva (lienzo de Chart.js, #chart): escena construida desde
     cero con los mismos datos que la gráfica 2D (Chart.getChart). Las barras crecen
     una por una y después se traza el polígono u ojiva punto por punto (animación
     de llenado); las líneas de media, mediana y moda son las que dibuja el 2D
     (frecuencias.js las deja en chart.$lineas).
   ========================================================================== */
(function () {
  'use strict';
  if (!window.C3D || !window.C3D.pieza) return;
  var P = window.C3D.pieza;

  /* ---------- Piezas de las gráficas SVG ---------- */
  function mat(api, el, extra) {
    var cs = getComputedStyle(el), col = api.color(cs.fill) || [148, 163, 184, 1];
    var op = { color: api.colorT(col), roughness: 0.5, metalness: 0.05 };
    if (extra) for (var k in extra) op[k] = extra[k];
    return api.material(op);
  }
  /* Barra: prisma con el ancho y el alto de la barra 2D */
  P('svg.est-svg', 'rect.est-grow', function (el, api, T) {
    var c = api.caja; if (c.w < 0.5 || c.h < 0.5) return null;
    var d = Math.min(c.w * 0.8, api.D * 0.09);
    var m = new T.Mesh(new T.BoxGeometry(c.w, c.h, d), mat(api, el));
    m.position.copy(api.mundo(c.cx, c.cy, api.base + d / 2));
    api.huella(d);
    return m;
  });
  /* Punto de la gráfica de puntos: esfera del mismo radio */
  P('svg.est-svg', 'circle.est-dot', function (el, api, T) {
    var c = api.caja, r = Math.min(c.w, c.h) / 2; if (r < 0.3) return null;
    var m = new T.Mesh(new T.SphereGeometry(r, 20, 14), mat(api, el, { roughness: 0.35 }));
    m.position.copy(api.mundo(c.cx, c.cy, api.base + r));
    api.huella(r * 2);
    return m;
  });
  /* Sector de la gráfica circular: rebanada de cilindro con los ángulos del SVG (data-a0 y data-a1, radianes) */
  function rebanada(el, api, T, a0, a1) {
    var cx = +el.getAttribute('data-cx'), cy = +el.getAttribute('data-cy'), R = +el.getAttribute('data-r') * api.escala;
    if (!(R > 0) || !(a1 > a0)) return null;
    var sh = new T.Shape();
    if (a1 - a0 >= 2 * Math.PI - 1e-6) sh.absarc(0, 0, R, 0, 2 * Math.PI, false);
    else { sh.moveTo(0, 0); sh.absarc(0, 0, R, -a0, -a1, true); sh.lineTo(0, 0); }
    var h = R * 0.22, g = new T.ExtrudeGeometry(sh, { depth: h, bevelEnabled: true, bevelThickness: h * 0.08, bevelSize: Math.min(1.5, R * 0.015), bevelSegments: 2, curveSegments: 48 });
    var m = new T.Mesh(g, mat(api, el, { roughness: 0.45 }));
    /* sin huella: la huella es la caja del sector y haría que el sector vecino se apilara encima de ella */
    m.position.copy(api.mundo(cx, cy, api.base));
    return m;
  }
  P('svg.est-svg', 'path.est-sector', function (el, api, T) { return rebanada(el, api, T, +el.getAttribute('data-a0'), +el.getAttribute('data-a1')); });
  P('svg.est-svg', 'circle.est-sector', function (el, api, T) { return rebanada(el, api, T, 0, 2 * Math.PI); });

  /* ---------- Histograma, polígono y ojiva (Chart.js) ---------- */
  if (!window.C3D.lienzo) return;
  var W = 720, H = 360, X0 = 92, X1 = 690, YF = 214, ZH = 230, RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CB = 0.11, DB = 0.38, CL = 0.16;   /* segundos: paso entre barras, crecimiento de cada barra, paso entre puntos de la línea */
  /* La primera gráfica se crea antes de que C3D envuelva el lienzo y Chart.js sigue midiendo a .chart-box. En cuanto el lienzo
     queda dentro de .c3d__lienzo se vuelve a dibujar (el mismo aviso «change» de los controles de la gráfica, frecuencias.js). */
  (function reubica(n) {
    var cv = document.getElementById('chart'), sel = document.getElementById('g-type');
    if (cv && sel && cv.parentElement && cv.parentElement.classList.contains('c3d__lienzo')) { if (grafica()) sel.dispatchEvent(new Event('change')); return; }
    if (n < 100) setTimeout(function () { reubica(n + 1); }, 100);
  })(0);
  function grafica() { var cv = document.getElementById('chart'); return cv && window.Chart && Chart.getChart ? Chart.getChart(cv) : null; }
  function paso(max) { var raw = max / 5, mag = Math.pow(10, Math.floor(Math.log10(raw))); return [1, 2, 2.5, 5, 10].map(function (q) { return q * mag; }).filter(function (q) { return q >= raw - 1e-12; })[0]; }
  function fmt(v) { return String(parseFloat((+v).toFixed(3))); }
  function sube(u) { u = u < 0 ? 0 : u > 1 ? 1 : u; return 1 - Math.pow(1 - u, 3); }
  function libera(g) { g.traverse(function (o) { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(function (m) { if (m.map) m.map.dispose(); m.dispose(); }); }); }
  function firma(ch) {
    if (!ch) return '';
    return JSON.stringify([ch.data.labels, ch.data.datasets.map(function (d) { return [d.type, d.label, d.data]; }), (ch.$lineas || []).map(function (l) { return [l.lb, l.pos.toFixed(4)]; }),
      ch.options.scales.x.title.text, ch.options.scales.y.title.text]);
  }
  C3D.lienzo('#chart', {
    ancho: W, alto: H, el0: 30, az0: -18, fondo: '#f8fafc',
    titulo: 'Histograma y polígono de frecuencias en 3D: cada barra crece hasta su frecuencia y después se traza la línea punto por punto',
    construye: function (api) {
      var T = api.T, g = new T.Group(); api.A = { g: g, cont: null, firma: null, t0: 0 };
      /* marco invisible con la altura máxima: la cámara encuadra una sola vez y no salta mientras las barras crecen */
      var mk = new T.Mesh(new T.BoxGeometry(X1 - X0 + 60, 200, ZH + 40), api.mate('#ffffff'));
      mk.visible = false; mk.position.copy(api.mundo((X0 + X1) / 2, YF - 40, (ZH + 40) / 2)); g.add(mk);
      api.escucha(document, 'change'); api.escucha(document, 'click'); api.escucha(document, 'input');
      return g;
    },
    actualiza: function (api, ahora) {
      /* en pantallas angostas los rótulos y las líneas crecen (k) para que se lean; se rearma si cambia el ancho */
      var A = api.A, ch = grafica(), k = Math.max(1, Math.min(3, 1000 / Math.max(1, api.el.getBoundingClientRect().width))), f = firma(ch) + '|' + k.toFixed(1);
      A.k = k;
      if (f !== A.firma) { A.firma = f; arma(api, ch); A.t0 = ahora; }
      anima(api, (ahora - A.t0) / 1000);
    }
  });
  /* Arma la escena con los datos actuales de la gráfica 2D */
  function arma(api, ch) {
    var T = api.T, A = api.A;
    if (A.cont) { A.g.remove(A.cont); libera(A.cont); }
    var c = A.cont = new T.Group(); A.g.add(c); A.barras = []; A.seg = []; A.pts = []; A.vl = [];
    if (!ch) return;
    var K = A.k || 1, labels = ch.data.labels, N = labels.length, sw = (X1 - X0) / N, dep = Math.min(sw * 0.85, 64), max = 0;
    ch.data.datasets.forEach(function (d) { d.data.forEach(function (v) { if (v != null && v > max) max = v; }); });
    var st = paso(max || 1), top = Math.ceil((max || 1) / st - 1e-9) * st, z = function (v) { return v / top * ZH; }, xc = function (i) { return X0 + (i + 0.5) * sw; };
    var yW = YF - dep / 2 - 26, A3 = A.geo = { sw: sw, dep: dep, top: top, z: z, xc: xc, yW: yW };
    /* tablero, pared del fondo con su cuadrícula y eje */
    var tab = new T.Mesh(new T.BoxGeometry(X1 - X0 + 24, YF + dep / 2 + 18 - yW + 8, 4), api.mate('#e2e8f0'));
    tab.position.copy(api.mundo((X0 + X1) / 2, (yW - 8 + YF + dep / 2 + 18) / 2, -2)); c.add(tab);
    var par = new T.Mesh(new T.BoxGeometry(X1 - X0 + 24, 3, ZH + 18), api.brillo('#ffffff', { transparent: true, opacity: 0.75, roughness: 0.9 }));
    par.position.copy(api.mundo((X0 + X1) / 2, yW - 1.5, (ZH + 18) / 2)); par.userData.sinSombra = true; c.add(par);
    var mG = api.mate('#cbd5e1'), mE = api.mate('#334155');
    for (var v = 0; v <= top + 1e-9; v += st) {
      var ln = new T.Mesh(new T.BoxGeometry(X1 - X0 + 24, 1.2, v ? 1.2 : 2.4), v ? mG : mE); ln.position.copy(api.mundo((X0 + X1) / 2, yW + 1, z(v))); ln.userData.sinSombra = true; c.add(ln);
      var et = api.etiqueta(fmt(v), { tam: 12 * K, color: '#334155', ancla: 'der' }); et.position.copy(api.mundo(X0 - 16, yW + 2, z(v))); c.add(et);
    }
    var tY = api.etiqueta(ch.options.scales.y.title.text, { tam: 12 * K, negrita: true, color: '#334155', ancla: 'izq' }); tY.position.copy(api.mundo(X0 - 8, yW + 2, ZH + 14 + 12 * K)); c.add(tY);
    /* rótulos del eje x en dos renglones alternos; si aun así no caben, se muestra uno de cada «salto» (como Chart.js en 2D) */
    var tamX = 11 * K, anchoX = Math.max.apply(null, labels.map(function (lb) { return String(lb).length; })) * 0.6 * tamX + 8, salto = Math.max(1, Math.ceil(anchoX / (2 * sw)));
    labels.forEach(function (lb, i) {
      if (i % salto) return;
      var e = api.etiqueta(lb, { tam: tamX, color: '#1e293b' }); e.position.copy(api.mundo(xc(i), YF + dep / 2 + 14 + 8 * K + ((i / salto) % 2) * 16 * K, 1)); c.add(e);
    });
    var tX = api.etiqueta(ch.options.scales.x.title.text, { tam: 12 * K, negrita: true, color: '#334155' }); tX.position.copy(api.mundo((X0 + X1) / 2, YF + dep / 2 + 30 + 40 * K, 1)); c.add(tX);
    /* series: barras (prismas que crecen) y líneas (tubos que se trazan punto por punto) */
    var leyenda = [];
    ch.data.datasets.forEach(function (d) {
      if (d.type === 'bar') {
        leyenda.push(['■ ' + d.label, '#1864ab']);
        var mB = api.brillo('#74b5ec', { roughness: 0.45, metalness: 0.05 }), mBo = api.mate('#1864ab');
        d.data.forEach(function (val, i) {
          if (val == null) return;
          var b = new T.Group(); b.position.copy(api.mundo(xc(i), YF, 0)); c.add(b);
          var caja = new T.Mesh(new T.BoxGeometry(sw - 1.5, dep, 1).translate(0, 0, 0.5), mB); b.add(caja);
          var tapa = new T.Mesh(new T.BoxGeometry(sw - 1.5, dep, 1.6), mBo); tapa.userData.sinSombra = true; b.add(tapa);
          A.barras.push({ g: b, caja: caja, tapa: tapa, h: Math.max(z(val), 0.001), i: A.barras.length });
        });
      } else if (d.type === 'line') {
        leyenda.push(['● ' + d.label, '#c92a2a']);
        var mL = api.brillo('#e03131', { roughness: 0.35 }), yL = YF + dep / 2 + 6, p = [];
        d.data.forEach(function (val, i) { if (val != null) p.push(api.mundo(xc(i), yL, z(val))); });
        p.forEach(function (q, k) {
          var s = new T.Mesh(new T.SphereGeometry(6 * Math.min(K, 1.6), 18, 12), mL); s.position.copy(q); c.add(s); A.pts.push(s);
          if (k) {
            var a = p[k - 1], dir = new T.Vector3().subVectors(q, a), L = dir.length();
            var t = new T.Mesh(new T.CylinderGeometry(2.6 * Math.min(K, 1.6), 2.6 * Math.min(K, 1.6), 1, 12).translate(0, 0.5, 0), mL);
            t.position.copy(a); t.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir.normalize()); t.userData.L = L; c.add(t); A.seg.push(t);
          }
          /* poste punteado hasta el tablero para leer la altura del punto */
          var po = new T.Mesh(new T.CylinderGeometry(0.8, 0.8, 1, 6).rotateX(Math.PI / 2).translate(0, 0, 0.5), api.mate('#f1aeb5')); po.position.set(q.x, q.y, 0); po.scale.z = Math.max(q.z, 0.001); po.userData.sinSombra = true; po.userData.punto = s; c.add(po); A.pts.push(po);
        });
      }
    });
    /* media, mediana y moda: las mismas posiciones que en 2D (chart.$lineas) */
    (ch.$lineas || []).forEach(function (l, k) {
      var x = X0 + l.pos * sw, pl = new T.Mesh(new T.BoxGeometry(2, dep + 40, ZH), api.brillo(l.col, { transparent: true, opacity: 0.35, roughness: 0.6, depthWrite: false }));
      pl.position.copy(api.mundo(x, YF - 10, ZH / 2)); pl.userData.sinSombra = true; c.add(pl);
      var e = api.etiqueta(l.lb + ' ' + fmt(l.v), { tam: 12 * K, negrita: true, fondo: l.col }); e.position.copy(api.mundo(x, yW + 2, ZH + 6 + k * 22 * K)); c.add(e);
      A.vl.push(pl, e);
    });
    leyenda.forEach(function (q, k) { var e = api.etiqueta(q[0], { tam: 12 * K, negrita: true, color: q[1], ancla: 'der' }); e.position.copy(api.mundo(X1 + 10, yW + 2, ZH + 14 + 12 * K - k * 18 * K)); c.add(e); });
  }
  /* Animación de llenado: barras una por una, después la línea segmento por segmento */
  function anima(api, t) {
    var A = api.A; if (!A.cont) return;
    if (RM) t = 1e6;
    var nb = A.barras.length, fin = nb ? (nb - 1) * CB + DB : 0, sigue = false;
    A.barras.forEach(function (b) { var u = sube((t - b.i * CB) / DB); b.caja.scale.z = Math.max(b.h * u, 0.001); b.tapa.position.z = b.h * u + 0.8; b.g.visible = u > 0; if (u < 1) sigue = true; });
    var t2 = t - fin, k = 0;
    A.pts.forEach(function (o) {
      if (o.userData.punto) { o.visible = o.userData.punto.visible; return; }
      var u = sube((t2 - k * CL) / 0.22); o.visible = u > 0; o.scale.setScalar(Math.max(u, 0.001)); if (u < 1) sigue = true; k++;
    });
    A.seg.forEach(function (s, j) { var u = (t2 - j * CL) / CL; u = u < 0 ? 0 : u > 1 ? 1 : u; s.visible = u > 0; s.scale.y = Math.max(s.userData.L * u, 0.001); if (u < 1) sigue = true; });
    var t3 = t2 - Math.max(A.seg.length, A.pts.length / 2) * CL;
    A.vl.forEach(function (o) { o.visible = t3 > 0; });
    if (t3 <= 0 && A.vl.length) sigue = true;
    if (sigue) api.pide();
  }
})();
