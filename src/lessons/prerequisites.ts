import { useSyncExternalStore } from 'react';
import { findLesson, lessonPlace, lessonUrl, lessons } from '.';

export type EntryPathMode = 'zero' | 'basico';
export type PrerequisiteKind = 'required' | 'recommended';

export interface PrerequisiteLink {
  lessonId: string;
  sectionId?: string;
  kind: PrerequisiteKind;
  reason: string;
}

export interface EntryQuickQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  reviewLessonId: string;
}

export interface CourseEntryConfig {
  courseId: string;
  zeroSummary: string;
  basicoSummary: string;
  differences: string[];
  foundationLinks: PrerequisiteLink[];
  quickCheck: EntryQuickQuestion[];
}

export const ENTRY_PATH_STORAGE_KEY = 'trilha-entry-path:v1';
const CHANGE_EVENT = 'trilha-entry-path-change';

interface EntryPathStore {
  schemaVersion: 1;
  byCourse: Record<string, EntryPathMode>;
}

const emptyStore: EntryPathStore = { schemaVersion: 1, byCourse: {} };
let cachedRaw: string | null | undefined;
let cachedStore: EntryPathStore = emptyStore;

function readEntryStore(): EntryPathStore {
  if (typeof localStorage === 'undefined') return emptyStore;
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(ENTRY_PATH_STORAGE_KEY);
  } catch {
    return cachedStore;
  }
  if (raw === cachedRaw) return cachedStore;
  cachedRaw = raw;
  if (!raw) {
    cachedStore = emptyStore;
    return cachedStore;
  }
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (
      parsed &&
      typeof parsed === 'object' &&
      !Array.isArray(parsed) &&
      (parsed as { schemaVersion?: unknown }).schemaVersion === 1
    ) {
      const rawMap = (parsed as { byCourse?: unknown }).byCourse;
      const byCourse: Record<string, EntryPathMode> = {};
      if (rawMap && typeof rawMap === 'object' && !Array.isArray(rawMap)) {
        for (const [k, v] of Object.entries(rawMap)) {
          if (v === 'zero' || v === 'basico') byCourse[k] = v;
        }
      }
      cachedStore = { schemaVersion: 1, byCourse };
      return cachedStore;
    }
  } catch {
    // preserve safe default
  }
  cachedStore = emptyStore;
  return cachedStore;
}

export function getEntryPath(courseId: string): EntryPathMode {
  return readEntryStore().byCourse[courseId] || 'zero';
}

/**
 * Updates only the entry-path preference (`zero` vs `basico`) cleanly.
 * By design, this NEVER marks foundation lessons as `done` in `trilha-lessons:v1`.
 */
export function setEntryPath(courseId: string, mode: EntryPathMode): void {
  const prev = readEntryStore();
  if (prev.byCourse[courseId] === mode) return;
  const next: EntryPathStore = {
    schemaVersion: 1,
    byCourse: { ...prev.byCourse, [courseId]: mode },
  };
  const serialized = JSON.stringify(next);
  cachedRaw = serialized;
  cachedStore = next;
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(ENTRY_PATH_STORAGE_KEY, serialized);
    } catch {
      // keep in-memory cache
    }
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }
}

function subscribeEntryPath(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => undefined;
  const onStorage = (event: StorageEvent) => {
    if (!event.key || event.key === ENTRY_PATH_STORAGE_KEY) callback();
  };
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener('storage', onStorage);
  };
}

export function useEntryPath(courseId: string): [EntryPathMode, (mode: EntryPathMode) => void] {
  const mode = useSyncExternalStore<EntryPathMode>(
    subscribeEntryPath,
    () => getEntryPath(courseId),
    () => 'zero',
  );
  return [mode, (next) => setEntryPath(courseId, next)];
}

