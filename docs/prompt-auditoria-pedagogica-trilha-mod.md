# Prompt para auditoria pedagógica do Trilha Mod

> Modelo reutilizável. Para outra rodada, informe o escopo e o checkout e consulte os resultados das rodadas anteriores. [Guia de aulas](GUIA_PROJETO_DE_AULAS.md) · [Auditoria pedagógica](AUDITORIA_PEDAGOGICA_TRILHA_MOD.md)

Quero que você faça uma auditoria pedagógica completa da minha plataforma de estudos e implemente as correções necessárias no conteúdo e na navegação.

O problema principal é que algumas aulas apresentam códigos e pedem que o aluno os escreva, copie, modifique ou execute sem ensinar suficientemente o que cada elemento significa, como funciona e por que está sendo utilizado.

A plataforma precisa oferecer um caminho realmente acessível a quem nunca programou, além de permitir que quem já conhece o básico avance sem repetir explicações desnecessárias.

O segundo objetivo é ensinar a resolver problemas de trabalho. Quem estuda desenvolvimento, dados, QA, operações ou outra área deve praticar como descobrir uma necessidade, avaliar alternativas, projetar e entregar uma resposta viável e verificar se ela trouxe o resultado esperado para as pessoas e para a organização.

Use o repositório e o conteúdo existente como fonte da verdade. Leia as orientações do projeto, entenda como trilhas, matérias, módulos, aulas e exercícios são armazenados e renderizados e faça as alterações respeitando essa estrutura.

## Antes de começar

1. **Localize a raiz do Trilha Mod.** Neste workspace, ela é `/home/joaovt/Área de trabalho/site estudo/trilhainfo`. Em outro checkout, procure o `package.json` com os comandos `aula` e `release:joint`. Execute os comandos a partir dessa raiz. Rode `git status --short --branch` e confira o diff dos arquivos que vai alterar. Aproveite correções já presentes e preserve as demais alterações locais. O Estudo ES é um projeto vizinho usado como referência.
2. **Use o catálogo atual para dimensionar o trabalho.** Comece pela [lista de aulas](../src/lessons/index.ts), pelos [metadados](../src/lessons/meta), pelo [conteúdo](../src/lessons/content), pelas [trilhas](../src/roadmaps) e pelo [teste de derivação dos cursos](../src/lessons/courses.test.ts). Consulte o [guia de autoria](GUIA_PROJETO_DE_AULAS.md) para aplicar os critérios. Use o [plano geral](../ideias%20futuras.md) para localizar trabalhos relacionados. A tarefa deste prompt é a auditoria pedagógica descrita aqui.
3. **Registre o ponto de partida e trabalhe em lotes retomáveis.** No relatório de auditoria em `docs/`, registre o checkout, a cobertura por aula, os comandos, os resultados e o próximo lote. Quando uma checagem falhar, confira se a falha já existia antes da edição. Ao retomar, consulte esse registro e continue do próximo item pendente. Separe o estado de revisão do estado de implementação e da evidência de teste.

## 1. Objetivo e abrangência

Revise todas as trilhas, cursos, matérias, módulos e aulas que já possuem conteúdo, especialmente os que adicionamos recentemente.

Inclua na revisão:

- Explicações teóricas.
- Exemplos de código.
- Comandos de terminal.
- Instruções de instalação e configuração.
- Atividades guiadas.
- Exercícios e seus enunciados.
- Dicas, respostas e feedbacks.
- Pré-requisitos e sequência de aprendizagem.
- Projetos, simulações, corretores, evidências de habilidade e percurso profissional da primeira aula à entrega.

A auditoria deve cobrir o conteúdo existente de forma rastreável. Rust é um exemplo concreto do problema, mas o pedido se aplica à plataforma inteira.

Diferencie conteúdo publicado, rascunhos e módulos ainda vazios. Registre os módulos vazios no inventário; a prioridade deste trabalho é corrigir o material existente e criar a base compartilhada necessária.

## 2. Faça um inventário e identifique as lacunas

Antes de editar em larga escala, mapeie a organização real do conteúdo e a ordem em que o aluno encontra cada assunto.

Para cada aula ou atividade, identifique:

