/* COMPONENTES POR DENTRO (G51, G57) · anexo A.3: cada pieza de la computadora se separa en capas numeradas y se vuelve a unir.
   Visor y piezas básicas: js/3d/despiece.js (con entorno de reflejos para los metales). Modelos didácticos: no están a escala entre sí.
   G57: modelos con más detalle y más reales: texturas de pistas y serigrafía, bordes redondeados, ranuras con seguros, conectores,
   componentes de montaje superficial, aletas, tubos de calor y aspas curvas. Las piezas siguen lo que tiene el hardware real:
   ATX (zócalo LGA, 4 ranuras DIMM, PCI Express x16 y x1, M.2, ATX de 24 pines, EPS de 8, SATA, pila CR2032), DDR4 con muesca
   descentrada, PCI Express x16 con muesca tras el pin 11, M.2 2280 con llave M (pines 59 a 66), SATA de 7 conductores
   (G A+ A− G B− B+ G) y conectores de datos (7 pines) y energía (15 pines). */
(function () {
  'use strict';
  var raiz = document.getElementById('pc-interior'); if (!raiz || !window.DESPIECE) return;
  var D = DESPIECE, M = D.mat, ME = D.METAL, P, T = null;
  var PCB = '#1F6B45', NEG = '#1E293B', PLATA = '#C7CDD6', ORO = '#C9A227', GRIS = '#64748B', COBRE = '#B87333', ALU = '#C9D0D8', NIQ = { r: 0.22, m: 0.9 };
  /* ---------- piezas básicas ---------- */
  function mm(c, o) { return typeof c === 'string' ? M(c, o) : c; }
  function caja(g, w, h, d, c, x, y, z, o) { return D.caja(g, w, h, d, mm(c, o), x, y, z); }
  function cil(g, r, h, c, x, y, z, o, eje) { return D.cil(g, r, r, h, mm(c, o), x, y, z, eje); }
  function rep(n, f) { for (var i = 0; i < n; i++) f(i, i - (n - 1) / 2); }
  function rr(w, d, r) { var s = new T.Shape(), a = w / 2, b = d / 2; r = Math.min(r, a * 0.99, b * 0.99); s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); return s; }
  function extr(s, h, b) { var g = new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: !!b, bevelThickness: b || 0, bevelSize: b || 0, bevelSegments: 2, curveSegments: 12 }); g.rotateX(-Math.PI / 2); g.translate(0, -h / 2, 0); return g; }
  /* caja de esquinas redondeadas: w (x) × h (y) × d (z) */
  function rcaja(g, w, h, d, r, c, x, y, z, o, b) { var q = new T.Mesh(extr(rr(w, d, r), h, b), mm(c, o)); q.position.set(x || 0, y || 0, z || 0); g.add(q); return q; }
  function malla(g, geo, c, x, y, z, o) { var q = new T.Mesh(geo, mm(c, o)); q.position.set(x || 0, y || 0, z || 0); g.add(q); return q; }
  /* muchas piezas iguales: P = [[x, y, z, giroY, escala]] */
  function muchos(g, geo, c, P, o) {
    var q = new T.InstancedMesh(geo, mm(c, o), P.length), m4 = new T.Matrix4(), qu = new T.Quaternion(), e = new T.Euler(), v = new T.Vector3(), s = new T.Vector3();
    P.forEach(function (p, i) { e.set(0, p[3] || 0, 0); qu.setFromEuler(e); v.set(p[0], p[1], p[2]); var k = p[4] || 1; s.set(k, k, k); m4.compose(v, qu, s); q.setMatrixAt(i, m4); });
    q.computeBoundingBox(); q.computeBoundingSphere(); g.add(q); return q;
  }
  function azar(s) { return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  /* ---------- texturas dibujadas en un canvas ---------- */
  function lienzo(w, h, f) { var c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }
  /* calcomanía plana sobre una cara: cara = 'y' (arriba), '-y', 'z', '-z', 'x', '-x' */
  function deca(g, w, d, tex, x, y, z, o) {
    o = o || {}; var m = new T.MeshStandardMaterial({ map: tex, transparent: !!o.tr, roughness: o.r == null ? 0.6 : o.r, metalness: o.m || 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    var p = new T.Mesh(new T.PlaneGeometry(w, d), m), c = o.cara || 'y';
    if (c === 'y') p.rotation.x = -Math.PI / 2; else if (c === '-y') p.rotation.x = Math.PI / 2; else if (c === '-z') p.rotation.y = Math.PI; else if (c === 'x') p.rotation.y = Math.PI / 2; else if (c === '-x') p.rotation.y = -Math.PI / 2;
    if (o.rz) p.rotation.z = o.rz; p.position.set(x, y, z); g.add(p); return p;
  }
  /* circuito impreso: pistas, vías y serigrafía (semilla fija: siempre el mismo dibujo) */
  function pcb(wu, du, op) {
    op = op || {}; var k = op.k || 56, W = Math.min(1024, Math.round(wu * k)), H = Math.min(1024, Math.round(du * k)), r = azar(op.sem || 7);
    return lienzo(W, H, function (q) {
      q.fillStyle = op.base || PCB; q.fillRect(0, 0, W, H); q.lineCap = 'round'; q.lineJoin = 'round';
      for (var i = 0; i < (op.n || W * H / 1400); i++) {
        var x = r() * W, y = r() * H, n = 2 + (r() * 3 | 0); q.strokeStyle = op.pista || 'rgba(140,215,165,.32)'; q.lineWidth = r() < 0.18 ? 3.2 : 1.3; q.beginPath(); q.moveTo(x, y);
        for (var j = 0; j < n; j++) { var d = r() * 70 + 12, t = r() * 4 | 0; if (t === 0) x += d; else if (t === 1) y += d; else if (t === 2) { x += d * 0.7; y += d * 0.7; } else { x -= d * 0.7; y += d * 0.7; } q.lineTo(x, y); }
        q.stroke(); q.fillStyle = op.via || 'rgba(214,180,90,.85)'; q.beginPath(); q.arc(x, y, 2.4, 0, 7); q.fill();
      }
      if (op.serig !== false) { q.strokeStyle = 'rgba(255,255,255,.7)'; q.fillStyle = 'rgba(255,255,255,.65)'; q.lineWidth = 1.3; for (i = 0; i < (op.ns || W * H / 9000); i++) { var a = r() * W, b = r() * H, w = 8 + r() * 26, h = 5 + r() * 14; q.strokeRect(a, b, w, h); q.fillRect(a, b + h + 3, w * 0.55, 2.2); } }
      if (op.extra) op.extra(q, W, H, r);
    });
  }
  /* cara de un chip: resina oscura, punto del pin 1 y marcas láser (barras, sin inventar números de parte) */
  function chip(op) {
    op = op || {}; var ar = op.ar || 1, r = azar(op.sem || 3);
    return lienzo(256, Math.round(256 * ar), function (q, W, H) {
      var gr = q.createLinearGradient(0, 0, W, H); gr.addColorStop(0, op.f1 || '#2A3039'); gr.addColorStop(1, op.f2 || '#14171C'); q.fillStyle = gr; q.fillRect(0, 0, W, H);
      q.fillStyle = 'rgba(255,255,255,.16)'; q.beginPath(); q.arc(W * 0.13, H * 0.15, Math.min(W, H) * 0.05, 0, 7); q.fill();
      q.fillStyle = op.tinta || 'rgba(214,222,232,.7)'; for (var i = 0; i < (op.lineas || 3); i++) { var x = W * 0.14, y = H * (0.36 + i * 0.17); while (x < W * (0.5 + r() * 0.36)) { var w = 6 + r() * 16; q.fillRect(x, y, w, H * 0.07); x += w + 5; } }
      if (op.texto) { q.font = '700 ' + Math.round(H * 0.14) + 'px Consolas,monospace'; q.fillText(op.texto, W * 0.14, H * 0.3); }
    });
  }
  function rejilla(W, H, op) {
    return lienzo(W, H, function (q) {
      q.fillStyle = op.fondo; q.fillRect(0, 0, W, H); q.fillStyle = op.hueco || '#0B0F14'; var p = op.paso || 14;
      for (var y = p / 2, f = 0; y < H + p; y += p * 0.87, f++) for (var x = f % 2 ? p : p / 2; x < W + p; x += p) { q.beginPath(); if (op.hex) for (var k = 0; k < 6; k++) { var a = k * Math.PI / 3 + Math.PI / 6; q.lineTo(x + Math.cos(a) * p * 0.43, y + Math.sin(a) * p * 0.43); } else q.arc(x, y, p * 0.3, 0, 7); q.fill(); }
      if (op.extra) op.extra(q, W, H);
    });
  }
  /* etiqueta con texto: L = [[texto, color, tamaño, peso, y]] */
  function rotulo(W, H, L, op) {
    op = op || {}; var r = azar(op.sem || 11);
    return lienzo(W, H, function (q) {
      q.fillStyle = op.fondo || '#F1F5F9'; q.fillRect(0, 0, W, H); if (op.franja) { q.fillStyle = op.franja; q.fillRect(0, 0, W, H * (op.alto || 0.22)); }
      q.textAlign = 'center'; q.textBaseline = 'middle'; L.forEach(function (l) { q.font = (l[3] || 700) + ' ' + l[2] + 'px "Segoe UI",Roboto,Arial,sans-serif'; q.fillStyle = l[1]; q.fillText(l[0], W / 2, l[4]); });
      if (op.barras) { q.fillStyle = '#111827'; var x = W * 0.3; while (x < W * 0.7) { var w = 1 + (r() * 3 | 0); q.fillRect(x, H * 0.8, w, H * 0.12); x += w + 1 + (r() * 2 | 0); } }
      if (op.extra) op.extra(q, W, H);
    });
  }
  function rayas(W, H, fondo, raya, paso, horiz) { return lienzo(W, H, function (q) { q.fillStyle = fondo; q.fillRect(0, 0, W, H); q.fillStyle = raya; for (var i = 0; i < (horiz ? H : W); i += paso) { if (horiz) q.fillRect(0, i, W, paso / 2); else q.fillRect(i, 0, paso / 2, H); } }); }
  /* ---------- componentes pequeños ---------- */
  /* componentes de montaje superficial al azar dentro de un rectángulo */
  function smd(g, n, x0, z0, w, d, y, sem, col) { var r = azar(sem || 5), A = [], B = []; for (var i = 0; i < n; i++) (r() < 0.55 ? A : B).push([x0 + (r() - 0.5) * w, y, z0 + (r() - 0.5) * d, r() < 0.5 ? 0 : Math.PI / 2, 0.8 + r() * 0.5]); if (A.length) muchos(g, new T.BoxGeometry(0.14, 0.06, 0.07), col || '#B08850', A); if (B.length) muchos(g, new T.BoxGeometry(0.14, 0.05, 0.07), '#15181D', B); }
  function bobina(g, x, y, z, l) { l = l || 0.34; rcaja(g, l, l * 0.8, l, l * 0.12, '#4B5563', x, y + l * 0.4, z, { r: 0.6 }); }
  function capacitor(g, x, y, z, r, h, c, tapa) { cil(g, r, h, c || '#1F2937', x, y + h / 2, z, { r: 0.35 }); cil(g, r * 0.92, 0.02, tapa || PLATA, x, y + h + 0.01, z, ME); }
  /* aspa curva y torcida (superficie paramétrica) */
  function aspa(r0, R, ab, paso, curva) {
    var geo = new T.BufferGeometry(), V = [], I = [], nu = 10, nv = 6, i, j;
    for (i = 0; i <= nu; i++) for (j = 0; j <= nv; j++) { var u = i / nu, v = j / nv, rr2 = r0 + u * (R - r0), a = (v - 0.5) * ab * (0.55 + 0.45 * u) + curva * u * u; V.push(Math.cos(a) * rr2, (v - 0.5) * paso * (1 - 0.4 * u), Math.sin(a) * rr2); }
    for (i = 0; i < nu; i++) for (j = 0; j < nv; j++) { var A = i * (nv + 1) + j, B = A + nv + 1; I.push(A, B, A + 1, B, B + 1, A + 1); }
    geo.setIndex(I); geo.setAttribute('position', new T.Float32BufferAttribute(V, 3)); geo.computeVertexNormals(); return geo;
  }
  function rotor(g, R, y, n, col, cubo) {
    var h = R * 0.36, m = new T.MeshStandardMaterial({ color: col || '#2B3340', roughness: 0.45, side: T.DoubleSide }), geo = aspa(h * 0.95, R, 2 * Math.PI / n * 0.85, R * 0.22, 0.45);
    for (var i = 0; i < n; i++) { var o = new T.Mesh(geo, m); o.rotation.y = i / n * Math.PI * 2; o.position.y = y; g.add(o); }
    cil(g, h, R * 0.2, col || '#2B3340', 0, y, 0, { r: 0.45 }); cil(g, h * 0.78, 0.02, cubo || '#94A3B8', 0, y + R * 0.1 + 0.01, 0, { r: 0.4 });
  }
  /* marco cuadrado de ventilador con hueco circular y 4 orificios para tornillo */
  function marcoV(g, L, y, h, col) {
    var s = rr(L, L, L * 0.13), a = L / 2, H = new T.Path(); H.absarc(0, 0, a * 0.93, 0, Math.PI * 2, true); s.holes.push(H);
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (c) { var p = new T.Path(); p.absarc(c[0] * a * 0.83, c[1] * a * 0.83, L * 0.032, 0, Math.PI * 2, true); s.holes.push(p); });
    var o = malla(g, extr(s, h), col || '#1E293B', 0, y, 0, { r: 0.55 }); return o;
  }
  function brazos(g, R, y, n, col) { rep(n, function (i) { var a = (i + 0.5) / n * Math.PI * 2, b = caja(g, R, 0.12, 0.14, col || '#1E293B', Math.cos(a) * R / 2, y, Math.sin(a) * R / 2); b.rotation.y = -a; }); }
  function ventilador(g, L, y, op) { op = op || {}; marcoV(g, L, y, op.h || 0.6, op.marco); brazos(g, L * 0.47, y - (op.h || 0.6) / 2 + 0.06, 4, op.marco); cil(g, L * 0.16, 0.12, op.marco || '#1E293B', 0, y - (op.h || 0.6) / 2 + 0.06, 0); rotor(g, L * 0.44, y + 0.04, op.n || 7, op.aspas, op.cubo); }
  function tornillo(g, x, y, z, r, eje) { cil(g, r || 0.1, 0.06, '#9AA4B1', x, y, z, ME, eje); }
  /* ---------- texturas de uso frecuente ---------- */
  function cepillado(c1, c2) { return lienzo(256, 256, function (q, W, H) { q.fillStyle = c1; q.fillRect(0, 0, W, H); var r = azar(9); for (var i = 0; i < 260; i++) { q.fillStyle = r() < 0.5 ? c2 : 'rgba(0,0,0,.06)'; q.fillRect(0, r() * H, W, 1); } }); }
  var C = {
    gab: ['Gabinete', { eje: 'x', gap: 3.2, capas: [
      ['Tapa lateral trasera', 'cierra el lado por donde pasan los cables.', function (g) {
        rcaja(g, 9, 0.14, 8, 0.12, '#3B4452', -2.2, 0, 0, { r: 0.5, m: 0.35 }).rotation.z = Math.PI / 2;
        [-3.9, 3.9].forEach(function (y) { cil(g, 0.2, 0.1, '#111827', -2.33, y, 3.75, { r: 0.4 }, 'x'); cil(g, 0.07, 0.2, PLATA, -2.25, y, 3.75, ME, 'x'); });
      }],
      ['Estructura', 'chasis metálico que sostiene todas las piezas y sirve de tierra.', function (g) {
        var ac = '#A3ADBA';
        caja(g, 4, 0.15, 8, ac, 0, 4.4, 0, ME); deca(g, 3.2, 6, rejilla(200, 380, { fondo: '#20262F', paso: 9 }), 0.1, 4.48, -0.4);
        caja(g, 4, 0.15, 8, ac, 0, -4.4, 0, ME); [[-1.5, -3.4], [1.5, -3.4], [-1.5, 3.4], [1.5, 3.4]].forEach(function (p) { cil(g, 0.38, 0.25, '#111827', p[0], -4.6, p[1], { r: 0.8 }); });
        [-3.95, 3.95].forEach(function (z) { [-1.92, 1.92].forEach(function (x) { caja(g, 0.18, 8.8, 0.18, ac, x, 0, z, ME); }); });
        /* frente (z −): panel con malla; arriba, botón de encendido y puertos USB */
        caja(g, 4, 8.8, 0.14, '#111827', 0, 0, -3.97, { r: 0.6 }); deca(g, 3.6, 8.2, rejilla(220, 500, { fondo: '#161B22', hueco: '#05070A', paso: 10, hex: true }), 0, 0, -4.05, { cara: '-z' });
        cil(g, 0.22, 0.08, '#CBD5E1', 0.9, 4.5, -3.3, ME); [0.15, -0.35].forEach(function (x) { caja(g, 0.36, 0.06, 0.16, '#1D4ED8', x, 4.49, -3.3); });
        /* atrás (z +): salida de los puertos, ventilador de extracción, 7 ranuras de expansión y hueco de la fuente */
        caja(g, 3.8, 8.8, 0.12, ac, 0, 0, 3.96, ME);
        deca(g, 3.7, 8.6, lienzo(256, 594, function (q, W, H) {
          q.fillStyle = '#A3ADBA'; q.fillRect(0, 0, W, H); q.fillStyle = '#0B0F14'; q.fillRect(16, 40, 72, 200);
          q.save(); q.beginPath(); q.arc(178, 130, 66, 0, 7); q.clip(); for (var y = 66, f = 0; y < 200; y += 11, f++) for (var x = f % 2 ? 112 : 118; x < 250; x += 12) { q.beginPath(); for (var k = 0; k < 6; k++) { var a = k * Math.PI / 3 + Math.PI / 6; q.lineTo(x + Math.cos(a) * 5, y + Math.sin(a) * 5); } q.fill(); } q.restore();
          for (var i = 0; i < 7; i++) { var yy = 262 + i * 26; q.fillStyle = '#8C97A5'; q.fillRect(16, yy, 150, 20); q.fillStyle = '#0B0F14'; for (var j = 0; j < 9; j++) q.fillRect(26 + j * 13, yy + 6, 7, 8); q.fillStyle = '#5B6573'; q.beginPath(); q.arc(178, yy + 10, 6, 0, 7); q.fill(); }
          q.fillStyle = '#0B0F14'; q.fillRect(14, 470, 228, 112); q.fillStyle = '#1F2630'; q.fillRect(30, 486, 70, 40);
        }), 0, 0, 4.03, { cara: 'z', m: 0.4, r: 0.45 });
        /* bandeja de la tarjeta madre con pasacables de hule y separadores de latón */
        caja(g, 0.08, 6.7, 7, '#8C97A5', -1.75, 0.95, 0, ME); [3, 1.2, -0.6].forEach(function (y) { rcaja(g, 0.4, 0.12, 1, 0.15, '#0B0F14', -1.7, y, -2.9, { r: 0.9 }).rotation.z = Math.PI / 2; });
        [[3.6, -1.9], [3.6, 0.6], [3.6, 2.9], [1.2, -1.9], [1.2, 2.9], [-1.2, -1.9], [-1.2, 0.6], [-1.2, 2.9]].forEach(function (p) { cil(g, 0.07, 0.25, '#C9A227', -1.6, p[0], p[1], ME, 'x'); });
        /* cubierta de la fuente abajo */
        caja(g, 3.8, 0.12, 7.8, '#111827', 0, -2.4, 0, { r: 0.6 }); caja(g, 0.1, 1.95, 7.8, '#111827', 1.86, -3.37, 0, { r: 0.6 });
        /* ventiladores: dos al frente y uno atrás */
        [[2.1, -3.55], [-0.2, -3.55], [2.65, 3.55]].forEach(function (p, i) { var q = new T.Group(); ventilador(q, i === 2 ? 2.1 : 2.2, 0, { h: 0.45 }); q.rotation.x = Math.PI / 2; q.position.set(i === 2 ? 0.85 : 0.15, p[0], p[1]); g.add(q); });
      }],
      ['Tapa lateral', 'se quita para limpiar o cambiar piezas; muchas son de vidrio templado.', function (g) {
        caja(g, 0.12, 8.8, 7.8, '#0B1220', 2.2, 0, 0, { op: 0.32, r: 0.05 });
        [[4.3, 0, 7.8, 0.2], [-4.3, 0, 7.8, 0.2], [0, 3.8, 0.2, 8.6], [0, -3.8, 0.2, 8.6]].forEach(function (b) { caja(g, 0.13, b[3], b[2], '#05070A', 2.2, b[0], b[1]); });
        [-3.6, 3.6].forEach(function (z) { [-4.1, 4.1].forEach(function (y) { cil(g, 0.22, 0.14, '#111827', 2.33, y, z, { r: 0.5 }, 'x'); cil(g, 0.08, 0.3, PLATA, 2.22, y, z, ME, 'x'); }); });
      }]] }, girar],
    mb: ['Tarjeta madre', { gap: 3.2, capas: [
      ['Placa de circuito impreso', 'varias capas de fibra de vidrio y cobre; sus pistas comunican a todos los componentes. Junto al zócalo, bobinas y capacitores regulan el voltaje del procesador.', function (g) {
        caja(g, 9.6, 0.12, 12, '#14342A', 0, 0, 0); deca(g, 9.6, 12, pcb(9.6, 12, { base: '#14342A', sem: 21, k: 64, extra: function (q, W, H) { q.strokeStyle = 'rgba(255,255,255,.5)'; q.setLineDash([6, 5]); q.lineWidth = 2; q.strokeRect(W * 0.03, H * 0.84, W * 0.2, H * 0.14); } }), 0, 0.061, 0);
        [[-4.3, -5.5], [0.4, -5.5], [4.3, -5.5], [-4.3, -0.4], [0.4, -0.4], [4.3, -0.4], [-4.3, 5.5], [0.4, 5.5], [4.3, 5.5]].forEach(function (p) { cil(g, 0.17, 0.13, PLATA, p[0], 0.01, p[1], ME); cil(g, 0.08, 0.14, '#05070A', p[0], 0.01, p[1]); });
        rep(9, function (i, c) { bobina(g, -1.3 + c * 0.42, 0.06, -4.55); capacitor(g, -1.3 + c * 0.42, 0.06, -4.1, 0.09, 0.28); });
        rep(6, function (i, c) { bobina(g, -2.95, 0.06, -3.1 + c * 0.42); capacitor(g, -2.5, 0.06, -3.1 + c * 0.42, 0.09, 0.28); });
        [[-3.9, 4.3], [-3.5, 4.3], [-3.9, 4.75], [-3.5, 4.75]].forEach(function (p) { capacitor(g, p[0], 0.06, p[1], 0.14, 0.32, '#B8932E', '#E8D9A8'); }); caja(g, 0.45, 0.06, 0.45, '#111827', -3.0, 0.09, 4.55);
        smd(g, 170, 0, 0, 9, 11.4, 0.09, 33);
      }],
      ['Zócalo y ranuras', 'aquí se conectan el procesador, la memoria RAM y las tarjetas PCI Express.', function (g) {
        /* zócalo LGA: base con miles de contactos, marco de carga y palanca */
        caja(g, 1.9, 0.14, 2.2, '#2B3340', -1.4, 0.13, -3.2); deca(g, 1.5, 1.8, lienzo(160, 192, function (q, W, H) { q.fillStyle = '#3A3F47'; q.fillRect(0, 0, W, H); q.fillStyle = '#C9A227'; for (var y = 4; y < H; y += 5) for (var x = 4; x < W; x += 5) if (!(x > 52 && x < 108 && y > 62 && y < 130)) q.fillRect(x, y, 2, 2); }), -1.4, 0.205, -3.2, { m: 0.6, r: 0.4 });
        [[0, -1.12, 2.0, 0.1], [0, 1.12, 2.0, 0.1], [-1.0, 0, 0.1, 2.34], [1.0, 0, 0.1, 2.34]].forEach(function (b) { caja(g, b[2], 0.05, b[3], '#D5DBE3', -1.4 + b[0], 0.24, -3.2 + b[1], ME); });
        cil(g, 0.035, 2.3, '#D5DBE3', -0.28, 0.22, -3.2, ME, 'z').rotation.set(Math.PI / 2, 0, 0); caja(g, 0.3, 0.04, 0.05, '#D5DBE3', -0.15, 0.22, -4.33, ME);
        /* 4 ranuras DIMM con seguros en los extremos */
        [1.7, 2.1, 2.5, 2.9].forEach(function (x, i) { var c = i % 2 ? '#4B5563' : '#111827'; caja(g, 0.2, 0.3, 5, c, x, 0.21, -2.8); caja(g, 0.05, 0.02, 4.8, '#05070A', x, 0.365, -2.8); caja(g, 0.22, 0.42, 0.22, c, x, 0.27, -5.4); caja(g, 0.22, 0.42, 0.22, c, x, 0.27, -0.2); caja(g, 0.2, 0.31, 0.06, c, x, 0.215, -2.25); });
        /* PCI Express: x16 reforzada, x1 y otra x16; ranura M.2 con disipador */
        caja(g, 3.5, 0.34, 0.36, '#C7CDD6', -2.35, 0.23, 0.9, ME); caja(g, 3.52, 0.02, 0.06, '#05070A', -2.35, 0.41, 0.9); caja(g, 0.2, 0.36, 0.3, '#111827', -0.5, 0.25, 0.9);
        caja(g, 1.0, 0.3, 0.3, '#111827', -3.6, 0.21, 2.45); caja(g, 0.98, 0.02, 0.05, '#05070A', -3.6, 0.365, 2.45);
        caja(g, 3.5, 0.3, 0.3, '#111827', -2.35, 0.21, 3.9); caja(g, 3.48, 0.02, 0.05, '#05070A', -2.35, 0.365, 3.9); caja(g, 0.2, 0.34, 0.28, '#111827', -0.5, 0.23, 3.9);
        caja(g, 0.25, 0.15, 0.9, '#111827', -0.6, 0.14, 1.65); rcaja(g, 3.1, 0.16, 0.82, 0.08, '#3F4652', -2.25, 0.2, 1.65, ME); deca(g, 3.0, 0.72, rayas(256, 64, '#3F4652', '#2A3039', 10), -2.25, 0.285, 1.65, { m: 0.7, r: 0.35 });
      }],
      ['Chipset, pila y conectores', 'el chipset coordina las comunicaciones; la pila conserva la hora; los conectores reciben la energía de la fuente y los datos de los discos; los puertos salen a la parte trasera; los disipadores enfrían los reguladores de voltaje.', function (g) {
        /* disipadores de los reguladores de voltaje (VRM), en L */
        var mv = M('#4B5563', ME), dv = rayas(256, 64, '#545D6A', '#3A414C', 12);
        rcaja(g, 3.9, 0.8, 0.75, 0.1, mv, -1.1, 0.55, -4.55); deca(g, 3.8, 0.66, dv, -1.1, 0.951, -4.55, { m: 0.7, r: 0.4 });
        rcaja(g, 0.75, 0.8, 2.6, 0.1, mv, -2.95, 0.55, -2.25); deca(g, 0.66, 2.5, rayas(64, 256, '#545D6A', '#3A414C', 12, true), -2.95, 0.951, -2.25, { m: 0.7, r: 0.4 });
        /* bloque de puertos traseros */
        rcaja(g, 0.75, 1.3, 4.4, 0.1, '#2B3340', -4.42, 0.7, -3.4, { r: 0.5, m: 0.3 });
        [[-5.2, '#1D4ED8'], [-4.8, '#1D4ED8'], [-4.3, '#111827'], [-3.9, '#111827'], [-3.2, '#E11D48'], [-2.8, '#111827']].forEach(function (p, i) { if (i === 4) { caja(g, 0.1, 0.5, 0.45, '#111827', -4.83, 0.55, p[0]); return; } caja(g, 0.1, 0.18, 0.36, p[1], -4.83, i % 2 ? 0.9 : 0.55, p[0]); });
        ['#4ADE80', '#F472B6', '#60A5FA'].forEach(function (c, i) { cil(g, 0.1, 0.1, c, -4.83, 0.4 + i * 0.28, -1.9, {}, 'x'); });
        /* EPS de 8 pines (procesador) y ATX de 24 pines */
        caja(g, 0.85, 0.5, 0.45, '#111827', -3.6, 0.31, -5.62); deca(g, 0.8, 0.4, lienzo(128, 64, function (q) { q.fillStyle = '#111827'; q.fillRect(0, 0, 128, 64); q.fillStyle = '#05070A'; for (var i = 0; i < 4; i++) for (var j = 0; j < 2; j++) q.fillRect(10 + i * 29, 8 + j * 28, 22, 20); }), -3.6, 0.561, -5.62);
        caja(g, 0.45, 0.55, 2.1, '#111827', 4.5, 0.33, -1.8); deca(g, 0.4, 2.04, lienzo(64, 320, function (q) { q.fillStyle = '#111827'; q.fillRect(0, 0, 64, 320); q.fillStyle = '#05070A'; for (var i = 0; i < 12; i++) for (var j = 0; j < 2; j++) q.fillRect(6 + j * 28, 6 + i * 26, 22, 20); }), 4.5, 0.606, -1.8);
        /* chipset con disipador, pila CR2032 y puertos SATA */
        rcaja(g, 1.9, 0.35, 1.9, 0.2, '#3F4652', 2.4, 0.24, 3.4, ME); deca(g, 1.6, 1.6, lienzo(128, 128, function (q) { q.fillStyle = '#3F4652'; q.fillRect(0, 0, 128, 128); q.strokeStyle = '#94A3B8'; q.lineWidth = 3; for (var i = 0; i < 5; i++) { q.beginPath(); q.moveTo(0, 30 + i * 18); q.lineTo(128, 10 + i * 18); q.stroke(); } }), 2.4, 0.416, 3.4, { m: 0.6, r: 0.35 });
        cil(g, 0.45, 0.07, '#111827', 0.9, 0.09, 2.9); cil(g, 0.4, 0.08, '#D5DBE3', 0.9, 0.16, 2.9, NIQ);
        [2.7, 3.15, 3.6, 4.05].forEach(function (z) { caja(g, 0.55, 0.32, 0.3, '#111827', 4.5, 0.22, z); caja(g, 0.06, 0.12, 0.2, '#05070A', 4.79, 0.24, z); });
        /* conectores del panel frontal, USB internos y de ventiladores */
        [[3.7, 1.0], [2.5, 0.75], [1.4, 0.75]].forEach(function (p) { caja(g, p[1], 0.2, 0.25, '#111827', p[0], 0.16, 5.6); });
        [[-1.4, -5.75], [4.5, 0.3], [4.5, 5.0]].forEach(function (p) { caja(g, 0.32, 0.25, 0.12, '#E5E7EB', p[0], 0.18, p[1]); });
      }]] }],
    cpu: ['Procesador', { gap: 2.4, capas: [
      ['Contactos', 'llevan energía y datos entre el procesador y la tarjeta madre.', function (g) {
        var A = []; rep(34, function (i, a) { rep(34, function (j, b) { if (Math.abs(a) > 6 || Math.abs(b) > 6) A.push([a * 0.15, -0.28, b * 0.15]); }); }); muchos(g, new T.BoxGeometry(0.09, 0.03, 0.09), ORO, A, ME);
        var B = []; rep(6, function (i, a) { rep(6, function (j, b) { if ((i + j) % 3) B.push([a * 0.26, -0.29, b * 0.26, (i % 2) * Math.PI / 2]); }); }); muchos(g, new T.BoxGeometry(0.18, 0.08, 0.09), '#8B6B4A', B);
      }],
      ['Sustrato', 'placa que une los contactos con el chip.', function (g) {
        var s = new T.Shape(), H = Math.PI / 2; s.moveTo(-2.8, -2.8); s.lineTo(2.8, -2.8); s.lineTo(2.8, -1.62); s.absarc(2.8, -1.4, 0.22, -H, H, true); s.lineTo(2.8, 0.98); s.absarc(2.8, 1.2, 0.22, -H, H, true); s.lineTo(2.8, 2.8); s.lineTo(-2.8, 2.8); s.lineTo(-2.8, 1.42); s.absarc(-2.8, 1.2, 0.22, H, -H, true); s.lineTo(-2.8, -1.18); s.absarc(-2.8, -1.4, 0.22, H, -H, true); s.lineTo(-2.8, -2.8); /* muescas de alineación en dos lados */
        malla(g, extr(s, 0.22), '#1F5F45', 0, 0, 0, { r: 0.55 }); deca(g, 5.5, 5.5, pcb(5.5, 5.5, { base: '#1F5F45', sem: 4, ns: 0, k: 80, extra: function (q, W, H) { q.fillStyle = '#C9A227'; q.beginPath(); q.moveTo(6, H - 6); q.lineTo(36, H - 6); q.lineTo(6, H - 36); q.fill(); } }), 0, 0.111, 0);
        var B = []; [-2.55, 2.55].forEach(function (x) { rep(8, function (i, c) { B.push([x, 0.15, c * 0.42, Math.PI / 2]); }); }); muchos(g, new T.BoxGeometry(0.16, 0.07, 0.08), '#8B6B4A', B);
      }],
      ['Chip de silicio', 'contiene los núcleos que ejecutan instrucciones y la memoria caché.', function (g) {
        caja(g, 2.8, 0.05, 2.2, '#0F1115', 0, 0.16, 0);
        var t = lienzo(512, 400, function (q, W, H) {
          q.fillStyle = '#26314A'; q.fillRect(0, 0, W, H); var gr = q.createLinearGradient(0, 0, W, H); gr.addColorStop(0, 'rgba(140,90,220,.4)'); gr.addColorStop(0.5, 'rgba(40,170,180,.28)'); gr.addColorStop(1, 'rgba(210,130,60,.35)'); q.fillStyle = gr; q.fillRect(0, 0, W, H);
          for (var r = 0; r < 2; r++) for (var c = 0; c < 4; c++) { var x = 18 + c * 121, y = r ? 268 : 18; q.fillStyle = 'rgba(170,190,240,.32)'; q.fillRect(x, y, 110, 114); q.fillStyle = 'rgba(255,255,255,.14)'; for (var i = 0; i < 6; i++) q.fillRect(x + 8, y + 10 + i * 17, 94 * (0.4 + (i * 37 % 60) / 100), 8); q.strokeStyle = 'rgba(255,255,255,.35)'; q.strokeRect(x, y, 110, 114); }
          q.strokeStyle = 'rgba(210,220,255,.3)'; for (var k = 0; k < W; k += 6) { q.beginPath(); q.moveTo(k, 146); q.lineTo(k, 254); q.stroke(); } q.fillStyle = 'rgba(255,220,150,.25)'; q.fillRect(18, 150, W - 36, 14); q.fillRect(18, 236, W - 36, 14);
        });
        caja(g, 2.6, 0.18, 2, '#3B4A6B', 0, 0.27, 0, { r: 0.25, m: 0.6 }); deca(g, 2.6, 2, t, 0, 0.361, 0, { r: 0.22, m: 0.55 });
      }],
      ['Tapa metálica', 'reparte el calor del chip hacia el disipador.', function (g) {
        rcaja(g, 4.8, 0.2, 4.8, 0.35, '#D5DBE3', 0, 0.56, 0, NIQ); rcaja(g, 3.9, 0.24, 3.9, 0.3, '#DDE3EA', 0, 0.76, 0, NIQ);
        deca(g, 3.6, 3.6, lienzo(256, 256, function (q, W, H) { q.fillStyle = '#DDE3EA'; q.fillRect(0, 0, W, H); q.fillStyle = 'rgba(71,85,105,.75)'; var r = azar(17); for (var i = 0; i < 4; i++) { var x = 30; while (x < 150 + r() * 70) { var w = 6 + r() * 14; q.fillRect(x, 60 + i * 26, w, 12); x += w + 5; } } for (var a = 0; a < 12; a++) for (var b = 0; b < 12; b++) if (r() < 0.5) q.fillRect(30 + a * 5, 180 + b * 5, 5, 5); }), 0, 0.881, 0, { m: 0.85, r: 0.25, tr: true });
      }]] }],
    pasta: ['Pasta térmica', { gap: 2.4, capas: [
      ['Tapa del procesador', 'parece lisa, pero tiene irregularidades microscópicas.', function (g) {
        rcaja(g, 5, 0.6, 5, 0.3, PLATA, 0, -0.4, 0, NIQ);
        var pl = new T.PlaneGeometry(4.6, 4.6, 70, 70), p = pl.attributes.position; for (var i = 0; i < p.count; i++) { var x = p.getX(i), y = p.getY(i); p.setZ(i, 0.035 * (Math.sin(x * 9) * Math.cos(y * 7) + 0.6 * Math.sin(x * 23 + y * 17))); } pl.computeVertexNormals();
        var o = malla(g, pl, '#D5DBE3', 0, -0.09, 0, NIQ); o.rotation.x = -Math.PI / 2;
      }],
      ['Pasta térmica', 'capa delgada que llena los huecos de aire, porque el aire conduce mal el calor.', function (g) {
        var geo = new T.CylinderGeometry(1.9, 2.0, 0.14, 72, 1), p = geo.attributes.position;
        for (var i = 0; i < p.count; i++) { var x = p.getX(i), z = p.getZ(i), a = Math.atan2(z, x), k = 1 + 0.08 * Math.sin(5 * a) + 0.05 * Math.sin(11 * a + 1); p.setX(i, x * k); p.setZ(i, z * k); if (p.getY(i) > 0) p.setY(i, p.getY(i) + 0.03 * Math.sin(x * 4 + z * 3)); } geo.computeVertexNormals();
        malla(g, geo, '#A3A8B0', 0, 0, 0, { r: 0.95 });
      }],
      ['Base del disipador', 'recibe el calor y lo lleva a las aletas.', function (g) {
        rcaja(g, 5, 0.6, 5, 0.2, COBRE, 0, 0.4, 0, ME); deca(g, 4.8, 4.8, lienzo(256, 256, function (q, W, H) { q.fillStyle = '#B87333'; q.fillRect(0, 0, W, H); for (var r = 4; r < 190; r += 4) { q.strokeStyle = r % 8 ? 'rgba(255,220,180,.18)' : 'rgba(80,40,10,.18)'; q.beginPath(); q.arc(W / 2, H / 2, r, 0, 7); q.stroke(); } }), 0, 0.701, 0, ME);
      }]] }],
    dis: ['Disipador del procesador', { gap: 3, capas: [
      ['Base', 'toca al procesador a través de la pasta térmica.', function (g) {
        rcaja(g, 3, 0.5, 3, 0.15, COBRE, 0, -3, 0, ME); rcaja(g, 5.8, 0.12, 0.6, 0.25, '#94A3B8', 0, -2.7, 0, ME);
        [-2.6, 2.6].forEach(function (x) { cil(g, 0.13, 0.7, '#D5DBE3', x, -2.95, 0, ME); cil(g, 0.2, 0.06, '#D5DBE3', x, -2.58, 0, ME); D.tubo(g, [[x, -3.2, 0], [x, -2.7, 0]].concat([0, 1, 2, 3, 4, 5].map(function (k) { return [x + 0.17 * Math.cos(k * 2.2), -3.2 + k * 0.09, 0.17 * Math.sin(k * 2.2)]; })).slice(2), 0.03, M('#94A3B8', ME)); });
      }],
      ['Tubos de calor', 'transportan el calor desde la base hasta las aletas.', function (g) {
        [-1.05, -0.35, 0.35, 1.05].forEach(function (z, i) { var a = 1.8 + (i % 2) * 0.3; D.tubo(g, [[-a, 2.1, z], [-a, -1.8, z], [-1, -2.6, z], [1, -2.6, z], [a, -1.8, z], [a, 2.1, z]], 0.2, M(COBRE, ME)); [-a, a].forEach(function (x) { cil(g, 0.2, 0.12, '#D5DBE3', x, 2.16, z, NIQ); }); });
      }],
      ['Aletas', 'mucha superficie en contacto con el aire para soltar el calor.', function (g) {
        var A = []; for (var i = 0; i < 34; i++) A.push([0, -1.55 + i * 0.105, 0]); muchos(g, extr(rr(5.2, 3.2, 0.15), 0.035), ALU, A, { r: 0.35, m: 0.85 });
        rcaja(g, 5.3, 0.12, 3.3, 0.18, '#1F2937', 0, 2.12, 0, { r: 0.4, m: 0.5 });
      }],
      ['Ventilador', 'empuja aire fresco entre las aletas.', function (g) {
        ventilador(g, 5, 2.85, { h: 0.7, n: 7 });
        [-1, 1].forEach(function (s) { D.tubo(g, [[-2.3, 2.5, s * 2.55], [0, 2.4, s * 2.65], [2.3, 2.5, s * 2.55]], 0.04, M('#94A3B8', ME)); });
      }]] }],
    ram: ['Memoria RAM', { eje: 'z', gap: 2.6, capas: [
      ['Disipador trasero', 'algunos módulos llevan placas metálicas para repartir el calor.', function (g) { var o = malla(g, perfil(), '#3F4652', 0, 0, -0.45, { r: 0.35, m: 0.8 }); o.rotation.x = Math.PI / 2; }],
      ['Placa y contactos', 'los contactos dorados entran en la ranura; la muesca evita colocarla al revés.', function (g) {
        var s = new T.Shape(), n0 = 0.7; s.moveTo(-5, -1.2); s.lineTo(n0 - 0.09, -1.2); s.lineTo(n0 - 0.09, -0.85); s.absarc(n0, -0.85, 0.09, Math.PI, 0, true); s.lineTo(n0 + 0.09, -1.2); s.lineTo(5, -1.2); s.lineTo(5, -0.5); s.absarc(5, -0.3, 0.2, -Math.PI / 2, Math.PI / 2, true); s.lineTo(5, 1.2); s.lineTo(-5, 1.2); s.lineTo(-5, -0.1); s.absarc(-5, -0.3, 0.2, Math.PI / 2, -Math.PI / 2, true); s.lineTo(-5, -1.2);
        var geo = new T.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: false, curveSegments: 12 }); geo.translate(0, 0, -0.05); malla(g, geo, '#1F6B45', 0, 0, 0);
        deca(g, 9.9, 1.8, pcb(9.9, 1.8, { sem: 8, k: 90, ns: 6 }), 0, 0.25, 0.051, { cara: 'z' });
        var A = []; for (var x = -4.86; x <= 4.86; x += 0.135) if (Math.abs(x - n0) > 0.16) { A.push([x, -0.98, 0.052]); A.push([x, -0.98, -0.052]); } muchos(g, new T.BoxGeometry(0.085, 0.42, 0.006), ORO, A, ME);
      }],
      ['Chips de memoria', 'guardan los datos en uso; se borran al apagar el equipo.', function (g) {
        var t = chip({ sem: 5 }); rep(8, function (i, c) { caja(g, 0.95, 0.75, 0.09, '#16191F', c * 1.18 + (c > 0 ? 0.15 : -0.15) * 0, 0.3, 0.1); deca(g, 0.93, 0.73, t, c * 1.18, 0.3, 0.146, { cara: 'z', r: 0.5 }); });
        caja(g, 0.32, 0.22, 0.06, '#16191F', 0.7, -0.58, 0.08); var A = []; rep(26, function (i, c) { A.push([c * 0.34, -0.7, 0.08]); }); muchos(g, new T.BoxGeometry(0.12, 0.06, 0.05), '#15181D', A);
      }],
      ['Disipador frontal', 'protege los chips y ayuda a enfriarlos.', function (g) {
        var o = malla(g, perfil(), '#3F4652', 0, 0, 0.45, { r: 0.35, m: 0.8 }); o.rotation.x = Math.PI / 2;
        deca(g, 4.2, 0.9, rotulo(512, 110, [['DDR4', '#0F172A', 54, 800, 42], ['memoria de acceso aleatorio', '#475569', 26, 600, 86]], { fondo: '#E2E8F0', franja: '#0F172A', alto: 0.1 }), -1.6, 0.25, 0.53, { cara: 'z' });
      }]] }],
    gpu: ['Tarjeta de video', { gap: 2.8, capas: [
      ['Placa y conector PCI Express', 'se inserta en la tarjeta madre; atrás lleva las salidas de video.', function (g) {
        caja(g, 11, 0.16, 4.6, '#111827', 0, 0, -0.2); deca(g, 11, 4.6, pcb(11, 4.6, { base: '#111827', pista: 'rgba(148,163,184,.22)', sem: 12, k: 72 }), 0, 0.081, -0.2);
        caja(g, 3.7, 0.16, 0.5, '#111827', -1.65, 0, 2.35); var A = []; for (var x = -3.42; x <= 0.15; x += 0.075) if (Math.abs(x + 2.96) > 0.06) { A.push([x, 0.082, 2.42]); A.push([x, -0.082, 2.42]); } muchos(g, new T.BoxGeometry(0.045, 0.006, 0.32), ORO, A, ME);
        caja(g, 0.1, 2.2, 5.1, '#C7CDD6', -5.62, 0.5, -0.1, ME); caja(g, 0.5, 0.06, 0.7, '#C7CDD6', -5.4, 1.58, -2.2, ME);
        deca(g, 4.9, 2.1, lienzo(480, 206, function (q, W, H) { q.fillStyle = '#C7CDD6'; q.fillRect(0, 0, W, H); q.fillStyle = '#0B0F14'; [40, 130, 220].forEach(function (x) { q.beginPath(); q.moveTo(x, 30); q.lineTo(x + 70, 30); q.lineTo(x + 70, 60); q.lineTo(x + 60, 70); q.lineTo(x, 70); q.closePath(); q.fill(); }); q.beginPath(); q.moveTo(310, 30); q.lineTo(400, 30); q.lineTo(400, 58); q.lineTo(390, 68); q.lineTo(320, 68); q.lineTo(310, 58); q.closePath(); q.fill(); for (var i = 0; i < 18; i++) for (var j = 0; j < 4; j++) q.fillRect(30 + i * 24, 100 + j * 24, 14, 14); }), -5.68, 0.5, -0.1, { cara: '-x', m: 0.6, r: 0.4 });
        caja(g, 0.9, 0.55, 0.45, '#111827', 4.3, 0.36, -2.25); deca(g, 0.85, 0.4, lienzo(128, 64, function (q) { q.fillStyle = '#111827'; q.fillRect(0, 0, 128, 64); q.fillStyle = '#05070A'; for (var i = 0; i < 4; i++) for (var j = 0; j < 2; j++) q.fillRect(10 + i * 29, 8 + j * 28, 22, 20); }), 4.3, 0.636, -2.25);
      }],
      ['Chip gráfico y memoria de video', 'el chip calcula las imágenes; la memoria a su alrededor las guarda.', function (g) {
        caja(g, 2.2, 0.08, 2.2, '#1F5F45', 0, 0.12, 0); caja(g, 1.3, 0.08, 1.3, '#3B4A6B', 0, 0.2, 0, { r: 0.2, m: 0.7 }); smd(g, 40, 0, 0, 2.0, 2.0, 0.17, 61);
        var t = chip({ sem: 8, ar: 0.8 }); [[-1.8, -1], [-1.8, 0], [-1.8, 1], [1.8, -1], [1.8, 0], [1.8, 1], [-0.55, -1.75], [0.55, -1.75]].forEach(function (p) { caja(g, 0.78, 0.12, 0.62, '#16191F', p[0], 0.14, p[1]); deca(g, 0.76, 0.6, t, p[0], 0.201, p[1], { r: 0.5 }); });
        rep(8, function (i, c) { bobina(g, 3.6 + (i % 4) * 0.45, 0.08, -0.7 + (i / 4 | 0) * 1.1, 0.36); capacitor(g, 3.6 + (i % 4) * 0.45, 0.08, -0.15 + (i / 4 | 0) * 1.1, 0.1, 0.3); }); smd(g, 90, 0, -0.2, 10.4, 4.2, 0.1, 62);
      }],
      ['Disipador', 'aletas de metal que sacan el calor del chip.', function (g) {
        rcaja(g, 2.4, 0.14, 2.4, 0.1, COBRE, 0, 0.42, 0, ME);
        [-1.2, -0.4, 0.4, 1.2].forEach(function (z, i) { D.tubo(g, [[-4.8, 1.3, z], [-1.6, 0.62, z], [0, 0.55, z], [1.6, 0.62, z], [4.8, 1.3, z]], 0.13, M(i % 2 ? COBRE : '#D5DBE3', ME)); });
        var A = []; for (var x = -5.0; x <= 5.0; x += 0.16) A.push([x, 1.15, 0]); muchos(g, new T.BoxGeometry(0.05, 1.1, 4.6), ALU, A, { r: 0.35, m: 0.85 });
      }],
      ['Cubierta con ventiladores', 'dirigen el aire hacia el disipador.', function (g) {
        var s = rr(11, 5.2, 0.4); [-2.8, 2.8].forEach(function (x) { var h = new T.Path(); h.absarc(x, 0, 2.2, 0, Math.PI * 2, true); s.holes.push(h); }); malla(g, extr(s, 0.2), '#16191F', 0, 2.05, 0, { r: 0.45 });
        [-2.55, 2.55].forEach(function (z) { caja(g, 11, 0.55, 0.12, '#16191F', 0, 1.75, z, { r: 0.45 }); });
        deca(g, 10.6, 0.5, rayas(512, 32, '#16191F', '#475569', 32), 0, 2.151, 2.3); [-2.8, 2.8].forEach(function (x) { var q = new T.Group(); q.position.x = x; g.add(q); rotor(q, 2.1, 1.85, 9, '#2B3340', '#64748B'); var an = new T.Mesh(new T.TorusGeometry(2.2, 0.06, 8, 48), M('#334155')); an.rotation.x = Math.PI / 2; an.position.y = 2.12; q.add(an); });
      }]] }],
    psu: ['Fuente de poder', { gap: 3, capas: [
      ['Caja', 'aísla la parte de alto voltaje. No se abre: puede guardar carga aun desconectada.', function (g) {
        var ac = { r: 0.55, m: 0.35 }; caja(g, 7, 0.12, 6.6, '#1F2937', 0, -1.85, 0, ac); [-3.45, 3.45].forEach(function (x) { caja(g, 0.1, 1.6, 6.6, '#1F2937', x, -1.05, 0, ac); });
        caja(g, 7, 3.3, 0.12, '#1F2937', 0, -0.25, 3.24, ac); deca(g, 4.2, 3.0, rejilla(320, 230, { fondo: '#1F2937', paso: 15, hex: true }), 1.2, -0.25, 3.31, { cara: 'z' });
        caja(g, 1.0, 0.75, 0.1, '#0B0F14', -2.35, 0.3, 3.32); [[-2.6, 0.35], [-2.1, 0.35], [-2.35, 0.13]].forEach(function (p) { caja(g, 0.07, 0.2, 0.08, PLATA, p[0], p[1], 3.36, ME); }); caja(g, 0.5, 0.55, 0.12, '#111827', -2.35, -0.6, 3.33); caja(g, 0.4, 0.22, 0.06, '#C62828', -2.35, -0.5, 3.39);
        caja(g, 7, 1.6, 0.12, '#1F2937', 0, -1.05, -3.24, ac);
        [-0.6, -0.2, 0.2, 0.6, 1.0, -1.0].forEach(function (x, i) { D.tubo(g, [[x * 0.9, -0.9 + (i % 2) * 0.25, -3.1], [x * 0.9, -0.9 + (i % 2) * 0.25, -4.2], [x * 1.2, -0.7, -5.3]], 0.17, M(i % 3 ? '#111827' : '#334155', { r: 0.7 })); });
        deca(g, 3.2, 1.2, rotulo(400, 150, [['⚠ ALTO VOLTAJE', '#B91C1C', 44, 800, 50], ['No abrir: no hay piezas que el usuario', '#1E293B', 22, 600, 98], ['pueda reparar dentro.', '#1E293B', 22, 600, 126]], { fondo: '#FDE68A' }), -3.51, -1.05, 0.6, { cara: '-x' });
      }],
      ['Placa', 'rectifica la corriente alterna del enchufe y la vuelve continua.', function (g) {
        caja(g, 6.6, 0.12, 6.2, '#8A6D3B', 0, -1.3, 0); deca(g, 6.6, 6.2, pcb(6.6, 6.2, { base: '#9A7B48', pista: 'rgba(90,60,20,.35)', via: 'rgba(230,210,170,.8)', sem: 31 }), 0, -1.239, 0);
        var r = azar(41), A = [], B = []; for (var i = 0; i < 60; i++) (i % 2 ? A : B).push([(r() - 0.5) * 6, -1.17, (r() - 0.5) * 5.6, r() < 0.5 ? 0 : Math.PI / 2]);
        muchos(g, new T.CylinderGeometry(0.07, 0.07, 0.32, 10).rotateZ(Math.PI / 2), '#D9C08C', A); muchos(g, new T.CylinderGeometry(0.08, 0.08, 0.3, 10).rotateZ(Math.PI / 2), '#111827', B);
      }],
      ['Transformador y capacitores', 'reducen el voltaje y suavizan la salida: 12 V, 5 V y 3.3 V.', function (g) {
        caja(g, 1.9, 1.5, 1.1, '#111827', 0.3, -0.45, 0.2, { r: 0.5 }); rcaja(g, 1.45, 1.35, 1.6, 0.2, '#E7C14A', 0.3, -0.5, 0.2, { r: 0.75 });
        caja(g, 0.9, 0.8, 0.6, '#111827', 1.9, -0.8, 1.7, { r: 0.5 }); rcaja(g, 0.7, 0.72, 0.85, 0.12, '#E7C14A', 1.9, -0.84, 1.7, { r: 0.75 });
        capacitor(g, -2.1, -1.2, -1.5, 0.75, 1.9, '#1E3A8A', '#C7CDD6'); deca(g, 1.3, 1.3, lienzo(64, 64, function (q) { q.fillStyle = '#C7CDD6'; q.fillRect(0, 0, 64, 64); q.strokeStyle = '#64748B'; q.lineWidth = 3; q.beginPath(); q.moveTo(32, 8); q.lineTo(32, 56); q.moveTo(8, 32); q.lineTo(56, 32); q.stroke(); }), -2.1, 0.72, -1.5, { m: 0.6 });
        [[1.8, -1.8], [2.4, -0.6], [2.4, 0.3], [-0.4, 2.2], [0.3, 2.3], [-1.1, 2.2]].forEach(function (p) { capacitor(g, p[0], -1.2, p[1], 0.28, 0.9, '#111827', '#C7CDD6'); });
        var to = new T.Mesh(new T.TorusGeometry(0.42, 0.17, 12, 36), M(COBRE, ME)); to.position.set(-2.5, -0.62, 1.9); g.add(to);
        [-0.95, 1.45].forEach(function (x) { caja(g, 0.12, 1.6, 2.2, ALU, x, -0.4, -1.4, ME); var A = []; for (var y = -1.1; y <= 0.35; y += 0.16) A.push([x + 0.2, y, -1.4]); muchos(g, new T.BoxGeometry(0.4, 0.04, 2.2), ALU, A, ME); });
      }],
      ['Ventilador y tapa', 'saca el aire caliente por la rejilla.', function (g) {
        var s = rr(7, 6.6, 0.15), h = new T.Path(); h.absarc(0, 0, 2.75, 0, Math.PI * 2, true); s.holes.push(h); malla(g, extr(s, 0.1), '#1F2937', 0, 1.5, 0, { r: 0.55, m: 0.35 });
        [0.8, 1.5, 2.2, 2.75].forEach(function (r) { var o = new T.Mesh(new T.TorusGeometry(r, 0.035, 6, 64), M('#111827', { r: 0.4, m: 0.4 })); o.rotation.x = Math.PI / 2; o.position.y = 1.56; g.add(o); }); [0, 1].forEach(function (k) { caja(g, 5.5, 0.05, 0.06, '#111827', 0, 1.56, 0).rotation.y = k * Math.PI / 2; });
        rotor(g, 2.6, 1.15, 7, '#111827', '#475569');
      }]] }],
    hdd: ['Disco duro', { gap: 2.4, capas: [
      ['Placa controladora', 'recibe los datos por SATA y controla el motor y las cabezas.', function (g) {
        caja(g, 5.2, 0.12, 6, '#1F4F3A', 0, -0.92, 0.9); deca(g, 5.2, 6, pcb(5.2, 6, { base: '#1F4F3A', sem: 51 }), 0, -0.981, 0.9, { cara: '-y' });
        [[0.9, 0.9, 0.9, 0.8], [0.8, 0.7, -0.8, 1.5], [0.6, 0.6, 0.6, -1.1]].forEach(function (c, i) { caja(g, c[0], 0.08, c[1], '#16191F', c[2], -1.02, c[3]); deca(g, c[0] - 0.02, c[1] - 0.02, chip({ sem: 20 + i }), c[2], -1.061, c[3], { cara: '-y' }); });
        caja(g, 0.95, 0.35, 0.4, '#111827', -1.4, -0.78, 4.15); caja(g, 1.65, 0.35, 0.4, '#111827', 0.35, -0.78, 4.15); caja(g, 0.5, 0.25, 0.3, '#111827', 1.8, -0.8, 4.15);
      }],
      ['Base y motor', 'el motor hace girar los platos a velocidad constante.', function (g) {
        var al = { r: 0.45, m: 0.75 }; caja(g, 6, 0.14, 8.6, '#A9B2BE', 0, -0.7, 0, al); [[0, -4.18, 6, 0.25], [0, 4.18, 6, 0.25]].forEach(function (b) { caja(g, b[2], 0.65, b[3], '#A9B2BE', b[0], -0.35, b[1], al); }); [-2.88, 2.88].forEach(function (x) { caja(g, 0.25, 0.65, 8.6, '#A9B2BE', x, -0.35, 0, al); });
        cil(g, 0.62, 0.5, PLATA, 0, -0.4, -1.2, ME); cil(g, 0.75, 0.04, '#8A939F', 0, -0.62, -1.2, al);
        rcaja(g, 1.7, 0.12, 1.3, 0.3, '#4B5563', 1.75, -0.56, 3.1, ME); caja(g, 0.4, 0.3, 0.7, '#111827', 2.35, -0.25, 0.6);
      }],
      ['Platos', 'discos con cubierta magnética donde se guardan los datos.', function (g) {
        [0, 0.36].forEach(function (y) { var d = new T.Mesh(new T.RingGeometry(0.5, 2.7, 72), new T.MeshStandardMaterial({ color: '#E8EDF3', roughness: 0.06, metalness: 1, side: T.DoubleSide })); d.rotation.x = -Math.PI / 2; d.position.set(0, 0.06 + y, -1.2); g.add(d); cil(g, 2.7, 0.04, '#D7DEE6', 0, 0.04 + y, -1.2, { r: 0.08, m: 1 }); });
        cil(g, 0.55, 0.36, '#9AA4B1', 0, 0.22, -1.2, ME); cil(g, 0.8, 0.06, '#C7CDD6', 0, 0.44, -1.2, ME); rep(6, function (i) { var a = i / 6 * Math.PI * 2; cil(g, 0.07, 0.05, '#475569', Math.cos(a) * 0.58, 0.48, -1.2 + Math.sin(a) * 0.58, ME); });
      }],
      ['Brazo y cabezas', 'leen y escriben muy cerca del plato, sin tocarlo.', function (g) {
        var px = 2.0, pz = 2.8, tx = 0.45, tz = -0.4, a = Math.atan2(tz - pz, tx - px), L = Math.hypot(tx - px, tz - pz);
        cil(g, 0.45, 0.9, '#9AA4B1', px, 0.25, pz, ME); cil(g, 0.2, 0.92, '#475569', px, 0.26, pz, ME);
        [0.2, 0.55].forEach(function (y) { var s = new T.Shape(); s.moveTo(0, -0.32); s.lineTo(L * 0.55, -0.16); s.lineTo(L * 0.55, 0.16); s.lineTo(0, 0.32); s.lineTo(0, -0.32); var b = malla(g, extr(s, 0.06), '#B8C0CB', px, y, pz, ME); b.rotation.y = -a;
          var s2 = new T.Shape(); s2.moveTo(L * 0.55, -0.12); s2.lineTo(L, -0.04); s2.lineTo(L, 0.04); s2.lineTo(L * 0.55, 0.12); var b2 = malla(g, extr(s2, 0.015), '#D5DBE3', px, y - 0.04, pz, NIQ); b2.rotation.y = -a; caja(g, 0.1, 0.05, 0.08, '#111827', tx, y - 0.07, tz); });
        var cs = new T.Shape(); cs.moveTo(0, -0.35); cs.lineTo(-1.0, -0.55); cs.lineTo(-1.0, 0.55); cs.lineTo(0, 0.35); var co = malla(g, extr(cs, 0.12), COBRE, px, 0.35, pz, ME); co.rotation.y = -a;
        D.tubo(g, [[px + 0.3, 0.3, pz + 0.2], [px + 0.6, 0.3, pz + 0.7], [px + 0.35, 0.3, pz + 1.2]], 0.07, M('#D9A43A', { r: 0.4, m: 0.3 }));
      }],
      ['Tapa', 'sella el interior: el polvo daña los platos.', function (g) {
        rcaja(g, 6, 0.15, 8.6, 0.25, PLATA, 0, 1.0, 0, ME);
        deca(g, 4.6, 3.4, rotulo(460, 340, [['DISCO DURO', '#0F172A', 46, 800, 70], ['3.5 pulgadas · SATA', '#334155', 30, 600, 122], ['No abrir: el polvo daña los platos', '#B91C1C', 24, 700, 176]], { fondo: '#F8FAFC', franja: '#1E3A8A', alto: 0.08, barras: true }), 0, 1.081, -0.9);
        [[-2.7, -4.0], [2.7, -4.0], [-2.7, 4.0], [2.7, 4.0], [-2.7, 0], [2.7, 0], [0, -1.2], [2.0, 2.8]].forEach(function (p) { cil(g, 0.13, 0.05, '#64748B', p[0], 1.1, p[1], ME); });
      }]] }],
    ssd: ['SSD SATA', { gap: 2.2, capas: [
      ['Carcasa inferior', 'da el tamaño de 2.5 pulgadas.', function (g) { rcaja(g, 5, 0.25, 7, 0.25, '#2B3340', 0, -0.5, 0, { r: 0.4, m: 0.5 }); [-2.0, 2.0].forEach(function (z) { [-2.51, 2.51].forEach(function (x) { cil(g, 0.1, 0.03, '#05070A', x, -0.5, z, {}, 'x'); }); }); }],
      ['Placa y conector SATA', 'une la memoria con el conector de datos y energía.', function (g) {
        caja(g, 4.4, 0.1, 5.4, PCB, 0, -0.12, 0.5); deca(g, 4.4, 5.4, pcb(4.4, 5.4, { sem: 71 }), 0, -0.069, 0.5);
        caja(g, 0.95, 0.35, 0.55, '#111827', -1.25, -0.08, 3.4); caja(g, 1.7, 0.35, 0.55, '#111827', 0.55, -0.08, 3.4);
        var A = []; rep(7, function (i, c) { A.push([-1.25 + c * 0.11, -0.08, 3.68]); }); rep(15, function (i, c) { A.push([0.55 + c * 0.1, -0.08, 3.68]); }); muchos(g, new T.BoxGeometry(0.05, 0.12, 0.02), ORO, A, ME);
      }],
      ['Controlador y memoria flash', 'el controlador reparte los datos entre los chips; no hay piezas móviles.', function (g) {
        caja(g, 1.2, 0.12, 1.2, '#16191F', 0, 0.0, 2.1); deca(g, 1.18, 1.18, chip({ sem: 81, f1: '#3A4150' }), 0, 0.061, 2.1, { m: 0.3 }); caja(g, 0.9, 0.08, 0.55, '#16191F', 1.4, -0.02, 2.1); deca(g, 0.88, 0.53, chip({ sem: 82, ar: 0.6 }), 1.4, 0.021, 2.1);
        var t = chip({ sem: 83, ar: 0.75 }); [[-1, 0.2], [1, 0.2], [-1, -1.2], [1, -1.2]].forEach(function (p) { caja(g, 1.5, 0.1, 1.1, '#16191F', p[0], -0.01, p[1]); deca(g, 1.48, 1.08, t, p[0], 0.041, p[1]); }); smd(g, 60, 0, 0.5, 4.2, 5.2, -0.05, 84);
      }],
      ['Tapa', 'protege la placa.', function (g) { rcaja(g, 5, 0.2, 7, 0.25, '#64748B', 0, 0.6, 0, { r: 0.35, m: 0.7 }); deca(g, 4.2, 4.6, rotulo(320, 350, [['SSD', '#0F172A', 80, 800, 110], ['2.5 pulgadas · SATA', '#334155', 28, 600, 175], ['sin piezas móviles', '#475569', 24, 600, 215]], { fondo: '#E2E8F0', franja: '#0F766E', alto: 0.12, barras: true }), 0, 0.701, -0.3); }]] }],
    nvme: ['SSD NVMe', { gap: 2, capas: [
      ['Placa M.2 y contactos', 'mide 22 mm × 80 mm y se conecta directo a la tarjeta madre.', function (g) {
        var s = new T.Shape(), kz = 0.55; s.moveTo(-4.5, -1.1); s.lineTo(4.5, -1.1); s.lineTo(4.5, -kz - 0.09); s.lineTo(4.2, -kz - 0.09); s.lineTo(4.2, -kz + 0.09); s.lineTo(4.5, -kz + 0.09); s.lineTo(4.5, 1.1); /* la forma usa v = −z: la muesca queda en z = +kz */ s.lineTo(-4.5, 1.1); s.lineTo(-4.5, 0.2); s.absarc(-4.5, 0, 0.2, Math.PI / 2, -Math.PI / 2, true); s.lineTo(-4.5, -1.1);
        malla(g, extr(s, 0.12), '#1F4F3A', 0, 0, 0); deca(g, 8.4, 2.1, pcb(8.4, 2.1, { base: '#1F4F3A', sem: 91, k: 90, ns: 5 }), -0.3, 0.061, 0);
        var A = []; rep(29, function (i, c) { A.push([4.33, 0.062, -1.0 + i * 0.05]); }); rep(5, function (i) { A.push([4.33, 0.062, kz + 0.14 + i * 0.075]); }); muchos(g, new T.BoxGeometry(0.32, 0.006, 0.03), ORO, A, ME);
      }],
      ['Controlador y memoria flash', 'el controlador se comunica por PCI Express; los chips guardan los datos.', function (g) {
        caja(g, 1.2, 0.12, 1.2, '#16191F', 2.6, 0.12, 0); deca(g, 1.18, 1.18, chip({ sem: 92, f1: '#3A4150' }), 2.6, 0.181, 0, { m: 0.3 }); caja(g, 0.8, 0.1, 0.6, '#16191F', 1.3, 0.11, 0); deca(g, 0.78, 0.58, chip({ sem: 93, ar: 0.75 }), 1.3, 0.161, 0);
        var t = chip({ sem: 94, ar: 0.85 }); [-0.5, -2.7].forEach(function (x) { caja(g, 1.9, 0.12, 1.7, '#16191F', x, 0.12, 0); deca(g, 1.88, 1.68, t, x, 0.181, 0); }); smd(g, 36, 0.5, 0, 7.4, 1.9, 0.09, 95);
      }],
      ['Etiqueta o disipador', 'ayuda a repartir el calor.', function (g) { caja(g, 7.8, 0.03, 2.0, '#CBD5E1', -0.4, 0.3, 0, ME); deca(g, 7.6, 1.9, rotulo(640, 160, [['NVMe · M.2 2280', '#0F172A', 46, 800, 58], ['PCI Express · 22 mm × 80 mm', '#334155', 28, 600, 112]], { fondo: '#E2E8F0', barras: false }), -0.4, 0.316, 0); }]] }],
    fan: ['Ventilador', { gap: 2.4, capas: [
      ['Marco', 'se atornilla al gabinete y dirige el aire.', function (g) {
        marcoV(g, 6, 0, 1.2); brazos(g, 2.8, -0.5, 4); cil(g, 0.95, 0.2, NEG, 0, -0.5, 0);
        D.tubo(g, [[0.5, -0.55, 0.5], [1.9, -0.55, 1.9], [2.6, -0.4, 2.6], [3.3, -0.4, 3.3]], 0.07, M('#111827', { r: 0.7 })); caja(g, 0.5, 0.25, 0.25, '#111827', 3.5, -0.4, 3.5).rotation.y = -Math.PI / 4;
      }],
      ['Motor', 'sus bobinas crean un campo magnético que hace girar las aspas.', function (g) {
        cil(g, 0.8, 0.05, '#1F6B45', 0, -0.32, 0); caja(g, 0.1, 0.06, 0.1, '#111827', 0.55, -0.28, 0);
        rep(4, function (i) { var a = i * Math.PI / 2; cil(g, 0.24, 0.42, COBRE, Math.cos(a) * 0.42, -0.08, Math.sin(a) * 0.42, ME); caja(g, 0.5, 0.48, 0.12, '#6B7280', Math.cos(a) * 0.3, -0.08, Math.sin(a) * 0.3, ME).rotation.y = -a; });
        cil(g, 0.14, 0.9, PLATA, 0, 0, 0, ME); cil(g, 0.2, 0.3, '#C9A227', 0, -0.15, 0, ME);
      }],
      ['Aspas', 'mueven el aire; dentro del centro llevan un imán.', function (g) { rotor(g, 2.7, 0.3, 7, '#2B3340', '#94A3B8'); var im = new T.Mesh(new T.TorusGeometry(0.72, 0.1, 10, 40), M('#374151', { r: 0.5, m: 0.4 })); im.rotation.x = Math.PI / 2; im.position.y = 0.08; g.add(im); }]] }],
    cab: ['Cable de datos SATA', { eje: 'x', gap: 3, capas: [
      ['Conector', 'su forma de L evita conectarlo al revés.', function (g) {
        rcaja(g, 1.6, 0.9, 3, 0.12, NEG, -4, 0, 0, { r: 0.5 }); caja(g, 0.8, 0.9, 0.5, NEG, -4.4, 0, 1.55, { r: 0.5 });
        deca(g, 2.9, 0.85, lienzo(320, 96, function (q) { q.fillStyle = '#1E293B'; q.fillRect(0, 0, 320, 96); q.fillStyle = '#05070A'; q.fillRect(20, 30, 250, 30); q.fillRect(250, 30, 30, 50); q.fillStyle = '#C9A227'; for (var i = 0; i < 7; i++) q.fillRect(34 + i * 32, 36, 14, 18); }), -4.81, 0, 0.05, { cara: '-x' });
        caja(g, 1.0, 0.04, 0.7, '#C7CDD6', -3.9, 0.47, 0, ME); caja(g, 0.2, 0.15, 0.7, '#C7CDD6', -4.45, 0.52, 0, ME);
      }],
      ['Conductores', 'siete en total: dos pares de datos y tres tierras.', function (g) { rep(7, function (i, c) { var t = i % 3 === 0; cil(g, 0.1, 6, t ? PLATA : COBRE, -0.2, 0, c * 0.34, ME, 'x'); cil(g, 0.13, 0.25, ORO, -3.25, 0, c * 0.34, ME, 'x'); }); }],
      ['Cubierta', 'aísla y protege los conductores.', function (g) { var o = rcaja(g, 4.5, 2.7, 0.55, 0.25, '#C62828', 0.4, 0, 0, { op: 0.6, r: 0.4 }); o.rotation.x = Math.PI / 2; deca(g, 3.6, 0.4, rotulo(512, 56, [['SATA · 6 Gb/s', '#FEE2E2', 34, 700, 28]], { fondo: '#C62828' }), 0.4, 0.281, 0, { tr: false }); }]] }],
    pan: ['Pantalla de laptop', { eje: 'z', gap: 2.4, capas: [
      ['Tapa', 'protege la pantalla y lleva las bisagras.', function (g) {
        var o = rcaja(g, 9, 0.25, 5.6, 0.35, '#8F99A6', 0, 0, -0.6, { r: 0.35, m: 0.85 }); o.rotation.x = Math.PI / 2;
        deca(g, 8.8, 5.4, cepillado('#8F99A6', 'rgba(255,255,255,.08)'), 0, 0, -0.73, { cara: '-z', m: 0.85, r: 0.35 });
        [-3, 3].forEach(function (x) { cil(g, 0.2, 1.1, '#334155', x, -2.85, -0.5, ME, 'x'); });
      }],
      ['Retroiluminación', 'LED que producen luz blanca.', function (g) {
        caja(g, 8.4, 5, 0.04, '#F8FAFC', 0, 0, -0.34); caja(g, 8.4, 5, 0.12, '#DBEAFE', 0, 0, -0.25, { op: 0.35, r: 0.1 });
        [-0.17, -0.14].forEach(function (z) { caja(g, 8.4, 5, 0.01, '#FFFFFF', 0, 0, z, { op: 0.4 }); });
        caja(g, 8.4, 0.18, 0.05, '#B45309', 0, -2.55, -0.26); rep(14, function (i, c) { var l = caja(g, 0.32, 0.14, 0.12, '#FEF9C3', c * 0.58, -2.42, -0.25); l.material.emissive.set('#FEF3C7'); l.material.emissiveIntensity = 0.9; });
      }],
      ['Panel LCD', 'cada pixel deja pasar luz roja, verde y azul en distinta cantidad.', function (g) {
        caja(g, 8.4, 5, 0.06, '#94A3B8', 0, 0, 0, { op: 0.45, r: 0.1 });
        var t = lienzo(96, 32, function (q) { ['#EF4444', '#22C55E', '#3B82F6'].forEach(function (c, i) { q.fillStyle = c; q.fillRect(i * 32 + 3, 2, 26, 28); }); }); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(20, 12); t.magFilter = T.NearestFilter;
        var d = deca(g, 8.2, 4.8, t, 0, 0, 0.032, { cara: 'z', tr: true }); d.material.opacity = 0.8; d.material.emissive = new T.Color('#ffffff'); d.material.emissiveMap = t; d.material.emissiveIntensity = 0.35;
        rep(5, function (i, c) { caja(g, 0.7, 0.35, 0.01, '#D9A43A', c * 1.6, -2.65, 0.02, { r: 0.4, m: 0.3 }); caja(g, 0.25, 0.12, 0.012, '#16191F', c * 1.6, -2.62, 0.03); }); caja(g, 8.0, 0.3, 0.05, '#1F6B45', 0, -2.95, 0.0);
      }],
      ['Marco frontal', 'cubre los bordes y aloja la cámara.', function (g) {
        [[2.65, 0.35], [-2.65, 0.45]].forEach(function (b) { caja(g, 9, b[1], 0.2, NEG, 0, b[0], 0.4); }); [4.35, -4.35].forEach(function (x) { caja(g, 0.35, 5.6, 0.2, NEG, x, 0, 0.4); });
        cil(g, 0.1, 0.05, '#05070A', 0, 2.65, 0.51, { r: 0.05, m: 0.5 }, 'z').rotation.set(Math.PI / 2, 0, 0); cil(g, 0.05, 0.06, '#1E3A8A', 0, 2.65, 0.53, { r: 0.05, m: 0.8 }).rotation.set(Math.PI / 2, 0, 0); var led = caja(g, 0.05, 0.05, 0.02, '#22C55E', 0.3, 2.65, 0.51); led.material.emissive.set('#22C55E'); led.material.emissiveIntensity = 0.6;
        [-0.6, 0.6].forEach(function (x) { cil(g, 0.025, 0.02, '#05070A', x, 2.65, 0.51).rotation.set(Math.PI / 2, 0, 0); });
      }]] }],
    bat: ['Batería de laptop', { gap: 2.2, capas: [
      ['Carcasa inferior', 'mantiene las celdas en su lugar.', function (g) { rcaja(g, 9, 0.2, 3.6, 0.25, '#111827', 0, -0.5, 0, { r: 0.6 }); [-1.45, 1.45].forEach(function (x) { caja(g, 0.12, 0.45, 3.4, '#111827', x, -0.25, 0, { r: 0.6 }); }); [-4.7, 4.7].forEach(function (x) { rcaja(g, 0.5, 0.08, 0.6, 0.1, '#111827', x, -0.5, 1.2); cil(g, 0.1, 0.09, '#05070A', x, -0.5, 1.2); }); }],
      ['Celdas de litio', 'guardan la energía. Si se inflan, deja de usar el equipo y no las perfores.', function (g) {
        rep(3, function (i, c) { var x = c * 2.9; rcaja(g, 2.7, 0.55, 2.5, 0.25, '#AEB6C2', x, 0, -0.35, { r: 0.35, m: 0.7 }); caja(g, 2.8, 0.03, 2.6, '#9AA3AF', x, 0, -0.35, { r: 0.4, m: 0.6 }); [-0.6, 0.6].forEach(function (dx) { caja(g, 0.35, 0.03, 0.55, '#D5DBE3', x + dx, 0.02, 1.15, NIQ); }); });
      }],
      ['Circuito de protección', 'evita la sobrecarga y mide la temperatura.', function (g) {
        caja(g, 8.4, 0.1, 0.5, PCB, 0, 0.1, 1.45); deca(g, 8.4, 0.5, pcb(8.4, 0.5, { sem: 101, k: 90, ns: 3 }), 0, 0.151, 1.45);
        [[-1.5, 0.5], [0.6, 0.3], [1.1, 0.3], [2.0, 0.25]].forEach(function (p, i) { caja(g, p[1], 0.08, 0.3, '#16191F', p[0], 0.19, 1.45); }); caja(g, 1.2, 0.35, 0.4, '#F1F5F9', 3.4, 0.25, 1.6);
        [['#C62828', -2.9], ['#111827', 2.9]].forEach(function (w) { D.tubo(g, [[w[1], 0.05, 1.2], [w[1] * 0.6, 0.3, 1.5], [3.0, 0.3, 1.62]], 0.05, M(w[0], { r: 0.6 })); }); cil(g, 0.08, 0.1, '#111827', -0.3, 0.35, 0.9);
      }],
      ['Cubierta', 'aísla las celdas.', function (g) { rcaja(g, 9, 0.12, 3.6, 0.25, '#1E293B', 0, 0.55, 0, { r: 0.6 }); deca(g, 5.4, 2.4, rotulo(540, 240, [['Batería de iones de litio', '#F8FAFC', 36, 800, 60], ['No perforar · No exponer al fuego', '#FDE68A', 26, 700, 120], ['Si se infla, deja de usarla', '#FCA5A5', 26, 700, 170]], { fondo: '#1E293B' }), -0.9, 0.611, 0); }]] }]
  };
  /* el gabinete se gira media vuelta: así, de entrada, se ven el frente y la tapa de vidrio */
  function girar(m) { m.g.rotation.y = Math.PI; D.abre(m, 1); var e = D.medida(m); D.abre(m, 0); m.enc = [D.medida(m), e]; }
  /* perfil del disipador de la RAM: borde superior con dientes (se extruye en z) */
  function perfil() { var s = new T.Shape(); s.moveTo(-5, -0.85); s.lineTo(5, -0.85); s.lineTo(5, 1.0); s.lineTo(4.3, 1.0); s.lineTo(4.0, 1.22); s.lineTo(0.9, 1.22); s.lineTo(0.7, 1.1); s.lineTo(-0.7, 1.1); s.lineTo(-0.9, 1.22); s.lineTo(-4.0, 1.22); s.lineTo(-4.3, 1.0); s.lineTo(-5, 1.0); s.lineTo(-5, -0.85); var geo = new T.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 1 }); geo.rotateX(-Math.PI / 2); geo.translate(0, -0.05, 0); return geo; }
  var IGUAL = { mbL: 'mb', cpuL: 'cpu', disL: 'dis', ramL: 'ram', fanL: 'fan', hddL: 'hdd', cabL: 'cab' };
  var L = document.createElement('div'), V = document.createElement('div'); L.className = 'pb-comps'; L.setAttribute('role', 'group'); L.setAttribute('aria-label', 'Componente'); raiz.appendChild(L); raiz.appendChild(V);
  L.innerHTML = Object.keys(C).map(function (k) { return '<button type="button" data-in="' + k + '" aria-pressed="false">' + C[k][0] + '</button>'; }).join('');
  P = D.panel(V, { env: 0.85 }); raiz.classList.add('pb-raiz');
  function ver(k, abrir) { [].forEach.call(L.children, function (b) { b.setAttribute('aria-pressed', b.dataset.in === k); }); return P.pon(function () { T = D.T(); var m = D.modelo(C[k][1]); if (C[k][2]) C[k][2](m); return m; }, abrir); }
  L.addEventListener('click', function (e) { var b = e.target.closest('[data-in]'); if (b) ver(b.dataset.in, true); });
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-interior]'); if (!b) return; ver(b.dataset.interior, true); raiz.scrollIntoView({ behavior: 'smooth', block: 'start' }); var q = L.querySelector('[data-in="' + b.dataset.interior + '"]'); if (q) q.focus({ preventScroll: true }); });
  window.PCINT = { C: C, ver: ver, P: P, de: function (info) { var k = IGUAL[info] || info; return C[k] ? k : null; } };
  ver('cpu', false);
})();
