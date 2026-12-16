#!/usr/bin/env python3
"""Genera las páginas de temática de Matemáticas I (1.3 a 4.6) con tools/plantilla_tema.py.
Uso: python3 tools/paginas_mat1.py   (sobrescribe materias/mat1/u*.html excepto 1.1 y 1.2, que se editan a mano)."""
from plantilla_tema import *

A = 'Matemáticas I'
PROG = 'ENCCH-UNAM. <i>Programas de Estudio 2024, Área de Matemáticas, Matemáticas I a IV</i>. Primera edición, julio de 2024. Carta descriptiva de la unidad.'
LT = 'https://espanol.libretexts.org/Bookshelves/Matematicas/'
U = {
    'prealg4': LT + 'Pre-Algebra/Libro%3A_Prealgebra_(OpenStax)/04%3A_Fracciones',
    'prealg48': LT + 'Pre-Algebra/Libro%3A_Prealgebra_(OpenStax)/04%3A_Fracciones/4.08%3A_Suma_y_resta_fracciones_con_diferentes_denominadores_(Parte_1)',
    'prealg49': LT + 'Pre-Algebra/Libro%3A_Prealgebra_(OpenStax)/04%3A_Fracciones/4.09%3A_Suma_y_resta_fracciones_con_diferentes_denominadores_(Parte_2)',
    'prealg4s': LT + 'Pre-Algebra/Libro%3A_Prealgebra_(OpenStax)/04%3A_Fracciones/4.0S%3A_Fracciones_(Resumen)',
    'prealg31': LT + 'Pre-Algebra/Libro%3A_Prealgebra_(OpenStax)/03%3A_Enteros/3.01%3A_Introducci%C3%B3n_a_los_n%C3%BAmeros_enteros_(Parte_1)',
    'prealg71': LT + 'Pre-Algebra/Libro%3A_Prealgebra_(OpenStax)/07%3A_Las_propiedades_de_los_n%C3%BAmeros_reales/7.01%3A_N%C3%BAmeros_racionales_e_irracionales',
    'prealg102': LT + 'Pre-Algebra/Libro%3A_Prealgebra_(OpenStax)/10%3A_Polinomios/10.02%3A_Usar_propiedades_de_multiplicaci%C3%B3n_de_exponentes_(Parte_1)',
    'prealg108': LT + 'Pre-Algebra/Libro%3A_Prealgebra_(OpenStax)/10%3A_Polinomios/10.08%3A_Exponentes_enteros_y_notaci%C3%B3n_cient%C3%ADfica_(Parte_1)',
    'prealg8': LT + 'Pre-Algebra/Libro%3A_Prealgebra_(OpenStax)/08%3A_Resolver_ecuaciones_lineales',
    'ae17': LT + 'Algebra/Libro%3A_Algebra_elemental_(OpenStax)/01%3A_Fundaciones/1.07%3A_Suma_y_resta_fracciones',
    'ae67': LT + 'Algebra/Libro%3A_Algebra_elemental_(OpenStax)/06%3A_Polinomios/6.07%3A_Exponentes_enteros_y_notaci%C3%B3n_cient%C3%ADfica',
    'ae98': LT + 'Algebra/Libro%3A_Algebra_elemental_(OpenStax)/09%3A_Ra%C3%ADces_y_Radicales/9.08%3A_Exponentes_racionales',
    'ae21': LT + 'Algebra/Libro%3A_Algebra_elemental_(OpenStax)/02%3A_Resolver_ecuaciones_lineales_y_desigualdades/2.01%3A_Resolver_ecuaciones_usando_las_propiedades_de_resta_y_suma_de_igualdad',
    'ae23': LT + 'Algebra/Libro%3A_Algebra_elemental_(OpenStax)/02%3A_Resolver_ecuaciones_lineales_y_desigualdades/2.03%3A_Resolver_ecuaciones_con_variables_y_constantes_en_ambos_lados',
    'ae24': LT + 'Algebra/Libro%3A_Algebra_elemental_(OpenStax)/02%3A_Resolver_ecuaciones_lineales_y_desigualdades/2.04%3A_Usar_una_estrategia_general_para_resolver_ecuaciones_lineales',
    'ae4': LT + 'Algebra/Libro%3A_Algebra_elemental_(OpenStax)/04%3A_Gr%C3%A1ficas',
    'ae44': LT + 'Algebra/Libro%3A_Algebra_elemental_(OpenStax)/04%3A_Gr%C3%A1ficas/4.04%3A_Comprender_la_pendiente_de_una_l%C3%ADnea',
    'ae45': LT + 'Algebra/Libro%3A_Algebra_elemental_(OpenStax)/04%3A_Gr%C3%A1ficas/4.05%3A_Usar_la_forma_pendiente-intercepci%C3%B3n_de_una_ecuaci%C3%B3n_de_una_l%C3%ADnea',
    'at41': LT + 'Algebra/Libro:_Algebra_y_Trigonometria_(OpenStax)/04:_Funciones_lineales/4.01:_Funciones_lineales',
    'ae5': LT + 'Algebra/Libro%3A_Algebra_elemental_(OpenStax)/05%3A_Sistemas_de_Ecuaciones_Lineales',
    'ae51': LT + 'Algebra/Libro%3A_Algebra_elemental_(OpenStax)/05%3A_Sistemas_de_Ecuaciones_Lineales/5.01%3A_Resolver_sistemas_de_ecuaciones_mediante_gr%C3%A1ficos',
    'ai45': LT + 'Algebra/Algebra_Intermedia_(OpenStax)/04%3A_Sistemas_de_Ecuaciones_Lineales/4.05%3A_Resolver_sistemas_de_ecuaciones_con_tres_variables',
    'pc21': 'https://openstax.org/books/prec%C3%A1lculo-2ed/pages/2-1-funciones-lineales',
    'pc91': 'https://openstax.org/books/prec%C3%A1lculo-2ed/pages/9-1-sistemas-de-ecuaciones-lineales-dos-variables',
    'pc92': 'https://openstax.org/books/prec%C3%A1lculo-2ed/pages/9-2-sistemas-de-ecuaciones-lineales-tres-variables',
}
PH = 'https://phet.colorado.edu/es/simulations/'


def lt(clave, texto):
    return 'LibreTexts Español. ' + enlace(U[clave], texto) + '.'


def ph(slug, nombre):
    return 'PhET Interactive Simulations, Universidad de Colorado. ' + enlace(PH + slug, f'<i>{nombre}</i>') + ' (simulación en español).'


def cita(clave, texto):
    return enlace(U[clave], texto)


POLYA = 'Pólya, G. (1945). <i>How to Solve It</i>. Princeton University Press (en español: <i>Cómo plantear y resolver problemas</i>, Trillas).'
PLANTILLA = 'Nequiz Medina, P. E. <i>Cuadernillos interactivos de repaso de Matemáticas I a IV</i> (CCH-UNAM): laboratorios y generadores de ejercicios que sirvieron de base.'

# ============================================================ U1 · 1.3 Relación de orden
def p13():
    c = '#1565C0'
    b = (
        f'<div class="setdef">{tex(r"a<b\;\;\text{o}\;\;a=b\;\;\text{o}\;\;a>b", True)}</div>'
        + st('Conceptos y descripciones formales')
        + tarjetas(
            tarjeta('def', 'Relación de orden en la recta numérica',
                    f'<p>Para dos números reales cualesquiera {tex("a")} y {tex("b")} se cumple exactamente una de las relaciones {tex("a<b")}, {tex("a=b")} o {tex("a>b")} (ley de tricotomía). En la recta numérica, <b>el número que está a la derecha es el mayor</b>: {tex("a<b")} significa que {tex("a")} está a la izquierda de {tex("b")}.</p><p>Entre negativos, el de mayor valor absoluto es el menor: {tex(r"-\tfrac{3}{4}<-\tfrac{1}{2}")}.</p>',
                    'OpenStax, ' + cita('prealg31', '<i>Prealgebra</i>, 3.1 «Introducción a los números enteros»') + ' (orden en la recta); ' + cita('prealg4', 'cap. 4 «Fracciones»') + '.'),
            tarjeta('def', 'Fracciones equivalentes',
                    f'<p>Dos fracciones son <b>equivalentes</b> si representan el mismo número. Propiedad: si {tex("b\\neq0")} y {tex("c\\neq0")}, entonces</p>{tex(r"\dfrac{a}{b}=\dfrac{a\cdot c}{b\cdot c}", True)}<p>Así se amplifica (multiplicar) o simplifica (dividir entre un divisor común) sin cambiar el valor.</p>',
                    'OpenStax, ' + cita('prealg4s', '<i>Prealgebra</i>, «Fracciones (Resumen)», propiedad de fracciones equivalentes') + '.'),
            tarjeta('ctx', 'Misma representación',
                    f'<ul class="mb-0"><li><b>Fracciones con el mismo denominador</b> (positivo): es mayor la de mayor numerador, {tex(r"\tfrac{5}{8}>\tfrac{3}{8}")}.</li><li><b>Decimales:</b> se comparan cifra a cifra desde la izquierda, {tex("0.62>0.6")}.</li><li><b>Porcentajes:</b> todos están sobre la misma base 100, {tex(r"65\%>62\%")}.</li></ul>'),
            tarjeta('ctx', 'Distinta representación',
                    f'<p>Primero se lleva todo a la <b>misma representación</b>: a decimal (dividiendo), a porcentaje (×100) o a fracciones con <b>común denominador</b> (el m.c.m. de los denominadores). Con denominadores positivos también sirve el criterio de productos cruzados:</p>{tex(r"\dfrac{a}{b}<\dfrac{c}{d}\iff a\cdot d<b\cdot c", True)}'),
        )
        + tarjeta('alerta', 'Error típico', f'<p class="mb-0">«{tex(r"\tfrac{1}{8}>\tfrac{1}{6}")} porque 8 es mayor que 6». Falso: con el mismo numerador, <b>más partes</b> significa partes <b>más pequeñas</b>; {tex(r"\tfrac{1}{8}=0.125<0.1\overline{6}=\tfrac{1}{6}")}.</p>')
        + explora('lab-muro', 'Explora: muro de fracciones equivalentes',
                  '<p>Cada fila divide la misma unidad en partes iguales. <b>Toca una pieza</b> (o usa Tab y Enter): se marcan con una línea todas las fracciones del muro que valen lo mismo que su borde derecho.</p>'
                  + '<div class="mx-chips"><label class="mx-sl" style="min-width:14rem"><span>Filas (denominadores hasta) <b class="v-filas">12</b></span><input type="range" class="rango s-filas" min="4" max="12" step="1" value="12" aria-label="Número de filas del muro"></label></div>'
                  + svg('Muro de fracciones con denominadores del 1 al 12', '0 0 640 420') + '<p class="mx-salida lab-msg tarjeta tarjeta--ej" aria-live="polite"></p>')
        + ejemplo('ej-orden', 'Ejemplo interactivo: compara dos cantidades en cualquier representación',
                  '<b>Propuesta inicial:</b> ¿qué es mayor, el <span class="c-x">62 %</span> de aprobados de un grupo o los <span class="c-par">5/8</span> de otro? Escribe dos cantidades como fracción (3/4), decimal (0.7), porcentaje (70%) o número mixto (1 1/2).',
                  [campo('a', 'Cantidad A', '62%', ancho='11rem'), campo('b', 'Cantidad B', '5/8', ancho='11rem')],
                  svg('Recta numérica con las dos cantidades', '0 0 640 160'),
                  ch=[('3/4 y 0.7', {'a': '3/4', 'b': '0.7'}), ('−3/4 y −1/2', {'a': '-3/4', 'b': '-1/2'}), ('2/3 y 66%', {'a': '2/3', 'b': '66%'}), ('5/12 y 7/18', {'a': '5/12', 'b': '7/18'}), ('1 1/4 y 125%', {'a': '1 1/4', 'b': '125%'})],
                  boton='Comparar')
        + ejemplo('ej-ordenar', 'Ejemplo interactivo: ordena una lista de cantidades',
                  '<b>Propuesta inicial:</b> ordena de menor a mayor los avances de cuatro equipos en un proyecto. Separa las cantidades con punto y coma (;).',
                  [campo('lista', 'Cantidades', '3/5; 0.58; 62%; 2/3', ancho='22rem')],
                  svg('Recta numérica con la lista ordenada', '0 0 640 180'),
                  ch=[('Con negativos', {'lista': '-1/2; -0.45; -3/5; 0'}), ('Mismo denominador', {'lista': '7/12; 5/12; 11/12; 1/12'}), ('Mixta', {'lista': '1 1/3; 1.3; 135%; 4/3'})],
                  boton='Ordenar')
    )
    cuerpo = leccion('a9', '9. Orden', c, '9', b, apr=9, small='Misma representación · Distinta representación · Fracciones equivalentes', codigo='MAT1-U1-A09') + ejercicios() + fuentes([
        PROG, 'OpenStax, ' + cita('prealg31', '<i>Prealgebra</i>, 3.1') + ' y ' + cita('prealg4', 'cap. 4 «Fracciones»') + ' (LibreTexts Español).',
        lt('prealg4s', 'OpenStax, <i>Prealgebra</i>, «Fracciones (Resumen)»'),
        ph('fractions-equality', 'Fracciones: Igualdades'), ph('number-line-operations', 'Recta numérica: Operaciones'), PLANTILLA])
    return pagina('materias/mat1/u1-03-relacion-de-orden.html', 'MAT1-U1-T03', '1.3 Relación de orden', '1.3 Relación de orden', A,
                  '¾ &gt; 0.7 &gt; 2⁄3', 'Tres cuartos es mayor que cero punto siete, que es mayor que dos tercios', cuerpo, 'mat1-u1-t03.js')


