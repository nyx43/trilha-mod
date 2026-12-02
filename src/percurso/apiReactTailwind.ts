import { LessonContent } from '../lessons/types';

export interface PercursoLessonLink {
  label: string;
  lessonId: string;
  sectionId: string;
  courseId: string;
}

export const webExamLinks = [
  { label: 'DNS, HTTP e HTTPS', stageSlug: 'fundamentos-web', sectionId: 'dns' },
  {
    label: 'CRUD e princípios REST',
    stageSlug: 'http-e-api-rest',
    sectionId: 'crud-e-principios-rest',
  },
  {
    label: 'Node e os comandos do npm',
    stageSlug: 'node-e-express',
    sectionId: 'node-comandos-de-revisao',
  },
  {
    label: 'Controller, Service e Repository',
    stageSlug: 'node-e-express',
    sectionId: 'controller-service-repository',
  },
  {
    label: 'Monolito e microsserviços',
    stageSlug: 'arquitetura-web',
    sectionId: 'monolito-vs-microsservicos',
  },
  {
    label: 'Filas: saldo, tempo e capacidade',
    stageSlug: 'mensageria-rabbitmq',
    sectionId: 'contas-de-fila',
  },
  {
    label: 'FIFO e consumidores em paralelo',
    stageSlug: 'mensageria-rabbitmq',
    sectionId: 'fifo-e-paralelismo',
  },
  {
    label: 'Confirmação de publicação e ACK',
    stageSlug: 'mensageria-rabbitmq',
    sectionId: 'publicacao-e-ack',
  },
  {
    label: 'React: componentes e props',
    stageSlug: 'react-componentes',
    sectionId: 'componentes-e-props',
  },
  {
    label: 'Laboratório React + Django',
    stageSlug: 'laboratorio-react-django',
    sectionId: 'laboratorio-react-django-passo-a-passo',
  },
  {
    label: 'Tailwind: colunas, padding e breakpoints',
    stageSlug: 'tailwind-na-pratica',
    sectionId: 'breakpoints-e-medidas-da-prova',
  },
] as const;

export interface PercursoLessonStage {
  kind: 'lesson';
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  lessonId: string;
  sectionIds: string[];
  focusNote: string;
  cardIds?: string[];
  preparationLinks?: PercursoLessonLink[];
  syncLessonCompletion?: boolean;
  recap?: string[];
  load: () => Promise<{ content: LessonContent }>;
}

export interface PercursoMissionStage {
  kind: 'mission';
  slug: string;
  title: string;
  summary: string;
  minutes: number;
}

export type PercursoStage = PercursoLessonStage | PercursoMissionStage;

export interface Percurso {
  id: string;
  title: string;
  eyebrow: string;
  summary: string;
  goalNote: string;
  stages: PercursoStage[];
}

