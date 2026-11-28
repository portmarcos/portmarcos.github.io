# Pacote de arte — Casos 3 (Dom Casmurro) e 4 (O Cortiço)

O jogo já está ligado a estes arquivos. **Cada imagem que existir é usada automaticamente; a que faltar continua com o desenho de reserva em código.** Nada precisa ser mudado no código: basta salvar o arquivo com o nome exato na pasta indicada, fazer commit e dar Ctrl+F5.

## Regras que valem para tudo
- Formato **WebP** (ou PNG convertido para WebP), com **fundo transparente**. O ChatGPT não entrega transparência de verdade: peça **fundo verde chapado #00B140** e depois recorte (é como foi feito nos Casos 1 e 2). Uma folha por personagem, para sair maior.
- Revólveres, sangue e violência explícita **não** (jogo escolar). Bertoleza e Rita Baiana: retratos respeitosos, sem caricatura.
- Os balões de fala dos personagens são **paráfrases inventadas pelo jogo** (aviso já aparece na tela).

## Pastas
- Personagens do Caso 3: `misterios/caso-casmurro/img/personagens/<nome>.webp`
- Personagens do Caso 4: `misterios/caso-cortico/img/personagens/<nome>.webp`
- Cenários: `misterios/<caso>/img/bg-<cena>.webp`

## Especificação da folha de personagem
1024×384, 4 quadros de 256×384 lado a lado (o jogo divide a largura por 4). Quadro 1 = parado, 2 = falando, 3 = andando, 4 = olhar de lado. **Hoje o jogo usa os quadros 1 e 2** (alterna enquanto o personagem fala); 3 e 4 ficam reservados. Personagem olhando para a **direita** (o jogo espelha sozinho). Os nomes aparecem acima dos pés, então deixe uns 10 px livres embaixo.

## Especificação dos cenários
**2400×540** (ou mais largo), piso na altura de **y≈470**, sem personagens, sem texto. O cenário rola em paralaxe com a câmera. Plataformas, provas e perigos continuam sendo desenhados por cima pelo jogo.

---

## Prompt-base de estilo (cole no começo de cada pedido, se o chat esquecer)
> Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. Corpo inteiro, proporção de cartum realista (cabeça ligeiramente maior), expressão marcante.

---

# CASO 3 — Dom Casmurro (10 folhas + 4 cenários)

### `bentinho-velho.webp` — Bentinho velho (o Casmurro), Rio de Janeiro, 1899
**Prompt:**
> Personagem: Bentinho velho (o Casmurro), Rio de Janeiro, 1899. Homem de uns 55 anos, magro, cabelo e barba grisalhos, sobrecasaca escura gasta, gravata preta, bengala, ar solitário e desconfiado, ombros curvados.
> Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. Corpo inteiro, proporção de cartum realista (cabeça ligeiramente maior), expressão marcante.
> FORMATO DA FOLHA: uma única imagem horizontal 1024×384 com 4 quadros lado a lado (256×384 cada), o MESMO personagem, mesmo tamanho e pés na mesma linha em todos os quadros, olhando para a DIREITA. Fundo verde chapado #00B140, sem sombra no chão, sem moldura, sem texto, sem rótulos, sem xadrez. Quadros: 1) parado, postura neutra; 2) falando (boca aberta, uma mão gesticulando); 3) andando (passo no meio); 4) reação/olhar de lado (desconfiança ou surpresa).

### `capitu-menina.webp` — Capitu aos 14 anos, Rio de Janeiro, década de 1850
**Prompt:**
> Personagem: Capitu aos 14 anos, Rio de Janeiro, década de 1850. Menina de 14 anos, cabelo escuro preso, vestido simples de algodão cor de vinho com avental, olhos grandes e muito vivos, postura decidida e atrevida, mãos na cintura.
> Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. Corpo inteiro, proporção de cartum realista (cabeça ligeiramente maior), expressão marcante.
> FORMATO DA FOLHA: uma única imagem horizontal 1024×384 com 4 quadros lado a lado (256×384 cada), o MESMO personagem, mesmo tamanho e pés na mesma linha em todos os quadros, olhando para a DIREITA. Fundo verde chapado #00B140, sem sombra no chão, sem moldura, sem texto, sem rótulos, sem xadrez. Quadros: 1) parado, postura neutra; 2) falando (boca aberta, uma mão gesticulando); 3) andando (passo no meio); 4) reação/olhar de lado (desconfiança ou surpresa).

