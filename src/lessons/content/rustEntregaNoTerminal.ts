import type { LessonContent } from '../types';

export const content: LessonContent = {
  revision: 2,
  hook: 'Você já modela dados, trata erros (`Result`/`Option`) e escreve testes. Agora vai fechar o módulo iniciante entregando um programa real de linha de comando (CLI) reproduzível — decompondo `--` no Cargo, `env::args().skip(1)`, `ExitCode`, `eprintln!` e `let ... else` antes de rodar tudo no terminal.',
  sections: [
    {
      id: 'contrato-do-terminal',
      title: 'Escreva exemplos de entrada e saída antes de alterar o código',
      blocks: [
        {
          type: 'text',
          text: 'O contrato desta versão recebe um argumento inteiro sem sinal. Com `20`, mostre as aulas de até 20 minutos em ordem. Com `0`, mostre uma mensagem de resultado vazio nesta amostra. Use uma mensagem de uso e um status de falha quando o argumento estiver ausente ou inválido. Esses exemplos dizem o que a pessoa vai verificar na entrega.',
        },
        {
          type: 'table',
          caption: 'Casos para executar com a amostra da aula',
          head: ['Comando', 'Resultado esperado'],
          rows: [
            ['`cargo run -- 20`', 'Vetores, depois Modelagem, um título por linha'],
            ['`cargo run -- 0`', 'Nenhuma aula cabe nesse limite.'],
            ['`cargo run -- abc`', 'Mensagem de uso na saída de erro e status de falha'],
          ],
        },
        {
          type: 'quiz',
          activityId: 'resultado-em-ordem',
          question: 'Qual verificação confirma que a saída respeita a ordem original?',
          options: [
            {
              text: 'Conferir a sequência completa dos títulos na saída.',
              correct: true,
              feedback:
                'Uma comparação da sequência identifica tanto itens trocados de posição quanto itens faltando.',
            },
            {
              text: 'Conferir apenas a quantidade de linhas.',
              feedback: 'Duas saídas com posições trocadas podem ter a mesma quantidade de linhas.',
            },
          ],
        },
      ],
    },
    {
      id: 'adaptador-de-terminal',
      title: 'Desmontando `env::args`, `--`, `let ... else`, `eprintln!` e `ExitCode`',
      blocks: [
        {
          type: 'text',
          text: 'Antes de compilar `src/main.rs`, veja cada peça da fronteira CLI (sem atalhos avançados ainda — os métodos de iteradores em cadeia ficarão para o módulo intermediário):\n- **`use std::{env, process::ExitCode};`**: chaves `{...}` agrupam duas importações vindas de `std` em uma única linha.\n- **`--` em `cargo run -- 20`**: avisa onde terminam as opções do Cargo e começam os argumentos entregues ao seu programa.\n- **`env::args().skip(1)`**: `env::args()` entrega o nome do executável como item 0; `.skip(1)` pula o item 0 e deixa só o que o usuário digitou.\n- **`let ... else`**: tenta casar um padrão (aqui `(Some(limite), None)`, isto é: exatamente 1 argumento válido e nenhum extra); se não bater, entra no bloco `else { ... }` **obrigado** a retornar ou sair da função.\n- **`eprintln!(...)` + `ExitCode::FAILURE`**: `eprintln!` envia a mensagem de erro para `stderr` (separada da saída útil `stdout`), e retornar `ExitCode::FAILURE` devolve código de saída diferente de `0` para o terminal e pipelines.\n- **`selecionar(aulas, limite)`**: mantém a regra num laço `for` explícito e testável com entrada e saída emprestadas (`&[Aula]` → `Vec<&Aula>`).',
        },
        {
          type: 'anatomy',
          caption: 'Anatomia da separação entre entrada CLI (main) e regra pura (selecionar)',
          language: 'rust',
          parts: [
            {
              text: 'use std::{env, process::ExitCode};\n\n',
              label: 'Importação agrupada',
              note: 'Traz `env` para ler argumentos e `ExitCode` para devolver status `0` ou falha.',
            },
            {
              text: 'fn selecionar(aulas: &[Aula], limite: u32) -> Vec<&Aula> {\n    let mut encontradas = Vec::new();\n    for aula in aulas {\n        if aula.minutos <= limite {\n            encontradas.push(aula);\n        }\n    }\n    encontradas\n}\n\n',
              label: 'Regra de negócio pura e legível',
              note: 'Usa laço `for` já visto nas aulas anteriores: fácil de depurar e testar isoladamente.',
            },
            {
              text: 'let mut argumentos = env::args().skip(1);\n',
              label: 'Argumentos após o executável',
              note: '`.next()` devolve `Option<String>` com o próximo argumento ou `None` se faltou.',
            },
            {
              text: 'let (Some(limite), None) = (limite, argumentos.next()) else {\n    eprintln!("Uso: catalogo <limite em minutos>");\n    return ExitCode::FAILURE;\n};',
              label: 'Validação com `let ... else`',
              note: 'Exige exatamente 1 número válido e nenhum argumento sobrando; em qualquer falha escreve em `stderr` e devolve status de erro.',
            },
          ],
        },
        {
          type: 'reveal',
          question:
            'Previsão PRIMM antes de executar: se você rodar `cargo run -- 20 30` (passando dois números em vez de um), o programa usa o 20 e ignora o 30 ou entra no `else` com mensagem de uso e status de falha?',
          answer:
            'Entra no `else` e devolve `ExitCode::FAILURE`! Porque `argumentos.next()` devolve `Some("30")`, que **não** casa com `(Some(limite), None)`. Validar argumentos extras evita silenciar erros de digitação do usuário.',
        },
        {
          type: 'code',
          language: 'rust',
          caption: 'Programa completo em src/main.rs usando apenas recursos deste módulo',
          code: `use std::{env, process::ExitCode};

struct Aula {
    titulo: &'static str,
    minutos: u32,
}

fn selecionar(aulas: &[Aula], limite: u32) -> Vec<&Aula> {
    let mut encontradas = Vec::new();
    for aula in aulas {
        if aula.minutos <= limite {
            encontradas.push(aula);
        }
    }
    encontradas
}

fn main() -> ExitCode {
    let mut argumentos = env::args().skip(1);
    let primeiro = argumentos.next();
    let limite = match primeiro {
        Some(texto) => texto.trim().parse::<u32>().ok(),
        None => None,
    };
    let (Some(limite), None) = (limite, argumentos.next()) else {
        eprintln!("Uso: catalogo <limite em minutos>");
        return ExitCode::FAILURE;
    };

    let aulas = [
        Aula { titulo: "Vetores", minutos: 12 },
        Aula { titulo: "Modelagem", minutos: 20 },
        Aula { titulo: "Testes", minutos: 30 },
    ];
    let resultado = selecionar(&aulas, limite);
    if resultado.is_empty() {
        println!("Nenhuma aula cabe nesse limite.");
    }
    for aula in resultado {
        println!("{}", aula.titulo);
    }
    ExitCode::SUCCESS
}`,
        },
        {
          type: 'text',
          text: 'No `match primeiro`, tentamos converter apenas se o primeiro argumento existe; `.ok()` transforma o `Result<u32, _>` do `.parse::<u32>()` em `Option<u32>` (descartando o detalhe técnico do parse porque a CLI mostra a mesma mensagem de uso). Depois `let (Some(limite), None)` garante exatamente 1 número válido.',
        },
        {
          type: 'fill',
          activityId: 'argumento-numero',
          prompt: 'Complete a conversão para aceitar um inteiro sem sinal.',
          language: 'rust',
          template: 'let limite = texto.parse::<[[u32]]>();',
          explanation:
            '`u32` representa os números inteiros sem sinal aceitos pelo contrato deste programa.',
        },
      ],
    },
    {
      id: 'revisao-e-regressao',
      title: 'Prove os critérios com cargo test e deixe um roteiro reproduzível',
      blocks: [
        {
          type: 'text',
          text: 'Nos testes de regressão abaixo, cole após `main` e rode `cargo test`. Repare que escrevemos um pequeno laço `for` para montar `titulos: Vec<&str>` — mantendo tudo dentro dos recursos estudados neste módulo antes dos adaptadores funcionais do módulo intermediário.',
        },
        {
          type: 'code',
          language: 'rust',
          caption: 'Acrescente estes testes ao fim de src/main.rs',
          code: `#[test]
fn preserva_a_ordem_e_inclui_o_limite() {
    let aulas = [
        Aula { titulo: "A", minutos: 20 },
        Aula { titulo: "B", minutos: 12 },
        Aula { titulo: "C", minutos: 21 },
    ];
    let selecionadas = selecionar(&aulas, 20);
    let mut titulos = Vec::new();
    for aula in selecionadas {
        titulos.push(aula.titulo);
    }
    assert_eq!(titulos, vec!["A", "B"]);
}

#[test]
fn lista_vazia_devolve_lista_vazia() {
    assert!(selecionar(&[], 20).is_empty());
}`,
        },
        {
          type: 'text',
          text: 'Rode `cargo fmt --check` para detectar diferenças de formatação. Rode `cargo test` para conferir a regra e use a tabela para verificar a interface. Num README curto, anote os comandos, a saída esperada e que a amostra está fixa no código. Peça a alguém para reproduzir usando só esse roteiro.',
        },
        {
          type: 'quiz',
          activityId: 'regressao-de-limite',
          question:
            'Qual mudança seria detectada pelo primeiro teste mesmo que o programa compilasse?',
          options: [
            {
              text: 'Trocar `<=` por `<` no filtro.',
              correct: true,
              feedback:
                'A aula A tem exatamente 20 minutos. Com <, a sequência observada perderia esse título.',
            },
            {
              text: 'Renomear a variável `limite` em toda a função.',
              feedback:
                'A renomeação consistente preserva a mesma comparação e a mesma sequência retornada.',
            },
          ],
        },
        {
          type: 'order',
          activityId: 'roteiro-da-entrega',
          prompt: 'Ordene o roteiro de verificação da entrega.',
          items: [
            'Escrever os exemplos que definem o aceite',
            'Rodar os testes da função e as chamadas do terminal',
            'Registrar comandos e saídas observadas para a revisão',
          ],
          explanation:
            'Os critérios guiam a verificação. Na revisão, outra pessoa consegue conferir a mesma evidência.',
        },
      ],
    },
  ],
  recap: [
    'Separo a interface de terminal da regra de filtro.',
    'Verifico resultados, mensagens e status com entradas controladas.',
    'Registro comandos e critérios para que outra pessoa reproduza a entrega.',
  ],
  cards: [
    {
      id: 'argumentos',
      front: 'O que o -- separa em cargo run -- 20?',
      back: 'Os argumentos de Cargo dos argumentos do programa.',
    },
    {
      id: 'falha',
      front: 'Como a CLI sinaliza argumento inválido?',
      back: 'Escreve a mensagem de uso em stderr com eprintln! e retorna ExitCode::FAILURE.',
    },
    {
      id: 'ordem',
      front: 'Por que comparar o vetor de títulos inteiro?',
      back: 'Para verificar conteúdo, quantidade e ordem em uma única expectativa.',
    },
    {
      id: 'roteiro',
      front: 'O que anotar para outra pessoa reproduzir a entrega?',
      back: 'Comandos de execução e teste, dados usados, saídas esperadas e limitações.',
    },
  ],
  mission: {
    title: 'Entregue o filtro para quem pediu a mudança',
    text: 'No módulo Fundamentos de Rust, abra a missão Sua primeira entrega no terminal. Use os títulos do pedido e verifique o limite exato e a lista vazia.',
    steps: [
      'Formate o código e rode os testes. Confirme a sequência de títulos solicitada pela estudante.',
      'Volte à trilha para registrar a prática. Na missão, anote comandos, resultados e onde o filtro aplica a regra.',
    ],
  },
  sources: [
    {
      title: 'Rust Book — argumentos de linha de comando',
      url: 'https://doc.rust-lang.org/book/ch12-01-accepting-command-line-arguments.html',
    },
    {
      title: 'Rust Book — testes',
      url: 'https://doc.rust-lang.org/book/ch11-01-writing-tests.html',
    },
  ],
};
