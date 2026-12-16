#!/usr/bin/env python3
"""Genera las 29 páginas de temática de Matemáticas IV (Programa 2024) con tools/plantilla_tema.py.
Uso: py -3 tools/paginas_mat4.py [p11 p12 ...]   (sobrescribe materias/mat4/u*.html).
Cada página carga js/labs/motor-mat.js + motor-mat2.js + motor-mat3.js + motor-mat4.js + js/labs/mat4-u{n}-t{nn}.js.
Propuestas de diseño por temática: docs/diseno-interactivo-mat4.md.
Los datos históricos y numéricos se verificaron en las fuentes citadas al pie de cada página (dic. 2026)."""
from plantilla_tema import *
from paginas_mat3 import setdef, btns, lab_sl, lab_tl, tabla, fx, PLANTILLA, POLYA

A = 'Matemáticas IV'
PROG = 'ENCCH-UNAM. <i>Programas de Estudio 2024, Área de Matemáticas, Matemáticas I a IV</i>. Primera edición, julio de 2024. Carta descriptiva de Matemáticas IV.'
OS = 'https://openstax.org/books/prec%C3%A1lculo-2ed/pages/'
MT = 'https://mathshistory.st-andrews.ac.uk/'
U = {
    'os11': '1-1-funciones-y-notacion-de-funciones', 'os12': '1-2-dominio-y-rango',
    'os33': '3-3-funciones-potencia-y-funciones-polinomicas', 'os34': '3-4-grafico-de-funciones-polinomicas',
    'os35': '3-5-dividir-polinomios', 'os36': '3-6-ceros-de-funciones-polinomicas', 'os37': '3-7-funciones-racionales',
    'os38': '3-8-inversas-y-funciones-radicales',
    'os41': '4-1-funciones-exponenciales', 'os42': '4-2-graficos-de-funciones-exponenciales', 'os43': '4-3-funciones-logaritmicas',
    'os44': '4-4-graficos-de-funciones-logaritmicas', 'os45': '4-5-propiedades-logaritmicas', 'os46': '4-6-ecuaciones-exponenciales-y-logaritmicas',
    'os47': '4-7-modelos-exponenciales-y-logaritmicos',
    'os51': '5-1-angulos', 'os52': '5-2-circulo-unitario-funciones-seno-y-coseno', 'os53': '5-3-las-otras-funciones-trigonometricas',
    'os61': '6-1-graficos-de-las-funciones-seno-y-coseno',
}
JS = ['motor-mat2.js', 'motor-mat3.js', 'motor-mat4.js']
C1, C2, C3, C4 = '#1565C0', '#2E7D32', '#EF6C00', '#880E4F'


def os_(clave, texto):
    return 'OpenStax. ' + enlace(OS + U[clave], '<i>Precálculo 2ed</i>, ' + texto) + ' (CC BY 4.0).'


def mth(ruta, nombre):
    return "O'Connor, J. J. y Robertson, E. F. " + enlace(MT + ruta, nombre) + '. <i>MacTutor History of Mathematics</i>, Universidad de St Andrews.'


FUNC = mth('HistTopics/Functions/', '«The function concept»')
DOERR = ('Doerr, A. y Levasseur, K. ' + enlace('https://espanol.libretexts.org/Bookshelves/Matematicas/Combinatoria_y_Matematicas_Discretas/Estructuras_Discretas_Aplicadas_(Doerr_y_Levasseur)/07%3A_Funciones/7.01%3A_Definici%C3%B3n_y_notaci%C3%B3n',
         '<i>Estructuras discretas aplicadas</i>, 7.1 «Definición y notación», ejemplo 1') + '. LibreTexts Español (CC BY-NC-SA).')
AQUINO = ('Aquino-Alfaro, J. R. (2024). ' + enlace('https://repository.uaeh.edu.mx/revistas/index.php/prepa2/article/view/11987', '«Dominio y contradominio de una función racional»')
          + '. <i>Logos, Boletín Científico de la Escuela Preparatoria No. 2</i>, UAEH, 11(21), 7–8.')
DEFCD = 'Pérez Porto, J. y Gardey, A. ' + enlace('https://definicion.de/contradominio/', '«Contradominio»') + '. <i>Definicion.de</i> (actualizado en 2022).'
INEGI = ('INEGI, Censos de Población y Vivienda 1950–2020, en SEMARNAT. ' + enlace('https://apps1.semarnat.gob.mx:8443/dgeia/indicadores_verdes19/indicadores/archivos/pdf/01_contexto/indicadores/CSE_1.1.1.pdf',
         'Indicador CSE 1.1.1 «Población total»') + '. Consultado en diciembre de 2026.')


def pag(n, t, slug, titulo, sub, sub_aria, cuerpo, formulario=None):
    cod = f'MAT4-U{n}-T{t:02d}'
    return pagina(f'materias/mat4/u{n}-{t:02d}-{slug}.html', cod, titulo, titulo, A, sub, sub_aria, cuerpo, JS + [f'mat4-u{n}-t{t:02d}.js'], formulario=formulario)


def ap(u, n):
    return f'MAT4-U{u}-A{n:02d}'


# =============================================================== UNIDAD 1 · Función y funciones polinomiales
F_FUN = ('Relación y función', [
    fx(r'f:A\to B', 'Función de A (conjunto de partida) en B (codominio)'),
    fx(r'\text{Dom}(f)=A,\qquad \text{Ran}(f)=\{\,f(x)\mid x\in A\,\}\subseteq B', 'Dominio, rango y codominio'),
    fx(r'(x,y_1),\,(x,y_2)\in f\ \Rightarrow\ y_1=y_2', 'Condición de función: cada x tiene una sola imagen'),
    fx(r'\text{Codominio}=B\ (\text{conjunto de llegada});\qquad \text{Rango}=\text{imagen}\subseteq B', '«Contradominio»: unos libros lo usan por codominio y otros por imagen; revisa la convención'),
])
F_POL = ('Función polinomial', [
    fx(r'f(x)=a_nx^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0,\quad a_n\neq0', 'Grado n (natural), coeficiente principal aₙ, término independiente a₀'),
    fx(r'\text{Dom}(f)=\mathbb{R}=(-\infty,\ \infty)', 'Dominio de toda función polinomial'),
])
F_INT = ('Intervalos', [
    fx(r'[a,b]=\{x\mid a\le x\le b\}', 'Cerrado'),
    fx(r'(a,b)=\{x\mid a<x<b\}', 'Abierto'),
    fx(r'[a,\infty)=\{x\mid x\ge a\},\qquad (-\infty,b)=\{x\mid x<b\}', 'No acotados (∞ siempre con paréntesis)'),
])
F_DIV = ('División entre x − k', [
    fx(r'f(x)=(x-k)\,q(x)+r', 'Algoritmo de la división'),
    fx(r'r=f(k)', 'Teorema del residuo'),
    fx(r'f(k)=0\iff (x-k)\ \text{es factor de}\ f(x)', 'Teorema del factor y su recíproco'),
    fx(r'x=\pm\dfrac{p}{q},\quad p\mid a_0,\ \ q\mid a_n', 'Teorema de las raíces racionales (coeficientes enteros)'),
    fx(r'f(x)=a_n(x-c_1)(x-c_2)\cdots(x-c_n),\ \ c_i\in\mathbb{C}', 'Teorema fundamental del álgebra: n raíces contando multiplicidad'),
])
F_GRAF = ('Gráfica de un polinomio', [
    fx(r'f(x)=a(x-r_1)^{m_1}(x-r_2)^{m_2}\cdots', 'Forma factorizada: ceros rᵢ con multiplicidad mᵢ'),
    fx(r'm\ \text{impar: cruza el eje};\quad m\ \text{par: lo toca y rebota}', 'Comportamiento en cada cero'),
    fx(r'n\ \text{par}:\ \text{ambos extremos igual};\quad n\ \text{impar}:\ \text{extremos opuestos}', 'Comportamiento en los extremos (lo decide aₙxⁿ)'),
])


def p11():
    b1 = (setdef(r'f:A\to B\quad\text{asigna a cada }x\in A\text{ exactamente un }y\in B')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Relación', '<p class="mb-0">Una <b>relación</b> entre dos conjuntos ' + tex('A') + ' y ' + tex('B') + ' es cualquier correspondencia que asocia elementos de ' + tex('A') + ' con elementos de ' + tex('B') + '. Se escribe como un conjunto de <b>pares ordenados</b> ' + tex('(x,\\,y)') + ': la primera componente sale de ' + tex('A') + ' y la segunda de ' + tex('B') + '.</p>', os_('os11', '1.1 «Funciones y notación de funciones»')),
              tarjeta('def', 'Función', '<p class="mb-0">Una <b>función</b> es una relación en la que <b>cada</b> elemento del conjunto de partida tiene <b>exactamente una</b> imagen. En el diagrama sagital: de cada elemento de ' + tex('A') + ' sale una y solo una flecha.</p>', os_('os11', '1.1')),
              tarjeta('alerta', 'Lo que sí y lo que no', '<p class="mb-0">Dos elementos pueden compartir imagen (' + tex('f(x)=x^2') + ': ' + tex('f(2)=f(-2)=4') + ') y la relación sigue siendo función. Lo que <b>no</b> puede pasar es que un elemento tenga dos imágenes o ninguna.</p>'),
              tarjeta('ctx', 'Una idea que tardó siglos', '<p class="mb-0">Leibniz usó la palabra «función» en 1673; Johann Bernoulli la describió en 1694 como una cantidad formada a partir de cantidades variables y constantes; Euler la puso en el centro del análisis (1748) y en 1755 dio una definición por <b>dependencia</b>. Recorre la línea de tiempo.</p>', FUNC),
          )
          + lab_tl('lab-tl', 'Explora: línea de tiempo del concepto de función (interactiva)', 'Pulsa cada punto (o usa «Siguiente») para leer qué se propuso y cuándo. Investiga con tu equipo una de estas definiciones y compárala con la actual.')
          + explora('lab-sag', 'Explora: arma tu relación con flechas (diagrama sagital)',
                    '<p>Pulsa un elemento de <b>A</b> y después uno de <b>B</b> para poner o quitar una flecha (también con Tab y Enter). El sistema te dice si tu relación es función y por qué.</p>'
                    + svg('Diagrama sagital editable entre los conjuntos A y B', '0 0 640 300')
                    + btns(('fun', 'Cargar una función', 1), ('nof', 'Cargar una que no lo es', 1), ('vacia', 'Borrar flechas', 1))
                    + '<div class="mx-resumen" aria-live="polite"></div>'))
    b2 = (setdef(r'\text{Recta vertical } x=c:\ \text{si corta la gráfica en dos o más puntos, no es función}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Función como relación entre dos conjuntos', '<p class="mb-0">' + tex(r'f\subseteq A\times B') + ' es función si ' + tex(r'(x,y_1)\in f') + ' y ' + tex(r'(x,y_2)\in f') + ' implican ' + tex('y_1=y_2') + '. En la gráfica: cada recta vertical la corta <b>a lo más una vez</b> (prueba de la recta vertical).</p>', os_('os11', '1.1 (prueba de la recta vertical)')),
              tarjeta('ctx', 'Variable independiente y dependiente', '<p class="mb-0">En ' + tex('y=f(x)') + ', ' + tex('x') + ' es la variable <b>independiente</b> (la eliges) y ' + tex('y') + ' la <b>dependiente</b> (resulta de aplicar la regla). Ejemplo: el área de un cuadrado depende de su lado, ' + tex('A(\\ell)=\\ell^2') + '.</p>'),
          )
          + explora('lab-vert', 'Explora: la prueba de la recta vertical (animación)',
                    '<div class="lab-form">' + campo('rel', 'Relación', [('par', 'y = x² − 2'), ('circ', 'x² + y² = 9'), ('parh', 'x = y²'), ('cub', 'y = x³ − 3x'), ('vert', 'x = 2'), ('elip', 'x²/9 + y²/4 = 1')], 'select', fid='rel-vert') + '</div>'
                    + btns(('play', '⏵ Barrer con la recta vertical'))
                    + svg('Gráfica de la relación y una recta vertical que la recorre', '0 0 640 340') + '<div class="mx-resumen" aria-live="polite"></div>'))
    b3 = (setdef(r'\text{Dom}(f)=A,\qquad \text{Ran}(f)=\{f(x)\mid x\in A\}\subseteq \text{Codominio}=B')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Dominio, codominio y rango', '<ul class="mb-0"><li><b>Dominio</b>: los valores de entrada (primeras componentes).</li><li><b>Codominio</b>: el conjunto de llegada que se declara, ' + tex('B') + '.</li><li><b>Rango</b> (imagen): los valores que <b>de verdad</b> se obtienen. Siempre ' + tex(r'\text{Ran}\subseteq B') + ', y puede ser más pequeño.</li></ul>', os_('os12', '1.2 «Dominio y rango»')),
              tarjeta('def', 'Regla de correspondencia', '<p class="mb-0">Es la instrucción que dice cómo se obtiene la imagen: con una expresión (' + tex('f(x)=2x+1') + '), una tabla, un diagrama o una frase («a cada estudiante, su número de cuenta»).</p>'),
              tarjeta('alerta', '«Contradominio»: una palabra con dos usos', '<p class="mb-1">En los libros en español aparece también la palabra <b>contradominio</b>, pero no todos la usan igual:</p><ul class="mb-1"><li>Como sinónimo de <b>codominio</b> (conjunto de llegada): «el contradominio es el conjunto de llegada, e incluye la imagen» (Definicion.de).</li><li>Como sinónimo de <b>imagen</b> o rango: «contradominio o imagen», y para ' + tex(r'y=\tfrac{x+2}{x-3}') + ' se obtiene «contradominio ' + tex(r'=\mathbb{R}-\{1\}') + '» (Aquino-Alfaro, UAEH).</li></ul><p class="mb-0">Cuando leas «contradominio», revisa si se refiere a todo el conjunto de llegada o solo a los valores que se alcanzan. En esta página: <b>codominio</b> = conjunto de llegada y <b>rango</b> = imagen.</p>', DEFCD + ' ' + AQUINO),
          )
          + explora('lab-dcc', 'Explora: dominio, codominio y contradominio en dos ejemplos (animación)',
                    '<p>Elige un ejemplo y avanza por las etapas del análisis. Cada etapa ilumina en la figura el conjunto del que se habla.</p>'
                    + '<div class="d-flex flex-wrap gap-2 mb-2 sel-dcc" role="group" aria-label="Ejemplo"><button type="button" class="btn-lab" data-e="dis" aria-pressed="true">Ejemplo 1: s(x) = x² en conjuntos finitos</button><button type="button" class="btn-lab btn-lab--sec" data-e="rac" aria-pressed="false">Ejemplo 2: y = (x + 2)/(x − 3)</button></div>'
                    + svg('Figura del ejemplo con el dominio, el codominio y el rango resaltados', '0 0 640 320')
                    + btns(('prev', '◀ Anterior', 1), ('next', 'Siguiente ▶'), ('play', '⏵ Reproducir el análisis', 1))
                    + '<p class="small text-muted mb-1 dcc-etapa" aria-live="polite"></p><div class="mx-resumen" aria-live="polite"></div>')
          + ejemplo('ej-pares', 'Ejemplo interactivo: dominio, rango y codominio de una relación',
                    '<b>Propuesta inicial:</b> la relación ' + tex(r'\{(1,2),(2,4),(3,2),(4,8)\}') + ' con codominio ' + tex(r'B=\{1,2,\ldots,8\}') + '. Escribe tus pares (enteros) y tu codominio.',
                    [campo('pares', 'Pares (x, y)', '(1,2), (2,4), (3,2), (4,8)', ancho='20rem'), campo('cod', 'Codominio B (lista)', '1, 2, 3, 4, 5, 6, 7, 8', ancho='16rem')],
                    svg('Diagrama sagital de la relación', '0 0 640 300'),
                    ch=[('No función', {'pares': '(1,2), (1,5), (2,3)', 'cod': '1, 2, 3, 4, 5'}), ('Rango = codominio', {'pares': '(-1,1), (0,0), (1,1), (2,4)', 'cod': '0, 1, 4'})], boton='Analizar'))
    b4 = (setdef(r'\text{verbal}\ \leftrightarrow\ \text{algebraica}\ \leftrightarrow\ \text{tabla}\ \leftrightarrow\ \text{sagital}\ \leftrightarrow\ \text{gráfica}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Cinco registros de una misma función', '<p class="mb-0">Una función puede darse con palabras, con una expresión algebraica, con una tabla, con un diagrama sagital o con una gráfica. Cada registro muestra algo distinto: la tabla da valores exactos, la gráfica muestra la tendencia y la expresión permite calcular cualquier valor.</p>', os_('os11', '1.1')),
              tarjeta('alerta', 'Verifica tus bosquejos', '<p class="mb-0">El programa sugiere bosquejar a lápiz y papel y verificar con software dinámico. Haz tu tabla y tu gráfica en el cuaderno y compáralas con el laboratorio.</p>'),
          )
          + lab_sl('lab-reg', 'Explora: los cinco registros a la vez', 'Gráfica de f con el punto (x, f(x))', vb='0 0 640 320',
                   extra=svg('Diagrama sagital de f para x de −2 a 2', '0 0 640 220', cls='mx-fig mx-fig--sag')))
    cuerpo = (leccion('a1', '1. Relación y función', C1, '1', b1, apr=1, small='Historia, diagramas sagitales', codigo=ap(1, 1))
              + leccion('a2', '2. Definición', C2, '2', b2, apr=2, small='La prueba de la recta vertical', codigo=ap(1, 2))
              + leccion('a3', '3. Dominio y rango', C3, '3', b3, apr=3, small='Dominio, codominio, rango y regla', codigo=ap(1, 3))
              + leccion('a4', '4. Registros', C4, '4', b4, apr=4, small='Verbal, algebraico, tabular, sagital y gráfico', codigo=ap(1, 4))
              + ejercicios() + fuentes([PROG, FUNC, os_('os11', '1.1 «Funciones y notación de funciones»'), os_('os12', '1.2 «Dominio y rango»'), DOERR, AQUINO, DEFCD, PLANTILLA]))
    return pag(1, 1, 'relacion-funcion-dominio-codominio-y-rango', '1.1 Relación, función, dominio, codominio y rango', tex(r'f:A\to B'), 'f de A en B', cuerpo, [F_FUN])


