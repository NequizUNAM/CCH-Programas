#!/usr/bin/env python3
"""Plantilla de página de temática (7 bloques, estilo Aula con colores UNAM).

Funciones para armar el HTML estático de una temática; los textos literales del programa
(unidad, temática, aprendizajes y carta descriptiva) los rellena js/views/tema-view.js desde el JSON.
Los laboratorios los monta js/labs/motor-mat.js + js/labs/{asig}-u{n}-t{nn}.js.
Sirve para cualquier asignatura: ver tools/paginas_mat1.py como ejemplo de uso.
"""
import collections, html, json, pathlib, re

R = pathlib.Path(__file__).resolve().parent.parent


def tex(t, display=False, cls=''):
    """Fórmula KaTeX (se pinta con Util.tex)."""
    c = f' class="{cls}"' if cls else ''
    if display:
        return f'<div{c} data-tex="{html.escape(t, quote=True)}" data-display></div>'
    return f'<span{c} data-tex="{html.escape(t, quote=True)}"></span>'


def st(t, id=''):
    i = f' id="{id}"' if id else ''
    return f'<h3 class="seccion-titulo"{i}>{t}</h3>'


def tarjeta(tipo, h, cuerpo, cita=''):
    """tipo: def (azul cielo), ctx (crema), ej (menta), lab (lavanda), alerta (coral)."""
    c = f'<p class="cita">{cita}</p>' if cita else ''
    hh = f'<h3>{h}</h3>' if h else ''
    return f'<article class="tarjeta tarjeta--{tipo}">{hh}{cuerpo}{c}</article>'


def tarjetas(*cards, cols=2):
    k = f' tarjetas--{cols}' if cols > 1 else ''
    return f'<div class="tarjetas{k}">' + ''.join(cards) + '</div>'


def campo(name, label, value='', tipo='text', ancho='', **at):
    """Control de formulario con etiqueta; tipo text|number|select (value = lista de (valor, texto))."""
    fid = at.pop('fid', None) or name
    extra = ''.join(f' {k.replace("_", "-")}="{html.escape(str(v), quote=True)}"' for k, v in at.items())
    st_ = f' class="mx-ancho" style="--w:{ancho}"' if ancho else ''
    if tipo == 'select':
        ops = ''.join(f'<option value="{html.escape(str(v))}">{html.escape(str(t))}</option>' for v, t in value)
        return f'<label for="{fid}"{st_}>{label}<select id="{fid}" name="{name}"{extra}>{ops}</select></label>'
    im = ' inputmode="decimal"' if tipo in ('number', 'text') and 'inputmode' not in at else ''
    return f'<label for="{fid}"{st_}>{label}<input id="{fid}" name="{name}" type="{tipo}" value="{html.escape(str(value), quote=True)}" autocomplete="off" spellcheck="false"{im}{extra}></label>'


def chips(lista):
    """Botones de carga rápida: lista de (texto, dict de valores)."""
    return '<div class="mx-chips" role="group" aria-label="Datos de ejemplo">' + ''.join(
        f'<button type="button" class="chipx" data-carga="{html.escape(json.dumps(d, ensure_ascii=False), quote=True)}">{t}</button>' for t, d in lista) + '</div>'


def ejemplo(id, titulo, intro, campos, figura='', antes='', despues='', ch=None, boton='Resolver'):
    """Ejemplo interactivo (EJ): propuesta inicial + datos propios + pasos animados (guardado en localStorage)."""
    fig = figura or ''
    return (st(titulo) +
            f'<article class="tarjeta tarjeta--lab" id="{id}">'
            f'<p>{intro}</p>{antes}{chips(ch) if ch else ""}'
            f'<form class="lab-form" novalidate>{"".join(campos)}'
            f'<button type="submit" class="btn-lab">{boton}</button>'
            f'<button type="button" class="btn-lab btn-lab--sec" data-accion="restablecer">Restablecer propuesta</button></form>'
            f'<p class="lab-msg" role="alert"></p>{fig}<div class="mx-resumen" aria-live="polite"></div>{despues}'
            f'<div class="pasos"></div></article>')


def explora(id, titulo, cuerpo):
    """Laboratorio / SVG interactivo libre (bloques 4 y 5)."""
    return st(titulo) + f'<article class="tarjeta tarjeta--lab" id="{id}">{cuerpo}</article>'


def svg(aria, vb='0 0 640 320', cls='mx-fig', extra=''):
    return f'<svg class="{cls}" viewBox="{vb}" role="img" aria-label="{html.escape(aria, quote=True)}"{extra}></svg>'


def leccion(id, nav, color, num, cuerpo, apr=None, tit=None, small='', codigo=''):
    """Sección .leccion: con apr = número de aprendizaje (texto literal desde JSON) o con tit = título editorial."""
    if apr is not None:
        h = f'<h2 class="leccion__apr" id="apr-{id}" data-aprendizaje="{apr}">Aprendizaje {apr}</h2>'
        lab = f'apr-{id}'
    else:
        h = f'<h2 class="leccion__tit" id="tit-{id}">{tit}</h2>'
        lab = f'tit-{id}'
    s = f'<small>{small}</small>' if small else ''
    dc = f' data-aprendizaje-seccion="{codigo}"' if codigo else ''
    return (f'<section class="leccion revela" id="{id}" data-nav="{html.escape(nav, quote=True)}" style="--c:{color}" aria-labelledby="{lab}"{dc}>'
            f'<div class="leccion__head"><span class="leccion__num" aria-hidden="true">{num}</span><div>{h}{s}</div></div>'
            f'<div class="leccion__body">{cuerpo}</div></section>')


