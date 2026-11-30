# Plano de melhorias e desenvolvimento do Trilha Mod

Consolidado em 29 de novembro de 2026, com atualização dos estados em 30 de novembro. Este arquivo reúne o trabalho identificado nas conversas de auditoria e nos documentos do Trilha Mod. Use a [próxima ordem](proxima%20ordem.md) para a tarefa ativa, o [prompt de auditoria](docs/prompt-auditoria-pedagogica-trilha-mod.md) para executar a revisão e o [guia de autoria](docs/GUIA_PROJETO_DE_AULAS.md) para projetar aulas e avaliações. Os documentos especializados conservam os detalhes e as evidências das rodadas.

## Como usar este plano

- **P0** indica erro de correção, risco para dados ou bloqueio importante. **P1** é a próxima melhoria estruturante. **P2** é evolução depois dos pilotos. Essas prioridades foram propostas para ordenar o trabalho.
- **Confirmado** indica um caso reproduzido. **Revalidar** indica um achado histórico ou uma implementação que ainda pede teste no cenário de uso previsto. **Parcial** indica que já existe uma primeira versão com uma lacuna descrita. **Proposta** indica trabalho a desenvolver. **A decidir** indica que a escolha depende de resultado de piloto ou decisão de produto.
- Registre o próximo item, arquivos afetados, dependências e critérios de aceite na [próxima ordem](proxima%20ordem.md). Mantenha uma tarefa principal. Agrupe ajustes pequenos e independentes quando fizer sentido. Coordene mudanças em arquivos compartilhados e registre, por rodada, o que foi implementado e verificado.
- Preserve identificadores, progresso, créditos e licença. Use uma fonte editorial para web e Android. Trate a reprodução no ambiente local, a medição com alunos, o teste em aparelho e a conferência da versão pública como verificações com evidências próprias.

## Base já encontrada no projeto

| Entrega encontrada | Trabalho que permanece |
| --- | --- |
| Terminal multilinha, CI, auditoria do catálogo, retomada por seção, IDs de atividades e prévia editorial. | Exercitar as regressões a cada lote e aplicar o fluxo de revisão ao catálogo atual. [Estabilização](docs/RELATORIO_ESTABILIZACAO.md) · [Fluxo editorial](docs/PLANO_EVOLUCAO_DAS_AULAS.md) |
| Percurso Web, missão com resultado e evidência por critério, laboratório de diagnóstico e prática de persistência. | Observar um iniciante e evoluir de roteiro guiado para tarefa independente. [Percurso](docs/PERCURSO_WEB.md) · [Avaliação](docs/COMO_AVALIAR_APRENDIZAGEM.md) |
| Recomendador Web com seleção e plano salvo localmente. Há também planos por trilha e importação de proposta de agente. | Revisar cobertura, retomada e a relação entre os dois fluxos. [Recomendador](docs/RELATORIO_RECOMENDADOR.md) · [Planos por trilha](docs/aplicativo-adaptativo.md) |
| Simulação de freelancer com briefing, primeira entrega, mudança de requisito e entrega final. | Acrescentar investigação aberta, comparação de alternativas e avaliação de resultado. [Cenário atual](src/freelancer/bookingScenario.ts) |
| Android offline, área local de perfil, notas, favoritos, rascunhos, backup e entrega conjunta. Há testes de backup e artefatos locais. | Conferir a matriz no aparelho e testar a transferência entre computador e Android usando o fluxo já implementado. [Inventário Android](docs/frente-2-inventario-funcionalidades.md) · [Backup](src/offline/backup.test.ts) |
| Trilha de Rust com 30 aulas e narração, além das matérias 26.2 com 11 aulas novas registradas no mapa. | Rever a progressão para iniciantes, os projetos e as fontes por disciplina. Direitos Humanos depende de material. [Rust](src/roadmaps/rust.ts) · [Mapa 26.2](docs/frente-1-mapa-cobertura-26-2.md) |