def p12():
    b5 = (setdef(r'f(x)=a_nx^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0,\qquad a_n\neq0,\ n\in\mathbb{N}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Función polinomial', '<p class="mb-0">Los exponentes son enteros no negativos y los coeficientes, números reales. El <b>grado</b> es el mayor exponente con coeficiente distinto de cero; ' + tex('a_n') + ' es el <b>coeficiente principal</b> y ' + tex('a_0') + ' el <b>término independiente</b>. No son polinomiales ' + tex(r'\sqrt{x}') + ' ni ' + tex(r'\tfrac{1}{x}') + '.</p>', os_('os33', '3.3 «Funciones potencia y funciones polinómicas»')),
              tarjeta('ctx', 'Situaciones que se modelan con polinomios', '<p class="mb-0">Áreas (grado 2), volúmenes (grado 3), la altura de un objeto lanzado (grado 2) o el ingreso cuando el precio baja con la cantidad vendida. Ejemplo clásico: una caja sin tapa hecha con una lámina a la que se recortan cuadrados en las esquinas.</p>', os_('os33', '3.3')),
          )
          + ejemplo('ej-caja', 'Ejemplo interactivo: el volumen de una caja sin tapa',
                    '<b>Propuesta inicial:</b> lámina de <span class="c-par">30 cm × 20 cm</span>; se recortan cuadrados de lado <span class="c-par">x</span> en las esquinas y se doblan las pestañas. Construye ' + tex('V(x)') + ', su dominio en el contexto y una tabla.',
                    [campo('L', 'Largo (cm)', '30', ancho='7rem'), campo('W', 'Ancho (cm)', '20', ancho='7rem'), campo('x', 'Recorte x (cm)', '4', ancho='7rem')],
                    svg('Lámina con los cuadrados recortados y la caja armada', '0 0 640 260'),
                    ch=[('Cuadrada 24 × 24', {'L': '24', 'W': '24', 'x': '4'}), ('Carta 28 × 21.5', {'L': '28', 'W': '21.5', 'x': '3'})], boton='Modelar'))
    b6 = (setdef(r'f(\color{#1565C0}{3})=2(\color{#1565C0}{3})^2-5(\color{#1565C0}{3})+1=4')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Notación funcional', '<p class="mb-0">' + tex('f(x)') + ' se lee «' + tex('f') + ' de ' + tex('x') + '»: es el <b>valor</b> que la función asigna a ' + tex('x') + '. No es un producto. ' + tex('f(3)') + ' significa: sustituye ' + tex('x') + ' por 3 en <b>cada</b> aparición.</p>', os_('os11', '1.1')),
              tarjeta('alerta', 'Errores frecuentes', '<p class="mb-0">' + tex('f(x+h)') + ' no es ' + tex('f(x)+h') + ', y ' + tex('f(-2)') + ' con ' + tex('f(x)=x^2') + ' es ' + tex('(-2)^2=4') + ', no ' + tex('-4') + ': usa paréntesis al sustituir.</p>'),
          )
          + lab_sl('lab-maq', 'Explora: la máquina f (animación)', 'Máquina que recibe x y entrega f(x)', vb='0 0 640 200',
                   botones=[('play', '⏵ Meter x a la máquina'), ('limpia', 'Borrar puntos', 1)],
                   extra=svg('Puntos (x, f(x)) obtenidos con la máquina', '0 0 640 300', cls='mx-fig mx-fig--g')))
    b7 = (setdef(r'(x,\ f(x))\ \text{en una tabla}\ \Rightarrow\ \text{puntos de la gráfica}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Evaluar, tabular y graficar', '<ol class="mb-0"><li>Elige valores de ' + tex('x') + ' (incluye negativos y el cero).</li><li>Sustituye con paréntesis y respeta la jerarquía: potencias, productos, sumas.</li><li>Ubica cada par ' + tex('(x,f(x))') + ' y únelos con una curva <b>suave</b>: las gráficas de los polinomios no tienen saltos ni picos.</li></ol>', os_('os34', '3.4 «Gráfico de funciones polinómicas»')),
          )
          + ejemplo('ej-eval', 'Ejemplo interactivo: evalúa, tabula y grafica',
                    '<b>Propuesta inicial:</b> ' + tex('f(x)=x^3-4x+1') + ', con coeficientes de mayor a menor grado ' + tex('1,\\ 0,\\ -4,\\ 1') + ', evaluada en ' + tex('x=-2,-1,0,1,2') + '.',
                    [campo('c', 'Coeficientes (de mayor a menor grado)', '1, 0, -4, 1', ancho='16rem'), campo('xs', 'Valores de x', '-2, -1, 0, 1, 2', ancho='14rem')],
                    svg('Gráfica con los puntos de la tabla', '0 0 640 320'),
                    ch=[('2x² − 5x + 1', {'c': '2, -5, 1', 'xs': '-1, 0, 1, 2, 3'}), ('x⁴ − 5x² + 4', {'c': '1, 0, -5, 0, 4', 'xs': '-2, -1, 0, 1, 2'})], boton='Evaluar'))
    b8 = (setdef(r'-2<x\le 3\iff x\in(-2,\ 3]')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Notación de intervalos', tabla(['Desigualdad', 'Intervalo', 'Extremos'], [
                  [tex('a\\le x\\le b'), tex('[a,b]'), 'incluidos (punto relleno)'], [tex('a<x<b'), tex('(a,b)'), 'excluidos (punto vacío)'],
                  [tex('a\\le x<b'), tex('[a,b)'), 'mixto'], [tex('x\\ge a'), tex('[a,\\infty)'), tex('\\infty') + ' siempre abierto'], [tex('x\\in\\mathbb{R}'), tex('(-\\infty,\\infty)'), 'todos los reales']]), os_('os12', '1.2 «Dominio y rango»')),
              tarjeta('ctx', 'Dominio y rango de los polinomios', '<p class="mb-0">El dominio de todo polinomio es ' + tex('(-\\infty,\\infty)') + '. El rango depende del grado: si es impar, también es ' + tex('(-\\infty,\\infty)') + '; si es par, tiene un valor mínimo (o máximo) y queda como ' + tex('[m,\\infty)') + ' o ' + tex('(-\\infty,M]') + '.</p>', os_('os12', '1.2')),
          )
          + explora('lab-int', 'Explora: de la desigualdad al intervalo y a la recta numérica',
                    '<p>Arrastra los extremos (o usa las flechas) y elige si cada uno se incluye, se excluye o es infinito.</p><div class="lab-form">'
                    + campo('izq', 'Extremo izquierdo', [('c', 'Incluido [ ]'), ('a', 'Excluido ( )'), ('i', '−∞')], 'select', fid='int-izq')
                    + campo('der', 'Extremo derecho', [('a', 'Excluido ( )'), ('c', 'Incluido [ ]'), ('i', '+∞')], 'select', fid='int-der') + '</div>'
                    + svg('Recta numérica con el intervalo', '0 0 640 140') + '<div class="mx-resumen" aria-live="polite"></div>'))
    cuerpo = (leccion('a5', '5. Situaciones', C1, '5', b5, apr=5, small='Funciones polinomiales en contexto', codigo=ap(1, 5))
              + leccion('a6', '6. Notación funcional', C2, '6', b6, apr=6, small='f(x) es un valor, no un producto', codigo=ap(1, 6))
              + leccion('a7', '7. Evaluar y graficar', C3, '7', b7, apr=7, small='De la tabla a la gráfica', codigo=ap(1, 7))
              + leccion('a8', '8. Intervalos', C4, '8', b8, apr=8, small='Dominio y rango con intervalos', codigo=ap(1, 8))
              + ejercicios() + fuentes([PROG, os_('os11', '1.1 «Funciones y notación de funciones»'), os_('os12', '1.2 «Dominio y rango»'), os_('os33', '3.3 «Funciones potencia y funciones polinómicas»'), os_('os34', '3.4 «Gráfico de funciones polinómicas»'), PLANTILLA]))
    return pag(1, 2, 'funcion-polinomial-notacion-funcional-e-intervalos', '1.2 Función polinomial: notación funcional e intervalos', tex(r'f(x)=a_nx^n+\cdots+a_1x+a_0'), 'f de x igual a a sub n por x a la n más… más a sub cero', cuerpo, [F_POL, F_INT])


def p13():
    b9 = (setdef(r'f(x)=(x-k)\,q(x)+r,\qquad r=f(k)')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'División sintética', '<p class="mb-0">Atajo para dividir un polinomio entre ' + tex('x-k') + ' usando solo sus coeficientes (¡incluye los ceros de los términos que faltan!): <b>baja</b> el primero, <b>multiplica</b> por ' + tex('k') + ', <b>suma</b> con el siguiente y repite. La última suma es el residuo; las demás, los coeficientes del cociente (un grado menos).</p>', os_('os35', '3.5 «Dividir polinomios»')),
              tarjeta('def', 'Teorema del residuo', '<p class="mb-0">Al dividir ' + tex('f(x)') + ' entre ' + tex('x-k') + ', el residuo es ' + tex('f(k)') + '. Así, la división sintética es otra forma de evaluar.</p>', os_('os36', '3.6 «Ceros de funciones polinómicas»')),
              tarjeta('def', 'Teorema del factor y su recíproco', '<p class="mb-0">' + tex('k') + ' es un cero de ' + tex('f') + ' (' + tex('f(k)=0') + ') <b>si y solo si</b> ' + tex('x-k') + ' es factor de ' + tex('f(x)') + '. Entonces ' + tex('f(x)=(x-k)q(x)') + ' y los demás ceros se buscan en ' + tex('q(x)') + '.</p>', os_('os36', '3.6')),
          )
          + ejemplo('ej-sint', 'Ejemplo interactivo: división sintética paso a paso',
                    '<b>Propuesta inicial:</b> divide ' + tex('f(x)=2x^3-3x^2-11x+6') + ' entre ' + tex('x-3') + '. Escribe los coeficientes (de mayor a menor grado, con 0 en los que falten) y ' + tex('k') + '.',
                    [campo('c', 'Coeficientes de f', '2, -3, -11, 6', ancho='14rem'), campo('k', 'k (divisor x − k)', '3', ancho='8rem')],
                    '<div class="sint-caja"></div>',
                    ch=[('x³ − 8 entre x − 2', {'c': '1, 0, 0, -8', 'k': '2'}), ('x⁴ − 3x² + 2 entre x + 1', {'c': '1, 0, -3, 0, 2', 'k': '-1'}), ('k fraccionario: 1/2', {'c': '2, -3, -11, 6', 'k': '1/2'})], boton='Dividir')
          + lab_sl('lab-res', 'Explora: el residuo es el valor de la función', 'Gráfica de f con el punto (k, f(k)) y el residuo de dividir entre x − k', vb='0 0 640 320'))
    b9b = (setdef(r'f(x)=a_n(x-c_1)(x-c_2)\cdots(x-c_n)')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Teorema fundamental del álgebra', '<p class="mb-0">Todo polinomio de grado ' + tex('n\\ge1') + ' tiene exactamente ' + tex('n') + ' raíces complejas si se cuentan con su multiplicidad. Las raíces reales son los <b>ceros</b> de la función (cortes con el eje ' + tex('x') + '); las no reales aparecen en pares conjugados ' + tex('a\\pm bi') + ' cuando los coeficientes son reales.</p>', os_('os36', '3.6')),
               tarjeta('def', 'Teorema de las raíces racionales', '<p class="mb-0">Si ' + tex('f') + ' tiene coeficientes enteros y ' + tex('\\tfrac{p}{q}') + ' (simplificada) es raíz, entonces ' + tex('p') + ' divide al término independiente ' + tex('a_0') + ' y ' + tex('q') + ' divide al coeficiente principal ' + tex('a_n') + '. Da una lista <b>finita</b> de candidatos para probar con división sintética.</p>', os_('os36', '3.6')),
               tarjeta('alerta', 'Ceros y raíces', '<p class="mb-0">Los <b>ceros</b> son valores de ' + tex('x') + ' donde ' + tex('f(x)=0') + '; las <b>raíces</b> son las soluciones de la ecuación ' + tex('f(x)=0') + '. Un polinomio puede tener raíces complejas que no se ven en la gráfica.</p>'),
           )
           + ejemplo('ej-rac', 'Ejemplo interactivo: candidatos, raíces y factorización completa',
                     '<b>Propuesta inicial:</b> ' + tex('f(x)=2x^3-3x^2-11x+6') + '. Escribe coeficientes <b>enteros</b> de un polinomio de grado 2 a 5.',
                     [campo('c', 'Coeficientes enteros de f', '2, -3, -11, 6', ancho='16rem')],
                     svg('Gráfica de f con sus ceros reales', '0 0 640 320'),
                     ch=[('x³ − 2x² + x − 2 (complejas)', {'c': '1, -2, 1, -2'}), ('x⁴ − 5x² + 4', {'c': '1, 0, -5, 0, 4'}), ('x³ − 3x − 2 (raíz doble)', {'c': '1, 0, -3, -2'}), ('x³ − 2 (irracional)', {'c': '1, 0, 0, -2'})], boton='Factorizar'))
    b9c = (setdef(r'(x-r)^m:\quad m\ \text{impar}\Rightarrow\text{cruza},\qquad m\ \text{par}\Rightarrow\text{rebota}')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Multiplicidad y forma de la gráfica', '<p class="mb-0">Si ' + tex('(x-r)^m') + ' es factor y ' + tex('m') + ' es la mayor potencia posible, ' + tex('r') + ' tiene multiplicidad ' + tex('m') + '. Con ' + tex('m=1') + ' la curva cruza el eje; con ' + tex('m') + ' par lo toca y regresa; con ' + tex('m\\ge3') + ' impar cruza aplanándose.</p>', os_('os34', '3.4')),
               tarjeta('def', 'Raíces irracionales: bisección', '<p class="mb-0">Si ' + tex('f(a)') + ' y ' + tex('f(b)') + ' tienen signos contrarios, hay un cero entre ' + tex('a') + ' y ' + tex('b') + ' (teorema del valor intermedio). Evalúa en el punto medio y quédate con la mitad donde cambia el signo: cada paso reduce el intervalo a la mitad.</p>', os_('os34', '3.4 (teorema del valor intermedio)')),
           )
           + lab_sl('lab-mult', 'Explora: multiplicidad par e impar', 'Gráfica de f(x) = (x + 2) elevado a m1 por (x − 1) elevado a m2', vb='0 0 640 320')
           + ejemplo('ej-bis', 'Ejemplo interactivo: aproxima una raíz irracional por bisección',
                     '<b>Propuesta inicial:</b> ' + tex('f(x)=x^3-2') + ' en ' + tex('[1,\\ 2]') + ' (busca ' + tex('\\sqrt[3]{2}') + '), con 6 iteraciones.',
                     [campo('c', 'Coeficientes de f', '1, 0, 0, -2', ancho='13rem'), campo('a', 'a', '1', ancho='5rem'), campo('b', 'b', '2', ancho='5rem'), campo('n', 'Iteraciones', '6', ancho='6rem')],
                     svg('Gráfica de f con el intervalo que se reduce', '0 0 640 300'),
                     ch=[('x² − 2 en [1, 2]', {'c': '1, 0, -2', 'a': '1', 'b': '2', 'n': '8'}), ('x³ − x − 1 en [1, 2]', {'c': '1, 0, -1, -1', 'a': '1', 'b': '2', 'n': '7'})], boton='Aproximar'))
    cuerpo = (leccion('a9', '9. División sintética', C1, '9', b9, apr=9, small='Residuo y factor', codigo=ap(1, 9))
              + leccion('a9b', 'Raíces racionales', C2, '9', b9b, tit='Ceros, raíces y teorema fundamental del álgebra', small='Candidatos ±p/q y factorización completa')
              + leccion('a9c', 'Multiplicidad', C3, '9', b9c, tit='Multiplicidad y aproximación de raíces irracionales', small='Cruza o rebota; bisección')
              + ejercicios() + fuentes([PROG, os_('os35', '3.5 «Dividir polinomios»'), os_('os36', '3.6 «Ceros de funciones polinómicas»'), os_('os34', '3.4 «Gráfico de funciones polinómicas»'), PLANTILLA]))
    return pag(1, 3, 'division-sintetica-teorema-del-residuo-teorema-del-factor', '1.3 División sintética, teorema del residuo, teorema del factor y su recíproco', tex(r'f(x)=(x-k)\,q(x)+f(k)'), 'f de x igual a x menos k por q de x más f de k', cuerpo, [F_DIV])


def p14():
    b10 = (setdef(r'\text{ceros } r_1,\ldots,r_n\ \Rightarrow\ f(x)=a(x-r_1)(x-r_2)\cdots(x-r_n)')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'De los ceros a la expresión', '<p class="mb-0">Cada cero ' + tex('r') + ' aporta el factor ' + tex('(x-r)') + ', repetido tantas veces como su multiplicidad. El coeficiente ' + tex('a') + ' no cambia los ceros: estira o refleja la gráfica. Para hallarlo se usa otro punto de la gráfica (por ejemplo, la intersección con el eje ' + tex('y') + ').</p>', os_('os34', '3.4')),
               tarjeta('ctx', 'Forma factorizada y forma desarrollada', '<p class="mb-0">La factorizada muestra los <b>ceros</b>; la desarrollada muestra el <b>grado</b>, el coeficiente principal y la ordenada al origen ' + tex('f(0)=a_0') + '. Desarrollar es multiplicar los factores.</p>'),
           )
           + lab_sl('lab-ceros', 'Explora: arrastra los ceros sobre el eje', 'Polinomio de grado 3 con tres ceros arrastrables', vb='0 0 640 340')
           + ejemplo('ej-desde', 'Ejemplo interactivo: construye la función a partir de sus ceros',
                     '<b>Propuesta inicial:</b> ceros ' + tex('-2,\\ 1,\\ 3') + ' y la gráfica pasa por ' + tex('(0,\\ 12)') + '. Repite un cero para darle multiplicidad.',
                     [campo('r', 'Ceros (lista)', '-2, 1, 3', ancho='12rem'), campo('x0', 'Punto: x', '0', ancho='5rem'), campo('y0', 'Punto: y', '12', ancho='5rem')],
                     svg('Gráfica de la función construida', '0 0 640 320'),
                     ch=[('Raíz doble: 1, 1, −2 por (0, 4)', {'r': '1, 1, -2', 'x0': '0', 'y0': '4'}), ('Grado 4: −3, −1, 1, 3 por (0, −9)', {'r': '-3, -1, 1, 3', 'x0': '0', 'y0': '-9'})], boton='Construir'))
    b11 = (setdef(r'f(x)=ax^n+b:\quad n\ \text{par}\ \cup\ \text{o}\ \cap;\qquad n\ \text{impar}\ \nearrow\ \text{o}\ \searrow')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Comportamiento en los extremos', '<p class="mb-0">Para ' + tex('|x|') + ' grande manda el término principal ' + tex('a_nx^n') + '. Grado <b>par</b>: los dos extremos van hacia el mismo lado (arriba si ' + tex('a_n>0') + '). Grado <b>impar</b>: van a lados opuestos (sube a la derecha si ' + tex('a_n>0') + ').</p>', os_('os33', '3.3')),
               tarjeta('def', 'Bosquejo a partir de los ceros', '<ol class="mb-0"><li>Ceros y su multiplicidad (¿cruza o rebota?).</li><li>Ordenada al origen ' + tex('f(0)') + '.</li><li>Comportamiento en los extremos.</li><li>Valores de prueba entre ceros consecutivos.</li><li>Curva suave; a lo más ' + tex('n-1') + ' vueltas.</li></ol>', os_('os34', '3.4')),
           )
           + lab_sl('lab-pot', 'Explora: los parámetros de f(x) = axⁿ + b', 'Gráfica de a por x a la n más b', vb='0 0 640 320')
           + ejemplo('ej-bosq', 'Ejemplo interactivo: bosquejo de un polinomio factorizado',
                     '<b>Propuesta inicial:</b> ' + tex('f(x)=-\\tfrac{1}{2}(x+3)(x-1)^2(x-4)') + ': escribe ' + tex('a') + ' y los ceros (repite los dobles).',
                     [campo('a', 'Coeficiente a', '-1/2', ancho='7rem'), campo('r', 'Ceros', '-3, 1, 1, 4', ancho='12rem')],
                     svg('Bosquejo paso a paso', '0 0 640 320'),
                     ch=[('(x + 1)³(x − 2)', {'a': '1', 'r': '-1, -1, -1, 2'}), ('2x(x − 3)', {'a': '2', 'r': '0, 3'})], boton='Bosquejar'))
    cuerpo = (leccion('a10', '10. Expresión algebraica', C1, '10', b10, apr=10, small='De los ceros a la función', codigo=ap(1, 10))
              + leccion('a11', '11. Bosquejo', C2, '11', b11, apr=11, small='Ceros, multiplicidad y extremos', codigo=ap(1, 11))
              + ejercicios() + fuentes([PROG, os_('os33', '3.3 «Funciones potencia y funciones polinómicas»'), os_('os34', '3.4 «Gráfico de funciones polinómicas»'), PLANTILLA]))
    return pag(1, 4, 'representacion-algebraica-y-grafica-de-una-funcion', '1.4 Representación algebraica y gráfica de una función polinomial', tex(r'f(x)=a(x-r_1)^{m_1}\cdots(x-r_k)^{m_k}'), 'f de x igual a a por x menos r uno a la m uno, etcétera', cuerpo, [F_GRAF])


def p15():
    b12 = (setdef(r'\text{situación}\ \to\ \text{variables}\ \to\ f(x)\ \to\ \text{dominio en contexto}\ \to\ \text{respuesta}')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Modelar con polinomios', '<ol class="mb-0"><li>Identifica la variable independiente y sus unidades.</li><li>Escribe la cantidad que se pide como función de ella.</li><li>Restringe el dominio a lo que tiene sentido (longitudes positivas, años del estudio).</li><li>Usa tabla o gráfica para responder y revisa que la respuesta sea razonable.</li></ol>', POLYA),
               tarjeta('alerta', 'Cuidado al extrapolar', '<p class="mb-0">Un polinomio que ajusta bien unos datos puede dar predicciones absurdas fuera de ellos (por ejemplo, una población negativa). El dominio de un modelo es el intervalo donde fue validado.</p>'),
               tarjeta('ctx', 'Datos reales: población de México', '<p class="mb-0">Censos del INEGI: 25.8 millones (1950), 48.2 (1970), 81.2 (1990), 112.3 (2010) y 126.0 (2020). En el laboratorio ajustas polinomios de grado 1, 2 o 3 y comparas sus predicciones.</p>', INEGI),
           )
           + lab_sl('lab-caja2', 'Explora: ¿qué recorte da la caja más grande? (animación)', 'Caja que se arma con el recorte x', vb='0 0 640 240',
                    botones=[('play', '⏵ Armar y recorrer todos los recortes')], intro='Lámina de 30 cm × 20 cm (la de 1.2). Mueve el recorte o reproduce la animación: la caja se arma y luego se prueban todos los recortes posibles.',
                    extra=svg('Gráfica del volumen V(x) con el punto actual', '0 0 640 300', cls='mx-fig mx-fig--g'))
           + lab_sl('lab-pob', 'Explora: población de México (INEGI) y modelos polinomiales', 'Datos censales y polinomio de ajuste', vb='0 0 640 340',
                    extra='<div class="d-flex flex-wrap gap-2 mt-2 sel-grado" role="group" aria-label="Grado del polinomio"><button type="button" class="btn-lab btn-lab--sec" data-g="1">Grado 1</button><button type="button" class="btn-lab" data-g="2">Grado 2</button><button type="button" class="btn-lab btn-lab--sec" data-g="3">Grado 3</button></div>')
           + ejemplo('ej-corral', 'Ejemplo interactivo: el corral junto al río',
                     '<b>Propuesta inicial:</b> con <span class="c-par">120 m</span> de malla se cerca un terreno rectangular junto a un río (ese lado no lleva malla). Si ' + tex('x') + ' es el lado perpendicular al río, ¿qué área se encierra y cuál es la mayor?',
                     [campo('P', 'Malla disponible (m)', '120', ancho='8rem'), campo('x', 'Lado x (m)', '20', ancho='7rem')],
                     svg('Corral junto al río y gráfica del área', '0 0 640 300'),
                     ch=[('200 m de malla', {'P': '200', 'x': '40'})], boton='Modelar'))
    cuerpo = (leccion('a12', '12. Modelos polinomiales', C1, '12', b12, apr=12, small='Áreas, volúmenes y datos', codigo=ap(1, 12))
              + ejercicios() + fuentes([PROG, INEGI, os_('os33', '3.3'), os_('os34', '3.4'), POLYA, PLANTILLA]))
    return pag(1, 5, 'problemas-de-aplicacion', '1.5 Problemas de aplicación', tex(r'V(x)=x(L-2x)(A-2x)'), 'V de x igual a x por L menos 2x por A menos 2x', cuerpo, [F_POL, F_GRAF])


