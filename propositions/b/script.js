{
  // Les instruments se penchent légèrement vers le pointeur
  const zone = q('.panneaux'), dessins = qa('.panneaux svg');
  if (!calme.matches) zone.addEventListener('pointermove', (e) => {
    const r = zone.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    dessins.forEach((d, i) => { d.style.transform = `translate(${x * (14 + i * 6)}px, ${y * (26 - i * 3)}px)`; });
  });
}
