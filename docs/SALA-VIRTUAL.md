# Sala virtual: como ativar

Faça uma vez só, no computador. Leva uns 10 minutos.

## 1. Atualizar o código da planilha
1. Abra a planilha da Sala, criada em 30/12/2026. Ela só guarda a Sala; quizzes e jogos continuam na planilha antiga.
2. Clique em **Extensões → Apps Script**.
3. Copie o código atual para um arquivo de texto. É a sua cópia de segurança.
4. Apague o que está lá e cole todo o conteúdo de `docs/APPS-SCRIPT.gs`.
5. Clique em salvar.
6. Clique em **Implantar → Gerenciar implantações → lápis → Nova versão → Implantar**.
   Se o Google pedir autorização, aceite com a sua conta: o código precisa da planilha e do Drive.
   Se aparecer "O Google não verificou este app", toque em **Avançado** e siga: o app é o seu próprio código.
   Não use "Nova implantação": o endereço mudaria, e a Sala deixaria de funcionar.

## 2. Criar a sua senha de professor
1. Volte à planilha e recarregue a página.
2. No menu do alto, clique em **Sala virtual → Criar minha senha de professor**.
3. O Google pede autorização na primeira vez. Aceite com a sua conta e repita o passo 2.
4. Escolha uma senha com 8 caracteres ou mais. Não use a senha do seu e-mail.

### Avisos no celular
Faça nesta ordem, para a Sala não parar no meio do caminho:
1. Cole o código novo no Apps Script e salve. **Ainda não implante.**
2. Recarregue a planilha e clique em **Sala virtual → Ligar avisos no celular**. Aceite a autorização (a novidade é "conectar-se a um serviço externo", que é o envio do aviso) e clique de novo no menu, até aparecer "Avisos ligados!".
3. Volte ao Apps Script: **Implantar → Gerenciar implantações → lápis → Nova versão → Implantar**.
4. Cada aluno abre a Sala e toca em **Ligar avisos**. No iPhone, primeiro ele adiciona a Sala à Tela de Início.

## 3. Criar a turma
1. Abra https://portmarcos.github.io/sala/professor.html e entre com a senha.
2. Em **Turmas**, crie a turma e toque em **Convidar a turma**.
3. Mande o convite no grupo. O aluno abre o link, escreve o nome e inventa um PIN.
4. Quando todos tiverem entrado, toque em **Fechar para novos alunos**.

## 4. Instalar no celular do aluno
- **Android (Chrome):** botão **Instalar no celular**, ou três pontinhos → **Adicionar à tela inicial**.
- **iPhone (Safari):** Compartilhar → **Adicionar à Tela de Início**.

## No dia a dia
- **Enviar:** escolha uma atividade do portal, escreva perguntas ou use as duas coisas.
- **Notas:** cada turma tem a sua tabela, com quem falta entregar. O aluno vê só as próprias notas. A cópia fica na planilha, em abas que começam com "Notas"; não edite nelas, porque a Sala escreve por cima.
- **Prova em papel, seminário, caderno:** em **Enviar**, escolha "Em papel ou em sala". Depois, abra a atividade e toque em **Lançar notas**. Serve também para quem entregou em papel uma atividade do celular.
- **Período:** marque o trimestre da atividade. A Sala soma cada um em separado.
- **Errou alguma coisa?** Abra a atividade e toque em **Mudar atividade**. Depois da primeira entrega, dá para corrigir textos, gabarito, prazo e valor, mas não acrescentar nem tirar partes. Sem entregas, dá para apagar.
- **Redação:** em **Enviar**, escolha **Redação** e um dos 50 temas do portal, ou escreva o seu. A correção usa as 5 competências do ENEM (0 a 1000) e converte para o valor da atividade. Os 50 temas têm dados e leis conferidos na fonte, com link (dezembro de 2026). Os números mudam com o tempo: vale abrir o link antes de reutilizar um tema em outro ano.
- **Valor:** diga quantos pontos a atividade vale para a Sala somar.
- **Aluno em mais de uma turma:** ele toca em **Entrar em outra turma** e usa o código da outra.
- **Avisar no grupo:** ao enviar uma atividade ou dentro dela, há recados prontos para o WhatsApp.
- **Perguntas prontas:** escolha uma obra de Madame Rasura e toque em **Usar as perguntas prontas desta obra**.
- **Critérios:** se a atividade tem valor, a correção pode somar critérios, e o aluno vê os pontos de cada um.
- **Boletim:** em **Notas**, toque no nome do aluno, ou imprima os da turma inteira.
- **Cartaz com QR code:** em **Turmas**, para colar na sala.
- **Fotos e arquivos:** marque "Pedir foto ou arquivo" ao criar a atividade. Eles vão para a pasta "Sala Virtual" do seu Drive, separados por turma e atividade, e abrem na tela de correção.
- **Atividades:** veja quem entregou, corrija, dê nota ou devolva para refazer.
- **Esqueceu o PIN:** Turmas → Alunos → **Zerar PIN**.
- **Avisos:** saem sozinhos quando você envia atividade, corrige, devolve ou lança nota. Dentro da atividade, há **Lembrar no celular quem falta entregar** (uma vez a cada 3 horas).
- Tudo fica nas abas da planilha que começam com "Sala". Não mude os títulos das colunas.

## Limites
- O aviso só chega a quem tocou em Ligar avisos, e a economia de bateria pode atrasá-lo. Mantenha o recado no grupo.
- Até 5 arquivos por atividade, com 8 MB cada um: foto, PDF, Word, PowerPoint, Excel ou texto. Vídeo, só por link.
- Os arquivos ocupam o espaço do seu Drive. No fim do ano, apague a pasta da turma.
- O resultado do jogo só aparece se ele for feito no mesmo aparelho em que o aluno entrega.
- Não compartilhe a planilha nem a pasta do Drive: elas têm nomes e respostas de menores. Combine o uso com a escola.
