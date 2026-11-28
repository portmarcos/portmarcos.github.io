/* Caso 3 — O Julgamento de Capitu (Dom Casmurro, Machado de Assis — domínio público).
   TODOS os trechos entre aspas são de Machado (conferidos na edição de 1899, ortografia atualizada).
   O tribunal, as falas de Bentinho no banco e as cenas são INVENÇÃO DO JOGO (o livro não tem julgamento); o jogo diz isso na abertura. */
const CASMURRO={
 titulo:'O Julgamento de Capitu',
 aviso:'Os balões dos personagens nas cenas são falas inventadas pelo jogo (paráfrases), não trechos do livro. O livro não tem tribunal. Este julgamento é uma invenção do jogo; as provas, porém, são trechos reais de Machado de Assis (domínio público).',

 /* ---------- PROVAS (14) — reunidas nas 4 cenas ---------- */
 EV:{
  defin:{cap:'I',nome:'Quem é o Casmurro',cita:'“Casmurro não está aqui no sentido que eles lhe dão, mas no que lhe pôs o vulgo de homem calado e metido consigo.”',
   dica:'Logo na abertura o narrador explica o próprio apelido: um homem fechado em si. Quem se fecha conta a história sozinho.',cons:['narrador-personagem','1ª pessoa']},
  lacuna:{cap:'II',nome:'A lacuna',cita:'“O meu fim evidente era atar as duas pontas da vida, e restaurar na velhice a adolescência. [...] mas falto eu mesmo, e esta lacuna é tudo.”',
   dica:'Bentinho confessa que não consegue recompor quem foi. A memória dele é reconstrução, e falha.',cons:['memória','narrador não confiável']},
  retorno:{cap:'CXLV',nome:'O regresso de Ezequiel',cita:'“Era o próprio, o exato, o verdadeiro Escobar.”',
   dica:'É a frase mais forte da acusação. Repare: é a percepção do narrador, anos depois, quando já está convencido.',cons:['ponto de vista','percepção x fato']},
  casca:{cap:'CXLVIII',nome:'A fruta dentro da casca',cita:'“Se te lembras bem da Capitu menina, hás de reconhecer que uma estava dentro da outra, como a fruta dentro da casca.”',
   dica:'Um argumento de essência: ela já era “assim” desde pequena. É metáfora, não prova, e lê o passado pelo final.',cons:['metáfora','argumento circular']},
  oblíqua:{cap:'XXXII',nome:'A palavra emprestada',cita:'“Eu não sabia o que era oblíqua, mas dissimulada sabia, e queria ver se se podiam chamar assim.” (José Dias falara de “cigana oblíqua e dissimulada”.)',
   dica:'Os adjetivos contra Capitu vêm de José Dias. Bentinho os adota antes de ter motivo.',cons:['preconceito','influência de terceiros']},
  ressaca:{cap:'XXXII',nome:'Olhos de ressaca',cita:'“[...] uma força que arrastava para dentro, como a vaga que se retira da praia, nos dias de ressaca.”',
   dica:'A imagem mais famosa do livro é uma comparação poética, filtrada por quem está apaixonado (e, depois, enciumado).',cons:['comparação','metáfora']},
  juro:{cap:'XLVIII',nome:'O juramento do poço',cita:'“Juro, Capitu, juro por Deus Nosso Senhor que só me casarei com você.”',
   dica:'Na juventude, Bentinho jura fidelidade a Capitu. A promessa dele também entra no processo.',cons:['promessa','ironia']},
  dissim:{cap:'LXV',nome:'A dissimulação dos dois',cita:'“Era isto mesmo; devíamos dissimular para matar qualquer suspeita [...].”',
   dica:'Dissimular, aqui, foi plano de AMBOS (Bentinho e Capitu) para esconder o namoro. Não foi “vício” só dela.',cons:['dissimulação','ironia']},
  imitacoes:{cap:'CXII',nome:'As imitações de Ezequiel',cita:'“[...] imita prima Justina, imita José Dias; já lhe achei até um jeito dos pés de Escobar [...].”',
   dica:'O menino imita todo mundo, até quem não é pai dele. Gesto parecido não é prova de paternidade.',cons:['indício x prova','inferência']},
  catastrofe:{cap:'CXXI',nome:'A catástrofe',cita:'“Escobar meteu-se a nadar, como usava fazer, arriscou-se um pouco mais fora que de costume [...].”',
   dica:'Fato do livro: Escobar morre afogado no mar. É o que acontece, sem interpretação de ninguém.',cons:['fato narrado']},
  enterro:{cap:'CXXIII',nome:'O olhar no enterro',cita:'“Capitu olhou alguns instantes para o cadáver tão fixa, tão apaixonadamente fixa [...] grandes e abertos, como a vaga do mar lá fora, como se quisesse tragar também o nadador da manhã.”',
   dica:'Atenção ao “como se quisesse”: o narrador não afirma, ele supõe. A acusação nasce de uma comparação hipotética.',cons:['comparação hipotética','suposição']},
  foto:{cap:'CXXXIX',nome:'A fotografia de Escobar',cita:'“Capitu e eu, involuntariamente, olhamos para a fotografia de Escobar, e depois um para o outro. [...] havia por força alguma fotografia de Escobar pequeno que seria o nosso pequeno Ezequiel.”',
   dica:'“Havia por força”: ele não tem a foto do Escobar criança; ele deduz que existe e que seria igual ao menino.',cons:['dedução','inferência']},
  otelo:{cap:'CXXXV',nome:'O lenço de Otelo',cita:'“[...] um lenço bastou a acender os ciúmes de Otelo e compor a mais sublime tragédia deste mundo.”',
   dica:'Bentinho se compara a Otelo, que mata a esposa por causa de um lenço, sem prova nenhuma. O próprio narrador mostra que ciúme não precisa de prova.',cons:['intertextualidade','ciúme']},
  cafe:{cap:'CXXXVI–CXXXVII',nome:'A xícara de café',cita:'“O meu plano foi esperar o café, dissolver nele a droga e ingeri-la. [...] Cheguei a pegar na xícara, mas o pequeno beijava-me a mão, como de costume [...].”',
   dica:'Bentinho planeja envenenar o próprio café. O homem que conta a história agiu movido por uma dor descontrolada.',cons:['ciúme','estado emocional do narrador']}
 },

 /* ---------- CENAS (investigação) ---------- */
 CENAS:[
  {id:'engenho',nome:'Engenho Novo, 1899',sub:'O escritório de Dom Casmurro',cap:'Caps. I, II, CXLV, CXLVIII',W:2100,tema:'escritorio',escuro:true,
   intro:'Uma casa no Engenho Novo, réplica da de Matacavalos. Quem conta a história está aqui, sozinho, de noite. Segure C para acender a lamparina: as provas só brilham perto dela.',
   ev:[{id:'defin',x:380},{id:'lacuna',x:900},{id:'retorno',x:1400},{id:'casca',x:1860}],
   plats:[{x:240,y:395,w:130},{x:620,y:350,w:140},{x:1060,y:395,w:130},{x:1250,y:330,w:130},{x:1640,y:380,w:140}],
   haz:{t:'ghost',n:5}},
  {id:'matacavalos',nome:'Rua de Matacavalos',sub:'O quintal de Capitu e de Bentinho',cap:'Caps. XXXII, XLVIII, LXV',W:2300,tema:'quintal',
   intro:'Quintal vizinho, muro baixo, mangueira. José Dias anda de olho em tudo: se ele vir você, volta ao começo. Segure ↓ ou S junto das moitas para se esconder.',
   ev:[{id:'oblíqua',x:520},{id:'ressaca',x:980},{id:'juro',x:1480},{id:'dissim',x:2000}],
   plats:[{x:300,y:390,w:110},{x:740,y:380,w:120},{x:1230,y:385,w:110},{x:1700,y:375,w:130}],
   haz:{t:'patrol',moitas:[420,860,1340,1860]}},
  {id:'flamengo',nome:'Casa do casal',sub:'A sala com a fotografia',cap:'Caps. CXII, CXXXV, CXXXVI, CXXXIX',W:2300,tema:'sala',
   intro:'A sala do casal, tantos anos depois. Um criado cruza a sala com a bandeja de café: pule por cima dele. Cada prova aqui vale ouro no interrogatório.',
   ev:[{id:'imitacoes',x:480},{id:'foto',x:1050},{id:'otelo',x:1560},{id:'cafe',x:2040}],
   plats:[{x:300,y:395,w:120},{x:740,y:350,w:130},{x:1300,y:380,w:120},{x:1790,y:345,w:140}],
   haz:{t:'walker',n:2}},
  {id:'praia',nome:'A praia do Flamengo',sub:'O mar da ressaca',cap:'Caps. CXXI, CXXIII',W:2500,tema:'praia',
   intro:'Ressaca. As ondas avançam em série: veja a espuma subir e suba nas canoas e nas pedras. Do outro lado do mar, uma prova espera.',
   ev:[{id:'catastrofe',x:1050},{id:'enterro',x:2200}],
   plats:[{x:320,y:395,w:120},{x:620,y:350,w:120},{x:940,y:380,w:120},{x:1380,y:345,w:130},{x:1700,y:385,w:120},{x:2000,y:350,w:130}],
   haz:{t:'wave',gap:3.4}}
 ],

 /* ---------- TRIBUNAL (interrogatório) ---------- */
 RODADAS:[
  {tit:'Primeiro depoimento: a memória',tema:'Narrador-personagem e memória',
   abre:[['juiz','Tribunal da Leitura, em sessão. O réu é o narrador. Sr. Bentinho, o senhor acusa sua esposa. Conte o que viu.'],['bent','Senhores, vou ser breve: lembro de tudo.']],
   ts:[
    {t:'Escrevi este livro para atar as duas pontas da vida e restaurar, na velhice, a adolescência.',p:['Era o meu fim evidente. Quis rever Matacavalos, a Capitu menina, o seminário, tudo.']},
    {t:'Eu me lembro de tudo o que se passou, senhores, sem nenhuma falha. Contei exatamente como foi.',p:['Exatamente, senhores. Cada cena, cada palavra.','Nem uma lacuna, nem uma só, sou homem de memória firme!'],c:'lacuna'},
    {t:'E o que não consigo lembrar eu completo com a razão: o resultado é o mesmo.',p:['A razão completa o que falta, e pronto. Pode ser que não tenha sido assim, mas é como deve ter sido.']}],
   hint:'Em que capítulo Bentinho fala de quem ele é hoje? Procure uma confissão sobre a própria memória.',
   exp:'Bentinho disse, no cap. II: “falto eu mesmo, e esta lacuna é tudo.” Quem conta de memória, tanto tempo depois, reconstrói o passado. Isso é o que torna o narrador-personagem suspeito: ele é testemunha, acusador e juiz ao mesmo tempo.',lic:'Narrador-personagem não é neutro: conta o passado como lembra, e lembra como lhe convém.'},
  {tit:'Segundo depoimento: a dissimulação',tema:'Preconceito e ironia',
   abre:[['juiz','Prossiga, sr. Bentinho. Por que o senhor suspeitava de sua esposa?'],['bent','Porque Capitu, desde menina, era dissimulada. Eu sempre soube.']],
   ts:[
    {t:'Capitu era “oblíqua e dissimulada” desde menina. Eu mesmo vi isso, antes de qualquer pessoa.',p:['Vi com os meus olhos, sem ajuda de ninguém.','Bem... havia uma pessoa que costumava falar dela, em casa...'],c:'oblíqua'},
    {t:'Os olhos de Capitu me arrastavam como a ressaca do mar; eu sentia o perigo.',p:['Um perigo doce. Mas perigo.']},
    {t:'Dissimular era o vício dela: eu, pelo contrário, sempre fui franco e claro.',p:['Franco, senhores, como uma folha de papel.','Se eu escondi alguma coisa foi por delicadeza.'],c:'dissim'}],
   hint:'Duas falas esbarram em outros capítulos: uma sobre a origem das palavras “oblíqua e dissimulada”; outra sobre quem escondia o namoro.',
   exp:'Primeiro, “oblíqua e dissimulada” são palavras de José Dias que Bentinho adota (cap. XXXII). Depois, no cap. LXV os dois decidem dissimular para matar qualquer suspeita: dissimular foi plano do casal. O livro trata Capitu como culpada pelo que fez o próprio narrador.',lic:'Ironia: o narrador condena em Capitu o que ele mesmo pratica.'},
  {tit:'Terceiro depoimento: o olhar',tema:'Comparação hipotética',
   abre:[['juiz','Vamos ao dia do enterro de Escobar, seu amigo.'],['bent','Foi ali, ao pé do caixão, que Capitu se denunciou.']],
   ts:[
    {t:'Escobar morreu afogado, num dia de mar bravo. Isso todos viram, e é fato.',p:['É fato, senhores. A catástrofe é fato.']},
    {t:'Capitu olhou o cadáver tão fixa, tão apaixonadamente, que os olhos dela queriam engolir o morto: foi uma confissão.',p:['Eu vi com estes olhos que a terra há de comer.','Quem olha assim, senhores, ama.','Querem uma prova melhor que um olhar?'],c:'enterro'},
    {t:'A viúva chorou alto; Capitu quase não chorou. O que mais é preciso?',p:['O choro dela foi calado. Calado, notem bem.']}],
   hint:'Leia com atenção o verbo do trecho. “Como se quisesse” afirma ou supõe?',
   exp:'O próprio narrador escreve “como se quisesse tragar também o nadador da manhã” (cap. CXXIII). É uma comparação hipotética: ele não vê o desejo, imagina. A “confissão” é uma interpretação de quem já estava com ciúme.',lic:'“Como se” marca suposição. Quem interpreta um olhar não prova um fato.'},
  {tit:'Quarto depoimento: as imitações',tema:'Indício x prova',
   abre:[['juiz','Falemos de Ezequiel, o filho do casal.'],['bent','Aquele menino é a cara de Escobar. A cara, senhores.']],
   ts:[
    {t:'Ezequiel tem os olhos de Capitu, isso ninguém nega.',p:['Os olhos dela. Sempre eles.']},
    {t:'Os gestos de Ezequiel eram os de Escobar: o andar, a mão, o jeito. Ninguém mais tinha esses gestos.',p:['Ninguém mais! Era o Escobar vivo, repetido no meu filho.','Um menino não inventa um gesto desses do nada.'],c:'imitacoes'},
    {t:'A semelhança é a prova que me faltava.',p:['Eu hesitei por anos. Depois vi, e não duvidei mais.']}],
   hint:'No capítulo das “imitações”, de quem mais Ezequiel copia o jeito?',
   exp:'No cap. CXII o narrador conta que Ezequiel “imita prima Justina, imita José Dias”: o menino imita quase todo mundo. Gesto parecido é um indício, não uma prova de paternidade.',lic:'Indício não é prova: semelhança pode ter muitas explicações.'},
  {tit:'Quinto depoimento: a fotografia',tema:'Inferência e dedução',
   abre:[['juiz','O senhor fala de uma fotografia.'],['bent','Na parede da sala. O retrato do Escobar. Aquele retrato falou.']],
   ts:[
    {t:'Capitu e eu olhamos juntos o retrato de Escobar e depois um para o outro. Ela entendeu tudo.',p:['O olhar dela dizia que sim, eu li nos olhos dela.']},
    {t:'E eu tenho em mãos a fotografia do Escobar quando menino, idêntica ao nosso Ezequiel.',p:['Idêntica. Eu a vi, não sonho.','Se não a tenho aqui, é porque a guardei muito bem.'],c:'foto'},
    {t:'Se o menino se parece com o amigo, o amigo é o pai. A lógica é simples.',p:['A lógica não erra, senhores.']}],
   hint:'Que expressão mostra que Bentinho não tem a foto de Escobar criança, só imagina que ela existe?',
   exp:'No cap. CXXXIX ele escreve que “havia por força alguma fotografia de Escobar pequeno que seria o nosso pequeno Ezequiel”. “Havia por força” é dedução, não prova: ele nunca viu essa foto.',lic:'Dedução apresentada como fato é um truque comum de narrador interessado.'},
  {tit:'Depoimento final: o lenço',tema:'Intertextualidade e ciúme',
   abre:[['juiz','Última rodada. Sr. Bentinho, o senhor estava certo de tudo?'],['bent','Certeza, senhores. A mais fria e calma certeza.']],
   ts:[
    {t:'Meu ciúme nunca precisou de prova: no teatro vi Otelo e entendi a minha casa.',p:['Otelo me mostrou que eu não estava só.'],c:'otelo'},
    {t:'Sei que Otelo se enganou, mas o meu caso é diferente: o meu caso é real.',p:['O meu caso é diferente. Sempre é.']},
    {t:'Agi sempre com frieza e método; nunca perdi o controle, nem pensei em fazer mal a mim ou a ninguém.',p:['Frieza, método, calma.','Perder o controle? Eu?'],c:'cafe'}],
   hint:'Duas falas contrariam capítulos próximos entre si: a leitura de Otelo (cap. CXXXV) e o plano do café (caps. CXXXVI–CXXXVII).',
   exp:'No cap. CXXXV o narrador reconhece que “um lenço bastou a acender os ciúmes de Otelo”: ciúme dispensa prova. E nos caps. CXXXVI–CXXXVII ele planeja se envenenar com o café. O acusador estava longe da “frieza”: era um homem tomado pelo ciúme.',lic:'Intertextualidade: Machado usa Otelo para mostrar o que o narrador esconde.'}
 ],

 /* ---------- VEREDITO ---------- */
 VEREDITOS:[
  {k:'culpada',tit:'Culpada: a traição está provada',voto:'Para condenar, o júri precisaria de uma prova que não dependesse da voz de Bentinho. Releia as provas do seu caderno: o olhar (“como se quisesse”), a semelhança (“havia por força”), o retorno (“era o próprio Escobar”). Todas passam pelo narrador. Mantém o voto ou reconsidera?',pts:250,
   leitura:'É a leitura tradicional de muitos leitores: o próprio Bentinho quer que você condene. Mas o livro não traz nenhuma prova que escape à voz dele.'},
  {k:'inocente',tit:'Inocente: está provado que não traiu',voto:'Para absolver por prova, o livro precisaria trazer a voz de Capitu, e ela nunca é ouvida direto. O que existe é a fragilidade da acusação, e não uma prova de inocência. Mantém o voto ou reconsidera?',pts:250,
   leitura:'É a leitura de críticos que defendem Capitu. Mas o livro não prova que ela é inocente: ele só nos impede de confiar na acusação.'},
  {k:'duvida',tit:'Dúvida razoável: o processo não permite condenar',voto:'',pts:500,
   leitura:'É o veredito que mais se sustenta no texto: o livro fabrica a dúvida de propósito. A pergunta “traiu ou não?” fica sem resposta porque quem acusa é parte interessada.'}
 ],
 /* provas que sustentam a “dúvida razoável” */
 APOIAM:['lacuna','oblíqua','ressaca','dissim','imitacoes','enterro','foto','otelo','cafe','casca'],
 NAO_APOIAM:{defin:'Mostra quem é o narrador, mas não pesa sobre a acusação.',juro:'É o juramento da juventude; não diz nada sobre a suspeita.',catastrofe:'É fato (Escobar morreu afogado): não interpreta nada contra ou a favor de Capitu.',retorno:'É a frase mais forte da ACUSAÇÃO, e a percepção é do narrador. Pode ser rebatida, mas não sustenta a dúvida por si.'},
 REPLICA:{q:'A acusação lê o cap. CXLV: “Era o próprio, o exato, o verdadeiro Escobar.” Como o júri responde?',
  o:['Está provado: se é a cara de Escobar, o pai é Escobar.','É a percepção do narrador anos depois, já convencido. E no cap. CXII a mesma voz diz que o menino imita até prima Justina e José Dias.','Machado mente: Ezequiel nem existe no livro.'],k:1,
  e:'A resposta correta separa fato de percepção: a semelhança é vista pelo narrador, que já acusava; e o menino imita muita gente. Um indício não vira prova só por ser repetido com convicção.'},

 /* ---------- QUIZ RELÂMPAGO ---------- */
 QUIZ:[
  {q:'Quem conta a história de Dom Casmurro, e por que isso importa para o julgamento?',o:['Um narrador onisciente, neutro e imparcial.','Bentinho, narrador-personagem em 1ª pessoa, parte interessada no caso.','Capitu, que escreve a própria defesa.','O leitor, que reconstrói tudo a partir de cartas.'],k:1,e:'Bentinho narra em 1ª pessoa e é o acusador. Por isso o leitor precisa desconfiar do ponto de vista único.'},
  {q:'Em “como se quisesse tragar também o nadador da manhã”, a expressão “como se” indica…',o:['Uma certeza do narrador.','Uma comparação hipotética: ele supõe, não afirma.','Uma citação de outro personagem.','Uma ordem dada a Capitu.'],k:1,e:'“Como se” introduz suposição. O narrador interpreta o olhar, mas não prova o que Capitu sentia.'},
  {q:'Qual é o efeito da referência a Otelo no cap. CXXXV?',o:['Mostra que Capitu era culpada como Desdêmona.','Sugere que o ciúme dispensa provas: um lenço bastou a Otelo.','Prova que Bentinho gostava de teatro.','Serve só como cena de humor.'],k:1,e:'A intertextualidade com Otelo revela que o ciúme de Bentinho pode nascer de quase nada, como o de Otelo.'},
  {q:'Quando Bentinho diz “falto eu mesmo, e esta lacuna é tudo” (cap. II), o que isso revela?',o:['Que ele esqueceu como se escreve.','Que a memória dele é reconstruída e pode falhar: um narrador não confiável.','Que ele quer se vingar de Escobar.','Que Capitu escreveu parte do livro.'],k:1,e:'É uma confissão de que o passado contado é reconstruído. Isso enfraquece qualquer certeza.'},
  {q:'Depois de percorrer todo o processo, que veredito um leitor atento pode sustentar?',o:['Culpada, porque Bentinho tem certeza.','Inocente, porque Capitu fala no fim.','Dúvida razoável: as acusações vêm só da voz de um narrador parcial e baseiam-se em indícios.','Nenhum: o livro não pode ser lido.'],k:2,e:'As provas contra Capitu passam sempre pela voz de Bentinho (suposição, dedução, imitação). O texto sustenta a dúvida, e a ambiguidade é de propósito.'}
 ]
};