export const courseEntryConfigs: Record<string, CourseEntryConfig> = {
  rust: {
    courseId: 'rust',
    zeroSummary:
      'Começa entendendo arquivos/pastas, terminal (`cwd`, flags, saída) e conceitos universais de variáveis/funções antes do primeiro `cargo run`.',
    basicoSummary:
      'Pula a explicação de editor e lógica genérica e foca no que torna Rust diferente de Python, JS e Java (sem apagar seu histórico real).',
    differences: [
      'Variáveis nascem **imutáveis** (`let x = 5` exige `mut` para mudar), ao contrário de Python e JS.',
      'Não existe coletor de lixo: cada valor tem um **dono** (ownership) e empréstimos (`&` / `&mut`) são checados antes de rodar.',
      'Macros terminam em `!` (`println!`, `vec!`) — não são funções comuns.',
      'O compilador (`cargo check`) barra erros de tipo e posse antes do programa abrir; aprender a ler códigos como `E0308` e `E0382` economiza tempo.',
    ],
    foundationLinks: [
      {
        lessonId: 'fundamentos-arquivos-e-caminhos',
        kind: 'required',
        sectionId: 'caminhos-absolutos-e-relativos',
        reason: 'Entender `src/main.rs`, `Cargo.toml` e caminhos relativos antes de rodar Cargo.',
      },
      {
        lessonId: 'fundamentos-editor-e-terminal',
        kind: 'required',
        sectionId: 'anatomia-do-comando',
        reason: 'Saber salvar em disco, checar `cwd` e rodar `cargo check` / `cargo run`.',
      },
      {
        lessonId: 'fundamentos-valores-tipos-e-variaveis',
        kind: 'recommended',
        sectionId: 'variaveis-atribuicao-delimitadores',
        reason: 'Diferenciar texto vs inteiro, atribuição `=` e delimitadores `;`, `{}`.',
      },
      {
        lessonId: 'fundamentos-decisoes-repeticoes-e-funcoes',
        kind: 'recommended',
        reason: 'Entender parâmetros, retorno (`return`) e escopo antes de funções em Rust.',
      },
    ],
    quickCheck: [
      {
        id: 'rust-qc-cwd',
        question: 'Ao rodar `cargo run` no terminal, onde o Cargo procura o arquivo `Cargo.toml`?',
        options: [
          'Na pasta atual do terminal (`cwd`) ou subindo diretórios pai imediatos',
          'Em qualquer janela aberta no editor, mesmo antes de salvar',
          'Direto na internet pelo nome da pasta',
        ],
        correctIndex: 0,
        explanation:
          'O Cargo lê os arquivos gravados em disco a partir do diretório de trabalho (`cwd`).',
        reviewLessonId: 'fundamentos-editor-e-terminal',
      },
      {
        id: 'rust-qc-delim',
        question: 'Por que somar `"15" + 5` falha em linguagens tipadas como Rust?',
        options: [
          'Porque `"15"` entre aspas é texto, não número — misturar tipos é barrado na compilação',
          'Porque Rust não permite somar inteiros acima de 10',
          'Porque `;` converte números em texto',
        ],
        correctIndex: 0,
        explanation:
          'Aspas delimitam texto; Rust exige tipos compatíveis explicitamente antes de executar.',
        reviewLessonId: 'fundamentos-valores-tipos-e-variaveis',
      },
    ],
  },
  frontend: {
    courseId: 'frontend',
    zeroSummary:
      'Começa por arquivos/caminhos (`index.html`, `./`), navegador/DevTools e só depois avança para HTML, CSS, JavaScript e Tailwind.',
    basicoSummary:
      'Vai direto ao modelo do navegador (DOM, cascata CSS, responsividade, JS assíncrono e acessibilidade real em teclado).',
    differences: [
      'Caminhos relativos em `<img src="./...">` e `<link>` seguem a estrutura exata de pastas (sensível a maiúsculas no deploy Linux).',
      'HTML descreve significado e acessibilidade (`label`, `button`, teclado); CSS e Tailwind cuidam de layout e visual mobile-first.',
      'JavaScript roda no navegador (DOM + eventos + `fetch`) e assincronia é central desde os primeiros projetos.',
    ],
    foundationLinks: [
      {
        lessonId: 'fundamentos-arquivos-e-caminhos',
        kind: 'required',
        reason: 'Pastas, extensões `.html`/`.css`/`.js` e caminhos relativos sem imagem quebrada.',
      },
      {
        lessonId: 'fundamentos-editor-e-terminal',
        kind: 'required',
        reason: 'Salvar no editor antes de recarregar e rodar ferramentas Vite/npm no terminal.',
      },
      {
        lessonId: 'fundamentos-valores-tipos-e-variaveis',
        kind: 'recommended',
        reason: 'Prepara para JavaScript (`=`, `===`, strings vs números no DOM).',
      },
    ],
    quickCheck: [
      {
        id: 'fe-qc-path',
        question:
          'Se `css/estilo.css` precisa apontar para `img/logo.png` na raiz do projeto, qual caminho relativo evita erro no servidor Linux?',
        options: [
          '../img/logo.png',
          '/Users/seu-nome/projeto/img/logo.png',
          'img/Logo.png (sem cuidar da letra)',
        ],
        correctIndex: 0,
        explanation:
          '`..` sobe da pasta `css` até a raiz do projeto e entra em `img/logo.png` com o nome exato.',
        reviewLessonId: 'fundamentos-arquivos-e-caminhos',
      },
    ],
  },
  react: {
    courseId: 'react',
    zeroSummary:
      'Antes de entrar em JSX, Hooks e efeitos, passe pela base de arquivos, HTML/CSS e JavaScript assíncrono.',
    basicoSummary:
      'Foca nas particularidades do modelo mental do React: renderização pura, estado imutável, JSX, refs e limpeza de efeitos.',
    differences: [
      'JSX parece HTML, mas é JavaScript: usa `className`, `htmlFor` e expressões entre `{}`.',
      'Estado não se altera por mutação direta (`push`), e sim devolvendo novo array/objeto ao `setEstado`.',
      '`useEffect` sincroniza com sistemas externos (timers, DOM via ref, rede) e exige função de limpeza para evitar corridas.',
    ],
    foundationLinks: [
      {
        lessonId: 'fundamentos-valores-tipos-e-variaveis',
        kind: 'recommended',
        reason: 'Imutabilidade básica, tipos e operadores usados dentro de JSX.',
      },
      {
        lessonId: 'js-dom-e-eventos',
        kind: 'required',
        reason: 'Entender eventos e DOM antes de aprender por que React os abstrai.',
      },
      {
        lessonId: 'js-assincrono-e-apis',
        kind: 'required',
        reason: 'Promises e `fetch` antes de buscar dados em `useEffect`.',
      },
    ],
    quickCheck: [
      {
        id: 'react-qc-js',
        question: 'Em JavaScript/React, qual é a diferença entre `===` e `=`?',
        options: [
          '`=` atribui valor; `===` compara igualdade estrita sem converter tipos',
          'Ambos fazem a mesma coisa dentro de JSX',
          '`===` cria uma variável imutável',
        ],
        correctIndex: 0,
        explanation: 'Atribuição (`=`) guarda um valor; comparação (`===`) retorna booleano.',
        reviewLessonId: 'fundamentos-valores-tipos-e-variaveis',
      },
    ],
  },
  backend: {
    courseId: 'backend',
    zeroSummary:
      'Começa por arquivos/terminal e lógica de programação antes de montar APIs Python/Node, SQL relacional e autenticação.',
    basicoSummary:
      'Foca na fronteira HTTP/REST, modelagem de tabelas SQL, transações, segurança e diagnóstico em servidor.',
    differences: [
      'Backend roda sem interface visual própria: entrada e saída vêm por requisições HTTP, arquivos, filas e banco de dados.',
      'Erros precisam retornar códigos HTTP corretos (400, 404, 409, 500) sem vazar pilha interna ou segredos.',
      'Persistência segura exige consultas parametrizadas (contra SQL injection) e chaves/índices coerentes.',
    ],
    foundationLinks: [
      {
        lessonId: 'fundamentos-arquivos-e-caminhos',
        kind: 'required',
        reason: 'Organização de diretórios e leitura relativa de configuração/bancos locais.',
      },
      {
        lessonId: 'fundamentos-editor-e-terminal',
        kind: 'required',
        reason: 'Executar servidor local, testar rotas no terminal e ler logs (`stderr`).',
      },
      {
        lessonId: 'fundamentos-decisoes-repeticoes-e-funcoes',
        kind: 'required',
        reason: 'Regras de negócio dependem de funções com retorno e validação de bordas.',
      },
    ],
    quickCheck: [
      {
        id: 'be-qc-err',
        question:
          'Um endpoint calcula saldo negativo sem dar crash (exit code 0). Que tipo de defeito é esse?',
        options: [
          'Erro de lógica — precisa de asserções/testes de borda para barrar a regra',
          'Erro de sintaxe do editor',
          'Falta de internet no navegador',
        ],
        correctIndex: 0,
        explanation:
          'Erros de lógica não derrubam o processo sozinhos; testes unitários/de API os revelam.',
        reviewLessonId: 'fundamentos-lendo-erros-e-testando',
      },
    ],
  },
  fullstack: {
    courseId: 'fullstack',
    zeroSummary:
      'Une a base comum (arquivos, terminal, programação) ao caminho Frontend + Backend em sequência progressiva.',
    basicoSummary:
      'Foca na integração cliente ↔ servidor: contratos JSON, CORS, cookies/tokens, deploy e depuração ponta a ponta.',
    differences: [
      'Dados moram em camadas distintas (memória do browser, `localStorage`, memória da API, banco SQLite/Postgres).',
      'Um erro exibido na tela pode vir do front (JSX/estado), da rede (CORS/URL) ou da API/banco (400/500).',
    ],
    foundationLinks: [
      {
        lessonId: 'fundamentos-arquivos-e-caminhos',
        kind: 'required',
        reason: 'Projetos fullstack separam pastas de cliente (`frontend/`) e servidor (`api/`).',
      },
      {
        lessonId: 'fundamentos-editor-e-terminal',
        kind: 'required',
        reason: 'Rodar e ler logs de cliente e servidor simultaneamente no terminal.',
      },
      {
        lessonId: 'fundamentos-lendo-erros-e-testando',
        kind: 'required',
        reason: 'Depuração com hipóteses entre stack trace do cliente e resposta do servidor.',
      },
    ],
    quickCheck: [
      {
        id: 'fs-qc-1',
        question:
          'Qual ferramenta do terminal ajuda a garantir que o servidor está procurando `.env` ou `package.json` no diretório certo?',
        options: [
          '`pwd` e `ls` para conferir o `cwd`',
          'Mudar a extensão do arquivo para `.png`',
          'Clicar sem salvar no editor',
        ],
        correctIndex: 0,
        explanation:
          'Conferir `pwd` evita abrir o servidor na pasta errada (raiz vs subpasta `api`).',
        reviewLessonId: 'fundamentos-editor-e-terminal',
      },
    ],
  },
  devops: {
    courseId: 'devops',
    zeroSummary:
      'Inicia pela base sólida de diretórios, shell (`cwd`, `stdout`/`stderr`, código de saída) antes de Linux avançado, Docker e CI.',
    basicoSummary:
      'Vai direto a processos Linux, diagnóstico de rede, automação shell reproduzível, containers e pipelines de entrega.',
    differences: [
      'Código de saída (`0` vs diferente de `0`) controla se uma etapa do pipeline CI continua ou trava o deploy.',
      'Diferenciar `stdout` de `stderr` e respeitar permissões e caminhos relativos em Linux evita falhas em containers.',
    ],
    foundationLinks: [
      {
        lessonId: 'fundamentos-arquivos-e-caminhos',
        kind: 'required',
        reason:
          'Estrutura de caminhos Unix (`/`, `.`, `..`, case-sensitivity) essencial em containers e Linux.',
      },
      {
        lessonId: 'fundamentos-editor-e-terminal',
        kind: 'required',
        reason:
          'Domínio de flags, `stdout`, `stderr` e `exit code` antes de Shell Scripts e Docker.',
      },
    ],
    quickCheck: [
      {
        id: 'ops-qc-exit',
        question:
          'Em um script no GitHub Actions (CI), qual `exit code` indica que os testes passaram sem erro?',
        options: ['0', '200', '-1'],
        correctIndex: 0,
        explanation:
          'No shell Unix e em CI, saída `0` indica sucesso; qualquer valor diferente de zero sinaliza falha.',
        reviewLessonId: 'fundamentos-editor-e-terminal',
      },
    ],
  },
  'data-engineer': {
    courseId: 'data-engineer',
    zeroSummary:
      'Garante que você domine caminhos relativos de arquivos (`csv`/`json`), terminal e base Python antes dos pipelines e SQL analítico.',
    basicoSummary:
      'Foca no raciocínio de engenharia de dados: formatos colunares, janelas SQL, transformações idempotentes (dbt) e qualidade.',
    differences: [
      'Caminhos relativos (`./dados/entrada.csv`) e extensão correta evitam falhas silenciosas ao processar lotes.',
      'SQL analítico e pipelines exigem pensar em reprocessamento sem duplicar linhas (idempotência).',
    ],
    foundationLinks: [
      {
        lessonId: 'fundamentos-arquivos-e-caminhos',
        kind: 'required',
        reason:
          'Leitura confiável de CSV/JSON/Parquet por caminho relativo sem quebrar fora da sua máquina.',
      },
      {
        lessonId: 'fundamentos-editor-e-terminal',
        kind: 'required',
        reason: 'Rodar pipelines locais e distinguir logs (`stderr`) da saída de dados (`stdout`).',
      },
      {
        lessonId: 'fundamentos-valores-tipos-e-variaveis',
        kind: 'recommended',
        reason:
          'Tipos numéricos vs texto são críticos em ETL para evitar corrupção silenciosa de valores.',
      },
    ],
    quickCheck: [
      {
        id: 'de-qc-type',
        question:
          'Por que importar um CSV tratando a coluna de valor financeiro como texto (`"19.90"`) gera risco no pipeline?',
        options: [
          'Somas viram concatenação ou falham só em runtime na agregação',
          'Arquivos `.csv` não aceitam pontos decimais em texto',
          'SQL não aceita colunas de texto',
        ],
        correctIndex: 0,
        explanation:
          'Validar e converter tipos na entrada evita erros silenciosos ao agregar valores.',
        reviewLessonId: 'fundamentos-valores-tipos-e-variaveis',
      },
    ],
  },
  test: {
    courseId: 'test',
    zeroSummary:
      'As 3 primeiras aulas de QA (fundamentos de teste, riscos e exploratório) NÃO exigem programar — só recomendamos conhecer arquivos/terminal antes de automatizar testes de API e Playwright.',
    basicoSummary:
      'Se você já domina lógica e navegador, segue direto para matriz de risco, relato de bugs reproduzível, testes de API e Playwright.',
    differences: [
      'QA começa investigando requisitos, bordas e impacto ao usuário **sem precisar escrever código** nos módulos iniciais.',
      'Automação com `pytest` e Playwright entra na metade prática depois que você já sabe o que vale testar.',
    ],
    foundationLinks: [
      {
        lessonId: 'fundamentos-arquivos-e-caminhos',
        kind: 'recommended',
        reason: 'Útil apenas ao organizar evidências e scripts de automação mais adiante.',
      },
      {
        lessonId: 'fundamentos-lendo-erros-e-testando',
        kind: 'recommended',
        reason: 'Casos normais, bordas e asserções conversam direto com projeto de casos de teste.',
      },
    ],
    quickCheck: [
      {
        id: 'qa-qc-1',
        question:
          'Ao testar uma regra "frete grátis acima ou igual a R$ 100", quais entradas revelam erros de fronteira (`>` vs `>=`)?',
        options: ['99, 100 e 101', '250, 300 e 500', 'Apenas 200'],
        correctIndex: 0,
        explanation:
          'Análise de valor limite foca exatamente ao redor da fronteira (99, 100, 101) e vazios.',
        reviewLessonId: 'fundamentos-lendo-erros-e-testando',
      },
    ],
  },
  entrevistas: {
    courseId: 'entrevistas',
    zeroSummary:
      'Recomendado apenas após concluir ao menos um projeto prático; revise antes o uso de terminal/erros se ainda tropeça ao rodar exemplos.',
    basicoSummary:
      'Vai direto para comunicação de decisões de projeto, leitura de código sob pressão, depuração com evidências e prática de conversa técnica.',
    differences: [
      'Em entrevistas, explicar *como* você levantou hipóteses diante de um erro vale mais do que decorar sintaxe.',
      'Não exige uma única linguagem: o foco é justificar trade-offs, bordas e verificação.',
    ],
    foundationLinks: [
      {
        lessonId: 'fundamentos-lendo-erros-e-testando',
        kind: 'recommended',
        reason: 'Estruturar diagnóstico por hipóteses ajuda nas perguntas de depuração ao vivo.',
      },
    ],
    quickCheck: [
      {
        id: 'ent-qc-1',
        question:
          'Em uma entrevista prática diante de um bug inesperado, qual primeira atitude mostra maturidade?',
        options: [
          'Reproduzir com uma entrada pequena, ler a linha do stack trace e testar uma hipótese por vez',
          'Reescrever o arquivo inteiro às pressas',
          'Mudar cinco variáveis ao mesmo tempo sem olhar o erro',
        ],
        correctIndex: 0,
        explanation:
          'Isolar causa por hipótese única demonstra método científico mesmo sem saber a resposta pronta.',
        reviewLessonId: 'fundamentos-lendo-erros-e-testando',
      },
    ],
  },
  'es-26-2': {
    courseId: 'es-26-2',
    zeroSummary:
      'Se está cursando a disciplina sem familiaridade prévia com Python, terminal ou SQL, passe pelo núcleo de Fundamentos antes de abrir os laboratórios práticos.',
    basicoSummary:
      'Segue direto nas 5 frentes do semestre (Complexidade/ED, Web/Django/RabbitMQ, Requisitos, Banco de Dados e SO) usando os labs executáveis.',
    differences: [
      'A trilha mistura teoria formal (Big-O, fila circular, INVEST/BDD, acid/transações, paginação em SO) com laboratórios Python e SQLite.',
      'Requisitos (`req-*`) começa conceitual (sem código obrigatório); já Complexidade, BD, Web e SO assumem leitura básica em Python/SQL.',
    ],
    foundationLinks: [
      {
        lessonId: 'fundamentos-arquivos-e-caminhos',
        kind: 'recommended',
        reason: 'Ajuda especialmente em Sistemas Operacionais (`ls -li`, links e diretórios).',
      },
      {
        lessonId: 'fundamentos-decisoes-repeticoes-e-funcoes',
        kind: 'recommended',
        reason: 'Usado nos laboratórios Python de Complexidade, Web e Requisitos.',
      },
      {
        lessonId: 'fundamentos-lendo-erros-e-testando',
        kind: 'recommended',
        reason: 'Base direta para depurar os casos reais das disciplinas com asserções.',
      },
    ],
    quickCheck: [
      {
        id: 'es-qc-1',
        question: 'Em Python, por que um `Traceback` mostra várias linhas de chamadas de funções?',
        options: [
          'Mostra a pilha até a linha que falhou; a última entrada do seu arquivo indica onde investigar',
          'Significa que todas aquelas funções têm erros diferentes ao mesmo tempo',
          'Indica apenas falta de espaço no disco',
        ],
        correctIndex: 0,
        explanation: 'Tracebacks exibem o caminho de chamadas até a exceção final.',
        reviewLessonId: 'fundamentos-lendo-erros-e-testando',
      },
    ],
  },
};

