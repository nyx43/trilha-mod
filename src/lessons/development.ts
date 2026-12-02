import { reservationsPracticeUrl } from './persistencePilot';

export const developmentPath = '/em-desenvolvimento';

export const developmentExperiments = [
  {
    title: 'Simulação de trabalho com cliente',
    description:
      'Combine o escopo de uma agenda de salas com um cliente fictício e revise sua entrega quando surgir um novo requisito.',
    path: '/aulas/freelancer/reservas',
    action: 'Abrir simulação',
  },
  {
    title: 'O que estudar',
    description: 'Cole o enunciado de um trabalho ou prova para montar uma sequência de aulas.',
    path: '/aulas/o-que-estudar',
    action: 'Abrir recomendador',
  },
  {
    title: 'Caso das reservas',
    description:
      'Prática piloto para investigar se um registro continua disponível depois de reiniciar a API.',
    path: reservationsPracticeUrl,
    action: 'Abrir prática piloto',
  },
  {
    title: 'Resolução de problemas por carreira',
    description:
      'Compare como Dev, Análise de Dados, Engenharia de Dados, QA e Operações investigam, decidem alternativas e provam impacto.',
    path: '/carreiras/resolucao-de-problemas',
    action: 'Abrir mapa por carreira',
  },
];
