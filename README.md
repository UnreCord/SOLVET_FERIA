# SOLVET · Landing para Feria Pecuaria

Página de bienvenida para el stand de SOLVET: pantalla dividida **Aves | Cerdos**. Al pasar el cursor, la especie se resalta. Al hacer clic, la pantalla se desliza como una diapositiva hacia la página completa de esa especie.

## Cómo abrirla

- **Un solo archivo (recomendado para el stand):** `dist/solvet-feria.html`. Lleva todo dentro (imágenes, fuentes, código) y funciona **sin internet**. Basta con hacer doble clic, o pasarlo por USB a la laptop o tablet del stand.
- **Versión de desarrollo:** `index.html` junto a la carpeta `assets/`. Se puede subir tal cual a cualquier hosting (Netlify, Vercel, GitHub Pages o el hosting de solvet.com.pe).

Para ver la página en **pantalla completa** en el stand, presiona `F11` en el navegador o usa el modo kiosco de Chrome: `chrome --kiosk ruta/a/solvet-feria.html`.

## Qué incluye

| Pantalla | Detalle |
|---|---|
| Inicio | Mitad aves (dorado) / mitad cerdos (verde), con un círculo central y flechas como en el boceto. Al pasar el cursor, esa mitad se agranda y la otra se oscurece. Los animales se mueven y siguen al cursor, los rayos de fondo giran, caen plumas o suben burbujas, y una cinta inferior se desplaza. |
| Transición | Al elegir **Aves**, la pantalla se desliza de izquierda a derecha. Al elegir **Cerdos**, se desliza de derecha a izquierda. Incluye un efecto de "mazo de diapositivas" y confeti. |
| Página de especie | Título, segmentos productivos, animales animados y 6 opciones: antiinfecciosos, vitaminas, antiparasitarios, bioseguridad, salud intestinal y asesoría técnica. Cada opción abre una ficha con más detalle. Desde arriba se puede volver al inicio o pasar a la otra especie. |
| Registro | Formulario "Déjanos tus datos" para captar contactos en el stand. |

**Navegación:** mouse/toque, teclado (`←` aves · `→` cerdos · `Esc` inicio) o deslizando el dedo en tablets. El botón "atrás" del navegador también funciona.

**Modo kiosco:** tras 90 s sin que nadie toque la pantalla, la página vuelve sola al inicio.

## Personalizar (archivo `assets/js/main.js`)

Arriba del archivo están `CONFIG` y `SPECIES`:

- `whatsapp`: número con código de país y sin `+` (ej. `'51987654321'`). Al completarlo aparecen los botones de WhatsApp con mensaje prellenado.
- `eventName`: nombre de la feria (ej. `'Expo Agro 2027'`).
- `idleSeconds`: segundos para volver al inicio (0 = desactivado).
- `formEndpoint`: opcional; una URL que reciba los registros por POST/JSON (Google Apps Script, Formspree, etc.).
- `SPECIES.aves.options` / `SPECIES.cerdos.options`: títulos, textos y viñetas de cada opción. Ahí se pueden poner los **nombres reales de los productos**.

Después de editar, regenera el archivo único con:

```bash
python3 tools/build_standalone.py
```

## Registros del stand

Cada registro del formulario se guarda **en el propio equipo** (aunque no haya internet). Para descargarlos en Excel/CSV:

- Presiona `Ctrl + Shift + E` en la página, o
- abre la página agregando `#exportar` al final de la dirección.

> Los registros quedan en el navegador del equipo donde se llenaron. Expórtalos antes de borrar el historial o de cambiar de equipo.

## Estructura

```
index.html
assets/
  css/styles.css
  js/main.js          ← contenido editable
  img/                ← logo, emblema y animales (fondo transparente, .webp)
  fonts/              ← Anton y Poppins (locales, licencia OFL)
dist/solvet-feria.html  ← versión de un solo archivo
tools/build_standalone.py
```
