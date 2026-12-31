/* ==========================================================================
   C3D · piezas propias de Cibernética I (G34). Se carga después de js/3d/c3d.js.
   Red de relaciones entre precursores (1.2, #red-svg, js/labs/cib1-u1.js):
   · cada persona es una esfera de su color sobre un pedestal, con sus iniciales
     y, al pie, su nombre y su año en un tono más oscuro que la figura (LEC-026);
   · cada relación documentada es un tubo entre las dos esferas: continuo
     (trabajo conjunto), a trazos (una obra cita a la otra) o punteado
     (trabajos paralelos), con su número en una ficha a la mitad.
   Los estados del 2D se respetan: «on» (seleccionado: tubo más grueso y anillo
   oscuro), «tenue» (opacidad 0.3) y el foco del teclado (la pieza sube).
   Las posiciones salen del SVG vivo: si el laboratorio cambia la red, el 3D cambia.
   ========================================================================== */
(function () {
  'use strict';
  /* G77 y G78: el JDK (3.8) y la caja negra (2.8) tienen su propio modelo de giro completo (js/3d/giro3d.js);
     se marcan antes de que c3d.js recorra la página (espera a DOMContentLoaded) para que no las convierta. */
  /* G76: también los diagramas de flujo (svg.fl-svg y svg.fl-mini, CIB.flujo en js/labs/motor-cib.js) */
  var G3 = ["jdk-svg", "caja-svg"].map(function (id) { return document.getElementById(id); }).concat([].slice.call(document.querySelectorAll("svg.fl-svg, svg.fl-mini"))).filter(Boolean);
  if (G3.length && document.currentScript) {
    G3.forEach(function (s) { s.setAttribute("data-c3d", "no"); });
    var g3 = document.createElement("script"); g3.src = new URL("giro3d.js", document.currentScript.src).href; document.head.appendChild(g3);
  }
  if (!window.C3D) return;
  var PED = 9, RES = 25, ZC = PED + RES + 1;          /* alto del pedestal, radio de la esfera y altura de su centro */
  /* la red se ve mejor desde más abajo que el giro general (56°): así las esferas y los pedestales se notan */
  var red = document.getElementById('red-svg');
  if (red && !red.hasAttribute('data-c3d-el')) { red.setAttribute('data-c3d-el', '36'); red.setAttribute('data-c3d-az', '-12'); }

  function num(v, d) { var f = parseFloat(v); return isFinite(f) ? f : d; }
  /* rótulo de frente (Sprite) con el mismo tamaño en unidades del dibujo que el texto 2D */
  function rotulo(T, txt, o) {
    var q = 4, fp = o.tam, pad = 4, f = (o.negrita ? '800 ' : '600 ') + fp * q + 'px "Segoe UI", Roboto, Arial, sans-serif';
    var cv = document.createElement('canvas'), x = cv.getContext('2d'); x.font = f;
    cv.width = Math.ceil(x.measureText(txt).width + 2 * pad * q); cv.height = Math.ceil(fp * 1.5 * q);
    x = cv.getContext('2d'); x.font = f; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
    if (o.borde) { x.lineWidth = o.grosor * q; x.strokeStyle = o.borde; x.strokeText(txt, cv.width / 2, cv.height / 2 + q); }
    x.fillStyle = o.color; x.fillText(txt, cv.width / 2, cv.height / 2 + q);
    var tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4;
    var sp = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, opacity: o.op, depthTest: false, depthWrite: false }));
    sp.scale.set(cv.width / q, cv.height / q, 1); sp.renderOrder = 10;
    return sp;
  }
  function mat(T, api, col, op, o) {
    o = o || {}; o.color = api.colorT(col); o.roughness = o.roughness == null ? 0.45 : o.roughness; o.metalness = o.metalness || 0;
    if (op < 0.98) { o.transparent = true; o.opacity = op; o.depthWrite = false; }
    return new T.MeshStandardMaterial(o);
  }

  /* ---------- persona: pedestal, esfera e iniciales ---------- */
  C3D.pieza('#red-svg', 'g.red-n', function (el, api, T) {
    var c = el.querySelector('.red-n__c'), tx = el.querySelectorAll('text'); if (!c) return null;
    var cx = num(c.getAttribute('cx'), 0), cy = num(c.getAttribute('cy'), 0), k = api.escala, col = c.getAttribute('fill') || '#64748B';
    var on = el.classList.contains('on'), op = api.op, g = new T.Group(), p = api.punto(cx, cy, 0);
    var rP = 31 * k, rE = RES * k, zc = ZC * k;
    /* pedestal: disco claro con canto del color de la persona */
    var ped = new T.Mesh(new T.CylinderGeometry(rP, rP * 1.08, PED * k, 40), mat(T, api, '#F1F5F9', op, { roughness: 0.6 }));
    ped.rotation.x = Math.PI / 2; ped.position.set(p.x, p.y, PED * k / 2); g.add(ped);
    var canto = new T.Mesh(new T.TorusGeometry(rP * 1.02, 1.6 * k, 10, 48), mat(T, api, col, op, { roughness: 0.35 }));
    canto.position.set(p.x, p.y, PED * k); g.add(canto);
    /* esfera de la persona */
    var esf = new T.Mesh(new T.SphereGeometry(rE, 40, 24), mat(T, api, col, op, { roughness: 0.28, metalness: 0.08 }));
    esf.position.set(p.x, p.y, zc); g.add(esf);
    /* seleccionada o relacionada: anillo oscuro como el contorno #0F172A del 2D */
    if (on) {
      var an = new T.Mesh(new T.TorusGeometry(rE * 1.18, 2.4 * k, 12, 56), mat(T, api, '#0F172A', op, { roughness: 0.3 }));
      an.position.set(p.x, p.y, zc); g.add(an);
    }
    /* iniciales sobre la esfera (blancas con contorno oscuro: se leen sobre el brillo de la esfera) */
    if (tx[0]) { var ini = rotulo(T, tx[0].textContent, { tam: 21 * k, negrita: true, color: '#FFFFFF', borde: 'rgba(15,23,42,.55)', grosor: 3, op: op }); ini.position.set(p.x, p.y, zc + rE * 0.2); g.add(ini); }
    /* nombre y año al pie, más oscuros que la figura. En celular (figura angosta) solo el apellido, más grande
       (unos 13 px o más en pantalla, sin encimarse); el año y el país siguen en la ficha y en los botones de persona */
    var K = escalaTexto(el), y0 = cy + 40;
    if (tx[1]) {
      var nom = K > 1 ? tx[1].textContent.trim().split(/\s+/).pop() : tx[1].textContent, fs = 17 * K;
      var sn = rotulo(T, nom, { tam: fs * k, negrita: true, color: '#0F172A', borde: 'rgba(255,255,255,.95)', grosor: 4, op: op });
      var qn = api.punto(cx, y0 + fs * 0.5, 0); sn.position.set(qn.x, qn.y, 1.5 * k); g.add(sn);
      y0 += fs * 1.15;
    }
    if (tx[2] && K === 1) {
      var sa = rotulo(T, tx[2].textContent, { tam: 14 * k, negrita: false, color: '#334155', borde: 'rgba(255,255,255,.95)', grosor: 4, op: op });
      var qa = api.punto(cx, y0 + 7, 0); sa.position.set(qa.x, qa.y, 1.5 * k); g.add(sa);
    }
    return g;
  }, function (el) { return el.outerHTML + '|' + escalaTexto(el).toFixed(2); });
  /* factor de los rótulos: 1 si el nombre de 17 unidades ya mide 15 px o más; si no, lo necesario hasta 2.1 */
  function escalaTexto(el) {
    var sv = el.ownerSVGElement, vb = sv && sv.viewBox.baseVal, w = sv ? sv.getBoundingClientRect().width : 0;
    if (!vb || !vb.width || !w) return 1;
    var px = 17 * w / vb.width; return px >= 15 ? 1 : Math.min(2.1, 15 / px);
  }

  /* ---------- relación: tubo, guiones o puntos entre las dos esferas y su número ---------- */
  C3D.pieza('#red-svg', 'g.red-l', function (el, api, T) {
    var v = el.querySelector('.red-l__v'), tx = el.querySelector('text'), dc = el.querySelector('circle'); if (!v) return null;
    var k = api.escala, op = api.op, on = el.classList.contains('on'), col = v.getAttribute('stroke') || '#64748B';
    var tipo = el.classList.contains('red-l--cita') ? 'cita' : el.classList.contains('red-l--par') ? 'par' : 'colab';
    var zc = ZC * k, A = api.punto(num(v.getAttribute('x1'), 0), num(v.getAttribute('y1'), 0), zc), B = api.punto(num(v.getAttribute('x2'), 0), num(v.getAttribute('y2'), 0), zc);
    var d = B.clone().sub(A), L = d.length(); if (L < 1) return null;
    var u = d.clone().divideScalar(L), ini = RES * k * 1.05, fin = L - RES * k * 1.05; if (fin <= ini) return null;
    var g = new T.Group(), m = mat(T, api, col, op, { roughness: 0.35 }), eje = new T.Vector3(0, 1, 0);
    var r = (tipo === 'colab' ? 3.2 : tipo === 'cita' ? 2.7 : 2.3) * k * (on ? 1.55 : 1);
    function tramo(a, b) {
      var t = new T.Mesh(new T.CylinderGeometry(r, r, b - a, 14), m);
      t.quaternion.setFromUnitVectors(eje, u); t.position.copy(A).addScaledVector(u, (a + b) / 2); g.add(t);
    }
    if (tipo === 'colab') tramo(ini, fin);
    else if (tipo === 'cita') { for (var s = ini; s < fin; s += 20 * k) tramo(s, Math.min(fin, s + 12 * k)); }
    else {
      var bola = new T.SphereGeometry(r * 1.15, 12, 8);
      for (var s2 = ini + 4 * k; s2 < fin; s2 += 11 * k) { var b = new T.Mesh(bola, m); b.position.copy(A).addScaledVector(u, s2); g.add(b); }
    }
    /* ficha con el número a la mitad (disco blanco con canto del color de la relación) */
    if (dc) {
      var M = A.clone().addScaledVector(u, L / 2), rf = num(dc.getAttribute('r'), 13) * k;
      var ficha = new T.Mesh(new T.CylinderGeometry(rf, rf, 4 * k, 32), mat(T, api, '#FFFFFF', op, { roughness: 0.5 }));
      ficha.rotation.x = Math.PI / 2; ficha.position.copy(M); g.add(ficha);
      var aro = new T.Mesh(new T.TorusGeometry(rf, 1.5 * k, 8, 40), m); aro.position.copy(M); g.add(aro);
      /* el gris #94A3B8 de «paralelos» da 2.6:1 sobre blanco: el número va en #475569 (7.6:1) */
      if (tx) { var n = rotulo(T, tx.textContent, { tam: 14 * k, negrita: true, color: tipo === 'par' ? '#475569' : col, op: op }); n.position.set(M.x, M.y, M.z + 3 * k); g.add(n); }
    }
    return g;
  });
  /* ---------- G55 · Datasheets (modal de 2.6, 2.8 y 2.12, #ds-svg en js/labs/cib1-u2.js) ----------
     El cuerpo del dibujo se vuelve un DIP-14 real (resina negra, muesca, patas estañadas dobladas hacia la
     protoboard; js/3d/realista.js) a la escala del dibujo: 1 paso de 2.54 mm = 70 unidades. Las compuertas
     y el cableado del 2D quedan en relieve sobre la tapa, como en la hoja de datos. Cada recuadro de pin es
     una ficha de su color (blanca, verde si vale 1, roja VCC, negra GND) sobre el hombro de su pata; tocarla
     cambia la entrada como en 2D. */
  var DSP = 70;
  C3D.pieza('#ds-svg', 'path.ds-cuerpo', function (el, api, T) {
    if (!window.REAL) return null;
    var c = api.caja, k = api.escala * DSP, d = REAL.dip(T, { n: 14, hombro: true }), g = new T.Group();
    d.g.rotation.x = Math.PI / 2; d.g.scale.setScalar(k); g.add(d.g);
    g.position.copy(api.punto(c.cx, c.cy, api.base));
    api.huella(d.alto * k);
    return g;
  }, function () { return 'dip14'; });
  C3D.pieza('#ds-svg', 'rect.ds-pata', function (el, api, T) {
    var c = api.caja, k = api.escala * DSP, alto = 0.78 * k, gr = 0.07 * k;
    var col = el.getAttribute('fill') || '#FFFFFF', m = new T.MeshStandardMaterial({ color: api.colorT(col), roughness: 0.45, metalness: 0 });
    var f = new T.Mesh(new T.BoxGeometry(c.w * 0.92, c.h * 0.86, gr), m), p = api.punto(c.cx, c.cy, api.base + alto + gr / 2);
    f.position.copy(p);
    api.huella(alto + gr);
    return f;
  });
})();
