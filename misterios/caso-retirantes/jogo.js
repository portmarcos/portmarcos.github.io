/* Caso 12 · A Estrada dos Retirantes — motor. Seis cenas, 1 jogador ou dupla. ?teste=1 abre o menu de cenas (professor). */
(function(){
'use strict';
const D=window.RETIRANTES,$=id=>document.getElementById(id),W=960,H=540,cv=$('cv'),cx=cv.getContext('2d');
const TOUCH=('ontouchstart' in window&&matchMedia('(pointer:coarse)').matches)||/[?&]toque=1/.test(location.search),TESTE=/[?&]teste=1/.test(location.search);
if(TOUCH)$('game').classList.add('touch');
const SAVE='caso_retirantes_v1',ALB='album_personagens_v1';
const novo=()=>({nome:'',nome2:'',turma:'',gen:'m',duo:false,cena:0,done:[],score:0,quiz:{},trio:[],tese:'',provas:[],frases:{},pistas:[],finished:false,sent:false});
let S=novo();try{const s=JSON.parse(localStorage.getItem(SAVE));if(s&&s.done)S=Object.assign(novo(),s)}catch(e){}
const salvar=()=>{if(TESTE)return;try{localStorage.setItem(SAVE,JSON.stringify(S))}catch(e){}};
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+Math.random()*(b-a),emb=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const espera=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- arte ---------- */
const OR='../caso-originais/img/real/';
const SRC={bg0:'img/bg-encruzilhada.webp',bg1:'img/bg-estacao.webp',bg2:'img/bg-patrao.webp',bg3:'img/bg-rio.webp',bg4:'img/bg-cidade.webp',bg5:'img/bg-noite.webp',mapa:'img/mapa.webp',
 chico:'img/chico.webp',severino:'img/severino.webp',macabea:'img/macabea.webp',gente:'img/gente.webp',obj:'img/objetos.webp',placa:'img/placa.webp',roda:'img/roda.webp',patrao:'img/patrao.webp',trem:'img/trem.webp',
 detm:OR+'detetive.webp',detf:OR+'detetive-f.webp',fabiano:OR+'fabiano.webp',baleia:OR+'baleia.webp',guarda:OR+'guarda.webp',capanga:OR+'capanga.webp',fogo:OR+'engenho-fogueira.webp'};
const IM={};const carga=Promise.all(Object.keys(SRC).map(k=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[k]=i;r()};i.onerror=r;i.src=SRC[k]})));
const ART={chico:{w:230,h:302,s:.5,an:[1,2,3,2],par:0,pulo:1,fala:4},severino:{w:167,h:302,s:.5,an:[1,2,3,2],par:0,pulo:1,fala:4,baixa:5},macabea:{w:140,h:302,s:.5,an:[1,2,3,2],par:0,pulo:1,fala:4},
 fabiano:{w:230,h:459,s:.335,an:[1,2,3,4,5],par:0,pulo:1,fala:7},baleia:{w:210,h:137,s:.55,an:[1,2,3,4,5],par:0,pulo:9,baixa:8},detm:{w:192,h:204,s:.77,an:[0,1,2,3,4],par:5,pulo:7,baixa:16},detf:{w:188,h:231,s:.685,an:[0,1,2,3,4],par:5,pulo:7,baixa:16},
 guarda:{w:152,h:251,s:.62,an:[1,2,3,4,5],par:0},capanga:{w:162,h:216,s:.72,an:[1,2,3,2],par:0,inv:true},gente:{w:153,h:302,s:.5}};
function spr(k,f,x,y,dir,o){const i=IM[k],a=ART[k];if(!i)return;o=o||{};const s=a.s*(o.s||1);cx.save();cx.globalAlpha=o.a==null?1:o.a;
 if(o.sombra!==0){cx.fillStyle='rgba(20,10,4,.28)';cx.beginPath();cx.ellipse(x,(o.g||y)+1,k==='baleia'?48:34,6,0,0,7);cx.fill()}
 cx.translate(x,y);cx.rotate(o.r||0);cx.scale((dir<0)!==!!a.inv?-1:1,1);cx.drawImage(i,f*a.w,0,a.w,a.h,-a.w*s/2,-a.h*s+2,a.w*s,a.h*s);cx.restore()}
/* objetos.webp: 9 quadros de 179×182 (0 rede,1 panela,2 saco,3 santo,4 rabeca,5 arco,6 trouxa,7 caixote,8 papel) */
function objd(f,x,y,h,r,a){const i=IM.obj;if(!i)return;const s=h/182;cx.save();cx.globalAlpha=a==null?1:a;cx.translate(x,y);cx.rotate(r||0);cx.drawImage(i,f*179,0,179,182,-179*s/2,-182*s,179*s,182*s);if(f===4)cx.drawImage(i,5*179,0,179,182,-179*s/2+34*s,-182*s,179*s,182*s);cx.restore()}
function caixa(b){const i=IM.obj;if(!i)return;cx.drawImage(i,7*179+4,33,171,149,b.x-3,b.y-3,b.w+6,b.h+5)}
function fundo(k,cam,n){const i=IM[k];if(!i){cx.fillStyle='#3a2212';cx.fillRect(0,0,W,H);return}for(let t=0;t<(n||1);t++){const x=t*W-cam;if(x>W||x<-W)continue;cx.save();if(t%2){cx.translate(x+W,0);cx.scale(-1,1)}else cx.translate(x,0);cx.drawImage(i,0,0,W+1,H);cx.restore()}}
function txt(t,x,y,s,c,al,f){cx.font=(f||'600')+' '+s+"px 'Special Elite',Lora,serif";cx.textAlign=al||'center';cx.lineWidth=4;cx.lineJoin='round';cx.strokeStyle='rgba(20,10,4,.85)';cx.strokeText(t,x,y);cx.fillStyle=c||'#ffe9bd';cx.fillText(t,x,y)}
function balao(t,x,y){cx.font="600 17px Lora,serif";const w=cx.measureText(t).width+22;x=cl(x,w/2+6,W-w/2-6);cx.fillStyle='rgba(250,240,215,.96)';cx.strokeStyle='#5a3a1a';cx.lineWidth=2;cx.beginPath();cx.roundRect(x-w/2,y-30,w,30,9);cx.fill();cx.stroke();cx.beginPath();cx.moveTo(x-7,y-1);cx.lineTo(x,y+9);cx.lineTo(x+7,y-1);cx.fill();cx.fillStyle='#2c1a0c';cx.textAlign='center';cx.fillText(t,x,y-9)}

/* ---------- som ---------- */
let AC=null,mudo=false;try{mudo=localStorage.getItem('caso_mudo12')==='1'}catch(e){}
function som(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();Trilha.iniciar(AC);Trilha.mudo(mudo)}catch(e){}}if(AC&&AC.state==='suspended')AC.resume()}
function bip(f,d,v,t,f2){if(!AC||mudo)return;const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime;o.type=t||'triangle';o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(v||.08,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g);g.connect(AC.destination);o.start(n);o.stop(n+d+.02)}
const fx={pega(){bip(660,.12);setTimeout(()=>bip(990,.16),80)},erro(){bip(170,.28,.1,'sawtooth',90)},ok(){[523,659,784].forEach((f,i)=>setTimeout(()=>bip(f,.2),i*90))},pulo(){bip(260,.14,.05,'sine',480)},passo(){bip(90,.05,.03,'sine')},apito(){bip(720,.7,.05,'square',700);bip(905,.7,.04,'square',880)},zab(f){bip(f?70:110,.12,.14,'sine',45)}};
let ruido=null;function chiado(v){if(!AC)return;if(!ruido){const b=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;s.loop=true;f.type='bandpass';f.frequency.value=1700;f.Q.value=.6;g.gain.value=0;s.connect(f);f.connect(g);g.connect(AC.destination);s.start();ruido=g}ruido.gain.setTargetAtTime(mudo?0:v,AC.currentTime,.05)}

/* ---------- comandos ---------- */
const K={},T={};
const KM=[{l:['KeyA'],r:['KeyD'],u:['KeyW','Space'],d:['KeyS'],a:['KeyE']},{l:['ArrowLeft'],r:['ArrowRight'],u:['ArrowUp'],d:['ArrowDown'],a:['Enter','NumpadEnter','Period']}];
const TODAS=KM.flatMap(m=>Object.values(m).flat());
addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
 if(!$('dlg').classList.contains('hidden')){if(['Space','Enter','NumpadEnter','KeyE'].includes(e.code)){e.preventDefault();if(!e.repeat)$('dlg').click()}return}
 if(cena&&!pausa&&TODAS.includes(e.code))e.preventDefault();K[e.code]=true});
