/* FIL1-U1-T06 · 1.6 La dimensión política de la vida humana: praxis, ciudadanía, bien común y ejercicio del poder (verificación 120)
   HERO: Aristóteles · Rousseau · Kant · Olympe de Gouges · Marx · Weber · Arendt · Foucault · Echeverría · Villoro
   Fuentes comprobadas (sin inventar): Aristóteles, Ética nicomáquea VI 4-5, 1140a1-10 y 1140b4-10 (trad. H. Rackham y texto
   griego de Bywater, Perseus) y Política III 1 y 6-8, 1275a-1280a (trad. H. Rackham y texto griego de Ross, Perseus); Marx,
   Thesen über Feuerbach 1, 2 y 11 (marxists.org); Kant, «Beantwortung der Frage: Was ist Aufklärung?», Berlinische
   Monatsschrift, diciembre de 1784, pp. 481-494 (Wikisource); Rousseau, Du contrat social II 3 (Rey, 1762; Wikisource);
   O. de Gouges, Déclaration des droits de la femme et de la citoyenne, arts. I y X (1791; Wikisource); M. Weber, Politik als
   Beruf (Duncker & Humblot, 1919; Deutsches Textarchiv), pp. 3-6, 49 y 66; CPEUM, arts. 34, 35, 39 y 40 (Cámara de
   Diputados, última reforma DOF 07-10-2026); SEP: «Citizenship» (Leydet), «The Common Good» (Hussain), «Feminist
   Perspectives on Power» (Allen), «Hannah Arendt» (Passerin d’Entrèves), «Michel Foucault» (Gutting y Oksala); Wikipedia:
   «Sufragio femenino en México», «Adolfo Sánchez Vázquez», «Bolívar Echeverría», «Olympe de Gouges», «Panopticon» y
   «Politik als Beruf»; B. Echeverría, «Lo político en la política», Theoria 4 (1997); E. Matos Moctezuma, reseña de
   L. Villoro, Estado plural, pluralidad de culturas, Estudios de Cultura Náhuatl 45 (2013). Programa: edición 2024 (temática 1.6;
   Aristóteles, Política, Gredos); Kant, Echeverría y Villoro vienen de la bibliografía de la edición anterior del portal del CCH. Las cuentas de los dos
   laboratorios se comprobaron con PHP. */
