# Cúspide · Plantilla de landing para clínica dental

Landing page estática (HTML + CSS + JS sin dependencias) para una clínica dental.
Objetivo principal: **conseguir citas por WhatsApp**. Todos los datos (nombre, precios,
dirección, teléfono, testimonios) son **de ejemplo** y deben reemplazarse.

## Estructura

```
index.html                 Página completa, cada bloque marcado con <!-- SECCIÓN: nombre -->
assets/css/variables.css   Tokens: colores, tipografía, espaciado, radios, sombras, movimiento
assets/css/style.css       Todo el diseño (importa variables.css), mobile-first
assets/js/main.js          Menú, animaciones al hacer scroll, contadores, comparador, formulario → WhatsApp
assets/img/                Carpeta para tus fotos (vacía; .gitkeep la mantiene en Git)
```

Secciones: encabezado · hero · franja de confianza · servicios · por qué elegirnos ·
proceso en 4 pasos · antes/después · equipo · testimonios · precios · garantía y bono ·
preguntas frecuentes · agenda/contacto · CTA final · pie · botón flotante de WhatsApp.

## Cómo verla

Abre `index.html` en el navegador. No necesita compilación.
Para GitHub Pages, sube la carpeta tal cual: todas las rutas son relativas
(`assets/css/style.css`), así que funciona también en un subdirectorio.

## Qué personalizar (en este orden)

1. **WhatsApp**
   - Reemplaza `503XXXXXXXX` en todo `index.html` (respaldos sin JS) y en
     `assets/js/main.js` (constante `WA_NUMBER`, usada por el formulario).
   - El texto predefinido va en `?text=` codificado para URL (espacio = `%20`).
2. **Colores**: edita solo `assets/css/variables.css`.
   - `--c-cobalt` es el primario; `--c-cobalt-deep` y `--c-cobalt-night` son sus tonos oscuros.
   - Si cambias el primario, revisa que el texto blanco encima siga teniendo contraste ≥ 4.5:1.
   - Actualiza también `<meta name="theme-color">` y el color del favicon en `index.html`.
3. **Tipografía**: cambia `--font-sans` / `--font-serif` y el `<link>` de Google Fonts en `index.html`.
4. **Textos y precios**: directamente en `index.html`, sección por sección.
5. **Imágenes reales** (guárdalas en `assets/img/`):
   - Hero: dentro de `.hero__visual` puedes reemplazar el bloque `.arch` por
     `<img src="assets/img/hero.jpg" alt="..." style="width:100%;height:100%;object-fit:cover">`.
   - Equipo: reemplaza cada `<div class="doctor__photo ...">` por
     `<img class="doctor__photo" src="assets/img/doctora.jpg" alt="Retrato de ...">`.
   - Antes/después: pon un `<img>` dentro de cada `.compare__layer` (mismo encuadre en ambas fotos).
   - Mapa: reemplaza `.map` por un `<iframe>` de Google Maps con `title="Ubicación de la clínica"`.
6. **Redes sociales**: cambia los `href="#"` del pie de página.

## Reutilizar para otro negocio

Cada bloque está delimitado con `<!-- SECCIÓN: ... -->` y su CSS con el mismo nombre en
`style.css`. Para otra industria: cambia la paleta en `variables.css`, el ícono `#i-tooth`
del sprite SVG (al inicio del `<body>`) y los textos. La estructura no depende del giro.

## Notas técnicas

- Breakpoints: 768px (tablet), 1024px (menú horizontal y hero a dos columnas, porque los
  enlaces no caben antes) y 1200px (desktop).
- Animaciones: `data-reveal` + IntersectionObserver. Con `prefers-reduced-motion` se desactivan.
  Sin JavaScript, todo el contenido se muestra igual.
- FAQ con `<details>/<summary>` nativos: accesibles por teclado sin JS.
- El formulario no envía datos a ningún servidor: arma el mensaje y abre WhatsApp.

---

## Actualización: casos, equipo y reserva directa

### Reservar por WhatsApp desde cada servicio
- Cada servicio, fila de precios, caso y tarjeta del equipo tiene un enlace con `data-wa="mensaje"`.
- `assets/js/main.js` lo convierte en `https://wa.me/NUMERO?text=mensaje`, con el nombre del servicio ya escrito.
- **Cambia el número en un solo lugar:** `var WA_NUMBER = '503XXXXXXXX';` dentro de `main.js`.
- Si JS falla, cada enlace conserva un `href` de respaldo que funciona. Recuerda cambiar el número también en esos `href` y en el botón flotante.

### Fotos reales (opcionales, se activan solas)
Guarda las imágenes con estos nombres. Si un archivo no existe, se muestra la ilustración de respaldo.

| Archivo | Dónde aparece |
|---|---|
| `assets/img/casos/caso-1-antes.jpg` … `caso-6-antes.jpg` | Galería de casos, lado "antes" |
| `assets/img/casos/caso-1-despues.jpg` … `caso-6-despues.jpg` | Galería de casos, lado "después" |
| `assets/img/equipo/<nombre-apellido>.jpg` | Tarjetas del equipo (el nombre exacto está en `index.html`) |
| `assets/img/consultorio.jpg` | Portada (solo opción 1) |
| `assets/img/casos/destacado-antes.jpg` y `destacado-despues.jpg` | Caso destacado en la portada (solo opción 3) |

Usa formato horizontal 4:3 para los casos y vertical para el equipo. **Publica fotos de pacientes solo con su consentimiento firmado.**

### Componentes interactivos
- **Comparador antes/después:** se arrastra con el dedo o el mouse, y con las flechas del teclado. Al aparecer en pantalla hace un pequeño movimiento de pista; no lo hace si el usuario prefiere reducir el movimiento.
- **Filtros de casos:** el atributo `data-cat` de cada `.case` debe coincidir con el `data-filter` de su botón.
- **Tarjetas del equipo:** el botón + abre el perfil y Esc lo cierra.


## Fotos de stock (temporales)
Las fotos son de [Unsplash](https://unsplash.com) (licencia gratuita, sin atribución obligatoria; se acredita por cortesía). Ya están recortadas a la proporción de cada espacio. **Sustitúyelas por fotos reales del negocio** con el mismo nombre de archivo y proporción. Si falta un archivo, la página vuelve a mostrar el marcador de color.

| Archivo | Proporción | Foto | Autor |
|---|---|---|---|
| `assets/img/equipo/andrea-morales.jpg` | 4:4.4 | https://unsplash.com/photos/1l6UeCc9P9o | Joecalih |
| `assets/img/equipo/rodrigo-hernandez.jpg` | 4:4.4 | https://unsplash.com/photos/XqMo4OlBnh0 | Vitaly Gariev |
| `assets/img/equipo/sofia-castillo.jpg` | 4:4.4 | https://unsplash.com/photos/r1sVDjf_Hxg | Vitaly Gariev |
| `assets/img/hero.jpg` | 4:4.6 | https://unsplash.com/photos/Bg81yWKZlMg | Harold Hisona |
