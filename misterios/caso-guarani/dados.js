/* Caso 5 — O Índio de Papel (Romantismo indianista). Obras em domínio público:
   José de Alencar (†1877): O Guarani (1857), Iracema (1865); Gonçalves Dias (†1864): I-Juca-Pirama (1851) e Os Timbiras (1857).
   Trechos entre aspas conferidos palavra por palavra em texto integral aberto na criação do caso:
   O Guarani e Iracema e Os Timbiras (Biblioteca Virtual do Estudante, UEL); I-Juca-Pirama (Cantos, Leipzig, 1860, Projeto Gutenberg) com ortografia atualizada.
   "[...]" marca corte; "/" separa versos. A Gazeta, o editor e todas as falas dos balões são INVENÇÃO DO JOGO. */
const INDIANISTA={
 titulo:'O Índio de Papel',
 aviso:'Os balões dos personagens nas cenas são falas inventadas pelo jogo (paráfrases), não trechos das obras. A Gazeta da Corte e o editor são invenção do jogo. Os trechos entre aspas são de obras em domínio público (José de Alencar e Gonçalves Dias), conferidos no texto; em I-Juca-Pirama a ortografia foi atualizada. Os livros são do século XIX e tratam os povos indígenas pelo olhar de autores brancos: o caso ensina a ler isso criticamente.',
 EV:{
  cenario:{cap:'I',obra:'O Guarani',autor:'José de Alencar',nome:'A natureza como palco',cita:'“De um dos cabeços da Serra dos Órgãos desliza um fio de água que se dirige para o norte, [...]”',
   dica:'O romance abre com uma paisagem grandiosa, antes de qualquer personagem. Exaltar a natureza do Brasil era parte do projeto do Romantismo: dar ao país recém-independente um cenário digno de epopeia.',cons:['natureza exaltada','nacionalismo']},
  lealdade:{cap:'II',obra:'O Guarani',autor:'José de Alencar',nome:'O fidalgo e o juramento',cita:'“D. Antônio tinha cumprido o seu juramento de vassalo leal”',
   dica:'Dom Antônio de Mariz age como um nobre da Idade Média: vassalo, juramento, honra. O romance transporta valores de cavalaria para o Brasil do século XVII.',cons:['cavalaria medieval','herói idealizado']},
  amor:{cap:'IX',obra:'O Guarani',autor:'José de Alencar',nome:'O cavalheiro e o selvagem',cita:'“[...] o cavalheiro arrostaria a morte para merecer um olhar; o selvagem se mataria, se preciso fosse, só para fazer Cecília sorrir.”',
   dica:'O narrador compara o fidalgo (“cavalheiro”) e Peri (“selvagem”): os dois dariam a vida, mas Peri se mataria só para fazer uma moça branca sorrir. A devoção total do índio à mulher branca é uma imagem construída pelo autor.',cons:['idealização','índio submisso']},
  alvorecer:{cap:'X',obra:'O Guarani',autor:'José de Alencar',nome:'Peri e a nuvem',cita:'“Peri morria e ia pedir ao Senhor do céu a nuvem para dar a Ceci”',
   dica:'Peri promete morrer para dar uma nuvem a Ceci. A linguagem é de conto de amor cortês: o herói indígena fala como um cavaleiro apaixonado, não como alguém de uma cultura própria.',cons:['idealização','amor cortês']},
  carater:{cap:'VII',obra:'O Guarani',autor:'José de Alencar',nome:'O olhar de Dom Antônio',cita:'“[...] é para mim uma das coisas mais admiráveis que tenho visto nesta terra, o caráter desse índio.”',
   dica:'Quem avalia o caráter de Peri é um fidalgo europeu: “desse índio” e “nesta terra” mostram o ponto de vista de quem chegou de fora. O índio é admirado conforme os valores do colonizador.',cons:['olhar do colonizador','idealização']},
  mares:{cap:'I',obra:'Iracema',autor:'José de Alencar',nome:'Verdes mares bravios',cita:'“Verdes mares bravios de minha terra natal, onde canta a jandaia nas frondes da carnaúba;”',
   dica:'A abertura é uma invocação lírica ao mar e à terra do Ceará, em tom de poema em prosa. O narrador ama a paisagem e a apresenta como símbolo do Brasil.',cons:['natureza exaltada','prosa poética']},
  mel:{cap:'II',obra:'Iracema',autor:'José de Alencar',nome:'A virgem dos lábios de mel',cita:'“Iracema, a virgem dos lábios de mel, que tinha os cabelos mais negros que a asa da graúna” e, também, “O favo da jati não era doce como seu sorriso;”',
   dica:'Iracema é descrita por comparações com a natureza (mel, graúna, favo). A heroína é parte da paisagem: bela, doce e “virgem”, imagem que vem do desejo e da poesia do autor.',cons:['comparação com a natureza','idealização']},
  estrangeiro:{cap:'III',obra:'Iracema',autor:'José de Alencar',nome:'O estrangeiro na floresta',cita:'“O estrangeiro seguiu a virgem através da floresta.”',
   dica:'Martim, o guerreiro branco, é “o estrangeiro”, mas é ele quem é guiado e acolhido. O encontro entre colonizador e indígena vira uma história de amor, e o conflito histórico fica em segundo plano.',cons:['encontro colonizador-indígena','alegoria']},
  moacir:{cap:'XXX',obra:'Iracema',autor:'José de Alencar',nome:'O nascido do sofrimento',cita:'“Tu és Moacir, o nascido de meu sofrimento.”',
   dica:'Iracema dá ao filho o nome Moacir, “o nascido de meu sofrimento”. O primeiro brasileiro mestiço nasce da dor da mãe indígena: o livro é uma alegoria da origem do Brasil, e essa origem vem do sofrimento dela.',cons:['alegoria da origem do Brasil','mestiçagem']},
  tudopassa:{cap:'XXXII e XXXIII',obra:'Iracema',autor:'José de Alencar',nome:'Tudo passa sobre a terra',cita:'“O doce lábio emudeceu para sempre; o último lampejo despediu-se dos olhos baços.” (cap. XXXII) e, na última frase, “Tudo passa sobre a terra.” (cap. XXXIII)',
   dica:'Iracema morre e o livro termina com uma frase sobre o tempo. A heroína indígena desaparece para que o Brasil mestiço continue: a tragédia final “explica” o fim do mundo indígena como destino.',cons:['tragédia','fim do mundo indígena']},
  taba:{cap:'Canto I',obra:'I-Juca-Pirama',autor:'Gonçalves Dias',nome:'A taba de versos',cita:'“No meio das tabas de amenos verdores, / Cercadas de troncos — cobertos de flores,” (ortografia atualizada)',
   dica:'O poema abre mostrando a aldeia, as tabas, cercada de verde e de flores. A natureza é amena e bela: um cenário idealizado antes do drama.',cons:['natureza exaltada','poesia narrativa']},
  cantomorte:{cap:'Canto IV',obra:'I-Juca-Pirama',autor:'Gonçalves Dias',nome:'O canto de morte',cita:'“Meu canto de morte, / Guerreiros, ouvi:” e “Sou bravo, sou forte, / Sou filho do Norte;” (ortografia atualizada)',
   dica:'Aqui o prisioneiro tupi fala em primeira pessoa e se apresenta aos guerreiros que vão matá-lo. O poeta dá voz ao indígena e faz dele um herói que se define pela bravura.',cons:['voz do herói','honra guerreira']},
  pai:{cap:'Canto IV',obra:'I-Juca-Pirama',autor:'Gonçalves Dias',nome:'O pai cego',cita:'“Meu pai a meu lado / Já cego e quebrado,” (ortografia atualizada)',
   dica:'O prisioneiro pede para viver porque deixou o pai, velho e cego, sozinho. O motivo é amor filial, um valor universal; por isso a cena comove qualquer leitor.',cons:['dever filial','herói trágico']},
  covardia:{cap:'Canto VIII',obra:'I-Juca-Pirama',autor:'Gonçalves Dias',nome:'A pergunta do pai',cita:'“Tu choraste em presença da morte? / Na presença de estranhos choraste?” (ortografia atualizada)',
   dica:'O pai, ao saber que o filho chorou diante dos inimigos, o repudia e o amaldiçoa. O código de honra guerreira vale mais do que a vida: o poema mostra um sistema de valores próprio, embora sempre contado por um poeta de fora.',cons:['honra guerreira','herói trágico']},
  velho:{cap:'Canto X',obra:'I-Juca-Pirama',autor:'Gonçalves Dias',nome:'O velho Timbira',cita:'“Um velho Timbira, coberto de glória,” (ortografia atualizada)',
   dica:'O poema termina com o chefe Timbira, velho e coberto de glória, reconhecendo a coragem do jovem. O desfecho celebra a honra: o herói é lembrado como exemplo de grandeza.',cons:['honra guerreira','epopeia']},
  introd:{cap:'Introdução',obra:'Os Timbiras',autor:'Gonçalves Dias',nome:'Piagas e a cruz de Cristo',cita:'“Os ritos semibárbaros dos Piagas, / Cultores de Tupã, a terra virgem / Donde como dum trono, enfim se abriram / Da cruz de Cristo os piedosos braços;”',
   dica:'O poeta chama os ritos dos pajés de “semibárbaros” e diz que a terra “virgem” se abriu aos braços da cruz de Cristo. É o olhar europeu e cristão sobre os povos indígenas, já na introdução de uma epopeia que quer celebrá-los.',cons:['eurocentrismo','epopeia']},
  chefe:{cap:'Canto I',obra:'Os Timbiras',autor:'Gonçalves Dias',nome:'Itajubá, o chefe',cita:'“Dos Timbiras o chefe em trono anoso, / Itajubá, o valente, o destemido / Acoçador das feras, o guerreiro”',
   dica:'Um chefe indígena aparece como rei antigo, “em trono anoso”, valente e destemido. A epopeia quer dar ao Brasil heróis comparáveis aos da Europa: o chefe timbira é descrito como um monarca guerreiro.',cons:['epopeia','herói idealizado']},
  multidao:{cap:'Canto I',obra:'Os Timbiras',autor:'Gonçalves Dias',nome:'Guerreiros mil e mil',cita:'“Guerreiros mil e mil vinham trás ele,”',
   dica:'Milhares de guerreiros seguem o chefe: o povo inteiro é herói, como nas epopeias clássicas. Aqui o protagonista é coletivo, não um casal.',cons:['herói coletivo','epopeia']}
 },
 CENAS:[
  {id:'serra',nome:'A serra de Dom Antônio',sub:'O Guarani, de José de Alencar',cap:'Caps. I, II, VII, IX e X',W:2400,tema:'serra',
   intro:'Serra dos Órgãos, século XVII. A casa do fidalgo Dom Antônio de Mariz fica sobre uma rocha, e o rio sobe a cada ciclo: veja a água crescer e suba nas pedras. Cinco provas mostram como Alencar pinta o herói índio.',
   ev:[{id:'cenario',x:380},{id:'lealdade',x:820},{id:'carater',x:1260},{id:'amor',x:1700},{id:'alvorecer',x:2150}],
   plats:[{x:240,y:400,w:130},{x:640,y:350,w:130},{x:1060,y:385,w:130},{x:1480,y:340,w:140},{x:1900,y:385,w:130},{x:2050,y:325,w:130}],
   haz:{t:'wave',gap:3.8,msg:'A cheia do rio alcançou você!',warn:'cheia!'}},
  {id:'praia',nome:'A praia dos verdes mares',sub:'Iracema, de José de Alencar',cap:'Caps. I, II, III, XXX, XXXII e XXXIII',W:2500,tema:'praia',
   intro:'Ceará, séc. XVII. O guerreiro rival Irapuã faz a ronda pela praia: se ele vir você, volta ao começo. Segure ↓ ou S atrás dos coqueiros para se esconder. Cinco provas contam como o livro faz da heroína a origem do Brasil.',
   ev:[{id:'mares',x:380},{id:'mel',x:900},{id:'estrangeiro',x:1420},{id:'moacir',x:1900},{id:'tudopassa',x:2300}],
   plats:[{x:260,y:395,w:120},{x:700,y:360,w:130},{x:1180,y:385,w:120},{x:1650,y:350,w:130},{x:2100,y:385,w:130}],
   haz:{t:'patrol',moitas:[480,1000,1520,2000],msg:'Irapuã viu você! Volta ao começo.'}},
  {id:'taba',nome:'A taba à noite',sub:'I-Juca-Pirama, de Gonçalves Dias',cap:'Cantos I, IV, VIII e X',W:2400,tema:'taba',escuro:true,
   intro:'Noite na aldeia dos Timbiras. Guerreiros circulam em volta da fogueira: pule por cima ou desvie. Use C para acender a lamparina e achar as cinco provas sobre honra, pai e filho.',
   ev:[{id:'taba',x:420},{id:'cantomorte',x:900},{id:'pai',x:1380},{id:'covardia',x:1850},{id:'velho',x:2250}],
   plats:[{x:260,y:395,w:110},{x:660,y:380,w:120},{x:1120,y:385,w:110},{x:1600,y:370,w:130},{x:2050,y:385,w:120}],
   haz:{t:'walker',n:2,msg:'Um guerreiro esbarrou em você!'}},
  {id:'mata',nome:'A mata dos Timbiras',sub:'Os Timbiras, de Gonçalves Dias',cap:'Introdução e Canto I',W:2100,tema:'mata',
   intro:'Fim de tarde na mata. Pedras caem do despenhadeiro: veja a sombra crescer no chão e saia de baixo. Três provas esperam: uma epopeia que celebra o povo timbira, mas com olhar de fora.',
   ev:[{id:'introd',x:520},{id:'chefe',x:1050},{id:'multidao',x:1620}],
   plats:[{x:300,y:395,w:130},{x:760,y:350,w:130},{x:1240,y:385,w:130},{x:1760,y:345,w:130}],
   haz:{t:'rocks',gap:2.2,msg:'Uma pedra do despenhadeiro caiu!'}}
 ],
 /* ---------- MESA DE REDAÇÃO (7 matérias) ---------- */
 MATERIAS:[
  {q:'Como os romances apresentam a natureza do Brasil logo no começo?',prova:'mares',tent:'cenario',dist:['introd','moacir'],
   c:{q:'Por que o Romantismo brasileiro exaltava tanto a natureza?',o:['Para dar ao país recém-independente um cenário e uma identidade próprios (nacionalismo)','Para provar que a natureza é igual na Europa','Para criticar a vida na cidade, como o Realismo','Para descrever a paisagem de modo científico e neutro'],k:0},
   hint:'Procure o trecho que invoca o mar e a terra natal, em tom de poema.',
   exp:'Alencar abre Iracema com uma invocação aos “verdes mares bravios”. A natureza exaltada era um elemento nacionalista: o Brasil independente queria se ver como uma terra bela e grandiosa.',
   manchete:'Brasil nasce poema: natureza vira símbolo da nação',lic:'Nacionalismo: a paisagem como identidade.'},
  {q:'O que Alencar faz com os valores de Dom Antônio e de Peri em O Guarani?',prova:'lealdade',tent:'amor',dist:['covardia','tudopassa'],
   c:{q:'Que ideia da Idade Média aparece nesses personagens?',o:['Cavalaria: juramento, lealdade, honra e amor cortês','Feudalismo como crítica à nobreza','Realismo psicológico, sem idealização','Ironia contra os nobres'],k:0},
   hint:'Procure a frase sobre juramento e vassalo.',
   exp:'Dom Antônio é o “vassalo leal”, e Peri age como cavaleiro apaixonado. O Romantismo trouxe a imagem do herói medieval para o Brasil e a aplicou também aos indígenas.',
   manchete:'Cavaleiros medievais na Serra dos Órgãos',lic:'Idealização: o herói europeu transplantado.'},
  {q:'Quem avalia o caráter de Peri quando o romance diz “o caráter desse índio”?',prova:'carater',tent:'alvorecer',dist:['mel','velho'],
   c:{q:'O que essa avaliação revela?',o:['É o olhar do colonizador: o índio é admirado pelos valores de quem chegou de fora','É o próprio Peri avaliando a si mesmo','É um narrador indígena','É uma crítica à nobreza portuguesa'],k:0},
   hint:'Procure a frase em que um fidalgo europeu fala “nesta terra”.',
   exp:'“Esse índio” e “nesta terra” marcam a distância: quem julga é Dom Antônio, europeu. O Indianismo mostra o indígena como o autor branco o admira.',
   manchete:'Índio é admirado, mas por olhos de fora',lic:'Ponto de vista: quem fala sobre quem.'},
  {q:'Por que Alencar dá ao filho de Iracema o nome Moacir, “o nascido de meu sofrimento”?',prova:'moacir',tent:'estrangeiro',dist:['cantomorte','chefe'],
   c:{q:'O que o livro sugere sobre a origem do povo brasileiro?',o:['Ela vem do encontro entre indígena e europeu, mas a mãe indígena sofre e morre','Ela vem só da Europa','Ela vem só de um povo indígena sem contato','Ela não é tema do livro'],k:0},
   hint:'Procure a fala em que a mãe dá nome ao filho.',
   exp:'Moacir é o primeiro mestiço, símbolo do Brasil. O preço da fundação é a dor de Iracema, que morre: o livro faz uma alegoria que transforma violência histórica em história de amor.',
   manchete:'O primeiro brasileiro nasce da dor de uma indígena',lic:'Alegoria: personagem como símbolo de uma nação.'},
  {q:'Em I-Juca-Pirama, o que está em jogo quando o pai pergunta se o filho chorou?',prova:'covardia',tent:'cantomorte',dist:['taba','cenario'],
   c:{q:'Que valor organiza o conflito do poema?',o:['A honra guerreira: chorar diante dos inimigos é uma desonra pior que a morte','A economia da tribo','O medo dos brancos','O amor romântico'],k:0},
   hint:'Procure a pergunta sobre choro “na presença de estranhos”.',
   exp:'O poema constrói um código de honra: o guerreiro não pode chorar diante dos inimigos. Por isso a maldição do pai pesa tanto. É um herói trágico, que luta entre o amor ao pai e a honra.',
   manchete:'Honra vale mais que a vida: o drama do prisioneiro tupi',lic:'Herói trágico: dilema entre valores.'},
  {q:'O que o poeta revela de seu ponto de vista ao chamar os ritos dos pajés de “semibárbaros”?',prova:'introd',tent:'chefe',dist:['multidao','pai'],
   c:{q:'Como ler essa passagem hoje?',o:['É o olhar eurocêntrico e cristão do autor, que julga a cultura indígena pelos seus valores','É uma explicação neutra e científica','É voz de um pajé','É sátira contra os missionários'],k:0},
   hint:'Procure a introdução que menciona a “cruz de Cristo”.',
   exp:'“Semibárbaros” e “a cruz de Cristo” mostram que o poeta vê a cultura indígena como etapa a ser cristianizada. Mesmo na epopeia que celebra o Timbira, o ponto de vista é europeu.',
   manchete:'“Semibárbaros”: a cruz entra na epopeia indígena',lic:'Eurocentrismo: o autor julga pelo seu mundo.'},
  {q:'Como terminam muitas obras indianistas, como Iracema?',prova:'tudopassa',tent:'moacir',dist:['mares','mel'],
   c:{q:'O que esse final sugere sobre o mundo indígena?',o:['Que ele desaparece como destino inevitável, para o Brasil mestiço seguir adiante','Que ele vence e domina o Brasil','Que ele nunca existiu','Que ele é só um detalhe sem importância'],k:0},
   hint:'Procure a frase final do livro, sobre o que passa na terra.',
   exp:'Iracema morre, e o livro fecha com “Tudo passa sobre a terra”. O final apresenta o fim do mundo indígena como natural, o que escondia a violência real da colonização.',
   manchete:'Final trágico apaga os povos: “tudo passa”',lic:'Tragédia final: a ideia de que o índio “desaparece”.'}
 ],
 /* ---------- TESE DO JORNAL ---------- */
 TESES:[
  {k:'retrato',tit:'Os romances retratam os povos indígenas como eles realmente eram',voto:'Se os autores eram brancos, escreviam décadas depois do contato, e Peri fala como cavaleiro e Iracema vira símbolo de uma nação, será que o retrato é fiel? Mantém a tese ou reconsidera?',pts:150,
   leitura:'Os livros dão voz e dignidade aos indígenas, o que era novo, mas o retrato é feito por autores brancos e adaptado a modelos europeus (cavalaria, epopeia). Não é um retrato fiel.'},
  {k:'fantasia',tit:'São só fantasia: não têm relação nenhuma com o Brasil de verdade',voto:'Se Iracema funciona como alegoria da origem do Brasil e a natureza exaltada era símbolo de nação, será que não dizem nada sobre o país? Mantém a tese ou reconsidera?',pts:250,
   leitura:'Há muita imaginação, mas as obras dizem muito sobre o Brasil da época: o projeto de criar uma identidade nacional e a forma como a elite via os indígenas.'},
  {k:'projeto',tit:'Criam um herói e uma origem para o Brasil recém-independente: idealizam o índio, e por isso devem ser lidos criticamente',voto:'',pts:500,
   leitura:'É a leitura crítica mais aceita: o Indianismo inventa um herói nacional (cavaleiro, mártir ou alegoria), exalta a natureza e esconde a violência da colonização. Ler com olhar crítico é perceber essas escolhas.'}
 ],
 SUPORTE:{projeto:['cenario','lealdade','amor','alvorecer','carater','mares','mel','estrangeiro','moacir','tudopassa','introd','chefe'],
  retrato:['cantomorte','pai','covardia','velho','multidao','taba'],
  fantasia:['mares','mel','taba','cenario','mel','moacir']},
 REPLICA:{q:'Um colega diz: “Se os autores quiseram homenagear os indígenas, não há problema nenhum nessas obras.” Qual resposta o texto sustenta melhor?',
  o:['Tem razão: a intenção do autor encerra a discussão.','A intenção pode ser nobre, mas o retrato é feito de fora e idealizado (cavalaria, alegoria, final trágico), e isso merece leitura crítica.','Não tem razão: os autores odiavam os indígenas.','O Romantismo não falou de indígenas.'],k:1,
  e:'Os autores admiravam os indígenas de um modo próprio da época, mas a admiração vem com idealização e olhar europeu. Ler criticamente é separar a beleza literária do retrato que ela cria.'},
 QUIZ:[
  {q:'Qual é uma característica central do Indianismo na prosa e na poesia românticas?',o:['O índio é apresentado como herói nacional idealizado','O índio é descrito como objeto de estudo científico','O índio é personagem cômico','O índio quase nunca aparece'],k:0,e:'O Indianismo cria o índio como herói nacional, em geral com valores de cavaleiro medieval: lealdade, honra e coragem.'},
  {q:'Em Iracema, por que se diz que o livro é uma alegoria?',o:['Porque conta a história de um casal comum sem ligação com o país','Porque os personagens simbolizam a origem do Brasil (Martim, Iracema e Moacir)','Porque é um poema épico em versos','Porque critica o Realismo'],k:1,e:'Iracema, Martim e Moacir representam o encontro dos povos e o nascimento do Brasil mestiço: é uma alegoria da origem nacional.'},
  {q:'O que aproxima Peri (O Guarani) de um cavaleiro medieval?',o:['Lealdade total, devoção e disposição a morrer por quem ama','Vida solitária na mata, sem valores próprios','Gosto pelo comércio','Desprezo pelos brancos'],k:0,e:'Peri age como cavaleiro: serve, protege e se sacrifica por Ceci, o que revela idealização.'},
  {q:'Em I-Juca-Pirama, por que o pai amaldiçoa o filho?',o:['Porque o filho roubou comida da tribo','Porque o filho chorou diante dos inimigos, o que fere o código de honra guerreira','Porque o filho quis se casar com uma branca','Porque o filho fugiu da floresta'],k:1,e:'O código de honra exige coragem diante da morte: chorar é desonra, e a maldição do pai mostra esse peso.'},
  {q:'Como ler criticamente uma obra indianista hoje?',o:['Aceitar o retrato como fiel, pois o autor admirava os indígenas','Perceber que o autor é de fora e que o herói é construído por modelos europeus (cavalaria, epopeia), sem negar o valor literário','Descartar a obra por ser antiga','Considerar que ela só trata de natureza'],k:1,e:'A leitura crítica reconhece o valor literário e a intenção nacionalista, mas identifica a idealização e o olhar de fora.'}
 ]
};
/* NAO é gerado: para cada tese, cada prova que não a sustenta ganha um motivo (específico ou genérico). */
(function(){
 const ESP={
  projeto:{cantomorte:'Dá voz ao guerreiro, mas não prova a invenção de um herói nacional.',pai:'É amor filial, não projeto de nação.',covardia:'Mostra um código de honra, não o projeto nacionalista.',velho:'É um desfecho de honra, não prova do projeto de nação.',multidao:'É o herói coletivo da epopeia, sem ligação direta com a invenção de um herói nacional.',taba:'É cenário poético, não prova o herói nacional.'},
  retrato:{cenario:'É uma paisagem criada pelo autor, não um retrato fiel.',lealdade:'Mostra cavalaria medieval, que não era do mundo indígena.',amor:'É devoção idealizada, não retrato fiel.',alvorecer:'Linguagem de amor cortês, não de um indígena histórico.',carater:'É o olhar de um fidalgo europeu, não retrato fiel.',mares:'É invocação poética, não retrato.',mel:'Comparações poéticas que idealizam a heroína.',estrangeiro:'Faz do encontro uma história de amor, e não registro histórico.',moacir:'É alegoria, não retrato.',tudopassa:'É um final simbólico, não documento histórico.',introd:'Mostra o olhar eurocêntrico do poeta.',chefe:'O chefe é descrito como um rei medieval, não como um retrato fiel.'},
  fantasia:{lealdade:'Mostra um projeto: transplantar valores de cavalaria ao Brasil.',amor:'É idealização com sentido histórico: a elite via o índio como servidor leal.',alvorecer:'É idealização com função de construir um herói.',carater:'Mostra o olhar real do colonizador.',estrangeiro:'Faz uma alegoria do contato, ligada à história do país.',tudopassa:'O final apaga os povos, e isso diz algo sobre o Brasil real.',introd:'Revela o ponto de vista cristão e europeu da época.',chefe:'Mostra um projeto de epopeia nacional.',cantomorte:'Tem voz própria e valores, e não é pura fantasia.',pai:'Trata de amor filial, um tema real.',covardia:'Trata de honra, um tema real.',velho:'Trata de honra e legado.',multidao:'Trata do herói coletivo da epopeia.'}
 };
 const out={};
 INDIANISTA.TESES.forEach(t=>{out[t.k]={};Object.keys(INDIANISTA.EV).forEach(id=>{if(!INDIANISTA.SUPORTE[t.k].includes(id))out[t.k][id]=(ESP[t.k]&&ESP[t.k][id])||('Esta prova mostra outra coisa ('+INDIANISTA.EV[id].cons[0]+') e não pesa a favor desta tese.')})});
 INDIANISTA.NAO=out;
})();
