const q = (s) => document.querySelector(s), qa = (s) => [...document.querySelectorAll(s)];
const calme = matchMedia('(prefers-reduced-motion: reduce)');
{
  const vues = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('vu'); vues.unobserve(e.target); }
  }), { threshold: 0.2 });
  qa('.ligne,.chiffres li,.bandes a').forEach((e) => vues.observe(e));
  const bouton = q('.btn-menu'), ouvrir = (o) => bouton.setAttribute('aria-expanded', o);
  bouton.addEventListener('click', () => ouvrir(bouton.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', (e) => { if (!e.target.closest('nav') || e.target.closest('#menu a')) ouvrir(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && bouton.getAttribute('aria-expanded') === 'true') { ouvrir(false); bouton.focus(); } });
  const barre = () => document.documentElement.classList.toggle('defile', scrollY > 40);
  addEventListener('scroll', barre, { passive: true }); barre();
}