addEventListener('keyup',e=>{K[e.code]=false});addEventListener('blur',()=>{for(const k in K)K[k]=false;for(const k in T)T[k]=false});
[['bL','l'],['bR','r'],['bJ','u'],['bA','a']].forEach(([id,k])=>{const b=$(id),on=e=>{e.preventDefault();T[k]=true;b.classList.add('p')},off=e=>{e.preventDefault();T[k]=false;b.classList.remove('p')};b.addEventListener('pointerdown',on);['pointerup','pointercancel','pointerleave'].forEach(v=>b.addEventListener(v,off))});
$('game').addEventListener('contextmenu',e=>e.preventDefault());
const duo=()=>S.duo&&!TOUCH,ant=[{},{}];
function ler(n){const g=k=>{const ms=duo()?[KM[n]]:n?[]:KM;return ms.some(m=>m[k].some(c=>K[c]))||(!n&&!!T[k])};const i={l:g('l'),r:g('r'),u:g('u'),d:g('d'),a:g('a')};i.up=i.u&&!ant[n].u;i.ap=i.a&&!ant[n].a;ant[n]=i;return i}

/* ---------- interface ---------- */
let pausa=true,cena=null,toT=0;
function toast(t,s){const e=$('toast');e.innerHTML=t;e.classList.add('on');clearTimeout(toT);toT=setTimeout(()=>e.classList.remove('on'),(s||3)*1000)}
const calaToast=()=>{clearTimeout(toT);$('toast').classList.remove('on')};
function pontos(n){S.score=Math.max(0,S.score+n);$('hS').textContent=S.score;salvar()}
const obj=t=>{$('obj').innerHTML=t;$('obj').classList.toggle('hidden',!t)},hx=t=>{$('hX').innerHTML=t||'';$('hX').classList.toggle('hidden',!t)};
const ov=(h,cls)=>{$('tc').style.visibility='hidden';const o=$('ov');o.classList.remove('hidden');o.innerHTML='<div class="bx '+(cls||'')+'">'+h+'</div>';return o.firstChild},ovF=()=>{$('ov').classList.add('hidden');$('ov').innerHTML='';$('tc').style.visibility=''};
const ret=n=>'<div class="rt" style="background-position:'+(n*12.5)+'% 0"></div>';
const QUEM={det:['Detetive',4,'det'],chico:['Chico Bento',0,'bent'],fabiano:['Fabiano',6,'jd'],severino:['Severino',1,'rom'],macabea:['Macabéa',2,'capitu'],patrao:['Patrão',3,'juiz'],guarda:['Guarda',7,'ed'],todos:['Todos',1,'rom'],narr:['',-1,'narr']};
function falar(ls){pausa=true;calaToast();$('tc').style.visibility='hidden';const d=$('dlg');return new Promise(res=>{let i=0,iv=0;
 function mostra(){if(i>=ls.length){d.classList.add('hidden');d.onclick=null;$('tc').style.visibility='';if(window.Voz)Voz.parar();res();return}
  const [q,t]=ls[i],w=QUEM[q],rn=q==='det'&&S.gen==='f'?5:w[1];d.className=(q==='narr'?'narr':'')+(S.cena===5&&S.tese?' em-baixo':'');d.innerHTML=(rn>=0?ret(rn)+'<div class="nm">'+w[0]+'</div>':'')+'<p></p><span class="mais">'+(TOUCH?'toque':'Enter')+' ▸</span>';
  const p=d.querySelector('p');let n=0;clearInterval(iv);if(window.Voz&&!mudo)Voz.falar(w[2],t,S.gen);iv=setInterval(()=>{n+=2;p.textContent=t.slice(0,n);if(n>=t.length){clearInterval(iv);iv=0}},22);
  d.onclick=()=>{if(iv){clearInterval(iv);iv=0;p.textContent=t}else{i++;mostra()}}}
 mostra()})}
async function pergunta(n){pausa=true;const q=D.QUIZ[n];Trilha.baixo(true);return new Promise(res=>{let tent=0;
 const b=ov('<h2>'+(n<4?'Leitura da cena':'Comparação das quatro obras')+'</h2><p>'+q.q+'</p>'+q.a.map((a,i)=>'<button class="op" data-i="'+i+'"><b>'+'ABCDE'[i]+')</b> '+a+'</button>').join('')+'<div class="exp hidden" id="qe" role="status"></div><div class="row"><button class="btn hidden" id="qk">Continuar</button></div>');
 b.querySelectorAll('.op').forEach(o=>o.onclick=()=>{const i=+o.dataset.i,e=b.querySelector('#qe');e.classList.remove('hidden');
  if(i===q.c){o.classList.add('ok');b.querySelectorAll('.op').forEach(x=>x.disabled=true);const pt=tent===0?120:tent===1?60:30;if(S.quiz[n]==null){S.quiz[n]=tent===0?1:0;pontos(pt)}fx.ok();e.innerHTML='<b>Certo.</b> '+q.e;const k=b.querySelector('#qk');k.classList.remove('hidden');k.focus();k.onclick=()=>{ovF();Trilha.baixo(false);res()};k.scrollIntoView({block:'nearest'})}
  else{tent++;o.classList.add('no');o.disabled=true;fx.erro();e.innerHTML='<b>Ainda não.</b> '+q.d[i]+' Tente de novo.';e.scrollIntoView({block:'nearest'})}})})}
const caderno=()=>{const v=pausa;if(!$('ov').classList.contains('hidden')||!$('dlg').classList.contains('hidden'))return;pausa=true;
 const b=ov('<h2>Caderno</h2><p><b>Pergunta do caso:</b> '+D.pergunta+'</p>'+(S.pistas.length?'<h3>Pedaços de página</h3>'+S.pistas.map(i=>'<p>• '+D.PEDACOS[i].t+'</p>').join(''):'<p class="mut">Nenhum pedaço ainda.</p>')+(S.trio.length?'<h3>Na trouxa</h3><p>'+S.trio.map(k=>D.OBJ[k].n).join(', ')+'</p>':'')+'<h3>Comandos</h3><p>'+(D.CENAS[S.cena]||{ctl:''}).ctl+'</p>'+teclas()+'<div class="row"><button class="btn" id="cf">Voltar ao jogo</button><button class="btn sec" id="cs">Sair para o arquivo</button></div>');
 b.querySelector('#cf').onclick=()=>{ovF();pausa=v};b.querySelector('#cs').onclick=()=>{location.href='../index.html'}};
const teclas=()=>TOUCH?'<p class="mut">◀ ▶ andar · ▲ pular · botão redondo: ação'+(S.duo?' · em dupla, passem o aparelho a cada cena':'')+'</p>':S.duo?'<p class="mut"><b>Jogador 1:</b> A D andar, W ou Espaço pular, S baixar, E ação.<br><b>Jogador 2:</b> setas andar, pular e baixar, Enter ou ponto para ação.</p>':'<p class="mut">Setas ou A D andar · ↑, W ou Espaço pular · ↓ ou S baixar · E ou Enter ação</p>';
$('bCad').onclick=caderno;$('bSom').onclick=()=>{mudo=!mudo;Trilha.mudo(mudo);if(mudo&&window.Voz)Voz.parar();try{localStorage.setItem('caso_mudo12',mudo?'1':'0')}catch(e){}sB()};const sB=()=>$('bSom').textContent=mudo?'♪ ×':'♪';sB();
(function(){const b=$('bVoz');if(!window.Voz||!Voz.existe()){b.style.display='none';return}const u=()=>b.textContent=Voz.ativa()?'Voz ✓':'Voz ×';u();b.onclick=()=>{Voz.ligar(!Voz.ativa());u()}})();
['bCad','bSom','bVoz'].forEach(i=>$(i).addEventListener('click',()=>$(i).blur()));

/* ---------- corpo e física ---------- */
const VJ=640,GR=1360,det=()=>S.gen==='f'?'detf':'detm',det2=()=>S.gen==='f'?'detm':'detf';
const corpo=(k,x,g)=>({k,x,y:g,vx:0,vy:0,ch:true,dir:1,t:0,q:0,inv:0,baixo:false});
function mover(p,i,dt,o){ // o:{v,g,min,max,sol,pula}
 const v=o.v;let tx=(i.r?1:0)-(i.l?1:0);if(p.baixo)tx=0;if(p.q>0){p.q-=dt}else p.vx=tx*v;if(tx&&p.q<=0)p.dir=tx;
 if(i.up&&p.ch&&o.pula!==false&&!p.baixo){p.vy=-VJ;p.ch=false;fx.pulo()}
 const hw=o.hw||20,hh=o.hh||140;p.emp=null;p.x+=p.vx*dt;
 (o.sol||[]).forEach(s=>{if(p.x+hw>s.x&&p.x-hw<s.x+s.w&&p.y>s.y+6&&p.y-hh<s.y+s.h){const d=p.vx>0?1:p.vx<0?-1:(p.x<s.x+s.w/2?1:-1);if(d>0)p.x=s.x-hw;else p.x=s.x+s.w+hw;if(p.ch&&tx===d)p.emp=[s,d]}});
 p.x=cl(p.x,o.min||24,o.max||W-24);p.vy+=GR*dt;const ya=p.y;p.y+=p.vy*dt;p.ch=false;
 (o.sol||[]).forEach(s=>{if(p.vy>=0&&p.x+hw-3>s.x&&p.x-hw+3<s.x+s.w&&ya<=s.y+8&&p.y>=s.y){p.y=s.y;p.vy=0;p.ch=true}});
 if(p.y>=o.g){p.y=o.g;p.vy=0;p.ch=true}p.t+=dt*(Math.abs(p.vx)/21);if(p.inv>0)p.inv-=dt}
