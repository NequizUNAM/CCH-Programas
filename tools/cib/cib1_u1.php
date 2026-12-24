<?php
/* Cibernética y Computación I · Unidad 1. La cibernética (temáticas 1.1 a 1.7). */
$C1 = '#7B3FA0'; $C2 = '#1565C0'; $C3 = '#00838F'; $C4 = '#2E7D32'; $C5 = '#EF6C00';

$fWiener = 'Wiener, N. (1948). ' . enlace('https://mitpress.mit.edu/9780262730099/cybernetics/', '<i>Cybernetics: Or Control and Communication in the Animal and the Machine</i>') . '. MIT Press / Wiley (2.ª ed. 1961).';
$fRWB = 'Rosenblueth, A., Wiener, N. y Bigelow, J. (1943). ' . enlace('https://www.jstor.org/stable/184878', '«Behavior, Purpose and Teleology»') . '. <i>Philosophy of Science</i>, 10(1), 18–24.';
$fRW45 = 'Rosenblueth, A. y Wiener, N. (1945). ' . enlace('https://www.jstor.org/stable/184253', '«The Role of Models in Science»') . '. <i>Philosophy of Science</i>, 12(4), 316–321.';
$fMax = 'Maxwell, J. C. (1868). ' . enlace('https://royalsocietypublishing.org/doi/10.1098/rspl.1867.0055', '«On Governors»') . '. <i>Proceedings of the Royal Society of London</i>, 16, 270–283.';
$fCarta = 'CIRET. ' . enlace('https://ciret-transdisciplinarity.org/chart.php', '<i>Carta de la Transdisciplinariedad</i>') . ' (Convento de Arrábida, Portugal, 1994; redactada por L. de Freitas, E. Morin y B. Nicolescu).';
$fAstrom = 'Åström, K. J. y Murray, R. M. (2021). ' . enlace('https://fbswiki.org/wiki/index.php/Feedback_Systems:_An_Introduction_for_Scientists_and_Engineers', '<i>Feedback Systems: An Introduction for Scientists and Engineers</i>') . ', 2.ª ed. Princeton University Press (versión electrónica gratuita), cap. 1.';
$fBert = 'Bertalanffy, L. von (1968). <i>General System Theory: Foundations, Development, Applications</i>. Nueva York: George Braziller. (Trad.: <i>Teoría general de los sistemas</i>, Fondo de Cultura Económica, 1976.)';
$fBrund = 'Comisión Mundial sobre el Medio Ambiente y el Desarrollo (1987). ' . enlace('https://digitallibrary.un.org/record/139811', '<i>Nuestro futuro común</i> (Informe Brundtland), documento ONU A/42/427') . '.';
$fODS = 'Naciones Unidas. ' . enlace('https://www.un.org/sustainabledevelopment/es/objetivos-de-desarrollo-sostenible/', '<i>Objetivos de Desarrollo Sostenible</i> (Agenda 2030, adoptada en 2015)') . '.';
$fC3S = 'Copernicus Climate Change Service (C3S). ' . enlace('https://climate.copernicus.eu/esotc/2022', '<i>European State of the Climate 2022</i>') . '.';
$fBall = 'Ballester, J. <i>et al.</i> (2023). ' . enlace('https://doi.org/10.1038/s41591-023-02419-z', '«Heat-related mortality in Europe during the summer of 2022»') . '. <i>Nature Medicine</i>, 29, 1857–1866.';
$fMT = function ($slug, $nombre) { return 'O\'Connor, J. J. y Robertson, E. F. ' . enlace("https://mathshistory.st-andrews.ac.uk/Biographies/$slug/", "«{$nombre}»") . '. <i>MacTutor History of Mathematics</i>, Universidad de St Andrews.'; };

