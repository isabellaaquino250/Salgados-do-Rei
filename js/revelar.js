/* ==========================================================
   revelar.js — fade-in ao rolar
   Aplicado SOMENTE nos cards (produtos e avaliações)
   e no texto da seção "Sobre nós". Entram vindo de baixo ao
   descer e vindo de cima ao subir.
   ========================================================== */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

  const alvos = [...document.querySelectorAll(
    '#cardapio .produto, #avaliacoes .avaliacao, #sobre .sobre-texto'
  )];

  alvos.forEach((el) => {
    el.classList.add('rev');
    // atraso escalonado entre cards vizinhos
    const irmaos = [...el.parentElement.children].filter((c) => alvos.includes(c));
    el.dataset.atraso = Math.min(irmaos.indexOf(el), 4) * 90;
  });

  const observador = new IntersectionObserver((itens) => {
    itens.forEach((i) => {
      const el = i.target;
      if (i.isIntersecting) {
        el.style.transitionDelay = (el.dataset.atraso || 0) + 'ms';
        el.classList.add('vis');
        setTimeout(() => { el.style.transitionDelay = ''; }, 1000);
      } else {
        // prepara a próxima entrada pelo lado de onde o bloco saiu
        el.style.transitionDelay = '';
        el.style.setProperty('--ry', i.boundingClientRect.top < 0 ? '-38px' : '38px');
        el.classList.remove('vis');
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  alvos.forEach((el) => observador.observe(el));
})();
