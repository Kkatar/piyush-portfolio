/* ============================================================
   PIYUSH DIVASE — Portfolio interactions
   ============================================================ */
'use strict';

/* ---------- Live clock (Kolhapur / IST) ---------- */
(function initClock(){
  const el = document.querySelector('[data-clock]');
  if(!el) return;
  const fmt = new Intl.DateTimeFormat('en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false,timeZone:'Asia/Kolkata'});
  const tick = () => { el.textContent = fmt.format(new Date()) + ' IST'; };
  tick(); setInterval(tick,1000);
})();

/* ---------- Mobile / overlay menu ---------- */
(function initMenu(){
  const panel = document.querySelector('[data-mmenu]');
  const openers = document.querySelectorAll('[data-menu-open]');
  const closers = document.querySelectorAll('[data-menu-close]');
  if(!panel) return;
  const open = () => { panel.classList.add('is-open'); document.body.style.overflow='hidden'; };
  const close = () => { panel.classList.remove('is-open'); document.body.style.overflow=''; };
  openers.forEach(b=>b.addEventListener('click',open));
  closers.forEach(b=>b.addEventListener('click',close));
  panel.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') close(); });
})();

/* ---------- Reveal on scroll ---------- */
(function initReveal(){
  const els = document.querySelectorAll('[data-reveal]');
  if(!('IntersectionObserver' in window)) { els.forEach(e=>e.classList.add('is-visible')); return; }
  const io = new IntersectionObserver(entries=>{
    entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('is-visible'); io.unobserve(en.target);} });
  },{threshold:.12,rootMargin:'0px 0px -8% 0px'});
  els.forEach(e=>io.observe(e));
})();

/* ---------- SCROLL MORPH — the signature section ---------- */
(function initMorph(){
  const section = document.querySelector('[data-morph]');
  if(!section) return;
  const words  = [...section.querySelectorAll('[data-morph-word]')];
  const frames = [...section.querySelectorAll('[data-morph-frame]')];
  const caption= section.querySelector('[data-morph-caption]');
  const indexEl= section.querySelector('[data-morph-index]');
  const bar    = section.querySelector('[data-morph-bar]');
  const dots   = [...section.querySelectorAll('[data-morph-dot]')];
  const N = words.length;
  if(!N) return;
  let current = -1, ticking = false;

  const captions = (words.map(w=>w.dataset.caption));

  function setIndex(i){
    i = Math.max(0, Math.min(N-1, i));
    if(i === current) return;
    current = i;
    words.forEach((w,k)=>w.classList.toggle('is-active',k===i));
    frames.forEach((f,k)=>f.classList.toggle('is-active',k===i));
    dots.forEach((d,k)=>d.classList.toggle('is-active',k===i));
    if(caption && captions[i]) caption.innerHTML = captions[i];
    if(indexEl) indexEl.innerHTML = String(i+1).padStart(2,'0') + ' <small>/ ' + String(N).padStart(2,'0') + '</small>';
    if(bar) bar.style.width = (((i+1)/N)*100).toFixed(1) + '%';
  }

  function onScroll(){
    if(ticking) return;
    ticking = true;
    requestAnimationFrame(()=>{
      ticking = false;
      const rect = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      const progress = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      setIndex(Math.floor(progress * N));
    });
  }

  /* dots jump to a segment */
  dots.forEach((d,i)=>d.addEventListener('click',()=>{
    const total = section.offsetHeight - window.innerHeight;
    const target = section.offsetTop + (i/N) * total + 2;
    window.scrollTo({top:target, behavior:'smooth'});
  }));

  window.addEventListener('scroll', onScroll, {passive:true});
  window.addEventListener('resize', onScroll);
  onScroll();
})();

/* ---------- 3D RING CAROUSEL ---------- */
(function initRing(){
  const scene = document.querySelector('[data-ring-scene]');
  if(!scene) return;
  const ring  = scene.querySelector('[data-ring]');
  const cards = [...ring.querySelectorAll('.ring__card')];
  const N = cards.length;
  if(!N) return;
  const step = 360 / N;
  const radius = () => Math.round((ring.offsetWidth / 2) / Math.tan((Math.PI / N)) + 40);
  let angle = 0, target = 0, raf = null, dragging = false, lastX = 0, autoTimer = null;

  function layout(){
    const r = radius();
    cards.forEach((c,i)=>{ c.style.transform = `rotateY(${i*step}deg) translateZ(${r}px)`; });
  }
  function render(){
    angle += (target - angle) * 0.08;
    if(Math.abs(target - angle) < .02) angle = target;
    ring.style.transform = `rotateY(${angle}deg)`;
    raf = requestAnimationFrame(render);
  }
  function snap(){ target = Math.round(target / step) * step; }
  function nudge(dir){ target += dir * step; snap(); resetAuto(); }
  function resetAuto(){
    if(autoTimer) clearInterval(autoTimer);
    autoTimer = setInterval(()=>{ target -= step; snap(); }, 4200);
  }

  document.querySelectorAll('[data-ring-prev]').forEach(b=>b.addEventListener('click',()=>nudge(1)));
  document.querySelectorAll('[data-ring-next]').forEach(b=>b.addEventListener('click',()=>nudge(-1)));

  const down = x => { dragging = true; lastX = x; scene.style.cursor='grabbing'; };
  const move = x => { if(!dragging) return; const dx = x - lastX; lastX = x; target += dx * .45; };
  const up   = () => { if(!dragging) return; dragging = false; scene.style.cursor='grab'; snap(); resetAuto(); };
  scene.addEventListener('mousedown',e=>down(e.clientX));
  window.addEventListener('mousemove',e=>move(e.clientX));
  window.addEventListener('mouseup',up);
  scene.addEventListener('touchstart',e=>down(e.touches[0].clientX),{passive:true});
  scene.addEventListener('touchmove',e=>move(e.touches[0].clientX),{passive:true});
  scene.addEventListener('touchend',up);
  scene.style.cursor='grab';

  window.addEventListener('resize',layout);
  layout(); render(); resetAuto();
})();

