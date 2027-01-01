{
  // Cordes : elles vibrent quand le pointeur les croise, et sonnent si la personne le demande
  const toile = q('.hero canvas'), hero = q('.hero'), c = toile.getContext('2d'), son = q('.son');
  let cordes = [], L = 0, H = 0, image = 0, avant = null, audio = null;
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
    if (calme.matches) return;
    k.a = Math.min(30, 9 + force); k.t = performance.now();
    if (!image) image = requestAnimationFrame(dessiner);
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
  son.addEventListener('click', () => {
    if (audio) { audio.close(); audio = null; } else { audio = new AudioContext(); gratter(); }
    son.setAttribute('aria-pressed', !!audio); son.textContent = audio ? 'Couper le son' : 'Jouer des cordes';
  });
  new ResizeObserver(mesurer).observe(hero);
  mesurer(); setTimeout(gratter, 700);
}
