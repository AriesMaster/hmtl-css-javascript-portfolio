(() => {
  'use strict';
  const hero = document.querySelector('.hero');
  if (!hero || !hero.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  try { if (sessionStorage.getItem('engineering-intro-played')) return; } catch {}
  const targets = [...hero.querySelectorAll('.eyebrow, h1, .hero-description, .actions')];
  if (!targets.length) return;
  const layer = document.createElement('div');
  layer.className = 'agent-layer';
  layer.setAttribute('aria-hidden', 'true');
  const agents = ['Architect', 'Developer', 'Reviewer'].map((name, i) => {
    const cursor = document.createElement('div');
    cursor.className = 'agent-cursor agent-' + i;
    cursor.innerHTML = '<svg viewBox="0 0 24 26" width="24" height="26" focusable="false"><path d="M2 2L21 14L12 15L8 24Z" fill="currentColor" stroke="white" stroke-width="1.5"/></svg><span>' + name + '</span>';
    layer.append(cursor);
    return cursor;
  });
  hero.append(layer);
  const animations = [];
  let finished = false;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const finish = () => {
    if (finished) return;
    finished = true;
    animations.forEach(a => a.cancel());
    layer.remove();
    hero.removeEventListener('focusin', finish);
    hero.removeEventListener('pointerdown', finish);
    window.removeEventListener('scroll', finish);
    window.removeEventListener('resize', finish);
    motion.removeEventListener('change', finish);
  };
  try {
    const bounds = hero.getBoundingClientRect();
    const point = (el, offset = 0) => {
      const r = el.getBoundingClientRect();
      return { x: Math.max(8, Math.min(bounds.width - 115, r.left - bounds.left + Math.min(r.width * .55, 220) + offset)), y: Math.max(8, r.top - bounds.top + Math.min(r.height * .5, 25)) };
    };
    const pos = (p, opacity, offset) => ({transform: 'translate(' + p.x + 'px,' + p.y + 'px)', opacity, offset});
    const paths = [[0,1],[2,3],[1,4]];
    agents.forEach((cursor,i) => {
      const [a,b] = paths[i];
      const start = {x: Math.max(8, bounds.width * (.15 + i * .28) - 35), y: 8};
      animations.push(cursor.animate([pos(start,0,0),pos(start,1,.08),pos(point(targets[a],i*22),1,.32),pos(point(targets[b],i*22),1,.72),pos(point(targets[b],i*22),0,1)],{duration: 2800,delay:i*120,fill:'both',easing:'ease-in-out'}));
    });
    targets.forEach((el,i) => {
      animations.push(el.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:450,delay:250+i*410,fill:'both',easing:'ease-out'}));
    });
    hero.addEventListener('focusin',finish);
    hero.addEventListener('pointerdown',finish);
    window.addEventListener('scroll',finish,{passive:true});
    window.addEventListener('resize',finish);
    motion.addEventListener('change',finish);
    try { sessionStorage.setItem('engineering-intro-played','1'); } catch {}
    setTimeout(finish, 3200);
  } catch { finish(); }
})();