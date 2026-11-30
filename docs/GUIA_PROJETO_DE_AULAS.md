# Guia para projetar aulas, exercícios e avaliações no Trilha Mod

Use este guia ao criar ou revisar uma aula, um módulo ou uma missão. O aluno deve conseguir localizar a base necessária, entender o mecanismo, praticar com feedback e demonstrar a habilidade em uma situação nova. O [fluxo editorial](PLANO_EVOLUCAO_DAS_AULAS.md) descreve a prévia e a publicação. O [roteiro de avaliação](COMO_AVALIAR_APRENDIZAGEM.md) detalha um piloto com alunos.

## Comece pelo que o aluno vai demonstrar

1. **Escolha uma habilidade observável.** Escreva “diagnosticar se uma reserva sobrevive ao reinício da API” no lugar de um objetivo genérico sobre persistência. Registre qual decisão o aluno tomará e que evidência mostrará que ele entendeu.
2. **Mapeie a base real.** Liste o que a tarefa exige, onde cada conceito é ensinado e o que aparece pela primeira vez na aula. Ligue ao trecho exato. Quem entra por link direto precisa saber por onde começar. Quem já domina a base pode seguir, com diagnóstico curto opcional.
3. **Apresente o problema e o ambiente.** Mostre para quem o problema importa, em que situação aparece e como executar ou observar o exemplo. Informe arquivos, dependências, comandos, saída esperada e instruções de recuperação para os erros mais prováveis.
4. **Planeje a avaliação antes de publicar.** Defina a tarefa, a evidência e a regra de interpretação. A mesma habilidade precisa aparecer no exemplo, na prática e no critério, com casos diferentes quando for importante observar aplicação independente. [National Research Council, 2001](https://www.nationalacademies.org/read/10019/chapter/4)

### Ficha de autoria

| Campo | O que registrar |
| --- | --- |
| Posição na trilha | Aula ou módulo anterior, pré-requisitos com links, próximo passo e público. |
| Objetivo | Ação que o aluno deverá executar, em que condições e qual resultado poderá demonstrar. |
| Base e novidades | Conceitos, termos, sintaxe, ferramentas e ambiente que a tarefa exige. |
| Exemplo resolvido | Entradas, passos com finalidade, estado intermediário, resultado e erro provável. |
| Práticas | Diagnóstico inicial, atividade guiada, caso independente e forma de revisar depois. |
| Avaliação | Evidência pedida, critérios, variantes válidas, limites e ajuda permitida. |
| Validação editorial | Fonte e versão técnica, exemplos executados, gabaritos validados, registros de progresso e recursos de acessibilidade. |

Para conteúdo 26.2, anote página, slide, exercício ou arquivo do acervo e identifique complementos autorais no [mapa de cobertura](frente-1-mapa-cobertura-26-2.md).

## Estruture a aula

| Momento | Ação do autor | Exemplo com um cadastro |
| --- | --- | --- |
| Diagnóstico | Faça uma pergunta curta antes da explicação. | “Atualizei a página e a reserva voltou. Onde os dados poderiam estar?” |
| Exemplo resolvido | Dê nome à finalidade de cada passo e mostre o que muda durante a execução. Se usar uma analogia, explique até onde ela vale. | Identificar o registro, mudar uma condição e consultar o mesmo ID. |
| Previsão e investigação | Peça ao aluno para prever, executar, comparar e apontar a linha, evento, estado ou dado que explica a diferença. | Prever a saída após recarregar a tela e depois após reiniciar a API. |
| Alteração guiada | Mude uma condição por vez e ofereça dicas graduais. | Trocar o armazenamento em memória por um arquivo e repetir a verificação. |
| Prática independente | Entregue uma situação parecida com alguma decisão em aberto. | Receber uma segunda API e escolher como verificar se uma reserva sobrevive ao reinício. |
| Fechamento e retomada | Peça uma explicação curta de memória. Agende um cartão ou uma tarefa posterior conforme a habilidade. | Explicar o que a recarga permite concluir e repetir o diagnóstico com outro serviço. |

Explique os elementos necessários antes de exigir que o aluno os use. Apresente a sintaxe de cada tecnologia em contexto, mesmo quando o conceito já apareceu na base comum. Separe preparação de ambiente da habilidade principal. Um problema para iniciar o servidor pede uma dica diferente de um erro ao interpretar a saída. Nas matérias conceituais, aplique a sequência a diagramas, documentos, medições, decisões e comparações.

**Rust do zero.** Comece por um programa mínimo de saída. Mostre o papel de `fn main()`, do corpo, da macro e da linha exibida. Em seguida, introduza um valor com nome, uma anotação de tipo e o campo dentro da mensagem. Execute cada mudança relevante. Na sequência de ownership, mostre quais nomes e referências podem ser usados em cada linha e peça que o aluno preveja qual uso o compilador recusará. [Aula atual](../src/lessons/content/rustDoZero.ts) · [Pesquisa de ownership](https://arxiv.org/abs/2309.04134)

## Escolha o exercício pela evidência que ele pode produzir

| Habilidade | Atividade adequada | O que observar |
| --- | --- | --- |
| Reconhecer e explicar | Questão com justificativa breve, classificação ou comparação. | A relação entre a escolha e o comportamento observado. |
| Ler e prever | Rastrear estado, ordenar etapas ou prever a saída antes de executar. | A primeira previsão e o que a pessoa ajusta após comparar com a execução. |
| Aplicar | Completar ou alterar uma parte do exemplo, depois resolver uma variação com menos orientação. | O código ou procedimento funciona nos casos relevantes e o aluno explica a mudança. |
| Diagnosticar | Investigar um defeito plausível com sintomas, registros ou testes e demonstrar a correção. | Hipótese, teste que diferencia hipóteses, evidência e interpretação. |
| Projetar ou decidir | Comparar alternativas, preparar um protótipo e justificar a escolha diante de restrições. | Coerência com a necessidade, custo, riscos, consequências e limites. |
| Transferir e reter | Aplicar o conceito a um caso inédito, em outra sessão quando possível. | O que o aluno consegue recuperar e aplicar, e de qual ajuda precisa. |

Use múltipla escolha quando as alternativas representarem raciocínios plausíveis. Para depuração, agilize a preparação e deixe a escolha do teste com o aluno. Em atividades investigativas, declare o que será descoberto e ofereça as evidências e ferramentas necessárias. Deixe o gabarito recolhido até a tentativa. Ele deve mostrar por que a resposta funciona, o que ela cobre e onde faz sentido escolher outra abordagem.

**Ficha de exercício.** Informe objetivo, situação, arquivos ou dados iniciais, ação esperada, entregável, restrições, modo de execução e critérios de sucesso. Prepare dicas, erros plausíveis, casos-limite, resposta de referência e uma variação independente. Para revisão de uma resposta de IA, forneça uma resposta preparada com um erro plausível e peça ao aluno para demonstrar o defeito, corrigi-lo e verificar a mudança.

**Dicas e feedback.** Comece com uma pista sobre o sintoma, avance para uma orientação de estratégia e então ofereça um passo parcial. Dê tempo para uma nova tentativa. Se a pessoa se perder, indique a evidência que contradiz a hipótese e uma ação útil. Em uma prática React, por exemplo, após a tela exibir dados da pessoa anterior, peça para anotar a ordem dos cliques e a ordem das respostas antes de sugerir como tratar a consulta obsoleta.

**Corretor automático.** Teste o gabarito publicado, o código inicial, uma solução válida diferente quando o objetivo admitir e casos que violem a regra central. Confira comportamento observável, inclusive limites, erros e recuperação. Use navegador real para layout, foco e eventos. Confira a prévia, a tentativa avaliada, a solução revelada, a nova tentativa e a retomada. Em práticas locais, informe a versão do ambiente e o comando que produz a evidência. Consulte os casos de regressão no [prompt de auditoria](prompt-auditoria-pedagogica-trilha-mod.md#73-reproduza-e-corrija-as-falhas-já-observadas).

## Avalie aprendizagem e registre o tipo de evidência

| Momento | Finalidade | Como registrar |
| --- | --- | --- |
| Antes da aula | Identificar base e concepções iniciais. | Resposta ou previsão antes das dicas. |
| Durante a prática | Ajudar a corrigir o raciocínio. | Primeira tentativa avaliada, dificuldade encontrada, dica usada e nova tentativa. |
| No final do módulo | Demonstrar a habilidade em outro caso. | Artefato, resultado, explicação e fonte da evidência. |
| Em outra sessão | Verificar se a pessoa ainda consegue aplicar a habilidade. | Desempenho em situação nova, intervalo e nível de ajuda. |

Registre a conclusão da aula, a primeira tentativa, a conclusão posterior do exercício e a evidência de habilidade como informações próprias. A prévia enquanto se digita serve para explorar. A primeira tentativa deve corresponder a uma avaliação intencional. A revelação do gabarito tem registro próprio e a prática guiada pode receber crédito pela conclusão. Identifique se cada resultado veio de teste executado, observação, autoavaliação, revisão humana ou IA. Para habilidades abertas, a IA pode sugerir feedback que o aluno avalia. Mantenha a prática essencial disponível sem tutor.

**Rubrica.** Para cada critério, descreva o que conta como **demonstrou**, **demonstrou parcialmente** e **ainda não demonstrou**. Use **pendente** quando faltou oportunidade de observar. Registre a ajuda à parte da qualidade. Uma solução que passa depois de uma dica tem valor e informa de que apoio a pessoa ainda precisa. Permita consultar sintaxe quando a habilidade avaliada for escolher, implementar ou interpretar uma abordagem.

| Critério de persistência | Demonstrou | Demonstrou parcialmente | Ainda não demonstrou |
| --- | --- | --- | --- |
| Escolhe um teste que diferencia hipóteses | Propõe reiniciar a API e explica por que recarregar a página deixa as duas hipóteses em aberto. | Reinicia a API sem justificar a escolha. | Faz só a recarga e conclui que conhece o armazenamento. |
| Produz evidência reproduzível | Identifica um registro novo e compara consultas antes e depois do reinício. | Executa as duas ações sem confirmar que consultou o mesmo registro. | Apresenta uma conclusão sem execução ou registro observável. |
| Interpreta o resultado e seu limite | Diz o que ocorreu com aquele registro e reconhece que o teste não identifica sozinho a tecnologia usada. | Descreve o resultado e extrapola a conclusão. | Usa uma evidência que não distingue as hipóteses. |

## Projete missões que comecem pelo problema da organização

Uma missão integrada pode atravessar várias aulas. Comece com um relato como “estamos perdendo reservas e a recepção passa o dia remarcando horários”. Disponibilize informações de papéis distintos, fluxo de trabalho, registros fictícios e restrições. Deixe espaço para o aluno formular perguntas e rever sua leitura após cada informação. Inclua casos em que mudar um processo ou usar uma ferramenta disponível é uma decisão defensável.

| Etapa | Evidência esperada |
| --- | --- |
| Investigar | Mapa do processo atual, fatos e hipóteses, perguntas escolhidas, pessoas afetadas e uma causa sustentada pelas evidências disponíveis. |
| Escolher | Alternativas consideradas, viabilidade, custo, prazo, riscos e justificativa da primeira entrega. Declare o que exige investigação adicional. |
| Projetar | Fluxo, protótipo, especificação, contrato ou plano de análise conforme a carreira. Critérios de aceite e validação com os papéis afetados. |
| Entregar | Artefato reproduzível, evidências de casos comuns, exceções, limites, regressões e uma explicação das decisões. |
| Avaliar o efeito | Medida de referência, meta, período do piloto, resultado, limitações e decisão sobre o próximo passo. |

No caso de reservas, um teste automatizado pode comprovar que duas reservas da mesma sala não se sobrepõem. Acompanhar o número de remarcações por cem reservas e o tempo gasto pela recepção antes e depois do piloto permite avaliar o efeito no trabalho. Investigue mudanças no volume, na equipe e na forma de registrar ocorrências quando interferirem na comparação. Em cenários simulados, use os mesmos critérios com dados identificados como fictícios.

**Adapte à carreira.** Desenvolvimento avalia o fluxo e escolhe o que construir. Análise de dados decide qual pergunta responde a uma decisão, confere denominadores, segmentos e limitações e comunica uma recomendação. Engenharia de dados verifica qualidade, atualização e reprodutibilidade. QA explora riscos, critérios e a experiência de uso. Operações define a confiabilidade esperada e verifica recuperação, impacto e custo. Cada papel entrega a evidência que pode observar.

**Varie a responsabilidade simulada.** Um caso guiado pode pedir uma correção delimitada e comunicação de dúvidas. Casos com mais responsabilidade podem pedir uma entrega de ponta a ponta ou a comparação de decisões que afetam arquitetura, manutenção e trabalho de outras pessoas. Ao propor cenários júnior, pleno e sênior, consulte referências profissionais atuais de mais de uma organização. Registre o contexto, a autonomia e os limites simulados. Use o aprofundamento da matéria para ordenar os exercícios e a responsabilidade profissional para desenhar o cenário.

## Evidência de pesquisa aplicada à autoria

| Pesquisa | Aplicação no Trilha |
| --- | --- |
| PRIMM foi avaliado em turmas escolares. O grupo que usou a sequência teve melhor desempenho no pós-teste. | Peça previsão e investigação antes de modificar. Observe como a prática funciona em estudo autônomo. [Sentance, Waite e Kallia, 2019](https://primmportal.com/wp-content/uploads/2020/10/teaching-computer-programming-with-primm-a-sociocultural-perspective.pdf) |
| Nomear subobjetivos melhorou avaliações formativas em programação introdutória. As médias das provas posteriores foram semelhantes. | Dê nome às etapas de um exemplo e retire o roteiro no caso seguinte. [Margulieux, Morrison e Decker, 2020](https://link.springer.com/article/10.1186/s40594-020-00222-7) |
| Recuperação ativa e sessões espaçadas ajudaram a retenção de textos ou fatos. | Peça resposta antes de virar o cartão e planeje uma tentativa aplicada em outro dia. Meça o resultado da adaptação em programação. [Roediger e Karpicke, 2006](https://pubmed.ncbi.nlm.nih.gov/16507066/) · [Cepeda e colaboradores, 2008](https://laplab.ucsd.edu/articles/Cepeda%20et%20al%202008_psychsci.pdf) |
| Feedback explicativo ajudou participantes a responder novas perguntas de inferência em experimentos com textos. | Explique o erro e peça que o aluno teste a consequência em outro caso. [Butler, Godbole e Marsh, 2013](https://doi.org/10.1037/a0031026) |
| O capítulo de Rust com visualização de permissões melhorou o desempenho no inventário de ownership na avaliação inicial. | Mostre o que fica disponível a cada passo e confira se o aluno entende e corrige um caso diferente. [Crichton, Gray e Krishnamurthi, 2023](https://arxiv.org/abs/2309.04134) |

Use o piloto de [Onde o dado mora](COMO_AVALIAR_APRENDIZAGEM.md#piloto-com-a-aula-onde-o-dado-mora) para observar o caminho de um iniciante. Registre previsões, ações, dicas, problemas de ambiente, justificativas e eventual prática posterior. Uma semana é um ponto de partida para observar retenção, com ajuste conforme a habilidade e o público. Um piloto pequeno serve para localizar dificuldades e testar o fluxo. Estimar efeito do método exige comparação em condições equivalentes.

## Padrões técnicos de conteúdo, código e correção automática

Ao escrever novas aulas, evoluir laboratórios ou revisar contribuições no Trilha Mod, cumpra os contratos abaixo (validados por testes automatizados, compiladores locais e navegador real):

1. **Ensinar antes de exigir (zero surpresa por código):** nenhum bloco `code`, `terminal`, `python`, `sql` ou `playground` pode introduzir palavra-chave, símbolo, operador, anotação, macro (`!`), flag de CLI (`-Th`, `-i`), caminho ou efeito colateral sem explicação prévia contextualizada na própria aula ou em pré-requisito ligado explicitamente.
2. **PRIMM, subobjetivos nomeados e rastreamento:** inclua previsão guiada (`reveal`) antes de compilar erros ou rodar saídas críticas, dê nome à finalidade de cada etapa dos exemplos (`anatomy` ou blocos enumerados), torne permissões e mudanças de estado visíveis (`trace`) — como posse `R/W/O` em Rust — e inclua ao menos uma variação ou reparo em caso inédito.
3. **Legendas e destaque de sintaxe (`CodeBlock.tsx`):** todo bloco `code` e `codeTabs` deve declarar `caption` não vazio (exibido na leitura e preservado para a narração) e `language` válido com realce de sintaxe e selo de linguagem visível.
4. **Confiabilidade do `Playground.tsx` e do `PythonLab`:**
   - A contagem de **primeira tentativa** ocorre apenas mediante ação intencional (`Verificar objetivos` ou `Ctrl+Enter`), nunca durante digitação ou prévia automática; revelar a solução (`solutionRevealed`) fica separado de conclusões posteriores e respostas tardias (`evalId`/`runSeq`) são descartadas.
   - Checagens de layout responsivo devem exercitar múltiplas larguras reais via `window.__trilhaSetViewport(largura, altura)` (ex.: `320px`, `360px`, logo abaixo e acima do breakpoint), e o foco visível não pode depender de `outline-none` apoiado só em anel CSS, pois `@media (forced-colors: active)` remove sombras mantendo bordas e `outline`.
   - Iframes de verificação que avaliam `.focus()` não podem usar `visibility: hidden` nem `aria-hidden="true"` sem gerenciamento de foco; após a inspeção, o foco retorna ao editor do aluno. Em testes de efeitos/buscas assíncronas (`useEffect`), sempre trate respostas fora de ordem e faça asserções no contêiner `#root` da prévia em vez de `document.body`.
5. **Base comum (`fundamentos`), pré-requisitos acíclicos e percursos:** mantenha `src/lessons/prerequisites.ts` livre de ciclos, evite exigir programação imperativa antes de etapas iniciais conceituais (como QA/Entrevistas) e garanta que alternar entre **Estou começando do zero** e **Já conheço o básico** (`trilha-entry-path:v1`) seja reversível e **nunca** marque como concluídas (`done`) aulas não realizadas.
6. **Casos profissionais e dados simulados:** qualquer registro operacional, métrica de antes/depois ou relato em `/aulas/freelancer/reservas` e `/carreiras/resolucao-de-problemas` deve trazer marcação visível **`Dados fictícios para estudo`**, separar fato de hipótese/limitação e comparar processo, ferramenta existente e software próprio.
7. **Estabilidade editorial e narração:** ao revisar aulas publicadas, preserve `section.id`, `activityId` e `card.id` existentes, incremente `revision`, valide exemplos no compilador/interpretador real da tecnologia e execute `npm run narration:batch -- --stale --jobs 2`, `--remaining` e `npm run narration:check` para manter alinhamento nas vozes Santa e Dora.

## Checklist de aceite editorial

- [ ] Objetivo, pré-requisitos com links reais e próximo passo aparecem também no acesso direto à seção ou aula.
- [ ] Conceitos, tokens, flags e sintaxe são ensinados e decompostos em contexto **antes** do código ou atividade. Comandos, arquivos e saídas foram conferidos no ambiente real indicado.
- [ ] A aula usa PRIMM (`reveal`), subobjetivos nomeados, rastreamento de estado/permissões onde aplicável, feedback explicativo e caso inédito para aplicar ou reparar.
- [ ] Todos os blocos `code`/`codeTabs` possuem `caption` não vazio e linguagem destacada; labs `Playground`/`PythonLab`/`SQL` validam gabarito, alternativa válida e falha explícita em navegador/executor real (incluindo largura `320/360px` e `forced-colors`).
- [ ] A prática profissional distingue fatos, hipóteses e limitações em dados explicitamente marcados como fictícios, compara alternativas não técnicas e registra evidências por carreira e nível simulado.
- [ ] A página funciona por teclado (`Tab` visível sem depender de `box-shadow`), em tela estreita e com áudio/texto alinhados nas vozes Santa e Dora (`npm run narration:check`).
- [ ] IDs (`section.id`, `activityId`, `card.id`), `revision`, retomada, cartões, `prerequisites.ts` acíclico e alternância reversível `zero` × `basico` (sem marcar aulas puladas como `done`) foram conferidos.
- [ ] O registro de revisão informa exatamente o que foi lido, compilado/executado, testado em Chromium real e o que segue pendente (como observação com alunos).
