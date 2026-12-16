#!/usr/bin/env python3
"""Genera las 33 páginas de temática de Matemáticas III (Programa 2024) con tools/plantilla_tema.py.
Uso: py -3 tools/paginas_mat3.py [p11 p12 ...]   (sobrescribe materias/mat3/u*.html).
Cada página carga js/labs/motor-mat.js + motor-mat2.js + motor-mat3.js + js/labs/mat3-u{n}-t{nn}.js.
Las páginas con fórmulas llevan el botón «Formulario» (modal #modal-form) junto a «Carta descriptiva».
Los datos históricos y numéricos se verificaron en las fuentes citadas al pie de cada página (dic. 2026)."""
from plantilla_tema import *

A = 'Matemáticas III'
PROG = 'ENCCH-UNAM. <i>Programas de Estudio 2024, Área de Matemáticas, Matemáticas I a IV</i>. Primera edición, julio de 2024. Carta descriptiva de Matemáticas III.'
OS = 'https://openstax.org/books/prec%C3%A1lculo-2ed/pages/'
LT = 'https://espanol.libretexts.org/Bookshelves/Matematicas/Algebra/'
MT = 'https://mathshistory.st-andrews.ac.uk/'
U = {
    'os54': OS + '5-4-trigonometria-de-triangulos-rectangulos',
    'os51': OS + '5-1-angulos',
    'os71': OS + '7-1-resolver-ecuaciones-trigonometricas-con-identidades',
    'os81': OS + '8-1-triangulos-no-rectangulos-ley-de-senos',
    'os82': OS + '8-2-triangulos-no-rectangulos-ley-de-cosenos',
    'os21': OS + '2-1-funciones-lineales',
    'os22': OS + '2-2-graficos-de-funciones-lineales',
    'os23': OS + '2-3-modelado-con-funciones-lineales',
    'os101': OS + '10-1-la-elipse',
    'os103': OS + '10-3-la-parabola',
    'lt21': LT + 'Libro%3A_Algebra_y_Trigonometria_(OpenStax)/02%3A_Ecuaciones_y_Desigualdades/2.01%3A_Los_Sistemas_de_Coordenadas_Rectangulares_y_Gr%C3%A1ficas',
    'lt112': LT + 'Algebra_Intermedia_(OpenStax)/11%3A_C%C3%B3nicas/11.02%3A_F%C3%B3rmulas_y_c%C3%ADrculos_de_distancia_y_punto_medio',
    'trig': MT + 'HistTopics/Trigonometric_functions/',
    'seked': 'https://en.wikipedia.org/wiki/Seked',
    'wang': 'https://en.wikipedia.org/wiki/Wang_Zhenyi_(astronomer)',
    'noaa': 'https://gml.noaa.gov/ccgg/trends/data.html',
    'nasa': 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/',
    'ada': 'https://www.access-board.gov/ada/#ada-405',
    'aps': 'https://www.aps.org/apsnews/2006/06/eratosthenes-measures-earth',
}
JS = ['motor-mat2.js', 'motor-mat3.js']
C1, C2, C3, C4 = '#1565C0', '#2E7D32', '#EF6C00', '#880E4F'


def os_(clave, texto):
    return 'OpenStax. ' + enlace(U[clave], '<i>Precálculo 2ed</i>, ' + texto) + ' (CC BY 4.0).'


def lt(clave, texto):
    return 'LibreTexts Español. ' + enlace(U[clave], texto) + '.'


def mt(clave, nombre):
    return "O'Connor, J. J. y Robertson, E. F. " + enlace(MT + 'Biographies/' + clave + '/', nombre) + '. <i>MacTutor History of Mathematics</i>, Universidad de St Andrews.'


TRIG = "O'Connor, J. J. y Robertson, E. F. " + enlace(U['trig'], '«The trigonometric functions»') + '. <i>MacTutor History of Mathematics</i>, Universidad de St Andrews.'
PLANTILLA = 'Nequiz Medina, P. E. <i>Cuadernillos interactivos de repaso de Matemáticas I a IV</i> (CCH-UNAM): laboratorios y generadores de ejercicios que sirvieron de base.'
POLYA = 'Pólya, G. (1945). <i>How to Solve It</i>. Princeton University Press (en español: <i>Cómo plantear y resolver problemas</i>, Trillas).'


def setdef(t):
    return f'<div class="setdef">{tex(t, True)}</div>'


def btns(*pares):
    return '<div class="d-flex flex-wrap gap-2 mt-2">' + ''.join(
        f'<button type="button" class="btn-lab{" btn-lab--sec" if len(p) > 2 and p[2] else ""}" data-accion="{p[0]}">{p[1]}</button>' for p in pares) + '</div>'


def lab_sl(id, titulo, aria, vb='0 0 640 320', extra='', botones=None, intro=''):
    """Laboratorio con deslizadores (.ctl), figura animada y resumen."""
    b = btns(*botones) if botones else ''
    i = f'<p>{intro}</p>' if intro else ''
    return explora(id, titulo, f'{i}<div class="ctl mx-ctl"></div>{b}{svg(aria, vb)}{extra}<div class="mx-resumen" aria-live="polite"></div>')


def lab_tl(id, titulo, intro):
    """Línea de tiempo interactiva (MX.lineaTiempo)."""
    return explora(id, titulo, f'<p>{intro}</p>{svg("Línea de tiempo; usa Tab y Enter o las flechas para recorrer los hechos", "0 0 640 200")}'
                   + btns(('prev', '◀ Anterior', 1), ('next', 'Siguiente ▶'), ('play', '⏵ Recorrer todo', 1)) + '<div class="mx-resumen mt-2" aria-live="polite"></div>')


