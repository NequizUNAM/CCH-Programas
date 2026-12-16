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
    return pag(1, 1, 'bosquejo-historico-de-la-trigonometria', '1.1 Bosquejo histórico de la trigonometría', tex(r'\operatorname{sen}A=\dfrac{a}{c}'), 'seno de A igual a cateto opuesto entre hipotenusa', cuerpo, [F_RAZ])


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
    return pag(1, 5, 'resolucion-de-triangulos-oblicuangulos', '1.5 Resolución de triángulos oblicuángulos', tex(r'\dfrac{a}{\operatorname{sen}A}=\dfrac{b}{\operatorname{sen}B}'), 'a entre seno de A igual a b entre seno de B', cuerpo, [F_OBL])


PAGINAS = [p11, p12, p13, p14, p15]

# =============================================================== UNIDAD 2 · Elementos básicos de geometría analítica
F_DIST = ('Distancia y segmentos', [
    fx(r'd(P_1,P_2)=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}', 'Distancia entre dos puntos'),
    fx(r'd=|x_2-x_1|\ \ (\text{horizontal}),\qquad d=|y_2-y_1|\ \ (\text{vertical})', 'Segmentos paralelos a los ejes'),
])
F_PEND = ('Pendiente e inclinación', [
    fx(r'm=\dfrac{y_2-y_1}{x_2-x_1},\quad x_1\neq x_2', 'Pendiente de un segmento'),
    fx(r'm=\tan\alpha,\qquad 0^\circ\le\alpha<180^\circ', 'Pendiente y ángulo de inclinación'),
    fx(r'\alpha=\tan^{-1}m\ \ (m\ge0),\qquad \alpha=180^\circ+\tan^{-1}m\ \ (m<0)', 'Ángulo a partir de la pendiente'),
])
F_RAZON = ('Punto que divide un segmento', [
    fx(r'r=\dfrac{\overline{P_1P}}{\overline{PP_2}}', 'Razón (positiva: punto interior; negativa: exterior)'),
    fx(r'x=\dfrac{x_1+r\,x_2}{1+r},\qquad y=\dfrac{y_1+r\,y_2}{1+r},\quad r\neq-1', 'Coordenadas del punto P'),
    fx(r'x_m=\dfrac{x_1+x_2}{2},\qquad y_m=\dfrac{y_1+y_2}{2}', 'Punto medio (r = 1)'),
    fx(r'x_2=\dfrac{(1+r)\,x-x_1}{r},\qquad y_2=\dfrac{(1+r)\,y-y_1}{r}', 'Extremo a partir de P y la razón'),
])


def p21():
    b1 = (setdef(r'P(\color{#1565C0}{x},\ \color{#2E7D32}{y})')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Sistema de coordenadas rectangulares', '<p class="mb-0">Dos rectas numéricas perpendiculares, el eje ' + tex(r'\color{#1565C0}{x}') + ' (horizontal) y el eje ' + tex(r'\color{#2E7D32}{y}') + ' (vertical), se cortan en el <b>origen</b> ' + tex('O(0,0)') + ' y dividen el plano en cuatro <b>cuadrantes</b> (I a IV, en sentido contrario a las manecillas del reloj). A cada punto le corresponde un único <b>par ordenado</b> ' + tex('(x,y)') + ' y a cada par, un único punto.</p>', lt('lt21', 'OpenStax, <i>Álgebra y Trigonometría</i>, 2.1 «Los sistemas de coordenadas rectangulares y gráficas»')),
              tarjeta('alerta', 'El orden importa', '<p class="mb-0">' + tex('(3,-2)') + ' y ' + tex('(-2,3)') + ' son puntos distintos: primero se escribe la abscisa (horizontal) y después la ordenada (vertical).</p>'),
              tarjeta('ctx', 'Antes de Descartes', '<p class="mb-0">Los mapas con latitud y longitud o un tablero de «batalla naval» ya usan dos números para localizar un lugar. La geometría analítica de Fermat y Descartes (siglo XVII) convirtió esa idea en el puente entre álgebra y geometría.</p>', mt('Descartes', 'René Descartes')),
          )
          + lab_sl('lab-pto', 'Explora: arrastra el punto (o pulsa «Ir al punto»)', 'Plano cartesiano con un punto arrastrable, sus proyecciones sobre los ejes y su cuadrante', vb='0 0 640 380', botones=[('ir', '⏵ Ir al punto'), ('azar', '↻ Punto al azar', 1)])
          + ejemplo('ej-conj', 'Ejemplo interactivo: ubica todos los puntos que cumplen una condición',
                    '<b>Propuesta inicial:</b> los puntos cuya <span class="c-par">abscisa es el doble de su ordenada</span>, con ordenadas de −3 a 3. Elige otra condición o cambia el intervalo.',
                    [campo('regla', 'Condición', [('doble', 'La abscisa es el doble de la ordenada (x = 2y)'), ('cuad', 'La ordenada es el cuadrado de la abscisa (y = x²)'), ('suma', 'La suma de coordenadas es 4 (x + y = 4)'), ('igual', 'Abscisa y ordenada iguales (y = x)')], 'select', ancho='24rem'),
                     campo('a', 'Desde', '-3', ancho='6rem'), campo('b', 'Hasta', '3', ancho='6rem')],
                    svg('Puntos que cumplen la condición en el plano', '0 0 640 360'), ch=[('y = x², de −3 a 3', {'regla': 'cuad', 'a': '-3', 'b': '3'}), ('x + y = 4, de −2 a 6', {'regla': 'suma', 'a': '-2', 'b': '6'})], boton='Ubicar'))
    b2 = (setdef(r'x=\pm\,\text{distancia al eje }y,\qquad y=\pm\,\text{distancia al eje }x')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Distancias dirigidas', '<p class="mb-0">La <b>abscisa</b> es la distancia dirigida del eje ' + tex('y') + ' al punto: positiva si el punto está a la derecha, negativa si está a la izquierda. La <b>ordenada</b> es la distancia dirigida del eje ' + tex('x') + ' al punto: positiva arriba, negativa abajo. El signo dice <b>hacia dónde</b>; el valor absoluto, <b>cuánto</b>.</p>', lt('lt21', 'OpenStax, <i>Álgebra y Trigonometría</i>, 2.1')),
              tarjeta('def', 'Signos por cuadrante', tabla(['Cuadrante', 'Abscisa', 'Ordenada'], [['I', '+', '+'], ['II', '−', '+'], ['III', '−', '−'], ['IV', '+', '−']])),
          )
          + explora('lab-naval', 'Juega: batalla naval en el plano', '<p>Hay un barco escondido en un punto con coordenadas enteras entre −6 y 6. Escribe tu disparo; la pista dice la distancia dirigida que falta en cada eje.</p>'
                    '<form class="lab-form" novalidate>' + campo('x', 'Abscisa', '', ancho='7rem', fid='nv-x') + campo('y', 'Ordenada', '', ancho='7rem', fid='nv-y') + '<button type="submit" class="btn-lab">Disparar</button><button type="button" class="btn-lab btn-lab--sec" data-accion="nuevo">Nuevo barco</button></form>'
                    + svg('Tablero de batalla naval con los disparos', '0 0 640 360') + '<div class="mx-resumen" aria-live="polite"></div>'))
    cuerpo = (leccion('a1', '1. Ubicar puntos', C1, '1', b1, apr=1, small='Del par ordenado al punto y del punto al par', codigo='MAT3-U2-A01')
              + leccion('a2', '2. Distancias dirigidas', C2, '2', b2, apr=2, small='El signo indica el sentido', codigo='MAT3-U2-A02')
              + ejercicios() + fuentes([PROG, lt('lt21', 'OpenStax, <i>Álgebra y Trigonometría</i>, 2.1 «Los sistemas de coordenadas rectangulares y gráficas»'), mt('Descartes', 'René Descartes'), mt('Fermat', 'Pierre de Fermat'), PLANTILLA]))
    return pag(2, 1, 'representacion-de-puntos-en-el-plano-cartesiano', '2.1 Representación de puntos en el plano cartesiano', 'P(x, y)', 'Punto P de coordenadas x, y', cuerpo)


def p22():
    b = (setdef(r'\overline{P_1P_2}:\ \ \{P_1,\,P_2\}\quad\text{o}\quad\{P_1,\ L,\ \alpha\}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Dos maneras de determinar un segmento', '<ol class="mb-0"><li><b>Sus puntos extremos</b> ' + tex('P_1') + ' y ' + tex('P_2') + '.</li><li><b>Un extremo, la longitud y el ángulo de inclinación.</b> Se considera <b>punto inicial</b> el extremo de <b>menor ordenada</b>; el ángulo se mide desde la horizontal hacia la derecha, en sentido contrario a las manecillas del reloj (' + tex(r'0^\circ\le\alpha<180^\circ') + ').</li></ol>', 'Programa de Estudio de Matemáticas III (2024), Unidad 2, temática literal.'),
             tarjeta('alerta', '¿Por qué hacen falta todos los datos?', '<p class="mb-0">Con solo el punto inicial y la longitud hay infinitos segmentos (todos los radios de una circunferencia). Con el punto y el ángulo, infinitos segmentos sobre el mismo rayo. Los tres datos juntos son <b>necesarios y suficientes</b>.</p>'),
             tarjeta('ctx', 'Actividad sugerida', '<p class="mb-0">Describe un segmento a un compañero o compañera (sin mostrarlo) y verifica si lo traza igual con regla y transportador.</p>'),
         )
         + lab_sl('lab-seg', 'Explora: traza con regla y transportador (animación)', 'Segmento construido desde su punto inicial con un transportador y una regla', vb='0 0 640 360', botones=[('trazar', '⏵ Trazar con transportador'), ('ext', 'Ver con los extremos', 1)],
                  intro='Mueve el punto inicial, la longitud y el ángulo. «Trazar» anima la construcción: transportador, rayo y medida.')
         + ejemplo('ej-dicta', 'Ejemplo interactivo: «dicta» tu segmento',
                   '<b>Propuesta inicial:</b> extremos ' + tex('(5,4)') + ' y ' + tex('(1,1)') + '. Escribe dos extremos: los pasos identifican el punto inicial y la longitud y el ángulo que debes dictar.',
                   [campo('x1', 'x₁', '5', ancho='5rem'), campo('y1', 'y₁', '4', ancho='5rem'), campo('x2', 'x₂', '1', ancho='5rem'), campo('y2', 'y₂', '1', ancho='5rem')],
                   svg('Segmento con su punto inicial, longitud y ángulo', '0 0 640 340'),
                   ch=[('(−2, 5) y (4, −1)', {'x1': '-2', 'y1': '5', 'x2': '4', 'y2': '-1'}), ('(0, 3) y (6, 3)', {'x1': '0', 'y1': '3', 'x2': '6', 'y2': '3'}), ('(2, −3) y (2, 4)', {'x1': '2', 'y1': '-3', 'x2': '2', 'y2': '4'})], boton='Describir'))
    cuerpo = leccion('a3', '3. Determinar un segmento', C1, '3', b, apr=3, small='Extremos, o punto inicial + longitud + ángulo', codigo='MAT3-U2-A03') + ejercicios() + fuentes([PROG, lt('lt21', 'OpenStax, <i>Álgebra y Trigonometría</i>, 2.1'), PLANTILLA])
    return pag(2, 2, 'condiciones-necesarias-y-suficientes-para-determinar', '2.2 Condiciones necesarias y suficientes para determinar un segmento', 'P₁, L, α', 'punto inicial, longitud y ángulo', cuerpo,
               [('Segmento en el plano', [fx(r'\text{Punto inicial: el extremo de menor ordenada}', 'Convención del programa'), fx(r'0^\circ\le\alpha<180^\circ', 'Ángulo de inclinación')])])


def p23():
    b4 = (setdef(r'd=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Primero, segmentos paralelos a los ejes', '<p class="mb-0">Si ' + tex('y_1=y_2') + ' el segmento es horizontal y ' + tex('d=|x_2-x_1|') + '; si ' + tex('x_1=x_2') + ' es vertical y ' + tex('d=|y_2-y_1|') + '. El valor absoluto quita el signo de la distancia dirigida.</p>'),
              tarjeta('def', 'Deducción con Pitágoras', '<p class="mb-0">Para un segmento inclinado se completa el triángulo rectángulo con el punto ' + tex('Q(x_2,\\,y_1)') + ': los catetos miden ' + tex('|x_2-x_1|') + ' y ' + tex('|y_2-y_1|') + ' y ' + tex('P_1P_2') + ' es la hipotenusa. Como ' + tex('|u|^2=u^2') + ', no importa el orden de los puntos.</p>', lt('lt21', 'OpenStax, <i>Álgebra y Trigonometría</i>, 2.1')),
          )
          + lab_sl('lab-dist', 'Explora: arrastra los extremos (animación de la deducción)', 'Segmento con su triángulo rectángulo de catetos delta x y delta y', vb='0 0 640 380', botones=[('play', '⏵ Construir el triángulo')]))
    b5 = (setdef(r'\text{Área}=\sqrt{s(s-a)(s-b)(s-c)},\quad s=\dfrac{a+b+c}{2}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Para qué sirve', '<p class="mb-0">Con la fórmula de la distancia se obtienen perímetros, se clasifican triángulos por sus lados, se comprueba si un triángulo es rectángulo (recíproco de Pitágoras) y, con la fórmula de Herón, se calculan áreas.</p>', mt('Heron', 'Heron of Alexandria')),
              tarjeta('ctx', 'En un mapa', '<p class="mb-0">Si en un mapa con cuadrícula cada unidad equivale a cierta distancia real, la fórmula da distancias en línea recta entre dos lugares (multiplica por la escala).</p>'),
          )
          + ejemplo('ej-dist', 'Ejemplo interactivo: distancia exacta entre dos puntos',
                    '<b>Propuesta inicial:</b> ' + tex('P_1(-2,\\,3)') + ' y ' + tex('P_2(4,\\,-5)') + '.',
                    [campo('x1', 'x₁', '-2', ancho='5rem'), campo('y1', 'y₁', '3', ancho='5rem'), campo('x2', 'x₂', '4', ancho='5rem'), campo('y2', 'y₂', '-5', ancho='5rem')],
                    svg('Segmento y triángulo rectángulo', '0 0 640 340'), ch=[('(1, 1) y (4, 5)', {'x1': '1', 'y1': '1', 'x2': '4', 'y2': '5'}), ('(0, 0) y (3, 3)', {'x1': '0', 'y1': '0', 'x2': '3', 'y2': '3'}), ('(−3, 2) y (5, 2)', {'x1': '-3', 'y1': '2', 'x2': '5', 'y2': '2'})], boton='Calcular')
          + ejemplo('ej-tri', 'Ejemplo interactivo: perímetro, tipo y área de un triángulo',
                    '<b>Propuesta inicial:</b> ' + tex('A(1,1),\\ B(7,1),\\ C(4,6)') + '.',
                    [campo('ax', 'Aₓ', '1', ancho='4.5rem'), campo('ay', 'A_y', '1', ancho='4.5rem'), campo('bx', 'Bₓ', '7', ancho='4.5rem'), campo('by', 'B_y', '1', ancho='4.5rem'), campo('cx', 'Cₓ', '4', ancho='4.5rem'), campo('cy', 'C_y', '6', ancho='4.5rem')],
                    svg('Triángulo con sus lados', '0 0 640 340'), ch=[('Rectángulo (0,0) (4,0) (0,3)', {'ax': '0', 'ay': '0', 'bx': '4', 'by': '0', 'cx': '0', 'cy': '3'}), ('(−2,1) (3,4) (5,−2)', {'ax': '-2', 'ay': '1', 'bx': '3', 'by': '4', 'cx': '5', 'cy': '-2'})], boton='Calcular'))
    cuerpo = (leccion('a4', '4. Deducir la fórmula', C1, '4', b4, apr=4, small='Pitágoras en el plano', codigo='MAT3-U2-A04')
              + leccion('a5', '5. Problemas', C2, '5', b5, apr=5, small='Perímetros, tipos de triángulo y áreas', codigo='MAT3-U2-A05')
              + ejercicios() + fuentes([PROG, lt('lt21', 'OpenStax, <i>Álgebra y Trigonometría</i>, 2.1'), lt('lt112', 'OpenStax, <i>Álgebra intermedia</i>, 11.2 «Fórmulas de distancia y punto medio»'), mt('Heron', 'Heron of Alexandria'), PLANTILLA]))
    return pag(2, 3, 'distancia-entre-dos-puntos-longitud-de-un-segmento', '2.3 Distancia entre dos puntos (longitud de un segmento)', 'd = √((x₂ − x₁)² + (y₂ − y₁)²)', 'distancia igual a raíz de la suma de los cuadrados de las diferencias', cuerpo,
               [F_DIST, ('Triángulos', [fx(r'\text{Área}=\sqrt{s(s-a)(s-b)(s-c)},\quad s=\dfrac{a+b+c}{2}', 'Fórmula de Herón'), fx(r'c^2=a^2+b^2', 'Recíproco de Pitágoras: si se cumple, es rectángulo')])])


