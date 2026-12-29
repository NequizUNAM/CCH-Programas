# ATENCIÓN (G26, 2026-12-29): este generador no conoce lo que se agregó a mano a las páginas de Estadística
# después del 17 de diciembre (ejercicios.css, ejercicios.js, los *-ej.js y los módulos de los anexos:
# axioma.js, est/anexos.js, est1-anexo-02.js, est2-anexo-03.js). No se corre sin integrar antes esos cambios:
# regenerar los borraría. Después de cualquier generador: php tools/huellas.php. Ver README, «Mantenimiento».
"""Páginas nuevas de Estadística (sin página Aula previa del autor); ver tools/paginas_est.py.

Mismo diseño que las apps del autor (normal.css: hero, barra de control, .sec/.sec-h, .demo, .intro-box, .tbox, kpi, stp,
manual y formulario) con el motor común js/labs/est/motor-est.js. Cada página tiene su JS en js/labs/estN-uX-tYY.js.
"""
from paginas_est_datos import (E1, E2, F_PROG, F_OS, F_ST, F_OSB, F_NIST, F_AULA, F_DAWSON, F_TUKEY,  # noqa: F401
                               btn, lnk, sec, SYM_PROB, SYM_FDP, SYM_NOR)

F_WILD = ('Wild, C. J. y Pfannkuch, M. (1999). Statistical thinking in empirical enquiry. <i>International Statistical Review</i>, 67(3), 223–248 '
          '(ciclo de investigación PPDAC).')
F_GAISE = ('Bargagliotti, A. et al. (2020). <i>Pre-K–12 Guidelines for Assessment and Instruction in Statistics Education II (GAISE II)</i>. '
           'American Statistical Association.')
F_HINKLE = ('Mukaka, M. M. (2012). A guide to appropriate use of Correlation coefficient in medical research. <i>Malawi Medical Journal</i>, 24(3), 69–71. '
            'Tabla 1 «Rule of thumb for interpreting the size of a correlation coefficient», tomada de Hinkle, D. E., Wiersma, W. y Jurs, S. G. (2003). '
            '<i>Applied Statistics for the Behavioral Sciences</i> (5.ª ed.). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3576830/" target="_blank" rel="noopener">pmc.ncbi.nlm.nih.gov</a>.')
F_RDATA = ('R Core Team. Conjuntos de datos del paquete <code>datasets</code> de R: <code>faithful</code> (Härdle, 1991; géiser Old Faithful, '
           'Parque Yellowstone) y <code>mtcars</code> (Henderson y Velleman, 1981; revista <i>Motor Trend</i>, 1974). '
           '<a href="https://vincentarelbundock.github.io/Rdatasets/" target="_blank" rel="noopener">vincentarelbundock.github.io/Rdatasets</a>.')
F_BANXICO = ('Banco de México. Características de las monedas en circulación: moneda de 1 peso, peso 3.95 g. '
             '<a href="https://www.banxico.org.mx/billetes-y-monedas/" target="_blank" rel="noopener">banxico.org.mx</a>.')
F_FORM = ('Nequiz Medina, P. E. <i>Formulario de Estadística</i> (material de clase del autor): definiciones del glosario y de las ramas de la estadística. '
          'Las correcciones están en «Notas de revisión».')
F_TRIOLA = 'Triola, M. F. (2018). <i>Estadística</i> (12.ª ed.). Pearson Educación.'

SYM_EST = [('n', 'left:6%;top:18%;font-size:4.5rem'), ('N', 'left:20%;bottom:6%;font-size:3.4rem;animation-delay:1s'),
           ('x̄', 'right:8%;top:14%;font-size:4rem;animation-delay:2s'), ('p̂', 'right:22%;bottom:8%;font-size:3.2rem;animation-delay:3s')]
SYM_BIV = [('(x, y)', 'left:6%;top:18%;font-size:3.6rem'), ('r', 'left:20%;bottom:6%;font-size:3.4rem;animation-delay:1s'),
           ('▦', 'right:8%;top:14%;font-size:4rem;animation-delay:2s'), ('%', 'right:22%;bottom:8%;font-size:3.2rem;animation-delay:3s')]
SYM_INF = [('H₀', 'left:6%;top:18%;font-size:4.2rem'), ('α', 'left:20%;bottom:6%;font-size:3.4rem;animation-delay:1s'),
           ('x̄ ± E', 'right:8%;top:14%;font-size:3.6rem;animation-delay:2s'), ('z', 'right:22%;bottom:8%;font-size:3.2rem;animation-delay:3s')]


def manual_modal(titulo):
    return ('<div class="modal fade" id="manualModal" tabindex="-1" aria-labelledby="manualTitle" aria-hidden="true"><div class="modal-dialog modal-xl modal-dialog-scrollable"><div class="modal-content">'
            f'<div class="modal-header"><h5 class="modal-title fw-bold" id="manualTitle"><i class="bi bi-book-half me-2 text-warning"></i>Manual: {titulo}</h5>'
            '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button></div>'
            '<div class="modal-body"><div class="row g-3"><div class="col-md-3"><input class="form-control form-control-sm mb-2" id="man-q" placeholder="Buscar concepto…" autocomplete="off" aria-label="Buscar concepto">'
            '<div class="man-nav" id="man-nav"></div></div><div class="col-md-9" id="man-body"></div></div></div></div></div></div>')


TABLA_Z = ('<div class="modal fade" id="tableModal" tabindex="-1" aria-labelledby="tableTitle" aria-hidden="true"><div class="modal-dialog modal-xl modal-dialog-scrollable"><div class="modal-content">'
           '<div class="modal-header"><h5 class="modal-title fw-bold" id="tableTitle"><i class="bi bi-table me-2 text-success"></i>Tabla de la distribución normal estándar</h5>'
           '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button></div>'
           '<div class="modal-body"><div class="row g-3 mb-2 align-items-end"><div class="col-lg-5"><div class="tabs3 mb-0" id="tb-tabs"></div></div>'
           '<div class="col-lg-3"><label class="small fw-bold" for="tb-z">Buscar z</label><input class="form-control form-control-sm" id="tb-z" type="number" step="0.01" min="-3.99" max="3.99" placeholder="p. ej. 1.25" data-in="tbZ"></div>'
           '<div class="col-lg-4"><div id="tb-read" class="tbox m-0"></div></div></div>'
           '<div class="row g-3"><div class="col-lg-9"><div class="tbwrap"><div id="tb-body"></div></div></div><div class="col-lg-3"><div id="tb-mini"></div><div class="small text-muted mt-2" id="tb-how"></div></div></div></div></div></div></div>')


def formulario_sec(g='f', titulo='Formulario'):
    return sec('sF', g, titulo, 'Referencia', '<div class="intro-box"><b><i class="bi bi-journal-richtext text-warning me-1"></i>Todas las fórmulas</b> de la temática, con un ejemplo. Abre la ficha completa en el Manual.</div>'
               '<div class="fcat" id="fm-cat"></div><div class="row g-3" id="fm-grid"></div>')


def armar(p, hero, programa, fuentes):
    """Esqueleto de una página nueva: hero · barra de control (grupos, Tabla Z, Manual, animaciones, secciones) · programa · secciones."""
    z = '<button class="btn btn-sm btn-success rounded-pill fw-bold" data-a="tabOpen" title="Tabla de la distribución normal estándar"><i class="bi bi-table me-1"></i>Tabla Z</button>' if p.get('tablaz') else ''
    man = '<button class="btn btn-sm btn-warning rounded-pill fw-bold manb" data-man="" title="Definiciones, teoremas y fórmulas"><i class="bi bi-book-half me-1"></i>Manual</button>' if p.get('manual', True) else ''
    ctl = ('<div class="ctl" id="ctl"><div class="container"><div class="ctl-row"><div class="grp-bar" id="grp-bar"></div>'
           f'<div class="d-flex gap-2 ms-auto flex-wrap align-items-center">{z}{man}'
           '<label class="pie-sw" title="Activar o desactivar las animaciones" style="margin-left:0"><span class="form-check form-switch m-0 p-0"><input class="form-check-input" type="checkbox" role="switch" id="anim-sw" checked aria-label="Animaciones"></span>'
           '<span><i class="bi bi-stars me-1" style="color:#e8590c"></i>Animaciones</span></label></div></div>'
           '<nav class="sec-nav" id="sec-nav" aria-label="Secciones de la página"></nav></div></div>')
    cuerpo = ''.join(p['secciones'])
    return (f'<main id="contenido">{hero(p, False)}{ctl}<div class="container mt-4 mb-5" id="content">{programa(p)}{cuerpo}</div>'
            f'<div class="container">{fuentes(p)}</div></main>'
            '<button class="to-top" id="to-top" aria-label="Subir"><i class="bi bi-arrow-up"></i></button>'
            + (manual_modal(p['titulo']) if p.get('manual', True) else '') + (TABLA_Z if p.get('tablaz') else ''))


def nueva(**k):
    k.setdefault('cuerpo', armar)
    return k


