import { LessonContent } from '../types';

export const content: LessonContent = {
  revision: 3,
  hook: 'Muita gente trava na primeira aula de Rust tentando copiar `fn main()` e `println!` sem saber o que significa cada parêntese, chave, dois-pontos ou exclamação. Antes de mexer no catálogo da primeira missão, você vai entender peça por peça o que cada símbolo faz — só depois criamos o projeto e rodamos com o compilador.',
  sections: [
    {
      id: 'projeto-cargo',
      title: 'Como Rust compila: rustc, Cargo, Cargo.toml e src/main.rs',
      blocks: [
        {
          type: 'analogy',
          title: 'Compilador é o revisor técnico; Cargo é quem organiza a obra',
          text: 'O programa `rustc` é o **compilador**: ele lê seu código-fonte de ponta a ponta e transforma em um executável que o computador roda direto. Porém, projetos reais têm pastas, configurações e testes. O **Cargo** é a ferramenta que cria essa estrutura padrão, chama o `rustc` com as flags certas e roda seu programa ou seus testes a partir da pasta do projeto.',
        },
        {
          type: 'text',
          text: 'Antes de rodar qualquer comando Cargo no terminal, você precisa de duas certezas vindas da base comum: estar no diretório certo (`cwd`, conferido com `pwd`) e ter salvo seus arquivos em disco (`Ctrl + S`). Um projeto binário mínimo criado pelo Cargo sempre nasce com dois arquivos principais:',
        },
        {
          type: 'terms',
          items: [
            {
              term: 'Cargo.toml',
              text: 'O **manifesto** na raiz da pasta do projeto (`catalogo/Cargo.toml`). Guarda metadados em formato TOML (nome do pacote, versão, edição do Rust como `2024`) e a lista de dependências externas. O Cargo procura esse arquivo na pasta atual (`cwd`) ou acima dela.',
            },
            {
              term: 'src/main.rs',
              text: 'A subpasta `src/` (*source*) guarda o código-fonte. O arquivo `main.rs` (`.rs` de Rust) é o ponto padrão onde um programa executável nasce.',
            },
            {
              term: 'cargo new <nome>',
              text: 'Cria uma subpasta `<nome>` já com `Cargo.toml`, `src/main.rs` e `.gitignore` prontos.',
            },
            {
              term: 'cargo check vs cargo run vs cargo test',
              text: '`cargo check` só valida sintaxe e tipos rapidamente sem gerar executável final; `cargo run` compila **e** executa o binário se estiver tudo válido; `cargo test` executa funções marcadas como testes automatizados.',
            },
          ],
        },
        {
          type: 'code',
          language: 'bash',
          caption: 'Fluxo de criação e execução após conferir os conceitos acima',
          code: `rustc --version
cargo --version
cargo new catalogo
cd catalogo
cargo run`,
          output: `Compiling catalogo v0.1.0 (/home/estudante/catalogo)
Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.42s
Running \`target/debug/catalogo\``,
        },
        {
          type: 'callout',
          tone: 'warning',
          title: 'Se o Cargo avisar "could not find Cargo.toml"',
          text: 'Isso significa que você ainda está na pasta-mãe (onde rodou `cargo new catalogo`), e não entrou com `cd catalogo`. Rode `pwd` e `ls`: o `Cargo.toml` precisa estar na pasta atual ou em um diretório pai.',
        },
        {
          type: 'order',
          activityId: 'ordem-cargo',
          prompt: 'Ordene os comandos para criar e executar o projeto pela primeira vez.',
          items: ['`cargo new catalogo`', '`cd catalogo`', '`cargo run`'],
          explanation:
            'Primeiro o Cargo gera a pasta com `Cargo.toml`; depois você move o terminal (`cwd`) para dentro dela; só então `cargo run` encontra o manifesto e compila.',
        },
      ],
    },
    {
      id: 'programa-e-valores',
      title: 'Cada símbolo de `src/main.rs` antes de escrever uma linha',
      blocks: [
        {
          type: 'text',
          text: 'Antes de olhar um código completo, vamos **desmontar no papel** cada palavra, sinal de pontuação e delimitador que vai aparecer em `src/main.rs`. Nada aqui é decorado — cada peça tem uma função exata:',
        },
        {
          type: 'table',
          caption: 'Dicionário completo das peças do primeiro programa em Rust',
          head: ['Peça no código', 'O que é', 'Papel e contraste importante'],
          rows: [
            [
              '`fn`',
              'Palavra-chave (*function*)',
              '**Define** uma função nova. Atenção: definir não executa nada na hora; apenas registra o bloco.',
            ],
            [
              '`main` + `()`',
              'Nome da função de entrada + parênteses de parâmetros',
              '`main` é o **ponto de entrada**: quando você roda o programa binário, o Rust chama `main()` automaticamente primeiro. Os `()` vazios indicam que a função não declara parâmetros. O programa ainda pode ler os argumentos do terminal, assunto de uma aula posterior.',
            ],
            [
              '`{ ... }` (no código)',
              'Chaves delimitadoras de bloco',
              'Abrem e fecham o corpo da função `main`. Tudo que fica dentro roda em sequência; variáveis criadas ali somem ao fechar a chave `}`.',
            ],
            [
              '`let` + nome (`titulo`, `minutos`)',
              'Declaração de variável (vinculação)',
              '`let` cria uma variável imutável por padrão. Os **nomes** (`titulo`, `minutos`) são escolhidos por você — se mudar em cima, precisa atualizar onde usa.',
            ],
            [
              '`=`',
              'Operador de atribuição (*bind*)',
              'Liga o valor da direita ao nome da esquerda. Não pergunta "é igual?" (para comparar igualdade usa-se `==`).',
            ],
            [
              '`"Introdução ao Rust"`',
              'Literal de texto (aspas duplas)',
              "Aspas duplas definem um texto literal (`&str`). Aspas simples (`'a'`) são só para um único caractere em Rust.",
            ],
            [
              '`: u32` e `15`',
              'Anotação de tipo + literal inteiro',
              '`:` lê-se "tem o tipo". `u32` significa inteiro **sem sinal** (*unsigned*) de 32 bits (números `0` até `4.294.967.295`, sem negativos nem decimais). Sem `: u32`, Rust inferiria um inteiro padrão (`i32`); aqui tornamos explícito para garantir que duração nunca seja negativa nem texto.',
            ],
            [
              '`;`',
              'Ponto e vírgula (terminador)',
              'Fecha uma instrução `let ...;` ou chamada `println!(...);`. Esquecer `;` faz o compilador continuar lendo até a linha seguinte e barrar.',
            ],
            [
              '`println!(...)`',
              'Macro de saída com formato (atenção ao `!`)',
              'O ponto de exclamação `!` avisa que `println!` é uma **macro**, não uma função comum. Macros expandem código em tempo de compilação e aceitam quantidade variável de espaços reservados, checando antes de rodar se cada nome existe.',
            ],
            [
              '`{titulo}` (dentro das aspas)',
              'Marcador de interpolação na string',
              'Diferente das `{ }` da função, chaves **dentro das aspas de `println!`** dizem: "coloque aqui o valor atual da variável com este nome". Alternativas: `print!` (não quebra linha), `eprintln!` (envia erros para `stderr`) e `dbg!(x)` (inspeciona arquivo, linha e valor ao depurar).',
            ],
          ],
        },
        {
          type: 'table',
          caption: 'O que pode variar × o que é regra fixa da linguagem',
          head: ['Você escolhe livremente', 'Fixo pela sintaxe / compilador Rust'],
          rows: [
            [
              'Nomes das variáveis (`titulo`, `tema`, `duracao`) e mensagens dentro das aspas',
              'Palavras-chave `fn`, `let`, tipo `u32` (ou outro inteiro), nome `main` para a entrada e `!` após `println`',
            ],
            [
              'Valores numéricos ou textos compatíveis (`20`, `"Ownership"`)',
              'Parênteses `()` na assinatura e na macro, aspas duplas `""` em textos, `:` antes do tipo e `;` no fim da instrução',
            ],
          ],
        },
        {
          type: 'reveal',
          question:
            'Previsão PRIMM antes de ver o resultado: se mudarmos `let minutos: u32 = 15;` para `let minutos: u32 = 20;` e trocarmos `println!("{titulo}...")` mantendo `{minutos}`, o programa muda alguma regra do compilador ou apenas o texto impresso?',
          answer:
            '`20` continua sendo um inteiro positivo válido para `u32`, então o código compila e imprime `"Introdução ao Rust dura 20 minutos."`. Porém, se você renomear `minutos` para `tempo` na linha do `let` sem trocar `{minutos}` dentro de `println!`, a macro acusa erro já na compilação porque `minutos` deixou de existir.',
        },
        {
          type: 'anatomy',
          caption: 'Anatomia interativa: explore cada pedaço de src/main.rs',
          language: 'rust',
          parts: [
            {
              text: 'fn main() {\n    ',
              label: 'Ponto de entrada (`fn main()`)',
              note: '`fn` define a função; `main` é o ponto onde o binário começa; `{` abre o escopo do bloco.',
            },
            {
              text: '// Subobjetivo 1: definir os dados da aula\n    ',
              label: 'Comentário (`//`)',
              note: 'Recado ignorado pelo `rustc`; ajuda a separar leitura por etapas.',
            },
            {
              text: 'let titulo = "Introdução ao Rust";\n    ',
              label: 'Variável de texto inferida',
              note: '`let` liga `titulo` ao literal `"Introdução ao Rust"` (tipo `&str` inferido pelo compilador), fechado com `;`.',
            },
            {
              text: 'let minutos: u32 = 15;\n    ',
              label: 'Variável inteira anotada (`: u32`)',
              note: 'Exige explicitamente inteiro sem sinal (`u32`). Tentar colocar `"15"` entre aspas falha aqui.',
            },
            {
              text: '// Subobjetivo 2: formatar e imprimir no terminal\n    ',
              label: 'Etapa de saída',
              note: 'Sem chamada de saída, `cargo run` terminaria em silêncio.',
            },
            {
              text: 'println!("{titulo} dura {minutos} minutos.");\n}',
              label: 'Chamada da macro `println!`',
              note: '`!` indica macro; `{titulo}` e `{minutos}` inserem os valores atuais na linha enviada ao `stdout`.',
            },
          ],
        },
        {
          type: 'trace',
          caption: 'Acompanhando memória e saída linha a linha em `main`',
          code: `fn main() {
    let titulo = "Introdução ao Rust";
    let minutos: u32 = 15;
    println!("{titulo} dura {minutos} minutos.");
}`,
          steps: [
            {
              line: 2,
              memory: [['titulo', '"Introdução ao Rust" (&str)']],
              note: 'Associa a fatia de texto à variável `titulo`. Nada impresso ainda.',
            },
            {
              line: 3,
              memory: [
                ['titulo', '"Introdução ao Rust" (&str)'],
                ['minutos', '15 (u32)'],
              ],
              note: 'Confere que `15` cabe em `u32` e guarda o valor.',
            },
            {
              line: 4,
              output: 'Introdução ao Rust dura 15 minutos.',
              note: 'A macro expandida formata os dois placeholders e imprime a linha inteira com quebra no fim.',
            },
          ],
        },
        {
          type: 'quiz',
          activityId: 'saida-do-programa',
          question:
            'Se trocar o valor de `minutos` para `20` na versão corrigida, o que aparece depois de salvar e rodar `cargo run`?',
          options: [
            {
              text: 'Introdução ao Rust dura 20 minutos.',
              correct: true,
              feedback:
                'Isso! Cargo recompila a versão salva em disco e a macro lê o valor atual de `minutos`.',
            },
            {
              text: 'Introdução ao Rust dura 15 minutos.',
              feedback:
                'Depois de salvar e recompilar com `cargo run`, a saída passa a refletir `20`.',
            },
            {
              text: 'Introdução ao Rust dura {minutos} minutos.',
              feedback:
                'Dentro das aspas de `println!`, `{minutos}` é um marcador substituído pelo valor da variável.',
            },
          ],
        },
        {
          type: 'quiz',
          activityId: 'macro-vs-funcao',
          question:
            'Por que escrevemos `println!("Oi");` com ponto de exclamação `!` no final do nome, diferente de uma função comum?',
          options: [
            {
              text: 'O `!` identifica uma **macro** em Rust, expandida em tempo de compilação para aceitar e checar marcadores de formato',
              correct: true,
              feedback:
                'Correto! Sem `!`, o `rustc` procura uma função chamada `println` e barra com erro `E0423` ("cannot find function `println`").',
            },
            {
              text: 'O `!` significa que o código ignora erros naquela linha',
              feedback:
                'Ao contrário: macros como `println!` até **verificam** os marcadores `{...}` em tempo de compilação.',
            },
            {
              text: 'Toda linha de função em Rust termina com `!` no lugar de `;`',
              feedback:
                'Quem encerra a instrução é o `;` depois dos parênteses; o `!` faz parte do identificador da macro.',
            },
          ],
        },
        {
          type: 'fill',
          activityId: 'formate-a-saida',
          language: 'rust',
          prompt: 'Complete a macro e o marcador para imprimir a duração de uma aula.',
          template: `fn main() {
    let duracao: [[u32]] = 20;
    [[println!]]("Aula de [[{duracao}]] minutos");
}`,
          explanation:
            '`: u32` anota o inteiro sem sinal, `println!` é a macro com `!` e `{duracao}` insere o valor na string.',
        },
      ],
    },
    {
      id: 'diagnostico',
      title: 'Preveja o erro, leia o compilador e escolha o comando certo',
      blocks: [
        {
          type: 'reveal',
          question:
            'Previsão PRIMM antes de compilar: alguém escreveu `let minutos: u32 = "15";` com aspas em volta do `15`. O programa imprime `15`, imprime `"15"` ou recusa compilar antes mesmo de rodar?',
          answer:
            'O Rust **recusa compilar** antes de gerar o binário. Ao rodar `cargo check`, você lê: `src/main.rs:2:24: error[E0308]: mismatched types: expected `u32`, found `&str``. Como `: u32` prometeu um inteiro sem sinal e `"15"` entre aspas é `&str` (texto), basta tirar as aspas (`15`) para alinhar contrato e valor.',
        },
        {
          type: 'text',
          text: 'Diferente de linguagens que quebram só quando o usuário abre a tela, o compilador Rust funciona como um aliado rigoroso que aponta **arquivo, linha, coluna, código do erro (`E0308`) e o contraste exato entre esperado e encontrado**. Veja três tropeços reais confirmados no `cargo check` e como decifrar cada um:',
        },
        {
          type: 'table',
          caption: 'Os 3 erros iniciais mais comuns em Rust e sua saída real no compilador',
          head: [
            'O que você esqueceu ou trocou',
            'Erro real do compilador (`rustc`)',
            'Como corrigir',
          ],
          rows: [
            [
              'Colocou aspas (`"15"`) em variável `: u32`',
              '`error[E0308]: mismatched types: expected `u32`, found `&str``',
              'Remova as aspas se for número (`15`) ou mude o tipo se for texto',
            ],
            [
              'Escreveu `println(...)` sem `!`',
              '`error[E0423]: cannot find function `println` in this scope`',
              'Adicione `!`: `println!(...)` (macro, não função)',
            ],
            [
              'Esqueceu `;` no fim de `let a = 15`',
              '`error: expected `;`, found `println` · help: add `;` here`',
              'Feche a instrução anterior com `;` antes da próxima linha',
            ],
          ],
        },
        {
          type: 'code',
          language: 'rust',
          caption: 'Erro proposital em src/main.rs e o diagnóstico correspondente de cargo check',
          code: `fn main() {
    let minutos: u32 = "15";
    println!("{minutos}");
}`,
          output: `src/main.rs:2:24: error[E0308]: mismatched types
  |
2 |     let minutos: u32 = "15";
  |                  ---   ^^^^ expected \`u32\`, found \`&str\`
  |                  |
  |                  expected due to this`,
        },
        {
          type: 'terminal',
          activityId: 'fluxo-cargo-diagnostico',
          title: 'Ciclo de checagem, correção, execução e teste com Cargo',
          task: 'Simule a sequência segura dentro da pasta `catalogo` (onde mora o `Cargo.toml`): valide com `cargo check`, rode o binário com `cargo run` e execute os testes com `cargo test`.',
          prompt: '~/catalogo$',
          steps: [
            {
              goal: 'Verifique sintaxe e tipos rapidamente sem rodar o programa usando `cargo check`.',
              command: 'cargo check',
              output:
                'Checking catalogo v0.1.0 (/home/estudante/catalogo)\nFinished `dev` profile in 0.19s',
              hint: 'Digite `cargo check`.',
            },
            {
              goal: 'Compile e execute o programa para conferir a saída na tela com `cargo run`.',
              command: 'cargo run',
              output: 'Running `target/debug/catalogo`\nIntrodução ao Rust dura 15 minutos.',
              hint: 'Digite `cargo run`.',
            },
            {
              goal: 'Execute a suíte de testes do pacote com `cargo test`.',
              command: 'cargo test',
              output: 'running 1 test\ntest result: ok. 1 passed; 0 failed',
              hint: 'Digite `cargo test`.',
            },
          ],
        },
        {
          type: 'classify',
          activityId: 'comandos-e-sintaxe',
          prompt: 'Classifique os comandos conforme o resultado que você quer obter.',
          buckets: ['Verificar o código', 'Executar o programa', 'Rodar os testes'],
          items: [
            { text: '`cargo check`', bucket: 0 },
            { text: '`cargo run`', bucket: 1 },
            { text: '`cargo test`', bucket: 2 },
          ],
          explanation:
            'Use `cargo check` no ciclo rápido de edição para validar tipos sem linkar o binário; `cargo run` executa `main()`; `cargo test` roda testes automatizados.',
        },
      ],
    },
  ],
  recap: [
    '`rustc` compila código Rust; **Cargo** gerencia o pacote (`Cargo.toml` + `src/main.rs`) a partir do diretório de trabalho (`cwd`).',
    '`fn main() { ... }` **define** o ponto de entrada; `let` vincula um nome com `=`; `: u32` anota o tipo; `;` fecha cada instrução.',
    '`println!(...)` leva `!` por ser **macro** (checada na compilação) e preenche `{variavel}` dentro das aspas; para debug existe também `dbg!` e para erros `eprintln!`.',
    'Quando o compilador barra (`E0308`, `E0423`, falta de `;`), leia arquivo, linha e o par **expected / found** antes de alterar o código.',
  ],
  cards: [
    {
      id: 'manifesto',
      front: 'O que fica em Cargo.toml?',
      back: 'Os metadados do pacote (nome, edição, versão) e a lista de dependências; o Cargo procura esse arquivo na pasta atual (`cwd`).',
    },
    {
      id: 'inicio',
      front: 'Qual a diferença entre definir uma função e `fn main()` em Rust?',
      back: 'Definir qualquer função com `fn` apenas declara o bloco sem rodá-lo; `main` é o ponto de entrada especial que o programa executa primeiro ao iniciar.',
    },
    {
      id: 'macro-println',
      front:
        'Por que `println!` termina com `!` e o que acontece se você esquecer o ponto de exclamação?',
      back: '`!` identifica uma **macro** expandida na compilação; sem `!`, Rust procura uma função comum `println` e falha com `E0423`.',
    },
    {
      id: 'check',
      front: 'Qual comando verifica sintaxe e tipos rapidamente sem executar o programa?',
      back: '`cargo check`.',
    },
    {
      id: 'tipo',
      front: 'Por que `let minutos: u32 = "15";` gera `error[E0308]`?',
      back: 'Porque `: u32` exige inteiro sem sinal e `"15"` entre aspas duplas é texto (`&str`).',
    },
  ],
  mission: {
    title: 'Crie um programa inédito de duração de estudo sem copiar o exemplo',
    text: 'Construa uma variação própria no seu computador aplicando cada elemento aprendido sem olhar o gabarito.',
    steps: [
      'Crie um projeto novo (`cargo new estudo-dia`), entre na pasta (`cd estudo-dia`) e declare em `src/main.rs` duas variáveis com nomes e valores seus (ex.: `modulo` em texto e `blocos: u32` em número)',
      'Antes de rodar `cargo run`, escreva num rascunho exatamente qual linha espera ver no terminal usando `println!` (e teste também `eprintln!` ou `dbg!`)',
      'Provoque intencionalmente 1 erro (`E0308` com aspas no número ou `E0423` esquecendo `!`), rode `cargo check`, leia linha + `expected`/`found`, corrija e confirme com `cargo run`',
    ],
  },
  sources: [
    {
      title: 'Instalação oficial do Rust',
      url: 'https://doc.rust-lang.org/book/ch01-01-installation.html',
    },
    {
      title: 'Rust Book — primeiros passos com Cargo',
      url: 'https://doc.rust-lang.org/book/ch01-03-hello-cargo.html',
    },
    {
      title: 'Rust Book — variáveis, mutabilidade e tipos de dados',
      url: 'https://doc.rust-lang.org/book/ch03-01-variables-and-mutability.html',
    },
    {
      title: 'Rust Error Codes Index — referência E0308 / E0423',
      url: 'https://doc.rust-lang.org/error_codes/E0308.html',
    },
  ],
};
