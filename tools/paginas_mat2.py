#!/usr/bin/env python3
"""Genera las 34 páginas de temática de Matemáticas II (Programa 2024) con tools/plantilla_tema.py.
Uso: python3 tools/paginas_mat2.py   (sobrescribe materias/mat2/u*.html).
Cada página carga js/labs/motor-mat.js + motor-mat2.js + js/labs/mat2-u{n}-t{nn}.js."""
from plantilla_tema import *

A = 'Matemáticas II'
PROG = 'ENCCH-UNAM. <i>Programas de Estudio 2024, Área de Matemáticas, Matemáticas I a IV</i>. Primera edición, julio de 2024. Carta descriptiva de Matemáticas II.'
LT = 'https://espanol.libretexts.org/Bookshelves/Matematicas/'
AE = LT + 'Algebra/Libro%3A_Algebra_elemental_(OpenStax)/'
AF = LT + 'Geometria/Geometr%C3%ADa_de_la_Escuela_Primaria_(Africk)/'
U = {
    'ae76': AE + '07%3A_Factoring/7.06%3A_Ecuaciones_cuadr%C3%A1ticas',
    'ae101': AE + '10%3A_Ecuaciones_cuadr%C3%A1ticas/10.01%3A_Resolver_ecuaciones_cuadr%C3%A1ticas_usando_la_propiedad_de_ra%C3%ADz_cuadrada',
    'ae102': AE + '10%3A_Ecuaciones_cuadr%C3%A1ticas/10.02%3A_Resolver_ecuaciones_cuadr%C3%A1ticas_completando_el_cuadrado',
    'ae103': AE + '10%3A_Ecuaciones_cuadr%C3%A1ticas/10.03%3A_Resolver_ecuaciones_cuadr%C3%A1ticas_usando_la_f%C3%B3rmula_cuadr%C3%A1tica',
    'ae104': AE + '10%3A_Ecuaciones_cuadr%C3%A1ticas/10.04%3A_Resolver_aplicaciones_modeladas_por_ecuaciones_cuadr%C3%A1ticas',
    'ae105': AE + '10%3A_Ecuaciones_cuadr%C3%A1ticas/10.05%3A_Graficar_ecuaciones_cuadr%C3%A1ticas',
    'ai97': LT + 'Algebra/Algebra_Intermedia_(OpenStax)/09%3A_Ecuaciones_y_funciones_cuadr%C3%A1ticas/907%3A_Funciones_cuadr%C3%A1ticas_de_gr%C3%A1ficos_usando_propiedades',
    'au52': LT + 'Algebra/Mapa%3A_Algebra_Universitaria_(OpenStax)/05%3A_Funciones_polinomiales_y_racionales/502%3A_Funciones_cuadr%C3%A1ticas',
    'pc32': 'https://openstax.org/books/prec%C3%A1lculo-2ed/pages/3-2-funciones-cuadraticas',
    'af1': AF + '01%3A_L%C3%ADneas%2C_%C3%A1ngulos_y_tri%C3%A1ngulos',
    'af2': AF + '02%3A_Tri%C3%A1ngulos_congruentes',
    'af4': AF + '04%3A_Tri%C3%A1ngulos_similares',
    'af6': AF + '06%3A_%C3%81rea_y_Per%C3%ADmetro',
    'af7': AF + '07%3A_Pol%C3%ADgonos_y_C%C3%ADrculos_Regulares',
    'pa94': LT + 'Pre-Algebra/Libro%3A_Prealgebra_(OpenStax)/09%3A_Modelos_matem%C3%A1ticos_y_geometr%C3%ADa/9.04%3A_Propiedades_de_Uso_de_%C3%81ngulos%2C_Tri%C3%A1ngulos_y_Teorema_de_Pit%C3%A1goras_(Parte_1)',
    'joyce': 'https://mathcs.clarku.edu/~djoyce/elements/toc.html',
    'joyce1': 'https://mathcs.clarku.edu/~djoyce/elements/bookI/guide1.html',
    'khw': 'https://mathshistory.st-andrews.ac.uk/Biographies/Al-Khwarizmi/',
    'euclid': 'https://mathshistory.st-andrews.ac.uk/Biographies/Euclid/',
    'thales': 'https://mathshistory.st-andrews.ac.uk/Biographies/Thales/',
    'pyth': 'https://mathshistory.st-andrews.ac.uk/Biographies/Pythagoras/',
    'heron': 'https://mathshistory.st-andrews.ac.uk/Biographies/Heron/',
    'plimpton': 'https://en.wikipedia.org/wiki/Plimpton_322',
}
PH = 'https://phet.colorado.edu/es/simulations/'
JS = ['motor-mat2.js']


def lt(clave, texto):
    return 'LibreTexts Español. ' + enlace(U[clave], texto) + '.'


def ph(slug, nombre):
    return 'PhET Interactive Simulations, Universidad de Colorado. ' + enlace(PH + slug, f'<i>{nombre}</i>') + ' (simulación en español).'


def mt(clave, nombre):
    return "O'Connor, J. J. y Robertson, E. F. " + enlace(U[clave], nombre) + '. <i>MacTutor History of Mathematics</i>, Universidad de St Andrews.'


def cita(clave, texto):
    return enlace(U[clave], texto)


JOYCE = 'Euclides. <i>Elementos</i>, ed. electrónica de D. E. Joyce, Clark University: ' + enlace(U['joyce'], 'índice de los 13 libros') + '.'
PLANTILLA = 'Nequiz Medina, P. E. <i>Cuadernillos interactivos de repaso de Matemáticas I a IV</i> (CCH-UNAM): laboratorios y generadores de ejercicios que sirvieron de base.'
POLYA = 'Pólya, G. (1945). <i>How to Solve It</i>. Princeton University Press (en español: <i>Cómo plantear y resolver problemas</i>, Trillas).'


def setdef(t):
    return f'<div class="setdef">{tex(t, True)}</div>'


def btns(*pares):
    """Botones de laboratorio: pares (accion, texto[, sec])."""
    return '<div class="d-flex flex-wrap gap-2 mt-2">' + ''.join(
        f'<button type="button" class="btn-lab{" btn-lab--sec" if len(p) > 2 and p[2] else ""}" data-accion="{p[0]}">{p[1]}</button>' for p in pares) + '</div>'


def lab_sl(id, titulo, aria, vb='0 0 640 320', extra='', botones=None, intro=''):
    """Laboratorio con deslizadores (.ctl), figura animada y resumen."""
    b = btns(*botones) if botones else ''
    i = f'<p>{intro}</p>' if intro else ''
    return explora(id, titulo, f'{i}<div class="ctl mx-ctl"></div>{b}{svg(aria, vb)}{extra}<div class="mx-resumen" aria-live="polite"></div>')


def lab_cons(id, titulo, aria, intro='', vb='0 0 640 340'):
    """Reproductor de construcciones paso a paso."""
    i = f'<p>{intro}</p>' if intro else ''
    return explora(id, titulo, f'{i}<div class="d-flex flex-wrap gap-2 sel mb-2" role="group" aria-label="Elige la construcción"></div>{svg(aria, vb)}'
                   + '<p class="construct-step mx-nota" aria-live="polite"></p>'
                   + btns(('prev', '◀ Anterior', 1), ('next', 'Siguiente ▶'), ('play', '⏵ Reproducir todo', 1)))


def pag(n, t, slug, titulo, sub, sub_aria, cuerpo):
    cod = f'MAT2-U{n}-T{t:02d}'
    return pagina(f'materias/mat2/u{n}-{t:02d}-{slug}.html', cod, titulo, titulo, A, sub, sub_aria, cuerpo, JS + [f'mat2-u{n}-t{t:02d}.js'])


# =============================================================== UNIDAD 1 · Ecuaciones cuadráticas
C1, C2, C3, C4 = '#1565C0', '#2E7D32', '#EF6C00', '#880E4F'
KHW = ('Al-Juarismi (Bagdad, siglo IX) planteaba en palabras «un cuadrado y diez raíces igualan 39 unidades» '
       '(hoy ' + tex('x^2+10x=39') + ') y lo resolvía <b>completando un cuadrado</b> dibujado.')


def p11():
    b = (setdef(r'ax^2+bx+c=0,\qquad a\neq 0')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Constantes e incógnita',
                     '<p>En una <b>ecuación cuadrática con una incógnita</b> la incógnita ' + tex(r'\color{#1565C0}{x}') + ' aparece elevada al cuadrado (y a ninguna potencia mayor). '
                     'Los números ' + tex(r'\color{#EF6C00}{a},\ \color{#EF6C00}{b},\ \color{#EF6C00}{c}') + ' son <b>constantes</b>: salen de los datos del problema y no cambian mientras se resuelve; '
                     + tex('a') + ' es el coeficiente cuadrático, ' + tex('b') + ' el lineal y ' + tex('c') + ' el término independiente.</p>',
                     'Programa de Estudio de Matemáticas II (2024), Unidad 1; ' + cita('ae76', 'OpenStax, <i>Álgebra elemental</i>, 7.6') + '.'),
             tarjeta('def', 'De la situación a la ecuación',
                     '<ol class="mb-0"><li>¿Qué se pide? Esa cantidad es la <b>incógnita</b>.</li><li>¿Qué datos fijos hay? Son las <b>constantes</b>.</li>'
                     '<li>¿Qué relación los une? (área = largo × ancho, producto de dos números, altura de un objeto…)</li><li>Escribe la igualdad y llévala a la forma ' + tex('ax^2+bx+c=0') + '.</li></ol>', POLYA),
             tarjeta('ctx', 'Un problema de hace 1200 años', '<p class="mb-0">' + KHW + '</p>', mt('khw', 'Al-Khwarizmi')),
             tarjeta('alerta', 'Cuidado: no todo «x²» queda cuadrático',
                     '<p class="mb-0">' + tex('(x+1)^2=x^2+7') + ' parece cuadrática, pero al desarrollar ' + tex('x^2+2x+1=x^2+7') + ' los ' + tex('x^2') + ' se cancelan y queda la <b>lineal</b> ' + tex('2x=6') + '. La condición es ' + tex(r'a\neq0') + ' <b>después</b> de simplificar.</p>'),
         )
         + lab_sl('lab-rect', 'Explora: ¿qué ancho da el área pedida? (animación)', 'Rectángulo de ancho x y largo x más d cuya área se compara con el área pedida',
                  botones=[('play', '⏵ Buscar el ancho'), ('reset', 'Reiniciar', 1)],
                  intro='El largo de un huerto mide <span class="c-par">d</span> metros más que el ancho y su área debe ser <span class="c-par">A</span> m². Mueve los datos y pulsa «Buscar el ancho»: el ancho crece hasta que el área coincide. Así aparece la ecuación ' + tex(r'x(x+d)=A') + '.')
         + ejemplo('ej-plantea', 'Ejemplo interactivo: plantea la ecuación de un problema',
                   '<b>Propuesta inicial:</b> el largo de un terreno mide <span class="c-par">3</span> m más que su ancho y su área es de <span class="c-par">40</span> m². Elige otra situación o cambia los datos: los pasos separan la incógnita de las constantes y llegan a ' + tex('ax^2+bx+c=0') + '.',
                   [campo('tipo', 'Situación', [('rect', 'Rectángulo: largo = ancho + p, área = q'), ('cons', 'Dos enteros consecutivos con producto p'), ('suma', 'Dos números que suman p y multiplican q'), ('marco', 'Foto de p × q cm con marco de ancho x y área total r'), ('tiro', 'Pelota: h = p·t − 5t², ¿cuándo llega a q m?')], 'select', ancho='22rem'),
                    campo('p', 'p', '3', ancho='6rem'), campo('q', 'q', '40', ancho='6rem'), campo('r', 'r (solo marco)', '0', ancho='8rem')],
                   svg('Esquema de la situación', '0 0 640 240'),
                   ch=[('Consecutivos 156', {'tipo': 'cons', 'p': '156', 'q': '0', 'r': '0'}), ('Suma 17, producto 72', {'tipo': 'suma', 'p': '17', 'q': '72', 'r': '0'}), ('Marco 20×30, 704 cm²', {'tipo': 'marco', 'p': '20', 'q': '30', 'r': '704'}), ('Pelota 25 m/s a 30 m', {'tipo': 'tiro', 'p': '25', 'q': '30', 'r': '0'})], boton='Plantear'))
    cuerpo = leccion('a1', '1. Plantear', C1, '1', b, apr=1, small='Incógnita, constantes y la forma ax² + bx + c = 0', codigo='MAT2-U1-A01') + ejercicios() + fuentes(
        [PROG, lt('ae76', 'OpenStax, <i>Álgebra elemental</i>, 7.6 «Ecuaciones cuadráticas»'), lt('ae104', 'OpenStax, <i>Álgebra elemental</i>, 10.4 «Resolver aplicaciones modeladas por ecuaciones cuadráticas»'), mt('khw', 'Abu Ja\'far Muhammad ibn Musa Al-Khwarizmi'), POLYA, PLANTILLA])
    return pag(1, 1, 'problemas-que-dan-lugar-a-ecuaciones-cuadraticas', '1.1 Problemas que dan lugar a ecuaciones cuadráticas con una incógnita', 'x(x + 3) = 40', 'x por x más 3 igual a 40', cuerpo)


def p12():
    t2 = tarjetas(
        tarjeta('def', 'Propiedad de la raíz cuadrada',
                '<p>Si ' + tex(r'x^2=k') + ' con ' + tex(r'k\ge 0') + ', entonces ' + tex(r'x=\pm\sqrt{k}') + ': hay <b>dos</b> soluciones porque ' + tex(r'\sqrt{x^2}=|x|') + '. Si ' + tex('k<0') + ' no hay solución real.</p>',
                cita('ae101', 'OpenStax, <i>Álgebra elemental</i>, 10.1') + '.'),
        tarjeta('def', 'Transponer = aplicar la misma operación en ambos lados',
                '<table class="tabla-mx"><thead><tr><th>Forma</th><th>Despeje</th></tr></thead><tbody>'
                '<tr><td>' + tex('ax^2=c') + '</td><td>' + tex(r'x=\pm\sqrt{\dfrac{c}{a}}') + '</td></tr>'
                '<tr><td>' + tex('ax^2+c=d') + '</td><td>' + tex(r'x=\pm\sqrt{\dfrac{d-c}{a}}') + '</td></tr>'
                '<tr><td>' + tex('a(x+p)^2+q=r') + '</td><td>' + tex(r'x=-p\pm\sqrt{\dfrac{r-q}{a}}') + '</td></tr>'
                '<tr><td>' + tex('(x-m)(x-n)=0') + '</td><td>' + tex(r'x=m\ \text{o}\ x=n') + ' (producto cero)</td></tr></tbody></table>'),
        tarjeta('alerta', 'Errores típicos',
                '<ul class="mb-0"><li>Olvidar el signo ' + tex(r'\pm') + ' y quedarse con una sola solución.</li><li>Sacar raíz «término a término»: ' + tex(r'\sqrt{x^2+9}\neq x+3') + '.</li><li>Dividir entre ' + tex('x') + ' en ' + tex('x^2=5x') + ' y perder la solución ' + tex('x=0') + ' (mejor factoriza: ' + tex('x(x-5)=0') + ').</li></ul>'),
        tarjeta('ctx', 'En el CCH', '<p class="mb-0">El patio cuadrado del plantel mide 900 m²: ' + tex('\\ell^2=900') + ' da ' + tex('\\ell=\\pm 30') + ', pero un lado no puede medir −30 m.</p>'),
    )
    b2 = (setdef(r'a(x+p)^2+q=r\;\Longrightarrow\;x=-p\pm\sqrt{\dfrac{r-q}{a}}')
          + st('Conceptos y descripciones formales') + t2
          + lab_sl('lab-trans', 'Explora: las soluciones son los cruces con la recta y = r (animación)', 'Parábola y igual a a por x más p al cuadrado más q y recta horizontal y igual a r con sus intersecciones')
          + ejemplo('ej-trans', 'Ejemplo interactivo: resuelve por transposición de términos',
                    '<b>Propuesta inicial:</b> ' + tex(r'2(x-1)^2+3=21') + '. Escribe ' + tex('a, p, q, r') + ' de ' + tex('a(x+p)^2+q=r') + ' (con ' + tex('p=0') + ' queda ' + tex('ax^2+q=r') + ').',
                    [campo('a', 'a', '2', ancho='6rem'), campo('p', 'p', '-1', ancho='6rem'), campo('q', 'q', '3', ancho='6rem'), campo('r', 'r', '21', ancho='6rem')],
                    svg('Gráfica de la ecuación', '0 0 640 280'),
                    ch=[('x² = 49', {'a': '1', 'p': '0', 'q': '0', 'r': '49'}), ('3x² − 7 = 20', {'a': '3', 'p': '0', 'q': '-7', 'r': '20'}), ('(x + 4)² = 7', {'a': '1', 'p': '4', 'q': '0', 'r': '7'}), ('x² + 9 = 0', {'a': '1', 'p': '0', 'q': '9', 'r': '0'})]))
    b3 = (st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Solución matemática y solución del problema',
                      '<p class="mb-0">La ecuación puede tener dos soluciones, pero el <b>contexto</b> decide cuáles sirven: longitudes, áreas y tiempos (después del inicio) no pueden ser negativos; una cantidad de personas debe ser entera. Siempre <b>comprueba</b> sustituyendo y <b>responde con unidades</b>.</p>', POLYA),
              tarjeta('ej', 'Caída libre', '<p class="mb-0">Si se suelta una piedra desde ' + tex('H') + ' metros, cae ' + tex(r'd=4.9t^2') + ' m en ' + tex('t') + ' s. Llega al suelo cuando ' + tex(r'4.9t^2=H') + ': ' + tex(r't=\pm\sqrt{H/4.9}') + '; solo ' + tex(r't>0') + ' tiene sentido.</p>'),
          )
          + ejemplo('ej-ctx', 'Ejemplo interactivo: resuelve e interpreta en el contexto',
                    '<b>Propuesta inicial:</b> desde lo alto de un edificio de <span class="c-par">44.1</span> m se suelta una piedra (' + tex(r'd=4.9t^2') + '). ¿Cuánto tarda en llegar al suelo? Elige otra situación o cambia el dato.',
                    [campo('tipo', 'Situación', [('caida', 'Caída libre desde H metros'), ('cuadro', 'Terreno cuadrado de área A m²'), ('circulo', 'Círculo de área A cm²'), ('interes', 'Inversión: C crece a M en 2 años (interés compuesto)')], 'select', ancho='20rem'),
                     campo('d1', 'Dato 1 (H, A o C)', '44.1', ancho='9rem'), campo('d2', 'Dato 2 (solo M)', '0', ancho='9rem')],
                    ch=[('Patio de 900 m²', {'tipo': 'cuadro', 'd1': '900', 'd2': '0'}), ('Pizza de 706.86 cm²', {'tipo': 'circulo', 'd1': '706.86', 'd2': '0'}), ('$10 000 → $12 100', {'tipo': 'interes', 'd1': '10000', 'd2': '12100'})]))
    cuerpo = (leccion('a2', '2. Transposición', C1, '2', b2, apr=2, small='Despeja y saca raíz cuadrada: ± dos soluciones', codigo='MAT2-U1-A02')
              + leccion('a3', '3. Interpretar', C2, '3', b3, apr=3, small='¿Qué soluciones tienen sentido en el problema?', codigo='MAT2-U1-A03')
              + ejercicios() + fuentes([PROG, lt('ae101', 'OpenStax, <i>Álgebra elemental</i>, 10.1 «Resolver ecuaciones cuadráticas usando la propiedad de raíz cuadrada»'), lt('ae104', 'OpenStax, <i>Álgebra elemental</i>, 10.4 «Resolver aplicaciones modeladas por ecuaciones cuadráticas»'), POLYA, PLANTILLA]))
    return pag(1, 2, 'resolucion-de-ecuaciones-cuadraticas-por-transposicion', '1.2 Resolución de ecuaciones cuadráticas por transposición de términos', 'x² = k ⟹ x = ±√k', 'x cuadrada igual a k implica x igual a más menos raíz de k', cuerpo)


