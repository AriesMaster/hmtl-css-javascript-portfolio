(() => {
  const diagrams = document.querySelectorAll('svg.flow-diagram');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function play(diagram) {
    if (reducedMotion.matches) return;
    diagram.classList.remove('flow-run');
    diagram.getBoundingClientRect();
    diagram.classList.add('flow-run');
  }
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      play(entry.target);
    }
  }, { threshold: 0.2 }) : null;
  for (const diagram of diagrams) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'flow-replay';
    button.textContent = 'Replay data flow';
    button.addEventListener('click', () => play(diagram));
    diagram.after(button);
    if (observer) observer.observe(diagram);
    else play(diagram);
  }
  reducedMotion.addEventListener?.('change', () => {
    if (reducedMotion.matches) diagrams.forEach(diagram => diagram.classList.remove('flow-run'));
  });
})();
