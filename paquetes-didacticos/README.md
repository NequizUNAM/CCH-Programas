# Paquetes didácticos (Programa de Estudio 2024)

Un paquete en Word por materia, con el mismo formato: por cada unidad, el propósito, los aprendizajes y la temática literales del Programa de Estudio 2024; por cada temática, **un ejemplo a detalle** que va presentando los conceptos y las definiciones; ejercicios graduados al final de cada unidad y anexos al final (soluciones, práctica final cuando aplica, formulario, conceptos y fuentes).

Formato: márgenes laterales de 1 cm, Arial 11, código en Consolas 10, colores fijos por variable en las fórmulas, recuadros por tipo (definición, cita, nota, error común, sugerencia) y pie «Autor: Pedro Nequiz · 2026».

| Materia | Archivo | Ejemplo conductor | Ejercicios (anexo en el sitio) | Práctica final |
|---|---|---|---|---|
| Matemáticas I | `word/Paquete didactico Matematicas I v1.docx` | — | 46 · `materias/mat1/anexo-03-ejercicios.html` | — |
| Matemáticas II | `word/Paquete didactico Matematicas II v1.docx` | — | 46 · `materias/mat2/anexo-03-ejercicios.html` | — |
| Matemáticas III | `word/Paquete didactico Matematicas III v1.docx` | — | 44 · `materias/mat3/anexo-03-ejercicios.html` | — |
| Matemáticas IV | `word/Paquete didactico Matematicas IV v1.docx` | — | 49 · `materias/mat4/anexo-03-ejercicios.html` | — |
| Estadística y Probabilidad I | `word/Paquete didactico Estadistica I v1.docx` | Calificaciones de 60 alumnos | 42 · `materias/est1/anexo-04-ejercicios.html` | `materias/est1/anexo-05-practica-final.html` |
| Estadística y Probabilidad II | `word/Paquete didactico Estadistica II v1.docx` | Calificaciones de 60 alumnos | 42 · `materias/est2/anexo-05-ejercicios.html` | `materias/est2/anexo-06-practica-final.html` |
| Cibernética y Computación I | `word/Paquete didactico Cibernetica I v1.docx` | El carro | 42 · `materias/cib1/anexo-05-ejercicios.html` | — |
| Cibernética y Computación II | `word/Paquete didactico Cibernetica II v1.docx` | El carro | 40 · `materias/cib2/anexo-02-ejercicios.html` (antes 30) | `materias/cib2/anexo-04-practica-final.html` |

## Notas

- Las páginas HTML de ejercicios y de prácticas finales viven en la carpeta de cada materia (`materias/…`), junto a sus demás anexos, porque el sitio las enlaza desde ahí y están registradas en `data/catalogo.json`.
- Los datos del ejemplo conductor de Estadística son la hoja «Calf.» de `js/labs/est1-u1-t02.js`. En la Unidad 2 de Estadística I, las horas de estudio y la variable «entregó todas las tareas» son **ilustrativas** y están marcadas así en el Word.
- El anexo de Cibernética II conserva los ejercicios 1 a 30 con su número; los 31 a 40 son la sección «Práctica extra» (generador: `tools/cib/anexo_ejercicios_cib2.php`).
- La rúbrica del profesor de Cibernética II, con las pruebas ocultas, **no está en este repositorio**: el Word de aquí es la versión para el alumnado.
