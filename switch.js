{
const cur=/moderne\.html$/.test(location.pathname)?'m':'c';
const n=document.createElement('div');n.className='vsw';n.setAttribute('role','navigation');n.setAttribute('aria-label','Choisir la version du design');
n.innerHTML='<span>Version</span><a id="vsw-c" href="index.html">Classique</a><a id="vsw-m" href="moderne.html">Moderne</a>';
document.body.appendChild(n);
document.getElementById(cur==='m'?'vsw-m':'vsw-c').setAttribute('aria-current','page');
for(const a of n.querySelectorAll('a'))a.addEventListener('click',e=>{e.preventDefault();location.href=a.getAttribute('href')+location.hash});
}
