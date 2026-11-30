# Guia de geração de aulas do Trilha Mod

> **Estado: rascunho para piloto (versão 0.2, 30/11/2026).** Antes de aplicar ao catálogo, o processo será testado em uma aula, `so-sistemas-de-arquivos-e-comparacao`. Os números marcados como **parâmetro do piloto** serão revistos com o resultado. A versão em inglês fica para quando o texto estiver estável, conforme o [CONTRIBUTING.md](../CONTRIBUTING.md).

Este guia define **como uma aula é gerada**, de quem é cada decisão e o que precisa estar comprovado antes da publicação. Vale para aulas escritas por pessoas, por agentes de IA ou pelos dois juntos.

O Trilha Mod quer formar uma pessoa capaz de **trabalhar hoje, usando IA, e responder pelo resultado**. Ela precisa entender o suficiente para prever, verificar e corrigir o que ela mesma ou uma ferramenta produziu. Uma aula que pode ser concluída sem esse esforço não cumpre o objetivo, mesmo que passe em todos os testes.

Relação com os outros documentos:

| Documento | Papel |
| --- | --- |
| Este guia | Objetivos de formação, processo de geração em etapas, regras por bloco, prática com IA, revisão e aceite. |
| [Guia de projeto de aulas](GUIA_PROJETO_DE_AULAS.md) | Fundamentos didáticos, rubricas, missões por carreira e contratos técnicos dos componentes. Continua valendo. |
| [Plano de evolução das aulas](PLANO_EVOLUCAO_DAS_AULAS.md) | Fluxo de rascunho, verificação, prévia e publicação (`npm run aula`) e regras de identidade (IDs e revisão). |
| [Aprender com IA](aprender-com-ia.md) | Progressão do uso de IA nas trilhas e nos projetos. |
| [Como avaliar aprendizagem](COMO_AVALIAR_APRENDIZAGEM.md) | Observação com alunos e interpretação de evidências. |

Este guia complementa os demais. Para comandos, IDs e publicação, valem o plano de evolução e o guia de projeto.

---

## 1. Objetivos de formação

Com IA, a primeira versão de um código ou documento ficou barata. Continua difícil, e é o que se espera de quem trabalha na área, saber **o que pedir, se o resultado está certo e o que fazer quando não está**. Verificar exige entender. Por isso o fundamento não perde importância: ele é a condição para usar a IA com segurança.

As nove competências abaixo são **objetivos de formação definidos pelo Trilha Mod**. Não são um padrão externo nem uma lista de exigências de vagas. Toda aula desenvolve uma **habilidade central da matéria** e indica quais destas competências ela exercita.

| Código | Competência | O que a pessoa faz | Evidência típica |
| --- | --- | --- | --- |
| C1 | Fundamento operante | Explica e prevê o comportamento de código, sistema ou processo sem consultar a IA. | Previsão correta antes de executar; explicação curta de memória. |
| C2 | Enquadrar o problema | Transforma um pedido vago em objetivo verificável e identifica o que falta perguntar. | Pergunta de esclarecimento útil; critério de aceite testável. |
| C3 | Decompor e especificar | Divide o trabalho em recortes pequenos e escreve uma tarefa delegável com objetivo, contexto, limites e verificação. | Especificação que outra pessoa ou agente executa sem adivinhar. |
| C4 | Verificar | Lê o diff, executa, testa casos de borda e casos negativos e confere na fonte oficial. | Teste que reprova uma solução errada; defeito demonstrado. |
| C5 | Diagnosticar | Formula hipóteses, escolhe o teste que as diferencia e conclui com base em evidência. | Hipótese, teste discriminante, evidência e conclusão com limites. |
| C6 | Decidir com trade-offs | Compara alternativas por custo, risco, prazo e manutenção, incluindo não construir ou não usar IA. | Escolha justificada diante de restrições explícitas. |
| C7 | Segurança e dados | Protege segredos e dados pessoais (LGPD), respeita licenças e desconfia de conteúdo externo que tenta dar instruções. | Dado sensível removido do prompt; risco apontado na revisão. |
| C8 | Comunicar | Explica decisões, escreve PR, relato de bug ou resposta a cliente e declara a ajuda recebida. | Texto curto, verificável, com evidência anexada. |
| C9 | Aprender sozinho | Encontra e lê documentação oficial, confere a versão e adapta o exemplo ao próprio caso. | Referência à versão correta; adaptação que funciona. |

### 1.1 Escada de autonomia com IA

Use a escada **quando ela ajudar a avaliar a habilidade da aula**. Ela não é uma etapa obrigatória de toda aula. O princípio que vale sempre é: **ninguém delega o que ainda não consegue verificar.**

| Nível | Uso da IA | O aluno demonstra | Onde costuma aparecer |
| --- | --- | --- | --- |
| N0 · Sem IA | Nenhum. | Prevê, explica e executa o mecanismo básico. | Aulas que introduzem uma habilidade. |
| N1 · IA como tutora | Pede pista, explicação alternativa ou pergunta socrática. Não pede a solução. | Resolve por conta própria e explica o que mudou. | Prática guiada. |
| N2 · Auditar saída de IA | Recebe uma resposta pronta, gravada na aula, com defeito plausível. | Encontra o defeito, demonstra com teste ou evidência, corrige e verifica. | Aulas em que verificar é parte da habilidade. |
| N3 · Especificar e delegar | Escreve a tarefa para um agente e os critérios de aceite. | Aceita ou recusa o resultado com base em verificação própria. | Aulas de consolidação e missões. |
| N4 · Conduzir com agente | Conduz uma entrega de ponta a ponta com agente. | Revisa o diff, decide, mede o efeito e documenta a assistência. | Missões finais e projetos de portfólio. |

Regras:

- **Aula introdutória curta:** uma boa previsão e uma variação independente podem bastar. A prática com IA é opcional, e a ficha registra a escolha.
- **N3 em diante:** só aparece depois que a mesma habilidade teve evidência em N0, nesta ou em aula anterior.
- **N2:** usa respostas de IA gravadas no conteúdo, então a prática funciona offline e sem conta em serviço nenhum.
- **N3 e N4:** ficam na `mission` ou em projetos, com caminho alternativo para quem não tem acesso a ferramenta.

