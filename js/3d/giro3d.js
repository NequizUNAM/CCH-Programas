/* ==========================================================================
   GIRO3D · modelos 3D que giran 360° con su nombre impreso en cada cara (G77, G78 · 2026-12-28)
   Petición del autor: «hay un elemento jdk tambien refactoriza solo el 3d y que se vea rotativo hiper
   realista se pueda rotar viendo cada lado de las figuras y nombres» (Cib I 3.8) y «aplica lo mismo en el
   de caja negra» (Cib I 2.8).
   · Lo carga js/3d/c3d-cib1.js solo si la página tiene una figura registrada aquí; esa figura queda fuera
     del 3D automático de c3d.js (data-c3d="no"), cuyo giro llega a ±75° y cuyos rótulos miran a la cámara.
   · three.js es el mismo módulo del sitio (C3D.carga, vendor/three-0.188.0) y la luz de estudio es la de
     js/3d/realista.js (REAL) cuando está; no se descargan texturas: cada cara se pinta en un lienzo 2D.
   · Giro completo: arrastrar (ratón o dedo), flechas del teclado, rueda o pellizco para acercar, botones
     Frente, Derecha, Atrás, Izquierda, Arriba y Abajo, y «Girar solo» (apagado con movimiento reducido).
   · La figura 2D sigue siendo la fuente: «Ver en 2D» la muestra; en la caja negra el 3D lee del 2D el
     estado de A, B, C y F, y tocar un interruptor 3D pulsa el botón del laboratorio.
   ========================================================================== */
