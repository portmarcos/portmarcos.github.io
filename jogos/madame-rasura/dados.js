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
pasargada:{n:'Pasárgada, fora de qualquer mapa',o:'Poemas de Manuel Bandeira',e:'Modernismo, 1ª fase',bg:'bg-pasargada',jogo:'pasargada',gente:[['viajante','O viajante'],['carteiro','O carteiro perdido']],
 pistas:['Procurava um lugar que nenhum navio encontra, porque foi feito só de desejo.','Queria morar num reino onde ele fosse íntimo de quem manda.','Falou de um poeta doente que sonhou com bicicleta, burro bravo e banho de mar.','Perguntou o caminho de uma antiga cidade persa que virou poema de Manuel Bandeira.'],
 calmo:['Aqui só entra quem está cansado da vida lá fora. Ladrão, não vi.','Ando há dias com esta carta. O endereço diz só: “lá, onde tudo é melhor”.']},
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
matacavalos:{n:'Rua de Matacavalos, 1857',o:'Dom Casmurro, de Machado de Assis',e:'Realismo',bg:'bg-matacavalos',jogo:'casmurro',gente:[['josedias','José Dias'],['capitu','Capitu']],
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
cortico:{n:'Botafogo, Rio, Segundo Reinado',o:'O Cortiço, de Aluísio Azevedo',e:'Naturalismo',bg:'bg-cortico',jogo:'cortico',gente:[['rita-baiana','Rita Baiana'],['joao-romao','João Romão']],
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
itaguai:{n:'Itaguaí, tempo colonial',o:'O Alienista, de Machado de Assis',e:'Realismo',bg:'bg-itaguai',jogo:'alienista',gente:[['medico','O doutor'],['boticario','O boticário']],
 pistas:['Procurava uma cidade em que quase todo mundo foi parar no hospício.','Queria saber quem decide o que é normal.','Falou de uma tal Casa Verde.','Perguntou por um médico chamado Simão Bacamarte.'],
 calmo:['O senhor pergunta demais. Interessante… posso anotar isso?','Fale baixo. Aqui, quem pergunta muito é internado.']},
canudos:{n:'Canudos, Bahia, 1897',o:'Os Sertões, de Euclides da Cunha',e:'Pré-Modernismo',bg:'bg-canudos',jogo:'sertoes',gente:[['vaqueiro','O vaqueiro'],['jornalista','O repórter']],
 pistas:['Procurava um livro em três partes: a terra, o homem e a luta.','Falou de um repórter que chegou com uma certeza e voltou com uma denúncia.','Queria ver o arraial de Antônio Conselheiro.','Levou chapéu de couro e disse que o sertanejo é forte.'],
 calmo:['Rastro de gente de fora eu conheço. Hoje não tem.','Vim contar uma guerra. Roubo, ainda não anotei.']},
quinze:{n:'Quixadá, Ceará, 1915',o:'O Quinze, de Rachel de Queiroz',e:'Modernismo, 2ª fase',bg:'bg-quinze',gente:[['sertaneja','A sertaneja'],['retirante','O retirante']],
 pistas:['Procurava o romance de estreia de uma autora que mal tinha vinte anos.','Falou de um ano que virou nome de seca.','Queria achar a professora Conceição e a família de Chico Bento.','Perguntou o caminho do trem para Fortaleza, por causa da estiagem.'],
 calmo:['Por aqui só passa gente indo embora.','Andei léguas. Não cruzei com nenhum ladrão.']},
severina:{n:'Do Agreste ao Recife, pelo rio Capibaribe',o:'Morte e Vida Severina, de João Cabral de Melo Neto',e:'Modernismo, 3ª fase',bg:'bg-severina',gente:[['retirante','O retirante'],['operaria','A vizinha do mangue']],
 pistas:['Procurava um auto de Natal que acontece no mangue.','Queria seguir um rio que serve de estrada até o mar.','Falou de um homem com o mesmo nome de muita gente.','Perguntou por um tal Severino.'],
 calmo:['Meu nome é igual ao de muitos. O dele eu não ouvi.','Hoje só nasceu menino. Notícia boa, não é?']},
veredas:{n:'Sertão dos Gerais',o:'Grande Sertão: Veredas, de João Guimarães Rosa',e:'Modernismo, 3ª fase',bg:'bg-veredas',jogo:'veredas',gente:[['jagunco','O jagunço'],['veredeira','A veredeira']],
 pistas:['Procurava um livro sem capítulos, contado de uma vez a um visitante.','Queria palavras que não estão no dicionário.','Falou de um pacto que ninguém sabe se aconteceu.','Perguntou por Riobaldo e Diadorim.'],
 calmo:['Viver já é arriscado. Ladrão, então, nem me fale.','Só passou o buriti, que não passa.']},
clarice:{n:'Rio de Janeiro, 1960',o:'Laços de Família, de Clarice Lispector',e:'Modernismo, 3ª fase',bg:'bg-clarice',gente:[['ana','Ana'],['menina','A menina do livro']],
 pistas:['Procurava histórias em que quase nada acontece por fora e tudo muda por dentro.','Queria pegar um bonde até o Jardim Botânico.','Falou de uma dona de casa que vê um cego mascando chicles.','Perguntou o que é epifania.'],
 calmo:['Eu estava olhando pela janela do bonde. Não sei o que vi.','Não vi. Estava lendo!']},
vidas:{n:'Caatinga de Alagoas, anos 1930',o:'Vidas Secas, de Graciliano Ramos',e:'Modernismo, 2ª fase',bg:'bg-caatinga',jogo:'vidas',gente:[['fabiano','Fabiano'],['sinhavitoria','Sinhá Vitória']],
 pistas:['Procurava uma família em que só a cachorra tem nome de bicho grande.','Queria um livro que começa e termina com gente andando.','Falou de um homem que pensa muito e quase não consegue dizer nada.','Levou um punhado de sementes, para conferir a conta do patrão.'],
 calmo:['Hum… hum… Aqui só passou o vento.','Contei as galinhas duas vezes. Não falta nenhuma.']},
drummond:{n:'De Itabira ao Rio, 1930 a 1945',o:'Poemas de Carlos Drummond de Andrade',e:'Modernismo, 2ª fase',bg:'bg-itabira',jogo:'drummond',gente:[['funcionario','O funcionário'],['operaria40','A operária']],
 pistas:['Procurava uma estrada em que se tropeça sempre na mesma coisa.','Queria saber para onde um tal de José ia marchando.','Falou de um baile em que cada um amava o par errado.','Disse que ia pisar numa flor que nasceu no asfalto.'],
 calmo:['Carimbei papéis a manhã inteira. Ladrão nenhum preencheu formulário.','Na saída da fábrica passa muita gente. Correndo, hoje, ninguém.']},
cecilia:{n:'Um porto ao luar, 1939',o:'Poemas de Cecília Meireles',e:'Modernismo, 2ª fase',bg:'bg-luar',jogo:'cecilia',gente:[['barqueiro','O barqueiro'],['mestra','A professora']],
 pistas:['Procurava um espelho em que alguém perdeu o próprio rosto.','Queria embarcar num navio que leva um sonho para o fundo.','Falou de versos leves, feitos de vento, mar e música.','Perguntou se levava isto ou aquilo, e não conseguia escolher.'],
 calmo:['A maré subiu e desceu. Foi só o que passou por aqui.','Hoje lemos um poema em voz alta, e a turma inteira ficou quieta. Ninguém saiu correndo.']},
caninde:{n:'Canindé, São Paulo, anos 1950',o:'Quarto de Despejo, de Carolina Maria de Jesus',e:'Literatura contemporânea',bg:'bg-caninde',jogo:'despejo',gente:[['catadora','A catadora de papel'],['vizinha','A vizinha']],
 pistas:['Procurava um diário escrito em cadernos achados no lixo.','Queria ler sobre a fome contada por quem a sentiu.','Falou de uma autora que catava papel e registrava a favela dia a dia.','Perguntou por que alguém chamaria a favela de quarto de despejo.'],
 calmo:['Eu anoto tudo. Hoje não anotei ladrão.','Se ele roubou livro, aqui a gente devolve lendo.']},
torto:{n:'Fazenda Água Negra, Bahia',o:'Torto Arado, de Itamar Vieira Junior',e:'Literatura contemporânea',bg:'bg-torto',gente:[['bibiana','Bibiana'],['belonisia','Belonísia']],
 pistas:['Procurava um romance deste século sobre quem planta numa terra que não é sua.','Falou de duas irmãs e de uma faca guardada numa mala.','Queria um livro em que uma irmã empresta a voz à outra.','Perguntou por Bibiana e Belonísia, na Chapada Diamantina.'],
 calmo:['Eu falo pelas duas: não passou ninguém.','(Ela faz que não com a cabeça e volta para a roça.)']},
compadecida:{n:'Taperoá, sertão da Paraíba',o:'Auto da Compadecida, de Ariano Suassuna',e:'Teatro moderno',bg:'bg-tribunal',jogo:'tribunal',gente:[['fazendeiro','O Coronel'],['sertaneja','A lavadeira']],
 pistas:['Procurava uma peça em que o juízo final acaba em gargalhada.','Queria aprender a mentir com graça, por precisão e não por maldade.','Falou de um enterro de cachorro feito em latim.','Perguntou por João Grilo e Chicó.'],
 calmo:['Se alguém roubou, foi pobre. É sempre pobre. Aliás, prove o contrário!','Não sei. Só sei que não foi hoje.']},
cordel:{n:'Uma feira do Nordeste, 1910',o:'Folhetos de Leandro Gomes de Barros',e:'Literatura de cordel',bg:'bg-feira',jogo:'repente',gente:[['cordelista','O vendedor de folhetos'],['gravadora','A gravadora']],
 pistas:['Procurava livros pendurados num barbante.','Queria versos de sete sílabas, para cantar na praça.','Falou de um cavalo que soltava dinheiro.','Perguntou pelo pioneiro dos folhetos, um tal Leandro.'],
 calmo:['Folheto tem para todo gosto. Ladrão, não tenho.','Eu talho na madeira tudo o que vejo. Hoje não vi nada.']},
simbolos:{n:'Uma torre à beira-mar, fim do século XIX',o:'Poemas de Cruz e Sousa e Alphonsus de Guimaraens',e:'Simbolismo',bg:'bg-torre',jogo:'simbolos',gente:[['boemio','O rapaz da capa'],['senhora','A senhora de véu']],
 pistas:['Procurava versos que se ouvem antes de se entender.','Queria um som azul e um perfume dourado.','Falou de névoas, brancuras e violões que choram.','Perguntou por uma moça que viu duas luas, uma no céu e outra no mar.'],
 calmo:['Ouvi um sussurro. Era o vento, ou era um verso.','Passou uma sombra. Mas aqui tudo é sombra.']},
caminha:{n:'Porto Seguro, 1500',o:'Carta de Pero Vaz de Caminha',e:'Quinhentismo',bg:'bg-caminha',gente:[['escrivao','O escrivão'],['marinheiro','O marinheiro']],
 pistas:['Procurava um texto que não nasceu para ser literatura: era um relatório.','Queria a primeira notícia escrita sobre esta terra, do ponto de vista de quem chegou.','Falou de uma carta mandada a um rei chamado Manuel.','Embarcou numa caravela da frota de Cabral.'],
 calmo:['Anotei árvores, águas e gentes. Ladrão, nenhum.','Quem já estava aqui viu tudo. Pergunte a eles.']},
uraguai:{n:'Sete Povos das Missões, 1756',o:'O Uraguai, de Basílio da Gama',e:'Arcadismo',bg:'bg-missao',gente:[['missionario','O missionário'],['guarani','A moça guarani']],
 pistas:['Procurava um poema épico sem rima, sobre uma guerra no Sul.','Queria saber o que um tratado entre reis fez com quem morava na terra.','Falou de Cacambo e de Lindóia.','Ia às Missões, onde portugueses e espanhóis lutaram contra os guaranis.'],
 calmo:['O sino tocou, e ninguém faltou à chamada.','Assinaram um papel longe daqui. Ladrão maior do que esse eu não vi.']},
claudio:{n:'Vila Rica, 1768',o:'Obras, de Cláudio Manuel da Costa',e:'Arcadismo',bg:'bg-vilarica',gente:[['garimpeiro','O garimpeiro'],['estudante','O amigo do poeta']],
 pistas:['Procurava um árcade que, em vez de campinas, só via pedras.','Queria sonetos do poeta que se assinava Glauceste Satúrnio.','Falou do livro que costuma marcar o começo do Arcadismo no Brasil.','Perguntou por um dos poetas presos na Inconfidência, autor de sonetos sobre penhascos.'],
 calmo:['Pedra eu vejo muita. Ladrão, não.','Ele estuda a paisagem e reclama que ela é dura demais.']},
taverna:{n:'Uma taverna, noite alta, 1855',o:'Noite na Taverna, de Álvares de Azevedo',e:'Romantismo, 2ª geração',bg:'bg-taverna',jogo:'azevedo',gente:[['boemio','O rapaz da capa'],['taverneira','A taverneira']],
 pistas:['Procurava histórias de arrepiar, contadas à luz de vela.','Queria o Romantismo mais sombrio, o do mal do século.','Falou de rapazes que contam, um por um, o seu caso mais terrível.','Perguntou por um poeta que morreu aos vinte anos e gostava de Byron.'],
 calmo:['Já ouviu a minha história? Ninguém dorme depois.','Aqui todos inventam. Eu só lavo os copos.']},
quincas:{n:'De Barbacena ao Rio, 1867',o:'Quincas Borba, de Machado de Assis',e:'Realismo',bg:'bg-senhora',gente:[['herdeiro','O herdeiro'],['seixas','O amigo interesseiro']],
 pistas:['Procurava um homem e um cachorro com o mesmo nome.','Queria entender a filosofia que dá ao vencedor as batatas.','Falou de um professor de Minas que herdou uma fortuna.','Perguntou por Rubião e pelo Humanitismo.'],
 calmo:['Somos todos amigos aqui! Desde que recebi a herança, então…','Que ladrão? Eu só peço emprestado.']},
ateneu:{n:'Colégio interno no Rio, Segundo Reinado',o:'O Ateneu, de Raul Pompeia',e:'Realismo com traços impressionistas',bg:'bg-colegio',gente:[['aluno','O aluno interno'],['diretor','O diretor']],
 pistas:['Procurava um romance chamado pelo autor de “crônica de saudades”, com pouca saudade dentro.','Queria ver uma escola que parece uma pequena sociedade, com seus fortes e fracos.','Falou de um diretor muito vaidoso chamado Aristarco.','Perguntou por um menino, Sérgio, deixado pelo pai na porta do colégio.'],
 calmo:['Não posso contar nada. O senhor não sabe como é aqui.','No meu colégio não há ladrões! Há um retrato meu em cada sala.']},
canaa:{n:'Vale no Espírito Santo, fim do século XIX',o:'Canaã, de Graça Aranha',e:'Pré-Modernismo',bg:'bg-canaa',gente:[['imigrante','O imigrante'],['lavradora','A lavradora']],
 pistas:['Procurava um romance em que as personagens debatem o futuro do Brasil.','Queria ouvir dois imigrantes alemães que discordam em tudo.','Falou de uma terra prometida nas montanhas capixabas.','Perguntou por Milkau e Lentz.'],
 calmo:['Cheguei com uma mala e uma esperança. Ambas estão aqui.','Quem planta vê quem passa. Hoje, ninguém.']},
joaodorio:{n:'Ruas do Rio de Janeiro, 1908',o:'A Alma Encantadora das Ruas, de João do Rio',e:'Pré-Modernismo, crônica',bg:'bg-rua1908',gente:[['cronista','O cronista'],['ambulante','O vendedor de doces']],
 pistas:['Procurava um livro em que a rua é a personagem principal.','Queria aprender a flanar: andar sem pressa, reparando em tudo.','Falou de um repórter que misturou jornal e literatura.','Perguntou por crônicas sobre tatuadores, músicos de calçada e vendedores.'],
 calmo:['Vi quarenta tipos hoje, e todos dariam crônica. Ladrão, nenhum.','Quem passa compra cocada. Ele não comprou.']},
clara:{n:'Subúrbio do Rio, anos 1900',o:'Clara dos Anjos, de Lima Barreto',e:'Pré-Modernismo',bg:'bg-suburbio',gente:[['moca','A moça do subúrbio'],['carteiro','O carteiro']],
 pistas:['Procurava um romance sobre racismo e abandono, passado longe dos cartões-postais.','Queria ver um conquistador de violão que nunca responde pelo que faz.','Falou da filha de um carteiro que gosta de modinhas.','Perguntou por um tal Cassi Jones.'],
 calmo:['Da janela eu vejo a rua toda. Hoje, só o trem.','Entreguei as cartas todas. Nenhuma era dele.']},
simoes:{n:'Campos do Rio Grande do Sul',o:'Contos Gauchescos, de Simões Lopes Neto',e:'Pré-Modernismo, regionalismo',bg:'bg-pampa',gente:[['tropeiro','O velho vaqueano'],['gaucho','O gaúcho']],
 pistas:['Procurava contos ditos em voz alta por um velho que conhece cada coxilha.','Queria palavras como guasca, tchê e tapera.','Falou de um saco de moedas perdido na estrada e devolvido.','Perguntou pelo narrador Blau Nunes.'],
 calmo:['Rastro de forasteiro? Não vi, e olhe que eu leio até capim.','Sente, tome um mate. Ladrão aqui não passou.']},
cobranorato:{n:'Mata amazônica, 1931',o:'Cobra Norato, de Raul Bopp',e:'Modernismo, 1ª fase',bg:'bg-mata',gente:[['canoeiro','O canoeiro'],['meninoind','O menino do rio']],
 pistas:['Procurava um poema em que alguém veste a pele de uma cobra para viajar.','Queria uma viagem de lama, raízes e assombrações, ligada à Antropofagia.','Falou de um poeta gaúcho que escreveu sobre a Amazônia.','Perguntou pela filha da rainha Luzia.'],
 calmo:['O rio leva e traz. Hoje não trouxe ninguém.','Vi uma cobra bem grande. Ladrão, não.']},
casimiro:{n:'Barra de São João, 1859',o:'As Primaveras, de Casimiro de Abreu',e:'Romantismo, 2ª geração',bg:'bg-laranjal',jogo:'casimiro',gente:[['meninoeng','O menino do laranjal'],['poetaroca','O violeiro']],
 pistas:['Procurava um lugar que só existe na lembrança de quem cresceu.','Queria versos curtos, de embalar, com sete sílabas.','Falou de bananeiras, laranjais e borboletas azuis.','Perguntou por um poeta que tinha saudade dos seus oito anos.'],
 calmo:['Hoje só colhi pitanga. Ladrão, não vi nenhum.','Aqui a tarde não acaba nunca. Pelo menos, na lembrança.']},
saobernardo:{n:'Fazenda em Alagoas, anos 1930',o:'São Bernardo, de Graciliano Ramos',e:'Modernismo, 2ª fase',bg:'bg-saobernardo',jogo:'saobernardo',gente:[['fazendeiro','O fazendeiro'],['professora30','A professora']],
 pistas:['Procurava um narrador que quer escrever um livro como quem administra uma propriedade.','Queria ver um homem que trata gente como coisa e fica sozinho.','Falou de uma professora chamada Madalena.','Perguntou por Paulo Honório.'],
 calmo:['Não perco tempo com perguntas. Tempo é dinheiro.','Ele não escuta ninguém. Eu escutei: não veio ladrão.']},
engenho:{n:'Engenhos da Paraíba',o:'Menino de Engenho e Fogo Morto, de José Lins do Rego',e:'Modernismo, 2ª fase',bg:'bg-engenho',gente:[['meninoeng','O menino do engenho'],['seleiro','O mestre seleiro']],
 pistas:['Procurava as lembranças de um neto criado na casa-grande.','Queria ver um mundo de açúcar que está se apagando.','Falou de um seleiro orgulhoso, de um senhor falido e de um capitão sonhador.','Perguntou por Carlinhos e por Vitorino Papa-Rabo.'],
 calmo:['Eu estava no rio! Não conte para o meu avô.','Trabalho para quem respeita o meu ofício. Ele nem parou.']},
capitaes:{n:'Trapiche em Salvador, 1937',o:'Capitães da Areia, de Jorge Amado',e:'Modernismo, 2ª fase',bg:'bg-capitaes',gente:[['garoto','O garoto do cais'],['estivador','O estivador']],
 pistas:['Procurava um romance queimado em praça pública no ano em que saiu.','Queria ver meninos sem casa que cuidam uns dos outros.','Falou de um trapiche abandonado e de um carrossel.','Perguntou por Pedro Bala e Dora.'],
 calmo:['Aqui a gente divide tudo, moço. Até o silêncio.','Carreguei sessenta sacos. Em nenhum tinha ladrão.']},
tempo:{n:'Santa Fé, Rio Grande do Sul',o:'O Tempo e o Vento, de Erico Verissimo',e:'Modernismo, 2ª fase',bg:'bg-pampa',gente:[['estancieira','A mulher da estância'],['gaucho','O capitão de poncho']],
 pistas:['Procurava uma história de família que dura cerca de duzentos anos.','Queria saber por que, em noite de vento, uma mulher se lembra dos seus.','Falou de uma tesoura e de uma roca passadas de geração em geração.','Perguntou por Ana Terra e pelo capitão Rodrigo.'],
 calmo:['Só o vento passou. Ele sempre passa.','Cheguei agora, e a cidade já sabe. Dele ninguém falou.']},
sagarana:{n:'Interior de Minas Gerais, 1946',o:'Sagarana, de João Guimarães Rosa',e:'Modernismo, 3ª fase',bg:'bg-torto',gente:[['vaqueiro','O vaqueiro'],['veredeira','A sertaneja']],
 pistas:['Procurava um livro cujo nome mistura uma palavra nórdica e um sufixo tupi.','Queria ouvir um burrinho velho mais sábio do que os vaqueiros.','Falou de um valentão que apanha, muda de vida e espera a sua hora e vez.','Perguntou por Augusto Matraga.'],
 calmo:['Boi eu conto de longe. Ladrão, nem de perto vi.','O burrinho parou na beira do rio. Só ele sabe por quê.']},
pagador:{n:'Escadaria de uma igreja em Salvador',o:'O Pagador de Promessas, de Dias Gomes',e:'Teatro moderno',bg:'bg-escadaria',gente:[['devoto','O homem da cruz'],['quituteira','A quituteira']],
 pistas:['Procurava uma peça em que a porta que devia abrir fica fechada.','Queria ver a fé de um homem simples virar notícia de jornal.','Falou de uma promessa feita por causa de um burro.','Perguntou por Zé-do-Burro, que carregou uma cruz por léguas.'],
 calmo:['Eu só quero entrar e cumprir o que prometi.','Hoje a escada está cheia de curioso. Ladrão, não vi.']},
braga:{n:'Copacabana, 1960',o:'Crônicas de Rubem Braga',e:'Crônica moderna',bg:'bg-clarice',gente:[['ana','A vizinha'],['cronista','O leitor de jornal']],
 pistas:['Procurava um texto curto, de jornal, que transforma um nada em poesia.','Queria o escritor que fez da crônica a sua obra inteira.','Falou de passarinhos, pés de milho e janelas de apartamento.','Perguntou pelo autor de “Ai de ti, Copacabana”.'],
 calmo:['Aconteceu tão pouca coisa hoje que daria uma crônica.','Li o jornal todo. Nem uma linha sobre ladrão.']},
solano:{n:'Trem da Leopoldina, Rio, anos 1940',o:'Poemas de Solano Trindade',e:'Poesia negra, Modernismo',bg:'bg-suburbio',gente:[['poetatrem','O poeta do trem'],['operaria','A operária']],
 pistas:['Procurava um poema com o ritmo das rodas nos trilhos.','Queria versos que denunciam a fome dentro de um vagão.','Falou de um poeta pernambucano que também fez teatro popular negro.','Perguntou por “Tem gente com fome”.'],
 calmo:['O trem fala. É só prestar atenção no barulho.','Viajo em pé todo dia. Vejo todo mundo, e ele não estava.']},
meninas:{n:'Pensionato em São Paulo, 1973',o:'As Meninas, de Lygia Fagundes Telles',e:'Literatura contemporânea',bg:'bg-pensionato',gente:[['universitaria','A estudante'],['freira','A freira']],
 pistas:['Procurava um romance que falou da ditadura durante a ditadura.','Queria ouvir três amigas pensarem, cada uma com a sua voz.','Falou de um pensionato de freiras.','Perguntou por Lorena, Lia e Ana Clara.'],
 calmo:['Fale baixo. Hoje em dia, até parede escuta.','As meninas saíram cedo. Rezo por todas.']},
adelia:{n:'Divinópolis, Minas Gerais, 1976',o:'Poemas de Adélia Prado',e:'Poesia contemporânea',bg:'bg-cozinha',gente:[['donadecasa','A dona de casa'],['menina','A neta']],
 pistas:['Procurava poesia feita de cozinha, reza e trem de ferro.','Queria ver o sagrado aparecer no meio da louça.','Falou de uma professora mineira que estreou aos quarenta anos, elogiada por Drummond.','Perguntou pelo livro Bagagem.'],
 calmo:['Limpei peixe, passei café, pensei em Deus. Ladrão, não vi.','Minha avó escreve no caderno das receitas!']},
hilda:{n:'Casa do Sol, Campinas',o:'Poemas de Hilda Hilst',e:'Poesia contemporânea',bg:'bg-figueira',gente:[['escritora','A escritora'],['jornalista','O visitante']],
 pistas:['Procurava uma casa construída só para escrever.','Queria versos que perguntam pelo amor, pela morte e por Deus.','Falou de uma figueira enorme e de dezenas de cachorros.','Perguntou pela poeta que deixou a vida da cidade e foi morar na Casa do Sol.'],
 calmo:['Os cachorros não latiram. Portanto, não veio ninguém.','Vim para uma entrevista. Quem fez as perguntas foi ela.']},
evaristo:{n:'Um morro em Belo Horizonte',o:'Olhos d’água, de Conceição Evaristo',e:'Literatura contemporânea',bg:'bg-morro',gente:[['avo','A mais velha'],['meninacad','A menina do caderno']],
 pistas:['Procurava contos em que a memória de mulheres negras vira literatura.','Queria entender a palavra escrevivência.','Falou de uma filha que tenta se lembrar da cor dos olhos da mãe.','Perguntou por uma escritora mineira que conta de dentro, e não de fora.'],
 calmo:['Eu guardo as histórias da família toda. Essa eu não tenho.','Escrevi tudo o que vi hoje. Ladrão, não.']},
munduruku:{n:'Aldeia munduruku, Pará',o:'Meu vô Apolinário, de Daniel Munduruku',e:'Literatura indígena contemporânea',bg:'bg-aldeia',gente:[['avoind','O avô'],['meninoind','O neto']],
 pistas:['Procurava um livro em que um menino aprende a ter orgulho do próprio povo.','Queria ouvir uma lição ensinada pelo rio.','Falou de literatura indígena escrita por um autor indígena.','Perguntou por um avô chamado Apolinário.'],
 calmo:['Sente perto do rio e escute. Ele não tem pressa.','Meu avô já sabia que você vinha!']},
patativa:{n:'Assaré, Ceará',o:'Poemas de Patativa do Assaré',e:'Poesia popular',bg:'bg-roca',gente:[['poetaroca','O poeta da roça'],['meninaflor','A menina da flor']],
 pistas:['Procurava um poeta que compunha de cabeça, com a enxada na mão.','Queria versos na fala do sertão, sem pedir licença à gramática.','Falou de um agricultor com nome de passarinho.','Perguntou por “A triste partida”, que Luiz Gonzaga cantou.'],
 calmo:['O verso me chega na roça. Ladrão, nunca chegou.','Ele diz poesia, e o milho escuta.']}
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

/* Tribunal da lábia. furo = índice da frase falsa; prova = a que a desmente. Tudo invenção do jogo. */
window.TRIB={
provas:{foto:['Retrato da festa','Sábado, 8 da noite, no relógio da igreja. Tião toca triângulo no meio da praça.'],rotulo:['Rótulo do vidro','“Água com rapadura. Não cura nada, mas é uma delícia.”'],caderno:['Caderno do Coronel','Na letra dele: “Salário de Tião: devo quatro meses.”'],bilhete:['Bilhete do comprador','“Quero justamente o papagaio boca-suja. Pago o dobro.”'],chave:['Chave da igreja','Pendurada no pescoço do sacristão. Só existe uma.']},
causas:[
{t:'O réu roubou a galinha do Coronel!',f:['A galinha sumiu no sábado, às oito da noite.','Nessa mesma hora, o réu estava sozinho no galinheiro.','Era uma galinha gorda e de muita estima.'],furo:1,prova:'foto',lab:'“Só se eu tocasse triângulo com o cotovelo, doutor!”',e:'O retrato põe Tião na praça na hora do sumiço.'},
{t:'O réu enganou o povo com um tônico!',f:['O réu vendeu dez vidros de tônico na feira.','O povo comprou o tônico e pediu mais.','O réu escondeu de todos o que havia no vidro.'],furo:2,prova:'rotulo',lab:'“Estava escrito! Culpado é quem não ensinou o povo a ler.”',e:'O rótulo dizia tudo. A última frase caiu.'},
{t:'O réu é um caloteiro, senhor juiz!',f:['O réu comeu fiado na venda do Coronel.','O Coronel sempre pagou em dia o salário do réu.','O réu prometeu pagar a conta com trabalho.'],furo:1,prova:'caderno',lab:'“Eu devo um almoço. Ele me deve quatro meses deles.”',e:'O próprio Coronel anotou a dívida que tinha com Tião.'},
{t:'O réu vendeu um papagaio com defeito!',f:['O papagaio fala palavrão em três sotaques.','O réu cobrou o dobro do preço da feira.','O comprador não sabia dos modos do papagaio.'],furo:2,prova:'bilhete',lab:'“Ele não comprou papagaio, doutor. Comprou companhia.”',e:'O bilhete prova que o comprador queria aquele papagaio mesmo.'},
{t:'O réu tocou o sino da igreja à meia-noite!',f:['O sino acordou a cidade inteira.','O réu abriu a porta da igreja com a chave dele.','Naquela noite ventava muito.'],furo:1,prova:'chave',lab:'“Chave? Eu não tenho nem porta!”',e:'Só o sacristão tem a chave. E, com aquele vento, o sino tocou sozinho.'}],
falacias:[
{n:'Ataque à pessoa',d:'Ofende quem fala, em vez de responder ao que foi dito.',t:'Vão acreditar num sujeito de camisa remendada?',e:'O remendo não prova nada sobre o crime.',r:'“A camisa é velha. O argumento do doutor também.”'},
{n:'Generalização',d:'Pega um ou poucos casos e conclui sobre todos.',t:'Um pobre me roubou uma vez. Logo, todo pobre rouba!',e:'Um caso não vale por todos. Aqui, a falácia ainda carrega preconceito.',r:'“Um promotor perdeu uma vez. Será que todos perdem?”'},
{n:'Apelo à maioria',d:'Diz que é verdade porque muita gente repete.',t:'A feira inteira diz que foi ele. Então, foi ele!',e:'Repetir não é provar. Muita gente pode errar junta.',r:'“A feira também diz que o doutor usa peruca.”'},
{n:'Falsa causa',d:'Acha que uma coisa causou a outra só porque veio antes.',t:'Ele chegou à cidade, e parou de chover. A seca é culpa dele!',e:'Vir antes não é ser a causa.',r:'“Se eu mandasse na chuva, já tinha vendido umas nuvens.”'}],
final:[
{ok:1,t:'“Menti, sim, para comer. Mas quem me negou o salário também mentiu, e com a barriga cheia.”'},
{t:'“Nunca menti em toda a minha vida, nem por brincadeira!”',e:'Ninguém acreditou: as provas mostram as espertezas de Tião.'},
{t:'“Pergunte ao promotor, que é mais feio do que eu.”',e:'Isso é ataque à pessoa. Você acabou de derrubar esse truque!'}]};
/* Repente: t = verso sem a palavra da rima; s = sílabas cantadas antes dela; r = [certa, erradas]; p = pontuação. Sete sílabas poéticas. */
window.SEXTILHAS=[
[{t:'Eu canto desde menino',s:['Eu','can','to','des','de','me','ni(no)'],p:''},{t:'na feira da minha ',s:['na','fei','ra','da','mi','nha'],r:['terra','gente','casa'],p:','},{t:'meu verso não tem preguiça',s:['meu','ver','so','não','tem','pre','gui(ça)'],p:','},{t:'não se esconde nem se ',s:['não','sees','con','de','nem'],r:['se encerra','se cala','se apaga'],p:':'},{t:'quando eu puxo da viola',s:['quan','doeu','pu','xo','da','vi','o(la)'],p:','},{t:'acorda até pé de ',s:['a','cor','daa','té','pé','de'],r:['serra','morro','monte'],p:'.'}],
[{t:'O folheto no barbante',s:['O','fo','lhe','to','no','bar','ban(te)'],p:''},{t:'balança com todo ',s:['ba','lan','ça','com','to','do'],r:['vento','sopro','canto'],p:','},{t:'custa pouco, vale muito',s:['cus','ta','pou','co','va','le','mui(to)'],p:','},{t:'é jornal e é ',s:['é','jor','nal','eé'],r:['sentimento','novidade','cantoria'],p:','},{t:'e até quem não sabe ler',s:['ea','té','quem','não','sa','be','ler'],p:''},{t:'guarda o verso em ',s:['guar','dao','ver','soem'],r:['pensamento','lembrança','memória'],p:'.'}],
[{t:'Leandro Gomes de Barros',s:['Le','an','dro','Go','mes','de','Bar(ros)'],p:''},{t:'fez do verso ',s:['fez','do','ver','so'],r:['profissão','trabalho','carreira'],p:':'},{t:'imprimia e já vendia',s:['im','pri','mi','ae','já','ven','di(a)'],p:''},{t:'folhetos de mão em ',s:['fo','lhe','tos','de','mão','em'],r:['mão','porta','feira'],p:','},{t:'e a história que ele contava',s:['eahis','tó','ria','quee','le','con','ta(va)'],p:''},{t:'corre ainda no ',s:['cor','rea','in','da','no'],r:['sertão','agreste','Nordeste'],p:'.'}],
[{t:'Quem perde no desafio',s:['Quem','per','de','no','de','sa','fi(o)'],p:''},{t:'aprende e volta a ',s:['a','pren','dee','vol','taa'],r:['cantar','sorrir','viver'],p:','},{t:'que verso bom é semente',s:['que','ver','so','bom','é','se','men(te)'],p:':'},{t:'morre um para outro ',s:['mor','reum','pa','raou','tro'],r:['brotar','nascer','florir'],p:','},{t:'e a viola, sendo nossa',s:['ea','vi','o','la','sen','do','nos(sa)'],p:','},{t:'nunca acaba de ',s:['nun','caa','ca','ba','de'],r:['tocar','gemer','dormir'],p:'.'}]];
['-erra','-ento','-ão','-ar'].forEach((f,i)=>window.SEXTILHAS[i].fim=f);
window.PROVOCA=['“Menina, guarde a viola,\nque aqui só canta doutor.\nEu já venci tanto mestre\nque até perdi o pudor!”','“Isso foi sorte de estreia,\nqualquer um rima uma vez.\nQuero ver falar de livro\nsem tropeçar no freguês!”','“Me diga quem foi o homem\nque fez o cordel andar.\nSe não souber, minha amiga,\npode a viola guardar!”','“Estou ficando sem verso,\nmas não vou me declarar.\nCante a última, menina,\nque eu já começo a chorar!”'];
/* Simbolismo: a primeira opção é a certa */
window.SIMB=[
{h:'A música das consoantes',v:'“Vozes veladas, veludosas vozes,\nVolúpias dos violões, vozes veladas,\nVagam nos velhos vórtices velozes\nDos ventos, vivas, vãs, vulcanizadas.”',a:'Cruz e Sousa, Violões que choram..., em Faróis, 1900',q:'Que som o poeta repete, e para quê?',o:['O som de “v”, que imita o vento e o sussurro dos violões','O som de “s”, para lembrar uma cobra','Nenhum: é coincidência'],e:'Repetir uma consoante é <b>aliteração</b>. No Simbolismo, a música da frase importa tanto quanto o sentido.'},
{h:'Um som que tem cor',v:'Som azul. Perfume dourado. Silêncio branco.',a:'Exemplos do jogo, à maneira simbolista',q:'O que essas expressões misturam?',o:['Sentidos diferentes: audição, olfato e visão','Tempos verbais diferentes','Pessoas do discurso'],e:'É a <b>sinestesia</b>, que você acabou de jogar: ler um som e responder com uma cor.'},
{h:'Duas luas',v:'“Quando Ismália enlouqueceu,\nPôs-se na torre a sonhar...\nViu uma lua no céu,\nViu outra lua no mar.”',a:'Alphonsus de Guimaraens, Ismália, em Pastoral aos crentes do amor e da morte, 1923',q:'Que oposição sustenta o poema?',o:['Céu e mar: o alto e o fundo, o sonho e o reflexo','Dia e noite','Cidade e campo'],e:'A <b>antítese</b> céu/mar percorre o poema. Por isso, nesta sala, tudo voltou refletido.'}];

/* Os Sertões: mapas com saída conferida por programa. p = patrulhas [x1,y1,x2,y2,começo]; a = água */
window.MAPAS=[
{n:'Trilha 1: a terra',d:'Leve a família até a porteira, à direita. A caatinga esconde.',g:[".ccc#hf..cc.","S...........","....cc......",".....#cc...E","...uc..#....","........h.#.","...h....###."],p:[[3,5,7,5,3],[8,0,8,3,7]],a:26},
{n:'Trilha 2: o homem',d:'Duas famílias e três patrulhas. A água não dá: passe por um umbuzeiro.',g:["....h..ccccE","S.f...##....",".cc.f..#.cc.",".#....##....","......uh.cc.",".#...#cc....",".....uh.cc.."],p:[[8,1,8,5,2],[3,1,3,4,3],[5,0,5,4,6]],a:26},
{n:'Trilha 3: a luta',d:'Três famílias. A fila é longa: pense no último antes de dar o passo.',g:["..#..#......",".#f..c......","..c.........","......f..u..","S.#..h.f.#..","..h..hcc.cc.","....#uucc#.E"],p:[[6,1,10,1,2],[3,0,3,4,0],[4,1,4,5,6],[5,2,10,2,2]],a:26}];
window.EUCLIDES=[
{h:'A terra',v:'“É a árvore sagrada do sertão.”',q:'Euclides fala do umbuzeiro. Por que começar um livro de guerra pela terra?',o:['Porque, para ele, a seca e a caatinga ajudam a explicar o povo e a guerra','Porque o livro é um manual de jardinagem','Porque a editora pediu mais páginas'],e:'O livro tem três partes: A terra, O homem e A luta. A linguagem mistura ciência e literatura.'},
{h:'O homem',v:'“O sertanejo é, antes de tudo, um forte.”',q:'O que essa frase contraria?',o:['A ideia, comum no litoral, de que o sertanejo era fraco e atrasado','A ideia de que o sertão é seco','A opinião do próprio Antônio Conselheiro'],e:'Euclides admirou a resistência do sertanejo, mas também repetiu teorias racistas do seu tempo, hoje rejeitadas. Vale ler com os dois olhos abertos.'},
{h:'A luta',v:'“Aquela campanha lembra um refluxo para o passado.\nE foi, na significação integral da palavra, um crime. Denunciemo-lo.”',q:'O que Euclides faz nessa nota de abertura?',o:['Acusa de crime o ataque a Canudos','Comemora a vitória do Exército','Diz que a guerra nunca aconteceu'],e:'Ele chegou como repórter, certo de que Canudos ameaçava a República. Saiu para denunciar. Por isso o chamam de “livro vingador”.'}];

/* Mapa: longitude, latitude e ano (aproximado) de cada destino; Coimbra fica no detalhe de Portugal */
window.GEO={casimiro:[-41.99,-22.59,1859],vidas:[-37.0,-9.6,1938],drummond:[-43.23,-19.62,1935],cecilia:[-43.05,-23.0,1939],pasargada:[-29.5,-12.2,1930],salvador:[-38.5,-12.97,1680],maranhao:[-44.3,-2.53,1859],vilarica:[-43.5,-20.39,1789],coimbra:[0,0,1843],matacavalos:[-43.19,-22.91,1857],inocencia:[-51.2,-19.7,1860],januario:[-43.23,-22.89,1895],macunaima:[-46.63,-23.55,1928],bilac:[-43.18,-22.9,1888],cortico:[-43.19,-22.95,1875],iracema:[-38.5,-3.7,1610],guarani:[-43.0,-22.45,1604],senhora:[-43.18,-22.93,1870],sargento:[-43.18,-22.9,1808],moreninha:[-43.1,-22.76,1844],isaura:[-41.3,-21.75,1845],castro:[-46.63,-23.55,1868],bras:[-43.19,-22.92,1869],itaguai:[-43.8,-22.87,1790],canudos:[-39.0,-9.9,1897],quinze:[-39.0,-4.97,1915],severina:[-34.9,-8.05,1955],veredas:[-45.5,-16.3,1956],clarice:[-43.22,-22.97,1960],caninde:[-46.6,-23.52,1955],torto:[-41.3,-12.6,1980],compadecida:[-36.83,-7.2,1955],cordel:[-35.88,-7.23,1910],simbolos:[-48.55,-27.6,1893],caminha:[-39.07,-16.45,1500],uraguai:[-54.55,-28.4,1756],claudio:[-43.5,-20.39,1768],taverna:[-46.63,-23.55,1855],quincas:[-43.77,-21.22,1867],ateneu:[-43.2,-22.92,1873],canaa:[-40.66,-20.1,1890],joaodorio:[-43.18,-22.91,1908],clara:[-43.28,-22.9,1904],simoes:[-52.34,-31.77,1912],cobranorato:[-51.5,-1.5,1931],saobernardo:[-36.6,-9.4,1934],engenho:[-35.2,-7.1,1920],capitaes:[-38.52,-12.96,1937],tempo:[-53.6,-28.6,1895],sagarana:[-44.4,-18.75,1946],pagador:[-38.51,-12.97,1960],braga:[-43.18,-22.97,1960],solano:[-43.3,-22.8,1944],meninas:[-46.65,-23.56,1973],adelia:[-44.88,-20.14,1976],hilda:[-47.06,-22.9,1966],evaristo:[-43.94,-19.92,2014],munduruku:[-57.0,-6.3,1975],patativa:[-39.87,-6.87,1956]};