### `capitu-adulta.webp` — Capitu adulta, mulher de uns 25 anos, anos 1870
**Prompt:**
> Personagem: Capitu adulta, mulher de uns 25 anos, anos 1870. Vestido longo vinho com gola branca, cabelo escuro preso em coque, postura elegante e serena, olhar firme e enigmático.
> Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. Corpo inteiro, proporção de cartum realista (cabeça ligeiramente maior), expressão marcante.
> FORMATO DA FOLHA: uma única imagem horizontal 1024×384 com 4 quadros lado a lado (256×384 cada), o MESMO personagem, mesmo tamanho e pés na mesma linha em todos os quadros, olhando para a DIREITA. Fundo verde chapado #00B140, sem sombra no chão, sem moldura, sem texto, sem rótulos, sem xadrez. Quadros: 1) parado, postura neutra; 2) falando (boca aberta, uma mão gesticulando); 3) andando (passo no meio); 4) reação/olhar de lado (desconfiança ou surpresa).

### `capitu-praia.webp` — Capitu de luto, na praia
**Prompt:**
> Personagem: Capitu de luto, na praia. Mesma Capitu adulta, mas de vestido preto de luto com xale escuro, olhar fixo e imóvel, rosto contido.
> Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. Corpo inteiro, proporção de cartum realista (cabeça ligeiramente maior), expressão marcante.
> FORMATO DA FOLHA: uma única imagem horizontal 1024×384 com 4 quadros lado a lado (256×384 cada), o MESMO personagem, mesmo tamanho e pés na mesma linha em todos os quadros, olhando para a DIREITA. Fundo verde chapado #00B140, sem sombra no chão, sem moldura, sem texto, sem rótulos, sem xadrez. Quadros: 1) parado, postura neutra; 2) falando (boca aberta, uma mão gesticulando); 3) andando (passo no meio); 4) reação/olhar de lado (desconfiança ou surpresa).

### `jose-dias.webp` — José Dias, agregado da família
**Prompt:**
> Personagem: José Dias, agregado da família. Homem de uns 60 anos, magro, casaca preta, colete claro, gravata grande, cabelo ralo grisalho, bigode fino, gestos exagerados e solenes.
> Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. Corpo inteiro, proporção de cartum realista (cabeça ligeiramente maior), expressão marcante.
> FORMATO DA FOLHA: uma única imagem horizontal 1024×384 com 4 quadros lado a lado (256×384 cada), o MESMO personagem, mesmo tamanho e pés na mesma linha em todos os quadros, olhando para a DIREITA. Fundo verde chapado #00B140, sem sombra no chão, sem moldura, sem texto, sem rótulos, sem xadrez. Quadros: 1) parado, postura neutra; 2) falando (boca aberta, uma mão gesticulando); 3) andando (passo no meio); 4) reação/olhar de lado (desconfiança ou surpresa).

### `dona-gloria.webp` — Dona Glória, mãe de Bentinho
**Prompt:**
> Personagem: Dona Glória, mãe de Bentinho. Viúva de uns 45 anos, vestido preto de gola alta, xale escuro, cabelo grisalho preso, rosto bondoso e preocupado, terço na mão.
> Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. Corpo inteiro, proporção de cartum realista (cabeça ligeiramente maior), expressão marcante.
> FORMATO DA FOLHA: uma única imagem horizontal 1024×384 com 4 quadros lado a lado (256×384 cada), o MESMO personagem, mesmo tamanho e pés na mesma linha em todos os quadros, olhando para a DIREITA. Fundo verde chapado #00B140, sem sombra no chão, sem moldura, sem texto, sem rótulos, sem xadrez. Quadros: 1) parado, postura neutra; 2) falando (boca aberta, uma mão gesticulando); 3) andando (passo no meio); 4) reação/olhar de lado (desconfiança ou surpresa).

