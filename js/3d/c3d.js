/* ==========================================================================
   C3D · figuras de Cibernética y Computación I en 3D con three.js
   G29 · verificación 131 (2026-12-24)
   Petición del autor: «que todo cibernética 1 los elementos que tenemos se
   construyan desde cero con three.js […] y cambia los modelos 2d que hiciste
   con svg a three.js para que sean 3D». Regla vigente (verificación 120):
   cada figura se ve en 2D por defecto y el interruptor «2D | 3D» la cambia.

   · three.js r188 (npm three@0.188.0, licencia MIT). El módulo ES, fijado en
     jsDelivr, se descarga solo la primera vez que alguien pide 3D (import
     dinámico desde este script clásico): sin mapa de importación ni
     complementos; la cámara orbital es propia.
   · La escena se arma desde cero con primitivas de three.js usando la figura
     viva como plano: cada relleno es un volumen extruido con bisel
     (ExtrudeGeometry), cada trazo una moldura, cada punta de flecha su pieza
     y cada texto un rótulo (Sprite) que siempre mira a la cámara. Las partes
     con modelo físico propio (pila, foco, resistencia…) se registran con
     C3D.pieza(figura, parte, fn) y sustituyen a su relieve.
   · La figura 2D sigue en su lugar, transparente, y es la fuente de verdad:
     lo que el laboratorio cambie en ella se refleja en 3D (MutationObserver)
     y tocar una pieza 3D reenvía el clic a su elemento 2D.
   · Un solo WebGLRenderer por página; cada vista copia el cuadro a su propio
     lienzo 2D (los navegadores limitan los contextos WebGL).
   · ?vista=3d en la dirección abre todas las figuras en 3D (pruebas, clase); ?vista=2d, en 2D con el interruptor.
   · G38: <svg data-c3d-modo="3d"> abre en 3D por sí misma; <body data-c3d-raiz="selector"> limita qué zonas se acoplan.
   · G34: en Cibernética I (body data-codigo «CIB1-…», o cualquier página con <body data-c3d="3d">) las figuras
     abren en 3D y sin el interruptor; la figura 2D sigue debajo como fuente, para el lector de pantalla, al
     imprimir y como respaldo si no hay WebGL o no se descarga three.js (entonces vuelve el interruptor).
   · G41 (Cibernética II): también abre en 2D con el interruptor (regla G50).
   · Los lienzos animados (canvas 2D) no tienen formas que leer: cada uno
     registra su escena propia con C3D.lienzo(selector, def) (por ejemplo
     js/3d/c3d-circuitos.js) y la vista la anima con el mismo estado que usa
     el laboratorio para dibujar en 2D.
   · G30 (verificación 132): también lo carga el anexo «Todo Estadística I»
     (materias/est1/anexo-02-todo-estadistica-1.html), con las piezas de sus
     gráficas en js/3d/c3d-est.js. Si un laboratorio rehace todo el contenedor
     de una figura (los pasos de sus problemas), la figura nueva conserva el
     modo 2D o 3D que se eligió en ese lugar.
   · G36: animación de llenado. Una pieza puede pedir su turno con
     api.entra(objeto, orden, fn?, {dur, paso, total}): al encender el 3D (si la
     figura 2D no trae la clase noanim) y con el botón ▶ las piezas aparecen en
     ese orden (al encender: si lo pidió quien usa la página o si el 2D se dibujó animado; nunca con .no-anim o .still); fn(t, objeto) dibuja cada instante (t de 0 a 1) y el estado natural
     de la pieza es el final. Con movimiento reducido no se anima. En 3D, las
     animaciones de entrada de la figura 2D (.est-grow, .sc-pt…) quedan en su
     estado final (css/c3d.css) para que el modelo lea las posiciones definitivas.
   ========================================================================== */