# ============================================================ U1 · 1.4 Operaciones
def p14():
    b10 = (
        f'<div class="setdef">{tex(r"\dfrac{a}{b}\pm\dfrac{c}{d}=\dfrac{ad\pm bc}{bd}\qquad\dfrac{a}{b}\cdot\dfrac{c}{d}=\dfrac{ac}{bd}\qquad\dfrac{a}{b}\div\dfrac{c}{d}=\dfrac{a}{b}\cdot\dfrac{d}{c}", True)}</div>'
        + st('Conceptos y descripciones formales')
        + tarjetas(
            tarjeta('def', 'Suma y resta de fracciones',
                    f'<p>Con <b>denominador común</b> se suman (o restan) los numeradores y se conserva el denominador. Con denominadores distintos, primero se escriben fracciones equivalentes con el <b>mínimo común denominador</b> (el m.c.m. de los denominadores).</p>{tex(r"\dfrac{5}{6}+\dfrac{3}{4}=\dfrac{10}{12}+\dfrac{9}{12}=\dfrac{19}{12}", True)}',
                    'OpenStax, ' + cita('prealg48', '<i>Prealgebra</i>, 4.8') + ' y ' + cita('ae17', '<i>Álgebra elemental</i>, 1.7') + '.'),
            tarjeta('def', 'Multiplicación y división de fracciones',
                    f'<p><b>Multiplicar:</b> numerador por numerador y denominador por denominador. <b>Dividir:</b> multiplicar la primera fracción por el <b>recíproco</b> de la segunda ({tex(r"\tfrac{c}{d}\neq0")}). No se necesita común denominador.</p>{tex(r"\dfrac{2}{3}\div\dfrac{4}{9}=\dfrac{2}{3}\cdot\dfrac{9}{4}=\dfrac{18}{12}=\dfrac{3}{2}", True)}',
                    'OpenStax, ' + cita('prealg49', '<i>Prealgebra</i>, 4.9, «Resumen de operaciones de fracción»') + '.'),
            tarjeta('ctx', 'Leyes de los signos',
                    f'<p>En la multiplicación y la división: signos iguales dan resultado <b>positivo</b>; signos distintos, <b>negativo</b>. Restar es sumar el opuesto: {tex("5-(-3)=5+3=8")}.</p>{tex(r"(-)(-)=(+)\qquad(-)(+)=(-)\qquad\dfrac{-a}{b}=\dfrac{a}{-b}=-\dfrac{a}{b}", True)}',
                    'OpenStax, ' + cita('prealg31', '<i>Prealgebra</i>, cap. 3 «Enteros»') + '.'),
            tarjeta('ctx', 'Decimales y números mixtos',
                    f'<p>Un decimal finito se puede escribir como fracción sobre una potencia de 10 ({tex(r"0.25=\tfrac{25}{100}=\tfrac{1}{4}")}) y un número mixto como fracción impropia ({tex(r"2\tfrac{1}{3}=\tfrac{7}{3}")}) para operar de forma exacta.</p>'),
        )
        + explora('lab-area', 'Explora: modelo de área de la multiplicación y barras de la suma',
                  '<div class="mx-grid2"><div><div class="ctl"></div><div class="mbtn-grupo d-flex flex-wrap gap-2 mt-2" role="group" aria-label="Operación a modelar"><button type="button" class="mbtn on" data-op="mul" aria-pressed="true">× Multiplicar</button><button type="button" class="mbtn" data-op="sum" aria-pressed="false">+ Sumar</button></div></div><div>'
                  + svg('Modelo gráfico de la operación entre dos fracciones', '0 0 640 330') + '</div></div><div class="mx-resumen" aria-live="polite"></div>')
        + ejemplo('ej-op', 'Ejemplo interactivo: una sola operación, paso a paso',
                  '<b>Propuesta inicial:</b> en una receta se usan <span class="c-x">3/4</span> de taza de avena y se agrega <span class="c-par">2/3</span> de taza más. ¿Cuánta avena hay? Cambia la operación o los números (enteros, negativos, decimales o fracciones).',
                  [campo('a', 'Número A', '3/4', ancho='9rem'), campo('op', 'Operación', [('+', 'Suma (+)'), ('-', 'Resta (−)'), ('*', 'Multiplicación (×)'), ('/', 'División (÷)')], 'select'), campo('b', 'Número B', '2/3', ancho='9rem')],
                  svg('Barras de la operación', '0 0 640 170'),
                  ch=[('−5/6 − 3/4', {'a': '-5/6', 'op': '-', 'b': '3/4'}), ('2.5 × −4/5', {'a': '2.5', 'op': '*', 'b': '-4/5'}), ('1 1/2 ÷ 3/8', {'a': '1 1/2', 'op': '/', 'b': '3/8'}), ('−7 ÷ −14', {'a': '-7', 'op': '/', 'b': '-14'})])
    )
    b11 = (
        f'<div class="setdef">{tex(r"(\;)\;\to\;a^n,\;\sqrt[n]{a}\;\to\;\times\;\div\;\to\;+\;-", True)}</div>'
        + st('Conceptos y descripciones formales')
        + tarjetas(
            tarjeta('def', 'Jerarquía (orden) de las operaciones',
                    '<ol class="mb-0"><li><b>Signos de agrupación</b> ( ), [ ], { } y la barra de fracción: se resuelve lo de adentro primero.</li><li><b>Potencias y raíces.</b></li><li><b>Multiplicaciones y divisiones</b>, de izquierda a derecha.</li><li><b>Sumas y restas</b>, de izquierda a derecha.</li></ol>',
                    'OpenStax, ' + cita('ae17', '<i>Álgebra elemental</i>, 1.7') + ' (orden de las operaciones con fracciones).'),
            tarjeta('alerta', 'Errores típicos',
                    f'<ul class="mb-0"><li>{tex("8-2\\cdot3")} no es {tex("6\\cdot3")}: primero la multiplicación, {tex("8-6=2")}.</li><li>{tex("-3^2=-9")}, pero {tex("(-3)^2=9")}: el exponente solo afecta a lo que toca.</li><li>{tex("12\\div4\\cdot3=9")} (de izquierda a derecha), no {tex("1")}.</li></ul>'),
        )
        + ejemplo('ej-jer', 'Ejemplo interactivo: evalúa tu propia secuencia de operaciones',
                  '<b>Propuesta inicial:</b> escribe una expresión con números enteros, decimales o fracciones (3/4 se lee como fracción), los signos + − * / ^ y paréntesis. Cada paso indica qué regla de la jerarquía se aplicó.',
                  [campo('expr', 'Expresión', '3/4 + 2*(1/2 - 5/6)^2 - 1', ancho='26rem')],
                  ch=[('Enteros', {'expr': '18 - 4*(7 - 2)^2 / 10'}), ('Negativos', {'expr': '-3*(2 - 6) + 12/(-4)'}), ('Fracciones', {'expr': '(2/3 - 1/4) / (5/6) + 1/2'}), ('Izq. a der.', {'expr': '12 / 4 * 3 - 2^3'})],
                  boton='Evaluar')
    )
    cuerpo = (leccion('a10', '10. Una operación', '#2E7D32', '10', b10, apr=10, small='Suma, resta, multiplicación y división de racionales', codigo='MAT1-U1-A10')
              + leccion('a11', '11. Secuencias', '#EF6C00', '11', b11, apr=11, small='Jerarquía de las operaciones', codigo='MAT1-U1-A11')
              + ejercicios() + fuentes([PROG, lt('prealg48', 'OpenStax, <i>Prealgebra</i>, 4.8 «Suma y resta fracciones con diferentes denominadores (Parte 1)»'),
                                        lt('prealg49', 'OpenStax, <i>Prealgebra</i>, 4.9 «… (Parte 2)», resumen de operaciones'),
                                        lt('ae17', 'OpenStax, <i>Álgebra elemental</i>, 1.7 «Suma y resta fracciones»'),
                                        lt('prealg31', 'OpenStax, <i>Prealgebra</i>, 3.1 «Introducción a los números enteros»'),
                                        ph('fractions-intro', 'Fracciones: Intro'), ph('number-line-operations', 'Recta numérica: Operaciones'), PLANTILLA]))
    return pagina('materias/mat1/u1-04-operaciones-de-suma-resta-multiplicacion-y-division.html', 'MAT1-U1-T04', '1.4 Operaciones de suma, resta, multiplicación y división',
                  '1.4 Operaciones de suma, resta, multiplicación y división', A, '+ − × ÷', 'Suma, resta, multiplicación y división', cuerpo, 'mat1-u1-t04.js')


# ============================================================ U1 · 1.5 Potencias
def p15():
    b = (
        f'<div class="setdef">{tex(r"a^n=\underbrace{a\cdot a\cdots a}_{n\ \text{factores}}\qquad a^{-n}=\dfrac{1}{a^n}\qquad a^{\frac{m}{n}}=\sqrt[n]{a^m}", True)}</div>'
        + st('Conceptos y descripciones formales')
        + tarjetas(
            tarjeta('def', 'Potencia de exponente natural',
                    f'<p>{tex("a^n")} (con {tex("n")} natural) es el producto de {tex("n")} factores iguales a la <b>base</b> {tex("a")}: {tex(r"2^5=2\cdot2\cdot2\cdot2\cdot2=32")}. De esa definición se deducen las leyes:</p>{tex(r"a^m\cdot a^n=a^{m+n}\qquad (a^m)^n=a^{mn}\qquad (ab)^n=a^nb^n", True)}',
                    'OpenStax, ' + cita('prealg102', '<i>Prealgebra</i>, 10.2 «Usar propiedades de multiplicación de exponentes»') + '.'),
            tarjeta('def', 'Exponentes cero y negativos',
                    f'<p>Para que la ley del cociente {tex(r"\tfrac{a^m}{a^n}=a^{m-n}")} siga valiendo se define, con {tex(r"a\neq0")}:</p>{tex(r"a^0=1\qquad a^{-n}=\dfrac{1}{a^n}\qquad \left(\dfrac{a}{b}\right)^{-n}=\left(\dfrac{b}{a}\right)^{n}", True)}',
                    'OpenStax, ' + cita('prealg108', '<i>Prealgebra</i>, 10.8') + ' y ' + cita('ae67', '<i>Álgebra elemental</i>, 6.7 «Exponentes enteros»') + '.'),
            tarjeta('def', 'Exponentes fraccionarios y radicales',
                    f'<p>{tex(r"\sqrt[n]{a}")} es el número cuya potencia {tex("n")} es {tex("a")} (si {tex("n")} es par se toma {tex(r"a\ge0")} y la raíz no negativa). Se define</p>{tex(r"a^{\frac{1}{n}}=\sqrt[n]{a}\qquad a^{\frac{m}{n}}=\left(\sqrt[n]{a}\right)^m=\sqrt[n]{a^m}", True)}',
                    'OpenStax, ' + cita('ae98', '<i>Álgebra elemental</i>, 9.8 «Exponentes racionales»') + '.'),
            tarjeta('alerta', 'Cuidado con los signos y las sumas',
                    f'<ul class="mb-0"><li>{tex("-2^4=-16")} pero {tex("(-2)^4=16")}.</li><li>{tex("2^{-3}")} es positivo: {tex(r"\tfrac{1}{8}")}; el exponente negativo no cambia el signo.</li><li>{tex(r"(a+b)^2\neq a^2+b^2")} y {tex(r"\sqrt{a+b}\neq\sqrt{a}+\sqrt{b}")}.</li></ul>'),
        )
        + explora('lab-escalera', 'Explora: la escalera de las potencias',
                  '<p>Mueve el exponente: <b>cada paso a la derecha multiplica por la base</b> y <b>cada paso a la izquierda divide entre ella</b>. Así se justifica por qué {0} y {1}.</p>'.format(tex('a^0=1'), tex(r'a^{-n}=\tfrac{1}{a^n}'))
                  + '<div class="mx-grid2"><div class="ctl"></div><div>' + svg('Valores de las potencias de una base', '0 0 640 300') + '</div></div><div class="mx-resumen" aria-live="polite"></div>')
        + ejemplo('ej-leyes', 'Ejemplo interactivo: leyes de los exponentes con factores visibles',
                  '<b>Propuesta inicial:</b> simplifica {0}. Elige otra ley y cambia la base y los exponentes (enteros de −6 a 8).'.format(tex(r'\dfrac{2^{5}\cdot 2^{3}}{2^{6}}')),
                  [campo('ley', 'Ley', [('cociente', 'Producto y cociente: aᵐ·aⁿ / aᵖ'), ('producto', 'Producto: aᵐ · aⁿ'), ('potencia', 'Potencia de potencia: (aᵐ)ⁿ'), ('negativo', 'Exponente negativo: a⁻ⁿ'), ('pprod', 'Potencia de un producto: (a·b)ⁿ')], 'select'),
                   campo('a', 'Base a', '2', 'number', ancho='7rem', min='-9', max='12', step='1'), campo('m', 'm', '5', 'number', ancho='6rem', min='-6', max='8', step='1'),
                   campo('n', 'n', '3', 'number', ancho='6rem', min='-6', max='8', step='1'), campo('p', 'p (o b)', '6', 'number', ancho='7rem', min='-6', max='12', step='1')],
                  boton='Simplificar')
        + ejemplo('ej-rad', 'Ejemplo interactivo: radicales y exponentes fraccionarios',
                  '<b>Propuesta inicial:</b> calcula {0} y simplifica {1}. Cambia el radicando, el índice o el exponente fraccionario.'.format(tex(r'8^{\frac{2}{3}}'), tex(r'\sqrt{72}')),
                  [campo('b', 'Base / radicando', '8', 'number', ancho='9rem', min='1', max='10000', step='1'), campo('m', 'Numerador m', '2', 'number', ancho='8rem', min='-6', max='6', step='1'),
                   campo('n', 'Índice n', '3', 'number', ancho='7rem', min='2', max='6', step='1'), campo('r', 'Raíz a simplificar √', '72', 'number', ancho='10rem', min='2', max='100000', step='1')],
                  svg('Factorización del radicando en grupos', '0 0 640 150'), boton='Calcular')
    )
    cuerpo = leccion('a12', '12. Potencias', '#6A1B9A', '12', b, apr=12, small='Exponentes positivos, negativos y fraccionarios', codigo='MAT1-U1-A12') + ejercicios() + fuentes([
        PROG, lt('prealg102', 'OpenStax, <i>Prealgebra</i>, 10.2 «Usar propiedades de multiplicación de exponentes (Parte 1)»'),
        lt('prealg108', 'OpenStax, <i>Prealgebra</i>, 10.8 «Exponentes enteros y notación científica (Parte 1)»'),
        lt('ae67', 'OpenStax, <i>Álgebra elemental</i>, 6.7 «Exponentes enteros y notación científica»'),
        lt('ae98', 'OpenStax, <i>Álgebra elemental</i>, 9.8 «Exponentes racionales»'), PLANTILLA])
    return pagina('materias/mat1/u1-05-operaciones-con-potencias-exponentes-positivos-negativos.html', 'MAT1-U1-T05', '1.5 Operaciones con potencias',
                  '1.5 Operaciones con potencias: exponentes positivos, negativos y fraccionarios', A, 'aᵐ · aⁿ = aᵐ⁺ⁿ', 'a a la m por a a la n es igual a a a la m más n', cuerpo, 'mat1-u1-t05.js')


