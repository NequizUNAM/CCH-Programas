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
    m.position.copy(api.mundo(cx, cy, api.base));
    api.huella(h * 1.1);
    return m;
  });
})();
