# Diseño interactivo · Estadística y Probabilidad II

## REGLA «Fórmula anatómica» (punto 93)

Componente: `js/labs/est/anatomica.js` (`window.Anatomica(raiz, cfg)`) + `css/est/anatomica.css`.
Primera aplicación: Est II 1.2, sección «Del árbol a la fórmula» (`#anat-bin`, `#anat-sus`).

1. La fórmula se dibuja grande con KaTeX, en notación vertical. Cada elemento se envuelve en `\htmlClass{an-<clave>}{…}`.
   KaTeX se llama con `trust` limitado a `\htmlClass` y `strict:'ignore'`.
2. Cada elemento tiene un color fijo, el mismo en la fórmula, la leyenda, la tarjeta y el modo «Sustituir»:
   - x · éxitos: naranja `#e8590c`
   - n · ensayos: azul `#1c7ed6`
   - p · prob. de éxito: verde `#2f9e44`
   - q · prob. de fracaso: violeta `#7048e8`
   - n − x · fracasos: cian `#0c8599`
   - C(n, x): recuadro con `\boxed`
   - El rojo queda reservado a los resultados.
3. Se usa una fila de botones-leyenda en lugar de flechas largas, para que las líneas no se crucen.
   - Con clic, cursor o Tab se iluminan **todas** las apariciones del elemento y el resto se atenúa.
   - Aparece una tarjeta con «¿Qué es?», «Valores posibles» y una pregunta guía.
   - Tocar la fórmula también selecciona el elemento.
4. La información no depende solo del color: lo iluminado lleva subrayado y fondo, el botón fijado se subraya y la tarjeta repite el nombre.
5. Se muestran las equivalencias: b(x; n, p) = P(X = x), q = 1 − p y el rango de x.
6. **Modo «Sustituir»** con datos editables. Los pasos siguen el código de color de los tipos de ecuación:
   - d · Identifica
   - f · Sustituye
   - c · Combinaciones
   - c · Potencias
   - r · Resultado en rojo

   Cálculo y notación:
   - El cálculo es exacto con `BigInt`.
   - Se muestran fracciones si p se escribe como fracción y el denominador es ≤ 10⁶; en otro caso, decimales con «≈».
7. Para reutilizarla en Poisson, la normal o la esperanza: llamar a `Anatomica(raiz, {lineas, partes, leer})`. Cada parte lleva `{k, nombre, c, tex, que, rango, pregunta}`.
