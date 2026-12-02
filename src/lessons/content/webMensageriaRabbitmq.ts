import { LessonContent } from '../types';

export const content: LessonContent = {
  revision: 4,
  hook: 'Imagine um cliente clicando em "Finalizar Compra" na Black Friday e a requisição HTTP ficar presa 18 segundos esperando o serviço de e-mail, a emissão de nota fiscal na prefeitura e o antifraude responderem em cadeia — e se o servidor de e-mail piscar, a venda inteira falha. **Mensageria assíncrona com RabbitMQ** resolve esse acoplamento temporal, mas traz novos desafios reais: mensagens duplicadas, venenosas e consistência eventual.',
  sections: [
    {
      id: 'sincrono-vs-assincrono-na-vida-real',
      title: 'Quando HTTP síncrono trava — e onde RabbitMQ entra em produção',
      blocks: [
        {
          type: 'text',
          text: 'Na comunicação **síncrona**, a operação que fez o pedido precisa esperar o resultado para seguir. Na **assíncrona**, ela pode seguir enquanto o trabalho está pendente. Um cliente pode usar HTTP para cadastrar um usuário e receber a confirmação do cadastro na hora. O servidor pode agendar o e-mail em uma fila e enviá-lo depois.',
        },
        {
          type: 'table',
          caption: 'Onde mensageria é usada de verdade no mercado',
          head: ['Caso real', 'Por que não fazer síncrono?', 'Papel do RabbitMQ'],
          rows: [
            [
              'E-commerce (checkout → nota fiscal + e-mail + estoque)',
              'Prefeitura/SMTP demoram segundos e ficam fora do ar',
              'Desacopla o pagamento imediato das tarefas pós-venda',
            ],
            [
              'Processamento de vídeos/PDFs/relatórios pesados',
              'Estouraria o timeout de 30s do navegador e travaria workers HTTP',
              'Distribui jobs entre múltiplos workers em paralelo (Competing Consumers)',
            ],
            [
              'Notificações multicanal (push + e-mail + auditoria)',
              'O serviço de pedidos não deveria conhecer 5 destinos diferentes',
              'Exchange Fanout ou Topic entrega cópias independentes para cada fila',
            ],
            [
              'Integração entre bancos / sistemas legados com limite de taxa',
              'Pico de tráfego derrubaria o sistema legado',
              'Fila amortece o pico (load leveling) com `prefetch_count` controlado',
            ],
          ],
        },
        {
          type: 'callout',
          tone: 'warning',
          title: 'Nem tudo deve virar fila!',
          text: 'Se o usuário precisa da resposta na hora para continuar (ex.: validar senha no login, consultar saldo atual ou verificar se um cupom existe), use **HTTP síncrono**. Mensageria adiciona complexidade operacional e consistência eventual — só pague esse preço quando desacoplamento, resiliência ou pico de carga justificarem.',
        },
      ],
    },
    {
      id: 'primeira-mensagem',
      title: 'Acompanhe uma mensagem do cadastro ao e-mail',
      blocks: [
        {
          type: 'flow',
          caption: 'Cadastro concluído com e-mail ainda pendente',
          actors: ['API de cadastro', 'Broker', 'Fila de e-mails', 'Consumidor de e-mail'],
          steps: [
            {
              from: 0,
              to: 0,
              label: '1. Criar o cadastro',
              text: 'A API valida os dados e grava a conta. Isso é o Create do CRUD.',
            },
            {
              from: 0,
              to: 1,
              label: '2. Publicar conta.criada',
              text: 'A API é a produtora. A mensagem pode representar um fato, como uma conta criada, ou pedir uma tarefa específica.',
            },
            {
              from: 1,
              to: 2,
              label: '3. Encaminhar para a fila',
              text: 'O broker intermedeia a troca. A fila armazena a mensagem enquanto aguarda um consumidor disponível.',
            },
            {
              from: 2,
              to: 3,
              label: '4. Consumir e enviar',
              text: 'O consumidor recebe a mensagem e executa a tarefa. Entre o cadastro e o envio, a conta existe e o e-mail ainda está pendente. Esse é um exemplo de inconsistência temporária.',
            },
          ],
        },
        {
          type: 'text',
          text: 'O produtor e o consumidor combinam o **contrato** da mensagem. Por exemplo, o consumidor espera que `usuarioId` seja o número da conta. Se a API trocar o campo por `id` sem combinar a transição, o consumidor pode receber a mensagem e ainda assim falhar ao interpretá-la.',
        },
        {
          type: 'classify',
          activityId: 'primeira-mensagem-papeis',
          prompt: 'Associe cada ação a quem a executa.',
          buckets: ['Produtor', 'Broker', 'Consumidor'],
          items: [
            { text: 'Publica conta.criada após salvar a conta', bucket: 0 },
            { text: 'Recebe a publicação e encaminha para a fila', bucket: 1 },
            { text: 'Lê o usuário da mensagem e envia o e-mail', bucket: 2 },
          ],
          explanation:
            'A API publica, o broker intermedeia e o consumidor realiza o trabalho. A fila conserva o trabalho pendente enquanto o consumidor estiver indisponível, desde que o broker continue mantendo a mensagem.',
        },
      ],
    },
    {
      id: 'contas-de-fila',
      title: 'Calcule o saldo, o tempo e a quantidade de consumidores',
      blocks: [
        {
          type: 'text',
          text: 'Comece com **um minuto**. Se entram 900 mensagens e saem 650, sobram 250 nesse minuto. Com as mesmas taxas por quatro minutos, some 250 quatro vezes. Partindo de zero, os saldos ao fim de cada minuto são 250, 500, 750 e **1.000 mensagens**.',
        },
        {
          type: 'table',
          caption: 'Escolha a conta pelo que o enunciado pede',
          head: ['Pergunta', 'Passo a passo', 'Resultado'],
          rows: [
            [
              'Quanto acumulou?',
              'Entradas menos saídas dá o aumento por minuto. Multiplique pelos minutos e some ao saldo inicial.',
              '800 − 500 = 300 por minuto. Em 2 minutos, o acúmulo cresce 600.',
            ],
            [
              'Quando esvazia?',
              'Saídas menos entradas dá o quanto a fila diminui por minuto. Divida o saldo inicial por essa diferença positiva.',
              '350 − 200 = 150 por minuto. Com 600 na fila, 600 ÷ 150 = 4 minutos.',
            ],
            [
              'Quantos consumidores reduzem a fila?',
              'Multiplique a taxa por consumidor pelo número de consumidores. Para reduzir o que já está na fila, a capacidade total precisa superar as entradas.',
              '4 × 200 = 800 e só mantém o saldo. 5 × 200 = 1.000 e reduz a fila em 200 por minuto.',
            ],
          ],
        },
        {
          type: 'text',
          text: 'Essas contas supõem taxas constantes e capacidade suficiente para cumprir as saídas informadas enquanto houver trabalho. O saldo para em zero. Se saídas e entradas se igualam, o saldo permanece estável.',
        },
        {
          type: 'fill',
          activityId: 'contas-de-fila-novo-saldo',
          prompt:
            'Uma fila começa com 120 mensagens. Entram 380/min e saem 300/min. Complete o aumento por minuto e o saldo após 3 minutos.',
          language: 'text',
          template:
            'Aumento por minuto = [[80]] mensagens\nSaldo após 3 minutos = [[360]] mensagens',
          explanation:
            '380 − 300 = 80 por minuto. Em três minutos entram 240 mensagens a mais do que saem. Some ao saldo inicial: 120 + 240 = 360.',
        },
        {
          type: 'quiz',
          activityId: 'contas-de-fila-capacidade-estrita',
          question:
            'Chegam 600 mensagens por minuto. Cada consumidor processa 150 por minuto. Qual é o menor número que reduz uma fila já acumulada?',
          options: [
            {
              text: '4',
              feedback:
                'Quatro dão capacidade de 600 por minuto, igual à entrada. O saldo antigo fica estável.',
            },
            {
              text: '5',
              correct: true,
              feedback:
                'Cinco processam até 750 por minuto. Sobram 150 por minuto de capacidade para consumir o acúmulo.',
            },
            {
              text: '6',
              feedback:
                'Seis reduzem a fila, mas o enunciado pede o mínimo. Teste se cinco já superam 600.',
            },
          ],
        },
        {
          type: 'reveal',
          question:
            'Sem olhar os exemplos: há 480 mensagens, entram 180 por minuto e saem 300. Em quanto tempo a fila chega a zero?',
          answer:
            'A fila diminui em 300 − 180 = 120 mensagens por minuto. Divida o saldo inicial pela redução: 480 ÷ 120 = 4 minutos.',
        },
      ],
    },
    {
      id: 'fifo-e-paralelismo',
      title: 'Preveja a ordem de conclusão com dois consumidores',
      blocks: [
        {
          type: 'text',
          text: '**FIFO** significa primeiro a entrar, primeiro a sair. Pense na ordem em que tarefas são tiradas da fila. Com consumidores em paralelo, cada consumidor tem seu próprio tempo de execução. A primeira tarefa a sair da fila pode ser a última a terminar.',
        },
        {
          type: 'table',
          caption: 'Duas tarefas começam juntas e duram tempos diferentes',
          head: ['Instante', 'Consumidor A', 'Consumidor B'],
          rows: [
            ['0 s', 'Pega a primeira tarefa, de 12 s.', 'Pega a segunda, de 3 s.'],
            ['3 s', 'Ainda está processando.', 'Termina a segunda tarefa.'],
            ['12 s', 'Termina a primeira tarefa.', 'Já está livre.'],
          ],
        },
        {
          type: 'text',
          text: 'Com seis tarefas iguais de 4 segundos e dois consumidores livres, faça pares. As tarefas 1 e 2 terminam em 4 s, as tarefas 3 e 4 em 8 s e as tarefas 5 e 6 em 12 s. O tempo total vai até o último par: **12 segundos**.',
        },
        {
          type: 'quiz',
          activityId: 'fifo-e-paralelismo-rodada-incompleta',
          question:
            'Cinco tarefas de 3 segundos já estão na fila. Dois consumidores começam juntos e pegam a próxima tarefa assim que ficam livres. Em quanto tempo as cinco terminam?',
          options: [
            {
              text: '6 segundos',
              feedback:
                'Em duas rodadas saem quatro tarefas. A quinta ainda precisa de três segundos.',
            },
            {
              text: '9 segundos',
              correct: true,
              feedback: 'Duas tarefas terminam em 3 s, mais duas em 6 s e a última em 9 s.',
            },
            {
              text: '15 segundos',
              feedback:
                'Esse seria o tempo sequencial. Faça duas tarefas por rodada até sobrar a última.',
            },
          ],
        },
      ],
    },
    {
      id: 'publicacao-e-ack',
      title: 'Distinga confirmação de publicação e ACK do consumidor',
      blocks: [
        {
          type: 'table',
          caption: 'Duas confirmações com responsabilidades diferentes',
          head: ['Confirmação', 'Caminho', 'O que indica'],
          rows: [
            [
              'Confirmação de publicação',
              'Broker → produtor',
              'O broker confirmou a publicação. O e-mail ainda pode estar pendente.',
            ],
            [
              'ACK em modo manual',
              'Consumidor → broker',
              'O consumidor informou que terminou sua parte. Envie após o processamento bem-sucedido.',
            ],
          ],
        },
        {
          type: 'quiz',
          activityId: 'publicacao-e-ack-produtor-confirmado',
          question:
            'O broker confirmou a publicação e ainda não recebeu ACK do consumidor. O que é possível afirmar?',
          options: [
            {
              text: 'O produtor recebeu a confirmação de publicação.',
              correct: true,
              feedback:
                'Cada confirmação cobre uma etapa. O consumidor pode estar trabalhando ou a mensagem pode estar aguardando.',
            },
            {
              text: 'O envio do e-mail terminou.',
              feedback: 'A publicação é confirmada pelo broker. O envio acontece em outra etapa.',
            },
            {
              text: 'O consumidor falhou.',
              feedback:
                'A ausência de ACK nesse instante também é compatível com o trabalho ainda pendente.',
            },
          ],
        },
        {
          type: 'reveal',
          question:
            'O consumidor enviou ACK antes de processar e caiu logo depois. O que pode acontecer?',
          answer:
            'A tarefa pode ser perdida. O broker já recebeu o sinal de que aquela entrega foi tratada. Com ACK manual após o trabalho, uma queda antes do ACK permite reentrega, que pode exigir proteção contra repetir o efeito.',
        },
      ],
    },
    {
      id: 'arquitetura-amqp-exchanges-queues',
      title: 'Por dentro do RabbitMQ: Producer, Exchange, Binding, Queue e Consumer',
      blocks: [
        {
          type: 'text',
          text: 'Um erro muito comum de iniciantes é achar que o produtor publica direto numa fila. No protocolo **AMQP (RabbitMQ)**, o produtor **sempre envia para uma Exchange**. Quem decide para qual(is) fila(s) a mensagem vai é o tipo da Exchange combinado com a **routing key** e os **bindings**.',
        },
        {
          type: 'flow',
          caption: 'Caminho de um evento `pedido.pago.pix` dentro do RabbitMQ',
          actors: [
            'API Pedidos (Producer)',
            'Exchange (Topic)',
            'Fila Faturamento',
            'Fila Auditoria',
          ],
          steps: [
            {
              from: 0,
              to: 1,
              label: 'publish("pedido.pago.pix", payload)',
              text: 'Produtor não sabe quantos consumidores existem — só publica o fato ocorrido.',
              tone: 'ok',
            },
            {
              from: 1,
              to: 2,
              label: 'Binding: pedido.pago.*',
              text: 'Casa com 1 palavra após `pedido.pago.` (`pix`), então entrega para Faturamento.',
              tone: 'ok',
            },
            {
              from: 1,
              to: 3,
              label: 'Binding: pedido.#',
              text: '`#` casa com zero ou mais palavras: Auditoria recebe TODOS os eventos de pedido.',
              tone: 'ok',
            },
          ],
        },
        {
          type: 'cards',
          columns: 3,
          items: [
            {
              label: 'Exchange Direct',
              title: 'Casamento exato de routing key',
              text: 'Entrega apenas às filas cujo binding é **idêntico** à routing key (ex.: `email.boas_vindas`). Ideal para roteamento pontual de tarefas.',
            },
            {
              label: 'Exchange Fanout',
              title: 'Broadcast total (ignora routing key)',
              text: 'Envia uma cópia da mensagem para **todas** as filas ligadas a ela. Ideal para pub/sub puro (ex.: evento de mudança de preço para vários serviços).',
            },
            {
              label: 'Exchange Topic',
              title: 'Padrões hierárquicos (`*` e `#`)',
              text: 'Roteia por curingas separados por ponto: `*` substitui exatamente 1 palavra; `#` substitui 0 ou mais palavras (ex.: `pagamento.*.falha`).',
            },
          ],
        },
        {
          type: 'quiz',
          activityId: 'rmq-q1-topic-routing',
          question:
            'Uma Exchange do tipo **Topic** tem três filas ligadas: Q1 (`pedido.*`), Q2 (`pedido.#`), Q3 (`*.pago.pix`). Se o produtor publicar uma mensagem com routing key `pedido.pago.pix`, quais filas recebem a mensagem?',
          options: [
            {
              text: 'Apenas **Q2** e **Q3**.',
              correct: true,
              feedback:
                'Exato! `pedido.*` exige exatamente 2 segmentos (`pedido.<um>`), então NÃO casa com 3 segmentos. `pedido.#` casa com qualquer sufixo após `pedido.`, e `*.pago.pix` casa com 1 palavra antes de `.pago.pix`.',
            },
            {
              text: 'Q1, Q2 e Q3 recebem a mensagem.',
              feedback:
                'Atenção ao curinga `*`: ele substitui **exatamente uma palavra** entre pontos, não várias. Para múltiplas palavras, só `#`.',
            },
            {
              text: 'Apenas Q2 recebe a mensagem.',
              feedback:
                'Q3 (`*.pago.pix`) também casa perfeitamente porque `pedido` substitui o `*` inicial.',
            },
            {
              text: 'Nenhuma fila recebe, pois falta correspondência exata.',
              feedback: 'Correspondência exata é regra da Exchange **Direct**, não da **Topic**.',
            },
          ],
        },
      ],
    },
    {
      id: 'confiabilidade-ack-dlq-idempotencia',
      title: 'O que os slides básicos não contam: ACK, Poison Messages, DLQ e Idempotência',
      blocks: [
        {
          type: 'text',
          text: 'No repositório `UGB-rabbitmq-main`, você vê o fluxo básico de produtor e consumidor. Em produção, três falhas acontecem **todas as semanas** se você não configurar o consumidor corretamente:',
        },
        {
          type: 'steps',
          items: [
            {
              title: '1. Manual ACK em vez de Auto-ACK',
              text: 'Com `auto_ack=True`, o RabbitMQ apaga a mensagem assim que a entrega na rede. Se o worker cair 2 ms depois (OOM/deploy), a mensagem **some para sempre**. Use `auto_ack=False` e só envie `basic_ack` depois de persistir o trabalho.',
            },
            {
              title: '2. Dead Letter Queue (DLQ) contra Poison Messages',
              text: 'Se uma mensagem com JSON corrompido sempre falha e você faz `basic_nack(requeue=True)`, ela entra em **loop infinito**, consumindo 100% da CPU e travando a fila. Limite as tentativas (ex.: 3 retries) e encaminhe falhas permanentes para uma **DLQ** para inspeção humana e reprocessamento.',
            },
            {
              title: '3. Consumidor Idempotente (entrega At-Least-Once)',
              text: 'Se um worker concluir uma cobrança e cair antes do ACK, o RabbitMQ pode reentregar a mensagem. Para um efeito no próprio banco, grave o `event_id` com uma restrição de unicidade e aplique a mudança na mesma transação. Para uma cobrança em serviço externo, envie a mesma chave de idempotência em todas as tentativas, conforme o contrato do provedor. Envie o ACK depois de registrar a conclusão.',
            },
          ],
        },
        {
          type: 'callout',
          tone: 'tip',
          title: 'Regra de ouro em sistemas distribuídos',
          text: 'A entrega **pelo menos uma vez (at-least-once)** admite reentregas. Use confirmações de publicação para saber o que o broker aceitou, filas duráveis e mensagens persistentes quando precisar sobreviver a reinícios, e ACK manual para confirmar o processamento. A idempotência evita repetir o efeito de negócio quando o mesmo evento é processado novamente.',
        },
      ],
    },
    {
      id: 'continuidade-outbox-e-cache',
      title: 'Continuidade: Transactional Outbox, Redis Cache e quando escolher Kafka',
      blocks: [
        {
          type: 'text',
          text: 'Para fechar o arco completo de arquitetura distribuída web além do RabbitMQ básico, domine três conceitos que aparecem em praticamente toda entrevista e projeto real:',
        },
        {
          type: 'table',
          caption: 'Evolução natural após dominar filas com RabbitMQ',
          head: ['Padrão / Ferramenta', 'Problema que resolve', 'Como funciona na prática'],
          rows: [
            [
              'Transactional Outbox',
              'Dual-write bug: gravou o pedido no Postgres, mas a rede caiu antes de publicar no RabbitMQ',
              'Grava o pedido e o evento na tabela `outbox` na **mesma transação SQL**; um relay publica no RabbitMQ e marca como enviado',
            ],
            [
              'Cache-Aside (Redis)',
              'Leituras repetidas de catálogo derrubando o banco relacional',
              'Busca no Redis (TTL definido); se miss, consulta banco, grava no Redis e invalida/expira na escrita',
            ],
            [
              'RabbitMQ × Apache Kafka',
              'Escolher broker de tarefas vs. log distribuído de eventos',
              'RabbitMQ brilha em roteamento complexo e filas de jobs (apaga após ACK); Kafka retém o log por dias permitindo replay e múltiplos leitores em altíssima vazão',
            ],
          ],
        },
        {
          type: 'classify',
          activityId: 'rmq-c1-padroes-distribuidos',
          prompt: 'Classifique cada problema de produção na solução arquitetural correta:',
          buckets: [
            'Manual ACK + Prefetch',
            'Dead Letter Queue (DLQ)',
            'Idempotência por event_id',
            'Transactional Outbox',
          ],
          items: [
            {
              text: 'O worker morreu no meio da emissão da nota fiscal e a mensagem desapareceu porque estava com auto-ack',
              bucket: 0,
            },
            {
              text: 'Um evento com CPF malformado falha há 4 horas seguidas voltando infinitamente para o topo da fila',
              bucket: 1,
            },
            {
              text: 'Um cliente teve o cartão cobrado duas vezes depois que o worker reiniciou antes de confirmar o ACK',
              bucket: 2,
            },
            {
              text: 'O pedido foi salvo no PostgreSQL, mas o RabbitMQ estava indisponível por 2 segundos e o evento nunca foi publicado',
              bucket: 3,
            },
            {
              text: 'Um worker rápido pegou 500 mensagens de uma vez e deixou outros 3 workers ociosos',
              bucket: 0,
            },
          ],
          explanation:
            'ACK manual confirma processamento e `prefetch_count` limita entregas pendentes por consumidor. A DLQ isola falhas permanentes, a idempotência evita repetir efeitos e o Outbox permite retomar uma publicação pendente.',
        },
      ],
    },
    {
      id: 'pratica-progressiva',
      title: 'Prática progressiva: simulador de Exchange Topic e Worker Idempotente com DLQ',
      blocks: [
        {
          type: 'text',
          text: 'Antes de programar o roteador `Topic` (**Nível 1**) e o worker com retry/DLQ (**Nível 2**), examine na anatomia abaixo como opções AMQP reais (`prefetch_count`, `auto_ack=False`, `basic_nack(..., requeue=False)` e `event_id`) evitam sobrecarga, perda silenciosa e efeitos duplicados.',
        },
        {
          type: 'anatomy',
          caption: 'Anatomia de um consumidor RabbitMQ confiável e idempotente',
          language: 'python',
          parts: [
            {
              text: 'channel.basic_qos(prefetch_count=1)\n',
              label: 'Controle de vazão (`prefetch_count=1`)',
              note: 'Entrega 1 mensagem não confirmada por vez a cada worker, impedindo um único consumidor de acumular centenas de tarefas.',
            },
            {
              text: 'def on_message(ch, tag, event_id, payload):\n    if ja_processado(event_id): return ch.basic_ack(tag)\n',
              label: 'Idempotência por `event_id`',
              note: 'Se o broker reenviar a mesma mensagem após queda de rede, o consumidor reconhece o ID já concluído e confirma sem repetir efeito colateral.',
            },
            {
              text: '    try: processar(payload); ch.basic_ack(tag)\n',
              label: 'Confirmação manual (`auto_ack=False` + `basic_ack`)',
              note: 'A mensagem só sai da fila depois que o trabalho terminou com segurança.',
            },
            {
              text: '    except ErroPermanente:\n        ch.basic_nack(tag, requeue=False)',
              label: 'Descarte controlado para DLQ (`requeue=False`)',
              note: 'Com `requeue=False` e uma Dead-Letter Exchange configurada, mensagens venenosas saem do loop infinito para inspeção.',
            },
          ],
        },
        {
          type: 'reveal',
          question:
            'Previsão PRIMM antes dos laboratórios: no padrão Topic AMQP, por que `pedido.*` aceita `pedido.pago` mas rejeita `pedido.pago.pix`, enquanto `pedido.#` aceita `pedido` e `pedido.pago.pix`?',
          answer:
            'Porque `*` casa exatamente **1 palavra** separada por ponto (nem 0 nem 2), enquanto `#` casa **0 ou mais palavras**.',
        },
        {
          type: 'python',
          activityId: 'rmq-py-n1-topic-matcher',
          title: 'Nível 1 — Motor de roteamento de Exchange Topic (`*` e `#`)',
          task: 'Implemente `casa_topic(padrao, routing_key)` seguindo a especificação AMQP: palavras separadas por `.`, `*` casa exatamente 1 palavra e `#` casa 0 ou mais palavras. Exemplos: `casa_topic("pedido.#", "pedido")` → `True`; `casa_topic("pedido.*", "pedido.pago.pix")` → `False`; `casa_topic("*.pago.#", "pedido.pago.pix.ok")` → `True`.',
          code: `def casa_topic(padrao: str, routing_key: str) -> bool:
    p = padrao.split(".")
    k = routing_key.split(".")
    # TODO: implementar matching recursivo ou com memoização para '*', '#' e palavra exata
    return False

print(casa_topic("pedido.*", "pedido.pago"))
print(casa_topic("pedido.#", "pedido.pago.pix"))
`,
          solution: `def casa_topic(padrao: str, routing_key: str) -> bool:
    p = padrao.split(".")
    k = routing_key.split(".")
    memo = {}

    def match(i: int, j: int) -> bool:
        if (i, j) in memo:
            return memo[(i, j)]
        if i == len(p) and j == len(k):
            res = True
        elif i == len(p):
            res = False
        elif p[i] == "#":
            res = match(i + 1, j) or (j < len(k) and match(i, j + 1))
        elif j < len(k) and (p[i] == "*" or p[i] == k[j]):
            res = match(i + 1, j + 1)
        else:
            res = False
        memo[(i, j)] = res
        return res

    return match(0, 0)

print(casa_topic("pedido.*", "pedido.pago"))
print(casa_topic("pedido.#", "pedido.pago.pix"))
`,
          checks: [
            {
              label: 'Aplica * para exatamente 1 segmento',
              test: `casa_topic("pedido.*", "pedido.pago") is True and casa_topic("pedido.*", "pedido.pago.pix") is False and casa_topic("pedido.*", "pedido") is False`,
            },
            {
              label: 'Aplica # para zero, um ou vários segmentos',
              test: `casa_topic("pedido.#", "pedido") is True and casa_topic("pedido.#", "pedido.pago") is True and casa_topic("pedido.#", "pedido.pago.pix") is True`,
            },
            {
              label: 'Combina * e # no meio do padrão corretamente',
              test: `casa_topic("*.pago.#", "pedido.pago.pix.ok") is True and casa_topic("a.#.z", "a.z") is True and casa_topic("a.#.z", "a.b.c.x") is False`,
            },
          ],
        },
        {
          type: 'python',
          activityId: 'rmq-py-n2-worker-dlq-idempotente',
          title: 'Nível 2 — Worker resiliente com Idempotência, Retries e Dead Letter Queue',
          task: 'Implemente `processar_fila(mensagens, handler, max_tentativas=2)`. Cada mensagem tem `id` e `payload`. Dentro de uma chamada, conte repetições de IDs já processados com sucesso em `duplicadas` e pule o `handler`. Em caso de exceção, repita até `max_tentativas` e mande o ID para `dlq` se todas falharem. Retorne `{"ok": [...ids], "duplicadas": int, "dlq": [...ids]}`. O conjunto em memória simula apenas a deduplicação no mesmo lote.',
          code: `def processar_fila(mensagens: list[dict], handler, max_tentativas: int = 2) -> dict:
    # TODO: rastrear ids já processados, aplicar retry controlado e encaminhar falhas permanentes à DLQ
    return {"ok": [], "duplicadas": 0, "dlq": []}
`,
          solution: `def processar_fila(mensagens: list[dict], handler, max_tentativas: int = 2) -> dict:
    processados = set()
    ok = []
    duplicadas = 0
    dlq = []

    for msg in mensagens:
        msg_id = msg["id"]
        if msg_id in processados:
            duplicadas += 1
            continue
        sucesso = False
        for _ in range(max_tentativas):
            try:
                handler(msg["payload"])
                sucesso = True
                break
            except Exception:
                pass
        if sucesso:
            processados.add(msg_id)
            ok.append(msg_id)
        else:
            dlq.append(msg_id)

    return {"ok": ok, "duplicadas": duplicadas, "dlq": dlq}
`,
          checks: [
            {
              label: 'Ignora mensagens duplicadas sem reexecutar o handler',
              test: `(lambda chamadas: (processar_fila([{"id": "e1", "payload": 10}, {"id": "e1", "payload": 10}], lambda p: chamadas.append(p)) == {"ok": ["e1"], "duplicadas": 1, "dlq": []} and len(chamadas) == 1))([])`,
            },
            {
              label: 'Recupera falha transitória na 2ª tentativa e envia falha permanente à DLQ',
              test: `(lambda estado: processar_fila([{"id": "trans", "payload": "t"}, {"id": "veneno", "payload": "v"}], lambda p: (_ for _ in ()).throw(RuntimeError("boom")) if p == "v" or (p == "t" and estado.append(1) is None and len(estado) == 1) else None, max_tentativas=2) == {"ok": ["trans"], "duplicadas": 0, "dlq": ["veneno"]})([])`,
            },
          ],
        },
        {
          type: 'order',
          activityId: 'rmq-ord-n3-outbox',
          prompt:
            'Nível 3 (Consistência Distribuída): Ordene a sequência exata do padrão **Transactional Outbox** ao confirmar um pedido sem risco de perder o evento:',
          items: [
            'Abrir uma transação SQL no banco de dados de pedidos',
            'Inserir o pedido na tabela `pedidos` e o evento na tabela `outbox` dentro da mesma transação',
            'Executar `COMMIT` garantindo atomicidade entre dado de negócio e evento pendente',
            'Um processo relay lê eventos não publicados da `outbox` e envia para a Exchange do RabbitMQ',
            'Após confirmação do broker, marcar o evento como publicado na `outbox` (com consumidor idempotente na ponta)',
          ],
          explanation:
            'Como não existe transação atômica simples entre PostgreSQL e RabbitMQ, gravar dado e evento juntos no banco elimina o buraco do dual-write; o relay entrega com garantia at-least-once e o consumidor idempotente absorve eventuais reenvios.',
        },
      ],
    },
  ],
  recap: [
    'Mensageria assíncrona desacopla produtores e consumidores no tempo, absorve picos de tráfego e aumenta a resiliência de tarefas não imediatas.',
    'No RabbitMQ, o produtor publica em uma Exchange (Direct, Fanout ou Topic), que roteia para filas via bindings e routing keys.',
    'O ACK manual confirma que o consumidor concluiu o trabalho. Uma DLQ separa falhas permanentes, e a idempotência protege os efeitos de negócio em reentregas.',
    'O padrão Transactional Outbox resolve o problema de dual-write entre banco de dados e broker.',
  ],
  cards: [
    {
      id: 'rmq-exchange-vs-queue',
      front: 'No RabbitMQ, o produtor envia mensagens direto para a fila?',
      back: 'Não. No protocolo AMQP o produtor sempre publica em uma Exchange, que decide para quais filas rotear usando bindings e routing keys.',
    },
    {
      id: 'rmq-topic-curingas',
      front: 'Qual a diferença entre `*` e `#` em uma Exchange Topic do RabbitMQ?',
      back: '`*` substitui exatamente uma palavra entre pontos; `#` substitui zero ou mais palavras.',
    },
    {
      id: 'rmq-auto-ack-perigo',
      front: 'Por que `auto_ack=True` é perigoso em filas críticas?',
      back: 'Porque o broker marca a mensagem como entregue assim que a envia pela rede; se o consumidor cair durante o processamento, a mensagem é perdida definitivamente.',
    },
    {
      id: 'rmq-dlq',
      front: 'Para que serve uma Dead Letter Queue (DLQ)?',
      back: 'Para isolar mensagens que falharam após o limite de tentativas (poison messages), impedindo loops infinitos que travam a fila principal.',
    },
    {
      id: 'rmq-idempotencia',
      front: 'Por que consumidores de fila precisam ser idempotentes?',
      back: 'Se um worker cair após salvar no banco e antes do ACK, o broker pode reentregar o evento. Registre o ID e o efeito local na mesma transação para que o próximo worker possa reconhecer o trabalho já concluído.',
    },
    {
      id: 'rmq-outbox',
      front: 'Qual bug o padrão Transactional Outbox evita?',
      back: 'Evita o dual-write inconsistente (salvar no banco e falhar ao publicar no broker, ou vice-versa), gravando o dado e o evento na mesma transação SQL.',
    },
  ],
  mission: {
    title: 'Desenhe a topologia AMQP e o contrato de falha de um checkout real',
    text: 'Amplie o projeto `UGB-rabbitmq-main` da disciplina com as proteções que faltam para rodar em produção.',
    steps: [
      'Desenhe uma Exchange Topic `pedidos.events` conectando 3 filas: `faturamento` (`pedido.pago.*`), `estoque` (`pedido.criado`), e `auditoria` (`pedido.#`).',
      'Adicione `auto_ack=False`, `prefetch_count=10` e uma fila `faturamento.dlq` para mensagens que falharem 3 vezes.',
      'Para um efeito de negócio local, registre `event_id` com unicidade no banco e aplique o efeito na mesma transação. Se o efeito for uma cobrança externa, reutilize a mesma chave de idempotência no provedor, registre o resultado e só depois confirme a mensagem.',
      'Em um ambiente de teste, simule a parada após o efeito confirmado e antes do ACK. Reinicie o worker e confirme que a reentrega conclui sem repetir o efeito.',
      'Documente em 1 tabela o que ficaria síncrono (HTTP) e o que iria para RabbitMQ no seu sistema.',
    ],
  },
  sources: [
    {
      title: 'RabbitMQ Tutorials — Work Queues, Routing e Topics',
      url: 'https://www.rabbitmq.com/tutorials',
    },
    {
      title: 'RabbitMQ Docs — Consumer Acknowledgements and Publisher Confirms',
      url: 'https://www.rabbitmq.com/docs/confirms',
    },
    {
      title: 'Microservices.io — Transactional Outbox Pattern',
      url: 'https://microservices.io/patterns/data/transactional-outbox.html',
    },
  ],
};
