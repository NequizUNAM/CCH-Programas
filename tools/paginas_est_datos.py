# ATENCIÓN (G26, 2026-12-29): este generador no conoce lo que se agregó a mano a las páginas de Estadística
# después del 17 de diciembre (ejercicios.css, ejercicios.js, los *-ej.js y los módulos de los anexos:
# axioma.js, est/anexos.js, est1-anexo-02.js, est2-anexo-03.js). No se corre sin integrar antes esos cambios:
# regenerar los borraría. Después de cualquier generador: php tools/huellas.php. Ver README, «Mantenimiento».
"""Configuración de las temáticas de Estadística y Probabilidad I y II (ver tools/paginas_est.py).

Textos editoriales (hero, secciones nuevas) en español; los aprendizajes NO se copian aquí:
los pinta js/views/tema-view.js desde data/asignaturas/est*.json (texto literal del programa).
"""

E1 = 'Estadística y Probabilidad I'
E2 = 'Estadística y Probabilidad II'

# ---------- fuentes reutilizables (verificadas) ----------
F_PROG = 'Escuela Nacional Colegio de Ciencias y Humanidades (2024). <i>Programas de Estudio. Estadística y Probabilidad I y II</i>. Primera edición. UNAM.'
F_OS = ('Illowsky, B. y Dean, S. (2022). <i>Introducción a la estadística</i>. OpenStax. '
        '<a href="https://openstax.org/books/introducci%C3%B3n-estad%C3%ADstica/pages/1-introduccion" target="_blank" rel="noopener">openstax.org</a> (acceso libre, en español).')
F_ST = 'Kunin, D., Guo, J., Devlin, T. D. y Xiang, D. <i>Seeing Theory: una introducción visual a la probabilidad y la estadística</i>. Brown University. <a href="https://seeing-theory.brown.edu/" target="_blank" rel="noopener">seeing-theory.brown.edu</a>.'
F_OSB = 'Lane, D. M. (coord.). <i>Online Statistics Education: A Multimedia Course of Study</i>. Rice University. <a href="https://onlinestatbook.com/" target="_blank" rel="noopener">onlinestatbook.com</a>.'
F_STURGES = 'Sturges, H. A. (1926). The choice of a class interval. <i>Journal of the American Statistical Association</i>, 21(153), 65–66.'
F_TUKEY = 'Tukey, J. W. (1977). <i>Exploratory Data Analysis</i>. Addison-Wesley (diagrama de caja y cercas 1.5·RIC).'
F_NIST = 'NIST/SEMATECH. <i>e-Handbook of Statistical Methods</i>. <a href="https://www.itl.nist.gov/div898/handbook/" target="_blank" rel="noopener">itl.nist.gov/div898/handbook</a>.'
F_AULA = 'Nequiz Medina, P. E. Páginas del Aula Digital de Estadística (material de clase del autor), adaptadas a esta temática.'
F_DAWSON = 'Dawson, R. J. M. (1995). The «Unusual Episode» Data Revisited. <i>Journal of Statistics Education</i>, 3(3). Datos del Titanic por clase y supervivencia (también en R, <code>datasets::Titanic</code>).'

# ---------- piezas de marcado en el estilo de cada app ----------

def leccion(id, head, titulo, small, cuerpo, manual=''):
    """Sección con el estilo .lesson-card (apps frecuencias, amplitudes, correlación). head: clase de color h-1…h-7."""
    m = f'<button class="btn btn-sm btn-light rounded-pill" {manual}><i class="bi bi-book-half me-1"></i>Manual</button>' if manual else ''
    return (f'<section class="lesson mb-5" id="{id}"><div class="card lesson-card"><div class="lesson-head {head}"><div class="num">·</div>'
            f'<div class="me-auto"><h2 class="h4 fw-bold mb-0">{titulo}</h2><small>{small}</small></div>{m}</div><div class="card-body">{cuerpo}</div></div></section>')


def leccion_c(id, color, num, titulo, small, cuerpo):
    """Sección con el estilo de cuartiles (.lesson-head.hc con --c)."""
    return (f'<section class="lesson mb-5" id="{id}"><div class="card lesson-card"><div class="lesson-head hc" style="--c:{color}"><div class="num">{num}</div>'
            f'<div><h2 class="h4 fw-bold mb-0">{titulo}</h2><small>{small}</small></div></div><div class="card-body">{cuerpo}</div></div></section>')


def sec(id, g, titulo, nivel, cuerpo, man=''):
    """Sección con el estilo de probabilidad, FDP y normal (.sec + .sec-h)."""
    lv = {'Básico': 'lt1', 'Intermedio': 'lt2', 'Avanzado': 'lt3'}.get(nivel, 'lt4')
    mb = f'<button class="btn btn-sm btn-warning rounded-pill fw-bold ms-auto manb" data-man="{man}"><i class="bi bi-book-half me-1"></i>Manual</button>' if man else ''
    return (f'<section class="sec" id="{id}" data-g="{g}" data-s="{titulo}"><div class="sec-h"><span class="num">0</span><h2>{titulo}</h2>'
            f'<span class="lvtag {lv}">{nivel}</span>{mb}</div>{cuerpo}</section>')


def btn(txt, icon, cls='btn-outline-light', attrs=''):
    return f'<button type="button" class="btn {cls} rounded-pill px-4 fw-semibold mb-1" {attrs}><i class="bi {icon} me-1"></i>{txt}</button>'


def lnk(txt, icon, href, cls='btn-outline-light', attrs=''):
    return f'<a class="btn {cls} rounded-pill px-4 fw-semibold mb-1" href="{href}" {attrs}><i class="bi {icon} me-1"></i>{txt}</a>'


SYM_PROB = [('🎲', 'left:6%;top:18%;font-size:4.5rem'), ('🪙', 'left:20%;bottom:6%;font-size:3.5rem;animation-delay:1s'), ('Ω', 'right:8%;top:14%;font-size:4rem;animation-delay:2s'), ('P(A)', 'right:22%;bottom:8%;font-size:3.2rem;animation-delay:3s')]
SYM_FDP = [('🪙', 'left:6%;top:18%;font-size:4.5rem'), ('Σ p(x)=1', 'left:20%;bottom:6%;font-size:3.2rem;animation-delay:1s'), ('🎲', 'right:8%;top:14%;font-size:4rem;animation-delay:2s'), ('E(X)', 'right:22%;bottom:8%;font-size:3.2rem;animation-delay:3s')]
SYM_NOR = [('μ', 'left:6%;top:18%;font-size:4.5rem'), ('σ', 'left:20%;bottom:6%;font-size:3.4rem;animation-delay:1s'), ('Φ(z)', 'right:8%;top:14%;font-size:4rem;animation-delay:2s'), ('∫ f(x)dx', 'right:22%;bottom:8%;font-size:3.2rem;animation-delay:3s')]

# ===================================================================================
#  Secciones nuevas para las apps (contenido que pide el programa y no estaba en el material)
# ===================================================================================

