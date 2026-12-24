/* Cibernética I · 1.2 · Visuales interactivos de la ficha de una persona (checklist.json, verificaciones 65–68).
   Se monta en #fv, dentro de «Ejemplo interactivo: ficha de una persona», y sigue a la persona elegida en el selector.
   Cada persona tiene pestañas: visuales propios (máquina de Turing, Bombe, cifrado, esteganografía, Teseo, relevadores,
   timonel, predictor, conducta con propósito, cuarto del ENIAC, ensamblador, tarjeta perforada, Nota G) e Historia.
   Los modelos simplificados se indican como tales; los datos históricos llevan fuente. */
(function () {
  'use strict';
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NS = 'http://www.w3.org/2000/svg';
  var TIM = [];                                   /* temporizadores activos de la pestaña visible */
  function alto() { TIM.forEach(function (t) { clearInterval(t); clearTimeout(t); }); TIM = []; }
  function cada(f, ms) { var t = setInterval(f, ms); TIM.push(t); return t; }
  function luego(f, ms) { var t = setTimeout(f, ms); TIM.push(t); return t; }
  function q(s, r) { return (r || document).querySelector(s); }
  function qa(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function btn(acc, txt, ico, sec, aria) { return '<button type="button" class="btn-lab' + (sec ? ' btn-lab--sec' : '') + '" data-fa="' + acc + '"' + (aria ? ' aria-label="' + aria + '"' : '') + '>' + (ico ? '<i class="bi ' + ico + '" aria-hidden="true"></i> ' : '') + txt + '</button>'; }
  function fuente(u, t) { return '<a href="' + u + '" target="_blank" rel="noopener">' + t + '</a>'; }
  function nota(dice, debe, porque) { return '<aside class="fv-nota"><p class="fv-nota__t"><i class="bi bi-pencil-square" aria-hidden="true"></i> Nota de revisión</p><p><b>Dice:</b> ' + dice + '</p><p><b>Debe decir:</b> ' + debe + '</p><p class="mb-0"><b>Por qué:</b> ' + porque + '</p></aside>'; }
  function hist(items, fuentes) {
    return '<ol class="fv-hist">' + items.map(function (i) { return '<li' + (i[2] ? ' class="fv-hist--g"' : '') + '><b>' + i[0] + '</b><span>' + i[1] + '</span></li>'; }).join('') + '</ol>' +
      '<p class="fv-ley"><span class="fv-hist__m fv-hist__m--g" aria-hidden="true"></span> Segunda Guerra Mundial (1939–1945) o su contexto inmediato</p>' +
      '<p class="cita mb-0">Fuentes: ' + fuentes.join(' · ') + '</p>';
  }
  var MT = function (s, t) { return fuente('https://mathshistory.st-andrews.ac.uk/Biographies/' + s + '/', 'MacTutor «' + t + '»'); };

  /* ================= Charles Babbage: tarjeta perforada ================= */
  function vBabbage(c) {
    var OPS = ['+', '−', '×', '÷'], V = ['V1', 'V2', 'V3', 'V4', 'V5', 'V6'];
    var F = [['Operación', 4], ['Toma de', 6], ['Toma de', 6], ['Guarda en', 6]];
    var hoyo = [[2], [0], [1], [2]];               /* propuesta: V1 × V2 → V3 */
    c.innerHTML = '<p>La Máquina Analítica de Babbage leería sus instrucciones en <b>tarjetas perforadas</b>, tomadas del telar de Jacquard (1804): cada tarjeta es un cartón con agujeros; donde hay agujero, una aguja pasa y acciona una palanca; donde no lo hay, la aguja se detiene. Había tarjetas de <b>operación</b> (qué hace el molino) y de <b>variables</b> (qué columnas del almacén usa).</p>' +
      '<p class="fv-mini">Toca una casilla para perforarla o taparla (una por fila) y después introduce la tarjeta en el lector.</p>' +
      '<div class="fv-dos"><svg class="fv-svg" id="bb-svg" viewBox="0 0 640 300" role="img" aria-label="Tarjeta perforada que entra a un lector de agujas"></svg>' +
      '<div><div class="fv-ctl">' + btn('bb-in', 'Introducir tarjeta', 'bi-box-arrow-in-right') + btn('bb-rs', 'Reiniciar', 'bi-arrow-counterclockwise', 1) + '</div><div class="lab-msg" id="bb-msg" aria-live="polite"></div></div></div>' +
      '<p class="cita">Formato de tarjeta ilustrativo: Babbage no especificó por completo la codificación de sus tarjetas. Fuentes: ' + fuente('https://www.fourmilab.ch/babbage/cards.html', 'Fourmilab «The Analytical Engine: cards»') + ' · ' + MT('Babbage', 'Charles Babbage') + ' · ' + fuente('https://www.computerhistory.org/babbage/', 'Computer History Museum «The Babbage Engine»') + '</p>';
    var svg = q('#bb-svg', c), msg = q('#bb-msg', c), x0 = 20;
    function dib(dx, leyendo) {
      var h = '<rect x="410" y="40" width="200" height="230" rx="10" fill="#334155"/><text x="510" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">Lector de agujas</text>';
      h += '<g transform="translate(' + dx + ',0)"><rect x="' + x0 + '" y="60" width="330" height="190" rx="8" fill="#f3e6c4" stroke="#a16207" stroke-width="2"/><path d="M' + (x0 + 330 - 26) + ' 60 l26 0 0 26z" fill="#fff"/>';
      F.forEach(function (f, r) {
        var y = 92 + r * 44; h += '<text x="' + (x0 + 10) + '" y="' + (y + 5) + '" font-size="12" fill="#713f12">' + f[0] + '</text>';
        for (var k = 0; k < f[1]; k++) {
          var cx = x0 + 105 + k * 37, on = hoyo[r].indexOf(k) >= 0;
          h += '<g class="bb-h" data-r="' + r + '" data-k="' + k + '" tabindex="0" role="button" aria-label="Fila ' + (r + 1) + ', casilla ' + (r ? V[k] : OPS[k]) + (on ? ', perforada' : ', sin perforar') + '"><rect x="' + (cx - 17) + '" y="' + (y - 19) + '" width="34" height="38" fill="transparent"/><circle cx="' + cx + '" cy="' + y + '" r="11" fill="' + (on ? '#1e293b' : '#fff8e5') + '" stroke="#a16207"/>' +
            '<text x="' + cx + '" y="' + (y + 25) + '" text-anchor="middle" font-size="10" fill="#713f12">' + (r ? V[k] : OPS[k]) + '</text></g>';
        }
      });
      h += '</g>';
      if (leyendo) F.forEach(function (f, r) {
        var y = 92 + r * 44; for (var k = 0; k < f[1]; k++) {
          var cx = x0 + 105 + k * 37 + dx, on = hoyo[r].indexOf(k) >= 0;
          if (cx > 410 && cx < 610) h += '<line x1="' + cx + '" y1="' + (y - 34) + '" x2="' + cx + '" y2="' + (on ? y + 16 : y - 12) + '" stroke="' + (on ? '#22c55e' : '#f87171') + '" stroke-width="4" stroke-linecap="round"/>';
        }
      });
      svg.innerHTML = h;
    }
    function lee() {
      var ok = hoyo.every(function (r) { return r.length === 1; });
      if (!ok) { X(msg, 'Cada fila necesita exactamente un agujero.', 1); return; }
      X(msg, '<b>Lectura:</b> ' + V[hoyo[1][0]] + ' ' + OPS[hoyo[0][0]] + ' ' + V[hoyo[2][0]] + ' → ' + V[hoyo[3][0]] + '. Las agujas verdes pasaron por un agujero y accionaron su palanca; las rojas toparon con el cartón.');
    }
    svg.addEventListener('click', function (e) { var g = e.target.closest('.bb-h'); if (g) tog(g); });
    svg.addEventListener('keydown', function (e) { var g = e.target.closest('.bb-h'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tog(g); } });
    function tog(g) { var r = +g.dataset.r, k = +g.dataset.k; hoyo[r] = hoyo[r][0] === k ? [] : [k]; dib(0); var n = q('.bb-h[data-r="' + r + '"][data-k="' + k + '"]', svg); if (n) n.focus(); msg.textContent = ''; }
    c.addEventListener('click', function (e) {
      var b = e.target.closest('[data-fa]'); if (!b) return; alto();
      if (b.dataset.fa === 'bb-rs') { hoyo = [[2], [0], [1], [2]]; dib(0); msg.textContent = ''; return; }
      if (RM) { dib(390, true); lee(); return; }
      var dx = 0; cada(function () { dx += 13; dib(Math.min(dx, 390), dx > 300); if (dx >= 390) { alto(); lee(); } }, 40);
    });
    dib(0);
  }

  /* ================= Ada Lovelace: primeras operaciones de la Nota G ================= */
  function vLovelace(c) {
    var n = 4;
    function fr(a, b) { var g = function (x, y) { return y ? g(y, x % y) : Math.abs(x); }, d = g(a, b); a /= d; b /= d; if (b < 0) { a = -a; b = -b; } return b === 1 ? String(a) : a + '/' + b; }
    function prog() {
      var v = { V1: [1, 1], V2: [2, 1], V3: [n, 1], V4: [0, 1], V5: [0, 1], V6: [0, 1], V10: [0, 1], V11: [0, 1], V13: [0, 1] };
      var ops = [['×', 'V2', 'V3', ['V4', 'V5', 'V6'], '2n'], ['−', 'V4', 'V1', ['V4'], '2n − 1'], ['+', 'V5', 'V1', ['V5'], '2n + 1'], ['÷', 'V4', 'V5', ['V11'], '(2n − 1)/(2n + 1)'], ['÷', 'V11', 'V2', ['V11'], '½ · (2n − 1)/(2n + 1)'], ['−', 'V13', 'V11', ['V13'], '−½ · (2n − 1)/(2n + 1) = A₀'], ['−', 'V3', 'V1', ['V10'], 'n − 1 (contador)']];
      var st = [JSON.parse(JSON.stringify(v))];
      ops.forEach(function (o) {
        var a = v[o[1]], b = v[o[2]], r;
        if (o[0] === '×') r = [a[0] * b[0], a[1] * b[1]]; else if (o[0] === '÷') r = [a[0] * b[1], a[1] * b[0]];
        else if (o[0] === '+') r = [a[0] * b[1] + b[0] * a[1], a[1] * b[1]]; else r = [a[0] * b[1] - b[0] * a[1], a[1] * b[1]];
        o[3].forEach(function (k) { v[k] = r.slice(); }); st.push(JSON.parse(JSON.stringify(v)));
      });
      return { ops: ops, st: st };
    }
    var P = prog(), i = 0;
    c.innerHTML = '<p>En la <b>Nota G</b> (1843) Lovelace escribió, en una tabla, la secuencia de operaciones que la Máquina Analítica seguiría para calcular los números de Bernoulli: cada renglón dice qué operación hace el <b>molino</b> y de qué columnas del <b>almacén</b> (V1, V2, …) toma y guarda los valores. Aquí se reproducen las primeras operaciones de esa tabla.</p>' +
      '<label class="fv-mini">n = <input type="number" id="lv-n" min="1" max="9" value="4" class="form-control d-inline-block" style="width:5rem"> (Lovelace usó n = 4 para obtener su B₇, que hoy se escribe B₈ = −1/30)</label>' +
      '<div class="fv-ae"><div class="fv-ae__alm" id="lv-alm" aria-label="Almacén"></div><div class="fv-ae__mol" id="lv-mol" aria-live="polite"></div></div>' +
      '<div class="fv-ctl">' + btn('lv-a', '', 'bi-skip-start-fill', 1, 'Operación anterior') + btn('lv-s', 'Siguiente operación', 'bi-skip-end-fill') + btn('lv-r', 'Reiniciar', 'bi-arrow-counterclockwise', 1) + '</div>' +
      '<p class="cita">Fuentes: ' + fuente('https://www.fourmilab.ch/babbage/sketch.html', 'Menabrea y Lovelace (1843), Nota G') + ' · ' + MT('Lovelace', 'Ada Lovelace') + ' · ' + fuente('https://arxiv.org/abs/2303.13740', '«The First Computer Program» (arXiv)') + '</p>';
    var alm = q('#lv-alm', c), mol = q('#lv-mol', c);
    function pinta() {
      var s = P.st[i], o = i ? P.ops[i - 1] : null;
      alm.innerHTML = Object.keys(s).map(function (k) { var usa = o && (o[1] === k || o[2] === k), sale = o && o[3].indexOf(k) >= 0; return '<div class="fv-col' + (sale ? ' fv-col--out' : usa ? ' fv-col--in' : '') + '"><b>' + k + '</b><span>' + fr(s[k][0], s[k][1]) + '</span></div>'; }).join('');
      mol.innerHTML = o ? '<div class="fv-card fv-card--op">' + o[0] + '</div><p class="mb-0"><b>Operación ' + i + ' de ' + P.ops.length + ':</b> ' + o[1] + ' ' + o[0] + ' ' + o[2] + ' → ' + o[3].join(', ') + ' &nbsp;·&nbsp; <i>' + o[4] + '</i> = <b class="fv-ans">' + fr(P.st[i][o[3][0]][0], P.st[i][o[3][0]][1]) + '</b></p>'
        : '<p class="mb-0">Valores iniciales: V1 = 1, V2 = 2, V3 = n. Presiona «Siguiente operación».</p>';
    }
    q('#lv-n', c).addEventListener('input', function () { var v = Math.round(+this.value); if (v >= 1 && v <= 9) { n = v; P = prog(); i = 0; pinta(); } });
    c.addEventListener('click', function (e) { var b = e.target.closest('[data-fa]'); if (!b) return; var a = b.dataset.fa; if (a === 'lv-s') i = Math.min(P.ops.length, i + 1); else if (a === 'lv-a') i = Math.max(0, i - 1); else i = 0; pinta(); });
    pinta();
  }

  /* ================= Alan Turing ================= */
  function vTuringMaq(c) {
    var T = { q0: { '0': ['0', 1, 'q0'], '1': ['1', 1, 'q0'], '_': ['_', -1, 'q1'] }, q1: { '1': ['0', -1, 'q1'], '0': ['1', 0, 'qf'], '_': ['1', 0, 'qf'] } };
    var cinta, pos, est, pasos, ult;
    c.innerHTML = '<p>Una <b>máquina de Turing</b> tiene una <b>cinta</b> con casillas, un <b>cabezal</b> que lee y escribe un símbolo a la vez y una <b>tabla de reglas</b>: según el estado y el símbolo leído, escribe, se mueve y cambia de estado. Esta máquina suma 1 a un número binario.</p>' +
      '<label class="fv-mini">Número binario: <input id="tm-in" class="form-control d-inline-block" style="width:9rem" value="1011" maxlength="8" inputmode="numeric" pattern="[01]*"></label>' +
      '<div class="fv-cinta" id="tm-cinta" aria-live="polite"></div><p class="fv-est" id="tm-est"></p>' +
      '<div class="fv-ctl">' + btn('tm-p', 'Un paso', 'bi-skip-end-fill') + btn('tm-run', 'Reproducir', 'bi-play-fill', 1) + btn('tm-r', 'Reiniciar', 'bi-arrow-counterclockwise', 1) + '</div>' +
      '<div class="table-responsive"><table class="fv-tab" id="tm-tab"><thead><tr><th>Estado</th><th>Lee</th><th>Escribe</th><th>Mueve</th><th>Pasa a</th></tr></thead><tbody>' +
      ['q0', 'q1'].map(function (s) { return Object.keys(T[s]).map(function (l) { var r = T[s][l]; return '<tr data-s="' + s + l + '"><td>' + s + '</td><td>' + l + '</td><td>' + r[0] + '</td><td>' + (r[1] > 0 ? 'derecha' : r[1] < 0 ? 'izquierda' : 'no se mueve') + '</td><td>' + r[2] + '</td></tr>'; }).join(''); }).join('') +
      '</tbody></table></div><p class="fv-mini">q0: avanza hasta el final del número · q1: suma 1 de derecha a izquierda (1 + 1 = 0 y lleva 1) · qf: termina. «_» es una casilla en blanco.</p>' +
      '<p class="cita">Fuente: ' + fuente('https://doi.org/10.1112/plms/s2-42.1.230', 'Turing (1936), «On Computable Numbers»') + ' · ' + fuente('https://plato.stanford.edu/entries/turing-machine/', 'Stanford Encyclopedia of Philosophy «Turing Machines»') + '</p>';
    var inp = q('#tm-in', c);
    function ini() { var s = (inp.value.match(/[01]/g) || ['0']).join('').slice(0, 8); cinta = ['_'].concat(s.split('')).concat(['_', '_']); pos = 1; est = 'q0'; pasos = 0; ult = ''; pinta(); }
    function paso() {
      if (est === 'qf') return false; var l = cinta[pos], r = T[est][l]; ult = est + l; cinta[pos] = r[0]; pos += r[1]; est = r[2]; pasos++;
      if (pos < 0) { cinta.unshift('_'); pos = 0; } if (pos >= cinta.length) cinta.push('_'); pinta(); return est !== 'qf';
    }
    function pinta() {
      q('#tm-cinta', c).innerHTML = cinta.map(function (s, k) { return '<span class="fv-cel' + (k === pos ? ' on' : '') + '">' + (s === '_' ? '&nbsp;' : s) + (k === pos ? '<i class="fv-cab" aria-hidden="true">▲</i>' : '') + '</span>'; }).join('');
      var num = cinta.join('').replace(/_/g, '');
      q('#tm-est', c).innerHTML = 'Estado: <b>' + est + '</b> · pasos: ' + pasos + (est === 'qf' ? ' · <b class="fv-ans">Resultado: ' + num + '₂ = ' + parseInt(num, 2) + '</b> (entrada ' + parseInt((inp.value.match(/[01]/g) || ['0']).join(''), 2) + ' + 1)' : '');
      qa('#tm-tab tr', c).forEach(function (t) { t.classList.toggle('on', t.dataset.s === ult); });
    }
    inp.addEventListener('input', function () { alto(); ini(); });
    c.addEventListener('click', function (e) {
      var b = e.target.closest('[data-fa]'); if (!b) return; var a = b.dataset.fa;
      if (a === 'tm-r') { alto(); ini(); } else if (a === 'tm-p') { alto(); paso(); } else { alto(); cada(function () { if (!paso()) alto(); }, RM ? 400 : 650); }
    });
    ini();
  }

  /* Enigma I (rotores I, II, III; reflector B; anillos en A; sin clavijero) para la demostración de la Bombe */
  var EN = { R: ['EKMFLGDQVZNTOWYHXUSPAIBRCJ', 'AJDKSIRUXBLHWTMCQGZNPYFVOE', 'BDFHJLCPRTXVZNYEIWGAKMUSQO'], N: [16, 4, 21], REF: 'YRUHQSLDPXNGOKMIEBFZCWVJAT' };
  EN.W = EN.R.map(function (s) { return s.split('').map(function (ch) { return ch.charCodeAt(0) - 65; }); });
  EN.I = EN.W.map(function (w) { var v = []; w.forEach(function (o, k) { v[o] = k; }); return v; });
  EN.F = EN.REF.split('').map(function (ch) { return ch.charCodeAt(0) - 65; });
  function enigma(txt, p) {                       /* p = [izq, medio, der] */
    p = p.slice(); var out = '';
    for (var k = 0; k < txt.length; k++) {
      if (p[1] === EN.N[1]) { p[1] = (p[1] + 1) % 26; p[0] = (p[0] + 1) % 26; } else if (p[2] === EN.N[2]) p[1] = (p[1] + 1) % 26;
      p[2] = (p[2] + 1) % 26;
      var x = txt.charCodeAt(k) - 65;
      [2, 1, 0].forEach(function (r) { x = (EN.W[r][(x + p[r]) % 26] - p[r] + 26) % 26; });
      x = EN.F[x];
      [0, 1, 2].forEach(function (r) { x = (EN.I[r][(x + p[r]) % 26] - p[r] + 26) % 26; });
      out += String.fromCharCode(65 + x);
    }
    return out;
  }
  function vBombe(c) {
    var CRIB = 'WETTERBERICHT', L = function (n) { return String.fromCharCode(65 + n); };
    var sec, cif, off, des = 0, buscando = false;
    function nuevo() {
      sec = [Math.floor(Math.random() * 26), Math.floor(Math.random() * 26), Math.floor(Math.random() * 26)];
      off = 2 + Math.floor(Math.random() * 6);
      var pre = 'KZXQVJPLMN'.slice(0, off), pl = pre + CRIB + 'NORDSEEXSTURM'; cif = enigma(pl, sec); des = 0; pinta(); q('#bo-msg', c).textContent = ''; dr([0, 0, 0]);
    }
    c.innerHTML = '<p>En Bletchley Park los mensajes alemanes se cifraban con la máquina <b>Enigma</b>. Turing diseñó la <b>Bombe</b> (1939–1940), una máquina que prueba posiciones de los rotores a partir de un <b>«crib»</b>: un trozo de texto que se supone está en el mensaje, como <i>WETTERBERICHT</i> («parte meteorológico»). Si una posición produce una contradicción con el crib, se descarta; si no, la Bombe se detiene y propone esa posición.</p>' +
      '<p class="fv-paso"><b>1. Coloca el crib.</b> Enigma nunca cifra una letra como sí misma, así que el crib no puede ir donde alguna letra coincida con la de arriba. Desliza el crib.</p>' +
      '<div class="fv-crib" id="bo-crib" aria-live="polite"></div>' +
      '<div class="fv-ctl">' + btn('bo-l', '', 'bi-chevron-left', 1, 'Mover crib a la izquierda') + btn('bo-d', '', 'bi-chevron-right', 1, 'Mover crib a la derecha') + btn('bo-nv', 'Otro mensaje', 'bi-shuffle', 1) + '</div>' +
      '<p class="fv-paso"><b>2. Busca con la Bombe.</b> Con el crib en una posición posible, la Bombe prueba las 26 × 26 × 26 = 17 576 posiciones de los tres rotores.</p>' +
      '<div class="fv-drums" id="bo-drums" aria-hidden="true"></div><div class="fv-ctl">' + btn('bo-go', 'Encender la Bombe', 'bi-gear-wide-connected') + '</div><div class="lab-msg" id="bo-msg" aria-live="polite"></div>' +
      '<p class="cita">Modelo simplificado: Enigma I real (rotores I, II y III, reflector B) pero sin clavijero ni anillos; la Bombe real resolvía también el clavijero con el tablero diagonal de Gordon Welchman (1940). Fuentes: ' + fuente('https://www.cryptomuseum.com/crypto/bombe/', 'Crypto Museum «Bombe»') + ' · ' + fuente('https://codesandciphers.org.uk/virtualbp/tbombe/tbombe.htm', 'Virtual Wartime Bletchley Park') + ' · ' + fuente('https://en.wikipedia.org/wiki/Enigma_rotor_details', 'Wikipedia «Enigma rotor details»') + '</p>';
    function pinta() {
      var h = '<div class="fv-crib__f"><span class="fv-crib__r">Cifrado</span>' + cif.split('').map(function (ch) { return '<span>' + ch + '</span>'; }).join('') + '</div><div class="fv-crib__f"><span class="fv-crib__r">Crib</span>';
      var choca = false;
      for (var k = 0; k < cif.length; k++) { var j = k - des, ch = j >= 0 && j < CRIB.length ? CRIB[j] : ''; var mal = ch && ch === cif[k]; if (mal) choca = true; h += '<span class="' + (ch ? (mal ? 'mal' : 'cr') : '') + '">' + (ch || '&nbsp;') + '</span>'; }
      h += '</div><p class="mb-0 ' + (choca ? 'text-danger' : 'text-success') + '"><b>' + (choca ? '✗ Posición imposible: una letra coincide consigo misma.' : '✓ Posición posible.') + '</b></p>';
      q('#bo-crib', c).innerHTML = h; c.dataset.choca = choca ? 1 : 0;
    }
    function dr(p) { q('#bo-drums', c).innerHTML = p.map(function (v, k) { return '<span class="fv-drum"><small>' + ['Izq.', 'Medio', 'Der.'][k] + '</small>' + L(v) + '</span>'; }).join(''); }
    function busca() {
      var paradas = [], cr = cif.slice(des, des + CRIB.length);
      for (var a = 0; a < 26; a++) for (var b = 0; b < 26; b++) for (var d = 0; d < 26; d++) { var t = enigma(cif.slice(0, des + CRIB.length), [a, b, d]); if (t.slice(des) === CRIB) paradas.push([a, b, d]); }
      return { p: paradas, cr: cr };
    }
    c.addEventListener('click', function (e) {
      var b = e.target.closest('[data-fa]'); if (!b || buscando) return; var a = b.dataset.fa, m = q('#bo-msg', c);
      if (a === 'bo-l') { des = Math.max(0, des - 1); pinta(); } else if (a === 'bo-d') { des = Math.min(cif.length - CRIB.length, des + 1); pinta(); } else if (a === 'bo-nv') nuevo();
      else if (a === 'bo-go') {
        if (c.dataset.choca === '1') { X(m, 'Primero coloca el crib en una posición posible (sin letras que coincidan).', 1); return; }
        var r = busca(), n = 0; buscando = true; m.className = 'lab-msg'; m.textContent = 'Probando posiciones…';
        var fin = function () {
          buscando = false; if (!r.p.length) { X(m, 'Ninguna posición es consistente: el crib no está en este lugar del mensaje. Muévelo y vuelve a intentar.', 1); return; }
          dr(r.p[0]); var ok = r.p.some(function (p) { return p.join() === sec.join(); });
          X(m, 'Se probaron 17 576 posiciones. <b>Paradas: ' + r.p.length + '</b> (' + r.p.slice(0, 4).map(function (p) { return p.map(L).join(''); }).join(', ') + (r.p.length > 4 ? '…' : '') + '). ' +
            (ok ? 'Una de ellas es la posición secreta: <b>' + sec.map(L).join('') + '</b>. Con ella se descifra el mensaje: <b>' + enigma(cif, sec) + '</b>.' : 'El crib está en el lugar equivocado y la parada es falsa: en Bletchley Park cada parada se comprobaba a mano.'));
        };
        if (RM) { fin(); return; }
        cada(function () { n += 211; dr([Math.floor(n / 676) % 26, Math.floor(n / 26) % 26, n % 26]); if (n > 17576) { alto(); fin(); } }, 30);
      }
    });
    nuevo();
  }

  function vCifra(c) {
    var A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    function limpia(t) { return t.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Z]/g, ''); }
    function cesar(t, k, s) { return t.split('').map(function (ch) { return A[(A.indexOf(ch) + s * k + 260) % 26]; }).join(''); }
    function vig(t, key, s) { return t.split('').map(function (ch, i) { return A[(A.indexOf(ch) + s * A.indexOf(key[i % key.length]) + 26) % 26]; }).join(''); }
    function trans(t, k, s) {                         /* transposición por columnas: escribe en filas de k letras y lee por columnas */
      var n = t.length, f = Math.ceil(n / k), o = '';
      if (s > 0) { for (var j = 0; j < k; j++) for (var i = 0; i < f; i++) if (i * k + j < n) o += t[i * k + j]; return o; }
      var r = new Array(n), p = 0; for (var j2 = 0; j2 < k; j2++) for (var i2 = 0; i2 < f; i2++) if (i2 * k + j2 < n) r[i2 * k + j2] = t[p++]; return r.join('');
    }
    function mp(b, e, m) { var r = 1; b %= m; while (e > 0) { if (e & 1) r = r * b % m; b = b * b % m; e >>= 1; } return r; }
    c.innerHTML = '<p><b>Cifrar</b> es transformar un mensaje para que solo quien conoce la <b>clave</b> pueda leerlo. Turing trabajó para <b>romper</b> cifrados (criptoanálisis).</p>' +
      '<div class="fv-tipos"><div><b>Sustitución</b><span>Cada letra se cambia por otra (César, Vigenère, Enigma).</span></div><div><b>Transposición</b><span>Las letras no cambian: se cambia su orden.</span></div><div><b>Simétrico</b><span>La misma clave cifra y descifra; hay que compartirla en secreto.</span></div><div><b>Asimétrico</b><span>Una clave pública cifra y una privada descifra (Diffie y Hellman, 1976; RSA, 1977).</span></div></div>' +
      '<div class="fv-form"><label>Método <select id="ci-m" class="form-select"><option value="c">César (sustitución, simétrico)</option><option value="v">Vigenère (sustitución, simétrico)</option><option value="t">Columnas (transposición)</option></select></label>' +
      '<label>Clave <input id="ci-k" class="form-control" value="3"></label><label class="fv-form__w">Mensaje <input id="ci-t" class="form-control" value="CIBERNETICA"></label></div>' +
      '<div class="fv-ctl">' + btn('ci-c', 'Cifrar', 'bi-lock-fill') + btn('ci-d', 'Descifrar', 'bi-unlock-fill', 1) + '</div><div class="fv-ver" id="ci-v" aria-live="polite"></div>' +
      '<h5 class="fv-h5">Asimétrico en miniatura (RSA con números pequeños)</h5><p class="fv-mini">Clave pública (n = 55, e = 3) · clave privada d = 27, porque 3 × 27 = 81 deja residuo 1 al dividir entre (5 − 1)(11 − 1) = 40. Cifrar: c = m³ mod 55. Descifrar: m = c²⁷ mod 55.</p>' +
      '<label class="fv-mini">Mensaje m (0 a 54): <input type="number" id="ci-rm" class="form-control d-inline-block" style="width:6rem" min="0" max="54" value="7"></label><p id="ci-r" class="fv-est" aria-live="polite"></p>' +
      '<p class="cita">Fuentes: ' + fuente('https://en.wikipedia.org/wiki/Caesar_cipher', 'Wikipedia «Caesar cipher»') + ' · ' + fuente('https://en.wikipedia.org/wiki/Vigen%C3%A8re_cipher', '«Vigenère cipher»') + ' · ' + fuente('https://doi.org/10.1109/TIT.1976.1055638', 'Diffie y Hellman (1976)') + ' · ' + fuente('https://doi.org/10.1145/359340.359342', 'Rivest, Shamir y Adleman (1978)') + '</p>';
    var mS = q('#ci-m', c), kI = q('#ci-k', c), tI = q('#ci-t', c), v = q('#ci-v', c);
    mS.addEventListener('change', function () { kI.value = { c: '3', v: 'LUZ', t: '4' }[mS.value]; v.innerHTML = ''; });
    function hace(s) {
      var t = limpia(tI.value), m = mS.value, k = kI.value, r, h;
      if (!t) { X(v, 'Escribe un mensaje con letras.', 1); return; }
      if (m === 'c') {
        var n = ((parseInt(k, 10) || 0) % 26 + 26) % 26; r = cesar(t, n, s);
        h = '<div class="fv-alf"><div>' + A.split('').map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div><div>' + A.split('').map(function (x) { return '<span class="cr">' + cesar(x, n, 1) + '</span>'; }).join('') + '</div></div><p class="fv-mini">Cada letra de arriba se cambia por la de abajo (desplazamiento ' + n + ').</p>';
      } else if (m === 'v') {
        var key = limpia(k) || 'A'; r = vig(t, key, s);
        h = '<div class="fv-tri">' + t.split('').map(function (x, i) { return '<span><i>' + x + '</i><i class="k">+' + key[i % key.length] + '</i><b>' + r[i] + '</b></span>'; }).join('') + '</div><p class="fv-mini">Cada letra se desplaza según la letra de la clave que le toca (A = 0, B = 1, …).</p>';
      } else {
        var kk = Math.max(2, Math.min(8, parseInt(k, 10) || 4)), src = s > 0 ? t : t; r = trans(src, kk, s);
        var base = s > 0 ? t : r, filas = []; for (var i = 0; i < base.length; i += kk) filas.push(base.slice(i, i + kk));
        h = '<table class="fv-tab fv-tab--c"><tbody>' + filas.map(function (f) { return '<tr>' + f.split('').map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table><p class="fv-mini">Se escribe en filas de ' + kk + ' letras y se lee por columnas.</p>';
      }
      v.innerHTML = h + '<p class="mb-0"><b>' + (s > 0 ? 'Cifrado' : 'Descifrado') + ':</b> <b class="fv-ans">' + r + '</b></p>';
    }
    c.addEventListener('click', function (e) { var b = e.target.closest('[data-fa]'); if (b) hace(b.dataset.fa === 'ci-c' ? 1 : -1); });
    function rsa() { var m = Math.max(0, Math.min(54, Math.round(+q('#ci-rm', c).value || 0))), cc = mp(m, 3, 55); q('#ci-r', c).innerHTML = 'c = ' + m + '³ mod 55 = <b>' + cc + '</b> → descifra: ' + cc + '²⁷ mod 55 = <b class="fv-ans">' + mp(cc, 27, 55) + '</b>'; }
    q('#ci-rm', c).addEventListener('input', rsa); rsa(); hace(1);
  }

  function vEsteg(c) {
    var W = 8, H = 6, px = [];
    for (var k = 0; k < W * H; k++) { var y = Math.floor(k / W), x = k % W; px.push([Math.round(90 + 120 * y / H), Math.round(150 + 80 * x / W), Math.round(200 - 60 * y / H) & ~1]); }
    var mod = px.map(function (p) { return p.slice(); }), bits = [], i = 0;
    c.innerHTML = '<p><b>Esteganografía</b>: ocultar que existe un mensaje. El cifrado oculta el <b>significado</b>; la esteganografía oculta la <b>existencia</b>. Heródoto cuenta que Histieo tatuó un mensaje en la cabeza rapada de un esclavo y esperó a que le creciera el cabello.</p>' +
      '<p>En una imagen digital cada píxel guarda números de 0 a 255. Si se cambia el <b>bit menos significativo</b> (el último) del azul, el color cambia en 1 de 256: el ojo no lo nota.</p>' +
      '<label class="fv-mini">Mensaje (hasta 6 letras): <input id="es-t" class="form-control d-inline-block" style="width:8rem" value="HOLA" maxlength="6"></label>' +
      '<div class="fv-es"><figure><figcaption>Original</figcaption><div class="fv-px" id="es-a"></div></figure><figure><figcaption>Con mensaje oculto</figcaption><div class="fv-px" id="es-b"></div></figure></div>' +
      '<p class="fv-est" id="es-i" aria-live="polite"></p><div class="fv-ctl">' + btn('es-p', 'Ocultar bit a bit', 'bi-play-fill') + btn('es-r', 'Revelar mensaje', 'bi-search', 1) + btn('es-0', 'Reiniciar', 'bi-arrow-counterclockwise', 1) + '</div><div class="lab-msg" id="es-m" aria-live="polite"></div>' +
      '<p class="fv-mini"><b>Otro ejemplo, en texto (acróstico):</b> «<b>H</b>oy salimos temprano. <b>U</b>n carro nos espera. <b>Y</b>a tenemos todo. <b>E</b>l viaje es largo.» → la primera letra de cada frase dice <b>HUYE</b>.</p>' +
      '<p class="cita">Fuentes: ' + fuente('https://en.wikipedia.org/wiki/Steganography', 'Wikipedia «Steganography»') + ' (Heródoto, <i>Historias</i>, V, 35) · ' + fuente('https://en.wikipedia.org/wiki/Bit_numbering#Least_significant_bit', '«Least significant bit»') + '</p>';
    function rgb(p) { return 'rgb(' + p[0] + ',' + p[1] + ',' + p[2] + ')'; }
    function pinta(on) {
      q('#es-a', c).innerHTML = px.map(function (p) { return '<span style="background:' + rgb(p) + '"></span>'; }).join('');
      q('#es-b', c).innerHTML = mod.map(function (p, k) { return '<span class="' + (k === on ? 'on' : '') + '" style="background:' + rgb(p) + '"></span>'; }).join('');
    }
    function prepara() {
      var t = (q('#es-t', c).value.toUpperCase().replace(/[^A-Z ]/g, '') || 'A').slice(0, 6); bits = [];
      t.split('').forEach(function (ch) { var b = ch.charCodeAt(0).toString(2).padStart(8, '0'); bits = bits.concat(b.split('').map(Number)); });
      mod = px.map(function (p) { return p.slice(); }); i = 0; pinta(-1); q('#es-i', c).textContent = t.length + ' letras × 8 bits = ' + bits.length + ' píxeles.'; q('#es-m', c).textContent = ''; return t;
    }
    function uno() {
      if (i >= bits.length) return false; var p = mod[i], a = p[2]; p[2] = (a & ~1) | bits[i];
      q('#es-i', c).innerHTML = 'Píxel ' + (i + 1) + ': azul ' + a + ' = ' + a.toString(2).padStart(8, '0') + ' → ' + p[2] + ' = ' + p[2].toString(2).padStart(7 + 1, '0').slice(0, 7) + '<b class="fv-ans">' + bits[i] + '</b> (letra ' + (Math.floor(i / 8) + 1) + ', bit ' + (i % 8 + 1) + ')';
      pinta(i); i++; return true;
    }
    q('#es-t', c).addEventListener('input', function () { alto(); prepara(); });
    c.addEventListener('click', function (e) {
      var b = e.target.closest('[data-fa]'); if (!b) return; var a = b.dataset.fa; alto();
      if (a === 'es-0') prepara();
      else if (a === 'es-p') { if (i >= bits.length) prepara(); if (RM) { while (uno()) { } pinta(-1); } else cada(function () { if (!uno()) { alto(); pinta(-1); } }, 160); }
      else { var s = ''; for (var k = 0; k + 7 < i; k += 8) { var v = 0; for (var j = 0; j < 8; j++) v = v * 2 + (mod[k + j][2] & 1); s += String.fromCharCode(v); } X(q('#es-m', c), s ? 'Leyendo el último bit del azul de cada píxel: <b class="fv-ans">' + esc(s) + '</b>' : 'Todavía no hay letras completas ocultas. Presiona «Ocultar bit a bit».', !s); }
    });
    prepara();
  }

  /* ================= Claude Shannon ================= */
  function vTeseo(c) {
    var N = 5, D = [[-1, 0], [0, 1], [1, 0], [0, -1]], DN = ['norte', 'este', 'sur', 'oeste'], AR = ['↑', '→', '↓', '←'];
    var muro, mem, raton, meta, fase, pasos, vis, tray;
    function laberinto() {                         /* laberinto perfecto (DFS) con dos pasos extra */
      muro = []; for (var k = 0; k < N * N; k++) muro.push([1, 1, 1, 1]);
      var v = {}, pila = [0]; v[0] = 1;
      while (pila.length) {
        var cel = pila[pila.length - 1], r = Math.floor(cel / N), cc = cel % N, op = [];
        D.forEach(function (d, i) { var rr = r + d[0], c2 = cc + d[1], nn = rr * N + c2; if (rr >= 0 && rr < N && c2 >= 0 && c2 < N && !v[nn]) op.push([i, nn]); });
        if (!op.length) { pila.pop(); continue; }
        var e = op[Math.floor(Math.random() * op.length)]; muro[cel][e[0]] = 0; muro[e[1]][(e[0] + 2) % 4] = 0; v[e[1]] = 1; pila.push(e[1]);
      }
      for (var t = 0; t < 2; t++) { var a = Math.floor(Math.random() * N * N), d = Math.floor(Math.random() * 4), r2 = Math.floor(a / N) + D[d][0], c3 = a % N + D[d][1]; if (r2 >= 0 && r2 < N && c3 >= 0 && c3 < N) { muro[a][d] = 0; muro[r2 * N + c3][(d + 2) % 4] = 0; } }
    }
    function reinicia(borrar) { if (borrar) { mem = []; vis = {}; } raton = 0; fase = mem.length && vis[meta] ? 2 : 1; pasos = 0; tray = [0]; pinta(); }
    function sig(cel) { var r = Math.floor(cel / N), cc = cel % N; return function (d) { return (r + D[d][0]) * N + cc + D[d][1]; }; }
    function paso() {
      if (raton === meta) { if (fase === 1) { fase = 2; msg('¡Encontró el queso en ' + pasos + ' pasos! Los relevadores guardaron la última salida de cada casilla. Presiona de nuevo para la segunda carrera.'); } return false; }
      var d;
      if (fase === 2 && mem[raton] !== undefined) d = mem[raton];
      else { d = vis[raton] && mem[raton] !== undefined ? (mem[raton] + 1) % 4 : 0; var g = 0; while (muro[raton][d] && g < 4) { d = (d + 1) % 4; g++; } mem[raton] = d; }
      vis[raton] = 1; raton = sig(raton)(d); vis[raton] = 1; pasos++; tray.push(raton); pinta();
      if (raton === meta) { if (fase === 1) { msg('¡Encontró el queso en ' + pasos + ' pasos de exploración! Las flechas son la memoria de relevadores: la última dirección de salida de cada casilla. Presiona «Segunda carrera».'); fase = 2; } else msg('Segunda carrera: llegó directo en ' + pasos + ' pasos siguiendo la memoria.', 0, 1); return false; }
      return true;
    }
    function msg(t, mal, ok) { X(q('#ts-m', c), t, mal); }
    c.innerHTML = '<p>En 1950, en los Laboratorios Bell, Shannon construyó <b>Teseo</b>: un ratón de madera con un imán dentro que recorría un laberinto de <b>5 × 5</b> casillas con paredes movibles. Bajo el tablero, un electroimán sobre un carro con motores lo arrastraba, y unos <b>75 relevadores</b> recordaban por dónde había salido de cada casilla. En la primera carrera explora por prueba y error; en la segunda va directo al queso.</p>' +
      '<div class="fv-dos"><svg class="fv-svg" id="ts-svg" viewBox="0 0 330 330" role="img" aria-label="Laberinto de 5 por 5 con el ratón Teseo, el queso y las flechas de memoria"></svg>' +
      '<div><div class="fv-ctl">' + btn('ts-run', 'Reproducir', 'bi-play-fill') + btn('ts-p', 'Un paso', 'bi-skip-end-fill', 1) + btn('ts-2', 'Segunda carrera', 'bi-lightning-charge-fill', 1) + btn('ts-n', 'Mover paredes', 'bi-bricks', 1) + btn('ts-r', 'Borrar memoria', 'bi-arrow-counterclockwise', 1) + '</div>' +
      '<p class="fv-est" id="ts-e" aria-live="polite"></p><div class="lab-msg" id="ts-m" aria-live="polite"></div><p class="fv-mini">Toca una casilla para mover el queso: Teseo tiene que volver a explorar.</p></div></div>' +
      '<p class="cita">Simulación propia; la regla de exploración (girar a la derecha desde la última salida) es una aproximación al circuito de Shannon. Fuentes: ' + fuente('https://www.technologyreview.com/2018/12/19/138508/mighty-mouse/', 'MIT Technology Review «Mighty Mouse» (2018)') + ' · ' + fuente('https://time.com/archive/6618783/science-mouse-with-a-memory/', 'Time «Mouse with a Memory» (1952)') + ' · ' + fuente('https://news.mit.edu/2007/shannon-0530', 'MIT News (2007)') + '</p>';
    var svg = q('#ts-svg', c);
    function pinta() {
      var s = 60, o = 15, h = '<rect x="' + o + '" y="' + o + '" width="300" height="300" fill="#f8fafc" stroke="#0f172a" stroke-width="4"/>';
      for (var k = 0; k < N * N; k++) {
        var r = Math.floor(k / N), cc = k % N, x = o + cc * s, y = o + r * s;
        h += '<rect class="ts-c" data-c="' + k + '" x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" fill="' + (vis[k] ? '#eef2ff' : 'transparent') + '"/>';
        if (mem[k] !== undefined) h += '<text x="' + (x + 48) + '" y="' + (y + 16) + '" text-anchor="middle" font-size="14" font-weight="700" fill="#7c3aed" pointer-events="none">' + AR[mem[k]] + '</text>';
        if (muro[k][0] && r > 0) h += '<line x1="' + x + '" y1="' + y + '" x2="' + (x + s) + '" y2="' + y + '" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>';
        if (muro[k][3] && cc > 0) h += '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + s) + '" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>';
      }
      var mr = Math.floor(meta / N), mc = meta % N, rr = Math.floor(raton / N), rc = raton % N;
      h += '<path d="M' + (o + mc * s + 14) + ' ' + (o + mr * s + 44) + ' l32 0 -6 -22 z" fill="#facc15" stroke="#a16207" stroke-width="2" pointer-events="none"/>';
      h += '<g class="ts-raton" style="transform:translate(' + (o + rc * s + 30) + 'px,' + (o + rr * s + 30) + 'px)" pointer-events="none"><circle r="17" fill="#ef4444" opacity=".18"/><ellipse rx="12" ry="9" fill="#78716c"/><circle cx="-6" cy="-8" r="4" fill="#a8a29e"/><circle cx="6" cy="-8" r="4" fill="#a8a29e"/><circle cx="0" cy="3" r="2" fill="#111"/></g>';
      svg.innerHTML = h;
      q('#ts-e', c).innerHTML = 'Fase: <b>' + (fase === 1 ? '1 · exploración (prueba y error)' : '2 · recorrido aprendido') + '</b> · pasos: ' + pasos + ' · el círculo rojo tenue es el imán bajo el tablero.';
    }
    svg.addEventListener('click', function (e) { var r = e.target.closest('.ts-c'); if (!r) return; alto(); meta = +r.dataset.c; if (meta === 0) meta = N * N - 1; vis[meta] = 0; reinicia(false); fase = 1; pinta(); msg('Queso movido. Teseo vuelve a explorar, partiendo de lo que guardan sus relevadores.'); });
    c.addEventListener('click', function (e) {
      var b = e.target.closest('[data-fa]'); if (!b) return; var a = b.dataset.fa; alto();
      if (a === 'ts-n') { laberinto(); reinicia(true); q('#ts-m', c).textContent = ''; }
      else if (a === 'ts-r') { reinicia(true); q('#ts-m', c).textContent = ''; }
      else if (a === 'ts-p') paso();
      else { if (a === 'ts-2' || raton === meta) { raton = 0; pasos = 0; if (a === 'ts-2' && !vis[meta]) { msg('Primero deja que explore hasta encontrar el queso.', 1); return; } fase = a === 'ts-2' || fase === 2 ? 2 : 1; pinta(); } cada(function () { if (!paso()) alto(); }, RM ? 300 : 160); }
    });
    meta = N * N - 1; laberinto(); reinicia(true);
  }

  function vRele(c) {
    var A = 0, B = 0;
    c.innerHTML = '<p>En su tesis de 1937 Shannon mostró que los circuitos de <b>relevadores</b> (interruptores) obedecen el álgebra de Boole: dos interruptores en <b>serie</b> dejan pasar la corriente solo si ambos están cerrados (A y B); en <b>paralelo</b>, si al menos uno lo está (A o B). Así nació el diseño lógico de las computadoras.</p>' +
      '<div class="fv-ctl">' + btn('rl-a', 'Interruptor A', 'bi-toggle-off', 1) + btn('rl-b', 'Interruptor B', 'bi-toggle-off', 1) + '</div>' +
      '<svg class="fv-svg" id="rl-svg" viewBox="0 0 620 200" role="img" aria-label="Circuitos en serie y en paralelo con un foco cada uno"></svg>' +
      '<div class="table-responsive"><table class="fv-tab" id="rl-t"><thead><tr><th>A</th><th>B</th><th>Serie: A · B</th><th>Paralelo: A + B</th></tr></thead><tbody>' + [[0, 0], [0, 1], [1, 0], [1, 1]].map(function (r) { return '<tr data-r="' + r.join('') + '"><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + (r[0] & r[1]) + '</td><td>' + (r[0] | r[1]) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<p class="cita">Fuente: ' + fuente('https://dspace.mit.edu/handle/1721.1/11173', 'Shannon (1937), «A Symbolic Analysis of Relay and Switching Circuits», MIT') + '</p>';
    function sw(x, y, on) { return on ? '<line x1="' + x + '" y1="' + y + '" x2="' + (x + 50) + '" y2="' + y + '" stroke="#16a34a" stroke-width="5"/>' : '<line x1="' + x + '" y1="' + y + '" x2="' + (x + 44) + '" y2="' + (y - 22) + '" stroke="#dc2626" stroke-width="5"/>'; }
    function foco(x, y, on, t) { return '<circle cx="' + x + '" cy="' + y + '" r="18" fill="' + (on ? '#fde047' : '#e2e8f0') + '" stroke="#0f172a" stroke-width="2"/>' + (on ? '<circle cx="' + x + '" cy="' + y + '" r="28" fill="#fde047" opacity=".35"/>' : '') + '<text x="' + x + '" y="' + (y + 44) + '" text-anchor="middle" font-size="13" font-weight="700">' + t + '</text>'; }
    function pinta() {
      var h = '<text x="10" y="20" font-size="14" font-weight="700">Serie</text><line x1="10" y1="70" x2="40" y2="70" stroke="#0f172a" stroke-width="3"/>' + sw(40, 70, A) + '<line x1="90" y1="70" x2="120" y2="70" stroke="#0f172a" stroke-width="3"/>' + sw(120, 70, B) + '<line x1="170" y1="70" x2="230" y2="70" stroke="#0f172a" stroke-width="3"/>' + foco(250, 70, A && B, 'A · B = ' + (A & B)) +
        '<text x="10" y="44" font-size="12">A</text><text x="120" y="44" font-size="12">B</text>' +
        '<text x="330" y="20" font-size="14" font-weight="700">Paralelo</text><line x1="330" y1="100" x2="360" y2="100" stroke="#0f172a" stroke-width="3"/><line x1="360" y1="60" x2="360" y2="140" stroke="#0f172a" stroke-width="3"/>' + sw(360, 60, A) + sw(360, 140, B) + '<line x1="410" y1="60" x2="460" y2="60" stroke="#0f172a" stroke-width="3"/><line x1="410" y1="140" x2="460" y2="140" stroke="#0f172a" stroke-width="3"/><line x1="460" y1="60" x2="460" y2="140" stroke="#0f172a" stroke-width="3"/><line x1="460" y1="100" x2="530" y2="100" stroke="#0f172a" stroke-width="3"/>' + foco(550, 100, A || B, 'A + B = ' + (A | B)) +
        '<text x="372" y="42" font-size="12">A</text><text x="372" y="122" font-size="12">B</text>';
      q('#rl-svg', c).innerHTML = h;
      qa('[data-fa]', c).forEach(function (b) { var on = b.dataset.fa === 'rl-a' ? A : B; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.querySelector('i').className = 'bi ' + (on ? 'bi-toggle-on' : 'bi-toggle-off'); });
      qa('#rl-t tbody tr', c).forEach(function (t) { t.classList.toggle('on', t.dataset.r === '' + A + B); });
    }
    c.addEventListener('click', function (e) { var b = e.target.closest('[data-fa]'); if (!b) return; if (b.dataset.fa === 'rl-a') A = 1 - A; else B = 1 - B; pinta(); });
    pinta();
  }

  /* ================= Arturo Rosenblueth: conducta con propósito ================= */
  function vRosen(c) {
    var g = 0.15;
    c.innerHTML = '<p>Para Rosenblueth, Wiener y Bigelow (1943), una conducta tiene <b>propósito</b> cuando se dirige a una meta y se corrige con <b>retroalimentación negativa</b>: al tomar un vaso, la vista informa la distancia que falta y la mano la reduce. Si la corrección es excesiva, el movimiento oscila; los autores lo compararon con el temblor de personas con lesiones del cerebelo.</p>' +
      '<label class="fv-mini">Ganancia de la corrección: <input type="range" id="ro-g" min="0.02" max="0.8" step="0.01" value="0.15" class="form-range d-inline-block" style="width:12rem"> <b id="ro-gv">0.15</b></label>' +
      '<div class="fv-ctl">' + ['0.06|Lenta', '0.15|Adecuada', '0.55|Excesiva'].map(function (p) { var s = p.split('|'); return '<button type="button" class="chipx" data-g="' + s[0] + '">' + s[1] + '</button>'; }).join('') + btn('ro-p', 'Reproducir', 'bi-play-fill') + '</div>' +
      '<svg class="fv-svg" id="ro-svg" viewBox="0 0 620 260" role="img" aria-label="Mano que se acerca a un vaso y gráfica de la distancia en el tiempo"></svg><p class="fv-est" id="ro-e" aria-live="polite"></p>' +
      '<p class="cita">Modelo ilustrativo: posición nueva = posición + ganancia × (meta − posición observada hace dos instantes). Fuente: ' + fuente('https://www.jstor.org/stable/184878', 'Rosenblueth, Wiener y Bigelow (1943), «Behavior, Purpose and Teleology»') + '</p>';
    function serie() { var x = [0, 0, 0]; for (var t = 3; t < 40; t++) x.push(x[t - 1] + g * (1 - x[t - 3])); return x; }
    function pinta(k) {
      var x = serie(), k2 = k === undefined ? x.length - 1 : k, h = '<rect x="0" y="0" width="620" height="90" fill="#f8fafc"/><rect x="540" y="25" width="26" height="45" rx="4" fill="#bae6fd" stroke="#0369a1" stroke-width="2"/><text x="553" y="85" font-size="11" text-anchor="middle">meta</text>';
      var hx = 40 + 500 * x[k2]; h += '<line x1="20" y1="48" x2="' + hx + '" y2="48" stroke="#d6a77a" stroke-width="12" stroke-linecap="round"/><circle cx="' + hx + '" cy="48" r="13" fill="#e7b98f" stroke="#92400e"/>';
      h += '<line x1="40" y1="240" x2="600" y2="240" stroke="#94a3b8"/><line x1="40" y1="110" x2="600" y2="110" stroke="#dc2626" stroke-dasharray="5 4"/><text x="44" y="106" font-size="11" fill="#dc2626">meta</text>';
      var pts = x.slice(0, k2 + 1).map(function (v, t) { return (40 + t * 14) + ',' + (240 - 125 * Math.max(-0.3, Math.min(1.85, v))); }).join(' ');
      h += '<polyline points="' + pts + '" fill="none" stroke="#7c3aed" stroke-width="3"/><text x="600" y="256" font-size="11" text-anchor="end">tiempo →</text>';
      q('#ro-svg', c).innerHTML = h;
      var osc = x.some(function (v) { return v > 1.15; }), div = Math.abs(x[x.length - 1] - 1) > 0.5;
      q('#ro-e', c).innerHTML = div ? '<b class="fv-ans">La oscilación crece: la corrección es tan fuerte que el sistema se desestabiliza.</b>' : osc ? '<b>Se pasa y regresa varias veces: oscilación (como el temblor descrito en 1943).</b>' : x[12] < 0.8 ? 'Llega, pero lentamente.' : 'Llega a la meta de forma suave: retroalimentación adecuada.';
    }
    function setG(v) { g = +v; q('#ro-g', c).value = g; q('#ro-gv', c).textContent = g.toFixed(2); alto(); pinta(); }
    q('#ro-g', c).addEventListener('input', function () { setG(this.value); });
    c.addEventListener('click', function (e) { var b = e.target.closest('[data-g]'); if (b) setG(b.dataset.g); var p = e.target.closest('[data-fa]'); if (p) { alto(); if (RM) { pinta(); return; } var k = 0; cada(function () { pinta(k++); if (k >= 40) alto(); }, 90); } });
    pinta();
  }

  /* ================= Norbert Wiener ================= */
  function vWiener(c) {
    var fb = true, rumbo = 0, t = 0;
    c.innerHTML = '<p>A Wiener se le llama <b>padre de la cibernética</b> por tres razones documentadas:</p>' +
      '<ol class="fv-razones"><li><b>Dio nombre a la disciplina.</b> En 1948 tomó la palabra griega <i>kybernētēs</i>, «timonel» o «piloto», para titular su libro <i>Cybernetics</i>.</li><li><b>Unificó dos campos:</b> la definió como el estudio del control y la comunicación en el animal y en la máquina.</li><li><b>Puso en el centro la retroalimentación</b>, que estudió durante la guerra en el predictor antiaéreo y con Rosenblueth en la fisiología.</li></ol>' +
      nota('«Padre de la informática».', '«Padre de la cibernética».', 'Las fuentes biográficas (MacTutor, MIT) lo llaman fundador o padre de la cibernética; el título de padre de la computación suele darse a Babbage, y Turing es considerado fundador de la ciencia de la computación teórica.') +
      '<h5 class="fv-h5">El timonel: retroalimentación en acción</h5><p class="fv-mini">El viento desvía el barco. Con retroalimentación, el timonel mira la brújula, compara con el rumbo deseado y gira el timón para reducir la diferencia.</p>' +
      '<div class="fv-ctl">' + btn('wi-f', 'Retroalimentación: sí', 'bi-arrow-repeat') + btn('wi-v', 'Ráfaga de viento', 'bi-wind', 1) + btn('wi-r', 'Reiniciar', 'bi-arrow-counterclockwise', 1) + '</div>' +
      '<div class="fv-dos"><svg class="fv-svg" id="wi-svg" viewBox="0 0 320 240" role="img" aria-label="Barco con timonel y brújula"></svg><svg class="fv-svg" id="wi-lazo" viewBox="0 0 320 240" role="img" aria-label="Lazo de retroalimentación: meta, comparación, timón, barco, brújula"></svg></div><p class="fv-est" id="wi-e" aria-live="polite"></p>' +
      '<p class="cita">Fuentes: ' + fuente('https://archive.org/details/norbert-wiener-cybernetics', 'Wiener (1948), <i>Cybernetics</i>, introducción') + ' · ' + MT('Wiener_Norbert', 'Norbert Wiener') + '</p>';
    var bloques = [['Rumbo deseado', 20, 30], ['Comparar (error)', 170, 30], ['Timón', 230, 120], ['Barco', 160, 200], ['Brújula', 20, 120]];
    function lazo(act) {
      var h = '<defs><marker id="wi-fl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5 0 10z" fill="#475569"/></marker></defs>';
      var ar = [[110, 45, 170, 45], [260, 60, 280, 115], [280, 150, 230, 200], [160, 210, 80, 150], [60, 115, 190, 62]];
      ar.forEach(function (a, i) { if (i === 4 && !fb) return; h += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + a[2] + '" y2="' + a[3] + '" stroke="' + (act === i ? '#dc2626' : '#475569') + '" stroke-width="' + (act === i ? 4 : 2) + '" marker-end="url(#wi-fl)"/>'; });
      bloques.forEach(function (b, i) { var off = i === 4 && !fb; h += '<rect x="' + b[1] + '" y="' + (b[2]) + '" width="' + (i === 1 ? 130 : 90) + '" height="32" rx="8" fill="' + (off ? '#f1f5f9' : act === i ? '#fee2e2' : '#ede9fe') + '" stroke="' + (off ? '#cbd5e1' : '#7c3aed') + '"/><text x="' + (b[1] + (i === 1 ? 65 : 45)) + '" y="' + (b[2] + 21) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + (off ? '#94a3b8' : '#1e293b') + '">' + b[0] + '</text>'; });
      q('#wi-lazo', c).innerHTML = h;
    }
    function pinta() {
      var h = '<rect width="320" height="240" fill="#e0f2fe"/><line x1="160" y1="230" x2="160" y2="10" stroke="#16a34a" stroke-dasharray="6 5" stroke-width="2"/><text x="166" y="22" font-size="11" fill="#166534">rumbo deseado</text>';
      h += '<g style="transform:translate(160px,140px) rotate(' + rumbo + 'deg)"><path d="M0 -45 L18 -10 L14 40 L-14 40 L-18 -10 Z" fill="#92400e" stroke="#451a03" stroke-width="2"/><circle cx="0" cy="15" r="6" fill="#fde68a"/><line x1="0" y1="40" x2="' + (fb ? Math.max(-14, Math.min(14, -rumbo * 0.5)) : 0) + '" y2="56" stroke="#451a03" stroke-width="4"/></g>';
      h += '<circle cx="270" cy="200" r="26" fill="#fff" stroke="#0f172a"/><line x1="270" y1="200" x2="' + (270 + 20 * Math.sin(rumbo * Math.PI / 180)) + '" y2="' + (200 - 20 * Math.cos(rumbo * Math.PI / 180)) + '" stroke="#dc2626" stroke-width="3"/><text x="270" y="172" text-anchor="middle" font-size="10">brújula</text>';
      q('#wi-svg', c).innerHTML = h;
      q('#wi-e', c).innerHTML = 'Desvío: <b>' + rumbo.toFixed(1) + '°</b> · ' + (fb ? 'el timonel corrige.' : '<b class="fv-ans">sin retroalimentación nadie corrige: el desvío permanece o crece.</b>');
    }
    function marcha() {
      alto(); var k = 0;
      cada(function () { var viento = t-- > 0 ? 4 : 0; rumbo += viento + (fb ? -0.35 * rumbo : 0); k++; pinta(); lazo(fb ? k % 5 : 3); if (t <= 0 && (Math.abs(rumbo) < 0.3 || !fb) && k > 30) { alto(); lazo(-1); } }, RM ? 250 : 160);
    }
    c.addEventListener('click', function (e) {
      var b = e.target.closest('[data-fa]'); if (!b) return; var a = b.dataset.fa;
      if (a === 'wi-f') { fb = !fb; b.innerHTML = '<i class="bi bi-arrow-repeat" aria-hidden="true"></i> Retroalimentación: ' + (fb ? 'sí' : 'no'); b.setAttribute('aria-pressed', fb ? 'true' : 'false'); lazo(-1); pinta(); }
      else if (a === 'wi-v') { t = 6; marcha(); } else { alto(); rumbo = 0; t = 0; pinta(); lazo(-1); }
    });
    pinta(); lazo(-1);
  }

  function vPredictor(c) {
    var modo = 'ahora', zig = false;
    c.innerHTML = '<p>Entre 1940 y 1942 Wiener y Julian Bigelow trabajaron en un <b>predictor antiaéreo</b> para el Comité Nacional de Investigación para la Defensa de Estados Unidos. El proyectil tarda varios segundos en llegar: si se apunta a donde está el avión, llega tarde. Hay que <b>predecir</b> dónde estará, usando sus posiciones anteriores. El piloto, además, corrige su rumbo: el sistema avión-piloto-cañón se retroalimenta.</p>' +
      '<div class="fv-ctl"><button type="button" class="chipx on" data-m="ahora">Apuntar a donde está</button><button type="button" class="chipx" data-m="pred">Apuntar a la posición predicha</button><button type="button" class="chipx" data-z="1" aria-pressed="false">El piloto zigzaguea</button>' + btn('pr-f', 'Disparar', 'bi-bullseye') + '</div>' +
      '<svg class="fv-svg" id="pr-svg" viewBox="0 0 620 260" role="img" aria-label="Avión que cruza el cielo y cañón antiaéreo"></svg><div class="lab-msg" id="pr-m" aria-live="polite"></div>' +
      '<p class="cita">Modelo ilustrativo con predicción lineal. Fuentes: ' + MT('Wiener_Norbert', 'Norbert Wiener') + ' · ' + fuente('https://en.wikipedia.org/wiki/Norbert_Wiener', 'Wikipedia «Norbert Wiener»') + ' · Galison, P. (1994), «The Ontology of the Enemy», <i>Critical Inquiry</i>, 21(1).</p>';
    var TV = 26;                                   /* instantes que tarda el proyectil */
    function avion(t) { return [30 + 7 * t, 70 + (zig ? 28 * Math.sin(t / 6) : 0)]; }
    function dib(t, apunta, bala) {
      var p = avion(t), h = '<rect width="620" height="260" fill="#eff6ff"/><rect y="235" width="620" height="25" fill="#86efac"/><g transform="translate(310,235)"><rect x="-22" y="-12" width="44" height="14" fill="#334155"/><line x1="0" y1="-8" x2="' + (apunta ? 30 * (apunta[0] - 310) / Math.hypot(apunta[0] - 310, apunta[1] - 235) : 0) + '" y2="' + (apunta ? -8 + 30 * (apunta[1] - 235) / Math.hypot(apunta[0] - 310, apunta[1] - 235) : -38) + '" stroke="#334155" stroke-width="7"/></g>';
      if (apunta) h += '<circle cx="' + apunta[0] + '" cy="' + apunta[1] + '" r="10" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>';
      h += '<g transform="translate(' + p[0] + ',' + p[1] + ')"><path d="M-18 0 L16 0 L22 -3 L16 -6 L-14 -6 Z M-4 -4 L-10 -18 L-2 -18 L6 -4 Z M-4 -2 L-10 12 L-2 12 L6 -2Z" fill="#1e3a8a"/></g>';
      if (bala) h += '<circle cx="' + bala[0] + '" cy="' + bala[1] + '" r="4" fill="#dc2626"/>';
      q('#pr-svg', c).innerHTML = h;
    }
    function fuego() {
      alto(); var t0 = 22, p0 = avion(t0), p1 = avion(t0 - 3), apunta = modo === 'ahora' ? p0 : [p0[0] + (p0[0] - p1[0]) / 3 * TV, p0[1] + (p0[1] - p1[1]) / 3 * TV];
      var k = 0, fin = function () { var pa = avion(t0 + TV), d = Math.hypot(pa[0] - apunta[0], pa[1] - apunta[1]); dib(t0 + TV, apunta, apunta); X(q('#pr-m', c), d < 16 ? '<b class="fv-ans">¡Impacto!</b> La predicción acertó (error de ' + Math.round(d) + ' unidades).' : 'Falló por ' + Math.round(d) + ' unidades. ' + (modo === 'ahora' ? 'El avión ya no estaba ahí cuando llegó el proyectil.' : 'El piloto cambió de rumbo: Wiener trató el problema con estadística, prediciendo la conducta más probable.'), d >= 16); };
      if (RM) { fin(); return; }
      cada(function () { var f = k / TV; dib(t0 + k, apunta, [310 + (apunta[0] - 310) * f, 227 + (apunta[1] - 227) * f]); if (++k > TV) { alto(); fin(); } }, 70);
    }
    c.addEventListener('click', function (e) {
      var m = e.target.closest('[data-m]'), z = e.target.closest('[data-z]'), f = e.target.closest('[data-fa]');
      if (m) { modo = m.dataset.m; qa('[data-m]', c).forEach(function (b) { b.classList.toggle('on', b === m); }); }
      if (z) { zig = !zig; z.classList.toggle('on', zig); z.setAttribute('aria-pressed', zig ? 'true' : 'false'); dib(22); }
      if (f) fuego();
    });
    dib(22);
  }

  /* ================= Jean Jennings Bartik: el cuarto del ENIAC ================= */
  function vEniac(c) {
    var G = [['Unidad iniciadora y de ciclos', '#0ea5e9'], ['Programador maestro', '#8b5cf6'], ['Acumuladores (20)', '#f59e0b'], ['Multiplicador', '#22c55e'], ['Divisor y raíz cuadrada', '#14b8a6'], ['Tablas de funciones', '#ec4899'], ['Transmisor de constantes (lector IBM)', '#64748b'], ['Impresora (perforadora IBM)', '#475569'], ['Otros paneles', '#cbd5e1']];
    /* 40 paneles en U: 16 a la izquierda, 8 al fondo, 16 a la derecha (distribución ilustrativa) */
    var tipo = []; for (var k = 0; k < 40; k++) tipo.push(k < 2 ? 0 : k < 4 ? 1 : k < 14 ? 2 : k < 17 ? 3 : k < 18 ? 4 : k < 21 ? 5 : k < 31 ? 2 : k < 34 ? 6 : k < 37 ? 7 : 8);
    var pan = []; for (var i = 0; i < 40; i++) { var x, y, w = 14, h = 26; if (i < 16) { x = 70; y = 330 - i * 16; w = 20; h = 14; } else if (i < 24) { x = 100 + (i - 16) * 22; y = 60; w = 20; h = 20; } else { x = 290; y = 74 + (i - 24) * 16; w = 20; h = 14; } pan.push([x, y, w, h]); }
    var fase = 0, n = 0;
    c.innerHTML = '<p>La <b>ENIAC</b> (Universidad de Pensilvania, presentada en febrero de 1946) ocupaba un cuarto entero: <b>40 paneles</b> de unos 2.4 m de alto acomodados en <b>forma de U</b>, unos <b>18 000 tubos de vacío</b> (17 468) y unas <b>30 toneladas</b>. No tenía programa guardado: se programaba <b>conectando cables y girando interruptores</b>. Primero se diseña el cuarto y luego se construye.</p>' +
      '<div class="fv-ctl" role="group" aria-label="Fases">' + ['1. Diseño', '2. Construir', '3. Programar', '4. Ejecutar'].map(function (t, i) { return '<button type="button" class="chipx' + (i ? '' : ' on') + '" data-f="' + i + '" aria-pressed="' + (i ? 'false' : 'true') + '">' + t + '</button>'; }).join('') + btn('en-r', 'Reiniciar', 'bi-arrow-counterclockwise', 1) + '</div>' +
      '<div class="fv-dos fv-dos--en"><svg class="fv-svg" id="en-svg" viewBox="0 0 380 400" role="img" aria-label="Plano del cuarto de la ENIAC visto desde arriba"></svg><div><p class="fv-est" id="en-e" aria-live="polite"></p><ul class="fv-ley2">' + G.map(function (g) { return '<li><i style="background:' + g[1] + '"></i>' + g[0] + '</li>'; }).join('') + '<li><i style="background:#fb923c;border-radius:50%"></i>Programadora (Jean Jennings Bartik)</li></ul></div></div>' +
      nota('La U medía unos 30 m de largo.', 'Unos 24 m (80 pies) de paneles al frente, en un cuarto de unos 9 × 15 m.', 'La Universidad de Pensilvania da 80 pies para la U y un cuarto de 30 × 50 pies; la cifra de 100 pies (30 m) aparece en otras fuentes. Se usa la de la universidad que la construyó.') +
      '<p class="cita">El orden de los paneles es ilustrativo; el número de paneles, la forma en U, los 20 acumuladores y el uso de tarjetas IBM son históricos. Fuentes: ' + fuente('https://www.seas.upenn.edu/about/history-heritage/eniac/', 'Penn Engineering «ENIAC»') + ' · ' + fuente('https://en.wikipedia.org/wiki/ENIAC', 'Wikipedia «ENIAC»') + '</p>';
    var svg = q('#en-svg', c), E = q('#en-e', c);
    var TX = ['<b>Diseño.</b> Cuarto de unos 9 × 15 m. Los 40 paneles (≈ 0.6 m de ancho cada uno) se alinean en U: 16 a cada lado y 8 al fondo, unos 24 m en total. En medio queda el pasillo de trabajo; las tablas de funciones tienen ruedas.',
      '<b>Construir.</b> Se colocan los paneles uno por uno. Cada acumulador guardaba un número de 10 dígitos con tubos de vacío; los 20 acumuladores eran su memoria de trabajo.',
      '<b>Programar.</b> Las programadoras conectaban con cables los paneles que debían comunicarse y fijaban los interruptores de cada unidad a partir de diagramas, sin manuales. Preparar un problema podía tomar días.',
      '<b>Ejecutar.</b> El lector IBM entra datos en tarjetas perforadas; los pulsos viajan entre paneles (unas 5 000 sumas por segundo), las lucecitas de los acumuladores muestran los números y la perforadora IBM saca los resultados en tarjetas.'];
    function dib() {
      var h = '<rect x="20" y="20" width="340" height="360" fill="#f8fafc" stroke="#0f172a" stroke-width="3"/>';
      if (fase === 0) h += '<g font-size="12" fill="#0369a1"><line x1="20" y1="392" x2="360" y2="392" stroke="#0369a1"/><text x="190" y="388" text-anchor="middle">≈ 9 m (30 pies)</text><line x1="8" y1="20" x2="8" y2="380" stroke="#0369a1"/><text x="14" y="200" transform="rotate(-90 14 200)" text-anchor="middle">≈ 15 m (50 pies)</text></g><path d="M80 345 L80 70 L300 70 L300 345" fill="none" stroke="#94a3b8" stroke-width="20" stroke-dasharray="6 4" opacity=".6"/><text x="190" y="210" text-anchor="middle" font-size="13" fill="#334155">40 paneles en U ≈ 24 m</text><text x="190" y="228" text-anchor="middle" font-size="11" fill="#64748b">16 + 8 + 16</text>';
      var vis = fase === 0 ? 0 : fase === 1 ? n : 40;
      for (var i = 0; i < vis; i++) { var p = pan[i], col = G[tipo[i]][1], luz = fase === 3 && tipo[i] === 2 && Math.random() < 0.5; h += '<rect x="' + p[0] + '" y="' + p[1] + '" width="' + p[2] + '" height="' + p[3] + '" fill="' + col + '" stroke="#0f172a" stroke-width="1"' + (fase === 1 && i === n - 1 && !RM ? ' class="fv-pop"' : '') + '/>' + (luz ? '<circle cx="' + (p[0] + p[2] / 2) + '" cy="' + (p[1] + p[3] / 2) + '" r="3" fill="#fef08a"/>' : ''); }
      if (fase >= 2) {
        h += '<g fill="none" stroke-width="2.5"><path d="M92 300 C150 300,150 120,112 82" stroke="#dc2626"/><path d="M92 240 C200 250,270 220,288 170" stroke="#2563eb"/><path d="M200 82 C200 200,260 260,288 300" stroke="#16a34a"/></g>';
        h += '<g transform="translate(' + (fase === 2 ? 170 : 190) + ',' + (fase === 2 ? 250 : 300) + ')"' + (fase === 2 && !RM ? ' class="fv-bartik"' : '') + '><circle r="9" fill="#fb923c" stroke="#7c2d12" stroke-width="2"/><text y="24" text-anchor="middle" font-size="11" font-weight="700">Bartik</text></g>';
      }
      if (fase === 3) { var t = (Date.now() / 600) % 1; h += '<rect x="300" y="350" width="40" height="18" fill="#64748b"/><text x="320" y="363" text-anchor="middle" font-size="9" fill="#fff">IBM</text><rect x="' + (345 - 25 * t) + '" y="345" width="16" height="10" fill="#f3e6c4" stroke="#a16207"/><circle cx="' + (80 + 220 * t) + '" cy="' + (t < 0.5 ? 345 - 550 * t : 70) + '" r="5" fill="#fde047" stroke="#ca8a04"/>'; }
      svg.innerHTML = h; E.innerHTML = TX[fase] + (fase === 1 ? ' <b>Paneles: ' + n + ' / 40 · tubos ≈ ' + Math.round(17468 * n / 40).toLocaleString('es-MX') + '</b>' : '');
    }
    function ir(f) {
      alto(); fase = f; qa('[data-f]', c).forEach(function (b) { var on = +b.dataset.f === f; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      if (f === 1) { n = RM ? 40 : 0; dib(); if (!RM) cada(function () { n++; dib(); if (n >= 40) alto(); }, 90); }
      else if (f === 3 && !RM) { dib(); cada(dib, 120); } else dib();
    }
    c.addEventListener('click', function (e) { var b = e.target.closest('[data-f]'); if (b) ir(+b.dataset.f); if (e.target.closest('[data-fa="en-r"]')) ir(0); });
    dib();
  }

  /* ================= Kathleen Booth: lenguaje ensamblador ================= */
  function vBooth(c) {
    var OP = { HALT: '000', LOAD: '001', ADD: '010', SUB: '011', STORE: '100' };
    var PR = [['LOAD', 5], ['ADD', 6], ['STORE', 7], ['HALT', 0]], f = 0, mem, acc, pc, ens;
    c.innerHTML = '<p>Las primeras computadoras solo entienden <b>código de máquina</b>: números binarios. En el <b>lenguaje ensamblador</b>, descrito por Kathleen Booth en 1947, cada instrucción se escribe con una abreviatura (<b>mnemónico</b>) como LOAD o ADD. Al principio la traducción a binario se hacía <b>a mano</b> con una tabla; después la hicieron programas llamados ensambladores.</p>' +
      '<label class="fv-mini">Datos: memoria 5 = <input type="number" id="bo-a" class="form-control d-inline-block" style="width:5rem" value="12" min="0" max="99"> y memoria 6 = <input type="number" id="bo-b" class="form-control d-inline-block" style="width:5rem" value="30" min="0" max="99"></label>' +
      '<div class="fv-asm"><div><h5 class="fv-h5">1. Programa en ensamblador</h5><ol class="fv-src" id="as-src"></ol></div><div><h5 class="fv-h5">Tabla de códigos</h5><table class="fv-tab" id="as-tab"><tbody>' + Object.keys(OP).map(function (k) { return '<tr data-o="' + k + '"><td>' + k + '</td><td class="mono">' + OP[k] + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<div><h5 class="fv-h5">2. Memoria (código de máquina)</h5><ol class="fv-mem" id="as-mem" start="0"></ol></div><div><h5 class="fv-h5">3. Procesador</h5><p class="fv-acc" id="as-acc"></p></div></div>' +
      '<p class="fv-est" id="as-e" aria-live="polite"></p><div class="fv-ctl">' + btn('as-a', '', 'bi-skip-start-fill', 1, 'Paso anterior') + btn('as-s', 'Siguiente paso', 'bi-skip-end-fill') + btn('as-r', 'Reiniciar', 'bi-arrow-counterclockwise', 1) + '</div>' +
      '<p class="cita">Conjunto de instrucciones ilustrativo (3 bits de operación + 5 de dirección); el de la ARC era distinto. Fuentes: ' + MT('Booth_Kathleen', 'Kathleen Booth') + ' · ' + fuente('https://en.wikipedia.org/wiki/Assembly_language', 'Wikipedia «Assembly language»') + ' · ' + fuente('https://www.theregister.com/2022/10/29/kathleen_booth_obit/', 'The Register (2022)') + '</p>';
    function bin(n, b) { return (n >>> 0).toString(2).padStart(b, '0'); }
    /* pasos: 0 inicio; 1–4 ensamblar línea; 5 cargar; 6–9 ejecutar */
    function estado() {
      var A = Math.max(0, Math.min(99, Math.round(+q('#bo-a', c).value || 0))), B = Math.max(0, Math.min(99, Math.round(+q('#bo-b', c).value || 0)));
      mem = new Array(8).fill(null); ens = []; acc = 0; pc = -1; var txt = 'El programa suma memoria 5 + memoria 6 y guarda el resultado en la memoria 7.', lin = -1, op = '';
      for (var s = 1; s <= Math.min(f, 4); s++) { ens.push(OP[PR[s - 1][0]] + bin(PR[s - 1][1], 5)); lin = s - 1; op = PR[s - 1][0]; txt = 'Ensamblado a mano: ' + PR[s - 1][0] + ' → <b class="mono">' + OP[op] + '</b> y dirección ' + PR[s - 1][1] + ' → <b class="mono">' + bin(PR[s - 1][1], 5) + '</b>.'; }
      if (f >= 5) { ens.forEach(function (w, i) { mem[i] = w; }); mem[5] = bin(A, 8); mem[6] = bin(B, 8); txt = 'El código se introduce en la memoria (en la época, con cinta de papel o interruptores). Las direcciones 5 y 6 guardan los datos.'; lin = -1; op = ''; }
      for (var e = 6; e <= f; e++) {
        var k = e - 6, ins = PR[k]; pc = k; op = ins[0]; lin = k;
        if (op === 'LOAD') { acc = A; txt = 'LOAD 5: copia la memoria 5 al acumulador → ' + acc + '.'; }
        else if (op === 'ADD') { acc = A + B; txt = 'ADD 6: suma la memoria 6 al acumulador → ' + A + ' + ' + B + ' = ' + acc + '.'; }
        else if (op === 'STORE') { mem[7] = bin(acc, 8); txt = 'STORE 7: guarda el acumulador en la memoria 7 → ' + mem[7] + '₂ = ' + acc + '.'; }
        else txt = 'HALT: la máquina se detiene. <b class="fv-ans">Resultado en memoria 7: ' + (A + B) + '</b>.';
      }
      q('#as-src', c).innerHTML = PR.map(function (p, i) { return '<li class="' + (i === lin ? 'on' : '') + '"><span class="mono">' + p[0] + (p[0] === 'HALT' ? '' : ' ' + p[1]) + '</span>' + (ens[i] ? ' <span class="fv-flecha">→ <b class="mono">' + ens[i] + '</b></span>' : '') + '</li>'; }).join('');
      q('#as-mem', c).innerHTML = mem.map(function (w, i) { return '<li class="' + (i === pc && f >= 6 ? 'on' : '') + (i === 7 && f >= 8 ? ' out' : '') + '"><span class="mono">' + (w || '········') + '</span></li>'; }).join('');
      q('#as-acc', c).innerHTML = 'Acumulador: <b class="mono">' + bin(acc, 8) + '</b> = ' + acc + (f >= 6 ? ' · instrucción en curso: ' + PR[pc][0] : '');
      qa('#as-tab tr', c).forEach(function (t) { t.classList.toggle('on', t.dataset.o === op && f <= 4); });
      q('#as-e', c).innerHTML = '<b>Paso ' + f + ' de 9.</b> ' + txt;
    }
    c.addEventListener('click', function (e) { var b = e.target.closest('[data-fa]'); if (!b) return; var a = b.dataset.fa; f = a === 'as-s' ? Math.min(9, f + 1) : a === 'as-a' ? Math.max(0, f - 1) : 0; estado(); });
    c.addEventListener('input', function (e) { if (e.target.type === 'number') estado(); });
    estado();
  }

  /* ================= Historias (punto 68) ================= */
  var H = {
    babbage: function () { return hist([['1822', 'Propone la Máquina Diferencial para calcular tablas matemáticas sin los errores de los calculistas humanos; recibe apoyo del gobierno británico.'], ['1834', 'Comienza a diseñar la Máquina Analítica: almacén, molino y tarjetas perforadas.'], ['1840', 'Expone la Máquina Analítica en Turín; Luigi Menabrea publica un artículo (1842) que Ada Lovelace traduce y anota (1843).'], ['1871', 'Muere sin haber terminado ninguna de sus máquinas.'], ['1991', 'El Museo de Ciencias de Londres construye la Máquina Diferencial n.º 2 a partir de sus planos: funciona.']], [MT('Babbage', 'Charles Babbage'), fuente('https://www.computerhistory.org/babbage/', 'Computer History Museum «The Babbage Engine»')]); },
    lovelace: function () { return hist([['1815', 'Nace en Londres; hija del poeta Lord Byron y de Anne Isabella Milbanke, quien la educó en matemáticas.'], ['1833', 'Conoce a Charles Babbage y ve funcionar una parte de la Máquina Diferencial.'], ['1843', 'Publica su traducción del artículo de Menabrea con siete notas (A a G), tres veces más largas que el original.'], ['1852', 'Muere a los 36 años.'], ['1950', 'Turing discute la «objeción de Lady Lovelace» en «Computing Machinery and Intelligence».'], ['1980', 'El Departamento de Defensa de Estados Unidos nombra «Ada» a un lenguaje de programación en su honor.']], [MT('Lovelace', 'Ada Lovelace'), fuente('https://doi.org/10.1093/mind/LIX.236.433', 'Turing (1950)')]); },
    turing: function () { return hist([['1936', 'Publica «On Computable Numbers»: la máquina de Turing.'], ['1939', 'El 4 de septiembre, al día siguiente de que Gran Bretaña declara la guerra, se incorpora a Bletchley Park (Government Code and Cypher School).', 1], ['1939–1940', 'Diseña la Bombe a partir de la «bomba» polaca de Marian Rejewski (1938). La primera, «Victory», funciona en marzo de 1940; Gordon Welchman le añade el tablero diagonal.', 1], ['1940–1942', 'Dirige el Hut 8, encargado de la Enigma naval, clave para proteger los convoyes del Atlántico.', 1], ['1942–1943', 'Viaja a Estados Unidos para colaborar con los criptógrafos aliados; en los Laboratorios Bell conversa con Claude Shannon.', 1], ['1943–1945', 'En Hanslope Park diseña Delilah, un sistema para cifrar la voz.', 1], ['1946', 'Recibe la Orden del Imperio Británico (OBE) por su trabajo en la guerra, que siguió siendo secreto por décadas.'], ['1945–1950', 'Diseña la computadora ACE (National Physical Laboratory) y trabaja en Mánchester; propone el juego de imitación (1950).'], ['1952–1954', 'Es condenado por su homosexualidad y sometido a un tratamiento hormonal; muere en 1954. En 2013 recibe un perdón real póstumo.']], [MT('Turing', 'Alan Turing'), fuente('https://www.turing.org.uk/', 'Hodges, <i>Alan Turing: The Enigma</i> (sitio del autor)'), fuente('https://www.cryptomuseum.com/crypto/bombe/', 'Crypto Museum'), fuente('https://www.bletchleypark.org.uk/', 'Bletchley Park')]); },
    shannon: function () { return hist([['1937', 'Tesis de maestría del MIT: el álgebra de Boole describe los circuitos de relevadores.'], ['1941', 'Entra a los Laboratorios Bell.', 1], ['1941–1945', 'Trabaja en control de tiro antiaéreo (grupo de Hendrik Bode) y en criptografía para el Comité Nacional de Investigación para la Defensa.', 1], ['1943', 'Conversa con Alan Turing en los Laboratorios Bell sobre máquinas que piensan.', 1], ['1945', 'Escribe un informe secreto sobre la teoría matemática de la criptografía; desclasificado, se publica en 1949 como «Communication Theory of Secrecy Systems» e incluye la prueba de que el cifrado de libreta de un solo uso es irrompible.', 1], ['1948', '«A Mathematical Theory of Communication»: la información se mide en bits.'], ['1950', 'Construye a Teseo, el ratón que aprende un laberinto, y describe cómo programar una computadora para jugar ajedrez.']], [MT('Shannon', 'Claude Shannon'), fuente('https://ethw.org/Oral-History:Claude_E._Shannon', 'Historia oral IEEE (1982)'), fuente('https://doi.org/10.1002/j.1538-7305.1949.tb00928.x', 'Shannon (1949)')]); },
    rosenblueth: function () { return hist([['1900', 'Nace en Chihuahua; estudia medicina en México, Berlín y París.'], ['1930', 'Con una beca Guggenheim llega a Harvard a trabajar con Walter B. Cannon, estudioso de la homeostasis.'], ['1942', 'En Nueva York, en una reunión de la Fundación Macy, expone las ideas de retroalimentación y propósito.', 1], ['1943', 'Publica con Wiener y Bigelow «Behavior, Purpose and Teleology».', 1], ['1944', 'Regresa a México invitado por Ignacio Chávez para dirigir la fisiología del Instituto Nacional de Cardiología.', 1], ['1945–1947', 'Recibe a Wiener en México para investigar juntos.'], ['1961', 'Primer director del Cinvestav del IPN.']], [fuente('https://en.wikipedia.org/wiki/Arturo_Rosenblueth', 'Wikipedia «Arturo Rosenblueth»'), fuente('https://www.revistadelauniversidad.mx/', 'Revista de la Universidad de México (1971)'), fuente('https://archive.org/details/norbert-wiener-cybernetics', 'Wiener (1948)')]) + '<p class="fv-mini">No hay registro de que participara en investigación militar durante la guerra: su trabajo fue de fisiología, en Harvard y en México.</p>'; },
    wiener: function () { return hist([['1913', 'Obtiene el doctorado en Harvard a los 18 años.'], ['1919', 'Entra al MIT, donde trabajará toda su vida.'], ['1940–1942', 'Con Julian Bigelow desarrolla un predictor para la artillería antiaérea con apoyo del Comité Nacional de Investigación para la Defensa: estudia la retroalimentación entre piloto y cañón.', 1], ['1942', 'Su informe secreto sobre predicción y filtrado de series de tiempo (desclasificado y publicado en 1949) funda la teoría del filtrado estadístico.', 1], ['1943', 'Publica con Rosenblueth y Bigelow «Behavior, Purpose and Teleology».', 1], ['1947', 'En «A Scientist Rebels» (<i>The Atlantic</i>) anuncia que no compartirá su trabajo con proyectos militares.'], ['1948', 'Publica <i>Cybernetics</i>, dedicado a Rosenblueth.'], ['1950', '<i>The Human Use of Human Beings</i>: reflexiona sobre el efecto social de las máquinas.']], [MT('Wiener_Norbert', 'Norbert Wiener'), fuente('https://archive.org/details/norbert-wiener-cybernetics', 'Wiener (1948)'), fuente('https://en.wikipedia.org/wiki/Norbert_Wiener', 'Wikipedia «Norbert Wiener»')]); },
    bartik: function () { return hist([['1924', 'Nace en Misuri, Estados Unidos.'], ['1945', 'Al graduarse en matemáticas la contrata el ejército de Estados Unidos como «computadora» humana: calcula a mano tablas de tiro de artillería para el Laboratorio de Investigación Balística.', 1], ['1945', 'Es una de las seis mujeres elegidas para programar la ENIAC, construida para esas tablas de tiro; aprenden a partir de diagramas de bloques, sin manuales.', 1], ['1946', 'Presentación pública de la ENIAC; el trabajo de las programadoras casi no se reconoce.'], ['1947', 'Forma parte del grupo que convierte la ENIAC en una computadora de programa almacenado.'], ['1948–1951', 'Trabaja en BINAC y UNIVAC I.'], ['2008', 'El Computer History Museum la nombra Fellow.']], [MT('Bartik', 'Jean Bartik'), fuente('https://computerhistory.org/profile/jean-jennings-bartik/', 'Computer History Museum'), fuente('https://www.seas.upenn.edu/about/history-heritage/eniac/', 'Penn Engineering')]); },
    booth: function () { return hist([['1922', 'Nace en Stourbridge, Inglaterra.'], ['1944', 'Al terminar matemáticas en Londres entra como oficial científica en el Royal Aircraft Establishment de Farnborough, donde se ensayaban materiales y diseños de aviones.', 1], ['1946', 'Se une en Birkbeck College al grupo de Andrew Booth, con quien construye la ARC.'], ['1947', 'Escribe «Coding for A.R.C.», donde describe el primer lenguaje ensamblador.'], ['1950', 'Se casa con Andrew Booth; construyen SEC y APE(X)C.'], ['1958', 'Publica <i>Programming for an Automatic Digital Calculator</i>.'], ['1962', 'Se muda a Canadá; investiga redes neuronales. Muere en 2022 a los 100 años.']], [MT('Booth_Kathleen', 'Kathleen Booth'), fuente('https://en.wikipedia.org/wiki/Kathleen_Booth', 'Wikipedia «Kathleen Booth»'), fuente('https://www.theregister.com/2022/10/29/kathleen_booth_obit/', 'The Register (2022)')]); }
  };

  var PERS = {
    babbage: ['Charles Babbage', [['Tarjeta perforada', vBabbage]]],
    lovelace: ['Ada Lovelace', [['Programa de la Nota G', vLovelace]]],
    turing: ['Alan Turing', [['Máquina de Turing', vTuringMaq], ['Bombe', vBombe], ['Cifrado', vCifra], ['Esteganografía', vEsteg]]],
    shannon: ['Claude Shannon', [['Ratón Teseo', vTeseo], ['Relevadores y Boole', vRele]]],
    rosenblueth: ['Arturo Rosenblueth', [['Conducta con propósito', vRosen]]],
    wiener: ['Norbert Wiener', [['¿Por qué «padre»?', vWiener], ['Predictor antiaéreo', vPredictor]]],
    bartik: ['Jean Jennings Bartik', [['El cuarto de la ENIAC', vEniac]]],
    booth: ['Kathleen Booth', [['Lenguaje ensamblador', vBooth]]]
  };
  function X(el, t, mal) { el.className = 'lab-msg ' + (mal ? 'lab-msg--aviso' : 'lab-msg--ok'); el.innerHTML = t; }

  var raiz, tabs, cuerpo, tit, actual = '', pest = 0;
  function abre(k, i) {
    if (!PERS[k]) k = 'wiener'; alto(); actual = k; pest = i || 0;
    var L = PERS[k][1].concat([['Historia' + (k === 'babbage' || k === 'lovelace' ? '' : ' y guerra'), null]]);
    tit.textContent = PERS[k][0];
    tabs.innerHTML = L.map(function (t, j) { return '<button type="button" role="tab" id="fv-t' + j + '" aria-controls="fv-b" aria-selected="' + (j === pest ? 'true' : 'false') + '" tabindex="' + (j === pest ? 0 : -1) + '" class="fv-tab-b' + (j === pest ? ' on' : '') + '" data-i="' + j + '">' + t[0] + '</button>'; }).join('');
    cuerpo.setAttribute('aria-labelledby', 'fv-t' + pest);
    var div = document.createElement('div'); div.className = 'fv-pane'; cuerpo.innerHTML = ''; cuerpo.appendChild(div);
    if (L[pest][1]) L[pest][1](div); else div.innerHTML = H[k]();
  }
  function init() {
    raiz = q('#fv'); if (!raiz) return;
    tabs = q('#fv-tabs', raiz); cuerpo = q('#fv-b', raiz); tit = q('#fv-quien', raiz);
    var sel = q('#ej-autor select[name="quien"]'), form = q('#ej-autor form');
    tabs.addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b) { abre(actual, +b.dataset.i); q('[data-i="' + b.dataset.i + '"]', tabs).focus(); } });
    tabs.addEventListener('keydown', function (e) {
      var n = tabs.children.length, d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault();
      var j = (pest + d + n) % n; abre(actual, j); q('[data-i="' + j + '"]', tabs).focus();
    });
    function sync() { if (sel && sel.value !== actual) abre(sel.value, 0); }
    if (sel) { sel.addEventListener('change', sync); }
    if (form) { form.addEventListener('submit', function () { setTimeout(sync, 0); }); form.addEventListener('click', function (e) { if (e.target.closest('[data-accion="restablecer"]')) setTimeout(sync, 0); }); }
    if (sel) abre(sel.value, 0);               /* en la 1.2 la página abre a la persona elegida al mostrar la pestaña «Su obra» (verificación 102) */
    window.FV_ABRE = abre;                         /* para pruebas */
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); }); else setTimeout(init, 0);
})();
