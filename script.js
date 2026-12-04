const b=document.querySelector('.burger'),u=document.querySelector('nav ul');
b.onclick=()=>{b.classList.toggle('x');u.classList.toggle('open');b.setAttribute('aria-expanded',u.classList.contains('open'))};
u.querySelectorAll('a').forEach(a=>a.onclick=()=>{u.classList.remove('open');b.classList.remove('x')});
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
const fb=document.querySelectorAll('.filters button'),fs=document.querySelectorAll('.gal figure');
fb.forEach(x=>x.onclick=()=>{fb.forEach(y=>y.classList.remove('on'));x.classList.add('on');const c=x.dataset.f;fs.forEach(f=>f.classList.toggle('hide',c!=='all'&&!f.dataset.c.split(' ').includes(c)))});
const lb=document.querySelector('.lb');
if(lb){fs.forEach(f=>f.onclick=()=>{lb.querySelector('img').src=f.querySelector('img').src;lb.classList.add('on')});lb.onclick=()=>lb.classList.remove('on');document.onkeydown=e=>e.key==='Escape'&&lb.classList.remove('on')}
const cf=document.getElementById('cf');
if(cf)cf.onsubmit=e=>{e.preventDefault();const n=cf.n.value.trim(),m=cf.m.value.trim(),t=cf.t.value.trim();
window.open('https://wa.me/918885134153?text='+encodeURIComponent(`Hello JHA's Wellness Center,\nName: ${n}\nMobile: ${m}\n${t}`),'_blank')};
