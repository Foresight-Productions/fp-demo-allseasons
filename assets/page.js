// menu, bottom bar, form
(()=>{if(location.hash.length>1){const g=()=>{const e=document.getElementById(location.hash.slice(1));if(e)e.scrollIntoView({behavior:'instant'})};let done=false;['wheel','touchstart','keydown'].forEach(k=>addEventListener(k,()=>done=true,{once:true,passive:true}));addEventListener('load',()=>{g();setTimeout(()=>done||g(),500)})}
const t=document.querySelector('.nav-toggle'),l=document.querySelector('.nav-links'),set=o=>{l.classList.toggle('open',o);t.setAttribute('aria-expanded',o);t.setAttribute('aria-label',o?'Close the menu':'Open the menu');document.body.style.overflow=o?'hidden':''};
t.addEventListener('click',()=>set(!l.classList.contains('open')));l.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&l.classList.contains('open')){set(false);t.focus()}});matchMedia('(min-width:769px)').addEventListener('change',()=>set(false));
const bar=document.getElementById('bar'),est=document.getElementById('estimate');
if(bar&&est){const f=()=>{const r=est.getBoundingClientRect(),n=est.querySelector('.end').getBoundingClientRect();bar.classList.toggle('off',scrollY<innerHeight*.3||(n.top<innerHeight*.8&&r.bottom>innerHeight*.35))};addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()}
const form=document.getElementById('form');if(form)form.addEventListener('submit',e=>{e.preventDefault();const s=document.querySelector('#kit [name=side]:checked');document.getElementById('note').textContent='This is a preview, so the form is not connected yet. Call '+(s&&s.value==='Ellensburg'?'(509) 968-9310.':'(509) 469-4868.')})
})();
