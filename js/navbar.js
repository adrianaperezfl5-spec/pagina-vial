/* ── Navbar: scroll state, dropdowns, hamburger ── */
(function () {
  const navbar   = document.querySelector('.navbar');
  const hamburger = document.querySelector('.navbar__hamburger');
  const mobileMenu = document.querySelector('.navbar__mobile-menu');
  const videoHero = document.querySelector('.video-hero');
  const dashed    = document.querySelector('.navbar-dashed');

  /* La navbar permanece oculta mientras la portada de video llena la
     pantalla; reaparece al deslizar y salir del video */
  function updateNavbarVisibility() {
    if (!videoHero) return;
    const pastVideo = window.scrollY >= videoHero.offsetHeight - 1;
    navbar.classList.toggle('navbar--hidden', !pastVideo);
    if (dashed) dashed.classList.toggle('navbar-dashed--hidden', !pastVideo);
  }

  /* Sticky shrink */
  function onScroll() {
    const scrolled = window.scrollY > 20;
    navbar.classList.toggle('scrolled', scrolled);
    updateNavbarVisibility();

    /* Scroll-to-top button */
    const scrollBtn = document.querySelector('.scroll-top');
    if (scrollBtn) scrollBtn.classList.toggle('visible', window.scrollY > 400);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', updateNavbarVisibility);
  updateNavbarVisibility();

  /* Video de portada: bucle infinito, sin pausas posibles */
  const heroVideo = document.querySelector('.video-hero__video');
  if (heroVideo) {
    const forcePlay = () => heroVideo.play().catch(() => {});
    heroVideo.addEventListener('pause', forcePlay);
    /* Algunos navegadores bloquean el autoplay hasta la primera interacción */
    document.addEventListener('click', forcePlay, { once: true });
    document.addEventListener('touchstart', forcePlay, { once: true });
    forcePlay();
  }

  /* Hamburger toggle */
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    /* Close on link click */
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* Scroll-to-top */
  const scrollBtn = document.querySelector('.scroll-top');
  if (scrollBtn) {
    scrollBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* Pódcast: reproducir / pausar audio real desde la tarjeta */
  document.querySelectorAll('.podcast-card').forEach(card => {
    const audio = card.querySelector('.podcast-card__audio');
    const playBtn = card.querySelector('.podcast-card__play');
    if (!audio || !playBtn) return;

    const iconPlay = playBtn.querySelector('.podcast-card__play-icon--play');
    const iconPause = playBtn.querySelector('.podcast-card__play-icon--pause');

    function setPlayingState(isPlaying) {
      card.classList.toggle('podcast-card--playing', isPlaying);
      iconPlay.hidden = isPlaying;
      iconPause.hidden = !isPlaying;
      playBtn.setAttribute('aria-label', isPlaying ? 'Pausar episodio' : 'Reproducir episodio');
    }

    playBtn.addEventListener('click', () => {
      /* Pausa cualquier otro episodio que esté sonando */
      document.querySelectorAll('.podcast-card__audio').forEach(a => {
        if (a !== audio && !a.paused) a.pause();
      });

      if (audio.paused) {
        audio.play().catch(() => {});
      } else {
        audio.pause();
      }
    });

    audio.addEventListener('play',  () => setPlayingState(true));
    audio.addEventListener('pause', () => setPlayingState(false));
    audio.addEventListener('ended', () => setPlayingState(false));
  });

  /* Active nav link on scroll */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-item__link[href^="#"]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
})();