return [

/* ===================== 1.1 ===================== */
'CIB1-U1-T01' => [
  'sub' => 'κυβερνήτης · timonel → control y comunicación', 'sub_aria' => 'Kybernetes, palabra griega que significa timonel, da origen a control y comunicación',
  'cuerpo' => function () use ($C1, $C2, $fWiener, $fRWB, $fMax, $fCarta) {
    $a1 = '<div class="setdef"><p class="mb-0 text-center"><b>Cibernética</b> = estudio del <b>control</b> y la <b>comunicación</b> en el animal y en la máquina (N. Wiener, 1948)</p></div>' .
      st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'Concepto de cibernética', '<p>Norbert Wiener tituló su libro de 1948 <i>Cybernetics: Or Control and Communication in the Animal and the Machine</i>. Ahí propone estudiar con las <b>mismas ideas</b> (información, mensaje, retroalimentación) a los seres vivos y a las máquinas que se regulan solas.</p><p class="mb-0">Wiener explica que el nombre lo tomó, con Arturo Rosenblueth, del griego <b>κυβερνήτης</b> (<i>kybernētēs</i>), «timonel»: quien corrige el rumbo del barco una y otra vez según lo que observa.</p>', $fWiener),
        tarjeta('def', 'Retroalimentación: la idea central', '<p>Un sistema con <b>retroalimentación</b> mide el resultado de su propia acción y lo usa para corregir la siguiente acción. En 1943, Rosenblueth, Wiener y Bigelow clasificaron la conducta de animales y máquinas y llamaron <b>conducta con propósito</b> a la que se dirige a una meta y se corrige con señales que vienen de esa meta (retroalimentación negativa).</p>', $fRWB),
      ]) .
      explora('lab-ant', 'Antecedentes',
        '<p>Recorre la línea de tiempo: toca un año, usa las flechas del teclado, los botones o la barra. Cada color es una época y cada hito trae una imagen animada del invento o de la idea.</p>' .
        '<div class="lta" id="lta">' .
          '<div class="lta__eras" id="lta-eras" role="group" aria-label="Épocas: toca una para ir a su primer hito"></div>' .
          '<div class="lta__pista" id="lta-pista" role="group" aria-label="Hitos en orden cronológico"></div>' .
          '<div class="lta__ctrl">' .
            '<button type="button" class="jbutton" id="lta-ant" aria-label="Hito anterior"><i class="bi bi-chevron-left" aria-hidden="true"></i> Anterior</button>' .
            '<button type="button" class="jbutton" id="lta-play" aria-pressed="false"><i class="bi bi-play-fill" aria-hidden="true"></i> Recorrer</button>' .
            '<button type="button" class="jbutton" id="lta-sig" aria-label="Hito siguiente">Siguiente <i class="bi bi-chevron-right" aria-hidden="true"></i></button>' .
            '<label class="lta__rango"><span class="visually-hidden">Posición en la línea de tiempo</span><input type="range" id="lta-rango" min="0" max="6" step="1" value="0"></label>' .
          '</div>' .
          '<div class="lta__det" id="lta-det" aria-live="polite"></div>' .
        '</div>') .
      '<details class="lta-tabla"><summary>Ver los antecedentes como tabla</summary>' .
      '<div class="tabla-wrap">' . tabla(['Año', 'Antecedente', 'Relación con la cibernética'], [
        ['c. 270 a.&nbsp;C.', 'Ctesibio de Alejandría: válvula de flotador en la clepsidra (reloj de agua)', 'Primer dispositivo artificial de retroalimentación que se conoce: el flotador mantiene constante el nivel del agua.'],
        ['1788', 'Regulador centrífugo de James Watt para la máquina de vapor', 'Primer regulador automático de uso industrial: si la máquina se acelera, las esferas se separan y cierran la válvula de vapor.'],
        ['1834', 'André-Marie Ampère usa la palabra <i>cybernétique</i> en su <i>Essai sur la philosophie des sciences</i>', 'La propone como el «arte de gobernar» (ciencia política).'],
        ['1868', 'James Clerk Maxwell publica «On Governors»', 'Primer análisis matemático de la estabilidad de los reguladores.'],
        ['1943', 'Rosenblueth, Wiener y Bigelow: «Behavior, Purpose and Teleology»', 'Comparan la conducta con propósito de animales y máquinas mediante la retroalimentación.'],
        ['1946–1953', 'Conferencias Macy (Nueva York)', 'Reúnen a matemáticos, fisiólogos, psicólogos y antropólogos alrededor de la retroalimentación.'],
        ['1948', 'Wiener publica <i>Cybernetics</i>; Shannon publica la teoría matemática de la comunicación', 'Nace la cibernética como disciplina y se formaliza la medida de la información.'],
      ], 'tabla-eq mx-tabla-tl') . '</div></details>' .
      '<p class="cita">Fuentes: ' . enlace('https://en.wikipedia.org/wiki/Feedback', 'artículo «Feedback», Wikipedia') . ' (válvula de flotador, c. 270 a. C., con base en O. Mayr, <i>The Origins of Feedback Control</i>, 1970); ' . enlace('https://es.wikipedia.org/wiki/Ctesibio', '«Ctesibio»') . '; ' . enlace('https://royalsocietypublishing.org/doi/10.1098/rspl.1867.0055', 'Maxwell (1868)') . '; Wiener (1948), introducción; ' . enlace('https://es.wikipedia.org/wiki/Cibern%C3%A9tica', 'artículo «Cibernética», Wikipedia') . ' (Ampère y conferencias Macy).</p>' .
      st('Transdisciplina') .
      tarjetas([
        tarjeta('ctx', 'Multi, inter y transdisciplina', lista([
          '<b>Multidisciplina:</b> varias disciplinas estudian el mismo objeto, cada una con su método, sin integrarse.',
          '<b>Interdisciplina:</b> se transfieren métodos de una disciplina a otra (por ejemplo, métodos matemáticos en la biología).',
          '<b>Transdisciplina:</b> lo que está a la vez <i>entre</i> las disciplinas, <i>a través</i> de ellas y <i>más allá</i> de ellas; busca una comprensión común del mundo.',
        ]), $fCarta),
        tarjeta('ej', '¿Por qué la cibernética es transdisciplinaria?', '<p>Sus conceptos (sistema, información, control, retroalimentación) <b>no pertenecen a una sola ciencia</b>: el mismo esquema «medir → comparar → corregir» explica un termostato (ingeniería), la regulación de la temperatura del cuerpo (fisiología), la conducción de un automóvil (psicología) o la planeación de una economía (ciencias sociales).</p><p class="mb-0">Por eso en las conferencias Macy participaron personas de la matemática, la ingeniería, la medicina, la psicología y la antropología.</p>'),
      ]) .
      st('Aplicaciones actuales') .
      tarjetas([
        tarjeta('lab', '<i class="bi bi-thermometer-half" aria-hidden="true"></i> Control automático', '<p class="mb-0">Termostatos, piloto automático, control de crucero, robots industriales y drones que se estabilizan solos.</p>'),
        tarjeta('lab', '<i class="bi bi-heart-pulse" aria-hidden="true"></i> Biocibernética y medicina', '<p class="mb-0">Homeostasis (temperatura, glucosa), marcapasos, prótesis controladas por señales musculares.</p>'),
        tarjeta('lab', '<i class="bi bi-cpu" aria-hidden="true"></i> Computación e IA', '<p class="mb-0">Redes de neuronas artificiales (McCulloch y Pitts, 1943, asistentes a las conferencias Macy), aprendizaje automático y sistemas que se adaptan.</p>'),
        tarjeta('lab', '<i class="bi bi-people" aria-hidden="true"></i> Sistemas sociales', '<p class="mb-0">Cibernética organizacional de Stafford Beer; el proyecto Cybersyn (Chile, 1971–1973) intentó dirigir la economía con información en tiempo casi real.</p>'),
      ], 2) .
      ejemplo('ej-caso', 'Ejemplo interactivo: analiza un caso con la mirada cibernética',
        'Elige un caso. Los pasos muestran qué se controla, qué información circula, cómo se corrige y qué disciplinas participan. Tu elección se guarda en este navegador.',
        [campo('caso', 'Caso', [['termostato', 'Termostato de una casa'], ['cuerpo', 'Temperatura del cuerpo humano'], ['auto', 'Persona que conduce un automóvil'], ['piloto', 'Piloto automático de un avión'], ['glucosa', 'Glucosa en la sangre']], 'select')],
        svg('Esquema del ciclo medir, comparar y corregir del caso elegido', '0 0 640 300'), '', '', null, 'Analizar caso') .
      actividad('act-trans', '<p>Toca una aplicación para ver qué disciplinas la estudian. Observa que siempre aparece el mismo ciclo de retroalimentación.</p><div class="mx-chips" id="trans-chips" role="group" aria-label="Aplicaciones"></div>' . svg('Disciplinas que participan en la aplicación elegida', '0 0 640 360', 'mx-fig', ' id="trans-svg"') . '<p class="mx-nota" id="trans-msg" aria-live="polite"></p>');
    return leccion('a1', '1. Cibernética', $C1, '1', $a1, 1, null, 'Concepto · Antecedentes · Transdisciplina · Aplicaciones') .
      ejercicios() . fuentes([F('prog'), $fWiener, $fRWB, $fMax, $fCarta, F('portal1'), 'Wikipedia. ' . enlace('https://es.wikipedia.org/wiki/Cibern%C3%A9tica', '«Cibernética»') . ' (consulta de antecedentes: Ampère, conferencias Macy, Cybersyn).', F('nequiz')]);
  },
],

