(() => {
  const video = document.querySelector('.craft-video');
  const frame = video.closest('.craft-frame');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let inView = false;

  function updatePlayback() {
    if (reducedMotion.matches || !inView) {
      video.pause();
      if (reducedMotion.matches) video.classList.remove('is-ready');
      return;
    }

    if (!video.hasAttribute('src')) video.src = video.dataset.src;
    video.play().catch(() => video.classList.remove('is-ready'));
  }

  video.addEventListener('playing', () => {
    if (!reducedMotion.matches) video.classList.add('is-ready');
  });
  video.addEventListener('error', () => video.classList.remove('is-ready'));
  reducedMotion.addEventListener('change', updatePlayback);

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.05;
      updatePlayback();
    }, {threshold: 0.05});
    observer.observe(frame);
  } else {
    inView = true;
    updatePlayback();
  }
})();

;(() => {
  const images = document.querySelectorAll('img[data-tasting-src]');
  function load(image) {
    image.src = image.dataset.tastingSrc;
    delete image.dataset.tastingSrc;
  }
  if (!('IntersectionObserver' in window)) {
    images.forEach(load);
    return;
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      load(entry.target);
      observer.unobserve(entry.target);
    }
  }, {rootMargin:'240px'});
  images.forEach(image => observer.observe(image));
})();
