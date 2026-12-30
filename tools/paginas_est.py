#!/usr/bin/env python3
# ATENCIÓN (G26, 2026-12-29): este generador no conoce lo que se agregó a mano a las páginas de Estadística
# después del 17 de diciembre (ejercicios.css, ejercicios.js, los *-ej.js y los módulos de los anexos:
# axioma.js, est/anexos.js, est1-anexo-02.js, est2-anexo-03.js). No se corre sin integrar antes esos cambios:
# regenerar los borraría. Después de cualquier generador: php tools/huellas.php. Ver README, «Mantenimiento».
"""Genera las páginas de Estadística y Probabilidad I y II con el diseño Aula Digital del autor.

Dos tipos de página:
  · app: monta una página Aula del autor (piezas de tools/separar_aula_est.py) dentro del esqueleto del sitio.
         Las apps con grupos (probabilidad, fdp, normal) muestran primero las secciones de la temática
         (window.EST_TEMA, ver js/labs/est/tema.js).
  · nueva: página escrita con el mismo diseño y el motor común js/labs/est/motor-est.js.
Todas llevan: header y footer del sitio, hero, recuadro del programa (aprendizajes literales desde el JSON,
carta descriptiva), notas de revisión cuando hay correcciones al material y fuentes.

Uso:  py -3 tools/paginas_est.py            (todas)
      py -3 tools/paginas_est.py e12 e23    (algunas)
"""
import html, json, pathlib, re, sys

R = pathlib.Path(__file__).resolve().parent.parent
CUERPO = R / 'tools' / 'aula_est' / 'cuerpo'
sys.path.insert(0, str(R / 'tools'))
from paginas_est_datos import PAGINAS  # noqa: E402  (configuración y contenido de cada temática)

LIBS = {
    'frecuencias': ['https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js', 'https://cdn.jsdelivr.net/npm/sweetalert2@11'],
    'probabilidad': ['https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.2/dist/confetti.browser.min.js'],
}
GRUPOS = {'probabilidad', 'fdp', 'normal'}
APR_COL = ['#7048e8', '#1c7ed6', '#2f9e44', '#e8590c', '#c2255c', '#0c8599', '#e03131', '#5f3dc4']
e = lambda t: html.escape(str(t), quote=True)


def ver(url):
    """Agrega ?v=<huella del contenido> a un CSS/JS propio de Estadística: si el archivo cambia, el navegador
    descarga la versión nueva en lugar de usar la copia en caché (sin esto, un cambio puede «no verse»)."""
    import hashlib
    rel = url.replace('../../', '', 1)
    f = R / rel
    if not f.is_file():
        return url
    return f'{url}?v={hashlib.md5(f.read_bytes()).hexdigest()[:8]}'


def hero(p, ids_barras):
    syms = ''.join(f'<span class="sym" style="{s}">{t}</span>' for t, s in p.get('syms', []))
    barras = '<div class="hero-bars" id="hero-bars"></div>' if ids_barras else ''
    btns = ''.join(p.get('btns', []))
    carta = ('<button type="button" class="btn btn-light rounded-pill px-4 fw-semibold mb-1" data-bs-toggle="modal" data-bs-target="#modal-carta">'
             '<i class="bi bi-file-earmark-text me-1"></i>Carta descriptiva</button>')
    return (f'<header class="hero-header text-center {p.get("hero_mb", "mb-0")}">{barras}{syms}<div class="container">'
            f'<div class="est-unidad" data-unidad-titulo></div>'
            f'<h1 class="display-5 fw-bold"><i class="bi {p["icono"]} text-info me-2" aria-hidden="true"></i><span data-tema-titulo>{e(p["titulo"])}</span></h1>'
            f'<p class="lead mb-1">{p["lead"]}</p><p class="mb-3 text-light opacity-75">{p["sub"]}</p>'
            f'<div class="hero-btns d-flex gap-2 justify-content-center flex-wrap">{btns}{carta}</div></div></header>')


