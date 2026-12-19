/* ============================================================
   anim.js - animation runtime ported from the prototype:
   boot loader (% counter + wipe), hero stagger, scroll reveals,
   count-ups, nav shadow, mobile menu, navigation wipe.
   Requires the inline head snippet on each page:
     document.documentElement.className+=' js'
     (+ 'skipboot' / 'navwipe' via sessionStorage)
   ============================================================ */
(()=>{const q=(s,r=document)=>[...r.querySelectorAll(s)];
const html=document.documentElement,body=document.body;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const loader=document.getElementById('loader'),wipe=document.getElementById('wipe');
const navwipe=html.classList.contains('navwipe');
const skipboot=html.classList.contains('skipboot');
const AE='cubic-bezier(.2,.7,.2,1)';
const playNow=()=>body.classList.add('playing');

/* ---------- hero stagger: rise labels on page entry ---------- */
const addRise=(nodes,base,step)=>nodes.forEach((el,i)=>{el.classList.add('rise');el.style.setProperty('--d',(base+i*step)+'ms')});
addRise(q('.hero .wrap > *, .hero .w > *, .ab2 .w > *'),0,90);
addRise(q('.hero .wrap .grid > *, .hero .w .grid > *, .ab2 .w .grid > *'),180,90);
q('.hero i.guide').forEach((el,i)=>{el.classList.add('grow');el.style.setProperty('--d',(200+i*80)+'ms')});
addRise(q('.hero .lbl'),1100,100);

/* ---------- auto-tag scroll reveals on grid children ---------- */
const RC='.init,.trio,.docs,.g3,.g4,.ev-grid,.roles,.roles2,.feat,.how,.cg,.statrow,.stats,.news-top,.fx-grid,.tape2,.dir,.roll,.partners,.team-scroll';
q(RC).forEach(c=>[...c.children].forEach(el=>el.classList.add('reveal')));
q('.reveal').forEach(el=>{const i=[...el.parentNode.children].indexOf(el);el.style.setProperty('--d',(i*70)+'ms')});

/* ---------- nav shadow on scroll ---------- */
const hd=q('header')[0];
if(hd)addEventListener('scroll',()=>hd.classList.toggle('sc',scrollY>40),{passive:true});

/* ---------- observers: reveals + count-ups ---------- */
const fmt=v=>String(v).padStart(2,'0');
if('IntersectionObserver'in window){
  const rio=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');rio.unobserve(en.target)}}),{threshold:.15});
  q('.reveal').forEach(el=>rio.observe(el));
  const cio=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;cio.unobserve(en.target);const el=en.target,n=+el.dataset.n;
    if(RM){el.textContent=fmt(n);return}
    const t0=performance.now();
    const tick=t=>{const k=Math.min(1,(t-t0)/1200);el.textContent=fmt(Math.round(n*(1-Math.pow(1-k,3))));if(k<1)requestAnimationFrame(tick)};
    requestAnimationFrame(tick)}),{threshold:.6});
  q('[data-n]').forEach(el=>cio.observe(el));
}else{
  q('.reveal').forEach(el=>el.classList.add('in'));
  q('[data-n]').forEach(el=>el.textContent=fmt(+el.dataset.n));
}