### `escobar.webp` — Escobar, amigo e comerciante
**Prompt:**
> Personagem: Escobar, amigo e comerciante. Homem de uns 30 anos, esguio, elegante, casaca azul-acinzentada, colete claro, cabelo curto castanho, postura segura e sorriso fácil, olhos claros atentos.
> Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. Corpo inteiro, proporção de cartum realista (cabeça ligeiramente maior), expressão marcante.
> FORMATO DA FOLHA: uma única imagem horizontal 1024×384 com 4 quadros lado a lado (256×384 cada), o MESMO personagem, mesmo tamanho e pés na mesma linha em todos os quadros, olhando para a DIREITA. Fundo verde chapado #00B140, sem sombra no chão, sem moldura, sem texto, sem rótulos, sem xadrez. Quadros: 1) parado, postura neutra; 2) falando (boca aberta, uma mão gesticulando); 3) andando (passo no meio); 4) reação/olhar de lado (desconfiança ou surpresa).

### `sancha.webp` — Sancha, esposa de Escobar
**Prompt:**
> Personagem: Sancha, esposa de Escobar. Mulher de uns 25 anos, vestido verde-musgo com gola branca, cabelo castanho preso, rosto amável e vivo.
> Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. Corpo inteiro, proporção de cartum realista (cabeça ligeiramente maior), expressão marcante.
> FORMATO DA FOLHA: uma única imagem horizontal 1024×384 com 4 quadros lado a lado (256×384 cada), o MESMO personagem, mesmo tamanho e pés na mesma linha em todos os quadros, olhando para a DIREITA. Fundo verde chapado #00B140, sem sombra no chão, sem moldura, sem texto, sem rótulos, sem xadrez. Quadros: 1) parado, postura neutra; 2) falando (boca aberta, uma mão gesticulando); 3) andando (passo no meio); 4) reação/olhar de lado (desconfiança ou surpresa).

### `sancha-luto.webp` — Sancha de luto
**Prompt:**
> Personagem: Sancha de luto. Mesma Sancha, mas de vestido preto, véu curto, rosto abatido.
> Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. Corpo inteiro, proporção de cartum realista (cabeça ligeiramente maior), expressão marcante.
> FORMATO DA FOLHA: uma única imagem horizontal 1024×384 com 4 quadros lado a lado (256×384 cada), o MESMO personagem, mesmo tamanho e pés na mesma linha em todos os quadros, olhando para a DIREITA. Fundo verde chapado #00B140, sem sombra no chão, sem moldura, sem texto, sem rótulos, sem xadrez. Quadros: 1) parado, postura neutra; 2) falando (boca aberta, uma mão gesticulando); 3) andando (passo no meio); 4) reação/olhar de lado (desconfiança ou surpresa).

### `ezequiel.webp` — Ezequiel, o filho de Bentinho e Capitu
**Prompt:**
> Personagem: Ezequiel, o filho de Bentinho e Capitu. Menino de 8 anos, jaqueta azul de marinheiro, calça curta, cabelo escuro, ar travesso, imitando gestos de adulto (braço em arco).
> Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. Corpo inteiro, proporção de cartum realista (cabeça ligeiramente maior), expressão marcante.
> FORMATO DA FOLHA: uma única imagem horizontal 1024×384 com 4 quadros lado a lado (256×384 cada), o MESMO personagem, mesmo tamanho e pés na mesma linha em todos os quadros, olhando para a DIREITA. Fundo verde chapado #00B140, sem sombra no chão, sem moldura, sem texto, sem rótulos, sem xadrez. Quadros: 1) parado, postura neutra; 2) falando (boca aberta, uma mão gesticulando); 3) andando (passo no meio); 4) reação/olhar de lado (desconfiança ou surpresa).


# CASO 4 — O Cortiço (9 folhas + 4 cenários)

