// Global interactions: menu, carousel, modal, footer year
document.addEventListener('DOMContentLoaded', ()=>{
    // Menu toggle
    document.querySelectorAll('.nav-toggle').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const nav = btn.nextElementSibling;
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        if(nav) nav.style.display = expanded ? '' : 'block';
      });
    });
  
    // Carousel
    const carousel = document.getElementById('homeCarousel');
    if(carousel){
      const slides = carousel.querySelectorAll('.slide');
      let idx = 0;
      const show = i=>{
        slides.forEach(s=>s.classList.remove('active'));
        slides[i].classList.add('active');
      };
      carousel.querySelector('.carousel-prev').addEventListener('click', ()=>{ idx = (idx-1+slides.length)%slides.length; show(idx); });
      carousel.querySelector('.carousel-next').addEventListener('click', ()=>{ idx = (idx+1)%slides.length; show(idx); });
      setInterval(()=>{ idx = (idx+1)%slides.length; show(idx); }, 6000);
    }
  
    // Modal behavior
    function closeModal(modal){
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden','true');
    }
    document.body.addEventListener('click', e=>{
      if(e.target.matches('.modal-close') || e.target.matches('.modal-dismiss')) {
        const modal = e.target.closest('.modal');
        if(modal) closeModal(modal);
      }
      if(e.target.classList.contains('modal')){
        closeModal(e.target);
      }
    });
  
    // Footer year
    const year = new Date().getFullYear();
    document.querySelectorAll('[id^="year"]').forEach(el=>el.textContent = year);
  });
  