export function getCourseEntryConfig(courseId: string): CourseEntryConfig | undefined {
  return courseEntryConfigs[courseId];
}

/**
 * Direct acyclic dependency graph by lessonId.
 * Notice: non-programming / exploratory lessons intentionally avoid imperative coding requirements.
 */
export const lessonPrerequisites: Record<string, PrerequisiteLink[]> = {
  // Rust intermediário e avançado
  'rust-leitura-de-legado': [
    {
      lessonId: 'rust-referencias-e-fatias',
      sectionId: 'fatias-dos-dados',
      kind: 'recommended',
      reason:
        'Entenda como uma fatia referencia a entrada antes de relacionar empréstimos na assinatura.',
    },
  ],
  'rust-importacao-legada': [
    {
      lessonId: 'rust-leitura-de-legado',
      sectionId: 'rastrear-a-transformacao',
      kind: 'recommended',
      reason:
        'A importação reaproveita a separação em duas fatias e trata a ausência do separador.',
    },
  ],
  'rust-biblioteca-e-cli': [
    {
      lessonId: 'rust-entrega-no-terminal',
      sectionId: 'adaptador-de-terminal',
      kind: 'recommended',
      reason: 'Revise a divisão entre a regra e o adaptador que lê os argumentos.',
    },
  ],
  'rust-traits-e-iteradores': [
    {
      lessonId: 'rust-biblioteca-e-cli',
      sectionId: 'modulos-e-visibilidade',
      kind: 'recommended',
      reason: 'Consulte o contrato público usado por consumidores da biblioteca.',
    },
  ],
  'rust-revisao-de-importador': [
    {
      lessonId: 'rust-importacao-legada',
      sectionId: 'regressao-do-parser',
      kind: 'recommended',
      reason: 'Reaproveite entradas válidas e inválidas para montar o caso de regressão.',
    },
  ],
  'rust-threads-e-filas': [
    {
      lessonId: 'rust-ownership',
      sectionId: 'move-e-copy',
      kind: 'recommended',
      reason: 'O receptor muda de dono ao entrar na thread.',
    },
  ],
  'rust-tokio-e-cancelamento': [
    {
      lessonId: 'rust-threads-e-filas',
      sectionId: 'produtor-e-worker',
      kind: 'recommended',
      reason: 'Compare espera de uma thread e a cooperação de tarefas assíncronas.',
    },
  ],
  'rust-medicao-de-concorrencia': [
    {
      lessonId: 'rust-threads-e-filas',
      sectionId: 'encerrar-sem-deixar-worker-preso',
      kind: 'recommended',
      reason: 'Revise como aguardar uma thread e observar seu resultado.',
    },
  ],
  'rust-api-de-dados-emprestados': [
    {
      lessonId: 'rust-leitura-de-legado',
      sectionId: 'contrato-da-referencia',
      kind: 'recommended',
      reason: 'Revise a relação entre a referência devolvida e os dados de entrada.',
    },
  ],
  'rust-contratos-de-biblioteca': [
    {
      lessonId: 'rust-traits-e-iteradores',
      sectionId: 'capacidade-em-um-trait',
      kind: 'recommended',
      reason: 'Compare um parâmetro genérico com referência a um objeto de trait.',
    },
  ],
  'rust-fronteira-com-c': [
    {
      lessonId: 'rust-biblioteca-e-cli',
      sectionId: 'modulos-e-visibilidade',
      kind: 'recommended',
      reason: 'Revise a fronteira que um consumidor externo pode chamar.',
    },
  ],
  'rust-pool-assincrono': [
    {
      lessonId: 'rust-tokio-e-cancelamento',
      sectionId: 'tarefas-e-estado',
      kind: 'recommended',
      reason: 'O grupo controla tarefas assíncronas e precisa interpretar seu encerramento.',
    },
  ],
  'rust-observabilidade': [
    {
      lessonId: 'observabilidade-e-incidentes',
      sectionId: 'logs-estruturados',
      kind: 'recommended',
      reason: 'Use campos de contexto para relacionar eventos a uma execução.',
    },
  ],
  'rust-perfil-de-desempenho': [
    {
      lessonId: 'rust-medicao-de-concorrencia',
      sectionId: 'interpretar-medicoes',
      kind: 'recommended',
      reason: 'Revise como controlar carga, repetições e variação.',
    },
  ],
  'rust-idempotencia': [
    {
      lessonId: 'rust-sqlite-e-transacoes',
      sectionId: 'transacao-do-lote',
      kind: 'recommended',
      reason: 'Grave a reserva da chave junto com o efeito na mesma transação.',
    },
  ],
  'rust-testes-de-api': [
    {
      lessonId: 'rust-api-com-axum',
      sectionId: 'criterios-do-contrato',
      kind: 'recommended',
      reason: 'Status HTTP e conteúdo esperado dão a referência das asserções.',
    },
  ],
  'rust-migracoes-compativeis': [
    {
      lessonId: 'rust-sqlite-e-transacoes',
      sectionId: 'restricoes-e-atualizacao',
      kind: 'recommended',
      reason: 'Revise quais colunas fazem parte do contrato persistido.',
    },
  ],
  'rust-entrega-de-producao': [
    {
      lessonId: 'rust-testes-de-api',
      sectionId: 'reproduzir-falha-real',
      kind: 'recommended',
      reason: 'Inclua evidência de resposta e estado do banco na aceitação.',
    },
  ],

  // Backend
  'api-rest-e-contratos': [
    {
      lessonId: 'como-a-web-funciona',
      sectionId: 'http',
      kind: 'recommended',
      reason: 'Revise a troca de requisição e resposta antes de ler status e cabeçalhos.',
    },
  ],
  'banco-acesso-e-migracoes': [
    {
      lessonId: 'sql-tabelas-e-relacoes',
      sectionId: 'indices-e-transacoes',
      kind: 'recommended',
      reason:
        'O exemplo de transferência precisa da noção de confirmar ou reverter um conjunto de escritas.',
    },
  ],
  'autenticacao-e-autorizacao': [
    {
      lessonId: 'api-rest-e-contratos',
      sectionId: 'json-e-status',
      kind: 'recommended',
      reason: 'Distinga status HTTP de corpo JSON ao conferir a autorização.',
    },
  ],
  'testes-de-backend': [
    {
      lessonId: 'python-do-zero',
      sectionId: 'funcoes',
      kind: 'recommended',
      reason: 'Entenda argumentos e retorno para testar uma regra fora da rota.',
    },
  ],

  // DevOps
  'redes-e-diagnostico': [
    {
      lessonId: 'fundamentos-editor-e-terminal',
      sectionId: 'anatomia-do-comando',
      kind: 'recommended',
      reason: 'Prepare o terminal e separe comando, opção e resultado.',
    },
  ],
  'shell-scripts-e-automacao': [
    {
      lessonId: 'linux-e-terminal',
      sectionId: 'ler-logs',
      kind: 'recommended',
      reason: 'Revise entrada, saída, pipes e redirecionamentos.',
    },
  ],
  'docker-e-compose': [
    {
      lessonId: 'redes-e-diagnostico',
      sectionId: 'ip-e-porta',
      kind: 'recommended',
      reason: 'Distinga a porta do cliente da porta em que o processo escuta.',
    },
  ],
  'ci-e-publicacao': [
    {
      lessonId: 'shell-scripts-e-automacao',
      sectionId: 'codigos-de-saida',
      kind: 'recommended',
      reason: 'O código de saída orienta a interpretação da etapa que falhou.',
    },
  ],
  'pipeline-de-entrega': [
    {
      lessonId: 'ci-e-publicacao',
      sectionId: 'anatomia-do-workflow',
      kind: 'recommended',
      reason: 'Revise como um workflow agrupa ações e comandos.',
    },
  ],
  'terraform-e-estado': [
    {
      lessonId: 'conceitos-de-nuvem',
      sectionId: 'iam-e-responsabilidade',
      kind: 'recommended',
      reason: 'Escolha um ambiente de prática com credenciais limitadas.',
    },
  ],
  'observabilidade-e-incidentes': [
    {
      lessonId: 'linux-e-terminal',
      sectionId: 'ler-logs',
      kind: 'recommended',
      reason: 'Revise como preservar o intervalo de logs ao buscar evidências.',
    },
  ],

  // Dados
  'python-para-dados': [
    {
      lessonId: 'python-listas-dicionarios-e-arquivos',
      sectionId: 'arquivos',
      kind: 'recommended',
      reason: 'O CSV é lido como texto antes de interpretar os campos.',
    },
  ],
  'sql-analitico': [
    {
      lessonId: 'sql-consultas',
      sectionId: 'agrupar',
      kind: 'recommended',
      reason: 'Diferencie agrupar linhas de calcular uma janela que mantém as linhas.',
    },
  ],
  'modelagem-analitica-e-formatos': [
    {
      lessonId: 'sql-tabelas-e-relacoes',
      sectionId: 'juntando-tabelas',
      kind: 'recommended',
      reason: 'O número de pares de uma junção afeta a granularidade e as somas.',
    },
  ],
  'pipelines-batch': [
    {
      lessonId: 'python-para-dados',
      sectionId: 'validar-e-rejeitar',
      kind: 'recommended',
      reason: 'Separe entradas aceitas de rejeições antes de gravar o destino.',
    },
  ],
  'transformacoes-com-dbt': [
    {
      lessonId: 'pipelines-batch',
      sectionId: 'carga-incremental',
      kind: 'recommended',
      reason: 'Revise como a marca de progresso afeta uma carga incremental.',
    },
  ],
  'orquestracao-com-airflow': [
    {
      lessonId: 'pipelines-batch',
      sectionId: 'idempotencia',
      kind: 'recommended',
      reason: 'A repetição de um intervalo precisa manter o efeito esperado.',
    },
  ],
  'qualidade-e-governanca': [
    {
      lessonId: 'sql-consultas',
      sectionId: 'contar-e-somar',
      kind: 'recommended',
      reason: 'As checagens comparam contagens e tratam explicitamente bases vazias.',
    },
  ],

  // QA
  'tecnicas-e-riscos': [
    {
      lessonId: 'fundamentos-de-teste',
      sectionId: 'caso-de-teste',
      kind: 'recommended',
      reason: 'Revise como definir dados, ação e resultado observável.',
    },
  ],
  'exploratorio-e-relato-de-bugs': [
    {
      lessonId: 'tecnicas-e-riscos',
      sectionId: 'prioridade-por-risco',
      kind: 'recommended',
      reason: 'Use impacto e probabilidade para escolher por onde explorar.',
    },
  ],
  'estrategia-de-cobertura-e-ci': [
    {
      lessonId: 'tecnicas-e-riscos',
      sectionId: 'valor-limite',
      kind: 'recommended',
      reason: 'Use o caso no limite para distinguir executar de verificar a regra.',
    },
  ],

  // Base comum (encadeamento interno sem ciclos)
  'fundamentos-editor-e-terminal': [
    {
      lessonId: 'fundamentos-arquivos-e-caminhos',
      kind: 'required',
      reason: 'Para entender o que significa `cwd` e caminhos relativos nos comandos.',
    },
  ],
  'fundamentos-como-um-programa-roda': [
    {
      lessonId: 'fundamentos-editor-e-terminal',
      kind: 'recommended',
      reason: 'Ajuda a entender onde salvar e como executar o arquivo depois no computador.',
    },
  ],
  'fundamentos-valores-tipos-e-variaveis': [
    {
      lessonId: 'fundamentos-como-um-programa-roda',
      kind: 'recommended',
      reason: 'Explica execução linha a linha e saída explícita antes de manipular variáveis.',
    },
  ],
  'fundamentos-decisoes-repeticoes-e-funcoes': [
    {
      lessonId: 'fundamentos-valores-tipos-e-variaveis',
      kind: 'required',
      reason: 'Condições e funções usam literais, operadores e variáveis explicados lá.',
    },
  ],
  'fundamentos-lendo-erros-e-testando': [
    {
      lessonId: 'fundamentos-decisoes-repeticoes-e-funcoes',
      kind: 'required',
      reason: 'Os exemplos e testes usam `if`, coleções e funções com `return`.',
    },
  ],

  // Base Web / Ferramentas / Início das linguagens
  'seu-kit-de-trabalho': [
    {
      lessonId: 'fundamentos-arquivos-e-caminhos',
      kind: 'recommended',
      reason:
        'Reforça extensões e pastas caso você nunca tenha organizado arquivos para um projeto.',
    },
  ],
  'git-do-zero': [
    {
      lessonId: 'fundamentos-arquivos-e-caminhos',
      kind: 'recommended',
      reason: 'Git versiona pastas e caminhos relativos.',
    },
    {
      lessonId: 'fundamentos-editor-e-terminal',
      kind: 'recommended',
      reason: 'Os comandos `git` rodam na pasta atual (`cwd`) do terminal.',
    },
  ],
  'linux-e-terminal': [
    {
      lessonId: 'fundamentos-arquivos-e-caminhos',
      kind: 'recommended',
      reason: 'Revisão gentil de `.`, `..` e extensões antes de avançar no shell.',
    },
    {
      lessonId: 'fundamentos-editor-e-terminal',
      kind: 'recommended',
      reason: 'Explica `cwd`, flags e `exit code` antes de scripts maiores.',
    },
  ],
  'python-do-zero': [
    {
      lessonId: 'fundamentos-como-um-programa-roda',
      kind: 'recommended',
      reason: 'Introduz sequência de execução e comentários antes dos blocos Python.',
    },
    {
      lessonId: 'fundamentos-valores-tipos-e-variaveis',
      kind: 'recommended',
      reason: 'Explica `=` vs `==` e texto vs número sem pressa.',
    },
  ],
  'js-valores-e-variaveis': [
    {
      lessonId: 'fundamentos-como-um-programa-roda',
      kind: 'recommended',
      reason: 'Mostra execução linha a linha antes da sintaxe específica de JS.',
    },
  ],
  'tailwind-na-pratica': [
    {
      lessonId: 'css-responsivo',
      kind: 'recommended',
      sectionId: 'mobile-first',
      reason: 'Os exercícios usam conceitos mobile-first e breakpoints (`sm:` a partir de 640px).',
    },
    {
      lessonId: 'react-jsx-componentes-e-props',
      kind: 'recommended',
      sectionId: 'regras-do-jsx',
      reason: 'Os trechos finais usam `className` e componentes em JSX.',
    },
  ],

  // React
  'react-jsx-componentes-e-props': [
    {
      lessonId: 'js-valores-e-variaveis',
      kind: 'recommended',
      reason: 'JSX usa variáveis, objetos (`props`) e funções JavaScript dentro de `{}`.',
    },
    {
      lessonId: 'html-primeira-pagina',
      kind: 'recommended',
      reason: 'Semântica HTML base antes de montar componentes.',
    },
  ],
  'react-estado-e-eventos': [
    {
      lessonId: 'react-jsx-componentes-e-props',
      kind: 'required',
      reason: 'Introduz componentes, JSX e props antes de `useState`.',
    },
  ],
  'react-effects-e-refs': [
    {
      lessonId: 'react-estado-e-eventos',
      kind: 'required',
      reason: '`useEffect` sincroniza mudanças de estado e eventos já vistos ali.',
    },
  ],
  'react-rotas-e-requisicoes': [
    {
      lessonId: 'react-effects-e-refs',
      kind: 'required',
      reason: 'Busca de dados usa `useEffect` e limpeza contra condições de corrida.',
    },
    {
      lessonId: 'js-assincrono-e-apis',
      kind: 'required',
      reason: 'Promises, `.then`/`.catch` e `AbortController`/`fetch` vêm dessa aula.',
    },
  ],
  'react-build-e-desempenho': [
    {
      lessonId: 'react-effects-e-refs',
      kind: 'recommended',
      reason: 'Facilita entender carregamento assíncrono e limites de efeito.',
    },
  ],

  // Rust iniciante (1 -> 10)
  'rust-do-zero': [
    {
      lessonId: 'fundamentos-arquivos-e-caminhos',
      kind: 'required',
      sectionId: 'caminhos-absolutos-e-relativos',
      reason: 'Rust organiza código em `Cargo.toml` e `src/main.rs` por caminhos relativos.',
    },
    {
      lessonId: 'fundamentos-editor-e-terminal',
      kind: 'required',
      sectionId: 'anatomia-do-comando',
      reason: 'Você vai editar/salvar no disco e rodar `cargo check` e `cargo run` no `cwd`.',
    },
    {
      lessonId: 'fundamentos-valores-tipos-e-variaveis',
      kind: 'recommended',
      sectionId: 'variaveis-atribuicao-delimitadores',
      reason: 'Ajuda se você nunca viu `=` de atribuição, literais `"..."` ou tipos inteiros.',
    },
  ],
  'rust-valores-e-tipos': [
    {
      lessonId: 'rust-do-zero',
      kind: 'required',
      reason: 'Constrói sobre `fn main`, `let`, `: u32`, `;` e `println!`.',
    },
  ],
  'rust-decisoes-e-funcoes': [
    {
      lessonId: 'rust-valores-e-tipos',
      kind: 'required',
      reason: 'Usa `let mut`, `const` e tipos numéricos ensinados na aula anterior.',
    },
    {
      lessonId: 'fundamentos-decisoes-repeticoes-e-funcoes',
      kind: 'recommended',
      reason: 'Revisão rápida de `if`, laços e diferença entre retorno e impressão.',
    },
  ],
  'rust-texto-e-terminal': [
    {
      lessonId: 'rust-decisoes-e-funcoes',
      kind: 'required',
      reason: 'Usa funções, parâmetros e retorno ao trabalhar com entrada no terminal.',
    },
  ],
  'rust-ownership': [
    {
      lessonId: 'rust-texto-e-terminal',
      kind: 'required',
      reason: 'Usa `String` no heap vs `&str` apresentados nas aulas anteriores.',
    },
  ],
  'rust-referencias-e-fatias': [
    {
      lessonId: 'rust-ownership',
      kind: 'required',
      reason: 'Empréstimo (`&` e `&mut`) parte diretamente do modelo de posse e move.',
    },
  ],
  'rust-catalogo-e-testes': [
    {
      lessonId: 'rust-referencias-e-fatias',
      kind: 'required',
      reason: 'Catálogo armazena e empresta referências (`Vec<&Aula>`) aprendidas antes.',
    },
  ],
  'rust-option-e-result': [
    {
      lessonId: 'rust-catalogo-e-testes',
      kind: 'required',
      reason: 'Usa `enum`, `match` e testes automatizados já montados no catálogo.',
    },
  ],
  'rust-colecoes': [
    {
      lessonId: 'rust-option-e-result',
      kind: 'required',
      reason: '`HashMap::get` e buscas em coleções devolvem `Option` para tratar ausências.',
    },
  ],
  'rust-entrega-no-terminal': [
    {
      lessonId: 'rust-colecoes',
      kind: 'required',
      reason: 'Integra `Vec`, `Option`/`Result`, `match` e CLI completo no projeto iniciante.',
    },
  ],
  'rust-api-com-axum': [
    {
      lessonId: 'rust-entrega-no-terminal',
      sectionId: 'adaptador-de-terminal',
      kind: 'recommended',
      reason: 'Fecha a base de sintaxe, posse e `Result` usada nos handlers HTTP.',
    },
    {
      lessonId: 'como-a-web-funciona',
      sectionId: 'http',
      kind: 'recommended',
      reason: 'Conceitos HTTP (métodos, status e JSON) para quem vem direto da trilha Rust.',
    },
    {
      lessonId: 'api-rest-e-contratos',
      sectionId: 'json-e-status',
      kind: 'recommended',
      reason: 'Boas práticas de contratos REST, status e validação.',
    },
  ],
  'rust-sqlite-e-transacoes': [
    {
      lessonId: 'rust-api-com-axum',
      sectionId: 'extratores-e-handlers',
      kind: 'recommended',
      reason: 'Conecta o serviço HTTP à camada de persistência.',
    },
    {
      lessonId: 'sql-consultas',
      sectionId: 'filtrando-com-where',
      kind: 'recommended',
      reason: 'Conceitos base de `SELECT`, `WHERE`, tabelas e chaves no SQLite.',
    },
  ],

  // QA (apenas na etapa de automação — iniciais são conceituais sem código!)
  'testes-de-api': [
    {
      lessonId: 'exploratorio-e-relato-de-bugs',
      sectionId: 'sessao-na-pratica',
      kind: 'recommended',
      reason: 'Ajuda a formular hipóteses antes de escrever scripts de teste.',
    },
    {
      lessonId: 'como-a-web-funciona',
      sectionId: 'http',
      kind: 'required',
      reason: 'Para testar APIs, é essencial ler métodos HTTP, URLs e códigos de status.',
    },
    {
      lessonId: 'python-do-zero',
      sectionId: 'funcoes',
      kind: 'recommended',
      reason: 'Os exemplos automatizados usam Python.',
    },
  ],
  'playwright-para-web': [
    {
      lessonId: 'html-semantica-e-formularios',
      kind: 'recommended',
      reason: 'Playwright localiza elementos por papel acessível (`role`, `label`).',
    },
    {
      lessonId: 'js-valores-e-variaveis',
      sectionId: 'variaveis',
      kind: 'recommended',
      reason: 'Scripts Playwright desta aula são escritos em JS/TS.',
    },
  ],

  // ES 26.2 (conceitos conceituais não forçam código; disciplinas com lab avisam base)
  'arrays-mapas-e-complexidade': [
    {
      lessonId: 'fundamentos-decisoes-repeticoes-e-funcoes',
      kind: 'recommended',
      reason: 'Laços (`for`) e funções ajudam a acompanhar contagem de passos e labs Python.',
    },
    {
      lessonId: 'python-do-zero',
      kind: 'recommended',
      reason: 'Os laboratórios interativos usam Python.',
    },
  ],
  'ed-pilhas-filas-e-fila-circular': [
    {
      lessonId: 'arrays-mapas-e-complexidade',
      kind: 'required',
      reason: 'Estende a base de vetores e complexidade de acesso.',
    },
  ],
  'alg-complexidade-e-ordenacao-simples': [
    {
      lessonId: 'arrays-mapas-e-complexidade',
      kind: 'required',
      reason: 'Usa crescimento assintótico e contagem de passos introduzidos lá.',
    },
  ],
  'alg-mergesort-quicksort-e-continuidade': [
    {
      lessonId: 'alg-complexidade-e-ordenacao-simples',
      kind: 'required',
      reason: 'Compara O(n log n) diretamente contra os métodos O(n²) vistos antes.',
    },
  ],
  'web-django-arquitetura-e-depuracao': [
    {
      lessonId: 'como-a-web-funciona',
      kind: 'required',
      reason: 'Ciclo requisição/resposta HTTP está na raiz do roteamento Django.',
    },
    {
      lessonId: 'onde-o-dado-mora',
      kind: 'recommended',
      reason: 'Diferencia sessão/memória de persistência em banco relacional.',
    },
    {
      lessonId: 'python-do-zero',
      kind: 'recommended',
      reason: 'Código Django e o laboratório da aula são em Python.',
    },
  ],
  'web-mensageria-rabbitmq-e-eventos': [
    {
      lessonId: 'web-django-arquitetura-e-depuracao',
      kind: 'recommended',
      reason: 'Mostra por que tarefas pesadas saem do ciclo síncrono HTTP.',
    },
    {
      lessonId: 'python-do-zero',
      kind: 'recommended',
      reason: 'A simulação de ACK/DLQ usa funções Python.',
    },
  ],
  'bd-mongodb-documentos-e-nosql': [
    {
      lessonId: 'sql-consultas',
      kind: 'recommended',
      reason: 'Compara documentos JSON diretamente com tabelas relacionais.',
    },
  ],
  'bd-poo-java-spring-e-persistencia': [
    {
      lessonId: 'sql-tabelas-e-relacoes',
      kind: 'recommended',
      reason: 'Relacionamentos, chaves e transações SQL servem de base para JPA/Spring.',
    },
    {
      lessonId: 'fundamentos-decisoes-repeticoes-e-funcoes',
      kind: 'recommended',
      reason: 'Auxilia na leitura de métodos Java/Spring e simulação OO em Python.',
    },
  ],
  'so-arquitetura-processos-e-memoria': [
    {
      lessonId: 'fundamentos-editor-e-terminal',
      kind: 'recommended',
      reason: 'Ajuda na leitura dos comandos de processo e memória no terminal.',
    },
    {
      lessonId: 'linux-e-terminal',
      kind: 'recommended',
      reason: 'Processos, PID e sinais Unix.',
    },
  ],
  'so-sistemas-de-arquivos-e-comparacao': [
    {
      lessonId: 'fundamentos-arquivos-e-caminhos',
      kind: 'required',
      reason: 'Caminhos, diretórios e extensões são a base antes de inodes e hard links.',
    },
    {
      lessonId: 'linux-e-terminal',
      kind: 'recommended',
      reason: 'Permissões e navegação Linux para interpretar `ls -li` e `df`.',
    },
  ],
};

