#!/usr/bin/env python3
"""Construye checklist.json inicial (solo si no existe) a partir de tools/_paginas.json."""
import json, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
if (R / 'checklist.json').exists(): raise SystemExit('checklist.json ya existe; no se sobrescribe.')
F = '2026-12-15'
def g(i, t, estado, archivos, notas=''): return dict(orden=i, titulo=t, estado=estado, fecha=F if estado != 'pendiente' else None, archivos=archivos, notas=notas)
cl = dict(
  proyecto='Pagina Web CCH (0056 · plataforma-git-programa-2024)',
  version=1, actualizado=F,
  instrucciones=[
    'Archivo vivo: se actualiza en cada cambio. Orden de construcción = campo "orden".',
    'Estados: pendiente → en-progreso → hecho (construido en local) → aplicado (revisado por el autor y publicado).',
    'Bloques de la plantilla: 1 encabezado, 2 hero y carta dinámica, 3 desarrollo teórico, 4 SVG interactivo, 5 laboratorio, 6 actividades y autoevaluación, 7 navegación y pie. "n/a" = no aplica a esa página.',
    'Cada cambio se anota en "cambios" de la página (o en "bitacora" si es general) con fecha y si ya fue aplicado.'],
  estados=['pendiente', 'en-progreso', 'hecho', 'aplicado', 'n/a'],
  generales=[
    g(1, 'Estructura de carpetas tipo MVC sencilla (css, js/model, js/views, js/controllers, data, materias, assets, tools)', 'hecho', ['/']),
    g(2, 'Datos: programa-2024-unificado.json, catalogo.json (ligero) y un JSON por asignatura', 'hecho', ['data/']),
    g(3, 'Estilos base mobile-first (variables UNAM, header, footer, index)', 'hecho', ['css/main.css']),
    g(4, 'Header compartido: navbar fija, selector de asignaturas, migas', 'hecho', ['js/views/header.js'], 'Escudos UNAM/CCH provisionales (texto). Falta auth-modal.js (control docente).'),
    g(5, 'Footer compartido pequeño (una línea)', 'hecho', ['js/views/footer.js']),
    g(6, 'Index: cards por asignatura, unidades en fila; 2x2 en celular', 'hecho', ['index.html', 'js/views/index-view.js']),
    g(7, 'Páginas vacías de 8 asignaturas (índice) y 199 temáticas, solo header y footer', 'hecho', ['materias/']),
    g(8, 'README de reglas (incluye diseño responsivo)', 'hecho', ['README.md']),
    g(9, 'Escudos oficiales UNAM y CCH en assets/img (pedir archivos al autor)', 'pendiente', ['assets/img/']),
    g(10, 'auth-modal.js: modal de control docente en aula (Bloque 1)', 'pendiente', ['js/views/auth-modal.js']),
    g(11, 'Índice de cada asignatura: lista de unidades y temáticas con anclas #u1…', 'pendiente', ['materias/*/index.html']),
    g(12, 'Bloque 2: hero + carta descriptiva dinámica + botón del modal literal', 'pendiente', ['js/views/carta-view.js']),
    g(13, 'Bloque 7: navegación Lección anterior / siguiente', 'pendiente', ['js/views/nav-view.js']),
    g(14, 'KaTeX y utilidades compartidas (fórmulas desde tematicaLatex)', 'pendiente', ['js/views/katex-util.js']),
    g(15, 'Tablas de frecuencias de 4 colores (Estadística) y visor de código (Cibernética)', 'pendiente', ['css/', 'js/views/'])],
  bitacora=[dict(fecha=F, descripcion='Proyecto reiniciado desde cero: estructura, datos, index, header, footer y páginas vacías', aplicado=False)],
  paginas=json.load(open(R / 'tools/_paginas.json', encoding='utf-8')))
json.dump(cl, open(R / 'checklist.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('checklist.json:', len(cl['paginas']), 'páginas')
