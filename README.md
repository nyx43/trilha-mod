# Trilha Mod

[Plataforma original](https://trilha.info) · [English](translation/readme-en.md) · [Como contribuir](CONTRIBUTING.md) · [Discord](https://discord.gg/TmneeHgTBp)

O **Trilha Mod** é uma versão da Trilha Info para estudo pessoal na web local e em um app Android offline. Reúne trilhas de carreira, aulas interativas, guias em português e projetos para o portfólio.

O catálogo e os totais podem ser consultados no aplicativo. Você pode começar sem cadastro e retomar de onde parou no mesmo dispositivo. Para transferir o progresso entre computador e celular, use o backup manual. [Documentação](docs/README.md) · [Manual Android](docs/frente-2-instalacao-android.md)

![Página inicial em outubro de 2026 com as trilhas de aprendizado](public/preview.png)

_Captura da versão local em 19 de outubro de 2026._

## O que você encontra

- **Um percurso por carreira:** fundamentos, práticas verificáveis e trechos que terminam em projetos com critérios de conclusão. Aprofundamentos opcionais aparecem separados do percurso essencial.
- **Três formas de estudar:** Mapa, Estudar e Lista usam o mesmo catálogo e compartilham o progresso. Há busca por assunto, indicação do próximo passo e profundidade essencial, completa ou aprofundada por tópico.
- **Aulas interativas em todas as trilhas:** explicações, diagramas, execução passo a passo, perguntas com feedback, ordenação, classificação e exercícios de completar código.
- **Laboratórios no navegador:** HTML, CSS, JavaScript e React com preview; consultas SQLite; Python com Pyodide; e um terminal guiado com comandos e saídas simulados. Os ambientes React e Python carregam dependências externas sob demanda.
- **Revisão espaçada:** cartões de revisão entram no seu baralho ao concluir as aulas. Aulas compartilhadas entre cursos aproveitam o mesmo progresso.
- **Guias rápidos:** Referências com exemplos e diagramas sobre web, APIs, segurança, dados, testes, operação, carreira e colaboração.
- **IA ao longo do aprendizado:** tutoria, prompting, depuração, programação em parceria e tarefas pequenas para agentes, com prompts adaptáveis e verificação do resultado.
- **Planos de estudo:** organização local por objetivo e disponibilidade, exportação do contexto para um assistente externo e importação de planos com validação, revisão e opção de desfazer.
- **Participação da comunidade:** o botão “Sugerir conteúdo” envia materiais ou novos passos para revisão por pull request quando a integração está configurada.
- **Modo desenvolvedor:** ative o botão `</>` no rodapé e use “Código” nos componentes para explorar explicações, fontes, CSS, dados e requisições `fetch` registradas durante o uso.

O progresso de estudo, as preferências, os planos e as revisões ficam em `localStorage`, no navegador utilizado. A exportação do contexto de estudo permite levar o catálogo e o progresso da trilha para um assistente de sua escolha. O aplicativo também oferece download da visualização da trilha em PNG.

## Trilhas disponíveis

Os links abaixo abrem as trilhas na web local com o servidor de desenvolvimento em execução. A base usa materiais em português. Referências especializadas indicam o idioma.

| Trilha                                                           | Percurso                                                                                 |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| [Fundamentos](http://localhost:5173/roadmap/fundamentos) | Terminal, arquivos, execução, programação inicial e leitura de erros. |
| [Frontend](http://localhost:5173/roadmap/frontend)                 | Web, HTML, CSS, acessibilidade, JavaScript, TypeScript, interfaces, testes e publicação. |
| [Backend](http://localhost:5173/roadmap/backend)                   | HTTP, programação, SQL, APIs, autenticação, testes e operação.                           |
| [Fullstack](http://localhost:5173/roadmap/fullstack)               | Interface, servidor e banco integrados em um produto, com segurança e entrega.           |
| [Testes / QA](http://localhost:5173/roadmap/test)                  | Riscos, exploração, relato de bugs, API, SQL, automação e CI.                            |
| [DevOps](http://localhost:5173/roadmap/devops)                     | Linux, redes, scripts, containers, CI/CD, infraestrutura e observabilidade.              |
| [Engenharia de Dados](http://localhost:5173/roadmap/data-engineer) | Python, SQL, modelagem, pipelines, transformação, orquestração e governança.             |
| [React](http://localhost:5173/roadmap/react)                       | Especialização com componentes, estado, Effects, rotas, dados, testes e desempenho.      |
| [Rust](http://localhost:5173/roadmap/rust)                          | Cargo, memória, testes, concorrência e APIs, com seis missões dentro da trilha.          |
| [Entrevistas](http://localhost:5173/roadmap/entrevistas)           | Apresentação de projetos, código, depuração, algoritmos e simulações por carreira.       |
| [Engenharia de Software 26.2](http://localhost:5173/roadmap/es-26-2) | Matérias da faculdade, também acessíveis pela aba Personalizado. |

Para começar, abra [Aulas](http://localhost:5173/aulas) ou [Guias](http://localhost:5173/guias). Em **Personalizado** ficam o Percurso Web, a aula avulsa de Tailwind e as matérias 26.2. A aba **Em desenvolvimento** reúne o recomendador, a simulação de trabalho com cliente e outras práticas experimentais.

## Executar localmente

Use **Node.js 24** e **Yarn Classic 1.x** ou npm. O repositório contém `yarn.lock` e `package-lock.json`; use o gerenciador escolhido de forma consistente. A validação desta atualização usa Node.js 24.

```sh
git clone --branch feat/percurso-api-tailwind https://github.com/nyx43/trilha-mod.git
cd trilha-mod
yarn install --frozen-lockfile
yarn dev
```

Com npm, os comandos equivalentes são `npm ci` e `npm run dev`.

Abra [localhost:5173](http://localhost:5173). Trilhas, aulas, guias, progresso local e planejamento funcionam **sem configurar uma API ou variáveis de ambiente**.

### Integrações opcionais

Os fluxos de conta, perfil, anotações e criação/edição de trilhas personalizadas usam Auth0 e a API externa. Para utilizá-los, configure os endereços em `.env.local` e permita a origem local nos callbacks do Auth0:

```dotenv
VITE_API_URL=https://api.trilha.info/api
VITE_PUBLIC_URL=https://api.trilha.info/public
```

O envio de sugestões usa os endpoints `/api/contributions` e `/api/link-info`, servidos pelo próprio Vite em desenvolvimento e pelas funções em `api/` na Vercel.

| Variável                                  | Uso                                                                       |
| ----------------------------------------- | ------------------------------------------------------------------------- |
| `VITE_TURNSTILE_SITE_KEY`                 | Chave pública do desafio Turnstile no formulário.                         |
| `TURNSTILE_SECRET_KEY`                    | Validação do desafio no servidor.                                         |
| `GITHUB_APP_ID`, `GITHUB_APP_PRIVATE_KEY` | Credenciais do GitHub App que abre os pull requests, somente no servidor. |
| `GITHUB_APP_INSTALLATION_ID`              | Instalação do App; pode ser descoberta automaticamente quando omitida.    |
| `CONTRIBUTIONS_REPOSITORY`                | Obrigatório para envio real. Use `nyx43/trilha-mod` neste fork.               |
| `CONTRIBUTIONS_BASE_BRANCH`               | Obrigatória para envio real. Informe a branch que receberá os PRs.                                        |
| `SITE_URL`                                | Origem pública do catálogo e dos metadados. Defina também no ambiente do build.             |

Sem GitHub App, o desenvolvimento local retorna uma simulação e o JSON da sugestão, sem abrir um pull request. Nas prévias e em produção na Vercel, o envio exige GitHub App e Turnstile configurados. Veja o [formato das sugestões](src/contributions/entries/README.md).

### Tutor opcional nas aulas

Para ativar o minichat, adicione pelo menos uma chave ao arquivo `.env.local` na raiz do projeto. Use um projeto ou conta no plano gratuito do provedor para ficar dentro da cota gratuita.

| Provedor | Variável da chave | Modelo padrão |
| --- | --- | --- |
| Google Gemini | `TUTOR_GEMINI_API_KEY` | `gemini-4-hydrogen` |
| Groq | `TUTOR_GROQ_API_KEY` | `openai/gpt-oss-120b` |

Gere a chave no [Google AI Studio](https://aistudio.google.com/apikey) ou no [console do Groq](https://console.groq.com/keys). Os limites dependem do projeto ou da conta. Consulte a [faixa gratuita do Gemini Hydrogen](https://aistudio.google.com/docs/pricing#gemini-4-hydrogen) e as [cotas do Groq](https://console.groq.com/docs/rate-limits).

Reinicie `npm run dev`, abra `http://127.0.0.1:5173` e clique no botão no canto inferior direito de uma aula. Abra a engrenagem do tutor para escolher um modelo de um provedor configurado. A troca de provedor ou modelo inicia uma nova conversa. O tutor avisa quando a API retorna um erro de limite.

Para ampliar o chat, use o botão ao lado da engrenagem ou arraste o canto superior esquerdo. As respostas aceitam Markdown com tabelas e blocos de código. Use **Ouvir resposta** para ler o texto com as vozes do navegador. A voz pode ser escolhida nas configurações do tutor.

As variáveis `TUTOR_GEMINI_MODEL` e `TUTOR_GROQ_MODEL` permitem escolher outro modelo da sua conta. Para usar uma API compatível, como a NVIDIA, use `TUTOR_API_URL` com o endereço completo de Chat Completions, `TUTOR_MODEL` com o ID do modelo e `TUTOR_API_KEY` se houver autenticação. O endereço deve usar HTTPS ou HTTP para um servidor na própria máquina. [Exemplo de endpoint NVIDIA](https://build.nvidia.com/nvidia/nemotron-3-super-120b-a12b)

O tutor é opcional. A conversa fica na memória da página. A cada envio, o provedor escolhido recebe a dúvida, um trecho da seção e o histórico recente da conversa. No plano gratuito do Gemini, o Google pode usar o conteúdo enviado para melhorar seus serviços. [Termos da API Gemini](https://aistudio.google.com/docs/terms#data-use-unpaid)

Na Vercel, `/api/lesson-tutor` fica inativa por padrão. Para ativar o tutor no ambiente de prévia ou de produção, configure pelo menos um provedor no servidor, `TUTOR_ENABLE_HOSTED=true`, `TUTOR_TURNSTILE_SITE_KEY` e `TUTOR_TURNSTILE_SECRET_KEY`. Autorize o hostname no widget do Cloudflare. Use `TUTOR_ALLOWED_ORIGINS` para listar domínios e aliases HTTPS adicionais, separados por vírgula. A URL única do deploy, informada pela Vercel em `VERCEL_URL`, também é aceita. Cada pergunta usa uma nova verificação. [Verificação do Turnstile](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)

Para executar o Vite com uma pasta alternativa de configuração, defina `TRILHA_ENV_DIR`. Uma pasta vazia permite validar o catálogo e o frontend sem carregar a configuração local.

### Docker

O Compose existente publica a porta `80` do computador na porta `3000` do container. Informe essa porta ao Vite:

```sh
docker compose run --build --rm --service-ports trilha-info-front yarn dev --host 0.0.0.0 --port 3000
```

Abra [localhost](http://localhost). Esse container executa o servidor de desenvolvimento.

## Comandos e validação

| Comando           | O que faz                                                                |
| ----------------- | ------------------------------------------------------------------------ |
| `yarn dev`        | Inicia o Vite com os catálogos e endpoints locais.                       |
| `yarn check`      | Verifica os tipos do frontend, scripts e servidor.                       |
| `yarn test`       | Executa o Vitest em modo de observação.                                  |
| `yarn test:run`   | Executa a suíte uma vez.                                                 |
| `yarn coverage`   | Gera a cobertura de testes.                                              |
| `yarn build`      | Verifica os tipos e gera a aplicação e os artefatos públicos em `dist/`. |
| `yarn preview`    | Serve o build localmente para conferência.                               |
| `yarn format:all` | Formata o repositório com Prettier.                                      |
| `yarn icons`      | Regenera os ícones do aplicativo.                                        |

Antes de enviar uma alteração, execute:

```sh
yarn check
yarn test:run
npm run narration:check
yarn build
```

A suíte cobre integridade do currículo, catálogo e IDs, progresso e migração, planos de estudo, aulas e laboratórios, guias, contribuições, modo desenvolvedor e componentes da interface.

## Stack e organização

O frontend usa **React 18, TypeScript, Vite, React Router, Tailwind CSS, Radix UI e Framer Motion**. Os testes usam **Vitest e Testing Library**. Os laboratórios incluem **sql.js/SQLite e Pyodide**; autenticação usa **Auth0**. Plugins do Vite geram o catálogo público e os previews de compartilhamento.

```text
src/
  pages/                 Páginas e rotas
  components/            Interface, espaço de estudo e laboratórios
  roadmaps/              Currículo, recursos, projetos e práticas de IA
  learning/              Catálogo, progresso, migração, planos e contratos
  lessons/               Metadados, conteúdo das aulas, cursos e revisão
  guides/                Metadados e conteúdo dos guias
  contributions/         Validação e sugestões de conteúdo da comunidade
  devmode/               Inspeção de componentes dentro da plataforma
api/                     Entradas das funções para a Vercel
server/                  Integração com GitHub e processamento de sugestões
scripts/                 Plugins do Vite e geração de artefatos
docs/                    Decisões editoriais e documentação técnica
public/                  Imagens, ícones e conteúdo estático
```

As principais rotas são `/`, `/roadmap/:name`, `/aulas`, `/aulas/:trilha`, `/aula/:lesson`, `/guias` e `/guide/:guide`. `/hroadmap/:name` abre o mesmo espaço de estudo. As rotas de blog, cursos externos, perfil e trilhas personalizadas também permanecem no aplicativo.

### Catálogo público e agentes

O conteúdo editorial é mantido em `src/roadmaps/`. O build gera os formatos abaixo a partir dessa fonte; eles também estão disponíveis durante `yarn dev`:

| Caminho público                            | Conteúdo                                                  |
| ------------------------------------------ | --------------------------------------------------------- |
| `/data/index.json`                         | Índice dos catálogos.                                     |
| `/data/<trilha>.json`                      | Catálogo estruturado, com IDs e dependências.             |
| `/data/<trilha>.md`                        | Conteúdo em Markdown com práticas, prompts e referências. |
| `/read/<trilha>/`                          | Leitura completa da trilha sem JavaScript.                |
| `/schemas/roadmap.v1.schema.json`          | Contrato do catálogo.                                     |
| `/schemas/study-context.v1.schema.json`    | Contrato do contexto de estudo exportado.                 |
| `/schemas/study-plan.v1.schema.json`       | Contrato dos planos que podem ser importados.             |
| `/llms.txt`, `/robots.txt`, `/sitemap.xml` | Descoberta por agentes e mecanismos de busca.             |

### Metadados gerados para hospedagem opcional

O build gera HTML legível sem JavaScript para a página inicial, trilhas, guias, cursos, aulas, blog, recomendador e etapas do Percurso Web. As seções, exemplos e referências vêm das mesmas fontes editoriais usadas pelo aplicativo. `src/seo/` mantém títulos, descrições, URLs canônicas, prévias sociais e JSON-LD de organização, site, navegação e conteúdo educativo. O FAQ visível da página inicial e seus dados estruturados compartilham as mesmas perguntas e respostas.

O sitemap lista apenas páginas públicas canônicas, incluindo o blog. As variantes `/hroadmap/`, os parâmetros de filtros e de contexto das aulas e as versões `/read/` apontam para a página principal. Datas de revisão vêm dos metadados editoriais, sem usar a data do build como atualização de conteúdo.

Na Vercel, `vercel.json` mantém os arquivos estáticos e os handlers de `/api/`, limita os rewrites às telas pessoais e aos cursos externos antigos e deixa URLs desconhecidas responderem com HTTP 404 usando `404.html`. As telas pessoais recebem uma shell com `noindex`; elas continuam acessíveis ao crawler para que ele possa ler essa instrução. O `robots.txt` permite o conteúdo público e os assets, bloqueia `/api/` e indica o sitemap. Isso não substitui autenticação nas APIs e nos dados pessoais.

Ao publicar em outra hospedagem, preserve esse comportamento: arquivos existentes primeiro, fallback com `noindex` somente para as rotas pessoais conhecidas e HTTP 404 para o restante. `yarn preview` serve os arquivos do build, mas seu fallback de desenvolvimento não reproduz as regras da Vercel.

Para uma eventual hospedagem pública, configure `SITE_URL` com a origem do fork e use o `/sitemap.xml` gerado nessa origem. Confira status HTTP, HTML inicial, URL canônica e dados estruturados na página inicial, em um guia, em uma aula e em uma URL inexistente.

Referências: [SEO para recursos de IA do Google](https://developers.google.com/search/docs/appearance/ai-features), [SEO para JavaScript](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) e [configuração de rotas da Vercel](https://vercel.com/docs/project-configuration/vercel-json).

## Contribuir

Você pode sugerir materiais pelo aplicativo, [relatar um problema](https://github.com/nyx43/trilha-mod/issues) ou enviar um pull request. Para mudanças maiores, abra uma issue para discutir a proposta. Consulte o [guia de contribuição](CONTRIBUTING.md).

Ao editar o currículo, preserve os IDs editoriais, a ordem dos pré-requisitos, a prática verificável e os critérios de conclusão dos projetos. Indique idioma e gratuidade dos materiais. Aulas ficam em `src/lessons/` e guias em `src/guides/`.

Os cursos são derivados das trilhas. Ao alterar o mapeamento de aulas e assuntos, regenere e confira `src/lessons/courses.ts`:

```sh
UPDATE_COURSES=1 yarn test:run src/lessons/courses.test.ts
```

Consulte o [índice de documentação](docs/README.md) para autoria de aulas, narração, Android e histórico de auditorias.

O Trilha Mod deriva da Trilha Info, idealizada por Flávio Mendes. [Projeto original](https://github.com/flaviojmendes/trilhainfo) · [Créditos da Trilha Info](https://github.com/flaviojmendes/trilhainfo/graphs/contributors)

## Licença

O arquivo [LICENSE](LICENSE) do repositório contém a licença **Apache 2.0**. Os catálogos gerados declaram **MIT** em seus metadados. Os materiais externos mantêm suas próprias licenças.