function quadro(p){const a=ART[p.k];if(p.baixo&&a.baixa!=null)return a.baixa;if(!p.ch)return a.pulo;return Math.abs(p.vx)>8?a.an[Math.floor(p.t)%a.an.length]:a.par}
const desP=(p,cam,o)=>{if(p.inv>0&&Math.floor(p.inv*12)%2)return;spr(p.k,o&&o.f!=null?o.f:quadro(p),p.x-cam,p.y,p.dir,Object.assign({g:o&&o.g},o))};
function seguir(p,al,dt,v,g,dist){const d=al.x-al.dir*(dist||85)-p.x;p.vx=Math.abs(d)>12?cl(d*4,-v,v):0;p.x+=p.vx*dt;if(p.vx)p.dir=Math.sign(p.vx);else p.dir=al.dir;p.y=g;p.ch=true;p.t+=dt*Math.abs(p.vx)/21}
const po=[];function poeira(n,f){for(let i=0;i<n;i++)po.push(f())}function desPo(dt,cam){for(let i=po.length-1;i>=0;i--){const q=po[i];q.x+=q.vx*dt;q.y+=q.vy*dt;q.l-=dt;if(q.l<=0){po.splice(i,1);continue}cx.globalAlpha=Math.min(1,q.l)*(q.a||.7);cx.fillStyle=q.c;cx.beginPath();cx.arc(q.x-(cam||0),q.y,q.r,0,7);cx.fill()}cx.globalAlpha=1}
const nomes=(a,cam)=>{if(!duo())return;a.forEach(([p,n,c])=>txt(n,p.x-cam,p.y-160,14,c))};
const seta=(x,y,t,c)=>{const b=Math.sin(t*5)*4;cx.fillStyle=c||'#ffd98a';cx.strokeStyle='#3a2212';cx.lineWidth=2;cx.beginPath();cx.moveTo(x-9,y-14+b);cx.lineTo(x+9,y-14+b);cx.lineTo(x,y+b);cx.closePath();cx.fill();cx.stroke()};

/* ---------- cenas ---------- */
const CEN=[];
/* 1 · encruzilhada */
CEN[0]=fim=>{const G=502,ps=[corpo(det(),420,G)];if(duo())ps.push(corpo(det2(),540,G));
 const fila=emb([0,1,2,3,4,5,6,7]),voa=[];let vento=1,vt=4,t=0,ac=false,prox=0;S.pistas=[];const cp={x:1100,d:-1,ativo:false,t:6,an:0};
 const solta=(id,x)=>voa.push({id,x:x!=null?x:(vento>0?-20:W+20),b:rnd(205,300),f:rnd(0,6),v:rnd(105,165),r:0,y:300,g:x!=null?1:0});
 for(let i=0;i<2;i++)solta(fila.pop(),rnd(80,880));voa.forEach(p=>p.g=0);obj('Pedaços: <b>0</b> de 8');
 return{musica:'estrada',up(dt){t+=dt;vt-=dt;if(vt<0){vento*=-1;vt=rnd(4,6.5);toast('O vento virou.',1.1)}
  if(Math.random()<.35)po.push({x:vento>0?-5:W+5,y:rnd(200,520),vx:vento*rnd(240,420),vy:rnd(-12,12),l:3.4,r:rnd(1,2.4),c:'#f2cf96',a:.55});
  ps.forEach((p,n)=>mover(p,ler(n),dt,{v:255,g:G}));
  voa.forEach(p=>{if(p.g>0)p.g-=dt;p.x+=vento*p.v*dt;p.y=p.b+Math.sin(t*1.7+p.f)*42;p.r=Math.sin(t*2.3+p.f)*.5;if(p.x<-40)p.x=W+30;if(p.x>W+40)p.x=-30});
  for(let i=voa.length-1;i>=0;i--){const p=voa[i];if(p.g>0)continue;if(ps.some(q=>Math.abs(q.x-p.x)<42&&p.y>q.y-186&&p.y<q.y-70)){voa.splice(i,1);S.pistas.push(p.id);fx.pega();pontos(25);toast('“'+D.PEDACOS[p.id].t+'”',4.2);obj('Pedaços: <b>'+S.pistas.length+'</b> de 8');if(fila.length)prox=2.6}}
  if(prox>0){prox-=dt;if(prox<=0&&fila.length&&voa.length<2){solta(fila.pop());if(fila.length&&voa.length<2)prox=1.6}}
  cp.t-=dt;if(!cp.ativo&&cp.t<0){cp.ativo=true;cp.d=Math.random()<.5?1:-1;cp.x=cp.d>0?-60:W+60;cp.t=.9;bip(140,.3,.08,'sawtooth')}
  if(cp.ativo&&cp.t<0){cp.x+=cp.d*215*dt;cp.an+=dt*9;if(cp.x<-90||cp.x>W+90){cp.ativo=false;cp.t=rnd(3.5,6)}
   ps.forEach(p=>{if(p.inv<=0&&Math.abs(p.x-cp.x)<38&&p.y>G-112){p.inv=1.6;p.q=.35;p.vx=cp.d*330;p.vy=-260;p.ch=false;fx.erro();if(S.pistas.length){const id=S.pistas.pop();solta(id,cl(p.x,60,900));voa[voa.length-1].b=280;toast('O homem de tinta arrancou um pedaço da sua mão!',2);obj('Pedaços: <b>'+S.pistas.length+'</b> de 8')}else toast('Pule por cima dele!',1.6)}})}
  if(S.pistas.length===8&&!ac){ac=true;setTimeout(fim,900)}},
 des(dt){fundo('bg0',0);const i=IM.placa;if(i)cx.drawImage(i,480-126,G-8-324,252,324);
  [['1930',404,-7+0,.13],['1938',566,0,-.13],['1955',404,0,-.02],['1977',560,0,.13]].forEach((a,n)=>{cx.save();cx.translate([421,533,413,520][n],[225,276,325,380][n]);cx.rotate([.13,-.15,0,.12][n]);cx.font="700 21px 'Special Elite',monospace";cx.textAlign='center';cx.fillStyle='#2a160a';cx.fillText(a[0],0,0);cx.restore()});
  spr('chico',0,110,G-12,1,{s:.95});spr('severino',0,240,G-16,1,{s:.95});spr('macabea',0,725,G-14,-1,{s:.95});spr('fabiano',0,840,G-12,-1,{s:.95});spr('baleia',6,905,G-4,-1);
  desPo(dt);voa.forEach(p=>{cx.save();cx.shadowColor='#ffe9a8';cx.shadowBlur=14;objd(8,p.x,p.y+22,46,p.r);cx.restore()});
  if(cp.ativo){if(cp.t>0)txt('!',cp.d>0?22:W-22,G-70,46,'#ff8a5a');else spr('capanga',ART.capanga.an[Math.floor(cp.an)%4],cp.x,G+4,cp.d)}
  ps.forEach(p=>desP(p,0,{g:G}));nomes([[ps[0],S.nome||'J1','#ffd98a'],...(ps[1]?[[ps[1],S.nome2||'J2','#a8dcff']]:[])],0)},
 auto(){return{ps,voa,cp}}}};

