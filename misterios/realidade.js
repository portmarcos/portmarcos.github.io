/* Servidor 2026 — virada "glitch" estilo Roblox: o livro encontra a realidade de hoje.
   Uso: Realidade.play({cfg, nome, gen, orig(par)->{nome,texto,fonte}, muted()}) -> Promise({pts,acertos,total,pulou})
   Tudo é invenção do jogo (avisado na tela). Nunca bloqueia: há sempre "Pular". */
(function(){
'use strict';
const CW=960,CH=540,GY=440;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let AC=null;
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC}
function tone(f,d,v,t,m){if(m&&m())return;const a=ac();if(!a)return;try{const o=a.createOscillator(),g=a.createGain();o.type=t||'square';o.frequency.value=f;g.gain.setValueAtTime(v||.035,a.currentTime);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+d);o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+d)}catch(e){}}
function noise(d,v,m){if(m&&m())return;const a=ac();if(!a)return;try{const n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n)*(Math.random()<.5?1:.3);const s=a.createBufferSource(),g=a.createGain();s.buffer=b;g.gain.value=v||.05;s.connect(g).connect(a.destination);s.start()}catch(e){}}
const CSS=`
.rl{position:fixed;inset:0;z-index:9999;background:#05030f;color:#f2f0ff;font-family:'Inter',system-ui,sans-serif;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
.rl canvas{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(100vw,177.78vh);height:min(56.25vw,100vh);image-rendering:pixelated;background:#0b0620}
.rl .rl-top{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;padding:.6em;pointer-events:none;z-index:3;gap:.6em}
.rl .rl-chat{background:rgba(10,8,30,.62);border:1px solid #6b5cff55;border-radius:.5em;padding:.4em .6em;font-size:.78em;line-height:1.45;max-width:min(24em,52vw);min-width:12em;pointer-events:none;backdrop-filter:blur(2px)}
.rl .rl-chat b{color:#ffd45e}.rl .rl-chat i{color:#9affc9;font-style:normal}
.rl .rl-lb{background:rgba(10,8,30,.62);border:1px solid #6b5cff55;border-radius:.5em;padding:.4em .7em;font-size:.78em;min-width:9em;pointer-events:none}
.rl .rl-lb h4{font-size:.85em;letter-spacing:.12em;color:#8ea0ff;margin-bottom:.2em}.rl .rl-lb div{display:flex;justify-content:space-between;gap:1em}.rl .rl-lb .me{color:#ffd45e;font-weight:700}
.rl .rl-skip{position:absolute;left:50%;transform:translateX(-50%);top:.6em;z-index:8;background:#1b1442;border:1px solid #6b5cff;color:#cfd3ff;border-radius:.5em;padding:.45em .8em;font-size:.8em;cursor:pointer}
.rl .rl-badge{position:absolute;left:50%;top:14%;transform:translate(-50%,-30px);opacity:0;z-index:5;background:linear-gradient(90deg,#2c1c7a,#6b2bb8);border:2px solid #ffd45e;border-radius:.7em;padding:.6em 1em;font-weight:700;pointer-events:none;transition:all .35s;text-align:center;max-width:90vw}
.rl .rl-badge.on{opacity:1;transform:translate(-50%,0)}
.rl .rl-ov{position:absolute;inset:0;z-index:6;background:rgba(5,3,15,.82);display:flex;align-items:center;justify-content:center;padding:3vw;overflow:auto}
.rl .rl-ov.hidden{display:none}
.rl .rl-panel{background:linear-gradient(180deg,#171045,#0d0828);border:2px solid #6b5cff;border-radius:1em;padding:1.1em 1.4em;max-width:min(46em,100%);width:100%;box-shadow:0 0 40px #6b5cff55;max-height:96%;overflow:auto;font-size:clamp(.82em,1.7vw,1.05em);line-height:1.5}
.rl .rl-panel h2{font-size:1.5em;color:#ffd45e;margin-bottom:.3em}.rl .rl-panel h3{font-size:1.05em;color:#9affc9;margin:.7em 0 .3em}
.rl .rl-k{font-size:.72em;letter-spacing:.14em;color:#8ea0ff;margin-top:.7em}
.rl .rl-q1{border-left:3px solid #ffd45e;padding:.4em .8em;background:rgba(255,255,255,.05);font-family:Georgia,serif;font-style:italic;margin:.25em 0}
.rl .rl-msg{background:#241a66;border-radius:.8em .8em .8em .2em;padding:.5em .8em;margin:.25em 0;border:1px solid #6b5cff77}
.rl .rl-opt{display:block;width:100%;text-align:left;margin:.35em 0;padding:.55em .8em;background:#1b1442;border:1px solid #6b5cff88;color:#f2f0ff;border-radius:.6em;cursor:pointer;font:inherit}
.rl .rl-opt:hover{background:#2a1f6b}.rl .rl-opt.ok{background:#14532d;border-color:#4ade80}.rl .rl-opt.no{background:#5b1d2b;border-color:#f87171}
.rl .rl-btn{margin-top:.8em;background:#ffd45e;color:#1a1033;border:0;border-radius:.6em;padding:.6em 1.2em;font-weight:800;cursor:pointer;font-size:1em}
.rl .rl-note{font-size:.78em;color:#b6b9e8;margin-top:.5em}
.rl .rl-touch{position:absolute;left:0;right:0;bottom:0;height:34%;z-index:4;display:none;pointer-events:none}
.rl.touch .rl-touch{display:block}
.rl .rl-touch button{position:absolute;bottom:.8em;width:4.2em;height:4.2em;border-radius:50%;background:rgba(107,92,255,.35);border:2px solid #8ea0ff;color:#fff;font-size:1.3em;pointer-events:auto}
.rl #rlL{left:.8em}.rl #rlR{left:5.8em}.rl #rlJ{right:.8em}
.rl .rl-err{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;z-index:2;font-family:'Courier New',monospace;color:#fff;text-align:center;pointer-events:none;text-shadow:2px 0 #f0f,-2px 0 #0ff;font-size:clamp(1em,3.2vw,2.2em);letter-spacing:.06em}
`;
function injectCss(){if(document.getElementById('rl-css'))return;const s=document.createElement('style');s.id='rl-css';s.textContent=CSS;document.head.appendChild(s)}