PAGINAS = [p11, p12, p13, p14, p15]


# =============================================================== UNIDAD 2 · Funciones racionales y con radicales
AGN = mth('Biographies/Agnesi/', 'Maria Gaetana Agnesi')
WITCH = 'Weisstein, E. W. ' + enlace('https://mathworld.wolfram.com/WitchofAgnesi.html', '«Witch of Agnesi»') + '. <i>MathWorld</i>, Wolfram Research.'
UP2 = 'https://openstax.org/books/university-physics-volume-2/pages/'
UP1 = 'https://openstax.org/books/university-physics-volume-1/pages/'
COUL = 'OpenStax. ' + enlace(UP2 + '5-3-coulombs-law', '<i>University Physics</i>, vol. 2, 5.3 «Coulomb\'s Law»') + ' (CC BY 4.0).'
PARAL = 'OpenStax. ' + enlace(UP2 + '10-2-resistors-in-series-and-parallel', '<i>University Physics</i>, vol. 2, 10.2 «Resistors in Series and Parallel»') + ' (CC BY 4.0).'
GASES = 'OpenStax. ' + enlace('https://openstax.org/books/chemistry-2e/pages/9-2-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law', '<i>Chemistry 2e</i>, 9.2 (ley de Boyle)') + ' (CC BY 4.0).'
TORR = 'OpenStax. ' + enlace('https://openstax.org/books/college-physics-2e/pages/12-3-the-most-general-applications-of-bernoullis-equation', '<i>College Physics 2e</i>, 12.3 (teorema de Torricelli)') + ' (CC BY 4.0).'
PEND = 'OpenStax. ' + enlace(UP1 + '15-4-pendulums', '<i>University Physics</i>, vol. 1, 15.4 «Pendulums»') + ' (CC BY 4.0).'
CAIDA = 'OpenStax. ' + enlace(UP1 + '3-5-free-fall', '<i>University Physics</i>, vol. 1, 3.5 «Free Fall»') + ' (CC BY 4.0).'
CODATA_G = 'NIST. ' + enlace('https://physics.nist.gov/cgi-bin/cuu/Value?bg', 'Constante de gravitación G (CODATA)') + '.'
NASA_TL = 'NASA NSSDC. ' + enlace('https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html', '<i>Earth Fact Sheet</i>') + ' y ' + enlace('https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html', '<i>Moon Fact Sheet</i>') + '. Consultados en diciembre de 2026.'
GATO = 'Merzon, G. ' + enlace('https://dev.mccme.ru/~merzon/mirror/mp-cat/index-en.html', '«Kitten on a Ladder»') + ' (Mathematical Etudes).'
F_RAC = ('Funciones racionales', [
    fx(r'f(x)=\dfrac{p(x)}{q(x)},\quad q(x)\neq0', 'Forma general (p y q polinomios)'),
    fx(r'\text{Dom}(f)=\mathbb{R}-\{x\mid q(x)=0\}', 'Dominio'),
    fx(r'q(a)=0,\ p(a)\neq0\ \Rightarrow\ x=a\ \text{asíntota vertical}', 'Asíntota vertical'),
    fx(r'p(a)=q(a)=0\ \Rightarrow\ \text{hueco en } x=a', 'Factor común: punto de discontinuidad (hueco)'),
    fx(r'\text{gr}\,p<\text{gr}\,q\Rightarrow y=0;\quad \text{gr}\,p=\text{gr}\,q\Rightarrow y=\dfrac{a_n}{b_n}', 'Asíntota horizontal (cociente de coeficientes principales)'),
])
F_LEYES = ('Leyes de variación inversa', [
    fx(r'v=\dfrac{d}{t}', 'Movimiento rectilíneo uniforme'),
    fx(r'F=k\dfrac{q_1q_2}{r^2},\quad k\approx8.99\times10^{9}\ \tfrac{\text{N·m}^2}{\text{C}^2}', 'Ley de Coulomb'),
    fx(r'F=G\dfrac{m_1m_2}{r^2},\quad G=6.674\,30\times10^{-11}\ \tfrac{\text{m}^3}{\text{kg·s}^2}', 'Gravitación universal (CODATA)'),
    fx(r'PV=k\ \Rightarrow\ P=\dfrac{k}{V}', 'Ley de Boyle (temperatura constante)'),
    fx(r'I=\dfrac{V}{R}', 'Ley de Ohm'),
    fx(r'\dfrac{1}{R}=\dfrac{1}{R_1}+\dfrac{1}{R_2}\ \Rightarrow\ R=\dfrac{R_1R_2}{R_1+R_2}', 'Resistencias en paralelo'),
])
F_RAD = ('Funciones con radicales', [
    fx(r'f(x)=\sqrt{ax+b},\qquad f(x)=\sqrt{ax^2+bx+c}', 'Formas del programa'),
    fx(r'\text{Dom}(f)=\{x\mid \text{radicando}\ge0\}', 'Dominio: radicando no negativo'),
    fx(r'f(x)=0\iff\text{radicando}=0', 'Ceros'),
    fx(r'\text{Ran}\subseteq[0,\infty)', 'La raíz cuadrada principal nunca es negativa'),
])
F_FIS = ('Modelos con radicales', [
    fx(r't=\sqrt{\dfrac{2h}{g}},\qquad g=9.806\,65\ \text{m/s}^2', 'Caída libre desde altura h (gravedad estándar)'),
    fx(r'v=\sqrt{2gh}', 'Teorema de Torricelli (salida por un orificio a profundidad h)'),
    fx(r'T=2\pi\sqrt{\dfrac{L}{g}}', 'Periodo del péndulo simple (oscilaciones pequeñas)'),
    fx(r'y=k\pm\sqrt{r^2-(x-h)^2}', 'Circunferencia despejada en y'),
])


def p21():
    b = (setdef(r'f(x)=\dfrac{p(x)}{q(x)},\qquad q(x)\neq0,\quad \text{gr}\,p,\ \text{gr}\,q\le2')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Función racional', '<p class="mb-0">Es el cociente de dos polinomios. Está definida donde el denominador no se anula; en esos valores la gráfica se rompe. En esta unidad, ' + tex('p') + ' y ' + tex('q') + ' tienen grado menor o igual a dos.</p>', os_('os37', '3.7 «Funciones racionales»')),
             tarjeta('ctx', 'Variación inversa: v = d / t', '<p class="mb-0">Para recorrer la misma distancia ' + tex('d') + ' en menos tiempo hay que ir más rápido: si ' + tex('t') + ' se acerca a 0, ' + tex('v') + ' crece sin límite; si ' + tex('t') + ' es muy grande, ' + tex('v') + ' se acerca a 0. Ese comportamiento no lo tiene ningún polinomio.</p>'),
             tarjeta('alerta', 'Diferencias con los polinomios', '<ul class="mb-0"><li>Su dominio puede excluir valores.</li><li>Su gráfica puede tener varias ramas y huecos.</li><li>Puede acercarse a rectas (asíntotas) sin tocarlas.</li></ul>', os_('os37', '3.7')),
         )
         + lab_sl('lab-vel', 'Explora: ¿qué pasa con v cuando t se acerca a cero? (animación)', 'Auto que recorre la distancia d en el tiempo t y gráfica de v = d/t', vb='0 0 640 130',
                  botones=[('play', '⏵ Recorrer la distancia')], extra=svg('Gráfica de v = d/t', '0 0 640 320', cls='mx-fig mx-fig--g'))
         + lab_sl('lab-comp', 'Explora: polinomial frente a racional', 'Gráficas de g(x) = x + 1 y f(x) = (x + 1)/(x − a)', vb='0 0 640 320')
         + ejemplo('ej-dom', 'Ejemplo interactivo: ¿es racional?, ¿cuál es su dominio?',
                   '<b>Propuesta inicial:</b> ' + tex(r'f(x)=\dfrac{x+3}{x^2-x-6}') + '. Escribe los coeficientes del numerador y del denominador (grado ≤ 2, de mayor a menor).',
                   [campo('p', 'Numerador p(x)', '1, 3', ancho='10rem'), campo('q', 'Denominador q(x)', '1, -1, -6', ancho='10rem')],
                   svg('Gráfica con los valores excluidos del dominio', '0 0 640 300'),
                   ch=[('2x / (x² + 1)', {'p': '2, 0', 'q': '1, 0, 1'}), ('(x² − 4) / (x − 2)', {'p': '1, 0, -4', 'q': '1, -2'})], boton='Analizar'))
    cuerpo = (leccion('a1', '1. Comportamiento', C1, '1', b, apr=1, small='Variación inversa y forma general', codigo=ap(2, 1))
              + ejercicios() + fuentes([PROG, os_('os37', '3.7 «Funciones racionales»'), PLANTILLA]))
    return pag(2, 1, 'funciones-racionales-forma-general', '2.1 Funciones racionales: forma general', tex(r'f(x)=\dfrac{p(x)}{q(x)}'), 'f de x igual a p de x entre q de x', cuerpo, [F_RAC])


def p22():
    b2 = (setdef(r'\text{Dom}(f)=\mathbb{R}-\{x\mid q(x)=0\}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Dominio de una función racional', '<p class="mb-0">Se resuelve ' + tex('q(x)=0') + ' y se quitan esas soluciones de ' + tex(r'\mathbb{R}') + '. Ejemplo: en ' + tex(r'\tfrac{x+1}{x-2}') + ' el dominio es ' + tex(r'\mathbb{R}-\{2\}=(-\infty,2)\cup(2,\infty)') + '.</p>', os_('os37', '3.7')),
              tarjeta('ctx', 'Tabular cerca del valor excluido', '<p class="mb-0">El programa sugiere tabular con valores cada vez más cercanos (' + tex(r'a\pm0.1,\ a\pm0.01,\ a\pm0.001') + '): si la función crece sin límite hay una <b>asíntota vertical</b>; si se acerca a un número, hay un <b>hueco</b>.</p>'),
          )
          + lab_sl('lab-zoom', 'Explora: tabulación alrededor del valor que anula el denominador (animación)', 'Gráfica cerca de x = 2 con los puntos de la tabla', vb='0 0 640 300',
                   intro='Elige la función y reproduce: la tabla se acerca a x = 2 por la izquierda y por la derecha.',
                   botones=[('play', '⏵ Acercarse a x = 2')],
                   extra='<div class="d-flex flex-wrap gap-2 mt-2 sel-fun" role="group" aria-label="Función"><button type="button" class="btn-lab" data-f="av">f(x) = (x + 1)/(x − 2)</button><button type="button" class="btn-lab btn-lab--sec" data-f="hueco">g(x) = (x² − 4)/(x − 2)</button></div>'))
    b3 = (setdef(r'\text{ceros},\ \text{AV},\ \text{AH},\ \text{huecos},\ \text{rango}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Elementos', '<ul class="mb-0"><li><b>Huecos</b>: valores que anulan a ' + tex('p') + ' y a ' + tex('q') + ' (factor común). Se simplifica y se evalúa para ubicar el punto vacío.</li><li><b>Asíntotas verticales</b>: ceros de ' + tex('q') + ' que quedan tras simplificar.</li><li><b>Ceros</b>: ceros de ' + tex('p') + ' que quedan tras simplificar.</li><li><b>Asíntota horizontal</b>: si el grado de ' + tex('q') + ' es mayor, ' + tex('y=0') + '.</li><li><b>Rango</b>: se estima con la gráfica.</li></ul>', os_('os37', '3.7')),
              tarjeta('ctx', 'María Gaetana Agnesi (Milán, 1718–1799)', '<p class="mb-0">Publicó <i>Instituzioni analitiche</i> (1748), uno de los primeros textos completos de cálculo, escrito para enseñar. En 1750 el papa Benedicto XIV la nombró para la cátedra de matemáticas de Bolonia. La curva que lleva su nombre ya la habían estudiado Fermat y Grandi; Grandi la llamó <i>versoria</i> y en italiano se dijo <i>versiera</i>. Al traducir el libro al inglés, John Colson la confundió con <i>avversiera</i> («bruja»): de ahí «bruja de Agnesi». Después de 1752 se dedicó a obras de caridad.</p>', AGN),
              tarjeta('def', 'La curva de Agnesi', '<p class="mb-0">' + tex(r'y=\dfrac{8a^3}{x^2+4a^2}') + ': su denominador nunca es cero, así que su dominio es ' + tex(r'\mathbb{R}') + ', no tiene asíntotas verticales ni ceros, su asíntota horizontal es ' + tex('y=0') + ' y su rango es ' + tex('(0,\\ 2a]') + '. Compárala con las racionales de esta página.</p>', WITCH),
          )
          + ejemplo('ej-elem', 'Ejemplo interactivo: todos los elementos y el bosquejo',
                    '<b>Propuesta inicial:</b> ' + tex(r'f(x)=\dfrac{x^2-x-2}{x^2-4}') + ' (tiene un hueco). Escribe los coeficientes (grado ≤ 2).',
                    [campo('p', 'Numerador p(x)', '1, -1, -2', ancho='10rem'), campo('q', 'Denominador q(x)', '1, 0, -4', ancho='10rem')],
                    svg('Bosquejo con asíntotas, ceros y huecos', '0 0 640 340'),
                    ch=[('3 / (x − 1)', {'p': '3', 'q': '1, -1'}), ('(x − 3) / (x² − 1)', {'p': '1, -3', 'q': '1, 0, -1'}), ('x / (x² + 1)', {'p': '1, 0', 'q': '1, 0, 1'})], boton='Analizar')
          + lab_sl('lab-agnesi', 'Explora: construcción de la curva de Agnesi (animación)', 'Circunferencia, recta y punto que traza la curva de Agnesi', vb='0 0 640 320',
                   botones=[('play', '⏵ Trazar la curva')]))
    cuerpo = (leccion('a2', '2. Dominio', C1, '2', b2, apr=2, small='Valores que anulan el denominador', codigo=ap(2, 2))
              + leccion('a3', '3. Elementos', C2, '3', b3, apr=3, small='Ceros, asíntotas, huecos y rango; Agnesi', codigo=ap(2, 3))
              + ejercicios() + fuentes([PROG, os_('os37', '3.7 «Funciones racionales»'), AGN, WITCH, PLANTILLA]))
    return pag(2, 2, 'elementos-de-las-funciones-racionales', '2.2 Elementos de las funciones racionales', 'AV · AH · ceros · huecos', 'asíntotas verticales, horizontal, ceros y huecos', cuerpo, [F_RAC])


def p23():
    b4 = (setdef(r'\text{gr}\,p=\text{gr}\,q\ \Rightarrow\ y=\dfrac{\text{coef. principal de }p}{\text{coef. principal de }q}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Teorema de la asíntota horizontal', '<ul class="mb-0"><li>Grado del numerador menor: ' + tex('y=0') + '.</li><li>Grados iguales: ' + tex(r'y=\tfrac{a_n}{b_n}') + ' (cociente de coeficientes principales).</li><li>Grado del numerador mayor: no hay asíntota horizontal.</li></ul>', os_('os37', '3.7')),
              tarjeta('ctx', '¿Por qué?', '<p class="mb-0">Para ' + tex('|x|') + ' muy grande mandan los términos principales: ' + tex(r'\tfrac{2x+1}{x-3}\approx\tfrac{2x}{x}=2') + '. El programa sugiere comprobarlo con ' + tex('x=10,\\ 100,\\ 1000') + '.</p>'),
          )
          + lab_sl('lab-lejos', 'Explora: x = 10, 100, 1000… (animación)', 'Gráfica y tabla para valores grandes de x', vb='0 0 640 300',
                   botones=[('play', '⏵ Alejarse: x = 10, 100, 1000, 10000')], intro='Función ' + tex(r'f(x)=\dfrac{2x+1}{x-3}') + '. Observa a qué valor se acerca la tabla.'))
    b5 = (setdef(r'f(x)=\dfrac{ax+b}{cx+d}:\quad x=-\dfrac{d}{c},\quad y=\dfrac{a}{c}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Graficar a partir de los elementos', '<ol class="mb-0"><li>Factoriza y localiza huecos.</li><li>Traza las asíntotas verticales y la horizontal (líneas punteadas).</li><li>Marca ceros e intersección con el eje ' + tex('y') + '.</li><li>Da valores de ' + tex('x') + ' entre los elementos para saber de qué lado de las asíntotas va cada rama.</li><li>Estima el rango con la gráfica.</li></ol>', os_('os37', '3.7')),
              tarjeta('alerta', 'La gráfica sí puede cruzar la asíntota horizontal', '<p class="mb-0">La asíntota horizontal describe lo que pasa lejos; cerca del centro la curva puede cruzarla. Las verticales, en cambio, nunca se cruzan.</p>'),
          )
          + lab_sl('lab-coef', 'Explora: los coeficientes de f(x) = (ax + b)/(cx + d)', 'Gráfica con asíntotas que se recolocan', vb='0 0 640 340')
          + ejemplo('ej-graf', 'Ejemplo interactivo: grafica una racional con AH distinta del eje x',
                    '<b>Propuesta inicial:</b> ' + tex(r'f(x)=\dfrac{2x^2-2}{x^2-4}') + '.',
                    [campo('p', 'Numerador p(x)', '2, 0, -2', ancho='10rem'), campo('q', 'Denominador q(x)', '1, 0, -4', ancho='10rem')],
                    svg('Gráfica con asíntotas y valores de prueba', '0 0 640 340'),
                    ch=[('(3x − 6)/(x + 1)', {'p': '3, -6', 'q': '1, 1'}), ('(x² + x)/(x² − 1)', {'p': '1, 1, 0', 'q': '1, 0, -1'})], boton='Graficar'))
    cuerpo = (leccion('a4', '4. Asíntota horizontal', C1, '4', b4, apr=4, small='Grados iguales: cociente de coeficientes', codigo=ap(2, 4))
              + leccion('a5', '5. Gráfica y rango', C2, '5', b5, apr=5, small='De los elementos a la curva', codigo=ap(2, 5))
              + ejercicios() + fuentes([PROG, os_('os37', '3.7 «Funciones racionales»'), PLANTILLA]))
    return pag(2, 3, 'grafica-de-funciones-racionales', '2.3 Gráfica de funciones racionales', tex(r'y=\dfrac{a_n}{b_n}'), 'asíntota horizontal y igual a a sub n entre b sub n', cuerpo, [F_RAC])


def p24():
    b = (setdef(r'y=\dfrac{k}{x}:\ \text{al duplicar } x,\ y \text{ se reduce a la mitad}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Resistencias en paralelo', '<p class="mb-0">' + tex(r'\tfrac{1}{R}=\tfrac{1}{R_1}+\tfrac{1}{R_2}') + ', de donde ' + tex(r'R=\tfrac{R_1R_2}{R_1+R_2}') + '. Con ' + tex('R_1') + ' fija, ' + tex('R') + ' es una función racional de ' + tex('R_2') + ' con asíntota horizontal ' + tex('R=R_1') + ': la resistencia equivalente siempre es menor que la menor de las dos.</p>', PARAL),
             tarjeta('def', 'Ley de Ohm y ley de Boyle', '<p class="mb-0">Con voltaje fijo, la corriente es ' + tex(r'I=\tfrac{V}{R}') + '. Con temperatura y cantidad de gas fijas, ' + tex('PV=k') + ': ' + tex(r'P=\tfrac{k}{V}') + '. Ambas son variaciones inversas, como ' + tex(r'v=\tfrac{d}{t}') + '.</p>', GASES),
             tarjeta('def', 'Coulomb y gravitación', '<p class="mb-0">' + tex(r'F=k\tfrac{q_1q_2}{r^2}') + ' con ' + tex(r'k=\tfrac{1}{4\pi\varepsilon_0}\approx8.99\times10^9') + ' N·m²/C², y ' + tex(r'F=G\tfrac{m_1m_2}{r^2}') + ' con ' + tex(r'G=6.674\,30\times10^{-11}') + ' m³/(kg·s²). Son racionales en ' + tex('r') + ' (cuadrado inverso): al duplicar la distancia, la fuerza se divide entre 4.</p>', COUL + ' ' + CODATA_G),
         )
         + lab_sl('lab-par', 'Explora: dos resistencias en paralelo', 'Circuito y gráfica de R en función de R₂', vb='0 0 640 150',
                  extra=svg('Gráfica de la resistencia equivalente', '0 0 640 300', cls='mx-fig mx-fig--g'))
         + lab_sl('lab-boyle', 'Explora: ley de Boyle con un émbolo (animación)', 'Cilindro con émbolo y gráfica P = k/V', vb='0 0 640 300',
                  botones=[('play', '⏵ Comprimir el gas')], intro='Modelo ilustrativo: un gas a temperatura constante con ' + tex('k = PV = 200') + ' kPa·L.')
         + ejemplo('ej-grav', 'Ejemplo interactivo: fuerza entre dos cuerpos (cuadrado inverso)',
                   '<b>Propuesta inicial:</b> la Tierra (' + tex(r'5.9722\times10^{24}') + ' kg) y la Luna (' + tex(r'7.346\times10^{22}') + ' kg) a ' + tex(r'3.844\times10^{8}') + ' m (semieje mayor), datos de la NASA. Puedes escribir números como 5.9722e24.',
                   [campo('ley', 'Ley', [('g', 'Gravitación (masas en kg)'), ('c', 'Coulomb (cargas en C)')], 'select', ancho='14rem'), campo('m1', 'Cuerpo 1', '5.9722e24', ancho='9rem'), campo('m2', 'Cuerpo 2', '7.346e22', ancho='9rem'), campo('r', 'Distancia r (m)', '3.844e8', ancho='9rem')],
                   svg('Gráfica de F en función de r', '0 0 640 300'),
                   ch=[('Dos cargas de 2 μC a 5 cm', {'ley': 'c', 'm1': '2e-6', 'm2': '2e-6', 'r': '0.05'})], boton='Calcular'))
    cuerpo = (leccion('a6', '6. Problemas', C1, '6', b, apr=6, small='Coulomb, gravitación, Boyle, Ohm y resistencias', codigo=ap(2, 6))
              + ejercicios() + fuentes([PROG, PARAL, GASES, COUL, CODATA_G, NASA_TL, os_('os37', '3.7'), POLYA, PLANTILLA]))
    return pag(2, 4, 'problemas-de-aplicacion', '2.4 Problemas de aplicación (funciones racionales)', tex(r'F=G\dfrac{m_1m_2}{r^2}'), 'F igual a G por m uno por m dos entre r al cuadrado', cuerpo, [F_LEYES, F_RAC])