def tabla(head, filas, cls='tabla-mx'):
    return ('<div class="tabla-wrap"><table class="tabla-eq ' + cls + '"><thead><tr>' + ''.join(f'<th scope="col">{h}</th>' for h in head)
            + '</tr></thead><tbody>' + ''.join('<tr>' + ''.join(f'<td>{c}</td>' for c in r) + '</tr>' for r in filas) + '</tbody></table></div>')


def pag(n, t, slug, titulo, sub, sub_aria, cuerpo, formulario=None):
    cod = f'MAT3-U{n}-T{t:02d}'
    return pagina(f'materias/mat3/u{n}-{t:02d}-{slug}.html', cod, titulo, titulo, A, sub, sub_aria, cuerpo, JS + [f'mat3-u{n}-t{t:02d}.js'], formulario=formulario)


def fx(t, d):
    return (t, d)


# Formularios reutilizables
F_RAZ = ('Razones trigonométricas (ángulo agudo A)', [
    fx(r'\operatorname{sen}A=\dfrac{\text{cateto opuesto}}{\text{hipotenusa}}', 'Seno'),
    fx(r'\cos A=\dfrac{\text{cateto adyacente}}{\text{hipotenusa}}', 'Coseno'),
    fx(r'\tan A=\dfrac{\text{cateto opuesto}}{\text{cateto adyacente}}', 'Tangente'),
    fx(r'\cot A=\dfrac{\text{c. adyacente}}{\text{c. opuesto}},\ \ \sec A=\dfrac{\text{hipotenusa}}{\text{c. adyacente}},\ \ \csc A=\dfrac{\text{hipotenusa}}{\text{c. opuesto}}', 'Cotangente, secante y cosecante (recíprocas)'),
    fx(r'c^2=a^2+b^2', 'Teorema de Pitágoras (c = hipotenusa)'),
])
F_ESP = ('Valores exactos', [
    fx(r'\operatorname{sen}30^\circ=\cos60^\circ=\dfrac{1}{2}', 'Triángulo equilátero partido a la mitad'),
    fx(r'\operatorname{sen}60^\circ=\cos30^\circ=\dfrac{\sqrt{3}}{2}', ''),
    fx(r'\tan30^\circ=\dfrac{\sqrt{3}}{3},\quad \tan60^\circ=\sqrt{3}', ''),
    fx(r'\operatorname{sen}45^\circ=\cos45^\circ=\dfrac{\sqrt{2}}{2},\quad\tan45^\circ=1', 'Triángulo rectángulo isósceles'),
])
F_ID = ('Identidades fundamentales', [
    fx(r'\tan A=\dfrac{\operatorname{sen}A}{\cos A},\qquad \cot A=\dfrac{\cos A}{\operatorname{sen}A}', 'De cocientes'),
    fx(r'\operatorname{sen}A=\dfrac{1}{\csc A},\quad \cos A=\dfrac{1}{\sec A},\quad \tan A=\dfrac{1}{\cot A}', 'Recíprocas'),
    fx(r'\operatorname{sen}^2A+\cos^2A=1', 'Pitagórica'),
    fx(r'1+\tan^2A=\sec^2A,\qquad 1+\cot^2A=\csc^2A', 'Pitagóricas (dividir entre cos² A o sen² A)'),
])
F_OBL = ('Triángulos oblicuángulos', [
    fx(r'\dfrac{a}{\operatorname{sen}A}=\dfrac{b}{\operatorname{sen}B}=\dfrac{c}{\operatorname{sen}C}', 'Ley de senos (ALA, AAL, LLA)'),
    fx(r'a^2=b^2+c^2-2bc\cos A', 'Ley de cosenos (LAL, LLL); análogas para b² y c²'),
    fx(r'\cos A=\dfrac{b^2+c^2-a^2}{2bc}', 'Ángulo a partir de tres lados'),
    fx(r'\text{Área}=\tfrac12\,bc\operatorname{sen}A', 'Área con dos lados y el ángulo comprendido'),
    fx(r'\text{Área}=\sqrt{s(s-a)(s-b)(s-c)},\quad s=\tfrac{a+b+c}{2}', 'Fórmula de Herón'),
    fx(r'A+B+C=180^\circ', 'Suma de ángulos interiores'),
])


