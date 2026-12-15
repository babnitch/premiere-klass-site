{
const P=location.pathname;
const cur=/moderne\.html$/.test(P)?'m':/corporate\.html$/.test(P)?'p':'c';
const lightDefault=cur==='p';
const root=document.documentElement;
const n=document.createElement('div');n.className='vsw';n.setAttribute('role','navigation');n.setAttribute('aria-label','Choisir la version du design');
n.innerHTML='<span>Version</span><a id="vsw-c" href="index.html">Classique</a><a id="vsw-m" href="moderne.html">Moderne</a><a id="vsw-p" href="corporate.html">Corporate</a><button id="vsw-t" type="button"></button>';
document.body.appendChild(n);
document.getElementById('vsw-'+cur).setAttribute('aria-current','page');
for(const a of n.querySelectorAll('a'))a.addEventListener('click',e=>{e.preventDefault();location.href=a.getAttribute('href')+location.hash});
const t=document.getElementById('vsw-t');
const sun='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const moon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
const isLight=()=>lightDefault?root.dataset.mode!=='dark':root.dataset.mode==='light';
function set(light){
 if(lightDefault){if(light)delete root.dataset.mode;else root.dataset.mode='dark'}
 else{if(light)root.dataset.mode='light';else delete root.dataset.mode}
}
function paint(){const l=isLight();t.innerHTML=(l?moon:sun)+'<em>'+(l?'Sombre':'Clair')+'</em>';t.setAttribute('aria-label',l?'Passer en mode sombre':'Passer en mode clair')}
t.addEventListener('click',()=>{const l=!isLight();set(l);try{localStorage.setItem('pk-mode',l?'light':'dark')}catch(e){}paint()});
paint();
}
