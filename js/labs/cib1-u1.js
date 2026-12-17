/* LABORATORIOS · Cibernética y Computación I · Unidad 1 (temáticas 1.1 a 1.7).
   Cada temática se registra con CIB.pagina(código, fn) y solo corre en su página. */
(function () {
  'use strict';
  var X = window.MX, C = window.CIB, $ = X.$, $$ = X.$$, el = X.el, esc = X.esc, R = X.R, M = X.M, MD = X.MD;
  var banco = function (gens) { X.banco('#banco-ejercicios', gens, { color: '#7B3FA0' }); };

  /* ================= 1.1 Cibernética ================= */
  var CASOS = {
    termostato: { n: 'Termostato de una casa', ctl: 'la temperatura de la habitación', sen: 'el sensor de temperatura del termostato', cmp: 'el termostato compara la temperatura medida con la deseada', act: 'enciende o apaga la calefacción', info: 'señal eléctrica del sensor', amb: 'la casa y el clima exterior', disc: ['Ingeniería', 'Física', 'Computación'] },
    cuerpo: { n: 'Temperatura del cuerpo humano', ctl: 'la temperatura corporal (cerca de 37 °C)', sen: 'los termorreceptores de la piel y del hipotálamo', cmp: 'el hipotálamo compara con su valor de referencia', act: 'sudoración o escalofríos; dilatación o contracción de vasos sanguíneos', info: 'impulsos nerviosos', amb: 'el aire que rodea a la persona', disc: ['Fisiología', 'Medicina', 'Biología'] },
    auto: { n: 'Persona que conduce un automóvil', ctl: 'la posición del auto dentro del carril', sen: 'los ojos de la persona', cmp: 'el cerebro compara la posición con el centro del carril', act: 'las manos giran el volante', info: 'señales visuales y nerviosas', amb: 'la calle, el tráfico y el clima', disc: ['Psicología', 'Fisiología', 'Ingeniería'] },
    piloto: { n: 'Piloto automático de un avión', ctl: 'el rumbo y la altitud', sen: 'giroscopios, GPS y altímetro', cmp: 'la computadora de vuelo compara con la ruta programada', act: 'mueve alerones, timón y elevadores', info: 'señales digitales', amb: 'la atmósfera y el viento', disc: ['Ingeniería', 'Computación', 'Matemáticas'] },
    glucosa: { n: 'Glucosa en la sangre', ctl: 'la concentración de glucosa en la sangre', sen: 'las células del páncreas', cmp: 'el páncreas detecta si la glucosa está alta o baja', act: 'libera insulina (la baja) o glucagón (la sube)', info: 'hormonas que viajan en la sangre', amb: 'la alimentación y la actividad física', disc: ['Medicina', 'Biología', 'Fisiología'] }
  };
  C.pagina('CIB1-U1-T01', function () {
    X.ejemplo({
      raiz: '#ej-caso', id: 'CIB1-U1-T01-caso', propuesta: { caso: 'termostato' },
      preparar: function (d) { return CASOS[d.caso] || CASOS.termostato; },
      resumen: function (c) { return '<b>' + esc(c.n) + ':</b> se controla ' + esc(c.ctl) + '.'; },
      pasos: function (c) {
        return [
          ['¿Qué se controla?', 'La variable que debe mantenerse cerca de un valor deseado: <b>' + esc(c.ctl) + '</b>.'],
          ['Medir (sensor)', 'La información la obtiene ' + esc(c.sen) + '.'],
          ['Comunicar', 'La información viaja como <b>' + esc(c.info) + '</b>: sin comunicación no hay control.'],
          ['Comparar', esc(c.cmp) + '; la diferencia es el <b>error</b>.'],
          ['Corregir (actuar)', 'Para reducir el error ' + esc(c.act) + '. Después se vuelve a medir: es un ciclo de <b>retroalimentación negativa</b>.'],
          ['Transdisciplina', 'Lo estudian ' + c.disc.join(', ') + '… y el mismo ciclo «medir → comparar → corregir» sirve para todas: por eso la cibernética es <b>transdisciplinaria</b>.']
        ];
      },
      dibujar: function (c, i, raiz) {
        C.sistemaSVG($('svg', raiz), { id: 'caso', ambiente: c.amb, entradas: ['valor deseado', 'medición'], proceso: c.cmp.replace(/^el |^la |^los |^las /, ''), salidas: ['acción correctiva'], retro: 'se mide de nuevo' });
      }
    });
    /* explorador de disciplinas */
    var DISC = ['Matemáticas', 'Ingeniería', 'Computación', 'Física', 'Biología', 'Medicina', 'Psicología', 'Sociología', 'Economía'];
    var APL = [['Termostato', ['Ingeniería', 'Física', 'Computación'], 'mide y corrige la temperatura'], ['Marcapasos', ['Medicina', 'Ingeniería', 'Biología'], 'detecta el ritmo del corazón y lo corrige con impulsos eléctricos'],
      ['Robot industrial', ['Ingeniería', 'Computación', 'Matemáticas', 'Física'], 'sensores de posición corrigen el movimiento del brazo'], ['Redes neuronales', ['Computación', 'Matemáticas', 'Psicología', 'Biología'], 'se inspiran en el modelo de neurona de McCulloch y Pitts (1943)'],
      ['Proyecto Cybersyn', ['Economía', 'Sociología', 'Computación', 'Matemáticas'], 'información de fábricas para decidir en la economía (Chile, 1971–1973)'], ['Homeostasis', ['Biología', 'Medicina', 'Física'], 'el cuerpo regula temperatura, glucosa y agua']];
    var box = $('#trans-chips'), svg = $('#trans-svg'), msg = $('#trans-msg'); if (!box) return;
    box.innerHTML = APL.map(function (a, i) { return '<button type="button" class="chipx" data-i="' + i + '">' + a[0] + '</button>'; }).join('');
    function dib(k) {
      X.clear(svg); var cx = 320, cy = 180, r = 135, a = k == null ? null : APL[k];
      DISC.forEach(function (d, i) {
        var t = -Math.PI / 2 + i * 2 * Math.PI / DISC.length, x = cx + r * Math.cos(t), y = cy + r * Math.sin(t) * 0.92, on = a && a[1].indexOf(d) >= 0;
        if (on) { var p = el('path', { d: 'M' + cx + ' ' + cy + ' L' + x + ' ' + y, stroke: '#7B3FA0', 'stroke-width': 3, class: 'flujo', fill: 'none' }, svg); X.animatePath(p, 600); }
        el('rect', { x: x - 58, y: y - 16, width: 116, height: 32, rx: 16, fill: on ? '#7B3FA0' : '#F3E8FF', stroke: '#C39BD3', 'stroke-width': 2 }, svg);
        el('text', { x: x, y: y + 5, 'text-anchor': 'middle', class: 'sis-txt', fill: on ? '#fff' : '#3B1A57', text: d }, svg);
      });
      el('circle', { cx: cx, cy: cy, r: 54, fill: '#fff', stroke: '#C9A227', 'stroke-width': 4 }, svg);
      el('text', { x: cx, y: cy + 5, 'text-anchor': 'middle', class: 'sis-tit', text: 'Cibernética' }, svg);
      if (a) msg.innerHTML = '<b>' + a[0] + ':</b> ' + a[2] + '. Disciplinas: ' + a[1].join(', ') + '.';
    }
    box.addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (!b) return; $$('.chipx', box).forEach(function (x) { x.classList.toggle('on', x === b); }); dib(+b.dataset.i); });
    dib(null); msg.textContent = 'Elige una aplicación.';

    var g1 = C.preg([
      { p: '¿De qué palabra griega se formó el término «cibernética»?', ok: 'κυβερνήτης (kybernētēs): timonel', no: ['κόσμος (kósmos): orden', 'λόγος (lógos): palabra', 'τέχνη (téchnē): arte'], r: 'Wiener explica en <i>Cybernetics</i> (1948) que el nombre viene de κυβερνήτης, «timonel»: quien corrige continuamente el rumbo.' },
      { p: 'El subtítulo del libro de Norbert Wiener (1948) define el campo como el estudio de…', ok: 'el control y la comunicación en el animal y la máquina', no: ['la construcción de computadoras electrónicas', 'la programación de robots industriales', 'la energía eléctrica en los circuitos'], r: 'El título completo es <i>Cybernetics: Or Control and Communication in the Animal and the Machine</i>.' },
      { p: 'En la cibernética, ¿qué es la retroalimentación?', ok: 'Usar información del resultado de una acción para corregir la siguiente acción', no: ['Repetir siempre la misma acción sin medir nada', 'Enviar un mensaje sin esperar respuesta', 'Guardar datos en la memoria de una computadora'], r: 'La retroalimentación cierra el ciclo medir → comparar → corregir.' }
    ], 'concepto');
    var g2 = C.preg([
      { p: '¿Quién usó en 1834 la palabra <i>cybernétique</i> para referirse al arte de gobernar?', ok: 'André-Marie Ampère', no: ['James Clerk Maxwell', 'James Watt', 'Norbert Wiener'], r: 'Ampère la incluyó en su clasificación de las ciencias (<i>Essai sur la philosophie des sciences</i>).' },
      { p: '¿Qué analizó James Clerk Maxwell en «On Governors» (1868)?', ok: 'La estabilidad de los reguladores automáticos', no: ['La velocidad de la luz', 'El primer lenguaje de programación', 'La estructura del ADN'], r: 'Fue el primer análisis matemático de por qué algunos reguladores oscilan.' },
      { p: '¿Qué artículo de 1943 se considera base de la cibernética?', ok: '«Behavior, Purpose and Teleology» de Rosenblueth, Wiener y Bigelow', no: ['«On Computable Numbers» de Turing', '«A Mathematical Theory of Communication» de Shannon', '«On Governors» de Maxwell'], r: 'En él se explica la conducta con propósito mediante retroalimentación negativa.' },
      { p: 'El regulador centrífugo de Watt (1788) es un ejemplo temprano de…', ok: 'control automático con retroalimentación', no: ['computadora programable', 'transmisión de información por radio', 'sistema cerrado sin entradas'], r: 'Si la máquina se acelera, las esferas se separan y cierran la válvula de vapor: mide y corrige.' }
    ], 'antecedentes');
    var g3 = C.preg([
      { p: 'Varias disciplinas estudian el mismo objeto, cada una con su método y sin integrarse. Esto es…', ok: 'multidisciplina', no: ['interdisciplina', 'transdisciplina', 'cibernética'], r: 'En la multidisciplina las disciplinas solo se suman.' },
      { p: 'Se transfieren métodos de una disciplina a otra (por ejemplo, ecuaciones a la biología). Esto es…', ok: 'interdisciplina', no: ['multidisciplina', 'transdisciplina', 'retroalimentación'], r: 'La interdisciplina transfiere métodos.' },
      { p: 'Lo que está entre, a través y más allá de las disciplinas, buscando una comprensión común. Esto es…', ok: 'transdisciplina', no: ['multidisciplina', 'interdisciplina', 'especialización'], r: 'Así la define la Carta de la Transdisciplinariedad (1994).' },
      { p: '¿Por qué se dice que la cibernética es transdisciplinaria?', ok: 'Porque sus conceptos (información, control, retroalimentación) sirven igual para máquinas, seres vivos y sociedades', no: ['Porque solo la estudian los ingenieros', 'Porque nació en una sola universidad', 'Porque no usa matemáticas'], r: 'El mismo esquema medir → comparar → corregir aparece en muchas disciplinas.' }
    ], 'transdisciplina');
    var g4 = function () {
      var k = R.pick(Object.keys(CASOS)), c = CASOS[k], q = R.pick([['sensor (mide)', c.sen], ['actuador (corrige)', c.act]]);
      var otros = Object.keys(CASOS).filter(function (x) { return x !== k; }).map(function (x) { return q[0][0] === 's' ? CASOS[x].sen : CASOS[x].act; });
      return X.opcion('En el caso «' + esc(c.n) + '», ¿qué cumple el papel de <b>' + q[0] + '</b>?', q[1], otros, [['Ciclo', 'Se controla ' + esc(c.ctl) + '. Mide: ' + esc(c.sen) + '. Corrige: ' + esc(c.act) + '.']], { tag: 'caso' });
    };
    banco([g1, g2, g3, g4]);
  });

  /* ================= 1.2 Autores y autoras ================= */
  var P = {
    lovelace: { n: 'Ada Lovelace', v: '1815–1852', pa: 'Inglaterra', a: 1843, o: 'Tradujo al inglés un artículo de Luigi Menabrea sobre la Máquina Analítica de Charles Babbage y le añadió extensas «Notas». La Nota G describe paso a paso cómo la máquina calcularía los números de Bernoulli.', r: 'Se considera uno de los primeros algoritmos pensados para una máquina. Lovelace intuyó que la máquina podía manipular símbolos y no solo números.', f: 'https://mathshistory.st-andrews.ac.uk/Biographies/Lovelace/' },
    turing: { n: 'Alan Turing', v: '1912–1954', pa: 'Inglaterra', a: 1936, o: 'En «On Computable Numbers» (1936) definió la máquina de Turing, modelo matemático de cualquier cálculo mecánico. En la Segunda Guerra Mundial trabajó en Bletchley Park descifrando mensajes de Enigma; en 1950 propuso el «juego de imitación».', r: 'Su modelo es la base teórica de la computadora; participó en el Ratio Club, grupo británico de cibernética, y estudió máquinas que aprenden.', f: 'https://mathshistory.st-andrews.ac.uk/Biographies/Turing/' },
    shannon: { n: 'Claude Shannon', v: '1916–2001', pa: 'Estados Unidos', a: 1937, o: 'En su tesis de maestría del MIT (1937) mostró que el álgebra de Boole sirve para analizar y diseñar circuitos de relevadores. En 1948 publicó «A Mathematical Theory of Communication», donde mide la información en bits.', r: 'La comunicación y la información son pilares de la cibernética; participó en las conferencias Macy.', f: 'https://mathshistory.st-andrews.ac.uk/Biographies/Shannon/' },
    rosenblueth: { n: 'Arturo Rosenblueth', v: '1900–1970', pa: 'México', a: 1943, o: 'Fisiólogo nacido en Chihuahua. Trabajó en Harvard con Walter B. Cannon, estudioso de la homeostasis, y después en el Instituto Nacional de Cardiología. En 1943 publicó con Wiener y Bigelow «Behavior, Purpose and Teleology».', r: 'Coautor de las ideas fundadoras de la cibernética (Wiener le dedicó <i>Cybernetics</i>); fue el primer director del Cinvestav.', f: 'https://es.wikipedia.org/wiki/Arturo_Rosenblueth' },
    bartik: { n: 'Jean Jennings Bartik', v: '1924–2011', pa: 'Estados Unidos', a: 1945, o: 'Una de las seis programadoras originales de la ENIAC, presentada en 1946. El equipo aprendió a programarla sin manuales, a partir de diagramas y del cableado de la máquina. Después trabajó en BINAC y UNIVAC.', r: 'Su trabajo muestra el paso de la teoría a la programación real de máquinas que procesan información.', f: 'https://computerhistory.org/profile/jean-jennings-bartik/' },
    booth: { n: 'Kathleen Booth', v: '1922–2022', pa: 'Inglaterra', a: 1947, o: 'Con Andrew Booth construyó en el Birkbeck College las computadoras ARC, SEC y APE(X)C. En el informe «Coding for A.R.C.» (1947) describió el primer lenguaje ensamblador.', r: 'El ensamblador permite escribir instrucciones con abreviaturas en lugar de números binarios: acerca a las personas a la máquina.', f: 'https://mathshistory.st-andrews.ac.uk/Biographies/Booth_Kathleen/' },
    wiener: { n: 'Norbert Wiener', v: '1894–1964', pa: 'Estados Unidos', a: 1948, o: 'Matemático del MIT. En la Segunda Guerra Mundial trabajó con Julian Bigelow en un predictor para la artillería antiaérea, lo que lo llevó a estudiar la retroalimentación. En 1948 publicó <i>Cybernetics</i>.', r: 'Fundador de la disciplina y autor de su nombre.', f: 'https://mathshistory.st-andrews.ac.uk/Biographies/Wiener_Norbert/' }
  };
  var ORDEN = ['lovelace', 'turing', 'shannon', 'rosenblueth', 'bartik', 'booth', 'wiener'];
  var CONEX = { 'rosenblueth|wiener': 'Coautores de «Behavior, Purpose and Teleology» (1943); Wiener dedicó <i>Cybernetics</i> a Rosenblueth.', 'shannon|wiener': 'Ambos publicaron en 1948 obras sobre información y comunicación y coincidieron en las conferencias Macy.',
    'lovelace|turing': 'En «Computing Machinery and Intelligence» (1950) Turing discute la «objeción de Lady Lovelace»: que una máquina solo hace lo que se le ordena.', 'shannon|turing': 'Se conocieron en los Laboratorios Bell en 1943, durante la guerra, y conversaron sobre máquinas que piensan.',
    'bartik|booth': 'Ambas programaron algunas de las primeras computadoras electrónicas (ENIAC y ARC) en la década de 1940.' };
  function ficha(k) { var p = P[k]; return '<article class="tarjeta tarjeta--def persona"><h4>' + p.n + ' <small class="text-muted">(' + p.v + ', ' + p.pa + ')</small></h4><p><b>' + p.a + '.</b> ' + p.o + '</p><p class="mb-1"><b>Relación con la cibernética:</b> ' + p.r + '</p><p class="cita mb-0"><a href="' + p.f + '" target="_blank" rel="noopener">Fuente biográfica</a></p></article>'; }
  C.pagina('CIB1-U1-T02', function () {
    var lt = $('#ltiempo'), pe = $('#persona');
    lt.innerHTML = ORDEN.map(function (k) { return '<button type="button" data-k="' + k + '" aria-pressed="false"><span>' + P[k].a + '</span>' + P[k].n + '</button>'; }).join('');
    lt.addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (!b) return; $$('button', lt).forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); pe.innerHTML = ficha(b.dataset.k); });
    lt.querySelector('button').click();
    X.ejemplo({
      raiz: '#ej-autor', id: 'CIB1-U1-T02-autor', propuesta: { quien: 'rosenblueth' },
      preparar: function (d) { return P[d.quien] || P.wiener; },
      resumen: function (p) { return '<b>' + p.n + '</b> · ' + p.v + ' · ' + p.pa; },
      pasos: function (p) { return [['Contexto', 'Vivió entre ' + p.v.replace('–', ' y ') + ' (' + p.pa + ').'], ['Obra principal (' + p.a + ')', p.o], ['Relación con la cibernética', p.r], ['Fuente', '<a href="' + p.f + '" target="_blank" rel="noopener">Consulta la biografía completa</a>.']]; }
    });
    var cc = $('#conex-chips'), cm = $('#conex-msg'), sel = [];
    cc.innerHTML = ORDEN.map(function (k) { return '<button type="button" class="chipx" data-k="' + k + '">' + P[k].n + '</button>'; }).join('');
    cc.addEventListener('click', function (e) {
      var b = e.target.closest('[data-k]'); if (!b) return; var k = b.dataset.k;
      sel = sel.indexOf(k) >= 0 ? sel.filter(function (x) { return x !== k; }) : sel.concat([k]).slice(-2);
      $$('.chipx', cc).forEach(function (x) { x.classList.toggle('on', sel.indexOf(x.dataset.k) >= 0); });
      if (sel.length < 2) { cm.className = 'lab-msg'; cm.textContent = 'Elige otra persona.'; return; }
      var key = sel.slice().sort().join('|'), t = CONEX[key];
      if (t) X.okMsg(cm, '🔗 ' + t); else X.aviso(cm, 'No se documenta una colaboración directa entre ' + P[sel[0]].n + ' y ' + P[sel[1]].n + ', aunque ambas obras forman parte de la historia de la cibernética y la computación.');
    });
    var quien = function () { var k = R.pick(ORDEN), p = P[k]; return X.opcion('¿Quién realizó esta obra? <br><i>' + p.o.replace(p.n, '…') + '</i>', p.n, ORDEN.filter(function (x) { return x !== k; }).map(function (x) { return P[x].n; }), [['Respuesta', p.n + ' (' + p.v + '). ' + p.r]], { tag: 'obra' }); };
    var cuando = function () { var s = R.shuffle(ORDEN).slice(0, 2), a = P[s[0]], b = P[s[1]], pri = a.a < b.a ? a : b; return X.opcion('¿Qué ocurrió primero?', pri.n + ' (' + pri.a + ')', [(pri === a ? b : a).n + ' (' + (pri === a ? b : a).a + ')'], [['Cronología', a.n + ': ' + a.a + ' · ' + b.n + ': ' + b.a + '.']], { tag: 'cronología' }); };
    var g3 = C.preg([
      { p: '¿Qué persona mexicana es coautora de las ideas fundadoras de la cibernética?', ok: 'Arturo Rosenblueth', no: ['Jean Jennings Bartik', 'Kathleen Booth', 'Claude Shannon'], r: 'Rosenblueth, fisiólogo nacido en Chihuahua, publicó con Wiener y Bigelow en 1943.' },
      { p: '¿A quién se atribuye el primer lenguaje ensamblador?', ok: 'Kathleen Booth', no: ['Ada Lovelace', 'Jean Jennings Bartik', 'Alan Turing'], r: 'Lo describió en «Coding for A.R.C.» (1947).' },
      { p: '¿Qué mostró Claude Shannon en su tesis de 1937?', ok: 'Que el álgebra de Boole sirve para diseñar circuitos de relevadores', no: ['Cómo descifrar la máquina Enigma', 'Cómo programar la ENIAC', 'Cómo calcular los números de Bernoulli'], r: 'Su tesis «A Symbolic Analysis of Relay and Switching Circuits» unió lógica y electrónica.' },
      { p: '¿Qué computadora programó Jean Jennings Bartik con otras cinco mujeres?', ok: 'ENIAC', no: ['ARC', 'Máquina Analítica', 'Colossus'], r: 'Fueron las seis programadoras originales de la ENIAC (1945–1946).' },
      { p: 'La Nota G de Ada Lovelace describe un procedimiento para calcular…', ok: 'los números de Bernoulli', no: ['los números primos', 'las raíces cuadradas', 'el número π'], r: 'Se publicó en 1843 como parte de sus notas a la traducción del artículo de Menabrea.' }
    ], 'obras');
    banco([quien, cuando, g3]);
  });

  /* ================= 1.3 Sistemas ================= */
  C.pagina('CIB1-U1-T03', function () {
    var partes = function (s) { return String(s || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean); };
    X.ejemplo({
      raiz: '#ej-sis', id: 'CIB1-U1-T03-sis', propuesta: { nombre: 'Planta', ent: 'luz solar, agua, CO₂', pro: 'fotosíntesis', sal: 'oxígeno, glucosa', amb: 'suelo, aire y Sol', ret: 'los estomas se cierran si falta agua', ori: 'natural', rel: 'abierto' },
      validar: function (d) { if (!d.nombre.trim() || !d.pro.trim()) return 'Escribe al menos el nombre del sistema y su proceso.'; return null; },
      resumen: function (d) { return '<b>' + esc(d.nombre) + '</b>: sistema ' + d.ori + ' y ' + d.rel + '.'; },
      pasos: function (d) {
        var e = partes(d.ent), s = partes(d.sal);
        return [['Límite', 'Se decide qué queda dentro del sistema «' + esc(d.nombre) + '» y qué queda fuera.'], ['Entradas', e.length ? esc(e.join(', ')) : 'Sin entradas declaradas.'], ['Proceso', 'Transforma las entradas: ' + esc(d.pro) + '.'], ['Salidas', s.length ? esc(s.join(', ')) : 'Sin salidas declaradas.'],
          ['Ambiente', esc(d.amb || '—') + '.'], ['Retroalimentación', d.ret ? esc(d.ret) + '.' : 'No se declaró retroalimentación.'],
          ['Clasificación', 'Por su origen es <b>' + d.ori + '</b>; por su relación con el ambiente es <b>' + d.rel + '</b>' + (d.rel === 'cerrado' && e.length > 1 ? '. Revisa: declaraste varias entradas, lo que indica un sistema abierto.' : '.')]];
      },
      dibujar: function (d, i, raiz) { C.sistemaSVG($('svg', raiz), { id: 'sis', ambiente: d.amb, entradas: partes(d.ent), proceso: d.pro, salidas: partes(d.sal), retro: d.ret }); }
    });
    var LS = [['Un bosque', 'natural', 'abierto'], ['Una célula', 'natural', 'abierto'], ['Un refrigerador', 'artificial', 'abierto'], ['Una computadora', 'artificial', 'abierto'], ['Un termo bien sellado (aproximación)', 'artificial', 'cerrado'], ['Un lago', 'natural', 'abierto'], ['Una escuela', 'artificial', 'abierto'], ['El universo (no tiene ambiente exterior)', 'natural', 'cerrado']];
    var box = $('#clasif');
    box.innerHTML = X.htable(['Sistema', 'Origen', 'Relación con el ambiente'], LS.map(function (s, i) { return [s[0], '<div class="mx-opciones" data-i="' + i + '" data-c="o"><button type="button" class="chipx mx-op" data-v="natural">Natural</button><button type="button" class="chipx mx-op" data-v="artificial">Artificial</button></div>', '<div class="mx-opciones" data-i="' + i + '" data-c="r"><button type="button" class="chipx mx-op" data-v="abierto">Abierto</button><button type="button" class="chipx mx-op" data-v="cerrado">Cerrado</button></div>']; })) + '<p class="lab-msg" id="clasif-msg"></p>';
    box.addEventListener('click', function (e) {
      var b = e.target.closest('.mx-op'); if (!b) return; var g = b.parentNode, s = LS[+g.dataset.i], ok = b.dataset.v === (g.dataset.c === 'o' ? s[1] : s[2]);
      $$('.mx-op', g).forEach(function (x) { x.classList.remove('ok', 'mal'); }); b.classList.add(ok ? 'ok' : 'mal');
      var bien = $$('.mx-op.ok', box).length; $('#clasif-msg').innerHTML = 'Aciertos: <b>' + bien + '</b> de ' + (LS.length * 2) + '.';
    });
    var SIS = [{ n: 'una planta', e: 'luz solar y agua', p: 'fotosíntesis', s: 'oxígeno', a: 'el suelo y el aire' }, { n: 'una computadora', e: 'datos del teclado', p: 'procesamiento en el CPU', s: 'imagen en la pantalla', a: 'el usuario y la red eléctrica' }, { n: 'un automóvil', e: 'gasolina', p: 'combustión en el motor', s: 'movimiento y gases', a: 'la calle y el aire' }, { n: 'el sistema digestivo', e: 'alimentos', p: 'digestión', s: 'nutrientes y desechos', a: 'el resto del cuerpo' }, { n: 'una fábrica de pan', e: 'harina y energía', p: 'amasado y horneado', s: 'pan', a: 'el mercado y los proveedores' }];
    var gEl = function () { var s = R.pick(SIS), k = R.pick([['entrada', s.e], ['proceso', s.p], ['salida', s.s], ['ambiente', s.a]]); return X.opcion('En el sistema «' + s.n + '», ¿qué elemento es <b>' + esc(k[1]) + '</b>?', k[0], ['entrada', 'proceso', 'salida', 'ambiente'], [['Elementos', 'Entrada: ' + esc(s.e) + ' · Proceso: ' + esc(s.p) + ' · Salida: ' + esc(s.s) + ' · Ambiente: ' + esc(s.a) + '.']], { tag: 'elementos' }); };
    var gCl = function () { var s = R.pick(LS), q = R.pick([['origen', s[1], ['natural', 'artificial']], ['relación con el ambiente', s[2], ['abierto', 'cerrado']]]); return X.opcion('Clasifica por su ' + q[0] + ': <b>' + s[0] + '</b>', q[1], q[2], [['Clasificación', s[0] + ': ' + s[1] + ' y ' + s[2] + '.']], { tag: 'clasificación' }); };
    var gCo = C.preg([
      { p: '¿Qué es el ambiente de un sistema?', ok: 'Todo lo que está fuera de su límite pero lo afecta o es afectado por él', no: ['Las partes internas del sistema', 'Solo la naturaleza que lo rodea', 'La salida del sistema'], r: 'El ambiente está fuera del límite y se relaciona con el sistema mediante entradas y salidas.' },
      { p: 'Para Bertalanffy, un sistema es…', ok: 'un complejo de elementos en interacción', no: ['una máquina con motor', 'un conjunto de elementos aislados', 'un programa de computadora'], r: 'Lo esencial son las relaciones entre los elementos.' },
      { p: 'Un sistema que intercambia materia, energía o información con su ambiente es…', ok: 'abierto', no: ['cerrado', 'natural', 'artificial'], r: 'Los seres vivos y las organizaciones son sistemas abiertos.' },
      { p: '¿Qué elemento permite que un sistema se regule a sí mismo?', ok: 'La retroalimentación', no: ['El límite', 'El ambiente', 'La entrada'], r: 'La retroalimentación lleva información de la salida al proceso.' }
    ], 'conceptos');
    banco([gEl, gCl, gCo]);
  });

  /* ================= 1.4 Control ================= */
  function simTermo(d) {
    var r = +d.r, Te = +d.text, a = 0.1, b = 3, A = [[0, +d.t0]], Cc = [[0, +d.t0]], ta = +d.t0, tc = +d.t0, u = 1, filas = [];
    for (var t = 0; t < 60; t++) {
      var ext = d.vent === 'si' && t >= 30 ? Te - 4 : Te, aa = d.vent === "si" && t >= 30 ? 0.14 : a;
      var ua = t < +d.ton ? 1 : 0; ta = ta + aa * (ext - ta) + b * ua;
      if (tc < r - 0.5) u = 1; else if (tc > r + 0.5) u = 0;
      if (t < 12) filas.push([t, X.fmt(tc, 2), X.fmt(r - tc, 2), u ? 'encender' : 'apagar']);
      tc = tc + aa * (ext - tc) + b * u;
      A.push([t + 1, ta]); Cc.push([t + 1, tc]);
    }
    return { A: A, C: Cc, filas: filas, r: r };
  }
  C.pagina('CIB1-U1-T04', function () {
    var svg = $('#lazo-svg'), msg = $('#lazo-msg');
    function lazo(tipo) {
      X.clear(svg); var defs = el('defs', {}, svg), mk = el('marker', { id: 'lz', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto' }, defs); el('path', { d: 'M0 0 L10 5 L0 10 z', fill: '#475569' }, mk);
      var B = [['Referencia r', 10], ['Controlador', 160], ['Actuador', 300], ['Proceso', 440]], y = 80;
      if (tipo === 'cerrado') el('circle', { cx: 140, cy: y + 20, r: 13, fill: '#fff', stroke: '#334155', 'stroke-width': 2 }, svg), el('text', { x: 140, y: y + 25, 'text-anchor': 'middle', class: 'sis-tit', text: 'Σ' }, svg);
      B.forEach(function (b, i) { var w = i === 0 ? 100 : 110, x = i === 0 ? b[1] : b[1] + (tipo === 'cerrado' && i === 1 ? 20 : 0); el('rect', { x: x, y: y, width: w, height: 40, rx: 8, fill: i === 0 ? '#F3E8FF' : '#fff', stroke: '#7B3FA0', 'stroke-width': 2 }, svg); el('text', { x: x + w / 2, y: y + 25, 'text-anchor': 'middle', class: 'sis-txt', text: b[0] }, svg); });
      var ln = function (d, rojo) { el('path', { d: d, fill: 'none', stroke: rojo ? '#C62828' : '#475569', 'stroke-width': 2.5, 'marker-end': 'url(#lz)', class: 'flujo' + (rojo ? ' flujo--retro' : '') }, svg); };
      if (tipo === 'cerrado') { ln('M110 ' + (y + 20) + ' H126'); ln('M153 ' + (y + 20) + ' H178'); } else ln('M110 ' + (y + 20) + ' H158');
      ln('M' + (tipo === 'cerrado' ? 290 : 270) + ' ' + (y + 20) + ' H298'); ln('M410 ' + (y + 20) + ' H438'); ln('M550 ' + (y + 20) + ' H630');
      el('text', { x: 590, y: y + 10, 'text-anchor': 'middle', class: 'sis-txt', text: 'Salida y' }, svg);
      if (tipo === 'cerrado') {
        el('rect', { x: 300, y: 165, width: 110, height: 40, rx: 8, fill: '#E8F6EF', stroke: '#2E7D32', 'stroke-width': 2 }, svg); el('text', { x: 355, y: 190, 'text-anchor': 'middle', class: 'sis-txt', text: 'Sensor' }, svg);
        ln('M590 ' + (y + 20) + ' V185 H412', true); ln('M300 185 H140 V' + (y + 35), true);
        el('text', { x: 150, y: y + 58, class: 'sis-retro', text: '−' }, svg); el('text', { x: 220, y: 158, class: 'sis-retro', text: 'medición (retroalimentación)' }, svg);
        msg.innerHTML = '<b>Lazo cerrado:</b> el sensor mide la salida y el comparador Σ calcula el error ' + M('e=r-y') + '; el controlador actúa según ese error.';
      } else msg.innerHTML = '<b>Lazo abierto:</b> el controlador actúa según un plan (por ejemplo, un tiempo fijo) y nunca mide la salida. Si algo cambia, no se entera.';
      Util.tex(msg);
    }
    $$('[data-lazo]').forEach(function (b) { b.addEventListener('click', function () { $$('[data-lazo]').forEach(function (x) { x.classList.toggle('on', x === b); }); lazo(b.dataset.lazo); }); });
    lazo('abierto');
    X.ejemplo({
      raiz: '#ej-termo', id: 'CIB1-U1-T04-termo', propuesta: { r: '22', t0: '15', text: '8', ton: '4', vent: 'si' },
      validar: function (d) { var n = ['r', 't0', 'text', 'ton'].every(function (k) { return d[k] !== '' && isFinite(+d[k]); }); if (!n) return 'Escribe números en todas las casillas.'; if (+d.ton < 0 || +d.ton > 60) return 'Los minutos encendido deben estar entre 0 y 60.'; if (+d.r < 5 || +d.r > 35) return 'Usa una temperatura deseada entre 5 y 35 °C.'; return null; },
      preparar: function (d) { var s = simTermo(d); s.d = d; return s; },
      resumen: function (s) { var fa = s.A[60][1], fc = s.C[60][1]; return 'A los 60 min: lazo abierto ' + X.fmt(fa, 1) + ' °C (error ' + X.fmt(s.r - fa, 1) + ' °C) · lazo cerrado ' + X.fmt(fc, 1) + ' °C (error ' + X.fmt(s.r - fc, 1) + ' °C).'; },
      pasos: function (s) {
        return [['Modelo', 'Cada minuto: ' + M('T_{n+1}=T_n+0.1\\,(T_{ext}-T_n)+3\\,u_n') + ', donde ' + M('u_n=1') + ' si el calefactor está encendido y ' + M('u_n=0') + ' si está apagado.'],
          ['Lazo abierto', 'El calefactor se enciende ' + s.d.ton + ' minutos y se apaga, <b>sin medir</b>. A los 30 min la temperatura es ' + X.fmt(s.A[30][1], 1) + ' °C.'],
          ['Lazo cerrado: regla', 'El termostato mide ' + M('y') + ' y calcula ' + M('e=r-y') + '. Enciende si ' + M('y<r-0.5') + ' y apaga si ' + M('y>r+0.5') + ' (banda para no encender y apagar a cada momento).'],
          ['Primeros minutos (lazo cerrado)', X.htable(['min', 'y (°C)', 'e = r − y', 'acción'], s.filas)],
          ['Perturbación', s.d.vent === 'si' ? 'A los 30 min se abre la ventana: entra aire más frío. El lazo cerrado lo detecta y enciende más seguido; el abierto no reacciona.' : 'Sin perturbación, el lazo abierto solo acierta si el tiempo de encendido se calculó muy bien.'],
          ['Conclusión', 'Error final — abierto: ' + X.fmt(s.r - s.A[60][1], 1) + ' °C; cerrado: ' + X.fmt(s.r - s.C[60][1], 1) + ' °C. La <b>retroalimentación negativa</b> mantiene la salida cerca de la referencia.']];
      },
      dibujar: function (s, i, raiz) {
        var ys = s.A.concat(s.C).map(function (p) { return p[1]; }).concat([s.r]), lo = Math.floor(Math.min.apply(null, ys) - 1), hi = Math.ceil(Math.max.apply(null, ys) + 1);
        C.grafica($('svg', raiz), [{ pts: s.A, color: '#EF6C00' }, { pts: s.C, color: '#2E7D32' }], { x0: 0, x1: 60, y0: lo, y1: hi, xl: 't (min)', yl: 'T (°C)', ref: { y: s.r, et: 'r = ' + s.r + ' °C' }, marcas: s.d.vent === 'si' ? [{ x: 30, et: 'ventana' }] : [] });
      }
    });
    var DEV = [['Tostador que funciona por tiempo', 'abierto'], ['Termostato de un calentador', 'cerrado'], ['Foco con interruptor', 'abierto'], ['Plancha con regulador de temperatura', 'cerrado'], ['Lavadora con programa de tiempo fijo', 'abierto'], ['Tinaco con flotador', 'cerrado'], ['Riego programado a las 7:00 aunque llueva', 'abierto'], ['Control de crucero de un auto', 'cerrado'], ['Regulación de la temperatura del cuerpo', 'cerrado'], ['Semáforo con tiempos fijos', 'abierto']];
    var gTipo = function () { var d = R.pick(DEV); return X.opcion('¿Qué tipo de control tiene: <b>' + d[0] + '</b>?', 'Lazo ' + d[1], ['Lazo abierto', 'Lazo cerrado'], [['Criterio', d[1] === 'cerrado' ? 'Mide la salida y la compara con un valor deseado: lazo cerrado.' : 'Actúa según un plan sin medir el resultado: lazo abierto.']], { tag: 'tipo de control' }); };
    var gErr = function () { var r = R.int(18, 26), y = r + R.pick([-4, -3, -2, -1, 1, 2, 3]), e = r - y; return { enun: 'Un termostato tiene referencia ' + M("r=" + r + "\\text{ °C}") + ' y mide ' + M("y=" + y + "\\text{ °C}") + '. Calcula el error ' + M('e=r-y') + '.', campos: [{ et: 'e (°C) =', v: e }], resp: [['Fórmula', MD('e=r-y')], ['Sustitución', MD('e=' + r + '-' + (y < 0 ? '(' + y + ')' : y) + '=' + e)], ['Acción', e > 0 ? 'El error es positivo: hace falta calor, el calefactor se enciende.' : 'El error es negativo: sobra calor, el calefactor se apaga.']], tag: 'error' }; };
    var gRet = C.preg([
      { p: 'El chillido que se produce cuando un micrófono capta el sonido de su propia bocina es un ejemplo de…', ok: 'retroalimentación positiva', no: ['retroalimentación negativa', 'control de lazo abierto', 'sistema cerrado'], r: 'La salida refuerza la entrada y el sonido se amplifica.' },
      { p: 'El cuerpo suda cuando su temperatura sube y así la baja. Es un ejemplo de…', ok: 'retroalimentación negativa', no: ['retroalimentación positiva', 'control de lazo abierto', 'perturbación'], r: 'La corrección se opone al cambio: estabiliza.' },
      { p: 'En un control de lazo cerrado, ¿qué elemento mide la salida?', ok: 'El sensor', no: ['El actuador', 'La referencia', 'El proceso'], r: 'El sensor envía la medición al comparador.' },
      { p: 'Una ventaja del lazo cerrado sobre el abierto es que…', ok: 'corrige perturbaciones que no se planearon', no: ['no necesita sensores', 'siempre es más barato', 'no usa energía'], r: 'Al medir la salida, detecta y corrige los cambios.' }
    ], 'retroalimentación');
    banco([gTipo, gErr, gRet]);
  });

  /* ================= 1.5 Sustentabilidad ================= */
  var CICLOS = {
    R: { n: ['Temperatura ambiente', 'Uso de aire acondicionado', 'Consumo de electricidad', 'Emisiones de CO₂ (si la electricidad viene de combustibles fósiles)', 'Calentamiento'], s: ['+', '+', '+', '+', '+'], t: 'Ciclo de <b>refuerzo</b>: más calor → más aire acondicionado → más electricidad → más emisiones → más calentamiento. Cada cambio empuja en el mismo sentido.' },
    B: { n: ['Residuos generados', 'Basura visible e inundaciones', 'Conciencia y separación de residuos', 'Reciclaje y compostaje'], s: ['+', '+', '+', '−'], t: 'Ciclo de <b>balance</b>: más residuos → problemas visibles → más conciencia → más reciclaje, que <b>reduce</b> los residuos. El signo − cierra el ciclo y lo estabiliza.' }
  };
  var PRACT = {
    transporte: { e: 'personas que necesitan moverse', p: 'traslado en transporte colectivo o bicicleta', s: 'menos emisiones por persona', c: 'el ciclo de refuerzo de emisiones y calentamiento', d: { Ambiental: 'reduce emisiones y contaminación del aire', Social: 'mejora la salud y el acceso a la ciudad', Económica: 'ahorra en combustible y mantenimiento' } },
    agua: { e: 'lluvia', p: 'captación, filtrado y almacenamiento', s: 'agua para usos domésticos', c: 'la sobreexplotación de acuíferos', d: { Ambiental: 'disminuye la extracción de agua subterránea', Social: 'mejora el acceso al agua', Económica: 'reduce el pago por agua' } },
    residuos: { e: 'residuos del hogar', p: 'separación y compostaje', s: 'composta y materiales reciclables', c: 'la acumulación de basura en rellenos sanitarios', d: { Ambiental: 'menos residuos y emisiones de metano', Social: 'calles más limpias', Económica: 'materiales que vuelven a usarse' } },
    local: { e: 'demanda de alimentos', p: 'compra a productores cercanos', s: 'menos transporte de mercancías', c: 'las emisiones por transporte de larga distancia', d: { Ambiental: 'menos transporte y empaques', Social: 'fortalece a la comunidad local', Económica: 'el dinero se queda en la región' } },
    sombra: { e: 'radiación solar', p: 'sombra y evapotranspiración de las plantas', s: 'calles más frescas', c: 'el ciclo calor → aire acondicionado → emisiones', d: { Ambiental: 'reduce el efecto de isla de calor', Social: 'espacios públicos más sanos', Económica: 'menos gasto en enfriamiento' } }
  };
  C.pagina('CIB1-U1-T05', function () {
    var svg = $('#ciclo-svg'), msg = $('#ciclo-msg');
    function ciclo(k, paso) {
      var c = CICLOS[k], n = c.n.length, cx = 320, cy = 180, r = 128; X.clear(svg);
      var defs = el('defs', {}, svg), mk = el('marker', { id: 'cy', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto' }, defs); el('path', { d: 'M0 0 L10 5 L0 10 z', fill: '#475569' }, mk);
      var P = c.n.map(function (t, i) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + r * 1.45 * Math.cos(a), cy + r * Math.sin(a)]; });
      P.forEach(function (p, i) { var q = P[(i + 1) % n], on = paso == null || i < paso; var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, dx = mx - cx, dy = my - cy, L = Math.hypot(dx, dy) || 1;
        var path = el('path', { d: 'M' + p[0] + ' ' + p[1] + ' Q' + (mx + dx / L * 40) + ' ' + (my + dy / L * 40) + ' ' + q[0] + ' ' + q[1], fill: 'none', stroke: on ? (c.s[i] === '−' ? '#2E7D32' : '#C62828') : '#CBD5E1', 'stroke-width': 2.5, 'marker-end': 'url(#cy)' }, svg);
        el('text', { x: mx + dx / L * 34, y: my + dy / L * 34 + 5, 'text-anchor': 'middle', class: 'sis-tit', fill: c.s[i] === '−' ? '#2E7D32' : '#C62828', text: c.s[i] }, svg); });
      P.forEach(function (p, i) { var on = paso == null || i <= paso; el('rect', { x: p[0] - 92, y: p[1] - 20, width: 184, height: 40, rx: 12, fill: on ? '#fff' : '#F1F5F9', stroke: on ? '#7B3FA0' : '#CBD5E1', 'stroke-width': 2 }, svg); C.wrap(svg, c.n[i].replace(/ \(.*\)/, ''), p[0], p[1] - (c.n[i].replace(/ \(.*\)/, '').length > 22 ? 3 : -4), 22, 'sis-txt'); });
      el('text', { x: cx, y: cy + 8, 'text-anchor': 'middle', class: 'sis-tit', fill: k === 'R' ? '#C62828' : '#2E7D32', text: k }, svg);
      msg.innerHTML = c.t;
    }
    var timer = null, actual = 'R';
    function anima(k) { clearTimeout(timer); actual = k; if (Util.reduceMotion) return ciclo(k); var i = 0; (function f() { ciclo(k, i); if (i++ < CICLOS[k].n.length) timer = setTimeout(f, 900); else ciclo(k); })(); }
    $$('[data-ciclo]').forEach(function (b) { b.addEventListener('click', function () { $$('[data-ciclo]').forEach(function (x) { x.classList.toggle('on', x === b); }); anima(b.dataset.ciclo); }); });
    ciclo('R');
    X.ejemplo({
      raiz: '#ej-practica', id: 'CIB1-U1-T05-practica', propuesta: { pr: 'transporte' },
      preparar: function (d) { var p = PRACT[d.pr] || PRACT.transporte; p.k = d.pr; return p; },
      pasos: function (p) { return [['Entrada', esc(p.e) + '.'], ['Proceso', esc(p.p) + '.'], ['Salida', esc(p.s) + '.'], ['Ciclo que interrumpe', 'Debilita ' + esc(p.c) + '.']].concat(Object.keys(p.d).map(function (k) { return ['Dimensión ' + k.toLowerCase(), esc(p.d[k]) + '.']; })); }
    });
    var gDim = function () { var k = R.pick(Object.keys(PRACT)), p = PRACT[k], dim = R.pick(Object.keys(p.d)); return X.opcion('La práctica «' + esc(p.p) + '» ' + esc(p.d[dim]) + '. ¿Qué dimensión de la sustentabilidad atiende esa consecuencia?', dim, ['Ambiental', 'Social', 'Económica'], [['Dimensiones', 'Ambiental: medio ambiente · Social: bienestar de las personas · Económica: sistemas de producción y costos.']], { tag: 'dimensiones' }); };
    var gCic = C.preg([
      { p: 'Más autos → más tráfico → más tiempo en el auto → más emisiones → más calor → más aire acondicionado en los autos… Este ciclo es de…', ok: 'refuerzo (R)', no: ['balance (B)', 'lazo abierto', 'sistema cerrado'], r: 'Todos los efectos empujan en el mismo sentido y amplifican el problema.' },
      { p: 'Si sube el precio del agua, las personas la ahorran y baja la demanda. Este ciclo es de…', ok: 'balance (B)', no: ['refuerzo (R)', 'retroalimentación positiva', 'lazo abierto'], r: 'La respuesta se opone al cambio: es un ciclo de balance.' },
      { p: 'Un ciclo de refuerzo en un sistema socioambiental corresponde a una…', ok: 'retroalimentación positiva', no: ['retroalimentación negativa', 'entrada', 'perturbación externa'], r: 'Refuerzo = la salida amplifica el cambio.' }
    ], 'ciclos');
    var gCon = C.preg([
      { p: 'Según el Informe Brundtland (1987), el desarrollo sostenible es el que…', ok: 'satisface las necesidades del presente sin comprometer las de las generaciones futuras', no: ['maximiza la producción sin importar los recursos', 'protege el ambiente aunque se detenga la economía', 'solo considera a los países desarrollados'], r: 'Así lo define <i>Nuestro futuro común</i>, documento A/42/427 de la ONU.' },
      { p: '¿Qué Objetivo de Desarrollo Sostenible trata la producción y el consumo responsables?', ok: 'ODS 12', no: ['ODS 1', 'ODS 6', 'ODS 13'], r: 'El ODS 12 busca modalidades de consumo y producción sostenibles.' },
      { p: 'La ola de calor de Europa en 2022 es una crisis socioambiental porque…', ok: 'un fenómeno del ambiente afectó la salud y la economía, y las respuestas sociales vuelven a afectar al ambiente', no: ['solo afectó a los bosques', 'no tuvo relación con la sociedad', 'fue un sistema cerrado'], r: 'Sociedad y ambiente están acoplados por retroalimentación.' }
    ], 'concepto');
    banco([gCon, gDim, gCic]);
  });

  /* ================= 1.6 Modelos ================= */
  function tanque(svg, V, cap, t) {
    X.clear(svg); var h = 220, y0 = 40, w = 150, x0 = 75, f = Math.max(0, Math.min(1, V / cap));
    el('rect', { x: x0, y: y0, width: w, height: h, rx: 10, fill: '#F8FAFC', stroke: '#334155', 'stroke-width': 3 }, svg);
    var agua = el('rect', { x: x0 + 3, y: y0 + h - 3, width: w - 6, height: 0, rx: 6, fill: '#64B5F6', class: 'tanque-agua' }, svg);
    requestAnimationFrame(function () { agua.style.transition = Util.reduceMotion ? 'none' : 'all 1s ease'; agua.setAttribute('y', y0 + h - 3 - (h - 6) * f); agua.setAttribute('height', (h - 6) * f); });
    el('path', { d: 'M150 10 V' + y0, stroke: '#1565C0', 'stroke-width': 6, class: 'flujo' }, svg);
    el('text', { x: 150, y: y0 + h + 24, 'text-anchor': 'middle', class: 'sis-txt', text: 't = ' + X.fmt(t, 2) + ' min · V = ' + X.fmt(V, 1) + ' L' }, svg);
  }
  C.pagina('CIB1-U1-T06', function () {
    X.ejemplo({
      raiz: '#ej-tanque', id: 'CIB1-U1-T06-tanque', propuesta: { q: '15', v0: '40', cap: '200' },
      validar: function (d) { var q = +d.q, v0 = +d.v0, c = +d.cap; if (!(q > 0) || !(c > 0) || !(v0 >= 0)) return 'Escribe un caudal positivo, una capacidad positiva y un volumen inicial no negativo.'; if (v0 >= c) return 'El volumen inicial debe ser menor que la capacidad.'; return null; },
      preparar: function (d) { var q = +d.q, v0 = +d.v0, c = +d.cap; return { q: q, v0: v0, c: c, t: (c - v0) / q }; },
      resumen: function (v) { return 'El tanque se llena en ' + M('t=' + X.fmt(v.t, 2) + '\\text{ min}') + '.'; },
      pasos: function (v) {
        var filas = [], tf = Math.ceil(v.t); for (var k = 0; k <= Math.min(tf, 12); k++) filas.push([k, X.fmt(Math.min(v.c, v.v0 + v.q * k), 1)]);
        var fr = X.toFrac((v.c - v.v0) / v.q, 1000);
        return [['Conceptual', 'Entrada: caudal ' + M('Q') + ' · Proceso: el tanque acumula agua · Salida: volumen ' + M('V') + '.'],
          ['Matemático', MD('V(t)=V_0+Q\\,t=' + v.v0 + '+' + v.q + 't')],
          ['Tiempo de llenado', MD('t=\\dfrac{C-V_0}{Q}=\\dfrac{' + v.c + '-' + v.v0 + '}{' + v.q + '}=' + (fr && fr[1] !== 1 ? '\\dfrac{' + fr[0] + '}{' + fr[1] + '}\\approx ' : '') + X.fmt(v.t, 2) + '\\text{ min}')],
          ['Digital (simulación)', 'La computadora calcula minuto a minuto:' + X.htable(['t (min)', 'V (L)'], filas) + (tf > 12 ? '<p class="mx-nota">… y así hasta el minuto ' + tf + '.</p>' : '')],
          ['Analógico', 'El nivel del agua representa el volumen: su altura es proporcional a ' + M('V') + '. Observa la figura.']];
      },
      dibujar: function (v, i, raiz) { var t = i < 4 ? 0 : v.t; tanque($('#tanque-svg', raiz), v.v0 + v.q * t, v.c, t); }
    });
    var TIPOS = [['La fórmula d = v·t', 'Matemático'], ['Un mapa conceptual del ciclo del agua', 'Conceptual'], ['Una simulación del clima en computadora', 'Digital'], ['Un termómetro de mercurio: la altura de la columna representa la temperatura', 'Analógico'], ['Un diagrama de bloques de un termostato', 'Conceptual'], ['Una hoja de cálculo que calcula una población año por año', 'Digital'], ['La ley de Ohm V = I·R', 'Matemático'], ['Un reloj de manecillas: el ángulo representa la hora', 'Analógico']];
    var box = $('#tipo-modelo');
    box.innerHTML = TIPOS.map(function (t, i) { return '<div class="mb-2"><p class="mb-1">' + esc(t[0]) + '</p><div class="mx-opciones" data-i="' + i + '">' + ['Analógico', 'Digital', 'Matemático', 'Conceptual'].map(function (o) { return '<button type="button" class="chipx mx-op" data-v="' + o + '">' + o + '</button>'; }).join('') + '</div></div>'; }).join('');
    box.addEventListener('click', function (e) { var b = e.target.closest('.mx-op'); if (!b) return; var g = b.parentNode, ok = b.dataset.v === TIPOS[+g.dataset.i][1]; $$('.mx-op', g).forEach(function (x) { x.classList.remove('ok', 'mal'); }); b.classList.add(ok ? 'ok' : 'mal'); });
    var gT = function () { var t = R.pick(TIPOS); return X.opcion('¿Qué tipo de modelo es: <b>' + esc(t[0]) + '</b>?', t[1], ['Analógico', 'Digital', 'Matemático', 'Conceptual'], [['Tipo', t[1] + '.']], { tag: 'tipos' }); };
    var gLl = function () { var q = R.pick([5, 8, 10, 12, 15, 20, 25]), v0 = R.int(0, 8) * 10, c = v0 + q * R.int(4, 15); return { enun: 'Un tanque de ' + c + ' L tiene ' + v0 + ' L y se llena con ' + q + ' L/min. Usa el modelo ' + M('V(t)=V_0+Q\\,t') + ' para calcular el tiempo de llenado.', campos: [{ et: 't (min) =', v: (c - v0) / q }], resp: [['Despeje', MD('t=\\dfrac{C-V_0}{Q}')], ['Sustitución', MD('t=\\dfrac{' + c + '-' + v0 + '}{' + q + '}=' + X.fmt((c - v0) / q, 4) + '\\text{ min}')]], tag: 'matemático' }; };
    var gV = function () { var q = R.pick([4, 6, 9, 12]), v0 = R.int(1, 9) * 5, t = R.int(3, 12); return { enun: 'Con ' + M('V_0=' + v0 + '\\text{ L}') + ' y ' + M('Q=' + q + '\\text{ L/min}') + ', ¿cuántos litros hay a los ' + t + ' minutos?', campos: [{ et: 'V (L) =', v: v0 + q * t }], resp: [['Modelo', MD('V(' + t + ')=' + v0 + '+' + q + '\\cdot ' + t + '=' + (v0 + q * t))]], tag: 'salida' }; };
    var gC = C.preg([
      { p: 'Un modelo es…', ok: 'una representación simplificada de un sistema que conserva lo importante para estudiarlo', no: ['una copia exacta de la realidad', 'un sistema sin entradas ni salidas', 'únicamente una ecuación'], r: 'Todo modelo útil simplifica: conserva lo relevante para su objetivo.' },
      { p: 'Rosenblueth y Wiener (1945) distinguieron dos grandes clases de modelos:', ok: 'materiales y formales', no: ['digitales y binarios', 'naturales y sociales', 'abiertos y cerrados'], r: 'Material: un objeto representa a otro. Formal: una representación lógica o matemática.' },
      { p: 'En el modelo V(t) = V₀ + Q·t del tanque, ¿cuál es la salida?', ok: 'El volumen V', no: ['El caudal Q', 'El tiempo t', 'El volumen inicial V₀'], r: 'Q, V₀ y t son entradas; el modelo calcula V.' }
    ], 'concepto');
    banco([gC, gT, gLl, gV]);
  });

  /* ================= 1.7 Desarrollo de un modelo ================= */
  function simTinaco(d) {
    var cap = +d.cap, n = +d.ini, ent = +d.ent, con = +d.con, lim = cap * (+d.corte) / 100, pts = [[0, n]], abiertos = 0, tCorte = null;
    for (var t = 1; t <= 120; t++) { var ab = n < lim; if (ab) abiertos++; n = Math.max(0, Math.min(cap, n + (ab ? ent : 0) - con)); if (!ab && tCorte === null) tCorte = t - 1; pts.push([t, n]); }
    return { pts: pts, lim: lim, cap: cap, tCorte: tCorte, abiertos: abiertos, d: d };
  }
  C.pagina('CIB1-U1-T07', function () {
    X.ejemplo({
      raiz: '#ej-tinaco', id: 'CIB1-U1-T07-tinaco', propuesta: { cap: '1100', ini: '300', ent: '20', con: '8', corte: '90' },
      validar: function (d) { if (!['cap', 'ini', 'ent', 'con', 'corte'].every(function (k) { return d[k] !== '' && isFinite(+d[k]) && +d[k] >= 0; })) return 'Escribe números no negativos en todas las casillas.'; if (+d.ini > +d.cap) return 'El nivel inicial no puede superar la capacidad.'; if (+d.ent <= 0) return 'La entrada debe ser positiva.'; if (+d.corte < 10 || +d.corte > 100) return 'El corte debe estar entre 10 y 100 %.'; return null; },
      preparar: simTinaco,
      resumen: function (s) { return 'Nivel de corte: ' + X.fmt(s.lim, 1) + ' L. ' + (s.tCorte !== null ? 'El flotador cierra por primera vez en el minuto ' + s.tCorte + '.' : 'En 120 minutos el flotador no llega a cerrar.'); },
      pasos: function (s) {
        var d = s.d, neto = +d.ent - +d.con, tt = neto > 0 ? (s.lim - +d.ini) / neto : null;
        return [['1. Definir', 'Sistema: tinaco de una casa. Objetivo: predecir el nivel de agua y cuándo actúa el flotador.'],
          ['2. Identificar', 'Entradas: agua de la red (' + d.ent + ' L/min). Salida: consumo (' + d.con + ' L/min). Control: flotador. Ambiente: la red y la casa.'],
          ['3. Relacionar', 'Si el nivel es menor que el corte, la válvula está abierta: el nivel cambia ' + M('(' + d.ent + '-' + d.con + ')') + ' L/min; si no, solo baja ' + d.con + ' L/min.'],
          ['4. Representar', MD('N_{t+1}=N_t+' + d.ent + '\\,u_t-' + d.con + ',\\quad u_t=\\begin{cases}1 & N_t<' + X.fmt(s.lim, 1) + '\\\\0 & N_t\\ge ' + X.fmt(s.lim, 1) + '\\end{cases}')],
          ['5. Simular', tt !== null && tt >= 0 ? 'Tiempo hasta el corte: ' + MD('t=\\dfrac{' + X.fmt(s.lim, 1) + '-' + d.ini + '}{' + neto + '}\\approx ' + X.fmt(tt, 2) + '\\text{ min}') + ' Después el nivel oscila cerca del corte: el flotador abre y cierra.' : 'La entrada no supera al consumo: el nivel no sube y el tinaco se vacía.'],
          ['6. Validar y ajustar', 'Se compara con mediciones reales (por ejemplo, marcar el nivel cada 10 min). Si no coinciden, se revisan los supuestos: caudal constante, consumo constante, flotador ideal.']];
      },
      dibujar: function (s, i, raiz) { C.grafica($('svg', raiz), [{ pts: s.pts, color: '#1565C0' }], { x0: 0, x1: 120, y0: 0, y1: s.cap, xl: 't (min)', yl: 'Nivel (L)', ref: { y: s.lim, et: 'corte del flotador' } }); }
    });
    var f = $('#mi-modelo'), sv = $('#mm-svg');
    function dib() { var v = function (n) { return $('[name="' + n + '"]', f).value; }; C.sistemaSVG(sv, { id: 'mm', ambiente: v('s'), entradas: v('e').split(',').map(function (x) { return x.trim(); }).filter(Boolean), proceso: v('p'), salidas: v('o').split(',').map(function (x) { return x.trim(); }).filter(Boolean), retro: v('r') }); }
    f.addEventListener('submit', function (e) { e.preventDefault(); dib(); }); dib();
    var ET = ['Definir el sistema y el objetivo', 'Identificar entradas, salidas, proceso y ambiente', 'Relacionar las variables', 'Representar con diagramas o ecuaciones', 'Simular', 'Validar y ajustar'];
    var gOrd = function () { var k = R.int(0, ET.length - 2); return X.opcion('En el desarrollo de un modelo, ¿qué etapa sigue después de «' + ET[k] + '»?', ET[k + 1], ET.filter(function (x, j) { return j !== k + 1 && j !== k; }), [['Etapas', '<ol class="mb-0">' + ET.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>']], { tag: 'etapas' }); };
    var gTi = function () { var e = R.pick([15, 20, 25, 30]), c = R.pick([5, 8, 10]), ini = R.int(1, 5) * 100, lim = ini + (e - c) * R.int(10, 40); return { enun: 'Un tinaco tiene ' + ini + ' L. Entran ' + e + ' L/min y se consumen ' + c + ' L/min. ¿En cuántos minutos llega a ' + lim + ' L, donde el flotador cierra?', campos: [{ et: 't (min) =', v: (lim - ini) / (e - c) }], resp: [['Cambio neto', MD(e + '-' + c + '=' + (e - c) + '\\text{ L/min}')], ['Tiempo', MD('t=\\dfrac{' + lim + '-' + ini + '}{' + (e - c) + '}=' + ((lim - ini) / (e - c)) + '\\text{ min}')]], tag: 'simulación' }; };
    var gSu = C.preg([
      { p: 'En el modelo del tinaco, «el caudal de entrada es constante» es…', ok: 'un supuesto del modelo', no: ['una salida', 'el objetivo', 'una perturbación'], r: 'Los supuestos simplifican la realidad y deben declararse.' },
      { p: 'Si las predicciones del modelo no coinciden con las mediciones reales, se debe…', ok: 'revisar los supuestos y ajustar el modelo', no: ['cambiar los datos medidos', 'eliminar el modelo sin revisarlo', 'ignorar las mediciones'], r: 'La validación compara el modelo con la realidad.' },
      { p: 'El flotador de un tinaco funciona como un control de…', ok: 'lazo cerrado', no: ['lazo abierto', 'retroalimentación positiva', 'sistema aislado'], r: 'Mide el nivel (salida) y cierra la válvula al llegar a la marca.' }
    ], 'características');
    banco([gOrd, gTi, gSu]);
  });
})();
