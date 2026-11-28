/* Trechos do livro no cenário (Casos 3 e 4).
   Letreiros, páginas e molduras com PEDAÇOS EXATOS de citações já conferidas (cada `t` é substring de um D.EV[id].cita).
   Ficam apagados de longe, acendem quando o jogador chega perto e contam como "lido" depois de ~1 s.
   Trechos.init({lista:[{cena,x,y?,t,cap,id,tipo}]}) · Trechos.enter(sc,G) · Trechos.update(dt,P) · Trechos.draw(ctx,T,P) · onRead(n) */
(function(){
  var Tr={cfg:null,cur:[],onRead:null};
  Tr.init=function(cfg){Tr.cfg=cfg};
  Tr.enter=function(sc,G){
    var L=Tr.cfg?Tr.cfg.lista:[];
    Tr.cur=L.filter(function(n){return n.cena===sc.id}).map(function(n,i){return Object.assign({},n,{y:n.y||G-355,near:0,t0:0,lido:false,sw:Math.random()*6,i:i})});
  };
  Tr.update=function(dt,P,lidos){
    Tr.cur.forEach(function(n){
      var d=Math.abs(P.x-n.x);
      n.near+=((d<260?1:0)-n.near)*Math.min(1,dt*6);
      if(d<170){n.t0+=dt;if(!n.lido&&n.t0>1){n.lido=true;if(Tr.onRead)Tr.onRead(n)}}else n.t0=0;
    });
  };
  function wrap(ctx,txt,w){var ws=txt.split(' '),ls=[],l='';ws.forEach(function(x){var t=l?l+' '+x:x;if(ctx.measureText(t).width>w&&l){ls.push(l);l=x}else l=t});if(l)ls.push(l);return ls}
  Tr.draw=function(ctx,T,P){
    Tr.cur.forEach(function(n){
      var a=.28+.72*n.near,tipo=n.tipo||'placa';
      ctx.save();ctx.globalAlpha=a;
      ctx.font='italic 17px Georgia,serif';
      var ls=wrap(ctx,'“'+n.t+'”',250),lh=22,W=290,H=ls.length*lh+46;
      var sw=Math.sin(T*1.3+n.sw)*.012,x=n.x,y=n.y-H/2;
      ctx.translate(x,y);ctx.rotate(sw);
      if(n.near>.15){var g=ctx.createRadialGradient(0,H/2,10,0,H/2,W*.75);g.addColorStop(0,'rgba(255,224,150,'+.28*n.near+')');g.addColorStop(1,'rgba(255,224,150,0)');ctx.fillStyle=g;ctx.fillRect(-W,-H,W*2,H*3)}
      /* fios ou poste */
      ctx.strokeStyle='#3a2410';ctx.lineWidth=2;
      if(tipo==='placa'){ctx.beginPath();ctx.moveTo(-W/2+16,0);ctx.lineTo(-W/2+16,-30);ctx.moveTo(W/2-16,0);ctx.lineTo(W/2-16,-30);ctx.stroke()}
      /* papel */
      ctx.fillStyle=tipo==='faixa'?'#e9dcc0':'#f0e2c0';ctx.strokeStyle='#5a3a1a';ctx.lineWidth=3;
      ctx.beginPath();ctx.roundRect(-W/2,0,W,H,tipo==='moldura'?2:7);ctx.fill();ctx.stroke();
      if(tipo==='moldura'){ctx.strokeStyle='#9a7a3a';ctx.lineWidth=2;ctx.strokeRect(-W/2+6,6,W-12,H-12)}
      ctx.fillStyle='rgba(120,80,30,.08)';for(var k=0;k<5;k++)ctx.fillRect(-W/2+8,6+k*(H/5),W-16,2);
      ctx.fillStyle='#2a1a0a';ctx.textAlign='center';ctx.font='italic 17px Georgia,serif';
      ls.forEach(function(l,i){ctx.fillText(l,0,26+i*lh)});
      ctx.fillStyle='#7a2a1a';ctx.font='bold 11px Georgia,serif';ctx.fillText((n.autor?n.autor+', ':'')+(/^[IVXLC]+$/.test(n.cap)?'cap. ':'')+n.cap,0,H-10);
      if(n.lido){ctx.fillStyle='rgba(60,110,50,.9)';ctx.font='bold 14px Georgia,serif';ctx.textAlign='right';ctx.fillText('✓',W/2-10,18)}
      ctx.restore();
    });
  };
  window.Trechos=Tr;
})();
