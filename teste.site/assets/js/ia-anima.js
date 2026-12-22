/* Objeção da IA: alguém pede o site para a IA, sai uma página genérica com
   três problemas, o cursor do Angelo revisa um a um e a página fica com cara
   própria. Decorativo (aria-hidden). Sem GSAP fica a página cinza parada. */
(function(){
  if(!window.gsap) return;
  var tela = document.querySelector('.ia-tela');
  if(!tela) return;
  var q = gsap.utils.selector(tela);
  var digita = q('.ia-digita')[0];
  var frase = 'faz um site para a minha barbearia';
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){ digita.textContent = frase; return; }

  var cursor = q('.ia-cursor')[0];
  var alertas = q('.ia-alerta');

  function alvo(el){
    var t = tela.getBoundingClientRect(), r = el.getBoundingClientRect();
    return { x: r.left - t.left + r.width * .5, y: r.top - t.top + r.height * .5 };
  }

  var tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1.4,
    onRepeat: function(){ tela.classList.remove('curado'); } });

  var t = { n: 0 };
  tl.set(tela, { className: 'ia-tela' })
    .set(q('.ia-pagina > *'), { opacity: 0, y: 10 })
    .set(alertas, { opacity: 0, scale: .6 })
    .set(q('.ia-ok'), { opacity: 0, y: 8 })
    .set(cursor, { opacity: 0, x: function(){ return tela.clientWidth * .5; }, y: function(){ return tela.clientHeight * .95; } })
    .set(t, { n: 0 })
    .to(t, { n: frase.length, duration: 1.6, ease: 'none', onUpdate: function(){ digita.textContent = frase.slice(0, Math.round(t.n)); } })
    .to(q('.ia-pagina > *'), { opacity: 1, y: 0, stagger: .12, duration: .35, ease: 'power2.out' }, '+=.3')
    .to(alertas, { opacity: 1, scale: 1, stagger: .45, duration: .35, ease: 'back.out(2.5)' }, '+=.5')
    .to({}, { duration: .8 })
    .to(cursor, { opacity: 1, duration: .2 });

  alertas.forEach(function(a){
    tl.to(cursor, { x: function(){ return alvo(a).x; }, y: function(){ return alvo(a).y; }, duration: .7, ease: 'power2.inOut' })
      .to(a, { scale: .9, duration: .1, yoyo: true, repeat: 1 })
      .to(a, { opacity: 0, scale: .6, duration: .25 });
  });

  tl.to(cursor, { opacity: 0, duration: .2 })
    .add(function(){ tela.classList.add('curado'); })
    .fromTo(q('.ia-pagina'), { scale: .97 }, { scale: 1, duration: .5, ease: 'back.out(2)' })
    .to(q('.ia-ok'), { opacity: 1, y: 0, duration: .35, ease: 'power2.out' }, '<.2')
    .to({}, { duration: 2.6 });

  new IntersectionObserver(function(es){
    es.forEach(function(e){ e.isIntersecting ? tl.play() : tl.pause(); });
  }, { threshold: .35 }).observe(tela);
})();
