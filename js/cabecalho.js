/* ==========================================================
   cabecalho.js — comportamento do cabeçalho ao rolar
   - vidro mais escuro depois de rolar
   - barra dourada de progresso de leitura
   - some ao descer e volta ao subir
   - destaca no menu a seção em que você está
   ========================================================== */
(function () {
  const raiz = document.documentElement;
  const cabecalho = document.querySelector('.cabecalho');
  if (!cabecalho) return;

  function aoRolar() {
    const y = window.scrollY || 0;
    const total = raiz.scrollHeight - window.innerHeight;
    cabecalho.classList.toggle('rolou', y > 12);
    cabecalho.classList.remove('oculto');
    cabecalho.style.setProperty('--p', total > 0 ? Math.min(1, y / total).toFixed(4) : 0);
  }
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();

  /* ----- item ativo do menu ----- */
  const links = [...document.querySelectorAll('#menu a[href^="#"]')];
  const mapa = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  if (!('IntersectionObserver' in window)) return;
  const observador = new IntersectionObserver((itens) => {
    itens.forEach((i) => {
      if (!i.isIntersecting) return;
      links.forEach((a) => a.removeAttribute('aria-current'));
      const alvo = mapa.get(i.target.id);
      if (alvo) alvo.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['inicio', 'parceiros', 'cardapio', 'sobre', 'avaliacoes'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) observador.observe(el);
  });
})();
