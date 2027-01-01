const vues = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vu'); vues.unobserve(e.target); } }), { threshold: 0.3 });
document.querySelectorAll('.ligne,.pochette').forEach((e) => vues.observe(e));
