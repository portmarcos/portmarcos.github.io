/* Servidor 2026 — conteúdo do Caso 4 (O Cortiço). Tudo aqui é INVENÇÃO do jogo para comparar o livro com hoje:
   nomes, aplicativos e perfis são fictícios. Os trechos originais vêm de CORTICO.EV (já conferidos). */
window.REAL_CASO={
  obra:'Aluísio Azevedo, O Cortiço',
  aviso:'Atenção: o Servidor 2026 é invenção do jogo. Personagens de hoje, aplicativos e mensagens são fictícios e servem só para comparar com o livro.',
  npcs:['Bia_entrega','Vizinho_B2','Sr_Romão_Imóveis'],
  intro:[
    ['SISTEMA','ERRO 404: o capítulo não foi encontrado. Algo puxou você para fora das páginas de 1890.'],
    ['NARRADOR (glitchado)','Isto não está no livro. É a cidade de hoje invadindo o cortiço: os prédios têm antena, e a quitanda virou aplicativo.'],
    ['SISTEMA','Missão: alcance os portais dourados. Em cada um, ligue um trecho de Aluísio Azevedo a uma situação de hoje. Ao final, a saída rosa devolve você ao livro. Você pode pular quando quiser.']
  ],
  chat:[
    ['Bia_entrega','alguém sabe por que o app só me chama depois das 22h??'],
    ['Vizinho_B2','gente, quem deixou o portão aberto de novo? 😤'],
    ['Sr_Romão_Imóveis','Invista em você! Mentoria de renda extra por apenas 12x de R$ 97.'],
    ['Bia_entrega','já fiz 41 corridas e ainda tô devendo a taxa da bag'],
    ['Vizinho_B2','mandei áudio no grupo, ouçam!!! (3 min)']
  ],
  pares:[
    {ev:'bertoleza',titulo:'A quitanda e o aplicativo',quem:'Bia, entregadora (personagem inventada)',badge:'Trabalho e lucro',
     hoje:'“Saí às 6h e já fiz 41 corridas. Depois da taxa do app e do aluguel da bag, deu uns R$ 9 por hora. Mas o aplicativo diz que eu sou ‘parceira’ e ‘empreendedora’!”',
     q:'O que esta mensagem ecoa da quitanda de Bertoleza?',
     opts:['Quem trabalha muito produz a riqueza, mas o maior ganho fica com quem controla o negócio, enquanto o discurso fala em parceria.','Uma comerciante que enriquece sozinha e acaba dona de um sobrado.','A prova de que trabalhar mais sempre dá retorno justo.'],ok:0,
     dica:'Pense em quem fica com o lucro da quitanda de Bertoleza e em quem fica com a taxa do aplicativo.',
     expl:'Nos dois casos, o trabalho de alguém sustenta o crescimento de outro. A comparação não diz que as situações são iguais: ela mostra uma permanência, o lucro concentrado em quem controla o negócio.'},
    {ev:'acordar',titulo:'O cortiço acorda no grupo do prédio',quem:'Grupo “Moradores do Bloco B”, 5h12',badge:'Vida coletiva',
     hoje:'87 mensagens novas: um áudio de 3 minutos sobre o barulho da obra, um print de uma briga de ontem e alguém perguntando “quem foi que reclamou?”.',
     q:'Qual aspecto do cortiço que “acorda” continua no grupo de vizinhos?',
     opts:['Uma vida coletiva barulhenta em que todos se veem, se comentam e a fofoca circula depressa.','O isolamento total de cada morador.','O silêncio e a ordem das casas bem separadas.'],ok:0,
     dica:'No livro, o cortiço acorda como um só organismo, com portas e janelas alinhadas. O que “alinha” os moradores hoje?',
     expl:'O romance naturalista descreve o cortiço como um ambiente coletivo que molda os moradores. O grupo de mensagens é outro espaço compartilhado, com outra tecnologia, mas a mesma convivência forçada.'},
    {ev:'fim',titulo:'A liberdade que só existe no papel',quem:'Post de uma plataforma de serviços',badge:'Liberdade de papel',
     hoje:'“Parabéns! Agora você é seu próprio chefe! Liberdade total, sem patrão. (Sem férias, sem 13º e sem garantia de pedido, mas é liberdade!)”',
     q:'O que esta propaganda ecoa do fim de Bertoleza?',
     opts:['Uma promessa de liberdade que, na prática, mantém a pessoa dependente de quem lucra com ela.','A prova de que a lei sempre resolve as injustiças.','Uma história de liberdade conquistada sem nenhum engano.'],ok:0,
     dica:'Lembre da carta de alforria que era mentira. O que a propaganda promete e o que o texto entre parênteses revela?',
     expl:'A comparação é cuidadosa: o livro trata da escravidão, que é muito mais grave. O ponto de ligação é o discurso: chamar de liberdade algo que mantém a dependência. Por isso a intertextualidade pede cuidado para não igualar situações diferentes.',
     aviso:'Nota do professor: comparar não é igualar. A escravidão no Brasil foi um crime com características próprias.'}
  ],
  defin:'Intertextualidade é quando um texto dialoga com outro: retoma, atualiza ou contradiz. Aqui o livro de 1890 conversa com situações de hoje.',
  fecho:{q:'Depois de comparar o livro com o Servidor 2026, o que a intertextualidade mostra?',
    opts:['Que temas como trabalho, dinheiro e vida em comunidade continuam em outras formas hoje, mas as situações não são idênticas.','Que nada mudou desde 1890.','Que um livro antigo não serve para entender o presente.'],ok:0,
    expl:'Ler o passado ajuda a enxergar o presente com mais perguntas, sem apagar as diferenças entre as épocas. É isso que a intertextualidade faz.'}
};