# ============================================================ U1 · 1.6 Significado contextual
def p16():
    b = (
        f'<div class="setdef">{tex(r"\text{situación}\;\longrightarrow\;\text{operación}\;\longrightarrow\;\text{resultado con unidades}", True)}</div>'
        + st('Conceptos y descripciones formales')
        + tarjeta('def', 'Qué significa cada operación en un contexto',
                  '<div class="tabla-wrap"><table class="tabla-eq"><thead><tr><th>Operación</th><th>Situaciones que modela</th></tr></thead><tbody>'
                  '<tr><td>Suma</td><td>Juntar, agregar, aumentar, ganancias, subir la temperatura.</td></tr>'
                  '<tr><td>Resta</td><td>Quitar, comparar (¿cuánto más?, ¿cuánto falta?), deudas, bajar la temperatura, diferencias de altitud.</td></tr>'
                  f'<tr><td>Multiplicación</td><td>Sumas repetidas, precio por cantidad, áreas, «la fracción <i>de</i> una cantidad» ({tex(r"\tfrac{2}{5}")} de 300 = {tex(r"\tfrac{2}{5}\cdot300")}), porcentajes.</td></tr>'
                  f'<tr><td>División</td><td>Repartir en partes iguales, ¿cuántas veces cabe?, precio unitario, rapidez ({tex(r"\tfrac{\text{km}}{\text{h}}")}).</td></tr>'
                  '<tr><td>Potenciación</td><td>Áreas de cuadrados y volúmenes de cubos, crecimiento que se duplica o triplica, interés compuesto.</td></tr>'
                  '<tr><td>Radicación</td><td>Obtener el lado de un cuadrado conociendo su área, o la arista de un cubo conociendo su volumen.</td></tr></tbody></table></div>',
                  'Programa de Estudio de Matemáticas I (2024), Unidad 1, temática y estrategias; OpenStax, ' + cita('prealg49', '<i>Prealgebra</i>, 4.9') + '.')
        + explora('lab-que-op', 'Explora: ¿qué operación modela la situación?',
                  '<p>Lee la situación y elige la operación. Se explica la acción que la delata y se resuelve.</p><div class="mx-resumen" data-out="sit" aria-live="polite"></div><div class="mx-chips" role="group" aria-label="Operaciones" data-out="ops"></div><p class="lab-msg" aria-live="polite"></p><button type="button" class="btn-lab btn-lab--sec" data-accion="otra">↻ Otra situación</button>')
        + explora('lab-barra', 'Explora: modelo de barra para «la fracción de una cantidad»',
                  '<div class="mx-grid2"><div class="ctl"></div><div>' + svg('Barra dividida en partes iguales', '0 0 640 190') + '</div></div><div class="mx-resumen" aria-live="polite"></div>')
        + ejemplo('ej-ctx', 'Ejemplo interactivo: traduce el contexto y resuelve',
                  '<b>Propuesta inicial:</b> se tienen <span class="c-par">6</span> L de agua de jamaica y se sirven vasos de <span class="c-x">3/8</span> L. ¿Cuántos vasos se llenan? Elige otra situación y cambia sus datos; los pasos señalan la acción, la operación y el significado del resultado.',
                  [campo('tipo', 'Situación', [('reparte', 'Repartir: ¿cuántas veces cabe?'), ('fraccion', 'Fracción de una cantidad'), ('temp', 'Cambios de temperatura (enteros)'), ('area', 'Área de un cuadrado y su lado'), ('mixta', 'Más de una operación: compra con descuento')], 'select'),
                   campo('d1', 'Dato 1', '6', ancho='8rem'), campo('d2', 'Dato 2', '3/8', ancho='8rem'), campo('d3', 'Dato 3', '0', ancho='8rem')],
                  boton='Resolver')
    )
    cuerpo = leccion('a13', '13. Contexto', '#00838F', '13', b, apr=13, small='Una sola operación y más de una operación', codigo='MAT1-U1-A13') + ejercicios() + fuentes([
        PROG, lt('prealg49', 'OpenStax, <i>Prealgebra</i>, 4.9, resumen de operaciones de fracción'), lt('prealg31', 'OpenStax, <i>Prealgebra</i>, 3.1 «Introducción a los números enteros»'),
        POLYA, ph('fractions-intro', 'Fracciones: Intro'), PLANTILLA])
    return pagina('materias/mat1/u1-06-significado-contextual-de-las-operaciones.html', 'MAT1-U1-T06', '1.6 Significado contextual de las operaciones',
                  '1.6 Significado contextual de las operaciones', A, '¿juntar, quitar, repartir?', 'Juntar, quitar o repartir', cuerpo, 'mat1-u1-t06.js')


# ============================================================ U1 · 1.7 Problemas de aplicación
def p17():
    b = (
        f'<div class="setdef">{tex(r"\text{Comprender}\to\text{Planear}\to\text{Ejecutar}\to\text{Examinar}", True)}</div>'
        + st('Conceptos y descripciones formales')
        + tarjetas(
            tarjeta('def', 'Las cuatro fases de Pólya',
                    '<ol class="mb-0"><li><b>Comprender el problema:</b> ¿qué se pide?, ¿qué datos hay?, ¿con qué unidades?</li><li><b>Concebir un plan:</b> ¿qué operaciones modelan la situación?, ¿conozco un problema parecido?, ¿sirve un dibujo o una tabla?</li><li><b>Ejecutar el plan:</b> realizar las operaciones con cuidado, paso a paso.</li><li><b>Examinar la solución:</b> ¿es razonable?, ¿se puede comprobar por otro camino?</li></ol>', POLYA),
            tarjeta('ctx', 'Heurísticas útiles',
                    f'<ul class="mb-0"><li>Hacer un diagrama de barras o una tabla.</li><li>Resolver primero un caso con números más sencillos.</li><li>Trabajar hacia atrás desde lo que se pide.</li><li>Estimar antes de calcular: si un descuento da un precio mayor que el original, algo está mal.</li></ul>',
                    'Programa de Estudio de Matemáticas I (2024), Unidad 1, propósito: «aplicando algunas heurísticas».'),
        )
        + explora('lab-desc', 'Explora: ¿dos descuentos seguidos equivalen a sumarlos?',
                  '<div class="mx-grid2"><div class="ctl"></div><div>' + svg('Barras de precio con descuentos sucesivos', '0 0 640 230') + '</div></div><div class="mx-resumen" aria-live="polite"></div>')
        + ejemplo('ej-polya', 'Ejemplo interactivo: un problema con las cuatro fases',
                  '<b>Propuesta inicial:</b> un tinaco de <span class="c-par">1100</span> L está a <span class="c-x">3/4</span> de su capacidad y se consume <span class="c-x">2/5</span> del agua que contenía. ¿Cuántos litros quedan? Elige otro problema y cambia los datos.',
                  [campo('tipo', 'Problema', [('tinaco', 'Tinaco: fracción de fracción'), ('receta', 'Receta: cambio de porciones'), ('desc', 'Precio con dos descuentos'), ('temp', 'Temperaturas en una sierra'), ('ahorro', 'Ahorro semanal y meta')], 'select'),
                   campo('d1', 'Dato 1', '1100', ancho='8rem'), campo('d2', 'Dato 2', '3/4', ancho='8rem'), campo('d3', 'Dato 3', '2/5', ancho='8rem')],
                  boton='Resolver con Pólya')
    )
    cuerpo = leccion('a14', '14. Problemas', '#BF360C', '14', b, apr=14, small='Problemas aritméticos en varios contextos', codigo='MAT1-U1-A14') + ejercicios() + fuentes([
        PROG, POLYA, lt('prealg49', 'OpenStax, <i>Prealgebra</i>, 4.9'), lt('prealg8', 'OpenStax, <i>Prealgebra</i>, cap. 8 (estrategia para resolver problemas de aplicación)'), PLANTILLA])
    return pagina('materias/mat1/u1-07-problemas-de-aplicacion.html', 'MAT1-U1-T07', '1.7 Problemas de aplicación', '1.7 Problemas de aplicación', A,
                  'comprender → planear → ejecutar → examinar', 'Comprender, planear, ejecutar y examinar', cuerpo, 'mat1-u1-t07.js')


PAGINAS = [p13, p14, p15, p16, p17]



# ============================================================ U1 · 1.1 (ampliación: aprendizajes 4, 5 y 6 + ejercicios)
INI, FIN = '<!-- AMPLIACION-A4-A6:INICIO -->', '<!-- AMPLIACION-A4-A6:FIN -->'
MOSER = LT + 'Combinatoria_y_Matematicas_Discretas/Una_introducci%C3%B3n_a_la_teor%C3%ADa_de_los_n%C3%BAmeros_(Moser)/01%3A_Cap%C3%ADtulos/1.04%3A_N%C3%BAmeros_irracionales'
TRADLER = LT + 'Precalculo_y_Trigonometria/Prec%C3%A1lculo_(Tradler_y_Carley)/01%3A_El_valor_absoluto/1.01%3A_Antecedentes_respecto_a_los_n%C3%BAmeros'
EUCLID = 'https://mathshistory.st-andrews.ac.uk/Biographies/Euclid/'


def p11():
    a4 = (f'<div class="setdef">{tex(r"\mathbb{I}=\left\{x\in\mathbb{R}\;:\;x\neq\dfrac{p}{q}\ \text{con}\ p,q\in\mathbb{Z},\ q\neq0\right\}", True)}</div>'
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Número irracional',
                      f'<p>Un número es <b>irracional</b> si <b>no</b> puede escribirse como cociente de dos enteros. Su expresión decimal es <b>infinita y no periódica</b>: nunca termina y ningún bloque de cifras se repite indefinidamente.</p><p>Ejemplos: {tex(r"\sqrt{2}=1.41421\ldots")}, {tex(r"\sqrt{3}")}, {tex(r"\pi=3.14159\ldots")}, {tex(r"0.1010010001\ldots")}.</p>',
                      'OpenStax, ' + cita('prealg71', '<i>Prealgebra</i>, 7.1 «Números racionales e irracionales»') + '.'),
              tarjeta('def', 'Raíces que no son exactas',
                      f'<p>Si un número natural {tex("n")} <b>no</b> es cuadrado perfecto, {tex(r"\sqrt{n}")} es irracional. La diagonal de un cuadrado de lado 1 mide {tex(r"\sqrt{2}")}: una longitud que ninguna fracción expresa exactamente.</p>',
                      enlace(MOSER, 'L. Moser, <i>Una introducción a la teoría de los números</i>, 1.4 «Números irracionales»') + '.'),
              tarjeta('alerta', 'Aproximación no es igualdad',
                      f'<p class="mb-0">{tex(r"\tfrac{22}{7}=3.\overline{142857}")} es racional: solo se <b>aproxima</b> a {tex(r"\pi")}. Del mismo modo {tex("1.414")} es racional y {tex(r"1.414^2=1.999396\neq2")}.</p>'),
              tarjeta('ctx', 'Contexto histórico',
                      '<p class="mb-0">La escuela pitagórica descubrió que la diagonal y el lado de un cuadrado no tienen una medida común: fue el primer encuentro con magnitudes inconmensurables, que hoy llamamos irracionales.</p>',
                      enlace(MOSER, 'Moser, 1.4') + '.'),
          )
          + explora('lab-raiz2', 'Explora: ¿cuántas cifras tiene √2? Encierra el número',
                    '<p>Cada cifra nueva encierra a la raíz entre dos decimales cuyo cuadrado queda por debajo y por encima del radicando. El intervalo se hace 10 veces más pequeño, pero <b>nunca</b> se llega a un decimal exacto ni periódico.</p>'
                    + '<div class="mx-grid2"><div class="ctl"></div><div>' + svg('Intervalos encajados que encierran la raíz cuadrada', '0 0 640 260') + '</div></div><div class="mx-resumen" aria-live="polite"></div>')
          + ejemplo('ej-irr', 'Ejemplo interactivo: ¿la raíz de n es racional o irracional?',
                    '<b>Propuesta inicial:</b> decide si {0} es irracional y aproxímala con 4 cifras decimales. Prueba con otros naturales (por ejemplo 49, 50, 200, 1024).'.format(tex(r'\sqrt{2}')),
                    [campo('n', 'Natural n', '2', 'number', ancho='8rem', min='1', max='100000', step='1'), campo('d', 'Cifras decimales', '4', 'number', ancho='8rem', min='1', max='6', step='1')],
                    ch=[('√49', {'n': '49', 'd': '3'}), ('√50', {'n': '50', 'd': '4'}), ('√3', {'n': '3', 'd': '5'}), ('√1024', {'n': '1024', 'd': '2'})], boton='Analizar'))
    a5 = (f'<div class="setdef">{tex(r"\mathbb{R}=\mathbb{Q}\cup\mathbb{I}\qquad \mathbb{Q}\cap\mathbb{I}=\varnothing\qquad \mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R}", True)}</div>'
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Números reales',
                      '<p>Los <b>reales</b> son la unión de los racionales y los irracionales. Ningún número es a la vez racional e irracional. A cada número real le corresponde un punto de la recta numérica y a cada punto de la recta, un número real.</p>',
                      enlace(TRADLER, 'Tradler y Carley, <i>Precálculo</i>, 1.1') + '; OpenStax, ' + cita('prealg71', '<i>Prealgebra</i>, 7.1') + '.'),
              tarjeta('ctx', 'Por qué importan',
                      f'<p class="mb-0">Las medidas (longitudes, áreas, tiempos) pueden tomar cualquier valor real. En los reales siempre se puede sumar, restar, multiplicar y dividir entre un número distinto de cero; pero {tex(r"\sqrt{-4}")} <b>no</b> es real.</p>'),
          )
          + ejemplo('ej-reales', 'Ejemplo interactivo: clasifica y ubica números reales en la recta',
                    '<b>Propuesta inicial:</b> clasifica y ordena la lista. Separa con punto y coma; puedes usar fracciones (3/4), decimales, √ (o sqrt) y π (o pi). Se analizan expresiones sencillas como 2√3, −√5/2 o π/4.',
                    [campo('lista', 'Números', '√2; 7/5; π/2; -1; 1.5', ancho='24rem')],
                    svg('Recta numérica con los números reales ordenados', '0 0 640 190'),
                    ch=[('Raíces', {'lista': '√9; √8; -√4; √0.25'}), ('Cerca de π', {'lista': 'π; 22/7; 3.14; √10'}), ('Mezcla', {'lista': '-3/4; -√2/2; 0; 0.7; √3'})], boton='Clasificar'))
    a6 = (f'<div class="setdef">{tex(r"\text{M.C.D.}(a,b)\cdot\text{m.c.m.}(a,b)=a\cdot b", True)}</div>'
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Primos y factorización',
                      f'<p>Un número <b>primo</b> tiene exactamente dos divisores: 1 y él mismo (2, 3, 5, 7, 11, …). Todo natural mayor que 1 se escribe de forma única como producto de primos (<b>teorema fundamental de la aritmética</b>): {tex(r"360=2^3\cdot3^2\cdot5")}.</p>',
                      'OpenStax, ' + cita('prealg48', '<i>Prealgebra</i>, 4.8') + ' (mínimo común múltiplo).'),
              tarjeta('def', 'M.C.D. y m.c.m.',
                      '<p><b>Máximo Común Divisor:</b> el mayor número que divide a todos; producto de los primos <b>comunes</b> con su <b>menor</b> exponente. Sirve para <i>repartir o cortar en partes iguales lo más grandes posible</i>.</p><p><b>mínimo común múltiplo:</b> el menor múltiplo común; producto de <b>todos</b> los primos con su <b>mayor</b> exponente. Sirve para <i>sucesos que se repiten</i> y para el común denominador.</p>'),
              tarjeta('ctx', 'Algoritmo de Euclides',
                      f'<p class="mb-0">Descrito en el libro VII de los <i>Elementos</i>: {tex(r"\text{M.C.D.}(a,b)=\text{M.C.D.}(b,r)")}, donde {tex("r")} es el residuo de {tex(r"a\div b")}. Se repite hasta obtener residuo 0; el último divisor es el M.C.D.</p>',
                      enlace(EUCLID, 'O\'Connor y Robertson, «Euclid of Alexandria», MacTutor, Universidad de St Andrews') + '.'),
          )
          + ejemplo('ej-mcd', 'Ejemplo interactivo: factores primos en un diagrama de Venn',
                    '<b>Propuesta inicial:</b> dos listones de <span class="c-x">84</span> cm y <span class="c-par">120</span> cm se cortan en trozos iguales lo más largos posible; y dos alarmas suenan cada 84 y 120 s, ¿cuándo coinciden? Cambia los números (2 a 9999).',
                    [campo('a', 'Número a', '84', 'number', ancho='8rem', min='2', max='9999', step='1'), campo('b', 'Número b', '120', 'number', ancho='8rem', min='2', max='9999', step='1')],
                    svg('Diagrama de Venn de los factores primos', '0 0 640 260'),
                    ch=[('12 y 18', {'a': '12', 'b': '18'}), ('35 y 64 (coprimos)', {'a': '35', 'b': '64'}), ('360 y 756', {'a': '360', 'b': '756'})], boton='Calcular'))
    bloque = (INI + '\n'
              + leccion('a4', '4. 𝕀 Irracionales', '#BF360C', '𝕀', a4, apr=4, small='Decimales infinitos no periódicos', codigo='MAT1-U1-A04')
              + leccion('a5', '5. ℝ Reales', '#6A1B9A', 'ℝ', a5, apr=5, small='Racionales e irracionales en la recta', codigo='MAT1-U1-A05')
              + leccion('a6', '6. m.c.m. y M.C.D.', '#EF6C00', '6', a6, apr=6, small='Mínimo común múltiplo y Máximo Común Divisor', codigo='MAT1-U1-A06')
              + ejercicios() + '\n' + FIN + '\n')
    f = R / 'materias/mat1/u1-01-significado-de-los-numeros.html'
    s = f.read_text(encoding='utf-8')
    if INI in s:
        s = s[:s.index(INI)] + s[s.index(FIN) + len(FIN) + 1:]
    k = s.index('<section id="fuentes"')
    s = s[:k] + bloque + '      ' + s[k:]
    extra = [lt('prealg48', 'OpenStax, <i>Prealgebra</i>, 4.8 (mínimo común múltiplo)'),
             'O\'Connor, J. J. y Robertson, E. F. ' + enlace(EUCLID, '«Euclid of Alexandria»') + '. MacTutor History of Mathematics, Universidad de St Andrews (algoritmo de Euclides).', PLANTILLA]
    for e in extra:
        if e not in s:
            s = s.replace('      </ol>\n      </section>', f'        <li>{e}</li>\n      </ol>\n      </section>', 1)
    if 'bootstrap-icons' not in s:
        s = s.replace('<link href="https://cdn.jsdelivr.net/npm/katex', '<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">\n  <link href="https://cdn.jsdelivr.net/npm/katex', 1)
    if 'motor-mat.js' not in s:
        s = s.replace('<script src="../../js/labs/mat1-u1-t01.js"></script>', '<script src="../../js/labs/motor-mat.js"></script>\n  <script src="../../js/labs/mat1-u1-t01.js"></script>')
    f.write_text(s, encoding='utf-8')
    return str(f.relative_to(R))


