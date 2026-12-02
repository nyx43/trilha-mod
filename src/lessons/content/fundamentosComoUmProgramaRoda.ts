import { LessonContent } from '../types';

export const content: LessonContent = {
  hook: 'Muita gente trava nos primeiros exercícios tentando decorar palavras de código sem saber **como o computador lê um arquivo**. Um programa não é lido de relance como uma foto: ele segue uma sequência exata da primeira à última instrução, e algumas linguagens checam tudo antes de rodar enquanto outras executam linha por linha.',
  sections: [
    {
      id: 'entrada-processamento-saida',
      title: 'Entrada, processamento e saída: o ciclo universal',
      blocks: [
        {
          type: 'analogy',
          title: 'Uma cozinha seguindo uma receita passo a passo',
          text: 'Toda receita tem ingredientes (**entrada**), passos na ordem certa (**processamento**: misturar, aquecer, medir) e um prato pronto (**saída**). Software funciona igual: recebe dados (de quem digitou, de um arquivo ou da internet), calcula ou decide algo e devolve uma resposta na tela, num arquivo ou no banco.',
        },
        {
          type: 'text',
          text: 'Ao ler código-fonte, leia sempre **de cima para baixo, uma linha por vez** — a menos que uma instrução mande desviar ou repetir. Linhas que começam com `#` (em Python e Bash) ou `//` (em JavaScript, TypeScript e Rust) são **comentários**: recados para humanos que o computador pula completamente ao rodar.',
        },
        {
          type: 'anatomy',
          caption: 'Três linhas mínimas mostrando entrada, comentário e saída (em Python)',
          language: 'python',
          parts: [
            {
              text: '# Etapa 1: definir o dado de entrada\n',
              label: 'Comentário (`#`)',
              note: 'O `#` avisa ao interpretador para ignorar o resto da linha. Serve para documentar o *porquê*, não para dar ordens.',
            },
            {
              text: 'preco = 25\n',
              label: 'Entrada / atribuição',
              note: 'Guarda o valor numérico `25` com o nome `preco`. Ainda não imprime nada na tela.',
            },
            {
              text: 'print(preco + 5)',
              label: 'Processamento + saída',
              note: '`preco + 5` soma `30`; `print(...)` envia esse resultado para a saída padrão (`stdout`) onde você o vê.',
            },
          ],
        },
        {
          type: 'quiz',
          activityId: 'entrada-processamento-saida:3',
          question:
            'Em um programa com 3 linhas: linha 1 define `# print("olá")`, linha 2 define `total = 10`, linha 3 define `print(total)`. O que aparece na tela ao executar?',
          options: [
            {
              text: 'Apenas `10`',
              correct: true,
              feedback:
                'Certo! A linha 1 começa com `#` (comentário ignorado), a linha 2 apenas guarda o valor sem imprimir e a linha 3 exibe `10`.',
            },
            {
              text: '`olá` e depois `10`',
              feedback:
                'Como há um `#` na frente da linha 1, ela é apenas um comentário ignorado na execução.',
            },
            {
              text: '`total` escrito literalmente',
              feedback:
                'Sem aspas em volta de `total`, `print(total)` busca o valor guardado dentro de `total` (`10`).',
            },
          ],
        },
      ],
    },
    {
      id: 'interpretada-vs-compilada',
      title: 'Código-fonte, interpretador e compilador',
      blocks: [
        {
          type: 'text',
          text: 'Linguagens de programação se dividem em duas famílias principais na hora de transformar o seu texto em ações no processador — entender essa diferença explica por que JavaScript/Python avisam certos erros só rodando, enquanto Rust/C barram antes mesmo de o programa abrir:',
        },
        {
          type: 'flow',
          caption: 'Caminho até a execução: interpretada vs compilada',
          actors: ['Seu código-fonte', 'Verificador / Tradutor', 'Execução na máquina'],
          steps: [
            {
              from: 0,
              to: 1,
              label: 'Python / JS (interpretadas)',
              text: 'O runtime lê o arquivo linha a linha na hora. Se houver um erro na linha 20 que só roda num `if` raro, as linhas 1 a 19 rodam antes de o erro aparecer.',
              tone: 'ok',
            },
            {
              from: 0,
              to: 1,
              label: 'Rust / Go / Java (compiladas)',
              text: 'O compilador (`rustc`/`cargo`) analisa **todo o arquivo** e tipos antes de gerar o executável. Se algo não fecha em tipos ou posse, nada roda até corrigir.',
              tone: 'error',
            },
            {
              from: 1,
              to: 2,
              label: 'Programa pronto',
              text: 'Apenas códigos sem erro estrutural completam o ciclo até entregar saída.',
              tone: 'ok',
            },
          ],
        },
        {
          type: 'reveal',
          question:
            'Previsão antes de olhar o laboratório: se você escrever uma instrução com um cálculo sem `print(...)` (por exemplo, `10 + 5` numa linha solta em Python ou Rust), o computador calcula e mostra no terminal ou fica em silêncio?',
          answer:
            'Ele até calcula ou ignora o valor, mas **não imprime nada na tela** (diferente de um console interativo de navegador). Em programas em arquivo, para enxergar um resultado na saída padrão você precisa pedir explicitamente uma saída (`print(...)` em Python, `console.log(...)` em JS, `println!(...)` em Rust).',
        },
        {
          type: 'classify',
          activityId: 'interpretada-vs-compilada:3',
          prompt: 'Identifique qual ferramenta ou momento detecta o problema ou executa a etapa.',
          buckets: ['Antes de rodar (compilação)', 'Durante a execução (runtime)'],
          items: [
            {
              text: 'Compilador Rust recusando somar um número com um texto antes de gerar o binário',
              bucket: 0,
            },
            {
              text: 'Python dividindo por zero apenas quando o usuário digita `0` dentro de um `if`',
              bucket: 1,
            },
            {
              text: 'Cargo verificando a sintaxe inteira do arquivo `src/main.rs` com `cargo check`',
              bucket: 0,
            },
            {
              text: 'Script JavaScript falhando só depois de imprimir a primeira linha no console',
              bucket: 1,
            },
          ],
          explanation:
            'Linguagens compiladas checam o programa inteiro antes da execução; erros dependentes de um caminho ou valor de entrada ocorrem em runtime.',
        },
      ],
    },
    {
      id: 'lendo-e-rodando-passo-a-passo',
      title: 'Leia o fluxo, preveja a saída e rode',
      blocks: [
        {
          type: 'text',
          text: 'Uma técnica simples usada por quem programa há anos se chama **PRIMM**: antes de apertar *Executar*, **preveja** o que o código vai imprimir linha a linha; só depois rode e **compare** o que aconteceu de verdade. Veja este passo a passo em ação:',
        },
        {
          type: 'trace',
          caption: 'Acompanhando o computador linha por linha',
          code: `minutos = 15
minutos = minutos + 10
print(minutos)`,
          steps: [
            {
              line: 1,
              memory: [['minutos', '15']],
              note: 'Guarda o número inteiro 15 em `minutos` (nada foi impresso ainda).',
            },
            {
              line: 2,
              memory: [['minutos', '25']],
              note: 'Lê o valor antigo (`15`), soma `10` e atualiza `minutos` para `25`.',
            },
            {
              line: 3,
              output: '25',
              note: 'Envia o valor atual de `minutos` para a saída na tela (`stdout`).',
            },
          ],
        },
        {
          type: 'python',
          activityId: 'lendo-e-rodando-passo-a-passo:2',
          title: 'Da leitura ao primeiro cálculo com saída explícita',
          task: 'O código abaixo calcula `total = 12 + 8`, mas está comentado e sem comando de saída. Leia primeiro, remova o comentário errado se houver e escreva uma instrução `print(total)` na última linha para exibir `20`.',
          code: `# Entrada inicial: modifique ou complete abaixo
itens = 12
extras = 8
# O programa guarda a soma, mas falta imprimir no stdout:
total = itens + extras
`,
          solution: `itens = 12
extras = 8
total = itens + extras
print(total)
`,
          checks: [
            {
              label: 'A saída (`stdout`) imprime exatamente `20`',
              test: '__saida__.strip() == "20"',
            },
            {
              label: 'Usa o comando `print(total)` sem escrever `"20"` direto',
              test: '"total" in locals() and "print" in __codigo__ and "20" not in __codigo__',
            },
          ],
        },
        {
          type: 'order',
          activityId: 'lendo-e-rodando-passo-a-passo:3',
          prompt: 'Ordene o ciclo recomendado (método PRIMM) ao estudar um trecho de código novo.',
          items: [
            'Ler o código de cima para baixo identificando comentários, entradas e saídas',
            'Prever em voz alta ou por escrito qual será a saída antes de executar',
            'Executar o código e comparar o resultado real com a previsão feita',
            'Modificar um único valor ou linha para testar o efeito da mudança',
          ],
          explanation:
            'Prever antes de rodar força seu cérebro a simular a execução linha a linha; quando a previsão diverge da realidade, é exatamente ali que você aprende algo novo.',
        },
      ],
    },
  ],
  recap: [
    'Programas seguem a estrutura entrada → processamento → saída e são lidos linha por linha de cima para baixo.',
    'Comentários (`#` ou `//`) são ignorados na execução e servem apenas para explicar código para pessoas.',
    'Cálculos sem comando de saída (`print`, `console.log`, `println!`) não exibem nada no terminal ao rodar arquivos.',
    'Linguagens interpretadas verificam durante a execução; compiladas checam sintaxe e tipos no arquivo inteiro antes de gerar o binário.',
  ],
  cards: [
    {
      id: 'comentario-nao-executa',
      front: 'Qual o efeito de colocar `#` ou `//` no início de uma linha de código?',
      back: 'A linha vira um comentário: ela é completamente ignorada pelo interpretador ou compilador e não muda o comportamento do programa.',
    },
    {
      id: 'interpretador-vs-compilador',
      front:
        'Qual a diferença prática entre um interpretador (Python) e um compilador (Rust) ao detectar erros?',
      back: 'O compilador verifica sintaxe e tipos do programa inteiro antes de deixá-lo rodar; o interpretador executa em sequência até encontrar uma linha com falha em tempo de execução.',
    },
    {
      id: 'fluxo-programa',
      front:
        'Por que atualizar uma variável na linha 4 não muda um `print()` que já rodou na linha 2?',
      back: 'Porque instruções executam de cima para baixo em ordem: quando a linha 2 rodou, a linha 4 ainda não tinha acontecido.',
    },
    {
      id: 'metodo-prever-antes',
      front: 'Por que vale prever a saída de um exemplo antes de apertar Executar?',
      back: 'Prever evita copiar no piloto automático e revela na hora quando seu modelo mental não bate com o comportamento real da linguagem.',
    },
  ],
  mission: {
    title: 'Pratique leitura e previsão com Python ou navegador',
    text: 'Teste em 5 minutos a diferença entre guardar um cálculo e imprimi-lo na saída.',
    steps: [
      'Crie um arquivo `fluxo.py` (ou use o laboratório acima) com duas variáveis numéricas e um comentário explicando a regra',
      'Antes de rodar, escreva num papel ou nota qual será a saída exata esperada',
      'Rode no terminal (`python3 fluxo.py`) e verifique se a saída bateu 100% com sua previsão',
    ],
  },
  sources: [
    {
      title: 'Python Tutorial: Uma introdução informal ao Python',
      url: 'https://docs.python.org/pt-br/3/tutorial/introduction.html',
    },
    {
      title: 'MDN: O que é JavaScript? (interpretado e fluxo)',
      url: 'https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Core/Scripting/What_is_JavaScript',
    },
  ],
};