# =============================================================== UNIDAD 1 · Elementos de trigonometría
def p11():
    b1 = (setdef(r'\text{trigonometría}=\text{trígonon (triángulo)}+\text{métron (medida)}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Origen y sistematización',
                      '<p class="mb-0">La trigonometría nació como herramienta de la <b>astronomía</b>: para predecir posiciones de astros había que resolver triángulos. '
                      'Primero se usaron <b>cuerdas</b> de un círculo (Hiparco, Ptolomeo); después las <b>semicuerdas</b> (el seno) en la India; en el mundo islámico se convirtió en disciplina propia '
                      '(al-Tusi) y en Europa se sistematizó en tratados (Regiomontano, Pitiscus) hasta que Euler la trató con <b>funciones</b>.</p>', TRIG),
              tarjeta('ctx', 'De «jya» a «seno»',
                      '<p class="mb-0">Aryabhata (c. 500) llamó <i>jya</i> a la semicuerda. Los árabes la transcribieron <i>jiba</i>, que se escribió después como <i>jaib</i> («pliegue»); '
                      'al traducir al latín se volvió <i>sinus</i>, de donde viene «seno». «Tangente» se usó por primera vez con Thomas Fincke (1583) y «co-seno» lo propuso Gunter (1620).</p>', TRIG),
              tarjeta('ctx', 'Mujeres en esta historia',
                      '<p class="mb-0"><b>Hipatia de Alejandría</b> (c. 370–415) colaboró con su padre Teón en su comentario al <i>Almagesto</i> de Ptolomeo, la obra que contenía la tabla de cuerdas. '
                      '<b>Wang Zhenyi</b> (1768–1797), astrónoma china, escribió una explicación del teorema de Pitágoras y de la trigonometría. Sus aportes se han visibilizado poco: '
                      'investiga otras mujeres y compártelo con tu grupo.</p>', mt('Hypatia', 'Hypatia of Alexandria') + ' ' + enlace(U['wang'], 'Wang Zhenyi (Wikipedia)') + '.'),
              tarjeta('alerta', 'Mito frecuente', '<p class="mb-0">El nombre «trigonometría» no es antiguo: aparece por primera vez como título del libro de Bartholomäus Pitiscus, <i>Trigonometria</i> (1595).</p>', mt('Pitiscus', 'Bartholomeo Pitiscus')),
          )
          + lab_tl('lab-tl', 'Explora: línea de tiempo de la trigonometría (interactiva)', 'Pulsa cada punto (o usa «Siguiente») para leer qué se hizo y dónde. En rosa, aportaciones de mujeres.'))
    b2 = (setdef(r'\operatorname{sen}A=\dfrac{\color{#EF6C00}{a}}{\color{#880E4F}{c}},\quad \cos A=\dfrac{\color{#2E7D32}{b}}{\color{#880E4F}{c}},\quad \tan A=\dfrac{\color{#EF6C00}{a}}{\color{#2E7D32}{b}}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Nombres de los lados respecto a un ángulo',
                      '<p class="mb-0">En un triángulo rectángulo con ángulo agudo ' + tex('A') + ': la <b>hipotenusa</b> ' + tex(r'\color{#880E4F}{c}') + ' está frente al ángulo recto; '
                      'el <b>cateto opuesto</b> ' + tex(r'\color{#EF6C00}{a}') + ' está frente a ' + tex('A') + ' y el <b>cateto adyacente</b> ' + tex(r'\color{#2E7D32}{b}') + ' forma el ángulo ' + tex('A') + ' junto con la hipotenusa. '
                      'Si cambias de ángulo agudo, opuesto y adyacente se intercambian.</p>', os_('os54', '5.4 «Trigonometría de triángulos rectángulos»')),
              tarjeta('def', 'Las seis razones',
                      tabla(['Razón', 'Definición', 'Recíproca de'], [
                          [tex(r'\operatorname{sen}A'), tex(r'\tfrac{a}{c}'), tex(r'\csc A')], [tex(r'\cos A'), tex(r'\tfrac{b}{c}'), tex(r'\sec A')], [tex(r'\tan A'), tex(r'\tfrac{a}{b}'), tex(r'\cot A')],
                          [tex(r'\cot A'), tex(r'\tfrac{b}{a}'), tex(r'\tan A')], [tex(r'\sec A'), tex(r'\tfrac{c}{b}'), tex(r'\cos A')], [tex(r'\csc A'), tex(r'\tfrac{c}{a}'), tex(r'\operatorname{sen}A')]])),
          )
          + lab_sl('lab-raz', 'Explora: mueve el ángulo y la hipotenusa', 'Triángulo rectángulo con cateto opuesto, cateto adyacente e hipotenusa coloreados y sus razones'))
    b3 = (setdef(r"\triangle ABC\sim\triangle A'B'C'\;\Longrightarrow\;\dfrac{a}{c}=\dfrac{a'}{c'}=\operatorname{sen}A")
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', '¿Por qué no dependen del tamaño?',
                      '<p class="mb-0">Dos triángulos rectángulos con el mismo ángulo agudo ' + tex('A') + ' son <b>semejantes</b> (criterio AA: comparten el ángulo recto y ' + tex('A') + '). '
                      'En triángulos semejantes los lados correspondientes son proporcionales, ' + tex("a'=ka,\\ c'=kc") + ', así que ' + tex(r"\tfrac{a'}{c'}=\tfrac{ka}{kc}=\tfrac{a}{c}") + ': '
                      'la razón depende <b>solo del ángulo</b>. Por eso podemos tabularla y llamarla «seno de A».</p>', os_('os54', '5.4')),
              tarjeta('ctx', 'El seked egipcio', '<p class="mb-0">En el papiro Rhind (problema 56) la inclinación de una pirámide se da con el <i>seked</i>: cuántos palmos se avanza horizontalmente por cada codo de altura. '
                      'Es una razón entre catetos que no depende del tamaño de la pirámide.</p>', enlace(U['seked'], 'Seked (Wikipedia)') + '.'),
          )
          + lab_sl('lab-sem', 'Explora: triángulos semejantes, mismas razones (animación)', 'Tres triángulos rectángulos semejantes que crecen y sus razones', botones=[('play', '⏵ Escalar el triángulo'), ('reset', 'Reiniciar', 1)])
          + ejemplo('ej-raz', 'Ejemplo interactivo: calcula las seis razones e investiga si cambian',
                    '<b>Propuesta inicial:</b> catetos <span class="c-par">a = 3</span> (opuesto a A) y <span class="c-par">b = 4</span>, con factor de escala ' + tex('k=2') + '. Escribe tus catetos (enteros o decimales) y otro factor.',
                    [campo('a', 'Cateto opuesto a', '3', ancho='8rem'), campo('b', 'Cateto adyacente b', '4', ancho='8rem'), campo('k', 'Factor de escala k', '2', ancho='8rem')],
                    svg('Triángulo original y triángulo escalado', '0 0 640 260'),
                    ch=[('5 y 12, k = 3', {'a': '5', 'b': '12', 'k': '3'}), ('1 y 1, k = 4', {'a': '1', 'b': '1', 'k': '4'}), ('8 y 15, k = 0.5', {'a': '8', 'b': '15', 'k': '0.5'})], boton='Calcular'))
    cuerpo = (leccion('a1', '1. Historia', C1, '1', b1, apr=1, small='Del astrónomo que tabulaba cuerdas a las funciones', codigo='MAT3-U1-A01')
              + leccion('a2', '2. Razones', C2, '2', b2, apr=2, small='Opuesto, adyacente e hipotenusa', codigo='MAT3-U1-A02')
              + leccion('a3', '3. Invariancia', C3, '3', b3, apr=3, small='Triángulos semejantes, mismas razones', codigo='MAT3-U1-A03')
              + ejercicios() + fuentes([PROG, TRIG, mt('Hipparchus', 'Hipparchus of Rhodes'), mt('Ptolemy', 'Claudius Ptolemy'), mt('Aryabhata_I', 'Aryabhata I'), mt('Al-Tusi_Nasir', 'Nasir al-Din al-Tusi'),
                                        mt('Regiomontanus', 'Johann Müller Regiomontanus'), mt('Pitiscus', 'Bartholomeo Pitiscus'), mt('Hypatia', 'Hypatia of Alexandria'), enlace(U['wang'], 'Wang Zhenyi (astronomer)') + ' (Wikipedia).',
                                        enlace(U['seked'], 'Seked') + ' (Wikipedia).', os_('os54', '5.4 «Trigonometría de triángulos rectángulos»'), PLANTILLA]))
    return pag(1, 1, 'bosquejo-historico-de-la-trigonometria', '1.1 Bosquejo histórico de la trigonometría', 'sen A = a / c', 'seno de A igual a cateto opuesto entre hipotenusa', cuerpo, [F_RAZ])


