export const careerProblemSolvingPath = '/carreiras/resolucao-de-problemas';

export type ProblemStageId = 'entender' | 'opcoes' | 'projetar' | 'entregar' | 'avaliar';
export type CareerLensId = 'dev' | 'analise-dados' | 'engenharia-dados' | 'qa' | 'operacoes';
export type SeniorityId = 'junior' | 'pleno' | 'senior';

export interface ProblemStage {
  id: ProblemStageId;
  order: number;
  title: string;
  question: string;
  deliverable: string;
  commonPitfall: string;
}

export interface SeniorityExpectation {
  autonomy: string;
  constraints: string;
  scope: string;
  deliverables: string;
}

export interface CareerSkillProfile {
  id: CareerLensId;
  title: string;
  shortTitle: string;
  summary: string;
  primaryResponsibility: string;
  commonTrap: string;
  stageActions: Record<ProblemStageId, string>;
  evidenceRubric: readonly string[];
  lessons: readonly { label: string; to: string }[];
  seniority: Record<SeniorityId, SeniorityExpectation>;
}

export interface CareerDilemma {
  id: string;
  career: CareerLensId;
  title: string;
  scenario: string;
  prompt: string;
  guidance: string;
}

export const seniorityLabels: Record<SeniorityId, { title: string; summary: string }> = {
  junior: {
    title: 'Júnior',
    summary:
      'Investiga um escopo delimitado com apoio de roteiro e revisão, documentando evidências reproduzíveis antes de pedir aprovação.',
  },
  pleno: {
    title: 'Pleno',
    summary:
      'Estrutura alternativas com trade-offs explícitos, negocia riscos entre papéis e valida efeitos colaterais após a entrega.',
  },
  senior: {
    title: 'Sênior',
    summary:
      'Enquadra problemas ambíguos entre áreas, veta código desnecessário quando um ajuste de processo resolve e define critérios mensuráveis de sucesso.',
  },
};

export const seniorityReferenceNote =
  'Enquadramento inspirado em matrizes públicas de progressão em engenharia, práticas de SRE para confiabilidade e métricas DORA de entrega e estabilidade — adaptado para estudo em cenário simulado.';

export const problemSolvingStages: readonly ProblemStage[] = [
  {
    id: 'entender',
    order: 1,
    title: 'Entender o contexto',
    question: 'Qual dor real está acontecendo, em quais registros e para quem?',
    deliverable: 'Mapa do fluxo atual separando fatos observados, relatos e hipóteses.',
    commonPitfall:
      'Aceitar a primeira solução pedida sem medir a frequência nem a causa do gargalo.',
  },
  {
    id: 'opcoes',
    order: 2,
    title: 'Avaliar opções e viabilidade',
    question: 'Ajustar processo, adaptar ferramenta existente ou construir algo novo?',
    deliverable: 'Comparativo objetivo de prazo, custo, risco, manutenção e acessibilidade.',
    commonPitfall:
      'Pular direto para programação quando uma regra operacional ou formulário simples bastaria.',
  },
  {
    id: 'projetar',
    order: 3,
    title: 'Projetar e negociar',
    question: 'Qual menor entrega reduz a maior incerteza sem quebrar o combinado?',
    deliverable: 'Escopo acordado, contrato/modelo de dados e critérios de aceite verificáveis.',
    commonPitfall:
      'Deixar bordas implícitas (fuso, intervalo de limpeza, permissões, fila de cancelamento).',
  },
  {
    id: 'entregar',
    order: 4,
    title: 'Entregar e verificar',
    question: 'Quais casos comuns, limites, erros e regressões foram provados?',
    deliverable:
      'Registro reproduzível indicando origem (teste automatizado, observação, revisão).',
    commonPitfall:
      'Testar apenas o caminho feliz e perder um bug antigo ao aceitar um requisito novo.',
  },
  {
    id: 'avaliar',
    order: 5,
    title: 'Avaliar o efeito e decidir',
    question: 'Os indicadores melhoraram após o piloto ou há explicações alternativas?',
    deliverable:
      'Decisão justificada (manter, ajustar, ampliar ou abandonar) com limitações explícitas.',
    commonPitfall: 'Declarar sucesso sem linha de base nem verificação de efeitos colaterais.',
  },
] as const;

