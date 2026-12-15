#!/usr/bin/env python3
"""Herramienta de desarrollo (no se despliega). Regenera a partir de data/programa-2024-unificado.json:
   - rutas/slug de cada temática, data/catalogo.json, data/asignaturas/<carpeta>.json
   - páginas HTML vacías (solo header/footer compartidos), siempre que NO existan ya (no pisa trabajo)
   Uso:  python3 tools/generar.py [--sobrescribir-paginas]  (solo reescribe páginas que siguen vacías)"""
import json, re, sys, unicodedata, pathlib
RAIZ = pathlib.Path(__file__).resolve().parent.parent
SOBRE = '--sobrescribir-paginas' in sys.argv
FECHA = '2026-12-15'

def slug(t, n=60):
    t = unicodedata.normalize('NFD', t.lower())
    t = ''.join(c for c in t if unicodedata.category(c) != 'Mn')
    t = re.sub(r'[^a-z0-9]+', '-', t).strip('-')
    if len(t) > n: t = t[:n].rsplit('-', 1)[0]
    p = t.split('-')
    while len(p) > 1 and p[-1] in ('de','del','la','las','el','los','y','e','o','en','con','para','por','a','al','entre','que','su','sus','un','una'): p.pop()
    return '-'.join(p)

PLANTILLA = '''<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{titulo} · NEQUIZ</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" rel="stylesheet">
  <link href="../../css/main.css" rel="stylesheet">
</head>
<body data-base="../../" data-codigo="{codigo}">
  <div id="site-header"></div>
  <main id="contenido">
    <!-- Cuerpo vacío: los bloques 2 a 6 se construyen pagina por pagina (ver checklist.json). -->
  </main>
  <div id="site-footer"></div>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/jsrender@1.0.13/jsrender.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
  <script src="../../js/config.js"></script>
  <script src="../../js/model/data.js"></script>
  <script src="../../js/views/header.js"></script>
  <script src="../../js/views/footer.js"></script>
  <script src="../../js/views/util.js"></script>
  <script src="../../js/views/asignatura-view.js"></script>
  <script src="../../js/views/tema-view.js"></script>
  <script src="../../js/controllers/app.js"></script>
</body>
</html>
'''

u = json.load(open(RAIZ / 'data/programa-2024-unificado.json', encoding='utf-8'))
cat = {'version': 1, 'actualizado': FECHA, 'asignaturas': []}
paginas = []
orden = 1
paginas.append(dict(orden=orden, id='INDEX', tipo='index', archivo='index.html', numeracion=None, titulo='Página principal',
    estado='hecho', bloques={'1': 'hecho', '2': 'n/a', '3': 'n/a', '4': 'n/a', '5': 'n/a', '6': 'n/a', '7': 'hecho'},
    cambios=[dict(fecha=FECHA, descripcion='Index con cards por asignatura (unidades en fila; 2x2 en celular), header y footer compartidos', aplicado=False)]))
creadas = 0
for a in u['asignaturas']:
    a['carpeta'] = a['codigo'].lower()
    ca = dict(codigo=a['codigo'], carpeta=a['carpeta'], nombre=a['nombre'], orden=a['orden'], unidades=[])
    d = RAIZ / 'materias' / a['carpeta']; d.mkdir(parents=True, exist_ok=True)
    # índice de asignatura (vacío)
    f = d / 'index.html'
    if not f.exists() or (SOBRE and 'Cuerpo vacío' in f.read_text(encoding='utf-8')):
        f.write_text(PLANTILLA.format(titulo=a['nombre'], codigo=a['codigo']), encoding='utf-8'); creadas += 1
    orden += 1
    paginas.append(dict(orden=orden, id=a['codigo'], tipo='asignatura', archivo=f"materias/{a['carpeta']}/index.html",
        numeracion=None, titulo=a['nombre'], estado='esqueleto',
        bloques={'1': 'hecho', '2': 'pendiente', '3': 'n/a', '4': 'n/a', '5': 'n/a', '6': 'n/a', '7': 'hecho'},
        cambios=[dict(fecha=FECHA, descripcion='Página creada vacía con header y footer compartidos', aplicado=False)]))
    for un in a['unidades']:
        cu = dict(codigo=un['codigo'], numero=un['numero'], titulo=un['titulo'], horas=un['horas'], temas=[])
        for t in un['temas']:
            nn = t['numeracion'].split('.')[1].zfill(2)
            t['slug'] = slug(t['titulo'])
            t['archivo'] = f"materias/{a['carpeta']}/u{un['numero']}-{nn}-{t['slug']}.html"
            cu['temas'].append(dict(codigo=t['codigo'], numeracion=t['numeracion'], titulo=t['titulo'], archivo=t['archivo']))
            f = RAIZ / t['archivo']
            if not f.exists() or (SOBRE and 'Cuerpo vacío' in f.read_text(encoding='utf-8')):
                f.write_text(PLANTILLA.format(titulo=f"{t['numeracion']} {t['titulo']} · {a['nombre']}", codigo=t['codigo']), encoding='utf-8'); creadas += 1
            orden += 1
            paginas.append(dict(orden=orden, id=t['codigo'], tipo='tematica', archivo=t['archivo'], numeracion=t['numeracion'],
                titulo=t['titulo'], estado='esqueleto',
                bloques={'1': 'hecho', '2': 'pendiente', '3': 'pendiente', '4': 'pendiente', '5': 'pendiente', '6': 'pendiente', '7': 'hecho'},
                cambios=[dict(fecha=FECHA, descripcion='Página creada vacía con header y footer compartidos', aplicado=False)]))
        ca['unidades'].append(cu)
    cat['asignaturas'].append(ca)
    json.dump({k: u[k] for k in ('proyecto', 'programa', 'escuela', 'autor', 'nomenclatura')} | a,
              open(RAIZ / 'data/asignaturas' / f"{a['carpeta']}.json", 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
json.dump(u, open(RAIZ / 'data/programa-2024-unificado.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
json.dump(cat, open(RAIZ / 'data/catalogo.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
json.dump(paginas, open(RAIZ / 'tools/_paginas.json', 'w', encoding='utf-8'), ensure_ascii=False)
print('páginas creadas:', creadas, '| entradas de checklist:', len(paginas))
