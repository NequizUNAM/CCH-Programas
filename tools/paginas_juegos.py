"""Genera el anexo A.4 «Laboratorio de juegos» de Matemáticas I a IV y lo registra en data/catalogo.json.
Uso, desde la raíz:  python tools/paginas_juegos.py && php tools/huellas.php
Para agregar un juego: programarlo en js/labs/juegos-mat.js (JUEGOS.nombre) y añadir aquí su fila.
Guía de diseño: docs/simulaciones/README.md"""
import json, re
from pathlib import Path

R = Path(__file__).resolve().parent.parent
CAT = R / 'data' / 'catalogo.json'
P = 'https://phet.colorado.edu/es/simulations/'
COL = ['#1c7ed6', '#2f9e44', '#B45309', '#7048e8', '#C2255C', '#00838F']
# (juego, variante, título, qué se practica, temas, simulaciones de referencia)
J = {
 1: [
  ('taller', '', 'Taller de fracciones', 'Cambia las partes y toca la figura para ver la fracción, el decimal y el porcentaje al mismo tiempo.', ['1.1', '1.2'], ['fractions-intro', 'fractions-equality']),
  ('construye', '', 'Construye la fracción', 'Divide y colorea la figura para mostrar la fracción que se pide.', ['1.2', '1.3'], ['build-a-fraction', 'fractions-mixed-numbers']),
  ('piezas', '', 'Arma con piezas', 'Suma medios, tercios, cuartos y otras piezas hasta llegar a la meta.', ['1.4', '1.7'], ['build-a-fraction']),
  ('parejas', 'fracciones', 'Parejas equivalentes', 'Une cada fracción con su figura, decimal o porcentaje.', ['1.2', '1.3'], ['fraction-matcher']),
  ('enteros', '', 'Saltos en la recta', 'Suma y resta números positivos y negativos moviendo un punto.', ['1.1', '1.4'], ['number-line-operations', 'number-line-integers']),
  ('mezcla', '', 'Mezclas proporcionales', 'Conserva el tono de una mezcla al cambiar la cantidad.', ['2.1', '2.5'], ['proportion-playground', 'ratio-and-proportion']),
  ('maquina', '', 'Máquina de funciones', 'Descubre las operaciones que convierten cada entrada en su salida.', ['2.2', '2.6', '3.2'], ['function-builder']),
  ('terminos', '', 'Junta términos semejantes', 'Simplifica una expresión uniendo fichas del mismo tipo.', ['3.1', '3.3'], ['expression-exchange']),
  ('traza', '', 'Traza la recta', 'Coloca dos puntos para trazar la recta de una ecuación.', ['2.6', '4.1', '4.2'], ['graphing-lines', 'graphing-slope-intercept'])],
 2: [
  ('area', '', 'Rectángulos algebraicos', 'Usa el área de un rectángulo para multiplicar y factorizar.', ['1.3'], ['area-model-algebra']),
  ('parejas', 'cuadraticas', 'Factorizada y desarrollada', 'Une cada producto de binomios con su trinomio.', ['1.3', '2.5'], ['fraction-matcher']),
  ('curva', 'parabola', 'Ajusta la parábola', 'Cambia la abertura y el vértice hasta igualar la curva.', ['2.3', '2.4', '2.6'], ['graphing-quadratics']),
  ('cuadrilatero', '', 'Forma el cuadrilátero', 'Mueve cuatro vértices para cumplir las propiedades pedidas.', ['3.10'], ['quadrilateral']),
  ('cuadricula', '', 'Área y perímetro', 'Construye figuras con el área y el perímetro indicados.', ['3.10', '4.12'], ['area-builder'])],
 3: [
  ('parejas', 'trig', 'Valores de 30°, 45° y 60°', 'Une cada razón trigonométrica con su valor exacto.', ['1.2'], ['fraction-matcher']),
  ('curva', 'recta', 'Ajusta la recta', 'Encuentra la pendiente y la ordenada al origen.', ['2.4', '3.4'], ['graphing-slope-intercept']),
  ('curva', 'parabola3', 'Ajusta la parábola con su foco', 'Mueve el vértice y cambia la distancia al foco.', ['4.2', '4.3'], ['graphing-quadratics']),
  ('curva', 'circulo', 'Ajusta la circunferencia', 'Encuentra el centro y el radio.', ['5.1'], []),
  ('curva', 'elipse', 'Ajusta la elipse', 'Encuentra el centro y los dos semiejes.', ['5.6', '5.7'], ['keplers-laws'])],
 4: [
  ('maquina', 'inversa', 'Máquina inversa', 'Arma la función que deshace las operaciones de otra.', ['1.1', '3.9'], ['function-builder']),
  ('curva', 'expo', 'Ajusta la exponencial', 'Encuentra el valor inicial y la base.', ['3.2', '3.3'], []),
  ('parejas', 'logs', 'Logaritmo y potencia', 'Une cada logaritmo con su forma exponencial.', ['3.6', '3.9'], ['fraction-matcher']),
  ('parejas', 'angulos', 'Grados y radianes', 'Une cada medida en grados con su medida en radianes.', ['4.3'], ['fraction-matcher']),
  ('circulo', '', 'Gira en el círculo unitario', 'Coloca el ángulo que cumple la condición.', ['4.2', '4.3', '4.4'], ['trig-tour']),
  ('curva', 'seno', 'Ajusta la onda', 'Cambia amplitud, periodo, desfase y altura.', ['4.5', '4.6'], ['trig-tour', 'fourier-making-waves'])],
}
NOM = {'fractions-intro': 'Fracciones: Intro', 'fractions-equality': 'Igualdad de fracciones', 'build-a-fraction': 'Construye una fracción', 'fractions-mixed-numbers': 'Fracciones: números mixtos',
       'fraction-matcher': 'Parejas de fracciones', 'number-line-operations': 'Recta numérica: operaciones', 'number-line-integers': 'Recta numérica: enteros', 'proportion-playground': 'Proporciones',
       'ratio-and-proportion': 'Razón y proporción', 'function-builder': 'Generador de funciones', 'expression-exchange': 'Cambio de expresiones', 'graphing-lines': 'Graficando rectas',
       'graphing-slope-intercept': 'Pendiente e intersección', 'area-model-algebra': 'Modelo de áreas: álgebra', 'graphing-quadratics': 'Graficando cuadráticas', 'quadrilateral': 'Cuadrilátero',
       'area-builder': 'Constructor de áreas', 'keplers-laws': 'Leyes de Kepler', 'trig-tour': 'Tour trigonométrico', 'fourier-making-waves': 'Fourier: creando ondas'}