export interface ResolvedPrerequisite extends PrerequisiteLink {
  title: string;
  targetUrl: string;
}

export function getLessonPrerequisites(lessonId: string): PrerequisiteLink[] {
  return lessonPrerequisites[lessonId] || [];
}

/**
 * Checks the static prerequisite graph for any cycles. Returns cycles found (empty = acyclic).
 */
export function detectPrerequisiteCycles(): string[][] {
  const cycles: string[][] = [];
  const state = new Map<string, 'visiting' | 'visited'>();
  const stack: string[] = [];

  function visit(node: string) {
    const current = state.get(node);
    if (current === 'visited') return;
    if (current === 'visiting') {
      const idx = stack.indexOf(node);
      if (idx >= 0) cycles.push([...stack.slice(idx), node]);
      return;
    }
    state.set(node, 'visiting');
    stack.push(node);
    for (const edge of lessonPrerequisites[node] || []) {
      visit(edge.lessonId);
    }
    stack.pop();
    state.set(node, 'visited');
  }

  for (const id of Object.keys(lessonPrerequisites)) {
    visit(id);
  }
  for (const lesson of lessons) {
    visit(lesson.id);
  }
  return cycles;
}

export function resolvePrerequisiteDetails(
  links: PrerequisiteLink[],
  preferredCourseId?: string,
): ResolvedPrerequisite[] {
  const result: ResolvedPrerequisite[] = [];
  for (const item of links) {
    const meta = findLesson(item.lessonId);
    if (!meta) continue;
    const place = lessonPlace(item.lessonId, preferredCourseId);
    const fragment = item.sectionId ? `#${encodeURIComponent(item.sectionId)}` : '';
    result.push({
      ...item,
      title: meta.title,
      targetUrl: `${lessonUrl(meta.id, place?.course.id)}${fragment}`,
    });
  }
  return result;
}