/* ---------- mobile menu (prototype slide-down overlay) ---------- */
const burger=q('.burger')[0];
if(burger){
  const v1=body.classList.contains('v1');
  const links=q('header a').filter(a=>a.classList.contains('i')||a.classList.contains('l'));
  const cta=q('header .btn,header .b')[0];
  const m=document.createElement('div');m.id='menu';m.setAttribute('aria-hidden','true');
  const CLOSE='<button class="mclose" aria-label="Close menu"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  if(v1){
    /* Indian Tennis Cricket Federation menu: TC branding, search, numbered links,
       English/मराठी toggle, Register CTA (per redesign - Mobile menu spec) */
    const items=[{t:'Home',h:'/v1/'},...links.map(a=>({t:a.textContent.trim(),h:a.getAttribute('href')||'#'}))];
    const ARROW='<svg class="marw" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    const EXT='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';
    m.innerHTML='<div class="mtop"><span class="mlogo"><span class="mtcm">TC</span><span class="mbrand"><b>Indian Tennis Cricket Federation</b><small>भारतीय टेनिस क्रिकेट फेडरेशन</small></span></span>'+CLOSE+'</div>'+
      '<form class="msearch" role="search" onsubmit="return false"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6"/><path d="m20 20-4-4"/></svg><input type="search" placeholder="Search the site" aria-label="Search the site"></form>'+
      '<nav aria-label="Menu">'+items.map((it,i)=>'<a href="'+it.h+'" style="--d:'+(80+i*70)+'ms"><i class="mnum">'+String(i+1).padStart(2,'0')+'</i><span>'+it.t+'</span>'+ARROW+'</a>').join('')+'</nav>'+
      '<div class="mfoot"><div class="mlang" role="group" aria-label="Language"><button type="button" class="on">English</button><button type="button">मराठी</button></div>'+
      (cta?'<a class="mcta" href="'+(cta.getAttribute('href')||'#')+'"><span>'+cta.textContent.trim()+'</span>'+EXT+'</a>':'')+'</div>';
  }else{
    m.innerHTML='<div class="mtop"><span class="mlogo">HM · Hockey Maharashtra</span>'+CLOSE+'</div>'+
      '<nav aria-label="Menu">'+links.map((a,i)=>'<a href="'+(a.getAttribute('href')||'#')+'" style="--d:'+(80+i*70)+'ms">'+a.textContent.trim()+'</a>').join('')+'</nav>'+
      (cta?'<div class="mfoot"><a class="mcta" href="'+(cta.getAttribute('href')||'#')+'">'+cta.textContent.trim()+'</a></div>':'');
  }
  body.appendChild(m);
  m.querySelector('.mclose').addEventListener('click',()=>body.classList.remove('menu-open'));
  m.addEventListener('click',e=>{if(e.target.closest('a'))body.classList.remove('menu-open')});
  addEventListener('keydown',e=>{if(e.key==='Escape')body.classList.remove('menu-open')});
  const lg=m.querySelector('.mlang');
  if(lg)lg.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;lg.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))});
}

/* ---------- wipe between internal page navigations ---------- */
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');if(!a||e.defaultPrevented)return;
  const h=a.getAttribute('href');if(!h||h.charAt(0)==='#'||a.target==='_blank'||a.hasAttribute('download'))return;
  if(/^(mailto:|tel:)/i.test(h))return;
  if(/^(https?:)/i.test(h)&&new URL(a.href,location.href).origin!==location.origin)return;
  const u=new URL(a.href,location.href);
  if(u.origin!==location.origin)return;
  if(u.pathname===location.pathname&&u.search===location.search)return; /* same page: plain anchor jump */
  if(RM)return;
  try{sessionStorage.setItem('hmNav','1')}catch(err){}
  e.preventDefault();
  if(wipe){wipe.className='in';setTimeout(()=>{location.href=a.href},440)}
  else location.href=a.href;
});

/* ---------- boot: loader -> wipe -> play (prototype timing) ---------- */
if(RM){
  if(loader)loader.remove();
  html.classList.remove('navwipe');
  if(wipe)wipe.className='';
  playNow();
}else{
  html.classList.add('anim-on');
  if(navwipe&&wipe){
    /* arriving via internal navigation: page was covered from first paint */
    if(loader)loader.remove();
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      wipe.classList.add('out');playNow();
      setTimeout(()=>{html.classList.remove('navwipe');wipe.className=''},560);
    }));
  }else if(skipboot||!loader){
    if(loader)loader.remove();
    playNow();
  }else{
    /* first visit this session: % counter, then saffron/pink wipe */
    const pct=document.getElementById('pct');
    const t0=performance.now(),D=1400;
    const step=t=>{const k=Math.min(1,(t-t0)/D);
      if(pct)pct.innerHTML=String(Math.round(100*(1-Math.pow(1-k,2)))).padStart(3,'0')+'<em>%</em>';
      if(k<1)requestAnimationFrame(step)};
    requestAnimationFrame(step);
    setTimeout(()=>{
      if(wipe)wipe.className='in';
      setTimeout(()=>{
        if(loader)loader.remove();
        playNow();
        if(wipe){wipe.className='out';setTimeout(()=>{wipe.className=''},520)}
      },440);
    },D+150);
  }
}
})();
