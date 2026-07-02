/* ── GSAP + ScrollTrigger animations ── */
gsap.registerPlugin(ScrollTrigger);

/* ── Helpers ── */
function fadeUp(targets, options = {}) {
  const defaults = {
    opacity: 0,
    y: 60,
    duration: 0.9,
    ease: 'power3.out',
    stagger: options.stagger || 0,
  };
  return gsap.from(targets, {
    ...defaults,
    ...options,
    scrollTrigger: {
      trigger: options.trigger || targets,
      start: 'top 82%',
      toggleActions: 'play none none none',
      ...(options.scrollTrigger || {}),
    },
  });
}

function fadeIn(targets, options = {}) {
  return gsap.from(targets, {
    opacity: 0,
    duration: 1,
    ease: 'power2.out',
    ...options,
    scrollTrigger: {
      trigger: options.trigger || targets,
      start: 'top 85%',
      toggleActions: 'play none none none',
      ...(options.scrollTrigger || {}),
    },
  });
}

/* ─────────────────────────────────────────────
   HERO
   ───────────────────────────────────────────── */
// Título hero split-word animation
const heroTitle = document.querySelector('.hero__title');
if (heroTitle) {
  const words = heroTitle.innerText.split(' ');
  heroTitle.innerHTML = words
    .map(w => `<span class="hero-word" style="display:inline-block;overflow:hidden"><span style="display:inline-block">${w}</span></span>`)
    .join(' ');

  gsap.from('.hero-word > span', {
    y: '110%',
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    stagger: 0.06,
    delay: 0.3,
    scrollTrigger: {
      trigger: '.hero',
      start: 'top 75%',
      toggleActions: 'play none none none',
    },
  });
}

gsap.from('.hero__description', {
  opacity: 0,
  y: 24,
  duration: 0.9,
  ease: 'power2.out',
  delay: 0.7,
  scrollTrigger: {
    trigger: '.hero',
    start: 'top 75%',
    toggleActions: 'play none none none',
  },
});

gsap.from('.hero__cta', {
  opacity: 0,
  y: 20,
  duration: 0.8,
  ease: 'power2.out',
  delay: 0.95,
  scrollTrigger: {
    trigger: '.hero',
    start: 'top 75%',
    toggleActions: 'play none none none',
  },
});

/* ── Portada de video: fade-in del texto central ── */
gsap.from('.video-hero__title', {
  opacity: 0,
  y: 30,
  duration: 1.4,
  ease: 'power2.out',
  delay: 0.4,
});

gsap.from('.video-hero__byline', {
  opacity: 0,
  y: 16,
  duration: 1.1,
  ease: 'power2.out',
  delay: 1.0,
});

gsap.from('.video-hero__scroll', {
  opacity: 0,
  duration: 1,
  ease: 'power2.out',
  delay: 1.5,
});

/* ─────────────────────────────────────────────
   CAPÍTULOS
   ───────────────────────────────────────────── */
fadeUp('.capitulos .section-title');
gsap.from('.capitulo-card', {
  opacity: 0,
  y: 50,
  duration: 0.7,
  ease: 'back.out(1.4)',
  stagger: 0.15,
  scrollTrigger: {
    trigger: '.capitulos__grid',
    start: 'top 80%',
    toggleActions: 'play none none none',
  },
});

/* ─────────────────────────────────────────────
   EDITORIAL BLOCKS
   ───────────────────────────────────────────── */
['#cultura', '#siniestralidad'].forEach(id => {
  const el = document.querySelector(id);
  if (!el) return;
  fadeUp(el.querySelector('.editorial__question'), { trigger: el });
  fadeUp(el.querySelector('.editorial__subtitle'),  { trigger: el, delay: 0.1 });
  fadeUp(el.querySelector('.editorial__body'),      { trigger: el, delay: 0.2 });
});

/* ─────────────────────────────────────────────
   ESTADÍSTICAS
   ───────────────────────────────────────────── */
fadeUp('.stats__title');
fadeUp('.stats__intro', { delay: 0.1 });