def p13():
    b4 = (setdef(r'(x-m)(x-n)=0\iff x=m\ \ \text{o}\ \ x=n')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Propiedad del producto cero', '<p>Si ' + tex(r'P\cdot Q=0') + ', entonces ' + tex('P=0') + ' o ' + tex('Q=0') + '. Por eso se iguala la ecuación a cero, se <b>factoriza</b> y se iguala cada factor a cero.</p>', cita('ae76', 'OpenStax, <i>Álgebra elemental</i>, 7.6') + '.'),
              tarjeta('def', 'Cómo factorizar ' + tex('ax^2+bx+c'),
                      '<ul class="mb-0"><li>' + tex('a=1') + ': dos números con producto ' + tex('c') + ' y suma ' + tex('b') + ': ' + tex('x^2+7x+12=(x+3)(x+4)') + '.</li><li>' + tex(r'a\neq1') + ' (método ' + tex('ac') + '): dos números con producto ' + tex('ac') + ' y suma ' + tex('b') + '; se separa ' + tex('bx') + ' y se agrupa.</li><li>Casos especiales: factor común ' + tex('x(x-5)') + ', diferencia de cuadrados ' + tex('(x-3)(x+3)') + ', TCP ' + tex('(x+4)^2') + '.</li></ul>'),
              tarjeta('alerta', 'Primero iguala a cero', '<p class="mb-0">' + tex('x(x+2)=8') + ' <b>no</b> da ' + tex('x=8') + ' o ' + tex('x+2=8') + ': el producto cero solo funciona con 0. Pasa todo a un lado: ' + tex('x^2+2x-8=0=(x+4)(x-2)') + '.</p>'),
          )
          + lab_sl('lab-fact', 'Explora: el modelo de área de la factorización (animación)', 'Fichas de álgebra: un cuadrado x², rectángulos de x por 1 y cuadritos unitarios acomodados en un rectángulo', vb='0 0 640 270',
                   intro='Las fichas de ' + tex('x^2+(m+n)x+mn') + ' se reacomodan en un rectángulo de lados ' + tex('x+m') + ' y ' + tex('x+n') + ': el área no cambia, solo se escribe como producto.')
          + ejemplo('ej-fact', 'Ejemplo interactivo: resuelve por factorización',
                    '<b>Propuesta inicial:</b> ' + tex('x^2-5x+6=0') + '. Escribe ' + tex('a, b, c') + ' enteros; si el trinomio no se factoriza con enteros, los pasos lo indican.',
                    [campo('a', 'a', '1', ancho='6rem'), campo('b', 'b', '-5', ancho='6rem'), campo('c', 'c', '6', ancho='6rem')],
                    ch=[('x² + 2x − 15', {'a': '1', 'b': '2', 'c': '-15'}), ('2x² + 7x + 3', {'a': '2', 'b': '7', 'c': '3'}), ('x² − 9', {'a': '1', 'b': '0', 'c': '-9'}), ('3x² − 12x', {'a': '3', 'b': '-12', 'c': '0'}), ('x² + x + 1', {'a': '1', 'b': '1', 'c': '1'})], boton='Factorizar'))
    b5 = (setdef(r'x^2+bx+\left(\dfrac{b}{2}\right)^2=\left(x+\dfrac{b}{2}\right)^2')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Completar el trinomio cuadrado perfecto (TCP)',
                      '<ol class="mb-0"><li>Divide entre ' + tex('a') + ' y deja los términos con ' + tex('x') + ' de un lado.</li><li>Suma ' + tex(r'\left(\tfrac{b}{2}\right)^2') + ' (la mitad del coeficiente de ' + tex('x') + ', al cuadrado) en <b>ambos</b> lados.</li><li>Escribe el TCP como binomio al cuadrado.</li><li>Saca raíz cuadrada (' + tex(r'\pm') + ') y despeja.</li></ol>', cita('ae102', 'OpenStax, <i>Álgebra elemental</i>, 10.2') + '.'),
              tarjeta('ctx', 'Por qué se llama «completar el cuadrado»', '<p class="mb-0">' + KHW + ' Las dos franjas de ' + tex('5x') + ' pegadas al cuadrado ' + tex('x^2') + ' forman casi un cuadrado de lado ' + tex('x+5') + '; le falta la esquina de ' + tex('5^2=25') + '. Al sumarla: ' + tex('(x+5)^2=39+25=64') + ', ' + tex('x=3') + '.</p>', mt('khw', 'Al-Khwarizmi')),
          )
          + lab_sl('lab-tcp', 'Explora: el cuadrado de al-Juarismi (animación)', 'Cuadrado x² con dos franjas de b medios por x y la esquina que falta para completar el cuadrado',
                   botones=[('play', '⏵ Completar el cuadrado'), ('reset', 'Reiniciar', 1)])
          + ejemplo('ej-tcp', 'Ejemplo interactivo: completa el TCP',
                    '<b>Propuesta inicial:</b> ' + tex('x^2+10x=39') + ' (la de al-Juarismi), es decir ' + tex('a=1, b=10, c=-39') + '. Usa enteros.',
                    [campo('a', 'a', '1', ancho='6rem'), campo('b', 'b', '10', ancho='6rem'), campo('c', 'c', '-39', ancho='6rem')],
                    ch=[('x² − 6x + 2', {'a': '1', 'b': '-6', 'c': '2'}), ('2x² + 6x − 5', {'a': '2', 'b': '6', 'c': '-5'}), ('x² + 4x + 13', {'a': '1', 'b': '4', 'c': '13'})], boton='Completar'))
    b6 = (setdef(r'ax^2+bx+c=0\;\Longrightarrow\;x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'La fórmula general es el TCP hecho una sola vez', '<p class="mb-0">Si se completa el cuadrado con letras en lugar de números, el resultado sirve para <b>cualquier</b> ecuación cuadrática: no hay que repetir el procedimiento, basta sustituir ' + tex('a, b, c') + '.</p>', cita('ae103', 'OpenStax, <i>Álgebra elemental</i>, 10.3') + '.'),
              tarjeta('alerta', 'Paso delicado', '<p class="mb-0">Al sumar ' + tex(r'\dfrac{b^2}{4a^2}-\dfrac{c}{a}') + ' se usa el denominador común ' + tex('4a^2') + ': queda ' + tex(r'\dfrac{b^2-4ac}{4a^2}') + '. Y ' + tex(r'\sqrt{4a^2}=2|a|') + '; el ' + tex(r'\pm') + ' absorbe el signo.</p>'),
          )
          + ejemplo('ej-deduce', 'Ejemplo interactivo: deduce la fórmula al mismo tiempo que resuelves',
                    '<b>Propuesta inicial:</b> ' + tex('2x^2+3x-2=0') + '. Cada paso muestra la versión general (con letras) y la de tu ecuación (con números).',
                    [campo('a', 'a', '2', ancho='6rem'), campo('b', 'b', '3', ancho='6rem'), campo('c', 'c', '-2', ancho='6rem')],
                    ch=[('x² − 2x − 8', {'a': '1', 'b': '-2', 'c': '-8'}), ('3x² + 5x + 1', {'a': '3', 'b': '5', 'c': '1'})], boton='Deducir'))
    b7 = (setdef(r'x_{1,2}=\dfrac{-\color{#EF6C00}{b}\pm\sqrt{\color{#EF6C00}{b}^2-4\color{#EF6C00}{a}\color{#EF6C00}{c}}}{2\color{#EF6C00}{a}}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Procedimiento', '<ol class="mb-0"><li>Escribe la ecuación como ' + tex('ax^2+bx+c=0') + ' e identifica ' + tex('a,b,c') + ' <b>con su signo</b>.</li><li>Sustituye cada valor entre paréntesis.</li><li>Calcula el discriminante ' + tex('b^2-4ac') + ' y simplifica la raíz.</li><li>Separa las soluciones con ' + tex('+') + ' y con ' + tex('-') + ' y comprueba.</li></ol>', cita('ae103', 'OpenStax, <i>Álgebra elemental</i>, 10.3') + '.'),
              tarjeta('alerta', 'Signos', '<p class="mb-0">Con ' + tex('b=-5') + ': ' + tex('-b=5') + ' y ' + tex('b^2=(-5)^2=25') + ' (no −25). Por eso cada sustitución va <b>entre paréntesis</b>.</p>'),
              tarjeta('ctx', '¿Qué método conviene?', '<ul class="mb-0"><li>Falta ' + tex('bx') + ' → transposición.</li><li>Falta ' + tex('c') + ' o se factoriza fácil → factorización.</li><li>' + tex('a=1') + ' y ' + tex('b') + ' par → TCP.</li><li>En cualquier caso → fórmula general.</li></ul>'),
          )
          + ejemplo('ej-formula', 'Ejemplo interactivo: aplica la fórmula general',
                    '<b>Propuesta inicial:</b> ' + tex('3x^2-5x-2=0') + '. Escribe ' + tex('a, b, c') + ' enteros.',
                    [campo('a', 'a', '3', ancho='6rem'), campo('b', 'b', '-5', ancho='6rem'), campo('c', 'c', '-2', ancho='6rem')],
                    svg('Parábola cuyos cruces con el eje x son las soluciones', '0 0 640 280'),
                    ch=[('x² + 4x − 1', {'a': '1', 'b': '4', 'c': '-1'}), ('−2x² + 3x + 9', {'a': '-2', 'b': '3', 'c': '9'}), ('4x² − 12x + 9', {'a': '4', 'b': '-12', 'c': '9'})]))
    cuerpo = (leccion('a4', '4. Factorización', C1, '4', b4, apr=4, small='Producto cero', codigo='MAT2-U1-A04')
              + leccion('a5', '5. Completar TCP', C2, '5', b5, apr=5, small='Sumar (b/2)² en ambos lados', codigo='MAT2-U1-A05')
              + leccion('a6', '6. Deducir la fórmula', C3, '6', b6, apr=6, small='El TCP con letras da la fórmula general', codigo='MAT2-U1-A06')
              + leccion('a7', '7. Fórmula general', C4, '7', b7, apr=7, small='Sustituir a, b y c entre paréntesis', codigo='MAT2-U1-A07')
              + ejercicios() + fuentes([PROG, lt('ae76', 'OpenStax, <i>Álgebra elemental</i>, 7.6 «Ecuaciones cuadráticas»'), lt('ae102', 'OpenStax, <i>Álgebra elemental</i>, 10.2 «Resolver ecuaciones cuadráticas completando el cuadrado»'), lt('ae103', 'OpenStax, <i>Álgebra elemental</i>, 10.3 «Resolver ecuaciones cuadráticas usando la fórmula cuadrática»'), mt('khw', 'Abu Ja\'far Muhammad ibn Musa Al-Khwarizmi'), ph('area-model-algebra', 'Modelo de área: álgebra'), PLANTILLA]))
    return pag(1, 3, 'metodos-algebraicos-para-resolver-ecuaciones-cuadraticas', '1.3 Métodos algebraicos para resolver ecuaciones cuadráticas', 'factorizar · completar · fórmula', 'Factorizar, completar el cuadrado o usar la fórmula general', cuerpo)


def p14():
    b = (setdef(r'D=b^2-4ac\quad\begin{cases}D>0 & \text{dos soluciones reales distintas}\\ D=0 & \text{una solución real (doble)}\\ D<0 & \text{ninguna real: dos complejas conjugadas}\end{cases}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', '¿Por qué «discrimina»?', '<p class="mb-0">En la fórmula general el único término que puede impedir el cálculo es ' + tex(r'\sqrt{b^2-4ac}') + ': si el radicando es positivo hay dos valores (' + tex('+') + ' y ' + tex('-') + '); si es cero ambos coinciden; si es negativo no hay raíz real. Basta calcular ' + tex('D') + ' para saber cuántas soluciones hay <b>sin resolver</b>.</p>', cita('ae103', 'OpenStax, <i>Álgebra elemental</i>, 10.3') + '.'),
             tarjeta('def', 'Lectura gráfica', '<p class="mb-0">Las soluciones de ' + tex('ax^2+bx+c=0') + ' son los cruces de la parábola ' + tex('y=ax^2+bx+c') + ' con el eje ' + tex('x') + ': dos cruces (' + tex('D>0') + '), la toca en el vértice (' + tex('D=0') + ') o no la toca (' + tex('D<0') + ').</p>'),
             tarjeta('alerta', 'Si a y c tienen signos contrarios…', '<p class="mb-0">…entonces ' + tex('-4ac>0') + ' y ' + tex('D>0') + ' siempre: la ecuación tiene dos soluciones reales. Útil para verificar a ojo.</p>'),
             tarjeta('ctx', 'Números complejos', '<p class="mb-0">Con ' + tex('i^2=-1') + ', ' + tex(r'\sqrt{-16}=4i') + '. Así ' + tex('x^2+2x+5=0') + ' tiene las soluciones ' + tex(r'-1\pm2i') + ', que no son números reales.</p>'),
         )
         + lab_sl('lab-disc', 'Explora: el discriminante y los cruces con el eje x', 'Parábola que se mueve con a, b y c y recta numérica con el valor del discriminante', vb='0 0 640 360')
         + ejemplo('ej-disc', 'Ejemplo interactivo: determina la naturaleza de las soluciones',
                   '<b>Propuesta inicial:</b> ' + tex('x^2-6x+9=0') + '. Escribe ' + tex('a, b, c') + ' enteros.',
                   [campo('a', 'a', '1', ancho='6rem'), campo('b', 'b', '-6', ancho='6rem'), campo('c', 'c', '9', ancho='6rem')],
                   svg('Parábola correspondiente', '0 0 640 260'),
                   ch=[('2x² − 3x − 5', {'a': '2', 'b': '-3', 'c': '-5'}), ('x² + 2x + 5', {'a': '1', 'b': '2', 'c': '5'}), ('−x² + 4x − 4', {'a': '-1', 'b': '4', 'c': '-4'})], boton='Analizar')
         + ejemplo('ej-k', 'Ejemplo interactivo: ¿para qué valores de k hay solución doble?',
                   '<b>Propuesta inicial:</b> ' + tex('x^2+kx+16=0') + '. Escribe ' + tex('a') + ' y ' + tex('c') + ' (enteros con el mismo signo).',
                   [campo('a', 'a', '1', ancho='6rem'), campo('c', 'c', '16', ancho='6rem')], boton='Buscar k'))
    cuerpo = leccion('a8', '8. Discriminante', C1, '8', b, apr=8, small='D = b² − 4ac', codigo='MAT2-U1-A08') + ejercicios() + fuentes(
        [PROG, lt('ae103', 'OpenStax, <i>Álgebra elemental</i>, 10.3 (uso del discriminante)'), lt('ae105', 'OpenStax, <i>Álgebra elemental</i>, 10.5 «Graficar ecuaciones cuadráticas»'), ph('graphing-quadratics', 'Graficando cuadráticas'), PLANTILLA])
    return pag(1, 4, 'discriminante-y-naturaleza-de-las-soluciones', '1.4 Discriminante y naturaleza de las soluciones', 'D = b² − 4ac', 'D igual a b cuadrada menos 4ac', cuerpo)


PAGINAS = [p11, p12, p13, p14]

# =============================================================== UNIDAD 2 · Funciones cuadráticas
FQ = cita('pc32', 'OpenStax, <i>Precálculo 2ed</i>, 3.2 «Funciones cuadráticas»')


