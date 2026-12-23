(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // reveal on scroll
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  // videos load only when they come near the viewport, and pause when they leave it
  const vio = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const v = e.target;
      if (e.isIntersecting) {
        const s = v.querySelector('source[data-src]');
        if (s) { s.src = s.dataset.src; s.removeAttribute('data-src'); v.load(); }
        if (!reduce) v.play().catch(() => {});
      } else {
        v.pause();
      }
    }
  }, { rootMargin: '300px 0px' });
  document.querySelectorAll('video').forEach((v) => vio.observe(v));

  // hero frame drifts a little slower than the page
  const frame = document.querySelector('.hero-frame');
  if (frame && !reduce) {
    let ticking = false;
    addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = Math.min(scrollY, innerHeight);
        frame.style.transform = `translate3d(0, ${y * 0.12}px, 0)`;
        ticking = false;
      });
    }, { passive: true });
  }
})();

/* slow, calm playback for every clip */
document.querySelectorAll('video').forEach(function(v){
  var r = v.classList.contains('hero-bg') ? 0.7 : 0.5;
  var set = function(){ v.defaultPlaybackRate = r; v.playbackRate = r; };
  set(); ['loadedmetadata','play','playing'].forEach(function(e){ v.addEventListener(e, set); });
});