PAGINAS.insert(0, p11)



# ============================================================ U2 · Variación y funciones lineales
FN_DEF = ('OpenStax, ' + cita('pc21', '<i>Precálculo 2ed</i>, 2.1 «Funciones lineales»') + '; ' + cita('at41', '<i>Álgebra y trigonometría</i>, 4.1') + ' (LibreTexts Español).')


def p21():
    b = (f'<div class="setdef">{tex(r"\text{magnitud independiente}\;\xrightarrow{\text{determina}}\;\text{magnitud dependiente}", True)}</div>'
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Magnitud, variable y variación',
                     '<p>Una <b>magnitud</b> es una propiedad que se puede medir (tiempo, distancia, volumen, costo). Cuando en una situación una magnitud toma distintos valores la llamamos <b>variable</b>. Hay <b>variación entre dos magnitudes</b> cuando el cambio de una provoca un cambio en la otra: el agua de un tinaco cambia con el tiempo de llenado; el costo de un viaje, con los kilómetros.</p>',
                     'Programa de Estudio de Matemáticas I (2024), Unidad 2, propósito y estrategias; ' + FN_DEF),
             tarjeta('def', 'Cómo describir la relación',
                     '<ul class="mb-0"><li>¿Qué magnitudes intervienen y en qué <b>unidades</b> se miden?</li><li>¿Cuál depende de cuál?</li><li>Cuando una <b>aumenta</b>, ¿la otra aumenta o disminuye?</li><li>Si la primera aumenta siempre en la misma cantidad, ¿los <b>incrementos</b> de la segunda son constantes o cambian?</li></ul>'),
             tarjeta('ctx', 'En el CCH', '<p class="mb-0">El tinaco de la azotea, la batería del celular que se descarga durante la clase, la vela que se consume, el área de un huerto cuadrado que crece con su lado: en todas hay dos magnitudes que cambian juntas.</p>'),
             tarjeta('alerta', 'No toda variación es lineal', f'<p class="mb-0">En el área del cuadrado, si el lado aumenta de 1 en 1 el área aumenta 3, 5, 7, …: los incrementos <b>no</b> son constantes ({tex("A=\\ell^2")}).</p>'),
         )
         + explora('lab-tinaco', 'Explora: el tinaco que se llena (animación)',
                   '<div class="mx-grid2"><div><div class="ctl"></div><div class="d-flex flex-wrap gap-2 mt-2"><button type="button" class="btn-lab" data-accion="play">⏵ Llenar</button><button type="button" class="btn-lab btn-lab--sec" data-accion="reset">Reiniciar</button></div><div class="tabla-mini mt-2"></div></div><div>'
                   + svg('Tinaco que se llena y gráfica del volumen contra el tiempo', '0 0 640 300') + '</div></div><div class="mx-resumen" aria-live="polite"></div>')
         + ejemplo('ej-situ', 'Ejemplo interactivo: identifica las variables y su relación',
                   '<b>Propuesta inicial:</b> un taxi cobra un banderazo de <span class="c-par">$15</span> y <span class="c-par">$9</span> por kilómetro. Elige otra situación o cambia los dos parámetros; los pasos identifican las magnitudes, su dependencia y cómo varían.',
                   [campo('tipo', 'Situación', [('taxi', 'Taxi: costo y distancia'), ('bateria', 'Batería del celular que se descarga'), ('vela', 'Vela que se consume'), ('cuadrado', 'Área de un cuadrado y su lado'), ('reparto', 'Reparto de un premio entre ganadores')], 'select'),
                    campo('p1', 'Parámetro 1', '15', ancho='9rem'), campo('p2', 'Parámetro 2', '9', ancho='9rem')],
                   svg('Gráfica de la relación entre las dos magnitudes', '0 0 640 300'), boton='Analizar'))
    cuerpo = leccion('a1', '1. Variables', '#1565C0', '1', b, apr=1, small='Variación entre dos magnitudes', codigo='MAT1-U2-A01') + ejercicios() + fuentes([PROG, lt('at41', 'OpenStax, <i>Álgebra y trigonometría</i>, 4.1 «Funciones lineales»'), 'OpenStax. ' + enlace(U['pc21'], '<i>Precálculo 2ed</i>, 2.1 «Funciones lineales»') + '.', ph('graphing-lines', 'Graficando Rectas'), PLANTILLA])
    return pagina('materias/mat1/u2-01-variacion-entre-dos-magnitudes.html', 'MAT1-U2-T01', '2.1 Variación entre dos magnitudes', '2.1 Variación entre dos magnitudes', A, 'tiempo ↗ · volumen ↗', 'Cuando el tiempo aumenta, el volumen aumenta', cuerpo, 'mat1-u2-t01.js')


def p22():
    b = (f'<div class="setdef">{tex(r"y=f(x):\quad \color{#1565C0}{x}\ \text{independiente (eje horizontal)},\ \ \color{#2E7D32}{y}\ \text{dependiente (eje vertical)}", True)}</div>'
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Variable independiente', f'<p>Es la que se <b>elige o cambia libremente</b> (tiempo, kilómetros, número de artículos). Se representa con {tex("x")} en el <b>eje horizontal</b>. También se le llama <i>entrada</i>.</p>', FN_DEF),
             tarjeta('def', 'Variable dependiente', f'<p>Su valor queda <b>determinado</b> por el de la independiente (costo, distancia, volumen). Se representa con {tex("y")} en el <b>eje vertical</b>. También se le llama <i>salida</i>; se escribe {tex("y=f(x)")}: «{tex("y")} depende de {tex("x")}».</p>', FN_DEF),
             tarjeta('ctx', 'Pregunta clave', '<p class="mb-0">«¿Cuál de las dos cantidades <b>depende</b> de la otra?» Lee la frase: «el <b>costo depende</b> de los kilómetros», «la <b>temperatura</b> del café <b>depende</b> del tiempo que pasa».</p>'),
             tarjeta('alerta', 'Restricciones', f'<p class="mb-0">No todo valor de {tex("x")} tiene sentido: el número de personas no puede ser negativo ni fraccionario, y en {tex(r"y=\tfrac{60}{x}")} no se permite {tex(r"\color{#C62828}{x=0}")}.</p>'),
         )
         + explora('lab-clasif', 'Explora: ¿cuál es la independiente?',
                   '<p>Toca la magnitud que se elige libremente; la otra pasará al eje vertical.</p><div class="mx-resumen" data-out="sit"></div><div class="mx-chips" data-out="ops" role="group" aria-label="Magnitudes"></div><p class="lab-msg" aria-live="polite"></p>'
                   + svg('Ejes con las variables asignadas', '0 0 640 230') + '<button type="button" class="btn-lab btn-lab--sec mt-2" data-accion="otra">↻ Otra situación</button>')
         + ejemplo('ej-maq', 'Ejemplo interactivo: máquina de entrada (x) y salida (y)',
                   '<b>Propuesta inicial:</b> la regla «multiplica por 3 y suma 2» con las entradas 0, 1, 2, 3 y 4. Elige otra regla y escribe tus propias entradas separadas con punto y coma.',
                   [campo('regla', 'Regla', [('3x+2', 'y = 3x + 2'), ('2x', 'y = 2x'), ('100-8x', 'y = 100 − 8x'), ('x^2', 'y = x²'), ('60/x', 'y = 60 / x')], 'select'), campo('xs', 'Entradas x', '0; 1; 2; 3; 4', ancho='16rem')],
                   svg('Puntos (x, y) de la tabla en el plano', '0 0 640 300'), boton='Calcular'))
    cuerpo = leccion('a1b', '1. Independiente y dependiente', '#2E7D32', '1', b, apr=1, small='Variables independiente y dependiente (aprendizaje compartido con 2.1)', codigo='MAT1-U2-A01') + ejercicios() + fuentes([PROG, 'OpenStax. ' + enlace(U['pc21'], '<i>Precálculo 2ed</i>, 2.1') + '.', lt('at41', 'OpenStax, <i>Álgebra y trigonometría</i>, 4.1'), ph('function-builder', 'Generador de funciones'), PLANTILLA])
    return pagina('materias/mat1/u2-02-variables-independiente-y-dependiente.html', 'MAT1-U2-T02', '2.2 Variables independiente y dependiente', '2.2 Variables independiente y dependiente', A, 'x → máquina → y', 'x entra a la máquina y sale y', cuerpo, 'mat1-u2-t02.js')


