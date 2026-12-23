(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // reveal on scroll
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  // every clip plays by itself and loops, like a gif
  const vids = [...document.querySelectorAll('video')];
  const kick = () => vids.forEach((v) => {
    v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
    if (v.paused) { const p = v.play(); if (p) p.catch(() => {}); }
  });
  vids.forEach((v) => ['loadeddata', 'canplay', 'pause', 'ended'].forEach((e) => v.addEventListener(e, kick)));
  ['touchstart', 'click', 'scroll', 'pageshow'].forEach((e) => addEventListener(e, kick, { passive: true }));
  document.addEventListener('visibilitychange', kick);
  kick();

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
  var r = v.closest('.hero-frame') ? 1 : (v.classList.contains('hero-bg') ? 0.7 : 0.5);
  var set = function(){ v.defaultPlaybackRate = r; v.playbackRate = r; };
  set(); ['loadedmetadata','play','playing'].forEach(function(e){ v.addEventListener(e, set); });
});