/* ===================== 1.2 ===================== */
'CIB1-U1-T02' => [
  'sub' => '1834 · 1843 · 1936 · 1937 · 1943 · 1946 · 1947 · 1948', 'sub_aria' => 'Años clave: 1834, 1843, 1936, 1937, 1943, 1946, 1947 y 1948', 'js' => ['cib1-u1.js', 'cib1-precursores.js'],
  'cuerpo' => function () use ($C1, $fWiener, $fRWB, $fMT) {
    $a = '<p>Cada persona tiene una sola ficha con tres vistas: lo que hizo, con quién se relaciona su obra y un visual interactivo de su trabajo. Los datos provienen de biografías académicas (MacTutor, Computer History Museum y las demás listadas en Fuentes).</p>' .
      /* Verificación 102: línea de tiempo, conceptos formales (red) y ficha unificados en un solo bloque por persona con pestañas */
      explora('lab-persona', 'Autoras y autores: una ficha por persona', '<p class="pp-lead">Elige a una persona en la línea de tiempo. Las pestañas muestran a esa misma persona desde tres vistas: su <b>ficha</b> (se construye paso a paso, con su concepto clave y su descripción formal), sus <b>relaciones</b> documentadas con las demás personas y un visual interactivo de <b>su obra e historia</b>.</p>' .
        '<div class="ltiempo" id="ltiempo" role="group" aria-label="Personas en orden cronológico"></div>' .
        '<div class="pp" id="pp"><ul class="nav nav-tabs pp-tabs" id="pp-tabs" role="tablist"><li class="nav-item" role="presentation"><button class="nav-link active" id="pp-t-ficha" data-bs-toggle="tab" data-bs-target="#pp-ficha" type="button" role="tab" aria-controls="pp-ficha" aria-selected="true"><i class="bi bi-person-vcard" aria-hidden="true"></i> Ficha</button></li><li class="nav-item" role="presentation"><button class="nav-link" id="pp-t-red" data-bs-toggle="tab" data-bs-target="#pp-red" type="button" role="tab" aria-controls="pp-red" aria-selected="false"><i class="bi bi-diagram-3" aria-hidden="true"></i> Relaciones</button></li><li class="nav-item" role="presentation"><button class="nav-link" id="pp-t-obra" data-bs-toggle="tab" data-bs-target="#pp-obra" type="button" role="tab" aria-controls="pp-obra" aria-selected="false"><i class="bi bi-easel2" aria-hidden="true"></i> Su obra e historia</button></li></ul><div class="tab-content pp-panes">' .
        '<div class="tab-pane fade show active" id="pp-ficha" role="tabpanel" aria-labelledby="pp-t-ficha" tabindex="0"><div id="persona" aria-live="polite"></div></div>' .
        '<div class="tab-pane fade" id="pp-red" role="tabpanel" aria-labelledby="pp-t-red" tabindex="0"><p class="red-sub">Cada línea es una relación <b>documentada</b>: toca una línea o un botón de relación para ver cuándo ocurrió, qué hizo cada quien y su influencia. Si dos personas no están unidas, no hay registro de que trabajaran juntas ni de que una citara a la otra. Toca un nodo para cambiar de persona.</p>' .
        '<ul class="red-ley" aria-label="Tipos de relación"><li><i class="red-ley__l red-ley__l--colab" aria-hidden="true"></i>Trabajo conjunto o encuentro</li><li><i class="red-ley__l red-ley__l--cita" aria-hidden="true"></i>Una obra cita o discute a la otra</li><li><i class="red-ley__l red-ley__l--par" aria-hidden="true"></i>Trabajos paralelos, sin colaboración</li></ul>' .
        '<figure class="mx-figura red-fig"><svg class="mx-fig red-svg" id="red-svg" viewBox="0 0 720 430" role="group" aria-label="Red de relaciones entre ocho precursores de la cibernética y la computación"></svg>' . ampliar() . '</figure>' .
        '<p class="red-sub">Personas</p><div class="mx-chips red-chips" id="red-pers" role="group" aria-label="Personas de la red"></div><p class="red-sub">Relaciones</p><div class="mx-chips red-chips" id="red-chips" role="group" aria-label="Relaciones documentadas"></div><div id="red-info" class="red-info" aria-live="polite"></div>' . '</div>' .
        '<div class="tab-pane fade" id="pp-obra" role="tabpanel" aria-labelledby="pp-t-obra" tabindex="0"><section class="fv" id="fv" aria-labelledby="fv-h"><h4 class="fv__h" id="fv-h"><i class="bi bi-easel2" aria-hidden="true"></i> Para entender lo que hizo: <span id="fv-quien"></span></h4><div class="fv__tabs" id="fv-tabs" role="tablist" aria-label="Visuales de la persona"></div><div class="fv__body" id="fv-b" role="tabpanel"></div></section></div>' .
        '</div></div>') .
      actividad('act-conex', '<p>Toca dos personas para ver si su obra está conectada y por qué.</p><div class="mx-chips" id="conex-chips" role="group" aria-label="Personas"></div><div class="lab-msg" id="conex-msg" aria-live="polite"></div>');
    return leccion('a2', '2. Autores y autoras', $C1, '2', $a, 2, null, 'Babbage · Lovelace · Turing · Shannon · Rosenblueth · Wiener · Bartik · Booth') .
      ejercicios() . fuentes([F('prog'), $fMT('Babbage', 'Charles Babbage'), $fMT('Lovelace', 'Augusta Ada King, Countess of Lovelace'), $fMT('Wiener_Norbert', 'Norbert Wiener'), 'Wikipedia. ' . enlace('https://es.wikipedia.org/wiki/Arturo_Rosenblueth', '«Arturo Rosenblueth»') . ' (fisiólogo mexicano, 1900–1970; primer director del Cinvestav).', $fMT('Shannon', 'Claude Elwood Shannon'), $fMT('Turing', 'Alan Mathison Turing'), $fMT('Bartik', 'Betty Jean Jennings Bartik'), 'Computer History Museum. ' . enlace('https://computerhistory.org/profile/jean-jennings-bartik/', '«Jean Jennings Bartik»') . ' (Fellow Award 2008).', $fMT('Booth_Kathleen', 'Kathleen Hylda Valerie Booth'), $fWiener, $fRWB, 'Shannon, C. E. (1948). ' . enlace('https://doi.org/10.1002/j.1538-7305.1948.tb01338.x', '«A Mathematical Theory of Communication»') . '. <i>Bell System Technical Journal</i>, 27, 379–423.', 'Turing, A. M. (1936). ' . enlace('https://doi.org/10.1112/plms/s2-42.1.230', '«On Computable Numbers, with an Application to the Entscheidungsproblem»') . '. <i>Proc. London Math. Soc.</i>, s2-42, 230–265.', 'Turing, A. M. (1950). ' . enlace('https://doi.org/10.1093/mind/LIX.236.433', '«Computing Machinery and Intelligence»') . '. <i>Mind</i>, 59(236), 433–460 (sección 6.6, «Lady Lovelace\'s Objection»).', 'Wiener, N. (1948). ' . enlace('https://archive.org/details/norbert-wiener-cybernetics', '<i>Cybernetics</i>, introducción') . ' (estancia de 1945 en el Instituto Nacional de Cardiología; menciones a Shannon y a Turing).', 'Wikipedia. ' . enlace('https://en.wikipedia.org/wiki/Claude_Shannon', '«Claude Shannon»') . ' (encuentro con Turing en los Laboratorios Bell, 1943; cita a Hodges, A., 1992, <i>Alan Turing: The Enigma</i>).', 'Wikipedia. ' . enlace('https://en.wikipedia.org/wiki/Macy_conferences', '«Macy conferences»') . '.', F('nequiz')]);
  },
],