def p21():
    b = (setdef(r'f(x)=ax^2+bx+c,\qquad a\neq0')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Función cuadrática', '<p>Una <b>función cuadrática</b> asigna a cada ' + tex(r'\color{#1565C0}{x}') + ' el valor ' + tex(r'\color{#2E7D32}{f(x)}=ax^2+bx+c') + ' con ' + tex(r'a\neq0') + '. Aparece cuando la cantidad que nos interesa es el <b>producto de dos cantidades que cambian a la vez</b> (largo y ancho, precio y número de ventas) o cuando hay aceleración constante.</p>', FQ + '; ' + cita('au52', 'OpenStax, <i>Álgebra universitaria</i>, 5.2') + '.'),
             tarjeta('def', 'Cómo obtener el modelo', '<ol class="mb-0"><li>Nombra la variable independiente ' + tex(r'\color{#1565C0}{x}') + ' (lo que se elige o transcurre).</li><li>Expresa las demás cantidades con ' + tex('x') + ' usando los datos (perímetro, total, velocidad).</li><li>Escribe la cantidad de interés como función de ' + tex('x') + ' y desarrolla.</li><li>Indica el <b>dominio</b> que tiene sentido en la situación.</li></ol>'),
             tarjeta('ctx', 'Tres situaciones típicas', '<ul class="mb-0"><li>Área con 40 m de cerca: ' + tex('A(x)=x(20-x)=-x^2+20x') + '.</li><li>Altura de un balón: ' + tex(r'h(t)=h_0+v_0t-4.9t^2') + ' (' + tex(r'\tfrac{1}{2}g') + ' con ' + tex(r'g\approx9.8\ \text{m/s}^2') + ').</li><li>Ingreso: ' + tex('I(x)=(\\text{precio})(\\text{ventas})') + '.</li></ul>'),
             tarjeta('alerta', 'El dominio lo pone el contexto', '<p class="mb-0">' + tex('A(x)=x(20-x)') + ' está definida para todo real, pero un lado mide entre 0 y 20 m: el dominio del modelo es ' + tex('0<x<20') + '.</p>'),
         )
         + lab_sl('lab-tiro', 'Explora: el balón y su gráfica altura–tiempo (animación)', 'Balón lanzado hacia arriba y gráfica de su altura contra el tiempo', botones=[('play', '⏵ Lanzar'), ('reset', 'Reiniciar', 1)])
         + lab_sl('lab-perim', 'Explora: rectángulos con el mismo perímetro', 'Rectángulo de perímetro fijo y gráfica de su área contra la base', botones=[('play', '⏵ Recorrer bases'), ('reset', 'Reiniciar', 1)])
         + ejemplo('ej-modelo', 'Ejemplo interactivo: obtén el modelo cuadrático',
                   '<b>Propuesta inicial:</b> con <span class="c-par">40</span> m de malla se cerca un terreno rectangular. Elige otra situación o cambia los datos; los pasos construyen ' + tex('f(x)=ax^2+bx+c') + ' y su dominio.',
                   [campo('tipo', 'Situación', [('perim', 'Rectángulo con perímetro p'), ('rio', 'Corral junto a un río con p m de malla'), ('tiro', 'Balón: altura inicial p m, velocidad q m/s'), ('ingreso', 'Ingreso: precio p, ventas q, cada $1 de aumento vende r menos'), ('suma', 'Dos números que suman p: su producto')], 'select', ancho='24rem'),
                    campo('p', 'p', '40', ancho='7rem'), campo('q', 'q', '0', ancho='7rem'), campo('r', 'r', '0', ancho='7rem')],
                   svg('Gráfica del modelo en su dominio', '0 0 640 280'), boton='Modelar'))
    cuerpo = leccion('a1', '1. Modelo', C1, '1', b, apr=1, small='Situación → f(x) = ax² + bx + c', codigo='MAT2-U2-A01') + ejercicios() + fuentes(
        [PROG, 'OpenStax. ' + enlace(U['pc32'], '<i>Precálculo 2ed</i>, 3.2 «Funciones cuadráticas»') + '.', lt('au52', 'OpenStax, <i>Álgebra universitaria</i>, 5.2 «Funciones cuadráticas»'), ph('projectile-motion', 'Movimiento de proyectiles'), POLYA, PLANTILLA])
    return pag(2, 1, 'modelo-de-funcion-cuadratica', '2.1 Modelo de función cuadrática', 'A(x) = x(20 − x)', 'A de x igual a x por 20 menos x', cuerpo)


def p22():
    b = (setdef(r'\Delta y=\text{constante}\Rightarrow\text{lineal}\qquad \Delta^2 y=\text{constante}\neq0\Rightarrow\text{cuadrática}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Diferencias finitas', '<p>Con valores de ' + tex('x') + ' <b>igualmente espaciados</b> (paso ' + tex('h') + '), las <b>primeras diferencias</b> son ' + tex(r'\Delta y=y_{k+1}-y_k') + ' y las <b>segundas</b>, ' + tex(r'\Delta^2y=\Delta y_{k+1}-\Delta y_k') + '. En ' + tex('y=ax^2+bx+c') + ': ' + tex(r'\Delta^2 y=2ah^2') + ', así que ' + tex(r'a=\dfrac{\Delta^2y}{2h^2}') + '.</p>', 'Programa de Estudio de Matemáticas II (2024), Unidad 2, temática «Variación lineal y cuadrática».'),
             tarjeta('ej', 'Ejemplo', '<p class="mb-0">' + tex('y=x^2') + ': 0, 1, 4, 9, 16 → Δy: 1, 3, 5, 7 → Δ²y: 2, 2, 2. Constante ' + tex('2=2(1)(1)^2') + ', así que ' + tex('a=1') + '.</p>'),
             tarjeta('ctx', 'En el CCH', '<p class="mb-0">Al medir cuánto ha caído una canica cada 0.1 s, las distancias no crecen igual, pero sus <b>incrementos</b> sí crecen igual: es la huella de la variación cuadrática.</p>'),
             tarjeta('alerta', 'Condición indispensable', '<p class="mb-0">Si los valores de ' + tex('x') + ' no están igualmente espaciados, las diferencias no sirven para clasificar. Ordénalos y revisa el paso antes de calcular.</p>'),
         )
         + explora('lab-dif', 'Explora: calcula las diferencias paso a paso (animación)', '<div class="tb"></div>' + btns(('chk', '⏵ Calcular diferencias'), ('otra', '↻ Otra tabla', 1)) + svg('Puntos de la tabla y barras de las primeras diferencias', '0 0 640 260') + '<div class="mx-resumen" aria-live="polite"></div>')
         + ejemplo('ej-tabla', 'Ejemplo interactivo: analiza tu tabla y encuentra el modelo',
                   '<b>Propuesta inicial:</b> distancia que cae una canica: con ' + tex('x') + ' = 0, 1, 2, 3, 4, 5 (décimas de segundo) recorre 0, 0.049, 0.196, 0.441, 0.784, 1.225 m. Separa los valores con punto y coma.',
                   [campo('xs', 'Valores de x', '0; 1; 2; 3; 4; 5', ancho='16rem'), campo('ys', 'Valores de y', '0; 0.049; 0.196; 0.441; 0.784; 1.225', ancho='22rem')],
                   svg('Gráfica de los puntos y del modelo', '0 0 640 280'),
                   ch=[('Lineal', {'xs': '1; 2; 3; 4; 5', 'ys': '7; 10; 13; 16; 19'}), ('Cuadrática', {'xs': '-2; -1; 0; 1; 2; 3', 'ys': '11; 4; 1; 2; 7; 16'}), ('Paso 2', {'xs': '0; 2; 4; 6; 8', 'ys': '3; 1; 7; 21; 43'}), ('Exponencial', {'xs': '0; 1; 2; 3; 4', 'ys': '1; 2; 4; 8; 16'})], boton='Analizar'))
    cuerpo = leccion('a2', '2. Diferencias finitas', C2, '2', b, apr=2, small='Primeras y segundas diferencias', codigo='MAT2-U2-A02') + ejercicios() + fuentes([PROG, 'OpenStax. ' + enlace(U['pc32'], '<i>Precálculo 2ed</i>, 3.2') + '.', PLANTILLA])
    return pag(2, 2, 'variacion-lineal-y-cuadratica', '2.2 Variación lineal y cuadrática', 'Δ²y = 2ah²', 'Segundas diferencias igual a 2 a h cuadrada', cuerpo)


def p23():
    b3 = (setdef(r'\text{verbal}\ \leftrightarrow\ \text{tabla}\ \leftrightarrow\ \text{gráfica}\ \leftrightarrow\ f(x)=ax^2+bx+c')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Cuatro representaciones de la misma función', '<ul class="mb-0"><li><b>Verbal:</b> «el área de un cuadrado menos el doble de su lado».</li><li><b>Algebraica:</b> ' + tex('f(x)=x^2-2x') + '.</li><li><b>Tabla:</b> parejas ' + tex('(x,f(x))') + '.</li><li><b>Gráfica:</b> la curva llamada <b>parábola</b>.</li></ul>', FQ + '.'),
              tarjeta('alerta', 'Al sustituir, paréntesis', '<p class="mb-0">' + tex('f(-3)=(-3)^2-2(-3)=9+6=15') + '. Sin paréntesis se obtiene el error ' + tex('-3^2=-9') + '.</p>'),
          )
          + lab_sl('lab-repr', 'Explora: la misma función en tabla, sustitución y gráfica (animación)', 'Punto que recorre la parábola sincronizado con la tabla de valores', botones=[('play', '⏵ Recorrer'), ('reset', 'Reiniciar', 1)], extra='<div class="tb mt-2"></div>')
          + ejemplo('ej-tabla', 'Ejemplo interactivo: de la expresión a la tabla y a la gráfica',
                    '<b>Propuesta inicial:</b> ' + tex('f(x)=x^2-2x-3') + ' con ' + tex('x') + ' de −2 a 4. Escribe ' + tex('a, b, c') + ' y el intervalo.',
                    [campo('a', 'a', '1', ancho='5rem'), campo('b', 'b', '-2', ancho='5rem'), campo('c', 'c', '-3', ancho='5rem'), campo('x0', 'Desde x =', '-2', ancho='6rem'), campo('x1', 'hasta x =', '4', ancho='6rem')],
                    svg('Puntos de la tabla que se van colocando en la gráfica', '0 0 640 280'), boton='Tabular'))
    b4 = (setdef(r'V\!\left(-\dfrac{b}{2a},\ f\!\left(-\dfrac{b}{2a}\right)\right)\qquad x=-\dfrac{b}{2a}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Elementos de la parábola', '<ul class="mb-0"><li><b>Vértice</b> ' + tex('V(h,k)') + ': punto más bajo (mínimo) o más alto (máximo), con ' + tex(r'h=-\tfrac{b}{2a}') + ', ' + tex('k=f(h)') + '.</li><li><b>Eje de simetría</b>: la recta ' + tex('x=h') + '.</li><li><b>Concavidad</b>: hacia arriba si ' + tex('a>0') + ', hacia abajo si ' + tex('a<0') + '.</li><li><b>Ordenada al origen</b>: ' + tex('(0,c)') + '.</li><li><b>Ceros</b>: abscisas donde ' + tex('f(x)=0') + '.</li><li><b>Dominio</b> ' + tex(r'\mathbb{R}') + '; <b>rango</b> ' + tex(r'[k,\infty)') + ' o ' + tex(r'(-\infty,k]') + '.</li></ul>', cita('ai97', 'OpenStax, <i>Álgebra intermedia</i>, 9.7') + '; ' + FQ + '.'),
              tarjeta('ctx', 'Simetría útil', '<p class="mb-0">Si ' + tex('f(1)=f(5)') + ', el eje de simetría está a la mitad: ' + tex('x=3') + '. Puntos a la misma distancia del eje tienen la misma altura.</p>'),
          )
          + explora('lab-elem', 'Explora: los elementos de la parábola', '<div class="ctl mx-ctl"></div><div class="d-flex flex-wrap gap-2 mt-2 sel" role="group" aria-label="Elementos">'
                    + ''.join(f'<button type="button" class="btn-lab btn-lab--sec" data-el="{k}" aria-pressed="false">{t}</button>' for k, t in [('vert', 'Vértice'), ('eje', 'Eje de simetría'), ('conc', 'Concavidad'), ('oy', 'Ordenada al origen'), ('ceros', 'Ceros'), ('rango', 'Dominio y rango')])
                    + '</div>' + svg('Parábola con el elemento seleccionado resaltado', '0 0 640 320') + '<div class="mx-resumen" aria-live="polite"></div>')
          + ejemplo('ej-elem', 'Ejemplo interactivo: encuentra todos los elementos',
                    '<b>Propuesta inicial:</b> ' + tex('f(x)=-x^2+4x+5') + '. Escribe ' + tex('a, b, c') + ' enteros.',
                    [campo('a', 'a', '-1', ancho='6rem'), campo('b', 'b', '4', ancho='6rem'), campo('c', 'c', '5', ancho='6rem')],
                    svg('Parábola con sus elementos', '0 0 640 280'),
                    ch=[('2x² − 8x + 3', {'a': '2', 'b': '-8', 'c': '3'}), ('x² + 6x + 9', {'a': '1', 'b': '6', 'c': '9'}), ('−3x² + 2', {'a': '-3', 'b': '0', 'c': '2'})], boton='Analizar'))
    cuerpo = (leccion('a3', '3. Representaciones', C1, '3', b3, apr=3, small='Verbal, tabla, gráfica y expresión algebraica', codigo='MAT2-U2-A03')
              + leccion('a4', '4. Elementos', C2, '4', b4, apr=4, small='Vértice, eje, concavidad, ceros, ordenada, dominio y rango', codigo='MAT2-U2-A04')
              + ejercicios() + fuentes([PROG, 'OpenStax. ' + enlace(U['pc32'], '<i>Precálculo 2ed</i>, 3.2') + '.', lt('ai97', 'OpenStax, <i>Álgebra intermedia</i>, 9.7 «Graficar funciones cuadráticas usando propiedades»'), ph('graphing-quadratics', 'Graficando cuadráticas'), PLANTILLA]))
    return pag(2, 3, 'definicion-de-funcion-cuadratica-y-elementos-de-su-grafica', '2.3 Definición de función cuadrática y elementos de su gráfica', 'V(h, k) · x = h', 'Vértice h k y eje x igual a h', cuerpo)


def p24():
    b = (setdef(r'y=\color{#EF6C00}{a}(x-\color{#EF6C00}{h})^2+\color{#EF6C00}{k}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Efecto de cada parámetro', '<ul class="mb-0"><li><b>' + tex('a') + '</b>: si ' + tex('|a|>1') + ' la parábola se cierra (estiramiento vertical); si ' + tex('0<|a|<1') + ' se abre; si ' + tex('a<0') + ' se refleja hacia abajo.</li><li><b>' + tex('h') + '</b>: traslada ' + tex('h') + ' unidades a la derecha (' + tex('h>0') + ') o a la izquierda (' + tex('h<0') + ').</li><li><b>' + tex('k') + '</b>: traslada ' + tex('k') + ' unidades hacia arriba o hacia abajo.</li></ul>', cita('ai97', 'OpenStax, <i>Álgebra intermedia</i>, 9.8 (transformaciones)') + '; ' + FQ + '.'),
             tarjeta('alerta', 'El signo de h engaña', '<p class="mb-0">' + tex('y=(x+3)^2') + ' se desplaza a la <b>izquierda</b>: ' + tex('x+3=x-(-3)') + ', así que ' + tex('h=-3') + '.</p>'),
             tarjeta('def', 'En la forma general', '<p class="mb-0">En ' + tex('y=ax^2+bx+c') + ': ' + tex('a') + ' tiene el mismo efecto; ' + tex('c') + ' es la ordenada al origen; al mover ' + tex('b') + ' el vértice recorre la parábola ' + tex('y=-ax^2+c') + '.</p>'),
             tarjeta('ctx', 'Compara con PhET', '<p class="mb-0">La simulación «Graficando cuadráticas» permite mover ' + tex('a, b, c') + ' o ' + tex('a, h, k') + ' y ver la parábola: úsala para comprobar tus predicciones.</p>', ph('graphing-quadratics', 'Graficando cuadráticas')),
         )
         + lab_sl('lab-param', 'Explora: de y = x² a y = a(x − h)² + k (animación por etapas)', 'Parábola base punteada y parábola transformada', botones=[('play', '⏵ Transformar paso a paso')], vb='0 0 640 340')
         + lab_sl('lab-abc', 'Explora: ¿qué hace b? El vértice deja un rastro', 'Parábola y ax cuadrada más bx más c y el camino que sigue su vértice al cambiar b', botones=[('play', '⏵ Variar b'), ('reset', 'Borrar rastro', 1)], vb='0 0 640 340')
         + ejemplo('ej-transf', 'Ejemplo interactivo: describe las transformaciones',
                   '<b>Propuesta inicial:</b> ' + tex('y=-2(x-3)^2+4') + '. Escribe ' + tex('a, h, k') + '.',
                   [campo('a', 'a', '-2', ancho='6rem'), campo('h', 'h', '3', ancho='6rem'), campo('k', 'k', '4', ancho='6rem')],
                   svg('Parábola base y transformada', '0 0 640 300'),
                   ch=[('½(x + 4)² − 3', {'a': '1/2', 'h': '-4', 'k': '-3'}), ('3x² − 5', {'a': '3', 'h': '0', 'k': '-5'}), ('−(x − 1)²', {'a': '-1', 'h': '1', 'k': '0'})], boton='Describir'))
    cuerpo = leccion('a5', '5. Parámetros', C1, '5', b, apr=5, small='a abre o cierra y refleja; h y k trasladan', codigo='MAT2-U2-A05') + ejercicios() + fuentes(
        [PROG, 'OpenStax. ' + enlace(U['pc32'], '<i>Precálculo 2ed</i>, 3.2') + '.', lt('ai97', 'OpenStax, <i>Álgebra intermedia</i>, cap. 9'), ph('graphing-quadratics', 'Graficando cuadráticas'), PLANTILLA])
    return pag(2, 4, 'representacion-analitica-y-grafica-de-la-funcion-cuadratica', '2.4 Representación analítica y gráfica de la función cuadrática', 'y = a(x − h)² + k', 'y igual a a por x menos h al cuadrado más k', cuerpo)