ROM = {1: 'I', 2: 'II', 3: 'III', 4: 'IV'}
ARCH = 'anexo-04-laboratorio-de-juegos.html'


def seccion(i, g, temas):
    juego, op, tit, sub, ts, _ = g
    c, idj = COL[i % 6], f'j{i + 1}'
    enl = ' '.join(f'<a class="chipx" href="{temas[t]}">{t}</a>' for t in ts)
    op = f' data-op="{op}"' if op else ''
    caja = f'<div class="jm" data-juego="{juego}"{op}></div>'
    if juego != 'taller':
        caja = (f'<button type="button" class="btn-lab jm-abrir" aria-expanded="false" aria-controls="{idj}-c"><i class="bi bi-controller" aria-hidden="true"></i> Ejercicio: Inténtalo tú mismo <i class="bi bi-chevron-down" aria-hidden="true"></i></button>\n'
                f'<div id="{idj}-c" class="mt-3" hidden>{caja}</div>')
    return (f'<section class="leccion revela" id="{idj}" data-nav="{tit}" style="--c:{c}" aria-labelledby="{idj}-t"><div class="leccion__head"><span class="leccion__num" aria-hidden="true">{i + 1}</span>'
            f'<div><h2 class="leccion__tit" id="{idj}-t">{tit}</h2><small>{sub}</small></div></div><div class="leccion__body">\n'
            f'<p class="jm-temas"><b>Temas para repasar:</b> {enl}</p>\n{caja}\n</div></section>')