def p25():
    b = (setdef(r'f(x)=\sqrt{ax\pm b}\qquad f(x)=\sqrt{ax^2+bx+c}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Funciones con radicales', '<p class="mb-0">La variable aparece dentro de una raíz cuadrada. La raíz principal da valores <b>no negativos</b> y solo existe (en los reales) si el radicando es mayor o igual que 0. Por eso su gráfica empieza o termina en un punto y suele ser «media» curva.</p>', os_('os38', '3.8 «Inversas y funciones radicales»')),
             tarjeta('ctx', 'El gato en la escalera', '<p class="mb-0">Una escalera de longitud ' + tex('L') + ' resbala: su pie se aleja de la pared una distancia ' + tex('x') + ' y su extremo superior queda a la altura ' + tex(r'y=\sqrt{L^2-x^2}') + '. Un gato sentado a la mitad describe un <b>cuarto de circunferencia</b>; en otros puntos, cuartos de <b>elipse</b>.</p>', GATO),
             tarjeta('ctx', 'Caída libre', '<p class="mb-0">Un objeto que se suelta desde la altura ' + tex('h') + ' cae ' + tex(r'h=\tfrac12gt^2') + ', así que tarda ' + tex(r't=\sqrt{\tfrac{2h}{g}}') + ' en llegar al suelo: el tiempo es una función con radical de la altura.</p>', CAIDA),
         )
         + lab_sl('lab-gato', 'Explora: el gato en la escalera (animación)', 'Escalera que resbala por la pared y trayectoria del gato', vb='0 0 640 340',
                  botones=[('play', '⏵ Dejar resbalar la escalera')])
         + lab_sl('lab-cat', 'Explora: la hipotenusa con un cateto fijo', 'Triángulo rectángulo y gráfica de h(x) = raíz de a² + x²', vb='0 0 640 300')
         + ejemplo('ej-caida', 'Ejemplo interactivo: ¿cuánto tarda en llegar al suelo?',
                   '<b>Propuesta inicial:</b> se suelta una pelota desde ' + tex('h = 20') + ' m (' + tex('v_0 = 0') + '). Si la lanzas hacia arriba, escribe su velocidad inicial ' + tex('v_0') + ' (m/s).',
                   [campo('h', 'Altura inicial h (m)', '20', ancho='8rem'), campo('v', 'v₀ hacia arriba (m/s)', '0', ancho='8rem')],
                   svg('Gráfica del tiempo de caída en función de la altura', '0 0 640 300'),
                   ch=[('Tiro vertical: h = 20, v₀ = 10', {'h': '20', 'v': '10'}), ('Torre de 100 m', {'h': '100', 'v': '0'})], boton='Calcular'))
    cuerpo = (leccion('a7', '7. Situaciones', C1, '7', b, apr=7, small='Escalera, triángulos y caída libre', codigo=ap(2, 7))
              + ejercicios() + fuentes([PROG, os_('os38', '3.8 «Inversas y funciones radicales»'), GATO, CAIDA, PLANTILLA]))
    return pag(2, 5, 'funciones-con-radicales-forma-general', '2.5 Funciones con radicales: forma general', tex(r'f(x)=\sqrt{ax^2+bx+c}'), 'f de x igual a raíz de a x cuadrada más b x más c', cuerpo, [F_RAD, F_FIS])


def p26():
    b8 = (setdef(r'\sqrt{g(x)}\ \text{existe}\iff g(x)\ge0')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Dominio, ceros y rango', '<ul class="mb-0"><li><b>Dominio</b>: resuelve la desigualdad radicando ' + tex(r'\ge0') + ' (lineal o cuadrática).</li><li><b>Ceros</b>: donde el radicando vale 0.</li><li><b>Rango</b>: va de la raíz del menor valor no negativo del radicando a la del mayor; para ' + tex(r'\sqrt{ax+b}') + ' es ' + tex(r'[0,\infty)') + '.</li></ul>', os_('os38', '3.8')),
              tarjeta('alerta', 'Desigualdades cuadráticas', '<p class="mb-0">Si ' + tex('a>0') + ' y hay dos raíces ' + tex('x_1<x_2') + ', el radicando es ' + tex(r'\ge0') + ' <b>fuera</b> de ellas: ' + tex(r'(-\infty,x_1]\cup[x_2,\infty)') + '. Si ' + tex('a<0') + ', <b>entre</b> ellas: ' + tex('[x_1,x_2]') + '.</p>'),
          )
          + lab_sl('lab-rad', 'Explora: del radicando a la raíz (animación)', 'Radicando punteado y la función con radical', vb='0 0 640 340',
                   botones=[('play', '⏵ Aplicar la raíz')],
                   extra='<div class="lab-form mt-2">' + campo('tipo', 'Radicando', [('q', 'Cuadrático ax² + bx + c'), ('l', 'Lineal ax + b')], 'select', fid='rad-tipo') + '</div>'))
    b9 = (setdef(r'\text{dominio}\ \to\ \text{ceros}\ \to\ \text{rango}\ \to\ \text{tabla}\ \to\ \text{bosquejo}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Bosquejo con los elementos', '<p class="mb-0">Marca el dominio en el eje ' + tex('x') + ', los ceros (donde la curva toca el eje) y algunos valores intermedios. La curva nunca baja del eje ' + tex('x') + '. Verifica tu bosquejo con el laboratorio.</p>', os_('os38', '3.8')),
          )
          + ejemplo('ej-elrad', 'Ejemplo interactivo: elementos y gráfica de una función con radical',
                    '<b>Propuesta inicial:</b> ' + tex(r'f(x)=\sqrt{-x^2+2x+8}') + '.',
                    [campo('tipo', 'Radicando', [('q', 'Cuadrático'), ('l', 'Lineal')], 'select', ancho='9rem'), campo('a', 'a', '-1', ancho='5rem'), campo('b', 'b', '2', ancho='5rem'), campo('c', 'c (solo cuadrático)', '8', ancho='8rem')],
                    svg('Gráfica con dominio, ceros y rango', '0 0 640 320'),
                    ch=[('√(2x − 6)', {'tipo': 'l', 'a': '2', 'b': '-6', 'c': '0'}), ('√(x² − 4)', {'tipo': 'q', 'a': '1', 'b': '0', 'c': '-4'}), ('√(x² + 2x + 5)', {'tipo': 'q', 'a': '1', 'b': '2', 'c': '5'})], boton='Analizar'))
    cuerpo = (leccion('a8', '8. Elementos', C1, '8', b8, apr=8, small='Ceros, dominio y rango', codigo=ap(2, 8))
              + leccion('a9', '9. Bosquejo', C2, '9', b9, apr=9, small='De los elementos a la gráfica', codigo=ap(2, 9))
              + ejercicios() + fuentes([PROG, os_('os38', '3.8 «Inversas y funciones radicales»'), PLANTILLA]))
    return pag(2, 6, 'elementos-de-las-funciones-con-radicales', '2.6 Elementos de las funciones con radicales', tex(r'\text{Dom}=\{x\mid g(x)\ge0\}'), 'dominio: radicando mayor o igual a cero', cuerpo, [F_RAD])


def p27():
    b = (setdef(r'v=\sqrt{2gh}\qquad T=2\pi\sqrt{\dfrac{L}{g}}\qquad y=k\pm\sqrt{r^2-(x-h)^2}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Teorema de Torricelli', '<p class="mb-0">Aplicando la ecuación de Bernoulli a un depósito abierto, el agua sale por un orificio a profundidad ' + tex('h') + ' con rapidez ' + tex(r'v=\sqrt{2gh}') + ': la misma que tendría un objeto que cae libremente desde esa altura.</p>', TORR),
             tarjeta('def', 'Despejar y en una cónica', '<p class="mb-0">Una circunferencia, una elipse o una parábola horizontal no son funciones, pero al despejar ' + tex('y') + ' salen <b>dos</b> funciones con radical: la rama superior (' + tex('+') + ') y la inferior (' + tex('-') + ').</p>'),
             tarjeta('def', 'Péndulo simple', '<p class="mb-0">Para oscilaciones pequeñas, el periodo es ' + tex(r'T=2\pi\sqrt{L/g}') + ': no depende de la masa; para duplicar el periodo hay que cuadruplicar la longitud.</p>', PEND),
         )
         + lab_sl('lab-torr', 'Explora: el depósito que se vacía (animación)', 'Depósito con un orificio, chorro de agua y gráfica de v contra h', vb='0 0 640 320',
                  botones=[('play', '⏵ Vaciar el depósito')])
         + ejemplo('ej-despeje', 'Ejemplo interactivo: despeja y y obtén las dos ramas',
                   '<b>Propuesta inicial:</b> la circunferencia ' + tex('(x-1)^2+(y+2)^2=9') + '.',
                   [campo('tipo', 'Curva', [('c', 'Circunferencia (x−h)² + (y−k)² = r²'), ('e', 'Elipse x²/a² + y²/b² = 1'), ('p', 'Parábola horizontal y² = 4px')], 'select', ancho='18rem'), campo('u', 'h / a / p', '1', ancho='6rem'), campo('w', 'k / b', '-2', ancho='6rem'), campo('r', 'r (circunferencia)', '3', ancho='7rem')],
                   svg('Curva con sus ramas superior e inferior', '0 0 640 320'),
                   ch=[('Elipse a = 4, b = 2', {'tipo': 'e', 'u': '4', 'w': '2', 'r': '0'}), ('Parábola y² = 8x', {'tipo': 'p', 'u': '2', 'w': '0', 'r': '0'})], boton='Despejar')
         + ejemplo('ej-pend', 'Ejemplo interactivo: el periodo de un péndulo',
                   '<b>Propuesta inicial:</b> un péndulo de ' + tex('L = 1') + ' m con ' + tex(r'g = 9.806\,65') + ' m/s².',
                   [campo('L', 'Longitud L (m)', '1', ancho='7rem'), campo('g', 'g (m/s²)', '9.80665', ancho='8rem')],
                   svg('Gráfica del periodo en función de la longitud', '0 0 640 280'),
                   ch=[('L = 4 m', {'L': '4', 'g': '9.80665'}), ('En la Luna (g = 1.62, NASA)', {'L': '1', 'g': '1.62'})], boton='Calcular'))
    cuerpo = (leccion('a10', '10. Problemas', C1, '10', b, apr=10, small='Torricelli, cónicas despejadas y péndulo', codigo=ap(2, 10))
              + ejercicios() + fuentes([PROG, TORR, PEND, NASA_TL + ' (gravedad superficial de la Luna: 1.62 m/s²)', os_('os38', '3.8'), POLYA, PLANTILLA]))
    return pag(2, 7, 'problemas-de-aplicacion', '2.7 Problemas de aplicación (funciones con radicales)', tex(r'v=\sqrt{2gh}'), 'v igual a raíz de 2 g h', cuerpo, [F_FIS, F_RAD])


PAGINAS += [p21, p22, p23, p24, p25, p26, p27]

# =============================================================== UNIDAD 3 · Funciones exponenciales y logarítmicas
E_MT = mth('HistTopics/e/', '«The number e»')
NAPIER = mth('Biographies/Napier/', 'John Napier')
OUGHT = mth('Biographies/Oughtred/', 'William Oughtred')
HANOI = 'Weisstein, E. W. ' + enlace('https://mathworld.wolfram.com/TowerofHanoi.html', '«Tower of Hanoi»') + '. <i>MathWorld</i>, Wolfram Research.'
CHESS = 'Weisstein, E. W. ' + enlace('https://mathworld.wolfram.com/WheatandChessboardProblem.html', '«Wheat and Chessboard Problem»') + '. <i>MathWorld</i>, Wolfram Research.'
C14 = ('NOAA Global Monitoring Laboratory. ' + enlace('https://gml.noaa.gov/ccgg/isotopes/decay.html', '«Radioactive Decay»') + ' (semivida del ¹⁴C: 5730 años); '
       + 'Currie, L. A. (2004). ' + enlace('https://nvlpubs.nist.gov/nistpubs/jres/109/2/j92cur.pdf', '«The remarkable metrological history of radiocarbon dating [II]»') + ', <i>J. Res. NIST</i> 109(2) (5730 ± 40 años).')
USGS_M = 'USGS. ' + enlace('https://www.usgs.gov/programs/earthquake-hazards/earthquake-magnitude-energy-release-and-shaking-intensity', '«Earthquake Magnitude, Energy Release, and Shaking Intensity»') + '. Consultado en diciembre de 2026.'
USGS_EV = ('USGS, catálogo ComCat: ' + enlace('https://earthquake.usgs.gov/earthquakes/eventpage/usp0002jwe', '1985 Michoacán, México (Mw 8.0)') + ' y '
           + enlace('https://earthquake.usgs.gov/earthquakes/eventpage/us2000ar20', '2017, 1 km S de Matzaco, Puebla (Mw 7.1)') + '. Consultado en diciembre de 2026.')
DB = 'OpenStax. ' + enlace('https://openstax.org/books/college-physics-2e/pages/17-3-sound-intensity-and-sound-level', '<i>College Physics 2e</i>, 17.3 «Sound Intensity and Sound Level»') + ' (CC BY 4.0).'
PH = 'OpenStax. ' + enlace('https://openstax.org/books/chemistry-2e/pages/14-2-ph-and-poh', '<i>Chemistry 2e</i>, 14.2 «pH and pOH»') + ' (CC BY 4.0).'
PEMBU = 'UNAM, RUOA. ' + enlace('https://www.ruoa.unam.mx/pembu/', 'Programa de Estaciones Meteorológicas del Bachillerato Universitario (PEMBU)') + '. Consultado en diciembre de 2026.'
OS47 = 'OpenStax. ' + enlace('https://openstax.org/books/precalculus-2e/pages/4-7-exponential-and-logarithmic-models', '<i>Precalculus 2e</i>, 4.7 «Exponential and Logarithmic Models»') + ' (CC BY 4.0).'

F_EXP = ('Función exponencial', [
    fx(r'f(x)=a\,b^{x},\qquad a\neq0,\ b>0,\ b\neq1', 'Forma general: a valor inicial, b factor de cambio'),
    fx(r'b>1:\ \text{crecimiento};\qquad 0<b<1:\ \text{decaimiento}', 'Tipo de variación (con a > 0)'),
    fx(r'\dfrac{f(x+1)}{f(x)}=b', 'Cociente constante en intervalos de igual longitud'),
    fx(r'\text{Dom}=(-\infty,\infty);\quad a>0:\ \text{Rango}=(0,\infty);\quad a<0:\ (-\infty,0)', 'Dominio y rango; asíntota horizontal y = 0'),
    fx(r'b=\left(\dfrac{y_2}{y_1}\right)^{\frac{1}{x_2-x_1}},\qquad a=\dfrac{y_1}{b^{x_1}}', 'Exponencial que pasa por dos puntos'),
])
F_E = ('Base e', [
    fx(r'e=\lim_{n\to\infty}\left(1+\dfrac1n\right)^{n}\approx2.718\,281\,8', 'El número e'),
    fx(r'f(x)=a\,e^{kx},\qquad k>0\ \text{crece},\ k<0\ \text{decrece}', 'Exponencial de base e'),
    fx(r'A=P\left(1+\dfrac{r}{n}\right)^{nt},\qquad A=Pe^{rt}', 'Interés compuesto n veces al año y continuo'),
])
F_MODX = ('Modelos exponenciales', [
    fx(r'm(t)=m_0\left(\tfrac12\right)^{t/T_{1/2}}', 'Decaimiento con semivida T½ (¹⁴C: 5730 años)'),
    fx(r'T(t)=Ae^{kt}+T_s,\qquad A=T_0-T_s', 'Ley de enfriamiento de Newton (OpenStax 4.7)'),
    fx(r'b^{u}=b^{v}\ \Leftrightarrow\ u=v', 'Igualar exponentes con la misma base'),
    fx(r'1+2+4+\cdots+2^{n-1}=2^{n}-1', 'Suma de potencias de 2 (Hanoi, ajedrez)'),
])
F_LOG = ('Logaritmos', [
    fx(r'b^{y}=x\ \Leftrightarrow\ y=\log_b x,\qquad b>0,\ b\neq1,\ x>0', 'Definición'),
    fx(r'\log_b1=0,\qquad \log_bb=1,\qquad \log_b b^{x}=x,\qquad b^{\log_bx}=x', 'Propiedades inmediatas'),
    fx(r'\log_b(xy)=\log_bx+\log_by,\qquad \log_b\dfrac{x}{y}=\log_bx-\log_by', 'Producto y cociente'),
    fx(r'\log_bx^{n}=n\log_bx', 'Potencia'),
    fx(r'\log_ba=\dfrac{\log_ca}{\log_cb}=\dfrac{\log a}{\log b}=\dfrac{\ln a}{\ln b}', 'Cambio de base'),
])
F_FLOG = ('Función logarítmica', [
    fx(r'f(x)=k\log_bx,\qquad k\neq0', 'Forma del programa'),
    fx(r'\text{Dom}=(0,\infty),\qquad \text{Rango}=\mathbb{R},\qquad x=0\ \text{asíntota vertical}', 'Dominio, rango y asíntota'),
    fx(r'(1,\,0),\qquad (b,\,k)', 'Puntos de referencia'),
    fx(r'f(x)=b^{x}\ \Leftrightarrow\ f^{-1}(x)=\log_bx', 'Inversas: reflejo en y = x'),
])
F_ESC = ('Escalas logarítmicas', [
    fx(r'\Delta M=1\ \Rightarrow\ \text{amplitud}\times10,\quad \text{energía}\times10^{1.5}\approx32', 'Magnitud de sismos (USGS)'),
    fx(r'\beta=10\log_{10}\dfrac{I}{I_0},\qquad I_0=10^{-12}\ \text{W/m}^2', 'Nivel sonoro en decibeles'),
    fx(r'\text{pH}=-\log[\text{H}_3\text{O}^+]', 'pH de una disolución'),
    fx(r'a\,b^{x}=c\ \Rightarrow\ x=\dfrac{\log(c/a)}{\log b}', 'Ecuación exponencial con logaritmos'),
])


