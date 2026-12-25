/* ==========================================================================
   C3D · piezas de las gráficas de Estadística I en 3D (G30 · verificación 132)
   Petición del autor (2026-12-24): «lo mismo para estadística 1 en el anexo
   que unifica todo: agrega three.js para las gráficas y modelos».
   Se carga después de js/3d/c3d.js en materias/est1/anexo-02-todo-estadistica-1.html.
   Cada gráfica 2D (.ax-svg) sigue siendo la fuente: estas piezas toman de su
   SVG la posición, el tamaño y el color de cada barra, punto o sector, así que
   las cifras de la versión 3D son las mismas que las de la 2D.
   · Barras (histograma, barras y apiladas al 100 %): prismas.
   · Puntos (gráfica de puntos, dispersión, medias de las muestras y frecuencia
     relativa): esferas apoyadas en el tablero; los puntos iguales se apilan.
   · Sectores de la gráfica circular: rebanadas de un cilindro.
   · G38: también lo carga Estadística II 1.1 (solo la FDP del recuadro #pg-fdp).
   · G36: también lo cargan 2.1 y 2.3 de Estadística I. Sus puntos, barras y rectas
     piden turno en la animación de llenado (api.entra): en 2.1 los puntos caen y
     las barras crecen; en 2.3 cada punto se grafica coordenada por coordenada
     (x, luego y, luego el punto) y la recta se traza al final.
   · G37: anexo A.1 de Estadística II: huevos, canicas de la recta, esferas y flechas
     de las funciones; se anima lo que el 2D anima (.nace, .dib) con su retraso --d.
   ========================================================================== */
