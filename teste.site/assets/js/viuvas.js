/* Sem palavra viúva: junta as duas últimas palavras de cada texto com um
   espaço que não quebra, para a última nunca cair sozinha na linha. */
(function(){
  var ALVOS = 'h1,h2,h3,h4,p,li,blockquote,figcaption,summary';
  var MAXIMO = 24;   /* par maior que isso poderia estourar a tela do celular */

  function emLinha(no){
    return !no || no.nodeType !== 1 || getComputedStyle(no).display === 'inline';
  }

  function ajustar(el){
    var andar = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    var nos = [], texto = '', no;
    while((no = andar.nextNode())){ nos.push({ no: no, ini: texto.length }); texto += no.nodeValue; }

    var limpo = texto.replace(/[ \t\r\n]+$/, '');
    if(limpo.trim().split(/\s+/).length < 3) return;
    var m = /([^ \t\r\n]*)([ \t\r\n]+)([^ \t\r\n]+)$/.exec(limpo);
    if(!m || m[1].length + m[3].length + 1 > MAXIMO) return;

    var pos = m.index + m[1].length;
    for(var i = nos.length - 1; i >= 0; i--){
      if(nos[i].ini > pos) continue;
      var alvo = nos[i].no, de = pos - nos[i].ini, v = alvo.nodeValue;
      /* espaço solto entre blocos (ex.: título em várias linhas) fica como está */
      if(!v.trim() && !(emLinha(alvo.previousSibling) && emLinha(alvo.nextSibling))) return;
      alvo.nodeValue = v.slice(0, de) + '\u00a0' + v.slice(de).replace(/^[ \t\r\n]+/, '');
      return;
    }
  }

  document.querySelectorAll(ALVOS).forEach(ajustar);
})();
