import { LessonContent } from '../types';

export const content: LessonContent = {
  hook: 'Se um programa só seguisse linhas retas de cima para baixo, precisaria ser reescrito para cada cliente ou pedido diferente. Com **decisões** (`if`), **repetições** (`for` / `while`) e **funções** (blocos nomeados com entrada e retorno), você escreve uma regra uma vez só e aplica a mil casos sem copiar código.',
  sections: [
    {
      id: 'condicoes-e-decisoes',
      title: 'Decisões: comparações, `and`/`or` e blocos `if`/`else`',
      blocks: [
        {
          type: 'text',
          text: 'Uma decisão começa com uma **pergunta que só tem duas respostas** (`True`/`False` ou `true`/`false`): `idade >= 18`, `estoque > 0`, `status == "pago"`. Você pode combinar perguntas com **E** (`and` em Python, `&&` em JS/Rust), **OU** (`or` / `||`) e **NÃO** (`not` / `!`).',
        },
        {
          type: 'anatomy',
          caption: 'Anatomia de uma decisão em cadeia (`if` / `else`)',
          language: 'python',
          parts: [
            {
              text: 'if ',
              label: 'Palavra-chave condicional',
              note: 'Significa "se". Só entra no bloco abaixo se a expressão depois dela resultar em verdadeiro.',
            },
            {
              text: 'nota >= 7:\n',
              label: 'Condição booleana + `:`',
              note: 'Usa operador relacional (`>=`). Em Python, `:` inicia o bloco e os espaços à esquerda (indentação) dizem o que pertence ao `if`; em JS e Rust usam-se `{ ... }`.',
            },
            {
              text: '    situacao = "Aprovado"\n',
              label: 'Corpo do `if` (indentado)',
              note: 'Só executa quando `nota >= 7` for `True`.',
            },
            {
              text: 'else:\n    situacao = "Revisar"',
              label: 'Caminho alternativo (`else`)',
              note: 'Executa somente quando a condição do `if` foi `False`, garantindo caminhos mutuamente exclusivos.',
            },
          ],
        },
        {
          type: 'quiz',
          activityId: 'condicoes-e-decisoes:2',
          question:
            'Num sistema de matrícula: `if vagas > 0 and ativo: inscrever()`. Quando `vagas` é `0` e `ativo` é `True`, o aluno é inscrito?',
          options: [
            {
              text: 'Não, porque `and` exige que **ambas** as condições sejam verdadeiras (`False and True` dá `False`)',
              correct: true,
              feedback:
                'Isso mesmo! No operador `E` (`and` / `&&`), basta uma parte falsa para todo o teste dar falso.',
            },
            {
              text: 'Sim, porque pelo menos `ativo` é `True`',
              feedback: 'Esse comportamento é do operador `ou` (`or` / `||`), não do `and`.',
            },
            {
              text: 'O computador dá erro por misturar número e booleano',
              feedback:
                '`vagas > 0` vira um booleano (`False`) **antes** do `and` combinar com `ativo`.',
            },
          ],
        },
      ],
    },
    {
      id: 'repeticoes-seguras',
      title: 'Repetições: `for` para listas, `while` enquanto verdadeiro',
      blocks: [
        {
          type: 'text',
          text: 'Existem duas formas principais de repetir tarefas: `for` quando você quer percorrer **cada item de uma coleção** ou contar um intervalo conhecido (`for preco in precos:`), e `while` quando quer repetir **enquanto uma condição continuar verdadeira**.',
        },
        {
          type: 'callout',
          tone: 'warning',
          title: 'Cuidado com laço infinito no `while`',
          text: 'Se escrever `while faltam > 0:` e esquecer de diminuir `faltam` dentro do laço (`faltam = faltam - 1`), a condição continua `True` para sempre e o programa trava até você parar com `Ctrl + C`. Sempre confira **o que faz a condição virar falsa** dentro do laço.',
        },
        {
          type: 'trace',
          caption: 'Rastreando um laço `for` somando valores de uma lista',
          code: `soma = 0
for valor in [10, 20, 5]:
    soma = soma + valor
print(soma)`,
          steps: [
            {
              line: 1,
              memory: [['soma', '0']],
              note: 'Começa o acumulador em zero antes do laço.',
            },
            {
              line: 3,
              memory: [
                ['valor', '10'],
                ['soma', '10'],
              ],
              note: '1ª volta: `soma = 0 + 10`.',
            },
            {
              line: 3,
              memory: [
                ['valor', '20'],
                ['soma', '30'],
              ],
              note: '2ª volta: `soma = 10 + 20`.',
            },
            {
              line: 4,
              memory: [
                ['valor', '5'],
                ['soma', '35'],
              ],
              output: '35',
              note: 'Após a 3ª volta (`30 + 5`), o laço termina e `print(soma)` exibe `35`.',
            },
          ],
        },
        {
          type: 'classify',
          activityId: 'repeticoes-seguras:3',
          prompt:
            'Escolha entre usar `for` (percorrer coleção/quantidade conhecida) ou `while` (repetir até evento/condição mudar).',
          buckets: ['Melhor com for', 'Melhor com while'],
          items: [
            { text: 'Calcular a soma de todos os preços de um carrinho', bucket: 0 },
            { text: 'Enviar e-mail para cada aluno inscrito numa lista', bucket: 0 },
            { text: 'Pedir senha ao usuário enquanto ela não bater com a regra mínima', bucket: 1 },
            { text: 'Ler linhas de um sensor até receber o sinal de parada', bucket: 1 },
          ],
          explanation:
            '`for` percorre diretamente coleções ou contagens conhecidas; `while` repete enquanto uma condição de entrada ou evento permanecer verdadeira.',
        },
      ],
    },
    {
      id: 'funcoes-definir-chamar-retornar',
      title: 'Funções: definir não executa; chamar e retornar (`return` vs `print`)',
      blocks: [
        {
          type: 'analogy',
          title: 'Definir uma função é escrever a receita; chamar é cozinhar',
          text: 'Quando escreve `def dobrar(numero): ...` (ou `fn dobrar(...)` em Rust / `function dobrar(...)` em JS), você está **ensinando um verbo novo** ao programa. Nada roda ainda! O código lá dentro só executa quando você **chama** o verbo passando um argumento: `dobrar(7)`.',
        },
        {
          type: 'text',
          text: 'Distinga três conceitos que iniciantes confundem:\n- **Parâmetro:** o nome provisório nos parênteses da definição (`numero` em `def dobrar(numero):`).\n- **Argumento:** o valor concreto entregue na chamada (`7` em `dobrar(7)`).\n- **`return` vs `print`:** `print(...)` só desenha texto na tela para humanos lerem e devolve `None`. Já `return valor` entrega o resultado de volta para quem chamou poder guardar em uma variável ou fazer novas contas. Variáveis criadas dentro de uma função morrem quando ela termina (**escopo local**).',
        },
        {
          type: 'reveal',
          question:
            'Previsão antes de testar: uma função `soma_errada(a, b)` tem apenas `print(a + b)` e nenhum `return`. Se você fizer `resultado = soma_errada(2, 3)` e tentar `resultado * 10`, o que acontece?',
          answer:
            '`soma_errada(2, 3)` imprime `5` na tela, mas devolve `None` (vazio). Na linha seguinte, `None * 10` quebra com `TypeError`. Quando quiser usar o resultado em outra conta ou teste, use `return a + b`.',
        },
        {
          type: 'python',
          activityId: 'funcoes-definir-chamar-retornar:3',
          title: 'Função com parâmetro, decisão e retorno reutilizável',
          task: 'Complete a função `aplicar_desconto(preco, assinante)` para retornar `preco - 10` quando `assinante` for `True`, ou o próprio `preco` quando for `False`. Depois confira os testes no laboratório.',
          code: `def aplicar_desconto(preco, assinante):
    # TODO: retorne (preco - 10) se assinante for True, senão retorne preco
    return 0

final_vip = aplicar_desconto(50, True)
final_comum = aplicar_desconto(50, False)
print(final_vip, final_comum)
`,
          solution: `def aplicar_desconto(preco, assinante):
    if assinante:
        return preco - 10
    return preco

final_vip = aplicar_desconto(50, True)
final_comum = aplicar_desconto(50, False)
print(final_vip, final_comum)
`,
          checks: [
            {
              label: '`aplicar_desconto(50, True)` devolve `40` e `(50, False)` devolve `50`',
              test: 'aplicar_desconto(50, True) == 40 and aplicar_desconto(50, False) == 50',
            },
            {
              label: 'Funciona também com outro valor nunca visto nos exemplos (ex.: `100`)',
              test: 'aplicar_desconto(100, True) == 90 and aplicar_desconto(100, False) == 100',
            },
            {
              label: 'A saída imprime `40 50`',
              test: '__saida__.strip() == "40 50"',
            },
          ],
        },
        {
          type: 'order',
          activityId: 'funcoes-definir-chamar-retornar:4',
          prompt: 'Ordene o que o computador faz ao chamar `y = dobrar(4)`.',
          items: [
            'Encontra a definição `def dobrar(x):` que já foi lida antes',
            'Associa o argumento `4` ao parâmetro local `x`',
            'Executa o corpo da função até encontrar `return x * 2` (`8`)',
            'Descarta as variáveis locais da função e grava `8` na variável `y`',
          ],
          explanation:
            'Cada chamada cria um ambiente local temporário ligando os argumentos aos parâmetros e devolve o valor do `return` para quem chamou.',
        },
      ],
    },
  ],
  recap: [
    'Condições produzem verdadeiro/falso e guiam caminhos com `if`/`else`, combinadas por `and`/`&&`, `or`/`||` e `not`/`!`.',
    'Use `for` para percorrer coleções e intervalos conhecidos; use `while` apenas com mudança garantida que encerre a condição.',
    'Definir uma função ensina o passo a passo; chamar com `()` executa; `return` devolve um valor útil (enquanto `print` apenas exibe texto).',
    'Parâmetros e variáveis criados dentro da função pertencem ao escopo local dela e somem quando ela retorna.',
  ],
  cards: [
    {
      id: 'return-vs-print',
      front: 'Por que funções de cálculo devem usar `return` em vez de só `print()` / `println!`?',
      back: 'Porque `print` apenas exibe na tela e devolve vazio, enquanto `return` entrega o valor de volta ao programa para ser armazenado, combinado ou verificado em testes.',
    },
    {
      id: 'definicao-vs-chamada',
      front:
        'Por que escrever uma função no arquivo sem chamá-la em nenhum lugar não faz nada acontecer?',
      back: 'Porque definir (`def`/`fn`/`function`) apenas registra a instrução na memória; ela só roda quando outra parte do código faz uma chamada com `()`.',
    },
    {
      id: 'parametro-vs-argumento',
      front: 'Qual a diferença entre parâmetro e argumento em uma função?',
      back: 'Parâmetro é o nome na definição (`def somar(a, b):`); argumento é o valor real passado na hora de chamar (`somar(3, 5)`).',
    },
    {
      id: 'laco-infinito',
      front: 'O que causa um laço `while` infinito e como preveni-lo?',
      back: 'A condição continuar verdadeira para sempre porque nenhuma linha dentro do bloco altera os dados testados rumo à condição de parada.',
    },
  ],
  mission: {
    title: 'Crie uma função reutilizável testada com dois casos opostos',
    text: 'Escreva uma regra de negócio simples e confira que ela responde a entradas diferentes sem alterar variáveis globais.',
    steps: [
      'Crie uma função `frete_gratis(total)` que recebe um número e retorna um booleano (`True`/`true` se `total >= 100`, falso caso contrário)',
      'Chame a função com um valor abaixo de `100`, um valor igual a `100` (borda!) e imprima os retornos para confirmar',
    ],
  },
  sources: [
    {
      title: 'Python Tutorial: Ferramentas de controle de fluxo e funções',
      url: 'https://docs.python.org/pt-br/3/tutorial/controlflow.html',
    },
    {
      title: 'MDN: Blocos de construção em JavaScript (condicionais, laços e funções)',
      url: 'https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Core/Scripting/Conditionals',
    },
  ],
};
