/* ==========================================================
   cardapio.js — filtro Salgados/Doces e botão "Peça aqui!"
   ========================================================== */
(function () {
  const filtros = document.querySelectorAll('[data-filtro]');
  filtros.forEach((botao) => botao.addEventListener('click', () => {
    filtros.forEach((b) => b.setAttribute('aria-pressed', b === botao));
    document.querySelectorAll('[data-categoria]').forEach((card) => {
      card.hidden = card.dataset.categoria !== botao.dataset.filtro;
    });
  }));

  document.querySelectorAll('.pedir').forEach((botao) => {
    botao.addEventListener('click', () => {
      botao.classList.remove('animar');
      void botao.offsetWidth; // reinicia a animação
      botao.classList.add('animar');
    });
    botao.addEventListener('animationend', () => botao.classList.remove('animar'));
  });
})();
