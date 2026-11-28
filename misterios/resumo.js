/* Resumo de aprendizagem (Casos 3 e 4): o que o aluno dominou e o que revisar.
   Resumo.html(D,S,conversa) devolve o HTML; Resumo.dados(D,S) devolve números para o Sheets.
   Usa D.EV[id] = {cap,nome,cita,dica,cons[]}, S.ev[id]=1 quando a prova foi reunida, S.quiz={ok,total}, S.quizErr=[índices]. */
(function(){
  function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function analisa(D,S){
    var ids=Object.keys(D.EV),ok=[],falta=[],conc={};
    ids.forEach(function(id){var e=D.EV[id];(S.ev&&S.ev[id]?ok:falta).push(id);(e.cons||[]).forEach(function(c){var o=conc[c]||(conc[c]={tem:0,tot:0});o.tot++;if(S.ev&&S.ev[id])o.tem++})});
    var dom=[],rev=[];Object.keys(conc).forEach(function(c){(conc[c].tem===conc[c].tot?dom:rev).push(c)});
    return{ids:ids,ok:ok,falta:falta,conc:conc,dom:dom,rev:rev};
  }
  function chips(a){return a.map(function(c){return'<span class="chip">'+esc(c)+'</span>'}).join('')}
  var R={
    dados:function(D,S){var a=analisa(D,S);return{provas:a.ok.length,total:a.ids.length,dominados:a.dom.length,aRever:a.rev.length,faltam:a.falta.join(','),trechos:Object.keys(S.trechos||{}).length}},
    html:function(D,S,conversa){
      var a=analisa(D,S),h='<h3>O que você aprendeu</h3>';
      h+='<p><b>Provas guardadas:</b> '+a.ok.length+' de '+a.ids.length+'.</p>';
      if(a.ok.length)h+='<ul class="rs">'+a.ok.map(function(id){var e=D.EV[id];return'<li><b>'+esc(e.nome)+'</b> <span class="src">'+esc(e.cap)+'</span></li>'}).join('')+'</ul>';
      h+='<p><b>Conceitos que você domina</b> (viu todas as provas que os trazem):</p><p>'+(a.dom.length?chips(a.dom):'<i>ainda nenhum: reúna mais provas.</i>')+'</p>';
      if(a.rev.length)h+='<p><b>Para rever</b> (faltou alguma prova):</p><p>'+chips(a.rev)+'</p>';
      if(a.falta.length)h+='<p><b>Provas que ficaram de fora:</b></p><ul class="rs">'+a.falta.map(function(id){var e=D.EV[id];return'<li><b>'+esc(e.nome)+'</b> <span class="src">'+esc(e.cap)+'</span> — '+esc(e.dica||'')+'</li>'}).join('')+'</ul>';
      if(window.TRECHOS_CASO)h+='<p><b>Trechos do livro lidos nos cenários:</b> '+Object.keys(S.trechos||{}).length+' de '+window.TRECHOS_CASO.lista.length+'.</p>';
      var q=S.quiz;if(q){h+='<p><b>Quiz relâmpago:</b> '+q.ok+' de '+q.total+'.';
        var er=(S.quizErr||[]).filter(function(v,i,s){return s.indexOf(v)===i});
        if(er.length&&D.QUIZ)h+=' Revise: '+er.map(function(i){return D.QUIZ[i]?'<i>'+esc(D.QUIZ[i].q)+'</i>':''}).join(' · ');h+='</p>'}
      if(conversa&&conversa.length)h+='<h3>Para conversar em sala</h3><ol class="rs">'+conversa.map(function(c){return'<li>'+esc(c)+'</li>'}).join('')+'</ol>';
      h+='<button class="btn sec" id="rsPrint">Imprimir meu relatório</button>';
      return h;
    },
    ligar:function(){var b=document.getElementById('rsPrint');if(b)b.onclick=function(){window.print()}}
  };
  window.Resumo=R;
})();