/* 2 · estação */
CEN[1]=fim=>{const G=452,MX=1920,p=corpo('chico',90,G),d=corpo(det(),30,G),A=88,L=102;let t=0,cam=0,rel=80,foi=false,saiu=0,ac=false,dica=0,riu=0;
 const pil=[{x:560,w:L,y:G-2*A,h:2*A},{x:1140,w:L,y:G-2*A,h:2*A}],cxs=[{x:330,w:L,y:G-A,h:A,min:200,max:560-L},{x:880,w:L,y:G-A,h:A,min:760,max:1140-L}];
 const os=[['rede',235,G],['farinha',611,G-2*A],['panela',800,G],['santo',1191,G-2*A],['rabeca',1470,G]].map(([k,x,y])=>({k,x,y,c:0}));
 const leva=()=>os.filter(o=>o.c);const pd=[p,d];
 const pega=(q,n)=>{const m=os.filter(o=>o.c===n+1);const perto=os.filter(o=>!o.c&&Math.abs(o.x-q.x)<58&&Math.abs(o.y-q.y)<40)[0];
  if(perto){if(leva().length>=3){toast('Só cabem três. Largue um objeto longe dos outros para trocar.',2.4);fx.erro();return}if(n&&m.length){toast('O detetive já achou esta pesada.',1.8);return}perto.c=n+1;fx.pega();toast('Na trouxa: '+D.OBJ[perto.k].n+' ('+leva().length+' de 3)',1.6)}
  else if(m.length){const o=m[m.length-1];o.c=0;o.x=q.x+q.dir*30;o.y=q.y;fx.passo();toast('Ficou no chão: '+D.OBJ[o.k].n,1.6)}};
 return{musica:'estacao',up(dt){t+=dt;const n=leva().length;obj('Na trouxa: <b>'+n+'</b> de 3 · siga até a estrada ▶');if(!foi){rel-=dt;hx('Trem: <b>'+Math.max(0,Math.ceil(rel))+'s</b>');if(rel<=0){foi=true;fx.apito();toast('O trem partiu. Não era para eles. Termine de arrumar a trouxa.',3.5);hx('O trem partiu')}else if(Math.ceil(rel)===20&&dica<1){dica=1;fx.apito();toast('O trem apita: faltam 20 segundos.',2)}}else saiu+=dt;
  const sol=[...pil,...cxs],i=ler(0),peso=os.filter(o=>o.c===1).length;mover(p,i,dt,{v:230-peso*26,g:G,max:MX-40,sol});p.empurra=false;
  if(p.emp&&cxs.includes(p.emp[0])){const c=p.emp[0],dd=p.emp[1],nx=cl(c.x+dd*105*dt,c.min,c.max);if(nx!==c.x){c.x=nx;p.empurra=true;p.t+=dt*3;if(Math.random()<.2)poeira(1,()=>({x:c.x+L/2,y:G,vx:rnd(-20,20),vy:-10,l:.6,r:3,c:'#d9bd8c'}));}}
  if(i.ap)pega(p,0);
  if(duo()){const j=ler(1);mover(d,j,dt,{v:235,g:G,max:MX-40,sol});if(d.emp&&cxs.includes(d.emp[0])&&t>riu){riu=t+6;toast('O detetive empurra. O caixote nem reparou. Chame o Chico Bento!',2.2)}if(j.ap)pega(d,1);if(Math.abs(d.x-p.x)>720){d.x=p.x-60;d.y=p.y}}
  else seguir(d,p,dt,240,G-10,95);
  cam=cl(p.x-W*.42,0,MX-W);
  if(p.x>MX-190&&!ac){if(n===3){ac=true;S.trio=leva().map(o=>o.k);pontos(140+(foi?0:60));salvar();setTimeout(fim,500)}else if(t>riu){riu=t+4;toast('Faltam '+(3-n)+' para completar a trouxa. Volte e escolha.',2.4)}}},
 des(dt){fundo('bg1',cam,2);
  /* trem no trilho do fundo, visível só no vão aberto e atrás dos postes */
  const tx=404+(foi?saiu*saiu*60:0);if(IM.trem&&tx<1260){cx.save();cx.beginPath();cx.rect(676-cam,150,568,216);cx.clip();cx.drawImage(IM.trem,tx-cam,264,834,100);cx.restore();
   if(Math.random()<.3&&tx<500)po.push({x:tx+765+rnd(-4,4),y:262,vx:rnd(-30,-5),vy:rnd(-40,-20),l:1.6,r:rnd(4,9),c:'#e9e4da',a:.35})}
  pil.forEach(b=>{caixa({x:b.x-cam,y:b.y+A,w:L,h:A});caixa({x:b.x-cam,y:b.y,w:L,h:A})});cxs.forEach(c=>{caixa({x:c.x-cam,y:c.y,w:L,h:A});if(Math.abs(p.x-c.x-L/2)<170&&c.x<c.max-2&&p.x<c.x)txt('empurre ▶',c.x+L/2-cam,c.y-12,16)});
  spr('gente',1,1835-cam,G+2,-1);spr('gente',3,1885-cam,G-6,-1);txt('ESTRADA ▶',1845-cam,G-172,18);
  os.forEach(o=>{if(!o.c){objd(D.OBJ[o.k].fr,o.x-cam,o.y+2,o.k==='santo'||o.k==='rabeca'?72:60);if(pd.some(q=>Math.abs(o.x-q.x)<58&&Math.abs(o.y-q.y)<40)){txt(D.OBJ[o.k].n,o.x-cam,o.y-92,16);seta(o.x-cam,o.y-74,t)}}});
  desPo(dt,cam);desP(d,cam,{g:duo()?G:G-10});desP(p,cam,{g:G,f:p.empurra?5:null});
  pd.forEach((q,n)=>os.filter(o=>o.c===n+1).forEach((o,i)=>objd(D.OBJ[o.k].fr,q.x-cam-q.dir*(24+i*4),q.y-58-i*30,40,-.1*q.dir)));nomes([[p,S.nome||'J1','#ffd98a'],[d,S.nome2||'J2','#a8dcff']],cam)},
 auto(){return{p,d,os,cxs,pil}}}};

/* 3 · conta do patrão */
CEN[2]=fim=>{let fase=0,dicas=0,t=0,cam=0,ac=false;const G=470,MX=1920;const b=corpo('baleia',150,G),d=corpo(det(),80,G);
 const ps=[210,470,720,980,1240,1500,1760],fr=[6,1,2,7,0,6,2],cert=emb(ps.map((_,i)=>i)).slice(0,3),pt=ps.map((x,i)=>({x,fr:fr[i],ok:cert.includes(i),fora:false,feito:false,p:0}));let ach=0,vaz=0,chei=0;const cps=[{x:610,a:560,b:900,d:1,an:0},{x:1400,a:1080,b:1640,d:-1,an:0}];
 const usadas=[];
 function conversa(r){const c=D.CONTA[r],f=$('fala');pausa=true;const pal=['Mulher…','Conta…','Diferente…'];
  if(r>=3){f.classList.add('hidden');$('tc').style.visibility='';return depois()}
  $('tc').style.visibility='hidden';f.classList.remove('hidden');
  f.innerHTML='<div class="pp"><b style="color:var(--amber2)">Patrão:</b> '+c.p+'</div><div class="mut" style="margin-top:.3em">Escolha o que Fabiano <b>quer</b> dizer. Palavras que ele tem:'+pal.map(p=>'<span class="pal'+(usadas.includes(p)?' x':'')+'">'+p.replace('…','')+'</span>').join('')+'</div>'+'<div class="tres">'+c.f.map((o,i)=>'<button class="op" data-i="'+i+'">“'+o[0]+'”</button>').join('')+'</div><div class="row"><span class="mut">Ou um gesto:</span>'+D.GESTOS.map((g,i)=>'<button class="btn sec" data-g="'+i+'">'+g[0]+'</button>').join('')+'</div>';
  const fecha=(diz,rea,bom)=>{f.innerHTML='<div class="mut" style="text-align:center">Fabiano consegue dizer:</div><div class="diz">'+diz+'</div><p style="text-align:center;margin-top:.3em">'+rea+(bom?' <b style="color:var(--amber2)">A Baleia percebe algo.</b>':'')+'</p><div class="row" style="justify-content:center"><button class="btn" id="fk">Continuar</button></div>';if(bom){dicas++;pontos(25)}bip(bom?240:150,.2);const k=$('fk');k.focus();k.onclick=()=>conversa(r+1)};
  f.querySelectorAll('.op').forEach(o=>o.onclick=()=>{const x=c.f[+o.dataset.i],gasta=usadas.includes(x[1]);let bom=x[2]&&!gasta;if(x[2]&&!gasta)usadas.push(x[1]);f.querySelectorAll('button').forEach(q=>q.disabled=true);
   const ws=x[0].split(' ');let k=0;const iv=setInterval(()=>{k+=2;o.innerHTML=ws.map((w,i)=>'<span style="opacity:'+(((i*7)%ws.length)<k?.08:1)+'">'+w+'</span>').join(' ');if(k>=ws.length+2){clearInterval(iv);fecha(gasta?'Hum.':x[1],gasta?'A palavra já foi gasta, e ele não acha outra.':c.r[bom?0:1],bom)}},90)});
  f.querySelectorAll('[data-g]').forEach(g=>g.onclick=()=>fecha('( gesto )',D.GESTOS[+g.dataset.g][1],false))}
 async function depois(){await falar([['narr','Três palavras, e nenhuma frase inteira. O patrão ganha a conversa antes de abrir a boca.']]);
  await new Promise(r=>{const x=ov('<h2>Trecho do livro</h2><div class="papel">“'+D.TRECHO.t+'”</div><p class="mut">'+D.TRECHO.f+'</p><p>O patrão rasgou um papel em três e mandou esconder. Fabiano não alcança. A <b>Baleia</b>, sim.'+(dicas?' Pelo que Fabiano arrancou da conversa, <b>'+dicas+'</b> '+(dicas>1?'lugares falsos já estão riscados':'lugar falso já está riscado')+'.':'')+'</p><p>'+D.CENAS[2].ctl+'</p>'+teclas()+'<div class="row"><button class="btn" id="go">Farejar</button></div>');x.querySelector('#go').focus();x.querySelector('#go').onclick=()=>{ovF();r()}});
  emb(pt.filter(q=>!q.ok)).slice(0,dicas).forEach(q=>q.fora=true);fase=1;obj('Pedaços do recibo: <b>0</b> de 3');pausa=false}
 return{musica:'estrada',semCtl:true,inicio(){conversa(0)},up(dt){t+=dt;if(!fase)return;const i=ler(0);const sn=i.a&&b.ch;b.baixo=sn||i.d;mover(b,i,dt,{v:300,g:G,max:MX-40,hh:60});
  const viv=pt.filter(q=>q.ok&&!q.feito);
  if(sn){chei+=dt;const pr=pt.filter(q=>!q.feito&&!q.fora&&Math.abs(q.x-b.x)<62)[0];
   if(pr){pr.p+=dt;if(pr.p>.75){pr.feito=true;if(pr.ok){ach++;fx.pega();pontos(40);toast('Pedaço '+ach+' do recibo!',1.6);obj('Pedaços do recibo: <b>'+ach+'</b> de 3')}else{toast(D.ACHADOS[vaz++%4],2.4);bip(200,.15)}}}
   const al=viv.slice().sort((x,y)=>Math.abs(x.x-b.x)-Math.abs(y.x-b.x))[0];if(al&&chei>.05){chei=0;const s=Math.sign(al.x-b.x)||1,di=Math.abs(al.x-b.x);po.push({x:b.x+b.dir*42,y:G-rnd(12,40),vx:s*(130+rnd(0,60)),vy:rnd(-14,6),l:cl(di/220,.35,1.5),r:rnd(3,6),c:di<260?'#ffb347':'#8fd0e8',a:.75})}}
  else pt.forEach(q=>{if(!q.feito)q.p=0});
  cps.forEach(c=>{c.x+=c.d*85*dt;c.an+=dt*6;if(c.x>c.b)c.d=-1;if(c.x<c.a)c.d=1;[b,...(duo()?[d]:[])].forEach(q=>{if(q.inv<=0&&Math.abs(q.x-c.x)<44&&q.y>G-105){q.inv=1.5;q.q=.4;q.baixo=false;q.vx=(q.x<c.x?-1:1)*380;q.vy=-240;q.ch=false;fx.erro();pontos(-5);toast(q===b?'A Brigada espantou a Baleia. Pule por cima!':'“Só estou passeando”, diz o detetive.',1.7)}})});
  if(duo()){const j=ler(1);mover(d,j,dt,{v:240,g:G,max:MX-40});if(j.ap){const pr=pt.filter(q=>!q.feito&&Math.abs(q.x-d.x)<60)[0];if(pr){pr.feito=true;if(pr.ok){ach++;fx.pega();pontos(40);toast('O detetive achou o pedaço '+ach+'!',1.6);obj('Pedaços do recibo: <b>'+ach+'</b> de 3')}else toast(D.ACHADOS[vaz++%4],2.2)}}}
  cam=cl(b.x-W*.45,0,MX-W);if(ach>=3&&!ac){ac=true;setTimeout(fim,1100)}},
 des(dt){fundo('bg2',cam,2);if(!fase){spr('fabiano',7,330,G+8,1,{f:7});if(IM.patrao){const h=165,w=174*h/426;cx.fillStyle='rgba(20,10,4,.28)';cx.beginPath();cx.ellipse(560,G+6,34,6,0,0,7);cx.fill();cx.drawImage(IM.patrao,560-w/2,G+8-h,w,h)}spr('baleia',6,235,G+10,1);spr(det(),5,130,G+4,1);return}
  spr('fabiano',0,70-cam,G-8,1);pt.forEach(q=>{objd(q.fr,q.x-cam,G+2,q.fr===7?66:58,0,q.feito||q.fora?.45:1);if(q.fora||(q.feito&&!q.ok))txt('✕',q.x-cam,G-66,24,'#ff9c7a');if(q.feito&&q.ok)objd(8,q.x-cam,G-52,34,.2);if(q.p>0&&!q.feito){cx.fillStyle='rgba(20,10,4,.8)';cx.fillRect(q.x-cam-26,G-80,52,9);cx.fillStyle='#ffd98a';cx.fillRect(q.x-cam-24,G-78,48*cl(q.p/.75,0,1),5)}});
  cps.forEach(c=>spr('capanga',ART.capanga.an[Math.floor(c.an)%4],c.x-cam,G+2,c.d));desPo(dt,cam);if(duo())desP(d,cam,{g:G});desP(b,cam,{g:G});nomes([[{x:b.x,y:b.y+70},S.nome||'J1','#ffd98a'],[d,S.nome2||'J2','#a8dcff']],cam)},
 auto(){return{b,pt,cps,get fase(){return fase}}}}};