1. O que o aluno precisa saber antes.
2. Quais conceitos, ferramentas e elementos de sintaxe aparecem pela primeira vez.
3. Onde cada um desses conhecimentos foi efetivamente ensinado.
4. Se a explicação aparece antes de a atividade exigir seu uso.
5. Se o exercício exige algo que ainda não foi apresentado.
6. Se existe um pré-requisito ausente, incorreto ou difícil de localizar.

Considere como lacuna situações como:

- Um elemento aparece no código sem explicação.
- O texto apenas menciona o nome do conceito, mas não ensina seu significado e uso.
- A explicação só aparece depois da atividade que depende dela.
- A aula presume conhecimento de outra linguagem sem declarar isso.
- O material manda “abra o terminal”, “entre na pasta” ou “execute o projeto” sem ensinar essas operações nem indicar onde foram ensinadas.
- Um exercício introduz uma API, um método ou um conceito novo apenas no gabarito.

Mantenha uma matriz de auditoria com, no mínimo:

**Trilha/matéria → módulo → aula/atividade → arquivo ou fonte → conhecimento exigido → explicação existente ou ausente → correção realizada → situação final.**

A busca automatizada pode ajudar a localizar ocorrências, mas a revisão precisa verificar a sequência e a qualidade pedagógica. Encontrar uma palavra em algum arquivo não comprova que o assunto foi ensinado.

Mapeie também por carreira onde cada habilidade profissional é ensinada, praticada e avaliada, desde investigar a necessidade até avaliar o resultado. Registre a tarefa solicitada ao aluno, a evidência produzida, o apoio disponível e as lacunas. Identifique se esse caminho pode ser encontrado a partir da entrada da trilha e por links diretos.

## 3. Regra principal: ensinar antes de exigir

Antes de pedir que o aluno escreva, altere ou execute código, todos os elementos necessários para compreender a atividade precisam estar:

- Explicados naquela sequência de aprendizagem; ou
- Ensinados em um pré-requisito claramente identificado, acessível e pertinente.

Isso inclui conceitos, palavras-chave, nomes especiais, funções, métodos, macros, operadores, delimitadores, tipos, literais, caminhos, ferramentas e comandos de terminal.

Use os nomes corretos para cada categoria. Não trate todos os elementos indistintamente como “comandos”.

Na primeira apresentação relevante de cada elemento, ensine:

1. **O que é:** definição em linguagem simples, introduzindo e explicando os termos técnicos.
2. **Para que serve:** qual problema resolve naquele exemplo.
3. **Como se escreve:** estrutura mínima, posição dos elementos e significado dos símbolos.
4. **Como funciona:** o que acontece quando o programa é compilado ou executado, no nível necessário para aquela aula.
5. **Onde se usa:** situações concretas em que aquilo é útil.
6. **O que pode mudar:** quais nomes ou valores o aluno pode alterar e quais partes têm significado definido pela linguagem.
7. **O que acontece ao mudar:** exemplos pequenos que mostrem consequências observáveis.
8. **Erros comuns:** como reconhecer o problema, entender a mensagem e corrigi-lo.
9. **Alternativas relevantes:** quando existe outra forma adequada de atingir o objetivo, por que escolher uma ou outra e quais diferenças importam.

A profundidade deve ser progressiva. Explique suficientemente o que o aluno precisa entender agora e sinalize os aprofundamentos que virão depois.

Apresente alternativas quando elas ajudam a compreender ou tomar uma decisão. Não invente uma alternativa para cada símbolo nem transforme a primeira aula em uma comparação extensa de recursos avançados.

O ensino precisa conectar os elementos e explicar o comportamento do programa inteiro. Glossários, comentários no código e tabelas de referência podem complementar essa explicação.

## 4. Use a aula de Rust como primeiro caso de correção

Encontrei este exemplo:

```rust
fn main() {
    let titulo = "Introdução ao Rust";
    let minutos: u32 = 15;
    println!("{titulo} dura {minutos} minutos.");
}
```

A aula pede para escrever ou substituir o conteúdo de um arquivo, mas não explica suficientemente elementos como `fn`, `main()`, `{}`, `println!` e outros.

Revise essa aula e ensine, antes da atividade que exige reproduzir o programa:

