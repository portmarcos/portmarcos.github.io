/* Onde está Madame Rasura? — conteúdo. Personagens da perseguição e falas são invenção do jogo.
   Aspas com autor = trecho de domínio público conferido em edição digital (dez/2026). */
window.SUSP={
floreio:{n:'Barão Floreio',f:'metafora',fn:'Metáfora',d:'Troca as coisas umas pelas outras, sem avisar. Roupa florida, conversa florida.',deixou:'uma pétala de seda',falas:['“O tempo é um cavalo sem dono, e eu sou a cerca.”','“Meu bolso é um deserto; esta obra, o meu oásis.”','“A noite é o meu casaco.”']},
clara:{n:'Clara Escura',f:'antitese',fn:'Antítese',d:'Só fala por opostos. Até a roupa é metade branca, metade preta.',deixou:'um botão branco e um botão preto',falas:['“Chego cedo para sair tarde, entro rindo e saio chorando.”','“De dia descanso, de noite trabalho.”','“Quanto mais me procuram, menos me acham.”']},
avesso:{n:'Conde Avesso',f:'ironia',fn:'Ironia',d:'Diz o contrário do que pensa, com um sorriso torto.',deixou:'uma fita de máscara',falas:['“Que cadeado excelente! Levei quase dois segundos.”','“Adoro guardas atentos. Este dormia de olhos fechados, para enxergar melhor.”','“Parabéns pela segurança. Até a porta me deu boa-noite.”']},
fulvia:{n:'Fúlvia Exagero',f:'hiperbole',fn:'Hipérbole',d:'Com ela, tudo é um milhão. Até o cabelo é exagerado.',deixou:'uma conta de colar do tamanho de um limão',falas:['“Já esperei um milhão de anos nesta fila!”','“Estou morta de fome, comeria a cidade inteira!”','“Chorei um rio, e ele transbordou.”']},
talqual:{n:'Zé Tal-Qual',f:'comparacao',fn:'Comparação',d:'Tudo para ele é como outra coisa. Usa dois relógios iguais.',deixou:'um relógio de pulso, igual a outro que ele ainda usa',falas:['“Sou rápido como coice de mula.”','“Este livro pesa que nem consciência.”','“Fiquei quieto tal qual santo em altar.”']},
rasura:{n:'Madame Rasura',f:'elipse',fn:'Elipse',chefe:1,d:'A chefe. Come as palavras: a frase chega com um buraco, e a gente entende mesmo assim.',deixou:'farelo de borracha',falas:['“Eu levo o livro; você, a culpa.”','“No bolso esquerdo, a rima; no direito, a pressa.”','“Eles leem os livros; eu, só as etiquetas.”']}
};
window.FIG={metafora:['Metáfora','Diz que uma coisa é outra, sem “como”.'],antitese:['Antítese','Põe opostos lado a lado.'],ironia:['Ironia','Diz uma coisa para dar a entender o contrário.'],hiperbole:['Hipérbole','Exagera de propósito.'],comparacao:['Comparação','Aproxima com “como”, “que nem”, “tal qual”.'],elipse:['Elipse','Omite uma palavra que dá para adivinhar.']};
/* pistas: da mais difícil para a mais fácil */
window.LUG={
salvador:{n:'Salvador, século XVII',o:'Poemas de Gregório de Matos',e:'Barroco',bg:'bg-salvador',jogo:'duelo',gente:[['copista','O copista'],['vendedora','A vendedora']],
 pistas:['Queria ouvir poemas que ninguém imprimiu e que correm copiados à mão.','Perguntou se era verdade que lá tem um conselheiro em cada canto.','Disse que ia atrás de um poeta apelidado de Boca do Inferno.','Falou de ouro nas igrejas, pecado, perdão e muita fofoca.'],
 calmo:['Aqui, um verso ruim custa mais caro que uma dívida.','Ninguém estranho passou hoje. E olhe que eu reparo em todo mundo.']},
maranhao:{n:'São Luís do Maranhão, 1859',o:'Úrsula, de Maria Firmina dos Reis',e:'Romantismo',bg:'bg-maranhao',jogo:'fuga',gente:[['tipografo','O tipógrafo'],['professora','A professora']],
 pistas:['Procurava um romance em que quem conta a travessia do navio é quem a viveu.','Queria um livro assinado só “Uma Maranhense”.','Perguntou por uma personagem chamada Susana.','Disse que ia à terra da primeira romancista que enfrentou a escravidão.'],
 calmo:['Imprimo o que me trazem. Hoje não me trouxeram nada.','Quem sabe ler tem de ler também para os outros.']},
vilarica:{n:'Vila Rica, século XVIII',o:'Marília de Dirceu, de Tomás Antônio Gonzaga',e:'Arcadismo',bg:'bg-vilarica',gente:[['garimpeiro','O garimpeiro'],['pastora','A pastora de festa']],
 pistas:['Queria conhecer um juiz que se finge de pastor.','Comprou um cajado enfeitado e disse que ia viver o agora, no campo.','Perguntou o preço do ouro e falou mal de um tal quinto.','Suspirava por uma moça chamada Marília.'],
 calmo:['De cada cinco pedrinhas, uma já não é minha.','O doutor passa a tarde contando ovelhas que não tem.']},
coimbra:{n:'Coimbra, 1843',o:'Canção do Exílio, de Gonçalves Dias',e:'Romantismo',bg:'bg-coimbra',gente:[['estudante','O estudante'],['livreira','A livreira']],
 pistas:['Levou casaco grosso e disse que lá as aves não cantam como aqui.','Queria encontrar um brasileiro que tem saudade de palmeiras.','Ia atravessar o mar para achar um poema escrito longe de casa.','Assobiava igual a um sabiá.'],
 calmo:['Um colega brasileiro só fala da terra dele. Diz que lá o céu tem mais estrelas.','Com este frio, nem ladrão sai.']},
matacavalos:{n:'Rua de Matacavalos, 1857',o:'Dom Casmurro, de Machado de Assis',e:'Realismo',bg:'bg-matacavalos',gente:[['josedias','José Dias'],['capitu','Capitu']],
 pistas:['Procurava uma casa onde um agregado adora superlativos.','Queria saber se ela traiu ou não traiu.','Falou de um seminário, de uma promessa e de olhos de ressaca.','Ia ver o quintal da vizinha de um tal Bentinho.'],
 calmo:['Nada vi, e o que não vi foi claríssimo!','Se alguém entrou aqui, foi pela imaginação de Bentinho.']},
inocencia:{n:'Sertão de Mato Grosso, 1860',o:'Inocência, de Visconde de Taunay',e:'Romantismo regionalista',bg:'bg-inocencia',gente:[['meyer','Meyer'],['cirino','Cirino']],
 pistas:['Levou uma rede de caçar borboletas.','Ia a uma casa onde o pai tranca a filha e desconfia de todo mundo.','Falou de um curandeiro que carrega um manual de medicina.','Disse que lá as casas ficam a dias de cavalo umas das outras.'],
 calmo:['A única fugitiva que persigo tem asas azuis!','Por aqui, visita se anuncia de longe, pela poeira.']},
januario:{n:'Rua de São Januário, começo da República',o:'Triste Fim de Policarpo Quaresma, de Lima Barreto',e:'Pré-Modernismo',bg:'bg-januario',gente:[['ricardo','Ricardo Coração dos Outros'],['olga','Olga']],
 pistas:['Perguntou como se diz “ladra” em tupi.','Queria ver um major que estuda violão e só lê livro nacional.','Disse que ia pedir um favor ao governo e já esperava ouvir não.','Falou de um requerimento que virou piada na cidade.'],
 calmo:['Toquei a tarde inteira na calçada. Só passaram os vizinhos, cochichando.','Meu padrinho chegou às quatro e quinze, como sempre. Mais ninguém.']},
macunaima:{n:'São Paulo, 1928',o:'Macunaíma, de Mário de Andrade',e:'Modernismo, 1ª fase',bg:'bg-sp',jogo:'macunaima',gente:[['motorneiro','O motorneiro'],['datilografa','A datilógrafa']],
 pistas:['Procurava um livro que o autor chamou de rapsódia, costurado com lendas do país inteiro.','Queria uma pedra verde em forma de bicho, que está com um gigante.','Falou de um herói que mudou da mata para a cidade das máquinas.','Bocejou e disse: “Ai! que preguiça!…”'],
 calmo:['Aqui todo mundo corre. Se alguém passou correndo, nem reparei.','Datilografei quarenta cartas hoje. Nenhuma era de ladrão.']},
bilac:{n:'Rio de Janeiro, 1888',o:'Poesias, de Olavo Bilac',e:'Parnasianismo',bg:'bg-oficina',jogo:'bilac',gente:[['ourives','O ourives'],['jornalista','O jornalista']],
 pistas:['Contava sílabas nos dedos e só parava no dez.','Disse que ia ver um poeta com inveja de quem trabalha o ouro.','Queria um verso limado, polido, com rima de pedra preciosa.','Perguntou se é preciso perder o senso para ouvir estrelas.'],
 calmo:['Aqui só entra quem tem paciência. Ladrão não tem.','Notícia de hoje: nenhuma. Notícia de amanhã: também nenhuma.']},
cortico:{n:'Botafogo, Rio, Segundo Reinado',o:'O Cortiço, de Aluísio Azevedo',e:'Naturalismo',bg:'bg-cortico',gente:[['rita-baiana','Rita Baiana'],['joao-romao','João Romão']],
 pistas:['Procurava um livro em que o personagem principal é um lugar cheio de gente.','Falou de um dono de venda que economiza até no próprio prato.','Queria ver lavadeiras, tinas e um muro entre dois vizinhos rivais.','Levou sabão e uma trouxa: disse que lá se mora parede com parede.'],
 calmo:['Se passou, não dançou. E quem não dança eu não vejo.','Não vi ninguém. E, se visse, cobrava aluguel.']},
iracema:{n:'Litoral do Ceará, início da colonização',o:'Iracema, de José de Alencar',e:'Romantismo, 1ª geração',bg:'bg-iracema',gente:[['iracema','Iracema'],['martim','Martim']],
 pistas:['Procurava um romance que inventa uma lenda para o nascimento de um estado.','Queria achar uma moça que guarda um segredo da sua gente.','Falou de um guerreiro branco e de lábios comparados ao mel.','Embarcou numa jangada, rumo ao Ceará.'],
 calmo:['Só o vento e a jandaia passaram por aqui.','Ando perdido, mas ladrão eu teria visto.']},
guarani:{n:'Serra dos Órgãos, 1604',o:'O Guarani, de José de Alencar',e:'Romantismo, 1ª geração',bg:'bg-guarani',gente:[['peri','Peri'],['cecilia','Cecília']],
 pistas:['Queria ver um indígena desenhado com jeito de cavaleiro medieval.','Falou de um fidalgo que fez da casa uma fortaleza na serra.','Perguntou por um romance que virou ópera de Carlos Gomes.','Ia procurar Ceci e o seu protetor.'],
 calmo:['Conheço cada galho desta mata. Nenhum foi quebrado hoje.','Peri teria me avisado.']},
senhora:{n:'Salão no Rio de Janeiro, Segundo Reinado',o:'Senhora, de José de Alencar',e:'Romantismo urbano',bg:'bg-senhora',gente:[['aurelia','Aurélia Camargo'],['seixas','Fernando Seixas']],
 pistas:['Procurava um livro dividido em Preço, Quitação, Posse e Resgate.','Queria conhecer uma moça que comprou o próprio marido.','Falou de um dote de cem contos de réis.','Disse que ia ver um casamento que começou como negócio.'],
 calmo:['Tudo nesta sala tem preço, menos a minha resposta: não vi.','Vendi quase tudo na vida. Informação eu não tenho.']},
sargento:{n:'Rio de Janeiro, no tempo do rei',o:'Memórias de um Sargento de Milícias, de Manuel Antônio de Almeida',e:'Romantismo, com humor de costumes',bg:'bg-sargento',gente:[['leonardo','Leonardo Pataca'],['maria','Maria da Hortaliça']],
 pistas:['Queria um herói malandro, que apronta desde menino.','Falou de um romance que começou com uma pisadela e um beliscão.','Tinha medo de um tal major Vidigal.','Perguntou pelo filho de um meirinho chamado Leonardo.'],
 calmo:['Se o Vidigal não prendeu, é porque não passou.','Passou gente, passou festa, passou procissão. Ladrão, não.']},
moreninha:{n:'Uma ilha perto do Rio, 1844',o:'A Moreninha, de Joaquim Manuel de Macedo',e:'Romantismo urbano',bg:'bg-moreninha',gente:[['carolina','Carolina'],['filipe','Filipe']],
 pistas:['Ia atrás de uma aposta: quem se apaixonasse teria de escrever um romance.','Falou de estudantes de medicina passando o feriado numa ilha.','Queria achar uma promessa de amor feita na infância, à beira-mar.','Perguntou por uma moça travessa chamada Carolina.'],
 calmo:['Se ele viesse, eu já teria pregado uma peça nele.','Convidei meio mundo. Ladrão não estava na lista.']},
isaura:{n:'Fazenda em Campos dos Goytacazes, anos 1840',o:'A Escrava Isaura, de Bernardo Guimarães',e:'Romantismo',bg:'bg-isaura',gente:[['isaura','Isaura'],['alvaro','Álvaro']],
 pistas:['Procurava um romance contra a escravidão que virou novela de TV famosa no mundo todo.','Falou de uma moça que foge do senhor para ser dona da própria vida.','Queria ver um baile no Recife em que uma identidade é descoberta.','Ia a uma fazenda onde manda um tal Leôncio.'],
 calmo:['Aqui, quem foge tem razão. Mas ladrão eu não vi.','Procuro justiça. Ladrão, hoje, não.']},
castro:{n:'São Paulo, 1868',o:'O Navio Negreiro, de Castro Alves',e:'Romantismo, 3ª geração',bg:'bg-castro',gente:[['declamador','O declamador'],['estudante','O estudante']],
 pistas:['Queria ouvir versos feitos para a praça, em voz alta, contra uma injustiça.','Falou de um albatroz que vê do alto o que acontece no mar.','Procurava o poeta dos escravizados.','Perguntou por um poema que se passa no convés de um tumbeiro.'],
 calmo:['Quando declamo, até o relógio para. Ninguém roubaria nada.','A Faculdade inteira discute a abolição. Ninguém falou de roubo.']},
bras:{n:'Chácara em Catumbi, Rio, 1869',o:'Memórias Póstumas de Brás Cubas, de Machado de Assis',e:'Realismo',bg:'bg-bras',gente:[['senhora','A senhora de luto'],['medico','O médico da família']],
 pistas:['Procurava um livro que começa pelo enterro de quem conta a história.','Falou de um emplasto que curaria a tristeza do mundo.','Queria um narrador que conversa com o leitor e implica com ele.','Disse que ia ver um livro dedicado a um verme.'],
 calmo:['Vim ao enterro. Éramos poucos, e nenhum era ladrão.','O paciente morreu. Mesmo assim, não para de falar.']},
itaguai:{n:'Itaguaí, tempo colonial',o:'O Alienista, de Machado de Assis',e:'Realismo',bg:'bg-itaguai',gente:[['medico','O doutor'],['boticario','O boticário']],
 pistas:['Procurava uma cidade em que quase todo mundo foi parar no hospício.','Queria saber quem decide o que é normal.','Falou de uma tal Casa Verde.','Perguntou por um médico chamado Simão Bacamarte.'],
 calmo:['O senhor pergunta demais. Interessante… posso anotar isso?','Fale baixo. Aqui, quem pergunta muito é internado.']},
canudos:{n:'Canudos, Bahia, 1897',o:'Os Sertões, de Euclides da Cunha',e:'Pré-Modernismo',bg:'bg-canudos',gente:[['vaqueiro','O vaqueiro'],['jornalista','O repórter']],
 pistas:['Procurava um livro em três partes: a terra, o homem e a luta.','Falou de um repórter que chegou com uma certeza e voltou com uma denúncia.','Queria ver o arraial de Antônio Conselheiro.','Levou chapéu de couro e disse que o sertanejo é forte.'],
 calmo:['Rastro de gente de fora eu conheço. Hoje não tem.','Vim contar uma guerra. Roubo, ainda não anotei.']},
quinze:{n:'Quixadá, Ceará, 1915',o:'O Quinze, de Rachel de Queiroz',e:'Modernismo, 2ª fase',bg:'bg-quinze',gente:[['sertaneja','A sertaneja'],['retirante','O retirante']],
 pistas:['Procurava o romance de estreia de uma autora que mal tinha vinte anos.','Falou de um ano que virou nome de seca.','Queria achar a professora Conceição e a família de Chico Bento.','Perguntou o caminho do trem para Fortaleza, por causa da estiagem.'],
 calmo:['Por aqui só passa gente indo embora.','Andei léguas. Não cruzei com nenhum ladrão.']},
severina:{n:'Do Agreste ao Recife, pelo rio Capibaribe',o:'Morte e Vida Severina, de João Cabral de Melo Neto',e:'Modernismo, 3ª fase',bg:'bg-severina',gente:[['retirante','O retirante'],['operaria','A vizinha do mangue']],
 pistas:['Procurava um auto de Natal que acontece no mangue.','Queria seguir um rio que serve de estrada até o mar.','Falou de um homem com o mesmo nome de muita gente.','Perguntou por um tal Severino.'],
 calmo:['Meu nome é igual ao de muitos. O dele eu não ouvi.','Hoje só nasceu menino. Notícia boa, não é?']},
veredas:{n:'Sertão dos Gerais',o:'Grande Sertão: Veredas, de João Guimarães Rosa',e:'Modernismo, 3ª fase',bg:'bg-veredas',gente:[['jagunco','O jagunço'],['veredeira','A veredeira']],
 pistas:['Procurava um livro sem capítulos, contado de uma vez a um visitante.','Queria palavras que não estão no dicionário.','Falou de um pacto que ninguém sabe se aconteceu.','Perguntou por Riobaldo e Diadorim.'],
 calmo:['Viver já é arriscado. Ladrão, então, nem me fale.','Só passou o buriti, que não passa.']},
clarice:{n:'Rio de Janeiro, 1960',o:'Laços de Família, de Clarice Lispector',e:'Modernismo, 3ª fase',bg:'bg-clarice',gente:[['ana','Ana'],['menina','A menina do livro']],
 pistas:['Procurava histórias em que quase nada acontece por fora e tudo muda por dentro.','Queria pegar um bonde até o Jardim Botânico.','Falou de uma dona de casa que vê um cego mascando chicles.','Perguntou o que é epifania.'],
 calmo:['Eu estava olhando pela janela do bonde. Não sei o que vi.','Não vi. Estava lendo!']},
caninde:{n:'Canindé, São Paulo, anos 1950',o:'Quarto de Despejo, de Carolina Maria de Jesus',e:'Literatura contemporânea',bg:'bg-caninde',gente:[['catadora','A catadora de papel'],['vizinha','A vizinha']],
 pistas:['Procurava um diário escrito em cadernos achados no lixo.','Queria ler sobre a fome contada por quem a sentiu.','Falou de uma autora que catava papel e registrava a favela dia a dia.','Perguntou por que alguém chamaria a favela de quarto de despejo.'],
 calmo:['Eu anoto tudo. Hoje não anotei ladrão.','Se ele roubou livro, aqui a gente devolve lendo.']},
torto:{n:'Fazenda Água Negra, Bahia',o:'Torto Arado, de Itamar Vieira Junior',e:'Literatura contemporânea',bg:'bg-torto',gente:[['bibiana','Bibiana'],['belonisia','Belonísia']],
 pistas:['Procurava um romance deste século sobre quem planta numa terra que não é sua.','Falou de duas irmãs e de uma faca guardada numa mala.','Queria um livro em que uma irmã empresta a voz à outra.','Perguntou por Bibiana e Belonísia, na Chapada Diamantina.'],
 calmo:['Eu falo pelas duas: não passou ninguém.','(Ela faz que não com a cabeça e volta para a roça.)']}
};
window.OBJ={
muiraquita:{n:'a muiraquitã',img:'obj-muiraquita',v:'“Ai! que preguiça!…”',certo:'Macunaíma, de Mário de Andrade',ano:'1928',errados:['Iracema, de José de Alencar','O Guarani, de José de Alencar'],dica:'A frase é o bordão de um herói modernista, nada idealizado.',porque:'Iracema e Peri são heróis perfeitos do Romantismo. O modernista Mário de Andrade criou o oposto: um “herói sem nenhum caráter”, cheio de defeitos e de graça.'},
espelho:{n:'o espelho de Vieira',img:'obj-espelho',v:'“Para um homem se ver a si mesmo, são necessárias três coisas: olhos, espelho e luz.”',certo:'Sermão da Sexagésima, de Padre Antônio Vieira',ano:'1655',errados:['Marília de Dirceu, de Tomás Antônio Gonzaga','Canção do Exílio, de Gonçalves Dias'],dica:'É a fala de um pregador que quer convencer passo a passo.',porque:'No sermão, o espelho é a doutrina, a luz é a graça e os olhos são o conhecimento. É o conceptismo do Barroco.'},
lira:{n:'a lira de Dirceu',img:'obj-lira',v:'“Ornemos nossas testas com as flores, / E façamos de feno um brando leito”',certo:'Marília de Dirceu, de Tomás Antônio Gonzaga',ano:'1792',errados:['Sermão da Sexagésima, de Padre Antônio Vieira','Úrsula, de Maria Firmina dos Reis'],dica:'Campo, flores e um convite para aproveitar o momento.',porque:'O convite para viver o agora é o carpe diem, e o cenário de feno e flores é o bucolismo: Arcadismo.'},
sabia:{n:'o sabiá do exílio',img:'obj-sabia',v:'“As aves, que aqui gorjeiam, / Não gorjeiam como lá.”',certo:'Canção do Exílio, de Gonçalves Dias',ano:'1843',errados:['Poemas de Gregório de Matos','Marília de Dirceu, de Tomás Antônio Gonzaga'],dica:'Quem fala está longe de casa. “Aqui” não é o Brasil.',porque:'A saudade da pátria e a natureza exaltada marcam a primeira geração do Romantismo.'}
};
/* Duelo de sátira. a = provocação da ladeira; m = provocação do conselheiro; r = resposta (rima com as duas) */
window.VERSOS=[
{id:'cao',tec:'Antítese',a:'Sou conselheiro afamado,\nmando em toda a região!',m:'Governo, com um só dedo,\no comércio e a nação!',r:'E a panela, coitada,\nquem governa é o seu cão.',x:'O grande (a nação) contra o pequeno (a panela).'},
{id:'vizinha',tec:'Ironia',a:'Minha família é tão nobre\nque descende de rainha!',m:'Tenho brasão na parede\ne uma espada na bainha!',r:'Que nobreza! Só a dívida\né sua. O resto é da vizinha.',x:'“Que nobreza!” quer dizer o contrário.'},
{id:'soprar',tec:'Hipérbole',a:'Com um sopro eu te derrubo,\nfaço a ladeira tombar!',m:'Basta um grito do meu peito\npara secar todo o mar!',r:'Guarde o fôlego, senhor:\nhá uma sopa por soprar.',x:'O exagero dele cai numa coisa miúda: a sopa.'},
{id:'gente',tec:'Antítese',a:'Eu rezo mais do que todos,\nsou humilde penitente!',m:'Jejuo quarenta dias,\nsou modelo de inocente!',r:'Bate no peito de dia\ne, de noite, engana a gente.',x:'Dia e noite: a fachada contra o que se faz escondido.'},
{id:'escritor',tec:'Ironia',a:'Falo latim e francês,\nchamem-me sempre doutor!',m:'Li mil livros num só mês,\ncurvem-se ao grande leitor!',r:'Abriu o livro ao contrário\ne saudou o escritor.',x:'Elogia o “leitor” para mostrar que ele não lê.'},
{id:'besteira',tec:'Metáfora',a:'Que casaco mais furado!\nIsso é roupa ou é peneira?',m:'Quem te vestiu, criatura?\nFoi rasgo ou foi costureira?',r:'É janela: o vento entra\ne leva a sua besteira.',x:'O buraco do casaco vira janela.'},
{id:'vizinho',tec:'Ironia',a:'Teu violão desafina,\nparece gato no espinho!',m:'Essa tua cantoria\nespanta até passarinho!',r:'Até bicho entende verso.\nSó falta você, vizinho.',x:'Parece concordar e vira o jogo no último verso.'},
{id:'mercado',tec:'Jogo de palavras',a:'Tenho as mãos limpas, senhores,\nsou por todos respeitado!',m:'No meu cargo é tudo limpo:\nnunca fui investigado!',r:'Limpo, sim: limpou o cofre,\na gaveta e o mercado.',x:'“Limpo” muda de sentido: de honesto para esvaziado.'},
{id:'vendida',tec:'Antítese',a:'Vou mandar calar teu verso,\ntua rima está proibida!',m:'Queimo teus papéis na praça\ne tua voz sai vencida!',r:'Papel cala, o povo canta:\na cópia já foi vendida.',x:'Calar contra cantar. Era assim que a sátira corria: de cópia em cópia.'}
];
/* Memórias de Susana, na travessia */
window.MEM=[
{t:'“Liberdade! Liberdade... ah! Eu a gozei na minha mocidade!”',q:'Quem fala?',o:['Alguém que nasceu livre e foi capturado','Alguém que nunca soube o que era ser livre'],c:0,e:'Susana lembra a vida livre na África, antes da captura.'},
{t:'“Meteram-me a mim e a mais trezentos companheiros de infortúnio e de cativeiro no estreito e infecto porão de um navio.”',q:'O que muda quando é Susana quem conta?',o:['Nada: a cena é a mesma','A dor vem de quem viveu, não de quem olha de fora'],c:1,e:'Em 1859, era raríssimo um romance dar essa voz a uma mulher escravizada.'},
{t:'“Tranquila no seio da felicidade, via despontar o sol rutilante e ardente do meu país”',q:'“Meu país”, para Susana, é…',o:['o Brasil','a terra dela, na África'],c:1,e:'O romance lembra que ninguém nasceu escravo: havia país, família e nome.'}
];