def p24():
    b = (setdef(r'm=\tan\alpha=\dfrac{y_2-y_1}{x_2-x_1}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Ángulo de inclinación', '<p class="mb-0">Es el ángulo ' + tex(r'\alpha') + ' que forma el segmento (o la recta) con la dirección positiva del eje ' + tex('x') + ', medido en sentido contrario a las manecillas del reloj: ' + tex(r'0^\circ\le\alpha<180^\circ') + '.</p>'),
             tarjeta('def', 'Pendiente', '<p class="mb-0">En el triángulo rectángulo de catetos ' + tex(r'\Delta x=x_2-x_1') + ' y ' + tex(r'\Delta y=y_2-y_1') + ', ' + tex(r'\tan\alpha=\tfrac{\Delta y}{\Delta x}') + ' (unidad 1). Esa tangente se llama <b>pendiente</b>: cuánto sube (o baja) el segmento por cada unidad que avanza a la derecha.</p>', os_('os21', '2.1 «Funciones lineales»')),
             tarjeta('def', 'Casos', tabla(['α', 'm', 'Segmento'], [[tex(r'0^\circ'), '0', 'horizontal'], [tex(r'0^\circ<\alpha<90^\circ'), tex('m>0'), 'sube'], [tex(r'90^\circ'), 'no definida', 'vertical'], [tex(r'90^\circ<\alpha<180^\circ'), tex('m<0'), 'baja']])),
             tarjeta('ctx', 'Rampas de acceso', '<p class="mb-0">Las normas de accesibilidad limitan la pendiente de una rampa. Por ejemplo, los estándares ADA de EE. UU. (2010, §405.2) fijan una pendiente máxima de 1:12, es decir ' + tex(r'm=\tfrac{1}{12}\approx8.33\%') + ' (' + tex(r'\alpha\approx4.76^\circ') + '). Investiga la norma vigente en tu localidad y mide las rampas de tu plantel.</p>', enlace(U['ada'], 'U.S. Access Board, <i>ADA Accessibility Standards</i>, §405.2') + '.'),
         )
         + lab_sl('lab-pend', 'Explora: arrastra los extremos', 'Segmento con ángulo de inclinación, catetos delta x y delta y y su pendiente', vb='0 0 640 380')
         + ejemplo('ej-pend', 'Ejemplo interactivo: pendiente y ángulo de inclinación',
                   '<b>Propuesta inicial:</b> ' + tex('P_1(-1,\\,4)') + ' y ' + tex('P_2(5,\\,-2)') + '.',
                   [campo('x1', 'x₁', '-1', ancho='5rem'), campo('y1', 'y₁', '4', ancho='5rem'), campo('x2', 'x₂', '5', ancho='5rem'), campo('y2', 'y₂', '-2', ancho='5rem')],
                   svg('Segmento con su ángulo de inclinación', '0 0 640 340'), ch=[('(0, 0) y (4, 3)', {'x1': '0', 'y1': '0', 'x2': '4', 'y2': '3'}), ('(2, 1) y (2, 6)', {'x1': '2', 'y1': '1', 'x2': '2', 'y2': '6'}), ('(−3, 2) y (3, 2)', {'x1': '-3', 'y1': '2', 'x2': '3', 'y2': '2'})], boton='Calcular')
         + ejemplo('ej-rampa', 'Ejemplo interactivo: ¿cumple la rampa?',
                   '<b>Propuesta inicial:</b> una rampa sube <span class="c-par">0.45</span> m en <span class="c-par">5</span> m de recorrido horizontal. Compárala con la pendiente máxima que escribas (1:12 ≈ 8.33 % en ADA).',
                   [campo('h', 'Altura (m)', '0.45', ancho='7rem'), campo('L', 'Recorrido horizontal (m)', '5', ancho='11rem'), campo('max', 'Pendiente máxima (%)', '8.33', ancho='10rem')],
                   svg('Perfil de la rampa', '0 0 640 220'), ch=[('0.6 m en 6 m', {'h': '0.6', 'L': '6', 'max': '8.33'}), ('1 m en 10 m', {'h': '1', 'L': '10', 'max': '8.33'})], boton='Revisar'))
    cuerpo = leccion('a6', '6. Inclinación y pendiente', C1, '6', b, apr=6, small='α y m = tan α desde las coordenadas', codigo='MAT3-U2-A06') + ejercicios() + fuentes(
        [PROG, os_('os21', '2.1 «Funciones lineales»'), enlace(U['ada'], 'U.S. Access Board. <i>ADA Accessibility Standards</i> (2010), §405.2 «Slope»') + '.', 'PhET Interactive Simulations. ' + enlace('https://phet.colorado.edu/es/simulations/graphing-lines', '<i>Graficando líneas</i>') + ' (simulación en español).', PLANTILLA])
    return pag(2, 4, 'angulo-de-inclinacion-y-pendiente', '2.4 Ángulo de inclinación y pendiente', 'm = tan α', 'm igual a tangente de alfa', cuerpo, [F_PEND])


def p25():
    b = (setdef(r'P_2=(x_1+L\cos\alpha,\ \ y_1+L\operatorname{sen}\alpha)')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Del punto inicial al final', '<p class="mb-0">Desde el punto inicial ' + tex('P_1(x_1,y_1)') + ' el segmento avanza ' + tex(r'L\cos\alpha') + ' en horizontal y ' + tex(r'L\operatorname{sen}\alpha') + ' en vertical (catetos del triángulo con hipotenusa ' + tex('L') + '). Como ' + tex('P_1') + ' tiene la menor ordenada y ' + tex(r'0^\circ\le\alpha<180^\circ') + ', ' + tex(r'\operatorname{sen}\alpha\ge0') + ': el segmento sube o es horizontal.</p>'),
             tarjeta('def', 'Si te dan la pendiente', '<p class="mb-0">Con ' + tex('m') + ' se obtiene ' + tex(r'\alpha') + ' (' + tex(r'\tan^{-1}m') + ' o ' + tex(r'180^\circ+\tan^{-1}m') + ') o, sin ángulo: ' + tex(r'\cos\alpha=\tfrac{\pm1}{\sqrt{1+m^2}}') + ', ' + tex(r'\operatorname{sen}\alpha=\tfrac{|m|}{\sqrt{1+m^2}}') + ' (signo del coseno igual al de ' + tex('m') + ').</p>'),
             tarjeta('alerta', 'Si el punto dado es el final', '<p class="mb-0">Si conoces el extremo <b>final</b> (mayor ordenada), retrocede: ' + tex(r'P_1=(x_2-L\cos\alpha,\ y_2-L\operatorname{sen}\alpha)') + '.</p>'),
         )
         + lab_sl('lab-loc', 'Explora: localiza el segmento (animación)', 'Segmento que se construye desde el punto inicial con longitud y ángulo', vb='0 0 640 360', botones=[('play', '⏵ Construir')])
         + ejemplo('ej-loc', 'Ejemplo interactivo: localiza el segmento',
                   '<b>Propuesta inicial:</b> punto inicial ' + tex('(-2,\\,1)') + ', longitud <span class="c-par">10</span> y ángulo <span class="c-par">36.87°</span>. Elige si das ángulo o pendiente y si el punto es inicial o final.',
                   [campo('modo', 'Dato de dirección', [('ang', 'Ángulo de inclinación α (°)'), ('m', 'Pendiente m')], 'select', ancho='15rem'), campo('cual', 'El punto dado es', [('ini', 'Inicial'), ('fin', 'Final')], 'select', ancho='9rem'),
                    campo('x', 'x', '-2', ancho='5rem'), campo('y', 'y', '1', ancho='5rem'), campo('L', 'Longitud L', '10', ancho='7rem'), campo('d', 'α o m', '36.87', ancho='7rem')],
                   svg('Segmento localizado', '0 0 640 340'), ch=[('m = 3/4, L = 5', {'modo': 'm', 'cual': 'ini', 'x': '1', 'y': '-2', 'L': '5', 'd': '3/4'}), ('α = 120°, L = 6', {'modo': 'ang', 'cual': 'ini', 'x': '3', 'y': '0', 'L': '6', 'd': '120'}), ('final (4, 5), m = −2', {'modo': 'm', 'cual': 'fin', 'x': '4', 'y': '5', 'L': '4', 'd': '-2'})], boton='Localizar'))
    cuerpo = leccion('a7', '7. Localizar un segmento', C1, '7', b, apr=7, small='Punto, longitud y ángulo (o pendiente)', codigo='MAT3-U2-A07') + ejercicios() + fuentes([PROG, os_('os54', '5.4'), os_('os21', '2.1'), PLANTILLA])
    return pag(2, 5, 'condiciones-analiticas-necesarias-y-suficientes', '2.5 Condiciones analíticas necesarias y suficientes para localizar un segmento', 'P₂ = P₁ + L(cos α, sen α)', 'punto final igual a punto inicial más L por coseno y seno de alfa', cuerpo,
               [('Localizar un segmento', [fx(r'x_2=x_1+L\cos\alpha,\qquad y_2=y_1+L\operatorname{sen}\alpha', 'Desde el punto inicial'), fx(r'\cos\alpha=\dfrac{\pm1}{\sqrt{1+m^2}},\quad \operatorname{sen}\alpha=\dfrac{|m|}{\sqrt{1+m^2}}', 'Con la pendiente (signo del coseno = signo de m)')]), F_PEND])


def p26():
    b8 = (setdef(r'P=\left(\dfrac{x_1+r\,x_2}{1+r},\ \dfrac{y_1+r\,y_2}{1+r}\right)')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'La razón', '<p class="mb-0">' + tex('P') + ' divide a ' + tex(r'\overline{P_1P_2}') + ' en la razón ' + tex(r'r=\tfrac{P_1P}{PP_2}') + ' (segmentos dirigidos). Si ' + tex('r>0') + ', ' + tex('P') + ' es <b>interior</b>; si ' + tex('r=1') + ', es el <b>punto medio</b>; si ' + tex('r<0') + ', es <b>exterior</b> (' + tex('r\\neq-1') + ').</p>'),
              tarjeta('def', 'Deducción', '<p class="mb-0">Las proyecciones sobre el eje ' + tex('x') + ' conservan la razón (teorema de Tales): ' + tex(r'\tfrac{x-x_1}{x_2-x}=r') + '. Despejando, ' + tex(r'x-x_1=r x_2-r x') + ', ' + tex(r'x(1+r)=x_1+r x_2') + '. Igual para ' + tex('y') + '.</p>'),
          )
          + lab_sl('lab-razon', 'Explora: mueve la razón r', 'Segmento P1 P2 con el punto P que lo divide en la razón r, interior o exterior', vb='0 0 640 340', botones=[('play', '⏵ Recorrer de r = −0.6 a r = 6')])
          + ejemplo('ej-razon', 'Ejemplo interactivo: el punto que divide en una razón dada',
                    '<b>Propuesta inicial:</b> ' + tex('P_1(-3,\\,2)') + ', ' + tex('P_2(6,\\,8)') + ' y ' + tex(r'r=\tfrac12') + '.',
                    [campo('x1', 'x₁', '-3', ancho='5rem'), campo('y1', 'y₁', '2', ancho='5rem'), campo('x2', 'x₂', '6', ancho='5rem'), campo('y2', 'y₂', '8', ancho='5rem'), campo('r', 'Razón r', '1/2', ancho='6rem')],
                    svg('Segmento y punto de división', '0 0 640 320'), ch=[('Punto medio', {'x1': '-3', 'y1': '2', 'x2': '6', 'y2': '8', 'r': '1'}), ('r = 2', {'x1': '0', 'y1': '0', 'x2': '6', 'y2': '3', 'r': '2'}), ('Exterior r = −3', {'x1': '1', 'y1': '1', 'x2': '3', 'y2': '2', 'r': '-3'})], boton='Calcular'))
    b9 = (setdef(r'x_2=\dfrac{(1+r)\,x-x_1}{r},\qquad y_2=\dfrac{(1+r)\,y-y_1}{r}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'El problema inverso', '<p class="mb-0">Si conoces ' + tex('P_1') + ', el punto ' + tex('P') + ' y la razón ' + tex('r') + ', despeja ' + tex('x_2') + ' de ' + tex(r'x(1+r)=x_1+r x_2') + '. Con el punto medio (' + tex('r=1') + '): ' + tex(r'x_2=2x_m-x_1') + '.</p>'),
              tarjeta('ctx', 'Vértices con los puntos medios', '<p class="mb-0">Si ' + tex('M_1, M_2, M_3') + ' son los puntos medios de los lados de un triángulo, cada vértice cumple ' + tex(r'A=M_1+M_3-M_2') + ' (los puntos medios forman un triángulo cuyos lados son paralelos a los del original y miden la mitad).</p>'),
          )
          + ejemplo('ej-ext', 'Ejemplo interactivo: el extremo que falta',
                    '<b>Propuesta inicial:</b> ' + tex('P_1(2,\\,-1)') + ' y el punto medio ' + tex('M(5,\\,3)') + ' (' + tex('r=1') + '). ¿Dónde está ' + tex('P_2') + '?',
                    [campo('x1', 'x₁', '2', ancho='5rem'), campo('y1', 'y₁', '-1', ancho='5rem'), campo('x', 'x de P', '5', ancho='6rem'), campo('y', 'y de P', '3', ancho='6rem'), campo('r', 'Razón r', '1', ancho='6rem')],
                    svg('Extremo encontrado', '0 0 640 320'), ch=[('P(4, 2), r = 1/3', {'x1': '1', 'y1': '1', 'x': '4', 'y': '2', 'r': '1/3'}), ('P(0, 5), r = 2', {'x1': '-6', 'y1': '2', 'x': '0', 'y': '5', 'r': '2'})], boton='Calcular')
          + ejemplo('ej-medios', 'Ejemplo interactivo: vértices de un triángulo a partir de los puntos medios',
                    '<b>Propuesta inicial:</b> puntos medios ' + tex('M_1(2,\\,3)') + ' (lado AB), ' + tex('M_2(4,\\,0)') + ' (lado BC) y ' + tex('M_3(0,\\,-1)') + ' (lado CA).',
                    [campo('m1x', 'M₁ x', '2', ancho='4.5rem'), campo('m1y', 'M₁ y', '3', ancho='4.5rem'), campo('m2x', 'M₂ x', '4', ancho='4.5rem'), campo('m2y', 'M₂ y', '0', ancho='4.5rem'), campo('m3x', 'M₃ x', '0', ancho='4.5rem'), campo('m3y', 'M₃ y', '-1', ancho='4.5rem')],
                    svg('Triángulo y triángulo medial', '0 0 640 340'), boton='Reconstruir'))
    cuerpo = (leccion('a8', '8. Dividir en una razón', C1, '8', b8, apr=8, small='Punto medio, interiores y exteriores', codigo='MAT3-U2-A08')
              + leccion('a9', '9. Extremos', C2, '9', b9, apr=9, small='Del punto de división a los extremos', codigo='MAT3-U2-A09')
              + ejercicios() + fuentes([PROG, lt('lt112', 'OpenStax, <i>Álgebra intermedia</i>, 11.2 «Fórmulas de distancia y punto medio»'), mt('Thales', 'Thales of Miletus'), PLANTILLA]))
    return pag(2, 6, 'punto-que-divide-al-segmento-en-una-razon-dada', '2.6 Punto que divide al segmento en una razón dada', tex(r'P=\dfrac{P_1+r\,P_2}{1+r}'), 'P igual a P1 más r P2 entre 1 más r', cuerpo, [F_RAZON])


def p27():
    b = (setdef(r'\{P(x,y)\ :\ P\ \text{cumple una condición}\}\;\longleftrightarrow\;\text{ecuación en }x,\,y')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Lugar geométrico', '<p class="mb-0">Es el conjunto de <b>todos</b> los puntos que cumplen una condición geométrica, y <b>solo</b> ellos. Para obtener su ecuación: (1) toma un punto genérico ' + tex('P(x,y)') + '; (2) escribe la condición con fórmulas (distancias, pendientes); (3) simplifica. Un punto pertenece al lugar si y solo si sus coordenadas satisfacen la ecuación.</p>', os_('os103', '10.3 «La parábola»') + ' (definición por lugar geométrico).'),
             tarjeta('def', 'Tres lugares sencillos', '<ul class="mb-0"><li>Ordenada doble de la abscisa: ' + tex('y=2x') + ' (una recta por el origen).</li><li>Mediatriz de ' + tex(r'\overline{AB}') + ': puntos con ' + tex('PA=PB') + ' (una recta perpendicular a AB por su punto medio).</li><li>Puntos a distancia ' + tex('r') + ' del origen: ' + tex('x^2+y^2=r^2') + ' (una circunferencia).</li></ul>'),
         )
         + lab_sl('lab-lg', 'Explora: el punto que cumple la condición deja rastro (animación)', 'Punto móvil que traza un lugar geométrico mostrando las distancias de la condición', vb='0 0 640 380', botones=[('play', '⏵ Trazar el lugar')],
                  extra='<div class="d-flex flex-wrap gap-2 mt-2 sel-lg" role="group" aria-label="Elige el lugar geométrico"><button type="button" class="btn-lab" data-lg="doble" aria-pressed="true">y = 2x</button><button type="button" class="btn-lab btn-lab--sec" data-lg="medi" aria-pressed="false">Mediatriz de AB</button><button type="button" class="btn-lab btn-lab--sec" data-lg="circ" aria-pressed="false">Equidistantes del origen</button></div>')
         + ejemplo('ej-medi', 'Ejemplo interactivo: ecuación de la mediatriz como lugar geométrico',
                   '<b>Propuesta inicial:</b> ' + tex('A(1,\\,2)') + ' y ' + tex('B(5,\\,4)') + '.',
                   [campo('ax', 'Aₓ', '1', ancho='5rem'), campo('ay', 'A_y', '2', ancho='5rem'), campo('bx', 'Bₓ', '5', ancho='5rem'), campo('by', 'B_y', '4', ancho='5rem')],
                   svg('Segmento AB y su mediatriz', '0 0 640 340'), ch=[('(−2, 0) y (4, 0)', {'ax': '-2', 'ay': '0', 'bx': '4', 'by': '0'}), ('(0, 0) y (6, 6)', {'ax': '0', 'ay': '0', 'bx': '6', 'by': '6'})], boton='Deducir')
         + ejemplo('ej-equi', 'Ejemplo interactivo: puntos a distancia r de un punto fijo',
                   '<b>Propuesta inicial:</b> centro en el origen y ' + tex('r=5') + '. Prueba también un punto para ver si pertenece.',
                   [campo('h', 'Centro x', '0', ancho='6rem'), campo('k', 'Centro y', '0', ancho='6rem'), campo('r', 'Distancia r', '5', ancho='6rem'), campo('px', 'Punto x', '3', ancho='6rem'), campo('py', 'Punto y', '4', ancho='6rem')],
                   svg('Circunferencia como lugar geométrico', '0 0 640 340'), boton='Deducir'))
    cuerpo = leccion('a10', '10. Lugares geométricos', C1, '10', b, apr=10, small='De la condición a la ecuación y a la gráfica', codigo='MAT3-U2-A10') + ejercicios() + fuentes([PROG, os_('os103', '10.3 «La parábola»'), lt('lt112', 'OpenStax, <i>Álgebra intermedia</i>, 11.2'), PLANTILLA])
    return pag(2, 7, 'lugares-geometricos-en-el-plano-cartesiano', '2.7 Lugares geométricos en el plano cartesiano', 'PA = PB', 'distancia de P a A igual a distancia de P a B', cuerpo,
               [F_DIST, ('Lugares geométricos', [fx(r'(x-x_A)^2+(y-y_A)^2=(x-x_B)^2+(y-y_B)^2', 'Mediatriz: PA = PB'), fx(r'(x-h)^2+(y-k)^2=r^2', 'Puntos a distancia r de (h, k)')])])