def ejercicios(nota='Tus respuestas no se guardan al recargar; usa el ícono del ojo para ver u ocultar la resolución paso a paso y «Otro ejercicio» para practicar con datos nuevos.'):
    return leccion('ejercicios', 'Ejercicios', '#880E4F', '✎',
                   '<div id="banco-ejercicios"></div>', tit='Actividades y autoevaluación', small=nota)


def fuentes(lista):
    return ('<section id="fuentes" data-nav="Fuentes" aria-labelledby="fuentes-t">' + st('Fuentes', 'fuentes-t') +
            '<ol class="fuentes">' + ''.join(f'<li>{x}</li>' for x in lista) + '</ol></section>')


def enlace(url, texto):
    return f'<a href="{html.escape(url, quote=True)}" target="_blank" rel="noopener">{texto}</a>'


def formulario_modal(secciones, tema_tit):
    """Modal «Formulario» (MOD): secciones = [(subtítulo, [(tex, descripción), ...]), ...]."""
    cuerpo = ''.join(
        f'<h3 class="formulario__sub">{html.escape(t)}</h3><dl class="formulario__lista">'
        + ''.join(f'<div class="formulario__fila"><dt>{tex(f, True)}</dt><dd>{d}</dd></div>' for f, d in filas) + '</dl>'
        for t, filas in secciones)
    return ('<div class="modal fade" id="modal-form" tabindex="-1" aria-labelledby="modal-form-t" aria-hidden="true">'
            '<div class="modal-dialog modal-lg modal-dialog-scrollable"><div class="modal-content">'
            f'<div class="modal-header"><h2 class="modal-title fs-5" id="modal-form-t">Formulario · {html.escape(tema_tit)}</h2>'
            '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button></div>'
            f'<div class="modal-body formulario">{cuerpo}</div></div></div></div>')


def pagina(archivo, codigo, titulo_doc, tema_tit, asig_nombre, sub, sub_aria, cuerpo, js, base='../../', formulario=None):
    lista = [js] if isinstance(js, str) else list(js)
    bform = ('\n          <button type="button" class="btn-carta btn-form" data-bs-toggle="modal" data-bs-target="#modal-form">'
             '<i class="bi bi-calculator" aria-hidden="true"></i> Formulario</button>') if formulario else ''
    mform = ('\n  ' + formulario_modal(formulario, tema_tit)) if formulario else ''
    scripts = '\n'.join(f'  <script src="{base}js/labs/{j}"></script>' for j in lista)
    h = f'''<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{html.escape(titulo_doc)} · {asig_nombre} · NEQUIZ</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" rel="stylesheet">
  <link href="{base}css/main.css" rel="stylesheet">
</head>
<body data-base="{base}" data-codigo="{codigo}">
  <div id="site-header"></div>
  <main id="contenido">
    <header class="tema-hero" data-barras>
      <div class="contenedor">
        <h1 class="tema-hero__unidad" data-unidad-titulo>Unidad</h1>
        <p class="tema-hero__tema" data-tema-titulo>{html.escape(tema_tit)}</p>
        <p class="tema-hero__sub" aria-label="{html.escape(sub_aria, quote=True)}">{sub}</p>
        <div class="tema-hero__acciones">
          <button type="button" class="btn-carta" data-bs-toggle="modal" data-bs-target="#modal-carta">Carta descriptiva</button>{bform}
          <span class="tema-hero__horas" data-unidad-horas></span>
        </div>
      </div>
    </header>
    <nav class="sec-nav" id="sec-nav" aria-label="Secciones de esta página"></nav>
    <div class="contenedor pagina">
{cuerpo}
    </div>
  </main>{mform}
  <div id="site-footer"></div>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/jsrender@1.0.13/jsrender.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
  <script src="{base}js/config.js"></script>
  <script src="{base}js/model/data.js"></script>
  <script src="{base}js/views/header.js"></script>
  <script src="{base}js/views/footer.js"></script>
  <script src="{base}js/views/util.js"></script>
  <script src="{base}js/views/asignatura-view.js"></script>
  <script src="{base}js/views/tema-view.js"></script>
  <script src="{base}js/controllers/app.js"></script>
  <script src="{base}js/labs/motor-mat.js"></script>
{scripts}
</body>
</html>
'''
    h = ids_unicos(h)
    (R / archivo).write_text(h, encoding='utf-8')
    return archivo


def ids_unicos(h):
    """Accesibilidad (auditoría 2026-12-21): si dos campos de la página comparten id (p. ej. dos ejemplos con «a»),
    el <label for> del segundo apuntaba al primero. El primero conserva su id (los labs que usan #id lo siguen
    encontrando) y los siguientes reciben un sufijo -2, -3… en el id y en su label."""
    vistos = collections.Counter()

    def ren(m):
        fid = m.group(1)
        vistos[fid] += 1
        if vistos[fid] == 1:
            return m.group(0)
        nuevo = f'{fid}-{vistos[fid]}'
        return f'<label for="{nuevo}"{m.group(2)}<{m.group(3)}{m.group(4)}id="{nuevo}"'
    return re.sub(r'<label\s+for="([^"]+)"((?:(?!</label>).)*?)<(input|select)(\s+)id="\1"', ren, h, flags=re.S)
