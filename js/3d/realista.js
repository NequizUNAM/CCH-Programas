/* ==========================================================================
   REAL · estilo 3D realista de Cibernética I (G55, 2026-12-27)
   Petición del autor: «todos los diseños 3D de Cibernética I fondo blanco todo
   pero más realista» y «Realízalos hiper realistas», tomando de referencia sus
   exploradores de componentes de PC y de protoboard.

   · No se descarga al abrir la página: c3d.js lo pide junto con three.js
     (C3D.carga) solo en páginas de Cibernética I y solo cuando alguien elige 3D
     (o en los anexos 3D por naturaleza). No trae bibliotecas ni texturas: todo
     se genera aquí (luz de estudio, serigrafía y rótulos en lienzos 2D).
   · REAL.estudio(T, renderizador, escena): mapeo de tonos ACES, sombras suaves y
     un entorno de estudio blanco (cajas de luz) para que los metales, el plástico
     y la resina reflejen como en una foto. El fondo sigue blanco.
   · Materiales con nombre (REAL.mat): ABS de protoboard, resina negra de los
     circuitos integrados, patas estañadas, bronce fosforado de las tiras, oro,
     cobre, cerámica de resistencias, PVC de cables…
   · Piezas (todas con el eje Y hacia arriba y 1 unidad = 2.54 mm, la separación
     entre orificios): REAL.dip (circuito integrado DIP con serigrafía, muesca y
     patas dobladas), REAL.resistencia (cuerpo de perfil real y franjas), REAL.led
     (cápsula de 5 mm con reborde y patas), REAL.puente (cable con puntas
     metálicas), REAL.serigrafia (textura de la protoboard con letras, números y
     rieles rojo y azul).
   ========================================================================== */