def pagina(m, asig):
    carpeta = R / 'materias' / f'mat{m}'
    temas = {t['numeracion']: Path(t['archivo']).name for u in asig['unidades'] for t in (u.get('tematicas') or u.get('temas'))}
    # cabecera y scripts: los mismos del anexo A.3, para que un cambio de la plantilla llegue aquí
    base = (carpeta / 'anexo-03-ejercicios.html').read_text(encoding='utf8')
    cab, cola = base[:base.index('<main')], base[base.index('  </main>'):]
    desc = f'Matemáticas {ROM[m]} · Anexo A.4: Laboratorio de juegos con {len(J[m])} actividades interactivas por niveles. Material de apoyo del sitio Programas de Estudio 2024 del CCH-UNAM, Plantel Oriente.'
    cab = re.sub(r'<title>.*?</title>', f'<title>A.4 Laboratorio de juegos · Matemáticas {ROM[m]} · NEQUIZ</title>', cab)
    cab = re.sub(r'(<meta name="description" content=")[^"]*', lambda x: x[1] + desc, cab)
    cab = re.sub(r'(<meta property="og:title" content=")[^"]*', lambda x: x[1] + f'A.4 Laboratorio de juegos · Matemáticas {ROM[m]}', cab)
    cab = re.sub(r'(<meta property="og:description" content=")[^"]*', lambda x: x[1] + desc, cab)
    cab = cab.replace('anexo-03-ejercicios.html', ARCH).replace('anexo-ejercicios.css', 'juegos-mat.css').replace(f'MAT{m}-AX03', f'MAT{m}-AX04')
    cola = re.sub(r'( *)<script src="\.\./\.\./js/labs/anexo-ejercicios\.js[^"]*"></script>', r'\1<script src="../../js/labs/motor-mat.js"></script>\n\1<script src="../../js/labs/juegos-mat.js"></script>', cola)
    refs = sorted({s for g in J[m] for s in g[5]}, key=lambda s: NOM[s])
    fuentes = ('<li>Escuela Nacional Colegio de Ciencias y Humanidades, UNAM. <i>Programas de Estudio 2024, Área de Matemáticas, Matemáticas I a IV</i>. Primera edición, julio de 2024.</li>'
               '<li>PhET Interactive Simulations, Universidad de Colorado Boulder. Simulaciones consultadas como referencia didáctica: ' + ', '.join(f'<a href="{P}{s}" target="_blank" rel="noopener">{NOM[s]}</a>' for s in refs) +
               '. Los juegos, textos y figuras de esta página son propios; este sitio no está afiliado a PhET.</li>')
    sec = '\n'.join(seccion(i, g, temas) for i, g in enumerate(J[m]))
    return f'''{cab}<main id="contenido">
    <header class="tema-hero" data-barras>
      <div class="contenedor">
        <h1 class="tema-hero__unidad">Anexo complementario · Matemáticas {ROM[m]}</h1>
        <p class="tema-hero__tema">A.4 Laboratorio de juegos</p>
        <p class="tema-hero__sub">aprende moviendo, armando y probando</p>
        <div class="tema-hero__acciones"><span class="tema-hero__horas">{len(J[m])} actividades · 3 niveles · retos nuevos cada vez</span></div>
      </div>
    </header>
    <nav class="sec-nav" id="sec-nav" aria-label="Secciones de esta página"></nav>
    <div class="contenedor pagina">
      <article class="tarjeta tarjeta--ctx my-3"><h2 class="h5">Cómo jugar</h2><p class="mb-0">Elige un nivel y resuelve cada reto. Puedes intentarlo las veces que quieras; cuenta como acierto si lo logras a la primera. Si te atoras, abre «Mostrar respuesta» para ver los pasos. Tus resultados no se guardan.</p></article>
{sec}
<section id="fuentes" data-nav="Fuentes" aria-labelledby="fuentes-t"><h3 class="seccion-titulo" id="fuentes-t">Fuentes</h3><ol class="fuentes">{fuentes}</ol></section>
    </div>
{cola}'''


def main():
    crudo = CAT.read_bytes().decode('utf8')
    cat = json.loads(crudo)
    for a in cat['asignaturas']:
        x = re.fullmatch(r'MAT([1-4])', a['codigo'])
        if not x:
            continue
        m = int(x[1])
        arch = f'materias/mat{m}/{ARCH}'
        (R / arch).write_text(pagina(m, a), encoding='utf8', newline='\n')
        cod = f'MAT{m}-AX04'
        if cod not in crudo:  # inserta solo el renglón nuevo, sin reescribir el resto del catálogo
            nl = '\r\n' if '\r\n' in crudo else '\n'
            ini = crudo.index(f'"codigo": "MAT{m}-AX03"')
            fin = crudo.index('}', ini) + 1
            nuevo = nl.join([',', '    {', f'     "codigo": "{cod}",', '     "numeracion": "A.4",', f'     "titulo": "Laboratorio de juegos: {len(J[m])} actividades interactivas por niveles (complementario)",', f'     "archivo": "{arch}"', '    }'])
            crudo = crudo[:fin] + nuevo + crudo[fin:]
        print(arch, len(J[m]), 'juegos')
    json.loads(crudo)
    CAT.write_bytes(crudo.encode('utf8'))


if __name__ == '__main__':
    main()