# ===================================================================================
#  EST I · 1.1 Nociones básicas
# ===================================================================================
N11 = [
    sec('sD', '', 'Estadística descriptiva e inferencial', 'Básico', """
<div class="intro-box"><b><i class="bi bi-diagram-3-fill text-warning me-1"></i>¿Qué es la estadística?</b> Es descrita como la ciencia aplicada de la matemática que, a partir de la selección de una muestra y basándose en la probabilidad, permite realizar descripciones, optimizaciones y predicciones de la población de la cual procede. Se divide en dos grandes ramas: la <b style="color:#1c7ed6">estadística descriptiva</b>, que se estudia en Estadística y Probabilidad I, y la <b style="color:#8B2F4F">estadística inferencial</b>, que se estudia en Estadística y Probabilidad II.</div>
<div class="row g-3 mb-3">
  <div class="col-md-6"><div class="rama" style="--c:#1c7ed6"><div class="rama-h"><span class="rama-b">Estadística I</span><h3>Estadística descriptiva</h3></div><div class="rama-img" id="rm-imgD"></div>
    <p>Se ocupa del aspecto computacional: se encarga de <b>recolectar, ordenar, condensar, analizar y presentar</b> un conjunto de datos.</p><div class="rama-v"><i class="bi bi-question-circle-fill me-1"></i>Responde: ¿cómo son <b>estos</b> datos?</div></div></div>
  <div class="col-md-6"><div class="rama" style="--c:#8B2F4F"><div class="rama-h"><span class="rama-b">Estadística II</span><h3>Estadística inferencial</h3></div><div class="rama-img" id="rm-imgI"></div>
    <p>Sobrepasa el aspecto computacional para entrar a la parte <b>interpretativa</b>: del conjunto que interesa estudiar se selecciona una pequeña parte (la <b>muestra</b>) y, con ayuda de la probabilidad, se <b>infieren conclusiones de toda la población</b>.</p><div class="rama-v"><i class="bi bi-question-circle-fill me-1"></i>Responde: ¿qué podemos decir de <b>toda la población</b>?</div></div></div>
</div>
<div class="demo"><div class="demo-t"><i class="bi bi-map-fill"></i>¿Dónde está cada rama en el programa?</div><div class="row g-3" id="rm-mapa"></div></div>
<div class="demo"><button type="button" class="btn btn-sm btn-outline-primary rounded-pill fw-bold mb-2" data-bs-toggle="collapse" data-bs-target="#rm-quiz-activity" aria-expanded="false" aria-controls="rm-quiz-activity"><i class="bi bi-ui-checks me-1"></i>Actividad: Inténtalo tú mismo <i class="bi bi-chevron-down ms-1" aria-hidden="true"></i></button>
  <div class="collapse" id="rm-quiz-activity"><div class="demo-t"><i class="bi bi-ui-checks"></i>¿Descriptiva o inferencial?</div><div class="row g-2" id="rm-quiz"></div><div class="small fw-bold mt-2" id="rm-score"></div></div></div>""", man='ramas'),
    sec('s1', '', 'Variable, población y muestra', 'Básico', '''
<div class="intro-box"><b><i class="bi bi-people-fill text-warning me-1"></i>¿De quién y de qué hablamos?</b> La <b>población</b> es el conjunto completo de elementos (personas, objetos, eventos) sobre los que se quiere saber algo. Una <b>muestra</b> es una parte de la población que sí se observa. La <b>variable estadística</b> es la característica que se observa en cada elemento y que puede tomar distintos valores; cada elemento observado es una <b>unidad</b>.</div>
<div class="demo"><div class="demo-t"><i class="bi bi-search"></i>Identifica los elementos de cada investigación</div>
  <div class="tabp" id="pm-tabs"></div><div id="pm-sit" class="tbox mb-2"></div>
  <div class="row g-2" id="pm-q"></div><div class="small fw-bold mt-2" id="pm-score"></div></div>''', man='pob'),
    sec('s2', '', 'Variabilidad: la razón de ser de la estadística', 'Básico', '''
<div class="intro-box"><b><i class="bi bi-distribute-horizontal text-warning me-1"></i>Si todos fueran iguales, bastaría observar a uno.</b> Una característica es <b>homogénea</b> cuando sus valores casi no cambian de un elemento a otro y <b>heterogénea</b> cuando cambian mucho. La estadística estudia esa <b>variabilidad</b>: cuánto y cómo cambian los valores.</div>
<div class="demo"><div class="demo-t"><i class="bi bi-sliders"></i>Compara dos características</div>
  <div class="tabp" id="vb-tabs"></div>
  <div class="row g-3"><div class="col-lg-8"><div id="vb-chart"></div></div><div class="col-lg-4"><div id="vb-kpi" class="d-flex flex-wrap gap-1"></div><div id="vb-info" class="tbox mt-2"></div>
  <button class="btn btn-sm btn-outline-dark rounded-pill mt-2" data-a="vbNew"><i class="bi bi-shuffle me-1"></i>Observar otros 30 elementos</button></div></div></div>''', man='var'),
    sec('s3', '', 'Investigación estadística y recolección de datos', 'Básico', '''
<div class="intro-box"><b><i class="bi bi-arrow-repeat text-warning me-1"></i>Una investigación estadística es un ciclo.</b> Empieza con una <b>pregunta</b> que se responde con datos que varían. Los datos se obtienen por <b>levantamiento</b> (se observa o se pregunta sin intervenir: encuestas, censos, registros) o por <b>experimentación</b> (se aplica un tratamiento y se mide su efecto).</div>
<div class="row g-3"><div class="col-lg-6"><div class="viz-card p-2"><div id="ic-ciclo"></div></div><div id="ic-paso" class="tbox mt-2"></div></div>
  <div class="col-lg-6"><div class="demo"><div class="demo-t"><i class="bi bi-ui-checks"></i>¿Levantamiento o experimentación?</div><div class="row g-2" id="ic-quiz"></div><div class="small fw-bold mt-2" id="ic-score"></div></div></div></div>
<div class="demo"><div class="demo-t"><i class="bi bi-play-circle-fill"></i>Mira cada rama en acción con los mismos 20 datos</div><div class="tabp" id="rm-tabs"></div>
  <div class="row g-3"><div class="col-lg-8"><div class="rm-card"><div id="rm-svg"></div></div></div>
  <div class="col-lg-4"><div class="rm-steps" id="rm-steps"></div><div id="rm-paso" class="mt-2" aria-live="polite"></div>
    <div class="d-flex flex-wrap gap-1 mt-2"><button type="button" class="btn btn-sm btn-outline-dark rounded-pill" data-a="rmPrev"><i class="bi bi-chevron-left"></i> Anterior</button><button type="button" class="btn btn-sm btn-dark rounded-pill" data-a="rmNext">Siguiente <i class="bi bi-chevron-right"></i></button><button type="button" class="btn btn-sm btn-outline-primary rounded-pill" data-a="rmPlay"><i class="bi bi-play-fill"></i> Reproducir</button></div></div></div>
  <div class="row g-2 mt-2" id="rm-comp"></div><div class="small text-muted mt-1"><i class="bi bi-info-circle me-1"></i>Datos ilustrativos: horas de sueño de 20 alumnos.</div></div>''', man='ciclo'),
    sec('s4', '', 'Muestreo aleatorio', 'Intermedio', '''
<div class="intro-box"><b><i class="bi bi-grid-3x3-gap-fill text-warning me-1"></i>Una población conocida para experimentar.</b> Los 400 cuadros son los alumnos de un turno (población simulada). Los <b style="color:#e8590c">naranjas</b> llegan en metro. Como aquí conocemos a <i>toda</i> la población, podemos comparar lo que dice una muestra con el valor verdadero.</div>
<div class="demo"><div class="demo-t"><i class="bi bi-hand-index"></i>Elige cómo tomar la muestra</div>
  <div class="row g-3"><div class="col-lg-7"><div id="ma-pob" class="pob" role="img" aria-label="Población de 400 alumnos"></div></div>
  <div class="col-lg-5"><div class="rg">n <input type="range" min="10" max="100" step="5" value="40" data-in="maN" aria-label="Tamaño de muestra"><b id="ma-nv"></b></div>
    <div class="d-flex flex-wrap gap-2 my-2"><button class="btn btn-sm btn-primary rounded-pill fw-bold" data-a="maAzar"><i class="bi bi-shuffle me-1"></i>Muestra aleatoria</button>
      <button class="btn btn-sm btn-outline-danger rounded-pill" data-a="maConv"><i class="bi bi-door-open me-1"></i>A conveniencia (los de la puerta)</button></div>
    <div id="ma-kpi" class="d-flex flex-wrap gap-1"></div><div id="ma-info" class="tbox mt-2"></div><div id="ma-pasos"></div></div></div></div>''', man='mas'),
    sec('s5', '', 'El azar como causa de variabilidad', 'Intermedio', '''
<div class="intro-box"><b><i class="bi bi-dice-5-fill text-warning me-1"></i>Muestras distintas, resultados distintos.</b> Aunque se use el mismo procedimiento aleatorio, cada muestra da una proporción un poco diferente. Esa <b>variabilidad muestral</b> la produce el azar; con muestras más grandes, los resultados se agrupan más cerca del valor de la población.</div>
<div class="demo"><div class="demo-t"><i class="bi bi-collection-fill"></i>Repite el muestreo muchas veces</div>
  <div class="row g-3"><div class="col-lg-4"><div class="rg">n <input type="range" min="10" max="100" step="5" value="20" data-in="azN" aria-label="Tamaño de cada muestra"><b id="az-nv"></b></div>
    <div class="d-flex flex-wrap gap-2 my-2"><button class="btn btn-sm btn-dark rounded-pill" data-a="az1">+1 muestra</button><button class="btn btn-sm btn-outline-dark rounded-pill" data-a="az50">+50 muestras</button><button class="btn btn-sm btn-outline-secondary rounded-pill" data-a="az0">Borrar</button></div>
    <div id="az-kpi" class="d-flex flex-wrap gap-1"></div></div>
  <div class="col-lg-8"><div id="az-chart"></div><div id="az-info" class="tbox mt-2"></div></div></div></div>'''),    sec('sG', '', 'Glosario', 'Referencia', """
<div class="intro-box"><b><i class="bi bi-journal-bookmark-fill text-warning me-1"></i>Glosario del formulario de Estadística.</b> Los términos que se usan en todo el curso, cada uno con una imagen de referencia, su fórmula cuando la tiene, un ejemplo y el enlace a la temática donde se trabaja. Escribe para buscar o filtra por tema.</div>
<div class="gl-bar"><input class="form-control form-control-sm" id="gl-q" placeholder="Buscar término…" autocomplete="off" aria-label="Buscar en el glosario" data-in="glQ"><div class="tabp m-0" id="gl-cat"></div></div>
<div class="small text-muted mb-2" id="gl-n"></div><div class="row g-3" id="gl-grid"></div>"""),
]

NUEVAS = {
    'n11': nueva(asig=E1, codigo='EST1-U1-T01', archivo='materias/est1/u1-01-nociones-basicas.html', num='1.1',
                 titulo='Nociones básicas', titulo_doc='Nociones básicas', icono='bi-people-fill',
                 lead='Estadística descriptiva e inferencial · variable, población y muestra · variabilidad · investigación estadística · muestreo, azar y probabilidad · glosario',
                 sub='Por qué existe la estadística, de dónde salen los datos y por qué una buena muestra se elige al azar',
                 syms=SYM_EST, secciones=N11,
                 btns=[lnk('Empezar', 'bi-rocket-takeoff-fill', '#sD', 'btn-info'), lnk('Muestreo aleatorio', 'bi-grid-3x3-gap-fill', '#s4'), lnk('Glosario', 'bi-journal-bookmark-fill', '#sG'), btn('Manual', 'bi-book-half', 'btn-warning fw-bold', 'data-man=""')],
                 apr=[(1, [('s2', 'Variabilidad')]), (2, [('s1', 'Variable, población y muestra')]), (3, [('s3', 'Levantamiento o experimento')]),
                      (4, [('s3', 'Ciclo de investigación')]), (5, [('s4', 'Muestreo aleatorio')]), (6, [('s4', 'Muestra aleatoria vs. población')]), (7, [('s5', 'El azar y la variabilidad')])],
                 js='est1-u1-t01.js',
                 fuentes=[F_PROG, F_OS + ' Cap. 1 (definiciones de estadística, probabilidad y términos clave; datos, muestreo y variación).',
                          F_WILD, F_GAISE, F_BANXICO, F_AULA, F_FORM],
                 notas=[dict(donde='Glosario · Frecuencia acumulada', dice='Es la frecuencia menor que existe al límite superior real de un intervalo de clase.',
                             debe='Es el número de datos menores que el límite superior real de un intervalo de clase: la frecuencia de ese intervalo más las de todos los anteriores.',
                             porque='La frase original no dice qué se cuenta. La frecuencia acumulada «menor que» cuenta los datos que quedan por debajo de la frontera superior de la clase.'),
                        dict(donde='Glosario · Ojiva', dice='…puede obtenerse uniendo los límites superiores de clase (o límites superiores reales de ciase), a través de segmentos de recta…',
                             debe='…se colocan las frecuencias acumuladas sobre los límites superiores reales de clase y se unen con segmentos de recta…',
                             porque='Lo que se une son los puntos (límite superior real, frecuencia acumulada), no los límites. Con límites reales no quedan huecos entre clases cuando los datos son discretos. «ciase» es errata de «clase».'),
                        dict(donde='Glosario · Estadística inferencial', dice='Esta rama sobre pasa el aspecto computacional… el conjunto de datos que nos interese estudiar, se puede seleccionar una pequeña parte de ella…',
                             debe='Sobrepasa el aspecto computacional… del conjunto de datos que interesa estudiar se selecciona una pequeña parte…',
                             porque='«Sobrepasar» se escribe junto, y en la oración original «de ella» no concuerda con «el conjunto».'),
                        dict(donde='Glosario · Rango', dice='…la diferencia que existe entre el dato mayor al de menor magnitud…', debe='…la diferencia que existe entre el dato mayor y el de menor magnitud…',
                             porque='La construcción correcta es «la diferencia entre A y B».'),
                        dict(donde='Glosario · Reglas para construir una distribución de frecuencia', dice='…para el caso en que el residuo de la división sea cero… Para los casos en que el residuo sea cero y el resultado de la división termine con un decimal o con dos decimales…',
                             debe='Tres pasos numerados con el mismo criterio: si la división es exacta (un entero o un número con uno o dos decimales) se toma el cociente; si tiene más decimales, se trabaja con un decimal aumentando en una unidad el primer decimal.',
                             porque='El párrafo original repite «residuo cero» en los dos casos y es difícil de seguir; el criterio no cambia.'),
                        dict(donde='Glosario · Erratas', dice='«nombré dé tamaño dé clase» · «trabajaremos con uh decimal» · «el tamaño de clase de determina» · «Sí las frecuencias se sustituyen» · «la frecuencia acumulada divida por el total» · «sumando el límite superior… a el límite inferior»',
                             debe='«nombre de tamaño de clase» · «un decimal» · «se determina» · «Si las frecuencias se sustituyen» · «dividida entre el total» · «sumando el límite superior… y el límite inferior»',
                             porque='Erratas de acentuación y de tecleo; el «si» condicional no lleva acento.')]),
}