/* 4 · rio dos Severinos */
CEN[3]=fim=>{const G=500,MX=2880,FIMX=2380,VC=88;const p=corpo('severino',330,G),d=corpo(det(),250,G);let cxx=330,t=0,anda=true,ft=2.4,desde=0,sus=0,cam=0,ac=false,gd=null,vez=0,pego=0,bz=0,nasc=0,av=false;
 const mem=[-300,-215,-130,95,180,265].map((o,i)=>({o,f:[1,0,2,3,4,5][i],y:rnd(-20,-10),b:i})).concat([{o:-60,f:-1,y:-24,b:7},{o:140,f:-1,y:-26,b:8}]);let resp=0;
 const troca=()=>{anda=!anda;desde=0;av=false;ft=anda?rnd(2.2,3.8):rnd(1.9,2.8);if(!anda){fx.zab(1);vez++;if(vez%2===1)gd={x:cxx-470,v:330}}else fx.zab()};
 return{musica:'rio',up(dt){t+=dt;ft-=dt;desde+=dt;if(ft<.5&&!av){av=true}if(gd&&ft<.3)ft=.3;if(ft<=0)troca();
  if(anda){cxx+=VC*dt;bz-=dt;if(bz<0){bz=.42;fx.zab(Math.random()<.5)}}
  const ctl=(q,i)=>{q.baixo=(i.a||i.d);mover(q,i,dt,{v:112,g:G,min:cxx-330,max:Math.min(MX-30,cxx+300),pula:false})};
  ctl(p,ler(0));const js=[p];if(duo()){ctl(d,ler(1));js.push(d)}else{const dx=cxx-150-d.x;d.vx=anda?VC:0;d.x+=(anda?VC:0)*dt+dx*dt*.8;d.baixo=!!gd&&Math.abs(gd.x-d.x)<150;d.t+=dt*(anda?4:0);d.dir=1}
  let sobe=0,mot='';js.forEach(q=>{const m=Math.abs(q.vx)>10;if(desde>.55&&ft>.0){if(anda&&!m&&!q.baixo){sobe+=26;mot='Todos andam!'}if(anda&&q.baixo){sobe+=26;mot='Levante e ande!'}if(!anda&&m){sobe+=60;mot='Pare!'}}if(gd&&Math.abs(gd.x-q.x)<105&&!q.baixo){sobe+=80;mot='Baixe a cabeça!'}});
  sus=cl(sus+(sobe?sobe:-20)*dt,0,100);obj((mot&&sus>8?'<b>'+mot+'</b>':anda?'▶ A fila anda':'■ A fila parou')+' · <b>'+Math.round(cl((cxx-330)/(FIMX-330),0,1)*100)+'%</b>');
  if(gd){gd.x+=gd.v*dt;if(gd.x>cxx+560)gd=null}
  if(sus>=100){pego++;sus=0;fx.erro();pontos(-10);cxx=Math.max(330,cxx-190);js.forEach(q=>{q.x=cxx-(q===d?150:0);q.vx=0});anda=true;ft=2.4;desde=0;gd=null;resp=2.6;toast('Guarda: “Nome?” — “Severino.” — “De novo, não!” A fila volta um pouco.',2.8)}
  if(resp>0)resp-=dt;else if(!anda&&desde<1.4&&vez%3===2&&!resp){resp=2}
  cam=cl(cxx-W*.48,0,MX-W);if(cxx>=FIMX&&!ac){ac=true;anda=false;Trilha.tocar('nascer');pontos(Math.max(80,200-pego*25));setTimeout(fim,1600)}if(ac)nasc=Math.min(1,nasc+dt*.6)},
 des(dt){fundo('bg3',cam,3);if(nasc>0||ac){const g=cx.createRadialGradient(2380-cam,210,20,2380-cam,210,620);g.addColorStop(0,'rgba(255,214,120,'+.6*nasc+')');g.addColorStop(1,'rgba(255,190,90,'+.12*nasc+')');cx.fillStyle=g;cx.fillRect(0,0,W,H)}
  const bob=(b)=>anda?Math.abs(Math.sin(t*6.5+b))*4:0;mem.forEach(m=>{const x=cxx+m.o-cam;if(m.f<0)spr('severino',anda?[1,2,3,2][Math.floor(t*4+m.b)%4]:0,x,G+m.y,1,{s:.96});else spr('gente',m.f,x,G+m.y-bob(m.b),1,{s:.97,g:G+m.y,r:anda?Math.sin(t*6.5+m.b)*.02:0})});
  desP(d,cam,{g:G});desP(p,cam,{g:G});if(!duo())seta(p.x-cam,G-166,t);else nomes([[p,S.nome||'J1','#ffd98a'],[d,S.nome2||'J2','#a8dcff']],cam);
  if(gd){spr('guarda',ART.guarda.an[Math.floor(t*10)%5],gd.x-cam,G+26,1,{s:1.08});if(vez%4===1)balao('Quem aqui é o Severino?',gd.x-cam,G-160)}else if(!anda&&vez%2===1&&desde>1.2){[-215,95,265].forEach((o,i)=>balao('Eu!',cxx+o-cam,G-172-i%2*12))}
  if(av&&ft>0&&ft<.5)txt(anda?'vai parar…':'vai andar…',W/2,124,24,'#ffd98a');
  cx.fillStyle='rgba(20,10,4,.75)';cx.fillRect(W/2-122,60,244,14);cx.fillStyle=sus>66?'#d8563a':sus>33?'#e3a84a':'#6fae5a';cx.fillRect(W/2-120,62,240*sus/100,10);txt('desconfiança',W/2,92,15)},
 auto(){return{p,d,get anda(){return anda},get gd(){return gd},get sus(){return sus},get cxx(){return cxx},get ft(){return ft}}}}};