TIPOS_VAR = leccion('sv', 'h-3', 'Tipos de variables', 'Cualitativas (nominal, ordinal) y cuantitativas (discreta, continua): clasifica y comprueba', '''
<div class="row g-3 mb-3">
  <div class="col-lg-6"><div class="tip-box s-amp h-100"><b><i class="bi bi-chat-quote-fill me-1"></i>Definiciones.</b>
    Una <b>variable estadística</b> es una característica de los elementos de la población que puede tomar distintos valores.
    Es <b>cualitativa</b> (categórica) si sus valores son categorías o etiquetas, y <b>cuantitativa</b> (numérica) si sus valores son números con los que tiene sentido operar.
    <ul class="mb-0 mt-2 small"><li><b>Nominal:</b> categorías sin orden (color, medio de transporte).</li><li><b>Ordinal:</b> categorías con un orden natural (talla CH, M, G; satisfacción).</li>
    <li><b>Discreta:</b> resulta de <i>contar</i>; toma valores aislados (número de hermanos).</li><li><b>Continua:</b> resulta de <i>medir</i>; puede tomar cualquier valor de un intervalo (estatura, tiempo).</li></ul></div></div>
  <div class="col-lg-6"><div class="viz-card"><div id="tv-ctx"></div><div id="tv-arbol"></div></div><div id="tv-globo" class="tv-globo" aria-live="polite"></div>
    <div class="small text-muted mt-1">Árbol de decisión: elige una variable y se ilumina el camino que lleva a su tipo. <i class="bi bi-hand-index-thumb"></i> Pasa el cursor o toca cada elemento para ver su definición; los que tienen <b class="tv-plus-i">+</b> abren un globo con más información.</div></div>
</div>
<div class="d-flex flex-wrap align-items-center gap-2 mb-2"><button type="button" class="btn btn-sm btn-outline-primary rounded-pill fw-bold" data-bs-toggle="collapse" data-bs-target="#tv-exercise" aria-expanded="false" aria-controls="tv-exercise"><i class="bi bi-hand-index-thumb me-1"></i>Ejercicio: Inténtalo tú mismo <i class="bi bi-chevron-down ms-1" aria-hidden="true"></i></button></div>
<div class="collapse" id="tv-exercise"><div class="panel"><div class="d-flex flex-wrap align-items-center gap-2 mb-2"><b class="small"><i class="bi bi-hand-index-thumb me-1"></i>1. Elige una variable de la encuesta del grupo:</b><span class="small ms-auto" id="tv-score"></span></div>
  <div class="d-flex flex-wrap gap-2 mb-3" id="tv-vars"></div>
  <div class="small fw-bold mb-1">2. ¿De qué tipo es?</div><div class="d-flex flex-wrap gap-2 mb-2" id="tv-tipos"></div>
  <div id="tv-fb" aria-live="polite"></div></div>
<div class="row g-2 mt-2" id="tv-tablero"></div>
<div class="tip-box s-volt small mt-3"><i class="bi bi-exclamation-triangle-fill text-warning me-1"></i><b>Cuidado:</b> que un dato se escriba con números no lo vuelve cuantitativo. El código postal o el número de cuenta son <b>etiquetas</b>: no tiene sentido sacar su promedio.</div></div>''')

# G32 (2026-12-24): ya no se usa en e12; su contenido se unió con «Límites y número de clases» en el cuerpo amplitudes.html.
TABLA_CUAL = leccion('sq', 'h-1', 'Tabla de frecuencias para datos no agrupados', 'Variables cualitativas y discretas: cada valor (o categoría) es una fila', '''
<div class="row g-3">
  <div class="col-lg-5"><div class="panel h-100">
    <label class="form-label small fw-semibold" for="tq-data"><i class="bi bi-pencil-square me-1"></i>Datos (separados por coma)</label>
    <textarea id="tq-data" class="form-control" rows="5" spellcheck="false" style="font-family:'Courier New',monospace;font-size:.88rem"></textarea>
    <div class="d-flex flex-wrap gap-2 mt-2" id="tq-pre"></div>
    <label class="form-label small fw-semibold mt-3" for="tq-tipo">Tipo de variable</label>
    <select id="tq-tipo" class="form-select form-select-sm"><option value="nom">Cualitativa nominal</option><option value="ord">Cualitativa ordinal</option><option value="dis">Cuantitativa discreta</option><option value="con">Cuantitativa continua (observaciones)</option></select>
    <div class="small text-muted mt-2" id="tq-nota"></div>
    <button class="btn btn-sm btn-outline-dark rounded-pill mt-2" id="tq-anim"><i class="bi bi-play-fill me-1"></i>Animar tabla</button></div></div>
  <div class="col-lg-7"><div class="table-responsive rounded-3 border"><table class="table table-bordered freq-table mb-0 est-ft" id="tq-tbl"><thead></thead><tbody></tbody><tfoot></tfoot></table></div>
    <div class="col-legend"><span><i style="background:#1565C0"></i>f y f<sub>r</sub> (frecuencias)</span><span><i style="background:#1B7A3E"></i>F y F<sub>r</sub> (acumuladas)</span><span><i style="background:#C62828"></i>Totales</span></div>
    <div id="tq-pasos" class="mt-2"></div></div>
</div>''')

CONCL = leccion('sc', 'h-5', 'Conclusiones e inferencias informales con una tabla', '¿Qué se puede afirmar con los datos y qué no? Argumenta y señala sesgos', '''
<div class="tip-box s-ok mb-3"><b><i class="bi bi-lightbulb-fill me-1"></i>Plantilla para argumentar:</b> «Con base en la tabla, <i>[dato: frecuencia o porcentaje]</i>, es razonable pensar que <i>[conclusión]</i>; sin embargo, <i>[limitación: tamaño de la muestra, cómo se eligió, la pregunta, el momento]</i>.»</div>
<div class="panel mb-3"><div class="fw-bold mb-1"><i class="bi bi-table me-1"></i>Situación</div><div id="ci-sit" class="small"></div></div>
<div id="ci-items"></div>''')

GRAF_CUAL = leccion('sb', 'h-4', 'Gráfica de barras y gráfica circular', 'Para variables cualitativas: la altura de la barra y el ángulo del sector son proporcionales a la frecuencia', '''
<div class="row g-3">
  <div class="col-lg-4"><div class="panel">
    <div class="small fw-bold text-muted mb-2"><i class="bi bi-table me-1"></i>Categorías y frecuencias (edítalas)</div>
    <div id="gb-ed"></div>
    <div class="d-flex flex-wrap gap-2 mt-2" id="gb-pre"></div>
    <div class="btn-group btn-group-sm w-100 mt-3" id="gb-modo"><button class="btn btn-outline-dark active" data-m="ambas">Ambas</button><button class="btn btn-outline-dark" data-m="barras">Barras</button><button class="btn btn-outline-dark" data-m="circ">Circular</button></div>
    <button class="btn btn-sm btn-outline-primary rounded-pill mt-2" id="gb-play"><i class="bi bi-arrow-repeat me-1"></i>Repetir animación</button></div></div>
  <div class="col-lg-8"><div class="row g-2"><div class="col-md-7" id="gb-wb"><div class="viz-card"><div id="gb-barras"></div></div></div><div class="col-md-5" id="gb-wc"><div class="viz-card"><div id="gb-circ"></div></div></div></div>
    <div class="table-responsive rounded-3 border mt-2"><table class="table table-bordered freq-table mb-0 est-ft" id="gb-tbl"><thead></thead><tbody></tbody><tfoot></tfoot></table></div>
    <div id="gb-paso" class="mt-2"></div></div>
</div>''')

GRAF_PUNTOS = leccion('sp', 'h-2', 'Gráfica de puntos', 'Cada dato es un punto que se apila sobre su valor: muestra la forma, el centro, los huecos y los valores atípicos', '''
<div class="row g-3"><div class="col-lg-4"><div class="panel">
  <label class="form-label small fw-semibold" for="gp-data">Datos cuantitativos (separados por coma)</label>
  <textarea id="gp-data" class="form-control" rows="4" spellcheck="false" style="font-family:'Courier New',monospace;font-size:.88rem"></textarea>
  <div class="d-flex flex-wrap gap-2 mt-2" id="gp-pre"></div>
  <button class="btn btn-sm btn-outline-primary rounded-pill mt-2" id="gp-play"><i class="bi bi-play-fill me-1"></i>Apilar los puntos</button>
  <div class="d-flex flex-wrap gap-2 mt-3" id="gp-kpi"></div></div></div>
  <div class="col-lg-8"><div class="viz-card"><div id="gp-svg"></div></div><div class="tip-box s-amp small mt-2" id="gp-lect"></div></div></div>
<div class="tip-box s-volt small mt-3"><i class="bi bi-signpost-2-fill text-warning me-1"></i>Cuando los datos son muchos o continuos se agrupan en clases y se usan el <a href="#s6" class="est-ir" style="--c:#2f9e44">histograma, el polígono y la ojiva</a> (más abajo).</div>''')

