import type { LessonContent } from '../types';

export const content: LessonContent = {
  revision: 2,
  hook: 'Por que Rust consegue impedir uso de memória liberada e vazamentos **sem coletor de lixo**? O segredo está em três permissões invisíveis que o compilador rastreia linha por linha: **Ler (R)**, **Alterar (W)** e **Possuir (O)**. Nesta aula você vai visualizar essas permissões em movimento antes mesmo de rodar `cargo check`.',
  sections: [
    {
      id: 'escopo-e-posse',
      title: 'Lugar, valor, escopo e as 3 permissões (R / W / O)',
      blocks: [
        {
          type: 'analogy',
          title: 'Um livro físico com ficha de posse única',
          text: 'Em Python ou JavaScript, vários nomes podem apontar para o mesmo texto na memória enquanto um coletor de lixo limpa tudo depois. Em Rust, uma `String` guardada no *heap* (área dinâmica de memória) funciona como um livro único: só existe **um dono** responsável por devolvê-lo quando a gaveta (`{ ... }`) fecha.',
        },
        {
          type: 'text',
          text: 'Distinga primeiro **valor** (o conteúdo `String::from("Fundamentos")` alocado na memória) de **lugar** (*place*, o nome `titulo` que guarda o acesso a esse valor). Para cada variável, o compilador acompanha três permissões:\n- **R (Ler):** pode inspecionar o valor (ex.: em `println!("{titulo}")`).\n- **W (Alterar):** pode modificar o valor (só nasce ativa se você declarar `let mut`).\n- **O (Possuir / *Own*):** autoriza mover o valor para outro lugar e obriga Rust a descartar o buffer no fim do bloco `}`.',
        },
        {
          type: 'trace',
          caption: 'Permissões [R, O] nascem no `let` e se encerram ao fechar `}`',
          code: `fn main() {
    {
        let titulo = String::from("Fundamentos");
        println!("{titulo}");
    }
    println!("Sessão encerrada");
}`,
          steps: [
            {
              line: 3,
              memory: [['titulo', '[R, O] -> "Fundamentos" (String no heap)']],
              note: '`titulo` recebe permissões de leitura (R) e posse (O) sobre a nova `String`. Sem `mut`, não tem W.',
            },
            {
              line: 4,
              output: 'Fundamentos',
              note: '`println!` lê `titulo` (usa apenas R, sem tomar a posse O).',
            },
            {
              line: 5,
              memory: [['titulo', '[descartado no fim do escopo]']],
              note: 'Como `titulo` ainda tem posse (O) ao bater em `}`, Rust libera a memória automaticamente ali.',
            },
            {
              line: 6,
              output: 'Sessão encerrada',
              note: '`titulo` não existe mais aqui fora; tentar usá-lo seria erro de escopo.',
            },
          ],
        },
        {
          type: 'quiz',
          activityId: 'fim-do-escopo',
          question: 'Quando a memória da `String` de `titulo` é liberada nesse exemplo?',
          options: [
            {
              text: 'Ao sair do bloco interno (`}` da linha 5), porque `titulo` ainda possui a permissão O ali.',
              correct: true,
              feedback:
                'Exato! Quando o dono atual ainda detém O ao alcançar a chave de fechamento, Rust insere a limpeza ali mesmo.',
            },
            {
              text: 'Assim que `println!("{titulo}")` termina de ler o texto.',
              feedback:
                '`println!` só precisa de permissão R temporária; não toma a posse O e não encerra o tempo de vida da variável.',
            },
          ],
        },
      ],
    },
    {
      id: 'move-e-copy',
      title: 'Por que `String` move (perde R/W/O) enquanto `u32` copia',
      blocks: [
        {
          type: 'text',
          text: 'O que acontece quando escrevemos `let arquivado = titulo;`?\n- Para tipos com buffer próprio na memória dinâmica (**sem `Copy`**, como `String` e `Vec`), copiar o texto inteiro silenciosamente seria caro e deixar dois donos liberando o mesmo endereço causaria falha grave (*double free*). Então Rust **transfere a posse (*move*)**: `titulo` perde `[R, W, O]` e `arquivado` passa a ser o único dono.\n- Já tipos pequenos e fixos na *stack* (**com `Copy`**, como `u32`, `bool`, `char`), copiam seus poucos bytes por completo, então os dois nomes continuam válidos com permissões independentes.',
        },
        {
          type: 'reveal',
          question:
            'Previsão PRIMM antes de rodar `cargo check`: nas linhas `let titulo = String::from("Cargo"); let arquivado = titulo;`, quais permissões restam em `titulo` na linha seguinte para rodar `println!("{titulo}");`?',
          answer:
            '**Nenhuma (`[]`)!** Ao mover o valor para `arquivado`, `titulo` perde a permissão R de leitura e O de posse. Por isso `cargo check` recusa antes de compilar com o diagnóstico exato: `error[E0382]: borrow of moved value: titulo`.',
        },
        {
          type: 'trace',
          caption: 'Rastreamento de permissões linha a linha até o erro E0382',
          code: `fn main() {
    let titulo = String::from("Cargo");
    let arquivado = titulo;
    println!("{arquivado}");
    println!("{titulo}"); // <-- erro E0382!
}`,
          steps: [
            {
              line: 2,
              memory: [['titulo', '[R, O] -> "Cargo"']],
              note: '`titulo` nasce dono da `String`.',
            },
            {
              line: 3,
              memory: [
                ['titulo', '[] (movido · sem R/W/O)'],
                ['arquivado', '[R, O] -> "Cargo"'],
              ],
              note: '**Move:** a posse O e a leitura R passam para `arquivado`. `titulo` não pode mais ser lido nem liberado no fim.',
            },
            {
              line: 4,
              output: 'Cargo',
              note: '`arquivado` tem R -> imprime normalmente.',
            },
            {
              line: 5,
              memory: [['ERRO', 'E0382: titulo não tem permissão R']],
              note: 'O compilador barra porque `titulo` já perdeu todas as permissões na linha 3.',
            },
          ],
        },
        {
          type: 'code',
          language: 'rust',
          caption: 'Diagnóstico real do cargo check ao tentar ler variável movida (E0382)',
          code: `fn main() {
    let titulo = String::from("Cargo");
    let arquivado = titulo;
    println!("{arquivado}");
    println!("{titulo}");
}`,
          output: `error[E0382]: borrow of moved value: \`titulo\`
 --> src/main.rs:5:16
  |
2 |     let titulo = String::from("Cargo");
  |         ------ move occurs because \`titulo\` has type \`String\`, which does not implement \`Copy\`
3 |     let arquivado = titulo;
  |                     ------ value moved here
4 |     println!("{arquivado}");
5 |     println!("{titulo}");
  |                ^^^^^^ value borrowed here after move`,
        },
        {
          type: 'classify',
          activityId: 'atribuir-valor',
          prompt: 'Indique o efeito de uma atribuição (`let b = a;`) conforme o tipo do valor.',
          buckets: ['Move a posse (original perde R/O)', 'Copia o valor (ambos mantêm R/O)'],
          items: [
            { text: 'Uma variável que contém `String::from("Cargo")`', bucket: 0 },
            { text: 'Uma variável que contém `20_u32`', bucket: 1 },
            { text: 'Uma variável que contém `true`', bucket: 1 },
          ],
          explanation:
            '`String` gerencia um buffer dinâmico sem `Copy`; inteiros como `u32` e `bool` implementam `Copy` porque copiam poucos bytes sem risco.',
        },
        {
          type: 'quiz',
          activityId: 'nome-valido-depois-do-move',
          question:
            'Na linha 4 desse exemplo, qual nome ainda possui permissão R para imprimir `"Cargo"`?',
          options: [
            {
              text: '`arquivado`',
              correct: true,
              feedback: '`arquivado` recebeu a posse O e a leitura R durante o move da linha 3.',
            },
            {
              text: '`titulo`',
              feedback:
                'O valor já saiu de `titulo` na linha 3; tentar lê-lo na linha 5 gera `E0382`.',
            },
          ],
        },
      ],
    },
    {
      id: 'transferir-e-duplicar',
      title: 'Mover, emprestar ou clonar? Critério de escolha e reparo',
      blocks: [
        {
          type: 'text',
          text: 'Passar uma `String` por valor (`fn arquivar(titulo: String)`) funciona exatamente como `let arquivado = titulo;`: quem chamou perde a posse! Então, antes de escolher `.clone()`, vale comparar as três saídas possíveis:',
        },
        {
          type: 'table',
          caption: 'Quando mover, quando emprestar (&) e quando clonar (.clone())',
          head: ['Estratégia', 'Custo / Efeito', 'Quando escolher'],
          rows: [
            [
              '**Mover** (`titulo: String`)',
              'Custo zero de cópia; o chamador perde acesso depois',
              'Quando a função passa a ser a nova dona definitiva do dado (ex.: guardar numa struct que será devolvida)',
            ],
            [
              '**Emprestar** (`titulo: &str` ou `&String`)',
              'Custo zero de cópia; o chamador mantém posse após a chamada',
              'Na maioria dos casos em que a função só precisa **ler** (próxima aula!)',
            ],
            [
              '**Clonar** (`titulo.clone()`)',
              'Aloca e copia os bytes do buffer no heap explicitamente',
              'Apenas quando você realmente precisa de **duas cópias próprias e independentes** que vão evoluir separadas',
            ],
          ],
        },
        {
          type: 'anatomy',
          caption:
            'Passo a passo com cópia explícita (subobjetivos: duplicar, transferir cópia, manter original)',
          language: 'rust',
          parts: [
            {
              text: 'fn arquivar(titulo: String) {\n    println!("Arquivo: {titulo}");\n}\n\n',
              label: 'Função consumidora (pede posse O)',
              note: 'Exige `String` própria; quando `arquivar` acabar no `}`, ela libera a `String` que recebeu.',
            },
            {
              text: 'fn main() {\n    let titulo = String::from("Cargo");\n    ',
              label: 'Original continua com main',
              note: '`titulo` começa com `[R, O]`.',
            },
            {
              text: 'arquivar(titulo.clone());\n    ',
              label: 'Clona e move somente a cópia',
              note: '`.clone()` cria uma segunda `String` idêntica no heap; quem é movido para `arquivar` é essa cópia, preservando `titulo`.',
            },
            {
              text: 'println!("Catálogo: {titulo}");\n}',
              label: 'Uso válido do original',
              note: '`titulo` manteve suas permissões `[R, O]` e imprime normalmente.',
            },
          ],
        },
        {
          type: 'code',
          language: 'rust',
          caption: 'Programa validado com cargo run mantendo backup após o move',
          code: `fn registrar(titulo: String) {
    println!("registrado: {titulo}");
}

fn main() {
    let titulo = String::from("Ownership");
    let backup = titulo.clone();
    registrar(titulo);
    println!("copia mantida: {backup}");
}`,
          output: `registrado: Ownership
copia mantida: Ownership`,
        },
        {
          type: 'quiz',
          activityId: 'reparo-caso-inedito-move',
          question:
            'Caso novo para corrigir: o trecho `let meta = String::from("Revisar"); enviar_relatorio(meta); println!("Log: {meta}");` falhou com `E0382`. Sabendo que `enviar_relatorio` NÃO pode mudar sua assinatura (`fn enviar_relatorio(texto: String)`), como corrigir mantendo `meta` legível no `println!`?',
          options: [
            {
              text: 'Passar `enviar_relatorio(meta.clone());` para mover a cópia e preservar `meta` para o log',
              correct: true,
              feedback:
                'Correto! Como a assinatura exige posse (`String`) e não pode virar `&str`, `.clone()` gera um segundo dono independente para a função.',
            },
            {
              text: 'Colocar `let mut meta` resolve e impede o move',
              feedback:
                '`mut` adiciona permissão W (alterar), mas não transforma `String` em `Copy`: `meta` ainda seria movida para a função.',
            },
            {
              text: 'Passar `enviar_relatorio(&meta)` mesmo com assinatura `texto: String`',
              feedback:
                'Isso causaria erro de tipo `E0308` (`expected String, found &String`), a menos que a assinatura fosse alterada para `&str`/`&String`.',
            },
          ],
        },
        {
          type: 'fill',
          activityId: 'duplicar-string',
          language: 'rust',
          prompt: 'Faça a chamada passar uma cópia própria do título para `arquivar`.',
          template: 'arquivar(titulo.[[clone]]());',
          explanation:
            '`clone()` duplica o buffer no heap criando outra `String` independente, que é movida sem tirar `titulo` de `main`.',
        },
      ],
    },
  ],
  recap: [
    'Cada variável possui permissões rastreadas pelo compilador: **R** (ler), **W** (alterar, exige `mut`) e **O** (possuir/liberar ao sair de `{}`).',
    'Atribuir ou passar `String` para função **move** a posse e zera `[R, W, O]` do nome antigo (`E0382`), enquanto `u32` e `bool` implementam `Copy`.',
    'Antes de usar `.clone()`, avalie se quem consome precisa mesmo de posse (`String`) ou só de leitura (`&str`), tema da próxima aula.',
  ],
  cards: [
    {
      id: 'posse',
      front:
        'No modelo R / W / O, o que muda no dono original ao atribuir `let b = a;` com `a: String`?',
      back: 'Ocorreu um move: `a` perde `[R, W, O]` (fica inválido) e `b` passa a deter a posse e a leitura daquela `String`.',
    },
    {
      id: 'escopo',
      front: 'Quando Rust descarta uma `String` cujo proprietário ainda detém permissão O?',
      back: 'Exatamente no fechamento do bloco (`}`) onde essa variável dona foi declarada.',
    },
    {
      id: 'copy',
      front: 'Por que `u32` e `bool` permanecem com R e O nos dois nomes após `let b = a;`?',
      back: 'Porque implementam `Copy`: copiam poucos bytes na stack, criando dois valores pequenos e independentes.',
    },
    {
      id: 'clone',
      front: 'Quando `.clone()` faz sentido em vez de move ou empréstimo?',
      back: 'Quando dois trechos precisam ser donos independentes de cópias próprias do buffer e empréstimo (`&`) não atende ao contrato.',
    },
  ],
  mission: {
    title: 'Prove move × Copy × clone no compilador',
    text: 'Teste em `cargo check` / `cargo run` como o compilador protege variáveis após move.',
    steps: [
      'Crie um exemplo seu com uma `String` (`nome_curso`) e tente passá-la para uma função `exibir(s: String)` seguida de outro `println!` em `main`',
      'Preveja antes de rodar onde vai aparecer `E0382`, depois confirme com `cargo check`',
      'Repita usando um `u32` (mostrando `Copy`) e depois conserte o caso da `String` com `.clone()` (antes da aula de empréstimo)',
    ],
  },
  sources: [
    {
      title: 'Rust Book — O que é Ownership?',
      url: 'https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html',
    },
    {
      title:
        'Crichton, Gray & Krishnamurthi (2023) — Modelo de permissões R/W/O no Rust Book experimental',
      url: 'https://rust-book.cs.brown.edu/ch04-01-what-is-ownership.html',
    },
    {
      title: 'Rust Error Codes — E0382 (borrow of moved value)',
      url: 'https://doc.rust-lang.org/error_codes/E0382.html',
    },
  ],
};
