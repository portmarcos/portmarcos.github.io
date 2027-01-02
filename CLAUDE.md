# Portal ENEM — portmarcos.github.io

## Laboratório de Senhas e Hash + risco descoberto no pipeline Next.js (31/ago/2026)
Pedido do professor: uma atividade em `informatica/` onde o aluno "verifica ao
vivo" como funcionam senha e hash — inspirado numa explicação que ele viu no
próprio chat do Claude. Criado `informatica/seguranca/laboratorio-senhas.html`
(vanilla HTML/CSS/JS, sem framework, mesmo padrão visual do
`seguranca/apostila.html`): 5 mini-laboratórios interativos com Web Crypto
API (`crypto.subtle.digest`, 100% client-side, nada é enviado à rede) — hash
ao vivo (SHA-1/256/512), efeito avalanche (diff caractere a caractere),
salt (histórico de hashes com salt aleatório via `crypto.getRandomValues`
vs. hash sem salt), força de senha (entropia estimada + tempo de força
bruta em 2 cenários, com aritmética em log10 pra não estourar `Number` em
senhas longas — testado com senha de 65 caracteres sem erro), e ataque de
dicionário (lista de ~40 senhas comuns, hash de cada uma pré-calculado no
load da página, comparação simples). Fecha com quiz de 7 questões
pedagógicas (não precisa de fonte externa, mesmo critério do quiz de
gramática) enviado ao Google Sheets via `config-sheets.js` — mas o quiz
nunca envia o conteúdo de nenhuma senha digitada nos laboratórios, só a
pontuação. Validado com Playwright headless (Chromium já vem instalado no
ambiente remoto, ver `/opt/pw-browsers`; o pacote `playwright` do node
global funciona apontando `executablePath` pra lá — não precisa
`npx playwright install`) antes do commit: hash de tamanho correto,
diff de avalanche ~92%, senha longa formatando "10^N anos" sem crash,
detecção correta de "123456" vs. senha aleatória forte, quiz 7/7.

**Descoberta importante — NÃO rodar `next build` neste repo achando que é
seguro** (quase fiz isso pra adicionar um card em `informatica/index.html`):
`website/pages/*.jsx` (fonte Next.js) está **stale e divergente** do HTML
estático já publicado em vários pontos — `portugues/index.html` publicado
é uma página totalmente bespoke (CSS/HTML próprio) que não tem NADA a ver
com `website/pages/portugues/index.jsx` (que ainda usa o componente
genérico `Layout`/`ContentCard`); rodar `next build` e copiar o `out/`
por cima teria **destruído** a página de português de verdade. Além disso
o logo (`pm-logo` dourado "MC" vs. um ícone novo tipo livro no jsx), o
link de nav "Literatura" (existe no HTML publicado, não existe no
`Layout.jsx`) e outros detalhes também divergem — o jsx não reflete mais
o que está no ar em `index.html`/`informatica/index.html`/`jogos/index.html`
há tempo. `next build` gera um `buildId` novo aleatório a cada build (não
há `generateBuildId` fixo no `next.config.js`) e os hashes de TODOS os
chunks de página mudam mesmo em páginas não tocadas (webpack não é
determinístico aqui) — ou seja, não dá pra fazer build parcial: seria
tudo ou nada, e "tudo" já provou ser destrutivo. **Conclusão: pra
adicionar/editar qualquer coisa em `index.html`, `informatica/index.html`,
`jogos/index.html` ou `portugues/index.html`, edite o HTML estático já
publicado diretamente** (o mesmo padrão que o `enem.html` já exige) — não
tente reconciliar via rebuild do Next a menos que o professor peça
explicitamente pra sincronizar o site inteiro com o código-fonte React (o
que exigiria antes auditar todas as divergências, não só a de português).

**Essas 4 páginas (`index.html`, `informatica/index.html`, `jogos/index.html`,
`portugues/index.html`, e também `404.html`) rodam React com hidratação no
cliente** (o `_next/static/chunks/pages/<page>-<hash>.js` correspondente),
não são HTML estático "morto" como `enem.html`/apostilas — isso importa
demais: **editar só o HTML estático publicado NÃO basta** quando a edição
muda a ESTRUTURA (adiciona/remove elemento, muda tipo de tag) em vez de só
texto. Comprovado ao vivo com Playwright: adicionei um 8º card em
`informatica/index.html` (pra "Laboratório — Senhas e Hash") editando só o
HTML — o React hidratava, via que o array de dados embutido no chunk JS só
tinha 7 itens, e **removia o 8º card da tela ~1 segundo depois do load**
(reconciliação por índice do array). A correção certa foi editar TAMBÉM o
array de dados minificado dentro do próprio chunk
`_next/static/chunks/pages/informatica-d92fb8933c67ed4e.js` (mesmo arquivo,
mesmo hash no nome — só o conteúdo interno, sem rebuild) pra incluir o 8º
item — aí o React já nasce sabendo dos 8 e não remove nada. De quebra,
descobri que esse mesmo chunk já estava com o card de "Apostila —
Segurança da Informação" **dessincronizado havia tempo**: o HTML estático
mostrava o card real (com link), mas o chunk JS ainda tinha um placeholder
antigo "Segurança e Malware" / "Em produção" — ou seja, o site já rodava
com ~14 erros de hidratação no console mesmo antes da minha mudança
(bug pré-existente, não introduzido por mim). Aproveitei a mesma edição
pra corrigir esse item também, já que ia mexer no arquivo de qualquer
forma. **Padrão pra qualquer edição futura de card/dado nessas 4 páginas
Next**: sempre editar os DOIS lugares em uníssono — o HTML estático
(`<a class="spotlight"...>`, copiando a estrutura de um card existente) E
o array de itens dentro do chunk JS da página correspondente (localizar
com `grep -o` pelo título de um card vizinho) — e testar com Playwright
headless (título dos cards antes/depois de ~1s de espera, pra pegar
qualquer remoção pós-hidratação) antes de considerar pronto. Também
reparei que o campo `badge` no array (ex.: `badge:"apostila"`) faz o
componente renderizar uma pílula de texto visível — um commit anterior
("Remove os badges de categoria...") tirou isso do HTML estático das
outras 7 entradas, mas se eu tivesse deixado o campo `badge` nos itens
novos, ele teria reaparecido nesses 2 cards (só neles, por serem os únicos
recém-montados via client-render puro) — removido o campo `badge` dos
itens novos pra manter visual consistente com o resto da grade.

Adicionados 2 links pro laboratório dentro de `informatica/seguranca/apostila.html`
(um botão CTA ao lado de "Ir para as Questões", e um link de texto na
caixa "Prática de Laboratório" no fim) — esses são edições simples de HTML
estático puro, sem risco de hidratação (apostila.html não é uma página Next).

## Guia de Gramática (16/ago/2026)
`portugues/gramatica.html` — 20 tópicos em 5 níveis (Fundamentos, Morfologia,
Sintaxe, Norma-padrão em ação, Semântica & estilo), cada um com explicação em
seções, exemplos comentados, quiz, jogo e progresso salvo em `localStorage`.
Estrutura de dados: `const TOPICOS = [...]` numa única linha minificada de
JSON (gerada por `json.dumps(..., ensure_ascii=False)`), seguida de
`const NIVEIS = [...]`. Cada tópico tem `secoes` (título + parágrafos e/ou
lista, opcionalmente uma `tabela`), `exemplos`, `quiz` (4 alternativas, não 5
como no banco ENEM), `jogo` (classifique/julgue/complete), `mnem`, `sabia` e,
desde essa sessão, `mapa` (mapa mental).

**Nunca editar essa linha `const TOPICOS = [...]` manualmente no editor** —
ela é grande demais e qualquer aspas/vírgula fora do lugar quebra a página
inteira sem erro visível no HTML. Para alterar dado de tópico (novo mapa,
tabela, questão), sempre passar por um script Python: ler o arquivo com
`encoding="utf-8", newline=""` (o arquivo é CRLF; abrir sem `newline=""`
faz o Python normalizar pra LF e gera um diff gigante trocando toda quebra
de linha), extrair o bloco com regex `r"const TOPICOS = (\[.*?\]);\r?\n"`,
`json.loads`, editar o dict Python, `json.dumps(data, ensure_ascii=False)` e
reescrever só esse trecho — nunca reescrever o arquivo inteiro à mão. Depois
de qualquer merge, validar com `json.loads` de novo antes de considerar
pronto (um JSON inválido quebra a página inteira, ela "trava" — não dá erro
parcial, o script inteiro para de rodar).

**Aba "Mapa mental" nova** (6ª aba, depois de Jogo): renderizada por
`renderMapa(t)` em HTML/CSS puro (`.mapa-central` + `.mapa-grid` de
`.mapa-ramo`), não em SVG com coordenadas calculadas — decisão deliberada
pra evitar overlap de texto em 20 conteúdos de tamanho variável (SVG com
texto posicionado à mão não escala bem pra conteúdo dinâmico; grid CSS
`auto-fit` sempre encaixa, em qualquer largura de tela, sem cálculo).
Campo `mapa: {centro, ramos:[{t, itens:[...]}]}` obrigatório em todo
tópico — o código tem fallback (`renderMapa` retorna aviso em vez de
quebrar) mas a ausência nunca deveria acontecer nos 20 tópicos atuais.

**Tabelas-resumo** (`s.tabela` dentro de uma entrada de `secoes`, campo
`{cab:[...], linhas:[[...]], legenda?}`) renderizadas como
`<table class="tabela-gram">` dentro de `.tabela-wrap` (scroll horizontal
próprio via `overflow-x:auto`, nunca deixa a página inteira rolar de lado
no celular). Adicionadas em 15 dos 20 tópicos onde um paradigma/lista
tabular ajuda mais que prosa (pronomes pessoais, conjugação regular,
regência verbal, crase, colocação pronominal, figuras de linguagem etc.) —
`fonologia`, `nomes`, `complementos`, `oracao` e `funcoes` ficaram sem
tabela por não terem um paradigma tabular natural.

Quiz expandido de 3 para 7 questões por tópico (pontuação já tinha 8 e não
foi mexida) — 76 questões novas escritas por 5 agentes em paralelo (um por
nível), cada um seguindo o padrão de qualidade já estabelecido no quiz de
`fonologia` (4 alternativas, todo distrator com erro de raciocínio real
explicado em `expl`, não pegadinha gratuita). Diferente do banco ENEM, essas
são questões pedagógicas originais (não extraídas de prova real), então não
se aplica a regra de "confirmar gabarito em fonte externa" — a rigor aqui é
gramatical (norma culta / NGB), verificado por leitura própria antes do
merge. Os agentes devolveram os campos `enun`/`expl` com `<b>`/`<i>` como
entidades HTML escapadas (`&lt;b&gt;`) em vez de tags literais — o script de
merge usa `html.unescape()` recursivo em todo string antes de injetar no
JSON, senão as tags apareciam como texto cru na tela em vez de renderizar.

**"Imagens"**: não há fotos/assets externos nessa página — o pedido de
"exemplos com imagens" foi atendido com diagramas HTML/CSS (mapa mental,
tabelas), não arquivos de imagem, por ser mais robusto (nunca quebra link,
sempre no tema claro/escuro) e mais útil pra gramática do que foto
decorativa. Se um pedido futuro for por ilustração de fato (ex.: charge,
foto de placa com erro de português), aplicar o mesmo fluxo do banco ENEM:
pedir o arquivo ao usuário, salvar em `assets/img/questoes/`, nunca base64
inline.

### Sessão de 17/ago/2026: prova, teoria completa, questões reais
Pedido do professor: "mais completo", questões reais de vestibular/ENEM
(não só pedagógicas), textos reais nas explicações, e uma função de
criar prova — tudo isso sem "travar" (esclarecido que era o **app**
Claude Code travando em sessão anterior, não a página — daí o cuidado
de trabalhar em lotes pequenos, commitando e dando push a cada lote
concluído, em vez de uma única operação gigante no fim).

**Gerador de provas** (`#prova-over` config + `#prova-view` folha):
reaproveita quase 1:1 o padrão já usado no Gerador de Provas do
`enem.html` (`ger-tema-card`, `prova-folha`, truque
`body:has(#prova-view.on) > *:not(#prova-view){display:none!important}`
pra isolar a folha na impressão), só adaptado pro tema escuro do site
e pra estrutura de `TOPICOS` (em vez de `BANCO`). A folha impressa
sempre usa papel branco (`#fff`) independente do tema do site — herdado
de propósito do enem.html, não é bug.

**Teoria "completíssima"**: 3 seções novas por tópico (60 seções no
total, 92→162), escritas por 5 agentes em paralelo por nível, cada um
com instrução explícita de ler `secoes`/`tabela`/`mapa`/`quiz`
existentes antes de escrever, pra não repetir conteúdo. Se um tópico já
termina com uma seção `tabela` (quadro-resumo), o merge insere as
seções novas ANTES dela, não depois — a tabela continua sendo o
fechamento do tópico. Script de merge: `merge_theory.py` no scratchpad
da sessão (não ficou no repo, só o resultado).

**Questões reais de vestibular/ENEM** (campo novo `fonte`, e `texto`
quando há texto-base — mesmo padrão dos campos que o Gerador de Provas
já esperava, então não precisou mexer no `renderProva`; só precisou
adicionar renderização de `q.fonte`/`q.texto` no quiz do próprio tópico
e no simulado-relâmpago, que antes só mostravam `enun`/`alts`/`expl`).
36 questões novas, 5 agentes em paralelo por nível com acesso a
WebSearch/WebFetch, cada um instruído a **devolver zero questões pra um
tópico em vez de arriscar gabarito não confirmado em pelo menos 2 fontes
independentes** — path já testado no `interpretacao-concursos.html` e
reaplicado aqui. Na primeira tentativa os 5 agentes de pesquisa
falharam por limite de sessão da conta (resetava 18h20 BRT); relançados
depois do reset, sem alterar o prompt.

**Uma questão foi descartada por mim mesmo, não pelo agente**: o agente
do nível 4 (`colocacao`) devolveu uma questão citando "Banco do Brasil"
como fonte, mas confessou no próprio resumo que **reconstruiu as
alternativas** porque não achou o gabarito original — isso não é uma
questão real verificada, é uma questão inventada com fonte real colada
em cima. Removida antes do merge. Regra pra próximas rodadas: sempre
ler o resumo em prosa do agente (fora do bloco JSON) antes de confiar
cegamente no JSON — é lá que esse tipo de confissão aparece.

**Textos-base reais reproduzidos** (poema completo "Anatomia" de
Ademir Assunção/A. Caetano no ENEM PPL 2021, trecho de Vinicius de
Moraes na FUVEST 2012, trecho de Machado de Assis na FUVEST, diálogo de
Drummond em "Contos de Aprendiz" no ENEM 2014, Lira XIV de Tomás
Antônio Gonzaga na UFMG): mesmo padrão já usado nos temas de
Literatura do `enem.html` (reproduzir o texto de apoio necessário pra
resolver a questão real de vestibular é prática padrão de site de
preparatório, não viola nada) — não reproduzir letra de música em
nenhuma hipótese continua valendo (um agente encontrou uma candidata
forte baseada em "O Meu Guri" e descartou sozinho, corretamente, sem
eu precisar intervir).

**Questão ENEM 2009 sinalizada**: a prova de 2009 vazou antes da
aplicação oficial e foi cancelada/reaplicada em dezembro daquele ano —
a questão sobre coesão referencial (cavalo de Troia) usada aqui circula
amplamente em material de estudo com gabarito consistente entre fontes,
mas não tem publicação oficial do INEP pra essa versão específica. Isso
está documentado no próprio campo `fonte` dessa questão no `BANCO`, à
vista do professor — não escondido.

Contagem final dessa sessão: 20 mapas mentais, 15 tabelas-resumo,
162 seções teóricas (era 92), 177 questões de quiz (era 60: 65 depois do
lote de mapas/tabelas, 141 depois do lote de expansão pedagógica, 177
depois das 36 questões reais) — todas com badge `[fonte]` visível
diferenciando-as das pedagógicas.

### Sessão de 22/ago/2026: reforço leve de questões reais nos 18 tópicos fracos
Pedido: retomar um pedido de sessão anterior ("mais completo, nível top")
que tinha ficado pela metade porque a janela de contexto daquela sessão
encheu. Ao investigar, a maior parte do pedido original já tinha sido
entregue (mapas, tabelas, teoria, jogo, gerador de provas); o único gap
real era o desbalanceamento de questões reais — só `fonologia` (16) e
`acentuacao` (18) tinham lote grande, os outros 18 tópicos tinham 0 a 3
cada, com `colocacao` e `pontuacao` zerados. Escopo acordado com o
professor via `AskUserQuestion` (ele estava de olho no gasto de tokens,
queria guardar orçamento pra apostila/prova da semana): "reforço leve" de
2-3 questões reais por tópico fraco, e manter os diagramas HTML/CSS em vez
de pedir fotos reais.

**5 agentes em paralelo, um por lote de ~4 tópicos** (A: ortografia→
pronomes, B: verbo→complementos, C: coordenação→regência, D: colocação→
semântica, E: figuras→coesão), cada um com WebSearch/WebFetch, mesma regra
de ouro de sempre (gabarito confirmado em ≥2 fontes independentes, zero
questões pro tópico em vez de arriscar, nunca letra de música). **Os 5
caíram juntos por limite de sessão da conta na primeira tentativa** — só o
lote A tinha escrito algo em disco antes de cair (salvou por acaso, não
por instrução). Relançados os 4 que ficaram vazios (B, C, D, E) com uma
instrução nova explícita: escrever/atualizar o arquivo de saída a cada
questão pronta, não só no final — dessa vez os 4 terminaram sem cair de
novo. **Lição pra próxima leva de agentes de pesquisa longos**: sempre
incluir essa instrução de salvar incrementalmente desde a primeira
tentativa, não só depois de já ter levado uma queda.

Mesclado e commitado **um lote por vez** (5 commits separados, não um
commit gigante no fim) assim que cada agente terminava, reaproveitando o
pipeline já documentado (`json.loads` do bloco `TOPICOS`, extend na lista
`quiz` do tópico, `html.unescape` recursivo nos campos de texto, `json.dumps`
de volta, revalidar com `json.loads`). Testado ao vivo num servidor
estático local (`python -m http.server`, já que `file://` no preview do
navegador não carrega o console corretamente) antes de cada commit —
0 erros de console, contagem de questões batendo com o esperado em todos
os 5 lotes.

**Contagem final: 259 questões de quiz (era 209), 118 reais (era 68)** —
todos os 20 tópicos com pelo menos 2 questões reais agora. 4 questões
candidatas descartadas pelos agentes por conflito de gabarito entre fontes
(2 de crase) ou fonte única não confiável — nenhuma forçada. Uma questão
de regência (FUVEST) pegou um caso em que uma busca sugeriu gabarito C mas
o agente reconheceu que violava a regra clássica de regência do verbo
"preferir" e confirmou E como correto numa segunda fonte — vale reforçar
esse tipo de checagem de sanidade gramatical em cima do resultado de busca,
não só contar fontes batendo.

## Portal SAEB — conteúdo e tema escuro (17/ago/2026)
Pedido do professor: deixar `saeb/` "Perfeito", com conteúdo mais rico E
"um design como o resto do site" — inicialmente interpretei isso como só
conteúdo (adicionei `<section class="dica-ouro painel">` e
`<section class="painel glossario">` em 8 descritores que estavam mais
fracos: D06, D07, D10, D13, D14, D19, D25/D26/D27/D28), sem mexer no
visual, por julgamento próprio de que o azul/dourado "oficial" combinava
com o clima de prova. **Julgamento errado** — o professor confirmou
explicitamente (`AskUserQuestion`) que queria o tema escuro (Cormorant
Garamond + Inter, paleta do Guia de Gramática/Banco de Questões) também,
não só mais conteúdo. Lição: quando o pedido original já mencionar
"design", não decidir sozinho que a página deve ficar diferente do resto
do site sem perguntar antes.

**Redesign técnico**: as 21 páginas de descritor + `d21-23-25-28.html`
compartilham um bloco `<style>` quase idêntico (só variam num pequeno
trecho final por página — algumas têm CSS extra tipo `.func-*`/`.tese-box`
de D07/D08/D13 etc., outras não têm o jogo de classificação
`.cat-btn.cat-*`). Por isso o find-and-replace do bloco inteiro (como fiz
no Guia de Gramática) não funcionou pra 20 dos 21 arquivos — só D01 bateu
exato. Solução: diff linha a linha entre o CSS antigo e o novo (só 41 das
157 linhas realmente mudam valor — a maioria das regras usa
`var(--azul)` etc. e herda o novo tema automaticamente só remapeando o
`:root`) e aplicar cada par (linha antiga → linha nova) como replace
independente em cada arquivo, tolerando 0 ocorrências (regra que não
existe naquele arquivo, ex.: `.cat-btn.cat-tema.ok` só existe em quem tem
o jogo de classificar). Nomes de variável CSS mantidos idênticos
(`--azul`, `--branco` etc.) — só os VALORES mudaram — de propósito, pra
não precisar caçar cada `var(--branco)` em 22 arquivos.

**Cor hardcoded fora do bloco `<style>`, dentro do próprio conteúdo**: as
questões (`const QRAW=[...]`) têm caixas de texto-suporte com
`style="background:#f7f9fc;border-left:4px solid #235a8c"` inline, coladas
questão por questão — eram cores do tema claro escritas direto no HTML da
questão, não numa classe CSS, então o replace do bloco `<style>` não
alcançava. Motivo de existir: essas caixas citam "TEXTO 1"/"TEXTO 2" ou
rótulos como "ANÚNCIO" dentro do enunciado, coloridas à mão questão a
questão. Resolvido com um dicionário de ~20 cores hex antigas → equivalente
escuro (aplicado como replace literal de string, sem tocar na estrutura
JSON/HTML ao redor — seguro porque cor hex é um token isolado). Validado
com `json.loads` do `QRAW` de cada arquivo depois do replace pra garantir
que nada quebrou.

**Bug de contraste que o remapeamento ingênuo teria causado**: `.badge`,
`.qnum` e `.btn.ouro` usam fundo `var(--ouro)` (âmbar) com texto
`var(--azul)` — no tema claro `--azul` era azul-marinho quase preto,
ótimo contraste sobre âmbar. Só trocar o VALOR de `--azul` pro azul vivo
`#3B82F6` do tema escuro teria deixado azul-vivo sobre âmbar (dois tons
médios, contraste ruim). Corrigido trocando o texto desses três pra
`var(--bg)` (quase preto) especificamente — mesmo ajuste replicado em
`saeb/index.html` pro `.badge-header` e `.btn-card.breve-btn`.

**Bug de input invisível**: `.gate-field input[type=text]` (nome do
aluno) e `.senha-box input[type=password]` nunca tinham `background`
explícito no CSS original — dependiam do branco padrão do navegador. Com
`color:var(--txt)` virando quase-branco no tema escuro, o texto digitado
ficava branco sobre fundo branco do input (invisível). Corrigido
adicionando `background:var(--branco)` explícito nos dois.