/* 5 · Macabéa e o rádio */
CEN[4]=fim=>{const G=496,MX=1920,p=corpo('macabea',80,G),d=corpo(det(),20,G);let t=0,cam=0,esb=0,ps=[],nx=.6,fase=0,ac=false,fo=0;
 function radio(){fase=1;pausa=true;$('tc').style.visibility='hidden';hx('');obj('');Trilha.baixo(true);const r=$('rad');r.classList.remove('hidden');const est=[rnd(12,28),rnd(42,60),rnd(74,90)],ord=emb([0,1,2]);let val=50,seg=0,atual=-1,feitas=[],viva=true,ult=performance.now(),dr=null,hold={};
  r.innerHTML='<div class="r" id="rr"><img src="img/radio.webp" alt="Rádio de pilha com visor de sintonia"><i id="agulha"></i></div><div class="m"><p class="mut dica">'+(TOUCH?'Arraste o dedo sobre o rádio':'Arraste sobre o rádio ou use ◀ ▶')+' para girar o botão. A estação foge um pouco: <b>acompanhe</b> até o sinal encher.</p><div class="barra"><i id="sin"></i></div><div class="papel" id="chiado"></div><div id="quem"></div></div>';
  const R=$('rr'),ag=$('agulha'),ch=$('chiado');
  const setx=e=>{const b=R.getBoundingClientRect();val=cl(((e.clientX-b.left)/b.width-.02)/.96*100,0,100)};R.onpointerdown=e=>{if(atual>=0)return;dr=1;try{R.setPointerCapture(e.pointerId)}catch(x){}setx(e)};R.onpointermove=e=>{if(dr&&atual<0)setx(e)};R.onpointerup=R.onpointercancel=()=>dr=null;
  const sinais='·:∴~≈#%▒░';let quadroR=0;
  function lp(n){if(!viva)return;const dt=Math.min(.05,(n-ult)/1000);ult=n;t+=dt;if(atual<0){const l=K.ArrowLeft||K.KeyA,ri=K.ArrowRight||K.KeyD;val=cl(val+((ri?1:0)-(l?1:0))*26*dt,0,100);
    let mi=-1,md=99;est.forEach((e,i)=>{if(feitas.includes(i))return;const y=e+Math.sin(t*1.1+i*2)*4.2,di=Math.abs(val-y);if(di<md){md=di;mi=i}});const cla=cl(1-(md-1.6)/8,0,1);
    seg=cl(seg+(md<4?dt:-dt*.6),0,1.6);$('sin').style.width=seg/1.6*100+'%';ag.style.left=(52.5+val/100*61.5*.7)+'%';chiado(.05*(1-cla*.85));
    if(quadroR++%4===0){const tx=D.VOZES[ord[mi]].t;ch.textContent=tx.split('').map((c,i)=>c===' '?' ':((i*37)%100)/100<cla*.92?c:sinais[Math.floor(Math.random()*sinais.length)]).join('')}
    if(seg>=1.6)sintonizou(mi)}requestAnimationFrame(lp)}
  function sintonizou(i){atual=i;r.classList.add('ach');seg=0;chiado(.004);const v=D.VOZES[ord[i]];ch.textContent='“'+v.t+'”';fx.pega();if(window.Voz&&!mudo)Voz.falar(v.q==='macabea'?'capitu':v.q==='olimpico'?'jd':'narr',v.t);let er=0;
   const q=$('quem');q.innerHTML='<p style="margin-top:.6em"><b>Quem fala?</b></p>'+Object.keys(D.QUEM).map(k=>'<button class="op" data-k="'+k+'">'+D.QUEM[k]+'</button>').join('')+'<div id="qx"></div>';
   q.querySelectorAll('.op').forEach(o=>o.onclick=()=>{const bom=o.dataset.k===v.q;if(!bom){er++;o.classList.add('no');o.disabled=true;fx.erro();$('qx').innerHTML='<div class="exp">Não é essa voz. Repare no que ela quer e no que ela teme.</div>';return}
    o.classList.add('ok');q.querySelectorAll('.op').forEach(x=>x.disabled=true);pontos(er?20:45);feitas.push(i);fx.ok();$('qx').innerHTML='<div class="exp">'+v.e+'</div><div class="row"><button class="btn" id="rk">'+(feitas.length<3?'Próxima voz ('+feitas.length+' de 3)':'Desligar o rádio')+'</button></div>';$('rk').focus();$('rk').scrollIntoView({block:'nearest'});
    $('rk').onclick=()=>{q.innerHTML='';if(window.Voz)Voz.parar();if(feitas.length<3){atual=-1;r.classList.remove('ach')}else{viva=false;chiado(0);r.classList.add('hidden');r.innerHTML='';Trilha.baixo(false);fim()}}})}
  window.__radio={est,ir:v=>val=v,t:()=>t,feitas};requestAnimationFrame(lp)}
 return{musica:'cidade',up(dt){t+=dt;if(fase)return;const i=ler(0);const quer=(i.a||i.d);p.baixo=quer&&p.q<=0;fo=cl(fo+(p.baixo?dt*7:-dt*7),0,1);mover(p,i,dt,{v:185,g:G,max:MX-40,pula:false});
  if(duo()){const j=ler(1);mover(d,j,dt,{v:230,g:G,max:MX-40,pula:false})}else seguir(d,p,dt,230,G-6,100);
  nx-=dt;if(nx<0&&p.x<1560){nx=rnd(1.15,2.1);ps.push({x:cam+W+60,f:Math.floor(rnd(0,6)),v:rnd(150,235),b:rnd(0,6),bt:0})}
  ps.forEach(q=>{q.x-=q.v*dt;q.b+=dt;[p,...(duo()?[d]:[])].forEach(m=>{if(m.inv<=0&&Math.abs(q.x-m.x)<34&&!(m===p&&fo>.45)){m.inv=1;m.q=.35;m.vx=-300;fx.erro();if(m===p){esb++;const it=['Esbarrou e nem olhou.','Pediu licença ao poste. A ela, não.','“Desculpe”, disse Macabéa. Quem esbarrou não disse nada.'];toast(it[esb%3],1.7)}}})});ps=ps.filter(q=>q.x>cam-120);
  obj('Vá até o rádio no banco ▶');hx('Esbarrões: <b>'+esb+'</b> · Desculpas: <b>0</b>');cam=cl(p.x-W*.36,0,MX-W);if(p.x>1700&&!ac){ac=true;pontos(Math.max(40,90-esb*8));setTimeout(radio,500)}},
 des(dt){fundo('bg4',cam,2);const bx=1770-cam;if(IM.obj){caixa({x:bx-50,y:G-60,w:92,h:58})}if(imR.complete&&imR.naturalWidth)cx.drawImage(imR,bx-34,G-124,64,64);if(!fase)seta(bx,G-132,t);
  if(fo>0)spr('macabea',0,p.x-cam,p.y-fo*30,p.dir,{s:1-fo*.05,g:p.y-fo*30});desP(d,cam,{g:duo()?G:G-6});if(fo<=0)desP(p,cam,{g:G});ps.forEach(q=>spr('gente',q.f,q.x-cam,G+8-Math.abs(Math.sin(q.b*7))*4,-1,{g:G+8,s:1.02}));nomes([[p,S.nome||'J1','#ffd98a'],[d,S.nome2||'J2','#a8dcff']],cam)},
 auto(){return{p,get ps(){return ps},get fase(){return fase}}}}};
const imR=new Image();imR.src='img/radio.webp';