# ===================================================================================
#  EST I · 2.1 Correlación entre dos variables estadísticas
# ===================================================================================
N21 = [
    sec('s1', '', 'Datos bivariados', 'Básico', """
<div class="intro-box"><b><i class="bi bi-table text-warning me-1"></i>Dos características en cada elemento.</b> Los <b>datos bivariados</b> se obtienen al observar <b>dos variables en cada elemento</b> de la población o muestra; se registran como parejas $(x, y)$ en una tabla con una fila por elemento.</div>
<div class="demo"><div class="demo-t"><i class="bi bi-database-fill"></i>Elige un conjunto de datos reales y edítalo</div><div class="tabp" id="bv-tabs"></div>
  <div class="row g-3"><div class="col-lg-5"><div id="bv-desc" class="tbox"></div><div id="bv-tipos" class="dec mt-2"></div><div id="bv-kpi" class="d-flex flex-wrap gap-1 mt-2"></div>
    <div class="d-flex flex-wrap gap-1 mt-3"><button type="button" class="btn btn-sm btn-outline-primary" data-a="bvAdd"><i class="bi bi-plus-lg me-1"></i>Agregar fila</button><button type="button" class="btn btn-sm btn-outline-secondary" data-a="bvPegT"><i class="bi bi-clipboard me-1"></i>Pegar datos</button><button type="button" class="btn btn-sm btn-outline-danger" data-a="bvRes"><i class="bi bi-arrow-counterclockwise me-1"></i>Restaurar originales</button></div>
    <div id="bv-peg" class="mt-2" hidden><label class="small fw-bold mb-1" for="bv-txt">Pega tus datos (reemplazan a los de la tabla)</label><textarea class="form-control form-control-sm font-monospace" rows="5" id="bv-txt"></textarea><div class="d-flex flex-wrap align-items-center gap-2 mt-1"><button type="button" class="btn btn-sm btn-primary" data-a="bvPeg"><i class="bi bi-check2 me-1"></i>Usar estos datos</button><span class="small" id="bv-pmsg"></span></div></div>
    <div class="small mt-2" id="bv-save" aria-live="polite"></div></div>
  <div class="col-lg-7"><div class="ed-wrap rounded-3 border" id="bv-wrap"><table class="table table-sm mb-0 freq-table est-ft ed-tbl" id="bv-tbl"></table></div><div class="small text-muted mt-1" id="bv-n"></div></div></div></div>""", man='biv'),
    sec('s2', '', 'Covariación según el tipo de variables', 'Básico', """
<div class="intro-box"><b><i class="bi bi-diagram-2-fill text-warning me-1"></i>¿Cambia una cuando cambia la otra?</b> Dos variables <b>covarían</b> (están relacionadas) si al cambiar los valores de una, los de la otra tienden a cambiar de forma sistemática. La gráfica adecuada depende del tipo de variables.</div>
<div class="demo"><div class="demo-t"><i class="bi bi-graph-up"></i>Observa la relación</div><div class="tabp" id="cv-tabs"></div>
  <div class="row g-3"><div class="col-lg-8"><div id="cv-chart"></div></div><div class="col-lg-4"><div id="cv-kpi" class="d-flex flex-wrap gap-1"></div><div id="cv-info" class="tbox mt-2"></div></div></div></div>""", man='cov'),
    sec('s3', '', 'Forma, sentido e intensidad', 'Intermedio', """
<div class="intro-box"><b><i class="bi bi-sliders text-warning me-1"></i>Cómo describir una nube de puntos.</b> Observa el <b>sentido</b> (directa o positiva: crecen juntas; inversa o negativa: una crece y la otra decrece), la <b>forma</b> (lineal o curva) y la <b>intensidad</b> (qué tan cerca están los puntos de una recta). El coeficiente de Pearson $r$ resume sentido e intensidad con un número entre $-1$ y $1$; en la temática 2.3 aprenderás a calcularlo.</div>
<div class="demo nu-demo"><div class="demo-t"><i class="bi bi-magic"></i>Elige un tipo de correlación y observa la nube</div>
  <div class="nu-conc" id="nu-conc" role="group" aria-label="Tipos de correlación"></div>
  <div class="row g-3 mt-1"><div class="col-lg-5 nu-side">
    <div class="nu-ctl"><div class="nu-ctl-t"><i class="bi bi-arrow-left-right me-1"></i>Aumenta o disminuye la relación poco a poco</div>
      <div class="rg nu-rg"><button type="button" class="nu-step" data-a="nuStep" data-v="-5" aria-label="Disminuir la relación 0.05"><i class="bi bi-dash-lg"></i></button><span class="visually-hidden">Relación</span><input type="range" min="-100" max="100" step="5" value="70" data-in="nuR" aria-label="Intensidad y sentido de la relación (ρ)"><button type="button" class="nu-step" data-a="nuStep" data-v="5" aria-label="Aumentar la relación 0.05"><i class="bi bi-plus-lg"></i></button><b id="nu-rv"></b></div>
      <div class="rg">Puntos <input type="range" min="10" max="150" step="10" value="50" data-in="nuN" aria-label="Número de puntos"><b id="nu-nv"></b></div>
      <div class="nu-forma"><span class="small fw-bold">Forma:</span><div class="nu-seg" id="nu-forma" role="group" aria-label="Forma de la relación"></div></div>
      <div class="d-flex flex-wrap gap-2 mt-2"><button type="button" class="btn btn-sm btn-outline-dark rounded-pill" data-a="nuNew"><i class="bi bi-shuffle me-1"></i>Otra muestra</button><button type="button" class="btn btn-sm btn-dark rounded-pill" data-a="nuPlay" id="nu-play"><i class="bi bi-play-fill me-1"></i>Recorrer de −1 a 1</button></div>
    </div>
    <div class="nu-scale" id="nu-scale" aria-hidden="true"></div>
    <div id="nu-info" class="tbox nu-info" aria-live="polite"></div></div>
  <div class="col-lg-7"><div class="nu-card"><div id="nu-chart"></div></div></div></div>
  <div class="nu-ficha" id="nu-ficha"></div></div>""", man='int'),
    sec('s4', '', '¿Hay relación? ¿Es causa?', 'Intermedio', """
<div class="intro-box"><b><i class="bi bi-exclamation-diamond-fill text-warning me-1"></i>Relación no es causalidad.</b> Que dos variables covaríen no prueba que una cause a la otra: puede haber una <b>tercera variable</b> que influya en ambas (en verano aumentan las ventas de helado y también los accidentes en albercas, porque hace calor).</div>
<div class="demo"><div class="demo-t"><i class="bi bi-ui-checks"></i>¿Qué relación esperarías?</div><div class="row g-2" id="hr-quiz"></div><div class="small fw-bold mt-2" id="hr-score"></div></div>"""),
]

# ===================================================================================
#  EST I · 2.2 Relación entre dos variables cualitativas
# ===================================================================================
N22 = [
    sec('s1', '', 'Tabla de contingencia', 'Básico', """
<div class="intro-box"><b><i class="bi bi-grid-3x3 text-warning me-1"></i>Cruzar dos variables cualitativas.</b> Una <b>tabla de contingencia</b> cuenta cuántos elementos tienen cada combinación de categorías: las filas son las categorías de una variable y las columnas las de la otra. Los <b>totales</b> de filas y columnas son las distribuciones de cada variable por separado (marginales).</div>
<div class="demo"><div class="demo-t"><i class="bi bi-life-preserver"></i>Pasajeros y tripulación del Titanic (1912)</div>
  <div class="tabp" id="ct-tabs"></div>
  <div class="d-flex flex-wrap gap-2 align-items-center mb-2"><span class="small fw-bold">Mostrar:</span><div class="tabs3 mb-0" id="ct-modo"></div><button class="btn btn-sm btn-outline-dark rounded-pill" data-a="ctAnim"><i class="bi bi-play-fill me-1"></i>Animar tabla</button></div>
  <div class="row g-3"><div class="col-lg-7"><div class="table-responsive"><table class="ctg" id="ct-tbl"></table></div><div class="small text-muted mt-1" id="ct-src"></div></div>
  <div class="col-lg-5" id="ct-pasos"></div></div></div>""", man='ctg'),
    sec('s2', '', 'Barras múltiples y barras con subdivisiones', 'Básico', """
<div class="intro-box"><b><i class="bi bi-bar-chart-line-fill text-warning me-1"></i>Dos formas de dibujar la tabla.</b> En las <b>barras múltiples</b> (agrupadas) cada grupo de la variable fila tiene una barra por categoría de la otra variable. En las <b>barras con subdivisiones</b> (apiladas al 100 %) cada barra es un grupo y se divide según sus porcentajes: así se comparan grupos de distinto tamaño.</div>
<div class="demo"><div class="demo-t"><i class="bi bi-bar-chart-steps"></i>Cambia el tipo de gráfica</div><div class="tabs3" id="gr-modo"></div>
  <div class="row g-3"><div class="col-lg-8"><div id="gr-chart"></div></div><div class="col-lg-4"><div id="gr-info" class="tbox"></div></div></div></div>"""),
    sec('s3', '', '¿Están relacionadas? Comparar porcentajes', 'Intermedio', """
<div class="intro-box"><b><i class="bi bi-percent text-warning me-1"></i>La clave: porcentajes dentro de cada grupo.</b> Si las variables <b>no</b> estuvieran relacionadas, el porcentaje de cada categoría sería parecido en todos los grupos e igual al porcentaje general. Si los porcentajes por grupo difieren mucho, hay <b>asociación</b>.</div>
<div class="demo"><div class="demo-t"><i class="bi bi-arrows-angle-contract"></i>Lo observado contra «si no hubiera relación»</div>
  <div class="row g-3"><div class="col-lg-7"><div id="as-chart"></div></div><div class="col-lg-5"><div id="as-info"></div></div></div></div>"""),
    sec('s4', '', 'Inferencias informales', 'Intermedio', """
<div class="intro-box"><b><i class="bi bi-chat-square-text-fill text-warning me-1"></i>¿Qué se puede concluir?</b> Decide si cada afirmación está respaldada por la tabla, si no lo está o si debe hacerse con reservas (por ejemplo, porque confunde asociación con causa o porque generaliza más allá de los datos).</div>
<div class="row g-2" id="if-items"></div>"""),
    sec('s5', '', 'Tu propia tabla', 'Intermedio', """
<div class="intro-box"><b><i class="bi bi-pencil-square text-warning me-1"></i>Investiga en tu grupo.</b> Escribe las frecuencias de una encuesta de dos variables cualitativas (por ejemplo, turno y si trabaja). La tabla, los porcentajes y la gráfica se recalculan.</div>
<div class="demo"><div class="row g-3"><div class="col-lg-6"><div id="tu-ed"></div><div class="small text-muted mt-1">Se guarda en este navegador.</div></div><div class="col-lg-6"><div id="tu-chart"></div><div id="tu-info" class="tbox mt-2"></div></div></div></div>"""),
]