def p25():
    b = (setdef(r'f(x_0)=0\iff ax_0^2+bx_0+c=0\qquad f(x)=a(x-x_1)(x-x_2)')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Ceros, raíces e intersecciones', '<p>Los <b>ceros</b> de ' + tex('f') + ' son las soluciones (<b>raíces</b>) de ' + tex('f(x)=0') + '; si son reales, ' + tex('(x_1,0)') + ' y ' + tex('(x_2,0)') + ' son los puntos donde la gráfica <b>corta al eje de las abscisas</b>. Con ellos: ' + tex('f(x)=a(x-x_1)(x-x_2)') + ' (forma factorizada).</p>', FQ + '.'),
             tarjeta('def', 'Discriminante y gráfica', '<table class="tabla-mx"><thead><tr><th>' + tex('D') + '</th><th>Raíces</th><th>Cortes con el eje x</th></tr></thead><tbody><tr><td>' + tex('D>0') + '</td><td>reales distintas</td><td>dos</td></tr><tr><td>' + tex('D=0') + '</td><td>real doble</td><td>uno (vértice)</td></tr><tr><td>' + tex('D<0') + '</td><td>complejas conjugadas ' + tex(r'p\pm qi') + '</td><td>ninguno</td></tr></tbody></table>'),
             tarjeta('ctx', 'Las raíces complejas también dicen algo', '<p class="mb-0">Si las raíces son ' + tex(r'p\pm qi') + ', la parte real ' + tex('p') + ' es la abscisa del vértice (el eje de simetría), aunque la parábola no toque el eje ' + tex('x') + '.</p>'),
             tarjeta('alerta', 'Cero no es ordenada al origen', '<p class="mb-0">La ordenada al origen es ' + tex('f(0)=c') + ' (corte con el eje ' + tex('y') + '); los ceros son los ' + tex('x') + ' con ' + tex('f(x)=0') + ' (cortes con el eje ' + tex('x') + ').</p>'),
         )
         + explora('lab-ceros', 'Explora: cuando la parábola se despega del eje x, las raíces se vuelven complejas (animación)',
                   '<div class="ctl mx-ctl"></div>' + btns(('play', '⏵ Subir la parábola'), ('reset', 'Reiniciar', 1)) + '<div class="mx-grid2"><div>' + svg('Parábola que sube y sus cortes con el eje x', '0 0 420 320') + '</div><div>' + svg('Plano complejo con las dos raíces', '0 0 320 320', extra=' style="max-width:300px;display:block;margin:auto"') + '</div></div><div class="mx-resumen" aria-live="polite"></div>')
         + ejemplo('ej-ceros', 'Ejemplo interactivo: ceros, intersecciones y forma factorizada',
                   '<b>Propuesta inicial:</b> ' + tex('f(x)=2x^2-2x-12') + '. Escribe ' + tex('a, b, c') + ' enteros.',
                   [campo('a', 'a', '2', ancho='6rem'), campo('b', 'b', '-2', ancho='6rem'), campo('c', 'c', '-12', ancho='6rem')],
                   svg('Parábola y sus ceros', '0 0 640 280'),
                   ch=[('x² + 4x + 13', {'a': '1', 'b': '4', 'c': '13'}), ('x² − 6x + 9', {'a': '1', 'b': '-6', 'c': '9'}), ('−x² + 2x + 2', {'a': '-1', 'b': '2', 'c': '2'})], boton='Calcular'))
    cuerpo = leccion('a6', '6. Ceros', C1, '6', b, apr=6, small='Intersecciones con el eje x y naturaleza de las raíces', codigo='MAT2-U2-A06') + ejercicios() + fuentes(
        [PROG, 'OpenStax. ' + enlace(U['pc32'], '<i>Precálculo 2ed</i>, 3.2') + '.', lt('ae105', 'OpenStax, <i>Álgebra elemental</i>, 10.5 «Graficar ecuaciones cuadráticas»'), ph('graphing-quadratics', 'Graficando cuadráticas'), PLANTILLA])
    return pag(2, 5, 'ceros-de-la-funcion-soluciones-reales-o-complejas', '2.5 Ceros de la función. Soluciones reales o complejas', 'f(x) = 0', 'f de x igual a cero', cuerpo)


def p26():
    b = (setdef(r'ax^2+bx+c=a\left(x+\dfrac{b}{2a}\right)^2+\dfrac{4ac-b^2}{4a}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Método', '<ol class="mb-0"><li>Factoriza ' + tex('a') + ' en los términos con ' + tex('x') + ': ' + tex(r'a\left(x^2+\tfrac{b}{a}x\right)+c') + '.</li><li>Dentro del paréntesis suma y resta ' + tex(r'\left(\tfrac{b}{2a}\right)^2') + ' (no cambia el valor).</li><li>Agrupa el TCP: ' + tex(r'\left(x+\tfrac{b}{2a}\right)^2') + '.</li><li>Saca el término que se restó multiplicándolo por ' + tex('a') + ' y simplifica.</li></ol>', cita('ai97', 'OpenStax, <i>Álgebra intermedia</i>, 9.8') + '; ' + FQ + '.'),
             tarjeta('ej', 'Ejemplo', '<p class="mb-0">' + tex(r'2x^2-12x+13=2(x^2-6x)+13=2(x^2-6x+9-9)+13=2(x-3)^2-18+13=2(x-3)^2-5') + '. Vértice ' + tex('(3,-5)') + '.</p>'),
             tarjeta('alerta', 'El paso que más se olvida', '<p class="mb-0">El número que se resta <b>dentro</b> del paréntesis queda multiplicado por ' + tex('a') + ' al salir: en el ejemplo es ' + tex(r'2\cdot 9=18') + ', no 9.</p>'),
             tarjeta('ctx', 'Para qué sirve', '<p class="mb-0">En la forma estándar se leen el vértice, el eje, el valor máximo o mínimo y el rango sin más cálculos.</p>'),
         )
         + lab_sl('lab-std', 'Explora: misma parábola, dos expresiones (animación)', 'Parábola con su vértice y las dos formas de su expresión', botones=[('play', '⏵ Completar el cuadrado')], vb='0 0 640 320')
         + ejemplo('ej-std', 'Ejemplo interactivo: de la forma general a la estándar',
                   '<b>Propuesta inicial:</b> ' + tex('y=2x^2-12x+13') + '. Escribe ' + tex('a, b, c') + ' (enteros o fracciones).',
                   [campo('a', 'a', '2', ancho='6rem'), campo('b', 'b', '-12', ancho='6rem'), campo('c', 'c', '13', ancho='6rem')],
                   svg('Parábola y su vértice', '0 0 640 260'),
                   ch=[('x² + 5x + 1', {'a': '1', 'b': '5', 'c': '1'}), ('−3x² + 6x + 2', {'a': '-3', 'b': '6', 'c': '2'}), ('½x² − 2x', {'a': '1/2', 'b': '-2', 'c': '0'})], boton='Transformar')
         + ejemplo('ej-inv', 'Ejemplo interactivo: de la forma estándar a la general',
                   '<b>Propuesta inicial:</b> ' + tex('y=3(x+1)^2-7') + '. Escribe ' + tex('a, h, k') + ' de ' + tex('y=a(x-h)^2+k') + '.',
                   [campo('a', 'a', '3', ancho='6rem'), campo('h', 'h', '-1', ancho='6rem'), campo('k', 'k', '-7', ancho='6rem')], boton='Desarrollar'))
    cuerpo = leccion('a7', '7. Forma estándar', C1, '7', b, apr=7, small='Completar el TCP en la función', codigo='MAT2-U2-A07') + ejercicios() + fuentes(
        [PROG, 'OpenStax. ' + enlace(U['pc32'], '<i>Precálculo 2ed</i>, 3.2') + '.', lt('ae102', 'OpenStax, <i>Álgebra elemental</i>, 10.2 (completar el cuadrado)'), PLANTILLA])
    return pag(2, 6, 'forma-estandar-de-la-funcion-cuadratica', '2.6 Forma estándar de la función cuadrática', 'y = a(x − h)² + k', 'Forma estándar', cuerpo)


def p27():
    b = (setdef(r'a<0:\ \text{máximo } f(h)\qquad a>0:\ \text{mínimo } f(h)\qquad h=-\dfrac{b}{2a}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Optimizar con el vértice', '<ol class="mb-0"><li>Escribe la cantidad a optimizar como función cuadrática de una variable (usa la condición del problema para eliminar la otra).</li><li>Calcula ' + tex(r'h=-\tfrac{b}{2a}') + ' (donde se alcanza el óptimo) y ' + tex('k=f(h)') + ' (el valor óptimo).</li><li>Revisa que ' + tex('h') + ' esté en el dominio y responde con unidades.</li></ol>', cita('ai97', 'OpenStax, <i>Álgebra intermedia</i>, 9.7 «aplicaciones máximas y mínimas»') + '; ' + FQ + '.'),
             tarjeta('ctx', 'Resultado clásico', '<p class="mb-0">Entre todos los rectángulos con el mismo perímetro, el de mayor área es el <b>cuadrado</b>: ' + tex('A(x)=x(\\tfrac{P}{2}-x)') + ' tiene su vértice en ' + tex(r'x=\tfrac{P}{4}') + '.</p>'),
             tarjeta('alerta', '¿Máximo o mínimo?', '<p class="mb-0">Lo decide el signo de ' + tex('a') + ', no el problema: si te piden un máximo y ' + tex('a>0') + ', revisa el modelo.</p>'),
         )
         + lab_sl('lab-corral', 'Explora: el corral junto al río (animación)', 'Corral rectangular junto a un río y gráfica de su área', botones=[('play', '⏵ Probar anchos'), ('reset', 'Reiniciar', 1)], vb='0 0 640 300')
         + ejemplo('ej-opt', 'Ejemplo interactivo: resuelve un problema de máximos y mínimos',
                   '<b>Propuesta inicial:</b> con <span class="c-par">80</span> m de malla se cerca un corral rectangular junto a un río (el lado del río no se cerca). ¿Qué medidas dan el área máxima?',
                   [campo('tipo', 'Problema', [('rio', 'Corral junto al río con p m de malla'), ('perim', 'Rectángulo de perímetro p'), ('tiro', 'Proyectil: altura inicial p, velocidad q'), ('ingreso', 'Ingreso: precio p, ventas q, por $1 más vende r menos'), ('suma', 'Dos números que suman p con producto máximo'), ('dif', 'Dos números que difieren p con producto mínimo')], 'select', ancho='24rem'),
                    campo('p', 'p', '80', ancho='7rem'), campo('q', 'q', '0', ancho='7rem'), campo('r', 'r', '0', ancho='7rem')],
                   svg('Gráfica de la función a optimizar con su vértice', '0 0 640 280'), boton='Optimizar'))
    cuerpo = leccion('a8', '8. Máximos y mínimos', C1, '8', b, apr=8, small='El vértice da el valor óptimo', codigo='MAT2-U2-A08') + ejercicios() + fuentes(
        [PROG, lt('ai97', 'OpenStax, <i>Álgebra intermedia</i>, 9.7 «Resolver aplicaciones máximas y mínimas»'), 'OpenStax. ' + enlace(U['pc32'], '<i>Precálculo 2ed</i>, 3.2') + '.', POLYA, PLANTILLA])
    return pag(2, 7, 'aplicacion-de-funciones-cuadraticas', '2.7 Aplicación de funciones cuadráticas', 'máx f(h) · mín f(h)', 'Máximo o mínimo en el vértice', cuerpo)


PAGINAS += [p21, p22, p23, p24, p25, p26, p27]

# =============================================================== UNIDAD 3 · Geometría plana
FAF1 = cita('af1', 'Africk, <i>Geometría</i>, cap. 1 «Líneas, ángulos y triángulos»') + ' (LibreTexts Español)'
FAF7 = cita('af7', 'Africk, <i>Geometría</i>, cap. 7 «Polígonos y círculos regulares»') + ' (LibreTexts Español)'
FJOY = cita('joyce1', 'Euclides, <i>Elementos</i>, libro I (ed. D. E. Joyce)')
AFR1 = 'Africk, H. <i>Geometría</i>. LibreTexts Español: ' + enlace(U['af1'], 'cap. 1 «Líneas, ángulos y triángulos»') + '.'
AFR7 = 'Africk, H. <i>Geometría</i>. LibreTexts Español: ' + enlace(U['af7'], 'cap. 7 «Polígonos y círculos regulares»') + '.'


def p31():
    b = (setdef(r'\text{definiciones}+\text{postulados}+\text{nociones comunes}\;\Longrightarrow\;\text{teoremas}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('ctx', 'Antes de los griegos: geometría práctica', '<p class="mb-0">«Geometría» significa <i>medida de la tierra</i>. En Egipto y Mesopotamia se calculaban áreas de terrenos y volúmenes para construir y cobrar impuestos. La tablilla babilónica <b>Plimpton 322</b> (hacia 1800 a. n. e.) contiene una tabla relacionada con ternas pitagóricas, más de mil años antes de Pitágoras.</p>', enlace(U['plimpton'], 'Plimpton 322') + ' (Wikipedia).'),
             tarjeta('def', 'Grecia: de usar a demostrar', '<p class="mb-0">A <b>Tales de Mileto</b> (siglo VI a. n. e.) se le atribuyen las primeras demostraciones; la escuela de <b>Pitágoras</b> buscó explicar el mundo con números y figuras. Una afirmación pasa a ser <b>teorema</b> solo cuando se deduce de otras ya aceptadas.</p>', mt('thales', 'Thales of Miletus') + ' ' + mt('pyth', 'Pythagoras of Samos')),
             tarjeta('def', 'Euclides y los <i>Elementos</i>', '<p class="mb-0">Hacia el 300 a. n. e., en Alejandría, <b>Euclides</b> ordenó la geometría conocida en los <i>Elementos</i>, 13 libros. El libro I parte de <b>23 definiciones</b>, <b>5 postulados</b> y <b>5 nociones comunes</b>, y deduce sus proposiciones una tras otra: es el <b>método axiomático</b>.</p>', mt('euclid', 'Euclid of Alexandria') + ' ' + FJOY + '.'),
             tarjeta('alerta', 'Postulado, noción común, teorema', '<ul class="mb-0"><li><b>Postulado:</b> lo que se acepta sin demostrar sobre las figuras («trazar una recta entre dos puntos»).</li><li><b>Noción común:</b> verdad general («cosas iguales a una misma cosa son iguales entre sí»).</li><li><b>Teorema / proposición:</b> se demuestra.</li></ul>'),
             tarjeta('ctx', 'El quinto postulado', '<p class="mb-0">El postulado de las paralelas parecía demasiado complicado para ser «evidente». En el siglo XIX, al sustituirlo por otros, Lobachevski, Bolyai y Riemann crearon <b>geometrías no euclidianas</b>, igualmente coherentes.</p>', mt('euclid', 'Euclid of Alexandria')),
         )
         + explora('lab-linea', 'Explora: línea del tiempo de la geometría', '<p>Pulsa (o enfoca con el teclado) cada hito.</p>' + svg('Línea del tiempo con hitos de la historia de la geometría', '0 0 640 200') + '<div class="mx-resumen" aria-live="polite"></div>')
         + lab_cons('lab-post', 'Explora: los cinco postulados de Euclides (animación)', 'Ilustración animada de cada postulado de Euclides', intro='Elige un postulado y avanza: cada uno dice qué se puede hacer con regla (sin marcas) y compás.')
         + ejemplo('ej-prop1', 'Ejemplo interactivo: la proposición I.1 de Euclides sobre tu segmento',
                   '<b>Propuesta inicial:</b> construir un <b>triángulo equilátero</b> sobre un segmento ' + tex(r'\overline{AB}') + ' de <span class="c-par">5</span> cm. Cambia la longitud; cada paso cita el postulado o la noción común que lo justifica.',
                   [campo('ab', 'Longitud de AB (cm)', '5', ancho='9rem')], svg('Construcción de la proposición I.1', '0 0 640 300'), boton='Construir'))
    cuerpo = leccion('a1', '1. Historia', C1, '1', b, apr=1, small='Del uso práctico al método axiomático de Euclides', codigo='MAT2-U3-A01') + ejercicios() + fuentes(
        [PROG, mt('euclid', 'Euclid of Alexandria'), mt('thales', 'Thales of Miletus'), mt('pyth', 'Pythagoras of Samos'), JOYCE, enlace(U['plimpton'], 'Plimpton 322') + '. Wikipedia (consultado en 2026).', PLANTILLA])
    return pag(3, 1, 'historia-de-la-geometria', '3.1 Historia de la geometría', 'Euclides · <i>Elementos</i>', 'Euclides, Elementos', cuerpo)


def p32():
    b = (setdef(r'A\qquad \overleftrightarrow{AB}\qquad \overline{AB}\qquad \overrightarrow{AB}\qquad \angle ABC\qquad \ell_1\cap\ell_2=\{P\}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Elementos y notación', '<table class="tabla-mx"><thead><tr><th>Elemento</th><th>Característica</th><th>Notación</th></tr></thead><tbody>'
                     '<tr><td>Punto</td><td>indica una posición; no tiene dimensiones</td><td>' + tex('A') + '</td></tr>'
                     '<tr><td>Recta</td><td>se extiende sin fin en ambos sentidos; por dos puntos pasa una sola</td><td>' + tex(r'\overleftrightarrow{AB}') + '</td></tr>'
                     '<tr><td>Segmento</td><td>parte de la recta entre dos extremos; tiene longitud</td><td>' + tex(r'\overline{AB}') + '</td></tr>'
                     '<tr><td>Semirrecta (rayo)</td><td>tiene origen y se extiende sin fin en un sentido</td><td>' + tex(r'\overrightarrow{AB}') + '</td></tr>'
                     '<tr><td>Ángulo</td><td>dos semirrectas con el mismo origen (vértice)</td><td>' + tex(r'\angle ABC') + '</td></tr>'
                     '<tr><td>Plano</td><td>superficie llana sin fin</td><td>' + tex(r'\Pi') + '</td></tr></tbody></table>', 'Euclides, <i>Elementos</i>, libro I, def. 1–4 y 8; ' + FAF1 + '.'),
             tarjeta('def', 'Posiciones de dos rectas en el plano', '<ul class="mb-0"><li><b>Secantes:</b> se cortan en un punto.</li><li><b>Perpendiculares:</b> secantes que forman ángulos rectos (' + tex(r'\perp') + ').</li><li><b>Paralelas:</b> no se cortan aunque se prolonguen (' + tex(r'\parallel') + ').</li></ul>'),
             tarjeta('alerta', 'Cuidado con la notación', '<p class="mb-0">' + tex(r'\overline{AB}') + ' es un objeto (el segmento) y ' + tex('AB') + ' es un número (su longitud). ' + tex(r'\overrightarrow{AB}\neq\overrightarrow{BA}') + ': cambian el origen y el sentido.</p>'),
             tarjeta('ctx', 'En el CCH', '<p class="mb-0">Un rayo láser del laboratorio sugiere una semirrecta; el borde de un pizarrón, un segmento; el cruce de dos pasillos, un punto de intersección.</p>'),
         )
         + explora('lab-elem', 'Explora: mueve los puntos y observa', '<p>Arrastra ' + tex('A, B, C, D') + ' (o usa las flechas). Elige qué trazar con ' + tex('A, B') + '.</p><div class="d-flex flex-wrap gap-2 sel mb-2" role="group" aria-label="Elemento"></div>' + svg('Puntos movibles con recta, segmento o semirrecta e intersección', '0 0 640 340') + '<div class="mx-resumen" aria-live="polite"></div>')
         + ejemplo('ej-cuenta', 'Ejemplo interactivo: ¿cuántos segmentos, semirrectas y rectas?',
                   '<b>Propuesta inicial:</b> <span class="c-par">5</span> puntos sobre una misma recta. Cambia la cantidad o colócalos sin que haya tres alineados.',
                   [campo('n', 'Número de puntos', '5', ancho='8rem'), campo('tipo', 'Posición', [('lin', 'Sobre una misma recta'), ('gen', 'Tres nunca alineados')], 'select', ancho='14rem')],
                   svg('Puntos y segmentos que se van trazando', '0 0 640 260'), boton='Contar')
         + ejemplo('ej-inter', 'Ejemplo interactivo: ¿se cortan las rectas AB y CD?',
                   '<b>Propuesta inicial:</b> ' + tex('A(0,1),\\ B(4,3),\\ C(1,5),\\ D(3,-1)') + '. Escribe las coordenadas.',
                   [campo('ax', 'Aₓ', '0', ancho='4.5rem'), campo('ay', 'A_y', '1', ancho='4.5rem'), campo('bx', 'Bₓ', '4', ancho='4.5rem'), campo('by', 'B_y', '3', ancho='4.5rem'), campo('cx', 'Cₓ', '1', ancho='4.5rem'), campo('cy', 'C_y', '5', ancho='4.5rem'), campo('dx', 'Dₓ', '3', ancho='4.5rem'), campo('dy', 'D_y', '-1', ancho='4.5rem')],
                   svg('Rectas AB y CD y su intersección', '0 0 640 300'),
                   ch=[('Paralelas', {'ax': '0', 'ay': '0', 'bx': '2', 'by': '1', 'cx': '0', 'cy': '3', 'dx': '4', 'dy': '5'}), ('Perpendiculares', {'ax': '0', 'ay': '0', 'bx': '2', 'by': '1', 'cx': '0', 'cy': '4', 'dx': '2', 'dy': '0'})], boton='Analizar'))
    cuerpo = leccion('a2', '2. Elementos básicos', C2, '2', b, apr=2, small='Punto, recta, segmento, semirrecta, ángulo e intersección', codigo='MAT2-U3-A02') + ejercicios() + fuentes([PROG, AFR1, JOYCE, PLANTILLA])
    return pag(3, 2, 'elementos-basicos-de-geometria-plana', '3.2 Elementos básicos de geometría plana', 'A · AB̅ · AB⃗', 'Punto, segmento y semirrecta', cuerpo)


