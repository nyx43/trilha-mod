import { LessonContent } from '../types';

export const content: LessonContent = {
  hook: 'Todo programador vê erros todos os dias — a diferença entre quem trava e quem resolve rápido está em saber **ler a mensagem de erro**, formular uma hipótese com base no número da linha e confirmar a correção com pequenos testes repetíveis em vez de alterar linhas aleatórias.',
  sections: [
    {
      id: 'tres-tipos-de-erro',
      title: 'Os 3 tipos de erro: sintaxe, execução e lógica',
      blocks: [
        {
          type: 'text',
          text: 'Nem todo defeito se comporta igual. Separar a falha em três famílias muda completamente onde você vai procurar a causa:',
        },
        {
          type: 'table',
          caption: 'Como reconhecer e atacar cada categoria de defeito',
          head: ['Tipo de erro', 'Quando aparece', 'Exemplo típico', 'Por onde começar'],
          rows: [
            [
              '1. Sintaxe / Compilação',
              'Antes de o programa rodar (compilador ou parser recusa o arquivo)',
              'Faltou fechar `"` ou `)`, erro em palavra-chave (`fucntion`), tipo errado em Rust (`E0308`)',
              'Leia arquivo + linha apontados; olhe também a linha **logo acima** (muitas vezes faltou fechar algo nela)',
            ],
            [
              '2. Execução (*runtime*)',
              'Enquanto o programa já está rodando com certos dados',
              'Dividir por `0` (`ZeroDivisionError`), acessar chave ausente (`KeyError`), `undefined` em JS',
              'Leia a **pilha de chamadas (*stack trace*)** para achar o arquivo e a linha do seu código que falharam e inspecione os valores daquele instante',
            ],
            [
              '3. Lógica (silencioso)',
              'O programa termina com `exit code 0` sem quebrar, mas devolve resultado errado',
              'Aplicou `+ 10` em vez de `- 10` no desconto, ou usou `<` em vez de `<=` na borda',
              'Compare o esperado × obtido num caso pequeno e teste valores de borda (`0`, vazio, igual ao limite)',
            ],
          ],
        },
        {
          type: 'classify',
          activityId: 'tres-tipos-de-erro:2',
          prompt: 'Classifique cada problema encontrado no dia a dia.',
          buckets: ['Erro de sintaxe/compilação', 'Erro em execução (runtime)', 'Erro de lógica'],
          items: [
            { text: 'SyntaxError: "(" was never closed na linha 12', bucket: 0 },
            {
              text: 'Função calcula `total = preco + desconto` em vez de subtrair, imprimindo valor maior sem crash',
              bucket: 2,
            },
            {
              text: 'ZeroDivisionError quando a lista de pedidos chega vazia (`len == 0`)',
              bucket: 1,
            },
            { text: 'Compilador recusa código por faltar `;` no final da linha', bucket: 0 },
          ],
          explanation:
            'Sintaxe barra antes da execução; runtime explode com uma entrada em execução; lógica termina sem erro visível mas com conta errada.',
        },
      ],
    },
    {
      id: 'ler-stack-trace-e-hipoteses',
      title: 'Como ler um *stack trace* e depurar com método científico',
      blocks: [
        {
          type: 'text',
          text: 'Um erro de execução costuma imprimir várias linhas chamadas de *stack trace* (ou *traceback*): a lista de chamadas de função abertas até o momento da falha. Não entre em pânico pelo tamanho do texto — procure a última/primeira linha que cita um **arquivo seu** e leia o tipo e a mensagem final do erro.',
        },
        {
          type: 'anatomy',
          caption: 'Lendo um Traceback real de Python (do contexto até a causa)',
          language: 'text',
          parts: [
            {
              text: 'Traceback (most recent call last):\n',
              label: 'Cabeçalho da pilha',
              note: 'Em Python, "most recent call last" significa que a linha onde o erro realmente explodiu fica no **fim** (antes da mensagem). Em JS/Java, a linha mais recente costuma ficar no **topo**.',
            },
            {
              text: '  File "media.py", line 4, in media\n    return sum(itens) / len(itens)\n',
              label: 'Seu arquivo + número da linha',
              note: 'Mostra exatamente o arquivo (`media.py`), a linha (`4`), a função (`media`) e o trecho que quebrou.',
            },
            {
              text: 'ZeroDivisionError: division by zero',
              label: 'Tipo do erro + motivo exato',
              note: 'Diz o que deu errado (`len(itens)` foi `0`). Agora você sabe o que investigar: lista vazia!',
            },
          ],
        },
        {
          type: 'analogy',
          title: 'Depurar não é chutar no escuro — é fazer um experimento por vez',
          text: 'Se uma lanterna não acende e você troca pilha, lâmpada e fio ao mesmo tempo, não descobre o que falhou (e pode criar outro problema). Na programação: **observe** a saída real, formule **uma hipótese**, faça **uma mudança mínima** (ou inspecione com `print`/debugger) e **verifique** se funcionou.',
        },
        {
          type: 'order',
          activityId: 'ler-stack-trace-e-hipoteses:4',
          prompt: 'Coloque em ordem o fluxo metódico de depuração ao encontrar um bug.',
          items: [
            'Reproduzir o erro de forma confiável sabendo qual entrada o provoca',
            'Ler a mensagem de erro e localizar arquivo e linha no *stack trace*',
            'Formular uma hipótese clara sobre o valor inesperado naquela linha',
            'Aplicar uma mudança pequena por vez e confirmar com um teste que o bug não volta',
          ],
          explanation:
            'Reproduzir e formular hipótese antes de editar evita "chutar" alterações acumuladas que quebram o que já funcionava.',
        },
      ],
    },
    {
      id: 'testando-com-assercoes',
      title: 'Testando seu código com casos normais e de borda',
      blocks: [
        {
          type: 'text',
          text: 'Como garantir que corrigir um erro de lógica ou execução não quebrou o caso que já funcionava? Escrevendo pequenas **asserções** (`assert` em Python ou `assert_eq!` em Rust): você declara "para esta entrada, o resultado DEVE ser X". Se algum dia o resultado mudar, o teste falha na hora explicando exatamente onde divergiu.',
        },
        {
          type: 'reveal',
          question:
            'Previsão antes de editar: uma função `media(notas)` divide `sum(notas) / len(notas)`. Passa com `[8, 10]`. O que acontece quando entra uma lista vazia `[]` e como proteger?',
          answer:
            '`len([])` vale `0`, gerando `ZeroDivisionError` na execução! A correção verifica a borda antes de dividir: `if len(notas) == 0: return 0` (ou trata explicitamente), e adicionamos `assert media([]) == 0` para nunca regredir.',
        },
        {
          type: 'python',
          activityId: 'testando-com-assercoes:3',
          title: 'Corrija o bug de divisão por zero e o bug lógico do arredondamento',
          task: 'A função `taxa_entrega(valor_pedido, distancia_km)` deveria cobrar `0` se `valor_pedido >= 100` (frete grátis!), ou `5 + distancia_km * 2` caso contrário. Hoje há dois bugs (borda `<` em vez de `<=` / erro na fórmula de `valor_pedido >= 100` + `media_itens([])` quebrando com lista vazia). Corrija ambas as funções até todos os `assert` passarem.',
          code: `def media_valores(lista):
    # Bug 1: explode com ZeroDivisionError se lista == []
    return sum(lista) / len(lista)

def taxa_entrega(valor_pedido, distancia_km):
    # Bug 2: pedido exato de 100 nao ganha frete gratis e distancia esta multiplicada errado
    if valor_pedido > 100:
        return 0
    return 5 + distancia_km

# Verificações automatizadas (não remova os asserts!):
assert media_valores([10, 20]) == 15
assert media_valores([]) == 0
assert taxa_entrega(100, 4) == 0
assert taxa_entrega(50, 4) == 13
print("Todos os testes passaram!")
`,
          solution: `def media_valores(lista):
    if len(lista) == 0:
        return 0
    return sum(lista) / len(lista)

def taxa_entrega(valor_pedido, distancia_km):
    if valor_pedido >= 100:
        return 0
    return 5 + distancia_km * 2

assert media_valores([10, 20]) == 15
assert media_valores([]) == 0
assert taxa_entrega(100, 4) == 0
assert taxa_entrega(50, 4) == 13
print("Todos os testes passaram!")
`,
          checks: [
            {
              label: '`media_valores([])` trata a borda retornando `0` e calcula médias normais',
              test: 'media_valores([]) == 0 and media_valores([10, 20]) == 15 and media_valores([4, 6, 8]) == 6',
            },
            {
              label:
                '`taxa_entrega` libera frete grátis em `>= 100` e calcula `5 + km * 2` abaixo de 100',
              test: 'taxa_entrega(100, 3) == 0 and taxa_entrega(150, 5) == 0 and taxa_entrega(50, 4) == 13 and taxa_entrega(80, 2) == 9',
            },
            {
              label: 'A execução termina sem exceções imprimindo `Todos os testes passaram!`',
              test: '__saida__.strip() == "Todos os testes passaram!"',
            },
          ],
        },
        {
          type: 'quiz',
          activityId: 'testando-com-assercoes:4',
          question:
            'Qual conjunto de testes dá mais confiança em uma regra de desconto com limite a partir de R$ 100?',
          options: [
            {
              text: 'Um caso abaixo (`99`), a borda exata (`100`), um caso acima (`150`) e lista vazia / `0`',
              correct: true,
              feedback:
                'Perfeito! Testar a borda exata (`99` vs `100`) e o caso vazio pega exatamente os erros mais comuns (`>` vs `>=` e divisão por zero).',
            },
            {
              text: 'Três valores altos muito parecidos (`200`, `250`, `300`)',
              feedback:
                'Testar só valores altos repete o mesmo caminho e deixa sem checar a fronteira do `100` e os casos vazios.',
            },
            {
              text: 'Rodar o programa manualmente uma vez e apagar os dados de entrada depois',
              feedback:
                'Sem asserções salvas, qualquer edição futura pode reintroduzir um erro antigo sem ninguém perceber.',
            },
          ],
        },
      ],
    },
  ],
  recap: [
    'Separe defeitos em sintaxe/compilação (antes de rodar), execução/runtime (com *stack trace*) e lógica (`exit code 0` com resposta errada).',
    'Em qualquer *stack trace*, encontre o último/primeiro frame do **seu código**, leia arquivo + linha + mensagem do erro.',
    'Depure mudando uma variável/hipótese por vez em vez de editar tudo aleatoriamente.',
    'Transforme casos normais, bordas (`0`, igual ao limite) e listas vazias em `assert`s repetíveis.',
  ],
  cards: [
    {
      id: 'tres-familias-erro',
      front: 'Qual a diferença entre erro de sintaxe, erro em execução e erro de lógica?',
      back: 'Sintaxe barra o código antes de rodar; execução quebra durante a execução com uma entrada específica; lógica não dá crash mas retorna valor incorreto.',
    },
    {
      id: 'como-ler-traceback',
      front: 'Por onde olhar primeiro em um *traceback* / *stack trace* grande?',
      back: 'Identifique o tipo e a mensagem do erro e localize a linha que cita o **seu** arquivo e função, antes das bibliotecas externas.',
    },
    {
      id: 'testes-de-borda',
      front:
        'Por que além do caso normal vale testar sempre `0`, vazio `[]` e exatamente o limite (`== 100`)?',
      back: 'Porque erros de `>` vs `>=` e divisões/acessos em coleções vazias acontecem justamente nessas fronteiras.',
    },
    {
      id: 'papel-assert',
      front: 'Para que serve deixar asserções (`assert`) escritas para uma função?',
      back: 'Para verificar automaticamente se futuras alterações mantêm todos os casos esperados funcionando sem precisar testar manualmente toda vez.',
    },
  ],
  mission: {
    title: 'Pratique diagnóstico com 1 mudança por vez',
    text: 'Pegue um exercício pequeno com erro proposital e siga o método científico até corrigir e travar com teste.',
    steps: [
      'Provogue intencionalmente um erro de execução (ex.: passar lista vazia `[]` ou texto `"abc"` para uma conta) e leia arquivo, linha e nome do erro no *traceback*',
      'Corrija somente a condição de entrada com uma linha e adicione um `assert` garantindo o comportamento para nunca regredir',
    ],
  },
  sources: [
    {
      title: 'Python Docs: Erros e exceções',
      url: 'https://docs.python.org/pt-br/3/tutorial/errors.html',
    },
    {
      title: 'MDN: O que deu errado? Resolvendo problemas em JavaScript',
      url: 'https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Core/Scripting/What_went_wrong',
    },
  ],
};
