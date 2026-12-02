import type { LessonContent } from '../types';

export const content: LessonContent = {
  revision: 2,
  hook: 'Agora que você domina ownership e empréstimos (`&`), vai modelar o catálogo com `struct`, `enum` e `match`, retornar referências emprestadas em `Vec<&Aula>` e comprovar os contratos automatizados com `#[test]` e `assert_eq!`.',
  sections: [
    {
      id: 'dados-do-catalogo',
      title: 'Modele uma aula com struct, enum, match e vec!',
      blocks: [
        {
          type: 'text',
          text: 'Veja os 4 elementos que montam o modelo antes de olhar o programa completo:\n- **`enum Estado { Pendente, Estudada }`**: lista alternativas fixas e mutuamente exclusivas — um valor só pode ser uma das variantes.\n- **`struct Aula { titulo: String, minutos: u32, estado: Estado }`**: agrupa campos nomeados de tipos diferentes em um tipo próprio.\n- **`vec![ ... ]`**: macro (com `!`) que cria um `Vec` (vetor dinâmico na memória que pode crescer, diferente de arrays fixos).\n- **`match valor { Variante => resultado, ... }`**: parecido com `if`, mas obriga a cobrir **todas** as variantes do `enum` (ou o compilador barra antes de rodar!).\nRepare também em `for aula in &aulas`: o `&` antes de `aulas` empresta o vetor em vez de mover os itens para dentro do laço.',
        },
        {
          type: 'anatomy',
          caption: 'Anatomia da modelagem e leitura sem mover o catálogo',
          language: 'rust',
          parts: [
            {
              text: 'enum Estado { Pendente, Estudada }\nstruct Aula { titulo: String, minutos: u32, estado: Estado }\n\n',
              label: 'Definição do `enum` e da `struct`',
              note: 'Descreve os formatos; ainda não aloca nenhuma aula na memória.',
            },
            {
              text: 'let aulas = vec![ ... ];\n',
              label: 'Macro `vec!`',
              note: 'Cria um `Vec<Aula>` com os dois registros iniciais.',
            },
            {
              text: 'for aula in &aulas {\n    ',
              label: 'Iteração emprestada (`&aulas`)',
              note: 'Cada `aula` é `&Aula` (referência); sem o `&`, `aulas` seria movida e consumida pelo laço.',
            },
            {
              text: 'let situacao = match aula.estado {\n        Estado::Pendente => "a estudar",\n        Estado::Estudada => "estudada",\n    };',
              label: '`match` exaustivo sobre o `enum`',
              note: 'Cada braço usa `=>`; se adicionarmos uma 3ª variante em `Estado`, o compilador avisa todo `match` desatualizado.',
            },
          ],
        },
        {
          type: 'code',
          language: 'rust',
          caption: 'Um catálogo pequeno com enum Estado, struct Aula e match',
          code: `enum Estado {
    Pendente,
    Estudada,
}

struct Aula {
    titulo: String,
    minutos: u32,
    estado: Estado,
}

fn main() {
    let aulas = vec![
        Aula { titulo: String::from("Cargo"), minutos: 15, estado: Estado::Pendente },
        Aula { titulo: String::from("Tipos"), minutos: 20, estado: Estado::Estudada },
    ];
    for aula in &aulas {
        let situacao = match aula.estado {
            Estado::Pendente => "a estudar",
            Estado::Estudada => "estudada",
        };
        println!("{} ({} min): {situacao}", aula.titulo, aula.minutos);
    }
}`,
          output: 'Cargo (15 min): a estudar\nTipos (20 min): estudada',
        },
        {
          type: 'classify',
          activityId: 'modelagem-do-catalogo',
          prompt: 'Associe cada tipo ao seu papel no catálogo.',
          buckets: ['Reúne campos', 'Define alternativas', 'Guarda vários valores do mesmo tipo'],
          items: [
            { text: '`struct Aula`', bucket: 0 },
            { text: '`enum Estado`', bucket: 1 },
            { text: '`Vec<Aula>`', bucket: 2 },
          ],
          explanation:
            'Uma aula reúne campos, o estado de cada aula vem das variantes do enum e o vetor guarda várias aulas.',
        },
      ],
    },
    {
      id: 'filtrar-catalogo',
      title: 'Filtre o vetor sem consumir o catálogo',
      blocks: [
        {
          type: 'text',
          text: '`Vec<Aula>` é uma coleção que pode crescer. A função recebe `&[Aula]`, uma visão emprestada de uma sequência de aulas. Passe `&aulas` para continuar usando o vetor no chamador. A função monta um vetor de referências às aulas que cabem. Essas referências só podem ser usadas enquanto os dados emprestados forem válidos.',
        },
        {
          type: 'code',
          language: 'rust',
          caption: 'src/main.rs para praticar o filtro antes dos testes',
          code: `struct Aula {
    titulo: String,
    minutos: u32,
}

fn selecionar(aulas: &[Aula], limite: u32) -> Vec<&Aula> {
    let mut selecionadas = Vec::new();
    for aula in aulas {
        if aula.minutos <= limite {
            selecionadas.push(aula);
        }
    }
    selecionadas
}

fn main() {
    let aulas = vec![
        Aula { titulo: String::from("Cargo"), minutos: 15 },
        Aula { titulo: String::from("Tipos"), minutos: 20 },
        Aula { titulo: String::from("Testes"), minutos: 35 },
    ];
    for aula in selecionar(&aulas, 20) {
        println!("{}", aula.titulo);
    }
}`,
          output: 'Cargo\nTipos',
        },
        {
          type: 'text',
          text: '`Vec::new()` cria a saída vazia e `mut` permite alterá-la com `push`. Cada aula é examinada na ordem em que chegou. Uma entrada vazia mantém a saída vazia, pois o corpo do laço roda zero vezes.',
        },
        {
          type: 'fill',
          activityId: 'emprestar-a-lista',
          language: 'rust',
          prompt: 'Complete a chamada para emprestar o vetor ao filtro.',
          template: 'let curtas = selecionar([[&aulas]], 20);',
          explanation:
            '`&aulas` empresta o vetor. Rust permite usar essa referência como a fatia `&[Aula]` que a função espera.',
        },
      ],
    },
    {
      id: 'testar-contrato',
      title: 'Atributo #[test], assert_eq!, assert! e .as_str()',
      blocks: [
        {
          type: 'text',
          text: 'Entenda cada elemento dos testes antes de adicioná-los ao fim de `src/main.rs`:\n- **`#[test]`**: um **atributo** colocado acima da função avisando ao `cargo test` para rodá-la como teste unitário (o `cargo run` ignora funções de teste!).\n- **`assert_eq!(obs, esperado)` e `assert!(condicao)`**: macros de asserção; se os dois lados divergirem ou a condição for `false`, o teste falha indicando linha e valores.\n- **Por que `resultado[0].titulo.as_str()`?**: `titulo` é `String`, enquanto `"Tipos"` é `&str`. A macro `assert_eq!` exige que ambos os lados tenham exatamente o **mesmo tipo** — `.as_str()` devolve uma visão `&str` da `String` para comparar direto com `"Tipos"`.',
        },
        {
          type: 'reveal',
          question:
            'Previsão PRIMM antes de rodar `cargo test`: se alterarmos `<=` para `<` dentro de `selecionar` e deixarmos o limite em `20`, qual dos dois testes abaixo falha e qual continua passando?',
          answer:
            '`inclui_o_limite` falha porque a aula de `20` minutos deixa de entrar (`resultado.len()` cai de `1` para `0`), enquanto `aceita_catalogo_vazio` continua passando porque entrada vazia retorna vazio em ambos.',
        },
        {
          type: 'code',
          language: 'rust',
          caption: 'Acrescente estes testes ao fim de src/main.rs e rode cargo test',
          code: `#[test]
fn inclui_o_limite() {
    let aulas = [
        Aula { titulo: String::from("Tipos"), minutos: 20 },
        Aula { titulo: String::from("Testes"), minutos: 21 },
    ];
    let resultado = selecionar(&aulas, 20);
    assert_eq!(resultado.len(), 1);
    assert_eq!(resultado[0].titulo.as_str(), "Tipos");
}

#[test]
fn aceita_catalogo_vazio() {
    assert!(selecionar(&[], 20).is_empty());
}`,
        },
        {
          type: 'text',
          text: 'Experimente trocar `<=` por `<` em `selecionar`. Rode `cargo test` e procure o nome do teste que falhou. O resultado esperado registra a regra “até 20 minutos”. Restaure o operador e rode os testes de novo. A passagem de falha para sucesso mostra o efeito da mudança.',
        },
        {
          type: 'quiz',
          activityId: 'teste-que-pega-o-erro',
          question: 'Qual teste falha se `selecionar` usar `<` com limite 20?',
          options: [
            {
              text: '`inclui_o_limite`',
              correct: true,
              feedback:
                'Com `<`, a aula de 20 minutos fica de fora e o tamanho será zero. O teste esperava uma aula.',
            },
            {
              text: '`aceita_catalogo_vazio`',
              feedback:
                'Sem itens na entrada, o filtro devolve um vetor vazio com ambos os operadores.',
            },
            {
              text: 'Os dois testes',
              feedback:
                'Verifique o efeito onde há um valor igual ao limite. A lista vazia continua vazia.',
            },
          ],
        },
        {
          type: 'order',
          activityId: 'ordem-do-teste',
          prompt: 'Ordene as etapas do teste que verifica o limite de tempo.',
          items: [
            'Preparar uma aula de 20 minutos e outra de 21',
            'Chamar selecionar com limite 20',
            'Conferir o tamanho da saída e o título retornado',
          ],
          explanation:
            'Dados controlados permitem prever a saída. Depois da chamada, confira se o valor retornado satisfaz a regra.',
        },
      ],
    },
  ],
  recap: [
    'Uma struct reúne os campos de uma aula e um enum lista seus estados possíveis.',
    'O filtro lê uma fatia emprestada e devolve as aulas encontradas na ordem da entrada.',
    'Testes para o limite exato e para a lista vazia demonstram partes diferentes do contrato.',
  ],
  cards: [
    {
      id: 'struct',
      front: 'Para que serve uma struct?',
      back: 'Para guardar campos nomeados e tipados em um único valor.',
    },
    {
      id: 'enum',
      front: 'Para que servem enum e match juntos?',
      back: 'O enum define as variantes e match escolhe o que fazer para cada uma.',
    },
    {
      id: 'fatia',
      front: 'O que significa &[Aula] na assinatura?',
      back: 'É uma fatia emprestada. A função consegue ler uma sequência de aulas sem tomar posse do vetor de origem.',
    },
    {
      id: 'contrato',
      front: 'Quais entradas demonstram o limite e a ausência de dados?',
      back: 'Uma aula de exatamente 20 minutos para o limite inclusivo e uma lista vazia.',
    },
  ],
  mission: {
    title: 'Amplie o catálogo e confira o filtro',
    text: 'Acrescente uma aula de exatamente 20 minutos. Confira que ela aparece na mesma posição relativa às outras selecionadas.',
    steps: [
      'Rode o projeto e registre a sequência de títulos antes e depois de acrescentar a nova aula.',
      'Execute `cargo test` e anote a comprovação para os casos de limite exato e de lista vazia.',
    ],
  },
  sources: [
    {
      title: 'Rust Book — structs',
      url: 'https://doc.rust-lang.org/book/ch05-01-defining-structs.html',
    },
    {
      title: 'Rust Book — enums',
      url: 'https://doc.rust-lang.org/book/ch06-01-defining-an-enum.html',
    },
    { title: 'Rust Book — vetores', url: 'https://doc.rust-lang.org/book/ch08-01-vectors.html' },
    {
      title: 'Rust Book — testes',
      url: 'https://doc.rust-lang.org/book/ch11-01-writing-tests.html',
    },
  ],
};