gsap.from('.stat-card', {
  opacity: 0,
  y: 40,
  scale: 0.95,
  duration: 0.7,
  ease: 'power3.out',
  stagger: 0.12,
  scrollTrigger: {
    trigger: '.stats__cards',
    start: 'top 82%',
    toggleActions: 'play none none none',
  },
});

// Contadores animados
document.querySelectorAll('.stat-card__number[data-count]').forEach(el => {
  const target = parseFloat(el.dataset.count);
  const isDecimal = el.dataset.count.includes('.');
  ScrollTrigger.create({
    trigger: el,
    start: 'top 85%',
    once: true,
    onEnter: () => {
      gsap.to({ val: 0 }, {
        val: target,
        duration: 2,
        ease: 'power2.out',
        onUpdate: function () {
          el.textContent = isDecimal
            ? this.targets()[0].val.toLocaleString('es-ES', { minimumFractionDigits: 0, maximumFractionDigits: 0 })
            : Math.round(this.targets()[0].val).toLocaleString('es-ES');
        },
      });
    },
  });
});

fadeIn('.stats__table-wrapper', { delay: 0.15 });

/* ─────────────────────────────────────────────
   NEWSLETTER
   ───────────────────────────────────────────── */
fadeUp('.newsletter__title');
fadeUp('.newsletter__subtitle', { delay: 0.1 });
fadeUp('.newsletter__form',     { delay: 0.2 });
fadeUp('.newsletter__social-title', { delay: 0.1, trigger: '.newsletter__social-title' });
gsap.from('.social-icon', {
  opacity: 0,
  scale: 0.6,
  duration: 0.5,
  ease: 'back.out(2)',
  stagger: 0.1,
  delay: 0.2,
  scrollTrigger: {
    trigger: '.newsletter__social-icons',
    start: 'top 85%',
    toggleActions: 'play none none none',
  },
});

/* ─────────────────────────────────────────────
   CAPÍTULO 1
   ───────────────────────────────────────────── */
gsap.from('.chapter__hero-placeholder, .chapter__hero-img', {
  scale: 1.08,
  duration: 1.6,
  ease: 'power2.out',
  scrollTrigger: {
    trigger: '.chapter__hero',
    start: 'top 80%',
    toggleActions: 'play none none none',
  },
});

fadeUp('.chapter__title');

// Cada párrafo, tarjeta de pregunta y figura aparece individualmente al hacer scroll
gsap.utils.toArray('#capitulo1 .chapter__body > p').forEach(el => {
  fadeUp(el, { y: 40, duration: 0.8 });
});

gsap.utils.toArray('#capitulo1 .chapter-question').forEach(el => {
  fadeUp(el, { y: 50, duration: 1 });
});

gsap.utils.toArray('#capitulo1 .chapter__figure').forEach(el => {
  fadeIn(el, { duration: 1.1 });
});

fadeUp('.chapter__next');

// El fondo del capítulo cambia gradualmente a medida que se avanza:
// amarillo → ámbar anaranjado → dorado oscuro (empalma con Conclusiones)
gsap.timeline({
  scrollTrigger: {
    trigger: '#capitulo1',
    start: 'top 50%',
    end: 'bottom bottom',
    scrub: true,
  },
})
  .to('#capitulo1', { backgroundColor: '#F2A03D', ease: 'none' })
  .to('#capitulo1', { backgroundColor: '#d4b800', ease: 'none' });

/* ─────────────────────────────────────────────
   HALLAZGOS
   ───────────────────────────────────────────── */
fadeUp('.hallazgos__intro');

/* ─────────────────────────────────────────────
   INVESTIGADORES
   ───────────────────────────────────────────── */
fadeUp('.investigators__title');
gsap.from('.investigator-card', {
  opacity: 0,
  y: 50,
  duration: 0.8,
  ease: 'power3.out',
  stagger: 0.18,
  scrollTrigger: {
    trigger: '.investigators__grid',
    start: 'top 80%',
    toggleActions: 'play none none none',
  },
});

/* ─────────────────────────────────────────────
   VIDEOS
   ───────────────────────────────────────────── */