- `fn`: o que significa e qual é seu papel.
- `main`: por que esse nome aparece e qual é sua relação com o início do programa.
- `()`: o significado dos parênteses nesse contexto.
- `{` e `}`: o que delimitam nesse trecho.
- `let`: sua função e o comportamento relevante das variáveis nesse exemplo.
- `titulo` e `minutos`: o que são esses nomes e como o aluno pode escolhê-los.
- `=`: o que acontece nessa declaração.
- `"Introdução ao Rust"` e `15`: o que esses valores representam.
- `: u32`: o significado da anotação, do tipo e da escolha feita.
- `;`: seu papel nessas linhas, sem ensinar regras universais incorretas.
- `println!`: o que faz, como é utilizado e por que o `!` faz parte dessa forma de uso.
- `"{titulo} dura {minutos} minutos."`: como a mensagem é construída.
- `{titulo}` e `{minutos}` dentro do texto: como se relacionam com os valores e como seu significado difere das chaves que delimitam um bloco.
- A ordem dos acontecimentos e a formação da saída final.

Distinga definição de função, ponto de entrada e chamada. Explique corretamente a diferença relevante entre macro e função, com profundidade adequada a um iniciante.

Explique também:

- O que é o arquivo `src/main.rs`.
- Onde ele fica e como abri-lo.
- O que o aluno deve editar.
- Como executar o exemplo.
- Onde a saída aparecerá.
- O significado dos comandos de terminal utilizados.
- Como reconhecer e corrigir um erro simples.

Apresente o exemplo em passos pequenos, mostrando o que foi acrescentado e por quê. Depois, proponha uma alteração guiada e uma atividade curta de compreensão.

Confira também a identificação da linguagem nos blocos de código e no destaque de sintaxe.

Use essa correção como referência de qualidade para as demais aulas, sem transformar a estrutura específica de Rust em um modelo obrigatório para todas as matérias.

Mantenha esta aula como primeiro piloto editorial. Nos módulos de ownership e empréstimos, aproveite o erro de uso após transferência de posse. Mostre, linha por linha, quem pode usar, ler ou alterar o valor. Peça uma previsão antes de rodar `cargo check` e uma correção em caso novo. Inclua casos em que passar a posse, emprestar ou clonar é uma escolha justificável. Execute os exemplos válidos e confirme os erros propositais no ambiente descrito pela aula.

## 5. Crie uma base comum para evitar repetição

Quero uma trilha introdutória compartilhada, com um nome claro, como **“Comece aqui: fundamentos de computação e programação”**.

Defina seu conteúdo a partir dos pré-requisitos realmente compartilhados pelas matérias existentes.

Organize essa base em módulos pequenos e reutilizáveis. Avalie assuntos como:

- Arquivos, pastas, extensões e caminhos.
- Editor, terminal e ambiente de execução.
- Diferença entre código-fonte, comando de terminal e saída.
- Programa, instrução, sequência e algoritmo.
- Valores, variáveis e tipos.
- Expressões e operadores.
- Entrada e saída.
- Condições e repetições.
- Funções.
- Leitura de código, testes simples e interpretação de erros.

Essa lista é uma referência. Justifique a composição e a ordem com base nas necessidades do projeto.

Separe um núcleo inicial curto dos módulos complementares. Cada trilha deve indicar os módulos de que realmente precisa.

Por exemplo, uma trilha não deve exigir toda a base de programação imperativa apenas para começar um conteúdo que depende somente de arquivos, editor e estrutura de documentos.

Evite dependências circulares: a base não pode exigir conhecimentos que só são ensinados nas trilhas que dependem dela.

Se utilizar uma linguagem concreta ou pseudocódigo na base, explique sua notação desde o início. Para atividades que precisam ser executadas, forneça um ambiente e instruções coerentes com o exemplo.

### Responsabilidade das trilhas específicas

A conclusão da base comum não dispensa a introdução da tecnologia estudada.

Conhecer o conceito geral de variável ou função não significa conhecer a sintaxe, as regras e o comportamento desse recurso em Rust, JavaScript, Python ou outra linguagem.

Cada trilha precisa:

