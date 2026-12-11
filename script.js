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

// live effects over illustrations: breathing glow, rising embers, twinkles
(function(){
if(matchMedia('(prefers-reduced-motion:reduce)').matches||!window.ResizeObserver)return;
const spr=document.createElement('canvas');spr.width=spr.height=32;
(function(){const g=spr.getContext('2d'),r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'rgba(255,240,200,1)');r.addColorStop(.25,'rgba(255,170,70,.85)');r.addColorStop(1,'rgba(255,106,0,0)');g.fillStyle=r;g.fillRect(0,0,32,32)})();
const items=[];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.target._it)e.target._it.vis=e.isIntersecting}),{rootMargin:'80px'});
function mk(img){
  const c=document.createElement('canvas');c.className='fx';c.setAttribute('aria-hidden','true');img.after(c);
  const it={img,c,x:c.getContext('2d'),w:0,h:0,e:[],s:[],vis:false,t0:Math.random()*10,next:0};
  const place=()=>{const w=img.offsetWidth,h=img.offsetHeight;it.w=w;it.h=h;c.width=w;c.height=h;c.style.left=img.offsetLeft+'px';c.style.top=img.offsetTop+'px';c.style.width=w+'px';c.style.height=h+'px'};
  new ResizeObserver(place).observe(img);place();
  img._it=it;io.observe(img);items.push(it);
}
document.querySelectorAll('.art img,.cimg').forEach(mk);
function spawn(it){const w=it.w,h=it.h;it.e.push({x:w*(.2+.6*Math.random()),y:h*(.45+.4*Math.random()),vx:(Math.random()-.5)*10,vy:-(h*(.07+.12*Math.random())),r:(1+Math.random()*1.8)*Math.max(.6,w/600),life:0,max:3+Math.random()*3,ph:Math.random()*6})}
let last=performance.now();
function frame(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;const t=now/1000;
  if(!document.hidden)for(const it of items){
    if(!it.vis||it.w<10||it.h<10)continue;
    const x=it.x,w=it.w,h=it.h;x.clearRect(0,0,w,h);x.globalCompositeOperation='lighter';
    const n=Math.max(8,Math.min(26,w*h/18000));
    while(it.e.length<n)spawn(it);
    // breathing glow
    const a=.10+.09*Math.sin(t*1.5+it.t0);
    const g=x.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,Math.min(w,h)*.42);
    g.addColorStop(0,`rgba(255,150,50,${a})`);g.addColorStop(1,'rgba(255,120,30,0)');
    x.fillStyle=g;x.fillRect(0,0,w,h);
    // embers
    for(let i=it.e.length-1;i>=0;i--){const p=it.e[i];p.life+=dt/p.max;
      if(p.life>=1){it.e.splice(i,1);continue}
      p.x+=(p.vx+Math.sin(t*1.3+p.ph)*8)*dt;p.y+=p.vy*dt;
      x.globalAlpha=Math.sin(Math.PI*p.life)*.9;const s=p.r*6;x.drawImage(spr,p.x-s/2,p.y-s/2,s,s)}
    // twinkles
    if(t>it.next){it.next=t+.5+Math.random()*1.2;it.s.push({x:w*(.25+.5*Math.random()),y:h*(.2+.55*Math.random()),b:t,d:.9+Math.random()*.6,L:(6+Math.random()*8)*Math.max(.6,w/600)})}
    x.lineCap='round';
    for(let i=it.s.length-1;i>=0;i--){const s=it.s[i],k=(t-s.b)/s.d;if(k>=1){it.s.splice(i,1);continue}
      const f=Math.sin(Math.PI*k);x.globalAlpha=f;x.strokeStyle='rgba(255,226,180,1)';x.lineWidth=1.4;const L=s.L*f;
      x.beginPath();x.moveTo(s.x-L,s.y);x.lineTo(s.x+L,s.y);x.moveTo(s.x,s.y-L);x.lineTo(s.x,s.y+L);x.stroke()}
    x.globalAlpha=1;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
