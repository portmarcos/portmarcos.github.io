/* Caso 12 — O Pecador e o Pregador (Barroco). Obras: poemas de Gregório de Matos e sermões de Padre Antônio Vieira.
   Todas em domínio público. Trechos entre aspas conferidos no texto de edições digitais abertas durante a criação do caso
   (leitura por ferramenta de busca/leitura de PDF e e-books: vale uma conferência pontual na edição da sua escola).
   "[...]" marca corte; "/" separa versos. A Gazeta, o editor e todas as falas dos balões são INVENÇÃO DO JOGO. */
const BARROCO={
 "titulo": "O Pecador e o Pregador",
 "aviso": "Os balões dos personagens nas cenas são falas inventadas pelo jogo (paráfrases), não trechos das obras. A Gazeta e o editor são invenção do jogo, que não existia no século XVII. Os trechos entre aspas são de Gregório de Matos (poemas) e do Padre Antônio Vieira (Sermão de Santo Antônio e Sermão da Sexagésima), ambos em domínio público, conferidos no texto de edições digitais abertas durante a criação do caso; a grafia segue a da fonte consultada. Vale conferir na edição da sua escola.",
 "EV": {
  "triste": {
   "cap": "Soneto",
   "obra": "À cidade da Bahia",
   "autor": "Gregório de Matos",
   "nome": "A Bahia mudada",
   "cita": "“Triste Bahia! ó quão dessemelhante / Estás e estou do nosso antigo estado!”",
   "dica": "O poeta fala com a própria cidade e compara o que ela era com o que ela é, e o que ele era com o que ele é. O lamento sobre o tempo e a mudança é um tema do Barroco.",
   "cons": [
    "lamento",
    "passagem do tempo"
   ]
  },
  "falta": {
   "cap": "Poema satírico",
   "obra": "Juízo anatômico da Bahia",
   "autor": "Gregório de Matos",
   "nome": "Pergunta e resposta",
   "cita": "“Que falta nesta cidade? — Verdade. / Que mais por sua desonra? — Honra.”",
   "dica": "O poema pergunta o que falta à cidade e responde em uma palavra. A resposta seca, em tom de acusação, é o jeito da sátira de apontar vícios.",
   "cons": [
    "sátira",
    "crítica social"
   ]
  },
  "conselheiro": {
   "cap": "Soneto",
   "obra": "A cada canto um grande conselheiro",
   "autor": "Gregório de Matos",
   "nome": "Os que sabem governar o mundo",
   "cita": "“A cada canto um grande conselheiro, / Que nos quer governar cabana, e vinha, / Não sabem governar sua cozinha, / E podem governar o mundo inteiro.”",
   "dica": "O poeta zomba de quem dá conselhos de governo a todos, mas não consegue cuidar da própria casa. A ironia e o exagero (“mundo inteiro”) são marcas da sátira.",
   "cons": [
    "sátira",
    "ironia"
   ]
  },
  "caramurus": {
   "cap": "Poema satírico",
   "obra": "Aos caramurus da Bahia",
   "autor": "Gregório de Matos",
   "nome": "O traje exagerado",
   "cita": "“Um calção de pindoba à meia zorra / Camisa de urucu, mantéu de arara,”",
   "dica": "O poeta descreve uma roupa extravagante, feita de materiais da terra, com tom de zombaria. A sátira ataca pessoas e costumes da Bahia e usa o exagero e a descrição cômica.",
   "cons": [
    "sátira",
    "exagero"
   ]
  },
  "pequei": {
   "cap": "Soneto",
   "obra": "A Jesus Cristo Nosso Senhor",
   "autor": "Gregório de Matos",
   "nome": "A confissão",
   "cita": "“Pequei, Senhor; mas não porque hei pecado, / Da vossa alta clemência me despido;”",
   "dica": "Neste soneto religioso, o eu lírico confessa o pecado e fala com Deus. O mesmo poeta que satiriza a Bahia também escreve versos de culpa e arrependimento.",
   "cons": [
    "culpa e perdão",
    "religiosidade"
   ]
  },
  "sal": {
   "cap": "I",
   "obra": "Sermão de Santo Antônio (aos Peixes)",
   "autor": "Padre Antônio Vieira",
   "nome": "O sal da terra",
   "cita": "“Vós, diz Cristo, Senhor nosso, falando com os pregadores, sois o sal da terra:”",
   "dica": "O sermão abre com uma frase de Cristo aos pregadores: eles são o “sal da terra”. O sal impede a corrupção, e é isso que se espera de quem prega.",
   "cons": [
    "alegoria",
    "função do pregador"
   ]
  },
  "comem": {
   "cap": "IV",
   "obra": "Sermão de Santo Antônio (aos Peixes)",
   "autor": "Padre Antônio Vieira",
   "nome": "Os grandes comem os pequenos",
   "cita": "“Não só vos comeis uns aos outros, senão que os grandes comem os pequenos.”",
   "dica": "Vieira fala aos peixes, mas todos entendem que a frase vale também para as pessoas: os poderosos devoram os fracos. É uma crítica social por alegoria.",
   "cons": [
    "alegoria",
    "crítica social"
   ]
  },
  "tiros": {
   "cap": "IV",
   "obra": "Sermão da Sexagésima",
   "autor": "Padre Antônio Vieira",
   "nome": "Palavras e obras",
   "cita": "“Palavras sem obra são tiros sem bala; atroam, mas não ferem.”",
   "dica": "Vieira compara palavras sem ações a tiros sem bala: fazem barulho, mas não atingem ninguém. A frase cobra coerência entre o que se prega e o que se faz.",
   "cons": [
    "crítica ao discurso vazio",
    "conceito"
   ]
  },
  "semear": {
   "cap": "V",
   "obra": "Sermão da Sexagésima",
   "autor": "Padre Antônio Vieira",
   "nome": "Pregar como quem semeia",
   "cita": "“O pregar há-de ser como quem semeia, e não como quem ladrilha ou azuleja.”",
   "dica": "Vieira defende um estilo de pregar natural e fértil, como o de quem semeia, e critica o estilo de “ladrilhar” e “azulejar”, simétrico e enfeitado demais.",
   "cons": [
    "estilo claro",
    "crítica ao exagero"
   ]
  }
 },
 "CENAS": [
  {
   "id": "cidade",
   "nome": "A cidade da Bahia",
   "sub": "Gregório de Matos, poemas satíricos",
   "cap": "Poemas satíricos",
   "W": 2300,
   "tema": "quintal",
   "intro": "Ruas da Bahia colonial. Os guardas do governador rondam: se virem você, volta ao começo. Segure ↓ ou S atrás das moitas para se esconder. Três provas mostram a cidade vista pela sátira.",
   "ev": [
    {
     "id": "triste",
     "x": 380
    },
    {
     "id": "falta",
     "x": 1050
    },
    {
     "id": "conselheiro",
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
    "t": "patrol",
    "moitas": [
     620,
     1260,
     1900
    ],
    "msg": "Os guardas do governador viram você! Volta ao começo."
   }
  },
  {
   "id": "confissao",
   "nome": "A confissão",
   "sub": "Gregório de Matos, poemas satíricos e religiosos",
   "cap": "Poemas",
   "W": 1900,
   "tema": "sala",
   "intro": "Uma sala de igreja, com figuras que passam na penumbra. Pule por cima ou desvie dos vultos. Duas provas mostram os dois lados de Gregório: o riso e a culpa.",
   "ev": [
    {
     "id": "caramurus",
     "x": 560
    },
    {
     "id": "pequei",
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
    "t": "ghost",
    "n": 2,
    "msg": "Um vulto passou por você!"
   }
  },
  {
   "id": "pulpito",
   "nome": "O púlpito e a praia",
   "sub": "Padre Antônio Vieira, sermões",
   "cap": "Sermões",
   "W": 2600,
   "tema": "praia",
   "intro": "Santo Antônio prega aos peixes na beira do mar. A maré sobe: veja a água crescer e suba nas pedras. Quatro provas mostram o pregador, a alegoria e a crítica ao modo de pregar.",
   "ev": [
    {
     "id": "sal",
     "x": 380
    },
    {
     "id": "comem",
     "x": 900
    },
    {
     "id": "tiros",
     "x": 1450
    },
    {
     "id": "semear",
     "x": 2050
    }
   ],
   "plats": [
    {
     "x": 240,
     "y": 395,
     "w": 130
    },
    {
     "x": 580,
     "y": 350,
     "w": 120
    },
    {
     "x": 1115,
     "y": 385,
     "w": 130
    },
    {
     "x": 1690,
     "y": 340,
     "w": 140
    },
    {
     "x": 2160,
     "y": 375,
     "w": 130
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
   "q": "Como o poeta vê a Bahia no soneto da mudança?",
   "prova": "triste",
   "tent": "pequei",
   "dist": [
    "sal",
    "tiros"
   ],
   "c": {
    "q": "O que há de característico do Barroco nesse lamento?",
    "o": [
     "O contraste entre o passado e o presente, com o sentimento de perda e de passagem do tempo",
     "A descrição neutra de um mapa",
     "A defesa de uma festa popular",
     "O elogio da riqueza da cidade"
    ],
    "k": 0
   },
   "hint": "Procure o trecho que fala com a “Triste Bahia”.",
   "exp": "O poeta compara a cidade de antes com a de agora (“dessemelhante”), e a si mesmo também. Esse sentimento de mudança e de perda é um tema do Barroco.",
   "manchete": "Triste Bahia: a cidade e o poeta mudaram",
   "lic": "Lamento e passagem do tempo no Barroco."
  },
  {
   "q": "Como Gregório de Matos critica a cidade em poucas palavras?",
   "prova": "falta",
   "tent": "conselheiro",
   "dist": [
    "sal",
    "semear"
   ],
   "c": {
    "q": "O que é a sátira?",
    "o": [
     "Um texto que critica vícios e costumes com humor, ironia ou exagero",
     "Um texto que só elogia os governantes",
     "Um relato científico",
     "Uma oração em verso"
    ],
    "k": 0
   },
   "hint": "Procure o trecho de pergunta e resposta.",
   "exp": "O poema pergunta o que falta à cidade e responde “Verdade”, “Honra”. Cada resposta aponta um vício. A sátira critica pelo humor e pela ironia.",
   "manchete": "Verdade e honra: o que falta à Bahia",
   "lic": "Sátira: crítica pelo riso e pela ironia."
  },
  {
   "q": "Quem dá conselhos, mas não cuida da própria casa?",
   "prova": "conselheiro",
   "tent": "falta",
   "dist": [
    "pequei",
    "comem"
   ],
   "c": {
    "q": "Que recurso aparece aí?",
    "o": [
     "Ironia e exagero: quem não governa a cozinha diz governar o mundo",
     "Elogio sério dos conselheiros",
     "Linguagem técnica de governo",
     "Narrativa de viagem"
    ],
    "k": 0
   },
   "hint": "Procure o trecho dos conselheiros em cada canto.",
   "exp": "O contraste entre “sua cozinha” e “o mundo inteiro” é exagerado de propósito. A ironia revela a vaidade de quem aconselha sem saber governar a si.",
   "manchete": "Conselheiro de esquina quer governar o mundo",
   "lic": "Ironia e exagero na sátira."
  },
  {
   "q": "Como o mesmo poeta que satiriza a cidade fala com Deus?",
   "prova": "pequei",
   "tent": "triste",
   "dist": [
    "semear",
    "caramurus"
   ],
   "c": {
    "q": "Que contraste do Barroco aparece aí?",
    "o": [
     "A tensão entre o pecado e o perdão, entre o mundo e a fé",
     "A certeza de que não há pecado",
     "O elogio do luxo",
     "A recusa da religião"
    ],
    "k": 0
   },
   "hint": "Procure o trecho do “Pequei, Senhor”.",
   "exp": "O eu lírico confessa a culpa e pede clemência. O Barroco vive de contrastes: o poeta que satiriza o mundo também se coloca diante de Deus, em culpa e arrependimento.",
   "manchete": "Pequei, Senhor: o sátiro se confessa",
   "lic": "Contraste barroco: culpa e perdão."
  },
  {
   "q": "O que Vieira diz aos peixes sobre quem come quem?",
   "prova": "comem",
   "tent": "sal",
   "dist": [
    "triste",
    "falta"
   ],
   "c": {
    "q": "Que recurso Vieira usa?",
    "o": [
     "Alegoria: os peixes representam pessoas, e a crítica vale para a sociedade",
     "Descrição científica do mar",
     "Elogio da pesca",
     "Poema de amor"
    ],
    "k": 0
   },
   "hint": "Procure o trecho em que os grandes comem os pequenos.",
   "exp": "Vieira fala aos peixes, mas a frase é uma imagem dos poderosos que devoram os fracos. A alegoria permite criticar a sociedade colonial por meio de uma fábula.",
   "manchete": "Peixe grande come peixe pequeno: o sermão cobra os poderosos",
   "lic": "Alegoria: dizer uma coisa para falar de outra."
  },
  {
   "q": "Que cobrança Vieira faz a quem prega e não age?",
   "prova": "tiros",
   "tent": "semear",
   "dist": [
    "caramurus",
    "triste"
   ],
   "c": {
    "q": "O que a imagem “tiros sem bala” ensina?",
    "o": [
     "Que palavras sem ações fazem barulho, mas não resolvem nada",
     "Que a guerra é necessária",
     "Que armas são úteis",
     "Que sermões devem ser silenciosos"
    ],
    "k": 0
   },
   "hint": "Procure o trecho dos “tiros sem bala”.",
   "exp": "Palavras sem obra “atroam, mas não ferem”: fazem ruído sem efeito. A cobrança é por coerência entre o que se diz e o que se faz.",
   "manchete": "Tiros sem bala: sermão sem ação não acerta ninguém",
   "lic": "Coerência entre palavra e ação."
  }
 ],
 "TESES": [
  {
   "k": "so_ceu",
   "tit": "O Barroco brasileiro só fala do céu e do pecado, sem olhar para a sociedade",
   "voto": "Se há um poema que pergunta o que falta à cidade e um sermão em que os grandes comem os pequenos, será que o Barroco só olha para o céu? Mantém a tese ou reconsidera?",
   "pts": 150,
   "leitura": "A culpa e a fé aparecem, mas o Barroco colonial também olha para a sociedade: a sátira cobra governantes e costumes, e o sermão cobra os poderosos."
  },
  {
   "k": "so_piada",
   "tit": "Gregório de Matos só quer fazer rir; a sátira não tem alvo na vida real",
   "voto": "Se os poemas citam a cidade, os conselheiros e a falta de verdade e de honra, será que a sátira é só piada? Mantém a tese ou reconsidera?",
   "pts": 250,
   "leitura": "O riso é o meio, não o fim. A sátira tem alvos reais (a cidade, os conselheiros, a falta de honra) e usa o humor para criticar."
  },
  {
   "k": "contraste",
   "tit": "O Barroco brasileiro vive de contrastes (riso e culpa, rua e púlpito) e usa a palavra para olhar a sociedade colonial, por caminhos diferentes em Gregório e em Vieira",
   "voto": "",
   "pts": 500,
   "leitura": "É a leitura mais bem sustentada: Gregório satiriza a cidade e também confessa o pecado; Vieira usa a alegoria e a cobrança de coerência. Os dois olham a sociedade pela palavra, mas com meios opostos."
  }
 ],
 "SUPORTE": {
  "contraste": [
   "triste",
   "falta",
   "conselheiro",
   "pequei",
   "comem",
   "tiros",
   "sal"
  ],
  "so_ceu": [
   "pequei",
   "sal",
   "semear"
  ],
  "so_piada": [
   "caramurus",
   "falta",
   "conselheiro"
  ]
 },
 "REPLICA": {
  "q": "Um colega diz: “Gregório de Matos é o poeta do riso e Vieira é o do sagrado; os dois não têm nada em comum.” Qual resposta o texto sustenta melhor?",
  "o": [
   "Tem razão: um só ri e o outro só reza.",
   "Os dois usam a palavra para olhar a sociedade colonial: um pela sátira, outro pela alegoria e pela cobrança no púlpito, e Gregório também escreve versos de culpa.",
   "Não tem razão: os dois escrevem do mesmo jeito.",
   "Os dois não falam da sociedade."
  ],
  "k": 1,
  "e": "Gregório satiriza e se confessa; Vieira prega e cobra. Os meios são diferentes, mas os dois tratam da sociedade e usam o contraste."
 },
 "QUIZ": [
  {
   "q": "O que é a sátira?",
   "o": [
    "Um texto que critica vícios e costumes com humor, ironia ou exagero",
    "Um poema só de amor",
    "Um relato de viagem",
    "Um discurso de elogio"
   ],
   "k": 0,
   "e": "A sátira critica por meio do riso, da ironia e do exagero."
  },
  {
   "q": "O que é alegoria, como no sermão aos peixes?",
   "o": [
    "Uma imagem que fala de uma coisa para dizer outra, como os peixes que representam pessoas",
    "A descrição técnica de um animal",
    "Um tipo de rima",
    "Uma figura que só existe em poesia"
   ],
   "k": 0,
   "e": "Na alegoria, os peixes “são” as pessoas: Vieira critica a sociedade pelo sermão aos peixes."
  },
  {
   "q": "Que contraste aparece em Gregório de Matos, segundo as provas?",
   "o": [
    "O da sátira ao mundo e a confissão de culpa diante de Deus",
    "O de poesia e matemática",
    "O de cidade e campo, sem qualquer crítica",
    "O de verso e prosa"
   ],
   "k": 0,
   "e": "O mesmo poeta que satiriza a Bahia também confessa o pecado em versos."
  },
  {
   "q": "O que “tiros sem bala” quer dizer na frase de Vieira?",
   "o": [
    "Palavras sem ações fazem barulho, mas não resolvem nada",
    "Armas sem munição são perigosas",
    "Sermões devem ser curtos",
    "O pregador deve ficar calado"
   ],
   "k": 0,
   "e": "Vieira cobra coerência entre o que se prega e o que se faz."
  },
  {
   "q": "Como ler criticamente os autores barrocos hoje?",
   "o": [
    "Valorizar a força da palavra e perceber o contexto colonial em que eles escreveram",
    "Descartar por serem antigos",
    "Aceitar tudo sem perguntar",
    "Ler só pela rima"
   ],
   "k": 0,
   "e": "A leitura crítica reconhece a qualidade dos textos e situa as ideias na época em que foram escritas."
  }
 ],
 "NAO": {
  "so_ceu": {
   "triste": "Esta prova mostra outra coisa (lamento) e não pesa a favor desta tese.",
   "falta": "Esta prova mostra outra coisa (sátira) e não pesa a favor desta tese.",
   "conselheiro": "Esta prova mostra outra coisa (sátira) e não pesa a favor desta tese.",
   "caramurus": "Esta prova mostra outra coisa (sátira) e não pesa a favor desta tese.",
   "comem": "Esta prova mostra outra coisa (alegoria) e não pesa a favor desta tese.",
   "tiros": "Esta prova mostra outra coisa (crítica ao discurso vazio) e não pesa a favor desta tese."
  },
  "so_piada": {
   "triste": "Esta prova mostra outra coisa (lamento) e não pesa a favor desta tese.",
   "pequei": "Esta prova mostra outra coisa (culpa e perdão) e não pesa a favor desta tese.",
   "sal": "Esta prova mostra outra coisa (alegoria) e não pesa a favor desta tese.",
   "comem": "Esta prova mostra outra coisa (alegoria) e não pesa a favor desta tese.",
   "tiros": "Esta prova mostra outra coisa (crítica ao discurso vazio) e não pesa a favor desta tese.",
   "semear": "Esta prova mostra outra coisa (estilo claro) e não pesa a favor desta tese."
  },
  "contraste": {
   "caramurus": "Esta prova mostra outra coisa (sátira) e não pesa a favor desta tese.",
   "semear": "Esta prova mostra outra coisa (estilo claro) e não pesa a favor desta tese."
  }
 }
};