export const careerProfiles: readonly CareerSkillProfile[] = [
  {
    id: 'dev',
    title: 'Desenvolvimento de Software (Web, API e Sistemas)',
    shortTitle: 'Desenvolvimento',
    summary:
      'Projeta e implementa mudanças proporcionais ao problema, protegendo contratos, acessibilidade e testes.',
    primaryResponsibility:
      'Traduzir regras negociadas em software simples, seguro contra regressões e fácil de manter.',
    commonTrap:
      'Construir telas e APIs completas antes de confirmar se o gargalo exige software próprio.',
    stageActions: {
      entender:
        'Mapeia fluxo ponta a ponta, identifica regras de conflito e pergunta o que fica fora do primeiro ciclo.',
      opcoes:
        'Compara ajuste de processo, formulário existente vs app dedicado considerando prazo, manutenção e custo.',
      projetar:
        'Define endpoints, validações no servidor, estados de tela (vazio, erro, teclado) e critérios testáveis.',
      entregar:
        'Apresenta suíte cobrindo caminho comum, fronteiras de horário, regressões e instruções para rodar.',
      avaliar:
        'Analisa após o piloto quais fluxos geraram erro de uso ou retrabalho antes de ampliar recursos.',
    },
    evidenceRubric: [
      'Nota de escopo distinguindo o que entra agora e o que fica para depois',
      'Testes reproduzíveis cobrindo limite exato e regressão',
      'Registro de acessibilidade (teclado/foco) e validação de dados',
    ],
    lessons: [
      {
        label: 'Requisitos: elicitação e INVEST',
        to: '/aula/req-elicitacao-casos-de-uso-e-invest',
      },
      { label: 'Node.js e Express', to: '/aula/node-e-express' },
      { label: 'Integração entre front e API', to: '/aula/integracao-front-e-api' },
      { label: 'Curso de Backend', to: '/aulas/backend' },
    ],
    seniority: {
      junior: {
        autonomy: 'Implementa regra bem especificada em arquivo delimitado com revisão guiada.',
        constraints: 'Segue contrato e casos de fronteira definidos previamente no combinado.',
        scope: 'Um fluxo ou endpoint específico (ex.: checagem de conflito e intervalo).',
        deliverables:
          'Código limpo, teste automatizado do caso de fronteira e passo a passo para rodar.',
      },
      pleno: {
        autonomy:
          'Quebra pedido ambíguo em perguntas, compara duas arquiteturas e negocia corte de escopo.',
        constraints:
          'Considera custo de manutenção, persistência real, validação no servidor e prazo curto.',
        scope: 'Jornada completa do pedido à entrega final com absorção de mudança de requisito.',
        deliverables:
          'Contrato de API, matriz antes/depois, suíte de regressão e avaliação pós-piloto.',
      },
      senior: {
        autonomy:
          'Questiona se código é necessário; define menor experimento de alto sinal e alinha stakeholders.',
        constraints:
          'Avalia risco operacional, migração de dados existentes, segurança e custo de longo prazo.',
        scope: 'Sistema + processo organizacional do atendimento, com plano explícito de reversão.',
        deliverables:
          'Decisão documentada de opções (build vs adapt), critérios de saída do piloto e governança.',
      },
    },
  },
  {
    id: 'analise-dados',
    title: 'Análise de Dados & BI',
    shortTitle: 'Análise de Dados',
    summary:
      'Formula perguntas decisórias, mede linha de base, expõe limitações da coleta e recomenda ações concretas.',
    primaryResponsibility:
      'Evitar decisões baseadas em impressão isolada ou métricas mal definidas.',
    commonTrap: 'Calcular médias sem limpar registros duplicados, faltantes ou fatores sazonais.',
    stageActions: {
      entender:
        'Separa causa presumida de evidência comparando 2 semanas de registros (conflito × atraso × cancelamento).',
      opcoes:
        'Calcula quanto do problema cada alternativa realmente ataca (Pareto de incidentes antes de propor solução).',
      projetar:
        'Define linha de base, definição exata do indicador, período comparável e meta realista do piloto.',
      entregar:
        'Entrega consulta SQL/notebook reproduzível com contagem bruta, taxa normalizada e exceções apontadas.',
      avaliar:
        'Testa explicações alternativas (ex.: feriado ou queda de demanda) antes de recomendar ampliação.',
    },
    evidenceRubric: [
      'Consulta ou planilha reproduzível com filtros explícitos',
      'Comparação pré × pós piloto em período equivalente',
      'Seção explícita de limitações e vieses de registro',
    ],
    lessons: [
      { label: 'SQL analítico e janelas', to: '/aula/sql-analitico' },
      { label: 'Python para dados', to: '/aula/python-para-dados' },
      { label: 'Trilha de Engenharia/Análise de Dados', to: '/aulas/data-engineer' },
    ],
    seniority: {
      junior: {
        autonomy: 'Executa consultas guiadas e agrupa ocorrências por sala, turno e tipo de falha.',
        constraints: 'Trabalha com esquema de dados já definido e valida totais com pares.',
        scope: 'Um recorte descritivo (ex.: ocorrências das últimas duas semanas).',
        deliverables:
          'Tabela resumida, definição dos filtros usados e alerta sobre linhas incompletas.',
      },
      pleno: {
        autonomy:
          'Define indicador de decisão (ex.: reservas perdidas por 100 atendimentos) e desenha comparação pré/pós.',
        constraints: 'Normaliza por volume de atendimento e documenta dados faltantes no WhatsApp.',
        scope: 'Diagnóstico completo orientando o que entra no piloto e como medir efeito.',
        deliverables:
          'Relatório reproduzível, análise de trade-off orientada a impacto e recomendações priorizadas.',
      },
      senior: {
        autonomy:
          'Identifica variáveis confundidoras e define critério estatístico/operacional de manter ou abandonar.',
        constraints: 'Equilibra custo de coleta manual contra valor decisório da métrica.',
        scope: 'Framework de avaliação contínuo entre recepção, coordenação e gestão financeira.',
        deliverables:
          'Desenho de experimento operacional, leitura de efeitos colaterais e decisão executiva.',
      },
    },
  },
  {
    id: 'engenharia-dados',
    title: 'Engenharia de Dados & Confiabilidade',
    shortTitle: 'Engenharia de Dados',
    summary:
      'Garante que fontes, identificadores, horários e eventos sejam consistentes, rastreáveis e idempotentes.',
    primaryResponsibility: 'Impedir divergência silenciosa entre sistemas, planilhas e relatórios.',
    commonTrap:
      'Confiar em data/hora em texto livre ou sobrescrever histórico apagando evidência de remarcações.',
    stageActions: {
      entender:
        'Audita onde cada dado nasce (WhatsApp, planilha, calendário) e onde acontecem perdas ou duplicidades.',
      opcoes: 'Avalia o custo de integrar duas fontes versus consolidar uma fonte única confiável.',
      projetar:
        'Especifica chaves únicas, formato ISO/fuso horário explícito, trilha de alteração e regras de retenção.',
      entregar:
        'Entrega modelo validado, checagens automáticas de integridade e testes com dados limítrofes/nulos.',
      avaliar:
        'Verifica após o piloto se os registros conciliam 100% entre agenda operacional e resumo semanal.',
    },
    evidenceRubric: [
      'Esquema com tipos explícitos e chave sem ambiguidade',
      'Regra testada contra eventos repetidos ou fora de ordem',
      'Conciliação comprovada entre origem e relatório',
    ],
    lessons: [
      { label: 'Modelagem analítica e formatos', to: '/aula/modelagem-analitica-e-formatos' },
      { label: 'Qualidade e governança de dados', to: '/aula/qualidade-e-governanca' },
      { label: 'Pipelines em lote', to: '/aula/pipelines-batch' },
    ],
    seniority: {
      junior: {
        autonomy:
          'Implementa validações de formato (ISO, campos obrigatórios) e rotina simples de conferência.',
        constraints: 'Segue esquema e contratos de ingestão já aprovados.',
        scope: 'Uma tabela ou pipeline de consolidação diária.',
        deliverables: 'Script idempotente com testes de campo nulo e duplicado.',
      },
      pleno: {
        autonomy:
          'Modela fonte única sem apagar histórico de remarcação e previne corrida entre reservas simultâneas.',
        constraints: 'Preserva compatibilidade com dados antigos importados da planilha.',
        scope: 'Fluxo completo de persistência, migração e checagem de qualidade.',
        deliverables:
          'Contrato de dados versionado, plano de migração segura e testes de consistência.',
      },
      senior: {
        autonomy:
          'Define arquitetura mínima de dados evitando over-engineering (ex.: sem data lake onde SQLite resolve).',
        constraints:
          'Exige auditabilidade, plano de rollback e recuperação diante de falha parcial.',
        scope: 'Governança e rastreabilidade entre atendimento, operação e indicadores de negócio.',
        deliverables:
          'ADR enxuta justificando arquitetura escolhida, SLAs de frescor e testes de falha.',
      },
    },
  },
  {
    id: 'qa',
    title: 'Qualidade de Software (QA)',
    shortTitle: 'QA / Qualidade',
    summary:
      'Ataca ambiguidades cedo, explora cenários extremos e protege critérios de aceite com usuários reais.',
    primaryResponsibility:
      'Descobrir falhas de entendimento e risco antes que cheguem ao cliente final.',
    commonTrap:
      'Aprovar apenas porque a tela abriu no computador da equipe, ignorando teclado, celular e mudanças.',
    stageActions: {
      entender:
        'Transforma relatos vagos ("sumiu reserva") em cenários testáveis e pergunta sobre exceções e papéis.',
      opcoes:
        'Aponta riscos ocultos de cada alternativa (ex.: planilha compartilhada sem trava contra edição simultânea).',
      projetar:
        'Redige matriz de bordas mensuráveis (14:59, 15:00, 15:09, 15:10, outra sala, remarcação).',
      entregar:
        'Executa testes exploratórios, valida acessibilidade por teclado e distingue teste próprio de autoavaliação.',
      avaliar:
        'Revisa incidentes do piloto para checar quais falhas escaparam da matriz e atualiza a regressão.',
    },
    evidenceRubric: [
      'Matriz cobrindo valores-limite, conflito e outra sala/data',
      'Evidência explícita por critério (teste executado × observação)',
      'Registro objetivo de defeitos com passos para reproduzir',
    ],
    lessons: [
      { label: 'Fundamentos de teste', to: '/aula/fundamentos-de-teste' },
      { label: 'Técnicas e riscos', to: '/aula/tecnicas-e-riscos' },
      { label: 'Exploratório e relato de bugs', to: '/aula/exploratorio-e-relato-de-bugs' },
      { label: 'Testes de API', to: '/aula/testes-de-api' },
    ],
    seniority: {
      junior: {
        autonomy:
          'Executa roteiros de aceite, confere bordas explícitas e documenta bugs com evidência clara.',
        constraints: 'Segue plano de testes revisado para cada entrega.',
        scope: 'Validação funcional e visual de um fluxo delimitado.',
        deliverables: 'Checklist preenchido com fonte da evidência e prints/logs de erro.',
      },
      pleno: {
        autonomy:
          'Desenha partições de equivalência e análise de limite antes mesmo do código ficar pronto.',
        constraints:
          'Inclui acessibilidade, mudança de escopo e regressão no tempo disponível do piloto.',
        scope: 'Estratégia completa de verificação entre entrega inicial e mudança de requisito.',
        deliverables:
          'Tabela antes/depois, suíte reproduzível de API/E2E e relatório de risco residual.',
      },
      senior: {
        autonomy:
          'Atua na definição do problema prevenindo requisitos intestáveis; valida impacto com usuárias reais.',
        constraints:
          'Define critério de parada do piloto e critérios de qualidade que vetam implantação prematura.',
        scope: 'Qualidade de processo e produto da descoberta até a decisão pós-piloto.',
        deliverables:
          'Critérios mensuráveis de prontidão, revisão de lacunas do piloto e plano de evolução.',
      },
    },
  },
  {
    id: 'operacoes',
    title: 'DevOps / Operações & Suporte Técnico',
    shortTitle: 'Operações / Ops',
    summary:
      'Mede disponibilidade, facilidade de suporte no dia a dia, recuperação de falhas e custo operacional.',
    primaryResponsibility:
      'Garantir que a solução não dependa de uma única pessoa nem perca dados ao reiniciar.',
    commonTrap:
      'Publicar uma ferramenta frágil sem backup, monitoramento de erro ou plano de contingência manual.',
    stageActions: {
      entender:
        'Observa quem mantém a ferramenta aberta na recepção, quedas de conexão e onde o processo trava.',
      opcoes:
        'Compara confiabilidade e esforço de manter planilha + rotina vs servidor próprio com backup.',
      projetar:
        'Exige persistência fora da memória volátil, logs compreensíveis, backup e rota de fallback se cair.',
      entregar:
        'Documenta passo a passo de inicialização, checagem após reinício e alerta para erro de gravação.',
      avaliar:
        'Acompanha incidentes técnicos no piloto, tempo gasto em suporte e estabilidade sem intervenção.',
    },
    evidenceRubric: [
      'Prova de persistência após reinício do serviço',
      'Plano escrito de contingência e recuperação em falha',
      'Medição de incidentes ou custo operacional no piloto',
    ],
    lessons: [
      { label: 'Observabilidade e incidentes', to: '/aula/observabilidade-e-incidentes' },
      { label: 'Linux e terminal', to: '/aula/linux-e-terminal' },
      { label: 'Docker e Compose', to: '/aula/docker-e-compose' },
      { label: 'Caso prático de persistência', to: '/aulas/pratica/onde-o-dado-mora' },
    ],
    seniority: {
      junior: {
        autonomy:
          'Executa checklist de subida local, confere logs de erro e reproduz incidente básico.',
        constraints: 'Segue runbook documentado e escala incidentes de dados.',
        scope: 'Um serviço ou ambiente de testes.',
        deliverables: 'Registro de verificação pós-reinício e guia atualizado de como rodar.',
      },
      pleno: {
        autonomy:
          'Configura ambiente reproduzível, persistência em disco e healthcheck claro para erros.',
        constraints:
          'Garante operação simples por equipe não técnica e recuperação rápida sem perda de dados.',
        scope: 'Publicação, observabilidade mínima e contingência do piloto.',
        deliverables: 'Runbook enxuto, prova de recuperação após reinício e métricas operacionais.',
      },
      senior: {
        autonomy:
          'Avalia Custo Total de Propriedade (manter servidor × ferramenta gerenciada × ajuste operacional).',
        constraints:
          'Define SLO compatível com o negócio (ex.: tempo máximo de indisponibilidade na recepção).',
        scope:
          'Confiabilidade contínua, automação de backup e critério de retirada caso a ferramenta dê mais suporte que valor.',
        deliverables:
          'Análise de viabilidade operacional, SLO acordado e plano completo de rollback.',
      },
    },
  },
] as const;