(function () {
  'use strict';
  if (!window.C3D || !window.C3D.pieza) return;
  var P = window.C3D.pieza;
  function opac(el) {
    var cs = getComputedStyle(el), o = parseFloat(cs.opacity), f = parseFloat(cs.fillOpacity);
    return (isFinite(o) ? o : 1) * (isFinite(f) ? f : 1);
  }
  function mat(api, el, extra) {
    var col = api.color(getComputedStyle(el).fill) || [148, 163, 184, 1], o = opac(el) * (col[3] == null ? 1 : col[3]), op = { color: api.colorT(col), roughness: 0.55, metalness: 0.05 };
    if (o < 0.98) { op.transparent = true; op.opacity = Math.max(0.15, o); op.depthWrite = false; }
    if (extra) for (var k in extra) op[k] = extra[k];
    return api.material(op);
  }
  /* Barras: prisma con el ancho y el alto de la barra 2D; la profundidad crece con la barra más angosta */
  function prisma(el, api, T) {
    var c = api.caja; if (c.w < 0.5 || c.h < 0.5) return null;
    var d = Math.min(Math.min(c.w, c.h) * 0.75, api.D * 0.07);
    var m = new T.Mesh(new T.BoxGeometry(c.w, c.h, d), mat(api, el));
    m.position.copy(api.mundo(c.cx, c.cy, api.base + d / 2));
    api.huella(d);
    return m;
  }
  P('.ax-svg', 'rect.ax-bar-g', prisma);
  P('.ax-svg', 'rect.ax-bar-h', prisma);
  /* Puntos: esfera del mismo radio que el círculo 2D */
  P('.ax-svg', 'circle.ax-dot', function (el, api, T) {
    var c = api.caja, r = Math.min(c.w, c.h) / 2; if (r < 0.3) return null;
    var m = new T.Mesh(new T.SphereGeometry(r, 20, 14), mat(api, el, { roughness: 0.35 }));
    m.position.copy(api.mundo(c.cx, c.cy, api.base + r));
    api.huella(r * 2);
    return m;
  });
  P('.ax-svg', 'circle[r="3.4"]', function (el, api, T) {
    var c = api.caja, r = Math.min(c.w, c.h) / 2; if (r < 0.3) return null;
    var m = new T.Mesh(new T.SphereGeometry(r, 16, 12), mat(api, el, { roughness: 0.35 }));
    m.position.copy(api.mundo(c.cx, c.cy, api.base + r));
    api.huella(r * 2);
    return m;
  });
  /* Sector de la gráfica circular: rebanada de cilindro con los ángulos del SVG (data-a0 y data-a1, en radianes) */
  P('.ax-svg', 'path.ax-sector', function (el, api, T) {
    var cx = +el.getAttribute('data-cx'), cy = +el.getAttribute('data-cy'), R = +el.getAttribute('data-r') * api.escala;
    var a0 = +el.getAttribute('data-a0'), a1 = +el.getAttribute('data-a1'); if (!(R > 0) || !(a1 > a0)) return null;
    /* en el SVG el ángulo crece en el sentido del reloj (y hacia abajo); en el mundo (y hacia arriba) es el ángulo opuesto */
    var sh = new T.Shape(); sh.moveTo(0, 0); sh.absarc(0, 0, R, -a0, -a1, true); sh.lineTo(0, 0);
    var h = R * 0.22, g = new T.ExtrudeGeometry(sh, { depth: h, bevelEnabled: true, bevelThickness: h * 0.08, bevelSize: Math.min(1.5, R * 0.015), bevelSegments: 2, curveSegments: 48 });
    var m = new T.Mesh(g, mat(api, el, { roughness: 0.45 }));
    /* sin huella (G33): la huella es la caja del sector y hacía que el sector vecino se apilara encima de ella */
    m.position.copy(api.mundo(cx, cy, api.base));
    return m;
  });
  /* ================= G36 · llenado de las gráficas de Estadística I 2.1 y 2.3 =================
     Petición del autor (2026-12-24): «botón para alternar entre 2D y 3D para poder rotar las gráficas
     y ver la animación de cómo se llena» (2.1) y, en 2.3, «cómo se grafica coordenada por coordenada».
     Cada pieza toma su posición, tamaño y color del SVG del laboratorio (las cifras son las del 2D) y
     pide su turno con api.entra(): el orden es el de la figura 2D. El estado natural es el final. */
  var CX = '#1c7ed6', CY = '#e8590c';
  function orden(el, sel) { var s = el.ownerSVGElement; return s ? Math.max(0, [].indexOf.call(s.querySelectorAll(sel), el)) : 0; }
  function tramo(t, a, b) { return t <= a ? 0 : t >= b ? 1 : (t - a) / (b - a); }
  function suave(t) { return 1 - Math.pow(1 - t, 3); }
  function salto(t) { var c = 1.70158; return t >= 1 ? 1 : 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }
  function bote(t) { var n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) { t -= 1.5 / d; return n * t * t + 0.75; } if (t < 2.5 / d) { t -= 2.25 / d; return n * t * t + 0.9375; } t -= 2.625 / d; return n * t * t + 0.984375; }
  function num(v, d) { var x = parseFloat(v); return isFinite(x) ? x : d; }
  /* zona de la gráfica en coordenadas del SVG: ejes (líneas #334155), si no, el rectángulo de recorte, si no, el viewBox */
  function zona(svg) {
    var z = null, vb = svg.viewBox && svg.viewBox.baseVal;
    [].forEach.call(svg.querySelectorAll('line'), function (l) {
      if ((l.getAttribute('stroke') || '').toLowerCase() !== '#334155') return;
      var x1 = num(l.getAttribute('x1'), 0), x2 = num(l.getAttribute('x2'), 0), y1 = num(l.getAttribute('y1'), 0), y2 = num(l.getAttribute('y2'), 0);
      z = z || {};
      if (Math.abs(y1 - y2) < 0.5 && Math.abs(x2 - x1) > 20) { z.B = y1; z.L = z.L == null ? Math.min(x1, x2) : z.L; z.R = Math.max(x1, x2); }
      else if (Math.abs(x1 - x2) < 0.5 && Math.abs(y2 - y1) > 20) { z.L = x1; z.T = Math.min(y1, y2); }
    });
    if (z && z.B != null && z.L != null) { if (z.T == null) z.T = vb ? vb.y : 0; if (z.R == null) z.R = vb ? vb.x + vb.width : z.L + 100; return z; }
    var r = svg.querySelector('clipPath rect');
    if (r) { var x = num(r.getAttribute('x'), 0), y = num(r.getAttribute('y'), 0); return { L: x, T: y, R: x + num(r.getAttribute('width'), 0), B: y + num(r.getAttribute('height'), 0) }; }
    return vb ? { L: vb.x, T: vb.y, R: vb.x + vb.width, B: vb.y + vb.height } : { L: 0, T: 0, R: 100, B: 100 };
  }
  /* segmento recortado al rectángulo (Liang–Barsky) */
  function recorta(a, b, z) {
    var t0 = 0, t1 = 1, dx = b[0] - a[0], dy = b[1] - a[1], p = [-dx, dx, -dy, dy], q = [a[0] - z.L, z.R - a[0], a[1] - z.T, z.B - a[1]];
    for (var i = 0; i < 4; i++) {
      if (p[i] === 0) { if (q[i] < 0) return null; continue; }
      var r = q[i] / p[i]; if (p[i] < 0) { if (r > t1) return null; if (r > t0) t0 = r; } else { if (r < t0) return null; if (r < t1) t1 = r; }
    }
    return [[a[0] + t0 * dx, a[1] + t0 * dy], [a[0] + t1 * dx, a[1] + t1 * dy]];
  }
  /* varilla de largo 1 sobre su eje y, con el origen en un extremo: se estira con scale.y */
  function varilla(T, r, m) { var g = new T.CylinderGeometry(r, r, 1, 12); g.translate(0, 0.5, 0); return new T.Mesh(g, m); }
  function orienta(T, o, a, b) { var d = new T.Vector3().subVectors(b, a), L = d.length(); o.position.copy(a); if (L > 1e-6) o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return L; }

  /* 2.1 · puntos de los diagramas (círculos .est-drop de las gráficas .ch): cada esfera cae en su lugar, en el orden del 2D */
  P('svg.ch', 'circle.est-drop', function (el, api, T) {
    var c = api.caja, r = Math.min(c.w, c.h) / 2; if (r < 0.3) return null;
    var m = new T.Mesh(new T.SphereGeometry(r, 18, 12), mat(api, el, { roughness: 0.35 }));
    var z = api.base + r, alto = api.D * 0.14;
    m.position.copy(api.mundo(c.cx, c.cy, z));
    api.huella(r * 2);
    return api.entra(m, orden(el, 'circle.est-drop'), function (t, o) {
      o.visible = t > 0; var k = bote(t);
      o.position.z = z + alto * (1 - k); o.scale.setScalar(t >= 1 ? 1 : 0.55 + 0.45 * suave(Math.min(1, t * 2)));
    }, { dur: 620, total: 2600 });
  });
  /* 2.1 · barras con subdivisiones (.est-grow): crecen desde la base, las dos partes de cada barra a la vez */
  P('svg.ch', 'rect.est-grow', function (el, api, T) {
    var c = api.caja; if (c.w < 0.5 || c.h < 0.5) return null;
    var d = Math.min(Math.min(c.w, c.h) * 0.75, api.D * 0.07), g = new T.BoxGeometry(c.w, c.h, d);
    g.translate(0, c.h / 2, d / 2);
    var m = new T.Mesh(g, mat(api, el));
    m.position.copy(api.mundo(c.cx, c.y + c.h, api.base));
    api.huella(d);
    return api.entra(m, orden(el, 'rect.est-grow') >> 1, function (t, o) { o.visible = t > 0; o.scale.y = Math.max(0.001, salto(t)); }, { dur: 750, paso: 160, total: 2600 });
  });

  /* 2.3 · coordenada por coordenada: para cada punto, primero su x (marca azul en el eje X y guía que sube),
     luego su y (marca naranja en el eje Y y guía hacia el punto) y al final el punto. Las guías se retiran
     al terminar: la gráfica queda igual que la 2D. */
  var OPC = { dur: 1100, paso: 650, total: 9000 };
  function coordenada(el, api, T) {
    var svg = el.ownerSVGElement, c = api.caja, R = Math.min(c.w, c.h) / 2; if (!svg || R < 0.3) return null;
    var z = zona(svg), cx = num(el.getAttribute('cx'), 0), cy = num(el.getAttribute('cy'), 0);
    var zp = api.base + R, zg = api.base + Math.max(0.8, R * 0.3), rg = Math.max(0.7, R * 0.2);
    var g = new T.Group(), pt = new T.Mesh(new T.SphereGeometry(R, 20, 14), mat(api, el, { roughness: 0.35 }));
    pt.position.copy(api.punto(cx, cy, zp)); g.add(pt);
    var mx = api.material({ color: api.colorT(CX), roughness: 0.4 }), my = api.material({ color: api.colorT(CY), roughness: 0.4 });
    var pX = api.punto(cx, z.B, zg), pY = api.punto(z.L, cy, zg), pP = api.punto(cx, cy, zg);
    var gv = varilla(T, rg, mx), gh = varilla(T, rg, my), Lv = orienta(T, gv, pX, pP), Lh = orienta(T, gh, pY, pP);
    var disco = function (m, p) { var d = new T.Mesh(new T.CylinderGeometry(R * 0.85, R * 0.85, R * 0.45, 24), m); d.rotation.x = Math.PI / 2; d.position.set(p.x, p.y, api.base + R * 0.22); return d; };
    var kx = disco(mx, pX), ky = disco(my, pY);
    [gv, gh, kx, ky].forEach(function (o) { o.visible = false; o.castShadow = false; g.add(o); });
    api.huella(R * 2);
    return api.entra(g, orden(el, el.localName + '.' + el.classList[0]), function (t) {
      var a = tramo(t, 0, 0.32), b = tramo(t, 0.32, 0.64), k = tramo(t, 0.64, 1), fin = t >= 1;
      kx.visible = a > 0 && !fin; kx.scale.setScalar(Math.max(0.001, salto(Math.min(1, a * 2))));
      gv.visible = a > 0.05 && !fin && Lv > 0.5; gv.scale.y = Math.max(0.001, Lv * suave(a));
      ky.visible = b > 0 && !fin; ky.scale.setScalar(Math.max(0.001, salto(Math.min(1, b * 2))));
      gh.visible = b > 0.05 && !fin && Lh > 0.5; gh.scale.y = Math.max(0.001, Lh * suave(b));
      pt.visible = k > 0; pt.scale.setScalar(fin ? 1 : Math.max(0.001, salto(k)));
    }, OPC);
  }
  P('svg', 'circle.sc-pt', coordenada);
  P('svg:not(.ch)', 'circle.est-drop', coordenada);
  /* 2.3 · recta de regresión: se traza de izquierda a derecha después de los puntos */
  function recta(el, api, T) {
    var svg = el.ownerSVGElement, L = api.lineas()[0]; if (!svg || !L || L.length < 2) return null;
    var a = L[0], b = L[L.length - 1], z = zona(svg), s = el.classList.contains('sc-line') ? recorta(a, b, z) : [a, b]; if (!s) return null;
    var cs = getComputedStyle(el), r = Math.max(1.1, num(cs.strokeWidth, 3) * api.escala * 0.5), zr = api.base + r;
    var m = varilla(T, r, api.material({ color: api.colorT(api.color(cs.stroke) || [224, 49, 49, 1]), roughness: 0.4 }));
    var largo = orienta(T, m, api.mundo(s[0][0], s[0][1], zr), api.mundo(s[1][0], s[1][1], zr)); if (largo < 0.5) return null;
    m.scale.y = largo;
    var n = svg.querySelectorAll('circle.sc-pt, circle.est-drop').length;
    return api.entra(m, n, function (t, o) { o.visible = t > 0; o.scale.y = Math.max(0.001, largo * suave(t)); }, { dur: 1300, paso: OPC.paso, total: OPC.total });
  }
  P('svg', 'path.sc-line', recta);
  P('svg:not(.ch)', 'line.est-draw', recta);

  /* ================= G37 · anexo A.1 de Estadística II (variables aleatorias discretas y continuas) =================
     Petición del autor (2026-12-24): «agrega efecto 3D para anexo-01-variables-aleatorias-discretas-y-continuas.html».
     Modelos propios sobre las figuras de js/labs/est/anexos.js: huevos de la canasta (cuerpo de revolución),
     valores de la recta y puntos del plano (esferas) y flechas de las funciones (tubo con punta cónica).
     En 3D se anima lo mismo que en 2D: solo lo que la figura trae con .nace o .dib, con su mismo retraso (--d). */
  var PASO37 = 60, OP37 = { paso: PASO37, total: 1e9, dur: 480 };
  /* retraso de la animación 2D de un elemento (o de su grupo animado); null si la figura 2D no lo anima */
  function retraso(el) {
    var s = el.ownerSVGElement, a = el.closest('.nace, .dib'); if (!s || !a || !s.contains(a)) return null;
    var d = parseFloat(getComputedStyle(a).getPropertyValue('--d')); return isFinite(d) ? Math.max(0, d) : 0;
  }
  function turno37(api, o, el, fn) { var d = retraso(el); return d == null ? o : api.entra(o, Math.round(d * 1000 / PASO37), fn || null, OP37); }

  /* Huevo (canasta, árbol y prueba): cuerpo de revolución acostado sobre el tablero, más angosto en la punta;
     su eje largo es el eje largo de la elipse 2D y su color, el relleno (blanco, rojo o gris si aún no se sabe) */
  P('#hv-fig svg', 'ellipse[stroke="#78350f"]', function (el, api, T) {
    var c = api.caja, rx = c.w / 2, ry = c.h / 2; if (rx < 1 || ry < 1) return null;
    var pts = []; for (var i = 0; i <= 28; i++) { var f = i / 28 * Math.PI, y = -Math.cos(f); pts.push(new T.Vector2(Math.max(0.001, Math.sin(f) * (1 - 0.12 * y) * rx), y * ry)); }
    var col = api.color(getComputedStyle(el).fill) || [241, 245, 249, 1];
    var m = new T.Mesh(new T.LatheGeometry(pts, 36), api.material({ color: api.colorT(col), roughness: 0.55, metalness: 0 }));
    m.position.copy(api.mundo(c.cx, c.cy, api.base + rx * 0.92));
    api.huella(rx * 1.84);
    return turno37(api, m, el);
  });

  /* Valores de la variable discreta (#vd-fig): canicas sobre la recta. Si la figura 2D se anima, cada una
     llega saltando desde el valor anterior (entre dos valores no hay valores posibles) */
  P('#vd-fig svg', 'circle', function (el, api, T) {
    var c = api.caja, r = Math.min(c.w, c.h) / 2; if (r < 0.5) return null;
    var m = new T.Mesh(new T.SphereGeometry(r, 24, 16), api.material({ color: api.colorT(api.color(getComputedStyle(el).fill) || [28, 126, 214, 1]), roughness: 0.3 }));
    var z = api.base + r, p1 = api.mundo(c.cx, c.cy, z); m.position.copy(p1);
    api.huella(r * 2);
    var L = [].slice.call(el.ownerSVGElement.querySelectorAll('circle')), i = L.indexOf(el), prev = i > 0 ? api.cajaDe(L[i - 1]) : null;
    var p0 = prev ? api.mundo(prev.cx, prev.cy, z) : p1.clone().setZ(z + api.D * 0.12), alto = api.D * 0.09;
    return turno37(api, m, el, function (t, o) {
      o.visible = t > 0; var k = suave(t);
      o.position.set(p0.x + (p1.x - p0.x) * k, p0.y + (p1.y - p0.y) * k, prev ? z + alto * Math.sin(Math.PI * k) : p0.z + (z - p0.z) * bote(t));
    });
  });
  /* Estatura elegida (#vc-fig) y puntos del plano cartesiano (#pl-fig): esferas del radio y color del 2D */
  function esfera37(el, api, T) {
    var c = api.caja, r = Math.min(c.w, c.h) / 2; if (r < 0.5) return null;
    var m = new T.Mesh(new T.SphereGeometry(r, 22, 14), api.material({ color: api.colorT(api.color(getComputedStyle(el).fill) || [112, 72, 232, 1]), roughness: 0.32 }));
    m.position.copy(api.mundo(c.cx, c.cy, api.base + r));
    api.huella(r * 2);
    return turno37(api, m, el);
  }
  P('#vc-fig svg', 'circle', esfera37);
  P('#pl-fig svg', 'circle', esfera37);

  /* Flechas de las funciones (.fl en #fn-fig, #ar-fig y #hv-fig): tubo que sigue la curva y punta cónica
     del tamaño del marcador 2D (7 veces el grosor del trazo). Con .dib, el tubo se dibuja de inicio a fin */
  P('.anx-svg', 'path.fl', function (el, api, T) {
    var L = api.lineas()[0]; if (!L || L.length < 2) return null;
    var cs = getComputedStyle(el), sw = num(cs.strokeWidth, 2.2) * api.escala, r = Math.max(0.9, sw * 0.5), z = api.base + Math.max(r, sw * 1.6);
    var mat = api.material({ color: api.colorT(api.color(cs.stroke) || [112, 72, 232, 1]), roughness: 0.4 });
    /* la flecha va sobre lo que tenga debajo (las elipses de los conjuntos tienen relieve): sube con una rampa suave */
    var Q = L.filter(function (q, i, a) { return !i || Math.hypot(q[0] - a[i - 1][0], q[1] - a[i - 1][1]) > 0.05; }); if (Q.length < 2) return null;
    var hz = Q.map(function (q) { return api.altura(q[0], q[1]); }), pend = 0.45;
    for (var i = 1; i < Q.length; i++) hz[i] = Math.max(hz[i], hz[i - 1] - pend * Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]));
    for (i = Q.length - 2; i >= 0; i--) hz[i] = Math.max(hz[i], hz[i + 1] - pend * Math.hypot(Q[i][0] - Q[i + 1][0], Q[i][1] - Q[i + 1][1]));
    var pts = Q.map(function (q, i) { return api.mundo(q[0], q[1], hz[i] + z - api.base); });
    var fin = pts[pts.length - 1], dir = new T.Vector3().subVectors(fin, pts[pts.length - 2]).normalize(), lc = Math.min(7 * sw * 0.8, api.D * 0.035);
    var g = new T.Group(), tubo = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), Math.max(24, pts.length * 2), r, 8, false), mat);
    var punta = new T.Mesh(new T.ConeGeometry(lc * 0.42, lc, 18), mat);
    punta.position.copy(fin).addScaledVector(dir, -lc * 0.35); punta.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir);
    g.add(tubo, punta);
    var n = tubo.geometry.index ? tubo.geometry.index.count : 0;
    return turno37(api, g, el, function (t) {
      tubo.visible = t > 0; tubo.geometry.setDrawRange(0, t >= 1 ? Infinity : Math.floor(n * suave(t) / 6) * 6);
      punta.visible = t >= 0.92;
    });
  });
  /* ================= G38 · Estadística II 1.1: la FDP que pide el enunciado (#pg-fdp) =================
     Petición del autor (2026-12-24): recuadro a dos columnas con «a la derecha el elemento que busca el
     enunciado renderizado con three.js». Cada barra fina (line.stem de stemChart) es una varilla que crece
     desde el eje x hasta p(x) y su punto (circle.stdot) es una esfera que aparece al llegar; las cifras
     (posición, largo y color) son las de la gráfica 2D, de izquierda a derecha. */
  var OP38 = { dur: 700, paso: 260, total: 3200 };
  P('#pg-fdp svg', 'line.stem', function (el, api, T) {
    var L = api.lineas()[0]; if (!L || L.length < 2) return null;
    var a = L[0], b = L[L.length - 1], cs = getComputedStyle(el), r = Math.max(1.2, num(cs.strokeWidth, 5) * api.escala * 0.5), zr = api.base + r;
    var m = varilla(T, r, api.material({ color: api.colorT(api.color(cs.stroke) || [232, 89, 12, 1]), roughness: 0.4 }));
    var abajo = a[1] >= b[1] ? a : b, arriba = abajo === a ? b : a;
    var largo = orienta(T, m, api.mundo(abajo[0], abajo[1], zr), api.mundo(arriba[0], arriba[1], zr)); if (!(largo > 0)) return null;
    m.scale.y = largo; api.huella(r * 2);
    return api.entra(m, orden(el, 'line.stem'), function (t, o) { o.visible = t > 0; o.scale.y = Math.max(0.001, largo * suave(Math.min(1, t / 0.8))); }, OP38);
  });
  P('#pg-fdp svg', 'circle.stdot', function (el, api, T) {
    var c = api.caja, R = Math.min(c.w, c.h) / 2; if (R < 0.3) return null;
    var e = R, m = new T.Mesh(new T.SphereGeometry(e, 20, 14), mat(api, el, { roughness: 0.35 }));
    m.position.copy(api.punto(num(el.getAttribute('cx'), 0), num(el.getAttribute('cy'), 0), api.base + e)); api.huella(e * 2);
    return api.entra(m, orden(el, 'circle.stdot'), function (t, o) { var k = tramo(t, 0.75, 1); o.visible = k > 0; o.scale.setScalar(t >= 1 ? 1 : Math.max(0.001, salto(k))); }, OP38);
  });
})();
