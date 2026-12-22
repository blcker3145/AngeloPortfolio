/* PIXELS DISTORCIDOS NA FOTO DA HERO
   Efeito do DistortedPixels (github.com/akella/DistortedPixels, Codrops,
   licenca MIT): a foto e dividida numa grade de blocos; o mouse empurra
   os blocos na direcao em que se mexe e eles voltam devagar pro lugar.
   Mesmos numeros do original (grade 34, raio 0.25, forca 1, relaxa 0.9).

   O original usa three.js inteiro. Aqui e o mesmo algoritmo em WebGL puro,
   pra nao pesar o site. So na hero e so no computador (mouse fino, tela
   >= 1101px, sem "reduzir movimento"). O laco so roda enquanto a grade
   tem deslocamento; parado, nao gasta nada. */
(function(){
  var caixa = document.querySelector('.hv-foto');
  var img = caixa && caixa.querySelector('img');
  var moldura = document.querySelector('.hero-moldura');
  if(!caixa || !img || !moldura) return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var mq = matchMedia('(min-width: 1101px) and (hover: hover) and (pointer: fine)');

  /* pedido do Angelo: pixels pequenos, area do mouse pequena e
     quadradinhos nitidos. grade 64 (era 34), raio 0.12 (era 0.25),
     forca 0.8 (era 1) e cada bloco anda no maximo LIMITE (2.5 = 5% da
     foto), pra nao virar bagunca com o mouse rapido */
  var AJUSTE = { grid: 64, mouse: .09, strength: .3, relaxation: .88 };
  var LIMITE = 1;
  var S = AJUSTE.grid;
  var dados = new Float32Array(S * S * 2);       /* deslocamento x,y por bloco */
  var mouse = { x: .5, y: .5, vX: 0, vY: 0, prevX: null, prevY: null };

  var canvas, gl, prog, texImg, texGrade, usaFloat, buf, pronto = false, ligado = false, laco = null;

  var VS = 'attribute vec2 p;varying vec2 vUv;void main(){vUv=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
  /* igual ao fragment.glsl do original: newUV - 0.02*offset.rg.
     Sem float, a grade vem em bytes (0..255 = -8..8). */
  var FS = 'precision mediump float;varying vec2 vUv;uniform sampler2D uTexture;uniform sampler2D uDataTexture;uniform float uByte;' +
    'void main(){vec2 o=texture2D(uDataTexture,vUv).ra;o=mix(o,(o-.5)*16.,uByte);' +
    'gl_FragColor=texture2D(uTexture,vUv-.02*o);}';

  function compilar(){
    function sh(t, s){ var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; }
    var p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS));
    gl.bindAttribLocation(p, 0, 'p');
    gl.linkProgram(p);
    return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
  }

  function novaTextura(filtro){
    var t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filtro);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filtro);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  }

  /* LUMINANCE_ALPHA: r = x, a = y */
  var bytes = new Uint8Array(S * S * 2);
  function enviarGrade(){
    gl.bindTexture(gl.TEXTURE_2D, texGrade);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    if(usaFloat){
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE_ALPHA, S, S, 0, gl.LUMINANCE_ALPHA, gl.FLOAT, dados);
    } else {
      for(var i = 0; i < dados.length; i++){
        var v = dados[i] / 16 + .5;
        bytes[i] = Math.max(0, Math.min(255, Math.round(v * 255)));
      }
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE_ALPHA, S, S, 0, gl.LUMINANCE_ALPHA, gl.UNSIGNED_BYTE, bytes);
    }
  }

  function montar(){
    canvas = document.createElement('canvas');
    canvas.className = 'hv-foto-gl';
    canvas.setAttribute('aria-hidden', 'true');
    gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: false, antialias: false });
    if(!gl) return false;
    prog = compilar();
    if(!prog) return false;
    usaFloat = !!gl.getExtension('OES_texture_float');

    buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    texImg = novaTextura(gl.LINEAR);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    texGrade = novaTextura(gl.NEAREST);   /* NEAREST: e o que faz os blocos */
    enviarGrade();

    gl.useProgram(prog);
    gl.uniform1i(gl.getUniformLocation(prog, 'uTexture'), 0);
    gl.uniform1i(gl.getUniformLocation(prog, 'uDataTexture'), 1);
    gl.uniform1f(gl.getUniformLocation(prog, 'uByte'), usaFloat ? 0 : 1);

    canvas.addEventListener('webglcontextlost', function(e){ e.preventDefault(); desligar(); pronto = false; canvas.remove(); });
    caixa.appendChild(canvas);
    return true;
  }

  function medir(){
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var w = img.offsetWidth, h = img.offsetHeight;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
  }

  /* updateDataTexture do original. Devolve a maior intensidade da grade. */
  function atualizarGrade(){
    var i, j, maior = 0, rel = AJUSTE.relaxation;
    for(i = 0; i < dados.length; i++) dados[i] *= rel;

    var gx = S * mouse.x, gy = S * (1 - mouse.y);
    var maxDist = S * AJUSTE.mouse, maxDistSq = maxDist * maxDist;
    var aspect = img.offsetHeight / Math.max(1, img.offsetWidth);
    for(i = 0; i < S; i++){
      for(j = 0; j < S; j++){
        var d = (gx - i) * (gx - i) / aspect + (gy - j) * (gy - j);
        if(d < maxDistSq){
          var k = 2 * (i + S * j);
          var power = Math.max(0, Math.min(maxDist / Math.sqrt(d), 10));
          dados[k]     = Math.max(-LIMITE, Math.min(LIMITE, dados[k]     + AJUSTE.strength * 100 * mouse.vX * power));
          dados[k + 1] = Math.max(-LIMITE, Math.min(LIMITE, dados[k + 1] - AJUSTE.strength * 100 * mouse.vY * power));
        }
      }
    }
    mouse.vX *= .9; mouse.vY *= .9;
    for(i = 0; i < dados.length; i++){ var a = Math.abs(dados[i]); if(a > maior) maior = a; }
    return maior;
  }

  function desenhar(){
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(prog);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, texImg);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, texGrade);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function tick(){
    var maior = atualizarGrade();
    enviarGrade();
    desenhar();
    /* tudo de volta no lugar e mouse parado: zera e para o laco */
    if(maior < .002 && Math.abs(mouse.vX) + Math.abs(mouse.vY) < 1e-5){
      dados.fill(0); enviarGrade(); desenhar(); laco = null; return;
    }
    laco = requestAnimationFrame(tick);
  }

  function aoMover(e){
    if(!ligado) return;
    var r = img.getBoundingClientRect();
    mouse.x = (e.clientX - r.left) / r.width;
    mouse.y = (e.clientY - r.top) / r.height;
    /* velocidade como no original: em fracao da janela, nao da foto */
    var jx = e.clientX / window.innerWidth, jy = e.clientY / window.innerHeight;
    if(mouse.prevX !== null){
      mouse.vX = jx - mouse.prevX;
      mouse.vY = jy - mouse.prevY;
    }
    mouse.prevX = jx; mouse.prevY = jy;
    onda.vX = mouse.vX; onda.vY = mouse.vY;
    if(!laco) laco = requestAnimationFrame(tick);
  }

  function ligar(){
    if(!pronto) pronto = montar();
    if(!pronto){ if(canvas && canvas.parentNode) canvas.remove(); return; }
    medir();
    dados.fill(0); enviarGrade(); desenhar();
    caixa.classList.add('gl-on');
    ligado = true;
  }
  function desligar(){
    ligado = false;
    mouse.prevX = mouse.prevY = null; mouse.vX = mouse.vY = 0;
    caixa.classList.remove('gl-on');
    if(laco){ cancelAnimationFrame(laco); laco = null; }
  }
  /* ---------- AS ONDAS DO FUNDO ----------
     As ondas sao um canvas 2D proprio (o script da hero no index.html).
     No fim de cada quadro ele chama window.heroPixelsOnda(ctx, canvas, W, H)
     e aqui os blocos perto do mouse sao recortados e deslocados com a
     mesma regra da foto: mesmo tamanho de bloco, mesmo raio, mesma forca,
     mesmo retorno. So copia o canvas quando algum bloco esta fora do
     lugar; parado, custa so o laco de relaxar a grade. */
  var onda = { vX: 0, vY: 0, mx: -1e4, my: -1e4, dados: null, cols: 0, rows: 0, b: 0, x0: 0, buf: null, bctx: null, ativo: false };

  moldura.addEventListener('mousemove', function(e){
    var r = moldura.getBoundingClientRect();
    onda.mx = e.clientX - r.left; onda.my = e.clientY - r.top;
  }, { passive: true });

  window.heroPixelsOnda = function(ctx, cv, W, H){
    if(!ligado || !W || !H) return;
    var b = img.offsetWidth / S;                 /* mesmo bloco da foto */
    if(b < 2) return;
    var cols = Math.ceil(W / b) + 1, rows = Math.ceil(H / b) + 1;
    if(!onda.dados || cols !== onda.cols || rows !== onda.rows || Math.abs(b - onda.b) > .01){
      onda.dados = new Float32Array(cols * rows * 2);
      onda.cols = cols; onda.rows = rows; onda.b = b;
    }
    /* blocos alinhados com os da foto */
    var ri = img.getBoundingClientRect(), rm = moldura.getBoundingClientRect();
    onda.x0 = ((ri.left - rm.left) % b) - b;
    var y0 = ((ri.top - rm.top) % b) - b;

    var d = onda.dados, i, j, maior = 0, rel = AJUSTE.relaxation;
    for(i = 0; i < d.length; i++) d[i] *= rel;

    var gx = (onda.mx - onda.x0) / b, gy = (onda.my - y0) / b;
    var maxDist = S * AJUSTE.mouse, maxDistSq = maxDist * maxDist;
    var forte = Math.abs(onda.vX) + Math.abs(onda.vY) > 1e-6;
    if(forte){
      var i0 = Math.max(0, Math.floor(gx - maxDist)), i1 = Math.min(cols - 1, Math.ceil(gx + maxDist));
      var j0 = Math.max(0, Math.floor(gy - maxDist)), j1 = Math.min(rows - 1, Math.ceil(gy + maxDist));
      for(i = i0; i <= i1; i++){
        for(j = j0; j <= j1; j++){
          var dd = (gx - i - .5) * (gx - i - .5) + (gy - j - .5) * (gy - j - .5);
          if(dd < maxDistSq){
            var k = 2 * (i + cols * j);
            var power = Math.max(0, Math.min(maxDist / Math.sqrt(dd), 10));
            d[k]     = Math.max(-LIMITE, Math.min(LIMITE, d[k]     + AJUSTE.strength * 100 * onda.vX * power));
            d[k + 1] = Math.max(-LIMITE, Math.min(LIMITE, d[k + 1] - AJUSTE.strength * 100 * onda.vY * power));
          }
        }
      }
    }
    onda.vX *= .9; onda.vY *= .9;
    for(i = 0; i < d.length; i++){ var a = Math.abs(d[i]); if(a > maior) maior = a; }
    if(maior < .02) return;

    /* copia o quadro das ondas e recorta os blocos deslocados */
    if(!onda.buf){ onda.buf = document.createElement('canvas'); onda.bctx = onda.buf.getContext('2d'); }
    if(onda.buf.width !== cv.width || onda.buf.height !== cv.height){ onda.buf.width = cv.width; onda.buf.height = cv.height; }
    onda.bctx.clearRect(0, 0, cv.width, cv.height);
    onda.bctx.drawImage(cv, 0, 0);
    var esc = cv.width / W, px = .02 * img.offsetWidth;   /* 1 unidade = 2% da foto, como no shader */
    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    for(j = 0; j < rows; j++){
      for(i = 0; i < cols; i++){
        var k2 = 2 * (i + cols * j), ox = d[k2], oy = d[k2 + 1];
        if(Math.abs(ox) + Math.abs(oy) < .02) continue;
        var x = onda.x0 + i * b, y = y0 + j * b;
        var sx = (x - ox * px) * esc, sy = (y + oy * px) * esc;
        ctx.clearRect(x, y, b, b);
        ctx.drawImage(onda.buf, sx, sy, b * esc, b * esc, x, y, b, b);
      }
    }
    ctx.restore();
  };

  function decidir(){ mq.matches ? ligar() : desligar(); }

  function iniciar(){
    moldura.addEventListener('mousemove', aoMover, { passive: true });
    moldura.addEventListener('mouseleave', function(){ mouse.prevX = mouse.prevY = null; });
    window.addEventListener('resize', function(){ if(ligado){ medir(); desenhar(); } });
    if(mq.addEventListener) mq.addEventListener('change', decidir); else mq.addListener(decidir);
    decidir();
  }

  if(img.complete && img.naturalWidth) iniciar();
  else img.addEventListener('load', iniciar, { once: true });
})();