export const apiReactTailwindPercurso: Percurso = {
  id: 'api-react-tailwind',
  eyebrow: 'Do básico à revisão da prova',
  title: 'Percurso Web: da primeira requisição à prova',
  summary:
    'Estude os fundamentos dos slides e pratique os assuntos do Kahoot com exemplos, exercícios e uma seção por vez. Depois, teste o que aprendeu no simulado.',
  goalNote:
    'Siga a ordem das etapas na primeira leitura. Em cada uma, acompanhe o exemplo, tente o exercício e confira a resolução antes de avançar.',
  stages: [
    {
      kind: 'lesson',
      slug: 'fundamentos-web',
      title: 'Fundamentos da Web',
      summary:
        'Siga uma visita a um site do endereço até a resposta. Pratique DNS, HTTPS, cliente e servidor, URL e os campos de uma mensagem HTTP.',
      minutes: 22,
      lessonId: 'como-a-web-funciona',
      sectionIds: ['cliente-servidor', 'url', 'dns', 'http', 'devtools'],
      focusNote:
        'Ao abrir uma página, acompanhe três momentos: descobrir o endereço com DNS, abrir a conexão segura e trocar a requisição pela resposta. No painel Rede, localize o método, os cabeçalhos, o status e o corpo.',
      load: () => import('../lessons/content/comoAWebFunciona'),
    },
    {
      kind: 'lesson',
      slug: 'http-e-api-rest',
      title: 'HTTP, CRUD e APIs REST',
      summary:
        'Mapeie URL, método, corpo JSON e status. Parta de uma consulta e passe por criação, atualização, exclusão e validação.',
      minutes: 27,
      lessonId: 'api-rest-e-contratos',
      sectionIds: [
        'recursos-e-metodos',
        'crud-e-principios-rest',
        'json-e-status',
        'validacao-e-erros',
      ],
      focusNote:
        'Trace um único recurso do começo ao fim. A cada chamada, diga o que muda no recurso, o que vai na requisição e qual status e corpo você espera receber.',
      recap: [
        'A URL identifica o recurso. O método indica a operação. Use PUT para substituir e PATCH para alterar campos específicos.',
        'Leia status, cabeçalhos e corpo em conjunto. Uma resposta 204 tem corpo vazio.',
        'Em REST, cada pedido leva o contexto necessário. Recursos continuam no banco. Respostas podem declarar política de cache.',
      ],
      cardIds: ['recurso-e-metodo', 'put-patch', 'status-criado', 'validar-no-servidor'],
      load: () => import('../lessons/content/apiRestEContratos'),
    },
    {
      kind: 'lesson',
      slug: 'node-e-express',
      title: 'Node.js e Express',
      summary:
        'JavaScript no servidor, projeto Node, anatomia do Express, rotas com status 200/201/400/404, middlewares e testes com curl.',
      minutes: 32,
      lessonId: 'node-e-express',
      syncLessonCompletion: true,
      sectionIds: [
        'javascript-fora-do-navegador',
        'projeto-e-modulos',
        'node-comandos-de-revisao',
        'anatomia-do-servidor',
        'rotas-e-status',
        'controller-service-repository',
        'middleware-e-erros',
        'mini-roteador',
      ],
      focusNote:
        'Observe com atenção o `express.json()`, o retorno de status `200`/`201`/`400` e o teste com `curl -i`: essa é a mesma estrutura que sustenta `GET /heroes` e `POST /heroes`.',
      load: () => import('../lessons/content/nodeEExpress'),
    },
    {
      kind: 'lesson',
      slug: 'arquitetura-web',
      title: 'Monolito e microsserviços',
      summary:
        'Compare implantação, escala, testes, tecnologias e custo de rede. Decida quais módulos de um sistema de provas precisam de autonomia.',
      minutes: 16,
      lessonId: 'web-django-arquitetura-e-depuracao',
      sectionIds: ['monolito-vs-microsservicos'],
      focusNote:
        'Comece contando as unidades que podem ser publicadas. Em seguida identifique o gargalo e compare o custo de replicar toda a aplicação com o custo de separar um serviço.',
      recap: [
        'Um monolito modular tem módulos internos separados e uma unidade de implantação.',
        'Microsserviços permitem implantar e escalar partes de forma independente, com custos de rede e de coordenação dos contratos.',
      ],
      cardIds: ['web-monolito-modular', 'web-monolito-distribuido'],
      load: () => import('../lessons/content/webDjangoDepuracao'),
    },
    {
      kind: 'lesson',
      slug: 'mensageria-rabbitmq',
      title: 'Mensageria, filas e RabbitMQ',
      summary:
        'Do cadastro ao e-mail em segundo plano. Calcule acúmulo, tempo e número de consumidores, teste FIFO e diferencie as confirmações.',
      minutes: 32,
      lessonId: 'web-mensageria-rabbitmq-e-eventos',
      sectionIds: [
        'sincrono-vs-assincrono-na-vida-real',
        'primeira-mensagem',
        'contas-de-fila',
        'fifo-e-paralelismo',
        'publicacao-e-ack',
      ],
      focusNote:
        'Desenhe produtor, broker, fila e consumidor antes das contas. Trabalhe sempre na mesma unidade de tempo e marque separadamente a publicação, a entrega e o fim do processamento.',
      recap: [
        'Se a operação precisa esperar a resposta para seguir, o fluxo é síncrono. Um evento pode disparar trabalho assíncrono depois.',
        'A fila diminui apenas quando a taxa de processamento supera a de chegada. FIFO se refere à ordem de entrega, e tarefas paralelas podem terminar fora de ordem.',
        'O broker confirma a publicação ao produtor. O consumidor envia ACK após concluir o trabalho.',
      ],
      cardIds: ['rmq-auto-ack-perigo'],
      load: () => import('../lessons/content/webMensageriaRabbitmq'),
    },
    {
      kind: 'lesson',
      slug: 'react-componentes',
      title: 'React: JSX, componentes e props',
      summary:
        'Escreva uma interface declarativa, passe dados do pai para o filho e componha uma lista com JSX, props e chaves estáveis.',
      minutes: 29,
      lessonId: 'react-jsx-componentes-e-props',
      sectionIds: [
        'por-que-react',
        'regras-do-jsx',
        'componentes-e-props',
        'children-e-composicao',
        'listas-e-keys',
        'renderizacao-condicional',
      ],
      focusNote:
        'Primeiro leia o JSX como uma descrição da interface. Depois siga uma prop do componente pai até o filho e observe o que acontece com as chaves quando a lista muda de ordem.',
      load: () => import('../lessons/content/reactJsxComponentesEProps'),
    },
    {
      kind: 'lesson',
      slug: 'react-estado',
      title: 'React: estado, eventos e formulários',
      summary:
        'Acompanhe o que acontece depois de um clique. Pratique useState, atualização de listas e campos controlados antes de começar o fetch.',
      minutes: 27,
      lessonId: 'react-estado-e-eventos',
      sectionIds: [
        'variavel-nao-basta',
        'eventos',
        'foto-e-atualizacao-funcional',
        'arrays-e-objetos',
        'formularios-controlados',
      ],
      focusNote:
        'Preveja o valor antes e depois do setter. No formulário, siga o texto do evento para o estado e do estado de volta para o campo.',
      recap: [
        'O setter agenda uma nova renderização. Um evento lê o estado que estava disponível naquela renderização.',
        'Para calcular a partir do estado anterior, passe uma função ao setter. Crie um novo array ao adicionar ou remover itens.',
        'Um campo controlado recebe o valor do estado e atualiza o estado no evento de mudança.',
      ],
      cardIds: [
        'let-nao-atualiza',
        'onclick-parenteses',
        'atualizacao-funcional',
        'push-no-estado',
        'input-controlado',
      ],
      load: () => import('../lessons/content/reactEstadoEEventos'),
    },
    {
      kind: 'lesson',
      slug: 'requisicoes-react',
      title: 'Requisições no React',
      summary:
        'Buscar dados ao abrir a tela com useEffect, tratar carregando, vazio e erro, e evitar respostas fora de ordem.',
      minutes: 13,
      lessonId: 'react-rotas-e-requisicoes',
      sectionIds: [
        'preparacao-para-requisicoes',
        'dados-no-efeito',
        'corrida-e-cancelamento',
        'bibliotecas-de-dados',
      ],
      focusNote:
        'Na primeira seção, acompanhe uma busca pequena. Depois use o mesmo raciocínio no exercício com dados, carregamento, erro e lista vazia.',
      preparationLinks: [
        {
          label: 'Estado com useState',
          lessonId: 'react-estado-e-eventos',
          sectionId: 'variavel-nao-basta',
          courseId: 'react',
        },
        {
          label: 'Efeitos e dependências',
          lessonId: 'react-effects-e-refs',
          sectionId: 'dependencias',
          courseId: 'react',
        },
        {
          label: 'Limpeza de um efeito',
          lessonId: 'react-effects-e-refs',
          sectionId: 'limpeza',
          courseId: 'react',
        },
        {
          label: 'Promises no JavaScript',
          lessonId: 'js-assincrono-e-apis',
          sectionId: 'promises',
          courseId: 'frontend',
        },
      ],
      cardIds: [
        'quatro-estados-react',
        'condicao-de-corrida',
        'abort-controller',
        'tanstack-query',
      ],
      load: () => import('../lessons/content/reactRotasERequisicoes'),
    },
    {
      kind: 'lesson',
      slug: 'integracao-front-api',
      title: 'Integração entre frontend e API',
      summary:
        'POST com fetch e JSON.stringify, CORS no Express vs proxy no Vite, VITE_API_URL e tratamento de falhas sem apagar o formulário.',
      minutes: 22,
      lessonId: 'integracao-front-e-api',
      syncLessonCompletion: true,
      sectionIds: [
        'caminho-da-requisicao',
        'fetch-com-corpo',
        'cors',
        'proxy-e-ambientes',
        'estados-e-falhas',
        'atualizacao-otimista',
      ],
      focusNote:
        'Fique de olho em CORS (seção 3) e no tratamento de resposta 400 (seção 5): na sua API de heróis, o erro 400 volta no campo `message`, então leia `corpo?.message ?? corpo?.erro`.',
      load: () => import('../lessons/content/integracaoFrontEApi'),
    },
    {
      kind: 'lesson',
      slug: 'laboratorio-react-django',
      title: 'Laboratório React + Django',
      summary:
        'Siga a requisição da tela até o Django. No laboratório, liste, cadastre e exclua pela API, conferindo os dados sem recarregar a página.',
      minutes: 25,
      lessonId: 'web-django-arquitetura-e-depuracao',
      sectionIds: ['arquitetura-mvt-e-fullstack-real', 'laboratorio-react-django-passo-a-passo'],
      focusNote:
        'Teste uma operação por vez. Comece pelo GET. No POST, use o ID retornado pela API. Depois do DELETE, consulte de novo para conferir a exclusão e compare com o caso em que a API retorna erro.',
      recap: [
        'No Django, a URL leva à view. O serializer valida a entrada e prepara o JSON. O model e o ORM cuidam dos dados.',
        'No React, o efeito inicia a leitura. O cadastro e a exclusão partem de eventos. Confira o resultado HTTP antes de alterar a lista.',
      ],
      cardIds: ['web-validacao-dupla', 'web-status-400-vs-500'],
      load: () => import('../lessons/content/webDjangoDepuracao'),
    },
    {
      kind: 'lesson',
      slug: 'tailwind-na-pratica',
      title: 'Tailwind na prática',
      summary:
        'Classes utilitárias em um exemplo diferente da entrega, foco acessível por teclado, layout mobile-first e passos reais no React + Vite.',
      minutes: 24,
      lessonId: 'tailwind-na-pratica',
      syncLessonCompletion: true,
      sectionIds: [
        'classes-utilitarias',
        'foco-e-estados',
        'layout-responsivo',
        'breakpoints-e-medidas-da-prova',
        'pratica-no-playground-e-vite',
      ],
      focusNote:
        'O exemplo da aula é um Painel de Oficinas (fora do tema de super-heróis) para você treinar utilitários, foco e mobile-first antes de aplicar na sua interface.',
      load: () => import('../lessons/content/tailwindNaPratica'),
    },
    {
      kind: 'mission',
      slug: 'missao-final',
      title: 'Missão final: aplique API, React e Tailwind',
      summary:
        'Construa por conta própria a listagem e o cadastro contra GET/POST /heroes, diagnostique uma falha real, confira no celular e valide os dois links do GitHub.',
      minutes: 30,
    },
  ],
};