def p12():
    b = (setdef(r'\operatorname{sen}30^\circ=\tfrac12,\quad \cos45^\circ=\tfrac{\sqrt2}{2},\quad \tan60^\circ=\sqrt3')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', '30° y 60°: el triángulo equilátero',
                     '<p class="mb-0">Un equilátero de lado 2 tiene ángulos de 60°. Su altura lo parte en dos triángulos rectángulos con ángulos 30°, 60° y 90°, hipotenusa 2, cateto menor 1 y, por Pitágoras, altura ' + tex(r'\sqrt{2^2-1^2}=\sqrt3') + '. '
                     'De ahí ' + tex(r'\operatorname{sen}30^\circ=\tfrac12') + ', ' + tex(r'\cos30^\circ=\tfrac{\sqrt3}{2}') + ', ' + tex(r'\tan30^\circ=\tfrac{1}{\sqrt3}=\tfrac{\sqrt3}{3}') + '.</p>', os_('os54', '5.4')),
             tarjeta('def', '45°: el rectángulo isósceles',
                     '<p class="mb-0">La diagonal de un cuadrado de lado 1 forma un triángulo con catetos 1 y 1, ángulos de 45° e hipotenusa ' + tex(r'\sqrt2') + '. Así ' + tex(r'\operatorname{sen}45^\circ=\cos45^\circ=\tfrac{1}{\sqrt2}=\tfrac{\sqrt2}{2}') + ' y ' + tex(r'\tan45^\circ=1') + '.</p>'),
             tarjeta('alerta', 'La calculadora y sus modos',
                     '<p class="mb-0">' + tex(r'\operatorname{sen}30') + ' da 0.5 solo en modo <b>DEG</b> (grados). En <b>RAD</b> (radianes; ' + tex(r'180^\circ=\pi\text{ rad}') + ') da ' + tex(r'\operatorname{sen}(30\text{ rad})\approx-0.988') + ' y en <b>GRAD</b> (gradianes; ' + tex(r'90^\circ=100^g') + ') da ' + tex(r'\operatorname{sen}(30^g)=\operatorname{sen}27^\circ\approx0.454') + '. Revisa siempre el indicador D, R o G.</p>', os_('os51', '5.1 «Ángulos»')),
         )
         + st('Tabla de valores exactos')
         + tabla(['Ángulo', 'sen', 'cos', 'tan', 'cot', 'sec', 'csc'], [
             [tex('30^\\circ'), tex(r'\tfrac12'), tex(r'\tfrac{\sqrt3}{2}'), tex(r'\tfrac{\sqrt3}{3}'), tex(r'\sqrt3'), tex(r'\tfrac{2\sqrt3}{3}'), tex('2')],
             [tex('45^\\circ'), tex(r'\tfrac{\sqrt2}{2}'), tex(r'\tfrac{\sqrt2}{2}'), tex('1'), tex('1'), tex(r'\sqrt2'), tex(r'\sqrt2')],
             [tex('60^\\circ'), tex(r'\tfrac{\sqrt3}{2}'), tex(r'\tfrac12'), tex(r'\sqrt3'), tex(r'\tfrac{\sqrt3}{3}'), tex('2'), tex(r'\tfrac{2\sqrt3}{3}')]])
         + lab_sl('lab-esp', 'Explora: de dónde salen los valores (animación)', 'Triángulo equilátero partido por su altura y cuadrado partido por su diagonal',
                  botones=[('eq', '⏵ Equilátero → 30° y 60°'), ('cu', '⏵ Cuadrado → 45°', 1)])
         + ejemplo('ej-esp', 'Ejemplo interactivo: resuelve un triángulo especial sin calculadora',
                   '<b>Propuesta inicial:</b> en un triángulo rectángulo con ángulo de <span class="c-par">30°</span> la hipotenusa mide <span class="c-par">10</span>. Obtén los catetos con valores exactos.',
                   [campo('ang', 'Ángulo agudo', [('30', '30°'), ('45', '45°'), ('60', '60°')], 'select', ancho='8rem'),
                    campo('lado', 'Lado conocido', [('hip', 'Hipotenusa'), ('op', 'Cateto opuesto'), ('ady', 'Cateto adyacente')], 'select', ancho='12rem'), campo('v', 'Medida', '10', ancho='7rem')],
                   svg('Triángulo especial con sus lados', '0 0 640 260'),
                   ch=[('45°, cateto 6', {'ang': '45', 'lado': 'op', 'v': '6'}), ('60°, adyacente 4', {'ang': '60', 'lado': 'ady', 'v': '4'}), ('30°, opuesto 5', {'ang': '30', 'lado': 'op', 'v': '5'})], boton='Resolver')
         + ejemplo('ej-modo', 'Ejemplo interactivo: el mismo número en DEG, RAD y GRAD',
                   '<b>Propuesta inicial:</b> el número 30. Observa qué ángulo representa y cuánto vale su seno en cada modo de la calculadora.',
                   [campo('n', 'Número', '30', ancho='8rem'), campo('fn', 'Función', [('sen', 'sen'), ('cos', 'cos'), ('tan', 'tan')], 'select', ancho='8rem')],
                   ch=[('45', {'n': '45', 'fn': 'tan'}), ('60', {'n': '60', 'fn': 'cos'}), ('π/6 ≈ 0.5236', {'n': '0.5235987756', 'fn': 'sen'})], boton='Comparar'))
    cuerpo = leccion('a4', '4. Ángulos especiales', C1, '4', b, apr=4, small='Valores exactos de 30°, 45° y 60°', codigo='MAT3-U1-A04') + ejercicios() + fuentes(
        [PROG, os_('os54', '5.4 «Trigonometría de triángulos rectángulos»'), os_('os51', '5.1 «Ángulos»'), TRIG, PLANTILLA])
    return pag(1, 2, 'solucion-de-triangulos-rectangulos-especiales', '1.2 Solución de triángulos rectángulos especiales', 'sen 30° = 1/2', 'seno de 30 grados igual a un medio', cuerpo,
               [F_ESP, ('Conversión de ángulos', [fx(r'180^\circ=\pi\ \text{rad}=200^g', 'Grados, radianes y gradianes'), fx(r'\theta_{\text{rad}}=\theta^\circ\cdot\dfrac{\pi}{180}', 'De grados a radianes'), fx(r'\theta^g=\theta^\circ\cdot\dfrac{10}{9}', 'De grados a gradianes')]), F_RAZ])


