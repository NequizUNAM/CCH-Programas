/* ==========================================================================
   C3D · modelos propios de Estadística I en 3D (G40)
   Petición del autor (2026-12-25): «en Estadística I, los diagramas y demás
   elementos gráficos deben permitir alternar entre 2D y 3D. Los diseños 3D se
   hacen con la librería Three.js, desde cero, para que se pueda interactuar».
   Se carga entre js/3d/c3d.js y js/3d/c3d-est.js: la primera pieza que coincide
   con una parte es la que se usa. Posición, tamaño, color y estado salen de la
   figura 2D del laboratorio, así que las cifras son las mismas en las dos vistas.
   · Barras de histogramas y de datos (1.1, 1.4, 3.4): prismas.
   · Diagramas de caja (1.4): cajas con volumen; datos y atípicos, esferas.
   · Nodos de los árboles (3.1 a 3.4): esferas.
   · 3.4: tetraedros apoyados en la cara que salió, frascos con líquido y personas.
   · 3.2: moneda con sus dos caras; gira igual que la 2D al lanzarla.
   ========================================================================== */
(function () {
  'use strict';
  if (!window.C3D || !window.C3D.pieza) return;
  var P = window.C3D.pieza;

  function op(el, api) { var o = parseFloat(getComputedStyle(el).fillOpacity); return api.op * (isFinite(o) ? o : 1); }
  function mat(api, color, o, extra) {
    var m = { color: api.colorT(color), roughness: 0.5, metalness: 0.04 };
    if (o < 0.98) { m.transparent = true; m.opacity = Math.max(0.05, o); m.depthWrite = false; }
    for (var k in extra || {}) m[k] = extra[k];
    return api.material(m);
  }
  function relleno(el) { return getComputedStyle(el).fill; }
  /* texto que siempre mira a la cámara, con contorno blanco como los rótulos del motor */
  function rotulo(T, txt, alto, color) {
    var q = 64, cv = document.createElement('canvas'), x = cv.getContext('2d'), f = 'bold ' + q + 'px "Segoe UI", Roboto, Arial, sans-serif';
    x.font = f; cv.width = Math.ceil(x.measureText(txt).width + 24); cv.height = Math.ceil(q * 1.4);
    x = cv.getContext('2d'); x.font = f; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 12;
    x.strokeStyle = 'rgba(255,255,255,.95)'; x.strokeText(txt, cv.width / 2, cv.height / 2); x.fillStyle = color; x.fillText(txt, cv.width / 2, cv.height / 2);
    var tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace;
    var sp = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false }));
    sp.scale.set(alto * cv.width / cv.height, alto, 1); sp.renderOrder = 10; return sp;
  }

  /* ---------- barras: prisma con el ancho y el alto de la barra 2D ---------- */
  function barra(prof) {
    return function (el, api, T) {
      var c = api.caja; if (c.w < 0.5 || c.h < 0.5) return null;
      var d = Math.min(Math.max(c.w, 4) * 0.8, api.D * prof), col = relleno(el), g = new T.BoxGeometry(c.w * 0.97, c.h, d);
      var m = new T.Mesh(g, mat(api, col, op(el, api))); m.position.copy(api.mundo(c.cx, c.cy, api.base + d / 2));
      var b = new T.LineSegments(new T.EdgesGeometry(g), new T.LineBasicMaterial({ color: api.colorT(col).multiplyScalar(0.55), transparent: true, opacity: 0.8 * api.op })); b.userData.propio = true; m.add(b);
      api.huella(d); return m;
    };
  }
  P('#s1 svg', 'rect.sc-fade', barra(0.05));
  P('#b5-plot svg, #b5-gal svg', 'rect.sc-fade[fill="#a5d8ff"]', barra(0.05));
  P('#tg-plot svg', 'rect.tg-bar', barra(0.06));
  P('#sim-out svg', 'rect', barra(0.05));
  P('#rm-svg svg, svg#rm-svg', 'rect.rm-bar', barra(0.05));
  P('#tt-bar svg', 'rect.u34-bar', barra(0.05));

  /* ---------- diagrama de caja: cada mitad (Q1 a Q2 y Q2 a Q3) es una caja ---------- */
  P('svg.nline', 'rect.sc-fade[fill-opacity=".28"]', function (el, api, T) {
    var c = api.caja; if (c.w < 0.5 || c.h < 0.5) return null;
    var d = Math.min(c.h * 0.7, api.D * 0.05), col = relleno(el), g = new T.BoxGeometry(c.w, c.h, d);
    var m = new T.Mesh(g, mat(api, col, 0.62 * api.op)); m.position.copy(api.mundo(c.cx, c.cy, api.base + d / 2));
    var b = new T.LineSegments(new T.EdgesGeometry(g), new T.LineBasicMaterial({ color: api.colorT(col) })); b.userData.propio = true; m.add(b);
    api.huella(d); return m;
  });
  /* datos y valores atípicos de 1.4: esferas; si el círculo 2D es hueco se usa el color de su borde */
  P('svg.nline', 'circle.sc-pt', function (el, api, T) {
    var c = api.caja, r = Math.min(c.w, c.h) / 2; if (r < 0.3) return null;
    var cs = getComputedStyle(el), f = api.color(cs.fill), hueco = !f || (f[0] > 245 && f[1] > 245 && f[2] > 245);
    var m = new T.Mesh(new T.SphereGeometry(r, 20, 14), mat(api, hueco ? cs.stroke : cs.fill, api.op, { roughness: 0.32 }));
    /* sin huella: los datos que se enciman en 2D quedan todos sobre el tablero, no apilados */
    m.position.copy(api.mundo(c.cx, c.cy, api.base + r)); return m;
  });

  /* ---------- regiones de Venn ----------
     «dentro de estos círculos y fuera de los demás»: el contorno exacto se arma con los arcos de cada círculo
     que cumplen las otras condiciones, unidos punta con punta; los que quedan dentro de otro son huecos. */
  var TAU = 2 * Math.PI;
  function region(dentro, fuera, marco) {
    var C = dentro.map(function (c) { return { x: c.x, y: c.y, r: c.r, s: 1 }; }).concat(fuera.map(function (c) { return { x: c.x, y: c.y, r: c.r, s: -1 }; }));
    var arcos = [], lazos = [];
    C.forEach(function (c, i) {
      var cortes = [];
      C.forEach(function (o, j) {
        if (i === j) return; var dx = o.x - c.x, dy = o.y - c.y, d = Math.hypot(dx, dy); if (d >= c.r + o.r || d <= Math.abs(c.r - o.r)) return;
        var a = Math.atan2(dy, dx), h = Math.acos((d * d + c.r * c.r - o.r * o.r) / (2 * d * c.r)); cortes.push((a + h + 2 * TAU) % TAU, (a - h + 2 * TAU) % TAU);
      });
      cortes.sort(function (a, b) { return a - b; }); var entero = !cortes.length; if (entero) cortes = [0];
      cortes.forEach(function (a, k) {
        var b = k + 1 < cortes.length ? cortes[k + 1] : cortes[0] + TAU, m = (a + b) / 2, px = c.x + c.r * Math.cos(m), py = c.y + c.r * Math.sin(m);
        if (!C.every(function (o, j) { return i === j || (Math.hypot(px - o.x, py - o.y) < o.r) === (o.s > 0); })) return;
        var n = Math.max(3, Math.ceil((b - a) / 0.07)), p = []; for (var q = 0; q <= n; q++) { var t = a + (b - a) * q / n; p.push([c.x + c.r * Math.cos(t), c.y + c.r * Math.sin(t)]); }
        if (c.s < 0) p.reverse(); if (entero) { p.pop(); lazos.push(p); } else arcos.push(p);
      });
    });
    while (arcos.length) {
      var L = arcos.shift(), sigue = true;
      while (sigue) { sigue = false; var z = L[L.length - 1]; for (var i = 0; i < arcos.length; i++) if (Math.hypot(arcos[i][0][0] - z[0], arcos[i][0][1] - z[1]) < 0.01) { L = L.concat(arcos.splice(i, 1)[0].slice(1)); sigue = true; break; } }
      L.pop(); if (L.length > 2) lazos.push(L);
    }
    if (!dentro.length && marco) lazos.push(marco);
    return lazos;
  }
  function areaL(p) { for (var a = 0, i = 0; i < p.length; i++) { var q = p[(i + 1) % p.length]; a += p[i][0] * q[1] - q[0] * p[i][1]; } return a / 2; }
  function losa(api, T, lazos, color, o, alto) {
    var pt = function (q) { var v = api.punto(q[0], q[1]); return new T.Vector2(v.x, v.y); }, ext = [], hue = [];
    lazos.forEach(function (l) { (areaL(l) > 0 ? ext : hue).push(l.map(pt)); }); if (!ext.length) return null;
    var fs = ext.map(function (p) { return new T.Shape(p); });
    hue.forEach(function (h) { var k = 0; if (ext.length > 1) ext.forEach(function (p, i) { if (T.ShapeUtils.area(p) && dentroDe(h[0], p)) k = i; }); fs[k].holes.push(new T.Path(h)); });
    var m = new T.Mesh(new T.ExtrudeGeometry(fs, { depth: alto, bevelEnabled: false }), mat(api, color, o)); m.position.z = api.base; return m;
  }
  function dentroDe(q, p) { for (var d = false, i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i].y > q.y) !== (p[j].y > q.y) && q.x < (p[j].x - p[i].x) * (q.y - p[i].y) / (p[j].y - p[i].y) + p[i].x) d = !d; return d; }
  function circulo(c) { return { x: +c.getAttribute('cx'), y: +c.getAttribute('cy'), r: +c.getAttribute('r') }; }
  /* 3.4 · cada región sombreada de los diagramas de Venn */
  P('svg.u34-venn', 'g.u34-rg', function (el, api, T) {
    var r = el.querySelector('rect'), cs = getComputedStyle(r), col = api.color(cs.fill), o = api.op * (parseFloat(cs.fillOpacity) || 0) * (parseFloat(cs.opacity) || 0) * (col ? col[3] : 0);
    if (!col || o < 0.02) return null;
    var S = [].map.call(el.ownerSVGElement.querySelectorAll('circle.u34-ci'), circulo), m = +el.getAttribute('data-r'), b = r.getBBox();
    var L = region(S.filter(function (c, i) { return m & (1 << i); }), S.filter(function (c, i) { return !(m & (1 << i)); }), [[b.x, b.y], [b.x + b.width, b.y], [b.x + b.width, b.y + b.height], [b.x, b.y + b.height]]);
    return losa(api, T, L, 'rgb(' + col.slice(0, 3).join() + ')', o, api.D * 0.02);
  }, function (el) { var c = getComputedStyle(el.querySelector('rect')); return el.getAttribute('data-r') + el.getAttribute('class') + c.fill + c.fillOpacity + c.opacity; });
  /* manual de 3.1 a 3.4 · intersección del diagrama pequeño */
  P('svg', 'circle.vhl[clip-path]', function (el, api, T) {
    var u = /#([^"')]+)/.exec(el.getAttribute('clip-path')), k = u && document.getElementById(u[1]), c = k && k.querySelector('circle'); if (!c) return null;
    return losa(api, T, region([circulo(el), circulo(c)], []), relleno(el), api.op, api.D * 0.025);
  });

  /* ---------- nodos de los árboles ---------- */
  P('svg', 'circle.tn', function (el, api, T) {
    var c = api.caja, r = Math.min(c.w, c.h) / 2; if (r < 0.3) return null;
    var m = new T.Mesh(new T.SphereGeometry(r, 22, 16), mat(api, relleno(el), op(el, api), { roughness: 0.32 }));
    m.position.copy(api.mundo(c.cx, c.cy, api.base + r)); api.huella(r * 2); return m;
  });

  /* ---------- 3.4 · tetraedro regular apoyado en la cara que salió ----------
     Las otras tres caras llevan los puntos de los valores restantes. */
  var PUN = { 1: [[0, 0]], 2: [[-1, 0], [1, 0]], 3: [[0, 1], [-1, -0.7], [1, -0.7]], 4: [[-1, 0.9], [1, 0.9], [-1, -0.8], [1, -0.8]] };
  function abajoDe(el) { var b = el.nextElementSibling; return b ? b.querySelectorAll('circle').length : 1; }
  P('#tt-fig svg', 'g.u34-tet', function (el, api, T) {
    var c = api.caja, L = c.w * 0.92, v = lim(abajoDe(el), 1, 4), h = L * Math.sqrt(2 / 3), R = L / Math.sqrt(3), col = relleno(el.querySelector('polygon'));
    var B = [0, 1, 2].map(function (i) { var a = -Math.PI / 2 + 0.25 + i * 2 * Math.PI / 3; return new T.Vector3(R * Math.cos(a), R * Math.sin(a), 0); }), V = new T.Vector3(0, 0, h);
    var pos = []; function cara(a, b, d) { [a, b, d].forEach(function (p) { pos.push(p.x, p.y, p.z); }); }
    cara(B[0], B[1], V); cara(B[1], B[2], V); cara(B[2], B[0], V); cara(B[0], B[2], B[1]);
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
    var G = new T.Group(), cu = new T.Mesh(g, mat(api, col, api.op, { flatShading: true })); G.add(cu);
    var ar = new T.LineSegments(new T.EdgesGeometry(g), new T.LineBasicMaterial({ color: 0x0F172A, transparent: true, opacity: api.op })); ar.userData.propio = true; G.add(ar);
    var otros = [1, 2, 3, 4].filter(function (k) { return k !== v; }), blanco = mat(api, '#ffffff', api.op, { roughness: 0.6 }), r = L * 0.05;
    [0, 1, 2].forEach(function (i) {
      var a = B[i], b = B[(i + 1) % 3], ct = new T.Vector3().add(a).add(b).add(V).divideScalar(3), ux = new T.Vector3().subVectors(b, a).normalize(), n = new T.Vector3().crossVectors(ux, new T.Vector3().subVectors(V, a)).normalize(), uy = new T.Vector3().crossVectors(n, ux);
      PUN[otros[i]].forEach(function (q) {
        var d = new T.Mesh(new T.CylinderGeometry(r, r, r * 0.35, 18), blanco); d.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), n);
        d.position.copy(ct).addScaledVector(ux, q[0] * L * 0.105).addScaledVector(uy, q[1] * L * 0.1 - L * 0.02).addScaledVector(n, r * 0.12); G.add(d);
      });
    });
    G.position.copy(api.mundo(c.cx, c.cy, api.base)); api.huella(h); return G;
  }, function (el) { return el.outerHTML + abajoDe(el); });
  function lim(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ---------- 3.4 · frasco de pie: vidrio, líquido, cuello y corcho ---------- */
  P('#dr-fig svg', 'g.u34-vial', function (el, api, T) {
    var c = api.caja, r = c.w * 0.44, H = c.h * 0.62, G = new T.Group(), liq = relleno(el.querySelector('.u34-liq'));
    function cil(ra, rb, h, z, m) { var o = new T.Mesh(new T.CylinderGeometry(ra, rb, h, 36), m); o.rotation.x = Math.PI / 2; o.position.z = z + h / 2; G.add(o); return o; }
    cil(r * 0.9, r * 0.9, H * 0.56, H * 0.03, mat(api, '#4DABF7', 0.85 * api.op, { roughness: 0.2 }));
    var pf = [[0.001, 0], [r * 0.92, 0], [r, H * 0.05], [r, H * 0.78], [r * 0.86, H * 0.9], [r * 0.5, H], [r * 0.5, H * 1.18]].map(function (q) { return new T.Vector2(q[0], q[1]); });
    var vid = new T.Mesh(new T.LatheGeometry(pf, 40), mat(api, '#CFE8F7', 0.36 * api.op, { roughness: 0.08, side: T.DoubleSide })); vid.rotation.x = Math.PI / 2; vid.renderOrder = 2; G.add(vid);
    cil(r * 0.54, r * 0.44, H * 0.2, H * 1.12, mat(api, '#A0522D', api.op, { roughness: 0.85 }));
    var q = rotulo(T, '?', r * 1.15, '#1E3A5F'); q.material.opacity = api.op; q.position.z = H * 0.5; G.add(q);
    G.position.copy(api.mundo(c.cx, c.cy + c.h * 0.12, api.base)); G.userData.liq = liq; api.huella(H * 1.32); return G;
  });

  /* ---------- 3.4 · persona: cuerpo de revolución y cabeza; en el comité, aro dorado y estrella ---------- */
  P('#co-fig svg', 'g.u34-per', function (el, api, T) {
    var cb = el.querySelector('circle:not(.u34-ring)'), cu = el.querySelector('path'), bx = api.cajaDe(cu), sel = el.classList.contains('sel'); if (!bx) return null;
    var r = bx.w * 0.46, H = bx.w * 1.15, col = relleno(cb), G = new T.Group(), m = mat(api, col, api.op, { roughness: 0.45 });
    var pf = [[0.001, 0], [r * 0.92, 0], [r, H * 0.06], [r * 0.96, H * 0.4], [r * 0.72, H * 0.72], [r * 0.32, H * 0.88], [0.001, H * 0.9]].map(function (q) { return new T.Vector2(q[0], q[1]); });
    var cuerpo = new T.Mesh(new T.LatheGeometry(pf, 36), m); cuerpo.rotation.x = Math.PI / 2; G.add(cuerpo);
    var cab = new T.Mesh(new T.SphereGeometry(r * 0.62, 28, 20), m); cab.position.z = H * 1.22; G.add(cab);
    var l = rotulo(T, el.querySelector('.u34-pl').textContent, r * 1.25, '#0F172A'); l.material.opacity = api.op; l.position.z = H * 0.5; G.add(l);
    if (sel) {
      var a = new T.Mesh(new T.TorusGeometry(r * 1.3, r * 0.11, 12, 48), mat(api, '#FAB005', api.op, { roughness: 0.3, metalness: 0.3 })); a.position.z = r * 0.12; G.add(a);
      var s = new T.Shape(); for (var i = 0; i < 10; i++) { var R = r * (i % 2 ? 0.24 : 0.56), t = Math.PI / 2 + i * Math.PI / 5; s[i ? 'lineTo' : 'moveTo'](R * Math.cos(t), R * Math.sin(t)); }
      var es = new T.Mesh(new T.ExtrudeGeometry(s, { depth: r * 0.16, bevelEnabled: false }), mat(api, '#FAB005', api.op, { roughness: 0.3, metalness: 0.3 })); es.rotation.x = Math.PI / 2 - 0.35; es.position.z = H * 1.95; G.add(es);
    }
    G.position.copy(api.mundo(bx.cx, bx.cy + bx.h * 0.4, api.base)); api.huella(H * (sel ? 2.2 : 1.6)); return G;
  });

  /* Las figuras de 3.4 esperan ocultas (.pre) a que se llegue a ellas: al aparecer, se vuelve a leer la figura */
  if (window.MutationObserver) document.addEventListener('DOMContentLoaded', function () {
    [].forEach.call(document.querySelectorAll('.u34-fig'), function (f) {
      new MutationObserver(function () { window.C3D.vistas().forEach(function (v) { if (v.m === '3d' && !v.espera && v.raiz && f.contains(v.svg)) v.programa(); }); }).observe(f, { attributes: true, attributeFilter: ['class'] });
    });
  });

  /* ---------- 3.2 · moneda «águila o sol» ----------
     El lienzo #mo-lienzo cubre el escenario de la moneda 2D (#mo-coin). El giro y la altura se leen
     de la moneda 2D en cada cuadro, así que las dos vistas muestran el mismo lanzamiento y la misma cara. */
  function caraMoneda(T, k) {
    var n = 512, cv = document.createElement('canvas'); cv.width = cv.height = n; var x = cv.getContext('2d'), c = n / 2, i;
    var g = x.createRadialGradient(n * 0.38, n * 0.32, 20, c, c, c * 1.15); g.addColorStop(0, '#FFF3BF'); g.addColorStop(0.55, '#FCC419'); g.addColorStop(1, '#E8590C');
    x.fillStyle = g; x.fillRect(0, 0, n, n); x.strokeStyle = '#9C4A00'; x.lineWidth = 7; x.setLineDash([4, 14]); x.lineCap = 'round'; x.beginPath(); x.arc(c, c, c * 0.86, 0, 7); x.stroke(); x.setLineDash([]);
    x.textAlign = 'center'; x.textBaseline = 'middle';
    if (k === 'S') {
      x.fillStyle = '#D9480F'; for (i = 0; i < 12; i++) { x.save(); x.translate(c, n * 0.44); x.rotate(i * Math.PI / 6); x.beginPath(); x.moveTo(0, -132); x.lineTo(17, -78); x.lineTo(-17, -78); x.fill(); x.restore(); }
      x.fillStyle = '#FFD43B'; x.strokeStyle = '#9C4A00'; x.lineWidth = 8; x.beginPath(); x.arc(c, n * 0.44, 68, 0, 7); x.fill(); x.stroke();
    } else { x.fillStyle = '#5C2A00'; x.font = '190px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; x.fillText('🦅', c, n * 0.45); }
    x.fillStyle = '#6B3000'; x.font = '900 56px "Segoe UI", Roboto, sans-serif'; x.fillText(k === 'S' ? 'SOL' : 'ÁGUILA', c, n * 0.79);
    var t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  window.C3D.lienzo('#mo-lienzo', {
    ancho: 300, alto: 250, titulo: 'Moneda en 3D: por un lado Sol y por el otro Águila', anima: true, el0: 58, az0: -12,
    construye: function (api) {
      var T = api.T, R = 78, h = 13, G = new T.Group(), pivote = new T.Group();
      var canto = api.brillo('#D98E04', { metalness: 0.35, roughness: 0.4 });
      var disco = new T.Mesh(new T.CylinderGeometry(R, R, h, 72), canto); disco.rotation.x = Math.PI / 2; pivote.add(disco);
      for (var i = 0; i < 60; i++) { var e = new T.Mesh(new T.BoxGeometry(1.6, 1.6, h * 0.8), canto), a = i * Math.PI / 30; e.position.set(R * Math.cos(a), R * Math.sin(a), 0); e.rotation.z = a; pivote.add(e); }
      [['S', 1], ['A', -1]].forEach(function (q) {
        var m = new T.Mesh(new T.CircleGeometry(R * 0.95, 64), new T.MeshStandardMaterial({ map: caraMoneda(T, q[0]), roughness: 0.42, metalness: 0.12 }));
        m.position.z = q[1] * (h / 2 + 0.3); if (q[1] < 0) m.rotation.x = Math.PI; pivote.add(m);
        var aro = new T.Mesh(new T.TorusGeometry(R * 0.96, 2.4, 10, 72), canto); aro.position.z = q[1] * h / 2; pivote.add(aro);
      });
      G.add(pivote); api.piv = pivote; api.apoyo = h / 2 + 3; pivote.position.z = api.apoyo; api.R = R; return G;
    },
    actualiza: function (api) {
      var c = document.getElementById('mo-coin'); if (!c || !api.piv) return;
      var t = getComputedStyle(c).transform, a = 0, y = 0;
      if (t && t !== 'none') { var M = new DOMMatrix(t), k = Math.hypot(M.m22, M.m23) || 1; a = Math.atan2(M.m23 / k, M.m22 / k); y = -M.m42; }
      api.piv.rotation.x = -a;
      /* no atraviesa el tablero: el borde bajo de la moneda inclinada siempre queda encima */
      api.piv.position.z = Math.max(api.apoyo + Math.max(0, y) * 1.1, api.apoyo + Math.abs(Math.sin(a)) * api.R);
    }
  });
})();