def p33():
    b = (setdef(r'\text{regla (sin marcas)}+\text{compás}\;\Longrightarrow\;\text{mediatriz, bisectriz, perpendicular, paralela}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Las herramientas de Euclides', '<p class="mb-0">La <b>regla</b> solo traza la recta que pasa por dos puntos (postulados 1 y 2); el <b>compás</b> traza circunferencias con un centro y un radio (postulado 3) y permite <b>transportar distancias</b>. Medir con transportador o con las marcas de la regla <b>no</b> está permitido.</p>', FJOY + ', proposiciones I.1–I.3, I.9–I.12, I.31.'),
             tarjeta('def', 'Conceptos que se definen al construir', '<ul class="mb-0"><li><b>Mediatriz</b> de ' + tex(r'\overline{AB}') + ': recta perpendicular por su punto medio; sus puntos equidistan de ' + tex('A') + ' y ' + tex('B') + '.</li><li><b>Bisectriz</b> de un ángulo: semirrecta que lo divide en dos ángulos congruentes; sus puntos equidistan de los lados.</li><li><b>Perpendicular</b> y <b>paralela</b> por un punto dado.</li></ul>'),
             tarjeta('ctx', 'Por qué funcionan', '<p class="mb-0">Cada construcción produce triángulos <b>congruentes</b> (lados iguales por ser radios del mismo arco). En la Unidad 4 se argumenta su validez con los criterios LLL y LAL.</p>'),
             tarjeta('alerta', 'Error frecuente', '<p class="mb-0">En la mediatriz, la abertura del compás debe ser <b>mayor que la mitad</b> de ' + tex('AB') + '; si no, los arcos no se cortan.</p>'),
         )
         + lab_cons('lab-cons', 'Explora: construcciones paso a paso (animación)', 'Construcción con regla y compás paso a paso', intro='Elige una construcción; los arcos de compás se dibujan en morado y el resultado en guinda.')
         + ejemplo('ej-med', 'Ejemplo interactivo: traza la mediatriz de tu segmento',
                   '<b>Propuesta inicial:</b> ' + tex('A(1,1)') + ', ' + tex('B(7,3)') + ' y abertura del compás <span class="c-par">5</span>. Los pasos calculan dónde se cortan los arcos y comprueban que equidistan.',
                   [campo('ax', 'Aₓ', '1', ancho='5rem'), campo('ay', 'A_y', '1', ancho='5rem'), campo('bx', 'Bₓ', '7', ancho='5rem'), campo('by', 'B_y', '3', ancho='5rem'), campo('r', 'Abertura r', '5', ancho='6rem')],
                   svg('Construcción de la mediatriz en el plano cartesiano', '0 0 640 320'), boton='Construir'))
    cuerpo = leccion('a3', '3. Construcciones', C3, '3', b, apr=3, small='Mediatriz, bisectriz, perpendiculares, paralelas y copias', codigo='MAT2-U3-A03') + ejercicios() + fuentes([PROG, JOYCE, AFR1, PLANTILLA])
    return pag(3, 3, 'construcciones-con-regla-y-compas', '3.3 Construcciones con regla y compás', 'regla + compás', 'Regla y compás', cuerpo)


def p34():
    b = (setdef(r'\alpha+\beta=90^\circ\ (\text{complementarios})\qquad \alpha+\beta=180^\circ\ (\text{suplementarios})')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Por su medida', '<table class="tabla-mx"><tbody><tr><td>Agudo</td><td>' + tex(r'0^\circ<\alpha<90^\circ') + '</td></tr><tr><td>Recto</td><td>' + tex(r'\alpha=90^\circ') + '</td></tr><tr><td>Obtuso</td><td>' + tex(r'90^\circ<\alpha<180^\circ') + '</td></tr><tr><td>Llano</td><td>' + tex(r'\alpha=180^\circ') + '</td></tr><tr><td>Cóncavo (entrante)</td><td>' + tex(r'180^\circ<\alpha<360^\circ') + '</td></tr><tr><td>Perigonal</td><td>' + tex(r'\alpha=360^\circ') + '</td></tr></tbody></table>', FAF1 + '; Euclides, <i>Elementos</i>, I def. 10–12.'),
             tarjeta('def', 'Por su relación con otros', '<ul class="mb-0"><li><b>Consecutivos:</b> comparten vértice y un lado.</li><li><b>Adyacentes:</b> consecutivos cuyos lados no comunes son semirrectas opuestas: suman 180°.</li><li><b>Complementarios / suplementarios:</b> suman 90° / 180°.</li><li><b>Opuestos por el vértice:</b> los lados de uno prolongan los del otro; son iguales.</li></ul>'),
             tarjeta('ej', 'Por qué los opuestos por el vértice son iguales', '<p class="mb-0">' + tex(r'\alpha+\beta=180^\circ') + ' y ' + tex(r'\alpha\prime+\beta=180^\circ') + ' (adyacentes). Por la noción común 1, ' + tex(r'\alpha=180^\circ-\beta=\alpha\prime') + '. (Euclides I.15)</p>'),
             tarjeta('alerta', 'Complemento solo de agudos', '<p class="mb-0">Un ángulo de 120° no tiene complemento (daría −30°); su suplemento es 60°.</p>'),
         )
         + lab_sl('lab-giro', 'Explora: una semirrecta que gira (animación)', 'Ángulo que crece de 0 a 360 grados con su clasificación', botones=[('play', '⏵ Girar'), ('reset', 'Reiniciar', 1)], vb='0 0 640 300')
         + lab_sl('lab-ang', 'Explora: dos rectas que se cortan', 'Dos rectas secantes con sus cuatro ángulos', vb='0 0 640 280')
         + ejemplo('ej-ang', 'Ejemplo interactivo: clasifica y relaciona un ángulo',
                   '<b>Propuesta inicial:</b> ' + tex(r'\alpha=35^\circ') + '. Escribe cualquier medida entre 0° y 360°.',
                   [campo('a', 'α (grados)', '35', ancho='8rem')], svg('Ángulo con su complemento y su suplemento', '0 0 640 260'),
                   ch=[('90°', {'a': '90'}), ('128.5°', {'a': '128.5'}), ('250°', {'a': '250'})], boton='Analizar')
         + ejemplo('ej-ecang', 'Ejemplo interactivo: ángulos con expresiones algebraicas',
                   '<b>Propuesta inicial:</b> dos ángulos <b>suplementarios</b> miden ' + tex('(3x+10)^\\circ') + ' y ' + tex('(2x-5)^\\circ') + '.',
                   [campo('rel', 'Relación', [('sup', 'Suplementarios (suman 180°)'), ('comp', 'Complementarios (suman 90°)'), ('op', 'Opuestos por el vértice (iguales)')], 'select', ancho='18rem'),
                    campo('a1', 'a₁', '3', ancho='5rem'), campo('b1', 'b₁', '10', ancho='5rem'), campo('a2', 'a₂', '2', ancho='5rem'), campo('b2', 'b₂', '-5', ancho='5rem')], boton='Resolver'))
    cuerpo = leccion('a4', '4. Ángulos', C1, '4', b, apr=4, small='Por su medida y por su relación con otros', codigo='MAT2-U3-A04') + ejercicios() + fuentes([PROG, AFR1, JOYCE, PLANTILLA])
    return pag(3, 4, 'angulos-clasificacion', '3.4 Ángulos: clasificación', 'agudo · recto · obtuso', 'Agudo, recto, obtuso', cuerpo)


def p35():
    b5 = (setdef(r'\ell_1\parallel\ell_2\;\Longrightarrow\;\angle1=\angle5,\ \angle3=\angle5\ldots')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Los ocho ángulos', '<p>Una <b>transversal</b> corta a dos rectas y forma 8 ángulos: <b>internos</b> (entre las rectas: 3, 4, 5, 6) y <b>externos</b> (1, 2, 7, 8). Parejas:</p><ul class="mb-0"><li><b>Correspondientes:</b> misma posición en cada cruce (1–5, 2–6, 3–7, 4–8).</li><li><b>Alternos internos:</b> 3–5, 4–6. <b>Alternos externos:</b> 1–7, 2–8.</li><li><b>Colaterales (conjugados) internos:</b> 4–5, 3–6; <b>externos:</b> 1–8, 2–7.</li></ul>', FAF1 + '.'),
              tarjeta('ctx', 'En el plantel', '<p class="mb-0">Las líneas de un estacionamiento son paralelas y el pasillo que las cruza es la transversal: todas las rayas forman el mismo ángulo con él.</p>'),
          )
          + explora('lab-par', 'Explora: identifica las parejas de ángulos', '<div class="d-flex flex-wrap gap-2 sel mb-2" role="group" aria-label="Pareja de ángulos"></div><div class="ctl mx-ctl"></div>' + svg('Dos paralelas cortadas por una transversal con los ocho ángulos', '0 0 640 300') + '<div class="mx-resumen" aria-live="polite"></div>')
          + ejemplo('ej-par', 'Ejemplo interactivo: calcula un ángulo a partir de otro',
                    '<b>Propuesta inicial:</b> ' + tex(r'\angle 1=65^\circ') + '; ¿cuánto mide ' + tex(r'\angle 6') + '?',
                    [campo('v', 'Medida conocida (°)', '65', ancho='9rem'), campo('m', 'Ángulo conocido', [(str(i), f'∠{i}') for i in range(1, 9)], 'select', ancho='8rem'), campo('n', 'Ángulo buscado', [(str(i), f'∠{i}') for i in [6, 1, 2, 3, 4, 5, 7, 8]], 'select', ancho='8rem')],
                    svg('Paralelas y transversal con los dos ángulos', '0 0 640 280'), boton='Calcular'))
    b6 = (setdef(r'\angle\text{ correspondientes iguales}\iff \ell_1\parallel\ell_2')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Teorema de las paralelas', '<p class="mb-0">Si dos rectas paralelas son cortadas por una transversal, los ángulos correspondientes son iguales, los alternos (internos y externos) son iguales y los colaterales son suplementarios.</p>', 'Euclides, <i>Elementos</i>, I.29 (usa el quinto postulado); ' + FJOY + '.'),
              tarjeta('def', 'Teorema inverso (recíproco)', '<p class="mb-0">Si al cortar dos rectas con una transversal un par de ángulos <b>alternos internos</b> (o correspondientes) son iguales, o un par de colaterales internos suman 180°, entonces las rectas son <b>paralelas</b>. (Euclides I.27 y I.28)</p>'),
              tarjeta('alerta', 'No confundir', '<p class="mb-0">El teorema parte de «son paralelas» y concluye igualdades; el inverso parte de una igualdad y concluye «son paralelas». Sirve para <b>comprobar</b> paralelismo.</p>'),
          )
          + lab_sl('lab-inv', 'Explora: gira la segunda recta hasta que sean paralelas (animación)', 'Dos rectas y una transversal; la segunda recta gira', botones=[('play', '⏵ Girar r₂')], vb='0 0 640 300')
          + ejemplo('ej-alg', 'Ejemplo interactivo: ángulos con expresiones algebraicas',
                    '<b>Propuesta inicial:</b> ' + tex(r'\ell_1\parallel\ell_2') + '; dos ángulos <b>alternos internos</b> miden ' + tex('(4x-12)^\\circ') + ' y ' + tex('(2x+30)^\\circ') + '.',
                    [campo('rel', 'Pareja', [('igu', 'Correspondientes o alternos (iguales)'), ('sup', 'Colaterales (suplementarios)')], 'select', ancho='18rem'),
                     campo('a1', 'a₁', '4', ancho='5rem'), campo('b1', 'b₁', '-12', ancho='5rem'), campo('a2', 'a₂', '2', ancho='5rem'), campo('b2', 'b₂', '30', ancho='5rem')], boton='Resolver'))
    cuerpo = (leccion('a5', '5. Ángulos entre paralelas', C2, '5', b5, apr=5, small='Correspondientes, alternos y colaterales', codigo='MAT2-U3-A05')
              + leccion('a6', '6. Teorema e inverso', C3, '6', b6, apr=6, small='Paralelas ⇔ ángulos correspondientes iguales', codigo='MAT2-U3-A06')
              + ejercicios() + fuentes([PROG, AFR1, JOYCE, PLANTILLA]))
    return pag(3, 5, 'angulos-entre-rectas-paralelas-cortadas-por-una-transversal', '3.5 Ángulos entre rectas paralelas cortadas por una transversal', 'ℓ₁ ∥ ℓ₂', 'Rectas paralelas', cuerpo)


def p36():
    b = (setdef(r'c^2=a^2+b^2\ \text{rectángulo}\qquad c^2>a^2+b^2\ \text{obtusángulo}\qquad c^2<a^2+b^2\ \text{acutángulo}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Por sus lados', '<ul class="mb-0"><li><b>Equilátero:</b> tres lados iguales.</li><li><b>Isósceles:</b> al menos dos lados iguales.</li><li><b>Escaleno:</b> tres lados distintos.</li></ul>', 'Euclides, <i>Elementos</i>, I def. 20–21; ' + FAF1 + '.'),
             tarjeta('def', 'Por sus ángulos', '<ul class="mb-0"><li><b>Acutángulo:</b> tres ángulos agudos.</li><li><b>Rectángulo:</b> un ángulo recto (sus lados son catetos e hipotenusa).</li><li><b>Obtusángulo:</b> un ángulo obtuso.</li></ul><p class="mb-0 mt-1">Con los lados (' + tex('c') + ' el mayor) se decide comparando ' + tex('c^2') + ' con ' + tex('a^2+b^2') + '.</p>'),
             tarjeta('alerta', 'Combinaciones imposibles', '<p class="mb-0">No existe un triángulo equilátero rectángulo ni uno con dos ángulos obtusos: los ángulos suman 180°.</p>'),
         )
         + explora('lab-tri', 'Explora: arrastra los vértices y clasifica', '<p>Mueve ' + tex('A, B, C') + '; la clasificación se actualiza al instante.</p>' + svg('Triángulo con vértices movibles, sus lados y ángulos', '0 0 640 340') + '<div class="mx-resumen" aria-live="polite"></div>')
         + ejemplo('ej-clas', 'Ejemplo interactivo: clasifica un triángulo por sus lados',
                   '<b>Propuesta inicial:</b> lados de <span class="c-par">6</span>, <span class="c-par">8</span> y <span class="c-par">10</span> cm.',
                   [campo('a', 'a', '6', ancho='6rem'), campo('b', 'b', '8', ancho='6rem'), campo('c', 'c', '10', ancho='6rem')], svg('Triángulo construido con esos lados', '0 0 640 260'),
                   ch=[('5, 5, 5', {'a': '5', 'b': '5', 'c': '5'}), ('5, 5, 8', {'a': '5', 'b': '5', 'c': '8'}), ('4, 6, 9', {'a': '4', 'b': '6', 'c': '9'}), ('5, 6, 7', {'a': '5', 'b': '6', 'c': '7'})], boton='Clasificar'))
    cuerpo = leccion('a7', '7. Clasificación', C1, '7', b, apr=7, small='Por sus lados y por sus ángulos', codigo='MAT2-U3-A07') + ejercicios() + fuentes([PROG, AFR1, JOYCE, PLANTILLA])
    return pag(3, 6, 'clasificacion-de-los-triangulos', '3.6 Clasificación de los triángulos', 'equilátero · isósceles · escaleno', 'Equilátero, isósceles, escaleno', cuerpo)