NUEVAS.update({
    'n21': nueva(asig=E1, codigo='EST1-U2-T01', archivo='materias/est1/u2-01-correlacion-entre-dos-variables-estadisticas.html', num='2.1',
                 titulo='Correlación entre dos variables estadísticas', titulo_doc='Correlación entre dos variables', icono='bi-diagram-2-fill',
                 lead='Datos bivariados · ejemplos de covariación de variables de diversos tipos',
                 sub='Observa dos características en cada elemento y descubre si cambian juntas: con datos reales del géiser Old Faithful, de 32 automóviles y del Titanic',
                 syms=SYM_BIV, secciones=N21,
                 btns=[lnk('Empezar', 'bi-rocket-takeoff-fill', '#s1', 'btn-info'), lnk('Construir nubes', 'bi-magic', '#s3'), btn('Manual', 'bi-book-half', 'btn-warning fw-bold', 'data-man=""')],
                 apr=[(1, [('s1', 'Datos bivariados')]), (2, [('s2', 'Covariación por tipo'), ('s3', 'Sentido e intensidad'), ('s4', '¿Hay relación?')])],
                 js='est1-u2-t01.js',
                 fuentes=[F_PROG, F_RDATA, F_DAWSON, F_OS + ' Cap. 12 (regresión lineal y correlación; 12.3, «El coeficiente de correlación r»: rango de −1 a 1, r = ±1 correlación perfecta, r = 0 sin correlación lineal).', F_ST + ' Capítulo «Regression analysis».', F_HINKLE, F_AULA + ' Página «Correlación lineal».']),
    'n22': nueva(asig=E1, codigo='EST1-U2-T02', archivo='materias/est1/u2-02-relacion-entre-dos-variables-cualitativas.html', num='2.2',
                 titulo='Relación entre dos variables cualitativas', titulo_doc='Relación entre dos variables cualitativas', icono='bi-grid-3x3',
                 lead='Tablas de contingencia y su interpretación · gráficos y su interpretación',
                 sub='¿Sobrevivir al Titanic dependió de la clase en que se viajaba? Tablas, porcentajes por grupo, barras múltiples y apiladas',
                 syms=SYM_BIV, secciones=N22,
                 btns=[lnk('Tabla de contingencia', 'bi-grid-3x3', '#s1', 'btn-info'), lnk('Gráficas', 'bi-bar-chart-line-fill', '#s2'), btn('Manual', 'bi-book-half', 'btn-warning fw-bold', 'data-man=""')],
                 apr=[(3, [('s1', 'Tabla de contingencia'), ('s2', 'Barras múltiples y apiladas'), ('s5', 'Tu tabla')]), (4, [('s3', 'Comparar porcentajes')]), (5, [('s4', 'Inferencias informales')])],
                 js='est1-u2-t02.js',
                 fuentes=[F_PROG, F_DAWSON, F_OS + ' Cap. 3 (tablas de contingencia) y Cap. 11 (prueba de independencia).', F_GAISE]),
})


GR_BIN = [['b', 'Básico', '#2f9e44', 'bi-1-circle-fill'], ['m', 'El modelo', '#1c7ed6', 'bi-diagram-3-fill'], ['a', 'Aplicaciones', '#e8590c', 'bi-trophy-fill'], ['f', 'Formulario', '#c2255c', 'bi-journal-richtext'], ['all', 'Todo', '#0f172a', 'bi-grid-fill']]

# ===================================================================================
#  EST II · 1.2 Distribución binomial
# ===================================================================================
F12 = [
    sec('s1', 'b', 'Experimento de Bernoulli', 'Básico', """
<div class="intro-box"><b><i class="bi bi-toggle-on text-warning me-1"></i>Solo dos resultados.</b> Un <b>experimento de Bernoulli</b> tiene exactamente dos resultados: <b>éxito</b> (É), con probabilidad $p$, y <b>fracaso</b> (F), con probabilidad $q = 1 - p$. «Éxito» es simplemente el resultado que nos interesa contar, no necesariamente algo bueno.</div>
<div class="demo"><div class="demo-t"><i class="bi bi-coin"></i>La variable de Bernoulli: X = 1 si hay éxito, X = 0 si no</div>
  <div class="row g-3"><div class="col-lg-5"><div class="rg">p <input type="range" min="1" max="99" value="30" data-in="beP" aria-label="Probabilidad de éxito"><b id="be-pv"></b></div>
  <button class="btn btn-sm btn-dark rounded-pill mt-2" data-a="beGo"><i class="bi bi-play-fill me-1"></i>Hacer 20 ensayos</button><div id="be-fichas" class="mt-2"></div></div>
  <div class="col-lg-7"><div id="be-chart"></div><div id="be-pasos"></div></div></div></div>""", man='bern'),
    sec('s2', 'b', 'Las cuatro condiciones de un proceso binomial', 'Básico', """
<div class="intro-box"><b><i class="bi bi-list-check text-warning me-1"></i>¿Cuándo usar la binomial?</b> La variable $X$ = número de éxitos en $n$ ensayos es <b>binomial</b> si: <b>1)</b> hay un número fijo $n$ de ensayos; <b>2)</b> cada ensayo tiene solo dos resultados (éxito o fracaso); <b>3)</b> la probabilidad de éxito $p$ es la misma en cada ensayo; <b>4)</b> los ensayos son independientes.</div>
<div class="demo"><div class="demo-t"><i class="bi bi-ui-checks"></i>¿Es binomial? Si no, ¿qué condición falla?</div><div class="row g-2" id="bc-quiz"></div><div class="small fw-bold mt-2" id="bc-score"></div></div>""", man='cond'),
    sec('s3', 'm', 'Del árbol a la fórmula', 'Intermedio', """
<div class="intro-box"><b><i class="bi bi-diagram-3-fill text-warning me-1"></i>¿De dónde sale la fórmula?</b> Cada rama con exactamente $x$ éxitos tiene probabilidad $p^x q^{n-x}$, y hay $\\binom{n}{x}$ ramas así (las formas de acomodar $x$ éxitos en $n$ lugares). Sumándolas: $P(X = x) = \\binom{n}{x} p^x q^{n-x}$.</div>
<div class="demo"><div class="demo-t"><i class="bi bi-bezier2"></i>Elige n y el número de éxitos</div>
  <div class="d-flex flex-wrap gap-3 mb-2"><div class="rg">n <input type="range" min="1" max="4" value="3" data-in="arN" aria-label="Número de ensayos"><b id="ar-nv"></b></div><div class="rg">x <input type="range" min="0" max="3" value="2" data-in="arX" aria-label="Número de éxitos"><b id="ar-xv"></b></div><div class="rg">p <input type="range" min="5" max="95" step="5" value="40" data-in="arP" aria-label="Probabilidad de éxito"><b id="ar-pv"></b></div></div>
  <div class="row g-3"><div class="col-lg-7"><div id="ar-tree" class="viz-card"></div></div><div class="col-lg-5"><div id="ar-pasos"></div></div></div></div>""", man='bin'),
    sec('s4', 'm', 'La forma de la distribución según n y p', 'Intermedio', """
<div class="intro-box"><b><i class="bi bi-bar-chart-fill text-warning me-1"></i>Mueve n y p.</b> Con $p = 0.5$ la distribución es simétrica; con $p &lt; 0.5$ se carga a la izquierda (cola a la derecha) y con $p &gt; 0.5$ al revés. Al crecer $n$ se vuelve cada vez más simétrica y acampanada. Siempre está centrada en $\\mu = np$.</div>
<div class="demo"><div class="demo-t"><i class="bi bi-sliders"></i>Explorador de la binomial</div>
  <div class="d-flex flex-wrap gap-3 mb-2"><div class="rg">n <input type="range" min="1" max="60" value="10" data-in="fbN" aria-label="n"><b id="fb-nv"></b></div><div class="rg">p <input type="range" min="1" max="99" value="30" data-in="fbP" aria-label="p"><b id="fb-pv"></b></div></div>
  <div class="row g-3"><div class="col-lg-8"><div id="fb-chart"></div></div><div class="col-lg-4"><div id="fb-kpi" class="d-flex flex-wrap gap-1"></div><div id="fb-info" class="tbox mt-2"></div></div></div></div>""", man='forma'),
    sec('s5', 'm', 'Simulador: frecuencias contra el modelo', 'Intermedio', """
<div class="intro-box"><b><i class="bi bi-cpu-fill text-warning me-1"></i>Distribución aproximada frecuencialmente.</b> Repite muchas veces el proceso de $n$ ensayos y cuenta los éxitos de cada repetición. Las frecuencias relativas se acercan a las probabilidades del modelo binomial.</div>
<div class="demo"><div class="demo-t"><i class="bi bi-arrow-repeat"></i>Simula</div>
  <div class="d-flex flex-wrap gap-3 mb-2 align-items-center"><div class="rg">n <input type="range" min="2" max="30" value="8" data-in="siN" aria-label="n"><b id="si-nv"></b></div><div class="rg">p <input type="range" min="5" max="95" step="5" value="50" data-in="siP" aria-label="p"><b id="si-pv"></b></div>
    <button class="btn btn-sm btn-dark rounded-pill" data-a="si1">+10 repeticiones</button><button class="btn btn-sm btn-outline-dark rounded-pill" data-a="si2">+500</button><button class="btn btn-sm btn-outline-secondary rounded-pill" data-a="si0">Borrar</button></div>
  <div class="row g-3"><div class="col-lg-8"><div id="si-chart"></div></div><div class="col-lg-4"><div id="si-kpi" class="d-flex flex-wrap gap-1"></div><div id="si-info" class="tbox mt-2"></div></div></div></div>"""),
    sec('s6', 'a', 'Calculadora binomial paso a paso', 'Avanzado', """
<div class="intro-box"><b><i class="bi bi-calculator-fill text-warning me-1"></i>Plantea, sustituye y responde.</b> Elige $n$, $p$ y el tipo de pregunta: «exactamente», «a lo más», «al menos» o «entre». La gráfica pinta en rojo las barras que se suman.</div>
<div class="demo"><div class="row g-3"><div class="col-lg-4">
  <div class="row g-2"><div class="col-6"><label class="small fw-bold" for="bk-n">n</label><input class="form-control form-control-sm" id="bk-n" type="number" min="1" max="100" value="10" data-in="bkI"></div>
  <div class="col-6"><label class="small fw-bold" for="bk-p">p</label><input class="form-control form-control-sm" id="bk-p" type="number" min="0.01" max="0.99" step="0.01" value="0.25" data-in="bkI"></div>
  <div class="col-12"><label class="small fw-bold" for="bk-t">Pregunta</label><select class="form-select form-select-sm" id="bk-t" data-in="bkI"><option value="eq">P(X = a) exactamente</option><option value="le">P(X ≤ a) a lo más</option><option value="ge" selected>P(X ≥ a) al menos</option><option value="bt">P(a ≤ X ≤ b) entre</option></select></div>
  <div class="col-6"><label class="small fw-bold" for="bk-a">a</label><input class="form-control form-control-sm" id="bk-a" type="number" min="0" value="6" data-in="bkI"></div>
  <div class="col-6"><label class="small fw-bold" for="bk-b">b</label><input class="form-control form-control-sm" id="bk-b" type="number" min="0" value="8" data-in="bkI"></div></div>
  <div class="small text-muted mt-2" id="bk-ctx"></div></div>
  <div class="col-lg-8"><div id="bk-chart"></div><div id="bk-pasos"></div></div></div></div>"""),
    sec('s7', 'a', 'Problemas de aplicación', 'Avanzado', """
<div class="intro-box"><b><i class="bi bi-journal-check text-warning me-1"></i>Resuelve y revisa.</b> Cada problema tiene sus incisos. Abre el paso a paso solo después de intentarlo. Las situaciones son ilustrativas.</div>
<div class="row g-3" id="bp-list"></div>""", man='bin'),
    formulario_sec(),
]