(function (raiz) {
  'use strict';
  if (raiz.REAL) return;
  var REAL = {}, ENV = typeof WeakMap === 'function' ? new WeakMap() : null, MAT = {};

  /* lienzo 2D y textura: se pueden sustituir (pruebas sin navegador) */
  REAL.lienzo = function (w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  REAL.textura = function (T, cv) { var t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };

  /* ---------------- luz de estudio ---------------- */
  function entorno(T, R) {
    if (ENV && ENV.has(R)) return ENV.get(R);
    var e = new T.Scene(), basico = function (c, k) { var m = new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k || 1), side: T.BackSide }); m.toneMapped = false; return m; };
    /* cuarto claro con piso gris: el horizonte da el reflejo largo de los metales */
    var cuarto = new T.Mesh(new T.BoxGeometry(24, 14, 24), basico('#E9EDF2', 0.9)); cuarto.position.y = 5; e.add(cuarto);
    var piso = new T.Mesh(new T.PlaneGeometry(24, 24), basico('#9AA3AE', 0.55)); piso.rotation.x = -Math.PI / 2; piso.position.y = -1.9; e.add(piso);
    /* cajas de luz: cenital grande, principal a la izquierda, de relleno a la derecha y contraluz frío */
    [[0, 11.5, 0, 12, 8, 0, 5.5], [-11.5, 5, 4, 7, 6, 1, 3.6], [11.5, 4, 2, 5, 4, 1, 1.6], [0, 5, -11.5, 10, 4, 2, 2.2]].forEach(function (q) {
      var m = new T.MeshBasicMaterial({ color: new T.Color(q[6] > 2.5 ? '#FFFFFF' : '#EAF2FF').multiplyScalar(q[6]), side: T.DoubleSide }); m.toneMapped = false;
      var p = new T.Mesh(new T.PlaneGeometry(q[3], q[4]), m); p.position.set(q[0], q[1], q[2]);
      if (q[5] === 0) p.rotation.x = Math.PI / 2; else if (q[5] === 1) p.rotation.y = Math.PI / 2; else p.rotation.y = 0;
      e.add(p);
    });
    var pm = new T.PMREMGenerator(R), tx = null;
    try { tx = pm.fromScene(e, 0.035).texture; } catch (x) { tx = null; }
    pm.dispose(); e.traverse(function (o) { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
    if (ENV) ENV.set(R, tx);
    return tx;
  }
  /* o: {exposicion, sombras (false para no tocar las sombras), entorno (intensidad, por omisión 1)} */
  REAL.estudio = function (T, R, escena, o) {
    o = o || {};
    R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = o.exposicion || 0.95;
    if (o.sombras !== false) { R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; }
    var tx = entorno(T, R);
    if (escena && tx) { escena.environment = tx; if ('environmentIntensity' in escena) escena.environmentIntensity = o.entorno == null ? 1 : o.entorno; }
    return tx;
  };
  /* luces de apoyo para un visor sin luces propias: clave cálida con sombra suave, relleno y contraluz */
  REAL.luces = function (T, escena, tam, o) {
    o = o || {}; var d = tam || 20, g = new T.Group();
    var h = new T.HemisphereLight(0xffffff, 0xC9D2DD, o.cielo == null ? 0.55 : o.cielo); g.add(h);
    var k = new T.DirectionalLight(0xFFF6EC, o.clave == null ? 2.2 : o.clave); k.position.set(-0.55 * d, 1.1 * d, 0.75 * d); k.castShadow = true;
    var sc = k.shadow.camera; sc.left = -d; sc.right = d; sc.top = d; sc.bottom = -d; sc.near = 0.1 * d; sc.far = 4 * d; k.shadow.mapSize.set(2048, 2048); k.shadow.bias = -0.0004; k.shadow.normalBias = 0.02; k.shadow.radius = 4;
    g.add(k); g.add(k.target);
    var r = new T.DirectionalLight(0xDCEBFF, o.contra == null ? 0.7 : o.contra); r.position.set(0.6 * d, 0.5 * d, -0.9 * d); g.add(r);
    escena.add(g); return { grupo: g, clave: k, contra: r, cielo: h };
  };
  /* piso blanco que solo recibe la sombra (el fondo sigue blanco) */
  REAL.sombra = function (T, escena, tam, y, op) {
    var p = new T.Mesh(new T.PlaneGeometry(tam, tam), new T.ShadowMaterial({ opacity: op == null ? 0.2 : op }));
    p.rotation.x = -Math.PI / 2; p.position.y = y || 0; p.receiveShadow = true; escena.add(p); return p;
  };

  /* ---------------- materiales ---------------- */
  var DEF = {
    abs: { color: '#F4F2ED', roughness: 0.62, metalness: 0 },              /* plástico de la protoboard */
    absLado: { color: '#E9E6DE', roughness: 0.7, metalness: 0 },
    resina: { color: '#15171B', roughness: 0.5, metalness: 0, envMapIntensity: 0.45, fisico: { clearcoat: 0.2, clearcoatRoughness: 0.6 } },
    resinaMate: { color: '#0D0F12', roughness: 0.75, metalness: 0, envMapIntensity: 0.4 },
    estano: { color: '#DDE2E8', roughness: 0.26, metalness: 0.92 },        /* patas estañadas */
    acero: { color: '#B9C1CB', roughness: 0.32, metalness: 0.9 },
    bronce: { color: '#D2B07A', roughness: 0.32, metalness: 0.9 },         /* tiras de bronce fosforado */
    oro: { color: '#F0C25A', roughness: 0.22, metalness: 1 },
    cobre: { color: '#D2833F', roughness: 0.3, metalness: 0.95 },
    silicio: { color: '#3E4C66', roughness: 0.18, metalness: 0.6 },
    ceramica: { color: '#E0BE8C', roughness: 0.58, metalness: 0, fisico: { clearcoat: 0.35, clearcoatRoughness: 0.4 } },
    tinta: { color: '#C6CBD2', roughness: 0.8, metalness: 0 },
    agujero: { color: '#2B3038', roughness: 0.9, metalness: 0 }
  };
  REAL.mat = function (T, n, extra) {
    var k = n + (extra ? JSON.stringify(extra) : ''); if (MAT[k] && MAT[k].__T === T) return MAT[k];
    var d = DEF[n] || { color: n, roughness: 0.5, metalness: 0 }, o = { color: d.color, roughness: d.roughness, metalness: d.metalness }; if (d.envMapIntensity != null) o.envMapIntensity = d.envMapIntensity;
    var f = d.fisico, m;
    if (extra) for (var e in extra) if (e !== 'fisico') o[e] = extra[e];
    if (f || (extra && extra.fisico)) { var q = Object.assign({}, f || {}, (extra && extra.fisico) || {}); for (var z in q) o[z] = q[z]; m = new T.MeshPhysicalMaterial(o); }
    else m = new T.MeshStandardMaterial(o);
    m.__T = T; MAT[k] = m; return m;
  };
  /* PVC de cables y plástico de color */
  REAL.plastico = function (T, c, o) { o = o || {}; return new T.MeshPhysicalMaterial({ color: c, roughness: o.r == null ? 0.42 : o.r, metalness: 0, clearcoat: o.cc == null ? 0.3 : o.cc, clearcoatRoughness: 0.35 }); };

  function sombras(g) { g.traverse(function (o) { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; }
  REAL.sombras = sombras;

  /* ---------------- rótulos impresos ---------------- */
  /* lienzo con texto: líneas [[texto, tamaño relativo]], tinta y fondo transparentes */
  function rotulo(T, lineas, o) {
    o = o || {}; var q = 6, w = Math.round((o.w || 256) * q / 2), h = Math.round((o.h || 64) * q / 2), cv = REAL.lienzo(w, h); if (!cv) return null;
    var x = cv.getContext('2d'); if (!x) return null;
    x.clearRect(0, 0, w, h); x.fillStyle = o.tinta || '#C3C9D1'; x.textAlign = o.ancla || 'center'; x.textBaseline = 'middle';
    var tot = lineas.reduce(function (s, l) { return s + l[1]; }, 0), y = (h - tot * h * 0.78) / 2;
    lineas.forEach(function (l) { var fs = l[1] * h * 0.78; x.font = (l[2] || '600') + ' ' + Math.round(fs * 0.86) + 'px "Segoe UI", Roboto, Arial, sans-serif'; x.fillText(l[0], o.ancla === 'left' ? w * 0.04 : w / 2, y + fs / 2); y += fs; });
    return REAL.textura(T, cv);
  }
  REAL.rotulo = rotulo;

  /* ---------------- circuito integrado DIP ----------------
     o: {n: patas (14), nombre: 'SN74LS08N', linea2: '…', patas: color por pata (fn p → material o null)}
     Origen: centro del encapsulado al ras de la protoboard (y = 0). Pata 1 en (−x, +z); muesca en −x.
     Devuelve {g, pin(p) → [x, z], cuerpo, alto} */
  REAL.dip = function (T, o) {
    o = o || {}; var n = o.n || 14, m = n / 2, L = m + 0.4, A = 2.5, H = 1.3, sep = 0.2, g = new T.Group(), res = REAL.mat(T, 'resina'), i;
    /* cuerpo con aristas redondeadas */
    var sh = new T.Shape(), r = 0.12, x0 = -L / 2, z0 = -A / 2;
    sh.moveTo(x0 + r, z0); sh.lineTo(-x0 - r, z0); sh.quadraticCurveTo(-x0, z0, -x0, z0 + r); sh.lineTo(-x0, -z0 - r); sh.quadraticCurveTo(-x0, -z0, -x0 - r, -z0);
    sh.lineTo(x0 + r, -z0); sh.quadraticCurveTo(x0, -z0, x0, -z0 - r); sh.lineTo(x0, z0 + r); sh.quadraticCurveTo(x0, z0, x0 + r, z0);
    var bv = 0.08, ge = new T.ExtrudeGeometry(sh, { depth: H - 2 * bv, bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelOffset: -bv, bevelSegments: 3, curveSegments: 6 });
    ge.rotateX(-Math.PI / 2); ge.translate(0, sep + bv, 0);
    var cuerpo = new T.Mesh(ge, res); g.add(cuerpo);
    /* línea de partición del molde */
    var lp = new T.Mesh(new T.BoxGeometry(L + 0.01, 0.05, A + 0.01), REAL.mat(T, 'resinaMate')); lp.position.y = sep + H * 0.5; g.add(lp);
    /* muesca y marca de la pata 1 */
    var mu = new T.Mesh(new T.CylinderGeometry(0.34, 0.34, 0.02, 32, 1, false, 0, Math.PI), REAL.mat(T, 'resinaMate')); mu.position.set(x0 + 0.03, sep + H + 0.003, 0); g.add(mu);
    var pt = new T.Mesh(new T.CylinderGeometry(0.17, 0.17, 0.02, 24), REAL.mat(T, 'resinaMate')); pt.position.set(x0 + 0.55, sep + H + 0.002, A / 2 - 0.5); g.add(pt);
    [[-x0 - 1.1, -0.45]].forEach(function (q) { var e = new T.Mesh(new T.CylinderGeometry(0.28, 0.28, 0.012, 28), REAL.mat(T, 'resinaMate', { roughness: 0.85 })); e.position.set(q[0], sep + H + 0.004, q[1]); g.add(e); });
    /* serigrafía */
    var tx = o.nombre ? rotulo(T, [[o.nombre, 0.58, '700'], [o.linea2 || '', 0.42, '500']], { w: 300, h: 80 }) : null;
    if (tx) { var et = new T.Mesh(new T.PlaneGeometry(L * 0.72, A * 0.62), new T.MeshStandardMaterial({ map: tx, transparent: true, roughness: 0.85, metalness: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); et.rotation.x = -Math.PI / 2; et.position.set(0.25, sep + H + 0.006, 0.05); g.add(et); }
    /* patas: hombro ancho que sale del costado y baja angosta hasta el orificio */
    var pin = function (p) { return p <= m ? [-(m - 1) / 2 + p - 1, 1.5] : [-(m - 1) / 2 + (n - p), -1.5]; };
    for (var p = 1; p <= n; p++) {
      var q = pin(p), s = q[1] > 0 ? 1 : -1, mt = (o.patas && o.patas(p)) || REAL.mat(T, 'estano'), pg = new T.Group();
      var hd = o.hombro ? 0.5 : 0.32, hom = new T.Mesh(new T.BoxGeometry(0.6, 0.1, hd), mt); hom.position.set(0, sep + 0.55, s * (A / 2 + hd / 2)); pg.add(hom);
      var anc = new T.Mesh(new T.BoxGeometry(0.6, 0.42, 0.1), mt); anc.position.set(0, sep + 0.24, s * 1.5); pg.add(anc);
      var pun = new T.Mesh(new T.BoxGeometry(0.2, 1.25, 0.1), mt); pun.position.set(0, sep - 0.6, s * 1.5); pg.add(pun);
      pg.position.x = q[0]; pg.userData.pata = p; g.add(pg);
      if (o.alPin) o.alPin(pg, p);
    }
    sombras(g);
    return { g: g, pin: pin, cuerpo: cuerpo, alto: sep + H, largo: L, ancho: A };
  };

  /* ---------------- resistencia de película (perfil real) ----------------
     Entre (x1, z) y (x2, z), cuerpo a la altura y. bandas: colores [d1, d2, mult, tolerancia] */
  REAL.resistencia = function (T, x1, x2, z, y, bandas) {
    var g = new T.Group(), L = x2 - x1, cx = (x1 + x2) / 2, mt = REAL.mat(T, 'estano'), c = REAL.mat(T, 'ceramica');
    var pr = [], Lc = 2.5, i;
    [[0, 0.06], [0.04, 0.3], [0.12, 0.47], [0.33, 0.5], [0.52, 0.42], [0.7, 0.4]].forEach(function (q) { pr.push(new T.Vector2(q[1], q[0])); });
    for (i = pr.length - 1; i >= 0; i--) pr.push(new T.Vector2(pr[i].x, Lc - pr[i].y));
    var cu = new T.Mesh(new T.LatheGeometry(pr, 40), c); cu.rotation.z = -Math.PI / 2; cu.position.set(cx - Lc / 2, y, z); g.add(cu);
    var radio = function (t) { var u = t < Lc / 2 ? t : Lc - t, a = pr[0]; for (var k = 1; k < 6; k++) { var b = pr[k]; if (u <= b.y) return a.x + (b.x - a.x) * (u - a.y) / (b.y - a.y || 1); a = b; } return 0.4; };
    (bandas || []).forEach(function (col, k) {
      var t = [0.42, 0.78, 1.12, 2.05][k], rr = radio(t) + 0.012;
      var b = new T.Mesh(new T.CylinderGeometry(rr, rr, k === 3 ? 0.2 : 0.17, 40, 1, true), col === 'oro' ? REAL.mat(T, 'oro', { roughness: 0.35 }) : REAL.plastico(T, col, { r: 0.55, cc: 0.35 }));
      b.rotation.z = Math.PI / 2; b.position.set(cx - Lc / 2 + t, y, z); g.add(b);
    });
    var curva = new T.CatmullRomCurve3([new T.Vector3(x1, -0.5, z), new T.Vector3(x1, y - 0.35, z), new T.Vector3(x1 + 0.25, y, z), new T.Vector3(cx - Lc / 2 + 0.05, y, z)], false, 'centripetal');
    g.add(new T.Mesh(new T.TubeGeometry(curva, 24, 0.06, 8, false), mt));
    var curva2 = new T.CatmullRomCurve3([new T.Vector3(cx + Lc / 2 - 0.05, y, z), new T.Vector3(x2 - 0.25, y, z), new T.Vector3(x2, y - 0.35, z), new T.Vector3(x2, -0.5, z)], false, 'centripetal');
    g.add(new T.Mesh(new T.TubeGeometry(curva2, 24, 0.06, 8, false), mt));
    return sombras(g);
  };

  /* ---------------- LED de 5 mm ----------------
     Patas en (xa, z) ánodo y (xk, z) cátodo; cápsula a la altura y. Devuelve {g, m (material de la cápsula), chip} */
  REAL.led = function (T, xa, xk, z, y, col) {
    var g = new T.Group(), cx = (xa + xk) / 2, mt = REAL.mat(T, 'estano');
    var m = new T.MeshPhysicalMaterial({ color: col, emissive: col, emissiveIntensity: 0, roughness: 0.08, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05, transparent: true, opacity: 0.72, ior: 1.5, depthWrite: false });
    var pr = [[0, 0], [1.15, 0], [1.15, 0.22], [0.98, 0.26], [0.98, 1.62]]; for (var i = 1; i <= 10; i++) { var a = i / 10 * Math.PI / 2; pr.push([0.98 * Math.cos(a), 1.62 + 0.98 * Math.sin(a)]); }
    var lente = new T.Mesh(new T.LatheGeometry(pr.map(function (q) { return new T.Vector2(q[0], q[1]); }), 48), m); lente.position.set(cx, y, z); lente.renderOrder = 2; g.add(lente);
    /* lado plano del cátodo */
    var pl = new T.Mesh(new T.BoxGeometry(0.06, 0.22, 1.2), m); pl.position.set(cx + 1.12, y + 0.11, z); g.add(pl);
    /* yunque y poste dentro de la cápsula */
    var yun = new T.Mesh(new T.BoxGeometry(0.5, 0.7, 0.16), mt); yun.position.set(cx + 0.38, y + 0.85, z); g.add(yun);
    var pos = new T.Mesh(new T.BoxGeometry(0.16, 0.95, 0.16), mt); pos.position.set(cx - 0.38, y + 0.7, z); g.add(pos);
    var chip = new T.Mesh(new T.BoxGeometry(0.22, 0.1, 0.22), new T.MeshStandardMaterial({ color: '#F8FAFC', emissive: col, emissiveIntensity: 0, roughness: 0.3 })); chip.position.set(cx + 0.38, y + 1.25, z); g.add(chip);
    function pata(x0, xc) { var c = new T.CatmullRomCurve3([new T.Vector3(x0, -0.5, z), new T.Vector3(x0, y * 0.45, z), new T.Vector3(xc, y * 0.75, z), new T.Vector3(xc, y + 0.4, z)], false, 'centripetal'); g.add(new T.Mesh(new T.TubeGeometry(c, 24, 0.07, 8, false), mt)); }
    pata(xa, cx - 0.38); pata(xk, cx + 0.38);
    sombras(g); lente.castShadow = false;
    return { g: g, m: m, chip: chip, p: [cx, y, z] };
  };

  /* ---------------- cable puente con puntas metálicas ---------------- */
  REAL.puente = function (T, pts, col, o) {
    o = o || {}; var g = new T.Group(), V = pts.map(function (p) { return new T.Vector3(p[0], p[1], p[2]); }), r = o.r || 0.19;
    var c = new T.CatmullRomCurve3(V, false, 'centripetal'), tb = new T.Mesh(new T.TubeGeometry(c, Math.max(32, V.length * 16), r, 14, false), REAL.plastico(T, col, { r: 0.38, cc: 0.4 })); g.add(tb);
    var mt = REAL.mat(T, 'estano');
    [[V[0], V[1]], [V[V.length - 1], V[V.length - 2]]].forEach(function (q) {
      var d = new T.Vector3().subVectors(q[1], q[0]).normalize(), fe = new T.Mesh(new T.CylinderGeometry(r * 1.08, r * 1.08, 0.55, 14), REAL.plastico(T, col, { r: 0.5 }));
      var pu = new T.Mesh(new T.CylinderGeometry(0.08, 0.08, 0.9, 10), mt), u = new T.Vector3(0, 1, 0), qq = new T.Quaternion().setFromUnitVectors(u, d);
      fe.quaternion.copy(qq); pu.quaternion.copy(qq);
      fe.position.copy(q[0]).addScaledVector(d, 0.65); pu.position.copy(q[0]).addScaledVector(d, -0.05);
      g.add(fe); g.add(pu);
    });
    sombras(g);
    return { g: g, pts: c.getPoints(24) };
  };

  /* ---------------- serigrafía de la protoboard ----------------
     cols: columnas; xDe(c) y zDe(fila) dan la posición; ancho y fondo del tablero; devuelve textura para la cara superior */
  REAL.serigrafia = function (T, o) {
    var px = 48, W = Math.round(o.ancho * px), H = Math.round(o.fondo * px), cv = REAL.lienzo(W, H); if (!cv) return null;
    var x = cv.getContext('2d'); if (!x) return null;
    var X = function (v) { return (v + o.ancho / 2) * px; }, Z = function (v) { return (v + o.fondo / 2) * px; };
    x.fillStyle = '#F4F2ED'; x.fillRect(0, 0, W, H);
    /* grano del plástico */
    for (var i = 0; i < W * H / 90; i++) { var a = Math.random() * 0.05; x.fillStyle = 'rgba(' + (Math.random() < 0.5 ? '0,0,0,' : '255,255,255,') + a + ')'; x.fillRect(Math.random() * W, Math.random() * H, 1.4, 1.4); }
    /* canal central */
    var gr = x.createLinearGradient(0, Z(-0.7), 0, Z(0.7)); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.5, 'rgba(60,64,70,.28)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = gr; x.fillRect(0, Z(-0.7), W, Z(0.7) - Z(-0.7));
    /* rieles */
    (o.rieles || []).forEach(function (l) { x.fillStyle = l[1]; x.fillRect(X(-o.ancho / 2 + 1), Z(l[0]) - px * 0.05, X(o.ancho / 2 - 1) - X(-o.ancho / 2 + 1), px * 0.1); x.font = '700 ' + px * 0.62 + 'px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(l[2], X(-o.ancho / 2 + 0.55), Z(l[0])); x.fillText(l[2], X(o.ancho / 2 - 0.55), Z(l[0])); });
    /* números de columna y letras de fila */
    x.fillStyle = '#5B6470'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '600 ' + px * 0.42 + 'px Arial';
    for (var c = 1; c <= o.cols; c++) if (c === 1 || c % 5 === 0) { x.fillText(String(c), X(o.xDe(c)), Z(o.zDe('j')) - px * 0.62); x.fillText(String(c), X(o.xDe(c)), Z(o.zDe('a')) + px * 0.62); }
    x.font = '600 ' + px * 0.44 + 'px Arial';
    'abcdefghij'.split('').forEach(function (f) { x.fillText(f, X(o.xDe(1)) - px * 0.85, Z(o.zDe(f))); x.fillText(f, X(o.xDe(o.cols)) + px * 0.85, Z(o.zDe(f))); });
    var t = REAL.textura(T, cv); return t;
  };

  raiz.REAL = REAL;
})(typeof window !== 'undefined' ? window : globalThis);
