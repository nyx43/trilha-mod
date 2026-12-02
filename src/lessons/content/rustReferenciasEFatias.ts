import type { LessonContent } from '../types';

export const content: LessonContent = {
  revision: 2,
  hook: 'Clonar toda `String` só para ler um título desperdiça memória. Em Rust você pode **emprestar** um valor sem passar a posse (`&` e `&mut`), enquanto o compilador garante pelas permissões R / W / O que ninguém modifica um dado no exato instante em que outro trecho ainda está lendo.',
  sections: [
    {
      id: 'emprestimo-para-leitura',
      title: 'Empréstimo de leitura (`&`): empresta R, conserva O',
      blocks: [
        {
          type: 'analogy',
          title: 'Compartilhar a tela em vez de fotocopiar o caderno',
          text: 'Passar `&titulo` é como mostrar o livro aberto sobre a mesa: várias pessoas podem **ler (R)** ao mesmo tempo, mas ninguém pode rasgar nem jogar o livro fora porque você (chamador) continua com a **posse (O)**. Enquanto houver leitor lendo o empréstimo, o dono abre mão temporariamente da escrita (**W**) e da posse de mover (**O**).',
        },
        {
          type: 'text',
          text: 'Na assinatura `fn mostrar(titulo: &str)`: `&str` significa uma **referência compartilhada (somente leitura) para uma fatia de texto**. Tanto `&titulo` (de uma `String` via conversão automática) quanto literais `"Introdução"` funcionam ali sem clonar nada no heap.',
        },
        {
          type: 'trace',
          caption: 'Permissões ao criar e encerrar um empréstimo compartilhado (`&`)',
          code: `fn mostrar(t: &str) {
    println!("Prévia: {t}");
}

fn main() {
    let mut titulo = String::from("Catálogo");
    let leitura = &titulo;
    mostrar(leitura);
    titulo.push_str(" v2");
    println!("{titulo}");
}`,
          steps: [
            {
              line: 6,
              memory: [['titulo', '[R, W, O] -> "Catálogo"']],
              note: '`titulo` nasce mutável com ler (R), alterar (W) e posse (O).',
            },
            {
              line: 7,
              memory: [
                ['titulo', '[R] (W e O suspensos!)'],
                ['leitura', '&titulo -> [R]'],
              ],
              note: 'Criar `&titulo` suspende W e O do dono enquanto `leitura` estiver viva, garantindo que o buffer não realoque nem suma.',
            },
            {
              line: 8,
              output: 'Prévia: Catálogo',
              note: 'Último uso de `leitura`! Pelos *Non-Lexical Lifetimes*, o empréstimo termina logo após essa linha.',
            },
            {
              line: 9,
              memory: [['titulo', '[R, W, O] restaurados -> "Catálogo v2"']],
              note: 'Como não há mais referência ativa, `titulo` recupera W e O e aceita `push_str`.',
            },
          ],
        },
        {
          type: 'code',
          language: 'rust',
          caption: 'Use o título antes e depois de emprestá-lo sem .clone()',
          code: `fn mostrar(titulo: &str) {
    println!("Prévia: {titulo}");
}

fn main() {
    let titulo = String::from("Catálogo");
    mostrar(&titulo);
    println!("Original: {titulo}");
}`,
          output: `Prévia: Catálogo
Original: Catálogo`,
        },
        {
          type: 'fill',
          activityId: 'pedir-uma-fatia',
          language: 'rust',
          prompt: 'A função aceita texto emprestado sem tomar posse. Complete o tipo do parâmetro.',
          template: `fn mostrar(titulo: [[&str]]) {
    println!("{titulo}");
}`,
          explanation:
            '`&str` aceita literais (`"Oi"`) e empréstimos de `String` (`&titulo`), mantendo a posse no chamador.',
        },
      ],
    },
    {
      id: 'emprestimo-para-alteracao',
      title: 'Empréstimo exclusivo (`&mut`) e o conflito real `E0502`',
      blocks: [
        {
          type: 'text',
          text: 'Quando uma função precisa **modificar** a `String` do chamador sem virar dona dela, usamos `titulo: &mut String` (e a variável original precisa ter `let mut`, além da chamada enviar `&mut titulo`). Durante um empréstimo mutável ativo, ele tem acesso **exclusivo** `[R, W]`: o próprio dono suspende até a leitura R, impedindo qualquer aliasing de escrita + leitura ao mesmo tempo.',
        },
        {
          type: 'anatomy',
          caption: 'Anatomia de `&mut` da chamada até a definição',
          language: 'rust',
          parts: [
            {
              text: 'fn arquivar(titulo: &mut String) {\n    titulo.push_str(" [arquivado]");\n}\n\n',
              label: 'Parâmetro `&mut String`',
              note: '`&mut` dá acesso exclusivo de leitura e escrita à `String` existente do chamador, sem movê-la (sem `O`).',
            },
            {
              text: 'fn main() {\n    let mut titulo = String::from("Cargo");\n    ',
              label: 'Variável `mut` no dono',
              note: 'Sem `let mut`, não é possível criar `&mut titulo` porque o dono mesmo não tinha permissão `W`.',
            },
            {
              text: 'arquivar(&mut titulo);\n    println!("{titulo}");\n}',
              label: 'Passagem explícita de `&mut`',
              note: 'O `&mut` na chamada deixa visível no ponto de uso que `arquivar` pode alterar `titulo`. Após a chamada, a alteração aparece em `main`.',
            },
          ],
        },
        {
          type: 'reveal',
          question:
            'Previsão PRIMM antes de rodar `cargo check`: em `let mut v = vec![1, 2, 3]; let r = &v[0]; v.push(4); println!("{r}");`, por que o compilador barra `v.push(4)`?',
          answer:
            'Porque `r` ainda vai ser usada na linha seguinte (`println!("{r}")`)! Enquanto `r` mantém `v` emprestado para leitura (`&`), `v` perdeu temporariamente a permissão `W`. Chamar `v.push(4)` pede `&mut v` (escrita) — e redimensionar o vetor poderia invalidar o ponteiro de `r` na memória! O compilador barra antes de rodar com `error[E0502]`.',
        },
        {
          type: 'code',
          language: 'rust',
          caption:
            'Conflito real de empréstimo simultâneo (& e &mut vivos ao mesmo tempo -> E0502)',
          code: `fn main() {
    let mut v = vec![1, 2, 3];
    let r = &v[0];
    v.push(4);
    println!("{r}");
}`,
          output: `error[E0502]: cannot borrow \`v\` as mutable because it is also borrowed as immutable
 --> src/main.rs:4:5
  |
3 |     let r = &v[0];
  |              - immutable borrow occurs here
4 |     v.push(4);
  |     ^^^^^^^^^ mutable borrow occurs here
5 |     println!("{r}");
  |                - immutable borrow later used here`,
        },
        {
          type: 'classify',
          activityId: 'permissoes-na-assinatura',
          prompt: 'Associe cada assinatura às permissões recebidas pela função.',
          buckets: ['Ler o texto emprestado', 'Editar a String emprestada', 'Receber a posse'],
          items: [
            { text: '`titulo: &str`', bucket: 0 },
            { text: '`titulo: &mut String`', bucket: 1 },
            { text: '`titulo: String`', bucket: 2 },
          ],
          explanation:
            '`&str` concede apenas R; `&mut String` concede R e W exclusivos sem posse; `String` transfere posse O (além de R).',
        },
        {
          type: 'quiz',
          activityId: 'acessos-simultaneos',
          question:
            'Você criou `let r = &v[0];` que ainda será lida depois. Em que momento pode criar `&mut v` (ou chamar `v.push(4)`) sem gerar `E0502`?',
          options: [
            {
              text: 'Somente após o último uso de `r` (ou imprimindo `r` antes do `v.push(4)`).',
              correct: true,
              feedback:
                'Isso! Quando a última leitura de `r` acontece antes da mutação, o compilador encerra o empréstimo compartilhado e devolve `W` para `v`.',
            },
            {
              text: 'Em qualquer linha antes de usar `r`, bastando declarar `v` como `mut`.',
              feedback:
                '`let mut` autoriza alterações apenas quando não há leitores ativos disputando o mesmo dado.',
            },
          ],
        },
      ],
    },
    {
      id: 'fatias-dos-dados',
      title: 'Fatias (`&[u32]`), intervalos `0..2`, `for &minutos` e retorno',
      blocks: [
        {
          type: 'text',
          text: 'Assim como `&str` aponta para um pedaço de texto sem copiar, `&[u32]` (*slice*) empresta uma sequência contínua de inteiros vinda tanto de arrays (`[15, 20, 35]`) quanto de `Vec<u32>`. Vamos desmontar todas as peças do próximo exemplo antes de rodá-lo:',
        },
        {
          type: 'anatomy',
          caption: 'Anatomia de uma função com fatia, laço com `&` e retorno sem `;`',
          language: 'rust',
          parts: [
            {
              text: 'fn resumo(duracoes: &[u32]) -> u32 {\n    ',
              label: 'Parâmetro fatia + retorno `-> u32`',
              note: '`&[u32]` empresta qualquer sequência de `u32` para leitura (`R`); `-> u32` promete devolver um inteiro no final.',
            },
            {
              text: 'let mut total = 0;\n    ',
              label: 'Acumulador mutável',
              note: '`mut` libera `W` para somar a cada volta do laço.',
            },
            {
              text: 'for &minutos in duracoes {\n        total += minutos;\n    }\n    ',
              label: 'Desestruturação `&minutos` e `+=`',
              note: 'Iterar em `duracoes` (`&[u32]`) produz referências `&u32`. O `&` ao lado de `minutos` já tira o valor `u32` (por `Copy`), evitando ter de escrever `*minutos`. `total += minutos` soma direto em `total`.',
            },
            {
              text: 'total\n}',
              label: 'Expressão de retorno (sem `;`)',
              note: 'Última expressão sem ponto e vírgula vira o retorno da função. Se puser `;`, vira `()` e falha com `E0308`!',
            },
          ],
        },
        {
          type: 'callout',
          tone: 'warning',
          title: 'Cuidado com índices fora do limite em &lista[inicio..fim]',
          text: '`&duracoes[0..2]` inclui índice `0` e `1` e para antes do `2` (**fim exclusivo**). Se você pedir `&duracoes[0..10]` em uma lista de 3 itens, o programa compila mas sofre **panic** (erro fatal em runtime). Para intervalos vindos de entrada externa incerta, prefira `duracoes.get(0..2)` que retorna `Option` sem derrubar o processo.',
        },
        {
          type: 'code',
          language: 'rust',
          caption:
            'Mesma função `resumo` aceita tanto slice parcial (&lista[0..2]) quanto array inteiro (&lista)',
          code: `fn resumo(duracoes: &[u32]) -> u32 {
    let mut total = 0;
    for &minutos in duracoes {
        total += minutos;
    }
    total
}

fn main() {
    let lista = [15, 20, 35];
    let parte = &lista[0..2];
    println!("parcial={} total={}", resumo(parte), resumo(&lista));
}`,
          output: 'parcial=35 total=70',
        },
        {
          type: 'quiz',
          activityId: 'indices-da-fatia',
          question: 'Quais durações entram na fatia `&lista[0..2]` sobre `[15, 20, 35]`?',
          options: [
            {
              text: '`15` e `20` (índices 0 e 1; o 2 fica de fora)',
              correct: true,
              feedback:
                'Exato! O formato `inicio..fim` inclui `inicio` e para logo antes de `fim` — gerando soma `35`.',
            },
            {
              text: '`15`, `20` e `35`',
              feedback:
                'Para incluir o terceiro item (índice 2), use `&lista[0..3]` ou simplesmente `&lista`.',
            },
          ],
        },
        {
          type: 'quiz',
          activityId: 'reparo-conflito-e0502',
          question:
            'Caso novo para reparar: o código `let mut notas = vec![7, 8]; let primeira = &notas[0]; notas.push(9); println!("{primeira}");` falhou com `E0502`. Qual reordenação mínima resolve preservando o mesmo efeito?',
          options: [
            {
              text: 'Imprimir `primeira` antes de `notas.push(9)`, encerrando o empréstimo `&` antes de pedir `&mut`',
              correct: true,
              feedback:
                'Perfeito! Imprimindo `primeira` antes de `notas.push(9)`, o empréstimo compartilhado termina no último uso e `notas` recupera W com segurança.',
            },
            {
              text: 'Trocar `&notas[0]` por `&mut notas[0]`',
              feedback:
                'Isso criaria um empréstimo mutável ativo antes de `notas.push(9)`, continuando em conflito por acesso simultâneo.',
            },
          ],
        },
      ],
    },
  ],
  recap: [
    'Empréstimo de leitura (`&` / `&str` / `&[T]`) concede **R** ao leitor sem mover **O**, e suspende **W/O** do dono até o último uso.',
    'Empréstimo exclusivo (`&mut`) concede **R/W** a um único mutador por vez e bloqueia leituras/escritas concorrentes (`E0502`).',
    '`for &x in fatia` desestrutura a referência; `inicio..fim` tem fim exclusivo e retornar a última expressão **sem `;`** devolve o valor.',
  ],
  cards: [
    {
      id: 'leitura',
      front:
        'Qual tipo usar no parâmetro quando a função precisa apenas ler um texto sem clonar nem tomar posse?',
      back: '`&str` (aceita tanto literais quanto `&String`).',
    },
    {
      id: 'mutavel',
      front:
        'O que é exigido tanto na declaração quanto na chamada para uma função editar uma `String` por empréstimo?',
      back: 'A variável dona precisa de `let mut`, a assinatura pede `&mut String` e a chamada passa `&mut var`.',
    },
    {
      id: 'conflito-e0502',
      front:
        'Por que criar `&mut v` enquanto um `&v[0]` ainda será lido depois dispara `error[E0502]`?',
      back: 'Porque modificar `v` pode realocar o buffer na memória e invalidar o empréstimo de leitura ainda ativo.',
    },
    {
      id: 'intervalo',
      front: 'Quais índices `&lista[0..2]` acessa e qual cuidado tomar?',
      back: 'Acessa os índices 0 e 1 (o fim 2 é exclusivo); se o intervalo passar do tamanho real, causa panic (use `.get(...)` quando incerto).',
    },
    {
      id: 'fatia',
      front: 'Para que serve o tipo de parâmetro `&[u32]` em vez de `&Vec<u32>`?',
      back: 'Uma fatia `&[u32]` aceita tanto sub-partes (`&lista[0..2]`) quanto vetores inteiros ou arrays fixos sem alocar cópias.',
    },
  ],
  mission: {
    title: 'Provoque e resolva `E0502` e pratique fatias no Cargo',
    text: 'Confirme na prática o tempo de vida de empréstimos (& e &mut) com o compilador real.',
    steps: [
      'Em um projeto Cargo, reproduza o conflito `&v[0]` + `v.push(...)` seguido de `println!` e leia as três marcações do `E0502` no terminal',
      'Corrija separando o último uso da referência compartilhada antes da mutação e confira com `cargo run`',
      'Crie uma função própria que receba `&[u32]` e use `.get(...)` de forma segura caso a lista seja menor que 2 elementos',
    ],
  },
  sources: [
    {
      title: 'Rust Book — Referências e Borrowing',
      url: 'https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html',
    },
    {
      title: 'Rust Book — O tipo Slice (fatias)',
      url: 'https://doc.rust-lang.org/book/ch04-03-slices.html',
    },
    {
      title: 'Rust Error Codes — E0502',
      url: 'https://doc.rust-lang.org/error_codes/E0502.html',
    },
  ],
};