NUEVAS.update({
    'f12': nueva(asig=E2, codigo='EST2-U1-T02', archivo='materias/est2/u1-02-distribucion-binomial.html', num='1.2',
                 titulo='Distribución binomial', titulo_doc='Distribución binomial', icono='bi-diagram-3-fill',
                 lead='Experimentos Bernoulli y binomial · función de distribución binomial, esperanza y desviación estándar · aplicaciones',
                 sub='Del ensayo de Bernoulli al modelo binomial: árbol, combinaciones, forma según n y p, simulación y problemas paso a paso',
                 syms=[('É F', 'left:6%;top:18%;font-size:4rem'), ('C(n,x)', 'left:20%;bottom:6%;font-size:3.2rem;animation-delay:1s'), ('np', 'right:8%;top:14%;font-size:4rem;animation-delay:2s'), ('√npq', 'right:22%;bottom:8%;font-size:3.2rem;animation-delay:3s')],
                 secciones=F12, grupos=GR_BIN,
                 btns=[lnk('Empezar', 'bi-rocket-takeoff-fill', '#s1', 'btn-info'), lnk('Calculadora', 'bi-calculator-fill', '#s6'), btn('Manual', 'bi-book-half', 'btn-warning fw-bold', 'data-man=""'), lnk('Formulario', 'bi-journal-richtext', '#sF')],
                 apr=[(4, [('s1', 'Bernoulli'), ('s2', 'Las cuatro condiciones')]), (5, [('s3', 'Del árbol a la fórmula'), ('s4', 'Forma según n y p'), ('s5', 'Simulador')]), (6, [('s6', 'Calculadora'), ('s7', 'Problemas')])],
                 js='est2-u1-t02.js',
                 notas=[dict(donde="Cuaderno · p. 44 · Jerarquía de operaciones", dice="PEMDAS: «Potencias (entero), Radicales (fracciones)…»", debe="PEMDAS: Paréntesis, Exponentes (potencias y raíces), Multiplicación y División, Adición y Sustracción", porque="Es la regla usual de jerarquía; las raíces son exponentes fraccionarios y van en el mismo nivel."),
                        dict(donde="Cuaderno · p. 44 · Propiedad distributiva", dice="a(b + c) = ab + bc; ab + bc = a(b + c)", debe="a(b + c) = ab + ac; ab + bc = b(a + c)", porque="Se multiplica a por cada sumando; en ab + bc el factor común es b."),
                        dict(donde="Cuaderno · p. 44 · Propiedad conmutativa", dice="«el orden de los sumandos no altera el producto»", debe="«el orden de los sumandos no altera la suma»", porque="Con sumandos el resultado es una suma."),
                        dict(donde="Cuaderno · p. 45 · Binomio al cuadrado", dice="(3 − b)² = 9 − 6b − b²; (−x + 7)² = −x² − 14x − 49; (a + 5)(a + 5): «términos semejantes»", debe="(3 − b)² = 9 − 6b + b²; (−x + 7)² = x² − 14x + 49; (a + 5)(a + 5) es un binomio al cuadrado (producto notable)", porque="Un cuadrado nunca es negativo: (−b)² = b² y (−x)² = x²; 2·(−x)·7 = −14x."),
                        dict(donde="Cuaderno · p. 45 · Experimento binomial", dice="Sin la condición de independencia; «le número»; «el mismo» (probabilidad)", debe="Agregar: los ensayos son independientes; «el número»; «la misma»", porque="La independencia es una de las cuatro condiciones del modelo binomial."),
                        dict(donde="Cuaderno · p. 46 · Bernoulli (n = 1)", dice="«σ² = p = p²»; se usa «o» por σ", debe="σ² = p − p² = p(1 − p) = pq; símbolo σ", porque="σ² = E(X²) − μ² = p − p²."),
                        dict(donde="Cuaderno · p. 47 · Fórmula binomial", dice="(xⁿ)", debe="Coeficiente binomial (n sobre x) = nCx = n! / (x!(n − x)!)", porque="xⁿ es una potencia; lo que cuenta los acomodos es el coeficiente binomial."),
                        dict(donde="Cuaderno · p. 48 · 15C14", dice="Denominador 14!·1! = 1,307,674,368,000", debe="14!·1! = 87,178,291,200; conviene simplificar 15!/14! = 15", porque="1,307,674,368,000 es 15!. El resultado 15 sí es correcto."),
                        dict(donde="Cuaderno · p. 49 · Moneda 5 veces", dice="(0.5)⁵ = 0.0312; b(1) = 0.15625; faltan b) y c)", debe="(0.5)⁵ = 0.03125 ≈ 0.0313; b(1) ≈ 0.1563; b) μ = np = 2.5; c) σ = √1.25 ≈ 1.118", porque="0.03125 se redondea hacia arriba a 4 decimales."),
                        dict(donde="Cuaderno · p. 50 · Binomial con p = 0.15 y n = 250", dice="b(2; 7, 0.15) = 0.20965; μ = 212.5 personas", debe="b(2; 7, 0.15) ≈ 0.2097; μ = 250 · 0.85 = 212.5 (alrededor de 212 o 213 personas)", porque="Redondeo a 4 decimales; la esperanza puede no ser un número entero de personas."),
                        dict(donde="Cuaderno · p. 52 · Facturas", dice="«pagadas con rechazo»; incisos a), c), b)", debe="«pagadas con retraso»; incisos a), b), c) (también en el ejercicio 15)", porque="Errata y orden de los incisos."),
                        dict(donde="Cuaderno · p. 52 · Ej. 12 urna de 10,000 canicas", dice="Se aplica la binomial sin comentario", debe="Indicar que la binomial es una aproximación válida porque la muestra es muy pequeña frente a la población", porque="Sin reemplazo los ensayos no son estrictamente independientes (el modelo exacto es el hipergeométrico)."),
                        dict(donde="Cuaderno · Tema V · Fuentes", dice="Videos y páginas genéricas", debe="Programa de Estudio CCH 2024; Illowsky y Dean, <i>Introducción a la estadística</i> (OpenStax), cap. 4; Walpole et al., <i>Probabilidad y estadística para ingeniería y ciencias</i>", porque="Fuentes verificables y estables.")],
                 fuentes=[F_PROG, F_OS + ' Cap. 4 (variables aleatorias discretas; distribución binomial).', F_ST + ' Capítulo «Probability distributions».', F_NIST + ' Sección 1.3.6.6.18 (distribución binomial).', F_AULA + ' Página «Función de distribución de probabilidad».']),
})


# ===================================================================================
#  EST II · 2.1 Población y muestra
# ===================================================================================
F21 = [
    sec('s1', 'b', 'Parámetros y estadísticos', 'Básico', """
<div class="intro-box"><b><i class="bi bi-arrows-angle-contract text-warning me-1"></i>Lo que queremos saber y lo que podemos calcular.</b> Un <b>parámetro</b> es una medida de la <b>población</b> (media $\\mu$, desviación $\\sigma$, proporción $p$): es fijo pero casi siempre desconocido. Un <b>estadístico</b> es la medida correspondiente calculada en una <b>muestra</b> ($\\bar{x}$, $s$, $\\hat{p}$): se conoce, pero cambia de una muestra a otra. Usado para aproximar un parámetro, el estadístico se llama <b>estimador</b>.</div>
<div class="row g-3"><div class="col-lg-5"><div class="table-responsive rounded-3 border"><table class="table table-sm mb-0 freq-table"><thead><tr><th>Medida</th><th>Parámetro (población)</th><th>Estadístico (muestra)</th></tr></thead>
  <tbody><tr><td>Tamaño</td><td>$N$</td><td>$n$</td></tr><tr><td>Media</td><td>$\\mu$</td><td>$\\bar{x}$</td></tr><tr><td>Desviación estándar</td><td>$\\sigma$</td><td>$s$</td></tr><tr><td>Proporción</td><td>$p$</td><td>$\\hat{p}$</td></tr></tbody></table></div></div>
  <div class="col-lg-7"><div class="demo"><div class="demo-t"><i class="bi bi-ui-checks"></i>¿Parámetro o estadístico?</div><div class="row g-2" id="pe-quiz"></div><div class="small fw-bold mt-2" id="pe-score"></div></div></div></div>""", man='par'),
    sec('s2', 'm', 'Muestreo aleatorio simple y variabilidad muestral', 'Intermedio', """
<div class="intro-box"><b><i class="bi bi-shuffle text-warning me-1"></i>Cada muestra da un valor distinto del estimador.</b> Elige una población con distribución conocida, toma muestras aleatorias simples de tamaño $n$ y calcula en cada una la media $\\bar{x}$ y la proporción $\\hat{p}$. Como dependen de qué elementos salieron al azar, <b>los estimadores son variables aleatorias</b>.</div>
<div class="demo"><div class="demo-t"><i class="bi bi-collection"></i>Toma muestras</div><div class="tabp" id="mu-tabs"></div>
  <div class="row g-3"><div class="col-lg-5"><div id="mu-pob" class="tbox"></div><div class="rg mt-2">n <input type="range" min="2" max="10" value="4" data-in="muN" aria-label="Tamaño de muestra"><b id="mu-nv"></b></div>
    <div class="d-flex flex-wrap gap-2 mt-2"><button class="btn btn-sm btn-dark rounded-pill" data-a="mu1"><i class="bi bi-plus-lg me-1"></i>Tomar una muestra</button><button class="btn btn-sm btn-outline-dark rounded-pill" data-a="mu10">+10 muestras</button><button class="btn btn-sm btn-outline-secondary rounded-pill" data-a="mu0">Borrar</button></div>
    <div id="mu-kpi" class="d-flex flex-wrap gap-1 mt-2"></div></div>
  <div class="col-lg-7"><div class="table-responsive rounded-3 border" style="max-height:330px"><table class="table table-sm mb-0 freq-table" id="mu-tbl"></table></div><div id="mu-info" class="tbox mt-2"></div></div></div></div>""", man='mas'),
    sec('s3', 'd', 'La distribución de un estimador: un ejemplo completo', 'Avanzado', """
<div class="intro-box"><b><i class="bi bi-list-ol text-warning me-1"></i>Todas las muestras posibles.</b> Con una población pequeña se pueden escribir <b>todas</b> las muestras de tamaño $n$, calcular $\\bar{x}$ en cada una y construir su distribución de probabilidad. Se descubre que el promedio de todas las $\\bar{x}$ es exactamente $\\mu$.</div>
<div class="demo"><div class="row g-3"><div class="col-lg-4"><label class="small fw-bold" for="dm-pob">Población (de 3 a 6 valores)</label><input class="form-control form-control-sm mono" id="dm-pob" value="2, 4, 6, 8" data-in="dmI">
  <div class="d-flex flex-wrap gap-3 mt-2"><div class="rg">n <input type="range" min="2" max="3" value="2" data-in="dmN" aria-label="Tamaño de muestra"><b id="dm-nv"></b></div>
  <div class="form-check form-switch small"><input class="form-check-input" type="checkbox" id="dm-rep" data-in="dmI"><label class="form-check-label" for="dm-rep">Con reemplazo</label></div></div>
  <div id="dm-kpi" class="d-flex flex-wrap gap-1 mt-2"></div></div>
  <div class="col-lg-4"><div class="table-responsive rounded-3 border" style="max-height:360px"><table class="table table-sm mb-0 freq-table est-ft" id="dm-tbl"></table></div></div>
  <div class="col-lg-4"><div id="dm-chart"></div><div id="dm-dist"></div></div></div><div id="dm-pasos" class="mt-2"></div></div>""", man='dist'),
    sec('s4', 'd', 'Conjeturas a partir de una muestra', 'Intermedio', """
<div class="intro-box"><b><i class="bi bi-lightbulb-fill text-warning me-1"></i>De la muestra a la población, con cuidado.</b> Un estimador da una aproximación del parámetro, no su valor exacto. Las conjeturas deben tomar en cuenta cómo se obtuvo la muestra y su tamaño.</div>
<div class="demo"><div id="cj-sit" class="tbox mb-2"></div><div class="row g-2" id="cj-items"></div></div>"""),
    formulario_sec(),
]

