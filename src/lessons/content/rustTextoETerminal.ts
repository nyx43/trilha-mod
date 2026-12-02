import type { LessonContent } from '../types';

export const content: LessonContent = {
  revision: 2,
  hook: 'O primeiro programa tinha o título fixo no código. Agora vamos ler do terminal. Antes de usar `std::io` e `read_line`, você vai entender cada peça nova — módulos com `::`, criação de `String::new()`, uma prévia guiada de `&mut entrada` e `.expect(...)`, e por que acentos mudam `len()` vs `chars().count()`.',
  sections: [
    {
      id: 'texto-proprio-e-emprestado',
      title: 'String própria vs fatia &str e .push_str()',
      blocks: [
        {
          type: 'text',
          text: 'Em Rust há dois tipos de texto que funcionam juntos:\n- `&str` (pronuncia-se *string slice*): aponta para texto já pronto em UTF-8 sem ser dono nem poder crescer — literais como `"Rust"` têm tipo `&str`.\n- `String`: guarda texto **próprio** na memória dinâmica (*heap*) e pode crescer durante a execução.\nPara criar uma `String` mutável a partir de um literal usa-se `String::from("Rust")` (ou `String::new()` para começar vazia). O operador `.push_str(" ...")` anexa uma fatia `&str` ao final da `String` (desde que a variável tenha `mut`).',
        },
        {
          type: 'code',
          language: 'rust',
          caption: 'Monte uma linha mutável anexando uma fatia a uma String',
          code: `fn main() {
    let mut titulo = String::from("Rust");
    titulo.push_str(" no terminal");
    println!("{titulo}");
}`,
          output: 'Rust no terminal',
        },
        {
          type: 'fill',
          activityId: 'acrescentar-texto',
          language: 'rust',
          prompt: 'Complete o método que acrescenta uma fatia à String.',
          template: 'titulo.[[push_str]](" no terminal");',
          explanation: '`push_str` anexa os bytes UTF-8 da fatia ao final da String.',
        },
      ],
    },
    {
      id: 'receber-titulo',
      title: 'Módulos (use ::), &mut entrada e validação de linha',
      blocks: [
        {
          type: 'text',
          text: 'Veja cada peça nova antes do código completo:\n- **`use std::io;`**: traz o módulo de entrada/saída (`io`) da biblioteca padrão (`std`) para o arquivo; `::` separa pastas/módulos e funções associadas (como `io::stdin()` ou `String::new()`).\n- **`&mut entrada`**: `read_line` precisa escrever o que o usuário digitou dentro do seu buffer `entrada`! Nas próximas duas aulas (Ownership e Referências) veremos em detalhes, mas guarde a ideia: `&mut` significa "empreste `entrada` com permissão de alteração temporária" (por isso exige `let mut entrada = String::new();`).\n- **`.expect("mensagem")`**: `read_line` devolve um `Result` indicando se ler do teclado deu certo ou falhou. Usar `.expect(...)` agora é um atalho didático provisório que encerra o programa com essa mensagem caso falhe — na aula de `Result` você aprenderá a tratar falhas sem derrubar o app.\n- **`.trim()` e `.is_empty()`**: Enter inclui `\\n` no final; `.trim()` remove espaços e quebras das bordas sem alterar `entrada` (devolve uma `&str`), e `.is_empty()` retorna `true` se não sobrou texto útil.',
        },
        {
          type: 'anatomy',
          caption: 'Anatomia da leitura segura no terminal até a validação',
          language: 'rust',
          parts: [
            {
              text: 'use std::io;\n\n',
              label: 'Importação de módulo (`::`)',
              note: 'Permite escrever `io::stdin()` em vez de `std::io::stdin()` completo.',
            },
            {
              text: 'let mut entrada = String::new();\n',
              label: 'Buffer vazio mutável',
              note: '`String::new()` cria uma `String` vazia pronta para receber texto.',
            },
            {
              text: 'io::stdin().read_line(&mut entrada).expect("falha ao ler o título");\n',
              label: 'Leitura com empréstimo `&mut` e `.expect`',
              note: '`stdin()` pega a entrada padrão; `read_line(&mut entrada)` preenche o buffer; `.expect(...)` extrai o resultado provisoriamente.',
            },
            {
              text: 'let titulo = entrada.trim();\n',
              label: 'Limpeza das bordas (`trim`)',
              note: 'Remove `\\n` e espaços extras criando uma fatia `&str` limpa.',
            },
            {
              text: 'if titulo.is_empty() { ... }',
              label: 'Checagem de vazio',
              note: 'Evita registrar um título que tinha apenas Enter ou espaços em branco.',
            },
          ],
        },
        {
          type: 'code',
          language: 'rust',
          caption: 'Rode com cargo run e teste digitar texto, espaços e Enter vazio',
          code: `use std::io;

fn main() {
    println!("Qual aula você quer estudar?");
    let mut entrada = String::new();
    io::stdin().read_line(&mut entrada).expect("falha ao ler o título");
    let titulo = entrada.trim();
    if titulo.is_empty() {
        println!("Digite um título.");
    } else {
        println!("Título registrado: {titulo}");
    }
}`,
        },
        {
          type: 'order',
          activityId: 'entrada-ate-saida',
          prompt: 'Ordene o fluxo que transforma a entrada em mensagem para o aluno.',
          items: [
            'Ler uma linha no buffer',
            'Remover os espaços das bordas com trim',
            'Verificar se sobrou um título',
            'Mostrar uma mensagem para o caso observado',
          ],
          explanation:
            'A validação usa o texto normalizado. Assim, uma linha com espaços e Enter recebe a mensagem de título vazio.',
        },
        {
          type: 'quiz',
          activityId: 'linha-de-espacos',
          question: 'Qual mensagem final aparece se a pessoa digitar três espaços e apertar Enter?',
          options: [
            {
              text: 'Digite um título.',
              correct: true,
              feedback:
                '`trim` remove os espaços e a quebra de linha das bordas. A fatia fica vazia.',
            },
            {
              text: 'Título registrado:',
              feedback:
                'O código chega a essa mensagem quando a fatia tem conteúdo depois do trim.',
            },
          ],
        },
      ],
    },
    {
      id: 'acentos-e-tamanho',
      title: 'Diferencie bytes de caracteres na hora de contar',
      blocks: [
        {
          type: 'text',
          text: '`len` conta bytes. `chars().count()` conta valores escalares Unicode. Um `é` pré-composto ocupa dois bytes em UTF-8 e conta como um valor escalar. Para limites que medem o que a pessoa enxerga como um caractere, considere que acentos combinados e alguns emojis podem reunir vários valores escalares.',
        },
        {
          type: 'code',
          language: 'rust',
          caption: 'O título tem quatro valores escalares e cinco bytes',
          code: `fn main() {
    let titulo = "Café";
    println!("Bytes: {}", titulo.len());
    println!("Valores escalares: {}", titulo.chars().count());
}`,
          output: 'Bytes: 5\nValores escalares: 4',
        },
        {
          type: 'quiz',
          activityId: 'medida-em-bytes',
          question: 'Qual medição serve para conferir o tamanho em bytes de um texto UTF-8?',
          options: [
            {
              text: '`texto.len()`',
              correct: true,
              feedback: '`len` devolve o número de bytes na string.',
            },
            {
              text: '`texto.chars().count()`',
              feedback: 'Esta expressão conta valores escalares. Alguns ocupam vários bytes.',
            },
          ],
        },
      ],
    },
  ],
  recap: [
    'Crio texto em String e leio uma linha em um buffer mutável.',
    'Valido a entrada usando trim e is_empty.',
    'Escolho a contagem de acordo com a unidade do requisito.',
  ],
  cards: [
    {
      id: 'string',
      front: 'Para que serve String?',
      back: 'Guardar texto UTF-8 próprio, com tamanho que pode aumentar.',
    },
    {
      id: 'ler',
      front: 'O que read_line escreve no buffer?',
      back: 'A próxima linha disponível, incluindo a quebra de linha quando presente.',
    },
    {
      id: 'trim',
      front: 'O que trim remove?',
      back: 'Espaços em branco das bordas. Ele devolve uma fatia do original.',
    },
    { id: 'tamanho', front: 'Que unidade len devolve para uma string?', back: 'Número de bytes.' },
  ],
  mission: {
    title: 'Aceite títulos com acentos e valide entradas vazias',
    text: 'Use o terminal para conferir o comportamento com dados digitados.',
    steps: [
      'Digite `  Café  ` e confira que a mensagem usa `Café`.',
      'Repita com uma linha vazia e outra só com espaços. Registre o resultado dos três casos.',
    ],
  },
  sources: [
    {
      title: 'Rust Book — texto em UTF-8',
      url: 'https://doc.rust-lang.org/book/ch08-02-strings.html',
    },
    {
      title: 'Biblioteca padrão — Stdin',
      url: 'https://doc.rust-lang.org/std/io/struct.Stdin.html',
    },
  ],
};
