export const bookingScenario = {
  client: 'Camila, responsável pelo Espaço Horizonte',
  request: 'Preciso de uma agenda para cadastrar reservas de salas e evitar conflitos de horário.',
  questions: [
    {
      id: 'campos',
      prompt: 'O que preciso informar para fazer uma reserva?',
      answer:
        'Preciso da sala, da data, da hora de início e da hora de fim. Use o horário local do espaço. A reserva começa e termina no mesmo dia, e o fim precisa ser depois do início.',
    },
    {
      id: 'conflito',
      prompt: 'Quais reservas entram em conflito?',
      answer:
        'Se duas reservas ocuparem a mesma sala na mesma data e usarem parte do mesmo horário, recuse a nova. Salas diferentes podem ser usadas ao mesmo tempo.',
    },
    {
      id: 'limite',
      prompt: 'Uma reserva pode começar quando a anterior termina?',
      answer:
        'Sim. Se a Sala A estiver reservada das 14:00 às 15:00, a próxima reserva da Sala A pode começar às 15:00.',
    },
    {
      id: 'resultado',
      prompt: 'O que a equipe deve ver depois de tentar reservar?',
      answer:
        'Quando der certo, mostre a reserva na lista e mantenha os dados ao recarregar. Se der errado, explique o motivo e mantenha a agenda como estava.',
    },
  ],
  deliverables: [
    'Uma tela para cadastrar e listar reservas por sala, data e horário.',
    'Um projeto que possa ser executado seguindo as instruções da entrega.',
    'Evidências dos testes das regras combinadas com o cliente.',
  ],
  changeRequest:
    'A equipe precisa de dez minutos para preparar cada sala. Na mesma sala e data, deixe pelo menos 10 minutos entre o fim de uma reserva e o início da outra. Vale tanto se a nova reserva vier antes quanto se vier depois de uma já cadastrada. Salas diferentes continuam independentes.',
  criteria: {
    initial: [
      {
        id: 'cadastro',
        title: 'Cadastro, lista e persistência',
        hint: 'Cadastre uma reserva com sala, data e horários. Registre a confirmação e confira se ela continua na lista depois de recarregar.',
      },
      {
        id: 'horario-invalido',
        title: 'Validação do horário',
        hint: 'Tente enviar um campo vazio, um fim igual ao início e um fim anterior ao início. Registre as mensagens e confira a lista após cada tentativa.',
      },
      {
        id: 'sobreposicao',
        title: 'Conflito na mesma sala',
        hint: 'Com a Sala A reservada das 14:00 às 15:00, tente cadastrar outra reserva das 14:30 às 15:30 na mesma data. Confira a mensagem e verifique que a agenda ficou intacta.',
      },
      {
        id: 'horario-contiguo',
        title: 'Reservas em horários consecutivos',
        hint: 'Com a Sala A reservada das 14:00 às 15:00, confirme que uma segunda reserva na mesma sala pode começar às 15:00.',
      },
      {
        id: 'salas-e-datas',
        title: 'Salas e datas independentes',
        hint: 'Repita o horário da primeira reserva em outra sala na mesma data e na mesma sala em outra data. Registre os dois cadastros.',
      },
    ],
    revised: [
      {
        id: 'limite-depois',
        title: 'Intervalo após uma reserva',
        hint: 'Com a Sala A reservada das 14:00 às 15:00, confira que 15:00 e 15:09 são recusados e que 15:10 é aceito. Teste cada caso com a mesma agenda de partida.',
      },
      {
        id: 'limite-antes',
        title: 'Intervalo antes de uma reserva',
        hint: 'Na mesma agenda, confira que uma reserva das 13:00 às 13:51 é recusada e que uma das 13:00 às 13:50 é aceita.',
      },
      {
        id: 'salas-e-datas',
        title: 'Salas e datas independentes',
        hint: 'Repita um horário que seria recusado na Sala A e na mesma data. Confira que ele funciona em outra sala ou em outra data.',
      },
      {
        id: 'regressao',
        title: 'Regras anteriores e agenda preservada',
        hint: 'Repita os testes de horário inválido, sobreposição e persistência. Confira que as tentativas recusadas deixam a agenda intacta.',
      },
    ],
  },
  examples: [
    { reservation: 'Sala A, 14:30–15:30', before: 'Bloqueia', after: 'Bloqueia' },
    { reservation: 'Sala A, 15:00–16:00', before: 'Aceita', after: 'Bloqueia' },
    { reservation: 'Sala A, 15:09–16:00', before: 'Aceita', after: 'Bloqueia' },
    { reservation: 'Sala A, 15:10–16:00', before: 'Aceita', after: 'Aceita' },
    { reservation: 'Sala A, 13:00–13:51', before: 'Aceita', after: 'Bloqueia' },
    { reservation: 'Sala A, 13:00–13:50', before: 'Aceita', after: 'Aceita' },
    { reservation: 'Sala B, 14:30–15:30', before: 'Aceita', after: 'Aceita' },
  ],
} as const;