CENTRO_DISP = leccion_c('sm', '#1864ab', '★', 'Tendencia central y dispersión con datos sin agrupar',
                        'Media, mediana, moda, rango, varianza, desviación estándar y coeficiente de variación, paso a paso', '''
<div class="row g-3">
  <div class="col-lg-5"><div class="panel">
    <label class="form-label small fw-semibold" for="cd-data"><i class="bi bi-pencil-square me-1"></i>Datos (separados por coma)</label>
    <textarea id="cd-data" class="form-control" rows="3" spellcheck="false" style="font-family:'Courier New',monospace;font-size:.88rem"></textarea>
    <div class="d-flex flex-wrap gap-2 mt-2" id="cd-pre"></div>
    <div class="d-flex flex-wrap align-items-center gap-2 mt-3"><span class="small fw-bold">Se calcula para…</span>
      <div class="btn-group btn-group-sm" id="cd-pop"><button class="btn btn-outline-dark active" data-p="0">Muestra (n − 1)</button><button class="btn btn-outline-dark" data-p="1">Población (N)</button></div></div>
    <div class="form-check form-switch mt-2"><input class="form-check-input" type="checkbox" id="cd-atip"><label class="form-check-label small fw-semibold" for="cd-atip">Agregar un valor atípico</label></div>
    <div class="d-flex flex-wrap gap-2 mt-3" id="cd-tiles"></div></div></div>
  <div class="col-lg-7"><div class="viz-card"><div id="cd-svg"></div></div><div class="tip-box s-amp small mt-2" id="cd-eleg"></div></div>
</div>
<div class="cd-mbar mt-3"><div class="small fw-bold text-muted mb-1"><i class="bi bi-palette-fill me-1"></i>Medida (muestra en la tabla las columnas que usa y su paso a paso):</div><div class="d-flex flex-wrap gap-2" id="cd-med" role="group" aria-label="Medida que se calcula"></div></div>
<div class="row g-3 mt-1"><div class="col-lg-6"><div class="table-responsive rounded-3 border"><table class="table table-bordered freq-table mb-0 est-ft" id="cd-tbl"><thead></thead><tbody></tbody><tfoot></tfoot></table></div></div>
  <div class="col-lg-6" id="cd-pasos"></div></div>
<h5 class="fw-bold mt-4" style="color:#7048e8"><i class="bi bi-arrow-left-right me-1"></i>Comparar la variabilidad cuando las medias son muy distintas</h5>
<p class="small mb-2">La desviación estándar está en las unidades de los datos, así que no sirve para comparar colecciones de tamaños muy distintos. El <b>coeficiente de variación</b> mide la dispersión <i>relativa a la media</i>: $CV = \\frac{s}{\\bar{x}}\\cdot 100\\,\\%$.</p>
<div class="d-flex flex-wrap gap-2 mb-2" id="cv-pre"></div>
<div class="row g-3" id="cv-out"></div>''')

ALEATORIO = sec('sD', 'b', 'Experimentos aleatorios y deterministas', 'Básico', '''
<div class="intro-box"><b><i class="bi bi-shuffle text-warning me-1"></i>¿Se puede saber el resultado antes de hacerlo?</b> Un experimento es <b>determinista</b> si, en las mismas condiciones, siempre da el mismo resultado. Es <b>aleatorio</b> si se conocen los resultados posibles pero no se puede predecir cuál ocurrirá; al repetirlo muchas veces, sus frecuencias relativas se estabilizan (por eso se puede medir su probabilidad).</div>
<div class="demo"><div class="demo-t"><i class="bi bi-arrow-repeat"></i>Repite el experimento y observa</div>
  <div class="tabp" id="ad-tabs"></div><div class="row g-3"><div class="col-lg-6"><div id="ad-run"></div><div class="d-flex gap-2 flex-wrap mt-2"><button class="btn btn-sm btn-dark rounded-pill" id="ad-1"><i class="bi bi-play-fill"></i> Repetir 1 vez</button><button class="btn btn-sm btn-outline-dark rounded-pill" id="ad-10">Repetir 10 veces</button><button class="btn btn-sm btn-outline-secondary rounded-pill" id="ad-0">Borrar</button></div></div>
  <div class="col-lg-6" id="ad-exp"></div></div></div>
<div class="demo"><div class="demo-t"><i class="bi bi-ui-checks"></i>¿Aleatorio o determinista?</div><div class="small text-muted mb-2">Toca cada tarjeta y decide. Las respuestas se explican al instante.</div><div class="row g-2" id="ad-quiz"></div><div class="small fw-bold mt-2" id="ad-score"></div></div>''')

ESPACIO33 = sec('sEM', 'b', 'Espacio muestral y eventos: tres monedas y dos dados', 'Básico', """
<div class="intro-box"><b><i class="bi bi-grid-3x3-gap-fill text-warning me-1"></i>Contar en el espacio muestral.</b> El <b>espacio muestral</b> Ω reúne todos los resultados posibles y un <b>evento</b> es cualquier subconjunto de Ω. Si los resultados son igual de probables, $P(E) = \\dfrac{n(E)}{n(\\Omega)}$: basta contar. Elige un evento, mira cómo se colorea en Ω y busca el <b>patrón</b> de su cardinalidad n(E).</div>
<div class="tabp" id="em-tabs" role="group" aria-label="Experimento"></div>
<div class="row g-3"><div class="col-lg-4"><div class="demo h-100 u33-lanza"><div class="demo-t"><i class="bi bi-dice-5-fill"></i>Lanza y ubica el resultado</div>
    <div class="u33-stage" id="em-stage" aria-hidden="true"></div><div class="u33-res" id="em-res" aria-live="polite"></div>
    <div class="d-flex flex-wrap gap-2 justify-content-center mt-2"><button type="button" class="btn btn-warning fw-bold rounded-pill" data-eml="1"><i class="bi bi-hand-index-thumb-fill me-1"></i>Lanzar</button><button type="button" class="btn btn-sm btn-outline-dark rounded-pill" data-eml="10"><i class="bi bi-fast-forward-fill me-1"></i>10 veces</button><button type="button" class="btn btn-sm btn-outline-secondary rounded-pill" data-eml="0"><i class="bi bi-eraser me-1"></i>Borrar</button></div></div></div>
  <div class="col-lg-8"><div class="demo h-100"><div class="demo-t"><i class="bi bi-palette-fill"></i>Colorea un evento en Ω</div>
    <div class="em-evs" id="em-evs" role="group" aria-label="Eventos"></div>
    <div class="d-flex flex-wrap align-items-center gap-3 my-2"><div class="form-check form-switch m-0"><input class="form-check-input" type="checkbox" id="em-neg"><label class="form-check-label small fw-bold" for="em-neg">Negación (complemento): E′ = lo que NO está en E</label></div>
      <div class="d-flex align-items-center gap-2" id="em-verw" hidden><span class="small fw-bold">Ver:</span><div class="u33-seg" id="em-ver" role="group" aria-label="Qué mostrar en cada casilla"><button type="button" data-ver="suma">Suma</button><button type="button" data-ver="par">Pareja</button></div></div></div>
    <div id="em-om"></div></div></div></div>
<div class="row g-3 mt-1"><div class="col-lg-7" id="em-calc"></div><div class="col-lg-5" id="em-pat"></div></div>""")

EJERCICIOS33 = sec('sEP', 'b', 'Ejercicios propuestos', 'Intermedio', """
<div class="intro-box"><b><i class="bi bi-journal-check text-warning me-1"></i>Vocabulario de los eventos.</b>
<ul class="mb-0 mt-1"><li>A un evento que contiene un <b>solo elemento</b> se le llama <b>evento simple o elemental</b>. Ejemplos: {SSS}, {(4, 4)}.</li>
<li>Un evento que contiene <b>todos los elementos de Ω</b> se denomina <b>evento seguro</b>: es Ω mismo y $P(\\Omega) = 1$. El evento sin elementos, ∅, es el <b>evento imposible</b>: $P(\\emptyset) = 0$.</li>
<li><b>Intersección:</b> $C \\cap D = \\{x \\mid x \\in C \\text{ y } x \\in D\\}$ · <b>Unión:</b> $C \\cup D = \\{x \\mid x \\in C \\text{ o } x \\in D\\}$ · <b>Negación:</b> $C' = \\{x \\in \\Omega \\mid x \\notin C\\}$.</li>
<li><b>Tercer teorema (regla de la adición)</b> para dos eventos cualesquiera: $P(C \\cup D) = P(C) + P(D) - P(C \\cap D)$. Se resta una vez $P(C \\cap D)$ porque los resultados comunes se cuentan dos veces al sumar $P(C) + P(D)$.</li></ul></div>
<div class="row g-3" id="ep-list"></div>""")