def p23():
    b = (f'<div class="setdef">{tex(r"\text{razón de cambio}=\dfrac{\Delta y}{\Delta x}=\dfrac{\color{#2E7D32}{y_2-y_1}}{\color{#1565C0}{x_2-x_1}}", True)}</div>'
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Razón de cambio', f'<p>Entre dos estados {tex("(x_1,y_1)")} y {tex("(x_2,y_2)")}, con {tex(r"x_1\neq x_2")}, compara el cambio de la variable dependiente con el de la independiente. Sus unidades son «unidades de {tex("y")} por cada unidad de {tex("x")}»: km/h, $/kg, L/min.</p>',
                     'OpenStax, ' + cita('ae44', '<i>Álgebra elemental</i>, 4.4 «Comprender la pendiente de una línea»') + '; ' + cita('at41', '<i>Álgebra y trigonometría</i>, 4.1') + ' (tasa de cambio).'),
             tarjeta('def', 'Interpretación del signo', f'<ul class="mb-0"><li>{tex(r"\tfrac{\Delta y}{\Delta x}>0")}: {tex("y")} <b>aumenta</b> cuando {tex("x")} aumenta.</li><li>{tex(r"\tfrac{\Delta y}{\Delta x}<0")}: {tex("y")} <b>disminuye</b>.</li><li>{tex(r"\tfrac{\Delta y}{\Delta x}=0")}: {tex("y")} no cambia.</li></ul>'),
             tarjeta('ctx', 'Rapidez media', '<p class="mb-0">En un viaje, la razón de cambio de la distancia respecto al tiempo es la <b>rapidez media</b> en ese intervalo. Si el autobús se detiene, la razón de cambio en ese tramo es 0.</p>'),
             tarjeta('alerta', 'Error típico', f'<p class="mb-0">Invertir el cociente ({tex(r"\tfrac{\Delta x}{\Delta y}")}) o restar en distinto orden arriba y abajo: {tex(r"\tfrac{y_2-y_1}{x_1-x_2}")} cambia el signo.</p>'),
         )
         + explora('lab-viaje', 'Explora: rapidez media en un viaje (arrastra los puntos)',
                   '<p>La gráfica muestra la distancia del autobús a la terminal. Arrastra <b>P</b> y <b>Q</b> (o enfócalos y usa las flechas) para elegir el intervalo.</p>'
                   + svg('Gráfica distancia contra tiempo con dos puntos movibles', '0 0 640 340') + '<div class="mx-resumen" aria-live="polite"></div>')
         + ejemplo('ej-razon', 'Ejemplo interactivo: calcula e interpreta la razón de cambio',
                   '<b>Propuesta inicial:</b> a las <span class="c-x">2 h</span> de viaje un autobús lleva <span class="c-y">160 km</span> y a las <span class="c-x">5 h</span> lleva <span class="c-y">400 km</span>. Escribe otros dos estados y sus unidades.',
                   [campo('x1', 'x₁', '2', ancho='6rem'), campo('y1', 'y₁', '160', ancho='6rem'), campo('x2', 'x₂', '5', ancho='6rem'), campo('y2', 'y₂', '400', ancho='6rem'),
                    campo('ux', 'Unidad de x', 'h', ancho='7rem', inputmode='text'), campo('uy', 'Unidad de y', 'km', ancho='7rem', inputmode='text')],
                   svg('Triángulo de cambio entre los dos estados', '0 0 640 300'),
                   ch=[('Batería que baja', {'x1': '10', 'y1': '85', 'x2': '40', 'y2': '61', 'ux': 'min', 'uy': '%'}), ('Precio por kg', {'x1': '2', 'y1': '46', 'x2': '5', 'y2': '115', 'ux': 'kg', 'uy': '$'}), ('Temperatura', {'x1': '6', 'y1': '-4', 'x2': '14', 'y2': '18', 'ux': 'h', 'uy': '°C'})]))
    cuerpo = leccion('a2', '2. Razón de cambio', '#EF6C00', '2', b, apr=2, small='Calcula e interpreta la razón de cambio', codigo='MAT1-U2-A02') + ejercicios() + fuentes([PROG, lt('ae44', 'OpenStax, <i>Álgebra elemental</i>, 4.4 «Comprender la pendiente de una línea»'), lt('at41', 'OpenStax, <i>Álgebra y trigonometría</i>, 4.1 «Funciones lineales»'), ph('graphing-lines', 'Graficando Rectas'), PLANTILLA])
    return pagina('materias/mat1/u2-03-razon-de-cambio.html', 'MAT1-U2-T03', '2.3 Razón de cambio', '2.3 Razón de cambio', A, 'Δy ⁄ Δx', 'Delta y entre delta x', cuerpo, 'mat1-u2-t03.js')


def p24():
    b = (f'<div class="setdef">{tex(r"y=\color{#EF6C00}{a}x+\color{#EF6C00}{b}\qquad\text{verbal}\leftrightarrow\text{tabular}\leftrightarrow\text{gráfica}\leftrightarrow\text{algebraica}", True)}</div>'
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Variación lineal', f'<p>Dos variables varían <b>linealmente</b> si su razón de cambio es <b>constante</b>: por cada unidad que aumenta {tex("x")}, {tex("y")} cambia siempre {tex("a")} unidades. Su gráfica es una <b>recta</b> y su expresión algebraica es {tex("y=ax+b")}.</p>', 'OpenStax, ' + cita('ae45', '<i>Álgebra elemental</i>, 4.5 «Forma pendiente-intercepción»') + '.'),
             tarjeta('def', 'Caso b = 0: variación directamente proporcional', f'<p>Si {tex("b=0")} la relación es {tex("y=ax")}: la recta pasa por el origen y el cociente {tex(r"\tfrac{y}{x}")} es constante. Es el caso que se estudia a fondo en 2.5.</p>', 'Programa de Estudio de Matemáticas I (2024), Unidad 2, temática: «y = ax + b, con b = 0».'),
             tarjeta('ctx', 'Las cuatro representaciones', '<ul class="mb-0"><li><b>Verbal:</b> «se cobran $15 al subir y $9 por kilómetro».</li><li><b>Tabular:</b> pares de valores con incrementos constantes.</li><li><b>Gráfica:</b> puntos alineados en una recta.</li><li><b>Algebraica:</b> <i>y</i> = 9<i>x</i> + 15.</li></ul>'),
         )
         + explora('lab-taxi', 'Explora: la tarifa del taxi en cuatro representaciones',
                   '<div class="mx-grid2"><div class="ctl"></div><div>' + svg('Gráfica del costo contra la distancia', '0 0 640 300') + '</div></div><div class="tb mt-2"></div><div class="mx-resumen" aria-live="polite"></div>')
         + ejemplo('ej-repr', 'Ejemplo interactivo: de una representación a las otras tres',
                   '<b>Propuesta inicial:</b> la tabla de un plan de datos dice que con <span class="c-x">2</span> GB se pagan <span class="c-y">$190</span> y con <span class="c-x">5</span> GB, <span class="c-y">$265</span>. Puedes partir de dos filas de una tabla o de los parámetros a y b.',
                   [campo('modo', 'Parto de…', [('tabla', 'dos filas de una tabla'), ('param', 'los parámetros a y b')], 'select'),
                    campo('x1', 'x₁ (o a)', '2', ancho='7rem'), campo('y1', 'y₁ (o b)', '190', ancho='7rem'), campo('x2', 'x₂', '5', ancho='6rem'), campo('y2', 'y₂', '265', ancho='6rem')],
                   svg('Gráfica de la relación lineal', '0 0 640 300'),
                   ch=[('a = 9, b = 15', {'modo': 'param', 'x1': '9', 'y1': '15', 'x2': '0', 'y2': '0'}), ('Proporcional', {'modo': 'tabla', 'x1': '3', 'y1': '54', 'x2': '7', 'y2': '126'}), ('Decreciente', {'modo': 'tabla', 'x1': '1', 'y1': '92', 'x2': '6', 'y2': '52'})], boton='Transitar'))
    cuerpo = leccion('a3', '3. Representaciones', '#00838F', '3', b, apr=3, small='Verbal, tabular, gráfica y algebraica', codigo='MAT1-U2-A03') + ejercicios() + fuentes([PROG, lt('ae45', 'OpenStax, <i>Álgebra elemental</i>, 4.5 «Usar la forma pendiente-intercepción de una ecuación de una línea»'), lt('at41', 'OpenStax, <i>Álgebra y trigonometría</i>, 4.1'), ph('graphing-slope-intercept', 'Graficando Rectas: Pendiente-Intersección'), PLANTILLA])
    return pagina('materias/mat1/u2-04-variacion-lineal-y-ax-b-variacion-directamente-proporcional.html', 'MAT1-U2-T04', '2.4 Variación lineal y = ax + b', '2.4 Variación lineal y=ax+b / variación directamente proporcional', A, 'y = ax + b', 'y igual a a x más b', cuerpo, 'mat1-u2-t04.js')


def p25():
    b = (f'<div class="setdef">{tex(r"\dfrac{y}{x}=k\ \ (\text{constante})\iff y=kx", True)}</div>'
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Variación directamente proporcional', f'<p>Dos variables son <b>directamente proporcionales</b> si su cociente es constante: {tex(r"\tfrac{y}{x}=k")}, es decir {tex("y=kx")}. El número {tex("k")} es la <b>constante de proporcionalidad</b> (y también la razón de cambio).</p>', 'Programa de Estudio de Matemáticas I (2024), Unidad 2; ' + FN_DEF),
             tarjeta('def', 'Cómo reconocerla', f'<ul class="mb-0"><li>En la <b>tabla</b>: {tex(r"\tfrac{y}{x}")} da siempre lo mismo.</li><li>Si {tex("x")} se duplica (triplica), {tex("y")} se duplica (triplica).</li><li>Cuando {tex("x=0")}, {tex("y=0")}: la <b>gráfica</b> es una recta que pasa por el <b>origen</b>.</li><li>En la <b>fórmula</b>, {tex("b=0")}.</li></ul>'),
             tarjeta('alerta', 'Lineal no siempre es proporcional', f'<p class="mb-0">El taxi con banderazo, {tex("y=9x+15")}, es lineal (incrementos constantes) pero <b>no</b> proporcional: 2 km cuestan $33 y 4 km cuestan $51, no el doble.</p>'),
             tarjeta('ctx', 'Ejemplos', '<p class="mb-0">Precio de <i>x</i> kg de tortilla a precio fijo; distancia recorrida a rapidez constante partiendo de 0; ingredientes de una receta según el número de porciones.</p>'),
         )
         + explora('lab-prop', 'Explora: ¿la tabla es proporcional?',
                   '<div class="tb"></div><div class="d-flex flex-wrap gap-2 mt-2"><button type="button" class="btn-lab" data-accion="chk">Calcular y / x</button><button type="button" class="btn-lab btn-lab--sec" data-accion="otra">↻ Otra tabla</button></div><div class="mx-resumen" aria-live="polite"></div>' + svg('Puntos de la tabla y recta que pasa por el origen', '0 0 640 260'))
         + ejemplo('ej-tabla', 'Ejemplo interactivo: analiza tu propia tabla',
                   '<b>Propuesta inicial:</b> en una tortillería, 1, 2, 3 y 5 kg cuestan $24, $48, $72 y $120. Escribe los valores de x y de y separados con punto y coma (de 3 a 6 parejas).',
                   [campo('xs', 'Valores de x', '1; 2; 3; 5', ancho='14rem'), campo('ys', 'Valores de y', '24; 48; 72; 120', ancho='14rem')],
                   svg('Gráfica de los puntos de la tabla', '0 0 640 280'),
                   ch=[('Taxi (no prop.)', {'xs': '1; 2; 3; 4', 'ys': '24; 33; 42; 51'}), ('Área (no lineal)', {'xs': '1; 2; 3; 4', 'ys': '1; 4; 9; 16'}), ('Receta', {'xs': '4; 6; 10', 'ys': '0.5; 0.75; 1.25'})], boton='Analizar')
         + ejemplo('ej-falta', 'Ejemplo interactivo: valor faltante en una proporción',
                   '<b>Propuesta inicial:</b> si 3 kg de manzana cuestan $105, ¿cuánto cuestan 8 kg? (Solo vale si la relación es directamente proporcional.)',
                   [campo('x1', 'x₁', '3', ancho='7rem'), campo('y1', 'y₁', '105', ancho='7rem'), campo('x2', 'x₂', '8', ancho='7rem')], boton='Calcular'))
    cuerpo = leccion('a4', '4. Proporcional', '#2E7D32', '4', b, apr=4, small='y = kx · el cociente y / x es constante', codigo='MAT1-U2-A04') + ejercicios() + fuentes([PROG, 'OpenStax. ' + enlace(U['pc21'], '<i>Precálculo 2ed</i>, 2.1') + '.', ph('proportion-playground', 'Laboratorio de proporciones'), ph('graphing-slope-intercept', 'Graficando Rectas: Pendiente-Intersección'), PLANTILLA])
    return pagina('materias/mat1/u2-05-variacion-directamente-proporcional.html', 'MAT1-U2-T05', '2.5 Variación directamente proporcional', '2.5 Variación directamente proporcional', A, 'y ⁄ x = k', 'y entre x es constante', cuerpo, 'mat1-u2-t05.js')


def p26():
    a5 = (f'<div class="setdef">{tex(r"f(x)=\color{#EF6C00}{a}x+\color{#EF6C00}{b}", True)}</div>'
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Función y función lineal', f'<p>Una <b>función</b> asigna a cada valor de la variable independiente <b>exactamente un</b> valor de la dependiente. Una <b>función lineal</b> es de la forma {tex("f(x)=ax+b")}: tiene razón de cambio constante y su gráfica es una recta.</p>', FN_DEF),
              tarjeta('ctx', 'Modelar una situación', '<ol class="mb-0"><li>Identifica las variables y sus unidades.</li><li>Busca la cantidad que cambia a ritmo constante: es <i>a</i>.</li><li>Busca el valor de partida (cuando <i>x</i> = 0): es <i>b</i>.</li><li>Escribe <i>y</i> = <i>ax</i> + <i>b</i> y úsalo para responder preguntas.</li></ol>'),
          )
          + ejemplo('ej-modelo', 'Ejemplo interactivo: modela, evalúa y responde',
                    '<b>Propuesta inicial:</b> un plan de telefonía cobra una renta de <span class="c-par">$199</span> al mes más <span class="c-par">$25</span> por cada GB adicional. ¿Cuánto se paga con 6 GB? ¿Cuántos GB se usaron si se pagaron $374?',
                    [campo('tipo', 'Situación', [('plan', 'Plan de telefonía'), ('tinaco', 'Tinaco que se llena'), ('vela', 'Vela que se consume'), ('gym', 'Gimnasio: inscripción y mensualidad')], 'select'),
                     campo('a', 'Razón de cambio a', '25', ancho='9rem'), campo('b', 'Condición inicial b', '199', ancho='9rem'), campo('x', 'Pregunta 1: x', '6', ancho='8rem'), campo('y', 'Pregunta 2: y', '374', ancho='8rem')],
                    svg('Gráfica del modelo lineal con las dos preguntas', '0 0 640 300'), boton='Modelar'))
    a6 = (f'<div class="setdef">{tex(r"\dfrac{\Delta y}{\Delta x}=a\quad\text{para cualquier par de puntos}", True)}</div>'
          + tarjeta('def', 'La razón de cambio constante caracteriza a la función lineal', f'<p class="mb-0">Si se toman dos puntos cualesquiera de la recta {tex("y=ax+b")}: {tex(r"\tfrac{(ax_2+b)-(ax_1+b)}{x_2-x_1}=\tfrac{a(x_2-x_1)}{x_2-x_1}=a")}. Por eso todos los triángulos de cambio son semejantes.</p>', 'OpenStax, ' + cita('ae44', '<i>Álgebra elemental</i>, 4.4') + '.')
          + explora('lab-pend', 'Explora: mueve los puntos sobre la recta',
                    '<div class="mx-grid2"><div class="ctl"></div><div>' + svg('Recta con dos puntos movibles y su triángulo de cambio', '0 0 640 320') + '</div></div><div class="mx-resumen" aria-live="polite"></div>'))
    a7 = (f'<div class="setdef">{tex(r"f(0)=b\quad\text{(ordenada al origen)}", True)}</div>'
          + tarjeta('def', 'Condición inicial', f'<p class="mb-0">Es el valor de la variable dependiente cuando la independiente vale cero: {tex("f(0)=b")}. En la gráfica es el punto {tex("(0,b)")}, donde la recta corta al eje vertical. En contexto: la renta fija, el banderazo, el agua que ya había en el tinaco.</p>', 'OpenStax, ' + cita('ae45', '<i>Álgebra elemental</i>, 4.5') + '.')
          + explora('lab-b', 'Explora: cambia la condición inicial',
                    '<div class="mx-grid2"><div class="ctl"></div><div>' + svg('Familia de rectas con la misma razón de cambio y distinta condición inicial', '0 0 640 300') + '</div></div><div class="mx-resumen" aria-live="polite"></div>')
          + ejemplo('ej-dos', 'Ejemplo interactivo: encuentra a y b a partir de dos puntos',
                    '<b>Propuesta inicial:</b> una vela mide <span class="c-y">24 cm</span> a las <span class="c-x">2 h</span> de encendida y <span class="c-y">15 cm</span> a las <span class="c-x">5 h</span>. ¿Cuánto medía al encenderla y cuánto se consume por hora?',
                    [campo('x1', 'x₁', '2', ancho='6rem'), campo('y1', 'y₁', '24', ancho='6rem'), campo('x2', 'x₂', '5', ancho='6rem'), campo('y2', 'y₂', '15', ancho='6rem')],
                    svg('Recta por dos puntos con su condición inicial', '0 0 640 300')))
    cuerpo = (leccion('a5', '5. Modelar', '#1565C0', '5', a5, apr=5, small='Funciones lineales en situaciones cotidianas', codigo='MAT1-U2-A05')
              + leccion('a6', '6. Razón constante', '#EF6C00', '6', a6, apr=6, small='La pendiente no depende de los puntos elegidos', codigo='MAT1-U2-A06')
              + leccion('a7', '7. Condición inicial', '#2E7D32', '7', a7, apr=7, small='El valor de y cuando x = 0', codigo='MAT1-U2-A07')
              + ejercicios() + fuentes([PROG, 'OpenStax. ' + enlace(U['pc21'], '<i>Precálculo 2ed</i>, 2.1 «Funciones lineales»') + '.', lt('ae44', 'OpenStax, <i>Álgebra elemental</i>, 4.4'), lt('ae45', 'OpenStax, <i>Álgebra elemental</i>, 4.5'), ph('graphing-slope-intercept', 'Graficando Rectas: Pendiente-Intersección'), PLANTILLA]))
    return pagina('materias/mat1/u2-06-funcion-lineal.html', 'MAT1-U2-T06', '2.6 Función lineal', '2.6 Función lineal', A, 'f(x) = ax + b', 'f de x igual a a x más b', cuerpo, 'mat1-u2-t06.js')


