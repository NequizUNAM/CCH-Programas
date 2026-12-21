// Pre-renderiza fórmulas (KaTeX 0.16.9) e íconos (Lucide) para tools/generar_infografias.py.
// Entrada por stdin: {"tex": ["..."], "icons": ["nombre-kebab"]}; salida: {"tex": {tex: html|null}, "errores": {...}, "icons": {nombre: svg}}
const katex = require('katex');
const lucide = require('lucide');
const P = s => s.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join('');
const attrs = a => Object.entries(a).map(([k, v]) => `${k}="${v}"`).join(' ');
const node = n => { const [tag, a, ch] = n; return `<${tag} ${attrs(a)}>${(ch || []).map(node).join('')}</${tag}>`; };
let raw = ''; process.stdin.on('data', d => raw += d).on('end', () => {
  const inp = JSON.parse(raw), out = { tex: {}, texi: {}, errores: {}, icons: {} };
  for (const t of inp.tex) {
    try { out.tex[t] = katex.renderToString(t, { displayMode: true, throwOnError: true, strict: 'ignore', output: 'htmlAndMathml' }); }
    catch (e) { out.tex[t] = null; out.errores[t] = e.message; }
  }
  for (const t of (inp.texi || [])) {
    try { out.texi[t] = katex.renderToString(t, { displayMode: false, throwOnError: true, strict: 'ignore', output: 'html' }); }
    catch (e) { out.texi[t] = null; out.errores['(inline) ' + t] = e.message; }
  }
  for (const n of inp.icons) {
    const ic = lucide.icons[P(n)]; if (!ic) { out.icons[n] = null; continue; }
    const [, a, ch] = ic; const b = Object.assign({}, a, { width: '100%', height: '100%', 'aria-hidden': 'true', focusable: 'false' });
    delete b.class; out.icons[n] = `<svg ${attrs(b)}>${ch.map(node).join('')}</svg>`;
  }
  process.stdout.write(JSON.stringify(out));
});
