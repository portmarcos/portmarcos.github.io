/* Peças comuns da Sala: conversa com a planilha, avisos e utilidades */
window.SALA=(()=>{
const TESTE=/[?&]teste=1/.test(location.search)||!!window.SALA_TESTE,$=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const guarda={le:k=>{try{return JSON.parse(localStorage.getItem((TESTE?'teste-':'')+k))}catch(e){return null}},poe:(k,v)=>{try{v===null?localStorage.removeItem((TESTE?'teste-':'')+k):localStorage.setItem((TESTE?'teste-':'')+k,JSON.stringify(v))}catch(e){}}};
let tm;const aviso=(t,er)=>{let a=$('#av');if(!a){a=document.createElement('div');a.id='av';a.setAttribute('role','status');document.body.appendChild(a)}a.className=er?'er':'';a.textContent=t;clearTimeout(tm);tm=setTimeout(()=>a.textContent='',er?6500:3500)};
/* planilha própria da Sala; os outros resultados do portal seguem em SHEETS_URL (assets/js/config-sheets.js) */
const SALA_URL='https://script.google.com/macros/s/AKfycbz5y9Z1OBbxmLJ3y8gXH_9L6fV58i6NpSxbqThIREm69Rm6O0nEt6RmGDoJxjkvuffT/exec';
/* a planilha antiga gravaria lixo: só enviamos depois de confirmar que a versão com a Sala está ativa */
let pronta=false;
async function confere(){if(pronta||TESTE)return;let j=null;try{j=await(await fetch(SALA_URL+'?sala=1')).json()}catch(e){if(!navigator.onLine)throw Error('Sem internet. Confira a conexão e tente de novo.')}
 if(!j||!j.sala)throw Error('A Sala ainda não foi ativada na planilha do professor.');pronta=true}
async function pede(acao,d={}){const p={tipo:'sala',acao,...d};let r;
 if(TESTE)r=await window.salaServidorTeste(p);
 else{await confere();try{r=await(await fetch(SALA_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(p)})).json()}catch(e){throw Error(navigator.onLine?'A planilha demorou a responder. Tente de novo.':'Sem internet. Confira a conexão e tente de novo.')}}
 if(!r.ok){const e=Error(r.erro);e.sair=r.sair;throw e}return r}
/* trava o botão enquanto a planilha responde */
async function espera(b,f){const t=b&&b.textContent;if(b){b.disabled=true;b.textContent='Aguarde…'}try{return await f()}catch(e){aviso(e.message,1);if(e.sair&&window.salaSair)window.salaSair();return null}finally{if(b&&b.isConnected){b.disabled=false;b.textContent=t}}}
const PERIODOS=['1º trimestre','2º trimestre','3º trimestre'],num=t=>{const s=String(t??'').trim().replace(',','.');return /^\d+(\.\d+)?$/.test(s)?+s:null},br=n=>String(Math.round(n*100)/100).replace('.',',');
const hoje=()=>new Date().toLocaleDateString('sv',{timeZone:'America/Sao_Paulo'}),dia=d=>d?d.slice(8,10)+'/'+d.slice(5,7):'';
const quando=d=>d?dia(d)+(d.length>10?' às '+d.slice(11,16):''):'';
const prazo=d=>{if(!d)return '<span class="eti">Sem prazo</span>';const n=Math.round((Date.parse(d)-Date.parse(hoje()))/864e5);return n<0?'<span class="eti at">Venceu em '+dia(d)+'</span>':n===0?'<span class="eti hj">Entregar hoje</span>':n===1?'<span class="eti hj">Entregar amanhã</span>':'<span class="eti">Entregar até '+dia(d)+'</span>'};
if(TESTE){document.documentElement.dataset.teste=1;addEventListener('DOMContentLoaded',()=>{const d=document.createElement('div');d.className='te';const pf=/professor/.test(location.pathname);d.innerHTML='Modo de teste, sem planilha. <a href="'+(pf?'index.html?teste=1&turma=TESTE':'professor.html?teste=1')+'" style="color:inherit">Ver como '+(pf?'aluno':'professor')+'</a>';document.body.prepend(d)})}
/* manda um texto pelo app que a pessoa escolher (WhatsApp, por exemplo) ou copia */
const manda=async(tx,ok='Mensagem copiada. Cole no grupo da turma.')=>{try{if(navigator.share)await navigator.share({text:tx});else{await navigator.clipboard.writeText(tx);aviso(ok)}}catch(e){if(e.name!=='AbortError'){const d=document.createElement('div');d.className='resp';d.textContent=tx;$('#app').prepend(d);scrollTo(0,0);aviso('Copie a mensagem no alto da página.')}}};
const palavras=t=>(String(t).match(/[\p{L}\p{N}]+(?:[-'’][\p{L}\p{N}]+)*/gu)||[]).length,paragrafos=t=>String(t).split(/\n+/).filter(x=>x.trim()).length;
return{palavras,paragrafos,manda,PERIODOS,num,br,TESTE,$,$$,esc,guarda,aviso,pede,espera,hoje,dia,quando,prazo}})();