PAGINAS += [p21, p22, p23, p24, p25, p26]


# ============================================================ U3 · Ecuaciones de primer grado
ECU = 'OpenStax, ' + cita('ae21', '<i>Álgebra elemental</i>, 2.1') + ', ' + cita('ae23', '2.3') + ' y ' + cita('ae24', '2.4') + ' (LibreTexts Español).'


def p31():
    b = (f'<div class="setdef">{tex(r"\underbrace{2x+5}_{\text{expresión}}\qquad \underbrace{2x+5=17}_{\text{ecuación: condición sobre }x}", True)}</div>'
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Lenguaje algebraico', '<p>Usa letras para representar números desconocidos (<b>incógnitas</b>) o que varían (<b>variables</b>), y así expresar relaciones generales. Una <b>expresión algebraica</b> combina números y letras con operaciones: 2<i>x</i> + 5, <i>x</i>/3.</p>', ECU),
             tarjeta('def', 'Ecuación y solución', f'<p>Una <b>ecuación</b> es una igualdad entre dos expresiones que contiene una incógnita: es la <b>condición simbólica</b> que debe cumplir la incógnita de un problema. Un valor es <b>solución</b> si al sustituirlo la igualdad resulta verdadera: {tex("x=6")} es solución de {tex("2x+5=17")} porque {tex("2(6)+5=17")}.</p>', 'OpenStax, ' + cita('ae21', '<i>Álgebra elemental</i>, 2.1') + ' («solución de una ecuación»).'),
             tarjeta('ctx', 'Traducir al lenguaje algebraico', '<div class="tabla-wrap"><table class="tabla-eq"><thead><tr><th>Enunciado</th><th>Expresión</th></tr></thead><tbody>'
                     f'<tr><td>El doble de un número</td><td>{tex("2x")}</td></tr><tr><td>Un número aumentado en 5</td><td>{tex("x+5")}</td></tr><tr><td>El doble de un número, aumentado en 5</td><td>{tex("2x+5")}</td></tr>'
                     f'<tr><td>El doble de (un número aumentado en 5)</td><td>{tex("2(x+5)")}</td></tr><tr><td>La tercera parte de un número</td><td>{tex(r"\tfrac{x}{3}")}</td></tr><tr><td>Dos números consecutivos</td><td>{tex("x,\\ x+1")}</td></tr><tr><td>Un número par / impar</td><td>{tex("2n")} / {tex("2n+1")}</td></tr></tbody></table></div>'),
             tarjeta('alerta', 'Ambigüedad del lenguaje', '<p class="mb-0">«El doble de un número aumentado en 5» puede leerse de dos maneras. La coma y el contexto deciden qué afecta a qué; en álgebra se usan <b>paréntesis</b> para que no haya duda.</p>'),
         )
         + explora('lab-trad', 'Explora: ¿qué ecuación traduce el enunciado?',
                   '<div class="mx-resumen" data-out="sit"></div><div class="mx-chips" data-out="ops" role="group" aria-label="Ecuaciones posibles"></div><p class="lab-msg" aria-live="polite"></p><button type="button" class="btn-lab btn-lab--sec" data-accion="otra">↻ Otro enunciado</button>')
         + ejemplo('ej-essol', 'Ejemplo interactivo: ¿el valor satisface la condición?',
                   '<b>Propuesta inicial:</b> «la tercera parte de un número, disminuida en 4, es igual a 2», es decir {0}. ¿Es {1} solución? Escribe tu ecuación (con la letra x) y el valor a probar.'.format(tex(r'\tfrac{x}{3}-4=2'), tex('x=18')),
                   [campo('ec', 'Ecuación', 'x/3 - 4 = 2', ancho='18rem', inputmode='text'), campo('val', 'Valor de x', '18', ancho='8rem')],
                   svg('Balanza que compara los dos miembros', '0 0 640 220'),
                   ch=[('2x + 5 = 17 con 6', {'ec': '2x + 5 = 17', 'val': '6'}), ('2(x + 5) = 17 con 6', {'ec': '2(x + 5) = 17', 'val': '6'}), ('x + 8 = 3(x - 4) con 10', {'ec': 'x + 8 = 3(x - 4)', 'val': '10'})], boton='Comprobar'))
    cuerpo = leccion('a1', '1. Ecuación', '#1565C0', '1', b, apr=1, small='La ecuación como condición que debe satisfacer la incógnita', codigo='MAT1-U3-A01') + ejercicios() + fuentes([PROG, lt('ae21', 'OpenStax, <i>Álgebra elemental</i>, 2.1 «Resolver ecuaciones usando las propiedades de resta y suma de igualdad»'), ph('equality-explorer', 'Explorador de igualdades'), PLANTILLA])
    return pagina('materias/mat1/u3-01-lenguaje-algebraico.html', 'MAT1-U3-T01', '3.1 Lenguaje algebraico', '3.1 Lenguaje algebraico', A, '2x + 5 = 17', 'Dos x más cinco igual a diecisiete', cuerpo, 'mat1-u3-t01.js')


def p32():
    b = (f'<div class="setdef">{tex(r"y=ax+b\quad\text{y}\quad y=y_0\;\Longrightarrow\; ax+b=y_0", True)}</div>'
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Estado específico de una función lineal', f'<p>Si un fenómeno se modela con {tex("y=ax+b")}, preguntar «¿para qué valor de {tex("x")} la variable dependiente vale {tex("y_0")}?» conduce a la ecuación de primer grado {tex("ax+b=y_0")}. En la gráfica, la solución es la <b>abscisa</b> del punto de la recta cuya <b>ordenada</b> es {tex("y_0")}.</p>', 'Programa de Estudio de Matemáticas I (2024), Unidad 3, temática; ' + FN_DEF),
             tarjeta('ej', 'Ejemplo', f'<p class="mb-0">Un tinaco tiene 200 L y se llena a 15 L/min: {tex("V=15t+200")}. ¿Cuándo tendrá 1100 L? {tex(r"15t+200=1100\Rightarrow t=60")} min.</p>'),
         )
         + explora('lab-estado', 'Explora: arrastra la línea del estado buscado',
                   '<p>Arrastra el punto verde del eje vertical (o usa las flechas) para elegir el valor ' + tex('y_0') + '; la intersección con la recta da la solución de la ecuación.</p>'
                   + '<div class="mx-grid2"><div class="ctl"></div><div>' + svg('Recta y línea horizontal movible', '0 0 640 320') + '</div></div><div class="mx-resumen" aria-live="polite"></div>')
         + ejemplo('ej-estado', 'Ejemplo interactivo: traduce el problema a una ecuación y resuélvela',
                   '<b>Propuesta inicial:</b> un tinaco con <span class="c-par">200</span> L recibe <span class="c-par">15</span> L/min. ¿En qué minuto tendrá <span class="c-y">1100</span> L? Elige otra situación o cambia los datos.',
                   [campo('tipo', 'Situación', [('tinaco', 'Tinaco que se llena'), ('ahorro', 'Ahorro con depósito inicial'), ('vela', 'Vela que se consume'), ('taxi', 'Taxi: ¿cuántos km?')], 'select'),
                    campo('a', 'Razón de cambio a', '15', ancho='9rem'), campo('b', 'Condición inicial b', '200', ancho='9rem'), campo('y0', 'Estado buscado y₀', '1100', ancho='9rem')],
                   svg('Gráfica de la función y del estado específico', '0 0 640 300'), boton='Plantear y resolver'))
    cuerpo = leccion('a2', '2. Estado específico', '#00838F', '2', b, apr=2, small='La ecuación como estado de una función lineal', codigo='MAT1-U3-A02') + ejercicios() + fuentes([PROG, 'OpenStax. ' + enlace(U['pc21'], '<i>Precálculo 2ed</i>, 2.1') + '.', lt('ae24', 'OpenStax, <i>Álgebra elemental</i>, 2.4'), ph('graphing-lines', 'Graficando Rectas'), PLANTILLA])
    return pagina('materias/mat1/u3-02-la-ecuacion-como-expresion-simbolica-de-un-estado.html', 'MAT1-U3-T02', '3.2 La ecuación como estado de una función lineal', '3.2 La ecuación como expresión simbólica de un estado específico de una función lineal', A, 'ax + b = y₀', 'a x más b igual a y cero', cuerpo, 'mat1-u3-t02.js')


def p33():
    b = (f'<div class="setdef">{tex(r"a=b\;\Rightarrow\; a\pm c=b\pm c\qquad a=b\;\Rightarrow\; ac=bc,\ \ \dfrac{a}{c}=\dfrac{b}{c}\ (c\neq0)", True)}</div>'
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Ecuaciones equivalentes', '<p>Dos ecuaciones son <b>equivalentes</b> si tienen las mismas soluciones. Resolver es transformar la ecuación en otras equivalentes, cada vez más simples, hasta llegar a <i>x</i> = número.</p>', 'OpenStax, ' + cita('ae21', '<i>Álgebra elemental</i>, 2.1') + '.'),
             tarjeta('def', 'Propiedades de la igualdad', '<p><b>Aditiva:</b> si <i>a</i> = <i>b</i>, entonces <i>a</i> + <i>c</i> = <i>b</i> + <i>c</i> y <i>a</i> − <i>c</i> = <i>b</i> − <i>c</i> (regla práctica de <b>transposición</b>: lo que suma pasa restando).</p><p><b>Multiplicativa:</b> si <i>a</i> = <i>b</i>, entonces <i>ac</i> = <i>bc</i> y, con <i>c</i> ≠ 0, <i>a</i>/<i>c</i> = <i>b</i>/<i>c</i> (lo que multiplica a todo un miembro pasa dividiendo).</p>', ECU),
             tarjeta('def', 'Propiedades de los números reales', f'<ul class="mb-0"><li>Conmutativas: {tex("a+b=b+a")}, {tex("ab=ba")}.</li><li>Asociativas: {tex("(a+b)+c=a+(b+c)")}.</li><li>Distributiva: {tex("a(b+c)=ab+ac")}.</li><li>Neutros: {tex("a+0=a")}, {tex(r"a\cdot1=a")}. Inversos: {tex("a+(-a)=0")}, {tex(r"a\cdot\tfrac{1}{a}=1")}.</li></ul>', 'OpenStax, ' + cita('ae24', '<i>Álgebra elemental</i>, 2.4') + '.'),
             tarjeta('ctx', 'Estrategia general', '<ol class="mb-0"><li>Simplificar cada miembro (distributiva, términos semejantes).</li><li>Si hay fracciones, multiplicar ambos miembros por el m.c.m. de los denominadores.</li><li>Reunir los términos con <i>x</i> en un miembro y los números en el otro.</li><li>Dividir entre el coeficiente de <i>x</i>.</li><li>Comprobar en la ecuación original.</li></ol>', 'OpenStax, ' + cita('ae24', '<i>Álgebra elemental</i>, 2.4 «Usar una estrategia general»') + '.'),
         )
         + explora('lab-bal', 'Explora: la balanza (lo que hagas en un platillo, hazlo en el otro)',
                   '<div class="mx-resumen" data-out="eq"></div>' + svg('Balanza en equilibrio con cubos x y unidades', '0 0 640 250')
                   + '<div class="d-flex flex-wrap gap-2 mt-2"><button type="button" class="btn-lab" data-op="x">Quitar las x de la derecha</button><button type="button" class="btn-lab" data-op="k">Quitar las unidades de la izquierda</button><button type="button" class="btn-lab" data-op="d">Dividir entre el coeficiente</button><button type="button" class="btn-lab btn-lab--sec" data-accion="otra">↻ Otra ecuación</button></div>'
                   + '<ol class="mx-pasos-fijos mt-2" data-out="hist"></ol><p class="lab-msg" aria-live="polite"></p><p class="mx-nota">Las piezas punteadas representan cantidades negativas; la balanza es un modelo y el álgebra funciona igual con cualquier número.</p>')
         + ejemplo('ej-ecu', 'Ejemplo interactivo: resuelve tu propia ecuación paso a paso',
                   '<b>Propuesta inicial:</b> {0}. Escribe cualquier ecuación de primer grado con la incógnita x; puedes usar paréntesis, fracciones (x/4, 3/5) y decimales.'.format(tex(r'3(x-2)+5=x+7')),
                   [campo('ec', 'Ecuación', '3(x - 2) + 5 = x + 7', ancho='22rem', inputmode='text')],
                   ch=[('Fracciones', {'ec': 'x/2 - x/3 = 4'}), ('x en ambos lados', {'ec': '5x - 7 = 2x + 8'}), ('Decimales', {'ec': '0.4x + 1.5 = 0.1x + 3'}), ('Sin solución', {'ec': '2(x + 1) = 2x + 5'})], boton='Resolver'))
    cuerpo = leccion('a3', '3. Resolver', '#6A1B9A', '3', b, apr=3, small='Transposición y propiedades de la igualdad', codigo='MAT1-U3-A03') + ejercicios() + fuentes([PROG, lt('ae21', 'OpenStax, <i>Álgebra elemental</i>, 2.1'), lt('ae23', 'OpenStax, <i>Álgebra elemental</i>, 2.3 «Resolver ecuaciones con variables y constantes en ambos lados»'), lt('ae24', 'OpenStax, <i>Álgebra elemental</i>, 2.4 «Usar una estrategia general para resolver ecuaciones lineales»'), ph('equality-explorer', 'Explorador de igualdades'), PLANTILLA])
    return pagina('materias/mat1/u3-03-resolucion-de-una-ecuacion-de-primer-grado-con-una-incognita.html', 'MAT1-U3-T03', '3.3 Resolución de una ecuación de primer grado', '3.3 Resolución de una ecuación de primer grado con una incógnita', A, 'ax + b = cx + d', 'a x más b igual a c x más d', cuerpo, 'mat1-u3-t03.js')