## P0 · Corretor, conteúdo e confiabilidade

### Achados de React, Tailwind e progresso

| Item | Estado | Entrega verificável |
| --- | --- | --- |
| React · Foco no lugar certo | Confirmado | O gabarito consegue mover o foco na prévia e recebe aprovação no corretor. Uma solução que não move foco falha. Testar em navegador real e conservar o foco do editor. |
| React · Relatório sob demanda | Confirmado | A verificação lê o conteúdo renderizado. Confirma que o aviso aparece e sai quando chega o relatório. Rejeita ausência de aviso e de relatório, de acordo com o critério. |
| React · Pedidos por cliente | Confirmado | Ao trocar rapidamente de cliente, resultado, erro e carregamento pertencem à solicitação atual. Testar chegada tardia, falha e recuperação. Explicar a limpeza do efeito na primeira prática de busca. |
| Tailwind · responsividade e foco | Confirmado | O corretor rejeita grade com rolagem horizontal em 320/360 px e foco invisível. A solução válida passa abaixo, no entorno e acima do breakpoint. Confira a ação do botão e o comportamento visual. |
| Tailwind v4 · foco em cores forçadas | Confirmado | Execute o projeto Vite real e navegue com Tab em cores normais e forçadas. O botão mostra foco visível nos dois modos. A aula declara versão e requisitos de ambiente e explica a diferença da prática em CSS. |
| Primeira tentativa no playground | Confirmado | Uma ação intencional inicia a tentativa avaliada. Falha seguida de acerto continua registrada como falha na primeira e sucesso posterior. Digitação, prévia, gabarito e resultado tardio de execução têm tratamento próprio. Teste também os componentes que compartilham o registro. |