# ===================================================================================
#  EST II · 2.2 Media y proporción muestrales (TLC)
# ===================================================================================
F22 = [
    sec('s1', 't', 'Teorema del Límite Central', 'Básico', """
<div class="intro-box"><b><i class="bi bi-bell-fill text-warning me-1"></i>La campana aparece aunque la población no sea normal.</b> <b>Teorema del Límite Central (TLC):</b> si se toman muestras aleatorias de tamaño $n$ de una población con media $\\mu$ y desviación $\\sigma$, la distribución de la media muestral $\\bar{x}$ es aproximadamente normal con media $\\mu$ y desviación $\\frac{\\sigma}{\\sqrt{n}}$ cuando $n$ es grande (en la práctica $n \\ge 30$). Si la población ya es normal, lo es para cualquier $n$.</div>
<div class="demo"><div class="demo-t"><i class="bi bi-cpu-fill"></i>Simulador del TLC</div><div class="tabp" id="tl-tabs"></div>
  <div class="row g-3"><div class="col-lg-4"><div id="tl-pob" class="viz-card"></div><div class="rg mt-2">n <input type="range" min="1" max="50" value="2" data-in="tlN" aria-label="Tamaño de muestra"><b id="tl-nv"></b></div>
    <div class="d-flex flex-wrap gap-2 mt-2"><button class="btn btn-sm btn-dark rounded-pill" data-a="tl1">+100 muestras</button><button class="btn btn-sm btn-outline-dark rounded-pill" data-a="tl2">+2 000</button><button class="btn btn-sm btn-outline-secondary rounded-pill" data-a="tl0">Borrar</button></div>
    <div id="tl-kpi" class="d-flex flex-wrap gap-1 mt-2"></div></div>
  <div class="col-lg-8"><div id="tl-chart"></div><div id="tl-info" class="tbox mt-2"></div></div></div></div>""", man='tlc'),
    sec('s2', 'm', 'Distribución muestral de la media', 'Intermedio', """
<div class="intro-box"><b><i class="bi bi-arrows-collapse text-warning me-1"></i>Misma media, menos dispersión.</b> La media de $\\bar{x}$ es $\\mu_{\\bar{x}} = \\mu$ y su desviación estándar, llamada <b>error estándar</b>, es $\\sigma_{\\bar{x}} = \\frac{\\sigma}{\\sqrt{n}}$: para reducirla a la mitad hay que cuadruplicar $n$.</div>
<div class="demo"><div class="row g-3"><div class="col-lg-4"><div class="rg">μ <input type="range" min="40" max="80" value="60" data-in="dxM" aria-label="Media poblacional"><b id="dx-mv"></b></div><div class="rg">σ <input type="range" min="2" max="20" value="12" data-in="dxS" aria-label="Desviación poblacional"><b id="dx-sv"></b></div><div class="rg">n <input type="range" min="1" max="100" value="16" data-in="dxN" aria-label="Tamaño de muestra"><b id="dx-nv"></b></div><div id="dx-pasos"></div></div>
  <div class="col-lg-8"><div id="dx-chart"></div></div></div></div>""", man='dmed'),
    sec('s3', 'm', 'Probabilidades con la media muestral', 'Avanzado', """
<div class="intro-box"><b><i class="bi bi-calculator-fill text-warning me-1"></i>Se estandariza con el error estándar.</b> $z = \\frac{\\bar{x} - \\mu}{\\sigma / \\sqrt{n}}$ y se busca el área en la tabla de la normal estándar.</div>
<div class="demo"><div class="row g-3"><div class="col-lg-4"><div class="row g-2">
  <div class="col-4"><label class="small fw-bold" for="pm-mu">μ</label><input class="form-control form-control-sm" id="pm-mu" type="number" value="170" data-in="pmI"></div>
  <div class="col-4"><label class="small fw-bold" for="pm-s">σ</label><input class="form-control form-control-sm" id="pm-s" type="number" value="8" data-in="pmI"></div>
  <div class="col-4"><label class="small fw-bold" for="pm-n">n</label><input class="form-control form-control-sm" id="pm-n" type="number" value="36" min="1" data-in="pmI"></div>
  <div class="col-12"><label class="small fw-bold" for="pm-t">Se pide</label><select class="form-select form-select-sm" id="pm-t" data-in="pmI"><option value="lt">P(x̄ &lt; a)</option><option value="gt" selected>P(x̄ &gt; a)</option><option value="bt">P(a &lt; x̄ &lt; b)</option></select></div>
  <div class="col-6"><label class="small fw-bold" for="pm-a">a</label><input class="form-control form-control-sm" id="pm-a" type="number" value="172" step="0.1" data-in="pmI"></div>
  <div class="col-6"><label class="small fw-bold" for="pm-b">b</label><input class="form-control form-control-sm" id="pm-b" type="number" value="173" step="0.1" data-in="pmI"></div></div>
  <div class="small text-muted mt-2">Ejemplo ilustrativo: estaturas (cm) con μ = 170 y σ = 8; muestra de 36 alumnos.</div></div>
  <div class="col-lg-8"><div id="pm-chart"></div><div id="pm-pasos"></div></div></div></div>"""),
    sec('s4', 'p', 'Distribución muestral de la proporción', 'Intermedio', """
<div class="intro-box"><b><i class="bi bi-pie-chart-fill text-warning me-1"></i>La proporción también se acampana.</b> Si en la población la proporción de éxitos es $p$, la proporción muestral $\\hat{p} = \\frac{x}{n}$ tiene media $p$ y error estándar $\\sqrt{\\frac{pq}{n}}$. Es aproximadamente normal cuando $np \\ge 5$ y $nq \\ge 5$.</div>
<div class="demo"><div class="row g-3"><div class="col-lg-4"><div class="rg">p <input type="range" min="5" max="95" step="5" value="30" data-in="ppP" aria-label="Proporción poblacional"><b id="pp-pv"></b></div><div class="rg">n <input type="range" min="5" max="200" step="5" value="10" data-in="ppN" aria-label="Tamaño de muestra"><b id="pp-nv"></b></div>
  <div class="d-flex flex-wrap gap-2 mt-2"><button class="btn btn-sm btn-dark rounded-pill" data-a="pp1">+2 000 muestras</button><button class="btn btn-sm btn-outline-secondary rounded-pill" data-a="pp0">Borrar</button></div><div id="pp-kpi" class="d-flex flex-wrap gap-1 mt-2"></div></div>
  <div class="col-lg-8"><div id="pp-chart"></div><div id="pp-info" class="tbox mt-2"></div></div></div></div>""", man='dprop'),
    sec('s5', 'p', 'Probabilidades con la proporción muestral', 'Avanzado', """
<div class="intro-box"><b><i class="bi bi-calculator text-warning me-1"></i>Estandariza con el error estándar de la proporción.</b> $z = \\frac{\\hat{p} - p}{\\sqrt{pq/n}}$.</div>
<div class="demo"><div class="row g-3"><div class="col-lg-4"><div class="row g-2">
  <div class="col-6"><label class="small fw-bold" for="qp-p">p</label><input class="form-control form-control-sm" id="qp-p" type="number" value="0.4" step="0.01" min="0.01" max="0.99" data-in="qpI"></div>
  <div class="col-6"><label class="small fw-bold" for="qp-n">n</label><input class="form-control form-control-sm" id="qp-n" type="number" value="100" min="1" data-in="qpI"></div>
  <div class="col-12"><label class="small fw-bold" for="qp-t">Se pide</label><select class="form-select form-select-sm" id="qp-t" data-in="qpI"><option value="lt">P(p̂ &lt; a)</option><option value="gt" selected>P(p̂ &gt; a)</option><option value="bt">P(a &lt; p̂ &lt; b)</option></select></div>
  <div class="col-6"><label class="small fw-bold" for="qp-a">a</label><input class="form-control form-control-sm" id="qp-a" type="number" value="0.5" step="0.01" data-in="qpI"></div>
  <div class="col-6"><label class="small fw-bold" for="qp-b">b</label><input class="form-control form-control-sm" id="qp-b" type="number" value="0.45" step="0.01" data-in="qpI"></div></div>
  <div class="small text-muted mt-2">Ejemplo ilustrativo: el 40 % de los alumnos usa transporte público; se encuesta a 100.</div></div>
  <div class="col-lg-8"><div id="qp-chart"></div><div id="qp-pasos"></div></div></div></div>"""),
    formulario_sec(),
]

NUEVAS.update({
    'f21': nueva(asig=E2, codigo='EST2-U2-T01', archivo='materias/est2/u2-01-poblacion-y-muestra.html', num='2.1',
                 titulo='Población y muestra', titulo_doc='Población y muestra', icono='bi-people-fill',
                 lead='Variabilidad muestral · parámetros y estadísticos · muestreo aleatorio simple · cálculo de una distribución muestral',
                 sub='Los estimadores cambian de muestra en muestra: son variables aleatorias con su propia distribución',
                 syms=SYM_EST, secciones=F21,
                 btns=[lnk('Empezar', 'bi-rocket-takeoff-fill', '#s1', 'btn-info'), lnk('Todas las muestras', 'bi-list-ol', '#s3'), btn('Manual', 'bi-book-half', 'btn-warning fw-bold', 'data-man=""'), lnk('Formulario', 'bi-journal-richtext', '#sF')],
                 apr=[(1, [('s1', 'Parámetros y estadísticos')]), (2, [('s2', 'Muestreo aleatorio simple')]), (3, [('s2', 'Los estimadores varían')]), (4, [('s3', 'Distribución de x̄')]), (5, [('s4', 'Conjeturas')])],
                 js='est2-u2-t01.js',
                 fuentes=[F_PROG, F_OS + ' Cap. 1 (muestreo) y Cap. 7 (el teorema del límite central).', F_OSB + ' Capítulo «Sampling distributions».', F_ST + ' Capítulo «Frequentist inference».',
                          'INEGI (2021). <i>Censo de Población y Vivienda 2020</i>: población total de 126 014 024 habitantes y edad mediana de 29 años. <a href="https://www.inegi.org.mx/programas/ccpv/2020/" target="_blank" rel="noopener">inegi.org.mx</a>.']),
    'f22': nueva(asig=E2, codigo='EST2-U2-T02', archivo='materias/est2/u2-02-las-variables-aleatorias-media-y-proporcion-muestrales.html', num='2.2',
                 titulo='Las variables aleatorias media y proporción muestrales', titulo_doc='Media y proporción muestrales', icono='bi-bell-fill',
                 lead='Teorema del Límite Central · distribución muestral de medias · distribución muestral de proporciones',
                 sub='Simula miles de muestras y mira nacer la campana; después calcula probabilidades para x̄ y p̂ con la tabla Z',
                 syms=SYM_NOR, secciones=F22, tablaz=True,
                 btns=[lnk('Simulador del TLC', 'bi-cpu-fill', '#s1', 'btn-info'), btn('Tabla Z', 'bi-table', 'btn-success fw-bold', 'data-a="tabOpen"'), btn('Manual', 'bi-book-half', 'btn-warning fw-bold', 'data-man=""'), lnk('Formulario', 'bi-journal-richtext', '#sF')],
                 apr=[(6, [('s1', 'Simulador del TLC'), ('s4', 'Simular p̂')]), (7, [('s2', 'Distribución de x̄'), ('s4', 'Distribución de p̂')]), (8, [('s3', 'Probabilidades con x̄'), ('s5', 'Probabilidades con p̂')])],
                 js='est2-u2-t02.js',
                 fuentes=[F_PROG, F_OS + ' Cap. 7 (el teorema del límite central).', F_ST + ' Capítulo «Probability distributions» (teorema del límite central).', F_OSB + ' Capítulo «Sampling distributions».', F_AULA + ' Página «Distribución normal» (tabla Z).']),
})