def p34():
    b = (f'<div class="setdef">{tex(r"\text{enunciado}\to\text{incógnita}\to\text{ecuación}\to\text{solución}\to\text{comprobación}", True)}</div>'
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Estrategia para problemas', '<ol class="mb-0"><li><b>Lee y nombra la incógnita</b> (<i>x</i> = lo que se pregunta, con unidades).</li><li><b>Expresa las demás cantidades</b> en términos de <i>x</i>.</li><li><b>Plantea la ecuación</b> que traduce la condición.</li><li><b>Resuelve</b> con las propiedades de la igualdad.</li><li><b>Comprueba en el enunciado</b> y responde con una oración completa.</li></ol>', 'OpenStax, ' + cita('prealg8', '<i>Prealgebra</i>, cap. 8') + '; ' + POLYA),
             tarjeta('alerta', '¿La respuesta tiene sentido?', '<p class="mb-0">Una edad negativa, medio boleto o un largo menor que cero indican que la ecuación no traduce bien el problema o que los datos son incompatibles.</p>'),
         )
         + explora('lab-tanteo', 'Explora: del tanteo a la ecuación',
                   '<p>«La edad de Luis dentro de 6 años será el doble de la que tenía hace 4 años.» Prueba edades con el deslizador: el tanteo funciona, pero la ecuación lo resuelve de una vez.</p><div class="mx-grid2"><div class="ctl"></div><div>' + svg('Comparación de los dos lados de la condición', '0 0 640 200') + '</div></div><div class="mx-resumen" aria-live="polite"></div>')
         + ejemplo('ej-prob', 'Ejemplo interactivo: plantea, resuelve y comprueba',
                   '<b>Propuesta inicial:</b> la suma de <span class="c-par">3</span> números enteros consecutivos es <span class="c-par">87</span>. ¿Cuáles son? Elige otro tipo de problema y cambia los datos.',
                   [campo('tipo', 'Problema', [('consec', 'Números consecutivos'), ('edad', 'Edades (dentro de / hace)'), ('rect', 'Rectángulo: perímetro'), ('bol', 'Boletos de dos precios')], 'select'),
                    campo('d1', 'Dato 1', '3', ancho='8rem'), campo('d2', 'Dato 2', '87', ancho='8rem'), campo('d3', 'Dato 3', '0', ancho='8rem'), campo('d4', 'Dato 4', '0', ancho='8rem')], boton='Resolver'))
    cuerpo = leccion('a4', '4. Problemas', '#BF360C', '4', b, apr=4, small='Problemas que se modelan con una ecuación lineal', codigo='MAT1-U3-A04') + ejercicios() + fuentes([PROG, lt('prealg8', 'OpenStax, <i>Prealgebra</i>, cap. 8 «Resolver ecuaciones lineales»'), lt('ae24', 'OpenStax, <i>Álgebra elemental</i>, 2.4'), POLYA, PLANTILLA])
    return pagina('materias/mat1/u3-04-aplicacion-de-ecuaciones-de-primer-grado-en-la-resolucion.html', 'MAT1-U3-T04', '3.4 Aplicación de ecuaciones de primer grado', '3.4 Aplicación de ecuaciones de primer grado en la resolución de problemas', A, 'x + (x+1) + (x+2) = 87', 'x más x más uno más x más dos igual a ochenta y siete', cuerpo, 'mat1-u3-t04.js')


# ============================================================ U4 · Sistemas de ecuaciones lineales
SIS = 'OpenStax, ' + cita('ae5', '<i>Álgebra elemental</i>, cap. 5 «Sistemas de ecuaciones lineales»') + ' (LibreTexts Español); ' + enlace(U['pc91'], 'OpenStax, <i>Precálculo 2ed</i>, 9.1') + '.'


def sis_campos(v):
    nom = ['a1', 'b1', 'c1', 'a2', 'b2', 'c2']; et = ['a₁ (x)', 'b₁ (y)', 'c₁', 'a₂ (x)', 'b₂ (y)', 'c₂']
    return [campo(n, e, x, ancho='5.5rem') for n, e, x in zip(nom, et, v)]


def p41():
    b = (f'<div class="setdef">{tex(r"ax+by=c\;\Longleftrightarrow\; y=\dfrac{c-ax}{b}\quad(b\neq0)", True)}</div>'
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Ecuación lineal con dos incógnitas', f'<p>Una ecuación como {tex("2x+3y=12")} tiene <b>una infinidad de soluciones</b>: cada par ordenado {tex("(x,y)")} que la hace verdadera, como {tex("(0,4)")}, {tex("(3,2)")}, {tex("(6,0)")}, {tex("(1.5,3)")}. Al despejar {tex(r"y=4-\tfrac{2}{3}x")} se ve que es una función lineal: todas sus soluciones forman una <b>recta</b>.</p>', 'OpenStax, ' + cita('ae4', '<i>Álgebra elemental</i>, cap. 4 «Gráficas»') + '.'),
             tarjeta('ctx', 'Una condición, muchas respuestas', '<p class="mb-0">«Entre boletos de adulto ($50) y de niño ($30) se recaudaron $600»: 12 de adulto y 0 de niño, 6 y 10, 3 y 15… Todas cumplen la condición; para decidir cuál es, hace falta <b>otra</b> condición (un sistema).</p>'),
         )
         + explora('lab-sol', 'Explora: arrastra el punto P (o usa las flechas del teclado)',
                   '<div class="mx-grid2"><div><div class="ctl"></div><button type="button" class="btn-lab btn-lab--sec mt-2" data-accion="marcar">＋ Marcar otra solución</button><p class="small mt-2">Soluciones marcadas: <b class="cnt">0</b> (y hay infinitas más)</p></div><div>' + svg('Recta de soluciones con un punto movible', '0 0 640 340') + '</div></div><div class="mx-resumen" aria-live="polite"></div>')
         + ejemplo('ej-sol2', 'Ejemplo interactivo: encuentra soluciones de tu ecuación',
                   '<b>Propuesta inicial:</b> boletos de adulto a <span class="c-par">$50</span> y de niño a <span class="c-par">$30</span>; se recaudaron <span class="c-par">$600</span>: {0}. Escribe los coeficientes y un valor de x.'.format(tex('50x+30y=600')),
                   [campo('a', 'a (coef. de x)', '50', ancho='8rem'), campo('b', 'b (coef. de y)', '30', ancho='8rem'), campo('c', 'c', '600', ancho='8rem'), campo('x', 'Valor de x', '6', ancho='8rem')],
                   svg('Recta y tabla de soluciones', '0 0 640 300'), boton='Encontrar soluciones'))
    cuerpo = leccion('a1', '1. Infinitas soluciones', '#1565C0', '1', b, apr=1, small='Soluciones de una ecuación lineal con dos incógnitas', codigo='MAT1-U4-A01') + ejercicios() + fuentes([PROG, lt('ae4', 'OpenStax, <i>Álgebra elemental</i>, cap. 4 «Gráficas»'), lt('ae51', 'OpenStax, <i>Álgebra elemental</i>, 5.1'), ph('graphing-lines', 'Graficando Rectas'), PLANTILLA])
    return pagina('materias/mat1/u4-01-soluciones-de-una-ecuacion-lineal-con-dos-incognitas.html', 'MAT1-U4-T01', '4.1 Soluciones de una ecuación lineal con dos incógnitas', '4.1 Soluciones de una ecuación lineal con dos incógnitas', A, '2x + 3y = 12', 'Dos x más tres y igual a doce', cuerpo, 'mat1-u4-t01.js')


def p42():
    b = (f'<div class="setdef">{tex(r"\begin{cases}a_1x+b_1y=c_1\\ a_2x+b_2y=c_2\end{cases}\;\Rightarrow\;\text{punto común de las dos rectas}", True)}</div>'
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Sistema 2×2 y método gráfico', '<p>Un <b>sistema de dos ecuaciones lineales con dos incógnitas</b> pide los pares (<i>x</i>, <i>y</i>) que cumplen <b>ambas</b> a la vez. Gráficamente, cada ecuación es una recta y la solución es el <b>punto de intersección</b>.</p><ol class="mb-0"><li>Graficar cada recta (dos puntos por recta, por ejemplo sus cortes con los ejes).</li><li>Localizar la intersección.</li><li>Comprobar en ambas ecuaciones.</li></ol>', 'OpenStax, ' + cita('ae51', '<i>Álgebra elemental</i>, 5.1 «Resolver sistemas de ecuaciones mediante gráficos»') + '.'),
             tarjeta('alerta', 'Limitación', '<p class="mb-0">El método gráfico permite <b>ver</b> la solución, pero si no es entera solo se lee de forma aproximada; los métodos algebraicos (4.5) dan el valor exacto.</p>', 'OpenStax, ' + cita('ae5', '<i>Álgebra elemental</i>, cap. 5') + '.'),
         )
         + explora('lab-planes', 'Explora: ¿cuándo cuestan lo mismo dos planes?',
                   '<div class="mx-grid2"><div class="ctl"></div><div>' + svg('Dos planes de pago y su punto de equilibrio', '0 0 640 320') + '</div></div><div class="mx-resumen" aria-live="polite"></div>')
         + ejemplo('ej-graf', 'Ejemplo interactivo: resuelve tu sistema por el método gráfico',
                   '<b>Propuesta inicial:</b> {0}. Escribe los coeficientes de ' + tex('a_1x+b_1y=c_1') + ' y ' + tex('a_2x+b_2y=c_2') + '.',
                   sis_campos(['1', '1', '7', '2', '-1', '2']), svg('Dos rectas y su intersección', '0 0 640 340'),
                   ch=[('Solución no entera', {'a1': '2', 'b1': '3', 'c1': '6', 'a2': '1', 'b2': '-1', 'c2': '1'}), ('Boletos', {'a1': '1', 'b1': '1', 'c1': '10', 'a2': '50', 'b2': '30', 'c2': '400'})], boton='Graficar').replace('{0}', tex(r'\begin{cases}x+y=7\\ 2x-y=2\end{cases}')))
    cuerpo = leccion('a2', '2. Método gráfico', '#00838F', '2', b, apr=2, small='La solución es el punto donde se cortan las rectas', codigo='MAT1-U4-A02') + ejercicios() + fuentes([PROG, lt('ae51', 'OpenStax, <i>Álgebra elemental</i>, 5.1'), 'OpenStax. ' + enlace(U['pc91'], '<i>Precálculo 2ed</i>, 9.1') + '.', ph('graphing-lines', 'Graficando Rectas'), ph('equality-explorer-two-variables', 'Explorador de igualdades: dos variables'), PLANTILLA])
    return pagina('materias/mat1/u4-02-metodo-grafico.html', 'MAT1-U4-T02', '4.2 Método gráfico', '4.2 Método gráfico', A, '✕ punto de intersección', 'El punto donde se cruzan las rectas', cuerpo, 'mat1-u4-t02.js')


def p43():
    b = (f'<div class="setdef">{tex(r"\dfrac{a_1}{a_2}\neq\dfrac{b_1}{b_2}\ \Rightarrow\ \text{una solución}\qquad \dfrac{a_1}{a_2}=\dfrac{b_1}{b_2}\neq\dfrac{c_1}{c_2}\ \Rightarrow\ \text{ninguna}\qquad \dfrac{a_1}{a_2}=\dfrac{b_1}{b_2}=\dfrac{c_1}{c_2}\ \Rightarrow\ \text{infinitas}", True)}</div>'
         + st('Conceptos y descripciones formales')
         + tarjeta('def', 'Clasificación de los sistemas 2×2', '<div class="tabla-wrap"><table class="tabla-eq"><thead><tr><th>Posición de las rectas</th><th>Soluciones</th><th>Clasificación</th></tr></thead><tbody>'
                   '<tr><td>Se cortan (pendientes distintas)</td><td>Una</td><td>Consistente determinado (independiente)</td></tr>'
                   '<tr><td>Paralelas distintas (misma pendiente, distinta ordenada)</td><td>Ninguna</td><td>Inconsistente</td></tr>'
                   '<tr><td>Coincidentes (la misma recta)</td><td>Infinitas</td><td>Consistente indeterminado (dependiente)</td></tr></tbody></table></div>',
                   'OpenStax, ' + cita('ae51', '<i>Álgebra elemental</i>, 5.1') + '; ' + enlace(U['pc91'], '<i>Precálculo 2ed</i>, 9.1') + ' (tipos de sistemas lineales).')
         + tarjeta('ctx', 'En contexto', '<p class="mb-0"><b>Inconsistente:</b> datos contradictorios (dos condiciones imposibles a la vez). <b>Dependiente:</b> datos incompletos (la segunda condición repite la primera).</p>')
         + explora('lab-sis', 'Explora: mueve las rectas',
                   '<div class="mx-grid2"><div class="ctl"></div><div>' + svg('Dos rectas en el plano', '0 0 640 340') + '</div></div><div class="mx-resumen" aria-live="polite"></div>')
         + ejemplo('ej-clas', 'Ejemplo interactivo: clasifica tu sistema sin resolverlo',
                   '<b>Propuesta inicial:</b> {0}.',
                   sis_campos(['2', '-3', '6', '4', '-6', '5']), svg('Gráfica de las dos rectas', '0 0 640 320'),
                   ch=[('Una solución', {'a1': '1', 'b1': '2', 'c1': '4', 'a2': '3', 'b2': '-1', 'c2': '5'}), ('Infinitas', {'a1': '1', 'b1': '-2', 'c1': '3', 'a2': '-3', 'b2': '6', 'c2': '-9'})], boton='Clasificar').replace('{0}', tex(r'\begin{cases}2x-3y=6\\ 4x-6y=5\end{cases}')))
    cuerpo = leccion('a3', '3. Tipos de sistemas', '#EF6C00', '3', b, apr=3, small='Sistemas consistentes e inconsistentes', codigo='MAT1-U4-A03') + ejercicios() + fuentes([PROG, lt('ae51', 'OpenStax, <i>Álgebra elemental</i>, 5.1'), 'OpenStax. ' + enlace(U['pc91'], '<i>Precálculo 2ed</i>, 9.1') + '.', ph('graphing-lines', 'Graficando Rectas'), PLANTILLA])
    return pagina('materias/mat1/u4-03-sistemas-consistentes-e-inconsistentes.html', 'MAT1-U4-T03', '4.3 Sistemas consistentes e inconsistentes', '4.3 Sistemas consistentes e inconsistentes', A, '✕  ∥  ≡', 'Se cortan, paralelas o coincidentes', cuerpo, 'mat1-u4-t03.js')


