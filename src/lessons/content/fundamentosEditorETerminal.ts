import { LessonContent } from '../types';

export const content: LessonContent = {
  hook: 'Escrever código em um editor e executar código no terminal são duas etapas diferentes em papéis separados. Entender a estrutura de um comando, o diretório de trabalho atual (`cwd`), para onde vão os textos de saída e o que significam os códigos de erro mais comuns evita horas tentando adivinhar por que "não rodou".',
  sections: [
    {
      id: 'editor-vs-terminal',
      title: 'O que o editor faz e o que o terminal faz',
      blocks: [
        {
          type: 'analogy',
          title: 'O editor é o caderno de anotações; o terminal é o balcão de execução',
          text: 'Quando você digita uma receita num caderno, nenhum forno liga sozinho. No desenvolvimento, o **editor de código** (como o VS Code) serve para escrever, ler e **salvar** texto no disco em UTF-8. Já o **terminal** abre um interpretador de comandos (*shell*) onde você pede ao computador para executar um programa sobre aquele arquivo salvo.',
        },
        {
          type: 'callout',
          tone: 'warning',
          title: 'Erro número 1 de iniciantes: esquecer de salvar antes de rodar',
          text: 'Se você editou um arquivo no editor e viu uma bolinha branca na aba (sinal de alteração não salva), o arquivo no disco ainda tem a versão **antiga**. O terminal lê o disco, não a memória da janela do editor. Salve sempre (`Ctrl + S` / `Cmd + S`) antes de rodar de novo.',
        },
        {
          type: 'text',
          text: 'Dentro do terminal existe sempre uma **pasta de trabalho atual** (chamada *working directory* ou `cwd`). Todo comando que pede um nome de arquivo sem caminho completo (como `python3 app.py` ou `cargo run`) procura esse arquivo **dentro do `cwd`** onde o prompt está posicionado.',
        },
        {
          type: 'quiz',
          activityId: 'editor-vs-terminal:3',
          question:
            'Você corrigiu um erro de digitação em `app.py` no editor, não salvou o arquivo (`Ctrl + S`) e rodou `python3 app.py` no terminal integrado. O mesmo erro antigo apareceu. Por quê?',
          options: [
            {
              text: 'O `python3` leu a versão salva no disco, que ainda era a antiga sem a sua edição',
              correct: true,
              feedback:
                'Isso mesmo. Sem salvar no disco, o editor guarda a mudança só na tela e o programa no terminal enxerga o arquivo antigo.',
            },
            {
              text: 'O terminal tem um atraso de 1 minuto antes de aceitar alterações de código',
              feedback:
                'O terminal não espera por tempo: no instante em que o arquivo é salvo em disco, a próxima execução já lê a versão nova.',
            },
            {
              text: 'O código só atualiza quando você fecha e abre o editor inteiro',
              feedback:
                'Basta salvar o arquivo com `Ctrl + S` (ou ativar Auto Save), sem precisar reiniciar o editor.',
            },
          ],
        },
      ],
    },
    {
      id: 'anatomia-do-comando',
      title: 'Anatomia de um comando e canais de saída',
      blocks: [
        {
          type: 'text',
          text: 'Um comando digitado no terminal não é uma frase livre: ele é quebrado pelos **espaços** em palavras com papéis fixos. Se um argumento contiver espaços (como o nome de uma pasta), é obrigatório envolvê-lo em aspas (`"Minha Pasta"`).',
        },
        {
          type: 'anatomy',
          caption: 'Partes de um comando real no terminal',
          language: 'bash',
          parts: [
            {
              text: 'python3',
              label: '1. Nome do programa',
              note: 'O shell procura o executável `python3` nas pastas do sistema (`PATH`). Se não encontrar, responde "command not found".',
            },
            {
              text: '-m',
              label: '2. Flag (opção)',
              note: 'Começa com `-` (forma curta) ou `--` (forma longa, como `--help`). Modifica como o programa deve se comportar.',
            },
            {
              text: 'http.server',
              label: '3. Argumento principal',
              note: 'Um dado ou subcomando entregue ao programa — aqui, o módulo que queremos iniciar.',
            },
            {
              text: '8000',
              label: '4. Segundo argumento',
              note: 'Informação adicional na ordem esperada pelo comando (neste caso, a porta de rede).',
            },
          ],
        },
        {
          type: 'flow',
          caption: 'O que acontece entre apertar Enter e receber a resposta',
          actors: ['Você', 'Shell (terminal)', 'Programa executado'],
          steps: [
            {
              from: 0,
              to: 1,
              label: 'Digita comando + Enter',
              text: 'Envia a linha de texto para o shell no `cwd` atual.',
            },
            {
              from: 1,
              to: 2,
              label: 'Procura programa e inicia',
              text: 'Localiza o executável no `PATH`, entrega flags e argumentos e abre dois canais de saída.',
            },
            {
              from: 2,
              to: 1,
              label: 'stdout e stderr',
              text: 'Resultados normais vão para `stdout` (saída padrão); mensagens de erro vão para `stderr`.',
              tone: 'ok',
            },
            {
              from: 2,
              to: 1,
              label: 'Código de saída (exit code)',
              text: 'Ao terminar, devolve um número invisível: `0` significa sucesso; qualquer número diferente de `0` (ex.: `1`, `127`) significa falha.',
              tone: 'error',
            },
          ],
        },
        {
          type: 'fill',
          activityId: 'anatomia-do-comando:3',
          prompt:
            'Complete a frase sobre convenções de linha de comando: opções e código de retorno.',
          language: 'text',
          template: `Flags longas costumam começar com dois traços, como [[--help]].
Quando um comando termina com sucesso, seu código de saída é [[0]].`,
          explanation:
            '`--` indica uma opção por extenso (ex.: `--version`, `--help`) e código de saída `0` é o padrão universal de sucesso em sistemas Linux, macOS e Windows.',
        },
      ],
    },
    {
      id: 'decifrando-erros-do-terminal',
      title: 'Decifrando os 3 erros clássicos do terminal',
      blocks: [
        {
          type: 'table',
          caption: 'Guia rápido de diagnóstico quando o terminal recusa um comando',
          head: ['Mensagem vista no terminal', 'O que realmente aconteceu', 'Como resolver'],
          rows: [
            [
              '`command not found` / `não é reconhecido`',
              'O programa foi escrito errado (ex.: `pythom`), não está instalado ou sua pasta não está no `PATH`',
              'Confira a ortografia; se acabou de instalar, feche e abra o terminal de novo',
            ],
            [
              '`No such file or directory`',
              'O `cwd` do terminal é outro ou o caminho relativo está errado',
              'Rode `pwd` e `ls` para conferir onde está e ajuste o `cd` ou o caminho',
            ],
            [
              '`Permission denied`',
              'Você não tem permissão de leitura/execução ou o arquivo é de administrador',
              'Confira permissões (`ls -l`) e se apontou para um arquivo dentro da sua pasta',
            ],
          ],
        },
        {
          type: 'callout',
          tone: 'tip',
          title: 'Atalhos que economizam tempo e erros de digitação',
          text: 'Use **Seta para cima** (`↑`) para repetir comandos sem redigitar, **Tab** para completar nomes de pastas/arquivos existentes (se o `Tab` não completar, o nome ou a pasta está diferente do que você pensou!) e **Ctrl + C** para interromper com segurança um comando ou servidor que ficou rodando.',
        },
        {
          type: 'terminal',
          activityId: 'decifrando-erros-do-terminal:2',
          title: 'Conferindo versão, pasta e saída padrão',
          task: 'Execute os passos na ordem para inspecionar a pasta de trabalho, checar o executável com flag e criar uma pasta segura sem erro de caminho.',
          prompt: '~/projetos$',
          steps: [
            {
              goal: 'Confira o caminho atual antes de rodar qualquer programa.',
              command: 'pwd',
              output: '/home/estudante/projetos',
              hint: 'Digite `pwd`.',
            },
            {
              goal: 'Peça a versão do Cargo (ou ferramenta instalada) usando a flag longa `--version`.',
              command: 'cargo --version',
              output: 'cargo 1.99.1',
              hint: 'Digite `cargo --version`.',
            },
            {
              goal: 'Crie uma pasta chamada `aula-1` e entre nela em um passo ou dois.',
              command: ['mkdir aula-1', 'mkdir -p aula-1'],
              output: '',
              hint: 'Digite `mkdir aula-1`.',
            },
            {
              goal: 'Entre em `aula-1` para alinhar seu diretório de trabalho (`cwd`).',
              command: 'cd aula-1',
              output: '',
              prompt: '~/projetos/aula-1$',
              hint: 'Digite `cd aula-1`.',
            },
          ],
        },
        {
          type: 'classify',
          activityId: 'decifrando-erros-do-terminal:3',
          prompt: 'Relacione cada falha de terminal à causa mais provável.',
          buckets: [
            'Programa ausente ou erro no nome',
            'Diretório errado (`cwd`) ou nome incorreto',
          ],
          items: [
            { text: 'bash: pyton: command not found', bucket: 0 },
            {
              text: "python3: can't open file 'src/app.py': [Errno 2] No such file or directory",
              bucket: 1,
            },
            { text: 'cargo: No such file or directory for Cargo.toml', bucket: 1 },
            { text: 'rustc: not recognized as an internal command', bucket: 0 },
          ],
          explanation:
            '`command not found` indica executável ausente ou nome errado; `No such file or directory` aponta pasta atual (`cwd`) ou caminho errado.',
        },
      ],
    },
  ],
  recap: [
    'O editor altera o arquivo na tela; você precisa **salvar** no disco antes que o terminal enxergue as mudanças.',
    'O shell quebra comandos por espaços (`programa --flag argumento`) e busca arquivos relativos a partir do diretório atual (`cwd`).',
    'Mensagens normais saem em `stdout`, erros saem em `stderr` e `exit code 0` indica execução sem erros.',
    '`pwd`, `ls`, `Tab` (autocompletar) e `Ctrl + C` (interromper) são seus aliados diários contra tropeços no terminal.',
  ],
  cards: [
    {
      id: 'editor-vs-shell',
      front: 'Qual a diferença entre editar um código no VS Code e rodá-lo no terminal?',
      back: 'O editor altera e salva o arquivo em disco; o terminal (shell) executa o programa ou compilador lendo o que já está salvo na pasta atual (`cwd`).',
    },
    {
      id: 'cwd-significado',
      front: 'Por que conferir o `cwd` (`pwd`) antes de rodar `cargo run` ou `python3 app.py`?',
      back: 'Porque esses comandos procuram arquivos (`Cargo.toml`, `app.py`) relativos à pasta onde o terminal está posicionado.',
    },
    {
      id: 'stdout-stderr-exit',
      front: 'Para que existem `stdout`, `stderr` e `exit code`?',
      back: '`stdout` leva a saída normal do programa, `stderr` leva mensagens de erro e diagnóstico, e `exit code` (`0` = sucesso) informa ao shell ou script de CI se o comando falhou.',
    },
    {
      id: 'autocomplete-tab',
      front: 'Como a tecla `Tab` no terminal ajuda a evitar erros de "arquivo não encontrado"?',
      back: 'Se o arquivo existir na pasta certa, `Tab` completa o nome exato; se não completar, você descobre na hora que o caminho ou a pasta atual está incorreto.',
    },
  ],
  mission: {
    title: 'Pratique o ciclo editar → salvar → checar `cwd` → rodar',
    text: 'Abra seu editor de código junto com o terminal integrado e faça uma verificação simples sem adivinhar.',
    steps: [
      'No terminal integrado do editor, rode `pwd` e `ls` para confirmar em qual pasta ele abriu',
      'Crie um arquivo `notas.txt`, escreva uma linha sem salvar e note o ícone de "alterado" na aba; salve com `Ctrl + S`',
      'Teste usar `Tab` para completar o nome do arquivo num comando (`ls no` + `Tab`) e interrompa um comando de espera (`ping` ou servidor) usando `Ctrl + C`',
    ],
  },
  sources: [
    {
      title: 'MDN: A linha de comando para iniciantes',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Command_line',
    },
    {
      title: 'GNU Bash Manual: Comandos e Redirecionamentos',
      url: 'https://www.gnu.org/software/bash/manual/bash.html',
    },
  ],
};
