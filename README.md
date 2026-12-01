# SOLVET · Landing para Feria Pecuaria

Pantalla dividida **Aves | Cerdos** con un círculo central arrastrable:

- **Al pasar el cursor** sobre una especie, la otra se apaga a escala de grises. El énfasis es solo de color; las secciones no cambian de tamaño.
- **Al arrastrar el círculo**, una sección crece de a pocos y, mientras se agranda, aparece su detalle **en la misma pantalla**: soluciones, segmentos y botón de asesoría. Al soltar, la sección termina de abrirse o vuelve al centro con un movimiento suave.
- **Al hacer clic** en una mitad, esa sección se abre sola. Para volver al centro: la franja lateral de la otra especie, el botón "Cerrar", la tecla `Esc` o arrastrar el círculo de regreso.
- En celulares y tablets verticales, la división es arriba (aves) / abajo (cerdos) y el círculo se arrastra hacia arriba o hacia abajo.

## Cómo abrirla

- **Un solo archivo (recomendado para el stand):** `dist/solvet-feria.html`. Funciona sin internet; basta con hacerle doble clic.
- **Versión para web:** `index.html` junto a la carpeta `assets/`. Se sube tal cual a cualquier hosting.

Pantalla completa en el stand: `F11`, o el modo kiosco de Chrome: `chrome --kiosk ruta/a/solvet-feria.html`.

## Personalizar (`assets/js/main.js`)

- `CONFIG.whatsapp`: número con código de país y sin `+` (ej. `'51987654321'`). Al completarlo aparece un enlace de WhatsApp en el detalle.
- `CONFIG.eventName`: nombre de la feria (esquina superior derecha).
- `CONFIG.snap`: `true` (al soltar, la sección se abre o vuelve al centro) o `false` (el círculo se queda donde se suelta).
- `CONFIG.idleSeconds`: segundos sin uso para volver a la vista inicial (0 = desactivado).
- `CONFIG.formEndpoint`: opcional; una URL que recibe los registros por POST/JSON.
- `SPECIES.aves` / `SPECIES.cerdos`: frase principal, segmentos y las 6 soluciones (título, resumen, texto y viñetas). Aquí van los **nombres reales de productos**.

Después de editar, regenera el archivo único con:

```bash
python3 tools/build_standalone.py
```

## Registros del stand

Los datos del formulario "Solicitar asesoría" se guardan en el propio equipo, aunque no haya internet. Para descargarlos en CSV (se abre en Excel):

- presiona `Ctrl + Shift + E`, o
- abre la página agregando `#exportar` al final de la dirección.

Exporta los registros antes de borrar el historial del navegador o de cambiar de equipo.

## Estructura

```
index.html
assets/css/styles.css
assets/js/main.js        ← contenido editable
assets/img/              ← logos y animales sin fondo (.webp)
assets/fonts/            ← Instrument Serif y Manrope (locales, licencia OFL)
dist/solvet-feria.html   ← versión de un solo archivo
tools/build_standalone.py
```
