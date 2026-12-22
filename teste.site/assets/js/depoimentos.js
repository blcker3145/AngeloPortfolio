/* Depoimentos: player de áudio no estilo do WhatsApp.
   As barras vêm do volume real do áudio (data-onda). Tocar um pausa o outro. */
(function(){
  var msgs = document.querySelectorAll('.wa-msg--audio[data-audio]');
  if(!msgs.length) return;

  function mmss(s){ s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }

  var todos = [];
  msgs.forEach(function(msg){
    var audio = msg.querySelector('audio');
    var btn = msg.querySelector('.wa-play');
    var onda = msg.querySelector('.wa-onda');
    var tempo = msg.querySelector('.wa-tempo');
    var total = tempo.textContent;

    var barras = onda.getAttribute('data-onda').split(',').map(function(h){
      var i = document.createElement('i');
      i.style.height = h + '%';
      onda.appendChild(i);
      return i;
    });
    var bola = document.createElement('b');
    bola.className = 'wa-bola';
    onda.appendChild(bola);

    /* as barras tem largura maxima e acabam antes do fim da caixa: a bola
       anda do comeco da primeira ao fim da ultima barra, nao na caixa toda */
    function largura(){
      var u = barras[barras.length - 1];
      return u.offsetLeft + u.offsetWidth;
    }
    function pinta(p){
      var x = p * largura();
      barras.forEach(function(b){ b.classList.toggle('on', b.offsetLeft + b.offsetWidth / 2 <= x && p > 0); });
      bola.style.left = x + 'px';
    }
    /* por quadro enquanto toca: timeupdate vem so ~4x por segundo e a bola pulava */
    function segue(){
      if(audio.paused || audio.ended) return;
      if(audio.duration) pinta(audio.currentTime / audio.duration);
      requestAnimationFrame(segue);
    }

    btn.addEventListener('click', function(){
      if(audio.paused){
        todos.forEach(function(a){ if(a !== audio) a.pause(); });
        audio.play();
      } else audio.pause();
    });
    /* clicar na onda pula para aquele ponto */
    onda.addEventListener('click', function(e){
      var r = onda.getBoundingClientRect();
      var p = Math.min(1, Math.max(0, (e.clientX - r.left) / largura()));
      var ir = function(){ audio.currentTime = p * audio.duration; pinta(p); };
      if(isNaN(audio.duration)){ audio.addEventListener('loadedmetadata', ir, { once: true }); audio.load(); }
      else ir();
    });

    audio.addEventListener('play', function(){ msg.classList.add('tocando'); btn.setAttribute('aria-label', 'Pausar o áudio'); segue(); });
    audio.addEventListener('pause', function(){ msg.classList.remove('tocando'); btn.setAttribute('aria-label', 'Ouvir o áudio'); });
    audio.addEventListener('timeupdate', function(){
      if(!audio.duration) return;
      pinta(audio.currentTime / audio.duration);
      tempo.textContent = mmss(audio.currentTime);
    });
    audio.addEventListener('ended', function(){ pinta(0); tempo.textContent = total; audio.currentTime = 0; });
    todos.push(audio);
  });
})();