(function () {
  'use strict';
  var T = FIL.svgTexto;
  var RMQ = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var ROJO = '#C92A2A'; /* rojo de resultados con buen contraste sobre fondos claros */
  function n1(x) { return (Math.round(x * 10) / 10).toString(); }
  function mcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function frac(n, d, cls) { return '<span class="fil-frac' + (cls ? ' ' + cls : '') + '"><span class="fil-frac__n">' + n + '</span><span class="fil-frac__d">' + d + '</span></span>'; }
  /* decimal de n/d: exacto si el denominador simplificado solo tiene factores 2 y 5; si no, 4 decimales con ≈ */
  function decimal(n, d) {
    var q = d / mcd(n, d), t = q;
    while (t % 2 === 0) t /= 2;
    while (t % 5 === 0) t /= 5;
    var x = n / d;
    return t === 1 ? { s: String(+x.toFixed(10)), p: String(+(x * 100).toFixed(8)), exacto: true } : { s: x.toFixed(4), p: (x * 100).toFixed(2), exacto: false };
  }

  /* ======================================================================
     Figura 1: las seis constituciones (Política III 7, 1279a22-b10)
     Dos criterios: cuántos gobiernan (uno, pocos, muchos) y en interés de quién (común o propio).
     Modelo de la figura (no es de Aristóteles): una ciudad de 10 ciudadanos en la que gobiernan 1, 3 o 7.
     ====================================================================== */
  var NC = 10, GOB = { 1: [0], 3: [9, 0, 1], 7: [7, 8, 9, 0, 1, 2, 3] };
  var FORMAS = [
    { id: 'realeza', corto: 'Realeza', gr: 'basileía', color: '#1565C0', claro: '#DBEAFE', n: 1, recta: true, cuantos: 'uno', par: 'tirania',
      info: '<p><b>Gobierna:</b> uno solo. <b>Para quién:</b> para el interés común.</p><p>«A la monarquía que mira al interés común solemos llamarla realeza» (III 7, 1279a32-34). Su desviación es la <b>tiranía</b>.</p>' },
    { id: 'aristocracia', corto: 'Aristocracia', gr: 'aristokratía', color: '#0F766E', claro: '#CCFBF1', n: 3, recta: true, cuantos: 'pocos', par: 'oligarquia',
      info: '<p><b>Gobiernan:</b> pocos. <b>Para quién:</b> para el interés común.</p><p>Se llama así «porque gobiernan los mejores o porque gobiernan con vistas a lo mejor para la ciudad y para quienes forman parte de ella» (1279a34-36). Su desviación es la <b>oligarquía</b>.</p>' },
    { id: 'politeia', corto: 'Politeia', gr: 'politeía', color: '#15803D', claro: '#DCFCE7', n: 7, recta: true, cuantos: 'muchos', par: 'democracia',
      info: '<p><b>Gobiernan:</b> muchos, la multitud. <b>Para quién:</b> para el interés común.</p><p>Recibe «el nombre común a todas las constituciones»: <i>politeía</i> (1279a37-39). Es difícil que muchos sobresalgan en toda virtud, pero sí en la virtud militar; por eso en esta forma participan del gobierno los que tienen armas (1279a39-b4). Su desviación es la <b>democracia</b>.</p>' },
    { id: 'tirania', corto: 'Tiranía', gr: 'tyrannís', color: '#B91C1C', claro: '#FEE2E2', n: 1, recta: false, cuantos: 'uno', par: 'realeza',
      info: '<p><b>Gobierna:</b> uno solo. <b>Para quién:</b> para sí mismo.</p><p>La tiranía es una monarquía en interés del monarca (1279b4-7) y ejerce un poder despótico, como el de un amo, sobre la comunidad política (1279b16-17). Es la desviación de la <b>realeza</b>.</p>' },
    { id: 'oligarquia', corto: 'Oligarquía', gr: 'oligarchía', color: '#B45309', claro: '#FEF3C7', n: 3, recta: false, cuantos: 'pocos', par: 'aristocracia',
      info: '<p><b>Gobiernan:</b> pocos, los ricos. <b>Para quién:</b> para los ricos.</p><p>Hay oligarquía «cuando son dueños del gobierno los que tienen las propiedades» (1279b17-18). Es la desviación de la <b>aristocracia</b>. En la figura, las monedas marcan a los ricos.</p>' },
    { id: 'democracia', corto: 'Democracia', gr: 'dēmokratía', color: '#7C3AED', claro: '#EDE9FE', n: 7, recta: false, cuantos: 'muchos', par: 'politeia',
      info: '<p><b>Gobiernan:</b> muchos, los pobres. <b>Para quién:</b> para los pobres.</p><p>Hay democracia cuando gobiernan, al contrario, «los que no poseen muchas propiedades, sino que son pobres» (1279b18-19). Para Aristóteles es la desviación de la <b>politeia</b>, y ninguna de las tres desviaciones mira al provecho de la comunidad (1279b9-10). En la figura, las monedas marcan a los ricos, que aquí no gobiernan.</p>' }
  ];
  FORMAS.forEach(function (f) { f.nombre = f.corto + ' (' + f.gr + ')'; });
  var POR_ID = {}; FORMAS.forEach(function (f) { POR_ID[f.id] = f; });
  function ricosDe(it) { return it.id === 'oligarquia' ? GOB[3] : it.id === 'democracia' ? [4, 5, 6] : []; }
  function benDe(it) { return it.recta ? 'Para todos:' : it.id === 'tirania' ? 'Para el tirano:' : it.id === 'oligarquia' ? 'Para los ricos:' : 'Para los pobres:'; }
  function persona(x, y, c, k) {
    return '<circle cx="' + n1(x) + '" cy="' + n1(y - 6 * k) + '" r="' + n1(5.2 * k) + '" fill="' + c + '" stroke="#FFFFFF" stroke-width="1.2"/>' +
      '<path d="M' + n1(x - 8 * k) + ' ' + n1(y + 9 * k) + ' Q' + n1(x - 8 * k) + ' ' + n1(y) + ' ' + n1(x) + ' ' + n1(y) + ' Q' + n1(x + 8 * k) + ' ' + n1(y) + ' ' + n1(x + 8 * k) + ' ' + n1(y + 9 * k) + ' Z" fill="' + c + '" stroke="#FFFFFF" stroke-width="1.2"/>';
  }
  function corona(x, y, k) {
    return '<polygon points="' + [[-6, -12], [-6, -18], [-3, -14.5], [0, -20], [3, -14.5], [6, -18], [6, -12]].map(function (q) { return n1(x + q[0] * k) + ',' + n1(y + q[1] * k); }).join(' ') + '" fill="#F59E0B" stroke="#92400E" stroke-width="1"/>';
  }
  function moneda(x, y) { return '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="4" fill="#FBBF24" stroke="#92400E" stroke-width="1.2"/>'; }
  function celdaForma(it, x, y, w, h, m) {
    var cx = x + w / 2, R = m ? 38 : 46, cy = y + (m ? 112 : 128), k = m ? 0.95 : 1.05, gob = GOB[it.n], ric = ricosDe(it), s, i, a, px, py, g;
    s = '<g data-id="' + it.id + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#FFFFFF" stroke="' + it.color + '" stroke-width="2"/>';
    s += '<path d="M' + x + ' ' + (y + 32) + ' V' + (y + 14) + ' Q' + x + ' ' + y + ' ' + (x + 14) + ' ' + y + ' H' + (x + w - 14) + ' Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + 14) + ' V' + (y + 32) + ' Z" fill="' + it.color + '"/>';
    s += T(n1(cx), y + 22, it.corto, { s: 16, c: '#FFFFFF' }) + T(n1(cx), y + (m ? 50 : 52), it.gr, { s: 14, w: 600, c: it.color, extra: ' font-style="italic"' });
    /* zona de beneficio: en las rectas abarca a los 10; en las desviaciones, solo a quienes gobiernan */
    if (it.recta) s += '<circle cx="' + n1(cx) + '" cy="' + n1(cy + 2) + '" r="' + R + '" fill="none" stroke="' + it.color + '" stroke-opacity=".2" stroke-width="' + (m ? 26 : 30) + '"/>';
    for (i = 0; i < NC; i++) {
      a = -Math.PI / 2 + 2 * Math.PI * i / NC; px = cx + R * Math.cos(a); py = cy + R * Math.sin(a) + 3;
      if (!it.recta && gob.indexOf(i) >= 0) s += '<circle cx="' + n1(px) + '" cy="' + n1(py - 1) + '" r="' + (m ? 13 : 14) + '" fill="' + it.color + '" fill-opacity=".24"/>';
    }
    for (i = 0; i < NC; i++) {
      a = -Math.PI / 2 + 2 * Math.PI * i / NC; px = cx + R * Math.cos(a); py = cy + R * Math.sin(a) + 3; g = gob.indexOf(i) >= 0;
      s += persona(px, py, g ? it.color : '#94A3B8', g ? k * 1.12 : k);
      if (g && it.n === 1) s += corona(px, py, k * 1.12);
      if (ric.indexOf(i) >= 0) s += moneda(px + 9, py + 7);
    }
    var bn = '<tspan fill="' + ROJO + '">' + (it.recta ? NC : it.n) + ' de ' + NC + '</tspan>';
    if (m) s += T(n1(cx), y + 178, benDe(it), { s: 14, w: 600, c: '#334155' }) + T(n1(cx), y + 196, bn, { s: 15, c: ROJO });
    else s += T(n1(cx), y + 202, (it.n === 1 ? 'Gobierna 1 de 10' : 'Gobiernan ' + it.n + ' de 10'), { s: 14, w: 600, c: '#334155' }) + T(n1(cx), y + 220, benDe(it) + ' ' + bn, { s: 14, c: '#1E293B' });
    return s + '</g>';
  }
  var COLS = [['uno', 'Gobierna uno'], ['pocos', 'Gobiernan pocos'], ['muchos', 'Gobiernan muchos']];
  function svgConst(api) {
    var m = !!(api && api.movil), s, W = m ? 360 : 720, H = m ? 766 : 518;
    s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="Las seis constituciones de Aristóteles: según gobiernen uno, pocos o muchos, y según lo hagan en interés común (rectas: realeza, aristocracia y politeia) o en su propio interés (desviaciones: tiranía, oligarquía y democracia). En cada caso, una ciudad de 10 ciudadanos; en color, quienes gobiernan; la zona sombreada indica a quiénes beneficia el gobierno">';
    s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>';
    if (m) {
      s += T(92, 22, 'Rectas', { s: 15, c: '#15803D' }) + T(92, 42, 'interés común', { s: 14, w: 600, c: '#475569' });
      s += T(268, 22, 'Desviaciones', { s: 15, c: '#B91C1C' }) + T(268, 42, 'interés propio', { s: 14, w: 600, c: '#475569' });
      COLS.forEach(function (c, r) {
        var y = 58 + r * 236;
        s += T(12, y + 15, c[1], { s: 14, c: '#334155', a: 'start' });
        FORMAS.filter(function (f) { return f.cuantos === c[0]; }).forEach(function (f) { s += celdaForma(f, f.recta ? 8 : 184, y + 22, 168, 204, true); });
      });
    } else {
      COLS.forEach(function (c, j) { s += T(118 + j * 200 + 95, 28, c[1], { s: 15, c: '#334155' }); });
      [[true, 'Rectas', 'interés común', '#15803D'], [false, 'Desviaciones', 'interés propio', '#B91C1C']].forEach(function (rw, i) {
        var y = 44 + i * 238;
        s += T(58, y + 106, rw[1], { s: 15, c: rw[3] }) + T(58, y + 126, rw[2], { s: 14, w: 600, c: '#475569' });
        COLS.forEach(function (c, j) { var f = FORMAS.filter(function (q) { return q.cuantos === c[0] && q.recta === rw[0]; })[0]; s += celdaForma(f, 118 + j * 200, y, 190, 228, false); });
      });
    }
    return s + '</svg>';
  }
  /* 3D: seis losas; en cada una, 10 peones; quienes gobiernan son más altos y de color; un anillo (rectas) o discos (desviaciones) marcan a quién beneficia */
  function peon(M, color, k) {
    var g = M.grupo([], { esc: k });
    g.agrega(M.torno([[0, 0], [0.1, 0], [0.1, 0.025], [0.072, 0.05], [0.05, 0.19], [0.08, 0.22], [0.05, 0.25], [0, 0.25]], 10, { color: color }));
    g.agrega(M.esfera(0.065, 4, 8, { color: color, pos: [0, 0.31, 0] }));
    return g;
  }
  function posConst(it, m) {
    var j = ['uno', 'pocos', 'muchos'].indexOf(it.cuantos);
    return m ? [it.recta ? -1.12 : 1.12, 0, (j - 1) * 2.8] : [(j - 1) * 2.25, 0, it.recta ? -1.12 : 1.12];
  }
  function escenaConst(esc, M, api) {
    var m = !!(api && api.movil), d = { gr: {}, base: {}, anillos: [], discos: [] };
    esc.agrega(M.cilindro(m ? 4.6 : 4.9, m ? 4.6 : 4.9, 0.06, 64, { color: '#E2E8F0', alfa: 0.85, pos: [0, -0.1, 0], selec: false, capa: -1 }));
    FORMAS.forEach(function (it) {
      var p = posConst(it, m), gob = GOB[it.n], ric = ricosDe(it), R = 0.62, i;
      var g = M.grupo([], { id: it.id, pos: p.slice(), etiqueta: it.corto, etqPos: m ? [0, 0.06, 1.2] : [0, 0.92, 0.55], etqColor: it.color });
      g.agrega(M.caja(1.9, 0.08, 1.9, { color: it.claro, arista: it.color, pos: [0, -0.04, 0] }));
      if (it.recta) { var an = M.toro(R, 0.11, 28, 6, { color: it.color, alfa: 0.32, pos: [0, 0.02, 0] }); g.agrega(an); d.anillos.push(an); }
      for (i = 0; i < NC; i++) {
        var a = 2 * Math.PI * i / NC, x = R * Math.sin(a), z = R * Math.cos(a), es = gob.indexOf(i) >= 0;
        var pe = peon(M, es ? it.color : '#94A3B8', es ? 1.3 : 1); pe.pos = [x, 0, z];
        if (es && it.n === 1) pe.agrega(M.cilindro(0.055, 0.07, 0.06, 10, { color: '#F59E0B', emite: 0.25, pos: [0, 0.4, 0] }));
        g.agrega(pe);
        if (!it.recta && es) { var di = M.cilindro(0.16, 0.16, 0.014, 16, { color: it.color, alfa: 0.5, pos: [x, 0.008, z] }); g.agrega(di); d.discos.push(di); }
        if (ric.indexOf(i) >= 0) { g.agrega(M.cilindro(0.05, 0.05, 0.02, 12, { color: '#FBBF24', pos: [x + 0.15, 0.012, z] }), M.cilindro(0.05, 0.05, 0.02, 12, { color: '#F59E0B', pos: [x + 0.15, 0.034, z] })); }
      }
      esc.agrega(g); d.gr[it.id] = g; d.base[it.id] = p;
    });
    if (m) {
      esc.agrega(M.etiqueta([-1.12, 0.1, -4.9], 'Rectas', { siempre: true, color: '#15803D', selec: false }), M.etiqueta([1.12, 0.1, -4.9], 'Desviaciones', { siempre: true, color: '#B91C1C', selec: false }));
    } else {
      esc.agrega(M.etiqueta([-2.25, 0.1, -2.35], 'Uno', { siempre: true, color: '#334155', selec: false }), M.etiqueta([0, 0.1, -2.35], 'Pocos', { siempre: true, color: '#334155', selec: false }), M.etiqueta([2.25, 0.1, -2.35], 'Muchos', { siempre: true, color: '#334155', selec: false }));
      esc.agrega(M.etiqueta([-3.75, 0.1, -1.12], 'Rectas', { siempre: true, color: '#15803D', selec: false }), M.etiqueta([-3.75, 0.1, 1.12], 'Desviaciones', { siempre: true, color: '#B91C1C', selec: false }));
    }
    esc.cada(function (t) {
      var u = 0.5 + 0.5 * Math.sin(t * 2.2);
      d.anillos.forEach(function (o) { o.alfa = 0.22 + 0.18 * u; });
      d.discos.forEach(function (o) { o.alfa = 0.35 + 0.25 * u; });
    });
    esc.datos = d;
  }
  function selConst(id, api, origen) {
    var e = api.esc;
    if (e && e.datos) FORMAS.forEach(function (it) { var b = e.datos.base[it.id]; e.anima(e.datos.gr[it.id], { pos: [b[0], it.id === id ? 0.2 : 0, b[2]] }, 360); });
    if (origen !== 'lab' && FIL.labs && FIL.labs.constituciones) FIL.labs.constituciones.sync(id);
  }

  /* Laboratorio: ¿quién gobierna y para quién? (cada elemento con su color; resultados en rojo) */
  var CO = { n: null, i: null, c: null, r: null };
  function formaDe(n, i) { return FORMAS.filter(function (f) { return f.cuantos === n && f.recta === (i === 'comun'); })[0]; }
  function calculoConst(f) {
    var k = f.n, b = f.recta ? NC : f.n, g = mcd(b, NC), dc = decimal(b, NC), par = POR_ID[f.par];
    var kk = '<span class="fil-cq">' + k + '</span>', diez = '<span class="fil-cp">' + NC + '</span>';
    var res = b === NC ? '<span class="fil-fr__res">1 (100 %)</span>' : (g > 1 ? frac(b / g, NC / g, 'fil-frac--r') + ' = ' : '') + '<span class="fil-fr__res">' + dc.s + ' (' + dc.p + ' %)</span>';
    var h = '<ol class="fil-pasos2">';
    h += '<li data-k="d"><b>Datos.</b> En el modelo hay ' + diez + ' ciudadanos. Gobierna' + (k === 1 ? ' ' : 'n ') + kk + ' (' + f.cuantos + ') y lo hace' + (k === 1 ? '' : 'n') + ' en interés <b>' + (f.recta ? 'común' : 'propio') + '</b>.</li>';
    h += '<li data-k="f"><b>Criterio.</b> Si buscan el interés común, la constitución es <b>recta</b>; si buscan solo el interés de quienes gobiernan, es una <b>desviación</b> (III 6, 1279a17-21).</li>';
    h += '<li data-k="c"><b>Cálculo.</b> Se benefician ' + (f.recta ? 'todos' : 'solo quienes gobiernan') + ': <span class="fil-ln__f">' + frac(f.recta ? diez : kk, diez) + ' = ' + res + '</span></li>';
    h += '<li data-k="r"><b>Resultado.</b> <span class="fil-ln__res">' + f.corto + '</span> (<i>' + f.gr + '</i>). Es ' + (f.recta ? 'una constitución recta; su desviación es la <b>' + par.corto.toLowerCase() + '</b>.' : 'una desviación de la <b>' + par.corto.toLowerCase() + '</b>.') + '</li>';
    h += '<li data-k="v"><b>Comprobación.</b> En las tres rectas se benefician 10 de 10, aunque gobiernen 1, 3 o 7; en las tres desviaciones solo se benefician quienes gobiernan: 1, 3 o 7 de 10.</li>';
    return h + '</ol>';
  }
  function veredictoNR(c, r) {
    var porNum = c === 'pocos' ? 'oligarquía' : 'democracia', porRiq = r === 'ricos' ? 'oligarquía' : 'democracia', dif = porNum !== porRiq, h;
    h = '<div class="fil-co__v"><div' + (dif ? ' class="dif"' : '') + '><b>Si solo contamos cuántos gobiernan</b>' + (c === 'pocos' ? 'Pocos' : 'Muchos') + ' → ' + porNum + '</div>' +
      '<div><b>Si miramos quiénes gobiernan</b>' + (r === 'ricos' ? 'Ricos' : 'Pobres') + ' → ' + porRiq + '</div></div>';
    h += '<p class="fil-fr__estado' + (dif ? '' : ' ok') + '">Respuesta de Aristóteles: <span class="fil-fr__res">' + (porRiq === 'oligarquía' ? 'oligarquía' : 'democracia') + '</span>. ';
    if (!dif) h += 'Los dos criterios coinciden: es el caso de siempre, porque en todas partes los ricos son pocos y los pobres muchos (1279b36-38).';
    else if (c === 'muchos') h += 'Es la primera dificultad que él mismo plantea: si la mayoría fuera rica y gobernara, por el número sería democracia (1279b20-22). Pero gobiernan por su riqueza: es <b>oligarquía</b>.';
    else h += 'Es la otra cara de la dificultad: si los pobres fueran menos que los ricos, pero más fuertes, y gobernaran, por el número sería oligarquía (1279b22-26). Pero gobiernan los pobres: es <b>democracia</b>.';
    return h + '</p><p class="fil-fr__por">Conclusión de Aristóteles: que gobiernen pocos o muchos es accidental; «aquello en lo que se distinguen la democracia y la oligarquía es la pobreza y la riqueza» (1279b39-40).</p>';
  }
  function labConst(el) {
    function grupo(k, lab, ops) { return '<div class="fil-ln__rs" role="group" aria-label="' + lab + '">' + ops.map(function (o) { return '<button type="button" class="btn-lab btn-lab--sec" data-' + k + '="' + o[0] + '" aria-pressed="false">' + o[1] + '</button>'; }).join('') + '</div>'; }
    el.innerHTML = '<div class="fil-co"><p class="fil-ln__t"><b>1.</b> ¿Cuántos gobiernan?</p>' + grupo('n', 'Cuántos gobiernan', [['uno', 'Uno'], ['pocos', 'Pocos'], ['muchos', 'Muchos']]) +
      '<p class="fil-ln__t"><b>2.</b> ¿En interés de quién gobiernan?</p>' + grupo('i', 'En interés de quién gobiernan', [['comun', 'Del interés común'], ['propio', 'Del interés propio de quienes gobiernan']]) +
      '<div class="fil-co__calc" aria-live="polite"></div>' +
      '<h5 class="fil-co__h">3. ¿Número o riqueza?</h5><p class="fil-ln__nota">Aristóteles pone a prueba su propio criterio: ¿y si los ricos fueran muchos, o los pobres pocos? Elige los dos datos.</p>' +
      grupo('c', 'Cuántos gobiernan', [['pocos', 'Gobiernan pocos'], ['muchos', 'Gobiernan muchos']]) + grupo('r', 'Quiénes gobiernan', [['ricos', '… y son ricos'], ['pobres', '… y son pobres']]) +
      '<div class="fil-co__nr" aria-live="polite"></div></div>';
    var calc = el.querySelector('.fil-co__calc'), nr = el.querySelector('.fil-co__nr');
    function marca() { ['n', 'i', 'c', 'r'].forEach(function (k) { [].forEach.call(el.querySelectorAll('[data-' + k + ']'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-' + k) === CO[k] ? 'true' : 'false'); }); }); }
    function pinta() {
      marca();
      var f = CO.n && CO.i ? formaDe(CO.n, CO.i) : null;
      calc.innerHTML = f ? calculoConst(f) : '<p class="fil-fr__estado">Elige cuántos gobiernan y en interés de quién. La figura de arriba marcará la constitución que resulta.</p>';
      nr.innerHTML = CO.c && CO.r ? veredictoNR(CO.c, CO.r) : '<p class="fil-fr__estado">Elige si gobiernan pocos o muchos, y si son ricos o pobres.</p>';
      return f;
    }
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !el.contains(b)) return;
      var k = ['n', 'i', 'c', 'r'].filter(function (q) { return b.hasAttribute('data-' + q); })[0]; if (!k) return;
      CO[k] = b.getAttribute('data-' + k);
      var f = pinta(), api = FIL.figs.constituciones;
      if (f && (k === 'n' || k === 'i') && api) api.selecciona(f.id, 'lab');
    });
    FIL.labs = FIL.labs || {};
    FIL.labs.constituciones = { estado: CO, pinta: pinta, sync: function (id) { var f = POR_ID[id]; if (!f) return; CO.n = f.cuantos; CO.i = f.recta ? 'comun' : 'propio'; pinta(); } };
    pinta();
  }

  /* ======================================================================
     Figura 2: el panóptico de Bentham (Panopticon, or The Inspection House, 1791), modelo del poder disciplinario (Foucault)
     ====================================================================== */
  var PANO = { N: 16, vacia: false };
  var NS = [8, 12, 16, 24];
  var PAN = [
    { id: 'torre', nombre: 'Torre central', color: '#334155',
      info: '<p>Desde la torre, los inspectores pueden revisar «todo el circuito» con poco o, si hace falta, sin ningún cambio de lugar (Bentham, 1791).</p><p>Foucault: «una persona en la torre central» basta, idealmente, para vigilarlo todo; como eso no suele ser posible, hacen falta «relevos» de observadores ordenados en jerarquía (SEP, «Michel Foucault»).</p>' },
    { id: 'celdas', nombre: 'Celdas', color: '#0369A1',
      info: '<p>Las celdas ocupan la circunferencia. Cada preso está separado de los demás y no puede verlos, pero siempre puede ser visto desde la torre (SEP, «Michel Foucault»).</p><p>En la figura, la celda roja es la tuya; con el laboratorio puedes cambiar el número de celdas.</p>' },
    { id: 'persianas', nombre: 'Persianas', color: '#92400E',
      info: '<p>«Con persianas y otros artificios, los inspectores quedan ocultos a la mirada de los presos: de ahí el sentimiento de una especie de <b>omnipresencia invisible</b>» (Bentham, 1791).</p><p>El preso ve la torre, pero no sabe si alguien lo mira ni si hay alguien adentro.</p>' },
    { id: 'mirada', nombre: 'La mirada', color: '#A16207',
      info: '<p>Los vigilantes no miran de hecho a cada preso todo el tiempo; lo importante es que <b>podrían hacerlo en cualquier momento</b>. Como los presos nunca saben si los observan, tienen que comportarse como si siempre los vieran.</p><p>Así, el control se logra más por la posibilidad de ser vigilado que por la vigilancia real o por la fuerza física (SEP, «Michel Foucault»).</p>' }
  ];
  function sector(cx, cy, r0, r1, a0, a1) {
    function p(r, a) { return n1(cx + r * Math.cos(a)) + ' ' + n1(cy + r * Math.sin(a)); }
    var lg = a1 - a0 > Math.PI ? 1 : 0;
    return 'M' + p(r0, a0) + ' L' + p(r1, a0) + ' A' + r1 + ' ' + r1 + ' 0 ' + lg + ' 1 ' + p(r1, a1) + ' L' + p(r0, a1) + ' A' + r0 + ' ' + r0 + ' 0 ' + lg + ' 0 ' + p(r0, a0) + ' Z';
  }
  function plantaPan(cx, cy, G, N) {
    var s = '', i, da = 2 * Math.PI / N, rm = (G.Ri + G.Ro) / 2;
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + G.Ro + '" fill="#CBD5E1"/><circle cx="' + cx + '" cy="' + cy + '" r="' + G.Ri + '" fill="#F8FAFC" stroke="#94A3B8"/>';
    s += '<g data-id="celdas">';
    for (i = 0; i < N; i++) {
      var a = -da / 2 + i * da, tu = i === 0, am = a + da / 2;
      s += '<path d="' + sector(cx, cy, G.Ri, G.Ro, a, a + da) + '" fill="' + (tu ? '#FDEAEA' : '#E0F2FE') + '" stroke="' + (tu ? '#E03131' : '#0369A1') + '" stroke-width="' + (tu ? 2.5 : 1.5) + '"/>';
      s += '<circle cx="' + n1(cx + (tu ? rm - 14 : rm) * Math.cos(am)) + '" cy="' + n1(cy + (tu ? rm - 14 : rm) * Math.sin(am)) + '" r="' + G.pr + '" fill="' + (tu ? ROJO : '#334155') + '"/>';
    }
    s += T(n1(cx + rm + 14), n1(cy + 5), 'Tú', { s: 14, c: ROJO }) + '</g>';
    var vals = [], kt = [];
    for (i = 0; i < N; i++) { vals.push(n1(i * 360 / N) + ' ' + cx + ' ' + cy); kt.push(n1(i / N * 1000) / 1000); }
    var an = RMQ ? '' : '<animateTransform attributeName="transform" type="rotate" calcMode="discrete" values="' + vals.join(';') + '" keyTimes="' + kt.join(';') + '" dur="' + n1(N * 0.9) + 's" repeatCount="indefinite"/>';
    s += '<g data-id="mirada"><path d="' + sector(cx, cy, G.Rb + 6, G.Ro, -da / 2, da / 2) + '" fill="#FDE047" fill-opacity=".6" stroke="#CA8A04" stroke-width="1.5"' + (RMQ ? ' transform="rotate(' + n1(3 * 360 / N) + ' ' + cx + ' ' + cy + ')"' : '') + '>' + an + '</path></g>';
    s += '<g data-id="persianas"><circle cx="' + cx + '" cy="' + cy + '" r="' + G.Rb + '" fill="none" stroke="#92400E" stroke-width="' + G.bw + '" stroke-dasharray="3 2.4"/></g>';
    s += '<g data-id="torre"><circle cx="' + cx + '" cy="' + cy + '" r="' + G.Rt + '" fill="#334155"/>' + T(cx, cy + 5, 'Torre', { s: 14, c: '#FFFFFF' }) + '</g>';
    return s;
  }
  function cortePan(x0, w, yg) {
    var xm = x0 + w / 2, s = '', i, cw = 66;
    s += '<line x1="' + x0 + '" y1="' + yg + '" x2="' + (x0 + w) + '" y2="' + yg + '" stroke="#64748B" stroke-width="2"/>';
    s += '<g data-id="mirada"><polygon points="' + (xm + 27) + ',' + (yg - 153) + ' ' + (x0 + w - cw) + ',' + (yg - 86) + ' ' + (x0 + w - cw) + ',' + (yg - 6) + '" fill="#FDE047" fill-opacity=".6" stroke="#CA8A04" stroke-width="1.5"/></g>';
    s += '<g data-id="celdas">';
    [x0, x0 + w - cw].forEach(function (cx, j) {
      s += '<rect x="' + cx + '" y="' + (yg - 92) + '" width="' + cw + '" height="92" fill="' + (j ? '#FDEAEA' : '#E0F2FE') + '" stroke="' + (j ? '#E03131' : '#0369A1') + '" stroke-width="2"/>';
      var bx = j ? cx : cx + cw; for (i = 0; i < 5; i++) s += '<line x1="' + bx + '" y1="' + (yg - 86 + i * 18) + '" x2="' + bx + '" y2="' + (yg - 74 + i * 18) + '" stroke="#475569" stroke-width="3"/>';
      var px = cx + cw / 2 + (j ? 8 : -8);
      s += persona(px, yg - 30, j ? ROJO : '#334155', 1.5) + '<circle cx="' + (px + (j ? -16 : 16)) + '" cy="' + (yg - 60) + '" r="11" fill="#FFFFFF" stroke="#94A3B8"/>' + T(px + (j ? -16 : 16), yg - 54, '?', { s: 16, c: '#334155' });
      s += T(cx + cw / 2, yg - 100, j ? 'Tu celda' : 'Celda', { s: 14, c: j ? ROJO : '#0369A1' });
    });
    s += '</g><g data-id="torre"><rect x="' + (xm - 27) + '" y="' + (yg - 200) + '" width="54" height="200" fill="#64748B"/><polygon points="' + (xm - 34) + ',' + (yg - 200) + ' ' + (xm + 34) + ',' + (yg - 200) + ' ' + xm + ',' + (yg - 228) + '" fill="#334155"/>' + T(xm, yg - 60, 'Torre', { s: 14, c: '#FFFFFF' }) + '</g>';
    s += '<g data-id="persianas"><rect x="' + (xm - 27) + '" y="' + (yg - 170) + '" width="54" height="34" fill="#1E293B"/>' + '<g opacity=".35">' + persona(xm, yg - 146, '#E2E8F0', 1.3) + '</g>';
    for (i = 0; i < 9; i++) s += '<line x1="' + (xm - 25 + i * 6.2) + '" y1="' + (yg - 169) + '" x2="' + (xm - 25 + i * 6.2) + '" y2="' + (yg - 137) + '" stroke="#B45309" stroke-width="3"/>';
    s += T(xm - 34, yg - 148, 'Persianas', { s: 14, c: '#92400E', a: 'end' }) + '</g>';
    return s;
  }
  function svgPanoptico(api) {
    var m = !!(api && api.movil), N = PANO.N, s, W = m ? 360 : 720, H = m ? 716 : 434;
    s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="El panóptico: un edificio circular con las celdas en la circunferencia y una torre de vigilancia en el centro, cubierta con persianas. En planta, la mirada del vigilante recorre las celdas una por una; en corte, los presos ven la torre pero no saben si alguien los mira">';
    s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#F8FAFC"/>';
    if (m) {
      s += T(180, 22, 'Planta (vista desde arriba)', { s: 15, c: '#334155' }) + plantaPan(180, 200, { Ro: 160, Ri: 98, Rt: 34, Rb: 43, bw: 8, pr: 6 }, N);
      s += T(180, 392, 'Corte (vista de lado)', { s: 15, c: '#334155' }) + cortePan(14, 332, 660);
      s += T(180, 684, 'Los presos no ven si hay alguien', { s: 14, w: 600, c: '#475569' }) + T(180, 702, 'detrás de las persianas.', { s: 14, w: 600, c: '#475569' });
    } else {
      s += T(214, 24, 'Planta (vista desde arriba)', { s: 15, c: '#334155' }) + plantaPan(214, 226, { Ro: 184, Ri: 112, Rt: 40, Rb: 50, bw: 9, pr: 6.5 }, N);
      s += T(576, 24, 'Corte (vista de lado)', { s: 15, c: '#334155' }) + cortePan(440, 272, 372);
      s += T(576, 400, 'Los presos no ven si hay alguien', { s: 14, w: 600, c: '#475569' }) + T(576, 418, 'detrás de las persianas.', { s: 14, w: 600, c: '#475569' });
    }
    return s + '</svg>';
  }
  /* 3D: anillo de celdas con muros radiales, torre con banda de persianas y un cono de mirada que pasa de celda en celda */
  var R0 = 1.6, R1 = 2.4, HC = 0.9;
  function escenaPanoptico(esc, M) {
    var d = { sets: {}, tu: null, mira: null }, i;
    esc.agrega(M.cilindro(2.9, 2.9, 0.06, 64, { color: '#E2E8F0', alfa: 0.9, pos: [0, -0.03, 0], selec: false, capa: -1 }));
    var gc = M.grupo([], { id: 'celdas', etiqueta: 'Celdas', etqPos: [-2.0, 1.15, 1.2], etqColor: '#0369A1' });
    gc.agrega(M.anillo(R0, R1, 0.04, 48, { color: '#E0F2FE', pos: [0, 0.02, 0], capa: -0.8 }));
    gc.agrega(M.cilindro(R1, R1, HC, 48, { abierto: true, color: '#94A3B8', alfa: 0.45, pos: [0, HC / 2, 0] }));
    NS.forEach(function (N) {
      var st = M.grupo([], { visible: N === PANO.N }), da = 2 * Math.PI / N, k;
      var pol = [], q, nq = 8;
      for (q = 0; q <= nq; q++) pol.push([(R0 + 0.03) * Math.cos(-da / 2 + da * q / nq), (R0 + 0.03) * Math.sin(-da / 2 + da * q / nq)]);
      for (q = nq; q >= 0; q--) pol.push([(R1 - 0.03) * Math.cos(-da / 2 + da * q / nq), (R1 - 0.03) * Math.sin(-da / 2 + da * q / nq)]);
      st.agrega(M.prisma(pol, 0.012, { color: '#F6A8A8', arista: '#C92A2A', pos: [0, 0.046, 0], capa: -0.6, selec: false }));
      for (k = 0; k < N; k++) {
        var a = -da / 2 + k * da, am = a + da / 2, rm = (R0 + R1) / 2;
        st.agrega(M.caja(R1 - R0, HC, 0.035, { color: '#BAE6FD', arista: '#0369A1', pos: [rm * Math.cos(a), HC / 2, rm * Math.sin(a)], rot: [0, -a, 0] }));
        var pe = peon(M, k === 0 ? '#E03131' : '#334155', k === 0 ? 1.4 : 1.25); pe.pos = [2.02 * Math.cos(am), 0.04, 2.02 * Math.sin(am)];
        st.agrega(pe);
      }
      gc.agrega(st); d.sets[N] = st;
    });
    esc.agrega(gc);
    var gt = M.grupo([], { id: 'torre', etiqueta: 'Torre', etqPos: [0, 2.2, 0], etqColor: '#334155' });
    gt.agrega(M.cilindro(0.42, 0.42, 1.1, 24, { color: '#64748B', pos: [0, 0.55, 0] }), M.cilindro(0.42, 0.42, 0.1, 24, { color: '#475569', pos: [0, 1.5, 0] }), M.cono(0.56, 0.42, 24, { color: '#334155', pos: [0, 1.76, 0] }));
    esc.agrega(gt);
    var cols = [], nb = 24; for (i = 0; i < nb; i++) cols.push(i % 2 ? '#1E293B' : '#B45309'); cols.push('#1E293B', '#1E293B');
    var gp = M.grupo([], { id: 'persianas', etiqueta: 'Persianas', etqPos: [-0.7, 1.28, 0.4], etqColor: '#92400E' });
    gp.agrega(M.cilindro(0.45, 0.45, 0.34, nb, { colores: cols, pos: [0, 1.28, 0] }));
    esc.agrega(gp);
    /* la mirada: cono traslúcido con el vértice en las persianas y la base en una celda */
    var gm = M.grupo([], { id: 'mirada', etiqueta: 'Mirada', etqPos: [1.4, 1.05, 0], etqColor: '#A16207' });
    var x0 = 0.47, y0 = 1.28, x1 = 2.02, y1 = 0.42, L = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0));
    gm.agrega(M.cono(0.4, L, 20, { color: '#FDE047', alfa: 0.4, emite: 0.35, doble: true, pos: [(x0 + x1) / 2, (y0 + y1) / 2, 0], rot: [0, 0, Math.PI / 2 - Math.atan2(y0 - y1, x1 - x0)] }));
    esc.agrega(gm); d.mira = gm;
    d.tu = M.etiqueta([0, 1.3, 0], 'Tú', { siempre: true, color: '#E03131', fondo: '#FDEAEA', selec: false });
    esc.agrega(d.tu);
    function fija() {
      var N = PANO.N, da = 2 * Math.PI / N;
      NS.forEach(function (q) { d.sets[q].visible = q === N; });
      d.tu.pos = [2.02, 1.3, 0]; /* tu celda es la 0, centrada en el ángulo 0 */
      if (RMQ) d.mira.rot[1] = -3 * da;
      return da;
    }
    d.fija = fija; fija();
    esc.cada(function (t) {
      var N = PANO.N, da = 2 * Math.PI / N, u = t / 0.9, k = Math.floor(u), f = u - k, e = f < 0.7 ? 0 : (function (x) { return x * x * (3 - 2 * x); })((f - 0.7) / 0.3);
      d.mira.rot[1] = -((k % N) + e) * da;
    });
    esc.datos = d;
  }
  function selPan(id, api) { if (api.esc) api.esc.pide(); }

  /* Laboratorio: ¿te están mirando? Modelo simplificado: el vigilante mira con atención una celda a la vez, al azar.
     P = p · 1/N, con p = 1 (siempre hay vigilante) o p = 1/2 (hay vigilante la mitad del tiempo). */
  var NI = 40;
  function datosPan(N, vacia) {
    var pn = 1, pd = vacia ? 2 : 1, n = pn, d = pd * N;   /* P = n/d */
    var E = mcd(NI * n, d), en = NI * n / E, ed = d / E;  /* 40 · P simplificado */
    return { N: N, pn: pn, pd: pd, n: n, d: d, dec: decimal(n, d), en: en, ed: ed, edec: decimal(NI * n, d), nunca: Math.pow(1 - n / d, NI) };
  }
  function calculoPan(N, vacia) {
    var D = datosPan(N, vacia), pv = vacia ? frac('<span class="fil-cp">1</span>', '<span class="fil-cp">2</span>') : '<span class="fil-cp">1</span>', nN = '<span class="fil-cq">' + N + '</span>';
    var r = frac(D.n, D.d, 'fil-frac--r') + ' ' + (D.dec.exacto ? '=' : '≈') + ' <span class="fil-fr__res">' + D.dec.s + ' (' + D.dec.p + ' %)</span>';
    var esp = D.ed === 1 ? String(D.en) : frac(D.en, D.ed) + ' ' + (D.edec.exacto ? '= ' + D.edec.s : '≈ ' + (NI * D.n / D.d).toFixed(2));
    var h = '<ol class="fil-pasos2">';
    h += '<li data-k="d"><b>Datos.</b> El anillo tiene ' + nN + ' celdas y tú estás en una. Probabilidad de que haya vigilante en la torre: <span class="fil-cp">p</span> = ' + pv + '.</li>';
    h += '<li data-k="f"><b>Fórmula.</b> Si hay vigilante, mira una de las ' + nN + ' celdas, cada una con la misma probabilidad: <span class="fil-ln__f">P(te miran) = <span class="fil-cp">p</span> · ' + frac('1', '<span class="fil-cq">N</span>') + '</span></li>';
    h += '<li data-k="c"><b>Sustitución.</b> <span class="fil-ln__f">P = ' + pv + ' · ' + frac('1', nN) + ' = ' + frac(D.n, D.d) + '</span></li>';
    h += '<li data-k="r"><b>Resultado.</b> <span class="fil-ln__f">P = ' + r + '</span></li>';
    h += '<li data-k="v"><b>Comprobación con 40 instantes.</b> Lo esperado es <span class="fil-ln__f">40 · ' + frac(D.n, D.d) + ' = ' + esp + '</span> veces. La probabilidad de que no te miren <b>ni una vez</b> es <span class="fil-ln__f">(1 − ' + frac(D.n, D.d) + ')<sup>40</sup> ≈ ' + D.nunca.toFixed(4) + ' (' + (D.nunca * 100).toFixed(2) + ' %).</span></li>';
    return h + '</ol><p class="fil-fr__por">El preso no puede hacer estas cuentas: no ve el interior de la torre. Por eso, según Foucault, se comporta como si siempre lo miraran.</p>';
  }
  function labPanoptico(el) {
    el.innerHTML = '<div class="fil-pa"><p class="fil-ln__t">Número de celdas del anillo (<span class="fil-cq">N</span>):</p><div class="fil-ln__rs" role="group" aria-label="Número de celdas">' +
      NS.map(function (N) { return '<button type="button" class="btn-lab btn-lab--sec" data-cel="' + N + '" aria-pressed="' + (N === PANO.N ? 'true' : 'false') + '">' + N + '</button>'; }).join('') + '</div>' +
      '<p class="fil-ln__t">¿La torre puede quedarse vacía?</p><div class="fil-ln__rs" role="group" aria-label="La torre puede quedarse vacía"><button type="button" class="btn-lab btn-lab--sec" data-vac="0" aria-pressed="true">No: siempre hay vigilante</button><button type="button" class="btn-lab btn-lab--sec" data-vac="1" aria-pressed="false">Sí: hay vigilante la mitad del tiempo</button></div>' +
      '<p class="fil-ln__nota">Modelo simplificado (no es de Bentham ni de Foucault): el vigilante mira con atención una sola celda a la vez, elegida al azar.</p>' +
      '<div class="fil-pa__calc" aria-live="polite"></div><div class="fil-hi__btns"><button type="button" class="btn-lab" data-sim="1">Simular 40 instantes</button></div>' +
      '<div class="fil-pa__tira" role="img" aria-label="Todavía no hay simulación"></div><p class="fil-pa__ley"><span><i class="si"></i>te miró</span><span><i></i>miró otra celda</span><span><i class="vacia"></i>torre vacía</span></p><p class="fil-fr__estado fil-pa__est" aria-live="polite">Pulsa «Simular 40 instantes».</p></div>';
    var calc = el.querySelector('.fil-pa__calc'), tira = el.querySelector('.fil-pa__tira'), est = el.querySelector('.fil-pa__est');
    function marca() {
      [].forEach.call(el.querySelectorAll('[data-cel]'), function (b) { b.setAttribute('aria-pressed', +b.getAttribute('data-cel') === PANO.N ? 'true' : 'false'); });
      [].forEach.call(el.querySelectorAll('[data-vac]'), function (b) { b.setAttribute('aria-pressed', (b.getAttribute('data-vac') === '1') === PANO.vacia ? 'true' : 'false'); });
    }
    function aplica(N, vacia) {
      var cambiaN = N !== PANO.N;
      PANO.N = N; PANO.vacia = vacia; marca(); calc.innerHTML = calculoPan(N, vacia);
      tira.innerHTML = ''; tira.setAttribute('aria-label', 'Todavía no hay simulación'); est.className = 'fil-fr__estado fil-pa__est'; est.textContent = 'Pulsa «Simular 40 instantes».';
      var api = FIL.figs.panoptico;
      if (api && cambiaN) { api.redibuja2d(); if (api.esc && api.esc.datos) { api.esc.datos.fija(); api.esc.pide(); } }
    }
    /* azar(): número en [0, 1); se puede pasar otra función para probar */
    function simula(azar) {
      azar = azar || Math.random;
      var D = datosPan(PANO.N, PANO.vacia), k = 0, v = 0, h = '', j;
      for (j = 0; j < NI; j++) {
        var hay = !PANO.vacia || azar() < 0.5, cel = hay ? Math.floor(azar() * PANO.N) : -1, si = cel === 0;
        if (si) k++; if (!hay) v++;
        h += '<span class="fil-pa__t' + (si ? ' si' : !hay ? ' vacia' : '') + '" style="--i:' + j + '"></span>';
      }
      tira.innerHTML = h;
      tira.setAttribute('aria-label', 'Simulación: te miraron ' + k + ' de ' + NI + ' veces');
      var g = mcd(k, NI), fr = k === 0 ? '0' : k === NI ? frac(NI, NI) + ' = 1' : frac(k, NI) + (g > 1 ? ' = ' + frac(k / g, NI / g) : '') + ' = ' + String(+(k / NI).toFixed(4));
      var esp = D.ed === 1 ? String(D.en) : (D.edec.exacto ? D.edec.s : '≈ ' + (NI * D.n / D.d).toFixed(2));
      est.className = 'fil-fr__estado fil-pa__est' + (k ? ' no' : ' ok');
      est.innerHTML = '<b>Te miraron <span class="fil-fr__res">' + k + '</span> de ' + NI + ' veces</b> (frecuencia ' + fr + ')' + (PANO.vacia ? '; la torre estuvo vacía ' + v + ' veces' : '') + '. Lo esperado era ' + esp + (esp === '1' ? ' vez' : ' veces') + '. Cada simulación da otro resultado; el preso nunca sabe cuál le tocó.';
      return { k: k, v: v };
    }
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-cel')) aplica(+b.getAttribute('data-cel'), PANO.vacia);
      else if (b.hasAttribute('data-vac')) aplica(PANO.N, b.getAttribute('data-vac') === '1');
      else if (b.hasAttribute('data-sim')) simula();
    });
    FIL.labs = FIL.labs || {};
    FIL.labs.panoptico = { aplica: aplica, simula: simula, estado: PANO, datos: datosPan };
    aplica(PANO.N, PANO.vacia);
  }

  /* ======================================================================
     Clasificadores del desarrollo
     ====================================================================== */
  var CATS_C = [{ id: 'estatus', nombre: 'Estatus legal', color: '#1565C0' }, { id: 'agencia', nombre: 'Agencia política', color: '#0F766E' }, { id: 'pertenencia', nombre: 'Pertenencia', color: '#7C3AED' }];
  var CATS_B = [{ id: 'comun', nombre: 'Bien común', color: '#0F766E' }, { id: 'personal', nombre: 'Proyecto personal', color: '#B45309' }];
  var CATS_P = [{ id: 'sobre', nombre: 'Poder sobre', color: '#B91C1C' }, { id: 'para', nombre: 'Poder para', color: '#1565C0' }, { id: 'con', nombre: 'Poder con', color: '#7C3AED' }];
  var CATS_F = FORMAS.map(function (f) { return { id: f.id, nombre: f.corto, color: f.color }; });

  FIL.pagina({
    area: 'FIL', color: '#0E7490',
    hero: { pregunta: '¿Quién decide cómo vivimos juntos?', deco: ['πόλις', 'πρᾶξις', 'πολίτης', 'κοινὸν συμφέρον', 'δῆμος', 'κράτος', '⚖', '?'] },
    secciones: [
      {
        id: 'praxis', nav: '1. Praxis', apr: 2, titulo: 'La praxis: actuar y transformar', color: '#B45309',
        bloques: [
          { t: 'intenta', tit: 'Antes de leer: ¿qué es lo político?', h: ['Responde por escrito, con tus palabras. Al final del tema vas a revisar tus respuestas.', '<b>1.</b> ¿Qué cosas de tu vida diaria decidieron otras personas? ¿Quiénes y cómo? <b>2.</b> ¿Hacer política es solo cosa de gobernantes, partidos y elecciones? <b>3.</b> Escribe una decisión que hayas tomado junto con otras personas (en tu grupo, tu familia o tu colonia) y explica cómo la tomaron.'] },
          { t: 'p', h: 'La <b>filosofía política</b> pregunta cómo vivir juntos: quién debe gobernar y para qué, con qué límites, y qué nos debemos unos a otros. En esta temática verás los cuatro conceptos que indica el programa: <b>praxis</b>, <b>ciudadanía</b>, <b>bien común</b> y <b>ejercicio del poder</b>.' },
          { t: 'h', h: 'Aristóteles: producir no es actuar' },
          { t: 'p', h: 'En el libro VI de la <i>Ética nicomáquea</i>, Aristóteles distingue dos maneras de intervenir en lo que puede ser de otro modo: la <b>producción</b> (<i>poíēsis</i>), que fabrica algo, y la <b>acción</b> (<i>prâxis</i>), que es el obrar mismo. La habilidad del arquitecto, por ejemplo, es un arte (<i>téchnē</i>): una disposición racional para producir (VI 4, 1140a6-10).' },
          { t: 'cita', txt: 'La producción y la acción son cosas distintas […]; por eso también la disposición racional para actuar es distinta de la disposición racional para producir, y ninguna contiene a la otra: ni la acción es producción ni la producción es acción.', autor: 'Aristóteles', obra: 'Ética nicomáquea', ref: 'VI 4, 1140a1-6', nota: 'Traducción propia a partir del texto griego de Bywater y de la versión inglesa de H. Rackham (Perseus): «οὔτε γὰρ ἡ πρᾶξις ποίησις οὔτε ἡ ποίησις πρᾶξίς ἐστιν». En español: Gredos.' },
          { t: 'cita', txt: 'Queda, pues, que [la prudencia] es una disposición verdadera, acompañada de razón, para actuar en lo que es bueno y malo para el ser humano. Porque el fin de la producción es otra cosa, distinta de ella; pero el de la acción no: obrar bien es en sí mismo el fin. Por eso pensamos que Pericles y los que son como él son prudentes, porque pueden ver lo que es bueno para ellos y para los seres humanos; y pensamos que así son quienes saben administrar una casa y quienes saben gobernar una ciudad.', autor: 'Aristóteles', obra: 'Ética nicomáquea', ref: 'VI 5, 1140b4-10', nota: 'Traducción propia del griego, cotejada con H. Rackham: «ἔστι γὰρ αὐτὴ ἡ εὐπραξία τέλος», «obrar bien (<i>eupraxía</i>) es en sí mismo el fin». La prudencia es la <i>phrónēsis</i>.' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '⚒', tit: 'Producción (<i>poíēsis</i>)', tag: 'el fin está fuera de la actividad', color: '#B45309', h: 'Su fin es una obra distinta de la actividad: la casa del arquitecto, la mesa del carpintero. La guía el <b>arte</b> o técnica (<i>téchnē</i>). Cuando la obra está hecha, la actividad termina.' },
            { ico: '⚖', tit: 'Acción (<i>prâxis</i>)', tag: 'el fin es obrar bien', color: '#0F766E', h: 'Su fin es la acción misma: obrar bien (<i>eupraxía</i>). La guía la <b>prudencia</b> (<i>phrónēsis</i>), que delibera sobre lo bueno y lo malo para el ser humano; Aristóteles pone el ejemplo de Pericles y de quienes saben gobernar.' }
          ] },
          { t: 'flip', intro: '<b>¿Producción o acción?</b> Piensa la respuesta y gira la tarjeta. Los casos son ejemplos para aplicar la distinción.', items: [
            { f: 'Construir una casa.', r: '<b>Producción</b>: su fin es la casa, una obra distinta de la actividad. Es el ejemplo de Aristóteles: el arte del arquitecto.', color: '#B45309' },
            { f: 'Decir la verdad a un amigo, aunque cueste.', r: '<b>Acción</b>: no fabrica ninguna obra aparte; su fin es obrar bien.', color: '#0F766E' },
            { f: 'Fabricar una silla.', r: '<b>Producción</b>: cuando la silla está hecha, la actividad termina.', color: '#B45309' },
            { f: 'Deliberar en asamblea qué hacer con el parque de la colonia.', r: '<b>Acción</b>: es decidir lo que es bueno para todos; para Aristóteles, tarea de la prudencia de quienes saben gobernar.', color: '#0F766E' }
          ] },
          { t: 'h', h: 'Marx: la praxis transforma el mundo' },
          { t: 'p', h: 'En 1845, Karl Marx escribió once breves <b>tesis sobre Feuerbach</b>, que Friedrich Engels publicó en 1888. En la primera, Marx reprocha a todo el materialismo anterior, incluido el de Ludwig Feuerbach, haber concebido la realidad solo como un objeto que se contempla, y no como «actividad humana sensible, praxis».' },
          { t: 'cita', txt: 'La cuestión de si al pensamiento humano le corresponde una verdad objetiva no es una cuestión teórica, sino práctica. En la práctica tiene que demostrar el ser humano la verdad, es decir, la realidad y el poder, el carácter terrenal de su pensamiento.', autor: 'Karl Marx', obra: 'Tesis sobre Feuerbach', ref: 'tesis 2', nota: 'Traducción propia del alemán (marxists.org): «keine Frage der Theorie, sondern eine praktische Frage».' },
          { t: 'cita', txt: 'Los filósofos solo han interpretado el mundo de distintas maneras; de lo que se trata es de transformarlo.', autor: 'Karl Marx', obra: 'Tesis sobre Feuerbach', ref: 'tesis 11', nota: 'Traducción propia del alemán: «Die Philosophen haben die Welt nur verschieden interpretiert; es kommt aber darauf an, sie zu verändern».' },
          { t: 'p', h: 'En México, el filósofo hispanomexicano Adolfo Sánchez Vázquez (Algeciras, 1915 – Ciudad de México, 2011) desarrolló esta idea en <i>La filosofía de la praxis</i> (1967). Llegó a México en 1939, exiliado tras la caída de la Segunda República Española; se doctoró en Filosofía en la UNAM, donde fue profesor emérito.' },
          { t: 'nota', k: 'dato', h: 'En la temática 1.3 viste que, para Hannah Arendt, la <b>acción</b> es la actividad que corresponde a la condición humana de la <b>pluralidad</b>. Aristóteles, Marx y Arendt coinciden en algo: la vida política no se reduce a fabricar cosas; es actuar con otros.' },
          { t: 'intenta', tit: 'Actividad: ¿producción o acción?', h: ['Escribe tres actividades de tu semana. Para cada una, explica si es producción (su fin es una obra distinta) o acción (su fin es obrar bien). ¿Alguna es las dos cosas?', 'Marx dice que los filósofos solo han interpretado el mundo. ¿Estás de acuerdo? Da un ejemplo de una idea que haya transformado algo en tu comunidad.'] }
        ]
      },
      {
        id: 'ciudadania', nav: '2. Ciudadanía', apr: 2, titulo: '¿Quién es ciudadano? La ciudadanía', color: '#1565C0',
        bloques: [
          { t: 'p', h: 'La palabra «política» viene del griego <i>pólis</i>, la ciudad-Estado, y «ciudadano» traduce <i>polítēs</i>. En el libro III de la <i>Política</i>, Aristóteles se pregunta quién es ciudadano. Primero advierte que no todos están de acuerdo: con frecuencia, quien sería ciudadano en una democracia no lo es en una oligarquía (III 1, 1275a3-5). Después descarta algunas respuestas: no es ciudadano quien vive en un lugar, porque los extranjeros residentes (los metecos) y los esclavos comparten el domicilio de los ciudadanos (1275a7-8).' },
          { t: 'cita', txt: 'Al ciudadano sin más, nada lo define mejor que participar en la función judicial y en el gobierno.', autor: 'Aristóteles', obra: 'Política', ref: 'III 1, 1275a22-23', nota: 'Traducción propia del griego de Ross, cotejada con H. Rackham (Perseus): «πολίτης δ᾽ ἁπλῶς οὐδενὶ τῶν ἄλλων ὁρίζεται μᾶλλον ἢ τῷ μετέχειν κρίσεως καὶ ἀρχῆς». En español: Gredos, la edición que recomienda el programa.' },
          { t: 'p', h: 'Aristóteles concluye que es ciudadano de una ciudad quien tiene la facultad de participar en el gobierno deliberativo o judicial de esa ciudad, y que la ciudad es el conjunto de esas personas, suficiente para tener una vida autosuficiente (1275b18-21).' },
          { t: 'nota', k: 'ojo', h: 'En la ciudad de Aristóteles no eran ciudadanos los esclavos ni los extranjeros residentes. Tampoco las mujeres: el modelo clásico separaba la esfera pública, la de los ciudadanos varones que deliberan sobre el bien común, de la casa, a la que relegaba a las mujeres (SEP, «Citizenship»).' },
          { t: 'h', h: 'Tres dimensiones de la ciudadanía' },
          { t: 'p', h: 'La <i>Stanford Encyclopedia of Philosophy</i> (SEP, «Citizenship», de Dominique Leydet) distingue tres dimensiones del concepto:' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '§', tit: 'Estatus legal', tag: 'tener derechos', color: '#1565C0', h: 'Ser ciudadano es tener un estatus jurídico, con derechos civiles, políticos y sociales. Es la protección de la ley, que no exige necesariamente participar en ella.' },
            { ico: '✋', tit: 'Agencia política', tag: 'participar', color: '#0F766E', h: 'Ciudadano es quien participa activamente en las instituciones políticas de su sociedad.' },
            { ico: '◎', tit: 'Pertenencia', tag: 'identidad', color: '#7C3AED', h: 'La ciudadanía es la pertenencia a una comunidad política, que da a las personas una fuente de identidad.' }
          ] },
          { t: 'tabla', cab: ['Modelo', 'Qué subraya', 'Antecedentes', 'Imagen del ciudadano'], filas: [
            ['Republicano', 'La agencia política: el autogobierno cívico', 'Aristóteles, Tácito, Cicerón, Maquiavelo, Harrington, Rousseau', 'Quien gobierna y es gobernado por turnos; para Rousseau, coautor de las leyes mediante la voluntad general'],
            ['Liberal', 'El estatus legal: la protección de la ley', 'El Imperio romano; la tradición liberal desde el siglo XVII', 'Quien goza de derechos; para Michael Walzer, una identidad «importante, pero ocasional»']
          ], pie: 'Resumen a partir de SEP, «Citizenship», §1.' },
          { t: 'h', h: 'La crítica feminista y los derechos de las mujeres' },
          { t: 'p', h: 'Desde los años setenta, la crítica feminista señaló que esa separación rígida entre lo público y lo privado excluyó a las mujeres. Para Susan Moller Okin, la separación misma fue «el resultado de decisiones políticas tomadas en la esfera pública» (1992, p. 60). Carole Pateman mostró que algunos «problemas personales» tienen un alcance mayor y solo pueden resolverse colectivamente, con acción política (1989, p. 131). Por eso, concluye la SEP, los límites entre lo público y lo privado deben verse como una construcción social que puede cambiar y discutirse.' },
          { t: 'p', h: 'En 1791, en plena Revolución francesa, Olympe de Gouges (Marie Gouze; Montauban, 1748 – París, 1793) respondió a la <i>Declaración de los derechos del hombre y del ciudadano</i> de 1789 con una <i>Declaración de los derechos de la mujer y de la ciudadana</i>. Fue guillotinada el 3 de noviembre de 1793.' },
          { t: 'cita', txt: 'La mujer nace libre y permanece igual al hombre en derechos. Las distinciones sociales solo pueden fundarse en la utilidad común.', autor: 'Olympe de Gouges', obra: 'Declaración de los derechos de la mujer y de la ciudadana', ref: 'art. I (1791)', nota: 'Traducción propia del francés (Wikisource): «La Femme naît libre et demeure égale à l’homme en droits. Les distinctions sociales ne peuvent être fondées que sur l’utilité commune».' },
          { t: 'cita', txt: '[…] la mujer tiene el derecho de subir al cadalso; debe tener igualmente el de subir a la tribuna […]', autor: 'Olympe de Gouges', obra: 'Declaración de los derechos de la mujer y de la ciudadana', ref: 'art. X', nota: '«…la femme a le droit de monter sur l’échafaud ; elle doit avoir également celui de monter à la Tribune…». Si la mujer puede ser condenada por sus opiniones, también debe poder expresarlas en público.' },
          { t: 'linea', items: [
            { a: '1791', tit: 'Olympe de Gouges', h: 'Publica la <i>Declaración de los derechos de la mujer y de la ciudadana</i>.', color: '#7C3AED' },
            { a: '1922', tit: 'Yucatán', h: 'El estado reconoce a las mujeres el voto municipal y estatal.', color: '#0F766E' },
            { a: '1947', tit: 'Voto municipal', h: 'El 17 de febrero se publica la reforma del artículo 115 de la Constitución: las mujeres pueden votar, pero solo en las elecciones municipales.', color: '#B45309' },
            { a: '1953', tit: 'Ciudadanía de las mujeres', h: 'El 17 de octubre se publica en el <i>Diario Oficial de la Federación</i> la reforma del artículo 34 de la Constitución.', color: '#1565C0' },
            { a: '1955', tit: 'Primer voto federal', h: 'El 3 de julio, las mujeres mexicanas votan por primera vez en una elección federal.', color: '#B91C1C', tag: 'Wikipedia, «Sufragio femenino en México»' }
          ] },
          { t: 'h', h: 'Kant: atreverse a pensar en público' },
          { t: 'p', h: 'En diciembre de 1784, Immanuel Kant publicó en la revista <i>Berlinische Monatsschrift</i> su «Respuesta a la pregunta: ¿qué es la Ilustración?», uno de los textos que recomendaba la edición anterior del programa. Empieza así:' },
          { t: 'cita', txt: 'La Ilustración es la salida del ser humano de su minoría de edad, de la cual él mismo es culpable. La minoría de edad es la incapacidad de servirse de su propio entendimiento sin la guía de otro. Uno mismo es culpable de esta minoría de edad cuando su causa no está en la falta de entendimiento, sino en la falta de decisión y de valor para servirse de él sin la guía de otro. <i>¡Sapere aude!</i> ¡Ten valor para servirte de tu propio entendimiento!: este es, pues, el lema de la Ilustración.', autor: 'Immanuel Kant', obra: '¿Qué es la Ilustración?', ref: '1784, p. 481', nota: 'Traducción propia del alemán (Wikisource): «Habe Muth dich deines eigenen Verstandes zu bedienen!». <i>Sapere aude</i> («atrévete a saber») viene de Horacio, <i>Epístolas</i> I, 2, 40. En español: en <i>Filosofía de la historia</i> (FCE), como lo citaba la edición anterior del programa.' },
          { t: 'p', h: 'Para Kant, la Ilustración solo necesita libertad: la de hacer <b>uso público</b> de la razón. Pero de todas partes se oye «¡no razonen!»: el oficial dice «¡no razonen, hagan ejercicio!»; el consejero de finanzas, «¡no razonen, paguen!»; el clérigo, «¡no razonen, crean!». Solo un señor en el mundo dice: «¡razonen cuanto quieran y sobre lo que quieran, pero obedezcan!» (p. 484). Kant llama a su época «el siglo de Federico», el rey de Prusia (p. 491).' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '📢', tit: 'Uso público de la razón', tag: 'siempre libre', color: '#1565C0', h: 'Es el que alguien hace de su razón «como docto ante todo el público de lectores». Debe ser siempre libre: solo él puede traer la Ilustración entre los seres humanos (pp. 484-485).' },
            { ico: '🏛', tit: 'Uso privado de la razón', tag: 'puede limitarse', color: '#B45309', h: 'Es el que alguien hace en un puesto o cargo civil que se le ha confiado. Puede limitarse mucho sin estorbar la Ilustración. Ejemplo de Kant: un oficial debe obedecer una orden de servicio, pero no se le puede impedir que, como docto, publique sus observaciones sobre los errores del servicio militar (pp. 485-486).' }
          ] },
          { t: 'h', h: 'La ciudadanía en México' },
          { t: 'cita', txt: 'Son ciudadanos de la República los varones y mujeres que, teniendo la calidad de mexicanos, reúnan, además, los siguientes requisitos: I. Haber cumplido 18 años, y II. Tener un modo honesto de vivir.', autor: 'Constitución Política de los Estados Unidos Mexicanos', obra: '', ref: 'art. 34', nota: 'Texto vigente según la versión de la Cámara de Diputados (última reforma publicada en el DOF el 7 de octubre de 2026). El artículo se reformó el 17 de octubre de 1953 y el 22 de diciembre de 1969.' },
          { t: 'p', h: 'El artículo 35 enumera los derechos de la ciudadanía: votar en las elecciones; poder ser votada en condiciones de paridad; asociarse para tomar parte en los asuntos políticos del país; tomar las armas para defender la República; ejercer el derecho de petición; poder ser nombrada para un empleo del servicio público; iniciar leyes; votar en las consultas populares y participar en los procesos de revocación de mandato.' },
          { t: 'h', h: 'Villoro: ciudadanía en un Estado plural' },
          { t: 'p', h: 'Luis Villoro, a quien conociste en la temática 1.5, escribió <i>Estado plural, pluralidad de culturas</i> (1998), otro libro que recomendaba la edición anterior del programa. Propone pasar del Estado homogéneo a un Estado plural, basado en la «aceptación de una diversidad en la unidad», y advierte que su mayor peligro es «el conflicto entre los grupos diferentes que lo componen» (p. 69). Para él, «la equidad es el signo de la justicia» (p. 71).' },
          { t: 'cita', txt: 'Ser sujeto pleno es ser autónomo. El “problema” indígena solo tiene una solución definitiva: el reconocimiento de la autonomía de los pueblos indios.', autor: 'Luis Villoro', obra: 'Estado plural, pluralidad de culturas', ref: 'p. 93', nota: 'Citado por Eduardo Matos Moctezuma en su reseña de la edición de 2012 (<i>Estudios de Cultura Náhuatl</i> 45, 2013); las páginas son las de esa edición. La primera edición es de Paidós y la UNAM (1998).' },
          { t: 'cita', txt: 'Ciudadanía y autonomía no son términos contradictorios.', autor: 'Luis Villoro', obra: 'Estado plural, pluralidad de culturas', ref: 'p. 127', nota: 'Citado por Matos Moctezuma (2013).' },
          { t: 'clasifica', tit: 'Laboratorio: ¿qué dimensión de la ciudadanía?', h: 'Aplica las tres dimensiones de la SEP. Elige una opción en cada tarjeta y lee la explicación.', cats: CATS_C, items: [
            { txt: '«Aunque no vote, la ley me protege: si me detienen, tengo derecho a un juicio.»', cat: 'estatus', por: 'Es la protección de la ley: el estatus legal, que no exige participar.' },
            { txt: 'Una estudiante propone en la asamblea de su colonia cómo usar un presupuesto vecinal.', cat: 'agencia', por: 'Participa activamente en una institución política: agencia política.' },
            { txt: '«Cuando escucho el himno nacional me siento parte de este país.»', cat: 'pertenencia', por: 'Es la pertenencia a una comunidad política como fuente de identidad.' },
            { txt: 'Al cumplir 18 años, una persona mexicana con un modo honesto de vivir es ciudadana.', cat: 'estatus', por: 'Es el estatus legal que fija el artículo 34 de la Constitución.' },
            { txt: 'Un grupo de vecinos reúne firmas y presenta una iniciativa ciudadana de ley ante el Congreso.', cat: 'agencia', por: 'Iniciar leyes es un derecho (art. 35); aquí se ejerce participando: agencia política.' },
            { txt: 'Una comunidad indígena se reconoce como pueblo, con su lengua y sus fiestas, y también como parte de México.', cat: 'pertenencia', por: 'Es identidad y pertenencia; Villoro diría que ciudadanía y autonomía no se contradicen.' }
          ] },
          { t: 'intenta', tit: 'Actividad: ¿qué ciudadanía ejerces?', h: ['De las tres dimensiones, ¿cuál ejerces más y cuál menos? Da un ejemplo de cada una.', 'Lee otra vez el artículo X de Olympe de Gouges. ¿Por qué crees que relaciona el cadalso con la tribuna? ¿Qué te dice eso sobre la situación de las mujeres en 1791?'] }
        ]
      },
      {
        id: 'bien', nav: '3. Bien común', apr: 2, titulo: 'El bien común: ¿para quién se gobierna?', color: '#0F766E',
        bloques: [
          { t: 'p', h: 'Para Aristóteles, la pregunta decisiva no es solo <b>quién</b> gobierna, sino <b>para quién</b>. En el libro III de la <i>Política</i> clasifica las constituciones con dos criterios: cuántos gobiernan (uno, pocos o muchos) y a favor de quién (del interés común o del interés propio de los gobernantes).' },
          { t: 'cita', txt: 'Es evidente, pues, que todas las constituciones que buscan el interés común son rectas, según lo justo sin más; y que todas las que buscan solo el interés de los gobernantes son defectuosas y desviaciones de las rectas, porque son despóticas, y la ciudad es una comunidad de personas libres.', autor: 'Aristóteles', obra: 'Política', ref: 'III 6, 1279a17-21', nota: 'Traducción propia del griego de Ross, cotejada con H. Rackham: «ἡ δὲ πόλις κοινωνία τῶν ἐλευθέρων ἐστίν», «la ciudad es una comunidad de personas libres».' },
          { t: 'fig', cfg: { id: 'constituciones', titulo: 'Las seis constituciones (Política III 7)', desc: 'Según gobiernen uno, pocos o muchos, y según lo hagan en interés común o en su propio interés: realeza, aristocracia y politeia (rectas); tiranía, oligarquía y democracia (desviaciones).', items: FORMAS, svg: svgConst, escena: escenaConst, alSeleccionar: selConst,
            vista: { yaw: 0, pitch: 0.62, dist: 8.6, distMovil: 8.6, pitchMovil: 1.1, objetivoMovil: [0, 0, 0.5], autoGiro: 0, objetivo: [0, 0.2, 0.15], aspecto: 0.56, aspectoMovil: 1.25 }, pie: 'Fuente: Aristóteles, <i>Política</i> III 7, 1279a22-b10 (trad. H. Rackham). Cada ciudad del modelo tiene 10 ciudadanos; los números 1, 3 y 7 son ilustrativos, no de Aristóteles. En color, quienes gobiernan; la zona sombreada (2D) o el anillo y los discos (3D) indican a quiénes beneficia.' } },
          { t: 'lab', tit: 'Laboratorio: ¿quién gobierna y para quién?', h: 'Responde las dos preguntas y la figura marcará la constitución que resulta. Después pon a prueba, como Aristóteles, si lo que cuenta es el número o la riqueza.', init: labConst },
          { t: 'tabla', cab: ['Gobiernan', 'Rectas: interés común', 'Desviaciones: interés propio'], filas: [
            ['Uno', 'Realeza (<i>basileía</i>)', 'Tiranía: en interés del monarca'],
            ['Pocos', 'Aristocracia (<i>aristokratía</i>)', 'Oligarquía: en interés de los ricos'],
            ['Muchos', '<i>Politeía</i>, el nombre común a todas las constituciones', 'Democracia: en interés de los pobres']
          ], pie: 'Aristóteles, <i>Política</i> III 7, 1279a32-b10. Rackham traduce <i>politeía</i> como «constitutional government».' },
          { t: 'nota', k: 'dato', h: 'Aristóteles corrige enseguida su criterio: que gobiernen pocos o muchos es accidental, porque en todas partes los ricos son pocos y los pobres muchos. Lo que de verdad distingue a la oligarquía de la democracia es <b>la riqueza y la pobreza</b>: donde gobiernan por su riqueza, sean pocos o muchos, hay oligarquía; donde gobiernan los pobres, democracia (III 8, 1279b34-1280a3).' },
          { t: 'nota', k: 'ojo', h: 'Ojo con las palabras: para Aristóteles, la «democracia» es una de las desviaciones. Hoy usamos la palabra en otro sentido; por ejemplo, el artículo 40 de la Constitución dice que es voluntad del pueblo mexicano constituirse en una república «representativa, democrática, laica y federal».' },
          { t: 'h', h: 'Rousseau: la voluntad general' },
          { t: 'p', h: 'Jean-Jacques Rousseau (1712-1778), nacido en Ginebra, publicó <i>El contrato social</i> en 1762. En el libro II se pregunta si la voluntad general puede equivocarse:' },
          { t: 'cita', txt: 'La voluntad general siempre es recta y tiende siempre a la utilidad pública; pero de ahí no se sigue que las deliberaciones del pueblo tengan siempre la misma rectitud. […] Nunca se corrompe al pueblo, pero a menudo se le engaña. […] Con frecuencia hay mucha diferencia entre la voluntad de todos y la voluntad general: esta solo mira al interés común; aquella mira al interés privado y no es más que una suma de voluntades particulares.', autor: 'Jean-Jacques Rousseau', obra: 'El contrato social', ref: 'libro II, cap. 3', nota: 'Traducción propia del francés (edición de Rey, 1762; Wikisource): «celle-ci ne regarde qu’à l’intérêt commun, l’autre regarde à l’intérêt privé, &amp; n’est qu’une somme de volontés particulieres».' },
          { t: 'p', h: 'La Constitución mexicana recoge la idea de que el poder viene del pueblo y es para su beneficio:' },
          { t: 'cita', txt: 'La soberanía nacional reside esencial y originariamente en el pueblo. Todo poder público dimana del pueblo y se instituye para beneficio de éste. El pueblo tiene en todo tiempo el inalienable derecho de alterar o modificar la forma de su gobierno.', autor: 'Constitución Política de los Estados Unidos Mexicanos', obra: '', ref: 'art. 39', nota: 'Texto original de 1917 (DOF, 5 de febrero de 1917), que sigue vigente.' },
          { t: 'h', h: '¿Qué es hoy el bien común?' },
          { t: 'p', h: 'Según la SEP («The Common Good», de Waheed Hussain), el bien común son las instalaciones —materiales, culturales o institucionales— que los miembros de una comunidad proporcionan a todos para cumplir una obligación que tienen entre sí: cuidar ciertos intereses que comparten. Algunos ejemplos que da: el sistema de caminos, los parques públicos, la policía y la seguridad pública, los tribunales, las escuelas públicas, los museos, el transporte público, libertades civiles como la de expresión y la de asociación, el sistema de propiedad, el aire y el agua limpios y la defensa nacional.' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '◎', tit: 'Concepción comunitaria', tag: 'intereses como ciudadanos', color: '#0F766E', h: 'Los intereses comunes son los que tenemos <b>como ciudadanos</b>, y van antes que los de cada quien como individuo privado. Al deliberar sobre las leyes, pide dejar a un lado los intereses privados y los de cada grupo. Ejemplo de la SEP: al reformar las reglas del comercio, pensar en la seguridad nacional o en una economía productiva, no en lo que conviene a la propia profesión.' },
            { ico: '⚖', tit: 'Concepción distributiva', tag: 'intereses de cada grupo', color: '#B45309', h: 'Parte de que los ciudadanos pertenecen a grupos con intereses distintos, en parte en competencia. Un principio de distribución dice cómo deben atenderse. Ejemplo de la SEP: definir el bien común con el principio de diferencia de John Rawls, que acepta solo las desigualdades que mejoren las perspectivas del grupo menos aventajado.' }
          ] },
          { t: 'clasifica', tit: 'Laboratorio: ¿bien común o proyecto personal?', h: 'La SEP distingue la vida pública, el esfuerzo compartido por mantener instalaciones para todos, de la vida privada, en la que cada quien persigue sus propios proyectos. Clasifica cada caso.', cats: CATS_B, items: [
            { txt: 'El parque de la colonia.', cat: 'comun', por: 'Los parques públicos son uno de los ejemplos de la SEP.' },
            { txt: 'Ahorrar para tu viaje de fin de curso.', cat: 'personal', por: 'Es un proyecto propio, legítimo, pero no una instalación para todos.' },
            { txt: 'El transporte público.', cat: 'comun', por: 'Es otro de los ejemplos de la SEP.' },
            { txt: 'La libertad de expresión.', cat: 'comun', por: 'Las libertades civiles son instalaciones institucionales del bien común, según la SEP.' },
            { txt: 'Tu colección de música.', cat: 'personal', por: 'Es un proyecto personal.' },
            { txt: 'El agua limpia del río que abastece a la ciudad.', cat: 'comun', por: 'El aire y el agua limpios son ejemplos de la SEP.' }
          ] },
          { t: 'intenta', tit: 'Actividad: el bien común en tu plantel', h: ['Haz una lista de cinco bienes comunes de tu plantel. ¿Quién los mantiene? ¿Qué pasaría si cada quien buscara solo su propio interés?', 'Rousseau distingue la voluntad de todos de la voluntad general. Describe una votación en la que la suma de los intereses particulares no coincida con el interés común.'] }
        ]
      },
      {
        id: 'poder', nav: '4. Poder', apr: 2, titulo: 'El ejercicio del poder', color: '#6D28D9',
        bloques: [
          { t: 'h', h: 'Weber: el Estado y la dominación legítima' },
          { t: 'p', h: 'Max Weber (1864-1920) dio el 28 de enero de 1919, en Múnich, la conferencia «La política como vocación» (<i>Politik als Beruf</i>), que se publicó muy ampliada en julio de ese año. Allí entiende la política como «la dirección o la influencia sobre la dirección de una asociación política; hoy, por lo tanto, de un Estado» (p. 3), y define el Estado por un medio que le es específico, la violencia física:' },
          { t: 'cita', txt: 'Estado es aquella comunidad humana que, dentro de un territorio determinado —el «territorio» es un rasgo distintivo—, reclama para sí (con éxito) el monopolio de la violencia física legítima.', autor: 'Max Weber', obra: 'La política como vocación', ref: '1919, p. 4', nota: 'Traducción propia del alemán (Duncker &amp; Humblot, 1919; Deutsches Textarchiv): «Staat ist diejenige menschliche Gemeinschaft, welche innerhalb eines bestimmten Gebietes […] das Monopol legitimer physischer Gewaltsamkeit für sich (mit Erfolg) beansprucht».' },
          { t: 'p', h: 'Para que el Estado exista, dice Weber, los dominados tienen que someterse a la autoridad que reclaman quienes dominan. ¿Por qué lo hacen? Hay, en principio, tres justificaciones internas, tres fundamentos de la legitimidad de una dominación (pp. 5-6):' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '⌛', tit: 'Tradicional', tag: 'la costumbre', color: '#B45309', h: 'La autoridad del «eterno ayer»: la costumbre consagrada por una validez inmemorial y por el hábito de respetarla. Así dominaban el patriarca y el príncipe patrimonial de viejo cuño.' },
            { ico: '✦', tit: 'Carismática', tag: 'el don personal', color: '#7C3AED', h: 'La autoridad del don de gracia personal y extraordinario (carisma): la entrega y la confianza en las revelaciones, el heroísmo u otras cualidades de jefe de una persona. Así dominan el profeta o, en la política, el príncipe guerrero elegido, el gobernante plebiscitario, el gran demagogo y el jefe de un partido político.' },
            { ico: '§', tit: 'Legal', tag: 'las reglas', color: '#1565C0', h: 'La dominación en virtud de la «legalidad»: la creencia en la validez de los estatutos legales y en la competencia fundada en reglas creadas racionalmente. Así domina el moderno «servidor del Estado».' }
          ] },
          { t: 'nota', k: 'tip', h: 'Al final de la conferencia, Weber dice que tres cualidades son decisivas para quien hace política: <b>pasión</b>, <b>sentido de responsabilidad</b> y <b>mesura</b> (p. 49). Y concluye: «La política significa perforar lenta y vigorosamente tablas duras, con pasión y mesura a la vez» (p. 66).' },
          { t: 'h', h: 'Tres maneras de entender el poder' },
          { t: 'p', h: 'La SEP («Feminist Perspectives on Power», de Amy Allen) distingue tres maneras de entender el poder:' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '⬇', tit: 'Poder sobre', tag: 'dominar a otros', color: '#B91C1C', h: 'Weber: el poder es «la probabilidad de que un actor, dentro de una relación social, esté en posición de imponer su propia voluntad a pesar de la resistencia». Robert Dahl (1957): A tiene poder sobre B en la medida en que puede lograr que B haga algo que de otro modo no haría.' },
            { ico: '➚', tit: 'Poder para', tag: 'ser capaz de', color: '#1565C0', h: 'El poder como capacidad. Hanna Pitkin recuerda que la palabra se relaciona con el francés <i>pouvoir</i> y el latín <i>potere</i>: ser capaz. Para Hannah Arendt, el poder es «la capacidad humana no solo de actuar, sino de actuar concertadamente» (1970, p. 44).' },
            { ico: '⇄', tit: 'Poder con', tag: 'juntos', color: '#7C3AED', h: 'Mary Parker Follett (1942) distinguió el poder sobre del poder con: una capacidad colectiva que depende de relaciones de reciprocidad entre los miembros de un grupo.' }
          ] },
          { t: 'h', h: 'Arendt: el poder no es violencia' },
          { t: 'p', h: 'Para Hannah Arendt (1906-1975), el poder es la capacidad de actuar concertadamente con un propósito público y político. Se distingue de la <b>fortaleza</b> (<i>strength</i>), porque no es propiedad de un individuo, sino de una pluralidad de personas que se unen; de la <b>fuerza</b> (<i>force</i>), porque no es un fenómeno natural, sino una creación humana; y de la <b>violencia</b>, porque no se basa en la coerción, sino en el consentimiento y la persuasión racional (SEP, «Hannah Arendt», §4.6).' },
          { t: 'cita', txt: 'El poder humano corresponde, ante todo, a la condición de la pluralidad.', autor: 'Hannah Arendt', obra: 'La condición humana', ref: 'p. 201', nota: 'Traducción propia del inglés citado en SEP, «Hannah Arendt», §4.6: «human power corresponds to the condition of plurality to begin with».' },
          { t: 'h', h: 'Foucault: vigilar y castigar' },
          { t: 'p', h: 'Michel Foucault (1926-1984) publicó <i>Vigilar y castigar</i> en 1975. Estudia cómo se pasó de torturar o matar a los criminales a encarcelarlos de un modo más «suave». Reconoce que hubo una reforma ilustrada, pero subraya que también fue un medio de control más eficaz: «castigar menos, quizá; pero, sin duda, castigar mejor». Y el nuevo modo de castigar se volvió modelo para toda la sociedad: fábricas, hospitales y escuelas (SEP, «Michel Foucault», §3.4).' },
          { t: 'tarjetas', cols: 3, items: [
            { ico: '👁', tit: 'Observación jerárquica', tag: 'mirar', color: '#0369A1', h: 'Se puede controlar a las personas con solo observarlas. Un sistema perfecto permitiría a un guardia verlo todo; como no suele ser posible, hacen falta «relevos» de observadores, ordenados en jerarquía.' },
            { ico: '📏', tit: 'Juicio normalizador', tag: 'corregir', color: '#B45309', h: 'El poder disciplinario se ocupa de lo que las personas no hacen: de no alcanzar una norma. Su meta no es la venganza, sino corregir para que se viva según las normas de la sociedad.' },
            { ico: '📝', tit: 'El examen', tag: 'saber y poder', color: '#7C3AED', h: 'Une la observación y el juicio normalizador: en la escuela o en el hospital, dice la verdad sobre quien se examina y a la vez controla su conducta. Es un ejemplo de lo que Foucault llama <b>poder-saber</b>.' }
          ] },
          { t: 'p', h: 'El modelo arquitectónico de este poder es el <b>panóptico</b>, que el filósofo inglés Jeremy Bentham describió en <i>Panopticon, or The Inspection House</i> (1791), a partir de unas cartas escritas en 1786 y 1787:' },
          { t: 'cita', txt: 'El edificio, circular. Los presos, en sus celdas, ocupan la circunferencia; los vigilantes, el centro. Con persianas y otros artificios, los inspectores quedan ocultos a la mirada de los presos: de ahí el sentimiento de una especie de omnipresencia invisible. Todo el circuito puede revisarse con poco o, si hace falta, sin ningún cambio de lugar.', autor: 'Jeremy Bentham', obra: 'Panopticon, or The Inspection House', ref: '1791', nota: 'Traducción propia del inglés citado en Wikipedia («Panopticon»). Bentham pensaba que el diseño servía también para fábricas, manicomios, hospitales y escuelas; en vida no logró construir ninguno.' },
          { t: 'fig', cfg: { id: 'panoptico', titulo: 'El panóptico de Bentham', desc: 'Un edificio circular: las celdas en la circunferencia y, en el centro, una torre con persianas desde la que se puede ver cada celda sin ser visto.', items: PAN, svg: svgPanoptico, escena: escenaPanoptico, alSeleccionar: selPan,
            vista: { yaw: 1.17, pitch: 0.6, dist: 7.0, distMovil: 7.4, pitchMovil: 0.8, objetivoMovil: [0, 0.25, 0], autoGiro: 0, objetivo: [0, 0.6, 0], aspecto: 0.6, aspectoMovil: 1.0 }, pie: 'Fuentes: J. Bentham, <i>Panopticon</i> (1791), citado en Wikipedia; M. Foucault, <i>Vigilar y castigar</i> (1975), según SEP, «Michel Foucault». La figura es un esquema, no el plano de Bentham. En 2D y en 3D, la mirada recorre las celdas una por una; la celda roja es la tuya.' } },
          { t: 'lab', tit: 'Laboratorio: ¿te están mirando?', h: 'Calcula la probabilidad de que, en un instante, el vigilante te esté mirando a ti. Cambia el número de celdas y si la torre puede quedarse vacía; después simula 40 instantes.', init: labPanoptico },
          { t: 'nota', k: 'tip', h: 'La lección de Foucault: los vigilantes no miran de hecho a cada preso todo el tiempo; lo importante es que <b>podrían hacerlo en cualquier momento</b>. Como el preso nunca sabe si lo observan, se comporta como si siempre lo vieran. Por eso el control funciona más por la posibilidad de ser vigilado que por la vigilancia real. El principio sirve para cualquier sistema disciplinario —una fábrica, un hospital, una escuela— y se ha extendido en la sociedad moderna, aunque Bentham nunca logró construir su panóptico (SEP, «Michel Foucault»).' },
          { t: 'h', h: 'Echeverría: lo político y la política' },
          { t: 'p', h: 'El filósofo Bolívar Echeverría (Riobamba, Ecuador, 1941 – Ciudad de México, 2010), profesor emérito de la Facultad de Filosofía y Letras de la UNAM, escribió «Lo político en la política», texto que recomendaba la edición anterior del programa. Empieza con una crítica:' },
          { t: 'cita', txt: 'Nada obstaculiza con mayor fuerza la descripción de la figura particular que presenta la cultura política de una realidad social histórico concreta que la suposición, defendida obstinadamente por el discurso moderno dominante, de que la puesta en práctica de lo político pertenece en calidad de monopolio al ejercicio de “la política”.', autor: 'Bolívar Echeverría', obra: 'Lo político en la política', ref: 'Theoria 4, 1997, p. 11', nota: 'Exposición en el Centro de Estudos Sociais de la Universidade de Coimbra (julio de 1996). También está en <i>Valor de uso y utopía</i> (Siglo XXI, 1998), donde lo ubicaba la edición anterior del programa.' },
          { t: 'cita', txt: 'Lo político, es decir, la capacidad de decidir sobre los asuntos de la vida en sociedad, de fundar y alterar la legalidad que rige la convivencia humana, de tener a la socialidad de la vida humana como una sustancia a la que se le puede dar forma.', autor: 'Bolívar Echeverría', obra: 'Lo político en la política', ref: 'p. 11', nota: 'Echeverría parte de Aristóteles: lo político es la diferencia específica que distingue al ser humano de los animales.' },
          { t: 'tarjetas', cols: 2, items: [
            { ico: '✺', tit: 'Lo político', tag: 'decidir la vida en común', color: '#0E7490', h: 'Se actualiza sobre todo en los momentos extraordinarios: la fundación de una sociedad, la guerra, la revolución. Pero también está en la vida cotidiana, de dos maneras: <b>real</b>, como actividad especialmente política, e <b>imaginaria</b>, en experiencias como el juego, la fiesta y el arte, que rompen la rutina (pp. 11-12).' },
            { ico: '🏛', tit: '«La política»', tag: 'la del Estado', color: '#6D28D9', h: 'Echeverría llama <b>política pura</b> al conjunto de actividades propias de la «clase política», centradas en el estrato más alto de la institucionalidad social: el Estado (p. 12). Su epígrafe es la definición de Weber: la dirección de una asociación política, «hoy, por lo tanto, de un Estado».' }
          ] },
          { t: 'clasifica', tit: 'Laboratorio: ¿poder sobre, poder para o poder con?', h: 'Aplica las tres maneras de entender el poder. Los casos son ejemplos para practicar.', cats: CATS_P, items: [
            { txt: 'Un jefe amenaza con despedir a quien no se quede horas extra sin pago.', cat: 'sobre', por: 'A logra que B haga algo que de otro modo no haría (Dahl): poder sobre.' },
            { txt: 'Aprender a leer y escribir te permite informarte por tu cuenta.', cat: 'para', por: 'Es una capacidad, ser capaz de hacer algo: poder para.' },
            { txt: 'Las vecinas forman una cooperativa en la que todas deciden y todas ganan.', cat: 'con', por: 'Es una capacidad colectiva basada en relaciones de reciprocidad (Follett): poder con.' },
            { txt: 'Un grupo de estudiantes se organiza y logra que se arregle el alumbrado del plantel.', cat: 'para', por: 'Es la capacidad de actuar concertadamente, como dice Arendt: la SEP la cuenta como poder para.' },
            { txt: 'Un guardia obliga a los presos a obedecer bajo amenaza de castigo.', cat: 'sobre', por: 'Impone su voluntad a pesar de la resistencia (Weber): poder sobre.' },
            { txt: 'En un equipo, cada integrante aporta lo que sabe y todos aprenden de todos.', cat: 'con', por: 'Es un poder que crece con la reciprocidad: poder con.' }
          ] },
          { t: 'nota', k: 'ojo', h: 'Une el tema: la <b>praxis</b> nos recuerda que actuar con otros es transformar; la <b>ciudadanía</b>, quién puede participar; el <b>bien común</b>, para quién se gobierna; y el <b>poder</b>, cómo se obedece, se resiste o se actúa en conjunto. Y Echeverría añade que lo político no es un monopolio de los políticos.' },
          { t: 'intenta', tit: 'Actividad final: Inténtalo tú mismo', h: ['Vuelve a tus respuestas del inicio. ¿Cambió tu idea de lo que es hacer política? Explica qué autor te hizo pensar más y por qué.', 'En equipo, elijan un problema de su plantel o de su colonia. Analícenlo con al menos dos conceptos de esta temática (praxis, ciudadanía, bien común o poder) y propongan una acción concreta.'] }
        ]
      }
    ],
    ejercicios: {
      intro: 'Resuelve y usa «Comprobar». Si te equivocas, abre la explicación paso a paso.',
      items: [
        { t: 'opcion', tema: 'Aristóteles', q: 'Según Aristóteles, ¿qué distingue la acción (<i>prâxis</i>) de la producción (<i>poíēsis</i>)?', ops: ['La acción usa herramientas y la producción no', 'El fin de la producción es una obra distinta de ella; el fin de la acción es obrar bien', 'La producción es propia de los sabios y la acción de los esclavos', 'No hay diferencia: son dos nombres de lo mismo'], ok: 1,
          porOps: ['No es ese el criterio: el arquitecto produce, y lo que importa es dónde está el fin.', 'Correcto: «el fin de la producción es otra cosa, distinta de ella; pero el de la acción no: obrar bien es en sí mismo el fin» (VI 5, 1140b6-7).', 'Aristóteles no las distingue así.', 'Al contrario: «ni la acción es producción ni la producción es acción» (VI 4, 1140a5-6).'],
          pasos: [['Recuerda el ejemplo:', 'el arquitecto produce una casa; la casa es distinta de la actividad.'], ['Compara:', 'en la acción, el fin es la acción misma: obrar bien (<i>eupraxía</i>).'], ['Concluye:', 'la diferencia está en dónde está el fin.']] },
        { t: 'opcion', tema: 'Ciudadanía', q: 'Para Aristóteles, ¿qué define mejor al ciudadano «sin más»?', ops: ['Vivir en la ciudad', 'Tener muchas propiedades', 'Participar en la función judicial y en el gobierno', 'Saber leer y escribir'], ok: 2,
          porOps: ['No basta: los extranjeros residentes y los esclavos también viven ahí (1275a7-8).', 'No es su definición de ciudadano; la propiedad define, en cambio, a la oligarquía.', 'Correcto: «nada lo define mejor que participar en la función judicial y en el gobierno» (1275a22-23).', 'Aristóteles no lo menciona.'],
          pasos: [['Descarta:', 'el domicilio no basta, porque metecos y esclavos lo comparten.'], ['Define:', 'ciudadano es quien participa en la función judicial y en el gobierno.']] },
        { t: 'relaciona', tema: 'Autores', q: 'Relaciona cada idea con su autor.', pares: [
          ['«Los filósofos solo han interpretado el mundo de distintas maneras; de lo que se trata es de transformarlo»', 'Marx: praxis'],
          ['«¡Ten valor para servirte de tu propio entendimiento!»', 'Kant: Ilustración'],
          ['La voluntad general solo mira al interés común', 'Rousseau: voluntad general'],
          ['El monopolio de la violencia física legítima', 'Weber: Estado'],
          ['La capacidad de actuar concertadamente', 'Arendt: poder'],
          ['Una especie de omnipresencia invisible', 'Bentham: panóptico']
        ], pasos: [['Marx:', 'tesis 11 sobre Feuerbach.'], ['Kant:', '«¿Qué es la Ilustración?» (1784).'], ['Rousseau:', '<i>El contrato social</i> II 3.'], ['Weber:', '«La política como vocación» (1919).'], ['Arendt:', 'el poder frente a la violencia.'], ['Bentham:', '<i>Panopticon</i> (1791).']] },
        { t: 'vf', tema: 'Conceptos', q: 'Indica si cada enunciado es verdadero o falso.', items: [
          { txt: 'Para Aristóteles, la tiranía es el gobierno de uno solo en interés del propio monarca.', v: true, por: '<i>Política</i> III 7, 1279b4-7.' },
          { txt: 'Para Aristóteles, la democracia es una de las tres constituciones rectas.', v: false, por: 'Es una desviación: el gobierno en interés de los pobres. Su forma recta es la <i>politeía</i>.' },
          { txt: 'Para Kant, el uso público de la razón debe ser siempre libre.', v: true, por: '«El uso público de su razón debe ser siempre libre» (p. 484).' },
          { txt: 'Para Arendt, el poder y la violencia son lo mismo.', v: false, por: 'El poder se basa en el consentimiento y la persuasión; la violencia, en la coerción.' },
          { txt: 'En México, las mujeres votaron por primera vez en una elección federal en 1955.', v: true, por: 'Fue el 3 de julio de 1955, después de la reforma del artículo 34 publicada el 17 de octubre de 1953.' }
        ], pasos: [['Compara cada enunciado con su fuente:', 'Aristóteles, Kant, Arendt y la historia del sufragio en México.'], ['Cuidado:', 'para Aristóteles, «democracia» no significa lo mismo que hoy.']] },
        { t: 'completa', tema: 'Conceptos', q: 'Escribe la palabra que falta (no importan los acentos).', huecos: [
          { l: 'Kant: el lema de la Ilustración es «¡Sapere ______!».', r: ['aude'] },
          { l: 'Rousseau: la voluntad ______ solo mira al interés común.', r: ['general'] },
          { l: 'Weber: el Estado reclama el monopolio de la violencia física ______.', r: ['legitima', 'legítima'] }
        ], pasos: [['Kant:', '<i>Sapere aude</i>, «atrévete a saber» (Horacio).'], ['Rousseau:', 'la voluntad general frente a la voluntad de todos.'], ['Weber:', 'el monopolio de la violencia física legítima.']] },
        { t: 'clasifica', tema: 'Constituciones', q: 'Clasifica cada descripción según las constituciones de Aristóteles.', cats: CATS_F, items: [
          { txt: 'Gobierna uno solo y busca el interés común.', cat: 'realeza' },
          { txt: 'Gobiernan pocos, los mejores, con vistas a lo mejor para la ciudad.', cat: 'aristocracia' },
          { txt: 'Gobierna la multitud, los que tienen armas, en interés común.', cat: 'politeia' },
          { txt: 'Gobierna uno solo en su propio interés, como un amo.', cat: 'tirania' },
          { txt: 'Gobiernan los ricos en su propio interés.', cat: 'oligarquia' },
          { txt: 'Gobiernan los pobres en su propio interés.', cat: 'democracia' }
        ], pasos: [['Pregunta 1:', '¿cuántos gobiernan: uno, pocos o muchos?'], ['Pregunta 2:', '¿en interés común (recta) o en el suyo (desviación)?'], ['Recuerda:', 'en las desviaciones de pocos y muchos, lo decisivo es la riqueza o la pobreza.']] },
        { t: 'ordena', tema: 'Cronología', q: 'Ordena del más antiguo (1) al más reciente (7).', mostrar: ['Weber dicta «La política como vocación»', 'Kant publica «¿Qué es la Ilustración?»', 'Aristóteles escribe la <i>Política</i>', 'Foucault publica <i>Vigilar y castigar</i>', 'Rousseau publica <i>El contrato social</i>', 'Olympe de Gouges publica su <i>Declaración</i>', 'Las mujeres votan por primera vez en una elección federal en México'], orden: [5, 3, 1, 7, 2, 4, 6],
          pasos: [['Fechas:', 'Aristóteles (siglo IV a. C.) → Rousseau (1762) → Kant (1784) → Gouges (1791) → Weber (1919) → primer voto federal de las mujeres (1955) → Foucault (1975).']] },
        { t: 'abierta', tema: 'Disertación breve', q: '¿Hacer política es solo cosa de los políticos? Responde en un párrafo con una tesis, dos razones y un ejemplo. Usa al menos a dos autores del tema.', criterios: ['Escribí una tesis clara.', 'Di al menos dos razones distintas.', 'Usé a dos autores del tema correctamente.', 'Incluí un ejemplo concreto.', 'Consideré una objeción a mi postura.'],
          por: 'Respuesta modelo: «No. Para Aristóteles, ciudadano es quien participa en la función judicial y en el gobierno, y la acción política busca obrar bien junto con otros. Echeverría critica la suposición de que lo político sea un monopolio de “la política”: lo político es la capacidad de decidir sobre la vida en común, y aparece también en la vida cotidiana. Arendt añade que el poder nace cuando las personas actúan concertadamente. Por ejemplo, cuando los vecinos de una colonia se organizan para recuperar un parque, hacen política sin ser políticos. Se podría objetar, con Weber, que la política es la dirección del Estado; pero incluso él la define como aspirar a participar en el poder o a influir en su distribución, algo que también hacen los ciudadanos.»' }
      ]
    },
    glosario: [
      ['Praxis (<i>prâxis</i>)', 'Para Aristóteles, la acción cuyo fin es la acción misma: obrar bien. Para Marx, la actividad humana sensible que transforma el mundo.', 'Ética nicomáquea VI 4-5; Tesis sobre Feuerbach'],
      ['Producción (<i>poíēsis</i>)', 'Actividad cuyo fin es una obra distinta de ella, como la casa que construye el arquitecto. La guía el arte (<i>téchnē</i>).', 'Ética nicomáquea VI 4'],
      ['Prudencia (<i>phrónēsis</i>)', 'Disposición verdadera, acompañada de razón, para actuar en lo que es bueno y malo para el ser humano.', 'Ética nicomáquea VI 5'],
      ['Ciudadano (Aristóteles)', 'Quien participa en la función judicial y en el gobierno de su ciudad.', 'Política III 1'],
      ['Estatus legal', 'Dimensión de la ciudadanía: tener derechos civiles, políticos y sociales, con la protección de la ley.', 'SEP, «Citizenship»'],
      ['Agencia política', 'Dimensión de la ciudadanía: participar activamente en las instituciones políticas.', 'SEP, «Citizenship»'],
      ['Pertenencia', 'Dimensión de la ciudadanía: ser miembro de una comunidad política que da identidad.', 'SEP, «Citizenship»'],
      ['Ilustración', 'La salida del ser humano de su minoría de edad, de la cual él mismo es culpable. Su lema: <i>Sapere aude</i>.', 'Kant, 1784'],
      ['Uso público de la razón', 'El que alguien hace de su razón como docto ante el público de lectores; según Kant, debe ser siempre libre.', 'Kant, 1784'],
      ['Voluntad general', 'La que solo mira al interés común; se distingue de la voluntad de todos, que es una suma de voluntades particulares.', 'Rousseau, 1762'],
      ['Constituciones rectas', 'Las que buscan el interés común: realeza, aristocracia y <i>politeía</i>.', 'Política III 6-7'],
      ['Desviaciones', 'Las que buscan solo el interés de los gobernantes: tiranía, oligarquía y democracia.', 'Política III 6-7'],
      ['Soberanía popular', '«La soberanía nacional reside esencial y originariamente en el pueblo.»', 'CPEUM, art. 39'],
      ['Bien común', 'Las instalaciones materiales, culturales o institucionales que los miembros de una comunidad proporcionan a todos para cuidar intereses que comparten.', 'SEP, «The Common Good»'],
      ['Estado (Weber)', 'La comunidad humana que, dentro de un territorio, reclama con éxito el monopolio de la violencia física legítima.', 'Weber, 1919'],
      ['Dominación legítima', 'Para Weber, la que se justifica por la tradición, por el carisma o por la legalidad.', 'Weber, 1919'],
      ['Poder sobre, para y con', 'Dominar a otros; ser capaz de hacer algo; capacidad colectiva basada en la reciprocidad.', 'SEP, «Feminist Perspectives on Power»'],
      ['Poder (Arendt)', 'La capacidad de actuar concertadamente; se basa en el consentimiento y la persuasión, no en la violencia.', 'SEP, «Hannah Arendt»'],
      ['Panóptico', 'Edificio circular con las celdas en la circunferencia y una torre central desde la que se puede ver sin ser visto.', 'Bentham, 1791; Foucault, 1975'],
      ['Lo político (Echeverría)', 'La capacidad de decidir sobre los asuntos de la vida en sociedad y de fundar y alterar la legalidad que rige la convivencia.', 'Echeverría, 1997'],
      ['Estado plural (Villoro)', 'Estado basado en la aceptación de una diversidad en la unidad, en el que ciudadanía y autonomía no se contradicen.', 'Villoro, 1998']
    ],
    fuentes: [
      'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM (2024). <a href="https://www.cch.unam.mx/sites/default/files/programas2024/Filosofia_I_y_II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio 2024. Área Histórico-Social. Filosofía I-II</i></a>, primera edición, julio de 2024 (temática «La dimensión política de la vida humana: praxis, ciudadanía, bien común y ejercicio del poder»; en la bibliografía de la unidad: Aristóteles (2014). <i>Política</i>. Gredos).',
      'Edición anterior del programa, también en el portal del CCH: <a href="https://www.cch.unam.mx/sites/default/files/Filosof%C3%ADa%20I-II.pdf" target="_blank" rel="noopener"><i>Programas de Estudio. Área Histórico-Social. Filosofía I–II</i></a> (en su portada: «Primera edición: 2018»): bibliografía del tema 5: Aristóteles (2006). <i>Política</i>. Gredos; Kant, I. (2007). «¿Qué es la Ilustración?», en <i>Filosofía de la historia</i>. FCE; Echeverría, B. «Lo político en la política». En <i>Valor de uso y utopía</i>. Siglo XXI; Villoro, L. <i>Estado plural, pluralidad de culturas</i>.',
      'Aristóteles. <i>Ética nicomáquea</i> VI 4-5, 1140a1-10 y 1140b4-10 (texto griego de I. Bywater y trad. inglesa de H. Rackham); <i>Política</i> III 1 y 6-8, 1275a-1280a (texto griego de W. D. Ross y trad. inglesa de H. Rackham). <a href="https://www.perseus.tufts.edu/hopper/" target="_blank" rel="noopener">Perseus Digital Library</a>; en español: Gredos.',
      'Marx, K. (1845). <a href="https://www.marxists.org/deutsch/archiv/marx-engels/1845/thesen/thesfeue.htm" target="_blank" rel="noopener">«Thesen über Feuerbach»</a>, tesis 1, 2 y 11 (versión publicada por Engels en 1888). marxists.org.',
      'Wikipedia en español: <a href="https://es.wikipedia.org/wiki/Adolfo_S%C3%A1nchez_V%C3%A1zquez" target="_blank" rel="noopener">«Adolfo Sánchez Vázquez»</a>, <a href="https://es.wikipedia.org/wiki/Sufragio_femenino_en_M%C3%A9xico" target="_blank" rel="noopener">«Sufragio femenino en México»</a> y <a href="https://es.wikipedia.org/wiki/Bol%C3%ADvar_Echeverr%C3%ADa" target="_blank" rel="noopener">«Bolívar Echeverría»</a>.',
      'Kant, I. (1784). <a href="https://de.wikisource.org/wiki/Beantwortung_der_Frage:_Was_ist_Aufkl%C3%A4rung%3F" target="_blank" rel="noopener">«Beantwortung der Frage: Was ist Aufklärung?»</a>. <i>Berlinische Monatsschrift</i>, diciembre de 1784, pp. 481-494. Wikisource.',
      'Rousseau, J.-J. (1762). <a href="https://fr.wikisource.org/wiki/Du_contrat_social/%C3%89dition_1762/Livre_II/Chapitre_3" target="_blank" rel="noopener"><i>Du contrat social</i>, libro II, cap. 3</a>. Ámsterdam: Marc Michel Rey. Wikisource.',
      'Gouges, O. de (1791). <a href="https://fr.wikisource.org/wiki/D%C3%A9claration_des_droits_de_la_femme_et_de_la_citoyenne" target="_blank" rel="noopener">«Déclaration des droits de la femme et de la citoyenne»</a>, en <i>Les Droits de la femme. À la reine</i>, pp. 6-11. Wikisource; datos biográficos: Wikipedia en francés, «Olympe de Gouges».',
      'Weber, M. (1919). <a href="https://www.deutschestextarchiv.de/book/show/weber_politik_1919" target="_blank" rel="noopener"><i>Politik als Beruf</i></a>. Múnich y Leipzig: Duncker &amp; Humblot, pp. 3-6, 49 y 66. Deutsches Textarchiv; fecha de la conferencia: Wikipedia en alemán, «Politik als Beruf».',
      'Cámara de Diputados. <a href="https://www.diputados.gob.mx/LeyesBiblio/pdf/CPEUM.pdf" target="_blank" rel="noopener"><i>Constitución Política de los Estados Unidos Mexicanos</i></a>, arts. 34, 35, 39 y 40 (última reforma publicada en el DOF el 7 de octubre de 2026).',
      'Stanford Encyclopedia of Philosophy: <a href="https://plato.stanford.edu/entries/citizenship/" target="_blank" rel="noopener">«Citizenship»</a> (D. Leydet), <a href="https://plato.stanford.edu/entries/common-good/" target="_blank" rel="noopener">«The Common Good»</a> (W. Hussain), <a href="https://plato.stanford.edu/entries/feminist-power/" target="_blank" rel="noopener">«Feminist Perspectives on Power»</a> (A. Allen), <a href="https://plato.stanford.edu/entries/arendt/" target="_blank" rel="noopener">«Hannah Arendt»</a> (M. Passerin d’Entrèves) y <a href="https://plato.stanford.edu/entries/foucault/" target="_blank" rel="noopener">«Michel Foucault»</a> (G. Gutting y J. Oksala).',
      'Bentham, J. (1791). <i>Panopticon, or The Inspection House</i>, citado en Wikipedia en inglés: <a href="https://en.wikipedia.org/wiki/Panopticon" target="_blank" rel="noopener">«Panopticon»</a>.',
      'Echeverría, B. (1997). «Lo político en la política». <i>Theoria</i>, 4, 11-21. <a href="https://doi.org/10.22201/ffyl.16656415p.1997.4.147" target="_blank" rel="noopener">doi.org/10.22201/ffyl.16656415p.1997.4.147</a>.',
      'Matos Moctezuma, E. (2013). Reseña de L. Villoro, <i>Estado plural, pluralidad de culturas</i> (2012). <i>Estudios de Cultura Náhuatl</i>, 45, 336-344.'
    ]
  });
})();
