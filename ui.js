const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const dialog=q('dialog')
function show(html){q('#inside').innerHTML=html;if(!dialog.open)dialog.showModal()}
q('#close').onclick=()=>dialog.close()
let stop=false
q('.pause').onclick=e=>{
 stop=document.documentElement.classList.toggle('stopped')
 if(stop)document.getAnimations().forEach(x=>x.cancel())
 e.currentTarget.textContent=stop?'▶':'Ⅱ'
 e.currentTarget.setAttribute('aria-label',stop?'Включить анимацию':'Остановить анимацию')
}
function enter(el){if(!stop)el.animate([{opacity:.15,translate:'0 18px'},{opacity:1,translate:'0 0'}],{duration:480,easing:'ease-out'})}
const observer=new IntersectionObserver(items=>items.forEach(e=>{if(e.isIntersecting){enter(e.target);observer.unobserve(e.target)}}))
all('section h2').forEach(el=>observer.observe(el))
function tabs(selector,fn){const buttons=all(selector+' button');buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach((a,j)=>a.setAttribute('aria-pressed',j===i));fn(i)})}
const money=n=>n.toLocaleString('ru-RU')+' ₽'