PAGINAS += [p21, p22, p23, p24, p25, p26, p27]

# =============================================================== UNIDAD 3 · La recta y su ecuación cartesiana
NOAA = 'NOAA Global Monitoring Laboratory. ' + enlace(U['noaa'], '«Trends in Atmospheric Carbon Dioxide: Data», promedios anuales de Mauna Loa (co2_annmean_mlo.txt)') + '. Consultado en diciembre de 2026.'
F_RECTA = ('Ecuación de la recta dadas dos condiciones', [
    fx(r'y-y_1=\dfrac{y_2-y_1}{x_2-x_1}\,(x-x_1)', 'Dos puntos (x₁ ≠ x₂)'),
    fx(r'y-y_1=m\,(x-x_1)', 'Un punto y la pendiente'),
    fx(r'y=mx+b', 'La pendiente y la ordenada al origen'),
    fx(r'y-y_1=\tan\alpha\,(x-x_1)', 'Un punto y el ángulo de inclinación (α ≠ 90°)'),
    fx(r'x=x_1', 'Recta vertical (pendiente no definida)'),
])
F_ANG = ('Ángulo entre dos rectas', [
    fx(r'\theta=\alpha_2-\alpha_1', 'Ángulo medido de la recta 1 a la recta 2 (α₂ > α₁)'),
    fx(r'\tan\theta=\dfrac{m_2-m_1}{1+m_1m_2},\quad m_1m_2\neq-1', 'En términos de las pendientes'),
    fx(r'\tan(\alpha_2-\alpha_1)=\dfrac{\tan\alpha_2-\tan\alpha_1}{1+\tan\alpha_1\tan\alpha_2}', 'Tangente de una diferencia'),
])
F_PP = ('Paralelismo y perpendicularidad', [
    fx(r'\ell_1\parallel\ell_2\iff m_1=m_2', 'Paralelas (θ = 0°)'),
    fx(r'\ell_1\perp\ell_2\iff m_1m_2=-1\iff m_2=-\dfrac{1}{m_1}', 'Perpendiculares (θ = 90°)'),
    fx(r'A_1B_2-A_2B_1=0\ \ (\parallel),\qquad A_1A_2+B_1B_2=0\ \ (\perp)', 'Con la forma general'),
])
F_FORMAS = ('Formas de la ecuación de la recta', [
    fx(r'y=mx+b', 'Ordinaria o canónica: m pendiente, b ordenada al origen'),
    fx(r'Ax+By+C=0', 'General (A y B no ambos cero)'),
    fx(r'\dfrac{x}{a}+\dfrac{y}{b}=1', 'Simétrica: a y b intersecciones con los ejes (a, b ≠ 0)'),
    fx(r'm=-\dfrac{A}{B},\qquad b=-\dfrac{C}{B},\qquad a=-\dfrac{C}{A}', 'De la general a las otras (B ≠ 0, A ≠ 0)'),
])
F_DPR = ('Distancias', [
    fx(r'd(P,\ell)=\dfrac{|Ax_1+By_1+C|}{\sqrt{A^2+B^2}}', 'De P(x₁, y₁) a la recta Ax + By + C = 0'),
    fx(r'd(\ell_1,\ell_2)=\dfrac{|C_2-C_1|}{\sqrt{A^2+B^2}}', 'Entre paralelas Ax + By + C₁ = 0 y Ax + By + C₂ = 0'),
    fx(r'G=\left(\dfrac{x_1+x_2+x_3}{3},\ \dfrac{y_1+y_2+y_3}{3}\right)', 'Baricentro (corte de las medianas)'),
])


def p31():
    b = (setdef(r'\{P_1,P_2\}\ \ \text{o}\ \ \{P_1,m\}\ \ \text{o}\ \ \{P_1,\alpha\}\ \ \text{o}\ \ \{m,b\}\ \Longrightarrow\ \ell')
         + st('Bosquejo histórico del estudio de las secciones cónicas')
         + tarjetas(
             tarjeta('ctx', 'De un problema griego a las órbitas', '<p class="mb-0">Menecmo encontró las cónicas al buscar dos medias proporcionales para <b>duplicar el cubo</b>; Apolonio de Perga las obtuvo todas de un solo cono y les dio los nombres de elipse, parábola e hipérbola; Kepler mostró que los planetas recorren elipses con el Sol en un foco; Fermat y Descartes las describieron con ecuaciones: las de primer grado son rectas y las de segundo grado, cónicas.</p>', mt('Menaechmus', 'Menaechmus') + ' · ' + mt('Apollonius', 'Apollonius of Perga')),
             tarjeta('def', '¿Por qué «cónicas»?', '<p class="mb-0">Al cortar un cono doble con un plano que no pasa por el vértice se obtiene una <b>circunferencia</b> (plano perpendicular al eje), una <b>elipse</b>, una <b>parábola</b> (plano paralelo a una generatriz) o una <b>hipérbola</b> (el plano corta las dos hojas). La recta aparece cuando el plano pasa por el vértice y toca una generatriz.</p>', "O'Connor, J. J. y Robertson, E. F. " + enlace(MT + 'Curves/Ellipse/', '«Ellipse»') + ', <i>MacTutor Famous Curves</i>.'),
         )
         + lab_tl('lab-tl', 'Explora: línea de tiempo de las cónicas', 'Recorre las aportaciones que pide investigar el programa: Menecmo, Apolonio, Kepler, Descartes, Fermat, Euler y Gauss, entre otros. Pulsa un año o usa las flechas.')
         + lab_sl('lab-cono', 'Explora: corta el cono con un plano', 'A la izquierda, vista lateral del cono doble y del plano de corte; a la derecha, la curva que resulta dibujada en el plano', vb='0 0 640 340', botones=[('play', '⏵ Girar el plano de 0° a 80°')],
                  intro='Inclina el plano (ángulo β con la horizontal) y compáralo con la inclinación α de las generatrices. La excentricidad es ' + tex(r'e=\dfrac{\operatorname{sen}\beta}{\operatorname{sen}\alpha}') + ': ' + tex('e=0') + ' circunferencia, ' + tex('e<1') + ' elipse, ' + tex('e=1') + ' parábola, ' + tex('e>1') + ' hipérbola.')
         + st('Elementos que determinan una recta y la recta como lugar geométrico')
         + tarjetas(
             tarjeta('def', 'Dos condiciones bastan', '<p class="mb-0">Una recta queda determinada por <b>dos puntos</b>, por <b>un punto y la pendiente</b> o por <b>un punto y el ángulo de inclinación</b> (y, como caso del anterior, por la pendiente y la ordenada al origen, que es el punto ' + tex('(0,b)') + ').</p>', os_('os21', '2.1 «Funciones lineales»')),
             tarjeta('def', 'Lugar geométrico', '<p class="mb-0">La recta que pasa por ' + tex('P_1(x_1,y_1)') + ' con pendiente ' + tex('m') + ' es el conjunto de puntos ' + tex('P(x,y)') + ' tales que la pendiente de ' + tex(r'\overline{P_1P}') + ' es siempre ' + tex('m') + ': ' + tex(r'\dfrac{y-y_1}{x-x_1}=m') + '. Al quitar el denominador: ' + tex('y-y_1=m(x-x_1)') + '.</p>'),
         )
         + lab_sl('lab-lugar', 'Explora: la pendiente desde P₁ no cambia', 'Recta con un punto fijo P1 y un punto P que se mueve sobre ella; el triángulo de pendiente cambia de tamaño pero no de forma', vb='0 0 640 360', botones=[('play', '⏵ Mover P sobre la recta'), ('fuera', 'Probar un punto fuera de la recta', 1)])
         + lab_sl('lab-mb', 'Explora: el papel de m y b en y = mx + b', 'Recta y igual a m x más b con su ordenada al origen y su triángulo de pendiente', vb='0 0 640 360', botones=[('fam-m', '⏵ Familia: cambia m', 1), ('fam-b', '⏵ Familia: cambia b', 1)])
         + ejemplo('ej-recta', 'Ejemplo interactivo: ecuación de una recta dadas dos condiciones',
                   '<b>Propuesta inicial:</b> la recta que pasa por ' + tex('P_1(-2,\\,-1)') + ' y ' + tex('P_2(4,\\,3)') + '. Elige otro par de condiciones; solo se usan los campos de la condición elegida. Acepta fracciones como 2/3.',
                   [campo('modo', 'Condiciones', [('dp', 'Dos puntos'), ('pm', 'Un punto y la pendiente'), ('mb', 'Pendiente y ordenada al origen'), ('pa', 'Un punto y el ángulo de inclinación')], 'select', ancho='19rem'),
                    campo('x1', 'x₁', '-2', ancho='4.5rem'), campo('y1', 'y₁', '-1', ancho='4.5rem'), campo('x2', 'x₂', '4', ancho='4.5rem'), campo('y2', 'y₂', '3', ancho='4.5rem'),
                    campo('m', 'm', '2/3', ancho='4.5rem'), campo('b', 'b', '1', ancho='4.5rem'), campo('a', 'α (°)', '135', ancho='5rem')],
                   svg('Recta obtenida con las condiciones dadas', '0 0 640 340'),
                   ch=[('Punto y pendiente', {'modo': 'pm', 'x1': '3', 'y1': '-2', 'm': '-1/2'}), ('m y b', {'modo': 'mb', 'm': '3', 'b': '-4'}), ('Punto y 135°', {'modo': 'pa', 'x1': '1', 'y1': '2', 'a': '135'}), ('Vertical', {'modo': 'dp', 'x1': '2', 'y1': '-3', 'x2': '2', 'y2': '5'})], boton='Obtener la ecuación'))
    cuerpo = (leccion('a1', '1. Cónicas y la recta', C1, '1', b, apr=1, small='Historia, elementos de la recta, lugar geométrico y ecuaciones', codigo='MAT3-U3-A01')
              + ejercicios() + fuentes([PROG, mt('Menaechmus', 'Menaechmus'), mt('Apollonius', 'Apollonius of Perga'), mt('Hypatia', 'Hypatia of Alexandria'), mt('Kepler', 'Johannes Kepler'), mt('Fermat', 'Pierre de Fermat'), mt('Descartes', 'René Descartes'), mt('Euler', 'Leonhard Euler'), mt('Gauss', 'Carl Friedrich Gauss'),
                                        "O'Connor, J. J. y Robertson, E. F. " + enlace(MT + 'HistTopics/Doubling_the_cube/', '«Doubling the cube»') + ', <i>MacTutor</i>.', os_('os21', '2.1 «Funciones lineales»'), os_('os22', '2.2 «Gráficos de funciones lineales»'), PLANTILLA]))
    return pag(3, 1, 'bosquejo-historico-del-estudio-de-las-secciones-conicas', '3.1 Bosquejo histórico del estudio de las secciones cónicas y elementos que determinan una recta', 'y − y₁ = m(x − x₁)', 'y menos y uno igual a m por x menos x uno', cuerpo, [F_RECTA, F_PEND])


def p32():
    b = (setdef(r'\tan\theta=\dfrac{m_2-m_1}{1+m_1m_2}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Del ángulo de inclinación al ángulo de corte', '<p class="mb-0">Si dos rectas se cortan con inclinaciones ' + tex(r'\alpha_1<\alpha_2') + ', en el triángulo que forman con el eje ' + tex('x') + ' el ángulo exterior ' + tex(r'\alpha_2') + ' es la suma de los interiores no adyacentes: ' + tex(r'\alpha_2=\alpha_1+\theta') + '. Por eso ' + tex(r'\theta=\alpha_2-\alpha_1') + ' (ángulo que se gira, en sentido contrario a las manecillas, de la recta 1 a la recta 2).</p>'),
             tarjeta('def', 'En términos de las pendientes', '<p class="mb-0">Con la tangente de una diferencia y ' + tex(r'm=\tan\alpha') + ': ' + tex(r'\tan\theta=\dfrac{\tan\alpha_2-\tan\alpha_1}{1+\tan\alpha_1\tan\alpha_2}=\dfrac{m_2-m_1}{1+m_1m_2}') + '. Las rectas forman dos ángulos suplementarios: ' + tex(r'\theta') + ' y ' + tex(r'180^\circ-\theta') + '. Si ' + tex('1+m_1m_2=0') + ' el ángulo es de 90°.</p>'),
         )
         + lab_sl('lab-ang', 'Explora: dos rectas que se cortan (animación: trasladar el origen al punto de corte)', 'Dos rectas con sus ángulos de inclinación y el ángulo theta entre ellas', vb='0 0 640 380', botones=[('play', '⏵ Trasladar el origen al punto de corte')])
         + ejemplo('ej-ang', 'Ejemplo interactivo: ángulo entre dos rectas a partir de sus pendientes',
                   '<b>Propuesta inicial:</b> ' + tex(r'm_1=\tfrac12') + ' y ' + tex('m_2=3') + '. Acepta fracciones.',
                   [campo('m1', 'm₁', '1/2', ancho='6rem'), campo('m2', 'm₂', '3', ancho='6rem')],
                   svg('Las dos rectas y el ángulo entre ellas', '0 0 640 340'), ch=[('m₁ = −2, m₂ = 1', {'m1': '-2', 'm2': '1'}), ('m₁ = 2/3, m₂ = −3/2', {'m1': '2/3', 'm2': '-3/2'}), ('m₁ = 0, m₂ = −1', {'m1': '0', 'm2': '-1'})], boton='Calcular')
         + ejemplo('ej-triang', 'Ejemplo interactivo: ángulos interiores de un triángulo con pendientes',
                   '<b>Propuesta inicial:</b> ' + tex('A(-2,-1),\\ B(5,1),\\ C(1,5)') + '. Se calcula cada ángulo con las pendientes de sus lados y se verifica que suman 180°.',
                   [campo('ax', 'Aₓ', '-2', ancho='4.5rem'), campo('ay', 'A_y', '-1', ancho='4.5rem'), campo('bx', 'Bₓ', '5', ancho='4.5rem'), campo('by', 'B_y', '1', ancho='4.5rem'), campo('cx', 'Cₓ', '1', ancho='4.5rem'), campo('cy', 'C_y', '5', ancho='4.5rem')],
                   svg('Triángulo con sus ángulos interiores', '0 0 640 340'), ch=[('(0,0) (6,0) (2,4)', {'ax': '0', 'ay': '0', 'bx': '6', 'by': '0', 'cx': '2', 'cy': '4'})], boton='Calcular'))
    cuerpo = (leccion('a2', '2. Ángulo entre dos rectas', C1, '2', b, apr=2, small='De las inclinaciones a las pendientes', codigo='MAT3-U3-A02')
              + ejercicios() + fuentes([PROG, os_('os22', '2.2 «Gráficos de funciones lineales»'), os_('os71', '7.1 (identidades trigonométricas)'), PLANTILLA]))
    return pag(3, 2, 'angulo-entre-dos-rectas-en-terminos-de-sus-pendientes', '3.2 Ángulo entre dos rectas en términos de sus pendientes', tex(r'\tan\theta=\dfrac{m_2-m_1}{1+m_1m_2}'), 'tangente de theta igual a m2 menos m1 entre 1 más m1 m2', cuerpo, [F_ANG, F_PEND])


