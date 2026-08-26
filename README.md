# Lisardo — Web

Landing page premium para el restaurante **Lisardo** (cocina de brasa y producto de temporada).
Sitio estático (HTML/CSS/JS, sin build ni dependencias de instalación) con animaciones al scroll,
smooth scroll y micro-interacciones tipo agencia.

## Cómo verlo en local

No requiere instalación. Basta con servir la carpeta como estático, por ejemplo:

```bash
python3 -m http.server 8080
# abrir http://localhost:8080
```

(Abrir `index.html` con doble clic también funciona, pero servirlo por HTTP evita
restricciones del navegador con rutas relativas.)

## Estructura

```
index.html                  → toda la página (una sola landing, secciones ancladas)
assets/css/style.css        → estilos, paleta de color y layout
assets/js/main.js           → animaciones (GSAP/ScrollTrigger), menú, formulario, cursor…
assets/js/vendor/           → GSAP, ScrollTrigger y Lenis (smooth scroll) copiados en local,
                               sin depender de ningún CDN externo
```

## Placeholders de imagen — cómo sustituirlos

Todas las fotos están marcadas con bloques `<div class="media" data-caption="...">`
(fondo beige a rayas + icono de cámara + etiqueta con la foto que falta). Para poner
una foto real, sustituye ese `div` por una imagen, por ejemplo:

```html
<!-- Antes -->
<div class="dish-card__media media" data-caption="Foto — Tartar de atún rojo"></div>

<!-- Después -->
<div class="dish-card__media">
  <img src="assets/img/tartar-atun.jpg" alt="Tartar de atún rojo" loading="lazy">
</div>
```

Puntos donde hay placeholders:
- Hero (`.hero__media`) — imagen de fondo a pantalla completa.
- 6 tarjetas de especialidades (`#menu`).
- 3 fotos de la galería de ambiente (`#ambiente`).
- Mapa de contacto (`.contact__map`) — sustituir por un `<iframe>` de Google Maps con la
  dirección real.

## Contenido a revisar antes de publicar

- Dirección, teléfono, email y horario (sección `#contacto` y pie de página) son de ejemplo.
- Los testimonios de `#testimonios` son inventados — sustituir por opiniones reales.
- El formulario de reserva es una simulación front-end (muestra un mensaje de confirmación
  pero no envía datos a ningún sitio). Hay que conectarlo a un backend, a un servicio de
  reservas (ej. Covermanager, TheFork) o a un endpoint de email.

## Notas técnicas

- Tipografías: Fraunces (titulares) + Manrope (texto), vía Google Fonts.
- Paleta beige/crema con acentos en marrón oscuro para dar profundidad y contraste.
- Animaciones respetan `prefers-reduced-motion`.
- Sin frameworks ni paso de build: se puede desplegar tal cual en cualquier hosting
  estático (Netlify, Vercel, GitHub Pages, un hosting tradicional, etc.).
