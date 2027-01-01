const q = (s) => document.querySelector(s), qa = (s) => [...document.querySelectorAll(s)];
const calme = matchMedia('(prefers-reduced-motion: reduce)');
{
  const vues = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('vu'); vues.unobserve(e.target); }
  }), { threshold: 0.2 });
  qa('.ligne,.apropos li,.bandes details,.mosaique li,.pochette,.soutenir>svg,.geant').forEach((e) => vues.observe(e));
  const bouton = q('.btn-menu'), ouvrir = (o) => bouton.setAttribute('aria-expanded', o);
  bouton.addEventListener('click', () => ouvrir(bouton.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', (e) => { if (!e.target.closest('nav') || e.target.closest('#menu a')) ouvrir(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && bouton.getAttribute('aria-expanded') === 'true') { ouvrir(false); bouton.focus(); } });
  const barre = () => document.documentElement.classList.toggle('defile', scrollY > 40);
  addEventListener('scroll', barre, { passive: true }); barre();
}
{
  // Cordes : elles vibrent quand le pointeur les croise, et sonnent si la personne le demande
  const son = q('.son');
  let audio = null;
  const monter = (hero) => {
  const toile = hero.querySelector('canvas'), c = toile.getContext('2d');
  let cordes = [], L = 0, H = 0, image = 0, avant = null;
  const gamme = [0, 3, 5, 6, 7, 10];
  const haut = (k, y) => k.x + (y / H - 0.5) * k.pente;
  const mesurer = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    L = hero.clientWidth; H = hero.clientHeight; toile.width = L * d; toile.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
    const n = Math.max(9, Math.min(24, Math.round(L / 56)));
    cordes = Array.from({ length: n }, (_, i) => ({ x: (i + 0.5) * L / n, pente: -L * 0.16, e: 1 + (1 - i / n) * 2.6, a: 0, t: 0, f: 22 + i * 1.3, note: 98 * 2 ** (Math.floor(i / 6) + gamme[i % 6] / 12) }));
    dessiner(performance.now());
  };
  const dessiner = (t) => {
    c.clearRect(0, 0, L, H);
    let bouge = false;
    for (const k of cordes) {
      const s = (t - k.t) / 1000, amp = k.a * Math.exp(-2.1 * s), vif = Math.min(1, amp / 14);
      if (amp > 0.3) bouge = true; else k.a = 0;
      c.beginPath();
      for (let y = 0; y <= H + 12; y += 12) {
        const u = y / H, x = haut(k, y) + (k.a ? amp * Math.sin(Math.PI * u) * Math.cos(k.f * s) + amp * 0.35 * Math.sin(3 * Math.PI * u) * Math.sin(k.f * 2.1 * s) : 0);
        y ? c.lineTo(x, y) : c.moveTo(x, y);
      }
      c.lineWidth = k.e; c.strokeStyle = `rgba(251,191,73,${0.26 + 0.7 * vif})`; c.stroke();
    }
    image = bouge ? requestAnimationFrame(dessiner) : 0;
  };
  const pincer = (k, force) => {
    if (!calme.matches) {
      k.a = Math.min(30, 9 + force); k.t = performance.now();
      if (!image) image = requestAnimationFrame(dessiner);
    }
    if (audio) {
      const o = audio.createOscillator(), g = audio.createGain(), n = audio.currentTime;
      o.type = 'triangle'; o.frequency.value = k.note;
      g.gain.setValueAtTime(0.0001, n); g.gain.exponentialRampToValueAtTime(0.14, n + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, n + 1.3);
      o.connect(g).connect(audio.destination); o.start(n); o.stop(n + 1.35);
    }
  };
  const gratter = () => cordes.forEach((k, i) => setTimeout(() => pincer(k, 16), i * 55));
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (avant) for (const k of cordes) { const a = avant.x - haut(k, avant.y), b = x - haut(k, y); if (a * b < 0) pincer(k, Math.abs(x - avant.x) * 0.5); }
    avant = { x, y };
  });
  hero.addEventListener('pointerleave', () => { avant = null; });
  new ResizeObserver(mesurer).observe(hero);
  mesurer();
  return gratter;
  };
  const grattes = [q('.hero'), q('.fin')].map(monter);
  son.addEventListener('click', () => {
    if (audio) { audio.close(); audio = null; } else { audio = new AudioContext(); grattes[0](); document.dispatchEvent(new Event('cordes')); }
    son.classList.toggle('actif', !!audio);
  });
  document.addEventListener('visite', () => setTimeout(grattes[0], 700));
  setTimeout(grattes[0], 700);
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { grattes[1](); o.disconnect(); } }, { threshold: 0.3 }).observe(q('.fin'));
}
{
  // Témoignages : le visiteur les fait avancer lui-même
  const piste = q('.piste'), cartes = [...piste.children], [prec, suiv] = qa('.fleches button'), statut = q('.temoignages [role=status]');
  const pas = () => cartes[1].offsetLeft - cartes[0].offsetLeft;
  const maj = () => {
    const debut = piste.scrollLeft < 8, fin = piste.scrollLeft > piste.scrollWidth - piste.clientWidth - 8;
    if (debut && document.activeElement === prec) suiv.focus();
    if (fin && document.activeElement === suiv) prec.focus();
    prec.disabled = debut; suiv.disabled = fin;
  };
  [prec, suiv].forEach((b) => b.addEventListener('click', () => piste.scrollBy({ left: b.dataset.sens * pas() })));
  let attente;
  piste.addEventListener('scroll', () => { clearTimeout(attente); attente = setTimeout(() => {
    maj(); statut.textContent = `Témoignage ${Math.round(piste.scrollLeft / pas()) + 1} sur ${cartes.length}`;
  }, 150); });
  new ResizeObserver(maj).observe(piste);
}
{
  // Titre : une autre phrase à chaque visite, aussi grosse que l'écran le permet
  const h1 = q('h1'), lignes = qa('h1 .l>span');
  const phrases = [['Ça va', 'jazzer'], ['Montez', 'le son'], ['Ça joue', 'fort'], ['Nés pour', 'jouer'], ['On joue', 'pour vrai'], ['Toute', 'une gang'], ['LC', 'Jazz Pop']];
  // Au hasard, mais jamais la même phrase deux fois de suite (le navigateur retient la dernière)
  let n = -1;
  try { n = Number(localStorage.getItem('phrase') ?? -1); } catch {}
  const choisir = () => {
    const autres = phrases.map((_, i) => i).filter((i) => i !== n);
    n = autres[Math.floor(Math.random() * autres.length)];
    try { localStorage.setItem('phrase', n); } catch {}
    lignes.forEach((l, i) => { l.textContent = phrases[n][i]; });
  };
  const rejouer = (e) => { e.style.animation = 'none'; e.getBoundingClientRect(); e.style.animation = ''; };
  choisir();
  const ajuster = () => {
    h1.style.fontSize = h1.style.minHeight = '';
    h1.style.minHeight = `${h1.offsetHeight}px`; // même hauteur pour toutes les phrases
    const t = parseFloat(getComputedStyle(h1).fontSize), large = Math.max(lignes[0].offsetWidth, lignes[1].offsetWidth + 0.3 * t);
    if (large > h1.clientWidth) h1.style.fontSize = `${t * h1.clientWidth / large}px`;
  };
  const changer = () => { choisir(); ajuster(); lignes.forEach(rejouer); };
  document.addEventListener('cordes', changer);
  // Bouton réservé à la démonstration : refait l'arrivée sur la page. À retirer du vrai site.
  q('.visite').addEventListener('click', () => { changer(); rejouer(q('.trace')); document.dispatchEvent(new Event('visite')); });
  addEventListener('resize', ajuster); document.fonts.ready.then(ajuster); ajuster();
}
{
  // Palmarès : une année à la fois, la plus récente d'abord
  const ans = qa('.annees button'), montrer = (b) => ans.forEach((a) => { a.setAttribute('aria-pressed', a === b); q('#' + a.getAttribute('aria-controls')).hidden = a !== b; });
  ans.forEach((b) => b.addEventListener('click', () => montrer(b)));
  montrer(ans[0]);
}