def p33():
    b3 = (setdef(r'\ell_1\parallel\ell_2\iff m_1=m_2,\qquad \ell_1\perp\ell_2\iff m_1m_2=-1')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Casos extremos de la fórmula del ángulo', '<p class="mb-0">En ' + tex(r'\tan\theta=\dfrac{m_2-m_1}{1+m_1m_2}') + ': si ' + tex(r'\theta=0^\circ') + ' el numerador es 0, así que ' + tex('m_1=m_2') + ' (<b>paralelas</b>). Si ' + tex(r'\theta=90^\circ') + ' la tangente no está definida, así que el denominador es 0: ' + tex('m_1m_2=-1') + ' (<b>perpendiculares</b>).</p>', os_('os22', '2.2 «Gráficos de funciones lineales»') + ' (rectas paralelas y perpendiculares).'),
              tarjeta('alerta', 'Rectas verticales y horizontales', '<p class="mb-0">Una recta vertical no tiene pendiente: es paralela a otra vertical y perpendicular a cualquier horizontal (' + tex('m=0') + '). Con la forma general no hay excepciones: ' + tex(r'A_1B_2-A_2B_1=0') + ' (paralelas o coincidentes) y ' + tex('A_1A_2+B_1B_2=0') + ' (perpendiculares).</p>'),
          )
          + lab_sl('lab-giro', 'Explora: gira una recta 90° (animación)', 'Recta con su triángulo de pendiente que gira 90 grados alrededor de un punto; el triángulo girado da la pendiente perpendicular', vb='0 0 640 360', botones=[('play', '⏵ Girar 90°')])
          + ejemplo('ej-clasif', 'Ejemplo interactivo: ¿paralelas, perpendiculares o ninguna?',
                    '<b>Propuesta inicial:</b> ' + tex('2x-3y+6=0') + ' y ' + tex('3x+2y-4=0') + ' (forma general ' + tex('Ax+By+C=0') + ').',
                    [campo('a1', 'A₁', '2', ancho='4.5rem'), campo('b1', 'B₁', '-3', ancho='4.5rem'), campo('c1', 'C₁', '6', ancho='4.5rem'), campo('a2', 'A₂', '3', ancho='4.5rem'), campo('b2', 'B₂', '2', ancho='4.5rem'), campo('c2', 'C₂', '-4', ancho='4.5rem')],
                    svg('Las dos rectas', '0 0 640 340'), ch=[('Paralelas', {'a1': '1', 'b1': '2', 'c1': '-4', 'a2': '2', 'b2': '4', 'c2': '6'}), ('Ninguna', {'a1': '1', 'b1': '-1', 'c1': '0', 'a2': '2', 'b2': '1', 'c2': '-3'}), ('Coincidentes', {'a1': '1', 'b1': '2', 'c1': '-4', 'a2': '3', 'b2': '6', 'c2': '-12'})], boton='Clasificar'))
    b4 = (setdef(r'\ell\parallel:\ y-y_0=m(x-x_0),\qquad \ell\perp:\ y-y_0=-\dfrac{1}{m}(x-x_0)')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Método', '<p class="mb-0">(1) Obtén la pendiente ' + tex('m') + ' de la recta dada (' + tex(r'm=-\tfrac{A}{B}') + ' si está en forma general). (2) La paralela usa ' + tex('m') + ' y la perpendicular ' + tex(r'-\tfrac{1}{m}') + '. (3) Usa la forma punto-pendiente con el punto dado.</p>'),
              tarjeta('ctx', 'Rectas notables', '<p class="mb-0">La <b>mediatriz</b> de un lado es perpendicular a él por su punto medio; la <b>altura</b> es perpendicular a un lado por el vértice opuesto. Las tres se estudian en 3.5.</p>'),
          )
          + lab_sl('lab-parper', 'Explora: arrastra el punto P', 'Recta dada, punto P arrastrable y las rectas paralela y perpendicular que pasan por P', vb='0 0 640 360')
          + ejemplo('ej-parper', 'Ejemplo interactivo: paralela y perpendicular por un punto',
                    '<b>Propuesta inicial:</b> la recta ' + tex('3x-4y+8=0') + ' y el punto ' + tex('P(2,\\,-1)') + '.',
                    [campo('A', 'A', '3', ancho='4.5rem'), campo('B', 'B', '-4', ancho='4.5rem'), campo('C', 'C', '8', ancho='4.5rem'), campo('x0', 'x₀', '2', ancho='4.5rem'), campo('y0', 'y₀', '-1', ancho='4.5rem')],
                    svg('Recta dada, paralela y perpendicular', '0 0 640 340'), ch=[('y = 2x + 1 por (0, 4)', {'A': '2', 'B': '-1', 'C': '1', 'x0': '0', 'y0': '4'}), ('Horizontal y = 3 por (1, −2)', {'A': '0', 'B': '1', 'C': '-3', 'x0': '1', 'y0': '-2'})], boton='Obtener'))
    cuerpo = (leccion('a3', '3. Identificar', C1, '3', b3, apr=3, small='Paralelas, perpendiculares o ninguna', codigo='MAT3-U3-A03')
              + leccion('a4', '4. Construir', C2, '4', b4, apr=4, small='Rectas paralelas o perpendiculares a otra dada', codigo='MAT3-U3-A04')
              + ejercicios() + fuentes([PROG, os_('os22', '2.2 «Gráficos de funciones lineales»'), PLANTILLA]))
    return pag(3, 3, 'condiciones-y-relaciones-de-paralelismo-y-perpendicularidad', '3.3 Condiciones y relaciones de paralelismo y perpendicularidad', 'm₁ = m₂ · m₁m₂ = −1', 'm1 igual a m2; m1 por m2 igual a menos uno', cuerpo, [F_PP, F_ANG])


def p34():
    b5 = (setdef(r'y=mx+b\qquad Ax+By+C=0\qquad \dfrac{x}{a}+\dfrac{y}{b}=1')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Qué dice cada forma', tabla(['Forma', 'Ecuación', 'Se lee directamente'], [['Ordinaria o canónica', tex('y=mx+b'), 'Pendiente ' + tex('m') + ' y ordenada al origen ' + tex('b')], ['General', tex('Ax+By+C=0'), 'Sirve para toda recta (también ' + tex('x=k') + '); para distancias y sistemas'], ['Simétrica', tex(r'\dfrac{x}{a}+\dfrac{y}{b}=1'), 'Intersecciones ' + tex('(a,0)') + ' y ' + tex('(0,b)') + ' con los ejes']]), os_('os21', '2.1 «Funciones lineales»')),
              tarjeta('alerta', 'Restricciones', '<p class="mb-0">La forma ordinaria no existe para rectas verticales (' + tex('B=0') + '). La simétrica no existe si la recta pasa por el origen (' + tex('C=0') + ') o es paralela a un eje (' + tex('A=0') + ' o ' + tex('B=0') + ').</p>'),
          )
          + lab_sl('lab-formas', 'Explora: mueve A, B y C y mira las tres formas a la vez', 'Recta de la forma general con sus intersecciones con los ejes y su pendiente', vb='0 0 640 360'))
    b6 = (setdef(r'm=-\dfrac{A}{B},\quad b=-\dfrac{C}{B},\quad a=-\dfrac{C}{A}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Transitar entre formas', '<ul class="mb-0"><li><b>General → ordinaria:</b> despeja ' + tex('y') + ': ' + tex(r'y=-\tfrac{A}{B}x-\tfrac{C}{B}') + '.</li><li><b>General → simétrica:</b> pasa ' + tex('C') + ' al otro lado y divide entre ' + tex('-C') + '.</li><li><b>Ordinaria o simétrica → general:</b> quita denominadores y pasa todo a un miembro.</li></ul>'),
              tarjeta('ctx', 'De la gráfica a la ecuación', '<p class="mb-0">Si en la gráfica lees dónde corta la recta a los ejes, la forma simétrica es inmediata. Si lees un punto y la inclinación, usa la forma punto-pendiente.</p>'),
          )
          + ejemplo('ej-formas', 'Ejemplo interactivo: de una forma a las otras dos',
                    '<b>Propuesta inicial:</b> la recta general ' + tex('3x+4y-12=0') + '. Elige la forma de partida; solo se usan sus campos. Acepta fracciones.',
                    [campo('origen', 'Forma de partida', [('gen', 'General: A, B, C'), ('ord', 'Ordinaria: m, b'), ('sim', 'Simétrica: a, b')], 'select', ancho='14rem'),
                     campo('A', 'A', '3', ancho='4.5rem'), campo('B', 'B', '4', ancho='4.5rem'), campo('C', 'C', '-12', ancho='4.5rem'),
                     campo('m', 'm', '-2/3', ancho='4.5rem'), campo('b', 'b (ordinaria)', '2', ancho='6rem'), campo('sa', 'a (simétrica)', '5', ancho='6rem'), campo('sb', 'b (simétrica)', '-2', ancho='6rem')],
                    svg('Recta con sus intersecciones', '0 0 640 340'), ch=[('Ordinaria y = −2/3 x + 2', {'origen': 'ord', 'm': '-2/3', 'b': '2'}), ('Simétrica x/5 + y/(−2) = 1', {'origen': 'sim', 'sa': '5', 'sb': '-2'}), ('Vertical 2x − 6 = 0', {'origen': 'gen', 'A': '2', 'B': '0', 'C': '-6'})], boton='Transformar'))
    cuerpo = (leccion('a5', '5. Estructura de cada forma', C1, '5', b5, apr=5, small='Ordinaria, general y simétrica', codigo='MAT3-U3-A05')
              + leccion('a6', '6. Transitar entre formas', C2, '6', b6, apr=6, small='Despejar, dividir y quitar denominadores', codigo='MAT3-U3-A06')
              + ejercicios() + fuentes([PROG, os_('os21', '2.1 «Funciones lineales»'), os_('os22', '2.2 «Gráficos de funciones lineales»'), PLANTILLA]))
    return pag(3, 4, 'ecuacion-de-la-recta', '3.4 Ecuación de la recta', 'Ax + By + C = 0', 'A x más B y más C igual a cero', cuerpo, [F_FORMAS])


def p35():
    b7 = (setdef(r'd=\dfrac{|Ax_1+By_1+C|}{\sqrt{A^2+B^2}}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'La distancia es la perpendicular', '<p class="mb-0">La distancia de ' + tex('P(x_1,y_1)') + ' a la recta ' + tex(r'\ell') + ' es la longitud del segmento perpendicular de ' + tex('P') + ' a ' + tex(r'\ell') + ' (el más corto). Se obtiene: (1) la perpendicular por ' + tex('P') + '; (2) su intersección ' + tex('Q') + ' con ' + tex(r'\ell') + '; (3) ' + tex('d(P,Q)') + '. Al hacerlo en general resulta la fórmula de arriba.</p>'),
              tarjeta('def', 'Entre paralelas', '<p class="mb-0">Escribe las paralelas con los mismos ' + tex('A') + ' y ' + tex('B') + ': ' + tex('Ax+By+C_1=0') + ' y ' + tex('Ax+By+C_2=0') + '. Toma un punto de una y mide su distancia a la otra: ' + tex(r'd=\dfrac{|C_2-C_1|}{\sqrt{A^2+B^2}}') + '.</p>'),
          )
          + lab_sl('lab-dpr', 'Explora: arrastra P y mira bajar la perpendicular (animación)', 'Recta, punto P arrastrable, la perpendicular de P a la recta y su pie Q', vb='0 0 640 360', botones=[('play', '⏵ Bajar la perpendicular')])
          + ejemplo('ej-dpr', 'Ejemplo interactivo: distancia de un punto a una recta',
                    '<b>Propuesta inicial:</b> ' + tex('P(5,\\,6)') + ' y ' + tex('3x+4y-4=0') + '.',
                    [campo('A', 'A', '3', ancho='4.5rem'), campo('B', 'B', '4', ancho='4.5rem'), campo('C', 'C', '-4', ancho='4.5rem'), campo('x1', 'x₁', '5', ancho='4.5rem'), campo('y1', 'y₁', '6', ancho='4.5rem')],
                    svg('Distancia de P a la recta', '0 0 640 340'), ch=[('(1, 1) a x − y + 3 = 0', {'A': '1', 'B': '-1', 'C': '3', 'x1': '1', 'y1': '1'}), ('(0, 0) a 5x + 12y − 26 = 0', {'A': '5', 'B': '12', 'C': '-26', 'x1': '0', 'y1': '0'})], boton='Calcular')
          + ejemplo('ej-paral', 'Ejemplo interactivo: distancia entre dos rectas paralelas',
                    '<b>Propuesta inicial:</b> ' + tex('2x-y+3=0') + ' y ' + tex('4x-2y-8=0') + '. Si los coeficientes son proporcionales, se igualan primero.',
                    [campo('a1', 'A₁', '2', ancho='4.5rem'), campo('b1', 'B₁', '-1', ancho='4.5rem'), campo('c1', 'C₁', '3', ancho='4.5rem'), campo('a2', 'A₂', '4', ancho='4.5rem'), campo('b2', 'B₂', '-2', ancho='4.5rem'), campo('c2', 'C₂', '-8', ancho='4.5rem')],
                    svg('Dos rectas paralelas y la distancia entre ellas', '0 0 640 340'), boton='Calcular'))
    b8 = (setdef(r'\text{Circuncentro}\ \cap\ \text{mediatrices},\quad \text{Baricentro}\ \cap\ \text{medianas},\quad \text{Ortocentro}\ \cap\ \text{alturas}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Rectas notables del triángulo', tabla(['Recta', 'Pasa por', 'Dirección', 'Se cortan en'], [['Mediatriz', 'Punto medio de un lado', 'Perpendicular al lado', '<b>Circuncentro</b> (centro de la circunferencia que pasa por los vértices)'], ['Mediana', 'Un vértice y el punto medio del lado opuesto', 'La de esos dos puntos', '<b>Baricentro</b> ' + tex('G') + ' (a 2/3 de cada mediana desde el vértice)'], ['Altura', 'Un vértice', 'Perpendicular al lado opuesto', '<b>Ortocentro</b>']])),
              tarjeta('ctx', 'Modelos lineales: predecir con una recta', '<p class="mb-0">Si unos datos crecen a ritmo casi constante, la recta por dos de ellos es un modelo: la pendiente es la <b>razón de cambio</b> (unidades por año) y la ecuación permite <b>estimar</b> valores futuros. El programa sugiere datos como la concentración de CO₂ en la atmósfera. Todo modelo tiene límites: hay que compararlo con los datos reales.</p>', NOAA),
          )
          + ejemplo('ej-notables', 'Ejemplo interactivo: rectas notables de un triángulo y su punto de corte',
                    '<b>Propuesta inicial:</b> ' + tex('A(-4,-2),\\ B(6,0),\\ C(0,6)') + ' y sus <b>alturas</b>.',
                    [campo('tipo', 'Rectas', [('alt', 'Alturas → ortocentro'), ('med', 'Medianas → baricentro'), ('mtz', 'Mediatrices → circuncentro')], 'select', ancho='16rem'),
                     campo('ax', 'Aₓ', '-4', ancho='4.5rem'), campo('ay', 'A_y', '-2', ancho='4.5rem'), campo('bx', 'Bₓ', '6', ancho='4.5rem'), campo('by', 'B_y', '0', ancho='4.5rem'), campo('cx', 'Cₓ', '0', ancho='4.5rem'), campo('cy', 'C_y', '6', ancho='4.5rem')],
                    svg('Triángulo con tres rectas notables y su punto de corte', '0 0 640 360'), ch=[('Medianas', {'tipo': 'med'}), ('Mediatrices', {'tipo': 'mtz'})], boton='Trazar')
          + ejemplo('ej-co2', 'Ejemplo interactivo: modelo lineal del CO₂ en Mauna Loa (datos de NOAA)',
                    '<b>Propuesta inicial:</b> la recta por los promedios anuales de 2000 (369.71 ppm) y 2020 (414.21 ppm), para estimar 2030. Elige otros dos años y compara con los datos.',
                    [campo('t1', 'Año 1', [(str(a), str(a)) for a in (1960, 1970, 1980, 1990, 2000, 2010, 2020)], 'select', ancho='7rem'),
                     campo('t2', 'Año 2', [(str(a), str(a)) for a in (2020, 2010, 2000, 1990, 1980, 1970, 1960)], 'select', ancho='7rem'),
                     campo('tp', 'Año a estimar', '2030', ancho='7rem')],
                    svg('Datos de CO₂ y recta del modelo', '0 0 640 340'), ch=[('1960 y 2020', {'t1': '1960', 't2': '2020', 'tp': '2030'}), ('1960 y 1980', {'t1': '1960', 't2': '1980', 'tp': '2020'})], boton='Modelar'))
    cuerpo = (leccion('a7', '7. Distancia punto-recta', C1, '7', b7, apr=7, small='La perpendicular es el camino más corto', codigo='MAT3-U3-A07')
              + leccion('a8', '8. Problemas', C2, '8', b8, apr=8, small='Rectas notables del triángulo y modelos lineales', codigo='MAT3-U3-A08')
              + ejercicios() + fuentes([PROG, os_('os23', '2.3 «Modelado con funciones lineales»'), os_('os22', '2.2 «Gráficos de funciones lineales»'), NOAA, PLANTILLA]))
    return pag(3, 5, 'distancia-de-una-recta-a-un-punto', '3.5 Distancia de una recta a un punto', tex(r'd=\dfrac{|Ax_1+By_1+C|}{\sqrt{A^2+B^2}}'), 'd igual a valor absoluto de A x1 más B y1 más C entre raíz de A cuadrada más B cuadrada', cuerpo, [F_DPR, F_FORMAS])


PAGINAS += [p31, p32, p33, p34, p35]

# =============================================================== UNIDAD 4 · La parábola y su ecuación cartesiana
U['os93'] = OS + '9-3-sistemas-de-ecuaciones-e-inecuaciones-no-lineales-dos-variables'
OS103 = os_('os103', '10.3 «La parábola»')
F_PAR = ('Parábola: definición y forma ordinaria', [
    fx(r'd(P,F)=d(P,\text{directriz})', 'Definición como lugar geométrico'),
    fx(r'(x-h)^2=4p\,(y-k)', 'Eje vertical: abre hacia arriba si p > 0, hacia abajo si p < 0'),
    fx(r'(y-k)^2=4p\,(x-h)', 'Eje horizontal: abre a la derecha si p > 0, a la izquierda si p < 0'),
    fx(r'x^2=4py,\qquad y^2=4px', 'Vértice en el origen'),
])
F_ELEM = ('Elementos (eje vertical; en el horizontal se intercambian los papeles de x y y)', [
    fx(r'V(h,k),\qquad F(h,\ k+p)', 'Vértice y foco'),
    fx(r'y=k-p,\qquad x=h', 'Directriz y eje de simetría'),
    fx(r'LR=|4p|,\quad \text{extremos }(h\pm2p,\ k+p)', 'Lado recto'),
    fx(r'|p|=d(V,F)=d(V,\text{directriz})', 'Distancia focal'),
])
F_PARGEN = ('Forma general', [
    fx(r'x^2+Dx+Ey+F=0', 'Eje vertical (E ≠ 0)'),
    fx(r'y^2+Dx+Ey+F=0', 'Eje horizontal (D ≠ 0)'),
    fx(r'D=-2h,\quad E=-4p,\quad F=h^2+4pk', 'De la ordinaria vertical a la general'),
    fx(r'x^2+Dx=\left(x+\dfrac{D}{2}\right)^2-\dfrac{D^2}{4}', 'Completar el cuadrado'),
])
F_SIST = ('Sistemas no lineales 2×2', [
    fx(r'\text{Sustitución: despeja una variable y sustitúyela en la otra ecuación}', 'Método general'),
    fx(r'ax^2+bx+c=0\ \Rightarrow\ x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}', 'Fórmula general'),
    fx(r'\Delta>0:\ 2\ \text{puntos};\quad \Delta=0:\ 1\ (\text{tangente});\quad \Delta<0:\ 0', 'Discriminante (recta y parábola)'),
])


