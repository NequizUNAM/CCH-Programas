/* FIL2-U1-T05 · 1.5 Ética aplicada y bioética (verificación 122)
   HERO: Jahr · Potter · Núremberg · Tuskegee · Belmont · Beauchamp y Childress · UNESCO · LGS · Jonas · Taylor
   Fuentes comprobadas (sin inventar): programa 2024 de Filosofía II (unidad 1: presentación, aprendizaje 2, temática 1.5,
   estrategia «Consumo responsable, un ejercicio de la libertad» y bibliografía: Rivero 2021, Jonas 1995, Taylor 2005);
   Ley General de Salud (Cámara de Diputados, última reforma DOF 15-01-2026), arts. 41 Bis, 51 Bis 1, 51 Bis 2, 75 Ter,
   166 Bis 1, 166 Bis 2, 166 Bis 3, 166 Bis 4 y 166 Bis 21, con sus notas de adición (extraídas del PDF oficial con PHP);
   UNESCO, Declaración Universal sobre Bioética y Derechos Humanos (19-10-2005; títulos de los arts. 3-17 y textos de los
   arts. 3 y 6, sitio de la UNESCO en español); SEP, «Bioethics and Moral Reasoning», § 1.2 (Beauchamp y Childress, 1979:
   los cuatro principios y su límite, § 1.2.2); CDC, «About the USPHS Syphilis Study» (399 + 201 hombres, sin
   consentimiento informado, fin en 1972, acuerdo de 10 millones de dólares, disculpa de 1997); Wikipedia en español:
   «Experimento Tuskegee» (afroestadounidenses, condado de Macon, penicilina en 1947, Washington Star, 25-07-1972),
   «Código de Núremberg» (20-08-1947, diez puntos, punto 1), «Informe Belmont» (30-09-1978) y «Bioética» (Jahr 1927,
   Potter 1970); Wikipedia en inglés: «Belmont Report» (Comisión Nacional creada por la National Research Act de 1974;
   tres principios y tres áreas de aplicación), «Nuremberg Code» (U.S. v. Brandt, «juicio de los médicos»),
   «Van Rensselaer Potter» (Bioethics: Bridge to the Future, 1971), «Hans Jonas» (1979; imperativo) y «Paul W. Taylor»
   (Respect for Nature, 1986; cuatro reglas). La balanza de la figura y los seis casos del laboratorio son recursos de
   esta página: cada caso se resuelve con una norma citada (LGS, Núremberg o Belmont); encuadre y rótulos comprobados
   con PHP. Conserva saltos de línea LF. */
