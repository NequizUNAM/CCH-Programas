/* ==========================================================================
   Anexo A.3 · Componentes de una computadora en 3D (CIB1-AX03, G35)
   Modelos construidos desde cero con three.js (se descarga con C3D.carga(),
   js/3d/c3d.js): PC de escritorio, laptop y las tres unidades de
   almacenamiento (HDD, SSD SATA y NVMe M.2).
   · Explorar: girar, desarmar y elegir un componente: se separa, se amplía,
     el resto se difumina (dos lienzos: fondo con blur y frente nítido) y
     aparece su ficha.
   · Mantenimiento preventivo y correctivo, paso a paso, para escritorio y
     laptop, con sonidos sintetizados con Web Audio (sin archivos).
   Colores por componente confirmados por el autor (G35); el texto usa un tono
   más oscuro que la pieza (LEC-026). Cada dato de las fichas sale de las
   fuentes de la página (claves S.*); lo que describe «este modelo» es del
   modelo 3D, no una regla general.
   ========================================================================== */
(function () {
  'use strict';
  var RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var GR = Math.PI / 180;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function suave(k) { return k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------------- colores (G35) y su tono de texto ---------------- */
  var COL = { gab: '#64748B', mb: '#15803D', cpu: '#1D4ED8', dis: '#0891B2', ram: '#7C3AED', gpu: '#DC2626', psu: '#EA580C', hdd: '#B45309',
    ssd: '#0D9488', nvme: '#DB2777', fan: '#0284C7', cab: '#CA8A04', bat: '#65A30D', pan: '#4F46E5', pasta: '#94A3B8' };
  /* tono de texto: el color mezclado con #0F172A (comprobado ≥ 4.5:1 sobre blanco y sobre su fondo pastel) */
  function oscuro(hex, f) {
    var a = [1, 3, 5].map(function (i) { return parseInt(hex.substr(i, 2), 16); }), b = [15, 23, 42];
    return '#' + a.map(function (v, i) { return ('0' + Math.round(v + (b[i] - v) * f).toString(16)).slice(-2); }).join('');
  }
  var TXT = {}; Object.keys(COL).forEach(function (k) { TXT[k] = oscuro(COL[k], 0.45); });

  /* ---------------- fuentes ---------------- */
  var S = {
    hpT: 'HP, «How to clean a computer tower»', hpL: 'HP, «How to clean your laptop»', asus: 'ASUS, «How to clean your laptop»', dell: 'Dell, «How to clean air vents»',
    ibm: 'IBM, mantenimiento preventivo y correctivo', sata: 'Wikipedia, «SATA»', m2: 'Wikipedia, «M.2»', pcie: 'Wikipedia, «PCI Express»', nvme: 'Wikipedia, «NVM Express»',
    hdd: 'Wikipedia, «Hard disk drive»', ssd: 'Wikipedia, «Solid-state drive»', pasta: 'Wikipedia, «Thermal paste»', dimm: 'Wikipedia, «DIMM»', atx: 'Wikipedia, «ATX»'
  };

  /* ---------------- fichas ---------------- */
  var INFO = {
    gab: { n: 'Gabinete (chasis)', c: 'gab', q: 'Caja metálica que sostiene y protege todos los componentes.',
      f: 'Da soporte a la tarjeta madre, las unidades y la fuente; con sus ventiladores y rejillas guía el aire que saca el calor.',
      d: ['Este modelo: torre mediana con tapa lateral de vidrio y filtro de polvo al frente.', 'Los filtros de polvo casi siempre se deslizan o se sueltan con un clip.'],
      k: 'Por fuera, paño de microfibra humedecido con alcohol isopropílico al 70 % (nunca se aplica directo al equipo). Los filtros se limpian con aire comprimido o con agua y deben secar por completo antes de volver a ponerlos. Exterior y filtros: cada mes.', s: ['hpT'] },
    chasis: { n: 'Carcasa de la laptop', c: 'gab', q: 'Cuerpo de la laptop; la tapa inferior va atornillada.',
      f: 'Protege los componentes; sus rejillas dejan entrar y salir el aire del ventilador.',
      d: ['Este modelo tiene la rejilla de salida atrás, junto a las aletas del disipador.', 'En el mantenimiento se voltea el equipo y se quitan los tornillos de la tapa inferior.'],
      k: 'Rejillas: aire comprimido en ráfagas cortas, con la lata a unos 15–20 cm (Dell). El aire fuerte muy de cerca puede dañar las aspas del ventilador, y no se usan compresores de aire (ASUS). Abrir algunos modelos puede anular la garantía (HP).', s: ['dell', 'asus', 'hpL'] },
    mb: { n: 'Tarjeta madre (placa base)', c: 'mb', q: 'Circuito impreso principal al que se conectan todos los componentes.',
      f: 'Comunica al procesador con la memoria, las unidades de almacenamiento y las tarjetas de expansión, y reparte la energía que llega de la fuente.',
      d: ['Zócalo del procesador, ranuras de memoria, ranura PCI Express ×16 para la tarjeta de video, ranura M.2 y puertos SATA.', 'Recibe energía por el conector principal de 24 pines y por un conector auxiliar de 8 pines (4 + 4) para el procesador.'],
      k: 'Aire comprimido en ráfagas cortas, de arriba hacia abajo. Antes de tocarla, descárgate de electricidad estática (pulsera antiestática conectada al chasis).', s: ['hpT', 'atx'] },
    mbL: { n: 'Tarjeta madre de la laptop', c: 'mb', q: 'Circuito impreso principal de la laptop, más compacto que el de escritorio.',
      f: 'Une al procesador con la memoria, el almacenamiento, la batería, el teclado y la pantalla.',
      d: ['En este modelo los componentes miran hacia la tapa inferior: por eso se ven al voltear el equipo y quitar la tapa.'],
      k: 'Antes de tocar componentes internos, desconecta el cargador y la batería como indique el manual de servicio del modelo.', s: ['dell', 'asus'] },
    cpu: { n: 'Procesador (CPU)', c: 'cpu', q: 'Circuito integrado que ejecuta las instrucciones de los programas.',
      f: 'Hace los cálculos y coordina el trabajo del resto del equipo; al trabajar produce calor, por eso lleva disipador.',
      d: ['En este modelo de escritorio va montado en un zócalo de la tarjeta madre y se puede retirar.', 'Su tapa metálica recibe la pasta térmica y la base del disipador.'],
      k: 'Si se retira el disipador, la pasta vieja se limpia del procesador y de la base del disipador con alcohol isopropílico de alta concentración (90 % o más) y se pone una capa nueva y delgada.', s: ['hpT'] },
    cpuL: { n: 'Procesador (CPU)', c: 'cpu', q: 'Circuito integrado que ejecuta las instrucciones de los programas.',
      f: 'Hace los cálculos del equipo; su calor sale por un tubo de calor hacia las aletas y el ventilador.',
      d: ['En este modelo de laptop va soldado a la tarjeta madre: no se cambia por separado.'],
      k: 'Su pasta térmica solo se cambia al abrir el sistema de enfriamiento; ASUS recomienda su centro de servicio cuando hay polvo dentro del disipador.', s: ['asus'] },
    pasta: { n: 'Pasta térmica', c: 'pasta', q: 'Material de interfaz térmica que se unta entre el procesador y la base del disipador.',
      f: 'Elimina los huecos de aire entre las dos superficies: el aire aísla el calor y la pasta ayuda a transferirlo al disipador.',
      d: ['Va en capa delgada: su función es llenar huecos, no separar las piezas.'],
      k: 'Se cambia cada vez que se retira el disipador; como mantenimiento, una vez al año si la temperatura del equipo subió. La vieja se quita con alcohol isopropílico de 90 % o más.', s: ['pasta', 'hpT'] },
    dis: { n: 'Disipador del procesador', c: 'dis', q: 'Bloque de aletas metálicas unido al procesador por tubos de calor.',
      f: 'Lleva el calor del procesador a las aletas, donde el aire del ventilador lo retira.',
      d: ['Este modelo es de torre: base de cobre, 4 tubos de calor y aletas con un ventilador de 12 cm.'],
      k: 'El polvo entre las aletas lo hace trabajar más caliente: aire comprimido en ráfagas cortas sujetando el ventilador.', s: ['hpT'] },
    disL: { n: 'Disipador y tubo de calor', c: 'dis', q: 'Tubo de calor de cobre que va del procesador a un bloque de aletas junto a la rejilla.',
      f: 'El ventilador empuja el aire a través de las aletas y lo saca por la rejilla trasera.',
      d: ['En este modelo el bloque de aletas está junto a la rejilla trasera izquierda.'],
      k: 'Si el sobrecalentamiento se debe a polvo dentro del ventilador o del disipador, ASUS recomienda llevarlo a su centro de servicio.', s: ['asus'] },
    ram: { n: 'Memoria RAM (DIMM)', c: 'ram', q: 'Módulos de memoria de trabajo: guardan los datos y programas que se están usando.',
      f: 'El procesador lee y escribe en ella mucho más rápido que en el almacenamiento; su contenido se pierde al apagar el equipo (memoria volátil).',
      d: ['Módulo DIMM de escritorio: 288 pines tanto en DDR4 como en DDR5.', 'Este modelo tiene 2 módulos en 4 ranuras.'],
      k: 'Se limpian con aire comprimido sus ranuras de la tarjeta madre.', s: ['dimm', 'hpT'] },
    ramL: { n: 'Memoria RAM (SO-DIMM)', c: 'ram', q: 'Versión pequeña del módulo de memoria, para laptops.',
      f: 'Memoria de trabajo del equipo; se borra al apagarlo.',
      d: ['SO-DIMM: 260 pines en DDR4 y 262 pines en DDR5.'],
      k: 'Solo con el equipo apagado, desconectado y con la batería desconectada.', s: ['dimm', 'dell'] },
    gpu: { n: 'Tarjeta de video (GPU)', c: 'gpu', q: 'Tarjeta de expansión con su propio procesador gráfico y su memoria.',
      f: 'Calcula las imágenes que se ven en el monitor; también acelera videojuegos y edición de video.',
      d: ['Se conecta en la ranura PCI Express ×16 de la tarjeta madre.', 'Las tarjetas potentes reciben energía extra por conectores PCIe de 6 u 8 pines.'],
      k: 'Sus aletas y ventiladores juntan polvo: aire comprimido sujetando cada ventilador.', s: ['atx', 'hpT'] },
    psu: { n: 'Fuente de poder (PSU)', c: 'psu', q: 'Convierte la corriente alterna del contacto en la corriente directa que usan los componentes.',
      f: 'Alimenta la tarjeta madre (24 pines), el procesador (8 pines), la tarjeta de video (PCIe) y las unidades (SATA).',
      d: ['Formato ATX. En este modelo va abajo y atrás, con su ventilador hacia arriba.'],
      k: 'Solo se limpian sus rejillas por fuera, con aire. No se abre: por dentro trabaja con el voltaje del contacto.', s: ['hpT', 'atx'] },
    hdd: { n: 'Disco duro (HDD)', c: 'hdd', q: 'Unidad electromecánica: guarda los datos de forma magnética en platos que giran.',
      f: 'Guarda el sistema operativo, los programas y los archivos aunque el equipo se apague (memoria no volátil).',
      d: ['Platos con recubrimiento magnético que giran; en equipos de consumo, a 5 400 o 7 200 rpm.', 'Las cabezas de lectura y escritura vuelan sobre el plato sin tocarlo; las mueve un brazo con motor de bobina (voice coil).', 'Formatos: 3.5 pulgadas (escritorio) y 2.5 pulgadas (laptop).', 'Conexión SATA: datos con 7 conductores y energía con 15 pines.'],
      k: 'Tiene piezas móviles: no se golpea ni se mueve mientras trabaja. Por fuera, solo aire.', s: ['hdd', 'sata'] },
    hddL: { n: 'Disco duro de 2.5" (HDD)', c: 'hdd', q: 'Disco duro de formato 2.5 pulgadas, el de las laptops.',
      f: 'Guarda los datos en platos magnéticos que giran; mismo principio que el de 3.5".',
      d: ['Usa los mismos conectores SATA que un SSD SATA de 2.5": por eso un SSD puede ocupar su lugar.'],
      k: 'Tiene piezas móviles: evita golpes con el equipo encendido.', s: ['hdd', 'sata'] },
    ssd: { n: 'SSD SATA', c: 'ssd', q: 'Unidad de estado sólido: guarda los datos en memoria flash NAND, sin piezas móviles.',
      f: 'Mismo uso que el disco duro, con acceso mucho más rápido; usa el mismo conector SATA.',
      d: ['Lleva un controlador, chips de memoria NAND y, en muchos modelos, un caché DRAM.', 'Límite de la interfaz SATA III: 6 Gbit/s, unos 600 MB/s.'],
      k: 'No tiene piezas móviles; por fuera se limpia solo con aire.', s: ['ssd', 'sata'] },
    nvme: { n: 'SSD NVMe M.2', c: 'nvme', q: 'Unidad de estado sólido en una tarjeta M.2 que usa el protocolo NVMe sobre PCI Express.',
      f: 'Es la más rápida de las tres unidades: se comunica por carriles PCIe en lugar del canal SATA.',
      d: ['M.2 2280: 22 mm de ancho y 80 mm de largo.', 'Muesca M: SATA o hasta 4 carriles PCIe (×4).', 'Máximo de la interfaz ×4 por sentido: ~3.9 GB/s en PCIe 3.0, ~7.9 GB/s en 4.0 y ~15.8 GB/s en 5.0.', 'NVMe admite hasta 65 535 colas de 65 536 comandos; AHCI (SATA), 1 cola de 32.'],
      k: 'Se fija con un tornillo pequeño en su ranura M.2; por fuera, solo aire.', s: ['m2', 'pcie', 'nvme'] },
    fan: { n: 'Ventiladores', c: 'fan', q: 'Hélices con motor que mueven el aire dentro del equipo.',
      f: 'En este modelo, los dos del frente meten aire fresco y el de atrás saca el aire caliente.',
      d: ['Este modelo: tres ventiladores de 12 cm en el gabinete.'],
      k: 'Al limpiarlos con aire comprimido, sujeta las aspas con un dedo o un hisopo para que el aire no las haga girar más rápido.', s: ['hpT'] },
    fanL: { n: 'Ventilador centrífugo', c: 'fan', q: 'Ventilador de la laptop que toma aire por el centro y lo empuja de lado.',
      f: 'Empuja el aire a través de las aletas del disipador hacia la rejilla trasera.',
      d: ['En este modelo está junto al bloque de aletas, a la izquierda.'],
      k: 'Si es accesible, sus aspas se limpian con aire comprimido o con una brocha suave (HP); con la boquilla muy cerca, el aire fuerte puede dañarlas (ASUS).', s: ['hpL', 'asus'] },
    cab: { n: 'Cables de energía y datos', c: 'cab', q: 'Llevan la energía de la fuente y los datos entre componentes.',
      f: 'Conectan la fuente con la tarjeta madre, el procesador, la tarjeta de video y las unidades.',
      d: ['24 pines: energía principal de la tarjeta madre.', '8 pines (4 + 4): energía del procesador.', 'SATA: datos (7 conductores) y energía (15 pines).', 'PCIe de 6 u 8 pines: tarjeta de video.'],
      k: 'Antes de encender, revisa que todos queden conectados.', s: ['atx', 'sata', 'hpT'] },
    cabL: { n: 'Cables internos', c: 'cab', q: 'Cables planos y conectores que unen la tarjeta madre con la batería, la pantalla y el teclado.',
      f: 'Llevan energía de la batería y las señales de la pantalla y el teclado.',
      d: ['En este modelo: conector de la batería y cable de la pantalla que pasa por la bisagra.'],
      k: 'El conector de la batería se suelta antes de tocar componentes, como indique el manual de servicio.', s: ['dell'] },
    bat: { n: 'Batería', c: 'bat', q: 'Paquete de celdas recargables de la laptop.',
      f: 'Da energía cuando el equipo no está conectado al cargador.',
      d: ['En este modelo es interna y ocupa el frente del equipo.'],
      k: 'Antes de limpiar: apaga, desconecta el cargador y, si la batería es removible, quítala (Dell, ASUS). Si se derrama un líquido: apaga, quita la batería, desconecta y deja secar al menos 24 horas; nunca uses secadora de pelo (ASUS).', s: ['dell', 'asus'] },
    pan: { n: 'Pantalla y teclado', c: 'pan', q: 'Tapa con la pantalla y cubierta superior con el teclado y el touchpad.',
      f: 'Entrada (teclado y touchpad) y salida (pantalla) de la laptop.',
      d: ['En este modelo, el cable de la pantalla pasa por la bisagra hacia la tarjeta madre.'],
      k: 'Teclado: inclina el equipo unos 75° y usa aire en ráfagas cortas con la lata vertical; después, paño de microfibra con alcohol isopropílico al 70 % o más (HP). Pantalla: paño de microfibra con agua destilada o limpiador de pantallas (HP) o con alcohol de 70 a 75 % (ASUS); nunca rocíes líquido directo sobre ella.', s: ['hpL', 'asus'] }
  };

  /* ---------------- sonidos (Web Audio, sintetizados) ---------------- */
  var AU = { on: true, ctx: null, ruido: null };
  function ac() {
    if (!AU.on) return null;
    try {
      if (!AU.ctx) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return null; AU.ctx = new C(); }
      if (AU.ctx.state === 'suspended') AU.ctx.resume();
    } catch (e) { return null; }
    return AU.ctx;
  }
  function ruidoBuf(c) {
    if (AU.ruido) return AU.ruido;
    var b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return (AU.ruido = b);
  }
  function env(c, g, t, a, s, r, v) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.setValueAtTime(v, t + a + s); g.gain.exponentialRampToValueAtTime(0.0001, t + a + s + r); }
  function ruido(c, t, dur, tipo, f, q, v, f2) {
    var src = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain();
    src.buffer = ruidoBuf(c); fl.type = tipo; fl.frequency.setValueAtTime(f, t); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + dur); fl.Q.value = q || 1;
    src.connect(fl); fl.connect(g); g.connect(c.destination); env(c, g, t, 0.02, Math.max(0, dur - 0.12), 0.1, v);
    src.start(t, Math.random()); src.stop(t + dur + 0.05);
  }
  function tono(c, t, dur, tipo, f, v, f2) {
    var o = c.createOscillator(), g = c.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    o.connect(g); g.connect(c.destination); env(c, g, t, 0.005, Math.max(0, dur - 0.04), 0.035, v); o.start(t); o.stop(t + dur + 0.05);
  }
  var SON = {
    sel: function () { var c = ac(); if (!c) return; tono(c, c.currentTime, 0.09, 'sine', 620, 0.12, 940); },
    clic: function () { var c = ac(); if (!c) return; var t = c.currentTime; ruido(c, t, 0.04, 'bandpass', 3200, 4, 0.35); tono(c, t, 0.03, 'square', 1400, 0.05); },
    tornillo: function (n) { var c = ac(); if (!c) return; var t = c.currentTime; for (var i = 0; i < (n || 7); i++) ruido(c, t + i * 0.075, 0.035, 'bandpass', 4200 - i * 120, 6, 0.22); },
    aire: function (dur) { var c = ac(); if (!c) return; ruido(c, c.currentTime, dur || 0.7, 'highpass', 900, 0.7, 0.28); ruido(c, c.currentTime, dur || 0.7, 'bandpass', 2600, 0.8, 0.12); },
    whoosh: function () { var c = ac(); if (!c) return; ruido(c, c.currentTime, 0.45, 'bandpass', 380, 1.4, 0.2, 2200); },
    ventilador: function (dur) { var c = ac(); if (!c) return; var t = c.currentTime; ruido(c, t, dur || 1.6, 'lowpass', 500, 0.8, 0.18); tono(c, t, dur || 1.6, 'triangle', 60, 0.05, 140); },
    disco: function () { var c = ac(); if (!c) return; var t = c.currentTime; tono(c, t, 1.6, 'sine', 90, 0.06, 360); for (var i = 0; i < 6; i++) ruido(c, t + 0.4 + i * 0.18, 0.025, 'bandpass', 1800, 5, 0.18); },
    ok: function () { var c = ac(); if (!c) return; var t = c.currentTime; tono(c, t, 0.12, 'sine', 660, 0.1); tono(c, t + 0.12, 0.18, 'sine', 990, 0.1); }
  };

  /* ---------------- un solo renderizador para los tres visores ---------------- */
  var T = null, R = null;
  function motor() {
    if (R) return R;
    R = new T.WebGLRenderer({ antialias: true, alpha: true }); R.setPixelRatio(1); R.setClearColor(0x000000, 0);
    R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;
    return R;
  }

  /* ---------------- herramientas de modelado ---------------- */
  function H(par) {
    var h = {
      mat: function (col, o) { o = o || {}; var m = new T.MeshStandardMaterial({ color: col, roughness: o.r == null ? 0.55 : o.r, metalness: o.m || 0 }); if (window.REAL && o.m >= 0.5) { m.metalness = Math.max(m.metalness, 0.9); m.roughness = Math.min(m.roughness, 0.32); }
        if (o.op != null) { m.transparent = true; m.opacity = o.op; m.depthWrite = o.op > 0.6; } return m; },
      caja: function (w, hh, d, m, x, y, z, p) { var me = new T.Mesh(new T.BoxGeometry(w, hh, d), m); me.position.set(x, y, z); me.castShadow = me.receiveShadow = true; (p || par).add(me); return me; },
      cil: function (rt, rb, hh, m, x, y, z, eje, p, seg) { var me = new T.Mesh(new T.CylinderGeometry(rt, rb, hh, seg || 28), m); if (eje === 'x') me.rotation.z = Math.PI / 2; if (eje === 'z') me.rotation.x = Math.PI / 2; me.position.set(x, y, z); me.castShadow = me.receiveShadow = true; (p || par).add(me); return me; },
      tubo: function (pts, r, m, p) { var cu = new T.CatmullRomCurve3(pts.map(function (q) { return new T.Vector3(q[0], q[1], q[2]); })); var me = new T.Mesh(new T.TubeGeometry(cu, Math.max(24, pts.length * 14), r, 10, false), m); me.castShadow = true; (p || par).add(me); return me; },
      /* ventilador: marco cuadrado, aro, cubo y 7 aspas (rotor aparte para girarlo) */
      ventilador: function (r, col, x, y, z, eje, p, marco) {
        var g = new T.Group(), mm = h.mat(col, { r: 0.45 }), mo = h.mat(oscuro(col, 0.55), { r: 0.6 }), rot = new T.Group();
        if (marco !== false) { [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) { h.caja(r * 0.32, r * 0.32, r * 0.25, mo, s[0] * r * 0.86, s[1] * r * 0.86, 0, g); });
          var aro = new T.Mesh(new T.TorusGeometry(r * 1.0, r * 0.07, 8, 40), mo); g.add(aro); }
        var cubo = new T.Mesh(new T.CylinderGeometry(r * 0.3, r * 0.3, r * 0.22, 24), mo); cubo.rotation.x = Math.PI / 2; rot.add(cubo);
        for (var i = 0; i < 7; i++) { var a = new T.Mesh(new T.BoxGeometry(r * 0.62, r * 0.26, r * 0.03), mm); var pv = new T.Group(); a.position.x = r * 0.6; a.rotation.x = 0.45; pv.add(a); pv.rotation.z = i / 7 * Math.PI * 2; rot.add(pv); }
        g.add(rot); g.userData.rotor = rot;
        if (eje === 'x') g.rotation.y = Math.PI / 2; if (eje === 'y') g.rotation.x = -Math.PI / 2;
        g.position.set(x, y, z); g.traverse(function (o) { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); (p || par).add(g); return g;
      }
    };
    return h;
  }
  /* polvo: puntos sobre una caja (solo en el visor de mantenimiento) */
  function polvo(par, b, n, col) {
    var pos = new Float32Array(n * 3);
    for (var i = 0; i < n; i++) { pos[i * 3] = b[0] + (Math.random() - 0.5) * b[3]; pos[i * 3 + 1] = b[1] + (Math.random() - 0.5) * b[4]; pos[i * 3 + 2] = b[2] + (Math.random() - 0.5) * b[5]; }
    var gm = new T.BufferGeometry(); gm.setAttribute('position', new T.BufferAttribute(pos, 3));
    var p = new T.Points(gm, new T.PointsMaterial({ color: col || 0x7c6f5a, size: 0.42, transparent: true, opacity: 0.95, depthWrite: false }));
    p.userData.polvo = true; par.add(p); return p;
  }

  /* ---------------- modelo: PC de escritorio ---------------- */
  function pcEscritorio(conPolvo) {
    var raiz = new T.Group(), partes = [], ref = { tornillos: [], rotores: [] };
    function parte(id, info, exp, fn) {
      var g = new T.Group(); g.name = id; raiz.add(g); var h = H(g), p = { id: id, info: info, g: g, exp: new T.Vector3().fromArray(exp), sub: [], polvo: [] };
      fn(h, g, p); g.traverse(function (o) { if (o.isMesh) o.userData.parte = p; }); partes.push(p); return p;
    }
    /* gabinete: x = ancho (lado abierto en −x), y = alto, z = fondo (frente en +z) */
    parte('gab', 'gab', [10, 0, 0], function (h, g, p) {
      var m = h.mat(COL.gab, { r: 0.5, m: 0.35 }), mo = h.mat(oscuro(COL.gab, 0.5), { r: 0.6, m: 0.3 });
      h.caja(21, 0.6, 42, m, 0, 0.3, 0); h.caja(21, 0.6, 42, m, 0, 44.7, 0); h.caja(0.6, 45, 42, m, 10.5, 22.5, 0);
      h.caja(21, 45, 0.8, mo, 0, 22.5, 20.6);
      h.caja(21, 45, 0.6, m, 0, 22.5, -20.7);
      [[-8, -18], [8, -18], [-8, 18], [8, 18]].forEach(function (q) { h.cil(1.1, 1.3, 1, mo, q[0], -0.4, q[1]); });
      h.cil(0.8, 0.8, 0.3, h.mat('#e2e8f0', { r: 0.3 }), 0, 45.1, 17);
      /* filtro de polvo del frente (se desliza en el mantenimiento) */
      ref.filtro = h.caja(18, 41, 0.25, h.mat('#CBD5E1', { r: 0.8, op: 0.85 }), 0, 22.5, 19.9);
      /* vidrio lateral y sus 2 tornillos */
      ref.vidrio = h.caja(0.4, 44, 41, h.mat('#CBD5E1', { r: 0.05, m: 0.1, op: 0.16 }), -10.7, 22.5, 0);
      [10, 35].forEach(function (y) { var t = h.cil(0.45, 0.45, 0.8, h.mat('#e2e8f0', { r: 0.3, m: 0.6 }), -10.7, y, -20.2, 'z'); ref.tornillos.push(t); });
      p.sub.push({ o: ref.vidrio, exp: new T.Vector3(-34, 0, 0) });
      ref.tornillos.forEach(function (t) { p.sub.push({ o: t, exp: new T.Vector3(-34, 0, 0) }); });
      if (conPolvo) p.polvo.push(polvo(g, [0, 22.5, 19.6, 17, 40, 0.3], 260));
    });
    parte('mb', 'mb', [7, 0, 0], function (h) {
      var m = h.mat(COL.mb, { r: 0.6 }), mo = h.mat('#1f2937', { r: 0.5, m: 0.4 }), ms = h.mat('#334155', { r: 0.5 });
      h.caja(0.25, 30.5, 24.4, m, 9.6, 27.25, -6.8);
      h.caja(0.3, 6, 6, ms, 9.33, 35, -8); /* zócalo */
      h.caja(1.2, 1.6, 7, mo, 9.0, 39.2, -8); h.caja(1.2, 7, 1.6, mo, 9.0, 35, -12.2); /* disipadores de VRM */
      [-1.5, -0.6, 0.3, 1.2].forEach(function (z) { h.caja(0.8, 13.3, 0.55, ms, 9.08, 33, z); });
      h.caja(0.8, 0.8, 9, ms, 9.08, 23.5, -11.5); /* PCIe ×16 */
      h.caja(0.6, 3.6, 3.6, mo, 9.18, 17, 0); /* chipset */
      h.caja(0.5, 0.7, 1.2, ms, 9.23, 28.5, -14.6); /* conector M.2 */
      h.caja(1.2, 5.2, 1.0, ms, 8.9, 31, 4.6); h.caja(1.0, 1.0, 2.2, ms, 9.0, 41.6, -17); /* 24 y 8 pines */
      [16, 17.5, 19].forEach(function (y) { h.caja(0.8, 0.9, 1.1, ms, 9.0, y, 4.8); });
      for (var i = 0; i < 6; i++) h.cil(0.35, 0.35, 0.9, h.mat('#475569', { r: 0.35, m: 0.5 }), 9.0, 38.6 - i * 1.1, -4.2, 'x');
      h.caja(1.6, 6, 1.6, h.mat('#94a3b8', { r: 0.4, m: 0.6 }), 8.7, 37.5, -19.5);
    });
    parte('cpu', 'cpu', [-6, 3, 0], function (h) { h.caja(0.32, 3.75, 3.75, h.mat(COL.cpu, { r: 0.35, m: 0.5 }), 9.02, 35, -8); h.caja(0.08, 3.9, 3.9, h.mat('#14532d'), 9.2, 35, -8); });
    ref.pasta = parte('pasta', 'pasta', [-10, 3, 0], function (h, g, p) { p.m = h.cil(1.35, 1.35, 0.06, h.mat(conPolvo === 'seca' ? '#6B7280' : COL.pasta, { r: 0.85, m: 0.2 }), 8.83, 35, -8, 'x', g, 32); });
    parte('dis', 'dis', [-24, 8, 0], function (h, g, p) {
      var m = h.mat(COL.dis, { r: 0.35, m: 0.55 }), cu = h.mat('#B87333', { r: 0.3, m: 0.8 });
      h.caja(0.8, 4.4, 4.4, cu, 8.4, 35, -8);
      for (var x = 6.8; x > -4.6; x -= 0.34) h.caja(0.08, 12, 5, m, x, 35, -8);
      [-1.6, -0.55, 0.55, 1.6].forEach(function (dy) { h.tubo([[8.2, 35 + dy, -8.6], [6.5, 35 + dy * 1.8, -8.6], [-4.4, 35 + dy * 2.6, -8.6]], 0.3, cu); });
      p.vent = h.ventilador(6, COL.fan, 1.1, 35, -5.0, 'z', g); ref.rotores.push(p.vent.userData.rotor);
      if (conPolvo) p.polvo.push(polvo(g, [1.1, 35, -7.5, 11, 12, 5], conPolvo === 'seca' ? 520 : 300));
    });
    parte('ram', 'ram', [-10, 9, 7], function (h) {
      var m = h.mat(COL.ram, { r: 0.4, m: 0.3 }), or = h.mat('#CA8A04', { r: 0.3, m: 0.8 });
      [-0.6, 1.2].forEach(function (z) { h.caja(3.0, 13.3, 0.32, m, 7.15, 33, z); h.caja(0.25, 13.1, 0.28, or, 8.75, 33, z); h.caja(0.4, 13.3, 0.36, h.mat('#e9d5ff', { r: 0.3 }), 5.5, 33, z); });
    });
    parte('gpu', 'gpu', [-20, -4, 6], function (h, g, p) {
      var m = h.mat(COL.gpu, { r: 0.4, m: 0.3 }), pcb = h.mat('#14532d', { r: 0.6 }), me = h.mat('#cbd5e1', { r: 0.3, m: 0.8 });
      h.caja(11, 0.16, 26, pcb, 3.2, 23.5, -7.5); h.caja(11.2, 3.4, 26.4, m, 3.2, 21.7, -7.5);
      h.caja(11, 4, 0.15, me, 3.2, 22, -20.6); h.caja(11, 0.2, 26, h.mat('#1f2937', { r: 0.4, m: 0.6 }), 3.2, 23.7, -7.5);
      h.caja(1, 0.7, 2, h.mat('#111827'), -2, 24.0, 0);
      [-13, -2].forEach(function (z) { var v = h.ventilador(4.3, oscuro(COL.gpu, 0.3), 3.2, 19.9, z, 'y', g, false); ref.rotores.push(v.userData.rotor); });
      if (conPolvo) p.polvo.push(polvo(g, [3.2, 19.8, -7.5, 10, 0.4, 24], 260));
    });
    parte('psu', 'psu', [-20, 0, 4], function (h, g, p) {
      var m = h.mat(COL.psu, { r: 0.45, m: 0.35 }), mo = h.mat('#1f2937', { r: 0.6 });
      h.caja(15, 8.6, 14, m, 0, 4.9, -13.4);
      var v = h.ventilador(5.2, '#334155', 0, 9.25, -13.4, 'y', g, false); ref.rotores.push(v.userData.rotor);
      h.caja(3.5, 2.2, 0.3, mo, -4, 4, -20.45); h.caja(1.2, 1.6, 0.3, mo, 3.5, 4, -20.45);
      h.caja(0.1, 4, 7, h.mat('#f8fafc', { r: 0.7 }), -7.55, 5, -13);
      if (conPolvo) p.polvo.push(polvo(g, [0, 9.4, -13.4, 11, 0.3, 11], 220));
    });
    parte('hdd', 'hdd', [-18, 0, 18], function (h) {
      var m = h.mat(COL.hdd, { r: 0.4, m: 0.45 });
      h.caja(10.2, 2.6, 14.7, m, 0, 2.2, 12); h.caja(7, 0.06, 9, h.mat('#f8fafc', { r: 0.7 }), 0, 3.53, 13); h.caja(9, 0.2, 10, h.mat('#14532d'), 0, 0.82, 11);
      h.caja(3, 0.8, 0.4, h.mat('#111827'), -2, 2.0, 4.5); h.caja(1.6, 0.8, 0.4, h.mat('#111827'), 2.2, 2.0, 4.5);
    });
    parte('ssd', 'ssd', [-14, 10, 20], function (h) {
      h.caja(9.6, 0.6, 12, h.mat('#94a3b8', { r: 0.5, m: 0.5 }), 0, 5.6, 12.5);
      h.caja(7, 0.7, 10, h.mat(COL.ssd, { r: 0.35, m: 0.4 }), 0, 6.25, 12.5); h.caja(5, 0.05, 6, h.mat('#f0fdfa', { r: 0.7 }), 0, 6.62, 13);
    });
    parte('nvme', 'nvme', [-8, -3, 5], function (h) {
      h.caja(0.12, 2.2, 8, h.mat(COL.nvme, { r: 0.45 }), 9.35, 28.5, -10);
      h.caja(0.15, 1.5, 1.6, h.mat('#111827', { r: 0.4 }), 9.22, 28.5, -12.4); h.caja(0.15, 1.6, 2.2, h.mat('#111827', { r: 0.4 }), 9.22, 28.5, -9.6); h.caja(0.15, 1.6, 2.2, h.mat('#111827', { r: 0.4 }), 9.22, 28.5, -7.1);
      h.cil(0.3, 0.3, 0.3, h.mat('#e2e8f0', { m: 0.7, r: 0.3 }), 9.2, 28.5, -5.9, 'x');
    });
    parte('fan', 'fan', [-2, 0, 12], function (h, g, p) {
      [14, 28].forEach(function (y) { var v = h.ventilador(5.8, COL.fan, 0, y, 19.4, 'z', g); ref.rotores.push(v.userData.rotor); });
      var vt = h.ventilador(5.8, COL.fan, -1, 36, -19.8, 'z', g); ref.rotores.push(vt.userData.rotor);
      if (conPolvo) { p.polvo.push(polvo(g, [0, 21, 19.0, 11, 26, 0.5], 240)); p.polvo.push(polvo(g, [-1, 36, -19.4, 11, 11, 0.5], 120)); }
    });
    parte('cab', 'cab', [-10, 0, 3], function (h) {
      var m = h.mat(COL.cab, { r: 0.55 });
      h.tubo([[8.4, 31, 4.6], [7.5, 31, 8], [5.5, 20, 9], [3, 11, -4], [2, 9.4, -8]], 0.9, m);
      h.tubo([[8.6, 41.6, -17], [6, 44, -17], [1, 43.5, -19.3], [-6, 30, -20], [-4, 9.4, -13]], 0.5, m);
      h.tubo([[0, 2.2, 4.4], [3, 3, 3], [8.7, 16, 4.8]], 0.3, m);
      h.tubo([[0, 6.3, 7.3], [5, 9, 6], [8.7, 17.5, 4.8]], 0.3, m);
      h.tubo([[-2, 24.4, 0], [-4.5, 20, 2.5], [-5, 10, -6]], 0.45, m);
      h.tubo([[-3, 2.6, 4.6], [-6, 6, -2], [-5, 9.4, -9]], 0.35, m);
    });
    /* cable de corriente (no es pieza: se desconecta al iniciar el mantenimiento) */
    var hh = H(raiz); ref.corriente = hh.tubo([[4, 4, -21], [4, 4, -26], [6, 1, -32], [10, 0.4, -40]], 0.45, hh.mat('#111827', { r: 0.7 }));
    return { raiz: raiz, partes: partes, ref: ref, tipo: 'esc', centro: new T.Vector3(0, 22, 0), radio: 34 };
  }

  /* ---------------- modelo: laptop ---------------- */
  function pcLaptop(conPolvo) {
    var raiz = new T.Group(), vol = new T.Group(), cuerpo = new T.Group(), partes = [], ref = { tornillos: [], rotores: [] };
    vol.position.y = 0.95; cuerpo.position.y = -0.95; raiz.add(vol); vol.add(cuerpo); ref.volteo = vol;
    function parte(id, info, exp, fn) {
      var g = new T.Group(); g.name = id; cuerpo.add(g); var h = H(g), p = { id: id, info: info, g: g, exp: new T.Vector3().fromArray(exp), sub: [], polvo: [] };
      fn(h, g, p); g.traverse(function (o) { if (o.isMesh) o.userData.parte = p; }); partes.push(p); return p;
    }
    /* chasis: tapa inferior (y 0–0.25) y paredes; en esta orientación los componentes miran hacia abajo */
    parte('chasis', 'chasis', [0, 0, 0], function (h, g, p) {
      var m = h.mat(COL.gab, { r: 0.45, m: 0.45 }), mo = h.mat('#1f2937', { r: 0.6 });
      ref.tapaInf = h.caja(34, 0.25, 23, m, 0, 0.125, 0);
      h.caja(34, 1.5, 0.3, m, 0, 1.0, 11.35); h.caja(34, 1.5, 0.3, m, 0, 1.0, -11.35); h.caja(0.3, 1.5, 23, m, 16.85, 1.0, 0); h.caja(0.3, 1.5, 23, m, -16.85, 1.0, 0);
      for (var i = 0; i < 9; i++) h.caja(0.5, 0.7, 0.32, mo, -15.5 + i * 0.75, 1.0, -11.38); /* rejilla trasera */
      [[-15.5, -10], [15.5, -10], [-15.5, 10], [15.5, 10], [0, -10], [0, 10]].forEach(function (q) { var t = h.cil(0.32, 0.32, 0.3, h.mat('#cbd5e1', { m: 0.7, r: 0.3 }), q[0], -0.05, q[1]); ref.tornillos.push(t); });
      [[-14, -9], [14, -9], [-14, 9], [14, 9]].forEach(function (q) { h.cil(0.7, 0.7, 0.18, mo, q[0], -0.05, q[1]); });
      p.sub.push({ o: ref.tapaInf, exp: new T.Vector3(0, -9, 0) });
      ref.tornillos.forEach(function (t) { p.sub.push({ o: t, exp: new T.Vector3(0, -12, 0) }); });
      if (conPolvo) p.polvo.push(polvo(g, [-12.5, 1.0, -11.6, 7, 0.8, 0.2], 90));
    });
    /* cubierta con teclado y tapa con pantalla (bisagra atrás) */
    parte('pan', 'pan', [0, 10, 0], function (h, g, p) {
      var m = h.mat(COL.pan, { r: 0.45, m: 0.3 }), tec = h.mat('#1e293b', { r: 0.7 });
      h.caja(34, 0.3, 23, h.mat('#475569', { r: 0.45, m: 0.4 }), 0, 1.75, 0);
      for (var r = 0; r < 5; r++) for (var c = 0; c < 14; c++) h.caja(1.65, 0.16, 1.5, tec, -11.7 + c * 1.8, 1.98, -7.2 + r * 1.75);
      h.caja(9.6, 0.05, 5.6, h.mat('#334155', { r: 0.35 }), 0, 1.92, 6.3);
      h.caja(34, 0.08, 2, m, 0, 1.94, -10.4);
      var tapa = new T.Group(); tapa.position.set(0, 1.9, -11.2); g.add(tapa); ref.tapa = tapa;
      h.caja(34, 0.5, 22, m, 0, 0.25, 11, tapa);
      ref.pantalla = h.caja(31.5, 0.05, 19.5, new T.MeshStandardMaterial({ color: 0x0b1220, roughness: 0.15, metalness: 0.2, emissive: 0x1e3a8a, emissiveIntensity: 0.35 }), 0, -0.03, 11.2, tapa);
      tapa.rotation.x = -110 * GR;
      if (conPolvo) p.polvo.push(polvo(g, [0, 2.05, -3.7, 25, 0.1, 9], 160, 0x9a8c70));
    });
    parte('mb', 'mbL', [0, -4, 0], function (h) { h.caja(26, 0.12, 13, h.mat(COL.mb, { r: 0.6 }), -1, 1.5, -4); h.caja(6, 0.4, 1.6, h.mat('#111827'), 4, 1.25, -9.5); });
    parte('cpu', 'cpuL', [0, -9, 0], function (h) { h.caja(2.2, 0.15, 2.2, h.mat(COL.cpu, { r: 0.35, m: 0.5 }), -4, 1.37, -6); });
    parte('pasta', 'pasta', [0, -11, 0], function (h, g, p) { p.m = h.cil(0.9, 0.9, 0.04, h.mat(COL.pasta, { r: 0.85 }), -4, 1.27, -6, null, g, 28); });
    parte('dis', 'disL', [0, -13, 0], function (h) {
      var cu = h.mat('#B87333', { r: 0.3, m: 0.8 }), m = h.mat(COL.dis, { r: 0.35, m: 0.55 });
      h.caja(3, 0.2, 3, cu, -4, 1.15, -6); h.tubo([[-4, 1.05, -6], [-8, 1.05, -8], [-12, 1.05, -10], [-14.5, 1.05, -10.2]], 0.28, cu);
      for (var i = 0; i < 14; i++) h.caja(0.08, 0.9, 1.8, m, -16 + i * 0.25, 0.85, -10.2);
    });
    parte('fan', 'fanL', [0, -7, 0], function (h, g, p) {
      var mo = h.mat('#334155', { r: 0.5 });
      h.cil(3.4, 3.4, 0.15, mo, -10.5, 1.3, -6.6);
      var v = h.ventilador(3, COL.fan, -10.5, 0.75, -6.6, 'y', g, false); ref.rotores.push(v.userData.rotor);
      if (conPolvo) p.polvo.push(polvo(g, [-10.5, 0.65, -6.6, 5.5, 0.3, 5.5], 180));
    });
    parte('ram', 'ramL', [0, -8, 0], function (h) { h.caja(6.97, 0.12, 3, h.mat(COL.ram, { r: 0.45 }), 6, 1.3, -6.5); [4, 6, 8].forEach(function (x) { h.caja(1.3, 0.12, 1.1, h.mat('#111827'), x, 1.2, -6.5); }); });
    parte('nvme', 'nvme', [0, -10, 0], function (h) { h.caja(8, 0.1, 2.2, h.mat(COL.nvme, { r: 0.45 }), 6, 1.32, -1.8); h.caja(2.2, 0.15, 1.6, h.mat('#111827'), 4, 1.22, -1.8); h.caja(2.2, 0.15, 1.6, h.mat('#111827'), 7.2, 1.22, -1.8); });
    ref.hdd = parte('hdd', 'hddL', [0, -6, 0], function (h) { h.caja(10, 0.7, 7, h.mat(COL.hdd, { r: 0.4, m: 0.45 }), 10.5, 1.0, 6.6); h.caja(7, 0.03, 4, h.mat('#f8fafc', { r: 0.7 }), 10.5, 0.63, 6.6); });
    parte('bat', 'bat', [0, -5, 0], function (h) { var m = h.mat(COL.bat, { r: 0.5 }); h.caja(20, 0.65, 6.5, m, -5, 1.05, 7); for (var i = 0; i < 4; i++) h.caja(0.08, 0.66, 6.3, h.mat(oscuro(COL.bat, 0.4)), -12.5 + i * 5, 1.05, 7); });
    parte('cab', 'cabL', [0, -12, 0], function (h) { var m = h.mat(COL.cab, { r: 0.55 }); h.tubo([[-5, 1.2, 3.7], [-5, 1.25, 2.2], [-4, 1.35, 1.5]], 0.18, m); h.tubo([[4, 1.3, -9.3], [6, 1.4, -10.4], [10, 1.6, -11]], 0.2, m); });
    /* cargador (se desconecta al iniciar) */
    var hh = H(raiz); ref.corriente = hh.tubo([[17, 1, 4], [20, 1, 4], [25, 0.3, 6], [32, 0.3, 9]], 0.3, hh.mat('#111827', { r: 0.7 }));
    return { raiz: raiz, partes: partes, ref: ref, tipo: 'lap', centro: new T.Vector3(0, 5, -2), radio: 26 };
  }

  /* ---------------- modelo: las tres unidades de almacenamiento ---------------- */
  function pcUnidades() {
    var raiz = new T.Group(), partes = [], ref = { rotores: [] };
    function parte(id, info, fn) { var g = new T.Group(); raiz.add(g); var h = H(g), p = { id: id, info: info, g: g, exp: new T.Vector3(0, 0, 0), sub: [], polvo: [] }; fn(h, g, p); g.traverse(function (o) { if (o.isMesh) o.userData.parte = p; }); partes.push(p); return p; }
    /* HDD de 3.5" abierto: base, plato, eje, brazo con cabeza e imán del motor de bobina (escala ×1) */
    ref.hdd = parte('hdd', 'hdd', function (h, g, p) {
      var m = h.mat(COL.hdd, { r: 0.4, m: 0.5 }), plat = h.mat('#e2e8f0', { r: 0.12, m: 0.95 });
      h.caja(10.2, 1.6, 14.7, m, -13, 0.8, 0);
      h.caja(10.2, 1.0, 0.3, m, -13, 2.1, 7.2); h.caja(10.2, 1.0, 0.3, m, -13, 2.1, -7.2); h.caja(0.3, 1.0, 14.7, m, -8.05, 2.1, 0); h.caja(0.3, 1.0, 14.7, m, -17.95, 2.1, 0);
      var disco = new T.Group(); disco.position.set(-13, 1.9, 2.2); g.add(disco); p.disco = disco;
      var pl = new T.Mesh(new T.CylinderGeometry(4.75, 4.75, 0.12, 64), plat); pl.castShadow = pl.receiveShadow = true; disco.add(pl);
      var marca = new T.Mesh(new T.BoxGeometry(0.4, 0.13, 4), h.mat('#94a3b8', { r: 0.3, m: 0.8 })); marca.position.z = 2.5; disco.add(marca);
      h.cil(1.1, 1.1, 0.4, h.mat('#94a3b8', { r: 0.3, m: 0.8 }), -13, 2.1, 2.2, null, g);
      var brazo = new T.Group(); brazo.position.set(-10, 2.05, -4.6); g.add(brazo); p.brazo = brazo;
      h.cil(0.7, 0.7, 0.5, h.mat('#475569', { m: 0.7, r: 0.3 }), 0, 0, 0, null, brazo);
      var b1 = h.caja(0.5, 0.08, 7.4, h.mat('#cbd5e1', { m: 0.8, r: 0.25 }), 0, 0.05, 3.7, brazo); b1.rotation.y = 0;
      h.caja(0.35, 0.12, 0.35, h.mat('#111827'), 0, 0.0, 7.4, brazo);
      h.caja(3, 0.5, 2.2, h.mat('#334155', { m: 0.6, r: 0.4 }), -10.2, 1.85, -6.2);
      brazo.rotation.y = -0.35;
    });
    parte('ssd', 'ssd', function (h) {
      var m = h.mat(COL.ssd, { r: 0.35, m: 0.4 });
      h.caja(7, 0.35, 10, m, 0, 0.18, 0); h.caja(7, 0.35, 10, h.mat(COL.ssd, { r: 0.2, m: 0.3, op: 0.28 }), 0, 1.0, 0);
      h.caja(6.2, 0.1, 8.6, h.mat('#14532d', { r: 0.6 }), 0, 0.42, 0);
      h.caja(1.6, 0.15, 1.6, h.mat('#111827'), -1.5, 0.52, -2.6); h.caja(1.4, 0.15, 1.0, h.mat('#111827'), 1.5, 0.52, -2.6);
      [[-1.5, 1.2], [1.5, 1.2], [-1.5, 3.4], [1.5, 3.4]].forEach(function (q) { h.caja(2.2, 0.15, 1.6, h.mat('#1e293b'), q[0], 0.52, q[1]); });
      h.caja(3, 0.4, 0.4, h.mat('#111827'), -1, 0.4, -5.1);
    });
    parte('nvme', 'nvme', function (h) {
      h.caja(2.2, 0.12, 8, h.mat(COL.nvme, { r: 0.45 }), 11.5, 0.06, 0);
      h.caja(1.6, 0.18, 1.6, h.mat('#111827'), 11.5, 0.2, -2.3); h.caja(1.4, 0.16, 1.1, h.mat('#111827'), 11.5, 0.2, -0.6);
      h.caja(1.9, 0.18, 2.4, h.mat('#1e293b'), 11.5, 0.2, 1.4); h.caja(1.9, 0.18, 1.4, h.mat('#1e293b'), 11.5, 0.2, 3.3);
      h.caja(2.2, 0.13, 0.55, h.mat('#CA8A04', { m: 0.8, r: 0.3 }), 11.5, 0.065, -3.75);
      h.cil(0.32, 0.32, 0.13, h.mat('#e2e8f0', { m: 0.7 }), 11.5, 0.07, 4.0);
    });
    return { raiz: raiz, partes: partes, ref: ref, tipo: 'alm', centro: new T.Vector3(-1, 1, 0), radio: 16 };
  }

  /* ---------------- rótulos de los componentes ---------------- */
  function rotulo(txt, col) {
    var q = 3, fp = 15, f = '700 ' + fp * q + 'px "Segoe UI", Roboto, Arial, sans-serif', cv = document.createElement('canvas'), x = cv.getContext('2d'); x.font = f;
    cv.width = Math.ceil(x.measureText(txt).width + 20 * q); cv.height = Math.ceil(fp * 1.9 * q);
    x = cv.getContext('2d'); x.font = f; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = 'rgba(255,255,255,.94)'; x.strokeStyle = col; x.lineWidth = 2 * q; x.beginPath(); (x.roundRect ? x.roundRect(q, q, cv.width - 2 * q, cv.height - 2 * q, 9 * q) : x.rect(q, q, cv.width - 2 * q, cv.height - 2 * q)); x.fill(); x.stroke();
    x.fillStyle = col; x.fillText(txt, cv.width / 2, cv.height / 2 + q);
    var tx = new T.CanvasTexture(cv); tx.colorSpace = T.SRGBColorSpace;
    var sp = new T.Sprite(new T.SpriteMaterial({ map: tx, depthTest: false, depthWrite: false, transparent: true })); sp.renderOrder = 20;
    sp.userData.px = [cv.width / q, cv.height / q]; return sp;
  }

  /* ---------------- un visor ---------------- */
  function Visor(el, opt) {
    var s = this; s.el = el; s.opt = opt || {};
    s.cvA = $('.pc-cv--fondo', el); s.cvB = $('.pc-cv--frente', el); s.cA = s.cvA.getContext('2d'); s.cB = s.cvB.getContext('2d');
    s.az = s.opt.az == null ? -0.85 : s.opt.az; s.elv = s.opt.el == null ? 0.38 : s.opt.el; s.zoom = 1; s.tw = []; s.foco = null; s.vis = false; s.raf = 0; s.giro = false; s.res = null; s.efx = [];
    s.esc = new T.Scene();
    /* G55: estilo realista (js/3d/realista.js): luz de estudio blanca, ACES y sombras suaves */
    var real = !!window.REAL; if (real) REAL.estudio(T, motor(), s.esc);
    s.esc.add(new T.HemisphereLight(0xffffff, 0x94a3b8, real ? 0.6 : 1.25));
    var dl = new T.DirectionalLight(real ? 0xFFF7EE : 0xffffff, real ? 2.1 : 1.9); dl.position.set(-40, 80, 50); dl.castShadow = true; dl.shadow.mapSize.set(real ? 2048 : 1024, real ? 2048 : 1024); if (real) { dl.shadow.radius = 4; dl.shadow.bias = -0.0004; }
    var sc = dl.shadow.camera; sc.left = sc.bottom = -60; sc.right = sc.top = 60; sc.near = 1; sc.far = 220; s.esc.add(dl); s.luz = dl;
    var fl = new T.DirectionalLight(0xffffff, 0.5); fl.position.set(50, 30, -40); s.esc.add(fl);
    s.suelo = new T.Mesh(new T.PlaneGeometry(400, 400), new T.ShadowMaterial({ opacity: 0.16 })); s.suelo.rotation.x = -Math.PI / 2; s.suelo.position.y = -0.95; s.suelo.receiveShadow = true; s.esc.add(s.suelo);
    s.cam = new T.PerspectiveCamera(34, 1.6, 0.5, 900);
    s.ray = new T.Raycaster();
    s.controles();
    if (window.ResizeObserver) new ResizeObserver(function () { s.mide(); s.pide(); }).observe(el);
    if (window.IntersectionObserver) new IntersectionObserver(function (es) { s.vis = es[0].isIntersecting; if (s.vis) s.pide(); }).observe(el); else s.vis = true;
    s.mide();
  }
  var V = Visor.prototype;
  V.usa = function (m) {
    var s = this;
    if (s.foco) s.suelta(true);
    if (s.m) { s.esc.remove(s.m.raiz); s.m.raiz.traverse(function (o) { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(function (q) { if (q.map) q.map.dispose(); q.dispose(); }); }); }
    s.m = m; s.esc.add(m.raiz); s.desarmado = false; s.res = null; s.efx = [];
    s.mallas = []; m.raiz.traverse(function (o) { if (o.isMesh && o.userData.parte) s.mallas.push(o); });
    m.partes.forEach(function (p) {
      p.mats = []; p.g.traverse(function (o) { if (o.isMesh) [].concat(o.material).forEach(function (q) { if (p.mats.indexOf(q) < 0) { p.mats.push(q); if (q.emissive) q.userData.em = [q.emissive.getHex(), q.emissiveIntensity]; } }); });
      var inf = INFO[p.info], sp = rotulo(inf.n.replace(/ \(.*\)$/, ''), TXT[inf.c]); sp.visible = !!s.nombres; p.rot = sp;
      var bx = new T.Box3().setFromObject(p.g), c = bx.getCenter(new T.Vector3()); sp.position.set(c.x, bx.max.y + 1.2, c.z); p.g.add(sp);
    });
    s.luz.position.set(m.centro.x - 40, m.centro.y + 80, m.centro.z + 50);
    s.pide();
  };
  V.mide = function () {
    var s = this, w = s.el.clientWidth, h = s.el.clientHeight; if (!w || !h) return;
    var d = Math.min(window.devicePixelRatio || 1, 2), W = Math.round(w * d), Hh = Math.round(h * d);
    if (W !== s.W || Hh !== s.H) { s.W = s.cvA.width = s.cvB.width = W; s.H = s.cvA.height = s.cvB.height = Hh; }
    s.wc = w; s.hc = h; s.cam.aspect = w / h; s.cam.updateProjectionMatrix();
    /* diseño ancho (ficha encima, a la derecha) desde 992 px de ventana, como en el CSS */
    s.el.classList.toggle('pc-ancho', window.innerWidth >= 992);
  };
  V.dist = function () { var m = this.m, r = m ? m.radio : 30, f = this.cam.fov * GR / 2, a = Math.min(1, this.cam.aspect); return r / Math.sin(f) / Math.max(0.55, a) * 0.92 / this.zoom; };
  V.camara = function () {
    var s = this, c = s.m ? s.m.centro : new T.Vector3(), d = s.dist();
    s.cam.position.set(c.x + d * Math.cos(s.elv) * Math.sin(s.az), c.y + d * Math.sin(s.elv), c.z + d * Math.cos(s.elv) * Math.cos(s.az));
    s.cam.lookAt(c);
  };
  V.pide = function () { var s = this; if (s.raf || !s.m) return; s.raf = requestAnimationFrame(function (t) { s.raf = 0; s.cuadro(t); }); };
  /* tween: fn(k) con k de 0 a 1; devuelve una promesa. dur 0 (rápido o movimiento reducido): se aplica al final de inmediato */
  V.anima = function (dur, fn) {
    var s = this;
    return new Promise(function (ok) {
      if (!(dur > 0) || s.rapido) { fn(1); s.pide(); ok(); return; }
      s.tw.push({ t0: null, dur: dur * 1000, fn: fn, ok: ok }); s.pide();
    });
  };
  V.cuadro = function (t) {
    var s = this, dt = s.tUlt ? Math.min(0.05, (t - s.tUlt) / 1000) : 0.016; s.tUlt = t;
    var sigue = false;
    s.tw = s.tw.filter(function (w) { if (w.t0 == null) w.t0 = t; var k = Math.min(1, (t - w.t0) / w.dur); w.fn(suave(k)); if (k >= 1) { w.ok(); return false; } sigue = true; return true; });
    if (s.giro && !RM && s.m) { s.m.ref.rotores.forEach(function (r) { r.rotation.z += dt * 18; }); sigue = true; }
    if (s.m && s.m.tipo === 'alm' && s.hddGira && !RM) { var p = s.m.ref.hdd; p.disco.rotation.y += dt * 12; p.brazo.rotation.y = -0.35 + Math.sin(t / 380) * 0.28; sigue = true; }
    if (s.foco && s.piv && !s.arrastra && !RM && !s.tw.length) { s.piv.rotation.y += dt * 0.35; sigue = true; }
    if (s.res) { var e = 0.3 + 0.25 * Math.sin(t / 160); s.res.mats.forEach(function (q) { if (q.emissive) { q.emissive.set(0xF59E0B); q.emissiveIntensity = e; } }); sigue = true; }
    s.efx = s.efx.filter(function (f) { var vivo = f.cada(dt, t); if (vivo) sigue = true; return vivo; });
    s.camara(); s.dibuja();
    if (sigue && s.vis) s.pide();
  };
  V.dibuja = function () {
    var s = this; if (!s.W) return;
    var r = motor(), c = r.domElement; if (c.width !== s.W || c.height !== s.H) r.setSize(s.W, s.H, false);
    s.rotulos();
    if (s.foco) {
      var p = s.foco; p.g.visible = false; r.render(s.esc, s.cam); s.cA.clearRect(0, 0, s.W, s.H); s.cA.drawImage(c, 0, 0);
      p.g.visible = true; var ocul = [];
      s.esc.children.forEach(function (o) { if (o !== s.piv && !o.isLight && o.visible) { ocul.push(o); o.visible = false; } });
      r.render(s.esc, s.cam); s.cB.clearRect(0, 0, s.W, s.H); s.cB.drawImage(c, 0, 0);
      ocul.forEach(function (o) { o.visible = true; });
    } else {
      r.render(s.esc, s.cam); s.cA.clearRect(0, 0, s.W, s.H); s.cA.drawImage(c, 0, 0); s.cB.clearRect(0, 0, s.W, s.H);
    }
  };
  /* los rótulos miden unos 13 px de alto en pantalla, a cualquier distancia */
  V.rotulos = function () {
    var s = this; if (!s.m) return;
    var hv = 2 * Math.tan(s.cam.fov * GR / 2), v = new T.Vector3();
    s.m.partes.forEach(function (p) {
      var sp = p.rot; if (!sp) return; sp.visible = !!s.nombres && !s.foco; if (!sp.visible) return;
      sp.getWorldPosition(v); var d = v.distanceTo(s.cam.position), upx = d * hv / Math.max(1, s.hc), k = 22 / sp.userData.px[1];
      var es = p.g.getWorldScale(new T.Vector3()).x; sp.scale.set(sp.userData.px[0] * k * upx / es, 22 * upx / es, 1);
    });
  };
  V.controles = function () {
    var s = this, cv = s.cvB, ini = null;
    cv.addEventListener('pointerdown', function (e) { ini = { x: e.clientX, y: e.clientY, az: s.az, el: s.elv, mov: false, tipo: e.pointerType }; if (s.piv) ini.ry = s.piv.rotation.y, ini.rx = s.piv.rotation.x; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
    cv.addEventListener('pointermove', function (e) {
      if (!ini) return; var dx = e.clientX - ini.x, dy = e.clientY - ini.y;
      if (!ini.mov && Math.hypot(dx, dy) < 5) return; ini.mov = true; s.arrastra = true;
      var vert = ini.tipo === 'mouse' || ini.tipo === 'pen';
      if (s.foco && s.piv) { s.piv.rotation.y = ini.ry + dx * 0.01; if (vert) s.piv.rotation.x = Math.max(-1.2, Math.min(1.2, ini.rx + dy * 0.008)); }
      else { s.az = ini.az - dx * 0.008; if (vert) s.elv = Math.max(0.06, Math.min(1.4, ini.el + dy * 0.006)); }
      s.pide();
    });
    function fin(e) { if (!ini) return; var fue = ini.mov; ini = null; s.arrastra = false; if (!fue && e.type === 'pointerup') s.toca(e.clientX, e.clientY); s.pide(); }
    cv.addEventListener('pointerup', fin); cv.addEventListener('pointercancel', fin);
    cv.addEventListener('wheel', function (e) { if (!e.ctrlKey) return; e.preventDefault(); s.zoom = Math.max(0.6, Math.min(3, s.zoom * (e.deltaY < 0 ? 1.1 : 0.91))); s.pide(); }, { passive: false });
    cv.addEventListener('keydown', function (e) {
      var k = e.key, h = true;
      if (k === 'ArrowLeft') s.az += 0.15; else if (k === 'ArrowRight') s.az -= 0.15; else if (k === 'ArrowUp') s.elv = Math.min(1.4, s.elv + 0.1); else if (k === 'ArrowDown') s.elv = Math.max(0.06, s.elv - 0.1);
      else if (k === '+' || k === '=') s.zoom = Math.min(3, s.zoom * 1.15); else if (k === '-') s.zoom = Math.max(0.6, s.zoom / 1.15); else if (k === '0') s.inicio(); else h = false;
      if (h) { e.preventDefault(); s.pide(); }
    });
    var ctl = $('.pc-ctl', s.el.parentNode);
    if (ctl) ctl.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]'); if (!b) return; var a = b.getAttribute('data-a');
      if (a === 'izq') s.az += 0.3; else if (a === 'der') s.az -= 0.3; else if (a === 'arr') s.elv = Math.min(1.4, s.elv + 0.15); else if (a === 'aba') s.elv = Math.max(0.06, s.elv - 0.15);
      else if (a === 'mas') s.zoom = Math.min(3, s.zoom * 1.2); else if (a === 'men') s.zoom = Math.max(0.6, s.zoom / 1.2); else if (a === 'ini') s.inicio();
      s.pide();
    });
  };
  V.inicio = function () { this.az = this.opt.az == null ? -0.85 : this.opt.az; this.elv = this.opt.el == null ? 0.38 : this.opt.el; this.zoom = 1; };
  V.toca = function (x, y) {
    var s = this; if (!s.opt.elige) return;
    var r = s.cvB.getBoundingClientRect(), nd = new T.Vector2((x - r.left) / r.width * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    s.ray.setFromCamera(nd, s.cam);
    var hs = s.ray.intersectObjects(s.mallas, false).filter(function (h) { var o = h.object; while (o) { if (!o.visible) return false; o = o.parent; } return true; });
    var p = hs.length ? hs[0].object.userData.parte : null;
    if (s.foco) { if (!p || p !== s.foco) s.opt.elige(null); return; }
    if (p && !(p.id === 'gab' && hs.length > 1 && hs[0].object === s.m.ref.vidrio)) s.opt.elige(p);
    else if (p) { var q = hs[1] && hs[1].object.userData.parte; s.opt.elige(q || p); }
  };
  /* enfoque: la pieza va al frente, crece y gira despacio; el fondo se difumina (CSS) */
  V.enfoca = function (p) {
    var s = this; if (s.foco === p) return Promise.resolve(); if (s.foco) s.suelta(true);
    s.camara(); s.foco = p;
    var bx = new T.Box3().setFromObject(p.g); p.rot.visible = false; bx = new T.Box3().setFromObject(p.g);
    var c = bx.getCenter(new T.Vector3()), sz = bx.getSize(new T.Vector3()), mx = Math.max(sz.x, sz.y, sz.z, 0.5);
    var piv = new T.Group(); piv.position.copy(c); s.esc.add(piv); p.par0 = p.g.parent; piv.attach(p.g); s.piv = piv; p.c0 = c.clone();
    var dir = new T.Vector3(); s.cam.getWorldDirection(dir);
    var d = s.cam.position.distanceTo(s.m.centro) * 0.7, dest = s.cam.position.clone().addScaledVector(dir, d), hv = 2 * d * Math.tan(s.cam.fov * GR / 2);
    if (s.el.classList.contains('pc-ancho')) { var der = new T.Vector3().crossVectors(dir, s.cam.up).normalize(); dest.addScaledVector(der, -hv * s.cam.aspect * 0.19); }
    var k = Math.min(7, hv * (s.el.classList.contains('pc-ancho') ? 0.55 : 0.62) / mx);
    s.el.classList.add('pc-foco');
    return s.anima(RM ? 0 : 0.65, function (t) { piv.position.lerpVectors(c, dest, t); piv.scale.setScalar(lerp(1, k, t)); });
  };
  V.suelta = function (rapido) {
    var s = this, p = s.foco, piv = s.piv; if (!p) return Promise.resolve();
    s.el.classList.remove('pc-foco');
    var p0 = piv.position.clone(), k0 = piv.scale.x, ry = piv.rotation.y % (2 * Math.PI), rx = piv.rotation.x;
    if (ry > Math.PI) ry -= 2 * Math.PI; if (ry < -Math.PI) ry += 2 * Math.PI;
    function fin() { (p.par0 || s.esc).attach(p.g); s.esc.remove(piv); s.piv = null; s.foco = null; s.pide(); }
    if (rapido || RM) { piv.position.copy(p.c0); piv.scale.setScalar(1); piv.rotation.set(0, 0, 0); fin(); return Promise.resolve(); }
    s.foco = p;
    return s.anima(0.5, function (t) { piv.position.lerpVectors(p0, p.c0, t); piv.scale.setScalar(lerp(k0, 1, t)); piv.rotation.set(lerp(rx, 0, t), lerp(ry, 0, t), 0); }).then(fin);
  };
  /* desarmar / armar: cada pieza a su posición separada (escalonado) */
  V.explota = function (des) {
    var s = this, ps = s.m.partes, prom = [];
    ps.forEach(function (p, i) {
      var a = p.g.position.clone(), b = des ? p.exp.clone() : new T.Vector3();
      var subs = p.sub.map(function (q) { if (!q.o.userData.p0) q.o.userData.p0 = q.o.position.clone(); return { o: q.o, a: q.o.position.clone(), b: des ? q.o.userData.p0.clone().add(q.exp) : q.o.userData.p0.clone() }; });
      prom.push(new Promise(function (ok) { setTimeout(function () { s.anima(0.75, function (t) { p.g.position.lerpVectors(a, b, t); subs.forEach(function (q) { q.o.position.lerpVectors(q.a, q.b, t); }); }).then(ok); }, (s.rapido || RM) ? 0 : i * 45); }));
    });
    var z0 = s.zoom, z1 = des ? Math.min(z0, 0.72) : Math.max(z0, 1);
    prom.push(s.anima(0.75, function (t) { s.zoom = lerp(z0, z1, t); }));
    s.desarmado = des; return Promise.all(prom);
  };
  /* G51: separación gradual, de 0 (armado) a 1 (todo separado) */
  V.separa = function (k) {
    var s = this; s.m.partes.forEach(function (p) { p.g.position.copy(p.exp).multiplyScalar(k); p.sub.forEach(function (q) { if (!q.o.userData.p0) q.o.userData.p0 = q.o.position.clone(); q.o.position.copy(q.o.userData.p0).addScaledVector(q.exp, k); }); });
    s.zoom = 1 - 0.28 * k; s.desarmado = k > 0.5; s.pide();
  };
  /* efectos del mantenimiento */
  V.aire = function (de, a, dur) {
    var s = this; if (s.rapido) return Promise.resolve(); SON.aire(dur);
    var g = new T.Group(), h = H(g), lata = new T.Group(); g.add(lata);
    h.cil(1.3, 1.3, 7, h.mat('#2563EB', { r: 0.4, m: 0.3 }), 0, 0, 0, null, lata); h.cil(0.5, 0.5, 1, h.mat('#e2e8f0'), 0, 4, 0, null, lata); h.cil(0.12, 0.12, 4, h.mat('#DC2626'), 0, 4.6, 2, 'z', lata);
    var A = new T.Vector3().fromArray(de), B = new T.Vector3().fromArray(a); lata.position.copy(A); lata.lookAt(B); lata.rotateX(Math.PI / 2);
    var n = 70, pos = new Float32Array(n * 3), sem = []; for (var i = 0; i < n; i++) sem.push([Math.random(), (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2]);
    var gm = new T.BufferGeometry(); gm.setAttribute('position', new T.BufferAttribute(pos, 3));
    var pts = new T.Points(gm, new T.PointsMaterial({ color: 0xbfdbfe, size: 0.5, transparent: true, opacity: 0.8, depthWrite: false })); g.add(pts);
    s.esc.add(g); var t0 = null, D = (dur || 0.8) * 1000;
    return new Promise(function (ok) {
      s.efx.push({ cada: function (dt, t) {
        if (t0 == null) t0 = t; var e = (t - t0) / D;
        for (var i = 0; i < n; i++) { var f = (sem[i][0] + e * 2.2) % 1, sp = f * 2.2; pos[i * 3] = lerp(A.x, B.x, f) + sem[i][1] * sp; pos[i * 3 + 1] = lerp(A.y, B.y, f) + sem[i][2] * sp; pos[i * 3 + 2] = lerp(A.z, B.z, f) + sem[i][3] * sp; }
        gm.attributes.position.needsUpdate = true;
        if (e >= 1) { s.esc.remove(g); g.traverse(function (o) { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); ok(); return false; }
        return true;
      } }); s.pide();
    });
  };
  V.dedo = function (pos) {
    var s = this, g = new T.Group(), m = new T.Mesh(new T.CapsuleGeometry(0.8, 3.2, 6, 12), new T.MeshStandardMaterial({ color: 0xD8A07E, roughness: 0.7 }));
    m.castShadow = true; g.add(m); g.position.fromArray(pos); m.rotation.z = 0.6; s.esc.add(g); s.pide();
    return function () { s.esc.remove(g); m.geometry.dispose(); m.material.dispose(); s.pide(); };
  };
  V.sinPolvo = function (p, dur) { var s = this, ls = p.polvo; if (!ls.length) return Promise.resolve(); return s.anima(dur || 0.8, function (t) { ls.forEach(function (q) { q.material.opacity = 0.95 * (1 - t); q.visible = t < 0.99; }); }); };
  /* resaltado: brillo ámbar que late; al quitarlo cada material recupera su brillo propio (la pantalla de la laptop tiene el suyo) */
  V.resalta = function (p) { var s = this; if (s.res && s.res !== p) s.res.mats.forEach(function (q) { if (q.emissive && q.userData.em) { q.emissive.setHex(q.userData.em[0]); q.emissiveIntensity = q.userData.em[1]; } }); s.res = p || null; s.pide(); };
  V.parte = function (id) { return this.m.partes.filter(function (p) { return p.id === id; })[0]; };

  /* ---------------- pasos del mantenimiento ---------------- */
  function torn(s, m, quita) {
    if (!s.rapido) SON.tornillo(7);
    var ts = m.ref.tornillos; return s.anima(0.8, function (t) { ts.forEach(function (o) { if (!o.userData.p0) o.userData.p0 = o.position.clone(); o.rotation.y = t * 12; o.visible = quita ? t < 0.98 : t > 0.02; }); });
  }
  function desconecta(s, m, sale) {
    if (!s.rapido) SON.clic();
    var c = m.ref.corriente; return s.anima(0.6, function (t) { c.position.set(m.tipo === 'esc' ? 0 : 6 * (sale ? t : 1 - t), 0, m.tipo === 'esc' ? -10 * (sale ? t : 1 - t) : 0); c.visible = sale ? t < 0.98 : true; });
  }
  function vidrio(s, m, quita) { var v = m.ref.vidrio, a = v.position.x; return s.anima(0.8, function (t) { v.position.x = lerp(a, quita ? -32 : -10.7, t); }); }
  function voltea(s, m, abajo) {
    var tp = m.ref.tapa, vol = m.ref.volteo, a0 = tp.rotation.x, v0 = vol.rotation.z;
    return s.anima(0.6, function (t) { tp.rotation.x = lerp(a0, abajo ? 0 : -110 * GR, t); }).then(function () {
      if (!s.rapido) SON.whoosh();
      return s.anima(0.9, function (t) { vol.rotation.z = lerp(v0, abajo ? Math.PI : 0, t); });
    });
  }
  function tapaInf(s, m, quita) { var tp = m.ref.tapaInf, a = tp.position.y; return s.anima(0.7, function (t) { tp.position.y = lerp(a, quita ? -8 : 0.125, t); }); }
  function mueve(s, p, dv, dur) { var a = p.g.position.clone(), b = a.clone().add(new T.Vector3().fromArray(dv)); return s.anima(dur || 0.8, function (t) { p.g.position.lerpVectors(a, b, t); }); }
  function pastaA(s, p, a, b, col) { var me = p.m; if (col) me.material.color.set(col); return s.anima(0.9, function (t) { var k = lerp(a, b, t); me.scale.set(Math.max(0.001, k), 1, Math.max(0.001, k)); me.visible = k > 0.01; }); }

  var MANT = {
    'esc-pre': { titulo: 'PC de escritorio · mantenimiento preventivo', mat: 'Desarmador de cruz (Phillips #2), aire comprimido, paños de microfibra, alcohol isopropílico (70 % por fuera; 90 % o más por dentro), hisopos, pulsera antiestática y cubrebocas.', polvo: true, pasos: [
      { t: 'Apaga y desconecta', d: 'Apaga el equipo por completo, desconecta el cable de corriente y presiona una vez el botón de encendido para descargar la energía que queda. Trabaja en un lugar ventilado y con cubrebocas.', f: ['hpT'], a: function (s, m) { return desconecta(s, m, true); } },
      { t: 'Descárgate de estática', d: 'Ponte la pulsera antiestática conectada al chasis (o toca una parte metálica del gabinete) antes de tocar componentes.', f: ['hpT'], a: function (s) { s.resalta(s.parte('gab')); return s.anima(0.9, function () {}); } },
      { t: 'Exterior y filtro de polvo', d: 'Limpia por fuera con un paño de microfibra humedecido con alcohol isopropílico al 70 % (nunca lo apliques directo al equipo). Saca el filtro del frente: se limpia con aire comprimido o con agua, y debe secar por completo antes de regresarlo.', f: ['hpT'], a: function (s, m) { s.resalta(null); var gb = s.parte('gab'), f = m.ref.filtro; return s.anima(0.7, function (t) { f.position.y = 22.5 + 46 * t; gb.polvo[0].position.y = 46 * t; }).then(function () { return s.aire([-6, 60, 34], [0, 68, 20], 0.8); }).then(function () { return s.sinPolvo(gb, 0.6); }).then(function () { return s.anima(0.7, function (t) { f.position.y = 68.5 - 46 * t; }); }); } },
      { t: 'Quita la tapa lateral', d: 'Retira los tornillos de la tapa lateral y deslízala para abrir el gabinete.', f: ['hpT'], a: function (s, m) { return torn(s, m, true).then(function () { return vidrio(s, m, true); }); } },
      { t: 'Aire de arriba hacia abajo', d: 'Sopla el polvo suelto con ráfagas cortas de aire comprimido, empezando por arriba del gabinete y bajando, para que el polvo caiga y salga.', f: ['hpT'], a: function (s) { return s.aire([-26, 46, 0], [2, 40, -6], 0.7).then(function () { return s.aire([-26, 34, 6], [2, 26, -2], 0.7); }).then(function () { return s.aire([-26, 16, 6], [2, 8, 0], 0.7); }); } },
      { t: 'Sujeta cada ventilador', d: 'Detén las aspas con un dedo o un hisopo mientras les aplicas aire, para que el aire comprimido no las haga girar más rápido.', f: ['hpT'], a: function (s) { var fn = s.parte('fan'); s.resalta(fn); var q = s.dedo([-3, 17, 16.5]); return s.aire([-28, 26, 12], [0, 20, 18], 0.9).then(function () { return s.sinPolvo(fn, 0.6); }).then(function () { q(); s.resalta(null); }); } },
      { t: 'Disipador y tarjeta de video', d: 'Limpia las aletas del disipador del procesador y la tarjeta de video con ráfagas cortas, sujetando también sus ventiladores.', f: ['hpT'], a: function (s) { var d = s.parte('dis'), g = s.parte('gpu'); s.resalta(d); var q = s.dedo([-2, 38, -2]); return s.aire([-24, 40, 8], [0, 35, -6], 0.8).then(function () { return s.sinPolvo(d, 0.5); }).then(function () { q(); s.resalta(g); return s.aire([-24, 14, 6], [3, 19, -6], 0.8); }).then(function () { return s.sinPolvo(g, 0.5); }).then(function () { s.resalta(null); }); } },
      { t: 'Rejillas de la fuente de poder', d: 'Limpia con aire las rejillas de ventilación de la fuente. La fuente no se abre.', f: ['hpT'], a: function (s) { var p = s.parte('psu'); s.resalta(p); return s.aire([-22, 18, -6], [0, 9.4, -13], 0.8).then(function () { return s.sinPolvo(p, 0.5); }).then(function () { s.resalta(null); }); } },
      { t: 'Cierra y revisa los cables', d: 'Revisa que todos los cables estén conectados, coloca la tapa con sus tornillos y vuelve a conectar el cable de corriente.', f: ['hpT'], a: function (s, m) { return vidrio(s, m, false).then(function () { return torn(s, m, false); }).then(function () { return desconecta(s, m, false); }); } },
      { t: 'Enciende y comprueba', d: 'Al encender, los ventiladores deben girar sin ruidos extraños. Frecuencia sugerida: el exterior cada mes y el interior cada 3 a 6 meses.', f: ['hpT'], a: function (s) { if (!s.rapido) { SON.ventilador(1.8); SON.ok(); } s.giro = true; s.pide(); return s.anima(0.3, function () {}); } }
    ] },
    'esc-cor': { titulo: 'PC de escritorio · mantenimiento correctivo (sobrecalentamiento)', mat: 'Desarmador de cruz, alcohol isopropílico de 90 % o más, hisopos, paño sin pelusa, pasta térmica nueva, aire comprimido y pulsera antiestática.', polvo: 'seca', pasos: [
      { t: 'El síntoma', d: 'El equipo se calienta mucho y se apaga solo con trabajo pesado. Es mantenimiento correctivo: se repara algo que ya falló, a diferencia del preventivo, que busca evitar la falla.', f: ['ibm'], a: function (s) { s.resalta(s.parte('dis')); return s.anima(0.6, function () {}); } },
      { t: 'Apaga, desconecta y descárgate', d: 'Apaga, desconecta el cable de corriente, presiona una vez el botón de encendido y ponte la pulsera antiestática.', f: ['hpT'], a: function (s, m) { s.resalta(null); return desconecta(s, m, true); } },
      { t: 'Abre el gabinete', d: 'Quita los tornillos y la tapa lateral.', f: ['hpT'], a: function (s, m) { return torn(s, m, true).then(function () { return vidrio(s, m, true); }); } },
      { t: 'Revisa el disipador', d: 'El disipador del procesador tiene las aletas tapadas de polvo: el aire no pasa y el calor no sale.', f: ['hpT'], a: function (s) { s.resalta(s.parte('dis')); var z0 = s.zoom, z1 = s.cam.aspect < 1 ? 1.2 : 1.5; return s.anima(0.8, function (t) { s.zoom = lerp(z0, z1, t); }); } },
      { t: 'Retira el disipador', d: 'Desconecta el cable de su ventilador, afloja sus tornillos y sepáralo del procesador.', f: ['hpT'], a: function (s) { var d = s.parte('dis'); s.resalta(null); if (!s.rapido) SON.tornillo(6); var z0 = s.zoom, z1 = Math.min(z0, s.cam.aspect < 1 ? 1 : 1.1); return Promise.all([mueve(s, d, [-16, 8, 0], 0.9), s.anima(0.9, function (t) { s.zoom = lerp(z0, z1, t); })]); } },
      { t: 'Quita la pasta vieja', d: 'La pasta térmica vieja está seca. Límpiala del procesador y de la base del disipador con alcohol isopropílico de alta concentración (90 % o más) y un hisopo.', f: ['hpT', 'pasta'], a: function (s) { var p = s.parte('pasta'); s.resalta(p); return pastaA(s, p, 1, 0).then(function () { s.resalta(null); }); } },
      { t: 'Pon pasta nueva', d: 'Aplica una capa nueva y delgada de pasta térmica: su función es eliminar los huecos de aire entre el procesador y el disipador.', f: ['hpT', 'pasta'], a: function (s) { var p = s.parte('pasta'); return pastaA(s, p, 0, 1, COL.pasta); } },
      { t: 'Limpia el disipador', d: 'Con el disipador fuera, limpia sus aletas con aire comprimido sujetando el ventilador.', f: ['hpT'], a: function (s) { var d = s.parte('dis'), q = s.dedo([-15, 42, -2]); return s.aire([-38, 46, 10], [-14, 43, -6], 0.9).then(function () { return s.sinPolvo(d, 0.6); }).then(q); } },
      { t: 'Vuelve a montar', d: 'Coloca el disipador sobre el procesador, aprieta sus tornillos, conecta su ventilador, cierra el gabinete y conecta la corriente.', f: ['hpT'], a: function (s, m) { var d = s.parte('dis'); s.zoom = 1; if (!s.rapido) SON.tornillo(6); return mueve(s, d, [16, -8, 0], 0.9).then(function () { return vidrio(s, m, false); }).then(function () { return torn(s, m, false); }).then(function () { return desconecta(s, m, false); }); } },
      { t: 'Comprueba', d: 'Enciende y vigila la temperatura. Como mantenimiento, HP sugiere una limpieza a fondo al año y cambiar la pasta si la temperatura subió.', f: ['hpT'], a: function (s) { if (!s.rapido) { SON.ventilador(1.8); SON.ok(); } s.giro = true; s.pide(); return s.anima(0.3, function () {}); } }
    ] },
    'lap-pre': { titulo: 'Laptop · mantenimiento preventivo', mat: 'Aire comprimido, paños de microfibra, alcohol isopropílico (70–75 %), agua destilada o limpiador de pantallas e hisopos.', polvo: true, pasos: [
      { t: 'Apaga y desconecta', d: 'Apaga la laptop, desconecta el cargador y los dispositivos externos y, si la batería es removible, quítala.', f: ['dell', 'asus'], a: function (s, m) { return desconecta(s, m, true); } },
      { t: 'Rejillas', d: 'Aplica aire comprimido en ráfagas cortas con la lata a unos 15–20 cm de la rejilla. El aire fuerte muy de cerca puede dañar las aspas; no uses compresores de aire.', f: ['dell', 'asus', 'hpL'], a: function (s) { var c = s.parte('chasis'); s.resalta(c); s.az = -2.6; return s.anima(0.6, function () {}).then(function () { return s.aire([-14, 8, -32], [-12.5, 1, -11.6], 0.9); }).then(function () { return s.sinPolvo(c, 0.6); }).then(function () { s.resalta(null); }); } },
      { t: 'Teclado con aire', d: 'Inclina el equipo unos 75° y aplica aire en ráfagas cortas entre las teclas, con la lata en posición vertical para que no salga líquido.', f: ['hpL'], a: function (s, m) { var r = m.ref.volteo, p = s.parte('pan'); s.az = -0.6; return s.anima(0.8, function (t) { r.rotation.x = -75 * GR * t; r.position.z = 9 * t; r.position.y = 0.95 + 10 * t; }).then(function () { return s.aire([0, 30, 18], [0, 12, 4], 0.9); }).then(function () { return s.sinPolvo(p, 0.6); }).then(function () { return s.anima(0.8, function (t) { r.rotation.x = -75 * GR * (1 - t); r.position.z = 9 * (1 - t); r.position.y = 0.95 + 10 * (1 - t); }); }); } },
      { t: 'Teclas', d: 'Pasa un paño de microfibra humedecido (no mojado) con alcohol isopropílico al 70 % o más sobre cada tecla; que no escurra líquido al teclado.', f: ['hpL'], a: function (s) { var p = s.parte('pan'); s.resalta(p); return s.anima(1.1, function () {}).then(function () { s.resalta(null); }); } },
      { t: 'Pantalla', d: 'Usa un paño de microfibra con agua destilada o limpiador de pantallas (HP) o con alcohol de 70 a 75 % (ASUS). Nunca rocíes el líquido directo sobre la pantalla.', f: ['hpL', 'asus'], a: function (s, m) { var pm = m.ref.pantalla.material; return s.anima(1.2, function (t) { pm.emissiveIntensity = 0.35 + 0.5 * Math.sin(t * Math.PI); }); } },
      { t: '¿Y por dentro?', d: 'Si hay polvo dentro del ventilador o del disipador, ASUS recomienda llevar el equipo a su centro de servicio; abrir algunos modelos puede anular la garantía (HP). Si el manual lo permite: voltea el equipo, quita la tapa inferior y limpia el ventilador con aire, sujetando sus aspas.', f: ['asus', 'hpL'], a: function (s, m) { var fn = s.parte('fan'); s.az = -0.85; s.elv = 0.7; return voltea(s, m, true).then(function () { return torn(s, m, true); }).then(function () { return tapaInf(s, m, true); }).then(function () { s.resalta(fn); var q = s.dedo([10.5, 5, -4.5]); return s.aire([24, 20, 6], [10.5, 2.2, -6.6], 0.9).then(function () { return s.sinPolvo(fn, 0.6); }).then(function () { q(); s.resalta(null); }); }); } },
      { t: 'Cierra y comprueba', d: 'Coloca la tapa inferior con sus tornillos, regresa el equipo y conecta el cargador. Frecuencia: exterior cada 3 a 6 meses; interior una vez al año o cuando notes problemas de rendimiento.', f: ['hpL'], a: function (s, m) { return tapaInf(s, m, false).then(function () { return torn(s, m, false); }).then(function () { return voltea(s, m, false); }).then(function () { return desconecta(s, m, false); }).then(function () { if (!s.rapido) SON.ok(); s.elv = 0.38; }); } }
    ] },
    'lap-cor': { titulo: 'Laptop · mantenimiento correctivo (cambio de disco duro por SSD)', mat: 'Desarmador de precisión, unidad SSD SATA de 2.5", el manual de servicio del modelo y un respaldo de tus datos.', polvo: false, pasos: [
      { t: 'El síntoma', d: 'El disco duro hace clics y el sistema no arranca: falla de una unidad con piezas móviles. Es mantenimiento correctivo: se repara después de la falla. Si aún es posible, respalda tus datos.', f: ['ibm', 'hdd'], a: function (s) { s.resalta(s.parte('hdd')); if (!s.rapido) SON.disco(); return s.anima(0.6, function () {}); } },
      { t: 'Apaga y desconecta', d: 'Apaga, desconecta el cargador y los dispositivos y, si la batería es removible, quítala.', f: ['dell', 'asus'], a: function (s, m) { s.resalta(null); return desconecta(s, m, true); } },
      { t: 'Voltea y abre', d: 'Cierra la tapa, voltea el equipo y quita los tornillos de la tapa inferior como indique el manual de servicio. Abrir algunos modelos puede anular la garantía.', f: ['hpL'], a: function (s, m) { s.elv = 0.75; return voltea(s, m, true).then(function () { return torn(s, m, true); }).then(function () { return tapaInf(s, m, true); }); } },
      { t: 'Desconecta la batería interna', d: 'Antes de tocar componentes, suelta el conector de la batería de la tarjeta madre, como indique el manual.', f: ['dell'], a: function (s) { var c = s.parte('cab'); s.resalta(c); if (!s.rapido) SON.clic(); return s.anima(0.8, function () {}).then(function () { s.resalta(null); }); } },
      { t: 'Saca el disco duro', d: 'Quita sus tornillos, desliza la unidad para soltar el conector SATA y sácala de su bahía.', f: ['sata'], a: function (s, m) { var h = s.parte('hdd'); if (!s.rapido) SON.tornillo(5); return mueve(s, h, [8, -6, 0], 0.9); } },
      { t: 'Coloca el SSD', d: 'El SSD SATA de 2.5" usa los mismos conectores SATA: entra en la misma bahía y el mismo conector. Fíjalo con sus tornillos.', f: ['sata', 'ssd'], a: function (s, m) {
        var h = s.parte('hdd'); h.g.visible = false; var g = new T.Group(); m.ref.volteo.children[0].add(g); var hg = H(g);
        hg.caja(10, 0.7, 7, hg.mat(COL.ssd, { r: 0.35, m: 0.4 }), 10.5, 1.0, 6.6); hg.caja(6, 0.03, 4, hg.mat('#f0fdfa', { r: 0.7 }), 10.5, 0.63, 6.6);
        var p = { id: 'ssd', info: 'ssd', g: g, exp: new T.Vector3(), sub: [], polvo: [], mats: [] }; g.traverse(function (o) { if (o.isMesh) { o.userData.parte = p; p.mats.push(o.material); o.material.userData.em = [0, 0]; } });
        m.partes.push(p); g.position.set(8, -6, 0); if (!s.rapido) SON.tornillo(5); s.resalta(p);
        return s.anima(0.9, function (t) { g.position.set(8 * (1 - t), -6 * (1 - t), 0); }).then(function () { s.resalta(null); if (!s.rapido) SON.clic(); });
      } },
      { t: 'Cierra el equipo', d: 'Reconecta la batería, coloca la tapa inferior con sus tornillos, voltea el equipo y conecta el cargador.', f: ['dell', 'hpL'], a: function (s, m) { if (!s.rapido) SON.clic(); return tapaInf(s, m, false).then(function () { return torn(s, m, false); }).then(function () { return voltea(s, m, false); }).then(function () { return desconecta(s, m, false); }); } },
      { t: 'Instala y comprueba', d: 'Instala el sistema operativo o restaura tu respaldo en el SSD y comprueba que el equipo arranque. Sin piezas móviles, el SSD no tiene platos ni cabezas que se dañen.', f: ['ssd'], a: function (s) { s.elv = 0.38; if (!s.rapido) SON.ok(); return s.anima(0.3, function () {}); } }
    ] }
  };

  /* ---------------- interfaz ---------------- */
  function ficha(p, cont, cerrar) {
    var inf = INFO[p.info], c = COL[inf.c], t = TXT[inf.c];
    cont.style.setProperty('--pc', c); cont.style.setProperty('--pt', t);
    cont.innerHTML = '<div class="pc-ficha__cab"><span class="pc-ficha__pt" aria-hidden="true"></span><h3 id="' + (cont.id || 'pc-ficha') + '-t">' + esc(inf.n) + '</h3>' + (cerrar ? '<button type="button" class="pc-ficha__x" aria-label="Cerrar la ficha y volver al equipo"><i class="bi bi-x-lg" aria-hidden="true"></i></button>' : '') + '</div>' +
      '<p class="pc-ficha__q">' + esc(inf.q) + '</p>' + (window.PCINT && PCINT.de(p.info) ? '<button type="button" class="pc-dentro" data-interior="' + PCINT.de(p.info) + '">Ver por dentro</button>' : '') + '<h4>Para qué sirve</h4><p>' + esc(inf.f) + '</p>' +
      (inf.d.length ? '<h4>Datos</h4><ul>' + inf.d.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
      '<h4>Cuidado y limpieza</h4><p>' + esc(inf.k) + '</p><p class="pc-ficha__f">Fuentes: ' + inf.s.map(function (k) { return esc(S[k]); }).join(' · ') + ' (lista completa al final).</p>';
  }
  function chips(cont, partes, act) {
    cont.innerHTML = partes.map(function (p) { var inf = INFO[p.info]; return '<button type="button" class="pc-chip" data-p="' + p.id + '" style="--pc:' + COL[inf.c] + ';--pt:' + TXT[inf.c] + '" aria-pressed="' + (act === p.id) + '"><i aria-hidden="true"></i>' + esc(inf.n) + '</button>'; }).join('');
  }

  /* explorador (sección 1) y unidades (sección 2) */
  function Explorador(raiz, crea, cfg) {
    var est = $('.pc-escena', raiz), fic = $('.pc-ficha', raiz), lista = $('.pc-chips', raiz), v = new Visor(est, { az: cfg.az, el: cfg.el, elige: function (p) { elige(p); } }), ultimo = null;
    v.nombres = false;
    function carga(k) { v.usa(crea(k)); chips(lista, v.m.partes, null); fic.hidden = true; est.setAttribute('aria-label', cfg.aria(k)); }
    function elige(p) {
      if (!p) { v.suelta(false); fic.hidden = true; marca(null); if (ultimo) { var b = lista.querySelector('[data-p="' + ultimo + '"]'); if (b) b.focus(); } return; }
      SON.sel(); ultimo = p.id; ficha(p, fic, true); fic.hidden = false; marca(p.id); v.enfoca(p);
      if (v.m.tipo === 'alm' && p.id === 'hdd') { v.hddGira = true; SON.disco(); } else v.hddGira = false;
      v.pide();
    }
    function marca(id) { $$('.pc-chip', lista).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-p') === id)); }); }
    lista.addEventListener('click', function (e) { var b = e.target.closest('[data-p]'); if (!b) return; var p = v.parte(b.getAttribute('data-p')); if (v.foco === p) elige(null); else elige(p); });
    fic.addEventListener('click', function (e) { if (e.target.closest('.pc-ficha__x')) elige(null); });
    raiz.addEventListener('keydown', function (e) { if (e.key === 'Escape' && v.foco) { e.preventDefault(); elige(null); } });
    return { v: v, carga: carga, elige: elige };
  }

  function inicia() {
    var x1 = $('#pc-explora'), x2 = $('#pc-unidades'), x3 = $('#pc-mant');
    var sonB = $$('[data-pc-sonido]');
    function pintaSon() { sonB.forEach(function (b) { b.setAttribute('aria-pressed', String(AU.on)); b.innerHTML = '<i class="bi ' + (AU.on ? 'bi-volume-up' : 'bi-volume-mute') + '" aria-hidden="true"></i> Sonido: ' + (AU.on ? 'sí' : 'no'); }); }
    try { AU.on = localStorage.getItem('nequiz:pc3d:sonido') !== '0'; } catch (e) {}
    pintaSon();
    sonB.forEach(function (b) { b.addEventListener('click', function () { AU.on = !AU.on; try { localStorage.setItem('nequiz:pc3d:sonido', AU.on ? '1' : '0'); } catch (e) {} pintaSon(); if (AU.on) SON.sel(); }); });

    /* sección 1 */
    if (x1) {
      var E = Explorador(x1, function (k) { return k === 'lap' ? pcLaptop(false) : pcEscritorio(false); }, { aria: function (k) { return 'Modelo 3D de ' + (k === 'lap' ? 'una laptop' : 'una PC de escritorio') + '. Arrastra para girar; elige un componente en la lista o tocándolo.'; } });
      var eq = 'esc'; E.carga(eq);
      var bD = $('[data-pc="desarma"]', x1), bN = $('[data-pc="nombres"]', x1), ocupado = false;
      var sep = $('#pc-sep', x1), sepI = $('input', sep);
      sepI.addEventListener('input', function () { if (ocupado) return; if (E.v.foco) { E.v.suelta(true); $('.pc-ficha', x1).hidden = true; } E.v.separa(sepI.value / 100); txtD(true); });
      function txtD(mano) { sep.hidden = eq === 'lap'; if (mano !== true) sepI.value = E.v.desarmado ? 100 : 0; bD.innerHTML = E.v.desarmado ? '<i class="bi bi-box" aria-hidden="true"></i> Armar' : '<i class="bi bi-boxes" aria-hidden="true"></i> Desarmar'; bD.setAttribute('aria-pressed', String(!!E.v.desarmado)); }
      txtD();
      $$('[data-eq]', x1).forEach(function (b) { b.addEventListener('click', function () { if (ocupado) return; eq = b.getAttribute('data-eq'); $$('[data-eq]', x1).forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); }); E.carga(eq); txtD(); SON.clic(); }); });
      bD.addEventListener('click', function () {
        if (ocupado) return; ocupado = true; var v = E.v, des = !v.desarmado;
        (v.foco ? v.suelta(false) : Promise.resolve()).then(function () {
          SON.whoosh(); $('.pc-ficha', x1).hidden = true;
          if (v.m.tipo !== 'lap') return v.explota(des);
          if (des) return voltea(v, v.m, true).then(function () { return torn(v, v.m, true); }).then(function () { return v.explota(true); });
          return v.explota(false).then(function () { return torn(v, v.m, false); }).then(function () { return voltea(v, v.m, false); });
        }).then(function () { ocupado = false; txtD(); $$('.pc-chip', x1).forEach(function (b) { b.setAttribute('aria-pressed', 'false'); }); });
      });
      bN.addEventListener('click', function () { E.v.nombres = !E.v.nombres; bN.setAttribute('aria-pressed', String(E.v.nombres)); E.v.pide(); });
    }
    /* sección 2 */
    if (x2) {
      var U = Explorador(x2, function () { return pcUnidades(); }, { az: -0.5, el: 0.62, aria: function () { return 'Modelo 3D de un disco duro de 3.5 pulgadas abierto, un SSD SATA de 2.5 pulgadas con su carcasa transparente y un SSD NVMe M.2 2280. Elige una unidad para verla de cerca.'; } });
      U.carga('alm');
      var bG = $('[data-pc="gira"]', x2);
      if (bG) bG.addEventListener('click', function () { var v = U.v; v.hddGira = !v.hddGira; bG.setAttribute('aria-pressed', String(v.hddGira)); if (v.hddGira) SON.disco(); v.pide(); });
    }
    /* sección 3 */
    if (x3) {
      var est3 = $('.pc-escena', x3), v3 = new Visor(est3, { az: -0.85, el: 0.38 }), clave = 'esc-pre', paso = 0, corre = false;
      var tit = $('#pc-m-tit', x3), mat = $('#pc-m-mat', x3), cuerpo = $('#pc-m-paso', x3), puntos = $('#pc-m-puntos', x3), bSig = $('[data-m="sig"]', x3), bAnt = $('[data-m="ant"]', x3), bRe = $('[data-m="re"]', x3);
      function nuevo() { var M = MANT[clave], eqk = clave.slice(0, 3); v3.giro = false; v3.inicio(); v3.usa(eqk === 'lap' ? pcLaptop(M.polvo) : pcEscritorio(M.polvo)); est3.setAttribute('aria-label', 'Simulación 3D: ' + M.titulo + '.'); }
      function pinta() {
        var M = MANT[clave], P = M.pasos, i = Math.min(paso, P.length) - 1;
        tit.textContent = M.titulo; mat.textContent = M.mat;
        puntos.innerHTML = P.map(function (q, k) { return '<li class="' + (k < paso ? 'ok' : '') + (k === paso - 1 ? ' on' : '') + '"><span class="visually-hidden">Paso ' + (k + 1) + (k < paso ? ', hecho' : '') + '</span></li>'; }).join('');
        cuerpo.innerHTML = paso === 0 ? '<p class="pc-m__ini">Pulsa <b>Siguiente paso</b> para empezar. Cada paso mueve el modelo 3D y suena como en el taller.</p>'
          : '<p class="pc-m__n">Paso ' + paso + ' de ' + P.length + '</p><h4>' + esc(P[i].t) + '</h4><p>' + esc(P[i].d) + '</p><p class="pc-ficha__f">Fuente: ' + P[i].f.map(function (k) { return esc(S[k]); }).join(' · ') + '</p>' + (paso === P.length ? '<p class="pc-m__fin"><i class="bi bi-check-circle-fill" aria-hidden="true"></i> Mantenimiento terminado.</p>' : '');
        bSig.disabled = corre || paso >= P.length; bAnt.disabled = corre || paso === 0; bRe.disabled = corre;
        bSig.innerHTML = paso === 0 ? '<i class="bi bi-play-fill" aria-hidden="true"></i> Empezar' : 'Siguiente paso <i class="bi bi-arrow-right" aria-hidden="true"></i>';
      }
      /* ir a un paso: se rehace el modelo y se aplican al instante los pasos anteriores; el último se anima */
      function ir(n) {
        var P = MANT[clave].pasos; if (corre) return; corre = true; var anim = n === paso + 1;
        nuevo(); v3.rapido = true; var cadena = Promise.resolve();
        P.slice(0, anim ? n - 1 : n).forEach(function (q) { cadena = cadena.then(function () { return q.a(v3, v3.m); }); });
        cadena.then(function () { v3.rapido = false; if (anim) return P[n - 1].a(v3, v3.m); }).then(function () { if (!anim) { v3.resalta(null); } paso = n; corre = false; pinta(); if (anim && n === P.length) v3.resalta(null); }).catch(function (e) { corre = false; v3.rapido = false; if (window.console) console.error(e); });
        paso = n; pinta();
      }
      bSig.addEventListener('click', function () { ir(paso + 1); });
      bAnt.addEventListener('click', function () { ir(paso - 1); });
      bRe.addEventListener('click', function () { if (corre) return; paso = 0; nuevo(); pinta(); });
      $$('[data-mk]', x3).forEach(function (b) { b.addEventListener('click', function () {
        if (corre) return; var g = b.getAttribute('data-grupo'); $$('[data-grupo="' + g + '"]', x3).forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
        var eqk = $('[data-grupo="eq"][aria-pressed="true"]', x3).getAttribute('data-mk'), tp = $('[data-grupo="tipo"][aria-pressed="true"]', x3).getAttribute('data-mk');
        clave = eqk + '-' + tp; paso = 0; nuevo(); pinta(); SON.clic();
      }); });
      nuevo(); pinta();
    }
  }

  function falla(e) {
    $$('.pc-escena').forEach(function (el) { el.classList.add('pc-sin3d'); var m = $('.pc-cargando', el); if (m) m.textContent = 'Este navegador no pudo dibujar el modelo 3D (sin WebGL o sin descarga de three.js). Las fichas de cada componente siguen disponibles en los botones.'; });
    /* sin 3D: los botones muestran la ficha sin modelo */
    $$('#pc-explora, #pc-unidades').forEach(function (raiz) {
      var fic = $('.pc-ficha', raiz), lista = $('.pc-chips', raiz), eq = raiz.id === 'pc-unidades' ? ['hdd', 'ssd', 'nvme'] : ['gab', 'mb', 'cpu', 'pasta', 'dis', 'ram', 'gpu', 'psu', 'hdd', 'ssd', 'nvme', 'fan', 'cab'];
      chips(lista, eq.map(function (k) { return { id: k, info: k }; }), null);
      lista.addEventListener('click', function (ev) { var b = ev.target.closest('[data-p]'); if (!b) return; ficha({ info: b.getAttribute('data-p') }, fic, false); fic.hidden = false; });
    });
    if (window.console) console.warn('Anexo A.3: sin 3D', e);
  }

  function arranca() {
    if (!$('#pc-explora')) return;
    if (!window.C3D || !C3D.carga) { falla(new Error('sin C3D')); return; }
    C3D.carga().then(function (m) { T = m; try { motor(); } catch (e) { falla(e); return; } $$('.pc-escena').forEach(function (el) { el.classList.add('pc-listo'); }); inicia(); }, falla);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arranca); else arranca();
  window.PC3D = { INFO: INFO, COL: COL, TXT: TXT, MANT: MANT, SON: SON };
})();