# ===================================================================================
#  EST II · 3.1 Tipos de inferencias estadísticas
# ===================================================================================
F31 = [
    sec('s1', '', 'Estimación y contraste de hipótesis', 'Básico', """
<div class="intro-box"><b><i class="bi bi-signpost-split-fill text-warning me-1"></i>Dos preguntas distintas sobre un parámetro desconocido.</b> La <b>inferencia estadística</b> usa una muestra aleatoria para decir algo sobre un parámetro de la población ($\\mu$ o $p$). Si la pregunta es <b>«¿cuánto vale?»</b> se hace una <b>estimación</b> (puntual o por intervalo). Si hay una afirmación previa y la pregunta es <b>«¿los datos la respaldan o la contradicen?»</b> se hace un <b>contraste de hipótesis</b>.</div>
<div class="row g-3"><div class="col-lg-7"><div class="viz-card p-2"><div id="ti-esq"></div></div></div><div class="col-lg-5"><div id="ti-info" class="tbox"></div>
  <div class="d-flex flex-wrap gap-2 mt-2"><button class="btn btn-sm btn-primary rounded-pill" data-a="tiV" data-v="e"><i class="bi bi-rulers me-1"></i>Ruta de estimación</button><button class="btn btn-sm btn-danger rounded-pill" data-a="tiV" data-v="c"><i class="bi bi-scale me-1"></i>Ruta de contraste</button></div></div></div>""", man='inf'),
    sec('s2', '', '¿Estimar o contrastar?', 'Básico', """
<div class="intro-box"><b><i class="bi bi-question-diamond-fill text-warning me-1"></i>Lee la pregunta de investigación.</b> Decide qué tipo de inferencia necesita y sobre qué parámetro: una media $\\mu$ (variable cuantitativa) o una proporción $p$ (variable cualitativa, «cuántos de cada cien»).</div>
<div class="row g-2" id="ec-quiz"></div><div class="small fw-bold mt-2" id="ec-score"></div>"""),
    sec('s3', '', 'Un mismo estudio, dos inferencias', 'Intermedio', """
<div class="intro-box"><b><i class="bi bi-intersect text-warning me-1"></i>Con los mismos datos se pueden hacer las dos.</b> Mueve los datos de la muestra y observa qué responde cada tipo de inferencia. Los procedimientos completos están en las temáticas 3.2 y 3.3.</div>
<div class="demo"><div class="demo-t"><i class="bi bi-bus-front-fill"></i>Tiempo de traslado de los alumnos (situación ilustrativa)</div>
  <div class="row g-3"><div class="col-lg-4"><div class="rg">x̄ <input type="range" min="40" max="60" step="0.5" value="49" data-in="unX" aria-label="Media muestral"><b id="un-xv"></b></div><div class="rg">n <input type="range" min="16" max="400" step="4" value="64" data-in="unN" aria-label="Tamaño de muestra"><b id="un-nv"></b></div>
    <div class="small text-muted">σ = 16 min (conocida de estudios previos). Afirmación previa: «el traslado medio es de 45 min».</div></div>
  <div class="col-lg-4"><div class="est-q h-100" style="--c:#1c7ed6"><div class="fw-bold small mb-1" style="color:#1c7ed6"><i class="bi bi-rulers me-1"></i>Estimación: ¿cuánto vale μ?</div><div id="un-est"></div></div></div>
  <div class="col-lg-4"><div class="est-q h-100" style="--c:#e03131"><div class="fw-bold small mb-1" style="color:#e03131"><i class="bi bi-scale me-1"></i>Contraste: ¿μ es distinta de 45?</div><div id="un-con"></div></div></div></div></div>"""),
]

GR_IC = [['c', 'Conceptos', '#2f9e44', 'bi-1-circle-fill'], ['m', 'Para la media', '#1c7ed6', 'bi-rulers'], ['p', 'Para la proporción', '#e8590c', 'bi-pie-chart-fill'], ['a', 'Problemas', '#7048e8', 'bi-trophy-fill'], ['f', 'Formulario', '#c2255c', 'bi-journal-richtext'], ['all', 'Todo', '#0f172a', 'bi-grid-fill']]

# ===================================================================================
#  EST II · 3.2 Intervalos de confianza
# ===================================================================================
F32 = [
    sec('s1', 'c', 'Estimación puntual y por intervalos', 'Básico', """
<div class="intro-box"><b><i class="bi bi-bullseye text-warning me-1"></i>Un número o un rango.</b> La <b>estimación puntual</b> da un solo valor ($\\bar{x}$ para $\\mu$, $\\hat{p}$ para $p$), que casi nunca coincide con el parámetro. La <b>estimación por intervalo</b> da un rango $\\text{estimador} \\pm E$ construido de modo que, con un <b>nivel de confianza</b> (90 %, 95 %, 99 %), contenga al parámetro.</div>
<div class="demo"><div class="demo-t"><i class="bi bi-distribute-vertical"></i>¿Qué significa «95 % de confianza»? Construye 100 intervalos</div>
  <div class="row g-3"><div class="col-lg-4"><div class="tabs3" id="sc-niv"></div><div class="rg">n <input type="range" min="9" max="100" value="25" data-in="scN" aria-label="Tamaño de muestra"><b id="sc-nv"></b></div>
    <div class="small text-muted">Población conocida (simulada): μ = 50, σ = 10.</div>
    <div class="d-flex flex-wrap gap-2 mt-2"><button class="btn btn-sm btn-dark rounded-pill" data-a="scGo"><i class="bi bi-arrow-repeat me-1"></i>Otras 100 muestras</button></div>
    <div id="sc-kpi" class="d-flex flex-wrap gap-1 mt-2"></div><div id="sc-info" class="tbox mt-2"></div></div>
  <div class="col-lg-8"><div id="sc-chart" class="ics"></div></div></div></div>""", man='ic'),
    sec('s2', 'c', 'Nivel de confianza, tamaño de muestra y longitud', 'Intermedio', """
<div class="intro-box"><b><i class="bi bi-arrows-expand text-warning me-1"></i>Tres cantidades ligadas.</b> El margen de error es $E = z_{\\alpha/2} \\frac{\\sigma}{\\sqrt{n}}$: más confianza → intervalo más largo; más muestra → intervalo más corto. Para lograr un margen $E$ deseado se necesita $n = \\left(\\frac{z_{\\alpha/2}\\,\\sigma}{E}\\right)^2$.</div>
<div class="demo"><div class="row g-3"><div class="col-lg-4"><div class="rg">Confianza <input type="range" min="80" max="99" value="95" data-in="reC" aria-label="Nivel de confianza"><b id="re-cv"></b></div><div class="rg">n <input type="range" min="4" max="400" value="36" data-in="reN" aria-label="Tamaño de muestra"><b id="re-nv"></b></div><div class="rg">σ <input type="range" min="2" max="30" value="12" data-in="reS" aria-label="Desviación estándar"><b id="re-sv"></b></div>
  <div id="re-tz" class="mt-2"></div></div><div class="col-lg-8"><div id="re-chart"></div><div id="re-pasos"></div></div></div></div>""", man='me'),
    sec('s3', 'm', 'Intervalo de confianza para la media', 'Avanzado', """
<div class="intro-box"><b><i class="bi bi-rulers text-warning me-1"></i>Por el TLC.</b> Si $n \\ge 30$ (o la población es normal con $\\sigma$ conocida), $\\bar{x} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}$ es un intervalo de confianza para $\\mu$. Si no se conoce $\\sigma$ y $n \\ge 30$, se usa la desviación de la muestra $s$ en su lugar.</div>
<div class="demo"><div class="row g-3"><div class="col-lg-4"><div class="row g-2">
  <div class="col-6"><label class="small fw-bold" for="im-x">x̄</label><input class="form-control form-control-sm" id="im-x" type="number" value="52" step="0.1" data-in="imI"></div>
  <div class="col-6"><label class="small fw-bold" for="im-s">σ (o s)</label><input class="form-control form-control-sm" id="im-s" type="number" value="16" step="0.1" data-in="imI"></div>
  <div class="col-6"><label class="small fw-bold" for="im-n">n</label><input class="form-control form-control-sm" id="im-n" type="number" value="64" min="2" data-in="imI"></div>
  <div class="col-6"><label class="small fw-bold" for="im-c">Confianza</label><select class="form-select form-select-sm" id="im-c" data-in="imI"><option>90</option><option selected>95</option><option>99</option></select></div>
  <div class="col-12"><label class="small fw-bold" for="im-u">Contexto y unidades</label><input class="form-control form-control-sm" id="im-u" value="el tiempo medio de traslado de los alumnos del plantel|min" data-in="imI"></div></div>
  <div class="small text-muted mt-2">Ejemplo ilustrativo. Escribe «contexto|unidad».</div></div>
  <div class="col-lg-8"><div id="im-chart"></div><div id="im-pasos"></div></div></div></div>""", man='icm'),
    sec('s4', 'p', 'Intervalo de confianza para la proporción', 'Avanzado', """
<div class="intro-box"><b><i class="bi bi-pie-chart-fill text-warning me-1"></i>Con el error estándar de $\\hat{p}$.</b> $\\hat{p} \\pm z_{\\alpha/2}\\sqrt{\\frac{\\hat{p}\\hat{q}}{n}}$, válido si $n\\hat{p} \\ge 5$ y $n\\hat{q} \\ge 5$.</div>
<div class="demo"><div class="row g-3"><div class="col-lg-4"><div class="row g-2">
  <div class="col-6"><label class="small fw-bold" for="ip-x">x (éxitos)</label><input class="form-control form-control-sm" id="ip-x" type="number" value="84" min="0" data-in="ipI"></div>
  <div class="col-6"><label class="small fw-bold" for="ip-n">n</label><input class="form-control form-control-sm" id="ip-n" type="number" value="200" min="1" data-in="ipI"></div>
  <div class="col-6"><label class="small fw-bold" for="ip-c">Confianza</label><select class="form-select form-select-sm" id="ip-c" data-in="ipI"><option>90</option><option selected>95</option><option>99</option></select></div>
  <div class="col-12"><label class="small fw-bold" for="ip-u">Contexto</label><input class="form-control form-control-sm" id="ip-u" value="la proporción de alumnos del plantel que trabaja" data-in="ipI"></div></div>
  <div class="small text-muted mt-2">Ejemplo ilustrativo.</div></div>
  <div class="col-lg-8"><div id="ip-chart"></div><div id="ip-pasos"></div></div></div></div>""", man='icp'),
    sec('s5', 'a', 'Problemas de aplicación', 'Avanzado', """
<div class="intro-box"><b><i class="bi bi-journal-check text-warning me-1"></i>Resuelve y después revisa.</b> Situaciones ilustrativas con su paso a paso.</div><div class="row g-3" id="ia-list"></div>"""),
    formulario_sec(),
]

