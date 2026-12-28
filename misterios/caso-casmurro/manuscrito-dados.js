/* Dentro do Manuscrito — Caso 3 (Dom Casmurro, Machado de Assis, domínio público).
   `cita` = trecho de Machado, o mesmo já conferido em dados.js. Todo o resto (narração das fases, conversas, falas) é INVENÇÃO DO JOGO, e a tela avisa.
   sup:1 = suposição/julgamento do narrador (dá para riscar); sup:0 = fato narrado (não dá). *asteriscos* marcam a pista na frase. */
window.MANU={
cfg:{key:'casmurro_manuscrito_v1',caso:'Caso 3',titulo:'Dentro do Manuscrito',obra:'<i>Dom Casmurro</i>, Machado de Assis',
 abre:'Dom Casmurro não é só quem conta a história: <b>é o vilão da fase</b>. O que ele escreve aparece no seu caminho. Leia, desconfie e risque.',
 alvo:'suposição',fato:'fato',pistas:'“como se”, “talvez”, “decerto”, “parecia-me”',medidor:'Ciúme',txMax:'Tudo virou prova contra Capitu, até o silêncio. Respire e releia: <b>quem afirma e quem supõe?</b>',txSombra:'A sombra passou por você. O ciúme cresceu.',
 vil:{nome:'Dom Casmurro',curto:'Casmurro',spr:'bentinho-velho'},busto:'img/bentinho-tribunal.webp',olhos:'img/olhos-capitu.webp',onda:'img/kit/onda.webp',sombra:['img/kit/fantasma.webp',3,162],homem:['img/kit/caminhante.webp',4,162],
 nomes:{'bentinho-velho':['Dom Casmurro','v'],'capitu-menina':['Capitu','f'],'capitu-adulta':['Capitu','f'],'jose-dias':['José Dias','m'],escobar:['Escobar','m'],sancha:['Sancha','f'],ezequiel:['Ezequiel','f']},
 riso:['Isso é fato, leitor. Fato não se risca.','A pena entortou. Quer ler de novo?','Você riscou o que eu vi. Risque o que eu acho!'],
 queda:['E então o leitor caiu. Eu avisei no capítulo anterior.','Caiu. Nem precisei escrever.','O leitor prefere os buracos às entrelinhas.'],
 boa:['Quem lhe ensinou a ler assim?','Era só um modo de dizer…','Devolva a minha frase!','O senhor lê devagar demais para o meu gosto.'],
 fase:['Uma página não derruba um livro inteiro!','Pois agora escrevo sem ponto final!'],
 escrever:'Escolha uma frase do narrador que parece fato, mas é suposição. Explique qual palavra entrega isso e como a frase mudaria sem ela.',
 atos:[
 {t:'O quintal de Matacavalos',cap:'Caps. II a XLVIII',bg:'img/bg-matacavalos.webp',par:'capitu-menina',parH:140,vigia:{spr:'jose-dias',h:166,flagra:'José Dias: “Denúncia gravíssima! Há gente no quintal!”'},pede:'“Capitu, distraia o José Dias!”',pressa:'Chega de quintal. Agora escrevo depressa!',
  papo:[['c','Senhor José Dias, que gravata!'],['j','Bondade sua! É simplíssima. Finíssima, porém.'],['c','E o latim, o senhor me ensina?'],['j','Dever amaríssimo… digo, agradabilíssimo!']],
  ini:[['narr','Engenho Novo, 1899. Um velho escreve de noite. O livro é a versão dele, e você acaba de cair lá dentro.'],['vil','Leitor! Que bom que veio. Sente-se, acredite em mim e será tudo muito rápido.'],['det','Eu costumo desconfiar de quem pede para eu acreditar rápido.']],
  enc:[['capitu-menina','Você não é do capítulo. Quem é?'],['det','Leitor. Entrei por um muro que não existia.'],['capitu-menina','Então cuidado com o José Dias. Ele vigia o quintal e conta tudo a Dona Glória.']],
  esc:{q:'O que você diz a Capitu?',o:[['“O que <b>você</b> quer que aconteça?”',2,[['capitu-menina','Ninguém me pergunta isso. Quero escolher a minha vida. Venha, eu distraio o homem.']]],['“Dizem que você é dissimulada. É verdade?”',0,[['capitu-menina','Quem diz? O José Dias? Bentinho repetiu a palavra antes de saber o que era.'],['capitu-menina','Mesmo assim eu ajudo. Repare em quem ajuda quem.']]],['“Fique aí. Eu resolvo sozinho.”',-1,[['capitu-menina','Como todo mundo neste livro: resolvem por mim e depois escrevem que a culpa é minha.'],['capitu-menina','Se mudar de ideia, chame.']]]]}},
 {t:'A sala do Flamengo',cap:'Caps. CVI a CXXXIX',bg:'img/bg-flamengo.webp',chao:512,abre:'O casal recebe visitas, e o velho Casmurro anda pela sala vigiando a própria lembrança.',ic:'🎩',disf:'a cartola de garçom',parado:'Garçom! O senhor está escutando a conversa?',flagra:'Casmurro: “Mais um vulto! Era Escobar, sem dúvida.”',
  elenco:[['sancha',600],['capitu-adulta',690],['ezequiel',1290],['jose-dias',1380],['escobar',2080]],alt:{ezequiel:112},troca:['ezequiel','escobar'],
  ini:[['vil','Eis a minha sala. Repare em como eles se olham.'],['det','Vim de garçom. É o melhor jeito de ouvir uma conversa sem ser convidado.']]},
 {t:'Olhos de ressaca',cap:'Caps. XXXII, CXXI e CXXIII',bg:'img/bg-praia.webp',regra:'<p>Bentinho disse que os olhos de Capitu puxavam “como a vaga que se retira da praia, nos dias de ressaca”. A comparação ganhou vida e vem atrás de você.</p>',pego:'A ressaca alcançou você',perto:'A onda chegou mais perto!',fuja:'Fuja da ressaca:',
  ini:[['vil','Você riscou a minha sala. Vamos ver se risca o mar.'],['det','Bota nova, areia molhada e uma metáfora correndo atrás de mim. Que carreira.']]},
 {t:'O duelo das frases',cap:'Tribunal da Leitura (invenção do jogo)',bg:'img/bg-tribunal.webp',nota:'As frases entre aspas são de Machado de Assis. Cuidado: ele sabe disfarçar opinião de certeza.',
  ini:[['vil','Basta de fugir pelas margens. Venha discutir comigo.'],['det','Trouxe as suas próprias páginas. O senhor escreve bem demais para o seu próprio bem.']]}
 ]},
aviso:'As frases que o narrador escreve nas fases e as falas dos personagens são invenção do jogo. Só é de Machado de Assis o que aparece entre aspas com o número do capítulo.',
/* banco de frases por tipo de obstáculo */
FR:{
 muro:[{t:'Havia ali um muro, *como se* a rua quisesse esconder Capitu.',sup:1,e:'“Como se” marca comparação imaginada, não fato.'},
  {t:'*Decerto* aquele muro guardava um segredo dela.',sup:1,e:'“Decerto” quer dizer “eu acho que sim”.'},
  {t:'*Talvez* fechassem a passagem por causa dela.',sup:1,e:'“Talvez” é dúvida.'},
  {t:'*Parecia-me* que a parede crescia de propósito.',sup:1,e:'“Parecia-me” é impressão de quem narra.'}],
 buracoS:[{t:'O chão se abria, *quem sabe* para castigar os culpados.',sup:1,e:'“Quem sabe” é suposição.'},
  {t:'*Devia haver* um abismo entre mim e a verdade.',sup:1,e:'“Devia haver” é dedução: ele não viu.'},
  {t:'A rua *como que* fugia dos pés de quem mente.',sup:1,e:'“Como que” suaviza e compara: não afirma.'}],
 buraco:[{t:'Havia um buraco na calçada.',sup:0,e:'Aqui o narrador só descreve. É fato: pule.'},
  {t:'A chuva abriu uma vala na rua.',sup:0,e:'Fato, sem julgamento nenhum. Pule.'},
  {t:'Faltavam pedras no caminho.',sup:0,e:'É descrição. Pule.'}],
 bau:[{t:'Deixaram um baú no caminho.',sup:0,e:'Fato simples: pule por cima.'},
  {t:'Um baú fechava metade da passagem.',sup:0,e:'É descrição, não opinião.'},
  {t:'O carregador largou ali um baú e saiu.',sup:0,e:'Ação narrada, sem julgamento.'}],
 sombra:[{t:'*Parecia-me* ver Escobar em cada esquina.',sup:1,e:'“Parecia-me” entrega: é impressão dele.'},
  {t:'Era a sombra dele, *sem dúvida*. Quem mais seria?',sup:1,e:'Cuidado: “sem dúvida” mostra a certeza de quem fala, e não uma prova.'},
  {t:'Aquele vulto *só podia ser* Escobar.',sup:1,e:'“Só podia ser” é dedução.'}],
 homem:[{t:'Um homem de cartola atravessou a rua.',sup:0,e:'Fato: ele diz o que passou, sem dizer o que acha.'},
  {t:'Um vizinho vinha em sentido contrário.',sup:0,e:'Fato. Desvie com a esquiva.'}],
 ponte:[{t:'*Talvez* houvesse ali uma ponte.',sup:1,boa:1,e:'Era suposição, mas ela servia a você! Nem toda suposição precisa ser riscada.'},
  {t:'*Devia existir* uma passagem naquele ponto.',sup:1,boa:1,e:'Era suposição, mas você precisava dela para passar.'}]
},
/* páginas soltas: trechos reais */
PAG:[
 {a:0,cap:'II',t:'“[...] mas falto eu mesmo, e esta lacuna é tudo.”',d:'O narrador admite que a memória dele tem um buraco.'},
 {a:0,cap:'XXXII',t:'“Eu não sabia o que era oblíqua, mas dissimulada sabia, e queria ver se se podiam chamar assim.”',d:'A acusação nasceu na boca de José Dias. Bentinho foi conferir depois.'},
 {a:0,cap:'XLVIII',t:'“Juro, Capitu, juro por Deus Nosso Senhor que só me casarei com você.”',d:'Quem jura aqui é ele.'},
 {a:1,cap:'CXII',t:'“[...] imita prima Justina, imita José Dias; já lhe achei até um jeito dos pés de Escobar [...].”',d:'O menino imita todo mundo. O narrador guarda só um nome.'},
 {a:1,cap:'CXXXV',t:'“[...] um lenço bastou a acender os ciúmes de Otelo [...].”',d:'O próprio narrador lembra que ciúme não precisa de prova.'},
 {a:1,cap:'CXXXIX',t:'“[...] havia por força alguma fotografia de Escobar pequeno que seria o nosso pequeno Ezequiel.”',d:'“Havia por força”: ele nunca viu essa foto.'},
 {a:2,cap:'CXXI',t:'“Escobar meteu-se a nadar, como usava fazer, arriscou-se um pouco mais fora que de costume [...].”',d:'O mar levou Escobar. Isso é fato, e ninguém o interpreta.'},
 {a:2,cap:'CXXIII',t:'“[...] como se quisesse tragar também o nadador da manhã.”',d:'O olhar de Capitu no enterro. Repare no “como se”.'},
 {a:2,cap:'XXXII',t:'“[...] como a vaga que se retira da praia, nos dias de ressaca.”',d:'Os olhos de ressaca: uma comparação de quem está apaixonado.'}
],
/* ato 2: conversas (paráfrases de episódios do livro) e a versão que o narrador escreve */
CONV:[
 {q:['sancha','capitu-adulta'],x:640,cap:'Episódio do livro',f:[[0,'Pus na minha menina o seu nome: Capitolina.'],[1,'E o meu é Ezequiel, como o seu marido.'],[0,'São nomes de amigos. Que mal há nisso?']],
  n:['As duas','trocavam nomes de filhos,','cúmplices,','na sala,','com um sorriso','culpado.'],c:[2,5],e:'“Cúmplices” e “culpado” são julgamentos. Ninguém disse isso: elas falaram de amizade.'},
 {q:['ezequiel','jose-dias'],x:1330,cap:'Cap. CXII',f:[[0,'Agora vou andar igualzinho ao senhor!'],[1,'Imitação perfeitíssima! O pequeno imita a casa inteira.'],[0,'Amanhã eu faço a prima Justina.']],
  n:['O menino','imitava','só','o andar de Escobar,','como se','o sangue mandasse.'],c:[2,4],e:'Ele imita a casa inteira. O “só” é mentira por exagero, e o “como se” é suposição.'},
 {q:['capitu-adulta','escobar'],x:2060,cap:'Cap. CVI',f:[[0,'Juntei dez libras com as sobras da casa.'],[1,'Já troquei o dinheiro, como a senhora pediu.'],[0,'Vou contar a Bentinho. Quero ver a cara dele!']],
  n:['Escobar','trocou dez libras','para Capitu,','talvez','em troca de','outra coisa.'],c:[3,5],e:'Trocar as libras é fato. “Talvez” e “outra coisa” são veneno do narrador.'},
 {q:['escobar','sancha'],x:980,cap:'Cap. CXIII',f:[[0,'Fui à casa de Bentinho falar de uns embargos.'],[1,'E Capitu, melhorou?'],[0,'Um pouco. Por isso não foi ao teatro.']],
  n:['Achei Escobar','à porta de casa.','Vinha por uns embargos,','dizia ele,','mas','via-se que mentia.'],c:[3,5],e:'“Dizia ele” lança desconfiança, e “via-se que mentia” julga. O encontro na porta é o único fato.'}
],
/* ato 4: frases-projétil. As citadas são de Machado */
DUELO:[
 {t:'“como se quisesse tragar também o nadador da manhã”',sup:1,e:'“Como se quisesse”: ele imagina o desejo dela.'},
 {t:'“havia por força alguma fotografia de Escobar pequeno”',sup:1,e:'“Havia por força” é dedução: a foto nunca aparece.'},
 {t:'“já lhe achei até um jeito dos pés de Escobar”',sup:1,e:'“Achei um jeito” é percepção dele.'},
 {t:'“Era o próprio, o exato, o verdadeiro Escobar.”',sup:1,e:'Parece fato, mas é o olhar dele, anos depois, já convencido.'},
 {t:'Quem olha um morto assim decerto amava.',sup:1,e:'“Decerto” entrega a suposição.'},
 {t:'Capitu calou-se: era quase uma confissão.',sup:1,e:'Calar-se é fato. “Quase uma confissão” é julgamento dele.'},
 {t:'O menino só podia ser filho dele.',sup:1,e:'“Só podia ser” é dedução.'},
 {t:'Sem dúvida os dois se entendiam pelo olhar.',sup:1,e:'“Sem dúvida” mostra certeza, não prova.'},
 {t:'“Escobar meteu-se a nadar, como usava fazer”',sup:0,e:'É fato. Atenção: aqui “como” indica costume, não comparação imaginada.'},
 {t:'“imita prima Justina, imita José Dias”',sup:0,e:'Fato: descreve o que o menino faz.'},
 {t:'“Cheguei a pegar na xícara”',sup:0,e:'Fato: ação contada por ele.'},
 {t:'Escobar morreu nadando no mar do Flamengo.',sup:0,e:'Fato do enredo.'},
 {t:'Capitu e Bentinho cresceram em casas vizinhas.',sup:0,e:'Fato: ninguém discute isso.'},
 {t:'Dona Glória prometeu fazer do filho um padre.',sup:0,e:'Fato: é a promessa que move o começo do livro.'}
],
CONTRA:[
 {b:'Eu me lembro de tudo, leitor. Não me falta nada.',o:[0,7,6],c:0,e:'No capítulo II ele mesmo confessa: “falto eu mesmo, e esta lacuna é tudo”.'},
 {b:'Fui eu, e ninguém mais, quem viu que ela era dissimulada.',o:[2,1,8],c:1,e:'As palavras são de José Dias. Bentinho só foi conferir se serviam.'},
 {b:'Meu ciúme sempre teve provas. Sempre!',o:[6,2,4],c:2,e:'Ele se compara a Otelo, a quem um lenço bastou. Ciúme não precisa de prova.'}
],
FINAIS:{q:'O manuscrito espera a sua última palavra sobre Capitu.',o:[
 {b:'<b>Culpada.</b> O narrador me convenceu.',t:'O livro que ele queria',f:[['vil','Então o leitor concorda. Culpada. Obrigado.'],['narr','O manuscrito se fecha satisfeito. Na última página, uma frase nova: “O leitor é dos meus.”'],['det','Estranho. Ganhei a discussão e quem está sorrindo é ele.']],l:'Condenar é possível, e muita gente leu assim. Mas repare: todas as provas que você usou passaram pela voz de quem acusa.'},
 {b:'<b>Inocente.</b> A acusação caiu.',t:'A absolvição sem testemunha',f:[['vil','Inocente? E onde está a prova, leitor?'],['narr','Você folheia o livro inteiro procurando a voz dela. Encontra só o que ele contou.'],['det','Defendi Capitu com as palavras do homem que a acusa. Não sobraram outras.']],l:'A acusação é fraca, mas o livro também não prova a inocência. Capitu nunca fala sem passar pela pena de Bentinho.'},
 {b:'<b>Não dá para saber.</b> E o livro foi escrito para isso.',t:'A lacuna é tudo',f:[['vil','Dúvida? Escrevi um livro inteiro para acabar com ela!'],['det','E conseguiu o contrário. Isso é que é escritor.'],['narr','A pena cai da mão do velho. A dúvida fica onde Machado a deixou: com quem lê.']],l:'É a leitura que o texto mais sustenta: a acusação vem de uma voz só, parte interessada e cheia de suposições.'}],
 secreto:[['capitu-adulta','Leitor. Você riscou as frases dele, uma por uma.'],['capitu-adulta','Só não perguntou por que quis tanto me julgar.'],['narr','Ela fecha o manuscrito por dentro. Desta vez, a última palavra não foi dele.']]}
};
