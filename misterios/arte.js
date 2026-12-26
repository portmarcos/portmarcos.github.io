/* Arte dos casos 3 a 11: chão, plataformas, provas, obstáculos e esconderijos em imagem.
   Cada caso tem kit-dados.js (window.KIT) e img/kit/*.webp. Toda função devolve true se desenhou
   com imagem e false se a imagem não existe/não carregou — aí o desenho em código antigo continua valendo.
   As áreas de colisão do jogo NÃO mudam: só o desenho. */
window.Arte=(function(){
  const K=window.KIT; if(!K) return {ground:()=>false,plat:()=>false,ev:()=>false,walker:()=>false,patrol:()=>false,hide:()=>false,hideFront:()=>false,ghost:()=>false,rock:()=>false,wave:()=>false};
  const I={}; let ok=false;
  Object.keys(K.items).forEach(n=>{const im=new Image();im.onload=()=>{I[n]=im};im.src='img/kit/'+n+'.webp'});
  const get=role=>{const n=K.map[role];return n&&I[n]?{im:I[n],m:K.items[n]}:null};
  /* quadro f de uma folha, com altura alvo th, pés em (x,y), olhando para a direita (dir=-1 inverte) */
  function frame(ctx,s,f,x,y,th,dir,alpha){
    const m=s.m,fw=m.w,fh=m.h,k=th/fh,w=fw*k;
    ctx.save();ctx.translate(x,y);ctx.scale(dir<0?-1:1,1);if(alpha!=null)ctx.globalAlpha=alpha;
    ctx.drawImage(s.im,f*fw,0,fw,fh,-w/2,-th,w,th);ctx.restore()}
  function centered(ctx,s,f,cx,cy,maxd,alpha){
    const m=s.m,k=maxd/Math.max(m.w,m.h);
    ctx.save();if(alpha!=null)ctx.globalAlpha=alpha;
    ctx.drawImage(s.im,f*m.w,0,m.w,m.h,cx-m.w*k/2,cy-m.h*k/2,m.w*k,m.h*k);ctx.restore()}
  function tile(ctx,s,camX,y,H,CW,speed,scale){
    const m=s.m,k=scale,tw=m.w*k,th=m.h*k;let x0=-((camX*(speed||1))%tw);if(x0>0)x0-=tw;
    for(let x=x0;x<CW;x+=tw-1)ctx.drawImage(s.im,0,0,m.w,m.h,x,y,tw,th)}
  return{
    ground(ctx,camX,G,CW,CH,sid){const s=get('ground');if(!s||(K.groundScenes&&K.groundScenes.indexOf(sid)<0))return false;
      tile(ctx,s,camX,G-3,CH-G+3,CW,1,.62);return true},
    plat(ctx,x,y,w){const s=get('plat');if(!s)return false;const m=s.m,h=Math.min(w*m.h/m.w,60);
      ctx.drawImage(s.im,x-6,y-3,w+12,h);return true},
    ev(ctx,x,y,T){const s=get('ev');if(!s)return false;const f=[0,1,2,1][Math.floor(T*3.2)%4];
      const m=s.m,k=52/m.w;ctx.drawImage(s.im,f*m.w,0,m.w,m.h,x-m.w*k/2,y-m.h*k/2,m.w*k,m.h*k);return true},
    walker(ctx,w,G,T){const s=get('walker');if(!s)return false;const f=Math.floor(Math.abs(w.x)/30)%s.m.n;
      frame(ctx,s,f,w.x,G,112,w.dir);return true},
    patrol(ctx,j,G,T){const s=get('patrol');if(!s)return false;
      let f;if(j.alert>0)f=3;else if(j.wait>0)f=2;else f=Math.floor(Math.abs(j.x)/26)%2;
      frame(ctx,s,Math.min(f,s.m.n-1),j.x,G,112,j.dir);return true},
    hide(ctx,m,G,P,Kk){const s=get('hide');if(!s)return false;const mm=s.m,h=82,w=Math.min(150,mm.w*h/mm.h),hh=w*mm.h/mm.w;
      ctx.drawImage(s.im,m-w/2,G-hh+3,w,hh);return true},
    hideFront(ctx,SC,P,Kk,G){const s=get('hide');if(!s||!P.hid||SC.haz.t!=='patrol')return false;
      const mm=s.m;for(const m of SC.haz.moitas){if(Math.abs(P.x-m)>=46)continue;const h=82,w=Math.min(150,mm.w*h/mm.h),hh=w*mm.h/mm.w;
        ctx.drawImage(s.im,m-w/2,G-hh+3,w,hh)}return true},
    ghost(ctx,g,T){const s=get('ghost');if(!s)return false;const f=Math.floor(T*4+g.ph)%s.m.n;
      centered(ctx,s,Math.abs(f),g.cx,g.cy,132,.82);return true},
    rock(ctx,r,T){const s=get('rocks');if(!s)return false;
      if(r.ph==='fall'){ctx.save();ctx.translate(r.x,r.y);ctx.rotate(r.y*.012);const m=s.m,k=r.r*3.6/Math.max(m.w,m.h);
        ctx.drawImage(s.im,0,0,m.w,m.h,-m.w*k/2,-m.h*k/2,m.w*k,m.h*k);ctx.restore();return true}
      const f=r.t>.22?1:2,m=s.m,k=r.r*4.4/Math.max(m.w,m.h);
      ctx.save();ctx.globalAlpha=Math.min(1,r.t*3.5);ctx.drawImage(s.im,f*m.w,0,m.w,m.h,r.x-m.w*k/2,r.fl-m.h*k+4,m.w*k,m.h*k);ctx.restore();return true},
    wave(ctx,SC,lv,T,camX,G,CW,CH){const s=get('wave');if(!s)return false;const m=s.m,k=.6,top=(m.top||0)*k,y=G-lv-top+Math.sin(T*5)*3,tw=m.w*k,th=m.h*k;
      /* desenha em coordenadas do mundo (dentro do translate(-camX)): cobre a tela inteira onde quer que a câmera esteja */
      const x0=Math.floor(camX/tw)*tw-((T*60)%tw),xe=camX+CW+tw;
      const f=m.fill||[40,60,70],col='rgb('+f[0]+','+f[1]+','+f[2]+')',gh=34,gy=y+th-gh;
      for(let x=x0;x<xe;x+=tw-1)ctx.drawImage(s.im,0,0,m.w,m.h,x,y,tw,th);
      /* abaixo da imagem: cor média das últimas linhas, com degradê para não aparecer emenda */
      const g=ctx.createLinearGradient(0,gy,0,y+th);g.addColorStop(0,'rgba('+f[0]+','+f[1]+','+f[2]+',0)');g.addColorStop(1,col);
      ctx.fillStyle=g;ctx.fillRect(camX,gy,CW,gh);ctx.fillStyle=col;ctx.fillRect(camX,y+th-1,CW,CH);
      return true}
  };
})();