def p13():
    b = (setdef(r'h=d\tan\alpha\qquad d=\dfrac{h}{\tan\beta}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Ángulo de elevación y de depresión',
                     '<p class="mb-0">Ambos se miden desde la <b>horizontal</b> del observador: de <b>elevación</b> si se mira hacia arriba, de <b>depresión</b> si se mira hacia abajo. '
                     'Como la horizontal del observador y la del objeto son paralelas, el ángulo de depresión desde A hacia B es igual al de elevación desde B hacia A (alternos internos).</p>', os_('os54', '5.4')),
             tarjeta('def', 'Distancias inaccesibles',
                     '<p class="mb-0">Si no puedes llegar al pie de un objeto, mide su ángulo de elevación desde dos puntos alineados separados ' + tex('d') + ': ' + tex(r'h=\dfrac{d}{\cot\alpha-\cot\beta}') + ' (' + tex(r'\alpha<\beta') + ', ' + tex(r'\beta') + ' el más cercano).</p>'),
             tarjeta('def', 'Área de un polígono regular', '<p class="mb-0">Un polígono regular de ' + tex('n') + ' lados de longitud ' + tex('L') + ' se divide en ' + tex('n') + ' triángulos isósceles; el ángulo central mide ' + tex(r'\tfrac{360^\circ}{n}') + ', y la apotema es ' + tex(r'ap=\dfrac{L}{2\tan(180^\circ/n)}') + '. Área ' + tex(r'=\tfrac{P\cdot ap}{2}') + '.</p>'),
             tarjeta('ctx', 'Medir la Tierra sin salir de Egipto',
                     '<p class="mb-0">Eratóstenes (siglo III a. C.) supo que al mediodía del solsticio el Sol no hacía sombra en Siena, mientras que en Alejandría, unos 5000 estadios al norte, los rayos formaban un ángulo de 1/50 de circunferencia (7.2°). '
                     'Como los rayos son paralelos, ese es también el ángulo central: la circunferencia de la Tierra es ' + tex(r'50\times5000=250\,000') + ' estadios.</p>', mt('Eratosthenes', 'Eratosthenes of Cyrene') + ' ' + enlace(U['aps'], 'APS News (2006)') + '.'),
         )
         + lab_sl('lab-elev', 'Explora: elevación y depresión (animación)', 'Observador, edificio y línea de visión con su ángulo', botones=[('elev', '⏵ Elevación'), ('dep', '⏵ Depresión', 1)])
         + lab_sl('lab-erat', 'Explora: el experimento de Eratóstenes', 'Tierra con Siena y Alejandría, rayos de Sol paralelos y ángulo central', vb='0 0 640 320',
                  intro='Mueve el ángulo medido en Alejandría y la distancia entre las ciudades; observa cómo cambia la circunferencia calculada (Eratóstenes usó 7.2° y 5000 estadios).')
         + ejemplo('ej-apl', 'Ejemplo interactivo: problemas con triángulos rectángulos',
                   '<b>Propuesta inicial:</b> desde <span class="c-par">40</span> m de la base de la Torre de Rectoría se observa la parte más alta con un ángulo de elevación de <span class="c-par">35°</span>. ¿Qué altura tiene (sin contar la estatura del observador)? Elige otro tipo de problema o cambia datos.',
                   [campo('tipo', 'Problema', [('elev', 'Elevación: distancia p, ángulo q → altura'), ('dep', 'Depresión: altura p, ángulo q → distancia horizontal'), ('inac', 'Inaccesible: ángulos q y r desde dos puntos a p m'),
                                               ('pol', 'Polígono regular: p lados de longitud q → área'), ('fza', 'Fuerza de p N a q° → componentes'), ('somb', 'Sombra: objeto de p m y sombra de q m → ángulo del Sol')], 'select', ancho='24rem'),
                    campo('p', 'p', '40', ancho='6rem'), campo('q', 'q', '35', ancho='6rem'), campo('r', 'r (solo inaccesible)', '0', ancho='9rem')],
                   svg('Esquema del problema', '0 0 640 280'),
                   ch=[('Faro 60 m, depresión 12°', {'tipo': 'dep', 'p': '60', 'q': '12', 'r': '0'}), ('Cerro: 25° y 40° a 200 m', {'tipo': 'inac', 'p': '200', 'q': '25', 'r': '40'}), ('Hexágono de 6 cm', {'tipo': 'pol', 'p': '6', 'q': '6', 'r': '0'}), ('500 N a 30°', {'tipo': 'fza', 'p': '500', 'q': '30', 'r': '0'})], boton='Resolver'))
    cuerpo = leccion('a5', '5. Aplicaciones', C1, '5', b, apr=5, small='Elevación, depresión, distancias inaccesibles y áreas', codigo='MAT3-U1-A05') + ejercicios() + fuentes(
        [PROG, os_('os54', '5.4 «Trigonometría de triángulos rectángulos»'), mt('Eratosthenes', 'Eratosthenes of Cyrene'), enlace(U['aps'], '«June, ca. 240 B.C.: Eratosthenes Measures the Earth»') + ', <i>APS News</i> 15(6), 2006.',
         mt('Aristarchus', 'Aristarchus of Samos'), POLYA, PLANTILLA])
    return pag(1, 3, 'solucion-de-problemas-de-aplicacion', '1.3 Solución de problemas de aplicación', 'h = d · tan α', 'h igual a d por tangente de alfa', cuerpo,
               [('Triángulo rectángulo', [fx(r'\text{opuesto}=\text{hip}\cdot\operatorname{sen}A,\quad \text{adyacente}=\text{hip}\cdot\cos A', 'Catetos a partir de la hipotenusa'), fx(r'\text{opuesto}=\text{adyacente}\cdot\tan A', 'Altura con distancia y ángulo de elevación'),
                                         fx(r'A=\tan^{-1}\!\left(\dfrac{\text{opuesto}}{\text{adyacente}}\right)', 'Ángulo a partir de dos catetos')]),
                ('Aplicaciones', [fx(r'h=\dfrac{d}{\cot\alpha-\cot\beta}', 'Altura inaccesible con dos observaciones'), fx(r'ap=\dfrac{L}{2\tan(180^\circ/n)},\quad \text{Área}=\dfrac{P\cdot ap}{2}', 'Polígono regular'),
                                  fx(r'F_x=F\cos\theta,\quad F_y=F\operatorname{sen}\theta', 'Componentes de una fuerza'), fx(r'\dfrac{\text{arco}}{\text{circunferencia}}=\dfrac{\theta}{360^\circ}', 'Eratóstenes: arco y ángulo central')]), F_RAZ])


