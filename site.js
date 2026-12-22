const scene=document.querySelector('.scene');
if(scene && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
 const intro=document.querySelector('.intro');
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('in');observer.unobserve(e.target)}
 }),{threshold:.12});
 document.querySelectorAll('.story .reveal').forEach(el=>observer.observe(el));
 document.querySelector('.story').classList.add('moving');
 let pending=false;
 function phase(){pending=false;scene.style.setProperty('--phase',Math.min(1,Math.max(0,1-intro.getBoundingClientRect().top/innerHeight)))}
 function update(){if(!pending){pending=true;requestAnimationFrame(phase)}}
 addEventListener('scroll',update,{passive:true});addEventListener('resize',update);phase();
}
