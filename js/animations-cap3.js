/* ── GSAP + ScrollTrigger animations — Capítulo 3 ── */
gsap.registerPlugin(ScrollTrigger);

/* ── Helpers (mismos que animations.js) ── */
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

/* ── Portada: título split-word + byline (igual que index.html) ── */
const heroTitle = document.querySelector('.video-hero__title');
if (heroTitle) {
  const words = heroTitle.innerHTML.split('<br>');
  heroTitle.innerHTML = words
    .map(w => `<span class="hero-word" style="display:block;overflow:hidden"><span style="display:inline-block">${w}</span></span>`)
    .join('');

  gsap.from('.hero-word > span', {
    y: '110%',
    opacity: 0,
    duration: 0.9,
    ease: 'power3.out',
    stagger: 0.12,
    delay: 0.3,
  });
}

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
   CAPÍTULO 3
   ───────────────────────────────────────────── */
fadeUp('.chapter__title');

// Cada párrafo, tarjeta de pregunta y figura aparece individualmente al hacer scroll
gsap.utils.toArray('#capitulo3 .chapter__body > p').forEach(el => {
  fadeUp(el, { y: 40, duration: 0.8 });
});

gsap.utils.toArray('#capitulo3 .chapter__body > h3').forEach(el => {
  fadeUp(el, { y: 30, duration: 0.7 });
});

gsap.utils.toArray('#capitulo3 .chapter-question').forEach(el => {
  fadeUp(el, { y: 50, duration: 1 });
});

gsap.utils.toArray('#capitulo3 .chapter__figure').forEach(el => {
  fadeIn(el, { duration: 1.1 });
});

fadeUp('.chapter__next');

// El fondo del capítulo cambia gradualmente a medida que se avanza:
// amarillo → ámbar anaranjado → dorado oscuro (mismo recorrido que capítulos 1 y 2)
gsap.timeline({
  scrollTrigger: {
    trigger: '#capitulo3',
    start: 'top 50%',
    end: 'bottom bottom',
    scrub: true,
  },
})
  .to('#capitulo3', { backgroundColor: '#F2A03D', ease: 'none' })
  .to('#capitulo3', { backgroundColor: '#d4b800', ease: 'none' });

/* ─────────────────────────────────────────────
   NAVBAR COLOR SEGÚN SECCIÓN
   ───────────────────────────────────────────── */
const sectionColors = [
  { id: '#capitulo3', bg: '#F5C800', navLink: 'dark' },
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
function syncNavbarColor() {
  const triggerLine = window.innerHeight * 0.4;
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
