const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.querySelector('.burger').onclick=()=>document.querySelector('nav ul').classList.toggle('open');
document.querySelectorAll('nav a').forEach(a=>a.onclick=()=>document.querySelector('nav ul').classList.remove('open'));
// counters
const co=new IntersectionObserver(e=>e.forEach(x=>{if(!x.isIntersecting)return;const el=x.target,t=+el.dataset.to,s=el.dataset.suf||'';let n=0;const step=Math.max(1,Math.ceil(t/60));const iv=setInterval(()=>{n=Math.min(t,n+step);el.textContent=n.toLocaleString()+s;if(n>=t)clearInterval(iv)},25);co.unobserve(el)}),{threshold:.5});
document.querySelectorAll('.num').forEach(el=>co.observe(el));
// testimonials
const slides=[...document.querySelectorAll('.slide')],dots=document.querySelector('.dots');let i=0;
slides.forEach((_,k)=>{const b=document.createElement('button');b.setAttribute('aria-label','Testimonial '+(k+1));b.onclick=()=>go(k);dots.appendChild(b)});
function go(k){i=k;slides.forEach((s,j)=>s.classList.toggle('on',j===k));[...dots.children].forEach((d,j)=>d.classList.toggle('on',j===k))}
go(0);setInterval(()=>go((i+1)%slides.length),6000);
document.querySelector('form').onsubmit=e=>{e.preventDefault();e.target.reset();alert('Thanks! We will get back to you shortly.')};
