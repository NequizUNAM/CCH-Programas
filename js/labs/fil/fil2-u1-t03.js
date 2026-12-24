/* FIL2-U1-T03 · 1.3 La libertad, conciencia y responsabilidad moral (verificación 122)
   HERO: Aristóteles · San Agustín · Spinoza · Kant · Engels · Sartre · Jonas · Sánchez Vázquez
   Fuentes comprobadas (sin inventar): programa 2024 de Filosofía II (unidad 1: aprendizaje 1, temática 1.3 y
   bibliografía); SEP: «Free Will» (T. O'Connor y C. Franklin; rev. 2022), «Moral Responsibility» (M. Talbert;
   rev. 2024: argumento de la consecuencia de van Inwagen, Schlick, Strawson y la condición epistémica) y
   «Compatibilism» (M. McKenna y D. J. Coates; rev. 2024: Hobbes); reseña de la Ética de A. Sánchez Vázquez
   (Revista de la Universidad de México, julio de 1969); Aristóteles, Ética nicomáquea III 1, 3 y 5 (trad. inglesa de
   W. D. Ross, MIT); Spinoza, Ética I def. 7, II P48 y III P2 esc. (trad. de R. H. M. Elwes, Gutenberg 3800);
   Engels, Anti-Dühring, parte I, cap. XI (marxists.org); Sartre, El existencialismo es un humanismo (trad. de
   P. Mairet, marxists.org); Platón, Apología 31c-d (trad. de H. N. Fowler, Perseus); San Agustín, Confesiones VIII
   (trad. de E. B. Pusey, Gutenberg 3296); Kant, Metafísica de las costumbres, doctrina de la virtud (trad. de
   T. K. Abbott, Gutenberg 5684); Jonas, Das Prinzip Verantwortung (1979, p. 36, según Wikipedia en alemán; la SEP
   y la IEP no tienen entrada de Jonas); RAE, DLE 24.ª ed. («libertad», «conciencia» y «responsabilidad»).
   La cadena de fichas de dominó es un recurso de esta página; su caída se calcula con el contacto entre fichas
   (ninguna atraviesa a otra; comprobado con PHP). Los casos del laboratorio de Aristóteles parten de sus ejemplos.
   Conserva saltos de línea LF. */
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
  function esc1(t) { return String(t).replace(/"/g, '&quot;'); }
  function minus(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
  function f1(x) { return (Math.round(x * 10) / 10).toString(); }
  function gra(r) { return f1(r * 180 / Math.PI); }
  function sube(u) { return u <= 0 ? 0 : (u >= 1 ? 1 : (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2)); }
  var ROJO = '#C92A2A';
  /* reloj: llama paso(t) en cada cuadro durante ms milisegundos con las transiciones del motor (así se pausa cuando
     la figura no se ve); al terminar llama paso(ms). Con movimiento reducido salta al final. */
  function reloj(esc, ms, paso) {
    var t0 = performance.now(), px = {};
    Object.defineProperty(px, 'u', { get: function () { return 0; }, set: function (v) { paso(v >= 1 ? ms : Math.min(ms, performance.now() - t0)); } });
    esc.anima(px, { u: 1 }, RMQ ? 0 : ms);
  }

  /* ======================================================================
     Física de la cadena de fichas (la comparten la vista 2D y la 3D).
     Cada ficha gira sobre su arista inferior delantera (lado +x): 0 = de pie, π/2 = acostada. Cae libre con
     aceleración (ángulo ∝ t²), pero no puede atravesar a la ficha siguiente: su ángulo es el menor entre su caída
     libre y el mayor ángulo en el que aún no la toca (búsqueda binaria con ejes separadores, holgura 0.004).
     La ficha siguiente empieza a caer justo cuando la anterior la toca. Comprobado con PHP en las cuatro
     posturas: ninguna ficha se encima con otra en ningún instante ni retrocede, y cada una empieza a moverse
     solo cuando la anterior ya la toca. Ángulos finales: 77.995° (fichas 1 a 5), 78.241° (decisión) y 90° (acto).
     ====================================================================== */
  var CAD = { n: 7, h: 0.8, w: 0.1, s: 0.5, x0: -1.5, eps: 0.004, T: 560, pausa: 900, poner: 650 };
  CAD.P = []; for (var i0 = 0; i0 < CAD.n; i0++) CAD.P.push(CAD.x0 + i0 * CAD.s + CAD.w / 2);
  function esquinas(px, th) {
    var c = Math.cos(th), s = Math.sin(th), h = CAD.h, w = CAD.w;
    return [[-w, 0], [0, 0], [0, h], [-w, h]].map(function (ab) { return [px + ab[0] * c + ab[1] * s, -ab[0] * s + ab[1] * c]; });
  }
  function hueco(A, B) {
    var best = -Infinity;
    [A, B].forEach(function (pol) {
      for (var i = 0; i < 4; i++) {
        var p = pol[i], q = pol[(i + 1) % 4], nx = q[1] - p[1], ny = p[0] - q[0], l = Math.sqrt(nx * nx + ny * ny); nx /= l; ny /= l;
        var a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity;
        A.forEach(function (v) { var d = v[0] * nx + v[1] * ny; if (d < a0) a0 = d; if (d > a1) a1 = d; });
        B.forEach(function (v) { var d = v[0] * nx + v[1] * ny; if (d < b0) b0 = d; if (d > b1) b1 = d; });
        best = Math.max(best, b0 - a1, a0 - b1);
      }
    });
    return best;
  }
  function limite(i, phi) {
    if (i >= CAD.n - 1) return Math.PI / 2;
    var B = esquinas(CAD.P[i + 1], phi), lo = 0, hi = Math.PI / 2;
    if (hueco(esquinas(CAD.P[i], hi), B) >= CAD.eps) return hi;
    for (var k = 0; k < 40; k++) { var m = (lo + hi) / 2; if (hueco(esquinas(CAD.P[i], m), B) >= CAD.eps) lo = m; else hi = m; }
    return lo;
  }
  var ALFA = limite(0, 0), DELTA = CAD.T * Math.sqrt(ALFA / (Math.PI / 2));
  /* libertarismo: la cadena llega a la decisión y espera; quien actúa la empuja después de una pausa.
     Dialéctica: antes, quien actúa coloca la última ficha en la fila */
  function horario(p) { var t0 = p === 'dia' ? CAD.poner : 0, t = []; for (var i = 0; i < CAD.n; i++) t.push(t0 + i * DELTA + (p === 'lib' && i >= 5 ? CAD.pausa : 0)); return t; }
  /* la corrida termina cuando cae el acto (y, en la dialéctica, cuando la bandera termina de subir) */
  function duracion(p) { var f = horario(p)[CAD.n - 1] + CAD.T + 40; return p === 'dia' ? Math.max(f, tBandera() + 540) : f; }
  function angulos(p, t) {
    var th = [], ti = horario(p);
    for (var i = CAD.n - 1; i >= 0; i--) {
      var u = p ? Math.max(0, Math.min(1, (t - ti[i]) / CAD.T)) : 0, libre = Math.PI / 2 * u * u;
      th[i] = Math.min(libre, limite(i, i === CAD.n - 1 ? 0 : th[i + 1]));
    }
    return th;
  }
  /* momentos de las piezas propias de cada postura */
  function tBrazo() { return horario('lib')[4] + DELTA + 200; }
  function tBandera() { return horario('dia')[6] + CAD.T * 0.75; }

  /* ======================================================================
     Figura 1: una cadena de causas. Cinco fichas son causas anteriores (el pasado y las leyes de la naturaleza,
     como en el argumento de la consecuencia), una es la decisión y la última es el acto. Cada postura dice algo
     distinto de la ficha de la decisión.
     ====================================================================== */
  var POS = [
    { id: 'det', nombre: 'Determinismo absoluto', corto: 'Determinismo', k: '#475569', tx: '#334155', pa: '#F1F5F9', c3: '#CBD5E1', tag: 'La libertad no existe', d5: 'Una causa más',
      franja: 'Determinismo absoluto: la decisión es una ficha más. Todo lo fijan las causas anteriores y las leyes de la naturaleza; el acto ya estaba decidido.',
      info: '<p>«La libertad no existe pues todo lo que sucede en el mundo está determinado causalmente» (reseña de la <i>Ética</i> de Sánchez Vázquez, 1969). Según la reseña, es la posición de los mecanicistas del siglo XVIII, con Laplace y el barón d’Holbach a la cabeza.</p><p>Si el determinismo causal es verdadero, cada acontecimiento, incluidas la deliberación y la elección humanas, fue hecho inevitable por el pasado y las leyes de la naturaleza (M. Talbert, SEP).</p>' },
    { id: 'lib', nombre: 'Libertarismo', corto: 'Libertarismo', k: '#B45309', tx: '#92400E', pa: '#FEF3C7', c3: '#FBBF24', tag: 'La decisión no está fijada', d5: 'Decisión libre',
      franja: 'Libertarismo: las causas llegan hasta la decisión, pero no la fijan. La ficha espera a que quien actúa la empuje: esa persona empieza el acto.',
      info: '<p>Para el libertarismo, ser de verdad la fuente de una acción exige que la acción no esté determinada causalmente por factores fuera del control de quien actúa (T. O’Connor y C. Franklin, SEP; traducción propia).</p><p>En su forma absoluta, la que critica Sánchez Vázquez, el ser humano y su voluntad formarían «una esfera absolutamente libre e independiente de la determinación causal» (reseña de 1969).</p>' },
    { id: 'com', nombre: 'Compatibilismo', corto: 'Compatibilismo', k: '#0F766E', tx: '#115E59', pa: '#CCFBF1', c3: '#5EEAD4', tag: 'Libre si nada lo impide', d5: 'Querer propio',
      franja: 'Compatibilismo: la cadena puede estar determinada, pero pasa por el querer de quien actúa. Se levanta la barrera: nada externo impide el acto.',
      info: '<p>El compatibilismo es la tesis de que el libre albedrío es compatible con el determinismo (M. McKenna y D. J. Coates, SEP).</p><p>Para Hobbes, la libertad de una persona consiste en no encontrar obstáculo para hacer lo que tiene voluntad, deseo o inclinación de hacer (<i>Leviatán</i>, citado en la SEP). Schlick lo dijo así en 1930: la libertad es lo opuesto a la coacción.</p>' },
    { id: 'dia', nombre: 'Dialéctica de la necesidad y la libertad', corto: 'Dialéctica', k: '#6D28D9', tx: '#5B21B6', pa: '#EDE9FE', c3: '#C4B5FD', tag: 'Conocer la necesidad', d5: 'Decisión con conocimiento',
      franja: 'Dialéctica: quien actúa conoce la ley de la cadena (cada ficha empuja a la siguiente) y la pone a trabajar hacia un fin que eligió.',
      info: '<p>Spinoza, Hegel y Marx coinciden, según la reseña de 1969, en que «la libertad es la necesidad hecha conciencia». Para Marx y Engels, la libertad no «excluye la necesidad sino que la supone necesariamente».</p><p>Engels: la libertad no está en una soñada independencia de las leyes naturales, sino en conocerlas y en poder hacerlas trabajar hacia fines determinados (<i>Anti-Dühring</i>, 1878).</p>' }
  ];
  var IDP = {}; POS.forEach(function (p, k) { IDP[p.id] = k; });
  var AFI = [
    { q: 'Todo lo que sucede en el mundo está determinado causalmente; por eso la libertad no existe.', p: 'det', por: 'Es la primera posición que examina Sánchez Vázquez: el determinismo absoluto (reseña de 1969).' },
    { q: 'Soy libre cuando nada me impide hacer lo que tengo voluntad, deseo o inclinación de hacer.', p: 'com', por: 'Es la definición de Hobbes que la SEP pone como ejemplo del compatibilismo clásico (<i>Leviatán</i>).' },
    { q: 'Para que una acción sea de verdad mía, no debe estar determinada causalmente por factores fuera de mi control.', p: 'lib', por: 'Es la condición en la que coinciden quienes defienden el libertarismo (O’Connor y Franklin, SEP).' },
    { q: 'La libertad no consiste en independizarse de las leyes naturales, sino en conocerlas y hacerlas trabajar hacia fines.', p: 'dia', por: 'Es la tesis de Engels en el <i>Anti-Dühring</i> (parte I, cap. XI), que sigue a Hegel.' },
    { q: 'Toda acción humana es efecto de causas anteriores, y sus resultados finales ya están predeterminados.', p: 'det', por: 'Así resume la reseña de 1969 el determinismo absoluto: aun si actuáramos por propia determinación, los resultados estarían predeterminados.' },
    { q: 'La voluntad humana forma una esfera absolutamente libre e independiente de la determinación causal.', p: 'lib', por: 'Así describe la reseña de 1969 el libertarismo absoluto que critica Sánchez Vázquez.' },
    { q: 'Ser libre es lo contrario de ser forzado: no es libre quien está encerrado o encadenado.', p: 'com', por: 'Es la idea de Schlick (1930), que sigue a Hume: la libertad se opone a la coacción, no a la causalidad (Talbert, SEP).' },
    { q: 'La libertad es la necesidad hecha conciencia.', p: 'dia', por: 'Es la tesis en que coinciden Spinoza, Hegel y Marx, según la reseña de la <i>Ética</i> de Sánchez Vázquez.' }
  ];
  var RESP = [
    { t: 'En las dos posturas absolutas: el determinismo y el libertarismo.', ok: true, por: 'Del determinismo, la reseña dice que «termina por anular cualquier posibilidad de los actos morales»; del libertarismo, que «tampoco aquí puede hablarse de responsabilidad moral». Por eso Sánchez Vázquez busca la tercera vía: la dialéctica de la necesidad y la libertad.' },
    { t: 'Solo en el determinismo.', ok: false, por: 'También en el libertarismo absoluto: si una acción no responde a ninguna necesidad, puede realizarse un acto, otro o ninguno, y la reseña dice que «tampoco aquí puede hablarse de responsabilidad moral».' },
    { t: 'Solo en el libertarismo.', ok: false, por: 'El determinismo absoluto también la anula: según la reseña, «termina por anular cualquier posibilidad de los actos morales».' },
    { t: 'En ninguna de las dos.', ok: false, por: 'Las dos posturas absolutas la anulan, cada una a su manera: la reseña dice que extrapolan dos aspectos que deben armonizarse.' }
  ];
  /* CA: estado de la figura y del laboratorio. th2d: ángulos que dibuja la vista 2D; corrida: para cancelar animaciones */
  var CA = { post: null, th2d: angulos(null, 0), t2d: 0, corrida: 0, raf: 0, i: 0, hechos: {}, colocadas: [], ultima: null, nueva: null, intentos: {}, resp: null, intR: [] };
  var DEF_CA = 'Elige una postura en las tarjetas o en la lista: la cadena de fichas cae según lo que esa postura dice de la libertad.';
  var GRIS = { f: '#E2E8F0', b: '#64748B' }, ACTO = { f: '#FCA5A5', b: '#B91C1C', c3: '#F87171' }, DEC0 = { f: '#FFFFFF', b: '#334155' };
  function colDec(p) { return p ? { f: p.c3, b: p.k } : DEC0; }
  /* geometría 2D: escala k px por unidad (la misma proporción que el 3D, así los ángulos son los mismos) */
  function g2(m) { var k = m ? 66 : 110; return { m: m, k: k, W: m ? 400 : 720, X0: m ? 58 : 130, Yf: m ? 182 : 214 }; }
  function px2(G, i) { return G.X0 + (i * CAD.s + CAD.w / 2) * G.k; }
  function cx2(G, i) { return G.X0 + i * CAD.s * G.k; }
  /* piezas que cambian con el tiempo (dialéctica: la ficha del acto baja a su lugar y la bandera sube) */
  function extras2d(p, t) {
    return p === 'dia' ? { baja: 1 - sube(t / CAD.poner), bandera: sube((t - tBandera()) / 500) } : { baja: 0, bandera: 0 };
  }
  function svgCadena(api) {
    var m = !!(api && api.movil), G = g2(m), W = G.W, s = '', k = G.k, Yf = G.Yf, h = CAD.h * k, w = CAD.w * k, P = CA.post ? POS[IDP[CA.post]] : null;
    var fs = m ? 15 : 14, X5 = cx2(G, 5), X6 = cx2(G, 6), pv6 = px2(G, 6);
    if (m) s += T(W / 2, 28, 'Una cadena de causas:', { s: 17, c: '#334155' }) + T(W / 2, 50, '¿dónde entra la libertad?', { s: 17, c: '#334155' });
    else s += T(W / 2, 30, 'Una cadena de causas: ¿dónde entra la libertad?', { s: 16, c: '#334155' });
    var xFlag = pv6 + h + 0.3 * k, ex = extras2d(CA.post, CA.t2d);
    /* el piso */
    s += '<rect x="' + f1(cx2(G, 0) - 0.45 * k) + '" y="' + Yf + '" width="' + f1(xFlag + 0.62 * k - cx2(G, 0) + 0.45 * k) + '" height="8" rx="4" fill="#E2E8F0" stroke="#CBD5E1"/>';
    /* compatibilismo: la barrera levantada, detrás de la cadena (se dibuja antes que las fichas) */
    if (CA.post === 'com') {
      var xb = (X5 + X6) / 2, yp = Yf - 0.72 * k, yt = yp - 0.6 * k, nb = 4, lb = (yp - yt) / nb;
      s += '<g data-id="com"><rect x="' + f1(xb - 3) + '" y="' + f1(yp) + '" width="6" height="' + f1(Yf - yp) + '" rx="2" fill="#94A3B8"/>';
      for (var b = 0; b < nb; b++) s += '<rect x="' + f1(xb - 4) + '" y="' + f1(yt + b * lb) + '" width="8" height="' + f1(lb) + '" fill="' + (b % 2 ? '#FFFFFF' : '#DC2626') + '" stroke="#7F1D1D" stroke-width="1"/>';
      s += (m ? T(xb, yt - 9, 'Sin impedimento externo', { s: fs, c: P.tx }) : T(xb + 10, yt + 14, 'Sin impedimento externo', { s: fs, c: P.tx, a: 'start' })) + '</g>';
    }
    /* las siete fichas */
    for (var i = 0; i < CAD.n; i++) {
      var c = i < 5 ? GRIS : (i === 5 ? colDec(P) : ACTO), pv = px2(G, i), dy = i === 6 ? -ex.baja * 0.55 * k : 0;
      s += '<g data-ficha="' + i + '" transform="translate(0 ' + f1(dy) + ') rotate(' + gra(CA.th2d[i]) + ' ' + f1(pv) + ' ' + Yf + ')"><rect x="' + f1(pv - w) + '" y="' + f1(Yf - h) + '" width="' + f1(w) + '" height="' + f1(h) + '" rx="' + (m ? 1.5 : 2) + '" fill="' + c.f + '" stroke="' + c.b + '" stroke-width="' + (m ? 1.5 : 2) + '"/></g>';
    }
    /* libertarismo: la mano de quien actúa empuja la ficha de la decisión */
    if (CA.post === 'lib') {
      var hx = cx2(G, 5) - w / 2, hy = Yf - h, ax = hx - (m ? 46 : 62), ay = hy - (m ? 34 : 44);
      s += '<g data-id="lib"><path d="M' + f1(ax) + ' ' + f1(ay) + ' Q' + f1(ax + 6) + ' ' + f1(hy - 6) + ' ' + f1(hx - 9) + ' ' + f1(hy - 3) + '" fill="none" stroke="' + P.k + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M' + f1(hx - 1) + ' ' + f1(hy - 1) + ' L' + f1(hx - 13) + ' ' + f1(hy - 9) + ' L' + f1(hx - 12) + ' ' + f1(hy + 5) + ' Z" fill="' + P.k + '"/>' +
        '<circle cx="' + f1(ax) + '" cy="' + f1(ay) + '" r="' + (m ? 6 : 7) + '" fill="' + P.pa + '" stroke="' + P.k + '" stroke-width="2"/>' +
        T(ax, ay - (m ? 12 : 14), 'Quien actúa la empuja', { s: fs, c: P.tx }) + '</g>';
    }
    /* dialéctica: quien actúa coloca la ficha del acto, y la bandera del fin elegido sube cuando cae */
    if (CA.post === 'dia') {
      var tx0 = X6 - 12, ty0 = Yf - h - (m ? 30 : 38);
      s += '<g data-id="dia"><path d="M' + f1(tx0) + ' ' + f1(ty0 + 4) + ' Q' + f1(X6 - 4) + ' ' + f1(ty0 + 10) + ' ' + f1(X6) + ' ' + f1(Yf - h - 8) + '" fill="none" stroke="' + P.k + '" stroke-width="2.5" stroke-dasharray="5 4"/>' +
        '<path d="M' + f1(X6) + ' ' + f1(Yf - h - 2) + ' L' + f1(X6 - 6) + ' ' + f1(Yf - h - 12) + ' L' + f1(X6 + 6) + ' ' + f1(Yf - h - 12) + ' Z" fill="' + P.k + '"/>' +
        T(tx0 - 4, ty0, 'Quien actúa la colocó', { s: fs, c: P.tx, a: 'end' });
      var yTop = Yf - 1.1 * k, ty = yTop + (1 - ex.bandera) * (0.82 * k), fw = 0.42 * k, fh = 0.27 * k;
      s += '<path d="M' + f1(xFlag) + ' ' + f1(yTop + 2) + ' V' + f1(Yf) + '" stroke="#78716C" stroke-width="4" stroke-linecap="round"/>' +
        '<path data-bandera="1" d="M' + f1(xFlag + 2) + ' ' + f1(ty) + ' L' + f1(xFlag + 2 + fw) + ' ' + f1(ty + fh / 2) + ' L' + f1(xFlag + 2) + ' ' + f1(ty + fh) + ' Z" fill="' + P.c3 + '" stroke="' + P.k + '" stroke-width="2"/>' +
        T(xFlag + fw / 2, yTop - 10, 'Fin elegido', { s: fs, c: P.tx }) + '</g>';
    }
    /* rótulos debajo del piso: causas anteriores y acto en un renglón; la decisión (según la postura) en otro */
    var yr1 = Yf + 32, yr2 = Yf + 56, xa = cx2(G, 0) - w / 2, xz = cx2(G, 4) + w / 2;
    s += '<path d="M' + f1(xa) + ' ' + (Yf + 13) + ' V' + (Yf + 18) + ' H' + f1(xz) + ' V' + (Yf + 13) + '" fill="none" stroke="#64748B" stroke-width="1.5"/>';
    s += T((xa + xz) / 2, yr1, 'Causas anteriores', { s: fs, w: 600, c: '#334155' }) + T(X6, yr1, 'Acto', { s: fs, c: '#991B1B' });
    s += '<path d="M' + f1(X5) + ' ' + (Yf + 12) + ' V' + (yr2 - 16) + '" stroke="' + (P ? P.k : '#334155') + '" stroke-width="1.5"/>';
    s += T(X5, yr2, P ? P.d5 : 'Decisión', { s: fs, c: P ? P.tx : '#1E293B' });
    /* franja: por omisión, una instrucción; con una postura, lo que dice de la cadena */
    var sx = m ? 14 : 20, sw = W - 2 * sx, fsS = 15, yS = yr2 + 18, fl = renglonesPx(P ? P.franja : DEF_CA, sw - 28, fsS, 600);
    var nS = Math.max.apply(null, [DEF_CA].concat(POS.map(function (x) { return x.franja; })).map(function (t) { return renglonesPx(t, sw - 28, fsS, 600).length; })), hS = 18 + nS * (fsS + 5);
    s += '<rect x="' + sx + '" y="' + yS + '" width="' + sw + '" height="' + hS + '" rx="10" fill="' + (P ? P.pa : '#FFFFFF') + '" stroke="' + (P ? P.k : '#CBD5E1') + '" stroke-width="2"/>';
    var y0 = yS + 24 + Math.round((nS - fl.length) * (fsS + 5) / 2);
    fl.forEach(function (l, j) { s += T(W / 2, y0 + j * (fsS + 5), l, { s: fsS, w: 600, c: P ? P.tx : '#334155' }); });
    /* tarjetas de las cuatro posturas, con un hueco para cada una de sus dos afirmaciones */
    var bw = m ? 180 : 164, gap = m ? 12 : 8, fsT = m ? 16 : 15, fsM = m ? 15 : 14, rT = m ? 14 : 13, lh = fsM + 4;
    var nom = POS.map(function (p) { return renglonesPx(p.corto, bw - 24, fsT, 700); }), tg = POS.map(function (p) { return renglonesPx(p.tag, bw - 24, fsM, 600); });
    var nlT = Math.max.apply(null, tg.map(function (x) { return x.length; })), hb = 44 + nlT * lh + 2 * rT, yB = yS + hS + 12;
    POS.forEach(function (p, q) {
      var x = m ? 14 + (q % 2) * (bw + gap) : 20 + q * (bw + gap), y = m ? yB + Math.floor(q / 2) * (hb + 10) : yB;
      var o = '<g data-id="' + p.id + '"><rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + hb + '" rx="10" fill="' + p.pa + '" stroke="' + p.k + '" stroke-width="' + (CA.post === p.id ? 3.5 : 2.5) + '"/>';
      o += T(x + 12, y + 24, nom[q][0], { s: fsT, c: p.tx, a: 'start' });
      tg[q].forEach(function (l, j) { o += T(x + 12, y + 24 + (j + 1) * lh, l, { s: fsM, w: 600, c: '#334155', a: 'start' }); });
      var cy = y + 34 + nlT * lh + rT, puestas = CA.colocadas.filter(function (j) { return AFI[j].p === p.id; });
      for (var j = 0; j < 2; j++) {
        var cx = x + 12 + rT + j * (2 * rT + 8), jj = puestas[j];
        if (jj == null) o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (rT - 1) + '" fill="#FFFFFF" stroke="' + p.k + '" stroke-width="1.5" stroke-dasharray="4 3"/>';
        else o += '<g class="fil-pi__f' + (CA.nueva === jj ? ' fil-pi__nueva' : '') + '" data-f="' + jj + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + rT + '" fill="' + p.k + '" stroke="#FFFFFF" stroke-width="2"/>' + T(cx, cy + (m ? 5.5 : 5), String(jj + 1), { s: m ? 16 : 14, c: '#FFFFFF' }) + '</g>';
      }
      s += o + '</g>';
    });
    var H = yB + (m ? 2 * hb + 10 : hb) + 10;
    var al = 'Cadena de siete fichas: cinco causas anteriores, la decisión y el acto. ' + (P ? P.franja : 'Ninguna postura elegida: las fichas están de pie.') +
      (CA.colocadas.length ? ' Afirmaciones colocadas: ' + CA.colocadas.map(function (j) { return (j + 1) + ' en ' + POS[IDP[AFI[j].p]].nombre.toLowerCase(); }).join('; ') + '.' : '');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* animación 2D: mueve las fichas que ya están dibujadas (los mismos ángulos que el 3D) */
  function pon2d(api, t) {
    CA.t2d = t; CA.th2d = angulos(CA.post, t);
    var svg = api.fig.querySelector('.f23__2d svg'); if (!svg) return;
    var G = g2(!!api.movil), ex = extras2d(CA.post, t);
    [].forEach.call(svg.querySelectorAll('[data-ficha]'), function (g) {
      var i = +g.getAttribute('data-ficha'), dy = i === 6 ? -ex.baja * 0.55 * G.k : 0;
      g.setAttribute('transform', 'translate(0 ' + f1(dy) + ') rotate(' + gra(CA.th2d[i]) + ' ' + f1(px2(G, i)) + ' ' + G.Yf + ')');
    });
    var bd = svg.querySelector('[data-bandera]');
    if (bd) {
      var h = CAD.h * G.k, xFlag = px2(G, 6) + h + 0.3 * G.k, yTop = G.Yf - 1.1 * G.k, ty = yTop + (1 - ex.bandera) * (0.82 * G.k), fw = 0.42 * G.k, fh = 0.27 * G.k;
      bd.setAttribute('d', 'M' + f1(xFlag + 2) + ' ' + f1(ty) + ' L' + f1(xFlag + 2 + fw) + ' ' + f1(ty + fh / 2) + ' L' + f1(xFlag + 2) + ' ' + f1(ty + fh) + ' Z');
    }
  }
  function corre2d(api) {
    if (CA.raf) cancelAnimationFrame(CA.raf);
    CA.raf = 0;
    var fin = CA.post ? duracion(CA.post) : 0;
    if (!CA.post || RMQ || api.fig.getAttribute('data-modo') !== '2d') { pon2d(api, fin); return; }
    pon2d(api, 0);
    var t0 = performance.now();
    (function paso(ahora) {
      var t = Math.min(fin, ahora - t0); pon2d(api, t);
      if (t < fin) CA.raf = requestAnimationFrame(paso); else CA.raf = 0;
    })(t0);
  }
  /* 3D: una mesa con las siete fichas y, detrás de la cadena, quien actúa. Libertarismo: su brazo empuja la ficha de la
     decisión por la arista superior trasera (la ficha 5, recargada en ella, no estorba a la mano). Compatibilismo: una
     barrera detrás de la cadena se levanta. Dialéctica: coloca la ficha del acto en la fila y, cuando cae, sube la
     bandera del fin elegido. Encuadre, rótulos y choques comprobados con PHP en cada instante de las cuatro posturas. */
  var PERS = { x: 0.75, z: -0.62, r: 0.22, h: 0.95, yh: 0.85, rb: 0.03, rm: 0.045 };
  /* la mano toca la arista superior trasera de una ficha (holgura 0.002), desde atrás y arriba */
  function manoEn(q) { var c = (PERS.rm + 0.002) / Math.SQRT2; return [q[0] - CAD.w - c, q[1] + CAD.h + c, q[2] - 0.12]; }
  /* posición de la ficha del acto mientras quien actúa la coloca (dialéctica): de atrás y arriba a su lugar */
  function d6pos(t) { var u = sube(t / CAD.poner); return [CAD.P[6], 0.55 * (1 - u), -0.55 * (1 - u)]; }
  /* hombro: en la superficie del cuerpo, del lado hacia donde va la mano */
  function hombro(H) {
    var dx = H[0] - PERS.x, dz = H[2] - PERS.z, L = Math.sqrt(dx * dx + dz * dz) || 1, r = PERS.r * (1 - 0.2 * PERS.yh / PERS.h) + 0.01;
    return [PERS.x + dx / L * r, PERS.yh, PERS.z + dz / L * r];
  }
  /* brazo en el instante t: [hombro, mano, extensión de 0 a 1], o null si no se ve */
  function brazoEn(p, t) {
    var H;
    if (p === 'lib') { var tb = tBrazo(); if (t < tb) return null; H = manoEn([CAD.P[5], 0, 0]); return [hombro(H), H, 0.15 + 0.85 * sube((t - tb) / 450)]; }
    if (p === 'dia') { if (t >= CAD.poner + 300) return null; H = manoEn(d6pos(Math.min(t, CAD.poner))); return [hombro(H), H, t <= CAD.poner ? 1 : 1 - 0.85 * sube((t - CAD.poner) / 300)]; }
    return null;
  }
  function cuerpo(M, r, h, col, cab, ari) {
    return [M.cilindro(r, r * 0.8, h, 16, { color: col, arista: ari, pos: [0, h / 2, 0] }), M.esfera(r * 0.8, 10, 14, { color: cab, arista: ari, pos: [0, h + r * 0.8 + 0.02, 0] })];
  }
  function escenaCadena(esc, M, api) {
    var RGB = M.color.rgb, d = {}, P = CAD.P, h = CAD.h, w = CAD.w;
    /* marcadores invisibles: dan a la vista 3D las cuatro posturas en orden (para recorrerlas con el teclado) */
    POS.forEach(function (p) { esc.agrega(M.caja(0.01, 0.01, 0.01, { id: p.id, visible: false })); });
    esc.agrega(M.caja(5.5, 0.04, 2.0, { color: '#F1F5F9', arista: '#CBD5E1', pos: [0.55, -0.02, -0.15], selec: false, capa: -2 }));
    /* fichas: grupo con el eje en la arista inferior delantera; la caja va a su izquierda */
    d.cajas = []; d.fichas = P.map(function (px, i) {
      var c = i < 5 ? GRIS : (i === 5 ? DEC0 : { f: ACTO.c3, b: ACTO.b }), bx = M.caja(w, h, 0.42, { color: c.f, arista: c.b, pos: [-w / 2, h / 2, 0] });
      d.cajas.push(bx);
      var g = M.grupo([bx], { pos: [px, 0, 0] }); esc.agrega(g); return g;
    });
    /* quien actúa, detrás de la cadena */
    esc.agrega(M.grupo(cuerpo(M, PERS.r, PERS.h, '#CBD5E1', '#E2E8F0', '#64748B'), { pos: [PERS.x, 0, PERS.z] }));
    /* brazo: un tubo de largo 1 sobre el eje x que se orienta y se estira del hombro a la mano; la mano es una esfera */
    d.brazo = M.grupo([M.tubo([[0, 0, 0], [1, 0, 0]], PERS.rb, 10, { color: '#E2E8F0', arista: '#64748B' })], { visible: false });
    d.mano = M.esfera(PERS.rm, 8, 10, { color: '#FBBF24', arista: '#B45309', visible: false });
    esc.agrega(d.brazo, d.mano);
    /* compatibilismo: barrera detrás de la cadena, entre la decisión y el acto; se levanta al empezar */
    var xb = (P[5] + P[6]) / 2 - w / 2;
    d.barra = M.grupo([0, 1, 2, 3].map(function (b) { return M.caja(0.05, 0.05, 0.15, { color: b % 2 ? '#FFFFFF' : '#DC2626', arista: '#7F1D1D', pos: [0, 0, 0.075 + b * 0.15] }); }), { pos: [xb, 0.72, -0.45] });
    d.barrera = M.grupo([M.cilindro(0.035, 0.035, 0.72, 12, { color: '#94A3B8', arista: '#475569', pos: [xb, 0.36, -0.45] }), d.barra], { id: 'com', visible: false });
    esc.agrega(d.barrera);
    /* dialéctica: bandera del fin elegido, después de donde cae el acto */
    var xF = P[6] + h + 0.3;
    d.tela = M.caja(0.42, 0.26, 0.02, { color: '#C4B5FD', arista: '#6D28D9', pos: [xF + 0.21, 0.2, 0] });
    d.bandera = M.grupo([M.cilindro(0.025, 0.025, 1.1, 10, { color: '#A8A29E', arista: '#57534E', pos: [xF, 0.55, 0] }), d.tela], { id: 'dia', visible: false });
    esc.agrega(d.bandera);
    /* rótulos: la decisión, al frente y abajo; el acto, a la derecha de su ficha; «Sin impedimento», sobre «Quien actúa».
       En celular el lienzo es más angosto y los rótulos pesan más: anclas propias. Encuadre y rótulos comprobados con PHP
       (mismo acomodo que motor3d) en PC, tableta, celular y pantalla completa, en cada instante de las cuatro posturas. */
    var EM = api.movil;
    d.etqC = M.etiqueta([P[2] - w / 2, 1.02, 0.2], 'Causas anteriores', { etqColor: RGB('#64748B'), etqTexto: '#334155' });
    d.etqD = M.etiqueta(EM ? [P[5] - 0.2, -0.42, 0.85] : [P[5] - w / 2, -0.08, 0.8], 'Decisión', { etqColor: RGB('#334155'), etqTexto: '#1E293B' });
    d.etqA = M.etiqueta([P[6] + (EM ? 0.75 : 0.4), 0.42, 0.21], 'Acto', { etqColor: RGB(ACTO.b), etqTexto: '#991B1B' });
    d.etqQ = M.etiqueta([PERS.x, 1.42, PERS.z], 'Quien actúa', { etqColor: RGB('#64748B'), etqTexto: '#334155' });
    d.etqB = M.etiqueta([xb, EM ? 2.15 : 1.85, -0.45], 'Sin impedimento', { id: 'com', etqColor: RGB('#0F766E'), etqTexto: '#115E59', visible: false });
    d.etqF = M.etiqueta([xF + 0.21, 1.3, 0], 'Fin elegido', { id: 'dia', etqColor: RGB('#6D28D9'), etqTexto: '#5B21B6', visible: false });
    esc.agrega(d.etqC, d.etqD, d.etqA, d.etqQ, d.etqB, d.etqF);
    /* aplica el instante t de la postura p (sin postura: todo de pie) */
    d.pon = function (p, t) {
      var th = angulos(p, t), Pp = p ? POS[IDP[p]] : null, c = colDec(Pp);
      d.fichas.forEach(function (g, i) { g.rot[2] = -th[i]; });
      d.cajas[5].color = RGB(c.f); d.cajas[5].arista = RGB(c.b);
      d.fichas[5].id = p || null;
      d.etqD.texto = Pp ? Pp.d5 : 'Decisión'; d.etqD.etqColor = RGB(Pp ? Pp.k : '#334155'); d.etqD.etqTexto = Pp ? Pp.tx : '#1E293B'; d.etqD.id = p || null;
      /* brazo (libertarismo y dialéctica): orienta el tubo con rot = [0, yaw, inclinación] y lo estira en x */
      var B = brazoEn(p, t);
      d.brazo.visible = d.mano.visible = !!B; d.brazo.id = d.mano.id = B ? p : null;
      if (B) {
        var S = B[0], v = [(B[1][0] - S[0]) * B[2], (B[1][1] - S[1]) * B[2], (B[1][2] - S[2]) * B[2]], L = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
        d.brazo.pos = S.slice(); d.brazo.rot = [0, Math.atan2(-v[2], v[0]), Math.atan2(v[1], Math.sqrt(v[0] * v[0] + v[2] * v[2]))]; d.brazo.esc = [Math.max(L, 0.001), 1, 1];
        d.mano.pos = [S[0] + v[0], S[1] + v[1], S[2] + v[2]]; d.mano.color = RGB(Pp.c3); d.mano.arista = RGB(Pp.k);
      }
      /* barrera del compatibilismo: se levanta en medio segundo (gira sobre el eje x hasta quedar vertical) */
      d.barrera.visible = d.etqB.visible = p === 'com'; d.barra.rot[0] = -Math.PI / 2 * sube(t / 500);
      /* dialéctica: la ficha del acto baja a la fila y la bandera sube cuando el acto cae */
      d.bandera.visible = d.etqF.visible = p === 'dia';
      d.fichas[6].pos = p === 'dia' ? d6pos(t) : [P[6], 0, 0];
      d.tela.pos[1] = 0.2 + 0.75 * (p === 'dia' ? sube((t - tBandera()) / 500) : 0);
      /* el rótulo «Acto» aparece cuando la ficha ya está en su lugar (en la dialéctica, quien actúa la coloca) */
      d.etqA.visible = !(p === 'dia' && t < CAD.poner);
      esc._registra();
    };
    d.corre = function (anima) {
      var p = CA.post, fin = p ? duracion(p) : 0, tok = ++CA.corrida;
      /* con la vista 3D oculta solo deja el estado final: al mostrarla, la cadena vuelve a caer (modoCadena) */
      if (!p || anima === false || api.fig.getAttribute('data-modo') !== '3d') { d.pon(p, fin); esc.pide(); return; }
      d.pon(p, 0);
      reloj(esc, fin, function (t) { if (tok === CA.corrida) d.pon(p, t); });
    };
    d.corre(false);
    esc.datos = d;
  }
  /* al cambiar de vista, la cadena vuelve a caer en la vista nueva */
  function modoCadena(m, api) {
    if (!CA.post) return;
    if (m === '2d') corre2d(api); else if (api.esc && api.esc.datos) api.esc.datos.corre();
  }
  function selCadena(id, api) {
    CA.post = id;
    if (api.redibuja2d) api.redibuja2d();
    corre2d(api);
    if (api.esc && api.esc.datos) api.esc.datos.corre();
  }
  function labCadena(el) {
    el.innerHTML = '<div class="fil-pi"><p class="fil-pi__marc" aria-live="polite"></p><div class="fil-pi__q"><span class="fil-pi__n"></span><p class="fil-pi__txt"></p></div>' +
      '<div class="fil-pi__ops" role="group" aria-label="Elige la postura que hace esta afirmación">' + POS.map(function (p) { return '<button type="button" class="fil-pi__op" data-p="' + p.id + '" style="--k:' + p.k + '">' + p.nombre + '</button>'; }).join('') + '</div>' +
      '<div class="fil-pi__fb" aria-live="polite"></div><div class="fil-pi__acc"><button type="button" class="btn-lab" data-a="sig" disabled>Siguiente afirmación</button><button type="button" class="btn-lab btn-lab--sec" data-a="otra">Repetir la caída</button><button type="button" class="btn-lab btn-lab--sec" data-a="reset">Reiniciar</button></div>' +
      '<div class="fil-da__fin" hidden><p class="fil-da__ft"><b>Para terminar:</b> según la reseña de 1969, ¿en qué posturas desaparece la responsabilidad moral?</p><div class="fil-da__ops" role="group" aria-label="¿En qué posturas desaparece la responsabilidad moral?">' +
      RESP.map(function (c, i) { return '<button type="button" class="fil-pi__op" data-c="' + i + '" style="--k:#6D28D9">' + c.t + '</button>'; }).join('') + '</div><div class="fil-pi__fb fil-ca__fb2" aria-live="polite"></div></div></div>';
    var marc = el.querySelector('.fil-pi__marc'), num = el.querySelector('.fil-pi__n'), txt = el.querySelector('.fil-pi__txt'), fb = el.querySelector('.fil-pi__fb'), sig = el.querySelector('[data-a="sig"]');
    var fin = el.querySelector('.fil-da__fin'), fb2 = el.querySelector('.fil-ca__fb2');
    function ok1() { return Object.keys(CA.hechos).filter(function (k) { return CA.hechos[k]; }).length; }
    function pinta() {
      var n = Object.keys(CA.hechos).length, todo = CA.colocadas.length === AFI.length;
      marc.innerHTML = todo ? '<b>Terminaste las afirmaciones.</b> Aciertos al primer intento: <b class="fil-fr__res">' + ok1() + ' de ' + AFI.length + '</b>.' : 'Aciertos al primer intento: <b>' + ok1() + ' de ' + n + '</b> · afirmaciones en su postura: ' + CA.colocadas.length + ' de ' + AFI.length + '.';
      num.textContent = 'Afirmación ' + (CA.i + 1) + ' de ' + AFI.length;
      txt.textContent = '«' + AFI[CA.i].q + '»';
      var hecha = CA.colocadas.indexOf(CA.i) >= 0;
      [].forEach.call(el.querySelectorAll('.fil-pi__op[data-p]'), function (b) {
        var pid = b.getAttribute('data-p'), mal = (CA.intentos[CA.i] || []).indexOf(pid) >= 0;
        b.classList.toggle('bien', hecha && pid === AFI[CA.i].p); b.classList.toggle('mal', !hecha && mal);
        b.setAttribute('aria-pressed', (hecha && pid === AFI[CA.i].p) || (!hecha && mal) ? 'true' : 'false'); b.disabled = hecha;
      });
      sig.disabled = !hecha || todo; sig.textContent = todo ? 'Todas en su postura' : 'Siguiente afirmación';
      fin.hidden = !todo;
      [].forEach.call(fin.querySelectorAll('[data-c]'), function (b) {
        var i = +b.getAttribute('data-c'), bien = CA.resp === i, mal = CA.intR.indexOf(i) >= 0;
        b.classList.toggle('bien', bien); b.classList.toggle('mal', mal); b.setAttribute('aria-pressed', bien || mal ? 'true' : 'false'); b.disabled = CA.resp != null;
      });
      if (!todo) fb2.innerHTML = '';
    }
    function aplica() { var api = FIL.figs.cadena; if (api && api.redibuja2d) api.redibuja2d(); pinta(); }
    function responde(pid) {
      var j = CA.i, A = AFI[j], p = POS[IDP[A.p]];
      if (CA.colocadas.indexOf(j) >= 0) return;
      if (pid === A.p) {
        if (!(j in CA.hechos)) CA.hechos[j] = true;
        CA.colocadas.push(j); CA.ultima = j; CA.nueva = j;
        fb.innerHTML = '<b class="fil-ok">✓ Correcto:</b> es una afirmación del <b style="color:' + p.tx + '">' + minus(p.nombre) + '</b>. ' + A.por;
        pinta();
        /* la figura muestra la postura: su cadena cae en 2D y en 3D */
        if (FIL.figs.cadena && FIL.figs.cadena.selecciona) FIL.figs.cadena.selecciona(A.p); else aplica();
      } else {
        CA.hechos[j] = false; CA.nueva = null; (CA.intentos[j] = CA.intentos[j] || []).push(pid);
        fb.innerHTML = '<b class="fil-no">✗ Aún no:</b> no es una afirmación del <b>' + minus(POS[IDP[pid]].nombre) + '</b>. Pistas: ' + POS.map(function (x) { return '<span style="color:' + x.tx + '">' + minus(x.tag) + '</span> (' + minus(x.corto) + ')'; }).join(' · ') + '.';
        aplica();
      }
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-p')) responde(b.getAttribute('data-p'));
      else if (b.getAttribute('data-a') === 'sig') {
        for (var t = 1; t <= AFI.length; t++) { var j = (CA.i + t) % AFI.length; if (CA.colocadas.indexOf(j) < 0) { CA.i = j; break; } }
        fb.innerHTML = ''; CA.nueva = null; aplica();
      } else if (b.getAttribute('data-a') === 'otra') { var api = FIL.figs.cadena; if (api) { if (!CA.post) api.selecciona('det'); else selCadena(CA.post, api); } }
      else if (b.getAttribute('data-a') === 'reset') { CA.i = 0; CA.hechos = {}; CA.colocadas = []; CA.ultima = null; CA.nueva = null; CA.intentos = {}; CA.resp = null; CA.intR = []; fb.innerHTML = ''; fb2.innerHTML = ''; aplica(); }
      else if (b.hasAttribute('data-c')) {
        var i = +b.getAttribute('data-c'), c = RESP[i]; if (CA.resp != null) return;
        if (c.ok) { CA.resp = i; fb2.innerHTML = '<b class="fil-ok">✓ Correcto.</b> ' + c.por; }
        else { if (CA.intR.indexOf(i) < 0) CA.intR.push(i); fb2.innerHTML = '<b class="fil-no">✗ Aún no.</b> ' + c.por; }
        pinta();
      }
    });
    FIL.labs = FIL.labs || {};
    FIL.labs.cadena = { estado: CA, afirmaciones: AFI, posturas: POS, respuestas: RESP, responde: responde, pinta: pinta, aplica: aplica, fisica: { cad: CAD, alfa: ALFA, delta: DELTA, angulos: angulos, duracion: duracion, horario: horario, esquinas: esquinas, hueco: hueco, tBrazo: tBrazo, tBandera: tBandera, brazoEn: brazoEn, manoEn: manoEn, d6pos: d6pos, pers: PERS } };
    pinta();
  }

  /* ======================================================================
     Figura 2: el árbol de Aristóteles (Ética nicomáquea III 1, 3 y 5). Cinco preguntas llevan a seis veredictos.
     Sí va siempre a la izquierda y No a la derecha. Los casos del laboratorio parten de los ejemplos del libro III.
     ====================================================================== */
  var PREG = {
    A: { q: '¿El principio que mueve la acción está fuera de quien actúa, sin que esa persona aporte nada?', corto: '¿El principio de la acción está fuera de quien actúa?', si: 'forzado', no: 'B',
      pista: 'Pregúntate quién mueve el cuerpo: si es la propia persona, el principio está en ella, aunque actúe con miedo o con enojo.' },
    B: { q: '¿Actuó sin saber algo de lo que hacía?', corto: '¿Actuó sin saber algo de lo que hacía?', si: 'C', no: 'D',
      pista: 'Fíjate si el caso dice que no sabía algo: qué hacía, con qué, a quién, para qué o cómo.' },
    C: { q: '¿Esa ignorancia es culpa suya: se embriagó, fue un descuido o ignoraba algo que debía saber y no era difícil?', corto: '¿Esa ignorancia es culpa suya?', si: 'resp', no: 'E',
      pista: 'Aristóteles culpa la ignorancia que viene de embriagarse, del descuido o de no saber lo que se debía y no era difícil (III 5).' },
    D: { q: '¿Hizo algo que en abstracto nadie elegiría, por miedo a un mal mayor o por un fin noble?', corto: '¿Por miedo a un mal mayor o por un fin noble?', si: 'mixto', no: 'volunt',
      pista: 'Lo mixto es hacer algo que en abstracto nadie elegiría, por miedo a un mal mayor o por un fin noble (III 1).' },
    E: { q: '¿Le duele lo que hizo y se arrepiente?', corto: '¿Le duele lo que hizo y se arrepiente?', si: 'invol', no: 'novol',
      pista: 'Lee qué siente la persona cuando sabe lo que hizo.' }
  };
  var VER = [
    { id: 'forzado', nombre: 'Forzado: involuntario', corto: 'Forzado', k: '#475569', tx: '#334155', pa: '#F1F5F9', c3: '#CBD5E1',
      info: '<p>«Es forzado aquello cuyo principio está fuera, y en lo que no aporta nada quien actúa o padece»; por ejemplo, si el viento, o unas personas que lo tienen en su poder, lo llevaran a alguna parte (III 1).</p>' },
    { id: 'resp', nombre: 'Responsable de su ignorancia', corto: 'Responsable', k: '#B45309', tx: '#92400E', pa: '#FEF3C7', c3: '#FBBF24',
      info: '<p>Se castiga a alguien por su misma ignorancia si se le considera responsable de ella, como cuando se duplican las penas por embriaguez: el principio está en esa persona, que tenía el poder de no embriagarse (III 5). Lo mismo con lo que se ignora de las leyes que se debía saber y no es difícil, o por descuido.</p>' },
    { id: 'invol', nombre: 'Involuntario por ignorancia', corto: 'Involuntario', k: '#BE185D', tx: '#9D174D', pa: '#FCE7F3', c3: '#F472B6',
      info: '<p>Se ignora alguna circunstancia particular del acto (qué se hace, con qué, a quién, para qué o cómo), como Mérope, que creyó que su hijo era un enemigo. Y lo hecho por una ignorancia así debe ser doloroso e implicar arrepentimiento (III 1).</p>' },
    { id: 'novol', nombre: 'No voluntario', corto: 'No voluntario', k: '#6D28D9', tx: '#5B21B6', pa: '#EDE9FE', c3: '#A78BFA',
      info: '<p>Quien hizo algo por ignorancia y no siente la menor molestia por su acción no actuó voluntariamente, porque no sabía lo que hacía, pero tampoco involuntariamente, porque no le duele. Aristóteles prefiere darle un nombre propio (III 1).</p>' },
    { id: 'mixto', nombre: 'Mixto: más bien voluntario', corto: 'Mixto', k: '#1D4ED8', tx: '#1E40AF', pa: '#E7F1FB', c3: '#60A5FA',
      info: '<p>Lo que se hace por miedo a males mayores o por algún fin noble, como echar la carga al mar en una tormenta para salvarse: nadie lo elegiría en abstracto, pero en el momento en que se hace es digno de elección. Son acciones mixtas, «pero se parecen más a las voluntarias» (III 1).</p>' },
    { id: 'volunt', nombre: 'Voluntario', corto: 'Voluntario', k: '#0F766E', tx: '#115E59', pa: '#CCFBF1', c3: '#2DD4BF',
      info: '<p>«Lo voluntario parece ser aquello cuyo principio está en quien actúa, que conoce las circunstancias particulares de la acción» (III 1). Y quizá no sea correcto llamar involuntario a lo que se hace por enojo o por apetito.</p>' }
  ];
  var IDV = {}; VER.forEach(function (v, k) { IDV[v.id] = k; });
  /* cada caso: la respuesta de Aristóteles en cada pregunta de su camino y por qué */
  var CASOS = [
    { q: 'Un viento fuerte arrastra a alguien a un lugar al que no quería ir.', r: { A: [true, 'Sí: el principio que la mueve está fuera, y esa persona no aporta nada. Es el ejemplo de Aristóteles: «si el viento lo llevara a alguna parte» (III 1).'] } },
    { q: 'Por enojo, alguien insulta a otra persona sabiendo lo que hace.', r: { A: [false, 'No: es esa persona quien habla; el principio está en ella.'], B: [false, 'No: sabe lo que hace y a quién se lo hace.'], D: [false, 'No: insultar no es algo que haga por miedo a un mal mayor. Aristóteles advierte que quizá no sea correcto llamar involuntario a lo que se hace por enojo o por apetito (III 1).'] } },
    { q: 'En una tormenta, la tripulación echa la carga al mar para salvar el barco y sus vidas.', r: { A: [false, 'No: la tripulación mueve sus propias manos; el principio que mueve los miembros está en quienes actúan (III 1).'], B: [false, 'No: saben lo que hacen y para qué.'], D: [true, 'Sí: en abstracto nadie tira sus bienes, pero lo hacen por miedo a un mal mayor, perder la vida (III 1).'] } },
    { q: 'Alguien da a otra persona una bebida para curarla, sin poder saber que le haría daño; la bebida la mata, y quien la dio sufre y se arrepiente.', r: { A: [false, 'No: lo hace con su propia mano.'], B: [true, 'Sí: ignoraba el efecto de lo que daba, una circunstancia particular del acto (III 1: dar a alguien una bebida para salvarlo y matarlo).'], C: [false, 'No: el caso dice que no podía saberlo; no hubo descuido.'], E: [true, 'Sí: sufre y se arrepiente. Por eso es involuntario (III 1).'] } },
    { q: 'Alguien se embriaga y, sin darse cuenta de lo que hace, rompe un objeto ajeno.', r: { A: [false, 'No: es esa persona quien actúa.'], B: [true, 'Sí: actúa sin saber lo que hace. Aristóteles dice que quien está ebrio actúa «en ignorancia» (III 1).'], C: [true, 'Sí: tenía el poder de no embriagarse, y la embriaguez fue la causa de su ignorancia; por eso se duplicaban las penas (III 5).'] } },
    { q: 'Durante un combate de práctica, alguien quiere solo tocar a la persona con la que practica y, sin ningún descuido, la hiere. Al saberlo, no siente la menor molestia.', r: { A: [false, 'No: es esa persona quien da el golpe.'], B: [true, 'Sí: no sabía cómo estaba actuando; quería tocar y hirió (III 1: el ejemplo del combate de práctica).'], C: [false, 'No: el caso dice que no hubo descuido.'], E: [false, 'No: no siente la menor molestia. Entonces no es involuntario, sino no voluntario (III 1).'] } },
    { q: 'Alguien incumple un reglamento que debía conocer y que no era difícil de conocer.', r: { A: [false, 'No: es esa persona quien actúa.'], B: [true, 'Sí: ignoraba la regla.'], C: [true, 'Sí: se castiga a quien ignora algo de las leyes que debía saber y que no es difícil (III 5).'] } },
    { q: 'Después de pensarlo, alguien decide devolver una cartera que encontró en la calle.', r: { A: [false, 'No: es esa persona quien decide y actúa.'], B: [false, 'No: sabe lo que hace.'], D: [false, 'No: devolver la cartera no es algo que en abstracto nadie elegiría. Además de voluntario, es elegido: la elección es un deseo deliberado de cosas que están en nuestro poder (III 3).'] } }
  ];
  /* veredicto y camino de cada caso según las respuestas de Aristóteles */
  CASOS.forEach(function (c) {
    var n = 'A', camino = [];
    while (PREG[n]) { var r = c.r[n][0]; camino.push([n, r]); n = r ? PREG[n].si : PREG[n].no; }
    c.camino = camino; c.ver = n;
  });
  /* AR: caso en curso (i), respuestas dadas en su camino (paso), intentos fallidos por caso y pregunta, casos terminados */
  var AR = { i: 0, paso: 0, fallos: {}, hechos: {}, terminados: [], nueva: null };
  function nodoActual() { var c = CASOS[AR.i]; return AR.paso < c.camino.length ? c.camino[AR.paso][0] : c.ver; }
  function terminado(i) { return AR.terminados.indexOf(i) >= 0; }
  /* posiciones del árbol en 2D (PC): centro x, renglón y ancho de cada caja */
  var ARB2 = { A: [300, 0, 300], forzado: [112, 1, 180], B: [420, 1, 300], C: [230, 2, 250], D: [560, 2, 250], resp: [95, 3, 160], E: [285, 3, 200], mixto: [490, 3, 160], volunt: [642, 3, 124], invol: [200, 4, 190], novol: [380, 4, 150] };
  var ARISTAS = [['A', 'forzado', true], ['A', 'B', false], ['B', 'C', true], ['B', 'D', false], ['C', 'resp', true], ['C', 'E', false], ['E', 'invol', true], ['E', 'novol', false], ['D', 'mixto', true], ['D', 'volunt', false]];
  function enCamino(a, b) {
    var c = CASOS[AR.i], hasta = Math.min(AR.paso, c.camino.length);
    for (var j = 0; j < hasta; j++) { var n = c.camino[j][0], sig = c.camino[j][1] ? PREG[n].si : PREG[n].no; if (n === a && sig === b) return true; }
    return false;
  }
  function visitado(n) { var c = CASOS[AR.i]; for (var j = 0; j <= Math.min(AR.paso, c.camino.length - 1); j++) if (c.camino[j][0] === n) return true; return AR.paso >= c.camino.length && c.ver === n; }
  function svgArbol(api) {
    var m = !!(api && api.movil), W = m ? 400 : 720, s = '', fs = m ? 15 : 14, lh = fs + 4, AZ = '#1D4ED8', GU = 30, FR = 30;
    if (m) s += T(W / 2, 28, 'Ética nicomáquea III:', { s: 17, c: '#334155' }) + T(W / 2, 50, '¿voluntario o involuntario?', { s: 17, c: '#334155' });
    else s += T(W / 2, 30, 'Ética nicomáquea III: ¿voluntario o involuntario?', { s: 16, c: '#334155' });
    /* cada pregunta deja a su izquierda un carril para la ficha del caso; cada veredicto, abajo, un renglón para las
       fichas de los casos que terminan en él (a lo más dos) */
    var caja = {}, H;
    function lineas(id, ancho) { var esP = !!PREG[id], t = esP ? id + '. ' + PREG[id].corto : VER[IDV[id]].nombre; return renglonesPx(t, ancho - (esP ? GU + 12 : 22), fs, esP ? 600 : 700); }
    function alto(id, ls) { return 16 + ls.length * lh + (PREG[id] ? 0 : FR); }
    if (!m) {
      /* árbol de arriba abajo: cada renglón empieza donde termina la caja más alta del anterior */
      var yR = [], maxR = [0, 0, 0, 0, 0];
      Object.keys(ARB2).forEach(function (id) { var a = ARB2[id], ls = lineas(id, a[2]); caja[id] = { ls: ls, w: a[2], x: a[0] - a[2] / 2, h: alto(id, ls) }; maxR[a[1]] = Math.max(maxR[a[1]], caja[id].h); });
      var y = 50; maxR.forEach(function (hh, r) { yR[r] = y; y += hh + 40; });
      Object.keys(ARB2).forEach(function (id) { caja[id].y = yR[ARB2[id][1]]; });
      H = y - 40 + 14;
    } else {
      /* en celular, árbol en sangría: cada hijo debajo de su padre, un nivel más adentro */
      var orden = [['A', 0], ['forzado', 1], ['B', 1], ['C', 2], ['resp', 3], ['E', 3], ['invol', 4], ['novol', 4], ['D', 2], ['mixto', 3], ['volunt', 3]], ym = 66;
      orden.forEach(function (o) {
        var x = 12 + o[1] * 40, ww = W - 12 - x, ls = lineas(o[0], ww);
        caja[o[0]] = { x: x, y: ym, w: ww, h: alto(o[0], ls), ls: ls };
        ym += caja[o[0]].h + 10;
      });
      H = ym + 4;
    }
    /* aristas con su «Sí» o «No» (las del camino del caso en curso, más gruesas y azules) */
    ARISTAS.forEach(function (e) {
      var a = caja[e[0]], b = caja[e[1]], on = enCamino(e[0], e[1]), col = on ? AZ : '#94A3B8', sw = on ? 4 : 2, xa, ya, xb, yb, tx, ty, d;
      if (!m) { xa = a.x + a.w / 2 + (e[2] ? -a.w / 4 : a.w / 4); ya = a.y + a.h; xb = b.x + b.w / 2; yb = b.y; d = 'M' + f1(xa) + ' ' + f1(ya) + ' L' + f1(xb) + ' ' + f1(yb); tx = xa + (xb - xa) * 0.45 + (e[2] ? -17 : 17); ty = ya + (yb - ya) * 0.45 + 5; }
      else { xa = a.x + 10; ya = a.y + a.h; xb = b.x; yb = b.y + 17; d = 'M' + f1(xa) + ' ' + f1(ya) + ' V' + f1(yb) + ' H' + f1(xb); tx = (xa + xb) / 2; ty = yb + 5; }
      s += '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + sw + '" stroke-linecap="round"/>';
      var et = e[2] ? 'Sí' : 'No', fe = m ? 15 : 14, wt = m ? 34 : mide('No', fe, 800) + 12, rx = tx - wt / 2;
      s += '<rect x="' + f1(rx) + '" y="' + f1(ty - fe) + '" width="' + f1(wt) + '" height="' + (fe + 5) + '" rx="9" fill="' + (e[2] ? '#E6F6EA' : '#F1F5F9') + '" stroke="' + (on ? AZ : '#CBD5E1') + '"/>' + T(tx, ty, et, { s: fe, w: 800, c: e[2] ? '#166534' : '#334155' });
    });
    /* preguntas y veredictos; la ficha del caso en curso va en el carril de su pregunta; las de los casos terminados,
       en el renglón de su veredicto */
    var actual = nodoActual(), fin = terminado(AR.i);
    Object.keys(caja).forEach(function (id) {
      var c = caja[id], v = VER[IDV[id]], esP = !!PREG[id], vis = visitado(id), o = '', x0 = c.x + (esP ? GU + 4 : 11);
      var fill = esP ? (vis ? '#E7F1FB' : '#FFFFFF') : v.pa, borde = esP ? (vis ? AZ : '#94A3B8') : v.k;
      o += '<rect x="' + f1(c.x) + '" y="' + f1(c.y) + '" width="' + f1(c.w) + '" height="' + f1(c.h) + '" rx="10" fill="' + fill + '" stroke="' + borde + '" stroke-width="' + (vis ? 3 : 2) + '"/>';
      if (esP) o += '<path d="M' + f1(c.x + GU) + ' ' + f1(c.y + 6) + ' V' + f1(c.y + c.h - 6) + '" stroke="' + (vis ? '#93C5FD' : '#E2E8F0') + '" stroke-width="1.5"/>';
      c.ls.forEach(function (l, j) { o += T(x0, c.y + 6 + (j + 1) * lh - 3, l, { s: fs, w: esP ? 600 : 700, c: esP ? '#1E293B' : v.tx, a: 'start' }); });
      if (!esP) {
        AR.terminados.filter(function (i) { return CASOS[i].ver === id; }).forEach(function (i, j) {
          var cx = c.x + 11 + 11 + j * 26, cy = c.y + c.h - 16;
          o += '<g class="fil-pi__f' + (AR.nueva === i ? ' fil-pi__nueva' : '') + '"><circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="11" fill="' + v.k + '" stroke="#FFFFFF" stroke-width="2"/>' + T(cx, cy + 5, String(i + 1), { s: m ? 15 : 14, c: '#FFFFFF' }) + '</g>';
        });
        s += '<g data-id="' + id + '">' + o + '</g>';
      } else s += o;
      if (esP && id === actual && !fin) {
        var tx2 = c.x + GU / 2 + 1, ty2 = c.y + c.h / 2;
        s += '<g class="fil-pi__nueva"><circle cx="' + f1(tx2) + '" cy="' + f1(ty2) + '" r="11" fill="' + AZ + '" stroke="#FFFFFF" stroke-width="2"/>' + T(tx2, ty2 + 5, String(AR.i + 1), { s: m ? 15 : 14, c: '#FFFFFF' }) + '</g>';
      }
    });
    var al = 'Árbol de Aristóteles con cinco preguntas y seis veredictos: forzado, responsable de su ignorancia, involuntario por ignorancia, no voluntario, mixto y voluntario. Caso ' + (AR.i + 1) + ': ' + CASOS[AR.i].q +
      (AR.paso ? ' Respuestas: ' + CASOS[AR.i].camino.slice(0, AR.paso).map(function (x) { return x[0] + ' ' + (x[1] ? 'sí' : 'no'); }).join(', ') + '.' : '') + (AR.terminados.length ? ' Casos terminados: ' + AR.terminados.map(function (i) { return (i + 1) + ' en ' + VER[IDV[CASOS[i].ver]].nombre.toLowerCase(); }).join('; ') + '.' : '');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '"' + (m ? ' style="max-height:none"' : '') + ' role="group" aria-label="' + esc1(al) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>' + s + '</svg>';
  }
  /* 3D: el árbol en el piso. Cada pregunta es una base con su letra en una placa trasera, levantada sobre un poste para
     que las aristas que llegan pasen por debajo; cada veredicto, una plataforma de su color. La ficha del caso salta de
     una base a otra en arco y, al llegar al veredicto, se queda en un hueco de la plataforma. Encuadre, saltos y piezas
     comprobados con PHP. */
  var ARB3 = { A: [-0.57, -2], forzado: [-2.36, -1], B: [0.57, -1], C: [-1.24, 0], D: [1.9, 0], resp: [-2.52, 1], E: [-0.71, 1], mixto: [1.24, 1], volunt: [2.69, 1], invol: [-1.52, 2], novol: [0.19, 2] };
  var RB = 0.32, RV = 0.42, RF = 0.13, RT = 0.1, PLACA = { w: 0.36, h: 0.26, d: 0.04, y0: 0.1, z: -RB - 0.04 };
  function lugarFicha(n) { var p = ARB3[n]; return PREG[n] ? [p[0], 0.05 + RF, p[1]] : [p[0], 0.08 + RF, p[1]]; }
  function lugarHueco(i) {
    var v = CASOS[i].ver, k = AR.terminados.filter(function (j) { return CASOS[j].ver === v; }).indexOf(i), p = ARB3[v];
    return [p[0] + (k < 0 ? 0 : (k - 0.5) * 0.36), 0.08 + RT, p[1]];
  }
  function escenaArbol(esc, M, api) {
    var RGB = M.color.rgb, d = {};
    esc.agrega(M.caja(6.6, 0.04, 5.4, { color: '#F8FAFC', arista: '#CBD5E1', pos: [0.1, -0.02, 0], selec: false, capa: -2 }));
    /* aristas en el piso (de borde a borde) y su letrero «SÍ» o «NO» del lado exterior (como las píldoras de la vista 2D),
       a 0.10 de su tubo; letreros, saltos, encuadre y rótulos comprobados con PHP en PC, tableta, celular y pantalla completa */
    d.tubos = {};
    ARISTAS.forEach(function (e) {
      var a = ARB3[e[0]], b = ARB3[e[1]], dx = b[0] - a[0], dzz = b[1] - a[1], L = Math.sqrt(dx * dx + dzz * dzz), ux = dx / L, uz = dzz / L, rb = PREG[e[1]] ? RB : RV;
      var tb = M.tubo([[a[0] + ux * RB, 0.025, a[1] + uz * RB], [b[0] - ux * rb, 0.025, b[1] - uz * rb]], 0.025, 8, { color: '#94A3B8', selec: false });
      d.tubos[e[0] + '>' + e[1]] = tb; esc.agrega(tb);
      var t = 0.42, sx = e[2] ? 1 : -1, nx = -uz * sx, nz = ux * sx, off = 0.22 * Math.abs(nx) + 0.12 * Math.abs(nz) + 0.025 + 0.1, cx = a[0] + dx * t + nx * off, cz = a[1] + dzz * t + nz * off;
      esc.agrega(M.caja(0.44, 0.012, 0.24, { color: e[2] ? '#E6F6EA' : '#F1F5F9', arista: e[2] ? '#86EFAC' : '#CBD5E1', pos: [cx, 0.006, cz], selec: false, textos: [null, null, e[2] ? 'SÍ' : 'NO', null, null, null], textoColor: e[2] ? '#166534' : '#334155', textoAlto: 0.16 }));
    });
    /* bases de las preguntas: disco y, detrás, la placa con la letra sobre un poste (las aristas pasan por debajo) */
    d.bases = {};
    Object.keys(PREG).forEach(function (n) {
      var p = ARB3[n], g = M.grupo([
        M.cilindro(RB, RB, 0.05, 24, { color: '#FFFFFF', arista: '#94A3B8', pos: [0, 0.025, 0] }),
        M.cilindro(0.015, 0.015, PLACA.y0, 8, { color: '#94A3B8', arista: '#64748B', pos: [0, PLACA.y0 / 2, PLACA.z] }),
        M.caja(PLACA.w, PLACA.h, PLACA.d, { color: '#E7F1FB', arista: '#1D4ED8', pos: [0, PLACA.y0 + PLACA.h / 2, PLACA.z], textos: [null, null, null, null, n, null], textoColor: '#1E3A8A', textoAlto: 0.2 })
      ], { pos: [p[0], 0, p[1]] });
      d.bases[n] = g; esc.agrega(g);
    });
    /* plataformas de los veredictos (seleccionables) con su rótulo */
    /* rótulos: en celular (lienzo angosto) los de las dos filas de abajo van al frente de su plataforma y los de la última
       fila se separan; Forzado se corre a la izquierda para no tapar su letrero «SÍ» */
    var EM = api.movil, OFV = EM ? { invol: [-0.5, 0, 0.75], novol: [0.5, 0, 0.75], mixto: [-0.2, 0, 0.75], volunt: [0.2, 0, 0.75], resp: [-0.2, 0, 0.75], forzado: [-0.25, 0.42, 0] } : {};
    d.plat = {}; d.etqs = [];
    VER.forEach(function (v) {
      var p = ARB3[v.id], g = M.grupo([M.cilindro(RV, RV, 0.08, 28, { color: v.c3, arista: v.k, pos: [0, 0.04, 0] })], { id: v.id, pos: [p[0], 0, p[1]] });
      d.plat[v.id] = g; esc.agrega(g);
      var ov = OFV[v.id] || [0, 0.42, 0], e = M.etiqueta([p[0] + ov[0], ov[1], p[1] + ov[2]], v.corto, { id: v.id, etqColor: RGB(v.k), etqTexto: v.tx }); d.etqs.push(e); esc.agrega(e);
    });
    /* fichas de los casos (una por caso) y el rótulo de la ficha en curso */
    d.fichas = CASOS.map(function () { var f = M.esfera(RF, 10, 14, { color: '#1D4ED8', arista: '#1E3A8A', visible: false }); esc.agrega(f); return f; });
    d.etqF = M.etiqueta([0, 0, 0], '', { etqColor: RGB('#1D4ED8'), etqTexto: '#1E3A8A', visible: false });
    esc.agrega(d.etqF);
    /* el rótulo «Caso N» va a un lado de la ficha, con una línea guía que sale de ella; un desplazamiento por pregunta (en celular,
       otro juego), elegido con PHP con la misma colocación de rótulos que el motor: no tapa placas, calcomanías, fichas ni otros
       rótulos, y la guía no los cruza, en PC, tableta, pantalla completa y celular */
    var OFN = EM ? { A: [-0.9, 0.44, 0.36], B: [-1.05, 0.32, 0.36], C: [-0.9, 0.05, 0.2], D: [0.9, 0.05, 0.2], E: [0.9, 0.55, 0.36] }
      : { A: [-0.6, 0.05, 0.2], B: [-0.6, 0.44, 0.5], C: [-0.45, 0.32, 0.36], D: [0.45, 0.2, 0.36], E: [0, 0.2, 0.65] };
    function ofDe(n) { return OFN[n] || [0, 0.55, 0]; }
    function etqEn(q, o) { return [q[0] + o[0], q[1] + o[1], q[2] + o[2]]; }
    function guia(f) { d.etqF.guia = f.pos.slice(); d.etqF.guiaR = RF * f.esc; }
    d.colorea = function () {
      Object.keys(d.tubos).forEach(function (k) { var ab = k.split('>'), on = enCamino(ab[0], ab[1]); d.tubos[k].color = RGB(on ? '#1D4ED8' : '#94A3B8'); });
    };
    /* coloca todo según AR; si salta = [lugar de partida, pregunta de partida], la ficha en curso salta en arco */
    d.fija = function (salta) {
      /* con la vista 3D oculta no hay salto: todo queda en su lugar final */
      var tok = ++d.salto, anima = !!salta && !RMQ && api.fig.getAttribute('data-modo') === '3d';
      AR.terminados.forEach(function (i) {
        if (anima && i === AR.i) return;
        var f = d.fichas[i], v = VER[IDV[CASOS[i].ver]];
        f.visible = true; f.esc = RT / RF; f.color = RGB(v.k); f.arista = RGB(v.tx); f.pos = lugarHueco(i);
      });
      d.fichas.forEach(function (f, i) { if (i !== AR.i && !terminado(i)) f.visible = false; });
      var f = d.fichas[AR.i], fin = terminado(AR.i), V = VER[IDV[CASOS[AR.i].ver]], dest = fin ? lugarHueco(AR.i) : lugarFicha(nodoActual());
      if (!fin || anima) { f.visible = true; f.esc = 1; f.color = RGB('#1D4ED8'); f.arista = RGB('#1E3A8A'); }
      d.etqF.visible = !fin || anima; d.etqF.texto = 'Caso ' + (AR.i + 1);
      d.colorea();
      if (anima) {
        /* salto en arco (0.62 de altura sobre la recta); al llegar a su veredicto se encoge a ficha y toma su color */
        var a = salta[0].slice(), b = dest, e1 = fin ? RT / RF : 1, oA = ofDe(salta[1]), oB = fin ? oA : ofDe(nodoActual());
        reloj(esc, 560, function (t) {
          if (tok !== d.salto) return;
          var u = sube(t / 560), y = a[1] + (b[1] - a[1]) * u + 0.62 * 4 * u * (1 - u);
          f.pos = [a[0] + (b[0] - a[0]) * u, y, a[2] + (b[2] - a[2]) * u]; f.esc = 1 + (e1 - 1) * u;
          d.etqF.pos = etqEn(f.pos, [oA[0] + (oB[0] - oA[0]) * u, oA[1] + (oB[1] - oA[1]) * u, oA[2] + (oB[2] - oA[2]) * u]); guia(f);
          if (t >= 560 && fin) { f.color = RGB(V.k); f.arista = RGB(V.tx); d.etqF.visible = false; }
        });
      } else { f.pos = dest; d.etqF.pos = etqEn(dest, ofDe(nodoActual())); guia(f); }
      esc._registra(); esc.pide();
    };
    d.salto = 0;
    d.fija(null);
    esc.datos = d;
  }
  function selArbol(id, api) { if (api.esc) api.esc.pide(); }
  function calculoAr() {
    var c = CASOS[AR.i], o = '<ol class="fil-pasos2">', hasta = Math.min(AR.paso, c.camino.length), fallos = 0;
    Object.keys(AR.fallos[AR.i] || {}).forEach(function (n) { fallos += AR.fallos[AR.i][n]; });
    o += '<li data-k="d"><b>Datos.</b> Caso ' + (AR.i + 1) + ': ' + c.q + '</li>';
    o += '<li data-k="f"><b>Regla de Aristóteles.</b> Es involuntario lo que se hace por fuerza o por ignorancia; voluntario, aquello cuyo principio está en quien actúa, que conoce las circunstancias particulares de la acción (III 1).</li>';
    o += '<li data-k="c"><b>Recorrido.</b> ' + (hasta ? c.camino.slice(0, hasta).map(function (x) { return '<span class="fil-nw"><b>' + x[0] + '</b>: ' + (x[1] ? 'sí' : 'no') + '</span>'; }).join(' → ') : '<span class="fil-di__na">aún sin respuestas</span>') + '</li>';
    o += '<li data-k="v"><b>Comprueba.</b> Respuestas que coinciden con Aristóteles: <b>' + hasta + ' de ' + c.camino.length + '</b>' + (fallos ? ' · intentos fallidos en este caso: ' + fallos : '') + '.</li>';
    o += '<li data-k="r"><b>Resultado.</b> ' + (hasta === c.camino.length ? '<span class="fil-fr__res">' + VER[IDV[c.ver]].nombre + '.</span> ' + c.r[c.camino[hasta - 1][0]][1] : 'Responde la pregunta ' + c.camino[hasta][0] + '.') + '</li>';
    return o + '</ol>';
  }
  function labArbol(el) {
    el.innerHTML = '<div class="fil-pi fil-ar"><p class="fil-pi__marc" aria-live="polite"></p><div class="fil-pi__q"><span class="fil-pi__n"></span><p class="fil-pi__txt"></p></div>' +
      '<p class="fil-ar__preg" aria-live="polite"></p><div class="fil-ar__si" role="group" aria-label="Respuesta a la pregunta"><button type="button" class="fil-pi__op" data-r="si" style="--k:#166534">Sí</button><button type="button" class="fil-pi__op" data-r="no" style="--k:#334155">No</button></div>' +
      '<div class="fil-pi__fb" aria-live="polite"></div><div class="fil-ar__calc" aria-live="polite"></div>' +
      '<div class="fil-pi__acc"><button type="button" class="btn-lab" data-a="sig" disabled>Siguiente caso</button><button type="button" class="btn-lab btn-lab--sec" data-a="reset">Reiniciar</button></div></div>';
    var marc = el.querySelector('.fil-pi__marc'), num = el.querySelector('.fil-pi__n'), txt = el.querySelector('.fil-pi__txt'), preg = el.querySelector('.fil-ar__preg'), fb = el.querySelector('.fil-pi__fb'), calc = el.querySelector('.fil-ar__calc'), sig = el.querySelector('[data-a="sig"]');
    function sinError() { return Object.keys(AR.hechos).filter(function (k) { return AR.hechos[k]; }).length; }
    /* al pasar a otro caso, la figura deja de resaltar el veredicto anterior */
    function quita() { var api = FIL.figs.arbol; if (api && api.sel != null && api.selecciona) api.selecciona(null); }
    function pinta() {
      var c = CASOS[AR.i], fin = terminado(AR.i), todo = AR.terminados.length === CASOS.length;
      marc.innerHTML = todo ? '<b>Terminaste.</b> Casos juzgados sin ningún error: <b class="fil-fr__res">' + sinError() + ' de ' + CASOS.length + '</b>.' : 'Casos juzgados: ' + AR.terminados.length + ' de ' + CASOS.length + ' · sin ningún error: <b>' + sinError() + '</b>.';
      num.textContent = 'Caso ' + (AR.i + 1) + ' de ' + CASOS.length;
      txt.textContent = '«' + c.q + '»';
      var n = nodoActual();
      preg.innerHTML = fin ? '<b>Veredicto:</b> <b style="color:' + VER[IDV[c.ver]].tx + '">' + VER[IDV[c.ver]].nombre + '</b>.' : '<b>Pregunta ' + n + '.</b> ' + PREG[n].q;
      [].forEach.call(el.querySelectorAll('[data-r]'), function (b) { b.disabled = fin; b.classList.remove('bien', 'mal'); b.setAttribute('aria-pressed', 'false'); });
      sig.disabled = !fin || todo; sig.textContent = todo ? 'Todos los casos juzgados' : 'Siguiente caso';
      calc.innerHTML = calculoAr();
    }
    function aplica(salta) {
      var api = FIL.figs.arbol;
      if (api) { if (api.redibuja2d) api.redibuja2d(); if (api.esc && api.esc.datos) api.esc.datos.fija(salta || null); }
      pinta();
    }
    function responde(si) {
      if (terminado(AR.i)) return;
      var c = CASOS[AR.i], n = c.camino[AR.paso][0], r = c.r[n];
      if (si === r[0]) {
        var desde = lugarFicha(n);
        AR.paso++;
        if (AR.paso >= c.camino.length) {
          AR.terminados.push(AR.i); AR.nueva = AR.i;
          if (!(AR.i in AR.hechos)) AR.hechos[AR.i] = !AR.fallos[AR.i];
          fb.innerHTML = '<b class="fil-ok">✓ Correcto.</b> ' + r[1] + ' <b>Veredicto: <span style="color:' + VER[IDV[c.ver]].tx + '">' + minus(VER[IDV[c.ver]].nombre) + '</span>.</b>';
          aplica([desde, n]);
          if (FIL.figs.arbol && FIL.figs.arbol.selecciona) FIL.figs.arbol.selecciona(c.ver);
          return;
        }
        fb.innerHTML = '<b class="fil-ok">✓ Correcto.</b> ' + r[1];
        aplica([desde, n]);
      } else {
        var fa = AR.fallos[AR.i] = AR.fallos[AR.i] || {}; fa[n] = (fa[n] || 0) + 1;
        fb.innerHTML = '<b class="fil-no">✗ Aún no.</b> ' + PREG[n].pista;
        var b = el.querySelector('[data-r="' + (si ? 'si' : 'no') + '"]'); pinta(); if (b) { b.classList.add('mal'); b.setAttribute('aria-pressed', 'true'); }
      }
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-r')) responde(b.getAttribute('data-r') === 'si');
      else if (b.getAttribute('data-a') === 'sig') {
        for (var t = 1; t <= CASOS.length; t++) { var j = (AR.i + t) % CASOS.length; if (!terminado(j)) { AR.i = j; break; } }
        AR.paso = 0; AR.nueva = null; fb.innerHTML = ''; quita(); aplica(null);
      } else if (b.getAttribute('data-a') === 'reset') { AR.i = 0; AR.paso = 0; AR.fallos = {}; AR.hechos = {}; AR.terminados = []; AR.nueva = null; fb.innerHTML = ''; quita(); aplica(null); }
    });
    FIL.labs = FIL.labs || {};
    FIL.labs.arbol = { estado: AR, casos: CASOS, preguntas: PREG, veredictos: VER, responde: responde, pinta: pinta, aplica: aplica, calculo: calculoAr, nodoActual: nodoActual, lugarFicha: lugarFicha, lugarHueco: lugarHueco, arb3: ARB3 };
    pinta();
  }

  /* ---------- Clasificador: ¿qué sentido de «conciencia»? (ejemplos del propio DLE) ---------- */
  var CATS_CON = [{ id: 'moral', nombre: 'Juicio moral (acepción 1)', color: '#6D28D9' }, { id: 'conoc', nombre: 'Conocimiento (acepciones 2 y 3)', color: '#0F766E' }];

  FIL.pagina({
    area: 'FIL', color: '#9A4A00',
    hero: { pregunta: '¿Qué tan libres somos, y qué nos hace responsables de lo que hacemos?', deco: ['libertas', 'συνείδησις', 'conscientia', '⚖', '¿?', '→', '∴', 'causa'] },
    secciones: [
      {
        id: 'libertad', nav: '1. ¿Somos libres?', apr: 1, titulo: '¿Somos libres? Cuatro respuestas', color: '#9A4A00',
        bloques: [
          { t: 'p', h: ['La tercera temática del programa es «La libertad, conciencia y responsabilidad moral», y sirve al mismo aprendizaje que las dos primeras: «Examina problemas éticos y morales planteados desde diversas tradiciones filosóficas mediante el diálogo reflexivo».', 'Las tres ideas van juntas. El <i>Diccionario de la lengua española</i> define la libertad como la facultad natural de obrar de una manera o de otra, y de no obrar, «por lo que es responsable de sus actos» (RAE, 24.ª ed.). Y Aristóteles advertía que a los actos voluntarios se les concede alabanza y reproche, y a los involuntarios, perdón, y a veces también compasión (<i>Ética nicomáquea</i> III 1).'] },
          { t: 'p', h: 'La pregunta difícil es si de verdad somos libres. Matthew Talbert (<i>Stanford Encyclopedia of Philosophy</i>, «Moral Responsibility») lo plantea así: una respuesta, parcial, es que quien es responsable ejerce sobre sus actos una forma de control tal que <b>podría haber actuado de otra manera</b>. Pero si el <b>determinismo causal</b> es verdadero, cada acontecimiento, incluidas la deliberación, la elección y la acción humanas, fue hecho inevitable por los hechos del pasado y las leyes de la naturaleza; en esas condiciones, los hechos del presente y del futuro quedan fijados de manera única por los del pasado (traducción propia).' },
          { t: 'cita', txt: 'Si el determinismo es verdadero, nuestros actos son consecuencias de las leyes de la naturaleza y de acontecimientos del pasado remoto. Pero no depende de nosotros lo que sucedió antes de que naciéramos, ni tampoco dependen de nosotros las leyes de la naturaleza. Por lo tanto, las consecuencias de esas cosas (incluidos nuestros actos presentes) no dependen de nosotros.', autor: 'Peter van Inwagen', obra: 'An Essay on Free Will', ref: '1983, p. 16', nota: 'Es el «argumento de la consecuencia». Lo cita M. Talbert en la SEP («Moral Responsibility»); traducción propia.' },
          { t: 'p', h: 'Hay varias respuestas. Quienes sostienen que la libertad es compatible con el determinismo defienden el <b>compatibilismo</b>; quienes lo niegan, el incompatibilismo. Dentro de este último, el <b>libertarismo</b> sostiene que, para ser de verdad la fuente de una acción, esta no debe estar determinada causalmente por factores fuera del control de quien actúa (T. O’Connor y C. Franklin, SEP, «Free Will»). Adolfo Sánchez Vázquez, en su <i>Ética</i> (1969), examina tres posiciones históricas: el <b>determinismo absoluto</b>, el <b>libertarismo</b>, también absoluto, y la <b>dialéctica de la necesidad y la libertad</b> (reseña de la <i>Revista de la Universidad de México</i>, julio de 1969). Esta página reúne las cuatro:' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '→', tit: 'Determinismo absoluto', tag: 'La libertad no existe', color: '#475569', h: '«La libertad no existe pues todo lo que sucede en el mundo está determinado causalmente». Según la reseña, es la posición de los mecanicistas del siglo XVIII, con Laplace y el barón d’Holbach a la cabeza.' },
            { ico: '↯', tit: 'Libertarismo', tag: 'La decisión no está fijada', color: '#B45309', h: 'La acción no debe estar determinada por factores fuera del control de quien actúa (SEP). En su forma absoluta, la voluntad sería «una esfera absolutamente libre e independiente de la determinación causal» (reseña de 1969).' },
            { ico: '≈', tit: 'Compatibilismo', tag: 'Libre si nada lo impide', color: '#0F766E', h: 'El libre albedrío es compatible con el determinismo (M. McKenna y D. J. Coates, SEP). Para Hobbes, ser libre es no encontrar obstáculo para hacer lo que se tiene voluntad, deseo o inclinación de hacer (<i>Leviatán</i>).' },
            { ico: '∴', tit: 'Dialéctica de la necesidad y la libertad', tag: 'Conocer la necesidad', color: '#6D28D9', h: 'Spinoza, Hegel y Marx coinciden en que «la libertad es la necesidad hecha conciencia» (reseña de 1969). Para Engels, ser libre es conocer las leyes naturales y hacerlas trabajar hacia fines determinados.' }
          ] },
          { t: 'p', h: 'Sánchez Vázquez critica las dos posturas absolutas. Según la reseña, el determinismo absoluto «termina por anular cualquier posibilidad de los actos morales»; y el libertarismo absoluto desemboca en absurdos parecidos: si una acción no responde a ninguna necesidad, puede realizarse un acto, otro o ninguno, y «tampoco aquí puede hablarse de responsabilidad moral». Las dos extrapolan aspectos que deben armonizarse, y eso es lo que intenta la dialéctica.' },
          { t: 'h', h: 'Spinoza: creerse libre por ignorar las causas' },
          { t: 'p', h: 'Baruch Spinoza (1632-1677), cuya <i>Ética demostrada según el orden geométrico</i> figura en la bibliografía del programa (Trotta, 2000), llama libre a lo que existe solo por la necesidad de su propia naturaleza y es determinado a obrar solo por sí mismo (I, definición 7). La mente humana no lo es: no tiene una voluntad absoluta o libre, sino que es determinada a querer esto o aquello por una causa, que fue determinada por otra, y esta por otra, y así hasta el infinito (II, proposición 48). Por eso, para Spinoza, sentirse libre no prueba serlo:' },
          { t: 'cita', txt: 'Así, un bebé cree que desea libremente la leche; una criatura enojada, que quiere libremente vengarse, y una criatura miedosa, que quiere libremente huir. Quien está ebrio cree que dice por libre decisión de su mente lo que, ya sobrio, quisiera haber callado. […] La experiencia enseña, no menos claramente que la razón, que los seres humanos se creen libres solo porque son conscientes de sus acciones e ignoran las causas que las determinan.', autor: 'Baruch Spinoza', obra: 'Ética', ref: 'III, proposición 2, escolio (1677)', nota: 'Versión en español a partir de la traducción inglesa de R. H. M. Elwes (Project Gutenberg). El original dice «men» y «a drunken man»; aquí, «los seres humanos» y «quien está ebrio». Se omite una frase con ejemplos que dependen del género.' },
          { t: 'nota', k: 'tip', h: 'La <i>Stanford Encyclopedia of Philosophy</i> (O’Connor y Franklin) al repasar la filosofía moderna (Descartes, Spinoza, Leibniz), señala que se aceptaba ampliamente, aunque no de forma universal, que el compatibilismo era verdadero, y cuenta a Spinoza, Reid y Kant como «las excepciones claras». Por eso esta página no pone a Spinoza entre los compatibilistas, sino, con Sánchez Vázquez, en la línea de la dialéctica.' },
          { t: 'p', h: 'Según la reseña de 1969, Sánchez Vázquez cuenta a Spinoza en esa línea, pero le señala un límite: plantea el problema solo en su aspecto teórico, y el ser humano queda «liberado en el plano del conocimiento» aunque siga «encadenado» en su relación práctica con la naturaleza y la sociedad. Hegel da un paso adelante al relacionar la libertad con la historia, aunque con la historia del Espíritu, no la del ser humano concreto. Marx y Engels conciben la libertad como práctica: no «excluye la necesidad sino que la supone necesariamente».' },
          { t: 'p', h: 'En la figura, una cadena de fichas de dominó, recurso de esta página, pone a prueba las cuatro respuestas: cinco fichas son causas anteriores, una es la decisión y la última es el acto. Elige una postura en las tarjetas o en la lista y mira qué pasa con la cadena; con el interruptor <b>2D | 3D</b> cambias a un modelo que puedes girar.' },
          { t: 'fig', cfg: { id: 'cadena', titulo: 'Una cadena de causas: ¿dónde entra la libertad?', desc: 'Siete fichas de dominó: cinco causas anteriores, la decisión y el acto. Determinismo absoluto: la decisión es una causa más. Libertarismo: la cadena llega a la decisión y quien actúa la empuja. Compatibilismo: la cadena pasa por el querer de quien actúa y una barrera se levanta. Dialéctica: quien actúa coloca la última ficha y la cadena llega al fin que eligió.', items: POS.map(function (p) { return { id: p.id, nombre: p.nombre, color: p.k, info: p.info }; }), svg: svgCadena, escena: escenaCadena, alSeleccionar: selCadena, alCambiarModo: modoCadena,
            vista: { yaw: 0.4, pitch: 0.42, dist: 4.9, objetivo: [1.12, 0.74, -0.25], distMovil: 7.3, pitchMovil: 0.62, objetivoMovil: [1.02, 0.9, -0.25], autoGiro: 0, aspecto: 0.56, aspectoTableta: 0.6, aspectoMovil: 0.8 },
            pie: 'La cadena de fichas es un recurso de esta página. Su caída se calcula con el contacto entre fichas: cada una empieza a caer solo cuando la anterior la toca, y ninguna atraviesa a otra. Las posturas siguen a la SEP («Free Will», «Moral Responsibility» y «Compatibilism»), a la reseña de la <i>Ética</i> de Sánchez Vázquez (1969) y a Engels (<i>Anti-Dühring</i>).' } },
          { t: 'lab', tit: 'Laboratorio: ¿qué postura lo afirma?', h: 'Lee la afirmación y elige la postura que la hace. Si aciertas, su ficha aparece en la tarjeta de la postura y la cadena cae como esa postura lo explica, en 2D y en 3D. Al final, una pregunta sobre la responsabilidad.', init: labCadena }
        ]
      },
      {
        id: 'voluntario', nav: '2. Voluntario', apr: 1, titulo: 'Aristóteles: lo voluntario y lo involuntario', color: '#1D4ED8',
        bloques: [
          { t: 'p', h: 'Aristóteles no se pregunta si todo el universo está determinado, sino algo más práctico: ¿cuándo merece alguien alabanza o reproche? En el libro III de la <i>Ética nicomáquea</i> distingue lo voluntario de lo involuntario, y advierte que hacerlo es útil también para quienes legislan, al asignar honores y castigos (III 1). Empieza por la fuerza:' },
          { t: 'cita', txt: 'Se consideran involuntarias las cosas que suceden por fuerza o por ignorancia. Es forzado aquello cuyo principio está fuera, y en lo que no aporta nada quien actúa o padece; por ejemplo, si el viento, o unas personas que lo tienen en su poder, lo llevaran a alguna parte.', autor: 'Aristóteles', obra: 'Ética nicomáquea', ref: 'III 1', nota: 'Versión en español a partir de la traducción inglesa de W. D. Ross (The Internet Classics Archive, MIT); en español: Gredos, 2014 (edición del programa).' },
          { t: 'p', h: ['Hay casos dudosos. En una tormenta, nadie echa sus bienes al mar en abstracto, pero cualquier persona sensata lo hace para salvarse y salvar a la tripulación. Esas acciones son <b>mixtas</b>, «pero se parecen más a las voluntarias»: en el momento en que se hacen son dignas de elección, y quien las hace mueve sus propios miembros (III 1).', 'Luego viene la ignorancia. Se puede ignorar quién actúa, qué se hace, sobre qué o sobre quién, con qué, para qué y cómo. Aristóteles da ejemplos: a alguien se le escapa algo mientras habla, o no sabía que era un secreto; alguien dispara una catapulta cuando solo quería mostrar cómo funciona; Mérope cree que su hijo es un enemigo; alguien da una bebida para salvar a otra persona y la mata; alguien quiere solo tocar, como en un combate de práctica, y hiere (III 1).'] },
          { t: 'cita', txt: 'Todo lo que se hace por ignorancia es no voluntario; involuntario es solo lo que produce dolor y arrepentimiento. Quien hizo algo por ignorancia y no siente la menor molestia por su acción no actuó voluntariamente, puesto que no sabía lo que hacía, pero tampoco involuntariamente, puesto que no le duele.', autor: 'Aristóteles', obra: 'Ética nicomáquea', ref: 'III 1', nota: 'Versión en español a partir de la traducción inglesa de W. D. Ross (MIT).' },
          { t: 'p', h: ['No toda ignorancia excusa. Actuar <i>por</i> ignorancia no es lo mismo que actuar <i>en</i> ignorancia: quien está ebrio o en un arrebato de ira actúa sin saber, pero no por ignorancia, sino por la embriaguez o la ira (III 1). Por eso se castiga a alguien por su misma ignorancia si es responsable de ella, como cuando se duplicaban las penas por embriaguez, ya que esa persona tenía el poder de no embriagarse; y también a quien ignora algo de las leyes que debía saber y no es difícil, o lo ignora por descuido (III 5).', 'Lo que queda es la definición:'] },
          { t: 'cita', txt: 'Puesto que lo que se hace por fuerza o por ignorancia es involuntario, lo voluntario parece ser aquello cuyo principio está en quien actúa, que conoce las circunstancias particulares de la acción.', autor: 'Aristóteles', obra: 'Ética nicomáquea', ref: 'III 1', nota: 'Versión en español a partir de la traducción inglesa de W. D. Ross (MIT). Ross escribe «the agent himself»; aquí, «quien actúa».' },
          { t: 'nota', k: 'tip', h: '<b>Elegir es más que querer.</b> Para Aristóteles, la elección es «un deseo deliberado de cosas que están en nuestro poder» (III 3), y por eso «la virtud está en nuestro poder, y también el vicio»: donde está en nuestro poder actuar, también lo está no actuar (III 5).' },
          { t: 'p', h: 'La figura convierte el libro III en un árbol de cinco preguntas que llevan a seis veredictos. «Sí» va siempre a la izquierda y «No» a la derecha. En el laboratorio, la ficha del caso avanza por el árbol con cada respuesta correcta, en 2D y en 3D.' },
          { t: 'fig', cfg: { id: 'arbol', titulo: 'El árbol de Aristóteles', desc: 'Árbol de decisión con las preguntas de la Ética nicomáquea III: si el principio de la acción está fuera, es forzado; si se actuó sin saber, la ignorancia puede ser culpable (responsable) o no (involuntario si hay arrepentimiento, no voluntario si no); si se hizo algo indeseable por miedo a un mal mayor, es mixto; si no, es voluntario.', items: VER.map(function (v) { return { id: v.id, nombre: v.nombre, color: v.k, info: v.info }; }), svg: svgArbol, escena: escenaArbol, alSeleccionar: selArbol,
            vista: { yaw: 0, pitch: 1.0, dist: 8.4, objetivo: [0.1, 0, 0.1], distMovil: 10.6, pitchMovil: 1.2, objetivoMovil: [0.1, 0, -0.23], autoGiro: 0, aspecto: 0.56, aspectoTableta: 0.6, aspectoMovil: 0.8 },
            pie: 'Preguntas y veredictos de la <i>Ética nicomáquea</i> III 1, 3 y 5 (trad. de W. D. Ross). El árbol es un recurso de esta página para recorrer el texto en orden. En 3D, la ficha del caso salta de una pregunta a otra y se queda en la plataforma de su veredicto.' } },
          { t: 'lab', tit: 'Laboratorio: juzga el caso con Aristóteles', h: 'Lee el caso y responde cada pregunta del árbol. Si aciertas, la ficha avanza; si no, recibes una pista y lo intentas de nuevo. Se cuentan los casos juzgados sin ningún error.', init: labArbol },
          { t: 'p', h: 'Hoy se habla de dos condiciones de la responsabilidad. Junto a la condición de libertad o control, la SEP señala una <b>condición epistémica</b>: quien es responsable de un resultado debió estar al tanto de las consecuencias probables de su acción, o al menos pudo y debió estarlo (Talbert, SEP; traducción propia). Se parecen a los dos requisitos de lo voluntario en Aristóteles: que el principio esté en quien actúa y que conozca las circunstancias (comparación de esta página).' }
        ]
      },
      {
        id: 'conciencia', nav: '3. La conciencia', apr: 1, titulo: 'La conciencia: darse cuenta y juzgar', color: '#6D28D9',
        bloques: [
          { t: 'p', h: ['En español, «conciencia» tiene dos grupos de sentidos (RAE, DLE, 24.ª ed.). El moral: «Conocimiento del bien y del mal que permite a la persona enjuiciar moralmente la realidad y los actos, especialmente los propios». Y el de conocimiento, espontáneo o reflexivo, de una realidad, para el que el diccionario da como sinónimo «consciencia» (acepciones 2 y 3). La palabra viene del latín <i>conscientia</i>, calco del griego <i>syneídēsis</i> (συνείδησις).', 'Spinoza hablaba del segundo sentido: nos creemos libres porque somos conscientes de nuestras acciones e ignoramos sus causas. Las tradiciones que siguen hablan del primero.'] },
          { t: 'clasifica', tit: 'Clasifica: ¿en qué sentido se usa «conciencia»?', h: 'Todos los ejemplos son del propio <i>Diccionario de la lengua española</i>.', cats: CATS_CON, items: [
            { txt: 'No me arrepiento de nada: siempre he hecho lo que me ha dictado la conciencia.', cat: 'moral', por: 'Acepción 1.a: conocimiento del bien y del mal que permite enjuiciar moralmente los actos, sobre todo los propios.' },
            { txt: 'No tenía conciencia de haber ofendido a nadie.', cat: 'conoc', por: 'Acepción 2.a: conocimiento espontáneo y poco reflexivo de una realidad.' },
            { txt: 'Es gente sin conciencia.', cat: 'moral', por: 'Acepción 1.b: sentido moral o ético propios de una persona.' },
            { txt: 'Sufrió un desmayo y tardó varios minutos en recobrar la conciencia.', cat: 'conoc', por: 'Acepción 3: es lo mismo que «consciencia».' },
            { txt: 'Aquí hay poca conciencia ecológica.', cat: 'conoc', por: 'Acepción 2.b: conocimiento claro y reflexivo de la realidad.' },
            { txt: 'Al obrar así, lo único que hizo fue actuar en conciencia.', cat: 'moral', por: '«En conciencia»: de acuerdo con la conciencia (acepción 1.b) de una persona.' }
          ] },
          { t: 'h', h: 'Una voz que detiene: Sócrates' },
          { t: 'p', h: 'En su juicio, Sócrates explicó por qué no se dedicaba a la política: desde niño lo acompañaba una señal divina. Platón lo cuenta en la <i>Apología</i>, y el programa recomienda sus <i>Diálogos</i> (Gredos, 2014):' },
          { t: 'cita', txt: '…algo divino y espiritual viene a mí, eso mismo de lo que Meleto se burló en su acusación. Lo tengo desde mi niñez: es una especie de voz que me llega y que, cuando llega, siempre me aparta de lo que estoy pensando hacer, pero nunca me empuja a hacerlo.', autor: 'Sócrates, en Platón', obra: 'Apología de Sócrates', ref: '31c-d', nota: 'Versión en español a partir de la traducción inglesa de H. N. Fowler (Perseus, Universidad Tufts).' },
          { t: 'h', h: 'Dos voluntades en lucha: San Agustín' },
          { t: 'p', h: 'En las <i>Confesiones</i> (el programa recomienda la edición de Gredos, 2024), Agustín de Hipona cuenta la lucha interior que vivió antes de su conversión. Cuando deliberaba si servir ya a Dios, como se lo había propuesto desde hacía mucho, era él quien quería y él quien no quería: ni quería del todo ni dejaba de querer del todo.' },
          { t: 'cita', txt: 'Así, mis dos voluntades, una nueva y otra vieja, una carnal y otra espiritual, luchaban entre sí, y con su discordia deshacían mi alma. […] La mente manda al cuerpo, y este obedece al instante; la mente se manda a sí misma, y encuentra resistencia.', autor: 'San Agustín', obra: 'Confesiones', ref: 'libro VIII', nota: 'Versión en español a partir de la traducción inglesa de E. B. Pusey (Project Gutenberg).' },
          { t: 'h', h: 'Un tribunal interno: Kant' },
          { t: 'cita', txt: 'La conciencia de un tribunal interno en el ser humano (ante el cual «sus pensamientos se acusan o se disculpan unos a otros») es la CONCIENCIA. Todo ser humano tiene conciencia, y se encuentra observado por un juez interno que lo amenaza y lo mantiene en respeto (reverencia unida al temor). […] Lo sigue como su sombra cuando piensa escapar.', autor: 'Immanuel Kant', obra: 'Metafísica de las costumbres', ref: 'doctrina de la virtud (1797)', nota: 'Versión en español a partir de la traducción inglesa de T. K. Abbott, «On Conscience» (Project Gutenberg). Abbott distingue <i>consciousness</i> (darse cuenta) y <i>conscience</i> (la conciencia moral); en español, las dos se dicen «conciencia».' },
          { t: 'p', h: ['Para Kant, la conciencia no se adquiere ni es un deber tenerla: toda persona, como ser moral, la tiene originalmente. Por eso dice que no existe una conciencia errónea: a veces se puede errar en el juicio objetivo de si algo es un deber, pero no en el juicio subjetivo de si se ha comparado con la propia razón práctica. El deber es solo cultivarla y prestar atención a «la voz del juez interno» (introducción, XII).', 'El diccionario sí registra la expresión «conciencia errónea», en el uso religioso y como poco usada: la que con ignorancia juzga lo verdadero por falso, o viceversa, y tiene lo bueno por malo o al contrario (RAE).'] },
          { t: 'dialogo', tit: '¿Puede equivocarse la conciencia? (modelo de esta página)', lineas: [
            ['Quien pregunta', 'Si mi conciencia me dice que algo está bien, ¿entonces está bien?'],
            ['Quien responde', 'Kant distingue dos cosas. Puedes equivocarte al juzgar si algo es un deber; pero si de verdad consultaste a tu razón, no hay una «conciencia errónea».'],
            ['Quien pregunta', 'Pero el diccionario habla de una conciencia que, por ignorancia, tiene lo bueno por malo.'],
            ['Quien responde', 'Ahí entra Aristóteles: hay ignorancia que excusa y otra que no. Si ignoras algo que debías saber y no era difícil, eres responsable de esa ignorancia.'],
            ['Quien pregunta', 'Entonces no basta con seguir mi conciencia: también tengo que informarla.'],
            ['Quien responde', 'Es lo que Kant llama cultivarla, y Sócrates, examinarse a sí mismo y a los demás.']
          ], ref: 'Diálogo de práctica de esta página, a partir de Kant (introducción, XII), la RAE y Aristóteles (III 5). Los papeles no tienen nombre a propósito.' }
        ]
      },
      {
        id: 'responsabilidad', nav: '4. Responsabilidad', apr: 1, titulo: 'La responsabilidad moral', color: '#0F766E',
        bloques: [
          { t: 'p', h: 'El diccionario define la responsabilidad, en uno de sus sentidos, como el cargo u obligación moral que resulta para alguien del posible yerro en una cosa o asunto (RAE). Para Sánchez Vázquez, según la reseña de 1969, no se puede hablar de moral sin plantear el problema de la responsabilidad, porque:' },
          { t: 'cita', txt: '…actos morales sólo son aquellos en los que podemos atribuir al agente una responsabilidad no sólo por lo que se propuso realizar, sino también por los resultados o consecuencias de su acción.', autor: 'Adolfo Sánchez Vázquez', obra: 'Ética', ref: '(1969), citado en la reseña de la <i>Revista de la Universidad de México</i>', nota: 'El programa incluye su <i>Ética</i> (Grijalbo, 1979) en la bibliografía complementaria de la unidad.' },
          { t: 'p', h: 'La misma reseña resume cómo analiza Sánchez Vázquez la estructura del acto moral. Tiene cinco partes, y cada una cobra significado moral solo en relación con el todo:' },
          { t: 'linea', items: [
            { a: 'a', tit: 'Motivo del acto', color: '#6D28D9', h: 'Lo que impulsa a perseguir determinado fin.', tag: 'Aspecto subjetivo' },
            { a: 'b', tit: 'Conciencia del fin', color: '#7C3AED', h: 'La anticipación ideal del resultado que se pretende alcanzar.', tag: 'Aspecto subjetivo' },
            { a: 'c', tit: 'Decisión de realizar el acto', color: '#1D4ED8', h: 'La voluntad que acompaña, inseparablemente, la elección de un fin entre otros, de un deber entre varios deberes.', tag: 'Aspecto subjetivo' },
            { a: 'd', tit: 'Selección de los medios', color: '#0F766E', h: 'La selección de los medios para realizar el fin.', tag: 'Aspecto objetivo' },
            { a: 'e', tit: 'Plasmación del fin', color: '#B45309', h: 'Su realización objetiva, que incluye las consecuencias del acto y le da propiamente su carácter social.', tag: 'Aspecto objetivo' }
          ] },
          { t: 'p', h: 'En suma, el acto moral tiene un aspecto <b>subjetivo</b> (motivo, conciencia y decisión personal) y uno <b>objetivo</b> (el empleo de los medios, los resultados y las consecuencias). Y la responsabilidad moral exige libertad: según la reseña, se da cuando existe la libertad de opción y decisión.' },
          { t: 'p', h: 'P. F. Strawson («Freedom and Resentment», 1962) miró la responsabilidad desde otro lado: desde las emociones con que respondemos a lo que otras personas nos hacen, las <b>actitudes reactivas</b>. Si alguien te daña por accidente, no reaccionas igual que si te hace el mismo daño por desprecio o con la intención de dañarte: el segundo caso despierta un resentimiento que no sería razonable en el primero. Y lo mismo pasa con la gratitud (Talbert, SEP; traducción propia).' },
          { t: 'h', h: 'Sartre: condenados a ser libres' },
          { t: 'p', h: 'Jean-Paul Sartre (1905-1980) defendió en <i>El existencialismo es un humanismo</i> (1946; el programa lo recomienda en la edición de Época, 2017) que en el ser humano «la existencia precede a la esencia»: primero existe y después se define por lo que hace. Por eso, dice, «no hay determinismo: el ser humano es libre, el ser humano es libertad».' },
          { t: 'cita', txt: 'Es lo que quiero decir cuando digo que el ser humano está condenado a ser libre. Condenado, porque no se creó a sí mismo y, sin embargo, es libre; y desde el momento en que es arrojado al mundo es responsable de todo lo que hace.', autor: 'Jean-Paul Sartre', obra: 'El existencialismo es un humanismo', ref: '(1946)', nota: 'Versión en español a partir de la traducción inglesa de P. Mairet (marxists.org). El original inglés dice «man»; aquí, «el ser humano».' },
          { t: 'p', h: ['Para Sartre, esa responsabilidad no es solo individual: al elegirse a sí misma, cada persona elige por todas, porque cada acción crea una imagen del ser humano tal como cree que debe ser. Por eso propone preguntarse siempre: «¿qué pasaría si todos hicieran lo mismo?».', 'Tampoco hay temperamentos que excusen: quien es cobarde se ha hecho cobarde por sus actos, y siempre puede dejar de serlo; quien es héroe puede dejar de serlo. «Un cobarde se define por el acto que ha realizado».'] },
          { t: 'dialogo', tit: 'El caso del estudiante de Sartre (diálogo para practicar)', lineas: [
            ['Quien pregunta', 'Sartre cuenta que una persona que había estudiado con él le pidió consejo durante la guerra. Su madre vivía sola con esa persona, que era su único consuelo. Podía irse a Inglaterra a unirse a las Fuerzas Francesas Libres o quedarse cerca de su madre y ayudarla a vivir.'],
            ['Quien responde', '¿Y qué le aconsejó?'],
            ['Quien pregunta', 'Le respondió: «Eres libre, elige, es decir, inventa. Ninguna regla de moral general puede mostrarte lo que debes hacer».'],
            ['Quien responde', 'Pero eso no lo deja sin responsabilidad, ¿o sí?'],
            ['Quien pregunta', 'Al contrario: elija lo que elija, la elección es suya, y con ella dice qué cree que vale para todos.'],
            ['Quien responde', 'Entonces la libertad no es un alivio: es una carga que no se puede dejar.']
          ], ref: 'El caso y la respuesta son de Sartre (<i>El existencialismo es un humanismo</i>, trad. de Mairet); el diálogo es de esta página. Los papeles no tienen nombre a propósito.' },
          { t: 'h', h: 'Jonas: responsabilidad ante el futuro' },
          { t: 'p', h: 'Hans Jonas (1903-1993) publicó en 1979 <i>El principio de responsabilidad</i>, que el programa recomienda (Herder, 1995). Para la era de la técnica, propuso un nuevo imperativo, inspirado en el de Kant:' },
          { t: 'cita', txt: 'Obra de tal modo que los efectos de tu acción sean compatibles con la permanencia de una vida humana auténtica en la Tierra. O, dicho de forma negativa: obra de tal modo que los efectos de tu acción no sean destructivos para la posibilidad futura de esa vida.', autor: 'Hans Jonas', obra: 'Das Prinzip Verantwortung (El principio de responsabilidad)', ref: '1979, p. 36', nota: 'Traducción propia del original alemán, tal como lo cita Wikipedia en alemán («Das Prinzip Verantwortung»); coincide con las versiones que dan Wikipedia en español y en inglés.' },
          { t: 'intenta', tit: 'Actividad: Inténtalo tú mismo', h: ['Piensa en una decisión reciente que haya tenido consecuencias para otras personas. Descríbela con las cinco partes del acto moral de Sánchez Vázquez: motivo, conciencia del fin, decisión, medios y resultados.', 'Después juzga tu responsabilidad con Aristóteles (¿el principio estaba en ti?, ¿sabías lo que hacías?) y hazte la pregunta de Sartre: ¿qué pasaría si todos hicieran lo mismo?'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Libertad', q: 'Según la <i>Stanford Encyclopedia of Philosophy</i>, ¿qué sostiene el compatibilismo?', ops: ['Que el libre albedrío es compatible con el determinismo', 'Que nada está determinado causalmente', 'Que la libertad no existe', 'Que solo es libre quien conoce todas las leyes de la naturaleza'], ok: 0,
          porOps: ['Exacto: es la tesis del compatibilismo (McKenna y Coates, SEP).', 'Eso no lo afirma el compatibilismo: acepta que todo pueda estar determinado.', 'Eso lo dice el determinismo absoluto.', 'Eso se parece más a la dialéctica de Engels, y aun así no exige conocerlas todas.'],
          pasos: [['Definición:', '«Compatibilism is the thesis that free will is compatible with determinism» (SEP).'], ['Ejemplo clásico:', 'Hobbes: ser libre es no encontrar obstáculo para hacer lo que se quiere.']] },
        { t: 'vf', tema: 'Aristóteles', q: 'Indica si cada enunciado es verdadero o falso según la <i>Ética nicomáquea</i> III.', items: [
          { txt: 'Es forzado aquello cuyo principio está fuera, y en lo que no aporta nada quien actúa.', v: true, por: 'Es la definición de III 1 (el ejemplo del viento).' },
          { txt: 'Echar la carga al mar en una tormenta es un acto plenamente involuntario.', v: false, por: 'Es mixto, «pero se parece más a lo voluntario».' },
          { txt: 'Quien actúa por ignorancia y no se arrepiente actúa de forma «no voluntaria».', v: true, por: 'Ni voluntaria ni involuntariamente: Aristóteles le da un nombre propio.' },
          { txt: 'La ignorancia siempre excusa, aunque venga de la embriaguez.', v: false, por: 'Se castiga la ignorancia de la que alguien es responsable; por eso se duplicaban las penas por embriaguez (III 5).' }
        ], pasos: [['Recuerda los dos requisitos de lo voluntario:', 'el principio está en quien actúa, y conoce las circunstancias particulares (III 1).']] },
        { t: 'completa', tema: 'Autores', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Spinoza: los seres humanos se creen libres porque son conscientes de sus acciones e ignoran las ______ que las determinan.', r: ['causas', 'las causas'] },
          { l: 'Sartre: el ser humano está condenado a ser ______.', r: ['libre'] },
          { l: 'Kant: la conciencia es la conciencia de un ______ interno.', r: ['tribunal', 'juez'] }
        ], pasos: [['Spinoza:', '<i>Ética</i> III, proposición 2, escolio.'], ['Sartre:', '<i>El existencialismo es un humanismo</i>.'], ['Kant:', 'doctrina de la virtud: un tribunal interno en el que un juez nos observa.']] },
        { t: 'ordena', tema: 'Acto moral', q: 'Ordena las cinco partes del acto moral según Sánchez Vázquez (1 = primero).', mostrar: ['Decisión de realizar el acto', 'Motivo del acto', 'Plasmación del fin (resultados y consecuencias)', 'Conciencia del fin', 'Selección de los medios'], orden: [3, 1, 5, 2, 4],
          pasos: [['Orden:', 'motivo → conciencia del fin → decisión → selección de los medios → plasmación del fin (reseña de 1969).'], ['Aspectos:', 'los tres primeros son subjetivos; los dos últimos, objetivos.']] },
        { t: 'relaciona', tema: 'Conciencia', q: 'Relaciona cada autor con su imagen de la conciencia o de la libertad.', pares: [['Sócrates', 'Una voz que siempre lo aparta de algo y nunca lo empuja'], ['San Agustín', 'Dos voluntades que luchan entre sí'], ['Kant', 'Un tribunal interno con su juez'], ['Engels', 'Conocer las leyes y hacerlas trabajar hacia fines']],
          pasos: [['Fuentes:', 'Apología 31c-d; Confesiones VIII; doctrina de la virtud; Anti-Dühring I, XI.']] },
        { t: 'clasifica', tema: 'Conciencia', q: 'Clasifica cada ejemplo del diccionario según el sentido de «conciencia».', cats: CATS_CON, items: [
          { txt: 'Siempre he hecho lo que me ha dictado la conciencia.', cat: 'moral' },
          { txt: 'No tenía conciencia de haber ofendido a nadie.', cat: 'conoc' },
          { txt: 'Es gente sin conciencia.', cat: 'moral' },
          { txt: 'Tardó varios minutos en recobrar la conciencia.', cat: 'conoc' }
        ], pasos: [['Pregunta clave:', '¿habla de juzgar el bien y el mal (sentido moral) o de darse cuenta de algo (conocimiento)?']] },
        { t: 'opcion', tema: 'Sánchez Vázquez', q: 'Según la reseña de su <i>Ética</i> (1969), ¿por qué Sánchez Vázquez rechaza el determinismo absoluto y el libertarismo absoluto?', ops: ['Porque los dos anulan la responsabilidad moral', 'Porque los dos aceptan la dialéctica', 'Porque los dos niegan las leyes de la naturaleza', 'Porque los dos son formas de compatibilismo'], ok: 0,
          porOps: ['Exacto: uno porque todo está predeterminado y el otro porque, sin necesidad alguna, cualquier acto da igual.', 'La dialéctica es la tercera posición, la que armoniza a las otras dos.', 'El determinismo absoluto se basa justamente en las leyes de la naturaleza.', 'No: ninguna de las dos es compatibilista.'],
          pasos: [['Determinismo absoluto:', '«termina por anular cualquier posibilidad de los actos morales».'], ['Libertarismo absoluto:', '«tampoco aquí puede hablarse de responsabilidad moral».']] },
        { t: 'opcion', tema: 'Sartre', q: '¿Qué quiere decir Sartre con que el ser humano está «condenado a ser libre»?', ops: ['Que no se creó a sí mismo y, aun así, es responsable de todo lo que hace', 'Que su libertad es un castigo de Dios', 'Que su conducta está determinada por su temperamento', 'Que solo es libre en la cárcel'], ok: 0,
          porOps: ['Exacto: «desde el momento en que es arrojado al mundo es responsable de todo lo que hace».', 'Sartre parte de que no hay un Dios que defina al ser humano.', 'Al contrario: dice que no hay temperamentos cobardes; el cobarde se hace cobarde por sus actos.', 'No: es una imagen, no una situación.'],
          pasos: [['Fuente:', '<i>El existencialismo es un humanismo</i> (1946; trad. de Mairet).']] },
        { t: 'opcion', tema: 'Jonas', q: '¿Qué pide el imperativo de Hans Jonas?', ops: ['Que los efectos de nuestras acciones sean compatibles con la permanencia de una vida humana auténtica en la Tierra', 'Que actuemos solo según máximas que podamos querer como ley universal', 'Que busquemos la mayor felicidad del mayor número', 'Que sigamos la costumbre de nuestro pueblo'], ok: 0,
          porOps: ['Exacto: es su imperativo para la era de la técnica (1979).', 'Ese es el imperativo categórico de Kant, que inspiró a Jonas.', 'Eso se parece al principio de Mill.', 'Eso recuerda a Píndaro: «la costumbre es reina de todo».'],
          pasos: [['Fuente:', '<i>Das Prinzip Verantwortung</i> (1979), p. 36.'], ['Novedad:', 'mira los efectos de la acción a largo plazo, también para quienes aún no han nacido.']] },
        { t: 'abierta', tema: 'Análisis', q: 'Analiza este caso: alguien copia en un examen porque un compañero de clase lo presiona. ¿Es libre?, ¿es responsable? Responde con al menos dos autores de la página.', criterios: ['Apliqué el árbol de Aristóteles: ¿el principio estaba en quien actúa?, ¿sabía lo que hacía?, ¿hubo miedo a un mal mayor?', 'Distinguí la presión (que no es fuerza) de la coacción que describe Schlick.', 'Usé las partes del acto moral o la idea de Sartre de que la elección es propia.', 'Llegué a una conclusión sobre la responsabilidad y di razones.'],
          por: 'Respuesta modelo: «Con Aristóteles, no es forzado: quien copia mueve su propia mano y sabe lo que hace. Tampoco es mixto en sentido estricto, porque no evita un mal mayor comparable a perder la vida. Es voluntario. Para un compatibilista como Hobbes, sería libre si nada externo le impidiera hacer lo que quiso; la presión no es un obstáculo físico. Con Sartre, la elección es suya, y al hacerlo afirma que copiar vale para todos. Concluyo que es responsable, aunque la presión pueda atenuar el reproche».' }
      ]
    },
    glosario: [
      ['Libertad', 'Facultad natural de obrar de una manera o de otra, y de no obrar, por la que se es responsable de los actos.', 'RAE, DLE'],
      ['Determinismo causal', 'Tesis según la cual cada acontecimiento fue hecho inevitable por los hechos del pasado y las leyes de la naturaleza.', 'Talbert, SEP'],
      ['Argumento de la consecuencia', 'Si el determinismo es verdadero, nuestros actos son consecuencias de las leyes y del pasado remoto, que no dependen de nosotros; luego nuestros actos tampoco.', 'van Inwagen, 1983'],
      ['Compatibilismo', 'Tesis de que el libre albedrío es compatible con el determinismo.', 'McKenna y Coates, SEP'],
      ['Libertarismo', 'Postura según la cual ser la fuente de una acción exige que no esté determinada por factores fuera del control de quien actúa.', 'O’Connor y Franklin, SEP'],
      ['Determinismo absoluto', 'La libertad no existe, porque todo lo que sucede está determinado causalmente.', 'Reseña de 1969'],
      ['Dialéctica de la necesidad y la libertad', 'La libertad es la necesidad hecha conciencia: no excluye la necesidad, sino que la supone.', 'Reseña de 1969'],
      ['Forzado', 'Aquello cuyo principio está fuera, y en lo que no aporta nada quien actúa.', 'EN III 1'],
      ['Voluntario', 'Aquello cuyo principio está en quien actúa, que conoce las circunstancias particulares de la acción.', 'EN III 1'],
      ['Mixto', 'Lo que se hace por miedo a males mayores o por un fin noble; se parece más a lo voluntario.', 'EN III 1'],
      ['No voluntario', 'Lo hecho por ignorancia sin dolor ni arrepentimiento: ni voluntario ni involuntario.', 'EN III 1'],
      ['Elección', 'Deseo deliberado de cosas que están en nuestro poder.', 'EN III 3'],
      ['Conciencia (moral)', 'Conocimiento del bien y del mal que permite enjuiciar moralmente la realidad y los actos, sobre todo los propios.', 'RAE, DLE'],
      ['Tribunal interno', 'Imagen de Kant: la conciencia es la conciencia de un tribunal interno con un juez que nos observa.', 'Kant, 1797'],
      ['Acto moral', 'Para Sánchez Vázquez, una estructura de cinco partes con un aspecto subjetivo y otro objetivo.', 'Reseña de 1969'],
      ['Responsabilidad moral', 'Cargo u obligación moral que resulta para alguien del posible yerro en una cosa o asunto.', 'RAE, DLE'],
      ['Condición epistémica', 'Quien es responsable de un resultado debió estar al tanto de sus consecuencias probables, o pudo y debió estarlo.', 'Talbert, SEP'],
      ['Actitudes reactivas', 'Emociones como el resentimiento o la gratitud con que respondemos a la voluntad de otras personas hacia nosotros.', 'Strawson, 1962'],
      ['Imperativo de responsabilidad', 'Obra de tal modo que los efectos de tu acción sean compatibles con la permanencia de una vida humana auténtica en la Tierra.', 'Jonas, 1979']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (2024). <a href="https://www.cch.unam.mx/sites/default/files/programas2024/Filosofia_I_y_II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio 2024. Área Histórico-Social. Filosofía I-II</i></a>, primera edición, julio de 2024 (Filosofía II, unidad 1: aprendizaje 1, temática «La libertad, conciencia y responsabilidad moral» y bibliografía, en la que figuran Aristóteles, Platón, San Agustín, Spinoza, Kant, Sartre, Jonas y Sánchez Vázquez).',
      'Aristóteles. <i>Ética nicomáquea</i>, III 1, 3 y 5. Traducción inglesa de W. D. Ross en The Internet Classics Archive (MIT): <a href="http://classics.mit.edu/Aristotle/nicomachaen.3.iii.html" target="_blank" rel="noopener">libro III</a>.',
      'Spinoza, B. (1677). <i>Ética</i>, I def. 7, II prop. 48 y III prop. 2, escolio. Traducción inglesa de R. H. M. Elwes en <a href="https://www.gutenberg.org/ebooks/3800" target="_blank" rel="noopener">Project Gutenberg</a>.',
      'Engels, F. (1878). <i>Anti-Dühring</i>, parte I, cap. XI, «Moral y derecho. Libertad y necesidad». Traducción inglesa de E. Burns en <a href="https://www.marxists.org/archive/marx/works/1877/anti-duhring/ch09.htm" target="_blank" rel="noopener">marxists.org</a>.',
      'Sartre, J.-P. (1946). <i>El existencialismo es un humanismo</i>. Traducción inglesa de P. Mairet en <a href="https://www.marxists.org/reference/archive/sartre/works/exist/sartre.htm" target="_blank" rel="noopener">marxists.org</a>.',
      'Platón. <i>Apología de Sócrates</i>, 31c-d. Traducción inglesa de H. N. Fowler en <a href="https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0170%3Atext%3DApol.%3Asection%3D31d" target="_blank" rel="noopener">Perseus Digital Library</a>.',
      'San Agustín. <i>Confesiones</i>, libro VIII. Traducción inglesa de E. B. Pusey en <a href="https://www.gutenberg.org/ebooks/3296" target="_blank" rel="noopener">Project Gutenberg</a>.',
      'Kant, I. (1797). <i>Metafísica de las costumbres</i>, doctrina de la virtud (introducción, XII, y «On Conscience»). Traducción inglesa de T. K. Abbott, <i>The Metaphysical Elements of Ethics</i>, en <a href="https://www.gutenberg.org/ebooks/5684" target="_blank" rel="noopener">Project Gutenberg</a>.',
      'Jonas, H. (1979). <i>Das Prinzip Verantwortung</i>, Fráncfort del Meno, p. 36, citado en <a href="https://de.wikipedia.org/wiki/Das_Prinzip_Verantwortung" target="_blank" rel="noopener">Wikipedia en alemán</a>; en español: <i>El principio de responsabilidad</i>, Herder, 1995 (edición del programa).',
      'Sánchez Vázquez, A. (1969). <i>Ética</i>. Grijalbo. Ideas y citas tomadas de la reseña de la <a href="https://www.revistadelauniversidad.mx/downloads/b1939ab2-f25a-49da-9869-373ff038ff8d/rum-JUL.1969-rese%c3%b1as-la-etica-de-sanchez-vazquez.pdf" target="_blank" rel="noopener"><i>Revista de la Universidad de México</i></a> (julio de 1969).',
      '<i>Stanford Encyclopedia of Philosophy</i>: O’Connor, T. y Franklin, C. (2002; rev. 2022). <a href="https://plato.stanford.edu/entries/freewill/" target="_blank" rel="noopener">«Free Will»</a>. Talbert, M. (2019; rev. 2024). <a href="https://plato.stanford.edu/entries/moral-responsibility/" target="_blank" rel="noopener">«Moral Responsibility»</a> (con las citas de van Inwagen, Schlick y Strawson). McKenna, M. y Coates, D. J. (2004; rev. 2024). <a href="https://plato.stanford.edu/entries/compatibilism/" target="_blank" rel="noopener">«Compatibilism»</a> (con la cita de Hobbes).',
      'Real Academia Española y Asociación de Academias de la Lengua Española. <i>Diccionario de la lengua española</i>, 24.ª ed. en línea: <a href="https://dle.rae.es/libertad" target="_blank" rel="noopener">«libertad»</a>, <a href="https://dle.rae.es/conciencia" target="_blank" rel="noopener">«conciencia»</a> y <a href="https://dle.rae.es/responsabilidad" target="_blank" rel="noopener">«responsabilidad»</a> (consulta: 23 de diciembre de 2026).'
    ]
  });
})();
