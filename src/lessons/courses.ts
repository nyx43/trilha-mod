export interface CourseModule {
  /** Stage title in the trail. */
  title: string;
  description: string;
  optional?: boolean;
  lessonIds: string[];
}

export interface Course {
  /** Trail id, e.g. `frontend`. */
  id: string;
  title: string;
  modules: CourseModule[];
  /** The trail group each lesson is listed under. */
  groups: Record<string, string>;
}

/** Generated from the trails by `UPDATE_COURSES=1 vitest run src/lessons/courses.test.ts`. */
export const courses: Course[] = [
  {
    id: 'fundamentos',
    title: 'Fundamentos',
    modules: [
      {
        title: 'Núcleo comum: computador, arquivos e terminal',
        description:
          'Base rápida para qualquer pessoa antes de mexer com ferramentas, código, QA ou dados: pastas, caminhos e o essencial do terminal sem adivinhação.',
        lessonIds: ['fundamentos-arquivos-e-caminhos', 'fundamentos-editor-e-terminal'],
      },
      {
        title: 'Base comum de programação',
        description:
          'Para quem vai seguir para programação (Frontend, Backend, Fullstack, React, Dados ou Rust): entenda fluxo, valores, tipos, decisões, funções e erros antes da linguagem específica.',
        lessonIds: [
          'fundamentos-como-um-programa-roda',
          'fundamentos-valores-tipos-e-variaveis',
          'fundamentos-decisoes-repeticoes-e-funcoes',
          'fundamentos-lendo-erros-e-testando',
        ],
      },
    ],
    groups: {
      'fundamentos-arquivos-e-caminhos': 'fundamentos.arquivos-e-caminhos',
      'fundamentos-editor-e-terminal': 'fundamentos.editor-e-terminal',
      'fundamentos-como-um-programa-roda': 'fundamentos.como-um-programa-roda',
      'fundamentos-valores-tipos-e-variaveis': 'fundamentos.valores-tipos-e-variaveis',
      'fundamentos-decisoes-repeticoes-e-funcoes': 'fundamentos.decisoes-repeticoes-e-funcoes',
      'fundamentos-lendo-erros-e-testando': 'fundamentos.lendo-erros-e-testando',
    },
  },
  {
    id: 'frontend',
    title: 'Frontend',
    modules: [
      {
        title: 'Comece pela web',
        description:
          'Sem pré-requisito de programação. Use um editor, o navegador e o terminal; publique pequenos exercícios desde o início.',
        lessonIds: [
          'como-a-web-funciona',
          'onde-o-dado-mora',
          'seu-kit-de-trabalho',
          'git-do-zero',
          'ia-assistente-de-estudos',
        ],
      },
      {
        title: 'Páginas sem framework',
        description:
          'Aprenda estrutura e layout antes de abstrações. Faça os exercícios em etapas.',
        lessonIds: [
          'html-primeira-pagina',
          'html-semantica-e-formularios',
          'css-seletores-e-cascata',
          'css-tudo-e-caixa',
          'css-flexbox-e-grid',
          'css-responsivo',
        ],
      },
      {
        title: 'Interfaces que todos podem usar',
        description:
          'Quem usa a web de formas diferentes, como um leitor de tela lê sua página e as verificações que evitam exclusão.',
        lessonIds: ['acessibilidade-para-todos'],
      },
      {
        title: 'IA: prompting e contexto',
        description:
          'Depois dos primeiros fundamentos, pratique transformar uma dúvida em uma tarefa verificável. Use uma ferramenta por vez.',
        lessonIds: ['ia-prompts-para-aprender', 'ia-contexto-e-dados-protegidos'],
      },
      {
        title: 'Interatividade e dados',
        description:
          'O primeiro contato com programação: o console, tipos de valor, variáveis e operações, vendo a memória mudar linha a linha.',
        lessonIds: [
          'js-valores-e-variaveis',
          'js-decisoes-funcoes-e-repeticoes',
          'js-arrays-e-objetos',
          'js-dom-e-eventos',
          'js-assincrono-e-apis',
        ],
      },
      {
        title: 'IA: programação em parceria',
        description:
          'Use o primeiro projeto como contexto. Alterne pequenas implementações, leitura de código, depuração e testes.',
        lessonIds: ['ia-planejar-implementar-revisar', 'ia-depuracao-com-evidencias'],
      },
      {
        title: 'Ferramentas do projeto',
        description:
          'Automatize tarefas que você já entende. Aprenda um gerenciador de pacotes e um build tool.',
        lessonIds: ['typescript-tipos-que-protegem', 'ferramentas-npm-e-vite'],
      },
      {
        title: 'Escolha um framework',
        description:
          'React é uma opção de especialização. Vue ou Angular também podem fazer sentido conforme as vagas locais; escolha um para o primeiro projeto.',
        lessonIds: ['componentes-e-estado'],
      },
      {
        title: 'Qualidade e entrega',
        description:
          'Provar que a tela funciona como quem usa espera: testes de função, de componente e de ponta a ponta.',
        lessonIds: ['testes-de-interface', 'desempenho-e-seguranca'],
      },
      {
        title: 'IA: agentes, regras e verificação',
        description:
          'Depois de conseguir ler diffs, depurar e testar, delegue uma tarefa limitada no repositório de laboratório.',
        lessonIds: ['ia-instrucoes-e-escopo-do-agente', 'ia-validar-trabalho-gerado'],
      },
      {
        title: 'Preparação para oportunidades',
        description:
          'Comece a buscar estágio ou vagas compatíveis com seus projetos. Ajuste o estudo aos requisitos recorrentes da sua região; concluir a trilha não garante contratação.',
        lessonIds: ['carreira-e-ia'],
      },
    ],
    groups: {
      'como-a-web-funciona': 'curriculum.internet-e-http',
      'onde-o-dado-mora': 'curriculum.internet-e-http',
      'seu-kit-de-trabalho': 'curriculum.internet-e-http',
      'git-do-zero': 'curriculum.controle-de-versao',
      'ia-assistente-de-estudos': 'aiLearning.seu-assistente-de-estudos',
      'html-primeira-pagina': 'curriculum.html',
      'html-semantica-e-formularios': 'curriculum.html',
      'css-seletores-e-cascata': 'curriculum.css',
      'css-tudo-e-caixa': 'curriculum.css',
      'css-flexbox-e-grid': 'curriculum.css',
      'css-responsivo': 'curriculum.css',
      'acessibilidade-para-todos': 'curriculum.acessibilidade',
      'ia-prompts-para-aprender': 'aiLearning.prompts-para-aprender-e-construir',
      'ia-contexto-e-dados-protegidos': 'aiLearning.contexto-util-e-dados-protegidos',
      'js-valores-e-variaveis': 'curriculum.javascript',
      'js-decisoes-funcoes-e-repeticoes': 'curriculum.javascript',
      'js-arrays-e-objetos': 'curriculum.javascript',
      'js-dom-e-eventos': 'curriculum.javascript',
      'js-assincrono-e-apis': 'curriculum.javascript',
      'ia-planejar-implementar-revisar': 'aiLearning.planejar-implementar-e-revisar',
      'ia-depuracao-com-evidencias': 'aiLearning.depuracao-com-evidencias',
      'typescript-tipos-que-protegem': 'curriculum.typescript',
      'ferramentas-npm-e-vite': 'frontend.vite-pacotes-e-qualidade',
      'componentes-e-estado': 'frontend.componentes-com-react',
      'testes-de-interface': 'frontend.testes-de-interface',
      'desempenho-e-seguranca': 'frontend.desempenho-e-seguranca-web',
      'ia-instrucoes-e-escopo-do-agente': 'aiLearning.instrucoes-do-projeto-e-escopo-do-agente',
      'ia-validar-trabalho-gerado': 'aiLearning.validar-trabalho-gerado-por-ia',
      'carreira-e-ia': 'curriculum.portfolio-e-candidatura',
    },
  },
  {
    id: 'react',
    title: 'React',
    modules: [
      {
        title: 'Antes de React',
        description:
          'Esta é uma especialização de frontend. Comece após HTML, CSS, JavaScript, módulos, async/await e Git; consulte a trilha Frontend se faltar essa base.',
        lessonIds: [
          'js-valores-e-variaveis',
          'js-decisoes-funcoes-e-repeticoes',
          'js-arrays-e-objetos',
          'js-dom-e-eventos',
          'js-assincrono-e-apis',
          'typescript-tipos-que-protegem',
          'ia-assistente-de-estudos',
        ],
      },
      {
        title: 'Crie o primeiro projeto',
        description:
          'Para estudar componentes, use React com TypeScript e Vite. Em um produto, avalie também um framework conforme as necessidades de roteamento e servidor.',
        lessonIds: ['ferramentas-npm-e-vite'],
      },
      {
        title: 'Fundamentos de componentes',
        description:
          'Escreva seus primeiros componentes React: as regras do JSX, props, children, listas com key e renderização condicional.',
        lessonIds: ['react-jsx-componentes-e-props', 'react-estado-e-eventos'],
      },
      {
        title: 'IA: prompting e contexto',
        description:
          'Depois dos primeiros fundamentos, pratique transformar uma dúvida em uma tarefa verificável. Use uma ferramenta por vez.',
        lessonIds: ['ia-prompts-para-aprender', 'ia-contexto-e-dados-protegidos'],
      },
      {
        title: 'Sincronização e dados',
        description:
          'Sincronize componentes com o mundo fora do React usando useEffect com limpeza, evite efeitos desnecessários e use refs para foco e valores guardados.',
        lessonIds: ['react-effects-e-refs', 'react-rotas-e-requisicoes'],
      },
      {
        title: 'Qualidade de uma aplicação',
        description:
          'Quem usa a web de formas diferentes, como um leitor de tela lê sua página e as verificações que evitam exclusão.',
        lessonIds: ['acessibilidade-para-todos', 'react-testes-com-testing-library'],
      },
      {
        title: 'Estado compartilhado e entrega',
        description:
          'Organize estados que mudam juntos com useReducer e compartilhe valores distantes com Context, sem exagerar.',
        lessonIds: ['react-reducer-e-context', 'react-build-e-desempenho'],
      },
      {
        title: 'IA: programação em parceria',
        description:
          'Use o primeiro projeto como contexto. Alterne pequenas implementações, leitura de código, depuração e testes.',
        lessonIds: ['ia-planejar-implementar-revisar', 'ia-depuracao-com-evidencias'],
      },
      {
        title: 'IA: agentes, regras e verificação',
        description:
          'Depois de conseguir ler diffs, depurar e testar, delegue uma tarefa limitada no repositório de laboratório.',
        lessonIds: ['ia-instrucoes-e-escopo-do-agente', 'ia-validar-trabalho-gerado'],
      },
      {
        title: 'Preparação para oportunidades',
        description:
          'Comece a buscar estágio ou vagas compatíveis com seus projetos. Ajuste o estudo aos requisitos recorrentes da sua região; concluir a trilha não garante contratação.',
        lessonIds: ['carreira-e-ia'],
      },
    ],
    groups: {
      'js-valores-e-variaveis': 'react.revise-javascript',
      'js-decisoes-funcoes-e-repeticoes': 'react.revise-javascript',
      'js-arrays-e-objetos': 'react.revise-javascript',
      'js-dom-e-eventos': 'react.revise-javascript',
      'js-assincrono-e-apis': 'react.revise-javascript',
      'typescript-tipos-que-protegem': 'curriculum.typescript',
      'ia-assistente-de-estudos': 'aiLearning.seu-assistente-de-estudos',
      'ferramentas-npm-e-vite': 'react.configuracao-com-vite',
      'react-jsx-componentes-e-props': 'react.jsx-componentes-e-props',
      'react-estado-e-eventos': 'react.estado-e-eventos',
      'ia-prompts-para-aprender': 'aiLearning.prompts-para-aprender-e-construir',
      'ia-contexto-e-dados-protegidos': 'aiLearning.contexto-util-e-dados-protegidos',
      'react-effects-e-refs': 'react.effects-e-refs',
      'react-rotas-e-requisicoes': 'react.rotas-e-requisicoes',
      'acessibilidade-para-todos': 'curriculum.acessibilidade',
      'react-testes-com-testing-library': 'react.testes-com-testing-library',
      'react-reducer-e-context': 'react.reducer-e-context',
      'react-build-e-desempenho': 'react.build-e-desempenho',
      'ia-planejar-implementar-revisar': 'aiLearning.planejar-implementar-e-revisar',
      'ia-depuracao-com-evidencias': 'aiLearning.depuracao-com-evidencias',
      'ia-instrucoes-e-escopo-do-agente': 'aiLearning.instrucoes-do-projeto-e-escopo-do-agente',
      'ia-validar-trabalho-gerado': 'aiLearning.validar-trabalho-gerado-por-ia',
      'carreira-e-ia': 'curriculum.portfolio-e-candidatura',
    },
  },
  {
    id: 'backend',
    title: 'Backend',
    modules: [
      {
        title: 'Fundamentos de desenvolvimento',
        description:
          'Comece por lógica, Git e HTTP. HTML e CSS básicos ajudam a entender o cliente, mas dominar frontend não é pré-requisito para backend.',
        lessonIds: [
          'git-do-zero',
          'como-a-web-funciona',
          'onde-o-dado-mora',
          'seu-kit-de-trabalho',
          'ia-assistente-de-estudos',
        ],
      },
      {
        title: 'Escolha uma linguagem e uma stack',
        description:
          'Escolha uma opção conforme seus objetivos e as vagas locais. Faça todo o primeiro projeto na mesma stack; não estude todas em paralelo.',
        lessonIds: ['python-do-zero', 'python-listas-dicionarios-e-arquivos'],
      },
      {
        title: 'IA: prompting e contexto',
        description:
          'Depois dos primeiros fundamentos, pratique transformar uma dúvida em uma tarefa verificável. Use uma ferramenta por vez.',
        lessonIds: ['ia-prompts-para-aprender', 'ia-contexto-e-dados-protegidos'],
      },
      {
        title: 'Persistência relacional',
        description:
          'Consultar um banco de dados real com SELECT, filtrar, ordenar, contar, somar e agrupar resultados.',
        lessonIds: ['sql-consultas', 'sql-tabelas-e-relacoes'],
      },
      {
        title: 'Primeira API',
        description:
          'Como pedir e responder numa API: recursos, métodos, status, JSON, paginação, validação e o contrato que une backend, frontend e testes.',
        lessonIds: ['api-rest-e-contratos', 'banco-acesso-e-migracoes'],
      },
      {
        title: 'IA: programação em parceria',
        description:
          'Use o primeiro projeto como contexto. Alterne pequenas implementações, leitura de código, depuração e testes.',
        lessonIds: ['ia-planejar-implementar-revisar', 'ia-depuracao-com-evidencias'],
      },
      {
        title: 'Segurança e qualidade',
        description:
          'Quem é você e o que pode fazer: senhas com hash, sessões, cookies, JWT e regras que impedem uma pessoa de ver os dados de outra.',
        lessonIds: ['autenticacao-e-autorizacao', 'testes-de-backend'],
      },
      {
        title: 'Execução e operação',
        description:
          'Empacote uma aplicação em imagem, rode e investigue containers e suba aplicação e banco juntos com Docker Compose.',
        lessonIds: ['docker-e-compose', 'observabilidade-e-incidentes', 'ci-e-publicacao'],
      },
      {
        title: 'IA: agentes, regras e verificação',
        description:
          'Depois de conseguir ler diffs, depurar e testar, delegue uma tarefa limitada no repositório de laboratório.',
        lessonIds: ['ia-instrucoes-e-escopo-do-agente', 'ia-validar-trabalho-gerado'],
      },
      {
        title: 'Preparação para oportunidades',
        description:
          'Comece a buscar estágio ou vagas compatíveis com seus projetos. Ajuste o estudo aos requisitos recorrentes da sua região; concluir a trilha não garante contratação.',
        lessonIds: ['carreira-e-ia'],
      },
    ],
    groups: {
      'git-do-zero': 'curriculum.controle-de-versao',
      'como-a-web-funciona': 'curriculum.internet-e-http',
      'onde-o-dado-mora': 'curriculum.internet-e-http',
      'seu-kit-de-trabalho': 'curriculum.internet-e-http',
      'ia-assistente-de-estudos': 'aiLearning.seu-assistente-de-estudos',
      'python-do-zero': 'backend.uma-linguagem-de-backend',
      'python-listas-dicionarios-e-arquivos': 'backend.uma-linguagem-de-backend',
      'ia-prompts-para-aprender': 'aiLearning.prompts-para-aprender-e-construir',
      'ia-contexto-e-dados-protegidos': 'aiLearning.contexto-util-e-dados-protegidos',
      'sql-consultas': 'curriculum.sql-e-postgresql',
      'sql-tabelas-e-relacoes': 'curriculum.sql-e-postgresql',
      'api-rest-e-contratos': 'backend.api-rest-e-contratos',
      'banco-acesso-e-migracoes': 'backend.acesso-a-dados-e-migracoes',
      'ia-planejar-implementar-revisar': 'aiLearning.planejar-implementar-e-revisar',
      'ia-depuracao-com-evidencias': 'aiLearning.depuracao-com-evidencias',
      'autenticacao-e-autorizacao': 'backend.autenticacao-e-autorizacao',
      'testes-de-backend': 'backend.testes-e-design-simples',
      'docker-e-compose': 'backend.containers-e-observabilidade',
      'observabilidade-e-incidentes': 'backend.containers-e-observabilidade',
      'ci-e-publicacao': 'curriculum.ci-e-publicacao',
      'ia-instrucoes-e-escopo-do-agente': 'aiLearning.instrucoes-do-projeto-e-escopo-do-agente',
      'ia-validar-trabalho-gerado': 'aiLearning.validar-trabalho-gerado-por-ia',
      'carreira-e-ia': 'curriculum.portfolio-e-candidatura',
    },
  },
  {
    id: 'fullstack',
    title: 'Fullstack',
    modules: [
      {
        title: 'Uma base para os dois lados',
        description:
          'Construa um produto pequeno de ponta a ponta. Se estiver começando do zero, aprofunde primeiro Frontend ou Backend; não tente dominar duas carreiras de uma vez.',
        lessonIds: [
          'como-a-web-funciona',
          'onde-o-dado-mora',
          'seu-kit-de-trabalho',
          'git-do-zero',
          'ia-assistente-de-estudos',
        ],
      },
      {
        title: 'Interface sem abstrações',
        description:
          'Tags, elementos e atributos: como o HTML dá significado ao conteúdo e como o navegador o transforma numa árvore.',
        lessonIds: [
          'html-primeira-pagina',
          'html-semantica-e-formularios',
          'css-seletores-e-cascata',
          'css-tudo-e-caixa',
          'css-flexbox-e-grid',
          'css-responsivo',
          'js-valores-e-variaveis',
          'js-decisoes-funcoes-e-repeticoes',
          'js-arrays-e-objetos',
          'js-dom-e-eventos',
          'js-assincrono-e-apis',
        ],
      },
      {
        title: 'IA: prompting e contexto',
        description:
          'Depois dos primeiros fundamentos, pratique transformar uma dúvida em uma tarefa verificável. Use uma ferramenta por vez.',
        lessonIds: ['ia-prompts-para-aprender', 'ia-contexto-e-dados-protegidos'],
      },
      {
        title: 'Uma stack para o produto',
        description:
          'TypeScript com React e Node.js permite reutilizar a linguagem. Outra combinação já conhecida também serve; escolha uma e mantenha o foco.',
        lessonIds: [
          'typescript-tipos-que-protegem',
          'componentes-e-estado',
          'react-jsx-componentes-e-props',
          'react-estado-e-eventos',
          'node-e-express',
        ],
      },
      {
        title: 'Dados e contrato',
        description:
          'Consultar um banco de dados real com SELECT, filtrar, ordenar, contar, somar e agrupar resultados.',
        lessonIds: [
          'sql-consultas',
          'sql-tabelas-e-relacoes',
          'api-rest-e-contratos',
          'integracao-front-e-api',
        ],
      },
      {
        title: 'IA: programação em parceria',
        description:
          'Use o primeiro projeto como contexto. Alterne pequenas implementações, leitura de código, depuração e testes.',
        lessonIds: ['ia-planejar-implementar-revisar', 'ia-depuracao-com-evidencias'],
      },
      {
        title: 'Acesso, inclusão e testes',
        description:
          'Quem é você e o que pode fazer: senhas com hash, sessões, cookies, JWT e regras que impedem uma pessoa de ver os dados de outra.',
        lessonIds: [
          'autenticacao-e-autorizacao',
          'acessibilidade-para-todos',
          'playwright-para-web',
        ],
      },
      {
        title: 'Entrega e operação básica',
        description:
          'Como um robô confere cada mudança antes de ela seguir: workflows do GitHub Actions, leitura de falhas, segredos e publicação de um site.',
        lessonIds: ['ci-e-publicacao', 'observabilidade-e-incidentes'],
      },
      {
        title: 'IA: agentes, regras e verificação',
        description:
          'Depois de conseguir ler diffs, depurar e testar, delegue uma tarefa limitada no repositório de laboratório.',
        lessonIds: ['ia-instrucoes-e-escopo-do-agente', 'ia-validar-trabalho-gerado'],
      },
      {
        title: 'Preparação para oportunidades',
        description:
          'Comece a buscar estágio ou vagas compatíveis com seus projetos. Ajuste o estudo aos requisitos recorrentes da sua região; concluir a trilha não garante contratação.',
        lessonIds: ['carreira-e-ia'],
      },
    ],
    groups: {
      'como-a-web-funciona': 'curriculum.internet-e-http',
      'onde-o-dado-mora': 'curriculum.internet-e-http',
      'seu-kit-de-trabalho': 'curriculum.internet-e-http',
      'git-do-zero': 'curriculum.controle-de-versao',
      'ia-assistente-de-estudos': 'aiLearning.seu-assistente-de-estudos',
      'html-primeira-pagina': 'curriculum.html',
      'html-semantica-e-formularios': 'curriculum.html',
      'css-seletores-e-cascata': 'curriculum.css',
      'css-tudo-e-caixa': 'curriculum.css',
      'css-flexbox-e-grid': 'curriculum.css',
      'css-responsivo': 'curriculum.css',
      'js-valores-e-variaveis': 'curriculum.javascript',
      'js-decisoes-funcoes-e-repeticoes': 'curriculum.javascript',
      'js-arrays-e-objetos': 'curriculum.javascript',
      'js-dom-e-eventos': 'curriculum.javascript',
      'js-assincrono-e-apis': 'curriculum.javascript',
      'ia-prompts-para-aprender': 'aiLearning.prompts-para-aprender-e-construir',
      'ia-contexto-e-dados-protegidos': 'aiLearning.contexto-util-e-dados-protegidos',
      'typescript-tipos-que-protegem': 'curriculum.typescript',
      'componentes-e-estado': 'fullstack.react-e-node-js',
      'react-jsx-componentes-e-props': 'fullstack.react-e-node-js',
      'react-estado-e-eventos': 'fullstack.react-e-node-js',
      'node-e-express': 'fullstack.react-e-node-js',
      'sql-consultas': 'curriculum.sql-e-postgresql',
      'sql-tabelas-e-relacoes': 'curriculum.sql-e-postgresql',
      'api-rest-e-contratos': 'fullstack.integracao-http',
      'integracao-front-e-api': 'fullstack.integracao-http',
      'ia-planejar-implementar-revisar': 'aiLearning.planejar-implementar-e-revisar',
      'ia-depuracao-com-evidencias': 'aiLearning.depuracao-com-evidencias',
      'autenticacao-e-autorizacao': 'fullstack.sessoes-e-permissoes',
      'acessibilidade-para-todos': 'curriculum.acessibilidade',
      'playwright-para-web': 'fullstack.testes-de-ponta-a-ponta',
      'ci-e-publicacao': 'curriculum.ci-e-publicacao',
      'observabilidade-e-incidentes': 'fullstack.configuracao-e-monitoramento',
      'ia-instrucoes-e-escopo-do-agente': 'aiLearning.instrucoes-do-projeto-e-escopo-do-agente',
      'ia-validar-trabalho-gerado': 'aiLearning.validar-trabalho-gerado-por-ia',
      'carreira-e-ia': 'curriculum.portfolio-e-candidatura',
    },
  },
  {
    id: 'devops',
    title: 'DevOps',
    modules: [
      {
        title: 'Base para operar sistemas',
        description:
          'DevOps envolve desenvolvimento e operação. Para começar, pratique Linux, redes, Git e uma aplicação simples; suporte, infraestrutura e desenvolvimento também podem ser portas de entrada.',
        lessonIds: [
          'git-do-zero',
          'como-a-web-funciona',
          'onde-o-dado-mora',
          'seu-kit-de-trabalho',
          'ia-assistente-de-estudos',
        ],
      },
      {
        title: 'Linux e redes na prática',
        description:
          'Ande pelo sistema de arquivos de um servidor, leia permissões, investigue logs com pipes e controle processos pelo terminal.',
        lessonIds: ['linux-e-terminal', 'redes-e-diagnostico'],
      },
      {
        title: 'Automação simples',
        description:
          'Comece com shell; use Python para scripts com mais lógica. Go, Rust e C++ são especializações, não uma lista obrigatória.',
        lessonIds: [
          'python-do-zero',
          'python-listas-dicionarios-e-arquivos',
          'shell-scripts-e-automacao',
        ],
      },
      {
        title: 'IA: prompting e contexto',
        description:
          'Depois dos primeiros fundamentos, pratique transformar uma dúvida em uma tarefa verificável. Use uma ferramenta por vez.',
        lessonIds: ['ia-prompts-para-aprender', 'ia-contexto-e-dados-protegidos'],
      },
      {
        title: 'Containers antes de orquestração',
        description:
          'Empacote uma aplicação em imagem, rode e investigue containers e suba aplicação e banco juntos com Docker Compose.',
        lessonIds: ['docker-e-compose'],
      },
      {
        title: 'CI/CD e segurança de entrega',
        description:
          'Do commit à produção sem susto: etapas do pipeline, artefatos versionados, ambientes, estratégias de deploy, rollback e feature flags.',
        lessonIds: ['pipeline-de-entrega'],
      },
      {
        title: 'Nuvem e infraestrutura como código',
        description:
          'Aprenda conceitos de um provedor. A documentação é gratuita; serviços podem ser cobrados. Os exercícios principais podem ser feitos localmente.',
        lessonIds: ['conceitos-de-nuvem', 'terraform-e-estado'],
      },
      {
        title: 'Confiabilidade e operação',
        description:
          'Enxergar o sistema por dentro e reagir quando ele falha: logs, métricas, traces, SLOs, alertas úteis e relatos sem culpados.',
        lessonIds: ['observabilidade-e-incidentes'],
      },
      {
        title: 'IA: programação em parceria',
        description:
          'Use o primeiro projeto como contexto. Alterne pequenas implementações, leitura de código, depuração e testes.',
        lessonIds: ['ia-planejar-implementar-revisar', 'ia-depuracao-com-evidencias'],
      },
      {
        title: 'IA: agentes, regras e verificação',
        description:
          'Depois de conseguir ler diffs, depurar e testar, delegue uma tarefa limitada no repositório de laboratório.',
        lessonIds: ['ia-instrucoes-e-escopo-do-agente', 'ia-validar-trabalho-gerado'],
      },
      {
        title: 'Preparação para oportunidades',
        description:
          'Comece a buscar estágio ou vagas compatíveis com seus projetos. Ajuste o estudo aos requisitos recorrentes da sua região; concluir a trilha não garante contratação.',
        lessonIds: ['carreira-e-ia'],
      },
    ],
    groups: {
      'git-do-zero': 'curriculum.controle-de-versao',
      'como-a-web-funciona': 'curriculum.internet-e-http',
      'onde-o-dado-mora': 'curriculum.internet-e-http',
      'seu-kit-de-trabalho': 'curriculum.internet-e-http',
      'ia-assistente-de-estudos': 'aiLearning.seu-assistente-de-estudos',
      'linux-e-terminal': 'devops.linux-e-terminal',
      'redes-e-diagnostico': 'devops.redes-e-diagnostico',
      'python-do-zero': 'devops.shell-e-python',
      'python-listas-dicionarios-e-arquivos': 'devops.shell-e-python',
      'shell-scripts-e-automacao': 'devops.shell-e-python',
      'ia-prompts-para-aprender': 'aiLearning.prompts-para-aprender-e-construir',
      'ia-contexto-e-dados-protegidos': 'aiLearning.contexto-util-e-dados-protegidos',
      'docker-e-compose': 'devops.docker-e-compose',
      'pipeline-de-entrega': 'devops.pipeline-de-entrega',
      'conceitos-de-nuvem': 'devops.conceitos-de-nuvem',
      'terraform-e-estado': 'devops.terraform-e-estado',
      'observabilidade-e-incidentes': 'devops.observabilidade-e-incidentes',
      'ia-planejar-implementar-revisar': 'aiLearning.planejar-implementar-e-revisar',
      'ia-depuracao-com-evidencias': 'aiLearning.depuracao-com-evidencias',
      'ia-instrucoes-e-escopo-do-agente': 'aiLearning.instrucoes-do-projeto-e-escopo-do-agente',
      'ia-validar-trabalho-gerado': 'aiLearning.validar-trabalho-gerado-por-ia',
      'carreira-e-ia': 'curriculum.portfolio-e-candidatura',
    },
  },
  {
    id: 'data-engineer',
    title: 'Engenharia de Dados',
    modules: [
      {
        title: 'Comece com programação e dados',
        description:
          'Engenharia de Dados exige programação, SQL e operação de pipelines. Análise de dados, BI e estágio em dados também podem servir como etapas de entrada.',
        lessonIds: [
          'python-do-zero',
          'python-listas-dicionarios-e-arquivos',
          'python-para-dados',
          'git-do-zero',
          'carreira-em-dados',
          'ia-assistente-de-estudos',
        ],
      },
      {
        title: 'SQL antes de ferramentas distribuídas',
        description:
          'Consultar um banco de dados real com SELECT, filtrar, ordenar, contar, somar e agrupar resultados.',
        lessonIds: ['sql-consultas', 'sql-tabelas-e-relacoes', 'sql-analitico'],
      },
      {
        title: 'IA: prompting e contexto',
        description:
          'Depois dos primeiros fundamentos, pratique transformar uma dúvida em uma tarefa verificável. Use uma ferramenta por vez.',
        lessonIds: ['ia-prompts-para-aprender', 'ia-contexto-e-dados-protegidos'],
      },
      {
        title: 'Modelagem e armazenamento',
        description:
          'Tabelas fato e dimensão, esquema estrela, granularidade, histórico com SCD tipo 2, formatos por linha e por coluna, particionamento e onde guardar os dados.',
        lessonIds: ['modelagem-analitica-e-formatos'],
      },
      {
        title: 'Ingestão e transformação',
        description:
          'Como trazer dados de uma fonte, tratar e carregar num destino todo dia, sem duplicar, sem perder nada e se recuperando de falhas.',
        lessonIds: ['pipelines-batch', 'transformacoes-com-dbt'],
      },
      {
        title: 'IA: programação em parceria',
        description:
          'Use o primeiro projeto como contexto. Alterne pequenas implementações, leitura de código, depuração e testes.',
        lessonIds: ['ia-planejar-implementar-revisar', 'ia-depuracao-com-evidencias'],
      },
      {
        title: 'Orquestração e confiabilidade',
        description:
          'Agende pipelines com dependências, novas tentativas e reprocessamento, entendendo DAGs, backfill, sensores e XCom.',
        lessonIds: ['orquestracao-com-airflow', 'qualidade-e-governanca'],
      },
      {
        title: 'Entrega e armazenamento em nuvem',
        description:
          'Conceitos de nuvem são úteis, mas o portfólio pode rodar localmente. Serviços e warehouses podem ter custo.',
        lessonIds: ['docker-e-compose', 'ci-e-publicacao', 'conceitos-de-nuvem'],
      },
      {
        title: 'IA: agentes, regras e verificação',
        description:
          'Depois de conseguir ler diffs, depurar e testar, delegue uma tarefa limitada no repositório de laboratório.',
        lessonIds: ['ia-instrucoes-e-escopo-do-agente', 'ia-validar-trabalho-gerado'],
      },
      {
        title: 'Preparação para oportunidades',
        description:
          'Comece a buscar estágio ou vagas compatíveis com seus projetos. Ajuste o estudo aos requisitos recorrentes da sua região; concluir a trilha não garante contratação.',
        lessonIds: ['carreira-e-ia'],
      },
    ],
    groups: {
      'python-do-zero': 'dataEngineering.python-para-dados',
      'python-listas-dicionarios-e-arquivos': 'dataEngineering.python-para-dados',
      'python-para-dados': 'dataEngineering.python-para-dados',
      'git-do-zero': 'curriculum.controle-de-versao',
      'carreira-em-dados': 'dataEngineering.carreira-em-dados',
      'ia-assistente-de-estudos': 'aiLearning.seu-assistente-de-estudos',
      'sql-consultas': 'curriculum.sql-e-postgresql',
      'sql-tabelas-e-relacoes': 'curriculum.sql-e-postgresql',
      'sql-analitico': 'dataEngineering.sql-analitico',
      'ia-prompts-para-aprender': 'aiLearning.prompts-para-aprender-e-construir',
      'ia-contexto-e-dados-protegidos': 'aiLearning.contexto-util-e-dados-protegidos',
      'modelagem-analitica-e-formatos': 'dataEngineering.modelagem-analitica-e-formatos',
      'pipelines-batch': 'dataEngineering.pipelines-batch',
      'transformacoes-com-dbt': 'dataEngineering.transformacoes-com-dbt',
      'ia-planejar-implementar-revisar': 'aiLearning.planejar-implementar-e-revisar',
      'ia-depuracao-com-evidencias': 'aiLearning.depuracao-com-evidencias',
      'orquestracao-com-airflow': 'dataEngineering.orquestracao-com-airflow',
      'qualidade-e-governanca': 'dataEngineering.qualidade-e-governanca',
      'docker-e-compose': 'dataEngineering.containers-ci-e-nuvem',
      'ci-e-publicacao': 'dataEngineering.containers-ci-e-nuvem',
      'conceitos-de-nuvem': 'dataEngineering.containers-ci-e-nuvem',
      'ia-instrucoes-e-escopo-do-agente': 'aiLearning.instrucoes-do-projeto-e-escopo-do-agente',
      'ia-validar-trabalho-gerado': 'aiLearning.validar-trabalho-gerado-por-ia',
      'carreira-e-ia': 'curriculum.portfolio-e-candidatura',
    },
  },
  {
    id: 'test',
    title: 'Testes / QA',
    modules: [
      {
        title: 'Fundamentos de qualidade',
        description:
          'É possível começar por testes manuais e análise de produto. Automação vem depois de entender riscos, comportamento esperado e investigação de falhas.',
        lessonIds: ['fundamentos-de-teste', 'ia-assistente-de-estudos'],
      },
      {
        title: 'Investigação e desenho de testes',
        description:
          'Partição de equivalência, valor-limite, tabela de decisão e transição de estados para escolher poucos testes que revelam muito, e risco para decidir o que vem primeiro.',
        lessonIds: ['tecnicas-e-riscos', 'exploratorio-e-relato-de-bugs'],
      },
      {
        title: 'IA: prompting e contexto',
        description:
          'Depois dos primeiros fundamentos, pratique transformar uma dúvida em uma tarefa verificável. Use uma ferramenta por vez.',
        lessonIds: ['ia-prompts-para-aprender', 'ia-contexto-e-dados-protegidos'],
      },
      {
        title: 'Base técnica para testar',
        description:
          'O caminho de um clique até a página aparecer: cliente, servidor, endereço, DNS e a conversa em HTTP.',
        lessonIds: [
          'como-a-web-funciona',
          'onde-o-dado-mora',
          'seu-kit-de-trabalho',
          'git-do-zero',
          'sql-consultas',
          'api-rest-e-contratos',
        ],
      },
      {
        title: 'Escolha uma linguagem',
        description:
          'TypeScript combina com Playwright; Python é outra opção. Se sua equipe usa Java, Selenium ou outra stack, adapte a escolha mantendo os conceitos.',
        lessonIds: ['python-do-zero', 'python-listas-dicionarios-e-arquivos'],
      },
      {
        title: 'Automação de API e navegador',
        description:
          'Como conferir status, corpo, cabeçalhos, erros e permissões de uma API com testes automatizados e isolados.',
        lessonIds: ['testes-de-api', 'playwright-para-web'],
      },
      {
        title: 'Qualidade contínua',
        description:
          'Como um robô confere cada mudança antes de ela seguir: workflows do GitHub Actions, leitura de falhas, segredos e publicação de um site.',
        lessonIds: ['ci-e-publicacao', 'estrategia-de-cobertura-e-ci', 'acessibilidade-para-todos'],
      },
      {
        title: 'IA: programação em parceria',
        description:
          'Use o primeiro projeto como contexto. Alterne pequenas implementações, leitura de código, depuração e testes.',
        lessonIds: ['ia-planejar-implementar-revisar', 'ia-depuracao-com-evidencias'],
      },
      {
        title: 'IA: agentes, regras e verificação',
        description:
          'Depois de conseguir ler diffs, depurar e testar, delegue uma tarefa limitada no repositório de laboratório.',
        lessonIds: ['ia-instrucoes-e-escopo-do-agente', 'ia-validar-trabalho-gerado'],
      },
      {
        title: 'Preparação para oportunidades',
        description:
          'Comece a buscar estágio ou vagas compatíveis com seus projetos. Ajuste o estudo aos requisitos recorrentes da sua região; concluir a trilha não garante contratação.',
        lessonIds: ['carreira-e-ia'],
      },
    ],
    groups: {
      'fundamentos-de-teste': 'test.fundamentos-de-teste',
      'ia-assistente-de-estudos': 'aiLearning.seu-assistente-de-estudos',
      'tecnicas-e-riscos': 'test.tecnicas-e-riscos',
      'exploratorio-e-relato-de-bugs': 'test.testes-exploratorios-e-relato-de-bugs',
      'ia-prompts-para-aprender': 'aiLearning.prompts-para-aprender-e-construir',
      'ia-contexto-e-dados-protegidos': 'aiLearning.contexto-util-e-dados-protegidos',
      'como-a-web-funciona': 'curriculum.internet-e-http',
      'onde-o-dado-mora': 'curriculum.internet-e-http',
      'seu-kit-de-trabalho': 'curriculum.internet-e-http',
      'git-do-zero': 'curriculum.controle-de-versao',
      'sql-consultas': 'test.api-e-sql-basicos',
      'api-rest-e-contratos': 'test.api-e-sql-basicos',
      'python-do-zero': 'test.programacao-para-automacao',
      'python-listas-dicionarios-e-arquivos': 'test.programacao-para-automacao',
      'testes-de-api': 'test.testes-de-api',
      'playwright-para-web': 'test.playwright-para-web',
      'ci-e-publicacao': 'test.ci-e-estrategia-de-cobertura',
      'estrategia-de-cobertura-e-ci': 'test.ci-e-estrategia-de-cobertura',
      'acessibilidade-para-todos': 'curriculum.acessibilidade',
      'ia-planejar-implementar-revisar': 'aiLearning.planejar-implementar-e-revisar',
      'ia-depuracao-com-evidencias': 'aiLearning.depuracao-com-evidencias',
      'ia-instrucoes-e-escopo-do-agente': 'aiLearning.instrucoes-do-projeto-e-escopo-do-agente',
      'ia-validar-trabalho-gerado': 'aiLearning.validar-trabalho-gerado-por-ia',
      'carreira-e-ia': 'curriculum.portfolio-e-candidatura',
    },
  },
  {
    id: 'entrevistas',
    title: 'Entrevistas',
    modules: [
      {
        title: 'Prepare-se para uma vaga concreta',
        description:
          'Esta trilha complementa uma carreira. Comece depois de construir um projeto; adapte a preparação ao nível e ao formato do processo seletivo.',
        lessonIds: ['curriculo-vaga-e-apresentacao', 'ia-assistente-de-estudos'],
      },
      {
        title: 'Exercícios próximos ao trabalho',
        description:
          'Como conduzir um live coding em voz alta, depurar com método sob pressão, revisar código priorizando riscos e provar a correção com um teste.',
        lessonIds: ['codigo-depuracao-e-revisao', 'http-dados-e-seguranca-na-entrevista'],
      },
      {
        title: 'Algoritmos essenciais',
        description:
          'Estude conforme o processo pedir. Problemas de produto e código legível também fazem parte da preparação.',
        lessonIds: ['arrays-mapas-e-complexidade', 'raciocinio-e-comunicacao'],
      },
      {
        title: 'IA: prompting e contexto',
        description:
          'Depois dos primeiros fundamentos, pratique transformar uma dúvida em uma tarefa verificável. Use uma ferramenta por vez.',
        lessonIds: ['ia-prompts-para-aprender', 'ia-contexto-e-dados-protegidos'],
      },
      {
        title: 'IA: simulação e feedback',
        description:
          'Use a ferramenta para praticar antes do processo. Durante uma avaliação real, siga as regras comunicadas pela equipe.',
        lessonIds: ['ia-treinar-explicacao'],
      },
      {
        title: 'Preparação por especialidade',
        description:
          'Um plano de revisão para a sua carreira, com diário de lacunas, revisão espaçada, entrevistas simuladas e um jeito saudável de lidar com recusas.',
        lessonIds: ['revise-a-carreira-escolhida', 'carreira-e-ia'],
      },
      {
        title: 'Processo seletivo e acompanhamento',
        description:
          'Do enunciado à entrega: escopo, tempo, README, testes, commits, trade-offs e as perguntas que você faz à equipe.',
        lessonIds: ['desafio-tecnico-e-conversa'],
      },
    ],
    groups: {
      'curriculo-vaga-e-apresentacao': 'entrevistas.curriculo-vaga-e-apresentacao',
      'ia-assistente-de-estudos': 'aiLearning.seu-assistente-de-estudos',
      'codigo-depuracao-e-revisao': 'entrevistas.codigo-depuracao-e-revisao',
      'http-dados-e-seguranca-na-entrevista': 'entrevistas.http-dados-e-seguranca',
      'arrays-mapas-e-complexidade': 'entrevistas.arrays-mapas-e-complexidade',
      'raciocinio-e-comunicacao': 'entrevistas.raciocinio-e-comunicacao',
      'ia-prompts-para-aprender': 'aiLearning.prompts-para-aprender-e-construir',
      'ia-contexto-e-dados-protegidos': 'aiLearning.contexto-util-e-dados-protegidos',
      'ia-treinar-explicacao': 'aiLearning.treine-explicacao-e-raciocinio',
      'revise-a-carreira-escolhida': 'entrevistas.revise-a-carreira-escolhida',
      'carreira-e-ia': 'curriculum.ia-no-fluxo-de-trabalho',
      'desafio-tecnico-e-conversa': 'entrevistas.desafio-tecnico-e-conversa-com-a-equipe',
    },
  },
  {
    id: 'es-26-2-arrays-mapas-e-complexidade',
    title: 'Arrays, mapas e complexidade',
    modules: [
      {
        title: 'Complexidade de Algoritmos e Estruturas de Dados',
        description:
          'Da escolha de estruturas em memória à análise formal de custo: pilhas, filas, fila circular, notação assintótica e ordenação eficiente.',
        lessonIds: ['arrays-mapas-e-complexidade'],
      },
    ],
    groups: {
      'arrays-mapas-e-complexidade': 'es262.arrays-mapas-complexidade',
    },
  },
  {
    id: 'es-26-2-ed-pilhas-filas-e-fila-circular',
    title: 'Pilhas, filas e fila circular sem vazamento',
    modules: [
      {
        title: 'Complexidade de Algoritmos e Estruturas de Dados',
        description:
          'Da escolha de estruturas em memória à análise formal de custo: pilhas, filas, fila circular, notação assintótica e ordenação eficiente.',
        lessonIds: ['ed-pilhas-filas-e-fila-circular'],
      },
    ],
    groups: {
      'ed-pilhas-filas-e-fila-circular': 'es262.pilhas-filas-circular',
    },
  },
  {
    id: 'es-26-2-alg-complexidade-e-ordenacao-simples',
    title: 'Notação assintótica e ordenação elementar',
    modules: [
      {
        title: 'Complexidade de Algoritmos e Estruturas de Dados',
        description:
          'Da escolha de estruturas em memória à análise formal de custo: pilhas, filas, fila circular, notação assintótica e ordenação eficiente.',
        lessonIds: ['alg-complexidade-e-ordenacao-simples'],
      },
    ],
    groups: {
      'alg-complexidade-e-ordenacao-simples': 'es262.complexidade-ordenacao-simples',
    },
  },
  {
    id: 'es-26-2-alg-mergesort-quicksort-e-continuidade',
    title: 'Merge Sort, Quick Sort e estruturas avançadas',
    modules: [
      {
        title: 'Complexidade de Algoritmos e Estruturas de Dados',
        description:
          'Da escolha de estruturas em memória à análise formal de custo: pilhas, filas, fila circular, notação assintótica e ordenação eficiente.',
        lessonIds: ['alg-mergesort-quicksort-e-continuidade'],
      },
    ],
    groups: {
      'alg-mergesort-quicksort-e-continuidade': 'es262.dividir-conquistar-estruturas',
    },
  },
  {
    id: 'es-26-2-ia-assistente-de-estudos',
    title: 'IA como assistente de estudos',
    modules: [
      {
        title: 'Complexidade de Algoritmos e Estruturas de Dados',
        description:
          'Da escolha de estruturas em memória à análise formal de custo: pilhas, filas, fila circular, notação assintótica e ordenação eficiente.',
        lessonIds: ['ia-assistente-de-estudos'],
      },
    ],
    groups: {
      'ia-assistente-de-estudos': 'aiLearning.seu-assistente-de-estudos',
    },
  },
  {
    id: 'es-26-2-ia-prompts-para-aprender',
    title: 'Prompts para aprender e construir',
    modules: [
      {
        title: 'IA: prompting e contexto',
        description:
          'Depois dos primeiros fundamentos, pratique transformar uma dúvida em uma tarefa verificável. Use uma ferramenta por vez.',
        lessonIds: ['ia-prompts-para-aprender'],
      },
    ],
    groups: {
      'ia-prompts-para-aprender': 'aiLearning.prompts-para-aprender-e-construir',
    },
  },
  {
    id: 'es-26-2-ia-contexto-e-dados-protegidos',
    title: 'Contexto útil e dados protegidos',
    modules: [
      {
        title: 'IA: prompting e contexto',
        description:
          'Depois dos primeiros fundamentos, pratique transformar uma dúvida em uma tarefa verificável. Use uma ferramenta por vez.',
        lessonIds: ['ia-contexto-e-dados-protegidos'],
      },
    ],
    groups: {
      'ia-contexto-e-dados-protegidos': 'aiLearning.contexto-util-e-dados-protegidos',
    },
  },
  {
    id: 'es-26-2-como-a-web-funciona',
    title: 'Como a web funciona',
    modules: [
      {
        title: 'Desenvolvimento de Softwares para Web',
        description:
          'Do contrato HTTP e UI reativa com React e Tailwind até arquitetura Django full-stack, depuração de bugs reais e mensageria assíncrona com RabbitMQ.',
        lessonIds: ['como-a-web-funciona'],
      },
    ],
    groups: {
      'como-a-web-funciona': 'es262.web-rest-e-dados',
    },
  },
  {
    id: 'es-26-2-onde-o-dado-mora',
    title: 'Onde o dado mora',
    modules: [
      {
        title: 'Desenvolvimento de Softwares para Web',
        description:
          'Do contrato HTTP e UI reativa com React e Tailwind até arquitetura Django full-stack, depuração de bugs reais e mensageria assíncrona com RabbitMQ.',
        lessonIds: ['onde-o-dado-mora'],
      },
    ],
    groups: {
      'onde-o-dado-mora': 'es262.web-rest-e-dados',
    },
  },
  {
    id: 'es-26-2-api-rest-e-contratos',
    title: 'API REST e contratos',
    modules: [
      {
        title: 'Desenvolvimento de Softwares para Web',
        description:
          'Do contrato HTTP e UI reativa com React e Tailwind até arquitetura Django full-stack, depuração de bugs reais e mensageria assíncrona com RabbitMQ.',
        lessonIds: ['api-rest-e-contratos'],
      },
    ],
    groups: {
      'api-rest-e-contratos': 'es262.web-rest-e-dados',
    },
  },
  {
    id: 'es-26-2-node-e-express',
    title: 'Node.js e Express',
    modules: [
      {
        title: 'Desenvolvimento de Softwares para Web',
        description:
          'Do contrato HTTP e UI reativa com React e Tailwind até arquitetura Django full-stack, depuração de bugs reais e mensageria assíncrona com RabbitMQ.',
        lessonIds: ['node-e-express'],
      },
    ],
    groups: {
      'node-e-express': 'es262.web-node-e-express',
    },
  },
  {
    id: 'es-26-2-react-jsx-componentes-e-props',
    title: 'JSX, componentes e props',
    modules: [
      {
        title: 'Desenvolvimento de Softwares para Web',
        description:
          'Do contrato HTTP e UI reativa com React e Tailwind até arquitetura Django full-stack, depuração de bugs reais e mensageria assíncrona com RabbitMQ.',
        lessonIds: ['react-jsx-componentes-e-props'],
      },
    ],
    groups: {
      'react-jsx-componentes-e-props': 'es262.web-react-e-tailwind',
    },
  },
  {
    id: 'es-26-2-react-estado-e-eventos',
    title: 'Estado e eventos',
    modules: [
      {
        title: 'Desenvolvimento de Softwares para Web',
        description:
          'Do contrato HTTP e UI reativa com React e Tailwind até arquitetura Django full-stack, depuração de bugs reais e mensageria assíncrona com RabbitMQ.',
        lessonIds: ['react-estado-e-eventos'],
      },
    ],
    groups: {
      'react-estado-e-eventos': 'es262.web-react-e-tailwind',
    },
  },
  {
    id: 'es-26-2-react-effects-e-refs',
    title: 'Effects e refs',
    modules: [
      {
        title: 'Desenvolvimento de Softwares para Web',
        description:
          'Do contrato HTTP e UI reativa com React e Tailwind até arquitetura Django full-stack, depuração de bugs reais e mensageria assíncrona com RabbitMQ.',
        lessonIds: ['react-effects-e-refs'],
      },
    ],
    groups: {
      'react-effects-e-refs': 'es262.web-react-e-tailwind',
    },
  },
  {
    id: 'es-26-2-tailwind-na-pratica',
    title: 'Tailwind na prática',
    modules: [
      {
        title: 'Desenvolvimento de Softwares para Web',
        description:
          'Do contrato HTTP e UI reativa com React e Tailwind até arquitetura Django full-stack, depuração de bugs reais e mensageria assíncrona com RabbitMQ.',
        lessonIds: ['tailwind-na-pratica'],
      },
    ],
    groups: {
      'tailwind-na-pratica': 'es262.web-tailwind',
    },
  },
  {
    id: 'es-26-2-web-django-arquitetura-e-depuracao',
    title: 'Django full-stack, Capture the Bug e Monólito vs. Microsserviços',
    modules: [
      {
        title: 'Desenvolvimento de Softwares para Web',
        description:
          'Do contrato HTTP e UI reativa com React e Tailwind até arquitetura Django full-stack, depuração de bugs reais e mensageria assíncrona com RabbitMQ.',
        lessonIds: ['web-django-arquitetura-e-depuracao'],
      },
    ],
    groups: {
      'web-django-arquitetura-e-depuracao': 'es262.web-django-depuracao',
    },
  },
  {
    id: 'es-26-2-web-mensageria-rabbitmq-e-eventos',
    title: 'Mensageria assíncrona com RabbitMQ, DLQ e Idempotência',
    modules: [
      {
        title: 'Desenvolvimento de Softwares para Web',
        description:
          'Do contrato HTTP e UI reativa com React e Tailwind até arquitetura Django full-stack, depuração de bugs reais e mensageria assíncrona com RabbitMQ.',
        lessonIds: ['web-mensageria-rabbitmq-e-eventos'],
      },
    ],
    groups: {
      'web-mensageria-rabbitmq-e-eventos': 'es262.web-mensageria-rabbitmq',
    },
  },
  {
    id: 'es-26-2-req-elicitacao-casos-de-uso-e-invest',
    title: 'Elicitação, Requisitos Testáveis, Casos de Uso e INVEST/BDD',
    modules: [
      {
        title: 'Engenharia de Requisitos de Softwares',
        description:
          'Transforme necessidades vagas de stakeholders em requisitos testáveis, casos de uso, histórias INVEST, especificações SRS e mudanças rastreáveis.',
        lessonIds: ['req-elicitacao-casos-de-uso-e-invest'],
      },
    ],
    groups: {
      'req-elicitacao-casos-de-uso-e-invest': 'es262.requisitos-elicitacao-invest',
    },
  },
  {
    id: 'es-26-2-req-especificacao-prototipagem-e-mudancas',
    title: 'Especificação SRS, Prototipagem, Rastreabilidade e Priorização',
    modules: [
      {
        title: 'Engenharia de Requisitos de Softwares',
        description:
          'Transforme necessidades vagas de stakeholders em requisitos testáveis, casos de uso, histórias INVEST, especificações SRS e mudanças rastreáveis.',
        lessonIds: ['req-especificacao-prototipagem-e-mudancas'],
      },
    ],
    groups: {
      'req-especificacao-prototipagem-e-mudancas': 'es262.requisitos-ieee-prototipagem-mudancas',
    },
  },
  {
    id: 'es-26-2-ia-planejar-implementar-revisar',
    title: 'Planejar, implementar e revisar com IA',
    modules: [
      {
        title: 'IA: programação em parceria',
        description:
          'Use o primeiro projeto como contexto. Alterne pequenas implementações, leitura de código, depuração e testes.',
        lessonIds: ['ia-planejar-implementar-revisar'],
      },
    ],
    groups: {
      'ia-planejar-implementar-revisar': 'aiLearning.planejar-implementar-e-revisar',
    },
  },
  {
    id: 'es-26-2-ia-depuracao-com-evidencias',
    title: 'Depuração com evidências',
    modules: [
      {
        title: 'IA: programação em parceria',
        description:
          'Use o primeiro projeto como contexto. Alterne pequenas implementações, leitura de código, depuração e testes.',
        lessonIds: ['ia-depuracao-com-evidencias'],
      },
    ],
    groups: {
      'ia-depuracao-com-evidencias': 'aiLearning.depuracao-com-evidencias',
    },
  },
  {
    id: 'es-26-2-sql-consultas',
    title: 'SQL: fazendo perguntas aos dados',
    modules: [
      {
        title: 'Gerenciamento de Banco de Dados',
        description:
          'Combine base relacional sólida em SQL, modelagem documental com MongoDB e arquitetura orientada a objetos com Java, Spring Boot e persistência JPA.',
        lessonIds: ['sql-consultas'],
      },
    ],
    groups: {
      'sql-consultas': 'curriculum.sql-e-postgresql',
    },
  },
  {
    id: 'es-26-2-sql-tabelas-e-relacoes',
    title: 'SQL: tabelas, relações e transações',
    modules: [
      {
        title: 'Gerenciamento de Banco de Dados',
        description:
          'Combine base relacional sólida em SQL, modelagem documental com MongoDB e arquitetura orientada a objetos com Java, Spring Boot e persistência JPA.',
        lessonIds: ['sql-tabelas-e-relacoes'],
      },
    ],
    groups: {
      'sql-tabelas-e-relacoes': 'curriculum.sql-e-postgresql',
    },
  },
  {
    id: 'es-26-2-banco-acesso-e-migracoes',
    title: 'Acesso a dados e migrações',
    modules: [
      {
        title: 'Gerenciamento de Banco de Dados',
        description:
          'Combine base relacional sólida em SQL, modelagem documental com MongoDB e arquitetura orientada a objetos com Java, Spring Boot e persistência JPA.',
        lessonIds: ['banco-acesso-e-migracoes'],
      },
    ],
    groups: {
      'banco-acesso-e-migracoes': 'es262.bd-acesso-e-migracoes',
    },
  },
  {
    id: 'es-26-2-bd-mongodb-documentos-e-nosql',
    title: 'MongoDB, Modelagem Documental, Aggregation e SQL vs. NoSQL',
    modules: [
      {
        title: 'Gerenciamento de Banco de Dados',
        description:
          'Combine base relacional sólida em SQL, modelagem documental com MongoDB e arquitetura orientada a objetos com Java, Spring Boot e persistência JPA.',
        lessonIds: ['bd-mongodb-documentos-e-nosql'],
      },
    ],
    groups: {
      'bd-mongodb-documentos-e-nosql': 'es262.bd-mongodb-nosql',
    },
  },
  {
    id: 'es-26-2-bd-poo-java-spring-e-persistencia',
    title: 'POO em Java, Spring Boot em Camadas e Persistência JPA',
    modules: [
      {
        title: 'Gerenciamento de Banco de Dados',
        description:
          'Combine base relacional sólida em SQL, modelagem documental com MongoDB e arquitetura orientada a objetos com Java, Spring Boot e persistência JPA.',
        lessonIds: ['bd-poo-java-spring-e-persistencia'],
      },
    ],
    groups: {
      'bd-poo-java-spring-e-persistencia': 'es262.bd-poo-java-spring-persistencia',
    },
  },
  {
    id: 'es-26-2-linux-e-terminal',
    title: 'Linux e terminal',
    modules: [
      {
        title: 'Sistemas Operacionais',
        description:
          'Entenda o que acontece abaixo do seu código: Linux no terminal, arquitetura de kernel, processos, escalonamento, memória virtual, concorrência e sistemas de arquivos.',
        lessonIds: ['linux-e-terminal'],
      },
    ],
    groups: {
      'linux-e-terminal': 'es262.so-linux-e-terminal',
    },
  },
  {
    id: 'es-26-2-so-arquitetura-processos-e-memoria',
    title: 'Arquitetura de SO, Processos, Memória Virtual e Concorrência',
    modules: [
      {
        title: 'Sistemas Operacionais',
        description:
          'Entenda o que acontece abaixo do seu código: Linux no terminal, arquitetura de kernel, processos, escalonamento, memória virtual, concorrência e sistemas de arquivos.',
        lessonIds: ['so-arquitetura-processos-e-memoria'],
      },
    ],
    groups: {
      'so-arquitetura-processos-e-memoria': 'es262.so-arquitetura-processos-memoria',
    },
  },
  {
    id: 'es-26-2-so-sistemas-de-arquivos-e-comparacao',
    title: 'Sistemas de Arquivos: Inodes, CoW e NTFS × ext4 × exFAT × APFS × Btrfs × ZFS',
    modules: [
      {
        title: 'Sistemas Operacionais',
        description:
          'Entenda o que acontece abaixo do seu código: Linux no terminal, arquitetura de kernel, processos, escalonamento, memória virtual, concorrência e sistemas de arquivos.',
        lessonIds: ['so-sistemas-de-arquivos-e-comparacao'],
      },
    ],
    groups: {
      'so-sistemas-de-arquivos-e-comparacao': 'es262.so-sistemas-de-arquivos',
    },
  },
  {
    id: 'es-26-2-ia-instrucoes-e-escopo-do-agente',
    title: 'Instruções do projeto e escopo do agente',
    modules: [
      {
        title: 'IA: agentes, regras e verificação',
        description:
          'Depois de conseguir ler diffs, depurar e testar, delegue uma tarefa limitada no repositório de laboratório.',
        lessonIds: ['ia-instrucoes-e-escopo-do-agente'],
      },
    ],
    groups: {
      'ia-instrucoes-e-escopo-do-agente': 'aiLearning.instrucoes-do-projeto-e-escopo-do-agente',
    },
  },
  {
    id: 'es-26-2-ia-validar-trabalho-gerado',
    title: 'Validar trabalho gerado por IA',
    modules: [
      {
        title: 'IA: agentes, regras e verificação',
        description:
          'Depois de conseguir ler diffs, depurar e testar, delegue uma tarefa limitada no repositório de laboratório.',
        lessonIds: ['ia-validar-trabalho-gerado'],
      },
    ],
    groups: {
      'ia-validar-trabalho-gerado': 'aiLearning.validar-trabalho-gerado-por-ia',
    },
  },
  {
    id: 'es-26-2-carreira-e-ia',
    title: 'Portfólio, carreira e IA',
    modules: [
      {
        title: 'Preparação para oportunidades',
        description:
          'Comece a buscar estágio ou vagas compatíveis com seus projetos. Ajuste o estudo aos requisitos recorrentes da sua região; concluir a trilha não garante contratação.',
        lessonIds: ['carreira-e-ia'],
      },
    ],
    groups: {
      'carreira-e-ia': 'curriculum.portfolio-e-candidatura',
    },
  },
  {
    id: 'rust',
    title: 'Rust',
    modules: [
      {
        title: 'Fundamentos de Rust',
        description: 'Iniciante · 10 aulas para criar, testar e entregar um catálogo no terminal.',
        lessonIds: [
          'rust-do-zero',
          'rust-valores-e-tipos',
          'rust-decisoes-e-funcoes',
          'rust-texto-e-terminal',
          'rust-ownership',
          'rust-referencias-e-fatias',
          'rust-catalogo-e-testes',
          'rust-option-e-result',
          'rust-colecoes',
          'rust-entrega-no-terminal',
        ],
      },
      {
        title: 'IA: prompting e contexto',
        description:
          'Depois dos primeiros fundamentos, pratique transformar uma dúvida em uma tarefa verificável. Use uma ferramenta por vez.',
        lessonIds: [
          'ia-assistente-de-estudos',
          'ia-prompts-para-aprender',
          'ia-contexto-e-dados-protegidos',
        ],
      },
      {
        title: 'Projeto: Diagnóstico de um catálogo legado',
        description: 'Intermediário · 2 aulas para rastrear e corrigir um importador legado.',
        lessonIds: ['rust-leitura-de-legado', 'rust-importacao-legada'],
      },
      {
        title: 'Bibliotecas, testes e revisão',
        description: 'Intermediário · 3 aulas sobre bibliotecas, iteradores e revisão com testes.',
        lessonIds: [
          'rust-biblioteca-e-cli',
          'rust-traits-e-iteradores',
          'rust-revisao-de-importador',
        ],
      },
      {
        title: 'Concorrência e desempenho',
        description: 'Intermediário · 3 aulas sobre filas, cancelamento e medição de desempenho.',
        lessonIds: [
          'rust-threads-e-filas',
          'rust-tokio-e-cancelamento',
          'rust-medicao-de-concorrencia',
        ],
      },
      {
        title: 'API, banco e critérios de aceite',
        description:
          'Intermediário · 2 aulas para demonstrar o contrato HTTP e a integridade dos dados.',
        lessonIds: ['rust-api-com-axum', 'rust-sqlite-e-transacoes'],
      },
      {
        title: 'APIs estáveis e interoperabilidade',
        description:
          'Avançado · 3 aulas sobre posse de dados, contratos de bibliotecas e interfaces com C.',
        lessonIds: [
          'rust-api-de-dados-emprestados',
          'rust-contratos-de-biblioteca',
          'rust-fronteira-com-c',
        ],
      },
      {
        title: 'Concorrência, observabilidade e desempenho',
        description:
          'Avançado · 3 aulas para limitar trabalho, investigar execuções e justificar otimizações.',
        lessonIds: ['rust-pool-assincrono', 'rust-observabilidade', 'rust-perfil-de-desempenho'],
      },
      {
        title: 'Integridade, testes de API e migrações',
        description:
          'Avançado · 3 aulas para preservar dados durante falhas, repetições e mudanças de versão.',
        lessonIds: ['rust-idempotencia', 'rust-testes-de-api', 'rust-migracoes-compativeis'],
      },
      {
        title: 'IA: programação em parceria',
        description:
          'Use o primeiro projeto como contexto. Alterne pequenas implementações, leitura de código, depuração e testes.',
        lessonIds: ['ia-planejar-implementar-revisar', 'ia-depuracao-com-evidencias'],
      },
      {
        title: 'IA: agentes, regras e verificação',
        description:
          'Depois de conseguir ler diffs, depurar e testar, delegue uma tarefa limitada no repositório de laboratório.',
        lessonIds: ['ia-instrucoes-e-escopo-do-agente', 'ia-validar-trabalho-gerado'],
      },
      {
        title: 'Projeto: Entrega do catálogo de estudos',
        description:
          'Avançado · projeto final com automação de testes, roteiro de volta e demonstração de aceite.',
        lessonIds: ['rust-entrega-de-producao'],
      },
      {
        title: 'Preparação para oportunidades',
        description:
          'Comece a buscar estágio ou vagas compatíveis com seus projetos. Ajuste o estudo aos requisitos recorrentes da sua região; concluir a trilha não garante contratação.',
        lessonIds: ['carreira-e-ia'],
      },
    ],
    groups: {
      'rust-do-zero': 'rust.cargo',
      'rust-valores-e-tipos': 'rust.valores',
      'rust-decisoes-e-funcoes': 'rust.controle',
      'rust-texto-e-terminal': 'rust.texto',
      'rust-ownership': 'rust.posse',
      'rust-referencias-e-fatias': 'rust.referencias',
      'rust-catalogo-e-testes': 'rust.tipos',
      'rust-option-e-result': 'rust.erros',
      'rust-colecoes': 'rust.colecoes',
      'rust-entrega-no-terminal': 'rust.entrega-cli',
      'ia-assistente-de-estudos': 'aiLearning.seu-assistente-de-estudos',
      'ia-prompts-para-aprender': 'aiLearning.prompts-para-aprender-e-construir',
      'ia-contexto-e-dados-protegidos': 'aiLearning.contexto-util-e-dados-protegidos',
      'rust-leitura-de-legado': 'rust.projeto-memoria',
      'rust-importacao-legada': 'rust.projeto-memoria',
      'rust-biblioteca-e-cli': 'rust.modulos',
      'rust-traits-e-iteradores': 'rust.modulos',
      'rust-revisao-de-importador': 'rust.testes',
      'rust-threads-e-filas': 'rust.threads',
      'rust-tokio-e-cancelamento': 'rust.async',
      'rust-medicao-de-concorrencia': 'rust.medicao',
      'rust-api-com-axum': 'rust.http',
      'rust-sqlite-e-transacoes': 'rust.persistencia',
      'rust-api-de-dados-emprestados': 'rust.dados-emprestados',
      'rust-contratos-de-biblioteca': 'rust.contratos-publicos',
      'rust-fronteira-com-c': 'rust.fronteira-c',
      'rust-pool-assincrono': 'rust.pool-assincrono',
      'rust-observabilidade': 'rust.observabilidade',
      'rust-perfil-de-desempenho': 'rust.perfil-desempenho',
      'rust-idempotencia': 'rust.reprocessamento',
      'rust-testes-de-api': 'rust.teste-de-api',
      'rust-migracoes-compativeis': 'rust.migracoes-compativeis',
      'ia-planejar-implementar-revisar': 'aiLearning.planejar-implementar-e-revisar',
      'ia-depuracao-com-evidencias': 'aiLearning.depuracao-com-evidencias',
      'ia-instrucoes-e-escopo-do-agente': 'aiLearning.instrucoes-do-projeto-e-escopo-do-agente',
      'ia-validar-trabalho-gerado': 'aiLearning.validar-trabalho-gerado-por-ia',
      'rust-entrega-de-producao': 'rust.projeto-entrega',
      'carreira-e-ia': 'curriculum.portfolio-e-candidatura',
    },
  },
  {
    id: 'tailwind-na-pratica',
    title: 'Tailwind na prática',
    modules: [
      {
        title: 'Tailwind na prática',
        description:
          'Estilize componentes React com classes utilitárias, foco acessível por teclado, layout mobile-first e integração no Vite.',
        lessonIds: ['tailwind-na-pratica'],
      },
    ],
    groups: {
      'tailwind-na-pratica': 'curriculum.css',
    },
  },
];