### `joao-romao.webp` — João Romão, dono da pedreira e da estalagem
**Prompt:**
> Personagem: João Romão, dono da pedreira e da estalagem. Português de uns 40 anos, forte, camisa branca suja, colete marrom, chapéu de feltro surrado, bigode, mãos grandes, olhar de quem calcula tudo; trato avarento.
> Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. Corpo inteiro, proporção de cartum realista (cabeça ligeiramente maior), expressão marcante.
> FORMATO DA FOLHA: uma única imagem horizontal 1024×384 com 4 quadros lado a lado (256×384 cada), o MESMO personagem, mesmo tamanho e pés na mesma linha em todos os quadros, olhando para a DIREITA. Fundo verde chapado #00B140, sem sombra no chão, sem moldura, sem texto, sem rótulos, sem xadrez. Quadros: 1) parado, postura neutra; 2) falando (boca aberta, uma mão gesticulando); 3) andando (passo no meio); 4) reação/olhar de lado (desconfiança ou surpresa).

### `bertoleza.webp` — Bertoleza, quitandeira escravizada
**Prompt:**
> Personagem: Bertoleza, quitandeira escravizada. Mulher negra de uns 40 anos, forte, lenço amarelo na cabeça, blusa clara, saia longa de algodão ocre, tabuleiro de quitanda; expressão cansada e digna. Retratar com respeito, sem caricatura.
> Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. Corpo inteiro, proporção de cartum realista (cabeça ligeiramente maior), expressão marcante.
> FORMATO DA FOLHA: uma única imagem horizontal 1024×384 com 4 quadros lado a lado (256×384 cada), o MESMO personagem, mesmo tamanho e pés na mesma linha em todos os quadros, olhando para a DIREITA. Fundo verde chapado #00B140, sem sombra no chão, sem moldura, sem texto, sem rótulos, sem xadrez. Quadros: 1) parado, postura neutra; 2) falando (boca aberta, uma mão gesticulando); 3) andando (passo no meio); 4) reação/olhar de lado (desconfiança ou surpresa).

### `machona.webp` — Machona, lavadeira portuguesa
**Prompt:**
> Personagem: Machona, lavadeira portuguesa. Mulher grande e forte, braços grossos, lenço vermelho na cabeça, saia azul arregaçada, avental molhado, tina de roupa na cintura, expressão brava e enérgica.
> Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. Corpo inteiro, proporção de cartum realista (cabeça ligeiramente maior), expressão marcante.
> FORMATO DA FOLHA: uma única imagem horizontal 1024×384 com 4 quadros lado a lado (256×384 cada), o MESMO personagem, mesmo tamanho e pés na mesma linha em todos os quadros, olhando para a DIREITA. Fundo verde chapado #00B140, sem sombra no chão, sem moldura, sem texto, sem rótulos, sem xadrez. Quadros: 1) parado, postura neutra; 2) falando (boca aberta, uma mão gesticulando); 3) andando (passo no meio); 4) reação/olhar de lado (desconfiança ou surpresa).

### `miranda.webp` — Miranda, comerciante do sobrado
**Prompt:**
> Personagem: Miranda, comerciante do sobrado. Português de uns 45 anos, elegante e pomposo, cartola, casaca escura, colete claro com corrente de relógio, bigode farto, ar de superioridade.
> Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. Corpo inteiro, proporção de cartum realista (cabeça ligeiramente maior), expressão marcante.
> FORMATO DA FOLHA: uma única imagem horizontal 1024×384 com 4 quadros lado a lado (256×384 cada), o MESMO personagem, mesmo tamanho e pés na mesma linha em todos os quadros, olhando para a DIREITA. Fundo verde chapado #00B140, sem sombra no chão, sem moldura, sem texto, sem rótulos, sem xadrez. Quadros: 1) parado, postura neutra; 2) falando (boca aberta, uma mão gesticulando); 3) andando (passo no meio); 4) reação/olhar de lado (desconfiança ou surpresa).

### `miranda-barao.webp` — Miranda já barão
**Prompt:**
> Personagem: Miranda já barão. O mesmo Miranda, agora com condecoração no peito e colete dourado, postura ainda mais pomposa.
> Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. Corpo inteiro, proporção de cartum realista (cabeça ligeiramente maior), expressão marcante.
> FORMATO DA FOLHA: uma única imagem horizontal 1024×384 com 4 quadros lado a lado (256×384 cada), o MESMO personagem, mesmo tamanho e pés na mesma linha em todos os quadros, olhando para a DIREITA. Fundo verde chapado #00B140, sem sombra no chão, sem moldura, sem texto, sem rótulos, sem xadrez. Quadros: 1) parado, postura neutra; 2) falando (boca aberta, uma mão gesticulando); 3) andando (passo no meio); 4) reação/olhar de lado (desconfiança ou surpresa).

