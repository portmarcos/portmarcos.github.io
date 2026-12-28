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
 calmo:['Toquei a tarde inteira na calçada. Só passaram os vizinhos, cochichando.','Meu padrinho chegou às quatro e quinze, como sempre. Mais ninguém.']}
};
window.OBJ={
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