/* Macunaíma: palavras da língua brasileira. o: t = tupi, a = línguas africanas, i = imigrantes e viagens */
window.PALAVRAS=[
{p:'pipoca',o:'t',s:'do tupi: a pele que estoura'},{p:'capivara',o:'t',s:'do tupi: o que come capim'},{p:'arapuca',o:'t',s:'do tupi: armadilha de pegar passarinho'},{p:'carioca',o:'t',s:'do tupi; a explicação mais conhecida é “casa de branco”'},
{p:'cafuné',o:'a',s:'do quimbundo, língua de Angola'},{p:'caçula',o:'a',s:'do quimbundo: o último filho'},{p:'moleque',o:'a',s:'do quimbundo: menino'},{p:'dengo',o:'a',s:'de língua banta: manha, carinho'},
{p:'tchau',o:'i',s:'do italiano ciao'},{p:'bonde',o:'i',s:'do inglês bond, o bilhete da passagem'},{p:'garagem',o:'i',s:'do francês garage'},{p:'pizza',o:'i',s:'do italiano, chegou com os imigrantes'}];
window.ORIG={t:'Tupi',a:'Línguas africanas',i:'Outros povos (imigração e comércio)'};
/* Desafio do gigante: a primeira opção é a certa (o jogo embaralha) */
window.GIGANTE=[
{f:'Solicito a imediata evacuação deste recinto!',o:['Cai fora daqui, já!','Limpa esse chão aí, faz favor!','Fica à vontade, a casa é sua!'],e:'“Evacuar o recinto” é sair do lugar. O sentido é o mesmo; o que muda é a roupa da frase.'},
{f:'A supracitada pedra integra o meu patrimônio.',o:['Essa pedra aí é minha.','Essa pedra tá em cima do telhado.','Vou te dar essa pedra.'],e:'“Supracitada” é a que já foi falada. “Patrimônio” são os bens de alguém.'},
{f:'Vossa mercê ignora com quem estabelece diálogo?',o:['Cê sabe com quem tá falando?','Por que cê tá me ignorando?','Cê quer bater um papo comigo?'],e:'“Ignorar”, aqui, é não saber. E veja a viagem da palavra: vossa mercê, vosmecê, você, cê.'},
{f:'Far-lhe-ei uma proposta irrecusável.',o:['Vou te fazer uma proposta boa demais.','Fiz uma proposta, e cê recusou.','Não vou te propor nada.'],e:'“Far-lhe-ei” é a mesóclise, com o pronome no meio do verbo. No dia a dia, dizemos “vou te fazer”.'},
{f:'Agora vossa mercê: diga, em linguagem de carta ao juiz, ‘Devolve a pedra, que ela não é tua, não!’',o:['Solicito a devolução da pedra, que não lhe pertence.','Agradeço a pedra que me pertence.','Solicito uma pedra nova, pois a sua quebrou.'],e:'Quem domina as duas falas escolhe a que serve para cada hora. Nenhuma é errada: cada situação pede uma.'}];
/* Bilac: só palavras que começam por consoante, para nenhuma vogal se juntar com a seguinte (elisão) */
window.SILABAS=['luz','sol','céu','voz','paz','mel','cruz','lu-a','ro-sa','ver-so','pra-ta','tem-plo','mu-sa','li-ra','bron-ze','gre-go','ru-bi','cris-tal','nu-vem','sel-va','már-mo-re','pé-ro-la','sa-fi-ra','co-lu-na','se-re-no','per-fu-me','di-vi-no','ce-les-te','re-lu-zen-te','di-a-man-te','bor-bo-le-ta','de-li-ca-da','pri-ma-ve-ra'];
window.RIMAS={A:['mar','lu-ar','bri-lhar','so-nhar','can-tar','bu-ri-lar','la-pi-dar'],B:['flor','cor','ful-gor','lou-vor','vi-gor','tre-mor','bei-ja-flor']};
