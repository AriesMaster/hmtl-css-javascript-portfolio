(() => {
  const diagrams = document.querySelectorAll('svg.flow-diagram');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const states = new Map();
  function update(diagram) {
    const state = states.get(diagram);
    diagram.classList.toggle('flow-run', state.visible && !state.paused && !reducedMotion.matches && !document.hidden);
    state.button.textContent = state.paused ? 'Play data flow' : 'Pause data flow';
  }
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      states.get(entry.target).visible = entry.isIntersecting;
      update(entry.target);
    });
  }, {threshold: 0}) : null;
  diagrams.forEach(diagram => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'flow-replay';
    const state = {button, visible: !observer, paused:false};
    states.set(diagram,state);
    button.addEventListener('click', () => { state.paused = !state.paused; update(diagram); });
    diagram.after(button);
    update(diagram);
    if (observer) observer.observe(diagram);
  });
  reducedMotion.addEventListener?.('change', () => diagrams.forEach(update));
  document.addEventListener('visibilitychange', () => diagrams.forEach(update));
})();