export const careerDilemmas: readonly CareerDilemma[] = [
  {
    id: 'pedido-solucao-pronta',
    career: 'dev',
    title: 'Cliente pede “um sistema web novo” logo na primeira mensagem',
    scenario:
      'Um estúdio relata que “perdeu reservas esta semana” e já pede orçamento de site com login, painel e pagamento online.',
    prompt:
      'O que você investiga ANTES de propor arquitetura ou escrever a primeira linha de código?',
    guidance:
      'Primeiro separe sintoma de causa nos registros recentes: houve reserva no mesmo horário por falta de visão única, atraso por falta de intervalo de limpeza ou erro ao confirmar no WhatsApp? Só após confirmar a causa dominante você compara ajustar a agenda compartilhada, adaptar um formulário existente ou desenvolver um app focado no problema real.',
  },
  {
    id: 'metrica-enganosa',
    career: 'analise-dados',
    title: 'Remarcações caem pela metade logo após o piloto',
    scenario:
      'Na semana 3 do piloto com uma nova regra de intervalo, as remarcações caíram de 12 para 6.',
    prompt: 'Por que concluir imediatamente “a ferramenta reduziu em 50% o problema” é arriscado?',
    guidance:
      'Sem conferir o total de solicitações da semana 3 (feriado ou movimento menor?), a definição consistente do que conta como “remarcação” e se a equipe passou a resolver fora do registro (ex.: no telefone pessoal), a queda aparente pode ser efeito sazonal ou subnotificação.',
  },
  {
    id: 'reinicio-silencioso',
    career: 'operacoes',
    title: 'App funciona na demonstração, mas reservas somem na manhã seguinte',
    scenario:
      'Todos os critérios de conflito passaram nos testes locais, porém o servidor reiniciou de madrugada.',
    prompt: 'Qual verificação operacional evita aprovar uma entrega frágil desse tipo?',
    guidance:
      'Testar persistência real após reiniciar o processo (banco/arquivo fora da memória RAM), registrar logs legíveis de erro de gravação e manter um fluxo rápido de contingência caso a página fique fora do ar no horário de atendimento.',
  },
] as const;
