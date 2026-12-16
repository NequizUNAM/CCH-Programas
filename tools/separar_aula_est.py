#!/usr/bin/env python3
"""Separa las páginas Aula de Estadística del autor (tools/aula_est/*.html) en tres piezas:

  css/est/{app}.css            estilos propios de la página (sin la barra .app-navbar del Aula)
  js/labs/est/{app}.js         su código (los <script> en línea, en orden)
  tools/aula_est/cuerpo/{app}.html   el marcado del <body> sin header, footer ni scripts

Se corre una sola vez (o cuando el autor mande una versión nueva de su página).
Después, los .js separados se ajustan a mano para convivir con el sitio (ver comentarios «SITIO» en cada uno)
y tools/paginas_est.py arma las páginas de temática con esas piezas.
"""
import pathlib, re, sys

R = pathlib.Path(__file__).resolve().parent.parent
SRC = R / 'tools' / 'aula_est'
APPS = ['frecuencias', 'amplitudes', 'cuartiles', 'correlacion', 'probabilidad', 'fdp', 'normal']


def separa(app):
    h = (SRC / f'{app}.html').read_text(encoding='utf-8')
    css = '\n'.join(re.findall(r'<style>(.*?)</style>', h, re.S))
    # La barra .app-navbar es del header del Aula; en el sitio manda header.js.
    css = '\n'.join(l for l in css.split('\n') if '.app-navbar' not in l)
    body = re.search(r'<body[^>]*>(.*)</body>', h, re.S).group(1)
    corte = body.find('<script')
    marcado, resto = body[:corte], body[corte:]
    marcado = marcado.replace('<div id="app-header"></div>', '')
    marcado = re.sub(r'<footer.*?</footer>', '', marcado, flags=re.S)
    js = re.findall(r'<script>(.*?)</script>', resto, re.S)
    js = [j for j in js if j.strip()]
    (R / 'css' / 'est').mkdir(parents=True, exist_ok=True)
    (R / 'js' / 'labs' / 'est').mkdir(parents=True, exist_ok=True)
    (SRC / 'cuerpo').mkdir(exist_ok=True)
    (R / 'css' / 'est' / f'{app}.css').write_text(f'/* Estilos de la página Aula «{app}» del autor (separados por tools/separar_aula_est.py). */\n' + css.strip() + '\n', encoding='utf-8')
    (R / 'js' / 'labs' / 'est' / f'{app}.js').write_text(
        f'/* Código de la página Aula «{app}» del autor (separado por tools/separar_aula_est.py).\n'
        '   Ajustes para el sitio marcados con «SITIO». */\n' + '\n'.join(js).strip() + '\n', encoding='utf-8')
    (SRC / 'cuerpo' / f'{app}.html').write_text(marcado.strip() + '\n', encoding='utf-8')
    libs = re.findall(r'<script src="(https://cdn[^"]+)"', h)
    libs = [l for l in libs if 'bootstrap' not in l]
    print(f'{app}: css {len(css)} · js {sum(map(len, js))} · marcado {len(marcado)} · libs {libs}')


if __name__ == '__main__':
    for a in (sys.argv[1:] or APPS):
        separa(a)