def p41():
    b1 = (setdef(r'd(P,F)=d(P,\ell)')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Parábola', '<p class="mb-0">Es el lugar geométrico de los puntos del plano que están a la <b>misma distancia</b> de un punto fijo, el <b>foco</b> ' + tex('F') + ', y de una recta fija, la <b>directriz</b> ' + tex(r'\ell') + ' (el foco no está en la directriz).</p>', OS103),
              tarjeta('def', 'Sus elementos', '<ul class="mb-0"><li><b>Eje de simetría:</b> la recta por el foco perpendicular a la directriz.</li><li><b>Vértice</b> ' + tex('V') + ': punto medio entre el foco y la directriz.</li><li><b>Distancia focal</b> ' + tex('|p|') + ' de ' + tex('V') + ' a ' + tex('F') + '.</li><li><b>Lado recto:</b> la cuerda por el foco perpendicular al eje; mide ' + tex('|4p|') + '.</li></ul>'),
          )
          + lab_sl('lab-doblado', 'Explora: doblado de papel (animación)', 'Doblado de papel: cada pliegue lleva un punto de la directriz al foco; los pliegues envuelven una parábola', vb='0 0 640 360', botones=[('play', '⏵ Doblar el papel')],
                   intro='En una hoja se marca una recta (la directriz) y un punto (el foco). Se dobla la hoja para que un punto ' + tex('D') + ' de la recta caiga sobre el foco y se repite con muchos puntos. Cada pliegue es la mediatriz de ' + tex(r'\overline{DF}') + ' y toca la parábola en un punto ' + tex('P') + ' con ' + tex('PF=PD') + '.'))
    b2 = (setdef(r"P(h+t,\ y)\in\mathcal{P}\iff P'(h-t,\ y)\in\mathcal{P}")
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Simetría', '<p class="mb-0">El eje de simetría divide a la parábola en dos ramas iguales: si ' + tex('P') + ' está en la curva, su reflejo ' + tex("P'") + ' respecto al eje también, porque está a la misma distancia del foco (que está en el eje) y de la directriz (perpendicular al eje).</p>'),
              tarjeta('ctx', 'Para graficar', '<p class="mb-0">Basta calcular puntos de un lado del eje: los del otro lado se obtienen reflejando. Los extremos del lado recto son un par de puntos simétricos fáciles de ubicar.</p>'),
          )
          + lab_sl('lab-sim', 'Explora: mueve P sobre la parábola', 'Parábola con foco, directriz, un punto P, su simétrico y las distancias iguales al foco y a la directriz', vb='0 0 640 360'))
    b3 = (setdef(r'PF=PD\quad\text{para todo punto }P\text{ de la curva}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'De la observación a la definición', '<p class="mb-0">En el doblado y en el laboratorio, todos los puntos generados cumplen ' + tex('PF=PD') + '. Por inducción se propone la propiedad y después se usa como definición: un punto pertenece a la parábola si y solo si equidista del foco y de la directriz.</p>'),
              tarjeta('alerta', 'Cómo verificar', '<p class="mb-0">Calcula ' + tex('PF') + ' con la fórmula de la distancia y ' + tex('PD') + ' como distancia a una recta horizontal ' + tex('|y-c|') + ' o vertical ' + tex('|x-c|') + '. Si son iguales, el punto pertenece.</p>'),
          )
          + ejemplo('ej-pert', 'Ejemplo interactivo: ¿el punto equidista del foco y de la directriz?',
                    '<b>Propuesta inicial:</b> foco ' + tex('F(0,\\,2)') + ', directriz ' + tex('y=-2') + ' y el punto ' + tex('P(4,\\,2)') + '.',
                    [campo('dir', 'Directriz', [('h', 'Horizontal: y = c'), ('v', 'Vertical: x = c')], 'select', ancho='13rem'), campo('c', 'c', '-2', ancho='5rem'),
                     campo('fx', 'Fₓ', '0', ancho='5rem'), campo('fy', 'F_y', '2', ancho='5rem'), campo('px', 'Pₓ', '4', ancho='5rem'), campo('py', 'P_y', '2', ancho='5rem')],
                    svg('Foco, directriz y el punto P con sus dos distancias', '0 0 640 340'), ch=[('P(6, 4.5)', {'px': '6', 'py': '4.5'}), ('P(3, 1)', {'px': '3', 'py': '1'}), ('Directriz x = −1, F(3, 0), P(3, 4)', {'dir': 'v', 'c': '-1', 'fx': '3', 'fy': '0', 'px': '3', 'py': '4'})], boton='Verificar'))
    cuerpo = (leccion('a1', '1. Elementos', C1, '1', b1, apr=1, small='Foco, directriz, eje, vértice y lado recto', codigo='MAT3-U4-A01')
              + leccion('a2', '2. Simetría', C2, '2', b2, apr=2, small='Dos ramas iguales', codigo='MAT3-U4-A02')
              + leccion('a3', '3. Lugar geométrico', C3, '3', b3, apr=3, small='La propiedad PF = PD', codigo='MAT3-U4-A03')
              + ejercicios() + fuentes([PROG, OS103, mt('Apollonius', 'Apollonius of Perga'), PLANTILLA]))
    return pag(4, 1, 'la-parabola-como-lugar-geometrico', '4.1 La parábola como lugar geométrico', 'PF = Pd', 'distancia de P al foco igual a distancia de P a la directriz', cuerpo, [F_PAR, F_ELEM])


def p42():
    b4 = (setdef(r'\sqrt{x^2+(y-p)^2}=|y+p|\ \Longrightarrow\ x^2=4py')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Deducción (vértice en el origen, eje vertical)', '<p class="mb-0">Con ' + tex('F(0,p)') + ' y directriz ' + tex('y=-p') + ': ' + tex(r'\sqrt{x^2+(y-p)^2}=|y+p|') + '. Elevando al cuadrado, ' + tex('x^2+y^2-2py+p^2=y^2+2py+p^2') + ', así que ' + tex('x^2=4py') + '. Con eje horizontal (' + tex('F(p,0)') + ', directriz ' + tex('x=-p') + ') resulta ' + tex('y^2=4px') + '.</p>', OS103),
              tarjeta('ctx', 'El signo de p', '<p class="mb-0">Si ' + tex('p>0') + ' la parábola abre hacia el foco que está arriba (o a la derecha); si ' + tex('p<0') + ', hacia abajo (o a la izquierda).</p>'),
          )
          + ejemplo('ej-ded', 'Ejemplo interactivo: deduce la ecuación desde PF = Pd',
                    '<b>Propuesta inicial:</b> vértice en el origen, eje vertical y ' + tex('p=2') + '. Cambia el vértice para el caso fuera del origen.',
                    [campo('eje', 'Eje', [('v', 'Vertical'), ('h', 'Horizontal')], 'select', ancho='9rem'), campo('h', 'h', '0', ancho='5rem'), campo('k', 'k', '0', ancho='5rem'), campo('p', 'p', '2', ancho='5rem')],
                    svg('Parábola deducida con foco y directriz', '0 0 640 340'), ch=[('V(3, −1), p = −1', {'eje': 'v', 'h': '3', 'k': '-1', 'p': '-1'}), ('Horizontal, V(0, 0), p = 3/2', {'eje': 'h', 'h': '0', 'k': '0', 'p': '3/2'})], boton='Deducir'))
    b5 = (setdef(r'(x-h)^2=4p\,(y-k)\qquad (y-k)^2=4p\,(x-h)')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Vértice fuera del origen', '<p class="mb-0">Si el vértice es ' + tex('V(h,k)') + ', basta trasladar: donde había ' + tex('x') + ' se escribe ' + tex('x-h') + ' y donde había ' + tex('y') + ', ' + tex('y-k') + '. La forma no cambia; solo se mueve.</p>', OS103),
          )
          + lab_sl('lab-tras', 'Explora: traslada la parábola del origen a V(h, k) (animación)', 'Parábola que se traslada del origen al vértice V(h, k) mientras su ecuación cambia', vb='0 0 640 360', botones=[('play', '⏵ Trasladar')]))
    b6 = (setdef(r'P(x_0,y_0)\in\mathcal{P}\iff (x_0-h)^2=4p\,(y_0-k)')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Pertenencia', '<p class="mb-0">Un punto pertenece a la parábola si y solo si sus coordenadas satisfacen la ecuación. Equivale a ' + tex('PF=Pd') + ', porque la ecuación salió de esa igualdad con pasos reversibles.</p>'),
          )
          + ejemplo('ej-pert2', 'Ejemplo interactivo: ¿el punto pertenece a la parábola?',
                    '<b>Propuesta inicial:</b> ' + tex('(x-1)^2=8(y+2)') + ' (' + tex('h=1,\\ k=-2,\\ p=2') + ') y ' + tex('P(5,\\,0)') + '.',
                    [campo('eje', 'Eje', [('v', 'Vertical'), ('h', 'Horizontal')], 'select', ancho='9rem'), campo('h', 'h', '1', ancho='5rem'), campo('k', 'k', '-2', ancho='5rem'), campo('p', 'p', '2', ancho='5rem'), campo('px', 'Pₓ', '5', ancho='5rem'), campo('py', 'P_y', '0', ancho='5rem')],
                    svg('Parábola y el punto P', '0 0 640 340'), ch=[('P(−3, 0)', {'px': '-3', 'py': '0'}), ('P(3, 1)', {'px': '3', 'py': '1'})], boton='Verificar'))
    cuerpo = (leccion('a4', '4. Vértice en el origen', C1, '4', b4, apr=4, small='De PF = Pd a x² = 4py', codigo='MAT3-U4-A04')
              + leccion('a5', '5. Vértice fuera del origen', C2, '5', b5, apr=5, small='Traslación a V(h, k)', codigo='MAT3-U4-A05')
              + leccion('a6', '6. Pertenencia', C3, '6', b6, apr=6, small='Si y solo si satisface la ecuación', codigo='MAT3-U4-A06')
              + ejercicios() + fuentes([PROG, OS103, PLANTILLA]))
    return pag(4, 2, 'ecuacion-ordinaria-de-la-parabola', '4.2 Ecuación ordinaria de la parábola', '(x − h)² = 4p(y − k)', 'x menos h al cuadrado igual a 4 p por y menos k', cuerpo, [F_PAR, F_ELEM])


def p43():
    b7 = (setdef(r'V(h,k),\ F,\ \text{directriz},\ \text{eje},\ LR=|4p|')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Interpretación de h, k y p', tabla(['Ecuación', 'Abre hacia', 'Foco', 'Directriz', 'Eje'], [
                  [tex('(x-h)^2=4p(y-k)'), 'arriba (p > 0) o abajo (p < 0)', tex('(h,\\ k+p)'), tex('y=k-p'), tex('x=h')],
                  [tex('(y-k)^2=4p(x-h)'), 'derecha (p > 0) o izquierda (p < 0)', tex('(h+p,\\ k)'), tex('x=h-p'), tex('y=k')]]), OS103),
              tarjeta('def', 'Dos datos bastan', '<p class="mb-0">Foco y vértice, vértice y directriz, foco y directriz, o los extremos del lado recto y el vértice determinan ' + tex('h') + ', ' + tex('k') + ', ' + tex('p') + ' y la orientación. Primero se hace un <b>bosquejo</b> para decidir hacia dónde abre.</p>'),
          )
          + lab_sl('lab-elem', 'Explora: cambia h, k, p y el eje', 'Parábola con vértice, foco, directriz, eje y lado recto', vb='0 0 640 360',
                   extra='<div class="d-flex flex-wrap gap-2 mt-2 sel-eje" role="group" aria-label="Orientación del eje"><button type="button" class="btn-lab" data-eje="v" aria-pressed="true">Eje vertical</button><button type="button" class="btn-lab btn-lab--sec" data-eje="h" aria-pressed="false">Eje horizontal</button></div>')
          + ejemplo('ej-dos', 'Ejemplo interactivo: de dos datos a la ecuación ordinaria',
                    '<b>Propuesta inicial:</b> foco ' + tex('F(2,\\,3)') + ' y vértice ' + tex('V(2,\\,1)') + '. Elige el par de datos; solo se usan sus campos.',
                    [campo('tipo', 'Datos', [('fv', 'Foco (1) y vértice (2)'), ('vd', 'Vértice (1) y directriz'), ('fd', 'Foco (1) y directriz'), ('lrv', 'Extremos del lado recto (1 y 2) y vértice (3)')], 'select', ancho='22rem'),
                     campo('x1', 'x₁', '2', ancho='4.5rem'), campo('y1', 'y₁', '3', ancho='4.5rem'), campo('x2', 'x₂', '2', ancho='4.5rem'), campo('y2', 'y₂', '1', ancho='4.5rem'), campo('x3', 'x₃', '0', ancho='4.5rem'), campo('y3', 'y₃', '0', ancho='4.5rem'),
                     campo('dir', 'Directriz', [('h', 'y = c'), ('v', 'x = c')], 'select', ancho='7rem'), campo('c', 'c', '-1', ancho='4.5rem')],
                    svg('Bosquejo de la parábola con sus elementos', '0 0 640 340'),
                    ch=[('V(−1, 2), directriz x = 1', {'tipo': 'vd', 'x1': '-1', 'y1': '2', 'dir': 'v', 'c': '1'}), ('F(0, −3), directriz y = 3', {'tipo': 'fd', 'x1': '0', 'y1': '-3', 'dir': 'h', 'c': '3'}), ('LR (−2, 3), (6, 3); V(2, 1)', {'tipo': 'lrv', 'x1': '-2', 'y1': '3', 'x2': '6', 'y2': '3', 'x3': '2', 'y3': '1'})], boton='Obtener'))
    b8 = (setdef(r'(x-h)^2=4p(y-k)\ \Longrightarrow\ x^2+Dx+Ey+F=0')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Desarrolla e iguala a cero', '<p class="mb-0">' + tex('(x-h)^2=4p(y-k)') + ' se desarrolla: ' + tex('x^2-2hx+h^2=4py-4pk') + '. Pasando todo a un miembro: ' + tex('x^2-2hx-4py+h^2+4pk=0') + ', es decir ' + tex('D=-2h,\\ E=-4p,\\ F=h^2+4pk') + '.</p>'),
          )
          + ejemplo('ej-gen', 'Ejemplo interactivo: de la ecuación ordinaria a la general',
                    '<b>Propuesta inicial:</b> ' + tex('(x-2)^2=8(y-1)') + '.',
                    [campo('eje', 'Eje', [('v', 'Vertical: (x − h)² = 4p(y − k)'), ('h', 'Horizontal: (y − k)² = 4p(x − h)')], 'select', ancho='19rem'), campo('h', 'h', '2', ancho='5rem'), campo('k', 'k', '1', ancho='5rem'), campo('p', 'p', '2', ancho='5rem')],
                    svg('Parábola con su ecuación general', '0 0 640 320'), ch=[('(y + 1)² = −6(x − 3)', {'eje': 'h', 'h': '3', 'k': '-1', 'p': '-3/2'})], boton='Desarrollar'))
    cuerpo = (leccion('a7', '7. Elementos y ecuación', C1, '7', b7, apr=7, small='De dos datos al bosquejo y a la ecuación', codigo='MAT3-U4-A07')
              + leccion('a8', '8. Forma general', C2, '8', b8, apr=8, small='Desarrollar el binomio', codigo='MAT3-U4-A08')
              + ejercicios() + fuentes([PROG, OS103, PLANTILLA]))
    return pag(4, 3, 'vertice-eje-de-simetria-foco-directriz-y-lado-recto', '4.3 Vértice, eje de simetría, foco, directriz y lado recto', 'V(h, k) · F · LR = |4p|', 'vértice h k, foco, lado recto igual a valor absoluto de 4 p', cuerpo, [F_ELEM, F_PAR, F_PARGEN])


def p44():
    b9 = (setdef(r'(x-h)^2=4p(y-k)\ \longrightarrow\ \text{gráfica}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'De la ecuación a la gráfica', '<ol class="mb-0"><li>Lee ' + tex('h') + ', ' + tex('k') + ' y ' + tex('4p') + ' (cuidado con los signos: ' + tex('(x+3)^2') + ' significa ' + tex('h=-3') + ').</li><li>Ubica el vértice y decide hacia dónde abre.</li><li>Ubica el foco y la directriz a distancia ' + tex('|p|') + '.</li><li>Marca los extremos del lado recto a ' + tex('|2p|') + ' del foco y traza la curva.</li></ol>'),
          )
          + ejemplo('ej-graf', 'Ejemplo interactivo: grafica paso a paso',
                    '<b>Propuesta inicial:</b> ' + tex('(x+1)^2=-8(y-3)') + ': escribe h, k y el coeficiente 4p.',
                    [campo('eje', 'Eje', [('v', 'Vertical: (x − h)² = 4p(y − k)'), ('h', 'Horizontal: (y − k)² = 4p(x − h)')], 'select', ancho='19rem'), campo('h', 'h', '-1', ancho='5rem'), campo('k', 'k', '3', ancho='5rem'), campo('cp', '4p', '-8', ancho='5rem')],
                    svg('Construcción de la gráfica', '0 0 640 340'), ch=[('(y − 2)² = 12(x + 1)', {'eje': 'h', 'h': '-1', 'k': '2', 'cp': '12'}), ('x² = 2y', {'eje': 'v', 'h': '0', 'k': '0', 'cp': '2'})], boton='Graficar'))
    b10 = (setdef(r'\text{gráfica}\ \longrightarrow\ (x-h)^2=4p(y-k)')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'De la gráfica a la ecuación', '<p class="mb-0">Lee el vértice ' + tex('(h,k)') + ' y otro elemento: el foco (da ' + tex('p') + '), la directriz o un punto ' + tex('(x_0,y_0)') + ' de la curva: ' + tex(r'4p=\dfrac{(x_0-h)^2}{y_0-k}') + '.</p>'),
               tarjeta('ctx', 'Parámetros', '<p class="mb-0">' + tex('h') + ' mueve la parábola a los lados, ' + tex('k') + ' arriba y abajo; ' + tex('|p|') + ' grande la hace más abierta y ' + tex('|p|') + ' pequeño, más cerrada.</p>'),
           )
           + explora('lab-arr', 'Explora: arrastra el vértice V y el foco F', '<p>El foco se mueve sobre la vertical o la horizontal del vértice; la ecuación se actualiza.</p>' + svg('Parábola con vértice y foco arrastrables', '0 0 640 380') + '<div class="mx-resumen" aria-live="polite"></div>'))
    cuerpo = (leccion('a9', '9. De la ecuación a la gráfica', C1, '9', b9, apr=9, small='Vértice, orientación, foco, lado recto', codigo='MAT3-U4-A09')
              + leccion('a10', '10. De la gráfica a la ecuación', C2, '10', b10, apr=10, small='Leer h, k y p', codigo='MAT3-U4-A10')
              + ejercicios() + fuentes([PROG, OS103, PLANTILLA]))
    return pag(4, 4, 'representacion-algebraica-y-grafica-de-la-parabola', '4.4 Representación algebraica y gráfica de la parábola', 'ecuación ⇄ gráfica', 'de la ecuación a la gráfica y de regreso', cuerpo, [F_PAR, F_ELEM])


