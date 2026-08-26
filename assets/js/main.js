/* =========================================================
   LISARDO — main.js
   ========================================================= */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = typeof window.gsap !== "undefined";
  if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  /* ---------------- Smooth scroll (Lenis) ---------------- */
  let lenis = null;
  if (!reduceMotion && typeof window.Lenis !== "undefined") {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true, syncTouch: false });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    if (hasGSAP && window.ScrollTrigger) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }
  }

  /* ---------------- Preloader ---------------- */
  const preloader = document.getElementById("preloader");
  const countEl = preloader?.querySelector(".preloader__count");
  const barEl = preloader?.querySelector(".preloader__bar span");

  function finishPreload() {
    if (!preloader) return runPageAnimations();
    let n = 0;
    const step = () => {
      n += Math.ceil(Math.random() * 18);
      if (n >= 100) n = 100;
      if (countEl) countEl.textContent = n;
      if (barEl) barEl.style.width = n + "%";
      if (n < 100) requestAnimationFrame(() => setTimeout(step, 30));
      else {
        setTimeout(() => {
          preloader.classList.add("is-done");
          document.body.style.overflow = "";
          runPageAnimations();
        }, 250);
      }
    };
    step();
  }

  document.body.style.overflow = reduceMotion ? "" : "hidden";
  if (reduceMotion) {
    preloader?.classList.add("is-done");
    runPageAnimations();
  } else {
    window.addEventListener("load", finishPreload);
    setTimeout(finishPreload, 2500); // safety fallback
  }

  /* ---------------- Header scroll state ---------------- */
  const header = document.getElementById("siteHeader");
  const onScroll = () => {
    if (window.scrollY > 40) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- Mobile menu ---------------- */
  const burger = document.getElementById("burgerBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  burger?.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("is-open");
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.classList.toggle("is-open", open);
  });
  mobileMenu?.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      mobileMenu.classList.remove("is-open");
      document.body.classList.remove("menu-open");
      burger.setAttribute("aria-expanded", "false");
    })
  );

  /* ---------------- Smooth anchor scrolling ---------------- */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -20, duration: 1.3 });
      else target.scrollIntoView({ behavior: "smooth" });
    });
  });

  /* ---------------- Custom cursor ---------------- */
  const cursor = document.getElementById("cursor");
  if (cursor && window.matchMedia("(hover: hover)").matches) {
    let mx = 0, my = 0, rx = 0, ry = 0;
    window.addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; });
    const dot = cursor.querySelector(".cursor__dot");
    const ring = cursor.querySelector(".cursor__ring");
    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    };
    loop();
    document.querySelectorAll("[data-hover]").forEach((el) => {
      el.addEventListener("mouseenter", () => cursor.classList.add("is-active"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("is-active"));
    });
  }

  /* ---------------- Magnetic buttons ---------------- */
  if (!reduceMotion && hasGSAP) {
    document.querySelectorAll("[data-magnetic]").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        gsap.to(btn, { x: x * 0.35, y: y * 0.5, duration: 0.5, ease: "power3.out" });
      });
      btn.addEventListener("mouseleave", () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
      });
    });
  }

  /* ---------------- Page animations (post-preload) ---------------- */
  function runPageAnimations() {
    if (!hasGSAP) {
      document.querySelectorAll(".reveal-up, .reveal-line").forEach((el) => (el.style.opacity = 1));
      return;
    }

    /* Hero entrance */
    const heroWords = document.querySelectorAll(".hero__title .word");
    gsap.set(heroWords, { yPercent: 120 });
    gsap.set(".hero__eyebrow", { y: 16 });
    gsap.set(".hero__desc, .hero__cta", { y: 24 });

    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.to(".hero__eyebrow", { opacity: 1, y: 0, duration: 0.9 }, 0.1)
      .to(heroWords, { yPercent: 0, duration: 1.1, stagger: 0.06 }, 0.2)
      .to(".hero__desc, .hero__cta", { opacity: 1, y: 0, duration: 0.9, stagger: 0.1 }, 0.7);

    /* Generic scroll reveals */
    gsap.utils.toArray(".reveal-up").forEach((el) => {
      gsap.to(el, {
        opacity: 1, y: 0, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });

    /* Stat counters */
    gsap.utils.toArray(".stat__num").forEach((el) => {
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      const obj = { val: 0 };
      ScrollTrigger.create({
        trigger: el, start: "top 90%", once: true,
        onEnter: () => gsap.to(obj, {
          val: target, duration: 1.6, ease: "power2.out",
          onUpdate: () => (el.textContent = obj.val.toFixed(decimals)),
        }),
      });
    });

    /* Hero parallax media on scroll */
    gsap.to(".hero__media", {
      yPercent: 18, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });

    /* Ambiente gallery parallax */
    gsap.utils.toArray("[data-parallax]").forEach((el) => {
      if (el.classList.contains("hero__media")) return;
      const speed = parseFloat(el.dataset.speed || 0.15);
      gsap.to(el, {
        yPercent: speed * 60, ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      });
    });

    /* Dish cards stagger by row */
    gsap.utils.toArray(".dishes__grid .dish-card").forEach((card, i) => {
      gsap.to(card, {
        opacity: 1, y: 0, duration: 0.9, ease: "power3.out", delay: (i % 3) * 0.08,
        scrollTrigger: { trigger: card, start: "top 90%", once: true },
      });
    });

    /* Manifesto title clip reveal */
    gsap.utils.toArray(".manifesto__title span").forEach((line, i) => {
      gsap.fromTo(line, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 1, delay: i * 0.12, ease: "power3.out",
        scrollTrigger: { trigger: line, start: "top 88%", once: true },
      });
    });

    ScrollTrigger.refresh();
  }

  /* Fallback: if GSAP fails to load, still show content */
  window.addEventListener("load", () => {
    if (!hasGSAP) document.querySelectorAll(".reveal-up, .reveal-line").forEach((el) => (el.style.opacity = 1));
  });

  /* ---------------- Testimonials drag/scroll controls ---------------- */
  const track = document.getElementById("testiTrack");
  const prevBtn = document.getElementById("testiPrev");
  const nextBtn = document.getElementById("testiNext");
  function scrollTesti(dir) {
    if (!track) return;
    const card = track.querySelector(".testi-card");
    const gap = 24;
    const amount = (card ? card.offsetWidth : 400) + gap;
    track.scrollBy({ left: dir * amount, behavior: "smooth" });
  }
  prevBtn?.addEventListener("click", () => scrollTesti(-1));
  nextBtn?.addEventListener("click", () => scrollTesti(1));

  /* ---------------- Reservation form (front-end simulation) ---------------- */
  const form = document.getElementById("reserveForm");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    form.classList.add("is-sent");
    setTimeout(() => {
      form.reset();
      form.classList.remove("is-sent");
    }, 4200);
  });

  const newsForm = document.getElementById("newsForm");
  newsForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = newsForm.querySelector("input");
    if (input) {
      const original = input.placeholder;
      input.value = "";
      input.placeholder = "¡Gracias por suscribirte!";
      setTimeout(() => (input.placeholder = original), 3000);
    }
  });

  /* ---------------- Footer year ---------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
