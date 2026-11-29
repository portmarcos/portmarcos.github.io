/* Personagens em cena — Caso 12 (O Pecador e o Pregador). Balões = PARÁFRASES e invenções do jogo, nunca trechos das obras.
   Arte opcional: img/personagens/<id>.webp (folha horizontal, 4 quadros, fundo transparente, olhando para a DIREITA). */
window.PERS_CASO={
 "base": "img/personagens/",
 "lista": [
  {
   "id": "vendeira",
   "nome": "Vendeira do cais",
   "cena": "cidade",
   "x": 800,
   "look": {
    "saia": 1,
    "coat": "#8a5a3a",
    "blusa": "#efe3cf",
    "skin": "#c89868",
    "cabelo": "#2a1a10"
   },
   "falas": [
    "Por aqui todo mundo dá conselho e ninguém varre a própria porta.",
    "Quando falam alto demais, é porque estão com medo."
   ],
   "dica": "A vendeira é inventada: ela ajuda a entender a crítica de que muita gente fala de governo e pouco cuida do que é seu."
  },
  {
   "id": "escrivao",
   "nome": "Escrivão do governador",
   "cena": "cidade",
   "x": 1500,
   "look": {
    "coat": "#3a3a4a",
    "chapeu": 1,
    "bigode": 1,
    "skin": "#e6c8a0"
   },
   "falas": [
    "Quem faz versos contra o governo deve tomar cuidado.",
    "Tudo o que se diz na rua acaba escrito num papel."
   ],
   "dica": "Personagem inventado: mostra o risco de quem critica a cidade em versos."
  },
  {
   "id": "penitente",
   "nome": "Penitente",
   "cena": "confissao",
   "x": 1000,
   "look": {
    "coat": "#4a3a2a",
    "chapeu": 0,
    "barba": 1,
    "skin": "#d8b088"
   },
   "falas": [
    "Cada pecado que confesso pesa menos depois de dito.",
    "Quem ri de todos também precisa pedir perdão."
   ],
   "dica": "O penitente é inventado e lembra o contraste barroco entre o riso do mundo e o arrependimento."
  },
  {
   "id": "frade",
   "nome": "Frade do púlpito",
   "cena": "pulpito",
   "x": 700,
   "look": {
    "coat": "#6a4a2a",
    "barba": 1,
    "skin": "#e6c8a0"
   },
   "falas": [
    "Quando o homem não ouve, o pregador fala ao mar.",
    "Palavra sem exemplo é som que o vento leva."
   ],
   "dica": "Personagem inventado: ele repete a ideia de que o pregador deve agir como fala."
  },
  {
   "id": "pescador",
   "nome": "Pescador",
   "cena": "pulpito",
   "x": 1700,
   "look": {
    "coat": "#3a4a5a",
    "chapeu": 1,
    "skin": "#c89868",
    "bigode": 1
   },
   "falas": [
    "No mar também o peixe grande engole o pequeno.",
    "Quem pesca sabe como é a fome de quem manda."
   ],
   "dica": "O pescador é inventado: ele mostra, em linguagem comum, a alegoria dos peixes."
  }
 ]
};