### `jeronimo.webp` — Jerônimo, o operário português
**Prompt:**
> Personagem: Jerônimo, o operário português. Homem forte e sério de uns 35 anos, camisa clara, calça de trabalho, chapéu de abas, bigode, mãos calejadas, postura reta e disciplinada.
> Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. Corpo inteiro, proporção de cartum realista (cabeça ligeiramente maior), expressão marcante.
> FORMATO DA FOLHA: uma única imagem horizontal 1024×384 com 4 quadros lado a lado (256×384 cada), o MESMO personagem, mesmo tamanho e pés na mesma linha em todos os quadros, olhando para a DIREITA. Fundo verde chapado #00B140, sem sombra no chão, sem moldura, sem texto, sem rótulos, sem xadrez. Quadros: 1) parado, postura neutra; 2) falando (boca aberta, uma mão gesticulando); 3) andando (passo no meio); 4) reação/olhar de lado (desconfiança ou surpresa).

### `rita-baiana.webp` — Rita Baiana
**Prompt:**
> Personagem: Rita Baiana. Mulher mulata de uns 28 anos, muito graciosa, saia rodada amarelo-canela, blusa branca de ombros à mostra, flor vermelha no cabelo, descalça ou sandália; movimento de dança. Elegante, sem vulgaridade (jogo escolar).
> Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. Corpo inteiro, proporção de cartum realista (cabeça ligeiramente maior), expressão marcante.
> FORMATO DA FOLHA: uma única imagem horizontal 1024×384 com 4 quadros lado a lado (256×384 cada), o MESMO personagem, mesmo tamanho e pés na mesma linha em todos os quadros, olhando para a DIREITA. Fundo verde chapado #00B140, sem sombra no chão, sem moldura, sem texto, sem rótulos, sem xadrez. Quadros: 1) parado, postura neutra; 2) falando (boca aberta, uma mão gesticulando); 3) andando (passo no meio); 4) reação/olhar de lado (desconfiança ou surpresa).

### `firmo.webp` — Firmo, o capoeirista
**Prompt:**
> Personagem: Firmo, o capoeirista. Homem mulato de uns 30 anos, esguio e ágil, camisa azul de manga arregaçada, chapéu de aba curta, lenço no pescoço, postura de capoeira/ginga, olhar desafiador.
> Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. Corpo inteiro, proporção de cartum realista (cabeça ligeiramente maior), expressão marcante.
> FORMATO DA FOLHA: uma única imagem horizontal 1024×384 com 4 quadros lado a lado (256×384 cada), o MESMO personagem, mesmo tamanho e pés na mesma linha em todos os quadros, olhando para a DIREITA. Fundo verde chapado #00B140, sem sombra no chão, sem moldura, sem texto, sem rótulos, sem xadrez. Quadros: 1) parado, postura neutra; 2) falando (boca aberta, uma mão gesticulando); 3) andando (passo no meio); 4) reação/olhar de lado (desconfiança ou surpresa).

### `pombinha.webp` — Pombinha, a menina exemplar
**Prompt:**
> Personagem: Pombinha, a menina exemplar. Jovem de uns 16 anos, vestido claro de domingo com fita, cabelo castanho com flor, cartas na mão, expressão doce e ligeiramente pensativa.
> Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. Corpo inteiro, proporção de cartum realista (cabeça ligeiramente maior), expressão marcante.
> FORMATO DA FOLHA: uma única imagem horizontal 1024×384 com 4 quadros lado a lado (256×384 cada), o MESMO personagem, mesmo tamanho e pés na mesma linha em todos os quadros, olhando para a DIREITA. Fundo verde chapado #00B140, sem sombra no chão, sem moldura, sem texto, sem rótulos, sem xadrez. Quadros: 1) parado, postura neutra; 2) falando (boca aberta, uma mão gesticulando); 3) andando (passo no meio); 4) reação/olhar de lado (desconfiança ou surpresa).


