#!/usr/bin/env python3
"""Recalcula «resumen» de checklist.json (el checklist único del repositorio) y valida sus estados.

Uso, desde la raíz del repositorio:  python3 tools/checklist.py
"""
import json, pathlib, collections, sys
R = pathlib.Path(__file__).resolve().parent.parent
F = R / 'checklist.json'
cl = json.loads(F.read_text(encoding='utf-8'))
VALIDOS = set(cl['estados'])
errores = []

def cuenta(items, clave='estado'):
    c = collections.Counter()
    for it in items:
        e = it[clave] if isinstance(it, dict) else it
        if e not in VALIDOS: errores.append(f"estado desconocido «{e}» en {it.get('id', it.get('n', '?')) if isinstance(it, dict) else it}")
        c[e] += 1
    return dict(sorted(c.items()))

paginas = [cl['portal']] + [p for a in cl['asignaturas'] for p in [a['indice']] + a['tematicas'] + a.get('anexos', [])]
for p in paginas:
    for b, e in p.get('bloques', {}).items():
        if e not in VALIDOS: errores.append(f"bloque {b} de {p['id']}: estado desconocido «{e}»")
infos = [t['infografia'] for a in cl['asignaturas'] for t in a['tematicas'] if 'infografia' in t]

cl['resumen'] = {
    'paginas': {'total': len(paginas), **cuenta(paginas)},
    'por_asignatura': {a['clave']: cuenta([a['indice']] + a['tematicas'] + a.get('anexos', [])) for a in cl['asignaturas']},
    'tareas': {'total': len(cl['tareas']), **cuenta(cl['tareas'])},
    'verificaciones': {'total': len(cl['verificaciones']['puntos']), **cuenta(cl['verificaciones']['puntos'])},
    'infografias': {'total': len(infos), **cuenta(infos)},
    'por_revisar': [p['id'] for p in paginas if p['estado'] == 'revisar'],
    'bitacora': len(cl['bitacora']),
}
if errores:
    print('\n'.join(errores)); sys.exit(1)
F.write_text(json.dumps(cl, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
r = cl['resumen']
print(f"checklist.json: {r['paginas']['total']} páginas, {r['tareas']['total']} tareas, "
      f"{r['verificaciones']['total']} verificaciones, {r['infografias']['total']} infografías, {len(r['por_revisar'])} por revisar")
