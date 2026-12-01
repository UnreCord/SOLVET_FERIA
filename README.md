# Solvet · Landing para Feria Pecuaria

Pantalla dividida **Avicultura | Porcicultura** con el estilo visual de [solvet.com.pe](https://solvet.com.pe/): colores, tipografías (Amelia Basic + Inter), íconos de línea de negocio, botones y tarjetas de producto.

- **Al pasar el cursor** sobre una línea, la otra se apaga a escala de grises. El énfasis es solo de color; el tamaño de las secciones no cambia.
- **Al arrastrar el círculo central** (o al hacer clic en una mitad), esa línea se agranda en la misma pantalla y aparece su **catálogo real**, agrupado por línea de solución (Bioseguridad, Programas naturales, Calidad de alimento…). La barra de categorías queda fija arriba y lleva a cada sección. Cada producto tiene su ficha con descripción y composición, y botones "Cotizar" y WhatsApp.
- **Para volver:** la franja lateral de la otra línea, el botón "Cerrar", la tecla `Esc` o arrastrar el círculo de regreso.
- En celulares y tablets verticales, la división es arriba / abajo.

## Cómo abrirla

- **Un solo archivo (recomendado para el stand):** `dist/solvet-feria.html`. Lleva todo dentro y funciona sin internet; basta con hacerle doble clic. Solo los enlaces "Ver en solvet.com.pe" y WhatsApp necesitan conexión.
- **Versión para web:** `index.html` junto a la carpeta `assets/`.

Pantalla completa en el stand: `F11`, o el modo kiosco de Chrome: `chrome --kiosk ruta/a/solvet-feria.html`.

## Contenido

- `assets/js/catalogo.js`: productos de Avicultura y Porcicultura (nombre, descripción, composición, imagen, enlace y categorías), tomados del catálogo público de solvet.com.pe. Se pueden editar los textos ahí mismo. *Terrivet® 80%* quedó fuera de Avicultura porque su descripción en la web corresponde a truchas.
- `assets/js/main.js` → `CONFIG`:
  - `whatsapp`, `phone`: datos de contacto (tomados de la web).
  - `eventName`: nombre de la feria (etiqueta de la cabecera).
  - `featured`: productos que flotan junto a cada animal.
  - `categoryOrder`: orden de las secciones del catálogo.
  - `snap`: `true` (al soltar, la sección se abre o vuelve al centro) o `false` (el círculo se queda donde se suelta).
  - `idleSeconds`: segundos sin uso para volver al inicio (modo kiosco).
  - `formEndpoint`: opcional; una URL que recibe los registros por POST/JSON.

Después de editar, regenera el archivo único con:

```bash
python3 tools/build_standalone.py
```

## Registros del stand

Los datos de "Contáctanos", "Cotizar" y "Solicitar asesoría" se guardan en el propio equipo, aunque no haya internet. Para descargarlos en CSV (se abre en Excel):

- presiona `Ctrl + Shift + E`, o
- abre la página agregando `#exportar` al final de la dirección.

## Estructura

```
index.html
assets/css/styles.css
assets/js/catalogo.js    ← catálogo de productos
assets/js/main.js        ← configuración e interacción
assets/img/              ← logos, íconos, animales
assets/img/productos/    ← fotos de producto (.webp)
assets/fonts/            ← Amelia Basic (de solvet.com.pe) e Inter (OFL)
dist/solvet-feria.html   ← versión de un solo archivo
tools/build_standalone.py
```