/* ===================== 1.3 ===================== */
'CIB1-U1-T03' => [
  'sub' => 'Entradas → Proceso → Salidas', 'sub_aria' => 'Entradas, proceso y salidas de un sistema',
  'cuerpo' => function () use ($C1, $C3, $fBert) {
    $a = '<div class="setdef"><p class="mb-0 text-center">Sistema: conjunto de <b>elementos</b> que <b>interactúan</b> entre sí y con su <b>ambiente</b> para cumplir un <b>objetivo</b></p></div>' .
      st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'Concepto de sistema', '<p>Ludwig von Bertalanffy, creador de la Teoría General de Sistemas, define los sistemas como «complejos de elementos en interacción». Lo importante no son solo las partes, sino las <b>relaciones</b> entre ellas: el todo tiene propiedades que las partes por separado no tienen.</p>', $fBert),
        tarjeta('def', 'Elementos de un sistema', lista([
          '<b>Componentes:</b> las partes que lo forman.',
          '<b>Relaciones:</b> cómo se conectan e influyen las partes.',
          '<b>Entradas:</b> materia, energía o información que recibe del ambiente.',
          '<b>Proceso:</b> la transformación de las entradas.',
          '<b>Salidas:</b> lo que entrega al ambiente.',
          '<b>Retroalimentación:</b> parte de la salida que regresa como información para regular el proceso.',
          '<b>Límite o frontera:</b> separa al sistema de su ambiente.',
          '<b>Objetivo:</b> el propósito que cumple.',
        ])),
        tarjeta('ctx', 'Ambiente', '<p class="mb-0">Es todo lo que está <b>fuera del límite</b> del sistema pero lo afecta o es afectado por él. Por ejemplo, para una planta el ambiente incluye la luz solar, el suelo, el agua y el aire.</p>'),
        tarjeta('def', 'Clasificación', tabla(['Criterio', 'Tipo', 'Ejemplo'], [
          ['Origen', '<b>Natural</b>: existe sin intervención humana', 'Un río, una célula, el sistema solar'],
          ['Origen', '<b>Artificial</b>: creado por las personas', 'Una computadora, una escuela, un semáforo'],
          ['Relación con el ambiente', '<b>Abierto</b>: intercambia materia, energía o información con su ambiente', 'Un ser vivo, una empresa'],
          ['Relación con el ambiente', '<b>Cerrado</b>: no intercambia (o casi no intercambia) con su ambiente', 'Un termo bien sellado (aproximación)'],
        ]) . '<p class="mx-nota mb-0">En física se distingue entre sistema <i>cerrado</i> (intercambia energía pero no materia) y <i>aislado</i> (no intercambia nada). En teoría de sistemas, «cerrado» suele usarse en el sentido de aislado del ambiente.</p>'),
      ]) .
      ejemplo('ej-sis', 'Ejemplo interactivo: identifica los elementos de un sistema', 'Elige un sistema o escribe el tuyo. El diagrama se dibuja con entradas, proceso, salidas, ambiente y retroalimentación. Tus datos se guardan en este navegador.',
        [campo('nombre', 'Sistema', 'Planta', 'text'), campo('ent', 'Entradas (separa con comas)', 'luz solar, agua, CO₂'), campo('pro', 'Proceso', 'fotosíntesis'), campo('sal', 'Salidas (separa con comas)', 'oxígeno, glucosa'), campo('amb', 'Ambiente', 'suelo, aire y Sol'), campo('ret', 'Retroalimentación (opcional)', 'los estomas se cierran si falta agua'), campo('ori', 'Origen', [['natural', 'Natural'], ['artificial', 'Artificial']], 'select'), campo('rel', 'Relación con el ambiente', [['abierto', 'Abierto'], ['cerrado', 'Cerrado']], 'select')],
        svg('Diagrama del sistema con entradas, proceso, salidas y ambiente', '0 0 640 300'), '',
        '', [['Planta', ['nombre' => 'Planta', 'ent' => 'luz solar, agua, CO₂', 'pro' => 'fotosíntesis', 'sal' => 'oxígeno, glucosa', 'amb' => 'suelo, aire y Sol', 'ret' => 'los estomas se cierran si falta agua', 'ori' => 'natural', 'rel' => 'abierto']],
          ['Computadora', ['nombre' => 'Computadora', 'ent' => 'datos del teclado, energía eléctrica', 'pro' => 'procesamiento en el CPU', 'sal' => 'imagen en pantalla, calor', 'amb' => 'usuario, red eléctrica', 'ret' => 'el ventilador acelera si sube la temperatura', 'ori' => 'artificial', 'rel' => 'abierto']],
          ['Escuela', ['nombre' => 'Escuela', 'ent' => 'estudiantes, docentes, recursos', 'pro' => 'enseñanza y aprendizaje', 'sal' => 'egresados, conocimiento', 'amb' => 'comunidad y familias', 'ret' => 'evaluaciones que ajustan la enseñanza', 'ori' => 'artificial', 'rel' => 'abierto']],
          ['Termo sellado', ['nombre' => 'Termo sellado', 'ent' => '(casi ninguna)', 'pro' => 'conserva la temperatura', 'sal' => '(casi ninguna)', 'amb' => 'aire de la cocina', 'ret' => '', 'ori' => 'artificial', 'rel' => 'cerrado']]],
        'Dibujar sistema') .
      actividad('act-clasif', '<p>Clasifica cada sistema tocando la casilla correcta. Al final verás tu resultado.</p><div id="clasif" aria-live="polite"></div>');
    return leccion('a3', '3. Sistemas', $C1, '3', $a, 3, null, 'Concepto · Elementos · Ambiente · Clasificación') .
      ejercicios() . fuentes([F('prog'), $fBert, 'Wikipedia. ' . enlace('https://es.wikipedia.org/wiki/Teor%C3%ADa_de_sistemas', '«Teoría de sistemas»') . ' y ' . enlace('https://es.wikipedia.org/wiki/Sistema_aislado', '«Sistema aislado»') . '.', F('portal1'), F('nequiz')]);
  },
],

