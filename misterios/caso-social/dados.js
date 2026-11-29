/* Caso 7 — O Verso e o Grilhão (Romantismo social e abolicionista). Obras: O Navio Negreiro, A Escrava Isaura, Os Miseráveis.
   Todas em domínio público. Trechos entre aspas conferidos no texto de edições digitais abertas durante a criação do caso
   (leitura por ferramenta de busca/leitura de PDF e e-books: vale uma conferência pontual na edição da sua escola).
   "[...]" marca corte; "/" separa versos. A Gazeta, o editor e todas as falas dos balões são INVENÇÃO DO JOGO. */
const SOCIAL={
 "titulo": "O Verso e o Grilhão",
 "aviso": "Os balões dos personagens nas cenas são falas inventadas pelo jogo (paráfrases), não trechos das obras. A Gazeta da Corte e o editor são invenção do jogo. Os trechos entre aspas são de obras em domínio público (Castro Alves, Bernardo Guimarães e Victor Hugo), conferidos no texto de edições digitais abertas durante a criação do caso; em A Escrava Isaura a ortografia foi atualizada, e de Os Miseráveis só entra a abertura do prefácio em francês, com explicação do jogo. O tema é a escravidão: as obras mostram o sofrimento de pessoas escravizadas pelo olhar de autores brancos do século XIX, e o caso ensina a ler isso criticamente.",
 "EV": {
  "mar": {
   "cap": "Parte I",
   "obra": "O Navio Negreiro",
   "autor": "Castro Alves",
   "nome": "O mar e o luar",
   "cita": "“’Stamos em pleno mar... Doudo no espaço / Brinca o luar — dourada borboleta;”",
   "dica": "O poema abre com uma paisagem bela: o mar, o luar. A beleza prepara o contraste com o horror que o poeta vai mostrar no navio.",
   "cons": [
    "contraste",
    "natureza grandiosa"
   ]
  },
  "senhor": {
   "cap": "Parte V",
   "obra": "O Navio Negreiro",
   "autor": "Castro Alves",
   "nome": "O poeta fala com Deus",
   "cita": "“Senhor Deus dos desgraçados! / Dizei-me vós, Senhor Deus,”",
   "dica": "O poeta se dirige a Deus e cobra uma resposta: é a apóstrofe, recurso que dá ao poema o tom de discurso de denúncia.",
   "cons": [
    "apóstrofe",
    "poesia condoreira"
   ]
  },
  "bandeira": {
   "cap": "Parte VI",
   "obra": "O Navio Negreiro",
   "autor": "Castro Alves",
   "nome": "A bandeira acusada",
   "cita": "“Existe um povo que a bandeira empresta / P’ra cobrir tanta infâmia e cobardia!...”",
   "dica": "O poeta acusa a bandeira de cobrir o tráfico de pessoas. É denúncia política direta, típica da poesia condoreira.",
   "cons": [
    "denúncia política",
    "poesia condoreira"
   ]
  },
  "abertura": {
   "cap": "I",
   "obra": "A Escrava Isaura",
   "autor": "Bernardo Guimarães",
   "nome": "O Brasil do segundo reinado",
   "cita": "“Era nos primeiros anos do reinado do Sr D. Pedro 2º.”",
   "dica": "O romance abre situando a época: o Império de D. Pedro II, em plena escravidão. O livro foi escrito perto do fim do regime.",
   "cons": [
    "contexto histórico",
    "romance abolicionista"
   ]
  },
  "tez": {
   "cap": "I",
   "obra": "A Escrava Isaura",
   "autor": "Bernardo Guimarães",
   "nome": "A heroína quase branca",
   "cita": "“A tez é como o marfim do teclado, alva que não deslumbra,”",
   "dica": "A protagonista, escravizada, é descrita com pele muito clara. A convenção torna mais fácil a identificação de um leitor branco e é um limite do livro, apontado pela crítica.",
   "cons": [
    "convenção do romance",
    "olhar branco"
   ]
  },
  "leoncio": {
   "cap": "III",
   "obra": "A Escrava Isaura",
   "autor": "Bernardo Guimarães",
   "nome": "O herdeiro da violência",
   "cita": "“Leôncio era um digno herdeiro de todos os maus instintos e da brutal devassidão do comendador.”",
   "dica": "O narrador condena o senhor Leôncio e liga a violência dele à herança de família. A crítica ataca a pessoa cruel e o poder que o sistema dá aos senhores.",
   "cons": [
    "crítica ao senhor",
    "poder do senhor"
   ]
  },
  "promessa": {
   "cap": "VIII",
   "obra": "A Escrava Isaura",
   "autor": "Bernardo Guimarães",
   "nome": "A promessa de alforria",
   "cita": "“[...] teu pai havia feito promessa solene ao pai de Isaura de dar-lhe alforria [...]”",
   "dica": "A liberdade de Isaura depende de uma promessa de um senhor, e não de um direito. A alforria aparece como favor, e o livro mostra que a lei não protege a heroína.",
   "cons": [
    "alforria como favor",
    "dependência"
   ]
  },
  "pelourinho": {
   "cap": "IX",
   "obra": "A Escrava Isaura",
   "autor": "Bernardo Guimarães",
   "nome": "Do tronco ao pelourinho",
   "cita": "“[...] da roça para o tronco, do tronco para o pelourinho [...]”",
   "dica": "O narrador descreve o caminho que ameaça Isaura: do trabalho ao castigo público. Mostra a violência do sistema escravista como destino de quem desobedece.",
   "cons": [
    "violência do sistema",
    "castigo"
   ]
  },
  "abolicionista": {
   "cap": "XI",
   "obra": "A Escrava Isaura",
   "autor": "Bernardo Guimarães",
   "nome": "O abolicionista exaltado",
   "cita": "“[...] abolicionista exaltado, e não o era só em palavras.”",
   "dica": "O narrador apresenta Álvaro, o herói branco, como um abolicionista “exaltado”, que age e não só fala. O livro põe a esperança de liberdade nas mãos de um homem branco e rico.",
   "cons": [
    "herói branco",
    "abolicionismo"
   ]
  },
  "pobre": {
   "cap": "XI",
   "obra": "A Escrava Isaura",
   "autor": "Bernardo Guimarães",
   "nome": "A escrava no meio do salão",
   "cita": "“[...] eu pobre escrava, no meio dos saráos dos ricos e dos fidalgos!...”",
   "dica": "Isaura fala de si como “pobre escrava” no meio de um sarau dos ricos. O contraste entre a festa e a condição dela é um recurso para comover o leitor.",
   "cons": [
    "contraste social",
    "apelo à emoção"
   ]
  },
  "hugo": {
   "cap": "Prefácio",
   "obra": "Os Miseráveis (em francês)",
   "autor": "Victor Hugo",
   "nome": "Os infernos da civilização",
   "cita": "“Tant qu’il existera, par le fait des lois et des mœurs, une damnation sociale [...]”",
   "dica": "Em tradução livre do jogo: enquanto leis e costumes criarem uma condenação social que faz infernos dentro da civilização, livros como este serão úteis. Hugo declara que o romance é uma arma contra a injustiça.",
   "cons": [
    "literatura como denúncia",
    "injustiça social"
   ]
  }
 },
 "CENAS": [
  {
   "id": "navio",
   "nome": "O convés do navio",
   "sub": "O Navio Negreiro, de Castro Alves",
   "cap": "Partes I, V e VI",
   "W": 2100,
   "tema": "praia",
   "intro": "Em alto-mar, em um poema do século XIX. Ondas altas varrem o convés: veja a espuma subir e suba nas caixas. Três provas mostram como o poema faz da beleza do mar uma denúncia.",
   "ev": [
    {
     "id": "mar",
     "x": 380
    },
    {
     "id": "senhor",
     "x": 1000
    },
    {
     "id": "bandeira",
     "x": 1650
    }
   ],
   "plats": [
    {
     "x": 240,
     "y": 395,
     "w": 130
    },
    {
     "x": 630,
     "y": 350,
     "w": 120
    },
    {
     "x": 1265,
     "y": 385,
     "w": 130
    },
    {
     "x": 1760,
     "y": 340,
     "w": 140
    }
   ],
   "haz": {
    "t": "wave",
    "gap": 3.8,
    "msg": "A onda do mar bateu em você!",
    "warn": "onda!"
   }
  },
  {
   "id": "fazenda",
   "nome": "A fazenda do comendador",
   "sub": "A Escrava Isaura, de Bernardo Guimarães",
   "cap": "Caps. I, III, VIII e IX",
   "W": 2500,
   "tema": "quintal",
   "intro": "Fazenda em Campos, século XIX. O capataz faz a ronda: se ele vir você, volta ao começo. Segure ↓ ou S atrás das moitas para se esconder. Cinco provas mostram como o romance denuncia a escravidão.",
   "ev": [
    {
     "id": "abertura",
     "x": 380
    },
    {
     "id": "tez",
     "x": 900
    },
    {
     "id": "leoncio",
     "x": 1380
    },
    {
     "id": "promessa",
     "x": 1860
    },
    {
     "id": "pelourinho",
     "x": 2260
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
     "x": 1080,
     "y": 385,
     "w": 130
    },
    {
     "x": 1560,
     "y": 340,
     "w": 140
    },
    {
     "x": 2000,
     "y": 375,
     "w": 130
    }
   ],
   "haz": {
    "t": "patrol",
    "moitas": [
     520,
     1000,
     1500,
     1980
    ],
    "msg": "O capataz viu você! Volta ao começo."
   }
  },
  {
   "id": "sarau",
   "nome": "O sarau e o prefácio",
   "sub": "A Escrava Isaura e Os Miseráveis",
   "cap": "Cap. XI e Prefácio",
   "W": 2100,
   "tema": "sala",
   "intro": "Num sarau da Corte, murmúrios circulam como sombras: veja-os passar e não encoste. Três provas mostram o herói abolicionista, o contraste do sarau e o prefácio de Victor Hugo.",
   "ev": [
    {
     "id": "abolicionista",
     "x": 420
    },
    {
     "id": "pobre",
     "x": 1050
    },
    {
     "id": "hugo",
     "x": 1650
    }
   ],
   "plats": [
    {
     "x": 280,
     "y": 395,
     "w": 130
    },
    {
     "x": 675,
     "y": 350,
     "w": 120
    },
    {
     "x": 1290,
     "y": 385,
     "w": 130
    },
    {
     "x": 1760,
     "y": 340,
     "w": 140
    }
   ],
   "haz": {
    "t": "ghost",
    "n": 3,
    "msg": "Um murmúrio do sarau passou por você."
   }
  }
 ],
 "MATERIAS": [
  {
   "q": "Como O Navio Negreiro prepara o leitor para a denúncia?",
   "prova": "mar",
   "tent": "senhor",
   "dist": [
    "tez",
    "abertura"
   ],
   "c": {
    "q": "Que recurso aparece nos primeiros versos?",
    "o": [
     "Contraste: uma paisagem bela (mar, luar) que será quebrada pelo horror da cena",
     "Enumeração de datas históricas",
     "Diálogo cômico entre marinheiros",
     "Descrição científica do navio"
    ],
    "k": 0
   },
   "hint": "Procure o trecho de abertura, com o mar e o luar.",
   "exp": "O poema abre com mar e luar, imagens de beleza. O contraste com o que vem depois (a cena do navio) amplia o choque e a denúncia.",
   "manchete": "Mar e luar: a beleza que prepara o choque",
   "lic": "Contraste: beleza e horror lado a lado."
  },
  {
   "q": "Que recurso Castro Alves usa quando fala diretamente com Deus?",
   "prova": "senhor",
   "tent": "bandeira",
   "dist": [
    "mar",
    "pobre"
   ],
   "c": {
    "q": "Como se chama esse recurso?",
    "o": [
     "Apóstrofe: o poeta se dirige a alguém (Deus) e cobra uma resposta",
     "Ironia: dizer o contrário do que se pensa",
     "Onomatopeia: imitar sons",
     "Metonímia: trocar a parte pelo todo"
    ],
    "k": 0
   },
   "hint": "Procure o verso que chama Deus pelo nome.",
   "exp": "“Senhor Deus dos desgraçados!” é uma apóstrofe: o poeta interpela Deus. O recurso dá ao poema a força de um discurso diante da injustiça.",
   "manchete": "Poeta interpela Deus: “Senhor Deus dos desgraçados!”",
   "lic": "Apóstrofe: falar com quem não está presente."
  },
  {
   "q": "Contra quem o poeta dirige a acusação nos versos da bandeira?",
   "prova": "bandeira",
   "tent": "senhor",
   "dist": [
    "tez",
    "abertura"
   ],
   "c": {
    "q": "O que isso mostra do projeto da poesia condoreira?",
    "o": [
     "Poesia social de combate, com denúncia política direta",
     "Poesia íntima sobre amor impossível",
     "Poesia pura, sem tema social",
     "Poesia bucólica sobre a natureza"
    ],
    "k": 0
   },
   "hint": "Procure o verso que fala de uma bandeira que cobre a infâmia.",
   "exp": "Os versos acusam a bandeira que “cobre” o tráfico. A poesia condoreira usa linguagem grandiosa para atacar problemas sociais e políticos.",
   "manchete": "Bandeira acusada: poesia vira tribuna",
   "lic": "Poesia condoreira: denúncia política."
  },
  {
   "q": "Como A Escrava Isaura descreve a heroína?",
   "prova": "tez",
   "tent": "pobre",
   "dist": [
    "hugo",
    "bandeira"
   ],
   "c": {
    "q": "O que essa descrição revela?",
    "o": [
     "Uma convenção: a heroína escravizada é quase branca, o que facilita a empatia do leitor branco e é um limite do livro",
     "Que o autor era escravizado",
     "Que a escravidão não existia",
     "Que o livro é um documento histórico exato"
    ],
    "k": 0
   },
   "hint": "Procure o trecho sobre a pele da heroína.",
   "exp": "A heroína é descrita com pele muito clara. Isso faz parte de uma estratégia para comover o público branco, e a crítica aponta esse limite do romance abolicionista.",
   "manchete": "Heroína quase branca: o filtro do romance",
   "lic": "Convenção e olhar branco: quem o livro quer comover."
  },
  {
   "q": "Como o narrador de A Escrava Isaura julga Leôncio?",
   "prova": "leoncio",
   "tent": "pelourinho",
   "dist": [
    "mar",
    "hugo"
   ],
   "c": {
    "q": "Que crítica o narrador faz?",
    "o": [
     "Culpa a violência do senhor e de sua família, que se aproveita de um sistema que dá poder absoluto",
     "Defende o senhor como justo",
     "Culpa os escravizados",
     "Não faz julgamento nenhum"
    ],
    "k": 0
   },
   "hint": "Procure a frase sobre “digno herdeiro”.",
   "exp": "O narrador chama Leôncio de herdeiro dos “maus instintos” do pai. A violência é apresentada como característica do senhor e do poder que o sistema lhe dava.",
   "manchete": "Senhor cruel: crítica à violência do poder",
   "lic": "Crítica ao senhor: a violência como herança do poder."
  },
  {
   "q": "O que acontece com quem desobedece, segundo o romance?",
   "prova": "pelourinho",
   "tent": "promessa",
   "dist": [
    "mar",
    "hugo"
   ],
   "c": {
    "q": "Que sequência de castigos o narrador descreve?",
    "o": [
     "Do trabalho forçado ao castigo público: o tronco e o pelourinho",
     "Do castigo à liberdade imediata",
     "Da escola ao trabalho",
     "Da cidade ao campo"
    ],
    "k": 0
   },
   "hint": "Procure o trecho com “tronco” e “pelourinho”.",
   "exp": "“Da roça para o tronco, do tronco para o pelourinho”: o narrador descreve a violência que ameaça a heroína, denunciando os castigos do sistema escravista.",
   "manchete": "Roça, tronco, pelourinho: o caminho da violência",
   "lic": "Denúncia da violência do sistema escravista."
  },
  {
   "q": "O que Victor Hugo declara no prefácio de Os Miseráveis?",
   "prova": "hugo",
   "tent": "bandeira",
   "dist": [
    "tez",
    "mar"
   ],
   "c": {
    "q": "Que ideia une Hugo e os autores brasileiros?",
    "o": [
     "Literatura como denúncia: ficção que expõe a injustiça e a condenação social",
     "Literatura apenas como diversão",
     "Literatura como propaganda do governo",
     "Literatura como relatório científico"
    ],
    "k": 0
   },
   "hint": "Procure o prefácio em francês, com “damnation sociale”.",
   "exp": "Hugo diz que, enquanto leis e costumes criarem uma “condenação social”, livros como o dele serão úteis. A literatura é assumida como instrumento de crítica, como em Castro Alves e Bernardo Guimarães.",
   "manchete": "Hugo: livro é arma contra a condenação social",
   "lic": "Literatura engajada: ficção a serviço da denúncia."
  }
 ],
 "TESES": [
  {
   "k": "calada",
   "tit": "O Romantismo ignorou a escravidão: os autores não falaram dela",
   "voto": "Se Castro Alves acusa a bandeira que cobre o tráfico e Bernardo Guimarães mostra o tronco e o pelourinho, será que a literatura ficou calada? Mantém a tese ou reconsidera?",
   "pts": 150,
   "leitura": "Houve denúncia explícita, em poesia e em romance. Dizer que o Romantismo “ignorou” a escravidão não se sustenta diante das provas."
  },
  {
   "k": "fiel",
   "tit": "Essas obras mostram a escravidão exatamente como ela era, sem filtro nem convenção",
   "voto": "Se Isaura tem pele “como o marfim do teclado” e a esperança de liberdade vem de um herói branco, será que não há convenção? Mantém a tese ou reconsidera?",
   "pts": 250,
   "leitura": "Há denúncia, mas também convenção: heroína quase branca, herói branco e apelo à piedade. Os autores eram brancos e escreviam para leitores brancos, e isso filtra o retrato."
  },
  {
   "k": "denuncia",
   "tit": "Denunciam a escravidão, mas a partir do olhar branco e das convenções do melodrama, e por isso pedem leitura crítica",
   "voto": "",
   "pts": 500,
   "leitura": "É a leitura mais bem sustentada: há denúncia real (Castro Alves, Bernardo Guimarães, Hugo), mas filtrada pelo olhar de autores brancos e por convenções (heroína quase branca, herói salvador, apelo à emoção)."
  }
 ],
 "SUPORTE": {
  "denuncia": [
   "senhor",
   "bandeira",
   "leoncio",
   "pelourinho",
   "tez",
   "abolicionista",
   "pobre",
   "promessa",
   "hugo"
  ],
  "calada": [
   "mar",
   "abertura",
   "promessa"
  ],
  "fiel": [
   "leoncio",
   "pelourinho",
   "promessa",
   "abertura"
  ]
 },
 "REPLICA": {
  "q": "Um colega diz: “Se os autores denunciaram a escravidão, o retrato deles é completo e fiel.” Qual resposta o texto sustenta melhor?",
  "o": [
   "Tem razão: a denúncia garante um retrato fiel.",
   "A denúncia é real, mas o retrato é feito por autores brancos, com convenções (heroína quase branca, herói salvador), e merece leitura crítica.",
   "Não tem razão: os autores defendiam a escravidão.",
   "A literatura nunca tratou do tema."
  ],
  "k": 1,
  "e": "Os autores denunciam a violência, e isso é importante. Mas o ponto de vista é de fora e há convenções que suavizam o retrato. Ler criticamente é reconhecer as duas coisas."
 },
 "QUIZ": [
  {
   "q": "O que é apóstrofe, como em “Senhor Deus dos desgraçados!”?",
   "o": [
    "Recurso em que o falante se dirige a alguém ou a algo, presente ou não",
    "Comparação com “como”",
    "Repetição de consoantes",
    "Troca da parte pelo todo"
   ],
   "k": 0,
   "e": "A apóstrofe interpela alguém (Deus, a pátria, um ausente) e dá ao texto tom de discurso."
  },
  {
   "q": "Por que Castro Alves é chamado de poeta condoreiro?",
   "o": [
    "Porque escreveu poesia social de combate, de tom grandioso",
    "Porque só escreveu sobre pássaros",
    "Porque era contra o Romantismo",
    "Porque escreveu romances de costumes"
   ],
   "k": 0,
   "e": "O condor é símbolo da poesia social e grandiosa, que denuncia a injustiça (como a escravidão)."
  },
  {
   "q": "Em A Escrava Isaura, por que a pele muito clara da heroína é um limite do livro?",
   "o": [
    "Porque é uma convenção que facilita a empatia do leitor branco",
    "Porque o livro é sobre o campo",
    "Porque Isaura não existiu",
    "Porque o livro não tem narrador"
   ],
   "k": 0,
   "e": "A crítica nota que a heroína quase branca era uma estratégia para comover o público branco, e isso filtra o retrato."
  },
  {
   "q": "O que o prefácio de Victor Hugo mostra sobre a literatura?",
   "o": [
    "Que o livro quer ser útil contra a condenação social e a miséria",
    "Que a literatura deve evitar política",
    "Que o livro é só diversão",
    "Que a miséria é natural"
   ],
   "k": 0,
   "e": "Hugo assume a literatura como instrumento de denúncia, como também faziam autores brasileiros."
  },
  {
   "q": "Como ler criticamente a literatura abolicionista hoje?",
   "o": [
    "Reconhecer a denúncia e notar o olhar de fora e as convenções que ela usa",
    "Aceitar tudo como retrato fiel",
    "Descartar por ser antiga",
    "Considerar que não trata de escravidão"
   ],
   "k": 0,
   "e": "A leitura crítica valoriza a denúncia e percebe os limites do ponto de vista e das convenções."
  }
 ],
 "NAO": {
  "calada": {
   "senhor": "Esta prova mostra outra coisa (apóstrofe) e não pesa a favor desta tese.",
   "bandeira": "Esta prova mostra outra coisa (denúncia política) e não pesa a favor desta tese.",
   "tez": "Esta prova mostra outra coisa (convenção do romance) e não pesa a favor desta tese.",
   "leoncio": "Esta prova mostra outra coisa (crítica ao senhor) e não pesa a favor desta tese.",
   "pelourinho": "Esta prova mostra outra coisa (violência do sistema) e não pesa a favor desta tese.",
   "abolicionista": "Esta prova mostra outra coisa (herói branco) e não pesa a favor desta tese.",
   "pobre": "Esta prova mostra outra coisa (contraste social) e não pesa a favor desta tese.",
   "hugo": "Esta prova mostra outra coisa (literatura como denúncia) e não pesa a favor desta tese."
  },
  "fiel": {
   "mar": "Esta prova mostra outra coisa (contraste) e não pesa a favor desta tese.",
   "senhor": "Esta prova mostra outra coisa (apóstrofe) e não pesa a favor desta tese.",
   "bandeira": "Esta prova mostra outra coisa (denúncia política) e não pesa a favor desta tese.",
   "tez": "Esta prova mostra outra coisa (convenção do romance) e não pesa a favor desta tese.",
   "abolicionista": "Esta prova mostra outra coisa (herói branco) e não pesa a favor desta tese.",
   "pobre": "Esta prova mostra outra coisa (contraste social) e não pesa a favor desta tese.",
   "hugo": "Esta prova mostra outra coisa (literatura como denúncia) e não pesa a favor desta tese."
  },
  "denuncia": {
   "mar": "Esta prova mostra outra coisa (contraste) e não pesa a favor desta tese.",
   "abertura": "Esta prova mostra outra coisa (contexto histórico) e não pesa a favor desta tese."
  }
 }
};