/* ---------- GALLERY: filters + lightbox ---------- */
(function initGallery(){
  const grid = document.querySelector('[data-gallery]');
  if(!grid) return;

  /* filter chips */
  const chips = document.querySelectorAll('[data-filter]');
  const sections = document.querySelectorAll('[data-gsection]');
  chips.forEach(chip=>chip.addEventListener('click',()=>{
    chips.forEach(c=>c.classList.toggle('is-active',c===chip));
    const want = chip.dataset.filter;
    sections.forEach(s=>s.classList.toggle('is-hidden', want!=='all' && s.dataset.gsection!==want));
  }));

  /* lightbox */
  const items = [...document.querySelectorAll('.gitem')];
  const box = document.querySelector('[data-lightbox]');
  if(!box) return;
  const img = box.querySelector('[data-lightbox-img]');
  const cap = box.querySelector('[data-lightbox-cap]');
  const count = box.querySelector('[data-lightbox-count]');
  let idx = 0, visible = [];

  const pool = () => items.filter(it=>it.offsetParent !== null);
  function show(i){
    visible = pool();
    if(!visible.length) return;
    idx = (i + visible.length) % visible.length;
    const el = visible[idx].querySelector('img');
    img.src = el.currentSrc || el.src;
    img.alt = el.alt || '';
    cap.textContent = visible[idx].querySelector('figcaption')?.textContent || el.alt || '';
    count.textContent = String(idx+1).padStart(2,'0') + ' / ' + String(visible.length).padStart(2,'0');
  }
  const open = i => { show(i); box.classList.add('is-open'); document.body.style.overflow='hidden'; };
  const close = () => { box.classList.remove('is-open'); document.body.style.overflow=''; };

  items.forEach(it=>it.addEventListener('click',()=>{ const v = pool(); open(v.indexOf(it)); }));
  box.querySelector('[data-lightbox-close]').addEventListener('click',close);
  box.querySelector('[data-lightbox-prev]').addEventListener('click',()=>show(idx-1));
  box.querySelector('[data-lightbox-next]').addEventListener('click',()=>show(idx+1));
  box.addEventListener('click',e=>{ if(e.target===box) close(); });
  document.addEventListener('keydown',e=>{
    if(!box.classList.contains('is-open')) return;
    if(e.key==='Escape') close();
    if(e.key==='ArrowLeft') show(idx-1);
    if(e.key==='ArrowRight') show(idx+1);
  });
})();


/* ---------- CONTACT FORM (formsubmit ajax) ---------- */
(function initForm(){
  const form = document.querySelector('[data-contact-form]');
  if(!form) return;
  const card = form.closest('.form-card');
  form.addEventListener('submit', async e=>{
    e.preventDefault();
    if(!form.checkValidity()){ form.reportValidity(); return; }
    const btn = form.querySelector('[type="submit"]');
    const label = btn.querySelector('.button_label') || btn;
    const original = label.textContent;
    label.textContent = 'Sending…'; btn.disabled = true;
    try{
      const res = await fetch('https://formsubmit.co/ajax/piyushdivase0@gmail.com',{
        method:'POST',
        headers:{'Accept':'application/json','Content-Type':'application/json'},
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries()))
      });
      if(!res.ok) throw new Error('submit failed');
      card.classList.add('is-sent');
    }catch(err){
      label.textContent = 'Could not send — try email';
      btn.disabled = false;
      setTimeout(()=>{ label.textContent = original; }, 2600);
    }
  });
})();

/* ---------- Back to top ---------- */
document.querySelectorAll('[data-top]').forEach(b=>b.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'})));

/* ---------- Footer year ---------- */
document.querySelectorAll('[data-year]').forEach(el=>{ el.textContent = new Date().getFullYear(); });
