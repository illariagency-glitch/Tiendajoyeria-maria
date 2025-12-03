document.addEventListener('DOMContentLoaded', function(){
  // Animaciones simples: aplicar clase fade-in a secciones visibles
  const sections = document.querySelectorAll('section');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('fade-in'); io.unobserve(e.target); } });
  },{threshold:0.08});
  sections.forEach(s=>io.observe(s));
});