def p31():
    b1 = (setdef(r'f(x)=a\,b^{x},\qquad b>1\ \text{(crece)}\quad 0<b<1\ \text{(decrece)},\quad a\neq0')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Crecimiento y decaimiento exponencial', '<p class="mb-0">Una cantidad crece (o decrece) <b>exponencialmente</b> cuando en intervalos iguales de tiempo se <b>multiplica</b> siempre por el mismo factor ' + tex('b') + '. Si ' + tex('b>1') + ' crece; si ' + tex('0<b<1') + ' decrece. ' + tex('a') + ' es el valor inicial (cuando ' + tex('x=0') + ').</p>', os_('os41', '4.1 «Funciones exponenciales»')),
              tarjeta('ctx', 'Situaciones', '<ul class="mb-0"><li>Una población que se duplica en cada periodo.</li><li>Un ahorro con interés compuesto.</li><li>Una muestra de carbono 14, que se reduce a la mitad cada 5730 años.</li><li>El valor de un auto que pierde un porcentaje fijo cada año.</li></ul>', C14),
              tarjeta('alerta', 'Potencia no es exponencial', '<p class="mb-0">En ' + tex('x^2') + ' la variable está en la base; en ' + tex('2^x') + ' está en el <b>exponente</b>. Para ' + tex('x=10') + ': ' + tex('10^2=100') + ' pero ' + tex('2^{10}=1024') + '.</p>'),
          )
          + lab_sl('lab-esc', 'Explora: cuatro situaciones exponenciales (animación)', 'Barras por periodo y curva exponencial de la situación elegida', vb='0 0 640 320',
                   intro='Elige una situación y reprodúcela. Los datos de bacterias, ahorro y auto son <i>ilustrativos</i>; la semivida del carbono 14 es la reportada por NOAA.',
                   botones=[('play', '⏵ Reproducir periodos')],
                   extra='<div class="d-flex flex-wrap gap-2 mt-2 sel-esc" role="group" aria-label="Situación"><button type="button" class="btn-lab" data-e="bact">Bacterias (×2)</button><button type="button" class="btn-lab btn-lab--sec" data-e="int">Ahorro (10 % anual)</button><button type="button" class="btn-lab btn-lab--sec" data-e="c14">Carbono 14 (×½)</button><button type="button" class="btn-lab btn-lab--sec" data-e="dep">Auto (−15 % anual)</button></div>'))
    b2 = (setdef(r'\dfrac{f(x+1)}{f(x)}=b\quad\text{(cociente constante)}\qquad f(x+1)-f(x)=m\quad\text{(diferencia constante: lineal)}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Formas de variación', '<p class="mb-0">En una tabla con valores de ' + tex('x') + ' igualmente espaciados: si las <b>diferencias</b> son constantes la variación es <b>lineal</b>; si los <b>cocientes</b> son constantes es <b>exponencial</b> y el cociente es ' + tex('b') + '.</p>', os_('os41', '4.1')),
              tarjeta('def', 'Gráfica y asíntota', '<p class="mb-0">La gráfica de ' + tex('ab^x') + ' corta al eje ' + tex('y') + ' en ' + tex('(0,a)') + ' y se acerca a ' + tex('y=0') + ' sin tocarla (asíntota horizontal) hacia un lado.</p>', os_('os42', '4.2 «Gráficos de funciones exponenciales»')),
          )
          + lab_sl('lab-cmp', 'Explora: diferencias frente a cocientes', 'Gráficas lineal y exponencial con el mismo valor inicial', vb='0 0 640 300')
          + ejemplo('ej-tabla', 'Ejemplo interactivo: ¿la tabla es exponencial?',
                    '<b>Propuesta inicial:</b> los valores de ' + tex('y') + ' para ' + tex('x=0,1,2,3,4') + ' son 3, 6, 12, 24, 48.',
                    [campo('ys', 'Valores de y (x = 0, 1, 2, …)', '3, 6, 12, 24, 48', ancho='16rem')],
                    svg('Puntos de la tabla y modelo ajustado', '0 0 640 300'),
                    ch=[('80, 40, 20, 10, 5', {'ys': '80, 40, 20, 10, 5'}), ('5, 8, 11, 14, 17', {'ys': '5, 8, 11, 14, 17'}), ('1, 4, 9, 16, 25', {'ys': '1, 4, 9, 16, 25'})], boton='Analizar'))
    cuerpo = (leccion('a1', '1. Situaciones', C1, '1', b1, apr=1, small='Crecimiento y decaimiento', codigo=ap(3, 1))
              + leccion('a2', '2. Formas de variación', C2, '2', b2, apr=2, small='Tablas, cocientes y gráficas', codigo=ap(3, 2))
              + ejercicios() + fuentes([PROG, os_('os41', '4.1 «Funciones exponenciales»'), os_('os42', '4.2 «Gráficos de funciones exponenciales»'), C14, PLANTILLA]))
    return pag(3, 1, 'situaciones-de-crecimiento-o-decaimiento-exponencial', '3.1 Situaciones de crecimiento o decaimiento exponencial', tex(r'f(x)=a\,b^{x}'), 'f de x igual a a por b a la x', cuerpo, [F_EXP])


def p32():
    b = (setdef(r'f(x)=a\,b^{x}:\quad (0,\,a),\quad (1,\,ab),\quad y=0\ \text{asíntota}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Efecto de a', '<ul class="mb-0"><li>' + tex('|a|') + ' estira o comprime verticalmente; la gráfica corta al eje ' + tex('y') + ' en ' + tex('(0,a)') + '.</li><li>Si ' + tex('a<0') + ' la gráfica se refleja respecto al eje ' + tex('x') + '.</li></ul>', os_('os42', '4.2')),
             tarjeta('def', 'Efecto de b', '<ul class="mb-0"><li>' + tex('b>1') + ': crece; mientras mayor es ' + tex('b') + ', más rápido.</li><li>' + tex('0<b<1') + ': decrece.</li><li>' + tex(r'\left(\tfrac1b\right)^x=b^{-x}') + ': la gráfica de base ' + tex(r'\tfrac1b') + ' es el reflejo de la de base ' + tex('b') + ' respecto al eje ' + tex('y') + '.</li></ul>', os_('os42', '4.2')),
             tarjeta('alerta', '¿Por qué b > 0 y b ≠ 1?', '<p class="mb-0">Con ' + tex('b=1') + ' la función es constante. Con ' + tex('b<0') + ', ' + tex(r'b^{1/2}') + ' no es real: la función no estaría definida en todos los reales.</p>'),
         )
         + lab_sl('lab-ab', 'Explora: los parámetros a y b', 'Gráfica de f(x) = a·bˣ con sus puntos de referencia', vb='0 0 640 340')
         + lab_sl('lab-fam', 'Explora: la familia bˣ (animación)', 'Gráficas de 2ˣ, 3ˣ, (1/2)ˣ y (1/3)ˣ', vb='0 0 640 340', botones=[('play', '⏵ Dibujar la familia')],
                  intro='Todas pasan por ' + tex('(0,1)') + '. Observa las parejas ' + tex('b') + ' y ' + tex(r'\tfrac1b') + '.')
         + ejemplo('ej-dos', 'Ejemplo interactivo: la exponencial que pasa por dos puntos',
                   '<b>Propuesta inicial:</b> la gráfica pasa por ' + tex('(0,3)') + ' y ' + tex('(2,12)') + '.',
                   [campo('x1', 'x₁', '0', ancho='5rem'), campo('y1', 'y₁', '3', ancho='5rem'), campo('x2', 'x₂', '2', ancho='5rem'), campo('y2', 'y₂', '12', ancho='5rem')],
                   svg('Gráfica que pasa por los dos puntos', '0 0 640 300'),
                   ch=[('(1, 10) y (3, 2.5)', {'x1': '1', 'y1': '10', 'x2': '3', 'y2': '2.5'}), ('(−1, 2) y (1, 18)', {'x1': '-1', 'y1': '2', 'x2': '1', 'y2': '18'}), ('(0, −2) y (1, −6)', {'x1': '0', 'y1': '-2', 'x2': '1', 'y2': '-6'})], boton='Encontrar a y b'))
    cuerpo = (leccion('a3', '3. Parámetros', C1, '3', b, apr=3, small='Efectos de a y b en la gráfica', codigo=ap(3, 3))
              + ejercicios() + fuentes([PROG, os_('os42', '4.2 «Gráficos de funciones exponenciales»'), os_('os41', '4.1'), PLANTILLA]))
    return pag(3, 2, 'funciones-exponenciales-estudio-analitico-y-grafico', '3.2 Funciones exponenciales: estudio analítico y gráfico', tex(r'f(x)=a\,b^{x}'), 'f de x igual a a por b a la x', cuerpo, [F_EXP])


def p33():
    b4 = (setdef(r'\text{Dom}(f)=(-\infty,\infty),\qquad \text{Rango}(f)=\begin{cases}(0,\infty)&a>0\\(-\infty,0)&a<0\end{cases}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Dominio y rango', '<p class="mb-0">' + tex('b^x') + ' está definida para todo real ' + tex('x') + ' y siempre es positiva. Multiplicar por ' + tex('a') + ' no cambia el dominio; el signo de ' + tex('a') + ' decide si los valores son todos positivos o todos negativos. El 0 nunca se alcanza.</p>', os_('os42', '4.2')),
              tarjeta('alerta', 'El rango no incluye a 0', '<p class="mb-0">Aunque ' + tex(r'2^{-20}\approx0.000\,000\,95') + ' es muy pequeño, nunca es cero: el intervalo es abierto en 0, ' + tex(r'(0,\infty)') + '.</p>'),
          )
          + lab_sl('lab-proy', 'Explora: proyecta la gráfica sobre los ejes (animación)', 'Gráfica exponencial con su proyección al eje x (dominio) y al eje y (rango)', vb='0 0 640 340', botones=[('play', '⏵ Proyectar sobre los ejes')]))
    b5 = (setdef(r'(0,\,a)\ \to\ (1,\,ab)\ \to\ (-1,\,\tfrac{a}{b})\ \to\ y=0\ \to\ \text{bosquejo}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Bosquejo en cinco pasos', '<ol class="mb-0"><li>Ordenada al origen ' + tex('(0,a)') + '.</li><li>Dos puntos más: ' + tex('(1,ab)') + ' y ' + tex(r'(-1,\tfrac{a}{b})') + '.</li><li>Asíntota horizontal ' + tex('y=0') + '.</li><li>Lado hacia el que crece o decrece (según ' + tex('b') + ' y el signo de ' + tex('a') + ').</li><li>Curva suave que se pega a la asíntota.</li></ol>', os_('os42', '4.2')),
          )
          + ejemplo('ej-bosq', 'Ejemplo interactivo: bosquejo guiado de una exponencial',
                    '<b>Propuesta inicial:</b> ' + tex(r'f(x)=2\cdot3^{x}') + '. Puedes escribir ' + tex('b') + ' como fracción (1/2).',
                    [campo('a', 'a', '2', ancho='6rem'), campo('b', 'b', '3', ancho='6rem')],
                    svg('Bosquejo guiado con puntos y asíntota', '0 0 640 320'),
                    ch=[('a = 4, b = 1/2', {'a': '4', 'b': '1/2'}), ('a = −1, b = 2', {'a': '-1', 'b': '2'}), ('a = −3, b = 1/3', {'a': '-3', 'b': '1/3'})], boton='Bosquejar'))
    cuerpo = (leccion('a4', '4. Dominio y rango', C1, '4', b4, apr=4, small='Intervalos', codigo=ap(3, 4))
              + leccion('a5', '5. Bosquejo', C2, '5', b5, apr=5, small='Puntos, asíntota y forma', codigo=ap(3, 5))
              + ejercicios() + fuentes([PROG, os_('os42', '4.2 «Gráficos de funciones exponenciales»'), PLANTILLA]))
    return pag(3, 3, 'dominio-rango-y-grafica-de-funciones-exponenciales', '3.3 Dominio, rango y gráfica de funciones exponenciales', tex(r'\text{Rango}=(0,\infty)'), 'rango de cero a infinito', cuerpo, [F_EXP])


def p34():
    b6 = (setdef(r'e=\lim_{n\to\infty}\left(1+\tfrac1n\right)^{n}\approx2.718\,28,\qquad 2<e<3')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('ctx', 'Del interés compuesto al número e', '<p class="mb-0">En 1683 Jacob Bernoulli, al estudiar el interés compuesto continuo, buscó el límite de ' + tex(r'\left(1+\tfrac1n\right)^n') + ' y mostró que está entre 2 y 3. Leibniz llamó <b>b</b> a esta constante en una carta a Huygens (1690); Euler usó la letra <b>e</b> en una carta a Goldbach en 1731 y la estudió a fondo en su <i>Introductio</i> (1748).</p>', E_MT),
              tarjeta('def', 'Distintas bases', '<p class="mb-0">Como ' + tex('2<e<3') + ', la gráfica de ' + tex('e^x') + ' queda entre las de ' + tex('2^x') + ' y ' + tex('3^x') + '. Todas pasan por ' + tex('(0,1)') + '; a la derecha del eje ' + tex('y') + ' mayor base significa curva más alta.</p>', os_('os41', '4.1')),
          )
          + lab_tl('lab-tl', 'Explora: línea de tiempo del número e (interactiva)', 'Pulsa cada punto (o usa «Siguiente») para leer qué se hizo y cuándo.')
          + lab_sl('lab-bern', 'Explora: capitalizar cada vez más seguido (animación)', 'Valor de (1 + 1/n)ⁿ para n creciente y la recta y = e', vb='0 0 640 300', botones=[('play', '⏵ Capitalizar más seguido')],
                   intro='Un peso al 100 % anual durante un año, con el interés capitalizado ' + tex('n') + ' veces: el resultado es ' + tex(r'\left(1+\tfrac1n\right)^n') + '.')
          + lab_sl('lab-bases', 'Explora: e entre 2 y 3; los parámetros a y k', 'Gráficas de 2ˣ, eˣ, 3ˣ y a·e^(kx)', vb='0 0 640 320'))
    b7 = (setdef(r'f(x)=a\,e^{kx},\quad a\neq0,\ k\neq0;\qquad A=Pe^{rt}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Interés continuo', '<p class="mb-0">Si un capital ' + tex('P') + ' gana una tasa anual ' + tex('r') + ' capitalizada ' + tex('n') + ' veces al año, en ' + tex('t') + ' años se convierte en ' + tex(r'P\left(1+\tfrac{r}{n}\right)^{nt}') + '. Al capitalizar «en todo momento» (' + tex(r'n\to\infty') + ') el monto es ' + tex('Pe^{rt}') + '.</p>', os_('os41', '4.1')),
              tarjeta('def', 'Signo de k', '<p class="mb-0">' + tex('k>0') + ': crecimiento continuo; ' + tex('k<0') + ': decaimiento continuo. Como ' + tex('e^{kx}=(e^k)^x') + ', es una exponencial de base ' + tex('b=e^k') + '.</p>', OS47),
          )
          + ejemplo('ej-cont', 'Ejemplo interactivo: interés compuesto frente a continuo',
                    '<b>Propuesta inicial:</b> 10 000 pesos al 8 % anual durante 5 años, capitalizable mensualmente (' + tex('n=12') + '). Datos <i>ilustrativos</i>.',
                    [campo('P', 'Capital P', '10000', ancho='8rem'), campo('r', 'Tasa anual r (%)', '8', ancho='6rem'), campo('t', 'Años t', '5', ancho='5rem'), campo('n', 'Capitalizaciones n', '12', ancho='6rem')],
                    svg('Crecimiento del capital con n capitalizaciones y continuo', '0 0 640 300'),
                    ch=[('Anual (n = 1), 20 años', {'P': '10000', 'r': '8', 't': '20', 'n': '1'}), ('Diario (n = 365)', {'P': '10000', 'r': '8', 't': '5', 'n': '365'})], boton='Calcular'))
    cuerpo = (leccion('a6', '6. La base e', C1, '6', b6, apr=6, small='Bernoulli, Euler y la comparación de bases', codigo=ap(3, 6))
              + leccion('a7', '7. Problemas con e', C2, '7', b7, apr=7, small='Interés continuo y crecimiento', codigo=ap(3, 7))
              + ejercicios() + fuentes([PROG, E_MT, os_('os41', '4.1 «Funciones exponenciales»'), OS47, PLANTILLA]))
    return pag(3, 4, 'funcion-exponencial-de-base', '3.4 Función exponencial de base e', tex(r'f(x)=a\,e^{kx}'), 'f de x igual a a por e a la k x', cuerpo, [F_E, F_EXP])


def p35():
    b = (setdef(r'h_n=2^{n}-1,\qquad m(t)=m_0\left(\tfrac12\right)^{t/5730},\qquad T(t)=Ae^{kt}+T_s')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('ctx', 'Torres de Hanoi', '<p class="mb-0">Rompecabezas inventado por Édouard Lucas en 1883: pasar todos los discos a otra varilla, uno a la vez, sin poner un disco sobre otro menor. El mínimo de movimientos cumple ' + tex('h_n=2h_{n-1}+1') + ', de donde ' + tex('h_n=2^n-1') + '.</p>', HANOI),
             tarjeta('ctx', 'Granos en el tablero de ajedrez', '<p class="mb-0">1 grano en la primera casilla, 2 en la segunda, 4 en la tercera… la casilla ' + tex('k') + ' tiene ' + tex('2^{k-1}') + ' y el total es ' + tex('2^{64}-1=18\\,446\\,744\\,073\\,709\\,551\\,615') + '.</p>', CHESS),
             tarjeta('def', 'Carbono 14', '<p class="mb-0">Su semivida es de 5730 años (Currie, NIST: ' + tex(r'5730\pm40') + '): cada 5730 años queda la mitad. Con la proporción restante se estima la edad de restos orgánicos.</p>', C14),
             tarjeta('def', 'Ley de enfriamiento de Newton', '<p class="mb-0">' + tex('T(t)=Ae^{kt}+T_s') + ': ' + tex('T_s') + ' es la temperatura del ambiente (asíntota horizontal), ' + tex('A') + ' la diferencia inicial ' + tex('T_0-T_s') + ' y ' + tex('k<0') + ' la tasa continua de enfriamiento.</p>', OS47),
         )
         + lab_sl('lab-hanoi', 'Explora: Torres de Hanoi (juego y animación)', 'Tres varillas con discos; pulsa una varilla para tomar el disco superior y otra para dejarlo', vb='0 0 640 260',
                  botones=[('play', '⏵ Resolver con el mínimo'), ('reset', 'Reiniciar', 1)],
                  intro='Pulsa (o usa Tab y Enter en) una varilla para tomar su disco superior y otra para soltarlo. Compara tus movimientos con ' + tex('2^n-1') + '.')
         + lab_sl('lab-ajedrez', 'Explora: el tablero de ajedrez (animación)', 'Tablero de 64 casillas que se llena con potencias de 2', vb='0 0 640 320', botones=[('play', '⏵ Llenar el tablero')])
         + ejemplo('ej-c14', 'Ejemplo interactivo: decaimiento del carbono 14',
                   '<b>Propuesta inicial:</b> 100 g de ¹⁴C después de 5730 años.',
                   [campo('m', 'Masa inicial m₀ (g)', '100', ancho='7rem'), campo('t', 'Años t', '5730', ancho='7rem')],
                   svg('Curva de decaimiento con semividas marcadas', '0 0 640 300'),
                   ch=[('Dos semividas', {'m': '100', 't': '11460'}), ('1000 años', {'m': '100', 't': '1000'}), ('20 000 años', {'m': '50', 't': '20000'})], boton='Calcular')
         + ejemplo('ej-newton', 'Ejemplo interactivo: enfriamiento de una taza de café',
                   '<b>Propuesta inicial:</b> café a 90 °C en una habitación a 20 °C con ' + tex('k=-0.05') + ' por minuto (valor <i>ilustrativo</i>). ¿Qué temperatura tiene a los 10 min?',
                   [campo('T0', 'T₀ (°C)', '90', ancho='6rem'), campo('Ts', 'Tₛ ambiente (°C)', '20', ancho='6rem'), campo('k', 'k (1/min)', '-0.05', ancho='6rem'), campo('t', 't (min)', '10', ancho='6rem')],
                   svg('Temperatura en función del tiempo con la asíntota del ambiente', '0 0 640 300'),
                   ch=[('Refresco que se calienta', {'T0': '5', 'Ts': '25', 'k': '-0.08', 't': '15'})], boton='Calcular')
         + ejemplo('ej-igual', 'Ejemplo interactivo: ecuaciones exponenciales igualando bases',
                   '<b>Propuesta inicial:</b> ' + tex('2^{x+1}=32') + ' (forma ' + tex('b^{mx+n}=c') + ').',
                   [campo('b', 'Base b', '2', ancho='5rem'), campo('m', 'm', '1', ancho='5rem'), campo('n', 'n', '1', ancho='5rem'), campo('c', 'c', '32', ancho='6rem')],
                   '', ch=[('3^(2x−1) = 27', {'b': '3', 'm': '2', 'n': '-1', 'c': '27'}), ('5^x = 1/25', {'b': '5', 'm': '1', 'n': '0', 'c': '1/25'})], boton='Resolver'))
    cuerpo = (leccion('a8', '8. Problemas', C1, '8', b, apr=8, small='Hanoi, ajedrez, ¹⁴C, Newton y ecuaciones', codigo=ap(3, 8))
              + ejercicios() + fuentes([PROG, HANOI, CHESS, C14, OS47, os_('os46', '4.6 «Ecuaciones exponenciales y logarítmicas»'), POLYA, PLANTILLA]))
    return pag(3, 5, 'uso-de-funciones-exponenciales-para-modelar-y-resolver', '3.5 Uso de funciones exponenciales para modelar y resolver problemas', tex(r'2^{64}-1'), 'dos a la sesenta y cuatro menos uno', cuerpo, [F_MODX, F_EXP])


def p36():
    b = (setdef(r'b^{y}=x\ \Longleftrightarrow\ y=\log_bx\qquad (b>0,\ b\neq1,\ x>0)')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Logaritmo base b', '<p class="mb-0">El logaritmo base ' + tex('b') + ' de ' + tex('x') + ' es el <b>exponente</b> al que hay que elevar ' + tex('b') + ' para obtener ' + tex('x') + '. ' + tex(r'\log_2 8=3') + ' porque ' + tex('2^3=8') + '. Base 10: ' + tex(r'\log x') + '; base ' + tex('e') + ': ' + tex(r'\ln x') + '.</p>', os_('os43', '4.3 «Funciones logarítmicas»')),
             tarjeta('alerta', 'Solo de positivos', '<p class="mb-0">Como ' + tex('b^y>0') + ' para todo ' + tex('y') + ', no hay exponente que dé 0 o un negativo: ' + tex(r'\log_b0') + ' y ' + tex(r'\log_b(-4)') + ' no existen en los reales.</p>'),
             tarjeta('ctx', 'Napier y Briggs', '<p class="mb-0">John Napier publicó <i>Mirifici logarithmorum canonis descriptio</i> en 1614 para simplificar cálculos astronómicos: con logaritmos, multiplicar se convierte en sumar. En 1615 Napier y Henry Briggs acordaron usar base 10 con ' + tex(r'\log1=0') + ' y Briggs construyó esas tablas. En 1630 William Oughtred inventó una regla de cálculo circular.</p>', NAPIER + ' ' + OUGHT),
         )
         + lab_sl('lab-trad', 'Explora: traductor entre potencia y logaritmo (animación)', 'Cada símbolo de b elevado a y igual a x se mueve a su lugar en y igual a logaritmo base b de x', vb='0 0 640 230', botones=[('play', '⏵ Traducir')])
         + lab_sl('lab-regla', 'Explora: la regla de cálculo (animación)', 'Dos escalas logarítmicas que se deslizan para multiplicar', vb='0 0 640 240', botones=[('play', '⏵ Deslizar la regla')],
                  intro='Las marcas están a distancia ' + tex(r'\log x') + ' del 1. Al poner el 1 de la regla de abajo sobre ' + tex('a') + ' y leer arriba de ' + tex('b') + ' se suman longitudes: ' + tex(r'\log a+\log b=\log(ab)') + '.')
         + ejemplo('ej-log', 'Ejemplo interactivo: calcula un logaritmo con la definición',
                   '<b>Propuesta inicial:</b> ' + tex(r'\log_2 8') + '. Puedes escribir fracciones (1/9) o decimales (0.001).',
                   [campo('b', 'Base b', '2', ancho='6rem'), campo('x', 'Número x', '8', ancho='7rem')],
                   svg('Gráfica de b elevado a y con la lectura del exponente', '0 0 640 280'),
                   ch=[('log₃ (1/9)', {'b': '3', 'x': '1/9'}), ('log 0.001', {'b': '10', 'x': '0.001'}), ('log₄ 8', {'b': '4', 'x': '8'}), ('log₅ 7', {'b': '5', 'x': '7'})], boton='Calcular'))
    cuerpo = (leccion('a9', '9. Logaritmo', C1, '9', b, apr=9, small='Definición y relación con la potencia', codigo=ap(3, 9))
              + ejercicios() + fuentes([PROG, os_('os43', '4.3 «Funciones logarítmicas»'), NAPIER, OUGHT, PLANTILLA]))
    return pag(3, 6, 'logaritmo-base-b-de-un-numero', '3.6 Logaritmo base b de un número', tex(r'b^{y}=x\iff y=\log_bx'), 'b a la y igual a x si y solo si y igual a logaritmo base b de x', cuerpo, [F_LOG])