export const percursos: Percurso[] = [apiReactTailwindPercurso];
export const diagnosticoWebSlug = 'diagnostico-web';
export const diagnosticoWebDownload = '/praticas/diagnostico-web.zip';

export function findPercurso(id: string | undefined): Percurso | undefined {
  return percursos.find((item) => item.id === id);
}

export const superheroesContractSnippet = `// Contrato conferido na cópia de estudo (/exercicios/superheroes-api)
// Servidor Express na porta 3000 · app.use(express.json()) · app.use("/heroes", heroesRoutes)

// 1) GET /heroes
//    Chama Hero.findAll() no Sequelize (SQLite: ./datebase.sqlite)
//    Resposta 200 OK -> array JSON:
[
  {
    "id": 1,
    "name": "Tempestade",
    "universe": "Marvel",
    "power": "Controle do clima",
    "createdAt": "2026-11-05T09:09:00.000Z",
    "updatedAt": "2026-11-05T09:09:00.000Z"
  }
]

// 2) POST /heroes
//    Corpo esperado (Content-Type: application/json):
{ "name": "Tempestade", "universe": "Marvel", "power": "Controle do clima" }

//    Se faltar name, universe ou power -> 400 Bad Request:
{ "message": "Nome, universo e poder são obrigatórios" }

//    Se válido -> 201 Created com o objeto criado (incluindo id, createdAt, updatedAt).

// Atenção ao conectar com o frontend React/Vite (:5173):
// src/app.js atual ainda NÃO configura o middleware cors().`;

