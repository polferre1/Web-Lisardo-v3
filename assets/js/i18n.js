/* =========================================================
   LISARDO — i18n.js
   Català = idioma base (viu directament a l'HTML).
   Castellano = capa de traducció aplicada per JS.
   ========================================================= */
(() => {
  "use strict";

  const STORAGE_KEY = "lisardo-lang";
  const DEFAULT_LANG = "ca";
  const ATTR_SUFFIXES = ["content", "aria-label", "placeholder", "data-caption"];

  const ES = {
    "meta.title": "El Cafè d'en Lisardo — Bar-restaurante en Vinyoles d'Orís, Osona",
    "meta.description": "El Cafè d'en Lisardo: bar-restaurante de toda la vida en Vinyoles d'Orís (Osona). Pulpo a la gallega, brasa y cocina de mercado. Reserva tu mesa.",

    "nav.ariaLabel": "Navegación principal",
    "nav.ariaLabelMobile": "Navegación móvil",
    "nav.propuesta": "La casa",
    "nav.especialidades": "Especialidades",
    "nav.ambiente": "El local",
    "nav.opiniones": "Opiniones",
    "nav.contacto": "Contacto",
    "nav.reservar": "Reservar mesa",
    "nav.burgerOpen": "Abrir menú",
    "langSwitch.ariaLabel": "Selector de idioma",
    "contact.address.short": "Passatge de Sant Josep, 4 · Vinyoles d'Orís",

    "hero.mediaCaption": "Foto hero — plato principal / sala del local",
    "hero.title":
      '<span class="line"><span class="word">Fuego,</span></span>' +
      '<span class="line"><span class="word">tiempo</span> <span class="word">y</span></span>' +
      '<span class="line"><span class="word word--accent">buena</span> <span class="word word--accent">mesa.</span></span>',
    "hero.desc": "En Vinyoles d'Orís, un bar de pueblo con el alma intacta: pulpo a la gallega, brasa y cocina tradicional catalana. El lugar donde todo el mundo vuelve a sentarse a la misma mesa.",
    "hero.ctaVer": "Ver especialidades",
    "hero.scroll": "Descubre Lisardo",

    "marquee.1": "Pulpo a la gallega",
    "marquee.2": "Brasa y parrilla",
    "marquee.3": "Cocina de mercado",
    "marquee.4": "Tapas de toda la vida",
    "marquee.5": "Vinyoles d'Orís",

    "manifesto.eyebrow": "La casa",
    "manifesto.title1": "No somos una moda de temporada.",
    "manifesto.title2": "Somos el bar del <em>pueblo</em>, de toda la vida.",
    "manifesto.lead": "El Cafè d'en Lisardo es una parada obligada en Vinyoles d'Orís: el pulpo a la gallega se hace como siempre se ha hecho, la brasa no se apaga y en la mesa siempre cabe alguien más. Cocina catalana honesta, sin prisas ni postureo, en el corazón de Osona.",
    "manifesto.stat1": "Valoración media de los clientes en Google",
    "manifesto.stat2": "Opiniones de clientes en Google",
    "manifesto.stat3": "Cocina de mercado, cada día",

    "dishes.eyebrow": "Especialidades",
    "dishes.title": "Los platos que nos definen",
    "dishes.sub": "Una selección breve — la carta varía según el mercado y la temporada.",
    "dishes.featureTag": "Plato estrella",
    "dishes.footText": "La carta completa y el menú del mediodía están disponibles en mesa.",
    "dishes.footLink": "Consultar disponibilidad",

    "dish.1.name": "Pulpo a la gallega",
    "dish.1.caption": "Foto — Pulpo a la gallega",
    "dish.1.price": "16€",
    "dish.1.desc": "El plato de la casa, como siempre se ha hecho: cocido en su punto, aceite de oliva virgen y pimentón ahumado.",

    "dish.2.name": "Sepia a la plancha",
    "dish.2.caption": "Foto — Sepia a la plancha",
    "dish.2.price": "14€",
    "dish.2.desc": "A la plancha con alioli casero y un toque de limón.",

    "dish.3.name": "Entrecot a la brasa",
    "dish.3.caption": "Foto — Entrecot a la brasa",
    "dish.3.price": "19€",
    "dish.3.desc": "Ternera a la brasa con patatas fritas y pimientos de Padrón.",

    "dish.4.name": "Pescado y marisco del día",
    "dish.4.caption": "Foto — Pescado y marisco del día",
    "dish.4.price": "Según mercado",
    "dish.4.desc": "Selección según mercado, cocinado a la plancha o al horno.",

    "dish.5.name": "Croquetas de la casa",
    "dish.5.caption": "Foto — Croquetas de la casa",
    "dish.5.price": "9€",
    "dish.5.desc": "Hechas cada día, receta de toda la vida.",

    "dish.6.name": "Ensalada catalana",
    "dish.6.caption": "Foto — Ensalada catalana",
    "dish.6.price": "8€",
    "dish.6.desc": "Verduras de temporada y escalivada casera.",

    "ambiente.eyebrow": "El local",
    "ambiente.title": "Un bar de pueblo con alma",
    "ambiente.desc": "En Vinyoles d'Orís, dentro de Les Masies de Voltregà, El Cafè d'en Lisardo es el punto de encuentro de siempre: la barra donde se toma el vermut, la sala donde comen las cuadrillas y la terraza donde se alargan las sobremesas.",
    "ambiente.list1": "Terraza al aire libre",
    "ambiente.list2": "Barra de tapas y vermut",
    "ambiente.list3": "Brasa siempre encendida",
    "ambiente.list4": "Espacio accesible, ideal para grupos",
    "ambiente.cta": "Reserva tu mesa",
    "ambiente.img1": "Foto — Sala principal",
    "ambiente.img2": "Foto — Terraza",
    "ambiente.img3": "Foto — Barra y brasa",

    "testimonials.eyebrow": "Opiniones",
    "testimonials.title": "Lo que dicen nuestros clientes",
    "testimonials.prev": "Opinión anterior",
    "testimonials.next": "Opinión siguiente",
    "testi.role.habitual": "Cliente habitual",
    "testi.role.grup": "Comida de cuadrilla",
    "testi.1.quote": "\"El pulpo a la gallega es una delicia, como el de siempre. Volvemos cada mes.\"",
    "testi.2.quote": "\"Ambiente de bar de pueblo de verdad, sin postureo. La sepia a la plancha, un diez.\"",
    "testi.3.quote": "\"Hicimos una comida de cuadrilla en la terraza y salimos llenos y contentos. Buen trato y buen precio.\"",
    "testi.4.quote": "\"Se nota que llevan años haciéndolo bien: la brasa, el punto del pulpo, todo muy honesto.\"",
    "testi.5.quote": "\"El mejor pulpo de la comarca, y el trato de siempre. Volveremos seguro.\"",

    "contact.eyebrow": "Reservas y contacto",
    "contact.title": "Te esperamos en El Cafè d'en Lisardo",
    "contact.address.title": "Dirección",
    "contact.address.text": "Passatge de Sant Josep, 4<br>08508 Vinyoles d'Orís<br>Les Masies de Voltregà · Osona",
    "contact.hours.title": "Horario",
    "contact.hours.text": "Martes a domingo<br>8h–23h · Cocina: 13h–15:30h y 20h–22h<br>Lunes cerrado",
    "contact.contact.title": "Contacto",
    "contact.social.title": "Síguenos",
    "contact.mapCaption": "Mapa — Passatge de Sant Josep, 4 · Haz clic para abrir en Google Maps",

    "form.name": "Nombre",
    "form.phone": "Teléfono",
    "form.email": "Correo electrónico",
    "form.date": "Fecha",
    "form.time": "Hora",
    "form.guests": "Personas",
    "form.message": "Petición especial (opcional)",
    "form.submit": "Confirmar reserva",
    "form.success": "¡Solicitud enviada! Te confirmaremos la reserva por teléfono en breve.",

    "footer.backToTop": "Volver arriba",
    "footer.navTitle": "Navegación",
    "footer.newsletterTitle": "Newsletter",
    "footer.newsletterDesc": "Novedades de carta y eventos, sin spam.",
    "footer.newsletterPlaceholder": "Tu correo",
    "footer.newsletterAria": "Correo para la newsletter",
    "footer.newsletterSubmit": "Suscribirse",
    "footer.copyRest": "Todos los derechos reservados.",
    "footer.location": "Vinyoles d'Orís · Osona",
  };

  const originalHTML = new Map();
  const originalAttrs = new Map();

  function cacheOriginals() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (!originalHTML.has(el)) originalHTML.set(el, el.innerHTML);
    });
    ATTR_SUFFIXES.forEach((attr) => {
      document.querySelectorAll(`[data-i18n-attr-${attr}]`).forEach((el) => {
        if (!originalAttrs.has(el)) originalAttrs.set(el, {});
        if (!(attr in originalAttrs.get(el))) {
          originalAttrs.get(el)[attr] = el.getAttribute(attr) || "";
        }
      });
    });
  }

  function applyLanguage(lang) {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (lang === "es") {
        if (ES[key] !== undefined) el.innerHTML = ES[key];
      } else {
        el.innerHTML = originalHTML.get(el);
      }
    });

    ATTR_SUFFIXES.forEach((attr) => {
      document.querySelectorAll(`[data-i18n-attr-${attr}]`).forEach((el) => {
        const key = el.getAttribute(`data-i18n-attr-${attr}`);
        if (lang === "es" && ES[key] !== undefined) {
          el.setAttribute(attr, ES[key]);
        } else {
          const orig = originalAttrs.get(el);
          if (orig && attr in orig) el.setAttribute(attr, orig[attr]);
        }
      });
    });

    const titleEl = document.querySelector("title[data-i18n]");
    if (titleEl) document.title = titleEl.textContent;

    document.documentElement.lang = lang;

    document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  function init() {
    cacheOriginals();
    let stored = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch (e) {}
    const lang = stored === "es" || stored === "ca" ? stored : DEFAULT_LANG;
    applyLanguage(lang);

    document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
    });
  }

  init();
})();