**`saeb/index.html`** tratado à parte (estrutura de dashboard bem
diferente dos descritores — grid de cards, legenda, tabela de matriz — não
o mesmo bloco `<style>` compartilhado): mesma técnica de remapear
`:root` (incluindo `--lilas`/`--lilas-c`, aparentemente não usadas em
lugar nenhum do arquivo, mas mantidas por precaução) e headings pra
Cormorant Garamond, mais o mesmo fix de contraste do badge/botão âmbar.
Como a "Matriz de Referência Completa" desse painel tem CSS de impressão
dedicado (`.aviso-print`, `page-break-before`) — é claramente pensada pra
ser impressa —, adicionado um bloco `@media print` extra forçando
`body`/`.matrix-ref`/tabela de volta pras cores do tema claro só na
impressão, senão o texto quase-branco do tema escuro ficaria ilegível em
papel branco (o navegador normalmente descarta `background` no print mas
mantém `color`). Os 21 descritores individuais NÃO receberam esse mesmo
reforço de impressão — eles não têm um fluxo de impressão dedicado
equivalente (diferente do Gerador de Provas do Guia de Gramática), então
ficou fora de escopo por ora.

## Banco de Questões de Português (17/ago/2026)
`portugues/banco-questoes.html` — novo, a pedido do professor inspirado no
site tudosaladeaula.com (só como referência de conceito/organização por
campo de atuação — nunca copiado; aviso de direitos autorais deles proíbe
reprodução, então o conteúdo aqui é 100% autoral ou de domínio público
verificado, com pipeline próprio). Reaproveita quase 1:1 a arquitetura do
Guia de Gramática (mesmo tema escuro, mesmo padrão `.over`/`.sheet`,
mesmo `ligarQuiz`, mesmo gerador de lista/prova com `body:has()`), só
trocando `TOPICOS` por `ATIVIDADES` e `NIVEIS` por `CAMPOS_INFO` (os 4
campos de atuação da BNCC: jornalístico-midiático, artístico-literário,
vida pública, estudo e pesquisa). Cada atividade = texto-base + 4-5
questões (schema com `alts` de 4, não 5 como no banco ENEM). Filtro duplo
por campo E por ano (6º-9º, array `ano` em cada atividade — uma atividade
pode servir a mais de um ano).

**25 atividades, 119 questões**, escritas por 4 agentes em paralelo (um
por campo), cada um seguindo o padrão de rigor do `saeb/D01.html` (texto
com fonte citada, gabarito com `expl` justificando cada alternativa).
Regra de direitos autorais seguida à risca: textos de domínio público só
com autor morto há mais de 70 anos, **verificados via WebFetch antes de
reproduzir** (um agente confirmou "Um Apólogo" de Machado de Assis, "Meus
Oito Anos" de Casimiro de Abreu e o soneto de Bilac direto em
machadodeassis.net/culturagenial antes de usá-los) — todo o resto é texto
original assinado como tal no campo `fonte` ("Texto original, elaborado
para fins didáticos"), incluindo cartas, biografias (só fatos genéricos
e amplamente conhecidos, sem data/número inventado), verbetes e
infográficos de ciências/geografia/história. Nenhuma letra de música em
nenhuma hipótese — um agente encontrou candidata forte e descartou sozinho.

**Gênero "Manifesto"/"Campanha" não existe como valor de `genero`** — não
tem ícone próprio em `GEN_ICONS`. Um agente sinalizou isso e usou
"Artigo de opinião" para os dois textos de opinião/manifesto que escreveu,
solução mantida. Se pedir mais desse tipo de texto no futuro, ou criar
ícone novo ou continuar usando esse mapeamento.

**2 dos 4 agentes de conteúdo falharam na primeira tentativa** (erro de
API / resposta truncada) — relançados com o mesmo prompt mais um aviso
final pra manter enunciados/explicações objetivos e evitar corte no meio
da resposta; os dois deram certo na segunda tentativa, sem alterar o
padrão de qualidade.

## Interpretação em Provas de Concurso (commit `2843986`)
`portugues/interpretacao-concursos.html` — quiz separado do banco ENEM, com
393 questões reais de português de provas de concurso público (pciconcursos.com.br
+ Cesgranrio, PDFs em `materiais/materiais-concursos-interpretacao/` e
`materiais/materiais-provas-cesgranrio-interpretacao/`, ambos **gitignorados**
— não republicar o PDF inteiro no repo público, só as questões extraídas como
texto são commitadas). **Estrutura atual (desde 15/ago/2026, ver
"Reestruturação: cargo → tema + dificuldade" mais abaixo): 3 temas por
ASSUNTO**, não por cargo: `interpretacao` (141), `gramatica` (142), `coesao`
(110), cada um com filtro de dificuldade (fácil/médio/difícil/todas) dentro
do tema — em `TEMAS_ORDEM`/`TEMAS_INFO`/`TEMA_ICONS` dentro do próprio HTML
(BANCO grande demais pra manter num arquivo separado, igual ao padrão do
enem.html). Os parágrafos logo abaixo (sobre o lote pciconcursos original de
160 questões e o cargo `administrador`/`advogado`/`agente_administrativo`)
descrevem a estrutura ANTIGA por cargo — mantidos por history/contexto do
pipeline de extração (que continua igual), mas a organização de navegação do
quiz mudou.

**Particularidade importante desse banco**: diferente do ENEM, essas provas
da pciconcursos vêm **sem gabarito** (nem no PDF nem em fonte externa
rastreável — os PDFs não têm capa com nome do concurso/banca/ano, só
começam direto nas questões). Não dá pra aplicar a regra de ouro do ENEM
("confirmar gabarito em fonte externa") porque não existe fonte externa pra
essas provas especificamente. Em vez disso, o gabarito e a explicação de
cada questão foram determinados por leitura cuidadosa do texto-base e análise
gramatical (16 agentes em paralelo, um por prova, cada um com campo
`confianca` alta/media/baixa e `duvida` explicando o raciocínio nos casos
mais discutíveis). Questões de interpretação/gramática amarradas a um texto
dado são autoverificáveis dessa forma — não é o mesmo risco de fabricação
de uma questão inteira inventada.

Pipeline usado (scripts descartáveis em `_build-concursos/`, gitignorado):
PDF → `pdftotext -enc UTF-8 -layout` → `parse_concursos.py` (isola a seção
"PROVA DE LÍNGUA PORTUGUESA", separa texto-suporte e questões, mecânico, sem
IA) → classificação por agentes (gabarito+explicação) → `image-manifest.json`
(mapeamento manual verificado visualmente de qual imagem real, em
`assets/img/questoes/concursos/`, cada texto-suporte precisa — várias
questões citam charge/tirinha/cartaz/infográfico onde só a legenda
"Disponível em: URL" foi extraída como texto, a imagem em si não) →
`merge_concursos.py` (junta tudo, mecânico) → `inject_html.py` (substitui
`BANCO_PLACEHOLDER` no HTML). Se for reprocessar ou adicionar mais provas,
reusar esse pipeline em vez de recomeçar do zero.