Os passos de reprodução, as fontes e os casos negativos estão no [prompt de auditoria](docs/prompt-auditoria-pedagogica-trilha-mod.md#73-reproduza-e-corrija-as-falhas-já-observadas). Conserve a proteção dos executores e os dados de estudo ao alterar a avaliação.

### Revisão do site e regressões

Os 21 achados históricos têm instruções e evidências próprias no [plano de correção](docs/plano-correcao-trilha-mod.md) e no [relatório de 23 de novembro](docs/revisao-site-2026-11-23.md). Revalide antes de implementar. Alguns fluxos foram modificados posteriormente. Abra a tarefa no grupo correspondente e registre o resultado por número.

| Frente | Itens a conferir e critério de aceite |
| --- | --- |
| Privacidade, sessão e contribuições | **1, 2, 9, 10, 11 e 17.** Limpar texto de busca e dados de autenticação da coleta, encerrar a sessão da API ao sair e testar estados de visitante, sessão e falha. Renovar o desafio ao reenviar contribuição e conferir destino do catálogo, repositório, branch e suporte do fork com serviços simulados. |
| Estudo, acessibilidade e progresso | **3, 4, 6, 7, 8 e 20.** Conferir primeira tentativa, Modo Curso sem rolagem em tela estreita, isolamento do progresso entre trilhas, vencimento do cartão esquecido, nomes acessíveis das caixas de progresso e registro da revisão pelo terminal. Há correção anterior de navegação e seleção de tópico para preservar. [Revisão de navegação](docs/revisao-trilhas-2026-11-19.md) |
| Catálogo e links | **5, 13, 16, 18 e 19.** Conferir domínio, HTML, canonical, imagens sociais, sitemap, robots e `llms.txt` do fork. Testar fragmentos inválidos, texto e destino de atalhos e contagem coerente no README e no catálogo. |
| Narração, desempenho e testes | **12, 14, 15 e 21.** Conferir os cinco laboratórios sem clipe dedicado, peso dos manifestos e custo do JavaScript inicial. Medir em cache vazio e perfil móvel comparável. Melhorar as mensagens do teste editorial onde o aviso persistir. |

## P1 · Currículo, autoria e aprendizagem

| Trabalho | Estado e dependência | Entrega verificável |
| --- | --- | --- |
| Auditoria editorial ampla | A auditoria registra a primeira rodada e a revisão das 51 aulas de Rust, Backend, DevOps, Dados e QA. Seguir pelas pendências com base nas evidências de cada aula. [Auditoria](docs/AUDITORIA_PEDAGOGICA_TRILHA_MOD.md) | Inventário por trilha e módulo, com status de publicação, matriz de pré-requisitos e correções. Distinguir leitura, execução e teste de interface. |
| Fundamentos compartilhados e duas entradas | Base comum, mapa de pré-requisitos e painel de entrada implementados. [Fonte do mapa](src/lessons/prerequisites.ts) | Conferir a entrada do zero, o caminho para quem conhece a base e o acesso direto por seção em cada lote. Verificar se pular uma revisão preserva o estado de conclusão. |
| Rust para iniciantes e ownership | As 30 aulas estão no catálogo. A continuação da auditoria revisou as 20 restantes e executou exemplos com Cargo. [Auditoria](docs/AUDITORIA_PEDAGOGICA_TRILHA_MOD.md) | Observar como um iniciante explica ownership, corrige erros e aplica o conceito em um caso novo. Avaliar kits locais reproduzíveis e limites de execução em cada plataforma. |
| Revisar Tailwind como aula de referência | Parcial. Existe prática em CSS equivalente e receita em Vite. | Aplicar as correções do corretor, explicar o ambiente e propor tarefa nova de layout e foco que admita alternativas justificadas. |
| Aplicar a pesquisa em pilotos | Parcial. Existe roteiro e prática de persistência. | Observar um iniciante na missão Web, replicar em Rust, React ou Tailwind e propor um caso inédito em outra sessão. Registrar ajuda, evidência, limites e alterações resultantes. [Roteiro de avaliação](docs/COMO_AVALIAR_APRENDIZAGEM.md) |
| Autoria e revisão contínuas | Parcial. IDs, revisão, migração de retomada e prévia já existem. | Usar o guia na criação e revisão em lotes. Conferir posição, links diretos, IDs e revisão, cartões, narração e dados preexistentes. Preservar registros de origem incerta sem dar crédito a outra atividade. [Fluxo editorial](docs/PLANO_EVOLUCAO_DAS_AULAS.md) |
| Relato “Travei aqui” por seção | Proposta de ampliação. O projeto já tem função de relatos com armazenamento local. | Na aula e no percurso, capturar aula, seção e revisão, com motivo e comentário opcionais. Permitir salvar, copiar ou exportar. Usar um relato para revisar uma seção e observar uma nova tentativa. Avaliar recebimento direto se o piloto justificar. [Fluxo previsto](docs/PLANO_EVOLUCAO_DAS_AULAS.md#4-transformar-travei-aqui-em-revisão) |
| Matérias 26.2 | Parcial. Mapa e aulas iniciais existentes. | Rever cobertura e decisões por fonte nas cinco disciplinas com material. Conferir vínculos de busca, retomada, narração e exercícios em cada lote. Incluir APTA – Direitos Humanos quando houver programa ou fonte. [Mapa 26.2](docs/frente-1-mapa-cobertura-26-2.md) |

## P1 · Formação profissional e prática por carreira

| Trabalho | Entrega verificável |
| --- | --- |
| Mapa de competências por carreira | Mostrar onde se aprende, pratica e demonstra investigação, viabilidade, projeto, execução e avaliação de efeito. Ligue da entrada das trilhas aos casos úteis. Use a matéria de Requisitos e a academia como ponto de partida. |
| Simulação de freelancer com investigação aberta | Começar com perda de reservas e retrabalho, sem apresentar a agenda como decisão tomada. O aluno formula perguntas, consulta papéis e registros, mapeia o fluxo, separa hipóteses e evidência e descobre dependências. Comparar ajuste de processo, ferramenta existente, protótipo e implementação com custo, prazo, riscos e benefício. Manter uma mudança de requisito para exercitar revisão do escopo. |
| Validar a entrega e medir impacto no mesmo caso | Combinar critérios de aceite e resultado esperado. Testar regras, limites e regressões. Definir linha de base e medida do piloto, como remarcações por cem reservas e tempo da recepção. Registrar efeitos colaterais e decidir manter, ajustar, ampliar ou abandonar. Usar dados fictícios identificados. |
| Versões por carreira | Desenvolvimento projeta a menor resposta útil. Análise de dados investiga uma pergunta de decisão e comunica limites. Engenharia de dados cuida de qualidade e reprodutibilidade. QA valida com usuários e explora exceções. Operações demonstra confiabilidade, recuperação e custo. Cada percurso avalia as evidências próprias do papel. |
| Laboratório de prática por habilidade | Reaproveitar persistência, API indisponível, CORS e lista desatualizada. Começar por previsão, diagnóstico e comprovação da correção. Depois oferecer seleção por habilidade e retomada. Cada desafio associa aula de apoio, evidência, dicas e feedback. |
| Variações de dificuldade e responsabilidade | Calibrar em um assunto os níveis guiado, aplicação e integração. Em projetos, testar cenários com escopo e responsabilidade júnior, pleno e sênior usando referências profissionais atuais da área. Conferir se os rótulos informam autonomia e limites e se o histórico sobrevive a mudanças de organização. |
| Projetos e entregas reais | Definir objetivo, pré-requisitos, entregáveis e rubrica. Aceitar stacks diferentes quando atendem aos mesmos critérios. Permitir transformar um enunciado em plano e checklist revisável, com compartilhamento somente de artefatos permitidos. |
| Avaliação de projetos | Usar comportamento no navegador ou por contrato HTTP e rubrica para explicações, decisões e limites. O piloto usa testes que o aluno roda no projeto e registra como evidência. Diferenciar teste, observação, autoavaliação, feedback de IA e revisão de outra pessoa. Aplicar a rubrica também à reentrega. |

Os exemplos de aula e a rubrica estão no [guia de autoria](docs/GUIA_PROJETO_DE_AULAS.md). O [plano de evolução](docs/PLANO_EVOLUCAO_DAS_AULAS.md#depois-da-base-editorial) registra a origem das propostas de laboratório e freelancer.

## P1 · Offline, backup e distribuição

- **Revalidar backup e transferência.** Exportar em um navegador e restaurar em perfil limpo e no Android. Conferir aulas, primeira tentativa, cartões, plano salvo, trilhas pessoais, notas, rascunhos e demais campos previstos. Validar inteiramente versão e conteúdo antes de gravar. Testar arquivo corrompido, versão incompatível, falha parcial e preservação do estado anterior. Verificar quais campos das experiências recentes já entram no backup. [Implementação](src/offline/backup.ts) · [Manual](docs/frente-2-instalacao-android.md#4-backup-e-transferência-de-progresso-pc--celular)
- **Rodar a matriz no celular.** Primeira abertura em modo avião, conteúdo, exercícios SQL, Python e React, favoritos, perfil, trilhas, áudio, gesto Voltar, mudança de orientação, reinício e atualização sobre instalação anterior. Identificar referências que dependem de internet e prover alternativa local quando necessária a uma prática obrigatória. Conferir isolamento dos executores e ausência de chamadas remotas automáticas. O app offline mantém as aulas sobre IA e o tutor conversacional fica fora do escopo móvel. [Matriz offline](docs/frente-2-inventario-funcionalidades.md)
- **Manter entrega conjunta.** Validar IDs, ordem, revisão, exercícios, links e áudio a partir da mesma fonte. Conferir a versão de conteúdo exibida, assinatura, atualização do APK e preservação da última entrega completa em caso de falha. Quando houver pacote de áudio externo, validar integridade e compatibilidade antes de ativá-lo. Registrar resultados de build, aparelho ou emulador. [Plano de entrega](docs/plano-app-offline-e-materias-26-2.md)

## P1 · Narração, desempenho e leitura

- **Narração Santa e Dora.** Checar correspondência entre texto e áudio por revisão, reprodução, pausa, retomada, troca de voz, navegação por seções e cobertura de exercícios, cartões e diagramas. Revalidar os dois laboratórios de layout e os de especificidade, modelo de caixa e contraste. Aferir pronúncia por escuta e gerar só clipes novos ou alterados. [Estabilização](docs/RELATORIO_ESTABILIZACAO.md) · [Plano de narração](docs/PLANO_NARRACAO.md)
- **Carregamento.** Medir tamanho e latência do manifesto e JavaScript inicial na home e em uma aula, em desktop e perfil móvel. Comparar leitura silenciosa, primeiro Ouvir e troca de voz. Testar antes de decidir baixar detalhes por voz ou adiar dependências de rotas secundárias. [Revisão do site](docs/revisao-site-2026-11-23.md)
- **Preferências de leitura.** Propor tamanho de texto, largura de coluna, tema do sistema/claro/escuro e movimento reduzido. Conferir teclado, contraste e layout com o mesmo trecho em cada tema e em tela estreita. Testar persistência se houver seletor. Mudança pequena de paleta pode usar o tema existente.
- **Acessibilidade dos fluxos essenciais.** Conferir leitura web com JavaScript desativado, reflow a 320 px, nomes e estados dos controles, foco visível e mensagens de retorno. Cobrir a jornada de entrada, aula, exercício, revisão e retorno nos lotes afetados. [Princípios do produto](PRODUCT.md)

## Piloto de narração mais leve com Opus

**Objetivo.** Medir a economia em uma aula inteira e verificar se a fala continua clara e acompanhada pelo destaque das palavras. Usar “Integração entre front e API”, que já tem Santa e Dora e aparece tanto como aula avulsa quanto no Percurso Web.

1. **Preparar a comparação.** Medir o total dos MP3s atuais, por voz. Gerar uma cópia piloto em Opus mono a 24 kbps, preferencialmente a partir do áudio original gerado pelo Kokoro. Manter os arquivos do piloto separados para poder alternar entre as versões. Se houver perda perceptível de clareza, repetir a comparação a 32 kbps.
2. **Validar a sincronização.** Conferir se cada clipe tem as duas vozes e se consegue tocar até o fim. Medir a duração decodificada e checar se os tempos do manifesto correspondem ao áudio novo. No navegador, testar a primeira e a última frase de trechos curtos e longos, pausa, retomada, mudança de voz e reprodução a 1× e 1,35×.
3. **Conferir o uso real.** Fazer a comparação de escuta com Santa e Dora, incluindo siglas, termos de código e falas rápidas. Testar a aula avulsa e o percurso, em desktop e celular. No painel Rede, conferir que a leitura silenciosa adia o manifesto e que a reprodução carrega os clipes da voz escolhida sob demanda. Confirmar que o áudio para ao sair.
4. **Decidir pela medição.** Usar uma meta inicial de pelo menos 50% de economia no total dos áudios da aula, com fala clara nas duas vozes e destaque sem atraso perceptível. Registrar tamanho por voz, navegadores testados e pontos que precisam de ajuste. Fazer a conversão do catálogo em uma rodada própria após revisar o piloto. Tratar download offline por aula como evolução separada.

## P2 · Estudo por objetivo, IA e personalização

| Trabalho | Estado e critério de aceite |
| --- | --- |
| Recomendador “O que preciso estudar?” | Parcial. Ampliar além de Web e avaliar paráfrases e lacunas de catálogo. Manter escolha de itens, apoio opcional, sinal de correspondência fraca, salvamento local e retomada na seção exata. Usar o enunciado da API Node com Tailwind, React opcional e checklist dos dois repositórios como regressão. O texto do enunciado fica fora da URL por padrão. [Caso original](docs/RELATORIO_RECOMENDADOR.md) |
| Planejamento adaptativo | Parcial. Ver como o plano salvo no catálogo se relaciona com os planos das trilhas e as projeções Mapa, Estudar e Lista. Conferir IDs, progresso, revisão, desfazer e importação indexada ao catálogo. Cada item aponta a uma prática e um critério. [Contratos dos planos](docs/aplicativo-adaptativo.md) |
| IA opcional no recomendador e tutor na web | A decidir. Testar interpretação de enunciados mais variados usando somente o catálogo real. Antes de ativar tutor em produção, validar rota, limites, falhas e qualidade do feedback. A prática essencial funciona com tutor desligado. O estudante decide o que exportar como contexto. [Uso de IA no estudo](docs/aprender-com-ia.md) |
| Ajuda local e rascunhos de código | A decidir. Testar dicas baseadas em sintomas e saídas com regras locais, antes de avaliar um modelo local. Investigar rascunhos retomáveis em práticas editáveis, começando por Python e validando revisão e armazenamento. Expansão para outras linguagens depende de execução apropriada. [Visão pedagógica de referência](../visao-aprendizado-site.md#prática-voz-e-retomada) |
| Progressão por habilidades e conquistas | Proposta. Começar com poucas habilidades. Registrar conclusão, prática com ajuda, aplicação independente, evidência em projeto e retomada posterior. Calibrar com tarefas variadas. Avaliar elementos de Duolingo, níveis inspirados em RPG e marcos como “Primeiro projeto fullstack” após o piloto. Apresente o nível interno junto da habilidade demonstrada. |
| Participação de professores | A decidir. Convidar um professor interessado a revisar uma entrega com a mesma rubrica. Observar se o trabalho pede acesso a entregas, correção ou autoria. Avaliar colaboração a partir desse ensaio. [Proposta editorial](docs/PLANO_EVOLUCAO_DAS_AULAS.md#depois-da-base-editorial) |
| Identidade do projeto | A decidir. Nomes cogitados incluem Ponto de Prática, Caderno Dev e Oficina de Código. Uma escolha deve refletir-se na interface, no título e nos metadados, preservando créditos, licença, rotas e progresso. |
| Ruby e Rails | A decidir. Explorar em projeto de aprendizagem separado. Avaliar migração de progresso quando houver decisão sobre a base definitiva. |
| Execução automática remota de projetos | A decidir após o piloto de evidências locais. Se for adotada, definir isolamento, limites de recursos e controle de rede antes de aceitar código externo. |
| Áudio por aula | A decidir após o piloto Opus e as medições no aparelho. Avaliar pacote por aula, troca de versão e uso offline. Manter verificação de integridade no fluxo escolhido. |

## Sequência proposta

1. **Proteger a avaliação e os dados.** Reproduzir os casos P0 no checkout ativo. Corrigir os casos confirmados em React, Tailwind e progresso. Revalidar backup e regressões de maior impacto já registradas.
2. **Calibrar a autoria.** Observar um iniciante nas aulas revistas e ajustar exemplos e pré-requisitos a partir do que ele conseguir demonstrar. Conferir os dois modos de entrada e o acesso por link direto.
3. **Validar a prática profissional integrada.** Testar a simulação de reservas em **Em desenvolvimento**, ligá-la às trilhas quando validada e avaliar uma entrega inicial, uma mudança e o efeito simulado ou observado. Usar o laboratório e a missão Web como apoio.
4. **Validar, distribuir e ampliar.** Observar aprendizagem, validar o lote em web e Android, ajustar com base nos resultados e avançar nas matérias e nas próximas carreiras. Priorizar Opus, personalização e outras propostas conforme os resultados dos respectivos pilotos.
