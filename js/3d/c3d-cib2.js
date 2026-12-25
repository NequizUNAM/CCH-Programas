/* ==========================================================================
   C3D · piezas propias de Cibernética II (G41). Se carga después de js/3d/c3d.js.
   Petición del autor (2026-12-25): «aplica Three.js en las páginas de Cibernética II
   donde se requiera, con el mismo motor 3D que usaste en Cibernética I».
   Las páginas llevan <body data-c3d="abre">: las figuras abren en 3D y conservan el
   interruptor «2D | 3D» (los diagramas UML largos también se leen bien en 2D).
   · Casillas de arreglos y de ArrayList (2.4 y 2.8): cajas; las reservadas sin usar, translúcidas.
   · Sumas de Riemann (3.3): cada rectángulo es un prisma.
   · Componentes de Swing (4.2 y 4.4): piezas con relieve; su texto y colores salen del HTML vivo.
   · UML: los globos de ayuda (qué significa −, +, un parámetro, una flecha…) responden sobre
     el modelo 3D igual que en 2D, elemento por elemento.
   · Panel de clics (4.2): el clic en 3D se traduce a la coordenada (x, y) del panel.
   ========================================================================== */
(function () {
  'use strict';
  if (!window.C3D || !window.C3D.pieza) return;
  var P = window.C3D.pieza;
  /* diagramas con mucho texto: la cámara más arriba y de frente (con giro, los renglones centrados en distinto punto se enciman);
     las figuras con volumen empiezan giradas */
  var VOL = '.ef, #ej-cap svg, #rie-svg, #coord-svg, #clic-svg';
  [].forEach.call(document.querySelectorAll('svg.mx-fig'), function (s) {
    if (s.hasAttribute('data-c3d-el')) return; var v = s.matches(VOL); s.setAttribute('data-c3d-el', v ? '56' : '62'); s.setAttribute('data-c3d-az', v ? '-14' : '0');
  });

  function prisma(prof, vacia) {
    return function (el, api, T) {
      var c = api.caja; if (c.w < 0.3 || c.h < 0.3) return null;
      var cs = getComputedStyle(el), v = vacia && vacia(el), f = api.color(cs.fill), a = v ? 0.28 : api.op * (f ? f[3] : 1) * (parseFloat(cs.fillOpacity) || 1), d = Math.min(prof, Math.max(6, c.w * 0.9)) * (v ? 0.55 : 1);
      var g = new T.BoxGeometry(c.w, c.h, d), o = { color: api.colorT(v ? '#CBD5E1' : cs.fill), roughness: 0.5, metalness: 0.03 };
      if (a < 0.98) { o.transparent = true; o.opacity = a; o.depthWrite = false; }
      var m = new T.Mesh(g, api.material(o)); m.position.copy(api.mundo(c.cx, c.cy, api.base + d / 2));
      if (cs.stroke && cs.stroke !== 'none') { var b = new T.LineSegments(new T.EdgesGeometry(g), new T.LineBasicMaterial({ color: api.colorT(cs.stroke), transparent: true, opacity: api.op })); b.userData.propio = true; m.add(b); }
      api.huella(d); return m;
    };
  }
  P('svg.ef', '.ef-c rect', prisma(26, function (el) { return !!el.closest('.ef-vacia'); }));
  P('#ej-cap svg', 'rect', prisma(26, function (el) { return el.hasAttribute('stroke-dasharray'); }));
  P('#rie-svg', 'rect.rie-r', prisma(24));
  P('#coord-svg', 'rect[rx="4"]', prisma(14));

  /* ---------- componente de Swing dibujado con HTML (foreignObject): losa con su cara pintada ---------- */
  P('#cp-lab svg', 'foreignObject', function (el, api, T) {
    var c = api.caja; if (c.w < 1 || c.h < 1) return null;
    var q = 3, R = el.getBoundingClientRect(), k = c.w / R.width * q, cv = document.createElement('canvas'), x = cv.getContext('2d');
    cv.width = Math.max(2, Math.round(c.w * q)); cv.height = Math.max(2, Math.round(c.h * q));
    x.fillStyle = '#EEEEEE'; x.fillRect(0, 0, cv.width, cv.height);
    [].forEach.call(el.querySelectorAll('.cp-c, .cp-tit'), function (e) {
      var s = getComputedStyle(e), r = e.getBoundingClientRect(), X = (r.left - R.left) * k, Y = (r.top - R.top) * k, W = r.width * k, H = r.height * k, bw = parseFloat(s.borderTopWidth) * q || 0;
      if (api.color(s.backgroundColor) && api.color(s.backgroundColor)[3] > 0) { x.fillStyle = s.backgroundColor; x.fillRect(X, Y, W, H); }
      if (bw && s.borderTopStyle !== 'none') { x.strokeStyle = s.borderTopColor; x.lineWidth = bw; x.strokeRect(X + bw / 2, Y + bw / 2, W - bw, H - bw); }
      x.save(); x.beginPath(); x.rect(X, Y, W, H); x.clip();
      x.fillStyle = s.color; x.textBaseline = 'middle'; x.font = s.fontStyle + ' ' + s.fontWeight + ' ' + parseFloat(s.fontSize) * q + 'px ' + s.fontFamily;
      [].forEach.call(e.childNodes, function (n) {
        if (n.nodeType !== 3) return;
        /* renglones tal como los partió el navegador */
        var rg = document.createRange(), L = null, pinta = function () { if (L && L.t.trim()) x.fillText(L.t.replace(/\n/g, ''), L.x, L.y); };
        for (var i = 0; i < n.nodeValue.length; i++) {
          rg.setStart(n, i); rg.setEnd(n, i + 1); var b = rg.getBoundingClientRect(); if (!b.width) continue;
          var yy = (b.top + b.height / 2 - R.top) * k; if (!L || Math.abs(L.y - yy) > 2) { pinta(); L = { t: '', x: (b.left - R.left) * k, y: yy }; } L.t += n.nodeValue[i];
        }
        pinta();
      });
      x.restore();
    });
    var tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4;
    var d = 12, lado = api.material({ color: 0xB8C2CF, roughness: 0.6 }), cara = new T.MeshBasicMaterial({ map: tex });
    var m = new T.Mesh(new T.BoxGeometry(c.w, c.h, d), [lado, lado, lado, lado, cara, lado]); m.position.copy(api.mundo(c.cx, c.cy, api.base + d / 2));
    api.huella(d); return m;
  });

  /* ---------- del puntero sobre el modelo 3D al elemento 2D ---------- */
  function vistaDe(cv) { var w = cv && cv.closest && cv.closest('.c3d'); return w && w.__vista && w.__vista.m === '3d' && w.__vista.raiz ? w.__vista : null; }
  function vistaSvg(svg) { var w = svg && svg.closest('.c3d'); return w && w.__vista && w.__vista.svg === svg && w.__vista.m === '3d' && w.__vista.raiz && w.__vista.v ? w.__vista : null; }
  function rayo(s, x, y) {
    var r = s.cv.getBoundingClientRect(), V2 = s.ray.ray.origin.constructor, n = new V2((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2, 0);
    s.cam.updateMatrixWorld(); s.raiz.updateMatrixWorld(true); s.ray.setFromCamera(n, s.cam); s.ray.camera = s.cam;
    return s.ray.intersectObjects(s.raiz.children, true);
  }
  /* punto del tablero bajo el puntero, en píxeles de pantalla de la figura 2D */
  function aCliente(s, p) { var q = s.svg.createSVGPoint(); q.x = p.x + s.cx; q.y = s.cy - p.y; return { u: { x: q.x, y: q.y }, c: q.matrixTransform(s.svg.getScreenCTM()) }; }
  function enTablero(s) { var o = s.ray.ray.origin, d = s.ray.ray.direction; if (Math.abs(d.z) < 1e-6) return null; var t = -o.z / d.z; return t > 0 ? { x: o.x + d.x * t, y: o.y + d.y * t } : null; }
  function fuente(o) { while (o && !(o.userData && o.userData.src)) o = o.parent; return o ? o.userData.src : null; }
  function parteUML(s, x, y) {
    var H = rayo(s, x, y), i, t;
    for (i = 0; i < H.length; i++) if (H[i].object.isSprite && H[i].uv) {
      t = fuente(H[i].object); t = t && t.closest('text'); if (!t) continue;
      if (t.hasAttribute('data-pop')) return t;
      var R = t.getBoundingClientRect(), px = R.left + H[i].uv.x * R.width, mejor = null, dm = 14;
      [].forEach.call(t.querySelectorAll('[data-pop]'), function (e) { var r = e.getBoundingClientRect(), d = Math.max(r.left - px, 0, px - r.right); if (d < dm) { dm = d; mejor = e; } });
      if (mejor) return mejor;
    }
    var p = H.length ? H[0].point : enTablero(s); if (!p) return null;
    var c = aCliente(s, p), zona = null;
    [].forEach.call(s.svg.querySelectorAll('rect.uml-zona'), function (e) { var r = e.getBoundingClientRect(); if (c.c.x >= r.left && c.c.x <= r.right && c.c.y >= r.top && c.c.y <= r.bottom) zona = e; });
    if (zona) return zona;
    var cerca = null, m = 9;
    [].forEach.call(s.svg.querySelectorAll('line.uml-hit'), function (e) {
      var a = +e.getAttribute('x1'), b = +e.getAttribute('y1'), dx = e.getAttribute('x2') - a, dy = e.getAttribute('y2') - b, l = dx * dx + dy * dy || 1, k = Math.max(0, Math.min(1, ((c.u.x - a) * dx + (c.u.y - b) * dy) / l)), d = Math.hypot(c.u.x - a - k * dx, c.u.y - b - k * dy);
      if (d < m) { m = d; cerca = e; }
    });
    return cerca;
  }
  /* dónde se ve en 3D un elemento del diagrama: ahí se coloca su globo (también al recorrer con Tab) */
  if (window.CIB) window.CIB.umlPos = function (t) {
    var s = vistaSvg(t.ownerSVGElement); if (!s) return null;
    var tx = t.closest('text'), r = t.getBoundingClientRect(), V3 = s.ray.ray.origin.constructor, cv = s.cv.getBoundingClientRect(), o = null, dx = 0;
    s.cam.updateMatrixWorld();
    var pant = function (v) { v = v.clone().project(s.cam); return { x: cv.left + (v.x + 1) / 2 * cv.width, y: cv.top + (1 - v.y) / 2 * cv.height }; };
    var q = s.svg.createSVGPoint(); q.x = r.left + r.width / 2; q.y = r.top + r.height / 2;
    if (tx) { s.raiz.children.forEach(function (h) { if (!o && h.userData.src === tx) o = h; }); }
    var base;
    if (o) {
      base = o.position.clone(); var R = tx.getBoundingClientRect(), u = s.svg.getScreenCTM().a || 1, der = new V3(1, 0, 0).applyQuaternion(s.cam.quaternion);
      base.addScaledVector(der, (q.x - R.left - R.width / 2) / u);
    } else { q = q.matrixTransform(s.svg.getScreenCTM().inverse()); base = new V3(q.x - s.cx, s.cy - q.y, 0.004 * s.D); }
    var p = pant(base); return { left: p.x - 1, width: 2, top: p.y - 12, bottom: p.y + 12 };
  };
  var ini = null, sobre = null;
  function sal(s) { if (sobre) { sobre = null; s.svg.dispatchEvent(new MouseEvent('mouseleave')); } }
  document.addEventListener('pointerdown', function (e) { ini = { x: e.clientX, y: e.clientY }; }, true);
  document.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse' || !e.target.classList || !e.target.classList.contains('c3d__cv')) return;
    var s = vistaDe(e.target); if (!s || !s.svg.classList.contains('uml-pops') || s.arr) return;
    var t = parteUML(s, e.clientX, e.clientY); if (t === sobre) return;
    if (!t) { sal(s); return; }
    sobre = t; t.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
  });
  document.addEventListener('pointerout', function (e) { if (sobre && e.target.classList && e.target.classList.contains('c3d__cv')) { var s = vistaDe(e.target); if (s) sal(s); } });
  document.addEventListener('click', function (e) {
    if (!e.target.classList || !e.target.classList.contains('c3d__cv')) return;
    var s = vistaDe(e.target); if (!s || (ini && Math.hypot(e.clientX - ini.x, e.clientY - ini.y) > 5)) return;
    if (s.svg.classList.contains('uml-pops')) {
      var t = parteUML(s, e.clientX, e.clientY); if (!t) return;
      e.stopPropagation(); t.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    } else if (s.svg.id === 'clic-svg') {
      var F = rayo(s, e.clientX, e.clientY).filter(function (h) { var f = fuente(h.object); return f && f.localName === 'rect'; })[0], p = F ? F.point : enTablero(s); if (!p) return; var c = aCliente(s, p);
      if (c.u.x < 0 || c.u.y < 0 || c.u.x > 400 || c.u.y > 260) return;
      s.svg.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: c.c.x, clientY: c.c.y }));
    }
  }, true);
})();
