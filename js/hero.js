/* ==========================================================
   hero.js — parallax leve da foto do Hero ao rolar
   ========================================================== */
(function () {
  const foto = document.querySelector('.hero-foto img');
  if (!foto || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let agendado = false;
  function atualizar() {
    const y = window.scrollY || 0;
    if (y < window.innerHeight * 1.2) foto.style.setProperty('--py', (y * 0.07).toFixed(1) + 'px');
    agendado = false;
  }
  window.addEventListener('scroll', () => {
    if (!agendado) { agendado = true; requestAnimationFrame(atualizar); }
  }, { passive: true });
  atualizar();
})();