> `joao-romao-fogo` e `miranda-barao` usam os mesmos nomes de arquivo abaixo: se preferir, **copie** `joao-romao.webp` para `joao-romao-fogo.webp` (e o do barão, se não quiser uma versão nova). Os ids no jogo são `joao-romao-fogo` e `miranda-barao`.

---

# CENÁRIOS (8)
Estilo: Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. Sem personagens. Faixa panorâmica 2400×540, piso reto na altura de 87% da imagem (y≈470), profundidade com camadas (fundo, meio, frente), composição que repete bem ao rolar.

### `caso-casmurro/img/bg-engenho.webp` — Engenho Novo, 1899
> Cenário panorâmico 2400×540 de um jogo de plataforma: escritório/sala de uma casa burguesa antiga, estantes, bustos de romanos nas paredes, janelas com luz de fim de tarde, ambiente melancólico. Piso reto na altura de 87% da imagem. Sem personagens, sem texto. Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. 

### `caso-casmurro/img/bg-matacavalos.webp` — Rua de Matacavalos
> Cenário panorâmico 2400×540 de um jogo de plataforma: quintal de casa colonial, muro baixo com mangueira, rua de terra ao fundo, telhados, luz dourada de tarde. Piso reto na altura de 87% da imagem. Sem personagens, sem texto. Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. 

### `caso-casmurro/img/bg-flamengo.webp` — Casa do casal
> Cenário panorâmico 2400×540 de um jogo de plataforma: sala elegante burguesa dos anos 1870, papel de parede listrado, retratos emoldurados, cadeiras estofadas, lampião. Piso reto na altura de 87% da imagem. Sem personagens, sem texto. Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. 

### `caso-casmurro/img/bg-praia.webp` — Praia do Flamengo
> Cenário panorâmico 2400×540 de um jogo de plataforma: praia ao amanhecer cinzento, mar agitado, barcos, rochedo, céu pesado. Piso reto na altura de 87% da imagem. Sem personagens, sem texto. Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. 

### `caso-cortico/img/bg-pedreira.webp` — Pedreira de João Romão
> Cenário panorâmico 2400×540 de um jogo de plataforma: pedreira com blocos de granito, andaimes, poeira, luz alaranjada de fim de tarde, morro ao fundo, Rio de Janeiro antigo. Piso reto na altura de 87% da imagem. Sem personagens, sem texto. Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. 

### `caso-cortico/img/bg-patio.webp` — Pátio e lavanderia
> Cenário panorâmico 2400×540 de um jogo de plataforma: pátio de cortiço com tanques de lavar, varais com roupa branca, casinhas de porta e janela enfileiradas, sol forte, sobrado ao fundo. Piso reto na altura de 87% da imagem. Sem personagens, sem texto. Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. 

### `caso-cortico/img/bg-noite.webp` — A noite do cortiço
> Cenário panorâmico 2400×540 de um jogo de plataforma: corredor de cortiço à noite, janelas acesas, luar azulado, barris, sombras longas. Piso reto na altura de 87% da imagem. Sem personagens, sem texto. Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. 

### `caso-cortico/img/bg-fogo.webp` — O incêndio
> Cenário panorâmico 2400×540 de um jogo de plataforma: cortiço em chamas, fumaça preta, céu avermelhado, telhados pegando fogo, faíscas. Piso reto na altura de 87% da imagem. Sem personagens, sem texto. Ilustração 2D para jogo de plataforma, no estilo de gravura/ilustração de livro do século XIX, traço de tinta com sombreado de hachura leve, cores terrosas e sépia (marrons, ocres, vinho, verde-musgo), mesmo acabamento dos sprites do detetive de sobretudo e chapéu. 


---
## Ordem sugerida de produção
1. Os mais vistos: `capitu-menina`, `jose-dias`, `bentinho-velho` (Caso 3); `joao-romao`, `bertoleza`, `rita-baiana` (Caso 4).
2. Cenários do início de cada caso (`engenho`, `pedreira`).
3. O resto.

## Para testar uma imagem
Salve na pasta certa, rode o site local (`python3 -m http.server`) ou espere o GitHub Pages e abra o caso: o personagem aparece no lugar do desenho de reserva e o balão de fala continua igual.
