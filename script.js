const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const ul=document.querySelector('nav ul');
const bg=document.querySelector('.burger');bg.setAttribute('aria-expanded','false');bg.onclick=()=>bg.setAttribute('aria-expanded',ul.classList.toggle('open'));
ul.querySelectorAll('a').forEach(a=>a.onclick=()=>{ul.classList.remove('open');bg.setAttribute('aria-expanded','false')});
const co=new IntersectionObserver(e=>e.forEach(x=>{if(!x.isIntersecting)return;const el=x.target,t=+el.dataset.to,s=el.dataset.suf||'';let n=0;const iv=setInterval(()=>{n=Math.min(t,n+Math.max(1,Math.ceil(t/50)));el.textContent=n+s;if(n>=t)clearInterval(iv)},25);co.unobserve(el)}),{threshold:.5});
document.querySelectorAll('.num').forEach(el=>co.observe(el));
// industry tabs rotate testimonials
const slides=[...document.querySelectorAll('.slide')],tabs=[...document.querySelectorAll('.tabs button')];
function show(i){slides.forEach((s,j)=>s.style.display=j===i%slides.length?'block':'none');tabs.forEach((t,j)=>t.classList.toggle('on',j===i))}
tabs.forEach((t,i)=>t.onclick=()=>show(i));show(0);
const fm=document.querySelector('form');if(fm)fm.onsubmit=e=>{e.preventDefault();e.target.reset();alert('Thanks! We will get back to you shortly.')};
// cursor glow + hero parallax (fine pointers, no reduced motion)
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
const g=document.createElement('div');g.className='cursor-glow';g.setAttribute('aria-hidden','true');document.body.appendChild(g);
let tx=0,ty=0,x=0,y=0,run=false;
const loop=()=>{x+=(tx-x)*.18;y+=(ty-y)*.18;g.style.transform=`translate3d(${x}px,${y}px,0)`;if(Math.abs(tx-x)+Math.abs(ty-y)>.5)requestAnimationFrame(loop);else run=false};
const art=document.querySelector('.art');
addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY;g.classList.add('on');if(!run){run=true;requestAnimationFrame(loop)}
if(art){const r=innerWidth/2,h=innerHeight/2;art.style.setProperty('--px',((e.clientX-r)/r*12).toFixed(1)+'px');art.style.setProperty('--py',((e.clientY-h)/h*8).toFixed(1)+'px')}},{passive:true});
document.addEventListener('mouseleave',()=>g.classList.remove('on'));
}