(function () {
  'use strict';
  if (window.Giro3D) return;
  var yo = document.currentScript && document.currentScript.src;
  var URL3 = yo ? new URL('../vendor/three-0.188.0/three.module.min.js', yo).href : '';
  var RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var ESCENAS = {};
  if (yo && !document.querySelector('link[data-g3d]')) {
    var lk = document.createElement('link'); lk.rel = 'stylesheet'; lk.href = new URL('../../css/giro3d.css', yo).href; lk.setAttribute('data-g3d', '1'); document.head.appendChild(lk);
  }
  function carga() { return window.C3D && C3D.carga ? C3D.carga() : import(URL3); }

  /* ---------- texturas de cara ---------- */
  function lienzo(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function redondo(x, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }
  /* o: {t, s, fondo, fondo2, tinta, tinta2, borde, aspecto (ancho/alto), vertical, tam, mono} */
  function textura(T, o) {
    var W = 768, H = Math.max(96, Math.round(W / (o.aspecto || 1)));
    if (H > 1024) { W = Math.round(W * 1024 / H); H = 1024; }
    var cv = lienzo(W, H), x = cv.getContext('2d');
    var g = x.createLinearGradient(0, 0, 0, H); if (o.fondo !== 'transparent') { g.addColorStop(0, o.fondo || '#FFFFFF'); g.addColorStop(1, o.fondo2 || o.fondo || '#F1F5F9'); }
    if (o.fondo !== 'transparent') { x.fillStyle = g; x.fillRect(0, 0, W, H); }
    if (o.borde) { var m = Math.min(W, H) * 0.06; x.lineWidth = Math.min(W, H) * 0.035; x.strokeStyle = o.borde; redondo(x, m, m, W - 2 * m, H - 2 * m, Math.min(W, H) * 0.08); x.stroke(); }
    if (o.vertical) { x.translate(W / 2, H / 2); x.rotate(-Math.PI / 2); var tmp = W; W = H; H = tmp; x.translate(-W / 2, -H / 2); }
    x.textAlign = 'center'; x.textBaseline = 'middle';
    var fam = o.mono ? 'ui-monospace, Consolas, "Courier New", monospace' : '"Segoe UI", Roboto, Arial, sans-serif';
    function ajusta(txt, peso, tam, max) { var f = tam; do { x.font = peso + ' ' + f + 'px ' + fam; f -= 2; } while (x.measureText(txt).width > max && f > 10); return f + 2; }
    var lin = [o.t, o.s].filter(Boolean), fT = ajusta(o.t || '', '800', Math.round(H * (o.s ? (o.tam || 0.36) : (o.tam || 0.5))), W * 0.84);
    var fS = o.s ? ajusta(o.s, '600', Math.round(fT * 0.5), W * 0.86) : 0;
    var alto = fT + (o.s ? fS * 1.35 : 0), y0 = H / 2 - alto / 2 + fT / 2;
    x.font = '800 ' + fT + 'px ' + fam; x.fillStyle = o.tinta || '#0F172A'; x.fillText(o.t || '', W / 2, y0);
    if (o.s) { x.font = '600 ' + fS + 'px "Segoe UI", Roboto, Arial, sans-serif'; x.fillStyle = o.tinta2 || o.tinta || '#334155'; x.fillText(o.s, W / 2, y0 + fT / 2 + fS * 0.85); }
    void lin;
    var t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
  }
  function matCara(T, o, base) {
    var p = { map: textura(T, o), roughness: base.r == null ? 0.5 : base.r, metalness: 0, clearcoat: base.cc == null ? 0.15 : Math.min(base.cc, 0.3), clearcoatRoughness: 0.4 };
    return new T.MeshPhysicalMaterial(p);
  }
  /* caja con un material por cara; caras: {px, nx, py, ny, pz, nz} (objeto de textura o color) */
  function caja(T, w, h, d, caras, base) {
    base = base || {};
    var dims = { px: [d, h], nx: [d, h], py: [w, d], ny: [w, d], pz: [w, h], nz: [w, h] };
    var mats = ['px', 'nx', 'py', 'ny', 'pz', 'nz'].map(function (k) {
      var c = caras[k];
      if (c && typeof c === 'object') { var o = Object.assign({}, base.cara || {}, c); o.aspecto = dims[k][0] / dims[k][1]; return matCara(T, o, base); }
      return new T.MeshPhysicalMaterial({ color: c || base.color || '#FFFFFF', roughness: base.r == null ? 0.45 : base.r, metalness: base.m || 0, clearcoat: base.cc == null ? 0.3 : base.cc, clearcoatRoughness: 0.35 });
    });
    var m = new T.Mesh(new T.BoxGeometry(w, h, d), mats); m.castShadow = m.receiveShadow = true; return m;
  }
  /* aristas redondeadas de metal (12 tubos y 8 esferas): da el canto de una pieza real */
  function marco(T, w, h, d, r, mat) {
    var g = new T.Group(), cil = function (L) { return new T.CylinderGeometry(r, r, L, 16); }, esf = new T.SphereGeometry(r, 16, 12);
    [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) {
      var m1 = new T.Mesh(cil(w), mat); m1.rotation.z = Math.PI / 2; m1.position.set(0, a * h / 2, b * d / 2); g.add(m1);
      var m2 = new T.Mesh(cil(h), mat); m2.position.set(a * w / 2, 0, b * d / 2); g.add(m2);
      var m3 = new T.Mesh(cil(d), mat); m3.rotation.x = Math.PI / 2; m3.position.set(a * w / 2, b * h / 2, 0); g.add(m3);
      [-1, 1].forEach(function (c) { var e = new T.Mesh(esf, mat); e.position.set(a * w / 2, b * h / 2, c * d / 2); g.add(e); });
    }); });
    g.traverse(function (o) { if (o.isMesh) o.castShadow = true; });
    return g;
  }
  /* calcomanía (placa impresa) sobre una cara: plano que solo se ve de frente, así nunca sale al revés */
  function placa(T, w, h, o, base) {
    o = Object.assign({}, o); o.aspecto = w / h;
    var m = matCara(T, o, base || {}); m.polygonOffset = true; m.polygonOffsetFactor = -2;
    var p = new T.Mesh(new T.PlaneGeometry(w, h), m); p.receiveShadow = true; return p;
  }
  /* prisma de n caras con una placa en cada lado y en la tapa */
  function prisma(T, n, r, h, caras, base, tapa) {
    var g = new T.Group();
    var cuerpo = new T.Mesh(new T.CylinderGeometry(r, r, h, n, 1), new T.MeshPhysicalMaterial({ color: base.color || '#FFFFFF', roughness: base.r == null ? 0.4 : base.r, metalness: base.m || 0, clearcoat: 0.4, clearcoatRoughness: 0.3, flatShading: true }));
    cuerpo.castShadow = cuerpo.receiveShadow = true; g.add(cuerpo);
    var ap = r * Math.cos(Math.PI / n), lado = 2 * r * Math.sin(Math.PI / n);
    for (var k = 0; k < n; k++) {
      var ang = (k + 0.5) * 2 * Math.PI / n;       /* CylinderGeometry pone el vértice 0 en +z: el centro de cada cara está a medio paso */
      var p = placa(T, lado * 0.9, h * 0.86, caras[k % caras.length], base);
      p.position.set(Math.sin(ang) * (ap + 0.004), 0, Math.cos(ang) * (ap + 0.004)); p.rotation.y = ang; g.add(p);
    }
    if (tapa) { var t = placa(T, ap * 1.5, ap * 1.5 * 0.62, tapa, base); t.rotation.x = -Math.PI / 2; t.position.y = h / 2 + 0.004; g.add(t); }
    return g;
  }
  function tubo(T, pts, r, mat) {
    var c = new T.CatmullRomCurve3(pts.map(function (p) { return new T.Vector3(p[0], p[1], p[2]); }), false, 'centripetal');
    var m = new T.Mesh(new T.TubeGeometry(c, 48, r, 12, false), mat); m.castShadow = true; return m;
  }

  /* ---------- visor ---------- */
  var VISTAS = [['Frente', 0, 0.32], ['Derecha', Math.PI / 2, 0.32], ['Atrás', Math.PI, 0.32], ['Izquierda', -Math.PI / 2, 0.32], ['Arriba', null, 1.45], ['Abajo', null, -1.2]];
  function Visor(svg, def) {
    var me = this; this.svg = svg; this.def = def; this.dentro = [];
    var cont = document.createElement('div'); cont.className = 'g3d'; cont.id = svg.id + '-g3d';
    cont.innerHTML =
      '<div class="g3d__barra" role="toolbar" aria-label="Controles del modelo 3D">' +
        '<button type="button" class="g3d__b g3d__b--auto" aria-pressed="' + (!RM) + '"><i class="bi bi-arrow-repeat" aria-hidden="true"></i> Girar solo</button>' +
        VISTAS.map(function (v, i) { return def.vistas && def.vistas.indexOf(i) < 0 ? '' : '<button type="button" class="g3d__b" data-vista="' + i + '">' + v[0] + '</button>'; }).join('') +
        '<button type="button" class="g3d__b g3d__b--2d" aria-pressed="false"><i class="bi bi-layers" aria-hidden="true"></i> Ver en 2D</button>' +
      '</div>' +
      '<div class="g3d__lienzo" tabindex="0" role="img" aria-label="' + def.aria + '. Arrástralo o usa las flechas del teclado para girarlo y ver cada cara.">' +
        '<canvas></canvas><p class="g3d__carga">Cargando el modelo 3D…</p>' +
      '</div>' +
      '<p class="g3d__ayuda"><i class="bi bi-hand-index" aria-hidden="true"></i> Arrastra para girar en cualquier dirección · rueda o pellizco para acercar' + (def.ayuda ? ' · ' + def.ayuda : '') + '</p>';
    svg.parentNode.insertBefore(cont, svg.nextSibling);
    this.cont = cont; this.lz = cont.querySelector('.g3d__lienzo'); this.cv = cont.querySelector('canvas');
    this.az = def.az == null ? -0.55 : def.az; this.el = def.el == null ? 0.42 : def.el; this.dist = 1; this.auto = !RM && def.auto !== false;
    if (def.alto) this.lz.style.height = def.alto;
    cont.querySelector('.g3d__b--auto').setAttribute('aria-pressed', this.auto ? 'true' : 'false');
    this.modo2d(false);
    cont.querySelector('.g3d__b--2d').addEventListener('click', function () { me.modo2d(!me.es2d); });
    cont.querySelector('.g3d__b--auto').addEventListener('click', function () { me.ponAuto(!me.auto); });
    [].forEach.call(cont.querySelectorAll('[data-vista]'), function (b) { b.addEventListener('click', function () { var v = VISTAS[+b.getAttribute('data-vista')]; me.ponAuto(false); me.ir(v[1] == null ? me.az : v[1], v[2]); }); });
    carga().then(function (m) { me.arma(m); }, function () { me.falla(); });
  }
  Visor.prototype.modo2d = function (si) {
    this.es2d = si;
    this.svg.classList.toggle('g3d-oculto', !si);
    this.lz.hidden = si;
    [].forEach.call(this.cont.querySelectorAll('.g3d__b:not(.g3d__b--2d), .g3d__ayuda'), function (b) { b.hidden = si; });
    var b = this.cont.querySelector('.g3d__b--2d');
    b.setAttribute('aria-pressed', si ? 'true' : 'false');
    b.innerHTML = si ? '<i class="bi bi-box" aria-hidden="true"></i> Ver en 3D' : '<i class="bi bi-layers" aria-hidden="true"></i> Ver en 2D';
    if (!si) this.sucio = true;
  };
  Visor.prototype.falla = function () {
    this.modo2d(true);
    this.cont.querySelector('.g3d__b--2d').hidden = true;
    var p = this.cont.querySelector('.g3d__carga'); if (p) p.remove();
  };
  Visor.prototype.ponAuto = function (si) {
    this.auto = si; this.cont.querySelector('.g3d__b--auto').setAttribute('aria-pressed', si ? 'true' : 'false'); this.sucio = true;
  };
  Visor.prototype.ir = function (az, el) {
    var a0 = this.az, e0 = this.el, d = ((az - a0) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI, me = this, t0 = performance.now(), dur = RM ? 1 : 650;
    this.anim = function (t) { var u = Math.min(1, (t - t0) / dur), k = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; me.az = a0 + d * k; me.el = e0 + (el - e0) * k; if (u >= 1) me.anim = null; };
    this.sucio = true;
  };
  Visor.prototype.arma = function (T) {
    var me = this, R;
    try { R = new T.WebGLRenderer({ canvas: this.cv, antialias: true, alpha: true, preserveDrawingBuffer: true }); } catch (e) { this.falla(); return; }
    this.T = T; this.R = R; R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); R.outputColorSpace = T.SRGBColorSpace;
    var esc = new T.Scene(); this.esc = esc;
    if (window.REAL) { REAL.estudio(T, R, esc, { exposicion: 0.82 }); REAL.luces(T, esc, 14); REAL.sombra(T, esc, 60, 0, 0.22); }
    else {
      R.shadowMap.enabled = true; esc.add(new T.HemisphereLight(0xffffff, 0xc9d2dd, 1.2));
      var k = new T.DirectionalLight(0xffffff, 2); k.position.set(-8, 16, 10); k.castShadow = true; k.shadow.mapSize.set(2048, 2048);
      var sc = k.shadow.camera; sc.left = sc.bottom = -14; sc.right = sc.top = 14; esc.add(k);
      var pis = new T.Mesh(new T.PlaneGeometry(60, 60), new T.ShadowMaterial({ opacity: 0.2 })); pis.rotation.x = -Math.PI / 2; pis.receiveShadow = true; esc.add(pis);
    }
    this.api = { caja: caja, marco: marco, placa: placa, prisma: prisma, tubo: tubo, textura: textura, clic: function (obj, fn) { obj.userData.clic = fn; me.dentro.push(obj); }, sucio: function () { me.sucio = true; }, svg: this.svg };
    this.cam = new T.PerspectiveCamera(32, 1, 0.1, 400);
    this.monta3d();
    var p = this.lz.querySelector('.g3d__carga'); if (p) p.remove();
    this.eventos(); this.tamano();
    if (window.ResizeObserver) new ResizeObserver(function () { me.tamano(); }).observe(this.lz);
    this.visible = true;
    if (window.IntersectionObserver) new IntersectionObserver(function (en) { me.visible = en[0].isIntersecting; if (me.visible) me.sucio = true; }).observe(this.lz);
    if (this.actualiza) this.actualiza();
    var espera = 0;
    new MutationObserver(function () {
      me.cont.hidden = me.svg.hasAttribute('hidden');
      if (me.def.dinamico) { clearTimeout(espera); espera = setTimeout(function () { me.monta3d(); me.sucio = true; }, 60); }
      else if (me.actualiza) { me.actualiza(); me.sucio = true; }
    }).observe(this.svg, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden', 'fill', 'stroke', 'viewBox'] });
    this.cont.hidden = this.svg.hasAttribute('hidden');
    this.cont.classList.add('g3d--listo');
    var bucle = function (t) {
      requestAnimationFrame(bucle);
      if (!me.visible || me.es2d) return;
      if (me.anim) me.anim(t);
      if (me.auto && !me.arrastre) { me.az += 0.0045; me.sucio = true; }
      if (me.sucio || me.anim) { me.dibuja(); me.sucio = false; }
    };
    requestAnimationFrame(bucle);
  };
  function libera(o) {
    o.traverse(function (x) {
      if (x.geometry) x.geometry.dispose();
      [].concat(x.material || []).forEach(function (m) { if (m.map) m.map.dispose(); m.dispose(); });
    });
  }
  /* arma (o rehace, si la figura 2D cambió) el modelo; reencuadra solo si cambió de tamaño */
  Visor.prototype.monta3d = function () {
    var T = this.T;
    if (this.grupo) { this.esc.remove(this.grupo); libera(this.grupo); this.grupo = null; }
    this.dentro = [];
    var info = this.def.construir(T, this.esc, this.api) || {};
    this.grupo = info.grupo || null; this.actualiza = info.actualiza || this.actualiza;
    if (!this.grupo) return;
    var bb = new T.Box3().setFromObject(this.grupo); if (bb.isEmpty()) return;
    var sz = bb.getSize(new T.Vector3()), rh = Math.hypot(sz.x, sz.z) / 2, rv = sz.y / 2;
    if (!this.rh || Math.abs(rh - this.rh) / this.rh > 0.12 || Math.abs(rv - this.rv) / this.rv > 0.12) {
      this.centro = bb.getCenter(new T.Vector3()); this.rh = rh; this.rv = rv; if (this.R) this.tamano();
    }
    this.sucio = true;
  };
  Visor.prototype.tamano = function () {
    if (!this.rh) return;
    var w = this.lz.clientWidth || 600, h = this.lz.clientHeight || 360;
    this.R.setSize(w, h, false); this.cam.aspect = w / h;
    /* distancia para que el modelo quepa a lo ancho y a lo alto */
    var f = Math.tan(this.cam.fov * Math.PI / 360), e0 = this.def.el == null ? 0.42 : this.def.el, rv = this.rv * Math.cos(e0) + this.rh * (Math.abs(Math.sin(e0)) + 0.1);
    this.base = Math.max(this.rh / (f * this.cam.aspect), rv / f) * 1.06 + this.rh * 0.25;
    this.cam.updateProjectionMatrix(); this.sucio = true;
  };
  Visor.prototype.dibuja = function () {
    if (!this.base) return;
    var d = this.base * this.dist, c = this.centro, ce = Math.cos(this.el);
    this.cam.position.set(c.x + d * ce * Math.sin(this.az), c.y + d * Math.sin(this.el), c.z + d * ce * Math.cos(this.az));
    this.cam.up.set(0, 1, 0);
    if (Math.abs(this.el) > 1.4) this.cam.up.set(-Math.sin(this.az) * Math.sign(this.el), 0, -Math.cos(this.az) * Math.sign(this.el));
    this.cam.lookAt(c);
    this.R.render(this.esc, this.cam);
  };
  Visor.prototype.eventos = function () {
    var me = this, lz = this.lz, ptrs = {}, x0 = 0, y0 = 0, mov = 0, pinch = 0;
    var lim = function () { me.el = Math.max(-1.25, Math.min(1.5, me.el)); me.dist = Math.max(0.55, Math.min(1.8, me.dist)); };
    lz.addEventListener('pointerdown', function (e) {
      ptrs[e.pointerId] = [e.clientX, e.clientY]; lz.setPointerCapture(e.pointerId);
      x0 = e.clientX; y0 = e.clientY; mov = 0; me.arrastre = true; me.anim = null;
      var k = Object.keys(ptrs); if (k.length === 2) { var a = ptrs[k[0]], b = ptrs[k[1]]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); }
    });
    lz.addEventListener('pointermove', function (e) {
      if (!ptrs[e.pointerId]) return;
      ptrs[e.pointerId] = [e.clientX, e.clientY];
      var k = Object.keys(ptrs);
      if (k.length === 2) { var a = ptrs[k[0]], b = ptrs[k[1]], dd = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) me.dist *= pinch / dd; pinch = dd; lim(); me.sucio = true; mov += 10; return; }
      var dx = e.clientX - x0, dy = e.clientY - y0; x0 = e.clientX; y0 = e.clientY; mov += Math.abs(dx) + Math.abs(dy);
      if (mov > 4 && me.auto) me.ponAuto(false);
      me.az -= dx * 0.009; me.el += dy * 0.009; lim(); me.sucio = true;
    });
    var suelta = function (e) {
      var era = ptrs[e.pointerId]; delete ptrs[e.pointerId]; if (!Object.keys(ptrs).length) me.arrastre = false; pinch = 0;
      if (era && mov < 6 && e.type === 'pointerup') me.toca(e);
    };
    lz.addEventListener('pointerup', suelta); lz.addEventListener('pointercancel', suelta);
    lz.addEventListener('wheel', function (e) { e.preventDefault(); me.dist *= e.deltaY > 0 ? 1.08 : 1 / 1.08; lim(); me.sucio = true; }, { passive: false });
    lz.addEventListener('keydown', function (e) {
      var q = { ArrowLeft: [0.26, 0], ArrowRight: [-0.26, 0], ArrowUp: [0, 0.2], ArrowDown: [0, -0.2] }[e.key];
      if (q) { e.preventDefault(); me.ponAuto(false); me.az += q[0]; me.el += q[1]; lim(); me.sucio = true; }
      else if (e.key === '+' || e.key === '=') { me.dist /= 1.1; lim(); me.sucio = true; }
      else if (e.key === '-') { me.dist *= 1.1; lim(); me.sucio = true; }
    });
  };
  Visor.prototype.toca = function (e) {
    if (!this.dentro.length) return;
    var T = this.T, r = this.cv.getBoundingClientRect(), v = new T.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    var rc = new T.Raycaster(); rc.setFromCamera(v, this.cam);
    var hit = rc.intersectObjects(this.dentro, true)[0];
    for (var o = hit && hit.object; o; o = o.parent) if (o.userData.clic) { o.userData.clic(); this.sucio = true; return; }
  };

  /* ==========================================================================
     ESCENA · JDK (Cib I 3.8, #jdk-svg en js/labs/cib1-u3.js). El mismo contenido del 2D:
     JDK = herramientas (javac, java, javadoc, jshell) + entorno de ejecución (JVM y biblioteca estándar).
     Los lomos de la biblioteca llevan paquetes reales de la API de Java SE (java.lang, java.util, java.io,
     java.math, java.time).
     ========================================================================== */
  ESCENAS['jdk-svg'] = {
    aria: 'Modelo 3D del JDK: una vitrina con las herramientas javac, java, javadoc y jshell arriba y, abajo, el entorno de ejecución con la JVM y la biblioteca estándar',
    az: -0.6, el: 0.38,
    construir: function (T, esc, A) {
      var W = 12.4, H = 7.4, D = 6.4, g = new T.Group();
      /* vitrina de acrílico con canto de aluminio anodizado morado */
      var vidrio = new T.MeshPhysicalMaterial({ color: '#F6EEFF', roughness: 0.06, metalness: 0, transparent: true, opacity: 0.07, clearcoat: 1, clearcoatRoughness: 0.05, side: T.FrontSide, depthWrite: false });
      var vit = new T.Mesh(new T.BoxGeometry(W, H, D), vidrio); vit.position.y = H / 2; vit.renderOrder = 5; g.add(vit);
      var alu = new T.MeshPhysicalMaterial({ color: '#7B3FA0', roughness: 0.28, metalness: 0.75, clearcoat: 0.6 });
      var mc = A.marco(T, W, H, D, 0.09, alu); mc.position.y = H / 2; g.add(mc);
      var basePl = A.caja(T, W + 0.5, 0.35, D + 0.5, {}, { color: '#3B1D52', r: 0.35, m: 0.2, cc: 0.6 }); basePl.position.y = 0.175 - 0.01; g.add(basePl);
      var tJ = { t: 'JDK', s: 'kit de desarrollo de Java', fondo: '#7B3FA0', fondo2: '#5B2C83', tinta: '#FFFFFF', tinta2: '#F3E8FF', borde: '#E9D5FF' };
      /* placas del JDK en las cuatro caras y en la tapa (se leen desde cualquier lado) */
      [[0, D / 2 + 0.02, 0, W * 0.42], [Math.PI, -D / 2 - 0.02, 0, W * 0.42], [Math.PI / 2, 0, W / 2 + 0.02, D * 0.62], [-Math.PI / 2, 0, -W / 2 - 0.02, D * 0.62]].forEach(function (q) {
        var p = A.placa(T, q[3], 1.05, tJ, { r: 0.3, cc: 0.8 }); p.rotation.y = q[0]; p.position.set(q[2], H - 0.75, q[1]); g.add(p);
      });
      var tapa = A.placa(T, 4.6, 1.6, tJ, { r: 0.3, cc: 0.8 }); tapa.rotation.x = -Math.PI / 2; tapa.position.set(0, H + 0.03, 0); g.add(tapa);
      /* repisa de vidrio y las cuatro herramientas: un bloque con su nombre en cada cara */
      var rep = new T.Mesh(new T.BoxGeometry(W - 0.4, 0.12, D - 0.4), new T.MeshPhysicalMaterial({ color: '#E0F2FE', roughness: 0.05, transparent: true, opacity: 0.18, clearcoat: 1, depthWrite: false })); rep.position.y = 3.65; rep.renderOrder = 4; g.add(rep);
      var HER = [['javac', 'compilador'], ['java', 'lanzador'], ['javadoc', 'documentación'], ['jshell', 'pruebas rápidas']];
      var acero = new T.MeshPhysicalMaterial({ color: '#C7CED8', roughness: 0.25, metalness: 0.95 });
      HER.forEach(function (hh, i) {
        var o = { t: hh[0], s: hh[1], fondo: '#FFFFFF', fondo2: '#E8F1FB', tinta: '#0D3C78', tinta2: '#1565C0', borde: '#1565C0', mono: true };
        var w = 2.45, h = 1.6, d = 2.45;
        var c = A.caja(T, w, h, d, { px: o, nx: o, pz: o, nz: o, py: { t: hh[0], fondo: '#FFFFFF', fondo2: '#E8F1FB', tinta: '#0D3C78', borde: '#1565C0', mono: true }, ny: '#DCE7F5' }, { r: 0.32, cc: 0.7 });
        var gr = new T.Group(); gr.add(c); var m2 = A.marco(T, w, h, d, 0.045, acero); gr.add(m2);
        gr.position.set(-4.35 + i * 2.9, 3.71 + h / 2, 0); g.add(gr);
      });
      /* entorno de ejecución: bandeja verde con su nombre en los cuatro cantos */
      var tE = { t: 'Entorno de ejecución', s: 'JVM + biblioteca estándar', fondo: '#E8F6EF', fondo2: '#CDEBDB', tinta: '#1B5E20', tinta2: '#2E7D32', borde: '#2E7D32' };
      var ban = A.caja(T, W - 0.7, 0.75, D - 0.7, { pz: tE, nz: tE, px: Object.assign({}, tE, { s: 'JVM + API' }), nx: Object.assign({}, tE, { s: 'JVM + API' }), py: '#DDF1E6', ny: '#CDEBDB' }, { r: 0.4, cc: 0.5 });
      ban.position.y = 0.35 + 0.375; g.add(ban);
      /* JVM: prisma hexagonal (motor que ejecuta el bytecode) */
      var cJ = [{ t: 'JVM', s: 'máquina virtual' }, { t: 'ejecuta', s: 'el bytecode (.class)' }, { t: 'JVM', s: 'máquina virtual' }, { t: 'carga', s: 'y verifica clases' }, { t: 'JVM', s: 'máquina virtual' }, { t: 'mismo .class', s: 'en cualquier sistema' }]
        .map(function (c) { return Object.assign({ fondo: '#FFFFFF', fondo2: '#E8F6EF', tinta: '#1B5E20', tinta2: '#2E7D32', borde: '#2E7D32' }, c); });
      var jvm = A.prisma(T, 6, 1.45, 2.3, cJ, { color: '#F4FBF7', r: 0.35 }, { t: 'JVM', fondo: '#FFFFFF', tinta: '#1B5E20', borde: '#2E7D32' });
      jvm.position.set(-3.1, 1.1 + 1.15, 0); g.add(jvm);
      /* biblioteca estándar: libros con el paquete en el lomo (adelante y atrás) */
      var LIB = [['java.lang', '#1565C0', 2.5], ['java.util', '#7B3FA0', 2.3], ['java.io', '#C62828', 2.6], ['java.math', '#EF6C00', 2.2], ['java.time', '#00838F', 2.45]];
      var papel = new T.MeshStandardMaterial({ color: '#F5EEDC', roughness: 0.85 });
      LIB.forEach(function (b, i) {
        var lomo = { t: b[0], fondo: b[1], fondo2: new T.Color(b[1]).multiplyScalar(0.72).getStyle(), tinta: '#FFFFFF', vertical: true, mono: true, tam: 0.62 };
        var tapaL = new T.MeshPhysicalMaterial({ color: b[1], roughness: 0.55, clearcoat: 0.25, sheen: 0.4 });
        var lb = A.caja(T, 0.62, b[2], 2.1, { pz: lomo, nz: lomo, px: '#000', nx: '#000', py: '#000', ny: '#000' }, { r: 0.5, cc: 0.25 });
        lb.material[0] = tapaL; lb.material[1] = tapaL; lb.material[2] = papel; lb.material[3] = tapaL;
        lb.position.set(0.85 + i * 0.72, 1.1 + b[2] / 2, 0.2); g.add(lb);
      });
      var tA = { t: 'Biblioteca estándar', s: 'API de Java', fondo: '#FFFFFF', fondo2: '#E8F6EF', tinta: '#1B5E20', tinta2: '#2E7D32', borde: '#2E7D32' };
      var cartel = A.caja(T, 3.9, 0.85, 0.22, { pz: tA, nz: tA }, { color: '#FFFFFF', r: 0.35 }); cartel.position.set(2.3, 1.55, 2.05); cartel.rotation.x = -0.25; g.add(cartel);
      var cartel2 = cartel.clone(); cartel2.position.z = -1.65; cartel2.rotation.x = 0.25; g.add(cartel2);
      esc.add(g);
      return { grupo: g };
    }
  };

  /* ==========================================================================
     ESCENA · Caja negra (Cib I 2.8, #caja-svg en js/labs/cib1-u2.js): tres interruptores A, B, C,
     la caja negra con «?» y la salida F en un foco. El estado se lee del dibujo 2D (cables verdes = 1,
     foco amarillo = 1) y tocar un interruptor pulsa su botón del laboratorio (#caja-sw).
     ========================================================================== */
  ESCENAS['caja-svg'] = {
    aria: 'Modelo 3D de la caja negra: tres interruptores A, B y C entran a una caja negra con signo de interrogación y su salida F enciende un foco',
    ayuda: 'toca un interruptor para cambiar su entrada',
    az: -0.35, el: 0.42,
    construir: function (T, esc, A) {
      var g = new T.Group(), L = 3.4, VARS = ['A', 'B', 'C'];
      /* la caja: plástico negro mate con «?» dorado en frente, atrás y arriba */
      var q = { t: '?', fondo: '#1E1E1E', fondo2: '#0E0E0E', tinta: '#C9A227', tam: 0.72, borde: '#3A3A3A' };
      var ent = { t: 'entradas', s: 'A · B · C', fondo: '#1E1E1E', fondo2: '#0E0E0E', tinta: '#E9ECEF', tinta2: '#C9A227', borde: '#3A3A3A' };
      var sal = { t: 'salida', s: 'F', fondo: '#1E1E1E', fondo2: '#0E0E0E', tinta: '#E9ECEF', tinta2: '#C9A227', borde: '#3A3A3A' };
      var cj = A.caja(T, L, L, L, { pz: q, nz: q, py: q, px: sal, nx: ent, ny: { t: 'caja negra', fondo: '#1E1E1E', tinta: '#C9A227' } }, { r: 0.55, cc: 0.35 });
      var gr = new T.Group(); gr.add(cj); gr.add(A.marco(T, L, L, L, 0.08, new T.MeshPhysicalMaterial({ color: '#2B2B2B', roughness: 0.35, metalness: 0.8 })));
      gr.position.y = L / 2 + 0.05; g.add(gr);
      var cabT = { t: 'CAJA NEGRA', fondo: '#C9A227', fondo2: '#A8861C', tinta: '#1E1E1E' };
      /* interruptores de palanca sobre su base; la base lleva la letra en cada cara */
      var gris = new T.MeshPhysicalMaterial({ color: '#94A3B8', roughness: 0.45, clearcoat: 0.3 }), verde = new T.MeshPhysicalMaterial({ color: '#2E7D32', roughness: 0.4, clearcoat: 0.4, emissive: '#1B5E20', emissiveIntensity: 0.35 });
      var cromo = new T.MeshPhysicalMaterial({ color: '#E3E8EE', roughness: 0.15, metalness: 1 });
      var sw = VARS.map(function (v, i) {
        var z = (i - 1) * 1.75, x = -5.8;
        var cara = { t: v, fondo: '#FFFFFF', fondo2: '#E2E8F0', tinta: '#0F172A', borde: '#475569' };
        var base = A.caja(T, 1.5, 0.7, 1.35, { px: cara, nx: cara, pz: cara, nz: cara, py: { t: v, s: 'ON ↑', fondo: '#F8FAFC', tinta: '#0F172A', tinta2: '#2E7D32', borde: '#475569' }, ny: '#CBD5E1' }, { r: 0.4 });
        var pivote = new T.Group(); pivote.position.set(x, 0.72 + 0.05, z);
        var pal = new T.Mesh(new T.CylinderGeometry(0.09, 0.13, 1.15, 16), cromo); pal.position.y = 0.58; pal.castShadow = true;
        var bola = new T.Mesh(new T.SphereGeometry(0.2, 20, 14), cromo); bola.position.y = 1.18; pivote.add(pal); pivote.add(bola);
        var nuez = new T.Mesh(new T.CylinderGeometry(0.28, 0.28, 0.14, 24), cromo); nuez.position.set(x, 0.77, z); g.add(nuez);
        base.position.set(x, 0.36, z); g.add(base); g.add(pivote);
        var cab = A.tubo(T, [[x + 0.75, 0.36, z], [x + 1.6, 0.22, z], [-L / 2 - 0.9, 0.9 + i * 0.75, z * 0.55], [-L / 2 - 0.01, 0.9 + i * 0.75, z * 0.55]], 0.09, gris);
        g.add(cab);
        var obj = new T.Group(); obj.add(base); obj.add(pivote); obj.add(nuez); g.add(obj);
        A.clic(obj, function () {
          var bs = document.querySelectorAll('#caja-sw button'), b = [].filter.call(bs, function (x) { return x.textContent.trim().charAt(0) === v; })[0] || bs[i];
          if (b) b.click();
        });
        return { pivote: pivote, cable: cab };
      });
      /* salida: cable al foco (bulbo de vidrio sobre su base con la letra F en cada cara) */
      var cabF = A.tubo(T, [[L / 2 + 0.01, 1.75, 0], [L / 2 + 1.2, 1.75, 0], [4.4, 0.6, 0], [5.0, 0.55, 0]], 0.09, gris); g.add(cabF);
      var cF = { t: 'F', fondo: '#FFFFFF', fondo2: '#E2E8F0', tinta: '#0F172A', borde: '#475569' };
      var bF = A.caja(T, 1.3, 0.6, 1.3, { px: cF, nx: cF, pz: cF, nz: cF, py: '#CBD5E1', ny: '#CBD5E1' }, { r: 0.4 }); bF.position.set(5.6, 0.3, 0); g.add(bF);
      var rosca = new T.Mesh(new T.CylinderGeometry(0.36, 0.42, 0.45, 32, 1), cromo); rosca.position.set(5.6, 0.82, 0); rosca.castShadow = true; g.add(rosca);
      var vidrio = new T.MeshPhysicalMaterial({ color: '#FFF8E1', roughness: 0.05, transmission: 0.6, thickness: 0.4, transparent: true, opacity: 0.55, clearcoat: 1, emissive: '#000000' });
      var bulbo = new T.Mesh(new T.SphereGeometry(0.72, 40, 28), vidrio); bulbo.position.set(5.6, 1.62, 0); bulbo.castShadow = true; g.add(bulbo);
      var fil = new T.Mesh(new T.TorusGeometry(0.18, 0.025, 8, 24, Math.PI), new T.MeshStandardMaterial({ color: '#8D6E63', emissive: '#000000' })); fil.position.set(5.6, 1.6, 0); g.add(fil);
      var luz = new T.PointLight('#FFD54F', 0, 6, 1.6); luz.position.set(5.6, 1.7, 0); g.add(luz);
      var nucleo = new T.MeshBasicMaterial({ color: '#FFD54F', transparent: true, opacity: 0.9 }); nucleo.toneMapped = false;
      var brillo = new T.Mesh(new T.SphereGeometry(0.6, 32, 20), nucleo); brillo.position.copy(bulbo.position); brillo.visible = false; g.add(brillo);
      var halo = new T.Mesh(new T.SphereGeometry(0.95, 32, 20), new T.MeshBasicMaterial({ color: '#FFE082', transparent: true, opacity: 0.22, depthWrite: false })); halo.material.toneMapped = false; halo.position.copy(bulbo.position); halo.visible = false; g.add(halo);
      var cart = A.placa(T, 2.6, 0.62, cabT, { r: 0.35 }); cart.position.set(0, L + 0.06, 1.25); cart.rotation.x = -Math.PI / 2; g.add(cart);
      esc.add(g);
      var svg = A.svg;
      function actualiza() {
        /* las tres primeras líneas del 2D son A, B y C (verde = 1); el círculo del foco es F (amarillo = 1) */
        var lns = svg.querySelectorAll('line'), on = [0, 1, 2].map(function (i) { return lns[i] && /2e7d32/i.test(lns[i].getAttribute('stroke') || '') ? 1 : 0; });
        var led = svg.querySelector('circle'), f = led && /ffd54f/i.test(led.getAttribute('fill') || '') ? 1 : 0;
        sw.forEach(function (s, i) { s.pivote.rotation.z = on[i] ? -0.5 : 0.5; s.cable.material = on[i] ? verde : gris; s.estado = on[i]; });
        cabF.material = f ? verde : gris;
        vidrio.emissive.set(f ? '#FFC400' : '#000000'); vidrio.emissiveIntensity = f ? 1.6 : 0;
        fil.material.emissive.set(f ? '#FFB300' : '#000000'); fil.material.emissiveIntensity = f ? 3 : 0;
        luz.intensity = f ? 6 : 0; brillo.visible = halo.visible = !!f;
        Giro3D.estado[svg.id] = { A: on[0], B: on[1], C: on[2], F: f };
      }
      return { grupo: g, actualiza: actualiza };
    }
  };

  /* ==========================================================================
     ESCENA · Diagramas de flujo (G76, Cib I unidad 3: CIB.flujo en js/labs/motor-cib.js dibuja en svg.fl-svg y
     svg.fl-mini). Rehechos desde cero como sólidos que giran: Inicio y Fin = cápsula, proceso = caja,
     entrada y salida = prisma de paralelogramo, decisión = prisma de rombo. El texto va impreso al frente y
     atrás (y en los cantos de las cajas); las flechas son tubos con punta; Sí y No se leen por ambos lados.
     El paso marcado en el 2D (.fl-on) se ilumina y sale al frente. Se rehace cada vez que el 2D cambia.
     ========================================================================== */
  function flujoDef(svg) {
    var mini = svg.classList.contains('fl-mini');
    return {
      aria: 'Diagrama de flujo en 3D: cada figura es un sólido con su texto impreso por ambos lados',
      dinamico: true, auto: false, az: -0.42, el: 0.18, vistas: mini ? [0, 2] : null,
      alto: mini ? 'clamp(260px, 60vw, 340px)' : 'clamp(340px, 92vw, 600px)',
      construir: function (T, esc, A) {
        var nodos = svg.querySelectorAll('g.fl-n'); if (!nodos.length) return {};
        var vb = svg.viewBox.baseVal, k = 1 / 36, W = vb.width, Hs = vb.height, D = 1.15, g = new T.Group();
        var P = function (x, y) { return new T.Vector2((x - W / 2) * k, (Hs - y) * k); };
        var gris = new T.MeshPhysicalMaterial({ color: '#475569', roughness: 0.35, metalness: 0.55, clearcoat: 0.4 });
        [].forEach.call(nodos, function (n) {
          var sh = n.firstElementChild; if (!sh) return;
          var b = sh.getBBox(), fill = sh.getAttribute('fill') || '#FFFFFF', st = sh.getAttribute('stroke') || '#7B3FA0';
          var tit = n.querySelector('title'), txt = (tit ? tit.textContent : (n.querySelector('text') || {}).textContent) || '';
          var tipo = sh.localName === 'rect' ? (+sh.getAttribute('rx') > 10 ? 'term' : 'pro') : (/fdf6e3/i.test(fill) ? 'dec' : 'para');
          var on = n.classList.contains('fl-on');
          var cx = (b.x + b.width / 2 - W / 2) * k, cy = (Hs - b.y - b.height / 2) * k, w = b.width * k, h = b.height * k;
          var tapa = new T.MeshPhysicalMaterial({ color: fill, roughness: 0.38, clearcoat: 0.55, clearcoatRoughness: 0.25, emissive: on ? '#F59F00' : '#000000', emissiveIntensity: on ? 0.35 : 0 });
          var lado = new T.MeshPhysicalMaterial({ color: st, roughness: 0.32, metalness: 0.15, clearcoat: 0.6 });
          var pieza = new T.Group(), cara = { t: txt, fondo: 'transparent', tinta: '#0F172A', mono: tipo !== 'term', tam: 0.56 };
          if (tipo === 'pro') {
            var lat = { t: txt, fondo: st, tinta: '#FFFFFF', mono: true, tam: 0.6 };
            var cj = A.caja(T, w, h, D, { pz: Object.assign({}, cara, { fondo: fill }), nz: Object.assign({}, cara, { fondo: fill }), py: lat, ny: lat, px: lat, nx: lat }, { r: 0.38, cc: 0.5 });
            if (on) cj.material.forEach(function (m) { m.emissive = new T.Color('#F59F00'); m.emissiveIntensity = 0.25; });
            pieza.add(cj);
          } else {
            var s2 = new T.Shape(), hw = w / 2, hh = h / 2;
            if (tipo === 'term') { var r = hh; s2.moveTo(-hw + r, -hh); s2.lineTo(hw - r, -hh); s2.absarc(hw - r, 0, r, -Math.PI / 2, Math.PI / 2, false); s2.lineTo(-hw + r, hh); s2.absarc(-hw + r, 0, r, Math.PI / 2, 3 * Math.PI / 2, false); }
            else if (tipo === 'dec') { s2.moveTo(0, hh); s2.lineTo(hw, 0); s2.lineTo(0, -hh); s2.lineTo(-hw, 0); }
            else { var o = 14 * k; s2.moveTo(-hw + o, hh); s2.lineTo(hw, hh); s2.lineTo(hw - o, -hh); s2.lineTo(-hw, -hh); }
            s2.closePath();
            var geo = new T.ExtrudeGeometry(s2, { depth: D, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 3, curveSegments: 24 });
            geo.translate(0, 0, -D / 2);
            var m = new T.Mesh(geo, [tapa, lado]); m.castShadow = m.receiveShadow = true; pieza.add(m);
            var fw = tipo === 'dec' ? w * 0.56 : tipo === 'term' ? w * 0.7 : w * 0.72, fh = tipo === 'dec' ? h * 0.5 : h * 0.7;
            [[0, D / 2 + 0.06], [Math.PI, -D / 2 - 0.06]].forEach(function (q) {
              var p = A.placa(T, fw, fh, cara, { r: 0.4, cc: 0.2 }); p.material.transparent = true; p.rotation.y = q[0]; p.position.z = q[1]; pieza.add(p);
            });
          }
          pieza.position.set(cx, cy, on ? 0.45 : 0); g.add(pieza);
        });
        /* flechas: cada tramo recto es un tubo; la punta es un cono */
        [].forEach.call(svg.querySelectorAll('path'), function (p) {
          if (p.closest('g.fl-n, marker, defs')) return;
          var d = p.getAttribute('d') || '', x = 0, y = 0, pts = [], re = /([MLHV])\s*([-\d.\s,]+)/gi, mm;
          while ((mm = re.exec(d))) {
            var c = mm[1].toUpperCase(), v = mm[2].trim().split(/[\s,]+/).map(Number);
            if (c === 'M' || c === 'L') { x = v[0]; y = v[1]; } else if (c === 'H') x = v[0]; else if (c === 'V') y = v[0];
            pts.push(P(x, y));
          }
          for (var i = 1; i < pts.length; i++) {
            var a = pts[i - 1], bq = pts[i], L = a.distanceTo(bq); if (L < 1e-3) continue;
            var cil = new T.Mesh(new T.CylinderGeometry(0.055, 0.055, L, 12), gris);
            cil.position.set((a.x + bq.x) / 2, (a.y + bq.y) / 2, 0); cil.rotation.z = Math.atan2(bq.y - a.y, bq.x - a.x) - Math.PI / 2; cil.castShadow = true; g.add(cil);
            var esq = new T.Mesh(new T.SphereGeometry(0.055, 10, 8), gris); esq.position.set(a.x, a.y, 0); g.add(esq);
          }
          if ((p.getAttribute('marker-end') || '') && pts.length > 1) {
            var e = pts[pts.length - 1], s0 = pts[pts.length - 2], ang = Math.atan2(e.y - s0.y, e.x - s0.x);
            var cono = new T.Mesh(new T.ConeGeometry(0.16, 0.36, 18), gris); cono.position.set(e.x - Math.cos(ang) * 0.12, e.y - Math.sin(ang) * 0.12, 0); cono.rotation.z = ang - Math.PI / 2; cono.castShadow = true; g.add(cono);
          }
        });
        [].forEach.call(svg.querySelectorAll('circle'), function (c) {
          if (c.closest('g.fl-n')) return;
          var q = P(+c.getAttribute('cx'), +c.getAttribute('cy')), e = new T.Mesh(new T.SphereGeometry(0.13, 16, 12), gris); e.position.set(q.x, q.y, 0); g.add(e);
        });
        /* Sí / No: rótulos que se leen de frente y por detrás */
        [].forEach.call(svg.querySelectorAll('text.fl-si, text.fl-no'), function (t) {
          var si = t.classList.contains('fl-si'), q = P(+t.getAttribute('x'), +t.getAttribute('y') - 5), dx = t.getAttribute('text-anchor') === 'end' ? -0.4 : 0.4;
          [[0, 0.2], [Math.PI, -0.2]].forEach(function (z) {
            var pl = A.placa(T, 0.95, 0.5, { t: t.textContent, fondo: 'transparent', tinta: si ? '#1B5E20' : '#B71C1C', tam: 0.8 }, { r: 0.5, cc: 0 });
            pl.material.transparent = true; pl.material.side = T.FrontSide; pl.rotation.y = z[0]; pl.position.set(q.x + dx, q.y, z[1]); g.add(pl);
          });
        });
        /* apoyado sobre el piso de sombra */
        var bb = new T.Box3().setFromObject(g); g.position.y = 0.25 - bb.min.y;
        esc.add(g);
        return { grupo: g };
      }
    };
  }

  var vis = {};
  function monta() {
    Object.keys(ESCENAS).forEach(function (id) {
      var s = document.getElementById(id);
      if (s && !vis[id]) { s.setAttribute('data-c3d', 'no'); vis[id] = new Visor(s, ESCENAS[id]); }
    });
    [].forEach.call(document.querySelectorAll('svg.fl-svg, svg.fl-mini'), function (s, i) {
      if (s.__g3d) return;
      if (!s.id) s.id = 'g3d-fl-' + i;
      s.setAttribute('data-c3d', 'no'); s.__g3d = vis[s.id] = new Visor(s, flujoDef(s));
    });
  }
  window.Giro3D = { escenas: ESCENAS, visores: vis, estado: {}, monta: monta, textura: textura };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', monta); else monta();
})();
