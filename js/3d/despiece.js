/* DESPIECE 3D (G51) · módulo común: visor three.js con órbita, piezas básicas, capas que se separan y se vuelven a unir, y panel listo para usar.
   Lo usan el laboratorio de protoboard (anexo A.1), los componentes por dentro (anexo A.3) y el modal de datasheets (2.6, 2.8 y 2.12).
   Visor(el, {env: k}) y D.panel(el, {env: k}): entorno de reflejos opcional (PMREM de una sala con paneles de luz) para que los metales se vean reales (G60, anexo A.3).
   D.panel(el) crea la vista con «Separación», «Despiezar» y «Volver a unir»; D.modelo({eje, gap, capas:[[nombre, texto, fn(grupo)]]}) numera cada capa. */
(function () {
  'use strict';
  if (window.DESPIECE) return;
  var RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches), T = null;
  function $(s, r) { return (r || document).querySelector(s); }
  /* ================= visor: órbita, separación, rótulos ================= */
  function Visor(el, op) {
    var s = this; s.el = el; s.cv = $('canvas', el); s.r = new T.WebGLRenderer({ canvas: s.cv, antialias: true, alpha: true }); s.r.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    s.e = new T.Scene();
    /* G55: estilo realista (js/3d/realista.js): luz de estudio, ACES, sombras suaves sobre un piso blanco invisible. Con {env: k} (G60), k es la intensidad de sus reflejos */
    if (window.REAL) { REAL.estudio(T, s.r, s.e, { entorno: op && op.env || null }); s.luz = REAL.luces(T, s.e, 20); s.piso = REAL.sombra(T, s.e, 400, 0, 0.18); }
    else { if (op && op.env) entorno(s, op.env); s.e.add(new T.HemisphereLight(0xffffff, 0xb6c2d1, op && op.env ? 1.5 : 2.1)); var l = new T.DirectionalLight(0xffffff, 2.2); l.position.set(-12, 30, 18); s.e.add(l); }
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
  /* sala gris con paneles de luz: solo sirve de reflejo (no se dibuja) */
  function entorno(s, k) {
    var pm = new T.PMREMGenerator(s.r), es = new T.Scene(), B = function (w, h, d, c, x, y, z) { var o = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({ color: c, side: T.BackSide })); o.position.set(x, y, z); es.add(o); return o; };
    B(40, 24, 40, 0x6b7584, 0, 0, 0); [[18, 0.3, 18, 4, 0, 11.6, 0], [0.3, 10, 16, 2.4, -19.6, 3, 0], [0.3, 8, 10, 1.5, 19.6, 2, 6], [14, 8, 0.3, 1.2, 0, 3, -19.6], [30, 0.3, 30, 0.35, 0, -11.8, 0]].forEach(function (p) { var o = new T.Mesh(new T.BoxGeometry(p[0], p[1], p[2]), new T.MeshBasicMaterial({ color: new T.Color(1, 1, 1).multiplyScalar(p[3]) })); o.position.set(p[4], p[5], p[6]); es.add(o); });
    s.e.environment = pm.fromScene(es, 0.035).texture; s.e.environmentIntensity = k; pm.dispose(); es.traverse(function (o) { if (o.geometry) { o.geometry.dispose(); o.material.dispose(); } });
  }
  function lim(v, a, b) { return v < a ? a : v > b ? b : v; }
  var V = Visor.prototype;
  V.vista0 = function () { this.az = this.ini[0]; this.al = this.ini[1]; this.zm = this.ini[2]; };
  V.mueve = function (a) { var s = this; if (a === 'izq') s.az += 0.25; else if (a === 'der') s.az -= 0.25; else if (a === 'arr') s.al = lim(s.al + 0.15, -0.3, 1.5); else if (a === 'aba') s.al = lim(s.al - 0.15, -0.3, 1.5); else if (a === 'mas') s.zm = Math.min(3.5, s.zm * 1.2); else if (a === 'men') s.zm = Math.max(0.5, s.zm / 1.2); else s.vista0(); s.pide(); };
  V.mide = function () { var w = this.el.clientWidth, h = this.cv.clientHeight; if (!w || !h) return; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.pide(); };
  V.rayo = function (e) { var b = this.cv.getBoundingClientRect(), r = new T.Raycaster(); this.camara(); r.setFromCamera(new T.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), this.cam); return r; };
  V.usa = function (m, ini) { var s = this; if (s.m) { s.e.remove(s.m.g); s.m.g.traverse(function (o) { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(function (q) { if (q.map && q.map.dispose) q.map.dispose(); q.dispose(); }); }); } s.m = m; s.tw = []; s.cada = m.cada || null; s.toca = m.toca || null; s.e.add(m.g); if (ini) { s.ini = ini; s.vista0(); } if (s.luz) { s.r.toneMappingExposure = m.expo || 0.95; s.sombras(); } s.mide(); s.pide(); };
  /* sombras a la medida del modelo: el piso va debajo de su punto más bajo y la luz encuadra su tamaño */
  V.sombras = function () {
    var s = this, b = new T.Box3(); s.m.g.updateMatrixWorld(true); s.m.g.traverse(function (o) { if (o.isMesh && !o.material.transparent) { o.castShadow = true; o.receiveShadow = true; } if (o.isMesh || o.isSprite) { if (!o.isSprite) b.expandByObject(o); } });
    if (b.isEmpty()) return; var c = b.getCenter(new T.Vector3()), r = Math.max(4, b.getSize(new T.Vector3()).length() / 2), k = s.luz.clave, sc = k.shadow.camera;
    s.piso.position.y = b.min.y - 0.02; s.piso.position.x = c.x; s.piso.position.z = c.z;
    k.position.set(c.x - 0.55 * r * 2, c.y + 1.1 * r * 2, c.z + 0.75 * r * 2); k.target.position.copy(c); sc.left = sc.bottom = -r * 1.3; sc.right = sc.top = r * 1.3; sc.near = 0.1; sc.far = r * 8; sc.updateProjectionMatrix();
  };
  function medida(m) { var u = new T.Box3(), b = new T.Box3(); m.g.updateMatrixWorld(true); m.g.traverse(function (o) { if (o.isMesh && o.visible || o.isLine) { b.setFromObject(o); u.union(b); } }); var c = u.getCenter(new T.Vector3()), z = u.getSize(new T.Vector3()); return { c: c.toArray(), r: z.length() / 2 }; }
  V.camara = function () { var s = this, m = s.m, q = m.k || 0, E = m.enc; if (E) { m.radio = E[0].r + (E[1].r - E[0].r) * q; m.c = E[0].c.map(function (v, i) { return v + (E[1].c[i] - v) * q; }); } var R = (m.radio || 18) * (m.aire || 0.92), d = R / Math.sin(16 * Math.PI / 180) / Math.min(1, Math.max(0.5, s.cam.aspect * 0.8)) / s.zm, c = m.c || [0, 0, 0]; s.cam.position.set(c[0] + d * Math.cos(s.al) * Math.sin(s.az), c[1] + d * Math.sin(s.al), c[2] + d * Math.cos(s.al) * Math.cos(s.az)); s.cam.lookAt(c[0], c[1], c[2]); };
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
  function mat(c, o) { o = o || {}; var m = new T.MeshStandardMaterial({ color: c, roughness: o.r == null ? 0.55 : o.r, metalness: o.m || 0 }); if (o.m && window.REAL) { m.metalness = Math.max(m.metalness, 0.9); m.roughness = Math.min(m.roughness, 0.3); } if (o.op) { m.transparent = true; m.opacity = o.op; m.depthWrite = false; } return m; }
  var METAL = { r: 0.3, m: 0.75 };
  function caja(g, w, h, d, m, x, y, z) { var o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x || 0, y || 0, z || 0); g.add(o); return o; }
  function cil(g, r1, r2, h, m, x, y, z, eje) { var o = new T.Mesh(new T.CylinderGeometry(r1, r2, h, 28), m); if (eje === 'x') o.rotation.z = Math.PI / 2; o.position.set(x || 0, y || 0, z || 0); g.add(o); return o; }
  function tubo(g, pts, r, m) { var c = new T.CatmullRomCurve3(pts.map(function (p) { return new T.Vector3(p[0], p[1], p[2]); }), false, 'centripetal'), o = new T.Mesh(new T.TubeGeometry(c, pts.length * 10, r, 8, false), m); g.add(o); return c.getPoints(24); }
  function rot(g, t, x, y, z, col, a) {
    var cv = document.createElement('canvas'), q = cv.getContext('2d'), f = '700 40px "Segoe UI",Roboto,Arial,sans-serif'; q.font = f; cv.width = Math.ceil(q.measureText(t).width) + 28; cv.height = 60; q.font = f;
    q.fillStyle = 'rgba(255,255,255,.93)'; q.fillRect(0, 0, cv.width, 60); q.fillStyle = col || '#1E293B'; q.textBaseline = 'middle'; q.fillText(t, 14, 32);
    var x3 = new T.CanvasTexture(cv); x3.colorSpace = T.SRGBColorSpace; var s = new T.Sprite(new T.SpriteMaterial({ toneMapped: false, map: x3, depthTest: false })); s.renderOrder = 9; s.position.set(x, y, z); s.userData.px = [cv.width / 2, 30]; g.add(s);
    if (a) { s.center.set(a[0] < x ? 0 : a[0] > x ? 1 : 0.5, 0.5); g.add(new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(a[0], a[1], a[2]), new T.Vector3(x, y, z)]), new T.LineBasicMaterial({ color: col || '#64748B' }))); }
    return s;
  }
  function capa(g, dir) { var c = new T.Group(); c.userData.dir = dir; g.add(c); return c; }
  /* separa todas las capas de un modelo: k de 0 (unido) a 1 (explosión) */
  function abre(m, k) { m.k = k; m.capas.forEach(function (c) { var d = c.userData.dir; c.position.set(d[0] * k, d[1] * k, d[2] * k); if (c.userData.al) c.userData.al(k); }); }


  /* modelo por capas numeradas, de la primera a la última sobre un eje */
  function modelo(o) {
    var g = new T.Group(), n = o.capas.length, k = { x: 0, y: 1, z: 2 }[o.eje || 'y'], m = { g: g, capas: [], k: 0, lista: o.capas.map(function (c) { return [c[0], c[1]]; }) };
    o.capas.forEach(function (c, i) {
      var d = [0, 0, 0]; d[k] = (i - (n - 1) / 2) * (o.gap || 3); var q = capa(g, d); q.userData.al = function (v) { q.children.forEach(function (h) { if (h.userData.num) h.visible = v > 0.3; }); }; c[2](q); m.capas.push(q);
      var b = new T.Box3().setFromObject(q), x = b.max.x, y = (b.min.y + b.max.y) / 2, z = (b.min.z + b.max.z) / 2;
      var n0 = q.children.length; if ((o.eje || 'y') === 'y') rot(q, String(i + 1), x + (o.lado || 1), y, z, '#002663', [x - 0.1, y, z]); else rot(q, String(i + 1), (b.min.x + x) / 2, b.max.y + (o.lado || 1), z, '#002663', [(b.min.x + x) / 2, b.max.y - 0.1, z]);
      q.children.slice(n0).forEach(function (h) { h.userData.num = true; });
    });
    abre(m, 1); var e = medida(m); abre(m, 0); m.enc = [medida(m), e]; m.aire = 1.06; return m;
  }
  /* circuito integrado DIP de 14 pines, abierto */
  function integrado(nombre) {
    var ne = '#26303D', i;
    var m = modelo({ gap: 2.1, lado: 1, capas: [
      ['Base del encapsulado', 'resina que sostiene y aísla.', function (g) { caja(g, 7.6, 0.6, 2.5, mat(ne), 0, -0.4, 0); }],
      ['Marco metálico y pines', 'los 14 pines entran a la resina y llegan cerca del chip. Pin 14: VCC (5 V). Pin 7: GND.', function (g) {
        caja(g, 1.5, 0.08, 1.1, mat('#C7CDD6', METAL), 0, 0, 0);
        for (i = 0; i < 7; i++) [1, -1].forEach(function (s) { var x = i - 3, p = s > 0 ? i + 1 : 14 - i, c = mat(p === 14 ? '#C62828' : p === 7 ? '#111827' : '#C7CDD6', METAL); caja(g, 0.4, 0.1, 0.6, c, x, 0, s * 1.35); caja(g, 0.28, 1.5, 0.12, c, x, -0.75, s * 1.62); tubo(g, [[x, 0, s * 1.1], [x * 0.6, 0, s * 0.85], [x * 0.32, 0, s * 0.62]], 0.06, c); rot(g, String(p), x, -1.1, s * 2.3, p === 14 ? '#C62828' : '#1E293B'); });
      }],
      ['Chip de silicio', 'aquí están los transistores que forman las compuertas.', function (g) { caja(g, 1.1, 0.12, 0.8, mat('#5B7DB1', METAL), 0, 0.12, 0); for (i = -2; i <= 2; i++) caja(g, 0.08, 0.02, 0.7, mat('#C9A227'), i * 0.2, 0.2, 0); }],
      ['Hilos de conexión', 'más delgados que un cabello: unen el chip con cada pin.', function (g) { for (i = 0; i < 7; i++) [1, -1].forEach(function (s) { tubo(g, [[(i - 3) * 0.32, 0.05, s * 0.66], [(i - 3) * 0.22, 0.5, s * 0.5], [(i - 3) * 0.14, 0.2, s * 0.3]], 0.03, mat('#C9A227', METAL)); }); }],
      ['Tapa del encapsulado', 'lleva el nombre y la muesca que indica dónde está el pin 1.', function (g) { caja(g, 7.6, 0.6, 2.5, mat(ne), 0, 0.5, 0); cil(g, 0.35, 0.35, 0.04, mat('#94A3B8'), -3.5, 0.81, 0);
        var tx = window.REAL && REAL.rotulo(T, [[nombre.split(' · ')[0] + 'N', 0.6, '700'], [nombre.split(' · ')[1] || '', 0.4, '500']], { w: 300, h: 80 });
        if (tx) { var et = new T.Mesh(new T.PlaneGeometry(5.4, 1.5), new T.MeshStandardMaterial({ map: tx, transparent: true, roughness: 0.85, depthWrite: false })); et.rotation.x = -Math.PI / 2; et.position.set(0.3, 0.81, 0); g.add(et); }
        rot(g, nombre, 0, 1.6, 0, '#002663'); }]
    ] }); return m;
  }
  /* vista + controles dentro de un elemento */
  function panel(el, op) {
    el.classList.add('pb');
    el.innerHTML = '<div class="pb-dos"><div class="pb-vista"><canvas tabindex="0" role="img" aria-label="Modelo 3D. Arrastra para girar; con el teclado, usa las flechas, más y menos."></canvas><p class="pb-carga" role="status">Cargando el modelo 3D…</p><div class="pb-ctl" role="toolbar" aria-label="Controles de la vista 3D">' +
      [['izq', '⟲', 'Girar a la izquierda'], ['der', '⟳', 'Girar a la derecha'], ['arr', '▲', 'Ver desde arriba'], ['aba', '▼', 'Ver desde abajo'], ['mas', '+', 'Acercar'], ['men', '−', 'Alejar'], ['ini', '◎', 'Vista inicial']].map(function (b) { return '<button type="button" data-v="' + b[0] + '" aria-label="' + b[2] + '" title="' + b[2] + '"><span aria-hidden="true">' + b[1] + '</span></button>'; }).join('') +
      '</div></div><div class="pb-panel"><label class="pb-rango">Separación<input type="range" min="0" max="100" value="0"></label><div class="pb-bot"><button type="button" data-d="1">Despiezar</button><button type="button" data-d="0">Volver a unir</button></div><ol class="pb-capas" aria-live="polite"></ol></div></div>';
    var P = { vis: null, m: null }, sl = $('input', el);
    P.separa = function (meta) { if (!P.m) return; var a = P.m.k; P.vis.tw = []; P.vis.anima(1.8, function (k) { var v = a + (meta - a) * k; abre(P.m, v); sl.value = Math.round(v * 100); }); };
    P.pon = function (fn, abrir) { return carga().then(function () { if (!P.vis) { P.vis = new Visor($('.pb-vista', el), op); $('.pb-carga', el).hidden = true; } P.m = fn(); P.vis.usa(P.m, [-0.45, 0.38, 1]); sl.value = 0; $('.pb-capas', el).innerHTML = P.m.lista.map(function (c) { return '<li><b>' + c[0] + ':</b> ' + c[1] + '</li>'; }).join(''); if (abrir) P.separa(1); }).catch(function (e) { $('.pb-carga', el).textContent = 'Este navegador no pudo dibujar el 3D.'; if (window.console) console.warn(e); }); };
    sl.addEventListener('input', function () { if (P.m) { P.vis.tw = []; abre(P.m, sl.value / 100); P.vis.pide(); } });
    el.addEventListener('click', function (e) { var b = e.target.closest('[data-d]'); if (b) P.separa(+b.dataset.d); });
    return P;
  }
  function carga() { return window.C3D && C3D.carga ? C3D.carga().then(function (m) { T = m; return m; }) : Promise.reject(new Error('sin C3D')); }
  window.DESPIECE = { carga: carga, Visor: Visor, lim: lim, mat: mat, caja: caja, cil: cil, tubo: tubo, rot: rot, capa: capa, abre: abre, medida: medida, METAL: METAL, modelo: modelo, integrado: integrado, panel: panel, T: function () { return T; } };
})();