/* 6 · fogueira */
CEN[5]=fim=>{let t=0,fin=null,ft=0;const L=D.LIVROS,ks=Object.keys(L);
 const livro=(k,x)=>'<button class="lv" data-k="'+k+'">'+ret(L[k].ret)+'<b><i>'+L[k].obra+'</i></b><br><span class="mut">'+L[k].autor+', '+L[k].ano+'</span>'+(x||'')+'</button>';
 async function correr(){pausa=true;hx('');obj('Devolva as páginas');
  if(S.trio.length)await falar([['narr','Da estação, a trouxa trouxe três coisas. '+S.trio.map(k=>D.OBJ[k].v).join(' ')]]);
  for(const [n,k] of emb(ks).entries())await new Promise(r=>{let er=0;const pi=D.PEDACOS.filter(p=>p.l===k);const b=ov('<h2>Página '+(n+1)+' de 4: de que livro é?</h2><div class="papel">'+pi.map(p=>'… '+p.t).join('<br>')+'</div><div class="gr4" style="margin-top:.7em">'+ks.map(q=>livro(q)).join('')+'</div><div id="lx"></div>');
   b.querySelectorAll('.lv').forEach(o=>o.onclick=()=>{if(o.dataset.k===k){pontos(er?15:35);fx.ok();b.querySelectorAll('.lv').forEach(x=>x.disabled=true);o.style.borderColor='#9bd884';o.style.background='#2f5a27';b.querySelector('#lx').innerHTML='<div class="exp">A página volta para <i>'+L[k].obra+'</i>. O que a estrada tirou de '+L[k].nome+': '+L[k].perdeu.charAt(0).toLowerCase()+L[k].perdeu.slice(1)+'.</div><div class="row"><button class="btn" id="lk">Continuar</button></div>';const x=b.querySelector('#lk');x.focus();x.scrollIntoView({block:'nearest'});x.onclick=()=>{ovF();r()}}
    else{er++;o.disabled=true;o.style.opacity=.4;fx.erro();b.querySelector('#lx').innerHTML='<div class="exp"><b>'+L[o.dataset.k].nome+':</b> onde está isso no meu livro?</div>'}})});
  await tese();await pergunta(4);await final();await album();fim()}
 function tese(){obj('Defenda a sua tese');return new Promise(r=>{let te='',pv=[],er=0;const b=ov('');
  const des=(av)=>{const y=b.scrollTop;b.innerHTML='<h2>'+D.pergunta+'</h2><p><b>1. Sua tese.</b> A estrada tira…</p><div class="gr2" style="grid-template-columns:repeat(3,1fr)">'+Object.keys(D.TESES).map(k=>'<button class="op'+(te===k?' on':'')+'" data-t="'+k+'" aria-pressed="'+(te===k)+'"><b>'+D.TESES[k].t+'</b><br><span class="mut">'+D.TESES[k].d+'</span></button>').join('')+'</div><p style="margin-top:.7em"><b>2. Duas provas,</b> de livros diferentes, que sustentem a tese:</p><div class="gr2">'+D.PROVAS.map(p=>'<button class="op" style="margin:0" data-p="'+p.id+'"><span class="mut"><i>'+L[p.l].obra+'</i></span><br>'+p.t+'</button>').join('')+'</div>'+(av?'<div class="exp" role="status">'+av+'</div>':'')+'<div class="row"><button class="btn" id="tk"'+(te&&pv.length===2?'':' disabled')+'>Defender a tese</button></div>';
   b.querySelectorAll('[data-p]').forEach(o=>{const on=pv.includes(o.dataset.p);o.classList.toggle('on',on);o.setAttribute('aria-pressed',on);o.onclick=()=>{const id=o.dataset.p;if(on)pv=pv.filter(x=>x!==id);else{pv.push(id);if(pv.length>2)pv.shift()}des()}});
   b.querySelectorAll('[data-t]').forEach(o=>o.onclick=()=>{te=o.dataset.t;des()});b.querySelector('#tk').onclick=()=>{const P=pv.map(i=>D.PROVAS.find(x=>x.id===i));
    if(P[0].l===P[1].l){er++;fx.erro();return des('<b>Detetive:</b> duas provas do mesmo livro são uma testemunha que fala duas vezes. Traga outro livro.')}
    const f=P.find(x=>!x.v.includes(te));if(f){er++;fx.erro();return des('<b>'+L[f.l].nome+':</b> onde está isso no meu livro? “'+f.t+'” não mostra que a estrada tira <b>'+D.TESES[te].t+'</b>. Troque a prova ou a tese.')}
    S.tese=te;S.provas=pv.slice();pontos(Math.max(160,420-er*50));fx.ok();salvar();ovF();r()};b.scrollTop=av?b.scrollHeight:y};des()})}
 async function final(){fin=S.tese;ft=0;obj('');Trilha.tocar('nascer');await falar(D.FINAIS[fin]);await falar([['narr',D.TESES[fin].fim],['det','Caso encerrado. A bota nova também.']])}
 function album(){return new Promise(r=>{const b=ov('<h2>Álbum de personagens</h2><p>Você ganhou as quatro figurinhas da estrada. Complete cada uma com <b>uma frase sua</b> sobre o personagem.</p><div class="gr2">'+ks.map(k=>'<div class="fig">'+ret(L[k].ret)+'<div><b>'+L[k].nome+'</b><small><i>'+L[k].obra+'</i>, '+L[k].autor+', '+L[k].ano+'</small><input type="text" maxlength="140" data-f="'+k+'" aria-label="Sua frase sobre '+L[k].nome+'" placeholder="Para mim, '+L[k].nome+'…" value="'+esc(S.frases[k]||'')+'"></div></div>').join('')+'</div><div class="exp hidden" id="ax"></div><div class="row"><button class="btn" id="ak">Guardar no álbum</button></div>');let av=0;
  b.querySelector('#ak').onclick=()=>{b.querySelectorAll('[data-f]').forEach(i=>S.frases[i.dataset.f]=i.value.trim());const fa=ks.filter(k=>(S.frases[k]||'').length<8);if(fa.length&&!av){av=1;const x=b.querySelector('#ax');x.classList.remove('hidden');x.innerHTML='Falta a sua frase sobre '+fa.map(k=>L[k].nome).join(', ')+'. Escreva agora ou aperte de novo para seguir sem ela.';x.scrollIntoView({block:'nearest'});return}
   if(!fa.length)pontos(80);try{const a=JSON.parse(localStorage.getItem(ALB)||'{}');ks.forEach(k=>a[k]={nome:L[k].nome,obra:L[k].obra,autor:L[k].autor,ano:L[k].ano,frase:S.frases[k]||'',caso:12});if(!TESTE)localStorage.setItem(ALB,JSON.stringify(a))}catch(e){}salvar();ovF();r()}})}
 return{musica:'noite',semCtl:true,inicio:correr,sempre:true,up(){},des(dt){t+=dt;if(fin)ft+=dt;
  if(fin==='terra'&&ft>.2){cx.drawImage(IM.mapa||IM.bg5,0,0,W,H);const c=[[[190,150],[238,180],[205,203],[250,225],[338,236],[366,264],[430,272],[465,290]],[[170,505],[240,455],[330,425],[372,385],[368,355],[420,328],[465,290]],[[690,228],[640,240],[608,274],[560,290],[465,290]],[[645,428],[587,397],[568,358],[520,334],[465,290]]],fi=[[465,290],[500,236],[551,205],[530,165],[487,130],[540,103]];
   const lin=(q,k,l)=>{cx.beginPath();cx.moveTo(q[0][0],q[0][1]);let n=q.length-1,m=k*n;for(let i=1;i<=n;i++){if(m<=i-1)break;const f=Math.min(1,m-i+1),a=q[i-1],e=q[i];cx.lineTo(a[0]+(e[0]-a[0])*f,a[1]+(e[1]-a[1])*f)}cx.lineWidth=l;cx.stroke()};cx.lineCap=cx.lineJoin='round';cx.strokeStyle='rgba(255,190,60,.55)';const k=cl(ft/3,0,1),k2=cl((ft-3)/2,0,1);c.forEach(q=>lin(q,k,9));if(k2>0)lin(fi,k2,16);[['Chico Bento',120,160],['Fabiano',165,395],['Severino',800,215],['Macabéa',745,330]].forEach(n=>txt(n[0],n[1],n[2],19));return}
  fundo('bg5',0);const g=cx.createRadialGradient(480,430,20,480,430,430+Math.sin(t*7)*14);g.addColorStop(0,'rgba(255,170,70,.42)');g.addColorStop(1,'rgba(255,140,40,0)');cx.fillStyle=g;cx.fillRect(0,0,W,H);
  if(IM.roda)cx.drawImage(IM.roda,480-338,505-241,676,241);if(IM.fogo){const f=Math.floor(t*7)%4;cx.drawImage(IM.fogo,f*287,0,287,441,480-50,536-150,100,150)}spr('baleia',6,98,520,1);spr(det(),16,872,522,-1);
  if(Math.random()<.2)po.push({x:480+rnd(-15,15),y:420,vx:rnd(-12,12),vy:rnd(-70,-35),l:2.2,r:rnd(1,2.2),c:'#ffb75a'});desPo(dt);
  if(fin&&fin!=='terra'){cx.save();cx.globalAlpha=cl(ft,0,1);cx.translate(480,150);objd(8,0,122,240);const ns=fin==='palavra'?['Chico Bento','Fabiano','Severino','Macabéa']:['CHICO BENTO','FABIANO','SEVERINO','MACABÉA'];ns.forEach((n,i)=>{const a=cl(ft-1-i*.8,0,1);cx.globalAlpha=a;cx.fillStyle='#2c1a0c';cx.textAlign='center';cx.font=fin==='palavra'?"italic 700 22px 'Playfair Display',serif":"700 17px 'Special Elite',monospace";cx.save();cx.translate((i%2?6:-6)*(fin==='palavra'?1:0),-52+i*36);if(fin==='palavra')cx.rotate((i%2?-1:1)*.06);cx.fillText(n,0,0);cx.restore()});
   if(fin==='nome'&&ft>4.4){const q=ft-4.4;cx.globalAlpha=cl(1.6-q*.7,0,1);cx.translate(60*q,20*q*q);cx.rotate(-.3-q*.25);cx.strokeStyle=cx.fillStyle='#b0301c';cx.lineWidth=4;cx.strokeRect(-85,-22,170,40);cx.font="700 24px 'Special Elite',monospace";cx.fillText('CENSURADO',0,7)}cx.restore()}},
 auto(){return{}}}};

