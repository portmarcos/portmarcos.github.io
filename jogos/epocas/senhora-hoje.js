/* Senhora fora do livro: a história nos dias de hoje e o encontro com Brás Cubas. Tudo aqui é invenção do jogo, menos as falas com "Texto de…" (domínio público). */
Object.assign(CENAS,{
hoje:[
{tit:'Se fosse hoje',sub:'Invenção nossa: os mesmos personagens, no Brasil de agora.'},
{bg:'hoje',z:[14,45,1.5],mus:'hoje',w:700},
{d:'h-se-selfie',q:'Seixas',t:'Gente, luxo é um estado de espírito! O paletó está no link da bio.'},
{n:'Fernando Seixas tem 400 mil seguidores. Todo mundo quer a vida dele.'},
{z:[92,55,1.6],d:'h-se-susto',s:'msg',n:'Agora a câmera vira. A outra metade do quarto ninguém vê.',on:'PARCELADO!'},
{papel:'<b>Mensagens</b><br>Cartão: fatura vencida há 40 dias.<br>Mãe: filho, e o dinheiro que você pediu emprestado?<br>Loja: 7ª parcela do paletó.',n:'Ele compra para parecer rico. E precisa parecer rico para continuar vendendo.'},
{s:'msg',papel:'<b>Proposta</b><br>Namoro de fachada por um ano, só para as redes.<br>Pagamento: 1 milhão de reais.<br>O nome da contratante só aparece depois da assinatura.',d:'h-se-susto',n:'No meio dos boletos, chega um convite.'},
{p:'O contrato esconde quem está pagando. O que isso lembra no romance?',esc:[['O dote oferecido por Lemos, sem o nome da noiva','Isso. Cento e cinquenta anos depois, a cláusula é a mesma.',1],['A carta sem assinatura que Aurélia recebeu','A carta também esconde um nome, mas ela denuncia. Aqui é uma proposta, como a de Lemos.'],['O testamento do avô','O testamento traz nome e dinheiro às claras. Pense na visita de Lemos.']]},
{z:[16,45,1.5],d:'h-se-selfie',q:'Seixas',t:'Assinei! Vem novidade grande por aí, meus amores.'},
{d:null,bg:'estudio',z:[50,55,1.2],mus:'tenso',n:'No dia do anúncio, no estúdio, a contratante aparece.'},
{e:'h-au-celular',d:'h-se-susto',q:'Aurélia',t:'Oi, Fernando. Lembra de mim? Você terminou comigo por uma parceria de trinta mil.'},
{q:'Seixas',t:'Aurélia?! Era você?',fx:'treme'},
{e:'h-au-cruza',q:'Aurélia',t:'Era. Dizem que todo mundo tem um preço. Eu só quis saber o seu.',on:'CONTRATADO!'},
{q:'Seixas',t:'E o que a gente faz agora?'},
{e:'h-au-celular',q:'Aurélia',t:'Sorri. Estamos ao vivo.',s:'palmas'},
{p:'Mudou a época. O que continuou igual?',esc:[['A aparência vale dinheiro, e isso atrapalha o afeto','É o coração do romance. O salão virou tela, o dote virou contrato, e a pergunta é a mesma.',1],['Nada: hoje ninguém casa por interesse','Será? Pense em contratos, publicidade e relacionamentos de fachada.'],['Só os nomes','Os nomes ficaram, e a crítica de Alencar à vida de aparências também.']]}],
preco:[
{tit:'Amor tem preço?',sub:'Crossover: Brás Cubas, de Machado de Assis, recebe Aurélia e Seixas.'},
{bg:'estudio',z:[50,50,1.12],mus:'programa',s:'palmas',w:800},
{e:'br-fala',q:'Brás Cubas',la:'e',t:'Boa noite! Sou Brás Cubas, defunto autor. Morri em 1869 e, por isso, digo o que quero.'},
{e:'br-ri',q:'Brás Cubas',la:'e',t:'Também entendo do assunto de hoje. Escutem só o que escrevi sobre uma namorada.'},
{e:'br-fala',q:'Brás Cubas',la:'e',t:'Marcela amou-me durante quinze meses e onze contos de réis; nada menos.',l:'Texto de Memórias Póstumas de Brás Cubas'},
{d:'g-au-leque',q:'Aurélia',la:'d',t:'Onze contos? O senhor pagou barato. Eu paguei cem.',s:'palmas'},
{e:'br-pensa',q:'Brás Cubas',la:'e',t:'E a senhora ficou com raiva. Eu fiz as contas e mandei imprimir.'},
{e:'br-aponta',d:'g-se-abre',q:'Brás Cubas',la:'e',t:'E o senhor, seu Seixas? Como é ser a mercadoria?'},
{e:'br-pensa',d:'se-digno',q:'Seixas',la:'d',t:'É trabalhar onze meses para se comprar de volta.'},
{e:'br-fala',q:'Brás Cubas',la:'e',t:'Vamos ao ar com as perguntas! Quem manda nas câmeras é você, aí do outro lado.',s:'vinheta'}]});
JOGOS.programa=(()=>{const {S,musica,jogo,mist,SV,salva,T}=M;
const CAM={au:['Aurélia','g-au-cruza','g-au-leque'],se:['Seixas','se-vergonha','g-se-abre'],le:['Lemos','lemos','lemos'],em:['D. Emília','emilia','emilia']};
/* [pergunta, câmera certa, fala, é texto do livro?, legenda certa, legendas erradas] */
const RO=[
['Quem aqui dava preço aos rapazes, rindo, no meio do baile?','au','Eu tenho dinheiro para pagar um marido de maior preço.',1,'Ela usa a língua do mercado para zombar de quem a trata como mercadoria',['Ela procura o noivo mais rico do salão','Ela acha que amor e dinheiro são a mesma coisa']],
['Quem levou a proposta e escondeu o nome da noiva?','le','Não tenho autorização para declarar, senão depois de fechado nosso contrato.',1,'Casamento tratado como negócio: proposta, segredo e contrato',['O tutor quer proteger o coração da sobrinha','O tutor tenta impedir o casamento']],
['Quem deu a própria honra como garantia num recibo?','se','Empenho minha pessoa e minha honra.',1,'Ele se coloca no lugar do objeto empenhado: vira a mercadoria',['Ele promete ser um marido fiel','Ele desconfia do tutor e exige garantias']],
['Quem mandou a filha para a janela, com medo de deixá-la sozinha?','em','Quando eu faltar, quem vai cuidar de você?',0,'Para a moça pobre daquele tempo, casar era quase a única proteção',['A mãe quer que a filha fique famosa','A mãe não confia no caráter da filha']],
['Quem foi trocada por um dote de trinta contos?','au','Eis o que não tinha o direito de fazer, e que jamais lhe podia perdoar!',1,'O que fere não é só perder o amor, é ter sido trocada por dinheiro',['O que fere é Adelaide ser mais bonita','O que fere é o dote ser pequeno para Seixas']],
['Quem trabalhou onze meses para deixar de ter dono?','se','Reassumi a minha liberdade, e a posse de mim mesmo.',1,'O trabalho devolve a ele a dignidade que o luxo tinha levado',['O casamento rico salva o rapaz da pobreza','Ele se vinga de Aurélia ficando com o dinheiro']]];
return fim=>{const G=jogo('estudio');musica('programa');let i=0,au=50,para=null;
const ini=()=>{i=0;au=50;G.intro('No ar','<p>Você dirige o programa. Brás Cubas pergunta, e você corta para a câmera de quem tem a resposta.</p><p>Depois, escolha a legenda que explica a fala. Acertar sobe a audiência. Demorar derruba.</p>','Entrar no ar',()=>{S.vinheta();per()})};
const pinta=t=>{G.hud('Audiência: '+Math.round(au)+' pontos')};
const caiu=()=>{if(au>12)return false;para&&para();musica(null);G.fim('Saímos do ar','<p>A audiência despencou. Brás Cubas achou graça: morto, ele não perde o emprego.</p>','Tentar de novo',()=>{musica('programa');ini()});return true};
function per(){const z=RO[i];let t=16,ok=0;pinta();G.j.innerHTML='<div class="cart perg"><img src="img/g/br-aponta.webp" alt=""><p aria-live="polite">“'+z[0]+'”</p></div><div class="tempo"><u></u></div><div class="mesa">'+mist(Object.keys(CAM)).map((k,n)=>'<button class="mon" data-c="'+k+'" data-certa="'+(k===z[1]?1:0)+'"><img src="img/g/'+CAM[k][1]+'.webp" alt=""><b>Câmera '+(n+1)+'</b><span>'+CAM[k][0]+'</span></button>').join('')+'</div>';
 para=G.laco(dt=>{if(ok)return;t-=dt;G.$('.tempo u').style.width=Math.max(0,t/16*100)+'%';if(t<0){au-=dt*3;pinta();caiu()}});
 G.$$('[data-c]').forEach(b=>b.onclick=()=>{if(ok)return;if(b.dataset.c!==z[1]){b.disabled=true;b.classList.add('fora');au-=9;S.no();pinta();caiu();return}ok=1;para();au=Math.min(100,au+5+Math.max(0,t/2));S.ok();legenda(z)})}
function legenda(z){pinta();const c=CAM[z[1]];G.j.innerHTML='<div class="telao"><img class="jb" src="img/g/'+c[2]+'.webp" alt=""><div class="vivoar">Ao vivo</div><div class="gc"><b>'+c[0]+'</b><p>“'+z[2]+'”</p>'+(z[3]?'<small>Texto do livro</small>':'')+'</div></div><div class="cart"><p>Qual legenda vai para a tela?</p></div><div class="ops">'+mist([z[4],...z[5]]).map(x=>'<button data-g="'+(x===z[4]?1:0)+'">'+x+'</button>').join('')+'</div>';const f=G.$('.telao .jb');setTimeout(()=>{const b=f&&f._b;if(!b)return;b.fala(true);let n=0;const q=setInterval(()=>{b.boca(Boneco.letra(z[2][n++]||' '));if(n>z[2].length||!b.c.isConnected){clearInterval(q);b.fala(false)}},45)},300);
 let er=0;G.$$('[data-g]').forEach(b=>b.onclick=()=>{if(b.dataset.g==='1'){G.$$('[data-g]').forEach(x=>x.disabled=true);b.classList.add('certo');au=Math.min(100,au+(er?2:9));S.palmas();pinta();G.espera(()=>{i++;i<RO.length?per():final()},1500)}else{er++;b.disabled=true;b.classList.add('erro');au-=7;S.no();pinta();caiu()}})}
function final(){G.hud('Última pergunta. Audiência: '+Math.round(au));const C='Brás conta a própria mesquinharia e não muda. Seixas se arrepende e recomeça',E=['Brás casou por amor, e Seixas por dinheiro','Nenhuma: os dois terminam ricos e casados'];
 G.j.innerHTML='<div class="telao"><img class="jb" src="img/g/br-pensa.webp" alt=""><div class="vivoar">Ao vivo</div><div class="gc"><b>Brás Cubas</b><p>“E entre mim e o Seixas, qual é a diferença?”</p></div></div><div class="ops">'+mist([C,...E]).map(x=>'<button data-g="'+(x===C?1:0)+'">'+x+'</button>').join('')+'</div>';
 G.$$('[data-g]').forEach(b=>b.onclick=()=>{if(b.dataset.g!=='1'){b.disabled=true;b.classList.add('erro');S.no();return}S.vinheta();S.palmas();SV.f.programa=Math.round(au);salva();musica(null);G.fim('Fim de programa','<p>Audiência final: <b>'+Math.round(au)+' pontos</b>.</p><p>No <b>Romantismo</b> de Alencar, o dinheiro corrompe, mas o amor regenera. No <b>Realismo</b> de Machado, ninguém é salvo: o narrador ri de si e de nós.</p><p>Essa comparação rende um bom parágrafo no ENEM.</p>','Concluir',fim)})}
ini()}})();
