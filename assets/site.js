
document.documentElement.classList.add('js');
const root = document.documentElement;
const storedTheme = localStorage.getItem('theme');
if(storedTheme){ root.setAttribute('data-theme', storedTheme); }
const toggle = document.querySelector('[data-theme-toggle]');
if(toggle){
  const syncLabel = ()=> toggle.setAttribute('aria-label', root.getAttribute('data-theme')==='dark' ? 'Switch to light mode' : 'Switch to dark mode');
  syncLabel();
  toggle.addEventListener('click', ()=>{
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    if(next==='light') root.removeAttribute('data-theme'); else root.setAttribute('data-theme','dark');
    localStorage.setItem('theme', next==='light' ? '' : next);
    syncLabel();
  });
}
const menuBtn = document.querySelector('[data-menu-toggle]');
const navLinks = document.querySelector('.navlinks');
if(menuBtn && navLinks){
  menuBtn.addEventListener('click', ()=>{
    const open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
}
const io = new IntersectionObserver(entries=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
},{threshold:.14});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

document.querySelectorAll('[data-search-target]').forEach(section=>{
  const input = section.querySelector('[data-search]');
  const filters = section.querySelectorAll('[data-filter]');
  const items = section.querySelectorAll('[data-paper]');
  let activeFilter = 'all';
  const update = ()=>{
    const q = (input?.value || '').toLowerCase().trim();
    items.forEach(item=>{
      const text = item.textContent.toLowerCase();
      const cat = item.getAttribute('data-category') || '';
      const matchText = !q || text.includes(q);
      const matchFilter = activeFilter==='all' || cat===activeFilter;
      item.hidden = !(matchText && matchFilter);
    });
  };
  input?.addEventListener('input', update);
  filters.forEach(btn=> btn.addEventListener('click', ()=>{
    filters.forEach(b=> b.setAttribute('aria-pressed','false'));
    btn.setAttribute('aria-pressed','true');
    activeFilter = btn.getAttribute('data-filter');
    update();
  }));
});

document.querySelectorAll('[data-copy-bib]').forEach(btn=>{
  btn.addEventListener('click', async ()=>{
    const pre = document.querySelector(btn.getAttribute('data-copy-bib'));
    if(!pre) return;
    try{
      await navigator.clipboard.writeText(pre.innerText);
      const old = btn.textContent;
      btn.textContent = 'Copied';
      setTimeout(()=> btn.textContent = old, 1500);
    }catch(e){}
  });
});

window.addEventListener('scroll', ()=>{
  const hero = document.querySelector('[data-parallax]');
  if(!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const y = window.scrollY;
  hero.style.transform = `translateY(${y * 0.08}px)`;
}, {passive:true});
