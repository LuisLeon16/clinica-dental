# Chispa · Estudio Dental (Opción 3: color con criterio profesional)

Landing estática (HTML + CSS + JS sin dependencias) para un estudio dental joven y familiar.
Objetivo: **que la persona escriba por WhatsApp**. Público: familias con niños, adolescentes y
adultos jóvenes interesados en estética (alineadores, blanqueamiento). Datos **de ejemplo**.

Dirección visual: fondo hueso, bloques mandarina, azul piscina, rosa chicle y limón, texto
ciruela; titulares en **Bricolage Grotesque** y texto en **Figtree**. Sombras suaves y bordes
finos: el color da energía y la estructura da confianza.

## Estructura

```
index.html                 Cada bloque marcado con <!-- SECCIÓN: nombre -->
assets/css/variables.css   Tokens: colores, tipografía, espaciado, radios, sombras
assets/css/style.css       Diseño completo, mobile-first (importa variables.css)
assets/js/main.js          Menú, scroll, pestañas, mitos, casos, equipo y WhatsApp
assets/img/                Vacía (para tus fotos)
```

Secciones: encabezado · portada en bento con sonrisa dibujada y sello giratorio · cinta de
Secciones: encabezado · portada en bento (titular, caso destacado antes/después, cifras y escáner 3D) ·
cinta de tratamientos · "¿Qué quieres cambiar?" (pestañas con botón de reserva) · casos antes/después
con filtros · equipo (tarjetas interactivas) · mitos vs. realidad · reseñas · precios (cada fila
reserva por WhatsApp) · preguntas · ubicación y CTA · pie · botón flotante de WhatsApp.

## Qué cambiar

1. **WhatsApp**: reemplaza `503XXXXXXXX` en todo `index.html` y en `WA_NUMBER` de `main.js`.
2. **Colores**: solo `assets/css/variables.css`. Regla de contraste: sobre mandarina, rosa y
   limón el texto va en ciruela; sobre azul piscina y ciruela, en hueso/blanco.
3. **Tipografías**: `--font-display` / `--font-body` y el `<link>` de Google Fonts.
4. **Pestañas**: cada opción es un `<button role="tab">` con su `<article role="tabpanel">`.
   Para agregar una, copia el par y ajusta `id`, `aria-controls` y `aria-labelledby`.
5. **Mitos**: cada tarjeta tiene cara frontal (`--front`) y trasera (`--back`).
6. **Precios**: lista del menú en la sección `precios`.

## Notas técnicas

- Breakpoints: 768px, 1024px (menú horizontal) y 1200px (bento de 3 columnas).
- Pestañas accesibles con flechas, Inicio y Fin. Las tarjetas de mitos son botones con
  `aria-pressed`. El filtro de casos anuncia el resultado con `aria-live`.
- Con `prefers-reduced-motion` se detienen la cinta, las apariciones y la pista del comparador.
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
| `assets/img/equipo/paula-rivas.jpg` | 4:4.4 | https://unsplash.com/photos/H9lg5Noj660 | Fotos |
| `assets/img/equipo/diego-mena.jpg` | 4:4.4 | https://unsplash.com/photos/279xIHymPYY | Bruno Rodrigues |
| `assets/img/equipo/camila-flores.jpg` | 4:4.4 | https://unsplash.com/photos/rm7rZYdl3rY | Ocho Artex Media |