export const bookingEvolution = {
  fictionalBadge: 'Dados fictícios para estudo',
  contextSummary:
    'Registros simulados de duas semanas no estúdio (64 pedidos totais) revelam que o pedido inicial mistura três problemas diferentes. Separe fato observado de hipótese antes de escolher código ou mudança de processo.',
  operationalRecords: [
    {
      period: 'Sem. 1–2 · Conflito simultâneo',
      count: '4 ocorrências (6,3%)',
      detail: 'Duas atendentes agendaram a Sala A no mesmo horário em planilhas locais diferentes.',
      evidenceType: 'Fato registrado na agenda',
    },
    {
      period: 'Sem. 1–2 · Atraso por preparo',
      count: '7 ocorrências (10,9%)',
      detail: 'Sala ocupada até 15:00 e novo grupo entrando às 15:00 causava espera na recepção.',
      evidenceType: 'Observação da instrutora e recepção',
    },
    {
      period: 'Sem. 1–2 · Confirmação tardia',
      count: '3 ocorrências (4,7%)',
      detail:
        'Pedido enviado por WhatsApp à noite só era lido no dia seguinte quando outra sala já tinha sido prometida.',
      evidenceType: 'Hipótese sustentada por mensagens',
    },
  ],
  stakeholders: [
    {
      role: 'Recepção (executa no dia a dia)',
      view: 'Precisa ver rapidamente o que está livre sem alternar entre três abas nem decorar regras de cor.',
    },
    {
      role: 'Instrutoras (usam o espaço)',
      view: 'Precisam de 10 minutos entre aulas para arrumar o estúdio sem interromper o atendimento na porta.',
    },
    {
      role: 'Coordenação (paga e decide)',
      view: 'Quer reduzir retrabalho em 15 dias sem contratar ferramenta cara nem depender de suporte técnico constante.',
    },
  ],
  options: [
    {
      id: 'processo-agenda',
      title: '1. Ajuste de processo + agenda única compartilhada',
      fit: 'Baixo custo · implantação imediata (1–2 dias)',
      tradeoff:
        'Ataca rapidamente o preparo de 10 min por norma interna, mas não impede digitação humana em horário conflitante.',
    },
    {
      id: 'formulario-planilha',
      title: '2. Formulário + planilha com validação simples',
      fit: 'Custo baixo · protótipo em 3–5 dias',
      tradeoff:
        'Centraliza pedidos noturnos com histórico, porém exige conferência contra concorrência simultânea e falha com edição manual.',
    },
    {
      id: 'app-web-dedicado',
      title: '3. Aplicação web dedicada (API + banco + regra de conflito)',
      fit: 'Custo/manutenção maiores · bloqueio automático confiável',
      tradeoff:
        'Impede sobreposição e garante intervalo de 10 min no servidor; só compensa se houver persistência real e plano de contingência.',
    },
    {
      id: 'piloto-1-semana',
      title: '4. Piloto controlado de 1 semana antes de construir',
      fit: 'Reduz incerteza · coleta linha de base',
      tradeoff:
        'Atrasa a construção final em 7 dias, mas prova se confirmação tardia ou preparo domina antes de investir em software.',
    },
  ],
  postPilot: {
    baselineNote:
      'Dados fictícios para estudo comparando duas semanas antes do piloto (64 pedidos) e duas semanas durante o piloto (58 pedidos) com bloqueio automático + intervalo de 10 min:',
    metrics: [
      {
        indicator: 'Reservas com sobreposição direta',
        before: '4 em 64 (6,3%)',
        after: '0 em 58 (0,0%)',
        note: 'Eliminado pela trava no servidor.',
      },
      {
        indicator: 'Atrasos por falta de preparo',
        before: '7 em 64 (10,9%)',
        after: '1 em 58 (1,7%)',
        note: 'Restou 1 caso por troca de sala combinada verbalmente fora da ferramenta.',
      },
      {
        indicator: 'Pedidos perdidos por demora no WhatsApp',
        before: '3 em 64 (4,7%)',
        after: '3 em 58 (5,2%)',
        note: 'Não caiu: o formulário único ainda não envia confirmação automática noturna.',
      },
    ],
    limitations: [
      'Volume ligeiramente menor nas semanas do piloto (58 vs 64 pedidos) por feriado local.',
      'Combinações verbais fora da agenda continuam criando pontos cegos se não forem registradas.',
    ],
    decisions: [
      { id: 'manter', label: 'Manter como está e monitorar mais 2 semanas' },
      { id: 'ajustar', label: 'Ajustar: registrar trocas de sala e envio de confirmação' },
      { id: 'ampliar', label: 'Ampliar para todas as unidades após corrigir o fluxo de WhatsApp' },
      { id: 'abandonar', label: 'Abandonar a aplicação e retornar para agenda simples' },
    ],
  },
} as const;
