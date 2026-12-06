/* Runs before first paint so the site never flashes behind the boot screen.
   Skipped for reduced-motion and for deep links, and self-clears after 6s
   in case the main script fails so the page can never stay hidden. */
(function () {
  var html = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || location.hash) return;
  html.className += ' booting';
  setTimeout(function () { html.classList.remove('booting'); }, 6000);
})();
