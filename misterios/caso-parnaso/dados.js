/* Caso 14 — A Forma e o Mistério (Parnasianismo e Simbolismo). Obras: poemas de Olavo Bilac, Raimundo Correia, Cruz e Sousa e Alphonsus de Guimaraens.
   Todas em domínio público. Trechos entre aspas conferidos no texto de edições digitais abertas durante a criação do caso
   (leitura por ferramenta de busca/leitura de PDF e e-books: vale uma conferência pontual na edição da sua escola).
   "[...]" marca corte; "/" separa versos. A Gazeta, o editor e todas as falas dos balões são INVENÇÃO DO JOGO. */
const PARNASO={
 "titulo": "A Forma e o Mistério",
 "aviso": "Os balões dos personagens nas cenas são falas inventadas pelo jogo (paráfrases), não trechos das obras. A Gazeta e o editor são invenção do jogo. Os trechos entre aspas são de Olavo Bilac, Raimundo Correia, Cruz e Sousa e Alphonsus de Guimaraens, todos em domínio público, conferidos no texto de edições digitais abertas durante a criação do caso; a grafia segue a da fonte consultada. Vale conferir na edição da sua escola.",
 "EV": {
  "zeus": {
   "cap": "Poema",
   "obra": "Profissão de Fé",
   "autor": "Olavo Bilac",
   "nome": "A estátua e o camartelo",
   "cita": "“Não quero o Zeus Capitolino / Hercúleo e belo, / Talhar no mármore divino / Com o camartelo.”",
   "dica": "O poeta diz que não quer talhar um Zeus em mármore com o camartelo (um martelo grande): prefere trabalhar o verso com a paciência de um artesão.",
   "cons": [
    "culto à forma",
    "poeta artesão"
   ]
  },
  "ourives": {
   "cap": "Poema",
   "obra": "Profissão de Fé",
   "autor": "Olavo Bilac",
   "nome": "O ourives do verso",
   "cita": "“Invejo o ourives quando escrevo: / Imito o amor / Com que ele, em ouro, o alto relevo / Faz de uma flor.”",
   "dica": "O poeta compara o seu trabalho ao do ourives, que faz de uma flor um relevo de ouro. A palavra “amor” aparece como cuidado com a arte.",
   "cons": [
    "poeta artesão",
    "cuidado com a forma"
   ]
  },
  "torce": {
   "cap": "Poema",
   "obra": "Profissão de Fé",
   "autor": "Olavo Bilac",
   "nome": "Torce, aprimora, lima",
   "cita": "“Torce, aprimora, alteia, lima / A frase; e, enfim, / No verso de ouro engasta a rima, / Como um rubim.”",
   "dica": "Os verbos (“torce, aprimora, alteia, lima”) mostram o trabalho repetido de lapidar a frase e de engastar a rima como uma pedra preciosa.",
   "cons": [
    "perfeição formal",
    "rima"
   ]
  },
  "estrelas": {
   "cap": "XIII (Via Láctea)",
   "obra": "Via Láctea",
   "autor": "Olavo Bilac",
   "nome": "Ouvir estrelas",
   "cita": "“Ora (direis) ouvir estrelas! Certo / Perdeste o senso!” E eu vos direi, no entanto, / Que, para ouvi-las, muita vez desperto / E abro as janelas, pálido de espanto…",
   "dica": "O poeta responde a quem diz que ele perdeu o senso por ouvir estrelas. O soneto mostra que, mesmo no Parnasianismo, há emoção e imagem de amor.",
   "cons": [
    "emoção",
    "metáfora"
   ]
  },
  "pombas": {
   "cap": "Soneto",
   "obra": "As pombas",
   "autor": "Raimundo Correia",
   "nome": "As pombas e os sonhos",
   "cita": "“Também dos corações onde abotoam / Os sonhos, um a um, céleres voam, / Como voam as pombas dos pombais;”",
   "dica": "O terceto compara os sonhos que saem dos corações às pombas que saem dos pombais. A comparação mostra que o que se espera vai embora com o tempo.",
   "cons": [
    "comparação",
    "efemeridade"
   ]
  },
  "antifonia": {
   "cap": "Poema",
   "obra": "Antífonia",
   "autor": "Cruz e Sousa",
   "nome": "Formas alvas e vagas",
   "cita": "“Ó Formas alvas, brancas, Formas claras / De luares, de neves, de neblinas!…”",
   "dica": "Os versos acumulam brancura, claridade e névoa. Em vez de descrever um objeto, sugerem uma atmosfera, e a música das repetições é uma marca do Simbolismo.",
   "cons": [
    "sugestão",
    "musicalidade"
   ]
  },
  "acrobata": {
   "cap": "Poema",
   "obra": "Acrobata da dor",
   "autor": "Cruz e Sousa",
   "nome": "O riso da dor",
   "cita": "“Gargalha, ri, num riso de tormenta, / Como um palhaço, que desengonçado,”",
   "dica": "O poema pede que alguém gargalhe como um palhaço desengonçado, e já no início o riso aparece ligado à tormenta. O contraste entre riso e dor é uma imagem simbolista.",
   "cons": [
    "contraste",
    "sofrimento subjetivo"
   ]
  },
  "ismalia": {
   "cap": "Poema",
   "obra": "Ismália",
   "autor": "Alphonsus de Guimaraens",
   "nome": "As duas luas",
   "cita": "“Quando Ismália enlouqueceu, / Pôs-se na torre a sonhar... / Viu uma lua no céu, / Viu outra lua no mar.”",
   "dica": "Ismália, no alto da torre, vê uma lua no céu e outra no mar. A imagem das duas luas mistura sonho e realidade, e o poema sugere mais do que explica.",
   "cons": [
    "sonho e realidade",
    "imagem simbólica"
   ]
  }
 },
 "CENAS": [
  {
   "id": "oficina",
   "nome": "A oficina do poeta",
   "sub": "Bilac, Profissão de Fé",
   "cap": "Profissão de Fé",
   "W": 2300,
   "tema": "pedreira",
   "intro": "Uma oficina com mármore e cinzéis. Lascas caem de cima: veja a sombra de aviso e desvie. Três provas mostram o poeta como escultor e ourives do verso.",
   "ev": [
    {
     "id": "zeus",
     "x": 380
    },
    {
     "id": "ourives",
     "x": 1050
    },
    {
     "id": "torce",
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
    "msg": "Uma lasca de mármore caiu perto de você!"
   }
  },
  {
   "id": "janela",
   "nome": "A janela de noite",
   "sub": "Bilac, Via Láctea, e Raimundo Correia, As pombas",
   "cap": "Sonetos",
   "W": 1900,
   "tema": "noite",
   "escuro": true,
   "intro": "Uma janela aberta numa noite estrelada. Vultos passam entre as sombras: pule por cima ou desvie e use C para acender a lamparina. Duas provas mostram a emoção que cabe num soneto parnasiano.",
   "ev": [
    {
     "id": "estrelas",
     "x": 560
    },
    {
     "id": "pombas",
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
    "msg": "Um passante esbarrou em você!"
   }
  },
  {
   "id": "torre",
   "nome": "A torre e o mar",
   "sub": "Cruz e Sousa e Alphonsus de Guimaraens",
   "cap": "Simbolismo",
   "W": 2300,
   "tema": "praia",
   "intro": "Uma torre na beira do mar sob duas luas. A maré sobe: veja a água crescer e suba nas pedras. Três provas mostram a sugestão, a dor e o sonho dos simbolistas.",
   "ev": [
    {
     "id": "antifonia",
     "x": 380
    },
    {
     "id": "acrobata",
     "x": 1050
    },
    {
     "id": "ismalia",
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
    "t": "wave",
    "gap": 3.8,
    "msg": "A maré alcançou você!",
    "warn": "maré!"
   }
  }
 ],
 "MATERIAS": [
  {
   "q": "O que o poeta parnasiano quer fazer com o verso?",
   "prova": "zeus",
   "tent": "torce",
   "dist": [
    "antifonia",
    "ismalia"
   ],
   "c": {
    "q": "Que valor o Parnasianismo defende?",
    "o": [
     "O culto à forma e ao trabalho cuidadoso, como o de um escultor",
     "A pressa e a improvisação",
     "O desprezo pela rima",
     "O abandono da poesia"
    ],
    "k": 0
   },
   "hint": "Procure o trecho do Zeus e do camartelo.",
   "exp": "O poeta recusa talhar o Zeus em mármore com o camartelo e escolhe trabalhar o verso com cuidado de artesão. O Parnasianismo valoriza a perfeição da forma.",
   "manchete": "Camartelo na mão: o poeta artesão",
   "lic": "Culto à forma no Parnasianismo."
  },
  {
   "q": "Com quem Bilac compara o poeta?",
   "prova": "ourives",
   "tent": "zeus",
   "dist": [
    "pombas",
    "acrobata"
   ],
   "c": {
    "q": "O que essa comparação mostra?",
    "o": [
     "O poeta é como o ourives: lapida o verso com cuidado, como se faz uma joia",
     "O poeta é como um soldado",
     "O poeta é como um viajante",
     "O poeta é como um mestre-cuca"
    ],
    "k": 0
   },
   "hint": "Procure o trecho que começa com “Invejo o ourives”.",
   "exp": "A comparação poeta-ourives mostra a poesia como ofício: o verso é lapidado como uma joia. É a imagem central da “Profissão de Fé”.",
   "manchete": "Ourives do verso: poesia como joia",
   "lic": "Poeta-artesão: a poesia como ofício."
  },
  {
   "q": "Quais verbos mostram o trabalho no verso?",
   "prova": "torce",
   "tent": "ourives",
   "dist": [
    "antifonia",
    "ismalia"
   ],
   "c": {
    "q": "O que mostram os verbos “torce, aprimora, alteia, lima”?",
    "o": [
     "O trabalho repetido de lapidar a frase e a rima, até ficar perfeita",
     "A pressa de quem escreve sem revisar",
     "A recusa da rima",
     "Uma ordem de viagem"
    ],
    "k": 0
   },
   "hint": "Procure o trecho de “torce, aprimora”.",
   "exp": "Os quatro verbos em sequência mostram um processo de lapidação. A rima é “engastada” no verso de ouro como uma pedra preciosa.",
   "manchete": "Torce, aprimora e lima: o verso é lapidado",
   "lic": "Perfeição formal e rima."
  },
  {
   "q": "Mesmo parnasiano, Bilac fala de sentimento?",
   "prova": "estrelas",
   "tent": "pombas",
   "dist": [
    "zeus",
    "torce"
   ],
   "c": {
    "q": "O que o soneto “Via Láctea” mostra?",
    "o": [
     "Que há emoção e imagem de amor, expressas numa forma bem cuidada",
     "Que o Parnasianismo não tem emoção",
     "Que o poema é uma aula de astronomia",
     "Que o poeta perdeu o senso"
    ],
    "k": 0
   },
   "hint": "Procure o trecho de “ouvir estrelas”.",
   "exp": "O soneto responde a quem diz que o poeta “perdeu o senso” por ouvir estrelas. A metáfora e o amor aparecem na forma cuidada de um soneto.",
   "manchete": "Ouvir estrelas: emoção em forma de soneto",
   "lic": "Metáfora e emoção no Parnasianismo."
  },
  {
   "q": "Como Raimundo Correia compara os sonhos?",
   "prova": "pombas",
   "tent": "estrelas",
   "dist": [
    "antifonia",
    "ismalia"
   ],
   "c": {
    "q": "Que figura aparece nas “pombas dos pombais”?",
    "o": [
     "Comparação: os sonhos voam como as pombas que saem do pombal",
     "Uma regra de ortografia",
     "Uma descrição técnica de aves",
     "Uma ordem de silêncio"
    ],
    "k": 0
   },
   "hint": "Procure o trecho de “Como voam as pombas”.",
   "exp": "O terceto compara os sonhos que saem dos corações às pombas que saem do pombal. A comparação traduz a ideia de perda e de passagem do tempo.",
   "manchete": "Sonhos voam como pombas dos pombais",
   "lic": "Comparação e efemeridade."
  },
  {
   "q": "Que efeito têm os adjetivos de cor e de névoa no começo de “Antífonia”?",
   "prova": "antifonia",
   "tent": "ismalia",
   "dist": [
    "zeus",
    "ourives"
   ],
   "c": {
    "q": "Que traço do Simbolismo aparece aí?",
    "o": [
     "Sugestão e musicalidade: o poema cria uma atmosfera em vez de descrever um objeto",
     "Descrição científica de formas",
     "Narrativa com começo e fim",
     "Notícia de jornal"
    ],
    "k": 0
   },
   "hint": "Procure o trecho de “Formas alvas, brancas”.",
   "exp": "Brancura, luares e neblinas criam uma atmosfera e uma música das repetições. O Simbolismo prefere sugerir a descrever.",
   "manchete": "Formas alvas e neblinas: o poema sugere",
   "lic": "Sugestão e musicalidade no Simbolismo."
  },
  {
   "q": "O que a imagem das duas luas faz no poema de Ismália?",
   "prova": "ismalia",
   "tent": "acrobata",
   "dist": [
    "zeus",
    "torce"
   ],
   "c": {
    "q": "Que traço simbolista aparece nas duas luas?",
    "o": [
     "A mistura entre sonho e realidade, em uma imagem simbólica que sugere mais do que explica",
     "Uma explicação científica da lua",
     "A descrição de um mapa do céu",
     "Uma crítica ao governo"
    ],
    "k": 0
   },
   "hint": "Procure o trecho de “Ismália”.",
   "exp": "Ismália vê uma lua no céu e outra no mar. A imagem das duas luas mistura sonho e realidade, e o poema sugere um destino sem explicar.",
   "manchete": "Duas luas: Ismália entre o céu e o mar",
   "lic": "Imagem simbólica: sonho e realidade."
  }
 ],
 "TESES": [
  {
   "k": "sem_emocao",
   "tit": "Os parnasianos só buscam a forma e não têm emoção",
   "voto": "Se Bilac fala de ouvir estrelas e Raimundo Correia compara sonhos a pombas, será que o Parnasianismo é só forma fria? Mantém a tese ou reconsidera?",
   "pts": 150,
   "leitura": "A forma é central, mas há emoção e imagem nos sonetos de Bilac e de Raimundo Correia."
  },
  {
   "k": "iguais",
   "tit": "Parnasianos e simbolistas escrevem do mesmo jeito",
   "voto": "Se de um lado há o verso lapidado como joia e do outro versos que sugerem névoa e duas luas, será que os dois escrevem do mesmo jeito? Mantém a tese ou reconsidera?",
   "pts": 250,
   "leitura": "Os dois usam versos e imagens, mas o foco é diferente: forma perfeita e objetividade num grupo, sugestão, música e mistério no outro."
  },
  {
   "k": "dois_caminhos",
   "tit": "O Parnasianismo busca a forma perfeita e a emoção contida; o Simbolismo busca a sugestão, a música e o mistério, como dois caminhos de resposta ao mesmo cansaço",
   "voto": "",
   "pts": 500,
   "leitura": "É a leitura mais bem sustentada: de um lado, o poeta ourives e o soneto de emoção contida; do outro, a névoa, a dor e as duas luas."
  }
 ],
 "SUPORTE": {
  "dois_caminhos": [
   "zeus",
   "ourives",
   "torce",
   "estrelas",
   "pombas",
   "antifonia",
   "ismalia"
  ],
  "sem_emocao": [
   "zeus",
   "ourives",
   "torce"
  ],
  "iguais": [
   "estrelas",
   "pombas"
  ]
 },
 "REPLICA": {
  "q": "Um colega diz: “Parnasianismo e Simbolismo são a mesma coisa porque os dois são poesia bonita.” Qual resposta o texto sustenta melhor?",
  "o": [
   "Tem razão: ser bonito é tudo o que importa.",
   "O Parnasianismo cuida da forma como um ourives; o Simbolismo sugere atmosfera, música e mistério. A beleza está nos dois, mas por meios diferentes.",
   "Não tem razão: nenhum dos dois é poesia.",
   "Os dois só falam de política."
  ],
  "k": 1,
  "e": "Os dois escrevem versos cuidados, mas o Parnasianismo trabalha a forma e a precisão, e o Simbolismo, a sugestão e a música."
 },
 "QUIZ": [
  {
   "q": "Qual é a imagem central de “Profissão de Fé”, de Bilac?",
   "o": [
    "O poeta como ourives que lapida o verso",
    "O poeta como soldado",
    "O poeta como juiz",
    "O poeta como astrônomo"
   ],
   "k": 0,
   "e": "Bilac compara o trabalho do poeta ao do ourives."
  },
  {
   "q": "O que a comparação das pombas mostra no soneto de Raimundo Correia?",
   "o": [
    "Os sonhos vão embora com o tempo, como pombas que deixam o pombal",
    "Que pombos são úteis",
    "Que as pombas ensinam a voar",
    "Que o poeta tem um pombal"
   ],
   "k": 0,
   "e": "Os sonhos “voam” dos corações como as pombas dos pombais."
  },
  {
   "q": "O que caracteriza o Simbolismo, nos trechos lidos?",
   "o": [
    "A sugestão, a música das repetições e a atmosfera de mistério",
    "A descrição científica e objetiva",
    "O culto à precisão histórica",
    "A crítica política direta"
   ],
   "k": 0,
   "e": "Antífonia e Ismália sugerem atmosferas e imagens em vez de descrever."
  },
  {
   "q": "O que representam as duas luas de Ismália?",
   "o": [
    "A mistura entre sonho e realidade, numa imagem simbólica",
    "Duas luas de verdade, cientificamente explicadas",
    "Um erro de revisão",
    "Uma propaganda"
   ],
   "k": 0,
   "e": "A imagem sugere que Ismália perde a fronteira entre o céu e o mar, o sonho e o real."
  },
  {
   "q": "Como ler com cuidado poemas que falam de dor e de loucura?",
   "o": [
    "Como imagens poéticas, e conversar sobre elas com respeito e atenção",
    "Como instruções a seguir",
    "Como piadas",
    "Como notícias reais"
   ],
   "k": 0,
   "e": "Os poemas usam imagens para falar de sentimentos; a leitura crítica trata essas imagens como arte."
  }
 ],
 "NAO": {
  "sem_emocao": {
   "estrelas": "Esta prova mostra outra coisa (emoção) e não pesa a favor desta tese.",
   "pombas": "Esta prova mostra outra coisa (comparação) e não pesa a favor desta tese.",
   "antifonia": "Esta prova mostra outra coisa (sugestão) e não pesa a favor desta tese.",
   "acrobata": "Esta prova mostra outra coisa (contraste) e não pesa a favor desta tese.",
   "ismalia": "Esta prova mostra outra coisa (sonho e realidade) e não pesa a favor desta tese."
  },
  "iguais": {
   "zeus": "Esta prova mostra outra coisa (culto à forma) e não pesa a favor desta tese.",
   "ourives": "Esta prova mostra outra coisa (poeta artesão) e não pesa a favor desta tese.",
   "torce": "Esta prova mostra outra coisa (perfeição formal) e não pesa a favor desta tese.",
   "antifonia": "Esta prova mostra outra coisa (sugestão) e não pesa a favor desta tese.",
   "acrobata": "Esta prova mostra outra coisa (contraste) e não pesa a favor desta tese.",
   "ismalia": "Esta prova mostra outra coisa (sonho e realidade) e não pesa a favor desta tese."
  },
  "dois_caminhos": {
   "acrobata": "Esta prova mostra outra coisa (contraste) e não pesa a favor desta tese."
  }
 }
};
