# Relatório da leva de arte (26/dez/2026, 2ª parte)

PR #65 · sem merge · testado em 960×540 e 740×360 · 26 páginas sem erro de JavaScript e **sem nenhum 404** (o `ludgero.webp` opcional foi tirado da lista de imagens da Zona 2).

## Instalado nesta leva
- **Engenho** (`q3`): fundos realistas (chegada, canavial, rio, terreiro à noite), moenda decorativa e as 3 panelas dos tachos (os tachos continuam soltando vapor em código).
- **Sertão** (`q2`): fundos realistas de fazenda, caatinga, cidade/feira e riacho seco. A arena do Mandacaru reaproveita o fundo da fazenda (não veio um 2º fundo).
- **São Bernardo** (`q4`): açude em imagem (emenda invisível, leve ondulação) e a serraria como peça atrás das duas serras, que continuam girando em código (são elas que machucam).
- **Salvador** (`q5`): mar noturno em faixa, estacas do cais em imagem e varal com balanço leve.
- **Itabira** (`q6`): mina/montanha de ferro (sem trilhos e sem a serra azulada, bordas suavizadas).
- **Quixadá** continua 100% xilogravura; comida e cestas aumentadas para dar para ver.

## Conferido com captura
Cestas e comida de Quixadá; vinha da Menina de Grama; livro, mão e vento/flecha da Pandora; todas as regiões do Engenho e do Sertão, no computador e no celular (texto legível, personagem visível).

## Confirmações
- `bg-gamboa` já é o fundo da Zona de Virgília; `bg-casinha-int` é o fundo do painel "casinha" de Virgília; a bandeja `joias` aparece ao olhar a vitrine da joalheria. Não estavam "sem arte": o relatório anterior errou.
- Falta só `ludgero.webp`, que nunca foi usado no código; a referência foi removida.

## O que ficou ruim / limitações
- Retratos de diálogo (Carlos, Fabiano) e alguns objetos do Sertão (juazeiro grande, preás) continuam em xilogravura/pixel por cima de fundos realistas: estilos misturados.
- Vento/flecha da Pandora tem pouco contraste contra a neve (ganhou sombra, ainda fraco).
- A vinha da Menina de Grama é fina na tela.
- A moenda do Engenho é peça parada; a bolandeira que gira é código.
- Emenda de `xilo-trilho` e `xilo-chao`: fantasma muito fraco.
- Fundos reais têm uma faixa escura reta no terço de baixo em alguns casos; o chão do jogo cobre quase tudo.

## Ainda em código (SVG/canvas, sem imagem)
- Vapor, fogo, chuva e relâmpago (como combinado); fumaça de tachos.
- Serras giratórias, bolandeira e esteira de bagaço do Engenho, tachos solidos de colisão.
- Quixadá: barras do HUD, vapor. Kelvin: faíscas e raio. Sertão: juazeiro desenhado.
- Personagens e chefes já estão todos em imagem; sobram figuras de reserva em código só se a imagem falhar a carregar.

## Pedido pendente (opcional)
Fundo realista da arena do Mandacaru (fazenda 2) e versão realista dos retratos de diálogo, se quiser acabar com a mistura de estilos.