/* ===================== 1.4 ===================== */
'CIB1-U1-T04' => [
  'sub' => 'error = referencia − medición', 'sub_aria' => 'El error es la referencia menos la medición',
  'cuerpo' => function () use ($C1, $C5, $fAstrom, $fMax) {
    $a = '<div class="setdef">' . tex('e = r - y', true) . '<p class="mb-0 text-center small">error = valor deseado (referencia) − valor medido (salida)</p></div>' .
      st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'Control de lazo abierto', '<p>La acción de control <b>no depende de la salida</b>: el controlador actúa según un plan fijo y no comprueba el resultado.</p><p class="mb-0"><b>Ejemplos:</b> un foco con interruptor, un tostador o una lavadora que funcionan por <b>tiempo</b>, un riego programado que se activa aunque esté lloviendo.</p>', $fAstrom),
        tarjeta('def', 'Control de lazo cerrado', '<p>Un <b>sensor</b> mide la salida, el controlador la <b>compara</b> con la referencia y calcula el <b>error</b>; con él decide la acción del <b>actuador</b>. Así corrige perturbaciones que no se planearon.</p><p class="mb-0"><b>Ejemplos:</b> termostato, plancha con regulador, tinaco con flotador, control de crucero.</p>', $fAstrom),
        tarjeta('def', 'Retroalimentación', '<p><b>Negativa:</b> la corrección se opone al error y lleva al sistema hacia la referencia (estabiliza). Es la que usan los controles automáticos y la homeostasis.</p><p class="mb-0"><b>Positiva:</b> la salida refuerza el cambio y lo amplifica; por ejemplo, el chillido cuando un micrófono capta su propia bocina.</p>'),
        tarjeta('ctx', 'Un poco de historia', '<p class="mb-0">El regulador centrífugo de Watt (1788) es un control de lazo cerrado mecánico. En 1868 Maxwell analizó matemáticamente por qué algunos reguladores oscilaban: fue el inicio de la teoría del control.</p>', $fMax),
      ]) .
      explora('lab-lazo', 'Diagrama de bloques animado', '<div class="mx-chips" role="group" aria-label="Tipo de control"><button type="button" class="mbtn on" data-lazo="abierto" style="--c:#EF6C00">Lazo abierto</button><button type="button" class="mbtn" data-lazo="cerrado" style="--c:#2E7D32">Lazo cerrado</button></div>' . svg('Diagrama de bloques del control', '0 0 640 230', 'mx-fig', ' id="lazo-svg"') . '<p class="mx-nota" id="lazo-msg"></p>') .
      explora('lab-maq', 'Máquinas y luz eléctrica: ¿qué mide, qué compara, qué corrige?',
        '<p>Para saber si un control es de <b>lazo abierto</b> o de <b>lazo cerrado</b>, pregunta: ¿tiene un <b>sensor</b> que mida el resultado?, ¿lo <b>compara</b> con lo deseado?, ¿<b>corrige</b> si hay diferencia? Elige una escena y provoca perturbaciones.</p>' .
        '<div class="mx-chips" role="group" aria-label="Escena"><button type="button" class="mbtn on" data-maq="vend" aria-pressed="true" style="--c:#6D4C41">Máquina de chocolates</button><button type="button" class="mbtn" data-maq="casa" aria-pressed="false" style="--c:#F9A825">Red eléctrica de una casa</button></div>' .
        '<div class="maq-escena" id="maq-vend"><div class="maq-ctrl"><div role="group" aria-label="Tipo de máquina" class="maq-sw"><button type="button" class="sw on" data-modo="abierto" aria-pressed="true">Máquina sencilla</button><button type="button" class="sw" data-modo="cerrado" aria-pressed="false">Con sensor de caída</button></div>' .
        '<label for="vend-pert">Perturbación<select id="vend-pert" class="form-select"><option value="0">Ninguna: el chocolate cae</option><option value="1">Se atora un poco (cae con otra vuelta)</option><option value="2">Se atora fuerte (no cae)</option></select></label>' .
        '<button type="button" class="btn-lab" id="vend-comprar"><i class="bi bi-coin" aria-hidden="true"></i> Pagar 15 pesos y pedir B2</button></div>' .
        '<figure class="mx-figura">' . svg('Máquina expendedora de chocolates con espirales, motor, bandeja de entrega y sensor infrarrojo de caída', '0 0 640 400', 'mx-fig maq-svg', ' id="vend-svg"') . '</figure>' .
        '<p class="lab-msg" id="vend-msg" aria-live="polite"></p>' .
        '<div class="tabla-wrap"><table class="tabla-eq maq-tabla"><thead><tr><th scope="col">Dispositivo</th><th scope="col">Lazo</th><th scope="col">¿Qué mide?</th><th scope="col">¿Con qué compara?</th><th scope="col">¿Qué corrige?</th></tr></thead><tbody>' .
        '<tr data-fila="abierto"><td>Máquina sencilla</td><td>abierto</td><td>nada: no sabe si el producto cayó</td><td>—</td><td>nada: da una vuelta al espiral y supone que entregó</td></tr>' .
        '<tr data-fila="cerrado"><td>Máquina con sensor de caída</td><td>cerrado</td><td>si un objeto cruza el haz infrarrojo de la bandeja</td><td>con «debió caer un producto»</td><td>gira otra vez el espiral; si tras varios intentos no cae, devuelve el dinero</td></tr></tbody></table></div>' .
        '<p class="cita">El sensor óptico de caída (emisor y receptor infrarrojos que detectan el paso del producto y permiten repetir el giro o devolver el dinero) se describe, por ejemplo, en la patente ' . enlace('https://patents.google.com/patent/US6384402B1/en', 'US 6,384,402 «Optical vend-sensing system for control of vending machine»') . '.</p></div>' .
        '<div class="maq-escena" id="maq-casa" hidden><div class="maq-ctrl"><div role="group" aria-label="Aparatos del circuito de la cocina (15 A)" class="maq-sw" id="casa-ap"></div>' .
        '<button type="button" class="sw" id="casa-apag" aria-pressed="false">Apagador de la sala</button>' .
        '<label for="casa-luz">Luz del día: <b id="casa-luz-v">70</b> %<input id="casa-luz" type="range" min="0" max="100" step="5" value="70" class="form-range"></label>' .
        '<button type="button" class="btn-lab btn-lab--sec" id="casa-reset"><i class="bi bi-arrow-repeat" aria-hidden="true"></i> Subir el interruptor</button></div>' .
        '<figure class="mx-figura">' . svg('Red eléctrica de una casa: medidor, centro de carga con interruptor termomagnético, cocina con aparatos, sala con apagador y patio con lámpara de fotocelda', '0 0 640 400', 'mx-fig maq-svg', ' id="casa-svg"') . '</figure>' .
        '<p class="lab-msg" id="casa-msg" aria-live="polite"></p>' .
        '<div class="tabla-wrap"><table class="tabla-eq maq-tabla"><thead><tr><th scope="col">Dispositivo</th><th scope="col">Lazo</th><th scope="col">¿Qué mide?</th><th scope="col">¿Con qué compara?</th><th scope="col">¿Qué corrige?</th></tr></thead><tbody>' .
        '<tr data-fila="apag"><td>Foco con apagador</td><td>abierto</td><td>nada: no sabe si hay luz en el cuarto</td><td>—</td><td>nada: enciende porque la persona lo ordena</td></tr>' .
        '<tr data-fila="foto"><td>Lámpara con fotocelda</td><td>cerrado</td><td>la luz del ambiente (fotorresistencia)</td><td>con el umbral de oscuridad (aquí 30 %)</td><td>enciende al anochecer y apaga al amanecer</td></tr>' .
        '<tr data-fila="term"><td>Interruptor termomagnético</td><td>cerrado (protección)</td><td>la corriente del circuito</td><td>con su corriente nominal (aquí 15 A)</td><td>abre el circuito si hay sobrecarga o cortocircuito</td></tr></tbody></table></div>' .
        '<p class="cita">En México la tensión doméstica nominal es de 127 V a 60 Hz (' . enlace('https://en.wikipedia.org/wiki/Mains_electricity_by_country', 'Wikipedia: Mains electricity by country') . '); la corriente es ' . tex('I=\\dfrac{P}{V}') . '. ' . enlace('https://es.wikipedia.org/wiki/Interruptor_magnetot%C3%A9rmico', 'Wikipedia: Interruptor magnetotérmico') . '; ' . enlace('https://es.wikipedia.org/wiki/Fotorresistencia', 'Wikipedia: Fotorresistencia') . '. Las potencias de los aparatos son valores aproximados de ejemplo.</p></div>') .
      ejemplo('ej-termo', 'Ejemplo interactivo: calefactor de una habitación', 'Compara el lazo abierto (el calefactor funciona un tiempo fijo) con el lazo cerrado (un termostato mide y decide). A los 30 minutos se abre una ventana (perturbación). Es un modelo simplificado basado en la ley de enfriamiento de Newton: cada minuto la temperatura se acerca un 10 % a la exterior y el calefactor encendido sube 3 °C.',
        [campo('r', 'Temperatura deseada r (°C)', '22', 'number', ['step' => '0.5']), campo('t0', 'Temperatura inicial (°C)', '15', 'number', ['step' => '0.5']), campo('text', 'Temperatura exterior (°C)', '8', 'number', ['step' => '0.5']), campo('ton', 'Lazo abierto: minutos encendido', '4', 'number', ['min' => '0', 'max' => '60']), campo('vent', 'Abrir ventana a los 30 min', [['si', 'Sí'], ['no', 'No']], 'select')],
        svg('Gráfica de temperatura contra tiempo en lazo abierto y lazo cerrado', '0 0 640 320') . '<div class="ctl-leyenda"><span><i style="background:#EF6C00"></i>Lazo abierto</span><span><i style="background:#2E7D32"></i>Lazo cerrado (termostato)</span><span><i style="background:#C62828"></i>Referencia r</span></div>' .
        '<div class="cal-vis" id="cal-vis"><h4 class="cal-h"><i class="bi bi-thermometer-half" aria-hidden="true"></i> La habitación paso a paso</h4><p class="cal-sub">Mismo modelo y mismos datos que la gráfica: recorre los 60 minutos y observa cuándo se enciende cada calefactor. La línea punteada de la gráfica marca el minuto.</p>' .
        '<svg class="cal-svg" viewBox="0 0 640 262" role="img" aria-label="Dos habitaciones con calefactor: lazo abierto con temporizador y lazo cerrado con termostato"></svg>' .
        '<div class="cal-ctl" role="group" aria-label="Controles de la simulación"><button type="button" class="btn-lab btn-lab--sec cal-b" data-cal="ini" aria-label="Ir al minuto 0"><i class="bi bi-skip-backward-fill" aria-hidden="true"></i></button><button type="button" class="btn-lab btn-lab--sec cal-b" data-cal="ant" aria-label="Minuto anterior"><i class="bi bi-skip-start-fill" aria-hidden="true"></i></button><button type="button" class="btn-lab cal-b" data-cal="play" aria-label="Reproducir minuto a minuto"><i class="bi bi-play-fill" aria-hidden="true"></i></button><button type="button" class="btn-lab btn-lab--sec cal-b" data-cal="sig" aria-label="Minuto siguiente"><i class="bi bi-skip-end-fill" aria-hidden="true"></i></button><button type="button" class="btn-lab btn-lab--sec cal-b" data-cal="fin" aria-label="Ir al minuto 60"><i class="bi bi-skip-forward-fill" aria-hidden="true"></i></button>' .
        '<label class="cal-r">Minuto <b id="cal-mv">0</b><input type="range" id="cal-m" min="0" max="60" value="0" class="form-range"></label></div><p class="cal-txt" aria-live="polite"></p></div>', '', '', null, 'Simular');
    return leccion('a4', '4. Control', $C1, '4', $a, 4, null, 'Lazo abierto · Lazo cerrado · Retroalimentación') .
      ejercicios() . fuentes([F('prog'), $fAstrom, $fMax, 'Ogata, K. (2010). <i>Ingeniería de control moderna</i> (5.ª ed.). Pearson, cap. 1 (sistemas de control en lazo abierto y en lazo cerrado).', 'Wikipedia. ' . enlace('https://es.wikipedia.org/wiki/Ley_del_enfriamiento_de_Newton', '«Ley del enfriamiento de Newton»') . ' (modelo usado en la simulación).', 'Hair, J. M., III y Spentzos, K. P. (2002). ' . enlace('https://patents.google.com/patent/US6384402B1/en', 'US 6,384,402 B1: Optical vend-sensing system for control of vending machine') . ' (sensor infrarrojo de caída).', 'Wikipedia. ' . enlace('https://es.wikipedia.org/wiki/Interruptor_magnetot%C3%A9rmico', '«Interruptor magnetotérmico»') . ' y ' . enlace('https://es.wikipedia.org/wiki/Fotorresistencia', '«Fotorresistencia»') . '.', F('nequiz')]);
  },
],