def p14():
    b = (setdef(r'\operatorname{sen}^2A+\cos^2A=1')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Identidad ≠ ecuación', '<p class="mb-0">Una <b>identidad</b> es una igualdad que se cumple para <b>todos</b> los valores del ángulo en los que ambos lados están definidos (' + tex(r'\tan A') + ' no existe si ' + tex(r'\cos A=0') + '). Una ecuación solo se cumple para algunos.</p>', os_('os71', '7.1 «Resolver ecuaciones trigonométricas con identidades»')),
             tarjeta('def', 'Deducción en el triángulo', '<p class="mb-0">Con ' + tex(r'\operatorname{sen}A=\tfrac ac,\ \cos A=\tfrac bc') + ': <br>' + tex(r'\dfrac{\operatorname{sen}A}{\cos A}=\dfrac{a/c}{b/c}=\dfrac ab=\tan A') + ' (cociente) y, por Pitágoras ' + tex('a^2+b^2=c^2') + ', '
                     + tex(r'\operatorname{sen}^2A+\cos^2A=\dfrac{a^2+b^2}{c^2}=1') + '. Al dividir esta entre ' + tex(r'\cos^2A') + ' o ' + tex(r'\operatorname{sen}^2A') + ' salen las otras dos pitagóricas.</p>'),
             tarjeta('def', 'Estrategia para demostrar', '<ol class="mb-0"><li>Trabaja <b>un solo lado</b> (el más complicado) hasta llegar al otro.</li><li>Escribe todo en senos y cosenos.</li><li>Suma fracciones, factoriza y usa ' + tex(r'\operatorname{sen}^2+\cos^2=1') + '.</li><li>No «pases» términos de un lado a otro: eso supone lo que quieres probar.</li></ol>', os_('os71', '7.1')),
             tarjeta('alerta', 'Notación', '<p class="mb-0">' + tex(r'\operatorname{sen}^2A') + ' significa ' + tex(r'(\operatorname{sen}A)^2') + ', no ' + tex(r'\operatorname{sen}(A^2)') + '. Y ' + tex(r'\operatorname{sen}(A+B)\neq\operatorname{sen}A+\operatorname{sen}B') + '.</p>'),
         )
         + lab_sl('lab-circ', 'Explora: el círculo unitario y la identidad pitagórica (animación)', 'Círculo de radio 1 con segmentos seno, coseno y tangente', botones=[('play', '⏵ Dar la vuelta')])
         + ejemplo('ej-ded', 'Ejemplo interactivo: deduce las identidades fundamentales paso a paso',
                   '<b>Propuesta inicial:</b> la identidad ' + tex(r'1+\tan^2A=\sec^2A') + '. Elige otra para ver su deducción y comprobarla con el ángulo que quieras.',
                   [campo('id', 'Identidad', [('p2', '1 + tan² A = sec² A'), ('p1', 'sen² A + cos² A = 1'), ('p3', '1 + cot² A = csc² A'), ('q1', 'tan A = sen A / cos A'), ('q2', 'cot A = cos A / sen A'), ('r1', 'sen A = 1 / csc A'), ('r2', 'cos A = 1 / sec A'), ('r3', 'tan A = 1 / cot A')], 'select', ancho='16rem'),
                    campo('A', 'Ángulo A (°) para comprobar', '35', ancho='12rem')], boton='Deducir')
         + ejemplo('ej-equiv', 'Ejemplo interactivo: muestra que dos expresiones son equivalentes',
                   '<b>Propuesta inicial:</b> ' + tex(r'\sec A-\cos A=\operatorname{sen}A\tan A') + '. Elige otra y un ángulo: verás la demostración y una comprobación numérica.',
                   [campo('id', 'Expresión', [('e1', 'sec A − cos A = sen A · tan A'), ('e2', '(1 − cos² A) · csc² A = 1'), ('e3', 'tan A + cot A = sec A · csc A'), ('e4', 'cos A · tan A = sen A'),
                                              ('e5', '(sen A + cos A)² = 1 + 2 sen A cos A'), ('e6', 'sec² A − tan² A = 1'), ('e7', 'sen A / (1 − cos A) = (1 + cos A) / sen A')], 'select', ancho='20rem'),
                    campo('A', 'Ángulo A (°)', '50', ancho='9rem')], boton='Demostrar'))
    cuerpo = leccion('a6', '6. Identidades', C1, '6', b, apr=6, small='Cocientes, recíprocas y pitagóricas', codigo='MAT3-U1-A06') + ejercicios() + fuentes(
        [PROG, os_('os71', '7.1 «Resolver ecuaciones trigonométricas con identidades»'), os_('os54', '5.4'), TRIG, PLANTILLA])
    return pag(1, 4, 'identidades-trigonometricas-fundamentales', '1.4 Identidades trigonométricas fundamentales', 'sen² A + cos² A = 1', 'seno cuadrado de A más coseno cuadrado de A igual a 1', cuerpo, [F_ID, F_RAZ])