def p37():
    b = (setdef(r'\log_b(xy)=\log_bx+\log_by,\quad \log_b\tfrac{x}{y}=\log_bx-\log_by,\quad \log_bx^{n}=n\log_bx')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Propiedades básicas', '<ul class="mb-0"><li>' + tex(r'\log_b1=0') + ' y ' + tex(r'\log_bb=1') + '.</li><li>Producto, cociente y potencia: los logaritmos convierten multiplicaciones en sumas, divisiones en restas y potencias en productos.</li></ul>Se deducen de las leyes de los exponentes: si ' + tex('x=b^u') + ' y ' + tex('y=b^v') + ', ' + tex('xy=b^{u+v}') + '.', os_('os45', '4.5 «Propiedades logarítmicas»')),
             tarjeta('def', 'Cambio de base', '<p class="mb-0">' + tex(r'\log_ba=\dfrac{\log_ca}{\log_cb}') + ' para cualquier base ' + tex('c') + '. La calculadora tiene ' + tex(r'\log') + ' (base 10) y ' + tex(r'\ln') + ' (base ' + tex('e') + '); con cualquiera de las dos se obtiene el mismo resultado.</p>', os_('os45', '4.5')),
             tarjeta('alerta', 'Errores comunes', '<p class="mb-0">' + tex(r'\log(x+y)\neq\log x+\log y') + ' y ' + tex(r'\dfrac{\log x}{\log y}\neq\log\dfrac{x}{y}') + '. Prueba con ' + tex('x=y=10') + '.</p>'),
         )
         + lab_sl('lab-barras', 'Explora: barras de logaritmos que se suman, restan o repiten', 'Barras de longitud log x y log y', vb='0 0 640 260',
                  extra='<div class="lab-form mt-2">' + campo('op', 'Propiedad', [('prod', 'Producto: log(xy)'), ('coc', 'Cociente: log(x/y)'), ('pot', 'Potencia: log(xⁿ)')], 'select', fid='prop-op') + campo('base', 'Base', [('10', '10'), ('2', '2'), ('e', 'e')], 'select', fid='prop-base') + '</div>')
         + ejemplo('ej-des', 'Ejemplo interactivo: desarrolla y condensa',
                   '<b>Propuesta inicial:</b> desarrolla ' + tex(r'\log_2\dfrac{x^3y^2}{z}') + ' y evalúa con ' + tex('x=4,\\ y=2,\\ z=8') + '.',
                   [campo('b', 'Base', '2', ancho='5rem'), campo('m', 'Exponente de x', '3', ancho='6rem'), campo('n', 'Exponente de y', '2', ancho='6rem'), campo('p', 'Exponente de z', '1', ancho='6rem')],
                   '', ch=[('log (x² √y / z³)', {'b': '10', 'm': '2', 'n': '1/2', 'p': '3'})], boton='Desarrollar')
         + ejemplo('ej-cambio', 'Ejemplo interactivo: cambio de base',
                   '<b>Propuesta inicial:</b> ' + tex(r'\log_3 50') + '.',
                   [campo('a', 'Número a', '50', ancho='7rem'), campo('b', 'Base b', '3', ancho='6rem')],
                   svg('Las curvas log y ln proporcionales', '0 0 640 260'),
                   ch=[('log₂ 1000', {'a': '1000', 'b': '2'}), ('log₇ 7', {'a': '7', 'b': '7'})], boton='Calcular'))
    cuerpo = (leccion('a10', '10. Propiedades', C1, '10', b, apr=10, small='Producto, cociente, potencia y cambio de base', codigo=ap(3, 10))
              + ejercicios() + fuentes([PROG, os_('os45', '4.5 «Propiedades logarítmicas»'), os_('os46', '4.6'), PLANTILLA]))
    return pag(3, 7, 'propiedades-basicas-de-los-logaritmos', '3.7 Propiedades básicas de los logaritmos', tex(r'\log_b(xy)=\log_bx+\log_by'), 'logaritmo de un producto igual a la suma de logaritmos', cuerpo, [F_LOG])


def p38():
    b11 = (setdef(r'f(x)=k\log_bx:\quad \text{Dom}=(0,\infty),\quad \text{Rango}=(-\infty,\infty)')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Dominio y rango', '<p class="mb-0">Solo hay logaritmos de números positivos: el dominio es ' + tex(r'(0,\infty)') + '. Como ' + tex('b^y') + ' toma todos los valores positivos, ' + tex(r'\log_bx') + ' toma todos los reales: el rango es ' + tex(r'\mathbb{R}') + '. La recta ' + tex('x=0') + ' es asíntota vertical.</p>', os_('os44', '4.4 «Gráficos de funciones logarítmicas»')),
               tarjeta('ctx', 'Crece, pero muy despacio', '<p class="mb-0">' + tex(r'\log_{10}x') + ' vale 1 en 10, 2 en 100, 3 en 1000 y 6 en un millón: el rango es todo ' + tex(r'\mathbb{R}') + ' aunque la curva parezca aplanarse.</p>'),
           )
           + lab_sl('lab-logpr', 'Explora: proyecta la logarítmica sobre los ejes (animación)', 'Gráfica logarítmica con su proyección a los ejes', vb='0 0 640 340', botones=[('play', '⏵ Proyectar sobre los ejes')]))
    b12 = (setdef(r'(1,\,0)\ \to\ (b,\,k)\ \to\ (\tfrac1b,\,-k)\ \to\ x=0\ \to\ \text{bosquejo}')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Efecto de b y k', '<ul class="mb-0"><li>Todas pasan por ' + tex('(1,0)') + ' porque ' + tex(r'\log_b1=0') + '.</li><li>Pasa por ' + tex('(b,k)') + ' porque ' + tex(r'\log_bb=1') + '.</li><li>' + tex('k') + ' estira verticalmente; si ' + tex('k<0') + ' se refleja en el eje ' + tex('x') + '.</li><li>Con ' + tex('0<b<1') + ' la función decrece (con ' + tex('k>0') + ').</li></ul>', os_('os44', '4.4')),
           )
           + lab_sl('lab-kb', 'Explora: los parámetros k y b', 'Gráfica de f(x) = k·log_b x con sus puntos de referencia', vb='0 0 640 340')
           + ejemplo('ej-logb', 'Ejemplo interactivo: bosquejo de una función logarítmica',
                     '<b>Propuesta inicial:</b> ' + tex(r'f(x)=2\log_3x') + '.',
                     [campo('k', 'k', '2', ancho='6rem'), campo('b', 'b', '3', ancho='6rem')],
                     svg('Bosquejo guiado de la logarítmica', '0 0 640 320'),
                     ch=[('k = −1, b = 2', {'k': '-1', 'b': '2'}), ('k = 3, b = 10', {'k': '3', 'b': '10'}), ('k = 1, b = 1/2', {'k': '1', 'b': '1/2'})], boton='Bosquejar'))
    cuerpo = (leccion('a11', '11. Dominio y rango', C1, '11', b11, apr=11, small='Intervalos', codigo=ap(3, 11))
              + leccion('a12', '12. Parámetros y bosquejo', C2, '12', b12, apr=12, small='Efectos de b y k', codigo=ap(3, 12))
              + ejercicios() + fuentes([PROG, os_('os44', '4.4 «Gráficos de funciones logarítmicas»'), os_('os43', '4.3'), PLANTILLA]))
    return pag(3, 8, 'la-funcion-f-x-k-logb-x', '3.8 La función f(x) = k log_b x', tex(r'f(x)=k\log_bx'), 'f de x igual a k por logaritmo base b de x', cuerpo, [F_FLOG, F_LOG])


def p39():
    b = (setdef(r'y=b^{x}\ \Longleftrightarrow\ x=\log_by:\qquad (x,\,b^{x})\ \longleftrightarrow\ (b^{x},\,x)')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Funciones inversas', '<p class="mb-0">Dos funciones son inversas si una «deshace» lo que hace la otra: ' + tex(r'\log_b(b^x)=x') + ' y ' + tex(r'b^{\log_bx}=x') + '. En la tabla se intercambian las columnas; en la gráfica, cada punto ' + tex('(p,q)') + ' se refleja en ' + tex('(q,p)') + ' respecto a la recta ' + tex('y=x') + '.</p>', os_('os43', '4.3')),
             tarjeta('def', 'Dominio y rango se intercambian', '<p class="mb-0">' + tex('b^x') + ': dominio ' + tex(r'\mathbb{R}') + ', rango ' + tex(r'(0,\infty)') + ', asíntota ' + tex('y=0') + '. ' + tex(r'\log_bx') + ': dominio ' + tex(r'(0,\infty)') + ', rango ' + tex(r'\mathbb{R}') + ', asíntota ' + tex('x=0') + '.</p>', os_('os44', '4.4')),
         )
         + lab_sl('lab-espejo', 'Explora: el espejo y = x (animación)', 'Puntos de la exponencial que se reflejan en la recta y = x y forman la logarítmica', vb='0 0 640 360', botones=[('play', '⏵ Reflejar en y = x')])
         + ejemplo('ej-inv', 'Ejemplo interactivo: encuentra la inversa',
                   '<b>Propuesta inicial:</b> ' + tex(r'f(x)=2\cdot3^{x}') + '.',
                   [campo('tipo', 'Función', [('e', 'Exponencial a·bˣ'), ('l', 'Logarítmica k·log_b x')], 'select', ancho='13rem'), campo('p', 'a (o k)', '2', ancho='6rem'), campo('b', 'b', '3', ancho='6rem')],
                   svg('La función, su inversa y la recta y = x', '0 0 640 340'),
                   ch=[('f(x) = log₂ x', {'tipo': 'l', 'p': '1', 'b': '2'}), ('f(x) = 5·(1/2)ˣ', {'tipo': 'e', 'p': '5', 'b': '1/2'})], boton='Invertir'))
    cuerpo = (leccion('a13', '13. Inversa', C1, '13', b, apr=13, small='Tablas y gráficas reflejadas', codigo=ap(3, 13))
              + ejercicios() + fuentes([PROG, os_('os43', '4.3 «Funciones logarítmicas»'), os_('os44', '4.4'), PLANTILLA]))
    return pag(3, 9, 'el-logaritmo-como-funcion-inversa-de-la-exponencial', '3.9 El logaritmo como función inversa de la exponencial', tex(r'f(x)=b^{x}\iff f^{-1}(x)=\log_bx'), 'la inversa de b a la x es el logaritmo base b de x', cuerpo, [F_FLOG])


def p310():
    b14 = (setdef(r'a\,b^{x}=c\ \Rightarrow\ x=\dfrac{\log(c/a)}{\log b},\qquad t_{\times2}=\dfrac{\log2}{\log(1+r)}')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Ecuaciones exponenciales', '<p class="mb-0">Cuando no se pueden igualar bases, se aplica logaritmo a ambos lados y se usa ' + tex(r'\log b^x=x\log b') + ' para «bajar» la incógnita.</p>', os_('os46', '4.6 «Ecuaciones exponenciales y logarítmicas»')),
               tarjeta('def', 'Ecuaciones logarítmicas', '<p class="mb-0">' + tex(r'\log_bu=\log_bv\Rightarrow u=v') + ' y ' + tex(r'\log_bu=c\Rightarrow u=b^c') + '. Siempre hay que comprobar que los argumentos sean positivos.</p>', os_('os46', '4.6')),
           )
           + ejemplo('ej-dup', 'Ejemplo interactivo: ¿en cuánto tiempo se duplica?',
                     '<b>Propuesta inicial:</b> una cantidad que crece 5 % por periodo. ¿En cuántos periodos se duplica?',
                     [campo('r', 'Crecimiento r (%)', '5', ancho='7rem'), campo('f', 'Factor buscado', '2', ancho='7rem')],
                     svg('Crecimiento hasta alcanzar el factor buscado', '0 0 640 280'),
                     ch=[('7 % hasta triplicar', {'r': '7', 'f': '3'}), ('Decrece 10 % hasta la mitad', {'r': '-10', 'f': '0.5'})], boton='Resolver')
           + ejemplo('ej-ecu', 'Ejemplo interactivo: resuelve a·bˣ = c con logaritmos',
                     '<b>Propuesta inicial:</b> ' + tex(r'3\cdot2^{x}=50') + '.',
                     [campo('a', 'a', '3', ancho='5rem'), campo('b', 'b', '2', ancho='5rem'), campo('c', 'c', '50', ancho='6rem')],
                     '', ch=[('5·(1.08)ˣ = 20', {'a': '5', 'b': '1.08', 'c': '20'}), ('100·(0.5)ˣ = 3', {'a': '100', 'b': '0.5', 'c': '3'})], boton='Resolver'))
    b15 = (setdef(r'M_2-M_1=\Delta M:\quad \dfrac{A_2}{A_1}=10^{\Delta M},\qquad \dfrac{E_2}{E_1}=10^{1.5\,\Delta M}')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Magnitud de un sismo', '<p class="mb-0">Cada unidad de magnitud multiplica por 10 la amplitud registrada en el sismograma y por cerca de 32 la energía liberada (' + tex(r'10^{1.5}\approx31.6') + '). Por eso una diferencia «pequeña» en la escala es enorme en energía.</p>', USGS_M),
               tarjeta('ctx', '19 de septiembre: 1985 y 2017', '<p class="mb-0">El catálogo del USGS registra el sismo de Michoacán de 1985 con ' + tex(r'M_w\,8.0') + ' y el de Puebla-Morelos de 2017 con ' + tex(r'M_w\,7.1') + '. Compáralos en el laboratorio.</p>', USGS_EV),
               tarjeta('def', 'Decibeles y pH', '<p class="mb-0">Nivel sonoro ' + tex(r'\beta=10\log\tfrac{I}{I_0}') + ' con ' + tex(r'I_0=10^{-12}') + ' W/m² (umbral de audición a 1000 Hz). ' + tex(r'\text{pH}=-\log[\text{H}_3\text{O}^+]') + '; el agua pura a 25 °C tiene pH 7.</p>', DB + ' ' + PH),
               tarjeta('ctx', 'Proyecto: datos del PEMBU', '<p class="mb-0">El Programa de Estaciones Meteorológicas del Bachillerato Universitario publica datos de estaciones en planteles de la UNAM. Propuesta: descarga una serie (por ejemplo, de radiación solar o temperatura de un día) y analiza con tu equipo qué tipo de modelo (lineal, exponencial, logarítmico) describe mejor un tramo de los datos.</p>', PEMBU),
           )
           + lab_sl('lab-sismo', 'Explora: comparar dos sismos (animación)', 'Sismogramas esquemáticos con amplitudes proporcionales a 10 elevado a la magnitud', vb='0 0 640 300', botones=[('play', '⏵ Registrar los sismos')])
           + lab_sl('lab-escala', 'Explora: decibeles y pH', 'Escala logarítmica con la lectura del valor elegido', vb='0 0 640 240',
                    extra='<div class="lab-form mt-2">' + campo('tipo', 'Escala', [('db', 'Nivel sonoro (dB)'), ('ph', 'pH')], 'select', fid='esc-tipo') + '</div>'))
    cuerpo = (leccion('a14', '14. Ecuaciones', C1, '14', b14, apr=14, small='Exponenciales y logarítmicas', codigo=ap(3, 14))
              + leccion('a15', '15. Modelos logarítmicos', C2, '15', b15, apr=15, small='Sismos, sonido, pH y PEMBU', codigo=ap(3, 15))
              + ejercicios() + fuentes([PROG, os_('os46', '4.6 «Ecuaciones exponenciales y logarítmicas»'), os_('os47', '4.7'), USGS_M, USGS_EV, DB, PH, PEMBU, POLYA, PLANTILLA]))
    return pag(3, 10, 'situaciones-de-variacion-de-tipo-logaritmico', '3.10 Situaciones de variación de tipo logarítmico', tex(r'\dfrac{E_2}{E_1}=10^{1.5\,\Delta M}'), 'cociente de energías igual a diez a la uno punto cinco por delta M', cuerpo, [F_ESC, F_LOG])


PAGINAS += [p31, p32, p33, p34, p35, p36, p37, p38, p39, p310]

# =============================================================== UNIDAD 4 · Funciones trigonométricas
OSE = 'https://openstax.org/books/precalculus-2e/pages/'
OS61E = 'OpenStax. ' + enlace(OSE + '6-1-graphs-of-the-sine-and-cosine-functions', '<i>Precalculus 2e</i>, 6.1, ejemplo 13 (London Eye)') + ' (CC BY 4.0).'
MAS = 'OpenStax. ' + enlace(UP1 + '15-1-simple-harmonic-motion', '<i>University Physics</i>, vol. 1, 15.1 «Simple Harmonic Motion»') + ' (CC BY 4.0).'
LUNA = 'NASA NSSDC. ' + enlace('https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html', '<i>Moon Fact Sheet</i>') + ' (periodo sinódico: 29.53 días). Consultado en diciembre de 2026.'
NOAA_SOL = ('NOAA Global Monitoring Laboratory. ' + enlace('https://gml.noaa.gov/grad/solcalc/solareqns.PDF', '«General Solar Position Calculations»') + ' y '
            + enlace('https://gml.noaa.gov/grad/solcalc/', '<i>Solar Calculator</i>') + '. Consultados en diciembre de 2026.')
PHET = 'PhET Interactive Simulations, Universidad de Colorado Boulder. ' + enlace('https://phet.colorado.edu/en/simulations/trig-tour', '«Trig Tour»') + '.'
SN = r'\operatorname{sen}'
LUZ_CDMX = '10.98, 11.28, 11.75, 12.32, 12.84, 13.22, 13.29, 13.01, 12.53, 11.98, 11.44, 11.05'

