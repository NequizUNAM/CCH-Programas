/* ==========================================================================
   C3D · lienzos animados del anexo «Circuitos eléctricos» de Cibernética I en 3D
   G29 · verificación 131 (2026-12-24). Cada lienzo 2D (canvas) del laboratorio
   js/labs/cib1-anexo-circuitos.js tiene aquí su escena, armada desde cero con
   primitivas de three.js r188 (el motor y el interruptor «2D | 3D» están en
   js/3d/c3d.js). La figura 2D sigue siendo la fuente: cada cuadro se lee el
   mismo estado con el que el laboratorio dibuja en 2D (voltaje, resistencia,
   partículas y rueda del agua; reloj, frecuencia y amplitud de CD/CA; datos de
   la gráfica de Ohm), así que las dos vistas cuentan lo mismo.
   Coordenadas: las del dibujo 2D en px (x a la derecha, y hacia abajo); la
   altura z sale del tablero.
   G58 (2026-12-27): el LED (#led-3d) y serie / paralelo (#sp-3d) ya no tienen 2D;
   su laboratorio deja el estado en el lienzo y aquí se arman sus circuitos.
   ========================================================================== */
(function () {
  'use strict';
  if (!window.C3D || !window.C3D.lienzo) return;
  var TAU = Math.PI * 2;
  function est(api) { return api.el.__c3dEst || null; }

  /* ---------- piezas comunes ---------- */
  /* barra recta sobre el tablero entre dos puntos del dibujo (rejillas, ejes, guiones) */
  function tramo(api, a, b, ancho, z0, z1, mat) {
    var T = api.T, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
    var m = new T.Mesh(new T.BoxGeometry(Math.max(L, 0.01), ancho, z1 - z0), mat);
    m.position.copy(api.mundo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (z0 + z1) / 2));
    m.rotation.z = Math.atan2(-dy, dx);
    return m;
  }
  /* línea discontinua sobre el tablero a lo largo de una poligonal */
  function guiones(api, P, ancho, largo, hueco, z0, z1, mat, cerrada) {
    var T = api.T, g = new T.Group(), pts = cerrada ? P.concat([P[0]]) : P, resto = 0, on = true;
    for (var i = 0; i + 1 < pts.length; i++) {
      var a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = 0;
      while (t < L - 1e-6) {
        var paso = Math.min((on ? largo : hueco) - resto, L - t);
        if (on && paso > 0.3) {
          var u0 = t / L, u1 = (t + paso) / L;
          g.add(tramo(api, [a[0] + (b[0] - a[0]) * u0, a[1] + (b[1] - a[1]) * u0], [a[0] + (b[0] - a[0]) * u1, a[1] + (b[1] - a[1]) * u1], ancho, z0, z1, mat));
        }
        t += paso; resto += paso;
        if (resto >= (on ? largo : hueco) - 1e-6) { resto = 0; on = !on; }
      }
    }
    return g;
  }
  function elipse(cx, cy, rx, ry, n) { var P = []; for (var k = 0; k < n; k++) { var t = k / n * TAU; P.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]); } return P; }
  /* tubo que sigue una poligonal del dibujo a la altura z (cables) */
  function tubo(api, P, z, r, mat, seg) {
    var T = api.T, cp = new T.CurvePath();
    for (var i = 0; i + 1 < P.length; i++) cp.add(new T.LineCurve3(api.mundo(P[i][0], P[i][1], z), api.mundo(P[i + 1][0], P[i + 1][1], z)));
    return new T.Mesh(new T.TubeGeometry(cp, seg || P.length * 6, r, 12, false), mat);
  }
  /* esquinas redondeadas para el contorno del circuito */
  function redondea(P, r) {
    var Q = [P[0]];
    for (var i = 1; i + 1 < P.length; i++) {
      var a = P[i - 1], b = P[i], c = P[i + 1], l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]), rr = Math.min(r, l1 / 2, l2 / 2);
      var p0 = [b[0] + (a[0] - b[0]) / l1 * rr, b[1] + (a[1] - b[1]) / l1 * rr], p1 = [b[0] + (c[0] - b[0]) / l2 * rr, b[1] + (c[1] - b[1]) / l2 * rr];
      for (var k = 0; k <= 5; k++) { var t = k / 5, u = 1 - t; Q.push([u * u * p0[0] + 2 * u * t * b[0] + t * t * p1[0], u * u * p0[1] + 2 * u * t * b[1] + t * t * p1[1]]); }
    }
    Q.push(P[P.length - 1]);
    return Q;
  }
  /* resplandor del foco: disco de luz que se desvanece (como el degradado radial del 2D) */
  var texLuz = null;
  function resplandor(api) {
    var T = api.T;
    if (!texLuz) {
      var cv = document.createElement('canvas'); cv.width = cv.height = 128; var x = cv.getContext('2d'), g = x.createRadialGradient(64, 64, 4, 64, 64, 64);
      g.addColorStop(0, 'rgba(255,212,59,1)'); g.addColorStop(1, 'rgba(255,212,59,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
      texLuz = new T.CanvasTexture(cv); texLuz.colorSpace = T.SRGBColorSpace;
    }
    var sp = new T.Sprite(new T.SpriteMaterial({ map: texLuz, transparent: true, depthWrite: false, opacity: 1 }));
    sp.renderOrder = 5;
    return sp;
  }
  function dinamica(m) { m.frustumCulled = false; return m; }

  /* ================== 1. Analogía del agua (#water-canvas, 700 × 300) ================== */
  /* mismo perfil del tubo que el 2D: radio 18 fuera del estrechamiento y m dentro (m baja con log R) */
  function wHW(x, m) {
    if (x < 260 || x > 400) return 18;
    if (x < 290) return 18 + (m - 18) * ((x - 260) / 30);
    if (x < 370) return m;
    return m + (18 - m) * ((x - 370) / 30);
  }
  var TQ = { x: 85, y: 150, r: 62, h: 200 }, ZP = 26, RU = { x: 640, y: 150, z: 46, r: 36 };
  C3D.lienzo('#water-canvas', {
    ancho: 700, alto: 300, fondo: '#f8fbff', el0: 34, az0: -16, anima: true,
    titulo: 'Analogía del agua en 3D: la altura del agua en el tanque es el voltaje, el estrechamiento del tubo es la resistencia, el caudal es la corriente y la rueda es la carga',
    construye: function (api) {
      var T = api.T, g = new T.Group(), A = api.A = {};
      api.escucha(['#w-v', '#w-r', '#w-labels']); api.escucha('#water-stepper', 'click');
      /* tanque de vidrio con su base, su borde y el agua */
      var tq = new T.Group(); tq.position.copy(api.mundo(TQ.x, TQ.y, 0)); g.add(tq);
      var vid = new T.Mesh(new T.CylinderGeometry(TQ.r, TQ.r, TQ.h, 56, 1, true).rotateX(Math.PI / 2).translate(0, 0, TQ.h / 2),
        api.brillo('#dee2e6', { transparent: true, opacity: 0.26, roughness: 0.12, metalness: 0, side: T.DoubleSide, depthWrite: false }));
      vid.userData.sinSombra = true; vid.renderOrder = 2; tq.add(vid);
      var mGris = api.mate('#495057');
      tq.add(new T.Mesh(new T.CylinderGeometry(TQ.r + 3, TQ.r + 3, 4, 56).rotateX(Math.PI / 2).translate(0, 0, 2), mGris));
      /* el borde superior no proyecta sombra: el tanque es de vidrio y su anillo de sombra confunde */
      var bor = new T.Mesh(new T.TorusGeometry(TQ.r, 2.4, 10, 64), mGris); bor.position.z = TQ.h; bor.userData.sinSombra = true; tq.add(bor);
      A.agua = new T.Mesh(new T.CylinderGeometry(TQ.r - 2, TQ.r - 2, 1, 56).rotateX(Math.PI / 2).translate(0, 0, 0.5),
        api.brillo('#74c0fc', { transparent: true, opacity: 0.82, roughness: 0.25, metalness: 0 }));
      A.agua.position.z = 4; A.agua.renderOrder = 1; tq.add(A.agua);
      /* flecha de presión sobre el agua */
      var mNar = api.mate('#f08c00');
      A.flecha = new T.Group(); tq.add(A.flecha);
      A.flecha.add(new T.Mesh(new T.CylinderGeometry(2.2, 2.2, 26, 12).rotateX(Math.PI / 2).translate(0, 0, 25), mNar));
      A.flecha.add(new T.Mesh(new T.ConeGeometry(7, 12, 18).rotateX(-Math.PI / 2).translate(0, 0, 6), mNar));
      /* tubo (pared gris translúcida) y el agua dentro; se rehacen si cambia la resistencia */
      A.mTubo = api.brillo('#adb5bd', { transparent: true, opacity: 0.38, roughness: 0.3, metalness: 0.1, side: T.DoubleSide, depthWrite: false });
      A.mAguaT = api.brillo('#a5d8ff', { transparent: true, opacity: 0.5, roughness: 0.2, metalness: 0, side: T.DoubleSide, depthWrite: false });
      A.tubo = new T.Group(); g.add(A.tubo);
      /* partículas (los mismos 70 puntos del 2D) */
      A.n = 70; A.part = dinamica(new T.InstancedMesh(new T.SphereGeometry(3.3, 12, 8), api.mate('#1c7ed6'), A.n));
      A.part.instanceMatrix.setUsage(T.DynamicDrawUsage); A.part.userData.sinSombra = true; g.add(A.part);
      /* rueda de paletas (carga) sobre su eje y soportes */
      var ru = new T.Group(); ru.position.copy(api.mundo(RU.x, RU.y, RU.z)); g.add(ru);
      var mEje = api.mate('#868e96'), mSop = api.mate('#adb5bd');
      ru.add(new T.Mesh(new T.CylinderGeometry(2.6, 2.6, 52, 12), mEje));
      [-1, 1].forEach(function (k) { var p = new T.Mesh(new T.BoxGeometry(8, 5, RU.z + 4), mSop); p.position.set(0, k * 24, -(RU.z + 4) / 2 + 2); ru.add(p); });
      A.rueda = new T.Group(); ru.add(A.rueda);
      A.rueda.add(new T.Mesh(new T.CylinderGeometry(33, 33, 3, 48), api.mate('#fff3bf')));
      var aro = new T.Mesh(new T.TorusGeometry(RU.r, 2.8, 10, 56), mNar); aro.rotation.x = Math.PI / 2; A.rueda.add(aro);
      var mRay = api.mate('#c26e00');
      A.rueda.add(new T.Mesh(new T.CylinderGeometry(6, 6, 9, 20), mRay));
      for (var k = 0; k < 6; k++) {
        var a = k * Math.PI / 3, ra = new T.Mesh(new T.BoxGeometry(34, 4.5, 4).translate(17, 0, 0), mRay); ra.rotation.y = -a; A.rueda.add(ra);
        var pa = new T.Mesh(new T.BoxGeometry(13, 12, 3.5).translate(RU.r + 2, 0, 0), mNar); pa.rotation.y = -a; A.rueda.add(pa);
      }
      /* marco discontinuo del paso elegido y rótulos */
      A.marco = new T.Group(); g.add(A.marco); A.mMarco = api.mate('#0f172a');
      A.rot = {
        V: api.etiqueta('', { tam: 13, negrita: true, fondo: '#A85200' }), R: api.etiqueta('', { tam: 13, negrita: true, fondo: '#C62828' }),
        I: api.etiqueta('CORRIENTE = caudal', { tam: 13, negrita: true, fondo: '#1864AB' }), C: api.etiqueta('CARGA', { tam: 13, negrita: true, fondo: '#495057' })
      };
      /* resistencia detrás del tubo y corriente delante: sus rótulos no se enciman */
      A.rot.V.position.copy(api.mundo(TQ.x, TQ.y, TQ.h + 24)); A.rot.R.position.copy(api.mundo(330, 104, 64));
      A.rot.I.position.copy(api.mundo(505, 200, 34)); A.rot.C.position.copy(api.mundo(RU.x, RU.y, RU.z + RU.r + 24));
      for (var q in A.rot) g.add(A.rot[q]);
      return g;
    },
    actualiza: function (api) {
      var e = est(api), A = api.A, T = api.T; if (!e || !A) return;
      var w = e.water, V = w.V, R = w.R, m = 18 - 15 * (Math.log10(R) / 2);
      /* altura del agua: misma proporción que el 2D (12 % a 92 % del tanque) */
      var hw = TQ.h * (0.12 + 0.8 * (V - 1) / 23);
      A.agua.scale.z = Math.max(1, hw - 4); A.flecha.position.z = hw + 4;
      if (A.m !== m) {
        A.m = m;
        A.tubo.children.slice().forEach(function (o) { A.tubo.remove(o); o.geometry.dispose(); });
        var pi = [], pe = [];
        for (var x = 147; x <= 590; x += 4) { var r = wHW(x, m); pi.push(new T.Vector2(r, x)); pe.push(new T.Vector2(r + 7, x)); }
        [[pe, A.mTubo, 3], [pi, A.mAguaT, 2]].forEach(function (c) {
          var gm = new T.LatheGeometry(c[0], 32).rotateZ(-Math.PI / 2).translate(-api.ancho / 2, 0, ZP);
          var ms = new T.Mesh(gm, c[1]); ms.userData.sinSombra = c[1] === A.mAguaT; ms.castShadow = c[1] === A.mTubo; ms.renderOrder = c[2]; A.tubo.add(ms);
        });
      }
      /* partículas: x y desplazamiento f del 2D; en 3D se reparten también en altura dentro del tubo */
      var M = A.M || (A.M = new T.Matrix4());
      w.parts.forEach(function (p, i) {
        if (i >= A.n) return;
        var r = wHW(p.x, m) * 0.8 * p.f, ang = i * 2.39996;
        M.makeTranslation(p.x - api.ancho / 2, -r * Math.cos(ang), ZP + r * Math.sin(ang));
        A.part.setMatrixAt(i, M);
      });
      A.part.instanceMatrix.needsUpdate = true;
      /* rueda de abajo hacia adelante: el chorro empuja las paletas inferiores */
      A.rueda.rotation.y = -w.wheel;
      if (A.paso !== w.step) {
        A.paso = w.step;
        A.marco.children.slice().forEach(function (o) { A.marco.remove(o); o.traverse(function (k) { if (k.geometry) k.geometry.dispose(); }); });
        var P = null;
        if (w.step === 0) P = elipse(TQ.x, TQ.y, TQ.r + 13, TQ.r + 13, 48);
        else if (w.step === 1) P = [[165, 110], [265, 110], [265, 190], [165, 190]];
        else if (w.step === 2) P = elipse(330, 150, 78, 46, 48);
        else if (w.step === 3) P = elipse(RU.x, RU.y, 54, 54, 40);
        if (P) A.marco.add(guiones(api, P, 3, 8, 6, 0, 1.4, A.mMarco, true));
      }
      api.texto(A.rot.V, 'VOLTAJE = presión: ' + V + ' V'); api.texto(A.rot.R, 'RESISTENCIA = estrechamiento: ' + R + ' Ω');
      for (var q in A.rot) A.rot[q].visible = !!w.labels;
    }
  });

  /* ================== 2. Circuitos de CD y CA (#dc-loop, #ac-loop, 320 × 200) ================== */
  function perim(s) {
    var d = ((s % 1) + 1) % 1 * 720;
    if (d < 240) return [40 + d, 40];
    if (d < 360) return [280, 40 + (d - 240)];
    if (d < 600) return [280 - (d - 360), 160];
    return [40, 160 - (d - 600)];
  }
  function circuito(modo) {
    var cd = modo === 'dc';
    return {
      ancho: 320, alto: 200, fondo: '#ffffff', el0: 48, az0: -14, anima: true,
      titulo: cd ? 'Circuito de corriente directa en 3D: una pila, un foco encendido y cargas que avanzan siempre en el mismo sentido'
        : 'Circuito de corriente alterna en 3D: una fuente alterna, un foco que brilla y se atenúa, y cargas que van y vienen sin avanzar',
      construye: function (api) {
        var T = api.T, g = new T.Group(), A = api.A = {};
        api.escucha(['#ac-f', '#ac-a']);
        var mCable = api.mate('#495057'), mNeg = api.mate('#212529');
        /* cable: rectángulo 40…280 × 40…160 abierto donde va la fuente (y de 80 a 120) */
        g.add(tubo(api, redondea([[40, 80], [40, 40], [280, 40], [280, 160], [40, 160], [40, 120]], 9), 3, 2.6, mCable, 160));
        if (cd) {
          /* pila acostada sobre el lado izquierdo: borne + hacia arriba del dibujo */
          var pila = new T.Group(); pila.position.copy(api.mundo(40, 100, 9)); g.add(pila);
          pila.add(new T.Mesh(new T.CylinderGeometry(8.5, 8.5, 34, 28), mNeg));
          var banda = new T.Mesh(new T.CylinderGeometry(8.7, 8.7, 9, 28), api.mate('#f08c00')); banda.position.y = 12.5; pila.add(banda);
          var bor = new T.Mesh(new T.CylinderGeometry(3.2, 3.2, 4, 16), api.brillo('#ced4da', { metalness: 0.6, roughness: 0.35 })); bor.position.y = 19; pila.add(bor);
          var neg = new T.Mesh(new T.CylinderGeometry(6.5, 6.5, 1.6, 20), api.brillo('#ced4da', { metalness: 0.6, roughness: 0.35 })); neg.position.y = -17.6; pila.add(neg);
          var mas = api.etiqueta('+', { tam: 15, negrita: true, color: '#C62828' }); mas.position.copy(api.mundo(60, 88, 20)); g.add(mas);
          var men = api.etiqueta('−', { tam: 15, negrita: true, color: '#212529' }); men.position.copy(api.mundo(60, 110, 20)); g.add(men);
        } else {
          /* fuente alterna: cilindro con el símbolo senoidal en su cara */
          var f = new T.Group(); f.position.copy(api.mundo(40, 100, 0)); g.add(f);
          f.add(new T.Mesh(new T.CylinderGeometry(16, 16, 12, 40).rotateX(Math.PI / 2).translate(0, 0, 6), api.mate('#ffffff')));
          var aro = new T.Mesh(new T.TorusGeometry(16, 1.6, 8, 48), mNeg); aro.position.z = 12; f.add(aro);
          var P = []; for (var x = -9; x <= 9; x++) P.push([40 + x, 100 - Math.sin(x / 9 * Math.PI) * 6]);
          g.add(tubo(api, P, 12.8, 1.3, mNeg, 60));
        }
        /* foco sobre el lado derecho: casquillo, bulbo de vidrio, filamento en X y resplandor */
        var fo = new T.Group(); fo.position.copy(api.mundo(280, 100, 0)); g.add(fo);
        fo.add(new T.Mesh(new T.CylinderGeometry(7, 8, 9, 20).rotateX(Math.PI / 2).translate(0, 0, 4.5), api.brillo('#adb5bd', { metalness: 0.55, roughness: 0.4 })));
        A.vidrio = api.brillo('#ffffff', { transparent: true, opacity: 0.5, roughness: 0.1, metalness: 0, emissive: api.color('#ffd43b'), emissiveIntensity: 1 });
        var bul = new T.Mesh(new T.SphereGeometry(14, 32, 20), A.vidrio); bul.position.z = 22; bul.userData.sinSombra = true; fo.add(bul);
        [1, -1].forEach(function (k) { var fi = new T.Mesh(new T.CylinderGeometry(0.9, 0.9, 26, 8), mNeg); fi.position.z = 22; fi.rotation.y = k * Math.PI / 4; fi.rotation.x = Math.PI / 2; fi.rotation.order = 'YXZ'; fo.add(fi); });
        A.luz = resplandor(api); A.luz.position.z = 22; A.luz.scale.set(76, 76, 1); fo.add(A.luz);
        /* cargas (22 puntos naranjas sobre el cable) */
        A.n = 22; A.car = dinamica(new T.InstancedMesh(new T.SphereGeometry(4.3, 14, 10), api.mate('#f08c00'), A.n));
        A.car.instanceMatrix.setUsage(T.DynamicDrawUsage); g.add(A.car);
        var pie = api.etiqueta(cd ? 'Los puntos siempre avanzan en el mismo sentido' : 'Los puntos van y vienen, sin avanzar', { tam: 12, color: '#495057' });
        pie.position.copy(api.mundo(160, 197, 1)); g.add(pie);
        return g;
      },
      actualiza: function (api) {
        var e = est(api), A = api.A; if (!e || !A) return;
        var t = e.T, ac = e.ac, s = Math.sin(TAU * ac.f * t), M = A.M || (A.M = new api.T.Matrix4());
        for (var i = 0; i < A.n; i++) {
          var p = perim(cd ? i / A.n + t * 0.08 : i / A.n + 0.035 * s * (ac.A / 8));
          M.makeTranslation(p[0] - 160, 100 - p[1], 3); A.car.setMatrixAt(i, M);
        }
        A.car.instanceMatrix.needsUpdate = true;
        var b = cd ? 1 : 0.15 + 0.85 * s * s;
        A.vidrio.emissiveIntensity = 0.15 + 1.1 * b; A.luz.material.opacity = b;
      }
    };
  }
  C3D.lienzo('#dc-loop', circuito('dc'));
  C3D.lienzo('#ac-loop', circuito('ac'));

  /* ================== 3. Voltaje contra tiempo (#dc-wave, #ac-wave, 320 × 130) ================== */
  function onda(modo) {
    var cd = modo === 'dc', W = 320, H = 130, mid = 65, win = 2, N = 81, HW = 12;
    return {
      ancho: W, alto: H, fondo: '#ffffff', el0: 46, az0: -14, anima: true,
      titulo: cd ? 'Voltaje de corriente directa contra el tiempo en 3D: una línea constante'
        : 'Voltaje de corriente alterna contra el tiempo en 3D: una onda senoidal que avanza',
      construye: function (api) {
        var T = api.T, g = new T.Group(), A = api.A = {};
        api.escucha(['#ac-f', '#ac-a']);
        var mRej = api.mate('#dee2e6'), x, y;
        for (x = 40; x < W; x += 40) g.add(tramo(api, [x, 0], [x, H], 1, 0, 0.5, mRej));
        for (y = 5; y <= H; y += 30) g.add(tramo(api, [0, y], [W, y], 1, 0, 0.5, mRej));
        g.add(tramo(api, [0, mid], [W, mid], 1.8, 0, 1, api.mate('#495057')));
        [['+V', 4, 9], ['0', 4, 59], ['−V', 4, 123], ['tiempo →', 258, 75]].forEach(function (r) {
          var sp = api.etiqueta(r[0], { tam: 11, color: '#495057', ancla: 'izq' }); sp.position.copy(api.mundo(r[1], r[2], 2)); g.add(sp);
        });
        var col = cd ? '#1c7ed6' : '#e03131';
        /* cerca: la curva se levanta del tablero; arriba, su riel de color */
        A.pc = new Float32Array(N * 2 * 3); A.pr = new Float32Array(N * 2 * 3);
        var idx = []; for (var i = 0; i + 1 < N; i++) { var a = 2 * i; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
        A.gc = new T.BufferGeometry(); A.gc.setAttribute('position', new T.BufferAttribute(A.pc, 3).setUsage(T.DynamicDrawUsage)); A.gc.setIndex(idx);
        A.gr = new T.BufferGeometry(); A.gr.setAttribute('position', new T.BufferAttribute(A.pr, 3).setUsage(T.DynamicDrawUsage)); A.gr.setIndex(idx);
        var cerca = dinamica(new T.Mesh(A.gc, api.mate(col, { transparent: true, opacity: 0.3, side: T.DoubleSide, depthWrite: false }))); cerca.userData.sinSombra = true; g.add(cerca);
        var riel = dinamica(new T.Mesh(A.gr, new T.MeshBasicMaterial({ color: api.color(col), side: T.DoubleSide }))); riel.userData.sinSombra = true; g.add(riel);
        A.huella = dinamica(new T.Mesh(A.gr.clone(), new T.MeshBasicMaterial({ color: api.color(col), transparent: true, opacity: 0.55, side: T.DoubleSide, depthWrite: false })));
        A.huella.userData.sinSombra = true; g.add(A.huella);
        A.punto = new T.Mesh(new T.SphereGeometry(5, 18, 12), api.mate(col)); g.add(A.punto);
        return g;
      },
      actualiza: function (api) {
        var e = est(api), A = api.A; if (!e || !A) return;
        var t = e.T, ac = e.ac, amp = ac.A / 10 * 52, P = [];
        for (var i = 0; i < N; i++) {
          var px = i * W / (N - 1), tt = t - (W - px) / W * win;
          P.push([px, cd ? mid - amp : mid - Math.sin(TAU * ac.f * tt) * amp]);
        }
        var ph = A.huella.geometry.attributes.position.array;
        for (i = 0; i < N; i++) {
          var a = P[Math.max(0, i - 1)], b = P[Math.min(N - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
          /* tangente en la escena (dx, −dy): su normal es (dy, dx) */
          var nx = dy / L * 1.7, ny = dx / L * 1.7, X = P[i][0] - W / 2, Y = H / 2 - P[i][1], k = 6 * i;
          A.pc[k] = X; A.pc[k + 1] = Y; A.pc[k + 2] = 0.6; A.pc[k + 3] = X; A.pc[k + 4] = Y; A.pc[k + 5] = HW;
          A.pr[k] = X + nx; A.pr[k + 1] = Y + ny; A.pr[k + 2] = HW; A.pr[k + 3] = X - nx; A.pr[k + 4] = Y - ny; A.pr[k + 5] = HW;
          ph[k] = X + nx; ph[k + 1] = Y + ny; ph[k + 2] = 0.7; ph[k + 3] = X - nx; ph[k + 4] = Y - ny; ph[k + 5] = 0.7;
        }
        A.gc.attributes.position.needsUpdate = true; A.gc.computeVertexNormals();
        A.gr.attributes.position.needsUpdate = true; A.huella.geometry.attributes.position.needsUpdate = true;
        var u = P[N - 1]; A.punto.position.set(u[0] - 3 - W / 2, H / 2 - u[1], HW);
      }
    };
  }
  C3D.lienzo('#dc-wave', onda('dc'));
  C3D.lienzo('#ac-wave', onda('ac'));

  /* ================== 4. Gráfica V – I de la ley de Ohm (#ohm-chart, 320 × 200) ================== */
  var GL = 52, GB = 160, GT = 14, GR = 304;
  C3D.lienzo('#ohm-chart', {
    ancho: 320, alto: 200, fondo: '#ffffff', el0: 50, az0: -14, anima: false,
    titulo: 'Gráfica voltaje contra corriente en 3D: con la resistencia fija, la corriente crece en línea recta con el voltaje',
    construye: function (api) {
      var T = api.T, g = new T.Group(), A = api.A = {};
      A.fija = new T.Group(); g.add(A.fija);
      var mRej = api.mate('#dee2e6'), mEje = api.mate('#212529');
      for (var k = 0; k <= 4; k++) {
        var x = GL + (GR - GL) * k / 4, y = GB - (GB - GT) * k / 4;
        A.fija.add(tramo(api, [x, GT], [x, GB], 1, 0, 0.5, mRej)); A.fija.add(tramo(api, [GL, y], [GR, y], 1, 0, 0.5, mRej));
      }
      A.fija.add(tramo(api, [GL, GT], [GL, GB], 2, 0, 1.2, mEje)); A.fija.add(tramo(api, [GL, GB], [GR, GB], 2, 0, 1.2, mEje));
      /* recta V–I: un riel rojo que sube del origen */
      A.fija.add(tubo(api, [[GL, GB], [GR, GT]], 3, 1.9, api.mate('#e03131'), 8));
      var r1 = api.etiqueta('Voltaje (V) →', { tam: 11, color: '#343a40' }); r1.position.copy(api.mundo((GL + GR) / 2, 189, 2)); A.fija.add(r1);
      var r2 = api.etiqueta('Corriente (I)', { tam: 11, color: '#343a40', giro: Math.PI / 2 }); r2.position.copy(api.mundo(11, 95, 2)); A.fija.add(r2);
      A.var = new T.Group(); g.add(A.var);
      A.aviso = api.etiqueta('Completa los datos para ver la gráfica', { tam: 13, color: '#64748b', ancla: 'izq' }); A.aviso.position.copy(api.mundo(40, 96, 3)); g.add(A.aviso);
      return g;
    },
    actualiza: function (api) {
      var A = api.A, d = api.el.__c3dDatos || null, k = d ? [d.V, d.I, d.R].join('|') : 'nada'; if (!A || A.k === k) return;
      A.k = k; var T = api.T;
      A.var.children.slice().forEach(function (o) { A.var.remove(o); o.traverse(function (q) { if (q.geometry) q.geometry.dispose(); if (q.isSprite && q.material) { if (q.material.map) q.material.map.dispose(); q.material.dispose(); } }); });
      A.fija.visible = !!d; A.aviso.visible = !d;
      if (!d) return;
      var px = GL + (GR - GL) * d.V / d.Vmax, py = GB - (GB - GT) * d.I / d.Imax, mV = A.mV || (A.mV = api.mate('#7048e8'));
      A.var.add(guiones(api, [[px, GB], [px, py], [GL, py]], 1.5, 5, 4, 0, 1, mV, false));
      var pu = new T.Mesh(new T.SphereGeometry(6, 20, 14), mV); pu.position.copy(api.mundo(px, py, 6)); pu.castShadow = true; A.var.add(pu);
      [[d.tV, Math.min(px, GR - 18), GB + 10, null, '#343a40'], [d.tI, GL - 4, py, 'der', '#343a40'], [d.tImax, GL - 4, GT + 4, 'der', '#343a40'], ['R = ' + d.tR, GL + 8, GT + 10, 'izq', '#C62828']].forEach(function (r) {
        var sp = api.etiqueta(r[0], { tam: 11, color: r[4], ancla: r[3] || undefined, negrita: r[4] === '#C62828' }); sp.position.copy(api.mundo(r[1], r[2], 3)); A.var.add(sp);
      });
    }
  });

  /* ================== 6 y 7. El LED (#led-3d, 430 × 260) y serie / paralelo (#sp-3d, 520 × 290) ==================
     G58 (2026-12-27): estas dos figuras ya no tienen 2D. El SVG que el laboratorio rehacía en cada cambio se
     extruía con el modelo genérico: la corriente (animación CSS) quedaba como guiones fijos y el brillo del LED
     como un disco plano. Ahora el laboratorio solo deja su estado en el lienzo (__c3dLed y __c3dSP) y aquí se arma
     el circuito con piezas físicas. La corriente avanza 15 px por cada ciclo de flowDur, igual que el SVG anterior. */
  var ESP = 20;
  function largo(P) { var L = 0; for (var i = 0; i + 1 < P.length; i++) L += Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]); return L; }
  function enRuta(P, d) {
    for (var i = 0; i + 1 < P.length; i++) {
      var a = P[i], b = P[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (d <= l || i + 2 === P.length) { var u = l ? Math.min(d / l, 1) : 0; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; }
      d -= l;
    }
    return P[0];
  }
  /* cargas: esferas naranjas que recorren cada ruta a su velocidad; con dur 0 (sin corriente) no se ven */
  function cargas(api, g, n) {
    var T = api.T, F = { n: n, M: new T.Matrix4(), cx: api.ancho / 2, cy: api.alto / 2 };
    F.mesh = dinamica(new T.InstancedMesh(new T.SphereGeometry(3.4, 12, 8), api.mate('#f08c00'), n));
    F.mesh.instanceMatrix.setUsage(T.DynamicDrawUsage); F.mesh.userData.sinSombra = true; g.add(F.mesh);
    return F;
  }
  function flujo(F, rutas, t) {
    var M = F.M, k = 0;
    rutas.forEach(function (r) {
      if (!(r.dur > 0)) return;
      var L = largo(r.P), off = (t * 15 / r.dur) % ESP;
      for (var d = off; d < L && k < F.n; d += ESP) { var p = enRuta(r.P, d); M.makeTranslation(p[0] - F.cx, F.cy - p[1], 3.2); F.mesh.setMatrixAt(k++, M); }
    });
    M.makeScale(0, 0, 0);
    for (; k < F.n; k++) F.mesh.setMatrixAt(k, M);
    F.mesh.instanceMatrix.needsUpdate = true;
  }
  /* pila de pie en el dibujo (borne + hacia arriba), como en los circuitos de CD */
  function pila(api, x, y, L) {
    var T = api.T, p = new T.Group(), met = api.brillo('#ced4da', { metalness: 0.6, roughness: 0.35 });
    p.position.copy(api.mundo(x, y, 9));
    p.add(new T.Mesh(new T.CylinderGeometry(8.5, 8.5, L, 28), api.mate('#212529')));
    var banda = new T.Mesh(new T.CylinderGeometry(8.7, 8.7, L * 0.27, 28), api.mate('#f08c00')); banda.position.y = L * 0.365; p.add(banda);
    var bor = new T.Mesh(new T.CylinderGeometry(3.2, 3.2, 4, 16), met); bor.position.y = L / 2 + 2; p.add(bor);
    var neg = new T.Mesh(new T.CylinderGeometry(6.5, 6.5, 1.6, 20), met); neg.position.y = -L / 2 - 0.8; p.add(neg);
    return p;
  }
  /* resistencia de carbón: cuerpo beige con 4 franjas y patas que bajan al cable; L es la distancia entre sus extremos */
  function resistencia(api, x, y, vertical, L) {
    var T = api.T, r = new T.Group(), c = new T.Group(), met = api.brillo('#ced4da', { metalness: 0.7, roughness: 0.3 });
    var mCu = api.brillo('#e9d8a6', { roughness: 0.65, metalness: 0 }), Lc = L * 0.56;
    r.position.copy(api.mundo(x, y, 0)); c.position.z = 8; c.rotation.z = vertical ? Math.PI : -Math.PI / 2; r.add(c);
    c.add(new T.Mesh(new T.CylinderGeometry(6, 6, Lc, 24), mCu));
    [1, -1].forEach(function (k) { var e = new T.Mesh(new T.SphereGeometry(7.2, 20, 14), mCu); e.scale.set(1, 0.8, 1); e.position.y = k * Lc / 2; c.add(e); });
    var bandas = [-0.5, -0.24, -0.02, 0.36].map(function (u) {
      var m = api.mate('#adb5bd'), b = new T.Mesh(new T.CylinderGeometry(u === -0.5 ? 6.9 : 6.25, u === -0.5 ? 6.9 : 6.25, Lc * 0.1, 24), m);
      b.position.y = u * Lc + (u === -0.5 ? Lc * 0.06 : 0); c.add(b); return m;
    });
    [1, -1].forEach(function (k) {
      var la = (L - Lc) / 2, p = new T.Mesh(new T.CylinderGeometry(1.1, 1.1, la, 10), met); p.position.y = k * (Lc / 2 + la / 2); c.add(p);
      var b = new T.Mesh(new T.CylinderGeometry(1.1, 1.1, 5.2, 10).rotateX(Math.PI / 2), met); b.position.set(0, k * L / 2, -2.6); c.add(b);
    });
    return { g: r, bandas: bandas };
  }
  /* foco de prueba: casquillo, bulbo de vidrio con filamento y resplandor según la potencia */
  function foco(api, x, y, b, on) {
    var T = api.T, f = new T.Group(); f.position.copy(api.mundo(x, y, 0));
    f.add(new T.Mesh(new T.CylinderGeometry(6, 7, 8, 20).rotateX(Math.PI / 2).translate(0, 0, 4), api.brillo('#adb5bd', { metalness: 0.55, roughness: 0.4 })));
    var vid = api.brillo(on ? '#fff3bf' : '#f1f3f5', { transparent: true, opacity: 0.55, roughness: 0.1, metalness: 0, emissive: api.color('#ffd43b'), emissiveIntensity: on ? 0.2 + 1.1 * b : 0 });
    var bul = new T.Mesh(new T.SphereGeometry(11, 28, 18), vid); bul.position.z = 19; bul.userData.sinSombra = true; f.add(bul);
    var mFi = api.mate(on ? '#c26e00' : '#495057');
    [1, -1].forEach(function (k) { var fi = new T.Mesh(new T.CylinderGeometry(0.8, 0.8, 14, 8), mFi); fi.position.z = 19; fi.rotation.y = k * Math.PI / 4; fi.rotation.x = Math.PI / 2; fi.rotation.order = 'YXZ'; f.add(fi); });
    if (on) { var l = resplandor(api); l.userData.compartida = true; l.position.z = 19; l.scale.set(62, 62, 1); l.material.opacity = 0.15 + 0.7 * b; f.add(l); }
    return f;
  }
  /* en una figura angosta (celular) los rótulos crecen para no quedar por debajo de unos 12 px en pantalla */
  function kTexto(api) { var w = api.el.getBoundingClientRect().width || api.ancho; return Math.max(1, Math.min(1.6, api.ancho / (w * 0.85))); }
  function rotulo(api, g, txt, x, y, z, o) {
    o = Object.assign({ tam: 13, color: '#343a40' }, o || {}); o.tam = Math.round(o.tam * (api.kT || 1));
    var sp = api.etiqueta(txt, o); sp.position.copy(api.mundo(x, y, z || 2)); g.add(sp); return sp;
  }
  /* resplandor del LED: disco blanco que se tiñe con el color del LED */
  var texLuzB = null;
  function luzColor(api) {
    var T = api.T;
    if (!texLuzB) {
      var cv = document.createElement('canvas'); cv.width = cv.height = 128; var x = cv.getContext('2d'), gr = x.createRadialGradient(64, 64, 4, 64, 64, 64);
      gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
      texLuzB = new T.CanvasTexture(cv); texLuzB.colorSpace = T.SRGBColorSpace;
    }
    var sp = new T.Sprite(new T.SpriteMaterial({ map: texLuzB, transparent: true, depthWrite: false, opacity: 0 }));
    sp.renderOrder = 5; sp.userData.compartida = true;
    return sp;
  }
  function limpia(g) {
    g.children.slice().forEach(function (o) {
      g.remove(o);
      o.traverse(function (q) {
        if (q.geometry) q.geometry.dispose();
        if (q.material) [].concat(q.material).forEach(function (m) { if (m.map && !q.userData.compartida) m.map.dispose(); m.dispose(); });
      });
    });
  }

  /* ---------- 6. El LED y cómo conectarlo ---------- */
  var LAZO_LED = [[50, 150], [50, 50], [370, 50], [370, 210], [50, 210], [50, 150]];
  C3D.lienzo('#led-3d', {
    ancho: 430, alto: 260, fondo: '#f8fbff', el0: 46, az0: -14, anima: true,
    titulo: 'Circuito del LED en 3D: una pila, una resistencia con sus franjas de color, un LED que brilla con su color y un interruptor; los puntos naranjas son la corriente',
    construye: function (api) {
      var T = api.T, g = new T.Group(), A = api.A = {}; api.kT = kTexto(api);
      api.escucha(['#led-vs', '#led-vs-c', '#led-color', '#led-if']); api.escucha('#led-sw', 'click'); api.escucha('#led-noR', 'change'); api.escucha('#led-stepper', 'click');
      var mCable = api.mate('#495057');
      /* cables: el lazo con huecos para la pila (115–150), la resistencia (150–250), el LED (105–148) y el interruptor (190–250) */
      [[[50, 115], [50, 50], [150, 50]], [[250, 50], [370, 50], [370, 105]], [[370, 148], [370, 210], [250, 210]], [[190, 210], [50, 210], [50, 150]]].forEach(function (P) { g.add(tubo(api, redondea(P, 9), 3, 2.4, mCable, 90)); });
      g.add(pila(api, 50, 132.5, 30));
      rotulo(api, g, '+', 70, 117, 20, { tam: 15, negrita: true, color: '#C62828' }); rotulo(api, g, '−', 70, 146, 20, { tam: 15, negrita: true, color: '#212529' });
      rotulo(api, g, 'Fuente', 8, 182, 2, { tam: 13, color: '#495057', ancla: 'izq' });
      A.tVs = rotulo(api, g, '', 8, 199, 2, { tam: 14, negrita: true, color: '#212529', ancla: 'izq' });
      /* resistencia o, al quitarla, un puente de cable (solo en el simulador) */
      A.res = resistencia(api, 200, 50, false, 100); g.add(A.res.g);
      A.puente = tubo(api, [[150, 50], [250, 50]], 3, 2.4, api.mate('#e03131'), 8); g.add(A.puente);
      A.tR = rotulo(api, g, '', 200, 22, 18, { tam: 14, negrita: true, color: '#212529' });
      /* LED de 5 mm de pie: patas que bajan al cable (ánodo arriba en el dibujo), ceja, cápsula de epoxi y domo */
      var L = A.led = new T.Group(); L.position.copy(api.mundo(370, 127, 0)); g.add(L);
      var met = api.brillo('#ced4da', { metalness: 0.75, roughness: 0.3 });
      [[4, 22], [-4, -21]].forEach(function (q) {
        var v = new T.Mesh(new T.CylinderGeometry(1, 1, 6, 10).rotateX(Math.PI / 2), met); v.position.set(0, q[0], 6); L.add(v);
        var h = new T.Mesh(new T.CylinderGeometry(1, 1, Math.abs(q[1] - q[0]), 10), met); h.position.set(0, (q[0] + q[1]) / 2, 3); L.add(h);
      });
      A.mLed = api.brillo('#ff3b3b', { transparent: true, opacity: 0.82, roughness: 0.18, metalness: 0, emissive: api.color('#ff3b3b'), emissiveIntensity: 0 });
      var ceja = new T.Mesh(new T.CylinderGeometry(10.5, 10.5, 2.4, 32).rotateX(Math.PI / 2), A.mLed); ceja.position.z = 9.2; L.add(ceja);
      var caps = new T.Mesh(new T.CylinderGeometry(8.6, 8.6, 12, 32).rotateX(Math.PI / 2), A.mLed); caps.position.z = 16.4; L.add(caps);
      var domo = new T.Mesh(new T.SphereGeometry(8.6, 32, 16, 0, TAU, 0, Math.PI / 2).rotateX(Math.PI / 2), A.mLed); domo.position.z = 22.4; L.add(domo);
      [ceja, caps, domo].forEach(function (m) { m.userData.sinSombra = true; });
      /* por dentro: el poste del ánodo y el yunque del cátodo, que se ven a través del epoxi */
      var mIn = api.mate('#868e96');
      var po = new T.Mesh(new T.BoxGeometry(1.6, 1.6, 9), mIn); po.position.set(0, 3, 14); L.add(po);
      var yu = new T.Mesh(new T.BoxGeometry(5, 3, 2.2), mIn); yu.position.set(0, -2.5, 18.5); L.add(yu);
      var yp = new T.Mesh(new T.BoxGeometry(1.6, 1.6, 8), mIn); yp.position.set(0, -3, 13.5); L.add(yp);
      A.luz = luzColor(api); A.luz.position.z = 20; A.luz.scale.set(96, 96, 1); L.add(A.luz);
      A.chispa = resplandor(api); A.chispa.userData.compartida = true; A.chispa.position.z = 18; L.add(A.chispa);
      rotulo(api, g, 'ánodo (+)', 352, 104, 4, { tam: 13, color: '#343a40', ancla: 'der' }); rotulo(api, g, 'cátodo (−)', 352, 150, 4, { tam: 13, color: '#343a40', ancla: 'der' });
      A.tLed = rotulo(api, g, '', 370, 178, 2, { tam: 14, negrita: true, color: '#212529' });
      A.tQuema = rotulo(api, g, '¡LED quemado!', 370, 82, 34, { tam: 14, negrita: true, fondo: '#C62828' });
      /* interruptor de cuchilla: base, dos bornes y la palanca que se levanta al abrir */
      var sw = new T.Group(); sw.position.copy(api.mundo(220, 210, 0)); g.add(sw);
      sw.add(new T.Mesh(new T.BoxGeometry(78, 22, 4).translate(0, 0, 2), api.mate('#f1f3f5')));
      [-30, 30].forEach(function (x) { var b = new T.Mesh(new T.CylinderGeometry(3.6, 3.6, 6, 16).rotateX(Math.PI / 2), met); b.position.set(x, 0, 7); sw.add(b); });
      A.piv = new T.Group(); A.piv.position.set(30, 0, 9); sw.add(A.piv);
      var pal = new T.Mesh(new T.BoxGeometry(62, 3.4, 2.4), api.brillo('#adb5bd', { metalness: 0.7, roughness: 0.3 })); pal.position.x = -31; A.piv.add(pal);
      var mango = new T.Mesh(new T.CylinderGeometry(3, 3, 12, 14).rotateX(Math.PI / 2), api.mate('#1c1c1c')); mango.position.set(-60, 0, 5); A.piv.add(mango);
      A.ang = 0; A.tSw = rotulo(api, g, '', 220, 244, 2, { tam: 14, color: '#212529' });
      /* resaltado del paso elegido (antes, la sombra azul del SVG) */
      var mHalo = function () { return new T.MeshBasicMaterial({ color: api.color('#1c7ed6'), transparent: true, opacity: 0, depthWrite: false }); };
      A.halo = {};
      [['battery', 18, 96, 64, 72], ['resistor', 144, 28, 112, 44], ['led', 336, 96, 68, 62], ['switch', 176, 192, 88, 36]].forEach(function (h) {
        var m = new T.Mesh(new T.PlaneGeometry(h[3], h[4]), mHalo()); m.position.copy(api.mundo(h[1] + h[3] / 2, h[2] + h[4] / 2, 0.7)); m.userData.sinSombra = true; g.add(m); A.halo[h[0]] = m;
      });
      A.F = cargas(api, g, 60);
      return g;
    },
    actualiza: function (api, ahora) {
      var A = api.A, e = api.el.__c3dLed; if (!A || !e) return;
      var t = ahora / 1000, dt = A.t ? Math.min(0.1, t - A.t) : 0.1; A.t = t;
      if (A.v !== e.v) {
        A.v = e.v;
        A.res.g.visible = e.hasR; A.puente.visible = !e.hasR;
        A.res.bandas.forEach(function (m, i) { m.color.copy(api.color(e.franjas ? e.franjas[i] : '#adb5bd')); });
        api.texto(A.tR, e.rLabel); api.texto(A.tVs, e.tVs); api.texto(A.tLed, 'LED ' + e.color);
        api.texto(A.tSw, 'Interruptor ' + (e.on ? '(cerrado)' : '(abierto)'));
        var prende = e.on && e.ok && !e.burnt;
        A.mLed.color.copy(api.color(e.burnt ? '#343a40' : e.hex)); A.mLed.emissive.copy(api.color(e.hex));
        A.mLed.emissiveIntensity = prende ? 0.25 + 1.3 * e.brillo : 0; A.mLed.opacity = e.burnt ? 0.95 : 0.82;
        A.luz.material.color.copy(api.color(e.hex)); A.luz.material.opacity = prende ? 0.95 * e.brillo : 0;
        A.tQuema.visible = !!e.burnt;
        var on = {}; ({ led: ['led'], resistor: ['resistor'], resled: ['resistor', 'led'], battery: ['battery'], 'switch': ['switch'] }[e.hl] || []).forEach(function (k) { on[k] = 1; }); A.hlOn = on;
      }
      /* palanca: cerrada toca el borne; abierta se levanta (gira sobre su bisagra) */
      var meta = e.on ? 0 : 0.62; A.ang = api.RM ? meta : A.ang + (meta - A.ang) * Math.min(1, dt * 9); A.piv.rotation.y = A.ang;
      Object.keys(A.halo).forEach(function (k) { A.halo[k].material.opacity = A.hlOn && A.hlOn[k] ? (api.RM ? 0.3 : 0.24 + 0.12 * Math.sin(t * 4)) : 0; });
      /* destello naranja al quemarse (0.8 s) */
      var q = e.burnt && e.tQuema ? (ahora - e.tQuema) / 800 : 1;
      A.chispa.visible = q < 1; if (q < 1) { var s = 30 + 70 * q; A.chispa.scale.set(s, s, 1); A.chispa.material.opacity = q < 0.3 ? q / 0.3 : 1 - (q - 0.3) / 0.7; }
      flujo(A.F, [{ P: LAZO_LED, dur: e.dur }], api.RM ? 0 : t);
    }
  });

  /* ---------- 7. Circuitos en serie y en paralelo ---------- */
  C3D.lienzo('#sp-3d', {
    ancho: 520, alto: 290, fondo: '#f8fbff', el0: 46, az0: -14, anima: true,
    titulo: 'Circuito de tres resistencias en serie o en paralelo en 3D: cada una con su foco, que brilla según su potencia; los puntos naranjas son la corriente y van más rápido donde hay más',
    construye: function (api) {
      var T = api.T, g = new T.Group(), A = api.A = {};
      api.escucha(['#sp-v', '#sp-r1', '#sp-r2', '#sp-r3', '#sp-b1', '#sp-b2', '#sp-b3']); api.escucha([].slice.call(document.querySelectorAll('[data-mode]')), 'click');
      A.var = new T.Group(); g.add(A.var);
      A.F = cargas(api, g, 130);
      return g;
    },
    actualiza: function (api, ahora) {
      var A = api.A, e = api.el.__c3dSP; if (!A || !e) return;
      if (A.v !== e.v) {
        A.v = e.v; limpia(A.var); api.kT = kTexto(api);
        var T = api.T, g = A.var, mCable = api.mate('#495057'), mRoj = api.mate('#e03131'), d = e.dur, serie = e.modo === 'serie';
        var xs = serie ? [150, 260, 370] : [180, 290, 400];
        if (serie) {
          [[[50, 175], [50, 240], [470, 240], [470, 60], [405, 60]], [[335, 60], [295, 60]], [[225, 60], [185, 60]], [[115, 60], [50, 60], [50, 125]]].forEach(function (P) { g.add(tubo(api, redondea(P, 9), 3, 2.4, mCable, 100)); });
          g.add(pila(api, 50, 150, 40));
          rotulo(api, g, '+', 72, 132, 22, { tam: 15, negrita: true, color: '#C62828' }); rotulo(api, g, '−', 72, 168, 22, { tam: 15, negrita: true, color: '#212529' });
          rotulo(api, g, e.tV, 10, 200, 2, { tam: 14, negrita: true, color: '#212529', ancla: 'izq' });
          A.rutas = [{ P: [[50, 150], [50, 60], [470, 60], [470, 240], [50, 240], [50, 150]], dur: d.tot }];
        } else {
          [[[60, 175], [60, 240], [400, 240]], [[60, 125], [60, 60], [400, 60]]].forEach(function (P) { g.add(tubo(api, redondea(P, 9), 3, 2.4, mCable, 100)); });
          xs.forEach(function (x) { g.add(tubo(api, [[x, 60], [x, 115]], 3, 2.4, mCable, 8)); g.add(tubo(api, [[x, 185], [x, 240]], 3, 2.4, mCable, 8)); });
          g.add(pila(api, 60, 150, 40));
          rotulo(api, g, '+', 82, 132, 22, { tam: 15, negrita: true, color: '#C62828' }); rotulo(api, g, '−', 82, 168, 22, { tam: 15, negrita: true, color: '#212529' });
          rotulo(api, g, e.tV, 8, 200, 2, { tam: 14, negrita: true, color: '#212529', ancla: 'izq' });
          A.rutas = [
            { P: [[60, 150], [60, 60], [180, 60]], dur: d.tot }, { P: [[180, 60], [290, 60]], dur: d.i23 }, { P: [[290, 60], [400, 60]], dur: d.i3 },
            { P: [[180, 60], [180, 240]], dur: d.i1 }, { P: [[290, 60], [290, 240]], dur: d.i2 }, { P: [[400, 60], [400, 240]], dur: d.i3 },
            { P: [[400, 240], [290, 240]], dur: d.i3 }, { P: [[290, 240], [180, 240]], dur: d.i23 }, { P: [[180, 240], [60, 240], [60, 150]], dur: d.tot }];
        }
        xs.forEach(function (x, i) {
          var r = resistencia(api, x, serie ? 60 : 150, !serie, 70);
          r.bandas.forEach(function (m, k) { m.color.copy(api.color(e.franjas && e.franjas[i] ? e.franjas[i][k] : '#adb5bd')); });
          g.add(r.g);
          if (e.broken[i]) { g.add(tramo(api, serie ? [x - 14, 44] : [x - 16, 128], serie ? [x + 14, 76] : [x + 16, 172], 4, 16, 19, mRoj)); g.add(tramo(api, serie ? [x + 14, 44] : [x + 16, 128], serie ? [x - 14, 76] : [x - 16, 172], 4, 16, 19, mRoj)); }
          rotulo(api, g, e.tR[i], x, serie ? 30 : 46, 18, { tam: 14, negrita: true, color: '#212529' });
          g.add(foco(api, serie ? x : x + 44, serie ? 130 : 150, e.brillo[i], e.brillo[i] > 0));
          if (serie) rotulo(api, g, e.tVr[i], x, 172, 2, { tam: 13, negrita: true, color: '#A85200' });
          else rotulo(api, g, e.tIr[i], x - 7, 214, 2, { tam: 13, negrita: true, color: '#1864AB', ancla: 'der' });
        });
        /* el pie repite la nota bajo la figura: en una figura angosta se omite */
        if (api.kT < 1.15) rotulo(api, g, serie ? 'Un solo camino: la misma corriente pasa por todas' : 'Varios caminos: el voltaje es el mismo, la corriente se reparte', 260, serie ? 276 : 282, 2, { tam: 13, color: '#495057' });
      }
      flujo(A.F, A.rutas || [], api.RM ? 0 : ahora / 1000);
    }
  });
})();