def p37():
    b = (setdef(r'a<b+c,\qquad b<a+c,\qquad c<a+b')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Desigualdad del triángulo', '<p class="mb-0">En todo triángulo, la suma de dos lados cualesquiera es mayor que el tercero. Recíprocamente, con tres segmentos que cumplen las tres desigualdades sí se construye un triángulo (con compás). Basta revisar que el <b>lado mayor</b> sea menor que la suma de los otros dos.</p>', 'Euclides, <i>Elementos</i>, I.20 y I.22; ' + FJOY + '.'),
             tarjeta('ctx', 'Interpretación', '<p class="mb-0">«La línea recta es el camino más corto»: ir de ' + tex('A') + ' a ' + tex('B') + ' pasando por ' + tex('C') + ' nunca es más corto que ir directo.</p>'),
             tarjeta('alerta', 'Caso límite', '<p class="mb-0">Si ' + tex('c=a+b') + ', los arcos apenas se tocan sobre el segmento: los tres puntos quedan alineados y <b>no</b> hay triángulo (sería «degenerado»).</p>'),
             tarjeta('def', 'Rango del tercer lado', '<p class="mb-0">Si dos lados miden ' + tex('a') + ' y ' + tex('b') + ', el tercero cumple ' + tex(r'|a-b|<c<a+b') + '.</p>'),
         )
         + lab_sl('lab-des', 'Explora: ¿se cortan los arcos? (animación con compás)', 'Base y arcos de compás con radios a y b', botones=[('play', '⏵ Trazar con compás')], vb='0 0 640 300')
         + ejemplo('ej-des', 'Ejemplo interactivo: ¿se puede construir el triángulo?',
                   '<b>Propuesta inicial:</b> segmentos de <span class="c-par">3</span>, <span class="c-par">4</span> y <span class="c-par">8</span> cm.',
                   [campo('a', 'a', '3', ancho='6rem'), campo('b', 'b', '4', ancho='6rem'), campo('c', 'c', '8', ancho='6rem')], svg('Intento de construcción', '0 0 640 260'),
                   ch=[('5, 7, 10', {'a': '5', 'b': '7', 'c': '10'}), ('2, 3, 5', {'a': '2', 'b': '3', 'c': '5'}), ('6, 6, 11.9', {'a': '6', 'b': '6', 'c': '11.9'})], boton='Revisar')
         + ejemplo('ej-rango', 'Ejemplo interactivo: ¿entre qué valores está el tercer lado?',
                   '<b>Propuesta inicial:</b> dos lados de <span class="c-par">7</span> y <span class="c-par">12</span> cm.',
                   [campo('a', 'a', '7', ancho='6rem'), campo('b', 'b', '12', ancho='6rem')], boton='Calcular'))
    cuerpo = leccion('a8', '8. Desigualdad', C1, '8', b, apr=8, small='Cada lado es menor que la suma de los otros dos', codigo='MAT2-U3-A08') + ejercicios() + fuentes([PROG, JOYCE, AFR1, PLANTILLA])
    return pag(3, 7, 'desigualdad-del-triangulo', '3.7 Desigualdad del triángulo', 'c < a + b', 'c menor que a más b', cuerpo)


def p38():
    b = (setdef(r'\angle A+\angle B+\angle C=180^\circ\qquad \text{ext}_C=\angle A+\angle B')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Teorema: suma de ángulos interiores', '<p class="mb-0"><b>Demostración.</b> Por ' + tex('C') + ' traza la paralela a ' + tex(r'\overline{AB}') + ' (postulado 5). Los ángulos que forma con ' + tex(r'\overline{CA}') + ' y ' + tex(r'\overline{CB}') + ' son <b>alternos internos</b> de ' + tex(r'\angle A') + ' y ' + tex(r'\angle B') + ', así que son iguales a ellos. Junto con ' + tex(r'\angle C') + ' forman un ángulo llano: ' + tex(r'\angle A+\angle B+\angle C=180^\circ') + '. ∎</p>', 'Euclides, <i>Elementos</i>, I.32; ' + FJOY + '.'),
             tarjeta('def', 'Ángulo exterior', '<p class="mb-0">El ángulo formado por un lado y la prolongación de otro mide ' + tex(r'180^\circ-\angle C') + ', que es igual a ' + tex(r'\angle A+\angle B') + ': <b>cada ángulo exterior es igual a la suma de los dos interiores no adyacentes</b>. Los tres exteriores (uno por vértice) suman 360°.</p>'),
             tarjeta('ej', 'Consecuencias', '<ul class="mb-0"><li>En un triángulo rectángulo, los ángulos agudos son complementarios.</li><li>Cada ángulo del equilátero mide 60°.</li><li>Un triángulo tiene a lo más un ángulo recto u obtuso.</li></ul>'),
         )
         + explora('lab-suma', 'Explora: demostración con la paralela (arrastra los vértices)', '<div class="d-flex flex-wrap gap-2 mb-2"><button type="button" class="btn-lab btn-lab--sec" data-tg="par" aria-pressed="false">Paralela por C</button><button type="button" class="btn-lab btn-lab--sec" data-tg="ext" aria-pressed="false">Ángulo exterior en C</button></div>' + svg('Triángulo con vértices movibles y sus ángulos', '0 0 640 340') + '<div class="mx-resumen" aria-live="polite"></div>')
         + lab_sl('lab-corte', 'Explora: corta las esquinas y júntalas (animación)', 'Los tres ángulos del triángulo se trasladan para formar un ángulo llano', botones=[('play', '⏵ Juntar los ángulos'), ('reset', 'Reiniciar', 1)], vb='0 0 640 300')
         + ejemplo('ej-tri', 'Ejemplo interactivo: ángulos de un triángulo',
                   '<b>Propuesta inicial:</b> ' + tex(r'\angle A=48^\circ') + ' y ' + tex(r'\angle B=67^\circ') + '. Calcula ' + tex(r'\angle C') + ' y los ángulos exteriores.',
                   [campo('A', '∠A (°)', '48', ancho='7rem'), campo('B', '∠B (°)', '67', ancho='7rem')], svg('Triángulo con sus ángulos interiores y exteriores', '0 0 640 280'), boton='Calcular'))
    cuerpo = leccion('a9', '9. Propiedades', C1, '9', b, apr=9, small='Suma de ángulos interiores y ángulo exterior', codigo='MAT2-U3-A09') + ejercicios() + fuentes([PROG, JOYCE, AFR1, PLANTILLA])
    return pag(3, 8, 'propiedades-del-triangulo', '3.8 Propiedades del triángulo', '∠A + ∠B + ∠C = 180°', 'La suma de los ángulos es 180 grados', cuerpo)


def p39():
    b = (setdef(r'\text{medianas}\to G\qquad\text{mediatrices}\to O\qquad\text{bisectrices}\to I\qquad\text{alturas}\to H')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Rectas y puntos notables', '<table class="tabla-mx"><thead><tr><th>Recta</th><th>Definición</th><th>Punto</th></tr></thead><tbody>'
                     '<tr><td>Mediana</td><td>vértice → punto medio del lado opuesto</td><td><b>Baricentro</b> ' + tex('G') + ': centro de gravedad; divide cada mediana en razón 2 : 1</td></tr>'
                     '<tr><td>Mediatriz</td><td>perpendicular a un lado por su punto medio</td><td><b>Circuncentro</b> ' + tex('O') + ': equidista de los vértices (circunferencia circunscrita)</td></tr>'
                     '<tr><td>Bisectriz</td><td>divide un ángulo interior en dos iguales</td><td><b>Incentro</b> ' + tex('I') + ': equidista de los lados (circunferencia inscrita)</td></tr>'
                     '<tr><td>Altura</td><td>perpendicular de un vértice al lado opuesto o a su prolongación</td><td><b>Ortocentro</b> ' + tex('H') + '</td></tr></tbody></table>', FAF1 + '; ' + FAF7 + '.'),
             tarjeta('ctx', 'Dónde quedan', '<ul class="mb-0"><li>' + tex('G') + ' e ' + tex('I') + ' siempre quedan dentro.</li><li>' + tex('O') + ' y ' + tex('H') + ' quedan fuera en un obtusángulo; en un rectángulo, ' + tex('O') + ' es el punto medio de la hipotenusa y ' + tex('H') + ' el vértice del ángulo recto.</li><li>' + tex('O, G, H') + ' están alineados (recta de Euler).</li></ul>'),
             tarjeta('alerta', 'Mediana ≠ mediatriz', '<p class="mb-0">Ambas pasan por el punto medio de un lado, pero la mediana llega al vértice opuesto y la mediatriz es perpendicular al lado. Solo coinciden si el triángulo es isósceles respecto a ese lado.</p>'),
         )
         + explora('lab-not', 'Explora: rectas y puntos notables (arrastra los vértices)', '<div class="d-flex flex-wrap gap-2 mb-2">' + ''.join(f'<button type="button" class="btn-lab btn-lab--sec" data-tg="{k}" aria-pressed="false">{t}</button>' for k, t in [('med', 'Medianas'), ('mtz', 'Mediatrices'), ('bis', 'Bisectrices'), ('alt', 'Alturas')]) + '</div>' + svg('Triángulo con rectas notables y sus puntos de intersección', '0 0 640 360') + '<div class="mx-resumen" aria-live="polite"></div>')
         + ejemplo('ej-not', 'Ejemplo interactivo: calcula los puntos notables con coordenadas',
                   '<b>Propuesta inicial:</b> ' + tex('A(0,0),\\ B(8,0),\\ C(2,6)') + '.',
                   [campo('ax', 'Aₓ', '0', ancho='5rem'), campo('ay', 'A_y', '0', ancho='5rem'), campo('bx', 'Bₓ', '8', ancho='5rem'), campo('by', 'B_y', '0', ancho='5rem'), campo('cx', 'Cₓ', '2', ancho='5rem'), campo('cy', 'C_y', '6', ancho='5rem')],
                   svg('Triángulo con baricentro, circuncentro y ortocentro', '0 0 640 320'),
                   ch=[('Rectángulo', {'ax': '0', 'ay': '0', 'bx': '6', 'by': '0', 'cx': '0', 'cy': '4'}), ('Obtusángulo', {'ax': '0', 'ay': '0', 'bx': '8', 'by': '0', 'cx': '-2', 'cy': '3'})], boton='Calcular'))
    cuerpo = leccion('a10', '10. Rectas notables', C1, '10', b, apr=10, small='Medianas, mediatrices, bisectrices y alturas', codigo='MAT2-U3-A10') + ejercicios() + fuentes([PROG, AFR1, AFR7, PLANTILLA])
    return pag(3, 9, 'rectas-notables-del-triangulo', '3.9 Rectas notables del triángulo', 'G · O · I · H', 'Baricentro, circuncentro, incentro y ortocentro', cuerpo)


def p310():
    b = (setdef(r'S_i=(n-2)\cdot180^\circ\qquad S_e=360^\circ\qquad d=\dfrac{n(n-3)}{2}\qquad A=\dfrac{P\cdot a}{2}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Polígonos', '<p class="mb-0">Figura plana cerrada formada por segmentos (lados) que solo se tocan en sus extremos. Es <b>convexo</b> si todos sus ángulos interiores miden menos de 180° (cóncavo si alguno mide más) y <b>regular</b> si tiene lados y ángulos iguales.</p>', FAF7 + '.'),
             tarjeta('def', 'Propiedades', '<ul class="mb-0"><li>Desde un vértice salen ' + tex('n-3') + ' diagonales que forman ' + tex('n-2') + ' triángulos: ' + tex(r'S_i=(n-2)180^\circ') + '.</li><li>Total de diagonales: ' + tex(r'\dfrac{n(n-3)}{2}') + '.</li><li>Ángulos exteriores (uno por vértice): suman 360°.</li><li>Regular: ángulo interior ' + tex(r'\dfrac{(n-2)180^\circ}{n}') + ', exterior ' + tex(r'\dfrac{360^\circ}{n}') + ', área ' + tex(r'\dfrac{P\cdot a}{2}') + ' (' + tex('a') + ' = apotema).</li></ul>'),
             tarjeta('ctx', 'Fórmula de Herón', '<p class="mb-0">Herón de Alejandría (siglo I) dio el área de un triángulo con sus lados: ' + tex(r'A=\sqrt{s(s-a)(s-b)(s-c)}') + ', ' + tex(r's=\tfrac{a+b+c}{2}') + '.</p>', mt('heron', 'Heron of Alexandria')),
             tarjeta('alerta', 'Diagonales', '<p class="mb-0">Cada vértice se une con todos menos consigo mismo y sus dos vecinos (' + tex('n-3') + '), y cada diagonal se contó dos veces: por eso se divide entre 2.</p>'),
         )
         + lab_sl('lab-pol', 'Explora: triangulación de un polígono regular (animación)', 'Polígono regular con las diagonales desde un vértice', botones=[('play', '⏵ Triangular')], vb='0 0 640 320')
         + ejemplo('ej-pol', 'Ejemplo interactivo: propiedades de un polígono regular',
                   '<b>Propuesta inicial:</b> hexágono regular de lado <span class="c-par">4</span> cm.',
                   [campo('n', 'Número de lados n', '6', ancho='8rem'), campo('l', 'Lado (cm)', '4', ancho='7rem')], svg('Polígono regular con apotema', '0 0 640 280'),
                   ch=[('Pentágono, 5 cm', {'n': '5', 'l': '5'}), ('Octágono, 3 cm', {'n': '8', 'l': '3'}), ('Dodecágono, 2 cm', {'n': '12', 'l': '2'})], boton='Calcular')
         + ejemplo('ej-heron', 'Ejemplo interactivo: área con la fórmula de Herón',
                   '<b>Propuesta inicial:</b> lados de 13, 14 y 15 cm.',
                   [campo('a', 'a', '13', ancho='6rem'), campo('b', 'b', '14', ancho='6rem'), campo('c', 'c', '15', ancho='6rem')], boton='Calcular'))
    cuerpo = leccion('a11', '11. Polígonos', C1, '11', b, apr=11, small='Ángulos, diagonales, perímetro y área', codigo='MAT2-U3-A11') + ejercicios() + fuentes([PROG, AFR7, mt('heron', 'Heron of Alexandria'), PLANTILLA])
    return pag(3, 10, 'poligonos', '3.10 Polígonos', 'Sᵢ = (n − 2)·180°', 'Suma de ángulos interiores', cuerpo)


def p311():
    b12 = (setdef(r'\text{radio}\quad\text{diámetro}=2r\quad\text{cuerda}\quad\text{arco}\quad\text{secante}\quad\text{tangente}\perp\text{radio}')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Circunferencia y círculo', '<p class="mb-0">La <b>circunferencia</b> es el conjunto de puntos del plano a la misma distancia ' + tex('r') + ' (radio) de un punto fijo (centro). El <b>círculo</b> es la región que encierra.</p>', 'Euclides, <i>Elementos</i>, I def. 15–18; ' + FAF7 + '.'),
               tarjeta('def', 'Rectas y segmentos notables', '<ul class="mb-0"><li><b>Radio</b>: del centro a la circunferencia.</li><li><b>Cuerda</b>: une dos puntos de la circunferencia; el <b>diámetro</b> es la cuerda que pasa por el centro.</li><li><b>Arco</b>: parte de la circunferencia.</li><li><b>Secante</b>: corta en dos puntos. <b>Tangente</b>: toca en uno y es perpendicular al radio en ese punto.</li></ul>'),
               tarjeta('ctx', 'Encontrar el centro perdido', '<p class="mb-0">Las mediatrices de dos cuerdas no paralelas se cortan en el centro: así se localiza el centro de un plato roto.</p>'),
           )
           + lab_cons('lab-circ', 'Explora: elementos de la circunferencia y construcciones (animación)', 'Circunferencia con el elemento elegido')
           )
    b13 = (setdef(r'P=2\pi r=\pi d\qquad A=\pi r^2')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'El número π', '<p class="mb-0">En toda circunferencia el cociente entre su longitud y su diámetro es el mismo número, ' + tex(r'\pi\approx3.14159') + '. Por eso ' + tex(r'P=\pi d=2\pi r') + '.</p>', FAF7 + '.'),
               tarjeta('def', '¿Por qué ' + tex(r'A=\pi r^2') + '?', '<p class="mb-0">Si el círculo se corta en muchos sectores y se acomodan alternados, forman casi un paralelogramo de base ' + tex(r'\tfrac{P}{2}=\pi r') + ' y altura ' + tex('r') + ': su área es ' + tex(r'\pi r\cdot r=\pi r^2') + '.</p>'),
               tarjeta('alerta', 'Unidades', '<p class="mb-0">El perímetro se mide en cm; el área en cm². Si se duplica el radio, el perímetro se duplica pero el área se <b>cuadruplica</b>.</p>'),
           )
           + lab_sl('lab-pi', 'Explora: desenrolla la circunferencia (animación)', 'Circunferencia que rueda y se desenrolla sobre una recta', botones=[('play', '⏵ Desenrollar')], vb='0 0 640 240')
           + lab_sl('lab-sect', 'Explora: del círculo a un «paralelogramo» (animación)', 'Sectores del círculo reacomodados alternadamente', botones=[('play', '⏵ Reacomodar')], vb='0 0 640 260')
           + ejemplo('ej-circ', 'Ejemplo interactivo: de un dato a todos los demás',
                     '<b>Propuesta inicial:</b> radio de <span class="c-par">7</span> cm. Elige qué dato conoces.',
                     [campo('tipo', 'Dato conocido', [('r', 'Radio r'), ('d', 'Diámetro d'), ('P', 'Perímetro P'), ('A', 'Área A')], 'select', ancho='12rem'), campo('v', 'Valor', '7', ancho='8rem')],
                     svg('Círculo con radio, diámetro y área', '0 0 640 240'), boton='Calcular'))
    cuerpo = (leccion('a12', '12. Elementos', C1, '12', b12, apr=12, small='Radio, cuerda, diámetro, arco, secante y tangente', codigo='MAT2-U3-A12')
              + leccion('a13', '13. Perímetro y área', C2, '13', b13, apr=13, small='P = 2πr · A = πr²', codigo='MAT2-U3-A13')
              + ejercicios() + fuentes([PROG, AFR7, JOYCE, PLANTILLA]))
    return pag(3, 11, 'circulo-y-circunferencia', '3.11 Círculo y circunferencia', 'P = 2πr · A = πr²', 'Perímetro 2 pi r, área pi r cuadrada', cuerpo)


PAGINAS += [p31, p32, p33, p34, p35, p36, p37, p38, p39, p310, p311]

# =============================================================== UNIDAD 4 · Congruencia, semejanza y teoremas
AFR2 = 'Africk, H. <i>Geometría</i>. LibreTexts Español: ' + enlace(U['af2'], 'cap. 2 «Triángulos congruentes»') + '.'
AFR4 = 'Africk, H. <i>Geometría</i>. LibreTexts Español: ' + enlace(U['af4'], 'cap. 4 «Triángulos similares»') + '.'
AFR6 = 'Africk, H. <i>Geometría</i>. LibreTexts Español: ' + enlace(U['af6'], 'cap. 6 «Área y perímetro»') + '.'
FAF2 = cita('af2', 'Africk, <i>Geometría</i>, cap. 2') + ' (LibreTexts Español)'
FAF4 = cita('af4', 'Africk, <i>Geometría</i>, cap. 4') + ' (LibreTexts Español)'
PA94 = lt('pa94', 'OpenStax, <i>Prealgebra</i>, 9.4 «Propiedades de ángulos, triángulos y teorema de Pitágoras»')
CR = [('lal', 'LAL (dos lados y el ángulo entre ellos)'), ('lll', 'LLL (tres lados)'), ('ala', 'ALA (un lado y sus dos ángulos)'), ('lla', 'LLA (dos lados y un ángulo no comprendido)')]


