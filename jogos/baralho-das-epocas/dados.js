/* O Baralho das Épocas — conteúdo. Para criar uma época nova, copie o formato de EPOCAS[0].
   TRECHOS: só obras em domínio público, conferidos em edições digitais em dez/2026 (confira na edição da escola antes de usar em prova).
   Obras com direitos autorais (Bandeira, Drummond, Cecília, Clarice, João Cabral, Nelson Rodrigues, Gullar, Leminski, Raduan): NÃO colar trechos; usar só perguntas e paráfrases. */
window.CARTAS={
/* LEITURAS: figuras (servem em toda época) */
antitese:{n:'Antítese',t:'leitura',d:'Aproxima ideias opostas: luz e noite, tudo e nada.'},
metafora:{n:'Metáfora',t:'leitura',d:'Diz uma coisa por meio de outra, sem “como”.'},
comparacao:{n:'Comparação',t:'leitura',d:'Aproxima duas coisas com “como”, “qual”, “tal”.'},
hiperbole:{n:'Hipérbole',t:'leitura',d:'Exagera de propósito para dar força.'},
gradacao:{n:'Gradação',t:'leitura',d:'Põe palavras em escada: cresce ou diminui.'},
ironia:{n:'Ironia',t:'leitura',d:'Diz algo para fazer entender o contrário ou debochar.'},
/* Barroco */
efemero:{n:'Tempo que foge',t:'leitura',ep:0,d:'Tudo passa: beleza, luz e vida duram pouco.'},
fe:{n:'Culpa e fé',t:'leitura',ep:0,d:'Pecado, perdão, a alma diante de Deus.'},
critica:{n:'Crítica',t:'leitura',ep:0,d:'Aponta o defeito de uma cidade, de um grupo ou de um costume.'},
jogo:{n:'Jogo de ideias',t:'leitura',ep:0,d:'Brinca com palavras (cultismo) ou com o raciocínio (conceptismo).'},
/* Arcadismo */
bucolico:{n:'Vida no campo',t:'leitura',ep:1,d:'Pastores, gado e flores: a natureza como refúgio simples.'},
carpe:{n:'Carpe diem',t:'leitura',ep:1,d:'Aproveitar o agora, porque o tempo não espera.'},
amada:{n:'Musa idealizada',t:'leitura',ep:1,d:'A pessoa amada aparece perfeita, quase divina.'},
epico:{n:'Tom épico',t:'leitura',ep:1,d:'Herói, perigo e grandes feitos, em linguagem elevada.'},
/* Romantismo */
patria:{n:'Amor à pátria',t:'leitura',ep:2,d:'A terra natal é única, melhor que qualquer outra.'},
mal:{n:'Mal do século',t:'leitura',ep:2,d:'Tédio, desilusão e ideia de morte.'},
infancia:{n:'Fuga ao passado',t:'leitura',ep:2,d:'Saudade de um tempo que não volta.'},
denuncia:{n:'Voz social',t:'leitura',ep:2,d:'Denuncia a injustiça ou chama à mudança.'},
/* APOIOS */
nota:{n:'Nota de rodapé',t:'apoio',c:1,d:'Ganhe {7} de proteção.',v:7,up:4},
marca:{n:'Grifo dourado',t:'apoio',c:0,d:'A próxima leitura certa causa +{6} de dano.',v:6,up:4},
dicionario:{n:'Dicionário',t:'apoio',c:1,d:'Revela uma leitura que serve ao trecho e compra 1 carta. Ganhe {2} de proteção.',v:2,up:4},
releitura:{n:'Releitura',t:'apoio',c:0,d:'Descarte a mão e compre {4} cartas. Some depois de usada.',v:4,up:1,some:1},
recitar:{n:'Em voz alta',t:'apoio',c:1,d:'Causa {4} de dano, mais 3 por acerto seguido.',v:4,up:3},
suspiro:{n:'Suspiro',t:'praga',c:1,d:'Não faz nada. Gaste 1 de tinta para tirá-lo do baralho.',some:1},
/* OBRAS: raras */
boca:{n:'Boca do Inferno',o:'Gregório de Matos',t:'obra',ep:0,c:1,d:'Neste duelo, Ironia e Crítica certas causam +{8} de dano. Some depois de usada.',v:8,up:4,some:1},
sermao:{n:'Sermão da Sexagésima',o:'Padre Antônio Vieira',t:'obra',ep:0,c:1,d:'Olhos, espelho e luz: compre {3} cartas e ganhe 1 de tinta.',v:3,up:1},
marilia:{n:'Marília de Dirceu',o:'Tomás Antônio Gonzaga',t:'obra',ep:1,c:1,d:'Recupere {5} de memória e ganhe 5 de proteção. Some depois de usada.',v:5,up:3,some:1},
caramuru:{n:'Caramuru',o:'Santa Rita Durão',t:'obra',ep:1,c:2,d:'O trovão do arcabuz: {17} de dano direto.',v:17,up:6},
exilio:{n:'Primeiros Cantos',o:'Gonçalves Dias',t:'obra',ep:2,c:0,d:'Tudo volta para a terra natal: traga {2} leituras do descarte para a mão.',v:2,up:1},
lira:{n:'Lira dos Vinte Anos',o:'Álvares de Azevedo',t:'obra',ep:2,c:0,d:'Perca 3 de memória e ganhe {2} de tinta.',v:2,up:1},
primaveras:{n:'As Primaveras',o:'Casimiro de Abreu',t:'obra',ep:2,c:1,d:'Neste duelo, cada trecho restaurado devolve {3} de memória. Some depois de usada.',v:3,up:2,some:1},
navio:{n:'O Navio Negreiro',o:'Castro Alves',t:'obra',ep:2,c:2,d:'Causa {8} de dano, mais 5 por trecho restaurado neste duelo.',v:8,up:5},
ursula:{n:'Úrsula',o:'Maria Firmina dos Reis',t:'obra',ep:2,c:1,d:'Ganhe {8} de proteção. Se for atacado neste turno, o inimigo sofre {8}.',v:8,up:4},
espumas:{n:'Espumas Flutuantes',o:'Castro Alves',t:'obra',ep:2,c:1,d:'Neste duelo, toda leitura certa causa +{3} de dano. Some depois de usada.',v:3,up:2,some:1}
};
window.INIMIGOS={
traca:{n:'Traça de Estante',f:'Come livro e não lê uma linha.',hp:62,atk:9,plano:['a','a','roi']},
borrao:{n:'Borrão',f:'Onde ele pisa, a palavra some.',hp:68,atk:10,plano:['borra','a','a']},
resumo:{n:'Resumo Pronto',f:'“Nem precisa ler, eu te conto!” E conta errado.',hp:66,atk:10,plano:['mente','a','def']},
achismo:{n:'Achismo',f:'Fala alto para ninguém notar que não leu.',hp:72,atk:8,plano:['a','cresce','a']},
espelho:{n:'O Espelho Partido',chefe:1,f:'Metade luz, metade sombra. Todo turno, ele muda de lado.',hp:150,atk:13,plano:['a','def','a','borra']},
cobrador:{n:'O Cobrador do Quinto',chefe:1,f:'De cada cinco cartas, uma é da Coroa.',hp:165,atk:14,plano:['a','a','quinto','def']},
mal:{n:'O Mal do Século',chefe:1,f:'Suspira tanto que o ar fica pesado.',hp:180,atk:14,plano:['suspira','a','a','borra']}
};
/* k: leituras que servem → por quê. lac: lacuna da Oficina (palavra certa + duas trocas + comentário). dica: aparece quando a leitura não serve. */
const GM='Gregório de Matos',PV='Padre Antônio Vieira, Sermão da Sexagésima',MD='Tomás Antônio Gonzaga, Marília de Dirceu',CD='Santa Rita Durão, Caramuru',GD='Gonçalves Dias, Canção do Exílio',CA='Castro Alves, O Navio Negreiro',UR='Maria Firmina dos Reis, Úrsula';
window.EPOCAS=[
{id:'barroco',n:'Barroco',s:'século XVII',bg:'img/bg-barroco.webp',cor:'#c8952e',chefe:'espelho',fr:'Um mundo dividido entre a luz e a sombra, o céu e a terra.',
 obras:['Poemas satíricos e líricos, de Gregório de Matos','Sermões, de Padre Antônio Vieira'],
 entrada:'Salvador é a capital da colônia. Nas igrejas há ouro; nas ruas, dívida e fofoca. O Esquecimento entrou aqui e está apagando os versos.',
 trechos:[
 {id:'b1',t:'Nasce o Sol, e não dura mais que um dia,\nDepois da Luz se segue a noite escura',a:GM,k:{antitese:'Luz e noite escura se opõem.',efemero:'O Sol “não dura mais que um dia”.'},dica:'Repare nos opostos e no que acaba depressa.',lac:{w:'noite',o:['manhã','festa'],e:'A Luz pede o seu contrário: é a antítese que move o soneto.'}},
 {id:'b2',t:'Em tristes sombras morre a formosura',a:GM,k:{metafora:'A beleza “morre” em “sombras”: não é morte ao pé da letra.',efemero:'Até a beleza acaba.'},dica:'Formosura morre mesmo? E o que acontece com ela?'},
 {id:'b3',t:'Em terra, em cinza, em pó, em sombra, em nada.',a:GM,k:{gradacao:'Da terra ao nada: cada palavra é menor que a anterior.',efemero:'É o destino da beleza que passa.'},dica:'Leia as palavras como degraus. Para onde a escada vai?',lac:{w:'nada',o:['ouro','flor'],e:'A escada desce: terra, cinza, pó, sombra. O último degrau é o vazio.'}},
 {id:'b4',t:'A cada canto um grande conselheiro,\nQue nos quer governar cabana e vinha',a:GM,k:{ironia:'“Grande conselheiro” é deboche: ele é só intrometido.',critica:'O alvo são os moradores que cuidam da vida alheia.'},dica:'Esse “grande” é elogio mesmo?'},
 {id:'b5',t:'Não sabem governar sua cozinha,\nE podem governar o mundo inteiro.',a:GM,k:{antitese:'Cozinha e mundo inteiro: o pequeno contra o enorme.',ironia:'“Podem governar o mundo” quer dizer que não podem.',critica:'Ataca quem dá palpite em tudo e não cuida do que é seu.'},dica:'Compare o tamanho da cozinha e o do mundo.',lac:{w:'cozinha',o:['igreja','cidade'],e:'Quanto menor o lugar, maior o ridículo de quem quer mandar no mundo.'}},
 {id:'b6',t:'Pequei, Senhor; mas não porque hei pecado,\nDa vossa alta clemência me despido',a:GM,k:{fe:'O pecador fala com Deus e espera o perdão.',jogo:'Ele argumenta: pecar não o faz perder a clemência.'},dica:'Quem fala, com quem, e pedindo o quê?'},
 {id:'b7',t:'Triste Bahia! Ó quão dessemelhante\nEstás e estou do nosso antigo estado!',a:GM,k:{critica:'Lamenta a decadência da cidade.',antitese:'Opõe o “antigo estado” ao de agora.'},dica:'Como era antes e como está agora?'},
 {id:'b8',t:'Anjo no nome, Angélica na cara,\nIsso é ser flor, e Anjo juntamente',a:GM,k:{jogo:'Brinca com o nome: Ângela, anjo, angélica (que também é uma flor).',metafora:'A moça é flor e anjo ao mesmo tempo.'},dica:'Procure as palavras parecidas: anjo, Angélica…'},
 {id:'b9',t:'Para um homem se ver a si mesmo, são necessárias três coisas: olhos, espelho e luz.',a:PV,k:{metafora:'No sermão, o espelho é a doutrina, a luz é a graça e os olhos são o conhecimento.',jogo:'Um raciocínio montado passo a passo: é o conceptismo.',fe:'“Ver-se a si mesmo” é o caminho da conversão.'},dica:'Vieira está falando só de espelho de parede?',lac:{w:'espelho',o:['dinheiro','silêncio'],e:'Sem espelho, nem os olhos nem a luz bastam para alguém se ver.'}},
 {id:'b10',t:'O pregar há-de ser como quem semeia, e não como quem ladrilha ou azuleja.',a:PV,k:{comparacao:'O “como” liga pregar a semear.',critica:'Critica o pregador que só enfeita, como quem assenta azulejo.'},dica:'Há uma palavrinha que liga duas ações.',lac:{w:'semeia',o:['desenha','vende'],e:'Semear é espalhar e deixar crescer. Azulejar é encaixar tudo certinho.'}},
 {id:'b11',t:'Palavras sem obra são tiros sem bala; atroam, mas não ferem.',a:PV,k:{metafora:'Palavra vira tiro, sem “como”.',jogo:'Prova a ideia com uma imagem e tira dela a conclusão.'},dica:'Palavras são tiros? Em que sentido?'},
 {id:'b12',t:'Se de uma parte há-de estar branco, da outra há-de estar negro',a:PV,k:{antitese:'Branco e negro: opostos lado a lado.',critica:'Vieira reclama de sermões montados como xadrez de palavras.'},dica:'Pense num tabuleiro de xadrez.'},
 {id:'b13',t:'Pois se tanto se semeia a palavra de Deus, como é tão pouco o fruto?',a:PV,k:{antitese:'“Tanto” se opõe a “tão pouco”.',metafora:'A palavra é semente, e o resultado é fruto.',fe:'A pergunta é por que os fiéis não mudam.'},dica:'Dá para semear uma palavra? E ela dá fruto?'}],
 vf:[
 ['Gregório de Matos publicou em vida um livro impresso com suas sátiras.',0,'Os poemas circulavam em cópias feitas à mão.'],
 ['O apelido “Boca do Inferno” vem das sátiras de Gregório de Matos.',1,'Ninguém escapava: autoridades, religiosos, vizinhos.'],
 ['O Barroco evita os contrastes e busca o equilíbrio.',0,'É o contrário: vive de contrastes.'],
 ['No Sermão da Sexagésima, Vieira discute a própria arte de pregar.',1,'O sermão, de 1655, critica pregadores que só enfeitam.'],
 ['Cultismo é o jogo de palavras; conceptismo, o jogo de ideias.',1,'Os dois podem aparecer no mesmo texto.'],
 ['Gregório de Matos só escreveu sátiras.',0,'Escreveu também poemas de amor, religiosos e filosóficos.'],
 ['Padre Antônio Vieira nunca esteve no Brasil.',0,'Viveu na Bahia desde menino e morreu em Salvador.']],
 enc:[
 {t:'Versos de mão em mão',x:'Na ladeira, um copista vende folhas dobradas. São sátiras de Gregório de Matos. Não há livro impresso: o que o povo sabe de cor é o que foi copiado.',o:[
  {b:'Copiar a noite inteira',s:'−6 de memória, ganhe a obra Boca do Inferno',hp:-6,carta:'boca',r:'A mão dói, mas a folha é sua. Foi assim, de cópia em cópia, que esses poemas chegaram até nós.'},
  {b:'Decorar um soneto',s:'ganhe a leitura Ironia',carta:'ironia',r:'Você repete os versos até rir na hora certa. Decorar também é guardar.'},
  {b:'Vender uma cópia',s:'+30 vinténs',ouro:30,r:'O freguês paga bem. Depois descobre que o poema fala dele.'}]},
 {t:'O pregador e o ladrilho',x:'Capela Real, 1655. Vieira pergunta por que tanta pregação dá tão pouco fruto. E responde sem poupar os colegas que falam bonito para não dizer nada.',o:[
  {b:'Anotar o raciocínio',s:'ganhe a obra Sermão da Sexagésima e um Suspiro',carta:'sermao',praga:1,r:'Você anotou tudo, e o cansaço veio junto. Repare como ele prova cada ideia antes de passar à seguinte.'},
  {b:'Escutar em silêncio',s:'+12 de memória',hp:12,r:'Às vezes, ouvir bem é a melhor leitura.'},
  {b:'Cortar os enfeites',s:'tire uma carta do baralho',tira:1,r:'Vieira aprovaria: palavra que não trabalha, sai.'}]}]},
{id:'arcadismo',n:'Arcadismo',s:'século XVIII',bg:'img/bg-arcadismo.webp',cor:'#7d9b4a',chefe:'cobrador',fr:'Doutores da cidade fingem ser pastores para sonhar com a vida simples.',
 obras:['Marília de Dirceu, de Tomás Antônio Gonzaga','Caramuru, de Santa Rita Durão'],
 entrada:'Vila Rica vive do ouro, e a Coroa cobra a sua parte. Os poetas respondem com ovelhas, flores e uma pergunta perigosa: quem manda aqui?',
 trechos:[
 {id:'a1',t:'Eu, Marília, não sou algum vaqueiro,\nQue viva de guardar alheio gado',a:MD,k:{bucolico:'Dirceu se apresenta no mundo do campo e do gado.'},dica:'Que cenário aparece nas palavras?',lac:{w:'gado',o:['ouro','barco'],e:'No mundo dos pastores de mentira, até a riqueza se conta em gado.'}},
 {id:'a2',t:'Tenho próprio casal e nele assisto;\nDá-me vinho, legume, fruta, azeite',a:MD,k:{bucolico:'“Casal” é uma pequena propriedade: a vida simples que basta.'},dica:'“Casal” aqui é um pedaço de terra, não um par.'},
 {id:'a3',t:'Ornemos nossas testas com as flores,\nE façamos de feno um brando leito',a:MD,k:{carpe:'É um convite para aproveitar o momento.',bucolico:'Flores e feno: o amor acontece no campo.'},dica:'Os verbos são um convite. Para quando?',lac:{w:'feno',o:['ouro','mármore'],e:'O leito é simples como manda o ideal árcade: nada de luxo.'}},
 {id:'a4',t:'Sobre as nossas cabeças,\nSem que o possam deter, o tempo corre',a:MD,k:{carpe:'Se o tempo corre, o melhor é viver agora.',efemero:'Nada segura o tempo.'},dica:'O que corre, e o que se deve fazer por causa disso?',lac:{w:'tempo',o:['vento','rio'],e:'É o argumento do carpe diem: o tempo não espera ninguém.'}},
 {id:'a5',t:'E para nós o tempo, que se passa,\nTambém, Marília, morre.',a:MD,k:{carpe:'É o motivo do convite: o tempo perdido não volta.',efemero:'Cada instante acaba.',metafora:'O tempo “morre”, como gente.'},dica:'Tempo morre?'},
 {id:'a6',t:'O teu divino rosto, e sou humano.',a:MD,k:{amada:'O rosto dela é “divino”.',antitese:'Divino e humano, no mesmo verso.'},dica:'Como ele vê Marília? E como se vê?'},
 {id:'a7',t:'Marília, teus olhos\nSão réus, e culpados',a:MD,k:{metafora:'Olhos viram réus de um julgamento.',amada:'O olhar dela tem poder sobre ele.'},dica:'Olhos vão a julgamento? (O autor era juiz!)',lac:{w:'réus',o:['reis','rios'],e:'O poeta era magistrado e leva o tribunal para dentro do poema de amor.'}},
 {id:'a8',t:'São estes os sítios?\nSão estes; mas eu\nO mesmo não sou.',a:MD,k:{antitese:'O lugar é o mesmo; ele, não.',efemero:'O tempo mudou quem olha.'},dica:'O que ficou igual e o que mudou?'},
 {id:'a9',t:'Tiraram-me o casal e o manso gado,\nNem tenho, a que me encoste, um só cajado.',a:MD,k:{bucolico:'Continua falando como pastor, com gado e cajado.',metafora:'Perder o rebanho é dizer, em imagem, que perdeu tudo.'},dica:'Ele já não tem o que tinha na primeira lira. O que isso quer dizer?'},
 {id:'a10',t:'De um varão em mil casos agitado,\nQue as praias discorrendo do Ocidente',a:CD,k:{epico:'Abre como as epopeias: apresenta o herói e a viagem.',hiperbole:'“Mil casos” é exagero que engrandece.'},dica:'Que tipo de poema começa apresentando um herói?',lac:{w:'mil',o:['dois','poucos'],e:'O número enorme aumenta o tamanho do herói.'}},
 {id:'a11',t:'Arde o céu, zune o ar, treme a montanha,\nE ergue-lhe o mar em frente outra tamanha.',a:CD,k:{hiperbole:'A tempestade é maior que tudo.',metafora:'A onda é “outra” montanha.',epico:'Um perigo à altura do herói.'},dica:'Que “outra” montanha o mar levanta?'}],
 vf:[
 ['O autor de Marília de Dirceu era pastor de ovelhas em Vila Rica.',0,'Gonzaga era magistrado. O pastor Dirceu é um fingimento poético.'],
 ['“Fugere urbem” é a ideia de trocar a cidade pelo campo.',1,'No Arcadismo, isso acontece mais no verso do que na vida.'],
 ['Caramuru conta em versos a história de Diogo Álvares, náufrago na Bahia.',1,'O poema é de 1781.'],
 ['O Arcadismo quer ser ainda mais exagerado que o Barroco.',0,'Ele busca a simplicidade e o equilíbrio.'],
 ['Tomás Antônio Gonzaga foi preso no processo da Inconfidência Mineira.',1,'Parte das liras tem o tom de quem perdeu a liberdade.'],
 ['Caramuru é narrado do ponto de vista dos indígenas.',0,'O poema exalta o colonizador e a conversão religiosa. Vale ler com crítica.'],
 ['O “quinto” era o imposto da Coroa sobre o ouro: uma parte em cada cinco.',1,'É ele que inspira o chefe desta época.']],
 enc:[
 {t:'Um pastor que era juiz',x:'Vila Rica. O doutor Tomás Antônio Gonzaga julga processos de dia. À noite, assina “Dirceu” e conta ovelhas que não tem, para uma Marília que é parte gente, parte poema.',o:[
  {b:'Vestir a capa de pastor',s:'ganhe a leitura Vida no campo',carta:'bucolico',r:'O fingimento tem nome: pseudônimo pastoril. Quase todo poeta árcade tinha o seu.'},
  {b:'Guardar as liras',s:'−6 de memória, ganhe a obra Marília de Dirceu',hp:-6,carta:'marilia',r:'Em 1789 ele é preso. As liras escondidas atravessam o processo melhor que o dono.'},
  {b:'Sentar à sombra',s:'+12 de memória',hp:12,r:'Riacho, árvore e nenhum processo. Até o jogo respira.'}]},
 {t:'O trovão na praia',x:'Bahia, século XVI. No poema de Santa Rita Durão, o náufrago Diogo Álvares dispara o arcabuz, e quem assiste passa a chamá-lo de Caramuru. O livro celebra a cena. E quem estava do outro lado da fumaça?',o:[
  {b:'Pegar o arcabuz',s:'−4 de memória, ganhe a obra Caramuru',hp:-4,carta:'caramuru',r:'O estrondo funciona no poema. Fora dele, foi também o som da conquista.'},
  {b:'Ouvir quem o poema não ouviu',s:'ganhe um Dicionário',carta:'dicionario',r:'Você anota a pergunta na margem. Ler também é procurar quem ficou de fora.'},
  {b:'Recolher o que o mar trouxe',s:'+30 vinténs',ouro:30,r:'Moedas, madeira e um verso molhado.'}]}]},
{id:'romantismo',n:'Romantismo',s:'século XIX',bg:'img/bg-romantismo.webp',cor:'#5b82b5',chefe:'mal',fr:'O coração manda: na saudade, na morte e na luta contra a escravidão.',
 obras:['Primeiros Cantos, de Gonçalves Dias','Lira dos Vinte Anos, de Álvares de Azevedo','As Primaveras, de Casimiro de Abreu','O Navio Negreiro e Espumas Flutuantes, de Castro Alves','Úrsula, de Maria Firmina dos Reis'],
 entrada:'O Brasil virou país e procura a própria voz. Um poeta canta palmeiras de longe, outro namora a morte, e uma professora do Maranhão escreve o que quase ninguém tinha coragem de escrever.',
 trechos:[
 {id:'r1',t:'Minha terra tem palmeiras,\nOnde canta o Sabiá',a:GD,k:{patria:'A terra natal é lembrada pelo que tem de único.'},dica:'Ele escreve de longe. Do que sente falta?',lac:{w:'palmeiras',o:['castelos','neves'],e:'Palmeira e sabiá viram símbolos do país visto de longe.'}},
 {id:'r2',t:'Nosso céu tem mais estrelas,\nNossas várzeas têm mais flores',a:GD,k:{patria:'Tudo no Brasil é melhor.',hiperbole:'Um céu com mais estrelas que os outros é exagero de amor.'},dica:'Dá para um país ter mais estrelas?',lac:{w:'estrelas',o:['nuvens','muros'],e:'O exagero é o tamanho da saudade.'}},
 {id:'r3',t:'As aves, que aqui gorjeiam,\nNão gorjeiam como lá.',a:GD,k:{patria:'Até as aves de lá cantam melhor.',antitese:'“Aqui” se opõe a “lá” no poema inteiro.'},dica:'Onde é “aqui”? E “lá”?'},
 {id:'r4',t:'Oh! que saudades que tenho\nDa aurora da minha vida',a:'Casimiro de Abreu, Meus Oito Anos',k:{infancia:'Saudade da infância, que não volta.',metafora:'“Aurora da vida” é a infância.'},dica:'Que parte da vida é a aurora?',lac:{w:'aurora',o:['noite','estrada'],e:'Aurora é o começo do dia; aqui, o começo da vida.'}},
 {id:'r5',t:'O mar é — lago sereno,\nO céu — um manto azulado',a:'Casimiro de Abreu, Meus Oito Anos',k:{metafora:'O mar é lago, o céu é manto: sem “como”.',infancia:'É o mundo manso visto pela criança que ele foi.'},dica:'Falta o “como”. Então que figura é?'},
 {id:'r6',t:'Eu deixo a vida como deixa o tédio\nDo deserto o poento caminheiro',a:'Álvares de Azevedo, Lira dos Vinte Anos',k:{comparacao:'O “como” liga quem morre a quem sai do deserto.',mal:'A morte aparece como alívio: é o clima desta geração, não um conselho.'},dica:'Procure o “como” e o clima do poema.'},
 {id:'r7',t:'Minha desgraça, não, não é ser poeta,\nNem na terra de amor não ter um eco',a:'Álvares de Azevedo, Lira dos Vinte Anos',k:{ironia:'Ele faz suspense: no fim do poema, a desgraça é não ter um vintém para uma vela.',mal:'Usa o tema da desilusão, só que para rir dele.'},dica:'Este poema é da parte debochada do livro.'},
 {id:'r8',t:'’Stamos em pleno mar... Dois infinitos\nAli se estreitam num abraço insano',a:CA,k:{metafora:'Céu e mar são “infinitos” que se abraçam.',hiperbole:'Tudo é imenso: “infinitos”, “insano”.'},dica:'Quem se abraça? Do que são chamados?',lac:{w:'abraço',o:['barulho','contrato'],e:'Céu e mar ganham gesto de gente. A beleza do começo aumenta o horror que vem depois.'}},
 {id:'r9',t:'Os astros saltam como espumas de ouro...',a:CA,k:{comparacao:'O “como” liga astros e espumas.',hiperbole:'Astros que saltam: a cena é grandiosa.'},dica:'Que palavra liga astros e espumas?'},
 {id:'r10',t:'Era um sonho dantesco... o tombadilho\nQue das luzernas avermelha o brilho',a:CA,k:{denuncia:'Começa aqui a cena do horror no navio.',metafora:'“Sonho dantesco”: o convés é um inferno, como o de Dante.'},dica:'“Dantesco” lembra o inferno do poeta Dante. O que é esse sonho?'},
 {id:'r11',t:'Tinir de ferros... estalar de açoite...',a:CA,k:{denuncia:'Ferros e açoite: a violência da escravidão chega pelo som.'},dica:'Que sons são esses, e quem sofre?',lac:{w:'ferros',o:['sinos','copos'],e:'O poeta faz ouvir a corrente antes de mostrar as pessoas.'}},
 {id:'r12',t:'Oh! Bendito o que semeia\nLivros... livros à mão cheia...\nE manda o povo pensar!',a:'Castro Alves, O Livro e a América',k:{metafora:'Livro é semente.',denuncia:'Defende a leitura como força de mudança.'},dica:'Livro se planta?',lac:{w:'pensar',o:['calar','dormir'],e:'Semear livros é espalhar ideias. O fruto é gente que pensa.'}},
 {id:'r13',t:'Sei que pouco vale este romance, porque escrito por uma mulher, e mulher brasileira',a:UR+' (prólogo)',k:{ironia:'Ela finge aceitar o preconceito para mostrar o tamanho dele.',denuncia:'Expõe como tratavam a mulher que escrevia.'},dica:'Ela concorda mesmo com isso?'},
 {id:'r14',t:'Meteram-me a mim e a mais trezentos companheiros de infortúnio e de cativeiro no estreito e infecto porão de um navio.',a:UR+' (cap. IX)',k:{denuncia:'Quem conta é Susana, que viveu a travessia.'},dica:'Quem fala agora não é o poeta de fora. É quem estava no porão.'},
 {id:'r15',t:'Liberdade! Liberdade... ah! Eu a gozei na minha mocidade!',a:UR+' (cap. IX)',k:{denuncia:'Susana lembra a liberdade que lhe roubaram.',infancia:'Olha para um tempo que não volta.'},dica:'O que ela teve, e quando?'}],
 vf:[
 ['Maria Firmina dos Reis assinou Úrsula como “Uma Maranhense”.',1,'O romance é de 1859.'],
 ['A Canção do Exílio foi escrita em Portugal.',1,'Gonçalves Dias estudava em Coimbra.'],
 ['A segunda geração romântica é a dos heróis indígenas e do orgulho nacional.',0,'Essa é a primeira. A segunda fala de tédio, amor impossível e morte.'],
 ['Castro Alves é o grande nome da poesia social, a terceira geração.',1,'Também chamada de condoreira, por causa do condor.'],
 ['Álvares de Azevedo publicou a Lira dos Vinte Anos e viveu muitos anos com a fama.',0,'O livro saiu em 1853, depois da morte dele, aos 20 anos.'],
 ['Em Úrsula, personagens escravizados contam a própria história.',1,'Susana narra a África, a captura e a travessia.'],
 ['O Navio Negreiro foi escrito antes da proibição do tráfico no Brasil.',0,'O tráfico foi proibido em 1850; o poema é de 1868. A escravidão continuava.'],
 ['Para Casimiro de Abreu, a infância foi um tempo triste.',0,'Ele a lembra como o melhor da vida.']],
 enc:[
 {t:'“Uma Maranhense”',x:'São Luís, 1859. Sai um romance chamado Úrsula. Na capa não há nome, só “Uma Maranhense”. A autora é professora e já espera o riso dos críticos. Publica mesmo assim.',o:[
  {b:'Escrever o nome dela na capa',s:'−5 de memória, ganhe a obra Úrsula',hp:-5,carta:'ursula',r:'Maria Firmina dos Reis. O nome ficou esquecido por mais de cem anos. Hoje, você ajuda a lembrar.'},
  {b:'Ouvir a história de Susana',s:'ganhe a leitura Voz social',carta:'denuncia',r:'No romance, quem conta a travessia é quem a viveu. Isso muda tudo.'},
  {b:'Emprestar o livro a três pessoas',s:'+12 de memória',hp:12,r:'Livro que circula demora mais para ser esquecido.'}]},
 {t:'A voz que não cabe na sala',x:'São Paulo, 1868. Um estudante de cabelo revolto sobe ao palco e declama um poema sobre um navio. A plateia, que veio pelo passeio, para de abanar o leque.',o:[
  {b:'Subir ao palco também',s:'−6 de memória, ganhe a obra O Navio Negreiro',hp:-6,carta:'navio',r:'Sua voz treme no começo. No terceiro verso, já não treme.'},
  {b:'Aplaudir de pé',s:'+30 vinténs',ouro:30,r:'Alguém passa o chapéu pela causa abolicionista e sobra um troco para a viagem.'},
  {b:'Riscar um verso fraco',s:'tire uma carta do baralho',tira:1,r:'Castro Alves declamava de cor. Para caber na memória, tudo precisa valer a pena.'}]}]}
];
/* Linha do tempo: o que já dá para jogar e o que vem depois. caso = onde a obra já está no portal */
window.LINHA=[
{e:0},{e:1},{e:2},
{n:'Romantismo em prosa',s:'século XIX',obras:['A Escrava Isaura','Inocência'],caso:'Já dá para jogar nos Casos 7 e 8'},
{n:'Realismo',s:'fim do século XIX',obras:['Dom Casmurro','O Cortiço'],caso:'Já dá para jogar nos Casos 3 e 4'},
{n:'Parnasianismo',s:'fim do século XIX',obras:['Poesias, de Olavo Bilac','Sinfonias, de Raimundo Correia']},
{n:'Simbolismo',s:'fim do século XIX',obras:['Missal e Broquéis, de Cruz e Sousa','Ismália e Setenário, de Alphonsus de Guimaraens']},
{n:'Pré-Modernismo',s:'1902 a 1922',obras:['Os Sertões, de Euclides da Cunha','Urupês, de Monteiro Lobato','Eu, de Augusto dos Anjos']},
{n:'Modernismo',s:'1922 a 1977',obras:['Pauliceia Desvairada e Macunaíma','João Miramar e Libertinagem','A Rosa do Povo e Romanceiro da Inconfidência','Perto do Coração Selvagem, A Hora da Estrela, Morte e Vida Severina']},
{n:'Teatro e poesia de hoje',s:'de 1943 em diante',obras:['Vestido de Noiva','Poema Sujo','Toda Poesia','Lavoura Arcaica']}];
