(function () {
  if (!('IntersectionObserver' in window)) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('video.cloth-demo').forEach(function (video) {
    let visible = false;
    let pausedByUser = false;

    video.addEventListener('pause', function () {
      if (visible && !document.hidden) pausedByUser = true;
    });
    video.addEventListener('play', function () {
      pausedByUser = false;
    });

    function updatePlayback() {
      if (!visible || document.hidden) {
        video.pause();
      } else if (!pausedByUser && !reduceMotion.matches && video.paused) {
        video.play().catch(function () {
          // Native controls remain available if autoplay is blocked.
        });
      }
    }

    const observer = new IntersectionObserver(function (entries) {
      visible = entries[entries.length - 1].isIntersecting;
      updatePlayback();
    });
    observer.observe(video);
    document.addEventListener('visibilitychange', updatePlayback);
  });
})();
