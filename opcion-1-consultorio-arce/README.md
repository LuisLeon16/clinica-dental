# Arce · Consultorio Dental (Opción 1: editorial cálida)

Landing estática (HTML + CSS + JS sin dependencias) para un consultorio dental familiar.
Objetivo: **que la persona escriba por WhatsApp**. Público: adultos y familias con miedo o
vergüenza de volver al dentista. Todos los datos son **de ejemplo**.

Dirección visual: papel crema, tinta y terracota; titulares en **Fraunces** (serif de display)
y texto en **DM Sans**. Retícula asimétrica; la jerarquía sale de la tipografía y los textos son cortos.

## Estructura

```
index.html                 Cada bloque marcado con <!-- SECCIÓN: nombre -->
assets/css/variables.css   Tokens: colores, tipografía, espaciado, radios, sombras
assets/css/style.css       Diseño completo, mobile-first (importa variables.css)
assets/js/main.js          Menú, scroll, casos, equipo y enlaces de WhatsApp
assets/img/                Vacía (para tus fotos)
```

Secciones: encabezado · portada con arco del consultorio y "receta" · tabla de tratamientos (visitas,
molestia, precio y botón Reservar) · casos antes/después con filtros · equipo (tarjetas
interactivas) · cuatro acuerdos · primera visita minuto a minuto · testimonios · preguntas · visítanos ·
pie · botón flotante de WhatsApp.

## Qué cambiar

1. **WhatsApp**: reemplaza `503XXXXXXXX` en todo `index.html` y en `WA_NUMBER` de `main.js`. El mensaje va en `?text=`
   codificado para URL.
2. **Colores**: solo `assets/css/variables.css`. `--c-terra` es el primario; si lo cambias,
   verifica contraste ≥ 4.5:1 sobre `--c-cream` y con texto blanco encima.
3. **Tipografías**: `--font-display` / `--font-body` y el `<link>` de Google Fonts.
4. **Textos**: nombre, doctora, dirección, horario y precios en `index.html`.
5. **Tratamientos**: cada fila de la tabla tiene `data-level="1..5"` en `.ache` para la escala
   de molestia; actualiza también su `aria-label`.
6. **Fotos opcionales**: ver la tabla de nombres de archivo al final de este documento.
   El mapa se puede reemplazar por un `<iframe>` de Google Maps con `title`.

## Notas técnicas

- Breakpoints: 768px, 900px (la tabla pasa de tarjetas apiladas a tabla real), 1024px
  (retícula asimétrica y menú horizontal) y 1200px.
- Animaciones: `data-reveal` + IntersectionObserver, subrayado "a mano" del titular y saludo
  del ícono de mano. Todo se desactiva con `prefers-reduced-motion`; sin JS el contenido se ve.
- Rutas relativas: funciona en GitHub Pages dentro de un subdirectorio.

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
| `assets/img/consultorio.jpg` | 4:4.6 | https://unsplash.com/photos/z8BIWPwV3zo | SoyBreno |
| `assets/img/equipo/elena-arce.jpg` | 4:4.6 | https://unsplash.com/photos/rm7rZYdl3rY | Ocho Artex Media |
| `assets/img/equipo/martin-arce.jpg` | 4:4.6 | https://unsplash.com/photos/1O8CJy1A7Wo | mohamad azaam |
| `assets/img/equipo/lucia-paredes.jpg` | 4:4.6 | https://unsplash.com/photos/_4xStiTXY1o | Beatriz Mendez |