def p15():
    b7 = (setdef(r'\dfrac{a}{\operatorname{sen}A}=\dfrac{b}{\operatorname{sen}B}=\dfrac{c}{\operatorname{sen}C}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Deducción con la altura', '<p class="mb-0">Traza la altura ' + tex('h') + ' desde ' + tex('C') + '. En los dos triángulos rectángulos que se forman: ' + tex(r'h=b\operatorname{sen}A') + ' y ' + tex(r'h=a\operatorname{sen}B') + '. Igualando, ' + tex(r'b\operatorname{sen}A=a\operatorname{sen}B') + ', es decir ' + tex(r'\tfrac{a}{\operatorname{sen}A}=\tfrac{b}{\operatorname{sen}B}') + '. Con la altura desde ' + tex('A') + ' se incluye ' + tex('c') + '. (Si un ángulo es obtuso, se usa ' + tex(r'\operatorname{sen}(180^\circ-B)=\operatorname{sen}B') + '.)</p>', os_('os81', '8.1 «Triángulos no rectángulos: ley de senos»')),
              tarjeta('alerta', 'Caso ambiguo (LLA)', '<p class="mb-0">Si conoces dos lados y un ángulo <b>no comprendido</b>, puede haber 0, 1 o 2 triángulos: ' + tex(r'\operatorname{sen}B=\tfrac{b\operatorname{sen}A}{a}') + ' tiene dos soluciones ' + tex('B') + ' y ' + tex(r'180^\circ-B') + ' si ambas dejan espacio para ' + tex('C') + '.</p>', os_('os81', '8.1')),
          )
          + lab_sl('lab-senos', 'Explora: la razón lado/seno es la misma en los tres pares', 'Triángulo oblicuángulo con su altura y circunferencia circunscrita', intro='Mueve los ángulos A y B (y el lado c). Las tres razones coinciden y valen el diámetro de la circunferencia circunscrita, 2R.'))
    b8 = (setdef(r'c^2=a^2+b^2-2ab\cos C')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Deducción', '<p class="mb-0">Coloca ' + tex('C') + ' en el origen y ' + tex('B') + ' en ' + tex('(a,0)') + '; entonces ' + tex(r'A=(b\cos C,\ b\operatorname{sen}C)') + '. Por la distancia entre dos puntos: '
                      + tex(r'c^2=(b\cos C-a)^2+(b\operatorname{sen}C)^2=b^2(\cos^2C+\operatorname{sen}^2C)-2ab\cos C+a^2') + ', y como ' + tex(r'\cos^2C+\operatorname{sen}^2C=1') + ', queda la ley de cosenos.</p>', os_('os82', '8.2 «Triángulos no rectángulos: ley de cosenos»')),
              tarjeta('ctx', 'Pitágoras generalizado', '<p class="mb-0">Si ' + tex(r'C=90^\circ') + ', ' + tex(r'\cos C=0') + ' y vuelve ' + tex('c^2=a^2+b^2') + '. Si ' + tex('C') + ' es obtuso, ' + tex(r'\cos C<0') + ' y ' + tex('c^2') + ' es <b>mayor</b> que ' + tex('a^2+b^2') + '; si es agudo, menor.</p>'),
          )
          + lab_sl('lab-cosenos', 'Explora: el término de corrección −2ab cos C', 'Triángulo con lados a y b y ángulo C variable; barras con c cuadrada'))
    b9 = (setdef(r'\text{LLL, LAL}\to\text{cosenos}\qquad \text{ALA, AAL, LLA}\to\text{senos}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', '¿Qué ley uso?', tabla(['Datos', 'Primero', 'Después'], [['LLL (tres lados)', 'Cosenos para un ángulo', 'Cosenos o senos'], ['LAL (dos lados y el ángulo entre ellos)', 'Cosenos para el tercer lado', 'Cosenos para otro ángulo'],
                                                                              ['ALA / AAL (dos ángulos y un lado)', tex('C=180^\\circ-A-B'), 'Senos'], ['LLA (caso ambiguo)', 'Senos (revisa 0, 1 o 2 soluciones)', 'Senos']])),
              tarjeta('ctx', 'Triangulación de terrenos', '<p class="mb-0">Un terreno de contorno poligonal se divide en triángulos con diagonales; se resuelve cada uno y se suman sus áreas con ' + tex(r'\tfrac12ab\operatorname{sen}C') + ' o con Herón.</p>', POLYA),
          )
          + ejemplo('ej-obl', 'Ejemplo interactivo: resuelve cualquier triángulo',
                    '<b>Propuesta inicial (LAL):</b> dos lados de un terreno miden <span class="c-par">b = 120</span> m y <span class="c-par">c = 85</span> m y forman un ángulo <span class="c-par">A = 64°</span>. Calcula el tercer lado, los ángulos y el área. Elige otro caso y escribe sus tres datos.',
                    [campo('caso', 'Caso', [('LAL', 'LAL: b, c y A'), ('LLL', 'LLL: a, b y c'), ('ALA', 'ALA: A, B y c'), ('AAL', 'AAL: A, B y a'), ('LLA', 'LLA: a, b y A (ambiguo)')], 'select', ancho='14rem'),
                     campo('p', 'Dato 1', '120', ancho='6rem'), campo('q', 'Dato 2', '85', ancho='6rem'), campo('r', 'Dato 3', '64', ancho='6rem')],
                    svg('Triángulo resuelto con sus medidas', '0 0 640 300'),
                    ch=[('LLL 7, 8, 13', {'caso': 'LLL', 'p': '7', 'q': '8', 'r': '13'}), ('Río: ALA 52°, 71°, 300 m', {'caso': 'ALA', 'p': '52', 'q': '71', 'r': '300'}), ('LLA dos soluciones', {'caso': 'LLA', 'p': '8', 'q': '10', 'r': '40'}), ('LLA sin solución', {'caso': 'LLA', 'p': '4', 'q': '10', 'r': '30'})], boton='Resolver'))
    cuerpo = (leccion('a7', '7. Ley de senos', C1, '7', b7, apr=7, small='a / sen A = b / sen B = c / sen C', codigo='MAT3-U1-A07')
              + leccion('a8', '8. Ley de cosenos', C2, '8', b8, apr=8, small='c² = a² + b² − 2ab cos C', codigo='MAT3-U1-A08')
              + leccion('a9', '9. Resolver', C3, '9', b9, apr=9, small='Distancias inaccesibles y áreas por triangulación', codigo='MAT3-U1-A09')
              + ejercicios() + fuentes([PROG, os_('os81', '8.1 «Triángulos no rectángulos: ley de senos»'), os_('os82', '8.2 «Triángulos no rectángulos: ley de cosenos»'), mt('Heron', 'Heron of Alexandria'), POLYA, PLANTILLA]))
    return pag(1, 5, 'resolucion-de-triangulos-oblicuangulos', '1.5 Resolución de triángulos oblicuángulos', 'a / sen A = b / sen B', 'a entre seno de A igual a b entre seno de B', cuerpo, [F_OBL])


PAGINAS = [p11, p12, p13, p14, p15]

# @@UNIDADES@@

if __name__ == '__main__':
    import sys
    sel = sys.argv[1:]
    for f in PAGINAS:
        if not sel or f.__name__ in sel:
            print('✔', f())
