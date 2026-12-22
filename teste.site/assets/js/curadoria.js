/* Método de execução: cada cartão ganha uma mini tela, com cursor, que faz
   na prática o que o texto promete. Decorativo (aria-hidden). Sem GSAP a
   seção continua só com o texto. */
(function(){
  if(!window.gsap) return;
  var cartoes = document.querySelectorAll('.curadoria-section .cur-item');
  if(!cartoes.length) return;
  var parado = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CURSOR = '<svg class="pt" viewBox="0 0 16 18"><path d="M1 1l13 7.2-5.6 1.4L5.6 15z" fill="#17100b" stroke="#fff" stroke-width="1.4"/></svg>';
  var SEL = '<i class="sel"><i></i><i></i><i></i><i></i></i>';

  /* peça: classe, x, y, largura, altura, texto */
  function p(c, x, y, w, h, t){
    return '<span class="pc ' + c + '" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px">' + (t || '') + '</span>';
  }

  var cenas = [
    /* 1. o que aparece primeiro */
    { html: p('titulo', 20, 18, 130, 22, 'Corte + barba') + p('preco', 20, 72, 90, 18, 'só hoje') + p('botao', 20, 120, 92, 26, 'Agendar')
          + p('n n1', 226, 18, 22, 22, '1') + p('n n2', 226, 70, 22, 22, '2') + p('n n3', 226, 122, 22, 22, '3')
          + p('caixa', 14, 12, 142, 34, SEL),
      anima: function(q, tl){
        tl.set(q('.titulo'), {scale:.7, transformOrigin:'0 0'}).set(q('.caixa'), {scale:.7, transformOrigin:'0 0', opacity:0})
          .fromTo(q('.pt'), {x:230, y:150}, {x:104, y:36, duration:.9})
          .to(q('.caixa'), {opacity:1, duration:.15})
          .to([q('.titulo'), q('.caixa')], {scale:1.35, duration:.8})
          .to(q('.pt'), {x:200, y:62, duration:.8}, '<')
          .fromTo(q('.n'), {scale:0}, {scale:1, stagger:.3, duration:.35, ease:'back.out(2)'});
      } },
    /* 2. cada coisa no seu lugar */
    { html: p('regua', 130, 6, 1, 158) + p('a bloco', 24, 18, 106, 40) + p('b bloco', 24, 68, 106, 40) + p('c bloco', 24, 118, 106, 40)
          + p('m m1', 142, 58, 34, 10, '10') + p('m m2', 142, 108, 34, 10, '10'),
      anima: function(q, tl){
        tl.set(q('.a'), {x:26}).set(q('.b'), {x:74, y:8}).set(q('.c'), {x:10, y:-6}).set([q('.m'), q('.regua')], {opacity:0})
          .fromTo(q('.pt'), {x:230, y:140}, {x:150, y:40, duration:.7})
          .to(q('.regua'), {opacity:1, duration:.3})
          .to([q('.a'), q('.pt')], {x:'-=26', duration:.6})
          .to(q('.pt'), {x:172, y:96, duration:.4})
          .to(q('.b'), {x:0, y:0, duration:.6}).to(q('.pt'), {x:98, y:88, duration:.6}, '<')
          .to(q('.pt'), {x:84, y:134, duration:.4})
          .to(q('.c'), {x:0, y:0, duration:.5}).to(q('.pt'), {x:74, y:140, duration:.5}, '<')
          .to(q('.m'), {opacity:1, stagger:.2, duration:.3});
      } },
    /* 3. sua marca reconhecida */
    { html: [16, 98, 180].map(function(x){ return p('post', x, 16, 66, 92, '<b></b><i></i><i></i>'); }).join('')
          + p('cor c1', 92, 130, 22, 22) + p('cor c2', 120, 130, 22, 22) + p('cor c3', 148, 130, 22, 22),
      anima: function(q, tl){
        var post = q('.post');
        tl.set(post[0], {backgroundColor:'#2f6fed', rotation:-6}).set(post[1], {backgroundColor:'#1f9d63', rotation:4}).set(post[2], {backgroundColor:'#8b3fd1', rotation:-3})
          .set(q('.c1'), {scale:1})
          .fromTo(q('.pt'), {x:236, y:80}, {x:102, y:140, duration:.9})
          .to(q('.c1'), {scale:.75, duration:.12, yoyo:true, repeat:1})
          .to(post, {backgroundColor:'#c51600', rotation:0, stagger:.25, duration:.5})
          .to(q('.pt'), {x:190, y:150, duration:.6}, '<');
      } },
    /* 4. falando com o seu cliente */
    { html: p('post4', 20, 14, 140, 142, '<span class="de">Soluções em estética</span><span class="para">Sua pele pronta pro fim de semana</span><em>Marcar horário</em>')
          + p('caixa', 28, 26, 124, 62, SEL) + p('fala', 168, 62, 84, 40, 'É pra mim!'),
      anima: function(q, tl){
        tl.set(q('.de'), {opacity:1}).set([q('.para'), q('.fala'), q('.caixa')], {opacity:0})
          .fromTo(q('.pt'), {x:236, y:150}, {x:110, y:56, duration:.9})
          .to(q('.caixa'), {opacity:1, duration:.15})
          .to(q('.de'), {opacity:0, y:-8, duration:.35}, '+=.3')
          .fromTo(q('.para'), {opacity:0, y:10}, {opacity:1, y:0, duration:.45})
          .to(q('.caixa'), {opacity:0, duration:.2})
          .to(q('.pt'), {x:220, y:140, duration:.6})
          .fromTo(q('.fala'), {opacity:0, scale:.6}, {opacity:1, scale:1, duration:.45, ease:'back.out(2)'}, '<');
      } },
    /* 5. recebe e já usa */
    { html: p('arte', 18, 20, 104, 104, 'Sua arte') + p('exp', 30, 134, 80, 26, 'Baixar')
          + p('arq a1', 158, 22, 86, 34, 'Feed ✓') + p('arq a2', 158, 68, 86, 34, 'Story ✓') + p('arq a3', 158, 114, 86, 34, 'Impressão ✓'),
      anima: function(q, tl){
        tl.set(q('.arq'), {opacity:0, x:-70})
          .fromTo(q('.pt'), {x:220, y:150}, {x:76, y:146, duration:.9})
          .to(q('.exp'), {scale:.9, duration:.12, yoyo:true, repeat:1})
          .to(q('.arq'), {opacity:1, x:0, stagger:.3, duration:.45, ease:'back.out(1.4)'})
          .to(q('.pt'), {x:140, y:156, duration:.5}, '<');
      } },
    /* 6. prazo e valor claros */
    { html: p('folha', 40, 12, 180, 146) + p('linha l1', 56, 30, 148, 30, 'Prazo <b>✓</b>') + p('linha l2', 56, 68, 148, 30, 'Valor <b>✓</b>')
          + p('ok', 76, 112, 108, 30, 'Combinado'),
      anima: function(q, tl){
        tl.set(q('.linha b'), {scale:0}).set(q('.ok'), {backgroundColor:'#cfc8bd'})
          .fromTo(q('.pt'), {x:238, y:150}, {x:188, y:46, duration:.8})
          .to(q('.l1 b'), {scale:1, duration:.35, ease:'back.out(3)'})
          .to(q('.pt'), {x:188, y:84, duration:.5})
          .to(q('.l2 b'), {scale:1, duration:.35, ease:'back.out(3)'})
          .to(q('.pt'), {x:146, y:128, duration:.6})
          .to(q('.ok'), {scale:.92, duration:.12, yoyo:true, repeat:1})
          .to(q('.ok'), {backgroundColor:'#c51600', duration:.25});
      } }
  ];

  var linhas = new Map();
  cartoes.forEach(function(cartao, i){
    if(!cenas[i]) return;
    var tela = document.createElement('div');
    tela.className = 'cur-tela cur-tela--' + (i + 1);
    tela.setAttribute('aria-hidden', 'true');
    tela.innerHTML = '<div class="cur-palco">' + cenas[i].html + CURSOR + '</div>';
    cartao.appendChild(tela);
    var q = gsap.utils.selector(tela);
    var tl = gsap.timeline({ paused:true, repeat:-1, repeatDelay:1.6, defaults:{ ease:'power2.inOut' } });
    cenas[i].anima(q, tl);
    if(parado) tl.progress(1).pause();
    linhas.set(tela, tl);
  });

  /* só roda o que está na tela */
  if(!parado){
    var obs = new IntersectionObserver(function(es){
      es.forEach(function(e){ var tl = linhas.get(e.target); e.isIntersecting ? tl.play() : tl.pause(); });
    }, { threshold:.35 });
    linhas.forEach(function(_, tela){ obs.observe(tela); });
  }
  window.curadoriaLinhas = linhas;
})();
