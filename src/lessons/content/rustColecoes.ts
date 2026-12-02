import type { LessonContent } from '../types';

export const content: LessonContent = {
  revision: 2,
  hook: 'Na tela do catálogo, a ordem de cadastro importa (`Vec`). Para encontrar uma aula pelo ID sem varrer a lista inteira, o que importa é uma chave (`HashMap`). Antes do código, você vai entender tuplas, o sufixo numérico `7_u32`, `if let`, `_`, formatação `{:?}` e `&chave` no mapa.',
  sections: [
    {
      id: 'vetor-em-ordem',
      title: 'Vetores, tuplas `(u32, &str)`, sufixo `7_u32` e `if let`',
      blocks: [
        {
          type: 'text',
          text: 'Cinco recursos pequenos aparecem juntos neste exemplo — confira o papel de cada um antes de ler:\n- **Tupla `(7_u32, "Cargo")`**: par fixo que agrupa valores de tipos diferentes sem precisar criar uma `struct` nova.\n- **Sufixo `7_u32`**: o `_u32` colado no número diz ao compilador que aquele literal é explicitamente `u32` (o sublinhado apenas melhora leitura).\n- **`for (id, titulo) in &aulas`**: o padrão entre parênteses já **desestrutura** cada tupla emprestada em duas variáveis (`id` e `titulo`).\n- **`if let Some((_, titulo)) = aulas.get(0)`**: quando você só se importa com **um** caso do `Option` (e quer ignorar `None`), `if let` substitui um `match` inteiro; o `_` descarta o primeiro campo (ID) da tupla porque só `titulo` será impresso.',
        },
        {
          type: 'anatomy',
          caption: 'Anatomia de tupla, sufixo numérico e desestruturação com `if let`',
          language: 'rust',
          parts: [
            {
              text: 'let mut aulas = vec![(7_u32, "Cargo")];\n',
              label: 'Vetor de tuplas `(u32, &str)`',
              note: '`7_u32` fixa o tipo do primeiro campo; o segundo infere `&str`.',
            },
            {
              text: 'aulas.push((42, "Empréstimos"));\n',
              label: 'Adiciona ao fim (`push`)',
              note: 'Agora o vetor tem índice 0 (`(7, "Cargo")`) e índice 1 (`(42, "Empréstimos")`).',
            },
            {
              text: 'if let Some((_, titulo)) = aulas.get(0) {\n    println!("Primeira: {titulo}");\n}',
              label: 'Padrão `if let` + wildcard `_`',
              note: '`aulas.get(0)` retorna `Option<&(u32, &str)>`. `(_, titulo)` ignora o ID com `_` e extrai o título.',
            },
          ],
        },
        {
          type: 'code',
          language: 'rust',
          caption: 'Insira uma aula e confira a primeira posição por índice',
          code: `fn main() {
    let mut aulas = vec![(7_u32, "Cargo")];
    aulas.push((42, "Empréstimos"));
    for (id, titulo) in &aulas {
        println!("{id}: {titulo}");
    }
    if let Some((_, titulo)) = aulas.get(0) {
        println!("Primeira: {titulo}");
    }
}`,
          output: '7: Cargo\n42: Empréstimos\nPrimeira: Cargo',
        },
        {
          type: 'quiz',
          activityId: 'id-e-posicao',
          question: 'No exemplo, que valor você passa a `get` para ler a aula de ID 42?',
          options: [
            {
              text: '1, a posição da segunda aula.',
              correct: true,
              feedback: 'O segundo item está na posição 1. O ID 42 está guardado no próprio item.',
            },
            {
              text: '42, o ID registrado na segunda aula.',
              feedback:
                '`Vec::get` interpreta o argumento como posição. Neste vetor só existem as posições 0 e 1.',
            },
          ],
        },
      ],
    },
    {
      id: 'busca-por-id',
      title: 'Busca sequencial, `for &(id, titulo)` e formatação Debug `{:?}`',
      blocks: [
        {
          type: 'text',
          text: 'Para inspecionar um `Option<&str>` ou uma coleção direto em `println!`, `{}` sozinho não basta porque esses tipos são para exibição de desenvolvimento (*Debug*), não texto simples de usuário final. Por isso escrevemos `{:?}` — ele imprime `Some("Cargo")` ou `None` legíveis. E no laço `for &(id, titulo) in aulas`, o `&` extrai cópias dos valores `u32` e `&\'static str` de dentro da fatia emprestada sem manter referências duplas.',
        },
        {
          type: 'code',
          language: 'rust',
          caption: 'Encontre pelo campo ID, mesmo quando ele está fora de ordem',
          code: `fn buscar(aulas: &[(u32, &'static str)], procurado: u32) -> Option<&'static str> {
    for &(id, titulo) in aulas {
        if id == procurado {
            return Some(titulo);
        }
    }
    None
}

fn main() {
    let aulas = [(42, "Empréstimos"), (7, "Cargo")];
    println!("{:?}", buscar(&aulas, 7));
    println!("{:?}", buscar(&aulas, 99));
}`,
          output: 'Some("Cargo")\nNone',
        },
        {
          type: 'text',
          text: "No exemplo, `'static` indica que os títulos são literais disponíveis durante a execução inteira. O vetor pode guardar Strings do catálogo real e a busca pode devolver uma referência válida enquanto o catálogo estiver emprestado.",
        },
        {
          type: 'fill',
          activityId: 'retornar-quando-encontrar',
          language: 'rust',
          prompt: 'Complete o retorno para a primeira aula que tem o ID procurado.',
          template: 'if id == procurado {\n    return [[Some]](titulo);\n}',
          explanation:
            '`Some` representa o título encontrado. `return` encerra a busca nesse ponto.',
        },
        {
          type: 'quiz',
          activityId: 'busca-vazia',
          question: 'O que a função retorna ao procurar qualquer ID em uma lista vazia?',
          options: [
            {
              text: '`None`',
              correct: true,
              feedback: 'O corpo do laço roda zero vezes e a função chega ao caso de ausência.',
            },
            {
              text: '`Some("")`',
              feedback:
                'Uma string vazia contaria como um título presente. O algoritmo retorna None porque não encontrou item algum.',
            },
          ],
        },
      ],
    },
    {
      id: 'indice-por-chave',
      title: 'Use HashMap<K, V>, .insert() e .get(&chave)',
      blocks: [
        {
          type: 'text',
          text: '`use std::collections::HashMap;` importa a tabela hash da biblioteca padrão. Diferente do `Vec` (indexado por posição `0, 1, ...`), o `HashMap<K, V>` associa uma **chave** `K` a um **valor** `V`. Note dois detalhes:\n- **`get(&7)` pede referência `&K`**: em mapas genéricos (que podem ter chaves grandes como `String`), `.get` empresta a chave para não tomar posse dela — mesmo com número `7`.\n- **`insert(chave, valor)`**: se a chave já existir, substitui o valor antigo e devolve `Some(valor_antigo)`. `{titulo_anterior:?}` usa a sintaxe abreviada com Debug.',
        },
        {
          type: 'code',
          language: 'rust',
          caption: 'Observe o efeito de inserir a mesma chave duas vezes',
          code: `use std::collections::HashMap;

fn main() {
    let mut por_id = HashMap::from([(7_u32, "Cargo"), (42, "Empréstimos")]);
    let titulo_anterior = por_id.insert(7, "Projetos com Cargo");
    println!("Antes: {titulo_anterior:?}");
    println!("Agora: {:?}", por_id.get(&7));
    println!("Quantidade: {}", por_id.len());
}`,
          output: 'Antes: Some("Cargo")\nAgora: Some("Projetos com Cargo")\nQuantidade: 2',
        },
        {
          type: 'classify',
          activityId: 'colecao-certa',
          prompt: 'Associe cada necessidade à maneira direta de atendê-la.',
          buckets: ['Sequência em Vec', 'Chaves em HashMap'],
          items: [
            { text: 'Exibir os itens na ordem em que chegaram', bucket: 0 },
            { text: 'Consultar repetidamente o título pela chave ID', bucket: 1 },
            { text: 'Acessar a segunda aula na ordem de cadastro', bucket: 0 },
          ],
          explanation:
            'O vetor conserva a ordem da lista. O mapa oferece buscas por chave sem definir uma ordem de iteração.',
        },
      ],
    },
  ],
  recap: [
    'Separo posição no vetor e ID de negócio.',
    'Faço uma busca que trata a ausência com Option.',
    'Escolho entre percorrer a sequência e manter uma estrutura para consultas por chave.',
  ],
  cards: [
    { id: 'posicao', front: 'Qual posição tem o primeiro item em Vec?', back: 'A posição zero.' },
    { id: 'nenhum', front: 'O que Vec::get devolve para um índice fora do vetor?', back: 'None.' },
    {
      id: 'chave',
      front: 'O que acontece ao repetir uma chave em HashMap::insert?',
      back: 'O valor anterior é substituído e devolvido em Some.',
    },
    {
      id: 'ordem',
      front: 'Qual coleção mantém ordem de chegada neste exemplo?',
      back: 'O Vec preenchido com push.',
    },
  ],
  mission: {
    title: 'Mostre o catálogo e encontre uma aula',
    text: 'Cadastre três IDs fora de ordem e preserve a ordem de chegada ao listar.',
    steps: [
      'Procure um ID presente e outro ausente com a função de busca.',
      'Tente inserir duas vezes o mesmo ID num HashMap e explique como detectaria uma duplicata antes de alterar os dados.',
    ],
  },
  sources: [
    { title: 'Rust Book — vetores', url: 'https://doc.rust-lang.org/book/ch08-01-vectors.html' },
    { title: 'Rust Book — mapas', url: 'https://doc.rust-lang.org/book/ch08-03-hash-maps.html' },
  ],
};
