import { LessonContent } from '../types';

export const content: LessonContent = {
  hook: 'Antes de escrever código em qualquer linguagem, todo programa vive dentro de **arquivos** guardados em **pastas** no seu computador. Quando alguém recebe erro de “arquivo não encontrado” no terminal ou vê uma imagem quebrada numa página web, quase sempre o motivo está em uma extensão trocada, uma letra maiúscula ou um caminho relativo mal apontado.',
  sections: [
    {
      id: 'arquivos-pastas-extensoes',
      title: 'Arquivos, pastas e o papel da extensão',
      blocks: [
        {
          type: 'analogy',
          title: 'Um escritório organizado por gavetas e fichas',
          text: 'Imagine um arquivo de aço com várias gavetas identificadas. Cada **pasta** (ou **diretório**) é uma gaveta que pode guardar folhas soltas ou até outras gavetas menores dentro dela. Cada **arquivo** é uma folha com um nome e um conteúdo gravado no disco.',
        },
        {
          type: 'text',
          text: 'Em computação, um arquivo guarda um único tipo de informação com um nome claro e uma **extensão** depois do último ponto (`.`). A extensão não muda o conteúdo por mágica: ela avisa ao sistema operacional, ao editor de código e a outros programas qual formato esperar ali dentro.',
        },
        {
          type: 'table',
          caption: 'Extensões que você vai encontrar logo nas primeiras trilhas',
          head: ['Extensão', 'Exemplo de nome', 'Para que serve'],
          rows: [
            [
              '`.txt` / `.md`',
              '`notas.txt`, `README.md`',
              'Texto simples ou documentação com marcações leves (Markdown)',
            ],
            [
              '`.html` / `.css`',
              '`index.html`, `estilo.css`',
              'Estrutura e aparência de páginas web',
            ],
            [
              '`.py` / `.js` / `.rs`',
              '`app.py`, `main.rs`',
              'Código-fonte escrito em Python, JavaScript ou Rust',
            ],
            [
              '`.json` / `.csv`',
              '`dados.json`, `vendas.csv`',
              'Dados estruturados em objetos ou tabelas separadas por vírgula',
            ],
            [
              '`.toml` / `.yaml`',
              '`Cargo.toml`, `compose.yaml`',
              'Arquivos de configuração lidos por ferramentas de build e entrega',
            ],
          ],
        },
        {
          type: 'callout',
          tone: 'warning',
          title: 'Letras maiúsculas e espaços no nome importam',
          text: 'No Linux (usado pela maioria dos servidores na nuvem), `Dados.csv` e `dados.csv` são dois arquivos **diferentes**. Além disso, espaços (`meu projeto/arquivo final.py`) exigem aspas no terminal. Por convenção profissional, prefira letras minúsculas, números e hífen ou sublinhado (`meu-projeto`, `lista_alunos.csv`).',
        },
        {
          type: 'quiz',
          activityId: 'arquivos-pastas-extensoes:4',
          question:
            'Você criou um arquivo chamado `programa.txt` com código Python dentro e tentou renomear só removendo nada da pasta. Por que o nome e a extensão importam para suas ferramentas?',
          options: [
            {
              text: 'A extensão depois do ponto (`.py`) avisa ao editor para colorir a sintaxe e ajuda você e as ferramentas a saberem qual linguagem está ali',
              correct: true,
              feedback:
                'Exato. O conteúdo continua sendo texto puro no disco, mas a extensão orienta o editor, o sistema operacional e ferramentas de build.',
            },
            {
              text: 'Mudar `.txt` para `.py` traduz automaticamente um texto em português para comandos Python',
              feedback:
                'A extensão é só parte do rótulo do arquivo; você ainda precisa escrever código válido dentro dele.',
            },
            {
              text: 'No Linux, `App.py` e `app.py` sempre abrem o mesmo arquivo',
              feedback:
                'Pelo contrário: sistemas baseados em Unix/Linux diferenciam maiúsculas de minúsculas (case-sensitive). Um erro de letra causa "arquivo não encontrado" na produção.',
            },
          ],
        },
      ],
    },
    {
      id: 'caminhos-absolutos-e-relativos',
      title: 'Caminhos absolutos e relativos (`.` e `..`)',
      blocks: [
        {
          type: 'text',
          text: 'Para abrir ou rodar um arquivo sem precisar clicar na interface gráfica, você precisa informar o **caminho** (*path*) até ele. Um caminho mostra a sequência de pastas que leva até o destino, separada por barra (`/`) no Linux e macOS — ou barra invertida (`\\`) no Windows.',
        },
        {
          type: 'anatomy',
          caption: 'Anatomia de um caminho completo no computador',
          language: 'text',
          parts: [
            {
              text: '/',
              label: 'Raiz do sistema',
              note: 'A primeira `/` à esquerda indica o ponto mais alto do sistema de arquivos no Linux e macOS (no Windows aparece uma unidade, como `C:\\`).',
            },
            {
              text: 'home/ana/projetos/loja/',
              label: 'Cadeia de pastas',
              note: 'Cada nome seguido de `/` representa uma pasta dentro da anterior, da raiz até a pasta do seu projeto.',
            },
            {
              text: 'src/',
              label: 'Subpasta de código',
              note: 'É comum separar o código-fonte em uma subpasta chamada `src` (abreviação de source).',
            },
            {
              text: 'main',
              label: 'Nome do arquivo',
              note: 'O identificador escolhido para o arquivo dentro da pasta `src`.',
            },
            {
              text: '.rs',
              label: 'Extensão',
              note: 'Tudo após o último ponto indica o formato ou linguagem do arquivo (`.rs` é Rust; `.py` é Python).',
            },
          ],
        },
        {
          type: 'terms',
          items: [
            {
              term: 'Caminho absoluto',
              text: 'Começa da raiz (`/home/ana/projetos/loja/dados.csv` ou `C:\\Users\\ana\\loja\\dados.csv`). Funciona de qualquer lugar no seu computador, mas quebra na máquina de outra pessoa cujo usuário não se chame `ana`.',
            },
            {
              term: 'Caminho relativo',
              text: 'Começa **a partir de onde você está agora** (a pasta atual). Ex.: `dados.csv`, `src/main.rs` ou `../docs/guia.md`. É o padrão dentro de projetos porque funciona igual no computador de qualquer colega.',
            },
            {
              term: '. (um ponto)',
              text: 'Significa "esta pasta onde estou agora". Por exemplo, `./script.sh` aponta para `script.sh` dentro da pasta atual.',
            },
            {
              term: '.. (dois pontos)',
              text: 'Significa "voltar uma pasta acima" (a pasta-mãe). Se você está em `loja/src`, então `../README.md` sobe para `loja` e abre `README.md`.',
            },
          ],
        },
        {
          type: 'reveal',
          question:
            'Previsão antes de testar: seu script está em `/projetos/agenda/src/app.py` e tenta abrir o caminho relativo `dados/clientes.json`, sendo que `dados` fica dentro de `/projetos/agenda/dados/`. O que acontece quando você roda o programa a partir da pasta `src`?',
          answer:
            'Ele falha dizendo que `/projetos/agenda/src/dados/clientes.json` não existe. Como você partiu de `src`, o caminho relativo certo para subir um nível antes de entrar em `dados` seria `../dados/clientes.json` — ou rodar o script estando na pasta raiz `agenda`.',
        },
        {
          type: 'fill',
          activityId: 'caminhos-absolutos-e-relativos:4',
          prompt:
            'Você está no terminal dentro de `/projetos/catalogo/src` e quer apontar de forma **relativa** para `Cargo.toml`, que está uma pasta acima, e para `utils.rs`, na pasta atual.',
          language: 'text',
          template: `Arquivo na pasta acima: [[..]]/Cargo.toml
Arquivo na pasta atual: [[.]]/utils.rs`,
          explanation:
            '`..` sobe um diretório (`catalogo/Cargo.toml`), e `.` referencia a própria pasta atual (`catalogo/src/utils.rs`).',
        },
      ],
    },
    {
      id: 'pratica-navegacao-estrutura',
      title: 'Pratique navegando por pastas reais',
      blocks: [
        {
          type: 'text',
          text: 'Vamos usar quatro comandos básicos de terminal só para inspecionar e organizar pastas. Cada comando aparece abaixo explicado antes de você digitar:',
        },
        {
          type: 'terms',
          items: [
            {
              term: 'pwd',
              text: '*Print Working Directory*: mostra o caminho absoluto da pasta onde você está agora.',
            },
            {
              term: 'ls',
              text: '*List*: lista arquivos e subpastas visíveis dentro da pasta atual (ou de outra passada após espaço, como `ls src`).',
            },
            {
              term: 'mkdir <nome>',
              text: '*Make Directory*: cria uma nova pasta com o nome informado dentro da pasta atual.',
            },
            {
              term: 'cd <caminho>',
              text: '*Change Directory*: move você para outra pasta (ex.: `cd src` entra em `src`; `cd ..` sobe um nível).',
            },
          ],
        },
        {
          type: 'terminal',
          activityId: 'pratica-navegacao-estrutura:2',
          title: 'Explorando e organizando um projeto do zero',
          task: 'Use os comandos explicados acima para conferir onde você está, listar a pasta atual, criar a pasta `dados` e entrar na pasta `src`.',
          prompt: '~/catalogo$',
          steps: [
            {
              goal: 'Descubra o caminho completo da pasta atual usando `pwd`.',
              command: 'pwd',
              output: '/home/estudante/catalogo',
              hint: 'Digite `pwd` e pressione Enter.',
            },
            {
              goal: 'Liste os arquivos que existem em `catalogo` com `ls`.',
              command: 'ls',
              output: 'Cargo.toml  README.md  src',
              hint: 'Digite `ls`.',
            },
            {
              goal: 'Crie uma pasta chamada `dados` dentro de `catalogo`.',
              command: 'mkdir dados',
              output: '',
              hint: 'Use `mkdir dados`.',
            },
            {
              goal: 'Entre na subpasta `src` com `cd`.',
              command: ['cd src', 'cd ./src'],
              output: '',
              prompt: '~/catalogo/src$',
              hint: 'Digite `cd src`.',
            },
            {
              goal: 'Sem sair de `src`, liste o conteúdo da pasta acima (`..`).',
              command: ['ls ..', 'ls ../'],
              output: 'Cargo.toml  README.md  dados  src',
              hint: 'Use `ls ..` para olhar um nível acima sem sair de `src`.',
            },
          ],
        },
        {
          type: 'classify',
          activityId: 'pratica-navegacao-estrutura:3',
          prompt: 'Separe o que é um **caminho absoluto** do que é um **caminho relativo**.',
          buckets: ['Caminho absoluto', 'Caminho relativo'],
          items: [
            { text: '/home/maria/estudos/app.py', bucket: 0 },
            { text: '../dados/clientes.csv', bucket: 1 },
            { text: 'C:\\Users\\maria\\projeto\\index.html', bucket: 0 },
            { text: './src/main.rs', bucket: 1 },
          ],
          explanation:
            'Caminhos absolutos começam da raiz (`/` ou `C:\\`); caminhos relativos partem de onde você está (`.`, `..` ou nome de pasta local).',
        },
        {
          type: 'order',
          activityId: 'pratica-navegacao-estrutura:4',
          prompt:
            'Coloque em ordem segura os passos ao abrir um projeto novo no computador antes de rodar qualquer comando.',
          items: [
            'Criar ou localizar a pasta raiz do projeto sem espaços no nome',
            'Conferir com `pwd` em qual pasta o terminal realmente abriu',
            'Listar o conteúdo com `ls` para confirmar os nomes exatos e extensões',
            'Usar caminhos relativos (`./`, `../`) dentro do projeto para não depender do seu usuário',
          ],
          explanation:
            'Conferir `pwd` e `ls` antes de rodar comandos evita editar ou rodar scripts na pasta errada e previne erros falsos de arquivo inexistente.',
        },
      ],
    },
  ],
  recap: [
    'Pastas organizam projetos em árvore; arquivos guardam conteúdo com uma extensão após o último ponto (`.py`, `.rs`, `.html`, `.json`).',
    'Sistemas como Linux diferenciam maiúsculas de minúsculas: mantenha nomes em minúsculas e sem espaços.',
    'Caminhos absolutos partem da raiz (`/`); caminhos relativos usam `.` (pasta atual) e `..` (pasta acima) e funcionam em qualquer máquina.',
    '`pwd`, `ls`, `mkdir` e `cd` permitem localizar e navegar pelas pastas com segurança antes de escrever código.',
  ],
  cards: [
    {
      id: 'extensao-arquivo',
      front: 'Para que serve a extensão no fim do nome de um arquivo (como `.rs` ou `.json`)?',
      back: 'Indica ao editor e às ferramentas o formato do conteúdo esperado, embora não converta o texto sozinha.',
    },
    {
      id: 'absoluto-vs-relativo',
      front:
        'Por que projetos usam caminhos relativos em vez de caminhos absolutos como `/home/joao/...`?',
      back: 'Porque o caminho relativo parte da pasta do projeto e funciona no computador de outras pessoas e em servidores, sem depender do nome de usuário local.',
    },
    {
      id: 'ponto-e-dois-pontos',
      front: 'O que significam `.` e `..` em um caminho de arquivo?',
      back: '`.` aponta para a pasta atual e `..` aponta para a pasta imediatamente acima (pasta-mãe).',
    },
    {
      id: 'case-sensitive-linux',
      front:
        'Por que um código com `import Dados` pode funcionar no Windows e falhar no servidor Linux?',
      back: 'Porque o sistema de arquivos do Linux diferencia maiúsculas de minúsculas (`Dados.py` != `dados.py`), enquanto o Windows padrão ignora essa diferença.',
    },
  ],
  mission: {
    title: 'Organize uma pasta de estudos pronta para qualquer trilha',
    text: 'Abra seu terminal (PowerShell/Git Bash no Windows, Terminal no Linux/Mac) e crie uma estrutura limpa no computador.',
    steps: [
      'Escolha um local fácil (como sua pasta de usuário), rode `pwd` e crie uma pasta `trilha-pratica` sem espaços usando `mkdir`',
      'Entre com `cd trilha-pratica`, crie uma subpasta `src` e um arquivo `README.md`',
      'Navegue até `src`, confira `pwd` e use `ls ..` para enxergar o `README.md` usando caminho relativo',
    ],
  },
  sources: [
    {
      title: 'MDN: Lidando com arquivos e caminhos',
      url: 'https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Getting_started/Environment_setup/Dealing_with_files',
    },
    {
      title: 'MDN: A linha de comando para iniciantes',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Command_line',
    },
  ],
};
