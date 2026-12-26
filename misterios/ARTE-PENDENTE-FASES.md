# Relatório da leva de arte (26/dez/2026) e prompts do que falta

PR #65 · sem merge · testado em 960×540 e 740×360 (26 páginas, 0 erros de JavaScript; só o `ludgero.webp` opcional da Zona 2 dá 404).

## O que está funcionando
- **Quixadá**: 100% xilogravura (comida, água, cestas, escada, porteira, trilho xilo; chão e plataformas xilo já existentes).
- **Fases 2–6** (Sertão, Engenho, São Bernardo, Salvador, Itabira): chão, plataformas, chefes e props realistas, com algo de cada lugar (cana, cerca, trapiche, carrossel, igreja, lampião, caderno, feira).
- **Caso 2**: chãos (calçamento, terra, assoalho), fachadas, props de salão e ataques da Pandora.
- **Kelvin**: onda do Gênio, vinha e touceira da Menina de Grama.
- **Casos 3–11**: cheia, onda, fogo e pedra já usam `agua`, `onda`, `fogo`, `pedra` dos kits.
- **Tela preta**: o carregamento agora mostra a capa/cenário (fases de ação, 10 zonas do Caso 2, casos 3–11). Kelvin e Bras Cubas não tinham preto.

## Não visto na tela (conferir ao jogar)
Cestas e comida de Quixadá; flecha e vinha da Pandora; vinha do Kelvin; casa-grande de São Bernardo e versos do caderno de Itabira depois do último ajuste.

## Ainda em código, cena a cena
- Quixadá: vapor, barras do HUD, fogo.
- Engenho: moenda, tachos, vapor, fogo, água da cheia.
- São Bernardo: açude (retângulo), serraria.
- Salvador: mar, estacas do cais, varal.
- Itabira: mina/montanha de ferro (polígono escuro).
- Sertão: cenário principal.
- Kelvin: faíscas e raio de luz.
- Caso 2: Zona 2 e Pandora mantêm chão próprio; sem uso: `bg-gamboa`, `bg-casinha-int`, joias.

## Limitações honestas
- Emenda de `xilo-trilho` e `xilo-chao`: fantasma muito fraco, não zerado.
- `LIBERAR_TUDO=true` em `caso-originais/index.html`: desligar antes de usar com alunos.

## Prompts (fundo verde chapado #00B140 quando houver recorte, sem xadrez e sem sombra; uma folha por peça)
Fundos de cenário não levam verde.

| nome | proporção | descrição |
|---|---|---|
| bg-chegada-real | 16:9 | Porteira do Engenho Santa Rosa ao amanhecer, casa-grande de alpendre, canavial ao fundo, pintura realista quente, sem personagens, chão livre na base. |
| bg-canavial-real | 16:9 | Canavial alto no Nordeste, sol de fim de tarde, trilha de terra batida, realista. |
| bg-rio-real | 16:9 | Rio em cheia, margem com bananeiras e telhados na água, céu de chuva, realista. |
| bg-sombra-real | 16:9 | Terreiro de engenho à noite, fogueira e céu estrelado, sem personagens. |
| bg-fazenda1-real | 16:9 | Fazenda seca do sertão, casa baixa com curral, caatinga, sol forte. |
| bg-caatinga-real | 16:9 | Caatinga com mandacarus e juazeiro, terra rachada, realista. |
| bg-cidade-real | 16:9 | Feira de cidade pequena do sertão, casario caiado e igreja ao fundo. |
| bg-rio-sertao-real | 16:9 | Riacho seco com poças, galhos, céu aberto. |
| mina-ferro | 16:9, fundo verde | Mina e montanha de minério de Itabira, paredões vermelho-escuro, trilhos, cenário de fundo. |
| acude-saobernardo | 3:1, faixa repetível sem emenda | Açude de fazenda, água barrenta e margem de capim, vista lateral. |
