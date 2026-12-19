(() => {
  const dock = document.querySelector('.cab-dock');
  const hero = document.querySelector('.cab-hero');
  if (!dock || !hero || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(([entry]) => {
    dock.toggleAttribute('data-eml-hero-visible', entry.boundingClientRect.bottom > 0);
  }, {threshold: 0}).observe(hero);
})();