/* ===================== 1.5 ===================== */
'CIB1-U1-T05' => [
  'sub' => 'Ambiental · Social · Económico', 'sub_aria' => 'Las tres dimensiones de la sustentabilidad: ambiental, social y económica',
  'cuerpo' => function () use ($C4, $fBrund, $fODS, $fC3S, $fBall) {
    $a = '<div class="setdef"><p class="mb-0 text-center">«Satisfacer las necesidades del presente sin comprometer la capacidad de las generaciones futuras para satisfacer las propias»</p><p class="mb-0 text-center small">Informe Brundtland, 1987</p></div>' .
      st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'Sustentabilidad (desarrollo sostenible)', '<p>La Comisión Mundial sobre el Medio Ambiente y el Desarrollo de la ONU, presidida por Gro Harlem Brundtland, definió el desarrollo sostenible en el informe <i>Nuestro futuro común</i> (1987). Se suele explicar con tres dimensiones que deben equilibrarse: <b>ambiental</b> (medio ambiente), <b>social</b> (bienestar social) y <b>económica</b> (sistemas de producción).</p>', $fBrund),
        tarjeta('def', 'Sistema socioambiental', '<p>Es un sistema en el que <b>sociedad y naturaleza</b> están acopladas: las decisiones humanas (producir, consumir, urbanizar) cambian el ambiente y los cambios del ambiente afectan a la sociedad. Por eso se estudia con las herramientas de la unidad: elementos, entradas, salidas y <b>retroalimentación</b>.</p>'),
        tarjeta('ctx', 'Agenda 2030', '<p class="mb-0">En 2015 la ONU adoptó 17 Objetivos de Desarrollo Sostenible. El <b>ODS 12</b> trata de producción y <b>consumo responsables</b>; el <b>ODS 13</b>, de la acción por el clima; el <b>ODS 6</b>, de agua limpia y saneamiento.</p>', $fODS),
        tarjeta('alerta', 'Caso: ola de calor en Europa, 2022', '<p>El verano de 2022 fue el más cálido registrado en Europa hasta ese momento (Copernicus). Un estudio estimó más de 61 000 muertes relacionadas con el calor en 35 países europeos entre el 30 de mayo y el 4 de septiembre de 2022.</p><p class="mb-0">Es una <b>crisis socioambiental</b>: el sistema climático (ambiente) afecta la salud y la economía (sociedad), y las respuestas sociales (aire acondicionado, energía) vuelven a afectar al ambiente.</p>', $fC3S . ' ' . $fBall),
      ]) .
      explora('lab-ciclos', 'Ciclos de retroalimentación en un sistema socioambiental',
        '<p>Un <b>diagrama de ciclos causales</b> muestra qué variable influye en cuál. Cada flecha lleva un signo: <b class="cld-mas">+</b> si las dos variables cambian en el <b>mismo sentido</b> y <b class="cld-menos">−</b> si cambian en <b>sentido opuesto</b>. Un ciclo con un número <b>par</b> de signos − es de <b>refuerzo (R)</b>: amplifica el cambio; con un número <b>impar</b> es de <b>balance (B)</b>: lo contrarresta. La marca <b>||</b> indica un <b>retraso</b>.</p>' .
        '<div class="mx-chips" role="group" aria-label="Ciclo a recorrer"><button type="button" class="mbtn on" data-ciclo="R" style="--c:#C62828">R · Calor y aire acondicionado</button><button type="button" class="mbtn" data-ciclo="B1" style="--c:#2E7D32">B1 · Conciencia y mitigación</button><button type="button" class="mbtn" data-ciclo="B2" style="--c:#1565C0">B2 · Gasto en el recibo de luz</button></div>' .
        '<div class="cld-btns"><button type="button" class="btn-lab" id="ciclo-sig">Siguiente eslabón <i class="bi bi-caret-right-fill" aria-hidden="true"></i></button><button type="button" class="btn-lab btn-lab--sec" id="ciclo-rein"><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i> Reiniciar</button></div>' .
        '<figure class="mx-figura">' . svg('Diagrama de ciclos causales: temperatura, aire acondicionado, electricidad, emisiones, conciencia, mitigación y gasto en luz', '0 0 760 440', 'mx-fig cld-svg', ' id="ciclo-svg"') . ampliar() . '</figure>' .
        '<p class="lab-msg" id="ciclo-msg" aria-live="polite"></p>' .
        '<p class="cita">Convenciones de Sterman, J. D. (2000). <i>Business Dynamics: Systems Thinking and Modeling for a Complex World</i>. McGraw-Hill, cap. 5; ' . enlace('https://es.wikipedia.org/wiki/Diagrama_causal', 'Wikipedia: Diagrama causal') . '. Diagrama cualitativo con fines didácticos.</p>') .
      ejemplo('ej-practica', 'Ejemplo interactivo: ¿qué dimensión atiende una práctica?', 'Elige una práctica de mitigación. Los pasos la ubican como sistema (entrada, proceso, salida), identifican el ciclo de retroalimentación que interrumpe y las dimensiones de la sustentabilidad que atiende. Tu elección se guarda.',
        [campo('pr', 'Práctica', [['transporte', 'Usar transporte público o bicicleta'], ['agua', 'Captar agua de lluvia'], ['residuos', 'Separar residuos y compostar'], ['local', 'Comprar productos locales y de temporada'], ['sombra', 'Arbolado urbano y techos verdes']], 'select')], '<figure class="pr-fig">' . svg('Escena animada de la práctica: entrada, proceso, salida, ciclo que interrumpe y dimensiones de la sustentabilidad; se resalta el elemento de cada paso', '0 0 640 340', 'mx-fig pr-svg') . '<figcaption class="pr-cap">Cada paso resalta su elemento en la escena.</figcaption></figure>', '', '', null, 'Analizar práctica');
    return leccion('a5', '5. Sustentabilidad', $C4, '5', $a, 5, null, 'Concepto · Sistemas socioambientales · Consumo responsable · Crisis y mitigación') .
      ejercicios() . fuentes([F('prog'), $fBrund, $fODS, $fC3S, $fBall, 'Meadows, D. H. (2008). <i>Thinking in Systems: A Primer</i>. Chelsea Green (ciclos de refuerzo y de balance).', 'Sterman, J. D. (2000). <i>Business Dynamics: Systems Thinking and Modeling for a Complex World</i>. McGraw-Hill, cap. 5 (diagramas de ciclos causales: polaridad, ciclos R y B, retrasos).', 'Wikipedia. ' . enlace('https://en.wikipedia.org/wiki/Causal_loop_diagram', '«Causal loop diagram»') . '.', F('nequiz')]);
  },
],

