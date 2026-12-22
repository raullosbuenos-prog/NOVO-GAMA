const scene=document.querySelector('.scene');
if(scene && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('in');observer.unobserve(e.target)}
 }),{threshold:.12});
 document.querySelectorAll('.story .reveal').forEach(el=>observer.observe(el));
 document.querySelector('.story').classList.add('moving');
}
const menu=document.querySelector('.menu');
if(menu){
 const toggle=menu.querySelector('button'), options=menu.querySelector('#opcoes');
 function openMenu(show){
  options.hidden=!show;
  toggle.setAttribute('aria-expanded',String(show));
 }
 toggle.onclick=()=>openMenu(options.hidden);
 for(const event of ['focusin','click']) document.addEventListener(event,e=>{
  if(!menu.contains(e.target))openMenu(false);
 });
 menu.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!options.hidden){openMenu(false);toggle.focus()}
  if(e.target===toggle&&e.key==='ArrowDown'){e.preventDefault();openMenu(true);options.firstElementChild.focus()}
 });
}
