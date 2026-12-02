import { LessonMeta } from '../types';

const updatedAt = '2026-11-29';

export const lessons: LessonMeta[] = [
  {
    id: 'fundamentos-arquivos-e-caminhos',
    title: 'Arquivos, pastas e caminhos',
    summary:
      'Como projetos se organizam em pastas, extensões de arquivo, letras maiúsculas no Linux e caminhos relativos (. e ..).',
    minutes: 12,
    groupIds: ['fundamentos.arquivos-e-caminhos'],
    objectives: [
      'Identificar pastas, arquivos e o papel da extensão após o último ponto',
      'Diferenciar caminhos absolutos de caminhos relativos (`.` e `..`)',
      'Evitar erros causados por espaços e letras maiúsculas em nomes',
      'Navegar entre diretórios com pwd, ls, mkdir e cd',
    ],
    updatedAt,
    load: () => import('../content/fundamentosArquivosECaminhos'),
  },
  {
    id: 'fundamentos-editor-e-terminal',
    title: 'Editor, terminal e execução',
    summary:
      'A diferença entre editar/salvar um arquivo e executar comandos no shell: cwd, flags, stdout, stderr e código de saída.',
    minutes: 12,
    groupIds: ['fundamentos.editor-e-terminal'],
    objectives: [
      'Distinguir o papel do editor de código (disco) e do terminal (shell)',
      'Ler as partes de um comando: programa, flag e argumentos',
      'Interpretar stdout, stderr, exit code 0 e os 3 erros clássicos do terminal',
      'Usar Tab e Ctrl+C para trabalhar sem erros falsos de caminho',
    ],
    updatedAt,
    load: () => import('../content/fundamentosEditorETerminal'),
  },
  {
    id: 'fundamentos-como-um-programa-roda',
    title: 'Como um programa roda',
    summary:
      'Entrada, processamento e saída, leitura linha a linha, comentários e o contraste entre interpretador e compilador.',
    minutes: 12,
    groupIds: ['fundamentos.como-um-programa-roda'],
    objectives: [
      'Ler código na ordem de execução de cima para baixo identificando entrada, processamento e saída',
      'Distinguir comentários (# e //) de instruções executadas',
      'Explicar a diferença entre linguagens interpretadas e compiladas ao detectar erros',
      'Prever a saída antes de executar (PRIMM)',
    ],
    updatedAt,
    load: () => import('../content/fundamentosComoUmProgramaRoda'),
  },
  {
    id: 'fundamentos-valores-tipos-e-variaveis',
    title: 'Valores, tipos, variáveis e delimitadores',
    summary:
      'Literais, texto vs número, atribuição (=) vs igualdade (==), variáveis e o papel de aspas, parênteses, chaves e ponto e vírgula.',
    minutes: 14,
    groupIds: ['fundamentos.valores-tipos-e-variaveis'],
    objectives: [
      'Distinguir valores literais nos 4 tipos básicos: texto, inteiro, decimal e booleano',
      'Explicar por que aspas transformam dígitos em texto e impedem contas',
      'Diferenciar atribuição (=) de comparação de igualdade (== / ===)',
      'Identificar delimitadores ("", (), {}, ;) em um código antes de escrever',
    ],
    updatedAt,
    load: () => import('../content/fundamentosValoresETiposEVariaveis'),
  },
  {
    id: 'fundamentos-decisoes-repeticoes-e-funcoes',
    title: 'Decisões, repetições e funções',
    summary:
      'Condições booleanas (if/else), laços for e while sem trava infinita, definição vs chamada e por que return difere de print.',
    minutes: 15,
    groupIds: ['fundamentos.decisoes-repeticoes-e-funcoes'],
    objectives: [
      'Combinar comparações com and/or e estruturar decisões com if e else',
      'Escolher entre for e while evitando laços infinitos',
      'Distinguir definição de função, chamada, parâmetro, argumento e escopo local',
      'Explicar a diferença prática entre return (devolver valor) e print (exibir na tela)',
    ],
    updatedAt,
    load: () => import('../content/fundamentosDecisoesRepeticoesEFuncoes'),
  },
  {
    id: 'fundamentos-lendo-erros-e-testando',
    title: 'Lendo mensagens de erro e testando hipóteses',
    summary:
      'Como separar erros de sintaxe, execução e lógica, ler um stack trace, testar uma hipótese por vez e usar asserts de borda.',
    minutes: 14,
    groupIds: ['fundamentos.lendo-erros-e-testando'],
    objectives: [
      'Distinguir erro de sintaxe/compilação, erro em execução e erro de lógica',
      'Localizar arquivo, linha e motivo real em um traceback / stack trace',
      'Aplicar depuração com hipótese única antes de alterar código',
      'Validar funções com assert cobrindo caso normal, lista vazia e bordas',
    ],
    updatedAt,
    load: () => import('../content/fundamentosLendoErrosETestando'),
  },
];