/* ===================== 1.6 ===================== */
'CIB1-U1-T06' => [
  'sub' => 'Entrada → Proceso → Salida', 'sub_aria' => 'Entrada, proceso y salida de un modelo',
  'cuerpo' => function () use ($C2, $fRW45) {
    $a = '<div class="setdef"><p class="mb-0 text-center"><b>Modelo</b>: representación simplificada de un sistema que conserva lo importante para estudiarlo, explicarlo o predecir su comportamiento</p></div>' .
      st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'Concepto e importancia', '<p>Rosenblueth y Wiener (1945) explicaron que la ciencia usa modelos porque la realidad es demasiado compleja para estudiarla completa. Distinguieron los <b>modelos materiales</b> (un objeto que representa a otro) de los <b>modelos formales</b> (una representación lógica o matemática). Con humor escribieron que «el mejor modelo material de un gato es otro gato, o de preferencia el mismo gato»: todo modelo útil es una <b>simplificación</b>.</p>', $fRW45),
        tarjeta('def', 'Tipos de modelos', tabla(['Tipo', 'Qué es', 'Ejemplo'], [
          ['<b>De sistemas naturales</b>', 'Representa algo que existe en la naturaleza', 'Modelo del ciclo del agua, del sistema solar'],
          ['<b>De sistemas artificiales</b>', 'Representa algo construido por las personas', 'Maqueta de un puente, plano de una casa'],
          ['<b>Analógico</b>', 'Usa una magnitud física continua que se comporta igual que el sistema', 'Termómetro de mercurio, reloj de manecillas, maqueta hidráulica'],
          ['<b>Digital</b>', 'Usa valores discretos (números) procesados paso a paso', 'Simulación por computadora, reloj digital'],
          ['<b>Matemático</b>', 'Ecuaciones o fórmulas que relacionan variables', '<span data-tex="V(t)=V_0+Q\\,t"></span>'],
          ['<b>Conceptual</b>', 'Esquema de ideas y relaciones', 'Diagrama de bloques, mapa conceptual'],
        ])),
        tarjeta('ctx', 'Elementos para modelar un sistema', '<p>Todo modelo indica <b>entradas</b> (datos o variables que recibe), el <b>proceso</b> (reglas o ecuaciones que las transforman) y las <b>salidas</b> (resultados). La <b>relación</b> entre modelos: un mismo sistema se puede representar con varios tipos de modelo a la vez; por ejemplo, un modelo conceptual se convierte en matemático y este en digital (simulación).</p>', F('portal1')),
      ]) .
      explora('lab-tipos', 'Galería animada: un ejemplo de cada tipo de modelo',
        '<p>Cada tarjeta muestra un modelo funcionando. Mueve su control y observa qué representa el modelo y qué simplifica.</p><div class="tm-grid">' .
        implode('', array_map(function ($t) { return '<figure class="tm-card" style="--tc:' . $t[2] . '"><figcaption class="tm-tit">' . $t[1] . '</figcaption>' . svg($t[3], '0 0 300 200', 'tm-svg', ' id="tm-' . $t[0] . '"') . '<div class="tm-ctrl" id="tm-' . $t[0] . '-c"></div><p class="tm-nota" id="tm-' . $t[0] . '-n" aria-live="polite"></p></figure>'; }, [
          ['nat', 'De un sistema natural: ciclo del agua', '#00838F', 'Ciclo del agua: sol, evaporación, nube, lluvia y río'],
          ['art', 'De un sistema artificial: maqueta de un puente', '#6D4C41', 'Maqueta de un puente con una carga que lo deforma'],
          ['ana', 'Analógico: termómetro de líquido', '#C62828', 'Termómetro cuya columna sube de forma continua con la temperatura'],
          ['dig', 'Digital: la señal en muestras', '#1565C0', 'Señal continua y sus muestras discretas'],
          ['mat', 'Matemático: V(t) = V₀ + Q·t', '#7B3FA0', 'Gráfica del volumen contra el tiempo con un punto que avanza'],
          ['con', 'Conceptual: la fotosíntesis como sistema', '#2E7D32', 'Diagrama de bloques: entradas, proceso y salidas de la fotosíntesis'],
        ])) . '</div>') .
      ejemplo('ej-tanque', 'Ejemplo interactivo: cuatro modelos del mismo sistema', 'Un tanque se llena con una llave de caudal constante. Cambia los datos y observa el modelo conceptual, el matemático, el digital (tabla minuto a minuto) y el analógico (el nivel del agua). Tus datos se guardan.',
        [campo('q', 'Caudal Q (L/min)', '15', 'number', ['min' => '1', 'step' => '1']), campo('v0', 'Volumen inicial V₀ (L)', '40', 'number', ['min' => '0', 'step' => '1']), campo('cap', 'Capacidad (L)', '200', 'number', ['min' => '10', 'step' => '1'])],
        '<div class="mx-grid2"><div>' . svg('Tanque que se llena: modelo analógico', '0 0 300 300', 'mx-fig', ' id="tanque-svg"') . '</div><div id="tanque-tabla"></div></div>', '', '', null, 'Construir modelos') .
      actividad('act-tipo', '<p>¿Qué tipo de modelo es? Toca la respuesta para cada caso.</p><div id="tipo-modelo" aria-live="polite"></div>');
    return leccion('a6', '6. Modelos', $C2, '6', $a, 6, null, 'Concepto · Tipos · Relación · Entrada, proceso y salida') .
      ejercicios() . fuentes([F('prog'), $fRW45, F('portal1'), 'Wikipedia. ' . enlace('https://es.wikipedia.org/wiki/Modelo_cient%C3%ADfico', '«Modelo científico»') . '.', F('nequiz')]);
  },
],

