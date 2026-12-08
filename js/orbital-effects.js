(() => {
  const host = document.querySelector('#profile, main .hero, .stack-intro');
  if (!host) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const star = (x,y,s) => '<path class="orbital-star" d="M0 -'+s+' Q0 0 '+s+' 0 Q0 0 0 '+s+' Q0 0 -'+s+' 0 Q0 0 0 -'+s+' Z" transform="translate('+x+' '+y+')"/>';
  function constellation(side) {
    const points = side === 'left'
      ? [[32,124],[86,72],[145,106],[178,48],[232,82],[145,106],[196,166]]
      : [[252,345],[302,296],[363,324],[415,275],[450,328],[363,324],[398,395]];
    const path = points.map((p,i)=>(i?'L':'M')+p.join(' ')).join(' ');
    const nodes = points.filter((p,i)=>points.findIndex(q=>q[0]===p[0] && q[1]===p[1])===i)
      .map((p,i)=>'<circle class="constellation-node" cx="'+p[0]+'" cy="'+p[1]+'" r="'+(i%3===0?2.6:1.7)+'"/>').join('');
    return '<g class="constellation-twinkle"><path class="constellation-network" d="'+path+'"/>'+nodes+'</g>';
  }
  function cluster(side) {
    const stars = (side === 'left' ? [[75,56,6],[339,44,4],[410,150,5],[94,392,5],[378,409,6],[450,280,3],[43,257,4]] : [[108,40,5],[387,63,6],[430,311,4],[67,164,4],[198,440,5],[350,388,5],[38,340,3]]).map(p => star(...p)).join('');
    return '<svg class="orbital-cluster '+side+'" viewBox="0 0 480 480" focusable="false" xmlns="http://www.w3.org/2000/svg">'+
      '<circle class="orbital-ring" cx="240" cy="240" r="146"/><circle class="orbital-track" cx="240" cy="240" r="208"/>'+
      '<g class="orbital-spin"><ellipse class="orbital-ring" cx="240" cy="240" rx="205" ry="83" transform="rotate(-35 240 240)"/><circle class="orbital-dot" cx="386" cy="240" r="3.8"/><circle class="orbital-dot" cx="94" cy="240" r="2.6"/></g>'+
      '<g class="orbital-spin reverse"><circle class="orbital-track" cx="240" cy="240" r="176"/><circle class="orbital-dot" cx="240" cy="64" r="4"/></g>'+
      '<g class="orbital-float"><path class="orbital-track" d="M48 92L105 45L170 96M307 390L367 444L430 391"/>'+stars+'</g>'+constellation(side)+'</svg>';
  }
  const layer=document.createElement('div');
  layer.className='orbital-layer';
  layer.setAttribute('aria-hidden','true');
  layer.innerHTML=cluster('left')+cluster('right');
  host.classList.add('orbit-host');
  host.prepend(layer);
  let visible = !('IntersectionObserver' in window);
  const update=()=>host.classList.toggle('orbit-active',visible && !document.hidden && !motion.matches);
  if ('IntersectionObserver' in window) {
    const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;update();});
    observer.observe(host);
  }
  document.addEventListener('visibilitychange',update);
  motion.addEventListener?.('change',update);
  update();
})();
