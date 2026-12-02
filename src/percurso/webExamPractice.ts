interface WebExamPractice {
  example: string;
  steps: string[];
  solution: string;
}

export const webExamPractice: Partial<Record<string, WebExamPractice>> = {
  'fundamentos-web': {
    example:
      'Ao abrir `https://catalogo.example/jogos/42`, o DNS resolve o domínio para um IP. O navegador abre uma conexão segura, envia `GET /jogos/42` e lê a resposta. Se o jogo existe, a resposta pode trazer `200 OK` e seu conteúdo.',
    steps: [
      'Repita o percurso para `https://catalogo.example/jogos/99`. Separe o domínio e o caminho da URL.',
      'Se a API responder `404`, identifique quais passos já funcionaram e qual dado ainda falta.',
      'Imagine que a consulta responda em JSON. Qual cabeçalho da resposta informa esse formato?',
    ],
    solution:
      'O domínio é `catalogo.example` e o caminho é `/jogos/99`. Receber `404` mostra que o navegador obteve uma resposta HTTP. O servidor não encontrou o recurso pedido. Em uma resposta JSON, o cabeçalho `Content-Type` informa `application/json`.',
  },
  'http-e-api-rest': {
    example:
      'Para corrigir só o preço do jogo 42, envie `PATCH /jogos/42` com `{"preco": 30}`. A API pode responder `200 OK` com o jogo atualizado ou `204 No Content` com corpo vazio. Uma API pode exigir credenciais para aceitar o pedido e aplicar limite de requisições para proteger a capacidade do servidor.',
    steps: [
      'Escreva o método e a URL para criar um jogo e o status que indica que ele foi criado.',
      'Para carregar só os cabeçalhos do jogo criado, escolha o método. Se quiser descobrir as opções de comunicação, escolha outro.',
      'Uma API responde `401` sem credencial e `429` após muitos pedidos seguidos. Explique o que o cliente pode fazer em cada caso.',
    ],
    solution:
      'Use `POST /jogos` e procure `201 Created`. Use `HEAD` para obter os cabeçalhos sem o corpo e `OPTIONS` para consultar as opções de comunicação. `401` pede credenciais válidas. `429` indica limite de requisições, então diminua a frequência e siga `Retry-After` caso o servidor envie esse cabeçalho.',
  },
  'node-e-express': {
    example:
      'Em `POST /jogos`, o Controller lê o JSON, o Service aplica a regra de título obrigatório e o Repository grava o jogo. `app.post` registra a rota e `app.listen` inicia a escuta da porta.',
    steps: [
      'Você clonou a API e encontrou `package.json`, mas faltam os pacotes instalados. Anote o comando que recupera as dependências.',
      'Para localizar `GET /jogos/42?idioma=pt`, escreva a rota e identifique onde o Express lê `42` e `pt`.',
      'A regra de título obrigatório também será usada em um importador. Indique onde as duas entradas devem encontrá-la.',
    ],
    solution:
      'Rode `npm install` na pasta do projeto. Registre `app.get("/jogos/:id", handler)`. O ID vem de `req.params.id` e o idioma de `req.query.idioma`. Reaproveite a regra no Service. O Controller continua lidando com HTTP, e o Repository com persistência.',
  },
  'arquitetura-web': {
    example:
      'Uma livraria publica catálogo e pagamentos juntos em um só executável. Adicionar uma réplica para o catálogo significa executar pagamentos nessa réplica também.',
    steps: [
      'A livraria divide o código em pastas. Diga o que precisa observar para classificar a arquitetura.',
      'Só o catálogo recebe um pico. Proponha uma forma de dar capacidade extra a ele se tiver implantação própria.',
      'O catálogo agora consulta pagamentos por HTTP. Cite um custo e uma mudança de contrato que exigiria coordenação.',
    ],
    solution:
      'Conte as unidades de implantação. Pastas separadas podem fazer parte do mesmo monolito modular. Com deploy independente, o catálogo pode receber mais réplicas sem duplicar pagamentos. Uma chamada HTTP pode atrasar ou falhar e, se pagamentos mudar um campo obrigatório, a migração precisa preservar a compatibilidade ou coordenar as versões.',
  },
  'mensageria-rabbitmq': {
    example:
      'Se chegam 120 mensagens por minuto e os consumidores processam 150 no mesmo tempo, sobram 30 processamentos por minuto para reduzir o acúmulo. Uma fila com 90 mensagens pendentes zera em três minutos nessas condições.',
    steps: [
      'Agora há 240 mensagens pendentes. Chegam 100 por minuto e cada consumidor processa 40 por minuto. Calcule quantos consumidores no mínimo reduzem a fila.',
      'Com esse número de consumidores, calcule em quanto tempo o acúmulo zera se as taxas permanecerem fixas.',
      'O broker confirma a publicação e um consumidor cai antes de gravar o resultado. Explique por que o ACK deve esperar o sucesso.',
    ],
    solution:
      'Dois consumidores processam 80 por minuto. Três processam 120, então o acúmulo cai 20 por minuto e zera em `240 ÷ 20 = 12` minutos. A confirmação de publicação informa que o broker aceitou a mensagem. Envie o ACK após gravar o resultado, para que uma queda antes disso ainda permita reentrega.',
  },
  'react-componentes': {
    example:
      'Em `<Cartao titulo={jogo.titulo} />`, o pai passa o título e o filho o usa em seu JSX. Se a prop mudar, o React calcula a nova interface e aplica as mudanças necessárias ao DOM.',
    steps: [
      'Escreva um componente `Cartao` que recebe `titulo` e o mostra em um `h2`.',
      'Com `map`, transforme dois jogos com IDs diferentes em dois cartões. Escolha o valor de `key`.',
      'Explique o que deve mudar na tela se o pai trocar só o título do primeiro jogo.',
    ],
    solution:
      'O filho pode retornar `<h2>{titulo}</h2>`. A lista pode usar `jogos.map(jogo => <Cartao key={jogo.id} titulo={jogo.titulo} />)`. A chave estável permite identificar cada cartão. Com só um título diferente, o React atualiza o texto correspondente no DOM.',
  },
  'react-estado': {
    example:
      'Um campo controlado lê o estado com `value={titulo}`. Ao digitar, `onChange` chama `setTitulo` e a próxima renderização mostra o valor novo.',
    steps: [
      'Descreva o caminho da primeira letra digitada, desde o evento até o texto aparecer.',
      'No envio do formulário, acrescente um jogo salvo ao array de estado sem alterar o array existente.',
      'Se o cadastro falhar, indique o que deve acontecer com a lista e com o texto que o usuário digitou.',
    ],
    solution:
      'Leia `evento.target.value`, chame o setter e deixe a próxima renderização passar o novo estado para `value`. Em caso de sucesso, acrescente com `setJogos(atuais => [...atuais, salvo])`. Em caso de falha, preserve a lista e o campo, e mostre o erro para permitir uma nova tentativa.',
  },
  'requisicoes-react': {
    example:
      'Uma busca depende de `turmaId`. O efeito inicia uma requisição para a turma atual e sua limpeza cancela ou ignora a execução anterior.',
    steps: [
      'Identifique o que o usuário vê enquanto a turma B ainda está carregando.',
      'A resposta de B chega vazia e, depois, a de A chega com registros. Diga o que deve ficar na tela.',
      'Escreva o array de dependências desse efeito e diga quando executar a limpeza.',
    ],
    solution:
      'Mostre carregamento até a busca atual terminar e, então, o estado vazio de B. Use `[turmaId]` e, na limpeza, aborte ou ignore o resultado antigo antes de usar seus dados. A limpeza roda antes de o efeito ser repetido e na desmontagem.',
  },
  'integracao-front-api': {
    example:
      'Se o cadastro retorna `400` com um campo inválido, `fetch` ainda fornece a resposta. Verifique `response.ok` antes de marcar sucesso ou alterar a lista.',
    steps: [
      'Monte o corpo de `POST /jogos` com título Hades e indique o cabeçalho do formato.',
      'Descreva o que a tela faz com um `201` e com um `400`.',
      'A API funciona em um cliente HTTP, mas o navegador bloqueia a leitura da resposta de outra origem. Diga o que conferir antes de alterar o código do formulário.',
    ],
    solution:
      'Envie `JSON.stringify({ titulo: "Hades" })` com `Content-Type: application/json`. Ao receber `201`, use o registro confirmado na lista. Com `400`, leia o erro e mantenha o valor digitado. Confira a origem do front e a configuração CORS do servidor ou o proxy usado no desenvolvimento.',
  },
  'laboratorio-react-django': {
    example:
      'Um cadastro feito pelo React volta com ID 42. Esse ID identifica o jogo na lista e no caminho de exclusão. A resposta `204` indica que a exclusão foi aceita e tem corpo vazio.',
    steps: [
      'Abra o laboratório, conclua o GET e confirme que o jogo inicial aparece.',
      'Cadastre um jogo e use Reconsultar a API. Anote de onde o ID vem e como confirmar que o registro continua na base simulada.',
      'Exclua o jogo novo e consulte de novo. Em seguida simule a falha ao excluir Celeste. Compare o que a lista deve exibir em cada caso.',
    ],
    solution:
      'O POST devolve o ID criado pela API. O novo GET confirma que o jogo está na base da API simulada. Depois de um DELETE com sucesso, remova o ID do estado e confira que não volta no próximo GET. Com a falha simulada ao excluir Celeste, mantenha o item visível e mostre o erro.',
  },
  'tailwind-na-pratica': {
    example:
      'Na escala padrão, `p-4` é `1rem`. Com 1 rem igual a 16 px, `p-4 md:p-8` aplica 16 px abaixo de 768 px e 32 px a partir de 768 px.',
    steps: [
      'Em `grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5`, anote as colunas em 767, 768, 1279 e 1280 px.',
      'Escreva a variante que muda a fonte para 10 px a partir de `md` mantendo o estilo base abaixo do limite.',
      'Se quiser aplicar apenas 24 px de espaço interno horizontal com essa escala, escolha a classe.',
    ],
    solution:
      'A grade tem 1, 3, 3 e 5 colunas, respectivamente. `md:text-[10px]` muda a fonte a partir de 768 px. `px-6` aplica `1,5rem`, ou 24 px, à esquerda e à direita.',
  },
};