def programa(p):
    lis = []
    for i, (n, ir) in enumerate(p['apr']):
        links = ''.join(f'<a href="#{h}"><i class="bi bi-arrow-down-right-circle" aria-hidden="true"></i>{e(t)}</a>' for h, t in ir)
        lis.append(f'<li style="--c:{APR_COL[i % len(APR_COL)]}"><div data-aprendizaje="{n}">Aprendizaje {n}</div>'
                   + (f'<div class="est-apr__ir">Se trabaja en: {links}</div>' if links else '') + '</li>')
    notas = ('<button type="button" class="btn btn-sm btn-outline-danger rounded-pill" data-bs-toggle="modal" data-bs-target="#modal-notas">'
             f'<i class="bi bi-pencil-square me-1"></i>Notas de revisión ({len(p["notas"])})</button>') if p.get('notas') else ''
    return (f'<div class="est-prog" aria-label="Programa de estudio de esta temática"><div class="est-prog__head">'
            '<span class="est-prog__ico" aria-hidden="true"><i class="bi bi-mortarboard-fill"></i></span>'
            f'<div><div class="est-prog__k">Programa de Estudio 2024 · temática {e(p["num"])}</div><div class="est-prog__t">Aprendizajes de esta página</div></div>'
            '<div class="est-prog__btns"><button type="button" class="btn btn-sm btn-warning rounded-pill" data-bs-toggle="modal" data-bs-target="#modal-carta">'
            f'<i class="bi bi-file-earmark-text me-1"></i>Carta descriptiva</button>{notas}</div></div>'
            f'<ol class="est-apr">{"".join(lis)}</ol>'
            f'<p class="est-prog__nota">{p.get("nota_prog", "Los aprendizajes se citan textualmente del programa oficial. Toca un enlace para ir a la sección donde se trabaja.")}</p></div>')


def modal_notas(p):
    if not p.get('notas'):
        return ''
    filas = ''.join(f'<tr><td><span class="small text-muted">{e(d["donde"])}</span><div class="dice">{d["dice"]}</div></td><td class="debe">{d["debe"]}</td><td>{d["porque"]}</td></tr>' for d in p['notas'])
    return ('<div class="modal fade" id="modal-notas" tabindex="-1" aria-labelledby="modal-notas-t" aria-hidden="true"><div class="modal-dialog modal-xl modal-dialog-scrollable"><div class="modal-content">'
            '<div class="modal-header"><h2 class="modal-title fs-5 fw-bold" id="modal-notas-t"><i class="bi bi-pencil-square text-danger me-2"></i>Notas de revisión del material</h2>'
            '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button></div><div class="modal-body bg-light">'
            '<p class="small text-muted">Correcciones aplicadas en esta página respecto a la versión original del material.</p>'
            f'<div class="table-responsive"><table class="est-notas"><thead><tr><th>Dice</th><th>Debe decir</th><th>Por qué</th></tr></thead><tbody>{filas}</tbody></table></div>'
            '</div></div></div></div>')


def fuentes(p):
    return ('<section class="est-fuentes" id="fuentes" aria-labelledby="fuentes-t"><h2 id="fuentes-t"><i class="bi bi-bookmarks-fill text-warning me-2"></i>Fuentes</h2>'
            '<ol>' + ''.join(f'<li>{x}</li>' for x in p['fuentes']) + '</ol></section>')


def renumera_lecciones(m, nav_txt):
    """Apps con .lesson: renumera las cabeceras y rehace la barra de secciones en el orden final."""
    k = [0]
    def num(mm):
        k[0] += 1
        return f'{mm.group(1)}{k[0]}{mm.group(2)}'
    m = re.sub(r'(<div class="lesson-head[^"]*"[^>]*><div class="num">)[^<]*(</div>)', num, m)
    orig = dict(re.findall(r'<a href="#([^"]+)"[^>]*>\s*\d+[a-z]?\.\s*([^<]*)</a>', m.split('</nav>')[0]))
    ids = re.findall(r'<section class="lesson[^"]*" id="([^"]+)"', m)
    extra = re.findall(r'<a href="#"[^>]*data-iv-open[^>]*>.*?</a>', m.split('</nav>')[0], re.S)
    links = ''.join(f'<a href="#{i}">{n + 1}. {e(nav_txt.get(i, orig.get(i, i)))}</a>' for n, i in enumerate(ids)) + ''.join(extra)
    return re.sub(r'(<nav class="sec-nav" id="sec-nav">).*?(</nav>)', lambda mm: mm.group(1) + links + mm.group(2), m, count=1, flags=re.S)