**Base de pesquisa.** Os estudos abaixo têm contexto limitado. Use-os como motivo para cautela, não como prova de efeito em programação.

- Bastani e colaboradores ([PNAS, 2025](https://doi.org/10.1073/pnas.2422633122)): experimento com estudantes do ensino médio em **matemática**. O acesso livre a um chat melhorou o desempenho durante a prática e piorou o resultado na prova feita sem a ferramenta. Uma versão com salvaguardas de tutoria atenuou essa perda.
- Prather e colaboradores ([2024](https://arxiv.org/abs/2405.17739)): observaram **21 sessões** de programação de iniciantes com assistência de IA. Quem já tinha boas estratégias se beneficiou. Quem tinha dificuldades metacognitivas foi atrapalhado ou enganado pelas sugestões.
- METR (2025): estudo controlado com desenvolvedores experientes em repositórios que conheciam, com as ferramentas do **início de 2025**. O uso de IA deixou as tarefas mais lentas, embora os participantes achassem que tinham ganhado tempo. Antes de citar números, consulte a [atualização de 2026](https://metr.org/blog/2026-02-24-uplift-update/).

A conclusão editorial é ensinar a verificar e a medir, e não apenas a pedir.

---

## 2. Princípios

1. **A avaliação vem antes do texto.** Primeiro se define o que o aluno vai demonstrar e como isso será observado. O texto existe para tornar essas atividades possíveis.
2. **Uma habilidade central por aula**, com no máximo duas ou três de apoio. Aprofundamentos vão para outra aula ou para um bloco marcado como opcional.
3. **Nada aparece antes de ser ensinado.** Termo, símbolo, flag ou ferramenta novos estão na lista fechada da ficha e são explicados antes do primeiro uso.
4. **Toda atividade pontuada mede algo que alguém erraria de verdade.** Os distratores vêm de concepções erradas registradas na ficha.
5. **A aula não pode ser concluída por cópia.** Se o enunciado entrega o algoritmo, a dica entrega o comando ou a resposta aparece antes da previsão, a atividade não mede nada.
6. **Afirmações técnicas têm fonte ou execução.** Limites, comportamentos, comandos e versões são conferidos na documentação oficial ou executados.
7. **O andaime diminui:** exemplo resolvido, exemplo para completar, caso independente. Quem já domina pode pular, com um diagnóstico curto.
8. **Situação de trabalho real.** A prática se apoia em um artefato do trabalho: ticket, PR, log, incidente, requisito ambíguo, código legado ou mensagem de cliente.
9. **O compromisso com a disciplina é preservado.** Quando a aula atende a uma matéria da faculdade, a tarefa exigida continua sendo um objetivo da aula. A situação de trabalho complementa essa tarefa, não a substitui.
10. **Tom sóbrio.** Sem "definitivo", "nível sênior", exclamações ou negrito em excesso.

---

## 3. Processo de geração em etapas

A aula **não** é gerada de uma vez. Cada etapa produz um artefato revisado antes da próxima. As etapas marcadas com 🔒 só avançam com aprovação humana. O conteúdo é escrito no **rascunho editorial** (`.cache/editorial/drafts/`) e só passa para `src/lessons/content/` depois da aprovação final.

```mermaid
flowchart LR
  E0["E0 Fontes"] --> E1["E1 Mapa do módulo 🔒"]
  E1 --> E2["E2 Ficha da aula 🔒"]
  E2 --> E3["E3 Avaliação primeiro 🔒"]
  E3 --> E4["E4 Rascunho: exemplos e prática"]
  E4 --> E5["E5 Rascunho: texto"]
  E5 --> E6["E6 Revisão independente"]
  E6 --> E7["E7 Checagem factual"]
  E7 --> E8["E8 Verificação e prévia"]
  E8 --> E9["E9 Leitura humana 🔒"]
  E9 --> E10["E10 Publicação"]
  E10 --> E11["E11 Observação"]
  E6 -- reprovada --> E4
  E11 -- dificuldades --> E3
```

| Etapa | Entrada | Saída | Quem decide |
| --- | --- | --- | --- |
| E0 Fontes | Material da disciplina, documentação oficial, versão da tecnologia. | Lista de fontes com versão e trecho (página, slide, arquivo). | Gerador. |
| E1 Mapa do módulo | Fontes e trilha de destino. | Tarefas exigidas pela disciplina, tarefas reais que um júnior executa com o tema, habilidades, pré-requisitos, concepções erradas e ordem das aulas. | Humano aprova. |
| E2 Ficha da aula | Mapa aprovado. | Ficha preenchida (seção 4). | Humano aprova. |
| E3 Avaliação primeiro | Ficha aprovada. | Missão, rubrica, atividades pontuadas com `activityId`, gabaritos, checks e soluções erradas que devem ser reprovadas. | Humano aprova. |
| E4 Rascunho: exemplos e prática | Avaliação aprovada. | Rascunho criado com `npm run aula -- nova` ou `revisar`, com exemplo resolvido, prática guiada e prática independente (e prática com IA, se a ficha previr). | Gerador. |
| E5 Rascunho: texto | Rascunho da E4. | `hook`, textos, termos, analogias, `recap` e `cards`, só o necessário para as atividades. | Gerador. |
| E6 Revisão independente | Ficha e rascunho, **sem** o raciocínio do gerador. | Relatório com nota por critério e problemas localizados (seção 10.2). | Agente revisor separado. |
| E7 Checagem factual | Rascunho. | Tabela de afirmações verificáveis, com fonte ou execução e veredito. | Agente ou humano. |
| E8 Verificação e prévia | Rascunho. | Relatório de `npm run aula -- verificar` e conferência em `npm run aula -- previa` (seção 3.1). | Gerador e automação. |
| E9 Leitura humana | Rascunho e relatórios. | Leitura completa, todas as atividades resolvidas como aluno, aprovação. | Humano. |
| E10 Publicação | Rascunho aprovado. | Conteúdo transferido para o catálogo, testes, narração e entrega conjunta (seção 3.1). | Humano. |
| E11 Observação | Aula publicada. | Registro de onde a pessoa travou e se resolveu um caso novo depois (seção 11). | Humano. |

### 3.1 Comandos do fluxo editorial

Execute a partir da raiz do Trilha. Os detalhes estão no [plano de evolução](PLANO_EVOLUCAO_DAS_AULAS.md#comandos-de-autoria-e-prévia).

```bash
# E4: criar o rascunho
npm run aula -- nova <id> --titulo "<título>" --trilha <trilha> --grupo <grupo>
# ou, para uma aula publicada (preserva os IDs existentes)
npm run aula -- revisar <id> --trilha <trilha>

# E8: relatório (posição na trilha, exercícios e seções adicionados ou retirados, clipes afetados)
npm run aula -- verificar <id>
# E8: prévia no leitor real, em origem própria (porta 5188 por padrão)
npm run aula -- previa <id>

# E10: depois de transferir conteúdo e metadados aprovados para o catálogo
npm run check && npm run lint && npm run test:run && npm run build
npm run narration:batch -- --lesson <id>
npm run narration:check
npm run release:joint
```

Na E8, confira na prévia:

- teclado, com foco visível;
- larguras de 320 e 360 px;
- `forced-colors`;
- retomada após recarregar;
- primeira tentativa, solução revelada e conclusão posterior.

Em aula revisada, o relatório precisa confirmar que `section.id`, `activityId` e `card.id` existentes foram preservados e que `revision` foi incrementada.

### 3.2 Regras de lote

- **Até três aulas por lote** (parâmetro do piloto). O lote seguinte começa depois da E9 do anterior.
- A narração roda **depois** da E9, para não gravar texto que ainda vai mudar.
- **No piloto, existe uma ficha só**, em `docs/fichas/so-sistemas-de-arquivos-e-comparacao.md`. A pasta será generalizada se o formato funcionar.

---

## 4. Ficha da aula (E2)

A ficha é o contrato da aula. O gerador não escreve conteúdo antes de ela ser aprovada.

```markdown
# Ficha: <id-da-aula>

## Posição
- Trilha(s) e etapa:
- Disciplina e tarefa exigida (se houver), com arquivo de origem:
- Pré-requisitos (aula e seção, com link) e conferência em src/lessons/prerequisites.ts:
- Próxima aula:
- Público: começando do zero | já conhece o básico

## Habilidade central
<verbo observável> + <condição> + <critério>

## Competências (C1–C9) e uso de IA
- Competências exercitadas:
- Nível de IA previsto (N0–N4) ou "sem prática com IA", com o motivo:

## Tarefa de trabalho real
Quem pede, em que situação, qual o custo do problema e que artefato a pessoa recebe.
Diga se ela é o objetivo principal ou um complemento da tarefa da disciplina.

## Lista fechada de conceitos novos
| Termo / símbolo / comando | Onde é ensinado (seção) | Já visto em (aula) |

## Concepções erradas (mínimo 3)
| Concepção errada | Por que é plausível | Atividade que a revela |

## Evidência final
O que a pessoa entrega na prática independente e na missão, e como se julga.

## Fontes
| Fonte | Versão | Trecho |

## Fora do escopo
O que fica para outra aula.

## Parâmetros
Número de atividades, duração e qualquer desvio dos parâmetros do piloto, com motivo.
```

### 4.1 Como escrever a habilidade central

| Fraco | Forte |
| --- | --- |
| Entender sistemas de arquivos. | Escolher o sistema de arquivos para um cenário com restrições de portabilidade, tamanho de arquivo, integridade e recuperação, e justificar pelo mecanismo (journaling, copy-on-write, checksums, limites). |
| Conhecer filas. | Implementar uma fila circular que distingue vazia de cheia e demonstrar com testes o caso de volta ao índice 0. |
| Saber requisitos. | Reescrever um requisito ambíguo como critério de aceite testável e apontar o que perguntar ao cliente. |
| Usar IA para programar. | Revisar uma função gerada por IA, escrever o teste que revela o defeito e corrigir. |

---

## 5. Anatomia da aula

Os tamanhos abaixo são **parâmetros do piloto**: de 20 a 40 minutos, de 3 a 5 seções e de 6 a 12 atividades pontuadas. A ficha pode justificar valores diferentes de acordo com o objetivo. Uma aula introdutória curta pode ter menos atividades.

| # | Momento | Blocos sugeridos | Regra |
| --- | --- | --- | --- |
| 1 | Abertura (`hook`) | — | Situação concreta em 2 a 4 frases: quem, quando, o que está em jogo. Sem hipérbole. |
| 2 | Diagnóstico | `reveal` ou `quiz` | **Antes de qualquer explicação.** Pede uma previsão ou decisão concreta. |
| 3 | Base nova | `terms`, `anatomy`, `analogy` | Apenas os itens da lista fechada. A analogia diz onde deixa de valer. |
| 4 | Exemplo resolvido | `anatomy`, `trace`, `flow`, `codeTabs`, `code` | Cada etapa tem nome que diz sua finalidade. Antes de mostrar a saída, um `reveal` pede a previsão. |
| 5 | Checagem | `quiz`, `order`, `classify` | Cenário com dado, log ou código. Distratores vêm das concepções erradas. |
| 6 | Prática guiada | `fill`, `python`, `sql`, `playground`, `terminal` | Andaime visível; as dicas avançam do sintoma para a estratégia e depois para um passo parcial. |
| 7 | Prática independente | `python`, `sql`, `playground`, `classify` | Caso inédito, com menos andaime e uma decisão que o enunciado não resolve. |
| 8 | Prática com IA (opcional) | `codeTabs` + atividade pontuada | Só quando ajuda a avaliar a habilidade (seção 7). |
| 9 | Fechamento | `recap`, `cards`, `mission` | `recap` com 3 a 5 frases. Cartões de recuperação. Missão com entregável e critérios de aceite. |

Mínimo para uma aula introdutória curta: momentos 1, 2, 4, 7 e 9.

Quando possível, o diagnóstico da **próxima** aula retoma uma habilidade desta (prática intercalada).

---

## 6. Regras por tipo de bloco

### `reveal` (previsão)

- Vem **antes** de qualquer bloco da aula que contenha a resposta.
- Pede algo concreto: o valor impresso, a linha que falha, o que muda após reiniciar, o comando que diferencia as hipóteses.
- A resposta explica o mecanismo, não apenas o resultado.

### `quiz`

- De 3 a 4 opções. Cada distrator corresponde a uma concepção errada da ficha.
- Opções com tamanho e tom parecidos. A correta não pode ser a mais longa nem a única detalhada.
- Proibido: alternativas absurdas, "todas as anteriores" e pegadinhas de redação.
- Prefira cenário com evidência (saída de comando, log, diff) a pergunta de definição.
- O feedback de cada opção explica o raciocínio que levaria àquela escolha, por que ele falha e como verificar.

Exemplo para o sintoma `ENOSPC` ("No space left on device") com `df -h` mostrando espaço livre:

| Opção | Concepção errada por trás |
| --- | --- |
| `df -i`, para ver se os inodes acabaram ✅ | — |
| `ls -ld` no diretório, para conferir a permissão de escrita | Confunde falta de espaço com falta de permissão. Permissão negada gera `EACCES` ("Permission denied"). |
| `quota -s`, para ver a cota do usuário | Plausível, mas cota estourada gera `EDQUOT` ("Disk quota exceeded"). |
| `lsof +L1`, para achar arquivo apagado ainda aberto | Plausível, mas nesse caso o `df -h` mostraria o espaço ocupado, o que contradiz a evidência dada. |

### `classify` e `order`

- Cada item exige raciocínio. Se dá para acertar procurando uma palavra-chave igual ao nome da categoria, reescreva.
- Inclua pelo menos um item de fronteira.
- A `explanation` justifica os itens difíceis.

### `terminal`

- No primeiro uso, o `goal` pode mostrar o comando, já decomposto em `anatomy`. Nos passos seguintes, descreve a **intenção** ("descubra se os inodes acabaram").
- O `hint` aponta a ideia ou a flag. Só traz o comando completo no passo de introdução.
- Depois de uma saída importante, um `quiz` ou `reveal` pede a interpretação. O que se avalia é ler a saída, não digitar.
- O `intro` informa onde a pessoa está e o que existe no diretório.

### `python`, `sql` e `playground`

- O `task` descreve comportamento, entradas, saídas e restrições. Não descreve o algoritmo linha a linha, exceto em prática guiada declarada como tal.
- Na prática independente, pelo menos uma decisão fica em aberto: estrutura, ordem das regras, tratamento de um caso ou interpretação de uma evidência.
- **O código inicial não demonstra a habilidade central e não é aprovado.** Ele pode cumprir checks de apoio (por exemplo, a versão correta no exemplo P2), mas precisa falhar em pelo menos um check ligado à habilidade central. O teste `a solução cumpre todos os objetivos e o código inicial não`, em [solutions.test.ts](../src/lessons/solutions.test.ts), já reprova código inicial que passa em todos os checks.
- Os checks testam comportamento observável: caso vazio, limites, volta ao início, entrada inválida e ordem. Não dependem de nomes internos que o enunciado não fixou.
- Registre na avaliação (E3) pelo menos duas soluções erradas plausíveis, como erro de uma posição, caso vazio ou regra na ordem errada. Os checks precisam reprová-las. Para isso, use o padrão que já existe em `solutions.test.ts`, que altera a solução de referência (por exemplo, troca `ROLLBACK` por `COMMIT`) e espera um check falhando.
- Uma solução correta diferente da referência deve passar.
- O gabarito não contradiz o texto da aula.

### `trace`, `flow` e `anatomy`

- Antes de avançar no `trace`, a pessoa prevê o estado ou a saída.
- Cada etapa do `flow` diz o que acontece e por quê.
- No `anatomy`, toda parte com `label` tem `note`.

### `analogy`

- No máximo uma por conceito, dizendo onde deixa de valer.

### `cards`

- A frente pede recuperação ou aplicação ("Por que `df -h` pode mostrar espaço livre e a gravação falhar?"), não definição decorada.
- O verso é curto e verificável. Em revisões, preserve o `card.id`.

### `mission`

- Entregável concreto e critérios de aceite verificáveis.
- Se houver uso de IA, declara o nível permitido e o que registrar: prompt sem dados sensíveis, sugestão aceita ou corrigida, verificação executada e resultado.
- Tem caminho alternativo sem ferramenta de IA e sem ambiente local.
- Quando a aula atende a uma disciplina, a missão inclui a tarefa exigida.

---

## 7. Prática com IA

Inclua quando verificar, especificar ou decidir sobre uma saída de IA fizer parte da habilidade. Não inclua só para cumprir uma etapa.

### 7.1 Padrões de exercício

| Padrão | Como funciona | Blocos | Competências |
| --- | --- | --- | --- |
| P1 Auditar resposta | A aula mostra uma resposta "da IA" com 1 ou 2 defeitos plausíveis. O aluno aponta, demonstra e corrige. | `codeTabs` (pedido + resposta) e `quiz` / `python` / `sql` | C4, C1 |
| P2 Teste que reprova | O aluno escreve um teste que reprova a implementação defeituosa e aprova a correta. | `python` | C4 |
| P3 Especificar a tarefa | O aluno completa uma especificação (objetivo, contexto, limites, verificação) ou classifica pedidos como delegáveis ou não. | `fill`, `classify` | C2, C3 |
| P4 Comparar respostas | Duas respostas para o mesmo pedido; o aluno escolhe com base em evidência e restrições. | `codeTabs` e `quiz` | C6, C4 |
| P5 Quando não usar | Classificar situações: dado pessoal, segredo, licença restrita, instrução escondida em documento externo, tarefa que a pessoa não consegue verificar. | `classify` | C7, C6 |
| P6 Depurar com evidência | Em vez de "conserta para mim", o aluno monta o pedido com hipótese, log relevante e o que já foi descartado. | `order`, `fill` | C5, C3 |
| P7 Medir o efeito | Na missão, comparar tempo e defeitos encontrados com e sem IA em tarefas parecidas. | `mission` | C6, C9 |

Exemplo de P2 em `python`:

```python
# Implementação sugerida pela IA (visível, não deve ser alterada)
def desenfileirar_ia(fila): ...

# Função do aluno
def testar(desenfileirar) -> bool:
    """True se desenfileirar se comporta corretamente, False caso contrário."""
    # TODO: monte cenários (vazia, cheia, volta ao índice 0) e compare resultados
    return True
```

A versão correta é definida dentro do check, para não entregar a solução. Os checks esperam:

- `testar(desenfileirar_ia) == False`: este é o check da habilidade central;
- `testar(versao_correta) == True`: este é um check de apoio, que impede um teste que reprova tudo.

O código inicial passa no segundo check e falha no primeiro. Por isso fica sem aprovação, como pede a regra da seção 6.

### 7.2 Catálogo de defeitos plantados

| Tipo | Exemplo |
| --- | --- |
| Caso de borda | Fila circular que confunde vazia com cheia quando `inicio == fim`. |
| API inventada ou desatualizada | Opção inexistente na versão indicada, ou função descontinuada. |
| Solução que ataca o sintoma | Para inodes esgotados, apagar `/var/log` inteiro: destrói evidência e não remove a causa. |
| Segurança | SQL montado por concatenação, segredo no cliente, CORS aberto para qualquer origem. |
| Teste que não testa | `assert` que sempre passa, mock que substitui o próprio código testado. |
| Excesso de escopo | Pedido pequeno respondido com refatoração ampla e dependência nova. |
| Afirmação confiante e errada | Explicação fluente com um fato técnico incorreto. |
| Dado sensível no prompt | Pedido de ajuda com token, CPF ou log de produção sem anonimizar. |

Regras:

- A resposta aparece identificada como **"Resposta gerada para estudo, com defeitos intencionais"**.
- O gabarito explica o defeito, como demonstrá-lo e como teria sido evitado.

---

## 8. Autenticidade e mercado

### 8.1 Artefatos de trabalho

| Artefato | Uso na aula |
| --- | --- |
| Ticket ou issue | Ponto de partida, com informação incompleta de propósito. |
| Pull request | Revisão de diff, gerado por IA ou por um "colega". |
| Log ou saída de monitoramento | Diagnóstico com hipóteses. |
| Requisito ou mensagem de cliente | Enquadramento: o que perguntar e o que é verificável. |
| Código legado | Ler antes de mudar; mudança mínima com teste de regressão. |
| Relato de incidente | Ordem dos fatos, causa, correção e prevenção. |

Ao longo de um módulo, varie os tipos de artefato. Dados simulados recebem a marca **"Dados fictícios para estudo"**.

### 8.2 Pergunta de calibragem

Antes de aprovar a ficha, responda: **"O que uma pessoa júnior faria com isso na primeira semana de trabalho, usando IA?"** Conteúdo exigido pela faculdade que não aparece no trabalho continua na aula, com a explicação de para que ele serve: prova, base para outra matéria ou entrevista.

### 8.3 Missões e portfólio

As missões finais de módulo produzem algo apresentável: repositório com README, decisões registradas, testes e, se houver uso de IA, uma seção "Como a IA foi usada e verificada". Veja o [guia de projeto](GUIA_PROJETO_DE_AULAS.md#projete-missões-que-comecem-pelo-problema-da-organização).

---

## 9. Adaptação por tipo de conteúdo

| Tipo | Prática que conta | Evidência | Cuidado |
| --- | --- | --- | --- |
| Programação | Prever saída, completar, implementar variação, depurar, testar. | Checks com casos de borda e soluções erradas reprovadas. | Cada trecho de código tem um propósito nomeado. |
| Teoria de computação (SO, redes, algoritmos) | Rastrear estado, prever comportamento, simular em código, interpretar medições, comparar por mecanismo. | `trace` com previsão, simulação em `python`, cenário com números. | Uma tabela comparativa não substitui prática: cada linha precisa de um caso que a use. |
| Ferramentas e infraestrutura | Executar, interpretar saída, recuperar de erro, desfazer. | Interpretação da saída e passo de recuperação. | O terminal guiado avalia leitura e escolha, não digitação. |
| Dados e SQL | Consultar, conferir denominador, detectar duplicação e nulos, validar com amostra manual. | Checks sobre o resultado e sobre casos com nulos e duplicatas. | Resultado plausível não é resultado correto. |
| Requisitos, produto e QA | Reescrever, classificar, priorizar, escrever critério de aceite e caso de teste. | `classify` com itens de fronteira, `fill`, rubrica na missão. | Evite atividades resolvidas por palavra-chave. |
| Carreira e comunicação | Simular, revisar texto, responder com evidência. | Rubrica e comparação com resposta modelo comentada. | Feedback de IA é sugestão: o aluno avalia e decide. |

---

## 10. Controle de qualidade

### 10.1 Testes existentes primeiro, regras novas depois

Antes de criar automação nova, use o que já existe:

| Já existe | O que cobre |
| --- | --- |
| `solutions.test.ts` | A solução cumpre todos os checks; o código inicial não cumpre todos; padrão de solução alterada que deve falhar. |
| `lessons.test.ts`, `courses.test.ts`, `prerequisites.test.tsx` | Estrutura das aulas, ordem dos cursos e pré-requisitos sem ciclos. |
| `editorialProgress.test.tsx` | Retomada, IDs e revisões após editar. |
| `npm run aula -- verificar` | Posição na trilha, exercícios e seções alterados, clipes afetados. |
| `npm run narration:check` | Alinhamento entre texto e áudio. |

As regras abaixo são **candidatas**. No piloto, a revisão independente as confere manualmente. Só se automatiza a regra que o piloto mostrar útil e com poucos falsos positivos.

| ID | Regra candidata |
| --- | --- |
| L1 | A primeira seção tem previsão ou diagnóstico antes do primeiro bloco expositivo longo. |
| L2 | `terminal`: o `hint` traz o comando aceito por inteiro fora do passo de introdução. |
| L3 | `terminal`: o `goal` traz o comando literal depois que ele já apareceu. |
| L4 | `quiz`: a opção correta tem mais de 1,5 vez o tamanho médio das outras. |
| L5 | Linguagem promocional ("definitiv", "nível sênior", "incrível") ou exclamações em excesso. |
| L6 | Solução errada registrada na E3 passa em todos os checks. |
| L7 | `cards`: a frente começa com "O que é". |
| L8 | `mission` sem critério de aceite verificável. |

### 10.2 Rubrica da revisão independente (E6)

O revisor é um agente **diferente** do gerador, com contexto limpo. Recebe a ficha, o rascunho e este guia, e não recebe o raciocínio do gerador. Dá nota 0, 1 ou 2 por critério e aponta a seção e o bloco de cada problema. Critérios que a ficha declara como não aplicáveis ficam fora da conta.

| # | Critério | 2 | 1 | 0 |
| --- | --- | --- | --- | --- |
| R1 | Habilidade central | Clara e avaliada na prática independente e na missão. | Avaliada só em parte. | Vaga ou não avaliada. |
| R2 | Diagnóstico | Previsão concreta antes da explicação. | Depois de parte da explicação. | Ausente ou depois da resposta. |
| R3 | Nada sem explicação | Todo termo novo está na ficha e é ensinado antes do uso. | 1 ou 2 termos menores sem explicação. | Termos importantes sem explicação. |
| R4 | Exemplo resolvido | Subobjetivos nomeados e previsão antes da saída. | Sem subobjetivos ou sem previsão. | Ausente. |
| R5 | Distratores | Plausíveis e ligados a concepções erradas. | Algum fraco. | Algum absurdo. |
| R6 | Prática independente | Caso inédito com decisão em aberto. | Caso inédito, mas o enunciado decide tudo. | Repete o exemplo ou é transcrição. |
| R7 | Andaime | Diminui ao longo da aula. | Irregular. | Constante ou inexistente. |
| R8 | Prática com IA (se prevista) | Adequada à habilidade, defeito realista, verificação exigida. | Superficial. | Acima do nível do aluno ou sem verificação. |
| R9 | Coerência | Texto, gabaritos, checks e cards concordam. | Pequena inconsistência. | Contradição (ex.: o texto recomenda exFAT e o gabarito, FAT32). |
| R10 | Exatidão técnica | Afirmações conferidas, sem erro. | Imprecisão menor. | Erro factual. |
| R11 | Autenticidade e disciplina | Tarefa da disciplina preservada; artefato real conduz a prática. | Contexto real só na abertura. | Tarefa da disciplina perdida ou nenhum contexto. |
| R12 | Tom e densidade | Sóbrio, focado, escopo contido. | Algum exagero ou excesso de tópicos. | Promocional ou lista de termos. |

**Aprovação (parâmetro do piloto):**

- nenhum 0 em R3, R5, R6, R9 ou R10;
- pelo menos 83% dos pontos possíveis, o que equivale a 20 de 24 quando todos os critérios se aplicam.

Se não atingir, o rascunho volta para a E4 com o relatório.

### 10.3 Checagem factual (E7)

1. Extrair as afirmações verificáveis: números, limites, comandos e flags, mensagens de erro, comportamentos, versões e comparações.
2. Registrar para cada uma a fonte oficial (com versão) ou o comando executado e sua saída.
3. Marcar como **confirmada**, **corrigida** ou **removida**. Afirmação sem fonte e sem execução sai da aula.
4. Dar atenção redobrada às tabelas comparativas, onde os erros se concentram.

### 10.4 Sinais de alerta

Se a revisão encontrar qualquer um destes, o rascunho volta:

- O `reveal` pergunta algo que um bloco anterior já respondeu.
- Um distrator pode ser descartado sem conhecer o assunto.
- O enunciado de prática independente descreve a sequência de `if`.
- A dica do terminal é "Digite: <comando>" em passos que avaliam escolha.
- Uma seção de "continuidade" introduz mais de três termos sem ensiná-los.
- Uma afirmação técnica aparece sem fonte em tabela comparativa.
- A tarefa exigida pela disciplina saiu da aula sem decisão registrada.

---

## 11. Observação depois da publicação (E11)

O Trilha Mod é de uso pessoal e funciona offline. O registro de progresso ([progress.ts](../src/lessons/progress.ts)) guarda, por atividade:

- **acerto na primeira tentativa** (`answers`);
- **conclusão posterior** (`completed`);
- **solução revelada** (`solutionRevealed`).

Por aula, guarda também a seção mais avançada que foi aberta (`reached`).

Não há dados agregados de vários alunos. Por isso, contar erros por alternativa ou medir abandono por seção exigiria coletar dados novos, e isso fica fora do piloto.

| Sinal no registro | Leitura provável | Ação |
| --- | --- | --- |
| Erro na primeira tentativa e conclusão posterior sem revelar a solução | Aprendeu durante a atividade. | Nenhuma; confirmar com caso novo em outra sessão. |
| Solução revelada sem conclusão posterior | Andaime ou dicas insuficientes. | Revisar dicas e o exemplo anterior. |
| Acerto na primeira tentativa em todas as atividades de uma seção | Seção fácil demais ou resposta entregue antes. | Conferir a ordem dos blocos e os distratores. |
| A seção mais avançada (`reached`) para sempre no mesmo ponto | Carga excessiva ou problema de ambiente. | Observar uma sessão e registrar. |

No piloto, registre manualmente em `docs/fichas/<id>.md`, seção "Observação":

| Data | Onde travou (seção e bloco) | O que tentou | Dica ou ajuda usada | Resolveu? | Caso novo em outra sessão: resolveu? |
| --- | --- | --- | --- | --- | --- |

Esse registro alimenta a próxima revisão. Ao corrigir, siga o [plano de evolução](PLANO_EVOLUCAO_DAS_AULAS.md):

- preserve `section.id`, `activityId` e `card.id`;
- incremente `revision`;
- crie outro `activityId` quando a atividade passar a avaliar outra habilidade.

---

## 12. Prompts para agentes

Envie sempre este guia e o [guia de projeto](GUIA_PROJETO_DE_AULAS.md). Inclua também uma aula de referência; hoje, [Onde o dado mora](../src/lessons/content/ondeODadoMora.ts).

### 12.1 Gerador: ficha (E2)

```text
Preencha a ficha da aula <id> seguindo docs/GUIA_GERACAO_DE_AULAS.md, seção 4.
Entradas: mapa do módulo aprovado <link>, fontes <lista com versão>, tarefa da disciplina <arquivo>.
Regras:
- Uma habilidade central: verbo observável + condição + critério.
- Se houver tarefa de disciplina, ela continua sendo objetivo da aula.
- Lista fechada de conceitos novos.
- Pelo menos 3 concepções erradas reais, com o motivo de serem plausíveis.
- Diga se a aula terá prática com IA e por quê (ela é opcional em aula introdutória curta).
- Declare o que fica fora do escopo e qualquer desvio dos parâmetros do piloto.
Não escreva conteúdo da aula. Entregue só a ficha.
```

### 12.2 Gerador: avaliação (E3)

```text
Com a ficha aprovada <link>, escreva a avaliação da aula <id> antes do texto:
- Missão com entregável e critérios de aceite verificáveis (incluindo a tarefa da disciplina, se houver).
- Atividades pontuadas com activityId, gabarito e feedback por opção.
- Cada distrator ligado a uma concepção errada da ficha (indique qual).
- Para python/sql/playground: código inicial que falha em pelo menos um check da habilidade
  central, solução de referência, uma solução correta alternativa e pelo menos duas soluções
  erradas plausíveis que os checks precisam reprovar.
- Prática com IA (padrões P1–P6) somente se a ficha a previr.
Não escreva texto explicativo ainda.
```

### 12.3 Gerador: rascunho (E4, E5 e E8)

```text
Com a ficha e a avaliação aprovadas, crie e edite o RASCUNHO. Não escreva em src/lessons/content.
1. Aula nova: npm run aula -- nova <id> --titulo "<título>" --trilha <trilha> --grupo <grupo>
   Aula existente: npm run aula -- revisar <id> --trilha <trilha>
2. Edite o arquivo indicado em .cache/editorial/drafts/, no formato LessonContent
   (src/lessons/types.ts), seguindo as seções 5 e 6 do guia:
   - diagnóstico antes de qualquer explicação;
   - cada termo da lista fechada ensinado antes do primeiro uso, e nenhum termo fora da lista;
   - exemplo resolvido com subobjetivos e previsão antes da saída;
   - andaime que diminui até a prática independente;
   - tom sóbrio, sem seções de "continuidade" fora do escopo da ficha.
3. Em revisão: preserve section.id, activityId e card.id existentes e incremente revision.
4. Rode npm run aula -- verificar <id> e anexe o relatório.
5. Liste as afirmações técnicas verificáveis que você fez, com a fonte de cada uma.
Não transfira para o catálogo, não gere narração e não faça commit.
```

### 12.4 Revisor independente (E6)

```text
Você é revisor pedagógico e técnico. Não edite arquivos.
Entradas: docs/GUIA_GERACAO_DE_AULAS.md, a ficha <link> e o rascunho <arquivo em .cache/editorial/drafts>.
1. Resolva todas as atividades como um aluno que só leu os blocos anteriores. Registre onde foi
   possível acertar sem entender (por eliminação, cópia ou resposta dada antes).
2. Liste todo termo, símbolo ou flag usado antes de ser explicado.
3. Avalie cada distrator: é plausível? Que concepção errada representa?
4. Procure contradições entre texto, gabaritos, checks e cards.
5. Confira se a tarefa da disciplina foi preservada.
6. Aponte afirmações técnicas suspeitas para a checagem factual.
7. Dê nota 0, 1 ou 2 em R1–R12 (seção 10.2), com seção e bloco de cada problema, e marque os
   critérios não aplicáveis segundo a ficha.
8. Verifique os sinais de alerta da seção 10.4.
Conclua com APROVADA ou REPROVADA conforme a seção 10.2. Seja específico; elogios não são necessários.
```

---

## 13. Piloto: "Sistemas de arquivos" (26.2)

Este é o esboço que a ficha do piloto deve detalhar. Ele não é a aula final.

### 13.1 Objetivo preservado

A tarefa da disciplina, a **análise comparativa entre NTFS, ext4, FAT32/exFAT, APFS, Btrfs e ZFS**, continua sendo o objetivo principal. A missão atual de [soSistemasArquivos.ts](../src/lessons/content/soSistemasArquivos.ts#L425-L435) fica, com critérios de aceite mais claros.

**Habilidade central.** Escolher o sistema de arquivos para um cenário com restrições (sistemas operacionais envolvidos, tamanho de arquivo, integridade, snapshots, recursos da máquina) e justificar pelo mecanismo: journaling, copy-on-write, checksums e limites.

**Prática complementar.** Um incidente com `ENOSPC` mostra inodes e links em uso. Ele apoia a comparação, sem substituí-la.

### 13.2 Concepções erradas a confrontar

| Concepção errada | Atividade que a revela |
| --- | --- |
| "Journaling protege contra corrupção silenciosa (bit-rot)." | `classify` com cenários de queda de energia e de bit-rot. |
| "FAT32 serve para qualquer pendrive." | Cenário com arquivo de 8 GB na prática independente. |
| "Copy-on-write é sempre melhor." | Cenário de banco de dados com escrita aleatória intensa. |
| "Se `df -h` mostra espaço livre, dá para gravar." | Diagnóstico do incidente complementar. |
| "`rm` libera o espaço na hora." | `trace` da seção 13.3. |

### 13.3 Correção do `trace` de links

São dois casos diferentes, e cada um precisa de uma demonstração própria:

1. **Hard link.** Crie `relatorio.txt`, crie `copia.txt` com `ln` e apague `relatorio.txt`. O contador de links cai de 2 para 1 e os dados continuam acessíveis por `copia.txt`. Não há nada a liberar, porque ainda existe um nome.
2. **Arquivo aberto.** Um processo abre `app.log`, que tem **um único link**. Depois, `rm app.log` remove esse último nome e o contador vai a 0. Mesmo assim, o espaço continua ocupado enquanto o processo mantiver o descritor aberto. `lsof +L1` mostra o arquivo, e o espaço só é liberado quando o processo fecha o descritor ou termina.

Apagar o nome original enquanto outro hard link existe **não** demonstra o caso do arquivo aberto. Referência: [unlink(2)](https://man7.org/linux/man-pages/man2/unlink.2.html).

### 13.4 Ajustes na aula existente

| Problema atual | Ajuste |
| --- | --- |
| O `reveal` sobre inodes vem depois do quiz que já dá a resposta. | Mover a previsão para antes do quiz ou trocar a pergunta. |
| Distratores absurdos ("reiniciar a CPU", `chmod 777 /`). | Usar distratores plausíveis, como no exemplo da seção 6. |
| O Python de nível 3 entrega a árvore de `if`, e o gabarito recomenda FAT32 contra o próprio texto. | Dar cenários e restrições, deixar a ordem das regras para o aluno e alinhar o gabarito ao texto (exFAT para mídia entre sistemas). |
| As dicas do terminal repetem o comando do objetivo. | Objetivo descreve a intenção; dica aponta a flag; `quiz` de interpretação depois da saída. |
| Termos sem explicação (ARC, RAID-Z, `recordsize`, `nodatacow`, VSS, EFS). | Ensinar os que a comparação usa e retirar os outros. |
| "USN Journal" apresentado como o journaling do NTFS. | Corrigir: o journal de recuperação do NTFS é o `$LogFile`; o USN Journal registra alterações. Confirmar na documentação da Microsoft na E7. |
| Tom promocional ("Matriz definitiva", "nível sênior"). | Reescrever com tom sóbrio. |

Prática com IA candidata (P1): uma resposta "da IA" afirma com segurança que o journaling do ext4 detecta bit-rot nos dados. O aluno aponta o erro, explica a diferença entre journaling e checksums de dados e indica qual sistema da tabela atende ao cenário.

---

## 14. Checklist de aceite

**Ficha e avaliação**

- [ ] Ficha aprovada, com habilidade central, tarefa da disciplina preservada, lista fechada, concepções erradas, fora de escopo e parâmetros.
- [ ] Avaliação escrita antes do texto e aprovada.

**Conteúdo**

- [ ] Diagnóstico antes da explicação; nenhum `reveal` depois da própria resposta.
- [ ] Todo termo novo ensinado antes do uso.
- [ ] Distratores plausíveis, cada um ligado a uma concepção errada.
- [ ] Prática independente com decisão em aberto.
- [ ] Código inicial sem aprovação e falhando na habilidade central; soluções erradas registradas reprovadas; solução alternativa aprovada.
- [ ] Prática com IA, se prevista, adequada à habilidade e com verificação exigida.
- [ ] Dados simulados marcados como fictícios.

**Revisão**

- [ ] Revisão independente aprovada (seção 10.2), com relatório anexado à ficha.
- [ ] Checagem factual com fonte ou execução para cada afirmação verificável.
- [ ] Leitura humana completa, com todas as atividades resolvidas como aluno.

**Fluxo editorial e técnico**

- [ ] Rascunho criado com `npm run aula -- nova` ou `revisar`, relatório de `verificar` conferido.
- [ ] `section.id`, `activityId` e `card.id` existentes preservados; `revision` incrementada em revisões.
- [ ] Pré-requisitos com links reais e `src/lessons/prerequisites.ts` sem ciclos; alternância entre "começando do zero" e "já conheço o básico" sem marcar aulas puladas como concluídas.
- [ ] Prévia (`npm run aula -- previa`) conferida por teclado com foco visível, a 320 e 360 px e em `forced-colors`; retomada, primeira tentativa, solução revelada e conclusão posterior funcionando.
- [ ] `npm run check`, `npm run lint`, `npm run test:run` e `npm run build` sem erro.
- [ ] Narração gerada depois da aprovação (`npm run narration:batch -- --lesson <id>`) e `npm run narration:check` sem pendências nas vozes Santa e Dora.
- [ ] Entrega conjunta para web e Android (`npm run release:joint`) com paridade offline verificada.
- [ ] Registro de observação iniciado na ficha (seção 11).

---

## Referências

Didática geral, já usada no [guia de projeto](GUIA_PROJETO_DE_AULAS.md#evidência-de-pesquisa-aplicada-à-autoria): PRIMM (Sentance, Waite e Kallia, 2019), subobjetivos (Margulieux, Morrison e Decker, 2020), recuperação e espaçamento (Roediger e Karpicke, 2006; Cepeda e colaboradores, 2008) e feedback explicativo (Butler, Godbole e Marsh, 2013).

Também orientam este guia:

- Wiggins, G.; McTighe, J. *Understanding by Design* (desenho reverso).
- van Merriënboer, J.; Kirschner, P. *Ten Steps to Complex Learning*.
- Kalyuga, S. e colaboradores (2003). Efeito de reversão da expertise.
- Rohrer, D.; Taylor, K. (2007). Prática intercalada.

Uso de IA na aprendizagem e no trabalho:

- Bastani, H. e colaboradores (2025). Generative AI without guardrails can harm learning. *PNAS*. https://doi.org/10.1073/pnas.2422633122
- Prather, J. e colaboradores (2024). The Widening Gap: The Benefits and Harms of Generative AI for Novice Programmers. https://arxiv.org/abs/2405.17739
- METR (2025). Estudo com desenvolvedores experientes de código aberto, início de 2025. Atualização: https://metr.org/blog/2026-02-24-uplift-update/

As referências sem link (Wiggins e McTighe, van Merriënboer, Kalyuga, Rohrer) não foram conferidas. Confira o link e a versão antes de citá-las em uma aula.
