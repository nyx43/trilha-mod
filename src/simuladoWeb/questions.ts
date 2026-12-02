export const webExamTopics = {
  architecture: 'Arquitetura',
  http: 'HTTP e API REST',
  node: 'Node.js e Express',
  tailwind: 'Tailwind CSS',
  messaging: 'Filas e RabbitMQ',
  react: 'React e Django',
} as const;

export type WebExamTopic = keyof typeof webExamTopics;
export type AnswerIndex = 0 | 1 | 2 | 3;

export interface WebExamQuestion {
  id: string;
  topic: WebExamTopic;
  prompt: string;
  options: readonly [string, string, string, string];
  correct: AnswerIndex;
  explanation: string;
}

export const webExamQuestions: readonly WebExamQuestion[] = [
  {
    id: 'arch-deploy',
    topic: 'architecture',
    prompt:
      'Uma plataforma separa alunos, notas e presença em módulos de código. Toda mudança, porém, gera uma única versão implantada em conjunto. Como classificá-la?',
    options: [
      'Microsserviços, porque cada módulo trata um assunto diferente.',
      'Microsserviços, porque o código pode ser separado em pastas.',
      'Monolito modular, porque os módulos formam uma unidade de implantação.',
      'Arquitetura distribuída, porque três módulos são chamados na mesma tela.',
    ],
    correct: 2,
    explanation:
      'Primeiro observe o que é implantado. Alunos, notas e presença têm responsabilidades próprias, mas saem juntos na mesma versão. Esse é um monolito modular. A separação interna do código já ajuda a organizar o projeto.',
  },
  {
    id: 'arch-scale',
    topic: 'architecture',
    prompt:
      'Durante as provas, só o serviço que corrige respostas fica sem capacidade. Qual opção aproveita a escala independente dos microsserviços?',
    options: [
      'Aumentar as réplicas do serviço de correção conforme a demanda.',
      'Duplicar todos os serviços na mesma proporção.',
      'Aumentar só as réplicas do serviço de cadastro.',
      'Juntar correção e cadastro no mesmo processo antes de aumentar a capacidade.',
    ],
    correct: 0,
    explanation:
      'Localize primeiro o gargalo, que é a correção. Como o serviço é implantável separadamente, ele pode receber mais instâncias enquanto os demais mantêm a capacidade atual, desde que suas dependências suportem a carga.',
  },
  {
    id: 'arch-cost',
    topic: 'architecture',
    prompt:
      'Um pedido que antes chamava uma função local passa a consultar outro serviço por HTTP. Qual custo novo a equipe precisa tratar?',
    options: [
      'A chamada de rede pode atrasar ou falhar, e as versões do contrato precisam ser compatíveis.',
      'Os módulos passam obrigatoriamente a usar o mesmo banco de dados.',
      'Cada serviço passa a exigir a mesma linguagem de programação.',
      'A chamada sempre é concluída assim que o serviço de origem está disponível.',
    ],
    correct: 0,
    explanation:
      'A comunicação agora depende da rede e da disponibilidade do serviço chamado. Configure limites de espera e trate falhas. Se o formato da resposta mudar, mantenha compatibilidade enquanto ainda houver consumidores da versão anterior.',
  },
  {
    id: 'arch-prototype',
    topic: 'architecture',
    prompt:
      'Uma equipe pequena vai validar um protótipo com prazo curto, pouco tráfego e uma única entrega. Qual ponto favorece começar com um monolito modular?',
    options: [
      'Cada módulo poderá ter um processo e um deploy independente de imediato.',
      'As regras deixam de precisar de testes porque residem no mesmo projeto.',
      'Uma única implantação reduz o trabalho operacional, e os módulos ainda ajudam a organizar o código.',
      'O volume de tráfego impede usar uma única implantação.',
    ],
    correct: 2,
    explanation:
      'Para validar o protótipo, uma aplicação preparada e implantada como unidade costuma exigir menos configuração. Módulos preservam responsabilidades claras. Se a demanda crescer, a equipe pode reavaliar quais partes justificam autonomia de implantação ou escala.',
  },
  {
    id: 'arch-autonomy',
    topic: 'architecture',
    prompt:
      'Duas equipes querem publicar catálogo e pagamento em horários diferentes. Qual condição permite que novas versões entrem em produção de forma independente?',
    options: [
      'Os dois têm nomes diferentes, mas sempre são compilados e publicados como um executável.',
      'Catálogo e pagamento podem ser implantados separadamente e mantêm contratos compatíveis entre as versões em uso.',
      'Os dois publicam juntos, e a preferência de cada equipe fica registrada no Git.',
      'Pagamento muda campos obrigatórios sem combinar a mudança com catálogo.',
    ],
    correct: 1,
    explanation:
      'A autonomia combina unidades implantáveis separadamente com compatibilidade. Se catálogo ainda usa uma versão anterior do contrato, a nova versão de pagamento deve aceitá-la durante a transição ou coordenar a adoção de outra versão.',
  },
  {
    id: 'arch-monolith-scale',
    topic: 'architecture',
    prompt:
      'No monolito do portal, só as provas recebem um pico de uso. A equipe decide adicionar réplicas da unidade implantada. O que passa a rodar em cada nova réplica?',
    options: [
      'Só o módulo que recebeu o pico de uso.',
      'Todos os módulos que fazem parte da unidade implantada.',
      'Só o banco de dados usado pelas provas.',
      'Apenas o código que foi alterado na versão mais recente.',
    ],
    correct: 1,
    explanation:
      'Cada réplica executa a aplicação como ela foi empacotada, incluindo os módulos que já tinham capacidade. Esse custo é um dos pontos a considerar ao comparar escala de um monolito com a escala independente de serviços.',
  },
  {
    id: 'arch-language',
    topic: 'architecture',
    prompt:
      'O serviço de relatórios é implantado de forma independente. Ele pode usar Python se o catálogo usa JavaScript?',
    options: [
      'Só se as duas equipes publicarem um executável único.',
      'Só se o navegador rodar as duas linguagens.',
      'Sim, se os serviços continuarem respeitando o contrato de integração.',
      'Sim, e cada serviço passa a poder mudar o formato das respostas sem coordenação.',
    ],
    correct: 2,
    explanation:
      'A troca ocorre por um contrato como HTTP com JSON ou por mensagens. Os consumidores dependem desse contrato e podem conversar com implementações em linguagens diferentes. Testes de contrato ajudam a evitar que uma mudança quebre a integração.',
  },
  {
    id: 'http-read',
    topic: 'http',
    prompt:
      'A tela precisa consultar o produto de ID 42, sem alterá-lo. Qual chamada representa a leitura?',
    options: [
      '`POST /produtos` com o ID 42 no corpo.',
      '`PATCH /produtos/42` com corpo vazio.',
      '`DELETE /produtos/42`.',
      '`GET /produtos/42`.',
    ],
    correct: 3,
    explanation:
      'O caminho identifica o recurso produto 42. `GET` é o método de leitura no CRUD e deve ser seguro, sem pedir uma alteração no recurso. Se esse produto não existir, a API normalmente responde `404 Not Found`.',
  },
  {
    id: 'http-status',
    topic: 'http',
    prompt:
      '`POST /produtos` criou um produto e devolveu o JSON dele. Depois, `DELETE /produtos/42` apagou um produto e devolveu a resposta vazia. Quais status expressam esses resultados?',
    options: ['`201` e `204`.', '`200` e `404`.', '`204` e `201`.', '`201` e `400`.'],
    correct: 0,
    explanation:
      '`201 Created` comunica que a primeira resposta criou um recurso e pode conter seu JSON. `204 No Content` comunica sucesso com corpo vazio. Um cliente deve evitar chamar `response.json()` para um `204`.',
  },
  {
    id: 'http-patch',
    topic: 'http',
    prompt:
      'O produto 42 já tem nome e preço. O cliente quer alterar só o preço. Qual chamada comunica uma atualização parcial?',
    options: [
      '`GET /produtos/42` com o novo preço na URL.',
      '`POST /produtos` com somente o novo preço.',
      '`PATCH /produtos/42` com `{"preco": 30}`.',
      '`DELETE /produtos/42` com o novo preço no corpo.',
    ],
    correct: 2,
    explanation:
      '`PATCH` pede uma modificação parcial no recurso já identificado. A API valida o preço recebido e preserva os campos ausentes conforme o contrato. Uma criação seria com `POST /produtos`.',
  },
  {
    id: 'http-stateless',
    topic: 'http',
    prompt: 'Qual comportamento respeita o princípio stateless de uma API REST?',
    options: [
      'Toda requisição seguinte pressupõe que o servidor se recorda da sequência de chamadas anteriores daquele cliente.',
      'O servidor apaga os recursos gravados no banco sempre que responde.',
      'O cliente precisa repetir a operação anterior antes de cada consulta.',
      'Cada requisição envia o contexto necessário, como credenciais, e a API pode consultar os recursos do banco.',
    ],
    correct: 3,
    explanation:
      'Cada requisição carrega o contexto necessário para ser atendida. A API pode continuar persistindo produtos, usuários e outros recursos. O ponto é evitar que a próxima chamada dependa de uma conversa anterior mantida no servidor.',
  },
  {
    id: 'http-errors',
    topic: 'http',
    prompt:
      'Três requisições falham. A primeira envia um JSON malformado, a segunda busca um produto inexistente e a terceira encontra uma exceção inesperada na API. Qual sequência combina com essas falhas?',
    options: [
      '`400`, `404`, `500`.',
      '`404`, `400`, `500`.',
      '`500`, `404`, `400`.',
      '`400`, `500`, `404`.',
    ],
    correct: 0,
    explanation:
      '`400 Bad Request` indica que o servidor não pode processar a requisição recebida como válida. `404 Not Found` sinaliza que o recurso não foi encontrado. `500 Internal Server Error` corresponde à falha inesperada do servidor.',
  },
  {
    id: 'node-runtime',
    topic: 'node',
    prompt: 'Qual é o papel do Node.js em uma API que utiliza Express?',
    options: [
      'Node.js é o framework de rotas, e o Express é o gerenciador de pacotes.',
      'Node.js é o arquivo de dependências lido pelo Express.',
      'Node.js executa o JavaScript, e o Express fornece ferramentas para atender requisições HTTP.',
      'Node.js é o servidor de banco de dados acessado pelo Express.',
    ],
    correct: 2,
    explanation:
      'Node.js é o ambiente em que o JavaScript roda fora do navegador. Execute `node -v` para conferir sua instalação. Express é um pacote instalado com npm que organiza rotas, middlewares e respostas HTTP.',
  },
  {
    id: 'node-init',
    topic: 'node',
    prompt:
      'Você começa em uma pasta vazia e quer criar o `package.json` com valores padrão e adicionar o Express como dependência. Quais comandos usar, nessa ordem?',
    options: [
      '`npm install` e `node -v`.',
      '`npm install express` e `npm init -y`.',
      '`npm init -y` e `npm install express`.',
      '`npm init express` e `node express`.',
    ],
    correct: 2,
    explanation:
      '`npm init -y` inicializa o projeto usando os valores padrão no `package.json`. Em seguida, `npm install express` baixa o pacote e registra a dependência desse projeto.',
  },
  {
    id: 'node-dependencies',
    topic: 'node',
    prompt:
      'Você clonou uma API com `package.json` e `package-lock.json` que o colega já preparou. Qual comando instala as dependências existentes do projeto?',
    options: ['`npm init -y`.', '`npm install`.', '`node -v`.', '`node package-lock.json`.'],
    correct: 1,
    explanation:
      'No diretório do projeto, `npm install` lê as dependências declaradas e instala os pacotes em `node_modules`. O `package-lock.json` registra as versões resolvidas da árvore, incluindo dependências indiretas.',
  },
  {
    id: 'node-params-query',
    topic: 'node',
    prompt:
      'A rota foi registrada como `app.get("/alunos/:id", handler)`. Em `GET /alunos/7?turma=B`, onde o Express coloca `7` e `B`?',
    options: [
      'Em `req.params.id` e `req.query.turma`.',
      'Em `req.body.id` e `req.body.turma`.',
      'Em `req.query.id` e `req.params.turma`.',
      'Em `req.params.id` e `req.params.turma`.',
    ],
    correct: 0,
    explanation:
      'O `:id` ocupa uma posição no caminho e captura `7` em `req.params.id`. O segmento após `?` é uma query string e produz `req.query.turma` com valor `B`. Valide esses valores antes de usá-los.',
  },
  {
    id: 'node-json-body',
    topic: 'node',
    prompt:
      'O cliente envia `POST /alunos` com `Content-Type: application/json` e o corpo `{"nome":"Lia"}`. Qual preparo permite ler `req.body.nome`?',
    options: [
      'Registrar `app.use(express.json())` antes da rota que lê a requisição.',
      'Ler `req.params.nome` e converter o parâmetro para JSON.',
      'Trocar o envio para `GET` para o Express habilitar a leitura do corpo.',
      'Chamar `res.json()` antes de consultar a requisição.',
    ],
    correct: 0,
    explanation:
      'O cliente enviou o valor no corpo. Primeiro o middleware `express.json()` interpreta esse conteúdo. Depois o controlador lê `req.body.nome` e valida o valor. `res.json()` serve para enviar a resposta.',
  },
  {
    id: 'node-layers',
    topic: 'node',
    prompt:
      'No cadastro, é preciso ler o HTTP, impedir a matrícula em turma lotada e salvar o resultado no banco. Onde cada parte fica na ordem descrita?',
    options: [
      'Service, Controller e Repository.',
      'Controller, Service e Repository.',
      'Repository, Service e Controller.',
      'Controller, Repository e Service.',
    ],
    correct: 1,
    explanation:
      'O Controller recebe a requisição e traduz o resultado para HTTP. O Service aplica a regra de capacidade. O Repository executa a consulta ou a gravação. Seguir esse fluxo facilita testar a regra de negócio e trocar detalhes de persistência.',
  },
  {
    id: 'node-listen',
    topic: 'node',
    prompt:
      'O arquivo registrou `app.get("/alunos", handler)`. Qual chamada inicia o servidor para aceitar conexões na porta 3000?',
    options: [
      '`app.get(3000, handler)`.',
      '`res.status(3000)`.',
      '`npm install 3000`.',
      '`app.listen(3000)`.',
    ],
    correct: 3,
    explanation:
      '`app.get` registra uma rota para que o Express saiba como tratar a chamada. `app.listen(3000)` coloca o servidor para escutar a porta. Depois de iniciá-lo, teste `GET /alunos` apontando o cliente para essa porta.',
  },
  {
    id: 'node-reuse-service',
    topic: 'node',
    prompt:
      'A mesma regra de desconto é usada em uma rota HTTP e em um worker. Em que lugar ela deve ficar para ambos poderem reaproveitá-la?',
    options: [
      'Em um Service chamado tanto pelo Controller quanto pelo worker.',
      'Em um Controller, e o worker deve simular uma requisição para chamá-lo.',
      'No Repository, junto com a instrução que lê os pedidos.',
      'No §package.json§, junto com os scripts do projeto.',
    ],
    correct: 0,
    explanation:
      'O desconto é uma regra de negócio. Coloque-a no Service para que cada entrada prepare seus próprios dados e chame a mesma implementação. O Controller continua responsável por HTTP e o Repository por persistência.',
  },
  {
    id: 'tailwind-utility',
    topic: 'tailwind',
    prompt: 'O que significa dizer que Tailwind segue a abordagem utility-first?',
    options: [
      'O estilo pode ser montado combinando classes pequenas, como `flex`, `gap-4` e `p-4`.',
      'Cada componente precisa começar por uma classe personalizada com todas as suas regras de estilo.',
      'Toda classe representa um componente completo e pronto, como um botão ou um modal.',
      'As classes servem principalmente para organizar os arquivos de JavaScript.',
    ],
    correct: 0,
    explanation:
      'Cada classe utilitária aplica uma finalidade pequena. `flex` define o tipo de layout, `gap-4` define o espaço entre itens e `p-4` adiciona espaço interno. Você combina as utilidades de acordo com a necessidade do elemento.',
  },
  {
    id: 'tailwind-spacing',
    topic: 'tailwind',
    prompt:
      'Na escala padrão do Tailwind, com `1rem = 16px`, quanto de espaço interno por lado aplica `p-4 md:p-8` em 767px e em 768px?',
    options: ['4px e 8px.', '16px e 16px.', '16px e 32px.', '32px e 32px.'],
    correct: 2,
    explanation:
      '`p-4` vale `1rem` e se aplica na largura inicial. `p-8` vale `2rem`, então equivale a 32px neste exemplo. O prefixo `md:` começa em 768px, incluindo a largura exata do breakpoint com a configuração padrão.',
  },
  {
    id: 'tailwind-grid',
    topic: 'tailwind',
    prompt:
      'Uma grade usa `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5`. Quantas colunas ela tem em 1100px e 1280px com os breakpoints padrão?',
    options: ['Uma e duas.', 'Duas e três.', 'Três e três.', 'Três e cinco.'],
    correct: 3,
    explanation:
      'Em 1100px, `lg:` já se aplica porque começa em 1024px. Em 1280px, `xl:` também se aplica e define cinco colunas. Para resolver, avance pelos breakpoints ativos e observe qual classe define a mesma propriedade por último na escala.',
  },
  {
    id: 'tailwind-arbitrary',
    topic: 'tailwind',
    prompt:
      'Qual classe define fonte de 10px somente a partir de `md`, mantendo o tamanho anterior nas larguras menores?',
    options: [
      '`text-[10px] md:text-base`.',
      '`md:text-[10px]`.',
      '`md:p-[10px]`.',
      '`hover:text-[10px]`.',
    ],
    correct: 1,
    explanation:
      '`text-[10px]` usa um valor arbitrário de tamanho de fonte. `md:` limita sua aplicação às larguras a partir do breakpoint. `p-[10px]` mexe no espaço interno e `hover:` depende da interação com o ponteiro.',
  },
  {
    id: 'tailwind-hover',
    topic: 'tailwind',
    prompt: 'O que define `bg-blue-600 hover:bg-blue-700` em um botão?',
    options: [
      'O fundo usa azul 600 normalmente e muda para azul 700 quando há hover.',
      'O fundo fica azul 700 desde que a largura passe de 700px.',
      'A cor do texto muda para azul 700 quando o botão recebe foco pelo teclado.',
      'O item alterna permanentemente entre as cores a cada clique.',
    ],
    correct: 0,
    explanation:
      'A classe sem prefixo define a cor base. `hover:` aplica sua utilidade quando a condição de hover está ativa. Para indicar foco ao navegar pelo teclado, use uma variante de foco como `focus-visible:`.',
  },
  {
    id: 'tailwind-width-horizontal',
    topic: 'tailwind',
    prompt:
      'O que acontece ao combinar `w-full px-6` na escala padrão, considerando `1rem = 16px`?',
    options: [
      'A largura fica em 6px e o espaço interno ocupa a largura restante.',
      'A altura fica em 100% e há 24px de margem em cada lado.',
      'A largura usa 100% da janela e há 24px de espaço interno acima e abaixo.',
      'A largura usa 100% do contêiner e há 24px de espaço interno à esquerda e à direita.',
    ],
    correct: 3,
    explanation:
      '`w-full` significa `width: 100%` em relação ao contêiner. `px-6` aplica `1,5rem` de padding horizontal de cada lado. Para padding vertical, a família de classes usa `py-`.',
  },
  {
    id: 'tailwind-flex-mobile',
    topic: 'tailwind',
    prompt:
      'Uma lista de botões deve começar em coluna e passar a uma linha a partir de `md`. Qual combinação atende ao layout?',
    options: [
      '`flex flex-col md:flex-row`.',
      '`flex flex-row md:flex-col`.',
      '`flex md:flex-col`.',
      '`grid grid-cols-2 md:grid-cols-1`.',
    ],
    correct: 0,
    explanation:
      '`flex` ativa Flexbox e `flex-col` define o eixo inicial em coluna. `md:flex-row` troca o eixo para linha a partir de `md`. Esse é o padrão mobile-first, com o caso menor definido sem prefixo.',
  },
  {
    id: 'tailwind-boundary',
    topic: 'tailwind',
    prompt:
      'Um texto usa `text-sm sm:text-base md:text-lg`. Qual tamanho será aplicado em 639px, 640px e 768px, respectivamente?',
    options: [
      '`text-sm`, `text-sm` e `text-base`.',
      '`text-base`, `text-base` e `text-lg`.',
      '`text-lg`, `text-base` e `text-sm`.',
      '`text-sm`, `text-base` e `text-lg`.',
    ],
    correct: 3,
    explanation:
      'Em 639px só a regra inicial vale. Em 640px entra `sm:` e, em 768px, `md:` define o tamanho maior. Os breakpoints padrão são inclusivos no limite inferior.',
  },
  {
    id: 'tailwind-text-scale',
    topic: 'tailwind',
    prompt:
      'Um título usa §text-xl lg:text-5xl§. Com a escala padrão e §1rem = 16px§, que tamanho de fonte ele tem em 1023px e em 1024px?',
    options: ['16px e 20px.', '20px e 20px.', '48px e 48px.', '20px e 48px.'],
    correct: 3,
    explanation:
      '§text-xl§ na escala padrão equivale a §1,25rem§, que dá 20px. §text-5xl§ equivale a §3rem§, que dá 48px. §lg:§ começa em 1024px, por isso a segunda classe já vale exatamente nessa largura.',
  },
  {
    id: 'queue-roles',
    topic: 'messaging',
    prompt:
      'Após criar um cadastro, a API publica um evento e responde ao usuário. Um processo envia o e-mail mais tarde. Qual descrição representa esse fluxo no RabbitMQ?',
    options: [
      'O worker cria o evento e o navegador fica responsável por armazenar a fila.',
      'A fila é a produtora, e a API espera a chamada do serviço de e-mail antes de publicar.',
      'A API é a produtora. O broker roteia o evento para uma fila, e o worker é o consumidor.',
      'O navegador consome o próprio evento logo depois de a API gravar o cadastro.',
    ],
    correct: 2,
    explanation:
      'A API produz o evento. O broker recebe e roteia a mensagem para a fila. O worker consome a mensagem e executa o envio. Como o envio ocorre depois, a API consegue concluir a requisição sem esperar por ele.',
  },
  {
    id: 'queue-balance',
    topic: 'messaging',
    prompt:
      'Uma fila tem 220 mensagens. Durante 5 minutos entram 100 por minuto e os workers processam 70 por minuto. Qual é o saldo ao final?',
    options: ['150 mensagens.', '250 mensagens.', '370 mensagens.', '720 mensagens.'],
    correct: 2,
    explanation:
      'Primeiro calcule a diferença por minuto, `100 − 70 = 30`. Em cinco minutos entram 150 mensagens a mais do que saem. Some as 150 ao saldo de 220 e obtenha 370.',
  },
  {
    id: 'queue-drain',
    topic: 'messaging',
    prompt:
      'Existem 360 mensagens acumuladas. Continuam chegando 60 por minuto, e os workers processam 150 por minuto enquanto há trabalho. Quando o acúmulo chega a zero?',
    options: ['Em 2,4 minutos.', 'Em 4 minutos.', 'Em 6 minutos.', 'Em 9 minutos.'],
    correct: 1,
    explanation:
      'Dos 150 processamentos por minuto, 60 cobrem o fluxo de entrada. Sobram 90 por minuto para consumir o acúmulo. Divida `360 ÷ 90` para chegar a quatro minutos.',
  },
  {
    id: 'queue-workers',
    topic: 'messaging',
    prompt:
      'Chegam 120 mensagens por minuto e cada worker processa 30 por minuto. Qual é o menor número de workers que começa a reduzir uma fila já acumulada?',
    options: ['4 workers.', '5 workers.', '3 workers.', '6 workers.'],
    correct: 1,
    explanation:
      'Quatro workers dão `4 × 30 = 120` por minuto, o que apenas acompanha as entradas. Cinco dão `5 × 30 = 150`. A diferença de 30 por minuto é a capacidade que reduz o saldo acumulado.',
  },
  {
    id: 'queue-fifo',
    topic: 'messaging',
    prompt:
      'A fila entrega A antes de B. Dois workers livres começam ao mesmo tempo, um com cada tarefa. A leva 12 segundos e B leva 4 segundos. Qual é a ordem de término?',
    options: [
      'A sempre termina primeiro porque foi entregue primeiro.',
      'B termina antes de A, embora A tenha sido entregue primeiro.',
      'As duas terminam juntas porque começaram juntas.',
      'B só pode começar depois da confirmação de A.',
    ],
    correct: 1,
    explanation:
      'A ordem da fila determina a entrega descrita no enunciado. Depois da entrega, cada worker executa a sua tarefa. B acaba em 4 segundos e A em 12, então o término pode ter uma ordem diferente.',
  },
  {
    id: 'queue-rounds',
    topic: 'messaging',
    prompt:
      'Há 10 tarefas prontas e 3 workers. Cada tarefa dura 2 minutos, cada worker pega uma por vez e ninguém espera quando há trabalho. Quanto tempo leva para terminar todas?',
    options: ['6 minutos.', '7 minutos.', '8 minutos.', '20 minutos.'],
    correct: 2,
    explanation:
      'Na primeira rodada terminam três tarefas em dois minutos. Três rodadas concluem nove tarefas em seis minutos. A décima ainda precisa de uma quarta rodada, totalizando oito minutos.',
  },
  {
    id: 'queue-confirm-ack',
    topic: 'messaging',
    prompt: 'Qual afirmação diferencia a confirmação de publicação do ACK de consumo no RabbitMQ?',
    options: [
      'O navegador envia ambos quando recebe uma resposta HTTP 200.',
      'O broker confirma a publicação ao produtor, e o consumidor envia o ACK ao broker após processar a mensagem.',
      'O produtor envia os dois somente depois de o consumidor terminar.',
      'O ACK do consumidor é a confirmação inicial de que a publicação entrou no broker.',
    ],
    correct: 1,
    explanation:
      'A confirmação de publicação olha para o percurso do produtor até o broker. O ACK do consumidor olha para uma entrega específica do broker ao consumidor. A primeira confirmação sozinha não informa se o trabalho do consumidor foi concluído.',
  },
  {
    id: 'queue-early-ack',
    topic: 'messaging',
    prompt:
      'Um worker envia ACK antes de gravar o resultado e cai logo depois, antes da gravação. O que pode acontecer?',
    options: [
      'A mensagem é retransmitida obrigatoriamente após toda queda do worker.',
      'O resultado já está no banco porque o ACK inclui uma gravação automática.',
      'O produtor recebe uma falha HTTP na chamada que já foi concluída.',
      'O trabalho pode se perder, pois o broker considera a entrega confirmada.',
    ],
    correct: 3,
    explanation:
      'Ao receber o ACK, o broker pode retirar a entrega da fila. Se o trabalho ainda não foi persistido, a queda pode deixar a ação sem resultado e sem mensagem para repetir. Confirme depois que o processamento tiver sucesso.',
  },
  {
    id: 'queue-idempotency',
    topic: 'messaging',
    prompt:
      'O worker grava uma cobrança, mas cai antes do ACK. O RabbitMQ entrega a mesma mensagem outra vez. Qual proteção evita cobrar duas vezes?',
    options: [
      'Gerar outro identificador a cada tentativa para aceitar todas as cobranças.',
      'Aumentar o número de workers para que a segunda entrega seja mais rápida.',
      'Confiar que a ordem FIFO eliminará duplicatas.',
      'Usar uma chave da operação e registrar seu uso com unicidade, junto com a gravação da cobrança.',
    ],
    correct: 3,
    explanation:
      'Use a mesma chave para todas as tentativas da operação. Garanta que a verificação da chave e a gravação da cobrança sejam consistentes, por exemplo com restrição única e transação. Se o processamento já ocorreu, trate a repetição como concluída sem repetir o efeito.',
  },
  {
    id: 'queue-sync',
    topic: 'messaging',
    prompt:
      'Ao finalizar o pedido, a API aguarda uma resposta do serviço de pagamento para informar na mesma requisição se o cartão foi aprovado. Que tipo de interação é essa?',
    options: [
      'Assíncrona por definição, porque envolve dois servidores.',
      'Assíncrona porque qualquer chamada HTTP entra em uma fila.',
      'Publicação de evento, pois o cliente não recebe resultado.',
      'Síncrona do ponto de vista do fluxo que precisa da resposta.',
    ],
    correct: 3,
    explanation:
      'Aqui a decisão exige a resposta de pagamento antes de terminar o pedido, o que caracteriza uma interação síncrona nesse fluxo. Mesmo que a implementação use §await§ e libere o processo para outras tarefas, este pedido segue dependendo do retorno.',
  },
  {
    id: 'queue-eventual',
    topic: 'messaging',
    prompt:
      'Logo após alterar o preço, o catálogo exibe o valor novo, mas o índice de busca só muda depois que o worker consome o evento. O que explica essa janela?',
    options: [
      'O catálogo e a busca precisam sempre fazer a mesma transação no banco.',
      'A mudança foi perdida porque um sistema distribuído deve atualizar tudo no mesmo instante.',
      'O broker altera a busca assim que confirma a publicação, então a diferença vem do CSS.',
      'Os dados podem ficar temporariamente diferentes enquanto a busca ainda processa a atualização.',
    ],
    correct: 3,
    explanation:
      'O catálogo registra a alteração primeiro. A busca recebe e aplica o evento depois, de modo que os dois valores podem divergir nesse intervalo. Se a atualização for processada com sucesso, a busca converge para o novo valor.',
  },
  {
    id: 'queue-contract',
    topic: 'messaging',
    prompt:
      'O produtor trocou o significado de §valor§ de centavos para reais, mas manteve o mesmo campo no evento. O worker ainda interpreta centavos. Como evitar esse erro na migração?',
    options: [
      'Aumentar o prefetch do worker para acelerar as duas versões.',
      'Combinar tipo e unidade no contrato e introduzir a mudança de forma compatível ou em uma nova versão.',
      'Confiar no ACK para converter o campo durante o consumo.',
      'Renomear a fila sem orientar os consumidores sobre a unidade.',
    ],
    correct: 1,
    explanation:
      'Um contrato de mensagem inclui o significado dos dados. Se a unidade muda, a mesma estrutura pode produzir outro resultado. Preserve o formato antigo durante a migração ou introduza uma versão explícita e atualize os consumidores de forma coordenada.',
  },
  {
    id: 'react-props',
    topic: 'react',
    prompt: '`ListaAlunos` usa `<Aluno nome={aluno.nome} />`. O que `nome` representa em `Aluno`?',
    options: [
      'Uma variável global disponível em qualquer componente.',
      'Um estado interno que passa a ser alterado pelo filho automaticamente.',
      'Uma prop recebida do componente pai e usada pelo filho para renderizar.',
      'Um atributo que só pode ser preenchido diretamente pelo HTML do servidor.',
    ],
    correct: 2,
    explanation:
      'O componente pai decide o valor de `nome` e passa esse valor como prop na expressão JSX. O filho lê a prop e usa o valor na renderização. Para mudar a informação na origem, o pai pode atualizar o estado do qual ela veio.',
  },
  {
    id: 'react-state',
    topic: 'react',
    prompt:
      'Um campo tem `value={nome}` e `onChange={event => setNome(event.target.value)}`. O que explica a atualização do texto ao digitar?',
    options: [
      '`onChange` lê o novo valor, o setter atualiza o estado e o React renderiza o campo com o valor atualizado.',
      '`onChange` grava cada letra no banco, e o navegador recarrega a tela.',
      'Alterar a variável `nome` diretamente faria o React renderizar da mesma forma.',
      '`value={nome}` define o valor inicial apenas, e a aplicação deixa de acompanhar a entrada.',
    ],
    correct: 0,
    explanation:
      'Esse é um campo controlado. O evento fornece o texto digitado, `setNome` agenda a atualização de estado e a renderização seguinte repassa `nome` como valor do campo. A interface fica sincronizada com o estado.',
  },
  {
    id: 'react-effect',
    topic: 'react',
    prompt:
      'A tela consulta `/api/turmas/ID/alunos/` a partir da prop `turmaId`. Se o usuário troca de turma rápido, como buscar os dados corretos e evitar que uma resposta antiga sobrescreva a nova?',
    options: [
      'Usar `[]` nas dependências e guardar a primeira resposta para todas as turmas.',
      'Omitir o array de dependências para buscar novamente a cada renderização e aceitar toda resposta.',
      'Usar `[turmaId]` nas dependências e cancelar ou ignorar a requisição anterior na limpeza do Effect.',
      'Executar `fetch` durante a renderização e aplicar sempre a última resposta a chegar.',
    ],
    correct: 2,
    explanation:
      '`[turmaId]` faz o Effect reexecutar quando a turma muda. Na limpeza, cancele a chamada anterior com `AbortController` ou marque a execução antiga para ignorar seu resultado. Assim, a ordem de chegada das respostas deixa de definir qual turma aparece.',
  },
  {
    id: 'react-key',
    topic: 'react',
    prompt:
      'Depois de excluir um aluno no meio da lista, os demais mudam de posição. Qual valor usar em `key` ao criar as linhas com `map`?',
    options: [
      'O índice atual, pois ele identifica o mesmo aluno quando a lista muda.',
      'O ID único e estável do aluno retornado pela API.',
      'Um número aleatório novo a cada renderização.',
      'O tamanho atual da lista, igual para todas as linhas.',
    ],
    correct: 1,
    explanation:
      'A `key` permite ao React reconhecer o mesmo elemento entre renderizações. O ID estável permanece com o aluno mesmo quando ele muda de posição. Chaves calculadas a partir da posição ou sorteadas podem fazer o React associar o estado da linha ao item errado ou remontá-la.',
  },
  {
    id: 'react-post',
    topic: 'react',
    prompt:
      'No laboratório React + Django, o formulário envia um `POST` e a API retorna o objeto criado com seu ID. Como mostrar o novo registro sem recarregar a página?',
    options: [
      'Criar um ID no navegador e acrescentar a linha mesmo se a API devolver `400`.',
      'Recarregar a aba e depender da primeira carga para refletir todo cadastro.',
      'Modificar diretamente o HTML da lista e manter o estado anterior.',
      'Checar `response.ok`, ler o objeto retornado e incluí-lo no estado que alimenta a lista.',
    ],
    correct: 3,
    explanation:
      '`fetch` pode resolver a promessa mesmo quando o HTTP retorna erro. Primeiro confira `response.ok`. Em caso de sucesso, use o objeto devolvido com o ID real e atualize o estado. O React renderiza a lista atualizada usando esse estado.',
  },
  {
    id: 'react-delete',
    topic: 'react',
    prompt:
      'O React pede `DELETE /api/alunos/7/` e recebe `204 No Content`. Como refletir esse resultado de forma consistente na lista?',
    options: [
      'Confirmar o sucesso e atualizar o estado filtrando pelo ID 7 usado na requisição.',
      'Ler o JSON da resposta vazia para descobrir qual aluno foi removido.',
      'Remover a primeira posição, pois `204` não devolveu o ID.',
      'Limpar todos os alunos do estado e exibir a lista vazia.',
    ],
    correct: 0,
    explanation:
      '`204` indica sucesso com corpo vazio. O navegador já sabe o ID pela URL usada no pedido. Use um setter como `setAlunos(atuais => atuais.filter(aluno => aluno.id !== 7))`. Diante de uma falha, mantenha a lista e informe o erro.',
  },
  {
    id: 'react-render',
    topic: 'react',
    prompt:
      'Depois de o estado de uma linha mudar, o React calcula a nova saída do componente. Qual é o papel da comparação das árvores de elementos?',
    options: [
      'Baixar do Django o HTML completo de cada renderização.',
      'Identificar as mudanças necessárias e aplicá-las no DOM durante a atualização.',
      'Reconstruir obrigatoriamente toda a página e perder o foco do usuário.',
      'Fazer o navegador ignorar as atualizações de estado dos componentes.',
    ],
    correct: 1,
    explanation:
      'Na renderização, o React calcula a saída desejada com base no estado e nas props. Ao comparar as árvores, ele identifica o que mudou e aplica ao DOM as alterações necessárias. Por isso, renderizar um componente novamente não implica substituir a página inteira.',
  },
];