VENN34 = sec('sVP', 'v', 'Venn a fondo: palabras, símbolos y probabilidades', 'Intermedio', """
<div class="intro-box"><b><i class="bi bi-circle-half text-warning me-1"></i>Leer un problema es traducirlo.</b> Cada palabra del enunciado es una operación entre eventos y cada operación es una <b>región</b> del diagrama de Venn: <b>«o»</b> es la unión $\\cup$, <b>«y»</b> es la intersección $\\cap$ y <b>«no»</b> es el complemento $'$. Cuando las regiones tienen su probabilidad, la respuesta se obtiene <b>sumando las regiones sombreadas</b>: el Venn sirve a la vez para plantear y para comprobar.</div>
<div class="demo"><div class="demo-t"><i class="bi bi-translate"></i>Del lenguaje al símbolo: la torta y el refresco</div><div id="vp-tr"></div></div>
<div class="demo"><div class="demo-t"><i class="bi bi-bounding-box-circles"></i>Venn con probabilidades: construye las regiones y resuelve</div>
  <div class="tabp" id="vp-tabs" role="group" aria-label="Problema"></div><div id="vp-lab"></div></div>
<div id="vp-form"></div>""")

EJ34 = sec('sEJ', 'a', 'Ejercicios de repaso: árbol, espacio muestral y Venn', 'Intermedio', """
<div class="intro-box"><b><i class="bi bi-journal-check text-warning me-1"></i>Elige la herramienta.</b> El <b>diagrama de árbol</b> ordena experimentos por etapas, el <b>espacio muestral</b> permite contar resultados igual de probables y el <b>diagrama de Venn</b> muestra cómo se combinan los eventos. Lee el enunciado, juega con la figura y, antes de abrir la solución, intenta plantear el problema tú mismo.</div>
<div class="row g-3" id="ej-list"></div>""")


AREA = sec('sU', 'b', 'La probabilidad como área bajo la curva', 'Básico', '''
<div class="intro-box"><b><i class="bi bi-bounding-box text-warning me-1"></i>En una variable continua la probabilidad está en los intervalos.</b> Una <b>función de densidad</b> $f(x)\\ge 0$ encierra con el eje un área total igual a 1. La probabilidad de que $X$ caiga entre $a$ y $b$ es el <b>área bajo $f$ sobre $[a,b]$</b>. Un solo punto no tiene área: $P(X=c)=0$, por eso $P(a\\le X\\le b)=P(a&lt;X&lt;b)$.</div>
<div class="demo"><div class="tabp" id="au-tabs"></div><div class="row g-3"><div class="col-lg-4">
  <div class="small text-muted mb-2" id="au-ctx"></div>
  <div class="rg">a <input type="range" min="0" max="10" step="0.1" value="2" data-au="a"><b id="au-av"></b></div>
  <div class="rg">b <input type="range" min="0" max="10" step="0.1" value="5" data-au="b"><b id="au-bv"></b></div>
  <button class="btn btn-sm btn-success rounded-pill w-100 fw-bold mt-2" id="au-cero"><i class="bi bi-arrows-collapse me-1"></i>Encoger el intervalo hasta un punto</button>
  <div id="au-kpi" class="mt-2 d-flex flex-wrap gap-1"></div></div>
  <div class="col-lg-8"><div id="au-chart"></div><div id="au-steps"></div></div></div></div>''')


