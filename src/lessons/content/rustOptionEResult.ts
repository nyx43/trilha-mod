import type { LessonContent } from '../types';

export const content: LessonContent = {
  revision: 2,
  hook: "Rust não tem `null` nem exceções invisíveis. Quando um dado pode faltar (`Option<T>`) ou uma operação pode falhar (`Result<T, E>`), o compilador obriga você a tratar os dois casos. Antes de ler códigos com turbofish (`::<u32>`), `|_|`, `&'static str` e `?`, você vai desmontar cada símbolo.",
  sections: [
    {
      id: 'ausencia-com-option',
      title: 'Represente a ausência de um valor com Option<T>',
      blocks: [
        {
          type: 'text',
          text: 'Em outras linguagens, acessar um item ausente retorna `null`/`undefined` e pode quebrar mais tarde. Em Rust, `Option<T>` é um `enum` com apenas duas variantes:\n- **`Some(valor)`**: encontrou ou existe um dado do tipo `T` ali dentro;\n- **`None`**: está ausente (ex.: primeira aula de uma fatia vazia).\nMétodos seguros como `.first()` retornam `Option<&u32>`: o compilador não deixa você somar nem imprimir direto sem passar por `match` (ou `if let`) cobrindo o caso `None`.',
        },
        {
          type: 'reveal',
          question:
            'Previsão PRIMM antes de executar: na chamada `mostrar_primeira(&[]);` passando uma fatia vazia, o programa quebra por índice inválido ou imprime `Catálogo vazio`?',
          answer:
            'Imprime `Catálogo vazio` sem quebrar! `duracoes.first()` devolve `None` em listas vazias em vez de acessar índice `0` diretamente.',
        },
        {
          type: 'code',
          language: 'rust',
          caption: 'A mesma função trata fatias preenchidas (`Some`) e vazias (`None`)',
          code: `fn mostrar_primeira(duracoes: &[u32]) {
    match duracoes.first() {
        Some(minutos) => println!("Primeira aula: {minutos} minutos"),
        None => println!("Catálogo vazio"),
    }
}

fn main() {
    mostrar_primeira(&[15, 20]);
    mostrar_primeira(&[]);
}`,
          output: 'Primeira aula: 15 minutos\nCatálogo vazio',
        },
        {
          type: 'fill',
          activityId: 'tratar-nenhum-valor',
          language: 'rust',
          prompt: 'Complete o braço de match para a lista vazia.',
          template:
            'match duracoes.first() {\n    Some(minutos) => println!("{minutos}"),\n    [[None]] => println!("Catálogo vazio"),\n}',
          explanation: '`None` é a variante de Option que representa ausência.',
        },
      ],
    },
    {
      id: 'falha-com-result',
      title: 'Devolva o motivo de uma falha',
      blocks: [
        {
          type: 'text',
          text: '`Result<T, E>` representa sucesso com `Ok(valor)` e falha com `Err(erro)`. Em `parse::<u32>()`, a conversão pode falhar se o texto não representar um valor aceito pelo tipo. Um `match` na borda do programa transforma o erro em mensagem para a pessoa.',
        },
        {
          type: 'classify',
          activityId: 'escolher-retorno',
          prompt: 'Escolha o tipo de retorno que representa o contrato de cada operação.',
          buckets: [
            '`Option` para presença ou ausência',
            '`Result` para sucesso ou falha descrita',
          ],
          items: [
            { text: 'Consultar a primeira aula sem exigir que a lista tenha itens', bucket: 0 },
            { text: 'Converter a duração e informar se o texto é inválido', bucket: 1 },
            { text: 'Procurar um ID e retornar a aula, se encontrada', bucket: 0 },
          ],
          explanation:
            'Use Option quando só importa se há valor. Use Result quando o chamador precisa saber por que a operação falhou.',
        },
        {
          type: 'quiz',
          activityId: 'conversao-falha',
          question: 'Qual variante devolve `"vinte".parse::<u32>()`?',
          options: [
            {
              text: '`Err(...)`',
              correct: true,
              feedback: 'A conversão espera texto numérico e devolve um erro de conversão.',
            },
            {
              text: '`None`',
              feedback: '`parse` devolve `Result`. Para representar a falha, ele usa `Err`.',
            },
          ],
        },
      ],
    },
    {
      id: 'propagar-com-interrogacao',
      title: "Desmontando `::<u32>`, closure `|_|`, `&'static str` e `?`",
      blocks: [
        {
          type: 'text',
          text: 'Antes do próximo exemplo, entenda quatro notações novas peça por peça:\n- **Turbofish `.parse::<u32>()`**: `.parse()` sabe converter texto em vários tipos numéricos. Os dois pontos seguidos de `::<u32>` (apelidado de *turbofish*) dizem explicitamente: "converta este texto para `u32`".\n- **Closure mínima `|_| "..."`**: uma função anônima curta escrita entre barras verticais `|parametro| corpo`. O `_` (*wildcard*) indica "recebo o erro original do `parse`, mas não vou usar o objeto — só troco pela mensagem em português" dentro de `.map_err(...)`.\n- **`&\'static str`**: significa uma fatia de texto literal gravada direto dentro do binário, viva do início ao fim do programa (como `"use um número inteiro sem sinal"`).\n- **Operador `?` (no fim da expressão)**: atalho seguro sobre `Result`: se deu `Ok(valor)`, entrega `valor` para a variável; se deu `Err(erro)`, interrompe a função imediatamente retornando esse `Err` para quem chamou (só funciona em funções que retornam `Result` ou `Option`!).',
        },
        {
          type: 'anatomy',
          caption: 'Anatomia da validação e propagação de erro com `?`',
          language: 'rust',
          parts: [
            {
              text: "fn ler_duracao(entrada: &str) -> Result<u32, &'static str> {\n    ",
              label: 'Contrato de retorno `Result<T, E>`',
              note: "Promete devolver um inteiro `u32` em `Ok`, ou uma mensagem literal fixa (`&'static str`) em `Err`.",
            },
            {
              text: 'let minutos = entrada.trim().parse::<u32>()\n        .map_err(|_| "use um número inteiro sem sinal")?;\n    ',
              label: 'Turbofish + closure + operador `?`',
              note: '`trim()` limpa bordas; `parse::<u32>()` tenta virar `u32`; `map_err(|_| ...)` traduz o erro técnico; `?` devolve `Err(...)` na hora se falhar, ou extrai o número para `minutos`.',
            },
            {
              text: 'if minutos == 0 {\n        return Err("a duração precisa ser maior que zero");\n    }\n    Ok(minutos)\n}',
              label: 'Regra de negócio + retorno `Ok`',
              note: 'Com o número válido em mãos, rejeita `0` com `return Err(...)`; se passar, embrulha `minutos` em `Ok`.',
            },
          ],
        },
        {
          type: 'code',
          language: 'rust',
          caption: 'Converta texto e valide a duração para este cadastro',
          code: `fn ler_duracao(entrada: &str) -> Result<u32, &'static str> {
    let minutos = entrada.trim().parse::<u32>()
        .map_err(|_| "use um número inteiro sem sinal")?;
    if minutos == 0 {
        return Err("a duração precisa ser maior que zero");
    }
    Ok(minutos)
}

fn main() {
    for entrada in [" 20 ", "vinte", "0"] {
        match ler_duracao(entrada) {
            Ok(minutos) => println!("{minutos} min"),
            Err(erro) => println!("Entrada inválida: {erro}"),
        }
    }
}`,
          output:
            '20 min\nEntrada inválida: use um número inteiro sem sinal\nEntrada inválida: a duração precisa ser maior que zero',
        },
        {
          type: 'order',
          activityId: 'processar-uma-duracao-valida',
          prompt: 'Ordene as ações realizadas para uma entrada válida de duração.',
          items: [
            'Remover espaços das bordas',
            'Converter a fatia em u32',
            'Aplicar a regra de duração maior que zero',
            'Entregar o número em Ok',
          ],
          explanation:
            'Primeiro o código resolve a sintaxe da entrada. Com o valor em mãos, ele aplica a regra do cadastro.',
        },
      ],
    },
  ],
  recap: [
    'Uso Option para representar presença ou ausência.',
    'Uso Result para devolver um valor ou um erro.',
    'Propago a falha com ? e deixo o chamador escolher a ação.',
  ],
  cards: [
    {
      id: 'option',
      front: 'Quais são as variantes de Option?',
      back: 'Some para um valor presente e None para ausência.',
    },
    {
      id: 'result',
      front: 'Quais são as variantes de Result?',
      back: 'Ok para sucesso e Err para uma falha com informação.',
    },
    {
      id: 'pergunta',
      front: 'O que ? faz diante de Err?',
      back: 'Encerra aquela função com Err, convertendo o tipo de erro quando necessário.',
    },
    {
      id: 'parse',
      front: 'Por que a função trata a conversão antes de verificar se a duração é maior que zero?',
      back: 'A regra do cadastro precisa de um número válido para fazer a comparação.',
    },
  ],
  mission: {
    title: 'Demonstre a diferença entre falhas',
    text: 'Use a leitura do terminal e a função ler_duracao para validar uma linha.',
    steps: [
      'Rode com `20`, com `0` e com `vinte`. Confirme qual fluxo cada entrada percorreu.',
      'Mostre ao usuário mensagens distintas para texto inválido e para uma duração que viola a regra.',
    ],
  },
  sources: [
    {
      title: 'Rust Book — Option e enums',
      url: 'https://doc.rust-lang.org/book/ch06-01-defining-an-enum.html',
    },
    {
      title: 'Rust Book — Result e propagação de erro',
      url: 'https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html',
    },
  ],
};