def p45():
    b = (setdef(r'x^2+Dx+Ey+F=0\ \Longrightarrow\ \left(x+\dfrac{D}{2}\right)^2=-E\left(y-\dfrac{D^2/4-F}{E}\right)')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Completar el cuadrado', '<p class="mb-0">' + tex('x^2+Dx') + ' es el principio del cuadrado ' + tex(r'\left(x+\tfrac{D}{2}\right)^2=x^2+Dx+\tfrac{D^2}{4}') + '. Se suma ' + tex(r'\left(\tfrac{D}{2}\right)^2') + ' en ambos miembros y se factoriza. Si el término cuadrático tiene coeficiente ' + tex(r'A\neq1') + ', primero se divide entre ' + tex('A') + '.</p>', OS103),
             tarjeta('alerta', 'Después: factor común', '<p class="mb-0">Del otro lado queda ' + tex('-Ey-F+\\tfrac{D^2}{4}') + '; se factoriza el coeficiente de ' + tex('y') + ' para obtener ' + tex('4p(y-k)') + ' y leer los elementos.</p>'),
         )
         + lab_sl('lab-cuad', 'Explora: completa el cuadrado con piezas (animación)', 'Piezas de área: un cuadrado x por x, un rectángulo D por x partido en dos mitades que se acomodan y el cuadrito que falta', vb='0 0 640 330', botones=[('play', '⏵ Reacomodar las piezas')])
         + ejemplo('ej-g2o', 'Ejemplo interactivo: de la forma general a la ordinaria y los elementos',
                   '<b>Propuesta inicial:</b> ' + tex('x^2-4x-8y+28=0') + '. Escribe los coeficientes de ' + tex('Ax^2+Dx+Ey+F=0') + ' (o de ' + tex('Cy^2+Dx+Ey+F=0') + '). Acepta fracciones.',
                   [campo('eje', 'Término cuadrático', [('v', 'x² (eje vertical)'), ('h', 'y² (eje horizontal)')], 'select', ancho='13rem'), campo('a', 'Coef. del cuadrado', '1', ancho='7rem'), campo('D', 'D', '-4', ancho='5rem'), campo('E', 'E', '-8', ancho='5rem'), campo('F', 'F', '28', ancho='5rem')],
                   svg('Parábola con sus elementos', '0 0 640 340'), ch=[('y² + 6y + 8x + 25 = 0', {'eje': 'h', 'a': '1', 'D': '8', 'E': '6', 'F': '25'}), ('2x² + 8x − 3y + 5 = 0', {'eje': 'v', 'a': '2', 'D': '8', 'E': '-3', 'F': '5'})], boton='Transformar'))
    cuerpo = (leccion('a11', '11. General → ordinaria', C1, '11', b, apr=11, small='Completar el cuadrado y leer los elementos', codigo='MAT3-U4-A11')
              + ejercicios() + fuentes([PROG, OS103, PLANTILLA]))
    return pag(4, 5, 'transformacion-de-la-ecuacion-general-a-la-ordinaria', '4.5 Transformación de la ecuación general a la ordinaria', 'x² + Dx + Ey + F = 0 → (x − h)² = 4p(y − k)', 'de la forma general a la ordinaria', cuerpo, [F_PARGEN, F_ELEM])


def p46():
    OS93 = os_('os93', '9.3 «Sistemas de ecuaciones e inecuaciones no lineales: dos variables»')
    b12 = (setdef(r'\begin{cases}(x-h)^2=4p(y-k)\\ Ax+By+C=0\end{cases}')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Recta y parábola', '<p class="mb-0">Se despeja una variable de la recta y se sustituye en la parábola: queda una ecuación de segundo grado. Su discriminante decide: dos puntos de corte (secante), uno (tangente) o ninguno. Siempre se comprueban las soluciones en las dos ecuaciones.</p>', OS93),
               tarjeta('alerta', 'Caso especial', '<p class="mb-0">Una recta paralela al eje de la parábola (por ejemplo ' + tex('x=c') + ' con eje vertical) la corta en <b>un solo</b> punto y no es tangente.</p>'),
           )
           + lab_sl('lab-sist', 'Explora: desliza la recta', 'Parábola fija y recta movible con sus puntos de corte', vb='0 0 640 360', intro='Parábola ' + tex('x^2=4(y+1)') + ' y recta ' + tex('y=mx+b') + '. Observa cuándo hay 2, 1 o 0 puntos de corte.')
           + ejemplo('ej-rp', 'Ejemplo interactivo: intersección de una recta y una parábola',
                     '<b>Propuesta inicial:</b> ' + tex('(x-1)^2=4(y+2)') + ' y ' + tex('x-y-3=0') + '.',
                     [campo('eje', 'Eje', [('v', 'Vertical'), ('h', 'Horizontal')], 'select', ancho='9rem'), campo('h', 'h', '1', ancho='4.5rem'), campo('k', 'k', '-2', ancho='4.5rem'), campo('p', 'p', '1', ancho='4.5rem'),
                      campo('A', 'A', '1', ancho='4.5rem'), campo('B', 'B', '-1', ancho='4.5rem'), campo('C', 'C', '-3', ancho='4.5rem')],
                     svg('Parábola, recta y puntos de intersección', '0 0 640 340'), ch=[('Tangente: x² = 4y y x − y − 1 = 0', {'eje': 'v', 'h': '0', 'k': '0', 'p': '1', 'A': '1', 'B': '-1', 'C': '-1'}), ('Sin corte', {'eje': 'v', 'h': '0', 'k': '0', 'p': '1', 'A': '1', 'B': '-1', 'C': '-3'})], boton='Resolver'))
    b13 = (setdef(r'\begin{cases}(x-h_1)^2=4p_1(y-k_1)\\ (x-h_2)^2=4p_2(y-k_2)\end{cases}')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Dos parábolas', '<p class="mb-0">Si las dos tienen eje vertical, se despeja ' + tex('y') + ' de cada una y se igualan: resulta una ecuación de grado 2 o menor en ' + tex('x') + ' (hasta dos puntos de corte). Si una es vertical y otra horizontal, la sustitución lleva a una ecuación de cuarto grado (hasta cuatro puntos), que se resuelve gráficamente o con aproximaciones.</p>', OS93),
           )
           + ejemplo('ej-pp', 'Ejemplo interactivo: intersección de dos parábolas',
                     '<b>Propuesta inicial:</b> ' + tex('x^2=4y') + ' y ' + tex('x^2=-4(y-8)') + '.',
                     [campo('e1', 'Eje 1', [('v', 'Vertical'), ('h', 'Horizontal')], 'select', ancho='8rem'), campo('h1', 'h₁', '0', ancho='4.5rem'), campo('k1', 'k₁', '0', ancho='4.5rem'), campo('p1', 'p₁', '1', ancho='4.5rem'),
                      campo('e2', 'Eje 2', [('v', 'Vertical'), ('h', 'Horizontal')], 'select', ancho='8rem'), campo('h2', 'h₂', '0', ancho='4.5rem'), campo('k2', 'k₂', '8', ancho='4.5rem'), campo('p2', 'p₂', '-1', ancho='4.5rem')],
                     svg('Dos parábolas y sus puntos de intersección', '0 0 640 340'), ch=[('Vertical y horizontal', {'e1': 'v', 'h1': '0', 'k1': '0', 'p1': '1', 'e2': 'h', 'h2': '0', 'k2': '0', 'p2': '1'})], boton='Resolver'))
    cuerpo = (leccion('a12', '12. Recta y parábola', C1, '12', b12, apr=12, small='Sustitución y discriminante', codigo='MAT3-U4-A12')
              + leccion('a13', '13. Dos parábolas', C2, '13', b13, apr=13, small='Igualar y resolver', codigo='MAT3-U4-A13')
              + ejercicios() + fuentes([PROG, OS93, OS103, PLANTILLA]))
    return pag(4, 6, 'sistemas-2-2-recta-parabola-y-parabola-parabola', '4.6 Sistemas 2×2: recta-parábola y parábola-parábola', 'Δ = b² − 4ac', 'discriminante b cuadrada menos 4 a c', cuerpo, [F_SIST, F_PAR])


def p47():
    b = (setdef(r'x^2=4py,\qquad p=\dfrac{x_0^2}{4y_0}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Propiedad de reflexión', '<p class="mb-0">Un rayo paralelo al eje que llega a una superficie parabólica se refleja pasando por el <b>foco</b>; y al revés, lo que sale del foco se refleja paralelo al eje. Por eso hay antenas, radiotelescopios, espejos de linternas, reflectores y <b>estufas solares</b> parabólicas.</p>', OS103 + ' (aplicaciones de la parábola).'),
             tarjeta('ctx', 'Estrategia', '<p class="mb-0">(1) Coloca el vértice en el origen (o en un punto cómodo) y el eje sobre un eje coordenado. (2) Usa un punto conocido del borde para hallar ' + tex('p') + '. (3) Contesta lo que se pide: posición del foco, una altura, un ancho.</p>', POLYA),
         )
         + lab_sl('lab-refl', 'Explora: rayos paralelos que se reflejan al foco (animación)', 'Antena parabólica con rayos paralelos al eje que se reflejan y pasan por el foco', vb='0 0 640 360', botones=[('play', '⏵ Enviar rayos')])
         + ejemplo('ej-antena', 'Ejemplo interactivo: ¿dónde va el receptor de una antena (o la olla de una estufa solar)?',
                   '<b>Propuesta inicial:</b> un plato parabólico de 120 cm de diámetro y 15 cm de profundidad.',
                   [campo('D', 'Diámetro (cm)', '120', ancho='7rem'), campo('H', 'Profundidad (cm)', '15', ancho='7rem')],
                   svg('Corte de la antena con el foco', '0 0 640 340'), ch=[('Estufa solar 100 × 25', {'D': '100', 'H': '25'}), ('Linterna 8 × 3', {'D': '8', 'H': '3'})], boton='Calcular')
         + ejemplo('ej-arco', 'Ejemplo interactivo: ¿cabe por el arco?',
                   '<b>Propuesta inicial:</b> un arco parabólico de 20 m de claro y 8 m de altura. ¿Qué altura tiene a 6 m del centro? ¿Pasa un vehículo de 4 m de alto y 2.5 m de ancho centrado en esa posición?',
                   [campo('L', 'Claro (m)', '20', ancho='6rem'), campo('H', 'Altura (m)', '8', ancho='6rem'), campo('x', 'Distancia al centro (m)', '6', ancho='8rem'), campo('alto', 'Altura del vehículo (m)', '4', ancho='8rem'), campo('ancho', 'Ancho del vehículo (m)', '2.5', ancho='8rem')],
                   svg('Arco parabólico con la altura en un punto', '0 0 640 340'), boton='Calcular'))
    cuerpo = (leccion('a14', '14. Problemas de aplicación', C1, '14', b, apr=14, small='Antenas, estufas solares, arcos y puentes', codigo='MAT3-U4-A14')
              + ejercicios() + fuentes([PROG, OS103, mt('Galileo', 'Galileo Galilei'), POLYA, PLANTILLA]))
    return pag(4, 7, 'resolucion-de-problemas-en-diversos-contextos', '4.7 Resolución de problemas en diversos contextos', 'F(0, p)', 'el foco en cero, p', cuerpo, [F_PAR, F_ELEM])


PAGINAS += [p41, p42, p43, p44, p45, p46, p47]

# =============================================================== UNIDAD 5 · La circunferencia, la elipse y sus ecuaciones cartesianas
OS101 = os_('os101', '10.1 «La elipse»')
LT112 = lt('lt112', 'OpenStax, <i>Álgebra intermedia</i>, 11.2 «Fórmulas de distancia y punto medio» (círculos)')
NASA = 'NASA Goddard Space Flight Center. ' + enlace(U['nasa'], '«Planetary Fact Sheet»') + ' (excentricidad orbital; perihelio y afelio de la Tierra). Consultado en diciembre de 2026.'
LLANTA = 'Mazda USA. ' + enlace('https://www.mazdausa.com/static/manuals/2025/mx-5/contents/70180200.html', '«Information on Passenger Vehicle Tires»') + ', manual del propietario (texto de información de llantas de NHTSA: ancho en mm, relación de aspecto en %, diámetro del rin en pulgadas).'
F_CIRC = ('Circunferencia', [
    fx(r'd(P,C)=r', 'Definición: puntos a distancia r del centro'),
    fx(r'x^2+y^2=r^2', 'Centro en el origen'),
    fx(r'(x-h)^2+(y-k)^2=r^2', 'Ecuación ordinaria, centro C(h, k)'),
])
F_CGEN = ('Forma general de la circunferencia', [
    fx(r'x^2+y^2+Dx+Ey+F=0', 'Ecuación general'),
    fx(r'D=-2h,\quad E=-2k,\quad F=h^2+k^2-r^2', 'De la ordinaria a la general'),
    fx(r'C\left(-\dfrac{D}{2},\ -\dfrac{E}{2}\right),\qquad r=\dfrac{\sqrt{D^2+E^2-4F}}{2}', 'De la general a la ordinaria'),
    fx(r'D^2+E^2-4F\ \begin{cases}>0 & \text{circunferencia}\\ =0 & \text{un punto}\\ <0 & \text{ningún punto real}\end{cases}', 'Criterio'),
])
F_ELIP = ('Elipse', [
    fx(r'PF_1+PF_2=2a', 'Definición como lugar geométrico'),
    fx(r'\dfrac{(x-h)^2}{a^2}+\dfrac{(y-k)^2}{b^2}=1', 'Eje mayor horizontal (a > b)'),
    fx(r'\dfrac{(x-h)^2}{b^2}+\dfrac{(y-k)^2}{a^2}=1', 'Eje mayor vertical (a > b)'),
    fx(r'a^2=b^2+c^2', 'Relación pitagórica (c: distancia del centro a cada foco)'),
    fx(r'e=\dfrac{c}{a},\quad 0\le e<1;\qquad LR=\dfrac{2b^2}{a}', 'Excentricidad y lado recto'),
])
F_EGEN = ('Forma general de la elipse', [
    fx(r'Ax^2+Cy^2+Dx+Ey+F=0,\quad A\neq C,\ AC>0', 'Ecuación general (ejes paralelos a los coordenados)'),
    fx(r'A(x-h)^2+C(y-k)^2=-F+Ah^2+Ck^2', 'Al completar cuadrados'),
])


