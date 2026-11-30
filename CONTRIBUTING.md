# Contribuindo com o Trilha Mod

Envie sugestões, issues e pull requests pelo [repositório do Trilha Mod](https://github.com/nyx43/trilha-mod). O projeto tem origem na [Trilha Info](https://github.com/flaviojmendes/trilhainfo).

## Contribuindo com conteúdo nas trilhas

Para contribuir com conteúdo nas trilhas, você pode fazer um fork do projeto e abrir um pull request com as alterações que deseja fazer. As trilhas estão localizadas na pasta [src/roadmaps](src/roadmaps).

O catálogo de trilhas é definido em [roadmaps.ts](src/roadmaps/roadmaps.ts).

Ao contribuir, mantenha a ordem dos pré-requisitos, acrescente uma prática verificável e indique os critérios dos projetos. Separe aprofundamentos opcionais da preparação inicial para oportunidades. Use fontes gratuitas, identifique o idioma e confira o link. Os helpers estão em `src/roadmaps/curriculum.ts`, os materiais em `src/roadmaps/resources.ts` e as orientações de entrada em `src/roadmaps/guides.ts`.

As práticas de IA devem acompanhar a etapa e a carreira, com contexto, critérios de verificação e uma tarefa pequena. Cursor, Claude e Codex são opções, sem exigir acesso a todos. Consulte [Aprender programação com auxílio de IA](docs/aprender-com-ia.md) e `src/roadmaps/aiLearning.ts`. Um prompt de exemplo pode ser definido no campo `prompt` de uma seção.

Preserve os IDs editoriais ao renomear ou mover conteúdo. Os helpers `topic` e `project` recebem o ID no quinto argumento. Consulte [Trilhas adaptativas e contratos para agentes](docs/aplicativo-adaptativo.md) e sua [versão em inglês](docs/adaptive-learning.en.md) para personalização, migração e arquivos gerados.

### Qualidade pedagógica e verificação de aulas (Trilha Mod)

Ao criar ou revisar aulas interativas em `src/lessons/`:

- Siga integralmente o [Guia de projeto de aulas](docs/GUIA_PROJETO_DE_AULAS.md): **ensinar antes de exigir** (decompor cada símbolo, comando, flag e tipo antes de exibir código ou pedir prática), incluir previsão antes da resposta (`reveal`), nomear subobjetivos, explicar o porquê nos feedbacks e apresentar variação inédita ao fim.
- Conecte novos pré-requisitos na base comum (`src/roadmaps/fundamentos.ts`) e em `src/lessons/prerequisites.ts` sem criar ciclos e sem exigir programação antes de módulos introdutórios não programadores. Preserve `section.id`, `activityId` e `card.id` em edições e incremente `revision`.
- Todo bloco `code`/`codeTabs` exige `caption` não vazio e linguagem suportada; exercícios interativos com layout/foco precisam funcionar em telas estreitas (`320px`/`360px`) e em `@media (forced-colors: active)` sem depender de `outline-none`.
- Use `npm run aula` para revisar e pré-visualizar alterações editoriais (`revisar`, `verificar`, `previa`), valide exemplos no compilador/interpretador real da tecnologia e rode `npm run check && npm run lint && npm run test:run` além de `npm run narration:check` antes de propor a entrega.

## Contribuindo com o código

Para contribuir com código, você deve antes abrir uma issue descrevendo o que pretende alterar/adicionar.

Existem dois modelos de issues que você pode usar:

- Bug Report: para reportar um bug, ou seja, um comportamento inesperado do sistema.
- Feature Request: para solicitar uma nova funcionalidade ou alteração no sistema.

## Contribuindo com a documentação

Para contribuir com a documentação, você pode fazer um fork do projeto e abrir um pull request com as alterações que deseja fazer.

Para toda mudança, tenha certeza que foi alterado o arquivo correspondente em inglês e português.