fadeUp('.videos__title');
gsap.from('.phone-mockup', {
  opacity: 0,
  y: 60,
  rotation: 3,
  duration: 0.9,
  ease: 'power3.out',
  stagger: 0.15,
  scrollTrigger: {
    trigger: '.videos__grid',
    start: 'top 80%',
    toggleActions: 'play none none none',
  },
});

/* ─────────────────────────────────────────────
   PÓDCAST
   ───────────────────────────────────────────── */
gsap.from('.podcast__hero-placeholder', {
  scale: 1.06,
  duration: 1.4,
  ease: 'power2.out',
  scrollTrigger: {
    trigger: '.podcast__hero',
    start: 'top 80%',
    toggleActions: 'play none none none',
  },
});

fadeUp('.podcast__title');
gsap.from('.podcast-card', {
  opacity: 0,
  y: 50,
  duration: 0.8,
  ease: 'power3.out',
  stagger: 0.15,
  scrollTrigger: {
    trigger: '.podcast__grid',
    start: 'top 80%',
    toggleActions: 'play none none none',
  },
});

// Waveform bars random heights (decorativo)
document.querySelectorAll('.waveform-bar').forEach(bar => {
  const h = Math.random() * 70 + 20;
  bar.style.height = h + '%';
});

/* ─────────────────────────────────────────────
   SECTION BG COLOR TRANSITIONS (ScrollTrigger pinning)
   ───────────────────────────────────────────── */
// Cambia el color del navbar según la sección activa.
// navLink: 'light' (amarillo, por defecto) u 'oscuro' cuando el fondo de esa
// sección es amarillo y el link "Redes" (mismo tono) se volvería invisible.
const sectionColors = [
  { id: '#hero',           bg: '#808080' },
  { id: '#capitulos',      bg: '#d9d9d9' },
  { id: '#cultura',        bg: '#F5C800', navLink: 'dark' },
  { id: '#siniestralidad', bg: '#C8215A' },
  { id: '#estadisticas',   bg: '#e8e8e8' },
  { id: '#newsletter',     bg: '#1a1a1a' },
  { id: '#capitulo1',      bg: '#F5C800', navLink: 'dark' },
  { id: '#hallazgos',      bg: '#d4b800', navLink: 'dark' },
  { id: '#investigadores', bg: '#C8215A' },
  { id: '#videos',         bg: '#e0e0e0' },
  { id: '#podcast',        bg: '#4A6741' },
];

function setNavColors(bg, navLink) {
  gsap.to('.navbar', { backgroundColor: bg, duration: 0.5, ease: 'power2.out' });
  gsap.to('.nav-item__link--highlight', {
    color: navLink === 'dark' ? '#111111' : '#F5C800',
    duration: 0.4,
    ease: 'power2.out',
  });
}

sectionColors.forEach(({ id, bg, navLink }) => {
  const el = document.querySelector(id);
  if (!el) return;
  ScrollTrigger.create({
    trigger: el,
    start: 'top 40%',
    end: 'bottom 40%',
    onEnter:      () => setNavColors(bg, navLink),
    onEnterBack:  () => setNavColors(bg, navLink),
  });
});

// Sincroniza el color del navbar con la sección visible al cargar/recargar
// la página, ya que los triggers de ScrollTrigger solo disparan al cruzarlos
// con scroll y no al iniciar ya desplazados dentro de una sección.
function syncNavbarColor() {
  const triggerLine = window.innerHeight * 0.4; // equivale a 'top 40%'
  let active = sectionColors[0];
  sectionColors.forEach(section => {
    const el = document.querySelector(section.id);
    if (!el) return;
    if (el.getBoundingClientRect().top <= triggerLine) active = section;
  });
  gsap.set('.navbar', { backgroundColor: active.bg });
  gsap.set('.nav-item__link--highlight', { color: active.navLink === 'dark' ? '#111111' : '#F5C800' });
}

syncNavbarColor();
window.addEventListener('load', () => {
  ScrollTrigger.refresh();
  syncNavbarColor();
});