**`reflow_paragrafos()` em `merge_concursos.py`** (commit `5fe56d1`): o
`pdftotext -layout` quebra cada linha de coluna do PDF com `\n` (às vezes
`\n\n`) — nunca é quebra de parágrafo de verdade, só a largura da coluna
impressa. Sem isso, o texto-suporte aparecia picado, uma linha por
"parágrafo". A função rejunta em parágrafos corridos com uma heurística:
bloco curto (≤65 char) sem pontuação final = cabeçalho/título/autor, fica em
linha própria; do resto, só quebra parágrafo quando o bloco anterior termina
em pontuação de fechamento de frase (`.!?…”"')]`). Efeito colateral aceito:
em textos com numeração de linha para citação tipo "(Linha 45)", o número
some do início da linha e sobra solto no meio da frase corrida (ex: "...
utilizados no 5 cálculo do...") — não tentei remover esses dígitos soltos
porque não dá pra diferenciar com segurança "marcador de linha" de "número
que é conteúdo de verdade" só com regex; aceitar como resíduo cosmético
menor — não vale o risco de apagar um número que seja conteúdo real.

**Cuidado com o limiar `precisaImagem` do parser** (commit `a09dd0c`): ele só
marca um texto-suporte como "precisa de imagem" se `charCount < 150`, mas 6
tirinhas/anúncios com balões em colunas passaram batido nesse limiar porque o
pdftotext conseguia extrair ALGO de texto delas — só que fora de ordem de
leitura (os balões de quadros diferentes viram uma sopa de letra ilegível,
tipo "MARATONOU". SOU DO TEMPO EM ... E NÃO FICAR O HUNF!..."). Antes de
fechar o banco, sempre rodar uma varredura tipo `150 <= charCount < 500 and
not precisaImagem` em cada `_build-concursos/concursos-parse/*.json` e ler
manualmente o conteúdo de cada resultado — se não formar frase coesa, é
tirinha/anúncio embaralhado, não texto corrido. As imagens desses 6 casos já
estavam baixadas em `assets/img/questoes/concursos/` mas com o campo
`suprimirTexto: true` no manifesto (`merge_concursos.py` respeita esse campo
e usa só a imagem, descartando o texto embaralhado).

**Achados dessa auditoria, pra não repetir o trabalho**: duas duplicatas
completas descobertas por comparação par a par de todas as provas
(`administrador` ≡ `administrador_hospitalar`, `administrador4` ≡
`administrador_pessoal` — mesma prova de português reaplicada em cargos
diferentes do mesmo edital) — as duas cópias (`administrador_hospitalar`,
`administrador_pessoal`) foram excluídas do banco final, só continuam como
arquivo bruto em `_build-concursos/concursos-parse/` caso precise conferir.
A questão 18 de `advogado (1)` tem duas alternativas idênticas
("II, III e IV, apenas.") **no PDF original** — não é erro de extração,
conferido direto no PDF; mantida como está (fiel à fonte), só documentando
aqui pra não achar que é bug do parser numa auditoria futura.

### Lote Cesgranrio — 239 questões novas (15/ago/2026)
O professor colou 22 PDFs à mão em
`materiais/materiais-provas-cesgranrio-interpretacao/` (**gitignorado**,
mesmo padrão do outro lote) — provas reais da banca Cesgranrio (TRANSPETRO,
ELETRONUCLEAR, BNDES, CHESF, UNIRIO, TCE-RO, CEFET, INNOVA, DECEA/Aeronáutica,
Prefeitura de Manaus, MP-RO), baixadas manualmente porque o download direto
do pciconcursos.com.br é bloqueado por CAPTCHA (Cloudflare Turnstile) —
**nunca tentar automatizar esse download** (contornar CAPTCHA é proibido
pelas regras de segurança do agente; só o usuário pode clicar).

**Layout do PDF é diferente do lote pciconcursos genérico**: página em 2
colunas (texto-suporte à esquerda, questões à direita, lado a lado), então
`pdftotext -layout` intercala as duas colunas linha a linha e vira sopa de
letra ilegível. A solução foi extrair **sem** `-layout`
(`pdftotext -enc UTF-8 arquivo.pdf saida.txt`) — nessa banca especificamente,
isso dá a coluna inteira em ordem de leitura (texto todo, depois questões
todas), bem mais limpo. Script novo: `_build-concursos/parse_cesgranrio.py`
(não reusa `parse_concursos.py` — formato de marcador de questão é diferente,
Cesgranrio não usa "QUESTÃO N", só o número colado ou sozinho na linha).

**Particularidades do parser da Cesgranrio** (todas em `parse_cesgranrio.py`):
- Diferencia marcador de QUESTÃO de marcador de PARÁGRAFO do texto-suporte
  vendo se ~5 alternativas "(A)...(E)" aparecem logo a seguir (`ALT_LOOKAHEAD`
  = 1500 chars) — não dá pra confiar só em "número sozinho na linha vs.
  colado ao texto" porque os dois formatos aparecem para os dois tipos
  dependendo da prova.
- Busca a sequência 1, 2, 3... mas tolera buraco (questão anulada, ou questão
  fisicamente fora de ordem no fluxo de leitura por quebra de página/coluna —
  aconteceu de verdade em `decea0106_prova01`, onde Q7/8/9 aparecem ANTES de
  Q6 no texto extraído) — desiste depois de 4 falhas seguidas.
- `RE_NEXT_SUBJECT` fecha a seção de Português no cabeçalho da PRÓXIMA
  matéria (Inglês, Específicos etc.) — lista de palavras-chave montada na
  marra vendo caso a caso; **6 provas** (`5administrador`, `administraca2o`,
  `advogado (122)`, `prova_1_administrador_a_jnior`, `prova_objetiva`,
  `semsa0105_supadmini`, `sup_adm`) tinham nome de matéria seguinte fora da
  lista (ex.: "SISTEMA FINANCEIRO NACIONAL E CONHECIMENTOS BANCÁRIOS") e
  precisaram de corte manual por número de questão em `N_OVERRIDE` (valor
  conferido a mão na tabela de distribuição da capa de cada prova).
- **Provas com mais de um texto-suporte** ("Texto I" + "Texto II" dentro da
  mesma seção de Português): cada questão carrega seu PRÓPRIO campo `texto`
  (não um texto único por prova) — bug achado por um dos agentes de
  classificação (`administrador ()` tinha Texto II não capturado, questões
  12-20 ficavam sem o texto que citavam) e corrigido depois.
- `prova (1).json` (MP-RO, Analista em Administração) foi **excluída do
  lote inteiro** — a mesma classe de bug da reordenação do decea, só que
  aqui o resultado juntava o enunciado de uma questão com as alternativas de
  OUTRA (risco real de gabarito errado, não só perder questão), então não
  valia arriscar.
- 3 questões de `prova_1_administrador` (Q4, Q5, Q10) excluídas — dependem
  do conteúdo de imagens (charge, propaganda de cigarro) que não foi
  extraído como texto, mesmo problema de sempre, sem imagem manifestada
  ainda pra essas.
- `advogado (1).json` (ELETRONUCLEAR) é duplicata quase perfeita de
  `administrador (1).json` — mesmo edital, "Conhecimentos Básicos" idêntico
  pros dois cargos (só a prova de "Específicos", não usada aqui, difere).
  Excluída em `merge_cesgranrio.py::DUPLICATAS_EXCLUIR`.

**Gabarito**: uma das 22 provas (`administracao.pdf`, TRANSPETRO) veio com
o gabarito oficial real no mesmo lote colado pelo professor
(`gabarito administracao.pdf`) — usado direto, sem inferência, confiança
"alta" garantida nas 10 questões. As outras 20 (agora 21 provas úteis, já
que uma foi excluída) não têm gabarito rastreável, então seguiram o mesmo
método do lote pciconcursos: 21 agentes em paralelo, um por prova, campo
`confianca`/`duvida`. Ao rodar esse lote, **3 dos 21 agentes bateram no
limite de sessão da conta** no meio da tarefa — 2 ainda tinham escrito o
JSON completo antes de falhar (só precisou validar), 1 escreveu com uma
vírgula sobrando (JSON inválido, corrigido à mão). Lição: sempre validar
`json.load()` de cada arquivo em `cesgranrio-classified/` antes de assumir
que "failed" no agente = arquivo perdido — às vezes só falhou na confirmação
final, o trabalho já estava salvo.

**Limpeza de texto** (`merge_cesgranrio.py`): como a extração é sem
`-layout`, cada linha visual do PDF vira `\n\n` solto (não `\n` como no
outro lote) — `reflow_cesgranrio()` (diferente de `reflow_paragrafos()` do
outro pipeline) remove marcador de parágrafo solto (número sozinho na
linha) e rejunta hifenização de fim de linha (`"repen-" + "te"` →
`"repente"`, cuidado pra não comer o hífen de verdade de palavras compostas
tipo `"levantou-" + "-se"` → `"levantou-se"`, não `"levantouse"`). Ruído de
rodapé de página (nome do órgão/cargo colado no fim de enunciado ou
alternativa, tipo "...metais pesados. 2 PROFISSIONAL DE NÍVEL SUPERIOR
FORMAÇÃO: ADMINISTRADOR ELETRONUCLEAR") é cortado por heurística: depois da
última pontuação final de frase, se o que sobra não tem nenhuma sequência
de 3+ letras minúsculas, é rodapé (maiúscula/número/pontuação pura), não
prosa de verdade.

**Resultado**: 239 questões novas, todas dentro dos temas já existentes
(`administrador`: 80→309, `advogado`: 40→50 — nenhum tema novo criado dessa
vez, o professor não pediu cargo novo explicitamente nessa leva). Varredura
de sanidade rodada no BANCO final via console do navegador (sem ruído de
`pciconcursos`/`pcimarkpci` vazado, todas com exatamente 5 alternativas,
`correta` no range, sem hífen solto) — 0 problemas nas 239 questões novas.
Pipeline completo em `_build-concursos/parse_cesgranrio.py` +
`merge_cesgranrio.py`, reusa o `inject_html.py`... na verdade não usou
`inject_html.py` dessa vez (ele sobrescreve `TEMAS_ORDEM`/`TEMA_ICONS` do
zero, que já tinham os 3 temas certos) — o merge final com o `BANCO` já
injetado no HTML foi feito direto por um script Python ad-hoc que faz
`json.loads` do bloco `const BANCO = {...};`, dá `.extend()` nas listas de
questões dos temas certos, e escreve de volta. **Isso ficou obsoleto pela
reestruturação por tema/dificuldade documentada logo abaixo** — os temas não
são mais `administrador`/`advogado`/`agente_administrativo`, então uma prova
nova não entra mais "no tema certo" automaticamente, precisa passar pela
classificação de tema+dificuldade também.

### Reestruturação: cargo → tema + dificuldade (15/ago/2026)
Depois do lote Cesgranrio, o tema `administrador` ficou com 309 questões
num bloco só — grande demais pra navegar. A pedido do professor, o quiz
inteiro (as 399 questões que existiam até então: 160 do lote pciconcursos
original + 239 do lote Cesgranrio) foi reclassificado e reorganizado:

- **3 temas por ASSUNTO** (não mais por cargo): `interpretacao`
  ("Interpretação de Texto"), `gramatica` ("Gramática Normativa": crase,
  concordância, regência, colocação pronominal, pontuação, ortografia,
  sintaxe), `coesao` ("Coesão, Coerência e Semântica": sinônimo/antônimo,
  retomada pronominal, ambiguidade, figura de linguagem, valor semântico de
  conectivo, argumentação). Split final: interpretação 141, gramática 142,
  coesão 110 (393 — 6 a menos que 399, ver auditoria de ruído abaixo).
- **3 níveis de dificuldade** (`facil`/`medio`/`dificil`) como campo
  `dificuldade` em CADA questão — não é um tema novo, é um FILTRO dentro do
  tema. Tela nova `sc-dificuldade` (entre o dashboard e o quiz) deixa o
  aluno escolher o nível (ou "Todas as questões") antes de começar.
- Classificação feita por 8 agentes em paralelo (lotes de ~50 questões,
  usando só `enun`+`alts`+`expl` de cada questão — não precisa do texto-base
  inteiro pra saber se é regra de gramática ou compreensão geral). Cada
  questão já carregava sua explicação (`expl`) determinada nas etapas
  anteriores, o que torna essa classificação BEM mais barata/rápida que
  resolver a questão do zero — é só rotular o que já foi resolvido.

**Mudança estrutural relevante em `interpretacao-concursos.html`**: como
agora existe filtro por dificuldade, `iniciarQuiz(topico, dificuldade)`
filtra a partir de `BANCO[topico]._todas` (cópia intocada da lista
completa, populada uma vez logo após `TEMAS_ORDEM` ser definido) e guarda o
resultado embaralhado em `S.questoesAtivas` — TODO o código do quiz em
execução (render de questão, timer, resultado, gabarito) lê
`S.questoesAtivas`, nunca mais `BANCO[S.topico].questoes` diretamente.
Isso importa porque `iniciarQuiz` SOBRESCREVE `BANCO[topico].questoes` com
o subconjunto filtrado da tentativa atual (efeito colateral antigo, mantido
por compatibilidade) — qualquer código novo que precise da lista COMPLETA
de um tema (ex.: o Gerador de Provas, que soma questões de todos os temas
pra montar uma prova pra imprimir) tem que usar `BANCO[t]._todas`, nunca
`BANCO[t].questoes`, senão pega só o que sobrou da última tentativa de quiz
daquele tema. Resultado salvo em `AUTH.current.tentativas` agora usa chave
composta `"tema:dificuldade"` (ex.: `"interpretacao:facil"`), não mais só
o tema — os 4 níveis (facil/medio/dificil/todas) de um mesmo tema guardam
melhor resultado e histórico separados.

**Auditoria de ruído de rodapé (feita durante essa reestruturação, achado
por um dos 8 agentes de classificação por acaso, testando a prova de
verdade no navegador)**: a limpeza de rodapé de página do lote Cesgranrio
(`strip_footer_noise` em `merge_cesgranrio.py`) só cortava ruído colado
DEPOIS da última pontuação final de frase — alternativas curtas sem ponto
final (comuns em questão de vocabulário/gramática, tipo uma palavra só)
não passavam por nenhuma limpeza, deixando ruído tipo "UNIRIO",
"PROVA 8 3 ADMINISTRADOR", "JÚNIOR 2 INNOVA" grudado ou substituindo
alternativas inteiras. Rodada uma limpeza adicional direto no `BANCO` já
injetado no HTML (script ad-hoc, não ficou salvo como arquivo do
pipeline): heurística por PALAVRA (não regex de pontuação) — corta do fim
da alternativa qualquer sequência de 2+ tokens maiúsculo/número que bata
com uma lista de nomes de órgão/prova conhecidos (`UNIRIO`,
`ELETRONUCLEAR`, `TRANSPETRO`, `INNOVA`, `BNDES`, `PROVA`, etc.), desde que
sobre conteúdo de verdade (pelo menos 1 letra minúscula) depois do corte.
**6 questões** tinham uma alternativa INTEIRA substituída por ruído (não dava
pra recuperar o conteúdo real sem voltar no texto bruto da prova original)
e foram removidas do banco (399 → 393). De quebra, achado e corrigido um
caractere de área de uso privado Unicode (`U+F06C`) que aparecia no lugar
da letra "l" em citações tipo "(l. 45)" em 10 questões — resíduo de um
glifo especial da fonte do PDF original que o `pdftotext` não conseguiu
mapear pra Unicode normal.

**Lição pra próximas auditorias de ruído**: sempre testar um quiz de
verdade no navegador (não só rodar a varredura automática por regex) —
foi testando a UI ao vivo, respondendo questões de verdade, que esse
padrão de ruído em alternativa curta apareceu; a varredura automática
anterior (que só checava por comprimento excessivo de alternativa) não
pegava esse caso porque a alternativa corrompida ficava CURTA, não longa.

## Redação ENEM reformulada (commits `cbee059`, `129e4ee`)
50 temas de redação (era 9), em `const TEMAS` — cada um com `id`, `cor`,
`titulo`, `textos` (3 textos de apoio, no estilo excerto real do ENEM: um
com fonte/citação no fim tipo "Disponível em... Acesso em... (adaptado)",
um normativo/legal citando artigo de lei, e um com citação direta entre
aspas) e `dicas`, um objeto por etapa (intro/dev1/dev2/conclusao), cada
etapa com `{dica, conectivo, evitar}` — `dica` é a orientação de conteúdo,
`conectivo` sugere frase de abertura/conectivos pra aquela etapa, `evitar`
aponta um erro comum específico. **Não usar mais o formato antigo onde
`dicas.intro` era só uma string** — `renderEssay()` já suporta os dois
formatos (tem fallback), mas todo tema novo deve usar o objeto.

`TEMA_EIXOS` mapeia cada `id` pra um dos 10 eixos em `EIXOS_REDACAO`
(tecnologia, educação, saúde, ambiente, direitos, trabalho, cultura,
segurança, cidades, família) — usado no filtro por chip na tela de escolha
de tema (`renderEixoFiltro`/`filtrarEixo`). Ícones em `TEMA_REDACAO_ICONS`
+ `temaRedacaoIconSVG(id)`, mesmo padrão SVG de linha do banco de questões
— não usar emoji cru nem `t.emoji` (campo ainda existe mas ficou vazio,
não é mais usado na UI). Todo `id` novo precisa de entrada em AMBOS
`TEMA_EIXOS` e `TEMA_REDACAO_ICONS`, senão cai no ícone `_default`/fica
sem filtro.

**Cuidado com duplicata de tema**: numa sessão anterior um tema (`sus`)
ficou duplicado — uma cópia nova no meio do array e uma cópia antiga
esquecida bem no final, antes do `];` de fechamento. Antes de adicionar
temas novos, sempre conferir `TEMAS.map(t=>t.id)` por id repetido no
console do navegador.

Novo: botão "📤 Enviar para o professor" na etapa de revisão da redação
(`renderRevisao`) manda o texto completo pro Google Sheets numa aba
**Redações** separada (`enviarRedacaoSheets`, payload com `tipo:'redacao'`).
Só dispara com clique explícito do aluno (ao contrário do quiz, que envia
sozinho ao terminar) — o `doPost` do Apps Script (`docs/APPS-SCRIPT.gs`)
agora olha `d.tipo` pra decidir se escreve na aba Resultados ou Redações.
**Isso exige que o professor cole o `APPS-SCRIPT.gs` atualizado no editor
e implante uma Nova versão** — sem isso a aba Redações nunca é criada e o
envio falha silenciosamente (mesmo problema de sempre: salvar o código não
basta, precisa reimplantar). Ver fluxo de diagnóstico em `INSTRUCOES-SHEETS.md`.

## Google Sheets + identidade do aluno (commit `a2805d8`)
enem.html carrega `/assets/js/config-sheets.js` (define `SHEETS_URL`,
MESMA planilha/Apps Script que as outras atividades do site usam) e
`finalizarQuiz()` faz POST no-cors pra lá a cada simulado terminado
(função `enviarResultadoSheets`). Campos: atividade, nome, turma,
acertos, total, pct, abertas (lista de enunciados errados).

O app não tinha captura de nome de aluno (todo mundo "Estudante"
genérico) — agora tem `editarIdentidade()` (ícone de lápis no
dashboard + prompt automático na primeira visita). NUNCA testar o
envio ao Sheets sem mockar `window.fetch` antes — o endpoint é real e
grava na planilha de verdade do professor.

## Meu Desempenho v2 (commit `be652fc`)
Selos dos ícones agora usam gradiente radial + sombra (efeito glossy),
classes `.prog-icon-badge`/`.prog-mini-badge` com sufixo
`.alta/.media/.baixa/.vazio` — não usar `style="background:..."` inline
pra essas, sempre a classe (havia uma definição CSS duplicada antiga
que sobrescrevia a nova; cuidado ao editar essa área de novo).
Gráfico de barras (flex) trocado por grid de cards (`.prog-grid-temas`) —
mais robusto pra centralização, não usar flex-chart de novo pra isso.
Ícones sempre em selo circular (`.prog-icon-badge`/`.prog-mini-badge`),
nunca emoji solto. Tem um guia estático de erros de interpretação
(`guiaErrosHTML()`) e uma seção "Questões para revisar" por tema.

IMPORTANTE: `finalizarQuiz()` agora salva `enun/alts/expl` de cada questão
dentro de `respostas` (não só a posição/índice) — antes disso, reabrir uma
tentativa antiga podia casar a resposta com a questão errada, já que
`BANCO[tema].questoes` é reembaralhado a cada `iniciarQuiz()`. Qualquer
função nova que precise reconstruir "qual questão foi essa resposta" deve
usar esses campos salvos, nunca `BANCO[tema].questoes[i]` com o índice de
uma tentativa antiga.

Bug conhecido, não corrigido (tarefa separada aberta): `irMatriz()` /
`filtrarRep()` quebram porque `#repLista` não existe mais no HTML.

## Gerador de provas (commit `42fbb22`)
Tela `sc-gerador` (escolher tema + quantidade) → `sc-prova` (folha pronta
pra imprimir, com gabarito opcional). Usa `BANCO[tema].questoes` direto,
sem mutar a ordem original (embaralha cópia via `.slice()`). CSS de
impressão é escopado só pra `#sc-prova` — a regra `@media print` antiga do
site tornava TODAS as `.screen` visíveis ao imprimir; isso foi corrigido
no processo (rule mais específica/posterior no CSS vence). Usa `:has()`
pra esconder a navegação do site enquanto a prova está em tela, não só
na impressão.

## Sistema de ícones (commit `fcea41c`)
Emoji soltos foram substituídos por 13 ícones SVG de linha (um por tema),
num objeto único `TEMA_ICONS` + função `temaIconSVG(key)` (definidos logo
depois de `TEMAS_INFO`, perto da linha 5960). Usado em TODO lugar que antes
tinha emoji: cards do dashboard (`.tc-ico`, injetado via JS a partir de
`data-tema="..."` no card — os 13 `<div class="topic-card">` precisam manter
esse atributo), cabeçalho do quiz, cards do gerador de provas (`.tema-icon`,
ícone inline colorido via `style="color:${info.cor}"`), e Meu Desempenho.

Em Meu Desempenho os selos glossy antigos (`.prog-icon-badge`/`.prog-mini-badge`,
gradiente+brilho) FORAM REMOVIDOS e viraram `.tema-icon-ring` (+ modificador
`.mini`): fundo translúcido escuro, borda e ícone na cor do desempenho
(`.alta`=verde ≥75%, `.media`=amarelo 60-74%, `.baixa`=vermelho <60%,
`.vazio`=cinza). Não recriar os `.prog-icon-badge`/`.prog-mini-badge` antigos —
foram completamente substituídos, nenhum código deveria mais referenciá-los.
Se precisar adicionar um novo lugar que mostra ícone de tema, usar
`temaIconSVG(key)` + classe `.tema-icon` (inline) ou `.tema-icon-ring` (selo
circular do Desempenho) — nunca emoji cru ou `BANCO[tema].emoji` pra exibição
visual (esse campo `emoji` continua existindo no BANCO mas não é mais usado
na UI, só como fallback interno de algumas funções antigas).

## Auditoria de fabricação — CONCLUÍDA em 29/jul/2026
Depois da Figuras de Linguagem (28/jul), os outros 12 temas foram auditados
tema por tema contra fontes externas (INEP, plataformaassaad, descomplica,
qconcursos, xequematenem) via agentes em paralelo. Achados e já corrigidos:
- **Literatura II**: questão duplicada de Cruz e Sousa ("Vida obscura") — uma
  cópia tinha o poema completo mas fonte errada ("Questão 4", devia ser
  "Questão 124"), a outra tinha fonte certa mas o `texto` virou paráfrase em
  vez do poema. Mantida só a cópia com o poema real, fonte corrigida, cópia
  degradada removida.
- **Literatura II**: removida 1 questão que era real mas de **Ciências
  Humanas/História** (Barroco/Contrarreforma, ENEM PPL 2021 Q66) — não é de
  Linguagens, não deveria estar num banco de Português mesmo estando correta.
- **Argumentação**: gabarito errado (Rita Lee, ENEM 2024) — era D, correto C.
- **Coesão**: gabarito errado (ratos/vocalização, ENEM 2016 Q101) — era D
  ("consequência"), correto C ("condição").
- **Gêneros Textuais**: gabarito errado (Luís Bueno/Vidas Secas, ENEM 2007
  Q4) — era A, correto D.
- **Intertextualidade**: 2 rótulos de fonte imprecisos (diziam "2ª aplicação",
  eram PPL 2016 Q128 e PPL 2018 Q06).
- **Multiletramentos**: 1 número de questão errado na fonte (era "Questão
  109", correto "Questão 107").
- **Argumentação**: removida questão duplicada e incompleta (Antônio Prata x
  Graciliano Ramos, ENEM 2024 Q30) — faltava o Texto I (carta de Graciliano a
  Portinari), citado no enunciado e na explicação mas ausente do texto-base.
  Mantida a cópia completa (com os dois textos) já existente em Literatura.
- Todos os outros temas (Verbal, Variação, Semântica, Literatura, Interpretação)
  passaram limpos — nenhuma fabricação nova encontrada. A suspeita inicial de
  fabricação em Interpretação de Texto (ENEM 2022 Q39, Eco/Carrière) foi
  FALSO ALARME — confirmado depois como questão 100% real.

A pedido do professor, foi removida também a questão sobre a campanha da
Defensoria Pública contra violência doméstica na pandemia (Funções de
Linguagem, ENEM 2023) — questão real e correta, mas removida por decisão
editorial, não por problema de conteúdo.

**Contagem final: 372 questões reais** (não confiar em contagem por grep de
"enun:" no arquivo inteiro — sempre inclui 1 falso positivo de um
`enun: qi.enun,` em código JS não relacionado a `BANCO`; contar só dentro do
range de linhas de `const BANCO = {...}` ou usar `BANCO[tema].questoes.length`
via console, ou somar `BANCO[t].questoes.length` dos 13 temas).

**Pendência aberta**: em Funções de Linguagem (ENEM 2023 Q44, campanha do
Ministério da Saúde sobre amamentação), o campo `texto` continua mostrando por
engano o conteúdo da questão de violência doméstica que existia no mesmo tema
(removida a pedido do professor, mas o texto duplicado permaneceu colado nesta
questão, já que era uma cópia literal, não uma referência). Enunciado/
alternativas/gabarito da questão de amamentação já foram confirmados corretos
— só falta a imagem/texto real do cartaz da campanha de amamentação, que não
foi possível extrair via WebFetch (sites de gabarito renderizam a imagem via
JS). Pedir a imagem ao usuário (ver fluxo abaixo) antes de fechar.

## Estrutura do site
- Repo público no GitHub Pages: portmarcos/portmarcos.github.io
- Arquivo principal: enem.html (dentro de <script>, ~2.5MB)
  - `const BANCO = {...}` — objeto com 13 temas, cada um com `questoes: [...]`
  - Cada questão tem: texto, fonte, enun, alts (5 alternativas), correta (índice 0-4), expl
  - `const TEMAS_INFO` — título/emoji de cada tema
- Cards da grade (`<div class="topic-card">`) têm um badge `<span class="tc-count">`
  com o número de questões — PRECISA bater com a contagem real (conte "enun:"
  dentro dos limites de cada tema via grep, nunca assuma)
- Contadores gerais "X questões" / "Y temas" aparecem em 4 lugares — atualizar
  todos sempre que adicionar questões:
  1. enem.html (badges de cada card + texto geral)
  2. index.html (cards de estatística da home)
  3. website/pages/index.jsx
  4. chunk compilado em _next/static/chunks/pages/index-*.js

## Os 13 temas (não criar tema novo sem pedido explícito)
Variação Linguística, Literatura, Literatura II, Funções de Linguagem,
Gêneros Textuais, Argumentação, Verbal e Não Verbal, Figuras de Linguagem,
Interpretação de Texto, Coesão e Coerência, Multiletramentos, Semântica,
Intertextualidade

## Estado confirmado em 28/jul/2026
- 13 temas, 376 questões reais no total (contagem batida via grep, não confiar
  em badge antigo sem checar)
- Badges e os 4 contadores gerais corretos nessa data (commit `8c32376`)
- Bug antigo do card "128" em index.html (que uma nota anterior dizia já
  corrigido) na verdade nunca tinha ido pro remoto — corrigido de vez no
  commit `f8027ff`. Lição: não confiar em nota de sessão anterior dizendo
  "já corrigido" sem checar o arquivo atual.
- Quiz agora divide temas com mais de ~20 questões em blocos de ~15-18
  (função `getBlocos()` em enem.html) — é só paginação da apresentação,
  continua sendo 1 tentativa/nota por tema (commit `719b4d4`).
- Auditoria da Figuras de Linguagem (28/jul/2026) achou uma questão com
  enunciado/gabarito FABRICADOS (não correspondia a nenhuma questão real
  do ENEM 2018, confirmado contra o PDF oficial do INEP) — removida
  (commit `f8027ff`). Os outros 12 temas (345 questões) ainda NÃO foram
  reauditados dessa forma; o padrão pode não ser um caso isolado.
- Achado maior no mesmo dia: muitas questões (principalmente as que citam
  charge/cartaz/tirinha/propaganda) tinham o campo `texto` como uma
  DESCRIÇÃO em terceira pessoa da imagem, em vez do conteúdo real. Todas as
  ~29 identificadas foram corrigidas (commits `ebb3039`, `638009d`,
  `ef78327` — imagens reais embutidas como arquivo estático em
  `assets/img/questoes/`, referenciadas via `<img src='/assets/img/questoes/nome.ext'>`
  — NÃO usar base64 inline, é o padrão antigo que inflou o arquivo).
  Essa varredura cobriu principalmente Verbal e Não Verbal, Argumentação,
  Semântica, Intertextualidade, Gêneros Textuais, Coesão, Figuras e (parcial)
  Multiletramentos — ainda NÃO foi feita em Literatura e Literatura II.
- Bug do "undefined" em Meu Desempenho (commit `65ba4ef`): `TEMAS_INFO` só
  tem `titulo/num/cor`, NÃO tem `emoji` — quem tem emoji é `BANCO[tema].emoji`.
  Qualquer código novo que precisar do emoji de um tema tem que buscar em
  `BANCO[tema].emoji`, nunca em `TEMAS_INFO[tema].emoji` (isso sempre foi
  undefined, incluindo em código antigo que já existia antes desta sessão).
  De quebra, preenchidos os emoji que estavam vazios em BANCO: intertextualidade
  🔗, coesao 🧵, funcoes 💬, argumentacao ⚖️.
- Fluxo pra pedir imagem ao usuário: ele consegue ver/colar imagem no chat
  mas Claude Code NÃO consegue extrair bytes de imagem colada — só de
  arquivo em disco. Pedir pra ele salvar em `assets/img/questoes/` com um
  nome identificável (ou "questao<N>.enem<ANO>.ext") e avisar.
- Quiz não trava mais ao refazer um tema (commit `c65b2c8`): AUTH.saveResult
  guarda histórico de tentativas e só atualiza o resultado "oficial" mostrado
  se a nova tentativa empatar ou superar o percentual anterior — nunca perde
  o melhor resultado já feito.
- Análise de resultado (commit `7fb8894`) não tem mais senha, filtra
  Todas/Erros/Acertos/Sem resposta e abre os erros automaticamente.

## Tema mais fraco: Semântica (17 questões)
Anos já cobertos nesse tema: 2011, 2012, 2012 PPL, 2013, 2014 (3ª aplicação),
2016, 2017, 2017 PPL, 2018, 2019, 2020, 2024 PPL, 2025.
Ainda sem candidata confiável (busca extensa já feita, inclusive nos PDFs
oficiais do INEP): 2004, 2006, 2007, 2008, 2009, 2010, 2015, 2021, 2022, 2023.
Não repetir essa busca do zero sem motivo — já foi extensa e não achou nada
confiável nesses anos.

### Candidatas já verificadas e REJEITADAS (já existem em outro tema — não repetir)
- ENEM 2014 (2º dia, Caderno 7) — charge de Iotti sobre Guernica de Picasso,
  "quadro dramático" → já está em Intertextualidade
- ENEM 2025 — "Palavras intraduzíveis" de Marija Tiurina → já está em Verbal
- ENEM 2016 (2º dia, Caderno 7) — "pirilampo" / tabu linguístico → já está em
  Variação Linguística
- ENEM 2025 — gírias automatizadas ("cringe", "resiliência", "fora da caixinha")
  → já está em Coesão e Coerência
- ENEM 2021 (caderno azul, dia 1, Q12) — campanha "PET" (garrafa/cachorro)
  → já está em Verbal e Não Verbal
- ENEM 2025 (caderno azul, dia 1, Q34) — "VOCÊ (NÃO) ESTÁ SOZINHO"
  → já está em Funções de Linguagem
- ENEM 2018 Q42 — "Casa de Vidro" → já está em Literatura/Movimentos
- ENEM 2009 Q124 — oxímoro (é figura de linguagem, não polissemia)
- Suposta questão sobre a palavra "animal" numa carta de José Fuzeira a
  Getúlio Vargas (ENEM 2010) — NÃO existe no PDF oficial do INEP nesse
  formato; provável erro de mistura de trechos por ferramenta de busca,
  não usar sem confirmar em fonte primária de novo

Sessões anteriores (ver commits `c0ceab9`, `6ace5af` e `8c32376`) já
garimparam bastante esse mesmo acervo de provas — esperar duplicatas com
frequência ao buscar por palavra-chave; sempre confirmar contra o arquivo
INTEIRO antes de adicionar.

## Regras de trabalho (seguir sempre)
1. NUNCA implementar uma questão sem confirmar o gabarito em pelo menos uma
   fonte externa confiável (plataformaassaad.com.br, qconcursos, descomplica,
   ou o PDF oficial do INEP) além de checar se o enunciado bate com o texto real.
   Se não conseguir confirmar com segurança, avisar em vez de arriscar.
2. Antes de adicionar, buscar por um trecho característico do enunciado no
   arquivo enem.html INTEIRO (não só no tema-alvo) para não duplicar.
3. Distribuir questões só nos 13 temas já existentes.
4. Validar mudanças testando ao vivo no navegador antes de commitar (node/python
   não estão disponíveis neste ambiente Windows — sem `node --check`). Servir a
   pasta localmente com um servidor estático simples (ex: HttpListener via
   PowerShell) e usar o Browser tool pra rodar um quiz de verdade e checar o
   console. Pedir confirmação ao usuário antes de rodar `git push` se ele travar
   esperando login interativo do Git Credential Manager (aconteceu antes).
5. Recalcular e corrigir badges e contadores gerais nos 4 lugares listados acima.
6. Trabalhar em lotes (ex: uma prova inteira, ou um tema inteiro), commits
   descritivos, git push, avisar ao final de cada lote.
7. Só parar e perguntar se encontrar ambiguidade real ou conflito de fontes
   que não consiga resolver sozinho.

## Provas ENEM disponíveis para consulta
2004, 2006 a 2025 (faltam apenas os anos anteriores a 2004 e 2005/2009/2010)

## Arquivo de Mistérios — seção nova (05/nov/2026)
Seção independente `misterios/` (HTML estático puro, NÃO é página Next — sem
risco de hidratação): `misterios/index.html` é o hub (dossiês, "como funciona",
"para o professor") e lê o progresso de cada caso do `localStorage`. Para
adicionar um caso novo: criar a pasta `misterios/<caso>/` e acrescentar um objeto
no array `CASOS` do hub (campo `save` = chave de `localStorage` que o jogo usa).
Caso nº 1: `misterios/caso-originais/` (2ª fase do Modernismo) — `index.html`
(motor) + `dados.js` (todo o conteúdo: pistas, falas, desafios; editar só ali) +
`img/` (arte gerada pelo professor no ChatGPT, convertida para WebP).
Link na home: 7º card da grade `#areas`, editado nos DOIS lugares (HTML estático
+ array `z` dentro de `_next/static/chunks/pages/index-9975589dd259cdd2.js`),
conforme o padrão de hidratação descrito acima. Os 10 erros de hidratação React
(#418/#423/#425) que aparecem no console da home já existiam antes dessa mudança.
**Fase de ação (06/nov/2026)**: `misterios/caso-originais/fase-quixada.html` substitui o
capítulo 1 (O Quinze) por uma fase de plataforma em canvas (correr, pulo duplo, arremesso
de páginas, escadas, malas rolando estilo Donkey Kong, vapor, chão que desmorona, cena
interna do vagão, lamparina que revela itens escondidos, chefe "Agente Carimbo" que só leva
dano depois de acertar os 3 desafios do capítulo em `dados.js`). Desde 07/nov a fase tem 5 pistas: a 5ª é uma mala trancada sobre a cama na cena interna `casa` (porta da estação), que só abre com a chave guardada no topo da caixa d’água; e a mala da caixa d’água (pista 1, diário) agora só abre com a chave do bagageiro do vagão — `L.key` em cada cena, com `id` gravado em `keys`; texto da 5ª pista em `PISTA5` dentro da própria fase. Desde 08/nov a fase mergulha mais no romance: abertura em quadrinhos (`HQ`, `comic()`), personagens de O Quinze com balões de fala sem pausar o jogo (`L.npcs`, falas parafraseadas em `FALAS`), três velas de São José acesas com a lamparina (`L.candles`, `allCandles()`), a cabra (`examineCabra`), páginas que destravam a `TIMELINE` (1 acontecimento a cada 3 páginas, mostrada na pausa e no fim), e depois do chefe a cena `campo` (Campo de Concentração do Alagadiço: Conceição entrega as passagens, jornal de 1915, entrega à família) e o epílogo com chuva (`epilogue()`, estado `cine`). **A obra dentro da ação (08/nov)**: a família de Chico Bento (Cordulina, Chico e Pedro — `npc-menino.webp`, recortado da arte de Cordulina) não fica mais parada: é a entidade `FAM` (`famInit`/`updFamily`/`drawFamily`) que segue o detetive mais próximo, tem barra de força que cai com o tempo, leva dano de capanga (`e.tgt='fam'` em `updEnemies`) e de mala (`updMalas`), e trava diante de capanga no caminho; força zerada = perde 1 lamparina. Comida/água (`L.food`, desenhadas em canvas por `drawFood`, inventário `comida` até 4) é entregue com a interação 'Dar comida à família'. Episódios do livro por posição da família: Pedro some (x>1480, escondido `kind:'pedro'` no 2º andar da torre, só aparece com a lamparina → `findPedro`), a cabra que foge (escolha A/B em `escolhaCabra`), Josias correndo para a mandioca brava (alcançar antes de x=3200), e na estação o telegrama sem passagem + Mocinha que fica (`episodioTrem`, bônus = força×4, família sai a pé). O portão (`tryGate`) exige a escolta concluída. No Alagadiço, `talkCampo` agora abre a **missão das cestas** (`startMission`/`updMission`/`endMission`: 120 s, 5 retirantes `L.ret`, uma cesta por jogador `P.cesta`, levar dano confisca a cesta) e só no fim Conceição entrega as passagens. Sempre que o romance diverge do jogo (Pedro achado, Josias salvo), o toast/caderno conta o que acontece no livro. HUD: `#hFam` e `#hMis`. Em teste Playwright, chamar `toCampo();0`/`talkCampo();0` — sem o `;0` o `evaluate` espera a Promise do diálogo e trava. **Polimento (13/nov)**: som em 3 barramentos (`OUT.sfx/mus/amb` + compressor + reverb gerado; `tone`/`noise` aceitam um `dest` no fim). Trilha original em `musicTick(dt)` com `MOODS` calmo/tenso/triste/interior escolhido por `moodNow()` (capanga a <300 px ou chefe = tenso; Alagadiço = triste, ou tenso durante a missão; cenas internas = interior), troca só no início do compasso; melodias `MA`/`MB`/`MC` são composição original (nada de "Asa Branca" ou outra canção com direitos). Ambiente em `ambTick` (vento, cigarras em rajadas, chuva no epílogo, apito do trem perto da locomotiva). Fala sem dublagem: `say()` digita com pausa na pontuação e toca `blip()` por vogal, com voz por personagem em `VOZ` (detetive muda de timbre com `S.gen`), entonação subindo antes de '?'; o retrato ganha classes `in`/`bob`/`idle`. Quando a dublagem chegar (roteiro com códigos DET-01, CON-01… no doc "Roteiro de dublagem — Fase de Quixadá"), o áudio entra no lugar dos bipes. `OPT` (localStorage `caso_opcoes`): volumes, tremor (`OPT.shake` zera o `shake` no `draw`), letra grande (`body.big`), dificuldade `DIF` facil/normal/dificil (`DF()` usado em invencibilidade, fome da família, dano na família, velocidade dos capangas e do chefe, tempo da missão e multiplicador final; nível aparece no placar e no Sheets). Conquistas: `ACH` (13), `ach(id)`, localStorage `caso_conquistas_q1`, mostradas na pausa e no fim. Créditos em `creditsHTML()`; campos de nome pedem primeiro nome ou apelido (LGPD). **Celular e guia do professor (13/nov)**: em toque, `body.touch` reposiciona os botões em CSS (`--S` em `#touch`, ▼ novo `#tD`, AÇÃO pulsa e mostra o rótulo de `near`), HUD compacto, aviso "Gire o celular" (`#rot`) em retrato, botão de tela cheia (`#bFull`, só onde existe `requestFullscreen`), DPR limitado a 1,5, tutorial com textos de toque e porcentagem no carregamento. Imagens de `caso-originais/img` recomprimidas (WebP q72/q80, ~11,1→8,9 MB; a fase baixa ~4,8 MB). Guia do professor em `misterios/caso-originais/professor.html` (BNCC EM13LP48/50/52, plano de 2 aulas, tabela jogo × romance, perguntas, atividades escritas, avaliação pela planilha, cuidados com o tema), com link no hub `misterios/index.html` (seção Para o professor) e nos créditos da fase. Os chefes extras pedidos (Mandacaru/matemática, Mágico/geografia, Cavaleiro/artes) ainda dependem de arte no estilo do jogo. Desde 08/nov há **modo dupla** (2 jogadores no mesmo teclado, escolhido na tela inicial da fase, escondido em toque): `PLAYERS[]`, cada jogador com seu `K`/`PR`/`near`; o laço chama `use(q)` e roda `updatePlayer`/`hazards`/`updPickups`/`updInter` por jogador — os perigos (inimigos, malas, vapor, chefe) foram separados em mundo (`updEnemies`/`updMalas`/`updBoss`, uma vez por quadro) e contato (`hazards()`, por jogador). Lamparinas/pontos compartilhados, subir na cabeça do parceiro, queda volta para perto do parceiro, `gather()` junta a dupla ao trocar de cena. Tela inicial também escolhe Detetive (ele)/(ela) (`P.gen`, `S.gen`); a arte feminina chegou em 13/nov: `img/q1/detetive-f.webp` tem 15 quadros de 269×232 (os 14 do masculino na mesma ordem + o 15º, índice 14, parada — `drawPlayer` troca o quadro 5 por 14 quando ela está parada) e `img/detetive-f.webp` é o retrato. A tela inicial do caso (`index.html`) também escolhe ele/ela (`#gpick`, grava `S.gen`), e os diálogos do motor e da fase trocam o retrato do detetive conforme `S.gen`. Recorte de folhas: componentes grandes por canal alfa; figuras grudadas se separam por erosão + crescimento geodésico (script ad-hoc, não versionado). **Abertura animada (13/nov)**: `misterios/caso-originais/abertura.js` (`Abertura.play({nome,gen,lines})`, canvas próprio 1280×720 com tarjas de cinema) é chamada por `intro()` no início de um caso novo e pelo link "Ver a abertura animada" da tela inicial. Cena 1: rua do Rio na chuva (título, trovão, passos, batidas na porta); cena 2: escritório (Anselmo anda nervoso, vai ao cofre vazio, mostra o bilhete do Censor desenhado em canvas por `drawNote`, aponta). Falas = `INTRO` de `dados.js`, com busto deslizando e boca de 4 quadros sincronizada com a voz por sílabas; dublagem opcional em `audio/abertura/ABE-01..04.mp3` e `ABE-05-M`/`ABE-05-F` (a boca segue o volume do áudio via AnalyserNode). A detetive (ela) ainda caminha com os quadros de corrida e fala com o retrato parado balançando — faltam `detetive-f-andando` e `detetive-f-boca`. `img/abertura/` tem `rua.webp`, `detetive-andando.webp` (8 quadros 147×304), `anselmo-corpo.webp` (10 quadros 153×304: 1-6 andar, 7 pensativo, 8 explicando, 9 bilhete, 10 apontando) `anselmo-boca.webp` e `detetive-boca.webp` (4 quadros ~317×425: fechada, entreaberta, aberta, piscando) e `escritorio.webp`. **Placar**: no fim da fase, turma + 'Registrar no placar' grava ranking local (`caso_ranking_quixada` no localStorage, top 10) e envia ao Sheets (aba Resultados: Acertos = pontos, Porcentagem = páginas recolhidas, detalhes em Respostas abertas) via `/assets/js/config-sheets.js`. Não existe placar online compartilhado — o Apps Script não tem `doGet` de leitura. Arte em `img/q1/` (sprites
recortados das folhas geradas pelo professor no ChatGPT; tamanho de quadro em `SH` no
código). O mapa do `index.html` desvia para a fase via `FASES_ACAO` e a fase grava o
progresso na mesma chave `caso_originais_v1` e volta com `index.html#mapa`. Próximos
capítulos ganham fase de ação do mesmo jeito: novo `fase-<lugar>.html` + entrada em `FASES_ACAO`.

**Fase de ação 2 — Travessia do Sertão (14/nov/2026)**: `misterios/caso-originais/fase-sertao.html` (capítulo 2, Vidas Secas) é uma cópia do motor de Quixadá gerada por script (pedaços do motor mantidos iguais + seções novas), com conteúdo em `fase-sertao-dados.js` (`SERTAO`: trechos reais da 1ª ed. — Graciliano está em domínio público desde 2024 —, linha do tempo de 13 capítulos, falas, `CONTAS` em mil-réis, desafios de leitura, conquistas). Arte em `img/q2/` (folhas: baleia 195×154×10, fabiano 181×304×8, soldado 177×304×9, mandacaru 356×424×5, vitoria 165×295×7, menino1 144×220×7, menino2 107×165×7; retratos `ret-*.webp`; cenários 2172×724 por região com crossfade em `REG`). Mecânicas: Baleia (`BAL`, segue, caça preás, fareja as pegadas — a pista só aparece com o latido), sede (sobe no sol, baixa na sombra dos juazeiros, com cabaças ou na cacimba; 100 = perde lamparina), urubus que mergulham, pedras rolando, xique-xique, furtividade do Soldado Amarelo na feira (cone de visão; ficar PARADO dentro da barraca esconde; visto = cadeia e volta ao início da feira), arribações bebendo a cacimba (`arrib`, `agua`), chefe Mandacaru (`boss.Q`: conta, desafio, conta, anagrama BALEIA, desafio; conta errada é trocada por outra) e final com a escolha "Governo é governo", Baleia e a Fuga (`finale`/`fuga`). `trechoOv(key,{pre,D})` mostra trecho real + pergunta de leitura. Placar `caso_ranking_sertao`, conquistas `caso_conquistas_q2`. `FASES_ACAO` no `index.html` tem `1:'fase-sertao.html'`. Em teste Playwright, ao forçar `boss.st='open'` zere também `boss.hy`. **Mandacaru animado (14/nov)**: entrada com `st:'rise'` (brota do chão, `rumble()`, título em `drawBossHud`), três fases por vida (`bossPhase()`: 1 espinhos; 2 `sproutWave` faz xique-xiques brotarem com rachadura de aviso; 3 juros compostos, `boss.mult` cresce a cada rajada, tela avermelhada e música `MOODS.furia`), provocações em balão (`TAUNTS`, `bossSay`), Baleia morde a raiz a cada 2 pancadas (`baleiaBite`, estado `bite` da Baleia → chefe `stun`, conta como um ciclo), barra "DÍVIDA n$000" e `fanfare()` na vitória. Contas agora são respondidas na ação: `openBook()` põe placas (`boss.plac`) com as alternativas e o aluno acerta a certa com papel (`contaHit`/`contaResult`, tempo por dificuldade, errar troca a conta e o chefe contra-ataca); os desafios de leitura continuam na janela (`st:'open'`, encostar no chefe). **5ª pista, o cacto ciano (14/nov)**: `L.cacto` na caatinga (x=2200), não fere; papel quebra (`breakCacto`); depois H, AÇÃO ou clique/toque no cacto (`cactoPerto`, listener no `cv`) abre `foundClue(4)` com o texto em `CACTO` (era o cacto favorito do Mandacaru, ganho em 1930). Cor feita por `cactoImg()` (canvas com tinta ciano sobre `xique`, sem `ctx.filter`, que o Safari não suporta). Com a pista achada, o Mandacaru reclama do cacto na entrada e fica 10% mais rápido. `clues` tem 5 posições e a porteira pede as 5. **Crossover secreto "Onde as secas se encontram" (14/nov)**: depois de ler a pista do cacto, a rachadura azul (`drawPortal`, inter 'Entrar na rachadura azul') leva à cena `sonho` (`W.sonho=buildSonho()`, `enterSonho`, imagens de q1 carregadas só aí por `loadDream`/`DREAM_SRC`). Gravidade pela metade só nessa cena (patch em `updatePlayer`), sertão de cabeça para baixo no céu, chuva subindo, trem de Quixadá voando (plataformas que balançam em `updSonho`), juazeiro invertido, Chico Bento × Fabiano e Cordulina × sinhá Vitória conversando (`talkVaqueiros`/`talkMaes`), Conceição, e o Agente Carimbo jogando cartas com o Mandacaru (`talkViloes`: o cacto azul foi presente de 1930). Fim: "chuva de páginas" (`FATOS`, livros `LIVROS` O Quinze / Os dois / Vidas Secas, pegar a página e guardar com AÇÃO via `depositar`) e cena `sonhoFinale` com as duas famílias e a Baleia andando juntas sob chuva de verdade; volta ao cacto com +300 e lamparinas cheias. Saída a qualquer momento: rachadura azul no começo do sonho (x=40, `sairSonho`, desenhada por `drawPortalAt`), que volta ao sertão sem recompensa e zera a chuva de páginas; dá para entrar de novo. NPC com `img` (imagem única) é desenhado em `drawCommon`; `FUGA` aceita `img`. Conquistas `sonho` e `estante`. **Família de Quixadá em estilo desenho animado (14/nov)**: `famMembers`/`famAnim` em `fase-quixada.html` — cada membro com mola própria (atraso e ultrapassagem), pulinho com achatamento, inclinação na corrida, respiração, olhares e manias quando parado, susto com "!" perto de capanga, corações ao comer (`FAM.joy`), achatamento ao apanhar (`FAM.hurtT`), suor e cansaço com força baixa, sombras e poeira nos passos. **Armas do detetive no Sertão (14/nov)**: `ARMAS`/`weaponTick` (no lugar do arremesso fixo em `updatePlayer`), Q troca (`KM`/`KM1` KeyQ, `KM2` KeyU, botão `#tW` ARMA no celular), X usa; HUD `#hArma` (`hudArma`). Papel (padrão); lápis-bumerangue (`updLapis`, vai e volta acertando nas duas passagens; item `L.armas` em cima do caixote da fazenda); regador de cabaça (segurar X, `sprayEffects`: empurra/atordoa capangas, espanta urubus e arribações, murcha xique-xiques do chefe; água `P.water` enche nas cabaças e na cacimba; item no rio, x=5255); dicionário-escudo (dado pelo menino mais velho no fim de `talkMenino`; `P.shield` bloqueia o dano em `damage()` e devolve espinhos, que acertam o chefe); conta certa (`contaCarga` +50% a cada resposta certa no chefe via `chargeConta`; cheia vira a arma `conta`, que lança a conta-bomba `updBomba`/`explodeConta` e abre o livro-caixa na hora). Contra o Mandacaru, golpes enchem `boss.press` (`bossPress`, barra amarela sob a dívida); cheia, ele cambaleia (`stun`) e o livro abre mais cedo. **Gestos, movimento e feira viva (14/nov)**: `say()` (nos dois arquivos) agora chama `talkPulse(q,ex)` a cada sílaba e o retrato se move com `transition` suave em vez da classe `bob`; no Sertão, `TALK`/`npcTalk`/`sheetT` fazem o personagem que fala no mundo (NPCs via `Q2NPC`, soldado, Mandacaru) balançar e inclinar no ritmo da fala, Fabiano tira o chapéu nas exclamações, o soldado aponta; NPCs viram de lado suavemente (`n.fx`, com folga de 22 px) e respiram; `RT`/`FDT` são o relógio real (anda mesmo com diálogo aberto). Baleia: aceleração suave (sem tremer ao virar), arco de pulo nos buracos (`gapArc`), senta e fareja quando o dono fica parado. Quixadá: NPC com balão também gesticula (`__lastBn`). Feira (`feiraInit`/`updFeira`, `L.feira`): carro de boi andando que esconde quem fica atrás (`isHidden`), sino da igreja a cada ~15-21 s que distrai o soldado (`st:'distraido'`, sem visão por 3,6 s) e solta fogos que escrevem palavras do livro no céu (`wordPts`), galinhas que fazem barulho e alertam o soldado se o jogador correr perto, povo andando ao fundo, bandeirinhas e toldos ao vento, e as compras de sinhá Vitória (`startShop`/`comprar`/`fecharCompras`: querosene, sal e chita com 10$000, rapadura como distrator, pergunta do troco via `trechoOv`; conquista `feira`). **Movimento realista (14/nov)**: o cortejo da fuga e do fim do sonho usa `fugaInit`/`fugaUpd`/`drawFuga` — cada um segue o da frente com distância pela largura (`fugaW`), arranca e freia suave (`o.v`), o quadro da folha avança pela distância andada (pé não escorrega; parado = quadro 0), duas fileiras de profundidade (`lane`), sombra no chão; figuras de imagem única só sobem e descem de leve no ritmo do passo, sem pulo. No sonho a ordem é Chico, Fabiano, Cordulina, Vitória, menino, os dois meninos e a Baleia, e os livros somem durante o final (`W.sonho.rainDown`). Gesto de fala com `gest(o,g)`: envelope suave por personagem e aceno lento, sem o tremor de 9,5 Hz (NPCs, soldado e Mandacaru). Passo do soldado ligado à velocidade.

**Fase de ação 3 — Engenho Santa Rosa (14/nov/2026)**: `misterios/caso-originais/fase-engenho.html` (capítulo 3, Menino de Engenho) é gerada por script a partir de `fase-sertao.html` (motor igual; `buildMain`, desenho, história e chefe trocados), com conteúdo em `fase-engenho-dados.js` (`ENGENHO`, com o apelido `SERTAO` porque o motor lê por esse nome). **José Lins do Rego só entra em domínio público em 2028**: nada de citação — `TRECHOS` são resumos e `trechoOv` mostra “(resumo)” e o aviso de que a obra não é de domínio público. Roteiro e prompts de arte no doc “Fase do Engenho Santa Rosa — roteiro e prompts de arte”. Arte em `img/q3/` (recortada das folhas do professor: carlos 430×306×8 — parado, andando, correndo, pulando, agachado, alçapão, cansado, comemorando; cang 227×306×5; trab 280×306×6; cozi 190×306×6; usina 397×426×5; retratos `ret-*`; cenários `bg-chegada`, `bg-canavial`, `bg-rio`, `bg-sombra`; cenas `cine-noite`, `cine-teatro`; HQ `hq1..3` quadrados com `#comic.sq`). A arte “tia Maria” veio como uma cozinheira negra: no livro tia Maria é filha do coronel, então virou “a cozinheira da casa-grande”, sem nome. Regiões (`REG`): chegada 0–950 (porteira com a chave no alto, cozinheira com garapa, varanda com a cadeira de balanço), canavial 950–2720 (cana na frente que esconde, `drawCane`; carro de boi; trabalhadores do eito; marimbondos no lugar dos urubus; cobras-corais no lugar dos xique-xiques; Carlos aponta a pista 4; Antônio Silvino com escolha), casa do engenho 2720–4100 (fundo procedural `drawMoendaBg`, tachos com vapor `Lv.vents` + `hazEngenho`, bolandeira giratória `Lv.wheel`, esteira de bagaço `Lv.conv`, barris rolando no lugar das pedras, escada até a chaminé = pista 2), terreiro à noite 4100–4700 (fogueira; `ouvirTotonha` → teatro de sombras), rio 4700–6450 (a cheia: `flood`, água sobe até G−8, troncos/telhados que a correnteza leva em `Lv.rafts` — tronco afunda se ficar parado —, 3 bichos para salvar nos telhados, Carlos de canoa, chuva e relâmpagos), arena 6450+ (chefe A Usina). Plataformas que se movem: o segmento ganha `dx`/`dy` e `updatePlayer` carrega quem está em cima (`P.onSeg`). Carlos (`BAL`/`updBaleia`/`drawBaleia`, nomes herdados) pega galos-de-campina no alçapão (antes preás), aponta pistas (`kind:'pegadas'`), cansa depois de correr muito (`B.tired`) e joga cana na engrenagem da Usina (`baleiaBite`). Teatro de sombras = cena `sombra` (`buildSombra`, gravidade 0,62, silhuetas `IMG[k+'S']` feitas em `makeSil`, `SIL()`), com o bicho de sombra que persegue (`Lv.chaser`, `drawWolf`) e o alçapão = pista 5 (`ALCAPAO`, polissemia da palavra); Totonha dá o dicionário-escudo. Chefe: glossário rasgado nas placas (`SERTAO.CONTAS` = palavras do engenho), fases 1 brasas, 2 jatos de vapor do chão, 3 pressão máxima; barra “CALDEIRA”. Final: coronel + resumo da usina + Carlos partindo para o colégio (`partida`). Placar `caso_ranking_engenho`, conquistas `caso_conquistas_q3`. `FASES_ACAO` tem `2:'fase-engenho.html'`. `chargeConta` agora aceita desafio do tipo `ligar` (antes quebrava e travava o chefe em `quiz`).

**Fases de ação 4, 5 e 6 (21/nov/2026)** — `fase-saobernardo.html` (cap. 4, São Bernardo: algodoal, cerca de arame que persegue, serraria, escritório com cifra "próxima letra", chefe A Cerca), `fase-salvador.html` (cap. 5, Capitães da Areia: cais noturno, Pedro Bala como companheiro, guarda do mercado/barracas, carrossel giratório, mar e estrela, chefe O Jornal) e `fase-itabira.html` (cap. 6, Alguma Poesia: ladeiras, pedra no caminho, mina, igreja, lampião escondido, caderno de poesia = cena `sombra` "céu do poema" com palavras-plataforma e anjo torto, chefe A Pedra com placas sobre a poesia de 30). Cada uma é GERADA por script (copia a fase anterior e troca blocos; scripts só no scratchpad, não versionados) com conteúdo em `fase-<lugar>-dados.js` (objeto com apelido `SERTAO`, que o motor lê) e arte em `img/q4`, `q5`, `q6`. `FASES_ACAO` do `index.html` agora vai de 0 a 5. Amado e Drummond NÃO são domínio público: só resumos/paráfrases, nenhum verso ou trecho. Placar `caso_ranking_<lugar>`, conquistas `caso_conquistas_q4..q6`. Testadas com Playwright (pistas, cena interna, chefe, final, 0 erros de console). Dica de teste: pista escondida só aparece com a lamparina (segure C) e a caixa de interação precisa encostar no jogador (não ficar dentro de sólido). `LIBERAR_TUDO=true` no `index.html` segue ligado para testes: desligar antes de usar com alunos. Pendentes: modo em trio e aviso de qual detetive caiu no checkpoint; fase secreta "Cidade das Sombras".

**Menino Sorridente e Menina Bravura (22/nov/2026)** — duas crianças originais (arte do professor, folhas de 7 quadros recortadas do canal alfa: `img/q2/menino-sorr.webp` 156×300 e `menina-brav.webp` 162×300, retratos `ret-*-sorr/brav.webp` recortados do 1º quadro) na `fase-sertao.html`, antes da porteira do Mandacaru (x≈6300–6350). `talkCriancas()` dá dicas do chefe (placas, Baleia mordendo a raiz) e uma recompensa única: +1 lamparina e +100 pontos (ou +250 se as lamparinas já estão cheias). Registrados em `SRC`/`SH`/`PERSONAGENS`/`Q2NPC`; no gesto de fala o menino acena (quadro 6) e a menina aponta (quadro 5). Não são personagens do livro.

## Pesquisa ISO 27000 (22/nov/2026)
`informatica/seguranca/pesquisa-iso27000.html` — 20 questões discursivas (Segurança de Sistemas), HTML estático puro no tema escuro da apostila, autosave em `localStorage` (`pesquisa_iso27000_v1`). Envia via `SHEETS_URL` (`config-sheets.js`) com `tipo:"pesquisa"`; o `docs/APPS-SCRIPT.gs` (v4) grava na aba com o nome de `d.atividade` ("Pesquisa ISO 27000"), uma linha por envio com Q1..Q20 + colunas Nota/Observações. Exige colar o script v4 e implantar Nova versão. Card adicionado nos dois lugares (HTML + chunk `informatica-d92fb...js`); a página já tinha 15 erros de hidratação antes, ficou com 16, card não some.

**Links de pesquisa na ISO 27000 (22/nov/2026)** — `informatica/seguranca/pesquisa-iso27000.html`: cada uma das 20 questões ganhou o quadro "Onde pesquisar" (objeto `LINKS` por número de questão, 34 links, `target=_blank rel=noopener`; some na impressão). Fontes: páginas das normas em iso.org (catálogo; o texto completo é pago), resumos do ISO27k Forum (iso27001security.com), notícia da ISO sobre medição, LGPD no Planalto e página de incidentes da ANPD. Todas as URLs foram achadas por busca antes de entrar; a página só mostra o que a norma é, então a instrução na tela pede fontes extras. Ao trocar uma URL, reconferir por busca.

**Chamar a família e pulo em grupo (22/nov/2026)** — `fase-quixada.html`: botão `#bFam` "👪 Chamar família" no HUD (aparece só quando `famOn()`; pulsa dourado, classe `lost`, quando a família está parada a >420 px) e tecla V → `callFam()`: `FAM.callT=6` ignora por 6 s o limite de 650 px e o bloqueio por capanga e anda a 270 px/s; se a distância passar de 900 px, a família é teletransportada para perto. Durante episódios (`FAM.state==='wait'`: Pedro sumido, cabra, Josias) o botão só explica o que falta fazer, para não pular a história. Pulo: em `famAnim`, quando qualquer jogador começa um pulo (`vy` cruza −450) e está a <650 px, cada membro ganha `m.jw` (atraso em escada) e `m.jt` (0,55 s) e salta em arco (`hop` + achatamento) em `drawFamily`. A sombra usa `Math.max(.25,…)` — raio negativo no `ellipse` lança erro.

## Detetive do Vazamento (22/nov/2026)
`informatica/seguranca/detetive-vazamento.html` — jogo investigativo de ISO 27000/segurança (HTML estático puro, tema esmeralda). 5 salas (`SALAS`: Secretaria, Sala dos Professores, Laboratório, Sala da TI, Direção), 3 pistas por sala (círculos dourados sobre o fundo, posições em % no campo `hot` — 20/62, 50/45, 80/60 aprox.; a arte precisa deixar os objetos nesses lugares), 1 pergunta por sala (3 tentativas; 100 pts na 1ª, 50 na 2ª), depois 2 etapas finais com cartas (`CAUSAS` 4 certas + riscos que não causaram + falsas pistas; `CONTROLES`). 13 acertos possíveis (5+4+4). Envia ao Sheets (`atividade:'Detetive do Vazamento'`, só nome/turma/acertos/pct e `abertas:'Pontos: N'`). Progresso em `localStorage` `detetive_vazamento_v1`. Arte opcional em `informatica/seguranca/img/detetive/` (`capa`, `detetive`, `diretor`, `fundo-sec|pro|lab|ti|dir`, todos `.webp`); sem arquivo, o jogo usa degradê + emoji (`onerror` remove a `<img>`). Card em `informatica/index.html` + chunk `informatica-d92fb...js` (9 cards, testado pós-hidratação).

**Família mais natural + leituras guiadas em Quixadá (24/nov/2026)** — `fase-quixada.html`: a família deixou de "quicar como boneco". Em `famMembers` cada membro tem `stride` (46/40/30 px) e o quadro do passo avança pela distância andada (`m.ph += velocidade*dt/stride*π`, pé não escorrega); o quique ao andar caiu de 5/4/10 px para 2,4/2/3,6 px (`amp`), com balanço lateral (`sin(ph)`) e inclinação suave; mola mais amortecida. O pulo em grupo (quando o detetive pula) usa arco suave de 34 px (46 o menino) com agachada na aterrissagem. **Leituras guiadas**: objeto `LEITURAS` (5 resumos comentados: `seca`, `tropeiros`, `cabra`, `josias`, `conceicao`) e `leitura(key)` — janela de parada obrigatória: o aluno lê, a pergunta só aparece depois de `max(8, palavras/5)` segundos, +100 pontos se acertar; o estado vai em `S.leituras[key]` (1 errou, 2 acertou), entra no caderno e o total vai no Sheets (`leituras x/5`). Gatilhos: 1º item da linha do tempo (3 páginas), `findPedro`, fim de `escolhaCabra`, desfecho do Josias, `talkCampo` antes da missão das cestas. **`O Quinze` (Rachel de Queiroz, †2003) NÃO é domínio público (2074)**: os textos são resumos escritos por nós, nunca trechos do livro, e a janela avisa isso. Trechos reais só nas fases com obra em domínio público (Graciliano no Sertão; Machado, Alencar, Gregório de Matos etc. nos próximos casos); se o professor mandar um trecho curto para citação, entra em `LEITURAS` com autor/fonte. `leitura()` espera `state==='play'` antes de abrir, para não empilhar com diálogos.

## Caso 2 — Realismo (26/nov/2026): estilo sépia e duelo do Mestre Ludgero
`misterios/caso-realismo/fase-*.html`: todas as zonas agora têm UI em sépia (CSS recolorido), filtro `color` sépia no canvas (`render`) e chão/caixotes em "gravura" (`drawGroundSepia`, `drawCrate`, helpers `hatch`/`rnd` — bloco `Gravura sépia`, igual em todas as zonas). O lápis do Carimbo foi removido SÓ da Zona 2 (`fase-infancia.html`, `if(false)` no spawn); as outras zonas ainda têm o lápis. Zona 2 ganhou: penas (tecla X/F, botão PENA em toque; `PENS`/`firePena`), baratas patrulheiras (pular em cima ou acertar com pena) e o **Duelo do Mestre Ludgero** (`duel`, `startDuel`, `updateDuel`, `escolaFim`): palmatórias rolantes/arremessadas, giz que cai com sombra de aviso, 6 golpes de paciência e 3 provas-relâmpago com trechos literais do cap. 13 (`DUELQ`; acertar de primeira atordoa o mestre). Vitória libera a 5ª prova (`F.escola`). Busto do mestre = `img/q1/ludgero-retrato.webp` recortado em `buildBust()`; se existir `img/q1/ludgero.webp` (PNG/WebP com transparência, mestre atrás da mesa) ele substitui o busto (`IMG.ludgA`). Pandora ainda tem chão procedural claro (não passou pelo `drawGroundSepia`).

**Desafios originais por zona (26/nov/2026)** — nas 8 zonas do caso-realismo (bras, marcela, coimbra, tijuca, virgilia, quincas, eulalia, marcela-velha) o lápis do Carimbo foi desligado (`if(false&&stampT...`) e as caixas (`PLAT=[]`) saíram; cada zona ganhou um desafio de agilidade ANTES da porta (`F.des`, conta como prova extra: `NP=6`; Zona 1 mostra `/5`). Bloco `/* DESAFIO ORIGINAL DA ZONA */` antes de `Entrada`: `DCFG` (textos), `DES` (estado), `MECH` (mecânica), `startDes/endDes/updDes/drawDes`, gancho `INTER 'des'` (x0 ajustado por `nudge` para fugir de poços/painéis/INTERs), `window.__d` para testes. Durante o desafio os poços são retirados (`PITS.splice`) e devolvidos no fim; o jogador fica preso em [x0,x0+900]; `cpX` é guardado/restaurado. Mecânicas: Zona 1 **swarm** (borboletas pretas são os inimigos; C afasta), Marcela **search** (lanternas varrendo + colunas; o outro amante é Xavier, cap. 14), Coimbra **fall** (livros com sombra), Tijuca **roll** (pedras rolando/quicando), Virgília **dive** (águia mergulha, 5 penas), Quincas **chase** (roda do Humanitismo + batatas), Eulália **tiles** (ladrilhos acendem e queimam), Marcela velha **press** (prensas da gráfica). Pandora (chefe) não foi alterada. Os desafios são código novo, sem arte própria do professor (desenhados em canvas).

**Duelo com Lobo Neves (26/nov/2026)** — `misterios/caso-realismo/fase-virgilia.html`: depois das 6 provas, a porta ('Voltar para casa de madrugada') abre o duelo (`duel`, `startDuel`, `updateDuel`, `drawDuel`, `drawDuelHud`, `winDuel`), **invenção do jogo** (no livro não há duelo, e o próprio Brás avisa isso na fala de abertura). Arena x 3040–3500, chefe em x 3590 com a folha `lobo`. O jogador joga bilhetes (X, F ou botão BILHETE; `BIL`, `firePapel`, `updBil`). Ataques: decreto voando com o número **13** (machuca, pular) ou **31** (inofensivo, +15), referência ao cap. 110; carta anônima caindo com sombra de aviso (cap. 96); a partir de 4 de 8 de vida, investida do Lobo com aviso. Em 6, 4 e 2 de vida abre uma `leitura()` (cap. 58 ambição/carcoma, cap. 110 decretos 13/31, cap. 112 medo da opinião; as três citações foram conferidas contra o texto do `caps.json`): acertar de primeira atordoa e tira mais 1 de vida; errar antes de acertar custa 1 lamparina (mínimo 1). Vitória: +400, `F.lobo`, diálogo final e `startCine()`. Desenho todo em canvas, sem arte nova; prompts de arte própria podem substituir depois. Teste: `scratchpad/t/lobo.js` (segurar a tecla X por ~60 ms, `press` é curto demais para o laço).
**Zona 2 com arte final + mistério (26/nov/2026)** — `fase-infancia.html` agora usa a arte gerada pelo professor em `misterios/caso-realismo/img/q1/z2/` (chave `z_*` em `SRC`, strips descritos em `Z2S`): `ludgero-poses.webp` (10 quadros 267×413: 0 parado, 1 falando, 2 prepara palmatória, 3 arremesso baixo, 4 arremesso em arco, 5 pega giz, 6 joga giz, 7 atingido, 8 atordoado, 9 vencido; escolhido em `drawLudgero` por `duel.pf/pt`, `stun`, `flash`, `won`), `det-luta`/`detf-luta` (12 quadros; só usados em `drawPlayer` por `P.act={f,u}`: 1 pena em pé, 3 pena no pulo, 7 atingido, 10 pisão na barata, 11 comemoração), `barata` (0-3 andando, 4 assustada, 5 esmagada; a arte olha para a ESQUERDA), `menino` (6 poses do Brás menino, ainda sem uso no jogo), mesa, lousa (cenário atrás do mestre), tacho, espadim, porta fechada/aberta (agora em x=3600), caixotes (`cx-baixa/media/alta`, barril), chão em faixa (`chao.webp` ladrilhada em `drawGroundSepia`), palmatória, giz, pena. Todas as funções de desenho têm fallback procedural se a imagem não carregar. Strips foram cortados por vale de alfa (quadros encostados) — se regerar a arte, refazer o corte com a mesma lógica (script ad-hoc, não versionado). **Mistério "A barata na gaveta do Mestre"** (opcional, não conta nas 5 provas): 4 bilhetes escondidos (`BILH`, `INTER` b0..b3 com `need:'lamp'`, desenhados por `drawBilhetes`) trazem declarações; regra "só UMA é verdadeira"; depois do duelo, `gaveta()` pede acusação (3 dicas) e justificativa lógica; solução única = Brás (verificada por força bruta). Tomé e Dionísio são inventados e isso aparece na tela. Recompensa: pontos (250 menos erros), +1 lamparina e ganho narrativo ("NÃO CONFIE EM NENHUM NARRADOR"). Flags em `F.b0..b3`/`F.gaveta` (salvos no checkpoint).

**Arte final dos desafios (27/nov/2026)** — as 8 zonas com desafio (bras, marcela, coimbra, tijuca, virgilia, quincas, eulalia, marcela-velha) agora desenham o desafio com a arte do professor em `misterios/caso-realismo/img/q1/d/` (14 WebP com alfa, recortados das folhas por script ad-hoc não versionado): `borboleta` (6 quadros 180×132), `xavier` (4 quadros 215×304: parado, tosse, andando, olha para trás; olha para a direita), `aguia` (6 quadros 199×204: 0-2 voo, 3 recolhida/aviso, 4 mergulho, 5 subindo), `pedra` (2 quadros 120×120: rolando, quicando), `livros` (3 livros 110×140 + pilha a partir de x=330, 160×~100), `pena`, `roda` (disco 260×260), `toco`, `batata` (4 cartas 126×150), `ladrilho` (3 quadros 171×154: normal, brilho, brasa), `candelabro`, `coluna`, `lanterna`, `prensa` (4 quadros 144×190: erguida, aviso, descendo, no chão). Cada zona faz `Object.assign(SRC,{d*:...})` após `const IMG={}`, usa `dImg(k,quadro,cw,ch,x,y,w,h,rot,alpha,flip)` (NÃO `dI`: já é variável do diálogo) e o `MECH.draw` novo cai em `MECH.drawOld` (desenho procedural) se a imagem não carregar. Hitboxes não mudaram. Marcela ganhou Xavier decorativo perto da sacada e raio de esconderijo 36 px (coluna mais larga). `dGlow` foi copiada para quincas/eulalia.

**Game feel, joalheria e corrida ao cais (27/nov/2026)** — nas 10 zonas de `caso-realismo`, `updatePlayer` ganhou: tolerância de beirada (`P.coy`, 0,11 s), pulo antecipado (`P.jbuf`, 0,13 s), altura variável (soltar o pulo corta `vy` ×0,6; toque curto ≈58 px, segurar ≈111 px), câmera com antecipação (`P.look`, soma `*.6` ao alvo `P.x-CW*.42`), partículas (`PART`/`puff`/`updPart`/`drawPart`, poeira ao correr/pular/aterrissar) e **dash** (Shift ou K, botão `#tS` em toque; 0,17 s a 640 px/s, recarga 0,8 s, um no ar por salto, dá `P.inv` 0,35 s). O patch foi aplicado por script igual nas 10 zonas, então novas zonas copiadas de uma existente já herdam tudo. **Joalheria** (`fase-marcela-velha.html`): o interior existe como modo `LOJA.on` (não é outro `state`): `enterLoja`/`sairLoja`/`updLoja`/`drawLoja` (procedural, sem arte), INTERs com `loja:true` só aparecem lá dentro e os sem a flag só na rua (`nearInter` filtra por `!!it.loja!==LOJA.on`); `updateWorld` retorna cedo dentro da loja. Entrada em x=1750 da rua; `inveja` (700), `frango` (470) e `placida` (870) agora acontecem no interior; extra opcional `vitrine` (`F.vit`, +30). **Cais** (`fase-coimbra.html`): o 'Embarcar de volta ao Rio' agora chama `startPier()` (corrida de 18 s +4 s por falha, barris rolando `PIER.bar`, buracos que custam 2 s em vez de lamparina, navio que se afasta e prancha que sobe) e só ao chegar em x≥3470 abre `startCine()`; nunca bloqueia o aluno (cada falha dá mais tempo). Teste: `window.__p={PIER,startPier}`.

**Caso fechado — protótipo na Zona 1 (27/nov/2026)** — `fase-bras.html`: as leituras viram provas de um mistério ("por que o luto no enterro de Brás foi tão pobre?"). `CASO`/`CASO_NOME` (4 provas: `dedic`, `amigos`, `fala`, `disc`), `provaLeitura(id,cfg,hl)` envolve `leitura()`: acerto de 1ª guarda a prova (`F.cl[id]=2`); erro marca `F.cl[id]=1` ("prova borrada"), o narrador avisa e o aluno relê o trecho com `<mark>` (`hl`) e responde de novo (`cfg.re`, 30 pts); novo erro custa 1 lamparina (mínimo 1) e a prova é recuperada mesmo assim — nunca bloqueia. `caderno()` (tecla N, botão `#bCad`) lista as provas; `veredito()` roda no INTER `hipo` antes do delírio: escolher 2 de 4 (certas: `amigos`+`disc`), dica após cada erro, na 3ª tentativa revela; recompensa `max(100,400-100*erros)`; `F.vered`. Só citações conferidas de Machado (domínio público). Teste: `scratchpad/t/caso.js` (`__t` expõe `provaLeitura/caderno/veredito`). Próximo: replicar nas outras zonas, cada uma com mistério de solução única. Cuidado: ao envolver `leitura({...})` em `provaLeitura(id,{...},hl)` o fecho é `}},'hl')` — uma `}` a mais quebra o script inteiro (a página nem inicia).

**Caso fechado na Zona 2 (27/nov/2026)** — `fase-infancia.html`: mesmo sistema da Zona 1, agora gerado pelo molde `scratchpad/d/casolib.py` (`apply(arquivo, cfg)`, não versionado; a config traz `prova`/`nome`/`pergunta`/`conclusao`/`certas`/`fecho`/`nota`/`dicas`/`calls`/`subs`/`anchor` e vira o objeto `CASO_CFG` no JS). Mistério: "quem pagava pelas maldades do menino Brás?" — 5 provas (`ped`, `tacho`, `cavalo`, `espadim`, `escola`), certas = `tacho`+`cavalo` (as duas vítimas escravizadas; as outras falam de tese, egoísmo e ingratidão). Veredito roda em `escolaFim` antes de `F.escola=true`. O enigma da gaveta continua separado e opcional. Ao envolver `leitura({...})` o fecho correto é `}},"hl")` — o molde já foi corrigido (antes gerava `}}}` e quebrava o script).

**Caso fechado nas Zonas 3 a 9 (27/nov/2026)** — mesmo sistema (`CASO_CFG`, `provaLeitura`, `caderno`, `veredito`), gerado em lote por `scratchpad/d/zs.py` + `casolib.py` (não versionados; o molde insere o veredito no começo do `act` do INTER `porta` e expõe `provaLeitura/caderno/veredito/CASO` em `window.__t`). Mistérios (certas entre parênteses): Marcela "quanto custou o amor de Marcela?" (`asno`+`contos`); Coimbra "como Brás cuida da própria imagem?" (`almo`+`volta`, desculpa e esconder o erro); Tijuca "como Brás sai sem culpa?" (`borb`+`adeus`); Virgília "o que governa o caso?" (`aguia` ambição + `beijo` hipocrisia; 5 provas); Quincas "para que serve o Humanitismo?" (`frango`+`placida`, sofrimento alheio); Eulália "quem age para os outros verem?" (`intencao`+`desconsolo`); Marcela velha "o que mudou e o que ficou?" (`bexigas`+`lucro`). Todas citam só trechos de Machado já presentes nas leituras. Pandora (chefe) ainda não tem caso fechado — é o lugar natural para um veredito final que junte as provas de todas as zonas. Os testes (`scratchpad/t/casoz.js zona k1 k2 k3 w1 w2`) usam cfg falsa para validar o encanamento; os call sites reais foram validados por `node --check` e por checagem de ids contra `CASO_CFG.prova`.

**Transições entre zonas (27/nov/2026)** — `misterios/caso-realismo/transicao.js` (módulo compartilhado, `window.Trans={fim,chegada,zonas,idx}`), carregado por `<script src="transicao.js">` logo depois de `config-sheets.js` nas 10 fases. `ZONAS` lista arquivo/capítulo/título/subtítulo na ordem do hub (Pandora tem `chefe:true`; títulos conferidos contra `caps.json`). `fim()` é chamado no fim do `fim()` de cada fase (`if(window.Trans)Trans.fim();`): lê o `#ov .panel` (título e parágrafos; tira "Em construção"), monta a "página" de pergaminho `#trans` com resumo, pontos, trilha de 10 bolinhas (de `found.zN`), próximo capítulo e botões (Próxima zona / Jogar de novo / Arquivo; na Pandora, Voltar ao Arquivo). Ao avançar, som de página (WebAudio) + virada CSS e `sessionStorage.caso_trans_para`; `chegada()` na zona seguinte mostra o cartão "CAPÍTULO <romano>" por ~4 s (ou clique). Respeita `prefers-reduced-motion`. Perfil (nome/turma/gênero) fica em `localStorage caso_realismo_perfil` e pré-preenche `#iN/#iT/#gF`. Zona nova: acrescentar em `ZONAS` e incluir o script + o gancho no `fim()`.

**Livro de fechamento e trilha de época (27/nov/2026)** — o fim de cada zona (`startCine`/`drawCine`) deixou de desenhar o barco no cais: agora `Trans.cine(ctx,cine,dt,CW,CH,fimCb)` (em `transicao.js`) mostra um livro aberto à luz de vela (página esquerda = capítulo/título da zona via `ZONAS`; direita = as `cine.lines` escritas aos poucos; no fim a página vira e funde no pergaminho de `Trans.fim`). Espaço/Enter/clique pula. O `drawCine` antigo ficou como `drawCineOld` (fallback se `transicao.js` não carregar); as falas continuam sendo as de `startCine` em cada fase. **Música**: `misterios/caso-realismo/musica.js` (`window.Musica`) — trilha ORIGINAL de salão do séc. XIX sintetizada em WebAudio (violão dedilhado + baixo + flauta de choro + eco), sem arquivo de áudio, em 3 estilos (valsa 3/4, polca 2/4, habanera/tango brasileiro 2/4) com transposição e andamento por zona (`PECAS`: bras valsa 80 bpm, infância polca 128, marcela habanera, coimbra valsa, tijuca valsa lenta, virgília habanera, quincas polca, marcela-velha valsa lenta, eulália valsa muito lenta, pandora habanera sombria). Liga ao primeiro `audio()` da fase (clique em Começar) e acompanha `setMute`; pausa com a aba oculta. Para zona nova: acrescentar em `PECAS` e incluir `<script src="musica.js">` depois de `transicao.js`. Teste: `scratchpad/t/cine.js <fase.html>`.

**Impacto, livro de verdade e índice das zonas (27/nov/2026)** — (1) `misterios/caso-realismo/impacto.js` (`window.Impacto`), carregado depois de `musica.js` nas 10 fases: envolve `updatePlayer/updateWorld/render/drawPlayer/hit/fall/addPts` SEM mexer na lógica das fases e reage a eventos que já existem. Hit-stop (0,04–0,11 s) + câmera lenta curta + zoom de impacto (copia o canvas aumentado) + clarão colorido + anel de choque + fagulhas/papéis ao levar dano, cair ou em qualquer pico de `shake` (+0,12) — então golpes novos do tipo `shake=...` ganham o efeito de graça; combo de coleta (`addPts` em sequência dentro de 2,8 s; ≥3 dá bônus de até +25 e o tom sobe), achatar/esticar do detetive no pulo/aterrissagem, linhas de velocidade no dash, batimento vermelho com 1 lamparina. `localStorage caso_impacto='0'` desliga; `prefers-reduced-motion` tira hit-stop/slow-mo. Teste: `scratchpad/t/imp.js`. (2) O cine de fim de zona (`Trans.cine`) agora é o próprio livro: capa de couro com título dourado → abre → dedicatória real ("Ao verme que primeiro roeu as frias carnes do meu cadáver…") → página do capítulo impressa (cabeçalho corrente, capitular vinho, texto aparecendo, fita marcadora, papel com manchas) → carimbo "Capítulo restaurado" (chama `Impacto.fx`) → página vira para o pergaminho. `CN.OFF=3.8` s de introdução antes das falas de `startCine`; Espaço/clique pula primeiro a abertura, depois o resto. Números de página são decorativos. (3) `misterios/caso-realismo/index.html` virou um Índice de livro: anel de progresso, botão "Continuar a leitura" (próxima zona não restaurada, avisa progresso salvo), trilha tracejada com 10 nós clicáveis, linhas com pontilhado e selo "RESTAURADO · pts", fita 🔖 na próxima, Pandora destacada como chefe. Lê `caso_realismo_v1` (`found.zN`, `zonas`) e `caso_realismo_prog_<fase>`. Zona nova: acrescentar em `ZS` no índice.

**Arte final do Caso 2 (28/nov/2026)** — o professor gerou no ChatGPT os cenários e as folhas que faltavam; foram ligados assim (tudo com fallback para o desenho em código se a imagem não carregar). **Duelo** (`fase-virgilia.html`): `bg-duelo.webp` (jardim noturno) troca o cenário enquanto `duel.on||duel.won` (`drawBGImg`), o portão e a casa procedurais somem nesse período (`noDuel` em `drawFigures`), `lobo-luta.webp` (6 quadros de 350×340, **todos olhando para a esquerda**, âncora = centro das pernas, desenhado sem flip: 0 guarda, 1 investida, 2 arremesso, 3 atingido, 4 atordoado, 5 derrotado; `duel.th` marca o arremesso) e `duelo-itens.webp` (decretos 13/31, carta, bilhete; retângulos em `DI`). `drawDuel` agora também desenha o Lobo derrotado (`duel.won`). **Cais** (`fase-coimbra.html`): `bg-cais.webp` só durante `PIER.on`, `navio.webp` (sobe/some com `f`), `cais-barril.webp` (barril girando), `cais-gaivota.webp` (gaivota ambiente); a locanda e o almocreve somem na corrida. **Joalheria** (`fase-marcela-velha.html`): `bg-joalheria-int.webp` **espelhada** (a porta de fundo fica à esquerda e serve de saída: INTER `lojaout` x=205, `vitrine` x=95, entrada P.x=235), Marcela atrás do balcão da arte (o trecho do balcão é redesenhado por cima dela com `clip`). **Pandora**: `chao-pandora.webp` (faixa emendada sem costura por cross-fade) em `drawBGproc`, que é onde ela desenha o chão (não usa `drawGroundSepia`). **Caderno de provas**: `caderno-icones.webp` (sprite 4×128: lupa, tinteiro, pena, carimbo) via classes `.ci` nas 9 zonas com caso fechado (lupa no título e no botão, pena = prova guardada, tinteiro = borrada, carimbo = caso fechado). Salvos mas **ainda sem uso**: `bg-gamboa.webp`, `bg-casinha-int.webp` (bons para a casa do Dom Casmurro), e das folhas de itens as joias, o balcão, a vitrine e a prancha. **Processo**: o ChatGPT desenha o xadrez "transparente" DENTRO da imagem (arquivo opaco) e devolveu folhas com rótulos; o recorte foi por flood-fill do cinza/branco a partir da borda (+ remoção de bolsões brancos, +1 px de erosão) e, para o Lobo, por chroma key verde. **Para novos pedidos de arte: pedir "fundo verde chapado #00B140, sem xadrez e sem sombra"** — recorta limpo; e uma folha só por personagem (cada pose sai maior). Revólveres no Lobo foram recusados de propósito (jogo escolar). Testes: `scratchpad/t/duelo2.js`, `cais3.js`, `loja2.js`, `pand2.js`, `cad2.js`, `all2.js` (as 10 zonas sem erro; o 404 de `ludgero.webp` é opcional e já esperado).

**Veredito final da Pandora (28/nov/2026)** — `fase-pandora.html`: depois da 3ª rodada do chefe, `await veredito()` roda antes de `startCine()`. Pandora pede 3 de 9 zonas (`VZ`, uma frase-conclusão por zona) que provem a tese "Brás faz os outros pagarem e sempre se absolve". As que servem (`ok:1`): infância, Coimbra, Tijuca, Quincas (3 de 4 bastam); as outras 5 têm `por` com o motivo de não servirem. Erro 1 explica a zona errada, erro 2 dá dica, no 3º envio revela (nunca bloqueia). Pontos: `max(150,450-150*erros)` + 20 por zona com caso fechado. Cada zona grava no início do `fim()` em `localStorage caso_realismo_provas` → `{<fase>:{v:F.vered,c:provas guardadas}}` (as cartas mostram "caso fechado / zona jogada / não jogada"). Zona nova: acrescentar em `VZ` e gravar do mesmo jeito. O chefe (3 rodadas) não mudou. Teste: `scratchpad/t/vered.js`.

## Caso 3 — O Julgamento de Capitu (28/nov/2026)
`misterios/caso-casmurro/` (HTML estático puro): `index.html` (motor, canvas 960×540 + tribunal em DOM com busto SVG de Bentinho), `dados.js` (`CASMURRO`: 14 provas `EV`, 4 `CENAS`, 6 `RODADAS`, `VEREDITOS`, `APOIAM`/`NAO_APOIAM`, `REPLICA`, `QUIZ` de 5), `musica.js` (habanera original), `img/capa.webp` (capa feita em HTML/SVG, render Playwright), `professor.html` (guia BNCC, plano, gabarito). Save `caso_casmurro_v1`; envia ao Sheets no fim (atividade, nome, turma, pontos, veredito, quiz). Detetive reaproveita os sprites de `../caso-originais/img/q1/`.
Fluxo: 4 cenas de plataforma (fantasma+lamparina, patrulha+esconderijo, caminhante+pulo, ressaca) → 14 provas com citações reais de Machado (ortografia atualizada, conferidas no PDF de 1899 do Unicamp via WebFetch; Gutenberg não abre pelo proxy) → interrogatório estilo tribunal (pressionar/apresentar prova, fé do júri 5, dica após 2 erros, rodada recomeça se zerar; nunca bloqueia) → veredito com 3 provas de defesa → réplica → quiz. **O tribunal é invenção do jogo** e a tela avisa. Cap. XCIX foi descartado por referente incerto: não usar sem reconferir.
Contradições por rodada (índice da fala em `ts`): R1 lacuna[1]; R2 oblíqua[0]+dissim[2]; R3 enterro[1]; R4 imitacoes[1]; R5 foto[1]; R6 otelo[0]+cafe[2]. O id `oblíqua` tem acento (funciona como chave).
Teste: `window.__t` (`TR`, `S`, `D`, `tryEv`). Script `scratchpad/t/casm4.js` parte de 14 provas salvas e roda tribunal→quiz (0 erros); no Playwright, caixas de diálogo `position:fixed` têm `offsetParent` nulo (use `isVisible`), e avance falas com Enter. Render headless é lento (25–50 s por cena). Hub: card nº 3 no array `CASOS`; "Arquivo lacrado" virou nº 4.

## Caso 4 — O Caso do Cortiço que Cresce (28/nov/2026)
`misterios/caso-cortico/` (HTML estático puro), gerado a partir do motor do Caso 3 por script (`scratchpad/b/build.py`, não versionado): `index.html` (motor: cenas em canvas + "Mesa de Redação" em DOM), `dados.js` (`CORTICO`: 14 provas `EV`, 4 `CENAS`, 7 `MATERIAS`, 3 `TESES`, `SUPORTE`/`NAO`, `REPLICA`, `QUIZ` de 5), `musica.js` (polca), `img/capa.webp` (capa HTML→Playwright), `professor.html`. Save `caso_cortico_v1`; Sheets `atividade:'Caso 4 · O Cortiço'`.
**Mecânicas novas**: perigo `rocks` (pedra com sombra de aviso, `updRocks`/`drawRocks`), lavadeiras (`walker`), ronda de João Romão atrás de barris (`patrol` + `escuro`), incêndio (`wave` com tema `fogo`); temas `pedreira/lavanderia/noite/fogo` em `drawBG`. **Mesa de Redação** (`mesaStart`/`materia`/`gzProva`/`gzConceito`/`gzImprime`/`gzCapa`): relógio de 60 s por matéria (`MT`), prova → conceito, "paciência do editor" (3 por etapa; zerou = o editor reescreve e segue, nunca trava), dica após 2 erros ou relógio zerado, bônus de tempo até +60, manchete impressa e primeira página no fim; depois tese (`vStep1`, 3 opções embaralhadas), defesa com 3 provas, réplica, quiz.
**Fontes e direitos**: Aluísio Azevedo é domínio público. O professor enviou o PDF integral (ed. Ática 30ª, Biblioteca Virtual do Estudante, via `/mnt/user-data/attachments/...o-cortico.pdf`); `pdftotext` + busca com espaços normalizados conferiu TODAS as citações e deu o capítulo de cada uma (romao/bertoleza/furto/viva I, medo II, acordar III, rita VII, jeronimo IX, dinheiro e policia X, pombinha XII, raca XV, cabeca XXII, fim XXIII). Uma citação vinda de fonte secundária estava errada ("ao dinheiro" → "o dinheiro"): sempre conferir contra o texto integral. Passagens racistas do narrador (prova `raca`) entram com leitura crítica explícita. A prova `fim` agora é citação real (alforria falsa + abolicionistas com o diploma, cap. XXIII), não resumo.
Teste: `window.__t` (`GZ`, `materia`, `mesaStart`); `scratchpad/t/cort2.js` roda mesa→tese→quiz (0 erros), `cort1.js` roda as 4 cenas. Hub: card nº 4; "Arquivo lacrado" virou nº 5.

## Personagens em cena e espaços de arte — Casos 3 e 4 (28/nov/2026)
Motor compartilhado `misterios/personagens.js` (`window.Pers`: `init/enter/update/draw/balloons`, hook `Pers.onMeet`) + dados por caso em `personagens-dados.js` (`window.PERS_CASO = {base, lista:[{id,nome,cena,x,look,falas,dica,escala}]}`). Caso 3: 10 entradas (Bentinho velho, Capitu menina/adulta/praia, José Dias, Dona Glória, Escobar, Sancha e Sancha de luto, Ezequiel); Caso 4: 10 (João Romão pedreira/fogo, Bertoleza, Machona, Miranda e Miranda barão, Jerônimo, Rita Baiana, Firmo, Pombinha). Aparecem na cena de `cena` (id de `CENAS`), balão de fala em canvas (digita, cicla as `falas` a cada ~4 s, linha 🔎 `dica` com o conceito de leitura) quando o jogador chega a <260 px, sem pausar o jogo; 1ª aproximação (<150 px) mostra o toast "Personagem: X" e grava `S.pers[id]`. **Falas são paráfrases/invenções do jogo, nunca trechos** (aviso acrescentado em `D.aviso` dos dois casos). Gancho no motor (idêntico nos dois `index.html`): `Pers.enter(SC,G)` em `startScene`, `Pers.update` no laço, `Pers.draw` antes de `drawPlayer`, `Pers.balloons` antes de `drawGhosts` (fica por cima do escuro).
**Arte opcional, ligada e com reserva**: `img/personagens/<id>.webp` (folha horizontal de 4 quadros 256×384, fundo transparente, olhando para a direita; quadro 0 parado e 1 falando, 2 e 3 reservados — `frames`, `alt`, `olha` ajustam por personagem); sem arquivo, `fig()` desenha uma figura de reserva (saia, lenço, cartola, bigode etc. por `look`). Cenários: `img/bg-<cena>.webp` (≥960×540, piso em y≈470, rola em paralaxe) substitui o desenho procedural (`drawBG` virou wrapper de `drawBGproc`; `SRC['bg_'+id]` criado a partir de `D.CENAS`). Tudo testado com imagens falsas (apagadas). Lista completa de prompts para o ChatGPT (fundo verde #00B140, uma folha por personagem, nomes de arquivo): `misterios/ARTE-CASOS-3-4.md`. Teste: `scratchpad/t/pers.js <caso> <chave_save> 4` (teleporta o jogador ao lado de cada NPC e fotografa o balão).
**Bug antigo corrigido de passagem**: `drawGhosts` lançava `createRadialGradient` não-finito durante o diálogo de abertura da cena dos fantasmas (cx/cy só nascem em `updHaz`); agora `if(g.cx==null)continue`.

## Melhorias dos Casos 3 e 4 (28/nov/2026): game feel, trechos no cenário, resumo e toque
- **Dash + impacto**: `misterios/impacto-casos.js` (adaptado do `caso-realismo/impacto.js`; envolve `updPlayer/updHaz/render/drawPlayer/hurt/pts`): hit-stop, câmera lenta, zoom, clarão, anel, fagulhas de papel, combo de coleta (+bônus), esmagar/esticar, rastro e linhas no dash, batimento com 1 de fôlego (`fe===1`). `localStorage caso_impacto='0'` desliga. Dash no motor (`updPlayer`): Shift/K ou botão `#tS` (»), 0,17 s a 640 px/s, recarga 0,8 s, um por salto (`P.dOk`), invulnerável durante (`P.dsh>0` em `hurt`). Cena concluída agora tem carimbo animado (`.carimbo`) + `Impacto.fx`.
- **Trechos do livro no cenário**: `misterios/trechos.js` + `<caso>/trechos-dados.js` (`TRECHOS_CASO`: 13 do Casmurro, 12 do Cortiço). Cada `t` é **substring exata** da `cita` conferida de `D.EV[id]` e o `cap` bate (validado por script `scratchpad/vt.js`; ao acrescentar trecho, rodar a mesma checagem). Placas/molduras/faixas a G−355 (acima dos balões dos NPCs), apagadas de longe, acendem a <260 px; <170 px por 1 s = "lido" (`S.trechos['cena|x']`, toast, ✓). Nos cenários escuros só se leem com a lamparina.
- **Resumo de aprendizagem**: `misterios/resumo.js` (`Resumo.html(D,S,conversa)`, `Resumo.dados`, `Resumo.ligar`): provas guardadas com capítulo, conceitos dominados (viu TODAS as provas que os trazem) x a rever, provas que ficaram de fora com a dica, quiz com as perguntas erradas (`S.quizErr`), trechos lidos, 3 perguntas para conversar em sala e botão "Imprimir meu relatório" (CSS `@media print` isola `#ov`). O Sheets recebe `Aprendizagem: {provas,total,dominados,aRever,faltam,trechos}` em `abertas`.
- **Bug de toque corrigido nos dois casos**: `#touch button{bottom:3%}` vencia `#tD/#tC{bottom:20%}` por especificidade e o container não tinha altura, então ▼, ☀ e E ficavam empilhados e sobrepostos aos outros; agora `#touch{inset:0}` e as regras são `#touch #tX`. Layout testado em 740×360 com toque emulado (todos os botões dentro da tela).
- **Pendente**: citações do Dom Casmurro só conferidas em partes no PDF de 1899 (Unicamp via WebFetch); o ambiente não alcança Gutenberg/Wikisource/domínio público, então a conferência palavra por palavra exige o PDF/TXT enviado pelo professor. Envio ao Sheets testado só com `fetch` mockado (payload correto).


## Caso 5 — O Índio de Papel (Romantismo indianista, 28/nov/2026)
`misterios/caso-guarani/` (HTML estático puro), copiado do motor do Caso 4 por script ad-hoc (não versionado): `index.html`, `dados.js` (`INDIANISTA`: 18 provas `EV`, 4 `CENAS`, 7 `MATERIAS`, 3 `TESES`, `SUPORTE`, `NAO` gerado por função no fim do arquivo, `REPLICA`, `QUIZ` de 5), `musica.js` (valsa), `personagens-dados.js` (11 NPCs), `trechos-dados.js` (13), `professor.html`, `img/capa.webp` (HTML→Playwright). Save `caso_indianista_v1`; Sheets `atividade:'Caso 5 · O Índio de Papel'`. Hub: card nº 5; "Arquivo lacrado" virou nº 6. Arte opcional: `misterios/ARTE-CASO-5.md`.
**Cenas (uma por obra)**: `serra` (O Guarani, perigo `wave` = cheia), `praia` (Iracema, `patrol` = Irapuã, sem cartola), `taba` (I-Juca-Pirama, escuro, `walker` sem bacia), `mata` (Os Timbiras, `rocks`). Temas novos em `drawBGproc`: `serra`, `mata`, `taba`. Tese central: o Indianismo idealiza o índio (cavalaria, alegoria, final trágico, olhar de fora); "admirar é o mesmo que retratar?". Obras em domínio público (Alencar †1877, Gonçalves Dias †1864).
**Citações conferidas** (WebFetch no texto integral, limite ~125 caracteres por trecho): O Guarani, Iracema e Os Timbiras pela Biblioteca Virtual do Estudante (projetos.uel.br/bibliotecacomum/bc-texto/obras/bv000135 / bv000136 / bv000117 .pdf); I-Juca-Pirama pelos *Cantos* (Leipzig, 1860) no Projeto Gutenberg (ebook 74854), com **ortografia atualizada** (pae→pai, gloria→glória, Tymbira→Timbira, maldicto→maldito), avisada na tela. O Guarani também foi cruzado com o PDF da UnB. Cuidado: o 1º resultado de uma busca disse que "Sentado em sítio escuso descansava" abria o Canto Primeiro de Os Timbiras, mas o PDF abre com a Introdução ("Os ritos semibárbaros dos Piagas"); só entraram versos reconferidos. Para citar mais, rodar a mesma checagem (`scratchpad/vt.js` adaptado: cada `t` é substring de `D.EV[id].cita` e o `cap` bate). O ambiente não alcança Gutenberg/Wikisource/UEL por `curl` (proxy 403), só por WebFetch.
`misterios/trechos.js`: placa mostra "cap. X" só para algarismo romano; outros rótulos ("Canto IV", "Introdução") aparecem como estão.
**Próximos do Romantismo** (já combinados com o professor): Caso 6 urbano (A Moreninha, A Viuvinha, Lucíola, Senhora, Memórias de um Sargento de Milícias), Caso 7 social (O Navio Negreiro, A Escrava Isaura, Os Miseráveis — Hugo é francês, só traduções em domínio público), Caso 8 regionalista (Inocência). Só citação conferida; senão resumo avisado.

## Casos 6, 7 e 8 — Romantismo urbano, social e regionalista (29/nov/2026)
`misterios/caso-urbano/` (Caso 6, **O Preço do Amor**: A Moreninha, Memórias de um Sargento de Milícias, Lucíola, Senhora; 14 provas, 4 cenas, 6 matérias, save `caso_urbano_v1`), `misterios/caso-social/` (Caso 7, **O Verso e o Grilhão**: O Navio Negreiro, A Escrava Isaura, prefácio de Os Miseráveis; 11 provas, 3 cenas, 7 matérias, `caso_social_v1`) e `misterios/caso-regional/` (Caso 8, **A Honra do Sertão**: Inocência; 9 provas, 3 cenas, 7 matérias, `caso_regional_v1`). Todos são cópia do motor do Caso 5 (`caso-guarani/index.html`) com o texto específico trocado por script (`scratchpad/g/build.py` + `data6/7/8.py`, não versionados): o conteúdo vive em `dados.js` (objeto `URBANO`/`SOCIAL`/`REGIONAL`, com `NAO` já calculado), `trechos-dados.js`, `personagens-dados.js`; `musica.js` só muda a peça de `index.html` em `PECAS`; capas em `img/capa.webp` (HTML→Playwright); prompts de arte em `misterios/ARTE-CASO-6/7/8.md`; guias em `professor.html` de cada pasta. Hub: cards nº 6, 7 e 8 em `CASOS`, "Arquivo lacrado" virou nº 9, links do professor na seção "Para o professor". Único ajuste no motor: o perigo `ghost` agora aceita `h.msg` (`hurt(h.msg||...)`).
**Citações**: só texto lido de fato em edições digitais abertas (UEL/Biblioteca Virtual do Estudante, Gutenberg, culturagenial) por ferramenta de leitura com resumidor — NÃO por download direto, então vale conferência pontual na edição da escola (avisado em `D.aviso` e no guia). Valores em dinheiro de Senhora foram deixados de fora (o resumidor trouxe "cruzeiros", anacrônico). Capítulos incertos viram rótulo textual ("Terceira parte", "Final do livro"). A Escrava Isaura: ortografia atualizada (annos→anos, máos→maus etc.). Os Miseráveis: só a abertura do prefácio em francês é citada; a tradução na dica é livre do jogo e está avisada. Taunay, Macedo, Almeida, Alencar, Bernardo Guimarães, Castro Alves e Hugo: domínio público. Para citar mais, conferir de novo (cada `t` precisa ser substring de `cita`; o build falha se não for).
**Cenas e perigos** (todos já existiam): Caso 6 = ilha (`quintal`, `walker`), rua do Vidigal (`noite`, `patrol`), salão de Lucíola (`sala`, `ghost`), sobrado de Aurélia (`escritorio`, `rocks`); Caso 7 = navio (`praia`, `wave`), fazenda (`quintal`, `patrol` com o capataz), sarau (`sala`, `ghost`); Caso 8 = estrada (`serra`, `wave`), casa de Pereira (`quintal`, `patrol`), noite do desenlace (`noite` escuro, `walker`). Teste: Playwright com `window.__t` (`startScene`, `collect`, `mesaStart`, `vStep1`, `quiz`) e `fetch` mockado: os 3 casos fecham do início ao fim, 0 erros de console (só a fonte do Google, bloqueada no sandbox). Caso 7 trata de escravidão: aviso de representação nos prompts de arte e na tela inicial.

## Achados e Desaparecidos — jogo do menino de fogo (28/nov/2026)
`jogos/achados-desaparecidos/index.html` — ideia do Kelvin, pedido do professor. Plataforma em canvas 960×540, arquivo único, sem imagens (tudo desenhado em código), HTML estático puro. O menino de fogo (Fogo) busca 5 amigos elementais: Mizu/água (Japão, chefe Gênio de Água), Lenho/madeira (Nordeste, Menina de Grama), Prata (China, Menino de Metal), Duna/areia (França, Menino da Lua), Fulgora/raio (EUA, Menina de Ímã). Fases geradas por seed (`gen(m)`), mundos em `MUNDOS`; cada chefe tem padrão próprio em `updBoss` e fica tonto (`vuln`) para levar fogo. Fantasmas tracejados do que sumiu (água, troncos, prata, castelos de areia, raios) ganham cor quando o mundo é libertado. Progresso em `localStorage achados_menino_fogo_v1`. Curiosidades só com fatos gerais. Teste: `window.__g` (`startLevel`, `dmgBoss`...). Falta card em `jogos/index.html` (HTML + chunk).

## Servidor 2026 e Casos 9–11 — virada glitch e pós-modernismo (29/nov/2026)
**Servidor 2026** (`misterios/realidade.js`, `window.Realidade.play`): módulo único, usado por TODOS os casos de motor compartilhado (3 a 11). Ao reunir todas as provas e abrir o índice, a tela dá um "glitch" (`startGlitch`, snapshot do `#cv`, fatias deslocadas, RGB e ruído) e entra num mundo de blocos estilo Roblox (obby: pulo duplo, bugs patrulhando, plataformas que balançam, chat que rola, placar de jogadores, badges). Cada portal dourado = 1 par "trecho original x situação de hoje" (`pares[]` em `<caso>/realidade-dados.js`, objeto global `REAL_CASO`): pergunta de 3 opções (100/50/25 pontos, nunca bloqueia, dica após 2 erros, revela na 3ª), depois a saída rosa abre a pergunta de fechamento (`fecho`) e um glitch de volta. **Botão "Pular o servidor" sempre visível** (z-index acima dos painéis). Nada de "hoje" é real: avisado na tela (`aviso`); `obra`/`rotulo` mudam o rótulo do trecho (nos casos de obras protegidas vira "RESUMO DO EPISÓDIO"). Gancho no motor de cada caso (idêntico, aplicado por `scratchpad/patch_real.py`, idempotente): `entrarReal()` antes de `function indice(){`, card "★ Servidor 2026" + disparo automático (`window.__realAuto`, 900 ms) dentro do `indice()`, scripts `../realidade.js` e `realidade-dados.js` depois de `../resumo.js`, e `Servidor2026: pts/acertos` no payload do Sheets. Salva em `S.real = {pts, acertos, pulou}`; só soma a diferença de pontos ao repetir. Testes: `window.__rl` (`pl`, `portals`, `exitP`, `phase`, `done`, `pts`); `scratchpad/g/real.js <caso>` percorre tudo (erra uma e acerta, cai no vazio, pula na 2ª visita; 0 erros). **O mundo é gerado por seção de 900 px (3 modelos: chão com vão, plataformas móveis, bug patrulhando)**; o bug fica a ≥90 px do portal, senão reaparece em cima dele e o quiz nunca abre.
**Casos 9, 10 e 11 (obras COM direitos autorais: SÓ resumos, nenhum trecho ou verso)**: `caso-periferia` (A Voz de Quem Não Tinha Voz: Quarto de Despejo + Torto Arado; 10 provas, 3 cenas, var `PERIFERIA`), `caso-poetas` (A Pedra, a Rosa e o Retrato: Drummond, Cecília Meireles, João Cabral; 9 provas, `POESIA45`) e `caso-prosa` (A Língua que Mergulha: Guimarães Rosa + Clarice Lispector; 9 provas, `PROSA45`). Gerados por `scratchpad/g/build.py` com `C['resumo']=True` (EV com `tipo:'resumo'`, `cita` = resumo do jogo, `cap` = autor/obra; `trechos-dados.js` vazio; avisos e guia do professor trocados). NÃO usar `VOZ` como nome de `const` do caso: o motor já tem `const VOZ` (vozes de bip). Nenhuma fala inventada é atribuída a pessoa real (Carolina, poetas): os balões são de personagens fictícios ou ficcionais (Belonísia, Bibiana, Zeca Chapéu Grande) e dizem "(personagem inventada)". Os resumos foram escritos de memória do que é consenso sobre cada obra (sem consulta a texto integral): vale conferência do professor, principalmente detalhes de Torto Arado. Hub: cards nº 9–11, "Arquivo lacrado" virou nº 12; `ARTE-CASOS-9-11.md` com instruções de arte opcional.

**Checkpoint visível e aviso de queda na dupla (26/dez/2026)** — nas 6 fases de ação (`fase-quixada/sertao/engenho/saobernardo/salvador/itabira.html`), bloco `/*COOPCP*/` depois de `respawn()`: `drawCheckpoints()` desenha um poste com lampião (apagado até alguém passar pelo gatilho `cp`; aceso e maior no checkpoint ativo), `cpFx(tr)` mostra "🏮 checkpoint · NOME" na dupla, `morreu(q)` (chamado em `damage(true)`) soma `MORTES[q.id]`, mostra o banner `#morto` "☠ NOME caiu! · quedas: A n · B n", atualiza `#hDupla` ("Ana ☠1 e Beto") e um rótulo flutuante "☠ voltou"; dano comum mostra "ai! −1 lamparina" sobre o jogador (`avisoJog`, empilhado e sem repetir). As quedas vão no Sheets (`abertas`: "Quedas Ana 1 · Beto 0 · …"). Quem cai volta para perto do parceiro se ele estiver no chão; se ninguém estiver, volta ao checkpoint. Patch idempotente aplicado por script (scratchpad, não versionado); fases novas copiadas de uma existente herdam tudo. Pendente: modo em trio.

**Arte realista nas fases 2–6 (26/dez/2026)** — 17 pranchas do professor (fundo verde #00B140) recortadas por script ad-hoc (não versionado) para `misterios/caso-originais/img/real/*.webp`: folhas de quadros iguais alinhadas pelos pés e centradas pelo corpo (`detetive`/`detetive-f` com 17 quadros: 0–4 corrida, 5 parado, 6 e 15 subir escada, 7 pulo, 8 queda, 9 aterrissar, 10 prepara papel, 11 lança, 12 dano, 13 lamparina, 14 parada (ela)/cópia (ele), 16 agachar; `capanga` 8 quadros: 0 parado, 1–3 andando, 4 bengala, 5 golpe, 6 dano, 7 vira tinta; o capanga novo, como o antigo, olha para a ESQUERDA e é virado quando `e.dir>0`), mais personagens (fabiano, vitoria, menino1/2, soldado, baleia, mandacaru, menino-sorr, menina-brav, carlos, cang=silvino, trab, cozi, pedro-bala, guarda), retratos `ret-*`, objetos e a esteira/bolandeira/serra/engrenagens. `SH` de cada fase foi recalculado como `s_antigo × altura_em_pé_antiga / altura_em_pé_nova`, então o tamanho na tela e as caixas de colisão não mudaram. Corrida agora `%5`, escada `?15:6`, agachar (↓ parado no chão) = quadro 16, andar do capanga `[1,2,3,2]`; `SH.detF` separado do masculino. Lamparina (`lampada` → `real/lamparina`) é desenhada em 24×42 (retrato), não 36×26. Engenho: bolandeira (`IMG.bolan`, gira por código), esteira estática com bagaço animado por cima, engrenagens (`drawGear` usa `engrG/engrP`); São Bernardo: serras (`IMG.serraI`). Salvador: `sold`=guarda azul, `bala`=Pedro Bala, retrato `ret-guarda` (ampliado do quadro 6, mais borrado). Fabiano no Sertão: `PERSONAGENS.vaqueiro` sobrescrito para `img/real/ret-fabiano.webp` só na fase. **Quixadá não mudou** (xilogravura), só ganhou `xilo-trilho-v2` (espelhado, sem costura). Pandora usa `pandora-flecha-v2` (`flechaDraw`). Limitações: Mandacaru e Fabiano são ampliados (~1,3–1,8×, arte nativa tem ~240 px); escada reaproveita quadros de corrida; páginas escritas à mão e vinha-grama ainda são as antigas; cenário do sonho no Sertão e Menino Sorridente/Menina Bravura usam retratos antigos. Para recortar de novo: chroma por dominância do verde (g−max(r,b), rampa 40→22), desmistura do verde na borda e modo "mesh" (limiar mais frouxo, sem desmistura) para gaiola/cadeira/engrenagens; luz verde da lanterna vira âmbar (`warm_glow`).

**Ajustes finos da arte realista (26/dez/2026, PR #66)** — `fabiano.webp` e `mandacaru.webp` refeitos das folhas GRANDE (resolução nativa; `SH.fab`/`SH.mand` recalculados para manter o tamanho em tela e as colisões). O capanga novo **olha para a DIREITA na arte**: o pipeline o ESPELHA (fica virado para a esquerda como a arte antiga) e o `sheet(...,e.dir>0)` existente o vira para a direita; capturas andando e golpeando nos dois sentidos conferidas (bengala aponta para o detetive). Ganhou contorno quente de ~3 px (`rim` em `build.py`, só no capanga) para destacar no escuro de Salvador. `xilo-trilho-v2` agora é emenda direta com mistura de 24 px (sem espelho). **Ganchos opcionais** (bloco `/*GANCHOS-ARTE*/` nas fases 2–6, `loadOpt()`; arquivos ausentes só geram 404 silencioso de sonda): `img/real/detetive-real-D.webp` e `detetive-f-real-D.webp` (4 quadros iguais lado a lado, escalada de costas; usados quando `P.climb`), `paginas-real-v2.webp` (2 páginas lado a lado → `IMG.pag1/pag2`), `ret-guarda-real.webp` (Salvador), `ret-menino-sorr-real.webp` e `ret-menina-brav-real.webp` (Sertão); em `jogos/achados-desaparecidos` o `KIT.vine` tenta `img/kit/vinha-grama-v3.webp` antes de `vinha-grama`.

**[REMOVIDO em 27/dez/2026 — ver "Sem trio, trole justo e atalho de teste" no fim]** **Modo trio (26/dez/2026)** — nas 6 fases de ação a tela inicial (só em teclado, escondido em toque) ganhou "3 jogadores (mesmo teclado)": `NPJ` (1–3) além de `COOP` (true com 2 ou 3), `PLAYERS[2]` com `id:2`, `#pl3/#nm3/#pkG3`. Teclas (`KM2T`, `KM3`, `route`): jogador 1 WASD + Espaço/F/G/E/Q; jogador 2 setas + `.` ou 0 (pular), `,` ou 1 (papel), M ou 2 (lamparina), `/`, 3 ou Enter (ação), N ou 4 (arma); jogador 3 I J K L + H (pular), Y, U, O, P. Com 2 jogadores as teclas continuam as de antes (`KM2`). Cores `corJog(q)`: dourado, turquesa, rosa; o 3º usa `hue-rotate(95deg)` (o 2º, 185deg; detetive ela não é tingida); rótulos de nome se empilham quando os detetives estão juntos. Câmera, subir na cabeça, queda/checkpoint, quedas no Sheets (`(trio)`) já eram genéricos sobre `PLAYERS`. Em teclado comum o ghosting pode barrar combinações de muitas teclas: não é bug do jogo. Teste: `scratchpad/t/trio.js <fase>` (clica `#pkMode [data-v=3]`).


**Arte final dos ganchos: retratos, páginas, vinha e escalada (27/dez/2026)** — as últimas 6 pranchas do professor (fundo verde #00B140) foram recortadas com o mesmo pipeline (scratchpad, não versionado: `lib.py`/`layout.py`/`gen2.py`) e ligadas aos ganchos de `/*GANCHOS-ARTE*/`. **Retratos** (busto, 513 px de altura como os outros `ret-*`): `img/real/ret-guarda-real.webp` (Salvador, `soldado`), `ret-menino-sorr-real.webp` e `ret-menina-brav-real.webp` (Sertão, `sorr`/`brav`); NÃO vale para o Soldado Amarelo do Sertão. **Páginas**: `img/real/paginas-real-v2.webp` (2 células iguais, rasgada | inteira, sem palavras de propósito) vira `IMG.pag1/pag2` (canvas de 240 px de altura, `__real=1`) e `pagImg(k,x,y,w,h)` as desenha em pé, mantendo a proporção; partículas continuam usando `p.s`. **Vinha**: `jogos/achados-desaparecidos/img/kit/vinha-grama-v3.webp` (522×570, só o verde de fundo removido, folhas intactas); a colisão (`w:46`, `h:30*grow`) não mudou. **Escalada de costas** (4 quadros: mão direita, passa, mão esquerda, passa): `img/real/detetive-real-D.webp` e `detetive-f-real-D.webp` nas fases 2–6 (gancho opcional `detD/detFD`) e `img/q1/xilo-detetive-D.webp` / `xilo-detetive-f-D.webp` em Quixadá (entram em `SRC`, mantêm a xilogravura). Cada quadro foi escalado para que a altura **chapéu→sapato** seja igual à do detetive em pé (197/224 px nas folhas reais, 196/222 nas xilo; a mão levantada não conta) e centrado pelo corpo (`body_cx`), por isso `SH.detD/detFD` usam o mesmo `s` do detetive em pé. Quadro = `floor(-P.y/18)%4`: só muda quando ele sobe/desce e fica parado se ele para no meio; o tingimento por jogador (`ctx.filter` de `alt`) já está ativo antes do `sheet`, então vale para dupla e trio (a detetive não é tingida, como no resto). **Corrida de carregamento corrigida**: `loadOpt()` agora roda DEPOIS do `Promise.all(SRC)` (antes as páginas novas eram sobrescritas pelas antigas em `pag1/pag2` no Sertão) e devolve uma Promise. Sertão, São Bernardo e Salvador não têm escadas nas cenas atuais (`ladders:[]`), por isso o teste de escalada nelas injetou uma escada em `Lv.ladders`. Testes (scratchpad `ladder.js`, `dlg.js`, `pag.js`, `grama3.js`, `mand.js`): escada em Quixadá, Engenho e Itabira (1, 2 e 3 jogadores, masculino/feminino, desktop e toque 740×360): subir, parar no meio (quadro e y não mudam), descer, sair no topo; diálogos com os 3 retratos; coleta de página; luta da Menina de Grama jogada com teclado real (8→0 em ~20 s, vida intacta).

**Arte de objetos e interativos (27/dez/2026, PR #67)** — 15 pranchas do professor (verde #00B140; `sb-algodao-frente` e `salvador-cacos` em azul #0000FF) recortadas por script ad-hoc (scratchpad, não versionado: chroma por dominância do verde, `dkey` sem erosão para a cerca, silhueta 100% preta para a sombra, faixas = [normal | espelhada]) em `misterios/caso-originais/img/real/`: `poste-checkpoint-real` (2 quadros: apagado/aceso; halo da lâmpada removido, brilho desenhado em código), `img/q1/poste-checkpoint-xilo` (Quixadá), `engenho-torre-chamine`, `engenho-fogueira` (4 quadros, alternam em `RT*4`), `bg-engenho-casa` (faixa espelhada, paralaxe `camX*.35`), `sombra-plataformas` (só variantes 1 e 2; a 0 vira bloco preto), `sombra-bicho` (6 quadros, olha para a DIREITA), `sombra-chao`, `sb-cerca-arame`, `sb-caldeira`, `sb-algodao-frente` (`drawBandaAlg`, canvas `BAC` com bordas suaves), `itabira-lascas`/`-esteira`/`-pedra`, `salvador-cacos`/`-caranguejo` (4 quadros), `sertao-galinha` (6 quadros). Bloco `/*ARTE-OBJ*/` nas fases 2–6: `fitC` (cabe no retângulo sem deformar, base alinhada), `cropC` (recorte central com borda suave), `artPost(k,i)` chamado no início do `onload` de `loadOpt()`. **Cuidado**: `makeSil()` (Itabira/Salvador) roda DEPOIS do `loadAll` e sobrescrevia `IMG.cobra/galo`; agora só substitui se `!(IMG.x&&IMG.x.__real)`. `drawCheckpoints` tem ramo de arte (150 px, 168 no ativo). Colisões não mudaram (a arte se ajusta à caixa).
**Caso 2** (`misterios/caso-realismo/img/q1/d/`): `casorealismo-poste` (2 quadros 200×504), `-porta` (2 quadros: fechada/aberta por `F.porta`), `-tabuleta` (503×505; marcas/✓ desenhados por código sobre o papel), `-coletaveis` (6 ícones: página, livro, moeda, flor, bilhete, folha). Bloco `/*ARTE-C2*/` em 9 zonas (`cOk`, `cPosteDraw`, `cColDraw`; chaves `cPoste/cPorta/cTab/cCol` no `SRC`): `dPost` (largada apagada; meta ou único poste aceso), `drawRasuras`, `drawPages` (marcela/coimbra = moeda com giro, tijuca = flor, virgília = bilhete, demais = página) e a porta em x=3500 de Quincas, Eulália e Marcela velha. Tudo cai no desenho antigo se a imagem não carregar. Continuam em código por serem cenas próprias da história: placa "DESCER" (Tijuca), casinha "CASA" (Virgília), bandeira (Coimbra/Marcela), duelos. Quixadá e Pandora conferidas em tela (família, telegrama, Mocinha, chefe) sem erro.

**Arte do Caso 2 e ajustes (27/dez/2026, 2ª leva, PR #67)** — novas em `caso-realismo/img/q1/d/`: `casorealismo-placa` (seta de madeira; texto "DESCER" por código, Tijuca x=3500), `-casa` (Virgília; plaquinha "CASA" por código, janela da porta acende com `F.porta`), `-portao` (Virgília x=3200; chave por distância ao verde, não por dominância, senão as barras verdes somem), `-lago` (Tijuca x=2600), `-janela` e `-quadro` (Tijuca, a borboleta continua por cima), `-bandeiras` (4 quadros: coimbra 0–1, marcela 2–3, alternam a ~2,2 Hz; Coimbra/Marcela x=3500). Chaves `cPlaca/cLago/cJan/cQuad/cCasa/cPortao/cBand` em linha `/*ARTE-C2B*/` após `cPoste`. `cColDraw` agora faz halo mais fraco e contorno/linhas de texto por código no ícone de página (índice 0), senão virava retângulo branco em Quincas/Eulália. `salvador-cacos-v2.webp` (tábua com cacos) substitui a v1 (mesmo `cropC`, colisão igual). Sertão: galinhas 46→74 px e agora desenhadas em `drawFeiraFront` (na frente dos caixotes). Duelos de Virgília/Cais já usavam folha (`lobo-luta`, `duelo-itens`, `navio` etc.): só as barras de HUD seguem em código. Teste de celular (740×360, toque) das 6 fases: checkpoint apagado/aceso e botões dentro da tela, 0 erros; Quixadá: cabra, Josias, telegrama e missão das cestas abrem e cabem na tela (o erro `goat.gone` aparece só se chamar `escolhaCabra()` sem a cabra existir).

**Piloto de agilidade e astúcia em Quixadá (27/dez/2026, PR a partir de `modo-trio`)** — `misterios/caso-originais/fase-quixada.html`, bloco `/*ESQUIVA-MALA-TROLE*/` antes do laço (`/* LOOP */`), arte em `img/q1/xilo-trole-detetive(.f).webp`, `xilo-mala-disfarce.webp`, `xilo-trilho-obstaculos.webp` (chave `trole/troleF/malaD/trobs` no `SRC`). (1) **Esquiva**: Q (dupla J1 Q, J2 O ou 5, trio J2 5/', J3 B; botão ROLAR em toque), `P.dgT` 0,3 s de rolamento a 540 px/s, recarga `P.dgCd` 0,75 s; `damage()` retorna cedo durante a rolada e chama `dodgePerfect()` (câmera lenta `slowT`, +50, conquista `esquiva`, uma vez por rolada). A câmera lenta escala o `dt` em `frame()`. (2) **Mala-disfarce**: três vigias `Lv.guards` (`mkGuard`, sem lógica de inimigo comum) em duas zonas, 2700–3250 e 5140–5650 (`inMalaZone`); segurar ↓ no chão vira mala (`P.mala`: parada = mala fechada, andando = pernas, 85 px/s, sem pulo nem papel). Cone de visão `GR` 250 px; mala andando em vista enche `sus` a 0,9/s, fora da mala a 1,3/s (1 = pego, vira capanga comum via `convGuard`); com `sus`>0,45 o vigia investiga e, a menos de 70 px, `malaAsk` abre a pergunta de registro/argumento (`MALAQ`, 3 situações, 3 respostas embaralhadas; certa = +150 e vigia cego `blind`; errada = reação engraçada + `convGuard(g,true)`, capanga tropeça 1,2 s e persegue com `e.chase`/`e.sp`). Removidos os capangas comuns em [2760,2950], [4330,4700], [4580,4760] e [5240,5380] (o trole e os vigias os substituem). (3) **Trole desgovernado**: cena à parte (`TR`, estado `'trole'`, `drawTrole`/`updTrole`) disparada por `trTrigger()` quando a família já saiu (`FAM.state==='gone'`) e alguém passa de x=4300; termina em x=4770 (checkpoint). Obstáculos por estágio (`trStage`, `trGen`): bode/malas/pedra = pular; galho/cancela = abaixar; ← freia, → acelera; X joga papel (cada jogador, recarga 0,9 s) e destrói o obstáculo. 3 desvios (`TRQ`, só fatos da `TIMELINE`/`LEITURAS`): resposta certa = trole 22% mais lento, estágio mais curto e 3 páginas (+30); errada = 22% mais rápido, estágio longo e denso; o texto explicativo (`e`) vem sempre. Batida = quadro de susto, −30 pontos, sem perder lamparina; após 3 tombos aparece "Pular o trole". Capanga perseguidor no último estágio bate na cancela final. Duração medida: ~50 s (caminho errado) a ~57 s (certo), mais as leituras. Em toque o trole fica em TX=430 para não ficar atrás do direcional. Resumo do professor: `PLUS` (esquivas, desvios certos, tombos, mala certa/total) entra na tela final e no Sheets (`abertas`). Teste com Playwright: `window` globais `TR`, `PLUS`, `PLAYERS`; forçar `FAM.ep.mocinha=true;FAM.state='gone'` e teleportar para x=4350 dispara o trole; guarda B/C em x≈5300–5590.


**Sem trio, trole justo e atalho de teste (27/dez/2026, PR a partir da `main`)** — (1) **Modo trio removido** das 6 fases de ação (botão, 3º nome/gênero, `PLAYERS[2]`, `NPJ`, `KM2T`/`KM3`, tingimento do 3º jogador e todos os textos): sobram 1 jogador e a dupla com as teclas da dupla (`KM1`/`KM2`; em Quixadá `KM2` ganhou Numpad5/O para a esquiva). Ranking ou progresso salvos por trio continuam abrindo: `renderRank` só lê `nomes`/`dupla`. (2) **Trole de Quixadá (`fase-quixada.html`, bloco `TROLE DESGOVERNADO`)**: o pulo agora é medido em **distância**, não em tempo (`TJ.L`=360 px de trilho, duração entre 0,7 e 1,9 s, pico 190 px, memória de aperto 0,14 s) e a colisão é mais justa (`trZ`: meia-largura = `hw*.62+22`); a velocidade nunca cai abaixo de 190 px/s (`TJ.vmin`) nem passa de 620 (`TJ.vmax`), mesmo freando, no Fácil e logo depois de um tombo (tombo = ×0,75). Varredura física (190–620 px/s × bode/malas/pedra): sempre há janela de aperto de ≥168 px (≥0,33 s); antes não havia janela abaixo de ~290 px/s. Trilho certo: espaçamento ×1,12, 4 obstáculos, mais lento (×0,78) e com páginas; errado: ×0,92 de espaçamento, 6 obstáculos, ×1,22. (3) **Desvios sem janela**: a pergunta é uma faixa no alto do canvas (`trDrawBand`) com as duas respostas em chips; o trilho se divide (`trRail`, ▲ cima / ▼ baixo, com cartaz e placas de resposta) e o trole anda a `TJ.vf`=150 px/s sem obstáculos. Escolha: ↑/↓, botões ▲▼ do celular, toque no chip ou no trilho (listener `pointerdown` no `cv`); dá para trocar até a alavanca. Sem escolha o trole para 90 px antes da alavanca (`f.wait`) e espera. Fases do desvio em `R.fk.ph`: `pre` (obstáculos) → `ask` → `post` (explicação em faixa com o trole andando; `trResolve`, trole segue o trilho escolhido via `R.yo`) → próximo estágio. Tempo para ler até o trole parar, medido: Fácil 16,7 s, Normal 11,5 s, Difícil 9,3 s (`TREAD` 15/10/8). O trole inteiro agora dura ~1m30 (Difícil) a ~2m15 (Fácil). (4) Celular: textos citam PULAR/▼/PAPEL/ROLAR em vez de teclas; `Continuar` da mala e `Subir no trole` ficam num rodapé fixo (`.acts.stick`). (5) **Atalho de teste**: `fase-quixada.html?teste=1` abre o menu 'Testar esquiva / mala-disfarce / trole / Fase completa' (escolhe dificuldade e 1 ou 2 jogadores): vai direto ao ponto (x 330, 2640, 4350 com `FAM.state='gone'`, ou início), sem abertura; `Storage.setItem` só deixa passar `caso_opcoes`, todo `fetch` POST é bloqueado e `registrar` não grava ranking (`TESTE`). Link 'Testar as novidades de Quixadá' só em `professor.html`. Testes em `scratchpad` (não versionados): varredura física, 18 combinações de dificuldade×caminho×freando/acelerando com robô, execuções reais com teclado e toque (desktop 960×540 e celular 740×360), dupla nas 6 fases, 4 itens do menu: 0 tombos, 0 erros.

**REGRA DO PROFESSOR — foco nas aulas (28/dez/2026)** — Nos casos de mistério literário (`misterios/`) só entra o que nasce do livro estudado, da época, do lugar ou do conteúdo da aula, e que ajude a história do jogo a andar. Isso vale para qualquer pedido, inclusive ideias divertidas fora do tema (personagens inventados, dimensões, animais, salas secretas). Antes de criar algo novo, pergunte-se: que livro, fato ou habilidade de leitura isto ensina? Se não houver resposta clara, NÃO implemente: explique com gentileza, ofereça uma versão ligada ao livro e só faça depois que o professor confirmar. Ideias livres, sem ligação com as aulas, cabem em `jogos/achados-desaparecidos/`.

**Retirados a pedido do professor (28/dez/2026)** — menino-baú (6 fases de ação) e dimensão da nostalgia (Itabira): as fases voltaram à versão do PR #70, com os homens de tinta da Brigada da Censura nos lugares de antes. Também não entram a duna secreta (PR #73) e o gato Heino (PR #74) do Caso 8. Não recolocar sem pedido expresso do professor.

**Caso 12 — A Estrada dos Retirantes, crossover (28/dez/2026)** — `misterios/caso-retirantes/`: motor próprio (`jogo.js`, canvas 960×540, NÃO usa o motor compartilhado dos Casos 3–11), textos do roteiro aprovado em `dados.js` (`RETIRANTES`), trilha sintetizada em `musica.js` (`Trilha`), `professor.html`. Seis cenas em `CEN[0..5]` (encruzilhada, estação/Chico, conta/Fabiano+Baleia, rio/Severino, rádio/Macabéa, fogueira), cada uma devolve `{musica,up(dt),des(dt),auto()}` (`auto` é só para os testes). Dupla: mesmo teclado no computador; no celular, passam o aparelho. `?teste=1` abre o menu de cenas sem salvar nem enviar. Save `caso_retirantes_v1`; álbum de personagens em `album_personagens_v1` (`{chave:{nome,obra,autor,ano,frase,caso}}`), feito para os próximos crossovers. Sheets: `Caso 12 · A Estrada dos Retirantes`. Arte do Gemini em `img/` (folhas alinhadas pelos pés; `objetos.webp` = 9 quadros 179×182; `retratos.webp` = 9 quadros 329×330) e sprites reaproveitados de `caso-originais/img/real/`. **Direitos autorais:** só *Vidas Secas* é citada; as outras três obras entram com resumo e falas criadas, com aviso na tela.

**Nova dinâmica dos Casos 3 a 11 — "o vilão escreve a fase" (28/dez/2026)** — aprovada pelo professor em Capitu ("deixando com essa mesma dinâmica"). Motor único em `misterios/manuscrito/motor.js` + `estilo.css`; cada caso tem `manuscrito.html` (casca igual) e `manuscrito-dados.js` (`window.MANU`: `cfg` com vilão, medidor, arte e 4 `atos`; `FR` frases-obstáculo; `PAG` 9 páginas; `CONV` 4 conversas; `DUELO`; `CONTRA`; `FINAIS`). O aluno **risca** (`sup:1`) e enfrenta o resto (`sup:0`). Uma habilidade por caso: 3 suposição, 4 generalização, 5 idealização, 6 interesse disfarçado, 7 eufemismo, 8 preconceito, 9 rótulo, 10 sentido figurado, 11 pensamento × ação. Atos: 0 vigia e parceiro, 1 disfarce e escuta (`chao` = altura do piso), 2 corrida, 3 duelo; modo sem fim; níveis `SV.dif` n/d. Modificadores por ato em `mod`: `cai`, `balanco`, `escuro`. `?teste=1` libera tudo sem salvar nem enviar. Sheets: `atividade` = `cfg.caso · cfg.titulo`. O hub e `/jogos/` abrem o jogo novo; a investigação antiga continua em `index.html` de cada caso. Citações: só as já conferidas em `dados.js`; Casos 9 a 11 têm direitos autorais, só resumo. Caso 7: sem piada com a escravidão. **Falta levar a dinâmica** às fases do Caso 1, ao Caso 2 e ao Caso 12, e criar os livros novos (Policarpo Quaresma, Os Sertões, Macunaíma, Úrsula, Gregório de Matos).

**Caso 13 — O Requerimento, Policarpo Quaresma (28/dez/2026)** — `misterios/caso-policarpo/`: primeiro livro novo já nascido no motor `misterios/manuscrito/motor.js` (não há investigação antiga; `index.html` só redireciona; `cfg.volta`/`voltaT` levam ao Arquivo). Vilão inventado: Doutor Despacho, a burocracia; habilidade: riscar **enrolação** (linguagem que esconde quem decide) e enfrentar o fato. Citações em `dados.js`, conferidas na edição digital da UEL/Bibvirt; não citar nada fora dali sem conferir. Arte do Gemini em `img/`. `bg-ilha.webp` tem 1360 px (400 espelhados à esquerda) porque o duelo desenha o fundo a partir do x=400: assim a lua não aparece duas vezes.

**Onde está Madame Rasura? (28/dez/2026)** — `jogos/madame-rasura/`: perseguição por épocas inspirada na dinâmica dos jogos de detetive dos anos 80 e 90 (só a dinâmica: personagens próprios; nunca usar nomes ou visuais de personagens com dono). Ideia do professor: cada obra com um jogo próprio. `jogo.js` = perseguição (rota de 3 lugares, horas, mandado pela figura de linguagem, devolver o objeto); `duelo.js` = `dueloSatira(U,H,fim)`; `fuga.js` = `travessia(H,fim)`; `dados.js` = `SUSP`, `LUG` (54 destinos; `jogo:'duelo'|'fuga'|'macunaima'|'bilac'|'tribunal'|'repente'|'sertoes'|'simbolos'`), `OBJ`, `VERSOS`, `MEM`. Parada nova = arquivo próprio com a assinatura `(H,fim)`, `jogo:` em `LUG`, entrada em `PAR` (`jogo.js`) e `<script>` no `index.html`; o botão de teste e o sorteio (menos jogadas primeiro, `SV.vez`) saem sozinhos. `macunaima.js` = `heroiMacunaima` (plataforma com 4 formas, `PALAVRAS`, `GIGANTE`); `bilac.js` = `oficinaBilac` (blocos de sílabas; `SILABAS` só com palavras iniciadas por consoante, sem elisão, e `RIMAS` oxítonas). `tribunal.js` = `tribunalLabia` (`TRIB`: frase furada + prova + falácia); `repente.js` = `desafioRepente` (`SEXTILHAS`: sílabas poéticas já com elisão, sete por verso; conferir a escansão ao criar outra); `sertoes.js` = `saidaSertao` (turnos; regras puras em `window.SERTAO`; todo mapa novo de `MAPAS` precisa ter a saída conferida por busca em largura); `simbolos.js` = `torreSimbolos` (`SIMB`; de *Ismália*, só a primeira estrofe, sem encenar a morte). `H.nota(freq,dur,vol)` toca uma nota. Obras ainda protegidas: só pistas e paráfrases, nunca trechos. Em obras sobre a escravidão, quem age vem de dentro da história (nunca salvador de fora) e a violência não vira diversão. `?teste=1` solta as paradas e não envia à planilha. **Mapa (28/dez):** `viajar()` desenha `img/mapa-brasil.webp` (1100×825, 19 px por grau, `PX(k)`), com os pinos de `C.ops` afastados por `espalha`; **destino novo em `LUG` precisa de entrada em `window.GEO`** (`[lon,lat,ano]`, em `dados.js`). `parada(j,f)` cria o botão `#sair` (continuar, pular com −10h, capa) e chama `H.mata` para desligar laços e teclas: toda parada com laço define `H.mata`. `H.timbre` = sons da torre. O rodapé de `.duel` tem folga para o `#sair`. Testar em 1366×607, 720×560, 390×780 e 780×360.

**Madame Rasura — um jogo dentro de cada livro (29/dez/2026)** — `jogos/madame-rasura/`: `livros.js` (`triagem` = mesa de cartas reutilizável, `autosDeBento`, `cadernoRomao`), `livros2.js` (`vidasSecas`, `diarioCarolina`), `alienista.js` (`casaVerde`), `bandeira.js`/`drummond.js`/`cecilia.js` (coletâneas; motor comum `window.coletanea(cf,sv,H,fim,op)`, com `EST` = poemas, `MALA` = ligação final, `ult` = poema que abre depois de dois). Coletânea nova: arquivo com `EST` + `MALA`, entrada em `COL` e `PAR` (`jogo.js`), destino em `LUG` e `GEO`. Progresso em `SV.band/drum/ceci`. **Direitos:** Machado, Aluísio e Graciliano (este desde 2024) são domínio público; Bandeira, Drummond, Cecília e Carolina Maria de Jesus NÃO: só paráfrase e frases do jogo, com aviso. Arte do Gemini em `img/livros`, `img/drummond`, `img/ceci`. Testado por robô em 1366×607 e 740×360.

**Madame Rasura — enigmas, loja e Caderno ENEM (29/dez/2026)** — `enigmas.js` (`ENIG[destino]=[enigma, o que ensina]`; **todo destino novo em `LUG` precisa de um**), `caderno.js` (`CADERNO[chave de PAR]` = página + questão inédita, 1ª alternativa é a certa; `REPERT` = treino de repertório), `bonus.js` (dock Capa/Poemas/Bônus/Pular, bolsa, loja, dicas `DIC` por fase, Caderno). Nas fases, use `H.pausa(f,ms)` em vez de `setTimeout` para textos longos (cria o botão “Seguir”), `PECAS.pergunta` (só a 1ª pergunta aparece; as outras vão para `SV.pend`) e `H.gasta` (respeita a capa dura). O relógio lento age dentro de `PECAS.laco`. Dossiê da toca em `SV.toca`. As questões são inéditas: não chamar de questão do ENEM.

**Madame Rasura — painel das obras na capa (30/dez/2026)** — pedido do Marcos: a capa É o painel; tocar numa obra abre a fase direto (`OBRAS` em `jogo.js`: título, autor, o que o aluno faz; `joga(k)`). A perseguição ficou como cartão no fim. Nome pedido uma vez (`comNome`). Fase nova: acrescentar em `OBRAS` além de `PAR`. Testar sempre com o celular em pé (360×740), que é como o Marcos abre.

**Sala virtual (30/dez/2026)** — `sala/`: `index.html`+`aluno.js` (aluno), `professor.html`+`professor.js`, `sala.js` (comum), `catalogo.js` (atividades do portal; atividade nova entra aqui), `manifest.json` (app próprio, sem service worker). O servidor é a planilha: `docs/APPS-SCRIPT.gs` v9 (redação = pergunta com `r:1` e textos em `m`; `editar`/`apagar`; `sala/temas.js` é gerado de `TEMAS` do `enem.html`; `lancar` = notas em papel, sem respostas; `SALA_PERIODOS` do .gs aceita bimestre, mas o site só mostra trimestres, que é o que as duas redes do Marcos usam; notas em `salaNotas_`/`salaAbaNotas_`, uma aba "Notas …" por turma; coluna nova sempre no fim de `SALA_ABAS`; arquivos em `salaAnexar_`, pasta "Sala Virtual" no Drive, aba Sala Arquivos) (`tipo:"sala"`, `SALA_ALUNO`/`SALA_PROF`); só vale depois que o Marcos cola e implanta **Nova versão** (passo a passo em `docs/SALA-VIRTUAL.md`). A página confere `?sala=1` antes de enviar, porque a versão antiga gravaria lixo em Resultados. Senha do professor só nas propriedades do script: nunca no repositório. `servidor-teste.js` é gerado (cópia do .gs com planilha imitada) e serve ao `?teste=1`: mudou o .gs, atualize a cópia. `config-sheets.js` guarda no aparelho o resultado de cada atividade para a entrega.

**Temas de redação revisados (30/dez/2026)** — em `enem.html`, tema com `rev:1` tem os 3 textos motivadores conferidos na fonte (`fonte` e `url` em cada texto): ia, dv, evasao, telas, cyberb, publinf, clm, saneamento, racismo, anf; segunda leva: sm, fk, inclusao, pcd, informal, lgpd, exclusaodigital, viodomestica, transito, moradia; terceira leva: docente, mob, pobreza, obesidade, burnout, cotas, hidrica, lixoeletronico, semteto, linguasindigenas; quarta leva: env, sus, cuidado, afro, patrim, ind, escolar, iagen, rural, dengue; quinta leva: lgbt, crimorg, paternidade, acolhimento, prisional, refugiados, criativa, esporte, solidao, adocao. Os 50 estão revisados. O antigo tema sobre suicídio foi trocado por `acolhimento` (saúde emocional na escola), a pedido do professor: não recolocar. Tema novo sem `rev:1` mostra um aviso ao aluno. Ao criar ou revisar: dado resumido com palavras próprias, lei copiada do planalto.gov.br, nada de fala anônima, e acertar as `dicas` que citam os textos. `sala/temas.js` é GERADO de `TEMAS` (`[título, textos, 1=conferido]`, conferidos primeiro).

**Consertos gerais (30/dez/2026)** — as 25 imagens embutidas em base64 no `enem.html` agora são arquivos em `assets/img/questoes/enem/q-<hash>.jpg|png`, com caminho absoluto (`/assets/...`) e os mesmos bytes; a página passou de 2,8 MB para 1 MB. Imagem nova de questão: salvar nessa pasta, não embutir em base64. Sem `loading="lazy"`, para não sair em branco na prova impressa. Em `misterios/caso-originais/index.html`, `LIBERAR_TUDO=false`: cada capítulo abre depois do anterior (`true` só para teste do professor).
**Planilha da Sala (30/dez/2026)** — a Sala usa uma planilha própria do professor: o endereço é `SALA_URL`, em `sala/endereco.js`. Os demais envios do portal seguem em `SHEETS_URL`. Conferir a versão: abrir o endereço com `?sala=1`.

**Sala do aluno no menu (30/dez/2026)** — link `/sala/` no menu de `index.html`, `informatica/`, `portugues/`, `jogos/` e `misterios/`, e o botão do alto da capa virou "Entrar na Sala" (no celular ele é o único item visível do topo). Capa e Informática são hidratadas: o link está também nos chunks `index-*.js` e `informatica-*.js`.

**Avisos no celular (30/dez/2026)** — Web Push sem Firebase: `docs/APPS-SCRIPT.gs` v10 cria a chave VAPID (P-256 em BigInt, em `SALA_VAPID`), assina e envia com `UrlFetchApp`, sempre fora da trava (`salaRecado_` põe na fila, `salaDespacha_` manda). O aviso sai sem texto; `sala/sw.js` busca o recado (`acao:'recado'`). O `sw.js` da Sala não tem `fetch` nem cache, de propósito. A tela só mostra os avisos se a planilha devolver `avisos` (chave pública): com a v9 nada muda. Conferir a assinatura com `crypto.verify` do node (ieee-p1363) se mexer na curva. O `sala/servidor-teste.js` é gerado do .gs.

**Madame Rasura — quatro obras novas (30/dez/2026)** — `jogos/madame-rasura/obras.js`: `cadernoPaulo` (São Bernardo: cortar enfeite, achar a reificação, fato × ciúme), `travessiaSertao` (Grande Sertão: formar palavras com peças que boiam, ordenar a vida, pesar o pacto), `duasFaces` (Álvares de Azevedo: rima + tom, Ariel/Caliban) e `balancoInfancia` (Casimiro: empurrar na sílaba forte da redondilha). São feitas em HTML (`palco`, `deriva`) e **funcionam com o celular em pé**, sem pedir para virar; preferir este modelo nas próximas. Guimarães Rosa ainda é protegido: só paráfrase, e a única palavra dele é “nonada”. As frases de São Bernardo são do jogo. Versos entre aspas de Azevedo e Casimiro foram conferidos. Painel: 20 obras. Arte nova do Gemini: `bg-laranjal`, `bg-saobernardo`.

**Madame Rasura — segunda leva (30/dez/2026)** — `jogos/madame-rasura/obras2.js`: `projetosPolicarpo` (roça com formigas e multas + `pares`), `torreCanaa` (puxar o bloco podre do discurso), `retratoJeca` (causa no lugar da acusação; 1914/1918/1947), `microscopioAugusto` (foco, palavra científica, elisão), `burrinhoPedres` (segurar/soltar na enchente) e `portaSitio` (memória da intertextualidade + nota de leitura). `pares(H,{bg,t,d,l:[[esq,dir,explicação]]},rel,fim,ok)` serve para outras fases. Peças de `obras.js` expostas em `window.PALCO`. Cuidados: racismo em *Canaã* e em Lobato aparece para ser criticado, sem repetir insultos; o Sítio não usa o visual da TV; Sagarana só em paráfrase. Painel: 26 obras. Arte nova do Gemini: `bg-enchente`, `bg-sitio`, `bg-gabinete`, `burrinho-*`, `milho`.

**Planos de aula na Sala do professor (30/dez/2026)** — aba “Planos” em `sala/professor.html`: 26 obras de Madame Rasura + revisão geral, cada plano com teoria, exercícios com resposta, prática com o jogo e fechamento (2 aulas de 50 min). Textos em `sala/planos.js` (`PLANOS[chave]`, mesma chave de `CADERNO`; `HAB` = habilidades da BNCC), baixado só depois da senha. O plano junta `CADERNO` (o que cai, questão, repertório). Botões: PDF, folha do aluno sem respostas, enviar para uma turma (preenche a aba Enviar) e copiar. No modo `?teste=1` aparecem só dois. O repositório é público: a senha fecha a tela, não o arquivo; nunca pôr ali prova ou dado de aluno. **Obra nova no painel precisa de plano.**

**Madame Rasura vira biblioteca (30/dez/2026)** — a capa (`capa()` em `jogo.js`) mostra `window.ESTANTES` (`acervo.js`): 14 estantes por época, 74 livros. `livro(k)` parte da chave de `LUG`; com `LUG[k].jogo` o cartão diz “Jogar” (título e autor vêm de `OBRAS`), sem jogo diz “Folhear” (`folheia(k)`: cenário, personagens, por que ler e “qual bilhete é deste livro?”, com `ENIG`; salvo em `SV.lidos`). Endereço direto: `?obra=chave` (jogo) e `?livro=chave` (folhear). `acervo.js` acrescenta 12 livros (Vieira, Luiz Gama, Martins Pena, Oswald, Nelson Rodrigues, Vinicius, Gullar, A Hora da Estrela, Dois Irmãos, Um Defeito de Cor, O Avesso da Pele, Krenak). **Livro novo:** `LUG` + `GEO` + `ENIG` + estante. **Jogo novo:** também `PAR`, `OBRAS`, `DIC`, `CADERNO`, `professor.html`, `sala/catalogo.js`, `CONVERSA` e `sala/planos.js`.

**Madame Rasura — Repertório para o ENEM (30/dez/2026)** — `jogos/madame-rasura/repertorio.js`: `EIXOS` (11) e `REP` (125 repertórios: livros, filmes `k:'filme'` e leis `k:'lei'`; `m:1` = veio dos materiais de aula de 2026; no mínimo 5 por eixo: ideia, tema de treino e frase de ligação), mais `window.REPERTORIO` (estante na capa, página do eixo, treino de 5 temas, selo com 8/10 em `SV.rpt`). Endereços `?obra=rep<eixo>` e `?obra=repsurpresa`; a planilha e a Sala recebem `obra:rep<eixo>`. `FORA` diz de quais eixos vêm as opções erradas, para não haver duas respostas boas; `NUNCA` tira livros amplos demais dos distratores. Livro novo = uma linha em `REP`. Só paráfrase; nada de citação entre aspas. O professor pediu para não incluir *Pedagogia da Autonomia* nem o livro de Lélia Gonzalez. Plano de aula: `PLANO_REPERTORIO` (chave `+` em `ESPECIAIS`, `sala/professor.js`). Arte nova do Gemini: `bg-rede`.
Terceira leva em `obras3.js`: `memoriasBras`, `arcoIracema`, `cancaoExilio`, `vozNavio`, `liraDirceu`, `contratoAurelia`, `lanternaAteneu`, `estradaQuinze`, `mancheteCapitaes`, `caminhoSeverino`, `rotinaAna`, `doisOlhares`. Rachel, Jorge Amado, João Cabral e Clarice só em paráfrase. Quarta leva (31/dez/2026) em `obras4.js`: `enchenteGuarani`, `sermaoPeixes`, `maquinaMacabea` (aceita teclado físico) e `maosBelonisia`; Clarice e Itamar só em paráfrase. `opc`, `ordem` e `abre` agora saem em `window.PALCO`. Faltam jogos para 32 livros.

**Card do Repertório (31/dez/2026)** — `/jogos/madame-rasura/?estante=enem` abre a biblioteca já na estante de repertórios. Cards em `index.html` (“Materiais em destaque”, também no array `A` do chunk `index-*.js`: mudar os dois), `enem.html` (`.rep-chama`) e `jogos/index.html`. O número 125 aparece nos textos dos cards: atualizar quando `REP` crescer.

**O Brasil em livros — linha do tempo (2/jan/2027)** — `jogos/epocas/`. Marcos achou os livros da Madame Rasura rasos e pediu linha do tempo clicável, contexto por imagens, obra visitável com animação bem feita e jogo de verdade (não perguntas). Modelo completo: *Senhora*. `epocas-dados.js` (12 momentos + capítulos), `motor.js` (cenas: `M.cena(lista, fim)`; jogos: `M.jogo(bg)`), `senhora-cenas.js` (`l:1` = texto do livro, conferido no Wikisource; sem `l` = adaptação), `senhora-jogos.js` (baile, contas, comédia, meses, leitor), `app.js` (rotas por `#`). Arte do Gemini em `img/` (fundos) e `img/g/` (rostos com expressão `au-*`, `se-*`, e corpos `c-*`; recorte de fundo verde). `?teste=1` acelera. Obra nova: seguir este modelo inteiro, uma de cada vez.

**Fotonovela e bonecos vivos (2/jan/2027, pedido de Marcos: "como HQ, fotonovela, eles se movimentam como algo da TV")** — em `jogos/epocas/`: `boneco.js` anima um recorte parado com WebGL (pisca, fala no ritmo das letras, respira, vira a cabeça, mexe o braço); os pontos de cada rosto ficam em `rig.js`, gerado com dlib (`face_recognition_models`) a partir de `img/g/`. Desenho novo sem entrada no RIG aparece parado. Braços: `l:[[ombro x,y, mão x,y, largura, graus, ritmo]]`. `M.cena` monta quadros de HQ (`.qd`), balões, letreiro (`on`), documento (`papel`) e escolha (`esc`). Nomes: `au-/se-` bustos, `g-` gestos, `h-` versão de hoje, `br-` Brás Cubas, `c-` corpo inteiro. **Som:** nada de osciladores nas músicas (chiava); músicas e efeitos são mp3 em `som/`, feitos com instrumentos de um soundfont. Botões: Voz (leitura do aparelho) e Auto. `Boneco.anima(raiz)` troca `<img src="img/g/…">` dos jogos por bonecos; só mude `className` se for diferente, senão o observador entra em laço e trava.
Fora do livro: `senhora-hoje.js` (Se fosse hoje; crossover com Brás Cubas; jogo No ar). Sempre marcar o que é invenção. **Próximos livros:** um por vez, neste molde, cada um com dinâmica própria.
**Obras pedidas em 2/jan/2027:** 22 fichas novas em `madame-rasura/acervo2.js` (96 livros); a linha do tempo ganhou 1964 e abre a ficha (`fichas.js`, gerado do acervo) antes de ir à biblioteca. `?livro=CHAVE` agora abre também os livros com jogo.
