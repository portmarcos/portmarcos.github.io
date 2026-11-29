/* Caso 13 — Os Pastores de Vila Rica (Arcadismo). Obras: O Uraguai (Basílio da Gama), Marília de Dirceu e Cartas Chilenas (Gonzaga) e um soneto de Cláudio Manuel da Costa.
   Todas em domínio público. Trechos entre aspas conferidos no texto de edições digitais abertas durante a criação do caso
   (leitura por ferramenta de busca/leitura de PDF e e-books: vale uma conferência pontual na edição da sua escola).
   "[...]" marca corte; "/" separa versos. A Gazeta, o editor e todas as falas dos balões são INVENÇÃO DO JOGO. */
const ARCADISMO={
 "titulo": "Os Pastores de Vila Rica",
 "aviso": "Os balões dos personagens nas cenas são falas inventadas pelo jogo (paráfrases), não trechos das obras. A Gazeta e o editor são invenção do jogo. Os trechos entre aspas são de O Uraguai (Basílio da Gama), de Marília de Dirceu e das Cartas Chilenas (Tomás Antônio Gonzaga) e de um soneto de Cláudio Manuel da Costa, todos em domínio público, conferidos no texto de edições digitais abertas durante a criação do caso; a grafia segue a da fonte consultada. Vale conferir na edição da sua escola.",
 "EV": {
  "vaqueiro": {
   "cap": "Lira I",
   "obra": "Marília de Dirceu",
   "autor": "Tomás Antônio Gonzaga",
   "nome": "O pastor que não é pastor",
   "cita": "“Eu, Marília, não sou algum vaqueiro”",
   "dica": "O poeta, que escreve da cidade, fala como um pastor que se dirige à amada. O jogo da máscara pastoril é uma marca do Arcadismo.",
   "cons": [
    "pastor fingido",
    "bucolismo"
   ]
  },
  "dotes": {
   "cap": "Lira I",
   "obra": "Marília de Dirceu",
   "autor": "Tomás Antônio Gonzaga",
   "nome": "Os dotes da ventura",
   "cita": "“Mas tendo tantos dotes da ventura”",
   "dica": "Na estrofe, o eu lírico fala de seus bens e mostra que dá pouco valor a eles diante do afeto da amada. O Arcadismo valoriza a vida simples e o sentimento sincero.",
   "cons": [
    "vida simples",
    "amor sincero"
   ]
  },
  "cartas": {
   "cap": "Carta 1ª",
   "obra": "Cartas Chilenas",
   "autor": "Tomás Antônio Gonzaga",
   "nome": "A carta a Doroteu",
   "cita": "“Amigo Doroteu, prezado amigo,”",
   "dica": "O poeta escreve cartas a um amigo com nomes falsos (Critilo e Doroteu) para criticar o governador de um “Chile” inventado. O pseudônimo protege o autor e dá ar de fábula à sátira.",
   "cons": [
    "pseudônimo",
    "sátira política"
   ]
  },
  "posteridade": {
   "cap": "Soneto",
   "obra": "Soneto sem título",
   "autor": "Cláudio Manuel da Costa",
   "nome": "O nome nos versos",
   "cita": "“Leia a posteridade, ó pátrio Rio, / Em meus versos teu nome celebrado;”",
   "dica": "O poeta se dirige ao rio da sua terra e quer que os leitores do futuro encontrem o nome dele nos versos. O desejo de fama e a valorização da terra natal marcam o Arcadismo brasileiro.",
   "cons": [
    "pátria",
    "fama poética"
   ]
  },
  "uraguai": {
   "cap": "Canto I",
   "obra": "O Uraguai",
   "autor": "Basílio da Gama",
   "nome": "Os lagos de sangue",
   "cita": "“Fumam ainda nas desertas praias / Lagos de sangue tépidos e impuros”",
   "dica": "O poema épico abre depois da batalha: o sangue ainda fumega. O Uraguai narra uma guerra no sul da América e o faz em versos sem rima.",
   "cons": [
    "poema épico",
    "verso sem rima"
   ]
  },
  "cacambo": {
   "cap": "Canto III",
   "obra": "O Uraguai",
   "autor": "Basílio da Gama",
   "nome": "O herói Cacambo",
   "cita": "“Jaz o ilustre Cacambo – entre os gentios / Único que na paz e em dura guerra”",
   "dica": "O poema chama Cacambo, um líder indígena, de “ilustre” e fala dele com respeito. Quem vê o personagem é o poeta, que escreve de fora; a palavra “gentios” é do vocabulário da época.",
   "cons": [
    "herói indígena",
    "ponto de vista do poeta"
   ]
  },
  "jesuitas": {
   "cap": "Canto V",
   "obra": "O Uraguai",
   "autor": "Basílio da Gama",
   "nome": "Os padres em fuga",
   "cita": "“Em trajes de caminho ambos os padres, / Que mansamente do lugar fugiam,”",
   "dica": "Dois padres aparecem fugindo. O poema foi publicado em 1769, na época da política do Marquês de Pombal contra os jesuítas, o que dá ao episódio um sentido político.",
   "cons": [
    "contexto político",
    "Pombal"
   ]
  }
 },
 "CENAS": [
  {
   "id": "campo",
   "nome": "O campo dos pastores",
   "sub": "Gonzaga, Marília de Dirceu",
   "cap": "Lira I",
   "W": 1900,
   "tema": "quintal",
   "intro": "Um campo bonito demais para ser verdade, com rebanhos e pastores de teatro. Pule por cima ou desvie do gado que passa. Duas provas mostram o pastor fingido e o valor da vida simples.",
   "ev": [
    {
     "id": "vaqueiro",
     "x": 560
    },
    {
     "id": "dotes",
     "x": 1400
    }
   ],
   "plats": [
    {
     "x": 420,
     "y": 395,
     "w": 130
    },
    {
     "x": 920,
     "y": 350,
     "w": 120
    },
    {
     "x": 1510,
     "y": 385,
     "w": 130
    }
   ],
   "haz": {
    "t": "walker",
    "n": 2,
    "msg": "Uma ovelha esbarrou em você!"
   }
  },
  {
   "id": "vilarica",
   "nome": "As ruas de Vila Rica",
   "sub": "Gonzaga, Cartas Chilenas, e Cláudio Manuel da Costa",
   "cap": "Cartas e soneto",
   "W": 1900,
   "tema": "noite",
   "escuro": true,
   "intro": "Noite em Vila Rica. Os soldados do governador rondam: se virem você, volta ao começo. Segure ↓ ou S atrás das moitas para se esconder e use C para acender a lamparina. Duas provas mostram a sátira com pseudônimo e o desejo de ficar na posteridade.",
   "ev": [
    {
     "id": "cartas",
     "x": 560
    },
    {
     "id": "posteridade",
     "x": 1400
    }
   ],
   "plats": [
    {
     "x": 420,
     "y": 395,
     "w": 130
    },
    {
     "x": 920,
     "y": 350,
     "w": 120
    },
    {
     "x": 1510,
     "y": 385,
     "w": 130
    }
   ],
   "haz": {
    "t": "patrol",
    "moitas": [
     780,
     1180,
     1620
    ],
    "msg": "Os soldados do governador viram você! Volta ao começo."
   }
  },
  {
   "id": "uraguai",
   "nome": "O campo de batalha do sul",
   "sub": "Basílio da Gama, O Uraguai",
   "cap": "Cantos I, III e V",
   "W": 2300,
   "tema": "mata",
   "intro": "O campo de uma guerra no sul. Pedras e entulho rolam no caminho: veja a sombra de aviso e desvie. Três provas mostram o poema épico, o herói indígena e o contexto político.",
   "ev": [
    {
     "id": "uraguai",
     "x": 380
    },
    {
     "id": "cacambo",
     "x": 1050
    },
    {
     "id": "jesuitas",
     "x": 1750
    }
   ],
   "plats": [
    {
     "x": 240,
     "y": 395,
     "w": 130
    },
    {
     "x": 655,
     "y": 350,
     "w": 120
    },
    {
     "x": 1340,
     "y": 385,
     "w": 130
    },
    {
     "x": 1860,
     "y": 340,
     "w": 140
    }
   ],
   "haz": {
    "t": "rocks",
    "gap": 2.6,
    "msg": "Uma pedra rolou no seu caminho!"
   }
  }
 ],
 "MATERIAS": [
  {
   "q": "Que máscara o poeta usa ao falar com a amada?",
   "prova": "vaqueiro",
   "tent": "dotes",
   "dist": [
    "uraguai",
    "jesuitas"
   ],
   "c": {
    "q": "O que é o “pastor fingido” do Arcadismo?",
    "o": [
     "A máscara de pastor usada por poetas da cidade para falar de amor e de vida simples",
     "Um pastor de verdade que escreve poemas",
     "Uma figura que só aparece em prosa",
     "Um herói de guerra"
    ],
    "k": 0
   },
   "hint": "Procure o trecho que começa com “Eu, Marília”.",
   "exp": "O eu lírico fala como um pastor para a amada, mas quem escreve é um poeta da cidade. Esse jogo da máscara pastoril é uma marca do Arcadismo.",
   "manchete": "Pastor sem rebanho: a máscara do poeta",
   "lic": "Pastor fingido e bucolismo no Arcadismo."
  },
  {
   "q": "Que valor o poeta dá aos bens diante do amor?",
   "prova": "dotes",
   "tent": "vaqueiro",
   "dist": [
    "cartas",
    "jesuitas"
   ],
   "c": {
    "q": "Que ideal árcade aparece aí?",
    "o": [
     "A vida simples e o afeto sincero valem mais que os bens materiais",
     "A riqueza é o mais importante",
     "A guerra é o único tema",
     "O poder político é tudo"
    ],
    "k": 0
   },
   "hint": "Procure o trecho com “dotes da ventura”.",
   "exp": "A estrofe fala em “tantos dotes da ventura”, mas o poeta valoriza o afeto da amada acima dos bens. O ideal árcade é o da vida simples e do sentimento sincero.",
   "manchete": "Dotes da ventura valem menos que o afeto",
   "lic": "Vida simples e amor sincero no Arcadismo."
  },
  {
   "q": "Como um poeta critica o governador sem dar o próprio nome?",
   "prova": "cartas",
   "tent": "posteridade",
   "dist": [
    "vaqueiro",
    "cacambo"
   ],
   "c": {
    "q": "Que recurso aparece nas Cartas Chilenas?",
    "o": [
     "Pseudônimo e sátira política: o autor assina como Critilo e fala de um “Chile” inventado",
     "Elogio direto ao governador",
     "Descrição científica de uma cidade",
     "Um diário de viagem"
    ],
    "k": 0
   },
   "hint": "Procure o trecho que fala com “Doroteu”.",
   "exp": "Gonzaga usa nomes falsos (Critilo e Doroteu) e um “Chile” inventado para criticar o governador de Minas. O pseudônimo protege o autor e dá forma de fábula à sátira.",
   "manchete": "Cartas a Doroteu: crítica ao governador com nome falso",
   "lic": "Pseudônimo e sátira política."
  },
  {
   "q": "Por que o poeta fala com o rio da sua terra?",
   "prova": "posteridade",
   "tent": "vaqueiro",
   "dist": [
    "uraguai",
    "jesuitas"
   ],
   "c": {
    "q": "O que o soneto mostra?",
    "o": [
     "O desejo de ser lido no futuro e a valorização da terra natal",
     "A recusa de qualquer leitor",
     "Um mapa técnico do rio",
     "Uma lenda religiosa"
    ],
    "k": 0
   },
   "hint": "Procure o trecho com “posteridade”.",
   "exp": "O poeta se dirige ao “pátrio Rio” e deseja que os leitores do futuro encontrem o nome dele nos versos. Fama poética e amor à terra natal aparecem juntos.",
   "manchete": "Rio da pátria pede lugar na posteridade",
   "lic": "Fama poética e valorização da terra natal."
  },
  {
   "q": "Como o poema narra a guerra no sul?",
   "prova": "uraguai",
   "tent": "jesuitas",
   "dist": [
    "vaqueiro",
    "dotes"
   ],
   "c": {
    "q": "Que gênero é O Uraguai?",
    "o": [
     "Poema épico: narra uma guerra em versos sem rima",
     "Soneto de amor",
     "Peça de teatro",
     "Romance de costumes"
    ],
    "k": 0
   },
   "hint": "Procure o trecho dos “lagos de sangue”.",
   "exp": "O Uraguai abre no fim de uma batalha e narra uma guerra. É um poema épico em decassílabos sem rima (versos brancos).",
   "manchete": "Depois da batalha, a praia ainda fumega",
   "lic": "Poema épico em verso sem rima."
  },
  {
   "q": "Por que os padres fogem no poema?",
   "prova": "jesuitas",
   "tent": "cacambo",
   "dist": [
    "dotes",
    "posteridade"
   ],
   "c": {
    "q": "Que contexto ajuda a entender o episódio?",
    "o": [
     "A política do Marquês de Pombal contra os jesuítas, em 1769",
     "Uma festa religiosa",
     "Uma viagem de turismo",
     "Um conflito entre cidades da Europa"
    ],
    "k": 0
   },
   "hint": "Procure o trecho dos “trajes de caminho”.",
   "exp": "O poema, de 1769, aparece quando Pombal combatia os jesuítas. A cena dos padres em fuga carrega esse sentido político, e o Arcadismo ganha tom de debate público.",
   "manchete": "Padres em fuga: o poema entra na política",
   "lic": "Literatura e contexto político (Pombal)."
  }
 ],
 "TESES": [
  {
   "k": "so_flor",
   "tit": "O Arcadismo é só pastores, flores e amores, sem ligação com a política ou com a terra",
   "voto": "Se há cartas contra o governador, um soneto à terra natal e um poema sobre uma guerra, será que o Arcadismo é só pastoral? Mantém a tese ou reconsidera?",
   "pts": 150,
   "leitura": "A pastoral é uma face do Arcadismo, mas as Cartas Chilenas, o soneto e O Uraguai mostram política, pátria e guerra."
  },
  {
   "k": "so_europa",
   "tit": "O Arcadismo brasileiro só copia a Europa e não olha para o Brasil",
   "voto": "Se há Minas Gerais criticada, o Rio celebrado e uma guerra no sul narrada, será que tudo é cópia? Mantém a tese ou reconsidera?",
   "pts": 250,
   "leitura": "A máscara do pastor vem da tradição europeia, mas os temas (governador de Minas, rio da pátria, guerra no sul) são do Brasil colonial."
  },
  {
   "k": "dois_lados",
   "tit": "O Arcadismo brasileiro usa a máscara pastoril e os modelos europeus, mas também escreve sátira política, canta a pátria e narra a guerra",
   "voto": "",
   "pts": 500,
   "leitura": "É a leitura mais bem sustentada: a máscara pastoril convive com a sátira política (Cartas Chilenas), a celebração da terra (Cláudio Manuel) e o poema épico (Uraguai)."
  }
 ],
 "SUPORTE": {
  "dois_lados": [
   "vaqueiro",
   "dotes",
   "cartas",
   "posteridade",
   "uraguai",
   "jesuitas"
  ],
  "so_flor": [
   "vaqueiro",
   "dotes",
   "posteridade"
  ],
  "so_europa": [
   "vaqueiro",
   "dotes",
   "uraguai"
  ]
 },
 "REPLICA": {
  "q": "Um colega diz: “Se os poetas usam máscara de pastor, o que escrevem não é sério.” Qual resposta o texto sustenta melhor?",
  "o": [
   "Tem razão: a máscara tira a seriedade.",
   "A máscara pastoril é uma convenção, e por trás dela há amor, sátira política (Cartas Chilenas), amor à terra e poema de guerra: o Arcadismo diz coisas sérias por convenções.",
   "Não tem razão: os poetas nunca usam máscara.",
   "Os poemas árcades não falam de política."
  ],
  "k": 1,
  "e": "Máscara e seriedade convivem: o pastor fingido é convenção, mas as Cartas Chilenas e O Uraguai mostram o lado político e épico."
 },
 "QUIZ": [
  {
   "q": "O que é o pastor fingido do Arcadismo?",
   "o": [
    "A máscara de pastor que poetas da cidade usavam em seus versos",
    "Um pastor real que escrevia poemas",
    "Um herói de guerra",
    "Um personagem de romance"
   ],
   "k": 0,
   "e": "O poeta se coloca como pastor para falar de amor e de vida simples, embora escreva da cidade."
  },
  {
   "q": "Para que servem os pseudônimos nas Cartas Chilenas?",
   "o": [
    "Para proteger o autor e dar ar de fábula à sátira ao governador",
    "Para esconder um erro de ortografia",
    "Para mostrar que o texto é científico",
    "Para enfeitar as capas"
   ],
   "k": 0,
   "e": "Critilo e Doroteu e o “Chile” inventado disfarçam a crítica a um governador real."
  },
  {
   "q": "O que mostra o soneto de Cláudio Manuel da Costa lido no jogo?",
   "o": [
    "O desejo de ser lido no futuro e o apreço pela terra natal",
    "O abandono da poesia",
    "Uma ordem do governador",
    "Uma receita de comida"
   ],
   "k": 0,
   "e": "O poeta fala ao rio da pátria e quer que a posteridade leia seu nome nos versos."
  },
  {
   "q": "Que gênero é O Uraguai?",
   "o": [
    "Poema épico, que narra uma guerra",
    "Peça de teatro",
    "Soneto de amor",
    "Romance realista"
   ],
   "k": 0,
   "e": "O Uraguai narra uma guerra no sul em versos sem rima."
  },
  {
   "q": "Como ler criticamente um poema como O Uraguai hoje?",
   "o": [
    "Notar quem fala sobre os personagens e o contexto político da época",
    "Aceitar o ponto de vista do poeta como neutro",
    "Descartar por ser antigo",
    "Ler só pelo som dos versos"
   ],
   "k": 0,
   "e": "A leitura crítica pergunta quem conta a história e quem fica de fora dela."
  }
 ],
 "NAO": {
  "so_flor": {
   "cartas": "Esta prova mostra outra coisa (pseudônimo) e não pesa a favor desta tese.",
   "uraguai": "Esta prova mostra outra coisa (poema épico) e não pesa a favor desta tese.",
   "cacambo": "Esta prova mostra outra coisa (herói indígena) e não pesa a favor desta tese.",
   "jesuitas": "Esta prova mostra outra coisa (contexto político) e não pesa a favor desta tese."
  },
  "so_europa": {
   "cartas": "Esta prova mostra outra coisa (pseudônimo) e não pesa a favor desta tese.",
   "posteridade": "Esta prova mostra outra coisa (pátria) e não pesa a favor desta tese.",
   "cacambo": "Esta prova mostra outra coisa (herói indígena) e não pesa a favor desta tese.",
   "jesuitas": "Esta prova mostra outra coisa (contexto político) e não pesa a favor desta tese."
  },
  "dois_lados": {
   "cacambo": "Esta prova mostra outra coisa (herói indígena) e não pesa a favor desta tese."
  }
 }
};
