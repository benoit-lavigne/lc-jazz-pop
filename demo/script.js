{
  const q = (s) => document.querySelector(s), qa = (s) => [...document.querySelectorAll(s)];

  // Apparition des sections, une seule fois
  const vues = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('vu'); vues.unobserve(e.target); }
  }), { threshold: 0.15, rootMargin: '0px 200px 0px 200px' });
  qa('.glisse,.affiche,.photos p,.portee,.soutenir>svg').forEach((e) => vues.observe(e));

  // Menu sur téléphone
  const bouton = q('.btn-menu');
  const ouvrir = (o) => bouton.setAttribute('aria-expanded', o);
  bouton.addEventListener('click', () => ouvrir(bouton.getAttribute('aria-expanded') !== 'true'));
  q('#menu').addEventListener('click', (e) => { if (e.target.closest('a')) ouvrir(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && bouton.getAttribute('aria-expanded') === 'true') { ouvrir(false); bouton.focus(); }
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('nav')) ouvrir(false); });

  // Carrousel : le visiteur le fait avancer lui-même
  const piste = q('.piste'), cartes = qa('.affiche'), [prec, suiv] = qa('.fleches button'), statut = q('.evenements [role=status]');
  const pas = () => cartes[1].offsetLeft - cartes[0].offsetLeft;
  const maj = () => {
    const debut = piste.scrollLeft < 8, fin = piste.scrollLeft > piste.scrollWidth - piste.clientWidth - 8;
    if (debut && document.activeElement === prec) suiv.focus();
    if (fin && document.activeElement === suiv) prec.focus();
    prec.disabled = debut; suiv.disabled = fin;
  };
  [prec, suiv].forEach((b) => b.addEventListener('click', () => piste.scrollBy({ left: b.dataset.sens * pas() })));
  let minuterie;
  piste.addEventListener('scroll', () => {
    clearTimeout(minuterie);
    minuterie = setTimeout(() => {
      maj();
      const i = Math.min(cartes.length - 1, Math.round(piste.scrollLeft / pas()));
      statut.textContent = `${cartes[i].querySelector('h3').textContent}, ${i + 1} sur ${cartes.length}`;
    }, 150);
  });
  addEventListener('resize', maj);
  maj();
}
