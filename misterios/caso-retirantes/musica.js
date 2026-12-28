/* Trilha original do Caso 12: viola dedilhada em modo nordestino (mixolídio), zabumba leve e, no nascimento, tom maior mais claro.
   Tudo sintetizado por WebAudio; nenhum arquivo e nenhuma canção de terceiros. */
window.Trilha=(function(){
  var AC=null,m=null,peca=null,passo=0,prox=0,tid=0,mudo=false;
  var P={
   estrada:{bpm:92,baixo:[38,38,45,38,36,36,43,36],mel:[62,0,66,69,0,72,69,0, 67,0,64,66,0,62,0,0, 62,0,66,69,0,74,72,0, 69,0,66,64,0,62,0,0],z:1},
   estacao:{bpm:104,baixo:[43,43,50,43,41,41,48,41],mel:[67,0,71,74,77,0,74,0, 72,0,69,71,0,67,0,0, 67,71,0,74,0,77,79,0, 77,0,74,71,0,67,0,0],z:1},
   rio:{bpm:84,baixo:[38,0,45,0,36,0,43,0],mel:[62,0,0,65,0,69,0,0, 67,0,0,65,0,62,0,0],z:0},
   cidade:{bpm:98,baixo:[45,0,52,0,43,0,50,0],mel:[69,0,72,0,76,0,74,0, 71,0,67,0,71,0,0,0],z:0},
   noite:{bpm:70,baixo:[38,0,45,0,43,0,45,0],mel:[74,0,0,69,0,0,66,0, 67,0,0,64,0,0,62,0],z:0},
   nascer:{bpm:96,baixo:[36,43,48,43,41,48,53,48],mel:[72,76,79,84,0,79,76,0, 77,81,84,81,0,77,0,0, 72,76,79,84,0,88,84,0, 83,79,0,74,0,72,0,0],z:1}
  };
  function f(n){return 440*Math.pow(2,(n-69)/12)}
  function corda(n,t,d,v){var o=AC.createOscillator(),g=AC.createGain(),l=AC.createBiquadFilter();o.type='triangle';o.frequency.value=f(n);l.type='lowpass';l.frequency.value=2400;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(l);l.connect(g);g.connect(m);o.start(t);o.stop(t+d+.05)}
  function zab(t,v){var o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(48,t+.12);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g);g.connect(m);o.start(t);o.stop(t+.25)}
  function tick(){if(!AC||!peca)return;var c=P[peca],s=60/c.bpm/2;if(prox<AC.currentTime-1)prox=AC.currentTime+.05;
    while(prox<AC.currentTime+.35){var n=c.mel[passo%c.mel.length],b=passo%2===0?c.baixo[(passo/2)%c.baixo.length]:0;
      if(n){corda(n,prox,.9,.11);corda(n+12,prox,.4,.025)}if(b)corda(b,prox,1.1,.13);if(c.z&&(passo%8===0||passo%8===3))zab(prox,.13);prox+=s;passo++}}
  return{
    iniciar:function(ac){if(AC)return;AC=ac;m=ac.createGain();m.gain.value=mudo?0:.55;m.connect(ac.destination);tid=setInterval(tick,120)},
    tocar:function(k){if(peca!==k){peca=k;passo=0;if(AC)prox=AC.currentTime+.1}},
    mudo:function(b){mudo=b;if(m)m.gain.value=b?0:.55},
    baixo:function(b){if(m&&!mudo)m.gain.value=b?.12:.55}
  };
})();
