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
document.querySelector('form').onsubmit=e=>{e.preventDefault();e.target.reset();alert('Thanks! We will get back to you shortly.')};
