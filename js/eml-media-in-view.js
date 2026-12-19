(() => {
  const players=[...document.querySelectorAll('#video .eml-demo-player video[data-video],.film-band .film-screen video[data-video]')];
  if(!players.length||!('IntersectionObserver' in window))return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const ratios=new Map(), tried=new WeakSet(), stopped=new WeakSet(), programmatic=new WeakSet();
  let managed=null;
  function stop(){
    if(!managed)return;
    const v=managed;managed=null;
    if(!v.paused){programmatic.add(v);v.pause();}
  }
  function choose(){
    if(document.hidden||reduced.matches||navigator.connection?.saveData){stop();return;}
    if(managed&&(ratios.get(managed)||0)<.15)stop();
    if(managed||players.some(v=>!v.paused))return;
    const v=players.filter(v=>!tried.has(v)&&!stopped.has(v)&&(ratios.get(v)||0)>=.50)
      .sort((a,b)=>ratios.get(b)-ratios.get(a))[0];
    if(!v)return;
    tried.add(v);v.muted=true;v.playsInline=true;managed=v;
    v.play().catch(()=>{if(managed===v)managed=null;});
  }
  players.forEach(v=>{
    v.addEventListener('pause',()=>{
      if(programmatic.delete(v))return;
      if(managed===v){managed=null;stopped.add(v);}
    });
    v.addEventListener('volumechange',()=>{if(managed===v&&!v.muted)managed=null;});
    v.addEventListener('ended',()=>{if(managed===v)managed=null;stopped.add(v);});
  });
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(e=>{ratios.set(e.target,e.intersectionRatio);if(e.intersectionRatio<.10)tried.delete(e.target);});
    choose();
  },{threshold:[0,.1,.15,.5,.75,1]});
  players.forEach(v=>observer.observe(v));
  document.addEventListener('visibilitychange',choose);
  reduced.addEventListener?.('change',choose);
})();