/* ---------- fluxo ---------- */
let ult=0;function laco(n){const dt=Math.min(.033,(n-ult)/1000||0);ult=n;if(cena){if(!pausa)cena.up(dt);cx.clearRect(0,0,W,H);cx.globalAlpha=1;cena.des(dt)}requestAnimationFrame(laco)}
async function abrir(n){S.cena=n;salvar();const C=D.CENAS[n];ovF();po.length=0;for(const k in K)K[k]=false;$('hud').classList.remove('hidden');$('hCena').innerHTML='<b>'+(n+1)+'/6</b><span class="nc"> '+C.t+'</span>';$('hS').textContent=S.score;hx('');obj(C.obj);$('bA').textContent=C.btn;$('bA').style.display=C.btn==='—'?'none':'';$('bJ').style.display=(n===3||n===4)?'none':'';$('tc').style.display=n===5?'none':'';
 pausa=true;let pronto=false;const o=await new Promise(res=>{const c=CEN[n](()=>{if(!pronto){pronto=true;fimCena(n)}});res(c)});cena=o;Trilha.tocar(o.musica);
 if(TOUCH&&S.duo&&n<5)toast('Agora é a vez de <b>'+esc(n%2?S.nome2||'jogador 2':S.nome||'jogador 1')+'</b>',3);
 await falar(C.ini);
 if(!o.semCtl)await new Promise(r=>{const b=ov('<h2>Cena '+(n+1)+' · '+C.t+'</h2><p class="mut">'+C.s+'</p><p>'+C.ctl+'</p>'+teclas()+'<div class="row"><button class="btn" id="go">Começar a cena</button></div>');b.querySelector('#go').focus();b.querySelector('#go').onclick=()=>{ovF();r()}});
 for(const k in K)K[k]=false;if(o.inicio)o.inicio();else pausa=false}
async function fimCena(n){pausa=true;const C=D.CENAS[n];hx('');if(C.fim)await falar(C.fim);if(n<5&&C.q!=null)await pergunta(C.q);if(!S.done.includes(n))S.done.push(n);salvar();if(n<5)abrir(n+1);else resultado()}
const pat=s=>s>=2200?'Inspetor(a)-chefe':s>=1700?'Detetive titular':s>=1100?'Investigador(a)':'Aprendiz de detetive';
function resultado(){S.finished=true;salvar();const L=D.LIVROS,q=Object.values(S.quiz).reduce((a,b)=>a+b,0);enviar(q);pausa=true;const P=S.provas.map(i=>D.PROVAS.find(p=>p.id===i)).filter(Boolean);
 const b=ov('<h1>Caso encerrado</h1><p>'+esc(S.nome)+(S.nome2&&S.duo?' e '+esc(S.nome2):'')+(S.turma?' · '+esc(S.turma):'')+' · <b>'+S.score+' pontos</b> · '+pat(S.score)+'</p><p><b>Questões certas de primeira:</b> '+q+' de 5</p><h3>'+D.pergunta+'</h3>'+(S.tese?'<p>A estrada tira <b>'+D.TESES[S.tese].t+'</b>. '+D.TESES[S.tese].d+'</p><ul style="margin-left:1.3em;line-height:1.5">'+P.map(p=>'<li><i>'+L[p.l].obra+'</i>: '+p.t+'</li>').join('')+'</ul>':'')+'<h3>Álbum da estrada</h3><div class="gr2">'+Object.keys(L).map(k=>'<div class="fig">'+ret(L[k].ret)+'<div><b>'+L[k].nome+'</b><small><i>'+L[k].obra+'</i>, '+L[k].autor+', '+L[k].ano+'</small><p style="margin:.3em 0 0">'+(esc(S.frases[k])||'<i>sem frase</i>')+'</p></div></div>').join('')+'</div><h3>Para escrever no caderno</h3><p>Em um parágrafo, responda à pergunta do caso usando a sua tese, as duas provas e a segunda metade dela: o que ninguém consegue tirar?</p><p class="mut">'+D.aviso+'</p><div class="row np"><button class="btn" id="im">Imprimir</button><button class="btn sec" id="de">Jogar de novo</button><a class="btn sec" style="text-decoration:none" href="../index.html">Arquivo de mistérios</a></div>');
 b.querySelector('#im').onclick=()=>print();b.querySelector('#de').onclick=()=>{const v=S;S=Object.assign(novo(),{nome:v.nome,nome2:v.nome2,turma:v.turma,gen:v.gen,duo:v.duo});salvar();abrir(0)}}
function enviar(q){if(S.sent||TESTE)return;S.sent=true;salvar();try{if(typeof SHEETS_URL==='undefined'||!SHEETS_URL)return;fetch(SHEETS_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify({atividade:'Caso 12 · A Estrada dos Retirantes',nome:S.nome+(S.duo&&S.nome2?' e '+S.nome2:''),turma:S.turma,acertos:q,total:5,pct:Math.round(q/5*100),abertas:'Tese: '+(S.tese?D.TESES[S.tese].t:'')+' | Provas: '+S.provas.map(i=>D.PROVAS.find(p=>p.id===i).t).join(' / ')+' | Frases: '+Object.keys(S.frases).map(k=>D.LIVROS[k].nome+': '+S.frases[k]).join(' / ')+' | Pontos: '+S.score})}).catch(()=>{})}catch(e){}}
function inicio(){const meio=S.done.length&&!S.finished;const b=ov('<h1>A Estrada dos Retirantes</h1><p class="mut">Caso nº 12 · <i>O Quinze</i>, <i>Vidas Secas</i>, <i>Morte e Vida Severina</i> e <i>A Hora da Estrela</i></p><p>Quatro retirantes de quatro livros se encontram numa encruzilhada. A pergunta do caso: <b>'+D.pergunta+'</b></p><div class="row"><input type="text" id="n1" maxlength="40" placeholder="Seu nome" aria-label="Seu nome" value="'+esc(S.nome)+'"><input type="text" id="tu" maxlength="30" placeholder="Turma" aria-label="Turma" style="width:9em" value="'+esc(S.turma)+'"><select id="ge" aria-label="Detetive"><option value="m">O detetive</option><option value="f"'+(S.gen==='f'?' selected':'')+'>A detetive</option></select></div><div class="row"><label><input type="checkbox" id="du"'+(S.duo?' checked':'')+'> Jogar em dupla</label><input type="text" id="n2" maxlength="40" placeholder="Nome da dupla" aria-label="Nome da dupla" class="'+(S.duo?'':'hidden')+'" value="'+esc(S.nome2)+'"><span class="mut hidden" id="dt">'+(TOUCH?'No celular, passem o aparelho a cada cena.':'Os dois jogam juntos, no mesmo teclado.')+'</span></div><div class="row"><button class="btn" id="go">'+(meio?'Continuar na cena '+(S.cena+1):S.finished?'Jogar de novo':'Começar')+'</button>'+(meio?'<button class="btn sec" id="ze">Do começo</button>':'')+(S.finished?'<button class="btn sec" id="ve">Ver meu resultado</button>':'')+'<a class="btn sec" style="text-decoration:none" href="../index.html">Arquivo de mistérios</a></div>'+(TESTE?'<div class="row"><b>Teste do professor:</b>'+D.CENAS.map((c,i)=>'<button class="btn sec" data-c="'+i+'">'+(i+1)+'. '+c.t+'</button>').join('')+'</div><p class="mut">No modo teste nada é salvo nem enviado à planilha.</p>':'')+'<p class="mut">'+D.aviso+'</p>');
 const q=s=>b.querySelector(s),at=()=>{q('#n2').classList.toggle('hidden',!q('#du').checked);q('#dt').classList.toggle('hidden',!q('#du').checked)};at();q('#du').onchange=at;
 const ler2=()=>{S.nome=q('#n1').value.trim();S.nome2=q('#n2').value.trim();S.turma=q('#tu').value.trim();S.gen=q('#ge').value;S.duo=q('#du').checked;som();salvar()};
 const zera=()=>{ler2();const v=S;S=Object.assign(novo(),{nome:v.nome,nome2:v.nome2,turma:v.turma,gen:v.gen,duo:v.duo})};
 const vai=async n=>{q('#go').disabled=true;q('#go').textContent='Carregando…';await carga;abrir(n)};
 q('#go').onclick=()=>{if(!q('#n1').value.trim()&&!TESTE){q('#n1').focus();q('#n1').placeholder='Escreva seu nome';return}if(meio){ler2();vai(S.cena)}else{zera();vai(0)}};if(q('#ze'))q('#ze').onclick=()=>{zera();vai(0)};if(q('#ve'))q('#ve').onclick=()=>{ler2();resultado()};
 b.querySelectorAll('[data-c]').forEach(o=>o.onclick=()=>{ler2();const n=+o.dataset.c;if(n===5&&!S.trio.length)S.trio=['rede','farinha','santo'];vai(n)})}
if(TESTE)S=novo();inicio();requestAnimationFrame(laco);
window.__c12={get cena(){return cena},get S(){return S},get pausa(){return pausa},K,abrir};
})();