export const missionTasks = [
  '**1. Subir a API e conferir o contrato real**: rode a API na porta `3000`, teste `GET /heroes` e `POST /heroes` (válido `201` e inválido `400` com `message`) usando `curl -i`, e libere CORS para `http://localhost:5173` (ou configure o proxy `/api` no Vite).',
  '**2. Listar dados (`GET /heroes`)**: no seu projeto React + Vite + Tailwind, busque `GET /heroes` ao abrir a página com `useEffect`, mostrando estado de carregamento, estado vazio quando a lista vier `[]` e erro com botão para tentar novamente.',
  '**3. Cadastrar (`POST /heroes`)**: monte um formulário controlado com `<label>` conectado aos campos `name`, `universe` e `power`, envie JSON com `Content-Type: application/json`, desative o botão enquanto salva, atualize a lista no `201` e exiba `dados.message` no `400` sem apagar o que você digitou.',
  '**4. Diagnosticar uma falha**: provoque de propósito duas falhas — (a) chamar `http://localhost:3000/heroes` a partir de `:5173` sem CORS (ou com a API parada) para ler a causa no Console e na aba Network; (b) enviar um `POST /heroes` com campo vazio para conferir o status `400` e o JSON `{ message }` no Network.',
  '**5. Conferir a tela no celular**: abra o DevTools em modo dispositivo (`360px`) — e, se possível, no celular pela rede local — conferindo que não há rolagem horizontal, que o layout empilha em 1 coluna (`grid-cols-1`) antes de expandir (`sm:`/`md:`), que os botões têm boa área de toque (`min-h-[44px]`) e que o `Tab` mostra foco visível (`focus-visible:ring-2`).',
];