(function () {
  'use strict';
  var T = FIL.svgTexto;
  var RMQ = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  /* ancho real de un texto: los renglones se parten según lo que mide */
  var CTX = null, FAM = 'system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif';
  function mide(t, fs, w) {
    try { if (!CTX) CTX = document.createElement('canvas').getContext('2d'); CTX.font = (w || 700) + ' ' + fs + 'px ' + FAM; return CTX.measureText(t).width; }
    catch (e) { return String(t).length * fs * 0.62; }
  }
  function renglonesPx(t, maxW, fs, w) {
    var ws = [], ls = [], l = '';
    String(t).split(' ').forEach(function (p) {
      while (p && mide(p, fs, w) > maxW) { var k = p.length; while (k > 1 && mide(p.slice(0, k), fs, w) > maxW) k--; ws.push(p.slice(0, k)); p = p.slice(k); }
      if (p) ws.push(p);
    });
    ws.forEach(function (p) { var c = l ? l + ' ' + p : p; if (l && mide(c, fs, w) > maxW) { ls.push(l); l = p; } else l = c; });
    if (l) ls.push(l);
    return ls.length ? ls : [''];
  }
  function esc1(t) { return String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }
  function escT(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function minus(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
  function f1(x) { return (Math.round(x * 10) / 10).toString(); }
  function f2(x) { return (Math.round(x * 100) / 100).toString(); }
  function sube(u) { return u <= 0 ? 0 : (u >= 1 ? 1 : (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2)); }
  /* reloj: llama paso(t) en cada cuadro durante ms milisegundos con las transiciones del motor (así se pausa cuando
     la figura no se ve); al terminar llama paso(ms). Con movimiento reducido salta al final. */
  function reloj(esc, ms, paso) {
    var t0 = performance.now(), px = {};
    Object.defineProperty(px, 'u', { get: function () { return 0; }, set: function (v) { paso(v >= 1 ? ms : Math.min(ms, performance.now() - t0)); } });
    esc.anima(px, { u: 1 }, RMQ ? 0 : ms);
  }
  function en3d(api) { return api.fig.getAttribute('data-modo') === '3d'; }

  /* ======================================================================
     Los cuatro principios de Beauchamp y Childress (1979), con las definiciones que da la SEP (traducción de esta página)
     ====================================================================== */
  var PRIN = [
    { id: 'auto', nombre: 'Autonomía', k: '#1D4ED8', tx: '#1E3A8A', pa: '#E7F1FB', c3: '#93C5FD',
      def: 'el valor de la autodirección respecto de la propia vida y las propias decisiones',
      info: '<p>Para Beauchamp y Childress, la autonomía es «el valor de la autodirección respecto de la propia vida y las propias decisiones» (SEP, «Bioethics and Moral Reasoning», § 1.2; traducción de esta página).</p><p>En la investigación, su exigencia central es el consentimiento: «Es absolutamente esencial el consentimiento voluntario del sujeto humano» (Código de Núremberg, punto 1).</p>' },
    { id: 'bene', nombre: 'Beneficencia', k: '#15803D', tx: '#14532D', pa: '#E6F6EA', c3: '#86EFAC',
      def: 'exige que mejoremos el bienestar de otras personas',
      info: '<p>La beneficencia «exige que mejoremos el bienestar de otras personas» (SEP, § 1.2; traducción de esta página).</p><p>En el Informe Belmont (1978), la beneficencia pide maximizar los beneficios de la investigación y minimizar los riesgos para quienes participan en ella.</p>' },
    { id: 'nomal', nombre: 'No maleficencia', k: '#B45309', tx: '#78350F', pa: '#FFF4E0', c3: '#FCD34D',
      def: 'nos obliga a evitar imponer daños a otras personas',
      info: '<p>La no maleficencia «nos obliga a evitar imponer daños a otras personas» (SEP, § 1.2; traducción de esta página).</p><p>El Código de Núremberg (1947) pide que todo experimento evite cualquier sufrimiento y daño, físico o mental, innecesario (punto 4).</p>' },
    { id: 'just', nombre: 'Justicia', k: '#6D28D9', tx: '#4C1D95', pa: '#EFEAFC', c3: '#C4B5FD',
      def: 'establece la obligación de dar a cada persona lo que le corresponde',
      info: '<p>La justicia «establece la obligación de dar a cada persona lo que le corresponde» (SEP, § 1.2; traducción de esta página).</p><p>En el Informe Belmont, una de las tres áreas de aplicación es la selección de quienes participan en una investigación: las cargas y los beneficios deben repartirse con equidad.</p>' }
  ];
  var IDP = {}; PRIN.forEach(function (p, k) { IDP[p.id] = k; });
  /* normas que resuelven los casos del laboratorio (paso 2) */
  var NORM = [
    { id: 'lgs512', nombre: 'LGS, art. 51 Bis 2', corto: 'Art. 51 Bis 2' },
    { id: 'lgs1664', nombre: 'LGS, art. 166 Bis 4', corto: 'Art. 166 Bis 4' },
    { id: 'nur', nombre: 'Código de Núremberg', corto: 'Núremberg' },
    { id: 'bel', nombre: 'Informe Belmont', corto: 'Belmont' }
  ];
  var IDN = {}; NORM.forEach(function (n, k) { IDN[n.id] = k; });
  /* seis casos (recurso de esta página): en cada platillo, un principio; gana el lado que respalda la norma */
  var CASOS = [
    { q: 'Una persona adulta, consciente y bien informada, no quiere que le hagan una cirugía que su médica le recomienda.', izq: 'auto', der: 'bene', gana: 'izq', n: 'lgs512',
      res: 'Pesa más la autonomía: «Los usuarios tienen derecho a decidir libremente sobre la aplicación de los procedimientos diagnósticos y terapéuticos ofrecidos» (LGS, art. 51 Bis 2).',
      por: 'La médica busca su bienestar (beneficencia), pero la persona decide: la LGS reconoce el derecho a «decidir libremente sobre la aplicación de los procedimientos diagnósticos y terapéuticos ofrecidos» (art. 51 Bis 2). Antes, tiene derecho a recibir información «suficiente, clara, oportuna, y veraz» sobre los riesgos y las alternativas (art. 51 Bis 1).' },
    { q: 'Llega a urgencias una persona inconsciente, sin familiar ni representante legal, y necesita atención inmediata para seguir con vida.', izq: 'auto', der: 'bene', gana: 'der', n: 'lgs512',
      res: 'Pesa más la beneficencia: si nadie puede autorizar, «el prestador de servicios de salud procederá de inmediato para preservar la vida y salud del usuario» (LGS, art. 51 Bis 2).',
      por: 'La persona no puede decidir, y no hay familiar ni representante que autorice. Para ese caso, el mismo artículo 51 Bis 2 dice que el personal de salud «procederá de inmediato para preservar la vida y salud del usuario, dejando constancia en el expediente clínico».' },
    { q: 'Una persona adulta escribió, ante dos testigos, que si llega a estar en situación terminal y no puede expresarse, no quiere recibir cierto tratamiento.', izq: 'bene', der: 'auto', gana: 'der', n: 'lgs1664',
      res: 'Pesa más la autonomía: toda persona mayor de edad puede expresar por escrito, ante dos testigos, su voluntad «de recibir o no cualquier tratamiento» (LGS, art. 166 Bis 4).',
      por: 'Es la voluntad anticipada del artículo 166 Bis 4: la persona decidió antes, por escrito y ante dos testigos, y puede revocar ese documento en cualquier momento. El artículo 166 Bis 3 añade el derecho a dar o no el consentimiento informado para tratamientos y cuidados paliativos.' },
    { q: 'Un equipo de investigación quiere probar un medicamento nuevo en personas sin decirles que forman parte de un estudio, porque así los resultados servirían más.', izq: 'auto', der: 'bene', gana: 'izq', n: 'nur',
      res: 'Pesa más la autonomía: «Es absolutamente esencial el consentimiento voluntario del sujeto humano» (Código de Núremberg, punto 1).',
      por: 'El beneficio para la ciencia no basta. El punto 1 del Código de Núremberg exige el consentimiento voluntario, y la Declaración de la UNESCO (2005) dice que los intereses y el bienestar de la persona «deberían tener prioridad con respecto al interés exclusivo de la ciencia o la sociedad» (art. 3).' },
    { q: 'Para no alterar sus resultados, un estudio no ofrece a sus participantes un tratamiento eficaz que ya existe para su enfermedad.', izq: 'bene', der: 'nomal', gana: 'der', n: 'nur',
      res: 'Pesa más la no maleficencia: un experimento debe evitar todo sufrimiento y daño, físico o mental, innecesario (Código de Núremberg, punto 4).',
      por: 'Es lo que pasó en el estudio de Tuskegee: no se ofreció tratamiento «incluso después de que la penicilina estuvo ampliamente disponible» (CDC). El punto 4 del Código de Núremberg pide evitar todo sufrimiento y daño innecesario, y el 10 pide detener el experimento si continuarlo puede causar daño.' },
    { q: 'Un estudio busca a sus participantes solo entre personas pobres, porque es más fácil y más barato reclutarlas.', izq: 'just', der: 'bene', gana: 'izq', n: 'bel',
      res: 'Pesa más la justicia: la selección de quienes participan debe repartir con equidad las cargas y los beneficios de la investigación (Informe Belmont).',
      por: 'Reclutar más rápido puede maximizar los beneficios del proyecto, pero el Informe Belmont trata la selección de participantes como un asunto de justicia: las cargas y los beneficios no pueden caer siempre sobre los mismos grupos. Su ejemplo es Tuskegee, cuyos participantes eran hombres afroestadounidenses pobres.' }
  ];
  var DEF_BA = 'Cada caso pone un principio en cada platillo. Resuélvelo en el laboratorio: la norma que lo decide cae como una pesa sobre el principio que pesa más.';
  /* BA: caso en curso (i) y su paso (0: principio, 1: norma); foco: caso que muestra la figura; th0: ángulo al empezar
     la transición; t2 y t3: tiempos en 2D y en 3D; A: inclinación máxima (rad); T: duración (ms) */
  var G3 = { A: 0.22, T: 1000, L: 1.7, PY: 2.2, H: 0.95, pr: 0.55 };
  var BA = { i: 0, paso: 0, fallos: {}, hechos: {}, terminados: [], foco: null, resuelto: false, th0: 0, t2: G3.T, t3: G3.T, raf: 0, corrida: 0 };
  function casoVis() { return CASOS[BA.foco == null ? BA.i : BA.foco]; }
  function thObj() { if (BA.foco == null || !BA.resuelto) return 0; return CASOS[BA.foco].gana === 'izq' ? G3.A : -G3.A; }
  function thEn(t) { return BA.th0 + (thObj() - BA.th0) * sube(t / G3.T); }
  function pesaEn(t) { return BA.resuelto ? sube(Math.min(1, t / (0.3 * G3.T))) : 0; }
  function franjaBa() {
    if (BA.foco == null) return DEF_BA;
    var c = CASOS[BA.foco];
    return BA.resuelto ? c.res : 'Caso ' + (BA.foco + 1) + ': en un platillo, la ' + minus(PRIN[IDP[c.izq]].nombre) + '; en el otro, la ' + minus(PRIN[IDP[c.der]].nombre) + '. ¿Cuál pesa más?';
  }
  /* geometría 2D: centro cx, pivote py, medio brazo L, largo de los hilos H, ancho del platillo pw */
  function g2(m) { return m ? { m: m, W: 400, cx: 200, py: 118, L: 128, H: 74, pw: 112, fs: 16 } : { m: m, W: 720, cx: 360, py: 104, L: 230, H: 82, pw: 150, fs: 15 }; }
  function engancha(G, lado, th) { return [G.cx + lado * G.L * Math.cos(th), G.py - lado * G.L * Math.sin(th)]; }
  function platillo2d(G, lado, pid, ganador, n) {
    var P = PRIN[IDP[pid]], w = G.pw, h = G.H, o = '<g data-pl="' + lado + '"><g data-id="' + pid + '">';
    o += '<path d="M0 0 L' + f1(-w / 2 + 8) + ' ' + h + ' M0 0 L' + f1(w / 2 - 8) + ' ' + h + '" stroke="#64748B" stroke-width="1.6" fill="none"/>';
    o += '<path d="M' + f1(-w / 2) + ' ' + h + ' H' + f1(w / 2) + ' Q' + f1(w / 2 - 10) + ' ' + (h + 16) + ' ' + f1(w / 2 - 26) + ' ' + (h + 16) + ' H' + f1(-w / 2 + 26) + ' Q' + f1(-w / 2 + 10) + ' ' + (h + 16) + ' ' + f1(-w / 2) + ' ' + h + ' Z" fill="' + P.c3 + '" stroke="' + P.k + '" stroke-width="2"/>';
    var ls = renglonesPx(P.nombre, w + 30, G.fs + 1, 700);
    ls.forEach(function (l, j) { o += T(0, h + 40 + j * (G.fs + 4), l, { s: G.fs + 1, c: P.tx }); });
    o += '</g>';
    if (ganador) {
      var N = NORM[IDN[n]], ww = Math.max(70, Math.ceil(mide(N.corto, G.fs - 1, 800)) + 18);
      o += '<g data-pe="1" opacity="' + f2(pesaEn(BA.t2)) + '"><rect x="' + f1(-ww / 2) + '" y="' + (h - 30) + '" width="' + ww + '" height="30" rx="6" fill="#FDEAEA" stroke="#C92A2A" stroke-width="2"/>' + T(0, h - 10, N.corto, { s: G.fs - 1, w: 800, c: '#991B1B' }) + '</g>';
    }
    return o + '</g>';
  }
  function svgBal(api) {
    var m = !!(api && api.movil), G = g2(m), W = G.W, s = '', c = casoVis(), th = thEn(BA.t2);
    var t1 = BA.foco == null ? 'La balanza de los principios' : 'Caso ' + (BA.foco + 1) + (BA.resuelto ? ': resuelto' : ': ¿cuál pesa más?');
    s += T(W / 2, 30, t1, { s: m ? 17 : 16, c: '#334155' });
    var yB = G.py + G.H + 170;
    /* base, columna y pivote */
    s += '<g data-id="norma"><rect x="' + (G.cx - 70) + '" y="' + yB + '" width="140" height="16" rx="5" fill="#E2E8F0" stroke="#64748B" stroke-width="2"/>';
    s += '<rect x="' + (G.cx - 7) + '" y="' + (G.py + 6) + '" width="14" height="' + (yB - G.py - 6) + '" rx="3" fill="#CBD5E1" stroke="#64748B" stroke-width="2"/>';
    s += '<g data-br="1" transform="rotate(' + f2(-th * 180 / Math.PI) + ' ' + G.cx + ' ' + G.py + ')"><rect x="' + (G.cx - G.L - 8) + '" y="' + (G.py - 5) + '" width="' + (2 * G.L + 16) + '" height="10" rx="5" fill="#94A3B8" stroke="#475569" stroke-width="2"/>' +
      '<path d="M' + G.cx + ' ' + (G.py - 6) + ' L' + G.cx + ' ' + (G.py - 46) + '" stroke="#C92A2A" stroke-width="4" stroke-linecap="round"/></g>';
    s += '<circle cx="' + G.cx + '" cy="' + G.py + '" r="9" fill="#F8FAFC" stroke="#475569" stroke-width="2.5"/></g>';
    [-1, 1].forEach(function (lado) {
      var pid = lado < 0 ? c.izq : c.der, gan = BA.resuelto && BA.foco != null && (c.gana === 'izq') === (lado < 0), p = engancha(G, lado, th);
      s += '<g data-cuelga="' + lado + '" transform="translate(' + f1(p[0]) + ' ' + f1(p[1]) + ')">' + platillo2d(G, lado, pid, gan, c.n) + '</g>';
    });
    /* franja: qué muestra la figura (alto fijo: el del texto más largo) */
    var sx = m ? 14 : 20, sw = W - 2 * sx, fsS = m ? 16 : 15, yS = yB + 34, fl = renglonesPx(franjaBa(), sw - 28, fsS, 600);
    var vars = [DEF_BA]; CASOS.forEach(function (x, j) { vars.push(x.res, 'Caso ' + (j + 1) + ': en un platillo, la ' + minus(PRIN[IDP[x.izq]].nombre) + '; en el otro, la ' + minus(PRIN[IDP[x.der]].nombre) + '. ¿Cuál pesa más?'); });
    var nS = Math.max.apply(null, vars.map(function (x) { return renglonesPx(x, sw - 28, fsS, 600).length; })), hS = 18 + nS * (fsS + 5);
    var rojo = BA.resuelto && BA.foco != null;
    s += '<rect x="' + sx + '" y="' + yS + '" width="' + sw + '" height="' + hS + '" rx="10" fill="' + (rojo ? '#FDEAEA' : '#FFFFFF') + '" stroke="' + (rojo ? '#C92A2A' : '#CBD5E1') + '" stroke-width="2"/>';
    var y0 = yS + 24 + Math.round((nS - fl.length) * (fsS + 5) / 2);
    fl.forEach(function (l, j) { s += T(W / 2, y0 + j * (fsS + 5), escT(l), { s: fsS, w: 600, c: rojo ? '#991B1B' : '#334155' }); });
    var H = yS + hS + 12;
    var al = 'Balanza con un principio en cada platillo: a la izquierda, ' + minus(PRIN[IDP[c.izq]].nombre) + '; a la derecha, ' + minus(PRIN[IDP[c.der]].nombre) + '. ' + franjaBa();
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  function pon2dBa(api, t) {
    BA.t2 = t;
    var svg = api.fig.querySelector('.f23__2d svg'); if (!svg) return;
    var G = g2(!!api.movil), th = thEn(t);
    var br = svg.querySelector('[data-br]'); if (br) br.setAttribute('transform', 'rotate(' + f2(-th * 180 / Math.PI) + ' ' + G.cx + ' ' + G.py + ')');
    [].forEach.call(svg.querySelectorAll('[data-cuelga]'), function (g) { var p = engancha(G, +g.getAttribute('data-cuelga'), th); g.setAttribute('transform', 'translate(' + f1(p[0]) + ' ' + f1(p[1]) + ')'); });
    [].forEach.call(svg.querySelectorAll('[data-pe]'), function (g) { g.setAttribute('opacity', f2(pesaEn(t))); });
  }
  function corre2dBa(api) {
    if (BA.raf) cancelAnimationFrame(BA.raf);
    BA.raf = 0;
    if (RMQ || api.fig.getAttribute('data-modo') !== '2d') { pon2dBa(api, G3.T); return; }
    pon2dBa(api, 0);
    var t0 = performance.now();
    /* el tiempo se mide con performance.now(): la marca de requestAnimationFrame puede quedar antes de t0 */
    (function paso() {
      var t = Math.min(G3.T, Math.max(0, performance.now() - t0)); pon2dBa(api, t);
      if (t < G3.T) BA.raf = requestAnimationFrame(paso); else BA.raf = 0;
    })();
  }
  /* 3D: base, columna, brazo que gira en z (positivo: baja el platillo izquierdo) y dos platillos que cuelgan siempre
     verticales de los extremos del brazo; la pesa roja aparece sobre el platillo que gana. */
  function escenaBal(esc, M, api) {
    var RGB = M.color.rgb, d = {}, EM = api.movil, L = G3.L, PY = G3.PY, H = G3.H;
    esc.agrega(M.caja(4.8, 0.04, 1.8, { color: '#F8FAFC', arista: '#CBD5E1', pos: [0, -0.02, 0], selec: false, capa: -2 }));
    esc.agrega(M.grupo([
      M.caja(1.4, 0.14, 0.8, { color: '#E2E8F0', arista: '#64748B', pos: [0, 0.07, 0] }),
      M.cilindro(0.07, 0.07, PY - 0.14, 16, { color: '#CBD5E1', arista: '#64748B', pos: [0, 0.14 + (PY - 0.14) / 2, 0] }),
      M.esfera(0.11, 10, 14, { color: '#F8FAFC', arista: '#475569', pos: [0, PY, 0] })
    ], { id: 'norma' }));
    d.brazo = M.grupo([
      M.caja(2 * L + 0.16, 0.09, 0.14, { color: '#94A3B8', arista: '#475569' }),
      M.caja(0.05, 0.42, 0.05, { color: '#E03131', arista: '#991B1B', pos: [0, 0.26, 0] }),
      M.esfera(0.06, 8, 10, { color: '#64748B', pos: [-L, 0, 0] }), M.esfera(0.06, 8, 10, { color: '#64748B', pos: [L, 0, 0] })
    ], { id: 'norma', pos: [0, PY, 0.09] });
    esc.agrega(d.brazo);
    d.pl = []; d.platos = []; d.pesas = []; d.etq = [];
    [-1, 1].forEach(function (lado) {
      var hilos = [90, 210, 330].map(function (a) { var r = G3.pr * 0.9, q = a * Math.PI / 180; return M.linea([[0, 0, 0], [r * Math.cos(q), -H, r * Math.sin(q)]], { color: '#64748B', ancho: 1.6 }); });
      var plato = M.cilindro(G3.pr, G3.pr * 0.82, 0.08, 24, { color: '#E2E8F0', arista: '#64748B', pos: [0, -H, 0] });
      var pesa = M.caja(0.42, 0.3, 0.32, { color: '#FCA5A5', arista: '#C92A2A', pos: [0, -H + 0.04 + 0.15, 0], visible: false });
      var g = M.grupo(hilos.concat([plato, pesa]), { pos: [lado * L, PY, 0.09] });
      d.pl.push(g); d.platos.push(plato); d.pesas.push(pesa); esc.agrega(g);
      var e = M.etiqueta([lado * L, PY - H - 0.4, 0.4], '', { etqColor: RGB('#64748B'), etqTexto: '#334155' });
      d.etq.push(e); esc.agrega(e);
    });
    d.eNorma = M.etiqueta([0, PY + 0.75, 0], '', { id: 'norma', etqColor: RGB('#C92A2A'), etqTexto: '#991B1B', visible: false });
    esc.agrega(d.eNorma);
    d.pon = function (t) {
      BA.t3 = t;
      var c = casoVis(), th = thEn(t), pe = pesaEn(t);
      d.brazo.rot = [0, 0, th];
      [-1, 1].forEach(function (lado, q) {
        var pid = lado < 0 ? c.izq : c.der, P = PRIN[IDP[pid]], gan = BA.resuelto && BA.foco != null && (c.gana === 'izq') === (lado < 0);
        d.pl[q].pos = [lado * L * Math.cos(th), PY + lado * L * Math.sin(th), 0.09];
        d.pl[q].id = pid;
        d.platos[q].color = RGB(P.c3); d.platos[q].arista = RGB(P.k);
        d.pesas[q].visible = gan && pe > 0.5;
        var e = d.etq[q]; e.id = pid; e.texto = P.nombre; e.etqColor = RGB(P.k); e.etqTexto = P.tx;
        e.pos = [lado * L * Math.cos(th) + (EM ? -lado * 0.15 : 0), PY + lado * L * Math.sin(th) - H - (EM ? 0.78 : 0.4), 0.4];
      });
      var res = BA.resuelto && BA.foco != null;
      d.eNorma.visible = res && pe > 0.5;
      if (res) d.eNorma.texto = 'Pesa más: ' + PRIN[IDP[c.gana === 'izq' ? c.izq : c.der]].nombre + ' (' + NORM[IDN[c.n]].corto + ')';
    };
    d.corre = function (anima) {
      var tok = ++BA.corrida;
      if (anima === false || !en3d(api)) { d.pon(G3.T); esc.pide(); return; }
      d.pon(0); esc.pide();
      reloj(esc, G3.T, function (t) { if (tok === BA.corrida) d.pon(t); });
    };
    d.corre(false);
    esc.datos = d;
  }
  /* cambia lo que muestra la figura: parte del ángulo actual del brazo */
  function fijaBa(foco, resuelto) {
    var api = FIL.figs.balanza, t = api && en3d(api) ? BA.t3 : BA.t2;
    BA.th0 = thEn(t);
    BA.foco = foco; BA.resuelto = !!resuelto; BA.t2 = 0; BA.t3 = 0;
    if (!api) return;
    if (api.redibuja2d) api.redibuja2d();
    corre2dBa(api);
    if (api.esc && api.esc.datos) api.esc.datos.corre();
  }
  function modoBa(m, api) {
    if (BA.foco == null) return;
    BA.th0 = 0;
    if (m === '2d') { if (api.redibuja2d) api.redibuja2d(); corre2dBa(api); } else if (api.esc && api.esc.datos) api.esc.datos.corre();
  }
  function selBa(id, api) { if (api.esc) api.esc.pide(); }
  var NORMA_INFO = '<p>La balanza es un recurso de esta página. Beauchamp y Childress advierten que «los cuatro principios por sí solos no suelen poder dar una guía concreta para la acción» (SEP, § 1.2.2; traducción de esta página): hay que precisarlos y sopesarlos en cada caso.</p><p>En el laboratorio, la pesa es una norma: la Ley General de Salud, el Código de Núremberg o el Informe Belmont. La norma dice qué está permitido u obligado; la discusión ética sobre el caso puede seguir abierta.</p>';
  function calculoBa() {
    var c = CASOS[BA.i], fin = BA.terminados.indexOf(BA.i) >= 0, G = PRIN[IDP[c.gana === 'izq' ? c.izq : c.der]], N = NORM[IDN[c.n]], fa = BA.fallos[BA.i] || [0, 0], o = '<ol class="fil-pasos2">';
    o += '<li data-k="d"><b>Datos.</b> Caso ' + (BA.i + 1) + ': ' + c.q + '</li>';
    o += '<li data-k="f"><b>Platillos.</b> <b style="color:' + PRIN[IDP[c.izq]].tx + '">' + PRIN[IDP[c.izq]].nombre + '</b> (' + PRIN[IDP[c.izq]].def + ') frente a <b style="color:' + PRIN[IDP[c.der]].tx + '">' + PRIN[IDP[c.der]].nombre + '</b> (' + PRIN[IDP[c.der]].def + ').</li>';
    o += '<li data-k="c"><b>Pesa más.</b> ' + (BA.paso >= 1 || fin ? '<b style="color:' + G.tx + '">' + G.nombre + '</b>' : '<span class="fil-di__na">elige el principio que pesa más</span>') + '</li>';
    o += '<li data-k="v"><b>Norma.</b> ' + (fin ? N.nombre : '<span class="fil-di__na">' + (BA.paso >= 1 ? 'elige la norma que lo respalda' : 'primero, el principio') + '</span>') + (fa[0] + fa[1] ? ' · intentos fallidos en este caso: ' + (fa[0] + fa[1]) : '') + '</li>';
    o += '<li data-k="r"><b>Resultado.</b> ' + (fin ? '<span class="fil-fr__res">' + G.nombre + ' (' + N.nombre + ').</span> ' + c.por : 'Completa los dos pasos.') + '</li>';
    return o + '</ol>';
  }
  function labBal(el) {
    el.innerHTML = '<div class="fil-pi fil-ar fil-vi"><p class="fil-pi__marc" aria-live="polite"></p><div class="fil-pi__q"><span class="fil-pi__n"></span><p class="fil-pi__txt"></p></div>' +
      '<p class="fil-ar__preg" aria-live="polite"></p>' +
      '<div class="fil-pi__ops" data-g="p" role="group" aria-label="¿Qué principio pesa más?"></div>' +
      '<div class="fil-pi__ops" data-g="n" role="group" aria-label="¿Qué norma lo respalda?" hidden>' + NORM.map(function (n) { return '<button type="button" class="fil-pi__op" data-n="' + n.id + '" style="--k:#C92A2A">' + n.nombre + '</button>'; }).join('') + '</div>' +
      '<div class="fil-pi__fb" aria-live="polite"></div><div class="fil-ar__calc" aria-live="polite"></div>' +
      '<div class="fil-pi__acc"><button type="button" class="btn-lab" data-a="sig" disabled>Siguiente caso</button><button type="button" class="btn-lab btn-lab--sec" data-a="reset">Reiniciar</button></div></div>';
    var marc = el.querySelector('.fil-pi__marc'), num = el.querySelector('.fil-pi__n'), txt = el.querySelector('.fil-pi__txt'), preg = el.querySelector('.fil-ar__preg'), fb = el.querySelector('.fil-pi__fb'), calc = el.querySelector('.fil-ar__calc'), sig = el.querySelector('[data-a="sig"]');
    var gP = el.querySelector('[data-g="p"]'), gN = el.querySelector('[data-g="n"]');
    function terminado(i) { return BA.terminados.indexOf(i) >= 0; }
    function sinError() { return Object.keys(BA.hechos).filter(function (k) { return BA.hechos[k]; }).length; }
    function pinta() {
      var c = CASOS[BA.i], fin = terminado(BA.i), todo = BA.terminados.length === CASOS.length, gid = c.gana === 'izq' ? c.izq : c.der;
      marc.innerHTML = todo ? '<b>Terminaste.</b> Casos resueltos sin ningún error: <b class="fil-fr__res">' + sinError() + ' de ' + CASOS.length + '</b>.' : 'Casos resueltos: ' + BA.terminados.length + ' de ' + CASOS.length + ' · sin ningún error: <b>' + sinError() + '</b>.';
      num.textContent = 'Caso ' + (BA.i + 1) + ' de ' + CASOS.length;
      txt.textContent = '«' + c.q + '»';
      preg.innerHTML = fin ? '<b>Resultado:</b> pesa más la <b style="color:' + PRIN[IDP[gid]].tx + '">' + minus(PRIN[IDP[gid]].nombre) + '</b> (' + NORM[IDN[c.n]].nombre + ').' : (BA.paso === 0 ? '<b>Paso 1.</b> Según la norma que se aplica a este caso, ¿qué principio pesa más?' : '<b>Paso 2.</b> ¿Qué norma respalda a la <b style="color:' + PRIN[IDP[gid]].tx + '">' + minus(PRIN[IDP[gid]].nombre) + '</b> en este caso?');
      gP.innerHTML = [c.izq, c.der].map(function (pid) { var P = PRIN[IDP[pid]], bien = (BA.paso >= 1 || fin) && pid === gid; return '<button type="button" class="fil-pi__op' + (bien ? ' bien' : '') + '" data-p="' + pid + '" style="--k:' + P.k + '" aria-pressed="' + (bien ? 'true' : 'false') + '"' + (BA.paso >= 1 || fin ? ' disabled' : '') + '>' + P.nombre + '</button>'; }).join('');
      gN.hidden = BA.paso === 0 && !fin;
      [].forEach.call(gN.querySelectorAll('[data-n]'), function (b) {
        var bien = fin && b.getAttribute('data-n') === c.n;
        b.classList.toggle('bien', bien); b.classList.remove('mal'); b.setAttribute('aria-pressed', bien ? 'true' : 'false'); b.disabled = fin;
      });
      sig.disabled = !fin || todo; sig.textContent = todo ? 'Todos los casos resueltos' : 'Siguiente caso';
      calc.innerHTML = calculoBa();
    }
    function marca(b) { if (b) { b.classList.add('mal'); b.setAttribute('aria-pressed', 'true'); } }
    function falla(k) { var f = BA.fallos[BA.i] = BA.fallos[BA.i] || [0, 0]; f[k]++; }
    function principio(pid) {
      var c = CASOS[BA.i], gid = c.gana === 'izq' ? c.izq : c.der; if (BA.paso !== 0 || terminado(BA.i)) return;
      if (pid === gid) { BA.paso = 1; fb.innerHTML = '<b class="fil-ok">✓ Correcto:</b> pesa más la <b style="color:' + PRIN[IDP[gid]].tx + '">' + minus(PRIN[IDP[gid]].nombre) + '</b>. Ahora elige la norma que lo respalda.'; pinta(); }
      else {
        falla(0);
        fb.innerHTML = '<b class="fil-no">✗ Aún no:</b> en este caso la norma no le da más peso a la <b>' + minus(PRIN[IDP[pid]].nombre) + '</b>. Vuelve a leer quién puede decidir y qué daño o beneficio está en juego.';
        pinta(); marca(gP.querySelector('[data-p="' + pid + '"]'));
      }
    }
    function norma(nid) {
      var c = CASOS[BA.i]; if (BA.paso !== 1 || terminado(BA.i)) return;
      if (nid === c.n) {
        BA.terminados.push(BA.i);
        if (!(BA.i in BA.hechos)) { var fa = BA.fallos[BA.i] || [0, 0]; BA.hechos[BA.i] = !(fa[0] + fa[1]); }
        fb.innerHTML = '<b class="fil-ok">✓ Correcto.</b> ' + c.por;
        fijaBa(BA.i, true);
        pinta();
      } else {
        falla(1);
        fb.innerHTML = '<b class="fil-no">✗ Aún no:</b> ' + (nid.indexOf('lgs') === 0 ? 'ese artículo de la Ley General de Salud trata otra situación. ' : 'ese documento no es el que resuelve este caso. ') + 'Pistas: el art. 51 Bis 2 trata de decidir sobre los procedimientos ofrecidos y de las urgencias; el 166 Bis 4, de la voluntad escrita ante dos testigos; Núremberg, del consentimiento y del daño en los experimentos; Belmont, de cómo se elige a quienes participan.';
        pinta(); marca(gN.querySelector('[data-n="' + nid + '"]'));
      }
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-p')) principio(b.getAttribute('data-p'));
      else if (b.hasAttribute('data-n')) norma(b.getAttribute('data-n'));
      else if (b.getAttribute('data-a') === 'sig') {
        for (var t = 1; t <= CASOS.length; t++) { var j = (BA.i + t) % CASOS.length; if (!terminado(j)) { BA.i = j; break; } }
        BA.paso = 0; fb.innerHTML = ''; fijaBa(BA.i, false); pinta();
      } else if (b.getAttribute('data-a') === 'reset') { BA.i = 0; BA.paso = 0; BA.fallos = {}; BA.hechos = {}; BA.terminados = []; fb.innerHTML = ''; fijaBa(null, false); pinta(); }
    });
    FIL.labs = FIL.labs || {};
    FIL.labs.balanza = { estado: BA, casos: CASOS, principios: PRIN, normas: NORM, principio: principio, norma: norma, pinta: pinta, calculo: calculoBa, fija: fijaBa, geo: { g3: G3, g2d: g2, th: thEn } };
    pinta();
  }

  var CATS_P = PRIN.map(function (p) { return { id: p.id, nombre: p.nombre, color: p.k }; });

  FIL.pagina({
    area: 'FIL', color: '#0F766E',
    hero: { pregunta: 'Cuando la medicina y la ciencia pueden hacer tanto por nuestra vida y nuestro cuerpo, ¿quién decide qué se debe hacer?', deco: ['βίος', 'ἦθος', '⚖', '¿?', 'bio-ethics', '∴', '✓', '≠'] },
    secciones: [
      {
        id: 'aplicada', nav: '1. Ética aplicada', apr: 2, titulo: 'De la reflexión a los dilemas: la ética aplicada', color: '#0F766E',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: para abrir el tema', h: 'Imagina que un familiar tuyo está muy enfermo y el médico propone un tratamiento que él no quiere. ¿Quién debería decidir? ¿Por qué? Escribe dos o tres renglones; al terminar la página, vuelve a leerlos.' },
          { t: 'p', h: ['La quinta temática del programa, «Ética aplicada y bioética», sirve al segundo aprendizaje de la unidad: «Comprende los dilemas éticos, bioéticos y socioambientales mediante el análisis crítico de las prácticas sociales de nuestro tiempo».', 'La presentación de la unidad explica por qué la ética no se queda en la teoría:'] },
          { t: 'cita', txt: 'La Ética como disciplina filosófica reflexiona sobre la realidad moral a la que se enfrenta la humanidad de manera cotidiana. Dicha reflexión no se restringe únicamente al ámbito teórico, sino que tiene una finalidad práctica, cuando cuestiona críticamente aquellos aspectos que ponen en evidencia la ausencia de sentido expresada en la violencia, las asimetrías y la crisis socioambiental, como maneras equívocas de las relaciones entre los seres humanos y con la naturaleza.', autor: 'CCH-UNAM', obra: 'Programas de Estudio 2024. Filosofía I-II', ref: 'Filosofía II, unidad 1, presentación', nota: 'Y continúa: «Para transformar esta realidad es necesaria la creación de nuevos valores, principios morales y paradigmas éticos».' },
          { t: 'p', h: 'En esta página, «ética aplicada» nombra esa finalidad práctica: llevar los conceptos de las temáticas anteriores (libertad, responsabilidad, principios) a problemas concretos de nuestro tiempo. El programa nombra tres clases de dilemas, y esta página trata ejemplos de cada una:' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '⚕', tit: 'Dilemas bioéticos', tag: 'La vida y la salud', color: '#0F766E', h: '¿Quién decide sobre un tratamiento? ¿Qué se puede hacer al final de la vida? ¿Con qué reglas se investiga en seres humanos? Secciones 2 a 5.' },
            { ico: '⚖', tit: 'Dilemas éticos', tag: 'Personas e instituciones', color: '#1D4ED8', h: 'Las normas que hoy protegen a las personas nacieron de abusos: los experimentos nazis, el estudio de Tuskegee. Sección 3.' },
            { ico: '🌱', tit: 'Dilemas socioambientales', tag: 'La naturaleza y el futuro', color: '#15803D', h: 'Hans Jonas y Paul Taylor, de la bibliografía del programa, extienden la responsabilidad a las generaciones futuras y a todos los seres vivos. Sección 6.' }
          ] },
          { t: 'nota', k: 'tip', h: '<b>Para el profesorado.</b> El programa recomienda <i>Introducción a la bioética. Desde una perspectiva filosófica</i>, de P. Rivero (FCE, 2021), y sugiere la estrategia «Consumo responsable, un ejercicio de la libertad», que abarca las temáticas 1.4 a 1.6 y usa a Paul Taylor, <i>La ética del respeto a la naturaleza</i> (UNAM, 2005).' }
        ]
      },
      {
        id: 'origen', nav: '2. Origen', apr: 2, titulo: 'De dónde viene la palabra «bioética»', color: '#1D4ED8',
        bloques: [
          { t: 'p', h: 'La palabra tiene dos padres. Según la Wikipedia en español («Bioética»), «El término fue utilizado por primera vez en 1927 por Fritz Jahr, quien lo aplicó en un artículo sobre la relación ética del ser humano con las plantas y los animales». Jahr (1895-1953) fue un teólogo, pastor y maestro alemán de Halle.' },
          { t: 'p', h: 'Más tarde, «en 1970, el bioquímico estadounidense dedicado a la oncología Van Rensselaer Potter utilizó el término <i>bio-ethics</i> en un artículo sobre "la ciencia de la supervivencia"» (misma fuente). Al año siguiente publicó el libro <i>Bioethics: Bridge to the Future</i> («Bioética: puente hacia el futuro», Prentice-Hall, 1971). En 1988 Potter prefirió hablar de «bioética global», por la confusión y la apropiación del término en la medicina (Wikipedia en inglés, «Van Rensselaer Potter»).' },
          { t: 'nota', k: 'dato', h: '<b>Dos sentidos.</b> Jahr y Potter pensaban en la vida en general: plantas, animales, supervivencia. Hoy «bioética» se usa sobre todo para la ética de la medicina y de la investigación en seres humanos, el sentido que Potter quiso dejar atrás con su «bioética global». Esta página trata los dos: la medicina y la investigación en las secciones 3 a 5, y la naturaleza en la 6.' },
          { t: 'linea', items: [
            { a: '1927', tit: 'Jahr: «Bio-Ethik»', color: '#1D4ED8', h: 'Primer uso del término, en un artículo sobre la relación ética del ser humano con las plantas y los animales.', tag: 'Alemania' },
            { a: '1947', tit: 'Código de Núremberg', color: '#9F1239', h: 'Publicado el 20 de agosto de 1947, tras el «juicio de los médicos» (Estados Unidos contra Brandt). Diez puntos; el primero, el consentimiento voluntario.', tag: 'Investigación' },
            { a: '1970-71', tit: 'Potter: <i>bio-ethics</i>', color: '#1D4ED8', h: 'Artículo sobre «la ciencia de la supervivencia» (1970) y libro <i>Bioethics: Bridge to the Future</i> (1971).', tag: 'Estados Unidos' },
            { a: '1972', tit: 'Termina el estudio de Tuskegee', color: '#9F1239', h: 'Después de 40 años sin tratamiento ni consentimiento informado, la prensa lo da a conocer y el estudio se detiene.', tag: 'Investigación' },
            { a: '1978', tit: 'Informe Belmont', color: '#9F1239', h: 'Publicado el 30 de septiembre de 1978 por la Comisión Nacional creada en 1974. Tres principios: respeto a las personas, beneficencia y justicia.', tag: 'Investigación' },
            { a: '1979', tit: 'Beauchamp y Childress', color: '#6D28D9', h: '<i>Principles of Biomedical Ethics</i>: autonomía, beneficencia, no maleficencia y justicia. El mismo año, Jonas publica <i>El principio de responsabilidad</i>.', tag: 'Principios' },
            { a: '2005', tit: 'Declaración de la UNESCO', color: '#0F766E', h: 'Declaración Universal sobre Bioética y Derechos Humanos, adoptada el 19 de octubre de 2005 en París.', tag: 'Internacional' },
            { a: '2009-2022', tit: 'Ley General de Salud', color: '#9A4A00', h: 'Cuidados paliativos y voluntad ante el final de la vida (2009), comités de bioética y de ética en investigación (2011), voluntad anticipada (2022).', tag: 'México' }
          ] }
        ]
      },
      {
        id: 'investigacion', nav: '3. Investigación', apr: 2, titulo: 'Abusos que dieron origen a reglas: Núremberg, Tuskegee y Belmont', color: '#9F1239',
        bloques: [
          { t: 'p', h: 'Después de la Segunda Guerra Mundial se juzgó en Núremberg a médicos acusados de experimentar con seres humanos durante el régimen nazi. Ese proceso, el «juicio de los médicos» (Estados Unidos contra Brandt), terminó con una sentencia que el 20 de agosto de 1947 fijó diez puntos para la experimentación en seres humanos: el Código de Núremberg. El primero dice:' },
          { t: 'cita', txt: 'Es absolutamente esencial el consentimiento voluntario del sujeto humano.', autor: 'Código de Núremberg', obra: 'punto 1', ref: '1947', nota: 'Traducción de la Wikipedia en español. El punto sigue: la persona debe tener capacidad legal, decidir sin coacción y conocer la naturaleza del experimento, sus riesgos y sus efectos.' },
          { t: 'acordeon', items: [
            { tit: 'Los diez puntos del Código (resumen de esta página)', h: '<ol><li>El consentimiento voluntario e informado es esencial.</li><li>El experimento debe dar resultados útiles para la sociedad que no se puedan obtener de otro modo.</li><li>Debe basarse en experimentos previos con animales y en lo que se sabe de la enfermedad.</li><li>Debe evitar todo sufrimiento y daño, físico o mental, innecesario.</li><li>No debe hacerse si se espera que cause la muerte o una lesión incapacitante.</li><li>El riesgo nunca debe superar la importancia humanitaria del problema.</li><li>Hay que preparar todo para proteger a la persona incluso de daños remotos.</li><li>Solo personas científicamente calificadas pueden realizarlo.</li><li>La persona puede abandonar el experimento si siente que no puede continuar.</li><li>Quien lo dirige debe detenerlo si continuar puede causar daño, discapacidad o muerte.</li></ol><p>La Wikipedia en inglés advierte que el Código «no ha sido aceptado oficialmente como ley por ninguna nación».</p>' }
          ] },
          { t: 'h', h: 'El estudio de Tuskegee (1932-1972)' },
          { t: 'p', h: 'El Servicio de Salud Pública de Estados Unidos estudió en el condado de Macon, Alabama, la evolución de la sífilis sin tratamiento. Según los CDC, participaron 399 hombres con sífilis y 201 sin la enfermedad, como grupo de control; la Wikipedia en español precisa que eran varones afroestadounidenses, en su mayoría aparceros analfabetos.' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '✗', tit: 'Sin consentimiento', tag: 'CDC', color: '#9F1239', h: 'Los investigadores no recabaron el consentimiento informado de los participantes.' },
            { ico: '💊', tit: 'Sin tratamiento', tag: 'CDC · 1947', color: '#B45309', h: 'No se les ofreció tratamiento «incluso después de que la penicilina estuvo ampliamente disponible» (CDC; traducción de esta página). Hacia 1947 ya era el tratamiento principal de la sífilis (Wikipedia en español).' },
            { ico: '1972', tit: 'Fin y reparación', tag: 'CDC', color: '#1D4ED8', h: 'Terminó en 1972, cuando lo dio a conocer la prensa (el <i>Washington Star</i>, el 25 de julio). Hubo un acuerdo de 10 millones de dólares, y en 1997 el presidente Clinton pidió disculpas formalmente.' }
          ] },
          { t: 'h', h: 'El Informe Belmont (1978)' },
          { t: 'p', h: 'En 1974, la National Research Act de Estados Unidos creó la Comisión Nacional para la Protección de los Sujetos Humanos ante la Investigación Biomédica y de Comportamiento. Su informe, publicado el 30 de septiembre de 1978, surgió «en parte» por los problemas éticos del estudio de Tuskegee (Wikipedia en inglés). Propone tres principios y tres áreas de aplicación:' },
          { t: 'tabla', cab: ['Principio', 'Qué pide (según la Wikipedia en español)'], filas: [
            ['<b style="color:#1E3A8A">Respeto a las personas</b>', 'Proteger la autonomía de todas las personas y tratarlas con cortesía y respeto, teniendo en cuenta el consentimiento informado.'],
            ['<b style="color:#14532D">Beneficencia</b>', 'Maximizar los beneficios del proyecto de investigación y minimizar los riesgos para quienes participan.'],
            ['<b style="color:#4C1D95">Justicia</b>', 'Usar procedimientos razonables, no explotadores y bien considerados, que se administren con equidad.']
          ], pie: 'Áreas de aplicación: el consentimiento informado (información, comprensión y voluntariedad), la evaluación de riesgos y beneficios, y la selección de los sujetos de investigación (Wikipedia en inglés, «Belmont Report»).' },
          { t: 'clasifica', tit: '¿Qué punto se violó?', h: 'Relaciona cada hecho del estudio de Tuskegee con la exigencia que no se cumplió. Todos los hechos vienen de los CDC y de la Wikipedia; la clasificación es un ejercicio de esta página.', cats: [{ id: 'cons', nombre: 'Consentimiento informado', color: '#1D4ED8' }, { id: 'dano', nombre: 'Evitar el daño', color: '#B45309' }, { id: 'sel', nombre: 'Selección justa', color: '#6D28D9' }], items: [
            { txt: 'A los participantes no se les pidió su consentimiento informado.', cat: 'cons', por: 'Lo dicen los CDC. El Código de Núremberg lo exige en su punto 1.' },
            { txt: 'No se les dio penicilina, aunque desde 1947 era el tratamiento principal de la sífilis.', cat: 'dano', por: 'Se les dejó sufrir un daño evitable: el punto 4 de Núremberg pide evitar todo sufrimiento y daño innecesario.' },
            { txt: 'Todos los participantes eran hombres afroestadounidenses pobres de una sola región.', cat: 'sel', por: 'El Informe Belmont trata la selección de los sujetos como un asunto de justicia; su sección de justicia describe precisamente el caso de Tuskegee.' },
            { txt: 'Los participantes no sabían en qué consistía el estudio ni sus riesgos.', cat: 'cons', por: 'Sin esa información no hay consentimiento informado: Belmont pide información, comprensión y voluntariedad.' }
          ] }
        ]
      },
      {
        id: 'principios', nav: '4. Cuatro principios', apr: 2, titulo: 'Los cuatro principios de la bioética', color: '#6D28D9',
        bloques: [
          { t: 'p', h: 'En 1979, Tom Beauchamp y James Childress publicaron <i>Principles of Biomedical Ethics</i>. Según la <i>Stanford Encyclopedia of Philosophy</i> («Bioethics and Moral Reasoning», § 1.2), proponen cuatro principios:' },
          { t: 'tarjetas', cols: 2, items: PRIN.map(function (p, i) { return { ico: String(i + 1), tit: p.nombre, tag: 'Beauchamp y Childress', color: p.k, h: '«' + p.def.charAt(0).toUpperCase() + p.def.slice(1) + '» (SEP, § 1.2; traducción de esta página).' }; }) },
          { t: 'nota', k: 'ojo', h: '<b>Los principios no deciden solos.</b> La misma entrada advierte que «los cuatro principios por sí solos no suelen poder dar una guía concreta para la acción» (§ 1.2.2; traducción de esta página). En un caso real, dos principios pueden chocar: hay que precisar qué pide cada uno ahí y sopesarlos.' },
          { t: 'p', h: 'La figura lo muestra con una balanza (recurso de esta página): en cada platillo va un principio. En el laboratorio, una norma, como un artículo de la Ley General de Salud, el Código de Núremberg o el Informe Belmont, cae como una pesa sobre el principio que respalda. Con el interruptor <b>2D | 3D</b> cambias a un modelo que puedes girar.' },
          { t: 'fig', cfg: { id: 'balanza', titulo: 'La balanza de los principios', desc: 'Una balanza con un principio en cada platillo. Al resolver un caso del laboratorio, una pesa roja con el nombre de la norma cae sobre el principio que pesa más, y el brazo se inclina hacia ese lado.', items: PRIN.map(function (p) { return { id: p.id, nombre: p.nombre, color: p.k, info: p.info }; }).concat([{ id: 'norma', nombre: 'La norma (la pesa)', color: '#C92A2A', info: NORMA_INFO }]), svg: svgBal, escena: escenaBal, alSeleccionar: selBa, alCambiarModo: modoBa,
            vista: { yaw: 0.32, pitch: 0.2, dist: 7.0, objetivo: [0, 1.35, 0], distMovil: 7.6, pitchMovil: 0.2, objetivoMovil: [0, 1.25, 0], autoGiro: 0, aspecto: 0.6, aspectoTableta: 0.64, aspectoMovil: 0.86 },
            pie: 'La balanza y los seis casos son recursos de esta página; cada caso se resuelve con una norma citada. Principios según Beauchamp y Childress (SEP, § 1.2). La inclinación solo indica qué lado respalda la norma; no mide cuánto vale cada principio.' } },
          { t: 'lab', tit: 'Laboratorio: ¿qué pesa más?', h: 'Lee el caso y resuélvelo en dos pasos: primero elige el principio que pesa más según la norma que se aplica; después, la norma que lo respalda. Si aciertas, la pesa cae sobre ese platillo y la balanza se inclina, en 2D y en 3D.', init: labBal },
          { t: 'clasifica', tit: '¿Qué principio se invoca?', h: 'Clasifica cada exigencia según el principio de Beauchamp y Childress que expresa.', cats: CATS_P, items: [
            { txt: 'Respetar que una persona adulta rechace una cirugía después de estar bien informada.', cat: 'auto', por: 'Es la autodirección de la propia vida y de las propias decisiones.' },
            { txt: 'Ofrecer cuidados paliativos para controlar el dolor de una persona en situación terminal.', cat: 'bene', por: 'Mejora su bienestar: la LGS define los cuidados paliativos como el cuidado activo y total que incluye el control del dolor (art. 166 Bis 1).' },
            { txt: 'No aplicar un procedimiento cuyos riesgos son mucho mayores que sus beneficios.', cat: 'nomal', por: 'Evitar imponer daños a otras personas es la no maleficencia.' },
            { txt: 'Que una persona que habla una lengua indígena reciba la información sobre su salud en su lengua.', cat: 'just', por: 'Darle lo que le corresponde, sin que su lengua la deje en desventaja: la LGS reconoce ese derecho (art. 51 Bis 1).' },
            { txt: 'Pedir el consentimiento voluntario antes de incluir a alguien en un estudio.', cat: 'auto', por: 'Es el punto 1 del Código de Núremberg y el respeto a las personas del Informe Belmont.' },
            { txt: 'Detener un experimento si continuar puede causar daño, discapacidad o muerte.', cat: 'nomal', por: 'Es el punto 10 del Código de Núremberg: evitar el daño.' }
          ] }
        ]
      },
      {
        id: 'mexico', nav: '5. Normas', apr: 2, titulo: 'Bioética en las normas: la UNESCO y la Ley General de Salud', color: '#9A4A00',
        bloques: [
          { t: 'p', h: 'El 19 de octubre de 2005, en París, la Conferencia General de la UNESCO adoptó la Declaración Universal sobre Bioética y Derechos Humanos. Su primer principio dice:' },
          { t: 'cita', txt: 'Se habrán de respetar plenamente la dignidad humana, los derechos humanos y las libertades fundamentales.', autor: 'UNESCO', obra: 'Declaración Universal sobre Bioética y Derechos Humanos', ref: 'art. 3.1 (2005)', nota: 'El párrafo 2 añade que los intereses y el bienestar de la persona «deberían tener prioridad con respecto al interés exclusivo de la ciencia o la sociedad».' },
          { t: 'flip', intro: 'Gira cada tarjeta: los artículos 3 a 17 de la Declaración enuncian sus principios. Aquí hay seis.', items: [
            { f: 'Art. 5', r: 'Autonomía y responsabilidad individual.', color: '#1D4ED8' },
            { f: 'Art. 6', r: 'Consentimiento: toda intervención médica «sólo habrá de llevarse a cabo previo consentimiento libre e informado de la persona interesada, basado en la información adecuada».', color: '#1D4ED8' },
            { f: 'Art. 8', r: 'Respeto de la vulnerabilidad humana y la integridad personal.', color: '#B45309' },
            { f: 'Art. 10', r: 'Igualdad, justicia y equidad.', color: '#6D28D9' },
            { f: 'Art. 16', r: 'Protección de las generaciones futuras.', color: '#15803D' },
            { f: 'Art. 17', r: 'Protección del medio ambiente, la biosfera y la biodiversidad.', color: '#15803D' }
          ] },
          { t: 'h', h: 'La Ley General de Salud de México' },
          { t: 'p', h: 'Varios artículos de la Ley General de Salud (LGS) recogen estas ideas. Las citas son del texto vigente que publica la Cámara de Diputados (última reforma: DOF 15-01-2026).' },
          { t: 'tabla', cab: ['Artículo', 'Qué dice', 'Principio más cercano'], filas: [
            ['51 Bis 1', 'Derecho a recibir «información suficiente, clara, oportuna, y veraz» sobre la propia salud y sobre los riesgos y alternativas de los procedimientos. Las personas indígenas y afromexicanas, también en su lengua.', '<b style="color:#1E3A8A">Autonomía</b> y <b style="color:#4C1D95">justicia</b>'],
            ['51 Bis 2', 'Derecho a «decidir libremente sobre la aplicación de los procedimientos diagnósticos y terapéuticos ofrecidos». En urgencia, sin quien autorice, se procede «para preservar la vida y salud del usuario».', '<b style="color:#1E3A8A">Autonomía</b> y <b style="color:#14532D">beneficencia</b>'],
            ['41 Bis', 'Los establecimientos de salud deben contar con un Comité de Bioética para la Atención de la Salud, multidisciplinario y con «personas representantes no científicas», y con un Comité de Ética e Investigación que evalúa los protocolos (adicionado DOF 14-12-2011).', 'Deliberar los casos'],
            ['166 Bis 3', 'Las personas en situación terminal tienen, entre otros, derecho a un «trato digno, respetuoso y profesional» y a dar o no su consentimiento informado por escrito para tratamientos y cuidados paliativos.', '<b style="color:#1E3A8A">Autonomía</b> y <b style="color:#14532D">beneficencia</b>'],
            ['166 Bis 4', 'Toda persona mayor de edad puede expresar por escrito, ante dos testigos, su voluntad de recibir o no cualquier tratamiento si llega a estar en situación terminal; puede revocarla en cualquier momento.', '<b style="color:#1E3A8A">Autonomía</b>'],
            ['75 Ter', 'Las personas tienen derecho a elaborar su voluntad anticipada para su tratamiento o su negativa a recibirlo, y pueden revocarla en cualquier tiempo (adicionado DOF 16-05-2022).', '<b style="color:#1E3A8A">Autonomía</b>']
          ], pie: 'La última columna es una lectura de esta página con los cuatro principios: la ley no los nombra.' },
          { t: 'cita', txt: 'Queda prohibida, la práctica de la eutanasia, entendida como homicidio por piedad así como el suicidio asistido conforme lo señala el Código Penal Federal, bajo el amparo de esta ley.', autor: 'Ley General de Salud', obra: 'art. 166 Bis 21', ref: 'adicionado DOF 05-01-2009', nota: 'Texto oficial. La LGS define la enfermedad en estado terminal como un padecimiento «irreversible, progresivo e incurable» en estado avanzado, con un pronóstico de vida menor a 6 meses (art. 166 Bis 1).' },
          { t: 'nota', k: 'ojo', h: '<b>Ley y ética no son lo mismo.</b> La ley mexicana permite rechazar tratamientos y decidir por anticipado, pero prohíbe la eutanasia y el suicidio asistido. Que algo esté permitido o prohibido no cierra la discusión ética: puedes preguntarte con qué razones se traza esa línea, como en el ejercicio abierto del final.' },
          { t: 'dialogo', tit: '¿Rechazar un tratamiento es lo mismo que la eutanasia? (modelo de esta página)', lineas: [
            ['Quien pregunta', 'Si la ley deja que alguien rechace un tratamiento, ¿no está permitiendo la eutanasia?'],
            ['Quien responde', 'La ley los separa. Rechazar un procedimiento es un derecho (art. 51 Bis 2), y en situación terminal se puede dejar por escrito (art. 166 Bis 4).'],
            ['Quien pregunta', '¿Y la eutanasia?'],
            ['Quien responde', 'Está prohibida: el artículo 166 Bis 21 la llama «homicidio por piedad» y prohíbe también el suicidio asistido.'],
            ['Quien pregunta', 'Entonces, ¿quién ayuda a decidir en los casos difíciles?'],
            ['Quien responde', 'El Comité de Bioética del establecimiento (art. 41 Bis): analiza y discute los problemas bioéticos de la práctica clínica y apoya la toma de decisiones.']
          ], ref: 'Diálogo de práctica de esta página, a partir de la Ley General de Salud. Los papeles no tienen nombre a propósito.' }
        ]
      },
      {
        id: 'ambiental', nav: '6. Naturaleza', apr: 2, titulo: 'Más allá de lo humano: responsabilidad y respeto a la naturaleza', color: '#15803D',
        bloques: [
          { t: 'p', h: 'La bibliografía del programa incluye a Hans Jonas, <i>El principio de responsabilidad: ensayo de una ética para la civilización tecnológica</i> (Herder, 1995; publicado en alemán en 1979). Según la Wikipedia en español, Jonas se inspiró en el imperativo ético de Kant y formuló uno nuevo:' },
          { t: 'cita', txt: 'Obra de tal modo que los efectos de tu acción sean compatibles con la permanencia de una vida humana auténtica en la tierra.', autor: 'Hans Jonas', obra: 'El principio de responsabilidad', ref: '1979', nota: 'Formulación citada por la Wikipedia en español. La Declaración de la UNESCO (2005) tiene un artículo sobre la protección de las generaciones futuras (art. 16).' },
          { t: 'p', h: 'El programa también recomienda a Paul W. Taylor, <i>La ética del respeto a la naturaleza</i> (UNAM, 2005), traducción de su libro <i>Respect for Nature: A Theory of Environmental Ethics</i> (Princeton, 1986). Su teoría, el «igualitarismo biocéntrico», sostiene que todos los organismos son «centros teleológicos de vida»: cada uno es un individuo único que persigue su propio bien a su manera, y los seres humanos no son por naturaleza superiores a los demás seres vivos (Wikipedia en inglés, «Paul W. Taylor»; traducción de esta página).' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '1', tit: 'No maleficencia', tag: 'Regla de Taylor', color: '#B45309', h: 'Primera de las cuatro reglas del deber de Taylor.' },
            { ico: '2', tit: 'No interferencia', tag: 'Regla de Taylor', color: '#15803D', h: 'Segunda regla del deber.' },
            { ico: '3', tit: 'Fidelidad', tag: 'Regla de Taylor', color: '#1D4ED8', h: 'Tercera regla del deber.' },
            { ico: '4', tit: 'Justicia restitutiva', tag: 'Regla de Taylor', color: '#6D28D9', h: 'Cuarta regla del deber.' }
          ] },
          { t: 'nota', k: 'dato', h: 'Las cuatro reglas prohíben dañar a cualquier ser vivo del medio natural sin una buena razón, y Taylor admitió que ninguna es absoluta: propuso principios de prioridad, como la defensa propia, para los conflictos (Wikipedia en inglés, «Paul W. Taylor»). El contenido detallado de cada regla está en el libro de Taylor; aquí solo se dan sus nombres.' },
          { t: 'intenta', tit: 'Actividad: consumo responsable', h: ['El programa propone la estrategia «Consumo responsable, un ejercicio de la libertad». Elige algo que consumes cada semana: una bebida, una prenda, un aparato.', 'Pregúntate con Jonas: ¿los efectos de producirlo y desecharlo son compatibles con la permanencia de la vida humana en la Tierra? Y con Taylor: ¿daña a otros seres vivos sin una buena razón? Por último, vuelve a leer lo que escribiste al principio de la página: ¿cambiarías algo de tu respuesta?'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Origen', q: '¿Quién usó por primera vez el término «bioética», según la Wikipedia en español?', ops: ['Fritz Jahr, en 1927', 'Van Rensselaer Potter, en 1979', 'Hans Jonas, en 1979', 'La UNESCO, en 2005'], ok: 0,
          porOps: ['Exacto: lo usó en 1927, en un artículo sobre la relación ética del ser humano con las plantas y los animales.', 'Potter usó <i>bio-ethics</i> en 1970 y publicó su libro en 1971; no fue el primero.', 'Jonas publicó <i>El principio de responsabilidad</i> en 1979, pero no acuñó el término.', 'La Declaración de la UNESCO es de 2005.'],
          pasos: [['1927:', 'Jahr, «Bio-Ethik».'], ['1970-1971:', 'Potter, artículo sobre «la ciencia de la supervivencia» y libro <i>Bioethics: Bridge to the Future</i>.']] },
        { t: 'relaciona', tema: 'Principios', q: 'Relaciona cada principio de Beauchamp y Childress con su definición (SEP, § 1.2).', pares: [['Autonomía', 'La autodirección respecto de la propia vida y las propias decisiones'], ['Beneficencia', 'Mejorar el bienestar de otras personas'], ['No maleficencia', 'Evitar imponer daños a otras personas'], ['Justicia', 'Dar a cada persona lo que le corresponde']],
          pasos: [['Fuente:', 'SEP, «Bioethics and Moral Reasoning», § 1.2; traducción de esta página.']] },
        { t: 'vf', tema: 'Investigación', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'El primer punto del Código de Núremberg exige el consentimiento voluntario del sujeto humano.', v: true, por: '«Es absolutamente esencial el consentimiento voluntario del sujeto humano».' },
          { txt: 'En el estudio de Tuskegee se dio penicilina a los participantes en cuanto estuvo disponible.', v: false, por: 'No: no se les ofreció tratamiento «incluso después de que la penicilina estuvo ampliamente disponible» (CDC).' },
          { txt: 'El Informe Belmont propone tres principios: respeto a las personas, beneficencia y justicia.', v: true, por: 'Son sus tres principios éticos fundamentales (1978).' },
          { txt: 'El Código de Núremberg es una ley oficial en todos los países.', v: false, por: 'La Wikipedia en inglés dice que no ha sido aceptado oficialmente como ley por ninguna nación.' }
        ], pasos: [['Recuerda:', 'Núremberg (1947), Tuskegee (1932-1972), Belmont (1978).']] },
        { t: 'ordena', tema: 'Historia', q: 'Ordena del más antiguo (1) al más reciente (5).', mostrar: ['Declaración Universal sobre Bioética y Derechos Humanos', 'Informe Belmont', 'Código de Núremberg', 'Primer uso de «Bio-Ethik» (Jahr)', 'Principles of Biomedical Ethics (Beauchamp y Childress)'], orden: [5, 3, 2, 1, 4],
          pasos: [['Fechas:', '1927, 1947, 1978, 1979 y 2005.']] },
        { t: 'opcion', tema: 'LGS', q: 'Una persona adulta e informada rechaza un procedimiento que le ofrecen. ¿Qué dice la Ley General de Salud?', ops: ['Que tiene derecho a decidir libremente sobre los procedimientos diagnósticos y terapéuticos ofrecidos', 'Que el médico decide siempre', 'Que su familia debe decidir por ella', 'Que solo un juez puede decidir'], ok: 0,
          porOps: ['Exacto: es el artículo 51 Bis 2.', 'No: la ley reconoce el derecho de la persona a decidir libremente.', 'La familia o su representante autorizan solo en urgencia o si la persona está incapacitada.', 'La LGS no pide un juez para esto.'],
          pasos: [['Artículo:', '51 Bis 2 de la LGS.'], ['Principio:', 'autonomía.']] },
        { t: 'opcion', tema: 'LGS', q: 'Según el artículo 166 Bis 21 de la Ley General de Salud, ¿qué ocurre con la eutanasia en México?', ops: ['Está prohibida, igual que el suicidio asistido', 'Está permitida si la persona la pide por escrito', 'Está permitida si lo aprueba el comité de bioética', 'La ley no dice nada de ella'], ok: 0,
          porOps: ['Exacto: «Queda prohibida, la práctica de la eutanasia, entendida como homicidio por piedad así como el suicidio asistido».', 'Lo que se puede dejar por escrito es la voluntad de recibir o no un tratamiento (art. 166 Bis 4), no la eutanasia.', 'El comité analiza y apoya decisiones, pero la ley prohíbe la eutanasia.', 'Sí lo dice, en el artículo 166 Bis 21.'],
          pasos: [['Distingue:', 'rechazar un tratamiento (permitido, arts. 51 Bis 2 y 166 Bis 4) y la eutanasia (prohibida, art. 166 Bis 21).']] },
        { t: 'completa', tema: 'Autores', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Jonas: «Obra de tal modo que los efectos de tu acción sean compatibles con la permanencia de una vida humana ______ en la tierra».', r: ['autentica'] },
          { l: 'Para Taylor, todos los organismos son centros ______ de vida.', r: ['teleologicos'] },
          { l: 'Potter usó en 1970 el término bio-ethics en un artículo sobre «la ciencia de la ______».', r: ['supervivencia'] }
        ], pasos: [['Jonas:', 'según la Wikipedia en español.'], ['Taylor:', '«teleological centres of life».'], ['Potter:', 'según la Wikipedia en español.']] },
        { t: 'clasifica', tema: 'Principios', q: 'Clasifica cada exigencia según el principio que expresa.', cats: CATS_P, items: [
          { txt: 'Respetar la voluntad anticipada escrita ante dos testigos.', cat: 'auto' },
          { txt: 'Atender de inmediato a una persona inconsciente en urgencias.', cat: 'bene' },
          { txt: 'Evitar todo sufrimiento innecesario en un experimento.', cat: 'nomal' },
          { txt: 'Repartir con equidad las cargas de una investigación.', cat: 'just' }
        ], pasos: [['Pregunta clave:', '¿quién decide (autonomía), qué bien se procura (beneficencia), qué daño se evita (no maleficencia) o qué le corresponde a cada quien (justicia)?']] },
        { t: 'abierta', tema: 'Análisis', q: 'Analiza este dilema con al menos dos fuentes de la página: una persona en situación terminal pide que ya no le apliquen un tratamiento que solo prolonga su vida con mucho dolor, y su familia quiere que se siga aplicando. ¿Qué principios chocan? ¿Qué dice la ley mexicana? ¿Qué harías tú y por qué?', criterios: ['Identifiqué los principios que chocan (por ejemplo, la autonomía de la persona y la beneficencia que invoca la familia).', 'Usé la ley con precisión: el derecho a decidir (arts. 51 Bis 2 y 166 Bis 3) y la diferencia con la eutanasia, que está prohibida (art. 166 Bis 21).', 'Mencioné los cuidados paliativos o el Comité de Bioética (arts. 166 Bis 1 y 41 Bis).', 'Llegué a una conclusión propia y di razones.'],
          por: 'Respuesta modelo: «Chocan la autonomía de la persona y la beneficencia que invoca su familia. La ley reconoce que la persona puede decidir: tiene derecho a decidir libremente sobre los procedimientos ofrecidos (art. 51 Bis 2) y, en situación terminal, a dar o no su consentimiento para los tratamientos (art. 166 Bis 3). Eso no es eutanasia, que la ley prohíbe (art. 166 Bis 21): no se le quita la vida, se deja un tratamiento que ella ya no quiere, y puede recibir cuidados paliativos para el dolor (art. 166 Bis 1). Si hay desacuerdo, el Comité de Bioética del hospital puede apoyar la decisión (art. 41 Bis). Yo respetaría su decisión, porque es su vida, y pediría que no le faltaran cuidados para el dolor».' }
      ]
    },
    glosario: [
      ['Ética aplicada', 'En esta página: la reflexión ética llevada a problemas concretos de nuestro tiempo, la «finalidad práctica» que el programa atribuye a la ética.', 'Programa 2024, presentación'],
      ['Bioética', 'Término usado por primera vez por Fritz Jahr en 1927 y, de nuevo, por Van Rensselaer Potter en 1970; hoy designa sobre todo la ética de la medicina y de la investigación en seres humanos.', 'Wikipedia, «Bioética»'],
      ['Bioética global', 'Nombre que Potter prefirió en 1988, por la confusión y la apropiación del término en la medicina.', 'Wikipedia, «Van Rensselaer Potter»'],
      ['Autonomía', 'El valor de la autodirección respecto de la propia vida y las propias decisiones.', 'Beauchamp y Childress (SEP)'],
      ['Beneficencia', 'Principio que exige que mejoremos el bienestar de otras personas.', 'Beauchamp y Childress (SEP)'],
      ['No maleficencia', 'Principio que nos obliga a evitar imponer daños a otras personas.', 'Beauchamp y Childress (SEP)'],
      ['Justicia', 'Principio que establece la obligación de dar a cada persona lo que le corresponde.', 'Beauchamp y Childress (SEP)'],
      ['Consentimiento informado', 'Aceptación libre de una intervención o de un estudio, basada en información adecuada sobre su naturaleza, sus riesgos y sus alternativas.', 'Núremberg, punto 1; UNESCO, art. 6'],
      ['Código de Núremberg', 'Diez puntos para la experimentación en seres humanos, fijados en 1947 tras el juicio de los médicos.', 'Wikipedia, «Código de Núremberg»'],
      ['Informe Belmont', 'Informe de 1978 con tres principios para la investigación con seres humanos: respeto a las personas, beneficencia y justicia.', 'Wikipedia, «Informe Belmont»'],
      ['Comité de Bioética para la Atención de la Salud', 'Comité multidisciplinario de un establecimiento de salud que analiza, discute y apoya decisiones ante problemas bioéticos de la práctica clínica o la docencia.', 'LGS, art. 41 Bis'],
      ['Cuidados paliativos', 'El cuidado activo y total de las enfermedades que no responden a tratamiento curativo: control del dolor y de otros síntomas, y atención de aspectos psicológicos, sociales y espirituales.', 'LGS, art. 166 Bis 1'],
      ['Enfermedad en estado terminal', 'Padecimiento reconocido, irreversible, progresivo e incurable, en estado avanzado, con un pronóstico de vida menor a 6 meses.', 'LGS, art. 166 Bis 1'],
      ['Voluntad anticipada', 'Manifestación en la que una persona determina, para el futuro, el tratamiento que desea o su negativa a recibirlo; puede revocarse en cualquier tiempo.', 'LGS, arts. 75 Ter y 166 Bis 4'],
      ['Eutanasia', 'La LGS la entiende «como homicidio por piedad» y la prohíbe, igual que el suicidio asistido.', 'LGS, art. 166 Bis 21'],
      ['Imperativo de Jonas', '«Obra de tal modo que los efectos de tu acción sean compatibles con la permanencia de una vida humana auténtica en la tierra».', 'Jonas (Wikipedia)'],
      ['Igualitarismo biocéntrico', 'Teoría de Paul W. Taylor: todos los seres vivos tienen igual valor inherente, y los seres humanos no son superiores por naturaleza.', 'Wikipedia, «Paul W. Taylor»']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (2024). <a href="https://www.cch.unam.mx/sites/default/files/programas2024/Filosofia_I_y_II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio 2024. Área Histórico-Social. Filosofía I-II</i></a>, primera edición, julio de 2024 (Filosofía II, unidad 1: presentación, aprendizaje 2, temática «Ética aplicada y bioética», estrategia «Consumo responsable, un ejercicio de la libertad» y bibliografía).',
      '<a href="https://www.diputados.gob.mx/LeyesBiblio/pdf/LGS.pdf" target="_blank" rel="noopener"><i>Ley General de Salud</i></a>, arts. 41 Bis, 51 Bis 1, 51 Bis 2, 75 Ter, 166 Bis 1 a 166 Bis 4 y 166 Bis 21 (Cámara de Diputados; última reforma DOF 15-01-2026; consulta: 24 de diciembre de 2026).',
      'UNESCO (2005). <a href="https://www.unesco.org/es/legal-affairs/universal-declaration-bioethics-and-human-rights" target="_blank" rel="noopener"><i>Declaración Universal sobre Bioética y Derechos Humanos</i></a>, arts. 3 a 17. Adoptada el 19 de octubre de 2005 en París.',
      'Stanford Encyclopedia of Philosophy. <a href="https://plato.stanford.edu/entries/bioethics-moral-reasoning/" target="_blank" rel="noopener">«Bioethics and Moral Reasoning»</a>, § 1.2 (los cuatro principios de Beauchamp y Childress, <i>Principles of Biomedical Ethics</i>, 1979).',
      'Centers for Disease Control and Prevention (CDC). <a href="https://www.cdc.gov/tuskegee/about/index.html" target="_blank" rel="noopener">«About the USPHS Syphilis Study»</a> (consulta: diciembre de 2026).',
      'Wikipedia en español: <a href="https://es.wikipedia.org/wiki/Experimento_Tuskegee" target="_blank" rel="noopener">«Experimento Tuskegee»</a>, <a href="https://es.wikipedia.org/wiki/C%C3%B3digo_de_N%C3%BAremberg" target="_blank" rel="noopener">«Código de Núremberg»</a>, <a href="https://es.wikipedia.org/wiki/Informe_Belmont" target="_blank" rel="noopener">«Informe Belmont»</a>, <a href="https://es.wikipedia.org/wiki/Bio%C3%A9tica" target="_blank" rel="noopener">«Bioética»</a> y <a href="https://es.wikipedia.org/wiki/Hans_Jonas" target="_blank" rel="noopener">«Hans Jonas»</a>.',
      'Wikipedia en inglés: <a href="https://en.wikipedia.org/wiki/Belmont_Report" target="_blank" rel="noopener">«Belmont Report»</a>, <a href="https://en.wikipedia.org/wiki/Nuremberg_Code" target="_blank" rel="noopener">«Nuremberg Code»</a>, <a href="https://en.wikipedia.org/wiki/Van_Rensselaer_Potter" target="_blank" rel="noopener">«Van Rensselaer Potter»</a>, <a href="https://en.wikipedia.org/wiki/Fritz_Jahr" target="_blank" rel="noopener">«Fritz Jahr»</a> y <a href="https://en.wikipedia.org/wiki/Paul_W._Taylor" target="_blank" rel="noopener">«Paul W. Taylor»</a>.',
      'Jonas, H. (1995). <i>El principio de responsabilidad: ensayo de una ética para la civilización tecnológica</i>. Herder (bibliografía del programa; original alemán de 1979).',
      'Taylor, P. (2005). <i>La ética del respeto a la naturaleza</i>. UNAM (bibliografía del programa; original inglés: <i>Respect for Nature</i>, Princeton University Press, 1986).',
      'Rivero, P. (2021). <i>Introducción a la bioética. Desde una perspectiva filosófica</i>. FCE (bibliografía del programa).'
    ]
  });
})();
