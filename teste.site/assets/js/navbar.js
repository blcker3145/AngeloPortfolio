/* Navbar compartilhada: menu do celular e vidro liquido fora da home */
(function(){
  document.querySelectorAll('.bt-menu').forEach(function(botao){
    var links = botao.closest('.bt-pill').querySelector('.nav-links');
    function abrir(sim){
      botao.setAttribute('aria-expanded', String(sim));
      links.classList.toggle('is-aberto', sim);
    }
    botao.addEventListener('click', function(){ abrir(botao.getAttribute('aria-expanded') !== 'true'); });
    links.addEventListener('click', function(e){ if(e.target.closest('a')) abrir(false); });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape') abrir(false); });
  });

  /* a home ja liga o vidro pela classe .vidro-liquido; aqui so as internas */
  if(!window.LiquidGlass || document.querySelector('.hero-moldura')) return;
  document.querySelectorAll('.precos-chip').forEach(function(el){
    el.classList.add('vidro-liquido'); el.setAttribute('data-vidro', ''); el.setAttribute('data-lg-dark', '');
  });
  document.querySelectorAll('[data-vidro]').forEach(function(el){
    var r = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 20;
    window.LiquidGlass.createLiquidGlass(el, { radius: r, rim: 1.9, blur: 1, saturate: 1.35, reflectStrength: 4.5, promote: false });
  });
})();