- Retomar brevemente o conceito necessário.
- Ensinar como ele aparece naquela tecnologia.
- Explicar diferenças que possam causar confusão.
- Oferecer um link preciso para revisar o fundamento.

Esse princípio também vale para outras matérias: consultas SQL, marcação HTML, estilos CSS, protocolos, estruturas de dados e conteúdos conceituais precisam ter seus próprios termos e mecanismos apresentados.

## 6. Ofereça dois percursos sobre o mesmo conteúdo

Quero duas formas claras de começar:

### “Estou começando do zero”

Esse percurso deve:

- Indicar os módulos necessários da base comum.
- Oferecer explicações completas das primeiras utilizações.
- Usar exemplos graduais e prática guiada.
- Tornar visíveis as explicações essenciais.
- Ajudar o aluno a saber o próximo passo.

### “Já conheço o básico”

Esse percurso deve:

- Apresentar os conhecimentos esperados de forma objetiva.
- Permitir avançar diretamente quando o aluno já domina a base.
- Oferecer uma checagem curta e opcional de conhecimentos.
- Sugerir revisão dos pontos em que houver dificuldade.
- Destacar as particularidades da tecnologia que continuam sendo necessárias.

Implemente esses percursos aproveitando o mesmo conteúdo principal, com resumos, explicações detalhadas, revisões e encaminhamentos.

Evite manter duas cópias completas de cada curso. A escolha do percurso deve poder ser alterada posteriormente.

Pular uma revisão ou escolher o percurso mais rápido não deve registrar automaticamente como concluídas aulas ou atividades que o aluno não realizou.

### Avisos de pré-requisitos

Nas páginas adequadas, apresente um aviso claro, semelhante a:

> Esta trilha pressupõe que você conheça [conhecimentos específicos]. Se está começando agora, faça primeiro [módulos da base comum]. Se já domina esses assuntos, você pode seguir ou fazer uma revisão rápida.

Os avisos precisam conter links reais e levar ao conteúdo necessário. Diferencie pré-requisitos de recomendações.

Considere também quem acessa uma aula diretamente por um link, sem passar pela página inicial da trilha.

## 7. Organize as aulas para desenvolver compreensão

Adapte cada aula ao assunto, usando esta progressão como referência:

1. Objetivo concreto e conhecimentos necessários.
2. Situação ou problema que motiva o conteúdo.
3. Apresentação dos conceitos novos.
4. Exemplo pequeno explicado em partes.
5. Explicação do comportamento completo e da saída esperada.
6. Pergunta de leitura ou previsão antes de executar.
7. Alteração guiada.
8. Exercício independente que utiliza o que foi ensinado.
9. Feedback explicativo, revisão e próximo passo.

Os exercícios devem verificar se o aluno consegue explicar, prever, modificar, corrigir e aplicar o conteúdo.

Ofereça dicas graduais, sem revelar imediatamente a resposta inteira. Os gabaritos devem explicar o raciocínio.

Quando um exercício tiver como objetivo aprender algo novo por investigação, isso precisa estar explícito e vir acompanhado de orientação suficiente. Não introduza uma exigência inesperada como se fosse conhecimento já dominado.

Nas matérias sem código, aplique o mesmo cuidado a termos, notações, diagramas, ferramentas e procedimentos.

### 7.1 Pesquise o ensino e teste sua aplicação no Trilha

Busque fontes primárias sobre ensino de programação, feedback, avaliação e retenção. Para cada fonte adotada, registre público, tarefa estudada, resultado, limite e mudança proposta. Comece pelas referências abaixo e pelo [roteiro de avaliação existente](COMO_AVALIAR_APRENDIZAGEM.md).

