// Aperçu vidéo : lecture auto sans son, uniquement si la connexion le permet
{
const v=document.getElementById('pkt');
if(v){
 const c=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
 const slow=c&&(c.saveData||/(^|slow-)2g|3g/.test(c.effectiveType||''));
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const btn=document.getElementById('pktb');
 let loaded=false;
 const load=()=>{if(!loaded){v.src=v.dataset.src;loaded=true}};
 const play=()=>{load();v.play().then(()=>{btn.hidden=true}).catch(()=>{btn.hidden=false})};
 btn.addEventListener('click',()=>{play()});
 if(slow||calm){btn.hidden=false}
 else if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>{for(const e of es){if(e.isIntersecting)play();else if(loaded)v.pause()}},{threshold:.35});
  io.observe(v);
 } else play();
 // Le bouton du haut de page descend jusqu'à l'aperçu et le lance
 const top=document.getElementById('vbtn');
 if(top)top.addEventListener('click',()=>{document.getElementById('video').scrollIntoView({behavior:calm?'auto':'smooth',block:'center'});play()});
}
}