def p41():
    b1 = (setdef(r'\triangle ABC\cong\triangle DEF')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Figuras congruentes', '<p class="mb-0">Dos figuras son <b>congruentes</b> si una puede colocarse exactamente sobre la otra mediante <b>movimientos rígidos</b> (traslación, rotación, reflexión): tienen la misma forma y el mismo tamaño. Lados correspondientes miden lo mismo y ángulos correspondientes también.</p>', FAF2 + '; Euclides, noción común 4.'),
              tarjeta('ctx', 'En la vida diaria', '<p class="mb-0">Las piezas de un rompecabezas producidas con el mismo molde, las losetas del patio o dos copias de una credencial: son congruentes aunque estén giradas o volteadas.</p>'),
          )
          + lab_sl('lab-rig', 'Explora: ¿se puede encimar una figura en la otra? (animación)', 'Triángulo que se traslada, gira y se refleja hasta coincidir con otro', botones=[('play', '⏵ Mover'), ('otra', '↻ Otra posición', 1)], vb='0 0 640 300'))
    b2 = (setdef(r'A\leftrightarrow D,\ B\leftrightarrow E,\ C\leftrightarrow F\qquad \overline{AB}\cong\overline{DE},\ \angle A\cong\angle D')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Notación', '<ul class="mb-0"><li>' + tex(r'\cong') + ' se lee «es congruente con».</li><li>En ' + tex(r'\triangle ABC\cong\triangle DEF') + ' el <b>orden de las letras</b> indica la correspondencia: la 1.ª con la 1.ª, etc.</li><li>Segmentos congruentes: misma longitud, ' + tex(r'\overline{AB}\cong\overline{DE}\iff AB=DE') + '. En las figuras se marcan con rayitas iguales; los ángulos, con arcos iguales.</li></ul>', FAF2 + '.'),
              tarjeta('alerta', 'El orden importa', '<p class="mb-0">' + tex(r'\triangle ABC\cong\triangle DEF') + ' no es lo mismo que ' + tex(r'\triangle ABC\cong\triangle EDF') + ': cambian las parejas de lados y ángulos.</p>'),
          )
          + ejemplo('ej-corr', 'Ejemplo interactivo: lee las correspondencias',
                    '<b>Propuesta inicial:</b> ' + tex(r'\triangle ABC\cong\triangle QPR') + '. Escribe los nombres de los dos triángulos (tres letras cada uno).',
                    [campo('t1', 'Primer triángulo', 'ABC', ancho='8rem'), campo('t2', 'Segundo triángulo', 'QPR', ancho='8rem')], boton='Leer'))
    b3 = (setdef(r'\text{lados y ángulos correspondientes iguales}\iff\text{congruentes}')
          + st('Conceptos y descripciones formales')
          + tarjetas(tarjeta('def', 'Reconocer congruencia', '<p class="mb-0">Se ordenan los lados de cada figura de menor a mayor y se comparan pareja por pareja; luego los ángulos. Si todo coincide, las figuras son congruentes, aunque estén giradas o reflejadas.</p>'))
          + ejemplo('ej-comp', 'Ejemplo interactivo: ¿son congruentes estos triángulos?',
                    '<b>Propuesta inicial:</b> lados 5, 7, 9 y 9, 5, 7.',
                    [campo('a', 'Lados del 1.º (separados por ;)', '5; 7; 9', ancho='12rem'), campo('b', 'Lados del 2.º', '9; 5; 7', ancho='12rem')], svg('Los dos triángulos dibujados', '0 0 640 260'),
                    ch=[('No congruentes', {'a': '5; 7; 9', 'b': '5; 7; 10'}), ('Isósceles', {'a': '6; 6; 4', 'b': '4; 6; 6'})], boton='Comparar'))
    cuerpo = (leccion('a1', '1. Concepto', C1, '1', b1, apr=1, small='Misma forma y mismo tamaño', codigo='MAT2-U4-A01')
              + leccion('a2', '2. Notación', C2, '2', b2, apr=2, small='≅ y el orden de las letras', codigo='MAT2-U4-A02')
              + leccion('a3', '3. Comparar', C3, '3', b3, apr=3, small='Lados y ángulos correspondientes', codigo='MAT2-U4-A03')
              + ejercicios() + fuentes([PROG, AFR2, JOYCE, PLANTILLA]))
    return pag(4, 1, 'congruencia-de-triangulos', '4.1 Congruencia de triángulos', '△ABC ≅ △DEF', 'Triángulo ABC congruente con triángulo DEF', cuerpo)


def p42():
    b = (setdef(r'\text{LAL}\qquad\text{LLL}\qquad\text{ALA}\;\;(\text{y LAA})')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Criterios', '<ul class="mb-0"><li><b>LAL:</b> dos lados y el ángulo comprendido iguales (Euclides I.4).</li><li><b>LLL:</b> los tres lados iguales (I.8).</li><li><b>ALA:</b> un lado y los dos ángulos adyacentes iguales (I.26); como los ángulos suman 180°, también vale <b>LAA</b>.</li></ul><p class="mb-0 mt-1">Con esos datos el triángulo queda <b>determinado</b>: solo se puede construir uno (salvo posición).</p>', FAF2 + '; ' + FJOY + '.'),
             tarjeta('alerta', 'LLA y AAA no sirven', '<p class="mb-0">Con dos lados y un ángulo <b>no comprendido</b> a veces se pueden construir <b>dos</b> triángulos distintos (caso ambiguo). Con tres ángulos iguales los triángulos son semejantes, no necesariamente congruentes.</p>'),
         )
         + lab_sl('lab-crit', 'Explora: construye con los datos y cuenta cuántos triángulos salen (animación)', 'Construcción de triángulos a partir de datos', botones=[('play', '⏵ Construir')], vb='0 0 640 320', extra='<div class="d-flex flex-wrap gap-2 sel mt-2" role="group" aria-label="Criterio"></div>')
         + ejemplo('ej-crit', 'Ejemplo interactivo: ¿los datos determinan un único triángulo?',
                   '<b>Propuesta inicial:</b> LLA con ' + tex('b=6') + ', ' + tex('a=4') + ' y ' + tex(r'\angle A=35^\circ') + ' (opuesto a ' + tex('a') + ').',
                   [campo('tipo', 'Datos', CR, 'select', ancho='22rem'), campo('p', 'Dato 1', '6', ancho='6rem'), campo('q', 'Dato 2', '4', ancho='6rem'), campo('r', 'Dato 3', '35', ancho='6rem')],
                   svg('Triángulo o triángulos construidos', '0 0 640 280'), boton='Construir'))
    cuerpo = leccion('a4', '4. Criterios', C1, '4', b, apr=4, small='LAL, LLL y ALA', codigo='MAT2-U4-A04') + ejercicios() + fuentes([PROG, AFR2, JOYCE, PLANTILLA])
    return pag(4, 2, 'criterios-de-congruencia-de-triangulos', '4.2 Criterios de congruencia de triángulos', 'LAL · LLL · ALA', 'Criterios lado ángulo lado, lado lado lado, ángulo lado ángulo', cuerpo)


def p43():
    b5 = (setdef(r'\text{construcción}\Rightarrow\text{triángulos congruentes}\Rightarrow\text{validez}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Por qué funciona la bisectriz', '<p class="mb-0">' + tex('VP=VQ') + ' (mismo arco), ' + tex('PR=QR') + ' (misma abertura) y ' + tex('VR') + ' es común: ' + tex(r'\triangle VPR\cong\triangle VQR') + ' por <b>LLL</b>. Ángulos correspondientes: ' + tex(r'\angle PVR=\angle QVR') + '. ∎</p>', 'Euclides, <i>Elementos</i>, I.9; ' + FAF2 + '.'),
              tarjeta('def', 'Por qué funciona la mediatriz', '<p class="mb-0">' + tex('PA=PB') + ', ' + tex('QA=QB') + ' y ' + tex('PQ') + ' común ⇒ ' + tex(r'\triangle APQ\cong\triangle BPQ') + ' (LLL), así ' + tex(r'\angle APM=\angle BPM') + '. Luego ' + tex(r'\triangle APM\cong\triangle BPM') + ' (LAL): ' + tex('AM=MB') + ' y los ángulos en ' + tex('M') + ' son iguales y suman 180°, es decir, rectos. ∎</p>'),
          )
          + lab_cons('lab-arg', 'Explora: la construcción y sus triángulos congruentes (animación)', 'Construcción con los triángulos congruentes resaltados'))
    b6 = (setdef(r'AC=BC\iff\angle A=\angle B')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Teorema del triángulo isósceles', '<p class="mb-0">En un triángulo isósceles los ángulos de la base son iguales. <b>Prueba:</b> sea ' + tex('M') + ' el punto medio de ' + tex(r'\overline{AB}') + '; ' + tex(r'\triangle AMC\cong\triangle BMC') + ' por LLL (' + tex('AC=BC') + ', ' + tex('AM=MB') + ', ' + tex('CM') + ' común), luego ' + tex(r'\angle A=\angle B') + '. ∎ El recíproco también es cierto (I.6).</p>', 'Euclides, <i>Elementos</i>, I.5 y I.6.'),
              tarjeta('ej', 'Consecuencia', '<p class="mb-0">En el isósceles, la mediana desde el vértice desigual también es altura, bisectriz y mediatriz.</p>'),
          )
          + lab_sl('lab-iso', 'Explora: mueve el vértice por la mediatriz (animación)', 'Triángulo isósceles cuyo vértice se desplaza', botones=[('play', '⏵ Mover el vértice')], vb='0 0 640 300')
          + ejemplo('ej-iso', 'Ejemplo interactivo: ángulos de un triángulo isósceles',
                    '<b>Propuesta inicial:</b> el ángulo del vértice mide <span class="c-par">40°</span>.',
                    [campo('tipo', 'Dato', [('v', 'Ángulo del vértice'), ('b', 'Ángulo de la base')], 'select', ancho='14rem'), campo('x', 'Medida (°)', '40', ancho='7rem')], svg('Triángulo isósceles', '0 0 640 260'), boton='Calcular'))
    cuerpo = (leccion('a5', '5. Validez de construcciones', C1, '5', b5, apr=5, small='Bisectriz y mediatriz por congruencia', codigo='MAT2-U4-A05')
              + leccion('a6', '6. Triángulo isósceles', C2, '6', b6, apr=6, small='Ángulos de la base iguales', codigo='MAT2-U4-A06')
              + ejercicios() + fuentes([PROG, JOYCE, AFR2, PLANTILLA]))
    return pag(4, 3, 'construcciones-geometricas-y-triangulo-isosceles', '4.3 Construcciones geométricas y triángulo isósceles', '∠A = ∠B', 'Ángulos de la base iguales', cuerpo)


def p44():
    b = (setdef(r'\text{datos}\to\text{criterio}\to\triangle\cong\triangle\to\text{lados o ángulos correspondientes}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Estrategia', '<ol class="mb-0"><li>Identifica dos triángulos que contengan lo que quieres calcular.</li><li>Busca lados y ángulos iguales (datos, ángulos opuestos por el vértice, lados comunes, paralelas).</li><li>Aplica un criterio (LAL, LLL, ALA).</li><li>Usa que los elementos correspondientes son iguales.</li></ol>', POLYA),
             tarjeta('ctx', 'Medir un río sin cruzarlo', '<p class="mb-0">Desde ' + tex('A') + ' frente a un árbol ' + tex('T') + ' al otro lado, se camina perpendicular al río hasta ' + tex('B') + ', se clava una estaca ' + tex('E') + ' en el punto medio, se sigue hasta ' + tex('D') + ' y se gira 90° hasta ver alineados ' + tex('E') + ' y ' + tex('T') + '. Por ALA, ' + tex(r'\triangle ATE\cong\triangle DCE') + ' y el ancho ' + tex('AT') + ' es igual a ' + tex('DC') + ', que sí se puede medir.</p>'),
         )
         + lab_sl('lab-rio', 'Explora: el ancho del río con triángulos congruentes (animación)', 'Río, árbol y estacas que forman dos triángulos congruentes', botones=[('play', '⏵ Hacer el recorrido')], vb='0 0 640 320')
         + ejemplo('ej-rio', 'Ejemplo interactivo: calcula el ancho del río',
                   '<b>Propuesta inicial:</b> se caminan 30 m hasta la estaca, otros 30 m y, al girar, se recorren 42 m hasta alinear estaca y árbol.',
                   [campo('d', 'A → E (m)', '30', ancho='7rem'), campo('w', 'D → C (m)', '42', ancho='7rem')], svg('Esquema del método', '0 0 640 260'), boton='Calcular')
         + ejemplo('ej-alg', 'Ejemplo interactivo: lados correspondientes con expresiones',
                   '<b>Propuesta inicial:</b> ' + tex(r'\triangle ABC\cong\triangle DEF') + ', ' + tex('AB=3x+2') + ' y ' + tex('DE=5x-6') + '.',
                   [campo('a1', 'a₁', '3', ancho='5rem'), campo('b1', 'b₁', '2', ancho='5rem'), campo('a2', 'a₂', '5', ancho='5rem'), campo('b2', 'b₂', '-6', ancho='5rem')], boton='Resolver'))
    cuerpo = leccion('a7', '7. Problemas', C1, '7', b, apr=7, small='Aplicar los criterios de congruencia', codigo='MAT2-U4-A07') + ejercicios() + fuentes([PROG, AFR2, POLYA, PLANTILLA])
    return pag(4, 4, 'problemas-que-involucran-congruencia-de-triangulos', '4.4 Problemas que involucran congruencia de triángulos', 'medir sin cruzar', 'Medir el ancho de un río sin cruzarlo', cuerpo)


def p45():
    b8 = (setdef(r'\dfrac{A\prime B\prime}{AB}=\dfrac{B\prime C\prime}{BC}=\cdots=k')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Semejanza', '<p class="mb-0">Dos figuras son <b>semejantes</b> si tienen la misma forma aunque distinto tamaño: sus ángulos correspondientes son iguales y sus lados correspondientes son <b>proporcionales</b>. La constante ' + tex('k') + ' es la <b>razón de semejanza</b> (escala). Una <b>homotecia</b> de centro ' + tex('O') + ' y razón ' + tex('k') + ' produce figuras semejantes.</p>', FAF4 + '.'),
              tarjeta('ctx', 'En el CCH', '<p class="mb-0">Un mapa a escala 1 : 50 000, la foto ampliada de una credencial o una maqueta: son semejantes al original. Si ' + tex('k=1') + ' las figuras son congruentes.</p>'),
          )
          + lab_sl('lab-hom', 'Explora: homotecia (animación)', 'Figura original y su imagen por una homotecia de razón k', botones=[('play', '⏵ Ampliar y reducir')], vb='0 0 640 320'))
    b9 = (setdef(r'ABCD\sim A\prime B\prime C\prime D\prime')
          + st('Conceptos y descripciones formales')
          + tarjetas(tarjeta('def', 'Notación', '<p class="mb-0">' + tex(r'\sim') + ' se lee «es semejante a». Como en la congruencia, el orden de las letras indica la correspondencia de vértices. Las primas (' + tex(r"A'") + ') suelen marcar la figura imagen.</p>', FAF4 + '.'),
                     tarjeta('alerta', 'Ángulos iguales no basta en polígonos', '<p class="mb-0">Un cuadrado y un rectángulo de 1 × 3 tienen todos sus ángulos rectos, pero <b>no</b> son semejantes: sus lados no son proporcionales.</p>')))
    b10 = (setdef(r'\dfrac{a\prime}{a}=\dfrac{b\prime}{b}\;\text{y ángulos iguales}')
           + st('Conceptos y descripciones formales')
           + tarjetas(tarjeta('def', 'Cómo decidir', '<p class="mb-0">Calcula los cocientes de lados correspondientes (del mayor al menor en cada figura). Si todos son iguales (y los ángulos coinciden), son semejantes.</p>'))
           + ejemplo('ej-sem', 'Ejemplo interactivo: ¿son semejantes estos rectángulos?',
                     '<b>Propuesta inicial:</b> 4 × 6 y 10 × 15 cm.',
                     [campo('a', 'Base 1', '4', ancho='6rem'), campo('b', 'Altura 1', '6', ancho='6rem'), campo('c', 'Base 2', '10', ancho='6rem'), campo('d', 'Altura 2', '15', ancho='6rem')], svg('Los dos rectángulos superpuestos desde una esquina', '0 0 640 260'),
                     ch=[('Hoja carta vs A4', {'a': '21.59', 'b': '27.94', 'c': '21', 'd': '29.7'}), ('3 × 5 y 6 × 9', {'a': '3', 'b': '5', 'c': '6', 'd': '9'})], boton='Comparar'))
    cuerpo = (leccion('a8', '8. Concepto', C1, '8', b8, apr=8, small='Misma forma, tamaño proporcional', codigo='MAT2-U4-A08')
              + leccion('a9', '9. Notación', C2, '9', b9, apr=9, small='∼ y correspondencias', codigo='MAT2-U4-A09')
              + leccion('a10', '10. Identificar', C3, '10', b10, apr=10, small='Cocientes iguales', codigo='MAT2-U4-A10')
              + ejercicios() + fuentes([PROG, AFR4, PLANTILLA]))
    return pag(4, 5, 'semejanza', '4.5 Semejanza', 'F ∼ F′', 'Figuras semejantes', cuerpo)


def p46():
    b = (setdef(r'\triangle ABC\sim\triangle DEF\iff\angle A=\angle D,\ \angle B=\angle E,\ \angle C=\angle F\ \ \text{y}\ \ \dfrac{DE}{AB}=\dfrac{EF}{BC}=\dfrac{FD}{CA}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Definición', '<p class="mb-0">Dos triángulos son semejantes si sus ángulos correspondientes son iguales <b>y</b> sus lados correspondientes son proporcionales. Los lados correspondientes son los opuestos a ángulos iguales.</p>', FAF4 + '.'),
             tarjeta('alerta', 'Emparejar bien', '<p class="mb-0">Ordena los lados de menor a mayor en cada triángulo: el menor con el menor, el mediano con el mediano y el mayor con el mayor.</p>'),
         )
         + explora('lab-tri', 'Explora: arrastra el triángulo y observa su copia escalada', '<div class="ctl mx-ctl"></div>' + svg('Triángulo movible y su copia escalada', '0 0 640 340') + '<div class="mx-resumen" aria-live="polite"></div>')
         + ejemplo('ej-def', 'Ejemplo interactivo: comprueba la definición con seis lados',
                   '<b>Propuesta inicial:</b> lados 4, 6, 8 y 6, 9, 12.',
                   [campo('a', 'Lados del 1.º', '4; 6; 8', ancho='11rem'), campo('b', 'Lados del 2.º', '6; 9; 12', ancho='11rem')], svg('Los dos triángulos', '0 0 640 260'),
                   ch=[('No semejantes', {'a': '3; 4; 5', 'b': '6; 8; 11'}), ('Reducción', {'a': '10; 24; 26', 'b': '5; 12; 13'})], boton='Comprobar'))
    cuerpo = leccion('a11', '11. Por definición', C1, '11', b, apr=11, small='Ángulos iguales y lados proporcionales', codigo='MAT2-U4-A11') + ejercicios() + fuentes([PROG, AFR4, PLANTILLA])
    return pag(4, 6, 'semejanza-de-triangulos', '4.6 Semejanza de triángulos', '△ABC ∼ △DEF', 'Triángulos semejantes', cuerpo)