- Use a sequência de prever, executar, investigar, modificar e criar (PRIMM) para planejar a passagem do exemplo guiado à prática independente. O estudo avaliou turmas escolares. Adapte e observe o uso em estudo autônomo no Trilha. [Sentance, Waite e Kallia, 2019](https://primmportal.com/wp-content/uploads/2020/10/teaching-computer-programming-with-primm-a-sociocultural-perspective.pdf)
- Nomeie a finalidade das etapas de exemplos resolvidos. O estudo em programação introdutória encontrou melhor desempenho em avaliações formativas perto da instrução e médias semelhantes nas provas posteriores. Inclua uma variação que exija decidir sem o roteiro. [Margulieux, Morrison e Decker, 2020](https://link.springer.com/article/10.1186/s40594-020-00222-7)
- Mostre as mudanças de permissão e de acesso em exemplos de ownership. Use compilação e explicação para verificar o raciocínio em um trecho novo. A pesquisa estudou um capítulo específico de Rust e mediu desempenho no inventário de ownership. [Crichton, Gray e Krishnamurthi, 2023](https://arxiv.org/abs/2309.04134)
- Peça recuperação ativa antes de revelar a resposta. Dê feedback com a causa provável e volte à habilidade com um caso inédito em outra sessão. Os estudos de memória e feedback abaixo usaram textos ou fatos. Trate sua aplicação ao desempenho em programação como hipótese a avaliar. [Roediger e Karpicke, 2006](https://pubmed.ncbi.nlm.nih.gov/16507066/) · [Cepeda e colaboradores, 2008](https://laplab.ucsd.edu/articles/Cepeda%20et%20al%202008_psychsci.pdf) · [Butler, Godbole e Marsh, 2013](https://doi.org/10.1037/a0031026)

Compare o que Rust, React e Tailwind já fazem com essas práticas. Em cada piloto, observe a tentativa inicial, a prática guiada, a aplicação em caso inédito e, se houver participantes, uma nova tentativa cerca de uma semana depois. Registre previsão, ação, justificativa, ajuda, evidência e dificuldades de ambiente. O intervalo é uma escolha para o piloto. Registre a observação com estudantes como pendente quando ela ainda não tiver ocorrido. Use os resultados para orientar revisões. Avaliar o efeito do método exige condições comparáveis.

### 7.2 Ensine a investigar o problema e avaliar a solução

Use um caso contínuo com pedido ambíguo, pessoas com perspectivas diferentes e informações obtidas ao longo da prática. Aproveite Engenharia de Requisitos, o projeto da academia, a simulação de freelancer e as rubricas existentes. Na agenda de salas, por exemplo, comece pelo relato de reservas perdidas e remarcações. Permita descobrir se há conflito de horários, tempo insuficiente de preparação, confirmação tardia ou outra causa sustentada pelas evidências do cenário.

1. **Entender o contexto.** O aluno formula perguntas antes de acessar as respostas. Identifica quem pede, quem executa o trabalho, quem usa o resultado e quem decide. Mapeia o fluxo atual, compara relatos com observação e registros, distingue fato de hipótese e identifica causas, dependências e efeitos que ficaram fora do pedido.
2. **Avaliar opções e viabilidade.** Compara mudar o processo, adaptar uma ferramenta existente, prototipar, construir uma solução ou adiar até obter mais evidência. Considera benefício, prazo, custo, esforço, dados e integrações disponíveis, segurança, acessibilidade, operação e manutenção conforme o problema. Explica o que cabe na primeira entrega e como reduzir as incertezas.
3. **Projetar e negociar.** Define o objetivo, o escopo e o menor teste que reduz uma incerteza importante. Especifica requisitos funcionais, qualidades mensuráveis e critérios de aceite. Conforme a trilha, desenha o fluxo, protótipo, modelo de dados, análise, contrato ou arquitetura. Valida o entendimento com os papéis afetados e reavalia a proposta ao receber informação nova.
4. **Entregar e verificar.** Implementa ou executa a solução escolhida. Apresenta casos comuns, limites, erros e regressões com evidências reproduzíveis. Registra a origem do resultado, como teste executado, observação, autoavaliação, revisão por outra pessoa ou feedback do tutor.
5. **Avaliar o efeito e decidir.** Define antes do piloto uma medida de referência, um resultado esperado e como comparar. Usa observação ou indicadores para verificar se o trabalho ficou melhor. Discute efeitos colaterais, qualidade da medida e explicações alternativas. Justifica manter, ajustar, ampliar ou abandonar a solução. Use dados fictícios identificados quando a avaliação for simulada.

Adapte as responsabilidades. Desenvolvimento projeta e implementa uma mudança. Análise de dados formula a pergunta decisória, testa a qualidade da medida, comunica limitações e recomenda uma ação. Engenharia de dados garante que as fontes sejam confiáveis e a análise reproduzível. QA revisa critérios, explora riscos e valida com usuários. Operações mede confiabilidade, recuperação e custo. Um caso completo pode atravessar várias aulas. Apresente a prática inicial na entrada da trilha e ofereça um caso novo para observar autonomia ao final. O guia descreve as evidências esperadas. [Guia de projeto de aulas](GUIA_PROJETO_DE_AULAS.md)

Nos casos que simulam responsabilidades júnior, pleno ou sênior, consulte referências profissionais atuais da área. Registre autonomia, restrições, abrangência e entregáveis. O aprofundamento dentro de um assunto orienta a progressão da aula. A responsabilidade simulada orienta as escolhas e consequências do cenário.

### 7.3 Reproduza e corrija as falhas já observadas

Verifique cada caso no checkout atual, pelo caminho normal do aluno. A revisão inicial percorreu uma aula de Tailwind, sete de React e 30 de Rust. Executou os 16 playgrounds de React, montou o exemplo de Tailwind v4 e compilou uma amostra de Rust. Use os achados como casos de regressão. Quando o comportamento já tiver sido corrigido, registre a evidência na revisão atual.

| Caso | Como reproduzir | O que comprova a correção |
| --- | --- | --- |
| React · Foco no lugar certo | Carregue a solução e clique em **Ir para a busca** e **Editar nome**. O foco muda na prévia. As duas verificações falham no iframe oculto. [Aula](../src/lessons/content/reactEffectsERefs.ts#L626) | A solução recebe os dois resultados esperados em navegador real. Uma versão sem mover foco falha. A verificação não rouba o foco do editor. |
| React · Relatório sob demanda | Carregue a solução, abra o relatório e aguarde **Vendas da semana**. A segunda checagem falha porque o texto pesquisado no `body` inclui scripts. [Aula](../src/lessons/content/reactBuildEDesempenho.ts#L289) | A checagem observa no conteúdo renderizado a transição entre carregamento e relatório. O gabarito passa. Uma versão sem aviso ou sem relatório falha no critério correspondente. |
| React · Pedidos por cliente | Na solução, clique em Davi e logo depois em Bruno. O erro da primeira consulta ainda aparece nos pedidos de Bruno, mesmo após o sucesso da consulta atual. [Aula](../src/lessons/content/reactRotasERequisicoes.ts#L518) | Respostas obsoletas, inclusive falha e encerramento do carregamento, não alteram a tela da consulta atual. Teste trocas rápidas, erro e recuperação. Explique o risco no exemplo que introduz a busca, com remissão à seção de limpeza do efeito. [React](https://react.dev/reference/react/useEffect#fetching-data-with-effects) |
| Tailwind · corretor de responsividade e foco | Deixe uma coluna de 900 px na largura estreita e retire o contorno na regra de foco, conservando as classes. A verificação original rodava a 800 px e aceitava o resultado. [Aula](../src/lessons/content/tailwindNaPratica.ts#L356) · [Janela de verificação](../src/components/Lesson/lesson.css#L1446) | Verifique o layout efetivo a 320/360 px, perto do breakpoint e acima dele. Confirme que o teclado deixa um indicador visível e que a ação do botão funciona. A solução passa e variações com rolagem indevida ou foco invisível falham. |
| Tailwind v4 · cores forçadas | Compile e rode o exemplo real. Use Tab no modo de cores forçadas. O exemplo usa `outline-none` e depende do anel, que desaparece nesse modo. [Exemplo](../src/lessons/content/tailwindNaPratica.ts#L533) | O botão conserva foco visível com cores normais e forçadas. Confira a versão, os pré-requisitos de ambiente e a diferença entre a prática com CSS equivalente e o projeto Vite. [Tailwind CSS](https://tailwindcss.com/docs/outline-style#hiding-an-outline) |
| Playground · primeira tentativa | Faça uma tentativa avaliada que falha e depois corrija. O registro observado marcou acerto de primeira. [Registro](../src/components/Lesson/Playground.tsx#L149) | Defina uma tentativa como uma ação intencional de avaliação. Digitação e prévia automática não contam. Compare acerto direto, erro seguido de acerto, solução revelada antes da tentativa e respostas tardias das verificações. Registre a primeira tentativa e a conclusão posterior em campos distintos. |

Depois dos casos específicos, execute o gabarito, uma solução válida diferente quando o objetivo admitir e pelo menos um caso que viole o comportamento central de cada exercício executável alterado. Confira os casos pelo navegador quando dependem de foco, layout, histórico ou eventos. Preserve o isolamento dos executores e os IDs e dados de progresso existentes. Use o inventário de falhas do [plano geral](../ideias%20futuras.md#p0--corretor-conteúdo-e-confiabilidade) para evitar duplicar trabalho.

## 8. Implemente e verifique as mudanças

Faça as correções no projeto. O trabalho inclui conteúdo, pré-requisitos, links e os ajustes de interface necessários para os percursos propostos.

Use primeiro os componentes e mecanismos existentes. Mantenha as mudanças proporcionais ao objetivo pedagógico.

Preserve os fluxos atuais, especialmente:

- Identificadores e links existentes.
- Progresso e marcações salvas.
- Modo Curso e navegação entre aulas.
- Criação, edição e salvamento de conteúdo.
- Separação entre prévia do editor e progresso real.
- TTS por seção.
- Uso por teclado e em telas menores.

Se precisar mudar identificadores ou a estrutura de armazenamento, trate a compatibilidade com os dados já existentes.

Valide os exemplos executáveis no ambiente adequado sempre que possível. Confira a precisão das explicações nas documentações oficiais das tecnologias.

Verifique os caminhos de entrada, os links de pré-requisitos e a ausência de dependências circulares.

Faça testes proporcionais às mudanças de comportamento e execute as verificações exigidas pelo projeto. Diferencie claramente exemplos executados, fluxos testados e conteúdo revisado apenas por leitura.

## 9. Regras de autoria e entrega do Trilha Mod

Consulte a [visão pedagógica](../../visao-aprendizado-site.md), o [fluxo de autoria](PLANO_EVOLUCAO_DAS_AULAS.md), o [mapa de cobertura 26.2](frente-1-mapa-cobertura-26-2.md) e o [plano de entrega conjunta](plano-app-offline-e-materias-26-2.md). Esses caminhos partem da pasta `trilhainfo/docs` no workspace. Comece pela cópia atual do repositório e preserve alterações locais que estejam em andamento.

Para cada matéria, apresente o que ela resolve, a base necessária e a sequência de aprofundamento. Para cada módulo, registre os conceitos que ele conecta, os pré-requisitos com links para a aula ou seção exata, a ordem das aulas e uma habilidade que o aluno consiga demonstrar ao final. Aproveite o catálogo e as aulas existentes. Para 26.2, consulte o mapa de cobertura e identifique a fonte de cada acréscimo por página, slide, exercício ou arquivo. Distinga o material da faculdade dos complementos autorais.

Trate as duas entradas como formas de navegar pelo mesmo conteúdo. Quando fizer sentido, planeje práticas que avancem de acompanhar e prever para aplicar e diagnosticar, até integrar conceitos e justificar decisões. Use o formato de avaliação apropriado à matéria. Em respostas abertas, inclua critérios e uma resposta comentada depois da tentativa. Onde couber, peça que o aluno investigue, corrija e verifique um erro plausível em uma solução pronta, inclusive em uma resposta de IA preparada como material da atividade. As aulas e práticas essenciais precisam funcionar sem tutor. Use os níveis como orientação pedagógica e registre as decisões por módulo. Quantidades de exercícios e alterações na estrutura de dados seguem as decisões editoriais já aprovadas.

Faça primeiro a revisão de Rust pela prévia editorial e use o resultado para calibrar o trabalho em lotes. Use `npm run aula -- revisar rust-do-zero --trilha rust` para criar o rascunho. Se ele já existir, confira o conteúdo e reaproveite-o. Edite o arquivo indicado, rode `npm run aula -- verificar rust-do-zero` e abra com `npm run aula -- previa rust-do-zero`. O [fluxo editorial](PLANO_EVOLUCAO_DAS_AULAS.md#comandos-de-autoria-e-prévia) descreve como conferir posição, IDs e clipes antes de integrar a revisão.

Por aula, registre o que foi revisado por leitura, o que foi executado e o que foi testado na interface. Preserve os identificadores quando o exercício continuar avaliando a mesma habilidade. Use a revisão da aula para registrar alterações e confira a primeira tentativa, a retomada por seção, os cartões e o áudio após editar. Enquanto um conteúdo estiver em revisão, use a prévia editorial. Faça o aceite também por link direto para uma seção e em tela estreita.

Atualize o catálogo pelo fluxo existente e regenere os clipes novos ou alterados em Santa e Dora. Execute `npm run check`, `npm run lint`, `npm run test:run`, `npm run build` e `npm run narration:check`. Se faltar um material, acesso ao navegador, ambiente de áudio, SDK, assinatura do APK ou participantes, registre o impedimento e a verificação que ficou pendente. Continue com as correções e checagens independentes. Para 26.2, use o acervo indicado no [plano de entrega](plano-app-offline-e-materias-26-2.md#referências-para-execução) e registre as fontes indisponíveis.

Entregue as mudanças e evidências locais para revisão. Após a aprovação da entrega conjunta, use `npm run release:joint` e confira a mesma versão do conteúdo na web local e no APK, incluindo os recursos para estudar offline. Esse comando atualiza `releases/current` quando a geração e a verificação terminam com sucesso. Registre separadamente o que foi verificado no build e o que foi testado em aparelho ou emulador.

## 10. Entregas e critérios de conclusão

Entregue:

1. Inventário do conteúdo revisado.
2. Matriz das lacunas encontradas e correções aplicadas.
3. Base comum implementada e conectada às trilhas.
4. Percursos para iniciantes e para quem já conhece o básico.
5. Aulas corrigidas, incluindo o exemplo de Rust.
6. Orientação editorial permanente, no local apropriado do projeto, para que novas aulas sigam esses critérios.
7. Resumo das verificações realizadas e de qualquer pendência concreta.
8. Levantamento das pesquisas usadas, adaptações feitas e resultados dos pilotos disponíveis.
9. Mapa por carreira das habilidades de investigação, decisão, projeto, entrega e avaliação, com uma prática integrada e rubrica que registrem evidências.
10. Evidências de regressão de Rust, React, Tailwind e da primeira tentativa, incluindo a validação pelo caminho normal do aluno.

Considere uma aula revisada quando:

- Seus pré-requisitos estão claros e acessíveis.
- As novidades são explicadas antes de serem exigidas em uma atividade.
- A explicação permite entender o papel de cada elemento e o funcionamento do conjunto.
- As instruções de ambiente são suficientes para o público previsto.
- Os exercícios são compatíveis com o conteúdo ensinado.
- As alternativas relevantes aparecem na profundidade adequada.
- A navegação permite revisar fundamentos sem repetir cursos inteiros.
- O corretor, quando existe, aprova a solução publicada e rejeita casos que violam o objetivo. A avaliação preserva a primeira tentativa e a conclusão posterior.
- Uma habilidade profissional central tem atividade própria com evidência observável. As missões que integram várias habilidades avaliam a decisão e o resultado com critérios explícitos.

Trabalhe em etapas verificáveis. Faça o inventário, corrija a aula de Rust pela prévia como referência, estabilize os corretores, defina a base e as entradas, revise em lotes e valide as missões integradas. Registre o progresso para continuar o trabalho sem perder decisões.

Não encerre apenas com um diagnóstico, um plano ou a correção da aula de Rust. Prossiga com a implementação no escopo identificado.

Ao finalizar, informe a cobertura real da revisão. Qualquer conteúdo ainda não auditado ou corrigido deve aparecer explicitamente como pendência.

**O resultado esperado é que, desde o primeiro contato com código, o aluno siga uma sequência clara de aprendizagem. Ele deve entender o que escreve, explicar o que o programa faz e aplicar o que aprendeu em pequenas variações. Com essa base, deve conseguir investigar um problema novo, escolher e justificar uma abordagem, executar a solução e avaliar, com evidências, se ela resolveu o problema.**