def p51():
    b1 = (setdef(r'C(h,k),\ r>0')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Elementos', '<ul class="mb-0"><li><b>Centro</b> ' + tex('C(h,k)') + ' y <b>radio</b> ' + tex('r>0') + '.</li><li><b>Cuerda:</b> segmento que une dos puntos de la circunferencia; el <b>diámetro</b> es la cuerda que pasa por el centro (mide ' + tex('2r') + ').</li><li><b>Tangente:</b> recta que la toca en un solo punto; es perpendicular al radio en ese punto.</li></ul>', LT112),
              tarjeta('ctx', 'El compás', '<p class="mb-0">Al abrir un compás con abertura ' + tex('r') + ' y girarlo con la punta fija, el lápiz marca solo puntos a distancia ' + tex('r') + ' del centro: esa es la idea de lugar geométrico.</p>'),
          )
          + lab_sl('lab-compas', 'Explora: el compás traza la circunferencia (animación)', 'Compás que gira alrededor del centro arrastrable y deja el trazo de la circunferencia', vb='0 0 640 360', botones=[('play', '⏵ Girar el compás')]))
    b2 = (setdef(r'P\in\mathcal{C}\iff d(P,C)=r')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Definición', '<p class="mb-0">La circunferencia es el lugar geométrico de los puntos del plano que están a la misma distancia ' + tex('r') + ' (radio) de un punto fijo ' + tex('C') + ' (centro). Si ' + tex('d(P,C)<r') + ' el punto es interior; si ' + tex('d(P,C)>r') + ', exterior.</p>', LT112),
          )
          + ejemplo('ej-pertc', 'Ejemplo interactivo: ¿el punto está en la circunferencia, dentro o fuera?',
                    '<b>Propuesta inicial:</b> centro ' + tex('C(1,\\,-2)') + ', radio 5 y ' + tex('P(4,\\,2)') + '.',
                    [campo('h', 'h', '1', ancho='5rem'), campo('k', 'k', '-2', ancho='5rem'), campo('r', 'r', '5', ancho='5rem'), campo('px', 'Pₓ', '4', ancho='5rem'), campo('py', 'P_y', '2', ancho='5rem')],
                    svg('Circunferencia, centro y el punto P', '0 0 640 340'), ch=[('P(0, 0)', {'px': '0', 'py': '0'}), ('P(7, 1)', {'px': '7', 'py': '1'})], boton='Verificar'))
    b3 = (setdef(r'\sqrt{x^2+y^2}=r\ \Longrightarrow\ x^2+y^2=r^2')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Centro en el origen', '<p class="mb-0">Si ' + tex('P(x,y)') + ' está a distancia ' + tex('r') + ' de ' + tex('O(0,0)') + ': ' + tex(r'\sqrt{(x-0)^2+(y-0)^2}=r') + '. Como ambos lados son positivos, se elevan al cuadrado: ' + tex('x^2+y^2=r^2') + '. Es el teorema de Pitágoras con catetos ' + tex('|x|') + ', ' + tex('|y|') + ' e hipotenusa ' + tex('r') + '.</p>', LT112),
          )
          + lab_sl('lab-pit', 'Explora: Pitágoras en cada punto (animación)', 'Punto que recorre la circunferencia con su triángulo rectángulo de catetos x, y e hipotenusa r', vb='0 0 640 360', botones=[('play', '⏵ Recorrer la circunferencia')]))
    b4 = (setdef(r'\sqrt{(x-h)^2+(y-k)^2}=r\ \Longrightarrow\ (x-h)^2+(y-k)^2=r^2')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Centro fuera del origen', '<p class="mb-0">Con centro ' + tex('C(h,k)') + ', los catetos del triángulo son ' + tex('|x-h|') + ' y ' + tex('|y-k|') + ': ' + tex('(x-h)^2+(y-k)^2=r^2') + '. Es la misma circunferencia trasladada ' + tex('h') + ' unidades en ' + tex('x') + ' y ' + tex('k') + ' en ' + tex('y') + '.</p>', LT112),
          )
          + ejemplo('ej-dedc', 'Ejemplo interactivo: deduce la ecuación ordinaria',
                    '<b>Propuesta inicial:</b> centro ' + tex('C(3,\\,-1)') + ' y radio 4. Con ' + tex('h=k=0') + ' obtienes el caso con centro en el origen.',
                    [campo('h', 'h', '3', ancho='5rem'), campo('k', 'k', '-1', ancho='5rem'), campo('r', 'r', '4', ancho='5rem')],
                    svg('Circunferencia deducida', '0 0 640 340'), ch=[('Centro en el origen, r = 5', {'h': '0', 'k': '0', 'r': '5'}), ('C(−2, 3), r = 5/2', {'h': '-2', 'k': '3', 'r': '5/2'})], boton='Deducir'))
    b5 = (setdef(r'(x-h)^2+(y-k)^2=r^2\ \longrightarrow\ \text{gráfica}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Graficar', '<ol class="mb-0"><li>Lee el centro con signo contrario: ' + tex('(x+2)^2') + ' significa ' + tex('h=-2') + '.</li><li>El radio es la raíz del segundo miembro: ' + tex(r'r=\sqrt{r^2}') + '.</li><li>Marca cuatro puntos: ' + tex(r'(h\pm r,\ k)') + ' y ' + tex(r'(h,\ k\pm r)') + ', y traza.</li></ol>'),
          )
          + ejemplo('ej-grafc', 'Ejemplo interactivo: de la ecuación ordinaria a la gráfica',
                    '<b>Propuesta inicial:</b> ' + tex('(x+2)^2+(y-1)^2=9') + '.',
                    [campo('h', 'h', '-2', ancho='5rem'), campo('k', 'k', '1', ancho='5rem'), campo('r2', 'r²', '9', ancho='5rem')],
                    svg('Construcción de la circunferencia', '0 0 640 340'), ch=[('x² + (y + 3)² = 12', {'h': '0', 'k': '-3', 'r2': '12'})], boton='Graficar'))
    cuerpo = (leccion('a1', '1. Elementos', C1, '1', b1, apr=1, small='Centro, radio, cuerda, diámetro, tangente', codigo='MAT3-U5-A01')
              + leccion('a2', '2. Lugar geométrico', C2, '2', b2, apr=2, small='Puntos a distancia r del centro', codigo='MAT3-U5-A02')
              + leccion('a3', '3. Centro en el origen', C3, '3', b3, apr=3, small='x² + y² = r²', codigo='MAT3-U5-A03')
              + leccion('a4', '4. Centro fuera del origen', C4, '4', b4, apr=4, small='(x − h)² + (y − k)² = r²', codigo='MAT3-U5-A04')
              + leccion('a5', '5. Graficar', C1, '5', b5, apr=5, small='De la ecuación ordinaria a la gráfica', codigo='MAT3-U5-A05')
              + ejercicios() + fuentes([PROG, LT112, PLANTILLA]))
    return pag(5, 1, 'la-circunferencia-como-lugar-geometrico-y-su-ecuacion', '5.1 La circunferencia como lugar geométrico y su ecuación ordinaria', '(x − h)² + (y − k)² = r²', 'x menos h al cuadrado más y menos k al cuadrado igual a r cuadrada', cuerpo, [F_CIRC])


def p52():
    b = (setdef(r'(x-h)^2+(y-k)^2=r^2\ \Longrightarrow\ x^2+y^2+Dx+Ey+F=0')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Tipo de términos', '<p class="mb-0">Al desarrollar los binomios aparecen ' + tex('x^2') + ' y ' + tex('y^2') + ' con el <b>mismo coeficiente</b> (1), términos lineales ' + tex('Dx') + ' y ' + tex('Ey') + ', un término independiente ' + tex('F') + ' y <b>ningún término</b> ' + tex('xy') + '. Así se reconoce una circunferencia en forma general.</p>'),
             tarjeta('def', 'Tres caminos', '<ul class="mb-0"><li>Desde la <b>forma ordinaria</b>: desarrolla e iguala a cero.</li><li>Desde el <b>centro y el radio</b>: escribe primero la ordinaria.</li><li>Desde la <b>gráfica</b>: lee el centro y un punto de la curva; el radio es su distancia.</li></ul>'),
         )
         + ejemplo('ej-o2gc', 'Ejemplo interactivo: de la forma ordinaria a la general',
                   '<b>Propuesta inicial:</b> centro ' + tex('C(2,\\,-3)') + ' y radio 4, es decir ' + tex('(x-2)^2+(y+3)^2=16') + '.',
                   [campo('h', 'h', '2', ancho='5rem'), campo('k', 'k', '-3', ancho='5rem'), campo('r', 'r', '4', ancho='5rem')],
                   svg('Circunferencia con sus dos ecuaciones', '0 0 640 340'), ch=[('C(−1/2, 0), r = 3/2', {'h': '-1/2', 'k': '0', 'r': '3/2'}), ('C(0, 0), r = 6', {'h': '0', 'k': '0', 'r': '6'})], boton='Desarrollar')
         + explora('lab-graf2', 'Explora: de la gráfica a la ecuación general', '<p>Arrastra el centro C y un punto P de la circunferencia; se leen el centro y el radio y se obtiene la ecuación.</p>' + svg('Circunferencia definida por su centro y un punto arrastrables', '0 0 640 380') + '<div class="mx-resumen" aria-live="polite"></div>'))
    cuerpo = (leccion('a6', '6. Ecuación general', C1, '6', b, apr=6, small='Desde la ordinaria, desde centro y radio, desde la gráfica', codigo='MAT3-U5-A06')
              + ejercicios() + fuentes([PROG, LT112, PLANTILLA]))
    return pag(5, 2, 'ecuacion-general-de-la-circunferencia', '5.2 Ecuación general de la circunferencia', 'x² + y² + Dx + Ey + F = 0', 'x cuadrada más y cuadrada más D x más E y más F igual a cero', cuerpo, [F_CGEN, F_CIRC])


def p53():
    b7 = (setdef(r'\left(x+\dfrac{D}{2}\right)^2+\left(y+\dfrac{E}{2}\right)^2=\dfrac{D^2+E^2-4F}{4}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Completar dos cuadrados', '<p class="mb-0">Agrupa ' + tex('x^2+Dx') + ' y ' + tex('y^2+Ey') + ', pasa ' + tex('F') + ' al otro miembro y suma ' + tex(r'\left(\tfrac{D}{2}\right)^2') + ' y ' + tex(r'\left(\tfrac{E}{2}\right)^2') + ' en ambos lados. Si ' + tex('x^2') + ' y ' + tex('y^2') + ' tienen el mismo coeficiente ' + tex(r'A\neq1') + ', primero divide entre ' + tex('A') + '.</p>'),
              tarjeta('alerta', '¿Siempre es una circunferencia?', '<p class="mb-0">El segundo miembro ' + tex(r'\tfrac{D^2+E^2-4F}{4}') + ' debe ser positivo para que sea ' + tex('r^2') + '. Si es 0, la ecuación representa un solo punto (el centro); si es negativo, ningún punto real.</p>'),
          )
          + lab_sl('lab-crit', 'Explora: mueve D, E y F', 'Circunferencia de la forma general; según el criterio aparece una circunferencia, un punto o nada', vb='0 0 640 360')
          + ejemplo('ej-g2oc', 'Ejemplo interactivo: de la forma general a la ordinaria',
                    '<b>Propuesta inicial:</b> ' + tex('x^2+y^2-6x+4y-12=0') + '. Escribe el coeficiente común ' + tex('A') + ' de ' + tex('x^2') + ' y ' + tex('y^2') + ', y D, E, F. Acepta fracciones.',
                    [campo('A', 'A', '1', ancho='5rem'), campo('D', 'D', '-6', ancho='5rem'), campo('E', 'E', '4', ancho='5rem'), campo('F', 'F', '-12', ancho='5rem')],
                    svg('Circunferencia obtenida', '0 0 640 340'), ch=[('2x² + 2y² + 8x − 4y − 8 = 0', {'A': '2', 'D': '8', 'E': '-4', 'F': '-8'}), ('Un punto: x² + y² − 2x + 4y + 5 = 0', {'A': '1', 'D': '-2', 'E': '4', 'F': '5'}), ('Sin gráfica', {'A': '1', 'D': '0', 'E': '0', 'F': '4'})], boton='Transformar'))
    b8 = (setdef(r'C\left(-\dfrac{D}{2},-\dfrac{E}{2}\right),\quad r=\dfrac{\sqrt{D^2+E^2-4F}}{2}')
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Graficar desde la general', '<p class="mb-0">Una vez en forma ordinaria (o con las fórmulas del centro y el radio), se grafica como en 5.1: centro, cuatro puntos a distancia ' + tex('r') + ' y la curva. Comprueba sustituyendo uno de esos puntos en la ecuación general.</p>'),
          ))
    cuerpo = (leccion('a7', '7. General → ordinaria', C1, '7', b7, apr=7, small='Completar cuadrados', codigo='MAT3-U5-A07')
              + leccion('a8', '8. Graficar desde la general', C2, '8', b8, apr=8, small='Centro y radio con fórmulas', codigo='MAT3-U5-A08')
              + ejercicios() + fuentes([PROG, LT112, PLANTILLA]))
    return pag(5, 3, 'relacion-entre-ecuacion-ordinaria-y-ecuacion-general', '5.3 Relación entre ecuación ordinaria y ecuación general', 'D² + E² − 4F > 0', 'D cuadrada más E cuadrada menos 4 F mayor que cero', cuerpo, [F_CGEN, F_CIRC])


def p54():
    b = (setdef(r'(x-h)^2+(y-k)^2=r^2')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Problemas de corte geométrico', '<ul class="mb-0"><li><b>Tangente en un punto</b> ' + tex('P') + ': perpendicular al radio ' + tex(r'\overline{CP}') + '.</li><li><b>Centro dado y tangente a una recta:</b> el radio es la distancia del centro a la recta.</li><li><b>Por tres puntos:</b> sustituye los tres en ' + tex('x^2+y^2+Dx+Ey+F=0') + ' y resuelve el sistema 3×3 (o corta dos mediatrices).</li><li><b>Recta y circunferencia:</b> sustitución; 2, 1 o 0 puntos.</li></ul>', os_('os93', '9.3 «Sistemas de ecuaciones e inecuaciones no lineales: dos variables»')),
             tarjeta('ctx', 'Contextos', '<p class="mb-0">Ruedas de la fortuna, ruedas de bicicleta, relojes analógicos, llantas de automóvil y la propagación de ondas sísmicas desde su epicentro: en todos, puntos a distancia fija de un centro.</p>', LLANTA),
         )
         + lab_sl('lab-rueda', 'Explora: la rueda de la fortuna (animación)', 'Rueda de la fortuna con una canastilla que gira y sus coordenadas', vb='0 0 640 380', botones=[('play', '⏵ Dar una vuelta')],
                  intro='Rueda hipotética de radio ' + tex('r') + ' con el centro a ' + tex('H') + ' metros del suelo. La canastilla está en ' + tex(r'(r\cos\theta,\ H+r\operatorname{sen}\theta)') + ' y siempre cumple ' + tex('x^2+(y-H)^2=r^2') + '.')
         + ejemplo('ej-tang', 'Ejemplo interactivo: recta tangente en un punto de la circunferencia',
                   '<b>Propuesta inicial:</b> ' + tex('(x-1)^2+(y+2)^2=25') + ' y el punto ' + tex('P(4,\\,2)') + '.',
                   [campo('h', 'h', '1', ancho='5rem'), campo('k', 'k', '-2', ancho='5rem'), campo('r2', 'r²', '25', ancho='5rem'), campo('px', 'Pₓ', '4', ancho='5rem'), campo('py', 'P_y', '2', ancho='5rem')],
                   svg('Circunferencia, radio y tangente', '0 0 640 340'), boton='Obtener')
         + ejemplo('ej-ctan', 'Ejemplo interactivo: circunferencia con centro dado y tangente a una recta',
                   '<b>Propuesta inicial:</b> centro ' + tex('C(2,\\,3)') + ' y la recta ' + tex('3x+4y+2=0') + '.',
                   [campo('h', 'h', '2', ancho='5rem'), campo('k', 'k', '3', ancho='5rem'), campo('A', 'A', '3', ancho='5rem'), campo('B', 'B', '4', ancho='5rem'), campo('C', 'C', '2', ancho='5rem')],
                   svg('Circunferencia tangente a la recta', '0 0 640 340'), boton='Obtener')
         + ejemplo('ej-3p', 'Ejemplo interactivo: circunferencia que pasa por tres puntos',
                   '<b>Propuesta inicial:</b> ' + tex('A(1,\\,1),\\ B(5,\\,1),\\ C(3,\\,5)') + '.',
                   [campo('ax', 'Aₓ', '1', ancho='4.5rem'), campo('ay', 'A_y', '1', ancho='4.5rem'), campo('bx', 'Bₓ', '5', ancho='4.5rem'), campo('by', 'B_y', '1', ancho='4.5rem'), campo('cx', 'Cₓ', '3', ancho='4.5rem'), campo('cy', 'C_y', '5', ancho='4.5rem')],
                   svg('Circunferencia por tres puntos', '0 0 640 340'), ch=[('(0, 0), (6, 0), (0, 8)', {'ax': '0', 'ay': '0', 'bx': '6', 'by': '0', 'cx': '0', 'cy': '8'})], boton='Obtener')
         + ejemplo('ej-rc', 'Ejemplo interactivo: intersección de una recta y una circunferencia',
                   '<b>Propuesta inicial:</b> ' + tex('x^2+y^2=25') + ' y ' + tex('x-y+1=0') + '.',
                   [campo('h', 'h', '0', ancho='4.5rem'), campo('k', 'k', '0', ancho='4.5rem'), campo('r2', 'r²', '25', ancho='4.5rem'), campo('A', 'A', '1', ancho='4.5rem'), campo('B', 'B', '-1', ancho='4.5rem'), campo('C', 'C', '1', ancho='4.5rem')],
                   svg('Recta, circunferencia y puntos de corte', '0 0 640 340'), ch=[('Tangente: x = 5', {'A': '1', 'B': '0', 'C': '-5'}), ('Sin corte: x + y − 10 = 0', {'A': '1', 'B': '1', 'C': '-10'})], boton='Resolver')
         + ejemplo('ej-llanta', 'Ejemplo interactivo: diámetro de una llanta a partir de su código',
                   '<b>Propuesta inicial:</b> la llanta <b>205/55 R16</b>: 205 mm de ancho, flanco del 55 % del ancho y rin de 16 pulgadas (1 in = 25.4 mm). Con el centro de la rueda en el origen, ¿cuál es la ecuación del borde exterior?',
                   [campo('w', 'Ancho (mm)', '205', ancho='6rem'), campo('ar', 'Relación de aspecto (%)', '55', ancho='8rem'), campo('rin', 'Rin (in)', '16', ancho='6rem')],
                   svg('Corte de la llanta: rin y borde exterior como circunferencias concéntricas', '0 0 640 340'), ch=[('195/65 R15', {'w': '195', 'ar': '65', 'rin': '15'}), ('225/45 R17', {'w': '225', 'ar': '45', 'rin': '17'})], boton='Calcular'))
    cuerpo = (leccion('a9', '9. Problemas de corte geométrico', C1, '9', b, apr=9, small='Tangentes, tres puntos, intersecciones y contextos', codigo='MAT3-U5-A09')
              + ejercicios() + fuentes([PROG, LT112, os_('os93', '9.3 «Sistemas de ecuaciones e inecuaciones no lineales: dos variables»'), LLANTA, POLYA, PLANTILLA]))
    return pag(5, 4, 'problemas-de-aplicacion-de-la-circunferencia', '5.4 Problemas de aplicación de la circunferencia', 'tangente ⊥ radio', 'la tangente es perpendicular al radio', cuerpo, [F_CIRC, F_CGEN, F_DPR])