export const missionCriteria = [
  '`curl http://localhost:3000/heroes` devolve `200` com JSON e `POST /heroes` responde `201` (válido) e `400` com `{ "message": "..." }` (faltando campo).',
  'A interface carrega a lista ao abrir, trata lista vazia/carregamento/erro e mantém um herói recém-cadastrado após recarregar a página (`F5`).',
  'Com a API desligada ou campo inválido, a tela mostra mensagem útil em português e preserva os dados digitados no formulário.',
  'Em `360px` de largura não existe barra de rolagem horizontal (`scrollWidth <= innerWidth`) e toda ação pode ser feita pelo teclado com foco visível.',
  'Você consegue explicar cada arquivo que escreveu (rotas/controller da API, `fetch`/estados do React e classes utilitárias/responsivas do Tailwind) sem depender de IA.',
];

export function githubDeliveryChecklist(frontendStack: string) {
  return [
    '**Link 1 — GitHub da API Node**: código próprio enviado ao GitHub (sem `node_modules/`), `package.json` com scripts funcionando e `README.md` explicando como rodar (`npm install`, `npm start`) e os contratos `GET /heroes` e `POST /heroes`.',
    `**Link 2 — GitHub do frontend ${frontendStack}**: código próprio enviado ao GitHub (sem \`node_modules/\` nem \`.env\` com segredos), Tailwind configurado, foco e responsividade, e \`README.md\` explicando como configurar a URL da API e rodar o projeto.`,
    '**Conferência final dos dois links**: abrir ambos os repositórios no navegador em janela anônima para confirmar que estão acessíveis, com o último commit visível e com os testes manuais feitos por você.',
  ];
}

export const missionGithubChecklist = githubDeliveryChecklist('React + Tailwind');
