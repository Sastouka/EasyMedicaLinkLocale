(()=>{'use strict';
const k='eml-site-mode', root=document.documentElement;
const labels={fr:['Jour','Nuit','Passer en mode nuit','Passer en mode jour'],en:['Day','Night','Switch to night mode','Switch to day mode'],es:['Día','Noche','Cambiar al modo nocturno','Cambiar al modo diurno']};
const lang=root.lang.slice(0,2), l=labels[lang]||labels.fr;
let mode='day'; try{if(localStorage.getItem(k)==='night')mode='night'}catch{}
root.dataset.emlMode=mode;
const sun='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/></svg>';
const moon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 13.4A9 9 0 1 1 10.6 3a7.2 7.2 0 0 0 10.4 10.4Z"/></svg>';
document.addEventListener('DOMContentLoaded',()=>{
 const slot=document.querySelector('body > .eml-language-links, .nacre-guide .head')||document.querySelector('header .nav, header');
 if(!slot)return;
 const b=document.createElement('button'); b.className='eml-mode-button';b.type='button';slot.append(b);
 const apply=()=>{
  root.dataset.emlMode=mode; const night=mode==='night';b.innerHTML=(night?moon:sun)+'<span>'+l[night?1:0]+'</span>';
  b.setAttribute('aria-label',l[night?3:2]);b.setAttribute('aria-pressed',String(night));
  const hero=document.querySelector('.cab-hero-shot');
  if(hero){const pick=x=>x.replace(/-(dark|light)-/,night?'-dark-':'-light-');
  for(const [node,attr] of [[hero,'href'],[hero,'data-cab-src'],[hero.querySelector('img'),'src'],[hero.querySelector('source'),'srcset']]){
   if(node?.hasAttribute(attr)){const prev=node.getAttribute(attr), next=pick(prev);if(next!==prev)node.setAttribute(attr,next)}
  }}
 };b.addEventListener('click',()=>{mode=mode==='night'?'day':'night';try{localStorage.setItem(k,mode)}catch{}apply()});apply();
});
})();