function play(o){
  injectCss();
  const cfg=o.cfg,muted=o.muted||(()=>false),nome=(o.nome||'Detetive').slice(0,16);
  const pares=cfg.pares,N=pares.length;
  return new Promise(resolve=>{
    const root=document.createElement('div');root.className='rl'+(matchMedia('(pointer:coarse)').matches?' touch':'');
    root.innerHTML='<canvas id="rlc" width="'+CW+'" height="'+CH+'"></canvas><div class="rl-err" id="rlE"></div>'+
      '<div class="rl-top"><div class="rl-chat" id="rlChat"></div><div class="rl-lb"><h4>JOGADORES</h4><div class="me"><span>'+esc(nome)+'</span><span id="rlPt">0</span></div>'+(cfg.npcs||[]).map(n=>'<div><span>'+esc(n)+'</span><span>·</span></div>').join('')+'<div class="rl-note" id="rlBd">Badges 0/'+N+'</div></div></div>'+
      '<div class="rl-badge" id="rlBadge"></div><div class="rl-ov hidden" id="rlOv"></div>'+
      '<div class="rl-touch"><button id="rlL">◀</button><button id="rlR">▶</button><button id="rlJ">⤒</button></div>'+
      '<button class="rl-skip" id="rlSkip">Pular o servidor ›</button>';
    document.body.appendChild(root);
    const $=s=>root.querySelector(s),cv=$('#rlc'),ctx=cv.getContext('2d');
    ctx.imageSmoothingEnabled=false;
    const host=document.getElementById('cv');
    let snap=null;try{if(host){snap=document.createElement('canvas');snap.width=CW;snap.height=CH;snap.getContext('2d').drawImage(host,0,0,CW,CH)}}catch(e){snap=null}
    let phase='glitchIn',pts=0,acertos=0,done=0,raf=0,last=0,T=0,closed=false,shake=0;
    const K={l:0,r:0,j:0};
    /* ---------- chat estilo Roblox ---------- */
    const chatL=[];function chat(w,t,sys){chatL.push('<div>'+(sys?'<i>[Sistema]</i> ':'<b>['+esc(w)+']</b> ')+esc(t)+'</div>');while(chatL.length>5)chatL.shift();$('#rlChat').innerHTML=chatL.join('')}
    let chatI=0;const chatTimer=setInterval(()=>{if(phase!=='obby')return;const c=(cfg.chat||[])[chatI++%((cfg.chat||[]).length||1)];if(c)chat(c[0],c[1])},4200);
    function badge(t){const b=$('#rlBadge');b.textContent=t;b.classList.add('on');tone(880,.1,.04,'triangle',muted);setTimeout(()=>tone(1318,.2,.04,'triangle',muted),100);setTimeout(()=>b.classList.remove('on'),2600)}
    function hud(){$('#rlPt').textContent=pts;$('#rlBd').textContent='Badges '+done+'/'+N}
    /* ---------- fase 0: glitch de entrada ---------- */
    const ERR=['ERRO 404 — CAPÍTULO NÃO ENCONTRADO','CARREGANDO SERVIDOR 2026…','█ PÁGINAS → PIXELS █'];
    function glitchFrame(p,sceneFn){/* p 0..1 intensidade */
      ctx.fillStyle='#05030f';ctx.fillRect(0,0,CW,CH);
      if(snap)ctx.drawImage(snap,0,0);else{ctx.fillStyle='#1b1109';ctx.fillRect(0,0,CW,CH)}
      if(sceneFn)sceneFn();
      const n=6+Math.floor(p*22);
      for(let i=0;i<n;i++){const y=Math.random()*CH,h=4+Math.random()*50*p,dx=(Math.random()-.5)*160*p;try{ctx.drawImage(cv,0,y,CW,h,dx,y,CW,h)}catch(e){}}
      ctx.globalCompositeOperation='screen';
      for(let i=0;i<4+p*8;i++){ctx.fillStyle=['rgba(255,0,200,.35)','rgba(0,255,255,.35)','rgba(255,255,0,.25)'][i%3];ctx.fillRect(Math.random()*CW,Math.random()*CH,40+Math.random()*320*p,2+Math.random()*16)}
      ctx.globalCompositeOperation='source-over';
      for(let y=0;y<CH;y+=4){ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(0,y,CW,1)}
      for(let i=0;i<30*p;i++){ctx.fillStyle=Math.random()<.5?'#fff':'#0ff';ctx.fillRect(Math.random()*CW,Math.random()*CH,4+Math.random()*10,4+Math.random()*10)}
    }
    let gT=0,gDur=2.4,gOut=false,gNext=null;
    function startGlitch(out,next){phase=out?'glitchOut':'glitchIn';gT=0;gOut=out;gNext=next;gDur=out?1.3:2.4;noise(gDur*.7,.07,muted);for(let i=0;i<5;i++)setTimeout(()=>tone(120+Math.random()*900,.08,.035,'sawtooth',muted),i*(gDur*180))}
    /* ---------- fase 1: obby ---------- */
    const SEC=900,W=N*SEC+520;
    const plats=[],bugs=[],portals=[];
    function G(x,w){plats.push({x:x,y:GY,w:w,h:CH-GY+120,t:'g'})}
    G(-60,560);
    for(let i=0;i<N;i++){const o=i*SEC,t=i%3;
      if(t===0){G(o+560,340);plats.push({x:o+720,y:340,w:130,h:18,t:'b',c:i});portals.push({x:o+840,y:GY,i:i})}
      else if(t===1){plats.push({x:o+500,y:GY,w:110,h:CH,t:'g'});plats.push({x:o+660,y:395,w:120,h:18,t:'b',c:i,mx:55,ph:i});plats.push({x:o+830,y:350,w:120,h:18,t:'b',c:i+1});portals.push({x:o+890,y:350,i:i})}
      else{G(o+500,400);bugs.push({x:o+600,y:GY-26,x0:o+560,x1:o+770,d:1,v:90});plats.push({x:o+560,y:370,w:110,h:18,t:'b',c:i});portals.push({x:o+860,y:GY,i:i})}
      /* ligação com a próxima seção */
      const nx=(i+1)*SEC;
      if(t===0)G(o+900,nx-(o+900)+300);
      else if(t===1)plats.push({x:o+960,y:GY,w:nx-(o+960)+300,h:CH,t:'g'});
      else G(o+900,nx-(o+900)+300);
    }
    G(W-420,520);
    const exitP={x:W-110,y:GY};
    /* plataformas móveis */
    const pl={x:70,y:GY-42,w:20,h:42,vx:0,vy:0,face:1,on:false,jumps:2,an:0,coy:0,jb:0};
    let cp={x:70,y:GY-42},camX=0,fall=0;
    function platPos(p){return p.mx?{x:p.x+Math.sin(T*1.4+p.ph)*p.mx}:{x:p.x}}
    function respawn(msg){tone(160,.25,.05,'sawtooth',muted);noise(.18,.05,muted);shake=.4;pl.x=cp.x;pl.y=cp.y-10;pl.vx=pl.vy=0;if(msg)chat('Sistema',msg,1)}
    function step(dt){
      const dir=(K.r?1:0)-(K.l?1:0);pl.vx+=(dir*250-pl.vx)*Math.min(1,dt*12);if(dir)pl.face=dir;
      const prevB=pl.y+pl.h,prevX=pl.x;
      pl.vy+=1900*dt;if(pl.vy>900)pl.vy=900;
      pl.coy=pl.on?.1:Math.max(0,pl.coy-dt);pl.jb=Math.max(0,pl.jb-dt);
      if(K.j&&!K._j){K._j=1;pl.jb=.13}if(!K.j){K._j=0;if(pl.vy<-200)pl.vy*=.55}
      if(pl.jb>0&&(pl.coy>0||pl.jumps>0)){if(pl.coy<=0)pl.jumps--;pl.vy=-640;pl.on=false;pl.coy=0;pl.jb=0;tone(520,.1,.03,'square',muted)}
      let carry=0;
      pl.x+=pl.vx*dt;pl.y+=pl.vy*dt;pl.on=false;
      for(const p of plats){const px=platPos(p).x,top=p.y;
        if(pl.x+pl.w>px&&pl.x<px+p.w&&pl.vy>=0&&prevB<=top+6&&pl.y+pl.h>=top){pl.y=top-pl.h;pl.vy=0;pl.on=true;pl.jumps=2;if(p.mx)carry=Math.cos(T*1.4+p.ph)*p.mx*1.4*dt}}
      pl.x+=carry;pl.x=Math.max(-40,Math.min(W-20,pl.x));
      if(pl.on)pl.an+=Math.abs(pl.vx)*dt*.05;
      if(pl.y>CH+120)respawn('Você caiu do mapa. Voltando ao último checkpoint!');
      bugs.forEach(b=>{b.x+=b.d*b.v*dt;if(b.x>b.x1)b.d=-1;if(b.x<b.x0)b.d=1;
        if(pl.x+pl.w>b.x&&pl.x<b.x+26&&pl.y+pl.h>b.y&&pl.y<b.y+26)respawn('Um bug de glitch te pegou! Sem problema, tente de novo.')});
      for(const q of portals){if(q.done)continue;if(Math.abs(pl.x+10-q.x)<34&&Math.abs(pl.y+pl.h-q.y)<30){openQuiz(q)}}
      if(done>=N&&Math.abs(pl.x+10-exitP.x)<40&&phase==='obby')openFecho();
      camX+=((pl.x-CW*.4)-camX)*Math.min(1,dt*6);camX=Math.max(0,Math.min(W-CW,camX));
    }
    /* desenho estilo Roblox */
    function sky(){const g=ctx.createLinearGradient(0,0,0,CH);g.addColorStop(0,'#0b0640');g.addColorStop(.55,'#4a1f8f');g.addColorStop(1,'#ff5fa8');ctx.fillStyle=g;ctx.fillRect(0,0,CW,CH);
      for(let i=0;i<40;i++){ctx.fillStyle='rgba(255,255,255,'+(.3+.5*((i*7)%5)/5)+')';ctx.fillRect(((i*137-camX*.05)%CW+CW)%CW,(i*53)%260,2,2)}
      ctx.fillStyle='#ffe29a';ctx.beginPath();ctx.arc(780-camX*.03,120,44,0,7);ctx.fill();
      /* silhueta de prédios de hoje */
      for(let i=0;i<14;i++){const bx=i*180-camX*.2,bh=120+((i*61)%140);ctx.fillStyle='rgba(20,10,60,.85)';ctx.fillRect(bx,GY-bh,120,bh);for(let r=0;r<bh/22;r++)for(let c=0;c<4;c++)if((i*7+r*3+c*5)%4<2){ctx.fillStyle='rgba(255,230,120,.7)';ctx.fillRect(bx+10+c*26,GY-bh+10+r*22,12,10)}}
    }
    function block(x,y,w,h,col,studs){ctx.fillStyle=col;ctx.fillRect(x,y,w,h);ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(x,y,w,5);ctx.fillStyle='rgba(0,0,0,.28)';ctx.fillRect(x,y+h-4>y?y+h-4:y,w,4);ctx.strokeStyle='rgba(0,0,0,.45)';ctx.lineWidth=2;ctx.strokeRect(x+1,y+1,w-2,h-2);
      if(studs)for(let sx=x+10;sx<x+w-6;sx+=22){ctx.fillStyle='rgba(255,255,255,.28)';ctx.beginPath();ctx.ellipse(sx,y-1,7,3,0,0,7);ctx.fill()}}
    function avatar(x,y,face,an,on,gen){ctx.save();ctx.translate(x+10,y);if(face<0)ctx.scale(-1,1);
      const sw=on?Math.sin(an)*9:0,sk='#f5cd30',sh=gen==='f'?'#d946ef':'#2f7bff',pa=gen==='f'?'#6d28d9':'#22a35a';
      ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,42,14,4,0,0,7);ctx.fill();
      ctx.fillStyle=pa;ctx.fillRect(-9,26,8,16-Math.abs(sw)*.2);ctx.fillRect(1,26,8,16);ctx.save();ctx.translate(0,0);
      ctx.fillStyle=pa;ctx.fillRect(-9+sw*.4,26,8,16);ctx.fillRect(1-sw*.4,26,8,16);ctx.restore();
      ctx.fillStyle=sh;ctx.fillRect(-10,10,20,18);ctx.fillStyle=sk;ctx.fillRect(-16-sw*.3,11,6,15);ctx.fillRect(10+sw*.3,11,6,15);
      ctx.fillRect(-9,-6,18,17);ctx.fillStyle='#222';ctx.fillRect(1,-2,3,3);ctx.fillRect(-5,-2,3,3);ctx.fillRect(-4,5,8,2);
      ctx.fillStyle='#4b2e16';ctx.fillRect(-10,-9,20,6);ctx.restore()}
    function nameTag(x,y,t){ctx.font='bold 13px Inter,sans-serif';ctx.textAlign='center';const w=ctx.measureText(t).width+12;ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(x-w/2,y-18,w,17);ctx.fillStyle='#fff';ctx.fillText(t,x,y-5)}
    function portalDraw(q,label,col){const x=q.x-camX,y=q.y;const pulse=.5+.5*Math.sin(T*4);
      ctx.save();ctx.shadowColor=col;ctx.shadowBlur=18+10*pulse;ctx.strokeStyle=col;ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(x,y-52,26,52,0,0,7);ctx.stroke();ctx.restore();
      ctx.fillStyle=col+'44';ctx.beginPath();ctx.ellipse(x,y-52,22,46,0,0,7);ctx.fill();
      ctx.font='bold 12px Inter,sans-serif';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText(label,x,y-118)}
    function drawObby(){
      sky();
      const sx=shake>0?(Math.random()-.5)*8:0;ctx.save();ctx.translate(sx,0);
      for(const p of plats){const px=platPos(p).x-camX;if(px>CW+50||px+p.w<-50)continue;
        if(p.t==='g'){block(px,p.y,p.w,p.h,'#3b3a56',1);ctx.fillStyle='rgba(255,255,255,.07)';for(let gx=px;gx<px+p.w;gx+=40)ctx.fillRect(gx,p.y+6,1,p.h);ctx.fillStyle='#7cf0a0';ctx.fillRect(px,p.y,p.w,4)}
        else block(px,p.y,p.w,p.h,['#ff6b6b','#ffb347','#5be3b0','#6ea8ff'][(p.c||0)%4],1)}
      bugs.forEach(b=>{const x=b.x-camX;ctx.fillStyle='#ff2bd6';ctx.fillRect(x,b.y,26,26);ctx.fillStyle='#00f5ff';ctx.fillRect(x+((T*20)%10),b.y+4,26,6);ctx.fillStyle='#fff';ctx.fillRect(x+5,b.y+8,5,5);ctx.fillRect(x+16,b.y+8,5,5);ctx.font='10px monospace';ctx.fillText('BUG',x+13,b.y-4)});
      portals.forEach((q,i)=>portalDraw(q,q.done?'✔ BADGE '+(i+1):'BADGE '+(i+1),q.done?'#4ade80':'#ffd45e'));
      if(done>=N)portalDraw(exitP,'SAÍDA ▶ VOLTAR AO LIVRO','#ff5fa8');
      avatar(pl.x-camX,pl.y,pl.face,pl.an,pl.on,o.gen);nameTag(pl.x+10-camX,pl.y-12,nome);
      ctx.restore();
      ctx.font='13px Inter,sans-serif';ctx.textAlign='left';ctx.fillStyle='rgba(255,255,255,.75)';
      if(camX<400)ctx.fillText('← → mover · Espaço pular (pulo duplo) · toque nos portais dourados',16,CH-18);
    }
    /* ---------- painéis ---------- */
    function ovOpen(html){const e=$('#rlOv');e.innerHTML='<div class="rl-panel">'+html+'</div>';e.classList.remove('hidden');e.scrollTop=0}
    function ovClose(){$('#rlOv').classList.add('hidden');$('#rlOv').innerHTML=''}
    function dialog(lines,then){let i=0;const show=()=>{if(i>=lines.length){ovClose();then&&then();return}const l=lines[i++];ovOpen('<div class="rl-k">'+esc(l[0])+'</div><p style="font-size:1.15em;margin:.3em 0 .6em">'+esc(l[1])+'</p><button class="rl-btn" id="rlN">'+(i>=lines.length?'Entrar ▶':'Continuar ›')+'</button>');$('#rlN').onclick=show};show()}
    function openQuiz(q){if(phase!=='obby')return;phase='quiz';K.l=K.r=K.j=0;const p=pares[q.i],og=o.orig(p)||{};let tent=0,ok=false;
      const ord=p.opts.map((t,i)=>({t:t,i:i}));/* embaralha opções */
      for(let i=ord.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ord[i],ord[j]]=[ord[j],ord[i]]}
      ovOpen('<h2>★ Badge '+(q.i+1)+' · '+esc(p.titulo)+'</h2><div class="rl-k">'+esc(cfg.rotulo||'TEXTO ORIGINAL')+' · '+esc(og.fonte||'')+'</div><div class="rl-q1">'+esc(og.texto||'')+'</div>'+
        '<div class="rl-k">NO SERVIDOR 2026 · '+esc(p.quem)+'</div><div class="rl-msg">'+esc(p.hoje)+'</div>'+
        '<h3>'+esc(p.q)+'</h3><div id="rlOpts">'+ord.map((x,k)=>'<button class="rl-opt" data-i="'+x.i+'">'+'ABC'[k]+') '+esc(x.t)+'</button>').join('')+'</div><div id="rlFb"></div>');
      root.querySelectorAll('.rl-opt').forEach(b=>b.onclick=()=>{if(ok)return;const c=+b.dataset.i===p.ok;tent++;
        if(c){ok=true;b.classList.add('ok');const g=tent===1?100:tent===2?50:25;pts+=g;if(tent===1)acertos++;q.done=1;done++;cp={x:q.x,y:q.y-42};hud();
          $('#rlFb').innerHTML='<h3>✔ +'+g+' pontos</h3><p>'+esc(p.expl)+'</p>'+(p.aviso?'<p class="rl-note">'+esc(p.aviso)+'</p>':'')+'<button class="rl-btn" id="rlC">'+(done>=N?'Ver a saída ▶':'Seguir ▶')+'</button>';
          tone(660,.1,.04,'triangle',muted);setTimeout(()=>tone(990,.18,.04,'triangle',muted),100);
          $('#rlC').onclick=()=>{ovClose();phase='obby';badge('🏅 BADGE: '+p.badge);chat('Sistema','Você ganhou o badge “'+p.badge+'”.',1);if(done>=N)chat('Sistema','Todos os badges! Vá até a saída rosa.',1)}}
        else{b.classList.add('no');tone(180,.18,.05,'sawtooth',muted);if(tent>=2)$('#rlFb').innerHTML='<p class="rl-note">Dica: '+esc(p.dica)+'</p>';if(tent>=3){root.querySelectorAll('.rl-opt').forEach(x=>{if(+x.dataset.i===p.ok)x.click()})}}})}
    function openFecho(){phase='fecho';K.l=K.r=K.j=0;const f=cfg.fecho;let ok=false,tent=0;const ord=f.opts.map((t,i)=>({t:t,i:i}));for(let i=ord.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ord[i],ord[j]]=[ord[j],ord[i]]}
      ovOpen('<h2>Intertextualidade</h2><p>'+esc(cfg.defin)+'</p><h3>'+esc(f.q)+'</h3>'+ord.map((x,k)=>'<button class="rl-opt" data-i="'+x.i+'">'+'ABC'[k]+') '+esc(x.t)+'</button>').join('')+'<div id="rlFb"></div><p class="rl-note">'+esc(cfg.aviso)+'</p>');
      root.querySelectorAll('.rl-opt').forEach(b=>b.onclick=()=>{if(ok)return;tent++;if(+b.dataset.i===f.ok){ok=true;b.classList.add('ok');const g=tent===1?100:50;pts+=g;if(tent===1)acertos++;hud();$('#rlFb').innerHTML='<h3>✔ +'+g+' pontos</h3><p>'+esc(f.expl)+'</p><button class="rl-btn" id="rlC">Voltar ao livro ▶</button>';$('#rlC').onclick=()=>{ovClose();finish(false)}}else{b.classList.add('no');tone(180,.18,.05,'sawtooth',muted);if(tent>=2){root.querySelectorAll('.rl-opt').forEach(x=>{if(+x.dataset.i===f.ok)x.click()})}}})}
    function finish(skip){if(closed)return;closed=true;clearInterval(chatTimer);startGlitch(true,()=>{cancelAnimationFrame(raf);window.removeEventListener('keydown',kd,true);window.removeEventListener('keyup',ku,true);root.remove();resolve({pts:skip?0:pts,acertos:acertos,total:N+1,pulou:!!skip,badges:done})});ovClose();phase='glitchOut'}
    $('#rlSkip').onclick=()=>{if(phase==='glitchOut')return;ovClose();K.l=K.r=K.j=0;finish(true)};
    /* entrada */
    function kd(e){if(phase!=='obby')return;const c=e.code;let h=1;if(c==='ArrowLeft'||c==='KeyA')K.l=1;else if(c==='ArrowRight'||c==='KeyD')K.r=1;else if(c==='Space'||c==='ArrowUp'||c==='KeyW')K.j=1;else h=0;if(h){e.preventDefault();e.stopImmediatePropagation()}}
    function ku(e){const c=e.code;if(c==='ArrowLeft'||c==='KeyA')K.l=0;else if(c==='ArrowRight'||c==='KeyD')K.r=0;else if(c==='Space'||c==='ArrowUp'||c==='KeyW')K.j=0}
    window.addEventListener('keydown',kd,true);window.addEventListener('keyup',ku,true);
    const hold=(id,k)=>{const b=$(id);if(!b)return;const on=e=>{e.preventDefault();K[k]=1};const off=e=>{e.preventDefault();K[k]=0};b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off)};hold('#rlL','l');hold('#rlR','r');hold('#rlJ','j');
    /* laço */
    function loop(ts){raf=requestAnimationFrame(loop);const dt=Math.min(.05,(ts-last)/1000||.016);last=ts;T+=dt;shake=Math.max(0,shake-dt);
      if(phase==='glitchIn'||phase==='glitchOut'){gT+=dt;const p=Math.min(1,gT/gDur);
        const inten=gOut?(p<.5?p*2:(1-p)*2):Math.sin(Math.min(1,p)*Math.PI)*.9+.1;
        glitchFrame(gOut?Math.max(.3,inten):inten,gOut?()=>{drawObby()}:null);
        const msg=ERR[Math.min(ERR.length-1,Math.floor(p*ERR.length))];$('#rlE').textContent=gOut?(p<.6?'◀ VOLTANDO AO LIVRO…':''):msg;
        if(Math.random()<.2)tone(80+Math.random()*1500,.05,.03,'square',muted);
        if(p>=1){$('#rlE').textContent='';if(gOut){gNext&&gNext()}else{phase='intro';ctx.fillStyle='#0b0620';ctx.fillRect(0,0,CW,CH);drawObby();dialog(cfg.intro,()=>{phase='obby';chat('Sistema','Bem-vindo ao Servidor 2026.',1);chat('Sistema','Chegue aos portais dourados.',1)})}}}
      else{if(phase==='obby')step(dt);drawObby()}}
    window.__rl={pl:pl,portals:portals,exitP:exitP,get phase(){return phase},get done(){return done},get pts(){return pts},plats:plats};
    startGlitch(false);raf=requestAnimationFrame(loop);hud();
  });
}
window.Realidade={play:play};
})();
