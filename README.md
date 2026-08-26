# El Cafè d'en Lisardo — Web

Landing page per a **El Cafè d'en Lisardo**, bar-restaurant a Vinyoles d'Orís (Les Masies de
Voltregà, Osona). Lloc estàtic (HTML/CSS/JS, sense build) amb animacions en scroll, smooth
scroll, selector d'idioma català/castellà i micro-interaccions d'agència.

## Com veure-ho en local

No cal instal·lar res. N'hi ha prou amb servir la carpeta com a estàtica:

```bash
python3 -m http.server 8080
# obrir http://localhost:8080
```

## Estructura

```
index.html                  → tota la pàgina (contingut base en català)
assets/css/style.css        → estils, paleta de color i layout
assets/js/main.js           → animacions (GSAP/ScrollTrigger), menú, formulari, cursor…
assets/js/i18n.js           → traducció al castellà i selector d'idioma (veure més avall)
assets/js/vendor/           → GSAP, ScrollTrigger i Lenis (smooth scroll) en local,
                               sense dependre de cap CDN extern
```

## Idioma (CA base / ES commutable)

El català és l'idioma **base**: tot el text viu directament a `index.html` en català. El
botó "CA / ES" de la capçalera (i el del menú mòbil) crida `assets/js/i18n.js`, que:

1. En carregar la pàgina, desa una còpia de cada text marcat amb `data-i18n="clau"`.
2. En clicar "ES", substitueix aquests textos pel diccionari en castellà definit a
   `assets/js/i18n.js` (objecte `ES`).
3. En tornar a "CA", restaura el text original (no cal duplicar el català enlloc).

**Per afegir o canviar un text:**
- Si és un text nou en català, edita `index.html` i afegeix-hi `data-i18n="una.clau"`.
- Afegeix la traducció corresponent a l'objecte `ES` d'`assets/js/i18n.js` amb la mateixa clau.
- Per a atributs (placeholder, aria-label, content, data-caption) fes servir
  `data-i18n-attr-<nom-atribut>="clau"` en comptes de `data-i18n`.

La preferència d'idioma de cada visitant es desa a `localStorage`, però qualsevol visitant
nou sempre veu primer el català.

## Placeholders d'imatge — com substituir-los

Totes les fotos estan marcades amb blocs `<div class="media" data-caption="...">` (fons
beix ratllat + icona de càmera + etiqueta amb la foto que falta). Per posar-hi una foto
real, substitueix aquest `div` per una imatge:

```html
<!-- Abans -->
<div class="dish-card__media media" data-caption="Foto — Pop a la gallega"></div>

<!-- Després -->
<div class="dish-card__media">
  <img src="assets/img/pop-gallega.jpg" alt="Pop a la gallega" loading="lazy">
</div>
```

Punts amb placeholder:
- Hero (`.hero__media`) — imatge de fons a pantalla completa.
- 6 targetes d'especialitats (`#menu`).
- 3 fotos de la galeria del local (`#ambiente`).
- Mapa de contacte (`.contact__map`) — de moment és un enllaç a la cerca de Google Maps;
  es pot substituir per un `<iframe>` incrustat amb la ubicació exacta.

## Dades reals utilitzades — verificar abans de publicar

S'ha buscat informació pública del local per fer la web fidel al negoci real. Dades
confirmades i font:
- Nom, adreça (Passatge de Sant Josep, 4, Vinyoles d'Orís) i tipus de local.
- Plat estrella: pop a la gallega (el més esmentat a les ressenyes).
- Valoració mitjana ~4,2/5 i ~900 opinions a Google.
- Instagram real: [@cafelisardo](https://www.instagram.com/cafelisardo/)
- Facebook real: "El cafè d'en Lisardo"

Dades **orientatives, pendents de confirmar amb el local** abans de publicar:
- Telèfon (93 859 34 52 — s'ha trobat també un altre número associat en algun directori;
  cal confirmar quin és l'actiu).
- Horari (s'ha posat un horari típic d'un bar-restaurant de poble; no s'ha trobat
  publicat enlloc, cal substituir-lo pel real).
- Preus dels plats (orientatius, cal ajustar-los a la carta real).

## Contingut a revisar abans de publicar

- Els testimonis de `#testimonios` són versemblants (basats en els temes reals de les
  ressenyes trobades) però **inventats** — cal substituir-los per opinions reals quan es
  vulgui.
- El formulari de reserva és una simulació front-end (mostra un missatge de confirmació
  però no envia dades enlloc). Cal connectar-lo a un backend, a un servei de reserves o a
  un endpoint de correu.

## Notes tècniques

- Tipografies: Fraunces (titulars) + Manrope (text), via Google Fonts.
- Paleta beix/crema amb accents en marró fosc per donar profunditat i contrast.
- Les animacions respecten `prefers-reduced-motion`.
- Sense frameworks ni pas de build: es pot desplegar tal qual en qualsevol hosting
  estàtic (Netlify, Vercel, GitHub Pages, un hosting tradicional, etc.).