(function () {
  'use strict';
  if (window.C3D) return;
  var URL3 = location.protocol === 'file:' ? 'https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.module.min.js' : new URL('../vendor/three-0.188.0/three.module.min.js', document.currentScript.src).href;
  var RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var GRAD = Math.PI / 180, EL0 = 56 * GRAD, AZ0 = -20 * GRAD, ELMIN = 12 * GRAD, ELMAX = 85 * GRAD, AZMAX = 75 * GRAD;
  var T = null, pT = null, R = null, errR = null, vistas = [], piezas = [], MATS = {}, avisos = {};
  var OMITE = { defs: 1, marker: 1, clipPath: 1, mask: 1, pattern: 1, symbol: 1, linearGradient: 1, radialGradient: 1, filter: 1,
    style: 1, script: 1, title: 1, desc: 1, metadata: 1, foreignObject: 1, image: 1, use: 1 };
  var GRUPO = { g: 1, a: 1, svg: 1, 'switch': 1 };
  var FORMA = { rect: 1, circle: 1, ellipse: 1, line: 1, polyline: 1, polygon: 1, path: 1 };
  var ROLES = /^(button|link|checkbox|radio|switch|tab|option|menuitem|slider|spinbutton)$/;
  var VISTA = (/(?:^|[?&])vista=(2d|3d)(?:&|$)/.exec(location.search) || [])[1] || '', AUTO = VISTA === '3d';
  /* Regla G50 (2026-12-26): todo abre en 2D y three.js se descarga al elegir 3D; solo las páginas 3D por naturaleza (anexos de protoboard y de componentes) llevan <body data-c3d="3d"> */
  /* G55 (2026-12-27): estilo realista en Cibernética I (body data-codigo «CIB1-…» o <body data-c3d-real="si">):
     js/3d/realista.js se pide junto con three.js; luz de estudio, ACES y sombras suaves. Las caras de arriba conservan
     el color exacto del 2D (sin mapeo de tonos) y los costados reflejan el entorno. Otras materias no cambian. */
  /* G65: volumen tipo cubo (no relieve plano) en Cibernética I, o en cualquier página con <body data-c3d-cubo="si"> */
  function esCubo() { var b = document.body; if (!b) return false; var c = b.getAttribute('data-c3d-cubo'); if (c) return c === 'si'; return /^CIB1/.test(b.getAttribute('data-codigo') || ''); }
  function esReal() { var b = document.body; if (!b) return false; var c = b.getAttribute('data-c3d-real'); if (c) return c === 'si'; return /^CIB1/.test(b.getAttribute('data-codigo') || ''); }
  var REALJS = new URL('realista.js', document.currentScript.src).href, pReal = null;
  function cargaReal() {
    if (window.REAL || !esReal()) return Promise.resolve();
    if (!pReal) pReal = new Promise(function (ok) { var s = document.createElement('script'); s.src = REALJS; s.onload = function () { ok(); }; s.onerror = function () { pReal = null; ok(); }; document.head.appendChild(s); });
    return pReal;
  }
  function solo3d() {
    var b = document.body; if (VISTA || !b) return false;
    return b.getAttribute('data-c3d') === '3d';
  }

  function lim(v, a, b) { return v < a ? a : v > b ? b : v; }
  function num(v, d) { var f = parseFloat(v); return isFinite(f) ? f : d; }
  /* figuras altas (diagramas de flujo): giro inicial pequeño para que no queden en diagonal y llenen el lienzo */
  /* modo elegido por lugar: si el laboratorio rehace todo el contenedor (p. ej. los pasos de «Todo Estadística I»), la figura nueva conserva 2D o 3D.
     La clave es el ancestro con id más cercano (que no sea #contenido) y el orden de la figura dentro de él. */
  var memo = {};
  function clave(el) {
    var sel = el.localName === 'svg' ? 'svg' : 'canvas:not(.c3d__cv)';
    for (var a = el.parentElement; a && a !== document.body; a = a.parentElement) if (a.id) {
      if (a.id === 'contenido') return null;
      var i = [].indexOf.call(a.querySelectorAll(sel), el); return i < 0 ? null : a.id + ':' + sel + ':' + i;
    }
    return null;
  }
  function azIni(vb) { return vb.height > vb.width * 1.25 ? -6 * GRAD : AZ0; }
  function dpr() { return Math.min(window.devicePixelRatio || 1, 2); }

  /* ---------------- three.js bajo demanda y un solo renderizador ---------------- */
  function carga() {
    if (!pT) pT = import(URL3).then(function (m) { T = m; return cargaReal().then(function () { return m; }); }, function (e) { pT = null; throw e; });
    return pT;
  }
  function motor() {
    if (R) return R;
    if (errR) throw errR;
    try { R = new T.WebGLRenderer({ antialias: true, alpha: true }); }
    catch (e) { errR = e; throw e; }
    R.setPixelRatio(1); R.setClearColor(0x000000, 0);
    R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;
    if (window.REAL && esReal()) REAL.estudio(T, R, null);
    R.domElement.addEventListener('webglcontextrestored', function () { vistas.forEach(function (v) { v.pide(); }); });
    return R;
  }

  /* ---------------- colores: rgb(), rgba(), degradados (promedio de sus paradas) ---------------- */
  var cvc = null;
  function rgba(v) {
    if (!v || v === 'none' || v === 'transparent') return null;
    var m = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,\/]+([\d.]+)(%)?)?\s*\)$/.exec(v);
    if (m) return [+m[1], +m[2], +m[3], m[4] == null ? 1 : parseFloat(m[4]) / (m[5] ? 100 : 1)];
    var u = /url\(\s*["']?#([^"')]+)["']?\s*\)\s*(.*)$/.exec(v);
    if (u) {
      var g = document.getElementById(u[1]);
      if (g && /Gradient$/.test(g.localName)) return degradado(g);
      return u[2] && u[2] !== 'none' ? rgba(u[2]) : null;
    }
    if (!cvc) cvc = document.createElement('canvas').getContext('2d');
    cvc.fillStyle = '#000'; cvc.fillStyle = v; var s = String(cvc.fillStyle);
    if (s.charAt(0) === '#' && s.length === 7) return [parseInt(s.substr(1, 2), 16), parseInt(s.substr(3, 2), 16), parseInt(s.substr(5, 2), 16), 1];
    return /^rgba?\(/.test(s) && s !== v ? rgba(s) : null;
  }
  function degradado(g) {
    var p = [], n = 0;
    while (g && !p.length && n++ < 5) {
      p = [].slice.call(g.querySelectorAll('stop'));
      if (!p.length) { var h = g.getAttribute('href') || g.getAttribute('xlink:href'); g = h && h.charAt(0) === '#' ? document.getElementById(h.slice(1)) : null; }
    }
    if (!p.length) return [128, 128, 128, 1];
    var t = [0, 0, 0, 0];
    p.forEach(function (q) { var cs = getComputedStyle(q), c = rgba(cs.stopColor) || [0, 0, 0, 1]; t[0] += c[0]; t[1] += c[1]; t[2] += c[2]; t[3] += c[3] * num(cs.stopOpacity, 1); });
    return [t[0] / p.length, t[1] / p.length, t[2] / p.length, t[3] / p.length];
  }
  function claro(c, k) { return [c[0] + (255 - c[0]) * k, c[1] + (255 - c[1]) * k, c[2] + (255 - c[2]) * k, c[3]]; }
  function colT(c) { return new T.Color().setRGB(c[0] / 255, c[1] / 255, c[2] / 255, T.SRGBColorSpace); }
  /* tapa superior sin sombreado (el color exacto de la figura 2D, LEC-026) y costados con luz */
  function mats(c, a) {
    var k = Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ',' + a.toFixed(2);
    if (MATS[k]) return MATS[k];
    var col = colT(c), tr = a < 0.985;
    if (window.REAL && esReal()) {
      var tapa = new T.MeshBasicMaterial({ color: col, transparent: tr, opacity: a, depthWrite: !tr }); tapa.toneMapped = false;
      return (MATS[k] = [tapa, new T.MeshStandardMaterial({ color: col, roughness: 0.42, metalness: 0, envMapIntensity: 0.9, transparent: tr, opacity: a, depthWrite: !tr })]);
    }
    return (MATS[k] = [new T.MeshBasicMaterial({ color: col, transparent: tr, opacity: a, depthWrite: !tr }),
      new T.MeshLambertMaterial({ color: col, transparent: tr, opacity: a, depthWrite: !tr })]);
  }

  /* ---------------- geometría 2D ---------------- */
  /* Chrome devuelve SVGMatrix (heredado) en getScreenCTM: su multiply no acepta DOMMatrix; todo se pasa a DOMMatrix */
  function dm(M) { return new DOMMatrix([M.a, M.b, M.c, M.d, M.e, M.f]); }
  function ap(M, x, y) { return [M.a * x + M.c * y + M.e, M.b * x + M.d * y + M.f]; }
  function escM(M) { return Math.sqrt(Math.abs(M.a * M.d - M.b * M.c)) || 1; }
  function area(p) { var a = 0; for (var i = 0, j = p.length - 1; i < p.length; j = i++) a += (p[j][0] - p[i][0]) * (p[j][1] + p[i][1]); return a / 2; }
  function dentroP(p, x, y) {
    var d = false;
    for (var i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) d = !d;
    return d;
  }
  function dentroPs(ps, x, y) { var n = 0; for (var i = 0; i < ps.length; i++) if (dentroP(ps[i], x, y)) n++; return n % 2 === 1; }
  function cajaPs(ps) {
    var b = [Infinity, Infinity, -Infinity, -Infinity];
    ps.forEach(function (p) { p.forEach(function (q) { if (q[0] < b[0]) b[0] = q[0]; if (q[1] < b[1]) b[1] = q[1]; if (q[0] > b[2]) b[2] = q[0]; if (q[1] > b[3]) b[3] = q[1]; }); });
    return b;
  }
  function fuera(r, x, y) { return x < r[0] || x > r[2] || y < r[1] || y > r[3]; }
  /* recorte de un polígono contra el rectángulo de un clip-path (Sutherland–Hodgman) */
  function recorta(p, r) {
    var lados = [function (q) { return q[0] >= r[0]; }, function (q) { return q[0] <= r[2]; }, function (q) { return q[1] >= r[1]; }, function (q) { return q[1] <= r[3]; }];
    var corte = [function (a, b) { var t = (r[0] - a[0]) / (b[0] - a[0]); return [r[0], a[1] + t * (b[1] - a[1])]; }, function (a, b) { var t = (r[2] - a[0]) / (b[0] - a[0]); return [r[2], a[1] + t * (b[1] - a[1])]; },
      function (a, b) { var t = (r[1] - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), r[1]]; }, function (a, b) { var t = (r[3] - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), r[3]]; }];
    var out = p;
    for (var k = 0; k < 4 && out.length; k++) {
      var ent = out; out = [];
      for (var i = 0; i < ent.length; i++) {
        var a = ent[i], b = ent[(i + 1) % ent.length], ia = lados[k](a), ib = lados[k](b);
        if (ia) out.push(a);
        if (ia !== ib) out.push(corte[k](a, b));
      }
    }
    return out;
  }
  /* tramo de un segmento dentro de un rectángulo {x, y, width, height}; null si queda fuera */
  function segmento(p, v) {
    var a = p[0], b = p[1], t0 = 0, t1 = 1, dx = b[0] - a[0], dy = b[1] - a[1];
    var q = [[-dx, a[0] - v.x], [dx, v.x + v.width - a[0]], [-dy, a[1] - v.y], [dy, v.y + v.height - a[1]]];
    for (var i = 0; i < 4; i++) {
      if (!q[i][0]) { if (q[i][1] < 0) return null; continue; }
      var t = q[i][1] / q[i][0]; if (q[i][0] < 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t);
    }
    return t0 < t1 ? [[a[0] + t0 * dx, a[1] + t0 * dy], [a[0] + t1 * dx, a[1] + t1 * dy]] : null;
  }
  function limpiaP(p) {
    var o = [];
    p.forEach(function (q) { var u = o[o.length - 1]; if (!u || Math.abs(u[0] - q[0]) + Math.abs(u[1] - q[1]) > 1e-6) o.push(q); });
    if (o.length > 2) { var a = o[0], z = o[o.length - 1]; if (Math.abs(a[0] - z[0]) + Math.abs(a[1] - z[1]) < 1e-6) o.pop(); }
    return o;
  }
  /* agujeros por paridad (como fill-rule evenodd): cada subtrazado se anida en el menor que lo contiene */
  function anida(polys) {
    var it = polys.map(function (p) { return { p: p, a: Math.abs(area(p)), b: cajaPs([p]), d: 0, pa: null }; }).filter(function (x) { return x.a > 0.25; });
    it.sort(function (u, v) { return v.a - u.a; });
    it.forEach(function (x, i) {
      for (var j = i - 1; j >= 0; j--) {
        var y = it[j]; if (y.a <= x.a) continue;
        if (x.b[0] < y.b[0] - 0.01 || x.b[2] > y.b[2] + 0.01 || x.b[1] < y.b[1] - 0.01 || x.b[3] > y.b[3] + 0.01) continue;
        if (dentroP(y.p, x.p[0][0], x.p[0][1]) || dentroP(y.p, (x.b[0] + x.b[2]) / 2, (x.b[1] + x.b[3]) / 2)) { x.pa = y; x.d = y.d + 1; break; }
      }
    });
    var out = [];
    it.forEach(function (x) { if (x.d % 2 === 0) { x.f = { p: x.p, h: [] }; out.push(x.f); } });
    it.forEach(function (x) { if (x.d % 2 === 1 && x.pa && x.pa.f) x.pa.f.h.push(x.p); });
    return out;
  }
  function firmaF(fs) { return fs.map(function (f) { return [f.p].concat(f.h).map(function (p) { return p.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '); }).join('/'); }).join(';'); }
  function firmaP(p) { return p.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '); }

  /* lector de datos de trazado (M L H V C S Q T A Z, absolutos y relativos) → subtrazados aplanados */
  function trazos(d) {
    var out = [], i = 0, n = d.length, cmd = '', pc = '', cur = null, x = 0, y = 0, x0 = 0, y0 = 0, kx = 0, ky = 0;
    function sep() { while (i < n && /[\s,]/.test(d.charAt(i))) i++; }
    function nu() { sep(); var m = /^[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/.exec(d.slice(i, i + 40)); if (!m) throw 0; i += m[0].length; return parseFloat(m[0]); }
    function fl() { sep(); var c = d.charAt(i); if (c !== '0' && c !== '1') throw 0; i++; return c === '1'; }
    function sub() { if (!cur) { cur = { p: [[x, y]], c: false }; out.push(cur); } }
    function lin(a, b) { sub(); x = a; y = b; cur.p.push([x, y]); }
    function cub(x1, y1, x2, y2, ex, ey) {
      sub(); var sx = x, sy = y, L = Math.hypot(x1 - sx, y1 - sy) + Math.hypot(x2 - x1, y2 - y1) + Math.hypot(ex - x2, ey - y2), k = lim(Math.ceil(L / 5), 3, 32);
      for (var t = 1; t <= k; t++) { var u = t / k, v = 1 - u; cur.p.push([v * v * v * sx + 3 * v * v * u * x1 + 3 * v * u * u * x2 + u * u * u * ex, v * v * v * sy + 3 * v * v * u * y1 + 3 * v * u * u * y2 + u * u * u * ey]); }
      x = ex; y = ey; kx = x2; ky = y2;
    }
    function cua(qx, qy, ex, ey) {
      sub(); var sx = x, sy = y, L = Math.hypot(qx - sx, qy - sy) + Math.hypot(ex - qx, ey - qy), k = lim(Math.ceil(L / 5), 3, 24);
      for (var t = 1; t <= k; t++) { var u = t / k, v = 1 - u; cur.p.push([v * v * sx + 2 * v * u * qx + u * u * ex, v * v * sy + 2 * v * u * qy + u * u * ey]); }
      x = ex; y = ey; kx = qx; ky = qy;
    }
    function arc(rx, ry, fi, fa, fs, ex, ey) {
      sub(); var sx = x, sy = y;
      rx = Math.abs(rx); ry = Math.abs(ry);
      if (!rx || !ry || (sx === ex && sy === ey)) { lin(ex, ey); return; }
      var f = fi * GRAD, cf = Math.cos(f), sf = Math.sin(f), dx = (sx - ex) / 2, dy = (sy - ey) / 2, xp = cf * dx + sf * dy, yp = -sf * dx + cf * dy;
      var la = xp * xp / (rx * rx) + yp * yp / (ry * ry); if (la > 1) { la = Math.sqrt(la); rx *= la; ry *= la; }
      var nn = rx * rx * ry * ry - rx * rx * yp * yp - ry * ry * xp * xp, dd = rx * rx * yp * yp + ry * ry * xp * xp;
      var co = Math.sqrt(Math.max(0, nn / dd)) * (fa === fs ? -1 : 1), cxp = co * rx * yp / ry, cyp = -co * ry * xp / rx;
      var ccx = cf * cxp - sf * cyp + (sx + ex) / 2, ccy = sf * cxp + cf * cyp + (sy + ey) / 2;
      var ux = (xp - cxp) / rx, uy = (yp - cyp) / ry, vx = (-xp - cxp) / rx, vy = (-yp - cyp) / ry;
      var t1 = Math.atan2(uy, ux), dt = Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
      if (!fs && dt > 0) dt -= 2 * Math.PI; else if (fs && dt < 0) dt += 2 * Math.PI;
      var k = Math.max(4, Math.ceil(Math.abs(dt) / (Math.PI / 18)));
      for (var j = 1; j < k; j++) { var t = t1 + dt * j / k, px = rx * Math.cos(t), py = ry * Math.sin(t); cur.p.push([cf * px - sf * py + ccx, sf * px + cf * py + ccy]); }
      cur.p.push([ex, ey]); x = ex; y = ey;
    }
    try {
      while (i < n) {
        sep(); if (i >= n) break;
        var ch = d.charAt(i);
        if (/[A-Za-z]/.test(ch)) { cmd = ch; i++; } else if (!cmd || cmd === 'Z' || cmd === 'z') break;
        var rel = cmd >= 'a', C = cmd.toUpperCase(), ox = rel ? x : 0, oy = rel ? y : 0, a, b, c, e, f, g;
        if (C === 'M') { x = x0 = nu() + ox; y = y0 = nu() + oy; cur = { p: [[x, y]], c: false }; out.push(cur); cmd = rel ? 'l' : 'L'; }
        else if (C === 'L') { a = nu() + ox; lin(a, nu() + oy); }
        else if (C === 'H') lin(nu() + ox, y);
        else if (C === 'V') lin(x, nu() + oy);
        else if (C === 'C') { a = nu() + ox; b = nu() + oy; c = nu() + ox; e = nu() + oy; f = nu() + ox; g = nu() + oy; cub(a, b, c, e, f, g); }
        else if (C === 'S') { a = pc === 'C' || pc === 'S' ? 2 * x - kx : x; b = pc === 'C' || pc === 'S' ? 2 * y - ky : y; c = nu() + ox; e = nu() + oy; f = nu() + ox; g = nu() + oy; cub(a, b, c, e, f, g); }
        else if (C === 'Q') { a = nu() + ox; b = nu() + oy; c = nu() + ox; cua(a, b, c, nu() + oy); }
        else if (C === 'T') { a = pc === 'Q' || pc === 'T' ? 2 * x - kx : x; b = pc === 'Q' || pc === 'T' ? 2 * y - ky : y; c = nu() + ox; cua(a, b, c, nu() + oy); }
        else if (C === 'A') { a = nu(); b = nu(); c = nu(); e = fl(); f = fl(); g = nu() + ox; arc(a, b, c, e, f, g, nu() + oy); }
        else if (C === 'Z') { if (cur) cur.c = true; x = x0; y = y0; cur = null; cmd = ''; }
        else break;
        pc = C;
      }
    } catch (er) { /* datos incompletos: se usa lo leído hasta ahí */ }
    return out;
  }
  function lon(el, cs, prop) {
    var v = cs.getPropertyValue(prop), f = parseFloat(v);
    if (/px$/.test(v) && isFinite(f)) return f;
    try { return el[prop].animVal.value; } catch (e) { return num(el.getAttribute(prop), 0); }
  }
  function esquina(P, cx, cy, rx, ry, a0, a1) { for (var k = 0; k <= 6; k++) { var t = (a0 + (a1 - a0) * k / 6) * GRAD; P.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]); } }
  /* subtrazados de una forma básica en su propio sistema de coordenadas; la geometría efectiva
     (propiedades CSS x, y, width, r…, que también reflejan transiciones) manda sobre el atributo */
  function geo(el, tag, cs) {
    var P = [];
    if (tag === 'path') return trazos(el.getAttribute('d') || '');
    if (tag === 'rect') {
      var x = lon(el, cs, 'x'), y = lon(el, cs, 'y'), w = lon(el, cs, 'width'), h = lon(el, cs, 'height');
      if (!(w > 0 && h > 0)) return [];
      var rx = cs.getPropertyValue('rx'), ry = cs.getPropertyValue('ry');
      rx = /px$/.test(rx) ? parseFloat(rx) : NaN; ry = /px$/.test(ry) ? parseFloat(ry) : NaN;
      if (isNaN(rx) && isNaN(ry)) { rx = num(el.getAttribute('rx'), NaN); ry = num(el.getAttribute('ry'), NaN); }
      if (isNaN(rx)) rx = isNaN(ry) ? 0 : ry; if (isNaN(ry)) ry = rx;
      rx = lim(rx, 0, w / 2); ry = lim(ry, 0, h / 2);
      if (rx < 0.2 || ry < 0.2) P = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
      else { esquina(P, x + w - rx, y + ry, rx, ry, -90, 0); esquina(P, x + w - rx, y + h - ry, rx, ry, 0, 90); esquina(P, x + rx, y + h - ry, rx, ry, 90, 180); esquina(P, x + rx, y + ry, rx, ry, 180, 270); }
      return [{ p: P, c: true }];
    }
    if (tag === 'circle' || tag === 'ellipse') {
      var cx = lon(el, cs, 'cx'), cy = lon(el, cs, 'cy'), ax, ay;
      if (tag === 'circle') ax = ay = lon(el, cs, 'r'); else { ax = lon(el, cs, 'rx'); ay = lon(el, cs, 'ry'); }
      if (!(ax > 0 && ay > 0)) return [];
      var k = lim(Math.round(Math.max(ax, ay) / 1.5), 16, 64);
      for (var j = 0; j < k; j++) { var t = j / k * 2 * Math.PI; P.push([cx + ax * Math.cos(t), cy + ay * Math.sin(t)]); }
      return [{ p: P, c: true }];
    }
    if (tag === 'line') {
      var g = function (a) { try { return el[a].animVal.value; } catch (e) { return num(el.getAttribute(a), 0); } };
      return [{ p: [[g('x1'), g('y1')], [g('x2'), g('y2')]], c: false }];
    }
    if (tag === 'polyline' || tag === 'polygon') {
      var pl = el.points, pts = [];
      for (var q = 0; pl && q < pl.numberOfItems; q++) { var pt = pl.getItem(q); pts.push([pt.x, pt.y]); }
      return pts.length > 1 ? [{ p: pts, c: tag === 'polygon' }] : [];
    }
    return [];
  }
  /* guiones (stroke-dasharray) a lo largo de una polilínea */
  function guiones(P, arr, off) {
    arr = arr.map(function (v) { return Math.max(v, 0.01); }); if (arr.length % 2) arr = arr.concat(arr);
    var tot = arr.reduce(function (u, v) { return u + v; }, 0); if (!(tot > 0.05)) return [P];
    var out = [], cur = null, idx = 0, rest = arr[0], on = true, n = 0;
    off = ((off % tot) + tot) % tot;
    while (off > 0) { if (off >= rest) { off -= rest; idx = (idx + 1) % arr.length; rest = arr[idx]; on = !on; } else { rest -= off; off = 0; } }
    if (on) { cur = [P[0]]; out.push(cur); }
    for (var i = 0; i + 1 < P.length; i++) {
      var a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = 0;
      while (L - t > rest) {
        t += rest; var q = [a[0] + (b[0] - a[0]) * t / L, a[1] + (b[1] - a[1]) * t / L];
        if (on) cur.push(q); else { cur = [q]; out.push(cur); }
        on = !on; idx = (idx + 1) % arr.length; rest = arr[idx];
        if (++n > 3000) return [P];
      }
      rest -= L - t; if (on) cur.push(b);
    }
    return out.filter(function (p) { return p.length > 1; });
  }
  function giro(p, a, b) {
    var ux = a[0] - p[0], uy = a[1] - p[1], vx = b[0] - a[0], vy = b[1] - a[1], d = Math.hypot(ux, uy) * Math.hypot(vx, vy);
    return d ? Math.acos(lim((ux * vx + uy * vy) / d, -1, 1)) : 0;
  }
  function porUrl(v, tipo) {
    var u = /url\(\s*["']?#([^"')]+)/.exec(v || ''); if (!u) return null;
    var e = document.getElementById(u[1]); return e && e.localName === tipo ? e : null;
  }
  /* rectángulo (en coordenadas de la figura) de un clip-path; los recortes anidados se intersecan */
  function clipDe(el, cs, inv, padre) {
    var cp = cs.clipPath && cs.clipPath !== 'none' ? porUrl(cs.clipPath, 'clipPath') : null; if (!cp) return padre;
    var ctm = el.getScreenCTM(); if (!ctm) return padre;
    var M = dm(inv.multiply(ctm)), ps = [];
    [].forEach.call(cp.children, function (k) {
      if (!FORMA[k.localName]) return;
      var Mk = M, tb = k.transform && k.transform.baseVal.consolidate(); if (tb) Mk = M.multiply(tb.matrix);
      geo(k, k.localName, getComputedStyle(k)).forEach(function (g) { ps.push(g.p.map(function (q) { return ap(Mk, q[0], q[1]); })); });
    });
    if (!ps.length) return padre;
    var b = cajaPs(ps);
    return padre ? [Math.max(b[0], padre[0]), Math.max(b[1], padre[1]), Math.min(b[2], padre[2]), Math.min(b[3], padre[3])] : b;
  }
  /* el elemento al que se reenvía el clic: el propio, si él o un ancestro responde a clics */
  function clicable(el, svg) {
    for (var e = el; e && e !== svg && e.nodeType === 1; e = e.parentNode) {
      var r = e.getAttribute('role');
      if (e.hasAttribute('onclick') || (r && ROLES.test(r)) || (e.hasAttribute('tabindex') && e.getAttribute('tabindex') !== '-1') || (e.localName === 'a' && (e.hasAttribute('href') || e.hasAttribute('xlink:href')))) return e;
    }
    return getComputedStyle(el).cursor === 'pointer' ? el : null;
  }
  /* renglones de un texto: cada tspan con posición propia es un renglón; si no, una sola línea
     con sus tramos de estilo (tspan en línea) */
  function lineasTexto(t) {
    var hijos = [].filter.call(t.childNodes, function (n) { return n.nodeType === 1 ? n.localName === 'tspan' : n.nodeType === 3 && /\S/.test(n.nodeValue); });
    var conPos = hijos.length > 1 && hijos.every(function (n) { return n.nodeType === 1; }) &&
      hijos.some(function (n) { return n.hasAttribute('x') || n.hasAttribute('y') || n.hasAttribute('dy') || n.hasAttribute('dx'); });
    if (conPos) return hijos.map(function (n) { return { el: n, runs: [{ s: n.textContent.replace(/\s+/g, ' ').trim(), el: n }] }; });
    var runs = [];
    (function rec(n, e) { [].forEach.call(n.childNodes, function (c) { if (c.nodeType === 3) { if (c.nodeValue) runs.push({ s: c.nodeValue.replace(/\s+/g, ' '), el: e }); } else if (c.nodeType === 1 && (c.localName === 'tspan' || c.localName === 'a')) rec(c, c); }); })(t, t);
    if (runs.length) { runs[0].s = runs[0].s.replace(/^ /, ''); runs[runs.length - 1].s = runs[runs.length - 1].s.replace(/ $/, ''); }
    return [{ el: t, runs: runs.filter(function (r) { return r.s; }) }];
  }

  /* ---------------- piezas de three.js ---------------- */
  function libera(o) {
    o.traverse(function (k) {
      if (k.geometry) k.geometry.dispose();
      if (k.isSprite && k.material) { if (k.material.map) k.material.map.dispose(); k.material.dispose(); }
      if (k.userData && k.userData.propio) [].concat(k.material).forEach(function (m) { if (m) m.dispose(); });
    });
  }

  /* ---------------- una figura acoplada ---------------- */
  var BOT = [['izq', '⟲', 'Girar a la izquierda'], ['der', '⟳', 'Girar a la derecha'], ['arr', '▲', 'Ver desde más arriba'],
    ['aba', '▼', 'Ver desde más abajo'], ['mas', '+', 'Acercar'], ['men', '−', 'Alejar'], ['ini', '◎', 'Volver a la vista inicial']];
  function Vista(svg, def) {
    var s = this, slot = svg.parentNode;
    s.svg = svg; svg.__c3d = s; vistas.push(s); s.def = def || null; s.clave = clave(svg);
    s.m = '2d'; s.cache = new Map(); s.clics = []; s.lift = new Map(); s.rz = null; s.foco = null;
    var vb = def ? { x: 0, y: 0, width: def.ancho, height: def.alto } : svg.viewBox.baseVal; s.vb = { x: vb.x, y: vb.y, width: vb.width, height: vb.height };
    s.e0 = def && def.el0 != null ? def.el0 * GRAD : EL0; s.a0 = def && def.az0 != null ? def.az0 * GRAD : azIni(vb);
    /* G34: giro inicial propio de una figura SVG (<svg data-c3d-el="38" data-c3d-az="-14">, en grados) */
    if (!def && svg.hasAttribute('data-c3d-el')) s.e0 = lim(num(svg.getAttribute('data-c3d-el'), 56) * GRAD, ELMIN, ELMAX);
    if (!def && svg.hasAttribute('data-c3d-az')) s.a0 = lim(num(svg.getAttribute('data-c3d-az'), -20) * GRAD, -AZMAX, AZMAX);
    s.D = Math.max(vb.width, vb.height); s.cx = vb.x + vb.width / 2; s.cy = vb.y + vb.height / 2;
    var w = s.w = document.createElement('div'); w.className = 'c3d'; w.setAttribute('data-modo', '2d'); w.__vista = s;
    w.innerHTML = '<div class="c3d__cab"><span class="c3d__msg" aria-hidden="true"></span><span class="visually-hidden c3d__vivo" aria-live="polite"></span>' +
      '<div class="c3d__modo" role="group" aria-label="Tipo de vista de la figura">' +
      '<button type="button" data-m="2d" aria-pressed="true" title="Figura plana (2D)">2D</button>' +
      '<button type="button" data-m="3d" aria-pressed="false" title="Modelo en 3D hecho con three.js">3D</button></div></div><div class="c3d__lienzo"></div>';
    /* G55: <svg data-c3d-modo="2d"> abre en 2D con el interruptor aunque la página sea 3D por naturaleza (datasheets del anexo A.1) */
    s.solo = solo3d() && !(svg.getAttribute && svg.getAttribute('data-c3d-modo') === '2d'); if (s.solo) w.classList.add('c3d--solo3d');
    if (!def && vb.width < 200) w.classList.add('c3d--mini');
    slot.insertBefore(w, svg);
    s.cab = w.firstChild; s.lz = w.lastChild; s.lz.appendChild(svg);
    w.querySelector('.c3d__modo').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { s.pidio = true; s.modo(b.getAttribute('data-m')); } });
    if (window.ResizeObserver) {
      /* se atiende en el siguiente cuadro: así los cambios propios (relleno inferior, lienzo) no provocan el aviso «ResizeObserver loop» */
      s.ro = new ResizeObserver(function () { if (s.rafRO) return; s.rafRO = requestAnimationFrame(function () { s.rafRO = 0; s.alinea(); if (s.m === '3d') { if (s.espera) s.enciende(); else s.mide(); } }); });
      s.ro.observe(svg); s.ro.observe(w);
    }
    svg.addEventListener('focusin', function (e) { if (s.m !== '3d') return; s.foco = e.target.closest ? (e.target.closest('[tabindex],[role]') || e.target) : e.target; s.realza(s.foco); });
    svg.addEventListener('focusout', function () { s.foco = null; if (s.m === '3d') s.realza(null); });
    s.alinea();
    /* el laboratorio volvió a dibujar la figura (otro SVG en el mismo lugar): conserva el modo que se eligió */
    /* G38: <svg data-c3d-modo="3d"> abre en 3D aunque la página sea 2D, salvo que se haya elegido 2D (botón, memoria o ?vista=2d) */
    var pide3d = ((svg.getAttribute && svg.getAttribute('data-c3d-modo') === '3d')) && VISTA !== '2d' && !(slot && slot.__c3dModo === '2d') && !(s.clave && memo[s.clave] === '2d');
    if (s.solo || AUTO || pide3d || (slot && slot.__c3dModo === '3d') || (s.clave && memo[s.clave] === '3d')) setTimeout(function () { s.modo('3d'); }, 30);
  }
  var V = Vista.prototype;
  V.alinea = function () {
    var r = this.svg.getBoundingClientRect(), rw = this.w.getBoundingClientRect(), vis = r.width > 1 && r.height > 1;
    this.w.classList.toggle('c3d--oculta', !vis);
    if (vis) { this.cab.style.paddingLeft = Math.max(0, Math.round(r.left - rw.left)) + 'px'; this.cab.style.paddingRight = Math.max(0, Math.round(rw.right - r.right)) + 'px'; }
  };
  V.msg = function (t) { this.cab.firstChild.textContent = t || ''; };
  V.anuncia = function (t) { var v = this.cab.children[1]; v.textContent = ''; setTimeout(function () { v.textContent = t; }, 40); };
  V.botones = function (m) { [].forEach.call(this.w.querySelectorAll('.c3d__modo button'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-m') === m)); }); };
  V.modo = function (m) {
    var s = this; if ((m !== '2d' && m !== '3d') || m === s.m) { s.pidio = false; return; }
    s.m = m; s.w.setAttribute('data-modo', m); s.botones(m);
    if (s.w.parentNode) s.w.parentNode.__c3dModo = m;
    if (s.clave) memo[s.clave] = m;
    if (m === '2d') { s.apaga(); s.anuncia('Vista 2D de la figura'); return; }
    if (s.sin) s.sin.hidden = true;
    s.msg('Cargando la vista 3D…');
    carga().then(function () { if (s.m === '3d') { motor(); s.enciende(); } }).catch(function (e) { s.falla(e); });
  };
  V.enciende = function () {
    var s = this, r = s.svg.getBoundingClientRect();
    if (!s.cv) s.monta();
    if (r.width < 2 || r.height < 2 || (!s.def && !s.svg.getScreenCTM())) { s.espera = true; s.msg(''); return; }
    s.espera = false; s.w.classList.add('c3d--3d');
    try { s.construye(); } catch (e) { s.falla(e); return; }
    s.msg('');
    s.mide(); s.encuadra(); s.v = { el: s.e0, az: s.a0, zoom: 1 }; s.v1 = { el: s.e0, az: s.a0, zoom: 1 };
    /* en un lienzo solo cuentan sus atributos: su laboratorio vuelve a fijar width y height al redibujar con datos nuevos */
    s.mo.observe(s.svg, s.def ? { attributes: true } : { subtree: true, childList: true, attributes: true, characterData: true });
    /* llenado al encender: si lo pidió quien usa la página o si la figura 2D se dibujó con animación; nunca con las animaciones de la página apagadas */
    if (!s.def && !s.svg.closest('.no-anim, .still') && (s.pidio || !s.svg.classList.contains('noanim'))) s.llena(false);
    s.pidio = false;
    s.pide(); s.sigueAnim();
    s.anuncia(s.def ? 'Vista 3D lista. Arrastra para girar; los controles del laboratorio cambian el modelo igual que en 2D.' : 'Vista 3D lista. Arrastra para girar; las piezas responden igual que en 2D.');
  };
  V.apaga = function () {
    var s = this; s.w.classList.remove('c3d--3d'); s.lz.style.paddingBottom = ''; s.espera = false; s.msg('');
    if (s.mo) s.mo.disconnect(); clearTimeout(s.tp); clearTimeout(s.ta); s.tp = 0;
    if (s.ll) { s.ll = null; s.llenado(Infinity); }
    s.realza(null);
  };
  V.falla = function (e) {
    var s = this, gl = !!errR || /webgl/i.test(String(e && e.message));
    s.m = '2d'; s.w.setAttribute('data-modo', '2d'); s.botones('2d'); s.apaga();
    /* sin 3D posible: vuelve el interruptor para reintentar (G34) */
    s.w.classList.remove('c3d--solo3d');
    if (s.w.parentNode) s.w.parentNode.__c3dModo = '2d';
    if (!s.sin) { s.sin = document.createElement('p'); s.sin.className = 'c3d__sin'; s.sin.setAttribute('role', 'status'); s.w.appendChild(s.sin); }
    s.sin.hidden = false;
    s.sin.textContent = gl ? 'Este navegador no puede dibujar en 3D (WebGL no está disponible); la vista 2D muestra lo mismo.'
      : 'No se pudo descargar el motor 3D (three.js). Revisa tu conexión e inténtalo de nuevo; la vista 2D muestra lo mismo.';
    /* un solo aviso por página y por causa (sin WebGL o sin descarga), no uno por figura */
    var k = gl ? 'gl' : 'red'; if (window.console && !avisos[k]) { avisos[k] = 1; console.warn('C3D:', e); }
  };
  V.monta = function () {
    var s = this, cv = s.cv = document.createElement('canvas'), et = (s.def && s.def.titulo) || s.svg.getAttribute('aria-label') || '';
    cv.className = 'c3d__cv'; cv.tabIndex = 0; cv.setAttribute('role', 'img');
    cv.setAttribute('aria-label', 'Modelo 3D de la figura' + (et ? ': ' + et : '') + '. Flechas para girar, + y − para acercar, 0 para la vista inicial.');
    s.lz.appendChild(cv); s.ctx = cv.getContext('2d');
    var ctl = document.createElement('div'); ctl.className = 'c3d__ctl'; ctl.setAttribute('role', 'toolbar'); ctl.setAttribute('aria-label', 'Controles de la vista 3D');
    ctl.innerHTML = BOT.map(function (b) { return '<button type="button" class="c3d__b" data-a="' + b[0] + '" aria-label="' + b[2] + '" title="' + b[2] + '"><span aria-hidden="true">' + b[1] + '</span></button>'; }).join('') +
      '<button type="button" class="c3d__b c3d__lle" data-a="lle" hidden aria-label="Repetir la animación de llenado" title="Repetir la animación de llenado"><span aria-hidden="true">▶</span></button>';
    s.bLl = ctl.lastChild;
    var ay = document.createElement('p'); ay.className = 'c3d__ayuda';
    var qu = s.def ? 'los controles del laboratorio lo cambian como en 2D' : null;
    ay.innerHTML = '<span class="c3d__raton">Arrastra para girar · Ctrl + rueda para acercar · ' + (qu || 'haz clic en las piezas como en 2D') + '</span>' +
      '<span class="c3d__tactil">Desliza de lado para girar · ▲ ▼ para inclinar · ' + (qu || 'toca las piezas como en 2D') + '</span>';
    s.w.insertBefore(ctl, s.sin || null); s.w.insertBefore(ay, s.sin || null);
    ctl.addEventListener('click', function (e) {
      var b = e.target.closest('button'), a = b && b.getAttribute('data-a'); if (!a) return;
      if (a === 'izq') s.gira(-15, 0); else if (a === 'der') s.gira(15, 0); else if (a === 'arr') s.gira(0, 8); else if (a === 'aba') s.gira(0, -8);
      else if (a === 'mas') s.acerca(1.2); else if (a === 'men') s.acerca(1 / 1.2); else if (a === 'ini') s.reinicia(); else if (a === 'lle') s.llena(true);
    });
    s.eventos();
    s.escena();
    s.mo = new MutationObserver(function (ms) { if (ms.some(relevante)) s.programa(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { s.enVista = es[es.length - 1].isIntersecting; if (s.enVista && s.sucio) s.pide(); }, { rootMargin: '120px' }).observe(cv);
  };
  function relevante(m) {
    var t = m.target;
    if (t.nodeType === 1 && t.classList && t.classList.contains('tt-hit')) return false;
    if (m.type === 'childList') {
      var n = [].slice.call(m.addedNodes).concat([].slice.call(m.removedNodes));
      if (n.length && n.every(function (x) { return x.nodeType === 1 && x.classList && x.classList.contains('tt-hit'); })) return false;
    }
    return true;
  }
  V.eventos = function () {
    var s = this, cv = s.cv;
    cv.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      s.arr = { x: e.clientX, y: e.clientY, id: e.pointerId, mov: 0, tipo: e.pointerType };
      try { cv.setPointerCapture(e.pointerId); } catch (x) { /* sin captura */ }
    });
    cv.addEventListener('pointermove', function (e) {
      var a = s.arr;
      if (a && a.id === e.pointerId) {
        var dx = e.clientX - a.x, dy = e.clientY - a.y; a.x = e.clientX; a.y = e.clientY; a.mov += Math.abs(dx) + Math.abs(dy);
        if (a.mov > 5) {
          s.v.az = s.v1.az = lim(s.v.az - dx * 0.008, -AZMAX, AZMAX);
          if (a.tipo !== 'touch') s.v.el = s.v1.el = lim(s.v.el + dy * 0.006, ELMIN, ELMAX);
          s.pide();
        }
      } else if (e.pointerType === 'mouse') s.sobre(e);
    });
    cv.addEventListener('pointerup', function (e) { var a = s.arr; s.arr = null; if (a && a.mov <= 5) s.toca(e, a.tipo); });
    cv.addEventListener('pointercancel', function () { s.arr = null; });
    cv.addEventListener('pointerleave', function () { if (!s.arr) { cv.style.cursor = ''; s.realza(s.foco); } });
    cv.addEventListener('wheel', function (e) { if (!e.ctrlKey) return; e.preventDefault(); s.acerca(e.deltaY < 0 ? 1.1 : 1 / 1.1); }, { passive: false });
    cv.addEventListener('keydown', function (e) {
      var k = e.key, h = true;
      if (k === 'ArrowLeft') s.gira(-10, 0); else if (k === 'ArrowRight') s.gira(10, 0); else if (k === 'ArrowUp') s.gira(0, 6); else if (k === 'ArrowDown') s.gira(0, -6);
      else if (k === '+' || k === '=') s.acerca(1.2); else if (k === '-' || k === '_') s.acerca(1 / 1.2); else if (k === '0' || k === 'Home') s.reinicia();
      else h = false;
      if (h) e.preventDefault();
    });
    document.addEventListener('visibilitychange', function () { if (!document.hidden && s.sucio) s.pide(); });
  };
  V.gira = function (da, de) { var v = this.v1; v.az = lim(v.az + da * GRAD, -AZMAX, AZMAX); v.el = lim(v.el + de * GRAD, ELMIN, ELMAX); this.pide(); };
  V.acerca = function (f) { this.v1.zoom = lim(this.v1.zoom * f, 0.6, 3.5); this.pide(); };
  V.reinicia = function () { this.v1 = { el: this.e0, az: this.a0, zoom: 1 }; this.pide(); };
  /* G36: llenado. El reloj empieza en el primer cuadro dibujado (si la figura está fuera de la pantalla, espera a que se vea) */
  V.conTurno = function () { var L = []; this.cache.forEach(function (o) { if (o.userData.entra) L.push(o); }); return L; };
  V.llena = function (aviso) {
    var s = this; if (RM || s.m !== '3d') return;
    s.ll = { t0: 0 }; s.pide();
    if (aviso) s.anuncia('Animación de llenado: las piezas aparecen en orden.');
  };
  V.llenado = function (ahora) {
    var s = this, L = s.conTurno(); if (!L.length) { s.ll = null; return false; }
    var ll = s.ll || { t0: 0 }; if (!ll.t0 && isFinite(ahora)) ll.t0 = ahora;
    var n = 0, e0 = L[0].userData.entra; L.forEach(function (o) { n = Math.max(n, o.userData.entra.n + 1); });
    var paso = Math.min(e0.paso || 120, (e0.total || 2600) / n), vivo = false;
    L.forEach(function (o) {
      var e = o.userData.entra, t = isFinite(ahora) ? (ahora - ll.t0 - e.n * paso) / (e.dur || 520) : 1;
      t = t < 0 ? 0 : t > 1 ? 1 : t; if (t < 1) vivo = true;
      if (e.t === t) return; e.t = t;
      if (e.fn) { try { e.fn(t, o); } catch (x) { e.fn = null; o.visible = true; } }
      else { o.visible = t > 0; var k = t >= 1 ? 1 : Math.max(0.001, 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2)); if (o.isMesh) o.scale.setScalar(k); }
    });
    if (!vivo) s.ll = null;
    return vivo;
  };

  V.escena = function () {
    var s = this, vb = s.vb, D = s.D, e = s.esc = new T.Scene();
    s.cam = new T.PerspectiveCamera(30, 1.6, D / 40, D * 40); s.cam.up.set(0, 0, 1);
    var real = !!(window.REAL && esReal());
    var cielo = new T.HemisphereLight(0xffffff, 0xaab6c6, real ? 1.1 : 2.6); cielo.position.set(0, 0, 1); e.add(cielo);
    var luz = new T.DirectionalLight(real ? 0xFFF7EE : 0xffffff, real ? 1.9 : 1.05); luz.position.set(-0.5 * D, 0.7 * D, 1.5 * D); luz.castShadow = true;
    if (real) { e.environment = REAL.estudio(T, motor(), null); var contra = new T.DirectionalLight(0xDCEBFF, 0.55); contra.position.set(0.6 * D, -0.9 * D, 0.7 * D); e.add(contra); }
    var sc = luz.shadow.camera, L = 0.75 * D; sc.left = -L; sc.right = L; sc.top = L; sc.bottom = -L; sc.near = 0.2 * D; sc.far = 4 * D;
    var ms = s.def && s.def.anima ? 1024 : 2048; luz.shadow.mapSize.set(ms, ms); luz.shadow.bias = -0.0005; luz.shadow.radius = real ? 5 : 3; if (real) luz.shadow.normalBias = 0.002 * D;
    e.add(luz); e.add(luz.target);
    var bg = rgba((s.def && s.def.fondo) || getComputedStyle(s.svg).backgroundColor); if (!bg || bg[3] < 0.5) bg = [255, 255, 255, 1];
    var gr = 0.022 * D, rr = Math.min(14, 0.025 * D), w = vb.width, h = vb.height, x = -w / 2, y = -h / 2, sh = new T.Shape();
    sh.moveTo(x + rr, y); sh.lineTo(x + w - rr, y); sh.quadraticCurveTo(x + w, y, x + w, y + rr); sh.lineTo(x + w, y + h - rr); sh.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    sh.lineTo(x + rr, y + h); sh.quadraticCurveTo(x, y + h, x, y + h - rr); sh.lineTo(x, y + rr); sh.quadraticCurveTo(x, y, x + rr, y);
    var tab = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: gr, bevelEnabled: false, curveSegments: 6 }), new T.MeshLambertMaterial({ color: colT(bg) }));
    if (real) { tab.material.toneMapped = false; tab.material.emissive = colT(bg); tab.material.emissiveIntensity = 0.42; }
    tab.position.z = -gr; tab.receiveShadow = true; tab.castShadow = true; e.add(tab);
    var suelo = new T.Mesh(new T.PlaneGeometry(w * 2.2, h * 2.2), new T.ShadowMaterial({ opacity: real ? 0.18 : 0.14 }));
    suelo.position.z = -gr - 0.003 * D; suelo.receiveShadow = true; e.add(suelo);
    s.zMin = -gr; s.raiz = new T.Group(); e.add(s.raiz);
    s.ray = new T.Raycaster();
  };
  V.mide = function () {
    var s = this; if (!s.cv) return;
    var r = s.svg.getBoundingClientRect(), rl = s.lz.getBoundingClientRect();
    /* la figura se ocultó (pasos de un ejemplo, actividad sin resolver): su vista 3D se oculta con ella (.c3d--oculta) */
    if (r.width < 2 || r.height < 2) { if (s.lz.style.paddingBottom) s.lz.style.paddingBottom = ''; return; }
    var w = r.width, h = Math.round(Math.max(r.height, Math.min(w * (w < 576 ? 0.62 : 0.5), window.innerHeight * 0.8)));
    var st = s.cv.style;
    st.setProperty('left', (r.left - rl.left - s.lz.clientLeft + s.lz.scrollLeft) + 'px', 'important');
    st.setProperty('top', (r.top - rl.top - s.lz.clientTop + s.lz.scrollTop) + 'px', 'important');
    st.setProperty('width', w + 'px', 'important'); st.setProperty('height', h + 'px', 'important'); st.setProperty('min-width', '0', 'important');
    st.borderRadius = getComputedStyle(s.svg).borderRadius;
    var pb = s.m === '3d' && h > r.height + 0.5 ? Math.round(h - r.height) + 'px' : '';
    if (s.lz.style.paddingBottom !== pb) s.lz.style.paddingBottom = pb;
    var d = dpr(), W = Math.round(w * d), H = Math.round(h * d);
    if (W !== s.W || H !== s.H) { s.W = s.cv.width = W; s.H = s.cv.height = H; if (s.v) s.encuadra(); s.pide(); }
  };
  /* distancia que encuadra el tablero completo desde la vista inicial (se conserva el zoom elegido) */
  V.encuadra = function () {
    var s = this, vb = s.vb, P = [], zt = s.zMax || 0;
    if (s.def && s.obj) {
      /* lienzo: el tablero y la caja de cada pieza (un tanque alto no obliga a encuadrar un bloque de su altura) */
      [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) { [s.zMin, 0].forEach(function (z) { P.push(new T.Vector3(a * vb.width / 2, b * vb.height / 2, z)); }); }); });
      s.obj.updateWorldMatrix(true, true);
      s.obj.children.forEach(function (o) {
        if (!o.visible) return;
        if (o.isSprite) { var p = o.position, hx = o.scale.x / 2, hz = o.scale.y / 2; [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) { P.push(new T.Vector3(p.x + a * hx, p.y, p.z + b * hz)); }); }); return; }
        var bx = new T.Box3().setFromObject(o); if (bx.isEmpty()) return;
        [bx.min.x, bx.max.x].forEach(function (x) { [bx.min.y, bx.max.y].forEach(function (y) { [bx.min.z, bx.max.z].forEach(function (z) { P.push(new T.Vector3(x, y, z)); }); }); });
      });
    } else [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) { [s.zMin, zt].forEach(function (z) { P.push(new T.Vector3(a * vb.width / 2, b * vb.height / 2, z)); }); }); });
    s.cam.aspect = (s.W || 16) / (s.H || 10); s.cam.updateProjectionMatrix();
    var v0 = { el: s.e0, az: s.a0, zoom: 1 }; s.d0 = 2 * s.D;
    for (var i = 0; i < 6; i++) {
      s.colocaCam(v0); var m = 0;
      P.forEach(function (p) { var q = p.clone().project(s.cam); m = Math.max(m, Math.abs(q.x), Math.abs(q.y)); });
      if (m > 0) s.d0 *= m / 0.94;
    }
    if (s.v) s.colocaCam();
  };
  V.colocaCam = function (v) {
    v = v || this.v; var c = this.cam, d = this.d0 / v.zoom, ce = Math.cos(v.el);
    c.position.set(d * ce * Math.sin(v.az), -d * ce * Math.cos(v.az), d * Math.sin(v.el));
    c.lookAt(0, 0, 0); c.updateMatrixWorld();
  };
  V.pide = function () {
    var s = this; s.sucio = true; if (s.raf || s.m !== '3d' || !s.esc) return;
    s.raf = requestAnimationFrame(function () { s.raf = 0; s.cuadro(); });
  };
  V.cuadro = function () {
    var s = this; if (s.m !== '3d' || !s.v || s.enVista === false || document.hidden) return;
    var a = s.v, b = s.v1, mas = false;
    ['el', 'az', 'zoom'].forEach(function (k) { var d = b[k] - a[k]; if (Math.abs(d) > 1e-4) { a[k] = RM ? b[k] : a[k] + d * 0.22; if (!RM) mas = true; } else a[k] = b[k]; });
    s.lift.forEach(function (z, o) { var d = z - o.position.z; if (Math.abs(d) > 0.02) { o.position.z = RM ? z : o.position.z + d * 0.3; if (!RM) mas = true; } else { o.position.z = z; if (!z) s.lift.delete(o); } });
    /* lienzo animado: cada cuadro toma el estado del laboratorio (mismo reloj que el dibujo 2D) */
    if (s.def && s.obj && s.def.actualiza && !s.errDef) {
      try { s.def.actualiza(s.api, performance.now()); } catch (e) { s.errDef = true; if (window.console) console.warn('C3D lienzo:', e); }
      if (s.def.anima && !RM) mas = true;
    }
    if (s.ll && s.llenado(performance.now())) mas = true;
    s.colocaCam(); s.dibuja(); s.sucio = false;
    if (mas) s.pide();
  };
  V.dibuja = function () {
    var s = this; if (!s.W || !s.H) return;
    var r = motor(), c = r.domElement;
    if (c.width !== s.W || c.height !== s.H) r.setSize(s.W, s.H, false);
    r.render(s.esc, s.cam);
    s.ctx.clearRect(0, 0, s.W, s.H); s.ctx.drawImage(c, 0, 0);
  };
  V.programa = function () {
    var s = this; if (s.tp) return;
    s.tp = setTimeout(function () {
      s.tp = 0; if (s.m !== '3d' || s.espera) return;
      if (!s.svg.isConnected) { s.destruye(); return; }
      try { s.construye(); } catch (e) { if (window.console) console.warn('C3D:', e); }
      s.mide(); s.pide(); s.sigueAnim();
    }, 90);
  };
  /* mientras haya transiciones finitas en la figura (agua que sube, máquina que entrega…) se vuelve a leer cada ~110 ms */
  V.sigueAnim = function () {
    var s = this, fin = 0;
    try {
      s.svg.getAnimations({ subtree: true }).forEach(function (a) {
        var t = a.effect && a.effect.getComputedTiming && a.effect.getComputedTiming();
        if (a.playState === 'running' && t && isFinite(t.endTime)) fin = Math.max(fin, t.endTime - (t.localTime || 0));
      });
    } catch (e) { /* sin Web Animations */ }
    clearTimeout(s.ta); if (fin > 0) s.ta = setTimeout(function () { s.programa(); }, Math.min(110, fin + 30));
  };
  V.destruye = function () {
    var s = this; s.apaga(); if (s.ro) s.ro.disconnect();
    s.cache.forEach(function (o) { libera(o); }); s.cache = new Map(); s.m = '2d';
    if (s.obj) { libera(s.obj); s.obj = null; }
    var i = vistas.indexOf(s); if (i >= 0) vistas.splice(i, 1);
  };

  /* ---------------- de la figura viva a la escena ---------------- */
  V.construye = function () {
    if (this.def) return this.construyeDef();
    var s = this, C = s.svg.getScreenCTM(); if (!C) return false;
    /* el laboratorio cambió el viewBox de la misma figura (diagramas de flujo que crecen o se acortan) */
    var vb = s.svg.viewBox && s.svg.viewBox.baseVal, otroVB = false;
    if (vb && vb.width > 0 && vb.height > 0 && (vb.x !== s.vb.x || vb.y !== s.vb.y || vb.width !== s.vb.width || vb.height !== s.vb.height)) { s.reVB(vb); otroVB = true; }
    var X = { inv: C.inverse(), huellas: [], nuevo: new Map(), cuenta: {}, clics: [], zMax: 0.006 * s.D };
    s.hojas(s.svg, 1, null, X);
    s.cache.forEach(function (o, k) { if (!X.nuevo.has(k)) { s.raiz.remove(o); s.lift.delete(o); libera(o); } });
    s.cache = X.nuevo; s.clics = X.clics;
    if (s.bLl) { var hay = s.conTurno().length > 0; if (s.bLl.hidden === hay) s.bLl.hidden = !hay; if (!hay) s.ll = null; }
    var z0 = s.zMax; s.zMax = X.zMax; if (s.v && (otroVB || Math.abs(z0 - s.zMax) > 0.01 * s.D)) s.encuadra();
    if (s.rz) { var g = s.rz; s.rz = null; s.realza(g); }
    return true;
  };
  /* ---------------- lienzos animados: escena propia registrada con C3D.lienzo ---------------- */
  V.construyeDef = function () {
    var s = this;
    if (!s.obj) {
      s.api = apiDef(s);
      var o = s.def.construye(s.api); if (!o) return false;
      o.traverse(function (m) { if (m.isMesh) { if (!m.userData.sinSombra) { m.castShadow = true; m.receiveShadow = true; } m.userData.propio = true; } });
      s.obj = o; s.raiz.add(o);
    }
    if (s.def.actualiza && !s.errDef) { try { s.def.actualiza(s.api, performance.now()); } catch (e) { s.errDef = true; if (window.console) console.warn('C3D lienzo:', e); } }
    var bx = new T.Box3().setFromObject(s.obj), z0 = s.zMax || 0;
    s.zMax = isFinite(bx.max.z) ? Math.max(bx.max.z, 0.006 * s.D) : 0.006 * s.D;
    if (s.v && Math.abs(z0 - s.zMax) > 0.01 * s.D) s.encuadra();
    return true;
  };
  /* herramientas para la escena de un lienzo: coordenadas del dibujo 2D (px, y hacia abajo), materiales y rótulos */
  function apiDef(s) {
    var api = {
      T: T, D: s.D, ancho: s.vb.width, alto: s.vb.height, el: s.svg, RM: RM,
      mundo: function (x, y, z) { return new T.Vector3(x - s.cx, s.cy - y, z || 0); },
      color: function (v) { return colT(Array.isArray(v) ? v : rgba(v) || [128, 128, 128, 1]); },
      mate: function (v, o) { o = o || {}; o.color = api.color(v); return new T.MeshLambertMaterial(o); },
      brillo: function (v, o) { o = o || {}; o.color = api.color(v); return new T.MeshStandardMaterial(o); },
      /* rótulo siempre de frente y por encima (como los textos del SVG); o: {tam, negrita, color, fondo, ancla: 'izq'|'der', giro} */
      etiqueta: function (txt, o) {
        var sp = new T.Sprite(new T.SpriteMaterial({ transparent: true, depthTest: false, depthWrite: false }));
        sp.renderOrder = 10; sp.userData.o = o || {}; api.texto(sp, txt); return sp;
      },
      texto: function (sp, txt) {
        txt = String(txt); if (sp.userData.txt === txt) return; sp.userData.txt = txt;
        var o = sp.userData.o, fp = o.tam || 12, q = 4, pad = o.fondo ? 7 : 3;
        var f = (o.negrita ? 'bold ' : '') + fp * q + 'px ' + (o.letra || '"Segoe UI", Roboto, Arial, sans-serif');
        var cv = document.createElement('canvas'), x = cv.getContext('2d'); x.font = f;
        cv.width = Math.min(4096, Math.ceil(x.measureText(txt).width + 2 * pad * q)); cv.height = Math.ceil((fp * 1.45 + (o.fondo ? 8 : 4)) * q);
        x = cv.getContext('2d'); x.font = f; x.textAlign = 'center'; x.textBaseline = 'middle';
        var w = cv.width, h = cv.height;
        if (o.fondo) { x.fillStyle = o.fondo; x.beginPath(); if (x.roundRect) x.roundRect(0, 0, w, h, 8 * q); else x.rect(0, 0, w, h); x.fill(); }
        else { x.lineJoin = 'round'; x.lineWidth = 3.2 * q; x.strokeStyle = 'rgba(255,255,255,.92)'; x.strokeText(txt, w / 2, h / 2 + q * 0.5); }
        x.fillStyle = o.color || (o.fondo ? '#FFFFFF' : '#0F172A'); x.fillText(txt, w / 2, h / 2 + q * 0.5);
        if (sp.material.map) sp.material.map.dispose();
        var tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4;
        sp.material.map = tex; sp.material.rotation = o.giro || 0; sp.material.needsUpdate = true;
        sp.scale.set(w / q, h / q, 1); sp.center.set(o.ancla === 'izq' ? 0 : o.ancla === 'der' ? 1 : 0.5, 0.5);
      },
      /* vuelve a dibujar cuando cambian estos controles (con movimiento reducido no hay animación continua) */
      escucha: function (sels, ev) { [].concat(sels).forEach(function (q) { var n = typeof q === 'string' ? document.querySelector(q) : q; if (n) n.addEventListener(ev || 'input', function () { s.pide(); }); }); },
      pide: function () { s.pide(); }
    };
    return api;
  }
  /* nuevo tamaño de figura: tablero, luces y cámara a la medida; las piezas se vuelven a armar */
  V.reVB = function (vb) {
    var s = this;
    s.vb = { x: vb.x, y: vb.y, width: vb.width, height: vb.height }; s.D = Math.max(vb.width, vb.height); s.cx = vb.x + vb.width / 2; s.cy = vb.y + vb.height / 2;
    if (!s.def && !s.svg.hasAttribute('data-c3d-az')) s.a0 = azIni(vb);
    s.cache.forEach(function (o) { libera(o); }); s.cache = new Map(); s.lift = new Map(); s.zMax = 0;
    if (s.esc) { var e0 = s.esc; s.esc = null; e0.traverse(function (o) { if (o.geometry) o.geometry.dispose(); }); s.escena(); }
  };
  V.hojas = function (nodo, op, clip, X) {
    for (var el = nodo.firstElementChild; el; el = el.nextElementSibling) {
      var tag = el.localName;
      if ((OMITE[tag] && !(tag === 'foreignObject' && this.piezaDe(el))) || (el.classList && el.classList.contains('tt-hit')) || el.getAttribute('data-c3d') === 'no') continue;
      var cs = getComputedStyle(el); if (cs.display === 'none') continue;
      var o = op * num(cs.opacity, 1); if (!(o > 0.02)) continue;
      var cl = clipDe(el, cs, X.inv, clip);
      var pz = this.piezaDe(el);
      if (pz) { if (!this.fuera(el, X)) this.usaPieza(pz, el, o, X); continue; }
      if (GRUPO[tag]) { this.hojas(el, o, cl, X); continue; }
      if (cs.visibility !== 'visible') continue;
      if (this.fuera(el, X)) continue;
      if (tag === 'text') this.texto(el, o, cl, X);
      else if (FORMA[tag]) this.forma(el, tag, cs, o, cl, X);
    }
  };
  /* G40: lo que cae por completo fuera del viewBox no se ve en 2D (el SVG lo recorta): tampoco va en 3D */
  V.fuera = function (el, X) {
    if (X.rec == null) X.rec = getComputedStyle(this.svg).overflow !== 'visible';
    if (!X.rec) return false;
    var m = el.getScreenCTM(), b, v = this.vb; if (!m) return false;
    try { b = el.getBBox(); } catch (e) { return false; }
    m = dm(X.inv.multiply(m));
    var c = cajaPs([[ap(m, b.x, b.y), ap(m, b.x + b.width, b.y), ap(m, b.x + b.width, b.y + b.height), ap(m, b.x, b.y + b.height)]]);
    return c[0] > v.x + v.width || c[2] < v.x || c[1] > v.y + v.height || c[3] < v.y;
  };
  V.altura = function (x, y, X) {
    var z = 0, H = X.huellas;
    for (var i = 0; i < H.length; i++) { var u = H[i]; if (u.z <= z || x < u.b[0] || x > u.b[2] || y < u.b[1] || y > u.b[3]) continue; if (dentroPs(u.p, x, y)) z = u.z; }
    return z;
  };
  /* apoyo de un relleno: lo más alto que haya debajo de su centro y de puntos interiores cercanos a sus vértices */
  V.apoyo = function (ps, bb, X) {
    var s = this, p = ps[0], mx = 0, my = 0, z = 0, pts = [[(bb[0] + bb[2]) / 2, (bb[1] + bb[3]) / 2]];
    p.forEach(function (q) { mx += q[0]; my += q[1]; }); mx /= p.length; my /= p.length; pts.push([mx, my]);
    for (var i = 0, st = Math.max(1, Math.floor(p.length / 8)); i < p.length; i += st) pts.push([p[i][0] * 0.8 + mx * 0.2, p[i][1] * 0.8 + my * 0.2]);
    pts.forEach(function (q) { if (dentroPs(ps, q[0], q[1])) z = Math.max(z, s.altura(q[0], q[1], X)); });
    return z;
  };
  V.pon = function (key, el, X, crear) {
    var n = (X.cuenta[key] = (X.cuenta[key] || 0) + 1), k = key + '#' + n, o = this.cache.get(k);
    if (!o) { o = crear(); if (!o) return null; this.raiz.add(o); }
    X.nuevo.set(k, o);
    var g = clicable(el, this.svg); o.userData.src = el; o.userData.grupo = g;
    if (g) X.clics.push(o);
    return o;
  };
  V.forma = function (el, tag, cs, op, clip, X) {
    var s = this, ctm = el.getScreenCTM(); if (!ctm) return;
    var M = dm(X.inv.multiply(ctm)), k = escM(M), sub = geo(el, tag, cs); if (!sub.length) return;
    var D = s.D, rel = rgba(cs.fill), tra = rgba(cs.stroke), sw = num(cs.strokeWidth, 1), swR = sw * k;
    var fA = rel ? rel[3] * num(cs.fillOpacity, 1) * op : 0, sA = tra ? tra[3] * num(cs.strokeOpacity, 1) * op : 0;
    var subR = sub.map(function (q) { return { p: limpiaP(q.p.map(function (pt) { return ap(M, pt[0], pt[1]); })), c: q.c }; });
    /* G40: una línea que sale del viewBox se corta en su borde, como en 2D */
    if (tag === 'line' && subR[0].p.length === 2 && getComputedStyle(s.svg).overflow !== 'visible') { subR[0].p = segmento(subR[0].p, s.vb); if (!subR[0].p) return; }
    var partes = [], firma = [tag], base = 0, alto = 0, hu = null;
    if (rel && fA > 0.02) {
      var ps = subR.map(function (q) { return clip ? recorta(q.p, clip) : q.p; }).filter(function (p) { return p.length >= 3 && Math.abs(area(p)) > 0.25; });
      var fs = ps.length ? anida(ps) : [];
      if (fs.length) {
        var A = 0, per = 0, bb = cajaPs(ps);
        fs.forEach(function (f) { A += Math.abs(area(f.p)); f.h.forEach(function (h) { A -= Math.abs(area(h)); }); [f.p].concat(f.h).forEach(function (p) { for (var i = 0; i < p.length; i++) { var a = p[i], b = p[(i + 1) % p.length]; per += Math.hypot(b[0] - a[0], b[1] - a[1]); } }); });
        if (A > 0.25) {
          var grosor = per ? 2 * A / per : 0, frac = A / (s.vb.width * s.vb.height);
          alto = frac > 0.5 ? 0.004 * D : lim(0.09 * Math.sqrt(A), 0.01 * D, 0.036 * D);
          alto = Math.min(alto, Math.max(0.9 * grosor, 0.003 * D));
          base = s.apoyo(ps, bb, X);
          var bis = grosor > 6 && alto > 2 ? Math.min(0.22 * alto, 0.0035 * D, 0.12 * grosor) : 0;
          if (frac <= 0.5 && esCubo()) {
            /* G65 (2026-12-29): volumen tipo cubo en Cibernética I. Una pieza chica sube tanto como su lado corto
               (0.6 del lado: casi un cubo); una tarjeta o panel grande (más del 12 % de la figura) es una plataforma
               baja para que lo de encima no forme torres. Ninguna pila pasa de 0.16 del lado mayor de la figura. */
            var lado = Math.min(bb[2] - bb[0], bb[3] - bb[1]);
            alto = frac > 0.12 ? lim(0.06 * lado, 0.006 * D, 0.02 * D) : lim(0.6 * lado, 0.02 * D, 0.075 * D);
            alto = Math.min(alto, Math.max(1.2 * grosor, 0.004 * D), Math.max(0.16 * D - base, 0.004 * D));
            bis = grosor > 6 && alto > 2 ? Math.min(0.14 * alto, 0.006 * D, 0.12 * grosor) : 0;
          }
          var rr = Math.sqrt(A / Math.PI);
          if (tag === 'circle' && fs.length === 1 && !fs[0].h.length && rr <= 0.02 * D) { alto = Math.min(rr * 1.1, Math.max(alto, rr * 0.8)); partes.push({ t: 'd', x: (bb[0] + bb[2]) / 2, y: (bb[1] + bb[3]) / 2, r: rr, base: base, alto: alto, c: rel, a: fA }); }
          else partes.push({ t: 'r', f: fs, base: base, alto: alto, c: rel, a: fA, bisel: bis });
          hu = { b: bb, p: ps, z: base + alto };
          firma.push('r', firmaF(fs), base.toFixed(2), alto.toFixed(2), rel.join(), fA.toFixed(2));
        }
      }
    }
    if (tra && sA > 0.02 && swR > 0.2) {
      var hs = lim(swR * 1.1, 0.004 * D, 0.012 * D), rim = lim(0.35 * swR, 0.3, 0.006 * D), L = [];
      var da = cs.strokeDasharray && cs.strokeDasharray !== 'none' ? cs.strokeDasharray.split(/[\s,]+/).map(function (v) { return num(v, 0) * k; }).filter(function (v) { return v >= 0; }) : null;
      if (da && !da.some(function (v) { return v > 0; })) da = null;
      subR.forEach(function (q) {
        var pts = q.p.slice(); if (q.c && pts.length > 2) pts.push(pts[0]);
        (da ? guiones(pts, da, num(cs.strokeDashoffset, 0) * k) : [pts]).forEach(function (pp) {
          if (pp.length < 2) return;
          var z0 = [], z1 = [];
          for (var i = 0; i + 1 < pp.length; i++) {
            var mx = (pp[i][0] + pp[i + 1][0]) / 2, my = (pp[i][1] + pp[i + 1][1]) / 2;
            if (clip && fuera(clip, mx, my)) { z0.push(0); z1.push(0); continue; }
            if (hu) { z0.push(base); z1.push(base + alto + rim); }
            else { var zb = s.altura(mx, my, X); z0.push(zb); z1.push(zb + hs); }
          }
          L.push({ p: pp, z0: z0, z1: z1, w: swR, cap: cs.strokeLinecap, cerrada: q.c && !da });
        });
      });
      if (L.length) {
        partes.push({ t: 'm', l: L, c: tra, a: sA });
        firma.push('m', L.map(function (l) { return firmaP(l.p) + ':' + l.z0.map(function (z) { return z.toFixed(1); }).join(',') + ':' + l.z1.map(function (z) { return z.toFixed(1); }).join(','); }).join(';'), swR.toFixed(2), tra.join(), sA.toFixed(2), cs.strokeLinecap);
        L.forEach(function (l) { l.z1.forEach(function (z) { if (z > X.zMax) X.zMax = z; }); });
      }
      /* puntas de flecha (marker-start / marker-end) en su tamaño, orientación y punto de referencia */
      [['markerStart', 0], ['markerEnd', 1]].forEach(function (mk) {
        var nodo = porUrl(cs[mk[0]], 'marker'); if (!nodo) return;
        var fin = mk[1], sp = fin ? sub[sub.length - 1] : sub[0], pts = limpiaP(sp.p.slice()); if (pts.length < 2) return;
        var p = fin ? pts[pts.length - 1] : pts[0], q = fin ? pts[pts.length - 2] : pts[1];
        var ang = fin ? Math.atan2(p[1] - q[1], p[0] - q[0]) : Math.atan2(q[1] - p[1], q[0] - p[0]), ori = nodo.getAttribute('orient') || '0';
        if (ori === 'auto-start-reverse') { if (!fin) ang += Math.PI; } else if (ori !== 'auto') ang = num(ori, 0) * GRAD;
        var mw = num(nodo.getAttribute('markerWidth'), 3), mh = num(nodo.getAttribute('markerHeight'), 3), vbm = nodo.viewBox && nodo.viewBox.baseVal, sc = 1;
        if (vbm && vbm.width > 0 && vbm.height > 0) sc = Math.min(mw / vbm.width, mh / vbm.height);
        var ku = (nodo.getAttribute('markerUnits') || 'strokeWidth') === 'strokeWidth' ? sw : 1;
        var Mm = M.multiply(new DOMMatrix().translate(p[0], p[1]).rotate(ang / GRAD).scale(ku * sc).translate(-num(nodo.getAttribute('refX'), 0), -num(nodo.getAttribute('refY'), 0)));
        var pR = ap(M, p[0], p[1]), zb = hu ? base + alto : s.altura(pR[0], pR[1], X), zh = Math.max(hu ? rim : hs, 0.003 * D);
        [].forEach.call(nodo.querySelectorAll('path,polygon,polyline,rect,circle,ellipse'), function (kk) {
          var kcs = getComputedStyle(kk), Mk = Mm, tb = kk.transform && kk.transform.baseVal.consolidate(); if (tb) Mk = Mm.multiply(tb.matrix);
          var kf = kcs.fill === 'context-stroke' ? tra : rgba(kcs.fill); if (!kf) return;
          var kp = geo(kk, kk.localName, kcs).filter(function (g) { return g.p.length >= 3; }).map(function (g) { return limpiaP(g.p.map(function (pt) { return ap(Mk, pt[0], pt[1]); })); });
          var kfs = kp.length ? anida(kp) : []; if (!kfs.length) return;
          var ka = kf[3] * num(kcs.fillOpacity, 1) * op;
          partes.push({ t: 'r', f: kfs, base: zb, alto: zh, c: kf, a: ka, bisel: 0 });
          firma.push('k', firmaF(kfs), zb.toFixed(2), kf.join(), ka.toFixed(2));
          if (zb + zh > X.zMax) X.zMax = zb + zh;
        });
      });
    }
    if (!partes.length) return;
    if (hu) { X.huellas.push(hu); if (hu.z > X.zMax) X.zMax = hu.z; }
    s.pon(firma.join('|'), el, X, function () { return s.malla(partes); });
  };
  V.malla = function (partes) {
    var s = this, g = new T.Group();
    partes.forEach(function (q) {
      var gm = null;
      try { gm = q.t === 'r' ? solido(q.f, q.base, q.alto, q.bisel, s) : q.t === 'd' ? cupula(q, s) : molduras(q.l, s); } catch (e) { gm = null; }
      if (!gm) return;
      var me = new T.Mesh(gm, q.t === 'd' ? mats(q.c, q.a)[1] : mats(q.c, q.a)); me.userData.c = q.c; me.userData.a = q.a;
      me.castShadow = q.a > 0.6; me.receiveShadow = true; g.add(me);
    });
    return g.children.length ? g : null;
  };
  function cupula(q, s) {
    var g = new T.SphereGeometry(q.r, 20, 10, 0, 2 * Math.PI, 0, Math.PI / 2);
    g.rotateX(Math.PI / 2); g.scale(1, 1, q.alto / q.r); g.translate(q.x - s.cx, s.cy - q.y, q.base);
    return g;
  }
  function pW(p, s) { return new T.Vector2(p[0] - s.cx, s.cy - p[1]); }
  function solido(fs, base, alto, bev, s) {
    var shapes = fs.map(function (f) {
      var sh = new T.Shape(f.p.map(function (q) { return pW(q, s); }));
      f.h.forEach(function (h) { sh.holes.push(new T.Path(h.map(function (q) { return pW(q, s); }))); });
      return sh;
    });
    var g = new T.ExtrudeGeometry(shapes, { depth: Math.max(0.05, alto - 2 * bev), bevelEnabled: bev > 0.35, bevelThickness: bev, bevelSize: bev, bevelOffset: -bev, bevelSegments: 2, curveSegments: 1, steps: 1 });
    g.translate(0, 0, base + (bev > 0.35 ? bev : 0));
    return g;
  }
  /* molduras: un prisma por tramo (más una unión octagonal en los quiebres) en un solo BufferGeometry;
     grupo 0 = caras de arriba (color exacto), grupo 1 = costados (con luz) */
  function molduras(L, s) {
    var top = [], lado = [];
    function prisma(poly, z0, z1) {
      if (z1 - z0 < 1e-3) return;
      if (area(poly) > 0) poly = poly.slice().reverse();
      for (var i = 1; i < poly.length - 1; i++) top.push(poly[0][0], poly[0][1], z1, poly[i][0], poly[i][1], z1, poly[i + 1][0], poly[i + 1][1], z1);
      for (var j = 0; j < poly.length; j++) {
        var a = poly[j], b = poly[(j + 1) % poly.length];
        lado.push(a[0], a[1], z0, b[0], b[1], z0, b[0], b[1], z1, a[0], a[1], z0, b[0], b[1], z1, a[0], a[1], z1);
      }
    }
    function octo(c, r, z0, z1) { var p = []; for (var k = 0; k < 8; k++) { var t = (k + 0.5) / 8 * 2 * Math.PI; p.push([c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]); } prisma(p, z0, z1); }
    L.forEach(function (l) {
      var P = l.p.map(function (q) { return [q[0] - s.cx, s.cy - q[1]]; }), h = l.w / 2, n = P.length;
      for (var i = 0; i + 1 < n; i++) {
        var a = P[i], b = P[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy); if (d < 1e-6) continue;
        var ux = dx / d, uy = dy / d, e0 = i === 0 && l.cap === 'square' ? h : 0, e1 = i === n - 2 && l.cap === 'square' ? h : 0;
        var ax = a[0] - ux * e0, ay = a[1] - uy * e0, bx = b[0] + ux * e1, by = b[1] + uy * e1;
        prisma([[ax + uy * h, ay - ux * h], [bx + uy * h, by - ux * h], [bx - uy * h, by + ux * h], [ax - uy * h, ay + ux * h]], l.z0[i], l.z1[i]);
        if (i > 0 && h > 0.4 && giro(P[i - 1], a, b) > 0.26) octo(a, h, Math.min(l.z0[i - 1], l.z0[i]), Math.max(l.z1[i - 1], l.z1[i]));
      }
      if (n > 1 && l.cap === 'round' && !l.cerrada) { octo(P[0], h, l.z0[0], l.z1[0]); octo(P[n - 1], h, l.z0[n - 2], l.z1[n - 2]); }
    });
    if (!top.length) return null;
    var g = new T.BufferGeometry(), arr = new Float32Array(top.length + lado.length); arr.set(top); arr.set(lado, top.length);
    g.setAttribute('position', new T.BufferAttribute(arr, 3));
    g.addGroup(0, top.length / 3, 0); g.addGroup(top.length / 3, lado.length / 3, 1);
    g.computeVertexNormals();
    return g;
  }
  V.texto = function (el, op, clip, X) {
    var s = this, ctm = el.getScreenCTM(); if (!ctm) return;
    var M = dm(X.inv.multiply(ctm)), k = escM(M), ang = Math.atan2(M.b, M.a);
    lineasTexto(el).forEach(function (ln) {
      if (!ln.runs.length) return;
      var bb; try { bb = ln.el.getBBox(); } catch (e) { return; }
      if (!bb || !(bb.width > 0.1) || !(bb.height > 0.1)) return;
      var c = ap(M, bb.x + bb.width / 2, bb.y + bb.height / 2); if (clip && fuera(clip, c[0], c[1])) return;
      var base = s.altura(c[0], c[1], X), est = ln.runs.map(function (r) {
        var q = getComputedStyle(r.el); r.cs = q;
        return [r.s, q.fontStyle, q.fontWeight, q.fontSize, q.fontFamily, q.fill, q.fillOpacity, q.stroke, q.strokeWidth, q.paintOrder].join('~');
      }).join('¦');
      var key = ['x', est, bb.width.toFixed(1), bb.height.toFixed(1), c[0].toFixed(1), c[1].toFixed(1), ang.toFixed(3), k.toFixed(3), op.toFixed(2), base.toFixed(1)].join('|');
      s.pon(key, el, X, function () { return s.rotulo(ln, bb, k, op, c, ang, base); });
    });
  };
  /* rótulo: el texto se dibuja en un lienzo (4 px por unidad) con su letra, color y contorno, y se muestra
     como Sprite del mismo tamaño que en 2D, siempre de frente y por encima de las piezas */
  V.rotulo = function (ln, bb, k, op, c, ang, base) {
    var s = this, q = lim(2048 / Math.max(1, bb.width * k + 12), 1, 4), pad = 6;
    var Wc = Math.ceil(bb.width * k * q + 2 * pad), Hc = Math.ceil(bb.height * k * q + 2 * pad);
    var cv = document.createElement('canvas'); cv.width = Wc; cv.height = Hc; var x = cv.getContext('2d');
    var tot = 0, asc = 0, des = 0;
    ln.runs.forEach(function (r) {
      var cs = r.cs || getComputedStyle(r.el), fpx = num(cs.fontSize, 12) * k * q;
      r.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + fpx + 'px ' + cs.fontFamily; r.cs = cs;
      x.font = r.font; var m = x.measureText(r.s); r.w = m.width; tot += m.width;
      asc = Math.max(asc, m.fontBoundingBoxAscent || fpx * 0.8); des = Math.max(des, m.fontBoundingBoxDescent || fpx * 0.2);
    });
    var obj = bb.width * k * q, sx = tot > 0 ? obj / tot : 1; if (sx < 0.75 || sx > 1.35) sx = 1;
    var yb = pad + (Hc - 2 * pad - (asc + des)) / 2 + asc, px = 0;
    x.save(); x.translate(pad + (obj - tot * sx) / 2, 0); x.scale(sx, 1); x.textBaseline = 'alphabetic'; x.textAlign = 'left'; x.lineJoin = 'round';
    ln.runs.forEach(function (r) {
      var cs = r.cs, f = rgba(cs.fill), st = rgba(cs.stroke), sw = num(cs.strokeWidth, 0) * k * q;
      x.font = r.font;
      function pinta() { if (!f) return; x.globalAlpha = lim(f[3] * num(cs.fillOpacity, 1) * op, 0, 1); x.fillStyle = 'rgb(' + f.slice(0, 3).map(Math.round).join(',') + ')'; x.fillText(r.s, px, yb); }
      function borde() { if (!st || !(sw > 0)) return; x.globalAlpha = lim(st[3] * num(cs.strokeOpacity, 1) * op, 0, 1); x.strokeStyle = 'rgb(' + st.slice(0, 3).map(Math.round).join(',') + ')'; x.lineWidth = sw; x.strokeText(r.s, px, yb); }
      if (/^stroke/.test(cs.paintOrder)) { borde(); pinta(); } else { pinta(); borde(); }
      px += r.w;
    });
    x.restore();
    var tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4;
    var sp = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, rotation: -ang }));
    sp.scale.set(Wc / q, Hc / q, 1); sp.position.set(c[0] - s.cx, s.cy - c[1], base + 0.006 * s.D); sp.renderOrder = 10;
    return sp;
  };

  /* ---------------- modelos físicos propios ---------------- */
  V.piezaDe = function (el) {
    for (var i = 0; i < piezas.length; i++) { var p = piezas[i]; try { if (this.svg.matches(p.fig) && el.matches(p.parte)) return p; } catch (e) { /* selector inválido */ } }
    return null;
  };
  V.usaPieza = function (pz, el, op, X) {
    var s = this, ctm = el.getScreenCTM(); if (!ctm) return;
    var M = dm(X.inv.multiply(ctm)), bb; try { bb = el.getBBox(); } catch (e) { return; }
    var esq = [ap(M, bb.x, bb.y), ap(M, bb.x + bb.width, bb.y), ap(M, bb.x + bb.width, bb.y + bb.height), ap(M, bb.x, bb.y + bb.height)];
    var caja = cajaPs([esq]), cxr = (caja[0] + caja[2]) / 2, cyr = (caja[1] + caja[3]) / 2, base = s.altura(cxr, cyr, X);
    var api = {
      T: T, D: s.D, op: op, base: base, el: el,
      caja: { x: caja[0], y: caja[1], w: caja[2] - caja[0], h: caja[3] - caja[1], cx: cxr, cy: cyr },
      mundo: function (x, y, z) { return new T.Vector3(x - s.cx, s.cy - y, z || 0); },
      punto: function (x, y, z) { var p = ap(M, x, y); return new T.Vector3(p[0] - s.cx, s.cy - p[1], z || 0); },
      escala: escM(M), color: function (v) { return rgba(v); }, colorT: function (v) { var c = Array.isArray(v) ? v : rgba(v) || [128, 128, 128, 1]; return colT(c); },
      mats: function (v, a) { var c = Array.isArray(v) ? v : rgba(v) || [128, 128, 128, 1]; return mats(c, a == null ? c[3] * op : a); },
      material: function (o) { var m = new T.MeshStandardMaterial(o); return m; },
      cajaDe: function (o) { var cm = o.getScreenCTM(), b; if (!cm) return null; try { b = o.getBBox(); } catch (e) { return null; } var N = dm(X.inv.multiply(cm)), q = cajaPs([[ap(N, b.x, b.y), ap(N, b.x + b.width, b.y), ap(N, b.x + b.width, b.y + b.height), ap(N, b.x, b.y + b.height)]]); return { x: q[0], y: q[1], w: q[2] - q[0], h: q[3] - q[1], cx: (q[0] + q[2]) / 2, cy: (q[1] + q[3]) / 2, M: N }; },
      lineas: function () { return geo(el, el.localName, getComputedStyle(el)).map(function (g) { return g.p.map(function (q) { return ap(M, q[0], q[1]); }); }); },
      altura: function (x, y) { return s.altura(x, y, X); },
      huella: function (alto) { X.huellas.push({ b: caja, p: [esq], z: base + alto }); if (base + alto > X.zMax) X.zMax = base + alto; },
      /* G36: turno de la pieza en la animación de llenado */
      entra: function (o, orden, fn, op) { if (!o) return o; op = op || {}; o.userData.entra = { n: Math.max(0, orden | 0), fn: fn || null, dur: op.dur, paso: op.paso, total: op.total }; return o; }
    };
    var key = 'p|' + pz.parte + '|' + (pz.firma ? pz.firma(el) : el.outerHTML) + '|' + [M.a, M.b, M.c, M.d, M.e, M.f].map(function (v) { return v.toFixed(2); }).join() + '|' + base.toFixed(1) + '|' + op.toFixed(2);
    var ob = s.pon(key, el, X, function () {
      var o = null; try { o = pz.fn(el, api, T); } catch (e) { if (window.console) console.warn('C3D pieza:', e); }
      if (o) o.traverse(function (m) { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; if (m.material && !MATSV(m.material)) m.userData.propio = true; } });
      return o;
    });
    /* la altura de la pieza cuenta para el encuadre */
    if (ob) { var bx = new T.Box3().setFromObject(ob); if (isFinite(bx.max.z) && bx.max.z > X.zMax) X.zMax = bx.max.z; }
  };
  function MATSV(m) { for (var k in MATS) if (MATS[k][0] === m || MATS[k][1] === m) return true; return Array.isArray(m) && m.every(MATSV); }

  /* ---------------- interacción: tocar y realzar piezas ---------------- */
  V.pick = function (x, y, tolerante) {
    var s = this; if (!s.clics.length) return null;
    var r = s.cv.getBoundingClientRect(), nd = new T.Vector2((x - r.left) / r.width * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    s.ray.setFromCamera(nd, s.cam); s.ray.camera = s.cam;
    var hs = s.ray.intersectObjects(s.clics, true), best = null;
    for (var i = 0; i < hs.length && !best; i++) if (hs[i].object.isSprite) best = hs[i].object;
    if (!best && hs.length) best = hs[0].object;
    for (var o = best; o; o = o.parent) if (o.userData && o.userData.grupo) return o;
    if (!tolerante) return null;
    /* dedo: la pieza cuya caja en pantalla quede a menos de 24 px */
    var b3 = new T.Box3(), v = new T.Vector3(), cerca = null, dm = 24;
    s.clics.forEach(function (ob) {
      b3.setFromObject(ob); if (b3.isEmpty()) return;
      var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      [b3.min.x, b3.max.x].forEach(function (a) { [b3.min.y, b3.max.y].forEach(function (b) { [b3.min.z, b3.max.z].forEach(function (c) {
        v.set(a, b, c).project(s.cam); var px = (v.x + 1) / 2 * r.width + r.left, py = (1 - v.y) / 2 * r.height + r.top;
        x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py); }); }); });
      var dx = Math.max(x0 - x, 0, x - x1), dy = Math.max(y0 - y, 0, y - y1), d = Math.hypot(dx, dy);
      if (d < dm) { dm = d; cerca = ob; }
    });
    return cerca;
  };
  V.toca = function (e, tipo) {
    var o = this.pick(e.clientX, e.clientY, tipo === 'touch' || tipo === 'pen'), el = o && o.userData.src;
    if (!el || !el.isConnected) return;
    el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window, clientX: e.clientX, clientY: e.clientY }));
  };
  V.sobre = function (e) {
    var s = this; if (s.hp) return;
    s.hp = requestAnimationFrame(function () { s.hp = 0; var o = s.pick(e.clientX, e.clientY, false), g = o ? o.userData.grupo : null; s.cv.style.cursor = g ? 'pointer' : ''; s.realza(g || s.foco); });
  };
  /* la pieza bajo el puntero o con el foco del teclado (en su elemento 2D) sube y se aclara */
  V.realza = function (g) {
    var s = this; if (s.rz === g) return; s.rz = g;
    if (!s.raiz) return;
    s.raiz.children.forEach(function (o) {
      var on = !!g && !!o.userData.grupo && (o.userData.grupo === g || (g.contains && g.contains(o.userData.src)));
      if (on || o.position.z) s.lift.set(o, on ? 0.012 * s.D : 0);
      o.traverse(function (m) { if (m.isMesh && m.userData.c) m.material = mats(on ? claro(m.userData.c, 0.25) : m.userData.c, m.userData.a); });
    });
    s.pide();
  };

  /* ---------------- acoplar cada figura grande de la página ---------------- */
  function apta(sv) {
    if (sv.__c3d) return false;
    var pa = sv.parentElement;
    if (!pa || pa.closest('svg')) return false;
    if (pa.classList.contains('c3d__lienzo')) { var v = pa.parentNode && pa.parentNode.__vista; if (v && v.svg !== sv) v.cambia(sv); return false; }
    if (sv.closest('.katex, button, a, .btn, nav, footer, #site-header, .sec-nav, .tema-hero, .amp-modal, .navbar, [data-c3d="no"]')) return false;
    if (sv.classList.contains('bm__lines') || sv.getAttribute('aria-hidden') === 'true') return false;
    var vb = sv.viewBox && sv.viewBox.baseVal;
    /* G40: <svg data-c3d="si"> acopla también una figura pequeña (miniaturas de Estadística I) */
    return !!(vb && vb.width > 0 && (sv.getAttribute('data-c3d') === 'si' || (vb.width >= 200 && vb.height >= 90)));
  }
  /* el laboratorio sustituyó el SVG dentro del envoltorio: la vista pasa al nuevo */
  V.cambia = function (sv) {
    var s = this, m = s.m;
    if (s.mo) s.mo.disconnect();
    s.svg = sv; sv.__c3d = s; if (s.ro) s.ro.observe(sv);
    var vb = sv.viewBox && sv.viewBox.baseVal; if (vb && vb.width) { s.vb = { x: vb.x, y: vb.y, width: vb.width, height: vb.height }; s.D = Math.max(vb.width, vb.height); s.cx = vb.x + vb.width / 2; s.cy = vb.y + vb.height / 2; }
    if (m === '3d') { s.cache.forEach(function (o) { s.raiz.remove(o); libera(o); }); s.cache = new Map(); if (s.esc) { var esc0 = s.esc; s.esc = null; esc0.traverse(function (o) { if (o.geometry) o.geometry.dispose(); }); s.escena(); } s.enciende(); }
  };
  var lienzos = [], iniciado = false;
  /* el contenido y los modales de «Material de consulta» (js/views/tema-view.js los agrega al final de body; p. ej. la hoja de datos #ds-svg de 2.8) */
  /* G38: <body data-c3d-raiz="#pg-fdp"> limita el acople a esas zonas (Est II 1.1: solo la FDP que pide el enunciado) */
  function raices() {
    var sel = document.body && document.body.getAttribute('data-c3d-raiz');
    if (sel) return [].slice.call(document.querySelectorAll(sel));
    return [document.getElementById('contenido') || document.body].concat([].slice.call(document.querySelectorAll('.modal-consulta')));
  }
  function busca() {
    vistas.slice().forEach(function (v) { if (!v.svg.isConnected && !v.w.isConnected) v.destruye(); });
    raices().forEach(function (raiz) {
      [].forEach.call(raiz.querySelectorAll('svg'), function (sv) { if (apta(sv)) new Vista(sv); });
      lienzos.forEach(function (L) {
        [].forEach.call(raiz.querySelectorAll(L.sel), function (cv) { if (!cv.__c3d && cv.localName === 'canvas' && cv.parentNode && !cv.closest('.c3d__lienzo, .amp-modal, [data-c3d="no"]')) new Vista(cv, L.def); });
      });
    });
  }
  function inicia() {
    iniciado = true; busca();
    var raiz = document.getElementById('contenido') || document.body, t = 0;
    var mo = new MutationObserver(function (ms) {
      if (t) return;
      var hay = ms.some(function (m) { return [].some.call(m.addedNodes, function (n) { return n.nodeType === 1 && (n.localName === 'svg' || (n.querySelector && n.querySelector('svg'))); }); });
      if (hay) t = setTimeout(function () { t = 0; busca(); }, 200);
    });
    mo.observe(raiz, { childList: true, subtree: true });
    /* G40: zonas de data-c3d-raiz fuera de #contenido (modales de la página) */
    if (document.body.hasAttribute('data-c3d-raiz')) raices().forEach(function (z) { if (z !== raiz && !raiz.contains(z)) mo.observe(z, { childList: true, subtree: true }); });
    /* modales de consulta que lleguen después (hijos directos de body) */
    if (raiz !== document.body) mo.observe(document.body, { childList: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicia); else inicia();

  window.C3D = {
    version: '0.188.0', url: URL3, carga: carga,
    /* C3D.pieza('#circ-svg', '.foco', function (el, api, THREE) { …; return objeto3D; }) */
    pieza: function (fig, parte, fn, firma) { piezas.push({ fig: fig, parte: parte, fn: fn, firma: firma }); vistas.forEach(function (v) { if (v.m === '3d') v.programa(); }); },
    /* C3D.lienzo('#water-canvas', {ancho, alto, titulo, fondo?, el0?, az0?, anima?, construye(api) → Object3D, actualiza?(api, ahora)}) */
    lienzo: function (sel, def) { lienzos.push({ sel: sel, def: def }); if (iniciado) busca(); },
    vistas: function () { return vistas.slice(); },
    estado: function () {
      return vistas.map(function (v) {
        var n = 0, sp = 0; if (v.raiz) v.raiz.traverse(function (o) { if (o.isMesh) n++; if (o.isSprite) sp++; });
        return { id: v.svg.id || '', tipo: v.def ? 'lienzo' : 'svg', modo: v.m, mallas: n, rotulos: sp, clics: v.clics.length, W: v.W || 0, H: v.H || 0, espera: !!v.espera, sin: v.sin && !v.sin.hidden ? v.sin.textContent : '', err: !!v.errDef };
      });
    }
  };
  /* ================= Piezas físicas de Cibernética I (G29) =================
     Partes que son objetos reales: en lugar del relieve se construye su modelo
     con primitivas de three.js, siempre a partir de la figura 2D (posición,
     tamaño, color y estado salen del SVG que dibuja el laboratorio). */
  var P = window.C3D.pieza;
  function dirA(T, a, b) { return new T.Vector3().subVectors(b, a).normalize(); }
  function barra(T, a, b, r, mat) {
    var m = new T.Mesh(new T.CylinderGeometry(r, r, a.distanceTo(b), 16), mat);
    m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dirA(T, a, b));
    return m;
  }
  /* Foco (2.5 y 2.6): bulbo de vidrio sobre su casquillo; encendido (.led--on) brilla con su color */
  P('svg', 'circle.led', function (el, api, T) {
    var c = api.caja, r = Math.min(c.w, c.h) / 2, on = el.classList.contains('led--on'), p = api.mundo(c.cx, c.cy);
    var col = api.color(getComputedStyle(el).fill) || [226, 232, 240, 1], g = new T.Group();
    var vid = new T.Mesh(new T.SphereGeometry(r * 0.95, 32, 20), api.material({ color: api.colorT(col), emissive: on ? api.colorT(col) : 0x000000,
      emissiveIntensity: on ? 0.85 : 0, roughness: 0.18, metalness: 0, transparent: !on, opacity: on ? 1 : 0.62, depthWrite: on }));
    vid.position.set(p.x, p.y, api.base + r * 1.3);
    var cas = new T.Mesh(new T.CylinderGeometry(r * 0.45, r * 0.4, r * 0.5, 24), api.material({ color: 0x9AA4B2, metalness: 0.75, roughness: 0.32 }));
    cas.rotation.x = Math.PI / 2; cas.position.set(p.x, p.y, api.base + r * 0.25);
    var cue = new T.Mesh(new T.CylinderGeometry(r * 0.3, r * 0.45, r * 0.32, 24), api.material({ color: 0x8A94A2, metalness: 0.6, roughness: 0.4 }));
    cue.rotation.x = Math.PI / 2; cue.position.set(p.x, p.y, api.base + r * 0.62);
    g.add(cas, cue, vid);
    api.huella(r * 2.25);
    return g;
  });
  /* Filamento del foco de 2.5 (el trazo que sigue al círculo): de pie dentro del bulbo */
  P('svg', 'circle.led + path', function (el, api, T) {
    var b = el.previousElementSibling, cb = b && api.cajaDe(b); if (!cb) return null;
    var r = Math.min(cb.w, cb.h) / 2, on = b.classList.contains('led--on'), zc = api.altura(cb.cx, cb.cy) - r * 2.25 + r * 1.3, w0 = api.mundo(cb.cx, cb.cy), pts = [];
    api.lineas().forEach(function (l) { l.forEach(function (q) { pts.push(new T.Vector3(w0.x + q[0] - cb.cx, w0.y, zc + (cb.cy - q[1]) * 0.9)); }); });
    if (pts.length < 2) return null;
    var col = api.color(getComputedStyle(el).stroke) || [100, 116, 139, 1];
    return new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), Math.max(24, pts.length * 3), Math.max(0.8, r * 0.06), 6, false),
      api.material({ color: api.colorT(col), emissive: on ? 0xF59E0B : 0x000000, emissiveIntensity: on ? 0.9 : 0, roughness: 0.5 }));
  });
  /* Palanca del interruptor de 2.5: abierta se levanta del tablero (no gira en el plano); cerrada toca el contacto */
  P('svg', 'line.cir-palanca', function (el, api, T) {
    var L = api.lineas()[0]; if (!L || L.length < 2) return null;
    var a = L[0], b = L[L.length - 1], dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy); if (len < 1) return null;
    var th = Math.atan2(-dy, Math.abs(dx)), sx = dx >= 0 ? 1 : -1, cs = getComputedStyle(el), r = Math.max(1.5, num(cs.strokeWidth, 6) * api.escala / 2);
    var col = api.color(cs.stroke) || [51, 65, 85, 1], m = api.material({ color: api.colorT(col), metalness: 0.55, roughness: 0.35 });
    var p0 = api.mundo(a[0], a[1], api.altura(a[0], a[1]) + r), p1 = p0.clone().addScaledVector(new T.Vector3(sx * Math.cos(th), 0, Math.sin(th)), len);
    var g = new T.Group(), eje = new T.Mesh(new T.SphereGeometry(r * 1.35, 16, 12), m), per = new T.Mesh(new T.SphereGeometry(r * 1.6, 16, 12), api.material({ color: 0x1E293B, roughness: 0.4 }));
    eje.position.copy(p0); per.position.copy(p1);
    g.add(barra(T, p0, p1, r, m), eje, per);
    return g;
  });
  /* Resistencia del código de colores (anexo A.1): cuerpo cilíndrico, franjas pintadas alrededor y alambre metálico */
  function cuerpoRC(el) { var s = el.ownerSVGElement; return s && s.querySelector('rect[rx]'); }
  P('#rc-svg', 'rect[rx]', function (el, api, T) {
    var c = api.caja, R = c.h / 2, col = api.color(getComputedStyle(el).fill) || [240, 217, 168, 1];
    var m = new T.Mesh(new T.CapsuleGeometry(R, Math.max(0.1, c.w - c.h), 10, 32), api.material({ color: api.colorT(col), roughness: 0.55, metalness: 0 }));
    m.rotation.z = Math.PI / 2; m.position.copy(api.mundo(c.cx, c.cy, R));
    return m;
  });
  P('#rc-svg', 'rect:not([rx])', function (el, api, T) {
    var b = cuerpoRC(el), cb = b && api.cajaDe(b); if (!cb) return null;
    var c = api.caja, R = cb.h / 2, xL = cb.x + R, xR = cb.x + cb.w - R, d = c.cx < xL ? xL - c.cx : c.cx > xR ? c.cx - xR : 0;
    var rr = Math.sqrt(Math.max(R * R - d * d, R * R * 0.36)) + Math.max(0.6, R * 0.03), col = api.color(getComputedStyle(el).fill) || [0, 0, 0, 1];
    var m = new T.Mesh(new T.CylinderGeometry(rr, rr, c.w, 32, 1, true), api.material({ color: api.colorT(col), roughness: 0.5, side: T.DoubleSide }));
    m.rotation.z = Math.PI / 2; m.position.copy(api.mundo(c.cx, cb.cy, R));
    return m;
  });
  P('#rc-svg', 'line', function (el, api, T) {
    var b = cuerpoRC(el), cb = b && api.cajaDe(b), L = api.lineas()[0]; if (!cb || !L || L.length < 2) return null;
    var R = cb.h / 2, cs = getComputedStyle(el), r = Math.max(1, num(cs.strokeWidth, 6) * api.escala / 2), col = api.color(cs.stroke) || [134, 142, 150, 1];
    var a = L[0], z = L[L.length - 1];
    return barra(T, api.mundo(a[0], a[1], R), api.mundo(z[0], z[1], R), r, api.material({ color: api.colorT(col), metalness: 0.8, roughness: 0.3 }));
  });
})();
