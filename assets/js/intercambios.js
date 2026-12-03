document.querySelectorAll('[data-exchange-carousel]').forEach((carousel) => {
  const track = carousel.querySelector('.exchange-carousel__track');
  const slides = Array.from(carousel.querySelectorAll('.exchange-carousel__slide'));
  const previous = carousel.querySelector('.exchange-carousel__button--prev');
  const next = carousel.querySelector('.exchange-carousel__button--next');
  const dotsContainer = carousel.querySelector('.exchange-carousel__dots');
  const counter = carousel.querySelector('.exchange-carousel__counter');
  let current = 0;
  let autoplay;

  if (!track || slides.length === 0) return;

  const dots = slides.map((_, index) => {
    const dot = document.createElement('button');
    dot.className = 'exchange-carousel__dot';
    dot.type = 'button';
    dot.setAttribute('aria-label', `Mostrar foto ${index + 1} de ${slides.length}`);
    dot.addEventListener('click', () => show(index));
    dotsContainer?.appendChild(dot);
    return dot;
  });
  if (slides.length > 10 && dotsContainer) dotsContainer.hidden = true;

  function show(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    slides.forEach((slide, slideIndex) => {
      slide.setAttribute('aria-hidden', slideIndex === current ? 'false' : 'true');
    });
    dots.forEach((dot, dotIndex) => {
      dot.setAttribute('aria-current', dotIndex === current ? 'true' : 'false');
    });
    if (counter) counter.textContent = `${current + 1} / ${slides.length}`;
  }

  function startAutoplay() {
    if (slides.length < 2) return;
    window.clearInterval(autoplay);
    autoplay = window.setInterval(() => show(current + 1), 3200);
  }

  function restartAutoplay() { startAutoplay(); }

  if (slides.length === 1) carousel.classList.add('is-single');
  previous?.addEventListener('click', () => { show(current - 1); restartAutoplay(); });
  next?.addEventListener('click', () => { show(current + 1); restartAutoplay(); });
  carousel.tabIndex = 0;
  carousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      show(current - 1); restartAutoplay();
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + 1); restartAutoplay();
    }
  });

  let pointerStart = null;
  carousel.addEventListener('pointerdown', (event) => {
    pointerStart = event.clientX;
  });
  carousel.addEventListener('pointerup', (event) => {
    if (pointerStart === null) return;
    const distance = event.clientX - pointerStart;
    pointerStart = null;
    if (Math.abs(distance) < 45) return;
    show(current + (distance < 0 ? 1 : -1));
    restartAutoplay();
  });

  carousel.addEventListener('mouseenter', () => window.clearInterval(autoplay));
  carousel.addEventListener('mouseleave', startAutoplay);
  carousel.addEventListener('focusin', () => window.clearInterval(autoplay));
  carousel.addEventListener('focusout', startAutoplay);

  show(0);
  startAutoplay();
});