# ===================================================================================
#  EST II · 3.3 Contraste de hipótesis
# ===================================================================================
F33 = [
    sec('s1', 'c', 'Parejas de hipótesis', 'Básico', """
<div class="intro-box"><b><i class="bi bi-arrow-left-right text-warning me-1"></i>H₀ contra H₁.</b> La <b>hipótesis nula</b> $H_0$ afirma un valor del parámetro (siempre lleva el signo $=$). La <b>hipótesis alternativa</b> $H_1$ es lo que se sospecha o se quiere probar: $\\neq$ (prueba <b>bilateral</b>), $&lt;$ (unilateral <b>izquierda</b>) o $&gt;$ (unilateral <b>derecha</b>).</div>
<div class="row g-2" id="hp-quiz"></div><div class="small fw-bold mt-2" id="hp-score"></div>""", man='hip'),
    sec('s2', 'c', 'Nivel de significancia, región de rechazo y valor p', 'Intermedio', """
<div class="intro-box"><b><i class="bi bi-exclamation-octagon-fill text-warning me-1"></i>¿Qué tan raro es lo observado si H₀ fuera cierta?</b> El <b>estadístico de prueba</b> $z$ mide a cuántos errores estándar está la muestra del valor de $H_0$. El <b>nivel de significancia</b> $\\alpha$ es la probabilidad de rechazar $H_0$ siendo verdadera (<b>error tipo I</b>); define la <b>región de rechazo</b>. El <b>valor p</b> es la probabilidad, suponiendo $H_0$, de obtener un resultado al menos tan extremo como el observado. Se rechaza $H_0$ si $z$ cae en la región de rechazo, o lo que es lo mismo, si $\\text{valor } p \\le \\alpha$.</div>
<div class="demo"><div class="row g-3"><div class="col-lg-4"><div class="tabs3" id="rr-tipo"></div><div class="tabs3" id="rr-alfa"></div><div class="rg">z <input type="range" min="-350" max="350" value="185" data-in="rrZ" aria-label="Estadístico de prueba"><b id="rr-zv"></b></div><div id="rr-kpi" class="d-flex flex-wrap gap-1 mt-2"></div></div>
  <div class="col-lg-8"><div id="rr-chart"></div><div id="rr-info" class="tbox mt-2"></div></div></div>
  <div class="table-responsive mt-3"><table class="ctg"><thead><tr><th>Decisión</th><th>H₀ es verdadera</th><th>H₀ es falsa</th></tr></thead><tbody><tr><th>Rechazar H₀</th><td style="color:#e03131;font-weight:700">Error tipo I (probabilidad α)</td><td style="color:#2f9e44;font-weight:700">Decisión correcta</td></tr><tr><th>No rechazar H₀</th><td style="color:#2f9e44;font-weight:700">Decisión correcta</td><td style="color:#e8590c;font-weight:700">Error tipo II (probabilidad β)</td></tr></tbody></table></div></div>""", man='alfa'),
    sec('s3', 'm', 'Contraste para la media', 'Avanzado', """
<div class="intro-box"><b><i class="bi bi-rulers text-warning me-1"></i>Cinco pasos.</b> 1) Hipótesis; 2) nivel de significancia; 3) estadístico $z = \\frac{\\bar{x} - \\mu_0}{\\sigma/\\sqrt{n}}$ (con $s$ si $\\sigma$ no se conoce y $n \\ge 30$); 4) región de rechazo o valor p; 5) decisión y conclusión en el contexto.</div>
<div class="demo"><div class="row g-3"><div class="col-lg-4"><div class="row g-2">
  <div class="col-6"><label class="small fw-bold" for="hm-m">μ₀</label><input class="form-control form-control-sm" id="hm-m" type="number" value="500" step="0.1" data-in="hmI"></div>
  <div class="col-6"><label class="small fw-bold" for="hm-t">H₁</label><select class="form-select form-select-sm" id="hm-t" data-in="hmI"><option value="ne">μ ≠ μ₀</option><option value="lt" selected>μ &lt; μ₀</option><option value="gt">μ &gt; μ₀</option></select></div>
  <div class="col-6"><label class="small fw-bold" for="hm-x">x̄</label><input class="form-control form-control-sm" id="hm-x" type="number" value="496" step="0.1" data-in="hmI"></div>
  <div class="col-6"><label class="small fw-bold" for="hm-s">σ (o s)</label><input class="form-control form-control-sm" id="hm-s" type="number" value="12" step="0.1" data-in="hmI"></div>
  <div class="col-6"><label class="small fw-bold" for="hm-n">n</label><input class="form-control form-control-sm" id="hm-n" type="number" value="36" min="2" data-in="hmI"></div>
  <div class="col-6"><label class="small fw-bold" for="hm-a">α</label><select class="form-select form-select-sm" id="hm-a" data-in="hmI"><option>0.10</option><option selected>0.05</option><option>0.01</option></select></div>
  <div class="col-12"><label class="small fw-bold" for="hm-u">Contexto</label><input class="form-control form-control-sm" id="hm-u" value="el contenido medio de las botellas (ml)" data-in="hmI"></div></div>
  <div class="small text-muted mt-2">Ejemplo ilustrativo: una envasadora afirma 500 ml por botella.</div></div>
  <div class="col-lg-8"><div id="hm-chart"></div><div id="hm-pasos"></div></div></div></div>""", man='hm'),
    sec('s4', 'p', 'Contraste para la proporción', 'Avanzado', """
<div class="intro-box"><b><i class="bi bi-pie-chart-fill text-warning me-1"></i>Con el valor de H₀ en el error estándar.</b> $z = \\frac{\\hat{p} - p_0}{\\sqrt{p_0 q_0 / n}}$, válido si $np_0 \\ge 5$ y $nq_0 \\ge 5$.</div>
<div class="demo"><div class="row g-3"><div class="col-lg-4"><div class="row g-2">
  <div class="col-6"><label class="small fw-bold" for="hq-p">p₀</label><input class="form-control form-control-sm" id="hq-p" type="number" value="0.30" step="0.01" min="0.01" max="0.99" data-in="hqI"></div>
  <div class="col-6"><label class="small fw-bold" for="hq-t">H₁</label><select class="form-select form-select-sm" id="hq-t" data-in="hqI"><option value="ne">p ≠ p₀</option><option value="lt">p &lt; p₀</option><option value="gt" selected>p &gt; p₀</option></select></div>
  <div class="col-6"><label class="small fw-bold" for="hq-x">x (éxitos)</label><input class="form-control form-control-sm" id="hq-x" type="number" value="74" min="0" data-in="hqI"></div>
  <div class="col-6"><label class="small fw-bold" for="hq-n">n</label><input class="form-control form-control-sm" id="hq-n" type="number" value="200" min="1" data-in="hqI"></div>
  <div class="col-6"><label class="small fw-bold" for="hq-a">α</label><select class="form-select form-select-sm" id="hq-a" data-in="hqI"><option>0.10</option><option selected>0.05</option><option>0.01</option></select></div>
  <div class="col-12"><label class="small fw-bold" for="hq-u">Contexto</label><input class="form-control form-control-sm" id="hq-u" value="la proporción de alumnos que llega tarde" data-in="hqI"></div></div>
  <div class="small text-muted mt-2">Ejemplo ilustrativo: se sospecha que más del 30 % llega tarde.</div></div>
  <div class="col-lg-8"><div id="hq-chart"></div><div id="hq-pasos"></div></div></div></div>""", man='hq'),
    sec('s5', 'a', 'Problemas de aplicación', 'Avanzado', """
<div class="intro-box"><b><i class="bi bi-journal-check text-warning me-1"></i>Resuelve y después revisa.</b> Situaciones ilustrativas con los cinco pasos.</div><div class="row g-3" id="ha-list"></div>"""),
    formulario_sec(),
]

F_INF = [F_PROG, F_OS + ' Cap. 8 (intervalos de confianza) y Cap. 9 (prueba de hipótesis con una muestra).', F_OSB + ' Capítulos «Estimation» y «Logic of hypothesis testing».', F_ST + ' Capítulo «Frequentist inference».', F_TRIOLA]
NUEVAS.update({
    'f31': nueva(asig=E2, codigo='EST2-U3-T01', archivo='materias/est2/u3-01-tipos-de-inferencias-estadisticas.html', num='3.1',
                 titulo='Tipos de inferencias estadísticas', titulo_doc='Tipos de inferencias estadísticas', icono='bi-signpost-split-fill',
                 lead='Estimación · contraste de hipótesis', sub='¿Cuánto vale el parámetro o es cierta una afirmación sobre él? Dos caminos de la muestra a la población',
                 syms=SYM_INF, secciones=F31, tablaz=True,
                 btns=[lnk('Empezar', 'bi-rocket-takeoff-fill', '#s1', 'btn-info'), lnk('¿Estimar o contrastar?', 'bi-question-diamond-fill', '#s2'), btn('Manual', 'bi-book-half', 'btn-warning fw-bold', 'data-man=""')],
                 apr=[(1, [('s1', 'Estimación y contraste'), ('s2', '¿Estimar o contrastar?'), ('s3', 'Un estudio, dos inferencias')])],
                 js='est2-u3-t01.js', fuentes=F_INF),
    'f32': nueva(asig=E2, codigo='EST2-U3-T02', archivo='materias/est2/u3-02-intervalos-de-confianza-para-la-media-y-la-proporcion.html', num='3.2',
                 titulo='Intervalos de confianza para la media y la proporción de la población', titulo_doc='Intervalos de confianza', icono='bi-rulers',
                 lead='Estimación puntual y por intervalos · nivel de confianza · intervalos para μ y p · relación entre confianza, tamaño de muestra y longitud',
                 sub='Construye 100 intervalos y descubre qué significa «95 % de confianza»; después calcula e interpreta intervalos paso a paso',
                 syms=SYM_INF, secciones=F32, tablaz=True,
                 btns=[lnk('Empezar', 'bi-rocket-takeoff-fill', '#s1', 'btn-info'), btn('Tabla Z', 'bi-table', 'btn-success fw-bold', 'data-a="tabOpen"'), btn('Manual', 'bi-book-half', 'btn-warning fw-bold', 'data-man=""'), lnk('Formulario', 'bi-journal-richtext', '#sF')],
                 apr=[(2, [('s1', 'Puntual y por intervalo'), ('s2', 'Confianza, n y longitud')]), (3, [('s3', 'Intervalo para μ'), ('s4', 'Intervalo para p')]), (4, [('s3', 'Calcula e interpreta'), ('s5', 'Problemas')])],
                 js='est2-u3-t02.js', fuentes=F_INF),
    'f33': nueva(asig=E2, codigo='EST2-U3-T03', archivo='materias/est2/u3-03-contraste-de-hipotesis-para-la-media-y-la-proporcion.html', num='3.3',
                 titulo='Contraste de hipótesis para la media y la proporción de la población', titulo_doc='Contraste de hipótesis', icono='bi-scale',
                 lead='Tipos de parejas de hipótesis · nivel de significancia · estadístico de prueba · región de rechazo o valor p · interpretación',
                 sub='Plantea H₀ y H₁, calcula z y decide con la región de rechazo o con el valor p, siempre en el contexto del problema',
                 syms=SYM_INF, secciones=F33, tablaz=True,
                 btns=[lnk('Empezar', 'bi-rocket-takeoff-fill', '#s1', 'btn-info'), btn('Tabla Z', 'bi-table', 'btn-success fw-bold', 'data-a="tabOpen"'), btn('Manual', 'bi-book-half', 'btn-warning fw-bold', 'data-man=""'), lnk('Formulario', 'bi-journal-richtext', '#sF')],
                 apr=[(5, [('s1', 'Parejas de hipótesis'), ('s2', 'α, región de rechazo y valor p')]), (6, [('s3', 'Contraste para μ'), ('s4', 'Contraste para p')]), (7, [('s3', 'Decisión y conclusión'), ('s5', 'Problemas')])],
                 js='est2-u3-t03.js', fuentes=F_INF),
})
