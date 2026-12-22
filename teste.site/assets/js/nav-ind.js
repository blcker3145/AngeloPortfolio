/* INDICADOR ÚNICO DE HOVER DA NAVBAR
   Um só pill de vidro que desliza entre os itens com mola (Motion) e se
   deforma como líquido pela velocidade da mola. É o equivalente vanilla
   do layoutId do Framer Motion, que só existe no React. Desktop apenas:
   não é criado quando o hamburger do menu está visível. */
/* 18/12/2026: a biblioteca Motion (205 KB, o maior arquivo da home) saiu.
   Ela so servia pra esta mola; a mola abaixo usa os mesmos numeros
   (rigidez 460, amortecimento 32, massa 1) em poucas linhas. */
(function(){
  /* mola fisica com o que o codigo usava do Motion:
     get(), getVelocity() em px/s, jump(v) e animar(alvo) */
  function mola(v0){
    var o = { x: v0, v: 0, alvo: v0, ultimo: 0, rodando: false };
    function passo(t){
      var dt = Math.min((t - (o.ultimo || t)) / 1000, 1 / 30) || 1 / 60;
      o.ultimo = t;
      /* subpassos de 4 ms: estavel mesmo com rigidez alta */
      var n = Math.ceil(dt / .004), h = dt / n;
      for(var i = 0; i < n; i++){
        var a = (-MOLA.stiffness * (o.x - o.alvo) - MOLA.damping * o.v) / MOLA.mass;
        o.v += a * h; o.x += o.v * h;
      }
      if(Math.abs(o.v) < .5 && Math.abs(o.x - o.alvo) < .1){ o.x = o.alvo; o.v = 0; o.rodando = false; o.ultimo = 0; return; }
      requestAnimationFrame(passo);
    }
    return {
      get: function(){ return o.x; },
      getVelocity: function(){ return o.v; },
      jump: function(v){ o.x = o.alvo = v; o.v = 0; },
      animar: function(v){ o.alvo = v; if(!o.rodando){ o.rodando = true; requestAnimationFrame(passo); } }
    };
  }
  var reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MOLA = { type: 'spring', stiffness: 460, damping: 32, mass: 1 };
  var PAD = 14;

  [].forEach.call(document.querySelectorAll('.nav-links'), function(lista){
    var caixa = lista.closest('.nav, .hero-topo, .bt-pill');
    var menu  = caixa && caixa.querySelector('.nav-menu, .bt-menu');
    var ind = null, mx = null, mw = null, loop = 0, ativo = false, atual = null;

    function desktop(){ return !menu || getComputedStyle(menu).display === 'none'; }

    /* posição e largura medidas DENTRO de .nav-links (que é relative):
       offsetLeft/Width não sofrem com a animação de entrada do header
       nem com a fonte que chega depois e muda a largura. */
    function alvo(a){ return { x: a.offsetLeft - PAD, w: a.offsetWidth + PAD * 2 }; }

    function criar(){
      if(ind) return;
      ind = document.createElement('span');
      ind.className = 'nav-ind';
      ind.setAttribute('aria-hidden', 'true');
      lista.appendChild(ind);
      mx = mola(0);
      mw = mola(0);
    }

    function desenhar(){
      var sx = 1, sy = 1;
      if(!reduz){
        var k = Math.min(Math.abs(mx.getVelocity()) / 2600, 1);  /* 0..1 */
        sx = 1 + k * 0.22;   /* estica no sentido do movimento */
        sy = 1 - k * 0.12;   /* e afina, como líquido */
      }
      ind.style.width = mw.get() + 'px';
      ind.style.transform = 'translate(' + mx.get() + 'px, -50%) scaleX(' + sx + ') scaleY(' + sy + ')';
      loop = requestAnimationFrame(desenhar);
    }

    function mover(a){
      if(!desktop()) return;
      criar();
      var t = alvo(a);
      atual = a;
      if(!ativo){
        ativo = true;
        mx.jump(t.x); mw.jump(t.w);
        ind.classList.add('is-on');
        cancelAnimationFrame(loop); desenhar();
      } else if(reduz){
        mx.jump(t.x); mw.jump(t.w);
      } else {
        mx.animar(t.x);
        mw.animar(t.w);
      }
    }

    function sair(){
      if(!ind || !ativo) return;
      ativo = false; atual = null;
      ind.classList.remove('is-on');
      setTimeout(function(){ if(!ativo){ cancelAnimationFrame(loop); loop = 0; } }, 240);
    }

    [].forEach.call(lista.querySelectorAll('a'), function(a){
      a.addEventListener('pointerenter', function(){ mover(a); });
      a.addEventListener('focus', function(){ mover(a); });
    });
    lista.addEventListener('pointerleave', sair);
    lista.addEventListener('focusout', function(e){
      if(!lista.contains(e.relatedTarget)) sair();
    });
    window.addEventListener('resize', function(){
      if(ativo && atual){ var t = alvo(atual); mx.jump(t.x); mw.jump(t.w); }
      if(ativo && !desktop()) sair();
    }, { passive: true });
  });
})();
