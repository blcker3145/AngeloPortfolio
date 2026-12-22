/* Bloco do Google: mostra o antes e o depois.
   1. Sua Barbearia aparece por último, sem site.
   2. Ganha site: nota, horário e botões aparecem.
   3. Sobe para o 1º lugar e as concorrentes descem.
   4. O cursor clica em "Site" e o site abre com visitas e agendamentos.
   Decorativo (a tela é aria-hidden). Sem GSAP fica só o "antes". */
(function(){
  if(!window.gsap) return;
  var tela = document.querySelector('.google-tela');
  if(!tela) return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var lista = tela.querySelector('.g-lista');
  var corpo = tela.querySelector('.g-corpo');
  var voce = tela.querySelector('.g-local--voce');
  var selo = voce.querySelector('.g-selo');
  var nota = voce.querySelector('.g-v-nota');
  var hora = voce.querySelector('.g-v-hora');
  var rev = voce.querySelector('.g-v-rev');
  var novos = voce.querySelectorAll('.g-novo');
  var btnSite = voce.querySelector('.g-v-site');
  var pinVoce = tela.querySelector('.g-pin--voce');
  var concorrentes = Array.prototype.slice.call(lista.querySelectorAll('.g-local:not(.g-local--voce)'));

  var antes = { selo: selo.innerHTML, nota: nota.innerHTML, hora: hora.innerHTML, rev: rev.innerHTML };
  var depois = {
    selo: 'Sua empresa, agora em 1º',
    nota: '4,9 <i class="g-est">★★★★★</i> (128) · Barbearia',
    hora: '<em>Aberto</em> · Fecha 20:00',
    rev: '“Vi os preços no site e agendei na hora.”'
  };

  /* cursor e o site que abre por cima da lista */
  var cursor = document.createElement('i');
  cursor.className = 'g-cursor';
  cursor.innerHTML = '<svg viewBox="0 0 16 18" width="18" height="20"><path d="M1 1l13 7.2-5.6 1.4L5.6 15z" fill="#fff" stroke="#17100b" stroke-width="1.4"/></svg>';
  tela.appendChild(cursor);

  var site = document.createElement('div');
  site.className = 'g-site';
  site.innerHTML =
    '<div class="g-site-barra"><i></i><i></i><i></i><span>suabarbearia.com.br</span></div>' +
    '<div class="g-site-corpo">' +
      '<div class="g-site-hero"><small>Sua Barbearia</small><b>Corte + barba no seu horário.</b><span class="g-site-cta">Agendar agora</span></div>' +
      '<div class="g-site-num">' +
        '<div><b class="g-c1">0</b><span>visitas hoje</span></div>' +
        '<div><b class="g-c2">0</b><span>agendamentos</span></div>' +
      '</div>' +
      '<div class="g-site-avisos">' +
        '<p class="g-aviso">Novo agendamento · 15h30</p>' +
        '<p class="g-aviso">Pedido pelo WhatsApp · Corte + barba</p>' +
        '<p class="g-aviso">Novo agendamento · 17h00</p>' +
      '</div>' +
      '<p class="g-site-nota">Simulação</p>' +
    '</div>';
  corpo.appendChild(site);

  var q = gsap.utils.selector(site);
  var atual = null, visivel = false, espera = null;

  function zerar(){
    concorrentes.forEach(function(c){ lista.appendChild(c); });
    lista.appendChild(voce);
    voce.classList.remove('g-local--subiu');
    selo.innerHTML = antes.selo; nota.innerHTML = antes.nota; hora.innerHTML = antes.hora; rev.innerHTML = antes.rev;
    gsap.set(novos, { display: 'none', scale: 0, opacity: 0 });
    gsap.set([voce].concat(concorrentes), { clearProps: 'transform' });
    gsap.set(pinVoce, { opacity: 0, scale: 0 });
    gsap.set(cursor, { opacity: 0, x: 0, y: 0 });
    gsap.set(site, { opacity: 0, y: 24, pointerEvents: 'none' });
    gsap.set(q('.g-aviso'), { opacity: 0, x: 16 });
    q('.g-c1')[0].textContent = '0'; q('.g-c2')[0].textContent = '0';
  }

  /* sobe a sua empresa: mede, muda a ordem e anima da posição antiga */
  function subir(){
    var itens = [voce].concat(concorrentes);
    var antesPos = itens.map(function(el){ return el.getBoundingClientRect().top; });
    lista.insertBefore(voce, lista.firstChild);
    voce.classList.add('g-local--subiu');
    selo.innerHTML = depois.selo;
    itens.forEach(function(el, i){
      var dy = antesPos[i] - el.getBoundingClientRect().top;
      gsap.fromTo(el, { y: dy }, { y: 0, duration: .9, ease: 'power3.inOut' });
    });
    gsap.fromTo(voce, { scale: 1 }, { scale: 1.02, duration: .45, yoyo: true, repeat: 1, ease: 'power1.inOut' });
  }

  /* posição do centro de um elemento dentro da tela, para o cursor */
  function alvo(el){
    var t = tela.getBoundingClientRect(), r = el.getBoundingClientRect();
    return { x: r.left - t.left + r.width / 2, y: r.top - t.top + r.height / 2 };
  }

  function contar(el, fim, dur){
    var o = { v: 0 };
    return gsap.to(o, { v: fim, duration: dur, ease: 'power1.out', onUpdate: function(){ el.textContent = Math.round(o.v); } });
  }

  function ciclo(){
    zerar();
    var tl = gsap.timeline({ onComplete: function(){ espera = gsap.delayedCall(1.2, function(){ if(visivel) ciclo(); else atual = null; }); } });
    atual = tl;

    tl.to({}, { duration: 1.6 })                                   /* o antes, parado */
      .call(function(){ nota.innerHTML = depois.nota; hora.innerHTML = depois.hora; rev.innerHTML = depois.rev; selo.innerHTML = 'Site novo no ar'; })
      .fromTo(voce.querySelectorAll('.g-info span'), { opacity: 0, y: 6 }, { opacity: 1, y: 0, stagger: .12, duration: .35 })
      .set(novos, { display: 'flex' }, '<')
      .to(novos, { scale: 1, opacity: 1, stagger: .12, duration: .35, ease: 'back.out(2)' }, '<')
      .to(pinVoce, { opacity: 1, scale: 1, duration: .4, ease: 'back.out(2.5)' }, '<.2')
      .to({}, { duration: .7 })
      .call(subir)
      .to({}, { duration: 1.4 })
      .set(cursor, { x: function(){ return tela.clientWidth * .55; }, y: function(){ return tela.clientHeight * .85; } })
      .to(cursor, { opacity: 1, duration: .25 })
      .to(cursor, { x: function(){ return alvo(btnSite).x; }, y: function(){ return alvo(btnSite).y; }, duration: .9, ease: 'power2.inOut' })
      .to(btnSite, { scale: .85, duration: .12, yoyo: true, repeat: 1 })
      .to(site, { opacity: 1, y: 0, duration: .5, ease: 'power3.out' })
      .to(cursor, { opacity: 0, duration: .2 }, '<')
      .add(contar(q('.g-c1')[0], 84, 2.2), '<.3')
      .add(contar(q('.g-c2')[0], 12, 2.2), '<')
      .to(q('.g-aviso'), { opacity: 1, x: 0, stagger: .6, duration: .4, ease: 'power2.out' }, '<.3')
      .to({}, { duration: 2.6 })
      .to(site, { opacity: 0, y: 12, duration: .4 })
      .to(voce, { opacity: 0, duration: .3 }, '<')
      .call(zerar)
      .to(voce, { opacity: 1, duration: .3 });
  }

  zerar();
  new IntersectionObserver(function(es){
    es.forEach(function(e){
      visivel = e.isIntersecting;
      if(visivel){
        if(atual) atual.play();
        else ciclo();
        if(espera) espera.resume();
      } else {
        if(atual) atual.pause();
        if(espera) espera.pause();
      }
    });
  }, { threshold: .35 }).observe(tela);
})();
