/* ==========================================================
   menu.js — menu em tela cheia no celular
   ========================================================== */
(function () {
  const cabecalho = document.querySelector('.cabecalho');
  const botaoMenu = document.querySelector('.menu-botao');
  const menu = document.querySelector('#menu');
  if (!cabecalho || !botaoMenu || !menu) return;

  function abrirMenu(aberto) {
    menu.classList.toggle('aberto', aberto);
    cabecalho.classList.toggle('menu-aberto', aberto);
    document.body.classList.toggle('menu-aberto', aberto);
    botaoMenu.setAttribute('aria-expanded', aberto);
    botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  }

  botaoMenu.addEventListener('click', () => abrirMenu(!menu.classList.contains('aberto')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) abrirMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') abrirMenu(false); });
  matchMedia('(min-width: 901px)').addEventListener('change', () => abrirMenu(false));
})();
