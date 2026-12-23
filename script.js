// CodeCrafterz portfolio — no dependencies
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu
const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav nav');
if (btn && nav) {
  const closeMenu = () => {
    nav.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Open menu');
  };
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 820) closeMenu(); });
}

// Scroll reveal (progressive enhancement; content is visible without JS)
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.card, .stats li, .section h2').forEach(el => { el.classList.add('reveal'); io.observe(el); });
}

// Project filter / search / show-more
(function(){
  const cards=[...document.querySelectorAll('.projects .project')];
  const search=document.getElementById('project-search');
  const count=document.getElementById('project-count');
  const more=document.getElementById('show-more');
  if(!cards.length||!search) return;
  cards.forEach(c=>{ if(!c.dataset.type) c.dataset.type = c.innerHTML.includes('upwork.com') && !c.querySelector('img[src*="projects/"]') ? 'upwork' : 'website'; });
  let filter='all', limit=24;
  function render(){
    const q=search.value.trim().toLowerCase(); let shown=0, matched=0;
    cards.forEach(c=>{
      const ok=(filter==='all'||c.dataset.type===filter)&&(!q||c.textContent.toLowerCase().includes(q));
      if(ok) matched++;
      const vis=ok&&shown<limit; if(vis) shown++;
      c.hidden=!vis; if(vis) c.classList.add('visible');
    });
    count.textContent=`Showing ${shown} of ${matched} projects`;
    more.style.display = matched>limit ? '' : 'none';
  }
  search.addEventListener('input',()=>{limit=24;render();});
  document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{
    document.querySelectorAll('[data-filter]').forEach(x=>x.classList.remove('active'));
    b.classList.add('active'); filter=b.dataset.filter; limit=24; render();
  }));
  more.addEventListener('click',()=>{limit+=24;render();});
  render();
})();