def cuerpo_app(p):
    app = p['app']
    m = (CUERPO / f'{app}.html').read_text(encoding='utf-8')
    m = re.sub(r'<header class="hero-header.*?</header>', lambda _: hero(p, app not in GRUPOS), m, count=1, flags=re.S)
    m = m.replace('<main>', '<main id="contenido">', 1)
    prog = programa(p)
    if app in GRUPOS:
        m = m.replace('id="content">', 'id="content">' + prog, 1)
        if p.get('nuevas'):
            primera = m.index('<section class="sec"')
            m = m[:primera] + ''.join(p['nuevas']) + m[primera:]
            # enlaces de la barra para las secciones nuevas (tema.js los renumera)
            if p.get('nav_nuevas') and '<nav class="sec-nav" id="sec-nav">' in m and app == 'probabilidad':
                add = ''.join(f'<a href="#{i}" data-g="{g}">0 {e(t)}</a>' for i, g, t in p['nav_nuevas'])
                m = m.replace('<nav class="sec-nav" id="sec-nav">', '<nav class="sec-nav" id="sec-nav">' + add, 1)
    else:
        m = re.sub(r'(<div class="container mb-5"[^>]*>)', lambda mm: mm.group(1) + prog, m, count=1)
        if p.get('antes'):
            i = m.index('<section class="lesson')
            m = m[:i] + ''.join(p['antes']) + m[i:]
        if p.get('despues'):
            i = m.rindex('</section>') + len('</section>')
            m = m[:i] + ''.join(p['despues']) + m[i:]
        if p.get('renumera', True):
            m = renumera_lecciones(m, p.get('nav', {}))
        else:   # la app numera sus secciones por JS (cuartiles): solo se agregan los enlaces nuevos
            for i, t, antes_de in p.get('nav_nuevas', []):
                m = m.replace(f'<a href="#{antes_de}">', f'<a href="#{i}">{e(t)}</a><a href="#{antes_de}">', 1)
    # fuentes antes del cierre de </main>
    i = m.rindex('</main>')
    m = m[:i] + '<div class="container">' + fuentes(p) + '</div>' + m[i:]
    return m


def pagina(clave, p):
    base = '../../'
    app = p.get('app')
    css = [f'{base}css/est-aula.css'] + ([f'{base}css/est/{app}.css'] if app else [f'{base}css/est/normal.css', f'{base}css/est/nuevas.css']) + [f'{base}css/est/extras.css']
    cuerpo = cuerpo_app(p) if app else p['cuerpo'](p, hero, programa, fuentes)
    libs = LIBS.get(app, []) + p.get('libs', [])
    js = []
    if app in GRUPOS or p.get('tema_js'):
        js.append(f'{base}js/labs/est/tema.js')
    pre = ''
    if p.get('secs'):
        pre = f'  <script>window.EST_TEMA = {json.dumps({"secs": p["secs"], "nombre": p.get("grupo", "Este tema")}, ensure_ascii=False)};</script>\n'
    if app:
        js.append(f'{base}js/labs/est/{app}.js')
    else:
        js.append(f'{base}js/labs/est/motor-est.js')
    if p.get('js'):
        if app:
            js.append(f'{base}js/labs/est/extras.js')
        js.append(f'{base}js/labs/{p["js"]}')
    h = f'''<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{e(p["num"] + " " + p["titulo_doc"])} · {e(p["asig"])} · NEQUIZ</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" rel="stylesheet">
  <link href="{base}css/main.css" rel="stylesheet">
{chr(10).join(f'  <link href="{ver(c)}" rel="stylesheet">' for c in css)}
</head>
<body class="est-aula" data-base="{base}" data-codigo="{p["codigo"]}">
  <div id="site-header"></div>
  {cuerpo}
  {modal_notas(p)}
  <div id="site-footer"></div>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/jsrender@1.0.13/jsrender.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
{chr(10).join(f'  <script src="{l}"></script>' for l in libs)}
  <script src="{base}js/config.js"></script>
  <script src="{base}js/model/data.js"></script>
  <script src="{base}js/views/header.js"></script>
  <script src="{base}js/views/footer.js"></script>
  <script src="{base}js/views/util.js"></script>
  <script src="{base}js/views/asignatura-view.js"></script>
  <script src="{base}js/views/tema-view.js"></script>
  <script src="{base}js/controllers/app.js"></script>
  <script src="{base}js/views/cifras.js" defer></script>
  <script>window.EST_DEC = 2; /* README Regla 10.2: decimales de los resultados por defecto */</script>
{pre}{chr(10).join(f'  <script src="{ver(j)}"></script>' for j in js)}
</body>
</html>
'''
    (R / p['archivo']).write_text(h, encoding='utf-8')
    print('ok', clave, p['archivo'])


if __name__ == '__main__':
    sel = sys.argv[1:] or list(PAGINAS)
    for k in sel:
        pagina(k, PAGINAS[k])
