import type { LessonContent } from '../types';

export const content: LessonContent = {
  revision: 2,
  hook: 'O catálogo guarda durações inteiras, mas pode mostrar quanto de uma sessão cada aula ocupa. Antes de escrever variáveis numéricas ou frações em Rust, você vai entender por que `let` trava mutações por padrão (`E0384`), o que `const`, `+=` e `f64::from` significam e por que dividir inteiros descarta casas decimais.',
  sections: [
    {
      id: 'variaveis-e-constantes',
      title: 'Dê nome ao que muda e ao que fica fixo',
      blocks: [
        {
          type: 'text',
          text: 'Em Rust, uma variável declarada com `let x = 10;` nasce **imutável** por padrão (sem permissão de escrita `W`). Tentar reatribuir (`x = 20;`) dispara o erro real `error[E0384]: cannot assign twice to immutable variable `x``. Para liberar alteração mantendo o mesmo tipo, adicione `mut` (`let mut`). Já `const LIMITE: u32 = 20;` exige tipo explícito, nome em MAIÚSCULAS e valor conhecido na compilação — nunca muda. O operador `+=` soma direto na variável mutável (`total += 8;` equivale a `total = total + 8;`), e `<=` compara se é menor ou igual, gerando `bool`.',
        },
        {
          type: 'reveal',
          question:
            'Previsão PRIMM antes de compilar: se esquecermos `mut` em `let total = 7; total += 8;`, o programa roda somando `15` ou barra antes mesmo de executar?',
          answer:
            'O `cargo check` barra na compilação com `error[E0384]`: como não houve `mut`, `total` não recebeu permissão de escrita. Só aceita `total += 8;` quando declaramos `let mut total = 7;`.',
        },
        {
          type: 'anatomy',
          caption: 'Anatomia de `const`, `let mut`, `+=` e comparação booleana `<=`',
          language: 'rust',
          parts: [
            {
              text: 'const LIMITE: u32 = 20;\n\n',
              label: 'Constante global (`const`)',
              note: 'Exige tipo explícito (`: u32`) e valor constante em tempo de compilação.',
            },
            {
              text: 'fn main() {\n    let mut total = 7;\n    ',
              label: 'Variável mutável (`let mut`)',
              note: '`mut` libera reatribuição mantendo o mesmo tipo inteiro.',
            },
            {
              text: 'total += 8;\n    ',
              label: 'Atribuição composta (`+=`)',
              note: 'Lê `7`, soma `8` e grava `15` de volta em `total`.',
            },
            {
              text: 'let cabe: bool = total <= LIMITE;\n    ',
              label: 'Comparação para `bool`',
              note: '`total <= LIMITE` resulta em `true` ou `false`; `: bool` anota esse tipo explicitamente.',
            },
            {
              text: 'println!("Total: {total} min. Cabe: {cabe}.");\n}',
              label: 'Saída formatada',
              note: 'Insere o inteiro `15` e o booleano `true` na frase.',
            },
          ],
        },
        {
          type: 'code',
          language: 'rust',
          caption: 'Some duas durações com mutabilidade explícita e compare com a constante',
          code: `const LIMITE: u32 = 20;

fn main() {
    let mut total = 7;
    total += 8;
    let cabe: bool = total <= LIMITE;
    println!("Total: {total} min. Cabe: {cabe}.");
}`,
          output: 'Total: 15 min. Cabe: true.',
        },
        {
          type: 'fill',
          activityId: 'alterar-o-total',
          language: 'rust',
          prompt: 'Complete a declaração para permitir que total seja atualizado.',
          template: 'let [[mut]] total = 7;\ntotal += 8;',
          explanation:
            '`mut` autoriza atribuir um novo valor à mesma variável sem provocar `E0384`.',
        },
      ],
    },
    {
      id: 'tipos-de-valores',
      title: 'Escolha tipos que representem a informação',
      blocks: [
        {
          type: 'text',
          text: 'Use `u32` para minutos inteiros a partir de zero, `i32` para ajustes que também podem ser negativos, `f64` para proporções aproximadas e `bool` para decisões. `char` representa um valor escalar Unicode e usa aspas simples. Um literal como `"Rust"` usa aspas duplas e tem tipo `&str`. O compilador pode inferir os tipos a partir do uso.',
        },
        {
          type: 'classify',
          activityId: 'tipos-no-catalogo',
          prompt: 'Associe cada valor ao tipo que representa a necessidade indicada.',
          buckets: ['`u32`', '`i32`', '`f64`', '`bool`', '`char`'],
          items: [
            { text: 'Duração inteira de 15 minutos', bucket: 0 },
            { text: 'Ajuste de menos 3 minutos', bucket: 1 },
            { text: 'Proporção aproximada de 0,75', bucket: 2 },
            { text: 'A aula cabe no tempo?', bucket: 3 },
            { text: "Um único símbolo como `'✓'`", bucket: 4 },
          ],
          explanation:
            'O tipo precisa comportar todo o conjunto de valores que a regra aceita, incluindo números negativos ou casas decimais quando fizerem parte dela.',
        },
        {
          type: 'quiz',
          activityId: 'inferencia-de-tipo',
          question: 'Que tipo o Rust infere para `cabe` em `let cabe = 15 <= 20;`?',
          options: [
            {
              text: '`bool`',
              correct: true,
              feedback: 'O resultado da comparação é verdadeiro ou falso.',
            },
            {
              text: '`u32`',
              feedback: 'Os operandos são inteiros. A expressão inteira produz um valor booleano.',
            },
          ],
        },
      ],
    },
    {
      id: 'converter-para-calcular',
      title: 'Converta antes de fazer a divisão',
      blocks: [
        {
          type: 'text',
          text: 'Em Rust, dividir dois inteiros (`15 / 20`) descarta tudo depois da vírgula (trunca para `0`) — e não converte automaticamente para decimal como faz o JavaScript! Para calcular uma proporção real sem perder precisão silenciosamente, converta explicitamente cada inteiro com `f64::from(valor)` antes de usar `/`. O operador `::` acessa a função `from` associada ao tipo `f64`. Depois, na macro `println!`, `{proporcao:.2}` significa: "formate `proporcao` com exatas **2 casas decimais**".',
        },
        {
          type: 'reveal',
          question:
            'Previsão PRIMM antes de compilar: quanto vale `15 / 20` entre dois `u32` e quanto vale `f64::from(15) / f64::from(20)`?',
          answer:
            '`15 / 20` entre inteiros dá `0` (o resto `0.75` é descartado). Já convertendo ambos os lados para `f64` antes da divisão, o resultado é `0.75`.',
        },
        {
          type: 'code',
          language: 'rust',
          caption: 'Compare a divisão inteira com a divisão em f64 formatada com :.2',
          code: `fn main() {
    let minutos: u32 = 15;
    let limite: u32 = 20;
    let inteiro = minutos / limite;
    let proporcao = f64::from(minutos) / f64::from(limite);
    println!("{inteiro}");
    println!("{proporcao:.2}");
}`,
          output: '0\n0.75',
        },
        {
          type: 'order',
          activityId: 'ordem-da-proporcao',
          prompt: 'Ordene o cálculo de uma proporção com duas casas decimais.',
          items: [
            'Ler a duração e o limite em minutos',
            'Converter os dois inteiros em f64',
            'Dividir e formatar o resultado',
          ],
          explanation:
            'A conversão acontece antes da operação para que a parte fracionária chegue à impressão.',
        },
      ],
    },
  ],
  recap: [
    'Declaro valores imutáveis, mutáveis e constantes.',
    'Escolho o tipo a partir dos valores possíveis.',
    'Converto os operandos antes de uma divisão fracionária.',
  ],
  cards: [
    {
      id: 'mut',
      front: 'O que mut permite?',
      back: 'Atualizar o valor associado à variável, mantendo seu tipo.',
    },
    {
      id: 'u32',
      front: 'Que valores cabem em u32?',
      back: 'Inteiros sem sinal de zero a 4.294.967.295.',
    },
    {
      id: 'tipos',
      front: 'Que tipo uma comparação produz?',
      back: 'bool, que pode ser true ou false.',
    },
    {
      id: 'divisao',
      front: 'Quanto vale 15 / 20 entre inteiros?',
      back: 'Zero. A divisão inteira descarta a parte fracionária.',
    },
  ],
  mission: {
    title: 'Mostre quanto da sessão foi usado',
    text: 'Use o projeto das aulas e escolha duas durações para somar.',
    steps: [
      'Calcule o total e mostre se cabe no limite de 20 minutos.',
      'Mostre a proporção de tempo usado e confira com as entradas 15, 20 e 25.',
    ],
  },
  sources: [
    {
      title: 'Rust Book — variáveis e tipos',
      url: 'https://doc.rust-lang.org/book/ch03-02-data-types.html',
    },
  ],
};