/* ===================== 1.7 ===================== */
'CIB1-U1-T07' => [
  'sub' => 'Definir → Identificar → Relacionar → Representar → Simular → Validar', 'sub_aria' => 'Etapas para desarrollar un modelo',
  'cuerpo' => function () use ($C2, $C3, $fRW45, $fAstrom) {
    $a = st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'Etapas para desarrollar un modelo', '<ol class="mb-0"><li><b>Definir</b> el sistema y el objetivo del modelo (¿qué pregunta responde?).</li><li><b>Identificar</b> elementos: entradas, salidas, proceso, ambiente y límites.</li><li><b>Relacionar</b> las variables (qué depende de qué).</li><li><b>Representar</b>: diagrama de bloques, ecuaciones o reglas.</li><li><b>Simular</b>: calcular el comportamiento paso a paso (a mano o con computadora).</li><li><b>Validar y ajustar</b>: comparar con datos reales y corregir el modelo.</li></ol>'),
        tarjeta('ctx', 'Características de un buen modelo', lista(['Es <b>simple</b>: incluye solo lo necesario para su objetivo.', 'Es <b>verificable</b>: sus predicciones se pueden comparar con la realidad.', 'Declara sus <b>supuestos</b> (por ejemplo, «el caudal es constante»).', 'Indica claramente entradas, proceso y salidas.']), $fRW45),
        tarjeta('ej', 'Caso guía: tinaco con flotador', '<p>El agua entra por una válvula que controla un <b>flotador</b>: cuando el nivel llega a la marca, el flotador sube y cierra la válvula; cuando se usa agua, el nivel baja y la válvula se abre. Es un <b>control de lazo cerrado</b> mecánico, igual que el de los inodoros.</p>', $fAstrom),
      ]) .
      explora('lab-tinaco', 'El tinaco por dentro: flotador, válvula y flujo del agua',
        '<p>Corte del tinaco: el <b>flotador</b> sube con el agua y, mediante el <b>brazo</b>, va cerrando la <b>válvula</b> de entrada; cuando la casa consume agua, el nivel baja, el flotador baja y la válvula se abre otra vez. Mueve el consumo, vacía el tinaco o simula una falla y observa cómo responde el lazo.</p>' .
        '<div class="tq-ctrl"><label for="tq-con">Consumo de la casa: <b id="tq-con-v">8</b> L/min<input id="tq-con" type="range" min="0" max="30" step="2" value="8" class="form-range"></label>' .
        '<div class="tq-btns"><button type="button" class="btn-lab" id="tq-play"><i class="bi bi-pause-fill" aria-hidden="true"></i> Pausa</button><button type="button" class="btn-lab btn-lab--sec" id="tq-vaciar"><i class="bi bi-droplet-half" aria-hidden="true"></i> Vaciar a 15 %</button>' .
        '<label class="tq-falla"><input type="checkbox" id="tq-falla"> Falla: el flotador se atora abajo</label></div></div>' .
        '<figure class="mx-figura">' . svg('Corte de un tinaco con tubería de entrada, válvula de flotador, brazo, flotador, nivel de agua, rebosadero y salida a la casa', '0 0 720 430', 'mx-fig tq-svg', ' id="tq-svg"') . '</figure>' .
        '<div class="tq-datos" id="tq-datos" aria-live="polite"></div>' .
        '<p class="mx-nota mb-0">Lazo cerrado: el <b>flotador</b> mide el nivel (sensor) → el <b>brazo</b> compara su posición con la del cierre (controlador) → la <b>válvula</b> regula la entrada (actuador) → cambia el <b>nivel</b>. Simulación con tinaco de 1100 L, entrada máxima de 20 L/min y cierre al 90 %; 1 segundo de la animación equivale a 2 minutos.</p>') .
      ejemplo('ej-tinaco', 'Ejemplo interactivo: modelo del tinaco', 'Ajusta los datos. Los pasos recorren las seis etapas y la simulación calcula, minuto a minuto, el nivel del tinaco con el flotador. Tus datos se guardan.',
        [campo('cap', 'Capacidad (L)', '1100', 'number', ['min' => '100', 'step' => '50']), campo('ini', 'Nivel inicial (L)', '300', 'number', ['min' => '0', 'step' => '10']), campo('ent', 'Entrada con válvula abierta (L/min)', '20', 'number', ['min' => '1', 'step' => '1']), campo('con', 'Consumo de la casa (L/min)', '8', 'number', ['min' => '0', 'step' => '1']), campo('corte', 'El flotador cierra al (%)', '90', 'number', ['min' => '10', 'max' => '100', 'step' => '5'])],
        svg('Gráfica del nivel del tinaco contra el tiempo', '0 0 640 300'), '', '', null, 'Simular modelo') .
      actividad('act-modelo', '<p>Arma tu propio modelo: escribe un sistema, sus entradas, proceso, salidas y una regla de control. La página genera el diagrama de bloques para que lo presentes.</p><form class="lab-form" id="mi-modelo" novalidate>' . campo('s', 'Sistema', 'Riego de un jardín', 'text', ['fid' => 'mm-s']) . campo('e', 'Entradas', 'agua, humedad del suelo', 'text', ['fid' => 'mm-e']) . campo('p', 'Proceso', 'abrir o cerrar la válvula', 'text', ['fid' => 'mm-p']) . campo('o', 'Salidas', 'suelo húmedo', 'text', ['fid' => 'mm-o']) . campo('r', 'Regla de control', 'si humedad < 30 % abrir', 'text', ['fid' => 'mm-r']) . '<button type="submit" class="btn-lab">Dibujar</button></form>' . svg('Diagrama de bloques de tu modelo', '0 0 640 300', 'mx-fig', ' id="mm-svg"'));
    return leccion('a7', '7. Desarrollo de un modelo', $C3, '7', $a, 7, null, 'Características · Partes · Funcionamiento') .
      ejercicios() . fuentes([F('prog'), $fRW45, $fAstrom, F('portal1'), F('nequiz')]);
  },
],
];
