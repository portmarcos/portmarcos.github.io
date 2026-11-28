/* Personagens em cena — motor compartilhado dos Casos 3 (Dom Casmurro) e 4 (O Cortiço).
   Cada caso tem o seu `personagens-dados.js` (window.PERS_CASO = {base, lista:[...]}).
   - As falas dos balões são PARÁFRASES escritas por nós (nunca trechos do livro) e a tela avisa isso.
   - Arte: se existir `img/personagens/<id>.webp` (folha horizontal de N quadros, fundo transparente,
     personagem olhando para a DIREITA; quadro 0 = parado, 1 = falando, 2 = andando, 3 = olhar de lado),
     ela é usada; senão desenha-se uma figura de reserva em canvas. Nada trava se a imagem não existir.
   API: Pers.init(cfg) · Pers.enter(cena) · Pers.update(dt,P) · Pers.draw(ctx,T) · Pers.balloons(ctx,T,camX,CW)
        Pers.onMeet = n => {...}  (chamado na 1ª vez que o jogador chega perto) */
(function(){
  const Pers={cfg:null,img:{},cur:[],onMeet:null,seen:{}};
  Pers.init=function(cfg){
    Pers.cfg=cfg;
    cfg.lista.forEach(p=>{
      const im=new Image();
      im.onload=()=>{Pers.img[p.id]=im};
      im.onerror=()=>{};
      im.src=(cfg.base||'img/personagens/')+p.id+'.webp';
    });
  };
  Pers.enter=function(sc,G){
    const L=Pers.cfg?Pers.cfg.lista:[];
    Pers.cur=L.filter(p=>p.cena===sc.id).map(p=>Object.assign({},p,{y:G||470,li:0,t:0,near:false,face:-1,ph:Math.random()*6,talk:0,chars:0}));
  };
  Pers.update=function(dt,P){
    for(const n of Pers.cur){
      const d=P.x-n.x;
      n.face=d>=0?1:-1;
      const was=n.near;
      n.near=Math.abs(d)<260&&!P.hid;
      if(Math.abs(d)<150&&!Pers.seen[n.id]){Pers.seen[n.id]=1;if(Pers.onMeet)Pers.onMeet(n)}
      if(n.near){
        if(!was){n.t=0;n.chars=0}
        n.t+=dt;n.chars=Math.min(n.falas[n.li].length,Math.floor(n.t*38));
        n.talk=n.chars<n.falas[n.li].length?1:0;
        if(n.t>n.falas[n.li].length/38+3.4){n.t=0;n.chars=0;n.li=(n.li+1)%n.falas.length}
      }else n.talk=0;
    }
  };
  function fig(ctx,n,T){
    const k=n.escala||1,L=n.look||{},coat=L.coat||'#7a5a3a',skin=L.skin||'#dcb88e';
    const b=Math.sin(T*2+n.ph)*1.5,sw=n.talk?Math.sin(T*14)*2:0;
    ctx.save();ctx.translate(n.x,n.y);ctx.scale(n.face*k,k);
    ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,0,24,6,0,0,7);ctx.fill();
    if(L.saia){ctx.fillStyle=coat;ctx.beginPath();ctx.moveTo(-14,-60+b);ctx.lineTo(14,-60+b);ctx.lineTo(26,-2);ctx.lineTo(-26,-2);ctx.closePath();ctx.fill();
      ctx.fillStyle=L.blusa||'#e8dcc4';ctx.fillRect(-13,-86+b,26,28)}
    else{ctx.fillStyle=coat;ctx.fillRect(-15,-84+b,30,70);ctx.fillRect(-14,-16,10,16);ctx.fillRect(4,-16,10,16)}
    if(L.xale){ctx.fillStyle=L.xale;ctx.beginPath();ctx.moveTo(-17,-84+b);ctx.lineTo(17,-84+b);ctx.lineTo(8,-46+b);ctx.lineTo(-8,-46+b);ctx.closePath();ctx.fill()}
    if(L.colete){ctx.fillStyle=L.colete;ctx.fillRect(-9,-84+b,18,40)}
    ctx.fillStyle=skin;ctx.beginPath();ctx.arc(sw,-96+b,13,0,7);ctx.fill();
    ctx.fillStyle='#efe3cf';if(!L.saia)ctx.fillRect(-6,-84+b,12,6);
    ctx.fillStyle='#1a1410';ctx.fillRect(4+sw,-99+b,3,3);
    if(L.bigode){ctx.fillStyle='#2a1c10';ctx.fillRect(2+sw,-91+b,11,3)}
    if(L.barba){ctx.fillStyle='#d8d4cc';ctx.beginPath();ctx.arc(2+sw,-90+b,10,0,3.14);ctx.fill()}
    if(L.cabelo){ctx.fillStyle=L.cabelo;ctx.beginPath();ctx.arc(sw,-100+b,13.5,3.14,6.3);ctx.fill();if(L.saia)ctx.fillRect(-14+sw,-100+b,5,22)}
    if(L.lenco){ctx.fillStyle=L.lenco;ctx.beginPath();ctx.arc(sw,-101+b,14,3.2,6.2);ctx.fill();ctx.fillRect(-15+sw,-102+b,30,4)}
    if(L.cartola){ctx.fillStyle='#14100f';ctx.fillRect(-14,-114+b,28,5);ctx.fillRect(-10,-130+b,20,17)}
    if(L.chapeu){ctx.fillStyle='#3a2a1a';ctx.fillRect(-17,-112+b,34,4);ctx.fillRect(-10,-124+b,20,13)}
    if(L.flor){ctx.fillStyle='#c0394b';ctx.beginPath();ctx.arc(-9+sw,-108+b,4,0,7);ctx.fill()}
    ctx.restore();
  }
  Pers.draw=function(ctx,T){
    for(const n of Pers.cur){
      const im=Pers.img[n.id];
      if(im){
        const fr=n.frames||4,fw=im.width/fr,fh=im.height,s=(n.alt||150)/fh*(n.escala||1);
        const f=n.talk?(Math.sin(T*9)>0?1:0):0;
        ctx.save();ctx.translate(n.x,n.y+3);
        if(n.face*(n.olha||1)<0)ctx.scale(-1,1);
        ctx.drawImage(im,f*fw,0,fw,fh,-fw*s/2,-fh*s,fw*s,fh*s);ctx.restore();
      }else fig(ctx,n,T);
      ctx.save();ctx.font='bold 11px Georgia,serif';ctx.textAlign='center';
      ctx.lineWidth=3;ctx.strokeStyle='rgba(10,5,2,.85)';ctx.strokeText(n.nome,n.x,n.y+16);
      ctx.fillStyle=n.near?'#f0d9a0':'#bfae8a';ctx.fillText(n.nome,n.x,n.y+16);ctx.restore();
    }
  };
  function wrap(ctx,txt,w){
    const ws=txt.split(' '),ls=[];let l='';
    for(const x of ws){const t=l?l+' '+x:x;if(ctx.measureText(t).width>w&&l){ls.push(l);l=x}else l=t}
    if(l)ls.push(l);return ls;
  }
  Pers.balloons=function(ctx,T,camX,CW){
    for(const n of Pers.cur){
      if(!n.near)continue;
      const full=n.falas[n.li],shown=full.slice(0,n.chars);
      const W=Math.min(300,CW-40);
      ctx.save();ctx.font='italic 14px Georgia,serif';
      const ls=wrap(ctx,full,W-24),lh=18;
      const dica=n.dica?wrap(ctx,'🔎 '+n.dica,W-24):[];
      const H=ls.length*lh+(dica.length?dica.length*15+8:0)+34;
      const hh=(n.alt||110)*(n.escala||1)+30;
      let bx=n.x-W/2;bx=Math.max(camX+12,Math.min(camX+CW-W-12,bx));
      const by=n.y-hh-H;
      ctx.fillStyle='rgba(250,242,222,.97)';ctx.strokeStyle='#5a3a1a';ctx.lineWidth=2;
      ctx.beginPath();ctx.roundRect(bx,by,W,H,10);ctx.fill();ctx.stroke();
      const tx=Math.max(bx+14,Math.min(bx+W-14,n.x));
      ctx.beginPath();ctx.moveTo(tx-9,by+H-1);ctx.lineTo(n.x,by+H+16);ctx.lineTo(tx+9,by+H-1);ctx.closePath();
      ctx.fillStyle='rgba(250,242,222,.97)';ctx.fill();ctx.stroke();
      ctx.fillStyle='rgba(250,242,222,.97)';ctx.fillRect(tx-8,by+H-3,16,4);
      ctx.fillStyle='#7a2a1a';ctx.font='bold 11px Georgia,serif';ctx.textAlign='left';
      ctx.fillText(n.nome.toUpperCase(),bx+12,by+17);
      ctx.fillStyle='#2a1a0a';ctx.font='italic 14px Georgia,serif';
      // texto digitado: revela caractere a caractere, linha a linha
      let left=shown.length,y=by+36;
      for(const l of ls){ctx.fillText(l.slice(0,Math.max(0,left)),bx+12,y);left-=l.length+1;y+=lh}
      if(dica.length&&n.chars>=full.length){
        ctx.fillStyle='#6a4a22';ctx.font='12px Georgia,serif';y+=2;
        for(const l of dica){ctx.fillText(l,bx+12,y);y+=15}
      }
      ctx.restore();
    }
  };
  window.Pers=Pers;
})();