F_PER = ('Funciones periódicas', [
    fx(r'f(x+T)=f(x)\ \text{para toda } x', 'Periodo T: el menor desplazamiento positivo que deja igual a la función'),
    fx(r'\text{amplitud}=\dfrac{\text{máx}-\text{mín}}{2},\qquad \text{línea media: } y=\dfrac{\text{máx}+\text{mín}}{2}', 'Amplitud y línea media'),
    fx(r'f=\dfrac{1}{T}', 'Frecuencia: ciclos por unidad de tiempo'),
])
F_CIRC = ('Círculo unitario', [
    fx(r'x^2+y^2=1', 'Circunferencia de radio 1 con centro en el origen'),
    fx(r'P(\theta)=(\cos\theta,\ \operatorname{sen}\theta)', 'Punto donde el lado final de θ corta al círculo'),
    fx(r'\theta>0:\ \text{antihorario};\qquad \theta<0:\ \text{horario}', 'Sentido del giro'),
    fx(r'\theta\quad\text{y}\quad\theta+360^\circ k\ \ (k\in\mathbb{Z})', 'Ángulos coterminales (mismo lado final)'),
])
F_CONV = ('Grados y radianes', [
    fx(r'360^\circ=2\pi\ \text{rad},\qquad 180^\circ=\pi\ \text{rad}', 'Equivalencia básica'),
    fx(r'\theta_{\text{rad}}=\theta^\circ\cdot\dfrac{\pi}{180^\circ}', 'De grados a radianes'),
    fx(r'\theta^\circ=\theta_{\text{rad}}\cdot\dfrac{180^\circ}{\pi}', 'De radianes a grados'),
    fx(r's=r\,\theta\ \ (\theta\ \text{en radianes}),\qquad 1\ \text{rad}\approx57.2958^\circ', 'Longitud de arco y valor de un radián'),
])
F_RAZ = ('Razones trigonométricas', [
    fx(r'\operatorname{sen}\theta=\dfrac{y}{r},\quad \cos\theta=\dfrac{x}{r},\quad \tan\theta=\dfrac{y}{x}\ (x\neq0),\quad r=\sqrt{x^2+y^2}', 'Para un punto (x, y) del lado final'),
    fx(r'\operatorname{sen}30^\circ=\tfrac12,\quad \operatorname{sen}45^\circ=\tfrac{\sqrt2}{2},\quad \operatorname{sen}60^\circ=\tfrac{\sqrt3}{2}', 'Ángulos notables (cos 30° = sen 60°, cos 60° = sen 30°, cos 45° = sen 45°)'),
    fx(r'\text{I: todas}>0;\ \ \text{II: sen}>0;\ \ \text{III: tan}>0;\ \ \text{IV: cos}>0', 'Signos por cuadrante'),
    fx(r'\operatorname{sen}(\theta+2\pi k)=\operatorname{sen}\theta,\qquad \cos(\theta+2\pi k)=\cos\theta', 'Ángulos coterminales tienen las mismas razones'),
])
F_SC = ('Seno y coseno', [
    fx(r'\text{Dom}=\mathbb{R}=(-\infty,\infty),\qquad \text{Rango}=[-1,\,1]', 'Dominio y rango de sen x y de cos x'),
    fx(r'\text{amplitud}=1,\qquad \text{periodo}=2\pi', 'Amplitud y periodo'),
    fx(r'\operatorname{sen}x=0\iff x=k\pi;\qquad \cos x=0\iff x=\tfrac{\pi}{2}+k\pi', 'Ceros (k entero)'),
    fx(r'\cos x=\operatorname{sen}\left(x+\tfrac{\pi}{2}\right)', 'El coseno es el seno desplazado π/2 a la izquierda'),
])
F_SENO = ('Senoidal A sen(Bx + C) + D', [
    fx(r'f(x)=A\operatorname{sen}(Bx+C)+D,\qquad f(x)=A\cos(Bx+C)+D', 'Forma del programa'),
    fx(r'\text{amplitud}=|A|,\qquad T=\dfrac{2\pi}{|B|},\qquad \text{frecuencia}=\dfrac{1}{T}=\dfrac{|B|}{2\pi}', 'Amplitud, periodo y frecuencia'),
    fx(r'\text{desfase}=-\dfrac{C}{B},\qquad \text{línea media: } y=D', 'Desfasamiento y desplazamiento vertical (con la forma Bx − C de OpenStax el desfase es C/B)'),
    fx(r'\text{máx}=D+|A|,\qquad \text{mín}=D-|A|', 'Valores extremos'),
    fx(r'Bx+C\in\left\{0,\ \tfrac{\pi}{2},\ \pi,\ \tfrac{3\pi}{2},\ 2\pi\right\}', 'Cinco puntos clave de un ciclo'),
])
F_APL = ('Modelos periódicos', [
    fx(r'A=\dfrac{\text{máx}-\text{mín}}{2},\quad D=\dfrac{\text{máx}+\text{mín}}{2},\quad B=\dfrac{2\pi}{T}', 'Ajuste de una senoidal a datos'),
    fx(r'h(t)=-67.5\cos\left(\dfrac{\pi}{15}\,t\right)+69.5', 'London Eye (OpenStax, Precalculus 2e 6.1): h en m, t en min'),
    fx(r'x(t)=A\cos(\omega t+\phi),\qquad \omega=\dfrac{2\pi}{T}', 'Movimiento armónico simple'),
    fx(r'T=2\pi\sqrt{\dfrac{L}{g}}', 'Péndulo simple (oscilaciones pequeñas)'),
    fx(r'\cos h_0=\dfrac{\cos90.833^\circ}{\cos\varphi\,\cos\delta}-\tan\varphi\,\tan\delta,\qquad \text{horas de luz}=\dfrac{2h_0}{15^\circ}', 'Amanecer y ocaso (NOAA): φ latitud, δ declinación solar'),
])


def p41():
    b = (setdef(r'f(x+T)=f(x)\ \text{para toda } x,\qquad T>0\ \text{(periodo)}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Variación periódica', '<p class="mb-0">Un fenómeno es <b>periódico</b> cuando su comportamiento se repite en intervalos iguales de tiempo (o de otra variable). Una función es periódica si existe ' + tex('T>0') + ' tal que ' + tex('f(x+T)=f(x)') + ' para toda ' + tex('x') + ' de su dominio; el menor de esos valores es el <b>periodo</b>.</p>', os_('os61', '6.1 «Gráficos de las funciones seno y coseno»')),
             tarjeta('def', 'Amplitud, línea media y frecuencia', '<ul class="mb-0"><li>Línea media: ' + tex(r'y=\tfrac{\text{máx}+\text{mín}}{2}') + '.</li><li>Amplitud: distancia de la línea media al máximo, ' + tex(r'\tfrac{\text{máx}-\text{mín}}{2}') + '.</li><li>Frecuencia: número de ciclos por unidad de tiempo, ' + tex(r'f=\tfrac{1}{T}') + '.</li></ul>', MAS),
             tarjeta('ctx', 'Fenómenos periódicos', '<ul class="mb-0"><li>Las fases de la Luna se repiten cada mes sinódico: 29.53 días en promedio.</li><li>Las horas de luz solar en un lugar siguen un ciclo de un año.</li><li>Un péndulo, una masa colgada de un resorte o una rueda que gira con rapidez constante.</li></ul>', LUNA + ' ' + NOAA_SOL),
             tarjeta('alerta', 'Parecerse no es repetirse', '<p class="mb-0">Muchos datos reales (temperatura de cada día, latidos, mareas) son <b>aproximadamente</b> periódicos: se modelan con funciones periódicas sabiendo que no se repiten exactamente. Una cantidad que siempre crece, como una exponencial, no es periódica.</p>'),
         )
         + lab_sl('lab-gal', 'Explora: galería de fenómenos periódicos (animación)', 'Fenómeno animado a la izquierda y su gráfica en el tiempo a la derecha', vb='0 0 640 300',
                  intro='Elige un fenómeno y reprodúcelo. La gráfica marca un <b>periodo</b> (naranja), la <b>línea media</b> (morada) y la <b>amplitud</b> (roja). Los datos de la rueda y del resorte son <i>ilustrativos</i>.',
                  botones=[('play', '⏵ Reproducir')],
                  extra='<div class="d-flex flex-wrap gap-2 mt-2 sel-fen" role="group" aria-label="Fenómeno"><button type="button" class="btn-lab" data-e="luna">Fases de la Luna</button><button type="button" class="btn-lab btn-lab--sec" data-e="luz">Horas de luz (CDMX)</button><button type="button" class="btn-lab btn-lab--sec" data-e="rueda">Rueda que gira</button><button type="button" class="btn-lab btn-lab--sec" data-e="resorte">Masa en un resorte</button></div>')
         + lab_sl('lab-corre', 'Explora: desplaza la gráfica hasta que coincida', 'Gráfica de f(x) y su copia desplazada f(x + T)', vb='0 0 640 280',
                  intro='La curva punteada es ' + tex('f(x+T)') + '. Mueve ' + tex('T') + ' hasta que coincida con ' + tex('f(x)') + ': el menor desplazamiento positivo que lo logra es el periodo.',
                  extra='<div class="lab-form mt-2">' + campo('forma', 'Forma de la gráfica', [('ola', 'Ondulada'), ('sierra', 'Diente de sierra'), ('pulso', 'Pulsos'), ('exp', 'Exponencial (no periódica)')], 'select', fid='corre-forma') + '</div>')
         + ejemplo('ej-per', 'Ejemplo interactivo: ¿los datos son periódicos?',
                   '<b>Propuesta inicial:</b> horas de luz en la Ciudad de México el día 1 de cada mes durante dos años no bisiestos, calculadas con las ecuaciones solares de NOAA (latitud ≈ 19.4° N) y redondeadas a centésimos. La separación entre datos es 1 mes.',
                   [campo('ys', 'Valores (separados por comas)', LUZ_CDMX + ', ' + LUZ_CDMX, ancho='30rem', fid='per-ys'), campo('dx', 'Separación entre datos', '1', ancho='8rem', fid='per-dx')],
                   svg('Datos graficados con los bloques que se repiten', '0 0 640 280'),
                   ch=[('2, 5, 2, −1, 2, 5, …', {'ys': '2, 5, 2, -1, 2, 5, 2, -1, 2, 5, 2, -1', 'dx': '1'}), ('1, 2, 4, 8, 16, 32', {'ys': '1, 2, 4, 8, 16, 32', 'dx': '1'}), ('0, 3, 3, 0, 3, 3, … (cada 0.5 s)', {'ys': '0, 3, 3, 0, 3, 3, 0, 3, 3', 'dx': '0.5'})], boton='Analizar'))
    cuerpo = (leccion('a1', '1. Variación periódica', C1, '1', b, apr=1, small='Periodo, amplitud y línea media', codigo=ap(4, 1))
              + ejercicios() + fuentes([PROG, os_('os61', '6.1 «Gráficos de las funciones seno y coseno»'), MAS, LUNA, NOAA_SOL, PLANTILLA]))
    return pag(4, 1, 'situaciones-o-fenomenos-de-variacion-periodica', '4.1 Situaciones o fenómenos de variación periódica', tex(r'f(x+T)=f(x)'), 'f de x más T igual a f de x', cuerpo, [F_PER])


def p42():
    b = (setdef(r'P(\theta)=(\cos\theta,\ \operatorname{sen}\theta)\ \text{ sobre }\ x^2+y^2=1;\qquad \theta>0\ \circlearrowleft,\quad \theta<0\ \circlearrowright')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'El ángulo como rotación', '<p class="mb-0">Un ángulo se forma al <b>girar</b> un rayo alrededor de su origen: la posición de partida es el <b>lado inicial</b> y la de llegada, el <b>lado final</b>. El ángulo está en <b>posición estándar</b> si su vértice está en el origen y su lado inicial sobre el eje ' + tex('x') + ' positivo.</p>', os_('os51', '5.1 «Ángulos»')),
             tarjeta('def', 'Sentido y número de vueltas', '<ul class="mb-0"><li>Giro <b>antihorario</b>: ángulo positivo; giro <b>horario</b>: ángulo negativo.</li><li>Un giro puede dar más de una vuelta: ' + tex(r'450^\circ=360^\circ+90^\circ') + '.</li><li>Ángulos con el mismo lado final son <b>coterminales</b>: ' + tex(r'\theta') + ' y ' + tex(r'\theta+360^\circ k') + '.</li></ul>', os_('os51', '5.1')),
             tarjeta('def', 'Círculo unitario', '<p class="mb-0">Es la circunferencia de radio 1 con centro en el origen, ' + tex('x^2+y^2=1') + '. El lado final de ' + tex(r'\theta') + ' la corta en un punto ' + tex('P') + ': su abscisa se llama ' + tex(r'\cos\theta') + ' y su ordenada ' + tex(SN + r'\theta') + '.</p>', os_('os52', '5.2 «Círculo unitario: funciones seno y coseno»')),
             tarjeta('ctx', 'Para seguir explorando', '<p class="mb-0">La Universidad de Colorado ofrece gratis la simulación «Trig Tour» de PhET, dedicada al seno, al coseno y la trigonometría; compárala con los laboratorios de esta página.</p>', PHET),
         )
         + lab_sl('lab-giro', 'Explora: el radio que gira (animación)', 'Círculo unitario con lado inicial, lado final y el arco del giro', vb='0 0 640 400', botones=[('play', '⏵ Girar desde 0°')],
                  intro='Elige el ángulo y pulsa «Girar». El arco naranja es el recorrido del radio; si da más de una vuelta se dibuja en espiral.')
         + lab_sl('lab-punto', 'Explora: arrastra el punto sobre el círculo', 'Círculo unitario con un punto movible y sus coordenadas', vb='0 0 640 400',
                  intro='Arrastra el punto morado (o enfócalo con Tab y usa las flechas). Observa el ángulo, las coordenadas y sus signos en cada cuadrante.')
         + ejemplo('ej-ang', 'Ejemplo interactivo: describe un giro',
                   '<b>Propuesta inicial:</b> ' + tex(r'\theta=405^\circ') + '.',
                   [campo('g', 'Ángulo θ (grados)', '405', ancho='8rem', fid='ang-g')],
                   svg('Giro paso a paso en el círculo unitario', '0 0 640 400'),
                   ch=[('−120°', {'g': '-120'}), ('1110°', {'g': '1110'}), ('−450°', {'g': '-450'}), ('210°', {'g': '210'})], boton='Describir'))
    cuerpo = (leccion('a2', '2. Ángulo y círculo unitario', C1, '2', b, apr=2, small='Lado inicial, lado final y sentido', codigo=ap(4, 2))
              + ejercicios() + fuentes([PROG, os_('os51', '5.1 «Ángulos»'), os_('os52', '5.2 «Círculo unitario: funciones seno y coseno»'), PHET, PLANTILLA]))
    return pag(4, 2, 'circulo-unitario', '4.2 Círculo unitario', tex(r'x^2+y^2=1'), 'x cuadrada más y cuadrada igual a uno', cuerpo, [F_CIRC])


def p43():
    b3 = (setdef(r'\theta_{\text{rad}}=\theta^\circ\cdot\dfrac{\pi}{180^\circ},\qquad 360^\circ=2\pi\ \text{rad}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'El radián', '<p class="mb-0">Un <b>radián</b> es la medida del ángulo central que abarca un arco de longitud igual al radio. En general, la medida en radianes es el cociente ' + tex(r'\theta=\tfrac{s}{r}') + ' entre la longitud del arco y el radio.</p>', os_('os51', '5.1 «Ángulos»')),
              tarjeta('def', 'Una vuelta mide 2π radianes', '<p class="mb-0">La circunferencia mide ' + tex(r'2\pi r') + ': en una vuelta caben ' + tex(r'2\pi\approx6.28') + ' radios. Por eso ' + tex(r'360^\circ=2\pi') + ' rad y ' + tex(r'180^\circ=\pi') + ' rad; para pasar de grados a radianes se multiplica por ' + tex(r'\tfrac{\pi}{180^\circ}') + '.</p>', os_('os51', '5.1')),
              tarjeta('alerta', 'Sin símbolo de grado, son radianes', '<p class="mb-0">' + tex(SN + r'\,2') + ' significa el seno de 2 <b>radianes</b> (unos 114.6°), no de 2°. Revisa el modo de tu calculadora (DEG o RAD).</p>'),
          )
          + lab_sl('lab-doblar', 'Explora: un radio que se dobla sobre el arco (animación)', 'Radios de la circunferencia que se doblan uno tras otro sobre el arco', vb='0 0 640 360', botones=[('play', '⏵ Doblar radios')],
                   intro='Cada segmento naranja mide lo mismo que el radio. Al doblarlo sobre la circunferencia abarca un ángulo de 1 radián. ¿Cuántos caben en una vuelta?')
          + ejemplo('ej-g2r', 'Ejemplo interactivo: de grados a radianes',
                    '<b>Propuesta inicial:</b> ' + tex(r'150^\circ') + '.',
                    [campo('g', 'Ángulo (grados)', '150', ancho='8rem', fid='g2r-g')],
                    svg('Ángulo en el círculo con su medida en radianes', '0 0 640 320'),
                    ch=[('225°', {'g': '225'}), ('−60°', {'g': '-60'}), ('37.5°', {'g': '37.5'}), ('1°', {'g': '1'})], boton='Convertir'))
    b4 = (setdef(r'\theta^\circ=\theta_{\text{rad}}\cdot\dfrac{180^\circ}{\pi},\qquad 1\ \text{rad}=\dfrac{180^\circ}{\pi}\approx57.2958^\circ')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'De radianes a grados', '<p class="mb-0">Se multiplica por ' + tex(r'\tfrac{180^\circ}{\pi}') + '. Si el ángulo está escrito con ' + tex(r'\pi') + ', basta sustituir ' + tex(r'\pi') + ' por ' + tex(r'180^\circ') + ': ' + tex(r'\tfrac{5\pi}{6}=\tfrac{5\cdot180^\circ}{6}=150^\circ') + '.</p>', os_('os51', '5.1')),
              tarjeta('ctx', 'Ángulos notables', '<p class="mb-0">Conviene recordar ' + tex(r'30^\circ=\tfrac{\pi}{6}') + ', ' + tex(r'45^\circ=\tfrac{\pi}{4}') + ', ' + tex(r'60^\circ=\tfrac{\pi}{3}') + ' y ' + tex(r'90^\circ=\tfrac{\pi}{2}') + '; los demás de la tabla son múltiplos de estos.</p>'),
          )
          + lab_sl('lab-tabla', 'Explora: tabla de grados y radianes', 'Círculo con el ángulo elegido y su medida en grados y radianes', vb='0 0 640 340',
                   intro='Mueve el deslizador o pulsa una columna de la tabla.')
          + ejemplo('ej-r2g', 'Ejemplo interactivo: de radianes a grados',
                    '<b>Propuesta inicial:</b> ' + tex(r'\tfrac{7\pi}{4}') + ' rad. Escribe ' + tex(r'\pi') + ' como «pi» o «π» (7pi/4, -3π/2) o un número sin π (2.5).',
                    [campo('r', 'Ángulo (radianes)', '7pi/4', ancho='9rem', fid='r2g-r')],
                    svg('Ángulo en el círculo con su medida en grados', '0 0 640 320'),
                    ch=[('−3π/2', {'r': '-3pi/2'}), ('11π/6', {'r': '11pi/6'}), ('2 rad', {'r': '2'}), ('π/12', {'r': 'pi/12'})], boton='Convertir'))
    cuerpo = (leccion('a3', '3. De grados a radianes', C1, '3', b3, apr=3, small='El radián y la conversión', codigo=ap(4, 3))
              + leccion('a4', '4. De radianes a grados', C2, '4', b4, apr=4, small='Tabla de ángulos notables', codigo=ap(4, 4))
              + ejercicios() + fuentes([PROG, os_('os51', '5.1 «Ángulos»'), PLANTILLA]))
    return pag(4, 3, 'medidas-angulares-en-grados-y-radianes-conversiones', '4.3 Medidas angulares en grados y radianes. Conversiones', tex(r'180^\circ=\pi\ \text{rad}'), 'ciento ochenta grados igual a pi radianes', cuerpo, [F_CONV])


def p44():
    b5 = (setdef(r'\operatorname{sen}\theta=\dfrac{y}{r},\quad \cos\theta=\dfrac{x}{r},\quad \tan\theta=\dfrac{y}{x},\qquad r=\sqrt{x^2+y^2}>0')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Del triángulo a cualquier ángulo', '<p class="mb-0">En un triángulo rectángulo las razones solo se definen para ángulos agudos. Para cualquier ángulo ' + tex(r'\theta') + ' en posición estándar se toma un punto ' + tex('(x,y)') + ' de su lado final, a distancia ' + tex('r') + ' del origen. Las razones dependen solo del ángulo, no del punto elegido; en el círculo unitario (' + tex('r=1') + '): ' + tex(SN + r'\theta=y') + ' y ' + tex(r'\cos\theta=x') + '.</p>', os_('os52', '5.2') + ' ' + os_('os53', '5.3 «Las otras funciones trigonométricas»')),
              tarjeta('def', 'Ángulo de referencia', '<p class="mb-0">Es el ángulo agudo positivo que forma el lado final con el eje ' + tex('x') + '. Las razones de ' + tex(r'\theta') + ' tienen el mismo valor absoluto que las de su ángulo de referencia; el <b>signo</b> lo da el cuadrante.</p>', os_('os52', '5.2')),
              tarjeta('def', 'Signos por cuadrante', '<ul class="mb-0"><li>I: ' + tex('x>0,\\ y>0') + ': todas positivas.</li><li>II: ' + tex('x<0,\\ y>0') + ': solo el seno es positivo.</li><li>III: ' + tex('x<0,\\ y<0') + ': solo la tangente es positiva.</li><li>IV: ' + tex('x>0,\\ y<0') + ': solo el coseno es positivo.</li></ul>', os_('os53', '5.3')),
          )
          + lab_sl('lab-xy', 'Explora: un punto cualquiera del lado final', 'Plano con un punto movible, su distancia al origen y el triángulo que forma con el eje x', vb='0 0 640 360',
                   intro='Arrastra el punto (o usa las flechas). Las razones no cambian si el punto se aleja sobre la misma recta: solo dependen del ángulo.')
          + lab_sl('lab-ref', 'Explora: ángulo de referencia y triángulos notables (animación)', 'Círculo unitario con el triángulo de referencia del ángulo y los signos de sus catetos', vb='0 0 640 400', botones=[('play', '⏵ Recorrer los ángulos notables')]))
    b6 = (setdef(r'\operatorname{sen}\theta=\pm\operatorname{sen}\theta_{\text{ref}},\quad \cos\theta=\pm\cos\theta_{\text{ref}}\quad(\text{signo según el cuadrante})')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Método', '<ol class="mb-0"><li>Si el ángulo da más de una vuelta, se le resta (o suma) ' + tex(r'2\pi') + ' hasta tener un coterminal entre 0 y ' + tex(r'2\pi') + '.</li><li>Se identifica el cuadrante.</li><li>Se calcula el ángulo de referencia.</li><li>Se toman los valores del triángulo notable y se les pone el signo del cuadrante.</li></ol>', os_('os52', '5.2')),
              tarjeta('alerta', 'Tangente no definida', '<p class="mb-0">En ' + tex(r'\tfrac{\pi}{2}') + ', ' + tex(r'\tfrac{3\pi}{2}') + ' y sus coterminales, ' + tex('x=0') + ': ' + tex(r'\tan\theta=\tfrac{y}{0}') + ' no está definida.</p>'),
          )
          + ejemplo('ej-exacto', 'Ejemplo interactivo: seno, coseno y tangente exactos',
                    '<b>Propuesta inicial:</b> ' + tex(r'\theta=\tfrac{5\pi}{6}') + '. Escribe el ángulo con π («5pi/6», «-3π/4»); el denominador debe ser 1, 2, 3, 4 o 6.',
                    [campo('r', 'Ángulo θ (radianes)', '5pi/6', ancho='9rem', fid='exa-r')],
                    svg('Círculo unitario con el ángulo y su triángulo de referencia', '0 0 640 400'),
                    ch=[('−3π/4', {'r': '-3pi/4'}), ('7π/3', {'r': '7pi/3'}), ('3π/2', {'r': '3pi/2'}), ('11π/6', {'r': '11pi/6'})], boton='Calcular'))
    cuerpo = (leccion('a5', '5. Razones para cualquier ángulo', C1, '5', b5, apr=5, small='Coordenadas, ángulo de referencia y signos', codigo=ap(4, 5))
              + leccion('a6', '6. Valores en radianes', C2, '6', b6, apr=6, small='Ángulos notables en cualquier cuadrante', codigo=ap(4, 6))
              + ejercicios() + fuentes([PROG, os_('os52', '5.2 «Círculo unitario: funciones seno y coseno»'), os_('os53', '5.3 «Las otras funciones trigonométricas»'), PLANTILLA]))
    return pag(4, 4, 'razones-trigonometricas-para-cualquier-angulo', '4.4 Razones trigonométricas para cualquier ángulo', tex(SN + r'\theta=\dfrac{y}{r}'), 'seno de theta igual a y entre r', cuerpo, [F_RAZ, F_CONV])