def p47():
    b = (setdef(r'\text{AA}\qquad\text{LAL}\ \left(\tfrac{a\prime}{a}=\tfrac{b\prime}{b},\ \angle\ \text{igual}\right)\qquad\text{LLL}\ \left(\tfrac{a\prime}{a}=\tfrac{b\prime}{b}=\tfrac{c\prime}{c}\right)')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Criterios de semejanza', '<ul class="mb-0"><li><b>AA:</b> dos ángulos iguales (el tercero también lo es).</li><li><b>LAL:</b> dos lados proporcionales y el ángulo comprendido igual.</li><li><b>LLL:</b> los tres lados proporcionales.</li></ul>', FAF4 + '; Euclides, <i>Elementos</i>, VI.4–VI.6.'),
             tarjeta('ctx', 'Ventaja', '<p class="mb-0">No hace falta revisar los seis elementos: con el criterio adecuado bastan dos o tres datos.</p>'),
         )
         + lab_sl('lab-aa', 'Explora: con dos ángulos fijos, todos los triángulos tienen la misma forma (animación)', 'Familia de triángulos con los mismos ángulos', botones=[('play', '⏵ Crecer')], vb='0 0 640 300')
         + ejemplo('ej-crit', 'Ejemplo interactivo: ¿qué criterio aplica?',
                   '<b>Propuesta inicial:</b> LLL con lados 5, 7, 8 y 7.5, 10.5, 12.',
                   [campo('tipo', 'Criterio', [('lll', 'LLL: tres lados de cada uno'), ('lal', 'LAL: dos lados de cada uno y el ángulo entre ellos'), ('aa', 'AA: dos ángulos de cada uno')], 'select', ancho='22rem'),
                    campo('a', 'Datos del 1.º', '5; 7; 8', ancho='10rem'), campo('b', 'Datos del 2.º', '7.5; 10.5; 12', ancho='10rem')], boton='Decidir'))
    cuerpo = leccion('a12', '12. Criterios', C1, '12', b, apr=12, small='AA, LAL y LLL', codigo='MAT2-U4-A12') + ejercicios() + fuentes([PROG, AFR4, JOYCE, PLANTILLA])
    return pag(4, 7, 'criterios-de-semejanza-de-triangulos', '4.7 Criterios de semejanza de triángulos', 'AA · LAL · LLL', 'Criterios de semejanza', cuerpo)


def p48():
    b = (setdef(r'\dfrac{P\prime}{P}=k\qquad\dfrac{A\prime}{A}=k^2')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Perímetros y áreas', '<p class="mb-0">Si ' + tex(r'\triangle A\prime B\prime C\prime\sim\triangle ABC') + ' con razón ' + tex('k') + ', cada lado se multiplica por ' + tex('k') + ': el perímetro también (' + tex('P\\prime=kP') + '). La base y la altura se multiplican por ' + tex('k') + ', así que el área se multiplica por ' + tex('k^2') + '.</p>', FAF4 + '; ' + cita('af6', 'Africk, cap. 6') + '.'),
             tarjeta('alerta', 'Error frecuente', '<p class="mb-0">Duplicar los lados <b>no</b> duplica el área: la cuadruplica. Al triplicar, el área es 9 veces mayor.</p>'),
         )
         + lab_sl('lab-k2', 'Explora: ¿cuántas copias caben? (animación)', 'Triángulo original y triángulo ampliado lleno de copias del original', botones=[('play', '⏵ Rellenar con copias')], vb='0 0 640 320')
         + ejemplo('ej-k', 'Ejemplo interactivo: de la razón a perímetros y áreas',
                   '<b>Propuesta inicial:</b> triángulo de lados 3, 4, 5 cm ampliado con razón ' + tex('k=2.5') + '.',
                   [campo('a', 'Lados (;)', '3; 4; 5', ancho='10rem'), campo('k', 'Razón k', '2.5', ancho='7rem')], boton='Calcular'))
    cuerpo = leccion('a13', '13. Perímetros y áreas', C1, '13', b, apr=13, small='P′/P = k · A′/A = k²', codigo='MAT2-U4-A13') + ejercicios() + fuentes([PROG, AFR4, AFR6, PLANTILLA])
    return pag(4, 8, 'razon-entre-perimetros-y-entre-areas-de-triangulos', '4.8 Razón entre perímetros y entre áreas de triángulos', 'A′/A = k²', 'Razón de áreas igual a k cuadrada', cuerpo)


def p49():
    b = (setdef(r'\dfrac{h}{s}=\dfrac{h\prime}{s\prime}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('ctx', 'Tales y la pirámide', '<p class="mb-0">Según la tradición, Tales midió la altura de una pirámide comparando su sombra con la de un bastón: los rayos del Sol llegan paralelos y forman triángulos semejantes (AA).</p>', mt('thales', 'Thales of Miletus')),
             tarjeta('def', 'Tres métodos', '<ul class="mb-0"><li><b>Sombras:</b> ' + tex(r'\tfrac{h}{s}=\tfrac{h\prime}{s\prime}') + '.</li><li><b>Espejo:</b> el ángulo de incidencia es igual al de reflexión; los triángulos objeto–espejo y ojo–espejo son semejantes.</li><li><b>Escala:</b> distancias reales a partir de un plano o mapa.</li></ul>', FAF4 + '.'),
         )
         + lab_sl('lab-sombra', 'Explora: sombras al mismo tiempo (animación)', 'Edificio y persona con sus sombras y los rayos del Sol paralelos', botones=[('play', '⏵ Mover el Sol')], vb='0 0 640 300')
         + ejemplo('ej-apl', 'Ejemplo interactivo: resuelve con triángulos semejantes',
                   '<b>Propuesta inicial:</b> una persona de 1.6 m proyecta 2 m de sombra cuando el edificio proyecta 25 m. ¿Cuánto mide el edificio?',
                   [campo('tipo', 'Método', [('sombra', 'Sombras: altura conocida p, su sombra q, sombra buscada r'), ('espejo', 'Espejo: altura de ojos p, distancia ojo–espejo q, espejo–objeto r'), ('escala', 'Mapa: escala 1 : p, distancia en el mapa q cm')], 'select', ancho='26rem'),
                    campo('p', 'p', '1.6', ancho='6rem'), campo('q', 'q', '2', ancho='6rem'), campo('r', 'r', '25', ancho='6rem')], svg('Esquema con los triángulos semejantes', '0 0 640 260'), boton='Resolver'))
    cuerpo = leccion('a14', '14. Problemas', C1, '14', b, apr=14, small='Sombras, espejos y escalas', codigo='MAT2-U4-A14') + ejercicios() + fuentes([PROG, AFR4, mt('thales', 'Thales of Miletus'), POLYA, PLANTILLA])
    return pag(4, 9, 'problemas-de-aplicacion-que-involucran-semejanza', '4.9 Problemas de aplicación que involucran semejanza', 'h/s = h′/s′', 'Alturas y sombras proporcionales', cuerpo)


def p410():
    b15 = (setdef(r'\ell_1\parallel\ell_2\parallel\ell_3\;\Longrightarrow\;\dfrac{AB}{BC}=\dfrac{A\prime B\prime}{B\prime C\prime}')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Teorema de Tales', '<p class="mb-0">Si varias rectas paralelas cortan a dos transversales, los segmentos que determinan en una son proporcionales a los correspondientes en la otra. Caso del triángulo: una paralela a un lado determina un triángulo semejante y divide a los otros dos lados en partes proporcionales.</p>', 'Euclides, <i>Elementos</i>, VI.2; ' + FAF4 + '.'),
               tarjeta('def', 'Deducción', '<p class="mb-0">Si ' + tex(r'DE\parallel BC') + ' en ' + tex(r'\triangle ABC') + ', los ángulos correspondientes son iguales y ' + tex(r'\triangle ADE\sim\triangle ABC') + ' (AA). Entonces ' + tex(r'\tfrac{AD}{AB}=\tfrac{AE}{AC}') + ' y, restando, ' + tex(r'\tfrac{AD}{DB}=\tfrac{AE}{EC}') + '.</p>'),
           )
           + lab_sl('lab-tales', 'Explora: paralelas que cortan transversales', 'Tres rectas paralelas que cortan dos transversales', vb='0 0 640 320')
           + ejemplo('ej-tales', 'Ejemplo interactivo: aplica el teorema de Tales',
                     '<b>Propuesta inicial:</b> ' + tex('AB=4') + ', ' + tex('BC=6') + ', ' + tex("A'B'=5") + '. Calcula ' + tex("B'C'") + '.',
                     [campo('ab', 'AB', '4', ancho='6rem'), campo('bc', 'BC', '6', ancho='6rem'), campo('ab2', "A'B'", '5', ancho='6rem')], svg('Paralelas y transversales con las medidas', '0 0 640 260'), boton='Calcular'))
    b16 = (setdef(r'\dfrac{AD}{DB}=\dfrac{AE}{EC}\;\Longrightarrow\;DE\parallel BC')
           + st('Conceptos y descripciones formales')
           + tarjetas(tarjeta('def', 'Recíproco de Tales', '<p class="mb-0">Si una recta corta dos lados de un triángulo en partes proporcionales, entonces es paralela al tercer lado. Sirve para <b>comprobar</b> paralelismo midiendo segmentos.</p>', 'Euclides, <i>Elementos</i>, VI.2 (segunda parte).'))
           + lab_sl('lab-rec', 'Explora: ¿cuándo es paralela? (animación)', 'Triángulo con un segmento DE que se mueve', botones=[('play', '⏵ Buscar la paralela')], vb='0 0 640 300'))
    cuerpo = (leccion('a15', '15. Teorema de Tales', C1, '15', b15, apr=15, small='Paralelas ⇒ segmentos proporcionales', codigo='MAT2-U4-A15')
              + leccion('a16', '16. Recíproco', C2, '16', b16, apr=16, small='Proporcionales ⇒ paralela', codigo='MAT2-U4-A16')
              + ejercicios() + fuentes([PROG, AFR4, JOYCE, mt('thales', 'Thales of Miletus'), PLANTILLA]))
    return pag(4, 10, 'teorema-de-tales', '4.10 Teorema de Tales', 'AB/BC = A′B′/B′C′', 'Teorema de Tales', cuerpo)


def p411():
    b17 = (setdef(r'c^2=a^2+b^2')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Teorema de Pitágoras', '<p class="mb-0">En todo triángulo rectángulo, el cuadrado de la hipotenusa es igual a la suma de los cuadrados de los catetos.</p>', 'Euclides, <i>Elementos</i>, I.47; ' + PA94),
               tarjeta('def', 'Demostración por reacomodo', '<p class="mb-0">Un cuadrado de lado ' + tex('a+b') + ' contiene cuatro triángulos rectángulos iguales. Acomodados de una manera, sobra el cuadrado ' + tex('c^2') + '; de otra, sobran ' + tex('a^2') + ' y ' + tex('b^2') + '. Como el área sobrante es la misma: ' + tex('c^2=a^2+b^2') + '.</p>'),
               tarjeta('def', 'Demostración por semejanza', '<p class="mb-0">La altura sobre la hipotenusa divide al triángulo en dos semejantes al original: ' + tex('a^2=cm') + ' y ' + tex('b^2=cn') + ' con ' + tex('m+n=c') + '. Sumando, ' + tex('a^2+b^2=c(m+n)=c^2') + '.</p>', FAF4 + '.'),
           )
           + lab_sl('lab-pit', 'Explora: la demostración por reacomodo (animación)', 'Cuatro triángulos rectángulos que se reacomodan dentro de un cuadrado', botones=[('play', '⏵ Reacomodar')], vb='0 0 640 320')
           + lab_sl('lab-alt', 'Explora: la altura sobre la hipotenusa', 'Triángulo rectángulo con la altura a la hipotenusa', vb='0 0 640 300')
           + ejemplo('ej-pit', 'Ejemplo interactivo: calcula el lado que falta',
                     '<b>Propuesta inicial:</b> catetos de 9 y 12 cm.',
                     [campo('tipo', 'Buscas', [('c', 'La hipotenusa (conoces a y b)'), ('a', 'Un cateto (conoces c y el otro cateto)')], 'select', ancho='20rem'), campo('p', 'Dato 1', '9', ancho='6rem'), campo('q', 'Dato 2', '12', ancho='6rem')],
                     svg('Triángulo rectángulo con cuadrados sobre sus lados', '0 0 640 300'), boton='Calcular'))
    b18 = (setdef(r'c^2=a^2+b^2\;\Longrightarrow\;\angle C=90^\circ')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Recíproco', '<p class="mb-0">Si en un triángulo ' + tex('c^2=a^2+b^2') + ', entonces es rectángulo (Euclides I.48). Desde el punto de vista <b>geométrico</b>: se construye un rectángulo con catetos ' + tex('a, b') + '; su hipotenusa mide ' + tex(r'\sqrt{a^2+b^2}=c') + ' y por LLL ambos son congruentes. <b>Aritmético</b>: se comprueba la igualdad con los números.</p>', JOYCE),
               tarjeta('ctx', 'La cuerda de 12 nudos', '<p class="mb-0">Con una cuerda dividida en 12 partes iguales se forma un triángulo 3–4–5 y se obtiene un ángulo recto: ' + tex('3^2+4^2=5^2') + '.</p>'),
           )
           + ejemplo('ej-rec', 'Ejemplo interactivo: ¿es rectángulo?',
                     '<b>Propuesta inicial:</b> lados 20, 21 y 29.',
                     [campo('a', 'a', '20', ancho='6rem'), campo('b', 'b', '21', ancho='6rem'), campo('c', 'c', '29', ancho='6rem')],
                     ch=[('7, 24, 25', {'a': '7', 'b': '24', 'c': '25'}), ('6, 7, 9', {'a': '6', 'b': '7', 'c': '9'}), ('1, 1, √2 ≈ 1.41421356', {'a': '1', 'b': '1', 'c': '1.41421356'})], boton='Comprobar')
           + ejemplo('ej-ternas', 'Ejemplo interactivo: genera ternas pitagóricas (fórmula de Euclides)',
                     '<b>Propuesta inicial:</b> ' + tex('m=2,\\ n=1') + '. Con ' + tex('m>n>0') + ': ' + tex('a=m^2-n^2,\\ b=2mn,\\ c=m^2+n^2') + '.',
                     [campo('m', 'm', '2', ancho='6rem'), campo('n', 'n', '1', ancho='6rem')], boton='Generar'))
    cuerpo = (leccion('a17', '17. Teorema de Pitágoras', C1, '17', b17, apr=17, small='c² = a² + b²', codigo='MAT2-U4-A17')
              + leccion('a18', '18. Recíproco', C2, '18', b18, apr=18, small='Geométrico y aritmético', codigo='MAT2-U4-A18')
              + ejercicios() + fuentes([PROG, JOYCE, PA94, AFR4, mt('pyth', 'Pythagoras of Samos'), enlace(U['plimpton'], 'Plimpton 322') + ' (Wikipedia).', PLANTILLA]))
    return pag(4, 11, 'teorema-de-pitagoras-y-su-reciproco', '4.11 Teorema de Pitágoras y su recíproco', 'c² = a² + b²', 'c cuadrada igual a a cuadrada más b cuadrada', cuerpo)


def p412():
    b = (setdef(r'\text{congruencia}\quad\text{semejanza}\quad\text{Tales}\quad\text{Pitágoras}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', '¿Qué herramienta uso?', '<ul class="mb-0"><li>Hay un ángulo recto y conozco dos lados → <b>Pitágoras</b>.</li><li>Hay paralelas o sombras → <b>Tales / semejanza</b>.</li><li>Las figuras tienen el mismo tamaño → <b>congruencia</b>.</li><li>Me piden área de una figura ampliada → razón ' + tex('k^2') + '.</li></ul>', POLYA),
             tarjeta('alerta', 'Antes de responder', '<p class="mb-0">Haz un dibujo con los datos, revisa unidades y comprueba que el resultado sea razonable (una hipotenusa debe ser el lado mayor).</p>'),
         )
         + ejemplo('ej-mix', 'Ejemplo interactivo: problemas integradores',
                   '<b>Propuesta inicial:</b> una escalera de 5 m se apoya en una pared con su pie a 1.4 m. ¿A qué altura llega?',
                   [campo('tipo', 'Problema', [('esc', 'Escalera: longitud p, pie a q de la pared'), ('tv', 'Pantalla: ancho p y alto q (diagonal en pulgadas)'), ('rampa', 'Rampa: longitud horizontal p, altura q (longitud y pendiente)'), ('cono', 'Poste de p m y cable anclado a q m del pie'), ('lago', 'Ancho de un lago por semejanza: p, q, r')], 'select', ancho='24rem'),
                    campo('p', 'p', '5', ancho='6rem'), campo('q', 'q', '1.4', ancho='6rem'), campo('r', 'r', '0', ancho='6rem')], svg('Esquema del problema', '0 0 640 260'), boton='Resolver'))
    cuerpo = leccion('a19', '19. Problemas integradores', C1, '19', b, apr=19, small='Longitudes y áreas con todo lo anterior', codigo='MAT2-U4-A19') + ejercicios() + fuentes([PROG, AFR2, AFR4, PA94, POLYA, PLANTILLA])
    return pag(4, 12, 'problemas-de-longitudes-y-areas-congruencia-semejanza-tales', '4.12 Problemas de longitudes y áreas (congruencia, semejanza, Tales)', 'problemas integradores', 'Problemas integradores', cuerpo)


PAGINAS += [p41, p42, p43, p44, p45, p46, p47, p48, p49, p410, p411, p412]

if __name__ == '__main__':
    import sys
    sel = sys.argv[1:]
    for f in PAGINAS:
        if not sel or f.__name__ in sel:
            print('✔', f())