def p55():
    b10 = (setdef(r'2a=V_1V_2,\quad 2b=B_1B_2,\quad 2c=F_1F_2,\quad a^2=b^2+c^2')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Elementos', '<ul class="mb-0"><li><b>Centro</b> ' + tex('C') + ': punto medio de los focos.</li><li><b>Vértices</b> ' + tex('V_1, V_2') + ' (extremos del <b>eje mayor</b>, longitud ' + tex('2a') + ') y <b>extremos del eje menor</b> ' + tex('B_1, B_2') + ' (longitud ' + tex('2b') + ').</li><li><b>Focos</b> ' + tex('F_1, F_2') + ' sobre el eje mayor; <b>distancia focal</b> ' + tex('2c') + '.</li><li><b>Excentricidad</b> ' + tex('e=c/a') + ' y <b>lado recto</b> ' + tex(r'LR=\tfrac{2b^2}{a}') + '.</li></ul>', OS101),
               tarjeta('def', 'Simetría', '<p class="mb-0">La elipse es simétrica respecto a sus dos ejes y respecto a su centro: si ' + tex('(h+u,\\ k+v)') + ' está en la curva, también ' + tex('(h-u,\\ k+v)') + ', ' + tex('(h+u,\\ k-v)') + ' y ' + tex('(h-u,\\ k-v)') + '.</p>'),
           )
           + lab_sl('lab-elems', 'Explora: cambia a y b', 'Elipse con centro, vértices, extremos del eje menor, focos, lado recto y cuatro puntos simétricos', vb='0 0 640 360'))
    b11 = (setdef(r'PF_1+PF_2=2a')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Lugar geométrico', '<p class="mb-0">La elipse es el conjunto de puntos del plano cuya <b>suma de distancias</b> a dos puntos fijos (los focos) es constante e igual a ' + tex('2a') + ', con ' + tex('2a>F_1F_2') + '.</p>', OS101),
               tarjeta('ctx', 'Método del jardinero', '<p class="mb-0">Se clavan dos estacas (los focos), se ata a ellas una cuerda más larga que su separación y se tensa con un palo que marca el suelo al recorrer todo el contorno. La cuerda mide siempre ' + tex('PF_1+PF_2=2a') + '.</p>'),
           )
           + lab_sl('lab-jardin', 'Explora: el método del jardinero (animación)', 'Dos focos, una cuerda tensa y el lápiz que traza la elipse; la suma de distancias es constante', vb='0 0 640 360', botones=[('play', '⏵ Trazar con la cuerda')])
           + ejemplo('ej-elem', 'Ejemplo interactivo: todos los elementos a partir de dos datos',
                     '<b>Propuesta inicial:</b> centro en el origen, eje mayor horizontal, ' + tex('a=5') + ' y ' + tex('b=3') + '. También puedes dar ' + tex('a') + ' y ' + tex('c') + '.',
                     [campo('dato', 'Datos', [('ab', 'a y b'), ('ac', 'a y c')], 'select', ancho='8rem'), campo('eje', 'Eje mayor', [('h', 'Horizontal'), ('v', 'Vertical')], 'select', ancho='9rem'),
                      campo('a', 'a', '5', ancho='5rem'), campo('d2', 'b o c', '3', ancho='5rem')],
                     svg('Elipse con todos sus elementos', '0 0 640 340'), ch=[('a = 13, c = 12, vertical', {'dato': 'ac', 'eje': 'v', 'a': '13', 'd2': '12'})], boton='Obtener'))
    cuerpo = (leccion('a10', '10. Elementos y simetría', C1, '10', b10, apr=10, small='Centro, vértices, focos, ejes, excentricidad, lado recto', codigo='MAT3-U5-A10')
              + leccion('a11', '11. Lugar geométrico', C2, '11', b11, apr=11, small='Suma de distancias constante', codigo='MAT3-U5-A11')
              + ejercicios() + fuentes([PROG, OS101, mt('Kepler', 'Johannes Kepler'), PLANTILLA]))
    return pag(5, 5, 'elementos-y-definicion-de-la-elipse', '5.5 Elementos y definición de la elipse', 'PF₁ + PF₂ = 2a', 'suma de distancias a los focos igual a 2 a', cuerpo, [F_ELIP])


def p56():
    b12 = (setdef(r'\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1\qquad\dfrac{x^2}{b^2}+\dfrac{y^2}{a^2}=1')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Deducción (centro en el origen, focos en el eje x)', '<p class="mb-0">Con ' + tex('F_1(-c,0)') + ', ' + tex('F_2(c,0)') + ': ' + tex(r'\sqrt{(x+c)^2+y^2}+\sqrt{(x-c)^2+y^2}=2a') + '. Se aísla un radical, se eleva al cuadrado dos veces y, con ' + tex('b^2=a^2-c^2') + ', queda ' + tex(r'\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1') + '.</p>', OS101),
               tarjeta('ctx', 'Una circunferencia estirada', '<p class="mb-0">Si ' + tex('u^2+v^2=1') + ' es la circunferencia unitaria y se estira con ' + tex('x=au') + ', ' + tex('y=bv') + ', resulta ' + tex(r'\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}=1') + '. Por eso ' + tex('a') + ' y ' + tex('b') + ' son los semiejes.</p>'),
           )
           + lab_sl('lab-estira', 'Explora: estira la circunferencia unitaria (animación)', 'Circunferencia unitaria que se estira horizontal y verticalmente hasta volverse una elipse', vb='0 0 640 360', botones=[('play', '⏵ Estirar')])
           + ejemplo('ej-dede', 'Ejemplo interactivo: deduce la ecuación con PF₁ + PF₂ = 2a',
                     '<b>Propuesta inicial:</b> focos ' + tex(r'(\pm4,\,0)') + ' y ' + tex('2a=10') + '.',
                     [campo('eje', 'Focos sobre', [('h', 'el eje x: (±c, 0)'), ('v', 'el eje y: (0, ±c)')], 'select', ancho='12rem'), campo('c', 'c', '4', ancho='5rem'), campo('a', 'a', '5', ancho='5rem')],
                     svg('Elipse deducida', '0 0 640 340'), ch=[('Focos (0, ±12), a = 13', {'eje': 'v', 'c': '12', 'a': '13'})], boton='Deducir'))
    b13 = (setdef(r'\dfrac{(x-h)^2}{a^2}+\dfrac{(y-k)^2}{b^2}=1')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Centro fuera del origen', '<p class="mb-0">Si el centro es ' + tex('C(h,k)') + ', se traslada: ' + tex('x\\to x-h') + ', ' + tex('y\\to y-k') + '. El denominador mayor (' + tex('a^2') + ') está bajo la variable del eje mayor. Un punto pertenece a la elipse si y solo si sus coordenadas satisfacen la ecuación.</p>', OS101),
           )
           + ejemplo('ej-ordE', 'Ejemplo interactivo: ecuación ordinaria y pertenencia de un punto',
                     '<b>Propuesta inicial:</b> centro ' + tex('C(2,\\,-1)') + ', eje mayor horizontal, ' + tex('a=5,\\ b=3') + ' y el punto ' + tex('P(5,\\,1.4)') + '.',
                     [campo('eje', 'Eje mayor', [('h', 'Horizontal'), ('v', 'Vertical')], 'select', ancho='9rem'), campo('h', 'h', '2', ancho='4.5rem'), campo('k', 'k', '-1', ancho='4.5rem'), campo('a', 'a', '5', ancho='4.5rem'), campo('b', 'b', '3', ancho='4.5rem'), campo('px', 'Pₓ', '5', ancho='4.5rem'), campo('py', 'P_y', '1.4', ancho='4.5rem')],
                     svg('Elipse y el punto P', '0 0 640 340'), ch=[('P(7, −1)', {'px': '7', 'py': '-1'}), ('P(2, 3)', {'px': '2', 'py': '3'})], boton='Obtener'))
    cuerpo = (leccion('a12', '12. Centro en el origen', C1, '12', b12, apr=12, small='Deducción desde la definición', codigo='MAT3-U5-A12')
              + leccion('a13', '13. Centro fuera del origen', C2, '13', b13, apr=13, small='Traslación y pertenencia', codigo='MAT3-U5-A13')
              + ejercicios() + fuentes([PROG, OS101, PLANTILLA]))
    return pag(5, 6, 'ecuacion-ordinaria-de-la-elipse', '5.6 Ecuación ordinaria de la elipse', tex(r'\dfrac{(x-h)^2}{a^2}+\dfrac{(y-k)^2}{b^2}=1'), 'x menos h al cuadrado entre a cuadrada más y menos k al cuadrado entre b cuadrada igual a 1', cuerpo, [F_ELIP])


def p57():
    b14 = (setdef(r'a,\ b,\ c=\sqrt{a^2-b^2},\ LR=\dfrac{2b^2}{a}')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Bosquejo con los parámetros', '<ol class="mb-0"><li>Ubica el centro ' + tex('(h,k)') + ' y decide el eje mayor (el denominador mayor).</li><li>Marca los vértices a ' + tex('a') + ' y los extremos del eje menor a ' + tex('b') + ' del centro.</li><li>Calcula ' + tex(r'c=\sqrt{a^2-b^2}') + ' y marca los focos.</li><li>En cada foco, los extremos del lado recto están a ' + tex(r'\tfrac{b^2}{a}') + ' del eje mayor.</li></ol>', OS101),
           )
           + ejemplo('ej-bosq', 'Ejemplo interactivo: bosqueja la elipse paso a paso',
                     '<b>Propuesta inicial:</b> ' + tex(r'\dfrac{(x+1)^2}{9}+\dfrac{(y-2)^2}{25}=1') + ': escribe h, k y los dos denominadores.',
                     [campo('h', 'h', '-1', ancho='5rem'), campo('k', 'k', '2', ancho='5rem'), campo('dx', 'Denominador de x', '9', ancho='7rem'), campo('dy', 'Denominador de y', '25', ancho='7rem')],
                     svg('Bosquejo de la elipse', '0 0 640 340'), ch=[('x²/16 + y²/4 = 1', {'h': '0', 'k': '0', 'dx': '16', 'dy': '4'})], boton='Bosquejar'))
    b15 = (setdef(r'e=\dfrac{c}{a}=\sqrt{1-\dfrac{b^2}{a^2}},\qquad 0\le e<1')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Excentricidad y forma', '<p class="mb-0">Si ' + tex('e') + ' es cercana a 0, los focos están cerca del centro, ' + tex(r'b\approx a') + ' y la elipse se parece a una circunferencia (' + tex('e=0') + '). Si ' + tex('e') + ' se acerca a 1, los focos se alejan y la elipse se alarga.</p>', OS101),
               tarjeta('ctx', 'Órbitas de los planetas', '<p class="mb-0">Excentricidades orbitales según la NASA: Tierra ' + tex('0.017') + ', Marte ' + tex('0.094') + ', Mercurio ' + tex('0.206') + '. Las tres órbitas son elipses casi circulares.</p>', NASA),
           )
           + lab_sl('lab-exc', 'Explora: mueve la excentricidad', 'Elipse con semieje mayor fijo cuya excentricidad cambia; botones con órbitas reales', vb='0 0 640 340',
                    extra='<div class="d-flex flex-wrap gap-2 mt-2 sel-orb" role="group" aria-label="Órbitas planetarias (NASA)"><button type="button" class="btn-lab btn-lab--sec" data-e="0.017">Tierra e = 0.017</button><button type="button" class="btn-lab btn-lab--sec" data-e="0.094">Marte e = 0.094</button><button type="button" class="btn-lab btn-lab--sec" data-e="0.206">Mercurio e = 0.206</button></div>'))
    cuerpo = (leccion('a14', '14. Bosquejo con parámetros', C1, '14', b14, apr=14, small='a, b, c y lado recto', codigo='MAT3-U5-A14')
              + leccion('a15', '15. Excentricidad', C2, '15', b15, apr=15, small='De circunferencia a elipse alargada', codigo='MAT3-U5-A15')
              + ejercicios() + fuentes([PROG, OS101, NASA, mt('Kepler', 'Johannes Kepler'), PLANTILLA]))
    return pag(5, 7, 'la-elipse-y-los-parametros-de-su-representacion-algebraica', '5.7 La elipse y los parámetros de su representación algebraica', 'e = c / a', 'excentricidad igual a c entre a', cuerpo, [F_ELIP])


def p58():
    b16 = (setdef(r'Ax^2+Cy^2+Dx+Ey+F=0\ \Longrightarrow\ \dfrac{(x-h)^2}{a^2}+\dfrac{(y-k)^2}{b^2}=1')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Completar cuadrados con coeficientes', '<p class="mb-0">Agrupa y factoriza: ' + tex(r'A\left(x^2+\tfrac{D}{A}x\right)+C\left(y^2+\tfrac{E}{C}y\right)=-F') + '. Completa cada cuadrado sumando ' + tex(r'A\left(\tfrac{D}{2A}\right)^2') + ' y ' + tex(r'C\left(\tfrac{E}{2C}\right)^2') + ' en ambos miembros y divide entre el segundo miembro para que quede 1.</p>', OS101),
               tarjeta('alerta', 'Casos', '<p class="mb-0">Con ' + tex('A') + ' y ' + tex('C') + ' del mismo signo y distintos, si el segundo miembro es positivo es una elipse; si es 0, un punto; si es de signo contrario, ningún punto real.</p>'),
           )
           + ejemplo('ej-g2oe', 'Ejemplo interactivo: de la forma general a la ordinaria',
                     '<b>Propuesta inicial:</b> ' + tex('9x^2+4y^2-36x+8y+4=0') + '.',
                     [campo('A', 'A', '9', ancho='5rem'), campo('C', 'C', '4', ancho='5rem'), campo('D', 'D', '-36', ancho='5rem'), campo('E', 'E', '8', ancho='5rem'), campo('F', 'F', '4', ancho='5rem')],
                     svg('Elipse obtenida', '0 0 640 340'), ch=[('x² + 4y² + 6x − 8y + 9 = 0', {'A': '1', 'C': '4', 'D': '6', 'E': '-8', 'F': '9'})], boton='Transformar'))
    b17 = (setdef(r'\text{general}\ \to\ \text{ordinaria}\ \to\ \text{bosquejo}')
           + st('Conceptos y descripciones formales')
           + tarjetas(
               tarjeta('def', 'Las dos formas a la vez', '<p class="mb-0">La ordinaria muestra el centro y los semiejes; la general esconde esos datos en sus coeficientes. Mueve los parámetros y observa cómo cambian ambas.</p>'),
           )
           + lab_sl('lab-ambas', 'Explora: forma ordinaria y forma general a la vez', 'Elipse con su ecuación ordinaria y su ecuación general', vb='0 0 640 340'))
    cuerpo = (leccion('a16', '16. General → ordinaria', C1, '16', b16, apr=16, small='Completar cuadrados con coeficientes', codigo='MAT3-U5-A16')
              + leccion('a17', '17. Bosquejo desde la general', C2, '17', b17, apr=17, small='Ambas formas a la vez', codigo='MAT3-U5-A17')
              + ejercicios() + fuentes([PROG, OS101, PLANTILLA]))
    return pag(5, 8, 'ecuacion-general-de-la-elipse', '5.8 Ecuación general de la elipse', 'Ax² + Cy² + Dx + Ey + F = 0', 'A x cuadrada más C y cuadrada más D x más E y más F igual a cero', cuerpo, [F_EGEN, F_ELIP])


def p59():
    b = (setdef(r'PF_1+PF_2=2a,\qquad e=\dfrac{c}{a}')
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Propiedad de reflexión', '<p class="mb-0">Un rayo (o una onda sonora) que sale de un foco y se refleja en la elipse pasa por el otro foco. En las <b>cámaras susurrantes</b>, alguien que habla en un foco se oye con claridad en el otro.</p>', OS101 + ' (cámaras susurrantes).'),
             tarjeta('ctx', 'Órbitas', '<p class="mb-0">El Sol ocupa un foco de la órbita terrestre (primera ley de Kepler). Distancias Tierra-Sol según la NASA: perihelio ' + tex(r'147.1\times10^6') + ' km y afelio ' + tex(r'152.1\times10^6') + ' km. Con ellas: ' + tex(r'a=\tfrac{\text{peri}+\text{afe}}{2}') + ' y ' + tex(r'c=\tfrac{\text{afe}-\text{peri}}{2}') + '.</p>', NASA),
         )
         + lab_sl('lab-susurro', 'Explora: la cámara susurrante (animación)', 'Rayos que salen de un foco, se reflejan en la elipse y llegan al otro foco', vb='0 0 640 340', botones=[('play', '⏵ Emitir sonido desde F₁')])
         + ejemplo('ej-orbita', 'Ejemplo interactivo: la órbita a partir del perihelio y el afelio',
                   '<b>Propuesta inicial:</b> la Tierra, con perihelio 147.1 y afelio 152.1 (millones de km, NASA).',
                   [campo('pe', 'Perihelio', '147.1', ancho='7rem'), campo('af', 'Afelio', '152.1', ancho='7rem')],
                   svg('Órbita elíptica con el Sol en un foco', '0 0 640 340'), ch=[('Hipotética: 2 y 8', {'pe': '2', 'af': '8'})], boton='Calcular')
         + ejemplo('ej-tunel', 'Ejemplo interactivo: arco semielíptico de un túnel',
                   '<b>Propuesta inicial:</b> un túnel con arco semielíptico de 12 m de ancho y 5 m de altura máxima. ¿Qué altura tiene a 4 m del centro?',
                   [campo('W', 'Ancho (m)', '12', ancho='6rem'), campo('H', 'Altura (m)', '5', ancho='6rem'), campo('x', 'Distancia al centro (m)', '4', ancho='8rem')],
                   svg('Arco semielíptico con la altura en un punto', '0 0 640 300'), boton='Calcular'))
    cuerpo = (leccion('a18', '18. Problemas', C1, '18', b, apr=18, small='Reflexión, órbitas y arcos', codigo='MAT3-U5-A18')
              + ejercicios() + fuentes([PROG, OS101, NASA, mt('Kepler', 'Johannes Kepler'), POLYA, PLANTILLA]))
    return pag(5, 9, 'problemas-de-aplicacion-de-la-elipse', '5.9 Problemas de aplicación de la elipse', 'F₁ → P → F₂', 'del foco 1 al punto y al foco 2', cuerpo, [F_ELIP, F_EGEN])


PAGINAS += [p51, p52, p53, p54, p55, p56, p57, p58, p59]

# @@UNIDADES@@

if __name__ == '__main__':
    import sys
    sel = sys.argv[1:]
    for f in PAGINAS:
        if not sel or f.__name__ in sel:
            print('✔', f())