PAGINAS = {
    # =============================== ESTADÍSTICA I ===============================
    'e12': dict(app='amplitudes', asig=E1, codigo='EST1-U1-T02', archivo='materias/est1/u1-02-representacion-tabular.html', num='1.2',
                titulo='Representación tabular', titulo_doc='Representación tabular', icono='bi-table', hero_mb='mb-4',
                lead='Tipos de variables · tablas de distribución de frecuencias · amplitud de clase · intervalos abiertos y cerrados',
                sub='Clasifica la variable, construye la tabla (con datos sin agrupar o en clases) y saca conclusiones de ella',
                btns=[lnk('Tipos de variables', 'bi-tags-fill', '#sv', 'btn-warning'), lnk('Tabla de frecuencias', 'bi-table', '#s2', 'btn-info text-white'),
                      btn('Intervalos', 'bi-record-circle', 'btn-outline-light', 'data-iv-open'), btn('Manual', 'bi-book-half', 'btn-outline-light', 'data-man="amplitud"')],
                apr=[(8, [('sv', 'Tipos de variables')]), (9, [('sq', 'Datos sin agrupar'), ('s1-clases', 'Límites y clases'), ('s2', 'Tabla en clases'), ('s4', 'Amplitud')]),
                     (10, [('sc', 'Conclusiones'), ('s7', 'Ejercicios')])],
                antes=[TIPOS_VAR], despues=[CONCL],  # G32: la tabla sin agrupar (TABLA_CUAL) va dentro de #s1, en tools/aula_est/cuerpo/amplitudes.html
                nav={'sv': 'Tipos de variables', 's1': 'Datos', 'sc': 'Conclusiones'}, js='est1-u1-t02.js',
                fuentes=[F_PROG, F_OS + ' Cap. 1 (tipos de datos) y cap. 2 (tablas de frecuencias).', F_STURGES, F_AULA + ' Página «Amplitudes de clase».',
                         'Nequiz Medina, P. E. Definiciones de población, variable (cualitativa: nominal y ordinal; cuantitativa: discreta y continua) y muestra (material de clase del autor), usadas en los popovers y globos de «Tipos de variables».'],
                notas=[dict(donde='Tipos de variables · popover «Ordinal»', dice='<b>Ordinarias:</b> Son valores que sí tienen un orden natural.', debe='<b>Ordinales:</b> sus valores sí tienen un orden natural.',
                            porque='El término estadístico es «ordinal» (de «orden»); «ordinario» significa común o habitual.'),
                       dict(donde='Tipos de variables · popover «Discreta»', dice='Son valores enteros, ya sea finitos o infinitos.',
                            debe='Toma valores aislados, generalmente enteros porque resultan de contar; puede haber un número finito o infinito de valores posibles.',
                            porque='Lo que define a una variable discreta es que sus valores están separados y se pueden contar, no que sean enteros: la talla de calzado (23, 23.5, 24…) es discreta. Al contar, los valores sí resultan enteros.'),
                       dict(donde='Tipos de variables · ejemplo de discreta', dice='Edad', debe='Edad (años cumplidos)',
                            porque='La edad exacta transcurre de forma continua; registrada en años cumplidos se cuenta y es discreta.'),
                       dict(donde='Tipos de variables · erratas y precisiones', dice='«a los cuales se le estudian» · «semi abierto» · ejemplos «Signo», «Sangre», «Día»',
                            debe='«a los cuales se les estudian» · «semiabierto» · «Signo zodiacal», «Tipo de sangre», «Día de la semana»',
                            porque='Concordancia («elementos… se les»), «semiabierto» se escribe junto y los ejemplos se precisan para que quede clara la variable.')]),

    'e13': dict(app='frecuencias', asig=E1, codigo='EST1-U1-T03', archivo='materias/est1/u1-03-representacion-grafica.html', num='1.3',
                titulo='Representación gráfica', titulo_doc='Representación gráfica', icono='bi-bar-chart-line-fill', hero_mb='mb-4',
                lead='Barras · circular · puntos · histograma · polígono de frecuencias · ojiva',
                sub='Elige la gráfica según el tipo de variable y lee en ella la forma, el centro y la dispersión de los datos',
                btns=[lnk('Barras y circular', 'bi-pie-chart-fill', '#sb', 'btn-warning'), lnk('Histograma y ojiva', 'bi-bar-chart-steps', '#s6', 'btn-info text-white'),
                      btn('Manual', 'bi-journal-bookmark-fill', 'btn-outline-light', 'data-manual="histo"')],
                apr=[(11, [('sb', 'Barras y circular'), ('sp', 'Gráfica de puntos'), ('s1', 'Datos'), ('s3', 'Tabla'), ('s6', 'Histograma, polígono y ojiva')])],
                antes=[GRAF_CUAL, GRAF_PUNTOS], nav={'sb': 'Barras y circular', 'sp': 'Puntos', 's6': 'Histograma y ojiva'}, js='est1-u1-t03.js',
                notas=[dict(donde='Nota bajo «Aplicar Sturges»', dice='Sturges sugiere k ≈ 7; el k elegido es 9$.', debe='Sturges sugiere k ≈ 7; el k elegido es 9.',
                            porque='Había un signo $ sin pareja: el renderizador de fórmulas lo mostraba como texto.')],
                fuentes=[F_PROG, F_OS + ' Cap. 2 (gráficas de barras, histogramas, polígonos de frecuencias y ojivas).', F_STURGES, F_OSB, F_DAWSON + ' (preset «Titanic» de la gráfica de barras y circular).', F_TUKEY + ' (criterio de 1.5·RIC para marcar posibles atípicos en la gráfica de puntos).', F_AULA + ' Página «Distribución de frecuencias con datos agrupados».']),

    'e14': dict(app='cuartiles', asig=E1, codigo='EST1-U1-T04', archivo='materias/est1/u1-04-medidas-estadisticas.html', num='1.4',
                titulo='Medidas estadísticas', titulo_doc='Medidas estadísticas', icono='bi-bar-chart-steps', hero_mb='mb-4',
                lead='Media, mediana y moda · rango, varianza, desviación estándar y CV · cuartiles, caja, deciles y percentiles · regla empírica',
                sub='Calcula, interpreta y compara colecciones de datos para tomar decisiones',
                btns=[lnk('Centro y dispersión', 'bi-bullseye', '#sm', 'btn-warning'), lnk('Diagrama de caja', 'bi-box', '#s5', 'btn-info text-white'),
                      lnk('Regla empírica', 'bi-bell', '#s6'), btn('Formulario', 'bi-journal-richtext', 'btn-outline-light', 'data-form="1"')],
                apr=[(12, [('sm', 'Centro y dispersión'), ('s2', 'Cuartiles'), ('s3', 'Deciles y percentiles'), ('st', 'Tabla interactiva')]),
                     (13, [('sm', '¿Qué medida elegir?')]), (14, [('sm', 'Rango y desviación'), ('s5', 'Caja')]), (15, [('sm', 'Coeficiente de variación')]),
                     (16, [('s7', 'Inferencias')]), (17, [('s6', 'Regla empírica')]), (18, [('s8', 'Comparar y decidir')])],
                antes=[CENTRO_DISP], renumera=False, nav_nuevas=[('sm', '★ Centro y dispersión', 's1')], js='est1-u1-t04.js',
                fuentes=[F_PROG, F_OS + ' Cap. 2 (medidas de centro, de dispersión y de posición).', F_TUKEY, F_NIST + ' Sección 1.3.5 (medidas de localización y escala).', F_AULA + ' Página «Cuartiles, percentiles y regla empírica».']),

    'e23': dict(app='correlacion', asig=E1, codigo='EST1-U2-T03', archivo='materias/est1/u2-03-relacion-entre-dos-variables-cuantitativas.html', num='2.3',
                titulo='Relación entre dos variables cuantitativas', titulo_doc='Relación entre dos variables cuantitativas', icono='bi-graph-up-arrow', hero_mb='mb-4',
                lead='Diagrama de dispersión · covarianza · coeficiente de Pearson ($r$) · recta de regresión $Y = mx + b$',
                sub='Escribe tus pares $(x, y)$, elige la fórmula y mira cómo se calcula cada columna',
                btns=[btn('Teoremas y fundamentos', 'bi-mortarboard-fill', 'btn-warning', 'data-theo="1"'), btn('Formulario', 'bi-journal-richtext', 'btn-outline-light', 'data-form="1"'),
                      btn('Elementos de correlación', 'bi-diagram-3', 'btn-info', 'data-modal="correlacion"'), btn('Recta Y = mx + b', 'bi-sliders', 'btn-success', 'data-modal="recta"')],
                apr=[(6, [('s1', 'Datos y dispersión')]), (7, [('s1', 'Diagrama'), ('s6', 'Gráfica')]), (8, [('s6', 'Interpretación')]),
                     (9, [('s3', 'Pearson r'), ('s1', 'Positiva / negativa / sin relación')]), (10, [('s4', 'Pendiente'), ('s5', 'Ordenada')]),
                     (11, [('s6', 'Recta y residuos')]), (12, [('s6', 'Predicción')])],
                notas=[dict(donde='Modal «Elementos de correlación», fila r ≈ 0', dice='Indica respectivamente poca o ninguna relación lineal…', debe='Indica poca o ninguna relación lineal…',
                            porque='«Respectivamente» solo tiene sentido al emparejar dos listas; aquí sobraba.')],
                fuentes=[F_PROG, F_OS + ' Cap. 12 (regresión lineal y correlación).', 'Anscombe, F. J. (1973). Graphs in statistical analysis. <i>The American Statistician</i>, 27(1), 17–21.', F_ST + ' Capítulo «Regression analysis».', F_AULA + ' Página «Correlación lineal».']),

    'e31': dict(app='probabilidad', asig=E1, codigo='EST1-U3-T01', archivo='materias/est1/u3-01-la-probabilidad-y-su-objeto-de-estudio.html', num='3.1',
                titulo='La probabilidad y su objeto de estudio', titulo_doc='La probabilidad y su objeto de estudio', icono='bi-dice-5-fill',
                lead='Experimentos aleatorios y deterministas · probabilidad como medida · espacio muestral y eventos',
                sub='Repite experimentos, observa cómo se estabilizan las frecuencias y construye el espacio muestral',
                syms=SYM_PROB, secs=['sD', 's1', 's2', 'sE1'], grupo='Este tema (3.1)', nuevas=[ALEATORIO], nav_nuevas=[('sD', 'tema', 'Aleatorio o determinista')],
                btns=[lnk('Empezar', 'bi-rocket-takeoff-fill', '#sD', 'btn-info'), btn('Manual de conceptos', 'bi-book-half', 'btn-warning fw-bold', 'data-man="espacio"')],
                apr=[(1, [('sE1', 'Frecuencial: muchas repeticiones')]), (2, [('sD', 'Aleatorio vs determinista')]), (3, [('s2', 'Probabilidad de un evento')]), (4, [('s1', 'Espacio muestral'), ('s2', 'Eventos')])],
                js='est1-u3-t01.js',
                fuentes=[F_PROG, F_OS + ' Cap. 3 (terminología de probabilidad).', F_ST + ' Capítulo «Basic probability».', F_AULA + ' Página «Probabilidad».']),

    'e32': dict(app='probabilidad', asig=E1, codigo='EST1-U3-T02', archivo='materias/est1/u3-02-enfoques-de-la-probabilidad.html', num='3.2',
                titulo='Enfoques de la probabilidad', titulo_doc='Enfoques de la probabilidad', icono='bi-signpost-split-fill',
                lead='Clásico · frecuencial · subjetivo', sub='¿De dónde sale un número de probabilidad? Contar, repetir o creer con información',
                syms=SYM_PROB, secs=['sE1', 's2'], grupo='Este tema (3.2)',
                btns=[lnk('Enfoques', 'bi-signpost-split-fill', '#sE1', 'btn-info'), btn('Manual de conceptos', 'bi-book-half', 'btn-warning fw-bold', 'data-man="enfoques"')],
                apr=[(5, [('sE1', 'Clásico (urnas)'), ('s2', 'Eventos y probabilidad clásica')]), (6, [('sE1', 'Frecuencial: simulador')]), (7, [('sE1', 'Dos monedas: ¿cuál Ω?')]), (8, [('sE1', 'Subjetivo')])],
                fuentes=[F_PROG, F_OS + ' Cap. 3.', F_ST + ' Capítulo «Basic probability» (ley de los grandes números).', F_AULA + ' Página «Probabilidad».']),

    'e33': dict(app='probabilidad', asig=E1, codigo='EST1-U3-T03', archivo='materias/est1/u3-03-calculo-de-la-probabilidad-de-eventos-simples-y-compuestos.html', num='3.3',
                titulo='Cálculo de la probabilidad de eventos simples y compuestos', titulo_doc='Eventos simples y compuestos', icono='bi-intersect',
                lead='Conteo directo · complemento · unión · eventos mutuamente excluyentes y regla de la suma',
                sub='Construye eventos con unión, intersección y complemento y calcula su probabilidad con tablas, árboles y Venn',
                syms=SYM_PROB, secs=['s3', 'sEM', 's5', 'sEP', 's2', 'sE2', 's4', 's6'], grupo='Este tema (3.3)', nuevas=[ESPACIO33, EJERCICIOS33],
                nav_nuevas=[('sEM', 'tema', 'Espacio muestral y eventos'), ('sEP', 'tema', 'Ejercicios propuestos')], js='est1-u3-t03.js',
                btns=[lnk('Diagrama de árbol', 'bi-diagram-3-fill', '#s3', 'btn-info'), lnk('Espacio muestral 6 × 6', 'bi-grid-3x3-gap-fill', '#sEM'), lnk('Venn', 'bi-circle-half', '#s5'), btn('Manual de conceptos', 'bi-book-half', 'btn-warning fw-bold', 'data-man="union"')],
                apr=[(9, [('sEM', 'Eventos en Ω'), ('s5', 'Venn: ∪, ∩ y negación'), ('s6', 'Compuestos')]), (10, [('s3', 'Árbol'), ('sEM', 'Espacio muestral 6 × 6'), ('sE2', 'Tabla de contingencia'), ('s4', 'Conteo')]), (11, [('sEP', 'Regla de la adición'), ('s5', 'Venn'), ('sE2', 'Excluyentes y regla de la suma')])],
                notas=[dict(donde='Ejercicios propuestos · definición de evento seguro', dice='Un elemento con los mismos datos que omega se le denomina evento seguro',
                            debe='Un evento que contiene todos los elementos de Ω se denomina evento seguro',
                            porque='Un evento es un conjunto (un subconjunto de Ω), no un elemento. El evento seguro es Ω mismo y su probabilidad es 1.'),
                       dict(donde='Ejercicios propuestos · tres monedas, inciso C', dice='C) Que salgan 1 sol', debe='c) Que salga 1 sol',
                            porque='Concordancia: el verbo va en singular con «1 sol».'),
                       dict(donde='Ejercicios propuestos · tercer teorema', dice='Tercer teorema (regla de la adición) para dos eventos cualquiera', debe='Tercer teorema (regla de la adición) para dos eventos cualesquiera',
                            porque='«Cualquiera» va en plural («cualesquiera») cuando acompaña a un sustantivo en plural.'),
                       dict(donde='Ejercicios propuestos · explicación de la resta', dice='Donde Solo hay una intersección en C y D (Debemos restarle una vez el dato por que se repite este 2 veces)',
                            debe='C y D tienen un solo resultado en común, (4, 4). Al sumar P(C) + P(D) ese resultado se cuenta dos veces; por eso se resta una vez P(C ∩ D).',
                            porque='Se precisa qué se repite (el resultado común) y por qué se resta. «Porque» (causa) se escribe junto.'),
                       dict(donde='Ejercicios propuestos · definición de la intersección', dice='P(C ∩ D) = {x | x ∈ A y x ∈ B}',
                            debe='C ∩ D = {x | x ∈ C y x ∈ D}',
                            porque='La intersección es un conjunto (un evento), no una probabilidad: P(C ∩ D) es un número (aquí 1/36). Además, las letras deben ser las de los eventos C y D, no A y B.')],
                fuentes=[F_PROG, F_OS + ' Cap. 3 (reglas de la suma y del complemento; tablas de contingencia).', F_AULA + ' Página «Probabilidad».']),

    'e34': dict(app='probabilidad', asig=E1, codigo='EST1-U3-T04', archivo='materias/est1/u3-04-probabilidad-condicional-y-de-eventos-independientes.html', num='3.4',
                titulo='Probabilidad condicional y de eventos independientes', titulo_doc='Probabilidad condicional e independencia', icono='bi-diagram-2-fill',
                lead='Reducción del espacio muestral · probabilidad condicional y conjunta · regla del producto · independencia',
                sub='Cuando ya sabes algo, el espacio muestral se reduce: calcula P(A | B) con tablas, Venn y árboles',
                syms=SYM_PROB, secs=['s3', 'sE2', 's5', 'sVP', 'sI', 's7', 'sEJ'], grupo='Este tema (3.4)', nuevas=[VENN34, EJ34],
                nav_nuevas=[('sVP', 'tema', 'Venn a fondo'), ('sEJ', 'tema', 'Ejercicios de repaso')], js='est1-u3-t04.js',
                btns=[lnk('Venn a fondo', 'bi-circle-half', '#sVP', 'btn-info'), lnk('Tabla de contingencia', 'bi-table', '#sE2'), lnk('Independencia', 'bi-puzzle-fill', '#sI'), lnk('Ejercicios', 'bi-journal-check', '#sEJ'), btn('Manual de conceptos', 'bi-book-half', 'btn-warning fw-bold', 'data-man="condicional"')],
                apr=[(12, [('sE2', 'Condicional en la tabla (X | Y)'), ('s5', 'Venn'), ('sVP', 'Venn con probabilidades')]), (13, [('sE2', 'X | Y'), ('s7', 'Condicional y Bayes')]),
                     (14, [('s3', 'Árbol: producto por rama'), ('sE2', 'X ∩ Y'), ('sVP', 'Regla del producto en el Venn'), ('sEJ', 'Árbol, Ω y Venn')]),
                     (15, [('sI', 'Independencia y paradojas'), ('sVP', 'Hombres y biología: ¿independientes?')])],
                notas=[dict(donde='Venn · hombres y biología', dice='En una institución se sabe que el 40% de ellos son hombres y el 60% son mujeres […] la mitad de las mujeres estudia biología responde las siguientes probabilidades',
                            debe='En una institución, el 40 % de los estudiantes son hombres y el 60 % son mujeres. […] la mitad de las mujeres estudia biología. Calcula la probabilidad de que un estudiante elegido al azar:',
                            porque='«Ellos» no tiene antecedente (¿de quiénes?). Falta el punto antes de la instrucción, y una probabilidad se calcula, no se responde. Entre la cifra y el signo % va un espacio (Ortografía de la RAE, 2010).'),
                       dict(donde='Venn · caballos', dice='Tres. Caballos A, B y C intervienen en una carrera por experiencia se sabe que el caballo A tiene el doble de probabilidad de ganar que el caballo B y el caballo B tiene. El triple de probabilidad de ganar que el caballo. C',
                            debe='Tres caballos, A, B y C, intervienen en una carrera. Por experiencia se sabe que el caballo A tiene el doble de probabilidad de ganar que el caballo B, y que el caballo B tiene el triple de probabilidad de ganar que el caballo C.',
                            porque='Los puntos después de «Tres», «tiene» y «caballo» cortan las oraciones; falta el punto antes de «Por experiencia».'),
                       dict(donde='Venn · caballos', dice='calcular la probabilidad de equilibrio', debe='Calcula la probabilidad de que:',
                            porque='«Probabilidad de equilibrio» no es un concepto de probabilidad. Los incisos piden la probabilidad de que gane cada caballo (parece un error al dictar «de que»).'),
                       dict(donde='Del lenguaje al símbolo · torta y refresco', dice='Torta ó Refresco', debe='Torta o refresco',
                            porque='La conjunción «o» no lleva tilde, ni siquiera entre cifras (Ortografía de la RAE, 2010). «Refresco» es un sustantivo común: va en minúscula.'),
                       dict(donde='Del lenguaje al símbolo · torta y refresco', dice='si no te alcanza solo podrás comprar una cosa que seria Torta ó Refresco = P(T ∪ R) Sin embargo no ambos',
                            debe='Si no te alcanza, solo podrás comprar una de las dos cosas: torta o refresco, pero no ambos. Su probabilidad es P(T ∪ R) − P(T ∩ R) («o» exclusivo).',
                            porque='En probabilidad «o» es incluyente: T ∪ R también contiene a quien compra las dos cosas. «Solo una, no ambas» es la unión sin la intersección. Además, «sería» lleva tilde.'),
                       dict(donde='Actividades deportivas · datos', dice='futbol y básquet 5% , basquetbol y natación 18% ,', debe='futbol y básquet, 5 %; basquetbol y natación, 18 %;',
                            porque='No va espacio antes de la coma; entre la cifra y % sí va un espacio. En una enumeración que ya lleva comas, conviene separar los elementos con punto y coma.'),
                       dict(donde='Ejercicios · tetraedros', dice='¿qué resultado tiene mayor probabilidad de ocurrir cuando se lanzan los 3 tetraedros en forma simultánea Por resultado queremos decir…',
                            debe='¿Qué resultado tiene mayor probabilidad de ocurrir cuando se lanzan los 3 tetraedros en forma simultánea? Por resultado queremos decir…',
                            porque='Falta el signo de cierre de la pregunta. Al resolver, las sumas 7 y 8 empatan como las más probables (12/64 cada una): la respuesta tiene dos resultados.'),
                       dict(donde='Ejercicios · drogas', dice='la clase de sabor que tiene 3 drogas diferentes (ácidos, dulce o amargo)', debe='el sabor que tienen 3 drogas diferentes (ácido, dulce o amargo)',
                            porque='Concordancia: el sujeto «3 drogas» es plural («tienen»), y los tres sabores van en singular.'),
                       dict(donde='Ejercicios · drogas, inciso a', dice='Construir el espacio muestra', debe='Construye el espacio muestral',
                            porque='El término es «espacio muestral»; además, la instrucción se escribe en imperativo, igual que en los demás ejercicios.')],
                fuentes=[F_PROG, F_OS + ' Cap. 3 (eventos independientes, regla de la multiplicación, probabilidad condicional, diagramas de Venn y de árbol).', F_ST + ' Capítulo «Compound probability».',
                         'Real Academia Española y Asociación de Academias de la Lengua Española (2010). <i>Ortografía de la lengua española</i>. Espasa (la conjunción «o» sin tilde; espacio entre la cifra y el signo %).',
                         F_AULA + ' Página «Probabilidad». Ejercicios del profesor (hombres y biología, caballos, actividades deportivas, tetraedros, drogas y comité); los datos son de los enunciados.']),

    # =============================== ESTADÍSTICA II ===============================
    'f11': dict(app='fdp', asig=E2, codigo='EST2-U1-T01', archivo='materias/est2/u1-01-variables-aleatorias-discretas-y-sus-distribuciones.html', num='1.1',
                titulo='Variables aleatorias discretas y sus distribuciones de probabilidad', titulo_doc='Variables aleatorias discretas', icono='bi-bar-chart-line-fill',
                lead='Árbol · espacio muestral · variable aleatoria · FDP · acumulada · esperanza · varianza y desviación estándar',
                sub='Del enunciado a la tabla, con fracciones exactas y paso a paso',
                syms=SYM_FDP, secs=['s1', 's3', 's4', 's5', 's6', 's9'], grupo='Este tema (1.1)',
                btns=[lnk('Resolver un problema', 'bi-rocket-takeoff-fill', '#s1', 'btn-info'), lnk('Esperanza', 'bi-bullseye', '#s5'), btn('Manual de teoremas', 'bi-book-half', 'btn-warning fw-bold', 'data-man="fdp"')],
                apr=[(1, [('s1', 'Problema guiado'), ('s3', 'Condiciones de una FDP')]), (2, [('s5', 'Simulador de jugadas')]),
                     (3, [('s5', 'Esperanza'), ('s6', 'Varianza y σ'), ('s9', 'Práctica')])],
                notas=[dict(donde="Cuaderno · p. 5 · Variable aleatoria discreta", dice="Una VAD tiene un número finito de valores.", debe="Una VAD toma un número finito o infinito numerable de valores.", porque="El número de lanzamientos hasta obtener el primer águila (1, 2, 3, …) es discreta y no tiene un último valor."),
                       dict(donde="Cuaderno · p. 6 · Variable continua", dice="Entre 2 y 3 hay valores como 1.9… 1.95… 1.9999999", debe="Entre 2 y 3 hay valores como 2.3, 2.35, 2.351, …", porque="Los valores del texto no están entre 2 y 3, y 1.999… (periódico) es igual a 2: el ejemplo no ilustra la continuidad."),
                       dict(donde="Cuaderno · p. 6 · Función", dice="«…habrá una madre sin hijo»", debe="«…una mujer sin hijos (o con varios) no tiene una única imagen»", porque="Para que la relación sea función cada elemento del dominio debe tener exactamente una imagen."),
                       dict(donde="Cuaderno · p. 12 · Artículos defectuosos", dice="VA(x) = {1, 2, 3}", debe="VA(x) = {0, 1, 2, 3}", porque="El resultado fff (ningún defectuoso) da x = 0."),
                       dict(donde="Cuaderno · p. 13 y 33 · Gráfica de la acumulada", dice="F(x) dibujada con barras", debe="F(x) como función escalonada: segmentos horizontales con ● a la izquierda y ○ a la derecha", porque="F(x) = P(X ≤ x) está definida para todo número real y solo cambia (salta) en los valores de X."),
                       dict(donde="Cuaderno · p. 14 · Fórmulas de S² y S", dice="S² con n − 1 y S con n; índice «i = l»", debe="S² y S con el mismo denominador n − 1 (muestral); índice i = 1. μ se lee «mu».", porque="S es la raíz de S²; no puede cambiar el denominador. La «l» es una errata del 1."),
                       dict(donde="Cuaderno · p. 18 · Producto de dos dados", dice="(2,5) → 15, (2,6) → 18; x = 4: x·p = 8/36; x = 36: p = 2/36, x·p = 72/36", debe="(2,5) → 10, (2,6) → 12; x = 4: x·p = 12/36; x = 36: p = 1/36, x·p = 36/36", porque="Con p(36) = 2/36 las probabilidades suman 37/36. Corregido, μ = 441/36 = 12.25 (ese resultado sí era correcto)."),
                       dict(donde="Cuaderno · p. 19 · Máximo de dos dados", dice="σ² = 2555/1296 = 1.9711", debe="σ² = 2555/1296 ≈ 1.9715", porque="2555 ÷ 1296 = 1.97145…"),
                       dict(donde="Cuaderno · p. 20 · Cuatro ensayos", dice="Suma = (1 − p) = 10", debe="Σ p(x) = (q + p)⁴ = 1 (16 ramas)", porque="La suma de una FDP siempre es 1; las 16 ramas cubren todo el espacio muestral."),
                       dict(donde="Cuaderno · p. 21 · Gráfica del ratón", dice="f(0) dibujada en ≈ 0.55", debe="f(0) = 0.40", porque="La barra no coincide con la tabla de la propia página."),
                       dict(donde="Cuaderno · p. 22 · Constante k", dice="Gráfica con x = 1, 2, 3 y alturas 0.28, 0.06, 0.14", debe="x = 1, 3, 5 con 2/7, 4/7 y 1/7 (k = 1/3.5 = 2/7)", porque="Los valores de x del enunciado son 1, 3 y 5, y las alturas deben sumar 1."),
                       dict(donde="Cuaderno · p. 22 · Gatitos", dice="La acumulada se llama f(x)", debe="F(x)", porque="f(x) es la FDP; la acumulada se escribe con mayúscula."),
                       dict(donde="Cuaderno · p. 23 · Tres monedas", dice="«número de ceros» y luego «caras»; x − μ con signo − para x = 2 y 3; encabezado «x − μ²»; σ = 0.86", debe="Una sola definición de X; x − μ = +1/2 y +3/2; (x − μ)²; σ ≈ 0.866", porque="Con μ = 3/2, x − μ es positivo para x = 2 y 3. √0.75 = 0.8660… Los incisos de la respuesta deben seguir el orden del enunciado."),
                       dict(donde="Cuaderno · p. 24 · Eje de F(x)", dice="8/9, 4/5, 5/7…", debe="1/8, 4/8, 7/8, 1", porque="Son los valores acumulados de la FDP de tres monedas (1/8, 3/8, 3/8, 1/8)."),
                       dict(donde="Cuaderno · p. 25 · Ej. 4.0", dice="σ = 4/9", debe="σ² = 4/9 y σ = 2/3 ≈ 0.6667", porque="4/9 es la varianza; la desviación es su raíz."),
                       dict(donde="Cuaderno · p. 26–29 · Repasos 2, 3 y 4", dice="Repaso 2: σ = 0.7. Repaso 3 usa E(X) = 5/4 sin darlo. Repaso 4: «3 ≤ x 6», «función de probabilidad», P(X = 3) = 0.2", debe="σ ≈ 0.7071; agregar el dato E(X) = 5/4 al enunciado; «3 ≤ x < 6», «función de distribución acumulada», P(X = 3) = 0.4", porque="√0.5 = 0.7071. P(X = 3) es el salto F(3) − F(3⁻) = 0.8 − 0.4 = 0.4."),
                       dict(donde="Cuaderno · p. 30 · Tarea 5", dice="P(X = 1) = (13/25)³; sin σ", debe="Cada rama con un éxito vale (12/25)(13/25)² = 2028/15625; con sus 3 ramas, P(X = 1) = 6084/15625 ≈ 0.3894. μ = 1.44, σ² = 0.7488, σ ≈ 0.8653", porque="Un éxito y dos fracasos: el factor 12/25 aparece una vez en cada rama. Valores calculados con fracciones exactas."),
                       dict(donde="Cuaderno · p. 32 · Ej. 10", dice="σ = √284/16; «Varianza = 1/2 + 4/4 + …»", debe="σ = √284 / 16 ≈ 1.0533 (raíz solo del numerador); ese renglón es E(X²)", porque="σ² = E(X²) − μ²; el renglón citado calcula E(X²), no la varianza."),
                       dict(donde="Cuaderno · p. 34 · Ej. 13 monedero", dice="Árbol incompleto con 4/9; μ = 1278/90 = 14.2", debe="P(7) = 8/90, P(10) = 12/90, P(12) = 10/90, P(15) = 40/90, P(20) = 20/90; μ = 1296/90 = 14.40", porque="Tras sacar una moneda quedan 9: la segunda rama usa 3/9 y deben aparecer todas las ramas. Las probabilidades suman 90/90."),
                       dict(donde="Cuaderno · p. 3 · Índice", dice="«Tema III» dos veces; «Poison»; «para exista»; «VII:5»", debe="«Tema IV»; «Poisson»; «para que exista»; «VII.5»", porque="Erratas del índice."),
                       dict(donde="Cuaderno · p. 35 · Valor esperado", dice="«el valor esperado debe dar 1»", debe="«la suma de las probabilidades debe dar 1»", porque="E(X) puede valer cualquier número; lo que suma 1 son las probabilidades. E(X) = −17000/216 ≈ −78.70 sí es correcto."),
                       dict(donde="Cuaderno · p. 36 · Martingala", dice="Estrategia sin advertencias; pregunta «¿cuánto será tu ganancia?» sin responder", debe="Al ganar solo se recupera la apuesta inicial; requiere capital ilimitado y que no haya límite de mesa", porque="Tras n pérdidas la apuesta es 2ⁿ veces la inicial; una racha larga agota el capital o choca con el límite. Ver el simulador de la página."),
                       dict(donde="Cuaderno · p. 37 · Rifa 16(1)", dice="P(1000) = 1/1000", debe="P(1000) = 1/100", porque="Hay 100 boletos. Los resultados −5, −25 y −500 sí son correctos."),
                       dict(donde="Cuaderno · p. 38 · Ej. 17", dice="«si es menos a 34 es justo»", debe="Es justo solo si paga exactamente $34; si paga menos, el juego favorece al jugador", porque="Un juego justo tiene E = 0."),
                       dict(donde="Cuaderno · p. 38 · Ej. 19 mina de oro", dice="«redituar 20,000»", debe="Si 20,000 es ganancia neta, E = $200; si incluye la inversión, E = 0.1·18,000 − 0.9·2,000 = $0", porque="El enunciado es ambiguo; conviene precisarlo."),
                       dict(donde="Cuaderno · p. 39 · Ej. 20 paraguas", dice="E = $6,220 (−200 con probabilidad 0.4)", debe="E = 0.4·10,500 + 0.6·(−200) = $4,080", porque="Se intercambiaron las probabilidades de lluvia y de no lluvia."),
                       dict(donde="Cuaderno · p. 40 · Ej. 22 y 23", dice="«velódromo» (carrera de autos); tabla «sin anuncio» con 0.5 y 0.5", debe="«autódromo»; sin anuncio recibe $22,000 seguros; con anuncio E = $23,700 > $22,000: conviene anunciarlo", porque="El velódromo es para bicicletas. El enunciado no da probabilidades para el caso sin anuncio."),
                       dict(donde="Cuaderno · p. 43 · Ej. 31 tiro al blanco", dice="2550/60 = 42.50; productos de −20 y −30 positivos", debe="2550/64 ≈ 39.84; productos −540/64 y −270/64", porque="Hay 64 casos equiprobables y las pérdidas se multiplican con signo."),
                       dict(donde="Cuaderno · Tema IV · «Ley de la goma»", dice="«Ley de la goma»", debe="Recurso didáctico: despejar el pago a partir de E(X) = 0", porque="No es un nombre estándar en los libros de probabilidad.")],
                fuentes=[F_PROG, F_OS + ' Cap. 4 (variables aleatorias discretas).', F_ST + ' Capítulo «Probability distributions».', F_AULA + ' Página «Función de distribución de probabilidad».']),

    'f13': dict(app='normal', asig=E2, codigo='EST2-U1-T03', archivo='materias/est2/u1-03-variables-aleatorias-continuas-y-sus-funciones-de-densidad.html', num='1.3',
                titulo='Variables aleatorias continuas y sus funciones de densidad', titulo_doc='Variables aleatorias continuas', icono='bi-bounding-box',
                lead='Modelos de probabilidad continuos · la probabilidad como área bajo la curva',
                sub='Del histograma a la curva de densidad: la probabilidad de un intervalo es un área',
                syms=SYM_NOR, secs=['sU', 's2', 's3'], grupo='Este tema (1.3)', nuevas=[AREA],
                btns=[lnk('Probabilidad como área', 'bi-bounding-box', '#sU', 'btn-info'), btn('Manual', 'bi-book-half', 'btn-warning fw-bold', 'data-man="densidad"')],
                apr=[(7, [('sU', 'P(X = c) = 0'), ('s2', 'Histograma → densidad')]), (8, [('sU', 'Área sobre [a, b]'), ('s3', 'Área total 1')])],
                js='est2-u1-t03.js',
                fuentes=[F_PROG, F_OS + ' Cap. 5 (variables aleatorias continuas; distribución uniforme).', F_OSB + ' Capítulo «Probability distributions».', F_AULA + ' Página «Distribución normal».']),

    'f14': dict(app='normal', asig=E2, codigo='EST2-U1-T04', archivo='materias/est2/u1-04-distribucion-normal.html', num='1.4',
                titulo='Distribución normal', titulo_doc='Distribución normal', icono='bi-activity',
                lead='μ y σ en la campana · regla empírica · normal estándar y tabla Z · estandarización · aplicaciones',
                sub='Calcula probabilidades con la regla empírica, la tabla Z y la estandarización',
                syms=SYM_NOR, secs=['s2', 's3', 's4', 's5', 's6', 's7', 's9'], grupo='Este tema (1.4)',
                btns=[lnk('Calcular probabilidades', 'bi-calculator-fill', '#s5', 'btn-info'), btn('Tabla Z', 'bi-table', 'btn-success fw-bold', 'data-a="tabOpen"'),
                      btn('Manual de teoremas', 'bi-book-half', 'btn-warning fw-bold', 'data-man="normal"')],
                apr=[(9, [('s2', 'Del polígono a la curva')]), (10, [('s3', 'Anatomía de la campana')]), (11, [('s4', 'Regla empírica')]), (12, [('s5', 'Normal estándar y tabla Z')]),
                     (13, [('s6', 'Estandarización'), ('s9', 'Problemas')]), (14, [('s7', 'Misma área, dos gráficas')])],
                fuentes=[F_PROG, F_OS + ' Cap. 6 (la distribución normal).', F_NIST + ' Sección 1.3.6.6.1 (distribución normal).', F_AULA + ' Página «Distribución normal».']),
}

from paginas_est_nuevas import NUEVAS  # noqa: E402  (al final: usa los ayudantes de este módulo)
PAGINAS.update(NUEVAS)