def p44():
    b = (f'<div class="setdef">{tex(r"\begin{cases}E_1\\ E_2\end{cases}\sim\begin{cases}k\,E_1\\ E_2+m\,E_1\end{cases}\qquad(k\neq0)", True)}</div>'
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Sistemas equivalentes', '<p>Dos sistemas son <b>equivalentes</b> si tienen <b>la misma solución</b>. Se obtiene un sistema equivalente al:</p><ul class="mb-0"><li><b>multiplicar</b> una ecuación por un número distinto de cero;</li><li><b>sumar</b> a una ecuación un múltiplo de la otra;</li><li><b>intercambiar</b> el orden de las ecuaciones;</li><li><b>sustituir</b> una incógnita por una expresión equivalente.</li></ul>', SIS),
             tarjeta('ctx', '¿Por qué funciona?', '<p class="mb-0">Si un par (<i>x</i>, <i>y</i>) cumple las dos ecuaciones, también cumple cualquier combinación de ellas (propiedades de la igualdad). Y como las operaciones se pueden deshacer, no se ganan ni se pierden soluciones. Los métodos algebraicos de 4.5 son cadenas de sistemas equivalentes.</p>'),
         )
         + explora('lab-equiv', 'Explora: transforma el sistema y observa el punto',
                   '<div class="mx-resumen" data-out="sis"></div><div class="mx-grid2"><div><div class="ctl"></div><div class="d-flex flex-wrap gap-2 mt-2"><button type="button" class="btn-lab" data-op="m1">E₁ ← k·E₁</button><button type="button" class="btn-lab" data-op="m2">E₂ ← k·E₂</button><button type="button" class="btn-lab" data-op="s21">E₂ ← E₂ + k·E₁</button><button type="button" class="btn-lab" data-op="s12">E₁ ← E₁ + k·E₂</button><button type="button" class="btn-lab btn-lab--sec" data-op="sw">Intercambiar</button><button type="button" class="btn-lab btn-lab--sec" data-accion="reset">Reiniciar</button></div></div><div>'
                   + svg('Rectas del sistema transformado con su punto común', '0 0 640 320') + '</div></div><ol class="mx-pasos-fijos mt-2" data-out="hist"></ol><p class="lab-msg" aria-live="polite"></p>')
         + ejemplo('ej-equiv', 'Ejemplo interactivo: construye un sistema equivalente que elimine una incógnita',
                   '<b>Propuesta inicial:</b> {0}. Se busca el múltiplo de E₁ que, sumado a E₂, elimina la x.',
                   sis_campos(['1', '2', '8', '3', '-1', '3']), svg('Sistema original y equivalente', '0 0 640 300'), boton='Transformar').replace('{0}', tex(r'\begin{cases}x+2y=8\\ 3x-y=3\end{cases}')))
    cuerpo = leccion('a4', '4. Equivalentes', '#6A1B9A', '4', b, apr=4, small='Mismas soluciones, distinta escritura', codigo='MAT1-U4-A04') + ejercicios() + fuentes([PROG, lt('ae5', 'OpenStax, <i>Álgebra elemental</i>, cap. 5'), 'OpenStax. ' + enlace(U['pc91'], '<i>Precálculo 2ed</i>, 9.1') + '.', ph('equality-explorer-two-variables', 'Explorador de igualdades: dos variables'), PLANTILLA])
    return pagina('materias/mat1/u4-04-sistemas-equivalentes-de-ecuaciones-lineales.html', 'MAT1-U4-T04', '4.4 Sistemas equivalentes de ecuaciones lineales', '4.4 Sistemas equivalentes de ecuaciones lineales', A, 'E₂ + k·E₁', 'E dos más k veces E uno', cuerpo, 'mat1-u4-t04.js')


def p45():
    a5 = (f'<div class="setdef">{tex(r"\text{igualación}\quad\cdot\quad\text{sustitución}\quad\cdot\quad\text{reducción (suma o resta)}", True)}</div>'
          + st('Conceptos y descripciones formales')
          + tarjetas(
              tarjeta('def', 'Igualación', '<p class="mb-0">Se despeja la <b>misma</b> incógnita en ambas ecuaciones y se igualan las expresiones. Conveniente si las dos ya están despejadas (<i>y</i> = …).</p>', SIS),
              tarjeta('def', 'Sustitución', '<p class="mb-0">Se despeja una incógnita en una ecuación y se <b>sustituye</b> en la otra. Conveniente si alguna incógnita tiene coeficiente 1 o −1.</p>', 'OpenStax, ' + cita('ae5', '<i>Álgebra elemental</i>, 5.2') + '.'),
              tarjeta('def', 'Reducción (suma o resta)', '<p class="mb-0">Se multiplican las ecuaciones para que una incógnita tenga coeficientes <b>opuestos</b> y se suman. Conveniente en general, sobre todo con coeficientes enteros.</p>', 'OpenStax, ' + cita('ae5', '<i>Álgebra elemental</i>, 5.3 «eliminación»') + '.'),
          )
          + ejemplo('ej-met', 'Ejemplo interactivo: el mismo sistema con el método que elijas',
                    '<b>Propuesta inicial:</b> {0}. Cambia el método para comparar o escribe otro sistema.',
                    [campo('m', 'Método', [('red', 'Reducción (suma o resta)'), ('sus', 'Sustitución'), ('igu', 'Igualación')], 'select')] + sis_campos(['3', '2', '16', '2', '-1', '6']), boton='Resolver').replace('{0}', tex(r'\begin{cases}3x+2y=16\\ 2x-y=6\end{cases}')))
    a6 = (tarjeta('ctx', 'Problemas con dos incógnitas', '<p class="mb-0">Cuando hay dos cantidades desconocidas y <b>dos condiciones independientes</b>, se plantea una ecuación por condición. Situaciones típicas: total de artículos y total pagado; mezclas (cantidad y concentración); movimiento a favor y en contra de la corriente.</p>', SIS)
          + ejemplo('ej-prob2', 'Ejemplo interactivo: plantea y resuelve un problema 2×2',
                    '<b>Propuesta inicial:</b> en una papelería, <span class="c-par">14</span> artículos entre cuadernos de <span class="c-par">$18</span> y plumas de <span class="c-par">$9</span> costaron <span class="c-par">$189</span>. ¿Cuántos de cada uno? Elige otro tipo y cambia los datos.',
                    [campo('tipo', 'Problema', [('pap', 'Papelería: dos precios'), ('mez', 'Mezcla de soluciones'), ('lan', 'Lancha y corriente del río')], 'select'),
                     campo('d1', 'Dato 1', '14', ancho='7rem'), campo('d2', 'Dato 2', '18', ancho='7rem'), campo('d3', 'Dato 3', '9', ancho='7rem'), campo('d4', 'Dato 4', '189', ancho='7rem')], boton='Plantear y resolver'))
    cuerpo = (leccion('a5', '5. Métodos', '#1565C0', '5', a5, apr=5, small='Igualación, sustitución y reducción', codigo='MAT1-U4-A05')
              + leccion('a6', '6. Problemas 2×2', '#BF360C', '6', a6, apr=6, small='Dos incógnitas, dos condiciones', codigo='MAT1-U4-A06')
              + ejercicios() + fuentes([PROG, lt('ae5', 'OpenStax, <i>Álgebra elemental</i>, cap. 5 (5.2 sustitución, 5.3 eliminación)'), 'OpenStax. ' + enlace(U['pc91'], '<i>Precálculo 2ed</i>, 9.1') + '.', PLANTILLA]))
    return pagina('materias/mat1/u4-05-metodos-algebraicos-de-resolucion.html', 'MAT1-U4-T05', '4.5 Métodos algebraicos de resolución', '4.5 Métodos algebraicos de resolución', A, 'igualación · sustitución · reducción', 'Igualación, sustitución y reducción', cuerpo, 'mat1-u4-t05.js')


def p46():
    nom = [f'{l}{i}' for i in (1, 2, 3) for l in 'abcd']; val = ['1', '1', '1', '6', '2', '-1', '1', '3', '1', '2', '-1', '2']
    et = {'a': 'x', 'b': 'y', 'c': 'z', 'd': '='}
    camps = [campo(n, f'{n[0]}{"₁₂₃"[int(n[1]) - 1]} ({et[n[0]]})', v, ancho='5.2rem') for n, v in zip(nom, val)]
    b = (f'<div class="setdef">{tex(r"\begin{cases}a_1x+b_1y+c_1z=d_1\\ a_2x+b_2y+c_2z=d_2\\ a_3x+b_3y+c_3z=d_3\end{cases}", True)}</div>'
         + st('Conceptos y descripciones formales')
         + tarjetas(
             tarjeta('def', 'Sistema 3×3', '<p>Tres ecuaciones lineales con tres incógnitas. Su solución, si es única, es un <b>triple ordenado</b> (<i>x</i>, <i>y</i>, <i>z</i>) que cumple las tres. Cada ecuación representa un plano en el espacio y la solución es el punto común a los tres planos.</p>', 'OpenStax, ' + cita('ai45', '<i>Álgebra intermedia</i>, 4.5 «Resolver sistemas de ecuaciones con tres variables»') + '; ' + enlace(U['pc92'], '<i>Precálculo 2ed</i>, 9.2') + '.'),
             tarjeta('def', 'Método de eliminación', '<ol class="mb-0"><li>Con dos pares de ecuaciones se elimina la <b>misma</b> incógnita: queda un sistema 2×2.</li><li>Se resuelve el 2×2 (4.5).</li><li>Se sustituye en una ecuación original para obtener la tercera incógnita.</li><li>Se comprueba en las tres ecuaciones.</li></ol>', 'OpenStax, ' + cita('ai45', '<i>Álgebra intermedia</i>, 4.5') + '.'),
         )
         + ejemplo('ej-3x3', 'Ejemplo interactivo: resuelve tu sistema 3×3 por eliminación',
                   '<b>Propuesta inicial:</b> {0}. Escribe los coeficientes de cada ecuación (enteros, decimales o fracciones).',
                   camps, boton='Resolver',
                   ch=[('Cafetería', {'a1': '1', 'b1': '1', 'c1': '1', 'd1': '20', 'a2': '10', 'b2': '18', 'c2': '30', 'd2': '384', 'a3': '1', 'b3': '-1', 'c3': '1', 'd3': '6'}), ('Sin solución única', {'a1': '1', 'b1': '1', 'c1': '1', 'd1': '3', 'a2': '2', 'b2': '2', 'c2': '2', 'd2': '5', 'a3': '1', 'b3': '-1', 'c3': '1', 'd3': '1'})]).replace('{0}', tex(r'\begin{cases}x+y+z=6\\ 2x-y+z=3\\ x+2y-z=2\end{cases}'))
         + ejemplo('ej-p3', 'Ejemplo interactivo: un problema que lleva a un sistema 3×3',
                   '<b>Propuesta inicial:</b> una cafetería vendió <span class="c-par">20</span> bebidas entre aguas ($10), cafés ($18) y licuados ($30) y recaudó <span class="c-par">$384</span>. Se vendieron <span class="c-par">6</span> bebidas más entre aguas y licuados que cafés. ¿Cuántas de cada tipo?',
                   [campo('n', 'Total de bebidas', '20', ancho='8rem'), campo('pa', 'Precio agua', '10', ancho='7rem'), campo('pb', 'Precio café', '18', ancho='7rem'), campo('pc', 'Precio licuado', '30', ancho='7rem'), campo('t', 'Recaudado', '384', ancho='8rem'), campo('dif', 'Aguas + licuados − cafés', '6', ancho='9rem')], boton='Plantear y resolver'))
    cuerpo = leccion('a7', '7. Sistemas 3×3', '#880E4F', '7', b, apr=7, small='Eliminación: de 3×3 a 2×2 y a una incógnita', codigo='MAT1-U4-A07') + ejercicios() + fuentes([PROG, lt('ai45', 'OpenStax, <i>Álgebra intermedia</i>, 4.5 «Resolver sistemas de ecuaciones con tres variables»'), 'OpenStax. ' + enlace(U['pc92'], '<i>Precálculo 2ed</i>, 9.2 «Sistemas de ecuaciones lineales: tres variables»') + '.', PLANTILLA])
    return pagina('materias/mat1/u4-06-sistemas-de-ecuaciones-lineales-3-3.html', 'MAT1-U4-T06', '4.6 Sistemas de ecuaciones lineales 3×3', '4.6 Sistemas de ecuaciones lineales 3×3', A, '(x, y, z)', 'Triple ordenado x, y, z', cuerpo, 'mat1-u4-t06.js')


PAGINAS += [p31, p32, p33, p34, p41, p42, p43, p44, p45, p46]

if __name__ == '__main__':
    import sys
    sys.path.insert(0, str(R / 'tools'))
    for f in PAGINAS:
        print('✔', f())