def p45():
    b7 = (setdef(r'f(x)=\operatorname{sen}x:\quad x\ (\text{radianes})\ \longmapsto\ \text{ordenada del punto } P(x)\ \text{del círculo unitario}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'De razón a función', '<p class="mb-0">A cada número real ' + tex('x') + ' se le asocia el ángulo de ' + tex('x') + ' radianes y el punto ' + tex('P(x)') + ' del círculo unitario. La <b>función seno</b> asigna a ' + tex('x') + ' la ordenada de ' + tex('P') + '; la <b>función coseno</b>, su abscisa.</p>', os_('os52', '5.2')),
              tarjeta('def', 'De la tabla a la gráfica', '<p class="mb-0">Con los ángulos notables entre 0 y ' + tex(r'2\pi') + ' se arma una tabla; al graficar los puntos y unirlos se obtiene un ciclo de la <b>senoide</b>, que luego se repite cada ' + tex(r'2\pi') + '.</p>', os_('os61', '6.1')),
          )
          + lab_sl('lab-desen', 'Explora: desenrollar el círculo (animación)', 'Círculo unitario a la izquierda y la gráfica que se forma a la derecha', vb='0 0 640 300', botones=[('play', '⏵ Desenrollar')],
                   intro='El punto gira; su altura (seno) o su abscisa (coseno) se traslada a la gráfica. La tabla se llena al pasar por cada múltiplo de ' + tex(r'\tfrac{\pi}{6}') + '.',
                   extra='<div class="lab-form mt-2">' + campo('fn', 'Función', [('sen', 'f(x) = sen x'), ('cos', 'f(x) = cos x')], 'select', fid='desen-fn') + '</div>'))
    b8 = (setdef(r'f(x)=\cos x:\quad x\ \longmapsto\ \text{abscisa de } P(x);\qquad \cos x=\operatorname{sen}\left(x+\tfrac{\pi}{2}\right)')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'La gráfica del coseno', '<p class="mb-0">Empieza en su máximo, ' + tex(r'\cos0=1') + ', baja a 0 en ' + tex(r'\tfrac{\pi}{2}') + ', a −1 en ' + tex(r'\pi') + ' y regresa a 1 en ' + tex(r'2\pi') + '. Tiene la misma forma que la del seno, recorrida ' + tex(r'\tfrac{\pi}{2}') + ' hacia la izquierda.</p>', os_('os61', '6.1')),
          )
          + lab_sl('lab-cs', 'Explora: el coseno es un seno desplazado', 'Gráfica del coseno y de un seno que se desplaza horizontalmente', vb='0 0 640 280',
                   intro='Desplaza la gráfica de ' + tex(SN + r'(x+h)') + ' hasta que coincida con la de ' + tex(r'\cos x') + '.'))
    b9 = (setdef(r'\text{Dom}=\mathbb{R},\quad \text{Rango}=[-1,\,1],\quad \text{amplitud}=1,\quad \text{periodo}=2\pi')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Características', '<ul class="mb-0"><li>Dominio: todos los reales (cualquier giro es posible).</li><li>Rango: ' + tex('[-1,1]') + ' (las coordenadas de un punto del círculo unitario).</li><li>Periodo ' + tex(r'2\pi') + ': una vuelta completa.</li><li>Amplitud 1, línea media ' + tex('y=0') + '.</li></ul>', os_('os61', '6.1')),
              tarjeta('def', 'Ceros y extremos', '<ul class="mb-0"><li>' + tex(SN + 'x') + ': ceros en ' + tex(r'k\pi') + '; máximo 1 en ' + tex(r'\tfrac{\pi}{2}+2k\pi') + '; mínimo −1 en ' + tex(r'\tfrac{3\pi}{2}+2k\pi') + '.</li><li>' + tex(r'\cos x') + ': ceros en ' + tex(r'\tfrac{\pi}{2}+k\pi') + '; máximo 1 en ' + tex(r'2k\pi') + '; mínimo −1 en ' + tex(r'\pi+2k\pi') + '.</li></ul>', os_('os61', '6.1')),
          )
          + ejemplo('ej-prop', 'Ejemplo interactivo: características en un intervalo',
                    '<b>Propuesta inicial:</b> ' + tex(r'f(x)=' + SN + 'x') + ' en ' + tex(r'[0,\,4\pi]') + '. Escribe los extremos con π (−2pi, 3pi/2).',
                    [campo('fn', 'Función', [('sen', 'sen x'), ('cos', 'cos x')], 'select', fid='prop-fn'), campo('a', 'Desde', '0', ancho='7rem', fid='prop-a'), campo('b', 'Hasta', '4pi', ancho='7rem', fid='prop-b')],
                    svg('Gráfica en el intervalo con ceros, máximos y mínimos', '0 0 640 280'),
                    ch=[('cos x en [−2π, 2π]', {'fn': 'cos', 'a': '-2pi', 'b': '2pi'}), ('sen x en [−π, 3π/2]', {'fn': 'sen', 'a': '-pi', 'b': '3pi/2'})], boton='Analizar'))
    cuerpo = (leccion('a7', '7. Función seno', C1, '7', b7, apr=7, small='De la tabla a la gráfica', codigo=ap(4, 7))
              + leccion('a8', '8. Función coseno', C2, '8', b8, apr=8, small='Tabla, gráfica y desplazamiento', codigo=ap(4, 8))
              + leccion('a9', '9. Características', C3, '9', b9, apr=9, small='Dominio, rango, amplitud y periodo', codigo=ap(4, 9))
              + ejercicios() + fuentes([PROG, os_('os52', '5.2 «Círculo unitario: funciones seno y coseno»'), os_('os61', '6.1 «Gráficos de las funciones seno y coseno»'), PLANTILLA]))
    return pag(4, 5, 'funciones-seno-y-coseno', '4.5 Funciones seno y coseno', tex(r'f(x)=' + SN + r'x,\ \ g(x)=\cos x'), 'f de x igual a seno de x y g de x igual a coseno de x', cuerpo, [F_SC])


def p46():
    cA, cB, cC, cD = r'\color{#1565C0}{A}', r'\color{#2E7D32}{B}', r'\color{#B45309}{C}', r'\color{#6A1B9A}{D}'
    b10 = (setdef(r'f(x)=' + cA + SN + '(' + cB + 'x+' + cC + ')+' + cD + r',\qquad f(x)=' + cA + r'\cos(' + cB + 'x+' + cC + ')+' + cD)
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Efecto de cada parámetro', '<ul class="mb-0"><li>' + tex(cA) + ': estira o comprime verticalmente; ' + tex('|A|') + ' es la amplitud. Si ' + tex('A<0') + ' la gráfica se refleja en la línea media.</li><li>' + tex(cB) + ': comprime o estira horizontalmente; el periodo es ' + tex(r'\tfrac{2\pi}{|B|}') + '.</li><li>' + tex(cC) + ': desplaza horizontalmente ' + tex(r'-\tfrac{C}{B}') + ' unidades (desfasamiento).</li><li>' + tex(cD) + ': desplaza verticalmente; la línea media es ' + tex('y=D') + '.</li></ul>', os_('os61', '6.1')),
               tarjeta('alerta', 'El signo del desfase', '<p class="mb-0">' + tex(r'Bx+C=B\left(x+\tfrac{C}{B}\right)') + ': con ' + tex('C>0') + ' y ' + tex('B>0') + ' la gráfica se mueve a la <b>izquierda</b>. OpenStax escribe ' + tex('Bx-C') + ' y por eso su desfase es ' + tex(r'\tfrac{C}{B}') + ': es la misma idea con otro signo.</p>', os_('os61', '6.1')),
           )
           + lab_sl('lab-abcd', 'Explora: los parámetros A, B, C y D', 'Gráfica de la senoidal con amplitud, periodo, desfase y línea media señalados', vb='0 0 640 360',
                    intro='En gris punteado, la función básica. Cada deslizador tiene el color de su parámetro.',
                    extra='<div class="lab-form mt-2">' + campo('fn', 'Función', [('sen', 'A sen(Bx + C) + D'), ('cos', 'A cos(Bx + C) + D')], 'select', fid='abcd-fn') + '</div>'))
    b11 = (setdef(r'\text{amplitud}=|A|,\quad T=\dfrac{2\pi}{|B|},\quad \text{frecuencia}=\dfrac{|B|}{2\pi},\quad \text{desfase}=-\dfrac{C}{B},\quad \text{desplazamiento vertical}=D')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Periodo y frecuencia', '<p class="mb-0">El periodo ' + tex('T') + ' es la longitud de un ciclo; la <b>frecuencia</b> es el número de ciclos por unidad, ' + tex(r'\tfrac{1}{T}=\tfrac{|B|}{2\pi}') + '. Al número ' + tex('|B|') + ' (ciclos en ' + tex(r'2\pi') + ' unidades) también se le llama frecuencia angular.</p>', os_('os61', '6.1') + ' ' + MAS),
           )
           + ejemplo('ej-ident', 'Ejemplo interactivo: identifica los parámetros',
                     '<b>Propuesta inicial:</b> ' + tex(r'f(x)=3' + SN + r'\left(2x-\tfrac{\pi}{2}\right)+1') + '. ' + tex('C') + ' puede escribirse con π (-pi/2).',
                     [campo('fn', 'Función', [('sen', 'sen'), ('cos', 'cos')], 'select', fid='id-fn'), campo('A', 'A', '3', ancho='5rem', fid='id-A'), campo('B', 'B', '2', ancho='5rem', fid='id-B'), campo('C', 'C', '-pi/2', ancho='6rem', fid='id-C'), campo('D', 'D', '1', ancho='5rem', fid='id-D')],
                     svg('Gráfica con amplitud, periodo, desfase y línea media', '0 0 640 320'),
                     ch=[('−2 cos(x/2 + π) − 1', {'fn': 'cos', 'A': '-2', 'B': '1/2', 'C': 'pi', 'D': '-1'}), ('sen(πx) + 2', {'fn': 'sen', 'A': '1', 'B': 'pi', 'C': '0', 'D': '2'})], boton='Identificar'))
    b12 = (setdef(r'Bx+C=0,\ \tfrac{\pi}{2},\ \pi,\ \tfrac{3\pi}{2},\ 2\pi\ \Rightarrow\ x=\dfrac{-C}{B},\ \dfrac{\tfrac{\pi}{2}-C}{B},\ \ldots')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Graficar con cinco puntos', '<ol class="mb-0"><li>Línea media ' + tex('y=D') + ', máximo ' + tex('D+|A|') + ' y mínimo ' + tex('D-|A|') + '.</li><li>Un ciclo empieza en el desfase ' + tex(r'-\tfrac{C}{B}') + ' y dura ' + tex('T') + '.</li><li>Se divide el ciclo en cuartos: ahí están los cinco puntos clave (cortes con la línea media, máximo y mínimo).</li><li>Se unen con una curva suave y se repite el ciclo.</li></ol>', os_('os61', '6.1')),
               tarjeta('def', 'De la gráfica a la expresión', '<p class="mb-0">Se leen el máximo y el mínimo (dan ' + tex('A') + ' y ' + tex('D') + '), el periodo (da ' + tex('B') + ') y dónde empieza un ciclo (da ' + tex('C') + ').</p>', os_('os61', '6.1')),
           )
           + ejemplo('ej-cinco', 'Ejemplo interactivo: de los parámetros a la gráfica',
                     '<b>Propuesta inicial:</b> seno con amplitud 2, periodo ' + tex(r'\pi') + ', desfase ' + tex(r'\tfrac{\pi}{4}') + ' a la derecha y desplazamiento vertical 1.',
                     [campo('fn', 'Función', [('sen', 'sen'), ('cos', 'cos')], 'select', fid='c5-fn'), campo('A', 'Amplitud', '2', ancho='6rem', fid='c5-A'), campo('T', 'Periodo', 'pi', ancho='6rem', fid='c5-T'), campo('h', 'Desfase', 'pi/4', ancho='6rem', fid='c5-h'), campo('D', 'Despl. vertical', '1', ancho='7rem', fid='c5-D')],
                     svg('Cinco puntos clave y la gráfica que los une', '0 0 640 320'),
                     ch=[('cos, amplitud 3, periodo 4, desfase −1, D = 0', {'fn': 'cos', 'A': '3', 'T': '4', 'h': '-1', 'D': '0'}), ('sen, amplitud 1, periodo 6π, sin desfase, D = −2', {'fn': 'sen', 'A': '1', 'T': '6pi', 'h': '0', 'D': '-2'})], boton='Graficar')
           + ejemplo('ej-graf', 'Ejemplo interactivo: de la gráfica a la expresión',
                     '<b>Propuesta inicial:</b> una gráfica con máximo 5, mínimo −1, periodo ' + tex(r'2\pi') + ' y un máximo en ' + tex(r'x=\tfrac{\pi}{3}') + '.',
                     [campo('mx', 'Máximo', '5', ancho='6rem', fid='gr-mx'), campo('mn', 'Mínimo', '-1', ancho='6rem', fid='gr-mn'), campo('T', 'Periodo', '2pi', ancho='6rem', fid='gr-T'), campo('xm', 'x de un máximo', 'pi/3', ancho='7rem', fid='gr-xm')],
                     svg('La gráfica dada y la lectura de sus elementos', '0 0 640 320'),
                     ch=[('máx 3, mín 1, periodo 4, máximo en x = 0', {'mx': '3', 'mn': '1', 'T': '4', 'xm': '0'}), ('máx 0, mín −4, periodo π, máximo en x = π/2', {'mx': '0', 'mn': '-4', 'T': 'pi', 'xm': 'pi/2'})], boton='Encontrar la expresión'))
    cuerpo = (leccion('a10', '10. Efecto de los parámetros', C1, '10', b10, apr=10, small='A, B, C y D', codigo=ap(4, 10))
              + leccion('a11', '11. Identificar', C2, '11', b11, apr=11, small='Amplitud, frecuencia, desfase y desplazamiento', codigo=ap(4, 11))
              + leccion('a12', '12. Graficar', C3, '12', b12, apr=12, small='Cinco puntos clave', codigo=ap(4, 12))
              + ejercicios() + fuentes([PROG, os_('os61', '6.1 «Gráficos de las funciones seno y coseno»'), MAS, PLANTILLA]))
    return pag(4, 6, 'funciones-a-sen-bx-c-d-y-a-cos-bx-c-d', '4.6 Funciones A sen(Bx + C) + D y A cos(Bx + C) + D', tex(r'f(x)=A' + SN + r'(Bx+C)+D'), 'f de x igual a A por seno de B x más C, más D', cuerpo, [F_SENO, F_SC])


def p47():
    b = (setdef(r'h(t)=A\operatorname{sen}(Bt+C)+D:\qquad A=\tfrac{\text{máx}-\text{mín}}{2},\quad D=\tfrac{\text{máx}+\text{mín}}{2},\quad B=\tfrac{2\pi}{T}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('ctx', 'Horas de luz solar', '<p class="mb-0">NOAA publica las ecuaciones con que su <i>Solar Calculator</i> estima la declinación del Sol y la hora del amanecer y del ocaso (con un ángulo cenital de 90.833° que corrige la refracción y el tamaño del disco solar). Con ellas se calculan las horas de luz de cada día y se comparan con una senoidal de periodo 365 días.</p>', NOAA_SOL),
             tarjeta('ctx', 'Rueda de la fortuna', '<p class="mb-0">OpenStax modela el London Eye: diámetro de 135 m, una vuelta cada 30 minutos y abordaje a 2 m del suelo. La altura es ' + tex(r'h(t)=-67.5\cos\left(\tfrac{\pi}{15}t\right)+69.5') + ' (metros, minutos).</p>', OS61E),
             tarjeta('def', 'Movimiento armónico simple', '<p class="mb-0">Una masa en un resorte ideal oscila con ' + tex(r'x(t)=A\cos(\omega t+\phi)') + ', donde ' + tex(r'\omega=\tfrac{2\pi}{T}') + ' y ' + tex(r'f=\tfrac{1}{T}') + '. Un péndulo con oscilaciones pequeñas tiene periodo ' + tex(r'T=2\pi\sqrt{L/g}') + ' (ver ' + enlace('u2-07-problemas-de-aplicacion.html', 'la temática 2.7') + ').</p>', MAS + ' ' + PEND),
             tarjeta('ctx', 'Proyecto: temperatura con datos del PEMBU', '<p class="mb-0">Descarga la temperatura de varios días de una estación del Programa de Estaciones Meteorológicas del Bachillerato Universitario. Lee el máximo y el mínimo de cada día, toma ' + tex('T=24') + ' h y ajusta ' + tex('A') + ', ' + tex('D') + ', ' + tex('B') + ' y ' + tex('C') + '. Comenta con tu equipo en qué horas se aleja más el modelo de los datos.</p>', PEMBU),
         )
         + ejemplo('ej-luz', 'Ejemplo interactivo: horas de luz a lo largo del año',
                   '<b>Propuesta inicial:</b> latitud de la Ciudad de México, ≈ 19.4° N. Usa valores negativos para el hemisferio sur (entre −60 y 60).',
                   [campo('lat', 'Latitud (grados)', '19.4', ancho='8rem', fid='luz-lat')],
                   svg('Horas de luz calculadas con las ecuaciones de NOAA y la senoidal ajustada', '0 0 640 300'),
                   ch=[('Ecuador (0°)', {'lat': '0'}), ('40° N', {'lat': '40'}), ('34° S', {'lat': '-34'})], boton='Modelar')
         + lab_sl('lab-rueda', 'Explora: la rueda de la fortuna (animación)', 'Rueda que gira con una canastilla y la gráfica de su altura en el tiempo', vb='0 0 640 320', botones=[('play', '⏵ Dar una vuelta y media')],
                  intro='Valores iniciales: los del London Eye en el ejemplo de OpenStax. Cambia el diámetro, la altura de abordaje o el tiempo de una vuelta.')
         + ejemplo('ej-rueda', 'Ejemplo interactivo: altura de la canastilla',
                   '<b>Propuesta inicial:</b> London Eye (135 m de diámetro, abordaje a 2 m, 30 min por vuelta). ¿A qué altura está la canastilla a los 10 minutos?',
                   [campo('d', 'Diámetro (m)', '135', ancho='7rem', fid='ru-d'), campo('h0', 'Altura de abordaje (m)', '2', ancho='7rem', fid='ru-h0'), campo('T', 'Minutos por vuelta', '30', ancho='7rem', fid='ru-T'), campo('t', 'Tiempo t (min)', '10', ancho='7rem', fid='ru-t')],
                   svg('Altura de la canastilla en función del tiempo', '0 0 640 300'),
                   ch=[('Rueda de 20 m, abordaje 1 m, 4 min, t = 3', {'d': '20', 'h0': '1', 'T': '4', 't': '3'})], boton='Calcular')
         + lab_sl('lab-andar', 'Explora: la cabeza al caminar (modelo hipotético)', 'Figura que camina y la gráfica de la altura de su cabeza', vb='0 0 640 300', botones=[('play', '⏵ Caminar')],
                  intro='Modelo <b>hipotético</b>: suponemos que la altura de la cabeza sube y baja como una senoidal, un ciclo por paso. Ajusta la amplitud (cm), la duración de un paso y la estatura.'))
    cuerpo = (leccion('a13', '13. Problemas', C1, '13', b, apr=13, small='Luz solar, rueda, resortes y datos', codigo=ap(4, 13))
              + ejercicios() + fuentes([PROG, NOAA_SOL, OS61E, MAS, PEND, PEMBU, POLYA, PLANTILLA]))
    return pag(4, 7, 'problemas-de-aplicacion', '4.7 Problemas de aplicación', tex(r'h(t)=A' + SN + r'(Bt+C)+D'), 'h de t igual a A por seno de B t más C, más D', cuerpo, [F_APL, F_SENO])


PAGINAS += [p41, p42, p43, p44, p45, p46, p47]

# @@UNIDADES@@

if __name__ == '__main__':
    import sys
    sel = sys.argv[1:]
    for fn in PAGINAS:
        if not sel or fn.__name__ in sel:
            print('✔', fn())
