import { LessonContent } from '../types';

export const content: LessonContent = {
  hook: 'Por que `"10" + "5"` vira `"105"` enquanto `10 + 5` vira `15`? E por que `=` em programação **não** significa "igual na matemática"? Entender valores, tipos, nomes de variáveis, operadores e delimitadores (`""`, `()`, `;`, `{}`) desbloqueia praticamente toda linguagem moderna sem decorar mágica.',
  sections: [
    {
      id: 'valores-literais-e-tipos',
      title: 'Valores literais e os 4 tipos que existem em toda linguagem',
      blocks: [
        {
          type: 'text',
          text: 'Quando você digita um dado diretamente no código — como `"Recife"`, `42`, `19.90` ou `True` — está escrevendo um **literal**. Todo literal nasce com um **tipo de dado**, que decide quais operações fazem sentido sobre ele.',
        },
        {
          type: 'table',
          caption: 'Os 4 tipos primitivos essenciais entre Python, JavaScript e Rust',
          head: ['Tipo lógico', 'Exemplo literal', 'Em Python / JS / Rust', 'Para que usar'],
          rows: [
            [
              'Texto',
              '`"Café"`, `"08:30"`',
              '`str` / `string` / `&str` · `String`',
              'Nomes, rótulos, mensagens, textos livres',
            ],
            [
              'Inteiro',
              '`15`, `-3`, `0`',
              '`int` / `number` / `i32` · `u32`',
              'Contagens, idades, minutos inteiros, índices',
            ],
            [
              'Decimal (ponto flutuante)',
              '`19.90`, `0.5`',
              '`float` / `number` / `f64`',
              'Preços aproximados, médias, porcentagens',
            ],
            [
              'Booleano (verdadeiro/falso)',
              '`True` / `false`',
              '`bool` / `boolean` / `bool`',
              'Estados binários: ativo, pago, logado',
            ],
          ],
        },
        {
          type: 'callout',
          tone: 'warning',
          title: 'Aspas transformam qualquer número em texto',
          text: '`15` (sem aspas) é número inteiro e aceita soma matemática (`15 + 5 = 20`). Já `"15"` (entre aspas) é uma sequência de caracteres: em Python ou JavaScript, `"15" + "5"` **junta os textos** formando `"155"` — e em Rust o compilador nem deixa usar `+` entre string literal e inteiro (`E0308`).',
        },
        {
          type: 'quiz',
          activityId: 'valores-literais-e-tipos:3',
          question:
            'Por que o sistema de um restaurante não deve guardar o preço `12.50` com aspas (`"12.50"`) para fazer cálculos?',
          options: [
            {
              text: 'Porque `"12.50"` é texto: somar dois textos junta letras em vez de somar dinheiro',
              correct: true,
              feedback:
                'Exato! `"12" + "3"` vira `"123"`, e dividir `"12.50"` por `2` falha com erro de tipo.',
            },
            {
              text: 'Porque aspas não aceitam ponto `.` dentro delas',
              feedback:
                'Aspas aceitam qualquer caractere (`"."`, letras, espaços), mas tratam tudo lá dentro como texto sem matemática.',
            },
            {
              text: 'Porque números decimais nunca podem ter mais de dois dígitos',
              feedback:
                'O problema não é a quantidade de casas, e sim o **tipo** texto vs numérico.',
            },
          ],
        },
      ],
    },
    {
      id: 'variaveis-atribuicao-delimitadores',
      title: 'Variáveis, o sinal `=` e os delimitadores',
      blocks: [
        {
          type: 'analogy',
          title: 'Variável é uma etiqueta colada em um valor na memória',
          text: 'Para não repetir `19.90` em dez contas diferentes e errar quando o preço mudar, criamos uma **variável**: `preco = 19.90`. Pense num rótulo (`preco`) apontando para um valor guardado na memória do computador.',
        },
        {
          type: 'text',
          text: 'Em quase toda linguagem imperativa (Python, JS, Rust, Java, C), um único sinal `=` significa **atribuição** ("guarde o valor da direita dentro do nome à esquerda") — nunca "é igual a". Para **perguntar** se dois lados são iguais, usamos dois ou três sinais (`==` em Python e Rust, `===` em JavaScript).',
        },
        {
          type: 'anatomy',
          caption: 'Reconhecendo nome, operador e delimitadores em código',
          language: 'rust',
          parts: [
            {
              text: 'let ',
              label: 'Palavra-chave de declaração',
              note: 'Em Rust e JS usa-se `let` (ou `const`) para apresentar uma variável nova; em Python basta escrever `titulo = ...`.',
            },
            {
              text: 'titulo',
              label: 'Identificador (nome)',
              note: 'Nome dado por você, sem acentos ou espaços (`_`). O computador usa esse nome para buscar o valor depois.',
            },
            {
              text: ' = ',
              label: 'Operador de atribuição',
              note: 'Lê-se "recebe": avalia o lado direito e armazena sob o nome da esquerda.',
            },
            {
              text: '"Base"',
              label: 'Delimitadores de texto (`"..."`)',
              note: 'Aspas abrem e fecham o texto literal. Esquecer a aspa final gera erro de sintaxe até o fim do arquivo.',
            },
            {
              text: ';',
              label: 'Separador de instrução (`;`)',
              note: 'Rust e C usam `;` para marcar o fim da instrução; Python usa quebra de linha; JS recomenda `;` no fim de linhas.',
            },
          ],
        },
        {
          type: 'classify',
          activityId: 'variaveis-atribuicao-delimitadores:3',
          prompt:
            'Separe **atribuição** (guardar valor) de **comparação** (perguntar se é igual) e **delimitadores**.',
          buckets: [
            'Guarda valor (atribuição)',
            'Pergunta se é igual (comparação)',
            'Abre/fecha algo (delimitador)',
          ],
          items: [
            { text: 'total = 50', bucket: 0 },
            { text: 'total == 50', bucket: 1 },
            { text: '"Texto entre aspas"', bucket: 2 },
            { text: 'idade === 18', bucket: 1 },
            { text: '(2 + 3) * 4', bucket: 2 },
          ],
          explanation:
            '`=` único guarda valor; `==` e `===` testam igualdade; `""` e `()` delimitam literais de texto ou agrupamentos.',
        },
      ],
    },
    {
      id: 'rastrear-e-corrigir-tipos',
      title: 'Rastreie mudanças de valor e corrija tipos misturados',
      blocks: [
        {
          type: 'trace',
          caption: 'Acompanhando variáveis na memória linha a linha',
          code: `pontos = 10
bonus = 5
pontos = pontos + bonus`,
          steps: [
            {
              line: 1,
              memory: [['pontos', '10 (int)']],
              note: 'Cria `pontos` valendo o inteiro `10`.',
            },
            {
              line: 2,
              memory: [
                ['pontos', '10 (int)'],
                ['bonus', '5 (int)'],
              ],
              note: 'Cria `bonus` valendo `5`.',
            },
            {
              line: 3,
              memory: [
                ['pontos', '15 (int)'],
                ['bonus', '5 (int)'],
              ],
              note: 'Primeiro calcula `10 + 5 = 15`, depois reatribui `pontos` para `15`. `bonus` continua `5`.',
            },
          ],
        },
        {
          type: 'python',
          activityId: 'rastrear-e-corrigir-tipos:1',
          title: 'Corrigindo tipos trocados entre texto e inteiro',
          task: 'O código abaixo tentou somar dois valores usando aspas ao redor do `15`, gerando `"155"` (ou erro) em vez de `20`. Corrija `quantidade` e `extra` para inteiros (sem aspas) e imprima `total` como número (`20`).',
          code: `# As aspas transformaram os números em texto!
quantidade = "15"
extra = "5"
total = quantidade + extra
print(total)
`,
          solution: `quantidade = 15
extra = 5
total = quantidade + extra
print(total)
`,
          checks: [
            {
              label: '`quantidade` e `extra` são do tipo `int` (sem aspas)',
              test: 'isinstance(quantidade, int) and isinstance(extra, int)',
            },
            {
              label: '`total` vale exatamente o número `20` e aparece na saída',
              test: 'total == 20 and __saida__.strip() == "20"',
            },
          ],
        },
        {
          type: 'fill',
          activityId: 'rastrear-e-corrigir-tipos:2',
          prompt:
            'Complete uma expressão que **guarda** `true` em `ativo` (em JS/Rust) e outra que **compara** em Python se `vagas` é zero.',
          language: 'text',
          template: `Atribuir booleano: ativo [[=]] true
Comparar se vagas é zero: vagas [[==]] 0`,
          explanation:
            '`=` único realiza atribuição; `==` compara igualdade e resulta em `True` ou `False`.',
        },
      ],
    },
  ],
  recap: [
    'Literais carregam um tipo (`str`/texto, `int`/inteiro, `float`/decimal, `bool`/booleano); o tipo define quais operações funcionam.',
    'Aspas (`"..."`) sempre produzem texto — mesmo quando há apenas dígitos dentro.',
    '`=` significa atribuição (guardar um valor em uma variável); `==` ou `===` compara igualdade.',
    'Delimitadores como `""`, `()`, `{}` e `;` abrem/fecham valores, argumentos, blocos e instruções.',
  ],
  cards: [
    {
      id: 'atribuicao-vs-igualdade',
      front: 'Qual a diferença entre `x = 10` e `x == 10` na programação?',
      back: '`x = 10` guarda o valor `10` na variável `x` (atribuição); `x == 10` verifica se `x` vale `10` e devolve verdadeiro ou falso (comparação).',
    },
    {
      id: 'tipo-texto-vs-numero',
      front: 'Por que `"15" + "5"` pode virar `"155"` em vez de `20`?',
      back: 'Porque valores entre aspas são textos (strings): `+` concatena letras em Python/JS em vez de somar numericamente.',
    },
    {
      id: 'quatro-tipos-primitivos',
      front: 'Quais são os 4 tipos primitivos mais comuns presentes em quase todas as linguagens?',
      back: 'Texto (`str`/`string`), número inteiro (`int`/`i32`), número decimal (`float`/`f64`) e booleano (`bool`/`boolean`).',
    },
    {
      id: 'papel-delimitadores',
      front: 'O que acontece quando falta fechar uma aspa `"` ou um parêntese `)` no código?',
      back: 'O compilador ou interpretador não encontra onde termina aquele texto ou chamada e recusa o arquivo inteiro com erro de sintaxe.',
    },
  ],
  mission: {
    title: 'Identifique tipos e delimitadores antes de codar em qualquer linguagem',
    text: 'Escolha uma linguagem que você vai estudar (Python, JavaScript ou Rust) e faça o exercício mental abaixo.',
    steps: [
      'Escreva 4 linhas declarando um texto, um inteiro, um decimal e um booleano',
      'Antes de rodar, anote o que espera ao tentar somar o texto com o inteiro e confira se a linguagem recusa (Rust) ou converte/junta (JS/Python)',
    ],
  },
  sources: [
    {
      title: 'Python Docs: Tipos embutidos básicos',
      url: 'https://docs.python.org/pt-br/3/library/stdtypes.html',
    },
    {
      title: 'MDN: Estruturas e tipos de dados em JavaScript',
      url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Data_structures',
    },
  ],
};
