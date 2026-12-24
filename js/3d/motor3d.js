/* ==========================================================================
   MOTOR 3D PROPIO · js/3d/motor3d.js (verificación 120)
   Hecho desde cero, sin bibliotecas: dibuja en un <canvas> 2D.
   - Mallas de caras planas con transformaciones jerárquicas (grupos).
   - Cámara orbital en perspectiva; orden de pintor por profundidad (con capas).
   - Sombreado Lambert con luz principal y luz de cielo; aristas opcionales.
   - Texto pegado a las caras (perspectiva aproximada en el centro de la cara)
     y etiquetas flotantes que se acomodan para no encimarse.
   - Selección con clic/toque, teclado (Intro) o desde fuera (figura 2D acoplada).
   - Giro por arrastre con inercia, teclado y botones; transiciones suaves.
   - Nitidez con devicePixelRatio, pausa fuera de pantalla y vista fija si el
     sistema pide movimiento reducido.
   API: M3D.escena(canvas, op) · M3D.visor(contenedor, op) · primitivas
        caja, cilindro, cono, esfera, poliedro, prisma, torno, anillo, toro,
        plano, tubo, linea, punto, etiqueta, grupo.
   ========================================================================== */
(function () {
  'use strict';
  var RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var PI = Math.PI;
  function dpr() { return Math.min(window.devicePixelRatio || 1, 2); }
  function lim(x, a, b) { return x < a ? a : x > b ? b : x; }

  /* ---------------- color ---------------- */
  function rgb(c) {
    if (Array.isArray(c)) return c.slice(0, 3);
    c = String(c || '#94A3B8').trim();
    if (c.charAt(0) === '#') {
      if (c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3];
      var n = parseInt(c.slice(1, 7), 16);
      return [n >> 16 & 255, n >> 8 & 255, n & 255];
    }
    var m = c.match(/[\d.]+/g);
    return m && m.length >= 3 ? [+m[0], +m[1], +m[2]] : [148, 163, 184];
  }
  function css(r, a) {
    var s = (r[0] < 0 ? 0 : r[0] > 255 ? 255 : r[0] | 0) + ',' + (r[1] < 0 ? 0 : r[1] > 255 ? 255 : r[1] | 0) + ',' + (r[2] < 0 ? 0 : r[2] > 255 ? 255 : r[2] | 0);
    return a == null || a >= 1 ? 'rgb(' + s + ')' : 'rgba(' + s + ',' + a + ')';
  }
  function mezcla(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function tono(c, k) { return k <= 1 ? [c[0] * k, c[1] * k, c[2] * k] : mezcla(c, [255, 255, 255], Math.min(0.6, k - 1)); }

  /* ---------------- vectores ---------------- */
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function suma(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function por(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
  function pp(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cruz(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function uni(a) { var l = Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function centro(ps) { var c = [0, 0, 0]; for (var i = 0; i < ps.length; i++) { c[0] += ps[i][0]; c[1] += ps[i][1]; c[2] += ps[i][2]; } return por(c, 1 / ps.length); }
  /* normal de Newell: robusta para cualquier polígono plano; sigue la regla de la mano derecha */
  function newell(ps) {
    var n = [0, 0, 0];
    for (var i = 0, L = ps.length; i < L; i++) {
      var a = ps[i], b = ps[(i + 1) % L];
      n[0] += (a[1] - b[1]) * (a[2] + b[2]); n[1] += (a[2] - b[2]) * (a[0] + b[0]); n[2] += (a[0] - b[0]) * (a[1] + b[1]);
    }
    return n;
  }

  /* ---------------- matrices 3x4 (fila mayor) ---------------- */
  function mI() { return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]; }
  function mMul(a, b) {
    return [
      a[0] * b[0] + a[1] * b[4] + a[2] * b[8], a[0] * b[1] + a[1] * b[5] + a[2] * b[9], a[0] * b[2] + a[1] * b[6] + a[2] * b[10], a[0] * b[3] + a[1] * b[7] + a[2] * b[11] + a[3],
      a[4] * b[0] + a[5] * b[4] + a[6] * b[8], a[4] * b[1] + a[5] * b[5] + a[6] * b[9], a[4] * b[2] + a[5] * b[6] + a[6] * b[10], a[4] * b[3] + a[5] * b[7] + a[6] * b[11] + a[7],
      a[8] * b[0] + a[9] * b[4] + a[10] * b[8], a[8] * b[1] + a[9] * b[5] + a[10] * b[9], a[8] * b[2] + a[9] * b[6] + a[10] * b[10], a[8] * b[3] + a[9] * b[7] + a[10] * b[11] + a[11]
    ];
  }
  /* T · Ry · Rx · Rz · S */
  function mTRS(p, r, s) {
    var cx = Math.cos(r[0]), sx = Math.sin(r[0]), cy = Math.cos(r[1]), sy = Math.sin(r[1]), cz = Math.cos(r[2]), sz = Math.sin(r[2]);
    var R = mMul([cy, 0, sy, 0, 0, 1, 0, 0, -sy, 0, cy, 0], mMul([1, 0, 0, 0, 0, cx, -sx, 0, 0, sx, cx, 0], [cz, -sz, 0, 0, sz, cz, 0, 0, 0, 0, 1, 0]));
    var S = typeof s === 'number' ? [s, s, s] : s;
    return [R[0] * S[0], R[1] * S[1], R[2] * S[2], p[0], R[4] * S[0], R[5] * S[1], R[6] * S[2], p[1], R[8] * S[0], R[9] * S[1], R[10] * S[2], p[2]];
  }
  function mAp(m, v) { return [m[0] * v[0] + m[1] * v[1] + m[2] * v[2] + m[3], m[4] * v[0] + m[5] * v[1] + m[6] * v[2] + m[7], m[8] * v[0] + m[9] * v[1] + m[10] * v[2] + m[11]]; }

  /* ---------------- objetos ---------------- */
  var UID = 0;
  function Obj(tipo, o) {
    o = o || {};
    this.tipo = tipo; this.uid = ++UID;
    this.id = o.id || null; this.nombre = o.nombre || null; this.selec = o.selec !== false;
    this.pos = (o.pos || [0, 0, 0]).slice(); this.rot = (o.rot || [0, 0, 0]).slice();
    this.esc = o.esc == null ? 1 : (typeof o.esc === 'number' ? o.esc : o.esc.slice());
    this.visible = o.visible !== false; this.hijos = []; this.padre = null;
    this.color = rgb(o.color || '#94A3B8'); this.alfa = o.alfa == null ? 1 : o.alfa;
    this.arista = o.arista ? rgb(o.arista) : null; this.doble = !!o.doble; this.capa = o.capa || 0;
    this.emite = o.emite || 0; this.plano = !!o.plano; this.sesgo = o.sesgo || 0;
    this.etiqueta = o.etiqueta || null; this.etqPos = o.etqPos || null; this.etqColor = o.etqColor ? rgb(o.etqColor) : null; this.etqTam = o.etqTam || 0; this.etqTexto = o.etqTexto || null;
    this.etqDy = o.etqDy == null ? -14 : o.etqDy; this.etqLado = o.etqLado || 0;
    this.verts = null; this.caras = null; this.ccolor = o.colores ? o.colores.map(function (c) { return c ? rgb(c) : null; }) : null;
    this.ctexto = o.textos || null; this.tColor = o.textoColor ? rgb(o.textoColor) : null; this.tAlto = o.textoAlto || 0;
    /* recorte: polígono (puntos del mundo, en el plano del texto) fuera del cual no se pinta el texto de las caras */
    this.recorte = o.recorte || null;
    this.datos = o.datos || null;
  }
  Obj.prototype.agrega = function () {
    for (var i = 0; i < arguments.length; i++) { var h = arguments[i]; if (!h) continue; if (Array.isArray(h)) { this.agrega.apply(this, h); continue; } h.padre = this; this.hijos.push(h); }
    return this;
  };
  Obj.prototype.cada = function (fn) { fn(this); this.hijos.forEach(function (h) { h.cada(fn); }); };
  function cajaLocal(vs) {
    var mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
    vs.forEach(function (v) { for (var k = 0; k < 3; k++) { if (v[k] < mn[k]) mn[k] = v[k]; if (v[k] > mx[k]) mx[k] = v[k]; } });
    return { mn: mn, mx: mx };
  }
  /* la normal de cada cara debe apuntar lejos del punto «interior» que da ref(centroCara, i) */
  function orienta(vs, cs, ref) {
    for (var i = 0; i < cs.length; i++) {
      var ps = cs[i].map(function (k) { return vs[k]; }), n = newell(ps), fc = centro(ps);
      if (pp(n, sub(fc, ref(fc, i))) < 0) cs[i].reverse();
    }
  }
  /* la normal de cada cara debe parecerse a la normal esperada ns[i] */
  function orientaN(vs, cs, ns) {
    for (var i = 0; i < cs.length; i++) {
      var n = newell(cs[i].map(function (k) { return vs[k]; }));
      if (pp(n, ns[i]) < 0) cs[i].reverse();
    }
  }
  function malla(vs, cs, o) {
    var m = new Obj('malla', o); m.verts = vs; m.caras = cs; m._bb = cajaLocal(vs);
    if (m.ctexto && !Array.isArray(m.ctexto)) m.ctexto = null;
    return m;
  }

  /* ---------------- primitivas ---------------- */
  /* Caja: caras en el orden +x, −x, +y, −y, +z, −z (para colores y textos por cara) */
  function caja(w, h, d, o) {
    var x = w / 2, y = h / 2, z = d / 2;
    var vs = [[-x, -y, -z], [x, -y, -z], [x, y, -z], [-x, y, -z], [-x, -y, z], [x, -y, z], [x, y, z], [-x, y, z]];
    var cs = [[1, 2, 6, 5], [0, 4, 7, 3], [3, 7, 6, 2], [0, 1, 5, 4], [4, 5, 6, 7], [0, 3, 2, 1]];
    orienta(vs, cs, function () { return [0, 0, 0]; });
    return malla(vs, cs, o);
  }
  /* Cilindro o tronco de cono (rt = radio superior; 0 = cono) */
  function cilindro(rb, rt, h, n, o) {
    o = o || {}; n = n || 24;
    var vs = [], cs = [], i, a, y0 = -h / 2, y1 = h / 2;
    for (i = 0; i < n; i++) { a = 2 * PI * i / n; vs.push([rb * Math.cos(a), y0, rb * Math.sin(a)]); }
    if (rt > 0) for (i = 0; i < n; i++) { a = 2 * PI * i / n; vs.push([rt * Math.cos(a), y1, rt * Math.sin(a)]); }
    else vs.push([0, y1, 0]);
    for (i = 0; i < n; i++) { var j = (i + 1) % n; cs.push(rt > 0 ? [i, j, n + j, n + i] : [i, j, n]); }
    if (!o.abierto) {
      var b = []; for (i = 0; i < n; i++) b.push(i); cs.push(b);
      if (rt > 0) { var t = []; for (i = 0; i < n; i++) t.push(n + i); cs.push(t); }
    }
    orienta(vs, cs, function (fc) { return o.abierto ? [0, fc[1], 0] : [0, 0, 0]; });
    if (o.abierto) o.doble = o.doble !== false;
    return malla(vs, cs, o);
  }
  function cono(r, h, n, o) { return cilindro(r, 0, h, n, o); }
  function esfera(r, nla, nlo, o) {
    nla = nla || 12; nlo = nlo || 18;
    var vs = [[0, r, 0]], cs = [], i, j, jj;
    for (i = 1; i < nla; i++) { var t = PI * i / nla; for (j = 0; j < nlo; j++) { var p = 2 * PI * j / nlo; vs.push([r * Math.sin(t) * Math.cos(p), r * Math.cos(t), r * Math.sin(t) * Math.sin(p)]); } }
    vs.push([0, -r, 0]); var S = vs.length - 1;
    for (j = 0; j < nlo; j++) { jj = (j + 1) % nlo; cs.push([0, 1 + jj, 1 + j]); }
    for (i = 0; i < nla - 2; i++) for (j = 0; j < nlo; j++) { jj = (j + 1) % nlo; var a = 1 + i * nlo; cs.push([a + j, a + jj, a + nlo + jj, a + nlo + j]); }
    var u = 1 + (nla - 2) * nlo; for (j = 0; j < nlo; j++) { jj = (j + 1) % nlo; cs.push([u + j, u + jj, S]); }
    orienta(vs, cs, function () { return [0, 0, 0]; });
    return malla(vs, cs, o);
  }
  function ordenaCiclo(vs, idx, eje) {
    var c = centro(idx.map(function (k) { return vs[k]; })), a = uni(eje);
    var u = uni(cruz(a, Math.abs(a[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0])), w = cruz(a, u);
    return idx.slice().sort(function (p, q) {
      var dp = sub(vs[p], c), dq = sub(vs[q], c);
      return Math.atan2(pp(dp, w), pp(dp, u)) - Math.atan2(pp(dq, w), pp(dq, u));
    });
  }
  /* Poliedros regulares: 'tetra', 'cubo', 'octa', 'icosa', 'dodeca' (dual del icosaedro) */
  function poliedro(tipo, r, o) {
    var f = (1 + Math.sqrt(5)) / 2, vs, cs = [], i, j, k;
    if (tipo === 'tetra') vs = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]];
    else if (tipo === 'cubo') { vs = []; for (i = 0; i < 8; i++) vs.push([i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1]); }
    else if (tipo === 'octa') vs = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
    else vs = [[0, 1, f], [0, -1, f], [0, 1, -f], [0, -1, -f], [1, f, 0], [-1, f, 0], [1, -f, 0], [-1, -f, 0], [f, 0, 1], [-f, 0, 1], [f, 0, -1], [-f, 0, -1]];
    if (tipo === 'cubo') {
      for (var ax = 0; ax < 3; ax++) [-1, 1].forEach(function (sg) {
        var idx = []; vs.forEach(function (v, q) { if (v[ax] === sg) idx.push(q); });
        var e = [0, 0, 0]; e[ax] = sg; cs.push(ordenaCiclo(vs, idx, e));
      });
    } else {
      var e2 = 1e9; for (i = 0; i < vs.length; i++) for (j = i + 1; j < vs.length; j++) e2 = Math.min(e2, pp(sub(vs[i], vs[j]), sub(vs[i], vs[j])));
      var ady = function (p, q) { return Math.abs(pp(sub(vs[p], vs[q]), sub(vs[p], vs[q])) - e2) < 1e-6; };
      for (i = 0; i < vs.length; i++) for (j = i + 1; j < vs.length; j++) if (ady(i, j)) for (k = j + 1; k < vs.length; k++) if (ady(i, k) && ady(j, k)) cs.push([i, j, k]);
      if (tipo === 'dodeca') {
        var cen = cs.map(function (c) { return centro(c.map(function (q) { return vs[q]; })); }), cs2 = [];
        vs.forEach(function (v, q) {
          var idx = []; cs.forEach(function (c, t) { if (c.indexOf(q) >= 0) idx.push(t); });
          cs2.push(ordenaCiclo(cen, idx, v));
        });
        vs = cen; cs = cs2;
      }
    }
    vs = vs.map(function (v) { var l = Math.sqrt(pp(v, v)); return [v[0] / l * r, v[1] / l * r, v[2] / l * r]; });
    orienta(vs, cs, function () { return [0, 0, 0]; });
    return malla(vs, cs, o);
  }
  /* Prisma: polígono [[x, z], …] extruido en y (admite polígonos cóncavos) */
  function prisma(pol, h, o) {
    var n = pol.length, A = 0, i;
    for (i = 0; i < n; i++) { var p = pol[i], q = pol[(i + 1) % n]; A += p[0] * q[1] - q[0] * p[1]; }
    if (A < 0) pol = pol.slice().reverse();
    var vs = [], cs = [], ns = [], y0 = -h / 2, y1 = h / 2;
    pol.forEach(function (p) { vs.push([p[0], y0, p[1]]); });
    pol.forEach(function (p) { vs.push([p[0], y1, p[1]]); });
    for (i = 0; i < n; i++) { var j = (i + 1) % n; cs.push([i, j, n + j, n + i]); ns.push([pol[j][1] - pol[i][1], 0, -(pol[j][0] - pol[i][0])]); }
    var b = [], t = []; for (i = 0; i < n; i++) { b.push(i); t.push(n + i); }
    cs.push(b); ns.push([0, -1, 0]); cs.push(t); ns.push([0, 1, 0]);
    orientaN(vs, cs, ns);
    return malla(vs, cs, o);
  }
  /* Sólido de revolución: perfil [[r, y], …] de abajo hacia arriba por fuera */
  function torno(pf, n, o) {
    n = n || 24;
    var vs = [], an = [], cs = [], ns = [], i, j;
    pf.forEach(function (p) {
      var idx = [];
      if (p[0] < 1e-9) { idx.push(vs.length); vs.push([0, p[1], 0]); }
      else for (j = 0; j < n; j++) { var a = 2 * PI * j / n; idx.push(vs.length); vs.push([p[0] * Math.cos(a), p[1], p[0] * Math.sin(a)]); }
      an.push(idx);
    });
    for (i = 0; i < pf.length - 1; i++) {
      var A = an[i], B = an[i + 1], nr = pf[i + 1][1] - pf[i][1], ny = -(pf[i + 1][0] - pf[i][0]);
      for (j = 0; j < n; j++) {
        var jj = (j + 1) % n, a = 2 * PI * (j + 0.5) / n, c = [];
        [A[A.length > 1 ? j : 0], A[A.length > 1 ? jj : 0], B[B.length > 1 ? jj : 0], B[B.length > 1 ? j : 0]].forEach(function (k) { if (c.indexOf(k) < 0) c.push(k); });
        if (c.length < 3) continue;
        cs.push(c); ns.push([nr * Math.cos(a), ny, nr * Math.sin(a)]);
      }
    }
    orientaN(vs, cs, ns);
    return malla(vs, cs, o);
  }
  function anillo(ri, re, h, n, o) { return torno([[ri, -h / 2], [re, -h / 2], [re, h / 2], [ri, h / 2], [ri, -h / 2]], n || 48, o); }
  function toro(R, r, nu, nv, o) {
    nu = nu || 28; nv = nv || 12;
    var vs = [], cs = [], i, j;
    for (i = 0; i < nu; i++) { var u = 2 * PI * i / nu; for (j = 0; j < nv; j++) { var v = 2 * PI * j / nv; vs.push([(R + r * Math.cos(v)) * Math.cos(u), r * Math.sin(v), (R + r * Math.cos(v)) * Math.sin(u)]); } }
    for (i = 0; i < nu; i++) for (j = 0; j < nv; j++) { var i2 = (i + 1) % nu, j2 = (j + 1) % nv; cs.push([i * nv + j, i2 * nv + j, i2 * nv + j2, i * nv + j2]); }
    orienta(vs, cs, function (fc) { var l = Math.sqrt(fc[0] * fc[0] + fc[2] * fc[2]) || 1; return [fc[0] / l * R, 0, fc[2] / l * R]; });
    return malla(vs, cs, o);
  }
  /* Plano horizontal (y = 0) de w × d, subdividido para ordenar bien la profundidad */
  function plano(w, d, o) {
    o = o || {}; var nx = o.nx || 1, nz = o.nz || 1, vs = [], cs = [], i, j;
    for (i = 0; i <= nx; i++) for (j = 0; j <= nz; j++) vs.push([-w / 2 + w * i / nx, 0, -d / 2 + d * j / nz]);
    for (i = 0; i < nx; i++) for (j = 0; j < nz; j++) { var a = i * (nz + 1) + j; cs.push([a, a + 1, a + nz + 2, a + nz + 1]); }
    orientaN(vs, cs, cs.map(function () { return [0, 1, 0]; }));
    if (o.doble == null) o.doble = true;
    return malla(vs, cs, o);
  }
  /* Tubo a lo largo de una polilínea (marcos por transporte paralelo) */
  function tubo(pts, r, n, o) {
    n = n || 8;
    var vs = [], cs = [], seg = [], N = pts.length, T = [], i, j;
    for (i = 0; i < N; i++) T.push(uni(sub(pts[Math.min(N - 1, i + 1)], pts[Math.max(0, i - 1)])));
    var nr = uni(cruz(T[0], Math.abs(T[0][1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]));
    for (i = 0; i < N; i++) {
      if (i > 0) nr = uni(sub(nr, por(T[i], pp(nr, T[i]))));
      var bn = cruz(T[i], nr);
      for (j = 0; j < n; j++) { var a = 2 * PI * j / n, c = Math.cos(a) * r, s = Math.sin(a) * r; vs.push([pts[i][0] + nr[0] * c + bn[0] * s, pts[i][1] + nr[1] * c + bn[1] * s, pts[i][2] + nr[2] * c + bn[2] * s]); }
    }
    for (i = 0; i < N - 1; i++) for (j = 0; j < n; j++) { var j2 = (j + 1) % n; cs.push([i * n + j, i * n + j2, (i + 1) * n + j2, (i + 1) * n + j]); seg.push(i); }
    orienta(vs, cs, function (fc, k) { return centro([pts[seg[k]], pts[seg[k] + 1]]); });
    return malla(vs, cs, o);
  }
  function linea(pts, o) { var l = new Obj('linea', o); l.pts = pts; l.ancho = (o && o.ancho) || 2; l.cerrada = !!(o && o.cerrada); l.guion = (o && o.guion) || null; l.flecha = !!(o && o.flecha); return l; }
  function punto(p, r, o) { var q = new Obj('punto', o); q.pos = p.slice(); q.radio = r; return q; }
  /* o.guia (opcional): centro de la pieza que nombra el rótulo cuando este va a un lado; se traza una línea guía desde el borde de una
     esfera de radio o.guiaR (en unidades del mundo) alrededor de ese centro hasta el rótulo */
  function etiqueta(p, txt, o) { var e = new Obj('etiqueta', o); e.pos = p.slice(); e.texto = txt; e.siempre = !!(o && o.siempre); e.fondo = o && o.fondo; e.guia = o && o.guia ? o.guia.slice() : null; e.guiaR = (o && o.guiaR) || 0; return e; }
  function grupo(hijos, o) { var g = new Obj('grupo', o); if (hijos) g.agrega(hijos); return g; }

  /* ---------------- escena ---------------- */
  function Escena(cv, o) {
    o = o || {};
    this.cv = cv; this.ctx = cv.getContext('2d'); this.o = o;
    this.raiz = new Obj('grupo', {});
    this.cam = { yaw: o.yaw != null ? o.yaw : 0.6, pitch: o.pitch != null ? o.pitch : 0.32, dist: o.dist || 8, zoom: 1, obj: (o.objetivo || [0, 0, 0]).slice(), fov: o.fov || 0.82, dy: o.subir || 0 };
    this.ini = JSON.parse(JSON.stringify(this.cam));
    this.pmin = o.pitchMin != null ? o.pitchMin : -0.35; this.pmax = o.pitchMax != null ? o.pitchMax : 1.35;
    this.zmin = o.zoomMin || 0.55; this.zmax = o.zoomMax || 2.6;
    this.luz = uni(o.luz || [-0.45, 0.85, 0.55]); this.amb = o.ambiente != null ? o.ambiente : 0.4;
    this.fondo = o.fondo || null; this.niebla = o.niebla || 0;
    this.giro = RM ? 0 : (o.autoGiro || 0); this.giroOn = !!this.giro; this.vel = [0, 0];
    this.sel = null; this.hover = null; this.alSel = o.alSeleccionar || null; this.atenua = o.atenua !== false;
    this._tw = []; this._cada = []; this._t = 0; this._raf = 0; this._tp = 0; this.vivo = true; this.visible = true; this._enVista = true; this._docVis = !document.hidden; this.W = 0; this.H = 0;
    this._poli = []; this._ids = [];
    if (!this.ctx) { this.vivo = false; return; }
    this._eventos();
  }
  var E = Escena.prototype;
  E.agrega = function () { this.raiz.agrega.apply(this.raiz, arguments); this._registra(); this.pide(); return this; };
  E._registra = function () { var ids = []; this.raiz.cada(function (x) { if (x.id && x.selec && ids.indexOf(x.id) < 0) ids.push(x.id); }); this._ids = ids; };
  E.objeto = function (id) { var r = null; this.raiz.cada(function (x) { if (!r && x.id === id) r = x; }); return r; };
  E.cada = function (fn) { this._cada.push(fn); if (RM) fn(0, 0); this.pide(); return this; };
  E.tam = function (w, h) {
    var d = dpr(); this.W = w; this.H = h;
    this.cv.width = Math.max(1, Math.round(w * d)); this.cv.height = Math.max(1, Math.round(h * d));
    this.cv.style.height = h + 'px'; this.pide();
  };
  E.pide = function () {
    if (this._raf || !this.vivo) return;
    var s = this; this._raf = requestAnimationFrame(function (t) { s._raf = 0; s._cuadro(t); });
  };
  E._cuadro = function (t) {
    /* se dibuja solo si la vista está activa (visible, la controla quien usa la escena), el lienzo está en pantalla y la pestaña se ve */
    if (!this.visible || !this._enVista || !this._docVis || !this.W || !this.H) { this._tp = 0; return; }
    var dt = this._tp ? Math.min(0.05, (t - this._tp) / 1000) : 1 / 60, act = false, s = this;
    this._tp = t;
    if (!this._arr) {
      if (Math.abs(this.vel[0]) > 2e-4 || Math.abs(this.vel[1]) > 2e-4) {
        this.cam.yaw += this.vel[0]; this.cam.pitch = lim(this.cam.pitch + this.vel[1], this.pmin, this.pmax);
        this.vel[0] *= 0.9; this.vel[1] *= 0.9; act = true;
      } else if (this.giro && this.giroOn) { this.cam.yaw += this.giro * dt; act = true; }
    }
    if (this._tw.length) {
      var ahora = performance.now();
      this._tw = this._tw.filter(function (w) {
        var u = lim((ahora - w.t0) / w.ms, 0, 1), e = w.ease ? w.ease(u) : (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
        w.props.forEach(function (p) {
          if (Array.isArray(p.a)) { for (var k = 0; k < p.a.length; k++) p.ob[p.k][k] = p.a[k] + (p.b[k] - p.a[k]) * e; }
          else p.ob[p.k] = p.a + (p.b - p.a) * e;
        });
        if (u >= 1) { if (w.fin) w.fin(); return false; }
        return true;
      });
      act = true;
    }
    if (this._cada.length && !RM) { this._t += dt; this._cada.forEach(function (fn) { fn(s._t, dt); }); act = true; }
    try { this.dibuja(); } catch (err) { this.vivo = false; if (window.console) console.error('motor3d:', err); return; }
    if (act || this._arr) this.pide(); else this._tp = 0;
  };
  /* Transición: anima(objeto, {pos:[…], rot:[…], esc:n, alfa:n}, ms, fin) — también sirve con this.cam */
  E.anima = function (ob, fin, ms, cb) {
    var props = [];
    Object.keys(fin).forEach(function (k) {
      var a = ob[k]; if (a == null) return;
      props.push({ ob: ob, k: k, a: Array.isArray(a) ? a.slice() : a, b: Array.isArray(fin[k]) ? fin[k].slice() : fin[k] });
    });
    this._tw = this._tw.filter(function (w) { return !(w.props.length && w.props[0].ob === ob && Object.keys(fin).indexOf(w.props[0].k) >= 0); });
    if (RM || !ms) { props.forEach(function (p) { if (Array.isArray(p.b)) p.ob[p.k] = p.b.slice(); else p.ob[p.k] = p.b; }); if (cb) cb(); this.pide(); return this; }
    this._tw.push({ props: props, t0: performance.now(), ms: ms, fin: cb }); this.pide(); return this;
  };
  E.gira = function (dy, dp) { this.anima(this.cam, { yaw: this.cam.yaw + dy, pitch: lim(this.cam.pitch + dp, this.pmin, this.pmax) }, 320); };
  E.acerca = function (k) { this.anima(this.cam, { zoom: lim(this.cam.zoom * k, this.zmin, this.zmax) }, 260); };
  E.reinicia = function () { var i = this.ini; this.vel = [0, 0]; this.anima(this.cam, { yaw: i.yaw, pitch: i.pitch, zoom: i.zoom, dist: i.dist, obj: i.obj, dy: i.dy }, 600); };
  E.camara = function (c, ms) { this.anima(this.cam, c, ms == null ? 700 : ms); };
  E.selecciona = function (id, externo) {
    if (id === this.sel) { this.pide(); return; }
    this.sel = id; this.pide();
    if (!externo && this.alSel) this.alSel(id);
  };
  E.siguiente = function (dir) {
    if (!this._ids.length) return;
    var i = this._ids.indexOf(this.sel), n = this._ids.length;
    this.selecciona(this._ids[((i < 0 ? (dir > 0 ? -1 : 0) : i) + dir + n) % n]);
  };
  function objetivo(x) { while (x) { if (x.id && x.selec) return x; x = x.padre; } return null; }

  E.dibuja = function () {
    var ctx = this.ctx, W = this.W, H = this.H, d = dpr(), cam = this.cam, s = this;
    ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, W, H);
    /* con la opción rotulosEvitanTexto, _textoCara anota la caja en pantalla de cada texto y los rótulos la esquivan */
    this._cajasTxt = this.o.rotulosEvitanTexto ? [] : null;
    if (this.fondo) { ctx.fillStyle = this.fondo; ctx.fillRect(0, 0, W, H); }
    var cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw), cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch), T = cam.obj, D = cam.dist;
    var f = Math.min(W, H * 1.25) * 0.5 / Math.tan(cam.fov / 2) * cam.zoom, ox = W / 2, oy = H / 2 + cam.dy * H;
    function rot(v) { var x1 = v[0] * cy - v[2] * sy, z1 = v[0] * sy + v[2] * cy; return [x1, v[1] * cp - z1 * sp, v[1] * sp + z1 * cp]; }
    function vis(v) { return rot([v[0] - T[0], v[1] - T[1], v[2] - T[2]]); }
    function pro(q) { var zc = D - q[2]; if (zc < 0.15) zc = 0.15; return [ox + f * q[0] / zc, oy - f * q[1] / zc, zc]; }
    var Lv = rot(this.luz), Uv = rot([0, 1, 0]), amb = this.amb, gris = [205, 210, 218];
    var items = [], etq = [], L = { m: [], l: [], p: [], e: [] };
    (function rec(o, M) {
      if (!o.visible) return;
      var Mw = mMul(M, mTRS(o.pos, o.rot, o.esc)); o._M = Mw;
      if (o.tipo === 'malla') L.m.push(o); else if (o.tipo === 'linea') L.l.push(o); else if (o.tipo === 'punto') L.p.push(o); else if (o.tipo === 'etiqueta') L.e.push(o);
      if (o.etiqueta && o.tipo !== 'etiqueta') L.e.push(o);
      for (var i = 0; i < o.hijos.length; i++) rec(o.hijos[i], Mw);
    })(this.raiz, mI());
    var hayId = this.sel != null;
    L.m.forEach(function (m) {
      var wv = m.verts.map(function (v) { return mAp(m._M, v); }), vv = wv.map(vis), pr = vv.map(pro);
      var ob = objetivo(m), esSel = !!(ob && s.sel === ob.id), esHov = !!(ob && s.hover === ob.id), dim = hayId && s.atenua && ob && !esSel;
      for (var k = 0; k < m.caras.length; k++) {
        var c = m.caras[k], ps = [], z = 0, i;
        for (i = 0; i < c.length; i++) { ps.push(vv[c[i]]); z += pr[c[i]][2]; }
        var n = newell(ps), ln = Math.sqrt(pp(n, n)); if (ln < 1e-12) continue; n = por(n, 1 / ln);
        var fr = pp(n, [-ps[0][0], -ps[0][1], D - ps[0][2]]) > 0;
        if (!fr && !m.doble) continue;
        var nn = fr ? n : por(n, -1);
        var kk = m.plano ? 1 : amb + 0.62 * Math.max(0, pp(nn, Lv)) + 0.2 * (pp(nn, Uv) * 0.5 + 0.5);
        kk += m.emite + (esSel ? 0.2 : 0) + (esHov ? 0.1 : 0);
        var base = (m.ccolor && m.ccolor[k]) || m.color, col = tono(base, kk);
        if (esSel) col = mezcla(col, [255, 204, 77], 0.3);
        if (dim) col = mezcla(col, gris, 0.5);
        if (s.niebla) col = mezcla(col, gris, lim((z / c.length - D * 0.7) / (D * 1.4), 0, 1) * s.niebla);
        var it = { t: 0, capa: m.capa, z: z / c.length - m.sesgo, p: c.map(function (q) { return pr[q]; }), col: col, a: m.alfa * (dim ? 0.92 : 1), m: m, ob: ob, sel: esSel };
        if (m.ctexto && m.ctexto[k] && fr) {
          var wps = c.map(function (q) { return wv[q]; }), wn = uni(newell(wps)), wc = centro(wps);
          var up = Math.abs(wn[1]) > 0.92 ? (wn[1] > 0 ? [0, 0, -1] : [0, 0, 1]) : uni(sub([0, 1, 0], por(wn, wn[1])));
          var rt = cruz(up, wn), bb = 1e9;
          for (i = 0; i < wps.length; i++) { var dd = sub(wps[i], wc); bb = Math.min(bb, Math.abs(pp(dd, rt)) || bb); }
          it.tx = { s: m.ctexto[k], c: wc, rt: rt, up: up, ancho: bb * 1.7, alto: m.tAlto || bb * 0.36, col: m.tColor || [255, 255, 255], rec: m.recorte };
        }
        items.push(it);
      }
    });
    L.l.forEach(function (l) {
      var ob = objetivo(l), esSel = !!(ob && s.sel === ob.id), dim = hayId && s.atenua && ob && !esSel;
      var q = l.pts.map(function (p) { return pro(vis(mAp(l._M, p))); }), nseg = l.cerrada ? q.length : q.length - 1;
      for (var i = 0; i < nseg; i++) {
        var a = q[i], b = q[(i + 1) % q.length];
        items.push({ t: 1, capa: l.capa, z: (a[2] + b[2]) / 2 - l.sesgo, a: a, b: b, col: dim ? mezcla(l.color, gris, 0.55) : l.color, al: l.alfa, w: l.ancho * (esSel ? 1.6 : 1), g: l.guion, fl: l.flecha && i === nseg - 1 });
      }
    });
    L.p.forEach(function (p) {
      var ob = objetivo(p), esSel = !!(ob && s.sel === ob.id), esHov = !!(ob && s.hover === ob.id), dim = hayId && s.atenua && ob && !esSel;
      var q = pro(vis(mAp(p._M, [0, 0, 0])));
      items.push({ t: 2, capa: p.capa, z: q[2] - p.sesgo, x: q[0], y: q[1], r: Math.max(1.5, f * p.radio / q[2]), col: dim ? mezcla(p.color, gris, 0.5) : p.color, a: p.alfa, ob: ob, sel: esSel, hov: esHov, em: p.emite });
    });
    items.sort(function (a, b) { return (a.capa - b.capa) || (b.z - a.z); });
    this._poli = [];
    for (var n = 0; n < items.length; n++) {
      var it = items[n];
      if (it.t === 0) {
        ctx.beginPath(); ctx.moveTo(it.p[0][0], it.p[0][1]);
        for (var j = 1; j < it.p.length; j++) ctx.lineTo(it.p[j][0], it.p[j][1]);
        ctx.closePath(); ctx.globalAlpha = it.a; ctx.fillStyle = css(it.col); ctx.fill();
        if (it.m.arista) { ctx.lineWidth = it.sel ? 1.6 : 1; ctx.strokeStyle = it.sel ? '#C9A227' : css(it.m.arista); ctx.stroke(); }
        else if (it.a >= 1) { ctx.lineWidth = 0.7; ctx.strokeStyle = ctx.fillStyle; ctx.stroke(); }
        ctx.globalAlpha = 1;
        if (it.tx) this._textoCara(it.tx, vis, pro);
        if (it.ob) this._poli.push({ p: it.p, ob: it.ob });
      } else if (it.t === 1) {
        ctx.beginPath(); ctx.moveTo(it.a[0], it.a[1]); ctx.lineTo(it.b[0], it.b[1]);
        ctx.globalAlpha = it.al; ctx.strokeStyle = css(it.col); ctx.lineWidth = it.w; ctx.lineCap = 'round';
        ctx.setLineDash(it.g || []); ctx.stroke(); ctx.setLineDash([]);
        if (it.fl) {
          var ang = Math.atan2(it.b[1] - it.a[1], it.b[0] - it.a[0]), tl = 6 + it.w * 2;
          ctx.beginPath(); ctx.moveTo(it.b[0], it.b[1]);
          ctx.lineTo(it.b[0] - tl * Math.cos(ang - 0.45), it.b[1] - tl * Math.sin(ang - 0.45));
          ctx.lineTo(it.b[0] - tl * Math.cos(ang + 0.45), it.b[1] - tl * Math.sin(ang + 0.45));
          ctx.closePath(); ctx.fillStyle = css(it.col); ctx.fill();
        }
        ctx.globalAlpha = 1;
      } else {
        var g = ctx.createRadialGradient(it.x - it.r * 0.35, it.y - it.r * 0.4, it.r * 0.1, it.x, it.y, it.r);
        var cl = tono(it.col, 1.25 + (it.em || 0) + (it.sel ? 0.2 : 0)), cs = tono(it.col, 0.62);
        g.addColorStop(0, css(cl)); g.addColorStop(1, css(cs));
        ctx.globalAlpha = it.a; ctx.beginPath(); ctx.arc(it.x, it.y, it.r, 0, 2 * PI); ctx.fillStyle = g; ctx.fill();
        if (it.sel || it.hov) { ctx.lineWidth = it.sel ? 2.5 : 1.5; ctx.strokeStyle = '#C9A227'; ctx.stroke(); }
        ctx.globalAlpha = 1;
        if (it.ob) this._poli.push({ c: [it.x, it.y, it.r], ob: it.ob });
      }
    }
    /* etiquetas flotantes: las más cercanas primero; se acomodan para no encimarse */
    L.e.forEach(function (o) {
      var ob = objetivo(o), lp = o.tipo === 'etiqueta' ? [0, 0, 0] : (o.etqPos || [(o._bb ? (o._bb.mn[0] + o._bb.mx[0]) / 2 : 0), (o._bb ? o._bb.mx[1] : 0), (o._bb ? (o._bb.mn[2] + o._bb.mx[2]) / 2 : 0)]);
      var q = pro(vis(mAp(o._M, lp))), gq = o.guia ? pro(vis(o.guia)) : null;
      etq.push({ x: q[0], y: q[1], z: q[2], s: o.tipo === 'etiqueta' ? o.texto : o.etiqueta, sel: !!(ob && s.sel === ob.id), siempre: o.siempre || (ob && s.sel === ob.id), col: o.etqColor || o.color, tam: o.etqTam || 12, fondo: o.fondo, tc: o.etqTexto, ob: ob, g: gq, gr: gq && o.guiaR ? f * o.guiaR / gq[2] : 0, dy: o.etqDy, lado: o.etqLado });
    });
    etq.sort(function (a, b) { return (b.sel - a.sel) || (a.z - b.z); });
    var puestos = this._cajasTxt ? this._cajasTxt.slice() : [];
    ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
    etq.forEach(function (e) {
      if (e.x < -40 || e.x > W + 40 || e.y < -20 || e.y > H + 20) return;
      ctx.font = (e.sel ? '700 ' : '600 ') + (e.sel ? e.tam + 1 : e.tam) + 'px system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif';
      /* dy: altura del rótulo respecto a su punto (−14 por omisión: arriba); lado: −1 o 1 lo pone a la izquierda o a la derecha del punto */
      var tw = ctx.measureText(e.s).width + 12, th = e.tam + 9, x = lim(e.x + e.lado * (tw / 2 + 5), tw / 2 + 2, W - tw / 2 - 2), y = e.y + e.dy, ok = false, t;
      /* con lado (−1 o 1), en cada altura se prueba primero ese lado y luego el contrario; sin lado, solo el centro (como antes) */
      var xsP = e.lado ? [x, lim(e.x - e.lado * (tw / 2 + 5), tw / 2 + 2, W - tw / 2 - 2)] : [x];
      for (t = 0; t < 5 && !ok; t++) {
        /* posiciones de prueba: en su lugar, un renglón arriba, uno abajo, dos arriba, dos abajo */
        var yy = lim(t === 0 ? y : y + (t % 2 ? -1 : 1) * Math.ceil(t / 2) * (th + 2), th / 2 + 1, H - th / 2 - 1);
        for (var li = 0; li < xsP.length && !ok; li++) {
          var r = [xsP[li] - tw / 2, yy - th / 2, tw, th];
          if (!puestos.some(function (p) { return r[0] < p[0] + p[2] && r[0] + r[2] > p[0] && r[1] < p[1] + p[3] && r[1] + r[3] > p[1]; })) { ok = true; y = yy; x = xsP[li]; puestos.push(r); }
        }
      }
      if (!ok && !e.siempre) return;
      /* con guía: línea del borde de la pieza al centro del rótulo (el rótulo, que se pinta después, tapa el tramo interior) */
      if (e.g) { var gx = x - e.g[0], gy = y - e.g[1], gl = Math.sqrt(gx * gx + gy * gy); if (gl > e.gr + 1) { ctx.beginPath(); ctx.moveTo(e.g[0] + gx / gl * e.gr, e.g[1] + gy / gl * e.gr); ctx.lineTo(x, y); ctx.strokeStyle = 'rgba(15,23,42,.55)'; ctx.lineWidth = 1.25; ctx.stroke(); } }
      else if (Math.abs(y - (e.y + e.dy)) > 2) { ctx.beginPath(); ctx.moveTo(e.x, e.y); ctx.lineTo(x, y + (e.dy > 0 ? -th / 2 : th / 2)); ctx.strokeStyle = 'rgba(15,23,42,.45)'; ctx.lineWidth = 1; ctx.stroke(); }
      ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x - tw / 2, y - th / 2, tw, th, th / 2); else ctx.rect(x - tw / 2, y - th / 2, tw, th);
      ctx.fillStyle = e.sel ? '#0F2C5C' : (e.fondo || 'rgba(255,255,255,.93)'); ctx.fill();
      ctx.lineWidth = e.sel ? 2 : 1; ctx.strokeStyle = e.sel ? '#C9A227' : css(e.col, 0.75); ctx.stroke();
      /* etqTexto: color del texto (p. ej., rojo para un resultado); por omisión, tinta oscura */
      ctx.fillStyle = e.sel ? '#FFFFFF' : (e.tc || '#0F172A'); ctx.fillText(e.s, x, y + 0.5);
      if (e.ob) s._poli.push({ r: [x - tw / 2, y - th / 2, tw, th], ob: e.ob });
    });
  };
  /* texto sobre una cara: transformación afín tangente a la cara en su centro */
  E._textoCara = function (tx, vis, pro) {
    var ctx = this.ctx, d = dpr(), k = tx.alto / 100;
    var P0 = pro(vis(tx.c)), Px = pro(vis(suma(tx.c, por(tx.rt, k)))), Py = pro(vis(suma(tx.c, por(tx.up, k))));
    var a = [Px[0] - P0[0], Px[1] - P0[1]], b = [Py[0] - P0[0], Py[1] - P0[1]];
    if (Math.abs(a[0] * b[1] - a[1] * b[0]) < 1e-9) return;
    ctx.save();
    if (tx.rec) { ctx.setTransform(d, 0, 0, d, 0, 0); ctx.beginPath(); tx.rec.forEach(function (p, i) { var q = pro(vis(p)); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.clip(); }
    ctx.setTransform(d * a[0], d * a[1], -d * b[0], -d * b[1], d * P0[0], d * P0[1]);
    ctx.font = '700 100px system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    var lineas = String(tx.s).split('\n'), mw = tx.ancho / k;
    ctx.fillStyle = css(tx.col);
    lineas.forEach(function (ln, i) { ctx.fillText(ln, 0, (i - (lineas.length - 1) / 2) * 118, mw); });
    if (this._cajasTxt) {
      /* caja del texto en pantalla: ancho medido y ±42 (letra de 100) por renglón alrededor del centro, con la misma transformación */
      var an = 0, hy = 42 + (lineas.length - 1) * 59, xs = [], ys = [];
      lineas.forEach(function (ln) { an = Math.max(an, Math.min(mw, ctx.measureText(ln).width)); });
      [[-an / 2, -hy], [an / 2, -hy], [an / 2, hy], [-an / 2, hy]].forEach(function (p) { xs.push(P0[0] + a[0] * p[0] - b[0] * p[1]); ys.push(P0[1] + a[1] * p[0] - b[1] * p[1]); });
      var x0 = Math.min.apply(null, xs), y0 = Math.min.apply(null, ys);
      this._cajasTxt.push([x0, y0, Math.max.apply(null, xs) - x0, Math.max.apply(null, ys) - y0]);
    }
    ctx.restore();
  };
  E._toca = function (x, y) {
    for (var i = this._poli.length - 1; i >= 0; i--) {
      var q = this._poli[i];
      if (q.r) { if (x >= q.r[0] && x <= q.r[0] + q.r[2] && y >= q.r[1] && y <= q.r[1] + q.r[3]) return q.ob; continue; }
      if (q.c) { if ((x - q.c[0]) * (x - q.c[0]) + (y - q.c[1]) * (y - q.c[1]) <= q.c[2] * q.c[2]) return q.ob; continue; }
      var p = q.p, dentro = false;
      for (var a = 0, b = p.length - 1; a < p.length; b = a++) if ((p[a][1] > y) !== (p[b][1] > y) && x < (p[b][0] - p[a][0]) * (y - p[a][1]) / (p[b][1] - p[a][1]) + p[a][0]) dentro = !dentro;
      if (dentro) return q.ob;
    }
    return null;
  };
  E._eventos = function () {
    var s = this, cv = this.cv, hp = 0;
    cv.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      s._arr = { x: e.clientX, y: e.clientY, id: e.pointerId, mov: 0 }; s.vel = [0, 0];
      try { cv.setPointerCapture(e.pointerId); } catch (x) { /* sin captura */ }
    });
    cv.addEventListener('pointermove', function (e) {
      var a = s._arr;
      if (a && a.id === e.pointerId) {
        var dx = e.clientX - a.x, dy = e.clientY - a.y; a.x = e.clientX; a.y = e.clientY; a.mov += Math.abs(dx) + Math.abs(dy);
        if (a.mov > 4) { if (s.giroOn) s.pausaGiro(); s.cam.yaw += dx * 0.01; s.cam.pitch = lim(s.cam.pitch + dy * 0.008, s.pmin, s.pmax); s.vel = [dx * 0.01, dy * 0.008]; s.pide(); }
      } else if (e.pointerType === 'mouse' && !hp) {
        hp = requestAnimationFrame(function () {
          hp = 0; var r = cv.getBoundingClientRect(), ob = s._toca(e.clientX - r.left, e.clientY - r.top), id = ob ? ob.id : null;
          cv.style.cursor = id ? 'pointer' : 'grab'; if (id !== s.hover) { s.hover = id; s.pide(); }
        });
      }
    });
    function fin(e) {
      var a = s._arr; s._arr = null;
      if (a && a.mov <= 4 && e.type === 'pointerup') { var r = cv.getBoundingClientRect(), ob = s._toca(e.clientX - r.left, e.clientY - r.top); s.selecciona(ob ? ob.id : null); }
      s.pide();
    }
    cv.addEventListener('pointerup', fin); cv.addEventListener('pointercancel', function () { s._arr = null; s.vel = [0, 0]; });
    cv.addEventListener('pointerleave', function () { if (s.hover) { s.hover = null; s.pide(); } });
    cv.addEventListener('wheel', function (e) { if (!e.ctrlKey) return; e.preventDefault(); s.acerca(e.deltaY < 0 ? 1.1 : 1 / 1.1); }, { passive: false });
    cv.addEventListener('keydown', function (e) {
      var k = e.key, h = true;
      if (k === 'ArrowLeft') s.gira(-0.25, 0); else if (k === 'ArrowRight') s.gira(0.25, 0);
      else if (k === 'ArrowUp') s.gira(0, 0.15); else if (k === 'ArrowDown') s.gira(0, -0.15);
      else if (k === '+' || k === '=') s.acerca(1.15); else if (k === '-' || k === '_') s.acerca(1 / 1.15);
      else if (k === 'Home' || k === '0') s.reinicia();
      else if (k === 'Enter' || k === ' ') s.siguiente(e.shiftKey ? -1 : 1);
      else if (k === 'Escape') s.selecciona(null);
      else h = false;
      if (h) { e.preventDefault(); if (s.giroOn) s.pausaGiro(); }
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { es.forEach(function (x) { s._enVista = x.isIntersecting; if (s._enVista) s.pide(); }); }, { rootMargin: '80px' }).observe(cv);
    }
    document.addEventListener('visibilitychange', function () { s._docVis = !document.hidden; if (s._docVis) s.pide(); });
  };
  E.pausaGiro = function () { this.giroOn = false; if (this.alGiro) this.alGiro(false); };
  E.alternaGiro = function () { if (RM) return false; if (!this.giro) this.giro = 0.25; this.giroOn = !this.giroOn; this.pide(); if (this.alGiro) this.alGiro(this.giroOn); return this.giroOn; };
  E.destruye = function () { this.vivo = false; if (this._raf) cancelAnimationFrame(this._raf); };

  /* ---------------- visor: lienzo + controles accesibles ---------------- */
  var BOT = [
    ['izq', '⟲', 'Girar a la izquierda'], ['der', '⟳', 'Girar a la derecha'], ['arr', '▲', 'Ver desde más arriba'], ['aba', '▼', 'Ver desde más abajo'],
    ['mas', '+', 'Acercar'], ['men', '−', 'Alejar'], ['ini', '◎', 'Volver a la vista inicial'], ['giro', '↻', 'Giro automático'], ['pant', '⤢', 'Pantalla completa']
  ];
  function visor(cont, o) {
    o = o || {};
    var w = document.createElement('div'); w.className = 'm3d';
    w.innerHTML = '<div class="m3d__marco"><canvas class="m3d__cv" tabindex="0" data-texto-min="12"></canvas></div>' +
      '<div class="m3d__ctl" role="toolbar" aria-label="Controles de la vista 3D">' +
      BOT.map(function (b) { return '<button type="button" class="m3d__b" data-a="' + b[0] + '" aria-label="' + b[2] + '" title="' + b[2] + '"' + (b[0] === 'giro' ? ' aria-pressed="false"' : '') + '><span aria-hidden="true">' + b[1] + '</span></button>'; }).join('') +
      '</div><p class="m3d__ayuda"><span class="m3d__raton">Arrastra para girar · haz clic en una pieza · teclado: flechas, + y −, Intro</span><span class="m3d__tactil">Desliza de lado para girar · toca una pieza · usa ▲ ▼ para inclinar</span></p>' +
      '<p class="visually-hidden m3d__vivo" aria-live="polite"></p>';
    cont.appendChild(w);
    var cv = w.querySelector('canvas');
    cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', o.desc || 'Modelo 3D interactivo');
    if (!cv.getContext || !cv.getContext('2d')) { w.innerHTML = '<p class="m3d__sin">Tu navegador no puede dibujar la vista 3D; usa la vista 2D.</p>'; return null; }
    var esc = new Escena(cv, o), pant = o.pantallaDe || w, maxi = false;
    var bGiro = w.querySelector('[data-a="giro"]');
    esc.alGiro = function (on) { bGiro.setAttribute('aria-pressed', on ? 'true' : 'false'); };
    esc.alGiro(esc.giroOn); if (RM) { bGiro.disabled = true; bGiro.title = 'Desactivado: tu sistema pide reducir el movimiento'; }
    w.querySelector('.m3d__ctl').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var a = b.getAttribute('data-a');
      if (a !== 'giro' && a !== 'pant' && esc.giroOn) esc.pausaGiro();
      if (a === 'izq') esc.gira(-0.4, 0); else if (a === 'der') esc.gira(0.4, 0);
      else if (a === 'arr') esc.gira(0, 0.18); else if (a === 'aba') esc.gira(0, -0.18);
      else if (a === 'mas') esc.acerca(1.2); else if (a === 'men') esc.acerca(1 / 1.2);
      else if (a === 'ini') esc.reinicia(); else if (a === 'giro') esc.alternaGiro();
      else if (a === 'pant') completa();
    });
    function completa() {
      if (document.fullscreenElement) { document.exitFullscreen(); return; }
      if (maxi) { maxi = false; pant.classList.remove('m3d--max'); document.documentElement.classList.remove('m3d-bloqueo'); medir(); return; }
      if (pant.requestFullscreen && !/iPhone|iPad|iPod/.test(navigator.userAgent)) pant.requestFullscreen().catch(function () { css(); });
      else css();
      function css() { maxi = true; pant.classList.add('m3d--max'); document.documentElement.classList.add('m3d-bloqueo'); medir(); }
    }
    document.addEventListener('fullscreenchange', function () { pant.classList.toggle('m3d--pc', document.fullscreenElement === pant); setTimeout(medir, 60); });
    document.addEventListener('keydown', function (e) { if (maxi && e.key === 'Escape') completa(); });
    function medir() {
      var marco = w.querySelector('.m3d__marco'), ancho = marco.clientWidth; if (!ancho) return;
      var lleno = maxi || document.fullscreenElement === pant, alto;
      if (lleno) { var resto = pant.getBoundingClientRect().height - marco.getBoundingClientRect().height; alto = Math.max(220, window.innerHeight - Math.max(0, resto) - 24); alto = Math.min(alto, window.innerHeight - 90); }
      else { var asp = ancho < 576 ? (o.aspectoMovil || 0.95) : ancho < 992 ? (o.aspectoTableta || 0.72) : (o.aspecto || 0.6); alto = Math.round(Math.min(ancho * asp, Math.max(300, window.innerHeight * 0.72))); }
      if (Math.abs(alto - esc.H) > 1 || Math.abs(ancho - esc.W) > 1) esc.tam(ancho, Math.round(alto));
    }
    if (window.ResizeObserver) new ResizeObserver(function () { medir(); }).observe(w.querySelector('.m3d__marco'));
    window.addEventListener('resize', medir); medir();
    var vivo = w.querySelector('.m3d__vivo'), alSel = esc.alSel;
    esc.alSel = function (id) { if (alSel) alSel(id); };
    esc.anuncia = function (t) { vivo.textContent = t; };
    esc.medir = medir; esc.envoltura = w;
    return esc;
  }

  window.M3D = {
    escena: function (cv, o) { return new Escena(cv, o); }, visor: visor, RM: RM,
    caja: caja, cilindro: cilindro, cono: cono, esfera: esfera, poliedro: poliedro, prisma: prisma, torno: torno, anillo: anillo, toro: toro,
    plano: plano, tubo: tubo, linea: linea, punto: punto, etiqueta: etiqueta, grupo: grupo,
    color: { rgb: rgb, css: css, mezcla: mezcla }, v: { sub: sub, suma: suma, por: por, pp: pp, cruz: cruz, uni: uni }
  };
})();
