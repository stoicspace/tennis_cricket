(()=>{const q=(s,r=document)=>[...r.querySelectorAll(s)];
const b=document.body,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
requestAnimationFrame(()=>b.classList.add('ready'));
const bg=q('.burger')[0];bg&&bg.addEventListener('click',()=>{const o=b.classList.toggle('menu-open');bg.setAttribute('aria-expanded',o)});
q('[data-acc]').forEach(btn=>btn.addEventListener('click',()=>{const p=btn.nextElementSibling,o=btn.getAttribute('aria-expanded')==='true';btn.setAttribute('aria-expanded',!o);p.hidden=o;const m=btn.querySelector('.pm');if(m)m.textContent=o?'+':(document.body.classList.contains('t2')?'×':'−')}));
})();
(()=>{const f=document.querySelector('[data-filter]');if(!f)return;f.addEventListener('input',()=>{const v=f.value.trim().toLowerCase();document.querySelectorAll('[data-d]').forEach(a=>a.classList.toggle('hide',!!v&&!a.dataset.d.includes(v)))})})();
(()=>{const c=document.querySelectorAll('[data-cat]');const t=document.querySelectorAll('[data-tab]');t.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();t.forEach(x=>{x.classList.toggle('on',x===a);x.setAttribute('aria-pressed',x===a)});c.forEach(i=>i.classList.toggle('hide',a.dataset.tab!=='all'&&i.dataset.cat!==a.dataset.tab))}));
document.querySelectorAll('.fch button,.chips2 button').forEach(b=>b.addEventListener('click',()=>{b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))}))})();
