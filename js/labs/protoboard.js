/* LABORATORIO DE PROTOBOARD EN 3D (G51) · Cibernética I, anexo A.1. Cuatro pestañas de Bootstrap con un solo visor three.js que pasa de una a otra:
   1) protoboard por dentro · 2) componentes por separado · 3) armar el circuito del LED (serie o paralelo) · 4) compuertas 74LS08, 74LS32 y 74LS04.
   Unidad del modelo: 1 = 2.54 mm (separación entre orificios). La página es 3D por naturaleza: three.js se pide al abrir (C3D.carga, js/3d/c3d.js).
   Simulación: I = (V − n·V_LED)/R en serie; en paralelo cada LED lleva su propia resistencia. Umbrales didácticos: menos de 5 mA, débil; más de 30 mA, se quema. */
(function () {
  'use strict';
  var raiz = document.getElementById('pb-lab'); if (!raiz) return;
  var RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches), T = null;
  function $(s, r) { return (r || raiz).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || raiz).querySelectorAll(s)); }
  function tex(el) { if (window.Util && Util.tex) Util.tex(el); }
  function M(s) { return '<span data-tex="' + s + '"></span>'; }
  function X(c) { return c - 15.5; }
  var Z = { j: -5.5, i: -4.5, h: -3.5, g: -2.5, f: -1.5, e: 1.5, d: 2.5, c: 3.5, b: 4.5, a: 5.5, '+': -9.5, '-': 9.5 };
  var COLB = ['#111827', '#7C4A21', '#C62828', '#E8590C', '#EAB308', '#2F855A', '#1D4ED8', '#7C3AED', '#6B7280', '#F8FAFC'];
  var LEDS = { rojo: { n: 'Rojo', v: 2, c: '#E53935' }, amarillo: { n: 'Amarillo', v: 2.1, c: '#F2B705' }, azul: { n: 'Azul', v: 3, c: '#2563EB' } };
  var CHIP = { and: { n: '74LS08', t: 'AND', x: 'F=A\\cdot B', p: [1, 2, 3], f: function (a, b) { return a & b; } }, or: { n: '74LS32', t: 'OR', x: 'F=A+B', p: [1, 2, 3], f: function (a, b) { return a | b; } }, not: { n: '74LS04', t: 'NOT', x: 'F=\\overline{A}', p: [1, 2], f: function (a) { return 1 - a; } } };
  var OPC = { and: '#0E7490', or: '#A8327A', not: '#C0392B' };

  /* ================= visor: órbita, separación, rótulos ================= */
  var vis = null;
  function Visor(el) {
    var s = this; s.el = el; s.cv = $('canvas', el); s.r = new T.WebGLRenderer({ canvas: s.cv, antialias: true, alpha: true }); s.r.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    s.e = new T.Scene(); s.e.add(new T.HemisphereLight(0xffffff, 0xb6c2d1, 2.1)); var l = new T.DirectionalLight(0xffffff, 2.2); l.position.set(-12, 30, 18); s.e.add(l);
    s.cam = new T.PerspectiveCamera(32, 1.6, 0.5, 400); s.tw = []; s.cada = null; s.ver = true; s.raf = 0; s.ini = [-0.45, 0.75, 1]; s.vista0();
    new ResizeObserver(function () { s.mide(); }).observe(el);
    new IntersectionObserver(function (q) { s.ver = q[0].isIntersecting; if (s.ver) s.pide(); }).observe(el);
    var p = null;
    s.cv.addEventListener('pointerdown', function (e) { p = { x: e.clientX, y: e.clientY, az: s.az, al: s.al, m: 0 }; s.cv.setPointerCapture(e.pointerId); });
    s.cv.addEventListener('pointermove', function (e) { if (!p) return; var dx = e.clientX - p.x, dy = e.clientY - p.y; if (!p.m && Math.hypot(dx, dy) < 5) return; p.m = 1; s.az = p.az - dx * 0.008; if (e.pointerType !== 'touch') s.al = lim(p.al + dy * 0.006, -0.3, 1.5); s.pide(); });
    s.cv.addEventListener('pointerup', function (e) { if (p && !p.m && s.toca) s.toca(s.rayo(e)); p = null; }); s.cv.addEventListener('pointercancel', function () { p = null; });
    s.cv.addEventListener('wheel', function (e) { if (!e.ctrlKey) return; e.preventDefault(); s.mueve(e.deltaY < 0 ? 'mas' : 'men'); }, { passive: false });
    s.cv.addEventListener('keydown', function (e) { var a = { ArrowLeft: 'izq', ArrowRight: 'der', ArrowUp: 'arr', ArrowDown: 'aba', '+': 'mas', '-': 'men', 0: 'ini' }[e.key]; if (a) { e.preventDefault(); s.mueve(a); } });
    $('.pb-ctl', el).addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (b) s.mueve(b.dataset.v); });
  }
  function lim(v, a, b) { return v < a ? a : v > b ? b : v; }
  var V = Visor.prototype;
  V.vista0 = function () { this.az = this.ini[0]; this.al = this.ini[1]; this.zm = this.ini[2]; };
  V.mueve = function (a) { var s = this; if (a === 'izq') s.az += 0.25; else if (a === 'der') s.az -= 0.25; else if (a === 'arr') s.al = lim(s.al + 0.15, -0.3, 1.5); else if (a === 'aba') s.al = lim(s.al - 0.15, -0.3, 1.5); else if (a === 'mas') s.zm = Math.min(3.5, s.zm * 1.2); else if (a === 'men') s.zm = Math.max(0.5, s.zm / 1.2); else s.vista0(); s.pide(); };
  V.mide = function () { var w = this.el.clientWidth, h = this.cv.clientHeight; if (!w || !h) return; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.pide(); };
  V.rayo = function (e) { var b = this.cv.getBoundingClientRect(), r = new T.Raycaster(); this.camara(); r.setFromCamera(new T.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), this.cam); return r; };
  V.usa = function (m, ini) { var s = this; if (s.m) { s.e.remove(s.m.g); s.m.g.traverse(function (o) { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); } s.m = m; s.tw = []; s.cada = m.cada || null; s.toca = m.toca || null; s.e.add(m.g); if (ini) { s.ini = ini; s.vista0(); } s.mide(); s.pide(); };
  function medida(m) { var u = new T.Box3(), b = new T.Box3(); m.g.updateMatrixWorld(true); m.g.traverse(function (o) { if (o.isMesh && o.visible || o.isLine) { b.setFromObject(o); u.union(b); } }); var c = u.getCenter(new T.Vector3()), z = u.getSize(new T.Vector3()); return { c: c.toArray(), r: z.length() / 2 }; }
  V.camara = function () { var s = this, m = s.m, q = m.k || 0, E = m.enc; if (E) { m.radio = E[0].r + (E[1].r - E[0].r) * q; m.c = E[0].c.map(function (v, i) { return v + (E[1].c[i] - v) * q; }); } var R = (m.radio || 18) * 0.92, d = R / Math.sin(16 * Math.PI / 180) / Math.min(1, Math.max(0.5, s.cam.aspect * 0.8)) / s.zm, c = m.c || [0, 0, 0]; s.cam.position.set(c[0] + d * Math.cos(s.al) * Math.sin(s.az), c[1] + d * Math.sin(s.al), c[2] + d * Math.cos(s.al) * Math.cos(s.az)); s.cam.lookAt(c[0], c[1], c[2]); };
  V.pide = function () { var s = this; if (!s.raf && s.m) s.raf = requestAnimationFrame(function (t) { s.raf = 0; s.cuadro(t); }); };
  V.anima = function (dur, fn, fin) { if (RM) dur = 0; this.tw.push({ d: dur * 1000, f: fn, z: fin }); this.pide(); };
  V.cuadro = function (t) {
    var s = this, dt = Math.min(0.05, (t - (s.t || t)) / 1000), sigue = false; s.t = t;
    s.tw = s.tw.filter(function (w) { if (w.t0 == null) w.t0 = t; var k = w.d ? Math.min(1, (t - w.t0) / w.d) : 1; w.f(k < 0.5 ? 2 * k * k : 1 - Math.pow(2 - 2 * k, 2) / 2); if (k >= 1) { if (w.z) w.z(); return false; } return true; });
    if (s.cada && s.cada(dt, t)) sigue = true;
    s.camara(); var h = s.cv.clientHeight || 400, v = new T.Vector3(), u = 2 * Math.tan(16 * Math.PI / 180) / h;
    s.m.g.traverse(function (o) { if (o.userData.px) { o.getWorldPosition(v); var k = v.distanceTo(s.cam.position) * u; o.scale.set(o.userData.px[0] * k, o.userData.px[1] * k, 1); } });
    s.r.render(s.e, s.cam); if ((sigue && !RM || s.tw.length) && s.ver) s.pide();
  };

  /* ================= piezas ================= */
  function mat(c, o) { o = o || {}; var m = new T.MeshStandardMaterial({ color: c, roughness: o.r == null ? 0.55 : o.r, metalness: o.m || 0 }); if (o.op) { m.transparent = true; m.opacity = o.op; m.depthWrite = false; } return m; }
  var METAL = { r: 0.3, m: 0.75 };
  function caja(g, w, h, d, m, x, y, z) { var o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x || 0, y || 0, z || 0); g.add(o); return o; }
  function cil(g, r1, r2, h, m, x, y, z, eje) { var o = new T.Mesh(new T.CylinderGeometry(r1, r2, h, 28), m); if (eje === 'x') o.rotation.z = Math.PI / 2; o.position.set(x || 0, y || 0, z || 0); g.add(o); return o; }
  function tubo(g, pts, r, m) { var c = new T.CatmullRomCurve3(pts.map(function (p) { return new T.Vector3(p[0], p[1], p[2]); }), false, 'centripetal'), o = new T.Mesh(new T.TubeGeometry(c, pts.length * 10, r, 8, false), m); g.add(o); return c.getPoints(24); }
  function rot(g, t, x, y, z, col, a) {
    var cv = document.createElement('canvas'), q = cv.getContext('2d'), f = '700 40px "Segoe UI",Roboto,Arial,sans-serif'; q.font = f; cv.width = Math.ceil(q.measureText(t).width) + 28; cv.height = 60; q.font = f;
    q.fillStyle = 'rgba(255,255,255,.93)'; q.fillRect(0, 0, cv.width, 60); q.fillStyle = col || '#1E293B'; q.textBaseline = 'middle'; q.fillText(t, 14, 32);
    var x3 = new T.CanvasTexture(cv); x3.colorSpace = T.SRGBColorSpace; var s = new T.Sprite(new T.SpriteMaterial({ map: x3, depthTest: false })); s.renderOrder = 9; s.position.set(x, y, z); s.userData.px = [cv.width / 2, 30]; g.add(s);
    if (a) { s.center.set(a[0] < x ? 0 : a[0] > x ? 1 : 0.5, 0.5); g.add(new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(a[0], a[1], a[2]), new T.Vector3(x, y, z)]), new T.LineBasicMaterial({ color: col || '#64748B' }))); }
    return s;
  }
  function capa(g, dir) { var c = new T.Group(); c.userData.dir = dir; g.add(c); return c; }
  /* separa todas las capas de un modelo: k de 0 (unido) a 1 (explosión) */
  function abre(m, k) { m.k = k; m.capas.forEach(function (c) { var d = c.userData.dir; c.position.set(d[0] * k, d[1] * k, d[2] * k); if (c.userData.al) c.userData.al(k); }); }

  /* protoboard de 30 columnas (400 orificios): tapa, tiras de 5 contactos, rieles y base adhesiva */
  function tablero(g, op) {
    var capas = [], tapa = capa(g, [0, 13, -11]), tiras = capa(g, [0, 0, 0]), base = capa(g, [0, -10, 9]), mp = mat('#F4F1EA', { r: 0.7, op: op || 0 }); capas.push(tapa, tiras, base);
    caja(tapa, 32.5, 2.2, 21.4, mp, 0, -1.1, 0); caja(tapa, 32.5, 0.06, 1.4, mat('#CFC9BB'), 0, 0.02, 0);
    var H = []; for (var c = 1; c <= 30; c++) 'jihgfedcba'.split('').forEach(function (f) { H.push([X(c), Z[f]]); });
    for (c = 1; c <= 30; c++) if (c % 6) [-9.5, -8.5, 8.5, 9.5].forEach(function (z) { H.push([X(c), z]); });
    var ins = new T.InstancedMesh(new T.BoxGeometry(0.42, 0.05, 0.42), mat('#1F2937'), H.length), mt = new T.Matrix4(); H.forEach(function (h, i) { mt.setPosition(h[0], 0.02, h[1]); ins.setMatrixAt(i, mt); }); tapa.add(ins); ins.userData.H = H;
    [[-10.15, '#C62828'], [-7.85, '#1D4ED8'], [7.85, '#C62828'], [10.15, '#1D4ED8']].forEach(function (l) { caja(tapa, 30, 0.05, 0.14, mat(l[1]), 0, 0.03, l[0]); });
    var mm = mat('#AEB8C4', METAL), S = {};
    for (c = 1; c <= 30; c++) [['s', -3.5], ['i', 3.5]].forEach(function (l) { var t = new T.Group(), m1 = mm.clone(); caja(t, 0.5, 0.12, 4.7, m1, 0, -1.9, 0); for (var k = -2; k <= 2; k++) { caja(t, 0.08, 1.1, 0.5, m1, -0.2, -1.35, k); caja(t, 0.08, 1.1, 0.5, m1, 0.2, -1.35, k); } t.position.set(X(c), 0, l[1]); tiras.add(t); S[l[0] + c] = m1; });
    [-9.5, -8.5, 8.5, 9.5].forEach(function (z) { var m1 = mm.clone(); caja(tiras, 30, 0.5, 0.5, m1, 0, -1.6, z); S['r' + z] = m1; });
    caja(base, 32.5, 0.25, 21.4, mat('#E7C873', { r: 0.9 }), 0, -2.35, 0);
    return { capas: capas, tapa: tapa, tiras: tiras, base: base, S: S, agujeros: ins };
  }
  /* cable con arco entre dos orificios; devuelve sus puntos para animar la corriente */
  function cable(g, a, b, col, alto) { var L = Math.hypot(a[0] - b[0], a[1] - b[1]), h = alto || 1.6 + L * 0.22; return tubo(g, [[a[0], -0.4, a[1]], [a[0], 0.9, a[1]], [(a[0] + b[0]) / 2, h, (a[1] + b[1]) / 2], [b[0], 0.9, b[1]], [b[0], -0.4, b[1]]], 0.2, mat(col, { r: 0.45 })); }
  function bandas(R) { var e = Math.floor(Math.log10(R)) - 1, d = Math.round(R / Math.pow(10, e)); return [Math.floor(d / 10), d % 10, e]; }
  function resistencia(g, x, z, L, R) {
    var m = mat('#C7CDD6', METAL), y = 1.5; tubo(g, [[x, -0.4, z], [x, y - 0.3, z], [x + 0.5, y, z], [x + L - 0.5, y, z], [x + L, y - 0.3, z], [x + L, -0.4, z]], 0.1, m);
    cil(g, 0.5, 0.5, 2.5, mat('#E3C08F'), x + L / 2, y, z, 'x'); [-1, 1].forEach(function (s) { cil(g, 0.6, 0.6, 0.55, mat('#E3C08F'), x + L / 2 + s * 1.05, y, z, 'x'); });
    bandas(R).concat('oro').forEach(function (b, i) { cil(g, 0.63, 0.63, 0.24, mat(b === 'oro' ? '#C9A227' : COLB[b]), x + L / 2 + [-1.05, -0.45, 0.1, 1.05][i], y, z, 'x'); });
    return [[x, 0, z], [x, y, z], [x + L, y, z], [x + L, 0, z]].map(function (p) { return new T.Vector3(p[0], p[1], p[2]); });
  }
  function led(g, x, z, L, col) {
    var o = { m: new T.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0, transparent: true, opacity: 0.75, roughness: 0.2 }) }, mt = mat('#C7CDD6', METAL), cx = x + L / 2, y = 2.6;
    tubo(g, [[x, -0.4, z], [x, 1.1, z], [cx - 0.45, 1.8, z], [cx - 0.45, y + 0.3, z]], 0.1, mt); tubo(g, [[x + L, -0.4, z], [x + L, 1.1, z], [cx + 0.45, 1.8, z], [cx + 0.45, y + 0.2, z]], 0.1, mt);
    cil(g, 1.15, 1.15, 0.3, o.m, cx, y, z); cil(g, 0.98, 0.98, 1.6, o.m, cx, y + 0.9, z); var d = new T.Mesh(new T.SphereGeometry(0.98, 28, 14, 0, 6.3, 0, Math.PI / 2), o.m); d.position.set(cx, y + 1.7, z); g.add(d);
    o.halo = new T.Mesh(new T.SphereGeometry(2.1, 24, 16), new T.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, depthWrite: false })); o.halo.position.set(cx, y + 1.3, z); g.add(o.halo);
    o.humo = []; for (var i = 0; i < 5; i++) { var h = new T.Mesh(new T.SphereGeometry(0.5, 12, 8), new T.MeshBasicMaterial({ color: '#475569', transparent: true, opacity: 0, depthWrite: false })); h.position.set(cx, y + 2, z); g.add(h); o.humo.push(h); }
    o.p = [cx, y, z]; o.pts = [[x, 0, z], [cx - 0.45, 1.8, z], [cx, y + 0.6, z], [cx + 0.45, 1.8, z], [x + L, 0, z]].map(function (p) { return new T.Vector3(p[0], p[1], p[2]); });
    o.brillo = function (k) { o.m.emissiveIntensity = k * 1.1; o.halo.material.opacity = k * 0.3; };
    o.quema = function () { o.m.color.set('#30343B'); o.m.emissiveIntensity = 0; o.halo.material.opacity = 0; };
    return o;
  }
  function bateria(g, x, z) {
    var b = new T.Group(); b.position.set(x, 0, z); g.add(b); caja(b, 6.6, 9, 10.4, mat('#1E293B'), 0, 2.4, 0); caja(b, 6.7, 9.05, 3, mat('#C9A227'), 0, 2.4, -3.75);
    cil(b, 0.9, 0.9, 0.7, mat('#D6DCE4', METAL), 0, 7.2, -2.6); cil(b, 1.25, 1.25, 0.7, mat('#D6DCE4', METAL), 0, 7.2, 2.6); rot(b, '+', 0, 8.9, -2.6, '#C62828'); rot(b, '−', 0, 8.9, 2.6, '#1D4ED8'); return b;
  }
  /* puntos de corriente que recorren un camino cerrado (sentido convencional: de + a −) */
  function flujo(g, pts, n) { var c = new T.CatmullRomCurve3(pts, false, 'centripetal'), L = [], m = new T.MeshBasicMaterial({ color: '#F59E0B' }), geo = new T.SphereGeometry(0.28, 10, 8); c.arcLengthDivisions = 300; for (var i = 0; i < n; i++) { var o = new T.Mesh(geo, m); g.add(o); L.push(o); } var u = 0; return { v: 0, ver: function (s) { L.forEach(function (o) { o.visible = s; }); }, avanza: function (dt) { u = (u + dt * this.v) % 1; L.forEach(function (o, i) { c.getPointAt((u + i / n) % 1, o.position); }); } }; }

  /* ================= 1 · protoboard ================= */
  function mTablero() {
    var g = new T.Group(), b = tablero(g), m = { g: g, capas: b.capas, radio: 17.5, abre: 0.35, k: 0, c: [0, 0, 0] }, act = [];
    rot(b.tapa, 'Tapa', 0, 3.4, -10.7, '', [0, 0, -10.7]); rot(b.tiras, 'Tiras de 5', 0, 3, -3.5, '', [0, -1, -3.5]); rot(b.tiras, 'Rieles + y −', 0, 1.4, 11.5, '', [0, -1.4, 9.5]); rot(b.base, 'Base adhesiva', 0, -2, 12.5, '', [0, -2.3, 10.7]);
    m.marca = function (id, txt) { act.forEach(function (x) { x.color.set('#AEB8C4'); x.emissive.set(0); }); act = []; id.forEach(function (i) { var x = b.S[i]; x.color.set('#F59E0B'); x.emissive.set('#7A4B00'); act.push(x); }); $('#pb-une').innerHTML = txt; if (vis) vis.pide(); };
    m.col = function (c, l) { m.marca([(l === 's' ? 's' : 'i') + c], 'Columna ' + c + ', filas ' + (l === 's' ? 'f a j' : 'a a e') + ': los <b>5 orificios</b> están unidos por la misma tira. El canal central separa las dos mitades.'); };
    m.toca = function (r) { var q = r.intersectObject(b.agujeros)[0]; if (!q) return; var h = b.agujeros.userData.H[q.instanceId], c = Math.round(h[0] + 15.5); if (Math.abs(h[1]) > 6) m.marca(['r' + h[1]], 'Riel de alimentación: <b>todos sus orificios</b> están unidos a lo largo. En algunas protoboards el riel se interrumpe a la mitad.'); else { $('#pb-col').value = c; $('#pb-mitad').value = h[1] < 0 ? 's' : 'i'; $('#pb-col-v').textContent = c; m.col(c, h[1] < 0 ? 's' : 'i'); } };
    return m;
  }
  /* ================= 2 · componentes ================= */
  var COMP = {
    led: { t: 'LED', d: 'Diodo que emite luz. Solo conduce en un sentido: del ánodo (+) al cátodo (−).', p: [['Encapsulado', 'resina que protege y dirige la luz; su lado plano indica el cátodo.'], ['Chip semiconductor', 'aquí se produce la luz cuando pasa la corriente.'], ['Hilo', 'une el ánodo con el semiconductor.'], ['Ánodo (+)', 'pata larga.'], ['Cátodo (−)', 'pata corta; sostiene el semiconductor.']] },
    res: { t: 'Resistencia', d: 'Limita la corriente. Su valor se lee en las franjas de color.', p: [['Recubrimiento', 'aísla y lleva las franjas de color.'], ['Película resistiva', 'su corte en espiral alarga el camino y fija el valor.'], ['Núcleo cerámico', 'soporte aislante.'], ['Casquillos y patas', 'conectan la película con el circuito.']] },
    bat: { t: 'Batería de 9 V', d: 'Mantiene la diferencia de voltaje que empuja la corriente.', p: [['Carcasa', 'protege las pilas.'], ['Seis pilas de 1.5 V', 'están en serie: 6 × 1.5 V = 9 V.'], ['Terminales', 'el pequeño es el positivo (+); el grande, el negativo (−).']] }
  };
  function mComp(q) {
    var g = new T.Group(), L = [], m = { g: g, capas: L, radio: 6.5, abre: 0.75, k: 0, c: [0, 0, 0] }, f = null, c;
    if (q === 'led') {
      var me = new T.MeshStandardMaterial({ color: '#E53935', emissive: '#E53935', emissiveIntensity: 0.4, transparent: true, opacity: 0.38, roughness: 0.15, depthWrite: false });
      c = capa(g, [0, 7, 0]); cil(c, 2, 2, 3, me, 0, 1.5, 0); var d = new T.Mesh(new T.SphereGeometry(2, 36, 18, 0, 6.3, 0, Math.PI / 2), me); d.position.y = 3; c.add(d); cil(c, 2.4, 2.4, 0.6, me, 0, 0, 0); rot(c, 'Encapsulado', 3.2, 3, 0, '', [2, 3, 0]); L.push(c);
      c = capa(g, [0, 2, 0]); var ch = caja(c, 0.45, 0.25, 0.45, new T.MeshStandardMaterial({ color: '#FFE0DC', emissive: '#FF5A4D', emissiveIntensity: 1 }), 0.55, 1.95, 0); rot(c, 'Chip', 3.2, 2, 0, '', [0.8, 2, 0]); L.push(c);
      c = capa(g, [0, 3.6, 0]); tubo(c, [[0.55, 2.1, 0], [0, 2.7, 0], [-0.75, 2.2, 0]], 0.08, mat('#C9A227', METAL)); rot(c, 'Hilo', -2.6, 2.7, 0, '', [-0.3, 2.6, 0]); L.push(c);
      c = capa(g, [-2, 0, 0]); caja(c, 0.3, 7, 0.3, mat('#C7CDD6', METAL), -0.8, -1.6, 0); caja(c, 0.7, 0.7, 0.3, mat('#C7CDD6', METAL), -0.75, 1.7, 0); rot(c, 'Ánodo (+)', -1.8, -3, 0, '#C62828', [-0.95, -3, 0]); L.push(c);
      c = capa(g, [2, 0, 0]); caja(c, 0.3, 5.6, 0.3, mat('#C7CDD6', METAL), 0.8, -0.9, 0); cil(c, 0.7, 0.45, 0.7, mat('#C7CDD6', METAL), 0.6, 1.5, 0); rot(c, 'Cátodo (−)', 1.8, -2, 0, '#1D4ED8', [0.95, -2, 0]); L.push(c);
      f = [[-0.8, -5, 0], [-0.8, 2.1, 0], [0, 2.7, 0], [0.55, 2, 0], [0.8, 1, 0], [0.8, -3.6, 0]];
    } else if (q === 'res') {
      var R = mat('#E3C08F'); c = capa(g, [0, 5, 0]); cil(c, 1.25, 1.25, 5, R, 0, 0, 0, 'x'); [-1, 1].forEach(function (s) { cil(c, 1.5, 1.5, 1.2, R, s * 2.2, 0, 0, 'x'); }); [2, 2, 1, 'o'].forEach(function (b, i) { cil(c, i % 3 ? 1.3 : 1.55, i % 3 ? 1.3 : 1.55, 0.45, mat(b === 'o' ? '#C9A227' : COLB[b]), [-2.2, -0.9, 0.2, 2.2][i], 0, 0, 'x'); }); rot(c, 'Recubrimiento: 220 Ω', 0, 2.7, 0, '', [0, 1.3, 0]); L.push(c);
      c = capa(g, [0, 0, 0]); var pt = []; for (var i = 0; i <= 90; i++) pt.push([-2.3 + i * 4.6 / 90, Math.sin(i * 0.42) * 0.95, Math.cos(i * 0.42) * 0.95]); tubo(c, pt, 0.16, mat('#4B5563', { r: 0.6 })); rot(c, 'Película en espiral', 0, 2.1, 0, '', [0, 1, 0]); L.push(c);
      c = capa(g, [0, -4, 0]); cil(c, 0.8, 0.8, 4.6, mat('#F8FAFC'), 0, 0, 0, 'x'); rot(c, 'Núcleo cerámico', 0, -2, 0, '', [0, -0.8, 0]); L.push(c);
      [-1, 1].forEach(function (s) { c = capa(g, [s * 2.2, 0, 0]); cil(c, 1.05, 1.05, 0.5, mat('#C7CDD6', METAL), s * 2.5, 0, 0, 'x'); cil(c, 0.14, 0.14, 3, mat('#C7CDD6', METAL), s * 4.2, 0, 0, 'x'); if (s > 0) rot(c, 'Casquillo y pata', 3.6, -1.9, 0, '', [3.6, 0, 0]); L.push(c); });
      f = [[-5.6, 0, 0], [-2.4, 0, 0]].concat(pt.filter(function (x, i) { return !(i % 3); })).concat([[2.4, 0, 0], [5.6, 0, 0]]);
    } else {
      m.radio = 7.5; c = capa(g, [-4.5, 0, 0]); caja(c, 0.25, 9.4, 5.2, mat('#1E293B'), -2.7, 0, 0); caja(c, 0.27, 3, 5.2, mat('#C9A227'), -2.7, 3.2, 0); rot(c, 'Carcasa', -2.7, 5.8, 0, '', [-2.7, 4.7, 0]); L.push(c);
      c = capa(g, [4.5, 0, 0]); caja(c, 0.25, 9.4, 5.2, mat('#1E293B'), 2.7, 0, 0); caja(c, 0.27, 3, 5.2, mat('#C9A227'), 2.7, 3.2, 0); L.push(c);
      for (var a = 0; a < 6; a++) { var x = (a % 3 - 1) * 1.65, z = a < 3 ? -0.9 : 0.9; c = capa(g, [x * 0.9, 0, z * 1.8]); cil(c, 0.78, 0.78, 7.6, mat(a % 2 ? '#64748B' : '#94A3B8', { r: 0.35, m: 0.4 }), x, -0.4, z); cil(c, 0.28, 0.28, 0.3, mat('#E2E8F0', METAL), x, a % 2 ? -4.35 : 3.55, z); if (a === 4) rot(c, '6 pilas de 1.5 V', x, -6, z, '', [x, -4.3, z]); L.push(c); }
      c = capa(g, [0, 4, 0]); caja(c, 5.2, 0.35, 5, mat('#334155'), 0, 4.6, 0); cil(c, 0.65, 0.65, 0.6, mat('#D6DCE4', METAL), -1.4, 5, 0); cil(c, 0.95, 0.95, 0.6, mat('#D6DCE4', METAL), 1.4, 5, 0); rot(c, '+', -1.4, 6.3, 0, '#C62828'); rot(c, '−', 1.4, 6.3, 0, '#1D4ED8'); L.push(c);
    }
    var fl = f ? flujo(g, f.map(function (p) { return new T.Vector3(p[0], p[1], p[2]); }), 9) : null, gira = q === 'bat';
    if (fl) { fl.v = 0.12; fl.ver(false); }
    m.anda = false; m.cada = function (dt) { if (!m.anda) return false; if (fl) { fl.ver(m.k < 0.02); if (m.k < 0.02) fl.avanza(dt); } if (vis && (gira || m.k >= 0.02)) vis.az += dt * 0.5; if (me) me.emissiveIntensity = 0.75 + Math.sin(performance.now() / 300) * 0.2; return true; };
    m.para = function () { if (fl) fl.ver(false); if (me) me.emissiveIntensity = 0.4; };
    return m;
  }
  /* ================= 3 · circuito del LED ================= */
  var est = { n: 1, con: 'serie', V: 9, R: 470, led: 'rojo', paso: 0, roto: false };
  function calc() {
    var l = LEDS[est.led], s = est.con === 'serie', caida = s ? est.n * l.v : l.v, vr = Math.max(0, est.V - caida), I = vr / est.R, P = I * I * est.R;
    return { l: l, s: s, caida: caida, vr: vr, I: I, mA: I * 1000, tot: s ? I * 1000 : I * 1000 * est.n, P: P, e: I <= 0 ? 'no' : I < 0.005 ? 'debil' : I <= 0.02 ? 'bien' : I <= 0.03 ? 'alto' : 'quema' };
  }
  function mCircuito() {
    var g = new T.Group(), b = tablero(g), G = [], m = { g: g, capas: b.capas, radio: 21, k: 0, abre: 0, c: [-4, 0, 0], G: G }, LS = [], F = [], c = calc(), col = LEDS[est.led].c, i;
    for (i = 0; i < 4; i++) { var q = new T.Group(); q.visible = false; g.add(q); G.push(q); }
    bateria(G[0], -22, 0); var e1 = [-22, 7.4, -2.6], e2 = [-22, 7.4, 2.6];
    var w1 = tubo(G[0], [e1, [-20, 9, -5], [-17, 4, -9], [X(1), 1, -9.5], [X(1), -0.4, -9.5]], 0.2, mat('#C62828')), w2 = tubo(G[0], [e2, [-20, 9, 5], [-17, 4, 9], [X(1), 1, 9.5], [X(1), -0.4, 9.5]], 0.2, mat('#1E293B'));
    function rama(bc, n) {
      var P = w1.slice(), y = -0.5; function pt(x, z) { P.push(new T.Vector3(x, y, z)); }
      pt(X(bc), Z['+']); P = P.concat(cable(G[1], [X(bc), Z['+']], [X(bc), Z.j], '#C62828')); P = P.concat(resistencia(G[1], X(bc), Z.h, 5, est.R));
      var x = bc + 5; for (var k = 0; k < n; k++) { var o = led(G[2], X(x), Z.g, 3, col); LS.push(o); P = P.concat(o.pts); x += 3; }
      P = P.concat(cable(G[3], [X(x), Z.f], [X(x), Z['-']], '#1E293B', 4)); pt(X(1), Z['-']); P = P.concat(w2.slice().reverse()); F.push(flujo(g, P, 26));
    }
    if (est.con === 'serie') rama(3, est.n); else for (i = 0; i < est.n; i++) rama(3 + i * 9, 1);
    var hum = 0;
    m.pasos = function (n, anima) { G.forEach(function (q, j) { var v = j < n, nuevo = v && !q.visible; q.visible = v; if (nuevo && anima) { q.position.y = 8; vis.anima(0.8, function (k) { q.position.y = 8 * (1 - k); }, m.pon); } else q.position.y = 0; }); };
    m.pon = function () {
      var c = calc(), listo = est.paso >= 4 && !G.some(function (q) { return q.position.y > 0.01; }); if (listo && c.e === 'quema') { if (!est.roto) hum = 0; est.roto = true; }
      var on = listo && !est.roto; LS.forEach(function (o) { if (est.roto && listo) o.quema(); else o.brillo(on ? Math.min(1, 0.12 + c.mA / 20) * (c.mA > 0 ? 1 : 0) : 0); });
      F.forEach(function (f) { f.v = on && c.mA > 0 ? 0.03 + c.mA / 20 * 0.09 : 0; f.ver(f.v > 0); f.avanza(0); }); texto(); if (vis) vis.pide();
    };
    m.cada = function (dt) { var s = false; F.forEach(function (f) { if (f.v) { f.avanza(dt); s = true; } }); if (est.roto && est.paso >= 4 && hum < 4) { hum += dt || 0.016; LS.forEach(function (o) { o.humo.forEach(function (h, j) { var t = hum - j * 0.4; h.material.opacity = t > 0 ? Math.max(0, 0.5 - t * 0.2) : 0; h.position.y = o.p[1] + 2.4 + Math.max(0, t) * 1.8; h.scale.setScalar(1 + Math.max(0, t) * 0.7); }); }); s = true; } return s; };
    return m;
  }
  var PASOS = ['Empieza con la protoboard vacía.', 'Conecta la batería: + al riel rojo y − al riel azul.', 'Coloca la resistencia y un cable desde el riel +.', 'Coloca el LED: ánodo (+) hacia la resistencia, cátodo (−) hacia la salida.', 'Cierra el circuito con un cable del cátodo al riel −.'];
  var ESTADO = { no: ['El LED no enciende', 'El voltaje no alcanza lo que necesita el LED.'], debil: ['El LED enciende débil', 'Pasa muy poca corriente: sube el voltaje o baja la resistencia.'], bien: ['El LED enciende bien', 'La corriente está entre 5 y 20 mA.'], alto: ['Demasiado brillo', 'Más de 20 mA acorta la vida del LED: aumenta la resistencia.'], quema: ['El LED se quemó', 'Pasaron más de 30 mA. Es una simulación: baja el voltaje o aumenta la resistencia y cambia el LED.'] };
  function n2(v, d) { return (+v.toFixed(d == null ? 1 : d)).toString(); }
  var yo = false;
  function texto() {
    var c = calc(), e = est.paso < 4 ? null : est.roto ? 'quema' : c.e, s = $('#pb-estado');
    s.className = 'pb-estado' + (e ? ' pb-' + e : ''); s.innerHTML = e ? '<b>' + ESTADO[e][0] + '.</b> ' + ESTADO[e][1] : '<b>Circuito abierto.</b> Termina de armarlo para que circule la corriente.';
    $('#pb-paso').innerHTML = '<b>Paso ' + est.paso + ' de 4.</b> ' + PASOS[est.paso]; $('[data-pb="ant"]').disabled = !est.paso; $('[data-pb="sig"]').disabled = est.paso === 4; $('[data-pb="nuevo"]').hidden = !est.roto;
    $('#pb-v-v').textContent = n2(est.V) + ' V'; var f = $('#pb-ohm');
    var h = '<p>' + (c.s ? 'En <b>serie</b>, la misma corriente pasa por ' + (est.n > 1 ? 'los ' + est.n + ' LED y sus voltajes se suman.' : 'todo el circuito.') : 'En <b>paralelo</b>, cada LED tiene su resistencia y recibe el voltaje completo; las corrientes se suman.') + '</p><div class="pb-f">' + M('V_R=V-' + (c.s && est.n > 1 ? est.n + '\\cdot ' : '') + 'V_{LED}=' + n2(est.V) + '-' + (c.s && est.n > 1 ? est.n + '\\cdot ' : '') + n2(c.l.v) + (est.V > c.caida ? '=' + n2(c.vr) + '\\ \\mathrm{V}' : '\\le 0')) + '</div>';
    if (yo) h += '<p>Calcula tú la corriente ' + (c.s ? 'del circuito' : 'de cada LED') + ': ' + M('I=\\dfrac{V_R}{R}') + '. Resistencia: ' + est.R + ' Ω.</p>';
    else h += '<div class="pb-f">' + M('I=\\dfrac{V_R}{R}=\\dfrac{' + n2(c.vr) + '\\ \\mathrm{V}}{' + est.R + '\\ \\Omega}=' + n2(c.mA) + '\\ \\mathrm{mA}') + '</div>' + (!c.s && est.n > 1 ? '<div class="pb-f">' + M('I_{total}=' + est.n + '\\cdot ' + n2(c.mA) + '=' + n2(c.tot) + '\\ \\mathrm{mA}') + '</div>' : '') + '<div class="pb-f">' + M('P_R=V_R\\cdot I=' + n2(c.P, 3) + '\\ \\mathrm{W}') + '</div>' + (c.P > 0.25 ? '<p class="pb-aviso">Una resistencia de ¼ W soporta 0.25 W: aquí también se sobrecalienta.</p>' : '');
    f.innerHTML = h; tex(f); $('#pb-calc').hidden = !yo; $('#pb-calc-r').textContent = '';
  }
  /* ================= 4 · compuertas ================= */
  var gt = { t: 'and', A: 1, B: 0, ab: 0 };
  function integrado(g, id) {
    var c = CHIP[id], L = [], o = {}, x0 = X(12), xc = x0 + 3, ne = mat('#26303D', { r: 0.6 }), pl = mat('#C7CDD6', METAL), i;
    var ta = capa(g, [0, 6, -4]); caja(ta, 7.6, 0.55, 2.5, ne, xc, 1.15, 0); rot(ta, 'SN' + c.n + ' · ' + c.t, xc + 3, 4, -3, OPC[id], [xc + 3, 1.4, 0]); cil(ta, 0.32, 0.32, 0.08, mat('#94A3B8'), xc - 3.4, 1.45, 0); var ba = capa(g, [0, 0, 0]); caja(ba, 7.6, 0.55, 2.5, ne, xc, 0.55, 0); L.push(ta, ba);
    var int = new T.Group(); ba.add(int); caja(int, 1.4, 0.16, 1, mat('#8FA3BF', METAL), xc, 0.92, 0);
    for (i = 0; i < 7; i++) [1.5, -1.5].forEach(function (z) { var x = x0 + i, s = z > 0 ? 1 : -1; caja(ba, 0.45, 0.14, 0.5, pl, x, 0.75, s * 1.35); caja(ba, 0.3, 1.5, 0.14, pl, x, 0, z); tubo(int, [[x, 0.9, s * 1.05], [(x + xc) / 2, 1.25, s * 0.8], [xc + (i - 3) * 0.18, 1.02, s * 0.4]], 0.035, mat('#C9A227', METAL)); });
    o.capas = L; o.pin = function (p) { return p <= 7 ? [x0 + p - 1, 1.5] : [x0 + 14 - p, -1.5]; }; return o;
  }
  function mGate() {
    var g = new T.Group(), b = tablero(g), id = gt.t, c = CHIP[id], ch = integrado(g, id), m = { g: g, capas: ch.capas, radio: 17.5, abre: 0, k: 0, c: [0, 0, 0] }, dos = c.p.length === 3, sal = dos ? c.f(gt.A, gt.B) : c.f(gt.A);
    function colu(p) { return [ch.pin(p)[0], p <= 7 ? Z.b : Z.i]; }
    cable(g, colu(14), [colu(14)[0], Z['+']], '#C62828'); cable(g, colu(7), [colu(7)[0] + 1, Z['-']], '#1E293B');
    function entra(p, v, n, x) { cable(g, colu(p), v ? [x, 8.5] : [x, Z['-']], v ? '#2F855A' : '#64748B'); rot(g, n + ' = ' + v, x - (n === 'A' ? 2 : 0), 1, 11.8, v ? '#1F6B45' : '#475569'); }
    entra(1, gt.A, 'A', X(6)); if (dos) entra(2, gt.B, 'B', X(9));
    var ps = colu(c.p[c.p.length - 1]); cable(g, ps, [X(21), Z.b], OPC[id], 5.2); resistencia(g, X(21), Z.c, 4, 220); var l = led(g, X(25), Z.d, 2, '#E53935'); cable(g, [X(27), Z.a], [X(27), Z['-']], '#1E293B'); l.brillo(sal ? 0.85 : 0);
    rot(g, 'Pin 14: 5 V', X(12), 2.4, -11.5, '#C62828', [X(12), 0.6, -9.5]); rot(g, 'Pin 7: GND', X(19), 0.6, 12, '#1D4ED8', [X(19), 0.6, 9.5]); rot(g, 'F = ' + sal, X(26), 7.4, 2.5, OPC[id]); b.capas.forEach(function (q) { q.userData.dir = [0, 0, 0]; });
    return m;
  }
  function gTexto() {
    var c = CHIP[gt.t], dos = c.p.length === 3, s = dos ? c.f(gt.A, gt.B) : c.f(gt.A);
    $$('[data-gt]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.gt === gt.t); }); $('[data-ge="B"]').hidden = !dos; $$('[data-ge]').forEach(function (b) { var v = gt[b.dataset.ge]; b.textContent = b.dataset.ge + ' = ' + v; b.setAttribute('aria-pressed', !!v); });
    var L = dos ? [[0, 0], [0, 1], [1, 0], [1, 1]] : [[0], [1]];
    $('#pb-gt').innerHTML = '<p><b class="op-' + gt.t + '">' + c.t + ' (SN' + c.n + ')</b> ' + M(c.x) + '. ' + (dos ? 'Entradas en los pines 1 y 2, salida en el 3.' : 'Entrada en el pin 1, salida en el 2.') + ' Alimentación de 5 V en el pin 14 y tierra en el 7. Una entrada en 1 va al riel +; en 0, al riel −.</p><table class="pb-tv op-' + gt.t + '"><thead><tr><th scope="col">A</th>' + (dos ? '<th scope="col">B</th>' : '') + '<th scope="col">F</th></tr></thead><tbody>' + L.map(function (r) { var on = r[0] === gt.A && (!dos || r[1] === gt.B); return '<tr' + (on ? ' class="on" aria-current="true"' : '') + '>' + r.map(function (v) { return '<td>' + v + '</td>'; }).join('') + '<td><b>' + c.f(r[0], r[1]) + '</b></td></tr>'; }).join('') + '</tbody></table><p aria-live="polite">Ahora la salida vale <b>' + s + '</b>: el LED está ' + (s ? 'encendido' : 'apagado') + '.</p>'; tex($('#pb-gt'));
  }

  /* ================= pestañas y controles ================= */
  var tab = 't1', comp = 'led', mod = null;
  function pinta(ini) {
    var V0 = { t1: [-0.45, 0.75, 1], t2: [-0.5, 0.3, 1], t3: [-0.25, 0.8, 1], t4: [-0.2, 0.85, 1] }[tab];
    if (T) { mod = tab === 't1' ? mTablero() : tab === 't2' ? mComp(comp) : tab === 't3' ? mCircuito() : mGate(); if (tab !== 't3') { abre(mod, 1); var e1 = medida(mod); abre(mod, 0); mod.enc = [medida(mod), tab === 't4' ? medida(mod) : e1]; } vis.usa(mod, ini ? V0 : null); abre(mod, 0); if (tab === 't3') { mod.pasos(est.paso, false); mod.pon(); } if (tab === 't4' && gt.ab) abre(mod, gt.ab); }
    if (tab === 't1') { $('#pb-sep').value = 0; } if (tab === 't2') { $('#pb-sep2').value = 0; $('[data-pb="anda"]').setAttribute('aria-pressed', 'false'); compTexto(); } if (tab === 't3') texto(); if (tab === 't4') gTexto();
  }
  function compTexto() { var c = COMP[comp]; $$('[data-comp]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.comp === comp); }); $('#pb-comp').innerHTML = '<p>' + c.d + '</p><dl class="pb-dl">' + c.p.map(function (p) { return '<div><dt>' + p[0] + '</dt><dd>' + p[1] + '</dd></div>'; }).join('') + '</dl>'; }
  function separa(meta, sl) { if (!mod) return; var a = mod.k; vis.anima(1.6, function (k) { var v = a + (meta - a) * k; abre(mod, v); if (sl) sl.value = Math.round(v * 100); }); }
  function rehace() { est.roto = false; if (T && tab === 't3') pinta(false); else texto(); }
  raiz.addEventListener('shown.bs.tab', function (e) { tab = e.target.dataset.t; $('#' + e.target.getAttribute('aria-controls') + ' .pb-lugar').appendChild($('.pb-vista')); pinta(true); });
  raiz.addEventListener('input', function (e) {
    var t = e.target;
    if (t.id === 'pb-sep' || t.id === 'pb-sep2') { if (mod) { vis.tw = []; abre(mod, t.value / 100); vis.pide(); } }
    else if (t.id === 'pb-col' || t.id === 'pb-mitad') { $('#pb-col-v').textContent = $('#pb-col').value; if (mod && mod.col) { if (mod.k < 0.3) { separa(1, $('#pb-sep')); } mod.col(+$('#pb-col').value, $('#pb-mitad').value); } }
    else if (t.id === 'pb-v') { est.V = +t.value; if (mod && mod.pon) mod.pon(); else texto(); }
    else if (t.id === 'pb-r') { est.R = +t.value; rehace(); } else if (t.id === 'pb-n') { est.n = +t.value; rehace(); } else if (t.id === 'pb-con') { est.con = t.value; rehace(); } else if (t.id === 'pb-led') { est.led = t.value; rehace(); }
    else if (t.id === 'pb-yo') { yo = t.checked; texto(); }
  });
  raiz.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var a = b.dataset.pb;
    if (b.dataset.comp) { comp = b.dataset.comp; pinta(true); }
    else if (b.dataset.gt) { gt.t = b.dataset.gt; pinta(false); } else if (b.dataset.ge) { gt[b.dataset.ge] ^= 1; pinta(false); }
    else if (a === 'abre') separa(1, $('#pb-sep')); else if (a === 'une') separa(0, $('#pb-sep')); else if (a === 'abre2') separa(1, $('#pb-sep2')); else if (a === 'une2') separa(0, $('#pb-sep2'));
    else if (a === 'anda' && mod) { mod.anda = !mod.anda; b.setAttribute('aria-pressed', mod.anda); if (!mod.anda) mod.para(); vis.pide(); }
    else if (a === 'sig' || a === 'ant' || a === 'todo') { est.paso = a === 'todo' ? 4 : lim(est.paso + (a === 'sig' ? 1 : -1), 0, 4); if (est.paso < 4 && est.roto) { rehace(); return; } if (mod) { mod.pasos(est.paso, a !== 'ant'); mod.pon(); } else texto(); }
    else if (a === 'nuevo') { rehace(); }
    else if (a === 'chip' && mod) { gt.ab = gt.ab ? 0 : 1; b.setAttribute('aria-pressed', !!gt.ab); b.textContent = gt.ab ? 'Cerrar el integrado' : 'Ver el integrado por dentro'; separa(gt.ab); }
  });
  $('#pb-calc').addEventListener('submit', function (e) { e.preventDefault(); var v = parseFloat($('#pb-i').value.replace(',', '.')), c = calc(), o = $('#pb-calc-r'); if (!isFinite(v)) { o.textContent = 'Escribe la corriente en mA.'; return; } var ok = Math.abs(v - c.mA) <= Math.max(0.1, c.mA * 0.02); o.innerHTML = ok ? '<b>¡Correcto!</b> I = ' + n2(c.mA) + ' mA.' : Math.abs(v * 1000 - c.mA) <= Math.max(0.1, c.mA * 0.02) ? 'Vas bien, pero ese valor está en amperes: multiplícalo por 1000 para tenerlo en mA.' : 'Todavía no. Resta primero el voltaje del LED y divide entre ' + est.R + ' Ω.'; });
  function arranca() {
    texto(); gTexto(); compTexto();
    C3D.carga().then(function (m) { T = m; vis = new Visor($('.pb-vista')); $('.pb-carga').hidden = true; pinta(true); }).catch(function (e) { T = null; $('.pb-carga').textContent = 'Este navegador no pudo dibujar el 3D. Las explicaciones y los cálculos siguen funcionando.'; if (window.console) console.warn(e); });
  }
  window.PROTO = { est: est, calc: calc, vis: function () { return vis; }, mod: function () { return mod; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arranca); else arranca();
})();
